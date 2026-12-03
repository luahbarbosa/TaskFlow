const router = require("express").Router();
const autenticar = require("../middlewares/authMiddleware.js");
const tarefaController = require("../controllers/TarefaController.js");

router.use("/tarefas", autenticar);

router.post("/tarefas", tarefaController.create);
router.get("/tarefas", tarefaController.getAll);
router.put("/tarefas/:id", tarefaController.update);
router.delete("/tarefas/:id", tarefaController.delete);

router.post("/tarefas/:id/subtarefas", tarefaController.addSubtarefa);
router.put("/tarefas/:id/subtarefas/:subtarefaId", tarefaController.updateSubtarefa);
router.delete("/tarefas/:id/subtarefas/:subtarefaId", tarefaController.deleteSubtarefa);

module.exports = router;