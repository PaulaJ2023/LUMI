const titles = {
  inicio: "Bem-vindo à LUMI",
  chat: "Converse com a LUMI",
  assuntos: "Assuntos e orientações",
  painel: "Painel e pesquisa",
  agentes: "Agentes da LUMI",
  base: "Base de conhecimento",
  testes: "Área de testes"
};

const BUILTIN_KNOWLEDGE = {
  items: [
    {
      id: "cal-provas",
      category: "campus",
      title: "Calendário acadêmico e datas de provas",
      student_guidance: "Consulta de períodos de avaliações (A1, A2 e A3), feriados acadêmicos, início e término do semestre letivo.",
      status_label: "Especialista Campus · Resposta simulada",
      example_question: "Quando acontecem as provas da A1 e A2?",
      keywords: ["calendario", "prova", "provas", "avaliacao", "avaliacoes", "a1", "a2", "a3", "data", "datas", "semestre", "feriado", "cronograma"]
    },
    {
      id: "segunda-chamada",
      category: "campus",
      title: "Segunda chamada e revisão de notas",
      student_guidance: "Procedimento simulado para solicitação de prova substitutiva (segunda chamada) por motivo justificado e prazo para revisão de nota.",
      status_label: "Especialista Campus · Resposta simulada",
      example_question: "Perdi a prova por atestado médico, como peço segunda chamada?",
      keywords: ["segunda chamada", "perdi", "faltei", "atestado", "nota", "notas", "revisao", "frequencia", "falta", "faltas", "reprovado", "media"]
    },
    {
      id: "fin-boletos",
      category: "financeiro",
      title: "Mensalidades e segunda via de boletos",
      student_guidance: "Emissão de segunda via de boleto, pagamento via PIX, datas de vencimento e manutenção do desconto de pontualidade.",
      status_label: "Especialista Financeiro · Resposta simulada",
      example_question: "Onde emito a segunda via do meu boleto?",
      keywords: ["boleto", "boletos", "mensalidade", "mensalidades", "pagar", "pagamento", "vencimento", "venceu", "segunda via", "2 via", "pix", "fatura", "cobranca"]
    },
    {
      id: "fin-bolsas",
      category: "financeiro",
      title: "Bolsas, descontos e negociação",
      student_guidance: "Informações simuladas sobre renovação de bolsa, Prouni, FIES, desconto pontualidade e parcelamento de débitos em aberto.",
      status_label: "Especialista Financeiro · Resposta simulada",
      example_question: "Como funciona o desconto de pontualidade ou renegociação?",
      keywords: ["bolsa", "desconto", "pontualidade", "prouni", "fies", "negociacao", "renegociar", "divida", "debito", "atraso", "juros", "parcelar"]
    },
    {
      id: "acad-docs",
      category: "academico",
      title: "Declarações, histórico e carteira estudantil",
      student_guidance: "Solicitação digital de declaração de vínculo/matrícula, histórico escolar parcial e comprovante para meia-entrada ou estágio.",
      status_label: "Especialista Acadêmico · Resposta simulada",
      example_question: "Como consigo uma declaração de matrícula para estágio?",
      keywords: ["declaracao", "historico", "documento", "documentos", "vinculo", "estagio", "comprovante", "carteirinha", "certificado", "atestado de matricula"]
    },
    {
      id: "acad-matricula",
      category: "academico",
      title: "Matrícula, rematrícula e trancamento",
      student_guidance: "Prazos e passos simulados para rematrícula semestral, inclusão/exclusão de disciplinas e trancamento de curso.",
      status_label: "Especialista Acadêmico · Resposta simulada",
      example_question: "Como faço minha rematrícula ou trancamento de disciplina?",
      keywords: ["matricula", "rematricula", "trancar", "trancamento", "cancelar", "cancelamento", "disciplina", "disciplinas", "grade", "curso", "transferencia", "secretaria"]
    },
    {
      id: "geral-atendimento",
      category: "geral",
      title: "Atendimento geral e transbordo humano",
      student_guidance: "Acolhimento inicial e encaminhamento direto para um atendente humano dentro do próprio chat quando necessário.",
      status_label: "Orquestrador · Atendimento híbrido",
      example_question: "Quero falar com uma pessoa",
      keywords: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "ajuda", "pessoa", "humano", "atendente", "falar com alguem", "suporte"]
    }
  ],
  simulated_answers: [
    {
      item_id: "cal-provas",
      question: "Quando acontecem as provas da A1 e A2?",
      triggers: ["prova", "provas", "a1", "a2", "avaliacao", "calendario", "quando", "data"],
      answer: "[Simulação] Pelo calendário acadêmico demonstrativo deste semestre:\n• Avaliações A1: previstas para a 8ª semana letiva (entre 13 e 18 de abril).\n• Avaliações A2: previstas para a 16ª semana letiva (entre 08 e 13 de junho).\n• Prova Substitutiva (A3): última semana de junho.\n\nVocê pode conferir a sala exata de cada disciplina na aba 'Minhas Avaliações' do Portal do Aluno."
    },
    {
      item_id: "cal-provas",
      question: "Quando começam e terminam as aulas do semestre?",
      triggers: ["semestre", "comeca", "termina", "aula", "aulas", "feriado", "cronograma", "ferias"],
      answer: "[Simulação] No cronograma acadêmico demonstrativo:\n• Início das aulas: 10 de fevereiro.\n• Recesso acadêmico: 20 a 31 de julho.\n• Término do período letivo: 30 de junho.\n\nFeriados nacionais e locais seguem o calendário oficial publicado na secretaria virtual."
    },
    {
      item_id: "segunda-chamada",
      question: "Perdi a prova por atestado médico, consigo segunda chamada?",
      triggers: ["perdi", "segunda chamada", "atestado", "faltei", "doente", "substitutiva"],
      answer: "[Simulação] Sim! Se você perdeu a avaliação por motivo justificado (como atestado médico ou convocação oficial), você pode solicitar a Prova de Segunda Chamada em até 5 dias úteis após a data da prova.\n\nPasso a passo simulado:\n1. Acesse Portal do Aluno > Protocolos > Segunda Chamada.\n2. Anexe o atestado digitalizado em PDF ou foto legível.\n3. Acompanhe o deferimento em até 48h úteis."
    },
    {
      item_id: "segunda-chamada",
      question: "Qual a média para passar e o limite de faltas?",
      triggers: ["media", "nota", "notas", "passar", "aprovacao", "falta", "faltas", "frequencia", "reprovar"],
      answer: "[Simulação] Nos critérios acadêmicos demonstrativos:\n• Média para aprovação direta: 7,0 (composta pelas avaliações A1 e A2).\n• Frequência mínima exigida: 75% de presença nas aulas da disciplina.\n• Caso a média fique entre 4,0 e 6,9, o estudante pode realizar a avaliação final/substitutiva."
    },
    {
      item_id: "fin-boletos",
      question: "Onde emito a segunda via do meu boleto ou pago com PIX?",
      triggers: ["boleto", "boletos", "segunda via", "2 via", "mensalidade", "pagar", "pix", "fatura"],
      answer: "[Simulação] Para emitir sua 2ª via de boleto ou gerar o código PIX Copia e Cola:\n1. Entre no Portal do Aluno > Financeiro > Meus Boletos.\n2. Selecione a parcela em aberto do mês vigente.\n3. Clique em 'Gerar PIX' (baixa em até 30 minutos) ou 'Baixar PDF do Boleto'.\n\nLembrete: pagamentos realizados até o dia 10 mantêm o desconto de pontualidade."
    },
    {
      item_id: "fin-boletos",
      question: "Meu boleto venceu ontem, perdi o desconto ou tem juros?",
      triggers: ["venceu", "vencido", "atrasado", "atraso", "juros", "multa"],
      answer: "[Simulação] Quando um boleto ultrapassa a data de vencimento, o sistema recalcula automaticamente o valor sem o bônus de pontualidade e aplica multa de 2% + juros proporcionais ao dia.\n\nVocê pode atualizar o boleto diretamente no Portal Financeiro para pagamento no mesmo dia ou clicar em 'Falar com pessoa' aqui no chat se precisar analisar uma condição especial."
    },
    {
      item_id: "fin-bolsas",
      question: "Como funciona a renegociação de mensalidades em atraso?",
      triggers: ["negociar", "renegociar", "negociacao", "divida", "debito", "parcelar", "acordo"],
      answer: "[Simulação] Para parcelas vencidas há mais de 30 dias, o portal libera opções de parcelamento no cartão de crédito em até 6x ou entrada + boleto.\n\nComo acordos envolvem análise individual do seu CPF e contrato, recomendo clicar no botão 'Falar com pessoa' no topo desta conversa para simularmos as parcelas."
    },
    {
      item_id: "fin-bolsas",
      question: "Como renovo minha bolsa ou FIES/Prouni?",
      triggers: ["bolsa", "prouni", "fies", "desconto", "renovacao", "aditamento"],
      answer: "[Simulação] A renovação de bolsas institucionais ocorre automaticamente na rematrícula desde que o aluno mantenha aprovação em pelo menos 75% das disciplinas cursadas. Para Prouni e FIES, o aditamento semestral é realizado via portal do MEC/SisFIES após convocação da CPSA do campus."
    },
    {
      item_id: "acad-docs",
      question: "Como consigo uma declaração de matrícula para estágio ou transporte?",
      triggers: ["declaracao", "vinculo", "estagio", "comprovante", "matricula", "transporte", "carteirinha"],
      answer: "[Simulação] A Declaração de Vínculo / Matrícula é emitida gratuitamente e na hora com assinatura digital:\n1. Acesse Portal do Aluno > Secretaria Digital > Documentos.\n2. Escolha 'Declaração de Matrícula (Simples ou com Grade Horária)'.\n3. O PDF com código de validação QR Code é gerado imediatamente."
    },
    {
      item_id: "acad-docs",
      question: "Como peço meu histórico escolar?",
      triggers: ["historico", "escolar", "notas antigas", "ementa", "programa"],
      answer: "[Simulação] O Histórico Escolar Parcial pode ser baixado gratuitamente na Secretaria Digital em até 24 horas úteis após a solicitação. Caso precise de Histórico Oficial carimbado para transferência externa, o prazo simulado de emissão é de até 5 dias úteis."
    },
    {
      item_id: "acad-matricula",
      question: "Como faço minha rematrícula ou inclusão de disciplinas?",
      triggers: ["rematricula", "matricula", "incluir", "disciplina", "grade", "horario", "turma"],
      answer: "[Simulação] A rematrícula online fica aberta no início de cada semestre:\n1. Confirme a quitação ou acordo de pendências financeiras.\n2. Acesse Portal do Aluno > Rematrícula Online.\n3. Confira as disciplinas sugeridas da sua matriz, ajuste horários disponíveis e confirme o aceite do contrato."
    },
    {
      item_id: "acad-matricula",
      question: "Quero trancar meu curso ou cancelar uma matéria, como funciona?",
      triggers: ["trancar", "trancamento", "cancelar", "cancelamento", "desistir", "sair"],
      answer: "[Simulação] O pedido de trancamento de matrícula ou exclusão de disciplina pode ser aberto via protocolo digital até a data limite prevista no calendário acadêmico.\n\nAntes de concluir o trancamento, um orientador acadêmico entra em contato para verificar alternativas de horário ou bolsa. Deseja falar com um atendente agora?"
    }
  ]
};

let knowledge = JSON.parse(JSON.stringify(BUILTIN_KNOWLEDGE));
let humanMode = false;
let humanStep = 0;

const $ = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));

function showToast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

function go(page) {
  if (!titles[page]) return;
  all(".page").forEach(x => x.classList.toggle("active", x.id === page));
  all(".nav").forEach(x => {
    let on = x.dataset.page === page;
    x.classList.toggle("active", on);
    if (on) x.setAttribute("aria-current", "page");
    else x.removeAttribute("aria-current");
  });
  $("#pageTitle").textContent = titles[page];
  $("#sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function theme(t) {
  document.documentElement.dataset.theme = t;
  $("#light").setAttribute("aria-pressed", String(t === "light"));
  $("#dark").setAttribute("aria-pressed", String(t === "dark"));
  try { localStorage.setItem("lumi-theme", t); } catch (e) {}
}

const STOPWORDS = new Set(["o", "a", "os", "as", "um", "uma", "de", "do", "da", "dos", "das", "em", "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "que", "qual", "quais", "como", "onde", "quando", "eu", "meu", "minha", "meus", "minhas", "voce", "voces", "sobre", "ter", "tem", "esta", "estao", "vai", "vao", "ser", "fazer", "faco", "quero", "preciso", "gostaria", "saber", "posso", "consigo"]);

function norm(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stem(word) {
  if (word.length <= 3) return word;
  return word.replace(/(coes|sao|mentos|mento|ancias|encia|aveis|avel|istas|ista|ezes|ez|oes|aes|ais|eis|ois|is|es|s)$/, "");
}

function tokenize(text) {
  return norm(text)
    .split(" ")
    .filter(w => w.length > 1 && !STOPWORDS.has(w))
    .map(stem);
}

function detectSentiment(q) {
  const s = norm(q);
  if (/desesper|urgente|perdi|raiva|absurdo|problema|nao consigo|erro|reclam|atrasad|vencid|reprov/.test(s)) {
    return "Urgente / Frustrado";
  }
  if (/obrigad|valeu|otimo|legal|perfeito|bom dia|boa tarde|boa noite|ola|oi/.test(s)) {
    return "Positivo / Cordial";
  }
  return "Neutro / Informativo";
}

function category(q) {
  const s = norm(q);
  if (/\b(pessoa|humano|atendente|falar com alguem|suporte real|transferir)\b/.test(s)) return "geral";
  if (/(mensal|finance|boleto|pagament|pagar|cobranc|negoci|renegoci|descont|bolsa|juros|fies|prouni|pix|fatura|vencid|venceu)/.test(s)) return "financeiro";
  if (/(matric|rematric|document|declar|historic|secretari|tranc|cancel|estagi|carteirinh|vincul|certificad)/.test(s)) return "academico";
  if (/(calend|prova|avaliac|disciplin|nota|aula|event|avis|feriad|cronogram|frequenc|semestr|chamada|atestad|a1|a2|a3|media|falt)/.test(s)) return "campus";
  return "geral";
}

const AGENT_NAMES = {
  campus: "Agente Especialista · Campus e Vida Acadêmica",
  financeiro: "Agente Especialista · Financeiro",
  academico: "Agente Especialista · Acadêmico",
  geral: "Agente Generalista · Orquestrador"
};

function answer(q) {
  const s = norm(q);
  const c = category(q);
  const sentiment = detectSentiment(q);
  const agentName = AGENT_NAMES[c];

  if (/^(oi|ola|opa|e ai|bom dia|boa tarde|boa noite|tudo bem|td bem)$/.test(s)) {
    return {
      category: "geral",
      agent: AGENT_NAMES.geral,
      sentiment,
      confidence: "Alta (Saudação)",
      status: "Atendimento ativo · Base simulada",
      text: "Olá! Tudo ótimo por aqui. Sou a LUMI, sua assistente universitária.\n\nVocê pode me perguntar livremente sobre:\n• Datas de provas (A1/A2) e calendário acadêmico\n• Boletos, descontos e negociação financeira\n• Declarações, histórico, matrícula e trancamento\n\nSe preferir, clique em 'Falar com pessoa' no topo para atendimento humano."
    };
  }

  if (c === "geral" && /(pessoa|humano|atendente|falar com alguem|transferir)/.test(s)) {
    return {
      category: "geral",
      agent: "Transbordo · Atendimento Humano",
      sentiment,
      confidence: "Alta (Intenção de transbordo)",
      status: "Encaminhamento humano disponível",
      triggerHuman: true,
      text: "Entendi! Estou transferindo sua conversa para um atendente humano da secretaria agora mesmo..."
    };
  }

  const qTokens = tokenize(q);
  let bestMatch = null;
  let bestScore = 0;

  (knowledge.simulated_answers || []).forEach(sample => {
    const owner = knowledge.items.find(i => i.id === sample.item_id);
    let score = 0;
    if (owner && owner.category === c) score += 2;
    (sample.triggers || []).forEach(t => {
      const nt = norm(t);
      if (s.includes(nt)) {
        score += 4 + nt.split(" ").length;
      } else {
        const tStem = stem(nt);
        if (tStem.length > 2 && qTokens.includes(tStem)) {
          score += 3;
        }
      }
    });
    const sampleTokens = tokenize(sample.question);
    sampleTokens.forEach(st => {
      if (qTokens.includes(st)) score += 1.5;
    });
    if (score > bestScore) {
      bestScore = score;
      bestMatch = { sample, owner };
    }
  });

  if (bestMatch && bestScore >= 3.5) {
    const matchedCat = bestMatch.owner ? bestMatch.owner.category : c;
    return {
      category: matchedCat,
      agent: AGENT_NAMES[matchedCat] || agentName,
      sentiment,
      confidence: bestScore >= 7 ? "Alta (" + bestScore.toFixed(1) + " pts)" : "Média (" + bestScore.toFixed(1) + " pts)",
      status: "Resposta simulada · Base de conhecimento",
      text: bestMatch.sample.answer
    };
  }

  const item = knowledge.items.find(x => x.category === c && (x.keywords || []).some(k => qTokens.includes(stem(norm(k))) || s.includes(norm(k))));
  if (item && c !== "geral") {
    return {
      category: c,
      agent: agentName,
      sentiment,
      confidence: "Média (Tópico identificado)",
      status: item.status_label || "Orientação simulada",
      text: `[Simulação - ${item.title}]\n${item.student_guidance}\n\nSe quiser detalhes mais específicos sobre esse tema ou atendimento personalizado, você pode reformular sua dúvida ou clicar em 'Falar com pessoa' no topo do chat.`
    };
  }

  const fallback = {
    campus: "Para datas específicas de calendário, provas ou eventos que não estão na minha base simulada, consulte o calendário vigente no Portal do Aluno ou acione um atendente humano aqui no chat.",
    financeiro: "Para consultas individuais de valores, acordos personalizados ou baixa de pagamentos, acione o atendimento humano clicando em 'Falar com pessoa' no topo do chat. Por segurança, não envie senhas ou dados bancários aqui.",
    academico: "Para solicitações acadêmicas específicas que exigem análise do seu histórico curricular, você pode abrir um protocolo na Secretaria Digital ou conversar com um atendente humano aqui mesmo.",
    geral: "Não encontrei uma resposta exata para isso na minha base universitária. Posso te ajudar com:\n• Calendário, provas e segunda chamada\n• Boletos, mensalidades e bolsas\n• Declarações, histórico e matrícula\n\nSe o seu assunto for outro, clique em 'Falar com pessoa' no topo para falar com a equipe."
  };

  return {
    category: c,
    agent: agentName,
    sentiment,
    confidence: "Baixa (Fallback acionado)",
    status: "Fora de escopo / Orientação geral",
    text: fallback[c]
  };
}

function add(text, type, meta) {
  const e = document.createElement("div");
  e.className = "message " + type;
  e.textContent = text;
  if (meta) {
    const m = document.createElement("small");
    m.textContent = meta;
    e.append(m);
  }
  const box = $("#messages");
  box.append(e);
  box.scrollTop = box.scrollHeight;
}

function setHumanMode(active, silent = false) {
  humanMode = active;
  const header = $("#chatHeader");
  const avatar = $("#chatAvatar");
  const name = $("#chatAgentName");
  const status = $("#chatAgentStatus");
  const btn = $("#toggleHumanBtn");
  const input = $("#chatInput");

  if (active) {
    humanStep = 0;
    header.classList.add("human-mode");
    avatar.textContent = "👩‍💼";
    name.textContent = "Camila Santos · Atendimento Humano";
    status.textContent = "● Conectada agora · Secretaria Acadêmica e Financeira";
    btn.textContent = "🤖 Voltar para LUMI";
    btn.classList.add("active-human");
    input.placeholder = "Escreva sua mensagem para a atendente Camila...";
    if (!silent) {
      add("Você foi transferido para o atendimento humano simulado.", "system");
      setTimeout(() => {
        add("Olá! Aqui é a Camila, da Central de Atendimento ao Aluno. Recebi o histórico da sua conversa com a LUMI. Me conte seu RA ou detalhe o que você precisa resolver para eu te ajudar!", "human", "Atendente Humana · Chat ao vivo simulado");
      }, 350);
    }
  } else {
    header.classList.remove("human-mode");
    avatar.innerHTML = '<svg viewBox="0 0 32 32"><path d="M27 5C15 6 7 10 6 18c0 4 2 7 6 7 8 0 12-9 15-20ZM5 28c5-7 10-11 17-16"/></svg>';
    name.textContent = "LUMI · Orquestradora";
    status.textContent = "● Online · Respostas simuladas ativas";
    btn.textContent = "👤 Falar com pessoa";
    btn.classList.remove("active-human");
    input.placeholder = "Escreva sua dúvida aqui...";
    if (!silent) {
      add("Atendimento humano encerrado. Você voltou a conversar com a LUMI.", "system");
    }
  }
}

function replyAsHuman(userText) {
  humanStep++;
  const s = norm(userText);
  let reply = "";

  if (/(voltar|robo|lumi|bot|encerrar|tchau|obrigad)/.test(s) && humanStep > 1) {
    reply = "Por nada! Vou encerrar meu atendimento por aqui e deixar a LUMI à disposição se precisar de mais alguma consulta rápida. Bons estudos!";
    setTimeout(() => {
      add(reply, "human", "Camila Santos · Atendimento Humano");
      setTimeout(() => setHumanMode(false), 800);
    }, 450);
    return;
  }

  if (humanStep === 1) {
    reply = "Perfeito, já localizei seu cadastro simulado aqui no sistema! Para esse caso específico, abri um chamado prioritário de análise (Protocolo #2026-8841).\n\nVocê gostaria que eu enviasse o resumo dessa solicitação por e-mail ou tem mais alguma dúvida que eu possa verificar agora?";
  } else if (humanStep === 2) {
    reply = "Anotado! Já registrei essa observação no seu protocolo e o retorno oficial ocorre em até 1 dia útil no seu e-mail institucional.\n\nPosso ajudar em mais alguma coisa ou posso devolver o chat para a LUMI?";
  } else {
    reply = "Certo! Tudo registrado no seu atendimento simulado. Se quiser voltar para o autoatendimento da LUMI, basta clicar em 'Voltar para LUMI' no topo da conversa.";
  }

  setTimeout(() => {
    add(reply, "human", "Camila Santos · Atendimento Humano");
  }, 450);
}

function restartChat() {
  setHumanMode(false, true);
  const box = $("#messages");
  box.innerHTML = "";
  add("Olá! Eu sou a LUMI. Posso ajudar com calendário, provas, boletos, matrícula, documentos e muito mais. Como posso te ajudar hoje?", "bot");
  $("#chatInput").value = "";
  $("#chatInput").focus();
  showToast("Conversa reiniciada");
}

function ask(q) {
  go("chat");
  add(q, "user");

  if (humanMode) {
    replyAsHuman(q);
    return;
  }

  const r = answer(q);
  setTimeout(() => {
    if (r.triggerHuman) {
      add(r.text, "bot", r.agent);
      setTimeout(() => setHumanMode(true), 400);
    } else {
      add(r.text, "bot", `${r.agent} · ${r.status}`);
    }
  }, 220);
}

function render() {
  const root = $("#knowledgeCards");
  if (root) {
    root.innerHTML = "";
    const q = norm($("#searchKnowledge").value);
    const f = $("#filterKnowledge").value;
    const list = knowledge.items.filter(x =>
      (f === "todos" || x.category === f) &&
      (!q || norm(
        x.title + " " + x.student_guidance + " " + x.keywords.join(" ") + " " +
        (knowledge.simulated_answers || []).filter(e => e.item_id === x.id).map(e => e.question + " " + e.answer).join(" ")
      ).includes(q))
    );
    $("#knowledgeCount").textContent = list.length;

    list.forEach(x => {
      const a = document.createElement("article");
      a.className = "knowledge-card";
      const small = document.createElement("small");
      small.textContent = ({
        campus: "CAMPUS E VIDA ACADÊMICA",
        financeiro: "FINANCEIRO",
        academico: "ACADÊMICO",
        geral: "ATENDIMENTO GERAL"
      })[x.category] || "GERAL";
      const h = document.createElement("h3");
      h.textContent = x.title;
      const p = document.createElement("p");
      p.textContent = x.student_guidance;
      const em = document.createElement("em");
      em.textContent = x.status_label;
      a.append(small, h, p, em);

      const samples = (knowledge.simulated_answers || []).filter(e => e.item_id === x.id);
      if (samples.length) {
        const d = document.createElement("details");
        const summary = document.createElement("summary");
        d.className = "simulated-examples";
        summary.textContent = "Exemplos de respostas simuladas (" + samples.length + ")";
        d.append(summary);
        samples.forEach(e => {
          const question = document.createElement("p");
          const response = document.createElement("p");
          question.className = "sample-question";
          question.textContent = "Pergunta: " + e.question;
          response.textContent = "Resposta: " + e.answer;
          d.append(question, response);
        });
        a.append(d);
      }
      root.append(a);
    });
  }

  const services = $("#serviceCards");
  if (services) {
    services.innerHTML = "";
    knowledge.items.forEach((x, i) => {
      const a = document.createElement("article");
      const n = document.createElement("span");
      const h = document.createElement("h3");
      const p = document.createElement("p");
      const b = document.createElement("button");
      n.textContent = String(i + 1).padStart(2, "0");
      h.textContent = x.title;
      p.textContent = x.student_guidance;
      b.textContent = "Testar no chat →";
      b.addEventListener("click", () => ask(x.example_question || x.title));
      a.append(n, h, p, b);
      services.append(a);
    });
  }
}

function runDiagnosticTest(customQuestion) {
  const input = $("#testQuestion");
  if (typeof customQuestion === "string") {
    input.value = customQuestion;
  }
  const q = input.value.trim();
  const out = $("#testResult");
  out.innerHTML = "";

  if (!q) {
    out.innerHTML = '<small>AVISO DE VALIDAÇÃO</small><p>Por favor, digite uma pergunta ou clique em um dos botões de teste rápido ao lado.</p>';
    input.focus();
    return;
  }

  const r = answer(q);
  const isFallback = r.confidence.startsWith("Baixa");

  out.innerHTML = `
    <small>DIAGNÓSTICO DO MOTOR DE RESPOSTAS</small>
    <div class="diag-badges">
      <span class="diag-badge">${r.agent}</span>
      <span class="diag-badge ${isFallback ? "warn" : ""}">Confiança: ${r.confidence}</span>
      <span class="diag-badge">Sentimento: ${r.sentiment}</span>
    </div>
    <p><strong>Categoria detectada:</strong> ${r.category.toUpperCase()} · ${r.status}</p>
    <div class="diag-box">${r.text}</div>
  `;
}

async function load() {
  render();
  try {
    const r = await fetch("knowledge-base/conteudos.json");
    if (r.ok) {
      const external = await r.json();
      if (external && Array.isArray(external.items) && external.items.length) {
        const existingIds = new Set(knowledge.items.map(i => i.id));
        external.items.forEach(item => {
          if (!existingIds.has(item.id)) knowledge.items.push(item);
        });
        if (Array.isArray(external.simulated_answers)) {
          knowledge.simulated_answers = [...knowledge.simulated_answers, ...external.simulated_answers];
        }
        render();
      }
    }
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = null;
  try { saved = localStorage.getItem("lumi-theme"); } catch (e) {}
  theme(saved || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));

  $("#light").onclick = () => theme("light");
  $("#dark").onclick = () => theme("dark");
  all(".nav").forEach(b => b.onclick = () => go(b.dataset.page));
  all("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  all("[data-ask]").forEach(b => b.onclick = () => ask(b.dataset.ask));
  $("#menu").onclick = () => $("#sidebar").classList.toggle("open");

  $("#chatForm").onsubmit = e => {
    e.preventDefault();
    const q = $("#chatInput").value.trim();
    if (q) {
      ask(q);
      $("#chatInput").value = "";
    }
  };

  $("#restartChatBtn").onclick = restartChat;
  $("#toggleHumanBtn").onclick = () => setHumanMode(!humanMode);

  $("#searchKnowledge").oninput = render;
  $("#filterKnowledge").onchange = render;

  $("#runTest").onclick = () => runDiagnosticTest();
  $("#clearTest").onclick = () => {
    $("#testQuestion").value = "";
    $("#testResult").innerHTML = '<small>RESULTADO DO DIAGNÓSTICO</small><p>Escreva uma pergunta ao lado ou clique em um teste rápido para inspecionar o motor.</p>';
    $("#testQuestion").focus();
  };
  $("#testQuestion").addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      runDiagnosticTest();
    }
  });

  all("[data-test-sample]").forEach(btn => {
    btn.onclick = () => runDiagnosticTest(btn.dataset.testSample);
  });

  load();
});