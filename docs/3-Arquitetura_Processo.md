# 3. Contexto do Negócio e Arquitetura de Processos

Nesta etapa do trabalho, o objetivo é entender **o mundo real** antes de pensar em código ou telas de software. Aqui documentamos quem sofre com o problema atual, quais são as entradas e saídas do sistema de trabalho e como esse processo se encaixa na engrenagem da empresa.

---

## 3.1. Investigação e Fontes Ouvidas

**Método:** entrevistas semiestruturadas e observação informal, realizadas com profissionais e clientes de barbearias de bairro (pequeno/médio porte), já que o grupo ainda não fechou parceria com um estabelecimento específico.

**Quem foi ouvido:** barbeiros/donos de barbearia (perspectiva de gestão e atendimento) e clientes frequentes de barbearia (perspectiva de agendamento e experiência de uso).

**A grande dor descoberta:** o agendamento é feito majoritariamente de forma manual — por WhatsApp, telefone ou "caderninho" — o que gera conflitos de horário, esquecimento de compromissos, filas de espera no local e dificuldade do barbeiro em ter uma visão organizada da própria agenda e do histórico de atendimentos de cada cliente (cortes preferidos, produtos usados etc.). Do lado da gestão, falta um controle simples do faturamento e dos produtos vendidos, o que dificulta decisões sobre estoque e sobre quais serviços realmente valem a pena divulgar.

---

## 3.2. Visão Geral do Processo (Entrada, Processo e Saída)

* **Entrada:** Cliente com necessidade de corte/barba/tratamento, catálogo de serviços e preços, agenda dos profissionais, produtos disponíveis em estoque.
* **Processo:** Agendamento e Atendimento em Barbearia.
* **Saída:** Serviço realizado, cliente atendido no horário reservado, histórico de atendimento registrado e, quando aplicável, produto vendido.

| Entrada | Processo | Saída |
|---|---|---|
| Solicitação de agendamento do cliente (serviço, data, horário, profissional) | Agendamento de horário | Horário confirmado ou recusado (conflito) |
| Cadastro de serviços e preços pelo gestor | Gestão do catálogo de serviços | Catálogo atualizado disponível para o cliente |
| Cadastro de produtos (produtos de cabelo, barba etc.) | Gestão de produtos | Catálogo de produtos disponível para consulta/venda |
| Chegada do cliente na barbearia | Atendimento | Serviço realizado + registro no histórico do cliente |
| Dados de atendimentos realizados | Consolidação de relatórios | Relatório de desempenho (faturamento, serviços mais pedidos) |

---

## 3.3. Arquitetura de Processos (Do Macro à Tarefa)

1. **Macroprocesso:** Gestão de Atendimento da Barbearia
2. **Processos:**
   * Gestão de Agendamentos
   * Gestão de Catálogo (Serviços e Produtos)
   * Atendimento
   * Gestão Administrativa
3. **Subprocessos:**
   * Consulta de disponibilidade / Confirmação de agendamento (dentro de Gestão de Agendamentos)
   * Cadastro de serviços / Cadastro de produtos (dentro de Gestão de Catálogo)
   * Execução do serviço / Encerramento do atendimento (dentro de Atendimento)
   * Relatórios (dentro de Gestão Administrativa)
4. **Atividades:**
   * Identificação do serviço desejado pelo cliente
   * Verificação de horários e profissionais disponíveis
   * Registro do atendimento realizado
   * Geração de relatórios de desempenho
5. **Tarefas:**
   * Cliente seleciona serviço desejado
   * Sistema exibe horários e profissionais disponíveis
   * Cliente escolhe data/horário/profissional
   * Sistema valida conflito de agenda
   * Sistema envia confirmação ao cliente
   * Gestor cadastra tipo de corte/barba, duração e preço
   * Gestor cadastra produto, estoque e preço
   * Barbeiro registra início/fim do atendimento
   * Sistema atualiza histórico do cliente
   * Registro de pagamento
   * Geração de relatório de faturamento e de serviços mais procurados

---

## 3.4. Personas de Negócio e do Sistema

### Personas de Negócio (papéis reais envolvidos no processo)

**Persona 1 — O Barbeiro**
* **Papel na Organização:** profissional que presta o serviço, geralmente com agenda apertada e pouco tempo para tarefas administrativas.
* **Dores no Processo Atual (AS-IS):** depende de anotações manuais ou mensagens de WhatsApp para saber sua própria agenda, o que gera esquecimentos e sobreposição de horários.
* **Expectativas no Sistema (TO-BE):** visualizar a agenda do dia de forma simples e rápida, com o histórico de preferências de cada cliente.

**Persona 2 — O Gestor/Dono da Barbearia**
* **Papel na Organização:** responsável pelo negócio como um todo, acompanha faturamento, estoque de produtos e desempenho dos profissionais.
* **Dores no Processo Atual (AS-IS):** dificuldade para consolidar quanto foi faturado, quais serviços têm mais saída e qual o nível de estoque dos produtos.
* **Expectativas no Sistema (TO-BE):** painel com relatórios de faturamento e serviços mais procurados, e controle simples de cadastro de serviços/produtos.

**Persona 3 — O Cliente**
* **Papel na Organização:** pessoa que busca um horário na barbearia, hoje precisa ligar ou esperar resposta de mensagem para confirmar.
* **Dores no Processo Atual (AS-IS):** falta de resposta rápida ao tentar agendar, incerteza sobre horários disponíveis, filas de espera no local.
* **Expectativas no Sistema (TO-BE):** agendar, remarcar ou cancelar um horário de forma autônoma e rápida, vendo o catálogo de serviços e produtos.

### Personas do Sistema (perfis de usuário dentro da aplicação)

**Persona do sistema 1 — Usuário Cliente**
* Acessos: catálogo de serviços/produtos, agendamento, histórico próprio, cancelamento/remarcação.

**Persona do sistema 2 — Usuário Profissional (Barbeiro)**
* Acessos: agenda própria, histórico de atendimentos dos clientes, marcação de status do atendimento (concluído/em andamento).

**Persona do sistema 3 — Usuário Administrador (Gestor)**
* Acessos: cadastro/edição de serviços e produtos, cadastro de profissionais, relatórios gerenciais, configurações gerais do sistema.
