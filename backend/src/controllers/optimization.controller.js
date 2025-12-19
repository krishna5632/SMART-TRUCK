import { Shipment } from "../models/shipment.model.js";
import { Truck } from "../models/truck.model.js";
import { Booking } from "../models/booking.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* ======================================================
   OPTIMIZE TRUCK OPTIONS FOR A SHIPMENT
   Warehouse only
====================================================== */
const optimizeShipment = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;

  /* ---------- 1️⃣ Get Shipment ---------- */
  const shipment = await Shipment.findById(shipmentId);

  if (!shipment) {
    throw new ApiError(404, "Shipment not found");
  }

  if (shipment.status !== "CREATED") {
    throw new ApiError(400, "Shipment already processed");
  }

  /* ---------- 2️⃣ Get Available Trucks ---------- */
  const trucks = await Truck.find({ available: true });

  if (!trucks.length) {
    throw new ApiError(404, "No trucks available");
  }

  /* ---------- 3️⃣ Get Open Pooled Bookings ---------- */
  const openBookings = await Booking.find({ status: "OPEN" })
    .populate("truckId");

  const fullTruckOptions = [];
  const pooledTruckOptions = [];

  /* ---------- 4️⃣ Evaluate Each Truck ---------- */
  for (const truck of trucks) {
    // route check
    if (
      !truck.routeCoverage ||
      !truck.routeCoverage.includes(shipment.destination)
    ) {
      continue;
    }

    // capacity check
    if (
      truck.maxVolume < shipment.volume ||
      truck.maxWeight < shipment.weight
    ) {
      continue;
    }

    const utilization =
      (shipment.volume / truck.maxVolume) * 100;

    /* ===== FULL TRUCK OPTION ===== */
    fullTruckOptions.push({
      truckId: truck._id,
      truckNumber: truck.truckNumber,
      type: "FULL_TRUCK",
      utilization: utilization.toFixed(2),
      costPerKm: truck.costPerKm,
      co2PerKm: truck.co2PerKm
    });
  }

  /* ---------- 5️⃣ Check Pooling Opportunities ---------- */
  for (const booking of openBookings) {
    const truck = booking.truckId;

    if (!truck) continue;

    // route check
    if (!truck.routeCoverage.includes(shipment.destination)) {
      continue;
    }

    const remainingVolume =
      truck.maxVolume - booking.totalVolumeUsed;

    if (remainingVolume < shipment.volume) {
      continue;
    }

    const utilizationAfterPooling =
      ((booking.totalVolumeUsed + shipment.volume) /
        truck.maxVolume) *
      100;

    pooledTruckOptions.push({
      bookingId: booking._id,
      truckId: truck._id,
      truckNumber: truck.truckNumber,
      type: "POOLING",
      currentUtilization: booking.utilizationPercent.toFixed(2),
      utilizationAfterPooling: utilizationAfterPooling.toFixed(2),
      remainingVolume,
      costPerKm: truck.costPerKm,
      co2PerKm: truck.co2PerKm
    });
  }

  /* ---------- 6️⃣ Sort by Best Utilization ---------- */
  fullTruckOptions.sort(
    (a, b) => b.utilization - a.utilization
  );

  pooledTruckOptions.sort(
    (a, b) =>
      b.utilizationAfterPooling -
      a.utilizationAfterPooling
  );

  /* ---------- 7️⃣ Send Response ---------- */
  return res.status(200).json(
    new ApiResponse(
      200,
      {
        shipmentId,
        fullTruckOptions,
        pooledTruckOptions
      },
      "Optimized truck options fetched"
    )
  );
});

export { optimizeShipment };
