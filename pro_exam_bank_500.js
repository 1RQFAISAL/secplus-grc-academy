(function () {
  if (typeof EXAM_BANK === "undefined") return;
  if (EXAM_BANK.some(q => q.id === "p500_1")) return;

  let seq = 1;
  function mkQ(domain, q, correct, distractors, exp) {
    const cleanD = [];
    for (const d of distractors) {
      if (d && d !== correct && !cleanD.includes(d)) cleanD.push(d);
      if (cleanD.length === 3) break;
    }
    const pos = (seq * 7 + q.length) % 4;
    const opts = cleanD.slice();
    opts.splice(pos, 0, correct);
    EXAM_BANK.push({ id: "p500_" + (seq++), domain, q, opts, ans: pos, exp });
  }

  // --- A. Ports & Secure Protocols (20 x 2 = 40 Questions) ---
  const PORTS = [
    ["SSH / SFTP (TCP 22)", "Encrypted remote CLI administration and secure file transfer", "Telnet (TCP 23) / FTP (TCP 21)", "Port 22 encrypts both credentials and session data via SSH/SFTP, replacing cleartext Telnet and FTP."],
    ["HTTPS / TLS (TCP 443)", "Encrypted web application and REST API traffic", "HTTP (TCP 80)", "HTTPS over TCP 443 secures web sessions with TLS 1.3 encryption and server certificates."],
    ["DNS (UDP/TCP 53)", "Resolving domain names to IP addresses and zone transfers", "Unencrypted broadcast queries", "DNS uses UDP 53 for standard lookups and TCP 53 for zone transfers; secure with DNSSEC/DoH."],
    ["Kerberos (TCP/UDP 88)", "Ticket-based authentication inside Windows Active Directory domains", "Legacy NTLMv1 hashes", "Kerberos operates on port 88 using a KDC and encrypted tickets (TGT/TGS) to prevent cleartext credential reuse."],
    ["NTP (UDP 123)", "Synchronizing system clocks accurately across SIEM, servers, and firewalls", "Manual local clock setting", "NTP on UDP 123 ensures accurate log correlation and forensic timelines across enterprise devices."],
    ["SNMPv3 (UDP 161/162)", "Authenticated and encrypted network device monitoring and traps", "SNMPv1/v2c cleartext community strings", "SNMPv3 adds integrity, authentication, and encryption on ports 161/162 unlike cleartext v1/v2c."],
    ["LDAPS (TCP 636)", "Encrypted directory queries to Active Directory over TLS", "Cleartext LDAP (TCP 389)", "LDAPS encapsulates LDAP queries inside TLS on TCP 636 to prevent credential sniffing."],
    ["SMB (TCP 445)", "Windows internal file and printer sharing (must be blocked at perimeter)", "Exposing file shares to the public internet", "SMB on TCP 445 is a top lateral-movement target for ransomware and worms."],
    ["Syslog over TLS (TCP 6514)", "Securely forwarding logs from firewalls and servers to a SIEM", "Cleartext UDP 514 Syslog", "TCP 6514 wraps Syslog inside TLS so attackers cannot eavesdrop on or tamper with audit logs in transit."],
    ["SMTPS / Submission (TCP 587)", "Encrypted email client submission using STARTTLS", "Unencrypted SMTP relay on port 25", "Port 587 with STARTTLS authenticates and encrypts outgoing mail submissions."],
    ["IMAPS (TCP 993)", "Encrypted email retrieval keeping synchronized folders on the mail server", "Cleartext IMAP (TCP 143)", "IMAPS secures mailbox access over TLS on TCP 993."],
    ["POP3S (TCP 995)", "Encrypted download-and-delete email retrieval over TLS", "Cleartext POP3 (TCP 110)", "POP3S protects POP3 credentials and messages using TLS on port 995."],
    ["RADIUS (UDP 1812/1813)", "Enterprise Wi-Fi (802.1X) and VPN centralized AAA authentication", "Shared static WPA2-PSK passwords", "RADIUS runs on UDP 1812/1813 and encrypts the password payload for network access control."],
    ["TACACS+ (TCP 49)", "Full-packet encrypted AAA for managing routers and switches with command-level authorization", "RADIUS UDP for switch CLI granularity", "TACACS+ uses TCP 49, encrypts the entire payload, and separates authentication, authorization, and accounting."],
    ["RDP (TCP 3389)", "Windows graphical remote desktop administration (should sit behind VPN/Jump Host)", "Exposing GUI admin ports directly on the internet", "RDP on TCP 3389 must be restricted via VPN/Jump Server and MFA to block brute-force and ransomware."],
    ["DHCP (UDP 67/68)", "Automatically assigning IP addresses, subnet masks, and gateways to clients", "Rogue unmanaged address assignment", "DHCP uses UDP 67/68; protect against rogue servers with DHCP Snooping on switches."],
    ["FTPS (TCP 990)", "File Transfer Protocol wrapped explicitly/implicitly in TLS certificates", "Cleartext FTP (TCP 20/21)", "FTPS secures traditional FTP channels using TLS encryption on port 990."],
    ["SQL Server (TCP 1433)", "Database connectivity restricted strictly to internal application tiers", "Direct internet exposure of database ports", "Database ports like TCP 1433 must remain segmented inside private backend subnets."],
    ["IPsec ESP (IP Proto 50 / UDP 4500)", "Providing confidentiality, integrity, and authentication for site-to-site VPN tunnels", "IPsec AH (integrity only, no encryption)", "ESP encrypts payload data in IPsec tunnels, whereas AH only authenticates without encrypting."],
    ["DNS over HTTPS / TLS (TCP 443 / 853)", "Preventing ISP or local network eavesdropping on DNS resolution queries", "Plaintext UDP 53 DNS lookups", "DoH (443) and DoT (853) encrypt DNS queries to protect privacy and prevent spoofing."]
  ];
  PORTS.forEach((p, idx) => {
    const others = PORTS.filter((_, i) => i !== idx).map(x => x[0]);
    mkQ("D3", `A security architect needs a protocol for: ${p[1]}. Which port/protocol BEST fits this requirement?`, p[0], [others[idx % others.length], others[(idx + 5) % others.length], others[(idx + 11) % others.length]], p[3]);
    mkQ("D3", `During a hardening audit, the team must replace or avoid "${p[2]}". Which secure alternative should be implemented?`, p[0], [others[(idx + 2) % others.length], others[(idx + 7) % others.length], others[(idx + 13) % others.length]], p[3]);
  });

  // --- B. Attacks, Symptoms & Mitigations (32 x 2 = 64 Questions) ---
  const ATTACKS = [
    ["SQL Injection (SQLi)", "Web logs show `' UNION SELECT username, password FROM users--` inside a search field", "Parameterized Queries (Prepared Statements) and strict input validation", "SQLi injects database commands through untrusted inputs; parameterized queries separate code from data."],
    ["Stored XSS", "Every user viewing a forum comment automatically executes hidden JavaScript stealing session cookies", "Output encoding, Content Security Policy (CSP), and HttpOnly cookies", "Stored XSS persists malicious scripts in the database; output encoding neutralizes script execution."],
    ["CSRF (Cross-Site Request Forgery)", "A logged-in bank user visits a malicious blog that silently triggers a funds transfer via their browser cookie", "Anti-CSRF synchronizer tokens and SameSite cookie attributes", "CSRF abuses implicit browser authentication; unique per-request Anti-CSRF tokens block forged actions."],
    ["Directory Traversal", "HTTP requests contain `../../../../etc/passwd` attempting to read server OS files", "Canonicalize file paths, block dot-dot sequences, and enforce strict OS file permissions", "Path traversal escapes the web root directory when user-supplied filenames are not validated."],
    ["Buffer Overflow", "An application crashes and executes shellcode after receiving a 10,000-byte string in a 64-byte field", "Bounds checking, memory-safe languages, ASLR, and DEP/NX", "Buffer overflows overwrite adjacent memory; bounds checking and ASLR/DEP prevent arbitrary code execution."],
    ["Race Condition (TOCTOU)", "An attacker swaps a verified temporary file with a symlink in the millisecond before the OS opens it", "Atomic operations and proper file locking/synchronization", "Time-of-Check to Time-of-Use flaws exploit timing windows between validation and execution."],
    ["Password Spraying", "Logs reveal one failed login per hour across 400 different corporate users using the same seasonal password", "Phishing-resistant MFA (FIDO2) and banning common password lists", "Password spraying avoids per-account lockout by testing one common password across many accounts."],
    ["Credential Stuffing", "Automated bots rapidly test username/password pairs leaked from a third-party retail breach against your login portal", "Enforce MFA, rate limiting, CAPTCHA, and breached-password monitoring", "Credential stuffing exploits password reuse across unrelated websites."],
    ["Brute-Force Attack", "A single user account receives 50,000 sequential login attempts in two minutes from one IP", "Account lockout policy, progressive delays, and strong MFA", "Lockout thresholds and rate-limiting immediately halt high-velocity guessing against one account."],
    ["Spear Phishing", "Targeted emails referencing an actual Riyadh vendor invoice are sent exclusively to the Accounts Payable team", "DMARC (p=reject), targeted awareness training, and out-of-band invoice verification", "Spear phishing customizes lures for specific employees or departments using OSINT."],
    ["Whaling / BEC", "An attacker spoofs the CEO's domain to instruct the CFO to urgently wire 500,000 SAR to a new bank account", "Dual-control financial approval, out-of-band phone verification, and strict DMARC", "Whaling targets top executives (C-Suite) for high-value Business Email Compromise fraud."],
    ["Vishing", "A caller pretending to be IT Helpdesk pressures a remote worker over the phone to read out their MFA code", "Verify caller identity via official callback directory and deploy FIDO2 hardware keys", "Voice phishing (Vishing) relies on urgency and authority over phone calls."],
    ["Smishing", "Employees receive fake SMS messages claiming a courier parcel failed delivery with a credential-harvesting link", "Mobile threat defense, SMS filtering, and phishing awareness drills", "Smishing conducts phishing attacks via SMS/text messages."],
    ["Watering Hole Attack", "An APT group compromises an industry engineering forum frequented by Saudi energy staff to infect visitors", "Web content filtering, browser isolation, EDR, and timely browser patching", "Watering hole attacks infect legitimate niche websites trusted by the target group."],
    ["Typosquatting", "Attackers register `company-saudi.com` (swapping two letters) to harvest credentials from mistyped URLs", "Proactive domain monitoring, takedowns, and FIDO2 MFA bound to the exact legitimate domain", "Typosquatting exploits common spelling mistakes in URLs; FIDO2 will not authenticate on lookalike domains."],
    ["ARP Poisoning (On-Path)", "A workstation on the LAN broadcasts forged ARP replies claiming its MAC address owns the default gateway IP", "Dynamic ARP Inspection (DAI) and DHCP Snooping on enterprise switches", "ARP poisoning enables LAN Man-in-the-Middle interception; DAI validates ARP packets against trusted bindings."],
    ["DNS Poisoning / Spoofing", "Users typing the official banking URL are silently redirected to a malicious IP address", "Implement DNSSEC to cryptographically sign and validate DNS records", "DNSSEC ensures DNS responses are authentic and have not been altered."],
    ["Evil Twin AP", "A rogue wireless access point near the office broadcasts the exact corporate SSID with stronger signal", "802.1X mutual certificate authentication (EAP-TLS) and Wireless IPS (WIPS)", "EAP-TLS validates the server certificate so clients refuse to connect to rogue Evil Twin APs."],
    ["Deauthentication Attack", "Wireless clients are repeatedly disconnected from corporate Wi-Fi by forged management frames", "Enable Protected Management Frames (802.11w / WPA3 mandatory PMF)", "WPA3 mandates Protected Management Frames, blocking forged deauth packets."],
    ["SYN Flood (Protocol DDoS)", "A public server's connection table fills with half-open TCP sessions that never complete the 3-way handshake", "SYN Cookies, firewall rate limiting, and upstream DDoS scrubbing", "SYN cookies avoid allocating server memory until the client completes the handshake."],
    ["DNS Amplification DDoS", "Spoofed small DNS requests generate massive unsolicited UDP traffic overwhelming the victim's bandwidth", "Ingress/egress filtering (BCP 38), disabling open resolvers, and cloud DDoS mitigation", "Amplification attacks abuse open reflectors to multiply traffic volume against a spoofed victim IP."],
    ["Ransomware", "File shares rapidly rename documents with `.locked` extensions and drop a ransom note demanding cryptocurrency", "Immutable/offline 3-2-1-1 backups, EDR behavioral blocking, and strict network segmentation", "Immutable backups guarantee clean recovery without paying ransom."],
    ["Rootkit", "Malware conceals its processes and files at the OS kernel level so antivirus scans report a clean host", "UEFI Secure Boot, TPM measured boot, and full OS re-imaging from trusted media", "Kernel rootkits cannot be reliably cleaned in place; re-imaging and Secure Boot are required."],
    ["Logic Bomb", "A disgruntled developer embeds code scheduled to wipe production databases 30 days after their ID leaves payroll", "Peer code review, separation of duties (dev vs prod), and file integrity monitoring (FIM)", "Logic bombs trigger on specific conditions/dates; peer review and restricted prod access prevent them."],
    ["Cryptojacking", "Cloud compute bills spike 400% and server CPUs stay pegged at 99% overnight without legitimate user load", "Cloud anomaly alerts, container image scanning, and endpoint EDR monitoring", "Cryptojacking hijacks victim CPU/cloud resources for unauthorized cryptocurrency mining."],
    ["Supply Chain Compromise", "A legitimate digitally signed software update from a trusted vendor installs a covert backdoor", "SBOM tracking, vendor TPRM vetting, zero-trust egress filtering, and network anomaly detection", "Supply chain attacks abuse vendor trust; zero-trust egress and behavioral SIEM catch post-compromise activity."],
    ["VM Escape", "An attacker breaks out of a compromised guest virtual machine to execute code on the underlying Hypervisor", "Keep Hypervisor patched, disable unnecessary guest-to-host sharing, and isolate sensitive workloads", "VM escape threatens every tenant VM sharing the same physical host."],
    ["Pass-the-Hash", "An attacker extracts an NTLM hash from Windows memory and authenticates to other servers without cracking the password", "Disable legacy NTLM, enforce Kerberos/Credential Guard, and eliminate shared local admin passwords (LAPS)", "LAPS and Credential Guard stop lateral movement via stolen password hashes."],
    ["Replay Attack", "An attacker captures a valid authentication packet on the network and retransmits it later to gain unauthorized access", "Cryptographic nonces, timestamps, and short-lived session tokens", "Nonces and timestamps ensure captured messages cannot be reused."],
    ["Shadow IT", "A marketing team uploads customer spreadsheets to an unapproved free file-sharing website without IT approval", "Deploy CASB, enforce DLP policies, and provide approved secure collaboration alternatives", "CASB discovers and governs unsanctioned cloud SaaS applications."],
    ["Tailgating", "An unbadged visitor follows closely behind an employee carrying coffee through a secure datacenter door", "Access Control Vestibule (Mantrap) and mandatory employee badge-challenge training", "Mantraps physically enforce one-person entry verification."],
    ["Prompt Injection (AI)", "Malicious text hidden on a webpage tricks an enterprise AI assistant into emailing confidential chat history externally", "Strict LLM input/output guardrails, least-privilege AI tool permissions, and human-in-the-loop approval", "AI agents must never have unrestricted privileges to act on untrusted external content."]
  ];
  ATTACKS.forEach((a, idx) => {
    const names = ATTACKS.filter((_, i) => i !== idx).map(x => x[0]);
    const mits = ATTACKS.filter((_, i) => i !== idx).map(x => x[2]);
    mkQ("D2", `Security monitoring observes the following indicator: "${a[1]}". Which attack is occurring?`, a[0], [names[idx % names.length], names[(idx + 7) % names.length], names[(idx + 17) % names.length]], a[3]);
    mkQ("D2", `An organization is prioritizing defenses specifically against ${a[0]}. Which mitigation is MOST effective?`, a[2], [mits[(idx + 3) % mits.length], mits[(idx + 11) % mits.length], mits[(idx + 21) % mits.length]], a[3]);
  });

  // --- C. Security Controls Classification (24 x 2 = 48 Questions) ---
  const CONTROLS = [
    ["Next-Generation Firewall (NGFW) blocking malicious traffic", "Technical", "Preventive"],
    ["SIEM alerting the SOC on suspicious failed logins", "Technical", "Detective"],
    ["Automated EDR quarantining an infected endpoint", "Technical", "Corrective"],
    ["Full-disk encryption (BitLocker AES-256) on laptops", "Technical", "Preventive"],
    ["File Integrity Monitoring (FIM) flagging modified system binaries", "Technical", "Detective"],
    ["Login warning banner stating 'Authorized Users Only — Monitored'", "Technical", "Deterrent"],
    ["Corporate Acceptable Use Policy (AUP) signed by all staff", "Managerial", "Directive"],
    ["Annual Enterprise Risk Assessment before launching a new system", "Managerial", "Preventive"],
    ["Independent Third-Party NCA ECC Compliance Audit", "Managerial", "Detective"],
    ["Formal Disaster Recovery Plan (DRP) update after a major outage", "Managerial", "Corrective"],
    ["Written disciplinary policy for intentional data breaches", "Managerial", "Deterrent"],
    ["Documented approval of an isolated VLAN for an unpatchable medical device", "Managerial", "Compensating"],
    ["Security guard verifying employee badges at the lobby turnstile", "Operational", "Preventive"],
    ["Security guard reviewing overnight visitor logbooks for anomalies", "Operational", "Detective"],
    ["IT team restoring encrypted files from verified offline backups", "Operational", "Corrective"],
    ["Mandatory onboarding security awareness training against phishing", "Operational", "Preventive"],
    ["Standard Operating Procedure (SOP) checklist for server hardening", "Operational", "Directive"],
    ["Nightly security guard foot patrols around the perimeter", "Operational", "Deterrent"],
    ["Steel bollards installed in front of datacenter glass walls", "Physical", "Preventive"],
    ["Motion sensors and CCTV recording server room corridors", "Physical", "Detective"],
    ["Visible '24/7 CCTV Surveillance & Armed Response' perimeter signs", "Physical", "Deterrent"],
    ["Biometric Access Control Vestibule (Mantrap) at datacenter entrance", "Physical", "Preventive"],
    ["Automatic clean-agent fire suppression extinguishing a rack fire", "Physical", "Corrective"],
    ["Manual security guard standing watch while an electronic badge lock awaits repair", "Physical", "Compensating"]
  ];
  const CATS = ["Technical", "Managerial", "Operational", "Physical"];
  const TYPES = ["Preventive", "Detective", "Corrective", "Deterrent", "Directive", "Compensating"];
  CONTROLS.forEach((c, idx) => {
    mkQ("D1", `How is the following safeguard classified by CATEGORY: "${c[0]}"?`, c[1], CATS.filter(x => x !== c[1]), `"${c[0]}" belongs to the ${c[1]} category and serves a ${c[2]} function.`);
    mkQ("D1", `Which CONTROL FUNCTION best describes: "${c[0]}"?`, c[2], TYPES.filter(x => x !== c[2]).slice(idx % 3, (idx % 3) + 3), `"${c[0]}" operates primarily as a ${c[2]} control (${c[1]} category).`);
  });

  // --- D. Cryptography, PKI & Data Protection (24 x 2 = 48 Questions) ---
  const CRYPTO = [
    ["AES-256", "High-speed symmetric encryption for databases, backups, and full-disk encryption", "Symmetric block cipher standard recommended by NCA & NIST"],
    ["RSA-4096", "Asymmetric encryption and digital signatures using large prime factorization", "Widely deployed public-key algorithm for certificates and key exchange"],
    ["ECC (Elliptic Curve Cryptography)", "Strong asymmetric security using much smaller keys ideal for mobile and IoT devices", "Matches RSA-3072 security with only a 256-bit key"],
    ["SHA-256 / SHA-3", "One-way cryptographic hashing to verify file integrity and forensic disk images", "Produces a fixed-length digest; cannot be reversed to original plaintext"],
    ["HMAC", "Combining a cryptographic hash with a secret key to verify both integrity and authenticity", "Prevents attackers from recalculating hashes on tampered messages"],
    ["Argon2 / bcrypt", "Password hashing with built-in key stretching to defeat GPU offline cracking", "Intentionally slow hashing algorithms designed specifically for password storage"],
    ["Salting", "Appending a unique random value to every user password before hashing", "Defeats precomputed Rainbow Table attacks and hides identical passwords"],
    ["Digital Signature", "Hashing a message and encrypting the digest with the sender's PRIVATE key", "Provides integrity, authentication, and legal non-repudiation"],
    ["ECDHE (Ephemeral Diffie-Hellman)", "Negotiating unique temporary session keys for every TLS 1.3 connection", "Delivers Perfect Forward Secrecy so past traffic stays safe if private keys leak"],
    ["HSM (Hardware Security Module)", "Tamper-resistant enterprise appliance protecting CA root keys and payment keys", "High-assurance hardware key storage for datacenters and cloud KMS"],
    ["TPM (Trusted Platform Module)", "Dedicated motherboard security chip storing laptop BitLocker keys and boot hashes", "Hardware root of trust embedded in individual endpoints"],
    ["Key Escrow", "Securely backing up enterprise decryption keys with a trusted third party/vault", "Allows authorized recovery of corporate files if an employee leaves or loses a key"],
    ["Wildcard Certificate", "Single TLS certificate securing `*.company.sa` across unlimited first-level subdomains", "Simplifies management but increases blast radius if the private key leaks"],
    ["SAN Certificate", "Single TLS certificate securing multiple distinct domain names (`a.sa`, `b.com`)", "Uses the Subject Alternative Name extension for multi-domain servers"],
    ["OCSP Stapling", "Server attaches a fresh CA-signed validity timestamp during TLS handshake", "Eliminates slow client-to-CA revocation checks and protects user privacy"],
    ["CRL (Certificate Revocation List)", "Periodically downloaded list of revoked certificate serial numbers from a CA", "Older revocation method with potential update lag compared to OCSP"],
    ["CSR (Certificate Signing Request)", "File containing a server's public key and identity submitted to a CA for signing", "Never includes the private key, which must stay secret on the server"],
    ["Code Signing Certificate", "Digitally signing software installers so operating systems verify publisher authenticity", "Prevents users from running tampered or trojanized executables"],
    ["Tokenization", "Replacing real payment card PANs with random vault-mapped substitute tokens", "Drastically reduces PCI DSS compliance scope in application databases"],
    ["Data Masking", "Hiding sensitive digits (`****-4921`) in call-center screens and non-production test environments", "Preserves format while preventing exposure of real PII/financial data"],
    ["Steganography", "Concealing confidential text or files invisibly inside ordinary image or audio files", "Security by obscurity/obfuscation rather than strong encryption alone"],
    ["Confidential Computing (Data in Use)", "Protecting sensitive datasets inside hardware-encrypted CPU enclaves while being processed in RAM", "Addresses the 'Data in Use' state beyond at-rest and in-transit encryption"],
    ["BYOK (Bring Your Own Key)", "Customer generates and controls master cloud encryption keys inside KMS", "Key sovereignty practice aligned with Saudi NCA CCC and SAMA CSF"],
    ["Certificate Pinning", "Hardcoding a server's expected public key or certificate hash inside a mobile app", "Stops attackers using fraudulent CAs from intercepting mobile API traffic"]
  ];
  CRYPTO.forEach((cr, idx) => {
    const others = CRYPTO.filter((_, i) => i !== idx).map(x => x[0]);
    mkQ("D1", `Which cryptographic technology or concept is BEST suited for: ${cr[1]}?`, cr[0], [others[idx % others.length], others[(idx + 6) % others.length], others[(idx + 13) % others.length]], `${cr[0]}: ${cr[2]}.`);
    mkQ("D1", `Which statement accurately describes the primary security advantage of ${cr[0]}?`, cr[2], CRYPTO.filter((_, i) => i !== idx).slice(idx % 10, (idx % 10) + 3).map(x => x[2]), `${cr[0]} is specifically designed for ${cr[1].toLowerCase()}.`);
  });

  // --- E. IAM, Access Control, Auth & Operations (20 x 2 = 40 Questions) ---
  const IAM = [
    ["RBAC (Role-Based Access Control)", "Assigning permissions based on job titles like 'GRC Analyst' or 'Accountant'", "Scalable enterprise standard aligning with Least Privilege"],
    ["ABAC (Attribute-Based Access Control)", "Dynamic access rules evaluating role + Riyadh IP + device compliance + business hours", "Granular Zero Trust policy engine model for cloud workloads"],
    ["MAC (Mandatory Access Control)", "OS-enforced security clearances (Secret/Top Secret) that file owners cannot override", "Used in military, defense, and national security systems"],
    ["DAC (Discretionary Access Control)", "Data owner decides who gets read/write permissions on their own shared folders", "Default file permission model on standard Windows and Linux systems"],
    ["SAML 2.0", "XML-based enterprise SSO standard passing signed assertions from IdP to Service Provider", "Dominant federation protocol for corporate web SaaS applications"],
    ["OAuth 2.0", "Delegated authorization using access tokens without revealing the user's password", "Authorizes API access only; pair with OIDC for authentication"],
    ["OpenID Connect (OIDC)", "Authentication layer built on top of OAuth 2.0 returning JSON Web Tokens (JWT)", "Modern lightweight SSO standard for mobile and cloud apps"],
    ["FIDO2 / WebAuthn Hardware Key", "Cryptographic phishing-resistant MFA bound directly to the legitimate domain origin", "Immune to SIM swapping, MFA fatigue push bombing, and lookalike phishing pages"],
    ["PAM (Privileged Access Management)", "Password vaulting, automatic credential rotation, and recorded admin sessions", "Eliminates shared static Domain Admin/Root credentials"],
    ["JIT (Just-in-Time) Access", "Granting elevated admin rights strictly for an approved 2-hour ticket window then auto-revoking", "Eliminates standing privileged access across cloud and on-prem"],
    ["FAR (False Acceptance Rate)", "Biometric scanner erroneously permits an unauthorized impostor inside", "Most critical biometric security failure (Type II error)"],
    ["FRR (False Rejection Rate)", "Biometric scanner erroneously denies an authorized employee entry", "Usability inconvenience (Type I error), not an unauthorized breach"],
    ["CER / EER (Crossover Error Rate)", "Point where FAR equals FRR — lower percentage indicates a more accurate biometric device", "Primary benchmark for comparing biometric hardware accuracy"],
    ["MDM (Mobile Device Management)", "Enforcing full device encryption, PIN complexity, and remote wipe on company smartphones", "Full lifecycle management for corporate and COPE mobile fleets"],
    ["MAM / Containerization", "Isolating and selectively wiping ONLY corporate apps/emails on personal BYOD phones", "Protects company data without touching employee personal photos"],
    ["SAST (Static Application Security Testing)", "Scanning uncompiled source code inside CI/CD pipelines to catch SQLi/XSS early", "White-box testing performed before deployment"],
    ["DAST (Dynamic Application Security Testing)", "Probing a live running web application externally to discover runtime vulnerabilities", "Black-box testing simulating an external attacker"],
    ["SOAR (Security Orchestration, Automation & Response)", "Automatically disabling compromised accounts and blocking IPs via repeatable Playbooks", "Accelerates containment and reduces SOC alert fatigue"],
    ["UEBA (User & Entity Behavior Analytics)", "Using machine learning baselines to spot an insider downloading 50GB at 3 AM", "Detects compromised accounts and insider threats without fixed signatures"],
    ["Order of Volatility", "Collecting CPU cache and RAM before disk images and backups during forensic triage", "Preserves transient encryption keys and live malware before power-off"]
  ];
  IAM.forEach((im, idx) => {
    const others = IAM.filter((_, i) => i !== idx).map(x => x[0]);
    mkQ("D4", `Which IAM or Security Operations concept matches: ${im[1]}?`, im[0], [others[idx % others.length], others[(idx + 4) % others.length], others[(idx + 11) % others.length]], `${im[0]}: ${im[2]}.`);
    mkQ("D4", `Why do security architects deploy ${im[0]}?`, im[2], IAM.filter((_, i) => i !== idx).slice(idx % 9, (idx % 9) + 3).map(x => x[2]), `${im[0]} delivers: ${im[1]}.`);
  });

  // --- F. Quantitative Risk Math Scenarios (25 Unique Business Problems) ---
  const RISKS = [
    [200000, 0.5, 0.5, 40000], [500000, 0.4, 0.25, 35000], [1000000, 0.2, 0.5, 120000],
    [300000, 0.5, 2, 180000], [800000, 0.25, 0.5, 80000], [400000, 0.75, 0.2, 75000],
    [150000, 0.4, 3, 100000], [600000, 0.3, 0.5, 110000], [250000, 0.8, 0.5, 85000],
    [900000, 0.1, 2, 150000], [1200000, 0.25, 0.2, 50000], [350000, 0.4, 0.5, 80000],
    [700000, 0.5, 0.1, 25000], [450000, 0.2, 4, 200000], [100000, 0.9, 0.5, 60000],
    [2000000, 0.15, 0.5, 100000], [550000, 0.2, 1, 90000], [320000, 0.5, 0.25, 55000],
    [640000, 0.25, 0.5, 70000], [180000, 0.5, 2, 200000], [750000, 0.4, 0.2, 45000],
    [480000, 0.25, 1, 150000], [950000, 0.2, 0.5, 80000], [220000, 0.5, 1, 95000],
    [1500000, 0.1, 2, 250000]
  ];
  RISKS.forEach((r, i) => {
    const [av, ef, aro, ctrl] = r;
    const sle = Math.round(av * ef);
    const ale = Math.round(sle * aro);
    if (i % 2 === 0) {
      mkQ("D5", `Quantitative Risk Case #${i + 1}: A critical system has Asset Value (AV) = ${av.toLocaleString()} SAR, Exposure Factor (EF) = ${Math.round(ef * 100)}%, and ARO = ${aro}. What is the Annualized Loss Expectancy (ALE)?`,
        `${ale.toLocaleString()} SAR`,
        [`${sle.toLocaleString()} SAR`, `${Math.round(ale * 2).toLocaleString()} SAR`, `${Math.round(av * aro).toLocaleString()} SAR`],
        `SLE = AV × EF = ${av.toLocaleString()} × ${ef} = ${sle.toLocaleString()} SAR. ALE = SLE × ARO = ${sle.toLocaleString()} × ${aro} = ${ale.toLocaleString()} SAR.`);
    } else {
      const worthIt = ctrl < ale;
      const ans = worthIt
        ? `Approve the control — saves ${(ale - ctrl).toLocaleString()} SAR/year (Control cost ${ctrl.toLocaleString()} < ALE ${ale.toLocaleString()})`
        : `Do not approve on pure ROI — Control cost (${ctrl.toLocaleString()} SAR) exceeds ALE (${ale.toLocaleString()} SAR)`;
      mkQ("D5", `ROI Risk Decision #${i + 1}: Asset Value = ${av.toLocaleString()} SAR, EF = ${Math.round(ef * 100)}%, ARO = ${aro}. A proposed security tool costs ${ctrl.toLocaleString()} SAR/year. What is the correct economic recommendation?`,
        ans,
        [
          worthIt ? `Reject — Control cost exceeds ALE` : `Approve — Control saves money annually`,
          `Ignore ALE and buy based on asset purchase price only`,
          `Calculate SLE as AV + EF`
        ],
        `SLE = ${sle.toLocaleString()} SAR and ALE = ${ale.toLocaleString()} SAR. Compare annual control cost (${ctrl.toLocaleString()} SAR) against ALE (${ale.toLocaleString()} SAR).`);
    }
  });

  // --- G. GRC Documents, Governance, Agreements & Audits (24 x 2 = 48 Questions) ---
  const GRC_DOCS = [
    ["Policy", "High-level mandatory management directive setting organizational security intent", "Broad strategic mandate approved by executive leadership"],
    ["Standard", "Mandatory specific technical requirement such as 'All laptops must use AES-256'", "Measurable baseline enforced across systems"],
    ["Procedure (SOP)", "Step-by-step sequential instructions explaining how to perform a repeatable task", "Ensures operational consistency and reduces human error"],
    ["Guideline", "Optional best-practice recommendation offering flexibility when no strict standard applies", "Advisory only; non-mandatory"],
    ["NDA (Non-Disclosure Agreement)", "Legally binding contract forbidding external parties from sharing confidential information", "Signed BEFORE exchanging sensitive project details"],
    ["SLA (Service Level Agreement)", "Contract specifying measurable uptime (99.9%), response times, and breach penalties", "Holds vendors accountable for availability and support"],
    ["MSA (Master Service Agreement)", "Overarching legal framework governing future engagements between two companies", "Establishes general liability and payment rules once"],
    ["SOW (Statement of Work)", "Project-specific document detailing scope, deliverables, milestones, and fees under an MSA", "Defines exact work to be delivered in a specific project"],
    ["ISA (Interconnection Security Agreement)", "Technical security requirements mandatory when linking two organizations' networks", "Governs dedicated B2B links, VPNs, and APIs"],
    ["DPA (Data Processing Agreement)", "Legal addendum binding a processor to privacy controls, breach SLAs, and data deletion", "Mandatory under Saudi PDPL and EU GDPR when sharing PII"],
    ["MOU / MOA", "Document outlining shared intent or cooperative responsibilities between partner entities", "MOA provides more detailed commitments than an informal MOU"],
    ["BIA (Business Impact Analysis)", "Evaluating mission-essential functions to determine MTD, RTO, and RPO targets", "Drives prioritization of Disaster Recovery and Continuity plans"],
    ["Risk Register", "Living centralized log tracking threats, likelihood/impact scores, owners, and treatment plans", "Core daily artifact maintained by every GRC analyst"],
    ["Risk Appetite", "Broad executive posture defining how much risk the organization is willing to pursue", "Strategic guidance set by the Board of Directors"],
    ["Risk Tolerance", "Specific measurable threshold of acceptable deviation around an objective", "Triggers escalation when exceeded"],
    ["Residual Risk", "Remaining risk level AFTER security controls have been implemented", "Must sit within organizational Risk Appetite or require executive acceptance"],
    ["Data Owner", "Senior business executive legally accountable for classifying data and approving access", "Makes business risk decisions for the dataset"],
    ["Data Custodian", "IT/Security operations staff implementing backups, encryption, and permissions per owner rules", "Handles day-to-day technical protection"],
    ["SOC 2 Type II Report", "Independent attestation verifying vendor controls operated effectively over 6–12 months", "Gold standard for ongoing SaaS vendor due diligence"],
    ["SOC 2 Type I Report", "Point-in-time assessment checking only the design of vendor controls on a single date", "Less rigorous than Type II because it does not test ongoing operation"],
    ["Right-to-Audit Clause", "Contractual provision letting your auditors inspect a critical vendor's security posture", "Essential leverage for Tier 1 strategic suppliers"],
    ["Tabletop Exercise", "Discussion-based team walkthrough of an incident scenario without disrupting live systems", "Low-cost, high-value method to test IR roles and handoffs"],
    ["Change Advisory Board (CAB)", "Cross-functional committee reviewing high-impact RFCs, testing proof, and rollback plans", "Prevents unapproved production outages and security regressions"],
    ["Chain of Custody", "Chronological signed log documenting every person who collected, transferred, or stored evidence", "Preserves legal admissibility of forensic artifacts in court"]
  ];
  GRC_DOCS.forEach((g, idx) => {
    const others = GRC_DOCS.filter((_, i) => i !== idx).map(x => x[0]);
    mkQ("D5", `Which governance document or GRC concept is defined as: "${g[1]}"?`, g[0], [others[idx % others.length], others[(idx + 5) % others.length], others[(idx + 12) % others.length]], `${g[0]}: ${g[2]}.`);
    mkQ("D5", `In an enterprise GRC program, what is the primary purpose of "${g[0]}"?`, g[2], GRC_DOCS.filter((_, i) => i !== idx).slice(idx % 10, (idx % 10) + 3).map(x => x[2]), `${g[0]} addresses: ${g[1]}.`);
  });

  // --- H. High-Yield Saudi GRC, ISO, AI, Cloud & SAP Scenarios (42 Questions) ---
  const SAUDI = [
    ["Under Saudi NCA ECC, how long must cybersecurity event logs (SIEM) be retained at a minimum?", "At least 12 months (1 year)", ["30 days", "60 days", "7 days"], "NCA ECC Domain 2 (Event Logs & Monitoring) mandates retaining cybersecurity logs for at least 12 months."],
    ["Which Saudi authority oversees and enforces the Personal Data Protection Law (PDPL)?", "SDAIA (Saudi Data & AI Authority)", ["SAMA", "CST only", "Ministry of Tourism"], "SDAIA is the national regulator overseeing PDPL compliance, breach notifications, and AI ethics."],
    ["Under Saudi PDPL, what is the maximum administrative fine for non-compliance (before doubling for repeat violations)?", "Up to 5,000,000 SAR", ["50,000 SAR", "100,000 SAR", "500,000 SAR"], "PDPL administrative fines reach up to 5 million SAR and may be doubled for repeat offenses."],
    ["Under SAMA CSF, a bank achieves Maturity Level 2 (Repeatable) across IAM controls. Is the bank compliant?", "No — SAMA requires minimum Maturity Level 3 (Defined)", ["Yes — Level 1 is sufficient", "Yes — Level 2 passes SAMA", "SAMA does not use maturity levels"], "SAMA CSF sets Maturity Level 3 (Defined) as the mandatory minimum compliance baseline."],
    ["Which NCA framework specifically governs Operational Technology (SCADA/ICS) in Saudi energy and utility plants?", "NCA OTCC (Operational Technology Cybersecurity Controls)", ["NCA Telework Controls", "SAMA CSF", "PCI DSS"], "NCA OTCC protects industrial control systems and critical national operational technology."],
    ["Which NCA framework governs Cloud Service Providers (CSPs) and Cloud Service Tenants (CSTs) in Saudi Arabia?", "NCA CCC (Cloud Cybersecurity Controls)", ["NCA OTCC", "HIPAA", "SOX"], "NCA CCC sets mandatory cloud hosting, KSA data residency, and shared-responsibility controls."],
    ["In NCA ECC compliance assessments, when is marking a control 'Not Applicable (N/A)' acceptable?", "Only when the underlying technology/activity does not exist in scope AND formal justification is approved", ["Whenever the IT team lacks budget", "Whenever the control is hard to implement", "Never under any circumstances"], "N/A requires genuine technical non-applicability (e.g., no ICS systems) backed by documented approval."],
    ["Under Saudi PDPL, which document must every Data Controller maintain to catalog all personal data processing activities?", "RoPA (Record of Processing Activities)", ["Firewall ACL", "BGP Routing Table", "DNS Zone File"], "Maintaining an up-to-date RoPA is a core statutory accountability obligation under PDPL."],
    ["When is a DPIA (Data Protection Impact Assessment) mandatory under Saudi PDPL?", "Before launching high-risk processing such as sensitive health/biometric data, large-scale profiling, or new AI systems", ["Only after a data breach occurs", "Only for public marketing brochures", "Never required in Saudi Arabia"], "DPIA proactively evaluates and mitigates privacy risks before high-risk processing begins."],
    ["Under PDPL, transferring personal data outside KSA to a country without an adequacy decision requires:", "Approved safeguards (e.g., Standard Contractual Clauses / BCRs) plus a Transfer Risk Assessment", ["No controls if sent by email", "Verbal permission from an IT intern", "Only compressing the ZIP file"], "Cross-border transfers without adequacy require legally approved safeguards and risk evaluation."],
    ["How many control themes and total controls exist in ISO/IEC 27001:2022 Annex A?", "4 Themes (Organizational, People, Physical, Technological) and 93 Controls", ["14 Domains and 114 Controls (2013 version)", "2 Themes and 20 Controls", "10 Themes and 500 Controls"], "ISO 27001:2022 modernized Annex A from 114 controls into 93 streamlined controls across 4 themes."],
    ["Which ISO/IEC 27001:2022 document lists all 93 Annex A controls, whether each is included/excluded, and the exact justification?", "Statement of Applicability (SoA)", ["Acceptable Use Policy", "Network Diagram", "Incident Ticket"], "The SoA (Clause 6.1.3) is the central auditing blueprint verified in every ISO 27001 certification audit."],
    ["In ISO 27001 certification, what is the difference between a Stage 1 Audit and a Stage 2 Audit?", "Stage 1 reviews ISMS documentation & readiness; Stage 2 verifies actual operational effectiveness and evidence", ["Stage 1 is optional", "Stage 2 only checks physical locks", "They are identical"], "Auditors first verify design/documentation (Stage 1) before sampling real operational evidence (Stage 2)."],
    ["Which mandatory ISO 27001 Clause 9 activities must be completed BEFORE external certification?", "Internal Audit (9.2) and Top Management Review (9.3)", ["Purchasing cyber insurance only", "Installing a honeypot", "Hiring a penetration tester for physical locks"], "Missing Internal Audit or Management Review results in an automatic Major Non-Conformity."],
    ["NIST CSF 2.0 introduced which major new core function sitting at the center of Identify, Protect, Detect, Respond, and Recover?", "GOVERN (GV)", ["HACK", "SELL", "ARCHIVE"], "NIST CSF 2.0 elevated Governance into a standalone 6th core function guiding risk strategy and supply chain oversight."],
    ["In SAP GRC Access Control, which module detects Segregation of Duties (SoD) violations across user roles?", "ARA (Access Risk Analysis)", ["EAM (Firefighter)", "SM20", "SU53"], "ARA analyzes users and roles against the SoD ruleset to uncover toxic combinations."],
    ["In SAP GRC, what is the role of the Firefighter Controller in the EAM module?", "Independently review and approve/reject detailed session logs after every emergency privileged login", "Write ABAP code in production", "Share Firefighter passwords with all staff"], "EAM requires independent post-session log review to prevent abuse of temporary elevated SAP access."],
    ["In SAP ERP, a user receives an authorization error and asks IT what permission object failed. Which T-Code diagnoses it?", "SU53", ["XK01", "F110", "ME21N"], "SU53 displays the exact missing authorization object from the user's most recent failed check."],
    ["Which SAP T-Code allows auditors to read the Security Audit Log (critical logins, failed auths, RFC calls)?", "SM20 / RSAU_READ_LOG", ["PFCG", "XK01", "MIGO"], "SM20 / RSAU_READ_LOG extracts SAP security audit trails for compliance and forensics."],
    ["When an SoD conflict in SAP cannot be eliminated because a remote branch has only two employees, what is the proper GRC action?", "Assign a documented Mitigating Control (e.g., independent monthly audit review) approved by the Risk Owner", "Disable SAP GRC alerts", "Grant SAP_ALL to both employees"], "When Remediation is operationally impossible, documented Compensating/Mitigating Controls manage residual risk."],
    ["Which SDAIA AI Ethics principle requires keeping human oversight over high-impact automated decisions?", "Humanity (Human-in-the-Loop)", ["Data Compression", "Port Hardening", "Symmetric Keying"], "SDAIA's Humanity principle ensures AI augments human well-being with meaningful human oversight."],
    ["What is the #1 PDPL risk when employees paste customer IDs into public generative AI chatbots (Shadow AI)?", "Unauthorized disclosure and illegal cross-border transfer of personal data outside KSA", "Hardware overheating", "TCP port exhaustion"], "Public AI prompts may store or train on data abroad, violating PDPL consent and cross-border rules."],
    ["Which ISO standard certifies an organization's Artificial Intelligence Management System (AIMS)?", "ISO/IEC 42001:2023", ["ISO 14001", "ISO 22301", "ISO 9001"], "ISO/IEC 42001 is the dedicated certifiable standard for AI governance and risk management."],
    ["Which ISO standard specifically governs Business Continuity Management Systems (BCMS)?", "ISO 22301", ["ISO 27001", "ISO 42001", "ISO 20000"], "ISO 22301 is the international standard for BCP, BIA, and organizational resilience."],
    ["Under NCA CCC, why must cloud backups also be restricted via Region Lock policies to Saudi regions?", "Data residency mandates cover BOTH live production data AND backups/replicas", ["Backups are never regulated", "Foreign storage is always slower", "Encryption stops working abroad"], "Replicating regulated KSA data to foreign regions for backups violates NCA CCC residency rules."],
    ["Which cloud security tool specifically detects over-privileged IAM roles and unused admin permissions across AWS/Azure?", "CIEM (Cloud Infrastructure Entitlement Management)", ["WAF", "NTP", "IDS"], "CIEM continuously right-sizes cloud identities to enforce Least Privilege."],
    ["What does CNAPP combine in modern cloud security architectures?", "CSPM + Cloud Workload Protection + IaC Scanning + CIEM in one unified platform", ["Only antivirus for laptops", "Physical door locks and CCTV", "Only email SPF records"], "CNAPP provides end-to-end cloud-native security from code/IaC to runtime posture."],
    ["In TPRM, why should vendors be tiered (Tier 1 Critical / Tier 2 Medium / Tier 3 Low) before assessment?", "To focus deep audits (SOC 2, pen-tests, DPAs) on critical vendors accessing sensitive data instead of wasting effort on low-risk suppliers", ["To ignore all small vendors", "To avoid signing any contracts", "To increase procurement delays"], "Risk-based Vendor Tiering allocates GRC resources proportionally to business and regulatory exposure."],
    ["What is a 'Bridge Letter' in Third-Party Risk Management?", "A formal vendor statement confirming no material control failures occurred between the end of their last SOC 2 Type II period and today", "A network cable diagram", "An employment offer letter"], "Bridge letters cover reporting gaps (typically >90 days) until the next SOC 2 Type II audit publishes."],
    ["When reviewing a vendor's SOC 2 Type II report, what does a 'Qualified Opinion' indicate?", "The auditor identified material control exceptions or deviations that require GRC follow-up and remediation review", ["The vendor achieved a 100% perfect score", "The report is only for marketing", "The vendor is ISO certified"], "'Unqualified' means clean; 'Qualified' signals significant exceptions that must be evaluated before approval."],
    ["What is the goal of a Unified Control Framework (UCF) in a Saudi enterprise?", "Map overlapping requirements across NCA ECC, SAMA CSF, ISO 27001, and PDPL so teams test once and comply with many", ["Replace all regulators with one company", "Eliminate all security evidence", "Write 5 separate policies for passwords"], "UCF eliminates duplicate evidence collection and streamlines multi-framework compliance."],
    ["What is the difference between a KPI and a KRI on a GRC Board Dashboard?", "KPI measures control performance (e.g., 95% patching SLA); KRI gives early warning of rising risk exposure (e.g., 12 overdue critical CVEs)", ["They mean the exact same thing", "KRIs only track financial sales", "KPIs are only for physical security"], "KPIs track operational efficiency, while KRIs act as early warning indicators for risk appetite breaches."],
    ["In an audit finding structured with CCCE, what does 'Criteria' refer to?", "The specific regulatory control, standard, or internal policy that was violated (e.g., NCA ECC 2-11-1)", ["The employee's personal opinion", "The cost of the laptop", "The date of the next holiday"], "Criteria anchors the finding objectively to an authoritative requirement rather than personal preference."],
    ["During a gap assessment, a policy exists on paper, but 40% of sampled new hires never completed security training. Which test failed?", "Operating Effectiveness (Design exists, but operational execution failed)", ["Neither — it is fully compliant", "Physical perimeter design", "Cryptographic key length"], "Auditors evaluate both Design Effectiveness (policy exists) and Operating Effectiveness (consistent real-world execution)."],
    ["What is a 'PBC List' sent at the start of a GRC audit?", "Provided By Client — the structured request list specifying exact evidence files, logs, and screenshots needed from each department", ["Public Broadcast Channel", "Password Backup Card", "Primary Boot Controller"], "A clear PBC tracker keeps fieldwork organized and prevents last-minute audit delays."],
    ["In NCA ECC Domain 1 (HR Security), what must occur IMMEDIATELY when an employee is terminated involuntarily?", "Prompt revocation of all logical (AD, VPN, Cloud, SAP) and physical badge access aligned with HR notification", ["Wait 30 days in case they return", "Leave email active for 6 months", "Change only their desk chair"], "Delayed offboarding creates orphaned accounts and severe insider-threat risk."],
    ["Which NCA ECC Domain covers 'Cybersecurity in Project Management' requiring security sign-off before go-live?", "Domain 1 — Cybersecurity Governance", ["Domain 5 — ICS only", "Domain 3 — Resilience only", "Not covered in NCA ECC"], "Embedding security gates into projects is mandated under NCA ECC Governance (1-6)."],
    ["Under PDPL, which of the following is classified as 'Sensitive Personal Data' requiring stricter protection?", "Health records, biometric/genetic data, credit/financial data, and criminal records", ["Public company website URL", "Office weather forecast", "General building street name"], "Sensitive personal data carries elevated harm if leaked and cannot rely on 'legitimate interest' alone."],
    ["Why does NCA ECC require separating Development, Testing, and Production environments?", "To prevent unverified code from crashing production and stop developers from accessing real confidential customer data", ["To buy more servers", "To slow down all projects", "Because browsers require 3 servers"], "Environment separation protects data confidentiality and system integrity."],
    ["In CIS Controls v8.1, which Implementation Group (IG) represents essential cyber hygiene every organization must implement first?", "IG1 (Implementation Group 1)", ["IG3 only", "IG5", "IG0"], "CIS IG1 defines foundational cyber hygiene safeguards essential for all enterprises before scaling to IG2/IG3."],
    ["During a vendor exit (Offboarding) under NCA ECC & PDPL, what final artifact closes the security risk?", "Revocation confirmation of all API/VPN accounts PLUS a signed Certificate of Data Destruction/Sanitization", ["A thank-you email only", "Keeping the vendor VPN open for emergencies", "Deleting the contract PDF"], "Formal offboarding proof verifies no residual vendor access or retained data remains."],
    ["Why should a GRC analyst map every Audit Finding to a Corrective Action Plan (CAP) with ONE single owner and due date?", "Clear single accountability and deadlines prevent findings from becoming repeat audit failures next year", ["To share blame equally among 20 people", "To avoid tracking progress", "Because auditors dislike due dates"], "Every CAP needs a root cause fix, single accountable owner, target date, and verification evidence."]
  ];
  SAUDI.forEach(s => mkQ("GRC", s[0], s[1], s[2], s[3]));
})();
