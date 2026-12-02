const STORAGE_KEY = "secplus_grc_academy_v1";

const DEFAULT_STATE = {
  studentName: "Faisal Rakan",
  theme: "light",
  fontScale: 1,
  arPeek: false,
  passThreshold: 80,
  freeMode: false,
  ttsRate: 0.95,
  xp: 0,
  streak: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  weeklyMinutes: 0,
  completedLessons: {}, // { lessonId: bestScore }
  bookmarks: [],
  notes: {}, // { lessonId: text }
  masteredAcronyms: [],
  mistakes: [], // question IDs
  examHistory: [],
  roadmapDone: [],
  customCards: [],
  cardProgress: {}, // { term: { box: 1, next: ts } }
  risks: [
    { id: 1, asset: "Corporate Email / M365", threat: "Spear Phishing & Credential Theft", l: 4, i: 5, treatment: "Mitigate", owner: "IAM & Security Team" },
    { id: 2, asset: "Customer Portal DB", threat: "Unpatched SQL Injection", l: 3, i: 5, treatment: "Mitigate", owner: "AppSec Lead" },
    { id: 3, asset: "Third-Party HR Vendor", threat: "PDPL Personal Data Breach", l: 3, i: 4, treatment: "Transfer", owner: "GRC & Legal" }
  ],
  ncaStatus: { "1-1-1": "Implemented", "1-2-1": "Partially", "2-2-1": "Implemented", "2-12-1": "Partially" }
};

const App = {
  state: null,
  view: "dashboard",
  activeLessonId: null,
  activeTrackId: "D1",
  activeLabTab: "controls",
  activeGrcTab: "risk",
  examSession: null,
  drillTimer: null,
  timer: { mode: 25, secs: 1500, running: false, interval: null },
  fcIndex: 0,
  fcFlipped: false,
  irOrder: [...PBQ_IR_CORRECT].sort(() => Math.random() - 0.5),

  init() {
    this.loadState();
    this.updateStreak();
    this.applyPrefs();
    this.bindGlobalEvents();
    this.renderSidebarStats();
    this.navigate("dashboard");
  },

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.state = raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : JSON.parse(JSON.stringify(DEFAULT_STATE));
    } catch { this.state = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  },

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    this.renderSidebarStats();
  },

  updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.state.lastActiveDate !== today) {
      const diff = (new Date(today) - new Date(this.state.lastActiveDate)) / 86400000;
      this.state.streak = diff <= 1.5 ? this.state.streak + 1 : 1;
      this.state.lastActiveDate = today;
      this.save();
    }
  },

  applyPrefs() {
    document.documentElement.setAttribute("data-theme", this.state.theme);
    document.documentElement.style.setProperty("--font-scale", this.state.fontScale);
    document.body.classList.toggle("ar-peek", this.state.arPeek);
    document.getElementById("btn-theme").textContent = this.state.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("btn-ar-peek").classList.toggle("active-toggle", this.state.arPeek);
  },

  toast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.getElementById("toast-container").appendChild(el);
    setTimeout(() => el.remove(), 3000);
  },

  addXP(pts) {
    this.state.xp += pts;
    this.save();
  },

  getRank(xp) {
    if (xp >= 1500) return "CISO Advisor";
    if (xp >= 900) return "Lead Auditor";
    if (xp >= 450) return "GRC Specialist";
    if (xp >= 150) return "Junior Analyst";
    return "Cyber Cadet";
  },

  renderSidebarStats() {
    document.getElementById("sb-rank").textContent = this.getRank(this.state.xp);
    document.getElementById("sb-xp").textContent = `${this.state.xp} XP`;
    document.getElementById("sb-xp-bar").style.width = `${Math.min(100, (this.state.xp % 500) / 5)}%`;
    document.getElementById("sb-streak").textContent = this.state.streak;
    document.getElementById("sb-week-hrs").textContent = (this.state.weeklyMinutes / 60).toFixed(1);
    document.getElementById("nav-mistakes-badge").textContent = this.state.mistakes.length;
  },

  bindGlobalEvents() {
    document.querySelectorAll(".nav-item").forEach(btn =>
      btn.addEventListener("click", () => this.navigate(btn.dataset.view))
    );
    document.getElementById("btn-sidebar").onclick = () => document.body.classList.toggle("sidebar-collapsed");
    document.getElementById("btn-focus").onclick = () => {
      document.body.classList.toggle("focus-mode");
      this.toast(document.body.classList.contains("focus-mode") ? "Focus Mode ON" : "Focus Mode OFF");
    };
    document.getElementById("btn-theme").onclick = () => {
      this.state.theme = this.state.theme === "dark" ? "light" : "dark";
      this.applyPrefs(); this.save();
    };
    document.getElementById("btn-ar-peek").onclick = () => {
      this.state.arPeek = !this.state.arPeek;
      this.applyPrefs(); this.save();
    };
    document.getElementById("btn-font").onclick = () => {
      const scales = [0.92, 1, 1.12];
      this.state.fontScale = scales[(scales.indexOf(this.state.fontScale) + 1) % scales.length];
      this.applyPrefs(); this.save();
    };

    // Pomodoro Timer
    document.getElementById("btn-timer-toggle").onclick = () => this.toggleTimer();
    document.getElementById("btn-timer-mode").onclick = () => {
      this.stopTimer();
      this.timer.mode = this.timer.mode === 25 ? 50 : 25;
      this.timer.secs = this.timer.mode * 60;
      document.getElementById("btn-timer-mode").textContent = `${this.timer.mode}m`;
      this.updateTimerUI();
    };
    document.getElementById("btn-timer-reset").onclick = () => {
      this.stopTimer(); this.timer.secs = this.timer.mode * 60; this.updateTimerUI();
    };

    // Popover & Term click/double-click
    document.getElementById("pop-close").onclick = () => this.hidePopover();
    document.addEventListener("click", (e) => {
      const termEl = e.target.closest(".term-link");
      if (termEl) { this.showPopover(termEl.dataset.term, e.clientX, e.clientY); return; }
      if (!e.target.closest("#term-popover")) this.hidePopover();
    });
    document.addEventListener("dblclick", (e) => {
      if (!e.target.closest(".lesson-article")) return;
      const sel = window.getSelection().toString().trim();
      if (sel.length >= 2) this.lookupAndShow(sel, e.clientX, e.clientY);
    });

    // Command Palette (Cmd+K / Ctrl+K) & Shortcuts
    document.getElementById("btn-cmdk").onclick = () => this.openCmdK();
    document.getElementById("cmdk-modal").onclick = (e) => { if (e.target.id === "cmdk-modal") this.closeCmdK(); };
    document.getElementById("cmdk-input").addEventListener("input", (e) => this.renderCmdK(e.target.value));
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); this.openCmdK(); }
      if (e.key === "Escape") { this.closeCmdK(); this.hidePopover(); this.closeCert(); }
      if (this.view === "flashcards" && e.code === "Space" && document.activeElement.tagName !== "INPUT") {
        e.preventDefault(); this.flipFlashcard();
      }
    });

    // Backup Import
    document.getElementById("import-file").addEventListener("change", (e) => this.handleImport(e));
  },

  // --- Timer & Audio Chime ---
  toggleTimer() {
    if (this.timer.running) { this.stopTimer(); return; }
    this.timer.running = true;
    document.getElementById("btn-timer-toggle").textContent = "⏸";
    this.timer.interval = setInterval(() => {
      this.timer.secs--;
      if (this.timer.secs % 60 === 0) { this.state.weeklyMinutes++; this.save(); }
      this.updateTimerUI();
      if (this.timer.secs <= 0) {
        this.stopTimer();
        this.playChime();
        this.addXP(25);
        this.toast("Study session complete! +25 XP");
        this.timer.secs = this.timer.mode * 60;
        this.updateTimerUI();
      }
    }, 1000);
  },
  stopTimer() {
    this.timer.running = false;
    clearInterval(this.timer.interval);
    document.getElementById("btn-timer-toggle").textContent = "▶";
  },
  updateTimerUI() {
    const m = String(Math.floor(this.timer.secs / 60)).padStart(2, "0");
    const s = String(this.timer.secs % 60).padStart(2, "0");
    document.getElementById("timer-display").textContent = `${m}:${s}`;
  },
  playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator(); const g = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(660, ctx.currentTime);
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.connect(g); g.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.8);
    } catch {}
  },

  // --- Speech & Arabic Popover ---
  speak(text) {
    if (!("speechSynthesis" in window)) return this.toast("Speech synthesis unavailable.");
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = this.state.ttsRate;
    window.speechSynthesis.speak(u);
  },

  annotateTerms(html) {
    const sorted = [...GLOSSARY].sort((a, b) => b.term.length - a.term.length);
    const map = Object.fromEntries(sorted.map(g => [g.term.toLowerCase(), g]));
    const pattern = new RegExp(`\\b(${sorted.map(g => g.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "gi");
    return html.split(/(<[^>]+>)/g).map(seg => {
      if (seg.startsWith("<")) return seg;
      return seg.replace(pattern, (m) => {
        const g = map[m.toLowerCase()];
        return `<span class="term-link" data-term="${g.term}">${m}<span class="ar-inline">(${g.ar})</span></span>`;
      });
    }).join("");
  },

  lookupAndShow(query, x, y) {
    const q = query.toLowerCase();
    const match = GLOSSARY.find(g => g.term.toLowerCase() === q || g.term.toLowerCase().includes(q) || g.full.toLowerCase().includes(q));
    if (match) this.showPopover(match.term, x, y);
  },

  showPopover(termName, x, y) {
    const item = GLOSSARY.find(g => g.term.toLowerCase() === termName.toLowerCase());
    if (!item) return;
    const pop = document.getElementById("term-popover");
    document.getElementById("pop-term").textContent = item.term;
    document.getElementById("pop-domain").textContent = item.domain;
    document.getElementById("pop-full").textContent = item.full;
    document.getElementById("pop-ar").textContent = item.ar;
    document.getElementById("pop-desc").textContent = item.desc;
    document.getElementById("pop-speak").onclick = () => this.speak(`${item.term}. ${item.full}`);
    pop.classList.remove("hidden");
    const left = Math.min(window.innerWidth - 340, Math.max(12, x - 40));
    const top = Math.min(window.innerHeight - 230, Math.max(66, y + 14));
    pop.style.left = `${left}px`; pop.style.top = `${top}px`;
  },
  hidePopover() { document.getElementById("term-popover").classList.add("hidden"); },

  // --- Command Palette ---
  openCmdK() {
    document.getElementById("cmdk-modal").classList.remove("hidden");
    const inp = document.getElementById("cmdk-input");
    inp.value = ""; inp.focus(); this.renderCmdK("");
  },
  closeCmdK() { document.getElementById("cmdk-modal").classList.add("hidden"); },
  renderCmdK(q) {
    const term = q.trim().toLowerCase();
    const items = [];
    TRACKS.forEach(t => t.lessons.forEach(l => {
      if (!term || l.title.toLowerCase().includes(term) || l.obj.toLowerCase().includes(term))
        items.push({ label: `📚 ${l.title}`, meta: t.id, run: () => { this.activeTrackId = t.id; this.openLesson(l.id); } });
    }));
    GLOSSARY.forEach(g => {
      if (!term || g.term.toLowerCase().includes(term) || g.ar.includes(term) || g.full.toLowerCase().includes(term))
        items.push({ label: `🔤 ${g.term} — ${g.ar}`, meta: g.domain, run: () => { this.navigate("acronyms"); setTimeout(() => { const s = document.getElementById("acr-search"); if (s) { s.value = g.term; this.renderAcronymRows(); } }, 20); } });
    });
    const tools = [
      { label: "🛡️ Risk Register & 5x5 Heat Matrix", meta: "GRC", run: () => { this.activeGrcTab = "risk"; this.navigate("grc-workspace"); } },
      { label: "🇸🇦 NCA ECC Compliance Gap Simulator", meta: "NCA", run: () => { this.activeGrcTab = "nca"; this.navigate("grc-workspace"); } },
      { label: "📄 Information Security Policy Generator", meta: "Tool", run: () => this.navigate("policy") },
      { label: "⏱️ Start Timed Mock Exam", meta: "Exam", run: () => this.navigate("exam") }
    ];
    tools.forEach(t => { if (!term || t.label.toLowerCase().includes(term)) items.push(t); });

    const box = document.getElementById("cmdk-results");
    box.innerHTML = items.slice(0, 14).map((it, i) =>
      `<div class="cmdk-item" data-idx="${i}"><span>${it.label}</span><span class="badge">${it.meta}</span></div>`
    ).join("") || `<div style="padding:14px;color:var(--muted)">No matching results.</div>`;
    box.querySelectorAll(".cmdk-item").forEach((el, idx) => el.onclick = () => { this.closeCmdK(); items[idx].run(); });
  },

  // --- Navigation Router ---
  navigate(view) {
    this.view = view;
    this.activeLessonId = null;
    clearInterval(this.drillTimer);
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    const views = {
      dashboard: () => this.renderDashboard(),
      curriculum: () => this.renderCurriculum(),
      acronyms: () => this.renderAcronyms(),
      flashcards: () => this.renderFlashcards(),
      pbq: () => this.renderPBQ(),
      "grc-workspace": () => this.renderGrcWorkspace(),
      policy: () => this.renderPolicyGen(),
      exam: () => this.renderExam(),
      mistakes: () => this.renderMistakes(),
      roadmap: () => this.renderRoadmap(),
      certificates: () => this.renderCertificates(),
      settings: () => this.renderSettings()
    };
    (views[view] || views.dashboard)();
  },

  getAllLessons() { return TRACKS.flatMap(t => t.lessons.map(l => ({ ...l, trackId: t.id }))); },

  isLessonUnlocked(lessonId) {
    if (this.state.freeMode) return true;
    const all = this.getAllLessons();
    const idx = all.findIndex(l => l.id === lessonId);
    if (idx <= 0) return true;
    const prev = all[idx - 1];
    return (this.state.completedLessons[prev.id] || 0) >= this.state.passThreshold;
  },

  // ==================== 1. DASHBOARD ====================
  renderDashboard() {
    const all = this.getAllLessons();
    const done = all.filter(l => (this.state.completedLessons[l.id] || 0) >= this.state.passThreshold).length;
    const pct = Math.round((done / all.length) * 100);
    const avgExam = this.state.examHistory.length
      ? Math.round(this.state.examHistory.reduce((a, b) => a + b.pct, 0) / this.state.examHistory.length)
      : 0;
    const ready = avgExam >= 85;
    const ncaScore = this.calcNcaScore();

    const nextLesson = all.find(l => (this.state.completedLessons[l.id] || 0) < this.state.passThreshold) || all[0];

    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Welcome back, ${this.state.studentName}</h1>
          <p>CompTIA Security+ (SY0-701) &amp; Saudi GRC Executive Preparation Platform</p>
        </div>
        <button class="btn btn-primary" onclick="App.openLesson('${nextLesson.id}')">▶ Continue: ${nextLesson.title}</button>
      </div>

      <div class="grid-4">
        <div class="card stat-card">
          <div class="stat-label">Curriculum Mastery</div>
          <div class="stat-val">${pct}%</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="stat-sub" style="margin-top:6px">${done} of ${all.length} lessons passed (≥${this.state.passThreshold}%)</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">85% Exam Readiness</div>
          <div class="stat-val" style="color:${ready ? "var(--success)" : "var(--accent)"}">${avgExam}%</div>
          <div class="stat-sub">${ready ? "✅ Ready to book SY0-701!" : `Target: 85% avg (${this.state.examHistory.length} mock exams)`}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">Acronyms Mastered</div>
          <div class="stat-val">${this.state.masteredAcronyms.length} / ${GLOSSARY.length}</div>
          <div class="stat-sub">Click or double-click any term in lessons for Arabic</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">NCA ECC Lab Score</div>
          <div class="stat-val">${ncaScore}%</div>
          <div class="stat-sub">${this.state.risks.length} risks logged in Risk Register</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Track Progress Overview</h3>
          ${TRACKS.map(t => {
            const c = t.lessons.filter(l => (this.state.completedLessons[l.id] || 0) >= this.state.passThreshold).length;
            const p = Math.round((c / t.lessons.length) * 100);
            return `<div style="margin-bottom:12px">
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px">
                <strong>${t.code}: ${t.title}</strong><span>${c}/${t.lessons.length} (${p}%)</span>
              </div>
              <div class="progress-bar"><div class="progress-fill ${p===100?'green':''}" style="width:${p}%"></div></div>
            </div>`;
          }).join("")}
        </div>
        <div class="card">
          <h3 style="margin-top:0">Bookmarked Lessons &amp; Quick Actions</h3>
          ${this.state.bookmarks.length ? this.state.bookmarks.map(id => {
            const l = all.find(x => x.id === id);
            return l ? `<div class="lesson-row" style="margin-bottom:8px"><span>⭐ ${l.title}</span><button class="btn btn-sm" onclick="App.openLesson('${l.id}')">Open</button></div>` : "";
          }).join("") : `<p style="color:var(--muted);font-size:13.5px">No bookmarks yet. Star any lesson while reading to pin it here.</p>`}
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">
            <button class="btn btn-sm" onclick="App.navigate('pbq')">🧩 PBQ Labs</button>
            <button class="btn btn-sm" onclick="App.navigate('grc-workspace')">🛡️ Risk Matrix</button>
            <button class="btn btn-sm" onclick="App.navigate('exam')">⏱️ Mock Exam</button>
            <button class="btn btn-sm" onclick="App.navigate('policy')">📄 Policy Builder</button>
          </div>
        </div>
      </div>
    `;
  },

  // ==================== 2. CURRICULUM & LESSON READER ====================
  renderCurriculum() {
    const track = TRACKS.find(t => t.id === this.activeTrackId) || TRACKS[0];
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Structured Curriculum</h1>
          <p>Pass each lesson quiz with ≥${this.state.passThreshold}% to unlock the next lesson. Click any underlined term for Arabic translation &amp; audio.</p>
        </div>
        <span class="badge">${this.state.freeMode ? "Free Exploration ON" : "Progressive Lock Active"}</span>
      </div>
      <div class="tabs">
        ${TRACKS.map(t => `<button class="tab-btn ${t.id===track.id?'active':''}" onclick="App.activeTrackId='${t.id}';App.renderCurriculum()">${t.id} • ${t.title.split(' ')[0]}</button>`).join("")}
      </div>
      <div class="card">
        <div style="margin-bottom:14px">
          <span class="badge">${track.code}</span>
          <h2 style="margin:6px 0 2px">${track.title}</h2>
          <p style="margin:0;color:var(--muted)">${track.subtitle}</p>
        </div>
        <div class="lesson-list">
          ${track.lessons.map(l => {
            const unlocked = this.isLessonUnlocked(l.id);
            const score = this.state.completedLessons[l.id];
            const passed = score >= this.state.passThreshold;
            return `<div class="lesson-row ${unlocked ? "" : "locked"}">
              <div>
                <div style="font-size:12px;color:var(--muted)">${l.obj} • ~${l.mins} min read</div>
                <strong style="font-size:15px">${unlocked ? (passed ? "✅ " : "📘 ") : "🔒 "}${l.title}</strong>
                ${score !== undefined ? `<span class="badge ${passed?'badge-green':'badge-warn'}" style="margin-left:8px">Best: ${score}%</span>` : ""}
              </div>
              <button class="btn ${unlocked?'btn-primary':''} btn-sm" ${unlocked ? `onclick="App.openLesson('${l.id}')"` : "disabled"}>
                ${unlocked ? (passed ? "Review" : "Start Lesson") : "Locked"}
              </button>
            </div>`;
          }).join("")}
        </div>
      </div>
    `;
  },

  openLesson(lessonId) {
    if (!this.isLessonUnlocked(lessonId)) return this.toast("Pass the previous lesson first to unlock this one.");
    this.view = "lesson";
    this.activeLessonId = lessonId;
    const lesson = this.getAllLessons().find(l => l.id === lessonId);
    const starred = this.state.bookmarks.includes(lessonId);
    const note = this.state.notes[lessonId] || "";

    document.getElementById("content").innerHTML = `
      <div class="page-head no-print">
        <div>
          <button class="btn btn-sm btn-ghost" onclick="App.navigate('curriculum')">← Back to Curriculum</button>
          <h1 style="margin-top:6px">${lesson.title}</h1>
          <p>${lesson.obj} • Click or double-click any English term for instant Arabic translation &amp; pronunciation.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" onclick="App.readLessonAloud()">🔊 Listen</button>
          <button class="btn btn-sm" onclick="App.toggleBookmark('${lessonId}')">${starred ? "⭐ Bookmarked" : "☆ Bookmark"}</button>
          <button class="btn btn-sm" onclick="window.print()">🖨️ Print PDF</button>
        </div>
      </div>

      <div class="card lesson-article print-area" id="lesson-body">
        ${this.annotateTerms(lesson.body)}
      </div>

      <div class="card no-print">
        <h3 style="margin-top:0">📝 Personal Study Notes (Auto-Saved)</h3>
        <textarea id="lesson-note" rows="3" placeholder="Write key takeaways, Arabic mnemonics, or exam reminders for this lesson...">${note}</textarea>
      </div>

      <div class="card no-print" id="lesson-quiz-box">
        <h3 style="margin-top:0">✅ Lesson Checkpoint Quiz (Need ≥${this.state.passThreshold}% to unlock next)</h3>
        ${lesson.quiz.map((q, qi) => `
          <div style="margin-bottom:16px">
            <strong>Q${qi+1}. ${q.q}</strong>
            <div>${q.opts.map((o, oi) => `<button class="quiz-opt" data-qi="${qi}" data-oi="${oi}" onclick="App.pickLessonOpt(${qi},${oi})">${o}</button>`).join("")}</div>
            <div id="lq-exp-${qi}" style="font-size:13px;color:var(--muted);margin-top:4px"></div>
          </div>
        `).join("")}
        <button class="btn btn-primary" onclick="App.submitLessonQuiz('${lessonId}')">Submit Checkpoint Quiz</button>
        <div id="lq-result" style="margin-top:12px"></div>
      </div>
    `;
    this.lessonAnswers = {};
    document.getElementById("lesson-note").addEventListener("input", (e) => {
      this.state.notes[lessonId] = e.target.value; this.save();
    });
  },

  readLessonAloud() {
    const txt = document.getElementById("lesson-body")?.innerText || "";
    this.speak(txt.slice(0, 1800));
    this.toast("Reading lesson aloud in English…");
  },

  toggleBookmark(id) {
    const i = this.state.bookmarks.indexOf(id);
    if (i >= 0) this.state.bookmarks.splice(i, 1); else this.state.bookmarks.push(id);
    this.save(); this.openLesson(id);
  },

  pickLessonOpt(qi, oi) {
    this.lessonAnswers[qi] = oi;
    document.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => b.classList.toggle("selected", Number(b.dataset.oi) === oi));
  },

  submitLessonQuiz(lessonId) {
    const lesson = this.getAllLessons().find(l => l.id === lessonId);
    let correct = 0;
    lesson.quiz.forEach((q, qi) => {
      const picked = this.lessonAnswers[qi];
      document.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`).forEach(b => {
        const oi = Number(b.dataset.oi);
        b.classList.remove("correct", "wrong");
        if (oi === q.ans) b.classList.add("correct");
        else if (oi === picked) b.classList.add("wrong");
      });
      if (picked === q.ans) correct++;
      document.getElementById(`lq-exp-${qi}`).textContent = `Explanation: ${q.exp}`;
    });
    const pct = Math.round((correct / lesson.quiz.length) * 100);
    const prevBest = this.state.completedLessons[lessonId] || 0;
    if (pct > prevBest) this.state.completedLessons[lessonId] = pct;
    const passed = pct >= this.state.passThreshold;
    if (passed) this.addXP(50);
    this.save();
    document.getElementById("lq-result").innerHTML = passed
      ? `<div class="callout" style="border-color:var(--success)"><strong>🎉 Passed with ${pct}%!</strong> Next lesson unlocked. (+50 XP) <button class="btn btn-sm btn-success" style="margin-left:10px" onclick="App.navigate('curriculum')">Continue →</button></div>`
      : `<div class="callout" style="border-color:var(--danger)"><strong>Score: ${pct}%.</strong> You need at least ${this.state.passThreshold}% to unlock the next lesson. Review explanations and retry!</div>`;
  },

  // ==================== 3. ACRONYMS LAB + RAPID DRILL ====================
  renderAcronyms() {
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Acronyms &amp; Terminology Lab</h1>
          <p>${GLOSSARY.length} high-yield Security+ &amp; Saudi GRC terms with Arabic translations and English pronunciation.</p>
        </div>
        <button class="btn btn-primary" onclick="App.startAcronymDrill()">⚡ 60s Rapid-Fire Drill</button>
      </div>
      <div id="drill-box" class="card hidden"></div>
      <div class="card">
        <div class="form-grid">
          <input type="text" id="acr-search" placeholder="Search acronym, English, or Arabic..." oninput="App.renderAcronymRows()" />
          <select id="acr-domain" onchange="App.renderAcronymRows()">
            <option value="ALL">All Domains</option>
            <option value="D1">D1: General Concepts</option>
            <option value="D2">D2: Threats &amp; Mitigations</option>
            <option value="D3">D3: Architecture</option>
            <option value="D4">D4: Operations</option>
            <option value="D5">D5: GRC &amp; Oversight</option>
            <option value="GRC">Saudi GRC (NCA/PDPL/ISO)</option>
          </select>
          <select id="acr-status" onchange="App.renderAcronymRows()">
            <option value="ALL">All Statuses</option>
            <option value="REVIEW">Needs Review</option>
            <option value="MASTERED">Mastered</option>
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Term</th><th>Full Form</th><th>Arabic Meaning</th><th>Domain</th><th>Actions</th></tr></thead>
            <tbody id="acr-tbody"></tbody>
          </table>
        </div>
      </div>
    `;
    this.renderAcronymRows();
  },

  renderAcronymRows() {
    const q = (document.getElementById("acr-search")?.value || "").toLowerCase();
    const dom = document.getElementById("acr-domain")?.value || "ALL";
    const st = document.getElementById("acr-status")?.value || "ALL";
    const list = GLOSSARY.filter(g => {
      const m = this.state.masteredAcronyms.includes(g.term);
      if (dom !== "ALL" && g.domain !== dom) return false;
      if (st === "MASTERED" && !m) return false;
      if (st === "REVIEW" && m) return false;
      return !q || g.term.toLowerCase().includes(q) || g.full.toLowerCase().includes(q) || g.ar.includes(q);
    });
    document.getElementById("acr-tbody").innerHTML = list.map(g => {
      const m = this.state.masteredAcronyms.includes(g.term);
      return `<tr>
        <td><strong>${g.term}</strong></td>
        <td>${g.full}<div style="font-size:12px;color:var(--muted)">${g.desc}</div></td>
        <td dir="rtl" style="font-weight:600;color:var(--accent)">${g.ar}</td>
        <td><span class="badge">${g.domain}</span></td>
        <td style="white-space:nowrap">
          <button class="mini-btn" onclick="App.speak('${g.term.replace(/'/g,"")}. ${g.full.replace(/'/g,"")}')">🔊</button>
          <button class="mini-btn" onclick="App.toggleMastery('${g.term}')">${m ? "✅ Mastered" : "☆ Master"}</button>
        </td>
      </tr>`;
    }).join("");
  },

  toggleMastery(term) {
    const i = this.state.masteredAcronyms.indexOf(term);
    if (i >= 0) this.state.masteredAcronyms.splice(i, 1);
    else { this.state.masteredAcronyms.push(term); this.addXP(5); }
    this.save(); this.renderAcronymRows();
  },

  startAcronymDrill() {
    clearInterval(this.drillTimer);
    let secs = 60, score = 0;
    const box = document.getElementById("drill-box");
    box.classList.remove("hidden");
    const nextQ = () => {
      const target = GLOSSARY[Math.floor(Math.random() * GLOSSARY.length)];
      const opts = [target, ...GLOSSARY.filter(x => x.term !== target.term).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:10px">
          <strong>⚡ Rapid-Fire Acronym Drill</strong>
          <span>⏱️ <strong id="drill-sec">${secs}s</strong> &nbsp;|&nbsp; Score: <strong>${score}</strong></span>
        </div>
        <h2 style="margin:6px 0">${target.term}</h2>
        <div class="grid-2">${opts.map(o => `<button class="quiz-opt" data-ok="${o.term===target.term}">${o.full} — <span dir="rtl">${o.ar}</span></button>`).join("")}</div>
      `;
      box.querySelectorAll(".quiz-opt").forEach(b => b.onclick = () => {
        if (b.dataset.ok === "true") { score++; this.addXP(3); nextQ(); }
        else { b.classList.add("wrong"); }
      });
    };
    nextQ();
    this.drillTimer = setInterval(() => {
      secs--;
      const el = document.getElementById("drill-sec");
      if (el) el.textContent = `${secs}s`;
      if (secs <= 0) {
        clearInterval(this.drillTimer);
        box.innerHTML = `<h3>⏱️ Drill Complete! Final Score: ${score}</h3><button class="btn btn-primary btn-sm" onclick="App.startAcronymDrill()">Play Again</button> <button class="btn btn-sm" onclick="document.getElementById('drill-box').classList.add('hidden')">Close</button>`;
      }
    }, 1000);
  },

  // ==================== 4. SPACED REPETITION FLASHCARDS ====================
  getDeck() {
    const base = GLOSSARY.map(g => ({ front: g.term, back: g.full, ar: g.ar, desc: g.desc }));
    return [...this.state.customCards, ...base];
  },

  renderFlashcards() {
    const deck = this.getDeck();
    if (this.fcIndex >= deck.length) this.fcIndex = 0;
    const card = deck[this.fcIndex];
    const prog = this.state.cardProgress[card.front] || { box: 1 };

    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Spaced Repetition Flashcards (Leitner System)</h1>
          <p>Press <kbd>Space</kbd> or click card to flip. Rate recall difficulty to schedule mastery.</p>
        </div>
        <span class="badge">Card ${this.fcIndex + 1} / ${deck.length} • Box ${prog.box}</span>
      </div>

      <div class="flashcard" onclick="App.flipFlashcard()">
        ${!this.fcFlipped ? `
          <span class="badge" style="margin-bottom:10px">ENGLISH TERM</span>
          <h1 style="font-size:34px;margin:8px 0">${card.front}</h1>
          <p style="color:var(--muted)">Click or press Space to reveal definition &amp; Arabic</p>
        ` : `
          <span class="badge badge-green" style="margin-bottom:8px">ANSWER</span>
          <h2 style="margin:4px 0">${card.back}</h2>
          <div dir="rtl" style="font-size:20px;font-weight:700;color:var(--accent);margin:8px 0">${card.ar}</div>
          <p style="max-width:600px;color:var(--muted)">${card.desc || ""}</p>
        `}
      </div>

      <div style="display:flex;justify-content:center;gap:10px;margin:16px 0;flex-wrap:wrap">
        <button class="btn" onclick="App.speak('${card.front.replace(/'/g,"")}')">🔊 Pronounce</button>
        <button class="btn btn-danger" onclick="App.rateCard(1)">Again (Box 1)</button>
        <button class="btn" onclick="App.rateCard(2)">Hard (Box 2)</button>
        <button class="btn btn-primary" onclick="App.rateCard(3)">Good (Box 3)</button>
        <button class="btn btn-success" onclick="App.rateCard(4)">Easy (Mastered)</button>
      </div>

      <div class="card">
        <h3 style="margin-top:0">➕ Add Your Own Custom Flashcard</h3>
        <div class="form-grid">
          <input type="text" id="cf-front" placeholder="Front (English Term / Acronym)" />
          <input type="text" id="cf-back" placeholder="Back (English Definition)" />
          <input type="text" id="cf-ar" placeholder="Arabic Translation (المعنى بالعربي)" dir="rtl" />
        </div>
        <button class="btn btn-primary btn-sm" onclick="App.addCustomCard()">Save Custom Card</button>
      </div>
    `;
  },

  flipFlashcard() { this.fcFlipped = !this.fcFlipped; this.renderFlashcards(); },
  rateCard(box) {
    const deck = this.getDeck();
    const card = deck[this.fcIndex];
    this.state.cardProgress[card.front] = { box, next: Date.now() + box * 86400000 };
    if (box === 4 && !this.state.masteredAcronyms.includes(card.front)) this.state.masteredAcronyms.push(card.front);
    this.addXP(4);
    this.fcFlipped = false;
    this.fcIndex = (this.fcIndex + 1) % deck.length;
    this.save(); this.renderFlashcards();
  },
  addCustomCard() {
    const front = document.getElementById("cf-front").value.trim();
    const back = document.getElementById("cf-back").value.trim();
    const ar = document.getElementById("cf-ar").value.trim();
    if (!front || !back) return this.toast("Enter both Front and Back fields.");
    this.state.customCards.unshift({ front, back, ar: ar || "—", desc: "Custom Study Card" });
    this.fcIndex = 0; this.fcFlipped = false;
    this.save(); this.toast("Custom flashcard added!"); this.renderFlashcards();
  },

  // ==================== 5. PBQ PRACTICAL LABS ====================
  renderPBQ() {
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Performance-Based Questions (PBQ) Labs</h1>
          <p>Hands-on simulations modeling Security+ practical exam questions.</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab-btn ${this.activeLabTab==='controls'?'active':''}" onclick="App.activeLabTab='controls';App.renderPBQ()">Lab 1: Control Classifier</button>
        <button class="tab-btn ${this.activeLabTab==='attacks'?'active':''}" onclick="App.activeLabTab='attacks';App.renderPBQ()">Lab 2: Attack-to-Mitigation</button>
        <button class="tab-btn ${this.activeLabTab==='ir'?'active':''}" onclick="App.activeLabTab='ir';App.renderPBQ()">Lab 3: Incident Response Order</button>
      </div>
      <div class="card" id="pbq-stage"></div>
    `;
    if (this.activeLabTab === "controls") this.renderPbqControls();
    else if (this.activeLabTab === "attacks") this.renderPbqAttacks();
    else this.renderPbqIR();
  },

  renderPbqControls() {
    document.getElementById("pbq-stage").innerHTML = `
      <h3 style="margin-top:0">Classify Each Security Control by Category and Function</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>Control Implementation</th><th>Category</th><th>Function</th><th>Status</th></tr></thead>
        <tbody>
          ${PBQ_CONTROLS.map((c, i) => `<tr>
            <td><strong>${c.item}</strong></td>
            <td><select id="pc-cat-${i}"><option value="">Select…</option><option>Technical</option><option>Managerial</option><option>Operational</option><option>Physical</option></select></td>
            <td><select id="pc-fn-${i}"><option value="">Select…</option><option>Preventive</option><option>Detective</option><option>Corrective</option><option>Deterrent</option><option>Directive</option></select></td>
            <td id="pc-st-${i}">—</td>
          </tr>`).join("")}
        </tbody>
      </table></div>
      <div style="margin-top:14px"><button class="btn btn-primary" onclick="App.gradePbqControls()">Check PBQ Answers</button></div>
    `;
  },
  gradePbqControls() {
    let ok = 0;
    PBQ_CONTROLS.forEach((c, i) => {
      const cat = document.getElementById(`pc-cat-${i}`).value;
      const fn = document.getElementById(`pc-fn-${i}`).value;
      const pass = cat === c.cat && fn === c.func;
      if (pass) ok++;
      document.getElementById(`pc-st-${i}`).innerHTML = pass ? `<span class="badge badge-green">✅ Correct</span>` : `<span class="badge badge-danger">✕ ${c.cat} / ${c.func}</span>`;
    });
    if (ok === PBQ_CONTROLS.length) this.addXP(40);
    this.toast(`Control Lab Score: ${ok}/${PBQ_CONTROLS.length}`);
  },

  renderPbqAttacks() {
    const opts = PBQ_ATTACKS.map(a => a.ans).sort();
    document.getElementById("pbq-stage").innerHTML = `
      <h3 style="margin-top:0">Match Each Attack Scenario to Its Primary Mitigation</h3>
      ${PBQ_ATTACKS.map((a, i) => `
        <div class="lesson-row" style="margin-bottom:10px;flex-wrap:wrap">
          <div style="flex:1;min-width:260px"><strong>Scenario ${i+1}:</strong> ${a.scenario}</div>
          <div style="min-width:260px">
            <select id="pa-${i}"><option value="">Choose best mitigation…</option>${opts.map(o => `<option>${o}</option>`).join("")}</select>
            <div id="pa-st-${i}" style="margin-top:4px"></div>
          </div>
        </div>
      `).join("")}
      <button class="btn btn-primary" onclick="App.gradePbqAttacks()">Grade Scenarios</button>
    `;
  },
  gradePbqAttacks() {
    let ok = 0;
    PBQ_ATTACKS.forEach((a, i) => {
      const val = document.getElementById(`pa-${i}`).value;
      const pass = val === a.ans;
      if (pass) ok++;
      document.getElementById(`pa-st-${i}`).innerHTML = pass ? `<span class="badge badge-green">✅ Correct</span>` : `<span class="badge badge-danger">✕ Expected: ${a.ans}</span>`;
    });
    if (ok === PBQ_ATTACKS.length) this.addXP(40);
    this.toast(`Attack Mitigation Lab: ${ok}/${PBQ_ATTACKS.length}`);
  },

  renderPbqIR() {
    document.getElementById("pbq-stage").innerHTML = `
      <h3 style="margin-top:0">Arrange the NIST PICERL Incident Response Phases in Exact Order</h3>
      ${this.irOrder.map((step, i) => `
        <div class="lesson-row" style="margin-bottom:8px">
          <span><strong>Step ${i+1}:</strong> ${step.replace(/^\d+\.\s*/, "")}</span>
          <div>
            <button class="mini-btn" onclick="App.moveIR(${i},-1)">↑</button>
            <button class="mini-btn" onclick="App.moveIR(${i},1)">↓</button>
          </div>
        </div>
      `).join("")}
      <div style="margin-top:12px">
        <button class="btn btn-primary" onclick="App.gradePbqIR()">Verify Sequence</button>
      </div>
    `;
  },
  moveIR(i, dir) {
    const t = i + dir;
    if (t < 0 || t >= this.irOrder.length) return;
    [this.irOrder[i], this.irOrder[t]] = [this.irOrder[t], this.irOrder[i]];
    this.renderPbqIR();
  },
  gradePbqIR() {
    const ok = this.irOrder.every((v, i) => v === PBQ_IR_CORRECT[i]);
    if (ok) { this.addXP(35); this.toast("🎉 Exact PICERL order! +35 XP"); }
    else this.toast("Not quite — remember: Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned.");
  },

  // ==================== 6. GRC WORKSPACE (RISK REGISTER + NCA ECC) ====================
  calcNcaScore() {
    let pts = 0, applicable = 0;
    NCA_CONTROLS.forEach(c => {
      const s = this.state.ncaStatus[c.id] || "Not Implemented";
      if (s === "N/A") return;
      applicable++;
      if (s === "Implemented") pts += 1;
      else if (s === "Partially") pts += 0.5;
    });
    return applicable ? Math.round((pts / applicable) * 100) : 0;
  },

  renderGrcWorkspace() {
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>GRC Practical Workspace</h1>
          <p>Build portfolio-ready Risk Registers, 5×5 Heat Matrices, and Saudi NCA ECC Compliance Assessments.</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab-btn ${this.activeGrcTab==='risk'?'active':''}" onclick="App.activeGrcTab='risk';App.renderGrcWorkspace()">🛡️ Risk Register &amp; 5×5 Matrix</button>
        <button class="tab-btn ${this.activeGrcTab==='nca'?'active':''}" onclick="App.activeGrcTab='nca';App.renderGrcWorkspace()">🇸🇦 NCA ECC Gap Assessment (${this.calcNcaScore()}%)</button>
      </div>
      <div id="grc-stage"></div>
    `;
    if (this.activeGrcTab === "risk") this.renderRiskRegister();
    else this.renderNcaLab();
  },

  renderRiskRegister() {
    const sev = (s) => s >= 15 ? ["Critical", "badge-danger"] : s >= 9 ? ["High", "badge-warn"] : s >= 4 ? ["Medium", "badge"] : ["Low", "badge-green"];
    let matrixHTML = `<div class="m-axis">I\\L</div>${[1,2,3,4,5].map(l=>`<div class="m-axis">L${l}</div>`).join("")}`;
    for (let imp = 5; imp >= 1; imp--) {
      matrixHTML += `<div class="m-axis">I${imp}</div>`;
      for (let lik = 1; lik <= 5; lik++) {
        const sc = imp * lik;
        const cnt = this.state.risks.filter(r => r.l === lik && r.i === imp).length;
        const cls = sc >= 15 ? "r-crit" : sc >= 9 ? "r-high" : sc >= 4 ? "r-med" : "r-low";
        matrixHTML += `<div class="m-cell ${cls}" title="Score ${sc}">${sc}${cnt ? `<small>${cnt} risk</small>` : ""}</div>`;
      }
    }

    document.getElementById("grc-stage").innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">➕ Log New Enterprise Risk</h3>
          <div class="form-grid">
            <input type="text" id="rk-asset" placeholder="Asset (e.g., ERP Server)" />
            <input type="text" id="rk-threat" placeholder="Threat / Vulnerability" />
            <select id="rk-l"><option value="1">Likelihood 1 (Rare)</option><option value="2">2 (Unlikely)</option><option value="3" selected>3 (Possible)</option><option value="4">4 (Likely)</option><option value="5">5 (Almost Certain)</option></select>
            <select id="rk-i"><option value="1">Impact 1 (Minimal)</option><option value="2">2 (Minor)</option><option value="3">3 (Moderate)</option><option value="4" selected>4 (Major)</option><option value="5">5 (Catastrophic)</option></select>
            <select id="rk-tr"><option>Mitigate</option><option>Transfer</option><option>Avoid</option><option>Accept</option></select>
            <input type="text" id="rk-owner" placeholder="Risk Owner (e.g., IT Ops)" />
          </div>
          <button class="btn btn-primary btn-sm" onclick="App.addRisk()">Add to Register</button>
          <button class="btn btn-sm" onclick="App.exportRiskCSV()">⬇️ Export CSV</button>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Live 5×5 Risk Heat Matrix</h3>
          <div class="matrix-grid">${matrixHTML}</div>
        </div>
      </div>
      <div class="card">
        <h3 style="margin-top:0">Active Risk Register (${this.state.risks.length})</h3>
        <div class="table-wrap"><table>
          <thead><tr><th>Asset</th><th>Threat / Vulnerability</th><th>L×I</th><th>Severity</th><th>Treatment</th><th>Owner</th><th></th></tr></thead>
          <tbody>
            ${this.state.risks.map(r => {
              const sc = r.l * r.i; const [lbl, cls] = sev(sc);
              return `<tr><td><strong>${r.asset}</strong></td><td>${r.threat}</td><td>${r.l}×${r.i} = <strong>${sc}</strong></td><td><span class="badge ${cls}">${lbl}</span></td><td>${r.treatment}</td><td>${r.owner}</td><td><button class="mini-btn" onclick="App.delRisk(${r.id})">✕</button></td></tr>`;
            }).join("")}
          </tbody>
        </table></div>
      </div>
    `;
  },

  addRisk() {
    const asset = document.getElementById("rk-asset").value.trim();
    const threat = document.getElementById("rk-threat").value.trim();
    if (!asset || !threat) return this.toast("Enter Asset and Threat.");
    this.state.risks.push({
      id: Date.now(), asset, threat,
      l: Number(document.getElementById("rk-l").value),
      i: Number(document.getElementById("rk-i").value),
      treatment: document.getElementById("rk-tr").value,
      owner: document.getElementById("rk-owner").value.trim() || "Security Team"
    });
    this.addXP(15); this.save(); this.toast("Risk added to Register!"); this.renderRiskRegister();
  },
  delRisk(id) { this.state.risks = this.state.risks.filter(r => r.id !== id); this.save(); this.renderRiskRegister(); },
  exportRiskCSV() {
    const rows = [["Asset","Threat","Likelihood","Impact","Score","Treatment","Owner"], ...this.state.risks.map(r => [r.asset, r.threat, r.l, r.i, r.l*r.i, r.treatment, r.owner])];
    this.downloadCSV("GRC_Risk_Register.csv", rows);
  },

  renderNcaLab() {
    const score = this.calcNcaScore();
    const domains = [...new Set(NCA_CONTROLS.map(c => c.domain))];
    document.getElementById("grc-stage").innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div><h3 style="margin:0">NCA ECC Compliance Score: <span style="color:var(--accent)">${score}%</span></h3></div>
          <button class="btn btn-primary btn-sm" onclick="App.exportNcaCSV()">⬇️ Export NCA Gap Report (CSV)</button>
        </div>
        <div class="grid-4" style="margin-bottom:14px">
          ${domains.map(d => {
            const list = NCA_CONTROLS.filter(c => c.domain === d);
            const imp = list.filter(c => this.state.ncaStatus[c.id] === "Implemented").length;
            return `<div style="background:var(--surface-2);padding:10px;border-radius:8px;border:1px solid var(--border)">
              <div style="font-size:12px;color:var(--muted)">${d}</div>
              <strong>${imp}/${list.length} Implemented</strong>
            </div>`;
          }).join("")}
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Control ID</th><th>Domain</th><th>NCA ECC Requirement</th><th>Compliance Status</th></tr></thead>
          <tbody>
            ${NCA_CONTROLS.map(c => {
              const cur = this.state.ncaStatus[c.id] || "Not Implemented";
              return `<tr>
                <td><strong>${c.id}</strong></td><td><span class="badge">${c.domain}</span></td><td>${c.title}</td>
                <td><select onchange="App.setNca('${c.id}', this.value)">
                  ${["Implemented","Partially","Not Implemented","N/A"].map(o => `<option ${o===cur?'selected':''}>${o}</option>`).join("")}
                </select></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table></div>
      </div>
    `;
  },
  setNca(id, val) { this.state.ncaStatus[id] = val; this.save(); this.renderGrcWorkspace(); },
  exportNcaCSV() {
    const rows = [["Control ID","Domain","Requirement","Status"], ...NCA_CONTROLS.map(c => [c.id, c.domain, c.title, this.state.ncaStatus[c.id] || "Not Implemented"])];
    this.downloadCSV("NCA_ECC_Gap_Assessment.csv", rows);
  },

  downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = filename; a.click();
    this.toast(`Exported ${filename}`);
  },

  // ==================== 7. POLICY GENERATOR ====================
  renderPolicyGen() {
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div>
          <h1>Corporate Information Security Policy Generator</h1>
          <p>Generate structured GRC policy templates aligned with ISO 27001 &amp; NCA ECC for your portfolio.</p>
        </div>
      </div>
      <div class="card">
        <div class="form-grid">
          <input type="text" id="pol-org" value="Al-Riyadh Enterprise Solutions" placeholder="Organization Name" />
          <select id="pol-type">
            <option value="isp">Information Security Policy (Master)</option>
            <option value="iam">Access Control &amp; IAM Policy</option>
            <option value="aup">Acceptable Use Policy (AUP)</option>
            <option value="pdpl">Personal Data Protection (PDPL) Policy</option>
          </select>
          <select id="pol-fw"><option>NCA ECC &amp; ISO/IEC 27001</option><option>SAMA CSF &amp; PDPL</option></select>
        </div>
        <button class="btn btn-primary" onclick="App.generatePolicy()">Generate Policy Document</button>
        <button class="btn" onclick="App.copyPolicy()">📋 Copy Text</button>
        <button class="btn" onclick="window.print()">🖨️ Print / PDF</button>
      </div>
      <div class="card print-area" id="pol-output"><em>Configure fields above and click Generate Policy Document.</em></div>
    `;
  },

  generatePolicy() {
    const org = document.getElementById("pol-org").value.trim() || "Organization";
    const type = document.getElementById("pol-type").value;
    const fw = document.getElementById("pol-fw").value;
    const date = new Date().toISOString().slice(0, 10);
    const bodies = {
      isp: { title: "Information Security Policy", clauses: ["Protect confidentiality, integrity, and availability of all enterprise assets.", "Maintain an independent Cybersecurity Function reporting directly to executive leadership.", "Conduct annual Risk Assessments and independent compliance audits.", "Enforce mandatory cybersecurity awareness training for all personnel and contractors."] },
      iam: { title: "Identity & Access Management (IAM) Policy", clauses: ["Enforce Principle of Least Privilege and Role-Based Access Control (RBAC) across all systems.", "Mandate Multi-Factor Authentication (MFA) for all remote, cloud, and privileged logins.", "Perform quarterly access recertification for privileged accounts and immediate revocation upon termination.", "Enforce Separation of Duties (SoD) for critical financial and infrastructure workflows."] },
      aup: { title: "Acceptable Use Policy (AUP)", clauses: ["Corporate devices and networks shall be used strictly for authorized business purposes.", "Installation of unauthorized software (Shadow IT) or bypassing DLP controls is strictly prohibited.", "Users must immediately report suspected phishing, lost devices, or security incidents to the SOC/IT team.", "Violations are subject to disciplinary action in accordance with HR regulations."] },
      pdpl: { title: "Personal Data Protection Policy (Saudi PDPL)", clauses: ["Collect and process personal data strictly on a valid lawful basis with clear purpose limitation.", "Honor Data Subject Rights (Access, Correction, Destruction) within statutory timelines.", "Maintain an up-to-date Record of Processing Activities (RoPA) and vendor Data Processing Agreements.", "Report qualifying personal data breaches to SDAIA within 72 hours of discovery."] }
    };
    const p = bodies[type];
    document.getElementById("pol-output").innerHTML = `
      <div style="border-bottom:2px solid var(--navy);padding-bottom:10px;margin-bottom:14px">
        <div style="font-size:12px;color:var(--muted);text-transform:uppercase">${org} • Governance Document • Version 1.0</div>
        <h2 style="margin:4px 0">${p.title}</h2>
        <div style="font-size:13px"><strong>Regulatory Alignment:</strong> ${fw} &nbsp;|&nbsp; <strong>Effective Date:</strong> ${date} &nbsp;|&nbsp; <strong>Author:</strong> ${this.state.studentName}</div>
      </div>
      <h3>1. Purpose &amp; Scope</h3>
      <p>This policy establishes mandatory governance controls applicable to all employees, contractors, systems, and third-party vendors operating on behalf of <strong>${org}</strong>.</p>
      <h3>2. Mandatory Policy Statements</h3>
      <ol>${p.clauses.map(c => `<li style="margin-bottom:6px">${c}</li>`).join("")}</ol>
      <h3>3. Compliance &amp; Review</h3>
      <p>Compliance is verified periodically by the GRC &amp; Internal Audit function. This policy shall be reviewed annually or upon major regulatory updates.</p>
    `;
    this.addXP(15);
  },
  copyPolicy() {
    navigator.clipboard?.writeText(document.getElementById("pol-output").innerText);
    this.toast("Policy copied to clipboard!");
  },

  // ==================== 8. TIMED EXAM SIMULATOR ====================
  renderExam() {
    if (this.examSession && !this.examSession.finished) return this.renderActiveExam();
    if (this.examSession && this.examSession.finished) return this.renderExamResults();

    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>Timed Exam Simulator</h1><p>Practice under realistic CompTIA Security+ &amp; GRC exam conditions. Aim for 85%+ readiness.</p></div>
      </div>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Configure New Mock Exam</h3>
          <div class="form-grid">
            <select id="ex-dom">
              <option value="ALL">All Domains (SY0-701 + GRC)</option>
              <option value="D1">Domain 1 Only</option><option value="D2">Domain 2 Only</option>
              <option value="D3">Domain 3 Only</option><option value="D4">Domain 4 Only</option>
              <option value="D5">Domain 5 (GRC Core)</option><option value="GRC">Saudi GRC Only</option>
            </select>
            <select id="ex-cnt"><option value="10">10 Questions (12 mins)</option><option value="20" selected>20 Questions (25 mins)</option><option value="99">Full Bank (30 mins)</option></select>
          </div>
          <button class="btn btn-primary" onclick="App.startExam()">▶ Start Timed Exam</button>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Recent Exam History</h3>
          ${this.state.examHistory.length ? this.state.examHistory.slice(0, 6).map(h => `
            <div class="lesson-row" style="margin-bottom:8px">
              <span>${h.date} • ${h.domain} (${h.correct}/${h.total})</span>
              <span class="badge ${h.pct>=85?'badge-green':'badge-warn'}">${h.pct}%</span>
            </div>
          `).join("") : `<p style="color:var(--muted)">No mock exams completed yet.</p>`}
        </div>
      </div>
    `;
  },

  startExam(customPool = null) {
    const dom = customPool ? "Mistakes" : document.getElementById("ex-dom").value;
    const cnt = customPool ? customPool.length : Number(document.getElementById("ex-cnt").value);
    const pool = (customPool || EXAM_BANK.filter(q => dom === "ALL" || q.domain === dom))
      .sort(() => Math.random() - 0.5).slice(0, cnt);
    if (!pool.length) return this.toast("No questions available for selection.");
    this.examSession = { domain: dom, questions: pool, idx: 0, answers: {}, flags: {}, secsLeft: Math.max(120, pool.length * 75), finished: false, filter: "ALL" };
    clearInterval(this.examInterval);
    this.examInterval = setInterval(() => {
      if (!this.examSession || this.examSession.finished) return clearInterval(this.examInterval);
      this.examSession.secsLeft--;
      const el = document.getElementById("ex-clock");
      if (el) el.textContent = `${String(Math.floor(this.examSession.secsLeft/60)).padStart(2,"0")}:${String(this.examSession.secsLeft%60).padStart(2,"0")}`;
      if (this.examSession.secsLeft <= 0) this.finishExam();
    }, 1000);
    this.view = "exam";
    this.renderActiveExam();
  },

  renderActiveExam() {
    const s = this.examSession;
    const q = s.questions[s.idx];
    const mm = String(Math.floor(s.secsLeft / 60)).padStart(2, "0");
    const ss = String(s.secsLeft % 60).padStart(2, "0");
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>Exam in Progress (${s.idx + 1} / ${s.questions.length})</h1><p>Domain: ${q.domain}</p></div>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="badge" style="font-size:15px">⏱️ <span id="ex-clock">${mm}:${ss}</span></span>
          <button class="btn btn-danger btn-sm" onclick="App.finishExam()">Finish &amp; Grade</button>
        </div>
      </div>
      <div class="card">
        <div class="q-nav-grid">
          ${s.questions.map((x, i) => `<button class="q-num ${i===s.idx?'current':''} ${s.answers[i]!==undefined?'answered':''} ${s.flags[i]?'flagged':''}" onclick="App.examSession.idx=${i};App.renderActiveExam()">${i+1}</button>`).join("")}
        </div>
        <h3 style="margin-top:6px">${q.q}</h3>
        ${q.opts.map((o, oi) => `<button class="quiz-opt ${s.answers[s.idx]===oi?'selected':''}" onclick="App.examSession.answers[${s.idx}]=${oi};App.renderActiveExam()">${String.fromCharCode(65+oi)}. ${o}</button>`).join("")}
        <div style="display:flex;justify-content:space-between;margin-top:16px">
          <button class="btn" onclick="App.examSession.flags[${s.idx}]=!App.examSession.flags[${s.idx}];App.renderActiveExam()">${s.flags[s.idx] ? "🚩 Flagged" : "⚑ Flag for Review"}</button>
          <div style="display:flex;gap:8px">
            <button class="btn" ${s.idx===0?'disabled':''} onclick="App.examSession.idx--;App.renderActiveExam()">← Prev</button>
            <button class="btn btn-primary" onclick="${s.idx<s.questions.length-1 ? 'App.examSession.idx++;App.renderActiveExam()' : 'App.finishExam()'}">${s.idx<s.questions.length-1 ? 'Next →' : 'Submit Exam'}</button>
          </div>
        </div>
      </div>
    `;
  },

  finishExam() {
    clearInterval(this.examInterval);
    const s = this.examSession;
    s.finished = true;
    let correct = 0;
    const domStats = {};
    s.questions.forEach((q, i) => {
      if (!domStats[q.domain]) domStats[q.domain] = { ok: 0, tot: 0 };
      domStats[q.domain].tot++;
      if (s.answers[i] === q.ans) {
        correct++; domStats[q.domain].ok++;
        this.state.mistakes = this.state.mistakes.filter(id => id !== q.id);
      } else if (!this.state.mistakes.includes(q.id)) {
        this.state.mistakes.push(q.id);
      }
    });
    const pct = Math.round((correct / s.questions.length) * 100);
    s.correct = correct; s.pct = pct; s.domStats = domStats;
    this.state.examHistory.unshift({ date: new Date().toISOString().slice(0,10), domain: s.domain, correct, total: s.questions.length, pct });
    this.addXP(correct * 5);
    this.save();
    this.renderExamResults();
  },

  renderExamResults() {
    const s = this.examSession;
    const list = s.questions.map((q, i) => ({ q, i })).filter(({ q, i }) =>
      s.filter === "WRONG" ? s.answers[i] !== q.ans : s.filter === "FLAGGED" ? s.flags[i] : true
    );
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>Exam Results: ${s.pct}% (${s.correct}/${s.questions.length})</h1><p>${s.pct>=85 ? "✅ Exceeded 85% readiness benchmark!" : "Review weak domains and retry via Mistakes Bank."}</p></div>
        <button class="btn btn-primary" onclick="App.examSession=null;App.renderExam()">New Mock Exam</button>
      </div>
      <div class="card">
        <h3 style="margin-top:0">Domain Accuracy Breakdown</h3>
        ${Object.entries(s.domStats).map(([d, st]) => {
          const p = Math.round((st.ok / st.tot) * 100);
          return `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13px"><strong>${d}</strong><span>${st.ok}/${st.tot} (${p}%)</span></div><div class="progress-bar"><div class="progress-fill ${p>=80?'green':'amber'}" style="width:${p}%"></div></div></div>`;
        }).join("")}
      </div>
      <div class="tabs">
        <button class="tab-btn ${s.filter==='ALL'?'active':''}" onclick="App.examSession.filter='ALL';App.renderExamResults()">All (${s.questions.length})</button>
        <button class="tab-btn ${s.filter==='WRONG'?'active':''}" onclick="App.examSession.filter='WRONG';App.renderExamResults()">Incorrect Only</button>
        <button class="tab-btn ${s.filter==='FLAGGED'?'active':''}" onclick="App.examSession.filter='FLAGGED';App.renderExamResults()">Flagged</button>
      </div>
      ${list.map(({ q, i }) => `
        <div class="card">
          <div style="display:flex;justify-content:space-between"><span class="badge">${q.domain}</span><span class="badge ${s.answers[i]===q.ans?'badge-green':'badge-danger'}">${s.answers[i]===q.ans?'Correct':'Incorrect'}</span></div>
          <p><strong>Q${i+1}. ${q.q}</strong></p>
          <p style="font-size:13.5px">Your Answer: <strong>${s.answers[i]!==undefined ? q.opts[s.answers[i]] : "Unanswered"}</strong><br/>Correct Answer: <strong style="color:var(--success)">${q.opts[q.ans]}</strong></p>
          <div class="callout" style="margin-bottom:0">${q.exp}</div>
        </div>
      `).join("")}
    `;
  },

  // ==================== 9. MISTAKES BANK ====================
  renderMistakes() {
    const qs = EXAM_BANK.filter(q => this.state.mistakes.includes(q.id));
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>Mistakes Bank (${qs.length})</h1><p>Missed exam questions stay here automatically until you answer them correctly.</p></div>
        ${qs.length ? `<button class="btn btn-primary" onclick="App.startExam(EXAM_BANK.filter(q=>App.state.mistakes.includes(q.id)))">🎯 Retest All Mistakes</button>` : ""}
      </div>
      ${qs.length ? qs.map(q => `
        <div class="card">
          <span class="badge">${q.domain}</span>
          <p><strong>${q.q}</strong></p>
          <p style="color:var(--success);font-weight:600">Correct: ${q.opts[q.ans]}</p>
          <p style="font-size:13px;color:var(--muted);margin-bottom:0">${q.exp}</p>
        </div>
      `).join("") : `<div class="card"><h3>🎉 Zero Weak Spots!</h3><p>Take mock exams in the Exam Simulator to populate targeted review questions.</p></div>`}
    `;
  },

  // ==================== 10. 6-MONTH ROADMAP ====================
  renderRoadmap() {
    const done = this.state.roadmapDone.length;
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>6-Month Security+ &amp; GRC Study Roadmap</h1><p>Steady pace of 5 hours/week designed alongside university coursework.</p></div>
        <span class="badge badge-green">${done} / ${ROADMAP_MILESTONES.length} Completed</span>
      </div>
      <div class="card">
        ${ROADMAP_MILESTONES.map(m => {
          const checked = this.state.roadmapDone.includes(m.id);
          return `<div class="lesson-row" style="margin-bottom:10px">
            <label style="display:flex;gap:12px;align-items:flex-start;cursor:pointer;flex:1">
              <input type="checkbox" ${checked?'checked':''} onchange="App.toggleMilestone('${m.id}')" style="width:18px;height:18px;margin-top:3px" />
              <div><span class="badge">${m.month}</span> <strong style="margin-left:6px">${m.title}</strong><div style="font-size:13px;color:var(--muted)">${m.detail}</div></div>
            </label>
          </div>`;
        }).join("")}
      </div>
    `;
  },
  toggleMilestone(id) {
    const i = this.state.roadmapDone.indexOf(id);
    if (i >= 0) this.state.roadmapDone.splice(i, 1); else { this.state.roadmapDone.push(id); this.addXP(30); }
    this.save(); this.renderRoadmap();
  },

  // ==================== 11. PRINTABLE CERTIFICATES ====================
  renderCertificates() {
    document.getElementById("content").innerHTML = `
      <div class="page-head">
        <div><h1>Printable Track &amp; Master Certificates</h1><p>Complete all lessons in a track to earn a Verified Completion Certificate.</p></div>
      </div>
      <div class="grid-2">
        ${TRACKS.map(t => {
          const earned = t.lessons.every(l => (this.state.completedLessons[l.id] || 0) >= this.state.passThreshold);
          return `<div class="card">
            <span class="badge ${earned?'badge-green':''}">${earned ? "🏆 Verified" : "In Progress"}</span>
            <h3 style="margin:8px 0 4px">${t.title}</h3>
            <p style="font-size:13px;color:var(--muted)">${t.code}</p>
            <button class="btn ${earned?'btn-primary':''} btn-sm" onclick="App.openCert('${t.title}', ${earned})">${earned ? "Print Certificate" : "Preview Draft"}</button>
          </div>`;
        }).join("")}
      </div>
    `;
  },
  openCert(trackTitle, verified) {
    const certId = `SG-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
    document.getElementById("cert-sheet").innerHTML = `
      <div style="font-size:13px;letter-spacing:3px;color:#475569;text-transform:uppercase">Sec+ &amp; GRC Executive Academy</div>
      <h2>Certificate of Completion</h2>
      <p style="color:#475569">This certifies that</p>
      <div class="cert-name">${this.state.studentName}</div>
      <p style="font-size:16px">has successfully completed the executive mastery track:</p>
      <h3 style="color:#0f2544;font-size:22px;margin:10px 0">${trackTitle}</h3>
      <p style="font-size:13px;color:#64748b">Status: <strong>${verified ? "VERIFIED COMPLETION" : "PREVIEW DRAFT"}</strong> &nbsp;|&nbsp; Issued: ${new Date().toISOString().slice(0,10)} &nbsp;|&nbsp; ID: ${certId}</p>
    `;
    document.getElementById("cert-modal").classList.remove("hidden");
  },
  closeCert() { document.getElementById("cert-modal").classList.add("hidden"); },

  // ==================== 12. SETTINGS & BACKUP ====================
  renderSettings() {
    document.getElementById("content").innerHTML = `
      <div class="page-head"><div><h1>Settings, Preferences &amp; Data Backup</h1><p>Customize thresholds, pronunciation speed, and export/restore your local data.</p></div></div>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Learner Profile &amp; Rules</h3>
          <div style="margin-bottom:12px"><label>Certificate Display Name</label><input type="text" id="set-name" value="${this.state.studentName}" /></div>
          <div style="margin-bottom:12px"><label>Lesson Unlock Pass Threshold</label>
            <select id="set-pass">${[80,90,100].map(v=>`<option value="${v}" ${this.state.passThreshold===v?'selected':''}>${v}%</option>`).join("")}</select>
          </div>
          <div style="margin-bottom:12px"><label>English Speech Speed (${this.state.ttsRate}x)</label>
            <input type="range" id="set-tts" min="0.7" max="1.2" step="0.05" value="${this.state.ttsRate}" />
          </div>
          <label style="display:flex;gap:8px;align-items:center;margin-bottom:14px;cursor:pointer">
            <input type="checkbox" id="set-free" ${this.state.freeMode?'checked':''} style="width:16px;height:16px" />
            <span>Free Exploration Mode (unlock all lessons without sequential lock)</span>
          </label>
          <button class="btn btn-primary" onclick="App.saveSettings()">Save Settings</button>
        </div>
        <div class="card">
          <h3 style="margin-top:0">JSON Backup &amp; Portability</h3>
          <p style="font-size:13.5px;color:var(--muted)">Export all progress, notes, custom flashcards, Risk Register, and NCA assessments into one portable JSON file.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px">
            <button class="btn btn-primary" onclick="App.exportBackup()">⬇️ Download JSON Backup</button>
            <button class="btn" onclick="document.getElementById('import-file').click()">⬆️ Restore from JSON</button>
          </div>
          <hr style="border:0;border-top:1px solid var(--border);margin:14px 0" />
          <button class="btn btn-danger btn-sm" onclick="App.resetAll()">🗑️ Reset All Progress</button>
        </div>
      </div>
    `;
  },
  saveSettings() {
    this.state.studentName = document.getElementById("set-name").value.trim() || "Student";
    this.state.passThreshold = Number(document.getElementById("set-pass").value);
    this.state.ttsRate = Number(document.getElementById("set-tts").value);
    this.state.freeMode = document.getElementById("set-free").checked;
    this.save(); this.toast("Settings saved!"); this.renderSettings();
  },
  exportBackup() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" }));
    a.download = `SecPlus_GRC_Backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    this.toast("Backup JSON downloaded!");
  },
  handleImport(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        this.state = { ...DEFAULT_STATE, ...JSON.parse(reader.result) };
        this.save(); this.applyPrefs(); this.toast("Backup restored successfully!"); this.navigate("dashboard");
      } catch { this.toast("Invalid JSON backup file."); }
    };
    reader.readAsText(file);
  },
  resetAll() {
    if (!confirm("Reset all progress, notes, and GRC data?")) return;
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
};

window.App = App;
document.addEventListener("DOMContentLoaded", () => App.init());
