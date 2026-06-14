const express = require(`express`);
const router = express.Router();
const historicoController = require(`../controllers/historicoController`);

router.get(`/:usuarioId`, historicoController.obterHistoricoPorUsuario);

module.exports = router;