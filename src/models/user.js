const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db');

const User = sequelize.define(
    'User', {
        // Model attributes are defined here
        FullName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        telephones: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        logo: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        role: {
            type: DataTypes.ENUM('client', 'maison', 'admin'),

            allowNull: false,
        }
    });
User.associate = (models) => {
    User.hasMany(models.Journal, {
        foreignKey: 'userId',
        as: 'journals',
    });
};

module.exports = User;