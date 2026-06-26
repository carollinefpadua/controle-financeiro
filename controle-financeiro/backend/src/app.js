const express = require('express');
const cors = require('cors');
const lancamentoRoutes = require('./routes/lancamentoRoutes');
const resumoRoutes = require('./routes/resumoRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mensagem: 'API Controle Financeiro em execucao' });
});

app.use('/api/lancamentos', lancamentoRoutes);
app.use('/api/resumo', resumoRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota nao encontrada' });
});

app.use(errorHandler);

module.exports = app;
