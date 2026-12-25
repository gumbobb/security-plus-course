(() => {
  /* The log files for the practice command line. The story is made up; the addresses are reserved for examples. */
  const two = n => String(n).padStart(2, '0'), clock = s => `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
  const line = (s, rest) => `Nov 24 ${clock(s)} web01 ${rest}`, at = (hh, mm, ss) => hh * 3600 + mm * 60 + ss;
  const names = ['admin', 'test', 'root', 'oracle', 'guest', 'root', 'backup', 'ubuntu', 'admin', 'deploy', 'postgres', 'root', 'user', 'deploy', 'ftp'], real = ['root', 'backup', 'deploy'];
  const auth = [line(at(1, 0, 2), 'sshd[2101]: Accepted publickey for backup from 10.1.1.9 port 40110 ssh2')];
  for (let i = 0; i < 5; i++) auth.push(line(at(1, 5, 11 + i * 9), `sshd[${2110 + i}]: Failed password for root from 198.51.100.23 port ${44200 + i * 7} ssh2`));
  auth.push(line(at(2, 0, 1), 'CRON[2199]: session opened for user root'));
  for (let i = 0; i < 41; i++) { const n = names[i % names.length]; auth.push(line(at(2, 14, 7) + i * 26 + i % 3, `sshd[${2231 + i * 3}]: Failed password for ${real.includes(n) ? '' : 'invalid user '}${n} from 203.0.113.45 port ${51122 + i * 11} ssh2`)); }
  auth.push(line(at(2, 31, 55), 'sshd[2901]: Accepted password for deploy from 203.0.113.45 port 52007 ssh2'),
    line(at(2, 33, 10), 'sudo[2944]: deploy : COMMAND=/usr/sbin/useradd -m support2'), line(at(2, 33, 11), 'useradd[2946]: new user: name=support2, home=/home/support2'),
    line(at(2, 36, 2), 'sudo[2960]: deploy : COMMAND=/usr/bin/tar czf /tmp/c.tgz /srv/customers'), line(at(2, 52, 20), 'sudo[2991]: deploy : COMMAND=/usr/bin/rm /var/log/app.log'),
    line(at(8, 0, 14), 'sshd[3105]: Accepted publickey for mrivera from 10.4.0.22 port 50122 ssh2'));
  for (let i = 0; i < 3; i++) auth.push(line(at(8, 2, 4 + i * 11), `sshd[${3120 + i}]: Failed password for jortiz from 10.4.0.31 port ${50400 + i * 3} ssh2`));
  auth.push(line(at(8, 2, 41), 'sshd[3127]: Accepted password for jortiz from 10.4.0.31 port 50418 ssh2'));
  const flows = ['01:00 10.1.1.9 10.1.1.10 22 640', '02:14 203.0.113.45 10.1.1.10 22 1', '02:31 203.0.113.45 10.1.1.10 22 2', '02:36 10.1.1.20 10.1.1.10 3306 3904', '02:49 10.1.1.10 198.51.100.200 443 3872', '03:10 10.1.1.10 192.0.2.53 53 1', '08:00 10.4.0.22 10.1.1.10 22 5', '08:02 10.4.0.31 10.1.1.10 22 4', '08:15 10.4.0.22 192.0.2.80 443 38', '08:20 10.4.0.31 192.0.2.80 443 52', '08:44 10.4.0.40 192.0.2.80 443 117'];

  lesson({
    id: '4.8',
    title: 'Data sources for investigations',
    short: 'Investigations',
    objective: 'Given a scenario, use data, artifacts, and sources to support a security investigation.',
    mins: 14,
    big: 'After a break-in, everyone asks the same thing: "What did they touch?" The answer is scattered across logs, network records, drives, and door cameras. This stop shows what each source can tell you, how to read a log, and how to keep the evidence trustworthy.',
    goals: [
      'Choose the right source for a question',
      'Read an authentication log and spot an attack',
      'Tell a memory dump, a bit-level copy, and a snapshot apart',
      'Keep logs and evidence trustworthy'
    ],
    read: `
## Which source answers which question?

[[fig:sources]]

: Authentication logs | Sign-ins, failures, lockouts, MFA prompts, and where they came from.
: Access logs | Who opened what. *Logical* means files and systems. *Physical* means badge readers and visitor books.
: Endpoint logs | Which programs ran, which files changed, which connections were made.
: Network logs | Firewall decisions, IDS alerts, proxy, DNS, and VPN records.
: Application logs | What happened inside one program, such as a web server or an online store.
: Communication logs | Who sent email or chat to whom, and when.
: Audit logs | Important changes and administrator actions, built so that tampering shows.
: Metadata | Data about data: email headers, a document's author, the place and time stored in a photo.

**Packet captures** hold full content. **NetFlow** holds only who, when, and how much. **Vulnerability scans** show which holes were open. **Camera video** shows who was really there. **Automated reports** show what normal looked like before.

## Reading a log line

Every log answers the same questions: **when, where, what, who, and from where**. Find those five, and the line makes sense.

[[fig:line]]

## Finding a pattern in thousands of lines

One line is rarely interesting. The pattern is. Analysts **filter**, **extract**, **count**, and **compare**. A SIEM does this with searches, and on a server, small commands joined by pipes do the same.

[[fig:pipe]]

: ~grep~ | Keeps only the lines that contain something.
: ~awk~ | Pulls out one column.
: ~sort~ and ~uniq -c~ | Put equal lines together and count them.

You will use all of these in the practice step.

:::tip Exam tip
Many failures from **one address**, across many usernames, followed by **one success**, means that the guessing worked. The next steps are to disable that account, block the address, and review everything the account did afterward.
:::

## Copies of a system

[[fig:image]]

: Memory dump | A copy of RAM: running programs, open connections, encryption keys, and malware that never touches the disk. Collect it **before** shutting down.
: Bit-level copy | A copy of every bit on a drive, including deleted files and empty space. Made through a write blocker and checked with hashes.
: Snapshot | A picture of a virtual machine or cloud disk at one moment. Often the quickest way to preserve a cloud system.

## Keeping evidence trustworthy

- **Hash** files when you collect them, and again when you analyze them.
- **Send logs to another system** right away, so that an attacker cannot erase them.
- Use **write-once storage** for the most important logs.
- **Synchronize the clocks** with NTP. Timelines built from clocks that disagree are wrong.

:::mix Easy to mix up
A **packet capture** is the content of the conversation. **NetFlow** is the list of conversations. **Metadata** is the information *about* a file or message. If a question asks who really sent an email, look in the **email header**, which is metadata.
:::

## Who else gets involved

: Human resources | When an employee is a suspect or a victim: interviews, privacy, discipline, start and end dates.
: Accounts (finance) | When money moved: fraud, fake invoices, and the size of the loss.
: Legal | From the beginning: evidence, legal holds, police contact, notification duties.

:::why Why this matters
"What did they touch?" decides who has to be told and what has to be rebuilt. Good logs answer it with facts. Without them, a company often has to assume the worst and treat everything as stolen.
:::
`,
    figs: [
      {
        id: 'sources', title: 'Ask a question, then pick the source',
        cap: 'No single source knows everything. Investigations combine them.',
        svg: (() => {
          const r = [['person', 'Who signed in, and from where?', 'Authentication log'], ['computer', 'Which programs ran on the laptop?', 'Endpoint log (EDR)'], ['cloud', 'Where did the data go, and how much?', 'NetFlow'], ['mail', 'Which server really sent this email?', 'Email header (metadata)'], ['building', 'Was the employee in the building?', 'Badge log and camera'], ['gear', 'What was running before shutdown?', 'Memory dump']];
          let o = '';
          r.forEach(([p, q, a], i) => { const y = 4 + i * 54; o += B(4, y, 392, 46, '', 'card') + PIC(p, 34, y + 23, 'line', .85) + T(66, y + 23, q, { a: 'start', z: 16, w: 550, v: 'mid' }) + A([[398, y + 23], [434, y + 23]], { c: 'ink' }) + B(438, y, 240, 46, a, 'line', { z: 16 }); });
          return SVG(682, 326, 'Six questions matched to sources: sign-ins to authentication logs, programs to endpoint logs, data movement to NetFlow, email origin to headers, presence to badge logs and cameras, and running programs to a memory dump.', o);
        })(),
        how: [
          'Start with the question on the left, not with the tool.',
          'Each arrow points to the source that answers it best.',
          'Real cases use several at once. An authentication log says that an account was used. The badge log shows whether its owner was even in the building.'
        ],
        check: ['The log shows that Ana\'s account copied files from the office network at 9 PM. The badge log shows that Ana left at 5 PM. What should you suspect?', 'Someone else is using Ana\'s account. Two sources together tell you something that neither one could alone.']
      },
      {
        id: 'line', title: 'One log line, taken apart',
        svg: (() => {
          const p = [['Nov 24 02:31:55', 'When', 158], ['web01', 'Machine', 62], ['sshd', 'Program', 54], ['Accepted password', 'Result', 178], ['for deploy', 'Account', 106], ['from 203.0.113.45', 'Source address', 178]];
          const row1 = p.slice(0, 4), row2 = p.slice(4); let o = B(4, 4, 672, 206, '', 'navy');
          const draw = (row, y, x0) => { let x = x0; row.forEach(([t, l, w]) => { const hot = /Accepted|deploy|203/.test(t); o += `<rect x="${x}" y="${y}" width="${w + 16}" height="36" rx="8" style="fill:${hot ? 'var(--fill)' : '#1b3166'}"/>` + T(x + 8 + w / 2, y + 18, t, { m: true, z: 16, c: 'white', w: 650, v: 'mid' }).replace('<tspan', `<tspan textLength="${w}" lengthAdjust="spacingAndGlyphs"`) + T(x + 8 + w / 2, y + 56, l, { z: 15, c: '#cfdaf7' }); x += w + 16 + 34; }); };
          draw(row1, 24, 30); draw(row2, 122, 30);
          o += T(520, 140, 'port 52007 ssh2', { m: true, z: 15, c: '#9fb2e0', v: 'mid' });
          return SVG(680, 214, 'The log line shows when, which machine, which program, what happened, which account, and from where.', o);
        })(),
        how: [
          'Read it as a sentence: at 2:31 AM, on web01, the sign-in program accepted a password for the account "deploy" from the address 203.0.113.45.',
          'The brighter boxes are the ones that matter most here: success, the account, and an address outside the company.',
          'A normal line and a dangerous line look the same. The time and the address make the difference.'
        ],
        check: ['What two facts would you want to check next about this line?', 'Whether that address belongs to anyone at the company, and what came before it. Hundreds of failures from the same address would mean that someone guessed the password.']
      },
      {
        id: 'pipe', title: 'Four small tools in a row',
        cap: 'Each tool passes its result to the next one.',
        svg: (() => {
          const s = [['grep "Failed"', 'keep only failures', ['Failed ... .45', 'Failed ... .23', 'Failed ... .45', 'Failed ... .45']], ['awk', 'keep the address', ['203.0.113.45', '198.51.100.23', '203.0.113.45', '203.0.113.45']], ['sort', 'group equal lines', ['198.51.100.23', '203.0.113.45', '203.0.113.45', '203.0.113.45']], ['uniq -c', 'count each group', ['1 198.51.100.23', '3 203.0.113.45']]];
          let o = '';
          s.forEach(([t, d, l], i) => { const x = 4 + i * 171; o += B(x, 4, 156, 58, '', 'line') + T(x + 78, 22, t, { m: true, z: 15.5, w: 700, c: 'white', v: 'mid' }) + T(x + 78, 44, d, { z: 14.5, c: 'white', v: 'mid' }) + B(x, 80, 156, 128, '', i === 3 ? 'good' : 'card') + l.map((q, j) => T(x + 12, 100 + j * 28, q, { a: 'start', m: true, z: 14, w: i === 3 && j === 1 ? 750 : 450 })).join('') + A([[x + 78, 63], [x + 78, 78]], { c: 'ink', h: 9 }); if (i < 3) o += A([[x + 157, 144], [x + 170, 144]], { c: 'ink', h: 9 }); });
          return SVG(680, 214, 'grep keeps failures, awk keeps the address, sort groups equal lines, and uniq counts them. The result shows one address with three failures.', o);
        })(),
        how: [
          '**grep** throws away every line that is not a failure.',
          '**awk** cuts each line down to one column, the address.',
          '**sort** puts equal addresses next to each other, because the next tool needs that.',
          '**uniq -c** counts each group. One address stands out.'
        ],
        check: ['What would happen if you forgot the sort step?', 'uniq only joins equal lines that are next to each other, so the same address would be counted in several separate pieces.']
      },
      {
        id: 'image', title: 'An ordinary copy and a bit-level copy',
        svg: (() => {
          const cells = ['Report', 'Photo', 'Deleted file', 'Empty space', 'Budget', 'Deleted file']; let o = '';
          [['The drive', 4, () => 'tint', 'everything on it'], ['Ordinary copy', 234, i => [2, 3, 5].includes(i) ? 'ghost' : 'tint', 'only visible files'], ['Bit-level copy', 464, i => [2, 3, 5].includes(i) ? 'good' : 'tint', 'every bit, checked by hash']].forEach(([t, x, k, d], c) => {
            o += B(x, 4, 212, 266, '', 'card') + T(x + 106, 28, t, { w: 750, z: 17.5 }) + cells.map((s, i) => { const tone = k(i); return B(x + 12 + (i % 2) * 96, 50 + Math.floor(i / 2) * 58, 90, 50, c === 1 && tone === 'ghost' ? '' : s, c === 0 && [2, 3, 5].includes(i) ? 'ghost' : tone, { z: 15, w: 600, pad: 4, r: 8 }); }).join('') + T(x + 106, 246, d, { z: 15, w: 600, c: 'ink2' });
          });
          return SVG(680, 274, 'A drive holds visible files, deleted files, and empty space. An ordinary copy takes only the visible files. A bit-level copy takes everything.', o);
        })(),
        how: [
          'On the left is the real drive. Dashed boxes are parts that you cannot see in a normal folder view.',
          'An ordinary copy misses them.',
          'A bit-level copy keeps all of it. Deleted files are often exactly what an investigator needs.'
        ],
        check: ['Why is the original drive put away after the copy is made?', 'So that nothing can change it. All of the work is done on the copy, and the matching hash proves that the copy is identical.']
      }
    ],
    videos: ['EDru1LTYDJw', 'lb1Dw0elw0Q'],
    watchFor: [
      'What you can learn from a firewall log that you cannot learn from a server log',
      'Examples of metadata in email, photos, and documents',
      'How a filter turns thousands of packets into a few'
    ],
    activity: {
      title: 'Investigate a break-in',
      intro: 'It is Monday morning. The website is slow, and a coworker noticed an unfamiliar account. You have two log files and a command line.',
      parts: [
        {
          kind: 'custom', title: 'Search the logs',
          intro: 'Answer the five questions with the practice command line. Type a command and press Enter. If you have never done this before, open a hint, and it will run a command for you. Nothing here can be broken.',
          render(done) {
            const files = { 'auth.log': auth, 'flows.txt': flows }, run = practiceShell(files), past = []; let back = 0, solved = 0;
            const out = h('pre', { class: 'log termout', tabindex: '0', role: 'log', 'aria-label': 'Command line output' }), box = h('input', { type: 'text', 'aria-label': 'Type a command', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'go' });
            const say = (t, cls) => { out.append(cls ? h('em', {}, t + '\n') : document.createTextNode(t + '\n')); };
            const go = cmd => {
              cmd = cmd.trim(); if (!cmd) return; past.push(cmd); back = past.length;
              if (cmd === 'clear') { out.textContent = ''; return; }
              say('$ ' + cmd, true);
              try { const r = run(cmd); if (r.length > 80) { say(r.slice(0, 80).join('\n')); say(`... ${r.length - 80} more lines. Use head, tail, or grep to narrow it down.`, true); } else say(r.length ? r.join('\n') : '(nothing matched)'); }
              catch (e) { say(typeof e === 'string' ? e : 'That command did not work. Type help for examples.', true); }
              out.scrollTop = out.scrollHeight;
            };
            box.addEventListener('keydown', e => {
              if (e.key === 'Enter') { e.preventDefault(); go(box.value); box.value = ''; }
              else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); back = Math.max(0, Math.min(past.length, back + (e.key === 'ArrowUp' ? -1 : 1))); box.value = past[back] || ''; }
            });
            say('Two files: auth.log (sign-ins on the web server) and flows.txt (time, source, destination, port, megabytes).'); say('Type help to see the commands, or try: head auth.log');
            const Q = [
              ['How many failed passwords are in auth.log?', ['49'], 'grep -c "Failed password" auth.log', 'grep finds the lines, and -c counts them.'],
              ['Which address failed the most often?', ['203.0.113.45'], 'grep "Failed password" auth.log | awk \'{print $(NF-3)}\' | sort | uniq -c | sort -rn', 'This keeps the failures, pulls out the address, groups equal ones, counts them, and puts the largest first.'],
              ['Which account did that address finally get into?', ['deploy'], 'grep "Accepted" auth.log', 'Look for a success that comes from the same address.'],
              ['What new account did the attacker create?', ['support2'], 'grep "deploy" auth.log | tail -4', 'See what the stolen account did after 02:31.'],
              ['The web server is 10.1.1.10. To which outside address did it send almost 4 GB?', ['198.51.100.200'], 'sort -k5 -rn flows.txt | head -3', 'Sort by column 5, the megabytes, with the largest first.']
            ];
            const story = h('div', { role: 'status' });
            const qs = h('ol', { class: 'plain labq' }, Q.map(([q, ans, cmd, tip]) => {
              const inp = h('input', { type: 'text', class: 'wide', 'aria-label': q, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }), msg = h('p', { role: 'status' });
              const check = () => {
                if (inp.disabled || !inp.value.trim()) return;
                const ok = ans.includes(inp.value.trim().toLowerCase().replace(/[.,"']+$/g, '').replace(/^["']/, ''));
                msg.className = ok ? 'yes' : 'nope'; msg.textContent = ok ? 'Correct.' : 'Not quite. Look again, or open the hint.';
                if (ok) { inp.disabled = true; btn.disabled = true; if (++solved === Q.length) { fill(story, verdict(true, h('p', {}, 'At 2:14 AM, an outside address began guessing passwords. After 41 tries it got into "deploy," created a hidden account called "support2," packed up the customer files, sent almost 4 GB out at 2:49, and then deleted a log. That is a complete timeline, and you built it from two text files.'))); done('You solved the break-in.'); } }
              };
              const btn = h('button', { class: 'btn small', type: 'button', onclick: check }, 'Check');
              inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
              return h('li', {}, h('p', { style: 'font-weight:650' }, q), h('div', { class: 'row', style: 'flex-wrap:nowrap;margin:6px 0' }, inp, btn), msg,
                h('details', {}, h('summary', {}, 'Hint'), h('p', {}, tip), h('p', { style: 'margin:6px 0' }, h('code', {}, cmd)), h('button', { class: 'btn small alt', type: 'button', onclick: () => { go(cmd); out.scrollIntoView({ block: 'nearest', behavior: glide() }); } }, 'Run this command')));
            }));
            return h('div', { class: 'panel lab48' }, h('div', { class: 'lab48t' }, out, h('label', { class: 'term-in' }, h('span', { class: 'mono', 'aria-hidden': 'true' }, '$'), box)), h('div', {}, qs, story));
          }
        },
        {
          kind: 'order', title: 'Build the timeline',
          intro: 'Five systems recorded the same morning. The badge system\'s clock runs **one hour slow**, so a badge time of 8:05 was really 9:05. The other clocks are correct. Put the events in the order in which they really happened.',
          items: [
            ['Email log, 8:52', 'A message with invoice.docm is delivered to D. Park'],
            ['Badge log, 8:05', 'D. Park enters the building'],
            ['Endpoint log, 9:11', 'invoice.docm opens on D. Park\'s laptop and starts PowerShell'],
            ['Authentication log, 9:40', 'D. Park\'s account signs in to the file server'],
            ['NetFlow, 9:58', '2 GB go to an unknown address'],
            ['Badge log, 9:30', 'D. Park leaves the building']
          ],
          why: 'With the clock corrected, D. Park left at 10:30, after the theft. With the wrong clock, it would seem that the account was used after its owner had gone home, and you would be chasing the wrong story. This is why every system needs NTP.'
        },
        {
          kind: 'match', title: 'Which source?', n: 7,
          pairs: [
            ['Malware lived only in memory and never touched the disk', 'Memory dump'],
            ['Someone says an email really came from the CEO', 'Email header'],
            ['How much data left the network, and where did it go?', 'NetFlow'],
            ['A file was deleted from a laptop last week', 'Bit-level copy of the drive'],
            ['Who was standing at the server rack at noon?', 'Camera video'],
            ['Which weakness did the attacker probably use?', 'Vulnerability scan report'],
            ['Preserve a cloud server as it is right now', 'Snapshot'],
            ['Which administrator changed the firewall rule?', 'Audit log']
          ]
        },
        {
          kind: 'sort', title: 'Who else should be in the room?',
          ask: [{ label: 'Bring in', opts: ['Human resources', 'Accounts (finance)', 'Legal'] }],
          cards: [
            ['An employee is suspected of copying client lists before leaving.', 'Human resources', 'HR handles interviews, privacy, and discipline, and knows the last day of work.'],
            ['A fake invoice was paid, and $84,000 is gone.', 'Accounts (finance)', 'They can trace the payment, call the bank, and measure the loss.'],
            ['A former customer threatens to sue and wants your emails.', 'Legal', 'Lawyers issue a legal hold and manage e-discovery.'],
            ['You need to decide whether the breach must be reported to a regulator.', 'Legal', 'Notification duties and deadlines are legal questions.'],
            ['Someone changed the bank details of 12 employees in payroll.', 'Accounts (finance)', 'They can stop the payments and see where the money went.']
          ]
        }
      ]
    },
    terms: [
      ['Metadata', 'Data about data, such as email headers or the time stored in a photo.'],
      ['Audit log', 'A record of important changes and administrator actions.'],
      ['Memory dump', 'A copy of everything in RAM. Must be taken before shutdown.'],
      ['Bit-level copy', 'A copy of every bit on a drive, including deleted files.'],
      ['Snapshot', 'A picture of a virtual machine or cloud disk at one moment.'],
      ['Packet capture', 'A recording of full network traffic.'],
      ['grep', 'A command that shows only the lines containing something.'],
      ['uniq -c', 'A command that counts repeated lines after sorting.'],
      ['NTP', 'Network Time Protocol: keeps clocks in agreement so timelines are correct.'],
      ['Log forwarding', 'Sending logs to another system so an attacker cannot erase them.']
    ],
    quiz: [
      {
        q: 'What does this log show?',
        ex: '02:14:07 Failed password for admin  from 203.0.113.45\n02:14:09 Failed password for test   from 203.0.113.45\n02:14:11 Failed password for root   from 203.0.113.45\n   ... 412 more failures ...\n02:31:55 Accepted password for deploy from 203.0.113.45',
        a: ['Password guessing from one address that finally worked', 'A user who forgot a password and then asked for a reset', 'A denial-of-service attack that filled the server\'s memory', 'A normal backup job that signs in to the server each night'],
        why: 'One address tried many accounts and then succeeded with "deploy." Disable that account, block the address, and review what it did after 02:31.'
      },
      {
        q: 'Investigators need files that a suspect deleted from a laptop. What should they create?',
        a: ['A bit-level copy of the drive', 'An ordinary copy of the folders', 'A NetFlow report', 'A new user account'],
        why: 'A bit-level copy includes deleted files and unused space. An ordinary copy takes only what is visible.'
      },
      {
        q: 'Which source is **best** for finding malware that exists only in memory?',
        a: ['A memory dump taken before shutdown', 'A copy of the computer\'s hard drive', 'The badge log from the front door', 'The header of a suspicious email'],
        why: 'Fileless malware never touches the disk, and memory is erased when the power goes off.'
      },
      {
        q: 'You want to know which server really sent a suspicious email. Where do you look?',
        a: ['The email header', 'The signature at the bottom of the message', 'The From name on the screen', 'The attachment'],
        why: 'The header is metadata that records the path of the message. The visible name is easy to fake.'
      },
      {
        q: 'Why should logs be sent to a separate system right away?',
        a: ['An attacker who controls the server could erase the local copy', 'It makes the server faster, because writing logs is slow work', 'Logs cannot be read on the server where they were first written', 'It replaces the need for backups of the server\'s other files'],
        why: 'Deleting logs is a common way to hide. A protected copy on another system survives.'
      },
      {
        q: 'Two servers show the same attack 14 minutes apart, although it happened at the same moment. What should be fixed?',
        a: ['Clock synchronization (NTP)', 'The password policy', 'The RAID level', 'The size of the logs'],
        why: 'If clocks disagree, events appear in the wrong order and the timeline cannot be trusted.'
      }
    ],
    exam: [
      {
        q: 'Which command shows how many times each address appears in a file with one address on each line?',
        a: ['sort addresses.txt | uniq -c', 'grep addresses.txt', 'cat addresses.txt | head', 'wc -l addresses.txt'],
        why: 'sort puts equal lines together, and uniq -c counts each group. wc -l would only count all of the lines.'
      },
      {
        q: 'An employee is suspected of leaking data. Which stakeholder should be involved **first**, along with legal, before anyone talks to the employee?',
        a: ['Human resources', 'Facilities', 'The public relations agency', 'The employee\'s friends'],
        why: 'HR protects the rights of the employee and the organization, and handles interviews and discipline.'
      },
      {
        q: 'A company must preserve the state of a virtual server in the cloud within minutes. What is the **fastest** suitable option?',
        a: ['Take a snapshot', 'Remove the physical drive', 'Print the logs', 'Run a vulnerability scan'],
        why: 'A snapshot captures the virtual machine at that moment. In the cloud, there is no drive that you can remove.'
      },
      {
        q: 'Match each question with the best source.',
        match: [['Which program started at 9:11?', 'Endpoint log'], ['Was a connection allowed or blocked?', 'Firewall log'], ['What exactly was in the traffic?', 'Packet capture'], ['Where was this photo taken?', 'Photo metadata']],
        extra: ['Certificate of destruction'],
        why: 'Endpoints record programs, firewalls record decisions, captures record content, and metadata can include location.'
      }
    ]
  });
})();
