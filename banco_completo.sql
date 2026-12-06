-- Sistema de Gerenciamento de Estoque - UFFS - Programacao II
-- Execute uma unica vez em um banco vazio criado previamente no PostgreSQL.
-- Nao execute sobre o banco de desenvolvimento existente.
-- Apos a instalacao, configure o .env e execute:
-- node scripts/resetarSenhas.js
-- Os marcadores PENDENTE_RESET nao sao hashes bcrypt nem credenciais validas.
-- Os dados abaixo destinam-se exclusivamente a demonstracao academica.

BEGIN;

-- ============================================================
-- TIPOS (ENUMs)
-- ============================================================

CREATE TYPE tipo_produto AS ENUM (
    'ONU',
    'ONT',
    'ROTEADOR'
);

CREATE TYPE tipo_acesso AS ENUM (
    'administrador',
    'suporte',
    'tecnico',
    'comercial',
    'financeiro'
);

CREATE TYPE status_os AS ENUM (
    'aberta',
    'agendada',
    'execução',
    'finalizada'
);

CREATE TYPE status_contrato AS ENUM (
    'ativo',
    'inativo'
);


-- ============================================================
-- CRIAÇÃO DAS TABELAS
-- ============================================================

CREATE TABLE setor (
    id_setor INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100)
);

CREATE TABLE usuario (
    id_usuario INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    login VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    funcao VARCHAR(100),
    tipo_acesso tipo_acesso NOT NULL,
    fk_id_setor INTEGER NOT NULL,

    CONSTRAINT fk_usuario_setor
        FOREIGN KEY (fk_id_setor)
        REFERENCES setor(id_setor)
);

CREATE TABLE clientes (
    id_cliente INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone_contato BIGINT,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    email VARCHAR(255),
    endereco VARCHAR(255),
    data_nascimento DATE
);

CREATE TABLE produto (
    id_produto INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    marca VARCHAR(100),
    modelo VARCHAR(100),
    mec_address VARCHAR(17) UNIQUE,
    valor DECIMAL(18,2),
    tipo_produto tipo_produto NOT NULL
);

CREATE TABLE estoque (
    id_estoque INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    saldo INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE estoque_produto (
    fk_id_estoque INTEGER NOT NULL,
    fk_id_produto INTEGER NOT NULL,

    CONSTRAINT fk_estoque_produto_estoque
        FOREIGN KEY (fk_id_estoque)
        REFERENCES estoque(id_estoque),

    CONSTRAINT fk_estoque_produto_produto
        FOREIGN KEY (fk_id_produto)
        REFERENCES produto(id_produto),

    CONSTRAINT pk_estoque_produto
        PRIMARY KEY (fk_id_estoque, fk_id_produto),

    CONSTRAINT uq_estoque_produto_estoque
        UNIQUE (fk_id_estoque)
);

CREATE TABLE contrato (
    id_contrato INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    validade_plano DATE,
    valor_mensal DECIMAL(18,2),
    quebra DECIMAL(18,2),
    emprestimo BOOLEAN DEFAULT FALSE,
    fk_id_cliente INTEGER NOT NULL,
    status status_contrato NOT NULL DEFAULT 'ativo',

    CONSTRAINT fk_contrato_cliente
        FOREIGN KEY (fk_id_cliente)
        REFERENCES clientes(id_cliente)
);

CREATE TABLE contrato_produto (
    fk_id_contrato INTEGER NOT NULL,
    fk_id_produto INTEGER NOT NULL,

    CONSTRAINT fk_contrato_produto_contrato
        FOREIGN KEY (fk_id_contrato)
        REFERENCES contrato(id_contrato),

    CONSTRAINT fk_contrato_produto_produto
        FOREIGN KEY (fk_id_produto)
        REFERENCES produto(id_produto),

    CONSTRAINT pk_contrato_produto
        PRIMARY KEY (fk_id_contrato, fk_id_produto)
);

CREATE TABLE ordem_servico (
    id_ordem INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    descricao VARCHAR(255),
    endereco VARCHAR(255) NOT NULL,
    telefone_contato BIGINT,
    data_abertura DATE,
    data_fechamento DATE,
    fk_id_cliente INTEGER NOT NULL,
    fk_id_usuario INTEGER NOT NULL,
    status status_os NOT NULL DEFAULT 'aberta',

    CONSTRAINT fk_ordem_cliente
        FOREIGN KEY (fk_id_cliente)
        REFERENCES clientes(id_cliente),

    CONSTRAINT fk_ordem_usuario
        FOREIGN KEY (fk_id_usuario)
        REFERENCES usuario(id_usuario)
);

CREATE TABLE ordem_produto (
    fk_id_ordem INTEGER NOT NULL,
    fk_id_produto INTEGER NOT NULL,

    CONSTRAINT fk_ordem_produto_ordem
        FOREIGN KEY (fk_id_ordem)
        REFERENCES ordem_servico(id_ordem),

    CONSTRAINT fk_ordem_produto_produto
        FOREIGN KEY (fk_id_produto)
        REFERENCES produto(id_produto),

    CONSTRAINT pk_ordem_produto
        PRIMARY KEY (fk_id_ordem, fk_id_produto)
);

CREATE TABLE faturamento (
    id_faturamento INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    valor DECIMAL(18,2) NOT NULL,
    data_faturamento DATE,
    fk_id_produto INTEGER NOT NULL,

    CONSTRAINT fk_faturamento_produto
        FOREIGN KEY (fk_id_produto)
        REFERENCES produto(id_produto)
);

-- ============================================================
-- POPULAÇÃO DO BANCO (INSERT)
-- ============================================================

-- SETOR
INSERT INTO setor (nome) VALUES
('Suporte'),
('Comercial'),
('Financeiro'),
('Estoque'),
('Administracao');

-- USUARIO
-- Marcadores inativos: execute node scripts/resetarSenhas.js antes de iniciar a aplicação.
INSERT INTO usuario
(nome, login, senha, funcao, tipo_acesso, fk_id_setor)
VALUES
('João Silva', 'jsilva', 'PENDENTE_RESET', 'Atendente', 'suporte', 1),
('Maria Souza', 'msouza', 'PENDENTE_RESET', 'Vendedora', 'comercial', 2),
('Carlos Lima', 'clima', 'PENDENTE_RESET', 'Analista Financeiro', 'financeiro', 3),
('Pedro Martins', 'pmartins', 'PENDENTE_RESET', 'Tecnico de Campo', 'tecnico', 1),
('Administrador Sistema', 'admin', 'PENDENTE_RESET', 'Administrador', 'administrador', 5);

-- CLIENTES
INSERT INTO clientes
(nome, telefone_contato, cpf, email, endereco, data_nascimento)
VALUES
('Lucas Pereira', 4999991001, '12345678901', 'lucas@example.com', 'Rua Rio Branco, 100', '1995-03-15'),
('Fernanda Costa', 4999991002, '12345678902', 'fernanda@example.com', 'Av. Getulio Vargas, 200', '1992-07-20'),
('Joao Almeida', 4999991003, '12345678903', 'joao@example.com', 'Rua Marechal Bormann, 300', '1988-01-10'),
('Mariana Souza', 4999991004, '12345678904', 'mariana@example.com', 'Rua Nereu Ramos, 400', '2000-12-05'),
('Carlos Mendes', 4999991005, '12345678905', 'carlos@example.com', 'Rua Florianopolis, 500', '1985-09-30');

-- PRODUTO
INSERT INTO produto
(marca, modelo, mec_address, valor, tipo_produto)
VALUES
('Intelbras', 'ONU WiFiber 120', 'AA:BB:CC:DD:EE:01', 250.00, 'ONU'),
('Huawei', 'HG8245Q2', 'AA:BB:CC:DD:EE:02', 350.00, 'ONT'),
('TP-Link', 'Archer C6', 'AA:BB:CC:DD:EE:03', 450.00, 'ROTEADOR'),
('Mikrotik', 'hAP Lite', 'AA:BB:CC:DD:EE:04', 300.00, 'ROTEADOR'),
('Intelbras', 'ONU 121AC', 'AA:BB:CC:DD:EE:05', 280.00, 'ONU');

-- ESTOQUE
INSERT INTO estoque (saldo) VALUES
(50),
(30),
(20),
(15),
(10);

-- ESTOQUE_PRODUTO
INSERT INTO estoque_produto
(fk_id_estoque, fk_id_produto)
VALUES
(1,1),
(2,3),
(3,4),
(4,5),
(5,2);

-- CONTRATO
INSERT INTO contrato
(validade_plano, valor_mensal, quebra, emprestimo, fk_id_cliente, status)
VALUES
('2027-01-01', 99.90, 300.00, TRUE, 1, 'ativo'),
('2027-02-01', 119.90, 350.00, TRUE, 2, 'ativo'),
('2026-12-01', 89.90, 250.00, FALSE, 3, 'inativo'),
('2027-05-01', 149.90, 450.00, TRUE, 4, 'ativo'),
('2026-11-01', 79.90, 200.00, FALSE, 5, 'ativo');

-- CONTRATO_PRODUTO
INSERT INTO contrato_produto
(fk_id_contrato, fk_id_produto)
VALUES
(1,1),
(1,3),
(2,2),
(3,4),
(5,5);

-- ORDEM_SERVICO
INSERT INTO ordem_servico
(descricao, endereco, telefone_contato,
 data_abertura, data_fechamento,
 fk_id_cliente, fk_id_usuario, status)
VALUES
('Instalacao de internet', 'Rua Rio Branco, 100', 4999991001,
 '2026-06-01', '2026-06-01', 1, 4, 'finalizada'),

('Troca de roteador', 'Av. Getulio Vargas, 200', 4999991002,
 '2026-06-05', NULL, 2, 4, 'aberta'),

('Mudanca de endereco', 'Rua Marechal Bormann, 300', 4999991003,
 '2026-06-10', NULL, 3, 1, 'agendada'),

('Verificacao de sinal', 'Rua Nereu Ramos, 400', 4999991004,
 '2026-06-12', NULL, 4, 4, 'aberta'),

('Configuracao de ONU', 'Rua Florianopolis, 500', 4999991005,
 '2026-06-15', NULL, 5, 4, 'execução');

-- ORDEM_PRODUTO
INSERT INTO ordem_produto
(fk_id_ordem, fk_id_produto)
VALUES
(1,1),
(2,3),
(3,2),
(4,5),
(5,4);

-- FATURAMENTO
INSERT INTO faturamento
(valor, data_faturamento, fk_id_produto)
VALUES
(250.00, '2026-06-01', 1),
(350.00, '2026-06-02', 2),
(450.00, '2026-06-03', 3),
(300.00, '2026-06-04', 4),
(280.00, '2026-06-05', 5);

COMMIT;

-- ============================================================
-- CONSULTAS (SELECT)
-- ============================================================

-- 1. Clientes, Contratos e Status
SELECT
    c.id_cliente,
    c.nome,
    ct.id_contrato,
    ct.valor_mensal,
    ct.status,
    ct.validade_plano
FROM clientes c
INNER JOIN contrato ct
    ON c.id_cliente = ct.fk_id_cliente
ORDER BY c.nome;

-- 2. Quantidade de Ordens de Serviço por Cliente
SELECT
    c.id_cliente,
    c.nome,
    COUNT(os.id_ordem) AS total_ordens
FROM clientes c
LEFT JOIN ordem_servico os
    ON c.id_cliente = os.fk_id_cliente
GROUP BY
    c.id_cliente,
    c.nome
ORDER BY total_ordens DESC;

-- 3. Faturamento Total por Tipo de Produto
SELECT
    p.tipo_produto,
    SUM(f.valor) AS faturamento_total,
    COUNT(*) AS quantidade_vendas
FROM faturamento f
INNER JOIN produto p
    ON f.fk_id_produto = p.id_produto
GROUP BY p.tipo_produto
ORDER BY faturamento_total DESC;

-- 4. Técnicos e Quantidade de Ordens Atendidas
SELECT
    u.id_usuario,
    u.nome,
    u.funcao,
    COUNT(os.id_ordem) AS total_os
FROM usuario u
LEFT JOIN ordem_servico os
    ON u.id_usuario = os.fk_id_usuario
GROUP BY
    u.id_usuario,
    u.nome,
    u.funcao
ORDER BY total_os DESC;

-- 5. Clientes com Contratos Acima da Média
SELECT
    c.nome,
    ct.valor_mensal
FROM clientes c
INNER JOIN contrato ct
    ON c.id_cliente = ct.fk_id_cliente
WHERE ct.valor_mensal >
(
    SELECT AVG(valor_mensal)
    FROM contrato
);

-- 6. Produtos Utilizados em Ordens de Serviço
SELECT
    os.id_ordem,
    os.descricao,
    p.marca,
    p.modelo,
    p.tipo_produto
FROM ordem_servico os
INNER JOIN ordem_produto op
    ON os.id_ordem = op.fk_id_ordem
INNER JOIN produto p
    ON op.fk_id_produto = p.id_produto
ORDER BY os.id_ordem;

-- 7. Clientes com Mais de um Produto Contratado
SELECT
    c.nome,
    COUNT(cp.fk_id_produto) AS quantidade_produtos
FROM clientes c
INNER JOIN contrato ct
    ON c.id_cliente = ct.fk_id_cliente
INNER JOIN contrato_produto cp
    ON ct.id_contrato = cp.fk_id_contrato
GROUP BY c.nome
HAVING COUNT(cp.fk_id_produto) > 1;

-- 8. Consulta Completa de Navegação do Sistema
SELECT
    c.nome AS cliente,
    ct.id_contrato,
    ct.status AS status_contrato,
    p.modelo,
    p.tipo_produto,
    os.id_ordem,
    os.status AS status_os,
    u.nome AS tecnico
FROM clientes c
INNER JOIN contrato ct
    ON c.id_cliente = ct.fk_id_cliente
INNER JOIN contrato_produto cp
    ON ct.id_contrato = cp.fk_id_contrato
INNER JOIN produto p
    ON cp.fk_id_produto = p.id_produto
LEFT JOIN ordem_produto op
    ON p.id_produto = op.fk_id_produto
LEFT JOIN ordem_servico os
    ON op.fk_id_ordem = os.id_ordem
LEFT JOIN usuario u
    ON os.fk_id_usuario = u.id_usuario
ORDER BY c.nome;
