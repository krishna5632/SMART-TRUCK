import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema(
  {
    warehouseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    weight: {
      type: Number,
      required: true
    },

    volume: {
      type: Number,
      required: true
    },

    boxes: {
      type: Number,
      required: true
    },

    destination: {
      type: String,
      required: true
    },

    deadline: {
      type: Date
    },

    status: {
      type: String,
      enum: ["CREATED", "MATCHED", "IN_TRANSIT", "DELIVERED"],
      default: "CREATED"
    },

    //  ADD THESE
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking"
    },

    isPooled: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export default mongoose.model("Shipment", shipmentSchema);
