const { Op } = require('sequelize');

function erro(mensagem) {
    const error = new Error(mensagem);
    error.status = 400;
    return error;
}

function montarFiltros(
    query,
    camposBusca,
    camposOrdenacao,
    ordemPadrao
) {

    const {
        busca = '',
        ordenarPor = ordemPadrao,
        direcao = 'ASC'
    } = query;

    if (typeof busca !== 'string' || busca.length > 150) {
        throw erro('Pesquisa inválida.');
    }

    if (!camposOrdenacao.includes(ordenarPor)) {
        throw erro('Campo de ordenação inválido.');
    }

    if (
        typeof direcao !== 'string' ||
        !['ASC', 'DESC'].includes(direcao.toUpperCase())
    ) {
        throw erro('Direção de ordenação inválida.');
    }

    const where = {};

    if (busca.trim()) {

        const termo = busca.trim()
            .replace(/[\\%_]/g, '\\$&');

        where[Op.or] = camposBusca.map(campo => ({
            [campo]: {
                [Op.iLike]: `%${termo}%`
            }
        }));
    }

    return {
        where,
        order: [
            [ordenarPor, direcao.toUpperCase()]
        ]
    };
}

module.exports = {
    montarFiltros
};