lesson({
  id: '4.4',
  title: 'Alerting and monitoring',
  short: 'Monitoring',
  objective: 'Explain security alerting and monitoring concepts and tools.',
  mins: 14,
  big: 'A company\'s computers write millions of log lines a day. Nobody can read them all. Monitoring gathers them in one place, connects the dots, and turns millions of lines into a few alerts that a person can act on.',
  goals: [
    'Describe what a SIEM does in four steps',
    'Explain why alert tuning matters in both directions',
    'Tell syslog, SNMP, NetFlow, and SCAP apart',
    'Choose between an agent and agentless collection'
  ],
  read: `
## What gets watched

- **Systems:** sign-ins, programs that start, setting changes on servers and laptops.
- **Applications:** errors, strange transactions, attack patterns.
- **Infrastructure:** firewalls, switches, Wi-Fi, and cloud services, plus the traffic between them.

## The SIEM: one place for every log

A **SIEM** (security information and event management) is the heart of a security operations center, or **SOC**. It does four things.

[[fig:siem]]

: Aggregate | Collect logs from everywhere. A copy off the original computer also stays safe if an attacker erases the first one.
: Normalize | Put them all in one format, so "failed login," "logon failure," and "event 4625" mean the same thing.
: Correlate | Link related events. This is where the value is.
: Alert | Tell a person, or start an automatic response.

[[fig:story]]

## Alert tuning

An alert rule needs a threshold. Set it too low, and analysts drown in **false positives**. They get tired and start to ignore alarms, which is called **alert fatigue**. Set it too high, and you create **false negatives**, the attacks nobody sees.

**Tuning** adjusts rules so that real attacks stand out. It is never finished, because the network keeps changing.

:::tip Exam tip
If a question describes analysts who ignore alerts because there are too many, the answer is **alert tuning**, not more staff and not turning the alerts off.
:::

## Collecting the data

: Agent | Software installed on each computer. More detail, more to maintain.
: Agentless | Data is pulled remotely. Easier to set up, less detail.
: Port mirroring | A switch copies traffic to a monitoring port, also called SPAN. A **tap** is a hardware version.
: Packet analyzer | Captures and shows the actual traffic. Wireshark and tcpdump are the famous ones.
: Archiving | Keeps old logs safe for as long as investigations and laws need them.
: Benchmarks | Trusted settings lists. Scanning compares systems with them to find drift.

## Four protocols to know

| Name | What it does | Remember |
|---|---|---|
| **syslog** | Sends log messages to a collector | UDP 514 is plain text. TCP 6514 uses TLS |
| **SNMP** | Asks network devices how they are. A **trap** is a device speaking up on its own | Use only **version 3**, which is encrypted |
| **NetFlow** | Records who talked to whom, when, and how much | Like a phone bill. No content |
| **SCAP** | A common language for flaws and settings | Lets different tools share results |

[[fig:flow]]

:::mix Easy to mix up
**NetFlow** shows *that* a computer sent 40 GB to a strange address at 2 AM. A **packet capture** shows *what* was in it, if it was not encrypted. NetFlow is small enough to keep for months, and its open version is called **IPFIX**. Full captures are huge.
:::

## Seeing it at a glance

**Dashboards** show the current state on one screen. **Reports** summarize trends for managers and auditors. A **network management system** watches the health of routers and switches, usually through SNMP. **Automated alerts** reach people by email, text, or chat, so nobody has to stare at a screen.

:::case Quiet is a signal too
A server sends about 5,000 log lines an hour for years. On Tuesday, it sends none. No alarm rings, because nothing "bad" was logged. An attacker had turned off logging. Good teams create an alert for **missing logs**.
:::

:::why Why this matters
Prevention fails sooner or later. Monitoring decides how long an attacker goes unnoticed. A well-tuned SIEM is the difference between catching password guessing on day one and hearing about the breach from the police months later.
:::
`,
  figs: [
    {
      id: 'siem', title: 'Inside a SIEM',
      cap: 'Millions of lines go in on the left. A few alerts come out on the right.',
      svg: (() => {
        let o = ''; ['Firewalls', 'Servers, laptops', 'Cloud, apps', 'Sign-ins', 'EDR and DLP'].forEach((t, i) => { const y = 6 + i * 48; o += B(4, y, 138, 40, t, 'card', { z: 15.5, w: 600, pad: 4 }) + A([[144, y + 20], [176, 122 + (i - 2) * 16]], { c: 'ink', h: 9 }); });
        o += B(180, 34, 330, 176, '', 'tint') + T(345, 58, 'SIEM', { w: 800, z: 20, c: 'line' });
        [['1', 'Aggregate', 'collect'], ['2', 'Normalize', 'one format'], ['3', 'Correlate', 'link events'], ['4', 'Alert', 'raise a flag']].forEach(([n, t, d], i) => { const x = 192 + (i % 2) * 156, y = 82 + Math.floor(i / 2) * 60; o += B(x, y, 150, 52, `${t}\n${d}`, i === 2 ? 'line' : 'card', { z: 16, s: 14.5 }); });
        o += [['Alerts to a person', 'bad', 34], ['Dashboards', 'card', 96], ['Archive', 'card', 158]].map(([t, k, y]) => B(548, y, 130, 52, t, k, { z: 15.5, pad: 6 }) + A([[512, 122], [544, y + 26]], { c: 'ink', h: 10 })).join('');
        return SVG(684, 250, 'Logs from firewalls, computers, cloud, sign-ins, and security tools flow into a SIEM, which aggregates, normalizes, correlates, and alerts. Alerts, dashboards, and an archive come out.', o);
      })(),
      how: [
        'On the left are the sources. Each one writes logs in its own style.',
        'The SIEM collects them, puts them in one format, links related events, and raises alerts.',
        'The dark box, **correlate**, is what makes a SIEM more than a storage bin.',
        'On the right are the results: alerts for people, dashboards for a quick look, and an archive for investigations.'
      ],
      check: ['Why should logs be copied to the SIEM right away instead of staying on each server?', 'An attacker who takes over a server can erase its logs. The copy in the SIEM is out of reach.']
    },
    {
      id: 'story', title: 'Three small events, one big story',
      cap: 'No single log looks alarming. Together, they show a break-in.',
      svg: (() => {
        let o = '';
        [['VPN log, 2:01 AM', '31 failed sign-ins for "dlopez," then 1 success'], ['Directory log, 2:04 AM', '"dlopez" creates a new administrator account'], ['Firewall log, 2:19 AM', '6 GB sent to an address nobody has used before']].forEach(([t, d], i) => { const y = 6 + i * 86; o += B(4, y, 330, 74, `${t}\n${d}`, 'card', { z: 16, s: 15, a: 'start', pad: 18 }) + A([[336, y + 37], [404, 129 + (i - 1) * 24]], { c: 'line', w: 3.5 }); });
        o += B(408, 62, 270, 134, 'One alert\nAccount "dlopez" was taken over, a back door was created, and data is leaving.', 'bad', { z: 20, s: 16, sw: 4 });
        return SVG(682, 256, 'A VPN log shows failed sign-ins then a success. A directory log shows a new administrator account. A firewall log shows a large upload. Together they make one alert about a taken-over account.', o);
      })(),
      how: [
        'Read each box on the left as if it were the only one you had. Each could be innocent.',
        'Now look at the times and the username. All three happened within 18 minutes, and they involve one account.',
        'Correlation joins them. The analyst gets one clear alert instead of three small puzzles.'
      ],
      check: ['What two things let the SIEM connect these events?', 'The shared username and the closeness in time. That is why every system needs accurate, synchronized clocks (NTP).']
    },
    {
      id: 'flow', title: 'The phone bill and the recording',
      svg: (() => {
        let o = B(4, 4, 326, 214, '', 'card') + T(167, 30, 'NetFlow: the phone bill', { w: 750, z: 17.5 }) + B(350, 4, 330, 214, '', 'card') + T(515, 30, 'Packet capture: the recording', { w: 750, z: 17.5 });
        [['From', '10.4.0.31'], ['To', '203.0.113.9'], ['Port', '443'], ['When', '2:19 AM'], ['How much', '6 GB']].forEach(([a, b], i) => { o += T(40, 62 + i * 26, a, { a: 'start', z: 15.5, c: 'ink2' }) + T(150, 62 + i * 26, b, { a: 'start', z: 15.5, m: true, w: 600 }); });
        o += T(167, 200, 'small, keeps for months', { z: 15, w: 600 });
        ['POST /upload HTTP/1.1', 'Host: files.example', 'name="clients.xlsx"', '...every byte...'].forEach((t, i) => { o += T(376, 66 + i * 28, t, { a: 'start', z: 15.5, m: true }); });
        o += T(515, 200, 'complete, but enormous', { z: 15, w: 600 });
        return SVG(684, 224, 'NetFlow records who, when, and how much. A packet capture records the full content.', o);
      })(),
      how: [
        'A phone bill shows who called whom and for how long. It does not say what was said. NetFlow is like that.',
        'A packet capture is the full recording. It answers more questions, takes far more space, and may contain private data.',
        'Many teams keep NetFlow for everything and capture packets only when they need a closer look.'
      ],
      check: ['The upload used HTTPS. What would the packet capture show?', 'Scrambled content, unless the company decrypts the traffic. Even then, NetFlow already shows that 6 GB left at 2:19 AM.']
    }
  ],
  videos: ['np2WI_rM-Ok', 'nNiNTviiacU', '9RfsRn7m7OE', 'ZDJ-BLPLWq4'],
  watchFor: [
    'Why logs from many systems are kept in one place',
    'What alert tuning changes',
    'What SCAP lets different tools do',
    'How NetFlow differs from capturing packets',
    'Why an agent sees more than an agentless check'
  ],
  activity: {
    title: 'Tune the alarm',
    intro: 'An untuned alert is either deafening or silent. Set yours so that it catches every real attack without waking anyone up for nothing.',
    parts: [
      {
        kind: 'custom', title: 'Failed sign-in alert',
        intro: 'These are the failed sign-ins from one night. Three of them are real attacks. A bar that reaches the marker sets off the alert. Change the settings until all three attacks are caught with **no** false alarms.',
        render(done) {
          const E = [
            ['j.ortiz from 10.4.0.31', 3, 3, 0, 'Typed an old password on Monday morning.'],
            ['m.chen from 10.4.0.52', 4, 4, 0, 'A phone kept trying the old password.'],
            ['p.singh from 10.4.0.77', 7, 7, 0, 'Caps Lock.'],
            ['kiosk-2 from 10.4.0.90', 9, 9, 0, 'A saved password expired.'],
            ['scanner from 10.9.0.5', 55, 55, 0, 'The approved vulnerability scanner, on its nightly schedule.'],
            ['ceo from 192.0.2.90', 12, 12, 1, 'Slow, careful password guessing.'],
            ['admin from 203.0.113.50', 48, 48, 1, 'Fast password guessing.'],
            ['26 different accounts from 198.51.100.77', 1, 26, 1, 'Password spraying: one try on each account.']
          ];
          let by = 'account', skip = false, limit = 5; const max = 60;
          const rows = h('div', { class: 'tune' }), sum = h('ul', { class: 'big', style: 'margin:22px 0 6px' }), res = h('div', { role: 'status' }), lab = h('b', {});
          const slider = h('input', { type: 'range', min: '2', max: String(max), step: '1', value: String(limit), 'aria-label': 'Alert after this many failures', oninput: e => { limit = +e.target.value; draw(); } });
          function draw() {
            lab.textContent = `Alert after ${limit} failures in ten minutes`;
            let tp = 0, fp = 0, fn = 0;
            rows.style.setProperty('--at', `${limit / max * 100}%`);
            fill(rows, E.map(([n, a, s, real, why]) => {
              const v = by === 'account' ? a : s, muted = skip && n.startsWith('scanner'), fired = v >= limit && !muted;
              if (fired && real) tp++; else if (fired) fp++; else if (real) fn++;
              const st = fired ? (real ? 'Caught' : 'False alarm') : real ? 'Missed attack' : muted ? 'Ignored' : 'Quiet';
              return h('div', { class: 'trow ' + (fired ? (real ? 'ok' : 'no') : real ? 'no' : '') }, h('div', { class: 'tn' }, h('span', {}, n), h('b', {}, st)), h('div', { class: 'tb' }, h('i', { style: `width:${v / max * 100}%` }), h('span', {}, v)), h('small', {}, real ? 'Real attack. ' : 'Harmless. ', why));
            }));
            fill(sum, h('li', {}, h('b', {}, `${tp} of 3`), h('span', {}, 'attacks caught')), h('li', {}, h('b', {}, fp), h('span', {}, fp === 1 ? 'false alarm' : 'false alarms')));
            const win = tp === 3 && fp === 0;
            fill(res, win ? verdict(true, h('p', {}, 'Counting by source caught the spraying attack, the scanner is excluded because you know what it is, and the threshold sits between the clumsiest employee and the slowest attacker.'))
              : h('p', { class: 'muted' }, fn && by === 'account' && tp >= 1 ? 'Hint: the spraying attack tries each account only once. What if you count by where the attempts come from?' : fp && tp === 3 ? 'All of the attacks are caught. Now get rid of the noise.' : 'Watch which bars cross the line.'));
            if (win) done('Tuned: three attacks caught, no false alarms.');
          }
          draw();
          return h('div', { class: 'panel' }, chipRow('Count failures for each', [{ t: 'Account', v: 'account' }, { t: 'Source address', v: 'source' }], v => { by = v; draw(); }, by), chipRow('Known scanner', [{ t: 'Alert on it', v: false }, { t: 'Leave it out', v: true }], v => { skip = v; draw(); }, skip), h('div', { class: 'picks' }, lab, slider), rows, sum, res);
        }
      },
      {
        kind: 'cases', title: 'On shift in the SOC',
        intro: 'Four things on your screen tonight. What does each one tell you?',
        cases: [
          {
            q: 'What do these flow records suggest?',
            ex: 'SOURCE       DESTINATION     PORT   BYTES   TIME\n10.4.0.31    203.0.113.9     443    4 KB    01:00\n10.4.0.31    203.0.113.9     443    4 KB    01:05\n10.4.0.31    203.0.113.9     443    4 KB    01:10\n10.4.0.31    203.0.113.9     443    4 KB    01:15',
            a: ['Beaconing: malware checking in on a schedule', 'A normal software download', 'A denial-of-service attack', 'A failed hard drive'],
            why: 'The same size, the same address, every five minutes, in the middle of the night. People are not that regular. Machines are.'
          },
          {
            q: 'What is the biggest concern?',
            ex: 'LOG VOLUME, SERVER fin-db-01\n09:00   5,204 lines\n10:00   5,117 lines\n11:00       0 lines\n12:00       0 lines   (server is online)',
            a: ['Someone may have turned off logging on a finance server', 'The server has no users today', 'The SIEM is working too well', 'The disk is encrypted'],
            why: 'The server is running but silent. Attackers often disable logs to hide. Missing logs deserve an alert of their own.'
          },
          {
            q: 'Which change fixes this without hiding attacks?',
            ex: 'ALERTS TODAY: 2,140\n  2,096  "Unusual login" from the company VPN address\n     31  Malware blocked\n     13  New administrator account created',
            a: ['Tune the "unusual login" rule to recognize the company VPN', 'Turn off all login alerts', 'Hire 20 analysts', 'Delete the SIEM archive'],
            why: 'One badly tuned rule makes 98% of the noise and hides 13 alerts that matter much more. Fix the rule and keep the coverage.'
          },
          {
            q: 'Which problem should be fixed?',
            ex: 'switch-3# show running-config | include snmp\nsnmp-server community public RO\nsnmp-server version 2c',
            a: ['It uses SNMPv2c with the default community string "public"', 'It uses SNMPv3 with encryption', 'SNMP should never be used', 'The switch needs a UPS'],
            why: 'Version 2c sends its password, called a community string, in plain text, and "public" is the default. Move to SNMPv3.'
          }
        ]
      },
      {
        kind: 'match', title: 'Match the job to the tool',
        pairs: [
          ['Send log messages to a central collector', 'syslog'],
          ['See who talked to whom and how much, without content', 'NetFlow'],
          ['Look inside individual packets', 'Packet analyzer'],
          ['Ask a router about its health, with encryption', 'SNMPv3'],
          ['Let scanners from different vendors describe flaws the same way', 'SCAP'],
          ['Copy switch traffic to an IDS', 'Port mirroring'],
          ['Link events from many systems into one alert', 'SIEM']
        ]
      }
    ]
  },
  terms: [
    ['SIEM', 'Collects logs from everywhere, links related events, and raises alerts.'],
    ['SOC', 'Security operations center: the team that watches and responds.'],
    ['Log aggregation', 'Collecting logs from many sources in one place.'],
    ['Correlation', 'Linking related events from different systems.'],
    ['Alert tuning', 'Adjusting rules to cut false alarms without missing attacks.'],
    ['Alert fatigue', 'Ignoring alarms because there are too many.'],
    ['Agentless', 'Collecting data remotely, with nothing installed on the system.'],
    ['syslog', 'The standard way to send log messages. UDP 514, or TCP 6514 with TLS.'],
    ['SNMP', 'Checks on the health of network devices. Use version 3.'],
    ['SNMP trap', 'A message a device sends on its own when something happens.'],
    ['NetFlow', 'Records of who talked to whom, when, and how much, without content.'],
    ['SCAP', 'Standards that let security tools share results in one language.'],
    ['Port mirroring (SPAN)', 'A switch copies traffic to a monitoring port.'],
    ['Packet analyzer', 'A tool that captures and shows network traffic, such as Wireshark.']
  ],
  quiz: [
    {
      q: 'A SOC gets 3,000 alerts a day, and nearly all are harmless. Analysts have begun to close them without reading. What should be done **first**?',
      a: ['Tune the alert rules', 'Turn off the SIEM', 'Raise every threshold to the maximum', 'Move the logs to a USB drive'],
      why: 'This is alert fatigue. Careful tuning removes noise and keeps the alerts that matter. Setting every threshold to the maximum would hide real attacks.'
    },
    {
      q: 'Which SIEM function links a failed login on the VPN with a new administrator account on a server?',
      a: ['Correlation', 'Archiving', 'Normalization', 'Reporting'],
      why: 'Correlation connects related events from different sources. Normalization puts logs into one format so that this is possible.'
    },
    {
      q: 'You need to know whether a computer sent a large amount of data to an unknown address last month. You do not need the content. Which source is **best**?',
      a: ['NetFlow records', 'A vulnerability scan', 'The antivirus version number', 'A captive portal'],
      why: 'NetFlow stores who, when, and how much in little space, so it can be kept for a long time.'
    },
    {
      q: 'Which version of SNMP should be used, and why?',
      a: ['Version 3, because it adds authentication and encryption', 'Version 1, because it is the simplest', 'Version 2c, because the community string is secret', 'Any version, because SNMP is always encrypted'],
      why: 'Versions 1 and 2c send the community string in plain text, so anyone listening can read it.'
    },
    {
      q: 'A team wants the **most detailed** information about what programs run on each laptop, even away from the office. What should it use?',
      a: ['An agent on each laptop', 'Agentless collection', 'Port mirroring on the office switch', 'SNMP traps'],
      why: 'An agent sees processes and files from the inside and keeps working on any network.'
    },
    {
      q: 'A server that normally sends thousands of log lines an hour suddenly sends none, but it is still online. What should you think?',
      a: ['Logging may have been turned off to hide something', 'Everything is fine because there are no alerts', 'The server finished its work', 'The SIEM should be deleted'],
      why: 'Silence is unusual behavior too. Missing logs are a classic sign of an attacker covering their tracks.'
    }
  ],
  exam: [
    {
      q: 'Logs must cross an untrusted network on their way to the collector. Which option protects them?',
      a: ['syslog over TLS on TCP 6514', 'Classic syslog on UDP 514', 'SNMPv2c traps on UDP 162', 'NetFlow version 5 on UDP 2055'],
      why: 'Classic syslog is plain text and can lose messages. TLS adds encryption, and TCP confirms delivery.'
    },
    {
      q: 'What is the main risk of setting an alert threshold too **high**?',
      a: ['False negatives', 'False positives', 'Alert fatigue', 'Too much storage'],
      why: 'With a high threshold, smaller or slower attacks never reach it, so nobody is told. A low threshold causes false positives and fatigue.'
    },
    {
      q: 'Events from three servers cannot be put in the right order because their times do not agree. What should be fixed?',
      a: ['Time synchronization with NTP', 'The size of the log files', 'The antivirus signatures', 'The RAID level'],
      why: 'Correlation depends on time. Synchronized clocks let you build a correct timeline.'
    },
    {
      q: 'Match each need with the right monitoring capability.',
      match: [['Compare server settings with a trusted standard', 'Benchmark scan'], ['Show current status on one screen', 'Dashboard'], ['Keep three years of logs for an auditor', 'Archiving'], ['Give an IDS a copy of switch traffic', 'Port mirroring']],
      extra: ['Crypto erase'],
      why: 'Benchmarks find drift, dashboards give a quick view, archives serve investigations and audits, and mirroring feeds passive sensors.'
    }
  ]
});
