const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String }, // eg: Greenhouse, Natural Farming, Protective Cultivation
  description: { type: String },
  price: { type: Number, default: 0 },
  images: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
