const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  organization: { type: String, required: true },
  createdAt: { type: String, default: () => new Date().toISOString() },
}, { timestamps: true });

// Compound index for unique category per organization
categorySchema.index({ id: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Category', categorySchema);
