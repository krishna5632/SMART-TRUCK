import { Shipment } from "../models/shipment.model.js";
import { Truck } from "../models/truck.model.js";
import { Booking } from "../models/booking.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* ======================================================
   CREATE BOOKING (FULL TRUCK or POOLING)
   Warehouse selects any optimized option
====================================================== */
const createBooking = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;
  const { optionType, truckId, bookingId } = req.body;

  /* ---------- 1️⃣ Validate Shipment ---------- */
  const shipment = await Shipment.findOne({
    _id: shipmentId,
    warehouseId: req.user._id
  });

  if (!shipment) {
    throw new ApiError(404, "Shipment not found or unauthorized");
  }

  // ✅ DO NOT LOCK ON OPTIMIZED
  if (shipment.status === "BOOKED") {
    throw new ApiError(400, "Shipment already booked");
  }

  if (shipment.status === "DELIVERED") {
    throw new ApiError(400, "Shipment already delivered");
  }

  /* ======================================================
     FULL TRUCK BOOKING
  ===================================================== */
  if (optionType === "FULL_TRUCK") {
    const truck = await Truck.findById(truckId);

    if (!truck || truck.status !== "AVAILABLE") {
      throw new ApiError(404, "Truck not available");
    }

    const booking = await Booking.create({
      truckId: truck._id,
      dealerId: truck.dealerId,
      bookingType: "FULL_TRUCK",
      shipments: [
        {
          shipmentId: shipment._id,
          warehouseId: shipment.warehouseId,
          volume: shipment.volume,
          weight: shipment.weight,
          destination: shipment.destination
        }
      ],
      totalVolumeUsed: shipment.volume,
      totalWeightUsed: shipment.weight,
      utilizationPercent:
        (shipment.volume / truck.maxVolume) * 100,
      status: "IN_TRANSIT" // full truck starts immediately
    });

    // update truck
    truck.status = "BOOKED";
    truck.totalTrips += 1;
    await truck.save();

    // update shipment
    shipment.status = "BOOKED";
    shipment.bookingId = booking._id;
    shipment.isPooled = false;
    await shipment.save();

    return res.status(201).json(
      new ApiResponse(201, booking, "Full truck booked successfully")
    );
  }

  /* ======================================================
     POOLING BOOKING
  ===================================================== */
  if (optionType === "POOLING") {
    const booking = await Booking.findById(bookingId).populate("truckId");

    if (!booking || booking.status !== "OPEN") {
      throw new ApiError(404, "Pooling booking not available");
    }

    const truck = booking.truckId;

    const remainingVolume =
      truck.maxVolume - booking.totalVolumeUsed;

    if (remainingVolume < shipment.volume) {
      throw new ApiError(400, "Not enough capacity for pooling");
    }

    // add shipment to existing booking
    booking.shipments.push({
      shipmentId: shipment._id,
      warehouseId: shipment.warehouseId,
      volume: shipment.volume,
      weight: shipment.weight,
      destination: shipment.destination
    });

    booking.totalVolumeUsed += shipment.volume;
    booking.totalWeightUsed += shipment.weight;

    booking.utilizationPercent =
      (booking.totalVolumeUsed / truck.maxVolume) * 100;

    // if truck becomes full → start trip
    if (booking.totalVolumeUsed >= truck.maxVolume) {
      booking.status = "IN_TRANSIT";
      truck.status = "BOOKED";
      truck.totalTrips += 1;
      await truck.save();
    }

    await booking.save();

    shipment.status = "BOOKED";
    shipment.bookingId = booking._id;
    shipment.isPooled = true;
    await shipment.save();

    return res.status(201).json(
      new ApiResponse(201, booking, "Shipment pooled successfully")
    );
  }

  throw new ApiError(400, "Invalid booking option");
});

/* ======================================================
   GET BOOKINGS (Dealer / Warehouse)
====================================================== */
const getMyBookings = asyncHandler(async (req, res) => {
  const filter =
    req.user.role === "DEALER"
      ? { dealerId: req.user._id }
      : { "shipments.warehouseId": req.user._id };

  const bookings = await Booking.find(filter)
    .populate("truckId")
    .populate("dealerId", "name email")
    .populate("shipments.shipmentId")
    .sort({ createdAt: -1 });

  return res.status(200).json(
    new ApiResponse(200, bookings, "Bookings fetched")
  );
});

/* ======================================================
   GET BOOKING BY ID (Dealer / Warehouse)
====================================================== */
const getBookingById = asyncHandler(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await Booking.findById(bookingId)
    .populate("truckId")
    .populate("dealerId", "name email")
    .populate("shipments.shipmentId");

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  // authorization
  if (
    req.user.role === "DEALER" &&
    booking.dealerId._id.toString() !== req.user._id.toString()
  ) {
    throw new ApiError(403, "Unauthorized access");
  }

  if (
    req.user.role === "WAREHOUSE" &&
    !booking.shipments.some(
      (s) => s.warehouseId.toString() === req.user._id.toString()
    )
  ) {
    throw new ApiError(403, "Unauthorized access");
  }

  return res.status(200).json(
    new ApiResponse(200, booking, "Booking fetched")
  );
});

/* ======================================================
   START TRIP (Dealer)
====================================================== */
const startTrip = asyncHandler(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await Booking.findOne({
    _id: bookingId,
    dealerId: req.user._id
  }).populate("truckId");

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  booking.status = "IN_TRANSIT";
  booking.truckId.status = "EN_ROUTE";

  await booking.save();
  await booking.truckId.save();

  return res.status(200).json(
    new ApiResponse(200, booking, "Trip started")
  );
});

/* ======================================================
   COMPLETE TRIP (Dealer)
====================================================== */
const completeTrip = asyncHandler(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await Booking.findOne({
    _id: bookingId,
    dealerId: req.user._id
  }).populate("truckId");

  if (!booking) {
    throw new ApiError(404, "Booking not found");
  }

  booking.status = "COMPLETED";
  booking.truckId.status = "AVAILABLE";

  await booking.save();
  await booking.truckId.save();

  await Shipment.updateMany(
    { bookingId: booking._id },
    { status: "DELIVERED" }
  );

  return res.status(200).json(
    new ApiResponse(200, booking, "Trip completed")
  );
});

export {
  createBooking,
  getMyBookings,
  getBookingById,
  startTrip,
  completeTrip
};
