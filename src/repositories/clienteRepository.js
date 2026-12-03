const Cliente = require('../models/cliente');

async function listarTodos() {
    return await Cliente.findAll();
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