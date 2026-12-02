
import jwt from "jsonwebtoken";

function autenticar(req, res, next) {
    try {
        // Receber o token enviado no cabeçalho
        const authHeader = req.headers.authorization;

        // Verificar se o token foi enviado
        if (!authHeader) {
            return res.status(401).json({
                mensagem: "Token não informado."
            });
        }

        // Separar o Bearer do token
        const [tipo, token] = authHeader.split(" ");

        if (tipo !== "Bearer" || !token) {
            return res.status(401).json({
                mensagem: "Formato do token inválido."
            });
        }

        // Validar o token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Colocar o ID do usuário na requisição
        req.usuarioId = decoded.id;

        // Permitir que a requisição continue
        next();

    } catch (error) {
        return res.status(401).json({
            mensagem: "Token inválido ou expirado."
        });
    }
}

export default autenticar;
