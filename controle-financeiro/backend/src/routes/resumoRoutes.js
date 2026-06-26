const express = require('express');
const resumoController = require('../controllers/resumoController');

const router = express.Router();

router.get('/', resumoController.obterResumo);

module.exports = router;
