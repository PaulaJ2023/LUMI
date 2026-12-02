# Como Será a Nossa Apresentação — Projeto LUMI

**Duração prevista:** 10 a 15 minutos (com demonstração ao vivo)  
**Dupla:** Paula Jordania do Nascimento de Lima e Maria Eduarda Rodrigues Gonçalves  
**Disciplina:** CyberCode IA (Projeto de Extensão) · Prof. Henrique Eduardo Lima da Costa · UNP — Campus Salgado Filho (Natal/RN)

---

## Como Dividir a Fala Entre a Dupla
- **Pessoa 1 (ex.: Paula):** contextualização do problema e da pesquisa com 42 alunos, arquitetura multiagente e encerramento com próximos passos.
- **Pessoa 2 (ex.: Maria Eduarda):** base de conhecimento, integração com Supabase, demonstração ao vivo no sistema e bateria de testes.

---

## Estrutura e Tempo Sugerido (12 a 14 Minutos)

### 1. Abertura e Contexto (2 min)
- Apresentar a **LUMI** (*"Sua universidade, mais perto"*), desenvolvida para o campus Salgado Filho da UNP.
- Explicar o problema real: dúvidas repetitivas de alunos sobre calendário, provas, boletos e documentos, somadas à dificuldade de achar respostas rápidas e confiáveis.

### 2. Pesquisa de Campo com 42 Alunos (2 min)
- Abrir a aba **Painel e pesquisa** na tela.
- Destacar os números principais:
  - **42 respostas** de **20 cursos**, sem expor dados pessoais.
  - **35,7% Calendário, provas e disciplinas** (15) e **35,7% Financeiro e mensalidades** (15) somam **71,4%** das dúvidas, seguidos por **Matrícula e documentação** (16,7% · 7) e **Outros** (11,9% · 5).
  - **WhatsApp:** **57,1% Sim** (24) vs. **42,9% Não** (18) — justificativa para começar pelo **Web Chat** acessível e deixar o WhatsApp como canal opcional futuro.

### 3. Arquitetura Multiagente e Base no Supabase (2,5 min)
- Mostrar a aba **Agentes**: **00 · Generalista (Orquestrador)** (intenção, sentimento, roteamento e transbordo humano) + **01 · Acadêmico**, **02 · Financeiro** e **03 · Campus e Vida Acadêmica**.
- Mostrar a aba **Base de conhecimento**: explicação de como os tópicos ficam na tabela `topics` do **Supabase** (com status `Simulado` / `Oficial Validado`, fonte, criação, edição, lixeira, restauração e exportação em JSON).

### 4. Demonstração ao Vivo (5 min)
1. **Chat da LUMI:**
   - Perguntar sobre **provas da A1** (mostra roteamento para o especialista de Campus).
   - Perguntar sobre **boleto vencido** (mostra roteamento para o especialista Financeiro).
   - Clicar em **"Falar com pessoa"** (ou pedir atendente humano) para mostrar o transbordo na mesma conversa e o retorno para a LUMI.
2. **Área de testes:**
   - Testar uma pergunta urgente (ex.: *"Estou desesperado, meu boleto venceu!"*) para mostrar a leitura de **Agente + Confiança + Sentimento**.
   - Rodar a **bateria completa (8 casos)** para mostrar o comportamento em cenários variados e *fallbacks*.
3. **Retorno ao Painel e pesquisa:**
   - Mostrar os registros recentes na tabela `chat_logs` e a atualização dos contadores e distribuições.

### 5. Limitações, Próximos Passos e Perguntas (2 min)
- Apontar com honestidade que o motor local de regras/palavras-chave e as respostas simuladas ainda não substituem uma LLM com RAG nem a validação oficial dos setores da UNP, e que a integração com Supabase já está ativa com caminho aberto para webhook (`AI_WEBHOOK_URL`) e expansão futura.
- Encerrar e abrir para perguntas da banca/professor.

---

## Dicas Práticas Para o Dia
- Deixe a aba do navegador aberta no projeto antes de começar e faça um teste rápido no chat antes da aula para garantir que a conexão com o Supabase esteja ativa.
- Tenha o PDF do relatório técnico aberto ou acessível caso precisem consultar algum dado durante as perguntas.
- Reforce sempre a transparência: o que está simulado aparece marcado como tal, e dados sensíveis (senhas, códigos, dados bancários) nunca são pedidos no chat.