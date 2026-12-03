const router = require("express").Router();
const mongoose = require("mongoose");
const autenticar = require("../middlewares/authMiddleware.js");
const tarefaController = require("../controllers/TarefaController.js");

router.use("/tarefas", autenticar, (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            msg: "Banco de dados de tarefas indisponível. Verifique a conexão com o MongoDB."
        });
    }

    next();
});

router.post("/tarefas", tarefaController.create);
router.get("/tarefas", tarefaController.getAll);
router.put("/tarefas/:id", tarefaController.update);
router.delete("/tarefas/:id", tarefaController.delete);

router.post("/tarefas/:id/subtarefas", tarefaController.addSubtarefa);
router.put("/tarefas/:id/subtarefas/:subtarefaId", tarefaController.updateSubtarefa);
router.delete("/tarefas/:id/subtarefas/:subtarefaId", tarefaController.deleteSubtarefa);

module.exports = router;