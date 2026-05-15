const mongoose = require("mongoose");

const volunteerOpportunitySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  location: { type: String, required: true },
  coordinates: { latitude: Number, longitude: Number },
  disaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster", required: true },
  category: {
    type: String, required: true,
    enum: ["Medical", "Search and Rescue", "Relief Distribution", "Shelter Management", "Transport", "Communication", "Other"]
  },
  volunteersNeeded: { type: Number, required: true, min: 1 },
  volunteersEnrolled: { type: Number, default: 0 },
  skills: [{ type: String }],
  duration: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date },
  contactPerson: { name: String, phone: String, email: String },
  status: { type: String, enum: ["Open", "Filled", "Closed", "Cancelled"], default: "Open" },
  volunteers: [{
    name: String, email: String, phone: String,
    enrolledAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model("VolunteerOpportunity", volunteerOpportunitySchema);