const setorRepository = require('../repositories/setorRepository');

async function listarTodos() {
    return await setorRepository.listarTodos();
}

module.exports = {
    listarTodos
};