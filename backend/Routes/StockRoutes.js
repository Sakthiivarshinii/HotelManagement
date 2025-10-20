const express = require("express");
const Stock = require("../Models/Stock");

const router = express.Router();

// Get all items
router.get("/", async (req, res) => {
  const items = await Stock.find();
  res.json(items);
});

// Add new item
router.post("/", async (req, res) => {
  const newItem = new Stock(req.body);
  await newItem.save();
  res.json({ message: "Item added successfully" });
});

// Update item
router.put("/:id", async (req, res) => {
  await Stock.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Item updated successfully" });
});

// Delete item
router.delete("/:id", async (req, res) => {
  await Stock.findByIdAndDelete(req.params.id);
  res.json({ message: "Item deleted successfully" });
});

module.exports = router;
