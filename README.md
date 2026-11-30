# LUMI — Assistente Universitária

**Sua universidade, mais perto.**

A LUMI é um projeto de extensão universitária que propõe uma assistente virtual para apoiar estudantes na busca por informações acadêmicas, financeiras e relacionadas à vida universitária.

> Projeto em desenvolvimento. O protótipo inicial da interface ainda não está conectado a um modelo de IA, a serviços externos ou a uma base institucional oficial.

## Objetivos

- Facilitar o acesso dos estudantes a informações universitárias.
- Organizar dúvidas por áreas de atendimento.
- Projetar uma arquitetura com um agente generalista e agentes especialistas.
- Oferecer respostas claras, contextualizadas e fundamentadas em fontes verificadas.
- Identificar quando é necessário encaminhar o estudante para atendimento humano.

## Agentes previstos

1. **Agente generalista LUMI:** identifica a intenção do estudante e encaminha a solicitação.
2. **Agente acadêmico:** matrícula, documentos, disciplinas e secretaria.
3. **Agente financeiro:** mensalidades, pagamentos e orientações financeiras.
4. **Agente de vida acadêmica:** calendário, avaliações, cursos e rotina universitária.

As responsabilidades serão refinadas a partir da pesquisa de campo e das exigências do projeto.

## Executar localmente

Abra `index.html` no navegador ou execute:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000.

## Pesquisa de campo

A pesquisa com estudantes será utilizada para compreender dificuldades, dúvidas recorrentes e necessidades de atendimento. Os resultados deverão ser exportados e analisados antes de orientar decisões de produto.

**Privacidade:** não incluir respostas identificáveis ou dados pessoais no repositório público. Documentar apenas resultados agregados e anonimizados.

## Princípios de UX

A interface busca aplicar as 10 heurísticas de usabilidade de Jakob Nielsen: visibilidade do estado do sistema; correspondência com o mundo real; controle e liberdade; consistência; prevenção de erros; reconhecimento em vez de memorização; flexibilidade e eficiência; design minimalista; reconhecimento e recuperação de erros; ajuda e documentação.

## Identidade visual

- Lavanda, menta, rosa suave e creme.
- Interface minimalista, acolhedora e responsiva.
- Linguagem em português brasileiro (pt-BR).

## Próximas etapas

- [ ] Analisar as respostas da pesquisa de campo.
- [ ] Definir requisitos funcionais e não funcionais.
- [ ] Consolidar a arquitetura dos agentes.
- [ ] Construir a base de conhecimento com fontes institucionais verificadas.
- [ ] Integrar um provedor de IA com configuração segura por variável de ambiente.
- [ ] Implementar histórico e avaliação das respostas.
- [ ] Implementar painel administrativo e indicadores.
- [ ] Criar testes e documentar resultados.
- [ ] Documentar arquitetura, decisões e instruções de execução.

## Segurança e responsabilidade

- Nunca armazenar chaves de API no código ou no GitHub.
- Não apresentar informações institucionais não verificadas como fatos.
- Proteger os dados dos estudantes e restringir o acesso administrativo.
- Encaminhar casos sem informação suficiente para atendimento humano.

## Licença

A definir pela equipe do projeto.
