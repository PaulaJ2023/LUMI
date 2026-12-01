# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão para apoiar estudantes da UNP — campus Salgado Filho com orientações acadêmicas, financeiras e de vida universitária via Web Chat.

## Estrutura do projeto
- `index.html` — estrutura da interface web, chat, painel da pesquisa e área de testes.
- `styles.css` — identidade visual, temas claro/escuro e responsividade.
- `app.js` — navegação, motor de respostas, detecção de sentimento, transbordo humano e integração opcional com webhook de IA.
- `knowledge-base/base-conhecimento.md` — documentação editorial e regras de governança.
- `knowledge-base/conteudos.json` — base de conhecimento estruturada (única fonte de dados consumida pela aplicação).
- `knowledge-base/intents.json` — mapa de intenções, agentes especialistas e system prompts.

## Arquitetura Multiagente
1. **00 · Agente Generalista (Orquestrador):** identifica a intenção do estudante, detecta o sentimento da mensagem, responde dúvidas gerais e encaminha para os especialistas ou para o atendimento humano.
2. **01 · Agente Especialista Acadêmico:** matrícula, rematrícula, trancamento, declarações e histórico escolar.
3. **02 · Agente Especialista Financeiro:** mensalidades, segunda via de boletos, PIX, bolsas, descontos e negociação.
4. **03 · Agente Especialista Campus e Vida Acadêmica:** calendário acadêmico, datas de provas (A1/A2/A3), segunda chamada, notas e faltas.

## Pesquisa de campo
A pesquisa conta com 42 respostas agregadas (sem exposição de dados pessoais):
- **Assuntos mais citados:** Calendário/provas/disciplinas (15 · 35,7%), Financeiro/mensalidades (15 · 35,7%), Matrícula/documentação (7 · 16,7%) e Outros (5 · 11,9%).
- **Interesse no WhatsApp:** 24 sim (57,1%) e 18 não (42,9%).
- **Preferência de resposta:** 17 detalhadas, 14 rápidas/diretas, 3 mistas/dependentes e 8 sem preferência clara.

## Como executar localmente
Abra um terminal na pasta do projeto e execute:
```bash
python -m http.server 8000
