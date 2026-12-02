const mongoose = require("mongoose");

const tarefaSchema = new mongoose.Schema({ //definindo a estrutura e as regras dos dados
    titulo: {
        type: String,
        required: true //obrigatorio
    },
    descricao: {
        type: String,
        required: false //opcional
    },
    prioridade: {
        type: String,
        enum: ["Baixa", "Média", "Alta"], //definindo quais valores serão permitidos nesse campo
        default: "Média" //por padrão deixar média
    },
    status: {
        type: String,
        enum: ["Pendente","Em andamento","Concluída"],
        default: "Pendente"
    },
    dataLimite: {
        type: Date,
        required: true
    },
    usuarioId: {
        type: Number,
        required: true
    },
    subtarefas: [
        {
            titulo: {
                type: String,
                required: true
            },
            concluida: {
                type: Boolean,
                default: false
            }
        }
    ]
})

const Tarefa = mongoose.model("Tarefa", tarefaSchema, "tarefas");

module.exports = Tarefa;