# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

A LUMI é um projeto de extensão universitária que propõe uma assistente virtual para apoiar estudantes da UNP – Salgado Filho na busca por orientações acadêmicas, financeiras e relacionadas à vida universitária.

> **Status:** protótipo acadêmico de interface. O site possui navegação e interações locais demonstrativas, mas ainda não está conectado a um modelo de IA, sistemas institucionais, WhatsApp, banco de dados ou canais reais de atendimento.

## O que existe no protótipo

### Área do Aluno
- Chat demonstrativo com identificação do assunto e roteamento para uma área especialista.
- Atalhos para calendário e provas, financeiro, matrícula e atendimento humano.
- Histórico de conversas salvo apenas no navegador local.
- Página de ajuda com limites e situações que exigem atendimento humano.
- Avaliação demonstrativa da experiência.

### Painel Administrativo
- Visão geral com resultados agregados da pesquisa.
- Área de agentes e descrição das responsabilidades.
- Área de testes com perguntas de exemplo e conferência do roteamento.
- Lista local das conversas realizadas no navegador.
- Estrutura da base de conhecimento e status de validação das fontes.
- Resumo qualitativo da pesquisa de campo.

**Atenção:** a alternância para o Painel Administrativo é apenas uma demonstração visual. Não é autenticação nem controle de acesso seguro. Antes de uso real, implementar login, autorização no servidor e proteção dos dados.

## Pesquisa de campo

A planilha recebida contém **42 respostas**. Na pergunta sobre o assunto que costuma gerar mais dúvidas, os resultados foram:

| Assunto | Respostas |
|---|---:|
| Calendário, provas e disciplinas | 15 |
| Financeiro e mensalidades | 15 |
| Matrícula e documentação | 7 |
| Outros | 5 |

Sobre o interesse em usar chatbot pelo WhatsApp:
- **Sim:** 24 respostas (57,1%).
- **Não:** 18 respostas (42,9%).

Os resultados sugerem priorizar calendário/avaliações e financeiro, sem deixar de oferecer atendimento humano e uma experiência pelo site. As respostas abertas também apontam para rapidez, clareza, consistência, informações verdadeiras e explicações adaptáveis.

**Privacidade:** o repositório contém apenas resultados agregados. Não publicar a planilha original, nomes, contatos ou respostas individuais de estudantes.

## Arquitetura de agentes planejada

1. **Agente generalista LUMI:** identifica a intenção, mantém o contexto e direciona a pergunta.
2. **Agente acadêmico:** matrícula, documentos, disciplinas e secretaria.
3. **Agente financeiro:** mensalidades, pagamentos e orientações financeiras.
4. **Agente de vida acadêmica:** calendário, avaliações, cursos, eventos e rotina universitária.

O roteamento exibido no protótipo é baseado em palavras-chave e serve apenas para demonstrar a experiência. Não representa agentes de IA autônomos em execução.

## Base de conhecimento

A base deverá ser composta por conteúdos institucionais verificáveis e revisados pela equipe. Cada item deverá registrar:
- categoria e pergunta respondida;
- resposta aprovada;
- fonte institucional e endereço;
- data da última verificação;
- responsável pela revisão;
- prazo de revisão ou validade, quando aplicável.

Categorias iniciais: acadêmica, financeira, vida acadêmica e atendimento humano. Não inventar prazos, valores, documentos, regras ou canais oficiais. A pesquisa de campo informa as necessidades dos alunos, mas não é fonte para regras institucionais.

## Executar localmente

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra `index.html` no navegador; ou execute:

```bash
python -m http.server 8000
```

4. Acesse `http://localhost:8000`.

O protótipo utiliza HTML, CSS e JavaScript puro. O histórico demonstrativo é guardado em `localStorage` do navegador.

## Próximas etapas

- [ ] Validar a base de conhecimento com fontes oficiais da instituição.
- [ ] Implementar backend e integração real com modelo de IA.
- [ ] Implementar autenticação e autorização do Painel Administrativo.
- [ ] Implementar agentes especialistas e regras de encaminhamento.
- [ ] Criar integração segura para histórico, métricas e avaliação de respostas.
- [ ] Definir e validar o fluxo de atendimento humano e seus canais oficiais.
- [ ] Desenvolver testes com perguntas reais, critérios de qualidade e registro de resultados.
- [ ] Avaliar viabilidade e consentimento para integração com WhatsApp.
- [ ] Documentar arquitetura, requisitos, limitações e instruções de execução.

## Princípios de UX

A interface busca aplicar as 10 heurísticas de usabilidade de Jakob Nielsen: visibilidade do estado do sistema; correspondência com o mundo real; controle e liberdade; consistência; prevenção de erros; reconhecimento em vez de memorização; flexibilidade e eficiência; design minimalista; reconhecimento e recuperação de erros; ajuda e documentação.

## Identidade visual e temas

- Símbolo da marca: folha botânica em traço fino, representando acolhimento, crescimento e cuidado.
- Interface sem emojis: a identidade usa formas, ícones tipográficos discretos, espaços e cores suaves.
- Dois temas selecionáveis: **claro** e **escuro**.
- A escolha do tema fica salva no navegador para as próximas visitas.
- Na primeira visita, o protótipo considera a preferência de aparência do dispositivo, quando disponível.
- Lavanda, menta, rosa suave e creme no tema claro; tons escuros com contraste confortável no tema escuro.
- Interface minimalista, acolhedora e responsiva, com detalhes gráficos delicados e sem emojis.
- Linguagem em português brasileiro (pt-BR).

### Acessibilidade e heurísticas de Nielsen

A alternância de tema é feita por botões com nomes explícitos e estado acessível (`aria-pressed`), sem depender apenas de cor ou ícone. A marca usa um símbolo de folha vetorial, aplicado de forma consistente na navegação e no atendimento. A avaliação demonstrativa usa botões na própria página, sem abrir caixas de diálogo do navegador. O foco do teclado permanece visível, os controles são nativos e utilizáveis por teclado, e a preferência é persistida para dar previsibilidade. O tema escuro mantém hierarquia visual, legibilidade e estados de navegação reconhecíveis. A interface também respeita a preferência do sistema por movimento reduzido.

Essas decisões apoiam principalmente visibilidade do estado do sistema, consistência e padrões, reconhecimento em vez de memorização, flexibilidade e eficiência, prevenção de erros e design minimalista.

## Segurança e responsabilidade

- Nunca armazenar chaves de API no código ou no GitHub.
- Não apresentar informações institucionais não verificadas como fatos.
- Não colocar dados pessoais ou respostas individuais da pesquisa em repositórios públicos.
- Proteger dados dos estudantes e restringir o acesso administrativo no backend.
- Encaminhar casos sem informação suficiente para atendimento humano.

## Licença

A definir pela equipe do projeto.

### Arquivos da base de conhecimento

A estrutura inicial foi adicionada ao repositório:
- `knowledge-base/base-conhecimento.md`: evidências da pesquisa, regras de resposta, agentes, fluxo de atendimento, modelos de resposta e pendências para validação institucional.
- `knowledge-base/intents.json`: catálogo estruturado com 8 intenções iniciais, agentes responsáveis, exemplos de perguntas, fontes necessárias e limites de resposta.

**Status da base:** a pesquisa dos estudantes está incorporada de forma agregada. O conteúdo institucional oficial (calendários, procedimentos, regras, valores e canais) ainda precisa ser coletado e validado antes de a LUMI responder esses pontos como fatos.
