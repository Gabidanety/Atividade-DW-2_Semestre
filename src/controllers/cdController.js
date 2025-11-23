const CD = require("../models/CD");

module.exports = {
  async listar(req, res) {
    const cds = await CD.find().populate("autor");
    res.json(cds);
  },

  async criar(req, res) {
    const cd = await CD.create(req.body);
    res.json(cd);
  },

  async atualizar(req, res) {
    const cd = await CD.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(cd);
  },

  async deletar(req, res) {
    await CD.findByIdAndDelete(req.params.id);
    res.json({ msg: "CD removido." });
  }
};
