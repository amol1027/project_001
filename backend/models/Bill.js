const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  id: { type: String, required: true },
  billNumber: { type: String, required: true },
  billDate: { type: String },
  invoiceNumber: { type: String },  // Optional invoice number
  customer: { type: mongoose.Schema.Types.Mixed },  // Full customer/seller object
  customerId: { type: String },
  customerName: { type: String },
  customerPhone: { type: String },
  items: [{
    id: String,
    product: mongoose.Schema.Types.Mixed,
    productId: String,
    productName: String,
    quantity: Number,
    rate: Number,
    price: Number,
    gstRate: Number,
    amount: Number,
    total: Number,
    packagingCost: { type: Number, default: 0 }  // Optional packaging cost per item
  }],
  referenceNo: { type: String },
  dispatchDocNo: { type: String },
  destination: { type: String },
  subtotal: { type: Number, required: true },
  cgst: { type: Number, default: 0 },
  sgst: { type: Number, default: 0 },
  totalPackaging: { type: Number, default: 0 },  // Total packaging cost
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },
  totalQuantity: { type: Number },
  type: { type: String, enum: ['purchase', 'sale'], default: 'sale' },
  isPurchase: { type: Boolean, default: false },
  paymentStatus: { type: String, enum: ['paid', 'pending'], default: 'paid' },
  organization: { type: String, required: true },
  createdAt: { type: String, required: true },
  updatedAt: { type: String }
}, { 
  timestamps: false, // We use our own timestamp fields
  strict: false  // Allow additional fields
});

// Compound index for efficient queries
billSchema.index({ id: 1, organization: 1 }, { unique: true });
billSchema.index({ organization: 1, createdAt: -1 });
billSchema.index({ customerId: 1, organization: 1 });

module.exports = mongoose.model('Bill', billSchema);
