import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../../services/api";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function buscarUsuario() {
            if (!localStorage.getItem("token")) {
                navigate("/login");
                return;
            }

            try {
                const resposta = await api.get("/api/auth/me");
                setUsuario(resposta.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                setErro(error.response?.data?.mensagem || "Não foi possível carregar o perfil.");
            } finally {
                setCarregando(false);
            }
        }

        buscarUsuario();
    }, [navigate]);

    function sair() {
        localStorage.removeItem("token");
        navigate("/login");
    }

    if (carregando) {
        return (
            <div className="pagina-dashboard">
                <div className="card-dashboard">
                    <p className="perfil-email">Carregando...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pagina-dashboard">
            <div className="card-dashboard">
                <h1 className="titulo-dashboard">Perfil</h1>

                {erro && <p className="perfil-email">{erro}</p>}

                {usuario && (
                    <div className="perfil">
                        <div className="avatar">{usuario.nome?.charAt(0)?.toUpperCase() || "?"}</div>
                        <h2 className="perfil-nome">{usuario.nome}</h2>
                        <p className="perfil-email">{usuario.email}</p>
                        <div className="info">
                            <p><strong>Idade:</strong> {usuario.idade}</p>
                        </div>
                    </div>
                )}

                <button className="btn-roxo w-100" onClick={sair}>
                    Sair
                </button>
                <button
                    className="btn-branco w-100"
                    onClick={() => navigate(-1)}
                    style={{ marginTop: "10px" }}
                >
                    Voltar
                </button>
            </div>
        </div>
    );
}

export default Dashboard;