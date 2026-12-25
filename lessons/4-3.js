lesson({
  id: '4.3',
  title: 'Vulnerability management',
  short: 'Vulnerability management',
  objective: 'Given a scenario, perform tasks associated with vulnerability management.',
  mins: 13,
  big: 'Finding weaknesses is the easy part. A scan can hand you 4,000 of them before lunch. The real skill is choosing which ones to fix first, proving the fix worked, and doing it all again next month.',
  goals: [
    'Run through the cycle: identify, prioritize, remediate, verify, report',
    'Explain what a credentialed scan can see that others cannot',
    'Rank findings by real risk, not only by score',
    'Decide what to do when a patch is not possible'
  ],
  read: `
## A cycle, not a scan

[[fig:cycle]]

## Step 1: Identify

: Vulnerability scanner | Checks systems automatically for missing patches, weak settings, and known flaws.
: Credentialed scan | **Signs in** to the system and looks around inside. It finds much more, with fewer mistakes.
: Non-credentialed scan | Looks **from the outside**, as a stranger would.
: Internal and external scans | Internal runs inside your network. External shows what the internet can see.
: IPAM | IP address management. It tracks which addresses should exist, so a scan does not miss any and strangers stand out.
: CSPM | Cloud security posture management. Watches cloud accounts for public storage, open ports, and overly broad permissions.
: Source code review | Finds flaws before the software is released, by hand or with a static analysis tool.

[[fig:creds]]

Penetration tests, vendor announcements, and outside researchers also feed the list.

:::mix Easy to mix up
A **vulnerability scan** finds and lists possible weaknesses. A **penetration test** has a person *use* them to see how far an attacker could get. You will meet pen tests again in stop 5.5.
:::

## Step 2: Prioritize

Start with the **CVSS** score from stop 2.1. Then ask what the score cannot know about your organization.

- Can the internet reach it?
- Does it hold sensitive data?
- Are attackers using this flaw right now?
- Does something else already block the path?

[[fig:rank]]

A **penetration test report** deserves extra weight. If a tester already used a flaw to take over the network, it goes to the top, whatever its score.

## Step 3: Remediate

: Patch or reconfigure | The normal answer. Fix the actual weakness.
: Remove or replace | If nobody needs it, take it away.
: Compensating control | When you cannot fix it yet, lower the risk another way: isolate it, watch it closely, or add a firewall rule.
: Exception | A documented decision to live with it for now. It needs an approver, a reason, and an **end date**.
: Insurance | Transfers some of the financial cost. It does not fix anything.

## Step 4: Verify

**Scan again.** Check the setting. Try the attack once more. "The ticket is closed" and "the hole is closed" are two different statements.

:::tip Exam tip
If a question says the patch was installed and asks for the **next** step, the answer is to **rescan** or validate, not to report or move on.
:::

## Step 5: Report

: Internal | What is open, how long fixes take, what is overdue, and which exceptions exist. This is how security earns time and money.
: External | How outsiders tell you about flaws. A **responsible disclosure policy** explains how to report and promises not to punish honest researchers. A **bug bounty** pays them.

:::case Known, patched, and still open
In 2017, attackers entered the credit bureau Equifax through a flaw in web software. A patch had been public for about two months. The company had a policy to patch quickly, but the vulnerable system was missed and a scan did not catch it. Records of about 147 million people were exposed. Finding, fixing, and **checking** all matter.
:::

:::why Why this matters
Most successful attacks use flaws that already have a patch. Organizations rarely lose because they could not find their weaknesses. They lose because they did not fix the right ones quickly enough.
:::
`,
  figs: [
    {
      id: 'cycle', title: 'The vulnerability management cycle',
      cap: 'Step 4 is the one people skip.',
      svg: (() => {
        const p = [[340, 52, 'Identify', 'scan and discover'], [566, 138, 'Prioritize', 'which matter most here?'], [480, 288, 'Remediate', 'patch, change, or isolate'], [200, 288, 'Verify', 'scan again to prove it'], [122, 138, 'Report', 'tell owners and leaders']];
        const w = 204, ht = 76; let o = '';
        o += A([[446, 62], [566, 62], [566, 96]], { c: 'ink' }) + A([[600, 180], [600, 226], [540, 226], [540, 246]], { c: 'ink' }) + A([[374, 288], [306, 288]], { c: 'ink' }) + A([[148, 246], [148, 226], [90, 226], [90, 180]], { c: 'ink' }) + A([[122, 96], [122, 62], [234, 62]], { c: 'ink' });
        p.forEach(([x, y, t, d], i) => { o += B(x - w / 2, y - ht / 2, w, ht, `${t}\n${d}`, i === 3 ? 'good' : i === 1 ? 'line' : 'tint', { z: 18, s: 15 }) + NUM(x - w / 2, y - ht / 2 + 4, i + 1); });
        o += T(340, 168, 'and again,', { w: 700, z: 17, c: 'line' }) + T(340, 190, 'every month', { w: 700, z: 17, c: 'line' });
        return SVG(680, 332, 'A cycle of five steps: identify, prioritize, remediate, verify, and report, which leads back to identify.', o);
      })(),
      how: [
        'Start at the top and go clockwise.',
        'Step 2 is dark because it is where judgment matters most.',
        'Step 4 is green because it is the proof. A fix that nobody checked may not have worked.',
        'After step 5, start again. New flaws are announced every day.'
      ],
      check: ['A patch was installed on 300 servers last night. Which step is next, and how would you do it?', 'Verify. Run the scan again and confirm that the finding is gone from all 300.']
    },
    {
      id: 'creds', title: 'Two ways to scan a computer',
      svg: (() => {
        let o = '';
        [['Without credentials', 'looks from the street', 4], ['With credentials', 'walks through the rooms', 350]].forEach(([t, d, x], i) => { o += B(x, 4, 326, 246, '', 'card') + T(x + 163, 28, t, { w: 750, z: 18 }) + T(x + 163, 50, d, { z: 15, c: 'ink2' }); });
        const items = ['Open ports', 'Web server version', 'Missing patches', 'Weak local settings', 'Old installed programs'];
        const seen = [[1, 1, 0, 0, 0], [1, 1, 1, 1, 1]];
        seen.forEach((s, k) => s.forEach((v, i) => { const x = 24 + k * 346, y = 70 + i * 35; o += B(x, y, 286, 29, items[i], v ? 'good' : 'ghost', { z: 15, r: 8, w: v ? 650 : 450 }); }));
        return SVG(680, 254, 'Without credentials a scan sees open ports and versions. With credentials it also sees missing patches, weak local settings, and old installed programs.', o);
      })(),
      how: [
        'Green boxes are what the scan can see. Dashed boxes are hidden from it.',
        'The outside view is still useful. It is what a stranger on the network would see.',
        'The inside view is more complete and has fewer false alarms, because it checks what is really installed instead of guessing.'
      ],
      check: ['A manager wants the most complete list of missing patches. Which scan should you run?', 'A credentialed scan. It signs in and reads the actual list of installed software and updates.']
    },
    {
      id: 'rank', title: 'The highest score is not always first',
      cap: 'Score tells you how bad a flaw could be. Your environment tells you how bad it is here.',
      svg: (() => {
        const card = (x, tone, sc, name, facts, end, c) => { let o = B(x, 4, 326, 250, '', tone, { sw: 3 }) + C(x + 58, 58, 38, tone === 'bad' ? 'bad' : 'card', sc, { z: 24, w: 800 }) + T(x + 112, 46, 'CVSS score', { a: 'start', z: 14.5, c: 'ink2' }) + T(x + 112, 68, name, { a: 'start', w: 750, z: 17.5 }); facts.forEach((f, i) => { o += T(x + 30, 122 + i * 28, f, { a: 'start', z: 15.5 }); }); return o + T(x + 163, 230, end, { w: 780, z: 18, c }); };
        return SVG(680, 258, 'A lab computer has a score of 9.8 but no network and no data, so it can wait. A payroll server has 7.5 but faces the internet and is being attacked, so fix it tonight.',
          card(4, 'card', '9.8', 'Lab computer', ['Not connected to any network', 'Holds no real data', 'No known attacks'], 'Can wait', 'ink2') + card(350, 'bad', '7.5', 'Payroll server', ['Reachable from the internet', 'Holds Social Security numbers', 'Attackers are using this flaw now'], 'Fix it tonight', 'bad'));
      })(),
      how: [
        'Look at the scores first. The lab computer seems worse.',
        'Now read the facts under each one.',
        'Nobody can reach the lab computer, and there is nothing on it to steal. The payroll server is exposed, valuable, and under attack.'
      ],
      check: ['What single fact would move the lab computer to the top of the list?', 'Connecting it to the network, or finding out that it holds sensitive data. Priority changes when the situation does.']
    }
  ],
  videos: ['9B0mtWk_AM0', 'eyVy1gKCuAU', 'P9xakfmX70c'],
  watchFor: [
    'What a scanner needs in order to run a credentialed scan',
    'How to recognize a false positive',
    'What else besides the score affects priority',
    'Ways to reduce risk when you cannot patch'
  ],
  activity: {
    title: 'Patch night',
    intro: 'You are on duty. The scan is finished, the list is long, and there is only time for three fixes before morning.',
    parts: [
      {
        kind: 'custom', title: 'Choose three fixes',
        intro: 'Read the facts, not just the score. Choose the three findings to fix **tonight**, then see what happens this week.',
        render(done) {
          const F = [
            { n: 'VPN gateway', s: 8.6, f: 'Faces the internet. Attackers around the world began using this flaw on Monday.', r: 1, bad: 'On Wednesday, attackers entered through the VPN gateway and reached the internal network.', ok: 'Attackers tried it 212 times this week. All failed.' },
            { n: 'Lab computer', s: 9.8, f: 'Not connected to any network. Holds no real data.', r: 0, bad: 'Nothing happened. Nobody can reach it.', ok: 'Fixed, but nobody could have reached it anyway.' },
            { n: 'Payroll server', s: 7.5, f: 'Internal only. Holds every employee\'s Social Security number. Attack code was published yesterday.', r: 1, bad: 'On Thursday, malware on one laptop used the new attack code and copied the payroll database.', ok: 'Malware on one laptop tried this flaw on Thursday. It did not work.' },
            { n: 'Public website plugin', s: 8.1, f: 'Faces the internet. The web application firewall already blocks this attack, and the block was tested today.', r: 0, bad: 'Attackers tried. The firewall rule held. Patch it in the next window.', ok: 'Fixed. The firewall rule was already holding.' },
            { n: 'Lobby display', s: 6.1, f: 'Shows the weather. On its own network segment.', r: 0, bad: 'Nothing happened.', ok: 'Fixed. The weather is safe.' },
            { n: 'Email server', s: 7.2, f: 'Faces the internet. On the government\'s list of flaws that attackers are known to use.', r: 1, bad: 'On Tuesday, attackers took over the email server and sent phishing messages to your customers.', ok: 'Scanning from outside began on Tuesday. The patched server ignored it.' },
            { n: 'Printer firmware', s: 9.1, f: 'Internal only. The admin page can be reached only from the IT network. No attack code is known.', r: 0, bad: 'Nothing happened. Put it on next week\'s list.', ok: 'Fixed, though it could have waited a week.' }
          ];
          const on = new Set(), res = h('div', { class: 'res' }), count = h('span', {});
          const btn = h('button', { class: 'btn', type: 'button', onclick: () => {
            const good = F.filter((x, i) => x.r && on.has(i)).length;
            fill(res, h('div', { role: 'status' }, h('h4', { class: 'endh' }, good === 3 ? 'A quiet week' : `${plural(3 - good, 'break-in')} this week`)), h('ul', { class: 'trail' }, F.map((x, i) => { const fixed = on.has(i), fine = fixed || !x.r; return h('li', { class: fine ? 'ok' : 'no' }, icon(fine ? 'check' : 'cross', fine ? 'Safe' : 'Attacked'), h('div', {}, h('b', {}, `${x.n}, ${x.s}, ${fixed ? 'fixed tonight' : 'not fixed'}`), h('p', {}, fixed ? x.ok : x.bad))); })),
              good === 3 ? verdict(true, h('p', {}, 'You ignored the two highest scores and fixed the three that attackers could reach and wanted. That is prioritizing by risk.')) : h('p', {}, 'Which systems can be reached, are worth attacking, and have no other protection? Change your picks and try the week again.'));
            if (good === 3) done('You fixed the three findings that mattered.');
          } }, 'Fix these three');
          const draw = () => { count.textContent = `${on.size} of 3 chosen`; btn.disabled = on.size !== 3; };
          const list = h('ul', { class: 'opts', style: 'margin-top:0' }, F.map((x, i) => { const b = h('button', { class: 'opt multi', type: 'button', role: 'checkbox', 'aria-checked': 'false', onclick: () => { if (on.has(i)) on.delete(i); else if (on.size < 3) on.add(i); else return; b.setAttribute('aria-checked', String(on.has(i))); draw(); } }, h('span', { class: 'bx' }), h('span', {}, h('b', {}, `${x.n}, CVSS ${x.s}. `), x.f)); return h('li', {}, b); }));
          draw();
          return h('div', { class: 'panel' }, h('div', { class: 'tally' }, h('span', {}, 'Scan results'), count), list, btn, res);
        }
      },
      {
        kind: 'cases', title: 'Read the reports',
        intro: 'Four short reports from the same month. Decide what each one means.',
        cases: [
          {
            q: 'What is the best explanation?',
            ex: 'SCAN SUMMARY\nHosts scanned:        120\nSign-in succeeded:      0\nSign-in failed:       120\nMissing patches found:  2',
            a: ['The scanner\'s credentials did not work, so the results are incomplete', 'The network is almost fully patched', 'The scanner is under attack', 'All 120 hosts are turned off'],
            why: 'The scanner could not sign in anywhere, so it only looked from the outside. Two findings on 120 computers is a warning sign, not good news.'
          },
          {
            q: 'What should you do next?',
            ex: 'Finding:  Web server 2.4.37 has a critical flaw\nHow found: version number shown by the server\nServer owner: "Our Linux vendor fixed this flaw in\nour version without changing the version number.\nHere is the vendor\'s notice."',
            a: ['Confirm the vendor notice, then mark it as a false positive', 'Shut the server down now', 'Ignore everything this scanner finds', 'Accept the risk without checking'],
            why: 'Scanners often guess from version numbers. Some vendors fix the flaw and keep the old number. Check the evidence, then record it.'
          },
          {
            q: 'Which step was skipped?',
            ex: 'Jun 02  Scan finds flaw on 80 servers\nJun 05  Rated critical, patch planned\nJun 09  Patch sent to 80 servers. Ticket closed.\nJul 02  Scan finds the same flaw on 23 servers',
            a: ['Verification', 'Identification', 'Prioritization', 'External reporting'],
            why: 'The patch failed on 23 servers and nobody checked. A rescan on June 10 would have caught it.'
          },
          {
            q: 'Which kind of tool most likely produced this?',
            ex: 'HIGH  storage "backups-2025" can be read by anyone\nHIGH  role "app-reader" may delete databases\nMED   logging is off in region us-west-2',
            a: ['Cloud security posture management (CSPM)', 'A packet analyzer', 'A password manager', 'A wireless intrusion prevention system'],
            why: 'These are settings in a cloud account. CSPM tools compare them with best practices around the clock.'
          }
        ]
      },
      {
        kind: 'sort', title: 'What kind of response is it?',
        ask: [{ label: 'Response', opts: ['Remediate', 'Compensating control', 'Exception', 'Transfer the risk', 'Verify'] }],
        cards: [
          ['Install the vendor\'s patch on the database server.', 'Remediate', 'This fixes the weakness itself.'],
          ['The MRI machine cannot be patched, so it moves to its own network segment.', 'Compensating control', 'The flaw is still there, but far fewer people can reach it.'],
          ['The CIO signs a form that accepts the risk until March 31, when the new system arrives.', 'Exception', 'It has an approver, a reason, and an end date.'],
          ['The company buys cyber insurance.', 'Transfer the risk', 'Someone else carries part of the cost. The flaw remains.'],
          ['Run the scan again the morning after patching.', 'Verify', 'Proof that the fix worked.'],
          ['Uninstall an old program that nobody uses.', 'Remediate', 'Removing the software removes its flaws.']
        ]
      }
    ]
  },
  terms: [
    ['Credentialed scan', 'A scan that signs in to the system and sees much more.'],
    ['Non-credentialed scan', 'A scan from the outside, as a stranger would see it.'],
    ['IPAM', 'IP address management: a record of which addresses belong to what.'],
    ['CSPM', 'Cloud security posture management: checks cloud settings continuously.'],
    ['Remediation', 'Fixing a weakness.'],
    ['Exception', 'A documented, approved, and temporary decision not to fix something yet.'],
    ['Verification', 'Proving that a fix worked, usually by scanning again.'],
    ['Bug bounty', 'A program that pays outside researchers for reporting flaws.'],
    ['Responsible disclosure', 'Reporting a flaw privately and giving time to fix it before going public.'],
    ['Prioritization', 'Ranking findings by real risk to your organization.']
  ],
  quiz: [
    {
      q: 'Which finding should be fixed **first**?',
      a: ['CVSS 7.8 on an internet-facing server, and attackers are using the flaw today', 'CVSS 9.9 on a computer with no network connection', 'CVSS 8.0 on a server whose attack path is fully blocked by a firewall', 'CVSS 5.0 on a lobby TV'],
      why: 'It can be reached, and it is under attack right now. The other systems have a lower chance of being hit or little to lose.'
    },
    {
      q: 'What can a credentialed scan do that a non-credentialed scan cannot?',
      a: ['Sign in and check installed software and settings', 'Scan more than one computer during the same night', 'Find the open ports on a computer across the network', 'Fix the problems that it finds without any help'],
      why: 'Signing in gives the scanner an inside view. Both types can find open ports, and neither one fixes anything.'
    },
    {
      q: 'A patch was applied to every server over the weekend. What should happen **next**?',
      a: ['Rescan to verify that the flaw is gone', 'Close the ticket and file the report', 'Delete the reports from the old scans', 'Lower the CVSS score of the flaw'],
      why: 'Patches fail quietly more often than people expect. Verification turns "we think it is fixed" into "it is fixed."'
    },
    {
      q: 'A critical medical device cannot be patched until the vendor visits in two months. What is the **best** action now?',
      a: ['Isolate it and add monitoring, and document the exception', 'Do nothing at all until the vendor\'s technician visits', 'Patch it anyway tonight without telling the vendor', 'Turn off the scanner so that it stops reporting the flaw'],
      why: 'Compensating controls lower the risk in the meantime, and the documented exception keeps it from being forgotten.'
    },
    {
      q: 'A researcher finds a flaw in your website and wants to report it safely. What should your organization have in place?',
      a: ['A responsible disclosure policy', 'A captive portal for visitors', 'An implicit deny rule', 'A cold site in another city'],
      why: 'It tells researchers how to report, what is allowed, and that honest reports will not be punished.'
    },
    {
      q: 'A scanner reports a flaw. A careful check shows that the system is not vulnerable. What is this called?',
      a: ['False positive', 'False negative', 'Zero-day', 'Exception'],
      why: 'The scanner raised an alarm about something that is not there. Record the evidence so that it does not waste time again.'
    }
  ],
  exam: [
    {
      q: 'A penetration tester used a "medium" flaw to become a domain administrator. How should the organization treat that flaw?',
      a: ['As a top priority, because it was proven to work here', 'As medium, because the CVSS score does not change', 'As a false positive, because no data was stolen', 'As a job to plan for in next year\'s budget'],
      why: 'Proof beats theory. A flaw that leads to full control in your environment matters more than its general score.'
    },
    {
      q: 'Which **two** pieces of information show that a documented exception is being handled properly?', n: 2,
      a: ['An expiration date', 'Approval by someone with the authority to accept the risk', 'A promise that nobody will attack it', 'The scanner\'s serial number'],
      why: 'Exceptions are temporary and need an accountable approver. Without an end date, they become permanent holes.'
    },
    {
      q: 'A scan covers every address in the inventory, but an attacker enters through a device the scan never touched. Which tool would have helped the scan cover everything in use?',
      a: ['IPAM', 'DLP', 'BIMI', 'UPS'],
      why: 'IP address management shows which addresses are in use, including ones that nobody put on the scan list.'
    },
    {
      q: 'Match each step with an example.',
      match: [['Identify', 'Run a credentialed scan'], ['Prioritize', 'Move the internet-facing flaw to the top'], ['Remediate', 'Install the patch'], ['Verify', 'Scan again']],
      extra: ['Buy more licenses'],
      why: 'Find it, rank it, fix it, prove it. Then report the results and start again.'
    }
  ]
});
