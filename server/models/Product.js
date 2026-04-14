const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  available: Boolean,
  img: String
});

module.exports = mongoose.model("Product", productSchema);