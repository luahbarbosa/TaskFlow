
import axios from "axios";

// Criar uma configuração centralizada do Axios
const api = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
        "Content-Type": "application/json"
    }
});

// Interceptor: executado antes de cada requisição
api.interceptors.request.use(
    (config) => {
        // Buscar token salvo no navegador
        const token = localStorage.getItem("token");

        // Se existir token, enviar no cabeçalho
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
