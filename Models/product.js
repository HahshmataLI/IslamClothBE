const mongoose = require('mongoose');
let nanoid;
(async () => {
  const { nanoid: importedNanoid } = await import('nanoid');
  nanoid = importedNanoid;
})();

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  costPrice: { type: Number, required: true },
  stock: { type: Number, required: true },
  productId: { type: String, unique: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  description: { type: String },
});

ProductSchema.pre('save', function (next) {
  if (!this.productId) {
    this.productId = nanoid(6);
  }
  next();
});
module.exports = mongoose.model('Product', ProductSchema);
