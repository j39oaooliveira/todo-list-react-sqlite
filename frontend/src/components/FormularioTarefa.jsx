import { useState } from 'react';

export function FormularioTarefa({ onAdicionar }) {
  const [descricao, setDescricao] = useState('');
  const [erroLocal, setErroLocal] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    if (!descricao.trim()) {
      setErroLocal('Digite uma descrição antes de adicionar.');
      return;
    }

    setErroLocal('');
    const sucesso = await onAdicionar(descricao);
    if (sucesso) {
      setDescricao('');
    }
  }

  return (
    <form className="form-tarefa" onSubmit={handleSubmit}>
      <div className="input-grupo">
        <input
          type="text"
          placeholder="O que precisa ser feito?"
          value={descricao}
          onChange={(e) => {
            setDescricao(e.target.value);
            if (erroLocal) setErroLocal('');
          }}
        />
        <button type="submit">Adicionar</button>
      </div>
      {erroLocal && <p className="msg-erro">{erroLocal}</p>}
    </form>
  );
}