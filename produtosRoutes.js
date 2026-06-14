const express = require('express');
const router = express.Router();
const multer = require('multer');
const produtoController = require('../controllers/produtoController');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `./uploads`);
    },

    filename: (req, file, cb)=> {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({storage: storage});


router.get('/', produtoController.listar);

router.post('/adicionar', upload.single('imagem'), produtoController.adicionar);

module.exports = router;