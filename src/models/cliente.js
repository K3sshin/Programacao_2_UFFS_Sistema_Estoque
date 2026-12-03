const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {

    id_cliente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    telefone_contato: {
        type: DataTypes.BIGINT
    },

    cpf: {
        type: DataTypes.STRING(14),
        allowNull: false,
        unique: true
    },

    email: {
        type: DataTypes.STRING(255)
    },

    endereco: {
        type: DataTypes.STRING(255)
    },

    data_nascimento: {
        type: DataTypes.DATEONLY
    }

}, {
    tableName: 'clientes',
    timestamps: false
});

module.exports = Cliente;