const bcrypt = require("bcrypt");
const Usuario = require("../model/Usuario");

const userController = {
    create: async(req,res)=>{
        try {
            const nome = typeof req.body.nome === "string" ? req.body.nome.trim() : "";
            const idade = Number(req.body.idade);
            const email = typeof req.body.email === "string"
                ? req.body.email.trim().toLowerCase()
                : "";
            const senha = req.body.senha;

            if (!nome || !Number.isInteger(idade) || idade < 1 || idade > 120 || !email || typeof senha !== "string") {
                return res.status(400).json({ mensagem: "Preencha todos os campos corretamente." });
            }
            if (nome.length > 100 || email.length > 150) {
                return res.status(400).json({ mensagem: "Nome ou e-mail excede o tamanho permitido." });
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return res.status(400).json({ mensagem: "Digite um e-mail válido." });
            }
            if (senha.length < 6) {
                return res.status(400).json({ mensagem: "A senha deve ter pelo menos 6 caracteres." });
            }

            const existente = await Usuario.findOne({ where: { email } });
            if (existente) {
                return res.status(409).json({ mensagem: "Este e-mail já está cadastrado." });
            }

            const senhaHash = await bcrypt.hash(senha, 10);
            const response = await Usuario.create({
                nome,
                idade,
                email,
                senha: senhaHash
            });
            return res.status(201).json({
                mensagem: "Conta criada com sucesso!",
                usuario: {
                    id: response.id,
                    nome: response.nome,
                    idade: response.idade,
                    email: response.email
                }
            });
        } catch (error) {
            console.error("Erro no cadastro:", error.message);
            if (error.name === "SequelizeConnectionError" || error.name === "SequelizeHostNotFoundError") {
                return res.status(503).json({
                    mensagem: "Não foi possível conectar ao PostgreSQL. Confira POSTGRES_PASSWORD em backend/.env e reinicie o backend."
                });
            }
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(409).json({ mensagem: "Este e-mail já está cadastrado." });
            }
            return res.status(500).json({ mensagem: "Erro ao realizar cadastro." });
        }
    },

    readAll: async(req,res)=>{
        try {
            const resultados = await Usuario.findAll();
            return res.status(200).send(resultados);
        } catch (error) {
            console.error("Erro ao consultar usuários:", error.message);
            return res.status(500).json({ mensagem: "Erro ao consultar usuários." });
        }
    },

    delete: async(req,res)=>{
        try {
            const removidos = await Usuario.destroy({ where: { id: req.params.id } });
            if (!removidos) {
                return res.status(404).json({ mensagem: "Usuário não encontrado." });
            }
            return res.status(200).json({ mensagem: "Usuário excluído com sucesso." });
        } catch (error) {
            console.error("Erro ao excluir usuário:", error.message);
            return res.status(500).json({ mensagem: "Erro ao excluir usuário." });
        }
    },

    readOne:  async(req,res)=>{
        try {
            const resultado = await Usuario.findByPk(req.params.id);
            if (!resultado) {
                return res.status(404).json({ mensagem: "Usuário não encontrado." });
            }
            return res.status(200).send(resultado);
        } catch (error) {
            console.error("Erro ao consultar usuário:", error.message);
            return res.status(500).json({ mensagem: "Erro ao consultar usuário." });
        }
    },

    update: async(req,res)=>{
        try {
            const usuario = await Usuario.unscoped().findByPk(req.params.id);
            if (!usuario) {
                return res.status(404).json({ mensagem: "Usuário não encontrado." });
            }

            const { nome, idade, email, senha } = req.body;
            if (nome !== undefined) usuario.nome = nome.trim();
            if (idade !== undefined) usuario.idade = Number(idade);
            if (email !== undefined) usuario.email = email.trim().toLowerCase();
            if (senha !== undefined) {
                if (typeof senha !== "string" || senha.length < 6) {
                    return res.status(400).json({ mensagem: "A senha deve ter pelo menos 6 caracteres." });
                }
                usuario.senha = await bcrypt.hash(senha, 10);
            }
            await usuario.save();
            return res.status(200).json({ mensagem: "Usuário atualizado com sucesso." });
        } catch (error) {
            console.error("Erro ao atualizar usuário:", error.message);
            return res.status(500).json({ mensagem: "Erro ao atualizar usuário." });
        }
    }
}

module.exports = userController;