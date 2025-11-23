const mongoose = require("mongoose");

const LivroSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  ano: Number,
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Autor",
    required: true,
  },
});

module.exports = mongoose.model("Livro", LivroSchema);
