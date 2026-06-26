const lancamentoService = require('../services/lancamentoService');

async function listar(req, res, next) {
  try {
    const lancamentos = await lancamentoService.listar();
    res.json(lancamentos);
  } catch (error) {
    next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const lancamento = await lancamentoService.buscarPorId(req.params.id);
    res.json(lancamento);
  } catch (error) {
    next(error);
  }
}

async function criar(req, res, next) {
  try {
    const lancamento = await lancamentoService.criar(req.body);
    res.status(201).json(lancamento);
  } catch (error) {
    next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const lancamento = await lancamentoService.atualizar(req.params.id, req.body);
    res.json(lancamento);
  } catch (error) {
    next(error);
  }
}

async function excluir(req, res, next) {
  try {
    await lancamentoService.excluir(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir
};
