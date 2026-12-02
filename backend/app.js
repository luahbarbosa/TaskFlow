const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const conn = require("./database/conn")
conn();

const sequelize = require("./database/sequelize");
sequelize.authenticate()
    .then(() => console.log("PostgreSQL conectado com sucesso!"))
    .catch((error) => console.error("Erro ao conectar PostgreSQL:", error.message));

const routes = require("./routes/Routes");
app.use("/api", routes); //"www.qqcoisa.com/api/user/add"
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const port = Number(process.env.PORT || 3000);
app.listen(port, function(){
    console.log("Servidor ativo!");
})