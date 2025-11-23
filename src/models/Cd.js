const mongoose = require("mongoose");

const CDSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  faixas: Number,
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Autor",
    required: true,
  },
});

module.exports = mongoose.model("CD", CDSchema);
