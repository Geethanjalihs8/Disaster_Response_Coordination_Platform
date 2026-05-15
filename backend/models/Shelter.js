const mongoose = require("mongoose");

const shelterSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true },
  coordinates: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  address: { type: String, required: true },
  capacity: { type: Number, required: true, min: 0 },
  currentOccupancy: { type: Number, default: 0, min: 0 },
  contactPerson: { name: String, phone: String },
  facilities: [{
    type: String,
    enum: ["Food", "Water", "Medical", "Sanitation", "Electricity", "Security", "Blankets", "Other"]
  }],
  type: { type: String, enum: ["School", "Community Center", "Stadium", "Temporary Camp", "Other"], default: "Other" },
  status: { type: String, enum: ["Open", "Full", "Closed"], default: "Open" },
  disaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster" },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Shelter", shelterSchema);