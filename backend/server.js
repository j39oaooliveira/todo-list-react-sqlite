const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /tarefas - Listar todas as tarefas
app.get('/tarefas', (req, res) => {
  const sql = 'SELECT * FROM tarefas ORDER BY id DESC';
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao buscar tarefas.' });
    }
    res.json(rows);
  });
});

// POST /tarefas - Cadastrar nova tarefa
app.post('/tarefas', (req, res) => {
  const { descricao } = req.body;

  if (!descricao || !descricao.trim()) {
    return res.status(400).json({ erro: 'A descrição da tarefa é obrigatória.' });
  }

  const sql = 'INSERT INTO tarefas (descricao, concluida) VALUES (?, 0)';
  db.run(sql, [descricao.trim()], function (err) {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao cadastrar tarefa.' });
    }

    db.get('SELECT * FROM tarefas WHERE id = ?', [this.lastID], (err, row) => {
      if (err) {
        return res.status(500).json({ erro: 'Erro ao recuperar tarefa criada.' });
      }
      res.status(201).json(row);
    });
  });
});

// PUT /tarefas/:id - Atualizar status (concluida) e/ou descrição da tarefa
app.put('/tarefas/:id', (req, res) => {
  const { id } = req.params;
  const { descricao, concluida } = req.body;

  db.get('SELECT * FROM tarefas WHERE id = ?', [id], (err, tarefaAtual) => {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao consultar tarefa.' });
    }
    if (!tarefaAtual) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }

    const novaDescricao =
      descricao !== undefined ? descricao.trim() : tarefaAtual.descricao;
    const novoStatus =
      concluida !== undefined ? (concluida ? 1 : 0) : tarefaAtual.concluida;

    if (!novaDescricao) {
      return res.status(400).json({ erro: 'A descrição não pode ficar vazia.' });
    }

    const sql = 'UPDATE tarefas SET descricao = ?, concluida = ? WHERE id = ?';
    db.run(sql, [novaDescricao, novoStatus, id], function (updateErr) {
      if (updateErr) {
        return res.status(500).json({ erro: 'Erro ao atualizar tarefa.' });
      }

      db.get('SELECT * FROM tarefas WHERE id = ?', [id], (fetchErr, updatedRow) => {
        if (fetchErr) {
          return res.status(500).json({ erro: 'Erro ao retornar tarefa atualizada.' });
        }
        res.json(updatedRow);
      });
    });
  });
});

// DELETE /tarefas/:id - Excluir tarefa
app.delete('/tarefas/:id', (req, res) => {
  const { id } = req.params;

  const sql = 'DELETE FROM tarefas WHERE id = ?';
  db.run(sql, [id], function (err) {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao excluir tarefa.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ erro: 'Tarefa não encontrada.' });
    }
    res.json({ mensagem: 'Tarefa excluída com sucesso.' });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});