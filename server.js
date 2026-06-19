const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// make uploads folder public
app.use("/uploads", express.static("uploads"));

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/premiumcarhub");

// STORAGE ENGINE
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/");
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// IMAGE UPLOAD ROUTE
app.post("/api/upload", upload.single("image"), (req, res) => {
    res.json({
        imageUrl: `http://localhost:5000/uploads/${req.file.filename}`
    });
});

// CAR ROUTES
const Car = require("./models/Car");

// ADD CAR (NOW WITH IMAGE URL FROM UPLOAD)
app.post("/api/cars", async (req, res) => {
    const car = new Car(req.body);
    await car.save();
    res.json(car);
});

app.get("/api/cars", async (req, res) => {
    const cars = await Car.find();
    res.json(cars);
});

app.delete("/api/cars/:id", async (req, res) => {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
});

app.listen(5000, () => console.log("Server running"));