const pool = require('../database/connection');

async function listar() {
  const [rows] = await pool.execute(
    'SELECT id, nome, descricao, preco, duracao FROM servicos ORDER BY id'
  );
  return rows;
}

async function buscar(id) {
  const [rows] = await pool.execute(
    'SELECT id, nome, descricao, preco, duracao FROM servicos WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

async function criar({ nome, descricao, preco, duracao }) {
  const [result] = await pool.execute(
    'INSERT INTO servicos (nome, descricao, preco, duracao) VALUES (?, ?, ?, ?)',
    [nome.trim(), descricao.trim(), preco, duracao]
  );
  return buscar(result.insertId);
}

async function excluir(id) {
  const [result] = await pool.execute('DELETE FROM servicos WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = { listar, buscar, criar, excluir };
