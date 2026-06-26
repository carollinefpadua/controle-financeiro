function DeleteConfirmModal({ lancamento, onConfirm, deleting }) {
  return (
    <div className="modal fade" id="modalExclusao" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title fs-5">Excluir lancamento</h2>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
          </div>
          <div className="modal-body">
            <p className="mb-0">
              Confirma a exclusao de <strong>{lancamento?.descricao || 'este lancamento'}</strong>?
            </p>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
              Cancelar
            </button>
            <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={deleting}>
              {deleting ? 'Excluindo...' : 'Excluir'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;
