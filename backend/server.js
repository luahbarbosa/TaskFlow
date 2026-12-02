
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import sequelize from "./config/database.js";
import Usuario from "./models/Usuario.js";

import usuarioRoutes from "./routes/usuarioRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Rota de cadastro
app.use("/api/user", usuarioRoutes);

// Rota de autenticação
app.use("/api/auth", authRoutes);

const PORT = 3000;

// Conectar ao banco e iniciar servidor
async function iniciarServidor() {
    try {
        await sequelize.authenticate();

        console.log("Conexão com PostgreSQL realizada!");

        // Criar tabela caso ainda não exista
        await Usuario.sync();

        console.log("Tabela de usuários sincronizada!");

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Erro ao iniciar servidor:", error);
    }
}

iniciarServidor();
