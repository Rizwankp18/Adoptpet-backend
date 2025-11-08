const mongoose = require("mongoose");

const AdoptSchema = new mongoose.Schema({
  petId: {
    type: String,
    default: ""
  },
  petName: {
    type: String,
    required: true
  },
  breed: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    required: true
  },
  phone: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  usermail: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: "pending"
  }
}, {
  timestamps: true   // ✅ This adds createdAt & updatedAt automatically
});

const forms = mongoose.model("forms", AdoptSchema);
module.exports = forms;
