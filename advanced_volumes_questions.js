(function () {
  // 1. Add 20 Advanced GRC, AI, Cloud & Tooling Glossary Terms (Total: 140)
  if (typeof GLOSSARY !== "undefined") {
    GLOSSARY.push(
      { term: "ISO 42001", full: "AI Management System Standard (AIMS)", ar: "معيار نظام إدارة الذكاء الاصطناعي", domain: "GRC", desc: "First international certifiable standard for establishing, implementing, and auditing responsible AI governance." },
      { term: "SDAIA AI Ethics", full: "Saudi AI Ethics Principles", ar: "مبادئ أخلاقيات الذكاء الاصطناعي (سدايا)", domain: "GRC", desc: "Seven Saudi principles governing AI systems: Fairness, Privacy & Security, Humanity, Social Benefit, Reliability, Transparency, and Accountability." },
      { term: "Shadow AI", full: "Unauthorized Generative AI Usage", ar: "الذكاء الاصطناعي الخفي غير المصرح به", domain: "D2", desc: "Employees pasting confidential corporate or PII data into unapproved public AI chatbots outside DLP controls." },
      { term: "Prompt Injection", full: "LLM Instruction Manipulation Attack", ar: "هجوم حقن الأوامر للنماذج اللغوية", domain: "D2", desc: "Crafting malicious inputs that override an AI system's safety instructions to exfiltrate data or trigger unauthorized actions." },
      { term: "CSPM", full: "Cloud Security Posture Management", ar: "إدارة وضع الأمان السحابي", domain: "D3", desc: "Automated cloud auditing tool continuously scanning AWS/Azure/GCP for misconfigurations like public buckets or missing encryption." },
      { term: "CNAPP", full: "Cloud-Native Application Protection Platform", ar: "منصة حماية التطبيقات السحابية المتكاملة", domain: "D3", desc: "Unified cloud security platform combining CSPM, workload protection, IaC scanning, and entitlement management." },
      { term: "CIEM", full: "Cloud Infrastructure Entitlement Management", ar: "إدارة صلاحيات البنية السحابية", domain: "D4", desc: "Tool detecting over-privileged IAM roles and enforcing Least Privilege across multi-cloud environments." },
      { term: "TPRM", full: "Third-Party Risk Management", ar: "إدارة مخاطر الطرف الثالث والموردين", domain: "D5", desc: "End-to-end lifecycle of tiering, assessing, contracting, monitoring, and offboarding external vendors safely." },
      { term: "Fourth-Party Risk", full: "Subprocessor / Vendor's Vendor Risk", ar: "مخاطر الطرف الرابع (مورد المورد)", domain: "D5", desc: "Supply chain risk arising when your vendor relies on another cloud or subprocessor that suffers a breach." },
      { term: "SIG Lite", full: "Standardized Information Gathering Questionnaire", ar: "استبيان تقييم أمن الموردين القياسي", domain: "GRC", desc: "Industry-standard vendor security questionnaire used during due diligence to evaluate third-party controls." },
      { term: "PBC List", full: "Provided By Client Audit Request List", ar: "قائمة طلبات أدلة التدقيق", domain: "GRC", desc: "Formal spreadsheet auditors send before fieldwork specifying exact logs, policies, and screenshots needed." },
      { term: "CAP", full: "Corrective Action Plan", ar: "خطة العمل التصحيحية للفجوات", domain: "GRC", desc: "Documented remediation schedule with root cause, owner, and target closure date for every audit finding." },
      { term: "UCF", full: "Unified Control Framework", ar: "إطار الضوابط الموحد", domain: "GRC", desc: "Harmonized control mapping linking NCA ECC, ISO 27001, SAMA CSF, and PDPL to test once and comply with many." },
      { term: "ServiceNow IRM", full: "Integrated Risk Management Platform", ar: "منصة سيرفس ناو لإدارة المخاطر والامتثال", domain: "GRC", desc: "Leading enterprise GRC platform automating policy lifecycle, control attestations, issue tracking, and risk scoring." },
      { term: "OneTrust", full: "Enterprise Privacy & GRC Automation Suite", ar: "منصة ون ترست لإدارة الخصوصية وPDPL", domain: "GRC", desc: "Widely used Saudi/global tool automating RoPA mapping, DPIA workflows, cookie consent, and DSR fulfillment." },
      { term: "KMS / BYOK", full: "Key Management Service / Bring Your Own Key", ar: "إدارة مفاتيح التشفير السحابية بمفتاح العميل", domain: "D3", desc: "Cloud encryption governance model where the tenant retains ownership and revocation control over encryption keys." },
      { term: "SBOM", full: "Software Bill of Materials", ar: "قائمة مكونات البرمجيات", domain: "D5", desc: "Complete inventory of all open-source libraries and dependencies inside an application to track supply chain CVEs." },
      { term: "Control Attestation", full: "Periodic Control Owner Confirmation", ar: "إقرار مالك الضابط بفعالية التطبيق", domain: "GRC", desc: "Recurring workflow where control owners certify whether a control operated effectively and upload supporting evidence." },
      { term: "Compensating Control", full: "Alternative Control Mitigating Residual Risk", ar: "الضابط التعويضي", domain: "D1", desc: "Alternative safeguard applied when a standard control cannot be implemented due to technical or business constraints." },
      { term: "Board KRI Dashboard", full: "Executive Risk & Compliance Reporting", ar: "لوحة مؤشرات المخاطر لمجلس الإدارة", domain: "GRC", desc: "High-level executive summary translating technical gaps into business exposure, regulatory status, and remediation trends." }
    );
  }

  // 2. Add Future-Proof Volumes 8, 9 & 10 to Encyclopedia (Total: 10 Full Volumes)
  if (typeof window.STUDY_VOLUMES !== "undefined") {
    window.STUDY_VOLUMES.push(
      {
        id: "vol8",
        num: "المجلد 8",
        title: "حوكمة الذكاء الاصطناعي (SDAIA AI Ethics & ISO 42001)",
        enTitle: "Future Track 1 — Saudi AI Governance, Shadow AI & ISO/IEC 42001:2023",
        desc: "المسار الأحدث والأسرع نمواً في سوق الرياض: مبادئ سدايا السبع لأخلاقيات الذكاء الاصطناعي، معيار ISO 42001، ومخاطر الـ Shadow AI.",
        chapters: [
          {
            id: "v8-c1",
            code: "SDAIA AI",
            title: "مبادئ سدايا السبع لأخلاقيات الذكاء الاصطناعي وتداخلها مع PDPL",
            html: `
              <h2>المبادئ السبعة الإرشادية لأخلاقيات الذكاء الاصطناعي (سدايا)</h2>
              <p>وضعت الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) إطاراً وطنياً يلتقي مباشرة مع نظام <strong>PDPL</strong>، وهو ما يميّز محلل الـ GRC الحديث في المقابلات:</p>
              <table>
                <thead><tr><th>المبدأ</th><th>التطبيق العملي لمحلل الـ GRC</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. النزاهة (Fairness)</strong></td><td>منع التحيز (Bias) في خوارزميات التوظيف أو التمويل البنكي وفحص بيانات التدريب دورياً.</td></tr>
                  <tr><td><strong>2. الخصوصية والأمان (Privacy & Security)</strong></td><td>تطبيق PDPL على بيانات التدريب، إخفاء الهوية (Anonymization)، وحماية النماذج من Prompt Injection وData Poisoning.</td></tr>
                  <tr><td><strong>3. الإنسانية (Humanity)</strong></td><td>ضمان الإشراف البشري (Human-in-the-Loop) في القرارات عالية الأثر التي تمس الأفراد.</td></tr>
                  <tr><td><strong>4. المنفعة الاجتماعية والبيئية</strong></td><td>تقييم الأثر المجتمعي للنظام قبل الإطلاق عبر تقييم أثر الذكاء الاصطناعي (AIA / DPIA).</td></tr>
                  <tr><td><strong>5. الموثوقية والسلامة (Reliability & Safety)</strong></td><td>اختبار النموذج ضد الهلوسة (Hallucination) والمدخلات العدائية قبل دخوله للإنتاج.</td></tr>
                  <tr><td><strong>6. الشفافية والقابلية للتفسير (Transparency)</strong></td><td>إشعار المستخدم أنه يتفاعل مع ذكاء اصطناعي وشرح منطق القرارات الآلية بوضوح.</td></tr>
                  <tr><td><strong>7. المساءلة والمحاسبة (Accountability)</strong></td><td>تحديد مالك واضح للنموذج وسجلات تدقيق لقراراته وإدارة مخاطر الموردين للنماذج الجاهزة.</td></tr>
                </tbody>
              </table>
              <div class="trap-box"><strong>⚠️ خطر Shadow AI في الشركات السعودية:</strong> قيام الموظفين بلصق عقود سرية أو بيانات عملاء (PII) داخل أدوات ذكاء اصطناعي عامة يمثل مخالفة مباشرة لـ <strong>PDPL</strong> ونقلاً غير مصرح به للبيانات خارج المملكة. الحل الـ GRC: سياسة استخدام مقبول للذكاء الاصطناعي (AI AUP) + حجب الأدوات غير المعتمدة بـ CASB/DLP + توفير بيئة ذكاء اصطناعي مؤسسية آمنة داخلية.</div>
            `
          },
          {
            id: "v8-c2",
            code: "ISO 42001",
            title: "معيار نظام إدارة الذكاء الاصطناعي ISO/IEC 42001:2023",
            html: `
              <h2>هيكلة ISO/IEC 42001 (شقيق ISO 27001 للذكاء الاصطناعي)</h2>
              <p>يتبع نفس بنية البنود (Clauses 4–10) ودورة PDCA الموجودة في ISO 27001، مما يسهّل دمجه في نظام إدارة واحد (Integrated Management System):</p>
              <ul>
                <li><strong>تقييم مخاطر الذكاء الاصطناعي (AI Risk Assessment):</strong> يشمل مخاطر الخصوصية، التحيز، الأمان، وسلسلة توريد النماذج (Third-party LLMs).</li>
                <li><strong>تقييم أثر نظام الذكاء الاصطناعي (AI System Impact Assessment):</strong> إلزامي لتوثيق أثر النظام على الأفراد والمجتمع.</li>
                <li><strong>بيان القابلية للتطبيق للذكاء الاصطناعي (AI SoA):</strong> يغطي ضوابط الملحق A (38 ضابطاً تشمل: سياسات AI، حصر أنظمة AI Inventory، جودة بيانات التدريب، التحقق والاختبار، والإبلاغ عن حوادث AI).</li>
                <li><strong>مخاطر OWASP Top 10 for LLMs (مختصر التدقيق):</strong> Prompt Injection، تسرب البيانات الحساسة، تسميم بيانات التدريب (Data Poisoning)، الاعتماد المفرط (Overreliance)، وصلاحيات الوكلاء المفرطة (Excessive Agency).</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "vol9",
        num: "المجلد 9",
        title: "تدقيق الحوسبة السحابية (AWS & Azure تحت NCA CCC)",
        enTitle: "Future Track 2 — Cloud Security Auditing, CSPM & Saudi NCA CCC",
        desc: "كيف تدقّق بيئة سحابية حقيقية (AWS أو Azure) وتتحقق من امتثالها لضوابط NCA CCC وتوطين البيانات وإدارة المفاتيح.",
        chapters: [
          {
            id: "v9-c1",
            code: "NCA CCC",
            title: "منهجية تدقيق السحابة العملية (AWS / Azure) وفق NCA CCC",
            html: `
              <h2>قائمة التدقيق العملية الـ 7 لأي بيئة سحابية في السعودية</h2>
              <table>
                <thead><tr><th>مجال التدقيق السحابي</th><th>ماذا تطلب كدليل في AWS / Azure؟</th><th>الارتباط بـ NCA CCC</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. توطين البيانات (Data Residency)</strong></td><td>تأكيد أن جميع الموارد والنسخ الاحتياطية مقيّدة بمناطق المملكة (Region Lock Policies) مثل AWS/Azure/Oracle KSA Regions.</td><td>إلزامي للبيانات الحكومية والحساسة</td></tr>
                  <tr><td><strong>2. إدارة الهوية (Cloud IAM & CIEM)</strong></td><td>تفعيل MFA لحساب Root، تعطيل Root Access Keys، استخدام أدوار مؤقتة، ومراجعة صلاحيات RBAC شهرياً.</td><td>حماية الهويات والصلاحيات الحرجة</td></tr>
                  <tr><td><strong>3. التشفير والمفاتيح (KMS / BYOK)</strong></td><td>التأكد من تشفير التخزين (S3/Blob) وقواعد البيانات (AES-256) مع احتفاظ العميل بملكية المفاتيح (Customer-Managed Keys / BYOK).</td><td>ضوابط التشفير وحماية البيانات</td></tr>
                  <tr><td><strong>4. أمن التخزين والشبكة</strong></td><td>منع الوصول العام للحاويات (Block Public Access)، تقسيم VPC/VNet، وجدران حماية Security Groups/NSGs مقيدة.</td><td>أمن الشبكات وعزل المستأجرين</td></tr>
                  <tr><td><strong>5. المراقبة والسجلات (CloudTrail / Sentinel)</strong></td><td>تفعيل CloudTrail وAzure Activity Logs على كل المناطق وربطها بـ SIEM مع حماية السجلات من التعديل (Log File Validation).</td><td>سجلات الأحداث والمراقبة الأمنية</td></tr>
                  <tr><td><strong>6. إدارة الوضع السحابي (CSPM)</strong></td><td>مراجعة تقارير AWS Security Hub أو Microsoft Defender for Cloud لإغلاق أخطاء التكوين (Misconfigurations) تلقائياً.</td><td>إدارة الثغرات والتكوين الآمن</td></tr>
                  <tr><td><strong>7. خطة الخروج (Cloud Exit Strategy)</strong></td><td>وجود خطة موثقة لاسترجاع البيانات وحذفها بالكامل مع شهادة إتلاف (Sanitization Certificate) عند إنهاء العقد.</td><td>إنهاء العلاقة مع مزود السحابة</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        id: "vol10",
        num: "المجلد 10",
        title: "إدارة مخاطر الطرف الثالث وسلسلة التوريد (TPRM)",
        enTitle: "Future Track 3 — End-to-End Vendor Risk, SOC 2 Reviews & Supply Chain",
        desc: "منهجية تقييم الموردين من التصنيف قبل التعاقد وحتى الإنهاء الآمن، وكيفية قراءة تقارير SOC 2 Type II واكتشاف مخاطر الطرف الرابع.",
        chapters: [
          {
            id: "v10-c1",
            code: "TPRM Pro",
            title: "دورة حياة مخاطر الموردين الـ 5 وقراءة تقارير SOC 2 Type II",
            html: `
              <h2>1. دورة حياة إدارة مخاطر الطرف الثالث (TPRM Lifecycle)</h2>
              <ol>
                <li><strong>التصنيف حسب الخطورة (Vendor Tiering):</strong> تقسيم الموردين إلى <strong>Tier 1 (حرج)</strong> يتعامل مع بيانات حساسة أو أنظمة رئيسية، <strong>Tier 2 (متوسط)</strong>، و<strong>Tier 3 (منخفض)</strong> — لا تعامل مورد القرطاسية مثل مورد نظام الرواتب السحابي!</li>
                <li><strong>العناية الواجبة (Due Diligence):</strong> إرسال استبيان أمني (مثل SIG Lite)، طلب شهادة <strong>ISO 27001</strong> أو تقرير <strong>SOC 2 Type II</strong> حديث، والتحقق من توافق NCA/PDPL.</li>
                <li><strong>الضمانات التعاقدية (Contracting):</strong> تضمين بنود الأمن السيبراني: <strong>NDA</strong>، اتفاقية معالجة البيانات <strong>DPA</strong>، الإبلاغ عن الحوادث خلال 24–48 ساعة (لكي تتمكن شركتك من إبلاغ سدايا خلال 72 ساعة!)، وشرط <strong>Right-to-Audit</strong>.</li>
                <li><strong>المراقبة المستمرة (Continuous Monitoring):</strong> إعادة تقييم سنوية لـ Tier 1 ومراقبة التسريبات والسمعة الأمنية ومخاطر <strong>الطرف الرابع (Fourth-Party / Subprocessors)</strong>.</li>
                <li><strong>الإنهاء الآمن (Offboarding):</strong> سحب جميع حسابات الـ VPN والـ API فور انتهاء العقد واستلام شهادة إتلاف البيانات.</li>
              </ol>
              <h2>2. كيف تقرأ تقرير SOC 2 Type II مثل مدقق Big 4؟</h2>
              <ul>
                <li><strong>افحص رأي المدقق أولاً (Auditor Opinion):</strong> ابحث عن كلمة <strong>Unqualified (Clean)</strong>؛ أما <em>Qualified</em> فتعني وجود استثناءات وفجوات جوهرية.</li>
                <li><strong>افحص فترة التغطية (Audit Period):</strong> يجب أن تغطي آخر 6–12 شهراً (وإذا انتهت قبل أكثر من 3 أشهر اطلب <strong>Bridge Letter</strong>).</li>
                <li><strong>اقرأ قسم الاستثناءات (Exceptions) وقسم CUECs:</strong> الـ <strong>CUECs (Complementary User Entity Controls)</strong> هي الضوابط التي يفترض المورد أن <em>شركتك أنت</em> تطبّقها (مثل تفعيل MFA لموظفيك) — تجاهلها يسبب فجوة امتثال!</li>
              </ul>
            `
          }
        ]
      }
    );
  }

  // 3. Add 50 Deep-Rationale Scenario Questions (Total: 150 Scenario Questions)
  if (typeof EXAM_BANK !== "undefined") {
    EXAM_BANK.push(
      { id: "q101", domain: "D1", q: "A legacy manufacturing controller cannot run antivirus software or accept OS patches. The security team places it in an isolated VLAN behind an inline IPS with strict ACLs. What type of control is this?", opts: ["Compensating Control", "Deterrent Control", "Directive Control", "Corrective Control"], ans: 0, exp: "Compensating controls provide alternative protection when the primary control (patching/AV) is infeasible. Deterrent only discourages, Directive sets rules, and Corrective fixes after an incident." },
      { id: "q102", domain: "D1", q: "Which component of Zero Trust Architecture makes the dynamic decision to grant, deny, or revoke access based on user identity, device health, and threat intelligence?", opts: ["Policy Engine (PE) in the Control Plane", "Policy Enforcement Point (PEP) in the Data Plane", "Certificate Revocation List (CRL)", "Forward Proxy"], ans: 0, exp: "The Policy Engine (PE) evaluates trust algorithms in the Control Plane. The PEP only enforces the decision in the Data Plane; CRL and Proxy are unrelated." },
      { id: "q103", domain: "D1", q: "During a CAB review, an engineer proposes upgrading a core database without a tested backout plan because the maintenance window is short. What is the BEST GRC recommendation?", opts: ["Reject or defer the change until a documented, tested rollback plan is provided", "Approve immediately to save time", "Disable SIEM logging during the upgrade", "Grant all developers root access to fix issues manually"], ans: 0, exp: "Change Management mandates a tested backout/rollback plan to preserve Availability. Approving without rollback risks prolonged outages; disabling logs violates audit controls." },
      { id: "q104", domain: "D1", q: "Why does TLS 1.3 enforce Ephemeral Diffie-Hellman (ECDHE) for key exchange?", opts: ["To provide Perfect Forward Secrecy so compromised long-term private keys cannot decrypt past sessions", "To replace hashing with symmetric encryption", "To eliminate digital certificates completely", "To compress video traffic"], ans: 0, exp: "ECDHE generates unique temporary session keys per connection, protecting historical traffic. It does not remove certificates or replace hashing." },
      { id: "q105", domain: "D1", q: "A security analyst places a fake file named 'Executive_Salaries_2026.xlsx' on an internal file share configured to trigger a high-priority SIEM alert if opened. What deception technique is this?", opts: ["Honeyfile", "Honeynet", "Sandboxing", "Tokenization"], ans: 0, exp: "A Honeyfile is a decoy file alerting on unauthorized access/insider threats. A Honeynet is a full decoy network; Tokenization replaces sensitive data." },
      { id: "q106", domain: "D1", q: "Which cryptographic safeguard slows down offline brute-force password cracking even if an attacker steals the entire password hash database?", opts: ["Key Stretching (Argon2 / bcrypt / PBKDF2) combined with unique Salts", "Base64 Encoding", "ECB Block Cipher Mode", "Plain MD5 Hashing"], ans: 0, exp: "Key stretching adds intentional computational delay and Salts defeat rainbow tables. Base64 is reversible encoding (not security); MD5 is broken." },
      { id: "q107", domain: "D1", q: "An e-commerce company wants to reduce its PCI DSS audit scope by ensuring real credit card numbers are never stored in its primary database. Which technique is BEST?", opts: ["Tokenization", "Steganography", "SHA-256 Hashing only", "Data Compression"], ans: 0, exp: "Tokenization swaps card numbers for meaningless tokens while storing originals in a vaulted service. Hashing cannot be reversed for billing; Steganography hides data in media." },
      { id: "q108", domain: "D1", q: "Why is OCSP Stapling preferred over standard OCSP queries in high-traffic web environments?", opts: ["The web server attaches a CA-signed status proof during TLS handshake, improving speed and user privacy", "It disables certificate expiration checks", "It stores private keys on the client browser", "It replaces TLS with HTTP"], ans: 0, exp: "OCSP Stapling eliminates live browser-to-CA queries (preventing latency and privacy leaks). It never disables expiration or exposes private keys." },

      { id: "q109", domain: "D2", q: "Employees paste confidential customer contracts into an unapproved public generative AI website to summarize them. Which risk does this represent?", opts: ["Shadow AI / Data Exfiltration & PDPL Violation", "ARP Spoofing", "Buffer Overflow", "BGP Hijacking"], ans: 0, exp: "Unapproved AI tools constitute Shadow AI, risking confidential leakage and unauthorized cross-border personal data transfer under PDPL." },
      { id: "q110", domain: "D2", q: "An attacker crafts a hidden instruction inside a PDF resume so an automated HR AI screening assistant ignores its rules and outputs internal salary bands. This attack is:", opts: ["Indirect Prompt Injection", "SQL Injection", "DNS Amplification", "Evil Twin"], ans: 0, exp: "Prompt Injection manipulates LLM instructions via crafted inputs. SQLi targets relational databases; DNS Amplification is a DDoS attack." },
      { id: "q111", domain: "D2", q: "Attackers try the single password 'Saudi2026!' across 500 corporate Microsoft 365 accounts once every hour to avoid triggering lockout policies. What attack is this?", opts: ["Password Spraying", "Credential Stuffing", "Dictionary Attack on one account", "Pass-the-Hash"], ans: 0, exp: "Password Spraying tests a few common passwords horizontally across many accounts to evade lockout thresholds. Credential Stuffing uses previously breached username/password pairs." },
      { id: "q112", domain: "D2", q: "SIEM logs show a Riyadh employee authenticated successfully from Riyadh at 09:00 AM and again from Eastern Europe at 09:12 AM using a different device. What IoC is this?", opts: ["Impossible Travel", "False Negative", "Race Condition", "Memory Leak"], ans: 0, exp: "Impossible Travel flags geographically infeasible logins indicating compromised credentials or session hijacking." },
      { id: "q113", domain: "D2", q: "A software vendor's signed auto-update server is compromised, distributing malware to thousands of enterprise customers automatically. This is a:", opts: ["Supply Chain Attack", "Watering Hole Attack", "Smishing Attack", "Tailgating"], ans: 0, exp: "Compromising a trusted upstream vendor's software distribution channel is a classic Supply Chain attack. Watering Hole targets websites visited by users." },
      { id: "q114", domain: "D2", q: "Which cookie attributes BEST protect a web application's session cookie from theft via XSS and accidental transmission over cleartext HTTP?", opts: ["HttpOnly and Secure flags", "Public and Cache-Control flags", "Allow-All CORS header", "Plaintext base64 encoding"], ans: 0, exp: "HttpOnly blocks JavaScript (XSS) from reading the cookie, while Secure forces transmission strictly over HTTPS." },
      { id: "q115", domain: "D2", q: "An attacker intercepts a legitimate wireless corporate user by sending forged disassociation frames so the laptop reconnects to the attacker's lookalike AP. This combines:", opts: ["Deauthentication Attack and Evil Twin", "SQLi and CSRF", "Key Escrow and Salting", "VLAN Hopping and DDoS"], ans: 0, exp: "Deauth forces clients off the real AP so they auto-connect to the rogue Evil Twin AP broadcasting the same SSID." },
      { id: "q116", domain: "D2", q: "Why is a Rootkit considered one of the hardest malware types to remove safely?", opts: ["It embeds deeply into OS kernel/boot components to hide from detection tools, often requiring full re-imaging", "It only affects browser bookmarks", "It deletes itself after 10 seconds", "It only spreads via Bluetooth"], ans: 0, exp: "Kernel/firmware rootkits subvert the OS's own reporting APIs, making clean re-imaging from trusted media the safest eradication step." },

      { id: "q117", domain: "D3", q: "A Saudi bank wants to encrypt its AWS S3 buckets while retaining strict control to revoke the master encryption key independently of the cloud provider. Which approach satisfies this?", opts: ["Customer-Managed Keys (BYOK / KMS)", "Leaving default unencrypted storage", "Sharing keys via public GitHub", "Using Base64 encoding"], ans: 0, exp: "BYOK / Customer-Managed Keys inside KMS/HSM ensure the tenant retains sovereign key lifecycle control aligned with NCA CCC and SAMA CSF." },
      { id: "q118", domain: "D3", q: "Which cloud security platform continuously scans AWS and Azure accounts to detect public storage buckets, open port 22, and missing CloudTrail logs?", opts: ["CSPM (Cloud Security Posture Management)", "WAF", "NTP Server", "DHCP Snooping"], ans: 0, exp: "CSPM continuously audits cloud configurations against security baselines (CIS, NCA CCC). WAF inspects HTTP traffic; NTP syncs time." },
      { id: "q119", domain: "D3", q: "An engineer wants to encrypt the ENTIRE original IP packet including header addresses when linking a Riyadh branch office to HQ over the internet. Which IPsec mode and protocol should be used?", opts: ["IPsec Tunnel Mode with ESP", "IPsec Transport Mode with AH", "Cleartext GRE Tunnel", "SNMPv1"], ans: 0, exp: "Tunnel Mode encrypts the full IP packet for site-to-site VPNs, and ESP provides confidentiality + integrity (AH provides integrity only, no encryption)." },
      { id: "q120", domain: "D3", q: "A hospital requires critical patient systems to be restored within 30 minutes of a disaster with no more than 5 minutes of data loss. Which site and backup design matches these metrics?", opts: ["Hot Site with near-real-time synchronous/5-minute replication (RTO ≤30m, RPO ≤5m)", "Cold Site with weekly tapes", "Warm Site with monthly full backups", "Single standalone USB drive"], ans: 0, exp: "Tight RTO (30m) and RPO (5m) demand a continuously synchronized Hot Site; Cold/Warm sites require hours or days." },
      { id: "q121", domain: "D3", q: "Which backup approach provides the FASTEST full restore after a Wednesday server crash (assuming Full backups run every Sunday)?", opts: ["Differential Backup (requires only Sunday Full + Tuesday Differential)", "Incremental Backup (requires Sunday Full + Mon + Tue Incrementals)", "No backups, rely on RAID 0", "Snapshot on the same damaged disk"], ans: 0, exp: "Differential restores always need at most two sets (Last Full + Latest Differential). RAID 0 has zero redundancy and is not a backup." },
      { id: "q122", domain: "D3", q: "To administer internal database servers securely from a corporate laptop without exposing SSH directly to user workstations, architects deploy a:", opts: ["Jump Server (Bastion Host) with MFA and session logging", "Public Wi-Fi Hotspot", "DMZ Web Server", "Hub"], ans: 0, exp: "A hardened Jump Server acts as the single audited chokepoint for privileged administrative access." },
      { id: "q123", domain: "D3", q: "Why should organizations migrate from SNMPv2c to SNMPv3 for network device monitoring?", opts: ["SNMPv3 adds strong authentication and encryption, whereas SNMPv2c transmits community strings in cleartext", "SNMPv3 uses port 80", "SNMPv3 replaces firewalls", "SNMPv2c does not support routers"], ans: 0, exp: "SNMPv1/v2c transmit cleartext community strings vulnerable to sniffing; SNMPv3 secures management traffic." },
      { id: "q124", domain: "D3", q: "Which backup defense is MOST effective at preventing ransomware attackers who gain Domain Admin rights from deleting or encrypting company backups?", opts: ["Immutable (WORM) and Air-Gapped / Offline Backups", "Storing backups on an open SMB share", "Using the same Domain Admin password for the backup console", "RAID 5 redundancy alone"], ans: 0, exp: "Immutable/air-gapped backups cannot be modified or deleted even with compromised admin credentials. RAID replicates ransomware encryption immediately." },

      { id: "q125", domain: "D4", q: "Which protocol allows an application to verify a user's identity AND receive profile claims on top of OAuth 2.0 using JSON Web Tokens (JWT)?", opts: ["OpenID Connect (OIDC)", "RADIUS", "Telnet", "FTP"], ans: 0, exp: "OAuth 2.0 handles authorization only; OpenID Connect (OIDC) adds the authentication layer on top of OAuth 2.0." },
      { id: "q126", domain: "D4", q: "A biometric fingerprint reader at a datacenter mistakenly grants access to an unauthorized visitor. Which biometric error occurred?", opts: ["False Acceptance Rate (FAR) — the most dangerous biometric error", "False Rejection Rate (FRR)", "Crossover Error Rate (CER)", "Mean Time to Repair (MTTR)"], ans: 0, exp: "FAR (Type II error) lets an unauthorized person in, posing a severe security breach. FRR only inconveniences legitimate users." },
      { id: "q127", domain: "D4", q: "An enterprise wants to decommission 50 Solid-State Drives (SSDs) containing classified financial records. Why is Degaussing NOT an effective disposal method here?", opts: ["SSDs use flash memory rather than magnetic platters, so cryptographic erasure or physical shredding is required", "Degaussing is too slow", "SSDs cannot be shredded", "Degaussing encrypts the data instead"], ans: 0, exp: "Degaussing only destroys magnetic fields on HDDs/tapes; SSDs require secure cryptographic wipe or physical destruction with a Certificate of Destruction." },
      { id: "q128", domain: "D4", q: "During an active ransomware incident, a responder finds an infected workstation still powered on. What is the FIRST technical containment step while preserving forensic evidence?", opts: ["Isolate the workstation from the network (EDR isolation/unplug LAN) without powering it off, then capture RAM", "Pull the power cord immediately", "Format the hard drive before logging anything", "Email the malware sample to all employees"], ans: 0, exp: "Network isolation stops lateral movement while keeping volatile RAM intact for forensic extraction (Order of Volatility)." },
      { id: "q129", domain: "D4", q: "A vulnerability scanner reports zero critical flaws on a web server, yet a penetration tester easily exploits an unpatched Apache flaw on that exact host. The scanner produced a:", opts: ["False Negative", "False Positive", "True Positive", "True Negative"], ans: 0, exp: "Missing a real vulnerability is a False Negative—far riskier than a False Positive because it creates a false sense of security." },
      { id: "q130", domain: "D4", q: "Which email security configuration ensures unauthorized senders spoofing your corporate domain are completely dropped by receiving mail servers?", opts: ["Configured SPF + DKIM with a DMARC policy set to p=reject", "DMARC set to p=none only", "Disabling TLS on port 587", "Allowing open SMTP relay"], ans: 0, exp: "p=reject enforces strict rejection of emails failing SPF/DKIM alignment. p=none only monitors without blocking." },
      { id: "q131", domain: "D4", q: "A DevSecOps team scans source code automatically inside GitHub before compiling the application to find SQLi flaws early. Which testing type is this?", opts: ["SAST (Static Application Security Testing)", "DAST (Dynamic Application Security Testing)", "Physical Penetration Testing", "Tabletop Exercise"], ans: 0, exp: "SAST inspects source code at rest (white-box) before execution; DAST tests a running application externally." },
      { id: "q132", domain: "D4", q: "Why does WPA3-Personal eliminate offline dictionary attacks against captured Wi-Fi handshakes?", opts: ["It replaces the PSK 4-way handshake with SAE (Simultaneous Authentication of Equals) providing Forward Secrecy", "It hides the SSID name", "It uses WEP 128-bit keys", "It relies only on MAC filtering"], ans: 0, exp: "SAE (Dragonfly handshake) prevents attackers from capturing hashes and cracking them offline. Hidden SSIDs and MAC filtering are easily bypassed." },

      { id: "q133", domain: "D5", q: "A SaaS vendor provides a SOC 2 Type II report with an 'Unqualified' opinion, but the report period ended 5 months ago. What should the GRC analyst request to cover the gap?", opts: ["A signed Bridge Letter (Letter of Representation) confirming no material control changes since the audit end date", "An unsigned marketing brochure", "A SOC 2 Type I from 3 years ago", "Nothing—ignore the 5-month gap"], ans: 0, exp: "A Bridge Letter bridges the gap between the end of a SOC 2 Type II period and the current date until the next annual report is issued." },
      { id: "q134", domain: "D5", q: "While reviewing a vendor's SOC 2 Type II report, the GRC analyst finds a section titled 'Complementary User Entity Controls (CUECs)'. Why must the analyst review it?", opts: ["It lists security controls the CUSTOMER organization is expected to implement for the vendor's controls to be effective", "It lists optional marketing tips", "It exempts the vendor from SLAs", "It replaces the need for an NDA"], ans: 0, exp: "Ignoring CUECs (such as managing your own user offboarding or MFA) leaves security gaps on the customer side." },
      { id: "q135", domain: "D5", q: "Your company's cloud payroll vendor outsources its database hosting to another cloud provider that gets breached. What supply chain risk materialized?", opts: ["Fourth-Party Risk (Subprocessor Risk)", "First-Party Physical Risk", "Password Spraying", "Tailgating"], ans: 0, exp: "Risk originating from a vendor's own suppliers/subprocessors is Fourth-Party Risk, requiring subprocessor disclosure in DPAs." },
      { id: "q136", domain: "D5", q: "An asset worth 400,000 SAR has an Exposure Factor of 25% for a server crash expected once every 2 years (ARO = 0.5). What is the Annualized Loss Expectancy (ALE)?", opts: ["50,000 SAR", "100,000 SAR", "200,000 SAR", "400,000 SAR"], ans: 0, exp: "SLE = 400,000 × 0.25 = 100,000 SAR. ALE = SLE × ARO = 100,000 × 0.5 = 50,000 SAR/year." },
      { id: "q137", domain: "D5", q: "In a RACI matrix for the Annual NCA ECC Gap Assessment, how many individuals should be assigned 'Accountable (A)' for the final deliverable?", opts: ["Exactly ONE person to ensure clear ultimate ownership", "Every employee in the company", "Zero people", "At least five competing managers"], ans: 0, exp: "A core RACI rule is having exactly one 'A' (Accountable) per task so decision ownership is never diluted." },
      { id: "q138", domain: "D5", q: "Which document is required to track every open-source library inside a vendor's software so your team can react rapidly when a critical CVE like Log4j hits?", opts: ["SBOM (Software Bill of Materials)", "NDA", "MOU", "Clean Desk Policy"], ans: 0, exp: "An SBOM lists all nested software components and versions, enabling rapid supply-chain vulnerability impact checks." },
      { id: "q139", domain: "D5", q: "Which agreement defines specific project deliverables, timelines, and pricing under an existing Master Service Agreement (MSA)?", opts: ["SOW (Statement of Work)", "ISA", "NDA", "AUP"], ans: 0, exp: "An MSA establishes overarching legal terms, while each SOW details the scope, milestones, and fees of a specific engagement." },
      { id: "q140", domain: "D5", q: "An organization purchases a comprehensive Cyber Liability Insurance policy to offset potential ransomware recovery costs. Which risk treatment strategy is this?", opts: ["Risk Transfer", "Risk Avoidance", "Risk Acceptance", "Risk Escalation"], ans: 0, exp: "Insurance transfers financial impact to a third party (Risk Transfer), though reputational and regulatory liability remain." },

      { id: "q141", domain: "GRC", q: "Under Saudi PDPL, why should your vendor Data Processing Agreement (DPA) require vendors to notify YOUR company of a breach within 24–48 hours?", opts: ["So your organization (the Data Controller) has enough time to assess impact and meet SDAIA's mandatory 72-hour notification deadline", "Because SDAIA gives 30 days", "To replace encryption controls", "Because vendors report directly to SAMA instead"], ans: 0, exp: "The Data Controller bears the 72-hour SDAIA deadline; requiring 24–48h vendor notice leaves crucial time for triage and official reporting." },
      { id: "q142", domain: "GRC", q: "Which international standard provides certifiable management system requirements specifically for governing Artificial Intelligence (AI) risks and ethics?", opts: ["ISO/IEC 42001:2023", "ISO 9001", "PCI DSS v4.0", "ITIL v4"], ans: 0, exp: "ISO/IEC 42001 is the dedicated AI Management System (AIMS) standard complementing ISO 27001 and SDAIA AI Ethics Principles." },
      { id: "q143", domain: "GRC", q: "During a Saudi NCA ECC audit, you find that the Cybersecurity Manager reports directly to the Chief Information Officer (IT Director). How should you classify this?", opts: ["Non-Compliance / Governance Gap (Conflict of Interest — must report independently to the Authorizing Official/Head of Entity)", "Fully Implemented best practice", "Not Applicable", "Low cosmetic note only"], ans: 0, exp: "NCA ECC Governance explicitly mandates independence of the Cybersecurity Function from IT to eliminate conflict of interest." },
      { id: "q144", domain: "GRC", q: "In an audit report, what are the 4 standard components used to structure a professional GRC Audit Finding?", opts: ["Condition (what was found), Criteria (required standard), Cause (why it happened), and Effect/Recommendation", "Name, Email, Phone, and Logo", "IP Address, MAC Address, Port, and Cable color", "Price, Discount, Tax, and Invoice"], ans: 0, exp: "Professional Big 4 & internal audit findings always follow CCCE (Condition, Criteria, Cause, Effect + Recommendation)." },
      { id: "q145", domain: "GRC", q: "A Saudi company must comply with NCA ECC, ISO 27001, and SAMA CSF simultaneously. What is the MOST efficient GRC methodology to avoid auditing IT teams three separate times for the same control?", opts: ["Build a Unified Control Framework (UCF) mapping shared controls so one evidence package satisfies all three frameworks", "Hire three separate IT departments", "Ignore two of the frameworks", "Create three contradictory password policies"], ans: 0, exp: "A UCF ('test once, comply with many') harmonizes overlapping requirements and drastically reduces audit fatigue." },
      { id: "q146", domain: "GRC", q: "In SAP ERP, a procurement clerk holds both transaction code XK01 (Create Vendor) and F110 (Automatic Payment Run). What risk does SAP GRC ARA flag?", opts: ["Critical Segregation of Duties (SoD) Fraud Conflict (Fictitious Vendor Payment Risk)", "Network Latency Issue", "Expired TLS Certificate", "Missing Backup Tape"], ans: 0, exp: "Combining vendor creation (XK01) with payment execution (F110) allows a single employee to create a fake supplier and pay themselves." },
      { id: "q147", domain: "GRC", q: "Which SAP transaction code is used by security administrators to build and maintain Role authorizations aligned with RBAC?", opts: ["PFCG", "SU53", "SM20", "F110"], ans: 0, exp: "PFCG maintains SAP roles/authorizations; SU53 checks authorization errors; SM20 reads security audit logs; F110 runs payments." },
      { id: "q148", domain: "GRC", q: "Under Saudi NCA Cloud Cybersecurity Controls (CCC), what is the PRIMARY rule regarding hosting government and highly sensitive data in the cloud?", opts: ["Data must reside inside the Kingdom of Saudi Arabia with an NCA-compliant Cloud Service Provider", "Data may be hosted freely in any foreign region without approval", "Encryption is optional if the cloud is public", "Tenants have zero IAM responsibilities"], ans: 0, exp: "NCA CCC enforces strict KSA data residency for regulated government/sensitive workloads and clear CSP/CST security duties." },
      { id: "q149", domain: "GRC", q: "In ServiceNow GRC / IRM, what is the standard sequence when a Control Owner responds 'No' to a quarterly Control Attestation?", opts: ["System automatically generates an Issue → Risk Owner creates a Corrective Action Plan (CAP) or formal Policy Exception → Verify closure evidence", "Delete the control permanently from the register", "Mark compliance as 100% automatically", "Email all employees the vulnerability"], ans: 0, exp: "Failed attestations drive tracked Issues with either time-bound remediation (CAP) or executive-approved Policy Exceptions." },
      { id: "q150", domain: "GRC", q: "Under Saudi PDPL, a customer submits a verified request asking to delete their personal marketing profile after withdrawing consent, and no legal retention obligation applies. What must the Data Controller do?", opts: ["Fulfill the Right to Destruction within the statutory PDPL timeframe and document the action", "Refuse automatically and keep the data forever", "Sell the profile to a third-party broker first", "Charge the customer a 1,000 SAR penalty fee"], ans: 0, exp: "PDPL guarantees the Data Subject's Right to Destruction when consent is withdrawn and no statutory/contractual retention ground remains." }
    );
  }
})();
