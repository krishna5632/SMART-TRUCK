import { Shipment } from "../models/shipment.model.js";
import { Truck } from "../models/truck.model.js";
import { Booking } from "../models/booking.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* 🔥 Benefit Score Function */
const calculateScore = ({ utilization, costPerKm, co2PerKm }) => {
  return utilization * 0.5 - costPerKm * 0.3 - co2PerKm * 0.2;
};

const optimizeShipment = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;

  const shipment = await Shipment.findOne({
    _id: shipmentId,
    warehouseId: req.user._id
  });

  if (!shipment) {
    throw new ApiError(404, "Shipment not found");
  }

  const fullTruckOptions = [];
  const pooledTruckOptions = [];

  /* ================= FULL TRUCK OPTIONS ================= */
  const trucks = await Truck.find({ status: "AVAILABLE" });

  for (const truck of trucks) {
    if (!truck.routeCoverage.includes(shipment.destination)) continue;
    if (truck.maxVolume < shipment.volume) continue;

    const utilization = (shipment.volume / truck.maxVolume) * 100;

    fullTruckOptions.push({
      truckId: truck._id,
      truckNumber: truck.truckNumber,
      utilization: Number(utilization.toFixed(2)),
      costPerKm: truck.costPerKm,
      co2PerKm: truck.co2PerKm,
      score: calculateScore({
        utilization,
        costPerKm: truck.costPerKm,
        co2PerKm: truck.co2PerKm
      })
    });
  }

  /* ================= POOLING OPTIONS ================= */
  const openBookings = await Booking.find({ status: "OPEN" }).populate("truckId");

  for (const booking of openBookings) {
    const truck = booking.truckId;
    if (!truck) continue;
    if (!truck.routeCoverage.includes(shipment.destination)) continue;

    const remainingVolume = truck.maxVolume - booking.totalVolumeUsed;
    if (remainingVolume < shipment.volume) continue;

    const utilizationAfterPooling =
      ((booking.totalVolumeUsed + shipment.volume) / truck.maxVolume) * 100;

    pooledTruckOptions.push({
      bookingId: booking._id,
      truckId: truck._id,
      truckNumber: truck.truckNumber,
      utilizationAfterPooling: Number(utilizationAfterPooling.toFixed(2)),
      remainingVolume: Number(remainingVolume.toFixed(2)),
      costPerKm: truck.costPerKm,
      co2PerKm: truck.co2PerKm,
      score: calculateScore({
        utilization: utilizationAfterPooling,
        costPerKm: truck.costPerKm,
        co2PerKm: truck.co2PerKm
      })
    });
  }

  /* ================= SORT BEST → WORST ================= */
  fullTruckOptions.sort((a, b) => b.score - a.score);
  pooledTruckOptions.sort((a, b) => b.score - a.score);

  return res.status(200).json(
    new ApiResponse(200, {
      fullTruckOptions,
      pooledTruckOptions
    }, "Optimization computed using latest data")
  );
});

export { optimizeShipment };
