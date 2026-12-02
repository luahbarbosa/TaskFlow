const router = require("express").Router();
const userController = require("../controllers/UserController");
const cadastroRoutes = require("../model/usuariosRoutes");

router.use("/user", cadastroRoutes);
router.route("/user/add").post(
    (req,res) => userController.create(req, res));
router.route("/user/all").get(
    (req,res) => userController.readAll(req, res));
router.route("/user/delete/:id").post(
    (req,res) => userController.delete(req, res));
router.route("/user/:id").post(
    (req,res) => userController.readOne(req, res));
router.route("/user/:id").patch(
    (req,res) => userController.update(req, res));

module.exports = router;