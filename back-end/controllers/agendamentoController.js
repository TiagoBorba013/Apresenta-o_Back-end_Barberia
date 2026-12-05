const repository = require('../repositories/agendamentoRepository');

function agendamentoValido({ cliente_nome, data_agendamento, horario } = {}) {
  return (
    typeof cliente_nome === 'string' &&
    cliente_nome.trim().length > 0 &&
    typeof data_agendamento === 'string' &&
    typeof horario === 'string'
  );
}

function idValido(valor) {
  const n = Number(valor);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

async function listar(req, res, next) {
  try {
    const lista = await repository.listar();
    return res.json(lista);
  } catch (err) {
    next(err);
  }
}

async function criar(req, res, next) {
  try {
    if (!agendamentoValido(req.body)) {
      return res.status(400).json({ erro: 'Dados inválidos para agendamento' });
    }
    const criado = await repository.criar(req.body);
    return res.status(201).json(criado);
  } catch (err) {
    next(err);
  }
}

async function atualizarStatus(req, res, next) {
  try {
    const id = idValido(req.params.id);
    const { status } = req.body || {};

    if (!id || !status) {
      return res.status(400).json({ erro: 'ID ou status inválido' });
    }

    const afetados = await repository.atualizarStatus(id, status);
    if (!afetados) {
      return res.status(404).json({ erro: 'Agendamento não encontrado' });
    }

    return res.json(await repository.buscar(id));
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, criar, atualizarStatus };
