const express = require('express');
const lancamentoController = require('../controllers/lancamentoController');
const validateId = require('../middlewares/validateId');

const router = express.Router();

router.get('/', lancamentoController.listar);
router.get('/:id', validateId, lancamentoController.buscarPorId);
router.post('/', lancamentoController.criar);
router.put('/:id', validateId, lancamentoController.atualizar);
router.delete('/:id', validateId, lancamentoController.excluir);

module.exports = router;
