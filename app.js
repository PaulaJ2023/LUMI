const titles = {
  inicio: "Bem-vindo à LUMI",
  chat: "Converse com a LUMI",
  assuntos: "Assuntos e orientações",
  painel: "Painel e pesquisa",
  agentes: "Agentes da LUMI",
  base: "Base de conhecimento",
  testes: "Área de testes"
};

// Quando conectar ao n8n ou backend de IA, cole a URL do endpoint aqui (ex.: "https://seu-n8n.app/webhook/lumi-chat")
const AI_WEBHOOK_URL = "";
const KB_STORAGE_KEY = "lumi_conteudos_v1";
const LOGS_STORAGE_KEY = "lumi_logs_v1";

let knowledge = { items: [], simulated_answers: [] };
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
  if (/desesper|urgente|perdi|raiva|absurdo|reclam|atrasad|vencid|venceu|reprov|multa|juros/.test(s)) {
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

const AGENT_BY_CATEGORY = {
  campus: "campus",
  financeiro: "financeiro",
  academico: "academico",
  geral: "generalista"
};

const STATUS_BY_CATEGORY = {
  campus: "Especialista Campus · Base editável",
  financeiro: "Especialista Financeiro · Base editável",
  academico: "Especialista Acadêmico · Base editável",
  geral: "Orquestrador · Base editável"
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
    return JSON.parse(localStorage.getItem(LOGS_STORAGE_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function recordInteraction(question, result, origin = "chat") {
  const logs = loadLogs();
  const isFallback = String(result.confidence || "").startsWith("Baixa");
  logs.unshift({
    id: "log-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    timestamp: new Date().toISOString(),
    origin,
    question,
    category: result.category || "geral",
    agent: result.agent || AGENT_NAMES.geral,
    sentiment: result.sentiment || "Neutro / Informativo",
    confidence: result.confidence || "N/A",
    isFallback,
    triggerHuman: Boolean(result.triggerHuman)
  });
  try {
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs.slice(0, 200)));
  } catch (e) {}
  renderTelemetrySummary();
}

function renderTelemetrySummary() {
  const targets = [$("#telemetrySummary"), $("#panelTelemetrySummary")].filter(Boolean);
  if (!targets.length) return;
  const logs = loadLogs();

  if (!logs.length) {
    targets.forEach(box => {
      box.innerHTML = "<p>Nenhuma interação registrada neste navegador ainda. Faça perguntas no chat ou rode testes na Área de testes.</p>";
    });
    return;
  }

  const byCat = { campus: 0, financeiro: 0, academico: 0, geral: 0 };
  const bySent = {};
  let fallbacks = 0;

  logs.forEach(item => {
    byCat[item.category] = (byCat[item.category] || 0) + 1;
    bySent[item.sentiment] = (bySent[item.sentiment] || 0) + 1;
    if (item.isFallback) fallbacks++;
  });

  const sentText = Object.entries(bySent)
    .map(([k, v]) => `${k}: ${v}`)
    .join(" · ");

  const recentRows = logs.slice(0, 5).map(l => {
    const dt = new Date(l.timestamp).toLocaleString("pt-BR", {
      day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"
    });
    return `<li><strong>[${dt} · ${l.origin.toUpperCase()}]</strong> "${l.question}" → <em>${l.category.toUpperCase()}</em> · ${l.sentiment} (${l.confidence})</li>`;
  }).join("");

  const html = `
    <p><strong>Total registrado:</strong> ${logs.length} interações · <strong>Fallbacks:</strong> ${fallbacks}</p>
    <p><strong>Por assunto:</strong> Campus (${byCat.campus}), Financeiro (${byCat.financeiro}), Acadêmico (${byCat.academico}), Geral (${byCat.geral})</p>
    <p><strong>Sentimentos detectados:</strong> ${sentText}</p>
    <ul style="margin:10px 0 0;padding-left:18px;font-size:11px;color:var(--muted);line-height:1.7;">${recentRows}</ul>
  `;

  targets.forEach(box => {
    box.innerHTML = html;
  });
}

function exportLogsJson() {
  const logs = loadLogs();
  const blob = new Blob([JSON.stringify({ exported_at: new Date().toISOString(), total: logs.length, logs }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "lumi-logs-interacoes.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Logs exportados");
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
    return {
      category: matchedCat,
      agent: AGENT_NAMES[matchedCat] || agentName,
      sentiment,
      confidence: bestScore >= 7 ? "Alta (" + bestScore.toFixed(1) + " pts)" : "Média (" + bestScore.toFixed(1) + " pts)",
      status: "Resposta simulada · Base de conhecimento",
      text: bestMatch.sample.answer
    };
  }

  const item = currentActive.find(
    x => x.category === c && (x.keywords || []).some(k => qTokens.includes(stem(norm(k))) || s.includes(norm(k)))
  );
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

async function resolveAnswer(q) {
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
        return {
          category: data.category || category(q),
          agent: data.agent || AGENT_NAMES[data.category || category(q)],
          sentiment: data.sentiment || detectSentiment(q),
          confidence: data.confidence || "IA Conectada",
          status: data.status || "Resposta via IA",
          triggerHuman: Boolean(data.triggerHuman),
          text: data.text || data.answer
        };
      }
    } catch (err) {
      console.warn("Falha ao conectar com AI_WEBHOOK_URL, usando motor local:", err);
    }
  }
  return answerLocal(q);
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
        add(
          "Olá! Aqui é a Camila, da Central de Atendimento ao Aluno. Recebi o histórico da sua conversa com a LUMI. Me conte seu RA ou detalhe o que você precisa resolver para eu te ajudar!",
          "human",
          "Atendente Humana · Chat ao vivo simulado"
        );
      }, 350);
    }
  } else {
    header.classList.remove("human-mode");
    avatar.innerHTML = '<svg viewBox="0 0 32 32"><path d="M27 5C15 6 7 10 6 18c0 4 2 7 6 7 8 0 12-9 15-20ZM5 28c5-7 10-11 17-16"/></svg>';
    name.textContent = "LUMI · Orquestradora";
    status.textContent = AI_WEBHOOK_URL ? "● Online · IA Conectada" : "● Online · Base de conhecimento ativa";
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

async function ask(q) {
  go("chat");
  add(q, "user");

  if (humanMode) {
    replyAsHuman(q);
    return;
  }

  const r = await resolveAnswer(q);
  recordInteraction(q, r, "chat");

  setTimeout(() => {
    if (r.triggerHuman) {
      add(r.text, "bot", r.agent);
      setTimeout(() => setHumanMode(true), 400);
    } else {
      add(r.text, "bot", `${r.agent} · ${r.status}`);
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
  $("#kbKeywordsInput").value = item ? (item.keywords || []).join(", ") : "";
  $("#kbGuidanceInput").value = item ? item.student_guidance : "";
  $("#kbTitleInput").focus();
}

function closeKbForm() {
  const panel = $("#kbFormPanel");
  if (panel) panel.style.display = "none";
}

function saveKbItem() {
  const id = $("#kbEditId").value.trim();
  const title = $("#kbTitleInput").value.trim();
  const categoryVal = $("#kbCategoryInput").value;
  const keywords = $("#kbKeywordsInput").value
    .split(",")
    .map(k => k.trim())
    .filter(Boolean);
  const guidance = $("#kbGuidanceInput").value.trim();

  if (!title || !guidance) {
    showToast("Preencha o título e a orientação.");
    return;
  }

  if (id) {
    knowledge.items = knowledge.items.map(it =>
      it.id === id
        ? {
            ...it,
            title,
            category: categoryVal,
            agent: AGENT_BY_CATEGORY[categoryVal] || "generalista",
            keywords,
            student_guidance: guidance,
            validation_status: it.validation_status || "edited_local",
            last_reviewed: new Date().toISOString().slice(0, 10),
            updatedAt: new Date().toISOString()
          }
        : it
    );
    showToast("Tópico atualizado");
  } else {
    const slug = norm(title).replace(/\s+/g, "-").slice(0, 24) || "topico";
    knowledge.items.unshift({
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      category: categoryVal,
      agent: AGENT_BY_CATEGORY[categoryVal] || "generalista",
      validation_status: "draft_local",
      source_type: "Criado na interface (pendente validação oficial)",
      last_reviewed: new Date().toISOString().slice(0, 10),
      title,
      student_guidance: guidance,
      status_label: STATUS_BY_CATEGORY[categoryVal] || "Base editável",
      example_question: title,
      keywords: keywords.length ? keywords : norm(title).split(" ").filter(Boolean),
      required_sources: ["Fonte oficial a validar"],
      deletedAt: null,
      updatedAt: new Date().toISOString()
    });
    showToast("Novo tópico adicionado");
  }

  syncKbStorage();
  closeKbForm();
  render();
}

function moveKbToTrash(id) {
  knowledge.items = knowledge.items.map(it =>
    it.id === id ? { ...it, deletedAt: new Date().toISOString() } : it
  );
  syncKbStorage();
  render();
  showToast("Movido para a lixeira");
}

function restoreKbFromTrash(id) {
  knowledge.items = knowledge.items.map(it =>
    it.id === id ? { ...it, deletedAt: null, updatedAt: new Date().toISOString() } : it
  );
  syncKbStorage();
  render();
  showToast("Tópico restaurado");
}

function deleteKbForever(id) {
  if (!confirm("Excluir este tópico permanentemente?")) return;
  knowledge.items = knowledge.items.filter(it => it.id !== id);
  syncKbStorage();
  render();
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
  showToast("JSON exportado");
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

    const list = pool.filter(x =>
      (f === "todos" || x.category === f) &&
      (!q || norm(
        x.title + " " + x.student_guidance + " " + (x.keywords || []).join(" ") + " " +
        (knowledge.simulated_answers || []).filter(e => e.item_id === x.id).map(e => e.question + " " + e.answer).join(" ")
      ).includes(q))
    );

    if ($("#knowledgeCount")) $("#knowledgeCount").textContent = list.length;

    if (!list.length) {
      root.innerHTML = `<p>${kbTab === "active" ? "Nenhum tópico encontrado." : "A lixeira está vazia."}</p>`;
    } else {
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
        em.textContent = kbTab === "trash"
          ? `Na lixeira desde ${new Date(x.deletedAt).toLocaleString("pt-BR")}`
          : `${x.status_label || "Base ativa"}${x.last_reviewed ? " · Rev.: " + x.last_reviewed : ""}`;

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
      p.textContent = x.student_guidance;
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

  const r = await resolveAnswer(q);
  recordInteraction(q, r, "teste");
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

async function fetchOriginalKnowledge() {
  const r = await fetch("knowledge-base/conteudos.json");
  if (!r.ok) throw new Error("HTTP " + r.status);
  knowledge = await r.json();
  render();
}

async function load() {
  try {
    const saved = localStorage.getItem(KB_STORAGE_KEY);
    if (saved) {
      knowledge = JSON.parse(saved);
      render();
      return;
    }
  } catch (e) {}

  try {
    await fetchOriginalKnowledge();
  } catch (e) {
    $("#knowledgeCards").innerHTML =
      "<p>Não foi possível carregar <code>knowledge-base/conteudos.json</code>. Inicie o servidor local com <code>python -m http.server 8000</code> e acesse <code>http://localhost:8000</code>.</p>";
  }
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

  $("#newKbBtn")?.addEventListener("click", () => openKbForm(null));
  $("#kbCancelBtn")?.addEventListener("click", closeKbForm);
  $("#kbSaveBtn")?.addEventListener("click", saveKbItem);
  $("#exportKbBtn")?.addEventListener("click", exportKbJson);

  $("#kbTabActive")?.addEventListener("click", () => {
    kbTab = "active";
    $("#kbTabActive").classList.add("active-human");
    $("#kbTabTrash").classList.remove("active-human");
    closeKbForm();
    render();
  });

  $("#kbTabTrash")?.addEventListener("click", () => {
    kbTab = "trash";
    $("#kbTabTrash").classList.add("active-human");
    $("#kbTabActive").classList.remove("active-human");
    closeKbForm();
    render();
  });

  $("#kbResetBtn")?.addEventListener("click", async () => {
    if (!confirm("Descartar alterações locais e recarregar o conteudos.json original?")) return;
    localStorage.removeItem(KB_STORAGE_KEY);
    closeKbForm();
    try {
      await fetchOriginalKnowledge();
      showToast("Base restaurada ao padrão");
    } catch (e) {
      showToast("Erro ao recarregar JSON original");
    }
  });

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

  $("#exportLogsBtn")?.addEventListener("click", exportLogsJson);
  $("#clearLogsBtn")?.addEventListener("click", () => {
    if (!confirm("Limpar o histórico local de interações deste navegador?")) return;
    localStorage.removeItem(LOGS_STORAGE_KEY);
    renderTelemetrySummary();
    showToast("Logs limpos");
  });

  renderTelemetrySummary();
  load();
});
