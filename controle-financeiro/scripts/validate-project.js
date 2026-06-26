const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const requiredFiles = [
  'backend/package.json',
  'backend/package-lock.json',
  'backend/.env.example',
  'backend/src/app.js',
  'backend/src/server.js',
  'backend/src/controllers/lancamentoController.js',
  'backend/src/controllers/resumoController.js',
  'backend/src/services/lancamentoService.js',
  'backend/src/services/resumoService.js',
  'backend/src/routes/lancamentoRoutes.js',
  'backend/src/routes/resumoRoutes.js',
  'backend/src/models/lancamentoModel.js',
  'backend/src/database/connection.js',
  'backend/src/middlewares/errorHandler.js',
  'backend/src/middlewares/validateId.js',
  'frontend/package.json',
  'frontend/package-lock.json',
  'frontend/index.html',
  'frontend/src/App.jsx',
  'frontend/src/components/SummaryCards.jsx',
  'frontend/src/components/TransactionTable.jsx',
  'frontend/src/components/TransactionFormModal.jsx',
  'frontend/src/components/DeleteConfirmModal.jsx',
  'frontend/src/services/api.js',
  'database/database.sql',
  'README.md',
  '.gitignore'
];

const missing = requiredFiles.filter((file) => !fs.existsSync(path.join(root, file)));

if (missing.length > 0) {
  throw new Error(`Arquivos obrigatorios ausentes: ${missing.join(', ')}`);
}

const sql = fs.readFileSync(path.join(root, 'database/database.sql'), 'utf8');
const insertValues = sql.match(/\([^)]*'(RECEITA|DESPESA)'[^)]*\)/g) || [];

const requiredSqlSnippets = [
  'CREATE DATABASE IF NOT EXISTS controle_financeiro',
  'CREATE TABLE lancamentos',
  "tipo ENUM('RECEITA','DESPESA')",
  'data_lancamento DATE',
  'created_at TIMESTAMP',
  'updated_at TIMESTAMP'
];

for (const snippet of requiredSqlSnippets) {
  if (!sql.includes(snippet)) {
    throw new Error(`Trecho SQL obrigatorio ausente: ${snippet}`);
  }
}

if (insertValues.length < 10) {
  throw new Error('O dump precisa conter pelo menos 10 registros de exemplo.');
}

const routes = fs.readFileSync(path.join(root, 'backend/src/routes/lancamentoRoutes.js'), 'utf8');
const routeChecks = ['router.get', 'router.post', 'router.put', 'router.delete'];

for (const routeCheck of routeChecks) {
  if (!routes.includes(routeCheck)) {
    throw new Error(`Rota obrigatoria ausente: ${routeCheck}`);
  }
}

const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const readmeChecks = [
  'GET /api/lancamentos',
  'GET /api/lancamentos/1',
  'POST /api/lancamentos',
  'PUT /api/lancamentos/13',
  'DELETE /api/lancamentos/13',
  'GET /api/resumo'
];

for (const readmeCheck of readmeChecks) {
  if (!readme.includes(readmeCheck)) {
    throw new Error(`Endpoint ausente no README: ${readmeCheck}`);
  }
}

console.log('Validacao estrutural concluida com sucesso.');
console.log(`Registros de exemplo encontrados no SQL: ${insertValues.length}`);
