lesson({
  id: '5.5',
  title: 'Audits and assessments',
  short: 'Audits',
  objective: 'Explain concepts associated with audit and assessment activities.',
  mins: 14,
  big: 'Every company believes that its security works. Audits and tests are how it finds out. This stop covers who does the checking, how they check, and the shared words that defenders use to describe an attack.',
  goals: [
    'Choose the right kind of audit or assessment',
    'Explain how auditors turn a claim into evidence',
    'Compare known, partially known, and unknown environment tests',
    'Use the Cyber Kill Chain, MITRE ATT&CK, and the Diamond Model'
  ],
  read: `
## Before the audit starts

: Audit charter | The document that gives the audit team its purpose, its authority, and its independence. Leaders or the board approve it. It also gives auditors the right to see records and talk to people.
: Scope | What will be checked, and what will not.
: Frequency | How often: every year, every quarter, after a big change, or all the time with automated tools.

## Who does the checking?

| Type | Who | Good for |
|---|---|---|
| Self-assessment | The team checks its own work | Fast and cheap, but not very objective |
| Internal compliance check | The organization's own auditors | Finding problems before an outsider does |
| Audit committee | Members of the board of directors | Watching over the auditors, independent of management |
| External assessment | Outside experts | Advice about weaknesses and improvements |
| Examination or regulatory audit | A regulator or examiner | Checking that a law is followed, with penalties |
| Independent third-party audit | An outside auditor with no ties to the company | A formal opinion or certificate, such as SOC 2 or ISO 27001 |

Two more words to know:

- A **gap analysis** compares where you are with where you want to be, and lists what is missing. It is often the first step toward a certificate.
- **Benchmarking** compares you with others: your industry, your competitors, or a published best practice.

## How auditors work

Managers make claims. Auditors test them.

[[fig:evidence]]

: Assertion | A claim by management that a control exists and works.
: Sampling | Testing a small, fair part of the whole, and drawing a conclusion about all of it.
: Questionnaires and surveys | The same questions for many people.
: Interviews | Conversations that show how the work is really done, which is often different from what is written.

## Penetration testing

A **penetration test** is an attack with permission. The testers really break in, prove how far they got, and then help you to close the holes. Rules of engagement (stop 5.3) come first.

[[fig:known]]

: Known environment | The testers get everything: diagrams, code, and accounts. The most thorough test for the time you pay for.
: Partially known environment | They get a little, such as one normal user account.
: Unknown environment | They get only the name of the company. The most realistic test, but it can miss things.

Testers begin by looking around. **Passive reconnaissance** never touches the target: job ads, public DNS records, social media. **Active reconnaissance** does: port scans, vulnerability scans, a call to the help desk. It is faster, and it can be noticed.

: Red team | Attacks. *Offensive.*
: Blue team | Defends and responds. *Defensive.*
: Purple team | Red and blue work side by side and share what they learn. *Integrated.*
: Physical test | Testers try to get into the building with a copied badge, a costume, or a friendly smile.

:::mix Easy to mix up
A **vulnerability scan** finds windows that are open. A **penetration test** climbs through one to see what is inside. An **audit** asks whether there is a rule about closing windows, and whether people follow it.
:::

## Shared words for an attack

### The Cyber Kill Chain: an attack in seven stages

[[fig:killchain]]

### MITRE ATT&CK: a library of real attacker behavior

ATT&CK is free, and it is based on real attacks. A **tactic** is the attacker's goal, and a **technique** is a way to reach it. The Enterprise matrix has 15 tactics (version 20, 2026). Books that were written before 2026 say 14.

[[fig:attack]]

### The Diamond Model: four corners of every attack

[[fig:diamond]]

:::tip Exam tip
Match the question to the model. **Stages in order** means the Kill Chain. **Tactics and techniques** means ATT&CK. **Adversary, capability, infrastructure, victim** means the Diamond Model.
:::

## Frameworks to measure against

: Industry | Made for one kind of business: PCI DSS for payment cards, HITRUST for health care, NERC CIP for the power grid.
: International | Used around the world: ISO/IEC 27001, ISO/IEC 27002, and ISO 31000 for risk.
: Regional | Tied to a place: the NIST Cybersecurity Framework and NIST SP 800-53 in the U.S., and the GDPR and NIS2 in the EU.

## Does it work, and do people use it?

: Functional testing | Does the control do its job? Does the account lock after five wrong passwords? Can the backup be restored?
: Behavioral testing | What do people and systems really do? Does anyone stop a stranger who follows them through the door? What does the program do with strange input?

:::why Why this matters
A control that nobody has tested is only a hope. Audits find the difference between the rule and reality. Penetration tests show how several small gaps become one big breach.
:::
`,
  figs: [
    {
      id: 'evidence', title: 'From a claim to a finding',
      svg: (() => {
        const n = [['Claim', '"We disable every account within 24 hours."'], ['Sample', '25 of 2,000 former employees'], ['Evidence', 'Compare the last day of work with the account log'], ['Finding', '22 on time, 3 late']];
        let o = '';
        n.forEach(([t, d], i) => { const x = 4 + i * 171; o += B(x, 4, 157, 44, t, i === 3 ? 'bad' : 'line', { z: 17.5 }) + B(x, 54, 157, 176, '', 'card') + T(x + 78.5, i === 0 ? 142 : 88, d, { z: 15.5, w: 600, width: 136, v: 'mid' }); if (i < 3) o += A([[x + 158, 26], [x + 170, 26]], { c: 'ink', h: 8 }); });
        const pick = new Set([3, 11, 17, 24, 36, 40, 52]);
        for (let i = 0; i < 60; i++) o += `<circle cx="${195 + (i % 10) * 13}" cy="${132 + Math.floor(i / 10) * 16}" r="${pick.has(i) ? 6 : 4}" style="fill:${pick.has(i) ? 'var(--line)' : 'var(--rule)'}"/>`;
        o += PIC('person', 390, 172, 'line', 1.1) + A([[412, 172], [434, 172]], { c: 'ink', both: true, h: 8 }) + PIC('doc', 456, 172, 'line', 1.1);
        for (let i = 0; i < 25; i++) o += `<rect x="${543 + (i % 5) * 22}" y="${126 + Math.floor(i / 5) * 19}" width="17" height="14" rx="4" style="fill:${i > 21 ? 'var(--bad)' : 'var(--good)'}"/>`;
        return SVG(678, 234, 'Management claims that accounts are disabled within 24 hours. The auditor samples 25 of 2,000, compares two records, and finds 22 on time and 3 late.', o);
      })(),
      how: [
        'The claim comes from management. The auditor calls it an **assertion**.',
        'Checking all 2,000 people would take weeks, so the auditor picks a fair sample.',
        'Two independent records are compared: the HR date and the account log.',
        'Three of 25 were late. That is a finding, and it probably means that many more of the 2,000 were late too.'
      ],
      check: ['The manager offers to choose the 25 accounts "to save time." Why should the auditor refuse?', 'A sample must be fair. If the manager picks the accounts, the auditor sees only the good ones, and the conclusion about all 2,000 would be wrong.']
    },
    {
      id: 'known', title: 'How much do the testers know?',
      svg: (() => {
        const r = [['Known', 'white box', 9, 'Most thorough'], ['Partially known', 'gray box', 3, 'Like an insider'], ['Unknown', 'black box', 0, 'Most realistic']], pics = ['server', 'db', 'computer', 'lock', 'person', 'mail', 'cloud', 'key', 'computer'], show = [4, 5, 2];
        let o = '';
        r.forEach(([t, old, n, tag], c) => {
          const x = 4 + c * 230; o += B(x, 4, 216, 312, '', 'card') + T(x + 108, 28, t, { z: 18.5, w: 750 }) + T(x + 108, 52, `once called "${old}"`, { z: 14.5, c: 'ink2' });
          pics.forEach((p, i) => { const seen = n === 9 || (n === 3 && show.includes(i)), rx = x + 14 + (i % 3) * 64, ry = 72 + Math.floor(i / 3) * 64; o += `<rect x="${rx}" y="${ry}" width="60" height="60" rx="8" style="fill:${seen ? 'var(--tint)' : '#0a1838'};stroke:${seen ? 'var(--line)' : '#0a1838'};stroke-width:2"/>` + (seen ? PIC(p, rx + 30, ry + 30, 'line', .8) : T(rx + 30, ry + 30, '?', { z: 22, w: 700, c: '#8fa3d4', v: 'mid' })); });
          o += T(x + 108, 290, tag, { z: 16.5, w: 650 });
        });
        return SVG(684, 320, 'In a known environment test, everything is visible. In a partially known test, a few things are visible. In an unknown environment test, nothing is visible.', o);
      })(),
      how: [
        'Each square is one part of the company. A dark square is something that the testers do not know about yet.',
        'On the left, they can start testing at once, everywhere.',
        'On the right, they first have to find each room, just as a real attacker would. That takes time, and they may miss some.'
      ],
      check: ['You have money for one week of testing, and you want as many weaknesses found as possible. Which test do you choose?', 'A known environment test. The testers spend the week testing instead of searching.']
    },
    {
      id: 'killchain', title: 'The Cyber Kill Chain, and how to break it',
      cap: 'Break any link, and the attack fails. The earlier, the better.',
      svg: (() => {
        const k = [['Reconnaissance', 'Reads the staff page', 'Share less in public'], ['Weaponization', 'Hides malware in an invoice', 'Hard to see from outside'], ['Delivery', 'Emails the invoice', 'Email filter'], ['Exploitation', 'Uses a flaw in the PDF reader', 'Patching'], ['Installation', 'Malware settles on the laptop', 'EDR, application allow list'], ['Command and control', 'The malware calls home', 'DNS and firewall filtering'], ['Actions on objectives', 'Customer data is copied', 'Segmentation, DLP']];
        let o = T(130, 14, 'Stage', { z: 15, w: 700, c: 'ink2' }) + T(352, 14, 'The attacker', { z: 15, w: 700, c: 'ink2' }) + T(572, 14, 'What can stop it', { z: 15, w: 700, c: 'ink2' });
        k.forEach(([s, a, d], i) => { const y = 32 + i * 50; if (i < 6) o += LN(20, y + 22, 20, y + 72, { c: 'stroke', w: 5 }); o += B(48, y, 176, 42, s, 'line', { z: 15.5, pad: 6 }) + B(230, y, 244, 42, '', 'card') + T(352, y + 21, a, { z: 15, width: 226, v: 'mid' }) + B(480, y, 198, 42, '', i === 1 ? 'ghost' : 'good') + T(579, y + 21, d, { z: 15, w: 600, width: 184, v: 'mid' }); });
        k.forEach((x, i) => { o += NUM(20, 53 + i * 50, i + 1); });
        return SVG(682, 380, 'Seven stages: reconnaissance, weaponization, delivery, exploitation, installation, command and control, and actions on objectives. Each has a defense, such as an email filter for delivery and patching for exploitation.', o);
      })(),
      how: [
        'Read down the left side. One attack moves through all seven stages.',
        'Read across to see a defense for each stage. Stage 2 happens on the attacker\'s own computer, so you can rarely stop it.',
        'You do not have to win at every stage. You have to win once. An email that never arrives cannot be opened.'
      ],
      check: ['An employee opened the attachment, but nothing happened, because the PDF reader was up to date. At which stage did the attack stop?', 'At stage 4, exploitation. The delivery worked, but patching removed the flaw that the malware needed.']
    },
    {
      id: 'attack', title: 'A small piece of the ATT&CK matrix',
      cap: 'The filled boxes are the break-in that you investigated in stop 4.8.',
      svg: (() => {
        const c = [['Initial Access', [['Valid Accounts', 1], ['Phishing', 0], ['Exploit Public-Facing Application', 0]]], ['Persistence', [['Create Account', 1], ['Scheduled Task/Job', 0]]], ['Credential Access', [['Brute Force', 1], ['OS Credential Dumping', 0]]], ['Collection', [['Archive Collected Data', 1], ['Data from Local System', 0]]], ['Exfiltration', [['Exfiltration Over Alternative Protocol', 1], ['Exfiltration Over Web Service', 0]]]];
        let o = '';
        c.forEach(([t, list], i) => { const x = 4 + i * 136; o += B(x, 4, 128, 56, t, 'navy', { z: 16, pad: 6 }); for (let j = 0; j < 3; j++) { const q = list[j]; o += q ? B(x, 70 + j * 72, 128, 64, q[0], q[1] ? 'line' : 'card', { z: 14.5, w: q[1] ? 700 : 550, pad: 7 }) : B(x, 70 + j * 72, 128, 64, '...', 'ghost', { z: 16 }); } });
        return SVG(680, 284, 'Five of the ATT&CK tactics with example techniques. Highlighted: valid accounts, create account, brute force, archive collected data, and exfiltration over alternative protocol.', o);
      })(),
      how: [
        'Each dark box at the top is a **tactic**: what the attacker wants to do. This picture shows 5 of the 15.',
        'Below it are **techniques**: ways to do it. The real matrix has many more.',
        'The filled boxes tell the story of 4.8: guess passwords, use the account, create a new one, pack the files, and send them out.',
        'Defenders color the boxes that they can detect. The empty ones show where they are blind.'
      ],
      check: ['Your team can detect everything in the picture except Create Account. What should you build next?', 'A rule that alerts when a new account is created outside of the normal process. In 4.8, that rule would have caught the attacker at 2:33 AM.']
    },
    {
      id: 'diamond', title: 'The Diamond Model',
      cap: 'Know one corner, and you can look for the others.',
      svg: SVG(682, 344, 'Adversary at the top, infrastructure on the right, victim at the bottom, and capability on the left, all connected. A dashed arrow leads from the infrastructure to other victims.',
        LN(341, 40, 580, 160, { c: 'stroke', w: 4 }), LN(580, 160, 341, 286, { c: 'stroke', w: 4 }), LN(341, 286, 102, 160, { c: 'stroke', w: 4 }), LN(102, 160, 341, 40, { c: 'stroke', w: 4 }), LN(200, 160, 482, 160, { c: 'rule', w: 3 }), LN(341, 74, 341, 250, { c: 'rule', w: 3 }),
        B(236, 4, 210, 72, 'Adversary\nWho did it?', 'line', { z: 18, s: 15 }), B(4, 124, 200, 72, 'Capability\nWith which tool?', 'line', { z: 18, s: 15 }), B(478, 124, 200, 72, 'Infrastructure\nFrom which server?', 'line', { z: 18, s: 15 }), B(236, 250, 210, 72, 'Victim\nWho was hit?', 'line', { z: 18, s: 15 }),
        T(341, 150, 'a password stealer', { z: 15, w: 600 }) + T(341, 174, 'sent from 198.51.100.77', { z: 15, w: 600 }),
        A([[578, 200], [578, 252]], { c: 'ink', dash: true }) + B(478, 256, 200, 62, 'Other victims\nof the same server', 'ghost', { z: 16 })),
      how: [
        'Every attack has these four corners, and each one is connected to the others.',
        'In this example, you know the tool (left) and the server (right).',
        'Follow the dashed arrow. You search for other computers that talked to the same server, and you find victims who do not know it yet. This step is called **pivoting**.'
      ],
      check: ['You have found the malware, but you do not know who sent it. How can the malware help?', 'It is the capability corner. If the same rare tool was seen in earlier attacks, it can lead you to the group that uses it.']
    }
  ],
  videos: ['uo2Yw720mv4', 'wEMzVfwBiWY', 'II91fiUax2g', 'Yxv1suJYMI8'],
  watchFor: [
    'The difference between a self-assessment and an independent third-party audit',
    'What red teams and blue teams do',
    'The seven stages of the Cyber Kill Chain, in order',
    'How defenders use ATT&CK to find the gaps in their detection'
  ],
  activity: {
    title: 'Think like an auditor and an attacker',
    intro: 'You will follow one attack through the kill chain, break it, and then choose the right way to check a company\'s security.',
    parts: [
      {
        kind: 'order', title: 'Follow the attack',
        intro: 'Put the seven stages in order. The small text shows what the attacker does at each one.',
        items: [
          ['Reconnaissance', 'Finds the name of the finance manager on the website'],
          ['Weaponization', 'Builds a spreadsheet with a harmful macro'],
          ['Delivery', 'Sends it by email as "Budget_final.xlsm"'],
          ['Exploitation', 'The manager opens it, and the macro runs'],
          ['Installation', 'A remote access tool is added to the startup programs'],
          ['Command and control', 'The tool connects to the attacker\'s server and waits for orders'],
          ['Actions on objectives', 'The attacker copies the payroll files']
        ],
        why: 'You can remember it as a burglary: watch the house, get the tools ready, go to the door, force the lock, hide inside, call the partner, and take the jewelry.'
      },
      {
        kind: 'match', title: 'Break the chain',
        intro: 'Now stop the same attack. Match each stage with the control that breaks it.',
        pairs: [
          ['Reconnaissance', 'Remove names and phone numbers from the website'],
          ['Delivery', 'An email filter blocks files with macros'],
          ['Exploitation', 'Macros from the internet are turned off'],
          ['Installation', 'EDR notices a new startup program'],
          ['Command and control', 'A DNS filter blocks the unknown address'],
          ['Actions on objectives', 'DLP stops the payroll files from leaving']
        ]
      },
      {
        kind: 'sort', title: 'Complete the diamond',
        intro: 'These clues come from one investigation. Put each clue on its corner of the Diamond Model.',
        ask: [{ label: 'Corner', opts: ['Adversary', 'Capability', 'Infrastructure', 'Victim'] }],
        cards: [
          ['A group that analysts call "Blue Heron"', 'Adversary', 'Who is behind the attack.'],
          ['A person who sells stolen access on a forum', 'Adversary', 'Another person on the attacker\'s side.'],
          ['A program that steals saved passwords', 'Capability', 'The tools and skills that the attacker uses.'],
          ['An exploit for an old VPN device', 'Capability', 'An exploit is a tool.'],
          ['The domain payroll-login.example', 'Infrastructure', 'What the attacker uses to reach the victim.'],
          ['The server at 198.51.100.77', 'Infrastructure', 'It receives the stolen data.'],
          ['A regional hospital', 'Victim', 'The target of the attack.'],
          ['The finance manager whose laptop was infected', 'Victim', 'A victim can be a person, a system, or an organization.']
        ]
      },
      {
        kind: 'sort', title: 'Which kind of check?',
        ask: [{ label: 'They need a', opts: ['Gap analysis', 'Self-assessment', 'Independent third-party audit', 'Regulatory audit', 'Benchmarking', 'Penetration test'] }],
        cards: [
          ['A company wants to earn ISO 27001 next year and needs to know what is missing.', 'Gap analysis', 'It compares today with the goal.'],
          ['The help desk team fills in a checklist about its own work each month.', 'Self-assessment', 'The team checks itself. It is quick, but less objective.'],
          ['Customers demand a formal opinion from someone who has no ties to the company.', 'Independent third-party audit', 'Independence is what makes the opinion worth something.'],
          ['A government agency arrives to check whether a hospital follows the health privacy law.', 'Regulatory audit', 'It is about the law, and there can be penalties.'],
          ['A bank asks how its patching speed compares with that of other banks.', 'Benchmarking', 'It compares you with others.'],
          ['The board asks, "Could a real attacker reach our customer data?"', 'Penetration test', 'Only an attempt can prove it.']
        ]
      },
      {
        kind: 'sort', title: 'Passive or active?',
        intro: 'Does the tester touch the target\'s systems or people?',
        ask: [{ label: 'This is', opts: ['Passive reconnaissance', 'Active reconnaissance'] }],
        cards: [
          ['Reading the company\'s job ads to learn which firewall it uses', 'Passive reconnaissance', 'Job ads are public. The company sees nothing.'],
          ['Scanning the company\'s addresses for open ports', 'Active reconnaissance', 'The packets reach the target and can be logged.'],
          ['Looking up public DNS records', 'Passive reconnaissance', 'This information is published for everyone.'],
          ['Calling the help desk and asking which VPN it uses', 'Active reconnaissance', 'The call reaches a person at the target, who may become suspicious.'],
          ['Studying employees\' public posts', 'Passive reconnaissance', 'This is open-source intelligence (OSINT).'],
          ['Running a vulnerability scan against the website', 'Active reconnaissance', 'It sends a lot of traffic to the target.']
        ]
      }
    ]
  },
  terms: [
    ['Audit charter', 'The document that gives auditors their authority, scope, and independence.'],
    ['Gap analysis', 'Compares the current state with the desired state and lists what is missing.'],
    ['Benchmarking', 'Comparing yourself with others or with best practice.'],
    ['Assertion', 'A claim by management that a control works. The auditor tests it.'],
    ['Sampling', 'Testing a fair part and drawing a conclusion about the whole.'],
    ['Penetration test', 'An authorized attack that proves which weaknesses can be used.'],
    ['Known environment', 'The testers get full information. Once called white box.'],
    ['Unknown environment', 'The testers get no information. Once called black box.'],
    ['Red, blue, purple team', 'Red attacks, blue defends, and purple does both together.'],
    ['Passive reconnaissance', 'Gathering information without touching the target.'],
    ['Active reconnaissance', 'Gathering information by interacting with the target.'],
    ['Cyber Kill Chain', 'Seven stages of an attack, from reconnaissance to actions on objectives.'],
    ['MITRE ATT&CK', 'A free library of real attacker tactics and techniques.'],
    ['Diamond Model', 'Describes an attack by adversary, capability, infrastructure, and victim.']
  ],
  quiz: [
    {
      q: 'Before a test begins, the testers receive network diagrams, source code, and an account. Which kind of test is this?',
      a: ['Known environment', 'Unknown environment', 'Passive reconnaissance', 'Self-assessment'],
      why: 'The testers know everything at the start. An older name is "white box."'
    },
    {
      q: 'Which action is **passive** reconnaissance?',
      a: ['Reading the company\'s job ads', 'Scanning the company\'s ports', 'Calling an employee', 'Trying passwords on the VPN'],
      why: 'It uses public information and never touches the target.'
    },
    {
      q: 'A company wants to know how far it is from meeting ISO 27001. What should it do first?',
      a: ['A gap analysis', 'A purple team exercise', 'A legal hold', 'A port scan'],
      why: 'A gap analysis compares the current state with the standard and lists what is missing.'
    },
    {
      q: 'An attacker sends an email with a harmful attachment. Which stage of the Cyber Kill Chain is this?',
      a: ['Delivery', 'Weaponization', 'Exploitation', 'Installation'],
      why: 'The weapon is on its way to the victim. Exploitation begins when it runs.'
    },
    {
      q: 'During a test, attackers and defenders sit together and improve the detection rules after each step. What is this?',
      a: ['A purple team exercise', 'A red team exercise', 'A regulatory audit', 'An unknown environment test'],
      why: 'Red plus blue makes purple. The goal is to learn, not to win.'
    },
    {
      q: 'An auditor checks 25 of 2,000 accounts and draws a conclusion about all of them. What is this method called?',
      a: ['Sampling', 'Benchmarking', 'Pivoting', 'Assertion'],
      why: 'A fair sample stands for the whole. An assertion is the claim that is being tested.'
    }
  ],
  exam: [
    {
      q: 'An analyst wants a free list of real attacker tactics and techniques, to see which ones the company cannot detect. What should the analyst use?',
      a: ['MITRE ATT&CK', 'The Diamond Model', 'PCI DSS', 'An audit charter'],
      why: 'ATT&CK organizes real behavior into tactics and techniques, which makes gaps in detection easy to see.'
    },
    {
      q: 'A department refuses to show its records to the internal audit team. Which document proves that the auditors have the right to see them?',
      a: ['The audit charter', 'The acceptable use policy', 'The rules of engagement', 'A statement of work'],
      why: 'The charter is approved by leaders or the board, and it sets the auditors\' authority and access.'
    },
    {
      q: 'A manager tells the auditors, "All accounts of former employees are disabled within 24 hours." What do auditors call this statement?',
      a: ['An assertion', 'A finding', 'A sample', 'A benchmark'],
      why: 'It is a claim that a control works. The auditors now collect evidence to test it.'
    },
    {
      q: 'Match each clue with its corner of the Diamond Model.',
      match: [['Adversary', 'A criminal group'], ['Capability', 'A custom password stealer'], ['Infrastructure', 'The domain pay-login.example'], ['Victim', 'A city library']],
      extra: ['A signed audit charter'],
      why: 'Who, with what, from where, and against whom.'
    }
  ]
});
