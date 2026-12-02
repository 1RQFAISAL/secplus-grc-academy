(function () {
  const DAILY_QUOTES = [
    { q: "كل ساعة تدرسها اليوم في مجال GRC وSecurity+ تشتري لك بها سنوات من الاستقرار الوظيفي والراتب العالي.", tag: "استثمار ذكي" },
    { q: "السوق السعودي لا يبحث عمّن يحفظ الشرائح، بل عمّن يفهم NCA ECC وPDPL ويدير المخاطر بثقة — وهذا بالضبط ما تبنيه الآن.", tag: "ميزة تنافسية" },
    { q: "الالتزام الهادئ بـ 45 دقيقة يومياً يهزم الحماس المؤقت الذي ينطفئ بعد أسبوع.", tag: "قوة الاستمرارية" },
    { q: "الشهادة تفتح لك باب المقابلة، والفهم العملي لسجل المخاطر والتدقيق يجعلك توقّع العرض الوظيفي.", tag: "قاعدة التوظيف" },
    { q: "أنت لا تذاكر لاجتياز اختبار فقط؛ أنت تبني هوية مهنية جديدة تضعك في قلب التحول الرقمي لرؤية 2030.", tag: "رؤية بعيدة" },
    { q: "أغلب المتقدمين يكتبون Security+ في السيرة بلا تطبيق؛ أما أنت فلديك سجل مخاطر وتقرير فجوات وسياسات جاهزة للعرض.", tag: "فرق واضح" },
    { q: "مجال GRC يجمع بين التقنية والإدارة والقيادة — كل خطوة فيه تقرّبك من مناصب القرار.", tag: "سقف مفتوح" },
    { q: "صعوبة المصطلحات الإنجليزية في البداية طبيعية جداً؛ بعد 30 يوماً ستقرأ وثائق NCA وISO بسلاسة.", tag: "تقدّم تراكمي" },
    { q: "فارق الراتب بين وظيفة تشغيلية عامة وأخصائي GRC يغطي تكلفة شهاداتك في أول شهرين فقط.", tag: "عائد فوري" },
    { q: "الجمع بين لغة إنجليزية مهنية + فهم أطر NCA وPDPL + أساس Security+ تركيبة نادرة ومطلوبة يومياً في الرياض.", tag: "ندرة في السوق" },
    { q: "اليوم الذي تشعر فيه بالتعب وتقرأ فيه فصلاً واحداً أو 10 بطاقات هو اليوم الذي يصنع الفرق عن البقية.", tag: "انضباط" },
    { q: "في عالم الأمن السيبراني، التوثيق والامتثال وإدارة المخاطر هي العمود الفقري الذي لا تستغني عنه أي جهة حكومية أو بنك.", tag: "أمان وظيفي" },
    { q: "تذكّر أن برنامج هدف يعوّضك عن تكاليف الشهادات المعتمدة؛ العائق المالي لم يعد عذراً.", tag: "فرصة متاحة" },
    { q: "كل خطأ يظهر في بنك الأخطاء اليوم هو سؤال مضمون النجاح في اختبار CompTIA الحقيقي.", tag: "تعلّم ذكي" },
    { q: "إتقانك لمفاهيم فصل المهام SoD وSAP GRC يرفع قيمتك السوقية فوق المنافسين بدرجة كاملة.", tag: "تخصص نادر" }
  ];

  const DAILY_BENEFITS = [
    { title: "طلب إلزامي بقوة النظام في السعودية", body: "ضوابط NCA ECC وCCC ونظام PDPL وإطار ساما ليست اختيارية؛ كل وزارة وبنك وشركة كبرى مُلزمة بتوظيف مختصي GRC لإثبات الامتثال." },
    { title: "مسار مستقر بدون إرهاق الشفتات الليلية", body: "بعكس فرق الاستجابة للطوارئ 24/7 (SOC)، يعمل محلل الـ GRC بساعات مكتبية مستقرة وبيئة استشارية وتنظيمية عالية الاحترافية." },
    { title: "أسرع بوابة للمناصب القيادية (Manager / CISO)", body: "لأنك تتعامل يومياً مع الإدارة العليا والتدقيق والميزانيات والمخاطر، تتقن لغة الأعمال التي تؤهلك مبكراً للقيادة." },
    { title: "عائد مالي قوي وتدرج سريع في الرواتب", body: "الانتقال من محلل GRC مبتدئ إلى أخصائي ثم مدقق رئيسي أو مستشار يضاعف الدخل خلال 3–5 سنوات فقط." },
    { title: "قيمة عالمية ومحلية معاً", body: "شهادة Security+ وISO 27001 معترف بها عالمياً، ودمجها مع NCA وPDPL يجعل ملفك مثالياً للشركات العالمية والمحلية بالرياض." },
    { title: "لا يحتاج برمجة عميقة يومياً", body: "خلفيتك في علوم الحاسب تعطيك فهماً تقنياً قوياً، بينما يعتمد عملك اليومي على التحليل والتقييم والتوثيق والتواصل القيادي." }
  ];

  const DAILY_ACTIONS = [
    "اقرأ فصلاً واحداً من «المجلدات الكاملة والـ PDF» داخل المنصة وسجّل أهم 3 ملاحظات.",
    "راجع 10 مصطلحات في البطاقات الذكية (Spaced Flashcards) مع النطق الإنجليزي.",
    "أكمل اختباراً سريعاً من 15 سؤالاً في محاكي الاختبارات وراجع أخطاءك في بنك الأخطاء.",
    "راجع 3 أسئلة من قسم «مقابلات GRC السعودية» وتدرّب على الإجابة بالإنجليزي بصوت عالٍ.",
    "أضف خطراً واقعياً جديداً في سجل المخاطر (مساحة عمل GRC) وحدد معالجته.",
    "تفقّد تقييم ضوابط NCA ECC وPDPL وتدرّب على كتابة أدلة التدقيق لكل ضابط."
  ];

  const DIGEST_ROLES = [
    {
      title: "Junior GRC Analyst — الرياض (شركات الاستشارات والـ Big 4)",
      salary: "11,000 – 15,000 ر.س",
      asks: "دعم تقييمات فجوات NCA ECC، تحديث سجل المخاطر (Risk Register)، جمع أدلة التدقيق، وإعداد تقارير امتثال بـ Excel وPowerPoint.",
      mustHave: "CompTIA Security+ أو شهادة جامعية حاسب + فهم محاور NCA ECC الـ 5 + إنجليزية واضحة."
    },
    {
      title: "Cybersecurity Compliance Analyst — الرياض (البنوك والـ FinTech)",
      salary: "14,000 – 20,000 ر.س",
      asks: "متابعة امتثال إطار ساما (SAMA CSF — مستوى نضج 3)، التنسيق مع الإدارات لإغلاق ملاحظات التدقيق، ومراجعة سياسات الأمن.",
      mustHave: "فهم SAMA CSF + ISO 27001 + معرفة عملية بإدارة المخاطر والضوابط التقنية."
    },
    {
      title: "Data Privacy / PDPL Specialist — الرياض (الهيئات والشركات الكبرى)",
      salary: "13,000 – 21,000 ر.س",
      asks: "بناء وتحديث سجل أنشطة المعالجة (RoPA)، إجراء تقييم الأثر (DPIA)، ومراجعة التزام الموردين بمتطلبات سدايا.",
      mustHave: "إتقان نظام PDPL ولائحته التنفيذية + قاعدة التبليغ 72 ساعة + مهارات توثيق قوية."
    },
    {
      title: "SAP GRC & Access Governance Analyst — الرياض (الطاقة والجهات الكبرى)",
      salary: "16,000 – 26,000 ر.س",
      asks: "تحليل تعارضات فصل المهام (SoD)، مراجعة سجلات حسابات الطوارئ Firefighter (EAM)، وتدقيق صلاحيات المستخدمين.",
      mustHave: "أساسيات GRC + فهم وحدات SAP GRC (ARA/EAM/ARM) ومبدأ أقل صلاحية."
    }
  ];

  const SALARY_LADDER = [
    { lvl: "محلل GRC مبتدئ (Junior GRC Analyst)", exp: "0 – 2 سنة", monthly: "10,000 – 15,000 ر.س", yearly: "120K – 180K ر.س", certs: "Security+ + أساسيات NCA ECC & PDPL" },
    { lvl: "أخصائي حوكمة ومخاطر (GRC Specialist)", exp: "2 – 5 سنوات", monthly: "15,000 – 23,000 ر.س", yearly: "180K – 276K ر.س", certs: "Security+ + ISO 27001 LI/LA" },
    { lvl: "أخصائي أول / مدقق رئيسي / SAP GRC", exp: "5 – 8 سنوات", monthly: "24,000 – 36,000 ر.س", yearly: "288K – 432K ر.س", certs: "ISO 27001 LA + CISA / CRISC أو SAP GRC" },
    { lvl: "مدير GRC / مستشار أول (GRC Manager)", exp: "8 – 12 سنة", monthly: "38,000 – 55,000 ر.س", yearly: "456K – 660K ر.س", certs: "CISM / CISA / CISSP + خبرة مشاريع NCA/SAMA" },
    { lvl: "رئيس الحوكمة / مستشار CISO", exp: "12+ سنة", monthly: "55,000 – 85,000+ ر.س", yearly: "660K – 1M+ ر.س", certs: "CISSP + CISM + قيادة تحول امتثال وطني" }
  ];

  const TOP_EMPLOYERS = [
    { cat: "الاستشارات الكبرى (Big 4)", list: "PwC Middle East • EY • Deloitte • KPMG — أكبر بوابة لتوظيف وتدريب خريجي الـ GRC." },
    { cat: "الأمن السيبراني الوطني", list: "SITE (الشركة السعودية لتقنية المعلومات) • sirar by stc • Solutions by stc • Elm (علم)." },
    { cat: "الطاقة والمرافق والبنية الحرجة", list: "أرامكو • سابك • السعودية للطاقة (SEC) • المياه الوطنية — اهتمام عالٍ بـ NCA ECC/OTCC وSAP GRC." },
    { cat: "البنوك والتقنية المالية (SAMA)", list: "الراجحي • الأهلي SNB • الرياض • الأول SAB • الإنماء • شركات الـ FinTech." },
    { cat: "المشاريع الكبرى والهيئات", list: "نيوم • القدية • روشن • الدرعية • الوزارات والهيئات الحكومية الخاضعة لضوابط NCA وSDAIA." }
  ];

  const MARKET_REQS = [
    { id: "mr1", grp: "تأسيس", txt: "إتمام دراسة المجلدات الـ 5 لـ CompTIA Security+ (SY0-701) واجتياز الاختبارات بنسبة ≥85%." },
    { id: "mr2", grp: "سعودي", txt: "إتقان محاور ضوابط NCA ECC الـ 5 ومعرفة آلية تقييم الفجوات (4 حالات)." },
    { id: "mr3", grp: "سعودي", txt: "فهم نظام حماية البيانات الشخصية PDPL (سجل RoPA، التبليغ خلال 72 ساعة، DPIA)." },
    { id: "mr4", grp: "معيار عالمي", txt: "استيعاب هيكلة ISO/IEC 27001:2022 (البنود 4–10 + وثيقة SoA + 93 ضابطاً)." },
    { id: "mr5", grp: "عملي", txt: "القدرة على بناء وإدارة سجل المخاطر (Risk Register) ومصفوفة 5×5 وتحديد المعالجة." },
    { id: "mr6", grp: "عملي", txt: "إعداد السياسات الأمنية وجمع أدلة التدقيق (Audit Evidence) باحترافية." },
    { id: "mr7", grp: "أدوات", txt: "إجادة Excel (Pivot Tables, XLOOKUP) وتقارير PowerPoint للإدارة العليا." },
    { id: "mr8", grp: "تواصل", txt: "لغة إنجليزية مهنية واضحة (قراءة المعايير + كتابة التقارير + التحدث في المقابلات)." },
    { id: "mr9", grp: "ميزة إضافية", txt: "فهم مفاهيم SAP GRC وفصل المهام (SoD) وحسابات الطوارئ Firefighter." },
    { id: "mr10", grp: "تسويق ذاتي", txt: "سيرة ذاتية متوافقة مع ATS + حساب LinkedIn احترافي مع بورتفوليو أعمال GRC." }
  ];

  const CERTS_ROADMAP = [
    { name: "CompTIA Security+ (SY0-701)", stage: "المرحلة 1 — التأسيس الأساسي", cost: "~404$ (خصم طلابي ~260$)", freeWay: "مدعومة في برنامج هدف (تعويض كامل بعد النجاح حسب القائمة المعتمدة) + خصم CompTIA Academic Store بإيميلك الجامعي.", priority: "أولوية قصوى الآن", url: "https://academic-store.comptia.org/" },
    { name: "PECB ISO/IEC 27001 Lead Implementer / Auditor", stage: "المرحلة 2 — بوابة الـ GRC الأولى", cost: "~1,000$ – 1,500$", freeWay: "مدعومة ضمن شهادات هدف المهنية الاحترافية (تُعوّض بعد اجتياز الاختبار ورفع الفاتورة خلال 6 أشهر).", priority: "الخطوة الثانية بعد Security+", url: "https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001" },
    { name: "شهادات مجانية 100% فورية لتقوية السيرة", stage: "متاحة الآن مجاناً", cost: "0 ريال (مجانية بالكامل)", freeWay: "Cisco Skills for All (Junior Cybersecurity Analyst) • Qualys Certified Specialist (Policy Compliance) • Fortinet FCF • Google Cybersecurity عبر الدعم المالي في Coursera.", priority: "دعم فوري للـ CV", url: "https://skillsforall.com/" },
    { name: "ISACA CRISC / CISA / CISM", stage: "المرحلة 3 — التخصص والرواتب العالية", cost: "~575$ – 760$", freeWay: "مدعومة في برنامج هدف (الاختبار يمكن أخذه مبكراً قبل استكمال سنوات الخبرة). *هدف لا يغطي رسوم العضوية السنوية.", priority: "بعد أول سنة خبرة", url: "https://www.isaca.org/credentialing" },
    { name: "SAP Certified Associate — SAP GRC", stage: "مسار التميز النادر", cost: "تدريب رسمي مجاني على SAP Learning", freeWay: "ابدأ بالمسارات المجانية في SAP Learning لفهم Access Control وSoD، وغالباً تتكفل جهة العمل برسوم الاختبار لاحقاً.", priority: "ميزة تنافسية قوية", url: "https://learning.sap.com/" }
  ];

  const FREE_PATHWAYS = [
    {
      title: "1. برنامج هدف لدعم الشهادات المهنية الاحترافية (HRDF)",
      badge: "تعويض مالي حكومي",
      steps: [
        "متاح لكل مواطن/مواطنة (موظف قطاع خاص أو حكومي أو باحث عن عمل) بحد أقصى شهادتين للفرد.",
        "تحقّق أولاً أن الشهادة موجودة في القائمة المعتمدة حالياً في بوابة هدف قبل الدفع.",
        "ادفع رسوم الاختبار واحتفظ بالفاتورة الرسمية باسمك (هدف لا يعوّض رسوم العضويات السنوية).",
        "ارفع الشهادة والفاتورة عبر بوابة هدف خلال 6 أشهر من تاريخ الإصدار ليتم التعويض مباشرة في حسابك البنكي."
      ],
      url: "https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/"
    },
    {
      title: "2. خصم الطلاب الأكاديمي (CompTIA Academic Store)",
      badge: "خصم 40% – 50%",
      steps: [
        "استخدم بريدك الجامعي (.edu.sa) في متجر CompTIA الأكاديمي الرسمي للحصول على قسيمة SY0-701 بسعر مخفض جداً."
      ],
      url: "https://academic-store.comptia.org/"
    },
    {
      title: "3. المعسكرات والمنح الحكومية السعودية المجانية 100%",
      badge: "تدريب مجاني",
      steps: [
        "أكاديمية طويق (Tuwaiq Academy) • الأكاديمية السعودية الرقمية (SDA) • الأكاديمية الوطنية للأمن السيبراني (NCA) • منصة دروب (Doroob)."
      ],
      url: "https://tuwaiq.edu.sa/"
    },
    {
      title: "4. الدعم المالي في Coursera + الشهادات العالمية المجانية",
      badge: "0 ريال",
      steps: [
        "قدّم على Financial Aid في Coursera لشهادة Google Cybersecurity، واحصل فوراً على شارات وشهادات مجانية من Cisco وQualys وFortinet."
      ],
      url: "https://www.coursera.org/professional-certificates/google-cybersecurity"
    }
  ];

  const COURSES_LIST = [
    { id: "c1", cat: "تأسيس مجاني", name: "Professor Messer — CompTIA Security+ (SY0-701)", provider: "YouTube / مجاني 100%", hrs: "22 ساعة", why: "أفضل شرح مرئي منظم 1:1 مع أهداف الاختبار الرسمي.", url: "https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/" },
    { id: "c2", cat: "عملي GRC", name: "Simply Cyber — GRC Analyst Master Class", provider: "YouTube / مجاني 100%", hrs: "8 ساعات", why: "يشرح يوميات محلل الـ GRC الحقيقي وكيفية بناء البورتفوليو.", url: "https://www.youtube.com/results?search_query=Simply+Cyber+GRC+Analyst+Master+Class" },
    { id: "c3", cat: "عملي GRC", name: "Cisco Junior Cybersecurity Analyst Career Path", provider: "Cisco Skills for All / مجاني + شارة", hrs: "35 ساعة", why: "تأسيس ممتاز مع شارة رقمية معتمدة من سيسكو.", url: "https://skillsforall.com/" },
    { id: "c4", cat: "عملي GRC", name: "Qualys Policy Compliance & Vulnerability Mgmt", provider: "Qualys / مجاني + شهادة معتمدة", hrs: "6 ساعات", why: "شهادة مجانية معترف بها عملياً في إدارة الامتثال والثغرات.", url: "https://www.qualys.com/training/" },
    { id: "c5", cat: "سعودي NCA & PDPL", name: "أدلة وضوابط NCA (ECC, CCC, OTCC) الرسمية", provider: "الهيئة الوطنية للأمن السيبراني / مجاني", hrs: "مرجع رسمي", why: "المصدر الأول في كل مقابلات الـ GRC بالرياض.", url: "https://nca.gov.sa/" },
    { id: "c6", cat: "سعودي NCA & PDPL", name: "أدلة نظام حماية البيانات الشخصية PDPL", provider: "سدايا SDAIA / مجاني", hrs: "مرجع رسمي", why: "المرجع الرسمي لمتطلبات الخصوصية وRoPA وDPIA.", url: "https://sdaia.gov.sa/" },
    { id: "c7", cat: "تحضير اختبارات", name: "Jason Dion — 6 Practice Exams (SY0-701)", provider: "Udemy (عروض ~45–60 ريال)", hrs: "540 سؤالاً", why: "المعيار الذهبي لقياس جاهزيتك فوق 85% قبل حجز الاختبار.", url: "https://www.udemy.com/courses/search/?q=Jason+Dion+SY0-701" },
    { id: "c8", cat: "تأسيس مجاني", name: "Google Cybersecurity Certificate (Financial Aid)", provider: "Coursera (مجاني بالدعم المالي)", hrs: "مرن", why: "يغطي Linux وSIEM وإدارة المخاطر بتمارين عملية.", url: "https://www.coursera.org/professional-certificates/google-cybersecurity" },
    { id: "c9", cat: "عملي GRC", name: "Advisera ISO/IEC 27001 Free Foundation", provider: "Advisera / مجاني", hrs: "6 ساعات", why: "يبسّط بنود ISO 27001:2022 والملحق A بلغة واضحة.", url: "https://advisera.com/27001academy/" },
    { id: "c10", cat: "سعودي NCA & PDPL", name: "معسكرات أكاديمية طويق للأمن السيبراني", provider: "أكاديمية طويق / مجاني", hrs: "متجدد موسمياً", why: "تدريب محلي ممتاز وعلاقات مهنية قوية بسوق الرياض.", url: "https://tuwaiq.edu.sa/" },
    { id: "c11", cat: "عملي GRC", name: "SAP Learning — Governance, Risk & Compliance", provider: "SAP Learning / مجاني", hrs: "10 ساعات", why: "يعرّفك على SAP GRC وAccess Control وSoD.", url: "https://learning.sap.com/" }
  ];

  const ATS_KEYWORDS = [
    "Governance, Risk & Compliance (GRC)", "CompTIA Security+ (SY0-701)", "NCA ECC / CCC / OTCC",
    "SDAIA PDPL & RoPA", "SAMA Cyber Security Framework (CSF)", "ISO/IEC 27001:2022 & SoA",
    "Enterprise Risk Assessment (5x5 Matrix)", "Gap Analysis & Remediation Roadmap",
    "Policy & Standard Drafting", "Third-Party Risk Management (TPRM)",
    "Audit Evidence Collection", "IAM / PAM / Least Privilege",
    "Segregation of Duties (SoD) & SAP GRC", "BCP / DRP (RTO / RPO)"
  ];

  const DAILY_HABITS_DEF = [
    { id: "h1", txt: "ذاكرت فصلاً من المجلدات الكاملة أو 30 دقيقة تركيز" },
    { id: "h2", txt: "راجعت 10 بطاقات ذكية أو مصطلحات إنجليزية" },
    { id: "h3", txt: "حللت 10 أسئلة على الأقل في محاكي الاختبارات" },
    { id: "h4", txt: "راجعت سؤالاً من مقابلات الـ GRC السعودية" }
  ];

  const CareerHub = {
    tab: "pulse",
    courseFilter: "الكل",
    quoteOffset: 0,
    liveNews: null,
    newsLoading: false,

    todayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    },
    dayIndex() {
      const now = new Date();
      return Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    },
    todayFormatted() {
      try {
        return new Intl.DateTimeFormat("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date());
      } catch {
        return this.todayKey();
      }
    },

    ensureState() {
      if (!window.App || !App.state) return;
      if (!App.state.marketChecks) App.state.marketChecks = { mr8: true };
      if (!App.state.doneCourses) App.state.doneCourses = [];
      if (!App.state.dailyHabits || App.state.dailyHabits.date !== this.todayKey()) {
        App.state.dailyHabits = { date: this.todayKey(), done: {} };
      }
    },

    getDailyContent() {
      const idx = this.dayIndex() + this.quoteOffset;
      return {
        quote: DAILY_QUOTES[idx % DAILY_QUOTES.length],
        benefit: DAILY_BENEFITS[idx % DAILY_BENEFITS.length],
        action: DAILY_ACTIONS[idx % DAILY_ACTIONS.length],
        course: COURSES_LIST[idx % COURSES_LIST.length]
      };
    },

    async loadLiveNews(force) {
      const cacheKey = "fr_daily_news_" + this.todayKey();
      if (!force) {
        try {
          const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
          if (cached && cached.length) { this.liveNews = cached; return; }
        } catch {}
      }
      if (this.newsLoading) return;
      this.newsLoading = true;
      try {
        const res = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ffeeds.feedburner.com%2FTheHackersNews");
        const data = await res.json();
        if (data && data.items && data.items.length) {
          this.liveNews = data.items.slice(0, 6).map(it => ({ title: it.title, link: it.link, date: (it.pubDate || "").slice(0, 10) }));
          localStorage.setItem(cacheKey, JSON.stringify(this.liveNews));
        }
      } catch {
        this.liveNews = [
          { title: "افتح بوابة الهيئة الوطنية للأمن السيبراني (NCA) لمتابعة أحدث الضوابط والتعاميم", link: "https://nca.gov.sa/", date: this.todayKey() },
          { title: "تابع تحديثات ولوائح نظام حماية البيانات الشخصية (PDPL) عبر سدايا", link: "https://sdaia.gov.sa/", date: this.todayKey() },
          { title: "تابع أخبار الأمن السيبراني العالمية اليومية عبر The Hacker News", link: "https://thehackernews.com/", date: this.todayKey() }
        ];
      } finally {
        this.newsLoading = false;
        if (App.view === "career" && this.tab === "pulse") this.renderTabStage();
      }
    },

    injectDashboardBanner() {
      this.ensureState();
      const content = document.getElementById("content");
      if (!content || document.getElementById("daily-pulse-banner")) return;
      const head = content.querySelector(".page-head");
      if (!head) return;

      const d = this.getDailyContent();
      const doneHabits = Object.values(App.state.dailyHabits.done || {}).filter(Boolean).length;
      const box = document.createElement("div");
      box.id = "daily-pulse-banner";
      box.className = "card pulse-banner no-i18n";
      box.dir = "rtl";
      box.innerHTML = `
        <div class="pulse-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge badge-green">☀️ نبض اليوم • ${this.todayFormatted()}</span>
            <span class="badge">${d.quote.tag}</span>
            <span class="badge">عادات اليوم: ${doneHabits}/${DAILY_HABITS_DEF.length}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="mini-btn" onclick="window.CareerHub.nextQuote()">🔄 جرعة أخرى</button>
            <button class="btn btn-sm" onclick="App.navigate('career')">🚀 السوق والرواتب والمنح</button>
          </div>
        </div>
        <div class="pulse-quote">«${d.quote.q}»</div>
        <div class="pulse-foot">
          <span><strong>🎯 هدف المذاكرة اليوم:</strong> ${d.action}</span>
        </div>
      `;
      head.insertAdjacentElement("afterend", box);
    },

    nextQuote() {
      this.quoteOffset++;
      const el = document.getElementById("daily-pulse-banner");
      if (el) el.remove();
      if (App.view === "dashboard") this.injectDashboardBanner();
      if (App.view === "career") this.renderTabStage();
    },

    calcMarketReadiness() {
      const done = MARKET_REQS.filter(r => (App.state.marketChecks || {})[r.id]).length;
      return Math.round((done / MARKET_REQS.length) * 100);
    },

    render() {
      this.ensureState();
      if (!this.liveNews) this.loadLiveNews(false);
      const readyPct = this.calcMarketReadiness();

      const tabs = [
        ["pulse", "☀️ النبض اليومي والفائدة"],
        ["salaries", "💰 الرواتب والجهات"],
        ["jobs", "💼 خلاصة السوق والمتطلبات"],
        ["certs", "🎓 الشهادات والمجاني (هدف)"],
        ["courses", "📚 الدورات المناسبة"],
        ["blueprint", "🧠 السيرة والـ LinkedIn"]
      ];

      document.getElementById("content").innerHTML = `
        <div class="page-head no-i18n" dir="rtl">
          <div>
            <h1>🚀 السوق والرواتب والمنح والتحديث اليومي</h1>
            <p>تحفيز يومي تلقائي + سلم وحاسبة الرواتب + خلاصة متطلبات سوق الرياض + دليل الشهادات المجانية وتعويض هدف.</p>
          </div>
          <span class="badge badge-green">جاهزية السوق: ${readyPct}%</span>
        </div>
        <div class="tabs no-i18n" dir="rtl">
          ${tabs.map(([k, lbl]) => `<button class="tab-btn ${this.tab===k?'active':''}" onclick="window.CareerHub.tab='${k}';window.CareerHub.render()">${lbl}</button>`).join("")}
        </div>
        <div id="career-stage" class="no-i18n" dir="rtl"></div>
      `;
      this.renderTabStage();
    },

    renderTabStage() {
      const stage = document.getElementById("career-stage");
      if (!stage) return;
      if (this.tab === "pulse") this.renderPulseTab(stage);
      else if (this.tab === "salaries") this.renderSalariesTab(stage);
      else if (this.tab === "jobs") this.renderJobsTab(stage);
      else if (this.tab === "certs") this.renderCertsTab(stage);
      else if (this.tab === "courses") this.renderCoursesTab(stage);
      else this.renderBlueprintTab(stage);
    },

    renderPulseTab(stage) {
      const d = this.getDailyContent();
      const habits = App.state.dailyHabits.done || {};
      const news = this.liveNews || [];

      stage.innerHTML = `
        <div class="grid-2">
          <div class="card pulse-hero">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="badge badge-green">☀️ رسالة اليوم • ${this.todayFormatted()}</span>
              <button class="mini-btn" onclick="window.CareerHub.nextQuote()">🔄 تحديث</button>
            </div>
            <h2 style="margin:12px 0 8px;line-height:1.6">«${d.quote.q}»</h2>
            <p style="margin:0;font-size:13.5px;color:var(--muted)"><strong>💡 لماذا هذا المجال؟ (${d.benefit.title}):</strong> ${d.benefit.body}</p>
            <div class="callout" style="margin-top:12px;margin-bottom:0">
              <strong>🎯 هدف المذاكرة اليوم:</strong> ${d.action}
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">✅ عادات المذاكرة اليومية (تتجدد كل صباح)</h3>
            <div style="display:grid;gap:8px">
              ${DAILY_HABITS_DEF.map(h => `
                <label class="habit-row ${habits[h.id] ? 'done' : ''}">
                  <input type="checkbox" ${habits[h.id] ? 'checked' : ''} onchange="window.CareerHub.toggleHabit('${h.id}', this.checked)" />
                  <span>${h.txt}</span>
                </label>
              `).join("")}
            </div>
            <div style="margin-top:12px;padding:10px 12px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);font-size:12.5px">
              <strong>🌟 ترشيح دورة اليوم:</strong> ${d.course.name}
              <a href="${d.course.url}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700;margin-right:8px">فتح ↗</a>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">💎 فائدة دراسة Security+ وGRC (لماذا تستحق كل ساعة؟)</h3>
          <div class="grid-2">
            ${DAILY_BENEFITS.map((b, i) => `
              <div class="ben-box">
                <strong>${i + 1}. ${b.title}</strong>
                <p style="margin:5px 0 0;font-size:13px;color:var(--muted)">${b.body}</p>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">📰 شريط أخبار الأمن السيبراني اليومي (تحديث حي)</h3>
            <button class="btn btn-sm" onclick="window.CareerHub.loadLiveNews(true)">🔄 تحديث الأخبار الآن</button>
          </div>
          <div class="resource-card-list">
            ${news.length ? news.map(n => `
              <div class="resource-row">
                <div><strong dir="auto">${n.title}</strong><div style="font-size:11.5px;color:var(--muted)">${n.date}</div></div>
                <a class="btn btn-sm" href="${n.link}" target="_blank" rel="noopener" style="text-decoration:none">قراءة ↗</a>
              </div>
            `).join("") : `<p style="color:var(--muted);margin:0">جاري جلب أحدث أخبار اليوم...</p>`}
          </div>
        </div>
      `;
    },

    toggleHabit(id, val) {
      this.ensureState();
      App.state.dailyHabits.done[id] = val;
      if (val) App.addXP(5);
      App.save();
      this.renderTabStage();
    },

    renderSalariesTab(stage) {
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">💰 سلم رواتب الـ GRC والأمن السيبراني في السوق السعودي (الرياض)</h3>
          <div class="table-wrap"><table>
            <thead><tr><th>المسمى الوظيفي</th><th>الخبرة</th><th>الراتب الشهري التقديري</th><th>السنوي</th><th>أهم الشهادات الداعمة</th></tr></thead>
            <tbody>
              ${SALARY_LADDER.map(s => `
                <tr>
                  <td><strong>${s.lvl}</strong></td>
                  <td><span class="badge">${s.exp}</span></td>
                  <td><strong style="color:var(--sig-em,#059669)">${s.monthly}</strong></td>
                  <td>${s.yearly}</td>
                  <td style="font-size:12.5px;color:var(--muted)">${s.certs}</td>
                </tr>
              `).join("")}
            </tbody>
          </table></div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">🧮 حاسبة القيمة السوقية التقديرية لك</h3>
          <div class="form-grid">
            <select id="sal-exp" onchange="window.CareerHub.calcSalary()">
              <option value="0">خريج / دخول للمجال (0–1 سنة)</option>
              <option value="1">محلل بخبرة (2–4 سنوات)</option>
              <option value="2">أخصائي أول / مدقق (5–7 سنوات)</option>
              <option value="3">قائد فريق / مدير GRC (8+ سنوات)</option>
            </select>
            <select id="sal-sec" onchange="window.CareerHub.calcSalary()">
              <option value="0">شركات خاصة متوسطة</option>
              <option value="1" selected>البنوك / الطاقة / الاستشارات (Big 4)</option>
              <option value="2">المشاريع الكبرى (نيوم/القدية) والهيئات</option>
            </select>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin:8px 0 14px;font-size:13px">
            <label><input type="checkbox" id="sc-sec" checked onchange="window.CareerHub.calcSalary()" /> CompTIA Security+</label>
            <label><input type="checkbox" id="sc-iso" onchange="window.CareerHub.calcSalary()" /> ISO 27001 LI/LA</label>
            <label><input type="checkbox" id="sc-sap" onchange="window.CareerHub.calcSalary()" /> معرفة SAP GRC / SoD</label>
            <label><input type="checkbox" id="sc-eng" checked onchange="window.CareerHub.calcSalary()" /> لغة إنجليزية مهنية + NCA/PDPL</label>
          </div>
          <div id="sal-result" class="callout" style="margin:0;font-size:15px"></div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">🏢 أبرز جهات التوظيف المستهدفة للـ GRC في السعودية</h3>
          <div class="resource-card-list">
            ${TOP_EMPLOYERS.map(e => `<div class="resource-row"><div><strong>${e.cat}</strong><div style="font-size:13px;color:var(--muted);margin-top:3px">${e.list}</div></div></div>`).join("")}
          </div>
        </div>
      `;
      this.calcSalary();
    },

    calcSalary() {
      const exp = Number(document.getElementById("sal-exp")?.value || 0);
      const sec = Number(document.getElementById("sal-sec")?.value || 0);
      const bases = [[9500, 13000], [14500, 20000], [23000, 32000], [36000, 52000]];
      let [min, max] = bases[exp];
      min += sec * 1500; max += sec * 2500;
      if (document.getElementById("sc-sec")?.checked) { min += 1000; max += 1500; }
      if (document.getElementById("sc-iso")?.checked) { min += 1500; max += 2500; }
      if (document.getElementById("sc-sap")?.checked) { min += 2000; max += 3500; }
      if (document.getElementById("sc-eng")?.checked) { min += 1000; max += 1500; }
      const out = document.getElementById("sal-result");
      if (out) {
        out.innerHTML = `<strong>النطاق الشهري التقديري بالرياض:</strong> <span style="color:var(--accent);font-weight:900">${min.toLocaleString()} – ${max.toLocaleString()} ريال سعودي / شهرياً</span><br><span style="font-size:12px;color:var(--muted)">العائد السنوي التقريبي: ${(min*12).toLocaleString()} – ${(max*12).toLocaleString()} ر.س</span>`;
      }
    },

    renderJobsTab(stage) {
      const checks = App.state.marketChecks || {};
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">📊 خلاصة وظائف سوق الرياض الجاهزة لك (بدون بحث ولا تشتيت)</h3>
          <p style="font-size:13px;color:var(--muted);margin-top:0">لخّصت لك هنا بالضبط إيش تطلب وظائف الرياض الفعلية عشان تذاكر عليها وتجهز لها بالكامل:</p>
          <div class="grid-2">
            ${DIGEST_ROLES.map(r => `
              <div class="ben-box">
                <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                  <strong dir="auto">${r.title}</strong>
                  <span class="badge badge-green">${r.salary}</span>
                </div>
                <div style="font-size:12.5px;margin-bottom:5px"><strong>المهام اليومية:</strong> ${r.asks}</div>
                <div style="font-size:12.5px;color:var(--accent)"><strong>المطلوب لتلبيتها:</strong> ${r.mustHave}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">🎯 قائمة متطلبات سوق العمل السعودي للـ GRC</h3>
            <span class="badge badge-green">جاهزيتك: ${this.calcMarketReadiness()}%</span>
          </div>
          <div style="display:grid;gap:7px">
            ${MARKET_REQS.map(r => `
              <label class="habit-row ${checks[r.id] ? 'done' : ''}">
                <input type="checkbox" ${checks[r.id] ? 'checked' : ''} onchange="window.CareerHub.toggleMarketReq('${r.id}', this.checked)" />
                <span class="badge">${r.grp}</span>
                <span>${r.txt}</span>
              </label>
            `).join("")}
          </div>
        </div>
      `;
    },

    toggleMarketReq(id, val) {
      App.state.marketChecks[id] = val;
      if (val) App.addXP(5);
      App.save();
      this.render();
    },

    renderCertsTab(stage) {
      stage.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0">🏆 خارطة أهم شهادات Security+ وGRC وطريقة الحصول عليها مجاناً أو بتعويض</h3>
          <div class="resource-card-list">
            ${CERTS_ROADMAP.map(c => `
              <div class="resource-row" style="align-items:flex-start">
                <div style="flex:1;min-width:240px">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:4px">
                    <strong dir="ltr">${c.name}</strong>
                    <span class="badge badge-green">${c.priority}</span>
                    <span class="badge">${c.stage}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--muted);margin-bottom:4px"><strong>التكلفة التقريبية:</strong> ${c.cost}</div>
                  <div style="font-size:13px"><strong>🎁 كيف تحصل عليها مجاناً / بتعويض:</strong> ${c.freeWay}</div>
                </div>
                <a class="btn btn-sm" href="${c.url}" target="_blank" rel="noopener" style="text-decoration:none">الموقع الرسمي ↗</a>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">🎁 الدليل العملي للحصول على الشهادات مجاناً أو بتعويض كامل</h3>
          <div style="display:grid;gap:12px">
            ${FREE_PATHWAYS.map(p => `
              <div class="ben-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                  <strong>${p.title}</strong>
                  <div style="display:flex;gap:6px;align-items:center">
                    <span class="badge badge-green">${p.badge}</span>
                    <a class="btn btn-sm" href="${p.url}" target="_blank" rel="noopener" style="text-decoration:none">فتح البوابة ↗</a>
                  </div>
                </div>
                <ul style="margin:4px 0 0;padding-right:18px;font-size:13px;line-height:1.7">
                  ${p.steps.map(s => `<li>${s}</li>`).join("")}
                </ul>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    },

    renderCoursesTab(stage) {
      const done = App.state.doneCourses || [];
      const cats = ["الكل", "تأسيس مجاني", "عملي GRC", "سعودي NCA & PDPL", "تحضير اختبارات"];
      const list = this.courseFilter === "الكل" ? COURSES_LIST : COURSES_LIST.filter(c => c.cat === this.courseFilter);

      stage.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
            <h3 style="margin:0">📚 أفضل الدورات المختارة (بدون تشتت)</h3>
            <span class="badge badge-green">أنهيت ${done.length} / ${COURSES_LIST.length}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
            ${cats.map(cat => `<button class="btn btn-sm ${this.courseFilter===cat?'btn-primary':''}" onclick="window.CareerHub.courseFilter='${cat}';window.CareerHub.renderTabStage()">${cat}</button>`).join("")}
          </div>
          <div class="resource-card-list">
            ${list.map(c => {
              const isDone = done.includes(c.id);
              return `
                <div class="resource-row">
                  <div style="flex:1;min-width:230px">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                      <input type="checkbox" ${isDone?'checked':''} onchange="window.CareerHub.toggleCourse('${c.id}')" style="width:16px;height:16px;cursor:pointer" />
                      <strong dir="auto" style="${isDone?'text-decoration:line-through;opacity:0.65':''}">${c.name}</strong>
                      <span class="badge">${c.cat}</span>
                      <span class="badge">${c.hrs}</span>
                    </div>
                    <div style="font-size:12.5px;color:var(--muted);margin-top:4px">${c.provider} — ${c.why}</div>
                  </div>
                  <a class="btn btn-primary btn-sm" href="${c.url}" target="_blank" rel="noopener" style="text-decoration:none">فتح الدورة ↗</a>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    },

    toggleCourse(id) {
      const i = App.state.doneCourses.indexOf(id);
      if (i >= 0) App.state.doneCourses.splice(i, 1);
      else { App.state.doneCourses.push(id); App.addXP(20); }
      App.save();
      this.renderTabStage();
    },

    renderBlueprintTab(stage) {
      stage.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
            <h3 style="margin:0">🔑 الكلمات المفتاحية الذهبية لنظام ATS وLinkedIn</h3>
            <button class="btn btn-primary btn-sm" onclick="window.CareerHub.copyATS()">📋 نسخ جميع الكلمات</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:7px" dir="ltr">
            ${ATS_KEYWORDS.map(k => `<span class="badge" style="font-size:12px;padding:5px 10px">${k}</span>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">📂 3 مشاريع بورتفوليو جاهزة تنشرها على LinkedIn وGitHub من منصتك</h3>
          <div class="grid-2">
            <div class="ben-box">
              <strong>1. سجل مخاطر مؤسسي متكامل (Risk Register)</strong>
              <p style="font-size:13px;color:var(--muted)">أضف 10 مخاطر واقعية في مساحة عمل GRC ثم صدّر ملف CSV وانسقه في Excel مع رسوم بيانية وانشره كمشروع عملي.</p>
            </div>
            <div class="ben-box">
              <strong>2. تقرير تقييم فجوات NCA ECC + سجل RoPA</strong>
              <p style="font-size:13px;color:var(--muted)">أكمل تقييم الـ 15 ضابطاً واملأ سجل RoPA ثم صدّر التقريرين كدليل عملي لفهمك التام لأنظمة NCA وسدايا.</p>
            </div>
            <div class="ben-box">
              <strong>3. حزمة سياسات أمن معلومات (Policy Pack)</strong>
              <p style="font-size:13px;color:var(--muted)">أنشئ 3 سياسات عبر مولّد السياسات واحفظها PDF متوافقة مع ISO 27001 وNCA ECC كعينة من كتابتك المهنية.</p>
            </div>
            <div class="ben-box">
              <strong>4. صيغة Headline جاهزة لـ LinkedIn</strong>
              <p dir="ltr" style="font-size:12.5px;color:var(--accent);font-weight:700;margin-bottom:0">CS Student | CompTIA Security+ (SY0-701) | Cybersecurity GRC (NCA ECC, PDPL, ISO 27001) | SAP GRC &amp; Risk Assessment</p>
            </div>
          </div>
        </div>
      `;
    },

    copyATS() {
      navigator.clipboard?.writeText(ATS_KEYWORDS.join(" | "));
      App.toast("✅ تم نسخ الكلمات المفتاحية للـ ATS");
    },

    mountNav() {
      const navMenu = document.querySelector(".nav-menu");
      const settingsBtn = navMenu && navMenu.querySelector('[data-view="settings"]');
      if (navMenu && settingsBtn && !navMenu.querySelector('[data-view="career"]')) {
        const btn = document.createElement("button");
        btn.className = "nav-item no-i18n";
        btn.dataset.view = "career";
        btn.innerHTML = '<span>🚀</span> السوق والوظائف والمنح';
        btn.addEventListener("click", () => App.navigate("career"));
        navMenu.insertBefore(btn, settingsBtn);
      }
    }
  };

  window.CareerHub = CareerHub;

  if (window.App) {
    const origInit = App.init.bind(App);
    App.init = function () {
      origInit();
      CareerHub.ensureState();
      CareerHub.mountNav();
      if (App.view === "dashboard") CareerHub.injectDashboardBanner();
    };
    const origNav = App.navigate.bind(App);
    App.navigate = function (view) {
      if (view === "career") {
        document.body.classList.remove("mobile-nav-open");
        this.view = "career";
        this.activeLessonId = null;
        clearInterval(this.drillTimer);
        document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === "career"));
        CareerHub.render();
        return;
      }
      origNav(view);
      if (view === "dashboard") CareerHub.injectDashboardBanner();
    };
    const origDash = App.renderDashboard.bind(App);
    App.renderDashboard = function () {
      origDash();
      CareerHub.injectDashboardBanner();
    };
  }
})();
