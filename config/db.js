// src/config/database.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('backend', 'root', '', {
    host: 'localhost',
    dialect: 'mysql' // ou 'postgres', 'sqlite', etc.
});

module.exports = sequelize;