(function () {
  "use strict";

  const STORAGE_KEY = "atweb_exam_prep_v2_290";
  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  const defaultState = {
    theme: "light",
    // stats[qId] = { attempts: 0, correct: 0, wrong: 0, lastCorrect: null, lastChoices: [] }
    stats: {},
    starred: [],
    customQuestions: [],
    examHistory: [],
    lastPracticeId: null,
  };

  let appState = loadState();

  // Practice runtime state
  let practice = {
    style: "quiz", // 'quiz' | 'flashcard'
    deckIds: [],
    customSubsetIds: null,
    customSubsetLabel: "",
    currentIndex: 0,
    // sessionState[qId] = { selected: number[], submitted: boolean }
    sessionState: {},
    optionOrders: {}, // qId -> [0..n-1]
    flashFlipped: false,
  };

  // Exam runtime state
  let exam = {
    active: false,
    items: [], // [{ qId, optionOrder, selectedOrigIndices: number[], flagged }]
    currentIndex: 0,
    durationSec: 0,
    remainingSec: 0,
    startedAt: 0,
    timerId: null,
    lastResult: null,
    resFilter: "all",
    scopeLabel: "",
  };

  let reviewTab = "wrong";

  /* ==================== HELPERS ==================== */

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneData(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...cloneData(defaultState),
        ...parsed,
        stats: parsed.stats || {},
        starred: Array.isArray(parsed.starred) ? parsed.starred : [],
        customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      };
    } catch {
      return cloneData(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      console.warn("LocalStorage error:", e);
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeVi(str) {
    return String(str ?? "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function rangeIndices(n) {
    return Array.from({ length: n }, (_, i) => i);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getCorrectIndices(q) {
    if (Array.isArray(q.answers) && q.answers.length > 0) {
      return Array.from(new Set(q.answers.map(Number))).sort((a, b) => a - b);
    }
    return [Number(q.answer) || 0];
  }

  function isMultiQuestion(q) {
    return Boolean(q.multi) || getCorrectIndices(q).length > 1;
  }

  function isExactMatch(selectedArr, correctArr) {
    const a = Array.from(new Set(selectedArr)).sort((x, y) => x - y);
    const b = Array.from(new Set(correctArr)).sort((x, y) => x - y);
    return a.length === b.length && a.every((v, idx) => v === b[idx]);
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function showToast(msg) {
    const box = document.getElementById("toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function getAllQuestions() {
    const base = Array.isArray(window.DEFAULT_QUESTIONS) ? window.DEFAULT_QUESTIONS : [];
    return base.concat(appState.customQuestions);
  }

  function getQuestionMap() {
    const map = new Map();
    for (const q of getAllQuestions()) map.set(q.id, q);
    return map;
  }

  function getChapterMetaMap() {
    const map = new Map();
    const list = Array.isArray(window.CHAPTER_META) ? window.CHAPTER_META : [];
    for (const m of list) map.set(m.id, m);
    return map;
  }

  function getOrderedChapters() {
    const all = getAllQuestions();
    const set = new Set(all.map((q) => q.chapter));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "vi", { numeric: true }));
  }

  function isStarred(qId) {
    return appState.starred.includes(qId);
  }

  function toggleStar(qId) {
    const idx = appState.starred.indexOf(qId);
    if (idx >= 0) {
      appState.starred.splice(idx, 1);
      showToast("Đã bỏ đánh dấu ★");
    } else {
      appState.starred.push(qId);
      showToast("Đã đánh dấu ★ câu hỏi");
    }
    saveState();
    refreshGlobalBadges();
  }

  function recordAttempt(qId, isCorrect, chosenIndices) {
    const cur = appState.stats[qId] || {
      attempts: 0,
      correct: 0,
      wrong: 0,
      lastCorrect: null,
      lastChoices: [],
    };
    cur.attempts += 1;
    if (isCorrect) cur.correct += 1;
    else cur.wrong += 1;
    cur.lastCorrect = isCorrect;
    cur.lastChoices = chosenIndices.slice();
    appState.stats[qId] = cur;
    saveState();
    refreshGlobalBadges();
  }

  /* ==================== THEME & NAVIGATION ==================== */

  function applyTheme(theme) {
    appState.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", appState.theme);
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (appState.theme === "dark") {
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    } else {
      sun.classList.add("hidden");
      moon.classList.remove("hidden");
    }
    saveState();
  }

  function switchView(viewName) {
    if (exam.active && viewName !== "exam") {
      const ok = window.confirm(
        "Bạn đang làm bài thi thử. Chuyển sang mục khác đồng hồ vẫn chạy. Bạn vẫn muốn chuyển chứ?"
      );
      if (!ok) return;
    }

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "practice") renderPracticeView();
    if (viewName === "exam" && !exam.active) populateExamSetup();
    if (viewName === "review") renderReviewView();
    if (viewName === "bank") renderBankView();
    if (viewName === "import") renderImportMeta();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function matchesChapterSelection(q, filterVal) {
    if (!filterVal || filterVal === "all") return true;
    if (filterVal === "part1") return q.chapterNo >= 1 && q.chapterNo <= 4;
    if (filterVal === "part2") return q.chapterNo >= 5 && q.chapterNo <= 7;
    return q.chapter === filterVal;
  }

  function refreshGlobalBadges() {
    const all = getAllQuestions();
    const customCount = appState.customQuestions.length;
    const chCount = getOrderedChapters().length;
    const metaEl = document.getElementById("headerBankMeta");
    if (metaEl) {
      metaEl.textContent =
        customCount > 0
          ? `${all.length} câu (${all.length - customCount} gốc + ${customCount} tự thêm) · ${chCount} Chương`
          : `${all.length} câu trắc nghiệm · Trọn bộ 7 Chương (Web & CSDL)`;
    }

    const wrongCount = all.filter((q) => appState.stats[q.id]?.lastCorrect === false).length;
    const badge = document.getElementById("navReviewBadge");
    if (badge) {
      if (wrongCount > 0) {
        badge.textContent = String(wrongCount);
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    }
  }

  function fillChapterSelect(id, chapters, allLabel) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value || "all";
    const partOpts = [
      `<option value="all">${escapeHtml(allLabel)}</option>`,
      `<option value="part1">Phần I: An toàn Web (Chương 1–4)</option>`,
      `<option value="part2">Phần II: An toàn CSDL (Chương 5–7)</option>`,
    ];
    sel.innerHTML =
      partOpts.join("") +
      chapters.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
    const valid = ["all", "part1", "part2"].concat(chapters);
    sel.value = valid.includes(prev) ? prev : "all";
  }

  function populateAllFilterControls() {
    const chapters = getOrderedChapters();
    fillChapterSelect("pracChapterSelect", chapters, "Tất cả 7 Chương (380 câu)");
    fillChapterSelect("bankChapterFilter", chapters, "Tất cả 7 Chương");
    fillChapterSelect("revChapterFilter", chapters, "Tất cả 7 Chương");
    fillChapterSelect("dashTopicChapterFilter", chapters, "Tất cả 7 Chương");

    updatePracticeTopicOptions();
    updateBankTopicOptions();
    renderChapterTabsBar("pracChapterTabsBar", document.getElementById("pracChapterSelect").value, (ch) => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracChapterSelect").value = ch;
      updatePracticeTopicOptions();
      rebuildPracticeDeck(true);
      renderPracticeView();
    });
    renderChapterTabsBar("bankChapterTabsBar", document.getElementById("bankChapterFilter").value, (ch) => {
      document.getElementById("bankChapterFilter").value = ch;
      updateBankTopicOptions();
      renderBankView();
    });
  }

  function updatePracticeTopicOptions() {
    const ch = document.getElementById("pracChapterSelect").value;
    const pool = getAllQuestions().filter((q) => matchesChapterSelection(q, ch));
    const topics = Array.from(new Set(pool.map((q) => q.topic))).sort((a, b) => a.localeCompare(b, "vi"));
    const label =
      ch === "all"
        ? "Tất cả chuyên đề"
        : ch === "part1"
        ? "Chuyên đề Phần I (Web)"
        : ch === "part2"
        ? "Chuyên đề Phần II (CSDL)"
        : `Chuyên đề ${ch}`;
    fillSelect("pracTopicSelect", topics, label);
  }

  function updateBankTopicOptions() {
    const ch = document.getElementById("bankChapterFilter").value;
    const pool = getAllQuestions().filter((q) => matchesChapterSelection(q, ch));
    const topics = Array.from(new Set(pool.map((q) => q.topic))).sort((a, b) => a.localeCompare(b, "vi"));
    const label =
      ch === "all"
        ? "Tất cả chuyên đề"
        : ch === "part1"
        ? "Chuyên đề Phần I (Web)"
        : ch === "part2"
        ? "Chuyên đề Phần II (CSDL)"
        : `Chuyên đề ${ch}`;
    fillSelect("bankTopicFilter", topics, label);
  }

  function fillSelect(id, values, allLabel) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prev = sel.value || "all";
    sel.innerHTML =
      `<option value="all">${escapeHtml(allLabel)}</option>` +
      values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
    sel.value = values.includes(prev) ? prev : "all";
  }

  function renderChapterTabsBar(containerId, activeValue, onSelect) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const all = getAllQuestions();
    const chapters = getOrderedChapters();
    const p1Count = all.filter((q) => matchesChapterSelection(q, "part1")).length;
    const p2Count = all.filter((q) => matchesChapterSelection(q, "part2")).length;

    const items = [
      { value: "all", label: "Tất cả", count: all.length },
      { value: "part1", label: "Phần I: Web", count: p1Count },
      { value: "part2", label: "Phần II: CSDL", count: p2Count },
    ].concat(
      chapters.map((ch) => ({
        value: ch,
        label: ch,
        count: all.filter((q) => q.chapter === ch).length,
      }))
    );

    bar.innerHTML = "";
    for (const it of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ch-tab-btn" + (activeValue === it.value ? " active" : "");
      btn.innerHTML = `<span>${escapeHtml(it.label)}</span><span class="ch-tab-count">${it.count}</span>`;
      btn.addEventListener("click", () => onSelect(it.value));
      bar.appendChild(btn);
    }
  }

  /* ==================== 1. DASHBOARD ==================== */

  function renderDashboard() {
    refreshGlobalBadges();
    const all = getAllQuestions();
    const total = all.length;

    let attempted = 0;
    let mastered = 0;
    let currentlyWrong = 0;
    let sumAttempts = 0;
    let sumCorrect = 0;

    for (const q of all) {
      const st = appState.stats[q.id];
      if (st && st.attempts > 0) {
        attempted++;
        sumAttempts += st.attempts;
        sumCorrect += st.correct;
        if (st.lastCorrect === true) mastered++;
        else if (st.lastCorrect === false) currentlyWrong++;
      }
    }

    const masteryPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const accuracyPct = sumAttempts > 0 ? Math.round((sumCorrect / sumAttempts) * 100) : 0;

    document.getElementById("statAttempted").textContent = `${attempted} / ${total}`;
    document.getElementById("statAccuracy").textContent = `${accuracyPct}%`;
    document.getElementById("statWrong").textContent = String(currentlyWrong);
    document.getElementById("statStarred").textContent = String(appState.starred.length);
    document.getElementById("dashMasteryPct").textContent = `${masteryPct}%`;

    const circumference = 2 * Math.PI * 50;
    const offset = circumference - (masteryPct / 100) * circumference;
    document.getElementById("dashRingCircle").style.strokeDashoffset = String(offset);

    const contText = document.getElementById("dashContinueText");
    contText.textContent = attempted > 0 ? `Tiếp tục luyện tập (${attempted}/${total})` : "Bắt đầu luyện tập";

    const multiTotal = all.filter((q) => isMultiQuestion(q)).length;
    document.getElementById("dashMultiChoiceDrillBtn").textContent = `Luyện câu nhiều đáp án (${multiTotal} câu)`;

    const wrongBtn = document.getElementById("dashReviewWrongBtn");
    if (currentlyWrong > 0) {
      wrongBtn.classList.remove("hidden");
      document.getElementById("dashWrongCountInline").textContent = String(currentlyWrong);
    } else {
      wrongBtn.classList.add("hidden");
    }

    renderChapterShowcaseCards(all);
    renderDashboardTopics(all);
    renderExamHistory();
  }

  function renderChapterShowcaseCards(all) {
    const grid = document.getElementById("chapterCardsGrid");
    const metaMap = getChapterMetaMap();
    const chapters = getOrderedChapters();
    grid.innerHTML = "";

    let renderedPart1Header = false;
    let renderedPart2Header = false;

    for (const ch of chapters) {
      const chQs = all.filter((q) => q.chapter === ch);
      const chNo = chQs[0]?.chapterNo || 0;

      if (chNo >= 1 && chNo <= 4 && !renderedPart1Header) {
        renderedPart1Header = true;
        const p1Total = all.filter((q) => matchesChapterSelection(q, "part1")).length;
        const hdr = document.createElement("div");
        hdr.className = "part-divider-header";
        hdr.innerHTML = `<span>PHẦN I — AN TOÀN ỨNG DỤNG WEB (Chương 1 – Chương 4)</span><span class="part-divider-sub">${p1Total} câu hỏi</span>`;
        grid.appendChild(hdr);
      } else if (chNo >= 5 && chNo <= 7 && !renderedPart2Header) {
        renderedPart2Header = true;
        const p2Total = all.filter((q) => matchesChapterSelection(q, "part2")).length;
        const hdr = document.createElement("div");
        hdr.className = "part-divider-header part-db";
        hdr.innerHTML = `<span>PHẦN II — AN TOÀN CƠ SỞ DỮ LIỆU (Chương 5 – Chương 7)</span><span class="part-divider-sub">${p2Total} câu hỏi</span>`;
        grid.appendChild(hdr);
      }

      const right = chQs.filter((q) => appState.stats[q.id]?.lastCorrect === true).length;
      const done = chQs.filter((q) => (appState.stats[q.id]?.attempts || 0) > 0).length;
      const multiCnt = chQs.filter((q) => isMultiQuestion(q)).length;
      const pct = chQs.length > 0 ? Math.round((right / chQs.length) * 100) : 0;

      const meta = metaMap.get(ch) || {
        code: ch.toUpperCase(),
        title: `CÂU HỎI BỔ SUNG — ${ch.toUpperCase()}`,
        focus: "Các câu hỏi do bạn tự Import thêm vào ngân hàng.",
      };

      const card = document.createElement("div");
      card.className = "chapter-card";
      card.innerHTML = `
        <div>
          <div class="ch-card-head">
            <span class="ch-card-tag">${escapeHtml(meta.code)}</span>
            <span class="ch-card-count">${chQs.length} câu (${multiCnt} câu nhiều ĐA)</span>
          </div>
          <h4 class="ch-card-title">${escapeHtml(meta.title)}</h4>
          <p class="ch-card-focus"><strong>Trọng tâm:</strong> ${escapeHtml(meta.focus)}</p>
        </div>
        <div>
          <div class="ch-card-progress">
            <div class="ch-prog-meta">
              <span>Đã làm: ${done}/${chQs.length}</span>
              <span>Đúng: <strong>${right}/${chQs.length}</strong> (${pct}%)</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          </div>
          <div class="ch-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-prac-ch="${escapeHtml(ch)}">Luyện ${escapeHtml(ch)}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-exam-ch="${escapeHtml(ch)}">Thi thử ${escapeHtml(ch)}</button>
            <button type="button" class="btn btn-outline btn-sm" data-bank-ch="${escapeHtml(ch)}">Xem đề cương</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    }

    grid.querySelectorAll("[data-prac-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-prac-ch");
        practice.customSubsetIds = null;
        practice.customSubsetLabel = "";
        document.getElementById("pracFilterMode").value = "all";
        document.getElementById("pracChapterSelect").value = ch;
        updatePracticeTopicOptions();
        document.getElementById("pracTopicSelect").value = "all";
        rebuildPracticeDeck(true);
        switchView("practice");
      });
    });

    grid.querySelectorAll("[data-exam-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-exam-ch");
        switchView("exam");
        populateExamSetup();
        document.querySelectorAll(".exam-chap-cb").forEach((cb) => {
          cb.checked = cb.value === ch;
        });
        const chLen = all.filter((q) => q.chapter === ch).length;
        document.getElementById("examQuestionCount").value = chLen <= 40 ? "9999" : "40";
        startMockExam(false);
      });
    });

    grid.querySelectorAll("[data-bank-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-bank-ch");
        document.getElementById("bankChapterFilter").value = ch;
        updateBankTopicOptions();
        document.getElementById("bankTopicFilter").value = "all";
        switchView("bank");
      });
    });
  }

  function renderDashboardTopics(all) {
    const chFilter = document.getElementById("dashTopicChapterFilter").value;
    const pool = all.filter((q) => matchesChapterSelection(q, chFilter));
    const container = document.getElementById("topicProgressList");

    const groups = new Map();
    for (const q of pool) {
      const key = `${q.chapter}|||${q.topic}`;
      if (!groups.has(key)) groups.set(key, { chapter: q.chapter, topic: q.topic, total: 0, right: 0 });
      const g = groups.get(key);
      g.total++;
      if (appState.stats[q.id]?.lastCorrect === true) g.right++;
    }

    const list = Array.from(groups.values()).sort((a, b) =>
      a.chapter === b.chapter
        ? b.total - a.total
        : a.chapter.localeCompare(b.chapter, "vi", { numeric: true })
    );

    container.innerHTML = "";
    for (const g of list) {
      const pct = g.total > 0 ? Math.round((g.right / g.total) * 100) : 0;
      const div = document.createElement("div");
      div.className = "breakdown-item";
      const label = chFilter === "all" ? `[${g.chapter}] ${g.topic}` : g.topic;
      div.innerHTML = `
        <div class="breakdown-top">
          <span>${escapeHtml(label)}</span>
          <span class="breakdown-meta">${g.right}/${g.total} đúng (${pct}%)</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      `;
      div.addEventListener("click", () => {
        practice.customSubsetIds = null;
        practice.customSubsetLabel = "";
        document.getElementById("pracFilterMode").value = "all";
        document.getElementById("pracChapterSelect").value = g.chapter;
        updatePracticeTopicOptions();
        document.getElementById("pracTopicSelect").value = g.topic;
        rebuildPracticeDeck(true);
        switchView("practice");
      });
      container.appendChild(div);
    }
  }

  function renderExamHistory() {
    const histBox = document.getElementById("examHistoryContainer");
    if (!appState.examHistory.length) {
      histBox.innerHTML = `<p class="text-muted">Chưa có bài thi thử nào. Chọn <strong>Thi thử ngẫu nhiên</strong> hoặc <strong>Thi thử Chương 1–4</strong> để kiểm tra năng lực nhé!</p>`;
      return;
    }
    const rows = appState.examHistory
      .slice(0, 10)
      .map(
        (h) => `
        <tr>
          <td>${escapeHtml(h.date)}</td>
          <td><strong>${escapeHtml(h.score10)} / 10</strong></td>
          <td>${h.correct}/${h.total} (${Math.round((h.correct / h.total) * 100)}%)</td>
          <td>${escapeHtml(h.timeSpent)}</td>
          <td>${escapeHtml(h.scope)}</td>
        </tr>`
      )
      .join("");
    histBox.innerHTML = `
      <div style="overflow-x:auto">
        <table class="history-table">
          <thead>
            <tr>
              <th>Thời điểm</th>
              <th>Điểm</th>
              <th>Câu đúng</th>
              <th>Thời gian</th>
              <th>Phạm vi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  /* ==================== 2. PRACTICE & FLASHCARD ==================== */

  function rebuildPracticeDeck(resetChoices = false) {
    const all = getAllQuestions();
    let filtered = all;

    if (Array.isArray(practice.customSubsetIds) && practice.customSubsetIds.length > 0) {
      const set = new Set(practice.customSubsetIds);
      filtered = all.filter((q) => set.has(q.id));
    } else {
      const mode = document.getElementById("pracFilterMode").value;
      const chap = document.getElementById("pracChapterSelect").value;
      const topic = document.getElementById("pracTopicSelect").value;

      filtered = all.filter((q) => {
        if (!matchesChapterSelection(q, chap)) return false;
        if (topic !== "all" && q.topic !== topic) return false;
        const st = appState.stats[q.id];
        if (mode === "unanswered") return !st || st.attempts === 0;
        if (mode === "wrong") return st && st.lastCorrect === false;
        if (mode === "multi") return isMultiQuestion(q);
        if (mode === "starred") return isStarred(q.id);
        if (mode === "custom") return Boolean(q.isCustom);
        return true;
      });
    }

    let ids = filtered.map((q) => q.id);
    if (document.getElementById("pracShuffleQuestions").checked) {
      ids = shuffleArray(ids);
    }

    practice.deckIds = ids;
    practice.currentIndex = 0;
    practice.flashFlipped = false;

    if (resetChoices) {
      practice.sessionState = {};
    }

    buildPracticeOptionOrders();

    // Restore last viewed question when browsing full default list
    if (
      !resetChoices &&
      !practice.customSubsetIds &&
      document.getElementById("pracFilterMode").value === "all" &&
      document.getElementById("pracChapterSelect").value === "all" &&
      document.getElementById("pracTopicSelect").value === "all" &&
      !document.getElementById("pracShuffleQuestions").checked &&
      appState.lastPracticeId
    ) {
      const savedIdx = practice.deckIds.indexOf(appState.lastPracticeId);
      if (savedIdx >= 0) practice.currentIndex = savedIdx;
    }
  }

  function buildPracticeOptionOrders() {
    const shuffleOpt = document.getElementById("pracShuffleOptions").checked;
    const qMap = getQuestionMap();
    practice.optionOrders = {};
    for (const qId of practice.deckIds) {
      const q = qMap.get(qId);
      const base = rangeIndices(q ? q.options.length : 4);
      practice.optionOrders[qId] = shuffleOpt ? shuffleArray(base) : base;
    }
  }

  function renderPracticeView() {
    const selectedChap = practice.customSubsetIds ? "all" : document.getElementById("pracChapterSelect").value;
    renderChapterTabsBar("pracChapterTabsBar", selectedChap, (ch) => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracChapterSelect").value = ch;
      updatePracticeTopicOptions();
      document.getElementById("pracTopicSelect").value = "all";
      rebuildPracticeDeck(true);
      renderPracticeView();
    });

    // Update Chapter Focus Banner
    const banner = document.getElementById("pracChapterBanner");
    const meta = getChapterMetaMap().get(selectedChap);
    if (!practice.customSubsetIds && meta) {
      banner.classList.remove("hidden");
      document.getElementById("pracBannerTitle").textContent = `${meta.code}: ${meta.title} (${meta.count} câu)`;
      document.getElementById("pracBannerFocus").textContent = `Trọng tâm: ${meta.focus}`;
    } else {
      banner.classList.add("hidden");
    }

    const emptyBox = document.getElementById("practiceEmptyState");
    const workspace = document.getElementById("practiceWorkspace");

    if (!practice.deckIds.length) {
      emptyBox.classList.remove("hidden");
      workspace.classList.add("hidden");
      return;
    }
    emptyBox.classList.add("hidden");
    workspace.classList.remove("hidden");

    if (practice.currentIndex >= practice.deckIds.length) practice.currentIndex = practice.deckIds.length - 1;
    if (practice.currentIndex < 0) practice.currentIndex = 0;

    const qMap = getQuestionMap();
    const qId = practice.deckIds[practice.currentIndex];
    const q = qMap.get(qId);
    if (!q) return;

    appState.lastPracticeId = q.id;
    saveState();

    const multi = isMultiQuestion(q);
    const correctSet = getCorrectIndices(q);
    const optOrder = practice.optionOrders[q.id] || rangeIndices(q.options.length);

    document.getElementById("pracQChapter").textContent = q.chapter;
    document.getElementById("pracQNumber").textContent = `Câu ${q.number || q.id}`;
    document.getElementById("pracQMultiBadge").classList.toggle("hidden", !multi);
    document.getElementById("pracQTopic").textContent = q.topic;

    const noteBadge = document.getElementById("pracQNote");
    if (practice.customSubsetLabel) {
      noteBadge.textContent = practice.customSubsetLabel;
      noteBadge.classList.remove("hidden");
    } else if (q.isCustom) {
      noteBadge.textContent = "Câu tự thêm";
      noteBadge.classList.remove("hidden");
    } else {
      noteBadge.classList.add("hidden");
    }

    document.getElementById("pracStepCounter").textContent = `${practice.currentIndex + 1} / ${practice.deckIds.length}`;
    document.getElementById("pracStarBtn").classList.toggle("active", isStarred(q.id));

    const quizBody = document.getElementById("pracQuizBody");
    const flashBody = document.getElementById("pracFlashcardBody");

    if (practice.style === "quiz") {
      quizBody.classList.remove("hidden");
      flashBody.classList.add("hidden");

      document.getElementById("pracQText").textContent = q.question;
      document.getElementById("pracMultiHint").classList.toggle("hidden", !multi);

      const sess = practice.sessionState[q.id] || { selected: [], submitted: false };
      const optContainer = document.getElementById("pracOptionsList");
      optContainer.innerHTML = "";

      optOrder.forEach((origIdx, dispIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";

        const isChosen = sess.selected.includes(origIdx);
        const isTrue = correctSet.includes(origIdx);
        let rightTag = "";

        if (sess.submitted) {
          btn.disabled = true;
          if (isTrue && isChosen) {
            btn.classList.add("is-correct");
            rightTag = `<span class="opt-tag ok">✓ Đúng</span>`;
          } else if (isTrue && !isChosen) {
            btn.classList.add(multi ? "is-missed" : "is-correct");
            rightTag = multi
              ? `<span class="opt-tag missed">Thiếu ý đúng</span>`
              : `<span class="opt-tag ok">✓ Đáp án đúng</span>`;
          } else if (!isTrue && isChosen) {
            btn.classList.add("is-wrong");
            rightTag = `<span class="opt-tag bad">✕ Chọn sai</span>`;
          }
        } else if (isChosen) {
          btn.classList.add("selected");
        }

        const keyPrefix = multi ? (isChosen ? "☑ " : "☐ ") : "";
        btn.innerHTML = `
          <span class="option-key">${LETTERS[dispIdx]}</span>
          <span class="option-text">${keyPrefix}${escapeHtml(q.options[origIdx])}</span>
          ${rightTag}
        `;
        btn.addEventListener("click", () => handlePracticeOptionClick(q, origIdx));
        optContainer.appendChild(btn);
      });

      const submitBar = document.getElementById("pracMultiSubmitBar");
      submitBar.classList.toggle("hidden", !multi || sess.submitted);

      const expBox = document.getElementById("pracExplanationBox");
      if (sess.submitted) {
        expBox.classList.remove("hidden");
        const bannerEl = document.getElementById("pracFeedbackBanner");
        const correctLetters = optOrder
          .map((origIdx, dIdx) => (correctSet.includes(origIdx) ? LETTERS[dIdx] : null))
          .filter(Boolean)
          .join(", ");

        const ok = isExactMatch(sess.selected, correctSet);
        if (ok) {
          bannerEl.className = "exp-header correct";
          bannerEl.textContent = `✓ Chính xác! Đáp án đúng: ${correctLetters}.`;
        } else {
          bannerEl.className = "exp-header wrong";
          bannerEl.textContent = `✕ Chưa chính xác! Đáp án đúng đầy đủ là: ${correctLetters}.`;
        }
        document.getElementById("pracExplanationText").textContent =
          q.explanation || "Chưa có giải thích bổ sung cho câu hỏi này.";
      } else {
        expBox.classList.add("hidden");
      }
    } else {
      // Flashcard view
      quizBody.classList.add("hidden");
      flashBody.classList.remove("hidden");

      document.getElementById("fcFrontQuestion").textContent =
        q.question + (multi ? " [Chọn nhiều đáp án]" : "");
      document.getElementById("fcFrontOptions").innerHTML = optOrder
        .map((origIdx, dIdx) => `<li><strong>${LETTERS[dIdx]}.</strong> ${escapeHtml(q.options[origIdx])}</li>`)
        .join("");

      const ansLines = optOrder
        .map((origIdx, dIdx) =>
          correctSet.includes(origIdx)
            ? `<div>✓ ${LETTERS[dIdx]}. ${escapeHtml(q.options[origIdx])}</div>`
            : null
        )
        .filter(Boolean)
        .join("");
      document.getElementById("fcBackAnswer").innerHTML = ansLines;
      document.getElementById("fcBackExplanation").textContent =
        q.explanation || "Chưa có giải thích bổ sung cho câu hỏi này.";

      const front = document.querySelector(".flashcard-front");
      const back = document.getElementById("fcBackFace");
      front.classList.toggle("hidden", practice.flashFlipped);
      back.classList.toggle("hidden", !practice.flashFlipped);
    }

    document.getElementById("pracPrevBtn").disabled = practice.currentIndex === 0;
    document.getElementById("pracNextBtn").disabled = practice.currentIndex === practice.deckIds.length - 1;

    renderPracticePalette(!["all", "part1", "part2"].includes(selectedChap));
  }

  function handlePracticeOptionClick(q, origIdx) {
    const cur = practice.sessionState[q.id] || { selected: [], submitted: false };
    if (cur.submitted) return;

    if (!isMultiQuestion(q)) {
      const correctSet = getCorrectIndices(q);
      const isOk = origIdx === correctSet[0];
      practice.sessionState[q.id] = { selected: [origIdx], submitted: true };
      recordAttempt(q.id, isOk, [origIdx]);
      renderPracticeView();
    } else {
      const pos = cur.selected.indexOf(origIdx);
      if (pos >= 0) cur.selected.splice(pos, 1);
      else cur.selected.push(origIdx);
      cur.selected.sort((a, b) => a - b);
      practice.sessionState[q.id] = cur;
      renderPracticeView();
    }
  }

  function submitPracticeMultiQuestion() {
    const qId = practice.deckIds[practice.currentIndex];
    const q = getQuestionMap().get(qId);
    if (!q || !isMultiQuestion(q)) return;
    const cur = practice.sessionState[q.id] || { selected: [], submitted: false };
    if (cur.submitted) return;
    if (!cur.selected.length) {
      showToast("Hãy tích chọn ít nhất 1 phương án trước khi bấm Kiểm tra!");
      return;
    }
    const correctSet = getCorrectIndices(q);
    const isOk = isExactMatch(cur.selected, correctSet);
    cur.submitted = true;
    practice.sessionState[q.id] = cur;
    recordAttempt(q.id, isOk, cur.selected);
    renderPracticeView();
  }

  function renderPracticePalette(singleChapterMode) {
    document.getElementById("pracPaletteTotal").textContent = String(practice.deckIds.length);
    const grid = document.getElementById("pracPaletteGrid");
    const qMap = getQuestionMap();
    grid.innerHTML = "";

    practice.deckIds.forEach((id, idx) => {
      const q = qMap.get(id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pal-btn";
      btn.textContent = singleChapterMode
        ? String(q?.number || idx + 1)
        : q?.code || `C${q?.chapterNo || 1}-${q?.number || idx + 1}`;

      if (idx === practice.currentIndex) btn.classList.add("current");

      const sess = practice.sessionState[id];
      const st = appState.stats[id];
      if (sess && sess.submitted) {
        btn.classList.add(isExactMatch(sess.selected, getCorrectIndices(q)) ? "correct" : "wrong");
      } else if (st && st.attempts > 0) {
        btn.classList.add(st.lastCorrect ? "correct" : "wrong");
      }

      if (isStarred(id)) btn.classList.add("starred");

      btn.addEventListener("click", () => {
        practice.currentIndex = idx;
        practice.flashFlipped = false;
        renderPracticeView();
      });
      grid.appendChild(btn);
    });
  }

  /* ==================== 3. MOCK EXAM ==================== */

  function populateExamSetup() {
    const all = getAllQuestions();
    const chapters = getOrderedChapters();
    const box = document.getElementById("examChapterCheckboxes");
    box.innerHTML = chapters
      .map((ch) => {
        const count = all.filter((q) => q.chapter === ch).length;
        return `
          <label class="toggle-chip">
            <input type="checkbox" class="exam-chap-cb" value="${escapeHtml(ch)}" checked />
            <span>${escapeHtml(ch)} (${count} câu)</span>
          </label>`;
      })
      .join("");
  }

  function startMockExam(quickRandom = false) {
    const all = getAllQuestions();
    let pool = all;
    let selectedChaps = [];

    if (!quickRandom) {
      selectedChaps = Array.from(document.querySelectorAll(".exam-chap-cb:checked")).map((cb) => cb.value);
      if (!selectedChaps.length) {
        showToast("Vui lòng chọn ít nhất 1 Chương để tạo đề thi!");
        return;
      }
      pool = all.filter((q) => selectedChaps.includes(q.chapter));
    } else {
      selectedChaps = getOrderedChapters();
    }

    if (!pool.length) {
      showToast("Không có câu hỏi nào trong phạm vi đã chọn!");
      return;
    }

    const rawReq = quickRandom ? 40 : parseInt(document.getElementById("examQuestionCount").value, 10) || 40;
    const reqCount = Math.min(rawReq, pool.length);
    const durMin = quickRandom ? 40 : parseInt(document.getElementById("examDurationMin").value, 10) || 0;
    const doShuffleQ = quickRandom ? true : document.getElementById("examShuffleQ").checked;
    const doShuffleOpt = quickRandom ? true : document.getElementById("examShuffleOpt").checked;
    const prioritizeWrong = quickRandom ? false : document.getElementById("examPrioritizeWrong").checked;

    let candidates = pool.slice();
    if (prioritizeWrong) {
      candidates = shuffleArray(candidates).sort((a, b) => {
        const rank = (q) => {
          const st = appState.stats[q.id];
          if (st && st.lastCorrect === false) return 0;
          if (!st || st.attempts === 0) return 1;
          return 2;
        };
        return rank(a) - rank(b);
      });
      candidates = candidates.slice(0, reqCount);
      if (doShuffleQ) candidates = shuffleArray(candidates);
    } else {
      if (doShuffleQ) candidates = shuffleArray(candidates);
      candidates = candidates.slice(0, reqCount);
    }

    exam.items = candidates.map((q) => {
      const base = rangeIndices(q.options.length);
      return {
        qId: q.id,
        optionOrder: doShuffleOpt ? shuffleArray(base) : base,
        selectedOrigIndices: [],
        flagged: false,
      };
    });
    exam.currentIndex = 0;
    exam.durationSec = durMin * 60;
    exam.remainingSec = durMin * 60;
    exam.startedAt = Date.now();
    exam.active = true;
    exam.scopeLabel =
      selectedChaps.length === getOrderedChapters().length ? "Cả 7 Chương" : selectedChaps.join(", ");

    if (exam.timerId) clearInterval(exam.timerId);
    if (exam.durationSec > 0) {
      exam.timerId = setInterval(() => {
        exam.remainingSec -= 1;
        updateExamTimerUI();
        if (exam.remainingSec <= 0) {
          clearInterval(exam.timerId);
          exam.timerId = null;
          showToast("Hết giờ làm bài! Hệ thống tự động nộp bài.");
          finishMockExam(true);
        }
      }, 1000);
    }

    document.getElementById("examSetupPanel").classList.add("hidden");
    document.getElementById("examResultPanel").classList.add("hidden");
    document.getElementById("examActivePanel").classList.remove("hidden");
    updateExamTimerUI();
    renderActiveExamQuestion();
  }

  function updateExamTimerUI() {
    const box = document.getElementById("examTimerBox");
    const txt = document.getElementById("examTimerText");
    box.classList.remove("warning", "danger");

    if (exam.durationSec === 0) {
      const elapsed = Math.floor((Date.now() - exam.startedAt) / 1000);
      txt.textContent = formatDuration(elapsed);
      return;
    }
    txt.textContent = formatDuration(exam.remainingSec);
    if (exam.remainingSec <= 60) box.classList.add("danger");
    else if (exam.remainingSec <= 180) box.classList.add("warning");
  }

  function renderActiveExamQuestion() {
    if (!exam.active || !exam.items.length) return;
    const item = exam.items[exam.currentIndex];
    const q = getQuestionMap().get(item.qId);
    if (!q) return;

    const multi = isMultiQuestion(q);
    const answered = exam.items.filter((it) => it.selectedOrigIndices.length > 0).length;
    document.getElementById("examAnsweredCount").textContent = String(answered);
    document.getElementById("examTotalCount").textContent = String(exam.items.length);
    document.getElementById("examProgressBar").style.width = `${Math.round((answered / exam.items.length) * 100)}%`;

    document.getElementById("examQIndexBadge").textContent = `Câu ${exam.currentIndex + 1} / ${exam.items.length}`;
    document.getElementById("examQChapter").textContent = `${q.chapter} · Câu ${q.number}`;
    document.getElementById("examQMultiBadge").classList.toggle("hidden", !multi);
    document.getElementById("examMultiHint").classList.toggle("hidden", !multi);

    const flagBtn = document.getElementById("examFlagBtn");
    flagBtn.classList.toggle("active", item.flagged);
    flagBtn.innerHTML = item.flagged ? "<span>⚑ Đã đặt cờ xem lại</span>" : "<span>⚑ Xem lại sau</span>";

    document.getElementById("examQText").textContent = q.question;

    const list = document.getElementById("examOptionsList");
    list.innerHTML = "";
    item.optionOrder.forEach((origIdx, dispIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      const chosen = item.selectedOrigIndices.includes(origIdx);
      if (chosen) btn.classList.add("selected");
      const prefix = multi ? (chosen ? "☑ " : "☐ ") : "";
      btn.innerHTML = `
        <span class="option-key">${LETTERS[dispIdx]}</span>
        <span class="option-text">${prefix}${escapeHtml(q.options[origIdx])}</span>
      `;
      btn.addEventListener("click", () => toggleExamChoice(item, q, origIdx));
      list.appendChild(btn);
    });

    document.getElementById("examPrevBtn").disabled = exam.currentIndex === 0;
    document.getElementById("examNextBtn").disabled = exam.currentIndex === exam.items.length - 1;

    const grid = document.getElementById("examPaletteGrid");
    grid.innerHTML = "";
    exam.items.forEach((it, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pal-btn";
      b.textContent = String(idx + 1);
      if (idx === exam.currentIndex) b.classList.add("current");
      if (it.selectedOrigIndices.length > 0) b.classList.add("answered");
      if (it.flagged) b.classList.add("flagged");
      b.addEventListener("click", () => {
        exam.currentIndex = idx;
        renderActiveExamQuestion();
      });
      grid.appendChild(b);
    });
  }

  function toggleExamChoice(item, q, origIdx) {
    if (!isMultiQuestion(q)) {
      item.selectedOrigIndices = [origIdx];
    } else {
      const pos = item.selectedOrigIndices.indexOf(origIdx);
      if (pos >= 0) item.selectedOrigIndices.splice(pos, 1);
      else item.selectedOrigIndices.push(origIdx);
      item.selectedOrigIndices.sort((a, b) => a - b);
    }
    renderActiveExamQuestion();
  }

  function finishMockExam(autoSubmitted = false) {
    if (!exam.active) return;
    const unanswered = exam.items.filter((it) => it.selectedOrigIndices.length === 0).length;
    if (!autoSubmitted && unanswered > 0) {
      const ok = window.confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài chứ?`);
      if (!ok) return;
    }

    if (exam.timerId) {
      clearInterval(exam.timerId);
      exam.timerId = null;
    }
    exam.active = false;

    const elapsedSec = Math.max(1, Math.floor((Date.now() - exam.startedAt) / 1000));
    const qMap = getQuestionMap();

    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    const mistakeIds = [];
    const byChapter = new Map();

    for (const it of exam.items) {
      const q = qMap.get(it.qId);
      if (!q) continue;
      if (!byChapter.has(q.chapter)) byChapter.set(q.chapter, { right: 0, total: 0 });
      const chStat = byChapter.get(q.chapter);
      chStat.total++;

      const correctSet = getCorrectIndices(q);
      if (it.selectedOrigIndices.length === 0) {
        skipped++;
        mistakeIds.push(q.id);
      } else if (isExactMatch(it.selectedOrigIndices, correctSet)) {
        correct++;
        chStat.right++;
        recordAttempt(q.id, true, it.selectedOrigIndices);
      } else {
        wrong++;
        mistakeIds.push(q.id);
        recordAttempt(q.id, false, it.selectedOrigIndices);
      }
    }

    const score10 = ((correct / exam.items.length) * 10).toFixed(2);
    const nowStr = new Date().toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    appState.examHistory.unshift({
      date: nowStr,
      score10,
      correct,
      total: exam.items.length,
      timeSpent: formatDuration(elapsedSec),
      scope: exam.scopeLabel.trim() || "Tổng hợp",
    });
    if (appState.examHistory.length > 30) appState.examHistory.length = 30;
    saveState();

    exam.lastResult = {
      score10,
      correct,
      wrong,
      skipped,
      timeSpent: formatDuration(elapsedSec),
      mistakeIds,
      byChapter,
      items: exam.items.slice(),
    };
    exam.resFilter = "all";

    document.getElementById("examActivePanel").classList.add("hidden");
    document.getElementById("examResultPanel").classList.remove("hidden");
    renderExamResultView();
  }

  function renderExamResultView() {
    const res = exam.lastResult;
    if (!res) return;

    document.getElementById("resScore10").textContent = res.score10;
    document.getElementById("resCorrectCount").textContent = `${res.correct} câu`;
    document.getElementById("resWrongCount").textContent = `${res.wrong} câu`;
    document.getElementById("resSkippedCount").textContent = `${res.skipped} câu`;
    document.getElementById("resTimeSpent").textContent = res.timeSpent;

    const numScore = parseFloat(res.score10);
    document.getElementById("resHeadline").textContent =
      numScore >= 9
        ? "Xuất sắc! Bạn nắm cực chắc giáo trình 7 Chương!"
        : numScore >= 7.5
        ? "Kết quả tốt! Ôn lại các câu nhầm bên dưới là tự tin đạt điểm A."
        : numScore >= 5
        ? "Đạt yêu cầu — Hãy xem kỹ giải thích các câu sai & nhiều đáp án!"
        : "Cần củng cố thêm! Hãy luyện kỹ lại từng chương.";

    document.getElementById("resChapterBreakdown").innerHTML = Array.from(res.byChapter.entries())
      .sort((a, b) => a[0].localeCompare(b[0], "vi", { numeric: true }))
      .map(([ch, st]) => `<span class="badge badge-topic">${escapeHtml(ch)}: ${st.right}/${st.total} đúng</span>`)
      .join("");

    const mistakeBtn = document.getElementById("practiceExamMistakesBtn");
    if (res.mistakeIds.length > 0) {
      mistakeBtn.classList.remove("hidden");
      mistakeBtn.textContent = `Luyện lại ${res.mistakeIds.length} câu sai / bỏ trống trong đề này`;
    } else {
      mistakeBtn.classList.add("hidden");
    }

    renderExamReviewCards();
  }

  function renderExamReviewCards() {
    const res = exam.lastResult;
    if (!res) return;
    const qMap = getQuestionMap();
    const list = document.getElementById("examReviewList");

    const filtered = res.items.filter((it, idx) => {
      it._examNo = idx + 1;
      const q = qMap.get(it.qId);
      if (!q) return false;
      const isRight = isExactMatch(it.selectedOrigIndices, getCorrectIndices(q));
      if (exam.resFilter === "wrong") return !isRight;
      if (exam.resFilter === "correct") return isRight;
      return true;
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state"><p>Không có câu hỏi nào trong mục này.</p></div>`;
      return;
    }

    list.innerHTML = filtered
      .map((it) => {
        const q = qMap.get(it.qId);
        const correctSet = getCorrectIndices(q);
        const isRight = isExactMatch(it.selectedOrigIndices, correctSet);
        const multi = isMultiQuestion(q);

        const statusBadge =
          it.selectedOrigIndices.length === 0
            ? `<span class="badge badge-note">Bỏ trống</span>`
            : isRight
            ? `<span class="badge" style="background:var(--success-soft);color:var(--success-text)">✓ Đúng</span>`
            : `<span class="badge" style="background:var(--danger-soft);color:var(--danger-text)">✕ Sai</span>`;

        const optsHtml = it.optionOrder
          .map((origIdx, dIdx) => {
            const isTrue = correctSet.includes(origIdx);
            const isPicked = it.selectedOrigIndices.includes(origIdx);
            let cls = "bank-opt";
            let prefix = `${LETTERS[dIdx]}.`;
            if (isTrue && isPicked) {
              cls += " correct-opt";
              prefix = `✓ ${LETTERS[dIdx]}.`;
            } else if (isTrue && !isPicked) {
              cls += it.selectedOrigIndices.length > 0 && multi ? " missed-opt" : " correct-opt";
              prefix = `✓ ${LETTERS[dIdx]}.`;
            } else if (!isTrue && isPicked) {
              cls += " user-wrong-opt";
              prefix = `✕ ${LETTERS[dIdx]}.`;
            }
            return `<div class="${cls}"><strong>${prefix}</strong> <span>${escapeHtml(q.options[origIdx])}</span></div>`;
          })
          .join("");

        return `
          <div class="bank-item-card">
            <div class="q-card-top" style="margin-bottom:0.4rem">
              <div class="q-badges">
                <span class="badge badge-primary">Đề câu ${it._examNo}</span>
                <span class="badge badge-chapter">${escapeHtml(q.chapter)} · Câu ${q.number}</span>
                ${multi ? `<span class="badge badge-multi">Chọn nhiều đáp án</span>` : ""}
                ${statusBadge}
              </div>
              <button class="star-btn ${isStarred(q.id) ? "active" : ""}" data-star-id="${q.id}" title="Đánh dấu ★">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </button>
            </div>
            <div class="bank-item-title">${escapeHtml(q.question)}</div>
            <div class="bank-opts-grid">${optsHtml}</div>
            <div class="bank-exp"><strong>Giải thích:</strong> ${escapeHtml(q.explanation || "Không có giải thích.")}</div>
          </div>`;
      })
      .join("");

    bindDynamicStarButtons(list);
  }

  /* ==================== 4. MISTAKES & BOOKMARKS ==================== */

  function renderReviewView() {
    const all = getAllQuestions();
    const chFilter = document.getElementById("revChapterFilter").value;

    const wrongNow = all.filter((q) => appState.stats[q.id]?.lastCorrect === false);
    const everWrong = all.filter((q) => (appState.stats[q.id]?.wrong || 0) > 0);
    const starredList = all.filter((q) => isStarred(q.id));

    document.getElementById("revTabWrongCount").textContent = String(wrongNow.length);
    document.getElementById("revTabEverWrongCount").textContent = String(everWrong.length);
    document.getElementById("revTabStarCount").textContent = String(starredList.length);

    let items = wrongNow;
    if (reviewTab === "ever_wrong") items = everWrong;
    if (reviewTab === "starred") items = starredList;

    if (chFilter !== "all") {
      items = items.filter((q) => matchesChapterSelection(q, chFilter));
    }

    const showAnswers = document.getElementById("revShowAnswersToggle").checked;
    const container = document.getElementById("reviewBucketList");

    if (!items.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Danh sách trống!</h3>
          <p>Hiện chưa có câu hỏi nào khớp mục này. Hãy tiếp tục Luyện tập hoặc Thi thử qua 4 Chương nhé.</p>
        </div>`;
      return;
    }

    container.innerHTML = items.map((q) => renderStaticQuestionCard(q, showAnswers)).join("");
    bindDynamicStarButtons(container);
    bindDeleteCustomButtons(container);
  }

  /* ==================== 5. QUESTION BANK EXPLORER ==================== */

  function getFilteredBankQuestions() {
    const all = getAllQuestions();
    const kw = normalizeVi(document.getElementById("bankSearchInput").value.trim());
    const chap = document.getElementById("bankChapterFilter").value;
    const topic = document.getElementById("bankTopicFilter").value;
    const status = document.getElementById("bankStatusFilter").value;

    return all.filter((q) => {
      if (!matchesChapterSelection(q, chap)) return false;
      if (topic !== "all" && q.topic !== topic) return false;

      const st = appState.stats[q.id];
      const multi = isMultiQuestion(q);
      if (status === "multi" && !multi) return false;
      if (status === "single" && multi) return false;
      if (status === "correct" && st?.lastCorrect !== true) return false;
      if (status === "wrong" && st?.lastCorrect !== false) return false;
      if (status === "unanswered" && st && st.attempts > 0) return false;
      if (status === "starred" && !isStarred(q.id)) return false;

      if (kw) {
        const hay = normalizeVi(
          `${q.code || ""} ${q.chapter} cau ${q.number} ${q.question} ${q.options.join(" ")} ${q.explanation} ${q.topic}`
        );
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderBankView() {
    const chap = document.getElementById("bankChapterFilter").value;
    renderChapterTabsBar("bankChapterTabsBar", chap, (ch) => {
      document.getElementById("bankChapterFilter").value = ch;
      updateBankTopicOptions();
      document.getElementById("bankTopicFilter").value = "all";
      renderBankView();
    });

    const list = getFilteredBankQuestions();
    const showAns = document.getElementById("bankShowAnswers").checked;
    document.getElementById("bankMatchCount").textContent = String(list.length);

    const container = document.getElementById("bankListContainer");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state"><p>Không tìm thấy câu hỏi nào khớp từ khóa / bộ lọc.</p></div>`;
      return;
    }

    container.innerHTML = list.map((q) => renderStaticQuestionCard(q, showAns)).join("");
    bindDynamicStarButtons(container);
    bindDeleteCustomButtons(container);
  }

  function renderStaticQuestionCard(q, showAnswers) {
    const st = appState.stats[q.id];
    const correctSet = getCorrectIndices(q);
    const multi = isMultiQuestion(q);

    let statPill = "";
    if (st && st.attempts > 0) {
      statPill = st.lastCorrect
        ? `<span class="badge" style="background:var(--success-soft);color:var(--success-text)">Đúng (${st.correct}/${st.attempts})</span>`
        : `<span class="badge" style="background:var(--danger-soft);color:var(--danger-text)">Đang sai (Sai ${st.wrong} lần)</span>`;
    }

    const deleteBtn = q.isCustom
      ? `<button class="btn btn-sm btn-danger-soft" data-del-custom="${q.id}" title="Xóa câu hỏi tự thêm này">Xóa</button>`
      : "";

    const optsHtml = q.options
      .map((optText, idx) => {
        const isRight = correctSet.includes(idx);
        const cls = showAnswers && isRight ? "bank-opt correct-opt" : "bank-opt";
        const marker = showAnswers && isRight ? `✓ ${LETTERS[idx]}.` : `${LETTERS[idx]}.`;
        return `<div class="${cls}"><strong>${marker}</strong> <span>${escapeHtml(optText)}</span></div>`;
      })
      .join("");

    const expHtml = showAnswers
      ? `<div class="bank-exp"><strong>Giải thích:</strong> ${escapeHtml(q.explanation || "Chưa có giải thích.")}</div>`
      : "";

    return `
      <div class="bank-item-card">
        <div class="q-card-top" style="margin-bottom:0.35rem">
          <div class="q-badges">
            <span class="badge badge-chapter">${escapeHtml(q.chapter)}</span>
            <span class="badge badge-primary">Câu ${q.number || q.id}</span>
            ${multi ? `<span class="badge badge-multi">Chọn nhiều đáp án</span>` : ""}
            <span class="badge badge-topic">${escapeHtml(q.topic)}</span>
            ${q.isCustom ? `<span class="badge badge-note">Tự thêm</span>` : ""}
            ${statPill}
          </div>
          <div class="q-top-right">
            ${deleteBtn}
            <button class="star-btn ${isStarred(q.id) ? "active" : ""}" data-star-id="${q.id}" title="Đánh dấu ★">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
          </div>
        </div>
        <div class="bank-item-title">${escapeHtml(q.question)}</div>
        <div class="bank-opts-grid">${optsHtml}</div>
        ${expHtml}
      </div>`;
  }

  function bindDynamicStarButtons(container) {
    container.querySelectorAll("[data-star-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-star-id"));
        toggleStar(id);
        btn.classList.toggle("active", isStarred(id));
        if (document.getElementById("view-review").classList.contains("active")) {
          renderReviewView();
        }
      });
    });
  }

  function bindDeleteCustomButtons(container) {
    container.querySelectorAll("[data-del-custom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-del-custom"));
        if (!window.confirm("Xóa câu hỏi tự thêm này khỏi ngân hàng?")) return;
        appState.customQuestions = appState.customQuestions.filter((q) => q.id !== id);
        delete appState.stats[id];
        appState.starred = appState.starred.filter((s) => s !== id);
        saveState();
        populateAllFilterControls();
        rebuildPracticeDeck(false);
        renderBankView();
        renderReviewView();
        refreshGlobalBadges();
        showToast("Đã xóa câu hỏi tự thêm.");
      });
    });
  }

  /* ==================== 6. IMPORT & BACKUP ==================== */

  function parseRawQuestionsText(rawText, defaultChapter, defaultTopic) {
    const lines = rawText
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    const parsed = [];
    const errors = [];
    let cur = null;
    let activeChapter = defaultChapter || "Chương 5";

    const flushCurrent = () => {
      if (!cur) return;
      if (cur.options.length < 2 || cur.options.length > 6) {
        errors.push(`"${cur.question.slice(0, 42)}...": cần từ 2 đến 6 phương án (hiện có ${cur.options.length}).`);
      } else if (!cur.answers.length) {
        errors.push(`"${cur.question.slice(0, 42)}...": chưa đánh dấu đáp án đúng (dùng ✓, *, **in đậm**, hoặc 'Đáp án: A, C').`);
      } else {
        cur.answers = Array.from(new Set(cur.answers)).sort((a, b) => a - b);
        cur.multi = cur.multi || cur.answers.length > 1;
        parsed.push(cur);
      }
      cur = null;
    };

    for (const line of lines) {
      const chMatch = line.match(/^CHƯƠNG\s+(\d+)\s*(?::|$)/i);
      if (chMatch) {
        flushCurrent();
        activeChapter = `Chương ${chMatch[1]}`;
        continue;
      }

      const qMatch = line.match(/^(?:\*\*)?(?:Câu\s*(\d+)|(\d+))[\.:]\s*(?:\*\*)?\s*(.+)$/i);
      if (qMatch && !/^(?:[-•✓]\s*)?(?:\*+)?[a-fA-F][\.\)]/.test(line)) {
        flushCurrent();
        const num = Number(qMatch[1] || qMatch[2]);
        let qBody = qMatch[3].replace(/\*\*$/g, "").trim();
        let multi = false;
        if (/\[Chọn nhiều đáp án\]/i.test(qBody)) {
          multi = true;
          qBody = qBody.replace(/\[Chọn nhiều đáp án\]/gi, "").trim();
        }
        cur = {
          origNum: num,
          question: qBody,
          options: [],
          answers: [],
          multi,
          explanation: "",
          chapter: activeChapter,
          topic: defaultTopic || "Bảo mật Cơ sở dữ liệu",
        };
        continue;
      }

      if (!cur) continue;

      const expMatch = line.match(/^\*?Giải\s*thích\s*:?\*?\s*:?\s*(.+)$/i);
      if (expMatch) {
        cur.explanation = expMatch[1].trim();
        continue;
      }

      const ansMatch = line.match(/^(?:Đáp\s*án(?:\s*đúng)?|Answer)\s*[:\-]\s*([a-fA-F,\s]+)$/i);
      if (ansMatch) {
        const letters = ansMatch[1].toUpperCase().match(/[A-F]/g) || [];
        cur.answers = letters.map((ch) => ch.charCodeAt(0) - 65);
        continue;
      }

      const optMatch = line.match(/^(?:[-•]\s*)?(✓|\*{1,2})?\s*([a-fA-F])[\.\)]\s*(.+)$/);
      if (optMatch && cur.options.length < 6) {
        let optBody = optMatch[3].trim();
        let marked = Boolean(optMatch[1]);
        if (/^\*\*.+\*\*$/.test(optBody)) {
          marked = true;
          optBody = optBody.replace(/^\*\*|\*\*$/g, "").trim();
        } else if (optMatch[1] === "**" && optBody.endsWith("**")) {
          optBody = optBody.slice(0, -2).trim();
        }
        const idx = cur.options.length;
        cur.options.push(optBody);
        if (marked) cur.answers.push(idx);
        continue;
      }

      if (cur.explanation) cur.explanation += " " + line;
      else if (cur.options.length === 0) cur.question += " " + line;
    }
    flushCurrent();
    return { parsed, errors };
  }

  function renderImportMeta() {
    const el = document.getElementById("customQuestionsCount");
    if (el) el.textContent = String(appState.customQuestions.length);
  }

  function nextQuestionIds(chapterName) {
    const all = getAllQuestions();
    const maxId = all.reduce((m, q) => Math.max(m, Number(q.id) || 0), 380);
    const chapQs = all.filter((q) => q.chapter === chapterName);
    const maxChapNum = chapQs.reduce((m, q) => Math.max(m, Number(q.number) || 0), 0);
    const chNoMatch = chapterName.match(/(\d+)/);
    const chNo = chNoMatch ? Number(chNoMatch[1]) : 5;
    return { nextId: maxId + 1, nextChapNum: maxChapNum + 1, chNo };
  }

  /* ==================== EVENT BINDINGS ==================== */

  function initEvents() {
    document.getElementById("brandHomeBtn").addEventListener("click", () => switchView("dashboard"));
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      applyTheme(appState.theme === "dark" ? "light" : "dark");
    });

    // Dashboard CTAs
    document.getElementById("dashContinuePracticeBtn").addEventListener("click", () => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracFilterMode").value = "all";
      rebuildPracticeDeck(false);
      switchView("practice");
    });

    document.getElementById("dashQuickExamBtn").addEventListener("click", () => {
      switchView("exam");
      populateExamSetup();
      startMockExam(true);
    });

    document.getElementById("dashMultiChoiceDrillBtn").addEventListener("click", () => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracFilterMode").value = "multi";
      document.getElementById("pracChapterSelect").value = "all";
      updatePracticeTopicOptions();
      document.getElementById("pracTopicSelect").value = "all";
      rebuildPracticeDeck(true);
      switchView("practice");
    });

    document.getElementById("dashReviewWrongBtn").addEventListener("click", launchWrongDrill);
    document.getElementById("dashTopicChapterFilter").addEventListener("change", () =>
      renderDashboardTopics(getAllQuestions())
    );

    document.getElementById("statCardWrong").addEventListener("click", () => {
      reviewTab = "wrong";
      syncReviewTabButtons();
      switchView("review");
    });

    document.getElementById("statCardStarred").addEventListener("click", () => {
      reviewTab = "starred";
      syncReviewTabButtons();
      switchView("review");
    });

    document.getElementById("clearExamHistoryBtn").addEventListener("click", () => {
      if (!appState.examHistory.length) return;
      if (!window.confirm("Xóa toàn bộ lịch sử các lần thi thử?")) return;
      appState.examHistory = [];
      saveState();
      renderDashboard();
      showToast("Đã xóa lịch sử thi thử.");
    });

    // Practice toolbar
    document.getElementById("pracChapterSelect").addEventListener("change", () => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      updatePracticeTopicOptions();
      document.getElementById("pracTopicSelect").value = "all";
      rebuildPracticeDeck(true);
      renderPracticeView();
    });

    ["pracFilterMode", "pracTopicSelect", "pracShuffleQuestions"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        practice.customSubsetIds = null;
        practice.customSubsetLabel = "";
        rebuildPracticeDeck(true);
        renderPracticeView();
      });
    });

    document.getElementById("pracShuffleOptions").addEventListener("change", () => {
      buildPracticeOptionOrders();
      renderPracticeView();
    });

    document.getElementById("pracResetSessionBtn").addEventListener("click", () => {
      rebuildPracticeDeck(true);
      renderPracticeView();
      showToast("Đã làm mới lượt luyện tập hiện tại.");
    });

    document.getElementById("pracResetFilterBtn").addEventListener("click", () => {
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracFilterMode").value = "all";
      document.getElementById("pracChapterSelect").value = "all";
      updatePracticeTopicOptions();
      document.getElementById("pracTopicSelect").value = "all";
      rebuildPracticeDeck(true);
      renderPracticeView();
    });

    document.querySelectorAll("[data-prac-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        practice.style = btn.dataset.pracStyle;
        practice.flashFlipped = false;
        document.querySelectorAll("[data-prac-style]").forEach((b) =>
          b.classList.toggle("active", b.dataset.pracStyle === practice.style)
        );
        renderPracticeView();
      });
    });

    document.getElementById("pracCheckMultiBtn").addEventListener("click", submitPracticeMultiQuestion);

    document.getElementById("pracStarBtn").addEventListener("click", () => {
      const qId = practice.deckIds[practice.currentIndex];
      if (qId !== undefined) {
        toggleStar(qId);
        renderPracticeView();
      }
    });

    document.getElementById("pracPrevBtn").addEventListener("click", () => {
      if (practice.currentIndex > 0) {
        practice.currentIndex--;
        practice.flashFlipped = false;
        renderPracticeView();
      }
    });

    document.getElementById("pracNextBtn").addEventListener("click", () => {
      if (practice.currentIndex < practice.deckIds.length - 1) {
        practice.currentIndex++;
        practice.flashFlipped = false;
        renderPracticeView();
      }
    });

    // Flashcard
    document.getElementById("flashcardScene").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      practice.flashFlipped = !practice.flashFlipped;
      renderPracticeView();
    });

    document.getElementById("fcMarkWrongBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const qId = practice.deckIds[practice.currentIndex];
      const q = getQuestionMap().get(qId);
      if (!q) return;
      practice.sessionState[qId] = { selected: [], submitted: true };
      recordAttempt(qId, false, []);
      advanceFlashcard();
    });

    document.getElementById("fcMarkRightBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      const qId = practice.deckIds[practice.currentIndex];
      const q = getQuestionMap().get(qId);
      if (!q) return;
      const ans = getCorrectIndices(q);
      practice.sessionState[qId] = { selected: ans, submitted: true };
      recordAttempt(qId, true, ans);
      advanceFlashcard();
    });

    // Mock Exam
    document.getElementById("examSelectAllChapsBtn").addEventListener("click", () => {
      document.querySelectorAll(".exam-chap-cb").forEach((cb) => (cb.checked = true));
    });
    document.getElementById("examSelectPart1Btn").addEventListener("click", () => {
      document.querySelectorAll(".exam-chap-cb").forEach((cb) => {
        cb.checked = ["Chương 1", "Chương 2", "Chương 3", "Chương 4"].includes(cb.value);
      });
    });
    document.getElementById("examSelectPart2Btn").addEventListener("click", () => {
      document.querySelectorAll(".exam-chap-cb").forEach((cb) => {
        cb.checked = ["Chương 5", "Chương 6", "Chương 7"].includes(cb.value);
      });
    });
    document.getElementById("startExamBtn").addEventListener("click", () => startMockExam(false));
    document.getElementById("submitExamBtn").addEventListener("click", () => finishMockExam(false));
    document.getElementById("cancelExamBtn").addEventListener("click", () => {
      if (!window.confirm("Hủy bài thi thử hiện tại? Kết quả sẽ không được lưu.")) return;
      if (exam.timerId) clearInterval(exam.timerId);
      exam.active = false;
      document.getElementById("examActivePanel").classList.add("hidden");
      document.getElementById("examSetupPanel").classList.remove("hidden");
    });

    document.getElementById("examFlagBtn").addEventListener("click", () => {
      if (!exam.active) return;
      const it = exam.items[exam.currentIndex];
      it.flagged = !it.flagged;
      renderActiveExamQuestion();
    });

    document.getElementById("examPrevBtn").addEventListener("click", () => {
      if (exam.currentIndex > 0) {
        exam.currentIndex--;
        renderActiveExamQuestion();
      }
    });

    document.getElementById("examNextBtn").addEventListener("click", () => {
      if (exam.currentIndex < exam.items.length - 1) {
        exam.currentIndex++;
        renderActiveExamQuestion();
      }
    });

    document.getElementById("newExamBtn").addEventListener("click", () => {
      document.getElementById("examResultPanel").classList.add("hidden");
      document.getElementById("examSetupPanel").classList.remove("hidden");
      populateExamSetup();
    });

    document.getElementById("practiceExamMistakesBtn").addEventListener("click", () => {
      if (!exam.lastResult?.mistakeIds?.length) return;
      practice.customSubsetIds = exam.lastResult.mistakeIds.slice();
      practice.customSubsetLabel = `Câu sai đề thi (${practice.customSubsetIds.length} câu)`;
      rebuildPracticeDeck(true);
      switchView("practice");
    });

    document.querySelectorAll("[data-res-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        exam.resFilter = btn.dataset.resFilter;
        document.querySelectorAll("[data-res-filter]").forEach((b) =>
          b.classList.toggle("active", b.dataset.resFilter === exam.resFilter)
        );
        renderExamReviewCards();
      });
    });

    // Review View
    document.querySelectorAll("[data-rev-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        reviewTab = btn.dataset.revTab;
        syncReviewTabButtons();
        renderReviewView();
      });
    });
    document.getElementById("revChapterFilter").addEventListener("change", renderReviewView);
    document.getElementById("revShowAnswersToggle").addEventListener("change", renderReviewView);
    document.getElementById("drillWrongNowBtn").addEventListener("click", launchWrongDrill);
    document.getElementById("drillStarredNowBtn").addEventListener("click", () => {
      if (!appState.starred.length) {
        showToast("Bạn chưa đánh dấu ★ câu hỏi nào.");
        return;
      }
      practice.customSubsetIds = null;
      practice.customSubsetLabel = "";
      document.getElementById("pracFilterMode").value = "starred";
      document.getElementById("pracChapterSelect").value = "all";
      updatePracticeTopicOptions();
      document.getElementById("pracTopicSelect").value = "all";
      rebuildPracticeDeck(true);
      switchView("practice");
    });

    // Bank Explorer
    document.getElementById("bankSearchInput").addEventListener("input", renderBankView);
    document.getElementById("bankChapterFilter").addEventListener("change", () => {
      updateBankTopicOptions();
      document.getElementById("bankTopicFilter").value = "all";
      renderBankView();
    });
    ["bankTopicFilter", "bankStatusFilter", "bankShowAnswers"].forEach((id) => {
      document.getElementById(id).addEventListener("change", renderBankView);
    });

    document.getElementById("practiceFilteredBankBtn").addEventListener("click", () => {
      const list = getFilteredBankQuestions();
      if (!list.length) {
        showToast("Danh sách đang lọc trống!");
        return;
      }
      practice.customSubsetIds = list.map((q) => q.id);
      practice.customSubsetLabel = `Bộ lọc Tra cứu (${list.length} câu)`;
      rebuildPracticeDeck(true);
      switchView("practice");
    });

    // Import & Manual Add
    document.getElementById("previewImportBtn").addEventListener("click", () => {
      const raw = document.getElementById("importRawText").value;
      const ch = document.getElementById("importDefaultChapter").value.trim();
      const tp = document.getElementById("importDefaultTopic").value.trim();
      const { parsed, errors } = parseRawQuestionsText(raw, ch, tp);
      const box = document.getElementById("importPreviewBox");
      box.classList.remove("hidden");

      if (!raw.trim()) {
        box.innerHTML = `<p class="text-danger">Vui lòng dán nội dung câu hỏi vào ô văn bản phía trên.</p>`;
        return;
      }

      let html = `<p><strong>Nhận diện hợp lệ: ${parsed.length} câu hỏi.</strong></p>`;
      if (errors.length) {
        html +=
          `<div style="color:var(--danger-text);margin-bottom:0.6rem"><strong>Lưu ý (${errors.length} mục cần kiểm tra):</strong><ul>` +
          errors.map((e) => `<li>${escapeHtml(e)}</li>`).join("") +
          `</ul></div>`;
      }
      if (parsed.length) {
        html += parsed
          .slice(0, 10)
          .map((q, i) => {
            const ansText = q.answers.map((a) => `${LETTERS[a]}. ${q.options[a]}`).join(" | ");
            return `<div style="margin-bottom:0.5rem;padding-bottom:0.5rem;border-bottom:1px solid var(--border)">
                <strong>[${escapeHtml(q.chapter)}] ${i + 1}. ${escapeHtml(q.question)}</strong> ${
              q.multi ? '<span class="badge badge-multi">Nhiều ĐA</span>' : ""
            }<br/>
                <span style="color:var(--success-text)">✓ ${escapeHtml(ansText)}</span>
              </div>`;
          })
          .join("");
      }
      box.innerHTML = html;
    });

    document.getElementById("commitImportBtn").addEventListener("click", () => {
      const raw = document.getElementById("importRawText").value;
      const ch = document.getElementById("importDefaultChapter").value.trim() || "Chương 5";
      const tp = document.getElementById("importDefaultTopic").value.trim() || "Bảo mật Cơ sở dữ liệu";
      const { parsed, errors } = parseRawQuestionsText(raw, ch, tp);

      if (!parsed.length) {
        showToast("Chưa tách được câu hỏi hợp lệ. Hãy bấm 'Xem trước' để kiểm tra!");
        document.getElementById("previewImportBtn").click();
        return;
      }
      if (errors.length) {
        const proceed = window.confirm(
          `Tách được ${parsed.length} câu hợp lệ, còn ${errors.length} câu thiếu đáp án/phương án sẽ bị bỏ qua. Tiếp tục lưu ${parsed.length} câu hợp lệ?`
        );
        if (!proceed) return;
      }

      for (const item of parsed) {
        const { nextId, nextChapNum, chNo } = nextQuestionIds(item.chapter);
        appState.customQuestions.push({
          id: nextId,
          chapter: item.chapter,
          chapterNo: chNo,
          number: nextChapNum,
          code: `C${chNo}-${String(nextChapNum).padStart(2, "0")}`,
          question: item.question,
          options: item.options,
          answers: item.answers,
          answer: item.answers[0],
          multi: item.multi,
          explanation: item.explanation,
          topic: item.topic,
          isCustom: true,
        });
      }
      saveState();
      document.getElementById("importRawText").value = "";
      document.getElementById("importPreviewBox").classList.add("hidden");
      populateAllFilterControls();
      rebuildPracticeDeck(false);
      renderImportMeta();
      refreshGlobalBadges();
      showToast(`Đã thêm thành công ${parsed.length} câu hỏi mới!`);
    });

    document.getElementById("manualAddForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ch = document.getElementById("manChapter").value.trim() || "Chương 1";
      const tp = document.getElementById("manTopic").value.trim() || "Kiến thức bổ sung";
      const qText = document.getElementById("manQuestion").value.trim();

      const rawOpts = [0, 1, 2, 3, 4].map((i) => document.getElementById("manOpt" + i).value.trim());
      const checkedSet = new Set(
        Array.from(document.querySelectorAll('input[name="manCorrect"]:checked')).map((el) => Number(el.value))
      );

      const finalOpts = [];
      const finalAnswers = [];
      rawOpts.forEach((txt, idx) => {
        if (txt) {
          if (checkedSet.has(idx)) finalAnswers.push(finalOpts.length);
          finalOpts.push(txt);
        }
      });

      if (!qText || finalOpts.length < 3) {
        showToast("Vui lòng nhập nội dung câu hỏi và tối thiểu 3 phương án A, B, C!");
        return;
      }
      if (!finalAnswers.length) {
        showToast("Vui lòng tích chọn ít nhất 1 ô vuông làm đáp án đúng!");
        return;
      }

      const exp = document.getElementById("manExplanation").value.trim();
      const { nextId, nextChapNum, chNo } = nextQuestionIds(ch);

      appState.customQuestions.push({
        id: nextId,
        chapter: ch,
        chapterNo: chNo,
        number: nextChapNum,
        code: `C${chNo}-${String(nextChapNum).padStart(2, "0")}`,
        question: qText,
        options: finalOpts,
        answers: finalAnswers,
        answer: finalAnswers[0],
        multi: finalAnswers.length > 1,
        explanation: exp,
        topic: tp,
        isCustom: true,
      });
      saveState();

      document.getElementById("manQuestion").value = "";
      [0, 1, 2, 3, 4].forEach((i) => (document.getElementById("manOpt" + i).value = ""));
      document.getElementById("manExplanation").value = "";
      populateAllFilterControls();
      rebuildPracticeDeck(false);
      renderImportMeta();
      refreshGlobalBadges();
      showToast(`Đã thêm ${ch} · Câu ${nextChapNum}!`);
    });

    // Backup & Reset
    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `atweb-290cau-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải xuống file sao lưu JSON.");
    });

    document.getElementById("importJsonFile").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (typeof imported !== "object" || imported === null) throw new Error("Invalid JSON");
          appState = {
            ...cloneData(defaultState),
            ...imported,
            stats: imported.stats || {},
            starred: Array.isArray(imported.starred) ? imported.starred : [],
            customQuestions: Array.isArray(imported.customQuestions) ? imported.customQuestions : [],
            examHistory: Array.isArray(imported.examHistory) ? imported.examHistory : [],
          };
          saveState();
          applyTheme(appState.theme);
          populateAllFilterControls();
          rebuildPracticeDeck(true);
          renderImportMeta();
          refreshGlobalBadges();
          showToast("Đã khôi phục dữ liệu từ file Backup!");
        } catch {
          showToast("File JSON không hợp lệ!");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("resetProgressOnlyBtn").addEventListener("click", () => {
      if (!window.confirm("Xóa toàn bộ thống kê đúng/sai và lịch sử thi thử (giữ lại câu đánh dấu ★ và câu tự thêm)?"))
        return;
      appState.stats = {};
      appState.examHistory = [];
      appState.lastPracticeId = null;
      practice.sessionState = {};
      saveState();
      refreshGlobalBadges();
      showToast("Đã đặt lại tiến độ học tập.");
    });

    document.getElementById("clearCustomQuestionsBtn").addEventListener("click", () => {
      if (!appState.customQuestions.length) {
        showToast("Hiện không có câu hỏi tự thêm nào.");
        return;
      }
      if (!window.confirm(`Xóa toàn bộ ${appState.customQuestions.length} câu hỏi tự Import (giữ nguyên 380 câu gốc)?`))
        return;
      appState.customQuestions = [];
      saveState();
      populateAllFilterControls();
      rebuildPracticeDeck(true);
      renderImportMeta();
      refreshGlobalBadges();
      showToast("Đã xóa các câu tự Import.");
    });

    document.addEventListener("keydown", handleGlobalKeydown);
  }

  function advanceFlashcard() {
    if (practice.currentIndex < practice.deckIds.length - 1) {
      practice.currentIndex++;
      practice.flashFlipped = false;
    } else {
      showToast("Bạn đã hoàn thành thẻ cuối cùng trong danh sách!");
    }
    renderPracticeView();
  }

  function launchWrongDrill() {
    const wrongCount = getAllQuestions().filter((q) => appState.stats[q.id]?.lastCorrect === false).length;
    if (!wrongCount) {
      showToast("Tuyệt vời! Hiện không có câu nào đang làm sai.");
      return;
    }
    practice.customSubsetIds = null;
    practice.customSubsetLabel = "";
    document.getElementById("pracFilterMode").value = "wrong";
    document.getElementById("pracChapterSelect").value = "all";
    updatePracticeTopicOptions();
    document.getElementById("pracTopicSelect").value = "all";
    rebuildPracticeDeck(true);
    switchView("practice");
  }

  function syncReviewTabButtons() {
    document.querySelectorAll("[data-rev-tab]").forEach((b) =>
      b.classList.toggle("active", b.dataset.revTab === reviewTab)
    );
  }

  function handleGlobalKeydown(e) {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();
    const choiceMap = { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5, a: 0, b: 1, c: 2, d: 3, e: 4, f: 5 };

    // Practice view shortcuts
    if (document.getElementById("view-practice").classList.contains("active") && practice.deckIds.length) {
      const qId = practice.deckIds[practice.currentIndex];
      const q = getQuestionMap().get(qId);
      if (!q) return;
      const optOrder = practice.optionOrders[q.id] || rangeIndices(q.options.length);

      if (practice.style === "quiz" && choiceMap[key] !== undefined && choiceMap[key] < optOrder.length) {
        e.preventDefault();
        handlePracticeOptionClick(q, optOrder[choiceMap[key]]);
        return;
      }
      if (practice.style === "quiz" && key === "enter" && isMultiQuestion(q)) {
        const sess = practice.sessionState[q.id];
        if (sess && !sess.submitted) {
          e.preventDefault();
          submitPracticeMultiQuestion();
          return;
        }
      }
      if (key === "arrowright") {
        e.preventDefault();
        document.getElementById("pracNextBtn").click();
        return;
      }
      if (key === "arrowleft") {
        e.preventDefault();
        document.getElementById("pracPrevBtn").click();
        return;
      }
      if (key === "s") {
        e.preventDefault();
        document.getElementById("pracStarBtn").click();
        return;
      }
      if (key === " ") {
        e.preventDefault();
        if (practice.style === "flashcard") {
          practice.flashFlipped = !practice.flashFlipped;
          renderPracticeView();
        } else if (practice.sessionState[q.id]?.submitted) {
          document.getElementById("pracNextBtn").click();
        }
      }
    }

    // Active Exam shortcuts
    if (exam.active && document.getElementById("view-exam").classList.contains("active")) {
      const item = exam.items[exam.currentIndex];
      if (!item) return;
      const q = getQuestionMap().get(item.qId);
      if (!q) return;

      // Note: 'f' sets flag only if question has < 6 options
      if (key === "f" && item.optionOrder.length < 6) {
        e.preventDefault();
        document.getElementById("examFlagBtn").click();
        return;
      }
      if (choiceMap[key] !== undefined && choiceMap[key] < item.optionOrder.length) {
        e.preventDefault();
        toggleExamChoice(item, q, item.optionOrder[choiceMap[key]]);
        return;
      }
      if (key === "arrowright") {
        e.preventDefault();
        document.getElementById("examNextBtn").click();
        return;
      }
      if (key === "arrowleft") {
        e.preventDefault();
        document.getElementById("examPrevBtn").click();
      }
    }
  }

  /* ==================== BOOTSTRAP ==================== */

  function init() {
    applyTheme(appState.theme);
    populateAllFilterControls();
    populateExamSetup();
    rebuildPracticeDeck(false);
    initEvents();
    renderDashboard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
