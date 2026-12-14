export function Indicadores({ total, pendentes, concluidas }) {
  const porcentagem = total > 0 ? Math.round((concluidas / total) * 100) : 0;

  return (
    <section className="indicadores-container">
      <div className="cards-grid">
        <div className="card-indicador">
          <span className="numero">{total}</span>
          <span className="rotulo">TOTAL</span>
        </div>
        <div className="card-indicador pendente">
          <span className="numero">{pendentes}</span>
          <span className="rotulo">PENDENTES</span>
        </div>
        <div className="card-indicador concluida">
          <span className="numero">{concluidas}</span>
          <span className="rotulo">CONCLUÍDAS</span>
        </div>
      </div>

      <div className="progresso-wrapper">
        <div className="progresso-texto">
          <span>Progresso geral</span>
          <strong>{porcentagem}% concluído</strong>
        </div>
        <div className="barra-fundo">
          <div
            className="barra-preenchimento"
            style={{ width: `${porcentagem}%` }}
          />
        </div>
      </div>
    </section>
  );
}  