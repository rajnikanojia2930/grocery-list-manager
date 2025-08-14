
const express = require('express');
const router = express.Router();
const GroceryItems = require('../models/GroceryItem');

// Get all items
router.get('/', async (req, res) => {
    const items = await GroceryItems.find();
    res.json(items);
});

// Add item
router.post('/', async (req, res) => {
    const newItem = new GroceryItems(req.body);
    const saved = await newItem.save();
    res.json(saved);
});

// Toggle item bought status
router.put('/:id', async (req, res) => {
    const item = await GroceryItems.findById(req.params.id);
    item.bought = !item.bought;
    const updated = await item.save();
    res.json(updated);
});

// Delete item
router.delete('/:id', async (req, res) => {
    const deleted = await GroceryItems.findByIdAndDelete(req.params.id);
    res.json(deleted);
});

module.exports = router;
