lesson({
  id: '1.2',
  title: 'Change management',
  short: 'Change management',
  objective: 'Given a scenario, demonstrate the impact of change management processes on security.',
  mins: 11,
  big: 'Every change to a system can break something or open a hole. Change management is the routine that lets you change things safely, undo them if they fail, and know exactly what is different afterward.',
  goals: [
    'Put the steps of a safe change in order',
    'Decide when to back out and when to fail forward',
    'Spot side effects such as restarts, dependencies, and allow lists',
    'Explain how documentation and version control protect security'
  ],
  read: `
## Why changes need a process

Think about a technician who opens a firewall port "just for today" to help a vendor. The vendor finishes, everyone goes home, and the port stays open for two years. No attacker had to break anything. The hole was a change that nobody wrote down.

**Change management** prevents that. A change can be a patch, a new firewall rule, an upgrade, or a new user role. The process is the same for all of them.

[[fig:flow]]

## The people and paperwork

: Owner | One named person who is responsible for the change from request to closure. If nobody owns it, nobody fixes it when it goes wrong.
: Stakeholders | Everyone the change touches: users, the help desk, other IT teams, managers, sometimes customers. They get consulted before and informed after.
: Impact analysis | What could this affect, how badly, and what is the risk of **not** doing it? Security counts here, not only uptime.
: Test results | Proof from a test or staging copy that the change works and breaks nothing.
: Change advisory board (CAB) | A mix of technical and business people who review the request and approve it, deny it, or send it back for more work.
: Maintenance window | An agreed time, usually quiet hours, when downtime is allowed.
: Backout plan | Written steps to return to the last known good state. It needs a backup or snapshot taken *before* the change.
: Standard operating procedure (SOP) | Step-by-step instructions for a routine change that is already approved, so it is done the same safe way every time.

An urgent fix can use a faster emergency path. It still gets reviewed, just afterward.

## When it goes wrong: back out or fail forward

**Backing out** means undoing the change. You restore the snapshot and try again another day. This is the normal answer.

**Failing forward** means fixing the problem by moving ahead with a quick correction. You choose this when going back is impossible or riskier. The classic example is a database that has already been converted to a new format, with new orders arriving in it.

:::mix Easy to mix up
A **backout plan** undoes one change. A **disaster recovery plan** (3.4) brings the business back after a major event such as a fire. If the question is about a failed patch, it wants the backout plan.
:::

## Technical side effects to check first

- **Allow lists and deny lists.** New software may need to be added to the approved application list, and a new service may need a firewall rule. Forget it and the change fails. Make the rule too broad and you open a hole.
- **Restricted activities.** The approval covers a specific scope. Doing "one more quick fix" outside that scope is how surprise outages happen.
- **Downtime.** Plan for it, tell people, and keep it inside the window.
- **Service and application restarts.** Many changes need one. Confirm that the service comes back *with its security settings intact*.
- **Legacy applications.** Old software may stop working under a new operating system or protocol.
- **Dependencies.** One service often leans on others, such as DNS, a database, or a certificate. Map them before you touch anything.

:::case Example: patching a web server
The owner files a request to install a security patch. The impact analysis notes that the web server, its load balancer, and its certificate are connected. The patch is tested in staging. The board approves it for Saturday night. Before starting, the technician takes a snapshot, which is the backout plan. After patching, the technician restarts the service, checks that HTTPS works, updates the build document, and closes the ticket.
:::

## Write it down: documentation and version control

After a change, update the **diagrams** (network maps and data flows) and any **policies and procedures** that describe the old setup. An outdated map misleads the next technician. During an attack, it misleads the people trying to stop it.

**Version control** records every revision of code, scripts, and configuration files: who changed what, and when. You can compare two versions, find the change that caused a problem, and roll back to an exact point. Git is the most common tool. Firewall configurations and infrastructure as code (3.1) belong there too.

:::tip Exam tip
Scenario questions often describe an outage and ask what was skipped. Match the clue to the step. No way to undo it means there was no **backout plan**. Another system broke by surprise means the **impact analysis** missed a dependency. Nobody knew about it means **stakeholders** or **approval** were skipped.
:::

:::why Why this matters
You cannot defend a network that you cannot accurately describe. Change management keeps the picture true, so an unexpected change stands out as a warning sign instead of being one more mystery.
:::
`,
  figs: [
    {
      id: 'flow', title: 'The path of a safe change',
      cap: 'The board is the gate. The backout plan is the safety net.',
      svg: (() => {
        const a = [['1', 'Request\nan owner asks'], ['2', 'Impact\nwhat could break?'], ['3', 'Test\nin a safe copy'], ['4', 'Approve\nthe board decides']], b = [['5', 'Schedule\na quiet window'], ['6', 'Implement\nsnapshot, change'], ['7', 'Verify\ndoes it work?'], ['8', 'Document\nupdate and close']];
        let o = '';
        a.forEach((s, i) => { const x = 6 + i * 170; o += B(x, 26, 146, 78, s[1], i === 3 ? 'navy' : 'tint') + NUM(x + 16, 26, s[0]); if (i < 3) o += A([[x + 148, 65], [x + 168, 65]], { c: 'ink' }); });
        o += A([[589, 106], [589, 140], [79, 140], [79, 172]], { c: 'ink' });
        b.forEach((s, i) => { const x = 6 + i * 170; o += B(x, 176, 146, 78, s[1], i === 3 ? 'good' : 'tint') + NUM(x + 16, 176, s[0]); if (i < 3) o += A([[x + 148, 215], [x + 168, 215]], { c: 'ink' }); });
        o += A([[419, 256], [419, 330], [332, 330]], { c: 'bad' }) + T(429, 292, 'It failed', { a: 'start', w: 700, c: 'bad' });
        o += B(166, 292, 164, 76, 'Back out\nreturn to the snapshot', 'bad');
        o += A([[164, 330], [30, 330], [30, 256]], { c: 'ink2', dash: true }) + T(38, 300, 'Try again later', { a: 'start', z: 14.5, c: 'ink2' });
        o += B(506, 292, 168, 76, 'Or fail forward\nonly if going back is worse', 'ghost') + A([[440, 330], [502, 330]], { c: 'bad', dash: true });
        return SVG(680, 376, 'Eight steps: request, impact, test, approve, schedule, implement, verify, document. If verification fails, back out to the snapshot or fail forward.', o);
      })(),
      how: [
        'Follow the top row first. Nothing touches the live system until the board approves it in step 4.',
        'In step 6 the snapshot comes before the change. Without it, there is nothing to go back to.',
        'If step 7 fails, the red path leads to the backout plan. The dashed path, failing forward, is for the rare case when going back would do more harm.',
        'Step 8 is part of the change. A change that is not documented is not finished.'
      ],
      check: ['A technician installs an urgent patch at noon, and it works perfectly. The technician tells nobody. What is still missing?', 'Approval (or an after-the-fact emergency review) and documentation. A change that works can still leave the network map wrong and the team unaware.']
    },
    {
      id: 'depend', title: 'One change, many dependencies',
      cap: 'Changing the box in the middle can break anything it is connected to.',
      svg: (() => {
        let o = B(252, 128, 176, 88, 'Web server\nnew operating system', 'line', { r: 18 });
        const n = [[8, 8, 'DNS record\npoints to its address'], [252, 6, 'Load balancer\nchecks if it is alive'], [496, 8, 'TLS certificate\nexpires, needs its key'], [8, 252, 'Old reporting app\nneeds the old version', 'bad'], [252, 256, 'Database\nexpects one login'], [496, 252, 'Firewall rules\nallow set ports only']];
        const from = [[252, 146], [340, 126], [428, 146], [252, 200], [340, 218], [428, 200]], to = [[178, 86], [340, 88], [502, 86], [178, 262], [340, 254], [502, 262]];
        n.forEach((b, i) => { o += B(b[0], b[1], 176, 78, b[2], b[3] || 'tint') + A([from[i], to[i]], { c: b[3] ? 'bad' : 'ink2', both: true }); });
        return SVG(680, 338, 'A web server in the center is linked to DNS, a load balancer, a certificate, an old reporting app, a database, and firewall rules.', o);
      })(),
      how: [
        'The box in the middle is the only thing you plan to change.',
        'Every arrow is something that relies on it, or that it relies on. Each one goes on the impact analysis.',
        'The red box is the trap. The old reporting app works only with the version you are about to remove, so it needs a plan of its own.'
      ],
      check: ['The upgrade goes well, but the web server\'s address changes and customers cannot reach the site. Which box was missed?', 'The DNS record. It still points to the old address. An impact analysis should have listed it.']
    },
    {
      id: 'window', title: 'Know your point of no return',
      svg: (() => {
        const x = t => 60 + t * 1.55; // minutes after 10 PM
        let o = B(x(0), 96, x(360) - x(0), 44, '', 'tint', { r: 10 }) + T(x(112), 118, 'Approved maintenance window', { w: 700 });
        [['10 PM', 0], ['11', 60], ['12', 120], ['1 AM', 180], ['2 AM', 240], ['3', 300], ['4 AM', 360]].forEach(([t, m]) => { o += LN(x(m), 140, x(m), 150, { c: m === 240 ? 'bad' : 'ink2' }) + T(x(m), 164, t, { z: 14.5, c: m === 240 ? 'bad' : 'ink2', w: m === 240 ? 700 : 450 }); });
        [['Snapshot', 0, 30, 'good'], ['Change', 32, 118, 'line'], ['Test it', 120, 178, 'line']].forEach(([t, a, b, k]) => { o += B(x(a), 188, x(b) - x(a), 48, a ? t : '', k, { r: 10, z: 15.5 }); });
        o += T(x(15), 252, 'Snapshot', { z: 14.5, w: 650 });
        o += B(x(240), 188, x(330) - x(240), 48, 'Backout: 90 min', 'bad', { r: 10, z: 15, pad: 3 });
        o += LN(x(240), 44, x(240), 140, { c: 'bad', w: 3 }) + T(x(240), 14, 'Decide by 2 AM', { w: 750, c: 'bad', z: 17 }) + T(x(240), 34, 'still broken? start backing out', { z: 14.5, c: 'ink2' });
        return SVG(680, 266, 'A maintenance window from 10 PM to 4 AM. The snapshot, change, and test take until 1 AM. Backing out takes 90 minutes, so the decision must come by 2 AM.', o);
      })(),
      how: [
        'The long bar is the approved window. The system must be working again by 4 AM.',
        'Read the blocks left to right. The snapshot comes first, then the change, then testing.',
        'Undoing the change takes 90 minutes. Count back from 4 AM, leave a little slack, and you get the red line: if it is still broken at 2 AM, you stop fixing and start backing out.'
      ],
      check: ['At 2:45 AM the technician says, "Give me 20 more minutes, I almost have it." Why is that a problem?', 'Backing out takes 90 minutes. Waiting until 3:05 means the system would not be back until after 4:30, outside the approved window.']
    }
  ],
  videos: ['ZVpqdcbDC0Y', 'xTfMWuvoRCA'],
  watchFor: [
    'Who should be on a change control board besides IT staff',
    'What a sandbox or staging environment is for',
    'Why a restart might be needed even when the change looks small',
    'What to do when a legacy application cannot handle the change'
  ],
  activity: {
    title: 'Run a change from start to finish',
    intro: 'First put the steps in order. Then take the wheel on a night when the change goes wrong.',
    parts: [
      {
        kind: 'order', title: 'Put the change in order',
        intro: 'A clinic needs to upgrade the firmware on its main firewall. Move the steps into a safe order.',
        items: [
          ['Submit a change request with a named owner', 'It says what, why, and who is responsible.'],
          ['Do an impact analysis', 'The phone system and the VPN both run through this firewall.'],
          ['Test the firmware on a spare firewall', 'The results go in the request.'],
          ['Get approval from the change advisory board', 'They review the impact, the test results, and the backout plan.'],
          ['Tell stakeholders about the maintenance window', 'The clinic and the help desk know when to expect downtime.'],
          ['Save the current configuration and firmware', 'This is what makes backing out possible.'],
          ['Install the new firmware and restart', 'Inside the approved window.'],
          ['Verify the VPN, phones, and firewall rules', 'Check security settings as well as whether it is up.'],
          ['Update the documentation and close the ticket', 'The network diagram and version records now match reality.']
        ],
        why: 'Analysis and testing come before approval because the board needs that evidence to decide. The saved copy comes right before the change so it is current.'
      },
      {
        kind: 'story', title: 'Saturday night, 10 PM',
        intro: 'You own tonight\'s upgrade of an online store. The window closes at 4 AM, and undoing the change takes 90 minutes.',
        nodes: {
          start: {
            t: 'You are signed in and ready to begin. A teammate says, "Staging went great. Let\'s skip the snapshot and save half an hour."', q: 'What do you do?',
            opts: [
              { t: 'Take the snapshot first, as the plan says', say: 'The snapshot is your backout plan. Half an hour now is cheap insurance.', to: 'scope', good: true },
              { t: 'Skip it, since staging went well', say: 'Staging is never identical to the real system. Without a snapshot, there is no way back. Your manager notices the gap and makes you stop and take one.', to: 'scope' },
              { t: 'Copy only the store\'s web pages', say: 'That misses the database, the settings, and the operating system. You go back and take a full snapshot.', to: 'scope' }
            ]
          },
          scope: {
            t: 'The upgrade is running. While you wait, you notice an unrelated firewall rule that looks wrong. You could fix it in ten seconds.', q: 'What do you do?',
            opts: [
              { t: 'Write it down and file a separate change request', say: 'It is outside the approved scope. If something breaks tonight, you want only one possible cause.', to: 'broken', good: true },
              { t: 'Fix it now, since you are already in there', say: 'This is a restricted activity. Now two things have changed, and only one was reviewed.', to: 'broken' },
              { t: 'Ignore it completely', say: 'You stayed in scope, which is right, but a possible security hole should be reported.', to: 'broken' }
            ]
          },
          broken: {
            t: 'It is 1 AM. The store loads, but checkout fails with this message in the log.', ex: '00:58:41 checkout ERROR cannot connect to payment-gateway:443\n00:58:41 firewall BLOCK src=10.20.4.17 dst=203.0.113.40 dport=443 rule=default-deny\n00:58:42 checkout ERROR retry 3 of 3 failed', q: 'What does the log tell you?',
            opts: [
              { t: 'The upgraded server has a new address that no firewall rule allows', say: 'Right. The default-deny rule is blocking the new address. The impact analysis missed a dependency.', to: 'fix', good: true },
              { t: 'The payment company is down', say: 'The second line shows your own firewall blocking the connection, so the request never left the building.', to: 'fix' },
              { t: 'The checkout code has a bug', say: 'The code is trying to connect correctly. The firewall is what stops it.', to: 'fix' }
            ]
          },
          fix: {
            t: 'The firewall team is on call. They can add a rule tonight as an emergency change.', q: 'Which rule do you ask for?',
            opts: [
              { t: 'Allow 10.20.4.17 to reach 203.0.113.40 on port 443', say: 'One source, one destination, one port. That is all checkout needs.', to: 'late', good: true },
              { t: 'Allow 10.20.4.17 to reach anything on any port', say: 'That would work, and it would also give an attacker on that server an open road out. The firewall team refuses and narrows it.', to: 'late' },
              { t: 'Turn off the default-deny rule until Monday', say: 'That removes protection for every server. The firewall team refuses.', to: 'late' }
            ]
          },
          late: {
            t: 'The rule helps, but now checkout works only half the time. It is 2 AM. A developer says, "I need maybe an hour. Maybe two."', q: 'What do you do?',
            opts: [
              { t: 'Start the backout now', say: 'Undoing takes 90 minutes and the window closes at 4 AM. This is the last safe moment, and "maybe two" is not a plan.', to: 'after', good: true },
              { t: 'Give the developer until 3:30', say: 'At 3:30 it still fails, and backing out runs until 5 AM. The store opens late and you have to explain why.', to: 'after' },
              { t: 'Leave it. Half the orders are better than none', say: 'Customers get charged and see errors. Unreliable is not verified, so the change has failed.', to: 'after' }
            ]
          },
          after: {
            t: 'The old version is back, and every test order goes through. Everyone wants to go home.', q: 'What still has to happen?',
            opts: [
              { t: 'Record what happened, tell stakeholders, and keep the lessons for the next attempt', say: 'The failed change needs a record too: the missed dependency, the emergency rule, and the open question about checkout.', to: 'end', good: true },
              { t: 'Nothing. The system is the same as it was', say: 'It is not quite the same. The emergency firewall rule is still there, and nobody else knows.', to: 'end' },
              { t: 'Try the upgrade once more before sunrise', say: 'There is no time to test it or back out again. A second attempt needs a new, corrected request.', to: 'end' }
            ]
          },
          end: { t: '**The store is taking orders again.** Two weeks later the corrected change goes through in 50 minutes. The new request lists the firewall rule as a dependency, and the emergency rule has been cleaned up.' }
        }
      }
    ]
  },
  terms: [
    ['Change management', 'The process for making changes safely and knowing what changed.'],
    ['Change advisory board (CAB)', 'Technical and business people who approve, deny, or send back a proposed change.'],
    ['Impact analysis', 'A look at what a change could affect, how badly, and the risk of not doing it.'],
    ['Change owner', 'The one named person responsible for a change from request to closure.'],
    ['Stakeholder', 'Anyone the change affects, from users to managers to other IT teams.'],
    ['Backout plan', 'Written steps for returning to the last known good state if a change fails.'],
    ['Fail forward', 'Fixing a failed change by moving ahead, used when undoing it is impossible or riskier.'],
    ['Maintenance window', 'An agreed time when changes and downtime are allowed.'],
    ['Standard operating procedure (SOP)', 'Step-by-step instructions for a routine, pre-approved task.'],
    ['Dependency', 'Something a system relies on, or that relies on it, such as DNS or a database.'],
    ['Legacy application', 'Old software that may break when what is around it changes.'],
    ['Version control', 'A record of every revision of code or configuration, with who changed it and when.']
  ],
  quiz: [
    {
      q: 'After an approved patch, a web server fails to start. The administrator has no snapshot and spends nine hours rebuilding it. Which part of change management was missing?',
      a: ['Backout plan', 'Standard operating procedure', 'Stakeholder list', 'Maintenance window'],
      why: 'A backout plan would have included a snapshot and the steps to restore it. A maintenance window sets when the work happens, but it does not give you a way back.'
    },
    {
      q: 'A database has already been converted to a new format, and customers have placed 4,000 orders in it, when a problem appears. Rolling back would erase the orders. What should the team do?',
      a: ['Fail forward with a corrective change', 'Restore last night\'s backup right away', 'Cancel the change request', 'Wait for the next maintenance window'],
      why: 'Going back would do more harm than the problem itself, so the team fixes it by moving ahead. That is failing forward. Waiting leaves customers with a broken system.'
    },
    {
      q: 'What should a change advisory board see **before** it approves a change to a payroll system?',
      a: ['Impact analysis, test results, and a backout plan', 'Proof that the change is already working in production', 'The updated network diagram and a closed ticket', 'A list of employees who did not object'],
      why: 'The board decides with evidence about risk, testing, and recovery. Work in production, updated diagrams, and closed tickets all come after approval.'
    },
    {
      q: 'During an approved change to one server, a technician also updates the drivers on two nearby servers. One of them crashes. Which rule did the technician break?',
      a: ['Staying within the approved scope of the change', 'Using version control for the change', 'Failing forward when a change breaks something', 'Choosing a maintenance window that suits the users'],
      why: 'The approval covered one server. Work outside the scope is a restricted activity, because nobody analyzed or approved it.'
    },
    {
      q: 'A company installs a new inventory program. It opens on test machines but is blocked on every production laptop. What was most likely forgotten?',
      a: ['Adding the program to the application allow list', 'Restarting the domain controller after the update', 'Buying more storage for the new program\'s files', 'Rotating the encryption keys on every laptop'],
      why: 'Production laptops run only approved programs. The new one was never added to the allow list, which is a common side effect to check in advance.'
    },
    {
      q: 'A firewall started dropping traffic after an update last month, but nobody remembers which setting changed. Which practice would have answered the question in minutes?',
      a: ['Version control of the firewall configuration', 'A larger change advisory board that meets weekly', 'A longer maintenance window for each update', 'A second firewall that is ready to take over'],
      why: 'Version control stores each revision with who changed what and when, so you can compare the two versions and see the exact difference.'
    }
  ],
  exam: [
    {
      q: 'An organization moves its website to a new server. The site works, but email alerts from the website stop. The mail server accepts messages only from the old server\'s address. Which step failed?',
      a: ['Impact analysis, because a dependency was missed', 'Documentation, because the diagram was not updated', 'Approval, because the board did not meet', 'Backout planning, because no snapshot was taken'],
      why: 'The mail server depended on the old address. A good impact analysis lists dependencies before the change. The other steps may matter, but none of them would have revealed this link.'
    },
    {
      q: 'A critical flaw is being attacked right now, and the next CAB meeting is six days away. What should the security team do?',
      a: ['Use the emergency change process and review the change afterward', 'Wait six days, because every change needs a meeting first', 'Install the patch quietly and mention it if something breaks', 'Remove the CAB from the process'],
      why: 'Mature processes have a fast track for emergencies. The change is still approved by someone, recorded, and reviewed, only faster. Patching quietly leaves no record and no approval.'
    },
    {
      q: 'Help desk phones light up on Monday because staff did not know that a weekend change required everyone to sign in again. What was skipped?',
      a: ['Informing stakeholders', 'Testing in staging', 'Taking a snapshot', 'Assigning an owner'],
      why: 'The change worked as designed. The people it affected, including users and the help desk, were not told.'
    },
    {
      q: 'After a web server is patched and restarted, users can reach the site. What should the technician check before closing the ticket?',
      a: ['That security settings such as TLS and logging are still in place', 'That the change advisory board is still in session and available', 'That the snapshot has been emailed to everyone who uses the site', 'That a second patch is ready to install right after the first'],
      why: 'A restart can bring a service back with default settings. Verification covers security as well as uptime. Then the documentation gets updated and the ticket is closed.'
    },
    {
      q: 'A team resets printers several times a day. Each reset currently needs its own board approval. What would keep this safe and also remove the delay?',
      a: ['A standard operating procedure approved in advance', 'An emergency change for each reset', 'Letting any employee reset printers in any way', 'Moving all resets into the weekend window'],
      why: 'Routine, low-risk work can be pre-approved once as an SOP and then done the same way each time. Emergency changes are for urgent and unusual situations.'
    },
    {
      q: 'Match each situation to the part of change management it describes.',
      match: [['Sales, IT, and finance vote on a proposed upgrade', 'Change advisory board'], ['Sunday, 1 AM to 5 AM, downtime allowed', 'Maintenance window'], ['Restore snapshot 14, then restart the service', 'Backout plan'], ['Priya is responsible until the ticket is closed', 'Change owner']],
      extra: ['Standard operating procedure'],
      why: 'The board approves, the window sets the time, the backout plan is how to undo the change, and the owner is the one person accountable for it.'
    },
    {
      q: 'An incident responder follows a network diagram during an attack and disconnects the wrong switch. The diagram is 14 months old. Which practice would have prevented this?',
      a: ['Updating diagrams as part of closing each change', 'Holding longer meetings before approving each change', 'Requiring two backout plans for every network change', 'Restarting every switch at the start of each month'],
      why: 'Updating documentation is the last step of every change. Outdated diagrams mislead responders at the worst possible time.'
    },
    {
      q: 'An upgrade must be finished by 5 AM. Backing out takes two hours. It is 2:55 AM and the upgrade still fails its tests. What is the best action?',
      a: ['Begin backing out now', 'Keep troubleshooting until 4:30 AM', 'Leave the upgrade in place and close the ticket', 'Ask users to test it when they arrive'],
      why: 'Two hours before 5 AM is 3 AM, so this is the last safe moment to go back. Waiting any longer pushes recovery past the end of the window.'
    }
  ]
});
