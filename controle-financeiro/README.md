# Controle Financeiro Pessoal

Sistema web completo para controle financeiro pessoal, com cadastro de receitas e despesas, consulta, edicao, exclusao e resumo financeiro.

## Tecnologias

- Front-end: React, Vite, Bootstrap 5 e Axios
- Back-end: Node.js e Express
- Banco de dados: MySQL
- API: REST com respostas em JSON

## Estrutura

```text
controle-financeiro/
  backend/
    src/
      controllers/
      database/
      middlewares/
      models/
      routes/
      services/
  frontend/
    src/
      components/
      services/
      utils/
  database/
    database.sql
  README.md
  .gitignore
```

## Configuracao do Banco

1. Abra o MySQL.
2. Execute o dump:

```bash
mysql -u root -p < database/database.sql
```

O arquivo cria o banco `controle_financeiro`, a tabela `lancamentos` e insere registros de exemplo.

## Execucao do Back-end

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Configure o arquivo `.env` se seu MySQL usar outro usuario, senha, host ou porta.

Variaveis disponiveis:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=controle_financeiro
```

A API fica disponivel em `http://localhost:3001/api`.

## Execucao do Front-end

```bash
cd frontend
npm install
npm run dev
```

O Vite abre a aplicacao em `http://localhost:5173`.

Para apontar o front-end para outra URL de API, crie um arquivo `.env` em `frontend/`:

```env
VITE_API_URL=http://localhost:3001/api
```

## Endpoints

### Listar lancamentos

`GET /api/lancamentos`

Resposta:

```json
[
  {
    "id": 1,
    "descricao": "Salario mensal",
    "valor": 4200,
    "tipo": "RECEITA",
    "categoria": "Salario",
    "data_lancamento": "2026-06-01",
    "created_at": "2026-06-25 21:00:00",
    "updated_at": "2026-06-25 21:00:00"
  }
]
```

### Buscar lancamento por ID

`GET /api/lancamentos/1`

Resposta:

```json
{
  "id": 1,
  "descricao": "Salario mensal",
  "valor": 4200,
  "tipo": "RECEITA",
  "categoria": "Salario",
  "data_lancamento": "2026-06-01",
  "created_at": "2026-06-25 21:00:00",
  "updated_at": "2026-06-25 21:00:00"
}
```

### Cadastrar lancamento

`POST /api/lancamentos`

Requisicao:

```json
{
  "descricao": "Venda de produto",
  "valor": 250.5,
  "tipo": "RECEITA",
  "categoria": "Vendas",
  "data_lancamento": "2026-06-25"
}
```

Resposta:

```json
{
  "id": 13,
  "descricao": "Venda de produto",
  "valor": 250.5,
  "tipo": "RECEITA",
  "categoria": "Vendas",
  "data_lancamento": "2026-06-25",
  "created_at": "2026-06-25 21:10:00",
  "updated_at": "2026-06-25 21:10:00"
}
```

### Atualizar lancamento

`PUT /api/lancamentos/13`

Requisicao:

```json
{
  "descricao": "Venda de produto atualizado",
  "valor": 300,
  "tipo": "RECEITA",
  "categoria": "Vendas",
  "data_lancamento": "2026-06-26"
}
```

### Excluir lancamento

`DELETE /api/lancamentos/13`

Resposta: `204 No Content`

### Resumo financeiro

`GET /api/resumo`

Resposta:

```json
{
  "receitas": 5682.18,
  "despesas": 2806.6,
  "saldo": 2875.58
}
```

## Validacoes

As regras de negocio ficam no servidor:

- descricao obrigatoria
- categoria obrigatoria
- valor maior que zero
- tipo obrigatorio, aceitando `RECEITA` ou `DESPESA`
- data obrigatoria

Formato de erro:

```json
{
  "erro": "Mensagem"
}
```

## Funcionalidades da Interface

- Dashboard com total de receitas, despesas e saldo atual
- Listagem dos lancamentos em tabela responsiva
- Cadastro em modal Bootstrap
- Edicao em modal Bootstrap preenchido
- Exclusao com modal de confirmacao
- Interface responsiva para desktop, tablet e mobile

## Validacao Recomendada

1. Restaurar `database/database.sql` em um MySQL limpo.
2. Instalar dependencias do back-end e iniciar a API.
3. Testar `GET /api/health`.
4. Testar todos os endpoints com Postman, Insomnia ou curl.
5. Instalar dependencias do front-end e iniciar o Vite.
6. Cadastrar, editar e excluir um lancamento pela interface.
7. Confirmar se os cards do dashboard atualizam corretamente.
