const express = require("express");
const router = express.Router();
const Car = require("../models/Car");

// GET ALL CARS
router.get("/", async (req, res) => {
    const cars = await Car.find();
    res.json(cars);
});

// ADD CAR (ADMIN)
router.post("/", async (req, res) => {
    const car = new Car(req.body);
    await car.save();
    res.json(car);
});

// UPDATE CAR
router.put("/:id", async (req, res) => {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new:true });
    res.json(car);
});

// DELETE CAR
router.delete("/:id", async (req, res) => {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ msg:"Car deleted" });
});

module.exports = router;