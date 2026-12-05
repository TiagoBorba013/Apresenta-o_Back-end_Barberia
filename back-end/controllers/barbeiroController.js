const repository = require('../repositories/agendamentoRepository')

function barbeiroValido({ nome, especialidade, telefone, foto_url } = {}) {
    return typeof nome === 'string' && nome.trim().length > 0 &&
        typeof especialidade === 'string' && typeof telefone === 'string' && 
        typeof foto_url === 'string';
}

function idValido(valor) {
    const n = Number(valor);
    return Number.isSafeInteger(n) && n > 0 ? n : null;
}

async function listar(req, res) {
    const produtos = await repository.listar();

    return res.json(produtos);
}

async function criar(req, res) {
    if (!barbeiroValido(req.body))
        return res.status(400).json({ erro: 'Dados inválidos' });

    const produto = await repository.criar(req.body);

    return res.status(201).json(produto);
}

async function excluir(req, res) {
    const id = idValido(req.params.id);
    
    if (!id) 
      return res.status(400).json({ erro: 'ID inválido' });

    const afetados = await repository.excluir(id);
    
    if (!afetados) 
      return res.status(404).json({ erro: 'Barbeiro não encontrado' });
    
    return res.json(await repository.buscar(id));
}

module.exports = {
    listar, criar, excluir
};
