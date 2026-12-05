
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const pool = require('./database/connection');

const agendamentosRoutes = require('./routes/agendamentos');
const barbeirosRoutes = require('./routes/barbeiros');
const servicosRoutes = require('./routes/servicos');

const app = express();


app.use(cors());

app.use(express.json());
app.locals.db = pool;


app.use('/api/agendamentos', agendamentosRoutes);
app.use('/api/barbeiros', barbeirosRoutes);
app.use('/api/servicos', servicosRoutes);


app.use('/api', (req, res) => {
  return res.status(404).json({ erro: 'Rota da API não encontrada' });
});


const frontDistPath = path.join(__dirname, '../front-react/dist');
app.use(express.static(frontDistPath));


app.use((req, res) => {
  res.sendFile(path.join(frontDistPath, 'index.html'));
});


app.use((err, req, res, next) => {
  console.error(err);

  if (err.sqlState === '45000') {
    return res.status(409).json({ erro: err.sqlMessage });
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ erro: 'Registro duplicado (e-mail ou horário já cadastrado)' });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ erro: 'Barbeiro ou serviço informado não existe' });
  }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ erro: 'Não é possível excluir: existem agendamentos vinculados' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ erro: 'JSON inválido' });
  }

  return res.status(err.statusCode || 500).json({ erro: err.message || 'Erro interno do servidor' });
});


async function iniciar() {
  await pool.query('SELECT 1');
  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, () => console.log(`API conectada ao banco 'barbearia' em http://localhost:${PORT}`));
}

iniciar().catch((err) => {
  console.error('Falha ao iniciar:', err);
  process.exit(1);
});
