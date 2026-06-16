const mongoose = require("mongoose");

const atvSchema = new mongoose.Schema({
  model:   { type: String, required: true, trim: true },
  znacka:  { type: String, required: true, trim: true },
  vykon:   { type: Number, required: true }, // kW
  objem:   { type: Number },                 // ccm
  rok:     { type: Number },
  popis:   { type: String },
  obrazek: { type: String, default: null },  // název souboru
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Atv", atvSchema);
