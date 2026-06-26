const express = require('express');
const lancamentoController = require('../controllers/lancamentoController');

const router = express.Router();

router.get('/', lancamentoController.listar);
router.get('/:id', lancamentoController.buscarPorId);
router.post('/', lancamentoController.criar);
router.put('/:id', lancamentoController.atualizar);
router.delete('/:id', lancamentoController.excluir);

module.exports = router;
