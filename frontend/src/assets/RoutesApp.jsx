import Cadastro from "./Cadastro.jsx"
import Login from "./Login.jsx"
import{BrowserRouter, Routes, Route} from "react-router";

function RoutesApp() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" exact element = {<Login/>}/>
                <Route path="/cadastro" element = {<Cadastro/>}/>
            </Routes> 
        </BrowserRouter>
    )
} 

export default RoutesApp;
