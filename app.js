// Configuração do Supabase (Substitua pelos seus dados reais do painel)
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

// Endpoint opcional para conectar n8n / backend de IA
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
  $("#light").setAttribute("aria-pressed", String(t === "light"));
  $("#dark").setAttribute("aria-pressed", String(t === "dark"));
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

function loadLogs() {
  try {
    const raw = localStorage.getItem(LOGS_STORAGE_KEY);
    chatLogs = raw ? JSON.parse(raw) : [];
  } catch (e) {
    chatLogs = [];
  }
}

function saveLogEntry(entry) {
  chatLogs.unshift({
    id: Date.now(),
    timestamp: new Date().toISOString(),
    ...entry
  });
  if (chatLogs.length > 200) chatLogs = chatLogs.slice(0, 200);
  try { localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(chatLogs)); } catch (e) {}
  renderLogsDashboard();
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
    const valTag = VALIDATION_LABELS[bestMatch.owner?.validation_status] || "Simulado (
