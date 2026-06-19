const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://127.0.0.1:27017/premiumcarhub"
);

app.get("/", (req, res) => {
  res.send("Premium Car Hub API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
  name: String,
  brand: String,
  year: Number,
  price: Number,
  mileage: Number,
  fuelType: String,
  transmission: String,
  image: String
});

module.exports = mongoose.model("Car", CarSchema);