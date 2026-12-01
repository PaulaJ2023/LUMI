# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão desenvolvido para a disciplina **CyberCode IA (Projeto de Extensão)**, sob orientação do professor **Henrique Eduardo Lima da Costa**, para apoiar estudantes da **UNP — Campus Salgado Filho (Natal/RN · Turno: Manhã)** com orientações acadêmicas, financeiras e de vida universitária via Web Chat.

## Equipe e Repositório
- **Paula Jordania do Nascimento de Lima** — Curso: Ciência da Computação — UNP Campus Salgado Filho — Turno: Manhã
- **Maria Eduarda Rodrigues Gonçalves** — Curso: ADS — UNP Campus Salgado Filho — Turno: Manhã
- **Repositório:** [https://github.com/PaulaJ2023/LUMI.git](https://github.com/PaulaJ2023/LUMI.git)

## Estrutura do projeto
- `index.html` — interface web (início, chat híbrido, assuntos, painel da pesquisa e logs em tempo real, arquitetura de agentes, gestão da base de conhecimento e área de testes).
- `styles.css` — identidade visual, temas claro/escuro, responsividade e acessibilidade.
- `app.js` — navegação, detecção de intenção e sentimento, transbordo humano, telemetria em `localStorage`, gestão da base de conhecimento, bateria de 8 testes automatizados e integração via webhook (`AI_WEBHOOK_URL`).
- `knowledge-base/base-conhecimento.md` — documentação editorial, governança das fontes e diretrizes de privacidade.
- `knowledge-base/conteudos.json` — base de conhecimento estruturada com metadados de validação, fonte e data de revisão.
- `knowledge-base/intents.json` — mapa de intenções, agentes especialistas, regras globais e *system prompts*.
- `RELATORIO-TECNICO.md` — relatório técnico completo da atividade final.
- `APRESENTACAO.md` — roteiro para apresentação e demonstração ao vivo (10 a 15 minutos).

## Arquitetura Multiagente e Decisão Técnica
1. **00 · Agente Generalista (Orquestrador):** identifica a intenção do estudante, detecta o sentimento (`Positivo / Cordial`, `Neutro / Informativo` ou `Urgente / Frustrado`), responde saudações/dúvidas gerais, encaminha para os especialistas ou gerencia o transbordo para atendimento humano.
2. **01 · Agente Especialista Acadêmico:** matrícula, rematrícula, trancamento, declarações, histórico escolar e protocolos de secretaria.
3. **02 · Agente Especialista Financeiro:** mensalidades, segunda via de boletos, PIX, bolsas (Prouni/FIES), descontos e negociação.
4. **03 · Agente Especialista Campus e Vida Acadêmica:** calendário acadêmico, datas de provas (A1/A2/A3), segunda chamada, notas, faltas e eventos.

> **Integração via webhook:** em vez de implementar um banco de dados próprio (ainda não dominado pela dupla), o projeto adota integração via webhook (`AI_WEBHOOK_URL` com envio `POST` em JSON) com fallback local, arquivos JSON estruturados e `localStorage` para edição da base e registro de logs.

## Pesquisa de campo (42 respostas agregadas)
Dados agregados de **42 estudantes** de **19 cursos** (entre o 1º e o 10º período), sem exposição de informações pessoais identificáveis:
- **Assuntos mais citados:** Calendário, provas e disciplinas (15 · 35,7%), Financeiro e mensalidades (15 · 35,7%), Matrícula e documentação (7 · 16,7%) e Outros (5 · 11,9%).
- **Interesse no WhatsApp:** 24 sim (57,1%) e 18 não (42,9%) — justificando a priorização de um Web Chat acessível com expansão opcional futura para WhatsApp.
- **Estilo de resposta:** 17 explicações detalhadas, 13 respostas rápidas/diretas, 10 mistas/dependentes da situação e 2 sem preferência clara.

## Como executar localmente
Abra um terminal na pasta raiz do projeto e execute:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.
