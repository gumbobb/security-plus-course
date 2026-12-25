lesson({
  id: '5.6',
  title: 'Security awareness',
  short: 'Awareness',
  objective: 'Given a scenario, apply security awareness concepts to improve organizational security.',
  mins: 12,
  big: 'Many attacks begin with a person who is busy, helpful, or in a hurry. Training can change that, but one long slideshow a year cannot. In this last stop, you learn how to teach security so that people really act differently, and how to measure whether it worked.',
  goals: [
    'Match a person and a situation with the right kind of training',
    'Spot a dangerous message, and know what to do with it',
    'Verify a strange request through a second channel',
    'Measure whether an awareness program works'
  ],
  read: `
## The goal is a habit, not a certificate

A good awareness program changes what people *do*. It teaches a little, lets people practice, measures the result, and helps those who struggled. Then it starts again.

[[fig:loop]]

## Four moments to teach

[[fig:when]]

: Initial (onboarding) | Before or on the first day: the rules, the acceptable use policy, and how to report a problem.
: Ongoing | A few minutes, many times a year, with examples of current scams.
: Targeted | Extra training for the people whom attackers like most: finance, administrators, executives.
: Corrective | A short, private lesson after a mistake. The goal is to coach, not to embarrass.

There are several ways to deliver it. A **learning management system (LMS)** assigns courses and tracks who finished. A **self-service portal** offers videos and tip sheets at any time. **One-to-one** coaching suits high-risk roles and corrective lessons. **One-to-many** means presentations, webinars, and staff meetings.

## What to teach

: Social engineering | Phishing by email, smishing by text message, vishing by phone, quishing by QR code, and people who pretend to be someone else.
: Business email compromise (BEC) | A message that seems to come from the boss or a vendor and asks for money, gift cards, or new bank details.
: Passwords and MFA | Long, unique passphrases and a password manager. Never approve a sign-in that you did not start.
: Remote and hybrid work | Secure home Wi-Fi, the VPN, a locked screen, and privacy in a café.
: Bring your own device | What the company requires on a personal phone.
: Removable media and cables | Never plug in a USB drive that you found, or a charging cable that is not yours.
: Situational awareness | Notice who follows you through the door, and who looks at your screen.
: Operational security (OPSEC) | Think about what small public details tell an attacker.
: Emerging topics | Deepfake voices and video, phishing written by AI, and the safe use of AI tools.

[[fig:photo]]

## One habit that beats most scams

You do not have to recognize every trick. You need one habit for every strange request.

[[fig:verify]]

:::tip Exam tip
When a message asks for money, a password, or a change of bank details, the best answer is to **verify through a second channel that you already trust**, such as the phone number on file. Never use the number or the link in the message. And **report** the message. Do not just delete it.
:::

:::mix Easy to mix up
**Smishing** comes by text message (SMS). **Vishing** comes by voice. **Quishing** comes by QR code. **Whaling** is about the target: a "big fish," such as an executive.
:::

## Is it working?

The best way to find out is to send a harmless fake phish and see what people do.

[[fig:metrics]]

: Click rate | How many people fell for the test. It should go **down**.
: Report rate | How many people told the security team. It should go **up**. This is the better sign, because one early report protects everybody.
: Time to report | How long until the first person says something. Minutes are good.
: Completion | Who finished the course. Necessary, but it proves only that people clicked "Next."

Managers get a short report that shows the trend and which departments need help. Some companies also use **personnel behavior risk scoring**: a number that rises when someone clicks on bad links or breaks rules again and again. It helps to focus the training. It must also be fair and respect privacy.

:::case Two companies, one click
At the first company, people who click are named in a meeting. The next time someone clicks, they are ashamed, and they say nothing for two days. At the second company, everyone who reports gets a thank-you. Someone clicks, calls the help desk within three minutes, and the password is changed before it can be used. Both companies had a click. Only one had a breach.
:::

:::why Why this matters
Technology cannot catch everything. A person who stops, thinks, and reports can end an attack in minutes. If you teach, train, or help other people, you already have the most important skill in this section: you build habits, measure progress, and try again.
:::
`,
  figs: [
    {
      id: 'loop', title: 'A program that never really ends',
      svg: (() => {
        return SVG(682, 312, 'Teach, practice, measure, and coach form a loop around a habit.',
          PATH('M341 60 A 200 100 0 0 1 541 156', { s: 'var(--line)', w: 5 }) + PATH('M541 156 A 200 100 0 0 1 341 252', { s: 'var(--line)', w: 5 }) + PATH('M341 252 A 200 100 0 0 1 141 156', { s: 'var(--line)', w: 5 }) + PATH('M141 156 A 200 100 0 0 1 341 60', { s: 'var(--line)', w: 5 }),
          B(231, 4, 220, 78, 'Teach\nA three-minute lesson', 'line', { z: 19, s: 15.5 }), B(458, 116, 220, 78, 'Practice\nA harmless test phish', 'line', { z: 19, s: 15.5 }), B(231, 230, 220, 78, 'Measure\nWho reported it?', 'line', { z: 19, s: 15.5 }), B(4, 116, 220, 78, 'Coach\nHelp those who struggled', 'line', { z: 19, s: 15.5 }),
          A([[484, 87], [499, 96]], { c: 'stroke', h: 17 }), A([[498, 217], [483, 226]], { c: 'stroke', h: 17 }), A([[198, 226], [183, 217]], { c: 'stroke', h: 17 }), A([[184, 95], [199, 86]], { c: 'stroke', h: 17 }),
          T(341, 146, 'The result:', { z: 16, c: 'ink2' }) + T(341, 172, 'a habit', { z: 22, w: 780 }));
      })(),
      how: [
        'Start at the top and go to the right.',
        'Practice comes right after teaching, while people still remember.',
        'Measuring is not the end. The results decide who gets coaching and what the next lesson is about.'
      ],
      check: ['A company teaches the same slides every January and never tests anyone. Which steps of the loop are missing?', 'Practice, measure, and coach. Nobody knows whether the slides changed anything.']
    },
    {
      id: 'when', title: 'One employee, one year, four kinds of training',
      svg: (() => {
        const x = i => 40 + i * 54.5; let o = LN(x(0), 118, x(11), 118, { c: 'stroke', w: 7 });
        for (let i = 0; i < 12; i++) o += `<circle cx="${x(i)}" cy="118" r="${[0, 5, 9].includes(i) ? 13 : 7}" style="fill:${[0, 5, 9].includes(i) ? 'var(--fill)' : 'var(--card)'};stroke:var(--line);stroke-width:4"/>`;
        [[0, 'First day', 'Initial', 'The rules, and how to report', 4], [5, 'Moves to finance', 'Targeted', 'How to spot a fake invoice', 217], [9, 'Clicks a test phish', 'Corrective', 'Five minutes, in private', 458]].forEach(([i, e, t, d, bx]) => { o += B(bx, 4, 200, 72, `${t}\n${d}`, 'line', { z: 18, s: 15 }) + LN(x(i), 78, x(i), 104, { c: 'ink', w: 2.5 }) + T(i ? x(i) : 26, 150, e, { a: i ? 'middle' : 'start', z: 15.5, w: 650 }); });
        o += B(40, 178, 622, 48, 'Ongoing: a few minutes every month, for everyone', 'tint', { z: 17 });
        [1, 3, 7, 11].forEach(i => { o += LN(x(i), 128, x(i), 176, { c: 'rule', w: 2.5 }); });
        return SVG(682, 230, 'Initial training on the first day, targeted training after a move to finance, corrective training after a click, and ongoing training every month.', o);
      })(),
      how: [
        'The line is one year. Each dot is a month.',
        'The small dots are **ongoing** training: short and regular.',
        'The large dots are events. A new job, a riskier role, and a mistake each call for a different kind of training.'
      ],
      check: ['An executive assistant is promoted and can now approve payments. Which training is due?', 'Targeted training, for example about fake invoices and messages that pretend to come from the boss. The risk of the role has changed.']
    },
    {
      id: 'photo', title: 'One friendly photo, five leaks',
      cap: 'Posted with the words "First day at my new job!"',
      svg: SVG(682, 376, 'A drawing of a selfie at a desk. It shows a badge, a sticky note with a password, a screen with a program name, a whiteboard with a date for a VPN change, and a building outside the window.',
        `<rect x="4" y="4" width="674" height="368" rx="16" style="fill:var(--card);stroke:var(--rule);stroke-width:2"/><path d="M5 304h672v52a15 15 0 0 1-15 15H20a15 15 0 0 1-15-15z" style="fill:var(--tint)"/>` + LN(5, 304, 677, 304, { c: 'stroke', w: 3 }),
        B(32, 34, 156, 134, '', 'tint', { r: 6, sw: 4 }) + LN(110, 36, 110, 166, { c: 'stroke', w: 3 }) + LN(34, 101, 186, 101, { c: 'stroke', w: 3 }) + PIC('building', 72, 120, 'ink2', 1.8) + PIC('cloud', 150, 68, 'white', .9),
        B(226, 30, 196, 106, '', 'plain') + `<rect x="226" y="30" width="196" height="106" rx="6" style="fill:var(--bg);stroke:var(--ink2);stroke-width:4"/>` + T(242, 58, 'Friday 6 PM:', { a: 'start', z: 17, w: 650 }) + T(242, 84, 'new VPN!', { a: 'start', z: 17, w: 650 }) + T(242, 112, 'Backup key: Lee', { a: 'start', z: 15 }),
        PIC('person', 316, 262, 'line', 4.1), `<rect x="292" y="258" width="50" height="38" rx="5" style="fill:#fff;stroke:#0a1838;stroke-width:2.5"/><rect x="298" y="264" width="14" height="18" rx="3" style="fill:#0a1838"/>` + LN(318, 270, 336, 270, { c: '#0a1838', w: 3 }) + LN(318, 279, 332, 279, { c: '#0a1838', w: 3 }),
        `<rect x="462" y="150" width="184" height="124" rx="8" style="fill:#0a1838;stroke:var(--ink2);stroke-width:4"/><rect x="540" y="274" width="28" height="30" style="fill:var(--ink2)"/>` + T(554, 186, 'PayTrack 4.2', { z: 18, w: 700, c: 'white' }) + LN(486, 210, 622, 210, { c: '#4a63a8', w: 4 }) + LN(486, 226, 590, 226, { c: '#4a63a8', w: 4 }),
        `<g transform="rotate(-6 600 252)"><rect x="560" y="236" width="92" height="50" rx="3" style="fill:#fff;stroke:#0a1838;stroke-width:2"/>` + T(606, 254, 'password:', { z: 14.5, c: '#0a1838' }) + T(606, 272, 'Tiger88', { z: 14.5, w: 700, c: '#0a1838' }) + '</g>',
        LN(246, 262, 290, 274, { c: 'ink', w: 2.5 }) + NUM(236, 258, 1) + NUM(668 - 8, 226, 2) + NUM(462, 150, 3) + NUM(422, 30, 4) + NUM(188, 34, 5)),
      how: [
        '**The badge.** Its design is easy to copy, and the name is easy to read.',
        '**The sticky note.** A password in plain sight.',
        '**The screen.** It shows which software the company uses, and even the version, so an attacker knows which flaws to look for.',
        '**The whiteboard.** It says when the VPN will change, which is a perfect day for a fake "VPN update" email.',
        '**The window.** It gives away where the office is.'
      ],
      check: ['Should the company forbid all photos?', 'Usually not. A better rule is to take photos in front of a plain wall, with the badge off, and to look at the background before you post.']
    },
    {
      id: 'verify', title: 'Stop, check, report',
      svg: SVG(682, 250, 'A message asks for money, a password, or a secret. Stop. Check with a phone number that you already have. If it is real, go ahead. If it is fake, report it.',
        B(4, 62, 158, 126, 'A strange request\nmoney, a password, or a big hurry', 'bad', { z: 17, s: 15 }), A([[164, 125], [186, 125]], { c: 'ink' }),
        B(190, 62, 136, 126, 'Stop\nDo not click, reply, or pay.', 'line', { z: 20, s: 15 }), A([[328, 125], [350, 125]], { c: 'ink' }),
        B(354, 62, 150, 126, 'Check\nCall a number that you already have.', 'line', { z: 20, s: 15 }),
        A([[506, 100], [526, 100], [526, 44], [546, 44]], { c: 'ink' }), A([[506, 150], [526, 150], [526, 206], [546, 206]], { c: 'ink' }),
        B(550, 4, 128, 80, 'It is real\nGo ahead.', 'good', { z: 17, s: 15 }), B(550, 166, 128, 80, 'It is fake\nReport it.', 'line', { z: 17, s: 15 })),
      how: [
        'The red box lists the warning signs. You do not need to be sure that it is a scam.',
        'The important word in the third box is **already**. The number in the message belongs to whoever sent the message.',
        'Both endings are good. If it was real, you lost two minutes.'
      ],
      check: ['Your manager\'s voice on the phone asks you to buy gift cards at once. It really sounds like your manager. What do you do?', 'Hang up and call your manager on the number that you already have. A voice can be copied with AI, so a familiar voice proves nothing.']
    },
    {
      id: 'metrics', title: 'What success looks like',
      cap: 'Example numbers from four test emails in one year.',
      svg: (() => {
        const click = [27, 19, 11, 6], rep = [9, 22, 41, 58], x = i => 74 + i * 140, y = v => 236 - v * 3.5; let o = '';
        [0, 20, 40, 60].forEach(v => { o += LN(54, y(v), 514, y(v), { c: 'rule', w: 1.5 }) + T(46, y(v), v + '%', { a: 'end', z: 15, c: 'ink2', v: 'mid' }); });
        ['January', 'April', 'July', 'October'].forEach((t, i) => { o += T(x(i), 262, t, { z: 15, c: 'ink2' }); });
        const line = (d, ink) => `<polyline points="${d.map((v, i) => `${x(i)},${y(v)}`).join(' ')}" style="fill:none;stroke:${ink};stroke-width:3.5;stroke-linejoin:round"/>` + d.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="6.5" style="fill:${ink};stroke:var(--soft);stroke-width:2.5"/>`).join('');
        o += line(click, 'var(--ink2)') + line(rep, 'var(--line)');
        o += T(74, y(27) - 20, '27%', { z: 15.5, w: 700 }) + T(74, y(9) + 18, '9%', { z: 15.5, w: 700 });
        o += `<circle cx="530" cy="${y(58)}" r="6" style="fill:var(--line)"/>` + T(544, y(58), '58% reported it', { a: 'start', z: 16, w: 700, v: 'mid' }) + `<circle cx="530" cy="${y(6)}" r="6" style="fill:var(--ink2)"/>` + T(544, y(6), '6% clicked', { a: 'start', z: 16, w: 700, v: 'mid' });
        return SVG(682, 278, 'Example: from January to October, the share of staff who clicked falls from 27 to 6 percent, and the share who reported rises from 9 to 58 percent.', o);
      })(),
      how: [
        'The gray line shows the people who clicked. It goes down.',
        'The colored line shows the people who reported the message. It goes up.',
        'In January, a real attack would probably have gone unnoticed for hours. In October, someone would have reported it within minutes.'
      ],
      check: ['Only one line may be on the manager\'s slide. Which one do you choose?', 'The report rate. Somebody will always click. What protects the company is that somebody else reports it quickly.']
    }
  ],
  videos: ['W_Npxwk4fbI', 'WQRZMMLUkGE', 'gWGhUdHItto', 'RVF6NVnJvd8'],
  watchFor: [
    'How a phishing campaign inside a company works, and what happens to the results',
    'Why training should happen before someone gets access',
    'Why a QR code can slip past an email filter',
    'Which small details give a fake message away'
  ],
  activity: {
    title: 'Build a team that notices',
    intro: 'You run the awareness program at Cedar Valley, a small clinic. Start by taking your own test.',
    parts: [
      {
        kind: 'custom', title: 'Fine, or report it?',
        intro: 'You are Sam Lin at Cedar Valley. The clinic\'s real address ends in **@cedarvalley.example**. Read each message and decide. Select a link to see where it really goes, just as you would hold the mouse over it on a computer.',
        render(done) {
          const M = shuffle([
            { from: 'IT Help Desk', addr: 'helpdesk@cedar-valley-it.example', sub: 'Your password expires today', body: ['Your password expires in 2 hours. You will lose access to all patient files.', 'Keep your current password here:'], link: ['portal.cedarvalley.example/password', 'cedar-valley-it.example/keep-password'], bad: 1, why: ['The sender\'s domain is almost right, but it is not the clinic\'s domain.', 'The link shows one address and goes to another.', 'A two-hour limit is there to stop you from thinking.'] },
            { from: 'Dr. Alan Reyes', addr: 'dr.alan.reyes@freemail.example', sub: 'Quick favor', body: ['Are you at your desk? I am in a meeting and cannot talk.', 'I need five $100 gift cards for our patients. Scratch off the codes, and send me photos. Please keep this between us.'], bad: 1, why: ['A private address instead of the clinic\'s address.', 'Gift cards, secrecy, and "I cannot talk" are the usual signs of business email compromise.', 'Call Dr. Reyes on the number that you already have.'] },
            { from: 'Bright Dental Supply', addr: 'billing@brightdental.example', sub: 'New bank details', body: ['Hello Sam, we have changed banks. Please send all future payments to the account in the attached letter.', 'Thank you for your business!'], file: 'new_account.pdf', bad: 1, why: ['The address is the vendor\'s real one. But if the vendor\'s mailbox was hacked, the message would look exactly like this.', 'Any change of bank details must be confirmed by phone, with the number that you already have on file.'] },
            { from: 'Parcel Center', addr: 'notice@parcel-center.example', sub: 'We could not deliver your package', body: ['A fee of $1.99 is due. Scan the code with your phone to pay.', '[QR code]'], bad: 1, why: ['You did not expect a package, and the message does not say who sent it.', 'A QR code hides the address and moves you to your phone, where the clinic\'s filters do not protect you. This is quishing.'] },
            { from: 'Sign-in service', addr: 'Six messages on your phone, 11:48 PM', sub: 'Approve sign-in?', body: ['Someone is signing in to your account from another city. Approve or deny?', 'A moment later, a text message says: "This is IT. We are testing the system. Please press Approve."'], bad: 1, why: ['You are not signing in, so somebody else has your password.', 'IT never asks you to approve a sign-in. Deny it, report it, and change your password.'] },
            { from: 'Human Resources', addr: 'hr@cedarvalley.example', sub: 'Benefits enrollment starts Monday', body: ['You can change your health plan from Monday until the 15th.', 'Sign in to the benefits portal the way you always do. For your safety, we do not send links.'], bad: 0, why: ['The address is right, nothing is urgent, and it asks you to use the way that you already know. This is how a good company writes.'] },
            { from: 'Maya Ortiz', addr: 'mortiz@cedarvalley.example', sub: 'Lunch order for Thursday', body: ['Hi all, please choose your sandwich by Wednesday at noon.'], link: ['cedarvalley.example/lunch', 'cedarvalley.example/lunch'], bad: 0, why: ['A coworker, the clinic\'s domain, a link that goes where it says, and nothing secret is requested.'] },
            { from: 'Security Team', addr: 'security@cedarvalley.example', sub: 'Thank you for your report', body: ['The email that you reported on Tuesday was a real attack. We blocked it for everyone.', 'You do not need to do anything else.'], bad: 0, why: ['It asks for nothing. Messages like this one keep people reporting.'] },
            { from: 'Facilities', addr: 'facilities@cedarvalley.example', sub: 'Fire drill on Wednesday at 10:00', body: ['Please leave the building by the nearest exit when you hear the alarm. It will take about 15 minutes.'], bad: 0, why: ['An ordinary notice from the right domain, with no link, no file, and no request for information.'] }
          ]);
          const said = M.map(() => null), root = h('div', { class: 'panel' }); let at = 0;
          function show(focus) {
            const m = M[at], res = h('div', { class: 'res' });
            const list = h('ul', { class: 'maillist', 'aria-label': 'Inbox' }, M.map((x, i) => h('li', {}, h('button', { type: 'button', 'aria-current': i === at ? 'true' : null, class: said[i] == null ? '' : 'read', onclick: () => { at = i; show(true); } }, h('b', {}, x.from), h('span', {}, x.sub), said[i] == null ? null : icon(said[i] === !!x.bad ? 'check' : 'cross', said[i] === !!x.bad ? 'Right call' : 'Wrong call')))));
            const goes = h('p', { class: 'goes', role: 'status' });
            const head = h('div', { class: 'mailhead', tabindex: '-1' }, h('b', { class: 'subj' }, m.sub), h('p', {}, h('b', {}, m.from), ' ', h('span', { class: 'mono addr' }, m.addr)));
            const mail = h('div', { class: 'mail' }, head, m.body.map(t => t === '[QR code]' ? qr() : h('p', {}, t)),
              m.link && h('button', { type: 'button', class: 'maillink', onclick: () => { goes.textContent = `This link goes to: ${m.link[1]}`; } }, m.link[0]), goes, m.file && h('p', { class: 'mailfile' }, `Attachment: ${m.file}`));
            const verdictBox = () => {
              const ok = said[at] === !!m.bad, left = said.filter(x => x == null).length;
              fill(res, h('div', { class: 'fb ' + (ok ? 'ok' : 'no'), role: 'status' }, h('b', { class: 'h' }, ok ? (m.bad ? 'Good catch' : 'Right, this one is fine') : (m.bad ? 'This one was an attack' : 'This one was fine')), h('ul', { class: 'plain' }, m.why.map(w => h('li', {}, w)))),
                h('button', { class: 'btn', type: 'button', onclick: () => { if (left) { do at = (at + 1) % M.length; while (said[at] != null); show(true); } else end(); } }, left ? 'Next message' : 'See results'));
            };
            const pick = v => { said[at] = v; show(true); root.querySelector('.res .btn').scrollIntoView({ block: 'nearest', behavior: glide() }); };
            if (said[at] == null) res.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => pick(true) }, 'Report it'), h('button', { class: 'btn alt', type: 'button', onclick: () => pick(false) }, 'It is fine'))); else verdictBox();
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Message ${at + 1} of ${M.length}`), h('span', {}, `${said.filter(x => x != null).length} decided`)), h('div', { class: 'inbox' }, list, h('div', {}, mail, res)));
            if (focus) head.focus({ preventScroll: true });
          }
          function qr() {
            let d = ''; const bit = (x, y) => (x * 7 + y * 13 + x * y * 3 + (x ^ y)) % 5 < 2, eye = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
            for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (!eye(x, y) && bit(x, y)) d += `M${x} ${y}h1v1h-1z`;
            [[0, 0], [14, 0], [0, 14]].forEach(([x, y]) => { d += `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`; });
            return h('div', { class: 'qr', html: `<svg viewBox="-2 -2 25 25" role="img" aria-label="A drawing of a QR code"><rect x="-2" y="-2" width="25" height="25" fill="#fff"/><path d="${d}" fill="#0a1838" fill-rule="evenodd"/></svg>` });
          }
          function end() {
            const bad = M.filter(m => m.bad).length, caught = M.filter((m, i) => m.bad && said[i]).length, alarm = M.filter((m, i) => !m.bad && said[i]).length;
            fill(root, h('h4', { class: 'endh' }, `You reported ${caught} of ${bad} attacks`), h('p', {}, alarm ? `You also reported ${plural(alarm, 'message')} that ${alarm === 1 ? 'was' : 'were'} fine. That is not a problem. A false alarm costs a minute, and a missed attack can cost the clinic.` : 'You did not report anything by mistake.'),
              h('p', { style: 'margin-top:8px' }, caught === bad ? 'Look at the messages that were fine, too. They had no hurry, no secrets, and no surprise.' : 'Go back to the ones you missed, and look for the hurry, the secret, or the change of address.'),
              h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { said.fill(null); at = 0; show(true); } }, 'Empty the inbox and start again'));
            done(`Reported ${caught} of ${bad} attacks.`);
          }
          show();
          return root;
        }
      },
      {
        kind: 'spot', title: 'Check these posts before they go public',
        intro: 'The staff wrote these posts for social media. Select the ones that would help an attacker.',
        lines: [
          ['Our flu shots are in! Come by on Saturday.'],
          ['So proud of my new job! [Photo: smiling, badge held up to the camera]', 'The **badge** can be copied, and the name on it can be used in a scam.'],
          ['We finally moved to SafeGate VPN version 8. What a week!', 'It tells an attacker **which product and version** to attack.'],
          ['Happy birthday to our wonderful nurse, Ana!'],
          ['Our IT manager is on a plane until Monday. Wish us luck!', 'It tells an attacker **when nobody can check** a strange request.'],
          ['See you at the health fair in the park this weekend.'],
          ['Team meeting! [Photo: six people, a full whiteboard behind them]', 'The **background** may show names, plans, or passwords.'],
          ['Thank you, Bright Dental Supply, for ten years of great service!', 'It names a **vendor**. Now a fake invoice from that vendor will look normal.'],
          ['We are hiring a receptionist. Apply on our website.']
        ],
        why: 'None of these people did anything terrible. OPSEC means looking at small, friendly details with the eyes of an attacker.'
      },
      {
        kind: 'cases', title: 'Read the numbers',
        cases: [
          {
            scene: 'You sent a harmless test phish to the whole clinic. Here are the results.', ex: 'DEPARTMENT    CLICKED   REPORTED   FIRST REPORT\nFinance         22%        9%      3 h 10 min\nNursing          6%       48%      4 min\nFront desk      11%       31%      12 min\nIT               3%       55%      2 min',
            q: 'Which department needs targeted training first?',
            a: ['Finance', 'Nursing', 'Front desk', 'IT'],
            why: 'Finance clicked the most, reported the least, took three hours, and it handles the money.'
          },
          {
            scene: 'The director wants one number that shows whether the program works.', ex: '                     LAST YEAR   THIS YEAR\nCourse completed         99%        99%\nClicked                  14%         9%\nReported                 12%        41%',
            q: 'Which one do you choose?',
            a: ['The report rate, which rose from 12 to 41 percent', 'Course completion, because it is almost 100 percent', 'The number of slides in the course', 'The number of emails that were sent'],
            why: 'Completion did not change, and it says nothing about behavior. More people now warn the team.'
          },
          {
            scene: 'A nurse clicked on a test phish for the first time in four years.',
            q: 'What is the **best** response?',
            a: ['A short, private lesson right away', 'An email to all staff with the nurse\'s name', 'No response, because it was only a test', 'Removal of the nurse\'s email account'],
            why: 'This is corrective training: quick, private, and helpful. If people are shamed, they stop reporting.'
          },
          {
            scene: 'Everyone finishes the yearly one-hour course. The click rate has not changed for two years.',
            q: 'What should you change?',
            a: ['Replace the long course with short lessons and practice during the whole year', 'Make the same course two hours long', 'Stop measuring the click rate', 'Do nothing, because everyone completed the course'],
            why: 'People finish the course, but their habits do not change. Short, repeated practice works better than one long session.'
          }
        ]
      },
      {
        kind: 'sort', title: 'Which kind of training?',
        ask: [{ label: 'This is', opts: ['Initial', 'Ongoing', 'Targeted', 'Corrective'] }],
        cards: [
          ['On the first morning, a new nurse learns how to report a suspicious email.', 'Initial', 'Training before or with the first access.'],
          ['A contractor learns the acceptable use policy before the account is created.', 'Initial', 'The rules come first, and access comes second.'],
          ['Every month, all staff watch a three-minute video about a current scam.', 'Ongoing', 'Short, regular, and for everyone.'],
          ['Five quiz questions arrive in January, April, July, and October.', 'Ongoing', 'Repeating a little at a time helps people to remember.'],
          ['The finance team practices with fake invoices.', 'Targeted', 'The training fits the risk of the role.'],
          ['Executives learn how a deepfake phone call works.', 'Targeted', 'Attackers aim at executives, so they get special training.'],
          ['An employee who clicked on a test phish gets a five-minute lesson.', 'Corrective', 'It follows a mistake and is meant to help.'],
          ['After patient files were left at the printer, a clerk and a supervisor go through the rules together.', 'Corrective', 'A calm conversation after a violation.']
        ]
      }
    ]
  },
  terms: [
    ['Initial training', 'Training before or on the first day: rules, risks, and how to report.'],
    ['Targeted training', 'Extra training for high-risk roles, such as finance or administrators.'],
    ['Corrective training', 'A short, private lesson after a mistake.'],
    ['LMS', 'Learning management system: assigns courses and tracks who finished.'],
    ['BEC', 'Business email compromise: a fake or hacked business email that asks for money or data.'],
    ['Smishing', 'Phishing by text message.'],
    ['Vishing', 'Phishing by voice call.'],
    ['Quishing', 'Phishing with a QR code.'],
    ['Whaling', 'Phishing that targets executives.'],
    ['OPSEC', 'Operational security: keeping small public details from helping an attacker.'],
    ['Situational awareness', 'Noticing people and events around you that do not fit.'],
    ['Click rate and report rate', 'The share of people who fell for a test, and the share who reported it.'],
    ['Personnel behavior risk scoring', 'A number that shows how risky a person\'s or a group\'s behavior is.']
  ],
  quiz: [
    {
      q: 'A text message says that your bank account is locked and gives a phone number. What is the **best** action?',
      a: ['Call the number on the back of your bank card', 'Call the number in the message', 'Reply and ask whether the message is real', 'Send your account number so that they can check'],
      why: 'Check through a channel that you already trust. Everything in the message belongs to the sender.'
    },
    {
      q: 'A vendor that you have used for years emails new bank details. What should the accounting team do first?',
      a: ['Call the vendor at the number already on file', 'Pay, because the address is correct', 'Reply to the email and ask for confirmation', 'Pay half now and half later'],
      why: 'The vendor\'s mailbox may be hacked, and then the attacker would also answer your reply.'
    },
    {
      q: 'Which change is the **best** sign that an awareness program is working?',
      a: ['More people report suspicious messages, and they do it faster', 'More people finish the yearly course before the deadline', 'The new course has twice as many slides as the old one', 'Fewer suspicious messages are reported to the security team'],
      why: 'Fast reporting protects everybody. Completion shows only that people finished a course.'
    },
    {
      q: 'An employee clicks on a link in a simulated phishing email. Which training should follow?',
      a: ['Corrective', 'Initial', 'Ongoing', 'None, because it was a test'],
      why: 'Corrective training is a short lesson right after a mistake.'
    },
    {
      q: 'You find a USB drive with the label "Salaries" in the parking lot. What should you do?',
      a: ['Give it to the security team without plugging it in', 'Plug it in to find out whose it is, then return it', 'Plug it in at home, where it cannot harm the company', 'Put it back where you found it so its owner can find it'],
      why: 'Attackers leave drives like this one as bait. The label is there to make you curious.'
    },
    {
      q: 'At 2 AM, your phone asks you to approve a sign-in that you did not start. What should you do?',
      a: ['Deny it, report it, and change your password', 'Approve it once so that the messages will stop', 'Ignore it, and go back to sleep until morning', 'Turn off MFA so that nobody can wake you again'],
      why: 'Someone already has your password. MFA is the only thing that is stopping them.'
    }
  ],
  exam: [
    {
      q: 'The people who approve payments receive extra lessons about fake invoices. Which kind of training is this?',
      a: ['Targeted', 'Initial', 'Corrective', 'One-to-one'],
      why: 'It is made for a role with a higher risk. One-to-one is a way to deliver training, not a type.'
    },
    {
      q: 'An employee posts a photo of the office online. In the background, a screen shows the version of the firewall software. Which topic should be trained?',
      a: ['Operational security (OPSEC)', 'Strong password habits', 'Safe use of removable media', 'Data retention rules'],
      why: 'OPSEC is about small public details that help an attacker to plan.'
    },
    {
      q: 'Every employee completed the course, but the click rate on test emails has not improved. What is the **best** next step?',
      a: ['Change to short, regular lessons with practice', 'Report success, because completion is 100 percent', 'Publish the names of the people who clicked', 'Stop the test emails'],
      why: 'Completion is not behavior. Frequent practice builds habits, while shaming makes people hide mistakes.'
    },
    {
      q: 'Match each attack with its description.',
      match: [['Smishing', 'A text message with a harmful link'], ['Vishing', 'A phone call from a fake bank'], ['Quishing', 'A QR code that leads to a fake page'], ['Whaling', 'A fake email to the chief executive']],
      extra: ['A USB drive left in a parking lot'],
      why: 'SMS, voice, QR code, and a "big fish." The USB drive is baiting.'
    }
  ]
});
