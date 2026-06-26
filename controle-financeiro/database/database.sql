CREATE DATABASE IF NOT EXISTS controle_financeiro
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE controle_financeiro;

DROP TABLE IF EXISTS lancamentos;

CREATE TABLE lancamentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  descricao VARCHAR(255) NOT NULL,
  valor DECIMAL(10,2) NOT NULL,
  tipo ENUM('RECEITA','DESPESA') NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  data_lancamento DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO lancamentos (descricao, valor, tipo, categoria, data_lancamento) VALUES
('Salario mensal', 4200.00, 'RECEITA', 'Salario', '2026-06-01'),
('Freelance landing page', 850.00, 'RECEITA', 'Freelance', '2026-06-05'),
('Aluguel', 1450.00, 'DESPESA', 'Moradia', '2026-06-07'),
('Conta de luz', 180.35, 'DESPESA', 'Contas', '2026-06-10'),
('Internet residencial', 119.90, 'DESPESA', 'Contas', '2026-06-11'),
('Supermercado', 624.75, 'DESPESA', 'Alimentacao', '2026-06-12'),
('Venda de equipamento usado', 500.00, 'RECEITA', 'Vendas', '2026-06-14'),
('Transporte por aplicativo', 76.40, 'DESPESA', 'Transporte', '2026-06-15'),
('Academia', 99.90, 'DESPESA', 'Saude', '2026-06-18'),
('Dividendos', 132.18, 'RECEITA', 'Investimentos', '2026-06-20'),
('Farmacia', 58.30, 'DESPESA', 'Saude', '2026-06-21'),
('Curso online', 197.00, 'DESPESA', 'Educacao', '2026-06-22');
