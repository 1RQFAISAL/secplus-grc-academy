(function () {
  // ===== PART A: PBQ 7 (Drag & Drop Network Topology) =====
  const PBQ7_SLOTS = [
    { id: "s1", zone: "DMZ — أمام خوادم الويب العامة", hint: "حماية Layer 7 من SQLi وXSS وإخفاء الخادم", ans: "waf" },
    { id: "s2", zone: "DMZ — قطاع كشف المتسللين المبكر", hint: "مصيدة لجذب المهاجمين وكشف المسح مبكراً", ans: "honey" },
    { id: "s3", zone: "منطقة الإدارة المقيّدة (Admin Zone)", hint: "نقطة الدخول الوحيدة بـ MFA لإدارة الخوادم", ans: "jump" },
    { id: "s4", zone: "الشبكة الداخلية — قطاع المراقبة (SOC)", hint: "جمع وربط سجلات Syslog لمدة 12 شهراً (NCA)", ans: "siem" },
    { id: "s5", zone: "الحد الفاصل بين IT وOT (SCADA)", hint: "عزل المحطات الصناعية وفق NCA OTCC", ans: "otfw" },
    { id: "s6", zone: "خزنة التعافي المعزولة (Offline Vault)", hint: "نسخ غير قابل للتعديل ضد الفدية (3-2-1-1)", ans: "bkp" }
  ];
  const PBQ7_ITEMS = [
    { id: "waf", label: "🛡️ WAF / Reverse Proxy" },
    { id: "honey", label: "🍯 Honeypot Server" },
    { id: "jump", label: "🔐 Jump Server (Bastion + MFA)" },
    { id: "siem", label: "📡 SIEM Log Collector" },
    { id: "otfw", label: "🏭 Industrial Firewall (OT DMZ)" },
    { id: "bkp", label: "💾 Immutable Air-Gapped Backup" }
  ];

  // ===== PART B: PBQ 8 (Ordered Firewall Priority & Packet Simulator) =====
  const PBQ8_INIT = [
    { id: "r1", action: "ALLOW", src: "ANY", dst: "Web_DMZ", port: "TCP 443", desc: "HTTPS للجمهور" },
    { id: "r2", action: "DENY", src: "ANY", dst: "ANY", port: "ANY", desc: "Implicit Deny All (القاعدة الختامية!)" },
    { id: "r3", action: "ALLOW", src: "ANY", dst: "Prod_Servers", port: "TCP 23", desc: "Telnet غير مشفّر (يجب حظره!)" },
    { id: "r4", action: "ALLOW", src: "ANY", dst: "Prod_Servers", port: "TCP 22", desc: "SSH للإدارة (يجب تقييده بـ Jump_Host)" },
    { id: "r5", action: "DENY", src: "Internet", dst: "Internal_LAN", port: "TCP 445", desc: "منع SMB من الإنترنت" }
  ];
  const PBQ8_PACKETS = [
    { name: "1. عميل يفتح موقع الشركة HTTPS", src: "Internet", dst: "Web_DMZ", port: "TCP 443", expect: "ALLOW" },
    { name: "2. مهاجم يجرب Telnet على الخوادم", src: "Internet", dst: "Prod_Servers", port: "TCP 23", expect: "DENY" },
    { name: "3. مهاجم خارجي يجرب SSH مباشرة", src: "Internet", dst: "Prod_Servers", port: "TCP 22", expect: "DENY" },
    { name: "4. مدير أمني يدخل SSH عبر Jump_Host", src: "Jump_Host", dst: "Prod_Servers", port: "TCP 22", expect: "ALLOW" },
    { name: "5. محاولة فدية SMB 445 من الإنترنت", src: "Internet", dst: "Internal_LAN", port: "TCP 445", expect: "DENY" }
  ];

  // ===== PART C: PBQ 9 (Multi-Log Correlation Triage) =====
  const PBQ9_LOGS = [
    { src: "1. Microsoft Entra ID (Identity Log)", line: `08:12:04 user=khalid.m@corp.sa src=212.100.14.8 (Riyadh) MFA=PASS\n08:19:41 user=khalid.m@corp.sa src=91.214.124.77 (External) MFA=FATIGUE_ACCEPT status=SUCCESS` },
    { src: "2. Windows EDR (Endpoint Process Log)", line: `08:21:15 host=WKS-FIN-09 user=khalid.m proc=powershell.exe cmd="-EncodedCommand JABjAGw..." parent=outlook.exe` },
    { src: "3. Internal Firewall (East-West Traffic)", line: `08:23:02 src=10.20.5.19 (WKS-FIN-09) dst=10.20.9.10 (DC-01) dport=445/TCP hits=840 action=ALERT` }
  ];

  // ===== PART D: GRC Professional English Writing Lab (6 Saudi Scenarios) =====
  const WRITING_TASKS = [
    {
      id: "w1",
      title: "1. إيميل طلب أدلة تدقيق (PBC Request) لمدير تقنية المعلومات",
      badge: "NCA ECC Fieldwork",
      brief: "اكتب إيميلاً مهنياً قصيراً بالإنجليزي لمدير تقنية المعلومات تطلب فيه 3 أدلة لتدقيق NCA ECC (لقطة تفعيل MFA، تقرير فحص الثغرات الأخير، وإثبات حفظ سجلات SIEM لـ 12 شهراً) مع تحديد موعد تسليم خلال 5 أيام عمل وعرض المساعدة.",
      rubric: [
        { k: "nca", label: "الإشارة لإطار NCA ECC" },
        { k: "mfa", label: "طلب دليل MFA" },
        { k: "siem", label: "طلب دليل سجلات SIEM / 12 months" },
        { k: "evidence", label: "مصطلح Evidence أو Artifacts" },
        { k: "deadline|business days|by ", label: "تحديد موعد تسليم واضح (Deadline)" },
        { k: "please|regards|thank", label: "نبرة مهنية محترمة وتعاونية" }
      ],
      starters: ["Subject: Action Required: NCA ECC Audit Evidence Request (PBC)", "Dear [IT Manager], as part of our annual NCA ECC compliance assessment...", "Could you please provide the following artifacts by [Date] (5 business days)..."],
      model: `Subject: Action Required: NCA ECC Compliance Audit — Evidence Request (PBC)\n\nDear [IT Operations Manager],\n\nAs part of our annual Saudi NCA ECC-2:2024 compliance assessment, we are currently collecting audit evidence for Domain 2 (Cybersecurity Defense).\n\nCould you please upload the following artifacts to the GRC portal by Thursday (within 5 business days)?\n1. Screenshot confirming MFA enforcement across privileged and remote accounts (NCA ECC 2-2).\n2. Latest credentialed vulnerability scan report and remediation status (NCA ECC 2-9).\n3. SIEM retention configuration confirming a minimum 12-month log retention period (NCA ECC 2-11).\n\nPlease let me know if you need a quick 15-minute walkthrough to clarify any item. Thank you for your continued support.\n\nBest regards,\nFaisal Rakan\nCybersecurity GRC Analyst`
    },
    {
      id: "w2",
      title: "2. صياغة ملاحظة تدقيق رسمية (Audit Finding — CCCE)",
      badge: "Big 4 Standard",
      brief: "اكتب ملاحظة تدقيق احترافية بالإنجليزي بصيغة CCCE (Condition, Criteria, Cause, Effect, Recommendation) لحالة اكتشفت فيها أن 3 موظفين مستقيلين ما زالت حسابات Active Directory الخاصة بهم مفعّلة منذ 4 أشهر.",
      rubric: [
        { k: "condition", label: "قسم Condition (الحالة المكتشفة)" },
        { k: "criteria", label: "قسم Criteria (المعيار المخالف NCA/ISO)" },
        { k: "cause", label: "قسم Cause (السبب الجذري)" },
        { k: "effect|impact|risk", label: "قسم Effect / Risk (الأثر الأمني)" },
        { k: "recommendation|remediation", label: "قسم Recommendation (التوصية)" },
        { k: "offboarding|revok|terminated|orphan", label: "مصطلحات فصل الموظفين وسحب الصلاحيات" }
      ],
      starters: ["Condition: During IAM sampling, 3 terminated employee accounts remained active...", "Criteria: NCA ECC 1-9 & ISO 27001 A.5.18 mandate immediate access revocation...", "Recommendation: Revoke orphaned accounts immediately and automate HR-to-IT offboarding..."],
      model: `Audit Finding #GRC-2026-014 — Failure to Revoke Terminated User Accounts (High Risk)\n\n• Condition: Sample testing of 25 leavers revealed 3 terminated employees still retained active Active Directory accounts up to 120 days after departure.\n• Criteria: NCA ECC (1-9 HR Security & 2-2 IAM) and ISO/IEC 27001:2022 (A.5.18) require prompt access revocation upon employment termination.\n• Cause: Offboarding notifications between HR and IT rely on manual emails without automated ticket tracking.\n• Effect (Risk): Orphaned active accounts increase the risk of unauthorized insider access, credential abuse, and regulatory non-compliance.\n• Recommendation: (1) Immediately disable all 3 orphaned accounts; (2) Integrate HR offboarding workflows with IAM for automated same-day revocation; (3) Implement quarterly user access reviews.`
    },
    {
      id: "w3",
      title: "3. مذكرة استثناء سياسة وقبول مخاطر (Policy Exception Memo)",
      badge: "Risk Management",
      brief: "اكتب مذكرة قصيرة لمدير أمن المعلومات (CISO) تطلب فيها استثناءً مؤقتاً لمدة 90 يوماً لجهاز تحكم صناعي قديم (Legacy OT) لا يقبل التحديثات، مع توضيح الضوابط التعويضية (Compensating Controls) وطلب توقيع القبول.",
      rubric: [
        { k: "exception", label: "طلب استثناء صريح (Policy Exception)" },
        { k: "legacy|ot|patch", label: "وصف الأصل القديم وعدم قابلية التحديث" },
        { k: "compensating", label: "ذكر الضوابط التعويضية (Compensating Controls)" },
        { k: "vlan|segment|isolat|ips", label: "توضيح العزل الشبكي أو IPS" },
        { k: "90|temporary|expir", label: "تحديد مدة زمنية مؤقتة للاستثناء" },
        { k: "approval|sign|ciso|residual", label: "طلب اعتماد CISO / توثيق المخاطر المتبقية" }
      ],
      starters: ["Subject: Temporary Policy Exception Request — Legacy OT Controller (90 Days)", "Business Justification: The legacy controller cannot accept OS patches without vendor replacement...", "Compensating Controls: Isolated OT VLAN, strict ACLs, and continuous SIEM/IDS monitoring..."],
      model: `Subject: Temporary Policy Exception & Risk Acceptance Request — Legacy OT Asset (90 Days)\n\nDear CISO,\n\nWe are requesting a time-bound 90-day Policy Exception to the Vulnerability Patching Standard for Legacy OT Controller #OT-04, which is pending hardware replacement in Q2.\n\n• Risk Summary: The legacy OS no longer receives vendor security patches.\n• Compensating Controls Implemented:\n  1. Isolated inside a dedicated OT VLAN with zero direct internet access.\n  2. Protected behind an inline Industrial IPS with strict allow-listed ACLs.\n  3. Monitored continuously via SIEM with weekly log reviews.\n• Residual Risk: Medium (within temporary tolerance pending Q2 hardware cutover).\n\nKindly review and provide formal Risk Acceptance sign-off valid for 90 days.\n\nRespectfully,\nFaisal Rakan — GRC Team`
    },
    {
      id: "w4",
      title: "4. ملخص إبلاغ تسرب بيانات تحت نظام PDPL (مهلة 72 ساعة)",
      badge: "SDAIA PDPL",
      brief: "اكتب إشعاراً أولياً مهنياً لمسؤول حماية البيانات (DPO) والإدارة القانونية حول تسرب محتمل لملف يحتوي على 2,500 رقم هوية وجوال عميل، مؤكداً على الالتزام بمهلة 72 ساعة لإبلاغ سدايا وخطوات الاحتواء.",
      rubric: [
        { k: "pdpl", label: "الإشارة لنظام PDPL" },
        { k: "sdaia", label: "ذكر الجهة التنظيمية (SDAIA)" },
        { k: "72", label: "ذكر مهلة الـ 72 ساعة الإلزامية" },
        { k: "contain|isolat|revok", label: "توضيح إجراءات الاحتواء الفوري" },
        { k: "data subject|customer|affected", label: "الإشارة لإشعار الأفراد المتضررين" },
        { k: "pii|personal data|national id", label: "تحديد نوع البيانات الشخصية المسربة" }
      ],
      starters: ["URGENT: Potential Personal Data Breach — PDPL 72-Hour Notification Assessment", "Incident Summary: Approximately 2,500 customer records (National ID & mobile)...", "Immediate Containment & Regulatory Next Steps: Notify SDAIA within 72 hours..."],
      model: `Subject: URGENT — Potential Personal Data Breach & PDPL 72-Hour Regulatory Notice\n\nDear DPO & Legal Counsel,\n\nAt 09:30 today, SOC identified an unauthorized external export involving approximately 2,500 customer personal data records (National IDs and mobile numbers).\n\n• Immediate Containment: The compromised account and external link were revoked immediately; forensic investigation is underway.\n• Saudi PDPL Regulatory Obligation: Given the potential harm to affected data subjects, we must prepare the mandatory breach notification to SDAIA within 72 hours of discovery and notify impacted customers promptly.\n• Next Step: Requesting an emergency 30-minute triage call at 11:00 AM to finalize the SDAIA filing details.\n\nRegards,\nFaisal Rakan — GRC & Privacy`
    },
    {
      id: "w5",
      title: "5. ملخص تنفيذي للجنة التوجيهية (NCA ECC Executive Summary)",
      badge: "Board Communication",
      brief: "اكتب فقرة تنفيذية موجزة بالإنجليزي للإدارة العليا تعرض فيها أن نسبة امتثال NCA ECC وصلت 78%، مع إبراز أهم فجوتين (سجلات SIEM وحوكمة الموردين TPRM) وخطة إغلاقهما خلال الربع القادم.",
      rubric: [
        { k: "78%|compliance", label: "عرض نسبة الامتثال بوضوح" },
        { k: "nca ecc", label: "تسمية الإطار NCA ECC" },
        { k: "siem|log", label: "إبراز فجوة سجلات SIEM" },
        { k: "vendor|third-party|tprm", label: "إبراز فجوة الموردين TPRM" },
        { k: "remediation|roadmap|plan|quarter", label: "تحديد خطة وجدول الإغلاق" },
        { k: "executive|steering|board|target", label: "صياغة تنفيذية موجزة وموجهة للقرار" }
      ],
      starters: ["Executive Summary — Q4 NCA ECC Compliance Posture (78%)", "Key Gaps Requiring Executive Focus: (1) SIEM 12-month retention; (2) Vendor TPRM...", "Target Remediation Roadmap: Reach ≥92% compliance by end of next quarter..."],
      model: `Executive Summary — Saudi NCA ECC Compliance Posture\n\nOverall NCA ECC compliance currently stands at 78% Implemented (+14% vs. last quarter), with full compliance achieved across Governance and Backup Resilience.\n\nTwo priority gaps require Steering Committee focus to reach our ≥92% target next quarter:\n1. SIEM Log Retention (NCA ECC 2-11): Storage expansion is required to extend log retention from 60 days to the mandatory 12 months.\n2. Third-Party Risk Management (NCA ECC 4-1): Formal vendor tiering and PDPL DPA clauses are being rolled out across all Tier 1 suppliers.\n\nRemediation owners and budgets are assigned with target closure within 90 days.`
    },
    {
      id: "w6",
      title: "6. إيميل رفض أو طلب تصحيح لمورد سحابي (Vendor TPRM Notice)",
      badge: "TPRM & NCA CCC",
      brief: "اكتب إيميلاً لمورد SaaS توضّح فيه أن تقييم الأمن السيبراني (TPRM) لم يكتمل بعد بسبب نقصين: عدم وجود تقرير SOC 2 Type II حديث، واستضافة النسخ الاحتياطية خارج السعودية خلافاً لضوابط NCA CCC.",
      rubric: [
        { k: "soc 2|iso 27001", label: "طلب تقرير SOC 2 Type II حديث" },
        { k: "saudi|ksa|residency", label: "شرط توطين البيانات داخل المملكة" },
        { k: "nca ccc|backup", label: "الإشارة لـ NCA CCC والنسخ الاحتياطي" },
        { k: "dpa|contract|onboarding", label: "ربط المعالجة باعتماد العقد/التشغيل" },
        { k: "tprm|due diligence|security assessment", label: "مصطلح التقييم الأمني للمورد" },
        { k: "please|confirm|provide", label: "نبرة حازمة ومهنية" }
      ],
      starters: ["Subject: Vendor Security Due Diligence (TPRM) — Mandatory Items Before Onboarding", "Following our security assessment, two mandatory NCA CCC / PDPL gaps must be resolved...", "Please provide your latest SOC 2 Type II report and confirm KSA-only backup residency..."],
      model: `Subject: Vendor Security Due Diligence (TPRM) — Required Remediation Prior to Onboarding\n\nDear [Vendor Account Team],\n\nThank you for completing our initial TPRM security questionnaire. Before we can grant security sign-off and finalize the contract/DPA, two mandatory Saudi regulatory requirements must be addressed:\n\n1. Independent Assurance: Please provide a current SOC 2 Type II report (with Bridge Letter if older than 90 days) or a valid ISO/IEC 27001:2022 certificate.\n2. KSA Data Residency (NCA CCC): Please confirm in writing that both production data AND backups will remain strictly hosted within the Kingdom of Saudi Arabia.\n\nOnce these two items are confirmed, we will proceed promptly with final onboarding approval.\n\nBest regards,\nFaisal Rakan — Cybersecurity GRC`
    }
  ];

  // ===== PART E: Embedded Video Masterclass Classroom =====
  const VIDEO_CLASSES = [
    { id: "vid1", cat: "Security+ SY0-701", title: "Professor Messer — CompTIA Security+ (SY0-701) Course Intro & Domain 1", ytId: "1E7pI7Target", listId: "PLG49S3nxzAnl4QDVqK-hOnoqcSKEIDDHa", directUrl: "https://www.youtube.com/playlist?list=PLG49S3nxzAnl4QDVqK-hOnoqcSKEIDDHa", desc: "السلسلة المجانية الأشهر عالمياً (121 درساً مرتبة 1:1 مع أهداف SY0-701 من 1.1 حتى 5.6)." },
    { id: "vid2", cat: "GRC عملي", title: "Simply Cyber — GRC Analyst Master Class (يوميات محلل GRC الحقيقية)", ytId: "", listId: "PL7XJSuT7Dq_XPK_EOfomMir-Thunder", searchUrl: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class", directUrl: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class", desc: "شرح تطبيقي لكيفية إدارة سجل المخاطر، تقييم الفجوات، وبناء بورتفوليو GRC يوظفك." },
    { id: "vid3", cat: "السعودية NCA & PDPL", title: "شروحات ضوابط الهيئة الوطنية للأمن السيبراني (NCA ECC) ونظام PDPL", directUrl: "https://www.youtube.com/results?search_query=NCA+ECC+PDPL+%D8%B4%D8%B1%D8%AD", desc: "مجموعة محاضرات ولقاءات توعوية حول الامتثال للضوابط السعودية وسدايا." },
    { id: "vid4", cat: "ISO 27001", title: "ISO/IEC 27001:2022 Clauses 4–10 & Annex A 93 Controls Walkthrough", directUrl: "https://www.youtube.com/results?search_query=ISO+27001+2022+full+course+explained", desc: "شرح تفصيلي لكيفية تطبيق وبناء نظام ISMS وإعداد وثيقة SoA." },
    { id: "vid5", cat: "SAP GRC", title: "SAP GRC Access Control (ARA, EAM Firefighter, ARM, BRM) Overview", directUrl: "https://www.youtube.com/results?search_query=SAP+GRC+Access+Control+ARA+EAM+tutorial", desc: "نظرة عملية على واجهات SAP GRC وكيفية كشف ومعالجة تعارضات فصل المهام SoD." }
  ];

  const ProSuite = {
    // PBQ 7 state
    pbq7Placed: {},
    pbq7Selected: null,
    // PBQ 8 state
    pbq8Rules: JSON.parse(JSON.stringify(PBQ8_INIT)),
    pbq8Results: null,
    // Writing Lab state
    writingId: "w1",
    showModel: false,
    // Video state
    activeVideoId: "vid1",

    // --- 1. Render PBQ 7 (Drag & Drop + Touch Network Diagram) ---
    renderPBQ7(container) {
      const placedIds = new Set(Object.values(this.pbq7Placed));
      const available = PBQ7_ITEMS.filter(it => !placedIds.has(it.id));

      container.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <h3 style="margin:0">🕸️ PBQ 7: هندسة الشبكة الآمنة (سحب وإفلات / أو اضغط ثم اختر المنطقة)</h3>
            <button class="mini-btn" onclick="window.ProSuite.resetPBQ7()">↺ إعادة ضبط</button>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:0">اسحب كل جهاز أمني وأفلته في موقعه المعماري الصحيح (أو اضغط على الجهاز ثم اضغط على المنطقة — متوافق مع الجوال):</p>

          <div class="dnd-tray" id="pbq7-tray">
            ${available.length ? available.map(it => `
              <div class="dnd-chip ${this.pbq7Selected===it.id?'selected':''}" draggable="true"
                ondragstart="window.ProSuite.onDragStart(event, '${it.id}')"
                onclick="window.ProSuite.selectChip('${it.id}')">
                ${it.label}
              </div>
            `).join("") : `<span style="font-size:12.5px;color:#059669;font-weight:700">✅ تم وضع جميع الأجهزة الـ 6 — اضغط «تصحيح المخطط» بالأسفل!</span>`}
          </div>

          <div class="topo-grid">
            ${PBQ7_SLOTS.map(sl => {
              const itemId = this.pbq7Placed[sl.id];
              const itemObj = PBQ7_ITEMS.find(x => x.id === itemId);
              return `
                <div class="topo-slot ${itemObj?'filled':''}" id="slot-${sl.id}"
                  ondragover="event.preventDefault();this.classList.add('over')"
                  ondragleave="this.classList.remove('over')"
                  ondrop="window.ProSuite.onDrop(event, '${sl.id}')"
                  onclick="window.ProSuite.clickSlot('${sl.id}')">
                  <div class="topo-zone">${sl.zone}</div>
                  <div class="topo-hint">${sl.hint}</div>
                  <div class="topo-placed">
                    ${itemObj ? `<span class="dnd-chip in-slot">${itemObj.label} <b onclick="event.stopPropagation();window.ProSuite.unplace('${sl.id}')" style="margin-right:6px;cursor:pointer;color:#ef4444">✕</b></span>` : `<span style="font-size:11.5px;color:var(--muted)">⬇️ أسقط الجهاز هنا</span>`}
                  </div>
                  <div class="topo-res" id="res7-${sl.id}"></div>
                </div>
              `;
            }).join("")}
          </div>

          <button class="btn btn-primary btn-sm" style="margin-top:14px" onclick="window.ProSuite.gradePBQ7()">✅ تصحيح مخطط الشبكة (PBQ 7)</button>
        </div>
      `;
    },

    onDragStart(ev, itemId) { ev.dataTransfer.setData("text/plain", itemId); this.pbq7Selected = itemId; },
    selectChip(itemId) { this.pbq7Selected = (this.pbq7Selected === itemId ? null : itemId); this.refreshPBQ(); },
    onDrop(ev, slotId) {
      ev.preventDefault();
      const itemId = ev.dataTransfer.getData("text/plain") || this.pbq7Selected;
      if (!itemId) return;
      this.placeItem(slotId, itemId);
    },
    clickSlot(slotId) { if (this.pbq7Selected) this.placeItem(slotId, this.pbq7Selected); },
    placeItem(slotId, itemId) {
      Object.keys(this.pbq7Placed).forEach(k => { if (this.pbq7Placed[k] === itemId) delete this.pbq7Placed[k]; });
      this.pbq7Placed[slotId] = itemId;
      this.pbq7Selected = null;
      this.refreshPBQ();
    },
    unplace(slotId) { delete this.pbq7Placed[slotId]; this.refreshPBQ(); },
    resetPBQ7() { this.pbq7Placed = {}; this.pbq7Selected = null; this.refreshPBQ(); },
    gradePBQ7() {
      let ok = 0;
      PBQ7_SLOTS.forEach(sl => {
        const res = document.getElementById("res7-" + sl.id);
        const rightObj = PBQ7_ITEMS.find(x => x.id === sl.ans);
        if (this.pbq7Placed[sl.id] === sl.ans) { ok++; if (res) res.innerHTML = `<span style="color:#059669;font-weight:700">✅ موقع صحيح 100%</span>`; }
        else if (res) res.innerHTML = `<span style="color:#dc2626;font-weight:700">❌ الصحيح: ${rightObj.label}</span>`;
      });
      if (window.App) { if (ok === PBQ7_SLOTS.length) App.addXP(35); App.toast(`نتيجة PBQ 7: ${ok}/${PBQ7_SLOTS.length}`); }
    },

    // --- 2. Render PBQ 8 (Ordered Firewall Rule Priority + Packet Simulator) ---
    renderPBQ8(container) {
      container.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <h3 style="margin:0">🧱 PBQ 8: محاكي أولوية قواعد جدار الحماية (Top-Down First-Match)</h3>
            <button class="mini-btn" onclick="window.ProSuite.resetPBQ8()">↺ إعادة الترتيب</button>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:0">جدار الحماية يقرأ القواعد <strong>من الأعلى للأسفل (أول قاعدة تطابق تفوز)</strong>! حالياً هناك قاعدة <code>DENY ANY</code> في الأعلى تبتلع القواعد تحتها، وبورت <code>Telnet 23</code> مفتوح، و<code>SSH 22</code> مفتوح للجميع. عدّل الترتيب والإجراء والمصدر ثم شغّل فحص الحزم:</p>

          <div class="table-wrap"><table>
            <thead><tr><th>الترتيب</th><th>الإجراء</th><th>المصدر (Source)</th><th>الوجهة</th><th>المنفذ</th><th>الوصف</th><th>تحريك</th></tr></thead>
            <tbody>
              ${this.pbq8Rules.map((r, idx) => `
                <tr>
                  <td><strong>#${idx + 1}</strong></td>
                  <td>
                    <button class="mini-btn" style="font-weight:800;color:${r.action==='ALLOW'?'#059669':'#dc2626'}" onclick="window.ProSuite.toggleRuleAction(${idx})">${r.action}</button>
                  </td>
                  <td>
                    ${r.id === "r4"
                      ? `<button class="mini-btn" dir="ltr" onclick="window.ProSuite.toggleSshSrc(${idx})">${r.src} ⇄</button>`
                      : `<span dir="ltr">${r.src}</span>`}
                  </td>
                  <td dir="ltr">${r.dst}</td>
                  <td dir="ltr"><strong>${r.port}</strong></td>
                  <td style="font-size:12px;color:var(--muted)">${r.desc}</td>
                  <td style="white-space:nowrap">
                    <button class="mini-btn" ${idx===0?'disabled':''} onclick="window.ProSuite.moveRule(${idx}, -1)">▲</button>
                    <button class="mini-btn" ${idx===this.pbq8Rules.length-1?'disabled':''} onclick="window.ProSuite.moveRule(${idx}, 1)">▼</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table></div>

          <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="window.ProSuite.runPacketSim()">▶ تشغيل محاكي الحزم الـ 5 وتصحيح الجدار</button>

          ${this.pbq8Results ? `
            <div style="margin-top:12px;display:grid;gap:6px">
              ${this.pbq8Results.map(pr => `
                <div class="ben-box" style="border-right:4px solid ${pr.pass?'#059669':'#dc2626'};padding:8px 12px;font-size:12.5px">
                  <strong>${pr.pass ? "✅ نجح" : "❌ فشل"} — ${pr.name}</strong>
                  <div style="color:var(--muted);margin-top:2px">الناتج الفعلي: <strong dir="ltr">${pr.got}</strong> (طابقت القاعدة <strong>#${pr.ruleNum}</strong>) | المطلوب أمنياً: <strong dir="ltr">${pr.expect}</strong></div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
    },

    moveRule(idx, delta) {
      const ni = idx + delta;
      if (ni < 0 || ni >= this.pbq8Rules.length) return;
      const tmp = this.pbq8Rules[idx];
      this.pbq8Rules[idx] = this.pbq8Rules[ni];
      this.pbq8Rules[ni] = tmp;
      this.pbq8Results = null;
      this.refreshPBQ();
    },
    toggleRuleAction(idx) {
      this.pbq8Rules[idx].action = this.pbq8Rules[idx].action === "ALLOW" ? "DENY" : "ALLOW";
      this.pbq8Results = null;
      this.refreshPBQ();
    },
    toggleSshSrc(idx) {
      this.pbq8Rules[idx].src = this.pbq8Rules[idx].src === "ANY" ? "Jump_Host" : "ANY";
      this.pbq8Results = null;
      this.refreshPBQ();
    },
    resetPBQ8() { this.pbq8Rules = JSON.parse(JSON.stringify(PBQ8_INIT)); this.pbq8Results = null; this.refreshPBQ(); },
    runPacketSim() {
      let passed = 0;
      this.pbq8Results = PBQ8_PACKETS.map(pkt => {
        let got = "DENY", ruleNum = "Default";
        for (let i = 0; i < this.pbq8Rules.length; i++) {
          const r = this.pbq8Rules[i];
          const mSrc = r.src === "ANY" || r.src === pkt.src;
          const mDst = r.dst === "ANY" || r.dst === pkt.dst;
          const mPort = r.port === "ANY" || r.port === pkt.port;
          if (mSrc && mDst && mPort) { got = r.action; ruleNum = i + 1; break; }
        }
        const pass = got === pkt.expect;
        if (pass) passed++;
        return { ...pkt, got, ruleNum, pass };
      });
      if (window.App) {
        if (passed === PBQ8_PACKETS.length) { App.addXP(40); App.toast("🏆 ممتاز! جميع الحزم الـ 5 طابقت السياسة الأمنية (+40 XP)"); }
        else App.toast(`نجحت ${passed} من ${PBQ8_PACKETS.length} حزم — راجع الترتيب!`);
      }
      this.refreshPBQ();
    },

    // --- 3. Render PBQ 9 (Multi-Log Correlation Incident Triage) ---
    renderPBQ9(container) {
      container.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">🔎 PBQ 9: تحليل وربط 3 سجلات متزامنة (Multi-Log Incident Correlation)</h3>
          <p style="font-size:12.5px;color:var(--muted);margin-top:0">اقرأ السجلات الثلاثة التالية من نفس الحادث الأمني (الهوية + الجهاز + الشبكة) ثم أكمل قرار الاستجابة للحوادث:</p>
          <div style="display:grid;gap:8px;margin-bottom:14px">
            ${PBQ9_LOGS.map(l => `
              <div>
                <div style="font-size:12px;font-weight:800;margin-bottom:4px;color:var(--accent)">${l.src}</div>
                <pre dir="ltr" style="margin:0;background:#091120;color:#34d399;padding:10px 12px;border-radius:8px;font-size:11.5px;overflow-x:auto;line-height:1.6">${l.line}</pre>
              </div>
            `).join("")}
          </div>

          <div class="form-grid">
            <div><label style="font-size:12px">1. الحساب المخترق (Compromised User)</label><select id="p9-user"><option value="">-- اختر --</option><option value="ok">khalid.m@corp.sa</option><option value="no">admin@dc01</option><option value="no2">outlook.exe</option></select></div>
            <div><label style="font-size:12px">2. عنوان IP المهاجم الخارجي</label><select id="p9-ip" dir="ltr"><option value="">-- Select IP --</option><option value="no">212.100.14.8</option><option value="ok">91.214.124.77</option><option value="no2">10.20.9.10</option></select></div>
            <div><label style="font-size:12px">3. نوع هجوم الدخول وسلسلة الاختراق</label><select id="p9-atk"><option value="">-- اختر --</option><option value="ok">Impossible Travel + MFA Fatigue ← Encoded PowerShell ← SMB Lateral Movement</option><option value="no">SQL Injection ← Buffer Overflow</option><option value="no2">Normal Riyadh VPN Login</option></select></div>
            <div><label style="font-size:12px">4. أول إجراء احتواء صحيح (Containment)</label><select id="p9-cont"><option value="">-- اختر --</option><option value="ok">عزل الجهاز WKS-FIN-09 عبر EDR (بدون فصل الكهرباء) + إبطال جلسات khalid.m وحظر IP المهاجم</option><option value="no">فصل سلك الكهرباء عن الجهاز فوراً وفرمتته</option><option value="no2">الانتظار 48 ساعة للمراقبة فقط</option></select></div>
            <div><label style="font-size:12px">5. أول دليل جنائي يجب جمعه (Order of Volatility)</label><select id="p9-vol"><option value="">-- اختر --</option><option value="ok">صورة الذاكرة العشوائية (RAM) وحالة الاتصالات قبل القرص الصلب</option><option value="no">أشرطة النسخ الاحتياطي الشهرية</option><option value="no2">تغيير كابل الشبكة</option></select></div>
          </div>

          <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="window.ProSuite.gradePBQ9()">✅ تصحيح التحقيق الجنائي (PBQ 9)</button>
          <div id="p9-fb" class="iv-ans hidden"></div>
        </div>
      `;
    },

    gradePBQ9() {
      const ids = ["p9-user", "p9-ip", "p9-atk", "p9-cont", "p9-vol"];
      const score = ids.filter(id => document.getElementById(id)?.value === "ok").length;
      const fb = document.getElementById("p9-fb");
      if (fb) {
        fb.classList.remove("hidden");
        fb.innerHTML = score === 5
          ? "🏆 <strong>تحقيق جنائي مثالي 5/5!</strong> ربطت بين Impossible Travel/MFA Fatigue من IP <code>91.214.124.77</code>، ثم تنفيذ PowerShell مشفّر من Outlook على <code>WKS-FIN-09</code>، ثم محاولة انتشار جانبي عبر SMB 445 نحو <code>DC-01</code>، واخترت الاحتواء بدون مسح RAM."
          : `النتيجة: <strong>${score}/5</strong>. تذكّر: الحساب المخترق <code>khalid.m@corp.sa</code>، IP المهاجم <code>91.214.124.77</code>، الاحتواء يتم بعزل الشبكة وإبطال الجلسات دون فصل الكهرباء لحفظ <strong>RAM</strong> أولاً.`;
      }
      if (score === 5 && window.App) { App.addXP(40); App.toast("🏆 إتقان كامل لـ PBQ 9 (+40 XP)"); }
    },

    refreshPBQ() {
      if (window.ExecBootcamp && ExecBootcamp.tab === "pbq_pro") ExecBootcamp.renderStage();
    },

    // --- 4. GRC Professional English Writing Lab ---
    renderWritingLab(stage) {
      const cur = WRITING_TASKS.find(w => w.id === this.writingId) || WRITING_TASKS[0];
      const saveKey = "fr_grc_write_" + cur.id;
      const draft = localStorage.getItem(saveKey) || "";

      stage.innerHTML = `
        <div class="vol-pills" style="margin-bottom:14px">
          ${WRITING_TASKS.map(w => {
            const hasTxt = (localStorage.getItem("fr_grc_write_" + w.id) || "").trim().length > 40;
            return `<button class="vol-pill ${w.id===cur.id?'active':''}" onclick="window.ProSuite.writingId='${w.id}';window.ProSuite.showModel=false;window.ExecBootcamp.renderStage()">
              <span>${hasTxt ? "✅ " : "✍️ "}${w.title.split(":")[0]}</span>
            </button>`;
          }).join("")}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <h3 style="margin:0">${cur.title}</h3>
            <span class="badge badge-green">${cur.badge}</span>
          </div>
          <p style="font-size:13.5px;margin:4px 0 12px;line-height:1.7">${cur.brief}</p>

          <div class="ben-box" style="margin-bottom:12px">
            <strong style="font-size:12.5px">💡 جمل افتتاحية جاهزة للمساعدة (اضغط لإدراجها في مسودتك):</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px" dir="ltr">
              ${cur.starters.map((st, si) => `<button class="mini-btn" style="text-align:left" onclick="window.ProSuite.insertStarter(${si})">+ ${st.slice(0, 52)}...</button>`).join("")}
            </div>
          </div>

          <div class="grid-2" style="align-items:start">
            <div>
              <label style="font-size:12.5px;font-weight:700;display:block;margin-bottom:6px">📝 مسودتك بالإنجليزي (تُقيّم تلقائياً أثناء الكتابة):</label>
              <textarea id="grc-write-area" dir="ltr" style="width:100%;min-height:240px;font-family:-apple-system,Segoe UI,sans-serif;font-size:13.5px;line-height:1.65;padding:12px" placeholder="Write your professional GRC email or memo in English here...">${draft}</textarea>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                <button class="btn btn-primary btn-sm" onclick="window.ProSuite.showModel=!window.ProSuite.showModel;window.ExecBootcamp.renderStage()">${this.showModel ? "🙈 إخفاء النموذج الاحترافي" : "👁️ قارن بنموذج Big 4 الاحترافي"}</button>
                <button class="btn btn-sm" onclick="window.ProSuite.copyDraft()">📋 نسخ مسودتك</button>
              </div>
            </div>

            <div>
              <div class="ben-box" style="margin-bottom:10px">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <strong>🎯 فاحص جودة الصياغة والعناصر الإلزامية</strong>
                  <span class="badge badge-green" id="wr-score-badge">0%</span>
                </div>
                <div id="wr-rubric-list" style="display:grid;gap:6px;font-size:12.5px"></div>
              </div>

              ${this.showModel ? `
                <div class="ben-box" style="border-right:4px solid #059669">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                    <strong>🏆 النموذج الاحترافي (Big 4 Executive Standard)</strong>
                    <button class="mini-btn" onclick="window.ProSuite.copyModel()">نسخ</button>
                  </div>
                  <pre dir="ltr" style="white-space:pre-wrap;font-family:-apple-system,Segoe UI,sans-serif;font-size:12.5px;line-height:1.65;margin:0;color:var(--text)">${cur.model}</pre>
                </div>
              ` : ""}
            </div>
          </div>
        </div>
      `;

      const area = document.getElementById("grc-write-area");
      if (area) {
        area.oninput = () => {
          localStorage.setItem(saveKey, area.value);
          this.evalWritingRubric(cur, area.value);
        };
        this.evalWritingRubric(cur, area.value);
      }
    },

    evalWritingRubric(cur, text) {
      const low = (text || "").toLowerCase();
      let hits = 0;
      const html = cur.rubric.map(r => {
        const ok = r.k.split("|").some(tok => low.includes(tok));
        if (ok) hits++;
        return `<div style="display:flex;align-items:center;gap:6px;color:${ok?'#059669':'var(--muted)'}"><span>${ok ? "✅" : "○"}</span><span>${r.label}</span></div>`;
      }).join("");
      const pct = Math.round((hits / cur.rubric.length) * 100);
      const list = document.getElementById("wr-rubric-list");
      const badge = document.getElementById("wr-score-badge");
      if (list) list.innerHTML = html;
      if (badge) badge.textContent = `${pct}% (${hits}/${cur.rubric.length})`;
      if (pct >= 80 && !localStorage.getItem("fr_wr_xp_" + cur.id) && window.App) {
        localStorage.setItem("fr_wr_xp_" + cur.id, "1");
        App.addXP(25);
        App.toast("✍️ صياغة GRC احترافية! (+25 XP)");
      }
    },

    insertStarter(si) {
      const cur = WRITING_TASKS.find(w => w.id === this.writingId);
      const area = document.getElementById("grc-write-area");
      if (!cur || !area) return;
      area.value = (area.value ? area.value + "\n\n" : "") + cur.starters[si];
      area.dispatchEvent(new Event("input"));
      area.focus();
    },
    copyDraft() {
      const v = document.getElementById("grc-write-area")?.value || "";
      navigator.clipboard?.writeText(v);
      if (window.App) App.toast("📋 تم نسخ مسودتك");
    },
    copyModel() {
      const cur = WRITING_TASKS.find(w => w.id === this.writingId);
      if (cur) { navigator.clipboard?.writeText(cur.model); if (window.App) App.toast("📋 تم نسخ النموذج الاحترافي"); }
    },

    // --- 5. Embedded Video Masterclass Classroom ---
    renderVideoHub(stage) {
      const cur = VIDEO_CLASSES.find(v => v.id === this.activeVideoId) || VIDEO_CLASSES[0];
      const noteKey = "fr_vid_note_" + cur.id;
      const savedNote = localStorage.getItem(noteKey) || "";
      const embedSrc = cur.listId
        ? `https://www.youtube-nocookie.com/embed/videoseries?list=${cur.listId}`
        : "";

      stage.innerHTML = `
        <div class="vol-pills" style="margin-bottom:14px">
          ${VIDEO_CLASSES.map(v => `<button class="vol-pill ${v.id===cur.id?'active':''}" onclick="window.ProSuite.activeVideoId='${v.id}';window.StudyLibrary.renderStage()">🎬 ${v.cat}</button>`).join("")}
        </div>
        <div class="pdf-workspace">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <strong dir="auto">${cur.title}</strong>
              <a class="btn btn-primary btn-sm" href="${cur.directUrl}" target="_blank" rel="noopener" style="text-decoration:none">فتح في YouTube ↗</a>
            </div>
            <p style="font-size:12.5px;color:var(--muted);margin-top:0">${cur.desc}</p>
            ${embedSrc ? `
              <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;background:#0b1220;border:1px solid var(--border)">
                <iframe src="${embedSrc}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen></iframe>
              </div>
              <div style="font-size:11.5px;color:var(--muted);margin-top:8px">💡 إذا لم يظهر الفيديو بسبب عدم توفر اتصال أو قيود المتصفح، اضغط «فتح في YouTube ↗» بالأعلى.</div>
            ` : `
              <div class="ben-box" style="text-align:center;padding:34px 18px">
                <div style="font-size:32px;margin-bottom:8px">🎬</div>
                <p style="margin:0 0 12px;font-size:13.5px">${cur.desc}</p>
                <a class="btn btn-primary" href="${cur.directUrl}" target="_blank" rel="noopener" style="text-decoration:none">▶ تشغيل القائمة المختارة على YouTube ↗</a>
              </div>
            `}
          </div>
          <div class="card">
            <h3 style="margin-top:0;font-size:14.5px">📝 ملاحظاتك أثناء المشاهدة (حفظ تلقائي)</h3>
            <textarea id="vid-note-box" style="width:100%;min-height:360px;resize:vertical" placeholder="سجّل النقاط المهمة والأمثلة أثناء متابعة الشرح...">${savedNote}</textarea>
          </div>
        </div>
      `;
      const nb = document.getElementById("vid-note-box");
      if (nb) nb.oninput = () => localStorage.setItem(noteKey, nb.value);
    },

    // --- 6. Cloud Sync (Instant Code + GitHub Gist) & Hosting Panel in Settings ---
    injectSyncPanel() {
      const content = document.getElementById("content");
      if (!content || document.getElementById("cloud-sync-card")) return;
      const savedToken = localStorage.getItem("fr_gist_token") || "";
      const savedGistId = localStorage.getItem("fr_gist_id") || "";

      const card = document.createElement("div");
      card.id = "cloud-sync-card";
      card.className = "card no-i18n";
      card.dir = "rtl";
      card.style.marginTop = "14px";
      card.innerHTML = `
        <h3 style="margin-top:0">☁️ المزامنة السحابية والاستضافة (Mac ⇄ iPhone)</h3>
        <div class="grid-2" style="align-items:start">
          <div class="ben-box">
            <strong>⚡ 1. كود المزامنة الفوري (بدون حساب ولا سيرفر — 3 ثوانٍ)</strong>
            <p style="font-size:12.5px;color:var(--muted);margin:6px 0 10px">انسخ الكود من الماك والصقه في الجوال عبر الحافظة المشتركة (Universal Clipboard) أو الواتساب لنقل كامل تقدمك فوراً:</p>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:8px">
              <button class="btn btn-primary btn-sm" onclick="window.ProSuite.copySyncCode()">📋 نسخ كود التقدّم الآن</button>
              <button class="btn btn-sm" onclick="window.ProSuite.applySyncCode()">📥 استيراد كود التقدّم</button>
            </div>
            <textarea id="sync-code-box" dir="ltr" style="width:100%;height:68px;font-family:monospace;font-size:11px" placeholder="الصق كود المزامنة هنا ثم اضغط «استيراد»..."></textarea>
          </div>

          <div class="ben-box">
            <strong>🐙 2. مزامنة تلقائية عبر GitHub Gist خاص (مجاني 100%)</strong>
            <p style="font-size:12.5px;color:var(--muted);margin:6px 0 8px">أنشئ Token بصلاحية <code>gist</code> فقط في GitHub لتحفظ وتسحب تقدمك بضغطة زر بين الماك والآيفون وGitHub Pages:</p>
            <input type="password" id="gist-token-in" dir="ltr" value="${savedToken}" placeholder="ghp_xxxxxxxxxxxx (GitHub Token — gist scope)" style="width:100%;margin-bottom:6px" />
            <input type="text" id="gist-id-in" dir="ltr" value="${savedGistId}" placeholder="Gist ID (يُنشأ تلقائياً عند أول رفع)" style="width:100%;margin-bottom:8px" />
            <div style="display:flex;gap:7px;flex-wrap:wrap">
              <button class="btn btn-primary btn-sm" onclick="window.ProSuite.gistPush()">⬆️ رفع للسحابة</button>
              <button class="btn btn-sm" onclick="window.ProSuite.gistPull()">⬇️ سحب من السحابة</button>
            </div>
          </div>
        </div>

        <div class="callout" style="margin-top:12px;margin-bottom:0;font-size:12.5px">
          <strong>🌐 استضافة المنصة مجاناً على رابط أونلاين (GitHub Pages):</strong>
          أصبح داخل مجلدك سكربت جاهز باسم <code dir="ltr">deploy_github.sh</code> وسكربت فهرسة كتبك باسم <code dir="ltr">scan_books.sh</code> — متى ما بغيت ترفع المنصة على رابط أونلاين افتح التيرمنال وشغّل <code dir="ltr">./deploy_github.sh</code>.
        </div>
      `;
      content.appendChild(card);
    },

    copySyncCode() {
      try {
        const raw = JSON.stringify(App.state);
        const code = btoa(unescape(encodeURIComponent(raw)));
        const box = document.getElementById("sync-code-box");
        if (box) box.value = code;
        navigator.clipboard?.writeText(code);
        App.toast("✅ تم نسخ كود المزامنة الفوري!");
      } catch (e) { App.toast("تعذّر توليد الكود: " + e.message); }
    },

    applySyncCode() {
      const code = (document.getElementById("sync-code-box")?.value || "").trim();
      if (!code) return App.toast("الصق كود المزامنة أولاً");
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(code))));
        App.state = Object.assign(App.state, parsed);
        App.save();
        App.toast("✅ تمت المزامنة بنجاح! جاري تحديث الواجهة...");
        setTimeout(() => location.reload(), 500);
      } catch { App.toast("❌ كود المزامنة غير صالح"); }
    },

    async gistPush() {
      const token = (document.getElementById("gist-token-in")?.value || "").trim();
      let gistId = (document.getElementById("gist-id-in")?.value || "").trim();
      if (!token) return App.toast("أدخل GitHub Token أولاً");
      localStorage.setItem("fr_gist_token", token);
      try {
        const url = gistId ? `https://api.github.com/gists/${gistId}` : "https://api.github.com/gists";
        const res = await fetch(url, {
          method: gistId ? "PATCH" : "POST",
          headers: { Authorization: "token " + token, "Content-Type": "application/json" },
          body: JSON.stringify({
            description: "Sec+ & GRC Executive Academy Cloud Sync",
            public: false,
            files: { "academy_state.json": { content: JSON.stringify(App.state, null, 2) } }
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "API Error");
        localStorage.setItem("fr_gist_id", data.id);
        const idIn = document.getElementById("gist-id-in");
        if (idIn) idIn.value = data.id;
        App.toast("☁️ تم رفع تقدمك للسحابة بنجاح! Gist ID: " + data.id);
      } catch (e) { App.toast("❌ فشل الرفع: " + e.message); }
    },

    async gistPull() {
      const token = (document.getElementById("gist-token-in")?.value || "").trim();
      const gistId = (document.getElementById("gist-id-in")?.value || "").trim();
      if (!token || !gistId) return App.toast("أدخل الـ Token والـ Gist ID للسحب");
      localStorage.setItem("fr_gist_token", token);
      localStorage.setItem("fr_gist_id", gistId);
      try {
        const res = await fetch(`https://api.github.com/gists/${gistId}`, { headers: { Authorization: "token " + token } });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "API Error");
        const content = data.files?.["academy_state.json"]?.content;
        if (!content) throw new Error("لم يتم العثور على ملف academy_state.json");
        App.state = Object.assign(App.state, JSON.parse(content));
        App.save();
        App.toast("☁️ تم سحب تقدمك من السحابة! جاري التحديث...");
        setTimeout(() => location.reload(), 500);
      } catch (e) { App.toast("❌ فشل السحب: " + e.message); }
    }
  };

  window.ProSuite = ProSuite;

  // ===== HOOK INTO EXISTING MODULES CLEANLY =====

  // 1. Upgrade ExecBootcamp: Add Writing Lab Tab + PBQs 7, 8, 9
  if (window.ExecBootcamp) {
    const origRender = ExecBootcamp.render.bind(ExecBootcamp);
    ExecBootcamp.render = function () {
      origRender();
      const tabsEl = document.querySelector("#content .tabs");
      if (tabsEl && !tabsEl.querySelector('[data-pro-tab="writing"]')) {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${this.tab === "writing" ? "active" : ""}`;
        btn.dataset.proTab = "writing";
        btn.textContent = "✍️ مختبر الكتابة المهنية (GRC)";
        btn.onclick = () => { this.tab = "writing"; this.render(); };
        tabsEl.appendChild(btn);
      }
      const badge = document.querySelector("#content .page-head .badge-green");
      if (badge) badge.textContent = "القيمة الإجمالية للمنصة: 25,000+ ر.س";
    };

    const origStage = ExecBootcamp.renderStage.bind(ExecBootcamp);
    ExecBootcamp.renderStage = function () {
      const stage = document.getElementById("bc-stage");
      if (!stage) return;
      if (this.tab === "writing") { ProSuite.renderWritingLab(stage); return; }
      if (this.tab === "pbq_pro") {
        const pBtns = [
          ["pbq7", "🕸️ PBQ 7: سحب وإفلات الشبكة"],
          ["pbq8", "🧱 PBQ 8: أولوية جدار الحماية"],
          ["pbq9", "🔎 PBQ 9: تحليل 3 سجلات متزامنة"],
          ["acl", "🔥 PBQ 4: قواعد البورتات"],
          ["riskmath", "🧮 PBQ 5: حساب SLE/ALE"],
          ["cloud", "☁️ PBQ 6: المسؤولية السحابية"]
        ];
        if (!["pbq7","pbq8","pbq9","acl","riskmath","cloud"].includes(this.activePbq)) this.activePbq = "pbq7";
        if (["pbq7","pbq8","pbq9"].includes(this.activePbq)) {
          stage.innerHTML = `<div class="vol-pills" style="margin-bottom:14px">${pBtns.map(([k, lbl]) => `<button class="vol-pill ${this.activePbq===k?'active':''}" onclick="window.ExecBootcamp.activePbq='${k}';window.ExecBootcamp.renderStage()">${lbl}</button>`).join("")}</div><div id="pro-pbq-box"></div>`;
          const box = document.getElementById("pro-pbq-box");
          if (this.activePbq === "pbq7") ProSuite.renderPBQ7(box);
          else if (this.activePbq === "pbq8") ProSuite.renderPBQ8(box);
          else ProSuite.renderPBQ9(box);
          return;
        }
        origStage();
        const pills = stage.querySelector(".vol-pills");
        if (pills) {
          pills.innerHTML = pBtns.map(([k, lbl]) => `<button class="vol-pill ${this.activePbq===k?'active':''}" onclick="window.ExecBootcamp.activePbq='${k}';window.ExecBootcamp.renderStage()">${lbl}</button>`).join("");
        }
        return;
      }
      origStage();
    };
    ExecBootcamp.activePbq = "pbq7";
  }

  // 2. Upgrade StudyLibrary: Add Video Hub Tab + Local books/ Auto-Shelf + Updated Valuation (25,000+ SAR)
  if (window.StudyLibrary) {
    const origCalc = StudyLibrary.calcBookStats.bind(StudyLibrary);
    StudyLibrary.calcBookStats = function () {
      const s = origCalc();
      const extraItems = [
        { label: "مختبرات PBQ التفاعلية (سحب وإفلات + محاكي جدار حماية + تحليل 3 سجلات)", sar: 2500 },
        { label: "مختبر الكتابة المهنية للـ GRC (6 سيناريوهات + مصحّح حي + نماذج Big 4)", sar: 2000 },
        { label: "قاعة الشروحات المرئية المدمجة + نظام المزامنة السحابية والاستضافة", sar: 1500 }
      ];
      s.breakdown = s.breakdown.concat(extraItems);
      s.grandTotalSar = s.breakdown.reduce((sum, x) => sum + x.sar, 0);
      return s;
    };

    const origLibRender = StudyLibrary.render.bind(StudyLibrary);
    StudyLibrary.render = function () {
      origLibRender();
      const tabsEl = document.querySelector("#content .tabs");
      if (tabsEl && !tabsEl.querySelector('[data-pro-tab="videos"]')) {
        const btn = document.createElement("button");
        btn.className = `tab-btn ${this.tab === "videos" ? "active" : ""}`;
        btn.dataset.proTab = "videos";
        btn.textContent = "🎬 قاعة الشروحات المرئية";
        btn.onclick = () => { this.tab = "videos"; this.render(); };
        tabsEl.appendChild(btn);
      }
    };

    const origLibStage = StudyLibrary.renderStage.bind(StudyLibrary);
    StudyLibrary.renderStage = function () {
      const stage = document.getElementById("lib-stage");
      if (!stage) return;
      if (this.tab === "videos") { ProSuite.renderVideoHub(stage); return; }
      origLibStage();
      if (this.tab === "reader") {
        const localBooks = window.LOCAL_BOOKS || [];
        const shelf = document.createElement("div");
        shelf.className = "card";
        shelf.style.marginBottom = "12px";
        shelf.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <strong>📚 الكتب المفهرسة تلقائياً في مجلد <code dir="ltr">books/</code> (${localBooks.length})</strong>
            <span style="font-size:11.5px;color:var(--muted)">أضف أي PDF داخل مجلد books ثم شغّل <code dir="ltr">./scan_books.sh</code></span>
          </div>
          ${localBooks.length ? `
            <div style="display:flex;gap:7px;flex-wrap:wrap">
              ${localBooks.map(lb => `<button class="btn btn-sm" onclick="window.StudyLibrary.pdfUrl='${lb.path}';window.StudyLibrary.pdfName='${lb.name}';window.StudyLibrary.renderStage()">📕 ${lb.name} (${lb.size})</button>`).join("")}
            </div>
          ` : `<p style="margin:0;font-size:12.5px;color:var(--muted)">لا توجد ملفات PDF داخل مجلد <code dir="ltr">books/</code> حالياً — حمّل وثائق NCA وPDPL أو كتبك وضعها في المجلد وستظهر هنا فوراً.</p>`}
        `;
        stage.insertBefore(shelf, stage.firstChild);
      }
    };
  }

  // 3. Upgrade App Settings with Cloud Sync Panel + Exam Simulator for 500+ Questions
  if (window.App) {
    const origSettings = App.renderSettings?.bind(App);
    if (origSettings) {
      App.renderSettings = function () {
        origSettings();
        ProSuite.injectSyncPanel();
      };
    }
    const origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      origNav(view);
      if (view === "settings") ProSuite.injectSyncPanel();
    };
  }
})();

(function () {
  if (!window.ProSuite) return;

  const FIXED_VIDEOS = [
    {
      id: "vid1", cat: "Security+ SY0-701",
      title: "Professor Messer — CompTIA Security+ (SY0-701)",
      directUrl: "https://www.youtube.com/results?search_query=Professor+Messer+CompTIA+Security%2B+SY0-701",
      altUrl: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/",
      altLabel: "صفحة الكورس الرسمية ↗",
      desc: "السلسلة المجانية الأشهر عالمياً لشرح أهداف SY0-701 بالترتيب من 1.1 حتى 5.6."
    },
    {
      id: "vid2", cat: "GRC عملي",
      title: "Simply Cyber — GRC Analyst Master Class",
      directUrl: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class",
      desc: "شرح تطبيقي ليوميات محلل الـ GRC، سجل المخاطر، تقييم الفجوات، وبناء البورتفوليو."
    },
    {
      id: "vid3", cat: "السعودية NCA & PDPL",
      title: "شروحات ضوابط الهيئة الوطنية (NCA ECC) ونظام PDPL",
      directUrl: "https://www.youtube.com/results?search_query=NCA+ECC+PDPL+%D8%B4%D8%B1%D8%AD",
      desc: "محاضرات وشروحات عملية حول الضوابط الأساسية السعودية ونظام حماية البيانات الشخصية."
    },
    {
      id: "vid4", cat: "ISO 27001",
      title: "ISO/IEC 27001:2022 Clauses 4–10 & Annex A (93 Controls)",
      directUrl: "https://www.youtube.com/results?search_query=ISO+27001+2022+full+course+explained",
      desc: "شرح تفصيلي لبناء نظام إدارة أمن المعلومات ISMS وإعداد وثيقة SoA."
    },
    {
      id: "vid5", cat: "SAP GRC",
      title: "SAP GRC Access Control (ARA, EAM Firefighter, ARM, BRM)",
      directUrl: "https://www.youtube.com/results?search_query=SAP+GRC+Access+Control+ARA+EAM+tutorial",
      desc: "شرح عملي لوحدات SAP GRC وكشف ومعالجة تعارضات فصل المهام SoD."
    }
  ];

  function toYtEmbed(url) {
    if (!url) return "";
    const u = url.trim();
    const listM = u.match(/[?&]list=([a-zA-Z0-9_-]+)/);
    if (listM) return "https://www.youtube-nocookie.com/embed/videoseries?list=" + listM[1];
    const vidM = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (vidM) return "https://www.youtube-nocookie.com/embed/" + vidM[1];
    return "";
  }

  ProSuite.saveCustomVideo = function (vidId) {
    const val = (document.getElementById("yt-custom-in")?.value || "").trim();
    if (!toYtEmbed(val)) {
      if (window.App) App.toast("❌ الصق رابط فيديو أو قائمة تشغيل YouTube صحيح");
      return;
    }
    localStorage.setItem("fr_yt_url_" + vidId, val);
    if (window.App) App.toast("✅ تم تثبيت وتشغيل الرابط داخل القاعة!");
    if (window.StudyLibrary) StudyLibrary.renderStage();
  };

  ProSuite.clearCustomVideo = function (vidId) {
    localStorage.removeItem("fr_yt_url_" + vidId);
    if (window.StudyLibrary) StudyLibrary.renderStage();
  };

  ProSuite.renderVideoHub = function (stage) {
    const cur = FIXED_VIDEOS.find(v => v.id === this.activeVideoId) || FIXED_VIDEOS[0];
    const noteKey = "fr_vid_note_" + cur.id;
    const savedNote = localStorage.getItem(noteKey) || "";
    const savedUrl = localStorage.getItem("fr_yt_url_" + cur.id) || "";
    const embedSrc = toYtEmbed(savedUrl);

    stage.innerHTML = `
      <div class="vol-pills" style="margin-bottom:14px">
        ${FIXED_VIDEOS.map(v => `<button class="vol-pill ${v.id===cur.id?'active':''}" onclick="window.ProSuite.activeVideoId='${v.id}';window.StudyLibrary.renderStage()">🎬 ${v.cat}</button>`).join("")}
      </div>
      <div class="pdf-workspace">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <strong dir="auto">${cur.title}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${cur.altUrl ? `<a class="btn btn-sm" href="${cur.altUrl}" target="_blank" rel="noopener" style="text-decoration:none">${cur.altLabel}</a>` : ""}
              <a class="btn btn-primary btn-sm" href="${cur.directUrl}" target="_blank" rel="noopener" style="text-decoration:none">فتح في YouTube ↗</a>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin-top:0">${cur.desc}</p>

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
            <input type="text" id="yt-custom-in" dir="ltr" value="${savedUrl}" placeholder="الصق رابط أي فيديو أو Playlist من YouTube لتشغيله هنا مباشرة..." style="flex:1;min-width:200px" />
            <button class="btn btn-primary btn-sm" onclick="window.ProSuite.saveCustomVideo('${cur.id}')">▶ تشغيل هنا</button>
            ${savedUrl ? `<button class="btn btn-sm" onclick="window.ProSuite.clearCustomVideo('${cur.id}')">مسح</button>` : ""}
          </div>

          ${embedSrc ? `
            <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;background:#0b1220;border:1px solid var(--border)">
              <iframe src="${embedSrc}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen></iframe>
            </div>
          ` : `
            <div class="ben-box" style="text-align:center;padding:30px 18px">
              <div style="font-size:32px;margin-bottom:8px">🎬</div>
              <p style="margin:0 0 12px;font-size:13px">افتح القناة أو البحث في YouTube بالأعلى، وأي فيديو أو قائمة تعجبك انسخ رابطها والصقه في الخانة لتشاهدها هنا بجانب ملاحظاتك.</p>
              <a class="btn btn-primary btn-sm" href="${cur.directUrl}" target="_blank" rel="noopener" style="text-decoration:none">🔍 عرض شروحات ${cur.cat} على YouTube ↗</a>
            </div>
          `}
        </div>
        <div class="card">
          <h3 style="margin-top:0;font-size:14.5px">📝 ملاحظاتك أثناء المشاهدة (حفظ تلقائي)</h3>
          <textarea id="vid-note-box" style="width:100%;min-height:360px;resize:vertical" placeholder="سجّل النقاط المهمة والأمثلة أثناء متابعة الشرح...">${savedNote}</textarea>
        </div>
      </div>
    `;
    const nb = document.getElementById("vid-note-box");
    if (nb) nb.oninput = () => localStorage.setItem(noteKey, nb.value);
  };
})();

(function () {
  if (!window.ProSuite) return;

  function toYtEmbedFixed(url) {
    if (!url) return "";
    const u = url.trim();
    const listM = u.match(/[?&]list=([a-zA-Z0-9_-]+)/);
    const vidM = u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (vidM && listM) return `https://www.youtube.com/embed/${vidM[1]}?list=${listM[1]}&rel=0`;
    if (vidM) return `https://www.youtube.com/embed/${vidM[1]}?rel=0`;
    if (listM) return `https://www.youtube.com/embed/videoseries?list=${listM[1]}`;
    return "";
  }

  const origRenderVid = ProSuite.renderVideoHub.bind(ProSuite);
  ProSuite.renderVideoHub = function (stage) {
    origRenderVid(stage);
    const iframe = stage.querySelector("iframe");
    const savedUrl = (document.getElementById("yt-custom-in")?.value || "").trim();
    const isFileProto = window.location.protocol === "file:";

    if (iframe && savedUrl) {
      const fixed = toYtEmbedFixed(savedUrl);
      if (fixed) {
        iframe.src = fixed;
        iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        iframe.setAttribute("title", "YouTube video player");
      }
      if (isFileProto) {
        const warn = document.createElement("div");
        warn.className = "trap-box";
        warn.style.marginTop = "10px";
        warn.innerHTML = '<strong>⚠️ سبب خطأ YouTube 153:</strong> أنت فاتح المنصة عبر <code>file:///</code> — شغّل ملف <code>Start-Academy.command</code> (أو افتح <code>http://localhost:8080</code>) وسيشتغل الفيديو مدمجاً هنا مباشرة بدون أي خطأ.';
        iframe.parentElement.insertAdjacentElement("afterend", warn);
      }
    }
  };
})();
