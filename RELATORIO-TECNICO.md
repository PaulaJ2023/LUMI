# Relatório Técnico — LUMI (Assistente Universitária)

**Projeto:** LUMI — Sua universidade, mais perto  
**Contexto:** Atividade Final do Projeto de Extensão em IA Conversacional · UNP — Campus Salgado Filho (Natal/RN)  
**Data:** Dezembro de 2026  

---

## 1. Visão Geral e Contextualização
A **LUMI** é um protótipo de assistente conversacional universitária desenvolvido para orientar estudantes da **UNP (campus Salgado Filho)** sobre dúvidas frequentes de rotina acadêmica, financeira e de vida no campus.

A proposta da atividade final envolve pesquisa de campo com alunos reais, arquitetura multiagente (1 agente generalista + pelo menos 3 agentes especialistas), base de conhecimento estruturada, registro de interações/sentimento/assunto, relatório técnico e apresentação de 10 a 15 minutos. Neste projeto, adaptamos o cenário de Central de Atendimento ao Aluno para o contexto real da UNP, priorizando clareza, responsabilidade com as informações e saída fácil para atendimento humano.

---

## 2. Pesquisa de Campo (42 Respostas)
A pesquisa foi respondida por **42 estudantes** de **19 cursos diferentes** — com maior participação de **Ciência da Computação** (6 respostas), **Direito** (5), **Análise e Desenvolvimento de Sistemas** (4) e **Medicina Veterinária** (4), além de cursos como Psicologia, Publicidade e Propaganda, Enfermagem, Farmácia, Pedagogia e Cinema e Audiovisual — distribuídos entre o **1º e o 10º período**.

Por questões de privacidade e governança, nenhuma resposta individual identificável, nome, contato ou linha bruta da planilha é exposta no repositório.

### 2.1 Assuntos que geram mais dúvidas
- **Calendário, provas e disciplinas:** 15 respostas (**35,7%**)
- **Financeiro e mensalidades:** 15 respostas (**35,7%**)
- **Matrícula e documentação:** 7 respostas (**16,7%**)
- **Outros:** 5 respostas (**11,9%**)

### 2.2 Interesse em atendimento via WhatsApp
- **Sim:** 24 estudantes (**57,1%**)
- **Não:** 18 estudantes (**42,9%**)

Esse resultado mostra que, embora a maioria tenha interesse no WhatsApp, quase metade dos respondentes não deseja depender desse canal. Isso fundamentou a escolha de construir um **Web Chat acessível no navegador**, mantendo o WhatsApp como expansão opcional futura.

### 2.3 Preferência de estilo de resposta, confiança e atendimento humano
- **Estilo de resposta:** 17 estudantes preferem explicações mais detalhadas, 13 preferem respostas rápidas e diretas, 10 indicaram preferência mista ou dependente da situação/necessidade e 2 não apontaram preferência clara.
- **Confiança e dificuldades:** os alunos destacaram como principais barreiras a demora no atendimento, respostas inconsistentes ou contraditórias, dificuldade de achar informações no portal/aplicativo e falta de clareza sobre datas, prazos e canais corretos. Para confiar em uma assistente virtual, valorizam respostas verdadeiras, coerentes, respaldadas pela instituição e com transparência sobre o que ela sabe ou não resolver.
- **Atendimento humano:** a maioria dos estudantes apontou situações em que prefere falar com uma pessoa — especialmente em questões financeiras, matrícula/rematrícula/contratos, casos complexos ou quando o assistente automático não resolve o problema.

---

## 3. Arquitetura Multiagente e Decisões Técnicas

### 3.1 Arquitetura de Agentes
O sistema foi modelado com **1 agente generalista (orquestrador)** e **3 agentes especialistas**, documentados em `knowledge-base/intents.json` e espelhados na interface e no motor de respostas (`app.js`):
1. **Agente Generalista · Orquestrador (`geral`):** acolhe o estudante, identifica a intenção, classifica o sentimento (`Positivo / Cordial`, `Neutro / Informativo` ou `Urgente / Frustrado`), encaminha para o especialista adequado e conduz o transbordo para atendimento humano.
2. **Agente Especialista · Acadêmico (`academico`):** focado em matrícula, rematrícula, trancamento, declarações, histórico escolar e protocolos de secretaria.
3. **Agente Especialista · Financeiro (`financeiro`):** focado em mensalidades, segunda via de boletos, PIX, bolsas (Prouni/FIES), descontos e negociação.
4. **Agente Especialista · Campus e Vida Acadêmica (`campus`):** focado em calendário acadêmico, datas de avaliações (A1/A2/A3), segunda chamada, notas, faltas e eventos.

### 3.2 Escolha da Integração via Webhook em vez de Banco de Dados Próprio
A proposta da disciplina sugere ferramentas como LLM (ex.: Grok), banco de dados (ex.: Supabase), automação (ex.: n8n), Docker e canal via WhatsApp (ex.: WAHA), permitindo substituições justificadas.

Nesta etapa, **não implementamos um banco de dados próprio** (como Supabase/PostgreSQL) porque a dupla ainda não domina a configuração, modelagem e administração de banco de dados em produção. Em vez disso, adotamos:
- **Integração via webhook (`AI_WEBHOOK_URL` em `app.js`):** o front-end envia a mensagem do usuário junto com `category_hint` e `sentiment_hint` em formato JSON (`POST`) para um endpoint externo configurável (como um webhook do `n8n` ou backend de IA), mantendo o motor local como fallback automático quando nenhuma URL está configurada ou quando há falha de rede.
- **Arquivos JSON versionados (`conteudos.json` e `intents.json`) + `localStorage`:** a base de conhecimento é carregada a partir de `knowledge-base/conteudos.json`, permite criar, editar, enviar para a lixeira, restaurar e exportar JSON pela interface (`Base de conhecimento`), e salva o histórico local de interações para visualização no `Painel e pesquisa` (com exportação em JSON).

Essa decisão manteve o projeto funcional, testável do início ao fim, transparente quanto às suas limitações e pronto para receber um webhook externo sem reescrever a interface.

---

## 4. Base de Conhecimento e Governança
- **Separação entre simulação e informação oficial:** os itens de `knowledge-base/conteudos.json` possuem campos como `validation_status` (`simulado`, `oficial_validado` ou `pendente_revisao`), `source` e `reviewed_at`. As datas, prazos e regras exemplificadas são demonstrativos e não substituem comunicados oficiais da UNP.
- **Segurança do estudante:** o sistema orienta explicitamente a não enviar senhas, códigos de autenticação ou dados bancários no chat e encaminha casos individuais ou sensíveis para atendimento humano.

---

## 5. Testes Realizados
O projeto conta com a aba **Área de testes**, que permite testar perguntas avulsas, inspecionar agente, confiança, sentimento e resposta gerada, além de executar uma **bateria automatizada de 8 casos de teste (`CT-01` a `CT-08`)**:

| Caso | Cenário testado | Categoria esperada | Sentimento esperado |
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
- O motor local funciona por normalização de texto, *stemming* em português, palavras-chave e pontuação de gatilhos, não substituindo um modelo de linguagem (LLM) com recuperação semântica (RAG) para perguntas muito abertas ou fora dos padrões mapeados.
- Os dados de interação no painel ficam armazenados localmente no navegador (`localStorage`), sem persistência centralizada em banco de dados em nuvem.
- As respostas demonstrativas de prazos, fluxos e valores são simulações e exigem validação institucional antes de qualquer uso oficial.

### Próximos passos
1. **Conectar o webhook (`AI_WEBHOOK_URL`):** integrar o chat a um fluxo externo (ex.: `n8n` + LLM) utilizando os *system prompts* já definidos em `knowledge-base/intents.json`.
2. **Aprender e integrar banco de dados:** estruturar um banco (como Supabase) para armazenar base oficial versionada, histórico de conversas multiusuário e métricas contínuas.
3. **Validar conteúdos oficiais:** substituir os conteúdos simulados por regras, calendários e orientações oficiais conferidas com a UNP.
4. **Avaliar canal WhatsApp opcional:** integrar via gateway (como WAHA) para os estudantes que preferem atendimento por WhatsApp.
