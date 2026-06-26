import { formatarData, formatarMoeda } from '../utils/formatters';

function TransactionTable({ lancamentos, onEdit, onDelete }) {
  return (
    <div className="table-responsive transaction-table">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Descricao</th>
            <th>Valor</th>
            <th>Categoria</th>
            <th>Tipo</th>
            <th>Data</th>
            <th className="text-end">Acoes</th>
          </tr>
        </thead>
        <tbody>
          {lancamentos.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center text-secondary py-4">
                Nenhum lancamento cadastrado.
              </td>
            </tr>
          ) : (
            lancamentos.map((lancamento) => (
              <tr key={lancamento.id}>
                <td className="fw-semibold">{lancamento.descricao}</td>
                <td>{formatarMoeda(lancamento.valor)}</td>
                <td>{lancamento.categoria}</td>
                <td>
                  <span className={`badge ${lancamento.tipo === 'RECEITA' ? 'text-bg-success' : 'text-bg-danger'}`}>
                    {lancamento.tipo}
                  </span>
                </td>
                <td>{formatarData(lancamento.data_lancamento)}</td>
                <td className="text-end">
                  <div className="table-actions">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    type="button"
                    onClick={() => onEdit(lancamento)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger ms-2"
                    type="button"
                    onClick={() => onDelete(lancamento)}
                  >
                    Excluir
                  </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
