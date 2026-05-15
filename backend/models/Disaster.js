const mongoose = require("mongoose");

const disasterSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  severity: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium"
  },
  status: {
    type: String,
    enum: ["Active", "Resolved", "Monitoring"],
    default: "Active"
  }
}, { timestamps: true });

module.exports = mongoose.model("Disaster", disasterSchema);