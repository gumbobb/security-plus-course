lesson({
  id: '4.5',
  title: 'Identity and access management',
  short: 'Identity and access',
  objective: 'Given a scenario, apply concepts related to identity and access management.',
  mins: 20,
  big: 'With cloud apps and remote work, the thing standing between an attacker and your data is often one sign-in. Identity and access management makes sure that the right people get in, reach only what they need, and lose that access the day they should.',
  goals: [
    'Follow an account from the first day to the last',
    'Tell real MFA from two of the same thing',
    'Explain single sign-on and the difference between SAML, OAuth, and LDAP',
    'Write a password policy that matches current guidance'
  ],
  read: `
## The life of an account

[[fig:life]]

: Identity proofing | Checking that someone is who they say they are **before** creating the account.
: Provisioning | Creating accounts and giving the starting access, ideally straight from HR records.
: Deprovisioning | Removing access when someone leaves, right away and everywhere, cloud apps included.
: Access review | Managers regularly confirm who still needs what. This removes privilege creep.

Give access through **roles**, not person by person, and always with **least privilege**. Even "read only" on a folder of salaries is a serious permission.

## Kinds of accounts

| Account | Protect it by |
|---|---|
| **User** | No admin rights |
| **Privileged, global** (domain or cloud admin) | Very few, always MFA, only for admin work |
| **Privileged, local** (admin on one computer) | A different password on every machine, changed automatically |
| **Service** (used by software) | No human sign-in, few rights, managed password |
| **Third-party** (vendors) | An end date, narrow access, and monitoring |
| **Emergency access** ("break glass") | Locked away, and every use sets off an alert |

**Privileged access management (PAM)** tools keep admin passwords in a vault, lend them out when needed, and record what was done. On Windows, **LAPS** gives every computer its own local administrator password and changes it regularly.

## Multifactor authentication (MFA)

MFA needs two or more **different kinds** of proof.

[[fig:factors]]

: Hard token | A physical device, such as a key fob that shows codes or a **FIDO2 security key**. A security key checks the real website first, so it resists phishing.
: Soft token | An authenticator app on a phone.
: One-time password (OTP) | A code that works once. **TOTP** codes change with time, about every 30 seconds. **HOTP** codes change with each use. Codes by **SMS** are the weakest, because phone numbers can be hijacked.
: Biometrics | Fingerprint, face, iris, or voice.
: Backup codes | Single-use codes for when you lose your phone. Protect them like passwords.

[[fig:bio]]

:::mix Easy to mix up
A password **plus** a PIN is not MFA. Both are something you know. A fingerprint plus a face scan is not MFA either. Both are something you are. A bank card plus a PIN **is** MFA.
:::

## One sign-in for many apps

**Single sign-on (SSO)** means signing in once and reaching many applications. **Federation** stretches that trust between organizations. In both, an **identity provider (IdP)** checks who you are, and the apps believe it.

[[fig:sso]]

| Standard | What it is for | Think |
|---|---|---|
| **SAML** | Proves to a business web app that you signed in | "Yes, this is Ana." |
| **OAuth** | Lets one app use something in another, without your password | "This app may read my calendar." |
| **OpenID Connect** | Adds sign-in on top of OAuth | "Sign in with Google" |
| **LDAP** | Looks up people and groups in a directory | A phone book. Use **LDAPS** to encrypt it |

:::tip Exam tip
OAuth is about **authorization**, which is permission. SAML and OpenID Connect are about **authentication**, which is identity. If an app asks to "access your photos," that is OAuth.
:::

## Who decides? Access control models

: Discretionary (DAC) | The **owner** decides. You share your own document.
: Mandatory (MAC) | The **system** decides by labels, and users cannot change them. Used for classified files.
: Role-based (RBAC) | Your **job** decides. All nurses can open charts.
: Rule-based | One **rule** for everybody. "No sign-ins from outside the country."
: Attribute-based (ABAC) | Many **details** together: role, device, place, time.
: Time-based | Works only at certain hours.
: Just-in-time (JIT) | Extra rights only when requested, for a short time, then removed.

## Passwords and what comes next

Advice about passwords has changed. The current US guidance (NIST SP 800-63B, revision 4) says:

- **Length matters most.** At least 15 characters when a password is the only protection.
- **Do not force symbols and capitals.** People answer with "Password1!"
- **Do not force regular changes.** Change a password when there is evidence that it leaked.
- **Block known bad passwords**, such as common ones and ones from past breaches.
- **Allow password managers** and pasting.

Exam questions may still use older words: **complexity**, **expiration** (how long before a change), **history** (no reusing old ones), and **minimum age** (how long you must wait before you change again).

: Password manager | Creates and stores a long, different password for every site.
: Passkey | A key pair. The private half stays on your device and opens with your face, finger, or PIN.
: Passwordless | Signing in without any password, by using passkeys, security keys, or certificates.

[[fig:passkey]]

:::why Why this matters
Stolen passwords are behind a large share of breaches. Quick removal of old accounts, MFA everywhere, least privilege, and regular reviews stop more attacks for the money than almost anything else.
:::
`,
  figs: [
    {
      id: 'life', title: 'Joiner, mover, leaver',
      cap: 'The two dangerous moments are changing jobs and leaving.',
      svg: (() => {
        const s = [['Joins', 'Provisioning', 'Prove identity, then give the access this job needs', 'good'], ['Changes jobs', 'Access review', 'Add the new access AND remove the old', 'tint'], ['Leaves', 'Deprovisioning', 'Disable everything, everywhere, the same day', 'bad']];
        let o = '';
        s.forEach(([t, n, d, k], i) => { const x = 4 + i * 230; o += B(x, 4, 212, 188, '', k) + PIC('person', x + 106, 38, k === 'tint' ? 'line' : k, 1.2) + T(x + 106, 82, t, { w: 780, z: 19 }) + T(x + 106, 108, n, { w: 650, z: 16, c: 'line' }) + T(x + 106, 134, d, { z: 15, c: 'ink2', width: 186 }); if (i < 2) o += A([[x + 213, 98], [x + 229, 98]], { c: 'ink', h: 10 }); });
        o += B(234, 212, 212, 58, 'Skip the removal and you get privilege creep', 'card', { z: 15, w: 600 }) + A([[340, 194], [340, 208]], { c: 'ink2', h: 9 }) + B(464, 212, 212, 58, 'Skip it and a stranger may use the old login', 'card', { z: 15, w: 600 }) + A([[570, 194], [570, 208]], { c: 'ink2', h: 9 });
        return SVG(680, 276, 'When someone joins, prove identity and provision access. When they change jobs, review access and remove the old. When they leave, deprovision everything the same day.', o);
      })(),
      how: [
        '**Joins:** check who the person is, then create the account with only the access the job needs.',
        '**Changes jobs:** new access is always added, because the person asks for it. Old access stays, because nobody asks to lose it.',
        '**Leaves:** every account has to go, including cloud apps that IT may not manage.'
      ],
      check: ['Which stage would a yearly access review help the most?', 'The middle one. It finds leftover permissions from earlier jobs. For people who leave, a yearly review is far too slow.']
    },
    {
      id: 'factors', title: 'Four kinds of proof',
      cap: 'Choose from two different boxes to get MFA.',
      svg: (() => {
        const f = [['key', 'Something you know', 'password, PIN, security question', 'tint', 'line'], ['phone', 'Something you have', 'phone app, security key, smart card', 'tint', 'line'], ['person', 'Something you are', 'fingerprint, face, iris, voice', 'tint', 'line'], ['building', 'Somewhere you are', 'a place or network, as extra evidence', 'card', 'ink2']];
        let o = '';
        f.forEach(([p, t, d, k, c], i) => { const x = 4 + i * 170; o += B(x, 4, 162, 176, '', k) + PIC(p, x + 81, 42, c, 1.3) + T(x + 81, 88, t, { w: 750, z: 16, width: 130 }) + T(x + 81, 134, d, { z: 15, c: 'ink2', width: 140 }); });
        o += B(4, 200, 332, 58, 'Password + phone app\nMFA: two different kinds', 'good', { z: 16.5, s: 15 }) + B(344, 200, 332, 58, 'Password + PIN\nnot MFA: both are things you know', 'bad', { z: 16.5, s: 15 });
        return SVG(680, 264, 'Four factors: something you know, have, are, and somewhere you are. Password plus phone app is MFA. Password plus PIN is not.', o);
      })(),
      how: [
        'Each box is one **kind** of proof.',
        'Two items from the same box do not count as MFA. A thief who tricks you out of one can trick you out of the other.',
        'Location usually supports another factor. It is rarely enough alone.'
      ],
      check: ['An app asks for a password and then your mother\'s maiden name. Is it MFA?', 'No. Both are something you know, and the second one may be on social media.']
    },
    {
      id: 'bio', title: 'Tuning a fingerprint reader',
      svg: (() => {
        let o = PATH('M70 20 V 236 H 650', { s: 'ink2', w: 2.5 });
        o += T(360, 262, 'stricter settings', { z: 15.5, w: 600 }) + A([[430, 262], [520, 262]], { c: 'ink' }) + T(26, 130, 'errors', { z: 15.5, w: 600, r: -90 });
        o += PATH('M84 40 C 220 56, 320 200, 636 226', { s: 'bad', w: 5 }) + PATH('M84 228 C 330 208, 460 90, 636 36', { s: 'line', w: 5 });
        o += C(341, 163, 11, 'navy', null, { stroke: 'var(--soft)', sw: 4 }) + LN(341, 176, 341, 236, { c: 'ink2', dash: true, w: 2 });
        o += T(100, 22, 'FAR: strangers get in', { a: 'start', w: 700, z: 16.5, c: 'bad' }) + T(646, 18, 'FRR: you are locked out', { a: 'end', w: 700, z: 16.5, c: 'line' });
        o += T(341, 72, 'Crossover error rate', { w: 750, z: 16.5 }) + T(341, 95, 'lower is better', { z: 15, c: 'ink2' }) + A([[341, 110], [341, 146]], { c: 'ink' });
        return SVG(680, 280, 'As settings get stricter, false acceptance falls and false rejection rises. The point where the curves cross is the crossover error rate.', o);
      })(),
      how: [
        'On the left, the reader is relaxed. Everyone gets in, including some strangers. That is the **false acceptance rate (FAR)**.',
        'On the right, it is strict. Strangers are stopped, but so are real employees. That is the **false rejection rate (FRR)**.',
        'The dot where the lines cross is the **crossover error rate**. Use it to compare products. The lower it is, the better.'
      ],
      check: ['A bank vault and a gym both use fingerprint readers. Which one should be tuned to the right?', 'The vault. A false acceptance there is a disaster, and a second try is only annoying. The gym would choose convenience.']
    },
    {
      id: 'sso', title: 'How single sign-on works',
      cap: 'The app never sees your password. It trusts a signed note from the identity provider.',
      svg: (() => {
        const X = [96, 340, 584]; let o = '';
        [['You', 'your browser', 'tint'], ['Identity provider', 'checks who you are', 'line'], ['The app', 'trusts the provider', 'tint']].forEach(([t, d, k], i) => { o += B(X[i] - 92, 4, 184, 58, `${t}\n${d}`, k, { z: 17, s: 14.5 }) + LN(X[i], 64, X[i], 346, { c: 'ink2', dash: true, w: 2 }); });
        const st = [[96, 584, 100, '1. Open the app'], [584, 96, 150, '2. "Go sign in first."'], [96, 340, 200, '3. Password and MFA'], [340, 96, 250, '4. A signed note: this is Ana'], [96, 584, 304, '5. Show the note, and you are in']];
        st.forEach(([a, b, y, t], i) => { const m = i === 2 || i === 3 ? 218 : 340; o += A([[a, y], [b, y]], { c: i > 2 ? 'good' : 'ink', w: 3 }) + `<rect x="${m - 122}" y="${y - 30}" width="244" height="24" rx="6" style="fill:var(--soft)"/>` + T(m, y - 18, t, { w: 650, z: 15.5 }); });
        return SVG(680, 352, 'You open the app. It sends you to the identity provider. You sign in there. The provider gives you a signed note. You show it to the app and you are in.', o);
      })(),
      how: [
        'You open an app, and it sends you to the identity provider.',
        'You type your password and complete MFA **there**, never in the app.',
        'The provider hands your browser a signed statement. In SAML, it is called an **assertion**.',
        'The app checks the signature and lets you in. The next app can skip the password step.'
      ],
      check: ['What is the biggest risk of SSO, and how do you reduce it?', 'One stolen sign-in opens many apps. Protect it with phishing-resistant MFA, and watch the identity provider closely.']
    },
    {
      id: 'passkey', title: 'Why a passkey cannot be phished',
      svg: (() => {
        const row = (y, site, ok) => {
          let o = B(196, y, 208, 74, `${site}\n${ok ? 'the real site' : 'a fake, one letter off'}`, ok ? 'good' : 'bad', { z: 16, s: 15 });
          o += ok ? A([[136, y + 37], [192, y + 37]], { c: 'good', w: 4 }) + B(464, y, 212, 74, 'Signed in\nNo secret was sent', 'good', { z: 17, s: 15 }) + A([[406, y + 37], [460, y + 37]], { c: 'good', w: 4 })
            : A([[136, y + 37], [176, y + 37]], { c: 'bad', w: 4, none: true }) + PATH(`M168 ${y + 27} l20 20 M188 ${y + 27} l-20 20`, { s: 'bad', w: 4 }) + B(464, y, 212, 74, 'Nothing happens\nThere is nothing to steal', 'card', { z: 17, s: 15 }) + A([[406, y + 37], [460, y + 37]], { c: 'ink2' });
          return o;
        };
        return SVG(680, 204, 'A device holds a passkey for bank.example. On the real site it signs in. On a fake site, no passkey matches, so there is nothing to steal.', B(4, 14, 128, 176, '', 'line') + PIC('phone', 68, 66, 'white', 1.6) + T(68, 124, 'Your device', { w: 750, z: 16, c: 'white' }) + T(68, 146, 'passkey for bank.example', { z: 14.5, c: 'white', width: 110 }), row(8, 'bank.example', true), row(122, 'bamk.example', false));
      })(),
      how: [
        'When you create a passkey, your device ties it to **one exact website address**.',
        'On the real site, the device proves that it holds the key without ever sending it.',
        'On a look-alike site, the address does not match, so the device offers nothing. You can be fooled, but the key cannot.'
      ],
      check: ['Why can a code from a text message be phished when a passkey cannot?', 'You can read a code and type it into a fake page. You never see a passkey, and it answers only to the real address.']
    }
  ],
  videos: ['ZoOyyqhptik', '9ANHcZwJfdQ', 'MpIzA4fNWew', 'eMOe-PLBy1k', 'ZV5yTm4pT8g', '9nrE4t4-IXA'],
  watchFor: [
    'What must happen on an employee\'s last day',
    'How role-based access differs from rule-based access',
    'An example of each authentication factor',
    'What an app receives from OAuth instead of your password',
    'Note: the 701 password video covers older rules about complexity and expiration. Compare them with the reading.'
  ],
  activity: {
    title: 'Run the identity desk',
    intro: 'Write a password policy that helps people instead of annoying them, clean up a messy access list, and judge some sign-in systems.',
    parts: [
      {
        kind: 'custom', title: 'Write the password policy',
        intro: 'Six employees chose these passwords. Set a policy that accepts the strong ones, refuses the weak ones, and does not push people into bad habits.',
        render(done) {
          const P = [
            ['Password1!', 0, 'One of the first guesses an attacker makes.'],
            ['Summer2026!', 0, 'Season plus year plus "!" is a well-known pattern.'],
            ['Qwerty123456789!', 0, 'Long, but it only follows the keyboard. It is on every attacker\'s list.'],
            ['SamJordan1988!!', 0, 'The employee\'s own name and birth year.'],
            ['otter ladder cinnamon tuesday', 1, 'Four random words. Easy to remember and very hard to guess.'],
            ['seven lonely buses left at noon', 1, 'A strange little sentence that nobody has ever used.']
          ];
          const S = { len: 8, sym: true, block: false, exp: true };
          const list = h('ul', { class: 'trail', style: 'margin-top:20px' }), res = h('div', { role: 'status' });
          const set = (k, v) => { S[k] = v; draw(); };
          function draw() {
            let good = 0;
            fill(list, P.map(([w, ok, why]) => {
              const no = w.length < S.len ? `too short (${w.length} characters)` : S.sym && !(/[A-Z]/.test(w) && /[0-9]/.test(w) && /[^A-Za-z0-9 ]/.test(w)) ? 'needs a capital, a number, and a symbol' : S.block && !ok ? 'on the blocked list' : '';
              const right = !no === !!ok; if (right) good++;
              return h('li', { class: right ? 'ok' : 'no' }, icon(right ? 'check' : 'cross', right ? 'Good result' : 'Bad result'), h('div', {}, h('b', { class: 'mono' }, w), h('p', {}, h('strong', {}, no ? `Refused: ${no}. ` : 'Accepted. '), why)));
            }), h('li', { class: S.exp ? 'no' : 'ok' }, icon(S.exp ? 'cross' : 'check', S.exp ? 'Bad result' : 'Good result'), h('div', {}, h('b', {}, 'Three months later'), h('p', {}, S.exp ? 'Everyone is forced to change. "...tuesday" becomes "...tuesday1," and two people write theirs on a sticky note.' : 'Nobody has to change a good password. You will ask for a new one if it shows up in a breach.'))));
            if (!S.exp) good++;
            fill(res, good === 7 ? verdict(true, h('p', {}, 'Long, checked against known bad passwords, no forced symbols, no forced changes. That is what current NIST guidance says, and you got there by testing it.')) : h('p', { class: 'muted' }, `${good} of 7 results are good.`));
            if (good === 7) done('Your policy accepts every strong password and refuses every weak one.');
          }
          draw();
          return h('div', { class: 'panel' }, chipRow('Minimum length', [8, 12, 15].map(v => ({ t: `${v} characters`, v })), v => set('len', v), S.len),
            chipRow('Capitals, numbers, and symbols', [{ t: 'Required', v: true }, { t: 'Not required', v: false }], v => set('sym', v), S.sym),
            chipRow('Check against a list of known bad passwords and names', [{ t: 'Yes', v: true }, { t: 'No', v: false }], v => set('block', v), S.block),
            chipRow('Force a change', [{ t: 'Every 90 days', v: true }, { t: 'Only if it may have leaked', v: false }], v => set('exp', v), S.exp), list, res);
        }
      },
      {
        kind: 'sort', title: 'Access review',
        intro: 'It is review day at a clinic. For each account, choose what should happen.',
        ask: [{ label: 'Your decision', opts: ['Keep as is', 'Remove the extra access', 'Disable the account', 'Change how it is set up'] }],
        cards: [
          ['**Dana, nurse.** Has patient charts and the billing system. Moved from billing to nursing in March.', 'Remove the extra access', 'Billing belongs to the old job. This is privilege creep.'],
          ['**Omar, front desk.** Last day was November 14. The account is active.', 'Disable the account', 'Nobody who has left should be able to sign in. This should have happened on November 14.'],
          ['**Priya, IT.** Uses one account with domain admin rights for email, web, and admin work.', 'Change how it is set up', 'Priya needs two accounts: a normal one for daily work, and a privileged one for admin tasks.'],
          ['**Maria, billing clerk.** Has the billing system only. Used it today.', 'Keep as is', 'The access matches the job.'],
          ['**hvac-vendor.** Remote access for a repair company. The contract ended in 2024.', 'Disable the account', 'Third-party accounts need an end date. This one is an open side door.'],
          ['**svc-backup.** A service account. Anyone in IT can sign in with it, and the password is from 2017.', 'Change how it is set up', 'Block human sign-ins and let the system manage the password, for example with a gMSA.'],
          ['**break-glass-01.** An emergency account. The secret is in a safe, it has never been used, and any use sets off an alert.', 'Keep as is', 'This is exactly how an emergency account should look.'],
          ['**Lee, intern.** Local administrator on a laptop, "because an installer needed it once."', 'Remove the extra access', 'Temporary rights became permanent. Just-in-time access would have removed them automatically.']
        ]
      },
      {
        kind: 'sort', title: 'Is it MFA?',
        ask: [{ label: 'Does this count as multifactor?', opts: ['Yes, it is MFA', 'No, one factor only'] }],
        cards: [
          ['A password and a code from an authenticator app', 'Yes, it is MFA', 'Something you know and something you have.'],
          ['A password and a PIN', 'No, one factor only', 'Both are something you know.'],
          ['A smart card and a PIN', 'Yes, it is MFA', 'Something you have and something you know.'],
          ['A fingerprint and a face scan', 'No, one factor only', 'Both are something you are.'],
          ['A security key and a fingerprint', 'Yes, it is MFA', 'Something you have and something you are.'],
          ['A password and the name of your first pet', 'No, one factor only', 'Both are something you know, and the second is easy to find out.']
        ]
      },
      {
        kind: 'match', title: 'Who decides?',
        pairs: [
          ['You share your own spreadsheet with a teammate', 'Discretionary (DAC)'],
          ['A file labeled Secret opens only for people cleared for Secret', 'Mandatory (MAC)'],
          ['All pharmacists can open the drug cabinet', 'Role-based (RBAC)'],
          ['Nobody can sign in from outside the country', 'Rule-based'],
          ['An admin gets extra rights for two hours, then loses them', 'Just-in-time (JIT)'],
          ['Access depends on role, device health, and location together', 'Attribute-based (ABAC)']
        ]
      }
    ]
  },
  terms: [
    ['Identity proofing', 'Checking who someone is before creating an account.'],
    ['Provisioning', 'Creating an account and giving its first access.'],
    ['Deprovisioning', 'Removing all access when someone leaves.'],
    ['Access review', 'A regular check of who still needs each permission.'],
    ['PAM', 'Privileged access management: a vault and monitoring for administrator accounts.'],
    ['MFA', 'Two or more different kinds of proof.'],
    ['FIDO2 security key', 'A physical key that works only with the real website.'],
    ['TOTP', 'A one-time code that changes with time, about every 30 seconds.'],
    ['HOTP', 'A one-time code that changes each time you use one.'],
    ['False acceptance rate', 'How often a biometric reader lets the wrong person in.'],
    ['False rejection rate', 'How often a biometric reader refuses the right person.'],
    ['Crossover error rate', 'The point where false acceptance equals false rejection. Lower is better.'],
    ['SSO', 'Single sign-on: sign in once and reach many apps.'],
    ['Federation', 'Trusting sign-ins from another organization.'],
    ['Identity provider (IdP)', 'The service that checks who you are for other apps.'],
    ['SAML', 'A signed statement that tells a web app who you are.'],
    ['OAuth', 'Lets one app use your data in another app without your password.'],
    ['LDAP', 'Looks up people and groups in a directory. LDAPS is encrypted.'],
    ['RBAC', 'Role-based access control: your job decides your access.'],
    ['MAC (access control)', 'Mandatory access control: the system decides by labels.'],
    ['DAC', 'Discretionary access control: the owner decides.'],
    ['Just-in-time access', 'Extra rights for a short time, then removed automatically.'],
    ['Passkey', 'A key pair stored on your device that replaces a password and resists phishing.']
  ],
  quiz: [
    {
      q: 'Which pair is true multifactor authentication?',
      a: ['A smart card and a PIN', 'A password and a security question', 'A fingerprint and a face scan', 'Two different passwords'],
      why: 'A card is something you have, and a PIN is something you know. Each of the other pairs uses the same kind of proof twice.'
    },
    {
      q: 'A photo printing app asks for permission to open the pictures in your cloud account, without your password. Which standard is this?',
      a: ['OAuth', 'LDAP', 'SAML', 'RADIUS'],
      why: 'OAuth gives an app limited access on your behalf. SAML would prove who you are, but it does not hand over access to your photos.'
    },
    {
      q: 'An employee changes departments for the third time and can still open files from the first two. What is this, and what fixes it?',
      a: ['Privilege creep, fixed by access reviews', 'Credential stuffing, fixed by MFA', 'Federation, fixed by SAML', 'False acceptance, fixed by tuning'],
      why: 'Permissions pile up when nobody removes the old ones. Regular reviews and role-based access clean them out.'
    },
    {
      q: 'Which password rule matches current NIST guidance?',
      a: ['Long passwords, checked against known bad ones, changed only if they may have leaked', 'Eight characters with a number and a symbol, changed by everyone every 30 days', 'A new six-digit password that is emailed to every employee each morning', 'Short passwords that are easy to type, as long as nobody uses them twice'],
      why: 'Length and blocking known bad passwords help the most. Forced symbols and forced changes lead people to predictable choices.'
    },
    {
      q: 'In a government system, files have labels, and users **cannot** change who may open them, even for files they wrote. Which model is it?',
      a: ['Mandatory access control', 'Discretionary access control', 'Role-based access control', 'Time-based access control'],
      why: 'With MAC, the system enforces labels and clearances. With DAC, the person who owns the file could share it.'
    },
    {
      q: 'Why does a passkey resist phishing when a text message code does not?',
      a: ['The device uses it only on the exact website it was created for', 'It is much longer than a code, so nobody can type it by mistake', 'It changes every 30 seconds, so a stolen copy soon stops working', 'It is stored on the website, so the user never has to handle it'],
      why: 'A passkey is tied to the real address, so a fake page gets nothing. A person can be tricked into typing a code anywhere.'
    }
  ],
  exam: [
    {
      q: 'An employee is dismissed at 10 AM. What is the **most** important step for the identity team?',
      a: ['Disable all of the person\'s accounts immediately', 'Schedule the account for the next yearly review', 'Ask the person to change the password', 'Remove the person from the group photo'],
      why: 'Deprovisioning must be fast and cover every system, including cloud apps. A former employee with working access is a serious insider risk.'
    },
    {
      q: 'A biometric lock at a data center sometimes lets the wrong person in. Which change helps, and what is the side effect?',
      a: ['Make it stricter, and more real employees will be refused', 'Make it looser, and fewer strangers will be let in', 'Make it stricter, and false acceptance will rise', 'Make it looser, and false rejection will rise'],
      why: 'Stricter settings lower false acceptance but raise false rejection. High-security sites accept that trade.'
    },
    {
      q: 'Administrators need powerful rights only a few times a month. Which **two** controls reduce the risk the most?', n: 2,
      a: ['Just-in-time access that expires', 'A PAM vault that records privileged sessions', 'Permanent domain admin rights for all of IT', 'One shared administrator password'],
      why: 'Temporary rights leave little to steal, and a vault controls and records each use.'
    },
    {
      q: 'Every computer in an office has the same local administrator password. Why is that dangerous?',
      a: ['One stolen password opens every computer', 'The password will expire too quickly', 'Local accounts cannot be audited', 'It breaks single sign-on'],
      why: 'An attacker who gets it from one machine can move to all of them. Each machine should have its own password, changed automatically.'
    },
    {
      q: 'Match each requirement with the best solution.',
      match: [['Partner staff use their own company login for our app', 'Federation'], ['Look up which groups a user belongs to', 'LDAP'], ['Student accounts work only from 7 AM to 5 PM', 'Time-based access'], ['Admins get in when the identity provider is down', 'Emergency access account']],
      extra: ['Degaussing'],
      why: 'Federation trusts another organization, LDAP reads the directory, time rules limit hours, and a break-glass account covers emergencies.'
    }
  ]
});
