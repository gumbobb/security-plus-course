lesson({
  id: '5.1',
  title: 'Governance, risk, and compliance artifacts',
  short: 'Governance',
  objective: 'Explain the importance of governance, risk, and compliance artifacts.',
  mins: 11,
  big: 'Security cannot live in one person\'s head. When the coworker who "just knows how we do it" leaves, the rules leave too. This stop is about the documents that keep the rules: what each one says, who must follow it, and who writes it.',
  goals: [
    'Tell a policy, a standard, a procedure, and a guideline apart',
    'Recognize the common security policies by name',
    'Explain how outside advice becomes a company rule',
    'Know which plan is used when something goes wrong'
  ],
  read: `
## What governance means

Governance is how leaders set the direction for security and check that people follow it. Leaders do not configure firewalls. They decide what matters, who is responsible, and how much risk is acceptable. Then somebody writes it down.

The exam calls these documents **artifacts**. It only means "things that governance produces."

## Four kinds of documents

[[fig:stack]]

: Policy | **What** must be true, and **why**. Broad, short, and approved by leadership. Mandatory.
: Standard | **How much** or **which one**. Specific requirements that can be measured. Mandatory.
: Procedure | **How** to do it, step by step. Mandatory for the people who do that task.
: Guideline | **Advice**. Useful, but optional.

:::tip Exam tip
Look for the clue in the sentence. "Must protect," with no numbers, is a **policy**. "At least 15 characters" is a **standard**. "Step 3: select Save" is a **procedure**. "Should consider" is a **guideline**.
:::

## Policies to recognize

: Information security policy | The main one. It states the goals, names who is responsible, and gives every other policy its authority.
: Acceptable use policy (AUP) | What people may and may not do with company devices, networks, and data. Everyone signs it.
: Bring your own device (BYOD) | Rules for personal phones and laptops that touch company data, including what happens when the person leaves.
: Access control policy | How access is requested, approved, reviewed, and removed.
: Incident response policy | Who is in charge during an incident, and who must be told.
: Data classification and retention | The labels, how to handle each one, and how long to keep the data.
: Data disposal policy | How data is destroyed, and what proof is needed.
: Clean desk policy | No papers, passwords, or unlocked screens left behind at an empty desk.
: Vulnerability disclosure policy | How outsiders can report a weakness safely.
: Privacy policy | How personal information is collected, used, shared, and deleted.

## Standards: where the numbers live

A policy says, "Protect accounts." A standard says exactly what that means, so that anyone can check it.

- **Baselines:** the minimum secure setup for each type of system.
- **Passwords:** minimum length, banned passwords, MFA, and lockout.
- **Encryption:** the algorithms, key lengths, and protocol versions that are allowed.
- **Physical security:** badges, visitors, cameras, and server rooms.
- **RFCs (requests for comments):** the public documents that define how internet protocols work. TLS 1.3, for example, is RFC 8446.

## Procedures: the exact steps

: Standard operating procedure (SOP) | The steps for a routine task, such as setting up a new employee. Every trained person gets the same safe result.
: Runbook | Technical steps for one system or one alert: "If the disk on db01 passes 90 percent, do this." Often automated.

## Guidelines: learn from others

Nobody has to invent security from nothing. Good advice is already published.

[[fig:outside]]

: Benchmark | A list of safe settings for one product, such as the CIS Benchmarks.
: Advisory | A warning about a current threat, with advice about what to do. Vendors and CISA publish them.
: Implementation guide | Instructions for installing something securely, such as the STIGs from the U.S. Department of Defense.
: Reference architecture | A proven design that you can copy, such as a cloud provider's plan for a secure first setup.

:::mix Easy to mix up
A benchmark is only advice while it sits on someone else's website. When your company writes, "All servers must meet this benchmark," it becomes part of your **standard**, and then it is mandatory.
:::

## Plans for a bad day

[[fig:plans]]

: Business continuity plan (BCP) | How the *work* goes on while things are broken: people, places, and paper forms.
: Disaster recovery plan (DRP) | How the *systems and data* come back: in which order, by whom, and how fast.

:::case The rule that nobody wrote
Imagine that an employee copies the customer list to a personal drive and takes it to a new job. The company's lawyer asks two questions. "Which rule did they break? Can you show that they knew it?" Without a written policy and a signature, both answers are weak. One page and one signature would have changed the whole case.
:::

:::why Why this matters
Written rules are fair, because everyone can read them. They can be enforced and audited, and they are still there after people leave. Without them, security depends on whoever happens to be working that day.
:::
`,
  figs: [
    {
      id: 'stack', title: 'One goal, four documents',
      cap: 'Each document answers a different question about the same laptop.',
      svg: (() => {
        const r = [
          ['Policy', 'what and why', '"Data on every company laptop must be protected."', 'Approved by leaders.\nChanges rarely.', 'line'],
          ['Standard', 'exactly what', '"Use full-disk encryption with AES-256."', 'Written by the security team.\nCan be measured.', 'line'],
          ['Procedure', 'how', '"1. Open Settings. 2. Turn on encryption. 3. Store the recovery key in the vault."', 'Written by the people who do it. Changes with the tools.', 'line'],
          ['Guideline', 'advice', '"Consider shutting down your laptop before you travel."', 'Optional.\nNobody has to follow it.', 'ghost']
        ];
        let o = '';
        r.forEach(([n, q, ex, who, tone], i) => {
          const y = 4 + i * 94;
          o += B(4, y, 138, 74, `${n}\n${q}`, tone, { z: 18 }) + B(156, y, 290, 74, '', 'card') + T(170, y + 37, ex, { a: 'start', z: 15.5, w: 550, width: 264, v: 'mid' }) + T(462, y + 37, who, { a: 'start', z: 15, c: 'ink2', width: 216, v: 'mid' });
          if (i < 2) o += A([[73, y + 76], [73, y + 93]], { c: 'ink', h: 9 });
        });
        return SVG(682, 364, 'A policy says that laptop data must be protected. A standard requires AES-256 encryption. A procedure lists the steps. A guideline gives optional advice.', o);
      })(),
      how: [
        'Read from top to bottom. Every box is about the same laptop, and each one is more detailed than the one above.',
        'The three solid boxes are mandatory. The dashed box is only advice.',
        'Look at the right side. Broad documents last for years. Detailed documents change whenever the tools change.'
      ],
      check: ['The company moves to a new brand of laptop, and the menus look different. Which document has to be rewritten?', 'Only the procedure. The policy (protect the data) and the standard (AES-256) are still correct. That is why they are kept apart.']
    },
    {
      id: 'outside', title: 'How outside advice becomes your rule',
      svg: (() => {
        const r = [['RFC', 'how a protocol works'], ['Benchmark', 'safe settings for a product'], ['Advisory', 'a warning about a threat'], ['Implementation guide', 'how to install it securely'], ['Reference architecture', 'a proven design to copy']];
        let o = '';
        r.forEach(([n, d], i) => { const y = 4 + i * 62; o += B(4, y, 236, 52, `${n}\n${d}`, 'card', { z: 16.5 }) + A([[242, y + 26], [272, y + 26], [272, 154], ...(i === 2 ? [[300, 154]] : [])], { c: 'ink', none: i !== 2 }); });
        o += B(302, 100, 160, 108, 'Your company decides\nWhat fits us?', 'tint', { z: 17 }) + A([[464, 154], [504, 154]], { c: 'ink' }) + B(506, 100, 172, 108, 'Your standard\nNow it is mandatory', 'line', { z: 18, s: 15.5 });
        return SVG(682, 308, 'RFCs, benchmarks, advisories, implementation guides, and reference architectures are outside advice. Your company decides what fits and turns it into a mandatory standard.', o);
      })(),
      how: [
        'On the left are five kinds of public documents, written by other people.',
        'In the middle, your company chooses what fits its systems and its risks.',
        'On the right, the chosen parts go into your own standard. From that moment, your staff must follow them.'
      ],
      check: ['An auditor asks why your servers do not follow a certain CIS Benchmark. When is "we chose not to" an acceptable answer?', 'When your own standard does not require it, and the decision was made on purpose and written down. If your standard does require it, the servers are out of compliance.']
    },
    {
      id: 'plans', title: 'One bad day, three plans',
      cap: 'The plans overlap. Each one answers a different question.',
      svg: (() => {
        const x = t => 20 + t * 80, tick = ['8 AM', '10 AM', 'Noon', '2 PM', '4 PM'];
        let o = B(4, 4, 674, 40, 'Ransomware locks the servers at 8:00', 'bad', { z: 16.5 });
        tick.forEach((t, i) => { o += LN(x(i * 2), 58, x(i * 2), 262, { c: 'rule', w: 2 }) + T(x(i * 2), 280, t, { a: i ? 'middle' : 'start', z: 15, c: 'ink2' }); });
        o += B(x(0), 66, 400, 54, 'Incident response\nHow do we stop the attack?', 'navy', { z: 16.5 }) + B(x(.5), 132, 600, 54, 'Business continuity\nHow do we keep working?', 'line', { z: 16.5 }) + B(x(2.5), 198, 440, 54, 'Disaster recovery\nHow do we get the systems back?', 'good', { z: 16.5 });
        return SVG(682, 296, 'Incident response starts at 8 AM, business continuity starts soon after and lasts all day, and disaster recovery starts when the attack is contained and ends when the systems are back.', o);
      })(),
      how: [
        'The red bar at the top is the start of the trouble.',
        '**Incident response** begins first: stop the attack and find out what happened.',
        '**Business continuity** begins soon after. Staff use paper forms and phones so that customers are still served.',
        '**Disaster recovery** starts when it is safe to rebuild. When it ends, business continuity can stop too.'
      ],
      check: ['The nurses switch to paper charts while the computers are down. Which plan are they following?', 'The business continuity plan. It keeps the work going. The disaster recovery plan is what the IT team is doing at the same moment.']
    }
  ],
  videos: ['5kY9kvzeWjA', 'jBvdRpXaomk', 'vJINnOZyQNg'],
  watchFor: [
    'What an information security policy covers',
    'Why every employee is asked to sign an acceptable use policy',
    'Examples of password, encryption, and physical security standards',
    'What happens during onboarding and offboarding'
  ],
  activity: {
    title: 'Sort out the paperwork',
    intro: 'A small company wrote down everything it knows about security. The ideas are good, but they are all mixed together.',
    parts: [
      {
        kind: 'sort', title: 'Which document is it?', n: 10,
        intro: 'Read each sentence and decide where it belongs.',
        ask: [{ label: 'It belongs in a', opts: ['Policy', 'Standard', 'Procedure', 'Guideline'] }],
        cards: [
          ['"All employees must protect customer information from people who should not see it."', 'Policy', 'Broad, mandatory, and with no technical detail.'],
          ['"The company will follow every privacy law in the countries where it does business."', 'Policy', 'It states what the leaders intend. Other documents explain how.'],
          ['"The chief information security officer is responsible for the security program and may shut down any system that puts the company at risk."', 'Policy', 'Giving someone responsibility and authority is a job for leadership.'],
          ['"Passwords must have at least 15 characters."', 'Standard', 'It is mandatory, and you can measure it.'],
          ['"Web servers must use TLS 1.2 or later."', 'Standard', 'A specific technical requirement that a scan can check.'],
          ['"Critical patches must be installed within 72 hours."', 'Standard', 'The number makes it measurable.'],
          ['"Full-disk encryption must use AES with a 256-bit key."', 'Standard', 'It names the algorithm and the key length.'],
          ['"1. Open the admin console. 2. Select New user. 3. Add the user to the group for the department."', 'Procedure', 'Numbered steps for one task.'],
          ['"If the disk on db01 passes 90 percent, run the cleanup script. Then check the log for errors."', 'Procedure', 'Technical steps for one alert. This kind is called a runbook.'],
          ['"Put the drive in the locked bin. Write the serial number in the log. Ask a coworker to sign."', 'Procedure', 'Exact actions in order.'],
          ['"When you create a passphrase, consider using four unrelated words."', 'Guideline', '"Consider" is advice. Nobody has to do it.'],
          ['"We recommend a privacy screen for people who work on trains and planes."', 'Guideline', '"We recommend" means that it is optional.'],
          ['"Teams are encouraged to discuss one security topic at each monthly meeting."', 'Guideline', '"Encouraged" is not "required."']
        ]
      },
      {
        kind: 'spot', title: 'Clean up this policy',
        intro: 'Someone wrote the new information security policy in a hurry. A policy should be broad, firm, and good for years. Select the lines that do not belong in it.',
        lines: [
          ['INFORMATION SECURITY POLICY'],
          ['1. Purpose: protect our customers, our staff, and our reputation.'],
          ['2. This policy applies to all employees, contractors, and vendors.'],
          ['3. Open Settings, select Update, click Check now, and restart the computer.', 'This is a **procedure**. The menus will change, and then the policy would be wrong.'],
          ['4. People receive only the access that they need for their work.'],
          ['5. Backups must use AES-256, run at 1:00 AM, and be kept for 35 days.', 'These numbers belong in a **standard**, which is easier to update.'],
          ['6. It would be nice if everyone locked their screens.', 'This is a **guideline** at best. A policy must say "must," or nobody can enforce it.'],
          ['7. Breaking this policy may lead to discipline, including loss of the job.'],
          ['8. The password for the backup server is Winter-Backup-26.', 'A **secret** in a document that the whole company reads. Change that password today.'],
          ['9. Owner: chief information security officer. Approved by the board. Next review in one year.']
        ],
        why: 'A good policy is short: purpose, scope, broad rules, consequences, an owner, and a review date. The details move to standards and procedures.'
      },
      {
        kind: 'match', title: 'Which policy covers it?', n: 7,
        pairs: [
          ['An employee installs a game on a work laptop', 'Acceptable use policy'],
          ['A salesperson wants company email on a personal phone', 'BYOD policy'],
          ['A password is on a sticky note at an empty desk', 'Clean desk policy'],
          ['A stranger writes to report a hole in your website', 'Vulnerability disclosure policy'],
          ['Nobody knows how long to keep old invoices', 'Data retention policy'],
          ['There are 200 old hard drives in a closet', 'Data disposal policy'],
          ['Someone asks who must approve access to payroll', 'Access control policy'],
          ['A customer asks what you do with their home address', 'Privacy policy']
        ]
      }
    ]
  },
  terms: [
    ['Governance', 'How leaders direct security and check that people follow the rules.'],
    ['Policy', 'A broad, mandatory statement of what must be true and why.'],
    ['Standard', 'Specific, mandatory requirements that can be measured.'],
    ['Procedure', 'Step-by-step instructions for one task.'],
    ['Guideline', 'Advice that is helpful but optional.'],
    ['AUP', 'Acceptable use policy: what people may and may not do with company systems.'],
    ['SOP', 'Standard operating procedure: the steps for a routine task.'],
    ['Runbook', 'Technical steps for one system or one alert, often automated.'],
    ['RFC', 'Request for comments: a public document that defines an internet protocol.'],
    ['Reference architecture', 'A proven design that you can copy.'],
    ['BCP', 'Business continuity plan: how the work goes on during a disruption.'],
    ['DRP', 'Disaster recovery plan: how systems and data are restored.']
  ],
  quiz: [
    {
      q: 'Which sentence belongs in a **policy**?',
      a: ['All customer data must be protected from unauthorized access.', 'Every customer database must use AES-256 encryption at rest.', 'Open the console, choose the database, and select Encrypt.', 'Consider encrypting files before you email them.'],
      why: 'A policy is broad and mandatory. The sentence about AES-256 is a standard, the steps in the console are a procedure, and "consider" marks a guideline.'
    },
    {
      q: 'A document says, "Passwords must have at least 15 characters, and remote access requires MFA." What kind of document is it?',
      a: ['A standard', 'A guideline', 'A procedure', 'A reference architecture'],
      why: 'The requirements are mandatory and measurable. There are no steps, so it is not a procedure.'
    },
    {
      q: 'New employees sign a document that explains what they may and may not do with company computers. What is it?',
      a: ['An acceptable use policy', 'A disaster recovery plan', 'A runbook', 'A vulnerability disclosure policy'],
      why: 'The AUP sets the limits for users, and the signature shows that they knew the rules.'
    },
    {
      q: 'At 3 AM, an alert says that a database disk is almost full. Which document gives the technician the exact steps?',
      a: ['A runbook', 'The information security policy', 'A benchmark', 'The acceptable use policy'],
      why: 'A runbook lists the technical steps for one system or one alert.'
    },
    {
      q: 'A flood closes the office. Which plan tells the staff how to keep serving customers from another place?',
      a: ['The business continuity plan', 'The disaster recovery plan', 'The data disposal policy', 'The change management procedure'],
      why: 'Business continuity keeps the work going. Disaster recovery brings back the systems and data.'
    },
    {
      q: 'When do the settings in a CIS Benchmark become mandatory for your staff?',
      a: ['When your company adopts them in its own standard', 'On the day the benchmark is published', 'When a vendor recommends them', 'Never, because a benchmark is only a guideline'],
      why: 'Outside advice is optional until your organization writes it into its own rules.'
    }
  ],
  exam: [
    {
      q: 'An audit finds that each administrator removes former employees in a different way, and some accounts stay active. What should the company create **first**?',
      a: ['A standard operating procedure for offboarding', 'A guideline with suggestions for managers', 'A reference architecture for the network', 'A new acceptable use policy'],
      why: 'The same task needs the same steps every time. That is what an SOP is for.'
    },
    {
      q: 'A security researcher finds a flaw in a company\'s website and cannot find out how to report it. Which document is missing?',
      a: ['A vulnerability disclosure policy', 'A clean desk policy', 'A business continuity plan', 'A data retention policy'],
      why: 'It tells outsiders where to report a flaw, what is allowed, and what response to expect.'
    },
    {
      q: 'Which document defines how a protocol such as TLS 1.3 works?',
      a: ['An RFC', 'A STIG', 'An SOP', 'An AUP'],
      why: 'RFCs define internet protocols. A STIG is a guide for configuring a product securely.'
    },
    {
      q: 'Match each document with an example.',
      match: [['Policy', '"We protect the data of our customers."'], ['Standard', '"Use TLS 1.2 or later."'], ['Procedure', '"Step 2: select Disable account."'], ['Guideline', '"Consider a privacy screen."']],
      extra: ['"We promise 99.9 percent uptime."'],
      why: 'What and why, exactly what, how, and advice. A promise about uptime belongs in a service-level agreement.'
    }
  ]
});
