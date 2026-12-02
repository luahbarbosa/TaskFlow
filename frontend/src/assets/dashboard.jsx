import { useNavigate } from "react-router";

function Dashboard() {
    const navigate = useNavigate();

    function sair() {
        // Remover token salvo
        localStorage.removeItem("token");

        // Redirecionar para o login
        navigate("/login");
    }

    return (
        <div>
            <h1>Dashboard do TaskFlow</h1>

            <button onClick={sair}>
                Sair
            </button>
        </div>
    );
}

export default Dashboard;