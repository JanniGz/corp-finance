(function () {
  const STORAGE_KEY = "pmba6003_prep_v1";
  const LETTERS = ["A", "B", "C", "D", "E"];
  const EXAM_DATE = new Date("2026-12-19T14:00:00+08:00");

  const defaultState = {
    theme: "light",
    practiceAnswers: {}, // { qId: selectedIndex }
    eliminated: {},      // { qId: [idx, ...] }
    flagged: [],         // [qId, ...]
    mockHistory: []      // [{ date, score, total, pct, durationSec, mode, topicStats }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        practiceAnswers: parsed.practiceAnswers || {},
        eliminated: parsed.eliminated || {},
        flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : []
      };
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  const QUESTIONS = window.CF_QUESTIONS || [];
  const TOPICS = window.CF_TOPICS || [];
  const Q_MAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
  const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

  // Runtime state
  let activeTab = "dashboard";
  let filteredIds = QUESTIONS.map((q) => q.id);
  let practiceIndex = 0;

  let mockSession = null; // { questions, answers, eliminated, flagged, currentIdx, remainingSec, totalSec, paused, timerId, finished, mode }

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const toast = $("#app-toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toast._tid);
    toast._tid = setTimeout(() => toast.classList.add("hidden"), 2400);
  }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Copied Excel formula to clipboard"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied Excel formula to clipboard");
    } catch (_) {
      showToast("Copy failed — select formula manually");
    }
    document.body.removeChild(ta);
  }
  window.CF_APP_COPY = copyText;

  // Theme & Countdown
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    $("#theme-icon").textContent = state.theme === "dark" ? "☀" : "☾";
  }

  function updateCountdown() {
    const now = new Date();
    const diffMs = EXAM_DATE - now;
    const el = $("#countdown-text");
    if (diffMs <= 0) {
      el.textContent = "Exam Window: Dec 19, 2:00 PM";
      return;
    }
    const days = Math.floor(diffMs / 86400000);
    const hrs = Math.floor((diffMs % 86400000) / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    el.textContent = `Exam in ${days}d ${hrs}h ${mins}m`;
  }

  // Tab Navigation
  function switchTab(tab) {
    activeTab = tab;
    $$(".nav-tab").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tab));
    $$(".view-section").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${tab}`));
    if (tab === "dashboard") renderDashboard();
    if (tab === "practice") renderPractice();
    if (tab === "reference") renderReference();
  }

  // Dashboard
  function renderDashboard() {
    const total = QUESTIONS.length;
    const answeredEntries = Object.entries(state.practiceAnswers).filter(([id]) => Q_MAP[id]);
    const attempted = answeredEntries.length;
    const correctCount = answeredEntries.filter(([id, ans]) => Q_MAP[id].answer === ans).length;
    const mistakesCount = attempted - correctCount;

    $("#kpi-total-qs").textContent = total;
    $("#kpi-attempted").textContent = attempted;
    $("#kpi-coverage").textContent = total ? `${Math.round((attempted / total) * 100)}%` : "0%";
    $("#kpi-accuracy").textContent = attempted ? `${Math.round((correctCount / attempted) * 100)}%` : "—";
    $("#kpi-correct-count").textContent = correctCount;
    $("#kpi-flagged-count").textContent = state.flagged.length;
    $("#dash-mistake-count").textContent = mistakesCount;

    if (state.mockHistory.length > 0) {
      const best = Math.max(...state.mockHistory.map((m) => m.pct));
      $("#kpi-best-mock").textContent = `${best}%`;
      $("#kpi-mock-count").textContent = `${state.mockHistory.length} completed mock${state.mockHistory.length > 1 ? "s" : ""}`;
    } else {
      $("#kpi-best-mock").textContent = "—";
      $("#kpi-mock-count").textContent = "No timed mocks yet";
    }

    // Topic breakdown
    const topicContainer = $("#topic-mastery-list");
    topicContainer.innerHTML = TOPICS.map((t) => {
      const tQs = QUESTIONS.filter((q) => q.topic === t.id);
      const tAtt = tQs.filter((q) => state.practiceAnswers[q.id] !== undefined);
      const tCor = tAtt.filter((q) => state.practiceAnswers[q.id] === q.answer);
      const masteryPct = tQs.length ? Math.round((tCor.length / tQs.length) * 100) : 0;
      const accStr = tAtt.length ? `${Math.round((tCor.length / tAtt.length) * 100)}% acc` : "not started";
      return `
        <button type="button" class="topic-row" data-jump-topic="${t.id}">
          <div class="topic-row-top">
            <span class="topic-name">${escHtml(t.name)}</span>
            <span class="topic-stats">${tCor.length}/${tQs.length} mastered · ${accStr}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${masteryPct}%"></div>
          </div>
        </button>`;
    }).join("");

    // Mock history
    const histEl = $("#mock-history-list");
    if (state.mockHistory.length === 0) {
      histEl.innerHTML = `<div class="empty-state-sm">Complete a timed mock exam to track your 33-question readiness here.</div>`;
    } else {
      histEl.innerHTML = state.mockHistory.slice(0, 6).map((m) => {
        const d = new Date(m.date);
        const mins = Math.round((m.durationSec || 0) / 60);
        return `
          <div class="mock-history-item">
            <div>
              <strong>${m.mode === "sprint" ? "15-Q Sprint" : "33-Q Final Mock"}</strong>
              <span class="muted-small"> · ${d.toLocaleDateString()} · ${mins} min</span>
            </div>
            <div><strong>${m.score}/${m.total} (${m.pct}%)</strong></div>
          </div>`;
      }).join("");
    }
  }

  // Practice Filters
  function populateTopicSelect() {
    const sel = $("#filter-topic");
    sel.innerHTML = `<option value="ALL">All Topics (${QUESTIONS.length})</option>` +
      TOPICS.map((t) => {
        const count = QUESTIONS.filter((q) => q.topic === t.id).length;
        return `<option value="${t.id}">${escHtml(t.name)} (${count})</option>`;
      }).join("");
  }

  function applyPracticeFilters(preserveCurrentId = false) {
    const prevId = preserveCurrentId ? filteredIds[practiceIndex] : null;
    const topic = $("#filter-topic").value;
    const source = $("#filter-source").value;
    const type = $("#filter-type").value;
    const diff = $("#filter-difficulty").value;
    const status = $("#filter-status").value;
    const search = $("#filter-search").value.trim().toLowerCase();
    const shuffle = $("#practice-shuffle-toggle").checked;

    let list = QUESTIONS.filter((q) => {
      if (topic !== "ALL" && q.topic !== topic) return false;
      if (source !== "ALL" && q.source !== source) return false;
      if (type !== "ALL" && q.type !== type) return false;
      if (diff !== "ALL" && q.difficulty !== diff) return false;

      const ans = state.practiceAnswers[q.id];
      const isFlagged = state.flagged.includes(q.id);
      if (status === "UNANSWERED" && ans !== undefined) return false;
      if (status === "MISSED" && (ans === undefined || ans === q.answer)) return false;
      if (status === "CORRECT" && ans !== q.answer) return false;
      if (status === "FLAGGED" && !isFlagged) return false;

      if (search) {
        const hay = [
          q.id, q.question, q.explanation, q.formula || "", q.excelFormula || "",
          q.source, ...(q.statements || []), ...q.options
        ].join(" ").toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (shuffle) {
      list = [...list].sort(() => Math.random() - 0.5);
    }

    filteredIds = list.map((q) => q.id);
    if (prevId && filteredIds.includes(prevId)) {
      practiceIndex = filteredIds.indexOf(prevId);
    } else {
      practiceIndex = 0;
    }
    renderPractice();
  }

  function renderQuestionBody(q, userChoice, elimArr, showSolution, isFlagged) {
    const tName = TOPIC_MAP[q.topic] ? TOPIC_MAP[q.topic].shortName : q.topic;
    const officialTag = q.source === "Final Exam Sample"
      ? `<span class="tag tag-official">Official Exam Sample</span>`
      : `<span class="tag">${escHtml(q.source)}</span>`;

    const statementsHtml = q.statements && q.statements.length
      ? `<ul class="q-statements">${q.statements.map((s) => `<li>${escHtml(s)}</li>`).join("")}</ul>`
      : "";

    const tableHtml = q.table
      ? `<div class="cf-table-wrap"><table class="cf-table">
          <thead><tr>${q.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>${q.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`
      : "";

    const optionsHtml = q.options.map((opt, idx) => {
      const classes = ["option-btn"];
      if (elimArr.includes(idx)) classes.push("eliminated");
      if (showSolution) {
        if (idx === q.answer) classes.push("correct");
        else if (userChoice === idx) classes.push("wrong");
      } else if (userChoice === idx) {
        classes.push("selected");
      }
      return `
        <button type="button" class="${classes.join(" ")}" data-opt-idx="${idx}" title="Click to select · Right-click to strike out">
          <span class="option-letter">${LETTERS[idx]}</span>
          <span class="option-text">${escHtml(opt)}</span>
        </button>`;
    }).join("");

    let solutionHtml = "";
    if (showSolution && userChoice !== undefined) {
      const isRight = userChoice === q.answer;
      solutionHtml = `
        <div class="explanation-box ${isRight ? "is-correct" : "is-wrong"}">
          <div class="exp-status ${isRight ? "ok" : "bad"}">
            ${isRight ? `✓ Correct (${LETTERS[q.answer]})` : `✕ Incorrect — You chose ${LETTERS[userChoice]}; Correct answer is ${LETTERS[q.answer]}`}
          </div>
          <div class="exp-body">${escHtml(q.explanation)}</div>
          ${q.formula ? `<div class="formula-pill"><strong>Formula:</strong> <span class="mono">${escHtml(q.formula)}</span></div>` : ""}
          ${q.excelFormula ? `<div class="excel-pill"><span><strong>Excel:</strong> <code class="excel-code">${escHtml(q.excelFormula)}</code></span><button type="button" class="btn btn-outline btn-sm copy-excel-btn" data-copy="${escHtml(q.excelFormula)}">Copy Excel</button></div>` : ""}
          ${q.examTip ? `<div class="tip-callout"><strong>Exam Tip:</strong> ${escHtml(q.examTip)}</div>` : ""}
        </div>`;
    }

    return `
      <div class="q-header-meta">
        <div class="tag-row">
          <span class="tag tag-navy">${escHtml(q.id)}</span>
          <span class="tag tag-gold">${escHtml(tName)}</span>
          ${officialTag}
          <span class="tag">${escHtml(q.type)} · ${escHtml(q.difficulty)}</span>
        </div>
        <button type="button" class="btn btn-outline btn-sm flag-btn" data-flag-id="${escHtml(q.id)}">
          ${isFlagged ? "★ Flagged" : "☆ Flag"}
        </button>
      </div>
      <p class="q-stem">${escHtml(q.question)}</p>
      ${statementsHtml}
      ${tableHtml}
      <div class="options-list">${optionsHtml}</div>
      ${solutionHtml}
    `;
  }

  function renderPractice() {
    const stage = $("#practice-stage");
    const nav = $("#practice-navigator");
    $("#practice-match-count").textContent = `${filteredIds.length} question${filteredIds.length === 1 ? "" : "s"} matching`;

    if (filteredIds.length === 0) {
      stage.innerHTML = `
        <div style="text-align:center; padding: 2.5rem 1rem;">
          <h3>No questions match these filters</h3>
          <p class="muted">Try clearing one or more filters to view questions.</p>
          <button type="button" class="btn btn-primary" id="empty-reset-filters-btn">Reset All Filters</button>
        </div>`;
      nav.innerHTML = "";
      $("#practice-nav-summary").textContent = "0 / 0";
      const emptyBtn = $("#empty-reset-filters-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetPracticeFilters);
      return;
    }

    if (practiceIndex >= filteredIds.length) practiceIndex = 0;
    const qId = filteredIds[practiceIndex];
    const q = Q_MAP[qId];
    const userChoice = state.practiceAnswers[qId];
    const elimArr = state.eliminated[qId] || [];
    const isFlagged = state.flagged.includes(qId);

    stage.innerHTML = renderQuestionBody(q, userChoice, elimArr, userChoice !== undefined, isFlagged) + `
      <div class="q-footer-nav">
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn btn-outline btn-sm" id="p-prev-btn" ${practiceIndex === 0 ? "disabled" : ""}>← Previous</button>
          <button type="button" class="btn btn-primary btn-sm" id="p-next-btn" ${practiceIndex >= filteredIds.length - 1 ? "disabled" : ""}>Next →</button>
        </div>
        <div style="display:flex; gap:0.5rem; align-items:center;">
          ${userChoice !== undefined ? `<button type="button" class="btn btn-outline btn-sm" id="p-retry-btn">Clear Answer</button>` : ""}
          <span class="muted-small">Question ${practiceIndex + 1} of ${filteredIds.length}</span>
        </div>
      </div>`;

    $("#practice-nav-summary").textContent = `${practiceIndex + 1} / ${filteredIds.length}`;
    nav.innerHTML = filteredIds.map((id, i) => {
      const qItem = Q_MAP[id];
      const ans = state.practiceAnswers[id];
      const cls = ["nav-cell"];
      if (i === practiceIndex) cls.push("current");
      if (ans !== undefined) cls.push(ans === qItem.answer ? "correct" : "wrong");
      if (state.flagged.includes(id)) cls.push("flagged");
      return `<button type="button" class="${cls.join(" ")}" data-nav-idx="${i}">${i + 1}</button>`;
    }).join("");
  }

  function resetPracticeFilters() {
    $("#filter-topic").value = "ALL";
    $("#filter-source").value = "ALL";
    $("#filter-type").value = "ALL";
    $("#filter-difficulty").value = "ALL";
    $("#filter-status").value = "ALL";
    $("#filter-search").value = "";
    $("#practice-shuffle-toggle").checked = false;
    applyPracticeFilters(false);
  }

  // Mock Exam Engine
  function pickStratifiedQuestions(count, mixMode) {
    let pool = [...QUESTIONS];
    if (mixMode === "fresh") {
      pool.sort((a, b) => {
        const aSeen = state.practiceAnswers[a.id] !== undefined ? 1 : 0;
        const bSeen = state.practiceAnswers[b.id] !== undefined ? 1 : 0;
        return aSeen - bSeen || Math.random() - 0.5;
      });
    } else if (mixMode === "quant") {
      pool.sort((a, b) => {
        const aScore = a.type === "Conceptual" ? 1 : 0;
        const bScore = b.type === "Conceptual" ? 1 : 0;
        return aScore - bScore || Math.random() - 0.5;
      });
    } else {
      // Balanced: shuffle within topics, ensure official sample questions are represented
      pool.sort(() => Math.random() - 0.5);
    }

    const quotas = count === 33
      ? { L1: 4, L2: 9, L3: 7, L4: 6, L5: 4, EXCEL: 3 }
      : { L1: 2, L2: 4, L3: 3, L4: 3, L5: 2, EXCEL: 1 };

    const picked = [];
    const used = new Set();

    for (const [tid, quota] of Object.entries(quotas)) {
      const candidates = pool.filter((q) => q.topic === tid && !used.has(q.id));
      for (let i = 0; i < Math.min(quota, candidates.length); i++) {
        picked.push(candidates[i]);
        used.add(candidates[i].id);
      }
    }

    for (const q of pool) {
      if (picked.length >= count) break;
      if (!used.has(q.id)) {
        picked.push(q);
        used.add(q.id);
      }
    }

    return picked.sort(() => Math.random() - 0.5);
  }

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function startMockExam(count, minutes, mode) {
    const selected = pickStratifiedQuestions(count, mode);
    if (mockSession && mockSession.timerId) clearInterval(mockSession.timerId);

    mockSession = {
      questions: selected,
      answers: {},
      eliminated: {},
      flagged: new Set(),
      currentIdx: 0,
      remainingSec: minutes * 60,
      totalSec: minutes * 60,
      paused: false,
      finished: false,
      mode: count === 15 ? "sprint" : "full",
      timerId: null
    };

    mockSession.timerId = setInterval(() => {
      if (!mockSession || mockSession.paused || mockSession.finished) return;
      mockSession.remainingSec--;
      updateMockTimerUI();
      if (mockSession.remainingSec <= 0) {
        finishMockExam(true);
      }
    }, 1000);

    $("#mock-lobby").classList.add("hidden");
    $("#mock-report").classList.add("hidden");
    $("#mock-active").classList.remove("hidden");
    $("#mock-title-label").textContent = count === 15 ? "Quick Sprint Simulation (15 Questions)" : "Final Exam Simulation (33 Questions)";
    renderMockActive();
  }

  function updateMockTimerUI() {
    if (!mockSession) return;
    const el = $("#mock-timer-display");
    el.textContent = formatTimer(mockSession.remainingSec);
    el.classList.toggle("low-time", mockSession.remainingSec <= 600);
  }

  function renderMockActive() {
    if (!mockSession) return;
    const q = mockSession.questions[mockSession.currentIdx];
    const total = mockSession.questions.length;
    const answeredCount = Object.keys(mockSession.answers).length;

    $("#mock-answered-counter").textContent = `${answeredCount} / ${total} answered`;
    $("#mock-palette-meta").textContent = `${mockSession.flagged.size} flagged`;
    updateMockTimerUI();

    const userChoice = mockSession.answers[q.id];
    const elimArr = mockSession.eliminated[q.id] || [];
    const isFlagged = mockSession.flagged.has(q.id);

    $("#mock-stage").innerHTML = renderQuestionBody(q, userChoice, elimArr, false, isFlagged) + `
      <div class="q-footer-nav">
        <div style="display:flex; gap:0.5rem;">
          <button type="button" class="btn btn-outline btn-sm" id="m-prev-btn" ${mockSession.currentIdx === 0 ? "disabled" : ""}>← Previous</button>
          <button type="button" class="btn btn-primary btn-sm" id="m-next-btn" ${mockSession.currentIdx >= total - 1 ? "disabled" : ""}>Next →</button>
        </div>
        <span class="muted-small">Question ${mockSession.currentIdx + 1} of ${total} (Grading deferred until Submit)</span>
      </div>`;

    $("#mock-navigator").innerHTML = mockSession.questions.map((item, i) => {
      const cls = ["nav-cell"];
      if (i === mockSession.currentIdx) cls.push("current");
      if (mockSession.answers[item.id] !== undefined) cls.push("answered");
      if (mockSession.flagged.has(item.id)) cls.push("flagged");
      return `<button type="button" class="${cls.join(" ")}" data-mock-nav="${i}">${i + 1}</button>`;
    }).join("");
  }

  function finishMockExam(autoTimeUp = false) {
    if (!mockSession || mockSession.finished) return;
    if (!autoTimeUp) {
      const unanswered = mockSession.questions.length - Object.keys(mockSession.answers).length;
      if (unanswered > 0 && !window.confirm(`You still have ${unanswered} unanswered question(s). Submit exam now?`)) {
        return;
      }
    }
    mockSession.finished = true;
    clearInterval(mockSession.timerId);

    const qs = mockSession.questions;
    let score = 0;
    const topicBreakdown = {};
    TOPICS.forEach((t) => { topicBreakdown[t.id] = { total: 0, correct: 0 }; });

    qs.forEach((q) => {
      const ans = mockSession.answers[q.id];
      topicBreakdown[q.topic].total++;
      if (ans === q.answer) {
        score++;
        topicBreakdown[q.topic].correct++;
      }
      // Also record in practiceAnswers if not yet answered so mistake drill captures missed mock items
      if (ans !== undefined) {
        state.practiceAnswers[q.id] = ans;
      }
    });

    const total = qs.length;
    const pct = Math.round((score / total) * 100);
    const elapsedSec = mockSession.totalSec - mockSession.remainingSec;

    state.mockHistory.unshift({
      date: new Date().toISOString(),
      score,
      total,
      pct,
      durationSec: elapsedSec,
      mode: mockSession.mode
    });
    state.mockHistory = state.mockHistory.slice(0, 15);
    saveState();

    $("#mock-active").classList.add("hidden");
    const reportEl = $("#mock-report");
    reportEl.classList.remove("hidden");

    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;

    reportEl.innerHTML = `
      <div class="card" style="margin-bottom:1.1rem;">
        <div class="card-header">
          <div>
            <span class="tag tag-gold">${autoTimeUp ? "Time Expired · Auto-Submitted" : "Exam Submitted"}</span>
            <h2 style="margin-top:0.4rem;">Mock Exam Score Report: ${score} / ${total} (${pct}%)</h2>
            <p class="card-sub">Time used: ${mins}m ${secs}s · Missed questions have been saved to your Mistake Drill.</p>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-gold" id="mock-retake-btn">New Mock Exam</button>
            <button type="button" class="btn btn-outline" id="mock-back-dash-btn">Back to Dashboard</button>
          </div>
        </div>
        <div class="cf-table-wrap">
          <table class="cf-table">
            <thead><tr><th>Topic</th><th>Correct</th><th>Total</th><th>Accuracy</th></tr></thead>
            <tbody>
              ${TOPICS.map((t) => {
                const st = topicBreakdown[t.id];
                if (!st.total) return "";
                const tp = Math.round((st.correct / st.total) * 100);
                return `<tr><td>${escHtml(t.name)}</td><td>${st.correct}</td><td>${st.total}</td><td><strong>${tp}%</strong></td></tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2>Full Question-by-Question Review</h2>
            <p class="card-sub">Inspect every question, your selected answer, and the worked derivation</p>
          </div>
        </div>
        <div style="display:grid; gap:1.2rem;">
          ${qs.map((q, idx) => {
            const ans = mockSession.answers[q.id];
            const isRight = ans === q.answer;
            return `
              <div style="border:1px solid var(--border); border-radius:10px; padding:1rem; background:var(--surface-alt);">
                <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;">
                  <strong>#${idx + 1} · ${escHtml(q.id)} (${escHtml(q.source)})</strong>
                  <span class="tag ${isRight ? "tag-official" : ""}" style="${!isRight ? "background:var(--danger-bg);color:var(--danger);" : ""}">
                    ${ans === undefined ? "Unanswered" : isRight ? "Correct" : `Missed (Chose ${LETTERS[ans]})`} · Ans: ${LETTERS[q.answer]}
                  </span>
                </div>
                <p style="margin:0 0 0.5rem;">${escHtml(q.question)}</p>
                <div class="exp-body" style="font-size:0.86rem; color:var(--text-muted);">${escHtml(q.explanation)}</div>
                ${q.excelFormula ? `<div class="excel-pill" style="margin-top:0.5rem;"><code class="excel-code">${escHtml(q.excelFormula)}</code></div>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>`;

    $("#mock-retake-btn").addEventListener("click", () => {
      $("#mock-report").classList.add("hidden");
      $("#mock-lobby").classList.remove("hidden");
    });
    $("#mock-back-dash-btn").addEventListener("click", () => {
      $("#mock-report").classList.add("hidden");
      $("#mock-lobby").classList.remove("hidden");
      switchTab("dashboard");
    });
  }

  // Reference Sheet
  function renderReference() {
    const query = ($("#ref-search-input").value || "").trim().toLowerCase();
    const mount = $("#reference-content");
    const sections = (window.CF_REFERENCE && window.CF_REFERENCE.sections) || [];

    const blocks = sections.map((sec) => {
      const items = (sec.items || []).filter((item) => {
        if (!query) return true;
        return (item.title + " " + item.formula + " " + item.notes + " " + sec.title).toLowerCase().includes(query);
      });
      const tableMatches = sec.table && (!query || sec.title.toLowerCase().includes(query) ||
        JSON.stringify(sec.table).toLowerCase().includes(query));

      if (items.length === 0 && !tableMatches) return "";

      const itemsHtml = items.length
        ? `<div class="ref-grid">${items.map((it) => `
            <div class="ref-item">
              <div class="ref-item-title">${escHtml(it.title)}</div>
              <div class="ref-item-formula">${escHtml(it.formula)}</div>
              <div class="ref-item-notes">${escHtml(it.notes)}</div>
            </div>`).join("")}</div>`
        : "";

      const tableHtml = tableMatches
        ? `<div class="cf-table-wrap"><table class="cf-table">
            <thead><tr>${sec.table.headers.map((h) => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
            <tbody>${sec.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>`
        : "";

      return `<div class="card ref-card"><h3>${escHtml(sec.title)}</h3>${itemsHtml}${tableHtml}</div>`;
    }).filter(Boolean);

    mount.innerHTML = blocks.length
      ? blocks.join("")
      : `<div class="card"><p class="muted">No formulas or terms match "${escHtml(query)}".</p></div>`;
  }

  // Event Binding
  function bindEvents() {
    $("#brand-home-btn").addEventListener("click", () => switchTab("dashboard"));
    $$(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    $("#theme-toggle-btn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Calculator Drawer
    const openDrawer = () => {
      $("#calc-drawer-backdrop").classList.remove("hidden");
      $("#calc-drawer").classList.remove("hidden");
    };
    const closeDrawer = () => {
      $("#calc-drawer-backdrop").classList.add("hidden");
      $("#calc-drawer").classList.add("hidden");
    };
    $("#open-calc-drawer-btn").addEventListener("click", openDrawer);
    $("#close-calc-drawer-btn").addEventListener("click", closeDrawer);
    $("#calc-drawer-backdrop").addEventListener("click", closeDrawer);

    // Dashboard buttons
    $("#dash-start-mock-btn").addEventListener("click", () => {
      switchTab("mock");
      startMockExam(33, 180, "balanced");
    });
    $("#dash-practice-official-btn").addEventListener("click", () => {
      resetPracticeFilters();
      $("#filter-source").value = "Final Exam Sample";
      applyPracticeFilters(false);
      switchTab("practice");
    });
    $("#dash-drill-mistakes-btn").addEventListener("click", () => {
      resetPracticeFilters();
      $("#filter-status").value = "MISSED";
      applyPracticeFilters(false);
      switchTab("practice");
    });
    $("#dash-browse-all-btn").addEventListener("click", () => {
      resetPracticeFilters();
      switchTab("practice");
    });
    $("#dash-go-tutorials-btn").addEventListener("click", () => {
      resetPracticeFilters();
      $("#filter-source").value = "Tutorial 3";
      applyPracticeFilters(false);
      switchTab("practice");
    });
    $("#dash-go-excel-btn").addEventListener("click", () => {
      resetPracticeFilters();
      $("#filter-type").value = "Excel";
      applyPracticeFilters(false);
      switchTab("practice");
    });
    $("#dash-go-cheatsheet-btn").addEventListener("click", () => switchTab("reference"));

    $("#topic-mastery-list").addEventListener("click", (e) => {
      const row = e.target.closest("[data-jump-topic]");
      if (!row) return;
      resetPracticeFilters();
      $("#filter-topic").value = row.dataset.jumpTopic;
      applyPracticeFilters(false);
      switchTab("practice");
    });

    $("#export-progress-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "pmba6003_exam_progress.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progress exported");
    });

    $("#reset-progress-btn").addEventListener("click", () => {
      if (!window.confirm("Reset all saved practice answers, flags, and mock history?")) return;
      const keepTheme = state.theme;
      state = structuredClone(defaultState);
      state.theme = keepTheme;
      saveState();
      renderDashboard();
      showToast("Progress reset");
    });

    // Practice filters
    ["#filter-topic", "#filter-source", "#filter-type", "#filter-difficulty", "#filter-status", "#practice-shuffle-toggle"].forEach((sel) => {
      $(sel).addEventListener("change", () => applyPracticeFilters(false));
    });
    $("#filter-search").addEventListener("input", () => applyPracticeFilters(false));
    $("#practice-clear-filters-btn").addEventListener("click", resetPracticeFilters);

    // Practice Stage delegation
    $("#practice-stage").addEventListener("click", (e) => {
      const qId = filteredIds[practiceIndex];
      if (!qId) return;

      const optBtn = e.target.closest(".option-btn");
      if (optBtn) {
        const idx = parseInt(optBtn.dataset.optIdx, 10);
        state.practiceAnswers[qId] = idx;
        saveState();
        renderPractice();
        return;
      }

      const flagBtn = e.target.closest(".flag-btn");
      if (flagBtn) {
        const i = state.flagged.indexOf(qId);
        if (i >= 0) state.flagged.splice(i, 1);
        else state.flagged.push(qId);
        saveState();
        renderPractice();
        return;
      }

      const copyBtn = e.target.closest(".copy-excel-btn");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy);
        return;
      }

      if (e.target.id === "p-prev-btn" && practiceIndex > 0) {
        practiceIndex--;
        renderPractice();
      } else if (e.target.id === "p-next-btn" && practiceIndex < filteredIds.length - 1) {
        practiceIndex++;
        renderPractice();
      } else if (e.target.id === "p-retry-btn") {
        delete state.practiceAnswers[qId];
        saveState();
        renderPractice();
      }
    });

    $("#practice-stage").addEventListener("contextmenu", (e) => {
      const optBtn = e.target.closest(".option-btn");
      if (!optBtn) return;
      e.preventDefault();
      const qId = filteredIds[practiceIndex];
      const idx = parseInt(optBtn.dataset.optIdx, 10);
      const arr = state.eliminated[qId] || [];
      const pos = arr.indexOf(idx);
      if (pos >= 0) arr.splice(pos, 1);
      else arr.push(idx);
      state.eliminated[qId] = arr;
      saveState();
      renderPractice();
    });

    $("#practice-navigator").addEventListener("click", (e) => {
      const cell = e.target.closest("[data-nav-idx]");
      if (!cell) return;
      practiceIndex = parseInt(cell.dataset.navIdx, 10);
      renderPractice();
    });

    // Mock Lobby & Active
    $("#start-full-mock-btn").addEventListener("click", () => {
      const mix = document.querySelector('input[name="mock-mix"]:checked')?.value || "balanced";
      startMockExam(33, 180, mix);
    });
    $("#start-sprint-mock-btn").addEventListener("click", () => startMockExam(15, 60, "balanced"));

    $("#mock-pause-btn").addEventListener("click", () => {
      if (!mockSession) return;
      mockSession.paused = !mockSession.paused;
      $("#mock-pause-btn").textContent = mockSession.paused ? "Resume" : "Pause";
    });
    $("#mock-submit-btn").addEventListener("click", () => finishMockExam(false));
    $("#mock-quit-btn").addEventListener("click", () => {
      if (!window.confirm("Exit this mock exam without saving a score?")) return;
      clearInterval(mockSession.timerId);
      mockSession = null;
      $("#mock-active").classList.add("hidden");
      $("#mock-lobby").classList.remove("hidden");
    });

    $("#mock-stage").addEventListener("click", (e) => {
      if (!mockSession) return;
      const q = mockSession.questions[mockSession.currentIdx];

      const optBtn = e.target.closest(".option-btn");
      if (optBtn) {
        mockSession.answers[q.id] = parseInt(optBtn.dataset.optIdx, 10);
        renderMockActive();
        return;
      }

      const flagBtn = e.target.closest(".flag-btn");
      if (flagBtn) {
        if (mockSession.flagged.has(q.id)) mockSession.flagged.delete(q.id);
        else mockSession.flagged.add(q.id);
        renderMockActive();
        return;
      }

      if (e.target.id === "m-prev-btn" && mockSession.currentIdx > 0) {
        mockSession.currentIdx--;
        renderMockActive();
      } else if (e.target.id === "m-next-btn" && mockSession.currentIdx < mockSession.questions.length - 1) {
        mockSession.currentIdx++;
        renderMockActive();
      }
    });

    $("#mock-stage").addEventListener("contextmenu", (e) => {
      if (!mockSession) return;
      const optBtn = e.target.closest(".option-btn");
      if (!optBtn) return;
      e.preventDefault();
      const q = mockSession.questions[mockSession.currentIdx];
      const idx = parseInt(optBtn.dataset.optIdx, 10);
      const arr = mockSession.eliminated[q.id] || [];
      const pos = arr.indexOf(idx);
      if (pos >= 0) arr.splice(pos, 1);
      else arr.push(idx);
      mockSession.eliminated[q.id] = arr;
      renderMockActive();
    });

    $("#mock-navigator").addEventListener("click", (e) => {
      if (!mockSession) return;
      const cell = e.target.closest("[data-mock-nav]");
      if (!cell) return;
      mockSession.currentIdx = parseInt(cell.dataset.mockNav, 10);
      renderMockActive();
    });

    // Reference search & print
    $("#ref-search-input").addEventListener("input", renderReference);
    $("#print-cheat-sheet-btn").addEventListener("click", () => window.print());

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (["INPUT", "SELECT", "TEXTAREA"].includes(tag)) return;
      if (activeTab !== "practice" && !(activeTab === "mock" && mockSession && !mockSession.finished)) return;

      const key = e.key.toUpperCase();
      const letterIdx = LETTERS.indexOf(key);
      const numIdx = ["1", "2", "3", "4", "5"].indexOf(key);
      const chosenIdx = letterIdx >= 0 ? letterIdx : numIdx;

      if (activeTab === "practice" && filteredIds.length > 0) {
        const qId = filteredIds[practiceIndex];
        if (chosenIdx >= 0) {
          state.practiceAnswers[qId] = chosenIdx;
          saveState();
          renderPractice();
        } else if (e.key === "ArrowRight" || key === "N") {
          if (practiceIndex < filteredIds.length - 1) { practiceIndex++; renderPractice(); }
        } else if (e.key === "ArrowLeft" || key === "P") {
          if (practiceIndex > 0) { practiceIndex--; renderPractice(); }
        } else if (key === "F") {
          const i = state.flagged.indexOf(qId);
          if (i >= 0) state.flagged.splice(i, 1);
          else state.flagged.push(qId);
          saveState();
          renderPractice();
        }
      } else if (activeTab === "mock" && mockSession && !mockSession.finished) {
        const q = mockSession.questions[mockSession.currentIdx];
        if (chosenIdx >= 0) {
          mockSession.answers[q.id] = chosenIdx;
          renderMockActive();
        } else if (e.key === "ArrowRight" || key === "N") {
          if (mockSession.currentIdx < mockSession.questions.length - 1) { mockSession.currentIdx++; renderMockActive(); }
        } else if (e.key === "ArrowLeft" || key === "P") {
          if (mockSession.currentIdx > 0) { mockSession.currentIdx--; renderMockActive(); }
        } else if (key === "F") {
          if (mockSession.flagged.has(q.id)) mockSession.flagged.delete(q.id);
          else mockSession.flagged.add(q.id);
          renderMockActive();
        }
      }
    });
  }

  // Init
  function init() {
    applyTheme();
    updateCountdown();
    setInterval(updateCountdown, 30000);
    populateTopicSelect();
    bindEvents();
    renderDashboard();
    renderReference();

    if (window.CF_CALCULATORS) {
      window.CF_CALCULATORS.renderCalculatorSuite($("#calculators-main-mount"), "tvm");
      window.CF_CALCULATORS.renderCalculatorSuite($("#calculators-drawer-mount"), "bond");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
