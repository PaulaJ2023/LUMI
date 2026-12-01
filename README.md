# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão de IA Conversacional desenvolvido para apoiar estudantes da **UNP — campus Salgado Filho (Natal/RN)** com orientações acadêmicas, financeiras e de vida universitária via Web Chat.

## Estrutura do repositório
- `index.html` — interface web completa (chat híbrido, painel da pesquisa + logs em tempo real, gestão de base de conhecimento e área de testes).
- `styles.css` — identidade visual, temas claro/escuro, tabelas responsivas e acessibilidade.
- `app.js` — orquestração de agentes, detecção de intenção e sentimento, telemetria de conversas em `localStorage`, CRUD da base de conhecimento, bateria automatizada de 8 casos de teste e integração opcional via `AI_WEBHOOK_URL`.
- `knowledge-base/base-conhecimento.md` — documentação editorial, governança de fontes e regras de privacidade.
- `knowledge-base/conteudos.json` — base de conhecimento estruturada consumida pela aplicação (com status de validação, fonte e data de revisão).
- `knowledge-base/intents.json` — definição dos 4 agentes, escopos e *system prompts*.
- `RELATORIO-TECNICO.md` — relatório técnico completo da atividade final (arquitetura, decisões técnicas, pesquisa, testes, limitações e próximos passos).
- `APRESENTACAO.md` — roteiro estruturado para apresentação e demonstração ao vivo (10 a 15 minutos).

## Arquitetura Multiagente
1. **00 · Agente Generalista (Orquestrador):** identifica a intenção, detecta o sentimento da mensagem, responde dúvidas gerais e gerencia o transbordo para atendimento humano.
2. **01 · Agente Especialista Acadêmico:** matrícula, rematrícula, trancamento, declarações e histórico escolar.
3. **02 · Agente Especialista Financeiro:** mensalidades, segunda via de boletos, PIX, bolsas, descontos e negociação.
4. **03 · Agente Especialista Campus e Vida Acadêmica:** calendário acadêmico, provas (A1/A2/A3), segunda chamada, notas e faltas.

## Pesquisa de campo (42 respostas agregadas)
- **Temas com mais dúvidas:** Calendário/provas/disciplinas (15 · 35,7%), Financeiro/mensalidades (15 · 35,7%), Matrícula/documentação (7 · 16,7%) e Outros (5 · 11,9%).
- **Interesse no WhatsApp:** 24 sim (57,1%) e 18 não (42,9%) — justificando a priorização de um canal Web acessível sem obrigatoriedade de WhatsApp.
- **Estilo de resposta:** 17 detalhadas, 14 rápidas/diretas, 3 mistas/dependentes e 8 sem preferência clara.

## Como executar localmente
Abra um terminal na pasta raiz do projeto e execute:
```bash
python -m http.server 8000
