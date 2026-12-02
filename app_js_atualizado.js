// Configuração do Supabase
const SUPABASE_URL = 'https://utpxzmvzrnogyaynypdo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_SIx9hjqK6JcQyjW6k8qSSw_JRAdA1fg';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const titles = {
  inicio: "Bem-vindo à LUMI",
  chat: "Converse com a LUMI",
  assuntos: "Assuntos e orientações",
  painel: "Painel e pesquisa",
  agentes: "Agentes da LUMI",
  base: "Base de conhecimento",
  testes: "Área de testes"
};

const AI_WEBHOOK_URL = "";
const KB_STORAGE_KEY = "lumi_conteudos_v2";
const LOGS_STORAGE_KEY = "lumi_chat_logs_v1";

let knowledge = { items: [], simulated_answers: [] };
let chatLogs = [];
let humanMode = false;
let humanStep = 0;
let kbTab = "active";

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
    const on = x.dataset.page === page;
    x.classList.toggle("active", on);
    if (on) x.setAttribute("aria-current", "page");
    else x.removeAttribute("aria-current");
  });
  $("#pageTitle").textContent = titles[page];
  $("#sidebar").classList.remove("open");
  if (page === "painel") renderLogsDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function theme(t) {
  document.documentElement.dataset.theme = t;
  if ($("#light")) $("#light").setAttribute("aria-pressed", String(t === "light"));
  if ($("#dark")) $("#dark").setAttribute("aria-pressed", String(t === "dark"));
  try { localStorage.setItem("lumi-theme", t); } catch (e) {}
}

const STOPWORDS = new Set([
  "o", "a", "os", "as", "um", "uma", "de", "do", "da", "dos", "das", "em",
  "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "que", "qual",
  "quais", "como", "onde", "quando", "eu", "meu", "minha", "meus", "minhas",
  "voce", "voces", "sobre", "ter", "tem", "esta", "estao", "vai", "vao", "ser",
  "fazer", "faco", "quero", "preciso", "gostaria", "saber", "posso", "consigo"
]);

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
  const raw = String(q || "");
  const hasUrgentWords = /\b(desesperad[oa]?|urgente|urgencia|socorro|raiva|absurdo|absurda|revoltad[oa]?|pessimo|horrivel|inaceitavel|reclamacao|bloquead[oa]?|reprovad[oa]?|perdi o prazo|vai vencer hoje|vence hoje)\b/.test(s);
  const hasExclamationDistress = raw.includes("!") && /\b(perdi|vencid[oa]?|venceu|multa|juros|erro|travou|nao abre|ninguem responde)\b/.test(s);

  if (hasUrgentWords || hasExclamationDistress) {
    return "Urgente / Frustrado";
  }
  if (/\b(obrigad[oa]?|valeu|otim[oa]|legal|perfeit[oa]|bom dia|boa tarde|boa noite|ola|oi|ajudou muito)\b/.test(s)) {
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

const AGENT_BY_CATEGORY = {
  campus: "campus",
  financeiro: "financeiro",
  academico: "academico",
  geral: "generalista"
};

const VALIDATION_LABELS = {
  simulado: "Simulado (Demonstração)",
  oficial_validado: "Oficial Validado",
  pendente_revisao: "Pendente de Revisão"
};

function activeItems() {
  return (knowledge.items || []).filter(i => !i.deletedAt);
}

function trashedItems() {
  return (knowledge.items || []).filter(i => Boolean(i.deletedAt));
}

function syncKbStorage() {
  try { localStorage.setItem(KB_STORAGE_KEY, JSON.stringify(knowledge)); } catch (e) {}
}

// ==========================================
// LOGS COMPARTILHADOS COM SUPABASE
// ==========================================
async function fetchLogsFromSupabase() {
  const { data, error } = await supabaseClient
    .from('chat_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (!error && data) {
    chatLogs = data.map(row => ({
      id: row.id,
      timestamp: row.created_at,
      channel: row.channel,
      question: row.question,
      category: row.category,
      agent: row.agent,
      sentiment: row.sentiment,
      confidence: row.confidence,
      isFallback: Boolean(row.is_fallback)
    }));
    try { localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(chatLogs)); } catch (e) {}
    renderLogsDashboard();
  } else {
    loadLogsLocalFallback();
  }
}

function loadLogsLocalFallback() {
  try {
    const raw = localStorage.getItem(LOGS_STORAGE_KEY);
    chatLogs = raw ? JSON.parse(raw) : [];
  } catch (e) {
    chatLogs = [];
  }
}

async function saveLogEntry(entry) {
  const nowIso = new Date().toISOString();
  const localItem = {
    id: Date.now(),
    timestamp: nowIso,
    ...entry
  };

  chatLogs.unshift(localItem);
  if (chatLogs.length > 200) chatLogs = chatLogs.slice(0, 200);
  try { localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(chatLogs)); } catch (e) {}
  renderLogsDashboard();

  const { error } = await supabaseClient
    .from('chat_logs')
    .insert([{
      channel: entry.channel,
      question: entry.question,
      category: entry.category,
      agent: entry.agent,
      sentiment: entry.sentiment,
      confidence: entry.confidence,
      is_fallback: Boolean(entry.isFallback)
    }]);

  if (error) {
    console.warn("Aviso ao salvar log no Supabase:", error.message);
  }
}

function answerLocal(q) {
  const s = norm(q);
  const c = category(q);
  const sentiment = detectSentiment(q);
  const agentName = AGENT_NAMES[c];
  const currentActive = activeItems();

  if (/^(oi|ola|opa|e ai|bom dia|boa tarde|boa noite|tudo bem|td bem)$/.test(s)) {
    return {
      category: "geral",
      agent: AGENT_NAMES.geral,
      sentiment,
      confidence: "Alta (Saudação)",
      status: "Atendimento ativo · Base unificada",
      isFallback: false,
      text: "Olá! Tudo ótimo por aqui. Sou a LUMI, sua assistente universitária.\n\nVocê pode me perguntar livremente sobre:\n• Datas de provas (A1/A2/A3) e calendário acadêmico\n• Boletos, descontos e negociação financeira\n• Declarações, histórico, matrícula e trancamento\n\nSe preferir, clique em 'Falar com pessoa' no topo para atendimento humano."
    };
  }

  if (c === "geral" && /(pessoa|humano|atendente|falar com alguem|transferir)/.test(s)) {
    return {
      category: "geral",
      agent: "Transbordo · Atendimento Humano",
      sentiment,
      confidence: "Alta (Intenção de transbordo)",
      status: "Encaminhamento humano acionado",
      isFallback: false,
      triggerHuman: true,
      text: "Entendi! Estou transferindo sua conversa para um atendente humano da secretaria agora mesmo..."
    };
  }

  const qTokens = tokenize(q);
  let bestMatch = null;
  let bestScore = 0;

  (knowledge.simulated_answers || []).forEach(sample => {
    const owner = currentActive.find(i => i.id === sample.item_id);
    if (!owner) return;
    let score = 0;
    if (owner.category === c) score += 2;
    (sample.triggers || []).forEach(t => {
      const nt = norm(t);
      if (s.includes(nt)) {
        score += 4 + nt.split(" ").length;
      } else {
        const tStem = stem(nt);
        if (tStem.length > 2 && qTokens.includes(tStem)) score += 3;
      }
    });
    tokenize(sample.question).forEach(st => {
      if (qTokens.includes(st)) score += 1.5;
    });
    if (score > bestScore) {
      bestScore = score;
      bestMatch = { sample, owner };
    }
  });

  if (bestMatch && bestScore >= 3.5) {
    const matchedCat = bestMatch.owner ? bestMatch.owner.category : c;
    const valTag = VALIDATION_LABELS[bestMatch.owner?.validation_status] || "Simulado (Demonstração)";
    return {
      category: matchedCat,
      agent: AGENT_NAMES[matchedCat] || agentName,
      sentiment,
      confidence: bestScore >= 7 ? "Alta (" + bestScore.toFixed(1) + " pts)" : "Média (" + bestScore.toFixed(1) + " pts)",
      status: `${valTag} · Base de conhecimento`,
      isFallback: false,
      text: bestMatch.sample.answer
    };
  }

  const item = currentActive.find(
    x => x.category === c && (x.keywords || []).some(k => qTokens.includes(stem(norm(k))) || s.includes(norm(k)))
  );
  if (item && c !== "geral") {
    const valTag = VALIDATION_LABELS[item.validation_status] || "Simulado (Demonstração)";
    const guidanceText = item.student_guidance || item.summary || "";
    return {
      category: c,
      agent: agentName,
      sentiment,
      confidence: "Média (Tópico identificado)",
      status: `${valTag} · ${item.title}`,
      isFallback: false,
      text: `[${valTag} - ${item.title}]\n${guidanceText}\n\nFonte de referência: ${item.source || "A validar com setor institucional"}.\nSe quiser atendimento personalizado, clique em 'Falar com pessoa' no topo do chat.`
    };
  }

  const fallback = {
    campus: "Não encontrei uma resposta específica para essa dúvida na minha base atual de Campus e Vida Acadêmica. Para datas específicas de turma ou avaliações, consulte o Portal do Aluno ou acione um atendente humano aqui no chat.",
    financeiro: "Não encontrei essa regra específica na base financeira. Para consultas individuais de valores, acordos personalizados ou baixa de pagamentos, clique em 'Falar com pessoa' no topo do chat. Por segurança, não envie senhas ou dados bancários aqui.",
    academico: "Não encontrei esse procedimento específico na base acadêmica. Para solicitações que exigem análise do seu histórico curricular, abra um protocolo na Secretaria Digital ou converse com um atendente humano aqui mesmo.",
    geral: "Não encontrei uma resposta exata para isso na minha base universitária. Posso ajudar com:\n• Calendário, provas e segunda chamada\n• Boletos, mensalidades e bolsas\n• Declarações, histórico e matrícula\n\nSe o seu assunto for outro ou estiver fora do escopo acadêmico, clique em 'Falar com pessoa' no topo para falar com a equipe."
  };

  return {
    category: c,
    agent: agentName,
    sentiment,
    confidence: "Baixa (Fallback acionado)",
    status: "Fora de escopo / Orientação geral",
    isFallback: true,
    text: fallback[c]
  };
}

async function resolveAnswer(q, sourceChannel = "chat") {
  let result;
  if (AI_WEBHOOK_URL) {
    try {
      const res = await fetch(AI_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: q,
          sentiment_hint: detectSentiment(q),
          category_hint: category(q)
        })
      });
      if (res.ok) {
        const data = await res.json();
        result = {
          category: data.category || category(q),
          agent: data.agent || AGENT_NAMES[data.category || category(q)],
          sentiment: data.sentiment || detectSentiment(q),
          confidence: data.confidence || "IA Conectada",
          status: data.status || "Resposta via IA",
          isFallback: Boolean(data.isFallback),
          triggerHuman: Boolean(data.triggerHuman),
          text: data.text || data.answer
        };
      }
    } catch (err) {
      console.warn("Falha ao conectar com AI_WEBHOOK_URL, usando motor local:", err);
    }
  }

  if (!result) {
    result = answerLocal(q);
  }

  await saveLogEntry({
    channel: sourceChannel,
    question: q,
    category: result.category,
    agent: result.agent,
    sentiment: result.sentiment,
    confidence: result.confidence,
    isFallback: result.isFallback
  });

  return result;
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
  if (!box) return;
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

  if (!header) return;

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
        add(
          "Olá! Aqui é a Camila, da Central de Atendimento ao Aluno. Recebi o histórico da sua conversa com a LUMI. Me conte sua dúvida ou número de protocolo para eu te ajudar!",
          "human",
          "Atendente Humana · Chat ao vivo simulado"
        );
      }, 350);
    }
  } else {
    header.classList.remove("human-mode");
    avatar.innerHTML = '<svg viewBox="0 0 32 32"><path d="M27 5C15 6 7 10 6 18c0 4 2 7 6 7 8 0 12-9 15-20ZM5 28c5-7 10-11 17-16"/></svg>';
    name.textContent = "LUMI · Orquestradora";
    status.textContent = AI_WEBHOOK_URL ? "● Online · IA Conectada" : "● Online · Base de conhecimento ativa (Supabase)";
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

  saveLogEntry({
    channel: "chat-humano",
    question: userText,
    category: "humano",
    agent: "Camila Santos · Atendimento Humano",
    sentiment: detectSentiment(userText),
    confidence: "Atendimento Humano",
    isFallback: false
  });

  if (/(voltar|robo|lumi|bot|encerrar|tchau|obrigad)/.test(s) && humanStep > 1) {
    reply = "Por nada! Vou encerrar meu atendimento por aqui e deixar a LUMI à disposição se precisar de mais alguma consulta rápida. Bons estudos!";
    setTimeout(() => {
      add(reply, "human", "Camila Santos · Atendimento Humano");
      setTimeout(() => setHumanMode(false), 800);
    }, 450);
    return;
  }

  if (humanStep === 1) {
    reply = "Perfeito, já registrei sua solicitação no atendimento simulado (Protocolo #2026-8841).\n\nVocê gostaria que eu detalhasse os próximos passos por aqui ou tem mais alguma dúvida que eu possa verificar agora?";
  } else if (humanStep === 2) {
    reply = "Anotado! Já deixei essa observação registrada no protocolo simulado.\n\nPosso ajudar em mais alguma coisa ou posso devolver o chat para a LUMI?";
  } else {
    reply = "Certo! Tudo registrado no seu atendimento simulado. Se quiser voltar para o autoatendimento da LUMI, basta clicar em 'Voltar para LUMI' no topo da conversa.";
  }

  setTimeout(() => {
    add(reply, "human", "Camila Santos · Atendimento Humano");
  }, 450);
}

function restartChat(silentToast = false) {
  setHumanMode(false, true);
  const box = $("#messages");
  if (box) {
    box.innerHTML = "";
    add("Olá! Eu sou a LUMI. Posso ajudar com calendário, provas, boletos, matrícula, documentos e muito mais. Como posso te ajudar hoje?", "bot");
  }
  const input = $("#chatInput");
  if (input) {
    input.value = "";
  }
  if (!silentToast) showToast("Conversa reiniciada");
}

async function ask(q) {
  go("chat");
  add(q, "user");

  if (humanMode) {
    replyAsHuman(q);
    return;
  }

  const r = await resolveAnswer(q, "chat");
  setTimeout(() => {
    if (r.triggerHuman) {
      add(r.text, "bot", `${r.agent} · Sentimento: ${r.sentiment}`);
      setTimeout(() => setHumanMode(true), 400);
    } else {
      add(r.text, "bot", `${r.agent} · ${r.status} · Sentimento: ${r.sentiment}`);
    }
  }, 200);
}

function updateKbCounters() {
  const a = $("#kbActiveCount");
  const t = $("#kbTrashCount");
  if (a) a.textContent = activeItems().length;
  if (t) t.textContent = trashedItems().length;
}

function openKbForm(item = null) {
  const panel = $("#kbFormPanel");
  if (!panel) return;
  panel.style.display = "block";
  $("#kbFormTitle").textContent = item ? "Editar tópico" : "Novo tópico";
  $("#kbEditId").value = item ? item.id : "";
  $("#kbTitleInput").value = item ? item.title : "";
  $("#kbCategoryInput").value = item ? item.category : "campus";
  $("#kbValidationInput").value = item ? (item.validation_status || "simulado") : "simulado";
  $("#kbSourceInput").value = item ? (item.source || "") : "";
  $("#kbKeywordsInput").value = item ? (item.keywords || []).join(", ") : "";
  $("#kbGuidanceInput").value = item ? (item.student_guidance || item.summary || "") : "";
  $("#kbTitleInput").focus();
}

function closeKbForm() {
  const panel = $("#kbFormPanel");
  if (panel) panel.style.display = "none";
}

async function saveKbItem() {
  const id = $("#kbEditId").value.trim();
  const title = $("#kbTitleInput").value.trim();
  const categoryVal = $("#kbCategoryInput").value;
  const validationVal = $("#kbValidationInput").value;
  const sourceVal = $("#kbSourceInput").value.trim() || "Fonte institucional pendente de validação";
  const keywords = $("#kbKeywordsInput").value
    .split(",")
    .map(k => k.trim())
    .filter(Boolean);
  const guidance = $("#kbGuidanceInput").value.trim();

  if (!title || !guidance) {
    showToast("Preencha o título e a orientação.");
    return;
  }

  const nowIso = new Date().toISOString();
  const finalKeywords = keywords.length ? keywords : norm(title).split(" ").filter(Boolean);

  if (id) {
    const { error } = await supabaseClient
      .from('topics')
      .update({
        title,
        category: categoryVal,
        agent: AGENT_BY_CATEGORY[categoryVal] || "generalista",
        summary: guidance,
        keywords: finalKeywords,
        example_answer: guidance,
        validation_status: validationVal,
        source: sourceVal,
        reviewed_at: nowIso.slice(0, 10)
      })
      .eq('id', id);

    if (error) {
      console.error("Erro ao atualizar no Supabase:", error);
      showToast("Erro ao salvar no Supabase: " + error.message);
      return;
    }

    await fetchOriginalKnowledge();
    showToast("Tópico atualizado e sincronizado!");
  } else {
    const slug = norm(title).replace(/\s+/g, "-").slice(0, 24) || "topico";
    const newId = `${slug}-${Date.now().toString().slice(-4)}`;
    const newItem = {
      id: newId,
      category: categoryVal,
      agent: AGENT_BY_CATEGORY[categoryVal] || "generalista",
      title,
      summary: guidance,
      keywords: finalKeywords,
      example_question: title,
      example_answer: guidance,
      validation_status: validationVal,
      source: sourceVal,
      reviewed_at: nowIso.slice(0, 10),
      deleted_at: null
    };

    const { error } = await supabaseClient
      .from('topics')
      .insert([newItem]);

    if (error) {
      console.error("Erro ao inserir no Supabase:", error);
      showToast("Erro ao salvar no Supabase: " + error.message);
      return;
    }

    await fetchOriginalKnowledge();
    showToast("Novo tópico salvo na nuvem!");
  }

  closeKbForm();
}

async function moveKbToTrash(id) {
  const nowIso = new Date().toISOString();
  const { error } = await supabaseClient
    .from('topics')
    .update({ deleted_at: nowIso })
    .eq('id', id);

  if (error) {
    showToast("Erro ao mover para lixeira: " + error.message);
    return;
  }
  await fetchOriginalKnowledge();
  showToast("Movido para a lixeira");
}

async function restoreKbFromTrash(id) {
  const { error } = await supabaseClient
    .from('topics')
    .update({ deleted_at: null })
    .eq('id', id);

  if (error) {
    showToast("Erro ao restaurar: " + error.message);
    return;
  }
  await fetchOriginalKnowledge();
  showToast("Tópico restaurado");
}

async function deleteKbForever(id) {
  if (!confirm("Excluir este tópico permanentemente?")) return;
  const { error } = await supabaseClient
    .from('topics')
    .delete()
    .eq('id', id);

  if (error) {
    showToast("Erro ao excluir: " + error.message);
    return;
  }
  await fetchOriginalKnowledge();
  showToast("Excluído permanentemente");
}

function exportKbJson() {
  const blob = new Blob([JSON.stringify(knowledge, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "conteudos.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("conteudos.json exportado");
}

function renderLogsDashboard() {
  const totalEl = $("#logTotalCount");
  const fbEl = $("#logFallbackSummary");
  const catBox = $("#logCategoryBreakdown");
  const sentBox = $("#logSentimentBreakdown");
  const tbody = $("#chatLogsTableBody");

  if (!totalEl || !tbody) return;

  const total = chatLogs.length;
  const fallbacks = chatLogs.filter(l => l.isFallback).length;
  totalEl.textContent = total;
  if (fbEl) fbEl.textContent = `${fallbacks} fallback(s) · ${total - fallbacks} atendido(s)`;

  if (!total) {
    if (catBox) catBox.innerHTML = "<p>Nenhuma conversa registrada ainda.</p>";
    if (sentBox) sentBox.innerHTML = "<p>Nenhuma conversa registrada ainda.</p>";
    tbody.innerHTML = '<tr><td colspan="6">Nenhuma interação registrada ainda. Envie uma mensagem no chat ou rode um teste.</td></tr>';
    return;
  }

  const byCat = {};
  const bySent = {};
  chatLogs.forEach(l => {
    const c = (l.category || "geral").toUpperCase();
    const s = l.sentiment || "Neutro / Informativo";
    byCat[c] = (byCat[c] || 0) + 1;
    bySent[s] = (bySent[s] || 0) + 1;
  });

  if (catBox) {
    catBox.innerHTML = Object.entries(byCat)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `<p><strong>${k}:</strong> ${v} (${((v / total) * 100).toFixed(0)}%)</p>`)
      .join("");
  }

  if (sentBox) {
    sentBox.innerHTML = Object.entries(bySent)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `<p><strong>${k}:</strong> ${v} (${((v / total) * 100).toFixed(0)}%)</p>`)
      .join("");
  }

  tbody.innerHTML = chatLogs.slice(0, 25).map(l => {
    const dt = new Date(l.timestamp).toLocaleString("pt-BR");
    const statusBadge = l.isFallback
      ? '<span class="badge-pill badge-sim">Fallback</span>'
      : '<span class="badge-pill badge-ok">Resolvido</span>';
    return `
      <tr>
        <td>${dt}</td>
        <td>${escapeHtml(l.question)}</td>
        <td>${escapeHtml((l.category || "").toUpperCase())}</td>
        <td>${escapeHtml(l.agent)}</td>
        <td>${escapeHtml(l.sentiment)}</td>
        <td>${statusBadge}</td>
      </tr>
    `;
  }).join("");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function render() {
  updateKbCounters();
  const currentActive = activeItems();
  const root = $("#knowledgeCards");

  if (root) {
    root.innerHTML = "";
    const q = norm($("#searchKnowledge")?.value || "");
    const f = $("#filterKnowledge")?.value || "todos";
    const pool = kbTab === "active" ? currentActive : trashedItems();

    const list = pool.filter(x => {
      const guidanceText = x.student_guidance || x.summary || "";
      return (f === "todos" || x.category === f) &&
        (!q || norm(
          x.title + " " + guidanceText + " " + (x.source || "") + " " + (x.keywords || []).join(" ") + " " +
          (knowledge.simulated_answers || []).filter(e => e.item_id === x.id).map(e => e.question + " " + e.answer).join(" ")
        ).includes(q));
    });

    if ($("#knowledgeCount")) $("#knowledgeCount").textContent = list.length;

    if (!list.length) {
      root.innerHTML = `<p>${kbTab === "active" ? "Nenhum tópico encontrado." : "A lixeira está vazia."}</p>`;
    } else {
      list.forEach(x => {
        const guidanceText = x.student_guidance || x.summary || "";
        const a = document.createElement("article");
        a.className = "knowledge-card";

        const top = document.createElement("div");
        top.className = "kb-card-top";

        const small = document.createElement("small");
        small.textContent = ({
          campus: "CAMPUS E VIDA ACADÊMICA",
          financeiro: "FINANCEIRO",
          academico: "ACADÊMICO",
          geral: "ATENDIMENTO GERAL"
        })[x.category] || "GERAL";

        const valBadge = document.createElement("span");
        const vStatus = x.validation_status || "simulado";
        valBadge.className = "badge-pill " + (vStatus === "oficial_validado" ? "badge-ok" : vStatus === "pendente_revisao" ? "badge-pend" : "badge-sim");
        valBadge.textContent = VALIDATION_LABELS[vStatus] || "Simulado";

        top.append(small, valBadge);

        const h = document.createElement("h3");
        h.textContent = x.title;
        const p = document.createElement("p");
        p.textContent = guidanceText;

        const src = document.createElement("div");
        src.className = "kb-source-line";
        src.textContent = `Fonte: ${x.source || "Supabase Cloud"} · Revisão: ${x.reviewed_at || "2026-12-01"}`;

        const em = document.createElement("em");
        em.textContent = kbTab === "trash"
          ? `Na lixeira desde ${new Date(x.deletedAt).toLocaleString("pt-BR")}`
          : (x.status_label || "Sincronizado com Supabase");

        a.append(top, h, p, src, em);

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

        const actions = document.createElement("div");
        actions.className = "kb-card-actions";
        if (kbTab === "active") {
          const editBtn = document.createElement("button");
          editBtn.type = "button";
          editBtn.className = "btn-outline";
          editBtn.textContent = "Editar";
          editBtn.onclick = () => openKbForm(x);

          const trashBtn = document.createElement("button");
          trashBtn.type = "button";
          trashBtn.className = "btn-outline";
          trashBtn.textContent = "Lixeira";
          trashBtn.onclick = () => moveKbToTrash(x.id);

          actions.append(editBtn, trashBtn);
        } else {
          const restoreBtn = document.createElement("button");
          restoreBtn.type = "button";
          restoreBtn.className = "primary";
          restoreBtn.textContent = "Restaurar";
          restoreBtn.onclick = () => restoreKbFromTrash(x.id);

          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "btn-outline";
          delBtn.textContent = "Apagar de vez";
          delBtn.onclick = () => deleteKbForever(x.id);

          actions.append(restoreBtn, delBtn);
        }
        a.append(actions);

        root.append(a);
      });
    }
  }

  const services = $("#serviceCards");
  if (services) {
    services.innerHTML = "";
    currentActive.forEach((x, i) => {
      const a = document.createElement("article");
      const n = document.createElement("span");
      const h = document.createElement("h3");
      const p = document.createElement("p");
      const b = document.createElement("button");
      n.textContent = String(i + 1).padStart(2, "0");
      h.textContent = x.title;
      p.textContent = x.student_guidance || x.summary || "";
      b.textContent = "Testar no chat →";
      b.addEventListener("click", () => ask(x.example_question || x.title));
      a.append(n, h, p, b);
      services.append(a);
    });
  }
}

async function runDiagnosticTest(customQuestion) {
  const input = $("#testQuestion");
  if (typeof customQuestion === "string") input.value = customQuestion;
  const q = input.value.trim();
  const out = $("#testResult");
  out.innerHTML = "";

  if (!q) {
    out.innerHTML = '<small>AVISO DE VALIDAÇÃO</small><p>Por favor, digite uma pergunta ou clique em um dos botões de teste rápido ao lado.</p>';
    input.focus();
    return;
  }

  const r = await resolveAnswer(q, "area-testes");

  out.innerHTML = `
    <small>DIAGNÓSTICO DO MOTOR DE RESPOSTAS</small>
    <div class="diag-badges">
      <span class="diag-badge">${escapeHtml(r.agent)}</span>
      <span class="diag-badge ${r.isFallback ? "warn" : ""}">Confiança: ${escapeHtml(r.confidence)}</span>
      <span class="diag-badge">Sentimento: ${escapeHtml(r.sentiment)}</span>
    </div>
    <p><strong>Categoria detectada:</strong> ${escapeHtml(r.category.toUpperCase())} · ${escapeHtml(r.status)}</p>
    <div class="diag-box">${escapeHtml(r.text)}</div>
  `;
}

const TEST_SUITE = [
  { id: "CT-01", q: "Quando acontecem as provas da A1 e A2?", expectedCat: "campus", expectedSent: "Neutro / Informativo", desc: "Consulta de calendário e provas" },
  { id: "CT-02", q: "Perdi a prova por atestado médico, consigo segunda chamada?", expectedCat: "campus", expectedSent: "Neutro / Informativo", desc: "Solicitação de segunda chamada" },
  { id: "CT-03", q: "Não consigo achar o calendário acadêmico no portal", expectedCat: "campus", expectedSent: "Neutro / Informativo", desc: "Dúvida neutra sem falso alarme de urgência" },
  { id: "CT-04", q: "Onde emito a segunda via do meu boleto?", expectedCat: "financeiro", expectedSent: "Neutro / Informativo", desc: "Segunda via de boleto / PIX" },
  { id: "CT-05", q: "Estou desesperado, meu boleto venceu e perdi o desconto!", expectedCat: "financeiro", expectedSent: "Urgente / Frustrado", desc: "Detecção de urgência/frustração financeira" },
  { id: "CT-06", q: "Como consigo uma declaração de matrícula para estágio?", expectedCat: "academico", expectedSent: "Neutro / Informativo", desc: "Emissão de declaração acadêmica" },
  { id: "CT-07", q: "Quero falar com um atendente humano agora", expectedCat: "geral", expectedSent: "Neutro / Informativo", desc: "Transbordo para atendimento humano" },
  { id: "CT-08", q: "Vocês vendem pizza na cantina hoje?", expectedCat: "geral", expectedSent: "Neutro / Informativo", desc: "Pergunta fora de escopo (Fallback)" }
];

async function runFullTestSuite() {
  const panel = $("#suiteResultPanel");
  const body = $("#suiteResultBody");
  if (!panel || !body) return;
  panel.style.display = "block";

  let passed = 0;
  const rows = [];

  for (const tc of TEST_SUITE) {
    const res = await resolveAnswer(tc.q, "bateria-testes");
    const ok = res.category === tc.expectedCat && res.sentiment === tc.expectedSent;
    if (ok) passed++;
    rows.push(`
      <tr>
        <td><strong>${tc.id}</strong></td>
        <td>${escapeHtml(tc.desc)}<br><small style="color:var(--muted)">"${escapeHtml(tc.q)}"</small></td>
        <td>${tc.expectedCat.toUpperCase()} / ${tc.expectedSent}</td>
        <td>${res.category.toUpperCase()} / ${res.sentiment}</td>
        <td><span class="badge-pill ${ok ? "badge-ok" : "badge-sim"}">${ok ? "PASSOU" : "AJUSTAR"}</span></td>
      </tr>
    `);
  }

  body.innerHTML = `
    <p><strong>Resumo:</strong> ${passed} de ${TEST_SUITE.length} casos aprovados com roteamento e sentimento exatos.</p>
    <div class="table-wrap">
      <table class="log-table">
        <thead>
          <tr>
            <th>Caso</th>
            <th>Cenário / Pergunta</th>
            <th>Esperado</th>
            <th>Obtido</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>${rows.join("")}</tbody>
      </table>
    </div>
  `;
  showToast(`Bateria concluída: ${passed}/${TEST_SUITE.length} aprovados`);
}

// Carrega os tópicos diretamente da tabela 'topics' no Supabase
async function fetchOriginalKnowledge() {
  const { data: topics, error } = await supabaseClient
    .from('topics')
    .select('*');

  if (error) {
    console.error("Erro ao carregar do Supabase:", error);
    throw error;
  }

  const formattedItems = (topics || []).map(t => ({
    ...t,
    deletedAt: t.deleted_at || null,
    student_guidance: t.student_guidance || t.summary || ""
  }));

  const simulatedAnswers = [];
  (topics || []).forEach(t => {
    if (t.example_question && t.example_answer) {
      simulatedAnswers.push({
        item_id: t.id,
        question: t.example_question,
        answer: t.example_answer,
        triggers: t.keywords || []
      });
    }
    if (Array.isArray(t.simulated_answers)) {
      t.simulated_answers.forEach(sa => {
        if (sa && sa.question && sa.answer) {
          simulatedAnswers.push({
            item_id: t.id,
            question: sa.question,
            answer: sa.answer,
            triggers: sa.triggers || t.keywords || []
          });
        }
      });
    }
  });

  knowledge = { items: formattedItems, simulated_answers: simulatedAnswers };
  syncKbStorage();
  render();
}

// ==========================================
// SUPABASE REALTIME (Sincronização em tempo real)
// ==========================================
supabaseClient
  .channel('lumi-realtime')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'topics' },
    () => {
      fetchOriginalKnowledge();
      showToast("Base atualizada em tempo real!");
    }
  )
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'chat_logs' },
    () => {
      fetchLogsFromSupabase();
    }
  )
  .subscribe((status) => {
    const pill = $("#enginePill");
    if (pill && status === 'SUBSCRIBED') {
      pill.textContent = "● Supabase Realtime Ativo";
    }
  });

// ==========================================
// INICIALIZAÇÃO E EVENTOS DA INTERFACE
// ==========================================
document.addEventListener("DOMContentLoaded", async () => {
  await fetchLogsFromSupabase();
  renderLogsDashboard();

  const savedTheme = localStorage.getItem("lumi-theme") || "dark";
  theme(savedTheme);

  // Chat e controles
  const chatForm = $("#chatForm");
  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#chatInput");
      if (input && input.value.trim()) {
        ask(input.value.trim());
        input.value = "";
      }
    });
  }

  const toggleHumanBtn = $("#toggleHumanBtn");
  if (toggleHumanBtn) {
    toggleHumanBtn.addEventListener("click", () => setHumanMode(!humanMode));
  }

  const restartChatBtn = $("#restartChatBtn");
  if (restartChatBtn) {
    restartChatBtn.addEventListener("click", () => restartChat(false));
  }

  // Área de testes
  const runTestBtn = $("#runTest");
  if (runTestBtn) runTestBtn.addEventListener("click", () => runDiagnosticTest());

  const clearTestBtn = $("#clearTest");
  if (clearTestBtn) {
    clearTestBtn.addEventListener("click", () => {
      $("#testQuestion").value = "";
      $("#testResult").innerHTML = "<small>RESULTADO DO DIAGNÓSTICO</small><p>Escreva uma pergunta ao lado para testar.</p>";
    });
  }

  const runAllSuiteBtn = $("#runAllSuiteBtn");
  if (runAllSuiteBtn) runAllSuiteBtn.addEventListener("click", runFullTestSuite);

  // Base de conhecimento
  const newKbBtn = $("#newKbBtn");
  if (newKbBtn) newKbBtn.addEventListener("click", () => openKbForm());

  const kbCancelBtn = $("#kbCancelBtn");
  if (kbCancelBtn) kbCancelBtn.addEventListener("click", closeKbForm);

  const kbSaveBtn = $("#kbSaveBtn");
  if (kbSaveBtn) kbSaveBtn.addEventListener("click", saveKbItem);

  const exportKbBtn = $("#exportKbBtn");
  if (exportKbBtn) exportKbBtn.addEventListener("click", exportKbJson);

  const kbTabActive = $("#kbTabActive");
  if (kbTabActive) {
    kbTabActive.addEventListener("click", () => {
      kbTab = "active";
      kbTabActive.classList.add("active-human");
      $("#kbTabTrash")?.classList.remove("active-human");
      render();
    });
  }

  const kbTabTrash = $("#kbTabTrash");
  if (kbTabTrash) {
    kbTabTrash.addEventListener("click", () => {
      kbTab = "trash";
      kbTabTrash.classList.add("active-human");
      $("#kbTabActive")?.classList.remove("active-human");
      render();
    });
  }

  const kbResetBtn = $("#kbResetBtn");
  if (kbResetBtn) {
    kbResetBtn.addEventListener("click", async () => {
      await fetchOriginalKnowledge();
      showToast("Base recarregada do Supabase");
    });
  }

  const searchKnowledge = $("#searchKnowledge");
  if (searchKnowledge) searchKnowledge.addEventListener("input", render);

  const filterKnowledge = $("#filterKnowledge");
  if (filterKnowledge) filterKnowledge.addEventListener("change", render);

  // Logs no Painel
  const exportLogsBtn = $("#exportLogsBtn");
  if (exportLogsBtn) {
    exportLogsBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(chatLogs, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "lumi-logs.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Logs exportados");
    });
  }

  const clearLogsBtn = $("#clearLogsBtn");
  if (clearLogsBtn) {
    clearLogsBtn.addEventListener("click", async () => {
      await supabaseClient.from('chat_logs').delete().neq('id', 0);
      chatLogs = [];
      try { localStorage.removeItem(LOGS_STORAGE_KEY); } catch (e) {}
      renderLogsDashboard();
      showToast("Logs limpos na nuvem");
    });
  }

  // Menu lateral, temas e atalhos
  const menuBtn = $("#menu");
  if (menuBtn) menuBtn.addEventListener("click", () => $("#sidebar").classList.toggle("open"));

  const lightBtn = $("#light");
  if (lightBtn) lightBtn.addEventListener("click", () => theme("light"));

  const darkBtn = $("#dark");
  if (darkBtn) darkBtn.addEventListener("click", () => theme("dark"));

  all(".nav").forEach(btn => {
    btn.addEventListener("click", () => {
      const page = btn.dataset.page;
      if (page) go(page);
    });
  });

  all("[data-go]").forEach(btn => {
    btn.addEventListener("click", () => {
      const page = btn.dataset.go;
      if (page) go(page);
    });
  });

  all("[data-ask]").forEach(btn => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.ask;
      if (q) ask(q);
    });
  });

  all("[data-test-sample]").forEach(btn => {
    btn.addEventListener("click", () => {
      const q = btn.dataset.testSample;
      runDiagnosticTest(q);
    });
  });

  // Carregamento inicial dos dados do Supabase
  try {
    await fetchOriginalKnowledge();
  } catch (e) {
    console.warn("Erro ao carregar dados iniciais do Supabase:", e);
  }

  restartChat(true);
});
