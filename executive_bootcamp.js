(function () {
  // ===== 1. Three Real-World Saudi Company Audit Case Studies (15 Evidence Reviews) =====
  const CASE_STUDIES = [
    {
      id: "cs_fintech",
      company: "شركة «الرياض باي» للتقنية المالية (Riyadh Pay FinTech)",
      frameworks: "SAMA CSF • SDAIA PDPL",
      badge: "القطاع المالي والتقنية المالية",
      brief: "شركة FinTech ناشئة بالرياض تستعد لتدقيق البنك المركزي السعودي (SAMA) والامتثال لنظام PDPL. أنت المدقق الرئيسي المطلوب منك فحص 5 أدلة قدّمتها الإدارات وتحديد الحالة الصحيحة لكل ضابط.",
      evidences: [
        {
          id: "f1", ctrl: "SAMA 3.1.2 — الحوكمة والاستقلالية",
          artifact: "الهيكل التنظيمي المرفق يُظهر أن «رئيس أمن المعلومات» يرفع تقاريره مباشرة إلى «مدير البنية التحتية وتقنية المعلومات (IT Head)» ولا يحضر لجنة المخاطر.",
          ans: "gap",
          why: "فجوة امتثال (Not Implemented): يشترط إطار ساما (وNCA) استقلالية وظيفة الأمن السيبراني لمنع تعارض المصالح وارتباطها بالإدارة العليا/لجنة المخاطر.",
          finding: "Condition: CISO reports to IT Head | Criteria: SAMA CSF Independence Requirement | Cause: Rapid startup org design | Recommendation: Re-align reporting directly to CEO/Risk Committee."
        },
        {
          id: "f2", ctrl: "PDPL — سجل أنشطة المعالجة (RoPA)",
          artifact: "قدّم فريق القانونية ملف Excel محدثاً بتاريخ الشهر الماضي يوثق عمليات جمع بيانات العملاء، المسوغ النظامي، مدة الحفظ، والجهات المشاركة معها.",
          ans: "ok",
          why: "مطبّق كلياً (Implemented): يوجد دليل حديث ومكتمل يغطي العناصر النظامية لسجل RoPA وفق نظام PDPL.",
          finding: "Control operating effectively. Maintain semi-annual review cadence."
        },
        {
          id: "f3", ctrl: "SAMA 3.3.2 — المصادقة متعددة العوامل (MFA)",
          artifact: "لقطات شاشة من Microsoft Entra ID تثبت تفعيل MFA لجميع المدراء، لكن 40 موظف خدمة عملاء يدخلون بوابة العملاء بكلمة مرور فقط بدون MFA.",
          ans: "partial",
          why: "مطبّق جزئياً (Partially Implemented): تغطية المدراء وحدها غير كافية لبيئة مالية تتعامل مع بيانات عملاء حساسة؛ يجب تعميم MFA على جميع المستخدمين.",
          finding: "Condition: MFA missing for 40 support staff | Criteria: SAMA CSF IAM Mandate | Cause: Legacy portal rollout | Recommendation: Enforce MFA via Conditional Access within 30 days."
        },
        {
          id: "f4", ctrl: "PDPL — الإبلاغ عن تسرب البيانات (72 ساعة)",
          artifact: "سياسة الاستجابة للحوادث مكتوبة منذ عام 2022 وتذكر: «يتم إبلاغ الإدارة خلال أسبوعين من الحادث»، ولا تذكر سدايا أو مهلة 72 ساعة.",
          ans: "gap",
          why: "فجوة حرجة (Not Implemented): نظام PDPL يُلزم بإبلاغ سدايا خلال 72 ساعة من العلم بالتسرب؛ مهلة أسبوعين تعرّض الشركة لغرامات تصل إلى 5 ملايين ريال.",
          finding: "Condition: IR policy lacks 72h SDAIA breach SLA | Criteria: Saudi PDPL Breach Regulation | Cause: Outdated policy | Recommendation: Update IR Playbook immediately and run breach tabletop."
        },
        {
          id: "f5", ctrl: "SAMA — تقييم نضج النسخ الاحتياطي والتعافي",
          artifact: "النسخ الاحتياطي يعمل يومياً تلقائياً ومشفّراً (AES-256) على موقع بديل داخل المملكة، مع تقرير تجربة استعادة ناجحة (DR Test) قبل 3 أشهر.",
          ans: "ok",
          why: "مطبّق كلياً (Maturity Level 3+): وجود نسخ مشفّر داخل المملكة + دليل اختبار استعادة فعلي يثبت فعالية التصميم والتشغيل.",
          finding: "Control operating effectively at SAMA Maturity Level 3+."
        }
      ]
    },
    {
      id: "cs_energy",
      company: "شركة «الشرق للطاقة والمرافق» (Al-Sharq Energy Corp)",
      frameworks: "NCA ECC-2:2024 • NCA OTCC",
      badge: "الطاقة والبنية التحتية الحرجة",
      brief: "شركة طاقة تشغّل محطات تحكم صناعي (SCADA/OT) ونظام SAP ERP. المطلوب فحص 5 أدلة ميدانية وتحديد مدى الامتثال لضوابط NCA ECC وOTCC.",
      evidences: [
        {
          id: "e1", ctrl: "NCA OTCC — عزل شبكة OT عن شبكة المكاتب IT",
          artifact: "مخطط الشبكة يوضّح وجود جدار حماية صناعي (Industrial DMZ) يفصل شبكة SCADA عن شبكة الموظفين، مع تعطيل الوصول المباشر للإنترنت من المحطات.",
          ans: "ok",
          why: "مطبّق كلياً (Implemented): العزل الصارم عبر Industrial DMZ ومنع الإنترنت المباشر يحقق جوهر ضوابط NCA OTCC وECC Domain 5.",
          finding: "IT/OT segmentation meets NCA OTCC baseline."
        },
        {
          id: "e2", ctrl: "NCA ECC 2-11 — سجلات الأحداث والمراقبة (SIEM)",
          artifact: "الشركة تملك نظام SIEM فعّال ومربوط بجميع خوادم Active Directory والجدران النارية، لكن مدة الاحتفاظ بالسجلات (Retention) مضبوطة على 60 يوماً فقط.",
          ans: "partial",
          why: "مطبّق جزئياً (Partially Implemented): وجود SIEM ممتاز، لكن ضوابط NCA ECC تشترط الاحتفاظ بسجلات الأحداث لمدة لا تقل عن 12 شهراً (سنة كاملة).",
          finding: "Condition: SIEM retention is 60 days | Criteria: NCA ECC 12-month log retention | Cause: Storage cost cap | Recommendation: Add cold archive storage to reach ≥12 months."
        },
        {
          id: "e3", ctrl: "NCA ECC 2-2 — مراجعة صلاحيات المدراء (PAM)",
          artifact: "تقرير Active Directory يظهر وجود 18 حساب Domain Admin بينها 3 حسابات لموظفين استقالوا قبل 6 أشهر، ولا يوجد سجل مراجعة صلاحيات ربعي.",
          ans: "gap",
          why: "فجوة حرجة (Not Implemented): بقاء حسابات مستقيلين بصلاحية Domain Admin وغياب المراجعة الدورية من أخطر ملاحظات التدقيق السيبراني.",
          finding: "Condition: 3 orphaned Domain Admin accounts | Criteria: NCA ECC IAM & HR Offboarding | Cause: Manual HR-IT handoff | Recommendation: Revoke immediately, integrate HR offboarding, deploy PAM."
        },
        {
          id: "e4", ctrl: "NCA ECC 4-1 — مخاطر الطرف الثالث والموردين",
          artifact: "مورد صيانة محطات الكهرباء يدخل عن بُعد عبر TeamViewer مثبت بشكل دائم بدون تذكرة موافقة وبدون تسجيل جلسات أو NDA موقع.",
          ans: "gap",
          why: "فجوة حرجة (Not Implemented): الوصول الخارجي الدائم لشبكة حرجة بدون PAM/تسجيل جلسات/عقد أمني يمثل ثغرة اختراق سلسلة توريد مباشرة.",
          finding: "Condition: Unmonitored persistent vendor TeamViewer | Criteria: NCA ECC Third-Party & OT Remote Access | Cause: Lack of vendor governance | Recommendation: Replace with JIT PAM Jump Host + signed NDA/SLA."
        },
        {
          id: "e5", ctrl: "NCA ECC 1-10 — التوعية الأمنية والتصيد المحاكي",
          artifact: "سجل التدريب يُظهر إتمام 94% من الموظفين لدورة التوعية السنوية + تنفيذ حملتي تصيد محاكي (Phishing Simulations) خلال العام مع تقارير قياس التحسن.",
          ans: "ok",
          why: "مطبّق كلياً (Implemented): أدلة قياس كمية حديثة تثبت التوعية المستمرة والاختبار العملي للموظفين.",
          finding: "Awareness program operating effectively with strong metrics."
        }
      ]
    },
    {
      id: "cs_cloud",
      company: "منصة «نجد السحابية» (Najd Cloud SaaS)",
      frameworks: "NCA CCC • ISO/IEC 27001:2022",
      badge: "الحوسبة السحابية وISO 27001",
      brief: "شركة تقنية تقدم خدمة SaaS لجهات حكومية وخاصة في الرياض وتستعد لتجديد شهادة ISO 27001:2022 والامتثال لـ NCA CCC. افحص الأدلة الخمسة التالية:",
      evidences: [
        {
          id: "c1", ctrl: "NCA CCC — توطين البيانات السحابية (Data Residency)",
          artifact: "قاعدة البيانات الإنتاجية مستضافة في الرياض، لكن النسخ الاحتياطية الأسبوعية (Backups) تُنسخ تلقائياً إلى منطقة سحابية في أوروبا (Frankfurt) لتقليل التكلفة.",
          ans: "gap",
          why: "فجوة حرجة (Not Implemented): ضوابط NCA CCC وتوطين البيانات تنطبق على البيانات الإنتاجية والنسخ الاحتياطية معاً؛ نسخ بيانات حكومية لأوروبا مخالفة صريحة.",
          finding: "Condition: Backups replicated outside KSA | Criteria: NCA CCC Data Residency | Cause: Cost optimization setting | Recommendation: Restrict replication strictly to KSA regions."
        },
        {
          id: "c2", ctrl: "ISO 27001 — بيان القابلية للتطبيق (SoA)",
          artifact: "الشركة استبعدت 12 ضابطاً من الملحق A (ضوابط المكاتب المادية) وكتبت مبرراً موثقاً بأنها تعمل بنظام Remote-First بالكامل بدون مكاتب مع اعتماد الإدارة.",
          ans: "ok",
          why: "مطبّق كلياً (Implemented): يسمح ISO 27001 باستبعاد ضوابط غير منطبقة بشرط توثيق المبرر في وثيقة SoA واعتماده رسمياً بدون المساس بقدرة المؤسسة على حماية البيانات.",
          finding: "SoA exclusions are properly justified and approved."
        },
        {
          id: "c3", ctrl: "ISO 27001 A.8.24 — إدارة مفاتيح التشفير السحابية",
          artifact: "تشفير البيانات مفعّل بـ AES-256، لكن مفاتيح KMS لم تُدوّر منذ 3 سنوات ولا توجد سياسة موثقة لإدارة دورة حياة المفاتيح (Key Rotation).",
          ans: "partial",
          why: "مطبّق جزئياً (Partially Implemented): التشفير موجود تقنياً لكن غياب سياسة التدوير وحوكمة المفاتيح يمثل نقصاً في فعالية الضابط.",
          finding: "Condition: No KMS key rotation policy | Criteria: ISO 27001 A.8.24 & NCA CCC | Cause: Missing key lifecycle SOP | Recommendation: Enable annual automatic key rotation and document policy."
        },
        {
          id: "c4", ctrl: "NCA CCC — حماية حاويات التخزين (S3 / Blob)",
          artifact: "تقرير CSPM (AWS Security Hub) يُظهر تفعيل Block Public Access على مستوى الحساب بالكامل مع تنبيه آلي فوري عند أي محاولة تغيير.",
          ans: "ok",
          why: "مطبّق كلياً (Implemented): وجود ضابط وقائي على مستوى الحساب + مراقبة CSPM مستمرة هو المعيار الذهبي لمنع تسرب السحابة.",
          finding: "Cloud storage posture controls verified effective."
        },
        {
          id: "c5", ctrl: "ISO 27001 Clause 9.2 — التدقيق الداخلي ومراجعة الإدارة",
          artifact: "الشركة لم تُجرِ تدقيقاً داخلياً ولا اجتماع مراجعة إدارة (Management Review) هذا العام لأن «فريق الأمن مشغول بإطلاق ميزات جديدة».",
          ans: "gap",
          why: "عدم مطابقة جوهري (Major Non-Conformity): البند 9.2 و9.3 في ISO 27001 إلزاميان ويوقفان منح أو تجديد الشهادة حتى يُنفّذا ويُوثّقا.",
          finding: "Condition: Missing Internal Audit & Management Review | Criteria: ISO 27001 Clauses 9.2 & 9.3 | Cause: Resource prioritization | Recommendation: Execute internal audit and board review prior to Stage 2."
        }
      ]
    }
  ];

  // ===== 2. Enterprise GRC Toolkit Templates (UTF-8 Excel CSV) =====
  const TOOLKIT_TEMPLATES = [
    {
      id: "tpl_nca",
      name: "مصفوفة تقييم فجوات NCA ECC-2:2024 الكاملة",
      badge: "Excel CSV جاهز",
      desc: "قالب جاهز مقسّم على المحاور الـ 5 (الحوكمة، التعزيز، الصمود، الطرف الثالث والسحابة، ICS) مع أعمدة الحالة، الأدلة، خطة المعالجة، والمسؤول.",
      file: "NCA_ECC_2024_Full_Gap_Assessment.csv",
      rows: [
        ["Control ID", "Domain", "Subdomain", "Control Requirement", "Compliance Status", "Evidence Reference", "Gap Description", "Remediation Action", "Owner", "Target Date"],
        ["1-1-1", "1. Governance", "Strategy", "Approved Cybersecurity Strategy aligned with entity goals", "Implemented", "DOC-CS-STR-2026.pdf", "None", "Annual review", "CISO", "2026-12-31"],
        ["1-2-1", "1. Governance", "Management", "Independent Cybersecurity Function reporting to Head of Entity", "Partially Implemented", "ORG-CHART-2026.pdf", "Dual reporting line to IT", "Update org charter", "CEO Office", "2026-09-30"],
        ["1-5-1", "1. Governance", "Risk Mgmt", "Approved Cybersecurity Risk Management Methodology & Register", "Implemented", "GRC-RISK-REG.xlsx", "None", "Quarterly update", "GRC Lead", "2026-12-31"],
        ["1-9-1", "1. Governance", "HR Security", "Background checks, NDA & offboarding revocation", "Partially Implemented", "HR-SOP-04.pdf", "Contractor revocation manual", "Automate IAM offboarding", "HR & IAM", "2026-10-15"],
        ["2-1-1", "2. Defense", "Asset Mgmt", "Accurate, classified IT/Information Asset Inventory (CMDB)", "Not Implemented", "Pending", "Shadow assets uninventoried", "Deploy discovery & CMDB", "IT Ops", "2026-11-01"],
        ["2-2-1", "2. Defense", "IAM & PAM", "MFA for remote/privileged access & quarterly access reviews", "Partially Implemented", "ENTRA-MFA-LOG.png", "Legacy app lacks MFA", "Place behind SSO/Zero Trust", "IAM Lead", "2026-10-30"],
        ["2-7-1", "2. Defense", "Cryptography", "Approved cryptographic standard (AES-256 / TLS 1.3) & key mgmt", "Implemented", "STD-CRYPTO-02.pdf", "None", "Verify KMS rotation", "Sec Arch", "2026-12-31"],
        ["2-8-1", "2. Defense", "Backup", "Encrypted, tested & immutable backups meeting RTO/RPO", "Implemented", "DR-TEST-Q2.pdf", "None", "Next drill Q4", "Infra Lead", "2026-12-15"],
        ["2-9-1", "2. Defense", "Vuln Mgmt", "Periodic credentialed vulnerability scanning & SLA patching", "Partially Implemented", "QUALYS-RPT.pdf", "Critical patch SLA exceeded", "Enforce 14-day SLA", "SecOps", "2026-09-30"],
        ["2-11-1", "2. Defense", "SIEM & Logs", "Centralized SIEM logging retained for minimum 12 months", "Not Implemented", "SIEM-CFG.png", "Retention set to 90 days", "Expand cold storage to 12m", "SOC Manager", "2026-10-20"],
        ["3-1-1", "3. Resilience", "BCP & IR", "Cybersecurity integrated into BCP/DRP with annual tabletop drills", "Partially Implemented", "IR-PLAN-V2.pdf", "No ransomware tabletop yet", "Run Q3 executive drill", "GRC & SOC", "2026-10-10"],
        ["4-1-1", "4. Third-Party", "Vendors", "Pre-contract vendor risk assessment & security clauses", "Not Implemented", "Pending", "No formal TPRM tiering", "Launch SIG Lite & DPA pack", "Procurement & GRC", "2026-11-15"],
        ["4-2-1", "4. Cloud", "Cloud Security", "Compliance with NCA CCC & KSA data residency verification", "Implemented", "AWS-KSA-LOCK.pdf", "None", "Semi-annual CSPM review", "Cloud Lead", "2026-12-31"],
        ["5-1-1", "5. ICS", "OT Security", "Network segmentation & monitoring for ICS/SCADA assets", "Not Applicable", "N/A-JUSTIF.pdf", "No ICS/OT environment", "Re-verify annually", "CISO", "2026-12-31"]
      ]
    },
    {
      id: "tpl_soa",
      name: "وثيقة بيان القابلية للتطبيق ISO/IEC 27001:2022 (SoA)",
      badge: "ISO 27001:2022",
      desc: "الوثيقة الإلزامية الأولى التي يطلبها مدقق ISO 27001 موزعة على المحاور الـ 4 (Organizational, People, Physical, Technological) مع مبررات التضمين والاستبعاد.",
      file: "ISO_27001_2022_Statement_of_Applicability_SoA.csv",
      rows: [
        ["Annex A ID", "Theme", "Control Title", "Applicable (Yes/No)", "Justification (Risk / Legal / Contractual / Business)", "Implementation Status", "Policy / Evidence Ref"],
        ["A.5.1", "Organizational", "Policies for information security", "Yes", "Mandatory baseline & NCA ECC 1-3", "Implemented", "POL-ISMS-001"],
        ["A.5.7", "Organizational", "Threat intelligence", "Yes", "Risk treatment for targeted threats", "Partially Implemented", "TI-FEED-01"],
        ["A.5.19", "Organizational", "Information security in supplier relationships", "Yes", "Regulatory & Third-party risk", "In Progress", "TPRM-PROC-02"],
        ["A.5.23", "Organizational", "Information security for use of cloud services", "Yes", "NCA CCC & Cloud hosting scope", "Implemented", "CLD-STD-01"],
        ["A.5.30", "Organizational", "ICT readiness for business continuity", "Yes", "Business resilience & RTO/RPO targets", "Implemented", "BCP-DRP-2026"],
        ["A.6.1", "People", "Screening (Background verification)", "Yes", "Insider threat reduction & NCA HR control", "Implemented", "HR-SCR-01"],
        ["A.6.3", "People", "Information security awareness, education and training", "Yes", "Human risk reduction", "Implemented", "LMS-RPT-2026"],
        ["A.7.1", "Physical", "Physical security perimeters", "Yes", "Protect HQ office & server rooms", "Implemented", "PHY-AUD-01"],
        ["A.7.14", "Physical", "Secure disposal or re-use of equipment", "Yes", "Prevent data leakage from retired assets", "Implemented", "DISP-CERT-LOG"],
        ["A.8.5", "Technological", "Secure authentication (MFA)", "Yes", "Prevent credential compromise", "Implemented", "IAM-MFA-POL"],
        ["A.8.8", "Technological", "Management of technical vulnerabilities", "Yes", "Reduce exploit exposure", "Partially Implemented", "VULN-SLA-01"],
        ["A.8.12", "Technological", "Data leakage prevention (DLP)", "Yes", "PDPL compliance & IP protection", "In Progress", "DLP-RULES-01"],
        ["A.8.15", "Technological", "Logging & Monitoring", "Yes", "Forensics & NCA 12-month retention", "Implemented", "SIEM-STD-01"],
        ["A.8.24", "Technological", "Use of cryptography", "Yes", "Protect data at rest & in transit", "Implemented", "CRYPTO-STD-01"]
      ]
    },
    {
      id: "tpl_dpia",
      name: "حزمة نظام PDPL السعودي (تقييم الأثر DPIA + سجل RoPA)",
      badge: "سدايا SDAIA",
      desc: "قالب تنفيذي جاهز لتوثيق أنشطة المعالجة وتقييم المخاطر على الخصوصية قبل إطلاق أي مشروع أو نظام ذكاء اصطناعي جديد.",
      file: "Saudi_PDPL_DPIA_and_RoPA_Template.csv",
      rows: [
        ["Process ID", "Activity Name", "Data Categories (PII / Sensitive)", "Lawful Basis (PDPL)", "Purpose Limitation", "Retention Period", "Cross-Border Transfer?", "DPIA Required?", "Technical Safeguards", "DPO Sign-Off"],
        ["PR-01", "Employee Onboarding & Payroll", "National ID, IBAN, Mobile, Health Ins.", "Contract & Legal Obligation", "HR & GOSI compliance", "5 Years Post-Exit", "No (KSA Only)", "Yes (Health Data)", "AES-256, RBAC, Audit Logs", "Approved"],
        ["PR-02", "Customer Mobile App Registration", "Name, Mobile, Email, Location", "Explicit Consent & Contract", "Service delivery", "3 Years Inactive", "No (KSA Cloud)", "Yes (Large Scale)", "TLS 1.3, MFA, Data Masking", "Pending Review"],
        ["PR-03", "AI Resume Screening Pilot", "CV Data, Education, Work History", "Explicit Consent", "Hiring shortlist", "6 Months", "Check LLM Host", "Yes (High Risk AI)", "Anonymization, Human Review, SDAIA AI Ethics", "In Progress"]
      ]
    },
    {
      id: "tpl_raci",
      name: "مصفوفة الحوكمة والمسؤوليات (Cybersecurity RACI Matrix)",
      badge: "حوكمة تنفيذية",
      desc: "توضح بدقة من المنفذ (R) ومن المسؤول النهائي الوحيد (A) ومن المستشار (C) والمُبلّغ (I) لكل نشاط GRC داخل المنظمة.",
      file: "Cybersecurity_GRC_RACI_Matrix.csv",
      rows: [
        ["GRC Activity / Deliverable", "CEO / Board", "CISO", "GRC Analyst", "IT Operations", "Internal Audit", "Legal / DPO"],
        ["Approve Cybersecurity Strategy & Policies", "A", "R", "C", "I", "I", "C"],
        ["Execute Annual NCA ECC Gap Assessment", "I", "A", "R", "C", "C", "I"],
        ["Maintain Enterprise Risk Register (5x5)", "I", "A", "R", "C", "I", "C"],
        ["Quarterly Privileged Access Review (IAM/SAP)", "I", "A", "C", "R", "I", "I"],
        ["PDPL 72-Hour Data Breach Notification (SDAIA)", "I", "C", "C", "C", "I", "A / R"],
        ["Vendor Security Due Diligence (TPRM)", "I", "A", "R", "C", "I", "C"],
        ["Independent Annual ISMS Audit (ISO 27001)", "I", "C", "C", "C", "A / R", "I"]
      ]
    },
    {
      id: "tpl_tprm",
      name: "استبيان تقييم أمن الموردين (TPRM Security Questionnaire)",
      badge: "إدارة الموردين",
      desc: "قائمة فحص عملية جاهزة ترسلها لأي مورد SaaS أو تقنية قبل توقيع العقد للتحقق من امتثاله لـ NCA وPDPL وISO 27001.",
      file: "TPRM_Vendor_Security_Questionnaire.csv",
      rows: [
        ["Q#", "Domain", "Vendor Due Diligence Question", "Required Evidence", "Vendor Answer (Yes/No/Partial)", "Risk Rating"],
        ["1", "Certifications", "Do you hold a valid ISO/IEC 27001:2022 certificate or SOC 2 Type II report?", "Certificate / Clean Report", "", "High"],
        ["2", "Data Residency", "Will all company data AND backups remain strictly inside Saudi Arabia?", "Architecture Diagram / DPA", "", "Critical"],
        ["3", "PDPL Breach SLA", "Do you contractually commit to notifying us within 24–48 hours of any personal data breach?", "Signed DPA Clause", "", "Critical"],
        ["4", "Encryption", "Is customer data encrypted at rest (AES-256) and in transit (TLS 1.2/1.3)?", "Security Whitepaper", "", "High"],
        ["5", "IAM & MFA", "Does your platform support Enterprise SSO (SAML 2.0) and mandatory MFA?", "Admin Config Guide", "", "High"],
        ["6", "Fourth Parties", "Do you disclose all subprocessors (Fourth Parties) and notify before adding new ones?", "Subprocessor List", "", "Medium"],
        ["7", "Penetration Testing", "Do you conduct independent annual penetration testing and share executive summaries?", "Latest Pen-Test Attestation", "", "High"],
        ["8", "Offboarding", "Will you securely purge all data and issue a Certificate of Destruction upon contract exit?", "Contract Exit Clause", "", "High"]
      ]
    }
  ];

  // ===== 3. Tools Simulation Data (SAP GRC, ServiceNow, OneTrust, SIEM) =====
  const SAP_CASES = [
    { id: "sap1", user: "USR_FIN_01 (أحمد — محاسب موردين)", tcodes: "XK01 (Create Vendor) + F110 (Execute Automatic Payment)", isToxic: true, bestFix: "remediate", exp: "تعارض SoD حرج (Procure-to-Pay Fraud): يستطيع إنشاء مورد وهمي باسمه ثم صرف فاتورة له! الحل الأمثل إزالة F110 ونقلها لقسم الخزينة." },
    { id: "sap2", user: "USR_AUD_09 (سارة — مدقق داخلي)", tcodes: "SU53 (Check Auth) + SM20 (Read Security Audit Log) + FB03 (Display Doc)", isToxic: false, bestFix: "clean", exp: "صلاحيات سليمة (Read-Only): جميع الرموز للقراءة والتدقيق فقط ولا يوجد أي تعارض فصل مهام (SoD)." },
    { id: "sap3", user: "USR_BRANCH_02 (موظف فرع صغير من شخصين فقط)", tcodes: "ME21N (Create Purchase Order) + MIGO (Goods Receipt)", isToxic: true, bestFix: "mitigate", exp: "تعارض SoD حقيقي، لكن بما أن الفرع صغير (شخصان فقط) ولا يمكن الفصل مادياً، الحل المهني في SAP GRC هو تطبيق Mitigating Control (مراجعة شهرية مستقلة للمشتريات) بتوقيع Risk Owner." },
    { id: "sap4", user: "FF_BASIS_01 (حساب Firefighter EAM — جلسة طوارئ)", tcodes: "تذكرة إصلاح شبكة، لكن السجل أظهر تشغيل SU01 ومنح SAP_ALL لحساب شخصي!", isToxic: true, bestFix: "escalate", exp: "مخالفة EAM حرجة! المراقب (Firefighter Controller) يرفض السجل فوراً ويصعّد الحادث لفريق الأمن لإلغاء SAP_ALL وفتح تحقيق فوري." }
  ];

  const ONETRUST_CASES = [
    { id: "ot1", title: "بلاغ تسرب قاعدة بيانات عملاء (12,000 رقم هوية وجوال)", q: "ما الإجراء النظامي الإلزامي تحت نظام PDPL السعودي؟", opts: ["إبلاغ سدايا خلال 72 ساعة وإشعار المتضررين فوراً + توثيق الحادث", "الانتظار 30 يوماً حتى ينتهي التدقيق السنوي", "إخفاء الحادث ما لم يسأل أحد"], ans: 0, exp: "البيانات المسربة تشمل أرقام هويات وتُلحق ضرراً جسيماً؛ يلزم إبلاغ سدايا خلال 72 ساعة وإشعار الأفراد المتضررين فوراً." },
    { id: "ot2", title: "طلب صاحب بيانات (DSR): عميل يطلب حذف بياناته التسويقية بعد سحب موافقته", q: "بعد التحقق من هويته وعدم وجود التزام نظامي بالاحتفاظ، ماذا تفعل في OneTrust؟", opts: ["تنفيذ حق الإتلاف (Destruction) خلال المهلة النظامية وتوثيق الإغلاق في سجل الطلبات", "رفض الطلب بحجة أن البيانات مفيدة للتسويق", "فرض رسوم إدارية 500 ريال على العميل"], ans: 0, exp: "يضمن PDPL حق الإتلاف مجاناً عند سحب الموافقة وانتفاء المسوغ النظامي، مع توثيق التنفيذ كدليل تدقيق." },
    { id: "ot3", title: "إطلاق نظام ذكاء اصطناعي جديد يحلّل السجلات الصحية والطبية للموظفين", q: "ما الخطوة الإلزامية قبل بدء المعالجة؟", opts: ["إجراء تقييم أثر حماية البيانات (DPIA) + التحقق من المسوغ وتقليل البيانات ومبادئ سدايا للذكاء الاصطناعي", "تشغيل النظام فوراً ثم التفكير بالخصوصية بعد سنة", "رفع الملفات على نموذج عام مجاني بالإنترنت"], ans: 0, exp: "معالجة البيانات الصحية الحساسة بتقنية AI معالجة عالية المخاطر تستوجب DPIA مسبقاً قبل التشغيل." }
  ];

  const SIEM_LOGS = [
    { id: "sl1", log: `2026-12-01 03:14:22 WAF-01 ALERT src=185.220.10.4 uri="/login.php?user=admin' OR 1=1 --" status=200`, opts: ["SQL Injection (SQLi) — الحل: Parameterized Queries + WAF Block", "ARP Spoofing — الحل: DAI", "Tailgating — الحل: Mantrap"], ans: 0, exp: "وجود الحمولة `' OR 1=1 --` مع استجابة 200 يدل على نجاح محاولة SQL Injection، والحل الجذري هو الاستعلامات المعلّمة وحظر المصدر." },
    { id: "sl2", log: `2026-12-01 09:02:11 ENTRA-ID LOGIN user=faisal@corp.sa geo=Riyadh,SA -> 09:11:04 geo=Moscow,RU status=SUCCESS`, opts: ["Impossible Travel (اختراق حساب) — الحل: إبطال الجلسات وتغيير كلمة المرور وتفعيل FIDO2 MFA", "Normal VPN Maintenance", "Buffer Overflow"], ans: 0, exp: "دخول ناجح من الرياض ثم موسكو خلال 9 دقائق يمثل مؤشر Impossible Travel ويتطلب احتواءً فورياً للحساب." },
    { id: "sl3", log: `2026-12-01 11:45:09 FW-INT BLOCK src=10.10.4.55 dst=10.10.9.10 dport=445/TCP (1,420 attempts in 15s)`, opts: ["SMB Lateral Movement / Worm Scan — الحل: عزل الجهاز 10.10.4.55 وفحصه بـ EDR", "Normal HTTPS Browsing", "NTP Time Sync"], ans: 0, exp: "فحص مكثف على منفذ SMB 445 داخل الشبكة مؤشر كلاسيكي لانتشار دودة أو Ransomware جانبياً." }
  ];

  // ===== 4. Advanced PBQs (PBQ 4, 5, 6) =====
  const PBQ_ACL_ITEMS = [
    { id: "acl1", scenario: "السماح بتصفح موقع الشركة الآمن للجميع من الإنترنت", ans: "ALLOW TCP 443" },
    { id: "acl2", scenario: "حظر بروتوكول الإدارة النصي غير المشفر (Telnet) نهائياً", ans: "DENY TCP 23" },
    { id: "acl3", scenario: "السماح بالإدارة الآمنة المشفرة للخوادم من Jump Host فقط", ans: "ALLOW TCP 22 (Jump Only)" },
    { id: "acl4", scenario: "منع مشاركة ملفات ويندوز (SMB) من الإنترنت لمنع انتشار الفدية", ans: "DENY TCP 445" }
  ];
  const PBQ_ACL_OPTS = ["ALLOW TCP 443", "DENY TCP 23", "ALLOW TCP 22 (Jump Only)", "DENY TCP 445", "ALLOW TCP 21"];

  const PBQ_CLOUD_ITEMS = [
    { id: "cl1", task: "تصنيف البيانات السرية وإدارة صلاحيات المستخدمين (IAM) في SaaS", ans: "العميل (Customer)" },
    { id: "cl2", task: "تحديث نظام التشغيل (OS Patching) في بيئة IaaS (خادم افتراضي)", ans: "العميل (Customer)" },
    { id: "cl3", task: "تحديث نظام التشغيل الأساسي في بيئة PaaS", ans: "مزود السحابة (CSP)" },
    { id: "cl4", task: "تأمين المبنى المادي ومعدات التبريد والـ Hypervisor في السحابة", ans: "مزود السحابة (CSP)" },
    { id: "cl5", task: "تطبيق خطة الاستجابة للحوادث وتحديد المسؤوليات التعاقدية تحت NCA CCC", ans: "مسؤولية مشتركة (Shared)" }
  ];

  const ExecBootcamp = {
    tab: "cases",
    activeCaseId: "cs_fintech",
    activeTool: "sap",
    activePbq: "acl",
    snStep: 1,

    ensureState() {
      if (!window.App || !App.state) return;
      if (!App.state.caseAnswers) App.state.caseAnswers = {};
      if (!App.state.completedTools) App.state.completedTools = [];
    },

    downloadCSV(filename, rows) {
      const csv = "\uFEFF" + rows.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      if (window.App) App.toast("⬇️ تم تحميل القالب التنفيذي: " + filename);
    },

    render() {
      this.ensureState();
      const totalEv = CASE_STUDIES.reduce((s, c) => s + c.evidences.length, 0);
      const solvedEv = CASE_STUDIES.reduce((s, c) => s + c.evidences.filter(e => App.state.caseAnswers[e.id] === e.ans).length, 0);

      const tabs = [
        ["cases", `🏢 مشاريع التدقيق السعودية (${solvedEv}/${totalEv})`],
        ["toolkit", "🧰 القوالب التنفيذية وتقرير المجلس"],
        ["tools", "🛠️ محاكي أدوات السوق (SAP/ServiceNow/OneTrust/SIEM)"],
        ["pbq_pro", "🧩 مختبرات PBQ المتقدمة (+3)"]
      ];

      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n no-print" dir="rtl">
          <div>
            <h1>🏆 المعسكر التنفيذي المتقدم (GRC Executive Pro)</h1>
            <p>مشاريع تدقيق واقعية لشركات سعودية + حزمة القوالب التنفيذية (Excel/PDF) + محاكاة أدوات سوق الرياض + مختبرات PBQ متقدمة.</p>
          </div>
          <span class="badge badge-green">القيمة الإجمالية للمنصة: 19,000+ ر.س</span>
        </div>
        <div class="tabs no-i18n no-print" dir="rtl">
          ${tabs.map(([k, lbl]) => `<button class="tab-btn ${this.tab===k?'active':''}" onclick="window.ExecBootcamp.tab='${k}';window.ExecBootcamp.render()">${lbl}</button>`).join("")}
        </div>
        <div id="bc-stage" class="no-i18n" dir="rtl"></div>
        <div id="board-print-mount" class="print-only-book"></div>
      `;
      this.renderStage();
    },

    renderStage() {
      const stage = document.getElementById("bc-stage");
      if (!stage) return;
      if (this.tab === "cases") this.renderCases(stage);
      else if (this.tab === "toolkit") this.renderToolkit(stage);
      else if (this.tab === "tools") this.renderTools(stage);
      else this.renderProPBQ(stage);
    },

    // ----- TAB 1: Real-World Saudi Company Audit Case Studies -----
    renderCases(stage) {
      const cur = CASE_STUDIES.find(c => c.id === this.activeCaseId) || CASE_STUDIES[0];
      const ansMap = App.state.caseAnswers || {};
      const correct = cur.evidences.filter(e => ansMap[e.id] === e.ans).length;

      stage.innerHTML = `
        <div class="vol-pills" style="margin-bottom:14px">
          ${CASE_STUDIES.map(c => {
            const sc = c.evidences.filter(e => ansMap[e.id] === e.ans).length;
            return `<button class="vol-pill ${c.id===cur.id?'active':''}" onclick="window.ExecBootcamp.activeCaseId='${c.id}';window.ExecBootcamp.renderStage()">
              <span>🏢 ${c.company.split(" (")[0]}</span>
              <span class="badge">${sc}/${c.evidences.length}</span>
            </button>`;
          }).join("")}
        </div>

        <div class="card vault-hero" style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge badge-green">${cur.badge}</span>
            <span class="badge" dir="ltr" style="background:rgba(255,255,255,0.16);color:#fff">${cur.frameworks}</span>
          </div>
          <h2 style="margin:10px 0 6px;font-size:18px">${cur.company}</h2>
          <p style="margin:0;font-size:13px;color:#cbd5e1">${cur.brief}</p>
          <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <span style="font-size:12.5px;color:#34d399;font-weight:800">دقة تدقيقك في هذا المشروع: ${correct} / ${cur.evidences.length}</span>
            <button class="btn btn-sm" style="background:#fff;color:#0f2544" onclick="window.ExecBootcamp.exportCaseFindings('${cur.id}')">⬇️ تصدير تقرير الفجوات (CSV)</button>
          </div>
        </div>

        <div style="display:grid;gap:12px">
          ${cur.evidences.map((ev, i) => {
            const chosen = ansMap[ev.id];
            const isRight = chosen && chosen === ev.ans;
            return `
              <div class="card" style="border-right:4px solid ${!chosen?'var(--border)':(isRight?'#059669':'#dc2626')}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                  <strong style="color:var(--accent)">دليل #${i + 1}: ${ev.ctrl}</strong>
                  ${chosen ? `<span class="badge ${isRight?'badge-green':''}" style="${isRight?'':'background:rgba(220,38,38,0.14);color:#dc2626'}">${isRight ? "✅ تقييم تدقيق صحيح" : "❌ راجع قرار التدقيق"}</span>` : `<span class="badge">بانتظار قرار المدقق</span>`}
                </div>
                <div class="ben-box" style="margin-bottom:10px;font-size:13.5px;line-height:1.7">
                  <strong>📄 الدليل الميداني المُستلم:</strong> ${ev.artifact}
                </div>
                <div style="display:flex;gap:7px;flex-wrap:wrap">
                  <button class="btn btn-sm ${chosen==='ok'?'btn-primary':''}" onclick="window.ExecBootcamp.answerCase('${ev.id}', 'ok', '${ev.ans}')">✅ مطبّق كلياً (Compliant)</button>
                  <button class="btn btn-sm ${chosen==='partial'?'btn-primary':''}" onclick="window.ExecBootcamp.answerCase('${ev.id}', 'partial', '${ev.ans}')">⚠️ مطبّق جزئياً (Partial)</button>
                  <button class="btn btn-sm ${chosen==='gap'?'btn-primary':''}" onclick="window.ExecBootcamp.answerCase('${ev.id}', 'gap', '${ev.ans}')">🚨 فجوة حرجة (Not Implemented)</button>
                </div>
                ${chosen ? `
                  <div class="iv-ans" style="margin-top:10px">
                    <div><strong>💡 تحليل المدقق الرئيسي:</strong> ${ev.why}</div>
                    <div dir="ltr" style="margin-top:7px;padding-top:7px;border-top:1px dashed var(--border);font-family:'SF Mono',Menlo,monospace;font-size:12px;color:var(--accent)"><strong>Audit Finding Format:</strong> ${ev.finding}</div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    },

    answerCase(evId, choice, correctAns) {
      this.ensureState();
      const wasRight = App.state.caseAnswers[evId] === correctAns;
      App.state.caseAnswers[evId] = choice;
      if (choice === correctAns && !wasRight) {
        App.addXP(15);
        App.toast("✅ قرار تدقيق احترافي! (+15 XP)");
      }
      App.save();
      this.render();
    },

    exportCaseFindings(caseId) {
      const cur = CASE_STUDIES.find(c => c.id === caseId);
      if (!cur) return;
      const rows = [
        ["Company", "Control", "Artifact Reviewed", "Expected Status", "Audit Finding (Condition/Criteria/Cause/Recommendation)"],
        ...cur.evidences.map(e => [cur.company, e.ctrl, e.artifact, e.ans.toUpperCase(), e.finding])
      ];
      this.downloadCSV(`Audit_Report_${caseId}.csv`, rows);
    },

    // ----- TAB 2: Enterprise GRC Toolkit & Live Board Report -----
    renderToolkit(stage) {
      const risks = (App.state?.risks || []);
      const highRisks = risks.filter(r => (r.l * r.i) >= 15).length;
      const ncaScore = App.calcNcaScore ? App.calcNcaScore() : 0;
      const pdplScore = window.Enh ? Enh.calcPdplScore() : 0;

      stage.innerHTML = `
        <div class="card pulse-hero" style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <h3 style="margin:0 0 4px">📊 مولّد تقرير اللجنة التوجيهية ومجلس الإدارة (Executive Board Report — PDF)</h3>
              <p style="margin:0;font-size:13px;color:var(--muted)">يسحب أرقامك الحية تلقائياً (NCA: <strong>${ncaScore}%</strong> • PDPL: <strong>${pdplScore}%</strong> • المخاطر المسجلة: <strong>${risks.length}</strong> • الحرجة: <strong>${highRisks}</strong>) ويجهّز تقريراً تنفيذياً جاهزاً للطباعة أو العرض في البورتفوليو.</p>
            </div>
            <button class="btn btn-primary" onclick="window.ExecBootcamp.printBoardReport()">🖨️ توليد وطباعة تقرير المجلس (PDF)</button>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">🧰 حزمة القوالب التنفيذية الجاهزة (Excel CSV بترميز عربي نظيف)</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:0">قوالب جاهزة للاستخدام المباشر في الشركات أو لإرفاقها كعينات عمل احترافية في ملفك على LinkedIn:</p>
          <div class="resource-card-list">
            ${TOOLKIT_TEMPLATES.map(t => `
              <div class="resource-row">
                <div style="flex:1;min-width:240px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <strong>${t.name}</strong>
                    <span class="badge badge-green">${t.badge}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--muted);margin-top:4px">${t.desc}</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="window.ExecBootcamp.downloadTemplate('${t.id}')">⬇️ تحميل القالب</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    },

    downloadTemplate(id) {
      const t = TOOLKIT_TEMPLATES.find(x => x.id === id);
      if (t) this.downloadCSV(t.file, t.rows);
    },

    printBoardReport() {
      const mount = document.getElementById("board-print-mount");
      if (!mount) return;
      const risks = App.state?.risks || [];
      const highRisks = risks.filter(r => (r.l * r.i) >= 15);
      const ncaScore = App.calcNcaScore ? App.calcNcaScore() : 0;
      const pdplScore = window.Enh ? Enh.calcPdplScore() : 0;
      const dateStr = new Date().toISOString().slice(0, 10);

      mount.innerHTML = `
        <div class="book-cover">
          <span class="badge badge-green">CONFIDENTIAL — EXECUTIVE BRIEF</span>
          <h1>Cybersecurity Governance, Risk &amp; Compliance (GRC) Board Report</h1>
          <p>Prepared by: <strong>${App.state?.userName || "Faisal Rakan"}</strong> • Date: ${dateStr} • Scope: NCA ECC, SDAIA PDPL &amp; Enterprise Risk</p>
        </div>
        <div class="card book-chapter">
          <div class="book-ch-head">1. Executive Compliance &amp; Risk KPIs</div>
          <div class="book-ch-body">
            <table>
              <thead><tr><th>Framework / Metric</th><th>Current Status</th><th>Target Benchmark</th></tr></thead>
              <tbody>
                <tr><td><strong>Saudi NCA ECC Compliance</strong></td><td>${ncaScore}%</td><td>≥ 90% Implemented</td></tr>
                <tr><td><strong>Saudi SDAIA PDPL Readiness</strong></td><td>${pdplScore}%</td><td>100% Core Controls</td></tr>
                <tr><td><strong>Active Enterprise Risks</strong></td><td>${risks.length} Logged (${highRisks.length} Critical/High)</td><td>0 Unmitigated Critical</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card book-chapter">
          <div class="book-ch-head">2. Top Logged Enterprise Risks &amp; Treatment Status</div>
          <div class="book-ch-body">
            <table>
              <thead><tr><th>Asset</th><th>Threat / Vulnerability</th><th>Score</th><th>Treatment</th><th>Owner</th></tr></thead>
              <tbody>
                ${risks.map(r => `<tr><td>${r.asset}</td><td>${r.threat}</td><td>${r.l * r.i} / 25</td><td>${r.treat}</td><td>${r.owner}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.body.classList.add("printing-encyclopedia");
      setTimeout(() => { window.print(); document.body.classList.remove("printing-encyclopedia"); mount.innerHTML = ""; }, 200);
    },

    // ----- TAB 3: Market Tools Simulator (SAP GRC, ServiceNow, OneTrust, SIEM) -----
    renderTools(stage) {
      const tButtons = [
        ["sap", "🔷 SAP GRC (ARA SoD & EAM)"],
        ["servicenow", "🟢 ServiceNow GRC / IRM"],
        ["onetrust", "🛡️ OneTrust PDPL Privacy"],
        ["siem", "📡 SIEM Log & Attack Triage"]
      ];

      let body = "";
      if (this.activeTool === "sap") {
        body = `
          <div class="card">
            <h3 style="margin-top:0">🔷 مختبر SAP GRC Access Control (تحليل تعارضات SoD ومراجعة Firefighter EAM)</h3>
            <p style="font-size:13px;color:var(--muted);margin-top:0">افحص رموز المعاملات (T-Codes) لكل مستخدم وحدد القرار الاحترافي الصحيح كما في مقابلات وشركات SAP بالرياض:</p>
            <div style="display:grid;gap:12px">
              ${SAP_CASES.map(sc => `
                <div class="ben-box">
                  <div style="font-weight:800;margin-bottom:4px">${sc.user}</div>
                  <div dir="ltr" style="font-family:'SF Mono',Menlo,monospace;font-size:12px;color:var(--accent);margin-bottom:8px">${sc.tcodes}</div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button class="btn btn-sm" onclick="window.ExecBootcamp.checkSap('${sc.id}', 'clean', '${sc.bestFix}')">✅ سليم بدون تعارض</button>
                    <button class="btn btn-sm" onclick="window.ExecBootcamp.checkSap('${sc.id}', 'remediate', '${sc.bestFix}')">✂️ إزالة وفصل الصلاحية (Remediation)</button>
                    <button class="btn btn-sm" onclick="window.ExecBootcamp.checkSap('${sc.id}', 'mitigate', '${sc.bestFix}')">🛡️ ضابط تخفيف موثق (Mitigating Control)</button>
                    <button class="btn btn-sm" onclick="window.ExecBootcamp.checkSap('${sc.id}', 'escalate', '${sc.bestFix}')">🚨 رفض السجل وتصعيد حادث (EAM Violation)</button>
                  </div>
                  <div id="sap-fb-${sc.id}" class="iv-ans hidden"></div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else if (this.activeTool === "servicenow") {
        const steps = [
          { n: 1, title: "الخطوة 1: فشل إقرار الضابط (Control Attestation Failed)", desc: "أرسل ServiceNow IRM إقراراً ربعياً لمالك ضابط «مراجعة صلاحيات قواعد البيانات». أجاب المالك بـ «غير مطبّق — No» لأن السجلات ناقصة.", btn: "⚙️ تحويل الفشل تلقائياً إلى Issue في ServiceNow" },
          { n: 2, title: "الخطوة 2: تصنيف المشكلة واختيار المسار (Issue Triage)", desc: "فتح النظام تذكرة Issue #GRC-2026-041 بدرجة خطورة High. أمامك خياران: إما إنشاء خطة معالجة تصحيحية (CAP) بمهلة 30 يوماً، أو رفع استثناء سياسة (Policy Exception) بتوقيع CISO إذا تعذر التطبيق مؤقتاً.", btn: "📋 اعتماد خطة معالجة CAP وتعيين مالك وتاريخ إغلاق" },
          { n: 3, title: "الخطوة 3: التحقق من دليل الإغلاق (Evidence Verification & Closure)", desc: "بعد 21 يوماً رفع مالك الضابط تقرير المراجعة الموقّع ولقطات حذف الحسابات الزائدة. راجعت الدليل كمحلل GRC وتأكدت من تطابقه مع معيار NCA ECC 2-2.", btn: "✅ اعتماد الدليل وإغلاق الـ Issue وتحويل الضابط إلى Compliant" }
        ];
        body = `
          <div class="card">
            <h3 style="margin-top:0">🟢 محاكاة دورة العمل في ServiceNow GRC / IRM</h3>
            <p style="font-size:13px;color:var(--muted);margin-top:0">تدرّب على دورة حياة الضابط الحقيقية داخل أشهر منصة GRC في البنوك والهيئات السعودية:</p>
            <div style="display:grid;gap:10px">
              ${steps.map(st => `
                <div class="ben-box" style="border-right:4px solid ${this.snStep > st.n ? '#059669' : (this.snStep === st.n ? 'var(--accent)' : 'var(--border)')};opacity:${this.snStep >= st.n ? '1' : '0.5'}">
                  <strong>${this.snStep > st.n ? '✅ ' : ''}${st.title}</strong>
                  <p style="margin:6px 0 8px;font-size:13px">${st.desc}</p>
                  ${this.snStep === st.n ? `<button class="btn btn-primary btn-sm" onclick="window.ExecBootcamp.advanceSN()">${st.btn}</button>` : ""}
                </div>
              `).join("")}
              ${this.snStep > 3 ? `<div class="callout" style="margin:0"><strong>🏆 أتممت دورة ServiceNow IRM بالكامل!</strong> الآن تستطيع شرح تدفق <code>Control Attestation → Issue → CAP / Policy Exception → Evidence Validation → Closure</code> بثقة تامة في أي مقابلة. <button class="mini-btn" onclick="window.ExecBootcamp.snStep=1;window.ExecBootcamp.renderStage()">إعادة</button></div>` : ""}
            </div>
          </div>
        `;
      } else if (this.activeTool === "onetrust") {
        body = `
          <div class="card">
            <h3 style="margin-top:0">🛡️ محاكي OneTrust لإدارة الخصوصية ونظام PDPL السعودي</h3>
            <div style="display:grid;gap:12px">
              ${ONETRUST_CASES.map(oc => `
                <div class="ben-box">
                  <div style="font-weight:800;color:var(--accent)">${oc.title}</div>
                  <p style="margin:5px 0 8px;font-size:13px">${oc.q}</p>
                  <div style="display:grid;gap:6px">
                    ${oc.opts.map((op, oi) => `<button class="btn btn-sm" style="text-align:right;justify-content:flex-start" onclick="window.ExecBootcamp.checkChoice('ot-fb-${oc.id}', ${oi === oc.ans}, '${oc.exp.replace(/'/g, "")}')">${op}</button>`).join("")}
                  </div>
                  <div id="ot-fb-${oc.id}" class="iv-ans hidden"></div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="card">
            <h3 style="margin-top:0">📡 مختبر تحليل سجلات SIEM والهجمات (SY0-701 Log Triage)</h3>
            <div style="display:grid;gap:12px">
              ${SIEM_LOGS.map(sl => `
                <div class="ben-box">
                  <div dir="ltr" style="background:#0b1220;color:#34d399;padding:9px 11px;border-radius:6px;font-family:'SF Mono',Menlo,monospace;font-size:11.5px;margin-bottom:8px;overflow-x:auto">${sl.log}</div>
                  <div style="display:grid;gap:6px">
                    ${sl.opts.map((op, oi) => `<button class="btn btn-sm" style="text-align:right;justify-content:flex-start" onclick="window.ExecBootcamp.checkChoice('sl-fb-${sl.id}', ${oi === sl.ans}, '${sl.exp.replace(/'/g, "")}')">${op}</button>`).join("")}
                  </div>
                  <div id="sl-fb-${sl.id}" class="iv-ans hidden"></div>
                </div>
              `).join("")}
            </div>
          </div>
        `;
      }

      stage.innerHTML = `
        <div class="vol-pills" style="margin-bottom:14px">
          ${tButtons.map(([k, lbl]) => `<button class="vol-pill ${this.activeTool===k?'active':''}" onclick="window.ExecBootcamp.activeTool='${k}';window.ExecBootcamp.renderStage()">${lbl}</button>`).join("")}
        </div>
        ${body}
      `;
    },

    checkSap(id, picked, best) {
      const sc = SAP_CASES.find(x => x.id === id);
      const box = document.getElementById("sap-fb-" + id);
      if (!box || !sc) return;
      const ok = picked === best;
      box.classList.remove("hidden");
      box.innerHTML = `<strong>${ok ? "✅ قرار صحيح 100%!" : "❌ ليس القرار الأنسب — راجع التحليل:"}</strong> ${sc.exp}`;
      if (ok && window.App) App.addXP(10);
    },

    advanceSN() {
      this.snStep++;
      if (this.snStep === 4 && window.App) { App.addXP(20); App.toast("🏆 أتممت دورة ServiceNow IRM (+20 XP)"); }
      this.renderStage();
    },

    checkChoice(fbId, isRight, exp) {
      const box = document.getElementById(fbId);
      if (!box) return;
      box.classList.remove("hidden");
      box.innerHTML = `<strong>${isRight ? "✅ إجابة صحيحة!" : "❌ إجابة غير دقيقة:"}</strong> ${exp}`;
      if (isRight && window.App) App.addXP(10);
    },

    // ----- TAB 4: 3 Additional Advanced PBQs -----
    renderProPBQ(stage) {
      const pBtns = [
        ["acl", "🔥 PBQ 4: قواعد جدار الحماية والبورتات"],
        ["riskmath", "🧮 PBQ 5: حاسبة المخاطر الكمية (SLE/ALE)"],
        ["cloud", "☁️ PBQ 6: المسؤولية السحابية المشتركة"]
      ];

      let body = "";
      if (this.activePbq === "acl") {
        body = `
          <div class="card">
            <h3 style="margin-top:0">🔥 PBQ 4: ضبط قواعد جدار الحماية (Firewall ACL Rules)</h3>
            <div class="table-wrap"><table>
              <thead><tr><th>المتطلب الأمني</th><th>اختر القاعدة الصحيحة</th><th style="width:90px">النتيجة</th></tr></thead>
              <tbody>
                ${PBQ_ACL_ITEMS.map(it => `
                  <tr>
                    <td>${it.scenario}</td>
                    <td>
                      <select id="sel-${it.id}" dir="ltr" style="width:100%">
                        <option value="">-- Select Rule --</option>
                        ${PBQ_ACL_OPTS.map(o => `<option value="${o}">${o}</option>`).join("")}
                      </select>
                    </td>
                    <td id="res-${it.id}">—</td>
                  </tr>
                `).join("")}
              </tbody>
            </table></div>
            <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="window.ExecBootcamp.gradeAcl()">✅ تصحيح PBQ 4</button>
          </div>
        `;
      } else if (this.activePbq === "riskmath") {
        body = `
          <div class="card">
            <h3 style="margin-top:0">🧮 PBQ 5: سيناريو حساب المخاطر الكمية والقرار الاقتصادي</h3>
            <div class="ben-box" style="margin-bottom:12px">
              <strong>السيناريو:</strong> خادم تطبيقات قيمته (AV) = <strong>600,000 ريال</strong>. هجوم الفدية يُتوقع أن يُتلف <strong>50%</strong> من قيمته (EF = 0.5)، ويتوقع حدوثه <strong>مرة كل سنتين</strong> (ARO = 0.5). عُرض عليك حل أمني يكلف <strong>90,000 ريال سنوياً</strong>.
            </div>
            <div class="form-grid">
              <div><label style="font-size:12px">1. خسارة الحادث الواحد SLE (بالريال)</label><input type="number" id="rm-sle" placeholder="مثلاً: 300000" /></div>
              <div><label style="font-size:12px">2. الخسارة السنوية ALE (بالريال)</label><input type="number" id="rm-ale" placeholder="مثلاً: 150000" /></div>
              <div>
                <label style="font-size:12px">3. هل الحل (90,000 ر.س/سنة) مجدٍ اقتصادياً؟</label>
                <select id="rm-dec">
                  <option value="">-- اختر القرار --</option>
                  <option value="yes">نعم — لأن تكلفة الضابط (90K) أقل من ALE (150K)</option>
                  <option value="no">لا — لأن تكلفة الضابط أعلى من ALE</option>
                </select>
              </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="window.ExecBootcamp.gradeRiskMath()">✅ تصحيح الحسابات</button>
            <div id="rm-fb" class="iv-ans hidden"></div>
          </div>
        `;
      } else {
        body = `
          <div class="card">
            <h3 style="margin-top:0">☁️ PBQ 6: توزيع المسؤولية المشتركة في السحابة (IaaS / PaaS / SaaS / NCA CCC)</h3>
            <div class="table-wrap"><table>
              <thead><tr><th>المهمة الأمنية</th><th>الجهة المسؤولة</th><th style="width:90px">النتيجة</th></tr></thead>
              <tbody>
                ${PBQ_CLOUD_ITEMS.map(it => `
                  <tr>
                    <td>${it.task}</td>
                    <td>
                      <select id="sel-${it.id}" style="width:100%">
                        <option value="">-- اختر --</option>
                        <option>العميل (Customer)</option>
                        <option>مزود السحابة (CSP)</option>
                        <option>مسؤولية مشتركة (Shared)</option>
                      </select>
                    </td>
                    <td id="res-${it.id}">—</td>
                  </tr>
                `).join("")}
              </tbody>
            </table></div>
            <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="window.ExecBootcamp.gradeCloud()">✅ تصحيح PBQ 6</button>
          </div>
        `;
      }

      stage.innerHTML = `
        <div class="vol-pills" style="margin-bottom:14px">
          ${pBtns.map(([k, lbl]) => `<button class="vol-pill ${this.activePbq===k?'active':''}" onclick="window.ExecBootcamp.activePbq='${k}';window.ExecBootcamp.renderStage()">${lbl}</button>`).join("")}
        </div>
        ${body}
      `;
    },

    gradeAcl() {
      let ok = 0;
      PBQ_ACL_ITEMS.forEach(it => {
        const v = document.getElementById("sel-" + it.id)?.value;
        const r = document.getElementById("res-" + it.id);
        if (v === it.ans) { ok++; if (r) r.innerHTML = "✅ صحيح"; }
        else if (r) r.innerHTML = `<span style="color:#dc2626">❌ ${it.ans}</span>`;
      });
      if (window.App) { if (ok === PBQ_ACL_ITEMS.length) App.addXP(25); App.toast(`النتيجة: ${ok}/${PBQ_ACL_ITEMS.length}`); }
    },

    gradeRiskMath() {
      const sle = Number(document.getElementById("rm-sle")?.value);
      const ale = Number(document.getElementById("rm-ale")?.value);
      const dec = document.getElementById("rm-dec")?.value;
      const fb = document.getElementById("rm-fb");
      const ok = sle === 300000 && ale === 150000 && dec === "yes";
      if (fb) {
        fb.classList.remove("hidden");
        fb.innerHTML = ok
          ? "✅ <strong>ممتاز 100%!</strong> <code>SLE = 600,000 × 0.5 = 300,000</code>، و<code>ALE = 300,000 × 0.5 = 150,000</code>، وبما أن تكلفة الحل (90,000) أقل من الخسارة السنوية المتوقعة (150,000) فهو استثمار رابح بـ 60,000 ريال سنوياً."
          : "❌ <strong>راجع المعادلة:</strong> <code>SLE = AV × EF = 300,000</code> و<code>ALE = SLE × ARO = 150,000</code>. وبما أن 90,000 أقل من 150,000 فالقرار هو <strong>نعم، مجدٍ اقتصادياً</strong>.";
      }
      if (ok && window.App) { App.addXP(25); App.toast("🏆 إتقان كامل لمعادلات المخاطر (+25 XP)"); }
    },

    gradeCloud() {
      let ok = 0;
      PBQ_CLOUD_ITEMS.forEach(it => {
        const v = document.getElementById("sel-" + it.id)?.value;
        const r = document.getElementById("res-" + it.id);
        if (v === it.ans) { ok++; if (r) r.innerHTML = "✅ صحيح"; }
        else if (r) r.innerHTML = `<span style="color:#dc2626">❌ ${it.ans}</span>`;
      });
      if (window.App) { if (ok === PBQ_CLOUD_ITEMS.length) App.addXP(25); App.toast(`النتيجة: ${ok}/${PBQ_CLOUD_ITEMS.length}`); }
    },

    mountNav() {
      const navMenu = document.querySelector(".nav-menu");
      const grcBtn = navMenu && navMenu.querySelector('[data-view="grc-workspace"]');
      if (navMenu && grcBtn && !navMenu.querySelector('[data-view="bootcamp"]')) {
        const btn = document.createElement("button");
        btn.className = "nav-item no-i18n";
        btn.dataset.view = "bootcamp";
        btn.innerHTML = '<span>🏆</span> المعسكر التنفيذي (GRC Pro)';
        btn.addEventListener("click", () => App.navigate("bootcamp"));
        grcBtn.insertAdjacentElement("afterend", btn);
      }
    }
  };

  window.ExecBootcamp = ExecBootcamp;

  if (window.App) {
    const origInit = App.init.bind(App);
    App.init = function () {
      origInit();
      ExecBootcamp.ensureState();
      ExecBootcamp.mountNav();
    };
    const origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "bootcamp") {
        document.body.classList.remove("mobile-nav-open");
        this.view = "bootcamp";
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "bootcamp"));
        ExecBootcamp.render();
        return;
      }
      origNav(view);
    };
    // Update Exam Simulator selector to show all 150 scenario questions
    const origExam = App.renderExam.bind(App);
    App.renderExam = function () {
      origExam();
      const cnt = document.getElementById("ex-cnt");
      const total = typeof EXAM_BANK !== "undefined" ? EXAM_BANK.length : 150;
      if (cnt) {
        const isAr = (App.state?.lang || "ar") === "ar";
        cnt.innerHTML = `
          <option value="10">${isAr ? "10 أسئلة (تمرين سريع — 12 دقيقة)" : "10 Questions (12m)"}</option>
          <option value="25" selected>${isAr ? "25 سؤالاً (جلسة مركّزة — 30 دقيقة)" : "25 Questions (30m)"}</option>
          <option value="50">${isAr ? "50 سؤالاً (نصف اختبار — 60 دقيقة)" : "50 Questions (60m)"}</option>
          <option value="90">${isAr ? "90 سؤالاً (محاكاة SY0-701 الحقيقية — 90 دقيقة)" : "90 Questions (Real SY0-701 Sim)"}</option>
          <option value="${total}">${isAr ? `كامل البنك المتقدم (${total} سؤال سيناريو)` : `Full Pro Bank (${total} Questions)`}</option>
        `;
      }
    };
  }
})();
