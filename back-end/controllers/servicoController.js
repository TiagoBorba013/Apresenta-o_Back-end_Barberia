const repository = require('../repositories/agendamentoRepository')

function servicoValido({ nome, descricao, preco, duracao } = {}) {
    return typeof nome === 'string' && nome.trim().length > 0 &&
        typeof preco === 'number' && Number.isFinite(preco) && preco >= 0 &&
        typeof descricao === "string" && duracao > 0;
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
    if (!servicoValido(req.body))
        return res.status(400).json({ erro: 'Dados inválidos' });

    const produto = await repository.criar(req.body);

    return res.status(201).json(produto);
}

async function excluir(req, res) {
    const id = idValido(req.params.id);
    
    if (!id)
        return res.status(400).json({ erro: 'ID inválido' });

    const afetados = await repository.atualizarStatus(id);

    if (!afetados)
        return res.status(404).json({ erro: 'Serviço não encontrado' });

    return res.json(await repository.buscar(id));
}

module.exports = {
    listar, criar, excluir
};
