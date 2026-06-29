const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Turno = sequelize.define('Turno', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    mascota: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    especie: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
    propietario: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    veterinario: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    hora: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    motivo: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
},
{
    tableName: 'turnos',
    timestamps: true
});

module.exports = Turno;