export function FiltrosTarefa({ filtro, setFiltro, ordenacao, setOrdenacao }) {
  return (
    <div className="filtros-barra">
      <div className="botoes-filtro">
        <button
          type="button"
          className={filtro === 'todas' ? 'ativo' : ''}
          onClick={() => setFiltro('todas')}
        >
          Todas
        </button>
        <button
          type="button"
          className={filtro === 'pendentes' ? 'ativo' : ''}
          onClick={() => setFiltro('pendentes')}
        >
          Pendentes
        </button>
        <button
          type="button"
          className={filtro === 'concluidas' ? 'ativo' : ''}
          onClick={() => setFiltro('concluidas')}
        >
          Concluídas
        </button>
      </div>

      <select
        className="select-ordenacao"
        value={ordenacao}
        onChange={(e) => setOrdenacao(e.target.value)}
        aria-label="Ordenar por data de cadastro"
      >
        <option value="desc">Mais recentes primeiro</option>
        <option value="asc">Mais antigas primeiro</option>
      </select>
    </div>
  );
}