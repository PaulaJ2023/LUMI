# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão desenvolvido para a disciplina **CyberCode IA (Projeto de Extensão)**, sob orientação do professor **Henrique Eduardo Lima da Costa**, para apoiar estudantes da **UNP — Campus Salgado Filho (Natal/RN · Turno: Manhã)** com orientações acadêmicas, financeiras e de vida universitária via Web Chat.

## Equipe
- **Paula Jordania do Nascimento de Lima** — Ciência da Computação · UNP Campus Salgado Filho · Manhã
- **Maria Eduarda Rodrigues Gonçalves** — ADS · UNP Campus Salgado Filho · Manhã

## Estrutura do projeto
- `index.html` — interface web (início, chat híbrido, assuntos, painel da pesquisa e logs em tempo real, arquitetura de agentes, gestão da base de conhecimento e área de testes).
- `styles.css` — identidade visual, temas claro/escuro e responsividade.
- `app.js` — navegação, detecção de intenção e sentimento, transbordo humano, integração com **Supabase** (`topics`, `chat_logs` e Realtime), gestão da base de conhecimento, bateria de 8 testes automatizados e suporte a webhook (`AI_WEBHOOK_URL`).
- `knowledge-base/base-conhecimento.md` — referência editorial, governança e diretrizes de privacidade.
- `knowledge-base/conteudos.json` — base estruturada de tópicos, exemplos e regras.
- `knowledge-base/intents.json` — agentes especialistas, intenções e *system prompts*.
- `Relatório-Técnico-LUMI.md` — relatório técnico do projeto.
- `apresentacao-roteiro.md` — roteiro da apresentação e demonstração ao vivo (10 a 15 minutos).

## Arquitetura Multiagente
1. **00 · Agente Generalista (Orquestrador):** identifica intenção e sentimento (`Positivo / Cordial`, `Neutro / Informativo` ou `Urgente / Frustrado`), responde saudações/dúvidas gerais, encaminha aos especialistas e gerencia o transbordo humano.
2. **01 · Agente Especialista Acadêmico:** matrícula, rematrícula, trancamento, declarações, histórico escolar e secretaria.
3. **02 · Agente Especialista Financeiro:** mensalidades, 2ª via de boletos, PIX, bolsas (Prouni/FIES), descontos e negociação.
4. **03 · Agente Especialista Campus e Vida Acadêmica:** calendário acadêmico, provas (A1/A2/A3), segunda chamada, notas, faltas e eventos.

## Pesquisa de campo (42 respostas agregadas)
- **Assuntos mais citados:** Calendário, provas e disciplinas (15 · 35,7%), Financeiro e mensalidades (15 · 35,7%), Matrícula e documentação (7 · 16,7%) e Outros (5 · 11,9%).
- **Interesse no WhatsApp:** 24 Sim (57,1%) e 18 Não (42,9%).
- **Estilo de resposta:** 17 explicações detalhadas, 13 respostas rápidas/diretas, 10 mistas/condicionais e 2 sem preferência clara.

## Como executar localmente
Na pasta raiz do projeto, execute:

```bash
python -m http.server 8000
