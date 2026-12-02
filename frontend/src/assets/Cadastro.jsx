import "./Cadastro.css";
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';

function Cadastro() {
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [erro, setErro] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

     const handleCadastro = async (e) => {
        e.preventDefault();
        setErro("");

        // Conferir senhas
        if (senha !== confirmarSenha) {
            setErro("As senhas não coincidem!");
            return;
        }

        if (senha.length < 6) {
            setErro("A senha deve ter pelo menos 6 caracteres.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:3000/api/user/cadastro",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        nome,
                        idade,
                        email,
                        senha,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setErro(data.mensagem || "Erro ao realizar cadastro.");
                return;
            }

            alert(data.mensagem);

            // Limpar campos após cadastro
            setNome("");
            setIdade("");
            setEmail("");
            setSenha("");
            setConfirmarSenha("");
            navigate('/login');

        } catch (error) {
            console.error("Erro:", error);
            setErro("Não foi possível conectar ao servidor.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancelar = () => {
        setNome("");
        setIdade("");
        setEmail("");
        setSenha("");
        setConfirmarSenha("");
        setErro("");
    };



    return (
        <div className="pagina-cadastro">

            <div className="card-cadastro">

                <h2 className="cabecalho-cadastro">
                    Criar Conta
                </h2>

                {erro && <div className="alert alert-danger" style={{ color: 'red', marginBottom: '15px', textAlign: 'center' }}>{erro}</div>}

                <form onSubmit={handleCadastro} id="formCadastro">

                    <div className="mb-3">
                        <label htmlFor="nome" className="form-label">
                            Nome
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            id="nome"
                            placeholder="Digite seu nome"
                            required
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="idade" className="form-label">
                            Idade
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            id="idade"
                            placeholder="Digite sua idade"
                            min="1"
                            max="120"
                            required
                            value={idade}
                            onChange={(e) => setIdade(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            E-mail
                        </label>

                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            placeholder="Digite seu e-mail"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="senha" className="form-label">
                            Senha
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            id="senha"
                            placeholder="Crie uma senha"
                            required
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="confirmarSenha" className="form-label">
                            Confirmar senha
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            id="confirmarSenha"
                            placeholder="Digite a senha novamente"
                            required
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn btn-roxo w-100" disabled={loading}>
                        {loading ? "Cadastrando..." : "Cadastrar" }
                    </button>

                    <button type="button" onClick={handleCancelar} className="btn btn-preto w-100" style={{ marginTop: "7px" }}>
                        Cancelar
                    </button>

                    <div  style={{ marginTop: "7px",  display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}> 
                        <p>Já tem uma conta? <Link to="/login">Faça login aqui</Link></p>
                    </div>

                </form>

            </div>
        </div>
    );
}

export default Cadastro;