const estoqueService =
    require('../services/estoqueService');

async function listarTodos(req, res) {

    try {

        const estoque =
            await estoqueService.listarTodos();

        return res.status(200).json(estoque);

    } catch (error) {

        console.error(error.name);

        return res.status(500).json({
            mensagem: 'Erro interno do servidor.'
        });
    }
}

module.exports = {
    listarTodos
};