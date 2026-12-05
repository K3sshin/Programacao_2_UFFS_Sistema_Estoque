const usuarioService = require('../services/usuarioService');

function tratarErro(error, res) {

    if (error.status) {
        return res.status(error.status).json({
            mensagem: error.message
        });
    }

    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            mensagem: 'Login já cadastrado.'
        });
    }

    if (error.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(409).json({
            mensagem: 'Operação impedida por registros vinculados.'
        });
    }

    if (error.name === 'SequelizeValidationError' ||
        error.parent?.code === '22P02' ||
        error.parent?.code === '22003') {

        return res.status(400).json({
            mensagem: 'Dados inválidos.'
        });
    }

    console.error(error.name);

    return res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
}

async function listarTodos(req, res) {
    try {
        const usuarios = await usuarioService.listarTodos(req.query);

        return res.status(200).json(usuarios);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function buscarPorId(req, res) {
    try {
        const usuario = await usuarioService.buscarPorId(
            req.params.id
        );

        return res.status(200).json(usuario);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function cadastrar(req, res) {
    try {
        const usuario = await usuarioService.cadastrar(
            req.body
        );

        return res.status(201).json(usuario);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function atualizar(req, res) {
    try {
        const usuario = await usuarioService.atualizar(
            req.params.id,
            req.body
        );

        return res.status(200).json(usuario);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function excluir(req, res) {
    try {
        await usuarioService.excluir(req.params.id);

        return res.status(200).json({
            mensagem: 'Usuário excluído com sucesso.'
        });

    } catch (error) {
        return tratarErro(error, res);
    }
}

module.exports = {
    listarTodos,
    buscarPorId,
    cadastrar,
    atualizar,
    excluir
};