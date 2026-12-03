
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Conexões com os bancos
const conn = require("./database/conn");
const sequelize = require("./database/sequelize");

// Rotas
const routes = require("./routes/Routes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Registrar rotas
app.use("/api", routes);
app.use("/api/auth", authRoutes);

const port = Number(process.env.PORT || 3000);

// Conectar aos bancos e iniciar servidor
async function iniciarServidor() {
    try {
        // Conectar ao MongoDB
        await conn();
        console.log("MongoDB conectado com sucesso!");

        // Conectar ao PostgreSQL
        await sequelize.authenticate();
        console.log("PostgreSQL conectado com sucesso!");

        // Iniciar servidor somente após as conexões
        app.listen(port, () => {
            console.log(`Servidor ativo em http://localhost:${port}`);
        });

    } catch (error) {
        console.error("Erro ao iniciar servidor:", error.message);
        process.exit(1);
    }
}

iniciarServidor();
