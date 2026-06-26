import { formatarMoeda } from '../utils/formatters';

function SummaryCards({ resumo }) {
  const saldoPositivo = Number(resumo.saldo) >= 0;

  return (
    <div className="row g-3 mb-4">
      <div className="col-12 col-md-4">
        <section className="summary-card summary-income">
          <span>Total de Receitas</span>
          <strong>{formatarMoeda(resumo.receitas)}</strong>
        </section>
      </div>
      <div className="col-12 col-md-4">
        <section className="summary-card summary-expense">
          <span>Total de Despesas</span>
          <strong>{formatarMoeda(resumo.despesas)}</strong>
        </section>
      </div>
      <div className="col-12 col-md-4">
        <section className={`summary-card ${saldoPositivo ? 'summary-balance' : 'summary-negative'}`}>
          <span>Saldo Atual</span>
          <strong>{formatarMoeda(resumo.saldo)}</strong>
        </section>
      </div>
    </div>
  );
}

export default SummaryCards;
