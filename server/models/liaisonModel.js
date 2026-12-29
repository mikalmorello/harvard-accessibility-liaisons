// Define requirements
const mongoose = require("mongoose");

// Define Liaison Schema
const Schema = mongoose.Schema;

let liaisonSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  area: { type: String, required: true },
});

// Associate collection with Schema
module.exports = mongoose.model("Liaison", liaisonSchema);
