import { Truck } from "../models/truck.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* ================= ADD TRUCK (DEALER ONLY) ================= */
const addTruck = asyncHandler(async (req, res) => {
  const {
    truckNumber,
    maxWeight,
    maxVolume,
    routeCoverage,
    costPerKm,
    co2PerKm
  } = req.body;

  // basic validation
  if (
    !truckNumber ||
    !maxWeight ||
    !maxVolume ||
    !costPerKm ||
    !co2PerKm
  ) {
    throw new ApiError(400, "All required fields must be provided");
  }

  // check if truck already exists
  const existingTruck = await Truck.findOne({ truckNumber });
  if (existingTruck) {
    throw new ApiError(409, "Truck already registered");
  }

  const truck = await Truck.create({
    dealerId: req.user._id, // dealer from JWT
    truckNumber,
    maxWeight,
    maxVolume,
    routeCoverage,
    costPerKm,
    co2PerKm
  });

  return res
    .status(201)
    .json(new ApiResponse(201, truck, "Truck added successfully"));
});

/* ================= GET DEALER TRUCKS ================= */
const getMyTrucks = asyncHandler(async (req, res) => {
  const trucks = await Truck.find({ dealerId: req.user._id });

  return res
    .status(200)
    .json(new ApiResponse(200, trucks, "Dealer trucks fetched"));
});

/* ================= UPDATE TRUCK ================= */
const updateTruck = asyncHandler(async (req, res) => {
  const { truckId } = req.params;

  const truck = await Truck.findOne({
    _id: truckId,
    dealerId: req.user._id
  });

  if (!truck) {
    throw new ApiError(404, "Truck not found or unauthorized");
  }

  const updatedTruck = await Truck.findByIdAndUpdate(
    truckId,
    req.body,
    { new: true }
  );

  return res
    .status(200)
    .json(new ApiResponse(200, updatedTruck, "Truck updated successfully"));
});

/* ================= DELETE TRUCK ================= */
const deleteTruck = asyncHandler(async (req, res) => {
  const { truckId } = req.params;

  const truck = await Truck.findOne({
    _id: truckId,
    dealerId: req.user._id
  });

  if (!truck) {
    throw new ApiError(404, "Truck not found or unauthorized");
  }

  await truck.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Truck deleted successfully"));
});

/* ================= GET ALL AVAILABLE TRUCKS ================= */
/* Used by optimization engine */
const getAvailableTrucks = asyncHandler(async (req, res) => {
  const trucks = await Truck.find({ available: true });

  return res
    .status(200)
    .json(new ApiResponse(200, trucks, "Available trucks fetched"));
});

export {
  addTruck,
  getMyTrucks,
  updateTruck,
  deleteTruck,
  getAvailableTrucks
};
