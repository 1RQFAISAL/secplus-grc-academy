const GLOSSARY = [
  { term: "CIA Triad", full: "Confidentiality, Integrity, Availability", ar: "ثالوث أمن المعلومات (السرية، السلامة، التوافر)", domain: "D1", desc: "Core security model protecting data from unauthorized access, unauthorized modification, and service disruption." },
  { term: "Non-repudiation", full: "Proof of Origin & Integrity", ar: "عدم الإنكار", domain: "D1", desc: "Assurance that a sender cannot deny having sent a message or executed a transaction, typically enforced via digital signatures." },
  { term: "Zero Trust", full: "Zero Trust Architecture (ZTA)", ar: "معمارية الثقة الصفرية", domain: "D1", desc: "Security framework requiring continuous verification ('never trust, always verify') regardless of network location." },
  { term: "AAA", full: "Authentication, Authorization, Accounting", ar: "المصادقة، التخويل، المحاسبة والتدقيق", domain: "D1", desc: "Framework controlling access to resources, enforcing policies, and auditing usage." },
  { term: "Gap Analysis", full: "Compliance Gap Assessment", ar: "تحليل الفجوات", domain: "D1", desc: "Comparing current security posture against a target framework like NCA ECC or ISO 27001." },
  { term: "Change Management", full: "Controlled Change Process", ar: "إدارة التغيير", domain: "D1", desc: "Structured review, approval, testing, and rollback planning before altering IT systems." },
  { term: "PKI", full: "Public Key Infrastructure", ar: "البنية التحتية للمفتاح العام", domain: "D1", desc: "Roles, policies, CAs, and digital certificates used to manage public-key encryption." },
  { term: "MFA", full: "Multi-Factor Authentication", ar: "المصادقة متعددة العوامل", domain: "D1", desc: "Combining two or more distinct factors: something you know, have, or are." },
  { term: "Phishing", full: "Social Engineering Credential Attack", ar: "التصيد الاحتيالي", domain: "D2", desc: "Fraudulent communications designed to steal credentials or deliver malware." },
  { term: "Spear Phishing", full: "Targeted Phishing", ar: "التصيد الموجه", domain: "D2", desc: "Highly tailored phishing targeting a specific individual or organization." },
  { term: "Whaling", full: "Executive Phishing", ar: "تصيد كبار التنفيذيين", domain: "D2", desc: "Targeted phishing aimed at C-level executives and high-value decision makers." },
  { term: "Ransomware", full: "Extortion Encryption Malware", ar: "برمجيات الفدية", domain: "D2", desc: "Malware that encrypts victim files and demands payment for decryption keys." },
  { term: "SQLi", full: "SQL Injection", ar: "حقن قواعد البيانات", domain: "D2", desc: "Injecting malicious SQL statements into input fields to manipulate backend databases; mitigated via parameterized queries." },
  { term: "XSS", full: "Cross-Site Scripting", ar: "البرمجة العابرة للمواقع", domain: "D2", desc: "Injecting client-side scripts into trusted web pages viewed by other users." },
  { term: "DDoS", full: "Distributed Denial of Service", ar: "هجوم حجب الخدمة الموزع", domain: "D2", desc: "Flooding target services from many compromised systems to exhaust availability." },
  { term: "Zero-Day", full: "Zero-Day Vulnerability", ar: "ثغرة يوم الصفر", domain: "D2", desc: "A previously unknown vulnerability exploited before the vendor releases a patch." },
  { term: "Supply Chain Attack", full: "Third-Party Compromise", ar: "هجوم سلسلة الإمداد", domain: "D2", desc: "Compromising an organization through trusted vendors, software updates, or hardware suppliers." },
  { term: "MitM", full: "Man-in-the-Middle / On-Path Attack", ar: "هجوم الرجل في المنتصف", domain: "D2", desc: "Intercepting or altering communications between two parties without their knowledge." },
  { term: "Network Segmentation", full: "Zone Isolation Architecture", ar: "تقسيم الشبكة", domain: "D3", desc: "Dividing a network into isolated subnetworks (VLANs/zones) to contain lateral movement." },
  { term: "DMZ", full: "Demilitarized Zone / Screened Subnet", ar: "المنطقة منزوعة السلاح (الشبكة المعزولة)", domain: "D3", desc: "Perimeter subnetwork hosting public-facing servers isolated from the internal LAN." },
  { term: "WAF", full: "Web Application Firewall", ar: "جدار حماية تطبيقات الويب", domain: "D3", desc: "Layer 7 firewall inspecting HTTP/HTTPS traffic to block SQLi, XSS, and OWASP Top 10 attacks." },
  { term: "DLP", full: "Data Loss Prevention", ar: "منع تسرب البيانات", domain: "D3", desc: "Tools and policies detecting and blocking unauthorized exfiltration of sensitive data." },
  { term: "RTO", full: "Recovery Time Objective", ar: "الوقت المستهدف للاستعادة", domain: "D3", desc: "Maximum acceptable downtime after a disruption before business impact becomes severe." },
  { term: "RPO", full: "Recovery Point Objective", ar: "نقطة الاستعادة المستهدفة", domain: "D3", desc: "Maximum acceptable amount of data loss measured in time (e.g., 1 hour of transactions)." },
  { term: "MTTR", full: "Mean Time to Repair", ar: "متوسط وقت الإصلاح", domain: "D3", desc: "Average time required to restore a failed system or component to operation." },
  { term: "MTBF", full: "Mean Time Between Failures", ar: "متوسط الوقت بين الأعطال", domain: "D3", desc: "Average operational uptime between inherent system failures." },
  { term: "ICS", full: "Industrial Control Systems", ar: "أنظمة التحكم الصناعي", domain: "D3", desc: "Operational technology (OT/SCADA) controlling physical infrastructure like power grids." },
  { term: "IAM", full: "Identity and Access Management", ar: "إدارة الهوية والصلاحيات", domain: "D4", desc: "Processes and technologies ensuring the right users have appropriate access to resources." },
  { term: "RBAC", full: "Role-Based Access Control", ar: "التحكم بالوصول المبني على الأدوار", domain: "D4", desc: "Assigning permissions based on job roles rather than individual user accounts." },
  { term: "Least Privilege", full: "Principle of Least Privilege", ar: "مبدأ أقل صلاحية", domain: "D4", desc: "Granting users and processes only the minimum permissions necessary to perform their duties." },
  { term: "PAM", full: "Privileged Access Management", ar: "إدارة الصلاحيات الحساسة", domain: "D4", desc: "Securing, vaulting, and monitoring administrator and root accounts with just-in-time access." },
  { term: "SIEM", full: "Security Information and Event Management", ar: "إدارة المعلومات والأحداث الأمنية", domain: "D4", desc: "Centralized platform aggregating, correlating, and alerting on security logs across the enterprise." },
  { term: "SOAR", full: "Security Orchestration, Automation & Response", ar: "أتمتة وتنسيق الاستجابة الأمنية", domain: "D4", desc: "Automated playbooks integrating security tools to accelerate incident triage and containment." },
  { term: "EDR", full: "Endpoint Detection and Response", ar: "الكشف والاستجابة على الأجهزة الطرفية", domain: "D4", desc: "Continuous monitoring and behavioral threat response on workstations and servers." },
  { term: "CVSS", full: "Common Vulnerability Scoring System", ar: "نظام تقييم خطورة الثغرات", domain: "D4", desc: "Standardized 0.0–10.0 severity score helping teams prioritize vulnerability remediation." },
  { term: "Vulnerability Scan", full: "Automated Weakness Discovery", ar: "فحص الثغرات الأمنية", domain: "D4", desc: "Non-intrusive automated scanning to identify known misconfigurations and missing patches." },
  { term: "Penetration Testing", full: "Authorized Simulated Exploitation", ar: "اختبار الاختراق", domain: "D4", desc: "Authorized active exploitation attempting to bypass controls and measure real-world risk." },
  { term: "PICERL", full: "Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned", ar: "دورة حياة الاستجابة للحوادث", domain: "D4", desc: "Standard 6-phase incident response lifecycle." },
  { term: "GRC", full: "Governance, Risk, and Compliance", ar: "الحوكمة وإدارة المخاطر والامتثال", domain: "D5", desc: "Integrated capability aligning IT security with business objectives, managing risk, and meeting regulations." },
  { term: "BIA", full: "Business Impact Analysis", ar: "تحليل الأثر على الأعمال", domain: "D5", desc: "Assessment identifying critical business functions, dependencies, RTO, and RPO." },
  { term: "Risk Register", full: "Central Risk Tracking Log", ar: "سجل المخاطر", domain: "D5", desc: "Document logging identified risks, likelihood, impact, risk owners, and mitigation status." },
  { term: "Residual Risk", full: "Remaining Risk After Controls", ar: "المخاطر المتبقية", domain: "D5", desc: "The risk level that remains after security controls and treatments have been applied." },
  { term: "Risk Appetite", full: "Acceptable Risk Level", ar: "تقبل المخاطر", domain: "D5", desc: "The amount and type of risk an organization is willing to pursue or accept to achieve objectives." },
  { term: "ALE", full: "Annualized Loss Expectancy", ar: "الخسارة السنوية المتوقعة", domain: "D5", desc: "Quantitative risk formula: ALE = SLE (Single Loss Expectancy) × ARO (Annualized Rate of Occurrence)." },
  { term: "SLA", full: "Service Level Agreement", ar: "اتفاقية مستوى الخدمة", domain: "D5", desc: "Contractual commitment defining uptime, response times, and penalties between vendor and client." },
  { term: "NDA", full: "Non-Disclosure Agreement", ar: "اتفاقية عدم الإفصاح", domain: "D5", desc: "Legal contract protecting confidential information shared between parties." },
  { term: "MOU", full: "Memorandum of Understanding", ar: "مذكرة تفاهم", domain: "D5", desc: "Formal non-binding agreement outlining mutual intentions and responsibilities between organizations." },
  { term: "SoD", full: "Separation of Duties", ar: "فصل المهام", domain: "D5", desc: "Dividing critical tasks across multiple individuals to prevent fraud and insider abuse." },
  { term: "NCA ECC", full: "Essential Cybersecurity Controls (Saudi NCA)", ar: "الضوابط الأساسية للأمن السيبراني - الهيئة الوطنية", domain: "GRC", desc: "Mandatory baseline cybersecurity controls issued by Saudi Arabia's National Cybersecurity Authority." },
  { term: "NCA CCC", full: "Cloud Cybersecurity Controls", ar: "ضوابط الأمن السيبراني للحوسبة السحابية", domain: "GRC", desc: "Saudi NCA framework governing Cloud Service Providers (CSPs) and Cloud Service Tenants (CSTs)." },
  { term: "PDPL", full: "Personal Data Protection Law (SDAIA)", ar: "نظام حماية البيانات الشخصية - سدايا", domain: "GRC", desc: "Saudi law regulating collection, processing, consent, cross-border transfer, and protection of personal data." },
  { term: "SAMA CSF", full: "SAMA Cyber Security Framework", ar: "إطار الأمن السيبراني للبنك المركزي السعودي", domain: "GRC", desc: "Mandatory cybersecurity governance and maturity framework for Saudi banks, insurers, and FinTechs." },
  { term: "ISO 27001", full: "Information Security Management System Standard", ar: "معيار نظام إدارة أمن المعلومات الدولي", domain: "GRC", desc: "International standard specifying requirements for establishing, implementing, and auditing an ISMS." },
  { term: "ISMS", full: "Information Security Management System", ar: "نظام إدارة أمن المعلومات", domain: "GRC", desc: "Systematic approach of policies, procedures, and controls managing sensitive enterprise information." },
  { term: "Data Controller", full: "PDPL Controlling Entity", ar: "جهة التحكم بالبيانات", domain: "GRC", desc: "Under PDPL, the public or private entity determining the purpose and means of processing personal data." }
];

const TRACKS = [
  {
    id: "D1", code: "Domain 1 (12%)", title: "General Security Concepts", subtitle: "Controls, CIA Triad, Zero Trust, Change Management & Cryptography",
    lessons: [
      {
        id: "d1-l1", obj: "SY0-701 1.1 & 1.2", title: "Security Controls & The CIA Triad", mins: 7,
        body: `
          <h2>Core Security Foundations</h2>
          <p>Every cybersecurity and GRC program starts with the <strong>CIA Triad</strong>: Confidentiality (protecting data from unauthorized disclosure), Integrity (preventing unauthorized modification), and Availability (ensuring timely reliable access). Closely tied to Integrity is <strong>Non-repudiation</strong>, which ensures a party cannot deny performing an action.</p>
          <div class="callout"><strong>GRC Exam Tip:</strong> Always distinguish between <em>Control Categories</em> (Technical, Managerial, Operational, Physical) and <em>Control Functions</em> (Preventive, Detective, Corrective, Deterrent, Compensating, Directive).</div>
          <h3>Control Categories</h3>
          <ul>
            <li><strong>Technical:</strong> Implemented by systems (Firewalls, Encryption, MFA, Antivirus).</li>
            <li><strong>Managerial:</strong> Administrative governance (Security Policies, Risk Register, Gap Analysis, Audits).</li>
            <li><strong>Operational:</strong> Executed by people (Security Awareness Training, Guard patrols, Incident drills).</li>
            <li><strong>Physical:</strong> Tangible barriers (Fences, Bollards, CCTV, Mantraps, Smart Card doors).</li>
          </ul>
          <h3>Zero Trust &amp; AAA</h3>
          <p>Modern enterprises replace implicit perimeter trust with <strong>Zero Trust</strong>, dividing architecture into a Control Plane (Policy Engine &amp; Policy Administrator) and a Data Plane (Policy Enforcement Point). Access is enforced via <strong>AAA</strong> (Authentication, Authorization, Accounting).</p>
        `,
        quiz: [
          { q: "A written Acceptable Use Policy and a formal Risk Assessment belong to which control category?", opts: ["Technical", "Managerial", "Physical", "Corrective"], ans: 1, exp: "Policies, standards, and risk assessments are Managerial (administrative) controls." },
          { q: "Which security property ensures a user cannot deny signing a financial approval?", opts: ["Availability", "Confidentiality", "Non-repudiation", "Obfuscation"], ans: 2, exp: "Non-repudiation proves origin and integrity using digital signatures." },
          { q: "A warning sign stating '24/7 CCTV Surveillance' is primarily what type of control function?", opts: ["Deterrent", "Corrective", "Compensating", "Technical"], ans: 0, exp: "Signs discourage attackers before an incident occurs, making them Deterrent controls." }
        ]
      },
      {
        id: "d1-l2", obj: "SY0-701 1.3 & 1.4", title: "Change Management & Cryptography Basics", mins: 8,
        body: `
          <h2>Change Management in Enterprise GRC</h2>
          <p>Uncontrolled system changes cause outages and security gaps. Formal <strong>Change Management</strong> enforces Approval Boards (CAB), impact analysis, sandbox testing, maintenance windows, backout (rollback) plans, and post-change documentation.</p>
          <h2>Cryptographic Solutions &amp; PKI</h2>
          <p>Organizations rely on <strong>PKI</strong> to establish digital trust across browsers, VPNs, and emails. Symmetric encryption (AES-256) is fast for bulk data, while asymmetric encryption (RSA, ECC) solves key exchange and enables digital signatures.</p>
          <ul>
            <li><strong>Hashing (SHA-256):</strong> One-way mathematical digest proving Integrity; cannot be reversed.</li>
            <li><strong>Digital Certificates:</strong> Issued by a Certificate Authority (CA) binding a public key to an identity.</li>
            <li><strong>TPM &amp; HSM:</strong> Hardware-backed key storage preventing cryptographic key extraction.</li>
          </ul>
        `,
        quiz: [
          { q: "What is the primary purpose of a backout plan during Change Management?", opts: ["To approve vendor invoices", "To restore the system to its prior working state if a change fails", "To encrypt backup tapes", "To bypass the CAB"], ans: 1, exp: "A backout (rollback) plan guarantees availability if deployment introduces faults." },
          { q: "Which cryptographic primitive verifies file integrity without providing confidentiality?", opts: ["AES-256", "SHA-256 Hashing", "Diffie-Hellman", "VPN Tunnel"], ans: 1, exp: "Hashing generates a fixed-length digest to detect alteration, not to hide data." }
        ]
      }
    ]
  },
  {
    id: "D2", code: "Domain 2 (22%)", title: "Threats, Vulnerabilities & Mitigations", subtitle: "Threat Actors, Social Engineering, Application Attacks & Hardening",
    lessons: [
      {
        id: "d2-l1", obj: "SY0-701 2.1 & 2.2", title: "Threat Actors & Social Engineering", mins: 7,
        body: `
          <h2>Understanding Threat Actors</h2>
          <p>Risk assessment requires knowing who targets your organization: Nation-State APTs (well-funded, stealthy), Organized Crime (financially driven, <strong>Ransomware</strong>), Hacktivists (ideological), and Insider Threats (authorized users abusing trust or making careless mistakes).</p>
          <h2>Social Engineering Vectors</h2>
          <ul>
            <li><strong>Phishing / Spear Phishing / Whaling:</strong> Broad email lures vs. targeted attacks vs. executive impersonation.</li>
            <li><strong>Vishing &amp; Smishing:</strong> Voice call and SMS-based social engineering.</li>
            <li><strong>Pretexting &amp; Typosquatting:</strong> Fabricating an authority scenario or registering lookalike domains.</li>
          </ul>
          <div class="callout"><strong>GRC Perspective:</strong> Technical filters cannot stop 100% of social engineering. Mandatory awareness training, simulated phishing campaigns, and <strong>MFA</strong> are core compliance controls.</div>
        `,
        quiz: [
          { q: "An attacker sends a highly customized invoice fraud email specifically to a company's CFO. This is best described as:", opts: ["Typosquatting", "Whaling", "Watering Hole", "Smishing"], ans: 1, exp: "Whaling targets senior executives (C-level) with high-value financial or strategic authority." },
          { q: "Which threat actor is most likely to bypass perimeter controls automatically because they already possess valid credentials?", opts: ["Script Kiddie", "Insider Threat", "Hacktivist", "Shadow IT"], ans: 1, exp: "Insider threats already hold authorized access, making Separation of Duties and Least Privilege essential." }
        ]
      },
      {
        id: "d2-l2", obj: "SY0-701 2.3 & 2.4", title: "Vulnerabilities, Malware & Mitigations", mins: 8,
        body: `
          <h2>Common Application &amp; Supply Chain Vulnerabilities</h2>
          <ul>
            <li><strong>SQLi:</strong> Untrusted input alters database queries. Primary mitigation: Parameterized queries (prepared statements) and input validation.</li>
            <li><strong>XSS:</strong> Malicious JavaScript executed inside a victim's browser. Mitigated via output encoding and Content Security Policy (CSP).</li>
            <li><strong>Zero-Day:</strong> Unknown flaw with no vendor patch yet. Mitigated using defense-in-depth, <strong>Network Segmentation</strong>, and behavioral <strong>EDR</strong>.</li>
            <li><strong>Supply Chain Attack:</strong> Compromising third-party software or vendors; managed in GRC via vendor risk assessments and <strong>SLA</strong> security clauses.</li>
          </ul>
          <h2>Mitigation Techniques</h2>
          <p>Effective defense combines patch management, configuration hardening (disabling unused ports/services), <strong>WAF</strong> deployment for web apps, and immutable offline backups against <strong>Ransomware</strong>.</p>
        `,
        quiz: [
          { q: "What is the most effective coding-level defense against SQL Injection (SQLi)?", opts: ["Changing database ports", "Parameterized queries / prepared statements", "Increasing password length", "Disabling HTTPS"], ans: 1, exp: "Parameterized queries strictly separate SQL code from user-supplied data." },
          { q: "How does an organization best defend against a Zero-Day vulnerability before a vendor patch exists?", opts: ["Wait for antivirus signature updates", "Apply compensating controls like segmentation, WAF rules, and EDR", "Publish the vulnerability publicly", "Disable logging"], ans: 1, exp: "Compensating controls reduce blast radius and detect anomalous behavior when no patch exists." }
        ]
      }
    ]
  },
  {
    id: "D3", code: "Domain 3 (18%)", title: "Security Architecture", subtitle: "Cloud Models, Network Segmentation, Resilience & Data Protection",
    lessons: [
      {
        id: "d3-l1", obj: "SY0-701 3.1 & 3.2", title: "Cloud, Network Segmentation & Infrastructure", mins: 7,
        body: `
          <h2>Shared Responsibility &amp; Architecture</h2>
          <p>In Cloud Computing (IaaS, PaaS, SaaS), security is a shared responsibility: the Cloud Provider secures the underlying infrastructure, while the customer is <strong>always responsible for their Data, Identity (IAM), and Endpoints</strong>.</p>
          <ul>
            <li><strong>Network Segmentation:</strong> Separates HR, Finance, Guest Wi-Fi, and <strong>ICS</strong>/OT networks to stop lateral movement.</li>
            <li><strong>DMZ:</strong> Hosts public web/mail servers isolated between external and internal firewalls.</li>
            <li><strong>DLP:</strong> Inspects data in motion, at rest, and in use to prevent leaks of PII or intellectual property.</li>
          </ul>
        `,
        quiz: [
          { q: "In a SaaS model, which security element ALWAYS remains the customer's responsibility?", opts: ["Physical datacenter locks", "Hypervisor patching", "Data classification and user access governance", "Cooling systems"], ans: 2, exp: "Regardless of IaaS/PaaS/SaaS, the customer always owns data governance and user access." },
          { q: "Which technology prevents employees from emailing a spreadsheet full of customer national IDs outside the company?", opts: ["DLP", "DNSSEC", "Load Balancer", "RAID 5"], ans: 0, exp: "Data Loss Prevention (DLP) detects sensitive patterns and blocks unauthorized exfiltration." }
        ]
      },
      {
        id: "d3-l2", obj: "SY0-701 3.3 & 3.4", title: "Resilience, Recovery & Continuity Metrics", mins: 7,
        body: `
          <h2>Business Continuity &amp; Disaster Recovery</h2>
          <p>Resilience ensures critical services survive hardware failure, cyberattacks, or disasters. Every GRC analyst must master recovery metrics defined during a <strong>BIA</strong>:</p>
          <ul>
            <li><strong>RTO (Recovery Time Objective):</strong> Maximum tolerable downtime (e.g., 4 hours).</li>
            <li><strong>RPO (Recovery Point Objective):</strong> Maximum tolerable data loss in time (e.g., backups every 15 minutes = 15-min RPO).</li>
            <li><strong>MTTR vs MTBF:</strong> MTTR measures repair speed; MTBF measures hardware reliability.</li>
          </ul>
          <div class="callout"><strong>Site Types:</strong> Hot Site (near-instant failover, highest cost) &gt; Warm Site (hours to restore) &gt; Cold Site (empty facility, days/weeks, lowest cost). Always follow the 3-2-1 backup rule with immutable copies.</div>
        `,
        quiz: [
          { q: "Management states the billing system can lose at most 30 minutes of transaction data during an outage. Which metric is this?", opts: ["RTO", "RPO", "MTBF", "ALE"], ans: 1, exp: "RPO defines the maximum acceptable data loss interval, driving backup frequency." },
          { q: "Which recovery site provides the shortest RTO at the highest operational cost?", opts: ["Cold Site", "Warm Site", "Hot Site", "Mobile Trailer"], ans: 2, exp: "Hot sites run live replicated data and equipment for near-immediate failover." }
        ]
      }
    ]
  },
  {
    id: "D4", code: "Domain 4 (28%)", title: "Security Operations", subtitle: "IAM, Vulnerability Management, SIEM Monitoring & Incident Response",
    lessons: [
      {
        id: "d4-l1", obj: "SY0-701 4.1 & 4.6", title: "IAM, Privileged Access & Monitoring", mins: 8,
        body: `
          <h2>Identity &amp; Access Governance</h2>
          <p><strong>IAM</strong> is one of the highest-audited domains in GRC. Organizations enforce <strong>RBAC</strong> combined with <strong>Least Privilege</strong> and periodic access reviews (recertification) to eliminate privilege creep.</p>
          <ul>
            <li><strong>PAM:</strong> Protects administrator credentials using password vaults, session recording, and Just-in-Time (JIT) elevation.</li>
            <li><strong>SIEM:</strong> Centralizes logs from firewalls, servers, and Active Directory to correlate suspicious activity.</li>
            <li><strong>SOAR:</strong> Automates repetitive containment tasks (e.g., isolating an infected host via <strong>EDR</strong>).</li>
          </ul>
        `,
        quiz: [
          { q: "An employee transfers from Finance to Marketing but still retains access to payroll systems. What failed?", opts: ["Encryption at rest", "Access Recertification & Least Privilege", "Network Segmentation", "DDoS Protection"], ans: 1, exp: "Role changes must trigger prompt deprovisioning and periodic access reviews to stop privilege creep." },
          { q: "Which solution vaults root passwords and records administrator terminal sessions for audit compliance?", opts: ["WAF", "PAM", "DNS", "DMZ"], ans: 1, exp: "Privileged Access Management (PAM) controls and audits high-privilege accounts." }
        ]
      },
      {
        id: "d4-l2", obj: "SY0-701 4.3 & 4.8", title: "Vulnerability Management & Incident Response", mins: 8,
        body: `
          <h2>Vulnerability Scanning vs. Penetration Testing</h2>
          <p>A <strong>Vulnerability Scan</strong> is automated and frequent, prioritizing remediation using <strong>CVSS</strong> scores and asset criticality. <strong>Penetration Testing</strong> is periodic, manual/active exploitation proving whether controls can truly be bypassed.</p>
          <h2>Incident Response Lifecycle (PICERL)</h2>
          <ol>
            <li><strong>Preparation:</strong> Policies, playbooks, IR team, tools, and tabletop exercises.</li>
            <li><strong>Identification:</strong> Detecting and validating an incident via SIEM/EDR alerts.</li>
            <li><strong>Containment:</strong> Stopping spread (isolating host/VLAN) without destroying volatile evidence.</li>
            <li><strong>Eradication:</strong> Removing malware, closing root-cause vulnerability.</li>
            <li><strong>Recovery:</strong> Restoring clean systems from verified backups and monitoring closely.</li>
            <li><strong>Lessons Learned:</strong> Post-incident report updating controls and training.</li>
          </ol>
        `,
        quiz: [
          { q: "During an active ransomware outbreak, unplugging an infected server from the network belongs to which PICERL phase?", opts: ["Preparation", "Containment", "Eradication", "Lessons Learned"], ans: 1, exp: "Isolating infected systems halts lateral spread, which is Containment." },
          { q: "What is the main difference between a vulnerability scan and a penetration test?", opts: ["Scans exploit systems; pen tests only read logs", "Scans identify potential weaknesses; pen tests actively exploit them", "Pen tests are fully automated daily", "There is no difference"], ans: 1, exp: "Vulnerability scans detect known flaws passively/automatically; penetration tests actively attempt exploitation." }
        ]
      }
    ]
  },
  {
    id: "D5", code: "Domain 5 (20%)", title: "Security Program Management & Oversight", subtitle: "Heart of GRC: Governance, Risk Management, Third-Party & Audits",
    lessons: [
      {
        id: "d5-l1", obj: "SY0-701 5.1 & 5.2", title: "Governance Hierarchy & Risk Management", mins: 9,
        body: `
          <h2>The Governance Document Hierarchy</h2>
          <ul>
            <li><strong>Policies:</strong> High-level mandatory management intent (e.g., Information Security Policy).</li>
            <li><strong>Standards:</strong> Mandatory specific technical/operational requirements (e.g., AES-256 minimum).</li>
            <li><strong>Procedures (SOPs):</strong> Step-by-step instructions to perform a task.</li>
            <li><strong>Guidelines:</strong> Recommended best practices (non-mandatory).</li>
          </ul>
          <h2>Risk Assessment &amp; Treatment</h2>
          <p>Every identified threat-vulnerability pair is logged in a <strong>Risk Register</strong>. Quantitative risk uses financial formulas (<strong>ALE</strong> = SLE × ARO), while Qualitative risk uses a 5×5 Likelihood × Impact matrix. After measuring risk against <strong>Risk Appetite</strong>, leadership selects one of four treatments:</p>
          <ul>
            <li><strong>Mitigate:</strong> Implement controls to lower likelihood or impact.</li>
            <li><strong>Transfer:</strong> Shift financial burden (e.g., Cyber Insurance or outsourcing via SLA).</li>
            <li><strong>Avoid:</strong> Discontinue the risky activity entirely.</li>
            <li><strong>Accept:</strong> Formally sign off on <strong>Residual Risk</strong> when control cost exceeds potential loss.</li>
          </ul>
        `,
        quiz: [
          { q: "Purchasing cyber insurance to cover potential breach fines is an example of which risk treatment?", opts: ["Risk Avoidance", "Risk Transfer", "Risk Mitigation", "Risk Acceptance"], ans: 1, exp: "Cyber insurance transfers financial impact to a third-party insurer." },
          { q: "If an asset is worth $100,000, an incident damages 50% of it (EF = 0.5), and it happens once every 2 years (ARO = 0.5), what is the ALE?", opts: ["$100,000", "$50,000", "$25,000", "$12,500"], ans: 2, exp: "SLE = $100,000 × 0.5 = $50,000. ALE = SLE × ARO = $50,000 × 0.5 = $25,000." },
          { q: "Which governance document is optional and provides recommended best practices?", opts: ["Policy", "Standard", "Guideline", "Regulation"], ans: 2, exp: "Guidelines are advisory recommendations, whereas Policies and Standards are mandatory." }
        ]
      },
      {
        id: "d5-l2", obj: "SY0-701 5.3, 5.4 & 5.5", title: "Third-Party Risk, Compliance & Audits", mins: 8,
        body: `
          <h2>Third-Party Vendor Risk Management</h2>
          <p>Before onboarding a vendor, GRC teams perform due diligence (security questionnaires, SOC 2 / <strong>ISO 27001</strong> certificates) and bind obligations via legal agreements: <strong>NDA</strong> (confidentiality), <strong>SLA</strong> (service metrics &amp; breach notification times), and <strong>MOU</strong> (mutual understanding).</p>
          <h2>Audits &amp; Separation of Duties</h2>
          <p><strong>SoD</strong> prevents a single employee from both initiating and approving a sensitive transaction. Audits validate compliance independently: Internal Audits prepare the organization, while External/Regulatory Audits provide independent attestation to boards and regulators.</p>
        `,
        quiz: [
          { q: "Which agreement specifies uptime guarantees and maximum breach notification timelines with a cloud provider?", opts: ["NDA", "SLA", "MOU", "BIA"], ans: 1, exp: "Service Level Agreements (SLAs) define measurable performance and security obligations." },
          { q: "Requiring one admin to submit a firewall rule request and a second manager to approve it enforces:", opts: ["Non-repudiation", "Separation of Duties (SoD)", "Data Loss Prevention", "Risk Avoidance"], ans: 1, exp: "Separation of Duties ensures no single individual has end-to-end unchecked control." }
        ]
      }
    ]
  },
  {
    id: "GRC", code: "Track 6 (Saudi Market)", title: "Saudi GRC: NCA ECC, PDPL & ISO 27001", subtitle: "Exact Local Frameworks Tested in Riyadh GRC Job Interviews",
    lessons: [
      {
        id: "grc-l1", obj: "NCA ECC-2:2024", title: "Saudi NCA Essential Cybersecurity Controls (ECC)", mins: 9,
        body: `
          <h2>Structure of NCA ECC</h2>
          <p>Issued by the National Cybersecurity Authority, <strong>NCA ECC</strong> is mandatory for government entities, critical national infrastructure, and private companies owning/operating sensitive systems in Saudi Arabia. ECC is organized into <strong>5 Main Domains</strong>:</p>
          <ol>
            <li><strong>Cybersecurity Governance:</strong> Strategy, Cybersecurity Steering Committee, Policies, Risk Management, Audit &amp; Compliance, HR Cybersecurity.</li>
            <li><strong>Cybersecurity Defense:</strong> Asset Management, <strong>IAM</strong>, System Protection, Email/Web/Network Security, Cryptography, Patching, <strong>SIEM</strong>/Event Logs, Vulnerability Management.</li>
            <li><strong>Cybersecurity Resilience:</strong> Integrating cybersecurity into Business Continuity Management (BCM) and Disaster Recovery testing.</li>
            <li><strong>Third-Party &amp; Cloud Computing:</strong> Vendor security requirements, outsourcing controls, and alignment with <strong>NCA CCC</strong>.</li>
            <li><strong>ICS Cybersecurity:</strong> Protecting Industrial Control Systems &amp; OT environments (applicable to energy, utilities, manufacturing).</li>
          </ol>
          <div class="callout"><strong>Interview Gold:</strong> Know the 4 NCA Compliance Assessment statuses: <em>Implemented</em>, <em>Partially Implemented</em>, <em>Not Implemented</em>, and <em>Not Applicable</em> (requires formal justification).</div>
        `,
        quiz: [
          { q: "How many main domains make up the Saudi NCA Essential Cybersecurity Controls (ECC)?", opts: ["3 Domains", "5 Domains", "8 Domains", "12 Domains"], ans: 1, exp: "NCA ECC comprises 5 domains: Governance, Defense, Resilience, Third-Party & Cloud, and ICS." },
          { q: "Under NCA ECC Governance, to whom should the Cybersecurity Function report to preserve independence?", opts: ["Head of IT Helpdesk", "Authorizing Official / CEO (independent of IT)", "Marketing Director", "External Vendor"], ans: 1, exp: "NCA ECC mandates that Cybersecurity reports independently of IT (to the Authorizing Official/Head of Entity) to avoid conflict of interest." }
        ]
      },
      {
        id: "grc-l2", obj: "SDAIA PDPL & ISO 27001", title: "Saudi PDPL Privacy Law, SAMA CSF & ISO 27001", mins: 9,
        body: `
          <h2>Personal Data Protection Law (PDPL)</h2>
          <p>Supervised by SDAIA, <strong>PDPL</strong> protects individuals' personal data in Saudi Arabia. Every <strong>Data Controller</strong> must establish a lawful basis (such as explicit consent), apply data minimization, honor Data Subject Rights (Right to be Informed, Access, Correction, Destruction), maintain a Record of Processing Activities (RoPA), and notify SDAIA promptly upon a personal data breach (within 72 hours).</p>
          <h2>SAMA CSF &amp; ISO/IEC 27001</h2>
          <ul>
            <li><strong>SAMA CSF:</strong> Mandatory for Saudi financial institutions; uses maturity levels (0 to 5), requiring at least Maturity Level 3 for compliance.</li>
            <li><strong>ISO 27001:</strong> Global standard for an <strong>ISMS</strong> using the Plan-Do-Check-Act (PDCA) cycle, Clauses 4–10 (mandatory requirements), and Annex A (93 controls across Organizational, People, Physical, and Technological themes in ISO 27001:2022).</li>
          </ul>
        `,
        quiz: [
          { q: "Under Saudi PDPL, within what timeframe must a Data Controller generally notify SDAIA upon becoming aware of a personal data breach that may harm data subjects?", opts: ["30 days", "72 hours", "14 business days", "End of fiscal year"], ans: 1, exp: "PDPL Implementing Regulations mandate notifying SDAIA within 72 hours of becoming aware of a qualifying data breach." },
          { q: "In ISO/IEC 27001:2022, how are the 93 Annex A controls organized?", opts: ["14 legacy domains", "4 themes: Organizational, People, Physical, Technological", "2 domains only", "5 NCA domains"], ans: 1, exp: "ISO 27001:2022 consolidated Annex A into 93 controls grouped into 4 themes." }
        ]
      }
    ]
  }
];

const EXAM_BANK = [
  { id: "q1", domain: "D1", q: "Which of the following best describes a Compensating Control?", opts: ["A control that eliminates a vulnerability permanently", "An alternative control implemented when the primary control is infeasible", "A security camera deterring trespassers", "A backup restored after ransomware"], ans: 1, exp: "Compensating controls provide equivalent protection when the recommended primary control cannot be deployed." },
  { id: "q2", domain: "D1", q: "In Zero Trust Architecture, which component decides whether to grant or deny a specific access request?", opts: ["Policy Enforcement Point", "Policy Engine", "VLAN Switch", "SIEM Collector"], ans: 1, exp: "The Policy Engine evaluates context and trust algorithms to make the grant/deny decision." },
  { id: "q3", domain: "D1", q: "Which cryptographic process guarantees that a software package was not altered during download?", opts: ["Symmetric Encryption", "Steganography", "Comparing SHA-256 Hash Digests", "Key Escrow"], ans: 2, exp: "Matching the published SHA-256 hash verifies file integrity." },
  { id: "q4", domain: "D1", q: "Which AAA component creates audit trails of who accessed what resource and when?", opts: ["Authentication", "Authorization", "Accounting", "Availability"], ans: 2, exp: "Accounting logs user actions for auditing, billing, and forensic investigation." },
  { id: "q5", domain: "D2", q: "An attacker compromises a legitimate vendor software update server to infect thousands of enterprise customers. What attack is this?", opts: ["SQL Injection", "Supply Chain Attack", "Bluesnarfing", "ARP Poisoning"], ans: 1, exp: "Exploiting a trusted third-party vendor or update pipeline is a Supply Chain Attack." },
  { id: "q6", domain: "D2", q: "Which attack uses malicious scripts injected into a web forum so other visitors' browsers execute them?", opts: ["Stored XSS", "Buffer Overflow", "Smishing", "DDoS"], ans: 0, exp: "Stored Cross-Site Scripting persists malicious script in the application database and runs in visitors' browsers." },
  { id: "q7", domain: "D2", q: "An employee receives a phone call from someone pretending to be IT Support asking for an OTP code. This is:", opts: ["Smishing", "Vishing", "Tailgating", "Watering Hole"], ans: 1, exp: "Vishing (Voice Phishing) uses phone calls for social engineering." },
  { id: "q8", domain: "D2", q: "What is the BEST defense to prevent ransomware from encrypting enterprise backup copies?", opts: ["Store backups on the same file share", "Maintain offline / immutable backups", "Use weaker compression", "Disable MFA for backup admins"], ans: 1, exp: "Offline or WORM (immutable) backups cannot be altered or encrypted by ransomware." },
  { id: "q9", domain: "D3", q: "Where should a company place its public-facing web server to protect the internal corporate LAN?", opts: ["Inside the Active Directory subnet", "In a DMZ (Screened Subnet)", "On the ICS network", "Directly on the database server"], ans: 1, exp: "A DMZ isolates public-facing services from internal sensitive networks." },
  { id: "q10", domain: "D3", q: "Which metric defines the maximum tolerable duration of a system outage?", opts: ["RPO", "RTO", "MTBF", "ALE"], ans: 1, exp: "Recovery Time Objective (RTO) sets the deadline for restoring service availability." },
  { id: "q11", domain: "D3", q: "A cloud tenant deploys a database on IaaS virtual machines. Who is responsible for patching the Guest OS?", opts: ["Cloud Service Provider", "The Customer / Tenant", "The Hardware Manufacturer", "NCA"], ans: 1, exp: "In IaaS, the customer manages and patches the Guest OS, applications, and data." },
  { id: "q12", domain: "D3", q: "Which security device operates at Layer 7 specifically to block SQLi and XSS against web applications?", opts: ["Packet Filter", "WAF", "Hub", "Load Balancer"], ans: 1, exp: "A Web Application Firewall (WAF) inspects HTTP/HTTPS payloads for web attacks." },
  { id: "q13", domain: "D4", q: "Which principle dictates that a new junior analyst should only receive read-only access needed for their daily tasks?", opts: ["Separation of Duties", "Least Privilege", "Defense in Depth", "Job Rotation"], ans: 1, exp: "Least Privilege restricts accounts to the minimum permissions required." },
  { id: "q14", domain: "D4", q: "Which platform aggregates logs from multiple devices and correlates events to generate security alerts?", opts: ["DLP", "SIEM", "PAM", "PKI"], ans: 1, exp: "SIEM aggregates and correlates enterprise logs for detection and compliance." },
  { id: "q15", domain: "D4", q: "After eradicating malware and restoring a server from backup, what is the final phase of PICERL?", opts: ["Containment", "Preparation", "Lessons Learned", "Identification"], ans: 2, exp: "Lessons Learned documents root causes and updates controls/playbooks to prevent recurrence." },
  { id: "q16", domain: "D4", q: "A vulnerability scanner reports a critical flaw that does not actually exist on the patched server. What is this called?", opts: ["False Negative", "False Positive", "True Positive", "Zero-Day"], ans: 1, exp: "A False Positive alerts on a vulnerability that is not actually present." },
  { id: "q17", domain: "D5", q: "What is the risk that remains AFTER management implements security controls?", opts: ["Inherent Risk", "Residual Risk", "Risk Appetite", "Control Risk"], ans: 1, exp: "Inherent Risk minus Controls equals Residual Risk." },
  { id: "q18", domain: "D5", q: "Which document identifies mission-critical business processes and calculates their RTO and RPO?", opts: ["NDA", "BIA (Business Impact Analysis)", "SLA", "Change Request"], ans: 1, exp: "A BIA evaluates operational and financial impact of disruptions to set RTO/RPO." },
  { id: "q19", domain: "D5", q: "Deciding NOT to launch a high-risk mobile payment feature because compliance costs exceed profits is:", opts: ["Risk Transfer", "Risk Avoidance", "Risk Acceptance", "Risk Mitigation"], ans: 1, exp: "Eliminating the risky activity altogether is Risk Avoidance." },
  { id: "q20", domain: "D5", q: "Which control prevents one employee from creating a fake vendor and also approving payments to that vendor?", opts: ["Separation of Duties", "Clean Desk Policy", "Encryption", "SSO"], ans: 0, exp: "Separation of Duties splits conflicting privileges across different roles." },
  { id: "q21", domain: "GRC", q: "Which Saudi authority issues the Essential Cybersecurity Controls (ECC) and Cloud Cybersecurity Controls (CCC)?", opts: ["SAMA", "NCA (National Cybersecurity Authority)", "CST", "Ministry of Commerce"], ans: 1, exp: "The National Cybersecurity Authority (NCA) is the Saudi national regulator for cybersecurity." },
  { id: "q22", domain: "GRC", q: "Which Saudi regulatory framework applies specifically to banks, insurance companies, and FinTechs?", opts: ["SAMA CSF", "HIPAA", "GDPR", "FEDRAMP"], ans: 0, exp: "SAMA Cyber Security Framework governs financial institutions supervised by the Saudi Central Bank." },
  { id: "q23", domain: "GRC", q: "Under Saudi PDPL, which right allows an individual to request deletion of personal data no longer needed for its original purpose?", opts: ["Right to Monetize", "Right to Request Destruction", "Right to Bypass Audit", "Right to Anonymity"], ans: 1, exp: "PDPL grants Data Subjects the Right to Request Destruction of personal data when no longer required." },
  { id: "q24", domain: "GRC", q: "In ISO 27001, what document lists all Annex A controls, whether each is applicable, and the justification for inclusion/exclusion?", opts: ["Statement of Applicability (SoA)", "Risk Appetite Memo", "Service Level Agreement", "Network Diagram"], ans: 0, exp: "The Statement of Applicability (SoA) is a mandatory ISO 27001 audit artifact linking risk treatment to Annex A controls." }
];

const PBQ_CONTROLS = [
  { item: "Next-Generation Firewall (NGFW)", cat: "Technical", func: "Preventive" },
  { item: "Information Security Policy", cat: "Managerial", func: "Directive" },
  { item: "SIEM Intrusion Alerting", cat: "Technical", func: "Detective" },
  { item: "Security Guard Checking IDs", cat: "Operational", func: "Preventive" },
  { item: "Warning Sign: Restricted Area", cat: "Physical", func: "Deterrent" },
  { item: "Restoring Clean Backup After Attack", cat: "Operational", func: "Corrective" }
];

const PBQ_ATTACKS = [
  { scenario: "User clicks link in fake HR email and enters corporate password.", ans: "MFA + Security Awareness Training" },
  { scenario: "Attacker submits `' OR 1=1 --` into a login form to dump database.", ans: "Parameterized Queries & WAF" },
  { scenario: "Malware encrypts finance file server and spreads across shared drives.", ans: "Network Segmentation & Immutable Backups" },
  { scenario: "Botnet floods public web portal with 40 Gbps of traffic.", ans: "DDoS Scrubbing & CDN Rate Limiting" },
  { scenario: "Departed contractor still logs into cloud dashboard 2 weeks later.", ans: "IAM Offboarding & Access Recertification" }
];

const PBQ_IR_CORRECT = [
  "1. Preparation — Establish policies, playbooks, and IR tools",
  "2. Identification — Detect and confirm security incident from alerts",
  "3. Containment — Isolate affected systems to stop spread",
  "4. Eradication — Remove malware and patch root-cause vulnerability",
  "5. Recovery — Restore verified backups and monitor production",
  "6. Lessons Learned — Document report and improve controls"
];

const NCA_CONTROLS = [
  { id: "1-1-1", domain: "Governance", title: "Cybersecurity strategy defined, approved, and aligned with NCA requirements." },
  { id: "1-2-1", domain: "Governance", title: "Independent Cybersecurity Function established reporting directly to Authorizing Official." },
  { id: "1-3-1", domain: "Governance", title: "Cybersecurity policies and procedures documented, approved, and communicated." },
  { id: "1-5-1", domain: "Governance", title: "Cybersecurity Risk Management methodology implemented and reviewed annually." },
  { id: "1-8-1", domain: "Governance", title: "Periodic independent cybersecurity compliance review & audit conducted." },
  { id: "1-10-1", domain: "Governance", title: "Cybersecurity awareness program delivered periodically to all personnel." },
  { id: "2-1-1", domain: "Defense", title: "Accurate, up-to-date inventory of all information and technology assets maintained." },
  { id: "2-2-1", domain: "Defense", title: "IAM enforced with MFA, Least Privilege, and periodic privileged access reviews." },
  { id: "2-5-1", domain: "Defense", title: "Network segmentation and perimeter firewall controls implemented and reviewed." },
  { id: "2-8-1", domain: "Defense", title: "Cryptographic standards applied to protect sensitive data in transit and at rest." },
  { id: "2-10-1", domain: "Defense", title: "Periodic vulnerability assessments and timely patch management executed." },
  { id: "2-12-1", domain: "Defense", title: "Security event logs collected centrally (SIEM) and retained per NCA mandates." },
  { id: "3-1-1", domain: "Resilience", title: "Cybersecurity resilience integrated into Business Continuity (BCM) & DR drills." },
  { id: "4-1-1", domain: "Third-Party & Cloud", title: "Third-party vendor risk assessments and security clauses enforced in contracts." },
  { id: "5-1-1", domain: "ICS", title: "ICS/OT environments isolated from corporate IT networks with dedicated controls." }
];

const ROADMAP_MILESTONES = [
  { id: "m1", month: "Month 1", title: "Security+ Domain 1 + Start Domain 2", detail: "Complete D1 lessons, master CIA/Controls/PKI, review 20 core acronyms." },
  { id: "m2", month: "Month 2", title: "Security+ Domain 2 (Threats & Mitigations)", detail: "Master attacks, vulnerabilities, and finish PBQ Attack-to-Mitigation Lab." },
  { id: "m3", month: "Month 3", title: "Security+ Domain 3 + First Mock Exam", detail: "Complete Architecture/Cloud/Resilience & take a 20-question baseline exam." },
  { id: "m4", month: "Month 4", title: "Security+ Domain 4 (Security Operations)", detail: "Deep-dive IAM, SIEM, Vulnerability Mgmt, and PICERL Incident Response." },
  { id: "m5", month: "Month 5", title: "Domain 5 (GRC Core) + Saudi NCA ECC & PDPL", detail: "Master Risk Register, BIA, NCA ECC Assessment Lab, and PDPL compliance." },
  { id: "m6", month: "Month 6", title: "85% Readiness & Official Security+ Exam", detail: "Hit 85%+ consistently on full timed exams, clear Mistakes Bank, and book SY0-701." }
];
