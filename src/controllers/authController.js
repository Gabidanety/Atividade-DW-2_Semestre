const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
  async registrar(req, res) {
    const { email, senha } = req.body;

    const senhaHash = await bcrypt.hash(senha, 10);

    const user = await User.create({ email, senha: senhaHash });
    res.json(user);
  },

  async login(req, res) {
    const { email, senha } = req.body;

    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ msg: "Usuário não encontrado" });

    const senhaValida = await bcrypt.compare(senha, user.senha);

    if (!senhaValida) return res.status(400).json({ msg: "Senha inválida" });

    const token = jwt.sign({ id: user._id }, "segredo", { expiresIn: "1d" });

    res.json({ token });
  }
};
