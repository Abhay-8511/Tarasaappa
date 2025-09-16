const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  color: [String],
  image: String,
  stock: Number,
  newArrival: Boolean,
  bestSeller: Boolean
});

module.exports = mongoose.model("Product", productSchema);
