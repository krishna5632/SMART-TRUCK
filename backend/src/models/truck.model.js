import mongoose from "mongoose";

const truckSchema = new mongoose.Schema(
  {
    dealerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    truckNumber: {
      type: String,
      required: true,
      unique: true
    },

    maxWeight: {
      type: Number,
      required: true
    },

    maxVolume: {
      type: Number,
      required: true
    },

    routeCoverage: [
      {
        type: String
      }
    ],

    costPerKm: {
      type: Number,
      required: true
    },

    co2PerKm: {
      type: Number,
      required: true
    },

    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Truck", truckSchema);
