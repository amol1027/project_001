const mongoose = require('mongoose');

const sellerSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  address: String,
  gstin: String,
  organization: { type: String, required: true },
  createdAt: { type: String, default: () => new Date().toISOString() },
  updatedAt: String,
}, { timestamps: true });

// Compound index for unique seller per organization
sellerSchema.index({ id: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Seller', sellerSchema);
