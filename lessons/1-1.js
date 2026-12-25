lesson({
  id: '1.1',
  title: 'Security concepts and controls',
  short: 'Concepts and controls',
  objective: 'Explain security concepts and controls.',
  mins: 14,
  big: 'Security has three goals: keep information secret, keep it correct, and keep it available. Everything else on this exam either serves one of those goals, proves who did what, or makes sure one failure does not expose everything.',
  goals: [
    'Say which goal an attack breaks and which goal a control protects',
    'Tell authentication, authorization, and accounting apart',
    'Sort any control by its category and its type',
    'Explain how Zero Trust decides each request'
  ],
  read: `
## The three goals: the CIA triad

**CIA** stands for confidentiality, integrity, and availability. It has nothing to do with the spy agency. It is the checklist behind every security decision.

| Goal | What it means | What protects it |
|---|---|---|
| Confidentiality | Only authorized people can read the data | Encryption, access control, MFA, data classification |
| Integrity | The data is accurate and nobody changed it without permission | Hashing, digital signatures, change control, audit logs |
| Availability | Systems and data are there when people need them | Redundancy, backups, patching, DDoS protection, battery power (UPS) |

Each goal has an opposite, known together as **DAD**: disclosure, alteration, and denial. When you read about an attack, ask which one happened. A leaked customer list is disclosure. A changed grade is alteration. A flooded website that will not load is denial.

The goals pull against each other. If you lock a hospital record behind five logins, it is very private and also hard to reach in an emergency. Good security balances the three according to what the data is worth and who needs it.

## Layers: defense in depth

**Defense in depth** means using several independent layers, so an attacker who gets past one still faces the next. A stolen password should still run into MFA. Malware that slips past the email filter should still meet protection on the laptop. A thief who walks out with that laptop should still face an encrypted disk.

[[fig:layers]]

Each layer buys time and adds another chance to notice the attack. The layers only help if they are **independent**. Two doors that open with the same stolen key are really one door.

## Who are you, and what may you do? AAA

Three questions come up every time someone uses a system, and they always come in this order.

: Authentication | **Prove who you are.** A password, a code from your phone, a fingerprint. Computers authenticate too, usually with a certificate. A laptop can present its certificate to join the network through 802.1X.
: Authorization | **Here is what you may do.** Permissions, roles, and policies. It always comes after authentication, because you cannot grant rights to someone you have not identified.
: Accounting | **Here is what you did.** A record of logins, files opened, commands run, and data moved. It supports investigations, billing, and audits.

:::mix Easy to mix up
Authentication is showing your ID at the hotel desk. Authorization is the key card that opens your room but not the one next door. Accounting is the log that shows which card opened which door, and when.
:::

## No take-backs: non-repudiation

**Non-repudiation** means having proof strong enough that a person cannot credibly deny what they did. For messages and code, **digital signatures** provide it (you will meet them in 1.3). For actions on a system, unique accounts plus audit logs provide it.

Shared accounts destroy it. If four people all sign in as ~admin~, the log can only say that *someone* using admin deleted the file.

## Least privilege

**Least privilege** means giving each person, program, and device the minimum access it needs, for the minimum time. A help desk technician who resets passwords does not need control of every server. If that technician's account is stolen, the damage stays small.

## Zero Trust: never trust, always verify

Older networks worked like a castle. Getting across the moat was hard, but once inside you were trusted. That fails badly when an attacker steals one password and walks in the front gate.

**Zero Trust** drops the idea that anything is safe because of where it is. Every request is checked as if it came from an open coffee shop network. The decision looks at who is asking, the health of their device, and the situation, and it applies to one resource for one session.

[[fig:zerotrust]]

There are two planes to remember. The **control plane** makes the decision. The **data plane** carries the traffic.

: Policy Engine | Decides yes or no.
: Policy Administrator | Carries out that decision by setting up or tearing down the session.
: Policy Enforcement Point (PEP) | The gatekeeper in the traffic path. It asks for a decision and then allows or blocks.
: Adaptive identity | Checks get stronger when something looks odd, such as a new country or an unknown device.
: Threat scope reduction | Limits what any one identity can reach, so one stolen account does less harm.
: Policy-driven access control | Access follows central policy, not which network you plugged in to.
: Implicit trust zone | The small area behind the PEP where the resource lives. Zero Trust keeps it as small as possible.

## Controls: how it is done, and what it does

A **control** is anything that reduces risk. CompTIA sorts every control two ways, and the exam expects you to do both quickly.

**Category** is how the control is carried out.

: Technical | Hardware or software enforces it: firewalls, encryption, MFA, antivirus.
: Managerial | Leadership plans and decides: risk assessments, security policies, vendor reviews.
: Operational | People do it day to day: guards, awareness training, patching steps, incident handling.
: Physical | You can touch it: fences, bollards, locks, badge readers, cameras, lighting, fire suppression.

**Type** is what the control does.

| Type | What it does | Examples |
|---|---|---|
| Preventive | Stops the incident before it happens | Firewall rule, door lock, MFA, account lockout |
| Deterrent (also written "deterring") | Makes an attacker think twice | Warning banner, visible cameras, bright lights |
| Detective | Notices and records it | Intrusion detection, log review, motion sensor |
| Corrective | Limits damage and gets you back to normal | Restoring a backup, quarantining malware, re-imaging a PC |
| Compensating | Stands in when the ideal control is not possible | Isolating an old machine that cannot be patched |
| Directive | Tells people what they must or must not do | Policies, acceptable use rules, "authorized personnel only" signs |

:::tip Exam tip
One control has one category but can have more than one type. A guard at the front desk is **operational**. The guard is also **preventive** (stops walk-ins) and **deterrent** (the visible presence). When a question asks for the *best* type, match the reason it gives for having the control.
:::

:::why Why this matters
These words are how security people talk to each other and to managers. When an auditor says "you have no detective control for administrator accounts," you need to turn that into real tools: log review, alerts, session recording. Every later stop uses this vocabulary.
:::
`,
  figs: [
    {
      id: 'layers', title: 'Defense in depth: five chances to stop one attack',
      cap: 'Every numbered edge is a separate chance to stop or notice the attack.',
      svg: (() => {
        const rings = ['Policies, procedures, and training', 'Physical: fences, locks, badges, guards', 'Network: firewalls, segmentation, intrusion prevention', 'Endpoint: hardening, EDR, patching', 'Application: input checks, access control'];
        let out = '';
        rings.forEach((r, i) => { const x = 60 + i * 27, y = 8 + i * 40; out += B(x, y, 612 - i * 54, 386 - i * 54, '', i % 2 ? 'card' : 'tint', { r: 22 }) + T(x + (612 - i * 54) / 2, y + 21, r, { w: 650, z: 15.5 }); });
        out += B(208, 214, 316, 100, 'Your data\nencryption, DLP, backups', 'line', { r: 16, z: 19 });
        out += A([[6, 264], [204, 264]], { c: 'bad', w: 5 });
        rings.forEach((r, i) => { out += C(60 + i * 27, 264, 12, 'navy', i + 1, { z: 14, stroke: '#fff' }); });
        out += T(4, 236, 'Attack', { a: 'start', w: 700, c: 'bad', z: 15.5 });
        return SVG(680, 402, 'Five nested layers around the data. An attack from the left must cross all five edges: policies, physical, network, endpoint, and application.', out);
      })(),
      how: [
        'Start at the left with the red arrow. That is one attack on its way to your data.',
        'Each numbered edge is a layer it has to cross. Any of them can stop it, slow it, or set off an alert.',
        'Notice that the data has its own protection in the middle. If all five layers fail, encryption still keeps a stolen file unreadable.'
      ],
      check: ['A company uses the same admin password for its firewall, its servers, and its backup system. How many layers does it really have?', 'Close to one. Layers only count when they are independent. One stolen password opens all three.']
    },
    {
      id: 'triad', title: 'The CIA triad and its opposites',
      svg: (() => {
        const cols = [['lock', 'Confidentiality', 'Only the right people can read it', 'Disclosure', 'A laptop with patient files is stolen', 'Encryption, access control, MFA'],
          ['doc', 'Integrity', 'It is accurate and unchanged', 'Alteration', 'A student edits their own grade', 'Hashing, signatures, change control'],
          ['server', 'Availability', 'It is there when you need it', 'Denial', 'A flood of traffic takes the site down', 'Redundancy, backups, spare power']];
        let out = T(8, 74, 'Goal', { a: 'start', w: 700, z: 15 }) + T(8, 204, 'Attack', { a: 'start', w: 700, z: 15 }) + T(8, 318, 'Defense', { a: 'start', w: 700, z: 15 });
        cols.forEach((c, i) => {
          const x = 82 + i * 202, w = 190;
          out += B(x, 8, w, 124, '', 'line') + PIC(c[0], x + w / 2, 36, 'white', .95) + T(x + w / 2, 70, c[1], { w: 750, z: 18, c: 'white' }) + T(x + w / 2, 94, c[2], { z: 14.5, c: 'white', width: w - 24 });
          out += A([[x + w / 2, 134], [x + w / 2, 156]], { c: 'bad' }) + B(x, 158, w, 92, c[3] + '\n' + c[4], 'bad');
          out += A([[x + w / 2, 252], [x + w / 2, 274]], { c: 'good' }) + B(x, 276, w, 82, '\n' + c[5], 'good', { s: 15.5 });
        });
        return SVG(690, 366, 'Three columns. Confidentiality is broken by disclosure, integrity by alteration, and availability by denial. Each has its own defenses.', out);
      })(),
      how: [
        'Read down one column at a time. The top box is the goal.',
        'The red box is what an attack on that goal looks like. The three words together spell DAD: disclosure, alteration, denial.',
        'The green box lists the usual defenses. Notice that a defense for one goal may do nothing for another. A backup does not keep a secret.'
      ],
      check: ['Ransomware encrypts a school\'s files, and the gang also publishes some of them. Which goals did it break?', 'Availability, because staff cannot open the files, and confidentiality, because the files were published.']
    },
    {
      id: 'zerotrust', title: 'How Zero Trust decides one request',
      cap: 'The control plane decides. The data plane carries the traffic.',
      svg: SVG(680, 372, 'A user and device send a request to the policy enforcement point. It asks the policy engine and policy administrator for a decision, then opens a session to one resource.',
        B(4, 6, 672, 142, '', 'tint', { r: 20 }), T(24, 30, 'Control plane: makes the decision', { a: 'start', w: 700, c: 'line' }),
        B(150, 52, 176, 78, 'Policy Engine\ndecides yes or no', 'line'), B(404, 52, 196, 78, 'Policy Administrator\nsets up or ends the session', 'line'),
        A([[328, 91], [402, 91]], { c: 'ink' }), NUM(365, 74, 3),
        B(4, 212, 672, 154, '', 'card', { r: 20 }), T(24, 346, 'Data plane: carries the traffic', { a: 'start', w: 700, c: 'line' }),
        B(22, 236, 168, 86, 'User and device\nwho, what, and where', 'tint'), B(262, 236, 178, 86, 'Enforcement point\nthe PEP, a gatekeeper', 'navy'), B(520, 236, 140, 86, 'One resource\nan app or file', 'tint'),
        A([[192, 279], [260, 279]], { c: 'ink' }), NUM(226, 258, 1),
        A([[300, 234], [246, 132]], { c: 'ink' }), NUM(256, 186, 2),
        A([[470, 132], [400, 234]], { c: 'ink' }), NUM(452, 186, 4),
        A([[442, 279], [518, 279]], { c: 'good', w: 5 }), NUM(480, 256, 5)),
      how: [
        'A user on a device asks for something. The request lands on the enforcement point, not on the resource.',
        'The enforcement point asks the control plane, "Should I allow this?"',
        'The Policy Engine weighs identity, device health, and context, then tells the Policy Administrator its answer.',
        'The Policy Administrator tells the enforcement point to open or refuse the session.',
        'If the answer is yes, traffic flows to that one resource for that one session. The next request starts over at step 1.'
      ],
      check: ['An employee is already signed in from the office. Does Zero Trust skip the check when they open the payroll app?', 'No. Being inside the office network earns nothing. The payroll app is a new resource, so it gets a new decision.']
    }
  ],
  videos: ['dtxmcv1lBKk', 'wBTMyD_lp_A', 'MwEY32PWy0c', 'CYaG_clGRgU', 'JQo9OBdKJsw', 'yrE0fEEChu4'],
  watchFor: [
    'An example for each letter of the CIA triad that is different from the ones you just read',
    'What a device uses to authenticate when it cannot type a password',
    'Which Zero Trust part decides, and which part enforces',
    'One control that fits more than one type'
  ],
  activity: {
    title: 'Sort the controls',
    intro: 'The exam loves to describe a control and ask what kind it is. Practice until it feels automatic.',
    parts: [
      {
        kind: 'sort', title: 'Category and type', n: 10,
        intro: 'For each card, choose how the control is carried out and what it does in this situation.',
        ask: [{ label: 'Category: how is it carried out?', opts: ['Technical', 'Managerial', 'Operational', 'Physical'] },
          { label: 'Type: what does it do here?', opts: ['Preventive', 'Deterrent', 'Detective', 'Corrective', 'Compensating', 'Directive'] }],
        cards: [
          ['A firewall rule blocks all inbound traffic except port 443.', ['Technical', 'Preventive'], 'Software or hardware enforces it, and it stops traffic before it gets in.'],
          ['A tall fence with bright lights is put up mainly so trespassers give up on the idea.', ['Physical', 'Deterrent'], 'You can touch it, and the stated reason is to discourage people from trying.'],
          ['The security team reviews login logs every morning for odd activity.', ['Operational', 'Detective'], 'People carry out the review day to day, and it finds problems after they happen.'],
          ['An intrusion detection system sends an alert when it sees known attack traffic.', ['Technical', 'Detective'], 'It is a tool, and it only notices and reports. It does not block.'],
          ['A new policy says employees may not install their own software.', ['Managerial', 'Directive'], 'Leadership wrote it, and it tells people what they must not do.'],
          ['After malware is found, the endpoint tool quarantines the file.', ['Technical', 'Corrective'], 'It limits the damage after the incident has started.'],
          ['A hospital scanner runs an old system that cannot be patched, so the network team puts it on its own isolated VLAN.', ['Technical', 'Compensating'], 'The ideal control, patching, is not possible. Isolation stands in for it.'],
          ['A badge reader keeps the server room door locked.', ['Physical', 'Preventive'], 'It controls a physical door and stops people from getting in.'],
          ['A guard at the entrance turns away visitors who have no appointment.', ['Operational', 'Preventive'], 'A guard is a person doing a job, so the category is operational. Turning people away is prevention.'],
          ['A sign on the door reads "Authorized personnel only."', ['Physical', 'Directive'], 'The sign is a physical object, and it tells people what they may not do.'],
          ['The IT team restores a deleted file share from last night\'s backup.', ['Technical', 'Corrective'], 'It brings things back to normal after something went wrong.'],
          ['Before signing in, users see a banner warning that activity is monitored and misuse will be prosecuted.', ['Technical', 'Deterrent'], 'The system displays it, and its job is to make someone think twice.'],
          ['Once a year, leadership ranks the company\'s biggest risks and decides which to fix first.', ['Managerial', 'Preventive'], 'A risk assessment is oversight and planning. It leads to fixes before incidents happen.'],
          ['A motion sensor in the warehouse sets off an alarm at night.', ['Physical', 'Detective'], 'It is a physical device, and it notices someone who is already inside.'],
          ['A two-person business cannot split up money duties, so the owner checks every payment by hand each week.', ['Operational', 'Compensating'], 'Separation of duties is the ideal control. The weekly review stands in for it.'],
          ['Accounts lock for 15 minutes after five wrong passwords.', ['Technical', 'Preventive'], 'The system enforces it, and it stops password guessing.'],
          ['Every new employee must attend training on the acceptable use policy.', ['Operational', 'Directive'], 'People deliver the training, and it tells staff how they must behave.'],
          ['Concrete posts keep cars from driving into the lobby.', ['Physical', 'Preventive'], 'Those posts are called bollards. They physically stop the vehicle.']
        ]
      },
      {
        kind: 'sort', title: 'Which goal was broken?', n: 8,
        ask: [{ label: 'Which part of the CIA triad was hit hardest?', opts: ['Confidentiality', 'Integrity', 'Availability'] }],
        cards: [
          ['A payroll file is emailed to the whole company by mistake.', 'Confidentiality', 'People who should not read it now can. That is disclosure.'],
          ['An attacker changes the bank account number on an invoice.', 'Integrity', 'The data was altered without permission.'],
          ['A power cut takes down the only server that runs the front desk.', 'Availability', 'Nobody stole or changed anything. The system is simply not there.'],
          ['Someone copies a database of passwords and posts it online.', 'Confidentiality', 'The information was disclosed.'],
          ['Thousands of hacked cameras flood a store\'s website until it stops loading.', 'Availability', 'This is a distributed denial of service attack.'],
          ['Malware quietly rounds down every lab result by 5 percent.', 'Integrity', 'The numbers are there and still private, but they are wrong.'],
          ['A technician deletes the wrong folder and there is no backup.', 'Availability', 'Accidents count too. The data is gone when people need it.'],
          ['A visitor photographs a whiteboard covered in network diagrams.', 'Confidentiality', 'Nothing was changed or taken away, but the information got out.'],
          ['A downloaded installer does not match the hash the maker published.', 'Integrity', 'A mismatch means the file is not the one the maker released.'],
          ['An employee looks up a neighbor\'s medical record out of curiosity.', 'Confidentiality', 'Having a login does not make it authorized. The record was read by someone with no need to see it.']
        ]
      }
    ]
  },
  terms: [
    ['CIA triad', 'Confidentiality, integrity, and availability: the three goals of security.'],
    ['Defense in depth', 'Several independent layers of protection, so one failure does not expose everything.'],
    ['Authentication', 'Proving that you are who you claim to be.'],
    ['Authorization', 'Deciding what an authenticated identity is allowed to do.'],
    ['Accounting', 'Recording what an identity did.'],
    ['Non-repudiation', 'Proof strong enough that someone cannot credibly deny an action.'],
    ['Least privilege', 'The minimum access needed, for the minimum time.'],
    ['Zero Trust', 'No request is trusted because of where it comes from. Each one is checked.'],
    ['Policy Engine', 'The Zero Trust part that decides whether to grant access.'],
    ['Policy Administrator', 'The Zero Trust part that sets up or tears down the session after the decision.'],
    ['Policy Enforcement Point', 'The Zero Trust gatekeeper in the traffic path that allows or blocks each request.'],
    ['Technical control', 'A safeguard enforced by hardware or software.'],
    ['Managerial control', 'A safeguard made of oversight and decisions, such as a risk assessment or policy.'],
    ['Operational control', 'A safeguard that people carry out day to day, such as guards or training.'],
    ['Compensating control', 'A substitute used when the ideal control is not possible.'],
    ['Directive control', 'A rule or sign that tells people what they must or must not do.']
  ],
  quiz: [
    {
      q: 'A small clinic runs an X-ray machine whose operating system can no longer be patched. The IT manager moves it to an isolated network segment and blocks its internet access. What type of control is this?',
      a: ['Compensating', 'Corrective', 'Deterrent', 'Directive'],
      why: 'Patching is the ideal control, but it is not possible here, so isolation stands in for it. That is compensating. Corrective would fix damage after an incident, and nothing has happened yet.'
    },
    {
      q: 'In a Zero Trust design, which component sits in the traffic path and allows or blocks each request?',
      a: ['Policy Enforcement Point', 'Policy Engine', 'Policy Administrator', 'Implicit trust zone'],
      why: 'The Policy Enforcement Point is the gatekeeper in the data plane. The Policy Engine makes the decision and the Policy Administrator carries it out, but both sit in the control plane, away from the traffic.'
    },
    {
      q: 'An audit log shows that the account "svc-admin" deleted a customer database. Five administrators know that account\'s password. Which security property has been lost?',
      a: ['Non-repudiation', 'Availability', 'Authorization', 'Confidentiality'],
      why: 'With a shared account, nobody can prove which person did it, and each of the five can deny it. The missing database is also an availability problem, but the detail about five people sharing one account points to non-repudiation.'
    },
    {
      q: 'Which pairing of control and description is correct?',
      a: ['Security awareness training: operational', 'Risk assessment: technical', 'Badge reader on a door: managerial', 'Firewall: physical'],
      why: 'People deliver awareness training day to day, so it is operational. A risk assessment is managerial, a badge reader is physical, and a firewall is technical.'
    },
    {
      q: 'A user signs in with a password and a fingerprint. The system then checks that the user belongs to the Finance group before it opens a report. What is the second check called?',
      a: ['Authorization', 'Authentication', 'Accounting', 'Attestation'],
      why: 'The password and fingerprint prove identity, which is authentication. Checking the group to decide what the user may open is authorization. Accounting would be the record that the report was opened.'
    },
    {
      q: 'Which **two** controls mainly protect integrity?', n: 2,
      a: ['Hashing files and comparing the results', 'Requiring approval before a record is changed', 'Adding a second power supply', 'Encrypting laptop disks'],
      why: 'Hashing reveals changes, and change approval prevents unauthorized ones. A second power supply protects availability, and disk encryption protects confidentiality.'
    }
  ],
  exam: [
    {
      q: 'A company posts large signs that say "Area under video surveillance" at every entrance. The cameras behind the signs have been broken for a month. Which control type are the signs still providing?',
      a: ['Deterrent', 'Detective', 'Corrective', 'Preventive'],
      why: 'The signs can still discourage someone from trying. Without working cameras, nothing is being recorded, so there is no detective control, and a sign cannot physically stop anyone.'
    },
    {
      q: 'An employee\'s account signs in from its usual laptop each day with a password. Today the same account appears from another country on an unknown device, and the system demands a hardware key and limits what the session can open. Which Zero Trust concept is this?',
      a: ['Adaptive identity', 'Implicit trust zone', 'Threat scope expansion', 'Policy administration'],
      why: 'Adaptive identity changes how strict the check is based on context such as location and device. An implicit trust zone is the area behind the enforcement point where the resource lives.'
    },
    {
      q: 'After an audit, a bank is told it "lacks a detective control for administrator activity." Which action best answers the finding?',
      a: ['Record administrator sessions and review alerts on unusual commands', 'Require administrators to use longer passwords', 'Write a policy that forbids administrators from misusing access', 'Take away administrator rights from half of the team'],
      why: 'Detective controls notice and record. Recording and reviewing sessions does that. Longer passwords and fewer administrators are preventive, and a policy is directive.'
    },
    {
      q: 'Which design choice best shows defense in depth for a file server that holds contracts?',
      a: ['Segmenting the network, requiring MFA, encrypting the files, and logging access', 'Buying two identical firewalls from one vendor and placing them side by side', 'Using a 30-character password for the one shared administrator account', 'Moving the server to a locked room with no other changes'],
      why: 'Defense in depth stacks different, independent layers, so one failure does not open the door. Two identical firewalls side by side share the same weaknesses, and one strong control is still a single layer.'
    },
    {
      q: 'A help desk technician needs to reset passwords for one office. Which approach follows least privilege?',
      a: ['Delegate password reset rights for that office only', 'Add the technician to the domain administrators group', 'Give the technician a manager\'s login for busy days', 'Allow every employee to reset any password'],
      why: 'The technician gets exactly the right needed, for exactly the group needed. Domain administrator is far more access than the job requires, and sharing a login also breaks non-repudiation.'
    },
    {
      q: 'Match each control to its category.',
      match: [['Annual vendor risk review', 'Managerial'], ['Full-disk encryption', 'Technical'], ['Fire suppression system', 'Physical'], ['Guard patrol at night', 'Operational']],
      why: 'Reviews and planning are managerial, software and hardware enforcement is technical, things that protect the space are physical, and work that people do each day is operational.'
    },
    {
      q: 'Attackers get into a hospital network and slightly change drug dosage values in a database. No data is stolen and every system stays online. Which goal was violated?',
      a: ['Integrity', 'Confidentiality', 'Availability', 'Non-repudiation'],
      why: 'The data was altered without permission. Nothing was disclosed or taken offline. This is why integrity can be the most dangerous of the three in health care.'
    },
    {
      q: 'Which statement describes Zero Trust correctly?',
      a: ['Access is granted per request, based on identity, device, and context', 'Devices on the company network are trusted after the first sign-in', 'It replaces the need for logging because every user is verified', 'It means buying a single product that sits at the network edge'],
      why: 'Zero Trust gives no credit for network location and evaluates each request. It relies heavily on logging, and it is a design approach, not one product.'
    }
  ]
});
