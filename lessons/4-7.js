lesson({
  id: '4.7',
  title: 'Incident response',
  short: 'Incident response',
  objective: 'Summarize concepts associated with incident response activities.',
  mins: 17,
  big: 'Every organization will have a bad day. What turns it into a disaster is not knowing what to do. Incident response is a practiced routine: confirm it, stop the spread, remove the attacker, recover, tell the right people, and learn.',
  goals: [
    'Put the phases of incident response in order',
    'Contain an infected computer without destroying evidence',
    'Collect evidence in the right order and keep a chain of custody',
    'Explain who must be told, and how quickly'
  ],
  read: `
## The phases

An **event** is anything that happens. An **incident** is an event that threatens or harms the organization.

[[fig:phases]]

## 1. Preparation

This phase happens **before** anything goes wrong.

: Roles | A named team, often called a **CSIRT**: a leader, analysts, IT, legal, communications, HR. Each has a backup person and a phone number that works during an outage.
: Playbooks | Written steps for likely problems, such as ransomware, a lost laptop, or a stolen account.
: Training | Everyone knows how to report a problem. Responders know their tools.
: Tabletop exercise | The team **talks** through a pretend incident around a table. Cheap, and it reveals a lot.
: Simulation | A hands-on exercise that **acts out** an attack.

## 2. Identification

Is this real? Clues come from SIEM and EDR alerts, from people inside (an **internal advisory**), or from outside, such as a vendor or the FBI (an **external advisory**). **Threat hunting** means going out to look for attackers who have not set off any alarm.

## 3. Investigation

What happened, how far did it go, and how did they get in? This is **digital forensics**.

: Order of volatility | Collect the evidence that **disappears fastest** first.
: Chain of custody | A record of who held the evidence, when, where, and why. **One gap can ruin it in court.**
: Preservation | Work on a copy, never on the original. Use a **write blocker**, and compare **hashes** to prove that nothing changed.
: Legal hold | An order to stop deleting anything related to a case.
: E-discovery | Finding and handing over electronic records for a legal case.

[[fig:volatility]]

## 4. Containment

Stop the spread. Isolate the computer from the network, disable the stolen account, block the attacker's address.

[[fig:isolate]]

:::tip Exam tip
For a running, infected computer, the best first step is nearly always to **isolate it from the network and leave it on**. Turning it off erases memory, which may hold the malware, the attacker's connections, or even the encryption key.
:::

## 5. Negotiation

If there is a ransom demand, trained specialists, lawyers, and usually the insurer handle it, along with law enforcement. **Never improvise.** Paying may break sanctions laws, and there is no promise that the files come back or that stolen data gets deleted. Whether to pay is a business and legal decision.

## 6. Eradication and recovery

**Eradication** removes everything the attacker left: malware, back doors, fake accounts. Close the hole they used and reset passwords. Often the safest choice is to rebuild from a clean image.

**Recovery** brings systems back from clean backups, the most important first, and watches closely in case the attacker returns.

:::mix Easy to mix up
**Containment** stops the bleeding. **Eradication** removes the cause. **Recovery** gets back to normal. If you restore before you eradicate, the attacker is still inside and starts again.
:::

## 7. Notification

Tell leaders and staff, customers whose data was exposed, law enforcement, and anyone the law requires.

| Rule | Who must be told | How fast |
|---|---|---|
| **GDPR** (EU) | The privacy authority | Within 72 hours of learning about it |
| **SEC** (US public companies) | Investors, in a public filing | Within 4 business days of deciding that it matters to investors |
| **HIPAA** (US health data) | The affected people | Without delay, and within 60 days at most |

Laws change, and states and contracts add their own rules, so real teams always check with a lawyer. In the US, a rule for critical infrastructure (CIRCIA) will add a 72-hour deadline once it takes effect.

## 8. After the incident

: Lessons learned | A meeting soon afterward, **without blame**. What happened, what worked, what will we change?
: Root cause analysis | Keep asking "why?" The phishing email is the symptom. Missing MFA may be the cause.
: Post-incident reporting (PIR) | The written record: timeline, impact, actions, cause, and recommendations.

The lessons go back into **preparation**, and the circle closes.

:::why Why this matters
Teams that have practiced recover faster, pay less, and stay on the right side of the law. During a real incident, nobody rises to the occasion. They fall back on what they have rehearsed.
:::
`,
  figs: [
    {
      id: 'phases', title: 'Eight phases of incident response',
      cap: 'What you learn at the end makes you better prepared at the start.',
      svg: (() => {
        const s = [['Prepare', 'plans and drills'], ['Identify', 'is it real?'], ['Investigate', 'what happened?'], ['Contain', 'stop the spread'], ['Negotiate', 'only for extortion'], ['Remove, recover', 'clean, then restore'], ['Notify', 'tell who must know'], ['Learn', 'what do we change?']];
        const X = i => 4 + (i < 4 ? i : 7 - i) * 171, Y = i => i < 4 ? 14 : 150; let o = '';
        s.forEach(([t, d], i) => { o += B(X(i), Y(i), 158, 92, `${t}\n${d}`, i === 4 ? 'ghost' : i === 0 || i === 7 ? 'good' : i === 3 ? 'line' : 'tint', { z: 17, s: 15, pad: 6 }) + NUM(X(i) + 14, Y(i), i + 1); });
        [0, 1, 2].forEach(i => { o += A([[X(i) + 159, 60], [X(i + 1) - 1, 60]], { c: 'ink', h: 9 }); });
        [4, 5, 6].forEach(i => { o += A([[X(i) - 1, 196], [X(i + 1) + 159, 196]], { c: 'ink', h: 9 }); });
        o += A([[X(3) + 79, 108], [X(3) + 79, 134]], { c: 'ink' }) + A([[X(0) + 79, 148], [X(0) + 79, 109]], { c: 'good', w: 4 });
        return SVG(684, 248, 'Eight phases in a loop: prepare, identify, investigate, contain, negotiate, remove and recover, notify, and learn, which leads back to prepare.', o);
      })(),
      how: [
        'Follow the numbers. The top row runs left to right, and the bottom row runs back.',
        'Phase 4, containing the damage, is the most urgent once you know that it is real.',
        'Phase 5 is dashed because it happens only when attackers demand money.',
        'The green arrow closes the loop. Lessons become better plans.',
        'In real life, the phases overlap. Notification often begins early.'
      ],
      check: ['Older books list six steps: preparation, identification, containment, eradication, recovery, and lessons learned. What does this version add?', 'It spells out investigation, negotiation, and notification as their own activities. The order of the original six has not changed.']
    },
    {
      id: 'volatility', title: 'Collect what disappears first',
      svg: (() => {
        const r = [['CPU registers and cache', 'gone in less than a second', 'bad', 672], ['Memory (RAM)', 'gone when the power goes off', 'bad', 624], ['Temporary files', 'overwritten within hours or days', 'tint', 576], ['Hard drive', 'stays, but changes with use', 'tint', 528], ['Backups and copied logs', 'stay for months or years', 'good', 480]];
        let o = '';
        r.forEach(([t, d, k, w], i) => { const y = 4 + i * 52; o += B(4, y, w, 45, '', k) + T(52, y + 23, t, { a: 'start', w: 750, z: 16.5, v: 'mid' }) + T(w - 10, y + 23, d, { a: 'end', z: 15, c: 'ink2', v: 'mid' }) + NUM(28, y + 23, i + 1); });
        return SVG(680, 266, 'Order of volatility, from first to last: CPU registers and cache, memory, temporary files, hard drive, backups and copied logs.', o);
      })(),
      how: [
        'Collect from the top down.',
        'Memory holds running programs, open network connections, and sometimes passwords or keys. All of it disappears when the computer is turned off.',
        'The bottom rows can wait. They will still be there tomorrow.'
      ],
      check: ['You have time to collect only one thing before a computer loses power. What is it?', 'The contents of memory (RAM). The hard drive will still be there afterward.']
    },
    {
      id: 'isolate', title: 'Unplug the network, not the power',
      svg: (() => {
        let o = '';
        [['Pull the power', 'bad', 4, ['Spread stops', 'Memory is erased', 'Running malware is gone', 'Files may be damaged'], [1, 0, 0, 0]], ['Isolate the network', 'good', 350, ['Spread stops', 'Memory is kept', 'Malware can be studied', 'Work can resume sooner'], [1, 1, 1, 1]]].forEach(([t, k, x, li, ok]) => {
          o += B(x, 4, 326, 236, '', k, { sw: 3 }) + PIC('computer', x + 44, 46, k, 1.5) + T(x + 86, 48, t, { a: 'start', w: 780, z: 19, v: 'mid' });
          li.forEach((s, i) => { const y = 100 + i * 34; o += PATH(ok[i] ? `M${x + 30} ${y} l6 7 l12 -14` : `M${x + 32} ${y - 6} l13 13 M${x + 45} ${y - 6} l-13 13`, { s: ok[i] ? 'good' : 'bad', w: 4 }) + T(x + 62, y, s, { a: 'start', z: 16, w: 550, v: 'mid' }); });
        });
        return SVG(680, 246, 'Pulling the power stops the spread but erases memory. Isolating the network stops the spread and keeps the evidence.', o);
      })(),
      how: [
        'Both choices stop the infection from reaching other computers.',
        'Pulling the power also destroys the most fragile evidence.',
        'EDR tools can isolate a computer with one click and leave a private line open to the responders.'
      ],
      check: ['When might you pull the power anyway?', 'When the malware is destroying data right now and you have no way to isolate or stop it. It is a last resort.']
    },
    {
      id: 'custody', title: 'A chain of custody record',
      cap: 'Every hand, every time, with no gaps.',
      svg: (() => {
        const r = [['Dec 3, 9:15', 'R. Vance', 'Collected laptop, sealed in bag 0091', 0], ['Dec 3, 10:05', 'K. Ito', 'Stored in evidence locker 4', 0], ['Dec 4, 8:30', '?', 'Taken out of the locker', 1], ['Dec 4, 17:00', 'K. Ito', 'Returned to locker 4', 0]];
        let o = B(4, 4, 672, 40, '', 'line') + T(20, 24, 'When', { a: 'start', c: 'white', w: 700, z: 16, v: 'mid' }) + T(150, 24, 'Who', { a: 'start', c: 'white', w: 700, z: 16, v: 'mid' }) + T(270, 24, 'What happened', { a: 'start', c: 'white', w: 700, z: 16, v: 'mid' });
        r.forEach(([a, b, c, bad], i) => { const y = 50 + i * 46; o += B(4, y, 672, 40, '', bad ? 'bad' : 'card', { sw: bad ? 4 : 2 }) + [[20, a], [150, b], [270, c]].map(([x, t]) => T(x, y + 20, t, { a: 'start', z: 16, v: 'mid', w: bad ? 700 : 450 })).join(''); });
        o += T(660, 162, 'who had it?', { a: 'end', z: 15.5, w: 700, c: 'bad', v: 'mid' });
        return SVG(680, 238, 'A custody record with four entries. The third entry has no name, so nobody knows who had the evidence for that time.', o);
      })(),
      how: [
        'Each row is one handover of the evidence.',
        'Rows 1, 2, and 4 are complete: a time, a person, and an action.',
        'Row 3 has no name. For more than eight hours, nobody can prove who had the laptop or what they did with it.'
      ],
      check: ['The laptop itself was never changed. Why does the missing name still matter?', 'Nobody can **prove** that it was not changed. A lawyer will say that someone could have added or deleted files.']
    }
  ],
  videos: ['X2UiMLxRdhE', 'CYFe16lCRMk', 'UtDWApdO8Zk'],
  watchFor: [
    'What belongs in an incident response "go bag"',
    'Why systems are often rebuilt instead of cleaned',
    'How a tabletop exercise is run',
    'What a legal hold requires',
    'How a hash proves that evidence is unchanged'
  ],
  activity: {
    title: 'Ransomware on a Monday morning',
    intro: 'You are the incident lead. Make seven decisions, then handle the evidence.',
    parts: [
      {
        kind: 'story', title: 'You are in charge',
        nodes: {
          start: {
            t: '**6:40 AM.** The help desk calls. Five people in accounting cannot open their files. Every file name now ends in ".lockd," and one screen shows a demand for money.',
            q: 'What is your first move?',
            opts: [
              { t: 'Isolate the five computers from the network and leave them on', say: 'The spread stops, and the evidence in memory is safe.', to: 'account', good: true },
              { t: 'Tell everyone to pull the power cords', say: 'The spread stops, but the memory is gone, along with clues that may have included the encryption key.', to: 'account' },
              { t: 'Email the whole company to ask who else has a problem', say: 'While you type, 40 more computers are locked. The attacker may also be reading your email.', to: 'account' }
            ]
          },
          account: {
            t: '**6:58 AM.** The EDR tool shows that every computer was attacked through one account, "svc-print." Right now, it is signing in to the file servers.',
            ex: '06:55:12  LOGIN OK   svc-print   file-srv-01\n06:56:40  LOGIN OK   svc-print   file-srv-02\n06:57:31  LOGIN OK   svc-print   file-srv-03',
            q: 'What now?',
            opts: [
              { t: 'Disable svc-print and end its sessions', say: 'Encryption stops at the third server. This is still containment: you cut off the attacker\'s hands.', to: 'evidence', good: true },
              { t: 'Watch the account for a day to learn more', say: 'Watching can be useful, but not while the attacker is locking servers. You lose two more.', to: 'evidence' },
              { t: 'Reset your own password', say: 'That is a good habit, but it does nothing about the account being used.', to: 'evidence' }
            ]
          },
          evidence: {
            t: '**8:15 AM.** The spread has stopped. You need to know how they got in. The first infected computer is isolated and still running.',
            q: 'What do you collect first?',
            opts: [
              { t: 'A copy of its memory (RAM)', say: 'It is the most fragile evidence, and it holds the running malware and its connections.', to: 'ransom', good: true },
              { t: 'A copy of its hard drive', say: 'You will need that too, but the drive will still be there in an hour. The memory may not.', to: 'ransom' },
              { t: 'Last month\'s backup', say: 'Backups are the least fragile evidence of all. They can wait.', to: 'ransom' }
            ]
          },
          ransom: {
            t: '**10:30 AM.** The note demands $400,000 within three days and threatens to publish stolen files. The CEO says, "Email them. See if you can get a discount."',
            q: 'What do you recommend?',
            opts: [
              { t: 'Bring in legal, the cyber insurer, and law enforcement, and let specialists handle any contact', say: 'They check whether paying would even be legal, buy time, and keep you from giving anything away.', to: 'clean', good: true },
              { t: 'Email the attackers yourself', say: 'You mention that you are insured. The price goes up.', to: 'clean' },
              { t: 'Pay right away to save time', say: 'The payment might break sanctions laws, and nothing guarantees a working key or that the stolen files are deleted.', to: 'clean' }
            ]
          },
          clean: {
            t: '**Tuesday.** The investigators have the story. A phishing email arrived last Wednesday. The attackers then hid a back door on two servers. Sunday\'s backups were made after that, but Tuesday\'s backups from last week are clean.',
            q: 'What must happen before you restore anything?',
            opts: [
              { t: 'Remove the back doors, rebuild the infected systems, reset passwords, and close the hole', say: 'Eradication first. Now a restore will last.', to: 'notify', good: true },
              { t: 'Restore Sunday\'s backup right away so that people can work', say: 'The back doors are still there, and Sunday\'s backup contains them. By evening, the files are locked again.', to: 'notify' },
              { t: 'Delete the phishing email and move on', say: 'The email is long finished with its job. The back doors are the problem now.', to: 'notify' }
            ]
          },
          notify: {
            t: '**Wednesday.** Systems are coming back, the most important first. Then the investigators confirm that 8,000 customer records were copied. Some of those customers live in Germany.',
            q: 'What do you do?',
            opts: [
              { t: 'Work with legal on the deadlines, and notify regulators and customers on time', say: 'Under GDPR, the clock is 72 hours from the moment you learned about it. You make it.', to: 'learn', good: true },
              { t: 'Wait until the investigation is completely finished', say: 'That takes five weeks. The 72-hour deadline passed long ago, and now there is a fine as well.', to: 'learn' },
              { t: 'Say nothing, because the systems are working again', say: 'The attackers publish the files on Friday. Your customers hear it from the news.', to: 'learn' }
            ]
          },
          learn: {
            t: '**Two weeks later.** Everything works. Everyone is tired. The final meeting is on the calendar.',
            q: 'What should the meeting be about?',
            opts: [
              { t: 'What happened, what worked, and what will change, with no blame', say: 'People speak openly. You find the root causes: no MFA on email, and a printer account with far too much access.', to: 'end', good: true },
              { t: 'Finding out who clicked on the email', say: 'Now everyone is afraid to report the next one. The real causes stay in place.', to: 'end' },
              { t: 'Cancel it, because people need a rest', say: 'Six months later, the same attack works again.', to: 'end' }
            ]
          },
          end: { t: '**The report is finished.** It has a timeline, the impact, the actions taken, the root causes, and a list of changes, each with an owner and a date. That list goes straight into your preparation for next time.' }
        }
      },
      {
        kind: 'order', title: 'Order of volatility',
        intro: 'Put the evidence in the order you should collect it.',
        items: [
          ['CPU registers and cache', 'Changes many times a second'],
          ['Memory: running programs and open connections', 'Gone when the power goes off'],
          ['Temporary files on the disk', 'Soon overwritten'],
          ['The rest of the hard drive', 'Stays after a shutdown'],
          ['Logs copied to another server, and backups', 'Kept for months']
        ],
        why: 'Start with what disappears first and finish with what will still be there next month.'
      },
      {
        kind: 'spot', title: 'Check the evidence log',
        intro: 'The case goes to court next month. Select every entry that a lawyer for the other side would attack.',
        lines: [
          ['Dec 3, 9:15 AM. Laptop collected by R. Vance. Sealed in bag 0091.'],
          ['Dec 3, 9:40 AM. Drive hash recorded: 8d1f...c07a.'],
          ['Dec 3, 10:05 AM. Placed in locker 4. Signed by R. Vance and K. Ito.'],
          ['Dec 4, 8:30 AM. Taken out of locker 4.', 'There is no name and no reason. Nobody can say who had the laptop. The chain of custody is broken.'],
          ['Dec 4, 2:10 PM. K. Ito starts the original laptop to look around.', 'Starting a computer changes hundreds of files. Work on a copy, and use a write blocker.'],
          ['Dec 4, 5:00 PM. Back in locker 4. Signed by K. Ito and R. Vance.'],
          ['Dec 5, 9:00 AM. Forensic copy made. Hash: 51be...99d2.', 'This does not match the hash from December 3, so the evidence has changed.'],
          ['Dec 5, 9:30 AM. Analysis begins on the copy.']
        ],
        why: 'One missing signature and one curious click were enough to put the whole case at risk. The mismatched hash proves it.'
      },
      {
        kind: 'sort', title: 'Which phase is it?', n: 8,
        ask: [{ label: 'Phase', opts: ['Preparation', 'Identification', 'Investigation', 'Containment', 'Eradication and recovery', 'Notification', 'Post-incident'] }],
        cards: [
          ['The team talks through a pretend data leak over lunch.', 'Preparation', 'This is a tabletop exercise.'],
          ['An analyst checks whether an alert is a real attack or a false alarm.', 'Identification', 'The question is, "Is this real?"'],
          ['A technician makes a forensic copy of a drive and records its hash.', 'Investigation', 'Evidence is collected to learn what happened.'],
          ['An infected server is moved to an isolated network.', 'Containment', 'The spread stops here.'],
          ['A server is rebuilt from a clean image, and data is restored.', 'Eradication and recovery', 'The attacker\'s traces are gone, and service returns.'],
          ['Letters go out to customers whose data was stolen.', 'Notification', 'The people affected are told what happened and what to do.'],
          ['The team asks "why?" five times and finds that MFA was missing.', 'Post-incident', 'This is root cause analysis.'],
          ['Phone numbers on the contact list are tested every three months.', 'Preparation', 'Plans must work before you need them.'],
          ['A stolen user account is disabled.', 'Containment', 'It takes away the attacker\'s access.'],
          ['The passwords of every affected account are reset, and a back door is deleted.', 'Eradication and recovery', 'Everything the attacker could use is removed.']
        ]
      }
    ]
  },
  terms: [
    ['Incident', 'An event that threatens or harms the organization.'],
    ['CSIRT', 'Computer security incident response team.'],
    ['Tabletop exercise', 'Talking through a pretend incident to test the plan.'],
    ['Threat hunting', 'Actively searching for attackers who have not set off alarms.'],
    ['Order of volatility', 'Collecting the evidence that disappears fastest first.'],
    ['Chain of custody', 'A complete record of who held evidence, when, and why.'],
    ['Write blocker', 'A device that lets you read a drive without changing it.'],
    ['Legal hold', 'An order to keep everything related to a case.'],
    ['E-discovery', 'Finding and handing over electronic records for a legal case.'],
    ['Containment', 'Stopping an incident from spreading.'],
    ['Eradication', 'Removing the attacker and everything they left behind.'],
    ['Root cause analysis', 'Finding the reason behind an incident, not only the symptom.'],
    ['Lessons learned', 'A blameless meeting about what to improve.'],
    ['Post-incident report', 'The written record of an incident: timeline, impact, cause, and changes.']
  ],
  quiz: [
    {
      q: 'A laptop is infected and trying to reach other computers. What should you do **first**?',
      a: ['Isolate it from the network and leave it powered on', 'Turn it off right away so that the malware stops', 'Reinstall Windows and restore the user\'s files', 'Run a disk cleanup and ask the user to restart it'],
      why: 'Isolation stops the spread and keeps the evidence in memory. Shutting down or reinstalling would destroy it.'
    },
    {
      q: 'Which evidence should be collected **first**?',
      a: ['The contents of memory', 'The hard drive', 'Last week\'s backup', 'Printed reports'],
      why: 'Follow the order of volatility. Memory disappears when the power goes off. The others stay.'
    },
    {
      q: 'A company restores its servers from backup on the day of an attack. That night, the servers are encrypted again. Which step was skipped?',
      a: ['Eradication', 'Notification', 'Lessons learned', 'Preparation'],
      why: 'The attacker was still inside. Back doors, stolen accounts, and the original hole must be removed before recovery.'
    },
    {
      q: 'What does a chain of custody record prove?',
      a: ['Who had the evidence at every moment', 'That the suspect is guilty of the crime', 'How much the damaged laptop cost', 'That the malware was never seen before'],
      why: 'It shows that nobody could have changed the evidence unnoticed. A gap can make the evidence useless in court.'
    },
    {
      q: 'The leadership team sits in a conference room and talks through what it would do in a ransomware attack. What is this called?',
      a: ['A tabletop exercise', 'A penetration test', 'A failover test', 'Threat hunting'],
      why: 'A tabletop is a discussion. No systems are touched. A simulation would act the attack out.'
    },
    {
      q: 'What is the main goal of a lessons-learned meeting?',
      a: ['To improve, without blaming anyone', 'To find someone to dismiss', 'To negotiate with the attackers', 'To collect volatile evidence'],
      why: 'People share honest details only when they feel safe. The result is a list of changes with owners and dates.'
    }
  ],
  exam: [
    {
      q: 'No alerts have fired. An analyst thinks that a skilled attacker might be using PowerShell and searches the logs for signs of it. What is the analyst doing?',
      a: ['Threat hunting', 'Containment', 'E-discovery', 'Alert tuning'],
      why: 'Hunting starts with an idea and searches for proof, without waiting for an alarm.'
    },
    {
      q: 'An organization expects a lawsuit about a former employee. What must it do with that person\'s mailbox, which is scheduled for deletion?',
      a: ['Place it under a legal hold', 'Delete it on schedule', 'Encrypt it and lose the key', 'Give it to the new employee'],
      why: 'A legal hold stops normal deletion of anything that may be evidence. Deleting it could be punished by the court.'
    },
    {
      q: 'Which **two** actions help prove that a forensic copy is exact and that the original was not changed?', n: 2,
      a: ['Comparing hash values', 'Using a write blocker', 'Compressing the copy', 'Renaming the drive'],
      why: 'Matching hashes show that the copy is identical. A write blocker keeps the computer from changing the original while it is read.'
    },
    {
      q: 'Match each action with its phase.',
      match: [['Block the attacker\'s address', 'Containment'], ['Restore from a clean backup', 'Recovery'], ['Tell the regulator within 72 hours', 'Notification'], ['Update the ransomware playbook', 'Post-incident']],
      extra: ['Negotiation'],
      why: 'Stop it, bring systems back, tell those who must know, and improve the plan.'
    }
  ]
});
