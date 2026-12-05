# 4. Modelagem dos Processos de Negócio

O Gerenciamento de Processos de Negócio (BPM) não se restringe a uma ação pontual, mas constitui um ciclo contínuo de melhoria e eficiência. Deste modo, o presente trabalho abrange as etapas de **diagnóstico e arquitetura** (Seção 2) e o **redesenho da situação futura (TO-BE)** deste capítulo, estruturando a base necessária para a posterior **implementação do produto de software** nas próximas fases da disciplina.

---

## 4.1. Diagnóstico da Situação Atual (Modelo AS-IS Descritivo)

Atualmente, o agendamento de horários na barbearia é feito de forma manual, principalmente por WhatsApp, telefone ou anotações em um caderno. O cliente entra em contato, descreve o serviço desejado e aguarda uma resposta do barbeiro ou do responsável pelo atendimento informando se há horário disponível.

Esse processo gera diversos gargalos: conflitos de horário quando duas pessoas agendam o mesmo período, esquecimento de compromissos por falta de um registro centralizado, filas de espera no próprio estabelecimento e dificuldade do barbeiro em visualizar sua agenda do dia de forma organizada. Do lado da gestão, o controle de atendimentos realizados, do faturamento e dos produtos vendidos também é feito de forma manual ou em planilhas isoladas, o que dificulta o acompanhamento do negócio e a geração de relatórios confiáveis. Esses problemas justificam a criação de um sistema que centralize o agendamento, o atendimento e o controle administrativo da barbearia.

---

## 4.2. A Solução Proposta e Elementos da Notação BPMN (Modelo TO-BE)

O modelo **TO-BE** representa o processo redesenhado, otimizado e focado na eficiência tecnológica. Para representá-lo graficamente, utilizamos a notação BPMN aplicando os seguintes elementos:

* **Raias (Pools e Swimlanes):** Delimitam claramente os papéis e responsabilidades de cada ator (Cliente, Sistema e Barbeiro).
* **Tarefas (Activities):** As ações executadas no fluxo (destacando aquelas que serão automatizadas pela aplicação).
* **Portas Lógicas (Gateways):** Representam as tomadas de decisão e os desvios condicionais do processo (ex: "Se o horário estiver disponível, segue para a confirmação; caso contrário, o cliente escolhe outro horário").
* **Objetos de Dados (Data Objects):** Indicam os documentos, formulários ou informações que entram e saem durante a execução das tarefas.

---

## 4.3. Diagrama do Processo TO-BE dos Processos Propostos (Cenário Real)

### Processo 1 — Agendamento e Atendimento na Barbearia

![Diagrama TO-BE do Processo de Agendamento e Atendimento](images/bpmn-agendamento-atendimento.png.png)

**Descrição e Oportunidades de Melhoria:**

Processo utilizado para organizar o agendamento e o atendimento da barbearia de forma automatizada, no qual o cliente pode consultar horários disponíveis e agendar diretamente pelo sistema, o barbeiro pode consultar sua agenda e registrar o início e o fim de cada atendimento, e o gestor pode acompanhar o histórico de atendimentos e o faturamento. Isso reduz o tempo gasto com trocas de mensagens para marcar horários, elimina conflitos de agenda e evita a dependência de anotações manuais ou planilhas desconectadas para manter essas informações.

**Atividade 1 — Escolher serviço e horário (Cliente)**

| **Campo**     | **Tipo**         | **Restrições**                              | **Valor default**      |
| ---           | ---              | ---                                          | ---                    |
| serviço       | Lista suspensa   | obrigatório                                  |                         |
| profissional  | Lista suspensa   | opcional                                     | Qualquer profissional  |
| data          | Campo de data    | obrigatório, não pode ser anterior à data atual |                      |
| horário       | Lista suspensa   | obrigatório, depende da disponibilidade do profissional na data escolhida |  |

| **Comandos** | **Destino**                 | **Tipo**  |
| ---          | ---                         | ---       |
| agendar      | Recebe confirmação          | default   |
| cancelar     | Tela inicial                | cancel    |

**Atividade 2 — Registrar atendimento (Barbeiro/Sistema)**

| **Campo**          | **Tipo**         | **Restrições**                     | **Valor default** |
| ---                | ---              | ---                                 | ---               |
| status             | Lista suspensa   | obrigatório (iniciado/concluído)    | iniciado          |
| forma de pagamento | Lista suspensa   | obrigatório ao concluir o atendimento |                 |
| valor              | Campo numérico   | obrigatório, calculado a partir do serviço selecionado | |

| **Comandos** | **Destino**                        | **Tipo**  |
| ---          | ---                                | ---       |
| finalizar    | Atualiza histórico e pagamento     | default   |
| voltar       | Agenda do dia                      | cancel    |