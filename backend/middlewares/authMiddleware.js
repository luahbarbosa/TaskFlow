
const jwt = require("jsonwebtoken");

function autenticar(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                mensagem: "Token não informado."
            });
        }

        const correspondencia = authHeader.match(/^Bearer\s+(\S+)$/i);
        if (!correspondencia) {
            return res.status(401).json({
                mensagem: "Formato do token inválido."
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                mensagem: "A autenticação não está configurada no servidor."
            });
        }

        const decoded = jwt.verify(correspondencia[1], process.env.JWT_SECRET);
        if (!decoded.id) {
            return res.status(401).json({
                mensagem: "Token inválido ou expirado."
            });
        }
        req.usuarioId = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({
            mensagem: "Token inválido ou expirado."
        });
    }
}

module.exports = autenticar;
