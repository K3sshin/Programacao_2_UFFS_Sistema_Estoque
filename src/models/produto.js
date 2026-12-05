const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Produto = sequelize.define('Produto', {

    id_produto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    marca: {
        type: DataTypes.STRING(100)
    },

    modelo: {
        type: DataTypes.STRING(100)
    },

    mec_address: {
        type: DataTypes.STRING(17),
        unique: true
    },

    valor: {
        type: DataTypes.DECIMAL(18, 2)
    },

    tipo_produto: {
        type: DataTypes.ENUM('ONU', 'ONT', 'ROTEADOR'),
        allowNull: false
    }

}, {
    tableName: 'produto',
    timestamps: false
});

module.exports = Produto;