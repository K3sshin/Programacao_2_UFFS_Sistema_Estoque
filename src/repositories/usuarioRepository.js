const { montarFiltros } = require('../utils/filtros');
const Usuario = require('../models/usuario');
const Setor = require('../models/setor');

const incluirSetor = {
    model: Setor,
    as: 'setor',
    attributes: ['id_setor', 'nome']
};

async function listarTodos(query = {}) {

    const filtros = montarFiltros(
        query,
        ['nome', 'login'],
        [
            'id_usuario',
            'nome',
            'login',
            'tipo_acesso'
        ],
        'nome'
    );

    return await Usuario.findAll({
        ...filtros,
        include: [
            {
                model: Setor,
                as: 'setor',
                attributes: ['id_setor', 'nome']
            }
        ]
    });
}

async function buscarPorId(id) {
    return await Usuario.findByPk(id, {
        include: [incluirSetor]
    });
}

async function buscarPorLogin(login) {
    return await Usuario.findOne({
        where: { login }
    });
}

async function buscarParaAutenticacao(login) {
    return await Usuario.unscoped().findOne({
        where: { login }
    });
}

async function cadastrar(dados) {
    const usuario = await Usuario.create(dados);

    return await buscarPorId(usuario.id_usuario);
}

async function atualizar(id, dados) {
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
        return null;
    }

    await usuario.update(dados);

    return await buscarPorId(id);
}

async function excluir(id) {
    return await Usuario.destroy({
        where: { id_usuario: id }
    });
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorLogin,
    buscarParaAutenticacao,
    cadastrar,
    atualizar,
    excluir
};