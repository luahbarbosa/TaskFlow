const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    process.env.POSTGRES_DB || "TaskFlow",
    process.env.POSTGRES_USER || "postgres",
    process.env.POSTGRES_PASSWORD,
    {
        host: process.env.POSTGRES_HOST || "localhost",
        port: Number(process.env.POSTGRES_PORT || 5433),
        dialect: "postgres",
        logging: false
    }
);

module.exports = sequelize;

