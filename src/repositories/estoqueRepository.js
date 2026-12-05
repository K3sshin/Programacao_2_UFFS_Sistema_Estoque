const sequelize = require('../config/database');
const { QueryTypes } = require('sequelize');

async function listarTodos() {

    return await sequelize.query(`
        SELECT
            e.id_estoque,
            e.saldo AS saldo_estoque,
            p.id_produto,
            p.marca,
            p.modelo,
            p.mec_address,
            p.valor,
            p.tipo_produto
        FROM estoque e
        LEFT JOIN estoque_produto ep
            ON e.id_estoque = ep.fk_id_estoque
        LEFT JOIN produto p
            ON ep.fk_id_produto = p.id_produto
        ORDER BY e.id_estoque, p.marca, p.modelo
    `, {
        type: QueryTypes.SELECT
    });
}

module.exports = {
    listarTodos
};