const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  coordinates: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  address: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String },
  type: { type: String, enum: ["Government", "Private", "Charitable", "Military"], default: "Government" },
  capacity: {
    totalBeds: { type: Number, default: 0 },
    availableBeds: { type: Number, default: 0 },
    icuBeds: { type: Number, default: 0 },
    ventilators: { type: Number, default: 0 }
  },
  facilities: [{ type: String }],
  emergencyServices: { type: Boolean, default: true },
  ambulanceAvailable: { type: Boolean, default: false },
  status: { type: String, enum: ["Operational", "Full", "Limited", "Closed"], default: "Operational" },
  disaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster" }
}, { timestamps: true });

module.exports = mongoose.model("Hospital", hospitalSchema);