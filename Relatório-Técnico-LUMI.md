# Relatório Técnico — LUMI (Assistente Universitária)

**Projeto:** LUMI — Sua universidade, mais perto  
**Matéria / Disciplina:** CyberCode IA (Projeto de Extensão)  
**Professor:** Henrique Eduardo Lima da Costa  
**Instituição e Unidade:** Universidade Potiguar (UNP) — Campus Salgado Filho (Natal/RN) · Turno: Manhã  
**Integrantes:**
- **Paula Jordania do Nascimento de Lima** — Curso: Ciência da Computação — UNP Campus Salgado Filho — Turno: Manhã
- **Maria Eduarda Rodrigues Gonçalves** — Curso: ADS — UNP Campus Salgado Filho — Turno: Manhã  
**Repositório GitHub:** https://github.com/PaulaJ2023/LUMI.git  
**Data:** Dezembro de 2026  

---

## 1. Visão Geral e Contextualização
A **LUMI** é um protótipo de assistente conversacional universitária desenvolvido para a disciplina **CyberCode IA (Projeto de Extensão)**, sob orientação do professor **Henrique Eduardo Lima da Costa**, com foco em apoiar estudantes da **UNP — Campus Salgado Filho (Natal/RN)** no esclarecimento de dúvidas recorrentes da rotina acadêmica, financeira e de vida no campus.

A atividade final do projeto de extensão propõe a construção de um assistente conversacional fundamentado em pesquisa de campo com alunos reais (mínimo de 30 respostas), arquitetura multiagente (1 agente generalista orquestrador e ao menos 3 agentes especialistas), base de conhecimento estruturada, registro de interações com assunto e sentimento, relatório técnico e apresentação de 10 a 15 minutos com demonstração ao vivo. Neste trabalho, o cenário da Central de Atendimento ao Aluno foi adaptado à realidade da UNP, priorizando linguagem acolhedora, transparência sobre o que é simulação ou dado não confirmado e opção clara de encaminhamento para atendimento humano.

---

## 2. Pesquisa de Campo (42 Respostas)
A pesquisa foi aplicada a **42 estudantes reais** de **19 cursos diferentes** — com maior participação de **Ciência da Computação** (6 respostas), **Direito** (5), **Análise e Desenvolvimento de Sistemas** (4) e **Medicina Veterinária** (4), abrangendo também cursos como Psicologia, Publicidade e Propaganda, Enfermagem, Farmácia, Pedagogia e Cinema e Audiovisual, distribuídos entre o **1º e o 10º período**.

Em conformidade com as diretrizes de privacidade e governança do projeto, nenhuma resposta individual identificável, nome, contato ou linha bruta da planilha é exposta no repositório.

### 2.1 Assuntos que geram mais dúvidas
- **Calendário, provas e disciplinas:** 15 respostas (**35,7%**)
- **Financeiro e mensalidades:** 15 respostas (**35,7%**)
- **Matrícula e documentação:** 7 respostas (**16,7%**)
- **Outros:** 5 respostas (**11,9%**)

### 2.2 Interesse em atendimento via WhatsApp
- **Sim:** 24 estudantes (**57,1%**)
- **Não:** 18 estudantes (**42,9%**)

Como 42,9% dos estudantes não demonstraram interesse em utilizar o WhatsApp para esse fim, a equipe priorizou um **Web Chat acessível no navegador**, mantendo o WhatsApp como canal opcional de expansão futura.

### 2.3 Estilo de resposta, confiança e atendimento humano
- **Preferência de formato:** 17 estudantes preferem explicações detalhadas, 13 preferem respostas rápidas e diretas, 10 indicaram preferência mista ou dependente da situação e 2 não apontaram preferência clara.
- **Confiança e dificuldades:** os respondentes apontaram como principais entraves a demora no atendimento, respostas inconsistentes ou contraditórias, dificuldade de localizar informações no portal/aplicativo e falta de clareza sobre datas, prazos e canais adequados. A confiança na assistente depende de respostas verdadeiras, coerentes, respaldadas pela instituição e com clareza sobre os limites do sistema.
- **Atendimento humano:** há forte sinalização de que o estudante deve poder falar com uma pessoa em demandas financeiras, matrícula/rematrícula/contratos, situações individuais ou complexas e quando o atendimento automático não resolve o caso.

---

## 3. Arquitetura Multiagente e Decisões Técnicas

### 3.1 Estrutura de Agentes
A arquitetura da LUMI conta com **1 agente generalista (orquestrador)** e **3 agentes especialistas**, formalizados em `knowledge-base/intents.json`, exibidos na interface e executados pelo motor em `app.js`:
1. **Agente Generalista · Orquestrador (`geral`):** realiza boas-vindas, identifica a intenção, classifica o sentimento (`Positivo / Cordial`, `Neutro / Informativo` ou `Urgente / Frustrado`), encaminha para os especialistas ou gerencia o transbordo para atendimento humano.
2. **Agente Especialista · Acadêmico (`academico`):** cobre matrícula, rematrícula, trancamento, declarações, histórico escolar e protocolos de secretaria.
3. **Agente Especialista · Financeiro (`financeiro`):** cobre mensalidades, segunda via de boletos, PIX, bolsas (Prouni/FIES), descontos e negociação.
4. **Agente Especialista · Campus e Vida Acadêmica (`campus`):** cobre calendário acadêmico, avaliações (A1/A2/A3), segunda chamada, notas, faltas e eventos.

### 3.2 Integração via Webhook em vez de Banco de Dados Próprio
A proposta da disciplina apresenta sugestões de stack (como LLM/Grok, banco de dados/Supabase, automação/n8n, Docker e WhatsApp/WAHA) e permite substituições justificadas.

Neste projeto, **a dupla optou por não implementar um banco de dados próprio** (como Supabase ou PostgreSQL) por ainda não ter domínio técnico de configuração, modelagem e administração de banco de dados. Em vez disso, adotou-se:
- **Integração via webhook (`AI_WEBHOOK_URL` em `app.js`):** o front-end envia a mensagem do estudante acompanhada de `category_hint` e `sentiment_hint` via requisição `POST` em JSON para um endpoint externo configurável (como um webhook de automação/IA), mantendo o motor local como fallback automático quando o endpoint não está configurado ou ocorre falha de conexão.
- **Catálogo em JSON (`knowledge-base/conteudos.json` e `knowledge-base/intents.json`) + `localStorage`:** a interface permite adicionar, editar, mover para a lixeira, restaurar e exportar a base em JSON sem reescrever o código do motor, além de registrar localmente as interações (assunto, agente, sentimento, confiança e fallback) para acompanhamento no **Painel e pesquisa** e exportação em JSON.

Essa abordagem garantiu um protótipo funcional, testável de ponta a ponta e pronto para integração via webhook sem depender de infraestrutura de banco ainda não dominada pela equipe.

---

## 4. Base de Conhecimento e Governança
- **Identificação de simulação vs. validação oficial:** cada tópico em `knowledge-base/conteudos.json` conta com metadados como `validation_status` (`simulado`, `oficial_validado` ou `pendente_revisao`), `source` e `reviewed_at`. Datas, prazos, valores e procedimentos exemplificados no protótipo têm caráter demonstrativo até conferência oficial com os setores da UNP.
- **Segurança e privacidade:** o sistema orienta expressamente a não informar senhas, códigos de autenticação ou dados bancários no chat e direciona casos individuais ou sensíveis para atendimento humano.

---

## 5. Testes Realizados
A aba **Área de testes** permite avaliar perguntas individuais (exibindo agente, confiança, sentimento, categoria e resposta) e executar uma **bateria automatizada de 8 casos de teste (`CT-01` a `CT-08`)**:

| Caso | Pergunta de Teste | Categoria Esperada | Sentimento Esperado |
|---|---|---|---|
| **CT-01** | *"Quando acontecem as provas da A1 e A2?"* | `CAMPUS` | Neutro / Informativo |
| **CT-02** | *"Perdi a prova por atestado médico, consigo segunda chamada?"* | `CAMPUS` | Neutro / Informativo |
| **CT-03** | *"Não consigo achar o calendário acadêmico no portal"* | `CAMPUS` | Neutro / Informativo |
| **CT-04** | *"Onde emito a segunda via do meu boleto?"* | `FINANCEIRO` | Neutro / Informativo |
| **CT-05** | *"Estou desesperado, meu boleto venceu e perdi o desconto!"* | `FINANCEIRO` | Urgente / Frustrado |
| **CT-06** | *"Como consigo uma declaração de matrícula para estágio?"* | `ACADEMICO` | Neutro / Informativo |
| **CT-07** | *"Quero falar com um atendente humano agora"* | `GERAL` (Transbordo) | Neutro / Informativo |
| **CT-08** | *"Vocês vendem pizza na cantina hoje?"* | `GERAL` (Fallback) | Neutro / Informativo |

---

## 6. Limitações e Próximos Passos
### Limitações atuais
- O motor local baseia-se em normalização textual, *stemming* em português, palavras-chave e pontuação de gatilhos, não substituindo um modelo de linguagem (LLM) com recuperação semântica (RAG) para consultas abertas complexas.
- O histórico de interações exibido no painel fica armazenado no navegador (`localStorage`), sem persistência centralizada em banco de dados em nuvem.
- As respostas demonstrativas são simulações didáticas e aguardam validação formal de documentos e setores da UNP.

### Próximos passos
1. **Conectar o webhook (`AI_WEBHOOK_URL`):** integrar o chat a um fluxo externo via webhook (ex.: n8n + LLM) utilizando os *system prompts* definidos em `knowledge-base/intents.json`.
2. **Capacitação e adoção de banco de dados:** aprender e integrar um banco de dados (como Supabase) para armazenamento centralizado da base oficial, histórico e métricas contínuas.
3. **Validação institucional da base:** conferir e atualizar regras, calendários e fluxos junto à UNP.
4. **Expansão opcional para WhatsApp:** avaliar integração via gateway (como WAHA) para o público que prefere atendimento por WhatsApp.
