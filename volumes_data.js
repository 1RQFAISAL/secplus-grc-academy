window.STUDY_VOLUMES = [
  {
    id: "vol1",
    num: "المجلد 1",
    title: "مفاهيم الأمن العامة والضوابط والتشفير",
    enTitle: "CompTIA Security+ Domain 1 (12%) — Objectives 1.1 to 1.4",
    desc: "التغطية الكاملة لضوابط الأمن، ثالوث CIA، الثقة الصفرية Zero Trust، إدارة التغيير CAB، والتشفير وPKI من الجلدة للجلدة.",
    chapters: [
      {
        id: "v1-c1",
        code: "Obj 1.1",
        title: "فئات ووظائف الضوابط الأمنية (Security Controls)",
        html: `
          <h2>أولاً: تصنيف الضوابط حسب الطبيعة (Categories)</h2>
          <p>في اختبار Security+ وفي عمل الـ GRC، كل ضابط أمني يُصنّف وفق محورين: <strong>فئته (كيف يُنفّذ)</strong> و<strong>وظيفته (متى وماذا يفعل)</strong>.</p>
          <table>
            <thead><tr><th>الفئة (Category)</th><th>التعريف الدقيق</th><th>أمثلة عملية في الشركات</th></tr></thead>
            <tbody>
              <tr><td><strong>Technical (تقنية)</strong></td><td>ضوابط تُطبّق عبر الأنظمة والبرمجيات والأجهزة التقنية</td><td>Firewalls, IDS/IPS, Antivirus/EDR, Encryption, ACLs, MFA, SIEM, Smart Cards</td></tr>
              <tr><td><strong>Managerial (إدارية — قلب الـ GRC)</strong></td><td>ضوابط تركز على التوجيه والتخطيط وإدارة المخاطر والسياسات</td><td>Security Policies, Risk Assessments, Gap Analysis, Risk Register, Audits, Vendor Due Diligence</td></tr>
              <tr><td><strong>Operational (تشغيلية)</strong></td><td>ضوابط ينفّذها البشر في العمليات اليومية</td><td>Security Awareness Training, Security Guards, Background Checks, Incident Drills, Patch Procedures</td></tr>
              <tr><td><strong>Physical (مادية)</strong></td><td>ضوابط ملموسة تحمي المباني والأصول والأشخاص</td><td>Bollards, Fencing, Access Control Vestibule (Mantrap), Badges, Biometric Locks, CCTV, Lighting</td></tr>
            </tbody>
          </table>

          <h2>ثانياً: تصنيف الضوابط حسب الوظيفة (Control Types)</h2>
          <ul>
            <li><strong>Preventive (وقائي):</strong> يمنع وقوع الحادث قبل حدوثه — مثل: جدار الحماية (Firewall)، التشفير، التدريب الوقائي، الحواجز الحديدية (Bollards)، وأقفال الأبواب.</li>
            <li><strong>Deterrent (رادع):</strong> يُثني المهاجم نفسياً قبل المحاولة لكنه لا يمنع مادياً — مثل: لافتات «المكان مراقب بالكاميرات»، الإضاءة القوية، وسياسة العقوبات التأديبية.</li>
            <li><strong>Detective (كاشف):</strong> يكتشف التهديد أثناء وقوعه أو بعده — مثل: أنظمة SIEM، مستشعرات IDS، مراجعة السجلات (Log Review)، كاميرات التسجيل، مستشعرات الحركة، ومراقبة سلامة الملفات (FIM).</li>
            <li><strong>Corrective (تصحيحي):</strong> يعالج آثار الحادث ويعيد النظام للعمل — مثل: استعادة النسخ الاحتياطي (Backups)، عزل جهاز مصاب، تثبيت التحديث الأمني (Patching)، وتفعيل خطة التعافي (DRP).</li>
            <li><strong>Compensating (تعويضي):</strong> بديل مؤقت أو دائم عندما يتعذر تطبيق الضابط الأصلي (مهم جداً في تدقيق NCA وPCI) — مثل: عزل جهاز طبي قديم لا يقبل التحديثات في VLAN منفصل خلف IPS.</li>
            <li><strong>Directive (توجيهي):</strong> يوجّه سلوك الأفراد عبر قواعد وتعليمات — مثل: سياسة الاستخدام المقبول (AUP)، إجراءات التشغيل القياسية (SOP)، ولافتات «للمصرح لهم فقط».</li>
          </ul>
          <div class="trap-box"><strong>⚠️ فخ اختبار SY0-701:</strong> إذا سألك السؤال عن «حارس أمن يطلب البطاقة عند البوابة»، الفئة <strong>Operational</strong> والوظيفة <strong>Preventive</strong>. أما «تقييم المخاطر قبل مشروع جديد» ففئته <strong>Managerial</strong> ووظيفته <strong>Preventive</strong>.</div>
        `
      },
      {
        id: "v1-c2",
        code: "Obj 1.2",
        title: "المفاهيم الأساسية: CIA، AAA، Zero Trust، الأمن المادي وتقنيات الخداع",
        html: `
          <h2>1. ثالوث CIA وعدم الإنكار (Non-Repudiation)</h2>
          <ul>
            <li><strong>Confidentiality (السرية):</strong> منع كشف البيانات لغير المصرح لهم. تتحقق بـ: التشفير (AES, TLS)، التحكم بالوصول (RBAC/ACL)، المصادقة متعددة العوامل (MFA)، وإخفاء البيانات (Masking).</li>
            <li><strong>Integrity (السلامة):</strong> ضمان عدم تعديل البيانات أثناء التخزين أو النقل. تتحقق بـ: دوال التجزئة (SHA-256)، التوقيع الرقمي، وFIM.</li>
            <li><strong>Availability (التوافر):</strong> بقاء الأنظمة متاحة للمستخدمين المصرح لهم. تتحقق بـ: التكرار (Redundancy)، موازنة الأحمال (Load Balancing)، النسخ الاحتياطي، وUPS.</li>
            <li><strong>Non-Repudiation (عدم الإنكار):</strong> إثبات قطعي لهوية منفّذ العملية بحيث لا يمكنه إنكارها قانونياً (يتم بالتوقيع الرقمي بالمفتاح الخاص + سجلات التدقيق).</li>
          </ul>

          <h2>2. إطار AAA (Authentication, Authorization, Accounting)</h2>
          <ul>
            <li><strong>Identification (التعريف):</strong> من تدّعي أنك؟ (اسم المستخدم / البريد).</li>
            <li><strong>Authentication (المصادقة):</strong> أثبت هويتك (كلمة مرور + رمز MFA أو شهادة رقمية).</li>
            <li><strong>Authorization (التفويض):</strong> ماذا يُسمح لك بفعله بعد الدخول؟ (قراءة فقط أم تعديل أم مدير؟).</li>
            <li><strong>Accounting (المحاسبة والتدقيق):</strong> تسجيل كل حركة قمت بها (الوقت، عنوان IP، الملفات المفتوحة) داخل SIEM/RADIUS/TACACS+.</li>
          </ul>

          <h2>3. معمارية الثقة الصفرية (Zero Trust Architecture — NIST SP 800-207)</h2>
          <p>تقوم على مبدأ <strong>Never Trust, Always Verify</strong> (لا ثقة تلقائية حتى داخل الشبكة الداخلية) وتنقسم إلى مستويين حاسمين في الاختبار:</p>
          <table>
            <thead><tr><th>المستوى (Plane)</th><th>المكونات الأساسية</th><th>الوظيفة</th></tr></thead>
            <tbody>
              <tr><td><strong>Control Plane (مستوى التحكم)</strong></td><td>Adaptive Identity • Threat Scope Reduction • Policy-Driven Access • <strong>Policy Engine (PE)</strong> • <strong>Policy Administrator (PA)</strong></td><td>العقل المدبّر: يقيّم حالة الجهاز وهوية المستخدم وخطر الجلسة ثم يقرر السماح أو الرفض.</td></tr>
              <tr><td><strong>Data Plane (مستوى البيانات)</strong></td><td>Implicit Trust Zones • Subject/System • <strong>Policy Enforcement Point (PEP)</strong></td><td>البوابة الفعلية: ينفّذ قرار الـ Control Plane ويفتح أو يقطع الاتصال في مسار البيانات مباشرة.</td></tr>
            </tbody>
          </table>

          <h2>4. الأمن المادي وتقنيات الخداع (Deception & Disruption)</h2>
          <ul>
            <li><strong>الأمن المادي:</strong> الحواجز المضادة للمركبات (<strong>Bollards</strong>)، غرفة البابين المتداخلين لمنع التسلل الخلفي (<strong>Access Control Vestibule / Mantrap</strong>)، الأسوار، مستشعرات الأشعة تحت الحمراء والضغط، وكاميرات المراقبة.</li>
            <li><strong>Honeypot (مصيدة فردية):</strong> خادم وهمي يجذب المهاجمين لدراسة أساليبهم وكشف وجودهم مبكراً.</li>
            <li><strong>Honeynet (شبكة مصائد):</strong> شبكة كاملة وهمية تحاكي بيئة إنتاج حقيقية.</li>
            <li><strong>Honeyfile (ملف فخ):</strong> ملف وهمي باسم مغرٍ مثل <code>Passwords_2026.xlsx</code> يُطلق تنبيهاً فورياً في SIEM بمجرد فتحه.</li>
            <li><strong>Honeytoken (رمز فخ):</strong> بيانات اعتماد وهمية (API Key أو سجل قاعدة بيانات مزيف) تكشف تسرب البيانات فوراً عند استخدامها.</li>
          </ul>
        `
      },
      {
        id: "v1-c3",
        code: "Obj 1.3",
        title: "إدارة التغيير المؤسسي (Change Management)",
        html: `
          <h2>لماذا إدارة التغيير جزء أساسي في Security+ وGRC؟</h2>
          <p>التعديلات العشوائية في الإنتاج تسبب أعطالاً وثغرات أمنية وفشلاً في التدقيق. إدارة التغيير تضمن دراسة الأثر والموافقة قبل أي تعديل.</p>
          <h2>1. العمليات الإدارية (Business Processes)</h2>
          <ul>
            <li><strong>Approval Process (CAB):</strong> رفع طلب تغيير (RFC) إلى مجلس اعتماد التغيير (Change Advisory Board) لمراجعة المخاطر.</li>
            <li><strong>Ownership & Stakeholders:</strong> تحديد مالك التغيير وإشعار جميع الإدارات المتأثرة مسبقاً.</li>
            <li><strong>Impact Analysis (تحليل الأثر):</strong> تقييم أثر التغيير على التوافر والأمان والأنظمة المرتبطة.</li>
            <li><strong>Test Results:</strong> إلزامية اختبار التغيير في بيئة تجريبية (Staging/Test) قبل الإنتاج.</li>
            <li><strong>Backout / Rollback Plan (خطة التراجع):</strong> خطوات دقيقة ومختبرة للعودة للوضع السابق فوراً إذا فشل التغيير.</li>
            <li><strong>Maintenance Window:</strong> تنفيذ التغيير في ساعات انخفاض الاستخدام (مثلاً 2:00 صباحاً يوم الجمعة).</li>
            <li><strong>SOP (إجراء التشغيل القياسي):</strong> توثيق الخطوات المتكررة بدقة لمنع الخطأ البشري.</li>
          </ul>
          <h2>2. الآثار التقنية والتوثيق</h2>
          <ul>
            <li><strong>Allow Lists / Deny Lists:</strong> تحديث قوائم السماح والمنع للتطبيقات أو جدار الحماية.</li>
            <li><strong>Restricted Activities & Downtime:</strong> تجميد التغييرات في المواسم الحرجة (Change Freeze) وتقدير وقت التوقف وإعادة التشغيل.</li>
            <li><strong>Legacy Applications & Dependencies:</strong> التحقق من عدم تعطل تطبيق قديم يعتمد على مكتبة محددة.</li>
            <li><strong>Documentation & Version Control:</strong> تحديث مخططات الشبكة (Diagrams)، تحديث السياسات، وإدارة الإصدارات (Git/CMDB).</li>
          </ul>
        `
      },
      {
        id: "v1-c4",
        code: "Obj 1.4",
        title: "الحلول التشفيرية والبنية التحتية للمفاتيح العامة (Cryptography & PKI)",
        html: `
          <h2>1. مقارنة التشفير المتماثل وغير المتماثل والتجزئة</h2>
          <table>
            <thead><tr><th>النوع</th><th>المفاتيح</th><th>الخوارزميات القياسية</th><th>السرعة</th><th>الاستخدام الصحيح</th></tr></thead>
            <tbody>
              <tr><td><strong>Symmetric (متماثل)</strong></td><td>مفتاح سري واحد مشترك</td><td>AES-128 / AES-256, ChaCha20</td><td>سريع جداً</td><td>تشفير الأقراص، قواعد البيانات، البيانات الضخمة</td></tr>
              <tr><td><strong>Asymmetric (غير متماثل)</strong></td><td>مفتاح عام (Public) + خاص (Private)</td><td>RSA (2048/4096), ECC, Diffie-Hellman (ECDHE)</td><td>أبطأ</td><td>تبادل مفاتيح الجلسة، الشهادات، التوقيع الرقمي</td></tr>
              <tr><td><strong>Hashing (تجزئة)</strong></td><td>بدون مفتاح (أحادي الاتجاه)</td><td>SHA-256, SHA-384, SHA-512, SHA-3</td><td>سريع جداً</td><td>التحقق من السلامة (Integrity)، تخزين كلمات المرور مع Salt</td></tr>
            </tbody>
          </table>

          <h2>2. أدوات حماية المفاتيح وكلمات المرور</h2>
          <ul>
            <li><strong>HSM (Hardware Security Module):</strong> جهاز مادي مقاوم للعبث يُستخدم على مستوى الخوادم والمؤسسات لتوليد وتخزين مفاتيح الـ CA والتشفير.</li>
            <li><strong>TPM (Trusted Platform Module):</strong> شريحة مدمجة داخل اللوحة الأم للحاسوب تحفظ مفاتيح BitLocker وتتحقق من سلامة الإقلاع (Measured Boot).</li>
            <li><strong>Key Escrow:</strong> حفظ نسخة احتياطية مشفّرة من مفتاح التشفير لدى جهة موثوقة لاستعادة البيانات عند فقدان المفتاح أو استقالة موظف.</li>
            <li><strong>Salting & Key Stretching:</strong> إضافة قيمة عشوائية فريدة (Salt) لكل كلمة مرور لإحباط جداول Rainbow Tables، واستخدام خوارزميات إبطاء متعمد (<strong>PBKDF2, bcrypt, Argon2</strong>) لإفشال هجمات التخمين السريع.</li>
            <li><strong>Session Keys & Forward Secrecy (ECDHE):</strong> توليد مفتاح مؤقت لكل جلسة بحيث لو انكشف المفتاح الخاص للخادم مستقبلاً، لا يمكن فك تشفير الجلسات القديمة.</li>
          </ul>

          <h2>3. البنية التحتية للمفاتيح العامة (PKI)</h2>
          <ul>
            <li><strong>CA (Certificate Authority):</strong> الجهة الموثوقة التي توقّع وتصدر الشهادات الرقمية (X.509) وتمثل جذر الثقة (Root of Trust).</li>
            <li><strong>CSR (Certificate Signing Request):</strong> طلب يحتوي على المفتاح العام وبيانات النطاق يُرسل للـ CA لإصدار الشهادة.</li>
            <li><strong>CRL vs OCSP vs OCSP Stapling:</strong> قائمة الشهادات الملغاة (CRL) تُحمّل دورياً (أبطأ)؛ أما <strong>OCSP</strong> فيتحقق لحظياً؛ و<strong>OCSP Stapling</strong> يجعل الخادم يرفق إثبات صلاحية موقّعاً من الـ CA لتسريع الاتصال وحماية الخصوصية.</li>
            <li><strong>أنواع الشهادات:</strong> Wildcard (<code>*.domain.sa</code> للنطاقات الفرعية)، SAN (لعدة نطاقات مختلفة في شهادة واحدة)، Self-Signed (داخلية للتجارب فقط)، Code Signing (للتأكد من سلامة البرمجيات).</li>
          </ul>

          <h2>4. التعتيم وإخفاء البيانات (Obfuscation)</h2>
          <ul>
            <li><strong>Steganography:</strong> إخفاء رسالة أو ملف داخل صورة أو ملف صوتي عادي.</li>
            <li><strong>Tokenization:</strong> استبدال رقم البطاقة الحقيقي برمز بديل غير ذي قيمة (Token) مع حفظ الربط في خزنة معزولة (مهم جداً لـ PCI DSS).</li>
            <li><strong>Data Masking:</strong> إظهار آخر 4 أرقام فقط مثل <code>****-****-****-4281</code> في شاشات خدمة العملاء وبيئات الاختبار.</li>
          </ul>
          <div class="trap-box"><strong>⚠️ فخ اختبار SY0-701:</strong> لتشفير رسالة لفيصل استخدم <strong>المفتاح العام لفيصل</strong> (فيصل فقط يفكها بمفتاحه الخاص). أما لتوقيع رسالة تثبت أنها منك (Non-repudiation) فوقّعها بـ <strong>مفتاحك الخاص</strong> (والجميع يتحقق بمفتاحك العام).</div>
        `
      }
    ]
  },

  {
    id: "vol2",
    num: "المجلد 2",
    title: "التهديدات والثغرات وطرق الحماية",
    enTitle: "CompTIA Security+ Domain 2 (22%) — Objectives 2.1 to 2.5",
    desc: "الجهات المهاجمة، نواقل الهجوم، الهندسة الاجتماعية، ثغرات الويب والأنظمة، البرمجيات الخبيثة، ومؤشرات الاختراق مع حلولها الدقيقة.",
    chapters: [
      {
        id: "v2-c1",
        code: "Obj 2.1 & 2.2",
        title: "الجهات المهاجمة ونواقل الهجوم والهندسة الاجتماعية",
        html: `
          <h2>1. تصنيف الجهات المهاجمة (Threat Actors)</h2>
          <table>
            <thead><tr><th>الجهة المهاجمة</th><th>التمويل والمهارة</th><th>الدافع الرئيسي</th></tr></thead>
            <tbody>
              <tr><td><strong>Nation-State (APT)</strong></td><td>تمويل حكومي ضخم — مهارة عالية جداً — بقاء طويل متخفٍ</td><td>التجسس، سرقة الأسرار، تعطيل البنية التحتية الحرجة</td></tr>
              <tr><td><strong>Organized Crime</strong></td><td>تمويل عالٍ — فرق متخصصة (Ransomware-as-a-Service)</td><td>الربح المالي المباشر (الفدية، بيع البيانات، الاحتيال)</td></tr>
              <tr><td><strong>Insider Threat</strong></td><td>وصول داخلي مصرح به مسبقاً (أخطر الأنواع كشفاً)</td><td>الانتقام، المال، أو الخطأ البشري غير المقصود</td></tr>
              <tr><td><strong>Hacktivists</strong></td><td>متوسط إلى عالٍ</td><td>دوافع سياسية أو أيديولوجية (تشويه المواقع، DDoS، تسريبات)</td></tr>
              <tr><td><strong>Unskilled (Script Kiddies)</strong></td><td>منخفض — أدوات جاهزة من الإنترنت</td><td>الشهرة، الفضول، الإزعاج</td></tr>
              <tr><td><strong>Shadow IT</strong></td><td>موظفون داخليون بدون نية خبيثة</td><td>استخدام تطبيقات سحابية غير معتمدة لتسريع العمل فيتسرب فيها المحتوى</td></tr>
            </tbody>
          </table>

          <h2>2. الهندسة الاجتماعية (Social Engineering)</h2>
          <ul>
            <li><strong>Phishing / Spear Phishing / Whaling:</strong> تصيد عشوائي عام ← تصيد موجه لقسم أو شخص محدد ← تصيد كبار التنفيذيين (CEO/CFO — يرتبط غالباً بـ Business Email Compromise BEC).</li>
            <li><strong>Vishing & Smishing:</strong> التصيد عبر المكالمات الصوتية (Vishing) وعبر الرسائل النصية (Smishing).</li>
            <li><strong>Pretexting & Impersonation:</strong> اختلاق سيناريو مقنع (مثلاً انتحال صفة الدعم الفني أو مدقق NCA) لانتزاع كلمات المرور.</li>
            <li><strong>Watering Hole:</strong> اختراق موقع شرعي يزوره موظفو قطاع محدد (مثل منتدى مهندسي طاقة) لإصابتهم عند زيارته.</li>
            <li><strong>Typosquatting:</strong> تسجيل نطاق مشابه لنطاق الشركة بحرف مخادع (<code>rnicrosoft.com</code>).</li>
            <li><strong>Tailgating / Piggybacking:</strong> التسلل المادي خلف موظف مصرح له عبر باب مؤمّن بالبطاقة.</li>
          </ul>
          <div class="trap-box"><strong>⚠️ فخ اختبار SY0-701:</strong> مهاجم يتصل بموظف المالية مدعياً أنه مدير تقنية المعلومات ويطلب إعادة تعيين كلمة المرور بسبب عطل طارئ ← هذا يجمع بين <strong>Vishing + Pretexting + Authority/Urgency</strong>.</div>
        `
      },
      {
        id: "v2-c2",
        code: "Obj 2.3",
        title: "أنواع الثغرات الأمنية (Application, Web, Cloud, Hardware & Zero-Day)",
        html: `
          <h2>1. ثغرات التطبيقات والذاكرة</h2>
          <ul>
            <li><strong>Buffer Overflow:</strong> كتابة بيانات تتجاوز سعة الذاكرة المخصصة لتدمير البرنامج أو تنفيذ كود خبيث بصلاحيات عالية.</li>
            <li><strong>Race Condition (TOCTOU — Time of Check to Time of Use):</strong> استغلال الفارق الزمني الضئيل بين تحقق النظام من صلاحية وتنفيذ العملية.</li>
            <li><strong>Memory Injection / DLL Injection:</strong> حقن كود خبيث داخل مساحة ذاكرة عملية شرعية قيد التشغيل لتجاوز مضاد الفيروسات.</li>
            <li><strong>Zero-Day Vulnerability:</strong> ثغرة غير معروفة للمطوّر ولا يوجد لها تحديث (Patch) بعد — حلّها المؤقت: عزل الشبكة، WAF، EDR سلوكي، وتقليل الصلاحيات.</li>
          </ul>
          <h2>2. ثغرات تطبيقات الويب (OWASP Core)</h2>
          <ul>
            <li><strong>SQL Injection (SQLi):</strong> إدخال أوامر SQL عبر حقول الإدخال لقراءة أو حذف قاعدة البيانات. <em>الحل:</em> Parameterized Queries (Prepared Statements) + Input Validation.</li>
            <li><strong>Cross-Site Scripting (XSS):</strong> حقن JavaScript خبيث يُنفّذ في متصفح الضحية لسرقة الجلسة (Stored في قاعدة البيانات / Reflected عبر رابط / DOM-based). <em>الحل:</em> Output Encoding + CSP + HttpOnly Cookies.</li>
            <li><strong>CSRF (Cross-Site Request Forgery):</strong> استغلال جلسة مستخدم مسجل دخول لتنفيذ إجراء غير مقصود عبر موقع خارجي. <em>الحل:</em> Anti-CSRF Tokens + SameSite Cookies.</li>
            <li><strong>Directory/Path Traversal:</strong> استخدام <code>../../</code> في الرابط للوصول لملفات النظام الحساسة.</li>
          </ul>
          <h2>3. ثغرات السحابة والمحاكاة الافتراضية والأجهزة</h2>
          <ul>
            <li><strong>VM Escape:</strong> خروج المهاجم من آلة افتراضية مخترقة للسيطرة على الخادم المضيف (Hypervisor) وباقي الأجهزة الافتراضية.</li>
            <li><strong>Cloud Misconfiguration:</strong> ترك حاويات التخزين (S3 Buckets) عامة للإنترنت أو صلاحيات IAM واسعة — سبب رئيسي لتسريبات البيانات.</li>
            <li><strong>Supply Chain Vulnerability:</strong> اختراق تحديث برمجي شرعي من مورد موثوق (مثل حادثة SolarWinds) فيصيب آلاف الجهات.</li>
            <li><strong>End-of-Life (EOL) / Unsupported Systems:</strong> أنظمة توقف دعمها الأمني من الشركة المصنعة (يجب عزلها وتطبيق ضوابط تعويضية).</li>
            <li><strong>Mobile Risks:</strong> تثبيت تطبيقات من خارج المتجر الرسمي (Side-loading) وكسر الحماية (Jailbreaking / Rooting).</li>
          </ul>
        `
      },
      {
        id: "v2-c3",
        code: "Obj 2.4 & 2.5",
        title: "مؤشرات النشاط الخبيث وتقنيات المعالجة والتخفيف",
        html: `
          <h2>1. تصنيف البرمجيات الخبيثة (Malware)</h2>
          <ul>
            <li><strong>Ransomware:</strong> يشفّر ملفات الشبكة ويطلب فدية. خط الدفاع الحاسم: <strong>Immutable / Offline Backups</strong> + EDR + Segmentation.</li>
            <li><strong>Worm (دودة):</strong> ينتشر ذاتياً عبر الشبكة باستغلال الثغرات دون تدخل مستخدم.</li>
            <li><strong>Trojan (حصان طروادة):</strong> يتنكر كبرنامج مفيد ليفتح باباً خلفياً (RAT).</li>
            <li><strong>Rootkit:</strong> يختبئ في نواة النظام (Kernel) لإخفاء وجود المهاجم من أدوات المراقبة — غالباً يتطلب إعادة تهيئة كاملة (Re-imaging).</li>
            <li><strong>Logic Bomb:</strong> كود خبيث ينفجر عند تحقق شرط محدد (مثلاً تاريخ معين أو حذف اسم موظف من كشف الرواتب).</li>
            <li><strong>Keylogger / Spyware:</strong> يسجّل ضغطات المفاتيح أو يراقب الشاشة سراً لسرقة كلمات المرور.</li>
          </ul>

          <h2>2. هجمات الشبكات وكلمات المرور ومؤشرات الاختراق (IoCs)</h2>
          <ul>
            <li><strong>DDoS:</strong> إغراق الخادم (Volumetric عرض النطاق / Protocol استنزاف جلسات SYN Flood / Application استهداف HTTP).</li>
            <li><strong>On-Path (Man-in-the-Middle) & ARP Poisoning:</strong> اعتراض وتعديل البيانات بين طرفين على الشبكة.</li>
            <li><strong>DNS Poisoning / Spoofing:</strong> تزوير سجلات DNS لتوجيه الضحية لموقع مزيف (الحل: DNSSEC).</li>
            <li><strong>Evil Twin & Deauthentication:</strong> بث نقطة Wi-Fi مزيفة بنفس اسم شبكة الشركة وفصل المستخدمين لإجبارهم على الاتصال بها.</li>
            <li><strong>Password Spraying vs Brute Force vs Credential Stuffing:</strong> <em>Spraying</em> يجرب كلمة مرور واحدة شائعة ضد 1000 حساب لتجنب قفل الحساب؛ <em>Credential Stuffing</em> يجرب بيانات مسربة من موقع آخر.</li>
            <li><strong>مؤشرات الاختراق (IoCs):</strong> السفر المستحيل (<strong>Impossible Travel</strong>: دخول من الرياض ثم لندن خلال 10 دقائق)، جلسات متزامنة غير مبررة، اختفاء السجلات (Missing Logs)، استهلاك CPU غير معتاد (Cryptojacking)، وقفل حسابات جماعي.</li>
          </ul>

          <h2>3. تقنيات الحماية والتقوية (Hardening & Mitigations — Obj 2.5)</h2>
          <p>تشمل: <strong>التقسيم (Segmentation)</strong>، قوائم السماح للتطبيقات (<strong>Application Allowlisting</strong>)، العزل الفوري (<strong>Isolation/Quarantine</strong>)، التحديث المنتظم (<strong>Patching</strong>)، تطبيق مبدأ أقل صلاحية (<strong>Least Privilege</strong>)، إزالة البرمجيات والخدمات غير الضرورية، إغلاق المنافذ غير المستخدمة، وتغيير جميع كلمات المرور الافتراضية قبل التشغيل.</p>
        `
      }
    ]
  },

  {
    id: "vol3",
    num: "المجلد 3",
    title: "هندسة وبنية الأمن واستمرارية الأعمال",
    enTitle: "CompTIA Security+ Domain 3 (18%) — Objectives 3.1 to 3.4",
    desc: "معمارية السحابة وIaC، مناطق الشبكة وجدران الحماية والبورتات، حماية البيانات وDLP، والمرونة ومقاييس RTO/RPO والنسخ الاحتياطي.",
    chapters: [
      {
        id: "v3-c1",
        code: "Obj 3.1",
        title: "النماذج المعمارية: السحابة، الحاويات، IaC، وICS/SCADA",
        html: `
          <h2>1. مصفوفة المسؤولية المشتركة في السحابة (Shared Responsibility)</h2>
          <table>
            <thead><tr><th>الطبقة</th><th>On-Premises</th><th>IaaS (خوادم سحابية)</th><th>PaaS (منصات تشغيل)</th><th>SaaS (تطبيقات جاهزة)</th></tr></thead>
            <tbody>
              <tr><td>البيانات والهويات (Data & IAM)</td><td>العميل</td><td><strong>العميل دائماً</strong></td><td><strong>العميل دائماً</strong></td><td><strong>العميل دائماً</strong></td></tr>
              <tr><td>التطبيقات والإعدادات</td><td>العميل</td><td>العميل</td><td>العميل</td><td>المزود</td></tr>
              <tr><td>نظام التشغيل والتحديثات (OS)</td><td>العميل</td><td>العميل</td><td>المزود</td><td>المزود</td></tr>
              <tr><td>العتاد والشبكة المادية والمحاكاة</td><td>العميل</td><td>المزود</td><td>المزود</td><td>المزود</td></tr>
            </tbody>
          </table>

          <h2>2. البنى الحديثة والصناعية</h2>
          <ul>
            <li><strong>Serverless & Microservices:</strong> تشغيل دوال برمجية عند الطلب بدون إدارة خوادم، وتقسيم التطبيق لخدمات مستقلة صغيرة تقلل أثر الاختراق.</li>
            <li><strong>Containers (Docker/Kubernetes):</strong> تغليف التطبيق بمكتباته معزولاً فوق نواة OS مشتركة — أسرع وأخف من الـ VMs.</li>
            <li><strong>IaC (Infrastructure as Code):</strong> تعريف الخوادم والشبكات بملفات كود (مثل Terraform) لضمان إعدادات متطابقة خالية من الأخطاء البشرية.</li>
            <li><strong>SDN & SASE:</strong> شبكات معرّفة بالبرمجيات (SDN) تفصل التحكم عن التوجيه؛ و<strong>SASE</strong> يدمج SD-WAN مع أمن السحابة وZero Trust على الحافة.</li>
            <li><strong>ICS / SCADA & RTOS & Air-Gap:</strong> الأنظمة الصناعية (محطات الكهرباء والمياه والمصانع) تُعطي الأولوية القصوى للسلامة والتوافر وغالباً تُعزل مادياً تماماً عن الإنترنت (<strong>Air-Gapped</strong>) وتخضع لضوابط <strong>NCA OTCC</strong>.</li>
          </ul>
        `
      },
      {
        id: "v3-c2",
        code: "Obj 3.2",
        title: "تأمين البنية التحتية، مناطق الشبكة، وجدول البورتات الكامل",
        html: `
          <h2>1. مناطق الشبكة والأجهزة الأمنية</h2>
          <ul>
            <li><strong>Screened Subnet (DMZ):</strong> منطقة عازلة تستضيف الخوادم المواجهة للإنترنت (الويب والبريد) حتى إذا اختُرقت لا يصل المهاجم للشبكة الداخلية.</li>
            <li><strong>Jump Server (Bastion Host):</strong> خادم مقوّى جداً يُستخدم كنقطة دخول وحيدة مراقبة لإدارة الخوادم الحساسة.</li>
            <li><strong>Forward Proxy vs Reverse Proxy:</strong> الأمامي يحمي الموظفين عند تصفحهم للإنترنت ويصفّي المواقع؛ العكسي يجلس أمام خوادم الشركة لإخفاء هويتها وفك TLS وموازنة الأحمال.</li>
            <li><strong>Stateless vs Stateful vs NGFW vs WAF:</strong> NGFW يفهم التطبيقات ويفحص الحزم بعمق (DPI) ويدمج IPS؛ أما <strong>WAF</strong> فمتخصص في حماية تطبيقات الويب (Layer 7) من SQLi وXSS.</li>
            <li><strong>IDS vs IPS:</strong> الأول سلبي يراقب وينبّه فقط (Out-of-Band/Tap)، والثاني مضمّن في المسار (Inline) ويُسقط الحزم الخبيثة فوراً.</li>
            <li><strong>VPN (IPsec):</strong> وضع <strong>Tunnel Mode</strong> يشفّر الحزمة كاملة مع العنوان الأصلي (لربط الفروع)، و<strong>Transport Mode</strong> يشفّر البيانات فقط؛ <strong>ESP</strong> يوفر التشفير والسلامة، و<strong>AH</strong> يوفر السلامة فقط بدون تشفير.</li>
          </ul>

          <h2>2. جدول المنافذ والبروتوكولات الأساسية (SY0-701 Master Ports)</h2>
          <table>
            <thead><tr><th>البورت</th><th>البروتوكول</th><th>النوع</th><th>الأهمية الأمنية</th></tr></thead>
            <tbody>
              <tr><td><strong>20 / 21</strong></td><td>FTP</td><td>TCP</td><td>نقل ملفات غير مشفر — استبدله بـ SFTP (22) أو FTPS (990)</td></tr>
              <tr><td><strong>22</strong></td><td>SSH / SFTP / SCP</td><td>TCP</td><td>إدارة ونقل ملفات مشفر وآمن</td></tr>
              <tr><td><strong>23</strong></td><td>Telnet</td><td>TCP</td><td>نص مكشوف — يجب تعطيله دائماً واستبداله بـ SSH</td></tr>
              <tr><td><strong>25 / 587</strong></td><td>SMTP / SMTPS</td><td>TCP</td><td>إرسال البريد (587 مع STARTTLS)</td></tr>
              <tr><td><strong>53</strong></td><td>DNS</td><td>UDP/TCP</td><td>تحليل النطاقات (UDP للاستعلامات • TCP لنقل المناطق Zone Transfer)</td></tr>
              <tr><td><strong>80 / 443</strong></td><td>HTTP / HTTPS</td><td>TCP</td><td>الويب (443 مشفر بـ TLS 1.3)</td></tr>
              <tr><td><strong>88</strong></td><td>Kerberos</td><td>TCP/UDP</td><td>مصادقة Active Directory بالتذاكر المشفرة</td></tr>
              <tr><td><strong>123</strong></td><td>NTP</td><td>UDP</td><td>مزامنة التوقيت — حاسم جداً لدقة سجلات SIEM والتحقيق الجنائي</td></tr>
              <tr><td><strong>161 / 162</strong></td><td>SNMP</td><td>UDP</td><td>مراقبة الشبكة (استخدم <strong>SNMPv3</strong> فقط لأنه يدعم التشفير والمصادقة)</td></tr>
              <tr><td><strong>389 / 636</strong></td><td>LDAP / LDAPS</td><td>TCP</td><td>دليل المستخدمين (636 مشفر عبر TLS)</td></tr>
              <tr><td><strong>445</strong></td><td>SMB</td><td>TCP</td><td>مشاركة ملفات ويندوز (هدف مشهور لـ Ransomware — امنعه على الإنترنت)</td></tr>
              <tr><td><strong>514 / 6514</strong></td><td>Syslog / Secure</td><td>UDP/TCP</td><td>إرسال السجلات إلى خادم SIEM (6514 عبر TLS)</td></tr>
              <tr><td><strong>1812 / 49</strong></td><td>RADIUS / TACACS+</td><td>UDP / TCP</td><td>RADIUS (UDP) للواي فاي وVPN • TACACS+ (TCP) لإدارة أجهزة الشبكة وتشفير كامل</td></tr>
              <tr><td><strong>3389</strong></td><td>RDP</td><td>TCP</td><td>سطح المكتب البعيد — يُفتح عبر VPN/Jump Host فقط مع MFA</td></tr>
            </tbody>
          </table>
        `
      },
      {
        id: "v3-c3",
        code: "Obj 3.3 & 3.4",
        title: "حماية البيانات، المرونة، النسخ الاحتياطي، ومقاييس RTO/RPO",
        html: `
          <h2>1. حالات البيانات وتصنيفها وDLP</h2>
          <ul>
            <li><strong>حالات البيانات الثلاث:</strong> <strong>Data at Rest</strong> (مخزنة: تُحمى بـ AES-256 / BitLocker)، <strong>Data in Transit</strong> (أثناء النقل: TLS 1.3 / IPsec / SSH)، <strong>Data in Use</strong> (في الذاكرة RAM: Confidential Computing / Enclaves).</li>
            <li><strong>سيادة البيانات (Data Sovereignty):</strong> خضوع البيانات لقوانين الدولة التي تُخزّن فيها مادياً (أساسي في ضوابط NCA CCC وPDPL).</li>
            <li><strong>DLP (Data Loss Prevention):</strong> يمنع خروج البيانات المصنفة (مثل أرقام الهويات أو البطاقات) عبر البريد أو USB أو السحابة.</li>
          </ul>

          <h2>2. النسخ الاحتياطي (Backup Types) والمواقع البديلة</h2>
          <table>
            <thead><tr><th>النوع</th><th>ما الذي ينسخه؟</th><th>سرعة النسخ</th><th>سرعة الاستعادة</th></tr></thead>
            <tbody>
              <tr><td><strong>Full (كامل)</strong></td><td>جميع الملفات المحددة (ويصفّر علامة Archive)</td><td>الأبطأ</td><td>الأسرع (نسخة واحدة)</td></tr>
              <tr><td><strong>Incremental (تزايدي)</strong></td><td>الملفات المتغيرة منذ آخر نسخة (كاملة أو تزايدية)</td><td>الأسرع</td><td>الأبطأ (يحتاج Full + كل الـ Incrementals بالترتيب)</td></tr>
              <tr><td><strong>Differential (تفاضلي)</strong></td><td>جميع الملفات المتغيرة منذ آخر نسخة Full</td><td>متوسط</td><td>سريع (يحتاج Full + آخر Differential فقط)</td></tr>
            </tbody>
          </table>
          <p><strong>قاعدة 3-2-1-1 الذهبية ضد الفدية:</strong> 3 نسخ من البيانات، على وسيطين مختلفين، نسخة خارج الموقع (Offsite)، ونسخة <strong>Immutable / Air-Gapped</strong> غير قابلة للتعديل أو الحذف.</p>

          <h2>3. المواقع البديلة ومقاييس الاستمرارية</h2>
          <ul>
            <li><strong>Hot Site:</strong> جاهز بالكامل بالخوادم والبيانات المتزامنة — الاستعادة خلال دقائق، الأعلى تكلفة.</li>
            <li><strong>Warm Site:</strong> فيه أجهزة وشبكة لكن يحتاج تحميل أحدث النسخ الاحتياطية — ساعات إلى يوم.</li>
            <li><strong>Cold Site:</strong> مبنى وكهرباء وتبريد فقط بدون أجهزة — أيام إلى أسابيع، الأقل تكلفة.</li>
            <li><strong>المقاييس الأربع:</strong> <strong>RTO</strong> (أقصى وقت توقف مقبول)، <strong>RPO</strong> (أقصى فقدان بيانات مقبول بالزمن)، <strong>MTBF</strong> (متوسط الوقت بين الأعطال = الاعتمادية)، <strong>MTTR</strong> (متوسط زمن الإصلاح).</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "vol4",
    num: "المجلد 4",
    title: "العمليات الأمنية، IAM، الثغرات، والاستجابة للحوادث",
    enTitle: "CompTIA Security+ Domain 4 (28% — الأعلى وزناً!) — Objectives 4.1 to 4.9",
    desc: "أضخم محور في Security+: تأمين الأنظمة والواي فاي، إدارة الأصول والثغرات (CVSS)، SIEM/EDR/SOAR، IAM/PAM/SAML، الاستجابة PICERL، والتحقيق الجنائي.",
    chapters: [
      {
        id: "v4-c1",
        code: "Obj 4.1 & 4.2",
        title: "تأمين موارد الحوسبة، الجوال، الواي فاي، وإدارة الأصول",
        html: `
          <h2>1. تأمين الأجهزة المحمولة (Mobile Deployment & MDM)</h2>
          <ul>
            <li><strong>BYOD:</strong> جهاز الموظف الشخصي (تُطبّق فيه Containerization لمسح بيانات الشركة فقط Remote Wipe عند الاستقالة).</li>
            <li><strong>COPE:</strong> مملوك للشركة ومسموح بالاستخدام الشخصي؛ <strong>CYOD:</strong> تختار من قائمة معتمدة؛ <strong>Corporate-Owned:</strong> للعمل فقط.</li>
            <li><strong>MDM / MAM:</strong> إدارة الجهاز كاملاً (تشفير، PIN، Geofencing) أو إدارة تطبيقات العمل فقط (MAM).</li>
          </ul>
          <h2>2. أمن الشبكات اللاسلكية والتطبيقات</h2>
          <ul>
            <li><strong>WPA3:</strong> يستخدم بروتوكول <strong>SAE (Simultaneous Authentication of Equals)</strong> مع Forward Secrecy ليُفشل هجمات التخمين الأوفلاين. في الشركات يُستخدم <strong>WPA3-Enterprise</strong> مع <strong>802.1X + RADIUS + EAP-TLS</strong> (شهادات رقمية).</li>
            <li><strong>تأمين التطبيقات:</strong> التحقق من المدخلات (Input Validation)، ملفات تعريف آمنة (<code>HttpOnly</code>, <code>Secure</code>, <code>SameSite</code>)، فحص الكود الثابت (<strong>SAST</strong> بدون تشغيل) والديناميكي (<strong>DAST</strong> أثناء التشغيل)، توقيع الكود (Code Signing)، والعزل (Sandboxing).</li>
          </ul>
          <h2>3. دورة حياة إدارة الأصول (Asset Management — Obj 4.2)</h2>
          <p><strong>الشراء (Acquisition) ← التخصيص والتصنيف (Assignment & Inventory) ← المراقبة والتتبع ← الإتلاف الآمن (Disposal):</strong> التطهير البرمجي (Sanitization/Wiping)، إزالة المغناطيسية (Degaussing للأقراص الميكانيكية HDD فقط وليس SSD)، التدمير المادي (Shredding/Incineration)، وإصدار <strong>Certificate of Destruction</strong> كدليل تدقيق إلزامي.</p>
        `
      },
      {
        id: "v4-c2",
        code: "Obj 4.3, 4.4 & 4.5",
        title: "إدارة الثغرات، المراقبة SIEM/EDR، وأمن البريد والشبكات",
        html: `
          <h2>1. إدارة الثغرات (Vulnerability Management)</h2>
          <ul>
            <li><strong>Credentialed vs Non-Credentialed Scan:</strong> الفحص بصلاحيات (Credentialed) يدخل للنظام ويكشف التحديثات الناقصة والإعدادات الخاطئة بدقة عالية جداً؛ الفحص بدون صلاحيات يرى المنظور الخارجي فقط ويعطي False Negatives أكثر.</li>
            <li><strong>False Positive vs False Negative:</strong> الأول إنذار كاذب (يضيع الوقت)، والثاني <strong>أخطر بكثير</strong> لأنه يفشل في رصد ثغرة أو هجوم حقيقي موجود فعلاً!</li>
            <li><strong>CVE & CVSS (0.0 – 10.0):</strong> معرّف الثغرة (CVE) ودرجة الخطورة التقنية (CVSS: منخفض 0.1–3.9، متوسط 4.0–6.9، عالٍ 7.0–8.9، حرج 9.0–10.0). الأولوية في الإصلاح تجمع بين CVSS + أهمية الأصل + وجود استغلال نشط.</li>
          </ul>
          <h2>2. المراقبة المتقدمة وأمن البريد الإلكتروني</h2>
          <ul>
            <li><strong>SIEM / SOAR / EDR / XDR / FIM / UEBA:</strong> SIEM يجمع ويربط السجلات؛ SOAR يؤتمت الاستجابة؛ EDR يراقب ويستجيب على الأجهزة؛ XDR يربط الأجهزة والشبكة والبريد والسحابة؛ FIM يراقب تعديل الملفات الحساسة؛ UEBA يكشف السلوك الشاذ للمستخدمين.</li>
            <li><strong>حماية البريد الإلكتروني (ثلاثي المصادقة الإلزامي):</strong>
              <ul>
                <li><strong>SPF:</strong> سجل DNS يحدد عناوين IP الخوادم المصرح لها بالإرسال باسم النطاق.</li>
                <li><strong>DKIM:</strong> توقيع رقمي مشفر يثبت عدم تعديل الرسالة وصحة مصدرها.</li>
                <li><strong>DMARC:</strong> سياسة تخبر الخادم المستلم ماذا يفعل بالرسائل الفاشلة (<code>p=none</code> للمراقبة، <code>p=quarantine</code> للعزل، <code>p=reject</code> للرفض التام) مع إرسال تقارير.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "v4-c3",
        code: "Obj 4.6 & 4.7",
        title: "إدارة الهوية والصلاحيات (IAM / PAM / SSO) والأتمتة",
        html: `
          <h2>1. نماذج التحكم بالوصول (Access Control Models)</h2>
          <table>
            <thead><tr><th>النموذج</th><th>آلية العمل</th><th>أفضل استخدام</th></tr></thead>
            <tbody>
              <tr><td><strong>RBAC (حسب الدور)</strong></td><td>تُمنح الصلاحيات للدور الوظيفي (مثلاً: محاسب) لا للفرد مباشرة</td><td>الأكثر استخداماً في الشركات والـ GRC</td></tr>
              <tr><td><strong>ABAC (حسب السمات)</strong></td><td>قرار ديناميكي حسب الدور + الوقت + الموقع + صحة الجهاز</td><td>بيئات السحابة وZero Trust</td></tr>
              <tr><td><strong>MAC (إلزامي)</strong></td><td>تصنيفات سرية (Top Secret) يفرضها النظام ولا يغيرها المالك</td><td>الجهات العسكرية والاستخباراتية</td></tr>
              <tr><td><strong>DAC (تقديري)</strong></td><td>مالك الملف يحدد من يقرأ أو يعدل ملفاته</td><td>مجلدات العمل العادية (Windows/Linux)</td></tr>
            </tbody>
          </table>

          <h2>2. الاتحاد وتوحيد الدخول (Federation & SSO) وPAM</h2>
          <ul>
            <li><strong>SAML 2.0:</strong> معيار XML لـ SSO في تطبيقات الشركات (يربط IdP مثل Entra ID مع Service Provider).</li>
            <li><strong>OAuth 2.0 vs OIDC:</strong> OAuth للتفويض (Authorization) بالـ Tokens بدون مشاركة كلمة المرور؛ و<strong>OpenID Connect (OIDC)</strong> يضيف طبقة المصادقة (Authentication) فوق OAuth.</li>
            <li><strong>MFA & Biometrics:</strong> عوامل المصادقة (معرفة، ملكية، صفة حيوية). في المقاييس الحيوية: <strong>FAR</strong> (قبول شخص خطأ — الأخطر أمنياً)، <strong>FRR</strong> (رفض شخص صحيح)، و<strong>CER/EER</strong> نقطة التوازن (كلما انخفضت زادت دقة الجهاز).</li>
            <li><strong>PAM (Privileged Access Management):</strong> خزنة كلمات مرور دوّارة (Vaulting)، تسجيل فيديو للجلسات، وصلاحيات مؤقتة لوقت المهمة فقط (<strong>Just-in-Time JIT</strong>) للقضاء على الحسابات الإدارية الدائمة.</li>
          </ul>

          <h2>3. الأتمتة والتنسيق (Automation & Orchestration — Obj 4.7)</h2>
          <p>تُستخدم لتقليل زمن الاستجابة، توحيد الإعدادات الآمنة (Guard Rails)، فتح التذاكر، تعطيل الحسابات المخترقة فوراً، ودمج الفحص الأمني في خطوط التطوير (CI/CD). لكنها تتطلب الحذر من <strong>التعقيد، نقطة الفشل الواحدة، والديون التقنية</strong>.</p>
        `
      },
      {
        id: "v4-c4",
        code: "Obj 4.8 & 4.9",
        title: "الاستجابة للحوادث (PICERL)، التحقيق الجنائي، وتحليل السجلات",
        html: `
          <h2>1. دورة الاستجابة للحوادث (NIST PICERL — احفظ الترتيب بدقة)</h2>
          <ol>
            <li><strong>Preparation (التحضير):</strong> تجهيز الفريق، السياسات، Playbooks، أدوات SIEM/EDR، وتمارين Tabletop قبل وقوع أي حادث.</li>
            <li><strong>Detection & Identification (الكشف والتحديد):</strong> تأكيد أن التنبيه حادث حقيقي وتحديد نطاقه وخطورته.</li>
            <li><strong>Containment (الاحتواء):</strong> وقف انتشار النزيف فوراً (عزل الجهاز عن الشبكة مع إبقائه يعمل لحفظ الذاكرة RAM).</li>
            <li><strong>Eradication (الاستئصال):</strong> إزالة البرمجية الخبيثة، حذف الحسابات المزروعة، وإغلاق الثغرة جذرياً (Root Cause Analysis).</li>
            <li><strong>Recovery (الاستعادة):</strong> إعادة بناء الأنظمة من نسخ نظيفة والتحقق من سلامتها ومراقبتها عن كثب.</li>
            <li><strong>Lessons Learned (الدروس المستفادة):</strong> توثيق التقرير النهائي وتحديث الضوابط لمنع التكرار.</li>
          </ol>

          <h2>2. التحقيق الجنائي الرقمي (Digital Forensics)</h2>
          <ul>
            <li><strong>Order of Volatility (ترتيب التطاير — اجمع الأسرع فقداناً أولاً):</strong> سجلات المعالج (CPU Cache) ← <strong>الذاكرة العشوائية (RAM)</strong> ← حالة الشبكة والعمليات الجارية ← القرص الصلب (Disk Image بتجزئة SHA-256) ← السجلات البعيدة ← النسخ الاحتياطية.</li>
            <li><strong>Chain of Custody (سلسلة الحيازة):</strong> سجل زمني يوثق من جمع الدليل ومتى وكيف نُقل وخُزّن لضمان قبوله أمام القضاء.</li>
            <li><strong>Legal Hold:</strong> أمر قانوني يمنع حذف أو تعديل أي رسائل أو سجلات متعلقة بقضية أو تحقيق جارٍ.</li>
          </ul>
          <div class="trap-box"><strong>⚠️ فخ اختبار SY0-701:</strong> إذا اكتشفت جهازاً مصاباً ببرمجية خبيثة وتريد إجراء تحقيق جنائي، <strong>لا تفصل الكهرباء عنه</strong> لأن ذلك سيمسح الذاكرة العشوائية (RAM) التي تحتوي على مفاتيح التشفير والعمليات الخبيثة؛ بل اعزله عن الشبكة (Network Isolation) ثم التقط صورة للذاكرة أولاً.</div>
        `
      }
    ]
  },

  {
    id: "vol5",
    num: "المجلد 5",
    title: "إدارة برامج الأمن، الحوكمة، المخاطر، والموردين",
    enTitle: "CompTIA Security+ Domain 5 (20% — قلب الـ GRC!) — Objectives 5.1 to 5.6",
    desc: "المجلد المحوري لعمل محلل الـ GRC: هرم الحوكمة، إدارة المخاطر الكمية والنوعية، مخاطر الطرف الثالث والاتفاقيات، الامتثال، التدقيق، وبرامج التوعية.",
    chapters: [
      {
        id: "v5-c1",
        code: "Obj 5.1",
        title: "الحوكمة الأمنية، هرم الوثائق، والأدوار والمسؤوليات",
        html: `
          <h2>1. هرم وثائق الحوكمة (Governance Hierarchy)</h2>
          <table>
            <thead><tr><th>المستوى</th><th>الصفة</th><th>الشرح والمثال</th></tr></thead>
            <tbody>
              <tr><td><strong>Policy (السياسة)</strong></td><td>إلزامية — عالية المستوى</td><td>تحدد توجه الإدارة والتزامها (مثل: سياسة أمن المعلومات، AUP، سياسة الاستجابة للحوادث)</td></tr>
              <tr><td><strong>Standard (المعيار)</strong></td><td>إلزامي — محدد وقابل للقياس</td><td>يحدد المواصفة التقنية الإلزامية (مثل: تشفير AES-256، كلمة مرور 14 خانة على الأقل)</td></tr>
              <tr><td><strong>Procedure / SOP (الإجراء)</strong></td><td>إلزامي — خطوات تنفيذية</td><td>خطوات مفصلة 1-2-3 لتنفيذ مهمة (مثل: خطوات تفعيل MFA أو فصل موظف مستقيل)</td></tr>
              <tr><td><strong>Guideline (الإرشاد)</strong></td><td>اختياري — أفضل ممارسة</td><td>توصيات مرنة تساعد الموظفين عند عدم وجود معيار صارم</td></tr>
            </tbody>
          </table>

          <h2>2. أدوار البيانات والمسؤوليات (Data Roles & RACI)</h2>
          <ul>
            <li><strong>Data Owner (مالك البيانات):</strong> قيادي أعمال يتحمل المسؤولية القانونية النهائية عن تصنيف البيانات ومنح الموافقة على الوصول إليها.</li>
            <li><strong>Data Controller (جهة التحكم — مهم في PDPL/GDPR):</strong> الجهة التي تحدد الغرض والوسيلة من معالجة البيانات الشخصية.</li>
            <li><strong>Data Processor (جهة المعالجة):</strong> طرف ثالث (مثل مزود سحابة أو رواتب) يعالج البيانات بالنيابة عن جهة التحكم فقط.</li>
            <li><strong>Data Custodian / Steward (أمين البيانات):</strong> الفريق التقني (IT) الذي ينفذ النسخ الاحتياطي والصلاحيات والتشفير وفق أوامر المالك.</li>
            <li><strong>مصفوفة RACI:</strong> <strong>R</strong>esponsible (المنفذ) • <strong>A</strong>ccountable (المسؤول النهائي — شخص واحد فقط) • <strong>C</strong>onsulted (مستشار) • <strong>I</strong>nformed (مُبلّغ).</li>
          </ul>
        `
      },
      {
        id: "v5-c2",
        code: "Obj 5.2",
        title: "منهجية إدارة المخاطر (الكمية والنوعية) وتحليل أثر الأعمال BIA",
        html: `
          <h2>1. معادلات تقييم المخاطر الكمي (Quantitative Risk Analysis)</h2>
          <ul>
            <li><strong>AV (Asset Value):</strong> القيمة المالية للأصل.</li>
            <li><strong>EF (Exposure Factor):</strong> نسبة الضرر المتوقعة من حادث واحد (مثلاً 0.40 = 40%).</li>
            <li><strong>SLE (Single Loss Expectancy):</strong> خسارة الحادث الواحد = <code>AV × EF</code>.</li>
            <li><strong>ARO (Annualized Rate of Occurrence):</strong> عدد مرات تكرار الحادث سنوياً (مثلاً مرة كل 5 سنوات = <code>0.2</code>).</li>
            <li><strong>ALE (Annualized Loss Expectancy):</strong> الخسارة السنوية المتوقعة = <code>SLE × ARO</code>.</li>
          </ul>
          <div class="callout"><strong>مثال محلول:</strong> خادم قيمته 500,000 ريال، وتلف 50% منه (EF=0.5) يحدث مرة كل سنتين (ARO=0.5). إذن: <code>SLE = 250,000 ريال</code>، و<code>ALE = 125,000 ريال/سنة</code>. إذا عُرض عليك ضابط أمني يكلف 200,000 ريال سنوياً، فهو غير مجدٍ اقتصادياً (ما لم يكن إلزامياً بنظام NCA).</div>

          <h2>2. التقييم النوعي، سجل المخاطر، واستراتيجيات المعالجة</h2>
          <ul>
            <li><strong>Inherent vs Residual Risk:</strong> المخاطر الكامنة (قبل الضوابط) مقابل المخاطر المتبقية (بعد تطبيق الضوابط — يجب أن تكون ضمن <strong>Risk Appetite</strong>).</li>
            <li><strong>Risk Appetite vs Tolerance:</strong> التقبّل (Appetite) هو التوجه العام للمنظمة (توسعي، متوازن، متحفظ)؛ والتحمّل (Tolerance) هو الحد الرقمي المحدد للانحراف المقبول.</li>
            <li><strong>استراتيجيات المعالجة الأربع:</strong> <strong>Mitigate</strong> (تخفيف بضوابط)، <strong>Transfer</strong> (نقل عبر تأمين سيبراني)، <strong>Avoid</strong> (إلغاء النشاط الخطر)، <strong>Accept</strong> (قبول موثق بتوقيع صاحب الصلاحية).</li>
            <li><strong>BIA (Business Impact Analysis):</strong> يحدد العمليات الحرجة (Mission Essential Functions) ويستخرج منها قيم <strong>RTO</strong> و<strong>RPO</strong> و<strong>MTD</strong> (أقصى توقف تتحمله الشركة قبل الإفلاس/الضرر الجسيم).</li>
          </ul>
        `
      },
      {
        id: "v5-c3",
        code: "Obj 5.3, 5.4, 5.5 & 5.6",
        title: "مخاطر الموردين (TPRM)، الاتفاقيات، الامتثال، التدقيق، والتوعية",
        html: `
          <h2>1. اتفاقيات الطرف الثالث (Third-Party Agreements — حفظ أساسي)</h2>
          <table>
            <thead><tr><th>الاتفاقية</th><th>الاسم الكامل</th><th>الغرض الدقيق</th></tr></thead>
            <tbody>
              <tr><td><strong>NDA</strong></td><td>Non-Disclosure Agreement</td><td>حماية السرية القانونية ومنع تسريب المعلومات المتبادلة</td></tr>
              <tr><td><strong>SLA</strong></td><td>Service Level Agreement</td><td>ضمان مستوى الخدمة (مثل توافر 99.9% ووقت استجابة 15 دقيقة) وغرامات الإخلال</td></tr>
              <tr><td><strong>MOU / MOA</strong></td><td>Memorandum of Understanding / Agreement</td><td>تحديد النوايا والمسؤوليات المشتركة بين جهتين (MOA أكثر تفصيلاً والتزاماً)</td></tr>
              <tr><td><strong>MSA / SOW</strong></td><td>Master Service Agreement / Statement of Work</td><td>MSA الإطار القانوني العام للتعامل المستقبلي • SOW نطاق ومخرجات ومواعيد مشروع محدد</td></tr>
              <tr><td><strong>ISA</strong></td><td>Interconnection Security Agreement</td><td>الضوابط التقنية الإلزامية عند ربط شبكتي جهتين ببعضهما</td></tr>
              <tr><td><strong>DPA</strong></td><td>Data Processing Agreement</td><td>إلزام المورد بضوابط حماية البيانات الشخصية (إلزامي في PDPL)</td></tr>
            </tbody>
          </table>

          <h2>2. تقييم الموردين والتدقيق (SOC 2 & Audits)</h2>
          <ul>
            <li><strong>SOC 2 Type I vs Type II:</strong> النوع الأول يفحص <em>تصميم</em> الضوابط في يوم محدد فقط؛ أما <strong>Type II</strong> فيفحص <em>فعالية التشغيل الفعلية</em> عبر فترة (6–12 شهراً) — وهو المطلوب دائماً في تدقيق الـ GRC.</li>
            <li><strong>Right-to-Audit Clause:</strong> بند تعاقدي يمنح شركتك حق تدقيق المورد عند الحاجة أو بعد وقوع حادث.</li>
            <li><strong>Internal vs External Audit:</strong> الداخلي (التدقيق الداخلي) للتحقق والتحسين؛ والخارجي المستقل لمنح شهادات الاعتماد (ISO 27001) أو الفحص التنظيمي (NCA/SAMA).</li>
            <li><strong>برامج التوعية (Security Awareness — Obj 5.6):</strong> حملات تصيد محاكية دورية، تدريب خاص للموظفين الجدد وتدريب سنوي، مؤشرات قياس انخفاض نسبة النقر، ورفع ثقافة الإبلاغ الفوري بدون خوف.</li>
          </ul>
        `
      }
    ]
  },

  {
    id: "vol6",
    num: "المجلد 6",
    title: "الموسوعة الكاملة للـ GRC السعودي (NCA & PDPL & SAMA)",
    enTitle: "Saudi Regulatory Mastery — NCA ECC/CCC/OTCC • SDAIA PDPL • SAMA CSF",
    desc: "المرجع التطبيقي الشامل لكل ما يُطلب فعلياً في وظائف ومقابلات ومشاريع الامتثال في المملكة العربية السعودية.",
    chapters: [
      {
        id: "v6-c1",
        code: "NCA ECC",
        title: "الضوابط الأساسية للأمن السيبراني (NCA ECC) — المحاور الخمسة بالتفصيل",
        html: `
          <h2>الهيكل التنظيمي لضوابط NCA ECC</h2>
          <p>أصدرتها الهيئة الوطنية للأمن السيبراني لتكون الحد الأدنى الإلزامي للجهات الحكومية والقطاع الخاص الذي يمتلك أو يشغّل بنى تحتية وطنية حساسة، وتتكون من <strong>5 محاور رئيسية</strong>:</p>
          <table>
            <thead><tr><th>المحور</th><th>المكونات الفرعية الأساسية</th><th>أبرز أدلة التدقيق (Audit Evidence)</th></tr></thead>
            <tbody>
              <tr><td><strong>1. حوكمة الأمن السيبراني (Governance)</strong></td><td>الاستراتيجية • الإدارة المستقلة (مرتبطة برئيس الجهة بعيداً عن IT) • السياسات والمعايير • الأدوار والمسؤوليات • إدارة المخاطر • الأمن في المشاريع • الامتثال والمراجعة الدورية • الموارد البشرية (فحص الخلفية، التدريب، إنهاء العلاقة) • التوعية</td><td>قرار إنشاء الإدارة والهيكل التنظيمي، السياسات المعتمدة الموقّعة، سجل المخاطر المحدّث، تقارير التدقيق والتوعية</td></tr>
              <tr><td><strong>2. تعزيز الأمن السيبراني (Defense)</strong></td><td>إدارة الأصول • IAM & PAM & MFA • حماية الأنظمة والأجهزة • البريد الإلكتروني • الشبكات وتقسيمها • الأجهزة المحمولة • حماية البيانات والتشفير • النسخ الاحتياطي • إدارة الثغرات • اختبار الاختراق • سجلات الأحداث وSIEM • الحماية من البرمجيات الخبيثة • أمن التطبيقات</td><td>سجل الأصول CMDB، لقطات تفعيل MFA ومراجعة الصلاحيات الدورية، تقارير فحص الثغرات واختبار الاختراق، سجلات SIEM لمدة سنة على الأقل</td></tr>
              <tr><td><strong>3. صمود الأمن السيبراني (Resilience)</strong></td><td>جوانب صمود الأمن السيبراني في استمرارية الأعمال (BCP/DRP) وإدارة الحوادث وخطط التعافي</td><td>خطة الاستجابة للحوادث، نتائج تمارين التعافي والتجارب الدورية (DR Drills)، تقارير الدروس المستفادة</td></tr>
              <tr><td><strong>4. الطرف الثالث والحوسبة السحابية</strong></td><td>تقييم مخاطر الموردين، بنود الأمن بالعقود، والتحقق من ضوابط الاستضافة السحابية وتوطين البيانات</td><td>عقود الموردين ببنود الأمن وNDA، تقييمات الموردين، وثائق استضافة السحابة داخل المملكة</td></tr>
              <tr><td><strong>5. أنظمة التحكم الصناعي (ICS)</strong></td><td>حماية الشبكات التشغيلية OT/SCADA وعزلها ومراقبتها</td><td>مخطط العزل بين IT وOT، سجل أصول OT، ضوابط الوصول الصارمة للمصانع والمحطات</td></tr>
            </tbody>
          </table>

          <h2>منهجية تقييم الامتثال الرسمية في NCA (4 مستويات)</h2>
          <ul>
            <li><strong>مطبّق كلياً (Implemented):</strong> الضابط موثّق ومطبّق بالكامل بوجود أدلة حديثة تثبت الفعالية.</li>
            <li><strong>مطبّق جزئياً (Partially Implemented):</strong> يوجد تطبيق ناقص أو بدون دليل شامل (يتطلب خطة معالجة).</li>
            <li><strong>غير مطبّق (Not Implemented):</strong> الضابط غائب تماماً (فجوة حرجة).</li>
            <li><strong>غير منطبق (Not Applicable):</strong> فقط عند عدم وجود التقنية (مثل عدم وجود ICS في شركة برمجيات) وبمبرر رسمي معتمد.</li>
          </ul>
          <h2>أطر NCA المكملة التي تُسأل عنها في المقابلات</h2>
          <ul>
            <li><strong>NCA CCC (ضوابط الحوسبة السحابية):</strong> تنظم العلاقة بين مزود الخدمة السحابية (CSP) والمستأجر (CST) وتُلزم بتوطين البيانات الحكومية والحساسة داخل المملكة.</li>
            <li><strong>NCA OTCC:</strong> ضوابط مفصّلة لحماية التقنيات التشغيلية والأنظمة الصناعية (الطاقة، المياه، التصنيع).</li>
            <li><strong>NCA CSCC:</strong> ضوابط إضافية مشدّدة للأنظمة الحساسة ذات الأثر الوطني الكبير.</li>
          </ul>
        `
      },
      {
        id: "v6-c2",
        code: "SDAIA PDPL",
        title: "نظام حماية البيانات الشخصية السعودي (PDPL) ولائحته التنفيذية",
        html: `
          <h2>1. المبادئ الأساسية والمسوغات النظامية</h2>
          <p>تشرف عليه <strong>الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا — SDAIA)</strong> ويحكم أي معالجة لبيانات شخصية تخص أفراداً داخل المملكة (حتى لو كانت الجهة المعالجة خارج المملكة):</p>
          <ul>
            <li><strong>المسوغات النظامية للمعالجة:</strong> الموافقة الصريحة (الأصل)، أو تحقيق مصلحة محققة لصاحب البيانات، أو تنفيذ التزام نظامي/عقدي، أو مصلحة مشروعة لا تخل بحقوق الفرد (لا تنطبق على البيانات الحساسة كالصحية والائتمانية والحيوية).</li>
            <li><strong>تقليل البيانات وتحديد الغرض:</strong> جمع الحد الأدنى الضروري فقط للغرض المحدد وإتلافها فور انتفاء الغرض.</li>
          </ul>
          <h2>2. حقوق أصحاب البيانات (Data Subject Rights — DSR)</h2>
          <ol>
            <li><strong>الحق في العلم:</strong> إبلاغ الفرد بوضوح عن هوية جهة التحكم، الغرض، مدة الحفظ، ومن ستُشارك معه البيانات (عبر Privacy Notice).</li>
            <li><strong>الحق في الوصول والحصول على نسخة:</strong> تمكين الفرد من الاطلاع على بياناته بصيغة واضحة ومقروءة.</li>
            <li><strong>الحق في طلب التصحيح أو التحديث:</strong> تعديل البيانات غير الدقيقة أو الناقصة.</li>
            <li><strong>الحق في طلب الإتلاف:</strong> حذف البيانات عند انتفاء الغرض أو سحب الموافقة (ما لم يوجد مسوغ نظامي للاحتفاظ بها).</li>
          </ol>
          <h2>3. الالتزامات العملية لمحلل الـ GRC تحت PDPL</h2>
          <ul>
            <li><strong>سجل أنشطة المعالجة (RoPA):</strong> سجل إلزامي يوثّق كل عملية تعالج بيانات شخصية (الأغراض، الفئات، الجهات المستلمة، مدة الحفظ، والتدابير الأمنية).</li>
            <li><strong>الإبلاغ عن تسرب البيانات (قاعدة 72 ساعة):</strong> إشعار سدايا خلال <strong>72 ساعة</strong> من العلم بأي تسرب قد يضر بالبيانات أو أصحابها، وإشعار الأفراد المتضررين فوراً عند وجود ضرر جسيم.</li>
            <li><strong>تقييم الأثر لحماية البيانات (DPIA):</strong> إلزامي قبل المشاريع عالية المخاطر (البيانات الحساسة، التنميط واسع النطاق، أو التقنيات الجديدة كالذكاء الاصطناعي).</li>
            <li><strong>نقل البيانات خارج المملكة:</strong> يُشترط وجود مستوى حماية مناسب (Adequacy) في الدولة المستقبلة أو تطبيق ضمانات معتمدة (البنود التعاقدية القياسية SCCs أو القواعد المؤسسية الملزمة BCRs) مع تقييم مخاطر النقل.</li>
            <li><strong>العقوبات:</strong> تصل الغرامات الإدارية إلى <strong>5 ملايين ريال</strong> (وتُضاعف عند التكرار)، كما تصل عقوبة إفشاء البيانات الحساسة بقصد الإضرار أو المنفعة إلى السجن حتى سنتين وغرامة حتى 3 ملايين ريال.</li>
          </ul>
        `
      },
      {
        id: "v6-c3",
        code: "SAMA CSF",
        title: "إطار الأمن السيبراني للبنك المركزي السعودي (SAMA CSF)",
        html: `
          <h2>1. المحاور الأربعة لإطار ساما (للقطاع المالي والـ FinTech والتأمين)</h2>
          <ol>
            <li><strong>Cyber Security Leadership & Governance:</strong> استراتيجية الأمن، اللجنة التوجيهية، السياسات، الأدوار، إدارة المشاريع، والامتثال.</li>
            <li><strong>Cyber Security Risk Management & Compliance:</strong> منهجية المخاطر، التدقيق، والامتثال التنظيمي.</li>
            <li><strong>Cyber Security Operations & Technology:</strong> إدارة الأصول، IAM، أمن التطبيقات والبنية التحتية، التشفير، النسخ الاحتياطي، التهديدات والثغرات، الحوادث، والأمن المادي.</li>
            <li><strong>Third-Party Cyber Security:</strong> العقود، التقييم، الاستعانة بمصادر خارجية، والحوسبة السحابية.</li>
          </ol>
          <h2>2. نموذج النضج (Maturity Levels 0–5) — سؤال مقابلة مضمون!</h2>
          <table>
            <thead><tr><th>المستوى</th><th>الاسم</th><th>الوصف</th><th>حالة الامتثال</th></tr></thead>
            <tbody>
              <tr><td><strong>Level 0</strong></td><td>Non-Existent</td><td>لا يوجد ضابط أو عملية</td><td>غير ممتثل</td></tr>
              <tr><td><strong>Level 1</strong></td><td>Ad-hoc</td><td>جهود فردية عشوائية غير موثقة</td><td>غير ممتثل</td></tr>
              <tr><td><strong>Level 2</strong></td><td>Repeatable</td><td>عملية متكررة لكن غير موثقة بالكامل ولا موحدة</td><td>غير ممتثل</td></tr>
              <tr><td><strong>Level 3</strong></td><td><strong>Defined (مُعرّف)</strong></td><td>عمليات موثقة ومعتمدة ومطبّقة بشكل متسق عبر المؤسسة</td><td><strong>✅ الحد الأدنى الإلزامي للامتثال</strong></td></tr>
              <tr><td><strong>Level 4</strong></td><td>Managed</td><td>تُقاس العمليات بمؤشرات KPI/KRI وتُراقب كمياً</td><td>امتثال متقدم</td></tr>
              <tr><td><strong>Level 5</strong></td><td>Optimized</td><td>تحسين مستمر وأتمتة متقدمة</td><td>أعلى نضج</td></tr>
            </tbody>
          </table>
        `
      }
    ]
  },

  {
    id: "vol7",
    num: "المجلد 7",
    title: "ISO 27001:2022، التدقيق العملي، وSAP GRC",
    enTitle: "Global GRC Mastery — ISO/IEC 27001:2022 • NIST CSF 2.0 • Audits • SAP GRC",
    desc: "المعيار العالمي ISO 27001:2022 كاملاً، بناء إطار الضوابط الموحد UCF، منهجية تنفيذ التدقيق من البداية للنهاية، ودليل SAP GRC العملي.",
    chapters: [
      {
        id: "v7-c1",
        code: "ISO 27001",
        title: "المعيار العالمي ISO/IEC 27001:2022 وإطار الضوابط الموحد",
        html: `
          <h2>1. البنود الإدارية الإلزامية (Clauses 4 – 10 • دورة PDCA)</h2>
          <ul>
            <li><strong>البند 4 (سياق المنظمة — Plan):</strong> تحديد القضايا الداخلية والخارجية، الأطراف المعنية، ونطاق نظام إدارة أمن المعلومات (ISMS Scope).</li>
            <li><strong>البند 5 (القيادة — Plan):</strong> التزام الإدارة العليا، سياسة أمن المعلومات، وتوزيع الأدوار والصلاحيات.</li>
            <li><strong>البند 6 (التخطيط — Plan):</strong> تقييم ومعالجة المخاطر، إعداد <strong>بيان القابلية للتطبيق (SoA)</strong>، ووضع أهداف أمن المعلومات.</li>
            <li><strong>البند 7 (الدعم — Plan):</strong> الموارد، الكفاءة، التوعية، التواصل، وضبط المعلومات الموثقة.</li>
            <li><strong>البند 8 (التشغيل — Do):</strong> تنفيذ خطط معالجة المخاطر والعمليات اليومية لـ ISMS.</li>
            <li><strong>البند 9 (تقييم الأداء — Check):</strong> المراقبة والقياس، <strong>التدقيق الداخلي (Internal Audit)</strong>، ومراجعة الإدارة العليا (Management Review).</li>
            <li><strong>البند 10 (التحسين — Act):</strong> معالجة حالات عدم المطابقة (Non-Conformities) والتحسين المستمر.</li>
          </ul>

          <h2>2. ضوابط الملحق A في إصدار 2022 (93 ضابطاً في 4 محاور)</h2>
          <ul>
            <li><strong>Organizational Controls (37 ضابطاً):</strong> السياسات، المخاطر، استخبارات التهديدات، أمن السحابة، الموردون، واستمرارية الأعمال.</li>
            <li><strong>People Controls (8 ضوابط):</strong> فحص التوظيف، التوعية، الإجراءات التأديبية، العمل عن بُعد.</li>
            <li><strong>Physical Controls (14 ضابطاً):</strong> المحيط المادي، المكاتب، الكابلات، الإتلاف الآمن للأجهزة.</li>
            <li><strong>Technological Controls (34 ضابطاً):</strong> نقاط النهاية، IAM، التشفير، DLP، المراقبة، تصفية الويب، والبرمجة الآمنة.</li>
          </ul>
          <h2>3. إطار الضوابط الموحد (UCF — Test Once, Comply With Many)</h2>
          <p>أذكى مهارة لمحلل الـ GRC في السعودية: ربط الضوابط المشتركة بين <strong>NCA ECC + ISO 27001 + SAMA CSF + PDPL</strong> في جدول واحد، بحيث يجمع الفريق <strong>دليلاً واحداً فقط</strong> (مثلاً سجل المراجعة الربعية للصلاحيات) ويستخدمه لإثبات الامتثال لجميع الأطر معاً بدون إرهاق فرق تقنية المعلومات.</p>
        `
      },
      {
        id: "v7-c2",
        code: "Audit Execution",
        title: "كيف تُنفّذ مشروع تدقيق GRC أو تقييم فجوات من الألف إلى الياء",
        html: `
          <h2>الخطوات السبع التنفيذية لمشروع التدقيق / تقييم الفجوات</h2>
          <ol>
            <li><strong>تحديد النطاق والاجتماع الافتتاحي (Scoping & Kick-off):</strong> تحديد الأنظمة المشمولة، الإطار المرجعي (NCA/ISO/SAMA)، ونقاط الاتصال في كل إدارة.</li>
            <li><strong>إرسال قائمة طلب الأدلة (PBC — Provided By Client):</strong> جدول يحدد لكل ضابط الوثيقة أو اللقطة المطلوبة وتاريخ التسليم.</li>
            <li><strong>مقابلات الفهم (Walkthroughs):</strong> جلسات مع فرق IT والأمن لفهم كيفية عمل الضابط فعلياً على أرض الواقع.</li>
            <li><strong>اختبار التصميم مقابل فعالية التشغيل (Design vs Operating Effectiveness):</strong> هل السياسة مكتوبة صح (Design)؟ وهل تُطبّق فعلاً طوال السنة عبر فحص عيّنات (Operating)؟</li>
            <li><strong>توثيق الفجوات والملاحظات (Findings):</strong> صياغة كل ملاحظة بأربعة عناصر: <em>الحالة (Condition)، المعيار (Criteria)، السبب الجذري (Cause)، والأثر والتوصية (Effect & Recommendation)</em>.</li>
            <li><strong>خطة العمل التصحيحية (CAP / Remediation Roadmap):</strong> الاتفاق مع الإدارات على مالك لكل فجوة وتاريخ إغلاق محدد.</li>
            <li><strong>التقرير التنفيذي للجنة التوجيهية:</strong> عرض نسبة الامتثال الإجمالية، أعلى المخاطر المفتوحة، ومؤشرات الأداء (KPIs) والمخاطر (KRIs) بوضوح للإدارة العليا.</li>
          </ol>
        `
      },
      {
        id: "v7-c3",
        code: "SAP GRC",
        title: "دليل SAP GRC Access Control وفصل المهام (SoD) في السوق السعودي",
        html: `
          <h2>1. الوحدات الأربع لمنظومة SAP GRC Access Control</h2>
          <table>
            <thead><tr><th>الوحدة</th><th>الوظيفة الأساسية</th><th>أهميتها في التدقيق</th></tr></thead>
            <tbody>
              <tr><td><strong>ARA (Access Risk Analysis)</strong></td><td>فحص صلاحيات المستخدمين والأدوار ضد مصفوفة قواعد SoD لاكتشاف التعارضات</td><td>يمنع الاحتيال الداخلي (مثل إنشاء مورد <code>XK01</code> + تنفيذ الدفع له <code>F110</code>)</td></tr>
              <tr><td><strong>EAM (Emergency Access / Firefighter)</strong></td><td>منح صلاحيات طوارئ مؤقتة للإنتاج مع تسجيل كل نقرة وإلزام مراجعة مراقب مستقل</td><td>يغلق أخطر ملاحظات التدقيق حول حسابات المدراء الدائمة</td></tr>
              <tr><td><strong>ARM (Access Request Management)</strong></td><td>أتمتة طلبات الصلاحيات وموافقات المدراء وفحص تعارض SoD قبل المنح</td><td>يوفر مسار تدقيق آلي كامل (Audit Trail) لكل صلاحية مُنحت</td></tr>
              <tr><td><strong>BRM (Business Role Management)</strong></td><td>بناء وتصميم أدوار نظيفة متوافقة مع Least Privilege وRBAC</td><td>يمنع تراكم الصلاحيات العشوائي (Privilege Creep)</td></tr>
            </tbody>
          </table>

          <h2>2. معالجة تعارضات SoD وأهم رموز SAP (T-Codes) للمقابلات</h2>
          <ul>
            <li><strong>خيارات معالجة تعارض SoD:</strong> (1) <strong>Remediation</strong> بإزالة إحدى الصلاحيتين أو تقسيم الدور (الأفضل)؛ (2) <strong>Mitigation</strong> عند تعذّر الفصل في فريق صغير عبر تعيين <strong>Mitigating Control</strong> (مثل مراجعة شهرية مستقلة من التدقيق الداخلي لتقارير الدفع) وتوثيقه بتوقيع Risk Owner.</li>
            <li><strong>أشهر T-Codes في أمن وتدقيق SAP:</strong>
              <ul>
                <li><code>SU01</code>: إدارة حسابات المستخدمين (إنشاء، قفل، تعديل صلاحيات).</li>
                <li><code>PFCG</code>: إنشاء وتعديل الأدوار ومصفوفات التفويض (Role Maintenance).</li>
                <li><code>SU53</code>: عرض آخر فشل تفويض للمستخدم لتشخيص نقص الصلاحيات.</li>
                <li><code>SM20 / RSAU_READ_LOG</code>: قراءة سجل التدقيق الأمني في SAP (Security Audit Log).</li>
                <li><code>NWBC</code>: بوابة تشغيل واجهات SAP GRC Access Control.</li>
              </ul>
            </li>
          </ul>
        `
      }
    ]
  }
];
