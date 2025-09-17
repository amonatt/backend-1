const express = require('express');
const app = express();
const sequelize = require('./config/db');
const authRoutes = require('./src/routes/authRoutes');
require('dotenv').config();
//  const cors=require('cors')

app.use(express.json());
// app.use(express.urlencoded({ extended: true }))
// app.use(cors());


app.use('/auth', authRoutes);


sequelize.sync()
    .then(() => {
        console.log('base de donnees synchronisee.');
        app.listen(3000, () => {
            console.log('server lance sur http://localhost:3000');
        });

    })
    .catch((err) => {
        console.error('Error de connexion a la base :', err);
    });