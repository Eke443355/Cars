const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    userName: String,
    email: String,
    phone: String,
    date: String,
    car: String
});

module.exports = mongoose.model("Booking", BookingSchema);