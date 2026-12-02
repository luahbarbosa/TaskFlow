
import { Navigate, Outlet } from "react-router-dom";

function RotaProtegida() {
    const token = localStorage.getItem("token");

    // Se não houver token, redireciona para o login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Se houver token, permite acessar a página
    return <Outlet />;
}

export default RotaProtegida;
