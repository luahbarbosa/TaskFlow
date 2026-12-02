require("dotenv").config();
const sequelize = require("./sequelize");

async function testarConexao() {
    try {
        await sequelize.authenticate();
        console.log("Conexão com o PostgreSQL realizada com sucesso!");
    } catch (error) {
        console.error("Erro ao conectar com o PostgreSQL:", error.message);
        process.exitCode = 1;
    } finally {
        await sequelize.close();
    }
}

testarConexao();