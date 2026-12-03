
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

// Iniciar a API antes das conexões para que falhas nos bancos não recusem
// todas as requisições HTTP.
async function iniciarServidor() {
    app.listen(port, () => {
        console.log(`Servidor ativo em http://localhost:${port}`);
    });

    const [mongo, postgres] = await Promise.allSettled([
        conn(),
        sequelize.authenticate()
    ]);

    if (mongo.status === "fulfilled") {
        console.log("MongoDB conectado com sucesso!");
    } else {
        console.error("Erro ao conectar MongoDB:", mongo.reason.message);
    }

    if (postgres.status === "fulfilled") {
        console.log("PostgreSQL conectado com sucesso!");
    } else {
        console.error("Erro ao conectar PostgreSQL:", postgres.reason.message);
    }
}

iniciarServidor();
