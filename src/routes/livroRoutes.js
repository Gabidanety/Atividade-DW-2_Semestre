const express = require("express");
const router = express.Router();

const controller = require("../controllers/livroController");
const auth = require("../middlewares/authMiddleware");

router.get("/", controller.listar);
router.post("/", auth, controller.criar);
router.put("/:id", auth, controller.atualizar);
router.delete("/:id", auth, controller.deletar);

module.exports = router;
