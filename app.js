{
  "project": "LUMI",
  "locale": "pt-BR",
  "version": "3.0",
  "governance": {
    "survey_responses": 42,
    "survey_file": "Lumi-Pesquisa (respostas).xlsx",
    "official_content_status": "simulated_for_demo",
    "reviewed": "2026-12-01",
    "note": "A pesquisa orienta prioridades; respostas simuladas demonstram o comportamento dos agentes."
  },
  "items": [
    {
      "id": "cal-provas",
      "category": "campus",
      "agent": "campus",
      "title": "Calendário acadêmico e datas de provas",
      "student_guidance": "Consulta de períodos de avaliações (A1, A2 e A3), feriados acadêmicos, início e término do semestre letivo.",
      "status_label": "Especialista Campus · Resposta simulada",
      "example_question": "Quando acontecem as provas da A1 e A2?",
      "keywords": ["calendario", "prova", "provas", "avaliacao", "avaliacoes", "a1", "a2", "a3", "data", "datas", "semestre", "feriado", "cronograma"],
      "required_sources": ["Calendário acadêmico vigente", "Comunicados oficiais de alteração"]
    },
    {
      "id": "segunda-chamada",
      "category": "campus",
      "agent": "campus",
      "title": "Segunda chamada e revisão de notas",
      "student_guidance": "Procedimento simulado para solicitação de prova substitutiva (segunda chamada) por motivo justificado e prazo para revisão de nota.",
      "status_label": "Especialista Campus · Resposta simulada",
      "example_question": "Perdi a prova por atestado médico, como peço segunda chamada?",
      "keywords": ["segunda chamada", "perdi", "faltei", "atestado", "nota", "notas", "revisao", "frequencia", "falta", "faltas", "reprovado", "media"],
      "required_sources": ["Calendário de avaliações", "Regulamento acadêmico vigente"]
    },
    {
      "id": "fin-boletos",
      "category": "financeiro",
      "agent": "financeiro",
      "title": "Mensalidades e segunda via de boletos",
      "student_guidance": "Emissão de segunda via de boleto, pagamento via PIX, datas de vencimento e manutenção do desconto de pontualidade.",
      "status_label": "Especialista Financeiro · Resposta simulada",
      "example_question": "Onde emito a segunda via do meu boleto?",
      "keywords": ["boleto", "boletos", "mensalidade", "mensalidades", "pagar", "pagamento", "vencimento", "venceu", "segunda via", "2 via", "pix", "fatura", "cobranca"],
      "required_sources": ["Instrução institucional de consulta financeira", "Canal financeiro oficial"]
    },
    {
      "id": "fin-bolsas",
      "category": "financeiro",
      "agent": "financeiro",
      "title": "Bolsas, descontos e negociação",
      "student_guidance": "Informações simuladas sobre renovação de bolsa, Prouni, FIES, desconto pontualidade e parcelamento de débitos em aberto.",
      "status_label": "Especialista Financeiro · Resposta simulada",
      "example_question": "Como funciona o desconto de pontualidade ou renegociação?",
      "keywords": ["bolsa", "desconto", "pontualidade", "prouni", "fies", "negociacao", "renegociar", "divida", "debito", "atraso", "juros", "parcelar"],
      "required_sources": ["Política financeira vigente", "Canal humano oficial"]
    },
    {
      "id": "acad-docs",
      "category": "academico",
      "agent": "academico",
      "title": "Declarações, histórico e carteira estudantil",
      "student_guidance": "Solicitação digital de declaração de vínculo/matrícula, histórico escolar parcial e comprovante para meia-entrada ou estágio.",
      "status_label": "Especialista Acadêmico · Resposta simulada",
      "example_question": "Como consigo uma declaração de matrícula para estágio?",
      "keywords": ["declaracao", "historico", "documento", "documentos", "vinculo", "estagio", "comprovante", "carteirinha", "certificado", "atestado de matricula"],
      "required_sources": ["Catálogo oficial de documentos", "Procedimento vigente da secretaria"]
    },
    {
      "id": "acad-matricula",
      "category": "academico",
      "agent": "academico",
      "title": "Matrícula, rematrícula e trancamento",
      "student_guidance": "Prazos e passos simulados para rematrícula semestral, inclusão/exclusão de disciplinas e trancamento de curso.",
      "status_label": "Especialista Acadêmico · Resposta simulada",
      "example_question": "Como faço minha rematrícula ou trancamento de disciplina?",
      "keywords": ["matricula", "rematricula", "trancar", "trancamento", "cancelar", "cancelamento", "disciplina", "disciplinas", "grade", "curso", "transferencia", "secretaria"],
      "required_sources": ["Calendário vigente", "Procedimento oficial", "Canal da secretaria"]
    },
    {
      "id": "geral-atendimento",
      "category": "geral",
      "agent": "generalista",
      "title": "Atendimento geral e transbordo humano",
      "student_guidance": "Acolhimento inicial e encaminhamento direto para um atendente humano dentro do próprio chat quando necessário.",
      "status_label": "Orquestrador · Atendimento híbrido",
      "example_question": "Quero falar com uma pessoa",
      "keywords": ["oi", "ola", "bom dia", "boa tarde", "boa noite", "ajuda", "pessoa", "humano", "atendente", "falar com alguem", "suporte"],
      "required_sources": ["Lista validada de canais de atendimento humano"]
    }
  ],
  "simulated_answers": [
    {
      "item_id": "cal-provas",
      "question": "Quando acontecem as provas da A1 e A2?",
      "triggers": ["prova", "provas", "a1", "a2", "avaliacao", "calendario", "quando", "data"],
      "answer": "[Simulação] Pelo calendário acadêmico demonstrativo deste semestre:\n• Avaliações A1: previstas para a 8ª semana letiva (entre 13 e 18 de abril).\n• Avaliações A2: previstas para a 16ª semana letiva (entre 08 e 13 de junho).\n• Prova Substitutiva (A3): última semana de junho.\n\nVocê pode conferir a sala exata de cada disciplina na aba 'Minhas Avaliações' do Portal do Aluno."
    },
    {
      "item_id": "cal-provas",
      "question": "Quando começam e terminam as aulas do semestre?",
      "triggers": ["semestre", "comeca", "termina", "aula", "aulas", "feriado", "cronograma", "ferias"],
      "answer": "[Simulação] No cronograma acadêmico demonstrativo:\n• Início das aulas: 10 de fevereiro.\n• Recesso acadêmico: 20 a 31 de julho.\n• Término do período letivo: 30 de junho.\n\nFeriados nacionais e locais seguem o calendário oficial publicado na secretaria virtual."
    },
    {
      "item_id": "segunda-chamada",
      "question": "Perdi a prova por atestado médico, consigo segunda chamada?",
      "triggers": ["perdi", "segunda chamada", "atestado", "faltei", "doente", "substitutiva"],
      "answer": "[Simulação] Sim! Se você perdeu a avaliação por motivo justificado (como atestado médico ou convocação oficial), você pode solicitar a Prova de Segunda Chamada em até 5 dias úteis após a data da prova.\n\nPasso a passo simulado:\n1. Acesse Portal do Aluno > Protocolos > Segunda Chamada.\n2. Anexe o atestado digitalizado em PDF ou foto legível.\n3. Acompanhe o deferimento em até 48h úteis."
    },
    {
      "item_id": "segunda-chamada",
      "question": "Qual a média para passar e o limite de faltas?",
      "triggers": ["media", "nota", "notas", "passar", "aprovacao", "falta", "faltas", "frequencia", "reprovar"],
      "answer": "[Simulação] Nos critérios acadêmicos demonstrativos:\n• Média para aprovação direta: 7,0 (composta pelas avaliações A1 e A2).\n• Frequência mínima exigida: 75% de presença nas aulas da disciplina.\n• Caso a média fique entre 4,0 e 6,9, o estudante pode realizar a avaliação final/substitutiva."
    },
    {
      "item_id": "fin-boletos",
      "question": "Onde emito a segunda via do meu boleto ou pago com PIX?",
      "triggers": ["boleto", "boletos", "segunda via", "2 via", "mensalidade", "pagar", "pix", "fatura"],
      "answer": "[Simulação] Para emitir sua 2ª via de boleto ou gerar o código PIX Copia e Cola:\n1. Entre no Portal do Aluno > Financeiro > Meus Boletos.\n2. Selecione a parcela em aberto do mês vigente.\n3. Clique em 'Gerar PIX' (baixa em até 30 minutos) ou 'Baixar PDF do Boleto'.\n\nLembrete: pagamentos realizados até o dia 10 mantêm o desconto de pontualidade."
    },
    {
      "item_id": "fin-boletos",
      "question": "Meu boleto venceu ontem, perdi o desconto ou tem juros?",
      "triggers": ["venceu", "vencido", "atrasado", "atraso", "juros", "multa"],
      "answer": "[Simulação] Quando um boleto ultrapassa a data de vencimento, o sistema recalcula automaticamente o valor sem o bônus de pontualidade e aplica multa de 2% + juros proporcionais ao dia.\n\nVocê pode atualizar o boleto diretamente no Portal Financeiro para pagamento no mesmo dia ou clicar em 'Falar com pessoa' aqui no chat se precisar analisar uma condição especial."
    },
    {
      "item_id": "fin-bolsas",
      "question": "Como funciona a renegociação de mensalidades em atraso?",
      "triggers": ["negociar", "renegociar", "negociacao", "divida", "debito", "parcelar", "acordo"],
      "answer": "[Simulação] Para parcelas vencidas há mais de 30 dias, o portal libera opções de parcelamento no cartão de crédito em até 6x ou entrada + boleto.\n\nComo acordos envolvem análise individual do seu CPF e contrato, recomendo clicar no botão 'Falar com pessoa' no topo desta conversa para simularmos as parcelas."
    },
    {
      "item_id": "fin-bolsas",
      "question": "Como renovo minha bolsa ou FIES/Prouni?",
      "triggers": ["bolsa", "prouni", "fies", "desconto", "renovacao", "aditamento"],
      "answer": "[Simulação] A renovação de bolsas institucionais ocorre automaticamente na rematrícula desde que o aluno mantenha aprovação em pelo menos 75% das disciplinas cursadas. Para Prouni e FIES, o aditamento semestral é realizado via portal do MEC/SisFIES após convocação da CPSA do campus."
    },
    {
      "item_id": "acad-docs",
      "question": "Como consigo uma declaração de matrícula para estágio ou transporte?",
      "triggers": ["declaracao", "vinculo", "estagio", "comprovante", "matricula", "transporte", "carteirinha"],
      "answer": "[Simulação] A Declaração de Vínculo / Matrícula é emitida gratuitamente e na hora com assinatura digital:\n1. Acesse Portal do Aluno > Secretaria Digital > Documentos.\n2. Escolha 'Declaração de Matrícula (Simples ou com Grade Horária)'.\n3. O PDF com código de validação QR Code é gerado imediatamente."
    },
    {
      "item_id": "acad-docs",
      "question": "Como peço meu histórico escolar?",
      "triggers": ["historico", "escolar", "notas antigas", "ementa", "programa"],
      "answer": "[Simulação] O Histórico Escolar Parcial pode ser baixado gratuitamente na Secretaria Digital em até 24 horas úteis após a solicitação. Caso precise de Histórico Oficial carimbado para transferência externa, o prazo simulado de emissão é de até 5 dias úteis."
    },
    {
      "item_id": "acad-matricula",
      "question": "Como faço minha rematrícula ou inclusão de disciplinas?",
      "triggers": ["rematricula", "matricula", "incluir", "disciplina", "grade", "horario", "turma"],
      "answer": "[Simulação] A rematrícula online fica aberta no início de cada semestre:\n1. Confirme a quitação ou acordo de pendências financeiras.\n2. Acesse Portal do Aluno > Rematrícula Online.\n3. Confira as disciplinas sugeridas da sua matriz, ajuste horários disponíveis e confirme o aceite do contrato."
    },
    {
      "item_id": "acad-matricula",
      "question": "Quero trancar meu curso ou cancelar uma matéria, como funciona?",
      "triggers": ["trancar", "trancamento", "cancelar", "cancelamento", "desistir", "sair"],
      "answer": "[Simulação] O pedido de trancamento de matrícula ou exclusão de disciplina pode ser aberto via protocolo digital até a data limite prevista no calendário acadêmico.\n\nAntes de concluir o trancamento, um orientador acadêmico entra em contato para verificar alternativas de horário ou bolsa. Deseja falar com um atendente agora?"
    }
  ],
  "survey": {
    "topics": [
      { "name": "Calendário, provas e disciplinas", "count": 15, "percent": 35.7 },
      { "name": "Financeiro e mensalidades", "count": 15, "percent": 35.7 },
      { "name": "Matrícula e documentação", "count": 7, "percent": 16.7 },
      { "name": "Outros", "count": 5, "percent": 11.9 }
    ],
    "whatsapp": { "yes": 24, "no": 18 },
    "response_style": { "detailed": 17, "direct": 14, "mixed": 3, "unclear": 8 }
  },
  "global_rules": [
    "Responder em pt-BR, com clareza e acolhimento.",
    "Responder diretamente quando houver conteúdo validado ou simulado.",
    "Não inventar regras, datas, valores, prazos, documentos, contatos ou procedimentos.",
    "Distinguir informação confirmada de orientação geral e simulação.",
    "Encaminhar casos individuais, sensíveis, complexos ou não resolvidos para atendimento humano.",
    "Não solicitar senhas, códigos de autenticação ou dados completos de cartão.",
    "Usar a pesquisa apenas para priorizar temas e experiência, nunca para comprovar regras institucionais."
  ]
}
