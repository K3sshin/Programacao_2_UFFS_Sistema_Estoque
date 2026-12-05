const Cliente = require('../models/cliente');
const { montarFiltros } = require('../utils/filtros');

async function listarTodos(query = {}) {

    const filtros = montarFiltros(
        query,
        ['nome', 'cpf'],
        ['id_cliente', 'nome', 'cpf'],
        'nome'
    );

    return await Cliente.findAll(filtros);
}

async function buscarPorId(id) {
    return await Cliente.findByPk(id);
}

async function buscarPorCpf(cpf) {
    return await Cliente.findOne({
        where: { cpf: cpf }
    });
}

async function cadastrar(dados) {
    return await Cliente.create(dados);
}

async function atualizar(id, dados) {
    const cliente = await Cliente.findByPk(id);

    if (!cliente) {
        return null;
    }

    return await cliente.update(dados);
}

async function excluir(id) {
    return await Cliente.destroy({
        where: { id_cliente: id }
    });
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorCpf,
    cadastrar,
    atualizar,
    excluir
};