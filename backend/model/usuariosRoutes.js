const router = require("express").Router();
const userController = require("../controllers/UserController");

router.post("/cadastro", userController.create);

module.exports = router;
