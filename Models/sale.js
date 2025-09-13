const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  products: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },  // Add price field to track sale price
      costPrice: { type: Number, required: true },  // Track cost price of the product
      subtotal: { type: Number, required: true },  // Track subtotal for each product
    },
  ],
  totalAmount: { type: Number, required: true },
  profit: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Sale', SaleSchema);
