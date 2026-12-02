const express = require("express");
const router = express.Router();

const autenticar = require("../middlewares/authMiddleware");
const { login, obterPerfil } = require("../controllers/authController");

router.post("/login", login);
router.get("/me", autenticar, obterPerfil);

module.exports = router;