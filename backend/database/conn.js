const mongoose = require("mongoose");

async function main() {
    try {
        mongoose.set("strictQuery", true);

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB conectado com sucesso!");

    } catch (error) {
        console.log("Erro ao conectar MongoDB:", error.message);
    }
}

module.exports = main;