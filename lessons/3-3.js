lesson({
  id: '3.3',
  title: 'Protecting data',
  short: 'Protecting data',
  objective: 'Compare and contrast concepts and strategies to protect data.',
  mins: 16,
  big: 'Data is what attackers are usually after. To protect it, you need five answers: what do we have, how sensitive is it, where is it, who is responsible for it, and which protection fits?',
  goals: [
    'Name the three states of data and protect each one',
    'Use classification labels to decide how data is handled',
    'Choose between encryption, hashing, masking, tokenization, and the rest',
    'Tell the owner, custodian, steward, controller, and processor apart'
  ],
  read: `
## What you have

**Structured data** sits in rows and columns, like a database of orders. It is easy to search and protect field by field. **Unstructured data** is everything else: email, documents, photos, video, chat. Most of an organization's data is unstructured, and it is the hardest to find and control.

## Three states of data

[[fig:states]]

:::tip Exam tip
Look for the state in the scenario. "Stolen laptop" or "lost backup" is **at rest**, so think full-disk encryption. "Someone on the café Wi-Fi" is **in transit**, so think TLS or VPN. "In memory" is **in use**, so think secure enclave.
:::

## Classification: how much harm would exposure do?

A **classification** label tells everyone how carefully to handle something. Companies pick their own names. These are typical.

| Business labels | US government labels |
|---|---|
| **Restricted:** severe harm if exposed | **Top secret:** exceptionally grave damage |
| **Confidential:** internal only, real harm | **Secret:** serious damage |
| **Sensitive:** personal, health, or financial data | **Confidential:** damage |
| **Critical:** the business cannot run without it | **Unclassified:** not classified, may still be controlled |
| **Public:** approved for anyone | |

"Critical" is the odd one out. It is about **availability**, and the others are about secrecy.

## Ways to protect data

The same credit card number can be protected in very different ways.

[[fig:methods]]

: Encryption | Scrambled, and the right key brings it back. The default for data at rest and in transit.
: Hashing | A one-way fingerprint. Nothing brings it back. Used for passwords and integrity checks.
: Masking | Hides part of a value on the screen. The real value still exists underneath.
: Tokenization | Replaces the value with a meaningless stand-in called a **token**. The real value stays in one guarded vault.
: Data transpose | Shuffles or rearranges values, so the table looks real but no row describes a real person. Good for test data.
: Deidentification | Removes what points to a person. **Anonymization** is permanent. **Pseudonymization** swaps names for codes, and a separate key can link them back.
: Filtering | Checks content on its way out and blocks it. A data loss prevention (DLP) tool that stops an email with card numbers is filtering.
: Obfuscation | Makes code or data hard to understand without changing what it does.

[[fig:token]]

:::mix Easy to mix up
**Tokenization** has no math to break. A stolen token is worthless without the vault. **Encryption** can be undone by anyone who gets the key. **Masking** only changes what is *shown*.
:::

## Who is responsible

[[fig:roles]]

: Data owner | A senior leader who answers for the data. Decides the label, who may see it, and how long to keep it. **It is usually not IT.**
: Data custodian | Usually IT. Carries out the owner's decisions: permissions, encryption, backups.
: Data steward | Looks after quality: correct labels, clear definitions, proper use.
: Data operator | Handles the data every day by following procedures.
: Data controller | A privacy-law term. The organization that decides **why and how** personal data is used. It carries the main legal responsibility.
: Processor and subprocessor | A processor handles data for the controller. A subprocessor is hired by the processor.

## Handling data day to day

- **Endpoints:** laptops, phones, and USB drives are where data walks out the door. Encrypt them and limit what they store.
- **Marking and labeling:** visible labels for people, and hidden ones that tools can read.
- **Geofencing:** rules based on location, such as blocking sign-ins from other countries.
- **Location and placement:** *location* is where data physically sits, which decides whose laws apply. *Placement* is choosing that place on purpose.

## From creation to disposal

[[fig:cycle]]

Keeping data longer than you need it only adds risk. It can still be stolen, leaked, or demanded by a court.

## Data that comes with rules

| Kind of data | Main US rules |
|---|---|
| Payment cards | PCI DSS, an industry standard |
| Health | HIPAA |
| Personally identifiable information (PII) | State privacy laws, and GDPR for people in the EU |
| Banking and investments | GLBA for banks, SOX for public company reports |
| Children under 13, online | COPPA |
| Student records | FERPA |
| Inventions, designs, source code | Contracts (NDAs), patents, trade secret law |
| Legal records | Must be kept unchanged during a legal hold |

:::why Why this matters
You cannot protect data that you have not found and labeled. Labels decide the controls, roles decide who answers for it, and the life cycle makes sure that old data is destroyed instead of being forgotten on an old server.
:::
`,
  figs: [
    {
      id: 'states', title: 'Three states of data',
      cap: 'The same file passes through all three states in a normal day.',
      svg: (() => {
        const s = [['db', 'At rest', 'saved on a disk, in a database, or in a backup', 'Full-disk, database, and file encryption', 'tint'], ['mail', 'In transit', 'moving across a network', 'TLS, VPN, SSH', 'tint'], ['gear', 'In use', 'open in memory while someone works on it', 'Secure enclave, least privilege', 'bad']];
        let o = '';
        s.forEach(([p, t, d, k, tone], i) => { const x = 4 + i * 230; o += B(x, 4, 212, 164, '', tone) + PIC(p, x + 106, 40, tone === 'bad' ? 'bad' : 'line', 1.2) + T(x + 106, 82, t, { w: 750, z: 19 }) + T(x + 106, 108, d, { z: 15, c: 'ink2', width: 186 }) + A([[x + 106, 170], [x + 106, 192]], { c: 'ink', h: 10 }) + B(x, 196, 212, 70, 'Protect with\n' + k, 'card', { s: 15 }); if (i < 2) o += A([[x + 213, 86], [x + 229, 86]], { c: 'ink', h: 10 }); });
        return SVG(680, 272, 'Data at rest is saved, data in transit is moving, and data in use is open in memory. Each has its own protections.', o);
      })(),
      how: [
        'A report saved on your laptop is **at rest**.',
        'Email it, and it is **in transit**.',
        'Your coworker opens it, and it is **in use**.',
        'The last box is red because it is the hardest to protect. Data normally has to be decrypted before a program can work with it.'
      ],
      check: ['A laptop with full-disk encryption is stolen while it is turned on and unlocked. Does the encryption help?', 'Not much. The disk is unlocked, so the thief can read files as you would. Disk encryption protects data at rest, when the device is off or locked.']
    },
    {
      id: 'methods', title: 'One card number, five protections',
      cap: 'Ask two questions about each: can it be turned back, and what would a thief get?',
      svg: (() => {
        const r = [['Encryption', '9fK2+xQ7mB0vL1sT', 'Yes, with the key'], ['Hashing', 'b41e77c09a52d8f3...', 'No'], ['Masking', '**** **** **** 7899', 'It is only hidden'], ['Tokenization', '8310 5527 0946 7899', 'Only by the vault'], ['Deidentification', 'Visa, Ohio, age 30 to 39', 'No, if done fully']];
        let o = B(180, 4, 320, 48, '4000 0012 3456 7899', 'navy', { m: true, z: 18 }) + T(90, 28, 'The real number', { w: 750, z: 16, v: 'mid' }) + T(588, 28, 'Can it be undone?', { w: 750, z: 16, v: 'mid' });
        r.forEach(([n, v, u], i) => { const y = 70 + i * 54; o += B(4, y, 164, 46, n, 'line', { z: 16 }) + B(180, y, 320, 46, v, 'card', { m: i < 4, z: 16, w: 550 }) + T(588, y + 23, u, { z: 15, v: 'mid' }); });
        return SVG(680, 342, 'One card number shown as encrypted, hashed, masked, tokenized, and deidentified values, with whether each can be undone.', o);
      })(),
      how: [
        'The dark box at the top is the real number. Each row shows what is left after one method.',
        'Encryption and hashing both look like nonsense. The difference is on the right: only encryption can be undone.',
        'Masking and tokenization look alike because both can show the last four digits. A masked number still exists in the system. A tokenized one does not.',
        'Deidentification drops the number and keeps only general facts for research.'
      ],
      check: ['A support screen shows **** 7899. Which method is that, and is the full number gone?', 'Masking. The full number still exists in the database. The screen just does not show it.']
    },
    {
      id: 'token', title: 'Tokenization keeps the real number in one place',
      svg: (() => {
        let o = B(4, 60, 134, 84, 'Shopper\npays with a card', 'card') + A([[140, 102], [186, 102]], { c: 'ink' }) + B(190, 52, 168, 100, 'Payment company\nswaps the number for a token', 'line') + A([[360, 82], [422, 58]], { c: 'ink' }) + A([[360, 126], [422, 154]], { c: 'ink' });
        o += B(426, 18, 306, 72, 'Guarded vault\nreal number and its token', 'good') + B(426, 118, 306, 78, 'Store database\ntoken only: 8310 5527 0946 7899', 'card');
        o += NUM(18, 60, 1) + NUM(204, 52, 2) + NUM(440, 18, 3) + NUM(440, 118, 4);
        o += PIC('attacker', 486, 244, 'bad', 1.1) + A([[486, 222], [486, 202]], { c: 'bad' }) + T(516, 244, 'steals tokens that buy nothing', { a: 'start', z: 15, w: 650, c: 'bad', v: 'mid' });
        return SVG(740, 272, 'A shopper pays. The payment company keeps the real number in a vault and gives the store a token. A thief who breaks into the store gets only tokens.', o);
      })(),
      how: [
        'The shopper enters a card number.',
        'The payment company creates a random stand-in called a token.',
        'The real number goes into one heavily guarded vault.',
        'The store keeps the token. It can ask for another charge or a refund, and never touches the real number.'
      ],
      check: ['Why do stores like this so much?', 'Less to steal, and fewer of their systems have to meet the strict payment card rules (PCI DSS).']
    },
    {
      id: 'roles', title: 'Data roles',
      svg: (() => {
        let o = T(4, 16, 'Inside the organization', { a: 'start', w: 750, z: 17 });
        [['Owner', 'a leader who decides', 'line'], ['Steward', 'keeps it accurate and labeled', 'tint'], ['Custodian', 'IT: secures and backs it up', 'tint'], ['Operator', 'uses it every day', 'tint']].forEach(([t, d, k], i) => { o += B(4 + i * 170, 36, 162, 92, `${t}\n${d}`, k, { z: 17, s: 15 }); });
        o += T(4, 170, 'Between organizations, under privacy law', { a: 'start', w: 750, z: 17 });
        [['Controller', 'decides why and how: a clinic', 'line'], ['Processor', 'works for the clinic: a billing app', 'tint'], ['Subprocessor', 'works for the app: a cloud host', 'tint']].forEach(([t, d, k], i) => { const x = 4 + i * 238; o += B(x, 190, 196, 92, `${t}\n${d}`, k, { z: 17, s: 15 }); if (i < 2) o += A([[x + 198, 236], [x + 234, 236]], { c: 'ink' }); });
        return SVG(680, 288, 'Inside an organization: owner, steward, custodian, and operator. Between organizations: a controller hires a processor, which hires a subprocessor.', o);
      })(),
      how: [
        'The top row works inside one organization. The dark box decides, and the others carry it out.',
        'The bottom row is a chain of companies. Each arrow is a contract that hands over personal data.',
        'The controller stays responsible to the people whose data it is, all the way down the chain.'
      ],
      check: ['In a school, who is the **owner** of student records: the registrar\'s office, the IT director, or a teacher?', 'The registrar\'s office or the principal. IT is the custodian that protects the system, and teachers are operators who use the records.']
    },
    {
      id: 'cycle', title: 'The data life cycle',
      svg: (() => {
        let o = PATH('M60 60 H 624', { s: 'line', w: 12 });
        [['Create', 'classify and label at the start'], ['Manage', 'store it and control access'], ['Share', 'send only what is needed, encrypted'], ['Keep', 'as long as law and policy say'], ['Destroy', 'sanitize, and record that you did']].forEach(([t, d], i) => { const x = 68 + i * 136; o += C(x, 60, 26, i === 4 ? 'bad' : 'line', i + 1, { z: 20, stroke: 'var(--soft)', sw: 5 }) + T(x, 110, t, { w: 750, z: 17 }) + T(x, 134, d, { z: 15, c: 'ink2', width: 124 }); });
        return SVG(684, 196, 'Five stages: create, manage, share, keep, and destroy.', o);
      })(),
      how: [
        'Label data at step 1. It is far harder to go back and label it later.',
        'Steps 2 and 3 are where access control and encryption do their work.',
        'Step 4 has an end date, called the retention period.',
        'Step 5 is a security control too. Data that no longer exists cannot be stolen.'
      ],
      check: ['A company finds customer files from 1998 that no law requires it to keep. What is the best choice?', 'Destroy them properly and keep a record of it. They bring risk and no benefit.']
    }
  ],
  videos: ['R0W0_gZCVzk', '71RQaYQ4QSw', 'leX_Qa7wqB4', 'gxNi-04yP8Q'],
  watchFor: [
    'Which kinds of data have laws attached to them',
    'Why data in use is the hardest state to protect',
    'How a token differs from an encrypted number',
    'Which role decides and which role carries it out'
  ],
  activity: {
    title: 'Data protection lab',
    intro: 'Six people need the same data for different reasons. Try each protection, look at what comes out, and choose the one that does the job.',
    parts: [
      {
        kind: 'custom', title: 'Choose the right disguise',
        intro: 'Select a method to see what it does to the data. When the result fits the need, use it.',
        render(done) {
          const key = 'demo-key';
          const enc = v => { let s = '', k = sha256(key + v.length); [...v].forEach((c, i) => { s += ((c.charCodeAt(0) & 255) ^ parseInt(k.slice((i * 2) % 62, (i * 2) % 62 + 2), 16)).toString(16).padStart(2, '0'); }); return s.length > 64 ? s.slice(0, 64) + '...' : s; };
          const card = '4000 0012 3456 7899';
          const jobs = [
            { need: 'A help desk worker must confirm the **last four digits** of a caller\'s card, and see nothing more.', v: card, ok: 'Masking', out: { Masking: '**** **** **** 7899', Tokenization: '8310 5527 0946 7899', Transpose: '9987 6543 2100 0004', Deidentification: 'Visa' }, why: 'Masking shows just enough. The full number stays in the system for the people who truly need it.', no: { Tokenization: 'A token can also show the last four, but the help desk does not need a stand-in number. It only needs to hide digits on a screen.' } },
            { need: 'A gym charges the same card **every month**, and must **never store** the real number.', v: card, ok: 'Tokenization', out: { Masking: '**** **** **** 7899', Tokenization: '8310 5527 0946 7899', Transpose: '9987 6543 2100 0004', Deidentification: 'Visa' }, why: 'The gym keeps the token and asks the payment company to charge it. The real number stays in the vault.', no: { Encryption: 'Encryption means the gym still stores the real number, along with a key that could be stolen.', Hashing: 'A hash cannot be turned back, so nobody could charge the card.', Masking: 'You cannot charge a card with stars in it.' } },
            { need: 'A website must check a **password** at sign-in, without keeping the password itself.', v: 'BlueTruck!Lunch42', ok: 'Hashing', out: { Masking: '*************h42', Tokenization: 'tkn_71c0ae', Transpose: '24hcnuL!kcurTeulB', Deidentification: '(removed)' }, why: 'The site saves the hash, then hashes what you type and compares. Real systems add a salt and use a slow hash, as in stop 1.3.', no: { Encryption: 'An encrypted password can be decrypted by anyone who gets the key.' } },
            { need: 'A backup of medical notes goes to a storage company. It must be **useless to a thief** and **fully readable** after a disaster.', v: 'Pt. J.R., asthma, inhaler refill, follow-up in May', ok: 'Encryption', out: { Masking: 'Pt. J.R., ******, ******* refill, follow-up in ***', Tokenization: 'tkn_note_55812', Transpose: 'May in up-follow, refill inhaler, asthma, J.R. Pt.', Deidentification: 'Adult, asthma, follow-up' }, why: 'Only encryption is unreadable without the key and perfect with it.', no: { Hashing: 'It is unreadable, but forever. After a disaster you would have no notes.', Deidentification: 'Safe to share, but the details are gone and cannot be restored.' } },
            { need: 'Software testers need a customer table that **looks real**, in which **no row describes a real person**.', v: 'Ana Ruiz | Ohio | 1988-04-02\nBen Cole | Utah | 1971-11-19\nCy Park  | Iowa | 2001-07-30', ok: 'Transpose', out: { Masking: 'A** R*** | Ohio | ****-**-**\nB** C*** | Utah | ****-**-**\nC* P***  | Iowa | ****-**-**', Tokenization: 'tkn_01 | Ohio | tkn_88\ntkn_02 | Utah | tkn_13\ntkn_03 | Iowa | tkn_57', Transpose: 'Ana Ruiz | Iowa | 1971-11-19\nBen Cole | Ohio | 2001-07-30\nCy Park  | Utah | 1988-04-02', Deidentification: 'Adult | Ohio\nAdult | Utah\nAdult | Iowa' }, why: 'Shuffling each column keeps every value realistic, so the software can be tested properly, but the rows no longer match anyone.', no: { Masking: 'The testers would be testing with stars. The software may treat those very differently from real dates.' } },
            { need: 'A university studies asthma by age and region. **Nobody** may ever be able to tell who the patients are.', v: 'Ana Ruiz, born 1988-04-02, ZIP 43004, asthma', ok: 'Deidentification', out: { Masking: 'A** R***, born 1988-**-**, ZIP 43***, asthma', Tokenization: 'tkn_8841, tkn_1902, ZIP 43004, asthma', Transpose: 'Ana Ruiz, born 1971-11-19, ZIP 84020, asthma', Deidentification: 'Age 30 to 39, Midwest, asthma' }, why: 'Names are gone and details are grouped, so the study still works and nobody can be traced.', no: { Tokenization: 'Whoever holds the vault could link a token back to a patient.', Encryption: 'Researchers would need the key to use it, and then they would see everything.' } }
          ];
          const methods = ['Encryption', 'Hashing', 'Masking', 'Tokenization', 'Transpose', 'Deidentification'];
          let at = 0, first = 0; const root = h('div', { class: 'panel' });
          function show(focus) {
            const j = jobs[at]; let pickd = null, tries = 0;
            const out = m => m === 'Encryption' ? enc(j.v) : m === 'Hashing' ? sha256(j.v) : j.out[m];
            const pre = h('pre', { class: 'log' }, j.v), use = h('button', { class: 'btn', type: 'button', disabled: true }, 'Use this method'), res = h('div', { class: 'res' }, use), lab = h('p', { style: 'font-weight:650;margin-top:18px' }, 'The original data');
            const cardEl = h('div', { class: 'bigcard', tabindex: '-1', html: inline(j.need) });
            use.addEventListener('click', () => {
              tries++; const ok = pickd === j.ok;
              if (ok) {
                if (tries === 1) first++;
                fill(res, verdict(true, h('p', {}, j.why)), h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < jobs.length ? show(true) : end(); } }, at + 1 < jobs.length ? 'Next request' : 'See results'));
              } else fill(res, h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, `${pickd} does not fit this need`), h('p', {}, (j.no || {})[pickd] || { Encryption: 'Encrypted data can be turned back into the original by anyone with the key.', Hashing: 'A hash cannot be turned back into anything useful.', Masking: 'Masking only hides part of what is shown.', Tokenization: 'A token stands in for a value and can be linked back through the vault.', Transpose: 'Shuffled data is wrong on purpose.', Deidentification: 'This removes the details that the job needs.' }[pickd])), use);
            });
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Request ${at + 1} of ${jobs.length}`), h('span', {}, `${first} right on the first try`)), cardEl,
              chipRow('Method', methods, m => { pickd = m; lab.textContent = `After ${m.toLowerCase()}`; pre.textContent = out(m); use.disabled = false; if (!res.contains(use)) return; fill(res, use); }), lab, pre, res);
            if (focus) cardEl.focus({ preventScroll: true });
          }
          function end() {
            fill(root, h('h4', { class: 'endh' }, `${first} of ${jobs.length} right on the first try`), h('p', {}, 'Encryption for things you need back, hashing for things you only compare, masking for screens, tokens for payments, shuffling for tests, and deidentification for research.'),
              h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { at = 0; first = 0; show(true); } }, 'Start again'));
            done(`Handled ${jobs.length} requests, ${first} on the first try.`);
          }
          show();
          return root;
        }
      },
      {
        kind: 'sort', title: 'Who does this job?', n: 8,
        ask: [{ label: 'Role', opts: ['Owner', 'Custodian', 'Steward', 'Operator', 'Controller', 'Processor'] }],
        cards: [
          ['The vice president of HR decides that salary files are "Confidential" and may be seen by six people.', 'Owner', 'Owners decide labels and access, and they answer for the data.'],
          ['An IT administrator sets the folder permissions that HR asked for and checks the nightly backup.', 'Custodian', 'Custodians carry out the owner\'s decisions.'],
          ['An analyst fixes duplicate customer records and makes sure every field is labeled the same way.', 'Steward', 'Stewards look after quality and correct use.'],
          ['A clinic decides to collect patient phone numbers so that it can send reminders.', 'Controller', 'The controller decides why and how personal data is used.'],
          ['A text message company sends the clinic\'s reminders, using a list the clinic provides.', 'Processor', 'It handles the data only on the clinic\'s instructions.'],
          ['A call center agent looks up and updates customer addresses all day by following a script.', 'Operator', 'Operators handle the data in daily work.'],
          ['An engineer turns on database encryption and rotates the keys.', 'Custodian', 'This is technical protection carried out for the owner.'],
          ['A principal decides how long the school will keep attendance records.', 'Owner', 'Retention is the owner\'s decision, within the law.'],
          ['A payroll company calculates pay for 40 other businesses.', 'Processor', 'The businesses are the controllers. The payroll company works for them.']
        ]
      },
      {
        kind: 'match', title: 'Match the data to its rule',
        pairs: [
          ['Card numbers taken at a coffee shop', 'PCI DSS'],
          ['X-rays at a hospital', 'HIPAA'],
          ['Report cards at a high school', 'FERPA'],
          ['A game app that asks 9-year-olds for their names', 'COPPA'],
          ['A shop in Paris that keeps customer addresses', 'GDPR'],
          ['Loan applications at a bank', 'GLBA'],
          ['The yearly financial report of a public company', 'SOX']
        ]
      }
    ]
  },
  terms: [
    ['Structured data', 'Data in a set format, such as rows and columns.'],
    ['Unstructured data', 'Data with no set format, such as email, documents, and photos.'],
    ['Data at rest', 'Data saved on a disk, in a database, or in a backup.'],
    ['Data in transit', 'Data moving across a network.'],
    ['Data in use', 'Data open in memory while a program works on it.'],
    ['Classification', 'A label for how sensitive data is, which decides how to handle it.'],
    ['Masking', 'Hiding part of a value on screen, such as **** 7899.'],
    ['Tokenization', 'Replacing a value with a meaningless stand-in while a vault keeps the real one.'],
    ['Data transpose', 'Shuffling values so rows look real but describe nobody.'],
    ['Anonymization', 'Removing identity for good.'],
    ['Pseudonymization', 'Replacing names with codes that a separate key can link back.'],
    ['Data owner', 'The leader who answers for data and decides its label and access.'],
    ['Data custodian', 'Usually IT. Carries out the owner\'s decisions.'],
    ['Data controller', 'The organization that decides why and how personal data is used.'],
    ['Data processor', 'An organization that handles personal data for a controller.'],
    ['Geofencing', 'Rules that depend on where a device or person is.']
  ],
  quiz: [
    {
      q: 'A delivery driver\'s company laptop is stolen from a van. It was turned off. Which control protects the customer list on it?',
      a: ['Full-disk encryption', 'TLS', 'A VPN', 'Data masking on the website'],
      why: 'The data was at rest. Full-disk encryption makes the drive unreadable without the key. TLS and VPN protect data in transit.'
    },
    {
      q: 'Who decides how a set of data is classified and who may see it?',
      a: ['The data owner', 'The data custodian', 'The network administrator', 'The help desk'],
      why: 'The owner is a business leader who answers for the data. The custodian, usually IT, puts those decisions into place.'
    },
    {
      q: 'Which method lets a store refund a card later **without** keeping the card number anywhere in its own systems?',
      a: ['Tokenization', 'Hashing', 'Masking', 'Steganography'],
      why: 'The store keeps a token, and the payment company\'s vault holds the real number. A hash could never be used for a refund.'
    },
    {
      q: 'Which state of data is the hardest to protect, and why?',
      a: ['In use, because it normally has to be decrypted to work on it', 'At rest, because there is no way to encrypt a whole disk', 'In transit, because TLS no longer protects web traffic', 'At rest, because backup copies are always stored in public'],
      why: 'Programs need readable data in memory. Secure enclaves and least privilege help lower that risk.'
    },
    {
      q: 'A hospital hires a billing company. The billing company stores its files with a cloud host. Under privacy law, what is the cloud host?',
      a: ['A subprocessor', 'The controller', 'The data owner', 'A data steward'],
      why: 'The hospital is the controller, the billing company is its processor, and the host works for the processor, which makes it a subprocessor.'
    },
    {
      q: 'Seven years after a project ended, a company still holds thousands of old job applications that no law requires it to keep. What is the **best** action?',
      a: ['Destroy them securely and document it', 'Move them to a public folder', 'Keep them in case they are useful', 'Remove the labels'],
      why: 'Old data brings risk without benefit. Secure disposal is the last step of the data life cycle.'
    }
  ],
  exam: [
    {
      q: 'A company must let analysts connect records from the same patient over time, but the analysts must not know who the patients are. A separate team keeps the link. Which technique fits?',
      a: ['Pseudonymization', 'Anonymization', 'Masking', 'Full-disk encryption'],
      why: 'Codes replace the names, and a separate key can link them back. Anonymization would remove that link forever.'
    },
    {
      q: 'An outgoing email with 200 Social Security numbers is stopped automatically at the mail gateway. Which method did this?',
      a: ['Filtering', 'Tokenization', 'Transposing', 'Hashing'],
      why: 'A data loss prevention filter inspected the content and blocked it before it could leave.'
    },
    {
      q: 'Which **two** are examples of unstructured data?', n: 2,
      a: ['A folder of scanned contracts', 'Recorded customer calls', 'A table of order numbers and prices', 'A database of employee ID numbers'],
      why: 'Scans and recordings have no fixed fields. Tables and databases are structured, so they are easier to search and protect.'
    },
    {
      q: 'A company wants its sales app to work only while employees are inside the United States. Which control is this?',
      a: ['Geofencing', 'Data transpose', 'Obfuscation', 'Data retention'],
      why: 'Geofencing applies rules based on location.'
    },
    {
      q: 'Developers copy the real customer database into a test system with weak security. What should have been done?',
      a: ['Shuffled or masked the data before copying it', 'Hashed the whole database into a single value', 'Moved the test system to the internet', 'Classified the copy as public'],
      why: 'Test systems should never hold real personal data. Transposed or masked data keeps the format that testers need.'
    },
    {
      q: 'Match each stage of the data life cycle with its key security step.',
      match: [['Creation', 'Classify and label'], ['Distribution', 'Encrypt in transit'], ['Retention', 'Keep only as long as required'], ['Disposal', 'Sanitize and document']],
      extra: ['Add more administrators'],
      why: 'Label it at the start, protect it while it moves, keep it no longer than needed, and prove that it was destroyed.'
    }
  ]
});
