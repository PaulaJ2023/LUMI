# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão em IA Conversacional para apoiar estudantes da **UNP — campus Salgado Filho (Natal/RN)** com orientações acadêmicas, financeiras e de vida universitária via Web Chat com arquitetura multiagente.

## Estrutura do projeto
- `index.html` — interface web, chat com transbordo humano, painel da pesquisa, gestão da base e área de testes.
- `styles.css` — identidade visual, temas claro/escuro, acessibilidade e responsividade.
- `app.js` — navegação, motor de respostas, detecção de sentimento, telemetria local, CRUD da base e integração opcional via webhook (`AI_WEBHOOK_URL`).
- `knowledge-base/base-conhecimento.md` — documentação editorial e regras de governança.
- `knowledge-base/conteudos.json` — base de conhecimento estruturada (fonte de dados consumida pela aplicação).
- `knowledge-base/intents.json` — mapa de intenções, agentes especialistas e system prompts.
- `relatorio-tecnico.md` — relatório técnico consolidado para a entrega final.
- `apresentacao-roteiro.md` — roteiro da apresentação e demonstração ao vivo.

## Arquitetura Multiagente
1. **00 · Agente Generalista (Orquestrador):** identifica a intenção do estudante, classifica o sentimento da mensagem, responde saudações/dúvidas gerais e encaminha para os especialistas ou para o atendimento humano.
2. **01 · Agente Especialista Acadêmico:** matrícula, rematrícula, trancamento, declarações, histórico escolar e secretaria.
3. **02 · Agente Especialista Financeiro:** mensalidades, segunda via de boletos, PIX, bolsas, descontos e negociação.
4. **03 · Agente Especialista Campus e Vida Acadêmica:** calendário acadêmico, datas de provas (A1/A2/A3), segunda chamada, notas, faltas e eventos.

## Pesquisa de campo (42 respostas agregadas)
Por privacidade, apenas indicadores agregados são publicados (nenhum dado pessoal identificável é exposto):
- **Assuntos mais citados:** Calendário/provas/disciplinas (15 · 35,7%), Financeiro/mensalidades (15 · 35,7%), Matrícula/documentação (7 · 16,7%) e Outros (5 · 11,9%).
- **Interesse no WhatsApp:** 24 sim (57,1%) e 18 não (42,9%) — fundamentando o Web Chat como interface acessível principal e o WhatsApp como canal opcional.
- **Preferência de resposta:** 17 explicações detalhadas, 14 respostas rápidas/diretas, 3 mistas/dependentes e 8 sem preferência clara.

## Como executar localmente
Abra um terminal na pasta do projeto e execute:
```bash
python -m http.server 8000
