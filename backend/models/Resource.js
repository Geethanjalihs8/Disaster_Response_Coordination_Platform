const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Shelter', 'Hospital', 'Food Camp', 'Rescue Team', 'Other']
  },
  location: {
    type: String,
    required: true
  },
  contact: {
    type: String
  },
  capacity: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Available', 'Full', 'Closed'],
    default: 'Available'
  },
  disasterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Disaster'
  },
  description: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);