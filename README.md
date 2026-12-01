# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

Projeto de extensão para apoiar estudantes da UNP — campus Salgado Filho com orientações acadêmicas, financeiras e de vida universitária.

## Modificações Aplicadas (Atividade Final)
1. **Compreensão de Linguagem Natural e Base Simulada:** Aprimorado o motor de respostas (`app.js`) com pontuação baseada em tokens, sinônimos, suporte a variações de digitação e dezenas de perguntas e respostas simuladas integradas.
2. **Botão Recomeçar Conversa:** Adicionado botão de reset (`↻ Recomeçar`) no cabeçalho do chat para limpar o histórico e reiniciar a sessão instantaneamente.
3. **Atendimento com Atendente Humano na Conversa:** Adicionado botão de transbordo (`👤 Falar com pessoa`) no topo do chat e fluxo interativo onde o estudante interage com uma atendente simulada (Camila Santos, da secretaria) dentro da mesma janela, com opção de retornar para a LUMI.
4. **Área de Testes Consertada:** A aba de testes foi totalmente corrigida com validação de entrada vazia, botões de testes rápidos, inspeção detalhada do agente acionado, confiança, sentimento detectado e checklist interativo.

## Executar localmente
Abra um terminal na pasta do projeto e execute:
`python -m http.server 8000`
Acesse `http://localhost:8000`.
