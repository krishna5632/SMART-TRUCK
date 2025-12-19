import { Shipment } from "../models/shipment.model.js";
import { Truck } from "../models/truck.model.js";
import { Booking } from "../models/booking.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* ================= CREATE SHIPMENT (WAREHOUSE) ================= */
const createShipment = asyncHandler(async (req, res) => {
  const {
    weight,
    volume,
    boxes,
    destination,
    deadline
  } = req.body;

  if (!weight || !volume || !boxes || !destination) {
    throw new ApiError(400, "All required fields must be provided");
  }

  const shipment = await Shipment.create({
    warehouseId: req.user._id,
    weight,
    volume,
    boxes,
    destination,
    deadline
  });

  return res
    .status(201)
    .json(new ApiResponse(201, shipment, "Shipment created successfully"));
});

/* ================= GET MY SHIPMENTS (WAREHOUSE) ================= */
const getMyShipments = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find({
    warehouseId: req.user._id
  }).sort({ createdAt: -1 });

  return res
    .status(200)
    .json(new ApiResponse(200, shipments, "Shipments fetched"));
});

/* ================= GET SINGLE SHIPMENT ================= */
const getShipmentById = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;

  const shipment = await Shipment.findById(shipmentId);

  if (!shipment) {
    throw new ApiError(404, "Shipment not found");
  }

  // allow only owner warehouse
  if (shipment.warehouseId.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized access");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, shipment, "Shipment fetched"));
});

/* ================= UPDATE SHIPMENT ================= */
const updateShipment = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;

  const shipment = await Shipment.findOne({
    _id: shipmentId,
    warehouseId: req.user._id
  });

  if (!shipment) {
    throw new ApiError(404, "Shipment not found or unauthorized");
  }

  // Do not allow update once shipment is in transit
  if (shipment.status !== "CREATED") {
    throw new ApiError(400, "Shipment cannot be updated at this stage");
  }

  const updatedShipment = await Shipment.findByIdAndUpdate(
    shipmentId,
    req.body,
    { new: true }
  );

  return res
    .status(200)
    .json(new ApiResponse(200, updatedShipment, "Shipment updated"));
});

/* ================= DELETE SHIPMENT ================= */
const deleteShipment = asyncHandler(async (req, res) => {
  const { shipmentId } = req.params;

  const shipment = await Shipment.findOne({
    _id: shipmentId,
    warehouseId: req.user._id
  });

  if (!shipment) {
    throw new ApiError(404, "Shipment not found or unauthorized");
  }

  if (shipment.status !== "CREATED") {
    throw new ApiError(400, "Shipment cannot be deleted after booking");
  }

  await shipment.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Shipment deleted"));
});

export {
  createShipment,
  getMyShipments,
  getShipmentById,
  updateShipment,
  deleteShipment
};
