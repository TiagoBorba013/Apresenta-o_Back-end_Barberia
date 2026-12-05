# 5. Arquitetura e Projeto da Solução

Pré-requisitos: [Modelagem do Processo de Negócio](4-Modelagem-Processos-Negócio.md)

Nesta etapa, a equipe traduz os processos e requisitos mapeados anteriormente em uma arquitetura de software funcional, definindo o ecossistema tecnológico, a interface com o usuário, o modelo de dados e a infraestrutura do projeto.

---

## 5.1. Tecnologias Utilizadas

O ecossistema tecnológico adotado pela equipe para implementar a solução é apresentado a seguir.

| Dimensão | Tecnologia / Ferramenta |
| :--- | :--- |
| **SGBD** | MySQL |
| **Front-end** | HTML, CSS e JavaScript |
| **Back-end** | [PREENCHER — linguagem/framework adotado pelo grupo] |
| **Deploy / Hospedagem** | [PREENCHER] |
| **Modelagem de processos** | Bizagi Modeler (BPMN) |
| **Modelagem de dados** | brModelo (modelos conceitual e lógico) |
| **Versionamento e IDE** | Git, GitHub e Visual Studio Code |
| **Gerenciamento de Projeto** | GitHub Projects (Sprints) |

---

## 5.2. Arquitetura da Solução

A solução segue uma arquitetura em três camadas, com responsabilidades separadas entre interface, regras de negócio e armazenamento de dados.

![Arquitetura da solução](images/arquitetura-barbearia.png)

- **Camada de apresentação (front-end):** aplicação web em HTML, CSS e JavaScript, acessada pelo navegador pelos três perfis de usuário (cliente, barbeiro e gestor). Reúne as telas descritas na seção 5.4.
- **Camada de aplicação (back-end):** concentra as regras de negócio, organizadas em cinco módulos: cadastro e autenticação de usuários; agendamento (com validação de conflito de horário); atendimento e pagamento; catálogo de serviços, produtos e estoque; e relatórios e indicadores. Recebe as requisições do front-end (HTTP/JSON) e acessa o banco de dados por SQL.
- **Camada de dados:** banco relacional MySQL com 15 tabelas, descrito na seção 5.5. Restrições de chave primária, chave estrangeira, unicidade e verificação garantem a integridade dos dados (por exemplo, impedem dois agendamentos no mesmo horário para o mesmo barbeiro).
- **Ferramentas de apoio:** GitHub (versionamento e quadros de tarefas), Visual Studio Code (desenvolvimento), Bizagi (modelagem BPMN) e brModelo (modelagem de dados).

---

## 5.3. Requisitos do Software

### 5.3.1. Requisitos Funcionais

| ID | Requisito Funcional | Prioridade |
| :--- | :--- | :--- |
| RF-01 | O sistema deve gerenciar o cadastro de usuários (cliente, barbeiro e gestor). | Alta |
| RF-02 | O sistema deve realizar a autenticação de usuários (login com e-mail e senha). | Alta |
| RF-03 | O cliente deve poder consultar o catálogo de serviços, com duração e preço. | Alta |
| RF-04 | O cliente deve poder agendar um horário escolhendo serviço, profissional, data e horário; o sistema deve verificar a disponibilidade e impedir conflitos de agenda. | Alta |
| RF-05 | O cliente deve poder remarcar ou cancelar um agendamento. | Média |
| RF-06 | O cliente deve poder consultar seus agendamentos e seu histórico de atendimentos. | Média |
| RF-07 | O barbeiro deve poder consultar sua agenda do dia. | Alta |
| RF-08 | O barbeiro deve poder registrar o início e o fim de cada atendimento. | Alta |
| RF-09 | O sistema deve registrar o pagamento do atendimento (valor, forma e status). | Alta |
| RF-10 | O gestor deve poder cadastrar, alterar e ativar/inativar serviços. | Alta |
| RF-11 | O gestor deve poder cadastrar produtos e controlar o estoque (entradas e saídas). | Média |
| RF-12 | O gestor deve poder cadastrar profissionais e seus horários de trabalho. | Média |
| RF-13 | O gestor deve poder consultar relatórios e indicadores (faturamento, serviços mais procurados e agendamentos por status). | Média |
| RF-14 | O gestor deve poder consultar agendamentos e clientes cadastrados. | Média |
| RF-15 | O sistema deve permitir registrar a venda de produtos durante o atendimento. | Baixa |

### 5.3.2. Requisitos Não Funcionais

| ID | Requisito Não Funcional | Prioridade |
| :--- | :--- | :--- |
| RNF-01 | A aplicação deve ser web e responsiva, funcionando em computadores e celulares. | Alta |
| RNF-02 | O acesso às funcionalidades deve exigir autenticação, e cada perfil deve acessar apenas as telas correspondentes à sua função. | Alta |
| RNF-03 | O banco de dados deve garantir a integridade das informações por meio de chaves e restrições (sem agendamentos duplicados no mesmo horário). | Alta |
| RNF-04 | O agendamento deve ser concluído em poucos passos, com interface simples e intuitiva. | Média |
| RNF-05 | As consultas de horários disponíveis devem responder em até 3 segundos. | Média |
| RNF-06 | A aplicação deve funcionar nos navegadores atuais (Chrome, Firefox e Edge). | Média |
| RNF-07 | O código e a documentação devem ser versionados no repositório do GitHub. | Média |

---

## 5.4. Wireframes (Esquemáticas de Tela)

Os wireframes estruturam o layout e a disposição dos elementos de cada tela, definindo de forma esquemática a interface antes da codificação. A legenda no próprio quadro explica os elementos usados (imagem/ícone, campo de entrada, botão e área/seção).

![Wireframes das principais telas da aplicação](images/wireframes-barbearia.jpeg)

| Tela | Descrição | Requisitos Funcionais |
| :--- | :--- | :--- |
| 1. Home (pública) | Apresentação da barbearia e dos serviços oferecidos, com acesso ao agendamento. | RF-03 |
| 2. Agendamento | Escolha de serviço, profissional, data e horário, com resumo e confirmação do agendamento. | RF-03, RF-04 |
| 3. Login | Acesso ao sistema por e-mail e senha, com link para cadastro. | RF-01, RF-02 |
| 4. Painel do Cliente | Lista de agendamentos do cliente, com acesso a novo agendamento. | RF-04, RF-05, RF-06 |
| 5. Painel do Administrador | Dashboard com agendamentos, clientes e faturamento, e menu de serviços, profissionais e relatórios. | RF-10, RF-12, RF-13, RF-14 |

---

## 5.5. Modelo de Dados

O desenvolvimento da solução requer uma base de dados integrada que permita efetuar os cadastros e controles associados aos processos mapeados. O banco de dados é composto por 15 tabelas, organizadas em quatro grupos: usuários e perfis, serviços, agendamento e atendimento, e produtos e estoque.

### 5.5.1. Modelo Entidade-Relacionamento (MER)

O Modelo ER representa graficamente como as entidades (objetos de negócio) se relacionam entre si na aplicação. Foi construído no brModelo.

![Modelo Entidade-Relacionamento](images/Barbearia-TI.png)

Principais relacionamentos:
- **Usuario** é especializado em **Cliente** e **Barbeiro**; o gestor é um usuário com perfil próprio.
- Um **Cliente** solicita vários **Agendamentos**, e um **Barbeiro** atende vários **Agendamentos**.
- Um **Agendamento** inclui um ou mais **Serviços** (com o preço cobrado) e gera, no máximo, um **Atendimento**.
- Um **Atendimento** recebe **Pagamentos** e pode ter **Produtos** vendidos (com quantidade e preço unitário).
- Um **Barbeiro** executa vários **Serviços** e possui **Horários de trabalho**.
- **Serviços** e **Produtos** são classificados em categorias; cada **Produto** tem **Movimentações de estoque**, registradas por um **Usuário**.

### 5.5.2. Esquema Relacional

O Esquema Relacional corresponde à representação estruturada dos dados em tabelas, especificando chaves primárias e estrangeiras. Foi obtido pela conversão do modelo conceitual no brModelo.

![Esquema Relacional](images/Barberia-TI-lógico.png)

A especialização de Usuario foi mapeada com uma tabela para cada entidade: Cliente e Barbeiro usam como chave primária a própria chave estrangeira para Usuario. Os relacionamentos N:N originaram as tabelas associativas Item_agendamento, Item_venda e Barbeiro_servico.

### 5.5.3. Modelo Físico (Script SQL)

O script de criação das tabelas do banco de dados está versionado em `src/bd/barbearia.sql` e é reproduzido a seguir.

```sql
-- =====================================================
-- Sistema de Gestão e Agendamento para Barbearia
-- Modelo físico (MySQL 8) - baseado no modelo lógico do brModelo
-- =====================================================

CREATE DATABASE IF NOT EXISTS barbearia CHARACTER SET utf8mb4;
USE barbearia;

CREATE TABLE Usuario (
    id_usuario INTEGER AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    Senha VARCHAR(255) NOT NULL,
    Telefone VARCHAR(20),
    Email VARCHAR(255) NOT NULL UNIQUE,
    Perfil VARCHAR(50) NOT NULL
        CHECK (Perfil IN ('CLIENTE', 'BARBEIRO', 'GESTOR'))
);

CREATE TABLE Barbeiro (
    fk_id_usuario INTEGER PRIMARY KEY,
    Corte VARCHAR(255),
    Especialidade VARCHAR(255),
    Data_admissao DATE
);

CREATE TABLE Cliente (
    fk_id_usuario INTEGER PRIMARY KEY,
    Preferencias VARCHAR(255),
    Data_nascimento DATE
);

CREATE TABLE Agendamento (
    id_agendamento INTEGER AUTO_INCREMENT PRIMARY KEY,
    Data_Hora_Inicio DATETIME NOT NULL,
    Data_hora_fim DATETIME NOT NULL,
    Status VARCHAR(50) NOT NULL DEFAULT 'AGENDADO'
        CHECK (Status IN ('AGENDADO', 'CONCLUIDO', 'CANCELADO', 'FALTOU')),
    Data_criacao DATE NOT NULL,
    Observacao VARCHAR(255),
    fk_id_cliente INTEGER NOT NULL,
    fk_id_barbeiro INTEGER NOT NULL,
    CHECK (Data_hora_fim > Data_Hora_Inicio),
    UNIQUE (fk_id_barbeiro, Data_Hora_Inicio)
);

CREATE TABLE Horario_trabalho (
    id_horario INTEGER AUTO_INCREMENT PRIMARY KEY,
    Dia_semana VARCHAR(20) NOT NULL,
    Hora_inicio TIME NOT NULL,
    Hora_fim TIME NOT NULL,
    fk_id_barbeiro INTEGER NOT NULL,
    CHECK (Hora_fim > Hora_inicio)
);

CREATE TABLE Categoria_servico (
    id_categoria INTEGER AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE Servico (
    id_servico INTEGER AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    Descricao VARCHAR(255),
    Duracao TIME NOT NULL,
    ativo VARCHAR(10),
    Preco DECIMAL(10,2) NOT NULL CHECK (Preco >= 0),
    fk_id_categoria INTEGER NOT NULL
);

CREATE TABLE Atendimento (
    id_atendimento INTEGER AUTO_INCREMENT PRIMARY KEY,
    Hora_inicio DATETIME NOT NULL,
    Hora_fim DATETIME NULL,
    Observacoes VARCHAR(255),
    fk_id_agendamento INTEGER NOT NULL UNIQUE
);

CREATE TABLE Pagamento (
    id_pagamento INTEGER AUTO_INCREMENT PRIMARY KEY,
    Status VARCHAR(50) NOT NULL,
    Valor DECIMAL(10,2) NOT NULL CHECK (Valor > 0),
    Data_pagamento DATE NOT NULL,
    Forma_pagamento VARCHAR(50) NOT NULL,
    fk_id_atendimento INTEGER NOT NULL
);

CREATE TABLE Categoria_produto (
    id_categoria INTEGER AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE Produto (
    id_produto INTEGER AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(255) NOT NULL,
    Descricao VARCHAR(255),
    Preco DECIMAL(10,2) NOT NULL CHECK (Preco >= 0),
    Estoque_atual INTEGER NOT NULL DEFAULT 0 CHECK (Estoque_atual >= 0),
    Estoque_Minimo INTEGER NOT NULL DEFAULT 0 CHECK (Estoque_Minimo >= 0),
    fk_id_categoria INTEGER NOT NULL
);

CREATE TABLE Movimentacao_estoque (
    id_movimentacao INTEGER AUTO_INCREMENT PRIMARY KEY,
    Tipo VARCHAR(50) NOT NULL CHECK (Tipo IN ('ENTRADA', 'SAIDA')),
    Quantidade INTEGER NOT NULL CHECK (Quantidade > 0),
    Data_movimentacao DATE NOT NULL,
    fk_id_usuario INTEGER NOT NULL,
    fk_id_produto INTEGER NOT NULL
);

CREATE TABLE Item_agendamento (
    fk_Agendamento_id_agendamento INTEGER NOT NULL,
    fk_Servico_id_servico INTEGER NOT NULL,
    preco_cobrado DECIMAL(10,2) NOT NULL CHECK (preco_cobrado >= 0),
    PRIMARY KEY (fk_Agendamento_id_agendamento, fk_Servico_id_servico)
);

CREATE TABLE Item_venda (
    fk_Atendimento_id_atendimento INTEGER NOT NULL,
    fk_Produto_id_produto INTEGER NOT NULL,
    Quantidade INTEGER NOT NULL CHECK (Quantidade > 0),
    Preco_unitario DECIMAL(10,2) NOT NULL CHECK (Preco_unitario >= 0),
    PRIMARY KEY (fk_Atendimento_id_atendimento, fk_Produto_id_produto)
);

CREATE TABLE Barbeiro_servico (
    fk_id_barbeiro INTEGER NOT NULL,
    fk_id_servico INTEGER NOT NULL,
    PRIMARY KEY (fk_id_servico, fk_id_barbeiro)
);

-- =====================================================
-- CHAVES ESTRANGEIRAS
-- =====================================================

-- Especialização de Usuario
ALTER TABLE Barbeiro ADD CONSTRAINT FK_Barbeiro_Usuario
    FOREIGN KEY (fk_id_usuario) REFERENCES Usuario (id_usuario) ON DELETE CASCADE;

ALTER TABLE Cliente ADD CONSTRAINT FK_Cliente_Usuario
    FOREIGN KEY (fk_id_usuario) REFERENCES Usuario (id_usuario) ON DELETE CASCADE;

-- Agendamento
ALTER TABLE Agendamento ADD CONSTRAINT FK_Agendamento_Cliente
    FOREIGN KEY (fk_id_cliente) REFERENCES Cliente (fk_id_usuario);

ALTER TABLE Agendamento ADD CONSTRAINT FK_Agendamento_Barbeiro
    FOREIGN KEY (fk_id_barbeiro) REFERENCES Barbeiro (fk_id_usuario);

-- Horário de trabalho
ALTER TABLE Horario_trabalho ADD CONSTRAINT FK_Horario_Barbeiro
    FOREIGN KEY (fk_id_barbeiro) REFERENCES Barbeiro (fk_id_usuario) ON DELETE CASCADE;

-- Serviço
ALTER TABLE Servico ADD CONSTRAINT FK_Servico_Categoria
    FOREIGN KEY (fk_id_categoria) REFERENCES Categoria_servico (id_categoria);

-- Atendimento e pagamento
ALTER TABLE Atendimento ADD CONSTRAINT FK_Atendimento_Agendamento
    FOREIGN KEY (fk_id_agendamento) REFERENCES Agendamento (id_agendamento);

ALTER TABLE Pagamento ADD CONSTRAINT FK_Pagamento_Atendimento
    FOREIGN KEY (fk_id_atendimento) REFERENCES Atendimento (id_atendimento);

-- Produto e estoque
ALTER TABLE Produto ADD CONSTRAINT FK_Produto_Categoria
    FOREIGN KEY (fk_id_categoria) REFERENCES Categoria_produto (id_categoria);

ALTER TABLE Movimentacao_estoque ADD CONSTRAINT FK_Movimentacao_Produto
    FOREIGN KEY (fk_id_produto) REFERENCES Produto (id_produto);

ALTER TABLE Movimentacao_estoque ADD CONSTRAINT FK_Movimentacao_Usuario
    FOREIGN KEY (fk_id_usuario) REFERENCES Usuario (id_usuario);

-- Tabelas associativas (N:N)
ALTER TABLE Item_agendamento ADD CONSTRAINT FK_Item_agendamento_Agendamento
    FOREIGN KEY (fk_Agendamento_id_agendamento) REFERENCES Agendamento (id_agendamento) ON DELETE CASCADE;

ALTER TABLE Item_agendamento ADD CONSTRAINT FK_Item_agendamento_Servico
    FOREIGN KEY (fk_Servico_id_servico) REFERENCES Servico (id_servico);

ALTER TABLE Item_venda ADD CONSTRAINT FK_Item_venda_Atendimento
    FOREIGN KEY (fk_Atendimento_id_atendimento) REFERENCES Atendimento (id_atendimento) ON DELETE CASCADE;

ALTER TABLE Item_venda ADD CONSTRAINT FK_Item_venda_Produto
    FOREIGN KEY (fk_Produto_id_produto) REFERENCES Produto (id_produto);

ALTER TABLE Barbeiro_servico ADD CONSTRAINT FK_Barbeiro_servico_Barbeiro
    FOREIGN KEY (fk_id_barbeiro) REFERENCES Barbeiro (fk_id_usuario) ON DELETE CASCADE;

ALTER TABLE Barbeiro_servico ADD CONSTRAINT FK_Barbeiro_servico_Servico
    FOREIGN KEY (fk_id_servico) REFERENCES Servico (id_servico) ON DELETE CASCADE;
```
