const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Setor = require('./setor');

const Usuario = sequelize.define('Usuario', {

    id_usuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    login: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },

    senha: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    funcao: {
        type: DataTypes.STRING(100)
    },

    tipo_acesso: {
        type: DataTypes.ENUM(
            'administrador',
            'suporte',
            'tecnico',
            'comercial',
            'financeiro'
        ),
        allowNull: false
    },

    fk_id_setor: {
        type: DataTypes.INTEGER,
        allowNull: false
    }

}, {
    tableName: 'usuario',
    timestamps: false,

    defaultScope: {
        attributes: {
            exclude: ['senha']
        }
    }
});

Usuario.belongsTo(Setor, {
    foreignKey: 'fk_id_setor',
    as: 'setor'
});

Setor.hasMany(Usuario, {
    foreignKey: 'fk_id_setor',
    as: 'usuarios'
});

module.exports = Usuario;