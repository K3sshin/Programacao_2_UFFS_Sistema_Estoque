const estoqueRepository =
    require('../repositories/estoqueRepository');

async function listarTodos() {

    return await estoqueRepository.listarTodos();
}

module.exports = {
    listarTodos
};