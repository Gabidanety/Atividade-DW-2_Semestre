const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token)
    return res.status(401).json({ msg: "Acesso negado. Token obrigatório." });

  try {
    const decoded = jwt.verify(token, "segredo");
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ msg: "Token inválido." });
  }
};
