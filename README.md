# Sistema de Gerenciamento de Estoque para Provedores de Internet

## 1. Sobre o projeto

Sistema web desenvolvido como Trabalho Integrador da disciplina de Programação II do curso de Ciência da Computação da Universidade Federal da Fronteira Sul (UFFS).

O projeto tem como objetivo auxiliar no gerenciamento de clientes, colaboradores, equipamentos e estoques de uma provedora de internet, centralizando informações e permitindo seu gerenciamento por meio de uma interface web.

O sistema utiliza uma arquitetura em camadas, proporcionando organização, separação de responsabilidades e facilidade de manutenção.

## 2. Tecnologias utilizadas

### Backend

- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- Bcrypt
- JSON Web Token (JWT)
- Dotenv
- Nodemon

### Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

### Ferramentas de desenvolvimento

- Visual Studio Code
- pgAdmin
- Git
- GitHub

## 3. Funcionalidades implementadas

### Clientes

- Cadastro de clientes.
- Consulta de registros.
- Atualização de informações.
- Exclusão de clientes.
- Pesquisa por nome e CPF.
- Ordenação de registros.
- Validação de dados e controle de duplicidade de CPF.

### Produtos

- Cadastro de equipamentos.
- Consulta de produtos.
- Atualização de informações.
- Exclusão de produtos.
- Pesquisa por marca e modelo.
- Ordenação por diferentes campos.
- Controle de duplicidade de endereço MAC.
- Classificação entre ONU, ONT e roteadores.

### Colaboradores

- Cadastro de colaboradores.
- Consulta de usuários.
- Atualização de informações.
- Exclusão de colaboradores não administrativos.
- Associação com setores.
- Pesquisa e ordenação.
- Definição de perfis de acesso.
- Armazenamento seguro de senhas utilizando hash bcrypt.

### Estoque

- Consulta dos registros de estoque.
- Visualização dos equipamentos vinculados.
- Consulta de saldos.
- Apresentação das informações dos equipamentos.
- Restrição de um produto por registro de estoque.

### Dashboard

- Total de clientes cadastrados.
- Total de produtos cadastrados.
- Total de colaboradores.
- Total de registros de estoque.
- Gráfico de produtos por tipo.
- Indicadores dinâmicos conforme os registros do banco.
- Exibição de informações conforme o perfil de acesso.

### Autenticação e segurança

- Autenticação por login e senha.
- Geração e validação de tokens JWT.
- Controle de acesso baseado em perfis.
- Proteção das rotas do backend.
- Hash de senhas utilizando bcrypt.
- Validação de dados recebidos pela API.
- Tratamento de erros.
- Encerramento local da sessão.

## 4. Perfis e permissões

| Perfil        | Clientes   | Produtos | Colaboradores | Estoque    |
| ------------- | ---------- | -------- | ------------- | ---------- |
| Administrador | CRUD       | CRUD     | CRUD          | Consulta   |
| Suporte       | Sem acesso | CRUD     | Sem acesso    | Consulta   |
| Técnico       | Sem acesso | Consulta | Sem acesso    | Consulta   |
| Comercial     | CRUD       | CRUD     | Sem acesso    | Sem acesso |
| Financeiro    | Sem acesso | Consulta | Sem acesso    | Sem acesso |

Todos os perfis autenticados possuem acesso ao dashboard, porém os indicadores apresentados respeitam as permissões de cada usuário.

O administrador também possui acesso à consulta de setores.

## 5. Arquitetura do sistema

O projeto utiliza uma arquitetura em camadas:

- **Models:** representação das entidades do banco de dados.
- **Repositories:** comunicação com o banco de dados.
- **lerServices:** regras de negócio e validações.
- **Controls:** recebimento das requisições e envio das respostas.
- **Routes:** definição dos endpoints da API.
- **Middlewares:** autenticação e autorização.
- **Utils:** funções auxiliares reutilizáveis.
- **Config:** configurações da aplicação e conexão com o PostgreSQL.
- **Public:** arquivos da interface web.

### Estrutura principal

```text
sistema_estoque/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   └── app.js
│   └── index.html
├── scripts/
│   └── resetarSenhas.js
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 6. Pré-requisitos

Para executar o projeto, é necessário possuir:

- Node.js.
- NPM.
- PostgreSQL.
- Git.
- pgAdmin ou outra ferramenta de gerenciamento do PostgreSQL.
- Navegador web.

## 7. Instalação

### 7.1. Clonar o repositório

```bash
git clone https://github.com/K3sshin/Programacao_2_UFFS_Sistema_Estoque.git
```

Acessar a pasta do projeto:

```bash
cd Programacao_2_UFFS_Sistema_Estoque
```

### 7.2. Instalar as dependências

```bash
npm ci
```

Caso o PowerShell do Windows bloqueie a execução do npm, utilizar:

```powershell
npm.cmd ci
```

### 7.3. Configurar o PostgreSQL

Criar um banco de dados denominado:

```text
sistema_estoque
```

Abrir o banco criado utilizando o pgAdmin e executar o script SQL de criação e população disponibilizado no repositório.

O script é responsável pela criação das tabelas, relacionamentos, restrições e registros iniciais de demonstração.

### 7.4. Configurar as variáveis de ambiente

Criar um arquivo denominado `.env` na raiz do projeto, utilizando o arquivo `.env.example` como referência.

Exemplo:

```ini
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sistema_estoque
DB_USER=postgres
DB_PASSWORD=
PORT=3000

JWT_SECRET=
JWT_EXPIRES_IN=8h
```

Preencher `DB_PASSWORD` com a senha configurada no PostgreSQL.

Para gerar uma chave secreta JWT, executar:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Inserir a chave gerada no campo `JWT_SECRET`.

O arquivo `.env` contém informações privadas e não deve ser enviado ao GitHub.

### 7.5. Preparar as senhas iniciais

Após a criação e população do banco de demonstração, executar:

```bash
node scripts/resetarSenhas.js
```

O script substitui as senhas iniciais que ainda não estão no formato bcrypt por senhas temporárias geradas aleatoriamente.

As credenciais geradas são apresentadas no terminal durante a execução.

Guardar localmente as credenciais necessárias para acessar o sistema. Não compartilhar essas informações nem adicioná-las ao repositório.

Usuários que já possuem senhas no formato bcrypt reconhecido pelo script não terão suas senhas alteradas.

## 8. Executar o sistema

Para iniciar normalmente:

```bash
npm start
```

Para iniciar em modo de desenvolvimento:

```bash
npm run dev
```

No Windows, caso necessário:

```powershell
npm.cmd run dev
```

Após a inicialização, acessar:

[http://127.0.0.1:3000/sistema/](http://127.0.0.1:3000/sistema/)

Utilizar as credenciais do administrador ou de outro colaborador cadastrado.

## 9. Endpoints da API

### Autenticação

| Método | Endpoint    | Descrição          |
| ------ | ----------- | ------------------ |
| POST   | /auth/login | Autenticar usuário |

### Clientes

| Método | Endpoint       | Descrição         |
| ------ | -------------- | ----------------- |
| GET    | /clientes      | Listar clientes   |
| GET    | /clientes/\:id | Consultar cliente |
| POST   | /clientes      | Cadastrar cliente |
| PUT    | /clientes/\:id | Atualizar cliente |
| DELETE | /clientes/\:id | Excluir cliente   |

### Produtos

| Método | Endpoint       | Descrição         |
| ------ | -------------- | ----------------- |
| GET    | /produtos      | Listar produtos   |
| GET    | /produtos/\:id | Consultar produto |
| POST   | /produtos      | Cadastrar produto |
| PUT    | /produtos/\:id | Atualizar produto |
| DELETE | /produtos/\:id | Excluir produto   |

### Colaboradores

| Método | Endpoint       | Descrição             |
| ------ | -------------- | --------------------- |
| GET    | /usuarios      | Listar colaboradores  |
| GET    | /usuarios/\:id | Consultar colaborador |
| POST   | /usuarios      | Cadastrar colaborador |
| PUT    | /usuarios/\:id | Atualizar colaborador |
| DELETE | /usuarios/\:id | Excluir colaborador   |

### Demais consultas

| Método | Endpoint   | Descrição             |
| ------ | ---------- | --------------------- |
| GET    | /setores   | Consultar setores     |
| GET    | /estoque   | Consultar estoque     |
| GET    | /dashboard | Consultar indicadores |

As rotas protegidas exigem um token JWT válido no cabeçalho da requisição:

```text
Authorization: Bearer TOKEN
```

As operações também estão condicionadas às permissões do perfil autenticado.

## 10. Filtros e ordenação

As consultas de clientes, produtos e colaboradores permitem utilizar parâmetros de pesquisa e ordenação.

Exemplos:

```text
/clientes?busca=Maria
```

```text
/produtos?busca=Intelbras
```

```text
/produtos?ordenarPor=valor&direcao=DESC
```

```text
/usuarios?busca=admin&ordenarPor=nome&direcao=ASC
```

Os parâmetros são validados pelo backend antes da execução das consultas.

## 11. Banco de dados

O banco de dados foi desenvolvido utilizando PostgreSQL e contempla as seguintes entidades:

- Clientes.
- Usuários.
- Setores.
- Produtos.
- Estoque.
- Estoque_Produto.
- Contratos.
- Contrato_Produto.
- Ordens de Serviço.
- Ordem_Produto.
- Faturamento.

As entidades relacionadas a contratos, ordens de serviço e faturamento fazem parte da modelagem original, porém não possuem módulos funcionais completos na versão atual.

## 12. Interface web

A interface foi desenvolvida utilizando HTML, CSS e JavaScript, seguindo a proposta visual dos protótipos do projeto.

O frontend apresenta:

- Tela de login.
- Menu de navegação lateral.
- Dashboard com indicadores.
- Tabelas de consulta.
- Formulários de cadastro e atualização.
- Pesquisa e ordenação.
- Mensagens de sucesso e erro.
- Layout responsivo.

A comunicação com o backend é realizada por meio de requisições HTTP utilizando a Fetch API.

## 13. Testes

Durante o desenvolvimento, foram realizados testes manuais utilizando PowerShell, pgAdmin e navegador web.

Os testes contemplam:

- Operações de cadastro, consulta, atualização e exclusão.
- Autenticação de usuários.
- Validação de tokens.
- Controle de permissões.
- Pesquisa e ordenação.
- Validação de campos.
- Restrições de integridade do banco.
- Consulta de estoque.
- Integração entre frontend e backend.

## 14. Limitações e melhorias futuras

A versão atual concentra-se nas funcionalidades principais de gerenciamento de clientes, produtos, colaboradores e consulta de estoque.

Como possibilidades de expansão, destacam-se:

- Gerenciamento de contratos.
- Gerenciamento de ordens de serviço.
- Módulo de faturamento.
- Movimentações de entrada e saída de estoque.
- Histórico de operações.
- Auditoria de alterações.
- Relatórios gerenciais.
- Paginação de registros.
- Testes automatizados.
- Limitação de tentativas de autenticação.
- Aprimoramento do gerenciamento de sessões.
- Revisão da modelagem para controle individualizado de equipamentos.

O encerramento da sessão remove o token do frontend, mas não invalida imediatamente tokens anteriormente emitidos, que permanecem válidos até sua expiração.

O sistema foi desenvolvido para fins acadêmicos e execução em ambiente local de demonstração.

## 15. Informações acadêmicas

**Instituição:** Universidade Federal da Fronteira Sul (UFFS)

**Curso:** Ciência da Computação

**Disciplina:** Programação II

**Ano:** 2026

**Desenvolvedores:** [Inserir nomes dos integrantes]

## 16. Repositório

[https://github.com/K3sshin/Programacao_2_UFFS_Sistema_Estoque](https://github.com/K3sshin/Programacao_2_UFFS_Sistema_Estoque)
