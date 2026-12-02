const { DataTypes } = require("sequelize");
const sequelize = require("../database/sequelize");

const Usuario = sequelize.define("Usuario", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    idade: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    email: {
        type: DataTypes.STRING(150),
        allowNull: true,
        unique: true
    },
    senha: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    criado_em: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: "usuarios",
    schema: "public",
    timestamps: false,
    defaultScope: {
        attributes: { exclude: ["senha"] }
    }
});

module.exports = Usuario;
