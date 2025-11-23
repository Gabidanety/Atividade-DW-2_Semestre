const DVD = require("../models/DVD");

module.exports = {
  async listar(req, res) {
    const dvds = await DVD.find().populate("autor");
    res.json(dvds);
  },

  async criar(req, res) {
    const dvd = await DVD.create(req.body);
    res.json(dvd);
  },

  async atualizar(req, res) {
    const dvd = await DVD.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(dvd);
  },

  async deletar(req, res) {
    await DVD.findByIdAndDelete(req.params.id);
    res.json({ msg: "DVD removido." });
  }
};
