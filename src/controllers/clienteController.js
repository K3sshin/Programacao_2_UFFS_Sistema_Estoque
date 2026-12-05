const clienteService = require('../services/clienteService');

function tratarErro(error, res) {

    if (error.status) {
        return res.status(error.status).json({
            mensagem: error.message
        });
    }

    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            mensagem: 'CPF já cadastrado.'
        });
    }

    if (error.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(409).json({
            mensagem: 'Cliente possui registros vinculados.'
        });
    }

    if (error.name === 'SequelizeValidationError' ||
        error.parent?.code === '22P02' ||
        error.parent?.code === '22007' ||
        error.parent?.code === '22008' ||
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
        const clientes = await clienteService.listarTodos(req.query);

        return res.status(200).json(clientes);

    } catch (error) {
        console.error(error);

        return tratarErro(error, res);
    }
}

async function buscarPorId(req, res) {
    try {
        const cliente = await clienteService.buscarPorId(
            req.params.id
        );

        return res.status(200).json(cliente);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function cadastrar(req, res) {
    try {
        const cliente = await clienteService.cadastrar(
            req.body
        );

        return res.status(201).json(cliente);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function atualizar(req, res) {
    try {
        const cliente = await clienteService.atualizar(
            req.params.id,
            req.body
        );

        return res.status(200).json(cliente);

    } catch (error) {
        return tratarErro(error, res);
    }
}

async function excluir(req, res) {
    try {
        await clienteService.excluir(req.params.id);

        return res.status(200).json({
            mensagem: 'Cliente excluído com sucesso.'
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