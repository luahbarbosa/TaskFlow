import Cadastro from "./Cadastro.jsx";
import Login from "./Login.jsx";
import Perfil from "./perfil.jsx";
import Home from "./home.jsx";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router";

function RotaProtegida() {
    const token = localStorage.getItem("token");

    return token ? <Outlet /> : <Navigate to="/cadastro" replace />;
}

function RoutesApp() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} /> 
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element = {<Cadastro/>}/>
                <Route path="/perfil" element={<Perfil />} />
            </Routes> 
        </BrowserRouter>
    )
} 

export default RoutesApp;
