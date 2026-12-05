const setorService = require('../services/setorService');

async function listarTodos(req, res) {
    try {
        const setores = await setorService.listarTodos();

        return res.status(200).json(setores);

    } catch (error) {
        console.error(error.name);

        return res.status(500).json({
            mensagem: 'Erro ao consultar setores.'
        });
    }
}

module.exports = {
    listarTodos
};