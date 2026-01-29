const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  id: { type: String, required: true },
  category: { type: String, required: true },
  name: { type: String, required: true },
  image: String,
  images: [String],
  mainImageIndex: { type: Number, default: 0 },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  priceAfterDiscount: Number,
  gstSlab: Number,
  description: String,
  organization: { type: String, required: true },
  createdAt: { type: String, default: () => new Date().toISOString() },
  updatedAt: String,
}, { timestamps: true });

// Compound index for unique product per organization
productSchema.index({ id: 1, organization: 1 }, { unique: true });

module.exports = mongoose.model('Product', productSchema);
