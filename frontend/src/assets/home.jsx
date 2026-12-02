import { useState } from 'react';
import { Link } from 'react-router';
import './home.css'; // Com H maiúsculo

export default function Home() {
  const [usuarioAutenticado, setUsuarioAutenticado] = useState(
    () => Boolean(localStorage.getItem('token'))
  );
  const [tarefas, setTarefas] = useState([
    {
      _id: '1',
      titulo: 'Entregar projeto integrado',
      prioridade: 'alta',
      dataLimite: '2026-12-09',
      concluida: false,
      subtarefas: [
        { id: 's1', titulo: 'Conectar MongoDB', feita: true },
        { id: 's2', titulo: 'Testar Login SQL', feita: false }
      ]
    }
  ]);
  const [filtroPrioridade, setFiltroPrioridade] = useState('todas');
  const [ordenarPorPrioridade, setOrdenarPorPrioridade] = useState(false);

  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState('media');
  const [dataLimite, setDataLimite] = useState('');

  const [editandoId, setEditandoId] = useState(null);
  const [novoTituloEdit, setNovoTituloEdit] = useState('');
  const [novaSubtarefa, setNovaSubtarefa] = useState({});

  const sair = () => {
    localStorage.removeItem('token');
    setUsuarioAutenticado(false);
  };

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    const nova = {
      _id: Date.now().toString(),
      titulo,
      prioridade,
      dataLimite,
      concluida: false,
      subtarefas: []
    };

    setTarefas([...tarefas, nova]);
    setTitulo('');
    setPrioridade('media');
    setDataLimite('');
  };

  const excluirTarefa = (id) => {
    setTarefas(tarefas.filter(t => t._id !== id));
  };

  const alternarConclusao = (id) => {
    setTarefas(tarefas.map(t => 
      t._id === id ? { ...t, concluida: !t.concluida } : t
    ));
  };

  const salvarEdicao = (id) => {
    if (!novoTituloEdit.trim()) return;
    setTarefas(tarefas.map(t => 
      t._id === id ? { ...t, titulo: novoTituloEdit } : t
    ));
    setEditandoId(null);
  };

  const adicionarSubtarefa = (tarefaId) => {
    const texto = novaSubtarefa[tarefaId];
    if (!texto || !texto.trim()) return;

    const sub = { id: Date.now().toString(), titulo: texto, feita: false };

    setTarefas(tarefas.map(t => 
      t._id === tarefaId ? { ...t, subtarefas: [...t.subtarefas, sub] } : t
    ));
    setNovaSubtarefa({ ...novaSubtarefa, [tarefaId]: '' });
  };

  const alternarSubtarefa = (tarefaId, subId) => {
    setTarefas(tarefas.map(t => {
      if (t._id !== tarefaId) return t;
      const subsAtualizadas = t.subtarefas.map(s => 
        s.id === subId ? { ...s, feita: !s.feita } : s
      );
      return { ...t, subtarefas: subsAtualizadas };
    }));
  };

  const removerSubtarefa = (tarefaId, subId) => {
    setTarefas(tarefas.map(t => {
      if (t._id !== tarefaId) return t;
      return { ...t, subtarefas: t.subtarefas.filter(s => s.id !== subId) };
    }));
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
        <Link className="home-nav-link" to="/dashboard">Dashboard</Link>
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