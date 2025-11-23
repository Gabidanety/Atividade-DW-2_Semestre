const Autor = require("../models/Autor");

module.exports = {
  async listar(req, res) {
    const autores = await Autor.find();
    res.json(autores);
  },

  async criar(req, res) {
    const autor = await Autor.create(req.body);
    res.json(autor);
  },

  async atualizar(req, res) {
    const autor = await Autor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(autor);
  },

  async deletar(req, res) {
    await Autor.findByIdAndDelete(req.params.id);
    res.json({ msg: "Autor removido." });
  }
};
