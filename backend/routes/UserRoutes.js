const router = require("express").Router();
const userController = require("../controllers/UserController");

// Cadastrar usuário
router.post("/user/cadastro", userController.create);

// Listar todos os usuários
router.get("/user/all", userController.readAll);

// Buscar usuário pelo ID
router.get("/user/:id", userController.readOne);

// Atualizar usuário
router.patch("/user/:id", userController.update);

// Excluir usuário
router.delete("/user/:id", userController.delete);

module.exports = router;