const mongoose = require('mongoose');

const GroceryItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bought: { type: Boolean, default: false }
});

module.exports = mongoose.model('GroceryItem', GroceryItemSchema);
