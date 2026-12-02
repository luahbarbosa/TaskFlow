const router = require("express").Router();
const userRouters = require("./UserRoutes");
const tarefaRouters = require("./TarefaRoutes");

router.use("/", userRouters);
router.use("/", tarefaRouters);

module.exports = router;