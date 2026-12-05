const { montarFiltros } = require('../utils/filtros');
const Produto = require('../models/produto');

async function listarTodos(query = {}) {

    const filtros = montarFiltros(
        query,
        ['marca', 'modelo'],
        [
            'id_produto',
            'marca',
            'modelo',
            'valor',
            'tipo_produto'
        ],
        'marca'
    );

    return await Produto.findAll(filtros);
}

async function buscarPorId(id) {
    return await Produto.findByPk(id);
}

async function buscarPorMac(mac) {
    return await Produto.findOne({
        where: { mec_address: mac }
    });
}

async function cadastrar(dados) {
    return await Produto.create(dados);
}

async function atualizar(id, dados) {
    const produto = await Produto.findByPk(id);

    if (!produto) {
        return null;
    }

    return await produto.update(dados);
}

async function excluir(id) {
    return await Produto.destroy({
        where: { id_produto: id }
    });
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorMac,
    cadastrar,
    atualizar,
    excluir
};