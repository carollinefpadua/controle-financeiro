import { useCallback, useEffect, useState } from 'react';
import { Modal } from 'bootstrap';
import SummaryCards from './components/SummaryCards';
import TransactionTable from './components/TransactionTable';
import TransactionFormModal from './components/TransactionFormModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import api from './services/api';

function App() {
  const [lancamentos, setLancamentos] = useState([]);
  const [resumo, setResumo] = useState({ receitas: 0, despesas: 0, saldo: 0 });
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  const [resetCadastro, setResetCadastro] = useState(0);
  const [lancamentoEditando, setLancamentoEditando] = useState(null);
  const [lancamentoExcluindo, setLancamentoExcluindo] = useState(null);
  const [erro, setErro] = useState('');

  const carregarDados = useCallback(async () => {
    try {
      setCarregando(true);
      setErro('');

      const [lancamentosResponse, resumoResponse] = await Promise.all([
        api.get('/lancamentos'),
        api.get('/resumo')
      ]);

      setLancamentos(lancamentosResponse.data);
      setResumo(resumoResponse.data);
    } catch (error) {
      setErro(error.response?.data?.erro || 'Nao foi possivel carregar os dados.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  async function cadastrarLancamento(dados) {
    try {
      setSalvando(true);
      setErro('');
      await api.post('/lancamentos', dados);
      Modal.getOrCreateInstance(document.getElementById('modalCadastro')).hide();
      setResetCadastro((valorAtual) => valorAtual + 1);
      await carregarDados();
    } catch (error) {
      setErro(error.response?.data?.erro || 'Nao foi possivel salvar o lancamento.');
    } finally {
      setSalvando(false);
    }
  }

  function abrirEdicao(lancamento) {
    setLancamentoEditando({
      ...lancamento,
      valor: String(lancamento.valor),
      data_lancamento: lancamento.data_lancamento?.slice(0, 10) || ''
    });
    Modal.getOrCreateInstance(document.getElementById('modalEdicao')).show();
  }

  async function atualizarLancamento(dados) {
    try {
      setSalvando(true);
      setErro('');
      await api.put(`/lancamentos/${lancamentoEditando.id}`, dados);
      Modal.getOrCreateInstance(document.getElementById('modalEdicao')).hide();
      setLancamentoEditando(null);
      await carregarDados();
    } catch (error) {
      setErro(error.response?.data?.erro || 'Nao foi possivel atualizar o lancamento.');
    } finally {
      setSalvando(false);
    }
  }

  function abrirExclusao(lancamento) {
    setLancamentoExcluindo(lancamento);
    Modal.getOrCreateInstance(document.getElementById('modalExclusao')).show();
  }

  async function excluirLancamento() {
    if (!lancamentoExcluindo) {
      return;
    }

    try {
      setExcluindo(true);
      setErro('');
      await api.delete(`/lancamentos/${lancamentoExcluindo.id}`);
      Modal.getOrCreateInstance(document.getElementById('modalExclusao')).hide();
      setLancamentoExcluindo(null);
      await carregarDados();
    } catch (error) {
      setErro(error.response?.data?.erro || 'Nao foi possivel excluir o lancamento.');
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <main className="app-shell">
      <div className="container py-4">
        <header className="app-header mb-4">
          <div>
            <h1 className="h3 mb-1">Controle Financeiro Pessoal</h1>
            <p className="text-secondary mb-0">Gerencie receitas, despesas e saldo em um unico lugar.</p>
          </div>
          <button className="btn btn-primary" type="button" data-bs-toggle="modal" data-bs-target="#modalCadastro">
            Novo lancamento
          </button>
        </header>

        {erro && <div className="alert alert-danger">{erro}</div>}

        <SummaryCards resumo={resumo} />

        <section className="content-section">
          <div className="section-heading">
            <div>
              <h2 className="h5 mb-1">Lancamentos</h2>
              <p className="text-secondary mb-0">Historico de receitas e despesas cadastradas.</p>
            </div>
          </div>

          {carregando ? (
            <div className="text-center text-secondary py-5">Carregando lancamentos...</div>
          ) : (
            <TransactionTable
              lancamentos={lancamentos}
              onEdit={abrirEdicao}
              onDelete={abrirExclusao}
            />
          )}
        </section>
      </div>

      <TransactionFormModal
        id="modalCadastro"
        titulo="Cadastrar lancamento"
        onSubmit={cadastrarLancamento}
        submitting={salvando}
        resetKey={resetCadastro}
      />
      <TransactionFormModal
        id="modalEdicao"
        titulo="Editar lancamento"
        lancamento={lancamentoEditando}
        onSubmit={atualizarLancamento}
        submitting={salvando}
      />
      <DeleteConfirmModal
        lancamento={lancamentoExcluindo}
        onConfirm={excluirLancamento}
        deleting={excluindo}
      />
    </main>
  );
}

export default App;
