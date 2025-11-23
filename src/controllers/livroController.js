const Livro = require("../models/Livro");

module.exports = {
  async listar(req, res) {
    const livros = await Livro.find().populate("autor");
    res.json(livros);
  },

  async criar(req, res) {
    const livro = await Livro.create(req.body);
    res.json(livro);
  },

  async atualizar(req, res) {
    const livro = await Livro.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(livro);
  },

  async deletar(req, res) {
    await Livro.findByIdAndDelete(req.params.id);
    res.json({ msg: "Livro removido." });
  }
};
