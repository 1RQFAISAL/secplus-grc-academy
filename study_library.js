(function () {
  const StudyLibrary = {
    tab: "catalog",
    stageFilter: "all",
    bookSearch: "",
    volId: "vol1",
    chIdx: 0,
    searchQ: "",
    pdfUrl: null,
    pdfName: "",
    activeBookForPdf: "",

    ensureState() {
      if (!window.App || !App.state) return;
      if (!App.state.readChapters) App.state.readChapters = [];
      if (!App.state.bookStatus) App.state.bookStatus = {};
      if (!App.state.bookNotes) App.state.bookNotes = {};
    },

    getBooks() { return window.REAL_BOOKS_CATALOG || []; },

    getAllChapters() {
      const vols = window.STUDY_VOLUMES || [];
      const list = [];
      vols.forEach((v, vi) => v.chapters.forEach((c, ci) => list.push({ v, vi, c, ci })));
      return list;
    },

    calcBookStats() {
      this.ensureState();
      const books = this.getBooks();
      const st = App.state.bookStatus || {};
      const done = books.filter(b => st[b.id] === "done").length;
      const reading = books.filter(b => st[b.id] === "reading").length;
      const freeCount = books.filter(b => b.type === "free").length;
      const booksSar = books.reduce((sum, b) => sum + (b.priceSar || 0), 0);

      const volCount = (window.STUDY_VOLUMES || []).length;
      const examCount = typeof EXAM_BANK !== "undefined" ? EXAM_BANK.length : 100;
      const hasBootcamp = !!window.ExecBootcamp;

      const breakdown = [
        { label: `مكتبة الكتب الحقيقية (${books.length} كتاباً ومرجعاً)`, sar: booksSar },
        { label: `الموسوعة المدمجة الكاملة (${volCount} مجلدات من الجلدة للجلدة)`, sar: volCount * 250 },
        { label: "3 مشاريع تدقيق واقعية لشركات سعودية (NCA/SAMA/PDPL/ISO)", sar: hasBootcamp ? 4500 : 0 },
        { label: "حزمة القوالب التنفيذية (5 قوالب Excel + تقرير المجلس PDF)", sar: hasBootcamp ? 2500 : 0 },
        { label: "محاكي أدوات السوق (SAP GRC / ServiceNow / OneTrust / SIEM)", sar: hasBootcamp ? 3500 : 0 },
        { label: `بنك ${examCount} سؤال سيناريو + 6 مختبرات PBQ + 35 سؤال مقابلة`, sar: (examCount * 12) + (hasBootcamp ? 600 : 0) }
      ].filter(x => x.sar > 0);

      const grandTotalSar = breakdown.reduce((sum, x) => sum + x.sar, 0);

      return {
        total: books.length, done, reading, freeCount,
        paidCount: books.length - freeCount,
        totalSar: booksSar, grandTotalSar, breakdown,
        volCount, examCount,
        pct: books.length ? Math.round((done / books.length) * 100) : 0
      };
    },

    calcVolProgress() {
      this.ensureState();
      const all = this.getAllChapters();
      if (!all.length) return { done: 0, total: 0, pct: 0 };
      const done = all.filter(x => (App.state.readChapters || []).includes(x.c.id)).length;
      return { done, total: all.length, pct: Math.round((done / all.length) * 100) };
    },

    render() {
      this.ensureState();
      const bs = this.calcBookStats();
      const vp = this.calcVolProgress();

      const tabs = [
        ["catalog", `📚 مكتبة الـ ${bs.total} كتاباً حقيقياً (${bs.done}/${bs.total})`],
        ["volumes", `📘 الموسوعة المدمجة — ${bs.volCount} مجلدات (${vp.done}/${vp.total})`],
        ["reader", "📂 قارئ ملفات PDF وكتبك"]
      ];

      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n no-print" dir="rtl">
          <div>
            <h1>📖 مكتبة الكتب الحقيقية والموسوعة الكاملة</h1>
            <p>منهج قراءة مرتّب من ${bs.total} كتاباً حقيقياً + ${bs.volCount} مجلدات مدمجة + المعسكر التنفيذي التطبيقي + قارئ PDF.</p>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center">
            <span class="badge badge-green">قيمة المنصة والمنهج: +${bs.grandTotalSar.toLocaleString()} ر.س</span>
            ${this.tab === "volumes" ? `<button class="btn btn-primary btn-sm" onclick="window.StudyLibrary.printVolume(true)">🖨️ PDF للموسوعة كاملة</button>` : ""}
          </div>
        </div>
        <div class="tabs no-i18n no-print" dir="rtl">
          ${tabs.map(([k, lbl]) => `<button class="tab-btn ${this.tab===k?'active':''}" onclick="window.StudyLibrary.tab='${k}';window.StudyLibrary.render()">${lbl}</button>`).join("")}
        </div>
        <div id="lib-stage" class="no-i18n" dir="rtl"></div>
      `;
      this.renderStage();
    },

    renderStage() {
      const stage = document.getElementById("lib-stage");
      if (!stage) return;
      if (this.tab === "catalog") this.renderCatalog(stage);
      else if (this.tab === "volumes") this.renderVolumes(stage);
      else this.renderPdfReader(stage);
    },

    renderCatalog(stage) {
      const books = this.getBooks();
      const bs = this.calcBookStats();
      const stMap = App.state.bookStatus || {};
      const notesMap = App.state.bookNotes || {};
      const q = (this.bookSearch || "").trim().toLowerCase();

      const filtered = books.filter(b => {
        if (this.stageFilter === "free" && b.type !== "free") return false;
        if (this.stageFilter === "paid" && b.type !== "paid") return false;
        if (/^[1-6]$/.test(this.stageFilter) && String(b.stage) !== this.stageFilter) return false;
        if (q && !(b.title + " " + b.author + " " + b.role + " " + b.why + " " + b.chapters.join(" ")).toLowerCase().includes(q)) return false;
        return true;
      });

      const groups = {};
      filtered.forEach(b => {
        if (!groups[b.stage]) groups[b.stage] = { title: b.stageTitle, items: [] };
        groups[b.stage].items.push(b);
      });

      const filters = [
        ["all", `الكل (${bs.total})`],
        ["free", `مجاني رسمياً PDF (${bs.freeCount})`],
        ["paid", `مراجع عالمية (${bs.paidCount})`],
        ["1", "1. التمهيد"],
        ["2", "2. Security+"],
        ["3", "3. GRC السعودي"],
        ["4", "4. المخاطر والسياسات"],
        ["5", "5. ISO & التدقيق"],
        ["6", "6. SAP GRC & القيادة"]
      ];

      stage.innerHTML = `
        <div class="card vault-hero">
          <div class="vault-stats">
            <div class="vstat"><span class="vstat-num">${bs.grandTotalSar.toLocaleString()}+ ر.س</span><span class="vstat-lbl">القيمة السوقية الإجمالية للمنصة</span></div>
            <div class="vstat"><span class="vstat-num">${bs.total} كتاب + ${bs.volCount} مجلد</span><span class="vstat-lbl">منهج وموسوعة من الجلدة للجلدة</span></div>
            <div class="vstat"><span class="vstat-num">3 مشاريع • ${bs.examCount} سؤال</span><span class="vstat-lbl">المعسكر التنفيذي ومحاكاة الأدوات</span></div>
            <div class="vstat"><span class="vstat-num">${bs.done} / ${bs.total}</span><span class="vstat-lbl">كتب أتممتها (${bs.pct}%)</span></div>
          </div>
          <div class="progress-bar" style="margin-top:12px;height:8px;background:rgba(255,255,255,0.18)">
            <div class="progress-fill" style="width:${bs.pct}%;background:#34d399"></div>
          </div>
          <details style="margin-top:10px;font-size:12.5px;color:#e2e8f0">
            <summary style="cursor:pointer;font-weight:700;color:#34d399">📊 عرض تفصيل القيمة السوقية الإجمالية (+${bs.grandTotalSar.toLocaleString()} ر.س)</summary>
            <div style="display:grid;gap:5px;margin-top:8px;padding:10px 12px;border-radius:8px;background:rgba(0,0,0,0.22)">
              ${bs.breakdown.map(item => `<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px dashed rgba(255,255,255,0.12);padding-bottom:4px"><span>${item.label}</span><strong style="color:#34d399">${item.sar.toLocaleString()} ر.س</strong></div>`).join("")}
              <div style="display:flex;justify-content:space-between;gap:10px;padding-top:4px;font-weight:900"><span>الإجمالي التقديري كمنصة تدريب متكاملة</span><span style="color:#fbbf24">${bs.grandTotalSar.toLocaleString()}+ ر.س</span></div>
            </div>
          </details>
        </div>

        <div class="card" style="padding:12px 14px;margin-bottom:14px">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
            <input type="text" id="bk-search" value="${this.bookSearch}" placeholder="ابحث باسم كتاب أو مؤلف أو موضوع (مثلاً: Mike Chapple, NCA, PDPL, SAP, ISO, NIST)..." style="flex:1;min-width:220px" oninput="window.StudyLibrary.bookSearch=this.value;window.StudyLibrary.renderCatalog(document.getElementById('lib-stage'));setTimeout(()=>{const el=document.getElementById('bk-search');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}},0)" />
            ${this.bookSearch ? `<button class="btn btn-sm" onclick="window.StudyLibrary.bookSearch='';window.StudyLibrary.renderStage()">مسح</button>` : ""}
          </div>
          <div class="vol-pills">
            ${filters.map(([k, lbl]) => `<button class="vol-pill ${this.stageFilter===k?'active':''}" onclick="window.StudyLibrary.stageFilter='${k}';window.StudyLibrary.renderStage()">${lbl}</button>`).join("")}
          </div>
        </div>

        ${Object.keys(groups).length ? Object.keys(groups).sort((a,b)=>a-b).map(stKey => `
          <div class="stage-divider">${groups[stKey].title}</div>
          <div class="books-grid">
            ${groups[stKey].items.map(b => {
              const curSt = stMap[b.id] || "todo";
              const numStr = String(b.num).padStart(2, "0");
              const priceBadge = b.type === "free"
                ? `<span class="badge badge-green">مجاني رسمياً PDF</span>`
                : `<span class="badge">~${b.priceSar} ر.س</span>`;
              return `
                <div class="card book-card ${curSt === 'done' ? 'book-done' : (curSt === 'reading' ? 'book-reading' : '')}">
                  <div class="bk-top">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="bk-num">الكتاب ${numStr}</span>
                      ${priceBadge}
                      <span class="badge">${b.pages}</span>
                      <span class="badge">${b.lang}</span>
                    </div>
                    <select class="bk-status-sel" onchange="window.StudyLibrary.setBookStatus('${b.id}', this.value)">
                      <option value="todo" ${curSt==='todo'?'selected':''}>⏳ لم يبدأ</option>
                      <option value="reading" ${curSt==='reading'?'selected':''}>📖 قيد القراءة</option>
                      <option value="done" ${curSt==='done'?'selected':''}>✅ مكتمل</option>
                    </select>
                  </div>

                  <div class="bk-role">${b.role}</div>
                  <h3 class="bk-title" dir="auto">${b.title}</h3>
                  <div class="bk-author" dir="auto">✍️ ${b.author}</div>
                  <p class="bk-why">${b.why}</p>

                  <details class="bk-details">
                    <summary>📑 دليل فصول الكتاب وماذا تركز عليه (+ ملاحظاتك)</summary>
                    <ul class="bk-ch-list">
                      ${b.chapters.map(ch => `<li>${ch}</li>`).join("")}
                    </ul>
                    <textarea class="bk-note" placeholder="دوّن ملاحظاتك ورقم الصفحة التي وصلت لها في هذا الكتاب..." onchange="window.StudyLibrary.saveBookNote('${b.id}', this.value)">${notesMap[b.id] || ""}</textarea>
                  </details>

                  <div class="bk-actions">
                    <a class="btn btn-primary btn-sm" href="${b.url}" target="_blank" rel="noopener" style="text-decoration:none">
                      ${b.type === "free" ? "⬇️ تحميل PDF الرسمي ↗" : "🔗 صفحة الكتاب الرسمية ↗"}
                    </a>
                    <button class="btn btn-sm" onclick="window.StudyLibrary.openBookInReader('${b.title.replace(/'/g, "")}')">📂 افتح نسختك PDF بالقارئ</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `).join("") : `<div class="card"><p style="margin:0;color:var(--muted)">لا توجد كتب مطابقة للبحث.</p></div>`}
      `;
    },

    setBookStatus(id, val) {
      this.ensureState();
      const prev = App.state.bookStatus[id];
      App.state.bookStatus[id] = val;
      if (val === "done" && prev !== "done") {
        App.addXP(25);
        App.toast("🏆 إنجاز رائع! أتممت كتاباً جديداً (+25 XP)");
      }
      App.save();
      this.render();
    },

    saveBookNote(id, txt) {
      this.ensureState();
      App.state.bookNotes[id] = txt;
      App.save();
    },

    openBookInReader(title) {
      this.activeBookForPdf = title;
      this.tab = "reader";
      this.render();
      setTimeout(() => {
        const picker = document.getElementById("pdf-file-picker");
        if (picker) picker.click();
      }, 150);
    },

    renderVolumes(stage) {
      const vols = window.STUDY_VOLUMES || [];
      if (!vols.length) {
        stage.innerHTML = `<div class="card"><p style="margin:0">الموسوعة المدمجة قيد التحميل.</p></div>`;
        return;
      }
      const curVol = vols.find(v => v.id === this.volId) || vols[0];
      if (this.chIdx < 0 || this.chIdx >= curVol.chapters.length) this.chIdx = 0;
      const curCh = curVol.chapters[this.chIdx];
      const readSet = new Set(App.state.readChapters || []);
      const isRead = readSet.has(curCh.id);
      const q = (this.searchQ || "").trim().toLowerCase();

      let searchHTML = "";
      if (q.length >= 2) {
        const hits = this.getAllChapters().filter(x =>
          (x.c.title + " " + x.c.code + " " + x.c.html.replace(/<[^>]+>/g, " ")).toLowerCase().includes(q)
        );
        searchHTML = `
          <div class="card no-print" style="margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong>🔍 نتائج البحث عن «${this.searchQ}» (${hits.length} فصل)</strong>
              <button class="mini-btn" onclick="window.StudyLibrary.searchQ='';window.StudyLibrary.renderStage()">مسح</button>
            </div>
            ${hits.length ? hits.map(h => `
              <div class="resource-row" style="margin-bottom:6px">
                <div><span class="badge">${h.v.num} • ${h.c.code}</span> <strong>${h.c.title}</strong></div>
                <button class="btn btn-sm" onclick="window.StudyLibrary.openChapter('${h.v.id}', ${h.ci})">قراءة الفصل ←</button>
              </div>
            `).join("") : `<p style="margin:0;color:var(--muted)">لا توجد نتائج مطابقة.</p>`}
          </div>
        `;
      }

      const allFlat = this.getAllChapters();
      const flatPos = allFlat.findIndex(x => x.c.id === curCh.id);
      const prevItem = flatPos > 0 ? allFlat[flatPos - 1] : null;
      const nextItem = flatPos < allFlat.length - 1 ? allFlat[flatPos + 1] : null;

      stage.innerHTML = `
        <div class="card no-print" style="margin-bottom:12px;padding:12px 14px">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
            <input type="text" id="vol-search" value="${this.searchQ}" placeholder="ابحث داخل جميع المجلدات الـ 10 (مثلاً: ISO 42001, NCA CCC, TPRM, Kerberos, PDPL, SoD)..." style="flex:1;min-width:220px" onkeydown="if(event.key==='Enter'){window.StudyLibrary.searchQ=this.value;window.StudyLibrary.renderStage();}" />
            <button class="btn btn-sm" onclick="window.StudyLibrary.searchQ=document.getElementById('vol-search').value;window.StudyLibrary.renderStage()">بحث</button>
          </div>
          <div class="vol-pills">
            ${vols.map(v => {
              const vDone = v.chapters.filter(c => readSet.has(c.id)).length;
              return `<button class="vol-pill ${v.id===curVol.id?'active':''}" onclick="window.StudyLibrary.openChapter('${v.id}', 0)">
                <span>${v.num}: ${v.title}</span>
                <span class="badge">${vDone}/${v.chapters.length}</span>
              </button>`;
            }).join("")}
          </div>
        </div>
        ${searchHTML}
        <div class="vol-layout">
          <aside class="card vol-toc no-print">
            <div style="font-weight:800;font-size:13.5px;margin-bottom:4px;color:var(--accent)">${curVol.num}</div>
            <div style="font-size:12px;color:var(--muted);margin-bottom:10px" dir="ltr">${curVol.enTitle}</div>
            <div style="display:grid;gap:6px">
              ${curVol.chapters.map((c, idx) => `
                <button class="toc-item ${idx===this.chIdx?'active':''}" onclick="window.StudyLibrary.openChapter('${curVol.id}', ${idx})">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:2px">
                    <span class="badge" style="font-size:10px">${c.code}</span>
                    <span>${readSet.has(c.id) ? "✅" : "○"}</span>
                  </div>
                  <div style="font-size:12.5px;font-weight:700;line-height:1.4">${c.title}</div>
                </button>
              `).join("")}
            </div>
          </aside>
          <article class="card vol-reader">
            <div class="book-cover" style="margin-bottom:16px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="badge badge-green">${curVol.num} • ${curCh.code}</span>
                <span style="font-size:12px;color:#cbd5e1" dir="ltr">${curVol.enTitle}</span>
              </div>
              <h1 style="margin:8px 0 4px">${curCh.title}</h1>
              <p>${curVol.desc}</p>
            </div>
            <div class="book-ch-body">${curCh.html}</div>
            <div class="vol-nav-bar no-print">
              <button class="btn ${isRead?'':'btn-primary'}" onclick="window.StudyLibrary.toggleChapterRead('${curCh.id}')">
                ${isRead ? "✅ مكتمل (إلغاء العلامة)" : "✔️ أتممت قراءة هذا الفصل (+15 XP)"}
              </button>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${prevItem ? `<button class="btn btn-sm" onclick="window.StudyLibrary.openChapter('${prevItem.v.id}', ${prevItem.ci})">→ السابق: ${prevItem.c.code}</button>` : ""}
                ${nextItem ? `<button class="btn btn-primary btn-sm" onclick="window.StudyLibrary.openChapter('${nextItem.v.id}', ${nextItem.ci})">التالي: ${nextItem.c.code} ←</button>` : ""}
              </div>
            </div>
          </article>
        </div>
        <div id="print-mount" class="print-only-book"></div>
      `;
    },

    openChapter(volId, chIdx) {
      this.volId = volId;
      this.chIdx = chIdx;
      this.searchQ = "";
      this.renderStage();
      const content = document.getElementById("content");
      if (content) content.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: "smooth" });
    },

    toggleChapterRead(chId) {
      this.ensureState();
      const idx = App.state.readChapters.indexOf(chId);
      if (idx >= 0) App.state.readChapters.splice(idx, 1);
      else { App.state.readChapters.push(chId); App.addXP(15); App.toast("✅ تم تسجيل إتمام الفصل (+15 XP)"); }
      App.save();
      this.render();
    },

    printVolume(allVolumes) {
      this.tab = "volumes";
      this.render();
      const mount = document.getElementById("print-mount");
      if (!mount) return;
      const vols = allVolumes ? (window.STUDY_VOLUMES || []) : (window.STUDY_VOLUMES || []).filter(v => v.id === this.volId);
      mount.innerHTML = `
        <div class="book-cover">
          <h1>الموسوعة الدراسية الكاملة (10 مجلدات): CompTIA Security+ &amp; Saudi GRC</h1>
          <p>المتعلم: <strong>${App.state?.userName || "Faisal Rakan"}</strong></p>
        </div>
        ${vols.map(v => `
          <div style="margin-bottom:20px">
            <h1 style="color:#0f2544;border-bottom:3px solid #2563eb;padding-bottom:6px">${v.num}: ${v.title} (${v.enTitle})</h1>
            ${v.chapters.map(c => `<div class="card book-chapter"><div class="book-ch-head">${c.code} — ${c.title}</div><div class="book-ch-body">${c.html}</div></div>`).join("")}
          </div>
        `).join("")}
      `;
      document.body.classList.add("printing-encyclopedia");
      setTimeout(() => { window.print(); document.body.classList.remove("printing-encyclopedia"); mount.innerHTML = ""; }, 200);
    },

    renderPdfReader(stage) {
      const noteKey = "fr_pdf_note_" + (this.pdfName || this.activeBookForPdf || "general");
      const savedNote = localStorage.getItem(noteKey) || "";
      stage.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <strong>📂 قارئ كتب الـ PDF مع دفتر ملاحظات جانبي</strong>
              ${this.activeBookForPdf ? `<div style="font-size:12px;color:var(--accent);margin-top:2px" dir="auto">الكتاب المحدد: ${this.activeBookForPdf}</div>` : ""}
              <div style="font-size:12.5px;color:var(--muted);margin-top:3px">احفظ ملفات الـ PDF داخل مجلد <code dir="ltr">GRC-SecPlus-Academy/books/</code> وافتحها هنا للمذاكرة.</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-primary btn-sm" onclick="document.getElementById('pdf-file-picker').click()">📄 اختيار ملف PDF من الجهاز</button>
              ${this.pdfUrl ? `<a class="btn btn-sm" href="${this.pdfUrl}" target="_blank" style="text-decoration:none">ملء الشاشة ↗</a>` : ""}
              <input type="file" id="pdf-file-picker" accept="application/pdf,.pdf" style="display:none" onchange="window.StudyLibrary.openPdfFile(this)" />
            </div>
          </div>
        </div>
        ${this.pdfUrl ? `
          <div class="pdf-workspace">
            <div class="card" style="padding:10px">
              <div style="font-size:12.5px;font-weight:700;margin-bottom:8px;color:var(--accent)">📕 ${this.pdfName}</div>
              <iframe class="pdf-viewer-frame" src="${this.pdfUrl}"></iframe>
            </div>
            <div class="card">
              <h3 style="margin-top:0;font-size:14.5px">📝 ملاحظاتك على هذا الكتاب (حفظ تلقائي)</h3>
              <textarea id="pdf-note-box" style="width:100%;min-height:480px;resize:vertical" placeholder="دوّن النقاط المهمة وأرقام الصفحات أثناء القراءة...">${savedNote}</textarea>
            </div>
          </div>
        ` : `
          <div class="card" style="text-align:center;padding:36px 20px">
            <div style="font-size:36px;margin-bottom:8px">📚</div>
            <h3 style="margin:0 0 6px">اختر أي كتاب أو وثيقة PDF للمذاكرة</h3>
            <p style="margin:0 0 14px;color:var(--muted);font-size:13.5px">يدعم القارئ جميع ملفات NCA وPDPL وNIST وكتب Security+ مع حفظ تلقائي لملاحظاتك لكل كتاب.</p>
            <button class="btn btn-primary" onclick="document.getElementById('pdf-file-picker').click()">📄 اختر ملف PDF الآن</button>
          </div>
        `}
      `;
      const nb = document.getElementById("pdf-note-box");
      if (nb) nb.oninput = () => localStorage.setItem(noteKey, nb.value);
    },

    openPdfFile(input) {
      const f = input.files && input.files[0];
      if (!f) return;
      if (this.pdfUrl) URL.revokeObjectURL(this.pdfUrl);
      this.pdfUrl = URL.createObjectURL(f);
      this.pdfName = f.name;
      this.renderStage();
      if (window.App) App.toast("📕 تم فتح " + f.name);
    },

    polishUI() {
      const isAr = (App.state?.lang || "ar") === "ar";
      const cmdk = document.getElementById("btn-cmdk");
      if (cmdk) cmdk.innerHTML = isAr ? '🔍 بحث سريع… <kbd>⌘K</kbd>' : '🔍 Quick Search… <kbd>⌘K</kbd>';
      const grcBtn = document.querySelector('.nav-item[data-view="grc-workspace"]');
      if (grcBtn && isAr) grcBtn.innerHTML = '<span>🛡️</span> مساحة عمل GRC وNCA';
      document.querySelectorAll("#content .grid-4 .card").forEach(card => {
        card.querySelectorAll("div, h2, strong").forEach(el => {
          if (/^\s*\d+\s*\/\s*\d+\s*$/.test(el.textContent)) {
            el.setAttribute("dir", "ltr");
            el.style.display = "inline-block";
          }
        });
      });
    },

    mountNav() {
      const navMenu = document.querySelector(".nav-menu");
      const currBtn = navMenu && navMenu.querySelector('[data-view="curriculum"]');
      if (navMenu && currBtn && !navMenu.querySelector('[data-view="library"]')) {
        const btn = document.createElement("button");
        btn.className = "nav-item no-i18n";
        btn.dataset.view = "library";
        btn.innerHTML = '<span>📖</span> مكتبة الـ 25 كتاباً والـ PDF';
        btn.addEventListener("click", () => App.navigate("library"));
        currBtn.insertAdjacentElement("afterend", btn);
      }
    }
  };

  window.StudyLibrary = StudyLibrary;

  if (window.App) {
    const origInit = App.init.bind(App);
    App.init = function () { origInit(); StudyLibrary.mountNav(); StudyLibrary.polishUI(); };
    const origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "library") {
        document.body.classList.remove("mobile-nav-open");
        this.view = "library";
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "library"));
        StudyLibrary.render();
        StudyLibrary.polishUI();
        return;
      }
      origNav(view);
      StudyLibrary.polishUI();
    };
    const origDash = App.renderDashboard.bind(App);
    App.renderDashboard = function () { origDash(); StudyLibrary.polishUI(); };
  }
})();
