const lancamentoModel = require('../models/lancamentoModel');

const TIPOS_VALIDOS = ['RECEITA', 'DESPESA'];

function criarErro(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validarLancamento(dados) {
  const descricao = String(dados.descricao || '').trim();
  const categoria = String(dados.categoria || '').trim();
  const tipo = String(dados.tipo || '').trim().toUpperCase();
  const valor = Number(dados.valor);
  const data_lancamento = String(dados.data_lancamento || '').trim();

  if (!descricao) {
    throw criarErro(400, 'Descricao obrigatoria');
  }

  if (!categoria) {
    throw criarErro(400, 'Categoria obrigatoria');
  }

  if (!Number.isFinite(valor) || valor <= 0) {
    throw criarErro(400, 'Valor deve ser maior que zero');
  }

  if (!tipo) {
    throw criarErro(400, 'Tipo obrigatorio');
  }

  if (!TIPOS_VALIDOS.includes(tipo)) {
    throw criarErro(400, 'Tipo deve ser RECEITA ou DESPESA');
  }

  if (!data_lancamento) {
    throw criarErro(400, 'Data obrigatoria');
  }

  if (Number.isNaN(Date.parse(`${data_lancamento}T00:00:00`))) {
    throw criarErro(400, 'Data invalida');
  }

  return {
    descricao,
    valor,
    tipo,
    categoria,
    data_lancamento
  };
}

async function listar() {
  return lancamentoModel.listar();
}

async function buscarPorId(id) {
  const lancamento = await lancamentoModel.buscarPorId(id);

  if (!lancamento) {
    throw criarErro(404, 'Lancamento nao encontrado');
  }

  return lancamento;
}

async function criar(dados) {
  const lancamento = validarLancamento(dados);
  return lancamentoModel.criar(lancamento);
}

async function atualizar(id, dados) {
  await buscarPorId(id);
  const lancamento = validarLancamento(dados);
  return lancamentoModel.atualizar(id, lancamento);
}

async function excluir(id) {
  await buscarPorId(id);
  await lancamentoModel.excluir(id);
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir
};
