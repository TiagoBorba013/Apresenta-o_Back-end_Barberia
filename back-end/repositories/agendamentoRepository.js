const pool = require('../database/connection');

async function listar() {
  const [rows] = await pool.query(`
    SELECT
      a.id_agendamento AS id,
      DATE_FORMAT(a.Data_Hora_Inicio, '%Y-%m-%d') AS date,
      DATE_FORMAT(a.Data_Hora_Inicio, '%H:%i') AS time,
      a.Status AS status,
      uc.Nome AS client,
      uc.Telefone AS phone,
      ub.Nome AS barber,
      COALESCE(s.Nome, 'Corte masculino') AS service,
      COALESCE(ia.preco_cobrado, s.Preco, 45) AS price
    FROM Agendamento a
    INNER JOIN Usuario uc ON uc.id_usuario = a.fk_id_cliente
    INNER JOIN Usuario ub ON ub.id_usuario = a.fk_id_barbeiro
    LEFT JOIN Item_agendamento ia ON ia.fk_Agendamento_id_agendamento = a.id_agendamento
    LEFT JOIN Servico s ON s.id_servico = ia.fk_Servico_id_servico
    ORDER BY a.Data_Hora_Inicio ASC
  `);
  return rows;
}

async function buscar(id) {
  const lista = await listar();
  return lista.find((item) => item.id === Number(id)) || null;
}

async function criar({ cliente_nome, cliente_telefone, data_agendamento, horario, barbeiro_nome, servico_nome }) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    
    const nomeLimpo = cliente_nome.trim();
    const telLimpo = (cliente_telefone || '(31) 99999-9999').trim();
    let clienteId;

    const [clientesExistentes] = await conn.execute(
      "SELECT id_usuario FROM Usuario WHERE Nome = ? AND Perfil = 'CLIENTE' LIMIT 1",
      [nomeLimpo]
    );

    if (clientesExistentes.length > 0) {
      clienteId = clientesExistentes[0].id_usuario;
    } else {
      const emailGerado = `${nomeLimpo.toLowerCase().replace(/[^a-z0-9]/g, '')}_${Date.now()}@cliente.com`;
      const [resUser] = await conn.execute(
        "INSERT INTO Usuario (Nome, Senha, Telefone, Email, Perfil) VALUES (?, '123456', ?, ?, 'CLIENTE')",
        [nomeLimpo, telLimpo, emailGerado]
      );
      clienteId = resUser.insertId;
      await conn.execute('INSERT INTO Cliente (fk_id_usuario) VALUES (?)', [clienteId]);
    }

    
    const [barbeiros] = await conn.execute(
      "SELECT id_usuario FROM Usuario WHERE Nome = ? AND Perfil = 'BARBEIRO' LIMIT 1",
      [barbeiro_nome || 'João Silva']
    );
    const barbeiroId = barbeiros[0]?.id_usuario || 2;

    
    const [servicos] = await conn.execute(
      'SELECT id_servico, Preco, TIME_TO_SEC(Duracao) / 60 AS Duracao_minutos FROM Servico WHERE Nome = ? LIMIT 1',
      [servico_nome || 'Corte masculino']
    );
    const servico = servicos[0] || { id_servico: 1, Preco: 45.0, Duracao_minutos: 45 };

    
    const inicio = `${data_agendamento} ${horario}:00`;
    const [h, m] = horario.split(':').map(Number);
    const totalMin = h * 60 + m + Number(servico.Duracao_minutos || 45);
    const fimH = String(Math.floor(totalMin / 60)).padStart(2, '0');
    const fimM = String(totalMin % 60).padStart(2, '0');
    const fim = `${data_agendamento} ${fimH}:${fimM}:00`;

    
    const [resAg] = await conn.execute(
      `INSERT INTO Agendamento (Data_Hora_Inicio, Data_hora_fim, Status, fk_id_cliente, fk_id_barbeiro)
       VALUES (?, ?, 'AGENDADO', ?, ?)`,
      [inicio, fim, clienteId, barbeiroId]
    );
    const agendamentoId = resAg.insertId;

    
    await conn.execute(
      'INSERT INTO Item_agendamento (fk_Agendamento_id_agendamento, fk_Servico_id_servico, preco_cobrado) VALUES (?, ?, ?)',
      [agendamentoId, servico.id_servico, servico.Preco]
    );

    await conn.commit();
    return buscar(agendamentoId);
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

async function atualizarStatus(id, status) {
  const mapaStatus = {
    Confirmado: 'AGENDADO',
    Concluído: 'CONCLUIDO',
    Cancelado: 'CANCELADO'
  };
  const statusBanco = mapaStatus[status] || status;
  const [result] = await pool.execute(
    'UPDATE Agendamento SET Status = ? WHERE id_agendamento = ?',
    [statusBanco, id]
  );
  return result.affectedRows;
}

module.exports = { listar, buscar, criar, atualizarStatus };
