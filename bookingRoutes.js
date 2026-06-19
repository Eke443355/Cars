const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// CREATE BOOKING
router.post("/", async (req, res) => {
    const booking = new Booking(req.body);
    await booking.save();
    res.json({ msg:"Test drive booked successfully" });
});

// GET ALL BOOKINGS (ADMIN)
router.get("/", async (req, res) => {
    const bookings = await Booking.find();
    res.json(bookings);
});

module.exports = router;