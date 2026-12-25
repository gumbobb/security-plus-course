lesson({
  id: '3.1',
  title: 'Architecture models',
  short: 'Architecture models',
  objective: 'Compare and contrast security implications of different architecture models.',
  mins: 15,
  big: 'Where a system lives decides who protects it. In your own building, everything is your job. In the cloud, you share the job with a provider. The trouble starts when each side thinks the other one is doing it.',
  goals: [
    'Say who secures what in IaaS, PaaS, and SaaS',
    'Tell public, private, hybrid, and community clouds apart',
    'Explain what serverless, microservices, and infrastructure as code change for security',
    'Explain why factory and power plant networks follow different rules'
  ],
  read: `
## Four kinds of cloud

"The cloud" means computers that belong to someone else, or that are at least shared and reached over a network. Who shares them makes the difference.

[[fig:deploy]]

: Public | A provider such as AWS, Microsoft Azure, or Google Cloud rents space to anyone. It is the cheapest to start and the easiest to grow. You control the least.
: Private | Cloud technology used by one organization, in its own building or hosted. More control and isolation, higher cost.
: Hybrid | A mix of public, private, and on-premises that work together. Flexible, but the links between them and the different settings add risk.
: Community | Shared by organizations with the same needs, such as several hospitals or government agencies. They split the cost and the compliance work.

## The shared responsibility model

Cloud security is split between you and the provider. **How** it splits depends on what you rent.

- **IaaS** (infrastructure as a service): you rent bare virtual machines. You handle the operating system and everything above it.
- **PaaS** (platform as a service): you bring your code. The provider runs the system under it.
- **SaaS** (software as a service): you just use the finished application, such as online email.

[[fig:shared]]

:::tip Exam tip
In **every** model, the customer is responsible for its **data**, its **accounts**, and **who gets access**. If an answer says "the provider is responsible for the customer's user permissions," it is wrong.
:::

Most cloud breaches come from the customer's half: storage left public, weak sign-ins, or permissions that are far too broad.

## Building blocks of the cloud

**Infrastructure as code (IaC)** describes servers, networks, and permissions in a text file. Tools such as Terraform or Ansible read the file and build everything. The setup is repeatable, reviewed, and tracked. The risk is that one bad line copies the same mistake everywhere at once.

[[fig:iac]]

**Drift** happens when someone changes the live system by hand, so it no longer matches the file. Then the file cannot be trusted to rebuild it.

**Microservices** break one big application into many small ones that talk through APIs. Each part can be updated or contained on its own. In return, you have many more doors, keys, and network paths to protect.

**Serverless** means you supply only small functions, and the provider runs them on demand. There is no operating system for you to patch. Your work shifts to the code, the function's permissions, and whatever can trigger it. The most common flaw is a function that is allowed to do far more than it needs.

**Multicloud** means using more than one provider. You avoid depending on one company (**vendor lock-in**), but each has different tools and settings, so keeping one consistent policy is harder.

[[fig:apps]]

## Your own building, and networks that stand alone

: On-premises | Your hardware in your building. Full control, including the locks on the doors. You also carry every cost: staff, patches, power, and recovery.
: Air-gapped | A network with no connection to the internet or to other networks. Used for classified systems, critical infrastructure, and some backups. It is strong but not perfect, because a USB drive can cross the gap. The Stuxnet worm did exactly that.
: Operational technology (OT) | Computers that run physical things: pumps, power grids, assembly lines. **Safety and availability come first.** Devices may run for decades, a patch may mean stopping the plant, and old protocols often have no passwords at all.

Because OT is hard to patch, the main defense is to keep it apart from the office network and watch it closely.

## Two ways to keep networks apart

[[fig:segment]]

: Physical segmentation | Separate switches and cables for each network. The strongest choice and the most expensive.
: Logical segmentation | One set of hardware divided by settings, such as VLANs (virtual local area networks), subnets, and firewall rules. Flexible and cheap, but one wrong setting can join the networks again.

## How organizations choose

| Technical questions | Business questions |
|---|---|
| **Availability:** how much uptime do we need? | **Data sovereignty:** which country's laws apply where the data sits? |
| **Resilience:** does it keep working through a failure or attack? | **Data classification:** is this data allowed in a public cloud at all? |
| **Open source or proprietary:** who fixes the bugs? | **Cost:** up front, monthly, and hidden |
| **Usability:** will people work around it? | **Ownership:** what happens to our data if we leave? |
| **Responsibility:** who patches and responds? | **Environment:** cooling, space, floods, storms |
| **Compute and power:** is there enough of both? | **Scalability:** can it grow and shrink with demand? |
| **Ease of recovery:** how fast can we rebuild? | **Risk:** does it fit what we are willing to accept? |

:::mix Easy to mix up
**Data sovereignty** is about *which laws* apply because of where data is stored. **Data classification** is about *how sensitive* the data is. A question that mentions another country is almost always about sovereignty.
:::

:::why Why this matters
Architecture is decided once and lived with for years. If you can explain the shared responsibility line, the danger of one bad template, or why the factory floor needs its own network, you belong in the meeting where those choices are made.
:::
`,
  figs: [
    {
      id: 'shared', title: 'Who secures what',
      cap: 'Solid boxes are your job. The more finished the service, the fewer you have, but never zero.',
      svg: (() => {
        const rows = ['Data and access', 'Applications', 'Runtime, middleware', 'Operating system', 'Virtualization', 'Servers and storage', 'Building and network'];
        const cols = [['On-premises', 7], ['IaaS', 4], ['PaaS', 2], ['SaaS', 1]];
        let o = '';
        cols.forEach(([n, mine], c) => {
          const x = 184 + c * 125; o += T(x + 58, 18, n, { w: 750, z: 17 });
          rows.forEach((r, i) => { o += B(x, 40 + i * 42, 117, 36, i < mine ? 'You' : 'Provider', i < mine ? 'line' : 'card', { z: 15.5, r: 8, w: 650 }); });
        });
        rows.forEach((r, i) => { o += T(172, 58 + i * 42, r, { a: 'end', z: 15.5, w: 600 }); });
        return SVG(684, 338, 'A grid of seven layers against four models. On-premises: you handle all seven. IaaS: data, applications, runtime, and operating system. PaaS: data and applications. SaaS: only data and access.', o);
      })(),
      how: [
        'Each row is a layer, from your data at the top to the building at the bottom.',
        'Read down one column. The point where "You" changes to "Provider" is the responsibility line.',
        'Move from left to right and the line rises. You manage less, and you control less.',
        'The top row never changes. Your data and your accounts are always yours to protect.'
      ],
      check: ['A company rents virtual machines and gets hacked through a missing Windows patch. Whose job was the patch?', 'The company\'s. Virtual machines are IaaS, and the customer handles the operating system and everything above it.']
    },
    {
      id: 'deploy', title: 'Four kinds of cloud',
      cap: 'The cloud technology is the same. What changes is who shares it.',
      svg: (() => {
        const d = [['Public', 'anyone can rent a part'], ['Private', 'one organization only'], ['Community', 'a group with shared needs'], ['Hybrid', 'public and private, linked']];
        let o = '';
        d.forEach(([t, s], i) => { const x = 4 + i * 170, m = x + 80; o += B(x, 4, 162, 214, '', i === 0 ? 'card' : 'tint') + T(m, 28, t, { w: 750, z: 18 }) + T(m, 184, s, { z: 14.5, c: 'ink2', width: 140 }); });
        const up = (x, y, x2, y2) => LN(x, y, x2, y2, { c: 'ink2', w: 2.5 });
        o += up(36, 132, 74, 96) + up(84, 132, 84, 96) + up(132, 132, 94, 96) + PIC('cloud', 84, 78, 'line', 1.9) + PIC('building', 36, 144, 'ink2', .9) + PIC('person', 84, 146, 'ink2', .85) + PIC('building', 132, 144, 'ink2', .9);
        o += up(254, 128, 254, 96) + PIC('cloud', 254, 78, 'line', 1.9) + PIC('building', 254, 142, 'line', 1);
        o += up(376, 132, 414, 96) + up(424, 132, 424, 96) + up(472, 132, 434, 96) + PIC('cloud', 424, 78, 'line', 1.9) + [376, 424, 472].map(x => PIC('building', x, 144, 'line', .9)).join('');
        o += A([[570, 76], [618, 76]], { c: 'ink', both: true, h: 9 }) + PIC('cloud', 552, 76, 'line', 1.15) + PIC('cloud', 636, 76, 'ink2', 1.15) + up(556, 128, 556, 94) + PIC('building', 556, 142, 'line', 1) + T(636, 112, 'public', { z: 14.5, c: 'ink2' });
        return SVG(680, 222, 'Public cloud shared by anyone. Private cloud for one organization. Community cloud for a group with shared needs. Hybrid cloud linking private and public.', o);
      })(),
      how: [
        '**Public:** strangers share the provider\'s hardware, kept apart by software.',
        '**Private:** the hardware serves one organization.',
        '**Community:** members have something in common, usually the same rules to follow.',
        '**Hybrid:** at least two of these work as one. Look closely at the arrow in the middle, because that link needs protection too.'
      ],
      check: ['Five universities build one shared cloud for research data that must follow the same federal rules. Which kind is it?', 'Community. The members share both the system and the compliance work.']
    },
    {
      id: 'iac', title: 'One template, many servers',
      cap: 'Automation repeats whatever you give it, including mistakes. Scan the file before it runs.',
      svg: (() => {
        const farm = (x, y, c) => [0, 1, 2, 3, 4, 5].map(i => PIC('server', x + (i % 3) * 52, y + Math.floor(i / 3) * 46, c, .9)).join('');
        const file = (y, tone) => B(4, y, 178, 112, '', tone) + T(18, y + 24, 'servers = 200', { a: 'start', m: true, z: 14.5 }) + T(18, y + 50, 'disk = encrypted', { a: 'start', m: true, z: 14.5 });
        let o = file(8, 'bad') + T(18, 84, 'ssh = open to all', { a: 'start', m: true, z: 14.5, c: 'bad', w: 700 });
        o += A([[184, 64], [472, 64]], { c: 'bad', w: 4 }) + T(328, 44, 'runs right away', { z: 15, w: 650 }) + B(478, 8, 198, 112, '', 'bad') + farm(525, 42, 'bad');
        o += file(160, 'good') + T(18, 236, 'ssh = office only', { a: 'start', m: true, z: 14.5, c: 'good', w: 700 });
        o += A([[184, 216], [234, 216]], { c: 'ink' }) + B(238, 166, 182, 100, 'Scan and review\nThe risky line is caught and fixed here', 'line', { s: 14.5 }) + A([[422, 216], [474, 216]], { c: 'good', w: 4 }) + B(478, 160, 198, 112, '', 'good') + farm(525, 194, 'good');
        return SVG(680, 280, 'Top: a template with one risky line runs right away and creates 200 risky servers. Bottom: the template is scanned and fixed first, and creates 200 safe servers.', o);
      })(),
      how: [
        'Both rows start with a text file that describes 200 servers.',
        'On top, nobody checks it. One bad line opens remote access on all 200 at once.',
        'On the bottom, a scan and a second person look at the file first. The fix happens once, before anything is built.'
      ],
      check: ['An engineer logs in to one of the 200 servers and changes a setting by hand. What is that called, and why does it matter?', 'Drift. The live server no longer matches the file, so the next rebuild will undo the change or hide a problem.']
    },
    {
      id: 'apps', title: 'One application, three ways to build it',
      svg: (() => {
        let o = '';
        [['Monolith', 'one large program'], ['Microservices', 'small programs, joined by APIs'], ['Serverless', 'functions that run on demand']].forEach(([t, s], i) => { const x = 4 + i * 230; o += B(x, 4, 212, 260, '', 'card') + T(x + 106, 28, t, { w: 750, z: 18 }) + T(x + 106, 50, s, { z: 14.5, c: 'ink2' }); });
        o += B(24, 74, 172, 132, '', 'tint') + ['Sign in', 'Catalog', 'Cart', 'Payments'].map((t, i) => T(110, 94 + i * 30, t, { z: 15.5, w: 600 })).join('') + T(110, 236, 'one flaw reaches it all', { z: 14.5, w: 600 });
        const p = [[248, 78, 'Sign in'], [352, 78, 'Catalog'], [248, 160, 'Cart'], [352, 160, 'Payments']];
        o += [[290, 98, 394, 98], [290, 98, 290, 180], [394, 98, 394, 180], [290, 180, 394, 180], [290, 98, 394, 180]].map(l => LN(...l, { c: 'ink', w: 2.5 })).join('');
        o += p.map(([x, y, t]) => B(x, y, 84, 46, t, 'tint', { z: 15, pad: 3 })).join('') + T(340, 236, 'more paths to protect', { z: 14.5, w: 600 });
        o += B(480, 76, 78, 52, 'Photo uploaded', 'plain', { z: 14.5, w: 500, pad: 0 }) + A([[562, 102], [586, 102]], { c: 'ink', h: 10 }) + B(588, 78, 76, 48, 'Resize', 'line', { z: 15, pad: 3 });
        o += B(480, 142, 78, 52, 'Order placed', 'plain', { z: 14.5, w: 500, pad: 0 }) + A([[562, 168], [586, 168]], { c: 'ink', h: 10 }) + B(588, 144, 76, 48, 'Email', 'line', { z: 15, pad: 3 });
        o += T(570, 236, 'watch each permission', { z: 14.5, w: 600 });
        return SVG(680, 268, 'A monolith holds sign in, catalog, cart, and payments in one program. Microservices split them and connect them with APIs. Serverless runs a function when an event happens.', o);
      })(),
      how: [
        '**Monolith:** everything is one program. It is simple to secure at the edge, but a flaw anywhere can reach everything.',
        '**Microservices:** a flaw can be contained to one box. Every line between boxes is an API that needs its own sign-in.',
        '**Serverless:** an event on the left starts a small function on the right. The function ends when its job is done. Its permissions are what you must get right.'
      ],
      check: ['A function that resizes photos is allowed to read the customer database. What principle is broken?', 'Least privilege. If someone tricks the function, they get the database too.']
    },
    {
      id: 'segment', title: 'Physical and logical segmentation',
      svg: (() => {
        const pc = (x, y, c) => PIC('computer', x, y, c, .95);
        let o = B(4, 4, 326, 262, '', 'card') + T(167, 28, 'Physical', { w: 750, z: 18 }) + B(350, 4, 326, 262, '', 'card') + T(513, 28, 'Logical', { w: 750, z: 18 });
        [[20, 'Office', 'tint', 'line'], [176, 'Factory', 'navy', 'ink']].forEach(([x, t, tone, c]) => {
          o += [28, 110].map(dx => LN(x + dx, 184, x + 69, 122, { c, w: 3 })).join('') + B(x, 82, 138, 44, 'Switch', tone, { z: 15.5 }) + pc(x + 28, 194, c) + pc(x + 110, 194, c) + T(x + 69, 62, t, { w: 700, z: 16 });
        });
        o += T(167, 244, 'separate hardware, nothing connects', { z: 14.5, c: 'ink2' });
        [[380, 'line'], [452, 'line'], [574, 'ink'], [646, 'ink']].forEach(([x, c], i) => { o += LN(x, 184, 410 + i * 68, 122, { c, w: 3 }) + pc(x, 194, c); });
        o += B(366, 82, 146, 44, 'VLAN 10: office', 'tint', { z: 15 }) + B(516, 82, 146, 44, 'VLAN 20: factory', 'navy', { z: 15, pad: 6 }) + T(513, 62, 'One switch, split by settings', { w: 700, z: 16 });
        o += T(513, 244, 'one wrong setting can join them', { z: 14.5, c: 'ink2' });
        return SVG(680, 270, 'Physical segmentation uses two separate switches. Logical segmentation uses one switch divided into two VLANs.', o);
      })(),
      how: [
        'On the left, the office and factory have their own switches and cables. There is no path between them.',
        'On the right, one switch is divided into two virtual networks (VLANs). Traffic cannot cross unless a rule allows it.',
        'The right side costs less and changes quickly. That is also its weakness, because someone can change it by mistake.'
      ],
      check: ['A nuclear plant\'s safety system needs the strongest separation possible, whatever the cost. Which one?', 'Physical segmentation, ideally with an air gap so that nothing connects to it at all.']
    }
  ],
  videos: ['8qpQ8Q6xxiU', 'jd001Hj7XWM', 'HDiNPPrGhzE', 'Ap3Z_0ZdqpQ', 'zWw2wuiKd5o', 'zxlETVJ2fQA'],
  watchFor: [
    'What a cloud responsibility matrix is and who writes it',
    'The difference between a VLAN and an air gap',
    'Why industrial systems cannot simply be patched on Tuesday night',
    'What infrastructure as code makes easier, and what it makes riskier'
  ],
  activity: {
    title: 'Draw the responsibility line',
    intro: 'First set who handles each layer. Then decide whose job failed in real situations, and catch the mistakes in a cloud template before it runs.',
    parts: [
      {
        kind: 'custom', title: 'Set the line',
        intro: 'Every box starts as the provider\'s job. Select a box to switch it between **You** and **Provider** until all three columns are right.',
        render(done) {
          const rows = ['Data and access', 'Applications', 'Runtime, middleware', 'Operating system', 'Virtualization', 'Servers and storage', 'Building and network'], cols = [['IaaS', 4], ['PaaS', 2], ['SaaS', 1]];
          const on = cols.map(() => rows.map(() => false)), cells = [], res = h('div', { class: 'res' });
          const table = h('table', { class: 'matrix' }, h('thead', {}, h('tr', {}, h('th', {}, 'Layer'), cols.map(([n]) => h('th', { scope: 'col' }, n)))),
            h('tbody', {}, rows.map((r, i) => h('tr', {}, h('th', { scope: 'row' }, r), cols.map(([n], c) => {
              const b = h('button', { type: 'button', 'aria-label': `${n}, ${r}: Provider`, onclick: () => { on[c][i] = !on[c][i]; paint(b, c, i); } }, 'Provider');
              cells.push([b, c, i]); return h('td', {}, b);
            })))));
          const paint = (b, c, i) => { const t = on[c][i] ? 'You' : 'Provider'; b.textContent = t; b.className = on[c][i] ? 'you' : ''; b.setAttribute('aria-label', `${cols[c][0]}, ${rows[i]}: ${t}`); };
          const check = h('button', { class: 'btn', type: 'button', onclick: () => {
            let wrong = 0;
            cells.forEach(([b, c, i]) => { const ok = on[c][i] === (i < cols[c][1]); if (!ok) wrong++; b.classList.toggle('no', !ok); b.classList.toggle('ok', ok); });
            fill(res, wrong ? h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, `${wrong} of 21 boxes need a second look`), h('p', {}, 'They have a red outline. Ask: did we rent the machine, the platform, or the finished software?'))
              : verdict(true, h('p', {}, 'In IaaS you handle four layers, in PaaS two, and in SaaS one. Your data and who can reach it never move to the provider.')));
            if (!wrong) done('You drew all three lines correctly.');
          } }, 'Check the lines');
          return h('div', { class: 'panel' }, h('div', { class: 'scroll' }, table), h('div', { style: 'margin-top:18px' }, check), res);
        }
      },
      {
        kind: 'sort', title: 'Whose job was it?', n: 8,
        ask: [{ label: 'Who should have prevented this?', opts: ['The customer', 'The cloud provider'] }],
        cards: [
          ['A storage bucket full of customer invoices was left readable by anyone.', 'The customer', 'Who can reach the data is always the customer\'s job, in every model.'],
          ['A burglar walked into the data center and stole a rack of servers.', 'The cloud provider', 'The building and hardware belong to the provider.'],
          ['A rented virtual machine (IaaS) was hacked through a missing Linux patch.', 'The customer', 'In IaaS, the operating system is yours to patch.'],
          ['The operating system under a managed database (PaaS) was out of date.', 'The cloud provider', 'In PaaS, the provider runs the operating system and platform.'],
          ['A fired employee could still sign in to the online payroll app (SaaS).', 'The customer', 'Accounts and access stay with the customer, even in SaaS.'],
          ['A flaw in the hypervisor let one tenant read another tenant\'s memory.', 'The cloud provider', 'Virtualization is the provider\'s layer.'],
          ['A coding error in the online email product (SaaS) exposed messages.', 'The cloud provider', 'In SaaS, the provider writes and fixes the application.'],
          ['Your own web app, running on PaaS, had an SQL injection flaw.', 'The customer', 'You wrote the application, so you must fix it.'],
          ['A serverless function was given permission to delete every database.', 'The customer', 'The provider runs the server. You set the function\'s permissions.'],
          ['An administrator used "Welcome1" with no MFA on the cloud console.', 'The customer', 'Sign-in settings for your accounts are your responsibility.']
        ]
      },
      {
        kind: 'spot', title: 'Review the template',
        intro: 'This infrastructure as code file is about to build 200 servers. Select every line that would copy a security mistake.',
        lines: [
          ['server "web"'],
          ['\u00a0\u00a0count = 200'],
          ['\u00a0\u00a0image = "approved-linux-2026-11"'],
          ['\u00a0\u00a0allow_ssh_from = "0.0.0.0/0"', 'That range means the whole internet. Allow remote administration only from a trusted network or a jump server.'],
          ['\u00a0\u00a0disk_encryption = false', 'All 200 disks would hold data in plain text.'],
          ['storage "invoices"'],
          ['\u00a0\u00a0public_read = true', 'Anyone could download the invoices.'],
          ['\u00a0\u00a0keep_old_versions = true'],
          ['\u00a0\u00a0access_log = true'],
          ['function "resize_photo"'],
          ['\u00a0\u00a0permissions = "*"', 'The star means everything. A photo resizer needs one folder, not the whole account.'],
          ['\u00a0\u00a0timeout_seconds = 30'],
          ['variable "db_password"'],
          ['\u00a0\u00a0value = "Autumn2026!"', 'A secret in a file that many people can read. Pull it from a secrets vault instead.']
        ],
        why: 'Scanning tools can catch all of these automatically before anything is built. That check is one of the best reasons to use infrastructure as code.'
      },
      {
        kind: 'match', title: 'Match the need to the model',
        pairs: [
          ['Six county hospitals want to share one system and one set of privacy rules', 'Community cloud'],
          ['A bank keeps its core records in-house and runs its public website with a provider', 'Hybrid cloud'],
          ['A company does not want to depend on a single provider', 'Multicloud'],
          ['A small task should run only when a file is uploaded', 'Serverless'],
          ['Missile designs must never touch the internet', 'Air-gapped network'],
          ['A water plant runs 25-year-old pump controllers', 'Operational technology, segmented']
        ]
      }
    ]
  },
  terms: [
    ['Shared responsibility model', 'The split of security duties between a cloud provider and its customer.'],
    ['IaaS', 'Infrastructure as a service: you rent virtual machines and handle the operating system and up.'],
    ['PaaS', 'Platform as a service: you bring code, and the provider runs the platform under it.'],
    ['SaaS', 'Software as a service: you use a finished application over the internet.'],
    ['Hybrid cloud', 'Public, private, and on-premises systems connected to work together.'],
    ['Community cloud', 'A cloud shared by organizations with the same needs.'],
    ['Multicloud', 'Using more than one cloud provider.'],
    ['Infrastructure as code (IaC)', 'Building servers and networks from text files instead of by hand.'],
    ['Drift', 'When a live system no longer matches the file that built it.'],
    ['Microservices', 'An application split into small services that talk through APIs.'],
    ['Serverless', 'Functions that run on demand on servers you never manage.'],
    ['Air gap', 'No connection at all between a network and any other.'],
    ['Operational technology (OT)', 'Systems that run physical processes, where safety and uptime come first.'],
    ['Data sovereignty', 'Data is subject to the laws of the country where it is stored.'],
    ['Vendor lock-in', 'Being unable to leave a provider easily.']
  ],
  quiz: [
    {
      q: 'A company uses an online email service (SaaS). An employee\'s mailbox is broken into because the password was weak and MFA was off. Who was responsible for preventing this?',
      a: ['The company', 'The email provider', 'The internet provider', 'Nobody, because SaaS is always secure'],
      why: 'Even in SaaS, the customer owns its accounts and access settings. The provider keeps the application itself running and patched.'
    },
    {
      q: 'Which service leaves the **customer** responsible for patching the operating system?',
      a: ['IaaS', 'PaaS', 'SaaS', 'All three'],
      why: 'In IaaS you rent virtual machines, so the operating system and everything above it are yours. In PaaS and SaaS, the provider patches it.'
    },
    {
      q: 'Which statement about operational technology is true?',
      a: ['Safety and availability usually come before confidentiality', 'It should be patched on the same day as laptops', 'It always uses modern protocols that encrypt everything', 'It belongs on the same network as the office computers and printers'],
      why: 'Stopping a pump or a power line can hurt people. That is why OT is segmented and watched instead of being rebooted for every patch.'
    },
    {
      q: 'An engineer fixes a cloud firewall rule by hand and forgets to update the template. A week later, the template runs again and the hole is back. What caused this?',
      a: ['Drift', 'Vendor lock-in', 'Data sovereignty', 'VM escape'],
      why: 'The live system had drifted from the code. The fix belonged in the template, where it would last.'
    },
    {
      q: 'A German customer\'s records are stored in a data center in another country. The legal team worries about whose laws now apply. What is this concern called?',
      a: ['Data sovereignty', 'Data classification', 'Scalability', 'Resilience'],
      why: 'Data is subject to the laws of the place where it is stored. Classification is about how sensitive the data is.'
    },
    {
      q: 'What is the main security trade-off when a large application is split into microservices?',
      a: ['Flaws are easier to contain, but there are many more connections to secure', 'There is nothing left to secure, because each service is very small', 'The operating system underneath the services can no longer be patched', 'Every service has to share one password so that they can communicate'],
      why: 'Small services limit the damage of one flaw. Each new API and credential between them has to be protected.'
    }
  ],
  exam: [
    {
      q: 'A power company wants the strongest possible separation between its control network and everything else. Cost is not a concern. Which option is **best**?',
      a: ['An air-gapped network with its own hardware', 'A VLAN on the existing office switches', 'A host-based firewall on each controller', 'A public cloud with encryption'],
      why: 'Separate hardware with no connection is the strongest separation. A VLAN shares hardware, so one configuration error could join the networks.'
    },
    {
      q: 'Which risk is **most** specific to infrastructure as code?',
      a: ['One bad template creates the same weakness on every system it builds', 'Servers must be configured by hand, so mistakes are more common', 'Nobody can see who changed the configuration or when it changed', 'The cloud provider stops patching the hypervisor under the servers'],
      why: 'Automation multiplies whatever is in the file. The answers about manual work and missing history describe problems that IaC solves.'
    },
    {
      q: 'A serverless function that sends receipts is found to have full administrator rights to the cloud account. What should be done **first**?',
      a: ['Limit its permissions to exactly what it needs', 'Install antivirus on the function\'s server', 'Patch the function\'s operating system', 'Move the function to a bigger server'],
      why: 'With serverless there is no server for the customer to patch or protect. Permissions are the customer\'s job, and least privilege is the fix.'
    },
    {
      q: 'An organization must keep patient records in its own data center but wants to rent extra computing power for a public website during busy months. Which model fits?',
      a: ['Hybrid cloud', 'Community cloud', 'Air-gapped network', 'SaaS'],
      why: 'Hybrid joins private or on-premises systems with public cloud. Sensitive data stays put while the website grows when needed.'
    },
    {
      q: 'A company decides to use two cloud providers instead of one. Which **two** effects should it expect?', n: 2,
      a: ['Less dependence on a single vendor', 'More work to keep security settings consistent', 'No more need for identity management', 'Automatic compliance in every country'],
      why: 'Multicloud lowers lock-in and can add resilience, but each provider has its own tools and settings to learn and align.'
    },
    {
      q: 'Match each situation with the consideration it raises.',
      match: [['Records of EU citizens will be stored in Asia', 'Data sovereignty'], ['The site loses power twice a week', 'Power requirements'], ['Traffic is ten times higher in December', 'Scalability'], ['Staff find the VPN so slow that they avoid it', 'Usability']],
      extra: ['Ownership'],
      why: 'Location raises legal questions, unreliable power limits what a site can run, changing demand is about scaling, and a control that people avoid is a usability problem.'
    }
  ]
});
