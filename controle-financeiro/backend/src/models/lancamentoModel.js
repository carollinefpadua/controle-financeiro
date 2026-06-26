const pool = require('../database/connection');

async function listar() {
  const [rows] = await pool.query(
    `SELECT id, descricao, valor, tipo, categoria, data_lancamento, created_at, updated_at
     FROM lancamentos
     ORDER BY data_lancamento DESC, id DESC`
  );

  return rows;
}

async function buscarPorId(id) {
  const [rows] = await pool.query(
    `SELECT id, descricao, valor, tipo, categoria, data_lancamento, created_at, updated_at
     FROM lancamentos
     WHERE id = ?`,
    [id]
  );

  return rows[0] || null;
}

async function criar(lancamento) {
  const { descricao, valor, tipo, categoria, data_lancamento } = lancamento;

  const [result] = await pool.query(
    `INSERT INTO lancamentos (descricao, valor, tipo, categoria, data_lancamento)
     VALUES (?, ?, ?, ?, ?)`,
    [descricao, valor, tipo, categoria, data_lancamento]
  );

  return buscarPorId(result.insertId);
}

async function atualizar(id, lancamento) {
  const { descricao, valor, tipo, categoria, data_lancamento } = lancamento;

  await pool.query(
    `UPDATE lancamentos
     SET descricao = ?, valor = ?, tipo = ?, categoria = ?, data_lancamento = ?
     WHERE id = ?`,
    [descricao, valor, tipo, categoria, data_lancamento, id]
  );

  return buscarPorId(id);
}

async function excluir(id) {
  const [result] = await pool.query('DELETE FROM lancamentos WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

async function resumo() {
  const [rows] = await pool.query(
    `SELECT
       COALESCE(SUM(CASE WHEN tipo = 'RECEITA' THEN valor ELSE 0 END), 0) AS receitas,
       COALESCE(SUM(CASE WHEN tipo = 'DESPESA' THEN valor ELSE 0 END), 0) AS despesas
     FROM lancamentos`
  );

  const receitas = Number(rows[0].receitas);
  const despesas = Number(rows[0].despesas);

  return {
    receitas,
    despesas,
    saldo: receitas - despesas
  };
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
  resumo
};
