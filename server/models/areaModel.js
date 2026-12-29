// Define requirements
const mongoose = require("mongoose");

// Define Area Schema
const Schema = mongoose.Schema;

let areaSchema = new Schema({
  area: { type: String, required: true },
  name: { type: String, required: true },
});

// Associate collection with Schema
module.exports = mongoose.model("Area", areaSchema);
