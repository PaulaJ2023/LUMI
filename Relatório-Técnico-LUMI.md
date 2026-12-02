# Relatório Técnico — LUMI (Assistente Universitária)

**Projeto:** LUMI — Sua universidade, mais perto  
**Disciplina:** CyberCode IA (Projeto de Extensão)  
**Professor:** Henrique Eduardo Lima da Costa  
**Instituição e Unidade:** Universidade Potiguar (UNP) — Campus Salgado Filho (Natal/RN) · Turno: Manhã  
**Integrantes:**
- **Paula Jordania do Nascimento de Lima** — Curso: Ciência da Computação — UNP Campus Salgado Filho — Turno: Manhã
- **Maria Eduarda Rodrigues Gonçalves** — Curso: ADS — UNP Campus Salgado Filho — Turno: Manhã  
**Repositório GitHub:** https://github.com/PaulaJ2023/LUMI.git  
**Data:** Dezembro de 2026  

---

## 1. Visão Geral e Contextualização
A **LUMI** é um protótipo de assistente conversacional universitária desenvolvido para a disciplina **CyberCode IA (Projeto de Extensão)**, sob orientação do professor **Henrique Eduardo Lima da Costa**, com foco em apoiar estudantes da **UNP — Campus Salgado Filho (Natal/RN)** no esclarecimento de dúvidas recorrentes sobre vida acadêmica, calendário, finanças e secretaria.

A atividade final exige pesquisa de campo com ao menos 30 respostas reais de estudantes, arquitetura multiagente (1 agente generalista orquestrador e no mínimo 3 agentes especialistas), base de conhecimento estruturada, registro de interações com assunto e sentimento, relatório técnico e apresentação de 10 a 15 minutos com demonstração ao vivo.

---

## 2. Pesquisa de Campo (42 Respostas)
Foram coletadas **42 respostas** de estudantes distribuídos por **20 cursos** (entre o 1º e o 10º período), com maior presença de **Ciência da Computação**, **Direito**, **Análise e Desenvolvimento de Sistemas** e **Medicina Veterinária**. Por questões de privacidade, nenhuma resposta individual identificável, nome, contato ou linha bruta é exposta.

### 2.1 Assuntos que geram mais dúvidas
- **Calendário, provas e disciplinas:** 15 respostas (**35,7%**)
- **Financeiro e mensalidades:** 15 respostas (**35,7%**)
- **Matrícula e documentação:** 7 respostas (**16,7%**)
- **Outros:** 5 respostas (**11,9%**)

### 2.2 Interesse em atendimento via WhatsApp
- **Sim:** 24 estudantes (**57,1%**)
- **Não:** 18 estudantes (**42,9%**)

Como 42,9% não demonstraram interesse no WhatsApp, priorizou-se um **Web Chat acessível no navegador**, mantendo o WhatsApp como canal opcional de expansão futura.

### 2.3 Estilo de resposta, confiança e atendimento humano
- **Formato preferido:** 17 estudantes preferem explicações detalhadas, 13 respostas rápidas e diretas, 10 indicaram preferência mista/condicional conforme a situação e 2 não apontaram preferência clara.
- **Confiança e dificuldades:** os alunos destacaram demora no atendimento, respostas inconsistentes ou contraditórias, dificuldade de navegar em sistemas/portais e falta de clareza em datas e prazos. A confiança passa por respostas claras, coerentes, respaldadas pela instituição e com transparência sobre os limites do sistema.
- **Atendimento humano:** há forte demanda para falar com uma pessoa em questões financeiras, matrícula/rematrícula/contratos, casos individuais ou complexos e quando o fluxo automatizado não resolve.

---

## 3. Arquitetura Multiagente e Stack Tecnológica

### 3.1 Agentes
A arquitetura conta com **1 agente generalista (orquestrador)** e **3 agentes especialistas**, descritos em `knowledge-base/intents.json` e operados em `app.js`:
1. **Agente Generalista · Orquestrador (`geral`):** acolhe o estudante, identifica intenção, classifica sentimento (`Positivo / Cordial`, `Neutro / Informativo` ou `Urgente / Frustrado`), encaminha aos especialistas ou aciona o transbordo humano.
2. **Agente Especialista · Acadêmico (`academico`):** matrícula, rematrícula, trancamento, declarações, histórico escolar e protocolos de secretaria.
3. **Agente Especialista · Financeiro (`financeiro`):** mensalidades, segunda via de boletos, PIX, descontos, bolsas (Prouni/FIES) e negociação.
4. **Agente Especialista · Campus e Vida Acadêmica (`campus`):** calendário acadêmico, provas (A1/A2/A3), segunda chamada, notas, faltas e eventos.

### 3.2 Integração com Supabase, Web Chat e Webhook Opcional
- **Supabase (`topics` e `chat_logs` + Realtime):** a base de tópicos é carregada e gerenciada diretamente na tabela `topics` (incluindo criação, edição, envio para lixeira, restauração e exclusão), e as interações são gravadas na tabela `chat_logs` com assunto, agente, sentimento, confiança e indicador de fallback, com atualização em tempo real via Supabase Realtime e cache/fallback local quando necessário.
- **Conector via webhook (`AI_WEBHOOK_URL`):** o front-end também suporta envio `POST` em JSON para um webhook externo (como n8n + LLM), mantendo o motor local como fallback automático.

---

## 4. Base de Conhecimento e Governança
- **Simulação vs. validação oficial:** os tópicos possuem `validation_status` (`simulado`, `oficial_validado` ou `pendente_revisao`), `source` e `reviewed_at`. Dados exemplificados são simulações didáticas até validação oficial dos setores da UNP.
- **Segurança e privacidade:** o chat orienta a não enviar senhas, códigos de autenticação ou dados bancários e encaminha demandas individuais para atendimento humano.

---

## 5. Testes Realizados
Na **Área de testes**, é possível testar perguntas avulsas e rodar a bateria de **8 casos (`CT-01` a `CT-08`)** cobrindo calendário/provas, segunda chamada, dúvida neutra sem falso urgente, boletos, urgência financeira, declaração, transbordo humano e fora de escopo (fallback).

---

## 6. Limitações e Próximos Passos
### Limitações atuais
- O motor local usa normalização, *stemming* em português, palavras-chave e pontuação de gatilhos; para linguagem aberta mais complexa, o ideal é acoplar um LLM com recuperação semântica (RAG).
- Parte das respostas e regras de exemplo ainda aguarda validação oficial de documentos e setores da UNP.

### Próximos passos
1. **Validar conteúdos oficiais com a UNP:** atualizar prazos, regras e canais institucionais na tabela `topics` do Supabase.
2. **Conectar LLM/automação via `AI_WEBHOOK_URL`:** integrar um fluxo externo (ex.: n8n + modelo de linguagem) usando os *system prompts* de `intents.json`.
3. **Expandir canais:** avaliar integração via WhatsApp (ex.: WAHA) para o público interessado sem perder o acesso web.
