lesson({
  id: '4.6',
  title: 'Automation and orchestration',
  short: 'Automation',
  objective: 'Given a scenario, apply automation and orchestration solutions to secure operations.',
  mins: 13,
  big: 'Attackers use automation, so defenders have to as well. Automation does one repetitive task. Orchestration links many tasks across many tools into a complete response. Done well, it turns 40 minutes of clicking into seconds. Done badly, it makes a mistake 3,000 times before lunch.',
  goals: [
    'Follow a SOAR playbook from alert to closed ticket',
    'Say which tasks are safe to automate and which need a person',
    'Place each security check in a CI/CD pipeline',
    'Name the risks of automating and the guardrails that control them'
  ],
  read: `
## Automation and orchestration

**Automation** is one task that runs by itself. A script disables an account. **Orchestration** connects many automated tasks and tools. The alert opens a ticket, looks up the address, isolates the laptop, and tells the analyst.

A **SOAR** platform (security orchestration, automation, and response) runs these workflows. Each workflow is called a **playbook**.

[[fig:soar]]

The tools talk to each other through **integrations**, usually **APIs**. The SIEM tells SOAR about an alert. SOAR asks the EDR tool to isolate a computer. The firewall blocks an address. The ticket system records it all.

## What teams automate

: User provisioning | Accounts are created from HR records on day one and removed on the last day. The script never forgets the last app.
: Resource provisioning | Servers are built from templates, with the safe settings already in them.
: Desired state management | A tool compares each system with the approved settings and **fixes drift by itself**. If someone turns off a firewall, it turns the firewall back on.
: Anomaly detection | Software learns what normal looks like and flags what does not fit.
: Ticket management | Alerts open, route, and escalate tickets, so nothing gets lost.

## Where AI helps

: Agentic AI | Agents that carry out several steps with tools, such as gathering evidence for an alert.
: Chatbot | Answers questions, explains alerts, and writes search queries.
: Predictive analysis | Forecasts what is likely to fail or be attacked next.
: AI-augmented baselines | Learns normal behavior for each user and adjusts as it changes.

The warnings from stop 2.6 apply. Give AI agents the least access they need, have a person approve anything serious, and log everything.

## The risks, and the guardrails

[[fig:guard]]

: Guardrails | Limits that keep automation safe: approval steps, a maximum number of actions, a narrow scope, and an off switch.
: Automation logic | The rules must be right and tested. A wrong rule repeats its mistake at full speed.
: Process first | Write down and fix the process *before* you automate it. Automating a broken process breaks things faster.
: Complexity and cost | Every script is something to maintain, secure, and pay for.
: Single point of failure | If one tool runs everything, what happens when it stops? And who understands the script after its author leaves? That is **technical debt**.
: Credentials | Automation accounts have broad powers, which makes them a favorite target.
: Deployment | Test it, release it to a small group first, keep versions, and have a way back.

:::tip Exam tip
If the question describes a script that caused an outage, look for **guardrails** or **testing**. If it describes a repetitive task that people do slowly or inconsistently, look for **automation**.
:::

## Security inside software delivery

**CI/CD** means continuous integration and continuous deployment. Code is built, tested, and released automatically, often many times a day. **DevSecOps** adds a security check at every stage. A failed check stops the line.

[[fig:cicd]]

Finding a flaw early is called **shifting left**. It is much cheaper to fix a mistake while someone is typing it than after customers are using it.

:::mix Easy to mix up
**Automation** is one task. **Orchestration** is many tasks, working together. If the answer choices include both, count the tools. More than one tool in a coordinated flow is orchestration.
:::

:::why Why this matters
Security teams are small and alerts never stop. Automation is how three people protect thousands of devices. The benefits the exam likes to name are saved time, consistent settings, faster response, less burnout, and more time to look for hidden threats.
:::
`,
  figs: [
    {
      id: 'soar', title: 'A playbook for a reported phishing email',
      cap: 'A machine does the routine work. A person handles the unclear cases.',
      svg: (() => {
        const s = [['1', 'Extract', 'links, files, sender'], ['2', 'Enrich', 'check threat lists and a sandbox'], ['3', 'Decide', 'how bad is the score?'], ['4', 'Act', 'delete it from every inbox'], ['5', 'Close', 'ticket done, reporter thanked']];
        let o = B(4, 4, 200, 46, 'Someone reports an email', 'card', { z: 15, w: 600 }) + A([[66, 52], [66, 84]], { c: 'ink' });
        s.forEach(([n, t, d], i) => { const x = 4 + i * 137; o += B(x, 88, 124, 108, `${t}\n${d}`, i === 2 ? 'line' : 'tint', { z: 17, s: 14.5, pad: 8 }) + NUM(x + 14, 90, n); if (i < 4) o += A([[x + 125, 142], [x + 136, 142]], { c: 'ink', h: 9 }); });
        o += A([[340, 198], [340, 236]], { c: 'ink', dash: true }) + T(352, 218, 'not sure', { a: 'start', z: 15, w: 600, v: 'mid' }) + B(224, 240, 232, 56, 'A person looks at it\nand makes the call', 'good', { z: 16, s: 15 }) + A([[458, 268], [477, 268], [477, 200]], { c: 'good' });
        return SVG(682, 302, 'A reported email goes through five steps: extract, enrich, decide, act, and close. Unclear cases go to a person, who makes the call.', o);
      })(),
      how: [
        'Someone clicks "Report phishing," and the playbook starts.',
        'Steps 1 and 2 collect facts. A person would need many minutes of copying and pasting.',
        'Step 3 compares the result with a limit. A clear case goes straight on.',
        'The dashed arrow is the most important part. An unclear case goes to a person.',
        'Steps 4 and 5 clean up and close the ticket, the same way every time.'
      ],
      check: ['Why not let the playbook delete every email that anyone reports?', 'People report real messages by mistake. Without a decision step, one wrong click could delete a real payroll notice from 2,000 inboxes.']
    },
    {
      id: 'guard', title: 'The same rule, with and without a guardrail',
      svg: (() => {
        let o = B(4, 4, 672, 48, 'The rule: "After 5 failed sign-ins, disable the account"', 'navy', { z: 17 }) + T(340, 74, 'An attacker tries 5 bad passwords on every one of 3,000 employees', { z: 15.5, w: 650, c: 'bad' });
        [['No guardrail', '3,000 accounts disabled', 'The attacker shut down the company with its own security tool.', 'bad', 4], ['With a guardrail', '10 accounts, then stop and ask', 'A person sees what is going on and blocks the attacker instead.', 'good', 350]].forEach(([t, a, d, k, x]) => { o += B(x, 96, 326, 170, '', k, { sw: 3 }) + T(x + 163, 122, t, { w: 780, z: 18 }) + T(x + 163, 156, a, { w: 700, z: 17, c: k }) + T(x + 163, 190, d, { z: 15.5, width: 270, c: 'ink' }) + (k === 'bad' ? '' : ''); });
        return SVG(680, 272, 'A rule disables accounts after five failed sign-ins. Without a guardrail an attacker can disable 3,000 accounts. With a limit of ten, the automation stops and asks a person.', o);
      })(),
      how: [
        'The rule at the top sounds reasonable, and for one attacker and one account it is.',
        'Then an attacker uses it against you.',
        'On the left, the automation obeys 3,000 times. On the right, a limit stops it at 10 and calls a person.'
      ],
      check: ['Name two other guardrails that would help here.', 'Never disable emergency or administrator accounts automatically, and have an off switch that anyone on the team can use.']
    },
    {
      id: 'cicd', title: 'Security at every stage of the pipeline',
      cap: 'Each check is a gate. If it fails, the code goes back.',
      svg: (() => {
        const s = [['Code', 'editor warns as you type'], ['Commit', 'secrets scan'], ['Build', 'scan of outside libraries'], ['Test', 'SAST and DAST'], ['Release', 'code signing'], ['Deploy', 'scan of settings']];
        let o = '';
        s.forEach(([t, d], i) => { const x = 4 + i * 114; o += B(x, 40, 102, 54, t, 'line', { z: 17, pad: 4 }) + B(x, 118, 102, 78, d, 'tint', { z: 15, w: 550, pad: 7 }) + A([[x + 51, 116], [x + 51, 97]], { c: 'ink', h: 9 }); if (i < 5) o += A([[x + 103, 67], [x + 113, 67]], { c: 'ink', h: 9 }); });
        o += A([[670, 232], [16, 232]], { c: 'good', w: 5 }) + T(340, 258, 'Shift left: the earlier you find it, the cheaper it is to fix', { w: 700, z: 16, c: 'good' }) + T(4, 18, 'Software is built from left to right', { a: 'start', z: 15, c: 'ink2' });
        return SVG(680, 272, 'Six stages, code, commit, build, test, release, and deploy, each with a security check. An arrow points left: finding a flaw earlier is cheaper.', o);
      })(),
      how: [
        'The top row is how software is made, from the editor to the customer.',
        'The bottom row is the check at each stage. For example, a leaked password is caught at **Commit**, before anyone else sees it.',
        '**SAST** reads the code. **DAST** attacks the running program.',
        'The green arrow points left because early is better.'
      ],
      check: ['A developer adds a free library that has a known flaw. Which stage should catch it?', 'Build. That is where outside libraries, called dependencies, are pulled in and scanned.']
    }
  ],
  videos: ['R9ojg881dLs', 'k7ju95jDxFA', 'J73MELGF6u0'],
  watchFor: [
    'Benefits of scripting that go beyond saving time',
    'What "technical debt" means',
    'How a playbook differs from a single script',
    'Where security fits into a pipeline that never stops'
  ],
  activity: {
    title: 'Build the playbook',
    intro: 'Set up an automatic response to phishing, let one day of email run through it, and fix whatever goes wrong.',
    parts: [
      {
        kind: 'custom', title: 'Tune the phishing playbook',
        intro: 'The playbook gives every reported email a danger score from 0 to 100. Choose the settings, run the day, and adjust until every event ends well.',
        render(done) {
          const S = { del: 70, mid: 'ignore', exec: 'auto', cap: 'none', end: 'none' };
          const res = h('div', { class: 'res' });
          const judge = () => {
            const act = score => score >= S.del ? 'delete' : score >= 40 ? S.mid : 'leave';
            const say = { delete: 'deleted it from every inbox', ignore: 'closed it with no action', ask: 'sent it to an analyst', leave: 'left it alone' };
            const a1 = act(96), a2 = act(12), a3 = act(64), a4 = act(76);
            return [
              ['A fake bank email went to 212 employees. Score: 96.', a1 === 'delete', `The playbook ${say[a1]}.` + (a1 === 'delete' ? '' : ' Four people clicked it.')],
              ['Someone reported the company newsletter. Score: 12.', a2 === 'leave', `The playbook ${say[a2]}.`],
              ['A new supplier\'s invoice has an odd link. Score: 64.', a3 === 'ask', `The playbook ${say[a3]}.` + (a3 === 'ask' ? ' The analyst called the supplier. It was a real attack.' : a3 === 'delete' ? ' The evidence is gone, and nobody ever checked.' : ' It was a real attack, and someone paid it.')],
              ['The real payroll notice uses a shortened link. Score: 76.', a4 === 'ask', `The playbook ${say[a4]}.` + (a4 === 'ask' ? ' The analyst cleared it in one minute.' : a4 === 'delete' ? ' Now 2,000 people are asking where their pay notice went.' : ' That worked, but only by luck.')],
              ['Phishing comes from the finance director\'s real mailbox, during the quarterly close.', S.exec === 'ask', S.exec === 'ask' ? 'The analyst phoned the director, who was in a meeting. Together they locked the account in three minutes.' : 'The account was disabled at once, in the middle of a call with the bank. The fix was right, but the surprise was expensive.'],
              ['An attacker makes 3,000 accounts look hacked, hoping you will disable them all.', S.cap === 'five', S.cap === 'five' ? 'The playbook disabled 5, stopped, and called for help.' : 'The playbook disabled all 3,000. The company is closed for the day.'],
              ['The next morning, your manager asks what happened.', S.end === 'ticket', S.end === 'ticket' ? 'Every action is in a ticket, and each person who reported an email got a thank-you.' : 'There are no records. People who reported emails never heard back and have stopped reporting.']
            ];
          };
          const run = h('button', { class: 'btn', type: 'button', onclick: () => {
            const out = judge(), good = out.filter(x => x[1]).length;
            fill(res, h('div', { role: 'status' }, h('h4', { class: 'endh' }, `${good} of ${out.length} events ended well`)), h('ul', { class: 'trail' }, out.map(([t, ok, d]) => h('li', { class: ok ? 'ok' : 'no' }, icon(ok ? 'check' : 'cross', ok ? 'Good' : 'Bad'), h('div', {}, h('b', {}, t), h('p', {}, d))))),
              good === out.length ? verdict(true, h('p', {}, 'Clear cases are automatic, unclear ones go to a person, powerful actions have limits, and everything is recorded. That is a playbook you can trust.')) : h('p', {}, 'Read what went wrong, change one setting, and run the day again.'));
            if (good === out.length) done('Your playbook handled the whole day.');
          } }, 'Run the day');
          const set = k => v => { S[k] = v; fill(res); };
          return h('div', { class: 'panel' },
            chipRow('Delete automatically when the score is at least', [50, 70, 90].map(v => ({ t: String(v), v })), set('del'), S.del),
            chipRow('When the score is in the middle (40 or more)', [{ t: 'Close it, no action', v: 'ignore' }, { t: 'Delete it anyway', v: 'delete' }, { t: 'Ask an analyst', v: 'ask' }], set('mid'), S.mid),
            chipRow('If an executive\'s real account sends phishing', [{ t: 'Disable it instantly', v: 'auto' }, { t: 'Ask an analyst first', v: 'ask' }], set('exec'), S.exec),
            chipRow('Accounts it may disable in an hour without approval', [{ t: 'No limit', v: 'none' }, { t: '5', v: 'five' }], set('cap'), S.cap),
            chipRow('When it is finished', [{ t: 'Nothing', v: 'none' }, { t: 'Save a ticket and tell the reporter', v: 'ticket' }], set('end'), S.end),
            h('div', { style: 'margin-top:22px' }, run), res);
        }
      },
      {
        kind: 'sort', title: 'Should a machine do it?',
        ask: [{ label: 'Best approach', opts: ['Automate it', 'Automate, with human approval', 'Fix the process first'] }],
        cards: [
          ['Remove all access on an employee\'s last day, based on the HR record.', 'Automate it', 'It is repetitive and rule-based, and speed matters.'],
          ['Shut down the main ordering system when one server shows malware.', 'Automate, with human approval', 'This may be the right move, but the business impact is huge. A person should decide.'],
          ['Handle lost laptops. Every office does it differently, and nobody has written it down.', 'Fix the process first', 'Agree on the steps before you automate. Otherwise you only make the confusion faster.'],
          ['Look up every suspicious address in five threat lists.', 'Automate it', 'It is dull, frequent, and harmless if it is wrong.'],
          ['Turn a firewall back on when someone switches it off by hand.', 'Automate it', 'This is desired state management.'],
          ['Let an AI agent email customers about a data breach.', 'Automate, with human approval', 'An agent can write a draft. Lawyers and leaders must approve what goes out.'],
          ['Build new servers from a scanned, approved template.', 'Automate it', 'Every server gets the same safe settings.'],
          ['Block an entire country\'s addresses after one failed sign-in.', 'Automate, with human approval', 'A broad action on weak evidence needs a person.']
        ]
      },
      {
        kind: 'match', title: 'Put each check in the pipeline',
        pairs: [
          ['The editor underlines unsafe code as it is typed', 'Code'],
          ['A scan finds an API key before it is saved to the shared repository', 'Commit'],
          ['A scan finds a flaw in an outside library', 'Build'],
          ['A tool attacks the running program to look for holes', 'Test'],
          ['A digital signature is added to the finished software', 'Release'],
          ['Cloud settings are checked just before going live', 'Deploy']
        ]
      },
      {
        kind: 'spot', title: 'Review the script',
        intro: 'A coworker wrote this script to clean up old accounts every night. Select the lines that worry you.',
        lines: [
          ['# Disable accounts that nobody has used for 90 days'],
          ['login("svc-cleanup", "Winter2023!")', 'The password is written in the script. Use a secrets vault.'],
          ['role = "domain-admin"', 'Far too much power for this job. It needs only the right to disable normal user accounts.'],
          ['accounts = find_unused(days = 90)'],
          ['for each account in accounts:'],
          ['\u00a0\u00a0disable(account)', 'There is no limit and no exception list. If the search goes wrong, it could disable everyone, including the emergency account.'],
          ['write_log("finished")', 'The log does not say which accounts were changed, so nobody can check it or undo it.'],
          ['email_summary_to("it-team@corp.example")']
        ],
        why: 'The idea is good. With a vault, least privilege, a limit, an exception list, and a proper log, it would be a good script too.'
      }
    ]
  },
  terms: [
    ['Automation', 'One task that runs by itself.'],
    ['Orchestration', 'Many automated tasks and tools working together in one flow.'],
    ['SOAR', 'Security orchestration, automation, and response: a platform that runs playbooks.'],
    ['Playbook', 'A step-by-step workflow for responding to one kind of event.'],
    ['Guardrails', 'Limits that keep automation from doing too much harm.'],
    ['Desired state management', 'Tools that fix a system when it drifts from the approved settings.'],
    ['Technical debt', 'Old scripts and shortcuts that become hard to maintain.'],
    ['CI/CD', 'Building, testing, and releasing code automatically and often.'],
    ['DevSecOps', 'Building security checks into every stage of software delivery.'],
    ['Shift left', 'Finding problems earlier in development, when they are cheap to fix.'],
    ['SAST', 'Testing code by reading it, without running it.'],
    ['DAST', 'Testing a running program from the outside.'],
    ['Agentic AI', 'AI that carries out several steps with tools.']
  ],
  quiz: [
    {
      q: 'An alert makes one system open a ticket, check the address in a threat list, isolate the laptop, and message the analyst. What is this?',
      a: ['Orchestration', 'A single automated script', 'Federation', 'Alert fatigue'],
      why: 'Several tools work together in one coordinated flow. Automation alone would be just one of those steps.'
    },
    {
      q: 'A script disabled 900 accounts because of one wrong date. Which guardrail would have limited the damage **most**?',
      a: ['A cap on how many accounts it may change without approval', 'A faster server, so that the script finishes in less time', 'A longer password on the account of the script\'s author', 'A schedule that runs the script more often than once a day'],
      why: 'A cap stops the script after a few changes and asks a person. Speed would only have made it worse.'
    },
    {
      q: 'At which pipeline stage should a password hidden in the code be caught?',
      a: ['Commit, by secrets scanning', 'Release, by code signing', 'Deploy, by a load balancer', 'After customers report it'],
      why: 'Catching it at commit keeps it from ever reaching the shared repository. Signing proves who published the code. It does not look for secrets.'
    },
    {
      q: 'Someone turns off a server\'s firewall by hand. Four minutes later, a tool turns it back on. What did this?',
      a: ['Desired state management', 'Predictive analysis', 'E-discovery', 'Port mirroring'],
      why: 'The tool compares each system with its approved settings and corrects drift.'
    },
    {
      q: 'Each analyst handles malware alerts in a different way, and the results vary. A manager wants to buy a SOAR tool tomorrow. What should come **first**?',
      a: ['Agree on and write down the process', 'Buy the most expensive tool', 'Automate one analyst\'s habits', 'Turn off malware alerts'],
      why: 'Automation repeats whatever you give it. If the process is unclear, the tool will repeat the confusion.'
    },
    {
      q: 'What does "shift left" mean?',
      a: ['Finding security problems earlier in development', 'Moving the servers to a data center farther away', 'Giving more of the alerts to the night shift', 'Reading logs from right to left'],
      why: 'A flaw found while coding is much cheaper to fix than one found after release.'
    }
  ],
  exam: [
    {
      q: 'An organization automates user provisioning from its HR system. Which security benefit is the **greatest**?',
      a: ['Access is removed quickly and completely when someone leaves', 'Passwords are no longer needed for any of the company\'s systems', 'Every new user becomes an administrator on the first day', 'MFA can be turned off, because scripts do not make mistakes'],
      why: 'People forget steps, especially when someone leaves. Automation removes access from every connected system on time.'
    },
    {
      q: 'The only engineer who understood a critical security script has left. Nobody dares to change it. Which **two** risks does this show?', n: 2,
      a: ['Technical debt', 'A single point of failure', 'Too many guardrails', 'Shift left'],
      why: 'Old code that nobody understands is technical debt, and relying on one person or script is a single point of failure.'
    },
    {
      q: 'An AI agent helps analysts by investigating alerts. Which design is **safest**?',
      a: ['It can read logs, and a person approves any change it suggests', 'It has domain administrator rights to save time', 'It keeps no record of its actions, to protect employees\' privacy', 'It follows any instructions found in the emails that it reads'],
      why: 'Least privilege and human approval limit the damage if the agent is wrong or is tricked by hidden instructions.'
    },
    {
      q: 'Match each tool with its job.',
      match: [['SIEM', 'Collects logs and raises the alert'], ['SOAR', 'Runs the playbook'], ['EDR', 'Isolates the computer'], ['Ticketing system', 'Records what was done']],
      extra: ['Signs the software'],
      why: 'In an orchestrated response, each tool does its part, and SOAR conducts the group.'
    }
  ]
});
