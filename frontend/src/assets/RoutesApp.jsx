import Cadastro from "./Cadastro.jsx";
import Login from "./Login.jsx";
import Dashboard from "./dashboard.jsx";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router";

function RotaProtegida() {
    const token = localStorage.getItem("token");

    return token ? <Outlet /> : <Navigate to="/login" replace />;
}

function RoutesApp() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} /> 
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element = {<Cadastro/>}/>
                <Route element={<RotaProtegida />}>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />
                </Route>
            </Routes> 
        </BrowserRouter>
    )
} 

export default RoutesApp;
