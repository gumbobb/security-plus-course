/* The Reference pages: acronyms, ports with a drill, frameworks and laws, and things to know by heart.
   One line per entry:  short name | full name | in plain words | stop
   A plus sign marks acronyms that this class uses but that are not on CompTIA's own SY0-801 list. */
'use strict';

const ACRONYMS = `
AAA|Authentication, Authorization, and Accounting|Who are you, what may you do, and what did you do?|1.1
+ABAC|Attribute-based Access Control|Access depends on facts such as role, place, time, and device|4.5
+AES|Advanced Encryption Standard|The most widely used symmetric encryption|1.3
+AH|Authentication Header|The part of IPsec that proves a packet was not changed, without hiding it|3.2
AI|Artificial Intelligence|Software that learns from data and makes predictions or text|2.6
ALE|Annualized Loss Expectancy|What a risk costs in an average year|5.2
AML/CTF|Anti-money Laundering/Counter-terrorism Financing|Rules for noticing and reporting suspicious payments|5.4
+API|Application Programming Interface|A way for programs to talk to each other|3.1
APT|Advanced Persistent Threat|A skilled, well-funded attacker who stays hidden for a long time|2.2
ARO|Annualized Rate of Occurrence|How many times a year you expect something to happen|5.2
+ARP|Address Resolution Protocol|Finds the hardware address that belongs to an IP address|2.5
+ASLR|Address Space Layout Randomization|Moves programs around in memory so that exploits miss|2.5
AUP|Acceptable Use Policy|What people may and may not do with company systems|5.1
+BCP|Business Continuity Plan|How the work goes on while systems are down|3.4
BEC|Business Email Compromise|A fake or hacked business email that asks for money or data|5.6
+BIA|Business Impact Analysis|Finds the critical parts of the business and what it costs if they stop|5.2
BIMI|Brand Indicators for Message Identification|Shows a verified company logo next to an email|4.1
BIOS|Basic Input/Output System|The first software that runs when a computer starts|2.4
BYOD|Bring Your Own Device|Employees use personal devices for work|4.1
+CA|Certificate Authority|A trusted organization that signs certificates|1.3
CAB|Change Advisory Board|The group that reviews and approves changes|1.2
CAPTCHA|Completely Automated Public Turing test to tell Computers and Humans Apart|A small puzzle that keeps bots out|2.3
+CASB|Cloud Access Security Broker|Watches and controls how people use cloud apps|3.2
CI/CD|Continuous Integration and Continuous Deployment|Building, testing, and releasing software automatically|4.6
CIA|Confidentiality, Integrity, and Availability|The three goals of security|1.1
+CIS|Center for Internet Security|Publishes benchmarks with safe settings|4.1
+CMDB|Configuration Management Database|A record of systems, their settings, and how they connect|4.2
+COPE|Corporate-owned, Personally Enabled|A company phone that may also be used privately|4.1
CRL|Certificate Revocation List|A list of certificates that were canceled early|1.3
+CSIRT|Computer Security Incident Response Team|The people who handle incidents|4.7
CSPM|Cloud Security Posture Management|Looks for unsafe settings in the cloud|4.3
CSR|Certificate Signing Request|What you send to a CA to get a certificate|1.3
+CSRF|Cross-site Request Forgery|Tricks a signed-in browser into sending a request|2.5
CVE|Common Vulnerabilities and Exposures|A public ID number for one known vulnerability|2.1
CVSS|Common Vulnerability Scoring System|A severity score from 0 to 10|2.1
CWE|Common Weakness Enumeration|A list of the types of mistakes that cause vulnerabilities|2.1
+CYOD|Choose Your Own Device|Employees choose from a list of approved company devices|4.1
+DAC|Discretionary Access Control|The owner of a file decides who can use it|4.5
+DAST|Dynamic Application Security Testing|Tests a program while it is running|4.6
DDoS|Distributed Denial of Service|Many computers flood one target until it stops|2.5
+DEP|Data Execution Prevention|Stops programs from running code in memory meant for data|2.5
+DH|Diffie-Hellman|A way to agree on a shared key in public|1.3
DHCP|Dynamic Host Configuration Protocol|Gives out IP addresses automatically|2.5
DKIM|DomainKeys Identified Mail|A digital signature on every email|4.1
DLP|Data Loss Prevention|Stops sensitive data from leaving|4.1
DMARC|Domain-based Message Authentication, Reporting, and Conformance|Tells receivers what to do when SPF and DKIM fail|4.1
+DMZ|Demilitarized Zone|An older name for a screened subnet, which holds public servers|3.2
DNS|Domain Name System|Turns names into IP addresses|2.5
+DNSSEC|Domain Name System Security Extensions|Signs DNS answers so that fakes are noticed|2.5
DoS|Denial of Service|An attack that makes a service unavailable|2.5
+DRP|Disaster Recovery Plan|How systems and data are brought back|5.1
+EAP|Extensible Authentication Protocol|Carries sign-in messages on Wi-Fi and wired networks|4.1
+ECC|Elliptic Curve Cryptography|Strong public-key encryption with small keys|1.3
+ECDHE|Elliptic Curve Diffie-Hellman Ephemeral|A key exchange with a fresh key for every session|1.3
EDR|Endpoint Detection and Response|Watches laptops and servers for strange behavior and reacts|4.1
EOI|Expression of Interest|Asks which vendors would like to do the work|5.3
+ESP|Encapsulating Security Payload|The part of IPsec that encrypts|3.2
+FDE|Full-disk Encryption|Encrypts a whole drive|1.3
+FERPA|Family Educational Rights and Privacy Act|U.S. law about student records|5.4
GBIC|Gigabit Interface Converter|An older plug-in module for network cables|4.2
+GDPR|General Data Protection Regulation|The EU law about personal data|5.4
+GLBA|Gramm-Leach-Bliley Act|U.S. law about customers' financial information|5.4
gMSA|Group Managed Service Account|A Windows account for services whose password changes by itself|4.5
HIDS|Host-based Intrusion Detection System|Raises an alarm about activity on one computer|4.1
+HIPAA|Health Insurance Portability and Accountability Act|U.S. law about health information|5.4
HIPS|Host-based Intrusion Prevention System|Blocks attacks on one computer|4.1
+HMAC|Hash-based Message Authentication Code|A hash with a secret key: proves that a message is unchanged and who sent it|1.3
+HOTP|HMAC-based One-time Password|One-time codes based on a counter|4.5
HR|Human Resources|The department for employees|4.8
+HSM|Hardware Security Module|A protected device that keeps many keys for servers|1.3
+HTTPS|Hypertext Transfer Protocol Secure|Web traffic protected by TLS|1.3
+IaaS|Infrastructure as a Service|You rent servers, and you manage what runs on them|3.1
IaC|Infrastructure as Code|Servers and networks are built from a text file|3.1
+ICS|Industrial Control System|Computers that run machines in factories and utilities|2.3
+IdP|Identity Provider|The service that checks who you are for other services|4.5
IDS|Intrusion Detection System|Sees an attack and raises an alarm|3.2
+IKE|Internet Key Exchange|Sets up the keys for an IPsec VPN|3.2
+IoC|Indicator of Compromise|A clue that an attack has happened|2.5
+IoT|Internet of Things|Everyday devices that are online, such as cameras|2.3
IP|Internet Protocol|The addresses and rules that move data across networks|2.5
IPFIX|Internet Protocol Flow Information Export|The open standard for flow records such as NetFlow|4.4
IPS|Intrusion Prevention System|Sees an attack and blocks it|3.2
IPSec|Internet Protocol Security|Encrypts traffic between networks, often for a VPN|3.2
+ISAC|Information Sharing and Analysis Center|Companies in one industry share threat information|2.1
+JIT|Just-in-time (access)|Administrator rights that last only as long as they are needed|4.5
+KEV|Known Exploited Vulnerabilities|CISA's list of flaws that attackers really use|2.1
+KMS|Key Management System|Software that creates, stores, and changes keys|1.3
+KRI|Key Risk Indicator|A number that warns that a risk is growing|5.2
LAN|Local Area Network|The network in one building or office|3.1
+LAPS|Local Administrator Password Solution|Gives every Windows computer its own changing administrator password|4.5
LDAP|Lightweight Directory Access Protocol|Looks up users and groups in a directory|4.5
+LDAPS|LDAP over TLS|The same, but encrypted|4.5
LLM|Large Language Model|The kind of AI that writes and answers in text|2.6
LMS|Learning Management System|Assigns courses and tracks who finished|5.6
+MAC|Mandatory Access Control|The system decides by labels. Also: Media Access Control, a hardware address|4.5
MDM|Mobile Device Management|Controls and protects company phones|4.1
MFA|Multifactor Authentication|Two or more different kinds of proof|4.5
MOA|Memorandum of Agreement|Says what each partner will do|5.3
MOU|Memorandum of Understanding|Says that partners intend to work together|5.3
MSA|Master Services Agreement|The main legal terms for a long relationship|5.3
+MSP|Managed Service Provider|A company that runs IT for other companies|2.3
MTBF|Mean Time Between Failures|How long something works before it breaks, on average|3.4
MTTR|Mean Time to Repair|How long a repair takes, on average|3.4
+NAC|Network Access Control|Checks a device before it may join the network|4.1
NDA|Non-disclosure Agreement|A promise to keep information secret|5.3
NFC|Near-field Communication|Very short-range wireless, such as tap to pay|2.3
+NGFW|Next-generation Firewall|A firewall that also understands applications and users|4.1
NIC|Network Interface Card|The part that connects a computer to a network|3.4
NIDS|Network-based Intrusion Detection System|Watches the network and raises an alarm|4.1
NIPS|Network-based Intrusion Prevention System|Watches the network and blocks attacks|4.1
+NIST|National Institute of Standards and Technology|The U.S. agency that writes many security standards|5.5
+NTP|Network Time Protocol|Keeps clocks in agreement|4.8
NVD|National Vulnerability Database|The U.S. database with details about CVEs|2.1
OAuth|Open Authorization|Lets one app use another without your password|4.5
OCSP|Online Certificate Status Protocol|Asks whether one certificate is still valid|1.3
+OIDC|OpenID Connect|Adds sign-in to OAuth|4.5
+OPSEC|Operational Security|Keeping small public details from helping attackers|5.6
OS|Operating System|The software that runs a computer, such as Windows or Linux|2.4
+OSINT|Open-source Intelligence|Information that anyone can find|2.1
OT|Operational Technology|Computers that control machines and buildings|2.3
OTP|One-time Password|A code that works once|4.5
+PaaS|Platform as a Service|You bring the code, and the provider runs the rest|3.1
+PAM|Privileged Access Management|Protects and records administrator accounts|4.5
+PBQ|Performance-based Question|An exam question where you do something|Exam
+PCI DSS|Payment Card Industry Data Security Standard|The security rules for payment cards|5.4
PDF|Portable Document Format|A common document type, sometimes used to carry malware|2.3
+PEP|Policy Enforcement Point|The gate that lets a request through or blocks it (Zero Trust)|1.1
+PFS|Perfect Forward Secrecy|A stolen key cannot open old conversations|1.3
+PII|Personally Identifiable Information|Data that points to one person|3.3
PIR|Post-incident Reporting|What you write and learn after an incident|4.7
PKI|Public Key Infrastructure|The whole system of certificates and the CAs behind them|1.3
+PLC|Programmable Logic Controller|A small, tough computer that controls a machine|2.3
QR|Quick Response|A square code that opens a link when it is scanned|2.3
+RAID|Redundant Array of Independent Disks|Several disks that work as one|3.4
+RAT|Remote Access Trojan|Malware that gives an attacker remote control|2.5
+RBAC|Role-based Access Control|Access comes from your job role|4.5
RCS|Rich Communication Services|The newer kind of text message, with images and links|2.3
+RDP|Remote Desktop Protocol|Controls a Windows computer from far away|2.3
RF|Radio Frequency|Wireless signals|2.3
RFC|Request for Comments|A public document that defines an internet protocol|5.1
RFI|Request for Information|Asks what vendors can do|5.3
RFP|Request for Proposal|Asks how a vendor would solve your problem|5.3
RFQ|Request for Quote|Asks for a price|5.3
ROI|Return on Investment|What you gain compared with what you spend|5.3
RPO|Recovery Point Objective|The most data you can afford to lose, measured in time|3.4
RPS|Redundant Power Supply|A second power supply in the same machine|3.4
+RSA|Rivest-Shamir-Adleman|A well-known public-key algorithm|1.3
RTF|Rich Text Format|A document type that is sometimes used to carry malware|2.3
RTO|Recovery Time Objective|The longest you can afford to be down|3.4
SaaS|Software as a Service|You use an app over the internet, and the provider runs all of it|3.1
SAML|Security Assertion Markup Language|Carries sign-in information between companies for single sign-on|4.5
+SAN|Subject Alternative Name|Extra names on one certificate. Also: Storage Area Network|1.3
+SASE|Secure Access Service Edge|Network and security services delivered together from the cloud|3.2
+SAST|Static Application Security Testing|Reads the source code to find flaws, without running it|4.6
+SCADA|Supervisory Control and Data Acquisition|Controls large sites such as pipelines and power grids|2.3
SCAP|Security Content Automation Protocol|Lets tools check settings and share results in one format|4.4
+SD-WAN|Software-defined Wide Area Network|Connects branch offices over any internet line, controlled centrally|3.2
SELinux|Security-enhanced Linux|Adds mandatory access control to Linux|4.1
SFP|Small Form-factor Pluggable|A small plug-in module for network cables|4.2
+SFTP|SSH File Transfer Protocol|Secure file transfer|3.2
+SHA|Secure Hash Algorithm|The family of hash functions that includes SHA-256|1.3
SIEM|Security Information and Event Management|Collects logs, connects events, and raises alerts|4.4
+SLA|Service-level Agreement|The promised level of service|5.3
SLE|Single Loss Expectancy|What one incident costs|5.2
+SLO|Service-level Objective|One measurable target in an SLA|5.3
SMS|Short Message Service|Ordinary text messages|2.3
SNMP|Simple Network Management Protocol|Monitors network devices. Use version 3|4.4
SOAR|Security Orchestration, Automation, and Response|Runs response steps automatically|4.6
SOC|Security Operations Center|The team that watches for attacks|4.4
SOP|Standard Operating Procedure|The steps for a routine task|5.1
SOW|Statement of Work|Tasks, dates, and cost for one project|5.3
+SPAN|Switched Port Analyzer|Copies traffic from a switch to a monitoring tool|4.4
SPF|Sender Policy Framework|Lists the servers that may send email for a domain|4.1
SQL|Structured Query Language|The language of databases|2.5
SSE|Security Service Edge|The security half of SASE|3.2
+SSH|Secure Shell|A secure command line on another computer|4.1
SSO|Single Sign-on|Sign in once and use many services|4.5
+SSRF|Server-side Request Forgery|Tricks a server into sending requests for the attacker|2.5
+STIX|Structured Threat Information Expression|A common language for threat information|2.1
+TAXII|Trusted Automated Exchange of Intelligence Information|The way STIX information is sent|2.1
+TDE|Transparent Data Encryption|A database encrypts its own files|1.3
TLS|Transport Layer Security|Protects web and email traffic on the way|1.3
TOC|Time-of-check|The moment when a program checks something|2.4
+TOTP|Time-based One-time Password|The six-digit code that changes every 30 seconds|4.5
TOU|Time-of-use|The moment when a program uses what it checked|2.4
+TPM|Trusted Platform Module|A chip in one computer that protects its keys|1.3
UPS|Uninterruptible Power Supply|A battery that takes over at once|3.4
USB|Universal Serial Bus|The common plug for devices and drives|2.3
UTM|Unified Threat Management|One box with many security functions|4.1
+VLAN|Virtual Local Area Network|Splits one switch into separate networks|3.1
+VM|Virtual Machine|A computer made of software|2.4
VNC|Virtual Network Computing|Shows and controls another computer's screen|2.3
VPN|Virtual Private Network|An encrypted tunnel through the internet|3.2
WAF|Web Application Firewall|Protects a website from attacks such as SQL injection|4.1
WIPS|Wireless Intrusion Prevention System|Finds and blocks rogue access points|4.1
+WPA3|Wi-Fi Protected Access 3|The current security for Wi-Fi|1.3
XDR|Extended Detection and Response|EDR plus network, email, and cloud|4.1
+XSS|Cross-site Scripting|Runs an attacker's script in a visitor's browser|2.5
+ZTNA|Zero Trust Network Access|Opens one application, not the whole network|3.2
`.trim().split('\n').map(l => { const [a, full, plain, stop] = l.split('|'); return { a: a.replace(/^\+/, ''), full, plain, stop, extra: l[0] === '+' }; });

// insecure protocol, its port, the secure replacement, its port
const SWAPS = [
  ['Telnet', 'remote command line', 'TCP 23', 'SSH', 'TCP 22'],
  ['FTP', 'file transfer', 'TCP 20, 21', 'SFTP or FTPS', 'TCP 22 or TCP 989, 990'],
  ['HTTP', 'web', 'TCP 80', 'HTTPS', 'TCP 443'],
  ['SMTP', 'sending mail', 'TCP 25', 'SMTP with TLS', 'TCP 587 or TCP 465'],
  ['POP3', 'reading mail', 'TCP 110', 'POP3S', 'TCP 995'],
  ['IMAP', 'reading mail', 'TCP 143', 'IMAPS', 'TCP 993'],
  ['LDAP', 'directory of users', 'TCP/UDP 389', 'LDAPS', 'TCP 636'],
  ['SNMPv1, v2c', 'managing devices', 'UDP 161, 162', 'SNMPv3', 'UDP 161, 162'],
  ['Syslog', 'sending logs', 'UDP 514', 'Syslog over TLS', 'TCP 6514'],
  ['SIP', 'starting phone calls', 'TCP/UDP 5060', 'SIP over TLS', 'TCP 5061'],
  ['TFTP', 'simple file transfer', 'UDP 69', 'SFTP or SCP', 'TCP 22'],
  ['DNS', 'names to addresses', 'UDP/TCP 53', 'DNSSEC, DNS over TLS, DNS over HTTPS', '53, TCP 853, TCP 443']
];
const PORTS = [
  ['TCP/UDP 49', 'TACACS+', 'signing in to network devices'], ['UDP 67, 68', 'DHCP', 'giving out IP addresses'], ['TCP/UDP 88', 'Kerberos', 'sign-in for Windows domains'],
  ['UDP 123', 'NTP', 'setting clocks'], ['TCP 135, 137 to 139', 'RPC and NetBIOS', 'older Windows services'], ['TCP 445', 'SMB', 'Windows file sharing'],
  ['UDP 500, 4500', 'IKE and IPsec', 'setting up a VPN'], ['TCP 1433', 'Microsoft SQL Server', 'database'], ['UDP 1701', 'L2TP', 'VPN tunnel'],
  ['UDP 1812, 1813', 'RADIUS', 'sign-in for Wi-Fi and VPNs'], ['TCP 3306', 'MySQL', 'database'], ['TCP 3389', 'RDP', 'Windows remote desktop. Never open it to the internet'],
  ['TCP 5900', 'VNC', 'remote screen'], ['TCP 8080, 8443', 'Alternate HTTP and HTTPS', 'often admin pages']
];
// service, port, what it does, and whether it is one of the insecure ones
const DRILL = [
  ['SSH', '22', 'a secure remote command line'], ['Telnet', '23', 'an unencrypted remote command line'], ['FTP', '21', 'unencrypted file transfer'], ['SMTP', '25', 'mail between servers'], ['DNS', '53', 'turning names into addresses'],
  ['DHCP', '67', 'giving out IP addresses'], ['TFTP', '69', 'simple file transfer'], ['HTTP', '80', 'unencrypted web pages'], ['Kerberos', '88', 'sign-in for Windows domains'], ['POP3', '110', 'unencrypted mail download'],
  ['NTP', '123', 'setting clocks'], ['IMAP', '143', 'unencrypted mail reading'], ['SNMP', '161', 'managing network devices'], ['LDAP', '389', 'looking up users in a directory'], ['HTTPS', '443', 'encrypted web pages'],
  ['SMB', '445', 'Windows file sharing'], ['Syslog', '514', 'sending logs'], ['SMTP with STARTTLS', '587', 'sending mail from a mail program'], ['LDAPS', '636', 'an encrypted directory'], ['IMAPS', '993', 'encrypted mail reading'],
  ['POP3S', '995', 'encrypted mail download'], ['Microsoft SQL Server', '1433', 'a database'], ['RADIUS', '1812', 'sign-in for Wi-Fi and VPNs'], ['MySQL', '3306', 'a database'], ['RDP', '3389', 'Windows remote desktop'], ['VNC', '5900', 'a remote screen']
];

const FRAMEWORKS = [
  ['Frameworks and standards', [
    ['NIST Cybersecurity Framework (CSF) 2.0', 'A voluntary plan for managing security risk, in six functions: Govern, Identify, Protect, Detect, Respond, Recover.', '5.5'],
    ['NIST SP 800-53', 'A large catalog of security and privacy controls. Required for U.S. federal systems.', '5.5'],
    ['NIST Risk Management Framework (SP 800-37)', 'Steps for choosing controls, checking them, approving a system, and monitoring it.', '5.2'],
    ['NIST SP 800-61', 'Advice for handling incidents.', '4.7'], ['NIST SP 800-63', 'Digital identity: passwords, MFA, and proving who someone is.', '4.5'],
    ['NIST SP 800-88', 'How to wipe storage: Clear, Purge, Destroy.', '4.2'], ['NIST SP 800-207', 'Zero Trust architecture.', '1.1'], ['NIST AI Risk Management Framework', 'Voluntary advice for the risks of AI.', '2.6'],
    ['ISO/IEC 27001 and 27002', '27001 describes a security management system that can be certified. 27002 explains the controls.', '5.5'], ['ISO/IEC 27701', 'Adds privacy to ISO 27001.', '5.4'], ['ISO 31000', 'International advice for managing any kind of risk.', '5.2'],
    ['CIS Controls and CIS Benchmarks', 'The Controls are a list of defenses in order of priority. The Benchmarks are safe settings for each product.', '4.1'],
    ['SOC 2', 'An independent report about a service company. Type I: one day. Type II: a period of months.', '5.3'], ['PCI DSS', 'Security rules for everyone who handles payment cards.', '5.4'], ['DoD STIGs', 'Detailed secure settings for U.S. defense systems.', '5.1']
  ]],
  ['Describing attacks and weaknesses', [
    ['MITRE ATT&CK', 'A library of real attacker tactics and techniques.', '5.5'], ['Cyber Kill Chain', 'Seven stages of an attack, from reconnaissance to actions on objectives.', '5.5'], ['Diamond Model', 'Adversary, capability, infrastructure, victim.', '5.5'],
    ['OWASP Top 10', 'The most serious risks for web applications.', '2.5'], ['OWASP Top 10 for LLM Applications', 'The most serious risks for apps built on large language models, such as prompt injection.', '2.6'],
    ['CVE, CWE, CVSS, NVD', 'CVE names one flaw, CWE names the type of mistake, CVSS scores the severity, and the NVD holds the details.', '2.1'], ['STIX and TAXII', 'STIX is the language for threat information. TAXII is how it travels.', '2.1']
  ]],
  ['Laws and regulations', [
    ['GDPR (EU)', 'Personal data of people in the EU. Report a breach to the authority within 72 hours. Large fines.', '5.4'], ['HIPAA (U.S.)', 'Health information held by health care providers, health plans, and their partners.', '5.4'],
    ['FERPA (U.S.)', 'Student education records at schools that receive federal money.', '5.4'], ['COPPA (U.S.)', 'Information collected online from children under 13.', '5.4'], ['CIPA (U.S.)', 'Schools and libraries that get certain federal discounts must filter harmful content for minors.', '5.4'],
    ['GLBA (U.S.)', 'Customers\' financial information at financial institutions.', '5.4'], ['SOX (U.S.)', 'Honest financial reports from public companies.', '5.4'], ['SEC disclosure rules (U.S.)', 'Public companies report a serious incident within four business days of deciding that it is material.', '4.7'],
    ['FISMA (U.S.)', 'Federal agencies must run a security program based on NIST standards.', '5.4'], ['State laws (U.S.)', 'Every state has a breach notification law. Some, such as California\'s CCPA, also give privacy rights.', '5.4']
  ]]
];

// title, stop, entries. A plain list is shown as numbered steps, and pairs are shown as a table.
const HEART = [
  ['Risk formulas', '5.2', [['SLE', 'asset value × exposure factor'], ['ARO', 'incidents a year (once in 10 years = 0.1)'], ['ALE', 'SLE × ARO']]],
  ['CVSS severity', '2.1', [['Low', '0.1 to 3.9'], ['Medium', '4.0 to 6.9'], ['High', '7.0 to 8.9'], ['Critical', '9.0 to 10.0']]],
  ['RAID', '3.4', [['RAID 0', 'at least 2 disks, survives no failure'], ['RAID 1', 'at least 2 disks, survives 1'], ['RAID 5', 'at least 3 disks, survives 1'], ['RAID 6', 'at least 4 disks, survives 2'], ['RAID 10', 'at least 4 disks, survives 1 in each pair']]],
  ['Backups', '3.4', [['3-2-1', '3 copies, 2 types of storage, 1 off-site'], ['Incremental', 'restore the full and every one since'], ['Differential', 'restore the full and the last one']]],
  ['Breach deadlines', '4.7', [['GDPR', '72 hours to the authority'], ['SEC', '4 business days after deciding it is material'], ['HIPAA', '60 days at most to the people affected']]],
  ['Port ranges', '3.2', [['Well known', '0 to 1023'], ['Registered', '1024 to 49151'], ['Dynamic', '49152 to 65535']]],
  ['Incident response', '4.7', ['Preparation', 'Identification', 'Investigation', 'Containment', 'Negotiation', 'Eradication and recovery', 'Notification', 'Post-incident']],
  ['Order of volatility', '4.7', ['CPU registers and cache', 'Memory', 'Temporary files', 'The rest of the drive', 'Remote logs and backups']],
  ['Cyber Kill Chain', '5.5', ['Reconnaissance', 'Weaponization', 'Delivery', 'Exploitation', 'Installation', 'Command and control', 'Actions on objectives']],
  ['Choosing a vendor', '5.3', ['EOI: who is interested?', 'RFI: what can you do?', 'RFP: how would you solve it?', 'RFQ: what does it cost?']],
  ['Life of an asset', '4.2', ['Planning', 'Acquisition', 'Assignment', 'Monitoring', 'Disposal']]
];

const REF_TABS = [['', 'Acronyms'], ['ports', 'Ports'], ['frameworks', 'Frameworks and laws'], ['lists', 'Know by heart']];
const stopLink = id => LESSONS[id] ? h('a', { href: `#lesson-${slug(id)}`, 'aria-label': `Stop ${id}, ${LESSONS[id].title}` }, id) : id;
const refTable = (cls, heads, rows) => h('div', { class: 'scroll' }, h('table', { class: 'ref ' + cls }, h('thead', {}, h('tr', {}, heads.map(t => h('th', { scope: 'col' }, t)))), h('tbody', {}, rows.map(r => h('tr', {}, r.map((c, i) => h(i ? 'td' : 'th', i ? { 'data-h': heads[i] } : { scope: 'row' }, c)))))));

function referencePage(root, tab) {
  const now = REF_TABS.find(t => t[0] === tab) || REF_TABS[0], body = h('div', {});
  ({ '': acronymRef, ports: portRef, frameworks: frameworkRef, lists: heartRef })[now[0]](body);
  fill(root, h('div', { class: 'band' }, h('div', { class: 'wrap' }, h('h1', { class: 'pt' }, 'Reference'),
    h('nav', { class: 'refnav', 'aria-label': 'Reference pages' }, REF_TABS.map(([id, t]) => h('a', { class: 'chip', href: '#reference' + (id && '-' + id), 'aria-current': id === now[0] ? 'page' : null }, t))), body)));
  return now[0] ? now[1] : 'Reference';
}

function acronymRef(body) {
  const list = h('div', {}), count = h('p', { class: 'muted', role: 'status', style: 'margin:14px 0' });
  const find = h('input', { type: 'search', class: 'wide', placeholder: 'Try MFA, or a word such as email', 'aria-label': 'Search the acronyms', oninput: draw }), only = h('input', { type: 'checkbox', onchange: draw });
  function draw() {
    const q = find.value.trim().toLowerCase(), hit = ACRONYMS.filter(x => (!only.checked || !x.extra) && (!q || `${x.a} ${x.full} ${x.plain}`.toLowerCase().includes(q)));
    if (q) hit.sort((a, b) => (b.a.toLowerCase().startsWith(q) - a.a.toLowerCase().startsWith(q)));
    count.textContent = q || only.checked ? `${hit.length} of ${ACRONYMS.length}` : `${ACRONYMS.length} acronyms`;
    fill(list, hit.length ? refTable('acr', ['Acronym', 'Stands for', 'In plain words', 'Stop'], hit.map(x => [x.a, x.full, x.plain, stopLink(x.stop)])) : h('p', {}, 'Nothing matches. Try fewer letters.'));
  }
  fill(body, h('div', { class: 'search' }, find), h('label', { class: 'tick' }, only, 'Show only the acronyms on CompTIA\'s own list'), count, list);
  draw();
}

function portRef(body) {
  const drill = h('div', {});
  const begin = () => fill(drill, quizView(portQuestions(), (right, total) => [
    h('p', { style: 'font-size:21px;font-weight:650' }, right === total ? 'Every port right.' : `${right} of ${total} right. The table below has all of them.`),
    h('button', { class: 'btn', type: 'button', style: 'margin-top:12px', onclick: begin }, 'Ten new questions')], 'Port'));
  fill(drill, h('p', { style: 'max-width:62ch' }, 'Ten quick questions, with new ones every time. Do one round a day, and you will know the ports in a week or two.'), h('button', { class: 'btn', type: 'button', style: 'margin-top:14px', onclick: begin }, 'Start the port drill'));
  fill(body, h('section', { class: 'refsec' }, h('h2', {}, 'Port drill'), drill),
    h('section', { class: 'refsec' }, h('h2', {}, 'Old and secure pairs'), h('p', { style: 'max-width:62ch;margin-bottom:12px' }, 'The exam likes to ask for the secure replacement.'), refTable('swap', ['Avoid', 'Port', 'Use this', 'Port'], SWAPS.map(([a, what, p, b, bp]) => [h('span', {}, a, h('small', {}, what)), p, h('b', {}, b), bp]))),
    h('section', { class: 'refsec' }, h('h2', {}, 'Other ports to know'), refTable('ports', ['Service', 'Port', 'Used for'], PORTS.map(([p, s, w]) => [s, p, w])), h('p', { class: 'muted', style: 'margin-top:12px' }, 'IPsec also uses two protocol numbers, which are not ports: 50 for ESP and 51 for AH.')),
    h('section', { class: 'refsec' }, h('h2', {}, 'TCP or UDP?'), h('p', { style: 'max-width:62ch' }, 'TCP makes a connection and checks that everything arrived, so it is used for web pages, email, and files. UDP just sends, which is faster, so it is used for DNS questions, phone calls, and live video.')));
}
function portQuestions() {
  return shuffle(DRILL).slice(0, 10).map(([s, p, w], i) => {
    const others = shuffle(DRILL.filter(d => d[1] !== p)).slice(0, 3), why = `${s} uses port ${p}. It is for ${w}.`;
    return i % 2 ? { q: `A scan shows that port ${p} is open. Which service normally uses it?`, a: [s, ...others.map(o => o[0])], why } : { q: `Which port does ${s} normally use?`, a: [p, ...others.map(o => o[1])], why };
  });
}

function frameworkRef(body) {
  fill(body, FRAMEWORKS.map(([t, rows]) => h('section', { class: 'refsec' }, h('h2', {}, t), refTable('fw', ['Name', 'What it is for', 'Stop'], rows.map(([n, d, s]) => [n, d, stopLink(s)])))));
}

function heartRef(body) {
  fill(body, h('p', { style: 'max-width:62ch;margin-bottom:22px' }, 'Short lists and numbers that are worth learning by heart. Cover one with your hand, and say it out loud.'),
    h('div', { class: 'heart' }, HEART.map(([t, stop, list]) => h('section', {}, h('h2', {}, t, ' ', h('small', {}, stopLink(stop))),
      Array.isArray(list[0]) ? h('dl', {}, list.map(([a, b]) => [h('dt', {}, a), h('dd', {}, b)])) : h('ol', { class: 'plain' }, list.map(x => h('li', {}, x)))))));
}
