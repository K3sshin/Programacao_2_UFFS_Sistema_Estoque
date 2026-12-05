const sequelize = require('../config/database');
const { QueryTypes } = require('sequelize');

async function totalClientes() {

    const [resultado] = await sequelize.query(`
        SELECT COUNT(*)::INTEGER AS total
        FROM clientes
    `, {
        type: QueryTypes.SELECT
    });

    return resultado.total;
}

async function totalProdutos() {

    const [resultado] = await sequelize.query(`
        SELECT COUNT(*)::INTEGER AS total
        FROM produto
    `, {
        type: QueryTypes.SELECT
    });

    return resultado.total;
}

async function totalUsuarios() {

    const [resultado] = await sequelize.query(`
        SELECT COUNT(*)::INTEGER AS total
        FROM usuario
    `, {
        type: QueryTypes.SELECT
    });

    return resultado.total;
}

async function totalEstoque() {

    const [resultado] = await sequelize.query(`
        SELECT COUNT(*)::INTEGER AS total
        FROM estoque
    `, {
        type: QueryTypes.SELECT
    });

    return resultado.total;
}

async function produtosPorTipo() {

    return await sequelize.query(`
        SELECT
            tipo_produto,
            COUNT(*)::INTEGER AS quantidade
        FROM produto
        GROUP BY tipo_produto
        ORDER BY tipo_produto
    `, {
        type: QueryTypes.SELECT
    });
}

module.exports = {
    totalClientes,
    totalProdutos,
    totalUsuarios,
    totalEstoque,
    produtosPorTipo
};