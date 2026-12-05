const authService = require('../services/authService');

async function login(req, res) {
    try {
        const resultado = await authService.login(req.body);

        return res.status(200).json(resultado);

    } catch (error) {

        if (error.status) {
            return res.status(error.status).json({
                mensagem: error.message
            });
        }

        console.error(error.name);

        return res.status(500).json({
            mensagem: 'Erro interno do servidor.'
        });
    }
}

module.exports = {
    login
};