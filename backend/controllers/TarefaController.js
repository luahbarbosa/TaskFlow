const Tarefa = require("../model/Tarefa.js");

const tarefaController = {
    create: async (req, res) => {
        try {
            const tarefa = { //montamos o objeto com os dados
                titulo: req.body.titulo, //recebemos os dados do formulario
                descricao: req.body.descricao,
                prioridade: req.body.prioridade,
                dataLimite: req.body.dataLimite,
                usuarioId: req.usuarioId
            };

            const response = await Tarefa.create(tarefa); //salvando no banco

            res.status(201).json({
                response,
                msg: "Tarefa criada com sucesso!"
            });
          
        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao criar tarefa!"
            });
        }
    },

    getAll: async (req, res) => {
        try {
            const tarefas = await Tarefa.find({ usuarioId: req.usuarioId });

            res.status(200).json({
                tarefas,
                msg: "Tarefa listadas com sucesso!"
            });

        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao listar tarefa!"
            });
        }
    },

    update: async (req, res) => {
        try {
            const id = req.params.id;

            const tarefa = await Tarefa.findOne({
                _id: id,
                usuarioId: req.usuarioId
            });

            if (!tarefa) {
                return res.status(404).json({
                    msg: "Tarefa não encontrada!"
                });
            }

            const dadosAtualizados = { 
                titulo: req.body.titulo, 
                descricao: req.body.descricao,
                prioridade: req.body.prioridade,
                status: req.body.status,
                dataLimite: req.body.dataLimite,
            };

            await Tarefa.updateOne(
                { _id: id, usuarioId: req.usuarioId },
                dadosAtualizados,
                { runValidators: true } //aplica as validações do Schema durante a atualização
            )

            res.status(200).json({
                dadosAtualizados,
                msg: "Tarefa atualizada com sucesso!"
            });

        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao atualizar tarefa!"
            });  
        }
    },

    delete: async (req, res) => {
        try {
            const id = req.params.id;

            const tarefa = await Tarefa.findOne({
                _id: id,
                usuarioId: req.usuarioId
            });

            if (!tarefa) {
                return res.status(404).json({
                    msg: "Tarefa não encontrada!"
                });
            }

            await Tarefa.deleteOne({ 
                _id: id, 
                usuarioId: req.usuarioId 
            });
            
            res.status(200).json({
                msg: "Tarefa excluída com sucesso!"
            });
            
        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao excluir tarefa!"
            });
        }
    },

    addSubtarefa: async (req, res) => {
        try {
            const id = req.params.id;

            const tarefa = await Tarefa.findOne({
                _id: id,
                usuarioId: req.usuarioId
            });

            if (!tarefa) {
                return res.status(404).json({
                    msg: "Tarefa não encontrada!"
                })
            }

            tarefa.subtarefas.push({
                titulo: req.body.titulo,
                concluida: false
            });

            await tarefa.save();

            res.status(201).json({
                tarefa,
                msg: "Subtarefa adicionada com sucesso!"
            });
            
        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao adicionar subtarefa!"
            });
        }
    },

    updateSubtarefa: async (req, res) => {
        try {
            const id = req.params.id;
            const subtarefaId = req.params.subtarefaId;

            const tarefa = await Tarefa.findOne({
                _id: id,
                usuarioId: req.usuarioId
            });

            if (!tarefa) {
                return res.status(404).json({
                    msg: "Tarefa não encontrada!"
                });
            }

            const subtarefa = tarefa.subtarefas.id(subtarefaId); //busca um subdocumnto

            if (!subtarefa) {
                return res.status(404).json({
                    msg: "Subtarefa não encontrada!"
                });
            }

            subtarefa.concluida = req.body.concluida; // ver se foi marcada ou desmarcada

            await tarefa.save();

            res.status(200).json({
                tarefa,
                msg: "Subtarefa atualizada com sucesso!"
            })

        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao atualizar subtarefa!"
            });
        }
    },

    deleteSubtarefa: async (req, res) => {
        try {
            const id = req.params.id;
            const subtarefaId = req.params.subtarefaId;

            const tarefa = await Tarefa.findOne({
                _id: id,
                usuarioId: req.usuarioId
            });

            if (!tarefa) {
                return res.status(404).json({
                    msg: "Tarefa não encontrada!"
                });
            }

            const subtarefa = tarefa.subtarefas.id(subtarefaId);

            if (!subtarefa) {
                return res.status(404).json({
                    msg: "Subtarefa não encontrada!"
                });
            }

            tarefa.subtarefas.pull(subtarefaId); //remove uma subtarefa

            await tarefa.save();

            res.status(200).json({
                tarefa,
                msg: "Subtarefa deletada com sucesso!"
            });

        } catch (error) {
            console.log(error);

            res.status(500).json({
                msg: "Erro ao deletar subtarefa!"
            });
        }         
    }
};

module.exports = tarefaController;