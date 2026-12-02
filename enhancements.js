(function () {
  const ARABIC_LESSON_SUMMARIES = {
    "d1-l1": { title: "الملخص السريع بالعربي: ضوابط الأمن وثالوث CIA والثقة الصفرية", points: ["ثالوث CIA هو الأساس: السرية، السلامة، والتوافر، ويكملها مبدأ عدم الإنكار (Non-repudiation).", "فرّق بين فئات الضوابط (تقنية، إدارية، تشغيلية، مادية) ووظائفها (وقائية، كاشفة، تصحيحية، رادعة، تعويضية، توجيهية).", "السياسات وتحليل الفجوات وسجل المخاطر ضوابط إدارية (Managerial) وهي قلب عمل الـ GRC.", "معمارية الثقة الصفرية (Zero Trust) تلغي الثقة التلقائية وتفرض التحقق المستمر عبر AAA."] },
    "d1-l2": { title: "الملخص السريع بالعربي: إدارة التغيير وأساسيات التشفير وPKI", points: ["إدارة التغيير تمنع الأعطال عبر لجنة موافقات (CAB)، اختبار مسبق، وخطة تراجع (Backout Plan).", "التشفير المتماثل (AES-256) سريع للبيانات الضخمة، وغير المتماثل (RSA/ECC) لتبادل المفاتيح والتوقيع الرقمي.", "التجزئة (SHA-256) أحادية الاتجاه لإثبات سلامة الملفات (Integrity) فقط."] },
    "d2-l1": { title: "الملخص السريع بالعربي: الجهات المهاجمة والهندسة الاجتماعية", points: ["معرفة نوع المهاجم (دول APT، جريمة منظمة، أو تهديد داخلي Insider) يحدد تقييم المخاطر.", "التصيد الموجه (Spear Phishing) يستهدف شخصاً محدداً، وWhaling يستهدف كبار التنفيذيين.", "الحلول التقنية لا تكفي وحدها؛ التوعية الدورية وMFA ضوابط امتثال أساسية."] },
    "d2-l2": { title: "الملخص السريع بالعربي: الثغرات البرمجية والفدية وطرق الحماية", points: ["حقن قواعد البيانات (SQLi) يُعالج بالاستعلامات المعلمة (Parameterized Queries)، وXSS بترميز المخرجات.", "ثغرات يوم الصفر (Zero-Day) تُواجه بضوابط تعويضية مثل تقسيم الشبكة وWAF وEDR.", "أقوى دفاع ضد الفدية (Ransomware) هو النسخ الاحتياطي المعزول غير القابل للتعديل (Immutable Backups)."] },
    "d3-l1": { title: "الملخص السريع بالعربي: السحابة وتقسيم الشبكة وحماية البيانات", points: ["في السحابة (IaaS/PaaS/SaaS) العميل مسؤول دائماً عن البيانات والهويات والصلاحيات (IAM).", "تقسيم الشبكة وعزل الخوادم العامة في DMZ يمنع الانتقال الجانبي للمهاجم.", "أنظمة DLP تمنع تسرب البيانات الحساسة (مثل الهويات) خارج الشركة."] },
    "d3-l2": { title: "الملخص السريع بالعربي: المرونة ومقاييس الاستعادة RTO وRPO", points: ["RTO أقصى مدة توقف مقبولة للخدمة، وRPO أقصى فقدان بيانات مقبول بالزمن.", "الموقع الساخن (Hot Site) الأسرع والأغلى، والبارد (Cold Site) الأقل تكلفة والأبطأ استعادة."] },
    "d4-l1": { title: "الملخص السريع بالعربي: إدارة الهوية والصلاحيات والمراقبة الأمنية", points: ["IAM من أكثر المحاور تدقيقاً؛ تعتمد على RBAC ومبدأ أقل صلاحية والمراجعة الدورية.", "PAM يحمي حسابات المدراء عبر خزنة كلمات مرور وتسجيل الجلسات ومنح صلاحيات مؤقتة.", "SIEM تجمع السجلات وتكتشف الحوادث، بينما SOAR تؤتمت الاستجابة السريعة."] },
    "d4-l2": { title: "الملخص السريع بالعربي: إدارة الثغرات والاستجابة للحوادث PICERL", points: ["فحص الثغرات آلي ودوري (CVSS)، بينما اختبار الاختراق محاكاة استغلال فعلية مصرّح بها.", "ترتيب PICERL: التحضير ← التحديد ← الاحتواء ← الاستئصال ← الاستعادة ← الدروس المستفادة."] },
    "d5-l1": { title: "الملخص السريع بالعربي: قلب الـ GRC — الحوكمة وإدارة المخاطر", points: ["هرم الحوكمة: السياسات ← المعايير ← الإجراءات ← الإرشادات (اختيارية).", "معادلة المخاطر الكمية: ALE = SLE × ARO، والنوعية بمصفوفة 5×5.", "خيارات المعالجة: التخفيف (Mitigate)، النقل (Transfer)، التجنب (Avoid)، أو القبول (Accept)."] },
    "d5-l2": { title: "الملخص السريع بالعربي: مخاطر الموردين والامتثال والتدقيق", points: ["إدارة الموردين تشمل شهادات ISO/SOC 2 واتفاقيات NDA وSLA وMOU.", "فصل المهام (SoD) يمنع فرداً واحداً من طلب التغيير واعتماده في نفس الوقت."] },
    "grc-l1": { title: "الملخص السريع بالعربي: الضوابط الأساسية للأمن السيبراني NCA ECC", points: ["تتكون من 5 محاور: الحوكمة، التعزيز، الصمود، الطرف الثالث والسحابة، والتحكم الصناعي.", "يجب ارتباط إدارة الأمن السيبراني برئيس الجهة باستقلالية تامة عن تقنية المعلومات.", "حالات التقييم أربع: مطبّق كلياً، جزئياً، غير مطبّق، أو غير منطبق بمبرر رسمي."] },
    "grc-l2": { title: "الملخص السريع بالعربي: نظام PDPL وإطار ساما وISO 27001", points: ["نظام PDPL (سدايا) يُلزم بمسوغ نظامي، سجل RoPA، حقوق أصحاب البيانات، والإبلاغ خلال 72 ساعة.", "إطار ساما (SAMA CSF) يعتمد مستويات نضج 0–5 (الحد الأدنى للامتثال المستوى 3).", "ISO 27001:2022 يعتمد دورة PDCA والبنود 4–10 و93 ضابطاً في الملحق A."] },
    "grc-l3": { title: "الملخص السريع بالعربي: SAP GRC وميزة فصل المهام SoD في سوق العمل", points: ["الجمع بين أطر الـ GRC (NCA/ISO) ومعرفة SAP GRC يعطيك ميزة تنافسية نادرة في الشركات الكبرى.", "وحدة ARA تكتشف تعارض فصل المهام (مثل إنشاء مورد + الدفع له)، وEAM تدير حسابات الطوارئ Firefighter ID بسجلات مدققة.", "عند تعذّر فصل المهام في فريق صغير، نطبّق ضابط تخفيف موثق (Mitigating Control) بموافقة مالك الخطر."] }
  };

  const LESSON_RESOURCES = {
    "d1-l1": { ytQuery: "Professor Messer SY0-701 1.1 1.2 Security Controls CIA Triad", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }, { label: "CyberKraft PBQs", url: "https://www.youtube.com/results?search_query=CyberKraft+Security%2B+SY0-701+PBQ" }] },
    "d1-l2": { ytQuery: "Professor Messer SY0-701 1.3 1.4 Change Management Cryptography PKI", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }] },
    "d2-l1": { ytQuery: "Professor Messer SY0-701 2.1 2.2 Threat Actors Social Engineering", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }] },
    "d2-l2": { ytQuery: "Professor Messer SY0-701 2.3 2.4 Vulnerabilities Mitigations", extra: [{ label: "CyberKraft Attack PBQs", url: "https://www.youtube.com/results?search_query=CyberKraft+SY0-701+mitigation+PBQ" }] },
    "d3-l1": { ytQuery: "Professor Messer SY0-701 3.1 3.2 Cloud Security Architecture Segmentation", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }] },
    "d3-l2": { ytQuery: "Professor Messer SY0-701 3.3 3.4 Resilience Recovery RTO RPO", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }] },
    "d4-l1": { ytQuery: "Professor Messer SY0-701 4.1 4.6 IAM PAM SIEM Monitoring", extra: [{ label: "Professor Messer SY0-701", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" }] },
    "d4-l2": { ytQuery: "Professor Messer SY0-701 4.3 4.8 Vulnerability Management Incident Response", extra: [{ label: "CyberKraft IR PBQs", url: "https://www.youtube.com/results?search_query=CyberKraft+Incident+Response+PBQ" }] },
    "d5-l1": { ytQuery: "Professor Messer SY0-701 5.1 5.2 Security Governance Risk Management", extra: [{ label: "Simply Cyber GRC Master Class", url: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class" }] },
    "d5-l2": { ytQuery: "Professor Messer SY0-701 5.3 5.4 5.5 Third Party Risk Audits", extra: [{ label: "Simply Cyber GRC Master Class", url: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class" }] },
    "grc-l1": { ytQuery: "NCA ECC Essential Cybersecurity Controls Saudi Arabia explained", extra: [{ label: "NCA Official Portal", url: "https://nca.gov.sa/" }, { label: "Simply Cyber GRC", url: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class" }] },
    "grc-l2": { ytQuery: "Saudi PDPL SDAIA Personal Data Protection Law ISO 27001 explained", extra: [{ label: "SDAIA PDPL", url: "https://sdaia.gov.sa/" }, { label: "SAMA CSF", url: "https://www.sama.gov.sa/" }, { label: "Advisera ISO 27001", url: "https://advisera.com/27001academy/" }] },
    "grc-l3": { ytQuery: "SAP GRC Access Control ARA EAM ARM BRM SoD explained", extra: [{ label: "SAP Learning Portal", url: "https://learning.sap.com/" }] }
  };

  const ELITE_SOURCES = [
    {
      catEn: "1. CompTIA Security+ (SY0-701) — Core Foundation",
      catAr: "1. مصادر Security+ (SY0-701) — التأسيس والاختبار",
      items: [
        { name: "Professor Messer — SY0-701 Free Video Course", roleAr: "أقوى شرح مرئي مجاني مرتب بنفس أهداف الاختبار الرسمي", roleEn: "#1 free video series aligned 1:1 with exam objectives", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" },
        { name: "CyberKraft — Security+ PBQ Walkthroughs", roleAr: "أقوى قناة لشرح وحل أسئلة الأداء العملي (PBQs) خطوة بخطوة", roleEn: "Top YouTube resource dedicated to solving Security+ PBQs", url: "https://www.youtube.com/results?search_query=CyberKraft+CompTIA+Security%2B+SY0-701+PBQ" },
        { name: "Andrew Ramdayal / Jason Dion (Udemy)", roleAr: "شرح عميق + أقوى 6 اختبارات تجريبية (انتظر عروض 45–60 ريال)", roleEn: "Deep-dive courses & gold-standard timed practice exams", url: "https://www.udemy.com/courses/search/?q=CompTIA+Security%2B+SY0-701" },
        { name: "CompTIA Official SY0-701 Exam Objectives", roleAr: "وثيقة المحاور الرسمية (الخارطة اللي ما يطلع عنها الاختبار)", roleEn: "Official CompTIA objective checklist PDF", url: "https://www.comptia.org/certifications/security" }
      ]
    },
    {
      catEn: "2. Practical GRC, ISO 27001 & SAP GRC",
      catAr: "2. مصادر الـ GRC العملي ومعيار ISO 27001 وSAP GRC",
      items: [
        { name: "Simply Cyber — GRC Analyst Master Class (YouTube)", roleAr: "أقوى كورس عملي مجاني يعلمك شغل محلل الـ GRC الحقيقي", roleEn: "Best free hands-on GRC Analyst course by Dr. Gerald Auger", url: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class" },
        { name: "Advisera — ISO/IEC 27001 Academy", roleAr: "شروحات مجانية واضحة لكل بنود ISO 27001 ونماذج جاهزة", roleEn: "Clear clause-by-clause ISO 27001 guides and templates", url: "https://advisera.com/27001academy/" },
        { name: "PECB — ISO/IEC 27001 Lead Implementer", roleAr: "الجهة المعتمدة لشهادتك الثانية قبل التخرج", roleEn: "Official certification body for Lead Implementer / Auditor", url: "https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001" },
        { name: "SAP Learning — SAP GRC & Access Control", roleAr: "المسارات الرسمية المجانية للتعرف على SAP GRC وفصل المهام", roleEn: "Official free SAP learning journeys for GRC & Access Control", url: "https://learning.sap.com/" }
      ]
    },
    {
      catEn: "3. Official Saudi GRC Regulators (Direct Source)",
      catAr: "3. مصادر الـ GRC السعودي الرسمية (من المنبع مباشرة)",
      items: [
        { name: "الهيئة الوطنية للأمن السيبراني — NCA (ECC & CCC & OTCC)", roleAr: "حمّل الضوابط الأساسية وأداة التقييم Excel وضوابط السحابة", roleEn: "Download official NCA ECC, CCC & Excel Assessment Tools", url: "https://nca.gov.sa/" },
        { name: "سدايا — SDAIA (نظام حماية البيانات الشخصية PDPL)", roleAr: "نص نظام PDPL ولائحته التنفيذية وأدلة الامتثال والإبلاغ عن التسرب", roleEn: "Official Saudi PDPL law, regulations & compliance guides", url: "https://sdaia.gov.sa/" },
        { name: "البنك المركزي السعودي — SAMA CSF", roleAr: "إطار الأمن السيبراني للبنوك والتأمين وشركات التقنية المالية", roleEn: "Mandatory SAMA Cyber Security Framework for financial sector", url: "https://www.sama.gov.sa/" },
        { name: "صندوق تنمية الموارد البشرية — هدف (دعم الشهادات المهنية)", roleAr: "تأكد من الشهادات المدعومة لاسترجاع رسوم الاختبار بعد النجاح", roleEn: "Verify HRDF Hadaf reimbursement for professional certificates", url: "https://www.hrdf.org.sa/" }
      ]
    }
  ];

  const UI_AR = {
    "Dashboard": "لوحة التحكم",
    "Curriculum (SY0-701 + GRC)": "المنهج الدراسي (SY0-701 + GRC)",
    "Acronyms & Glossary Lab": "مختبر الاختصارات والمصطلحات",
    "Spaced Flashcards": "البطاقات الذكية (التكرار المتباعد)",
    "PBQ Practical Labs": "مختبرات الأداء العملي (PBQ)",
    "GRC Workspace (Risk & NCA)": "مساحة عمل GRC (المخاطر وNCA وPDPL)",
    "Policy Generator": "مولّد السياسات الأمنية",
    "Exam Simulator": "محاكي الاختبارات (500+ سؤال)",
    "Mistakes Bank": "بنك الأخطاء",
    "6-Month Roadmap": "خطة الـ 6 أشهر",
    "Certificates": "الشهادات",
    "Settings & Backup": "الإعدادات والنسخ الاحتياطي",
    "GRC Interview Prep": "مقابلات GRC السعودية (35 سؤال)",
    "Video & Elite Sources": "مصادر الفيديو والنخبة",
    "Executive Academy": "الأكاديمية التنفيذية",
    "Quick Search…": "بحث سريع…",
    "Curriculum Mastery": "إتقان المنهج",
    "85% Exam Readiness": "جاهزية الاختبار (قاعدة 85%)",
    "Acronyms Mastered": "الاختصارات المُتقنة",
    "NCA ECC Lab Score": "نسبة امتثال NCA ECC",
    "Track Progress Overview": "تقدّم المحاور الدراسية",
    "Bookmarked Lessons & Quick Actions": "الدروس المفضلة وإجراءات سريعة",
    "No bookmarks yet. Star any lesson while reading to pin it here.": "لا توجد دروس مفضلة بعد. اضغط على النجمة داخل أي درس لتثبيته هنا.",
    "🧩 PBQ Labs": "🧩 مختبرات PBQ",
    "🛡️ Risk Matrix": "🛡️ مصفوفة المخاطر",
    "⏱️ Mock Exam": "⏱️ اختبار تجريبي",
    "📄 Policy Builder": "📄 مولّد السياسات",
    "Structured Curriculum": "المنهج الدراسي المنظّم",
    "Free Exploration ON": "التصفح الحر مفعّل",
    "Progressive Lock Active": "الفتح التدريجي مفعّل",
    "Review": "مراجعة",
    "Start Lesson": "ابدأ الدرس",
    "Locked": "مغلق",
    "← Back to Curriculum": "→ العودة للمنهج",
    "🔊 Listen": "🔊 استماع للدرس",
    "⭐ Bookmarked": "⭐ بالمفضلة",
    "☆ Bookmark": "☆ إضافة للمفضلة",
    "🖨️ Print PDF": "🖨️ طباعة PDF",
    "📝 Personal Study Notes (Auto-Saved)": "📝 ملاحظاتك الشخصية (حفظ تلقائي)",
    "Submit Checkpoint Quiz": "تسليم اختبار الدرس",
    "Acronyms & Terminology Lab": "مختبر الاختصارات والمصطلحات",
    "⚡ 60s Rapid-Fire Drill": "⚡ تحدي السرعة (60 ثانية)",
    "Term": "المصطلح",
    "Full Form": "الاسم الكامل والوصف",
    "Arabic Meaning": "المعنى بالعربي",
    "Domain": "المحور",
    "Actions": "إجراءات",
    "All Domains": "جميع المحاور",
    "All Statuses": "كل الحالات",
    "Needs Review": "تحتاج مراجعة",
    "Mastered": "متقنة",
    "Spaced Repetition Flashcards (Leitner System)": "بطاقات التكرار المتباعد (نظام Leitner)",
    "ENGLISH TERM": "المصطلح الإنجليزي",
    "ANSWER": "الإجابة",
    "Click or press Space to reveal definition & Arabic": "اضغط على البطاقة أو زر المسافة لإظهار الشرح والعربي",
    "🔊 Pronounce": "🔊 نطق",
    "Again (Box 1)": "أعدها (صندوق 1)",
    "Hard (Box 2)": "صعبة (صندوق 2)",
    "Good (Box 3)": "جيدة (صندوق 3)",
    "Easy (Mastered)": "سهلة (متقنة)",
    "➕ Add Your Own Custom Flashcard": "➕ أضف بطاقة مراجعة خاصة بك",
    "Save Custom Card": "حفظ البطاقة",
    "Performance-Based Questions (PBQ) Labs": "مختبرات أسئلة الأداء العملي (PBQ)",
    "Hands-on simulations modeling Security+ practical exam questions.": "محاكاة تفاعلية لأسئلة الأداء العملي في اختبار Security+.",
    "Lab 1: Control Classifier": "مختبر 1: تصنيف الضوابط",
    "Lab 2: Attack-to-Mitigation": "مختبر 2: ربط الهجمات بالحلول",
    "Lab 3: Incident Response Order": "مختبر 3: ترتيب الاستجابة للحوادث",
    "Classify Each Security Control by Category and Function": "صنّف كل ضابط أمني حسب فئته ووظيفته",
    "Control Implementation": "الضابط الأمني",
    "Category": "الفئة",
    "Function": "الوظيفة",
    "Status": "الحالة",
    "Check PBQ Answers": "التحقق من الإجابات",
    "Match Each Attack Scenario to Its Primary Mitigation": "اربط كل سيناريو هجوم بأفضل حل أمني له",
    "Grade Scenarios": "تقييم السيناريوهات",
    "Arrange the NIST PICERL Incident Response Phases in Exact Order": "رتّب مراحل الاستجابة للحوادث (PICERL) بالترتيب الصحيح",
    "Verify Sequence": "التحقق من الترتيب",
    "GRC Practical Workspace": "مساحة عمل الـ GRC التطبيقية",
    "➕ Log New Enterprise Risk": "➕ إضافة خطر جديد للسجل",
    "Add to Register": "إضافة للسجل",
    "⬇️ Export CSV": "⬇️ تصدير ملف CSV",
    "Live 5×5 Risk Heat Matrix": "مصفوفة حرارة المخاطر 5×5 (مباشرة)",
    "Asset": "الأصل",
    "Threat / Vulnerability": "التهديد / الثغرة",
    "Severity": "الخطورة",
    "Treatment": "المعالجة",
    "Owner": "المسؤول",
    "⬇️ Export NCA Gap Report (CSV)": "⬇️ تصدير تقرير فجوات NCA (CSV)",
    "Control ID": "رمز الضابط",
    "NCA ECC Requirement": "متطلب ضوابط NCA ECC",
    "Compliance Status": "حالة الامتثال",
    "Corporate Information Security Policy Generator": "مولّد سياسات أمن المعلومات المؤسسية",
    "Generate structured GRC policy templates aligned with ISO 27001 & NCA ECC for your portfolio.": "أنشئ قوالب سياسات GRC احترافية متوافقة مع ISO 27001 وNCA ECC.",
    "Generate Policy Document": "إنشاء وثيقة السياسة",
    "📋 Copy Text": "📋 نسخ النص",
    "🖨️ Print / PDF": "🖨️ طباعة / PDF",
    "Timed Exam Simulator": "محاكي الاختبارات الزمني (100 سؤال)",
    "Practice under realistic CompTIA Security+ & GRC exam conditions. Aim for 85%+ readiness.": "تدرّب بظروف تحاكي الاختبار الحقيقي. الهدف الوصول لمتوسط 85% فأعلى.",
    "Configure New Mock Exam": "إعداد اختبار تجريبي جديد",
    "▶ Start Timed Exam": "▶ ابدأ الاختبار الزمني",
    "Recent Exam History": "سجل الاختبارات السابقة",
    "No mock exams completed yet.": "لم تُكمل أي اختبار تجريبي بعد.",
    "Finish & Grade": "إنهاء وتصحيح",
    "← Prev": "→ السابق",
    "Next →": "التالي ←",
    "Submit Exam": "تسليم الاختبار",
    "New Mock Exam": "اختبار جديد",
    "Domain Accuracy Breakdown": "تحليل الدقة حسب المحور",
    "Incorrect Only": "الأخطاء فقط",
    "Flagged": "المُعلّمة",
    "🎯 Retest All Mistakes": "🎯 إعادة اختبار جميع الأخطاء",
    "🎉 Zero Weak Spots!": "🎉 لا توجد أخطاء مسجلة حالياً!",
    "Take mock exams in the Exam Simulator to populate targeted review questions.": "خذ اختبارات في محاكي الاختبارات لتجميع الأسئلة التي تحتاج مراجعة تلقائياً.",
    "6-Month Security+ & GRC Study Roadmap": "خطة الـ 6 أشهر لدراسة Security+ والـ GRC",
    "Steady pace of 5 hours/week designed alongside university coursework.": "خطة هادئة بمعدل 5 ساعات أسبوعياً متوازنة مع دراستك الجامعية.",
    "Printable Track & Master Certificates": "الشهادات القابلة للطباعة (PDF)",
    "Complete all lessons in a track to earn a Verified Completion Certificate.": "أكمل جميع دروس أي محور للحصول على شهادة إتمام معتمدة وقابلة للطباعة.",
    "Print Certificate": "طباعة الشهادة",
    "Preview Draft": "معاينة مسودة",
    "Settings, Preferences & Data Backup": "الإعدادات والتفضيلات والنسخ الاحتياطي",
    "Customize thresholds, pronunciation speed, and export/restore your local data.": "خصّص نسبة النجاح وسرعة النطق وصدّر أو استعد بياناتك (وللمزامنة بين الماك والجوال).",
    "Learner Profile & Rules": "ملف المتعلم وقواعد المنصة",
    "Certificate Display Name": "الاسم الظاهر في الشهادات",
    "Lesson Unlock Pass Threshold": "نسبة النجاح المطلوبة لفتح الدرس التالي",
    "Free Exploration Mode (unlock all lessons without sequential lock)": "وضع التصفح الحر (فتح جميع الدروس بدون قفل تدريجي)",
    "Save Settings": "حفظ الإعدادات",
    "JSON Backup & Portability": "النسخ الاحتياطي والمزامنة (JSON)",
    "Export all progress, notes, custom flashcards, Risk Register, and NCA assessments into one portable JSON file.": "صدّر تقدمك وملاحظاتك وسجل المخاطر وتقييم NCA وPDPL في ملف واحد للاستعادة على الماك أو الجوال.",
    "⬇️ Download JSON Backup": "⬇️ تحميل نسخة احتياطية JSON",
    "⬆️ Restore from JSON": "⬆️ استعادة من ملف JSON",
    "🗑️ Reset All Progress": "🗑️ مسح وإعادة ضبط كل التقدم",
    "Cyber Cadet": "متدرب سيبراني",
    "Junior Analyst": "محلل مبتدئ",
    "GRC Specialist": "أخصائي GRC",
    "Lead Auditor": "مدقق رئيسي",
    "CISO Advisor": "مستشار أمن معلومات",
    "Month 1": "الشهر 1", "Month 2": "الشهر 2", "Month 3": "الشهر 3",
    "Month 4": "الشهر 4", "Month 5": "الشهر 5", "Month 6": "الشهر 6",
    "Certificate Preview": "معاينة الشهادة", "Close": "إغلاق", "Open": "فتح",
    "🔥 Streak:": "🔥 السلسلة:"
  };

  const UI_AR_REGEX = [
    [/^Welcome back, (.+)$/, "مرحباً بعودتك، $1"],
    [/^▶ Continue: (.+)$/, "▶ متابعة الدرس: $1"],
    [/^CompTIA Security\+ \(SY0-701\) & Saudi GRC Executive Preparation Platform$/, "منصة الإعداد التنفيذي لشهادة Security+ (SY0-701) والـ GRC السعودي"],
    [/^(\d+) of (\d+) lessons passed \(≥(\d+)%\)$/, "تم اجتياز $1 من $2 درس (≥$3%)"],
    [/^Target: 85% avg \((\d+) mock exams\)$/, "الهدف: متوسط 85% ($1 اختبار تجريبي)"],
    [/^✅ Ready to book SY0-701!$/, "✅ جاهز لحجز اختبار SY0-701!"],
    [/^Click or double-click any term in lessons for Arabic$/, "اضغط أو دبل كليك على أي مصطلح للترجمة العربية"],
    [/^(\d+) risks logged in Risk Register$/, "$1 مخاطر مسجلة في سجل المخاطر"],
    [/^Active Risk Register \((\d+)\)$/, "سجل المخاطر النشط ($1)"],
    [/^Mistakes Bank \((\d+)\)$/, "بنك الأخطاء ($1)"],
    [/^Exam in Progress \((\d+) \/ (\d+)\)$/, "اختبار قيد التنفيذ ($1 / $2)"],
    [/^Exam Results: (\d+)% \((\d+)\/(\d+)\)$/, "نتيجة الاختبار: $1% ($2/$3)"],
    [/^NCA ECC Compliance Score: $/, "نسبة امتثال ضوابط NCA ECC: "],
    [/^✅ Lesson Checkpoint Quiz \(Need ≥(\d+)% to unlock next\)$/, "✅ اختبار التحقق للدرس (يلزم ≥$1% لفتح الدرس التالي)"],
    [/^(\d+) \/ (\d+) Completed$/, "مكتمل $1 من $2"],
    [/^English Speech Speed \(([\d.]+)x\)$/, "سرعة النطق الإنجليزي ($1x)"],
    [/^Pass each lesson quiz with ≥(\d+)% to unlock the next lesson\. Click any underlined term for Arabic translation & audio\.$/, "اجتز اختبار كل درس بنسبة ≥$1% لفتح التالي. اضغط على أي مصطلح مسطّر للترجمة العربية والنطق."]
  ];

  const PLACEHOLDER_AR = {
    "Search lessons, acronyms, GRC tools, NCA controls… (Esc to close)": "ابحث في الدروس، الاختصارات، أدوات GRC، ضوابط NCA…",
    "Search acronym, English, or Arabic...": "ابحث بالاختصار أو الإنجليزي أو العربي...",
    "Write key takeaways, Arabic mnemonics, or exam reminders for this lesson...": "اكتب ملخصك وملاحظاتك الخاصة لهذا الدرس (تُحفظ تلقائياً)...",
    "Asset (e.g., ERP Server)": "الأصل (مثلاً: خادم ERP)",
    "Threat / Vulnerability": "التهديد أو الثغرة",
    "Risk Owner (e.g., IT Ops)": "المسؤول عن الخطر",
    "Front (English Term / Acronym)": "الوجه الأمامي (المصطلح بالإنجليزي)",
    "Back (English Definition)": "الوجه الخلفي (التعريف بالإنجليزي)",
    "Organization Name": "اسم الجهة أو الشركة"
  };

  const MAP_AR = {
    "General Security Concepts": "مفاهيم الأمن العامة",
    "Threats, Vulnerabilities & Mitigations": "التهديدات والثغرات وطرق الحماية",
    "Security Architecture": "هندسة وبنية الأمن",
    "Security Operations": "العمليات الأمنية (IAM و SIEM)",
    "Security Program Management & Oversight": "إدارة برامج الأمن والحوكمة (GRC)",
    "Saudi GRC: NCA ECC, PDPL & ISO 27001": "الـ GRC السعودي: NCA و PDPL و ISO و SAP",
    "Security Controls & The CIA Triad": "ضوابط الأمن وثالوث CIA",
    "Change Management & Cryptography Basics": "إدارة التغيير وأساسيات التشفير",
    "Threat Actors & Social Engineering": "الجهات المهاجمة والهندسة الاجتماعية",
    "Vulnerabilities, Malware & Mitigations": "الثغرات والبرمجيات الخبيثة والحماية",
    "Cloud, Network Segmentation & Infrastructure": "السحابة وتقسيم الشبكة والبنية التحتية",
    "Resilience, Recovery & Continuity Metrics": "المرونة واستمرارية الأعمال (RTO/RPO)",
    "IAM, Privileged Access & Monitoring": "إدارة الهوية والصلاحيات والمراقبة",
    "Vulnerability Management & Incident Response": "إدارة الثغرات والاستجابة للحوادث",
    "Governance Hierarchy & Risk Management": "الحوكمة وإدارة المخاطر",
    "Third-Party Risk, Compliance & Audits": "مخاطر الموردين والامتثال والتدقيق",
    "Saudi NCA Essential Cybersecurity Controls (ECC)": "الضوابط الأساسية للأمن السيبراني NCA",
    "Saudi PDPL Privacy Law, SAMA CSF & ISO 27001": "نظام PDPL وإطار ساما و ISO 27001",
    "SAP GRC, Access Control & SoD in Enterprise Markets": "منظومة SAP GRC وفصل المهام SoD"
  };

  const Enh = {
    localVideoUrl: null,
    activeMediaTab: "yt",
    ivCat: "ALL",
    observer: null,

    boot() {
      if (!window.App || !App.state) return;
      if (!App.state.lang) App.state.lang = "ar";
      if (!App.state.lessonVideos) App.state.lessonVideos = {};
      if (!App.state.pdplStatus) App.state.pdplStatus = { p1: true, p2: true, p3: true };
      if (!App.state.ropa) App.state.ropa = [
        { id: 1, activity: "Employee HR Onboarding", data: "National ID, IBAN, Mobile", basis: "Contract / Legal Obligation", retention: "5 Years Post-Exit", transfer: "Inside KSA Only" },
        { id: 2, activity: "Customer Support Portal", data: "Name, Email, Account No.", basis: "Contract & Consent", retention: "3 Years", transfer: "NCA-Compliant Cloud KSA" }
      ];
      if (!App.state.practicedInterviews) App.state.practicedInterviews = [];

      // Mobile drawer backdrop + smart toggle
      if (!document.getElementById("mobile-backdrop")) {
        const bd = document.createElement("div");
        bd.id = "mobile-backdrop";
        bd.onclick = () => document.body.classList.remove("mobile-nav-open");
        document.body.appendChild(bd);
      }
      const sbBtn = document.getElementById("btn-sidebar");
      if (sbBtn) {
        sbBtn.onclick = () => {
          if (window.innerWidth <= 860) document.body.classList.toggle("mobile-nav-open");
          else document.body.classList.toggle("sidebar-collapsed");
        };
      }

      // Language toggle button
      const topRight = document.querySelector(".topbar-right");
      if (topRight && !document.getElementById("btn-lang")) {
        const langBtn = document.createElement("button");
        langBtn.id = "btn-lang";
        langBtn.className = "icon-btn no-i18n";
        langBtn.onclick = () => this.toggleLang();
        topRight.insertBefore(langBtn, topRight.firstChild);
      }

      // Add Interview Prep & Video Sources to sidebar
      const navMenu = document.querySelector(".nav-menu");
      const settingsBtn = navMenu && navMenu.querySelector('[data-view="settings"]');
      if (navMenu && settingsBtn) {
        if (!navMenu.querySelector('[data-view="interviews"]')) {
          const ivBtn = document.createElement("button");
          ivBtn.className = "nav-item";
          ivBtn.dataset.view = "interviews";
          ivBtn.innerHTML = '<span>💼</span> GRC Interview Prep';
          ivBtn.addEventListener("click", () => App.navigate("interviews"));
          navMenu.insertBefore(ivBtn, settingsBtn);
        }
        if (!navMenu.querySelector('[data-view="resources"]')) {
          const resBtn = document.createElement("button");
          resBtn.className = "nav-item";
          resBtn.dataset.view = "resources";
          resBtn.innerHTML = '<span>🎬</span> Video &amp; Elite Sources';
          resBtn.addEventListener("click", () => App.navigate("resources"));
          navMenu.insertBefore(resBtn, settingsBtn);
        }
      }

      // Wire Global ع Button
      const arBtn = document.getElementById("btn-ar-peek");
      if (arBtn) {
        arBtn.onclick = () => {
          App.state.arPeek = !App.state.arPeek;
          App.applyPrefs();
          App.save();
          this.decorateArabicHints();
          App.toast(App.state.arPeek ? "✅ تم إظهار التلميحات العربية" : "تم إخفاء التلميحات العربية");
        };
      }

      // Mount Ultra-Compact Final Fusion Signature (#7 + #23 + #27, zero browser tooltip)
      this.mountSignature();

      // Observe content updates for global Arabic inline hints
      const content = document.getElementById("content");
      if (content && !this.observer) {
        this.observer = new MutationObserver(() => this.decorateArabicHints());
        this.observer.observe(content, { childList: true, subtree: true });
      }

      this.applyI18n();
      this.decorateArabicHints();
    },

    mountSignature() {
      const wrap = document.getElementById("main-wrap");
      if (!wrap) return;
      let f = document.getElementById("app-footer");
      if (!f) {
        f = document.createElement("footer");
        f.id = "app-footer";
        f.className = "app-footer no-i18n no-print";
        f.dir = "ltr";
        wrap.appendChild(f);
      }
      const INNER = '<span class="st">✦</span><span class="v">[VERIFIED]</span><span>created by</span><strong>FAISAL RAKAN</strong><span class="st">✦</span>';
      const SIGS = [
        { label: "Fusion #7+#23+#27", html: `<div class="sig-fx sig-fusion">${INNER}</div>` },
        { label: "#7 Redacted",       html: `<div class="sig-fx sig-m7">${INNER}</div>` },
        { label: "#23 Verified Pill", html: `<div class="sig-fx sig-m23">${INNER}</div>` },
        { label: "#27 Live Border",   html: `<div class="sig-fx sig-m27">${INNER}</div>` }
      ];
      let idx = Number(localStorage.getItem("fr_final_sig_idx") || 0);
      if (idx < 0 || idx >= SIGS.length) idx = 0;
      const draw = () => { f.innerHTML = `<div class="sig-wrap">${SIGS[idx].html}</div>`; };
      f.onclick = () => {
        idx = (idx + 1) % SIGS.length;
        localStorage.setItem("fr_final_sig_idx", String(idx));
        draw();
      };
      draw();
    },

    toggleLang() {
      App.state.lang = App.state.lang === "ar" ? "en" : "ar";
      App.save();
      this.applyDirection();
      if (App.view === "lesson" && App.activeLessonId) App.openLesson(App.activeLessonId);
      else App.navigate(App.view);
      App.toast(App.state.lang === "ar" ? "تم تفعيل الواجهة العربية" : "English Interface Activated");
    },

    applyDirection() {
      const isAr = (App.state?.lang || "ar") === "ar";
      document.documentElement.dir = isAr ? "rtl" : "ltr";
      document.documentElement.lang = isAr ? "ar" : "en";
      const btn = document.getElementById("btn-lang");
      if (btn) btn.textContent = isAr ? "EN" : "عربي";
    },

    translateText(raw) {
      const trimmed = raw.trim();
      if (!trimmed) return raw;
      if (UI_AR[trimmed]) return raw.replace(trimmed, UI_AR[trimmed]);
      for (const [rx, rep] of UI_AR_REGEX) {
        if (rx.test(trimmed)) return raw.replace(trimmed, trimmed.replace(rx, rep));
      }
      return raw;
    },

    applyI18n() {
      this.applyDirection();
      const isAr = (App.state?.lang || "ar") === "ar";
      const skip = ".lesson-article, .quiz-opt, #pop-full, #pop-desc, #pop-term, #pol-output, .cert-sheet, .no-i18n";
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const p = node.parentElement;
        if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.closest(skip)) continue;
        if (node._enText === undefined) node._enText = node.nodeValue;
        node.nodeValue = isAr ? this.translateText(node._enText) : node._enText;
      }
      document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(el => {
        if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
        el.placeholder = isAr ? (PLACEHOLDER_AR[el.dataset.enPh] || el.dataset.enPh) : el.dataset.enPh;
      });
    },

    decorateArabicHints() {
      const content = document.getElementById("content");
      if (!content || !window.App) return;
      if (this.observer) this.observer.disconnect();

      content.querySelectorAll("strong, h2").forEach(el => {
        if (el.dataset.arMapDone || el.closest(".lesson-article") || el.closest(".no-i18n")) return;
        const txt = el.textContent;
        for (const [en, ar] of Object.entries(MAP_AR)) {
          if (txt.includes(en)) {
            const tag = document.createElement("span");
            tag.className = "ar-inline no-i18n";
            tag.textContent = ar;
            el.appendChild(tag);
            el.dataset.arMapDone = "1";
            break;
          }
        }
      });

      if (typeof App.annotateTerms === "function") {
        const targets = [
          ...content.querySelectorAll("#lesson-quiz-box strong"),
          ...(App.view === "exam" ? content.querySelectorAll(".card h3, .card p strong") : []),
          ...(App.view === "mistakes" ? content.querySelectorAll(".card p strong") : [])
        ];
        targets.forEach(el => {
          if (el.dataset.arTermDone || el.querySelector(".ar-inline")) return;
          el.innerHTML = App.annotateTerms(el.innerHTML);
          el.dataset.arTermDone = "1";
        });
      }

      const btn = document.getElementById("btn-ar-peek");
      if (btn && App.state) {
        btn.classList.toggle("active-toggle", !!App.state.arPeek);
        btn.textContent = App.state.arPeek ? "ع ✓" : "ع";
      }
      const sumBody = document.getElementById("ar-sum-body");
      if (sumBody && App.state) sumBody.classList.toggle("hidden", !App.state.arPeek);

      if (this.observer) this.observer.observe(content, { childList: true, subtree: true });
    },

    parseYouTube(input) {
      const s = (input || "").trim();
      if (!s) return null;
      const listMatch = s.match(/[?&]list=([a-zA-Z0-9_-]+)/);
      const vidMatch = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/) || (/^[a-zA-Z0-9_-]{11}$/.test(s) ? [null, s] : null);
      if (vidMatch) return { embed: `https://www.youtube.com/embed/${vidMatch[1]}${listMatch ? `?list=${listMatch[1]}` : ""}`, watch: `https://www.youtube.com/watch?v=${vidMatch[1]}` };
      if (listMatch) return { embed: `https://www.youtube.com/embed/videoseries?list=${listMatch[1]}`, watch: `https://www.youtube.com/playlist?list=${listMatch[1]}` };
      return null;
    },

    injectLessonExtras(lessonId) {
      const bodyEl = document.getElementById("lesson-body");
      if (!bodyEl) return;
      const isAr = (App.state?.lang || "ar") === "ar";
      const res = LESSON_RESOURCES[lessonId] || { ytQuery: "Professor Messer SY0-701", extra: [] };
      const savedUrl = (App.state.lessonVideos || {})[lessonId] || "";
      const parsed = this.parseYouTube(savedUrl);
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(res.ytQuery)}`;

      const mediaCard = document.createElement("div");
      mediaCard.className = "card media-card no-print no-i18n";
      mediaCard.dir = isAr ? "rtl" : "ltr";
      mediaCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <strong>🎬 ${isAr ? "مشغّل الفيديو المزدوج ومصادر هذا الدرس" : "Dual Video Player & Lesson Sources"}</strong>
          <div class="media-tabs">
            <button class="btn btn-sm ${this.activeMediaTab==='yt'?'btn-primary':''}" id="mtab-yt">▶️ ${isAr ? "يوتيوب" : "YouTube"}</button>
            <button class="btn btn-sm ${this.activeMediaTab==='local'?'btn-primary':''}" id="mtab-local">💾 ${isAr ? "أوفلاين" : "Offline File"}</button>
          </div>
        </div>
        <div id="mpanel-yt" class="${this.activeMediaTab==='yt'?'':'hidden'}">
          <div class="source-chips">
            <a class="source-chip" href="${ytSearchUrl}" target="_blank" rel="noopener">🔍 ${isAr ? "فتح شرح الدرس في يوتيوب" : "Open Lesson on YouTube"} ↗</a>
            ${res.extra.map(x => `<a class="source-chip" href="${x.url}" target="_blank" rel="noopener">⭐ ${x.label} ↗</a>`).join("")}
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <input type="text" id="yt-url-input" dir="ltr" style="flex:1;min-width:200px" value="${savedUrl}" placeholder="${isAr ? "الصق رابط فيديو يوتيوب لتضمينه وحفظه هنا..." : "Paste YouTube URL to embed & save..."}" />
            <button class="btn btn-primary btn-sm" id="btn-yt-save">${isAr ? "تضمين وحفظ" : "Embed"}</button>
            ${savedUrl ? `<button class="btn btn-sm" id="btn-yt-clear">${isAr ? "مسح" : "Clear"}</button>` : ""}
          </div>
          ${parsed ? `<div class="video-frame-wrap"><iframe src="${parsed.embed}" title="Lesson Video" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div style="margin-top:6px;font-size:12px;color:var(--muted)"><a href="${parsed.watch}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600">${isAr ? "افتح الفيديو مباشرة في يوتيوب ↗" : "Open on YouTube ↗"}</a></div>` : ""}
        </div>
        <div id="mpanel-local" class="${this.activeMediaTab==='local'?'':'hidden'}">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button class="btn btn-primary btn-sm" id="btn-pick-local">📂 ${isAr ? "اختر فيديو من جهازك (MP4 / MOV)" : "Pick Local Video"}</button>
            <input type="file" id="local-video-input" accept="video/*" style="display:none" />
            <span id="local-video-name" style="font-size:12px;color:var(--muted)">${isAr ? "تشغيل أوفلاين بالكامل" : "100% offline playback"}</span>
          </div>
          <div id="local-player-container" class="hidden">
            <div class="video-frame-wrap"><video id="local-video-el" controls playsinline></video></div>
            <div class="video-controls-bar">
              <div class="speed-group">${[1, 1.25, 1.5, 2].map(sp => `<button class="mini-btn" data-sp="${sp}">${sp}x</button>`).join("")}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <button class="btn btn-sm" id="btn-stamp-note">⏱️ ${isAr ? "أضف التوقيت" : "Stamp Time"}</button>
                <button class="btn btn-sm" id="btn-pip">📺 PiP</button>
              </div>
            </div>
          </div>
        </div>
      `;
      bodyEl.parentNode.insertBefore(mediaCard, bodyEl);

      document.getElementById("mtab-yt").onclick = () => { this.activeMediaTab = "yt"; App.openLesson(lessonId); };
      document.getElementById("mtab-local").onclick = () => { this.activeMediaTab = "local"; App.openLesson(lessonId); };
      const saveBtn = document.getElementById("btn-yt-save");
      if (saveBtn) saveBtn.onclick = () => {
        const val = document.getElementById("yt-url-input").value.trim();
        if (!this.parseYouTube(val)) return App.toast(isAr ? "الرابط غير صالح" : "Invalid URL");
        App.state.lessonVideos[lessonId] = val; App.save(); App.openLesson(lessonId);
      };
      const clrBtn = document.getElementById("btn-yt-clear");
      if (clrBtn) clrBtn.onclick = () => { delete App.state.lessonVideos[lessonId]; App.save(); App.openLesson(lessonId); };

      const pickBtn = document.getElementById("btn-pick-local");
      const fileInput = document.getElementById("local-video-input");
      if (pickBtn && fileInput) {
        pickBtn.onclick = () => fileInput.click();
        fileInput.onchange = (e) => {
          const f = e.target.files[0]; if (!f) return;
          if (this.localVideoUrl) URL.revokeObjectURL(this.localVideoUrl);
          this.localVideoUrl = URL.createObjectURL(f);
          const vid = document.getElementById("local-video-el");
          vid.src = this.localVideoUrl;
          document.getElementById("local-video-name").textContent = "🎞️ " + f.name;
          document.getElementById("local-player-container").classList.remove("hidden");
          vid.play().catch(() => {});
        };
      }
      mediaCard.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => {
        const vid = document.getElementById("local-video-el");
        if (vid) { vid.playbackRate = Number(b.dataset.sp); App.toast(b.dataset.sp + "x"); }
      });
      const stampBtn = document.getElementById("btn-stamp-note");
      if (stampBtn) stampBtn.onclick = () => {
        const vid = document.getElementById("local-video-el"), noteEl = document.getElementById("lesson-note");
        if (!vid || !noteEl) return;
        const m = String(Math.floor(vid.currentTime / 60)).padStart(2, "0");
        const s = String(Math.floor(vid.currentTime % 60)).padStart(2, "0");
        noteEl.value = (noteEl.value ? noteEl.value + "\n" : "") + `[${m}:${s}] `;
        App.state.notes[lessonId] = noteEl.value; App.save();
        App.toast(`[${m}:${s}]`);
      };
      const pipBtn = document.getElementById("btn-pip");
      if (pipBtn) pipBtn.onclick = async () => {
        const vid = document.getElementById("local-video-el");
        try { if (vid && document.pictureInPictureEnabled) await vid.requestPictureInPicture(); } catch {}
      };

      const arSum = ARABIC_LESSON_SUMMARIES[lessonId];
      if (arSum) {
        const sumCard = document.createElement("div");
        sumCard.className = "ar-summary-card no-i18n";
        sumCard.innerHTML = `
          <div class="ar-summary-head" id="ar-sum-toggle">
            <strong>📖 ${arSum.title}</strong>
            <span class="badge">${isAr ? "إخفاء / إظهار" : "Show / Hide"}</span>
          </div>
          <div class="ar-summary-body ${App.state.arPeek || isAr ? "" : "hidden"}" id="ar-sum-body">
            <ul>${arSum.points.map(p => `<li>${p}</li>`).join("")}</ul>
          </div>
        `;
        bodyEl.parentNode.insertBefore(sumCard, bodyEl);
        document.getElementById("ar-sum-toggle").onclick = () => document.getElementById("ar-sum-body").classList.toggle("hidden");
      }
    },

    // ===== PDPL Checklist & RoPA Builder (Tab 3 in GRC Workspace) =====
    calcPdplScore() {
      const checks = window.PDPL_CHECKS || [];
      if (!checks.length) return 0;
      const done = checks.filter(c => (App.state.pdplStatus || {})[c.id]).length;
      return Math.round((done / checks.length) * 100);
    },

    renderPdplLab() {
      const isAr = (App.state?.lang || "ar") === "ar";
      const checks = window.PDPL_CHECKS || [];
      const ropa = App.state.ropa || [];
      const score = this.calcPdplScore();

      document.getElementById("grc-stage").innerHTML = `
        <div class="card no-i18n">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <h3 style="margin:0">${isAr ? "قائمة امتثال نظام حماية البيانات الشخصية (PDPL - سدايا):" : "Saudi PDPL Compliance Readiness:"} <span style="color:var(--accent)">${score}%</span></h3>
            <span class="badge badge-green">${checks.filter(c => (App.state.pdplStatus||{})[c.id]).length} / ${checks.length}</span>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>${isAr ? "مطبّق" : "Done"}</th><th>${isAr ? "المجال" : "Area"}</th><th>${isAr ? "متطلب نظام PDPL" : "PDPL Requirement"}</th></tr></thead>
            <tbody>
              ${checks.map(c => {
                const ok = !!(App.state.pdplStatus || {})[c.id];
                return `<tr>
                  <td><input type="checkbox" ${ok ? "checked" : ""} onchange="window.Enh.togglePdpl('${c.id}', this.checked)" style="width:18px;height:18px;cursor:pointer" /></td>
                  <td><span class="badge">${c.area}</span></td>
                  <td><strong>${isAr ? c.ar : c.req}</strong><div style="font-size:12px;color:var(--muted)">${isAr ? c.req : c.ar}</div></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table></div>
        </div>

        <div class="card no-i18n">
          <h3 style="margin-top:0">📋 ${isAr ? "باني سجل أنشطة المعالجة (RoPA)" : "Record of Processing Activities (RoPA) Builder"}</h3>
          <div class="form-grid">
            <input type="text" id="rp-act" placeholder="${isAr ? "النشاط (مثلاً: بوابة التوظيف)" : "Processing Activity"}" />
            <input type="text" id="rp-dat" placeholder="${isAr ? "البيانات (الهوية، الجوال، السيرة)" : "Data Categories"}" />
            <select id="rp-bas"><option>Explicit Consent</option><option>Contractual Obligation</option><option>Legal Obligation</option><option>Legitimate Interest</option></select>
            <input type="text" id="rp-ret" placeholder="${isAr ? "مدة الحفظ (مثلاً: 3 سنوات)" : "Retention Period"}" />
            <input type="text" id="rp-tr" placeholder="${isAr ? "موقع الاستضافة / النقل" : "Storage / Transfer Location"}" />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <button class="btn btn-primary btn-sm" onclick="window.Enh.addRopa()">${isAr ? "إضافة لسجل RoPA" : "Add to RoPA"}</button>
            <button class="btn btn-sm" onclick="window.Enh.exportRopaCSV()">⬇️ ${isAr ? "تصدير RoPA (CSV)" : "Export RoPA CSV"}</button>
          </div>
          <div class="table-wrap"><table>
            <thead><tr><th>${isAr ? "النشاط" : "Activity"}</th><th>${isAr ? "البيانات" : "Data"}</th><th>${isAr ? "المسوغ" : "Lawful Basis"}</th><th>${isAr ? "الحفظ" : "Retention"}</th><th>${isAr ? "النقل" : "Transfer"}</th><th></th></tr></thead>
            <tbody>
              ${ropa.map(r => `<tr><td><strong>${r.activity}</strong></td><td>${r.data}</td><td><span class="badge">${r.basis}</span></td><td>${r.retention}</td><td>${r.transfer}</td><td><button class="mini-btn" onclick="window.Enh.delRopa(${r.id})">✕</button></td></tr>`).join("")}
            </tbody>
          </table></div>
        </div>
      `;
    },

    togglePdpl(id, val) {
      if (!App.state.pdplStatus) App.state.pdplStatus = {};
      App.state.pdplStatus[id] = val;
      if (val) App.addXP(5);
      App.save();
      App.renderGrcWorkspace();
    },

    addRopa() {
      const activity = document.getElementById("rp-act").value.trim();
      const data = document.getElementById("rp-dat").value.trim();
      if (!activity || !data) return App.toast("أدخل النشاط ونوع البيانات");
      if (!App.state.ropa) App.state.ropa = [];
      App.state.ropa.push({
        id: Date.now(), activity, data,
        basis: document.getElementById("rp-bas").value,
        retention: document.getElementById("rp-ret").value.trim() || "3 Years",
        transfer: document.getElementById("rp-tr").value.trim() || "Inside KSA"
      });
      App.addXP(15); App.save(); this.renderPdplLab();
    },

    delRopa(id) { App.state.ropa = (App.state.ropa || []).filter(r => r.id !== id); App.save(); this.renderPdplLab(); },

    exportRopaCSV() {
      const rows = [["Activity", "Personal Data", "Lawful Basis", "Retention", "Transfer"], ...(App.state.ropa || []).map(r => [r.activity, r.data, r.basis, r.retention, r.transfer])];
      App.downloadCSV("PDPL_RoPA_Register.csv", rows);
    },

    // ===== Saudi GRC Interview Simulator (35 Real Questions) =====
    renderInterviewsView() {
      const isAr = (App.state?.lang || "ar") === "ar";
      const bank = window.INTERVIEW_BANK || [];
      const practiced = App.state.practicedInterviews || [];
      const list = this.ivCat === "ALL" ? bank : bank.filter(q => q.cat === this.ivCat);
      const cats = [
        ["ALL", isAr ? `الكل (${bank.length})` : `All (${bank.length})`],
        ["NCA", "NCA ECC & CCC"],
        ["PDPL", "SDAIA PDPL"],
        ["ISO_SAMA", "ISO 27001 & SAMA"],
        ["RISK", isAr ? "المخاطر وSecurity+" : "Risk & Sec+"],
        ["SAP", "SAP GRC & SoD"]
      ];

      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n">
          <div>
            <h1>💼 ${isAr ? "محاكي مقابلات الـ GRC في السوق السعودي" : "Saudi GRC Job Interview Simulator"}</h1>
            <p>${isAr ? "أهم 35 سؤالاً تُسأل فعلياً في مقابلات شركات وهيئات الرياض مع الإجابة النموذجية بالإنجليزي والعربي." : "35 real Riyadh GRC interview questions with concise English & Arabic model answers."}</p>
          </div>
          <span class="badge badge-green">${practiced.length} / ${bank.length} ${isAr ? "متقن" : "Practiced"}</span>
        </div>
        <div class="tabs no-i18n">
          ${cats.map(([k, lbl]) => `<button class="tab-btn ${this.ivCat===k?'active':''}" onclick="window.Enh.ivCat='${k}';window.Enh.renderInterviewsView()">${lbl}</button>`).join("")}
        </div>
        ${list.map((item, idx) => {
          const done = practiced.includes(item.id);
          return `<div class="card iv-card no-i18n">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <span class="badge">${item.cat} • Q${idx + 1}</span>
              <div style="display:flex;gap:6px">
                <button class="mini-btn" onclick="App.speak('${item.q.replace(/'/g, "")}')">🔊</button>
                <button class="mini-btn" onclick="window.Enh.toggleIvDone('${item.id}')">${done ? (isAr ? "✅ متقن" : "✅ Mastered") : (isAr ? "☆ تحديد كمتقن" : "☆ Mark Ready")}</button>
              </div>
            </div>
            <p dir="ltr" style="margin:4px 0 10px;font-weight:700;font-size:15px">${item.q}</p>
            <button class="btn btn-sm" onclick="document.getElementById('iva-${item.id}').classList.toggle('hidden')">${isAr ? "👁️ إظهار / إخفاء الإجابة النموذجية" : "👁️ Show / Hide Model Answer"}</button>
            <div id="iva-${item.id}" class="iv-ans hidden">
              <div dir="ltr">${item.en}</div>
              <div class="iv-ar">${item.ar}</div>
            </div>
          </div>`;
        }).join("")}
      `;
    },

    toggleIvDone(id) {
      if (!App.state.practicedInterviews) App.state.practicedInterviews = [];
      const i = App.state.practicedInterviews.indexOf(id);
      if (i >= 0) App.state.practicedInterviews.splice(i, 1);
      else { App.state.practicedInterviews.push(id); App.addXP(10); }
      App.save();
      this.renderInterviewsView();
    },

    renderResourcesView() {
      const isAr = (App.state?.lang || "ar") === "ar";
      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n">
          <div>
            <h1>🎬 ${isAr ? "مكتبة النخبة: مصادر الفيديو والأنظمة الرسمية" : "Elite Video & Regulatory Resources Library"}</h1>
            <p>${isAr ? "أقوى المصادر العالمية والسعودية المختارة بعناية — التزم بها فقط لتصل للنتيجة بدون تشتت." : "Curated #1 global and Saudi official sources."}</p>
          </div>
        </div>
        ${ELITE_SOURCES.map(sec => `
          <div class="card no-i18n">
            <h3 style="margin-top:0">${isAr ? sec.catAr : sec.catEn}</h3>
            <div class="resource-card-list">
              ${sec.items.map(it => `
                <div class="resource-row">
                  <div><strong>${it.name}</strong><div style="font-size:13px;color:var(--muted)">${isAr ? it.roleAr : it.roleEn}</div></div>
                  <a class="btn btn-primary btn-sm" href="${it.url}" target="_blank" rel="noopener" style="text-decoration:none">${isAr ? "فتح المصدر ↗" : "Open ↗"}</a>
                </div>
              `).join("")}
            </div>
          </div>
        `).join("")}
      `;
    }
  };

  window.Enh = Enh;

  if (window.App) {
    const origInit = App.init.bind(App);
    App.init = function () { origInit(); Enh.boot(); };

    const origNavigate = App.navigate.bind(App);
    App.navigate = function (view) {
      document.body.classList.remove("mobile-nav-open");
      if (view === "resources" || view === "interviews") {
        this.view = view;
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
        if (view === "resources") Enh.renderResourcesView();
        else Enh.renderInterviewsView();
        Enh.applyI18n();
        return;
      }
      origNavigate(view);
      Enh.applyI18n();
      Enh.decorateArabicHints();
    };

    const origOpenLesson = App.openLesson.bind(App);
    App.openLesson = function (lessonId) {
      document.body.classList.remove("mobile-nav-open");
      origOpenLesson(lessonId);
      Enh.injectLessonExtras(lessonId);
      Enh.applyI18n();
      Enh.decorateArabicHints();
    };

    // Upgrade GRC Workspace with PDPL & RoPA Tab
    App.renderGrcWorkspace = function () {
      const isAr = (App.state?.lang || "ar") === "ar";
      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n">
          <div>
            <h1>${isAr ? "مساحة عمل الـ GRC التطبيقية" : "GRC Practical Workspace"}</h1>
            <p>${isAr ? "سجل المخاطر ومصفوفة 5×5 + تقييم NCA ECC + قائمة امتثال PDPL وباني سجل RoPA." : "Risk Register & 5x5 Matrix, NCA ECC Gap Assessment, and Saudi PDPL + RoPA Builder."}</p>
          </div>
        </div>
        <div class="tabs no-i18n">
          <button class="tab-btn ${this.activeGrcTab==='risk'?'active':''}" onclick="App.activeGrcTab='risk';App.renderGrcWorkspace()">🛡️ ${isAr ? "سجل المخاطر 5×5" : "Risk Register"}</button>
          <button class="tab-btn ${this.activeGrcTab==='nca'?'active':''}" onclick="App.activeGrcTab='nca';App.renderGrcWorkspace()">🇸🇦 NCA ECC (${this.calcNcaScore()}%)</button>
          <button class="tab-btn ${this.activeGrcTab==='pdpl'?'active':''}" onclick="App.activeGrcTab='pdpl';App.renderGrcWorkspace()">⚖️ PDPL &amp; RoPA (${Enh.calcPdplScore()}%)</button>
        </div>
        <div id="grc-stage"></div>
      `;
      if (this.activeGrcTab === "risk") this.renderRiskRegister();
      else if (this.activeGrcTab === "nca") this.renderNcaLab();
      else Enh.renderPdplLab();
      Enh.applyI18n();
    };

    // Upgrade Exam Simulator selector for 100-question bank
    const origRenderExam = App.renderExam.bind(App);
    App.renderExam = function () {
      origRenderExam();
      const cnt = document.getElementById("ex-cnt");
      if (cnt) {
        const isAr = (App.state?.lang || "ar") === "ar";
        cnt.innerHTML = `
          <option value="10">${isAr ? "10 أسئلة (تمرين سريع — 12 دقيقة)" : "10 Questions (Quick Drill — 12m)"}</option>
          <option value="25" selected>${isAr ? "25 سؤالاً (جلسة مركّزة — 30 دقيقة)" : "25 Questions (Focused — 30m)"}</option>
          <option value="50">${isAr ? "50 سؤالاً (نصف اختبار — 60 دقيقة)" : "50 Questions (Half Exam — 60m)"}</option>
          <option value="90">${isAr ? "90 سؤالاً (محاكاة Security+ الحقيقية — 90 دقيقة)" : "90 Questions (Real SY0-701 Sim — 90m)"}</option>
          <option value="100">${isAr ? "كامل البنك (100 سؤال)" : "Full Bank (100 Questions)"}</option>
        `;
      }
      Enh.applyI18n();
      Enh.decorateArabicHints();
    };

    [
      "renderDashboard", "renderCurriculum", "renderAcronyms", "renderFlashcards",
      "renderPBQ", "renderPbqControls", "renderPbqAttacks", "renderPbqIR",
      "renderRiskRegister", "renderNcaLab", "renderPolicyGen",
      "renderActiveExam", "renderExamResults", "renderMistakes",
      "renderRoadmap", "renderCertificates", "renderSettings", "renderSidebarStats"
    ].forEach(fn => {
      if (typeof App[fn] === "function") {
        const orig = App[fn].bind(App);
        App[fn] = function (...args) {
          const r = orig(...args);
          Enh.applyI18n();
          Enh.decorateArabicHints();
          return r;
        };
      }
    });
  }
})();

if (window.Enh) {
  window.Enh.mountSignature = function () {
    const wrap = document.getElementById("main-wrap");
    if (!wrap) return;
    let f = document.getElementById("app-footer");
    if (!f) {
      f = document.createElement("footer");
      f.id = "app-footer";
      f.className = "app-footer no-i18n no-print";
      f.dir = "ltr";
      wrap.appendChild(f);
    }

    const SHIELD = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z"/></svg>';
    const CHECK  = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

    f.innerHTML = `<div class="f7-sig" id="f7-sig-el">${SHIELD}<span class="vp"><span class="dot"></span>[VERIFIED]</span><span class="cb">created by</span><span class="nm" data-scramble="FAISAL RAKAN"><i class="lbeam"></i><span class="txt">FAISAL RAKAN</span></span>${CHECK}</div>`;

    const el = document.getElementById("f7-sig-el");
    const nm = el.querySelector(".nm");
    const txt = el.querySelector(".txt");
    const CHARS = "ABCDEF0123456789#$%@";

    function runScramble() {
      if (nm.dataset.busy === "1") return;
      nm.dataset.busy = "1";
      const target = nm.dataset.scramble;
      let iter = 0;
      const iv = setInterval(() => {
        txt.textContent = target.split("").map((ch, idx) =>
          ch === " " ? " " : (idx < iter ? target[idx] : CHARS[Math.floor(Math.random() * CHARS.length)])
        ).join("");
        iter += 0.55;
        if (iter >= target.length) {
          clearInterval(iv);
          txt.textContent = target;
          setTimeout(() => { nm.dataset.busy = "0"; }, 350);
        }
      }, 26);
    }

    el.addEventListener("mouseenter", runScramble);
    f.onclick = function () {
      const opened = el.classList.toggle("is-open");
      if (opened) runScramble();
    };
  };
}

if (window.Enh) {
  window.Enh.mountSignature = function () {
    const wrap = document.getElementById("main-wrap");
    if (!wrap) return;
    let f = document.getElementById("app-footer");
    if (!f) {
      f = document.createElement("footer");
      f.id = "app-footer";
      f.className = "app-footer no-i18n no-print";
      f.dir = "ltr";
      wrap.appendChild(f);
    }

    const SHIELD = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z"/></svg>';
    const CHECK  = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

    f.innerHTML = `<div class="f7-sig" id="f7-sig-el">${SHIELD}<span class="vp"><span class="dot"></span>[VERIFIED]</span><span class="cb">created by</span><span class="nm" data-scramble="FAISAL RAKAN"><i class="lbeam"></i><span class="txt">FAISAL RAKAN</span></span>${CHECK}</div>`;

    const el = document.getElementById("f7-sig-el");
    const nm = el.querySelector(".nm");
    const txt = el.querySelector(".txt");
    const CHARS = "ABCDEF0123456789#$%@";

    function runScramble() {
      if (nm.dataset.busy === "1") return;
      nm.dataset.busy = "1";
      const target = nm.dataset.scramble;
      let iter = 0;
      const iv = setInterval(() => {
        txt.textContent = target.split("").map((ch, idx) =>
          ch === " " ? " " : (idx < iter ? target[idx] : CHARS[Math.floor(Math.random() * CHARS.length)])
        ).join("");
        iter += 0.55;
        if (iter >= target.length) {
          clearInterval(iv);
          txt.textContent = target;
          setTimeout(() => { nm.dataset.busy = "0"; }, 350);
        }
      }, 26);
    }

    el.addEventListener("mouseenter", runScramble);
    f.onclick = function () {
      const opened = el.classList.toggle("is-open");
      if (opened) runScramble();
    };
  };
}
