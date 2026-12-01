const mongoose = require("mongoose")

async function main( ) {
    try {
        mongoose.set("strictQuery", true);

        await mongoose.connect('mongodb+srv://dboragomes20_db_user:WbhtL7qFQlZmAAbf@cluster0.takcze2.mongodb.net/');

        console.log("conectado!");

    } catch (error) {
        console.log(error);
    }   
}

module.exports = main;