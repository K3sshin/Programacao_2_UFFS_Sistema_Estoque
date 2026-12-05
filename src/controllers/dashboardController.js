const dashboardService =
    require('../services/dashboardService');

async function consultar(req, res) {

    try {

        const dashboard =
            await dashboardService.consultar(
                req.usuario.tipo_acesso
            );

        return res.status(200).json(dashboard);

    } catch (error) {

        console.error(error.name);

        return res.status(500).json({
            mensagem: 'Erro interno do servidor.'
        });
    }
}

module.exports = {
    consultar
};