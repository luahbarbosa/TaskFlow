
import { Router } from "express";
import bcrypt from "bcrypt";
import Usuario from "../models/Usuario.js";

const router = Router();

router.post("/cadastro", async (req, res) => {
    try {
        const { nome, idade, email, senha } = req.body;

        // Validar campos
        if (!nome || !idade || !email || !senha) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos."
            });
        }

        // Validar nome
        if (nome.trim().length < 2) {
            return res.status(400).json({
                mensagem: "O nome deve ter pelo menos 2 caracteres."
            });
        }

        // Validar idade
        const idadeNumero = Number(idade);

        if (!Number.isInteger(idadeNumero) || idadeNumero < 1 || idadeNumero > 120) {
            return res.status(400).json({
                mensagem: "Digite uma idade válida."
            });
        }

        // Validar e-mail
        const emailLimpo = email.trim().toLowerCase();

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailValido.test(emailLimpo)) {
            return res.status(400).json({
                mensagem: "Digite um e-mail válido."
            });
        }

        // Validar senha
        if (senha.length < 6) {
            return res.status(400).json({
                mensagem: "A senha deve ter pelo menos 6 caracteres."
            });
        }

        // Verificar e-mail existente
        const usuarioExistente = await Usuario.findOne({
            where: { email: emailLimpo }
        });

        if (usuarioExistente) {
            return res.status(409).json({
                mensagem: "Este e-mail já está cadastrado."
            });
        }

        // Criptografar senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Criar usuário no PostgreSQL
        const novoUsuario = await Usuario.create({
            nome: nome.trim(),
            idade: idadeNumero,
            email: emailLimpo,
            senha: senhaHash
        });

        // Retornar resposta sem a senha
        return res.status(201).json({
            mensagem: "Conta criada com sucesso!",
            usuario: {
                id: novoUsuario.id,
                nome: novoUsuario.nome,
                idade: novoUsuario.idade,
                email: novoUsuario.email
            }
        });

    } catch (error) {
        console.error("Erro no cadastro:", error);

        // Caso o e-mail já exista no banco
        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                mensagem: "Este e-mail já está cadastrado."
            });
        }

        return res.status(500).json({
            mensagem: "Erro interno ao realizar cadastro."
        });
    }
});

export default router;
