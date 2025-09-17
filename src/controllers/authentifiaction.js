const user = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Enregistrement d'un client
const registerclient = async(req, res) => {
    try {
        const { FullName, telephones, email, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);

        const User = await user.create({
            FullName,
            telephones,
            email,
            password: hashed,
            role: 'client',
        });

        res.status(201).json({ message: 'Utilisateur client enregistré avec succès', User });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'enregistrement de l\'utilisateur', error });
    }
};

// Enregistrement d'une maison
const registermaison = async(req, res) => {
    try {
        const { FullName, telephones, email, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const logoPath = (req.files && req.files.logo && req.files.logo[0]) ? req.files.logo[0].path : null;
        const documentPath = (req.files && req.files.journal && req.files.journal[0]) ? req.files.journal[0].path : null;


        const User = await user.create({
            FullName,
            telephones,
            email,
            password: hashed,
            logo: logoPath,
            journal: documentPath, // Assure-toi que ce champ existe dans le modèle
            role: 'maison',
        });

        res.status(201).json({
            message: 'Utilisateur maison enregistré avec succès',
            User,
        });
    } catch (err) {
        res.status(500).json({ message: 'Erreur lors de l\'enregistrement de l\'utilisateur', err });
    }
};

// Enregistrement d'un admin
const registeradmin = async(req, res) => {
    try {
        const { FullName, telephones, email, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);

        const User = await user.create({
            FullName,
            telephones,
            email,
            password: hashed,
            role: 'admin',
        });

        res.status(201).json({ message: 'Utilisateur admin enregistré avec succès', User });
    } catch (error) {
        res.status(500).json({ message: 'Erreur lors de l\'enregistrement de l\'utilisateur', error });
    }
};

// Connexion
const login = async(req, res) => {
    console.log('Requête de login reçue:', req.body);
    try {
        const { email, password } = req.body;

        const User = await user.findOne({ where: { email } });

        if (!User) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }

        const match = await bcrypt.compare(password, User.password);
        if (!match) {
            return res.status(401).json({ message: 'Mot de passe incorrect' });
        }

        const token = jwt.sign({ id: User.id, email: User.email, role: User.role },
            process.env.JWT_SECRET || 'default_secret', // à mettre dans .env
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: 'Connexion réussie',
            token,
            role: User.role,
        });
    } catch (error) {
        console.error('Erreur lors du login:', error);
        res.status(500).json({ message: 'Erreur serveur lors de la connexion' });
    }
};

module.exports = {
    registeradmin,
    registerclient,
    registermaison,
    login,
};