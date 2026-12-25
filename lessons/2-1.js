lesson({
  id: '2.1',
  title: 'Characteristics of threats and vulnerabilities',
  short: 'Threat basics',
  objective: 'Explain characteristics of threats and vulnerabilities.',
  mins: 11,
  big: 'A threat is something that could hurt you. A vulnerability is the weak spot it could use. Risk is what you get when the two meet something you care about. This stop is about measuring all three so you know what to fix first.',
  goals: [
    'Explain threat, vulnerability, and risk with one example',
    'Name the places security teams get threat information',
    'Tell CVE, CWE, and CVSS apart',
    'Score a vulnerability and say why the score alone does not set the priority'
  ],
  read: `
## Threat, vulnerability, risk

Picture a bike. A thief in the area is the **threat**. A cheap lock is the **vulnerability**. The bike is the **asset**. The chance and cost of losing it is the **risk**.

[[fig:risk]]

If there is no thief, no weak lock, or no bike, there is very little risk. Every security control works by shrinking one of the three.

## Measuring a threat: likelihood and impact

: Likelihood | How probable it is that the threat acts and succeeds. It goes up when a system faces the internet, when attackers want what you have, and when the weakness is easy to use.
: Impact | How much damage follows: lost data, downtime, money, legal penalties, and reputation.

A flaw that is easy to use on a system nobody cares about may be low risk. A flaw that is hard to use on the payroll system may deserve attention today. You will put numbers on this in 5.2.

## Where threat information comes from

: Open-source intelligence (OSINT) | Anything public: news, researcher blogs, public reports.
: Commercial vendors | Companies that sell threat research and alerts.
: Government | Advisories from agencies such as CISA in the United States.
: ISACs | Information Sharing and Analysis Centers. Members of one industry, such as hospitals or banks, warn each other about attacks they see.
: Dark web monitoring | Watching criminal markets for your stolen passwords or for talk about your company.

A **threat feed** is a constant stream of this data in a form machines can read, mostly bad IP addresses, domains, and file hashes. A firewall or a SIEM (4.4) can take it in automatically. **STIX** is a common format for describing threat data. **TAXII** is the way to deliver it.

:::tip Exam tip
STIX is the letter. TAXII is the mail truck that carries it.
:::

## The intelligence life cycle

Good intelligence starts with a question and ends with someone taking action. It runs in a loop: **plan, collect, process, analyze, share, and get feedback**. The Picture step walks through each part.

## Families of vulnerabilities

Weaknesses come from more than bugs. The main families are software flaws, misconfigurations, weak or missing authentication, poor design, and human or process mistakes. Stop 2.4 covers the specific types.

Two public lists help everyone talk about the same weakness.

| Question | CVE | CWE |
|---|---|---|
| Stands for | Common Vulnerabilities and Exposures | Common Weakness Enumeration |
| Names | One flaw in one product | A *kind* of mistake |
| Example | CVE-2021-44228, known as Log4Shell | CWE-89, SQL injection |
| Like | A police report number | The type of crime |

The US **National Vulnerability Database (NVD)** adds scores and details to CVE entries.

## Scoring with CVSS

The **Common Vulnerability Scoring System** rates how severe a flaw is, from 0.0 to 10.0.

| Rating | Score |
|---|---|
| None | 0.0 |
| Low | 0.1 to 3.9 |
| Medium | 4.0 to 6.9 |
| High | 7.0 to 8.9 |
| Critical | 9.0 to 10.0 |

The base score asks two groups of questions. **How hard is it to use?** Can it be done over the network? Does it need a login? Does a person have to click something? **What happens if it works?** How badly are confidentiality, integrity, and availability hurt? You will use a working calculator in the Practice step.

## Prioritizing: the score is where you start

There are always more vulnerabilities than time. CVSS tells you how bad a flaw *could* be. It does not know anything about your network. A "high" on a test server with no connections can wait. A "medium" on the payroll site that faces the internet may not be able to.

Look at the score together with four more things:

1. **Exposure.** Can attackers reach it?
2. **Asset value.** What does the system hold or run?
3. **Real attacks.** Is anyone using it now? CISA's [Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) lists flaws that are being used in the wild.
4. **Other controls.** Does something else already block it?

:::mix Easy to mix up
**CVE** is the name, **CWE** is the category, and **CVSS** is the score. A single alert may show all three: CVE-2021-44228, caused by CWE-502 and others, with a CVSS score of 10.0.
:::

:::why Why this matters
Every security team has more alerts than people. Likelihood, impact, CVE numbers, and CVSS turn a flood of bad news into a ranked to-do list, and they help you explain to a manager why the top item is on top.
:::
`,
  figs: [
    {
      id: 'risk', title: 'Risk is where three things meet',
      cap: 'Take away any one of the three and the risk mostly disappears.',
      svg: SVG(680, 292, 'A threat plus a vulnerability plus an asset equals risk, measured as likelihood times impact.',
        B(4, 8, 180, 116, '', 'bad') + PIC('attacker', 94, 38, 'bad', .95) + T(94, 78, 'Threat', { w: 750, z: 18 }) + T(94, 101, 'a thief is around', { z: 15, c: 'ink2' }),
        T(211, 66, '+', { z: 30, w: 700 }), B(238, 8, 180, 116, '', 'tint') + PIC('lock', 328, 38, 'line', .95) + T(328, 78, 'Vulnerability', { w: 750, z: 18 }) + T(328, 101, 'a cheap lock', { z: 15, c: 'ink2' }),
        T(445, 66, '+', { z: 30, w: 700 }), B(472, 8, 204, 116, '', 'card') + PIC('doc', 574, 38, 'ink', .95) + T(574, 78, 'Asset', { w: 750, z: 18 }) + T(574, 101, 'something you value', { z: 15, c: 'ink2' }),
        A([[94, 126], [94, 158], [300, 158], [300, 184]], { c: 'ink2' }) + A([[574, 126], [574, 158], [380, 158], [380, 184]], { c: 'ink2' }) + A([[340, 126], [340, 184]], { c: 'ink2' }),
        B(176, 188, 328, 96, 'Risk\nlikelihood x impact', 'navy', { z: 24, s: 18, r: 18 })),
      how: [
        'Read the top row as one sentence: a threat uses a vulnerability to harm an asset.',
        'The arrows meet at risk. How likely is it, and how bad would it be?',
        'Now cover one top box with your hand. With a strong lock, the thief is still there and so is the bike, but the risk drops.'
      ],
      check: ['A company installs a patch. Which box did it shrink?', 'The vulnerability. The attackers are still out there and the data is still valuable, but the weak spot is gone.']
    },
    {
      id: 'cvss', title: 'The CVSS scale, with an example for each level',
      svg: (() => {
        const x = v => 20 + v * 64;
        let o = '';
        [[0, 4, .2], [4, 7, .42], [7, 9, .82], [9, 10, 1]].forEach(([a, b, op]) => { o += `<rect x="${x(a) + 1}" y="86" width="${x(b) - x(a) - 2}" height="58" rx="8" style="fill:var(--fill);opacity:${op}"/>`; });
        [[2, 'Low', '0.1 to 3.9', 'ink'], [5.5, 'Medium', '4.0 to 6.9', 'ink'], [8, 'High', '7.0 to 8.9', 'white']].forEach(([v, n, r, c]) => { o += T(x(v), 107, n, { w: 750, z: 18, c }) + T(x(v), 128, r, { z: 15, c }); });
        o += T(x(9.5), 115, '9+', { w: 750, z: 18, c: 'white' }) + T(x(10) - 12, 72, 'Critical', { w: 750, z: 16, a: 'end' });
        [0, 2, 4, 6, 8, 10].forEach(v => { o += LN(x(v), 146, x(v), 154) + T(x(v), 168, v, { z: 14.5, c: 'ink2' }); });
        o += B(20, 206, 200, 78, '3.3\na signed-in user can read one harmless log', 'card') + A([[x(3.3), 204], [x(3.3), 180]], { c: 'ink2' }) + B(232, 206, 214, 78, '6.1\na clicked link runs a script in your browser', 'card') + A([[x(6.1), 204], [x(6.1), 180]], { c: 'ink2' }) + B(458, 206, 212, 78, '7.8\nopening a rigged file lets the attacker in', 'card') + A([[x(7.8), 204], [x(7.8), 180]], { c: 'ink2' });
        o += B(330, 4, 250, 56, '10.0  Log4Shell\nno login, no click, full control', 'navy') + A([[582, 32], [x(10), 32], [x(10), 82]], { c: 'ink' });
        return SVG(690, 290, 'A bar from 0 to 10: low up to 3.9, medium up to 6.9, high up to 8.9, critical from 9. Example flaws are marked at 3.3, 6.1, 7.8, and 10.', o);
      })(),
      how: [
        'The bar runs from 0 to 10, and darker means more severe.',
        'Compare the example flaws. The score climbs as the attack gets easier (no login, no click) and the damage gets bigger.',
        'Log4Shell reached 10.0 because one line of text sent over the internet could take over the server.'
      ],
      check: ['Two flaws cause the same damage. One needs an administrator login and the other needs nothing. Which scores higher?', 'The one that needs nothing. Fewer obstacles make it easier to use, which raises the score.']
    },
    {
      id: 'intel', title: 'The threat intelligence life cycle',
      svg: (() => {
        const s = [['1', 'Plan\nWhat do we need to know?'], ['2', 'Collect\nfeeds, logs, news, ISACs'], ['3', 'Process\nclean up, sort, translate'], ['4', 'Analyze\nWhat does it mean for us?'], ['5', 'Share\nwith people who can act'], ['6', 'Feedback\nWas it useful?']];
        const pos = [[12, 24], [240, 24], [468, 24], [468, 186], [240, 186], [12, 186]];
        let o = '';
        pos.forEach(([x, y], i) => { o += B(x, y, 200, 88, s[i][1], i === 3 ? 'line' : 'tint', { z: 18 }) + NUM(x + 18, y, s[i][0]); });
        o += A([[214, 68], [236, 68]], { c: 'ink' }) + A([[442, 68], [464, 68]], { c: 'ink' }) + A([[568, 114], [568, 182]], { c: 'ink' }) + A([[466, 230], [444, 230]], { c: 'ink' }) + A([[238, 230], [216, 230]], { c: 'ink' }) + A([[112, 184], [112, 118]], { c: 'ink' });
        o += T(124, 150, 'adjust the plan', { a: 'start', z: 15, c: 'ink2' });
        return SVG(680, 282, 'A loop of six steps: plan, collect, process, analyze, share, and feedback, which leads back to plan.', o);
      })(),
      how: [
        'Start at Plan. Someone asks a question, such as "Are ransomware groups targeting schools like ours?"',
        'Collect and Process turn piles of raw data into something readable.',
        'Analyze is where data becomes intelligence. A list of bad IP addresses is data. "These three groups are hitting school VPNs this month" is intelligence.',
        'Share it with people who can act, then ask if it helped. Their answer changes the next plan.'
      ],
      check: ['A team buys five threat feeds, and nobody ever looks at them. Which steps are missing?', 'Nearly all of them. There was no plan, no analysis, and nothing was shared. Collecting alone does not protect anyone.']
    }
  ],
  videos: ['CbPscRvoOJg', 'VcjEJScs-Rg'],
  watchFor: [
    'Who runs an ISAC and who gets to join',
    'What a security team looks for on the dark web',
    'Where CVE numbers come from',
    'Reasons to fix a lower-scored flaw before a higher one'
  ],
  activity: {
    title: 'Score it like an analyst',
    intro: 'Read each report and answer the questions the way CVSS does. The score updates as you go, using the real CVSS 3.1 math.',
    parts: [
      {
        kind: 'custom', title: 'CVSS calculator',
        render(done) {
          const Q = [
            ['AV', 'Where can the attack come from?', { N: 'Anywhere on the network', A: 'Same local network', L: 'On the computer itself', P: 'Physical touch' }],
            ['AC', 'Does it need special conditions?', { L: 'No, it just works', H: 'Yes, luck or timing' }],
            ['PR', 'Is a login needed first?', { N: 'No', L: 'A normal user', H: 'An administrator' }],
            ['UI', 'Does a victim have to do something?', { N: 'No', R: 'Yes, such as a click' }],
            ['S', 'Does it break out into other systems?', { U: 'No', C: 'Yes' }],
            ['C', 'Damage to confidentiality', { N: 'None', L: 'Some', H: 'Total' }],
            ['I', 'Damage to integrity', { N: 'None', L: 'Some', H: 'Total' }],
            ['A', 'Damage to availability', { N: 'None', L: 'Some', H: 'Total' }]
          ];
          const W = { AV: { N: .85, A: .62, L: .55, P: .2 }, AC: { L: .77, H: .44 }, UI: { N: .85, R: .62 }, CIA: { N: 0, L: .22, H: .56 } };
          const score = v => {
            const ch = v.S === 'C', pr = { N: .85, L: ch ? .68 : .62, H: ch ? .5 : .27 }[v.PR];
            const iss = 1 - (1 - W.CIA[v.C]) * (1 - W.CIA[v.I]) * (1 - W.CIA[v.A]);
            const impact = ch ? 7.52 * (iss - .029) - 3.25 * (iss - .02) ** 15 : 6.42 * iss;
            if (impact <= 0) return 0;
            const raw = Math.min(10, (ch ? 1.08 : 1) * (impact + 8.22 * W.AV[v.AV] * W.AC[v.AC] * pr * W.UI[v.UI]));
            const n = Math.round(raw * 1e5); // CVSS 3.1 always rounds up to one decimal
            return n % 1e4 === 0 ? n / 1e5 : (Math.floor(n / 1e4) + 1) / 10;
          };
          const rate = s => s === 0 ? 'None' : s < 4 ? 'Low' : s < 7 ? 'Medium' : s < 9 ? 'High' : 'Critical';
          const cases = [
            ['Logging library flaw', 'An attacker anywhere on the internet sends one line of text to a web server. No account is needed and nobody has to click. The attacker gains full control of the server and can use it to reach other systems behind it.', 'AV:N AC:L PR:N UI:N S:C C:H I:H A:H'],
            ['Rigged document', 'A flaw in a document reader on a person\'s computer. The victim must open a harmful file. The code then runs on that computer and can read, change, or destroy everything that user can touch. It does not spread past that system.', 'AV:L AC:L PR:N UI:R S:U C:H I:H A:H'],
            ['Script in a link', 'A website repeats what is in its address bar without cleaning it. If a victim clicks a crafted link from anywhere, a script runs in their browser, which is a different system from the web server. It can read and change a little of what the victim sees. The site stays up.', 'AV:N AC:L PR:N UI:R S:C C:L I:L A:N'],
            ['Chatty log file', 'A normal user who is already signed in to a computer can open a log file that shows some other users\' names. No trick or timing is needed. Nothing can be changed or stopped, and no other system is affected.', 'AV:L AC:L PR:L UI:N S:U C:L I:N A:N']
          ];
          const parse = s => Object.fromEntries(s.split(' ').map(x => x.split(':')));
          let at = 0, solved = 0;
          const root = h('div', { class: 'panel' });
          function show(focus) {
            const [name, story, vec] = cases[at], want = parse(vec), v = {};
            const big = h('div', { class: 'n', style: 'font-size:58px;font-weight:800;line-height:1' }, '0.0'), label = h('p', { style: 'font-weight:700' }, 'Answer all eight'), after = h('div', { class: 'res' });
            const rows = Q.map(([k, q, opts]) => ({ k, node: chipRow(q, Object.entries(opts).map(([c, t]) => ({ v: c, t })), c => { v[k] = c; update(); }) }));
            const checkBtn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: check }, 'Compare with the analyst');
            function update() {
              if (Object.keys(v).length < Q.length) { label.textContent = `${Q.length - Object.keys(v).length} left to answer`; return; }
              const s = score(v); big.textContent = s.toFixed(1); label.textContent = rate(s); checkBtn.disabled = false;
            }
            function check() {
              const off = Q.filter(([k]) => v[k] !== want[k]), s = score(want);
              if (!off.length) {
                solved++;
                const next = h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < cases.length ? show(true) : end(); } }, at + 1 < cases.length ? 'Next report' : 'Finish');
                fill(after, verdict(true, h('p', {}, `The analyst also gave it ${s.toFixed(1)}, ${rate(s)}.`), h('p', { class: 'mono', style: 'margin-top:6px;font-size:15px' }, 'CVSS:3.1/' + vec.replace(/ /g, '/'))), next);
                rows.forEach(r => r.node.querySelectorAll('button').forEach(b => { b.disabled = true; })); checkBtn.remove(); next.focus({ preventScroll: true });
              } else fill(after, h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, `${plural(off.length, 'answer')} ${off.length === 1 ? 'differs' : 'differ'}`), h('p', {}, 'Read the report again and look at: '), h('ul', {}, off.map(([, q]) => h('li', {}, q)))));
            }
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Report ${at + 1} of ${cases.length}`), h('span', {}, 'CVSS 3.1 base score')),
              h('div', { class: 'bigcard', tabindex: '-1' }, h('b', { style: 'display:block' }, name), story),
              h('div', { class: 'grid2', style: 'margin-top:4px' }, h('div', {}, rows.slice(0, 5).map(r => r.node)), h('div', {}, rows.slice(5).map(r => r.node), h('div', { class: 'box', style: 'margin-top:22px' }, h('p', { class: 'muted' }, 'Your score'), big, label))),
              h('div', { class: 'row', style: 'margin-top:20px' }, checkBtn), after);
            if (focus) { root.querySelector('.bigcard').focus({ preventScroll: true }); root.scrollIntoView({ block: 'start', behavior: glide() }); }
          }
          function end() {
            fill(root, h('h4', { class: 'endh' }, 'All four scored'), h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ['Report', 'Score', 'Rating'].map(t => h('th', { scope: 'col' }, t)))),
              h('tbody', {}, cases.map(([n, , vec]) => { const s = score(parse(vec)); return h('tr', {}, h('td', {}, n), h('td', { 'data-l': 'Score' }, s.toFixed(1)), h('td', { 'data-l': 'Rating' }, rate(s))); }))),
              h('p', { style: 'margin-top:16px' }, 'Now the real-world twist: if the logging library sits only on an unplugged test machine and the script-in-a-link flaw is on your public store, which would you fix first?'));
            done('You scored all four reports.');
          }
          show();
          return root;
        }
      },
      {
        kind: 'sort', title: 'Which one do you need?', intro: 'These names sound alike. Pick the one that answers each request.',
        ask: [{ label: 'What are they asking for?', opts: ['CVE', 'CWE', 'CVSS', 'KEV catalog', 'ISAC', 'TAXII'] }],
        cards: [
          ['"Give me the ID number so I can look up this exact flaw in our VPN product."', 'CVE', 'A CVE names one specific flaw in one product.'],
          ['"What kind of coding mistake keeps causing these bugs?"', 'CWE', 'A CWE names the category of weakness, such as SQL injection.'],
          ['"On a scale from 0 to 10, how severe is it?"', 'CVSS', 'CVSS is the severity score.'],
          ['"Is anybody really using this flaw to attack people right now?"', 'KEV catalog', 'CISA\'s Known Exploited Vulnerabilities catalog tracks flaws used in real attacks.'],
          ['"Which group lets hospitals warn each other about attacks?"', 'ISAC', 'Members of one industry share what they see through an Information Sharing and Analysis Center.'],
          ['"How does the threat data get delivered to our SIEM automatically?"', 'TAXII', 'TAXII is the protocol that carries threat data. STIX is the format it is written in.'],
          ['"The report says 9.8. What does that number come from?"', 'CVSS', 'It is a base score built from how easy the flaw is to use and how much harm it does.'],
          ['"The training class for developers should cover number 79, cross-site scripting."', 'CWE', 'CWE-79 is a category of mistake, which makes it a good training topic.']
        ]
      }
    ]
  },
  terms: [
    ['Threat', 'Something that could cause harm.'],
    ['Vulnerability', 'A weakness that a threat could use.'],
    ['Risk', 'The chance and cost of a threat using a vulnerability to harm something you value.'],
    ['Likelihood', 'How probable it is that a threat will act and succeed.'],
    ['Impact', 'How much damage results.'],
    ['OSINT', 'Open-source intelligence: threat information from public sources.'],
    ['ISAC', 'A group where members of one industry share threat information.'],
    ['Threat feed', 'A constant, machine-readable stream of threat data such as bad IP addresses and file hashes.'],
    ['STIX and TAXII', 'STIX is the format for threat data. TAXII is the protocol that delivers it.'],
    ['CVE', 'A unique ID for one known flaw in one product.'],
    ['CWE', 'A catalog of kinds of weakness, such as SQL injection.'],
    ['CVSS', 'A severity score from 0.0 to 10.0.'],
    ['NVD', 'The US database that adds scores and details to CVE entries.'],
    ['Known Exploited Vulnerabilities (KEV)', 'CISA\'s list of flaws that are being used in real attacks.']
  ],
  quiz: [
    {
      q: 'A scanner reports **CVE-2021-44228** and **CWE-502** for the same server. What is the difference?',
      a: ['The CVE names one specific flaw, and the CWE names the kind of mistake behind it', 'The CVE is the severity score of a flaw, and the CWE is the number of its patch', 'The CWE is a newer list that has replaced the CVE in most scanning programs', 'The CVE applies only to flaws in hardware, and the CWE only to flaws in software'],
      why: 'A CVE is a unique ID for one flaw in one product. A CWE is a category of weakness that many flaws can share. Severity comes from CVSS.'
    },
    {
      q: 'Which finding should most likely be fixed **first**?',
      a: ['CVSS 7.5 on the internet-facing VPN, listed in CISA\'s exploited catalog', 'CVSS 9.8 on a lab server that has no network connection at all', 'CVSS 8.0 on a printer that can be reached only inside one office', 'CVSS 9.1 on an old server that will be erased and recycled today'],
      why: 'The VPN flaw is exposed to the internet and attackers are already using it. The higher scores belong to systems that attackers cannot easily reach or that are about to disappear.'
    },
    {
      q: 'A flaw has a CVSS base score of 6.8. How is it rated?',
      a: ['Medium', 'High', 'Low', 'Critical'],
      why: 'Medium covers 4.0 to 6.9. High starts at 7.0, and critical starts at 9.0.'
    },
    {
      q: 'A regional credit union wants early warning of attacks that are hitting other financial institutions. Which source fits best?',
      a: ['An ISAC for the financial industry', 'A CWE list', 'The company\'s own asset inventory', 'A password manager'],
      why: 'ISACs let members of one industry share the attacks they see. A CWE list describes kinds of coding weakness, not current attacks.'
    },
    {
      q: 'A company takes an old web server off the internet but leaves its unpatched software in place. Which part of the risk went down the most?',
      a: ['Likelihood', 'Impact', 'The CVSS base score', 'The number of CVEs'],
      why: 'Attackers can no longer reach it easily, so an attack is less likely. The flaw still exists, so its CVE and base score do not change, and the damage would be similar if someone did get in.'
    },
    {
      q: 'A team gathers thousands of bad IP addresses. Next, it removes duplicates and puts them all into one format. Which intelligence step is this second part?',
      a: ['Process', 'Collect', 'Analyze', 'Share'],
      why: 'Processing cleans and organizes raw data. Analysis comes after, when someone works out what the data means for the organization.'
    }
  ],
  exam: [
    {
      q: 'A SIEM is set to pull in machine-readable indicators every hour from an outside provider. Which protocol was designed to deliver this data?',
      a: ['TAXII', 'STIX', 'SNMP', 'CVSS'],
      why: 'TAXII transports threat data, and STIX is the format the data is written in. SNMP monitors network devices, and CVSS scores vulnerabilities.'
    },
    {
      q: 'Which change would raise the **base** CVSS score of a vulnerability?',
      a: ['Learning that it can be used without any login', 'Moving the affected server to an isolated segment', 'Finding out that the server stores payroll data', 'Installing an intrusion prevention system in front of it'],
      why: 'The base score describes the flaw itself, including whether privileges are needed. Isolation, asset value, and other controls affect your risk and your priorities, but they are not part of the base score.'
    },
    {
      q: 'A security manager says, "We have the threat and the vulnerability, but almost no risk." Which situation matches?',
      a: ['The vulnerable system holds nothing of value and is connected to nothing important', 'The system was vulnerable until last week, when every missing patch was installed', 'No attacker anywhere has the skill, the tools, or the interest to use the flaw', 'The vulnerable system faces the internet and stores thousands of customer cards'],
      why: 'Risk needs a threat, a vulnerability, and an asset worth protecting. Patching removes the vulnerability, and a lack of attackers removes the threat, so those do not fit the statement.'
    },
    {
      q: 'A consultant searches public social media, news stories, and job postings to learn about a company\'s systems. What is this called?',
      a: ['Open-source intelligence', 'Dark web monitoring', 'A threat feed', 'Vulnerability scanning'],
      why: 'OSINT uses information anyone can find. Scanning would touch the company\'s systems directly.'
    },
    {
      q: 'An analyst gives leadership a two-page report that says which ransomware groups are targeting local governments and which three fixes would block their usual entry point. What makes this intelligence rather than data?',
      a: ['It was analyzed and tells the right people what to do', 'It was collected from more than one threat feed', 'It includes IP addresses and file hashes to block', 'It was delivered in STIX format through a TAXII server'],
      why: 'Intelligence answers a question and supports action. Feeds, indicators, and formats are raw material until someone works out what they mean.'
    }
  ]
});
