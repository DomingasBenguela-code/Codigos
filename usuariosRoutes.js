const express = require(`express`);
const router = express.Router();
const usuarioController= require(`../controllers/usuariosController`);

router.post(
    `/registar`,
    usuarioController.registar
);

router.post(
    `/login`,
    usuarioController.login 
);

module.exports = router;