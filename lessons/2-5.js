lesson({
  id: '2.5',
  title: 'Indicators of malicious activity',
  short: 'Attack signs',
  objective: 'Given a scenario, analyze indicators of malicious activity.',
  mins: 24,
  big: 'Every attack leaves traces. Your job is to look at a log, an alert, or a person\'s story and say, "That is password spraying," or, "That is a fileless attack." The faster you can name it, the faster you can stop it.',
  goals: [
    'Name malware by its main trick',
    'Tell the kinds of phishing apart',
    'Recognize network, application, and password attacks from their evidence',
    'Read a short log and decide what happened'
  ],
  read: `
This is the longest stop in Domain 2. Take it in pieces: malware, people, network, applications, passwords, and then the clues that tie them together.

## Malware: name it by its main trick

[[fig:malware]]

| Malware | How it works | What you might notice |
|---|---|---|
| Ransomware | Locks your files, often steals them first, and demands payment | Files renamed in bulk, ransom notes, deleted backups |
| Trojan | Pretends to be useful software. A **remote access Trojan (RAT)** gives the attacker control. | Unknown programs, odd outbound connections |
| Virus | Attaches to a file and spreads when someone runs it | Changed program files, antivirus alerts |
| Worm | Spreads by itself across a network, no click needed | A sudden jump in scanning and traffic, many machines at once |
| Spyware | Quietly collects what you do | A slow device, unknown programs sending data |
| Keylogger | Records what you type, in software or as a small plug-in device | A strange adapter between the keyboard and the computer |
| Adware | Floods you with ads and changes your browser | Pop-ups, new toolbars, redirected searches |
| Rootkit | Hides deep in the system along with other malware | Two tools give different answers about the same computer |
| Logic bomb | Sleeps until a date or an event, then does damage | Unexplained scheduled tasks, often planted by an insider |
| Fileless malware | Runs in memory using built-in tools such as PowerShell | Odd or encoded commands, but no bad file to scan |

:::mix Easy to mix up
A **virus** needs you to run something. A **worm** spreads on its own. A **Trojan** does not spread by itself at all. It waits to be invited in.
:::

## Social engineering: attacking the person

These attacks use urgency, authority, fear, curiosity, or your wish to be helpful.

: Phishing | Fake email sent to many people to steal passwords or deliver malware.
: Spear phishing | Phishing written for one person or team, using details the attacker looked up.
: Whaling | Spear phishing aimed at executives, often about wire transfers or lawsuits.
: Smishing | Phishing by text message: fake deliveries, bank alerts, toll fees.
: Vishing | Phishing by voice call, often posing as IT, a bank, or the government.
: Quishing | Phishing through a QR code.
: Impersonation | Posing as a trusted person or role.
: Deepfake | Voice or video made with AI, such as a fake "finance chief" on a video call approving a payment.

## Physical attacks

: Tailgating | Following an authorized person through a secure door. When they knowingly hold it for you, it is called **piggybacking**.
: Shoulder surfing | Watching someone type a PIN or password.
: Skimming | A hidden device on a card reader copies card data.
: Forced entry | Prying doors, breaking windows, defeating locks.

## Network attacks

: DDoS | **Distributed denial of service.** Many machines, often a **botnet**, flood a target until real users cannot get in. In an **amplification** attack, small requests with a forged return address make other servers send huge replies to the victim.
: On-path | The attacker sits between two parties to read or change traffic. Once called "man in the middle." ARP poisoning and evil twins make it possible.
: Spoofing | Faking an identity, such as an IP address, a MAC address, an email sender, or a caller ID.
: Sniffing | Capturing traffic to read it. It is useless against encrypted traffic and devastating against plain text.
: Protocol downgrade | Forcing a connection to use an older, weaker protocol so it can be attacked.
: DNS cache poisoning | Planting false records so that a correct website name leads to the attacker's address. DNSSEC helps verify records.
: DNS tunneling | Hiding stolen data inside DNS lookups, which most networks allow out.

[[fig:onpath]]

## Application attacks

: Injection | The program treats your input as a command. **SQL injection** turns a login box into a database command. The fix is **parameterized queries** and input validation.
: Cross-site scripting (XSS) | The attacker plants a script in a web page, and it runs in *other people's* browsers.
: Buffer overflow | Sending more data than a program set aside space for, which overwrites nearby memory and can run the attacker's code. Modern systems fight back with **ASLR**, which moves things around in memory, and **DEP**, which keeps data from running as code.
: Replay | Capturing something valid, such as a payment message, and sending it again. Time stamps and one-time values stop it.
: Privilege escalation | Gaining more rights than you were given. **Vertical** means user to administrator. **Horizontal** means one user into another user's data.
: Cross-site request forgery (CSRF) | Tricks *your* signed-in browser into sending a request you did not intend.
: Server-side request forgery (SSRF) | Tricks a *server* into making requests to internal systems for the attacker.
: Directory traversal | Using paths such as ~../../etc/passwd~ to climb out of the website's folder.

## Password and sign-in attacks

: Brute force | Trying many passwords. Against a login page it is slow and noisy. Against stolen hashes it is fast, and nothing stops the guessing. A **dictionary attack** tries likely words first.
: Password spraying | Trying one common password against many accounts, slowly, so that nobody gets locked out.
: User enumeration | Learning which usernames exist because the page says "user not found" for some and "wrong password" for others.
: Pass-the-hash | Signing in with a stolen Windows password hash without ever cracking it.
: MFA fatigue | Sending approval requests over and over until the tired user taps "yes."
: Other MFA tricks | SIM swapping to receive text codes, fake pages that relay the code in real time, and stolen session tokens. Passkeys stop most of these.

[[fig:spray]]

## Indicators of compromise

An **indicator of compromise (IoC)** is evidence that an attack happened or is happening. Some are things you can search for. Others are behavior that looks wrong.

| Things you can search for | Behavior that looks wrong |
|---|---|
| The hash of a known bad file | Many accounts locked out at once |
| An attacker's IP address or domain | **Impossible travel**: one account in two distant cities minutes apart |
| Unknown programs, or normal ones started by the wrong parent | **Concurrent sessions** for one user in different places |
| Dropped tools and new scheduled tasks | Spikes in processor, disk, or network use |
| Attacker commands or ransom text in files or memory | Activity at 3 AM, or file times that make no sense |
| Mail-forwarding rules that nobody asked for | **Log manipulation**: gaps, cleared logs, logging turned off |

:::tip Exam tip
Count accounts and passwords. **Many passwords on one account** is brute force. **One password on many accounts** is spraying. If each account is tried once with its *own* correct old password, someone is reusing passwords leaked from another site, which is called **credential stuffing**.
:::

:::why Why this matters
Most of the cost of a break-in comes from how long the attacker goes unnoticed. Recognizing the pattern in minutes, rather than weeks, is what makes a security analyst valuable.
:::
`,
  figs: [
    {
      id: 'malware', title: 'Sort malware by its main trick',
      cap: 'Ask what it does first. The name usually follows.',
      svg: (() => {
        const g = [['It spreads', [['Virus', 'when you run a file'], ['Worm', 'all by itself']]], ['It pretends', [['Trojan', 'looks useful'], ['RAT', 'remote control']]], ['It demands', [['Ransomware', 'pay to unlock']]], ['It watches', [['Spyware', 'what you do'], ['Keylogger', 'what you type']]], ['It hides', [['Rootkit', 'deep in the system'], ['Fileless', 'only in memory']]], ['It waits', [['Logic bomb', 'for a date or event']]]];
        let o = '';
        g.forEach(([h1, list], i) => { const x = 4 + (i % 3) * 228, y = 4 + Math.floor(i / 3) * 196; o += B(x, y, 216, 184, '', 'card', { r: 16 }) + B(x, y, 216, 42, h1, i === 2 ? 'navy' : 'line', { r: 16, z: 17.5 });
          list.forEach(([n, d], j) => { const yy = list.length === 1 ? y + 80 : y + 52 + j * 64; o += B(x + 12, yy, 192, 56, n + '\n' + d, 'tint', { r: 10 }); }); });
        return SVG(680, 388, 'Malware in six groups: it spreads (virus, worm), pretends (Trojan, RAT), demands (ransomware), watches (spyware, keylogger), hides (rootkit, fileless), or waits (logic bomb).', o);
      })(),
      how: [
        'Read each heading as a question. Did it spread? Did it pretend to be something else? Did it ask for money?',
        'Inside each group, look at the difference between the two. A virus needs a person. A worm does not.',
        'Real attacks combine tricks. A Trojan may deliver ransomware, and a rootkit may hide it. Exam questions point at the one trick they care about.'
      ],
      check: ['A free game installs normally and also lets a stranger control your webcam. Which name fits best?', 'A remote access Trojan. It pretended to be useful, and it gives an attacker remote control.']
    },
    {
      id: 'onpath', title: 'An on-path attack',
      cap: 'Both sides think they are talking directly to each other.',
      svg: SVG(680, 262, 'A victim believes there is a direct path to the bank. Traffic really goes through an attacker who can read and change it.',
        B(6, 26, 150, 92, 'You', 'tint', { top: true, topPad: 58, z: 17 }) + PIC('computer', 81, 60, 'line', 1.1), B(524, 26, 150, 92, 'Your bank', 'tint', { top: true, topPad: 58, z: 17 }) + PIC('server', 599, 58, 'line', 1),
        A([[160, 56], [520, 56]], { c: 'ink2', dash: true, both: true }) + T(340, 36, 'the path you think you have', { z: 15, c: 'ink2' }),
        B(238, 146, 204, 104, 'Attacker\nreads and changes traffic', 'bad', { top: true, topPad: 48, z: 17 }) + PIC('attacker', 340, 172, 'bad', .9),
        A([[82, 122], [82, 200], [234, 200]], { c: 'bad', w: 4, both: true }) + A([[598, 122], [598, 200], [446, 200]], { c: 'bad', w: 4, both: true }) + T(160, 222, 'the real path', { z: 15, w: 650, c: 'bad' })),
      how: [
        'The dashed line is what you believe: a direct connection to your bank.',
        'The red line is what is happening. Everything passes through the attacker, who sends it on so that nothing looks broken.',
        'Encryption with a properly checked certificate defeats this. The attacker still sits in the middle but holds only scrambled data and cannot pretend to be the bank.'
      ],
      check: ['Your browser suddenly says the bank\'s certificate is not trusted. Should you click "continue anyway"?', 'No. That warning may be the only sign that someone is standing in the middle.']
    },
    {
      id: 'spray', title: 'Brute force and password spraying',
      cap: 'Brute force goes deep on one account. Spraying goes wide across many.',
      svg: (() => {
        let o = B(4, 4, 326, 296, '', 'card', { r: 18 }) + B(350, 4, 326, 296, '', 'card', { r: 18 }) + T(167, 30, 'Brute force', { w: 750, z: 18 }) + T(513, 30, 'Password spraying', { w: 750, z: 18 });
        ['Summer2026', 'Password1', 'Welcome123', '...thousands more'].forEach((p, i) => { o += B(18, 56 + i * 44, 146, 34, p, 'bad', { r: 8, z: 14.5, pad: 4, w: 600 }) + A([[166, 73 + i * 44], [226, 136 + (i - 1.5) * 9]], { c: 'bad' }); });
        o += PIC('person', 262, 128, 'line', 1.2) + T(262, 166, 'alice', { w: 700 });
        o += B(366, 114, 112, 36, 'Fall2026!', 'bad', { r: 8, z: 15, w: 600 });
        ['alice', 'bob', 'chen', 'dara'].forEach((p, i) => { o += PIC('person', 606, 74 + i * 48, 'line', .8) + T(626, 76 + i * 48, p, { a: 'start', w: 700 }) + A([[480, 132], [586, 74 + i * 48]], { c: 'bad' }); });
        o += B(18, 244, 298, 44, 'Trips the lockout quickly', 'good', { z: 16 }) + B(364, 244, 298, 44, 'One try each: no lockouts', 'bad', { z: 16 });
        return SVG(680, 306, 'Brute force: many passwords against alice. Password spraying: one password against alice, bob, chen, and dara.', o);
      })(),
      how: [
        'On the left, many passwords hit one account. After a few misses the account locks, and the attack stops.',
        'On the right, one very common password is tried on every account. Each person sees a single failed login, which looks like a typo.',
        'To catch spraying, look across **all** accounts for failures that share a source or a time.'
      ],
      check: ['The help desk sees no lockouts, but 400 users each had exactly one failed login between 2:00 and 2:10 AM. What is it?', 'Password spraying. One failure per person hides in the noise until you look at everyone together.']
    },
    {
      id: 'ddos', title: 'How an amplification attack multiplies traffic',
      svg: (() => {
        let o = PIC('attacker', 52, 140, 'bad', 1.5) + T(52, 190, 'Attacker', { w: 700 });
        [30, 110, 190, 270].forEach((y, i) => { o += B(236, y - 22, 132, 48, 'DNS server', 'tint') + A([[86, 140], [232, y + 2]], { c: 'bad', w: 2 }) + A([[370, y + 2], [532, 128 + i * 8]], { c: 'bad', w: 9, h: 20 }); });
        o += B(538, 92, 136, 96, 'Victim\nburied in replies it never asked for', 'bad', { z: 18, pad: 6 });
        o += T(4, 20, 'small requests,\nforged return address', { a: 'start', z: 15, w: 650 }) + T(470, 38, 'huge replies', { z: 15.5, w: 650 });
        return SVG(680, 306, 'An attacker sends small requests with the victim\'s address to four DNS servers. Each server sends a much larger reply to the victim.', o);
      })(),
      how: [
        'The attacker sends many small requests to ordinary servers. Each one carries a forged return address: the victim\'s.',
        'The servers do their job and answer. Their answers are much larger than the questions, and all of them go to the victim.',
        'The thin and thick arrows show the multiplication. The attacker spends a little traffic, and the victim receives a lot.'
      ],
      check: ['The victim\'s logs show traffic from thousands of real DNS servers. Are those servers the attackers?', 'No. They were tricked by the forged address. Blocking them one by one does not reach the real attacker.']
    },
    {
      id: 'sqli', title: 'SQL injection, piece by piece',
      svg: (() => {
        const cw = 9.6; // width of one typewriter letter, forced with textLength so the boxes always line up
        const line = (y, parts) => { let x = 24; return parts.map(([t, c]) => { const w = t.length * cw; if (c === 'bad') x += 6; const r = (c === 'bad' ? `<rect x="${x - 3}" y="${y - 16}" width="${w + 6}" height="32" rx="6" style="fill:var(--badbg);stroke:var(--bad);stroke-width:2"/>` : '') + `<text x="${x}" y="${y + 5}" class="m" font-size="15" textLength="${w}" style="fill:var(--${c === 'key' ? 'lineink' : 'ink'});font-weight:${c ? 700 : 450};white-space:pre">${esc(t)}</text>`; x += w + (c === 'bad' ? 6 : 0); return r; }).join(''); };
        let o = B(4, 4, 672, 92, '', 'card') + T(22, 28, 'What the programmer planned', { a: 'start', w: 750, z: 16 }) + line(66, [['SELECT * FROM users WHERE pw = ', 'key'], ['\'tulip42\'', 'data']]);
        o += B(4, 112, 672, 128, '', 'card') + T(22, 136, 'What the attacker typed', { a: 'start', w: 750, z: 16, c: 'bad' }) + line(174, [['SELECT * FROM users WHERE pw = ', 'key'], ['\''], ['\' OR \'1\'=\'1', 'bad'], ['\'']]) + T(22, 214, '"The password is blank, OR 1 equals 1." The second half is always true, so every row matches.', { a: 'start', z: 14.5, c: 'ink2' });
        o += B(4, 256, 672, 96, '', 'good') + T(22, 280, 'The fix: a parameterized query', { a: 'start', w: 750, z: 16 }) + line(314, [['SELECT * FROM users WHERE pw = ', 'key'], ['?']]) + T(396, 314, 'The input can only fill the blank.', { a: 'start', z: 14.5, c: 'ink2' });
        return SVG(680, 358, 'A normal query compares the password. The attacker\'s input adds OR 1 equals 1, which is always true. A parameterized query keeps input as data.', o);
      })(),
      how: [
        'In the first box, the word in quotes is data. The database compares it and moves on.',
        'In the second box, the attacker\'s first quote mark **ends** the data early. Everything after it is read as part of the command.',
        'In the third box, the question mark is a blank that can hold only data. Quote marks inside it have no power.'
      ],
      check: ['Would a longer password rule stop this attack?', 'No. The attacker never guesses the password. The database is tricked into skipping the check.']
    }
  ],
  videos: ['-eZs8wjjGGE', 'Su8ANmAoerU', 'nu27ovJ5rqw', '9SD6DRCKZFU', 'oIpOuTX2HRs', 'Z7OntvK--PQ', 'BoxeL5ybOXI', 'M_Af6_8JTuo', 'yRSqIGjeb7s', '-ZfbifHwEVE', 'x72hG9GvkaQ'],
  watchFor: [
    'How a worm spreads without anyone clicking',
    'What a reflection or amplification attack does',
    'How SQL injection turns input into a command',
    'The difference between spraying and brute force',
    'At least three indicators of compromise you could spot in a log'
  ],
  activity: {
    title: 'Read the evidence',
    intro: 'Break a login page and fix it, then work through real-looking logs.',
    parts: [
      {
        kind: 'custom', title: 'SQL injection lab',
        intro: 'This pretend login page puts whatever you type straight into its database command. Get in without knowing a password, then switch on the fix and try the same thing. Nothing here touches a real database.',
        render(done) {
          const users = [{ name: 'admin', password: 'x7#Lq90p' }, { name: 'maria', password: 'tulip42' }, { name: 'devon', password: 'Orbit!88' }];
          let safe = false; const seen = new Set();
          const u = h('input', { type: 'text', value: 'admin', autocomplete: 'off', spellcheck: 'false' }), pw = h('input', { type: 'text', value: '', autocomplete: 'off', spellcheck: 'false' });
          const code = h('pre', { class: 'log', style: 'white-space:pre-wrap' }), out = h('div', { role: 'status' });
          const query = () => `SELECT name FROM users WHERE name = '${u.value}' AND password = '${pw.value}'`;
          // A tiny reader for the WHERE part: quoted text, numbers, names, =, AND, OR, brackets, and -- comments.
          function rows(where) {
            const toks = []; let s = where.replace(/--.*$/, '');
            while ((s = s.trimStart())) { const m = s.match(/^('[^']*'|\d+|\w+|=|\(|\))/); if (!m) throw Error('syntax'); toks.push(m[0]); s = s.slice(m[0].length); }
            return users.filter(row => {
              let i = 0;
              const val = () => { const t = toks[i++]; if (t === undefined || /^(=|\(|\)|and|or)$/i.test(t)) throw Error('syntax'); if (t[0] === "'") return t.slice(1, -1); if (/^\d/.test(t)) return t; if (t in row) return row[t]; throw Error('syntax'); };
              const cmp = () => { if (toks[i] === '(') { i++; const v = or(); if (toks[i++] !== ')') throw Error('syntax'); return v; } const a = val(); if (toks[i] !== '=') return a === '1'; i++; return a === val(); };
              const and = () => { let v = cmp(); while (/^and$/i.test(toks[i] || '')) { i++; v = cmp() && v; } return v; };
              const or = () => { let v = and(); while (/^or$/i.test(toks[i] || '')) { i++; v = and() || v; } return v; };
              const r = or(); if (i < toks.length) throw Error('syntax'); return r;
            });
          }
          const draw = () => { fill(code, safe ? `SELECT name FROM users WHERE name = ? AND password = ?\n  1st blank: ${u.value || '(empty)'}\n  2nd blank: ${pw.value || '(empty)'}` : query()); };
          [u, pw].forEach(i => i.addEventListener('input', () => { draw(); fill(out); }));
          const go = () => {
            const attack = /'/.test(u.value + pw.value); let hit = [], err = false;
            if (safe) hit = users.filter(r => r.name === u.value && r.password === pw.value);
            else try { hit = rows(query().split('WHERE ')[1]); } catch (e) { err = true; }
            const broke = hit.length && attack;
            fill(out, h('div', { class: 'fb ' + (broke || err ? 'no' : 'ok') }, h('b', { class: 'h' }, err ? 'Database error: syntax problem near your input' : broke ? `Signed in as ${hit[0].name}. ${plural(hit.length, 'row')} matched.` : hit.length ? `Welcome, ${hit[0].name}` : 'Wrong username or password'),
              h('p', {}, err ? 'Your quote mark changed the command. An attacker sees this error and knows the page is vulnerable. Balance the quotes and try again.' : broke ? 'You never knew the password. Your input became part of the command.' : hit.length ? 'That is a normal sign-in with the right password.' : safe && attack ? 'The same input is now just a strange-looking password. The attack is dead.' : 'The page works as planned for normal input.')));
            if (broke) seen.add('in'); if (safe && attack && !hit.length) seen.add('fixed');
            if (seen.size === 2) done('You broke in, then closed the hole.');
          };
          draw();
          return h('div', { class: 'panel' }, chipRow('How is the page written?', [{ t: 'Builds the command from your text', v: false }, { t: 'Parameterized query', v: true }], v => { safe = v; draw(); fill(out); }, false),
            h('form', { class: 'fields', style: 'margin-top:20px', onsubmit: e => { e.preventDefault(); go(); } }, h('label', { style: 'flex:1 1 200px' }, 'Username', u), h('label', { style: 'flex:1 1 200px' }, 'Password', pw), h('button', { class: 'btn', type: 'submit' }, 'Sign in')),
            h('p', { style: 'margin-top:18px;font-weight:650' }, 'What the database receives'), code, out,
            h('details', { class: 'ask' }, h('summary', {}, 'Need a hint?'), h('p', { html: inline("Leave ~admin~ as the username and type ~' OR '1'='1~ in the password box. Another way is to use the username ~admin' --~ with any password, because two dashes turn the rest of the command into a comment.") })));
        }
      },
      {
        kind: 'cases', title: 'What does the log show?', n: 8,
        cases: [
          { scene: 'Overnight sign-in log for a university.', ex: '02:01:07 LOGIN FAILED user=aortiz   src=203.0.113.52\n02:01:39 LOGIN FAILED user=bchen    src=203.0.113.52\n02:02:11 LOGIN FAILED user=cdavis   src=203.0.113.52\n02:02:43 LOGIN FAILED user=dkim     src=203.0.113.52\n   ... 380 more users, one failure each ...\n05:26:15 LOGIN OK     user=rpatel   src=203.0.113.52', q: 'What attack is this?', a: ['Password spraying, and one account was compromised', 'Brute force against one account', 'MFA fatigue', 'A user who forgot a password'], why: 'One source, many users, one attempt each, evenly spaced to avoid lockouts. The last line is the urgent part: rpatel\'s password worked.' },
          { scene: 'Endpoint alert from an office laptop.', ex: 'parent:  WINWORD.EXE  (invoice_0419.docm)\nchild:   powershell.exe -NoProfile -WindowStyle Hidden -EncodedCommand SQBFAFgA...\nnetwork: powershell.exe -> 198.51.100.23:443\nnew files written to disk: none', q: 'What is happening?', a: ['Fileless malware launched by a document macro', 'A worm spreading by itself', 'A normal Word update', 'A hardware keylogger'], why: 'Word should not start a hidden, encoded PowerShell command. No file was written, so a file scanner would miss it. The odd parent and child pair is the clue.' },
          { scene: 'Sign-in records for one employee.', ex: '08:02 LOGIN OK user=tgreen  city=Denver, US      device=LT-2291\n08:21 LOGIN OK user=tgreen  city=Bucharest, RO   device=unknown\n08:22 MAIL RULE CREATED user=tgreen "forward all to archive@example.net"', q: 'Which indicator matters most here?', a: ['Impossible travel, followed by a suspicious mail rule', 'Account lockout', 'Excessive resource use', 'Missing logs'], why: 'Nobody goes from Colorado to Romania in 19 minutes. The new forwarding rule shows the intruder is already copying mail.' },
          { scene: 'Events on a file server, all within two minutes.', ex: '11:40:02 process: vssadmin delete shadows /all /quiet\n11:40:10 RENAME budget.xlsx   -> budget.xlsx.locked\n11:40:10 RENAME payroll.docx  -> payroll.docx.locked\n   ... 18,204 more renames ...\n11:41:55 CREATE HOW_TO_RECOVER.txt', q: 'What should you do first?', a: ['Disconnect the server from the network', 'Pay the ransom before the deadline', 'Reboot the server', 'Delete the note so users do not worry'], why: 'This is ransomware. The first line deletes the built-in recovery copies. Isolating the server stops it from reaching other shares. Rebooting can destroy evidence in memory.' },
          { scene: 'DNS queries from one workstation.', ex: '10.4.8.77  A?  4d5a90000300000004000000ffff.x1.badcdn.example\n10.4.8.77  A?  b8000000000000004000000000.x2.badcdn.example\n10.4.8.77  A?  0e1fba0e00b409cd21b8014ccd.x3.badcdn.example\n   ... 9,600 similar queries this hour ...', q: 'What is the best explanation?', a: ['Data is being smuggled out through DNS tunneling', 'The DNS server is overloaded', 'The user is browsing many websites', 'DNSSEC is checking signatures'], why: 'Thousands of long, random-looking names under one domain are chunks of data, each hidden inside a lookup.' },
          { scene: 'A line from a web server\'s access log.', ex: '198.51.100.8 "GET /download?file=../../../../etc/passwd HTTP/1.1" 200 1874', q: 'What happened, and did it work?', a: ['Directory traversal, and it worked', 'Directory traversal, and it was blocked', 'SQL injection, and it worked', 'Cross-site scripting, and it was blocked'], why: 'The ../ parts climb out of the website folder. Status 200 with 1,874 bytes means the server sent the file. A blocked attempt would show 400, 403, or 404.' },
          { scene: 'The ARP table on a user\'s laptop. The router is 192.168.1.1.', ex: 'Internet Address    Physical Address\n192.168.1.1         3c-52-82-aa-10-9f\n192.168.1.23        b4-2e-99-01-77-c2\n192.168.1.66        3c-52-82-aa-10-9f', q: 'What does this suggest?', a: ['ARP poisoning: 192.168.1.66 is posing as the router', 'A DDoS attack against the laptop', 'The router has two IP addresses by design', 'A rogue DHCP server'], why: 'Two IP addresses share one hardware address. The device at .66 has told the laptop that it is the router, which puts it on the path of all traffic.' },
          { scene: 'Firewall summary for one hour inside the company.', ex: 'src=10.1.7.14  dst=10.1.0.0/16  port=445  connections=61,022\nsrc=10.1.7.90  dst=10.1.0.0/16  port=445  connections=58,410   (started 6 min later)\nsrc=10.1.9.31  dst=10.1.0.0/16  port=445  connections=57,980   (started 9 min later)', q: 'Which type of malware behaves like this?', a: ['A worm', 'A Trojan', 'Adware', 'A logic bomb'], why: 'Each infected machine starts scanning every other machine without any user action, and new machines join within minutes. That is self-spreading behavior.' },
          { scene: 'Phone notification history for an employee.', ex: '01:12 Approve sign-in?  Denied\n01:13 Approve sign-in?  Denied\n01:13 Approve sign-in?  Denied\n   ... 41 more ...\n01:58 Approve sign-in?  APPROVED', q: 'What does the first denial already tell you?', a: ['The attacker has the employee\'s password', 'The phone was stolen', 'The MFA system is broken', 'The account was locked'], why: 'The prompt appears only after the right password is entered. This is MFA fatigue. The password must be changed, and number matching or passkeys would prevent a repeat.' },
          { scene: 'Security log on a server. An administrator says "the log looks short today."', ex: '03:10:44 LOGIN OK user=svc-backup src=10.2.2.9\n03:11:20 EVENT 1102 The audit log was cleared. user=svc-backup\n07:58:03 LOGIN OK user=mlopez src=10.2.4.15', q: 'Why is this serious?', a: ['Someone cleared the log to hide their tracks', 'The disk is full, so logs were trimmed', 'Backups normally clear security logs', 'The clock is wrong on the server'], why: 'Log manipulation is an indicator of compromise. A backup account has no reason to clear the audit log at 3 AM. Copies sent to a central log server would show what was erased.' }
        ]
      },
      {
        kind: 'sort', title: 'Which con is it?', n: 9,
        ask: [{ label: 'Name the attack on the person', opts: ['Phishing', 'Spear phishing', 'Whaling', 'Smishing', 'Vishing', 'Quishing', 'Tailgating', 'Shoulder surfing', 'Skimming'] }],
        cards: [
          ['Ten thousand people get the same email: "Your mailbox is full. Sign in to keep it."', 'Phishing', 'Sent to everyone, tailored to no one.'],
          ['An email to one accountant mentions her manager, a real vendor, and an invoice number.', 'Spear phishing', 'The details were researched for one target.'],
          ['A fake court summons is emailed to the chief executive.', 'Whaling', 'It targets a top executive, the "big fish."'],
          ['"Unpaid toll: $4.15. Pay now to avoid a fine," says a text.', 'Smishing', 'Phishing that arrives by SMS.'],
          ['A caller says he is from Microsoft and needs remote access to remove a virus.', 'Vishing', 'Phishing by voice.'],
          ['A flyer on campus offers free tickets if you scan the code and sign in.', 'Quishing', 'The bait is a QR code.'],
          ['A woman carrying a stack of boxes slips in behind an employee before the door closes.', 'Tailgating', 'She follows an authorized person without permission.'],
          ['On a train, the person behind you watches you type your laptop PIN.', 'Shoulder surfing', 'No technology is needed.'],
          ['A thin plastic reader is glued over the card slot of a gas pump.', 'Skimming', 'A hidden device copies card data.'],
          ['A voicemail in the finance chief\'s voice asks a clerk to call back about an urgent transfer.', 'Vishing', 'It is a voice attack. The voice may even be a deepfake.']
        ]
      }
    ]
  },
  terms: [
    ['Ransomware', 'Malware that locks files and demands payment, often after stealing them.'],
    ['Trojan', 'Malware that pretends to be useful software.'],
    ['Worm', 'Malware that spreads across a network by itself.'],
    ['Virus', 'Malware that attaches to a file and spreads when someone runs it.'],
    ['Rootkit', 'Malware that hides deep in the system along with other malware.'],
    ['Logic bomb', 'Code that waits for a date or an event before doing damage.'],
    ['Fileless malware', 'Malware that runs in memory with built-in tools and leaves no file to scan.'],
    ['Keylogger', 'Software or a device that records what you type.'],
    ['Spear phishing', 'Phishing written for a specific person or group.'],
    ['Whaling', 'Spear phishing aimed at executives.'],
    ['Vishing', 'Phishing by voice call.'],
    ['Tailgating', 'Following an authorized person through a secure door.'],
    ['DDoS', 'Many machines flooding a target so that real users cannot reach it.'],
    ['On-path attack', 'An attacker sits between two parties to read or change their traffic.'],
    ['DNS cache poisoning', 'Planting false DNS records so a correct name leads to the wrong place.'],
    ['SQL injection', 'Typing database commands into an input box that a program then runs.'],
    ['Cross-site scripting (XSS)', 'Planting a script in a web page that runs in other users\' browsers.'],
    ['Buffer overflow', 'Sending more data than a program has room for, overwriting memory.'],
    ['Privilege escalation', 'Gaining more rights than you were given.'],
    ['CSRF', 'Tricking a signed-in user\'s browser into sending an unwanted request.'],
    ['SSRF', 'Tricking a server into making requests to internal systems.'],
    ['Directory traversal', 'Using ../ paths to reach files outside the website\'s folder.'],
    ['Password spraying', 'Trying one common password against many accounts.'],
    ['Credential stuffing', 'Trying username and password pairs leaked from another site.'],
    ['Pass-the-hash', 'Signing in with a stolen password hash without cracking it.'],
    ['MFA fatigue', 'Flooding a user with approval prompts until they accept one.'],
    ['Indicator of compromise (IoC)', 'Evidence that an attack happened or is happening.'],
    ['Impossible travel', 'One account signing in from two places too far apart for the time between.']
  ],
  quiz: [
    {
      q: 'A program quietly checks each day whether "jsmith" still exists in the employee directory. When the account is deleted, it wipes three servers. What is it?',
      a: ['Logic bomb', 'Worm', 'Rootkit', 'Ransomware'],
      why: 'It waited for an event, the deletion of an account, and then did damage. This is a classic insider attack.'
    },
    {
      q: 'What does this log most likely show?',
      ex: '14:02:11 LOGIN FAILED user=admin src=192.0.2.44 (attempt 1)\n14:02:11 LOGIN FAILED user=admin src=192.0.2.44 (attempt 2)\n14:02:12 LOGIN FAILED user=admin src=192.0.2.44 (attempt 3)\n   ... 4,117 more attempts in 9 minutes ...',
      a: ['Brute force', 'Password spraying', 'Pass-the-hash', 'Impossible travel'],
      why: 'Thousands of guesses against one account in minutes is brute force. Spraying would show many usernames with only a few tries each.'
    },
    {
      q: 'Visitors to a forum report that reading one post makes their browsers send their session cookies to a strange address. Which attack was used on the forum?',
      a: ['Cross-site scripting', 'SQL injection', 'Directory traversal', 'Buffer overflow'],
      why: 'A script planted in the post runs in every reader\'s browser. SQL injection would target the forum\'s database instead of its readers.'
    },
    {
      q: 'Which clue points to a rootkit?',
      a: ['A scan from a clean USB drive finds processes that the computer hides', 'A pop-up ad for the same store appears every few minutes while browsing', 'A user gets 40 sign-in approval requests on a phone in one evening', 'Every file has a new extension, and a ransom note is on the desktop'],
      why: 'A rootkit makes the infected system lie about what is running. Checking from outside that system reveals the difference.'
    },
    {
      q: 'A finance clerk joins a video call where the "CFO" asks for an urgent transfer. The real CFO was on a plane. What was used?',
      a: ['A deepfake', 'A watering hole', 'Shoulder surfing', 'Skimming'],
      why: 'AI-generated video or voice can copy a real person. The best defense is to confirm unusual payments through a second, known channel.'
    },
    {
      q: 'Which **two** changes make SQL injection much harder?', n: 2,
      a: ['Using parameterized queries', 'Validating input on the server', 'Requiring longer passwords', 'Hiding the login page from search engines'],
      why: 'Parameterized queries keep input as data, and validation rejects what does not belong. Password rules do not matter, because the attack skips the password check.'
    }
  ],
  exam: [
    {
      q: 'A user signs in to a bank in one tab and opens a malicious page in another. The page causes the browser to submit a transfer request, and the bank accepts it because the user is signed in. Which attack is this?',
      a: ['Cross-site request forgery', 'Server-side request forgery', 'Cross-site scripting', 'Session replay'],
      why: 'CSRF abuses the trust a site has in the user\'s browser. SSRF would make a server send the request, and XSS would run a script inside the bank\'s own page.'
    },
    {
      q: 'An attacker who controls a standard user account finds a flaw that lets the account run commands as administrator. What is this called?',
      a: ['Vertical privilege escalation', 'Horizontal privilege escalation', 'Pass-the-hash', 'User enumeration'],
      why: 'Moving up from user to administrator is vertical. Horizontal means reaching another user\'s data at the same level.'
    },
    {
      q: 'A website replies "No such user" for some names and "Incorrect password" for others. What does this allow, and how is it fixed?',
      a: ['User enumeration. Show the same message in both cases.', 'Password spraying. Lock accounts forever after one failure.', 'SQL injection. Encrypt the database.', 'CSRF. Add a longer password rule.'],
      why: 'The two messages reveal which usernames are real. Identical messages and response times remove the clue.'
    },
    {
      q: 'Leaked username and password pairs from a gaming site are tried on a store\'s login page. About 2 percent of them work. Which attack is this?',
      a: ['Credential stuffing', 'Dictionary attack', 'Pass-the-hash', 'Rainbow table attack'],
      why: 'Each pair is real and came from another site, so it works wherever people reused a password. A dictionary attack guesses likely words.'
    },
    {
      q: 'Match each log clue to the attack.',
      match: [['Two IP addresses share one MAC address, and one of them is the gateway', 'ARP poisoning'], ['Requests contain ../../../', 'Directory traversal'], ['Large DNS replies that nobody requested', 'Amplification DDoS'], ['A clerk\'s Word document starts PowerShell with encoded text', 'Fileless malware']],
      extra: ['Password spraying'],
      why: 'Shared hardware addresses reveal ARP poisoning, ../ climbs out of folders, unrequested replies are reflected traffic, and Word starting encoded PowerShell is a memory-only attack.'
    },
    {
      q: 'Users type the correct address of their bank but reach a fake site. Only people who use the company\'s DNS server are affected. What is the most likely cause?',
      a: ['DNS cache poisoning on the company server', 'Typosquatting by someone who bought a similar name', 'A DDoS attack on the bank\'s web servers', 'Smishing messages sent to the employees\' phones'],
      why: 'The name was typed correctly, but the answer was wrong for everyone who shares one resolver. That points to false records in its cache. Typosquatting relies on people mistyping the name.'
    }
  ]
});
