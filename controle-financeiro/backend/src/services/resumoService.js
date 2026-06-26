const lancamentoModel = require('../models/lancamentoModel');

async function obterResumo() {
  return lancamentoModel.resumo();
}

module.exports = {
  obterResumo
};
