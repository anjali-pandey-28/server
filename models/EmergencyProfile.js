const mongoose = require("mongoose");

const EmergencyProfileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    bloodGroup: {
      type: String,
      required: true,
    },

    emergencyContact: {
      type: String,
      required: true,
    },

    medicalNotes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "EmergencyProfile",
  EmergencyProfileSchema
);
