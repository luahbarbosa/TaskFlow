import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './Login.css'; // Importa o arquivo CSS

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleCancelar = () => {
    setEmail('');
    setSenha('');
    setErro('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !senha) {
      setErro('Preencha todos os campos!');
      return;
    }

    setErro('');

    try {
      const resposta = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            senha
        })
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.mensagem || 'Não foi possível fazer login.');
        return;
      }

      localStorage.setItem('token', dados.token);
      navigate('/');
    } catch (error) {
      console.error('Erro no login:', error);
      setErro('Não foi possível conectar ao servidor.');
    }
  };

  return (
    <div className="pagina-login">
      <form onSubmit={handleSubmit} className="formulario">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Entrar</h2>
        {erro && <p style={{ color: 'red', textAlign: 'center', marginBottom: '15px' }}>{erro}</p>}

        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          required
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="input"
          required
        />

        <button type="submit" className="botao">
            Acessar
        </button>
        <button type="button" className="botao_dois" onClick={handleCancelar}>
          Cancelar
        </button>

        <div  style={{ marginTop: "12px",  display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}> 
            <p>Não tem uma conta? <Link to="/cadastro">Cadastre-se aqui</Link></p>
        </div>
      </form>
    </div>
  );
}

export default Login;