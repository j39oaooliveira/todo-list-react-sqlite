const API_URL = 'http://localhost:3001/tarefas';

export async function listarTarefas() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Falha ao carregar tarefas');
  return response.json();
}

export async function criarTarefa(descricao) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descricao }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.erro || 'Falha ao criar tarefa');
  }
  return response.json();
}

export async function atualizarTarefa(id, dados) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.erro || 'Falha ao atualizar tarefa');
  }
  return response.json();
}

export async function excluirTarefa(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Falha ao excluir tarefa');
  return response.json();
}