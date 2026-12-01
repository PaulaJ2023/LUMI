# Roteiro de Apresentação — Projeto LUMI (10 a 15 minutos)

## 1. Abertura e Problema Real (2 min)
- **Apresentação do grupo e do projeto:** LUMI — Assistente Universitária para a UNP (campus Salgado Filho).
- **O problema:** dúvidas repetitivas sobre provas, boletos e documentos geram filas e demora na secretaria, enquanto informações ficam espalhadas em vários canais.

## 2. Pesquisa de Campo com 42 Estudantes (2 min)
- Mostrar a aba **Painel e pesquisa** no sistema ao vivo.
- Destacar os números:
  - **71,4% das dúvidas** concentram-se em dois blocos: **Calendário/Provas (35,7%)** e **Financeiro/Boletos (35,7%)**, seguidos por **Matrícula/Documentação (16,7%)**.
  - **WhatsApp dividido (57,1% sim vs. 42,9% não):** explica por que construímos um **Web Chat acessível** como base, deixando o WhatsApp como canal opcional futuro.
  - **Confiança e humanização:** os alunos pedem respostas claras, sem invenção de regras, e saída fácil para falar com uma pessoa.

## 3. Arquitetura Multiagente e Governança (3 min)
- Mostrar a aba **Agentes**:
  - **Agente Generalista (Orquestrador):** classifica intenção, analisa sentimento e decide entre especialista ou humano.
  - **3 Especialistas:** Acadêmico, Financeiro e Campus/Vida Acadêmica.
- Mostrar a aba **Base de conhecimento**:
  - Explicar que o conteúdo fica em JSON desacoplado do código, com **status de validação (`Simulado` vs. `Oficial Validado`)**, fonte, edição, lixeira e exportação.

## 4. Demonstração ao Vivo (5 min)
1. **Aba Conversar com a LUMI:**
   - Testar uma pergunta de **Provas A1** (Acionamento do Especialista Campus).
   - Testar uma pergunta de **Boleto vencido** (Acionamento do Especialista Financeiro).
   - Clicar em **"Falar com pessoa"** (ou digitar *"quero falar com um atendente"*) para mostrar o **transbordo humano** na mesma conversa e o retorno para a LUMI.
2. **Aba Área de testes:**
   - Digitar uma pergunta com urgência (*"Estou desesperado, meu boleto venceu!"*) e mostrar o diagnóstico de **Agente + Confiança + Sentimento**.
   - Clicar em **"Rodar bateria completa (8 casos)"** para provar o funcionamento dos fallbacks e dos 8 cenários validados.
3. **Voltar ao Painel e pesquisa:**
   - Mostrar que todas as interações feitas ao vivo acabaram de alimentar a **tabela de logs e os gráficos de assunto/sentimento** em tempo real.

## 5. Limitações, Próximos Passos e Encerramento (2 min)
- Explicar que o protótipo já possui o conector `AI_WEBHOOK_URL` e os *system prompts* prontos em `intents.json` para conectar **n8n + LLM + Supabase + WAHA** em produção, após a validação oficial dos documentos da UNP.
- Abrir para perguntas da banca/professor.
