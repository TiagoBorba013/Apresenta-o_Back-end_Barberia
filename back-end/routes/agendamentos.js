const express = require('express');
const controller = require('../controllers/agendamentoController');
const pool = require('../database/connection');
const router = express.Router();

router.get('/', controller.listar);
router.post('/', controller.criar);
router.patch('/:id', controller.atualizarStatus);


router.post('/cadastro', async (req, res, next) => {
  const conn = await pool.getConnection();
  try {
    const { nome, email, telefone, senha } = req.body;
    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: 'Preencha nome, e-mail e senha.' });
    }
    await conn.beginTransaction();
    const [result] = await conn.execute(
      "INSERT INTO Usuario (Nome, Senha, Telefone, Email, Perfil) VALUES (?, ?, ?, ?, 'CLIENTE')",
      [nome.trim(), senha.trim(), (telefone || '').trim(), email.trim()]
    );
    await conn.execute('INSERT INTO Cliente (fk_id_usuario) VALUES (?)', [result.insertId]);
    await conn.commit();
    return res.status(201).json({ id: result.insertId, name: nome.trim(), email: email.trim(), role: 'cliente' });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});


router.post('/login', async (req, res, next) => {
  try {
    const { email, senha } = req.body;
    const [rows] = await pool.execute(
      'SELECT id_usuario AS id, Nome AS name, Email AS email, LOWER(Perfil) AS role FROM Usuario WHERE Email = ? AND Senha = ? AND Ativo = TRUE LIMIT 1',
      [(email || '').trim(), (senha || '').trim()]
    );
    if (!rows.length) {
      return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }
    return res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
