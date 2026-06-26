const resumoService = require('../services/resumoService');

async function obterResumo(req, res, next) {
  try {
    const resumo = await resumoService.obterResumo();
    res.json(resumo);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  obterResumo
};
