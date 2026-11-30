# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão para apoiar estudantes da UNP — campus Salgado Filho com orientações acadêmicas, financeiras e de vida universitária.

## Estrutura do projeto
- index.html — estrutura da interface.
- styles.css — identidade visual, temas e responsividade.
- app.js — navegação, chat demonstrativo, busca e área de testes.
- knowledge-base/base-conhecimento.md — documentação editorial unificada.
- knowledge-base/conteudos.json — catálogo estruturado consumido pelo site.
- knowledge-base/intents.json — intenções, agentes, fontes necessárias e regras.

## Pesquisa de campo
A pesquisa contém 42 respostas. Calendário/provas/disciplinas: 15; financeiro/mensalidades: 15; matrícula/documentação: 7; outros: 5. Interesse no WhatsApp: 24 sim (57,1%) e 18 não (42,9%). Preferência de resposta agrupada: 17 detalhadas, 14 rápidas/diretas, 3 mistas/dependentes e 8 sem preferência clara ou não classificáveis.

Somente resultados agregados estão no repositório. Não publicar a planilha original nem respostas individuais.

## Base unificada
As duas pastas anteriores foram consolidadas em knowledge-base. A pesquisa orienta prioridades, não é fonte de regras institucionais. Datas, documentos, valores, procedimentos e canais só podem ser confirmados com fonte oficial vigente e revisada.

## Executar localmente
Abra um terminal na pasta do projeto e execute:
python -m http.server 8000
Acesse http://localhost:8000. O JSON é carregado por fetch, portanto use um servidor local em vez de abrir o HTML diretamente como arquivo.

## Limitações atuais
O chat e o roteamento são demonstrativos e baseados em palavras-chave. Não existe integração com modelo de IA, RAG, sistemas institucionais, dados acadêmicos/financeiros, WhatsApp, banco de dados ou atendimento humano. A área administrativa é uma demonstração visual, não autenticação segura.

## Próximas etapas
- [ ] Reunir e validar documentos oficiais da UNP.
- [ ] Implementar backend, modelo de IA e RAG com fontes rastreáveis.
- [ ] Implementar login e autorização reais para área administrativa.
- [ ] Integrar agentes especialistas e testes automatizados.
- [ ] Implementar atendimento humano com canal confirmado.
- [ ] Avaliar integração opcional com WhatsApp e consentimento.
