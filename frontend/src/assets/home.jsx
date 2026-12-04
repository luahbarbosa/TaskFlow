import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import api from '../../services/api.js';
import './home.css'; 

const prioridadeParaApi = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta'
};

const mapearTarefa = (tarefa) => ({
  ...tarefa,
  prioridade: tarefa.prioridade?.toLowerCase() === 'média'
    ? 'media'
    : tarefa.prioridade?.toLowerCase(),
  concluida: tarefa.status === 'Concluída',
  subtarefas: (tarefa.subtarefas || []).map(sub => ({
    ...sub,
    id: sub._id,
    feita: sub.concluida
  }))
});

const mensagemErro = (error) =>
  error.response?.data?.msg ||
  error.response?.data?.mensagem ||
  'Não foi possível concluir a operação.';

export default function Home() {
  const navigate = useNavigate();
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(
    () => Boolean(localStorage.getItem('token'))
  );
  const [tarefas, setTarefas] = useState([
  ]);
  const [filtroPrioridade, setFiltroPrioridade] = useState('todas');
  const [ordenarPorPrioridade, setOrdenarPorPrioridade] = useState(false);

  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState('media');
  const [dataLimite, setDataLimite] = useState('');

  const [editandoId, setEditandoId] = useState(null);
  const [novoTituloEdit, setNovoTituloEdit] = useState('');
  const [novaSubtarefa, setNovaSubtarefa] = useState({});

  const tratarErro = (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      setUsuarioAutenticado(false);
      setTarefas([]);
      alert('Sua sessão expirou ou não é válida. Faça login novamente.');
      navigate('/login', { replace: true });
      return;
    }

    alert(mensagemErro(error));
  };

  useEffect(() => {
    if (!usuarioAutenticado) return;

    const carregarTarefas = async () => {
      try {
        const { data } = await api.get('/api/tarefas');
        setTarefas(data.tarefas.map(mapearTarefa));
      } catch (error) {
        tratarErro(error);
      }
    };

    carregarTarefas();
  }, [usuarioAutenticado]);

  const sair = () => {
    localStorage.removeItem('token');
    setUsuarioAutenticado(false);
    setTarefas([]);
  };

  const adicionarTarefa = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    try {
      const { data } = await api.post('/api/tarefas', {
        titulo,
        prioridade: prioridadeParaApi[prioridade],
        dataLimite
      });
      setTarefas([...tarefas, mapearTarefa(data.response)]);
      setTitulo('');
      setPrioridade('media');
      setDataLimite('');
    } catch (error) {
      tratarErro(error);
    }
  };

  const excluirTarefa = async (id) => {
    try {
      await api.delete(`/api/tarefas/${id}`);
      setTarefas(tarefas.filter(t => t._id !== id));
    } catch (error) {
      tratarErro(error);
    }
  };

  const alternarConclusao = async (id) => {
    const tarefa = tarefas.find(t => t._id === id);
    if (!tarefa) return;

    const status = tarefa.concluida ? 'Pendente' : 'Concluída';
    try {
      await api.put(`/api/tarefas/${id}`, {
        titulo: tarefa.titulo,
        descricao: tarefa.descricao,
        prioridade: prioridadeParaApi[tarefa.prioridade],
        status,
        dataLimite: tarefa.dataLimite
      });
      setTarefas(tarefas.map(t => t._id === id
        ? { ...t, status, concluida: status === 'Concluída' }
        : t
      ));
    } catch (error) {
      tratarErro(error);
    }
  };

  const salvarEdicao = async (id) => {
    if (!novoTituloEdit.trim()) return;
    const tarefa = tarefas.find(t => t._id === id);
    if (!tarefa) return;

    try {
      await api.put(`/api/tarefas/${id}`, {
        titulo: novoTituloEdit,
        descricao: tarefa.descricao,
        prioridade: prioridadeParaApi[tarefa.prioridade],
        status: tarefa.status || (tarefa.concluida ? 'Concluída' : 'Pendente'),
        dataLimite: tarefa.dataLimite
      });
      setTarefas(tarefas.map(t => t._id === id
        ? { ...t, titulo: novoTituloEdit }
        : t
      ));
      setEditandoId(null);
    } catch (error) {
      tratarErro(error);
    }
  };

  const adicionarSubtarefa = async (tarefaId) => {
    const texto = novaSubtarefa[tarefaId];
    if (!texto || !texto.trim()) return;

    try {
      const { data } = await api.post(`/api/tarefas/${tarefaId}/subtarefas`, {
        titulo: texto
      });
      setTarefas(tarefas.map(t => t._id === tarefaId ? mapearTarefa(data.tarefa) : t));
      setNovaSubtarefa({ ...novaSubtarefa, [tarefaId]: '' });
    } catch (error) {
      tratarErro(error);
    }
  };

  const alternarSubtarefa = async (tarefaId, subId) => {
    const tarefa = tarefas.find(t => t._id === tarefaId);
    const subtarefa = tarefa?.subtarefas.find(sub => sub.id === subId);
    if (!subtarefa) return;

    try {
      const { data } = await api.put(`/api/tarefas/${tarefaId}/subtarefas/${subId}`, {
        concluida: !subtarefa.feita
      });
      setTarefas(tarefas.map(t => t._id === tarefaId ? mapearTarefa(data.tarefa) : t));
    } catch (error) {
      tratarErro(error);
    }
  };

  const removerSubtarefa = async (tarefaId, subId) => {
    try {
      const { data } = await api.delete(`/api/tarefas/${tarefaId}/subtarefas/${subId}`);
      setTarefas(tarefas.map(t => t._id === tarefaId ? mapearTarefa(data.tarefa) : t));
    } catch (error) {
      tratarErro(error);
    }
  };

  const pesoPrioridade = { alta: 3, media: 2, baixa: 1 };

  const tarefasExibidas = tarefas
    .filter(t => filtroPrioridade === 'todas' || t.prioridade === filtroPrioridade)
    .sort((a, b) => {
      if (!ordenarPorPrioridade) return 0;
      return pesoPrioridade[b.prioridade] - pesoPrioridade[a.prioridade];
    });

  return (
    <div className="home-container">
      <nav className="home-navigation" aria-label="Navegação da conta">
        <Link className="home-nav-link" to="/perfil">Perfil</Link>
        {usuarioAutenticado ? (
          <button type="button" className="home-nav-button" onClick={sair}>
            Sair
          </button>
        ) : (
          <>
            <Link className="home-nav-link" to="/login">Entrar</Link>
            <Link className="home-nav-link home-nav-signup" to="/cadastro">
              Criar conta
            </Link>
          </>
        )}
      </nav>
      <h1>Minhas Tarefas</h1>

      {/* Formulário de Nova Tarefa */}
      <form onSubmit={adicionarTarefa} className="task-form">
        <input 
          type="text" 
          placeholder="Título da tarefa..." 
          value={titulo} 
          onChange={e => setTitulo(e.target.value)} 
          required 
        />
        <select value={prioridade} onChange={e => setPrioridade(e.target.value)}>
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
        </select>
        <input 
          type="date" 
          value={dataLimite} 
          onChange={e => setDataLimite(e.target.value)} 
          required 
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Controles de Filtro e Ordenação */}
      <div className="filters-box">
        <label>
          Filtrar por prioridade: {' '}
          <select value={filtroPrioridade} onChange={e => setFiltroPrioridade(e.target.value)}>
            <option value="todas">Todas</option>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <input 
            type="checkbox" 
            checked={ordenarPorPrioridade} 
            onChange={e => setOrdenarPorPrioridade(e.target.checked)} 
          />
          Ordenar por maior prioridade
        </label>
      </div>

      {/* Lista de Tarefas */}
      <div>
        {tarefasExibidas.map(tarefa => (
          <div key={tarefa._id} className={`task-card ${tarefa.concluida ? 'concluida' : ''}`}>
            
            {/* Cabeçalho da Tarefa */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {editandoId === tarefa._id ? (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text"
                    value={novoTituloEdit} 
                    onChange={e => setNovoTituloEdit(e.target.value)} 
                  />
                  <button onClick={() => salvarEdicao(tarefa._id)}>Salvar</button>
                </div>
              ) : (
                <h3 style={{ textDecoration: tarefa.concluida ? 'line-through' : 'none', margin: 0 }}>
                  {tarefa.titulo} 
                  <span className="priority-badge">
                    {tarefa.prioridade.toUpperCase()}
                  </span>
                </h3>
              )}

              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={() => alternarConclusao(tarefa._id)}>
                  {tarefa.concluida ? 'Reabrir' : 'Concluir'}
                </button>
                <button onClick={() => { setEditandoId(tarefa._id); setNovoTituloEdit(tarefa.titulo); }}>
                  Editar
                </button>
                <button onClick={() => excluirTarefa(tarefa._id)} className="btn-danger">
                  Excluir
                </button>
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#666', margin: '8px 0 0 0' }}>Prazo: {tarefa.dataLimite || 'Sem data'}</p>

            {/* Área de Subtarefas */}
            <div className="subtasks-section">
              <strong style={{ fontSize: '13px', color: '#4a2e7a' }}>Subtarefas:</strong>
              <ul style={{ listStyle: 'none', padding: 0, margin: '6px 0' }}>
                {tarefa.subtarefas.map(sub => (
                  <li key={sub.id} className="subtask-item">
                    <input 
                      type="checkbox" 
                      checked={sub.feita} 
                      onChange={() => alternarSubtarefa(tarefa._id, sub.id)} 
                    />
                    <span style={{ textDecoration: sub.feita ? 'line-through' : 'none', fontSize: '14px' }}>
                      {sub.titulo}
                    </span>
                    <button onClick={() => removerSubtarefa(tarefa._id, sub.id)} style={{ fontSize: '10px', padding: '2px 6px', background: '#ccc' }}>x</button>
                  </li>
                ))}
              </ul>

              {/* Adicionar Subtarefa */}
              <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
                <input 
                  type="text" 
                  placeholder="Nova subtarefa..." 
                  value={novaSubtarefa[tarefa._id] || ''} 
                  onChange={e => setNovaSubtarefa({ ...novaSubtarefa, [tarefa._id]: e.target.value })}
                  style={{ padding: '6px 10px', fontSize: '13px', borderRadius: '6px', border: '1px solid #ddd', flex: 1 }}
                />
                <button onClick={() => adicionarSubtarefa(tarefa._id)} style={{ fontSize: '13px', padding: '6px 10px' }}>+ Add</button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}