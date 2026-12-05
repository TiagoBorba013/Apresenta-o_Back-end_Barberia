const pool = require('../database/connection');

async function listar() {
  const [rows] = await pool.execute(
    'SELECT id, nome, especialidade, telefone, foto_url FROM barbeiros ORDER BY id'
  );
  return rows;
}

async function buscar(id) {
  const [rows] = await pool.execute(
    'SELECT id, nome, especialidade, telefone, foto_url FROM barbeiros WHERE id = ?',
    [id]
  );
  return rows[0] || null;
}

async function criar({ nome, especialidade, telefone = null, foto_url = null }) {
  const [result] = await pool.execute(
    'INSERT INTO barbeiros (nome, especialidade, telefone, foto_url) VALUES (?, ?, ?, ?)',
    [nome.trim(), especialidade.trim(), telefone || null, foto_url || null]
  );
  return buscar(result.insertId);
}

async function excluir(id) {
  const [result] = await pool.execute('DELETE FROM barbeiros WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = { listar, buscar, criar, excluir };
