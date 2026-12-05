const Setor = require('../models/setor');

async function listarTodos() {
    return await Setor.findAll({
        order: [['nome', 'ASC']]
    });
}

async function buscarPorId(id) {
    return await Setor.findByPk(id);
}

module.exports = {
    listarTodos,
    buscarPorId
};