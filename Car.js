const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
    name: String,
    brand: String,
    year: Number,
    price: Number,
    engine: String,
    image: String
});

module.exports = mongoose.model("Car", CarSchema);