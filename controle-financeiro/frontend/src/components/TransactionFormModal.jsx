import { useEffect, useState } from 'react';

const formInicial = {
  descricao: '',
  valor: '',
  tipo: 'RECEITA',
  categoria: '',
  data_lancamento: ''
};

function TransactionFormModal({ id, titulo, lancamento, onSubmit, submitting, resetKey = 0 }) {
  const [form, setForm] = useState(formInicial);

  useEffect(() => {
    setForm(lancamento || formInicial);
  }, [lancamento, resetKey]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((dadosAtuais) => ({ ...dadosAtuais, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="modal fade" id={id} tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h2 className="modal-title fs-5">{titulo}</h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label" htmlFor={`${id}-descricao`}>Descricao</label>
                <input
                  id={`${id}-descricao`}
                  className="form-control"
                  name="descricao"
                  value={form.descricao}
                  onChange={handleChange}
                  required
                  maxLength="255"
                />
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor={`${id}-valor`}>Valor</label>
                  <input
                    id={`${id}-valor`}
                    className="form-control"
                    name="valor"
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={form.valor}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor={`${id}-tipo`}>Tipo</label>
                  <select
                    id={`${id}-tipo`}
                    className="form-select"
                    name="tipo"
                    value={form.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="RECEITA">Receita</option>
                    <option value="DESPESA">Despesa</option>
                  </select>
                </div>
              </div>

              <div className="row g-3 mt-0">
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor={`${id}-categoria`}>Categoria</label>
                  <input
                    id={`${id}-categoria`}
                    className="form-control"
                    name="categoria"
                    value={form.categoria}
                    onChange={handleChange}
                    required
                    maxLength="100"
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label" htmlFor={`${id}-data`}>Data</label>
                  <input
                    id={`${id}-data`}
                    className="form-control"
                    name="data_lancamento"
                    type="date"
                    value={form.data_lancamento}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TransactionFormModal;
