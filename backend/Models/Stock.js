const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema({
  itemName: String,
  category: String,
  quantity: Number,
  unit: String,
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Stock", stockSchema);
