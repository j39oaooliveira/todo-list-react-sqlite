import { useState } from 'react';

export function ItemTarefa({ tarefa, onAlternarStatus, onEditar, onExcluir }) {
  const [editando, setEditando] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarefa.descricao);

  const concluida = tarefa.concluida === 1;

  async function salvarEdicao() {
    if (!textoEditado.trim()) return;
    await onEditar(tarefa.id, textoEditado);
    setEditando(false);
  }

  function cancelarEdicao() {
    setTextoEditado(tarefa.descricao);
    setEditando(false);
  }

  function formatarData(dataStr) {
    if (!dataStr) return '';
    const data = new Date(dataStr.replace(' ', 'T'));
    return isNaN(data.getTime())
      ? dataStr
      : data.toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
  }

  return (
    <li className={`item-tarefa ${concluida ? 'tarefa-concluida' : ''}`}>
      <div className="tarefa-conteudo">
        <input
          type="checkbox"
          checked={concluida}
          onChange={() => onAlternarStatus(tarefa)}
          title={concluida ? 'Marcar como pendente' : 'Marcar como concluída'}
        />

        {editando ? (
          <input
            type="text"
            className="input-edicao"
            value={textoEditado}
            onChange={(e) => setTextoEditado(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') salvarEdicao();
              if (e.key === 'Escape') cancelarEdicao();
            }}
            autoFocus
          />
        ) : (
          <div className="tarefa-info">
            <span className="tarefa-descricao">{tarefa.descricao}</span>
            <div className="tarefa-meta">
              <span className={`badge ${concluida ? 'badge-ok' : 'badge-pend'}`}>
                {concluida ? 'Concluída' : 'Pendente'}
              </span>
              <span className="tarefa-data">
                Criada em: {formatarData(tarefa.data_criacao)}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="tarefa-acoes">
        {editando ? (
          <>
            <button type="button" className="btn-salvar" onClick={salvarEdicao}>
              Salvar
            </button>
            <button type="button" className="btn-cancelar" onClick={cancelarEdicao}>
              Cancelar
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="btn-editar"
              onClick={() => setEditando(true)}
            >
              Editar
            </button>
            <button
              type="button"
              className="btn-excluir"
              onClick={() => onExcluir(tarefa.id)}
            >
              Excluir
            </button>
          </>
        )}
      </div>
    </li>
  );
}