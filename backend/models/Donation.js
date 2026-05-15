const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  donorName: { type: String, required: true, trim: true },
  donorEmail: { type: String, required: true },
  donorPhone: { type: String },
  donationType: {
    type: String, required: true,
    enum: ["Money", "Food", "Clothes", "Medical Supplies", "Equipment", "Other"]
  },
  amount: { type: Number, min: 0 },
  currency: { type: String, default: "INR" },
  itemDescription: { type: String },
  quantity: { type: Number },
  disaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster" },
  status: {
    type: String,
    enum: ["Pending", "Received", "Distributed", "Cancelled"],
    default: "Pending"
  },
  paymentMethod: { type: String, enum: ["Cash", "Card", "UPI", "Bank Transfer", "Other"] },
  transactionId: { type: String },
  message: { type: String },
  donatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);