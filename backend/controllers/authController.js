const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Usuario = require("../model/Usuario");

async function login(req, res) {
    try {
        // Receber e-mail e senha enviados pelo frontend
        const { email, senha } = req.body;
        const emailLimpo = String(email || "").trim().toLowerCase();

        // Verificar se os campos foram preenchidos
        if (typeof email !== "string" || typeof senha !== "string" || !emailLimpo || !senha) {
            return res.status(400).json({
                mensagem: "E-mail e senha são obrigatórios."
            });
        }

        // Buscar usuário no banco pelo e-mail
        const usuario = await Usuario.unscoped().findOne({
            where: { email: emailLimpo }
        });

        // Verificar se o usuário existe
        if (!usuario) {
            return res.status(401).json({
                mensagem: "E-mail ou senha inválidos."
            });
        }

        // Comparar senha digitada com hash armazenado
        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        // Verificar se a senha está correta
        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: "E-mail ou senha inválidos."
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET não configurado.");
            return res.status(500).json({
                mensagem: "A autenticação não está configurada no servidor."
            });
        }

        // Gerar o token JWT
        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        // Retornar sucesso e token
        return res.status(200).json({
            mensagem: "Login realizado com sucesso!",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                idade: usuario.idade,
                email: usuario.email
            }
        });

    } catch (error) {
        console.error("Erro no login:", error.message);
        if (error.name === "SequelizeConnectionError" || error.name === "SequelizeHostNotFoundError") {
            return res.status(503).json({
                mensagem: "Não foi possível conectar ao PostgreSQL. Confira POSTGRES_PASSWORD em backend/.env e reinicie o backend."
            });
        }

        return res.status(500).json({
            mensagem: "Erro interno ao realizar login."
        });
    }
}

async function obterPerfil(req, res) {
    try {
        const usuario = await Usuario.findByPk(req.usuarioId);
        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado."
            });
        }

        return res.status(200).json({
            id: usuario.id,
            nome: usuario.nome,
            idade: usuario.idade,
            email: usuario.email
        });
    } catch (error) {
        console.error("Erro ao buscar perfil:", error.message);
        if (error.name === "SequelizeConnectionError" || error.name === "SequelizeHostNotFoundError") {
            return res.status(503).json({
                mensagem: "Não foi possível conectar ao PostgreSQL."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao buscar os dados do usuário."
        });
    }
}

module.exports = { login, obterPerfil };
