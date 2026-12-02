const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]); //tive q adicionar essas duas linhas pois não estava funcioanndo a comunicação entre o Node.js e o servidor DNS da minha rede

const mongoose = require("mongoose")

async function main( ) { //criamos uma função assíncrona porque a conexão com o banco não acontece instantaneamente.
    try {
        mongoose.set("strictQuery", true);

        await mongoose.connect('mongodb+srv://dboragomes20_db_user:4f2KvGdUlfbiPdO2@cluster0.takcze2.mongodb.net/');

        console.log("MongoDB conectado com sucesso!");

    } catch (error) {
        console.log("Erro ao conectar MongoDB:", error.message);
    }
}

module.exports = main; //exportação da função permite que outros arquivos, como o app.js, utilizem nossa função de conexão.