const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  address: String,
  organization: { type: String, required: true },
  createdAt: { type: String, default: () => new Date().toISOString() },
  updatedAt: String,
}, { timestamps: true });

// Compound index for unique customer per organization
customerSchema.index({ id: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Customer', customerSchema);
