const express = require('express');
const router = express.Router();
const authcontrollers = require('../controllers/authentifiaction');
const upload = require('../file/multer');
const uploaddoc = require('../file/multer');



router.post('/admin', uploaddoc.single('journal'), authcontrollers.registeradmin);
router.post('/client', authcontrollers.registerclient);
router.post(
    '/maison',
    upload.fields([
        { name: 'logo', maxCount: 1 },
        { name: 'journal', maxCount: 1 }
    ]),
    authcontrollers.registermaison
);

router.post('/login', authcontrollers.login);
// router.post ('/logo', FileLogo.single ( 'logo' ) , authcontrollers.registermaison);
//         const user = await user.findOne({ where: { email } });
module.exports = router;