import React, { useState } from 'react';
import './Login.css'; // Importa o arquivo CSS

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Tentando entrar com: ${email}`);
  };

  if (!email || !senha) {
      setErro('Preencha todos os campos!');
      return;
    }

    setErro('');
    alert(`Tentando entrar com: ${email}`);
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
        <button type="submit" className="botao_dois">
          Cancelar
        </button>

        <div  style={{ marginTop: "12px",  display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center' }}> 
            <p>Não tem uma conta? <a href="/cadastro">Cadastre-se aqui</a></p>
        </div>
      </form>
    </div>
  );

export default Login;