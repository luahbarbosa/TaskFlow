const { model } = require("mongoose");
const main = require("../database/conn");
const {User: UserModel, User} = require("../model/User");

const userController = {
    create: async(req,res)=>{
        try {
             //Criando um objeti do tipo UserModel
            const user = {
                name: req.body.name,
                idade: req.body.idade,
                email: req.body.email,
                senha: req.body.senha
            }

            //Enviar o dado para o banco de dados
            const response = await UserModel.create(user);
            res.status(201).json({response, msg:"Usuario cadastrado"});
        } catch (error) {
            console.log(error);
        }
    },

    readAll: async(req,res)=>{
        try {
            let resultados = await UserModel.find({});
            res.send(resultados).status(200);
        } catch (error) {
             console.log(error);
        }
    },

    delete: async(req,res)=>{
        try {
            let id = req.params.id;
            let resultado = await UserModel.deleteOne({_id: id});
            res.send(resultado).status(200);
        } catch (error) {
            console.log(error);
        }
    },

    readOne:  async(req,res)=>{
        try {
            let id = req.params.id;
            let resultado = await UserModel.findOne({_id: id});
             res.send(resultado).status(200);
        } catch (error) {
            console.log(error);
        }
    },

    update: async(req,res)=>{
        try {
        let id = req.params.id;
           const user = {
                name: req.body.name,
                idade: req.body.idade,
                email: req.body.email,
                senha: req.body.senha
            }
            let resultado = await UserModel.updateOne({_id: id}, {$set: user});
            res.send(resultado).status(200);
        } catch (error) {
            console.log(error);
        }
    }
}

module.exports = userController;