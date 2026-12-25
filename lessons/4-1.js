lesson({
  id: '4.1',
  title: 'Mitigating controls and solutions',
  short: 'Mitigating controls',
  objective: 'Given a scenario, apply mitigating controls, techniques, and solutions to secure the environment.',
  mins: 22,
  big: 'This is the toolbox. Every tool here closes a particular gap: a firewall for traffic, EDR for computers, DMARC for fake email, NAC for unknown devices. The exam describes a problem and asks which tool you would reach for.',
  goals: [
    'Read a firewall rule list and predict what it will do',
    'Tell true and false positives and negatives apart',
    'Explain how SPF, DKIM, and DMARC work together',
    'Match a scenario to the right tool'
  ],
  read: `
## Shrink the target first

: Hardening | Remove software and services you do not need, close ports, change default passwords, patch, turn on the host firewall and disk encryption. Start from a trusted checklist such as a CIS Benchmark.
: Segmentation | Divide the network so an attacker in one part cannot walk into the rest. **Microsegmentation** does the same around single servers or workloads.
: Access controls | Permissions and access control lists (ACLs) that decide who reaches what, based on least privilege.
: Sandboxing | Run something you do not trust in a sealed space, and watch what it does.

## Firewalls

A firewall reads its rules **from top to bottom and uses the first one that matches**. Then it stops reading. The last rule blocks everything that was not allowed. That is called **implicit deny**.

[[fig:acl]]

: Layer 4 firewall | Decides by addresses, ports, and protocol. Fast, but it cannot see what is inside.
: Layer 7 firewall | Understands the application. It can allow video calls and block file sharing in the same app. Often called a **next-generation firewall (NGFW)**.
: Web application firewall (WAF) | Stands in front of a website and stops web attacks such as SQL injection.
: Unified threat management (UTM) | One box with firewall, IPS, antivirus, filtering, and VPN. Simple for a small office, but it is a single point of failure.
: Rate limiting | Caps how many requests one source can send. Slows down password guessing and scraping.

## Detecting intruders

: NIDS and NIPS | Watch the **network**. A NIDS gets a copy and alerts. A NIPS is inline and can block.
: HIDS and HIPS | Run on **one computer** and can see what was encrypted on the wire.
: WIPS | Watches the **airwaves** for rogue access points and evil twins.

**Signature-based** detection looks for known patterns. It is accurate but misses new attacks. **Anomaly-based** detection learns what normal looks like and flags the unusual. It can catch new attacks but raises more false alarms.

[[fig:matrix]]

:::mix Easy to mix up
Read the second word first. **Positive** means that an alert fired. **Negative** means it stayed quiet. Then the first word tells you whether that was right (**true**) or wrong (**false**). The dangerous one is the **false negative**: a real attack and no alert.
:::

## Protecting computers and phones

: Antivirus | Finds known malware, mostly by signature. Useful, but not enough alone.
: EDR | Endpoint detection and response. Records behavior on each computer, spots suspicious patterns, and lets you isolate a machine from far away.
: XDR | Extends EDR with email, network, identity, and cloud data, so that five alerts become one story.
: MDM | Mobile device management. Enforces passcodes and encryption, pushes apps, separates work from personal data, and can lock or wipe a lost phone.
: Allow list | Only approved programs may run. Very strong, and more work to maintain.
: Block list | Known bad programs are stopped, and everything else runs. Easier and weaker.

Phones come to work in three ways. **BYOD** means bring your own device. **COPE** means company-owned, personally enabled. **CYOD** means choose your own from an approved list.

## Filtering what goes in and out

: DLP | Data loss prevention. Finds sensitive data and stops it from being emailed, uploaded, printed, or copied.
: Agent-based filter | Software on each laptop applies web rules anywhere, even at home.
: Centralized proxy | All web traffic passes through one point that filters and logs it.

## Who may plug in: NAC and 802.1X

**Network access control (NAC)** checks a device before it joins. The standard behind it is **802.1X**, and the sign-in messages travel inside **EAP**. NAC can also check **posture**: is it patched, encrypted, and running EDR? If not, it goes to a quarantine network. On guest Wi-Fi, the sign-in page that pops up is a **captive portal**.

[[fig:dot1x]]

## Email: stopping fake senders

[[fig:email]]

: SPF | A list, published in DNS, of the servers allowed to send mail for your domain.
: DKIM | A digital signature on each message. It proves the message was not changed.
: DMARC | Your instructions to the world. A real message passes SPF or DKIM *and* matches the From address. If one does neither, the receiver should do nothing, **quarantine** it, or **reject** it. You also get reports.
: BIMI | Shows your verified logo beside messages that pass, once strict DMARC is in place.

## Safer software and systems

: Secrets scanning | Searches code for passwords and keys before attackers do.
: Input validation | Accepts only what is expected. Must be done on the server.
: Secure cookies | **Secure** sends the cookie only over HTTPS. **HttpOnly** hides it from JavaScript. **SameSite** limits sending it from other sites.
: Static code analysis | Reads the code without running it (SAST). **Dynamic** analysis tests the running program (DAST).
: Code signing | A signature that proves who published the software and that nobody changed it.
: Group Policy | Pushes security settings to every Windows computer in a domain at once.
: SELinux | Adds strict, label-based rules to Linux that apply even to the root account.

## Traps for intruders

Decoys have no real use, so anyone who touches one is suspicious. That makes them quiet, reliable alarms.

- **Honeypot:** a fake system that looks weak and valuable. A **honeynet** is a whole network of them.
- **Honeyfile:** a file with a tempting name, such as passwords.xlsx.
- **Honeytoken:** fake data, such as a fake API key, that raises an alarm when someone uses it.
- **Canary account:** a fake user that nobody should ever sign in to.

:::tip Exam tip
Match the tool to **what it protects**. Websites: WAF. Laptops: EDR. Data leaving: DLP. Devices joining: NAC. Phones: MDM. Fake email from your domain: DMARC.
:::

:::why Why this matters
Most incidents trace back to one gap on this list: a missing DMARC policy, an allow-everything firewall rule, no EDR, a flat network. Knowing which tool closes which gap makes you useful on your first day.
:::
`,
  figs: [
    {
      id: 'acl', title: 'The first match wins',
      cap: 'Follow one connection down the list. The firewall stops at the first rule that fits.',
      svg: (() => {
        let o = B(4, 116, 146, 92, 'A stranger\nwants SSH (port 22) to the web server', 'bad', { s: 14.5 });
        const r = [['1', 'Allow', 'anyone', 'web server', '443', 'no match, port 443'], ['2', 'Allow', 'admins', 'web server', '22', 'no match, not an admin'], ['3', 'Deny', 'anyone', 'web server', '22', 'match: blocked'], ['4', 'Deny', 'anyone', 'anything', 'any', 'never reached']];
        o += ['Action', 'From', 'To', 'Port'].map((t, i) => T([232, 306, 402, 484][i], 16, t, { w: 700, z: 14.5, c: 'ink2' })).join('');
        r.forEach(([n, a, f, t, p, say], i) => { const y = 34 + i * 62, hit = i === 2; o += B(176, y, 344, 50, '', hit ? 'bad' : i === 3 ? 'ghost' : 'card', { sw: hit ? 4 : 2 }) + NUM(176, y + 25, n) + T(232, y + 25, a, { w: 750, z: 16, v: 'mid', c: a === 'Allow' ? 'good' : 'bad' }) + T(306, y + 25, f, { z: 15.5, v: 'mid' }) + T(402, y + 25, t, { z: 15.5, v: 'mid' }) + T(484, y + 25, p, { z: 15.5, v: 'mid', m: true }) + T(534, y + 25, say, { a: 'start', z: 14.5, v: 'mid', c: hit ? 'bad' : 'ink2', w: hit ? 700 : 450, width: 146 }); if (i < 2) o += A([[196, y + 51], [196, y + 62]], { c: 'ink', h: 8 }); });
        return SVG(684, 288, 'A stranger tries SSH. Rule 1 does not match because of the port. Rule 2 does not match because the stranger is not an admin. Rule 3 matches and blocks. Rule 4 is never read.', o);
      })(),
      how: [
        'Each row is one rule. The firewall starts at the top for **every** new connection.',
        'Rule 1 is about port 443, so it does not fit. Rule 2 is for administrators, so it does not fit either.',
        'Rule 3 fits, so the connection is blocked and reading stops.',
        'Rule 4 is the implicit deny. It catches whatever no other rule mentioned.'
      ],
      check: ['Someone swaps rules 2 and 3. What happens to the administrators?', 'They are locked out. "Deny anyone on port 22" would now match first, before the rule that allows them.']
    },
    {
      id: 'matrix', title: 'Was the alarm right?',
      svg: (() => {
        let o = T(290, 18, 'There is a real attack', { w: 750, z: 16.5 }) + T(554, 18, 'There is no attack', { w: 750, z: 16.5 }) + T(140, 92, 'The alarm rings', { a: 'end', w: 750, z: 16.5, width: 120, v: 'mid' }) + T(140, 222, 'The alarm is quiet', { a: 'end', w: 750, z: 16.5, width: 120, v: 'mid' });
        o += B(160, 38, 256, 112, 'True positive\nThe alarm did its job.', 'good', { z: 19, s: 15.5 }) + B(426, 38, 254, 112, 'False positive\nA false alarm. It wastes time and wears people out.', 'card', { z: 19, s: 15.5 });
        o += B(160, 164, 256, 112, 'False negative\nA missed attack. The dangerous one.', 'bad', { z: 19, s: 15.5, sw: 4 }) + B(426, 164, 254, 112, 'True negative\nAll is well, and quiet.', 'good', { z: 19, s: 15.5 });
        return SVG(684, 282, 'A grid. Alarm and attack: true positive. Alarm and no attack: false positive. No alarm and attack: false negative. No alarm and no attack: true negative.', o);
      })(),
      how: [
        'Pick the row first. Did the alarm ring or stay quiet?',
        'Then pick the column. Was there really an attack?',
        'Green boxes are correct. The red box is the worst mistake, because nobody knows about the attack.',
        'Too many false positives cause **alert fatigue**, and tired people start to ignore real alarms.'
      ],
      check: ['An antivirus tool deletes the company\'s own payroll program because it looked suspicious. Which box?', 'False positive. An alarm rang (and acted), but there was no attack.']
    },
    {
      id: 'dot1x', title: '802.1X: the port stays shut until you are approved',
      svg: (() => {
        let o = B(4, 44, 172, 104, 'Supplicant\nthe laptop that wants to join', 'tint', { z: 17 }) + B(254, 44, 172, 104, 'Authenticator\nthe switch or access point', 'line', { z: 17 }) + B(504, 44, 172, 104, 'Authentication server\nRADIUS, checks identity', 'tint', { z: 16 });
        o += A([[178, 78], [250, 78]], { c: 'ink' }) + A([[428, 78], [500, 78]], { c: 'ink' }) + A([[502, 116], [430, 116]], { c: 'good' }) + A([[252, 116], [180, 116]], { c: 'good' });
        o += T(214, 58, 'who I am', { z: 14.5 }) + T(464, 58, 'passed on', { z: 14.5 }) + T(464, 138, 'yes or no', { z: 14.5, w: 650, c: 'good' }) + T(214, 138, 'opens', { z: 14.5, w: 650, c: 'good' });
        o += B(4, 180, 672, 46, 'Until the answer is yes, only sign-in messages can pass. Everything else is blocked.', 'card', { z: 15.5, w: 550 });
        return SVG(680, 232, 'The laptop, called the supplicant, sends its identity to the switch, called the authenticator, which passes it to a RADIUS server. The server says yes or no, and the switch opens the port.', o);
      })(),
      how: [
        'The **supplicant** is the device that asks to join.',
        'The **authenticator** is the switch or Wi-Fi access point. It does not decide. It passes the message along and guards the port.',
        'The **authentication server**, usually RADIUS, checks the password or certificate and answers.',
        'Only a yes opens the port.'
      ],
      check: ['A visitor plugs a laptop into a wall jack in the lobby. The network uses 802.1X. What can the laptop reach?', 'Nothing, or at most a quarantine or guest network. Without valid credentials, the port never opens to normal traffic.']
    },
    {
      id: 'email', title: 'Three checks on every email',
      cap: 'SPF checks the server. DKIM checks the message. DMARC checks that they match the From address, and decides.',
      svg: (() => {
        let o = B(4, 74, 124, 92, 'Email\nFrom: pay@ bank.example', 'card', { s: 14.5, pad: 6 }) + A([[130, 104], [160, 74]], { c: 'ink' }) + A([[130, 136], [160, 170]], { c: 'ink' });
        o += B(164, 26, 178, 88, 'SPF\nIs this server on the approved list?', 'tint', { z: 18 }) + B(164, 130, 178, 88, 'DKIM\nIs the signature good?', 'tint', { z: 18 }) + A([[344, 74], [372, 104]], { c: 'ink' }) + A([[344, 170], [372, 138]], { c: 'ink' });
        o += B(376, 62, 158, 118, 'DMARC\nDo they match the From address? What now?', 'line', { z: 18 });
        [['Deliver', 'good', 18], ['Quarantine', 'card', 94], ['Reject', 'bad', 170]].forEach(([t, k, y]) => { o += B(568, y, 112, 56, t, k, { z: 16.5, pad: 4 }) + A([[536, 121 + (y - 94) * .3], [564, y + 28]], { c: 'ink' }); });
        return SVG(684, 240, 'An email is checked by SPF and DKIM. DMARC compares the results with the From address and delivers, quarantines, or rejects the message.', o);
      })(),
      how: [
        'A message arrives that claims to be from bank.example.',
        '**SPF** looks up which servers may send for that domain. **DKIM** checks the digital signature.',
        '**DMARC** asks whether at least one of them passed *and* matches the From address that people see.',
        'Then it follows the instructions that the real bank.example published: deliver, quarantine, or reject.'
      ],
      check: ['A company has SPF and DKIM but no DMARC. Can someone still send fake email that shows its address?', 'Often, yes. Without DMARC, receivers have no instructions about what to do when the checks fail or do not match.']
    },
    {
      id: 'layers', title: 'What each firewall can see',
      svg: (() => {
        let o = B(4, 6, 326, 200, '', 'card') + T(167, 32, 'Layer 4 firewall', { w: 750, z: 18 }) + B(350, 6, 326, 200, '', 'card') + T(513, 32, 'Layer 7 firewall', { w: 750, z: 18 });
        o += B(34, 54, 266, 96, '', 'tint') + T(50, 78, 'From: 10.4.0.22', { a: 'start', m: true, z: 15.5 }) + T(50, 102, 'To:   198.51.100.8', { a: 'start', m: true, z: 15.5 }) + T(50, 126, 'Port: TCP 443', { a: 'start', m: true, z: 15.5 }) + T(167, 180, 'sees the outside of the envelope', { z: 15, c: 'ink2' });
        o += B(380, 54, 266, 96, '', 'tint') + T(396, 78, 'App:  Team chat', { a: 'start', m: true, z: 15.5 }) + T(396, 102, 'User: j.ortiz', { a: 'start', m: true, z: 15.5 }) + T(396, 126, 'Did:  upload payroll.xlsx', { a: 'start', m: true, z: 15.5, c: 'bad', w: 700 }) + T(513, 180, 'opens the envelope and reads it', { z: 15, c: 'ink2' });
        return SVG(680, 212, 'A layer 4 firewall sees addresses and ports. A layer 7 firewall sees the application, the user, and what they are doing.', o);
      })(),
      how: [
        'Both firewalls are looking at the same connection.',
        'Layer 4 sees who it is from, where it is going, and which port. Port 443 is allowed, so it passes.',
        'Layer 7 sees that it is a chat app and that someone is uploading a payroll file. It can block just that action.'
      ],
      check: ['A company wants to allow a chat app but stop file uploads in it. Which kind of firewall does it need?', 'Layer 7. Chatting and uploading use the same address and port, so a layer 4 firewall cannot tell them apart.']
    }
  ],
  videos: ['yDeDGCh_PDs', 'VgNyh4HEqSU', 'I_c0D49uCwQ', 'v6ht9efsnRI', 'Q8NUW3CZRvw', '83pCkSSj1IQ', 'X_qfMVty4ts', 'wXoC46Qr_9Q', 'QhLQ6J4satw', '4dpTyRM6BU8', 'fFvXy3WkLpA'],
  watchFor: [
    'How rule order changes what a firewall does',
    'What a next-generation firewall can see that an older one cannot',
    'The three DMARC choices for a failed message',
    'What EDR does that antivirus does not',
    'Why a honeypot alert is worth attention'
  ],
  activity: {
    title: 'Run the firewall',
    intro: 'Put a real rule list in the right order and send traffic through it. Then judge some alarms and pick tools for the job.',
    parts: [
      {
        kind: 'custom', title: 'Fix the rule order',
        intro: 'Every rule here is correct, but the order is wrong. Move rules up or down, run the traffic, and keep going until all six connections get the right result.',
        render(done) {
          const R = {
            web: { a: 'Allow', s: 'anyone', d: 'web server', p: 443, m: k => k.d === 'web' && k.p === 443 },
            nossh: { a: 'Deny', s: 'anyone', d: 'web server', p: 22, m: k => k.d === 'web' && k.p === 22 },
            all: { a: 'Deny', s: 'anyone', d: 'anything', p: 'any', m: () => true },
            admin: { a: 'Allow', s: 'admins, 10.9.0.0/24', d: 'web server', p: 22, m: k => k.s === 'admin' && k.d === 'web' && k.p === 22 },
            bad: { a: 'Deny', s: 'attack range, 203.0.113.0/24', d: 'anything', p: 'any', m: k => k.s === 'bad' },
            db: { a: 'Allow', s: 'web server', d: 'database', p: 3306, m: k => k.s === 'web' && k.d === 'db' && k.p === 3306 }
          };
          const traffic = [
            ['A customer at 198.51.100.7 opens the website, port 443', { s: 'cust', d: 'web', p: 443 }, 'Allow'],
            ['A known attacker at 203.0.113.50 opens the website, port 443', { s: 'bad', d: 'web', p: 443 }, 'Deny'],
            ['An administrator at 10.9.0.15 connects with SSH, port 22', { s: 'admin', d: 'web', p: 22 }, 'Allow'],
            ['A customer at 198.51.100.7 tries SSH, port 22', { s: 'cust', d: 'web', p: 22 }, 'Deny'],
            ['The web server asks the database for a price, port 3306', { s: 'web', d: 'db', p: 3306 }, 'Allow'],
            ['A stranger tries remote desktop, port 3389', { s: 'cust', d: 'web', p: 3389 }, 'Deny']
          ];
          const first = ['web', 'nossh', 'all', 'admin', 'bad', 'db'];
          let order = first.slice(), runs = 0;
          const list = h('ol', { class: 'ord' }), res = h('div', { class: 'res' });
          const run = h('button', { class: 'btn', type: 'button', onclick: () => {
            runs++; const out = traffic.map(([t, k, want]) => { const at = order.findIndex(id => R[id].m(k)); return { t, at, got: R[order[at]].a, want }; }), good = out.filter(x => x.got === x.want).length;
            fill(res, h('div', { role: 'status' }, h('h4', { class: 'endh' }, `${good} of ${out.length} connections handled correctly`)), h('ul', { class: 'trail' }, out.map(x => { const ok = x.got === x.want; return h('li', { class: ok ? 'ok' : 'no' }, icon(ok ? 'check' : 'cross', ok ? 'Right' : 'Wrong'), h('div', {}, h('b', {}, x.t), h('p', {}, `Matched rule ${x.at + 1}: ${x.got === 'Allow' ? 'allowed' : 'denied'}.${ok ? '' : ` It should be ${x.want === 'Allow' ? 'allowed' : 'denied'}.`}`))); })),
              good === out.length ? verdict(true, h('p', {}, 'Specific rules sit above general ones, and "deny everything" is last. That order works on almost any firewall.')) : h('p', {}, runs > 2 ? 'Hint: "deny anything from anyone" matches every connection, so nothing below it is ever read. The attack range must be blocked before the website is opened to everyone.' : 'Look at which rule matched. Something above it is catching the traffic too early.'));
            if (good === out.length) done(`All six connections handled correctly after ${plural(runs, 'run')}.`);
          } }, 'Run the traffic');
          const draw = focus => {
            fill(list, order.map((id, i) => { const r = R[id]; const mv = (j, n) => h('button', { type: 'button', disabled: j < 0 || j >= order.length, 'aria-label': `Move rule ${i + 1} ${n}`, onclick: () => { order.splice(j, 0, order.splice(i, 1)[0]); fill(res); draw([j, n]); } }, icon(n));
              return h('li', {}, h('div', {}, h('b', { style: `color:var(--${r.a === 'Allow' ? 'good' : 'bad'})` }, r.a), h('small', {}, `from ${r.s}, to ${r.d}, port ${r.p}`)), h('div', { class: 'mv' }, mv(i - 1, 'up'), mv(i + 1, 'down'))); }));
            if (focus) { const b = [...list.children[focus[0]].querySelectorAll('button')], w = b[focus[1] === 'up' ? 0 : 1]; (w.disabled ? b.find(x => !x.disabled) : w).focus(); }
          };
          draw();
          return h('div', { class: 'panel' }, list, h('div', { style: 'margin-top:18px' }, run), res);
        }
      },
      {
        kind: 'sort', title: 'Judge the alarm', n: 7,
        ask: [{ label: 'Which one is it?', opts: ['True positive', 'False positive', 'True negative', 'False negative'] }],
        cards: [
          ['An alert says a laptop is contacting a known malware server. It is infected.', 'True positive', 'An alert fired, and the attack was real.'],
          ['An alert says a user is stealing files. It was the approved nightly backup.', 'False positive', 'An alert fired, but nothing was wrong.'],
          ['An attacker copied the customer database in June. No tool noticed.', 'False negative', 'A real attack and no alert. This is the most dangerous result.'],
          ['Employees browse normal websites all day. No alerts appear.', 'True negative', 'Nothing bad happened, and the tool stayed quiet.'],
          ['The email filter blocks a real invoice from your oldest supplier.', 'False positive', 'It treated something good as an attack.'],
          ['The scanner reports that a server has no known problems. An attacker breaks in through a missing patch the scanner failed to see.', 'False negative', 'The tool stayed quiet about something that was really there.'],
          ['An IPS drops a connection that carries a real SQL injection attack.', 'True positive', 'It fired, and it was right.'],
          ['A door alarm rings because the cleaning crew forgot the code.', 'False positive', 'The alarm rang, but there was no intruder.']
        ]
      },
      {
        kind: 'match', title: 'Pick the tool', n: 9,
        pairs: [
          ['Attackers send SQL injection to the company website', 'WAF'],
          ['An employee emails a list of Social Security numbers to a personal account', 'DLP'],
          ['A personal laptop is plugged into a conference room jack', 'NAC with 802.1X'],
          ['A salesperson leaves a phone with company email in a taxi', 'MDM remote wipe'],
          ['A laptop behaves strangely, and it must be cut off from the network from far away', 'EDR'],
          ['A kiosk should run one program and nothing else', 'Allow list'],
          ['A developer saves an API key in the code repository', 'Secrets scanning'],
          ['Criminals send email that shows your company\'s address', 'DMARC'],
          ['You want an alarm if anyone uses a fake password you planted', 'Honeytoken'],
          ['500 Windows computers need the same screen lock setting today', 'Group Policy'],
          ['A bot tries 4,000 passwords a minute on the sign-in page', 'Rate limiting'],
          ['Injected JavaScript must not be able to read the session cookie', 'HttpOnly flag'],
          ['An unknown access point is copying the name of the company Wi-Fi', 'WIPS'],
          ['An email attachment should be opened somewhere safe first', 'Sandbox']
        ]
      }
    ]
  },
  terms: [
    ['Hardening', 'Reducing what can be attacked: fewer services, no defaults, patched and configured.'],
    ['Implicit deny', 'Anything that is not clearly allowed is blocked.'],
    ['WAF', 'Web application firewall: stops attacks such as SQL injection in front of a website.'],
    ['UTM', 'One appliance with firewall, IPS, antivirus, filtering, and VPN.'],
    ['False positive', 'An alert with no real attack.'],
    ['False negative', 'A real attack with no alert.'],
    ['EDR', 'Endpoint detection and response: records behavior on a computer and lets you respond remotely.'],
    ['XDR', 'EDR joined with email, network, identity, and cloud data.'],
    ['MDM', 'Mobile device management: controls, locks, and wipes phones and tablets.'],
    ['Allow list', 'Only approved programs can run.'],
    ['DLP', 'Data loss prevention: stops sensitive data from leaving.'],
    ['NAC', 'Network access control: checks a device before it can join.'],
    ['802.1X', 'The standard that keeps a port closed until a device proves its identity.'],
    ['Supplicant', 'In 802.1X, the device that asks to join.'],
    ['Captive portal', 'The sign-in page on guest Wi-Fi.'],
    ['SPF', 'A DNS list of servers allowed to send email for a domain.'],
    ['DKIM', 'A digital signature on email that proves it was not changed.'],
    ['DMARC', 'A DNS policy that says what to do with email that fails its SPF and DKIM checks or does not match the From address.'],
    ['HttpOnly', 'A cookie setting that hides the cookie from JavaScript.'],
    ['Honeypot', 'A decoy system that attracts and records attackers.'],
    ['Honeytoken', 'Fake data that raises an alarm when used.'],
    ['Group Policy', 'Windows tool that pushes settings to many computers.'],
    ['SELinux', 'Mandatory access control for Linux.']
  ],
  quiz: [
    {
      q: 'A firewall has these rules, in this order. An administrator at 10.9.0.8 tries to connect with SSH. What happens?',
      ex: '1  DENY   any            10.1.1.10   TCP 22\n2  ALLOW  10.9.0.0/24    10.1.1.10   TCP 22\n3  ALLOW  any            10.1.1.10   TCP 443\n4  DENY   any            any         any',
      a: ['It is blocked by rule 1', 'It is allowed by rule 2', 'It is allowed by rule 3', 'It is blocked by rule 4'],
      why: 'Rules are read from the top, and the first match wins. Rule 1 denies SSH from anyone, so rule 2 is never read. Swapping them fixes it.'
    },
    {
      q: 'Which result means that a real attack happened and no tool raised an alert?',
      a: ['False negative', 'False positive', 'True positive', 'True negative'],
      why: 'Negative means no alert. False means that was the wrong answer. It is the most dangerous outcome, because nobody is looking.'
    },
    {
      q: 'Customers get fake invoices that appear to come from your exact domain. SPF and DKIM are already set up. What should you add so that receivers **reject** the fakes?',
      a: ['A DMARC policy of reject', 'A BIMI record with your logo', 'A larger mailbox for each user', 'A captive portal'],
      why: 'DMARC tells other mail systems what to do when a message fails the checks or does not match the From address.'
    },
    {
      q: 'A hospital wants tablets to run only four approved programs. Which control fits **best**?',
      a: ['An application allow list', 'An application block list', 'A honeypot', 'A layer 4 firewall'],
      why: 'An allow list blocks everything except what is approved. A block list stops only the programs that someone thought to name.'
    },
    {
      q: 'In 802.1X, what is the job of the network switch?',
      a: ['Authenticator', 'Supplicant', 'Authentication server', 'Certificate authority'],
      why: 'The switch guards the port and passes messages between the laptop (supplicant) and the RADIUS server (authentication server).'
    },
    {
      q: 'A security team plants a file called "admin-passwords.xlsx" on a file share. Nobody has a reason to open it. Why?',
      a: ['Opening it is a strong sign of an intruder', 'It stores backup copies of real passwords', 'It makes the file share faster for everyone', 'It teaches the spam filter about bad files'],
      why: 'This is a honeyfile. Decoys have no legitimate use, so any touch is worth investigating.'
    }
  ],
  exam: [
    {
      q: 'A company needs to allow a cloud chat program but block file uploads inside it. Both use TCP 443 to the same address. What is needed?',
      a: ['A layer 7 (next-generation) firewall', 'A layer 4 firewall with more rules', 'A load balancer in front of the firewall', 'A NIDS connected to a mirror port'],
      why: 'Only a firewall that understands the application can tell chat from uploads. By address and port they look the same.'
    },
    {
      q: 'Which cookie setting **best** limits what an attacker gains from cross-site scripting (XSS)?',
      a: ['HttpOnly', 'Secure', 'SameSite', 'A longer expiration'],
      why: 'HttpOnly stops JavaScript from reading the cookie, so injected scripts cannot steal the session. Secure is about HTTPS, and SameSite helps against request forgery.'
    },
    {
      q: 'An anomaly-based detection system is installed. Compared with a signature-based one, which **two** should the team expect?', n: 2,
      a: ['A chance to catch attacks nobody has seen before', 'More false positives', 'No need to learn what normal looks like', 'No alerts about unusual behavior'],
      why: 'Anomaly detection compares activity with a baseline. That finds new attacks, and also flags harmless things that are merely unusual.'
    },
    {
      q: 'A laptop with valid credentials is refused by the network because its disk is not encrypted. What did this?',
      a: ['NAC posture check', 'Captive portal', 'Static code analysis', 'BIMI'],
      why: 'NAC can check the health of a device as well as its identity, and send it to a quarantine network until it is fixed.'
    },
    {
      q: 'Match each control with what it protects **best**.',
      match: [['WAF', 'Public web application'], ['MDM', 'Company phones'], ['DLP', 'Sensitive data leaving'], ['SELinux', 'Linux server processes']],
      extra: ['The power supply'],
      why: 'Think about what each tool watches: web requests, mobile devices, outgoing data, and what Linux processes may touch.'
    }
  ]
});
