import { useCallback, useEffect, useState } from 'react';
import { Modal } from 'bootstrap';
import SummaryCards from './components/SummaryCards';
import TransactionTable from './components/TransactionTable';
import TransactionFormModal from './components/TransactionFormModal';
import api from './services/api';

function App() {
  const [lancamentos, setLancamentos] = useState([]);
  const [resumo, setResumo] = useState({ receitas: 0, despesas: 0, saldo: 0 });
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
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
      await carregarDados();
    } catch (error) {
      setErro(error.response?.data?.erro || 'Nao foi possivel salvar o lancamento.');
    } finally {
      setSalvando(false);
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
            <TransactionTable lancamentos={lancamentos} />
          )}
        </section>
      </div>

      <TransactionFormModal
        id="modalCadastro"
        titulo="Cadastrar lancamento"
        onSubmit={cadastrarLancamento}
        submitting={salvando}
      />
    </main>
  );
}

export default App;
