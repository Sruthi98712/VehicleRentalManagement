const mongoose = require('mongoose');

const VehicleSchema = new mongoose.Schema({
  make: { type: String, required: true },        // e.g., Toyota
  model: { type: String, required: true },       // e.g., Corolla
  year: { type: Number, required: true },        // e.g., 2020
  licensePlate: { type: String, required: true, unique: true },
  rentalPricePerDay: { type: Number, required: true },
  available: { type: Boolean, default: true },   // availability
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vehicle', VehicleSchema);
