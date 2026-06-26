const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ receitas: 0, despesas: 0, saldo: 0 });
});

module.exports = router;
