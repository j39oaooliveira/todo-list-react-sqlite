import { useEffect, useState } from 'react';
import {
  atualizarTarefa,
  criarTarefa,
  excluirTarefa,
  listarTarefas,
} from './services/api';
import { Indicadores } from './components/Indicadores';
import { FormularioTarefa } from './components/FormularioTarefa';
import { FiltrosTarefa } from './components/FiltrosTarefa';
import { ItemTarefa } from './components/ItemTarefa';
import './App.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [ordenacao, setOrdenacao] = useState('desc');
  const [contadores, setContadores] = useState({
    total: 0,
    pendentes: 0,
    concluidas: 0,
  });
  const [carregando, setCarregando] = useState(true);
  const [erroApi, setErroApi] = useState('');

  // Carrega as tarefas do SQLite ao iniciar a aplicação
  useEffect(() => {
    async function carregarDadosIniciais() {
      try {
        setCarregando(true);
        const dados = await listarTarefas();
        setTarefas(dados);
        setErroApi('');
      } catch (err) {
        setErroApi('Não foi possível conectar ao servidor backend.');
      } finally {
        setCarregando(false);
      }
    }

    carregarDadosIniciais();
  }, []);

  // Atualiza automaticamente os indicadores sempre que 'tarefas' mudar
  useEffect(() => {
    const total = tarefas.length;
    const concluidas = tarefas.filter((t) => t.concluida === 1).length;
    const pendentes = total - concluidas;

    setContadores({ total, pendentes, concluidas });
  }, [tarefas]);

  async function handleAdicionarTarefa(descricao) {
    try {
      const nova = await criarTarefa(descricao);
      setTarefas((prev) => [nova, ...prev]);
      setErroApi('');
      return true;
    } catch (err) {
      setErroApi(err.message);
      return false;
    }
  }

  async function handleAlternarStatus(tarefa) {
    try {
      const novoStatus = tarefa.concluida === 1 ? 0 : 1;
      const atualizada = await atualizarTarefa(tarefa.id, {
        concluida: novoStatus,
      });
      setTarefas((prev) =>
        prev.map((item) => (item.id === tarefa.id ? atualizada : item))
      );
    } catch (err) {
      setErroApi(err.message);
    }
  }

  async function handleEditarTarefa(id, novaDescricao) {
    try {
      const atualizada = await atualizarTarefa(id, {
        descricao: novaDescricao,
      });
      setTarefas((prev) =>
        prev.map((item) => (item.id === id ? atualizada : item))
      );
    } catch (err) {
      setErroApi(err.message);
    }
  }

  async function handleExcluirTarefa(id) {
    try {
      await excluirTarefa(id);
      setTarefas((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setErroApi(err.message);
    }
  }

  const tarefasExibidas = tarefas
    .filter((tarefa) => {
      if (filtro === 'pendentes') return tarefa.concluida === 0;
      if (filtro === 'concluidas') return tarefa.concluida === 1;
      return true;
    })
    .sort((a, b) => {
      const dataA = new Date(a.data_criacao).getTime() || a.id;
      const dataB = new Date(b.data_criacao).getTime() || b.id;
      return ordenacao === 'desc' ? dataB - dataA : dataA - dataB;
    });

  return (
    <main className="container">
      <header className="cabecalho">
        <h1>Gerenciador de Tarefas</h1>
        <p>React, Hooks & SQLite</p>
      </header>

      <Indicadores
        total={contadores.total}
        pendentes={contadores.pendentes}
        concluidas={contadores.concluidas}
      />

      <FormularioTarefa onAdicionar={handleAdicionarTarefa} />

      {erroApi && <div className="alerta-erro">{erroApi}</div>}

      <FiltrosTarefa
        filtro={filtro}
        setFiltro={setFiltro}
        ordenacao={ordenacao}
        setOrdenacao={setOrdenacao}
      />

      {carregando ? (
        <p className="estado-vazio">Carregando tarefas...</p>
      ) : tarefasExibidas.length === 0 ? (
        <p className="estado-vazio">Nenhuma tarefa encontrada para este filtro.</p>
      ) : (
        <ul className="lista-tarefas">
          {tarefasExibidas.map((tarefa) => (
            <ItemTarefa
              key={tarefa.id}
              tarefa={tarefa}
              onAlternarStatus={handleAlternarStatus}
              onEditar={handleEditarTarefa}
              onExcluir={handleExcluirTarefa}
            />
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;