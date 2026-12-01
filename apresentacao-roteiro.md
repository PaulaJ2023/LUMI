# Roteiro de Apresentação — Projeto LUMI (10 a 15 minutos)

## 1. Abertura e Contexto (2 min)
- Apresentar a **LUMI** (*"Sua universidade, mais perto"*), assistente universitária desenvolvida para apoiar estudantes da **UNP — campus Salgado Filho**.
- Explicar o problema: excesso de dúvidas repetitivas sobre provas, boletos e documentos, gerando demora no atendimento e dificuldade para encontrar informações confiáveis.

## 2. Pesquisa de Campo com 42 Alunos (2 min)
- Mostrar a aba **Painel e pesquisa** na aplicação:
  - **42 participantes** (acima do mínimo de 30 da atividade), preservando 100% do anonimato.
  - **Principais demandas:** Calendário/provas (35,7%) e Financeiro/mensalidades (35,7%) empatados no topo, seguidos de Matrícula/documentação (16,7%).
  - **Insight estratégico:** 57,1% querem atendimento via WhatsApp e 42,9% não querem — por isso criamos um **Web Chat** completo como base e deixamos o WhatsApp como extensão opcional.

## 3. Arquitetura Multiagente e Governança (3 min)
- Mostrar a aba **Agentes**:
  - **00 · Generalista (Orquestrador):** classifica intenção e sentimento, responde dúvidas gerais e aciona o transbordo humano.
  - **01 · Acadêmico**, **02 · Financeiro** e **03 · Campus e Vida Acadêmica**.
- Destacar a **governança responsável**: o sistema nunca inventa regras/valores, não pede senhas ou dados bancários e deixa claro o que é simulação demonstrativa versus dado oficial.

## 4. Demonstração ao Vivo (5 min)
1. **Tela Inicial:** mostrar o layout, tema claro/escuro e atalhos rápidos.
2. **Chat com a LUMI:**
   - Perguntar sobre **provas A1** (aciona *Especialista Campus*).
   - Perguntar sobre **boleto vencido** (aciona *Especialista Financeiro*).
   - Perguntar sobre **declaração de estágio** (aciona *Especialista Acadêmico*).
   - Clicar em **"Falar com pessoa"** para demonstrar o atendimento humano híbrido na mesma conversa e depois voltar para a LUMI.
3. **Base de conhecimento:** mostrar a busca, filtro por categoria, criação/edição de tópico sem mexer no código e exportação do `conteudos.json`.
4. **Área de testes:** rodar uma pergunta urgente/frustrada e uma fora de escopo para mostrar a detecção de sentimento, confiança, fallback e o registro no histórico local.

## 5. Limitações e Próximos Passos (2 min)
- Explicar de forma transparente que o protótipo roda localmente com base simulada e já possui estrutura pronta (`AI_WEBHOOK_URL` e `intents.json`) para conectar a **n8n + LLM + Supabase + WhatsApp** após validação oficial dos documentos da universidade.
