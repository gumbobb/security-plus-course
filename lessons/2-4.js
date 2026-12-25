lesson({
  id: '2.4',
  title: 'Vulnerabilities and attack surfaces',
  short: 'Vulnerabilities',
  objective: 'Explain types of vulnerabilities and attack surfaces.',
  mins: 15,
  big: 'Most break-ins do not take genius. They walk through ordinary weaknesses: old systems, missing patches, open ports, leaked passwords, and settings nobody checked. This stop is the checklist of where to look.',
  goals: [
    'Tell unsupported, unpatched, obsolete, and unmanaged systems apart',
    'Explain a race condition with a simple example',
    'Recognize weaknesses in code, virtual machines, phones, and cloud storage',
    'Match each weakness with its usual fix'
  ],
  read: `
## Old, forgotten, and unpatched systems

| Weakness | What it means | Usual fix |
|---|---|---|
| Unsupported | Past the vendor's end of support. No more security patches will ever come. | Replace it. Until then, isolate it. |
| Unpatched | A fix exists but nobody installed it. The most common and most preventable weakness. | Patch on a schedule, with the worst flaws first |
| Obsolete | So old that it uses weak protocols or cannot run modern security tools | Plan a replacement and segment it for now |
| Unmanaged | Not in the inventory, so nobody patches, watches, or backs it up | Find it and enroll it (4.2) |
| Extra ports and services | Every running service is a door. Telnet, FTP, and SMBv1 are old, risky ones. | Turn off what you do not need and block the rest |

:::mix Easy to mix up
**Unpatched** means the fix exists and was not installed. **Unsupported** means there will be no fix. One is a chore you skipped. The other needs a new system.
:::

## Weaknesses in applications and code

### Race conditions

A **race condition** happens when the result depends on timing. The famous kind is **time-of-check to time-of-use (TOCTOU)**. A program checks something, then acts on it a moment later, and an attacker changes things in between.

[[fig:toctou]]

The fix is to make the check and the use one unbreakable step, or to lock the item until both are finished.

### Other code problems

: Malicious update | The normal update channel delivers an attacker's code because the vendor was compromised. Check code signatures and roll updates out in stages.
: Hardcoded secrets | A password or key typed straight into the code. Anyone who sees the code gets the key. Use a secrets vault and scan your code for secrets.
: Unsafe exception handling | When something goes wrong, the program crashes into an unsafe state or shows too much, such as file paths or database details. Good programs **fail securely**: a generic message for the user, with the details kept in protected logs.

## Weaknesses in platforms

: Operating system | Flaws in the kernel or drivers, default accounts, weak default settings, and too many services. The OS sits under everything, so one flaw can hand over the whole machine. Below it is the **BIOS** or UEFI, the firmware that starts the computer. Malware that hides there survives a reinstall.
: Virtualization | **VM escape** means code breaks out of one virtual machine and reaches the host or its neighbors. **Resource reuse** means leftover data in memory or storage is visible to the next customer. **VM sprawl** means forgotten virtual machines that nobody patches.
: Mobile devices | **Jailbreaking** (iPhone) or **rooting** (Android) removes built-in protections. **Sideloading** installs apps from outside the official store. Manage phones with MDM (4.1).

## Zero-days and weak cryptography

A **zero-day** is a flaw the vendor does not know about or has not fixed yet. Defenders have had zero days to prepare. Tools that look for known signatures cannot catch it. Layers, least privilege, and tools that watch for odd behavior can.

**Cryptographic vulnerabilities** include broken algorithms (DES, RC4, MD5, SHA-1), short keys, old protocols such as SSL, and downgrade attacks that force a weaker setting. The most common cause is plain bad key handling: keys saved in code, shared, or never changed.

## Weak identities

: Stale credentials | Accounts of people who left, old service accounts, and default passwords. Attackers love accounts nobody watches.
: Identity providers | An identity provider signs people in to everything else (4.5). If attackers take it over, they can sign in anywhere. It deserves your strongest protection.

## Things nobody approved

: Rogue device | An unauthorized device on the network, such as a wireless access point an employee plugged in.
: Evil twin | An attacker's Wi-Fi network with the same name as the real one.
: Shadow IT | Apps, cloud storage, or servers that teams use without IT knowing. Often well meant, never monitored.
: Low-power wireless | Bluetooth Low Energy, Zigbee, and LoRa, used by small devices, often with limited encryption.

[[fig:twin]]

## New surfaces: cloud, code sites, and AI

: Misconfiguration | Default settings, debug mode left on, permissions that are too open. One of the top causes of breaches, especially in the cloud.
: Public object storage | A cloud storage bucket set to public by accident. Many giant leaks were nothing more than an open bucket.
: Public repositories | Code sites leak secrets that developers upload by mistake. They can also host harmful packages with names that look like popular ones, called **typosquatting**.
: Large language models | AI assistants connected to company data can be tricked, can leak what they can reach, and are often given too much access (2.6).

:::tip Exam tip
When a question describes an old system that **cannot** be patched, the best answer is usually a compensating control such as isolation. When the patch exists, the best answer is to test it and install it.
:::

:::why Why this matters
Attackers scan the entire internet for these exact weaknesses every day. A vulnerability scanner, an inventory, and a standard configuration will find most of them before an attacker does.
:::
`,
  figs: [
    {
      id: 'toctou', title: 'A race condition: spending the same $100 twice',
      cap: 'Both withdrawals checked the balance before either one updated it.',
      svg: (() => {
        const Y1 = 74, Y2 = 206; let o = T(6, 14, 'Account balance: $100', { a: 'start', w: 750, z: 17 });
        o += T(6, Y1, 'Request A', { a: 'start', w: 700, z: 15.5 }) + T(6, Y2, 'Request B', { a: 'start', w: 700, z: 15.5 });
        o += LN(90, Y1, 670, Y1, { c: 'rule', w: 3 }) + LN(90, Y2, 670, Y2, { c: 'rule', w: 3 });
        o += B(100, Y1 - 28, 142, 56, 'Check\n$100? Yes', 'tint') + B(340, Y1 - 28, 142, 56, 'Pay out $100\nbalance: $0', 'line', { pad: 6 });
        o += B(186, Y2 - 28, 142, 56, 'Check\n$100? Yes', 'bad') + B(530, Y2 - 28, 142, 56, 'Pay out $100\nbalance: -$100', 'bad', { pad: 4 });
        o += PATH(`M242 ${Y1 + 34} V${Y1 + 44} H340 V${Y1 + 34}`, { s: 'bad', w: 3 }) + T(291, Y1 + 62, 'The gap', { w: 700, c: 'bad', z: 16 });
        o += B(100, 256, 572, 46, 'Fix: lock the account from the first check until the balance is saved', 'good', { z: 16 });
        return SVG(680, 308, 'Request A checks the balance, then pays out. Request B checks in the gap before A updates the balance, so both are paid.', o);
      })(),
      how: [
        'Time runs left to right. Request A checks the balance and sees $100.',
        'Before A finishes, request B also checks. The balance has not changed yet, so B sees $100 too.',
        'Both get paid. The account ends at minus $100. The gap between **check** and **use** is the vulnerability.',
        'A lock closes the gap. B has to wait, and by then the balance is $0.'
      ],
      check: ['Would a faster computer fix this?', 'No. The gap gets smaller but is still there, and attackers can send thousands of requests to hit it. Only a lock or a single unbreakable step removes it.']
    },
    {
      id: 'twin', title: 'Evil twin: two networks with one name',
      cap: 'Your phone picks the stronger signal. It cannot tell who owns it.',
      svg: (() => {
        const wifi = (x, y, c) => [10, 20, 30].map(r => PATH(`M${x - r} ${y - r * .55} Q${x} ${y - r * 1.5} ${x + r} ${y - r * .55}`, { s: c, w: 4 })).join('') + `<circle cx="${x}" cy="${y}" r="4.500" style="fill:${INKS[c]}"/>`;
        let o = B(6, 84, 160, 140, '', 'tint') + PIC('phone', 86, 122, 'line', 1.2) + T(86, 170, 'Your phone', { w: 700 }) + T(86, 192, 'joins "CafeWiFi"', { z: 14.5, c: 'ink2' });
        o += B(286, 6, 180, 128, '', 'good') + wifi(376, 58, 'good') + T(376, 84, 'CafeWiFi', { w: 750, z: 17 }) + T(376, 108, 'the real one, weak signal', { z: 14.5, c: 'ink2' });
        o += B(286, 176, 180, 128, '', 'bad') + wifi(376, 228, 'bad') + T(376, 254, 'CafeWiFi', { w: 750, z: 17 }) + T(376, 278, 'attacker, strong signal', { z: 14.5, c: 'ink2' });
        o += A([[168, 134], [282, 84]], { c: 'ink2', dash: true }) + A([[168, 176], [282, 226]], { c: 'bad', w: 5 }) + T(208, 232, 'connects here', { z: 15, w: 650, c: 'bad' });
        o += B(542, 90, 132, 128, '', 'card') + PIC('cloud', 608, 134, 'ink2', 1.3) + T(608, 184, 'Internet', { w: 700 });
        o += A([[468, 70], [538, 120]], { c: 'ink2' }) + A([[468, 240], [538, 190]], { c: 'bad' });
        return SVG(680, 312, 'A phone sees two Wi-Fi networks named CafeWiFi. It connects to the attacker\'s stronger one, which passes traffic on to the internet.', o);
      })(),
      how: [
        'Both access points use the name CafeWiFi. Your phone shows them as one network.',
        'It joins the stronger signal, which belongs to the attacker.',
        'Everything still works because the attacker passes your traffic along to the internet, and gets to watch it on the way.'
      ],
      check: ['You use HTTPS on the evil twin. What can the attacker still see?', 'Which sites you visit and when, but not the page contents, unless you click past a certificate warning. A VPN would hide more.']
    },
    {
      id: 'vm', title: 'VM escape and VM sprawl',
      svg: (() => {
        let o = B(6, 242, 668, 48, 'Physical server', 'navy', { z: 17 }) + B(6, 178, 668, 56, '', 'line') + T(480, 196, 'Hypervisor', { w: 700, z: 17, c: 'white' }) + T(480, 218, 'keeps the virtual machines apart', { z: 14.5, c: 'white' });
        o += B(6, 40, 154, 130, 'Web server\nattacker is in here', 'bad') + B(177, 40, 154, 130, 'Payroll\nshould be safe', 'tint') + B(348, 40, 154, 130, 'Email\nshould be safe', 'tint') + B(519, 40, 155, 130, 'test-old-2\nforgotten, unpatched', 'ghost');
        o += A([[83, 150], [83, 206], [254, 206], [254, 160]], { c: '#fff', w: 11, none: true }) + A([[83, 150], [83, 206], [254, 206], [254, 148]], { c: 'bad', w: 5 }) + T(90, 18, 'VM escape', { a: 'start', w: 750, c: 'bad', z: 16.5 }) + T(596, 18, 'VM sprawl', { w: 750, z: 16.5 });
        return SVG(680, 296, 'Four virtual machines on one hypervisor. An attacker in the web server breaks out through the hypervisor into payroll. A forgotten test machine sits unpatched.', o);
      })(),
      how: [
        'The hypervisor runs several virtual machines on one physical server and keeps them apart.',
        'The red arrow is a VM escape. The attacker breaks through that wall and reaches a neighbor.',
        'The dashed box is VM sprawl: a test machine nobody remembers. It has no patches and no owner, so it is an easy first target.'
      ],
      check: ['Which one is more common in daily life, escape or sprawl?', 'Sprawl. Escapes are rare and serious. Forgotten machines are everywhere, and an inventory finds them.']
    }
  ],
  videos: ['y49Sx8SFFFc', 'RPTUj7PVCQA', 'ZYmw4LZEnNg', '5nzEH57xMbM', 'Ar3zTLbNj3c', 'PL8598HiNXY', 'NBKzlUqzVmE', 'DRfAwwdzYpU', 'V2DCYO-sWRQ'],
  watchFor: [
    'What end of life means for security patches',
    'A real example of a race condition',
    'How a trusted update can carry an attack',
    'Why a zero-day is hard for signature-based tools',
    'One cloud mistake that exposed a lot of data'
  ],
  activity: {
    title: 'Break it, then fix it',
    intro: 'See a race condition happen in slow motion. Then review a settings file and a list of findings the way an auditor would.',
    parts: [
      {
        kind: 'custom', title: 'Win the race',
        intro: 'This account has $100. Step through two withdrawals in any order you like, and try to walk away with $200. Then turn on the lock and try again.',
        render(done) {
          const names = ['A', 'B'], steps = ['Check the balance', 'Hand out $100', 'Save the new balance'];
          let locked = false, S; const won = new Set();
          const root = h('div', { class: 'panel' }), log = h('ol', { class: 'plain', style: 'font-size:16px;margin-top:10px' });
          const reset = () => { S = { bal: 100, cash: 0, at: [0, 0], saw: [null, null], owner: null, lines: [] }; draw(); };
          const step = i => {
            const s = S.at[i], n = `Cash machine ${names[i]}`;
            if (locked && S.owner !== null && S.owner !== i) { S.lines.push(`${n} has to wait. The account is locked.`); return draw(); }
            if (s === 0) { S.saw[i] = S.bal; if (locked) S.owner = i; S.lines.push(`${n} checks: the balance is $${S.bal}.${S.bal < 100 ? ' Not enough. Declined.' : ''}`); S.at[i] = S.bal < 100 ? 9 : 1; if (S.at[i] === 9) S.owner = null; }
            else if (s === 1) { S.cash += 100; S.at[i] = 2; S.lines.push(`${n} hands out $100.`); }
            else if (s === 2) { S.bal = S.saw[i] - 100; S.at[i] = 9; S.owner = null; S.lines.push(`${n} saves the new balance: $${S.bal}.`); }
            draw();
          };
          function draw() {
            const over = S.at.every(x => x === 9);
            fill(log, S.lines.map(t => h('li', {}, t)));
            fill(root, chipRow('Protection', [{ t: 'None', v: false }, { t: 'Lock the account during a withdrawal', v: true }], v => { locked = v; reset(); }, locked),
              h('ul', { class: 'big', style: 'margin-top:22px' }, stat('$' + S.bal, 'balance on file'), stat('$' + S.cash, 'cash handed out')),
              h('div', { class: 'grid2' }, names.map((n, i) => h('div', { class: 'box' }, h('h4', {}, `Cash machine ${n}`), h('p', { class: 'muted', style: 'margin-bottom:10px' }, S.at[i] === 9 ? 'Finished' : `Next: ${steps[S.at[i]].toLowerCase()}`),
                h('button', { class: 'btn small', type: 'button', disabled: S.at[i] === 9, onclick: () => { step(i); const b = root.querySelectorAll('.grid2 .btn')[i]; if (b && !b.disabled) b.focus(); } }, S.at[i] === 9 ? 'Done' : steps[S.at[i]])))),
              S.lines.length ? log : null,
              over ? h('div', { class: 'fb ' + (S.cash > 100 ? 'no' : 'ok'), style: 'margin-top:16px', role: 'status' }, h('b', { class: 'h' }, S.cash > 100 ? 'You got $200 from a $100 account' : 'Only $100 came out'),
                h('p', {}, S.cash > 100 ? 'Both machines checked before either one saved. That gap is the race condition.' : locked ? 'The lock made the second machine wait until the first one was finished, so it saw the true balance.' : 'You finished one withdrawal before starting the other. Try checking the balance on both machines first.')) : null,
              h('button', { class: 'btn small alt', type: 'button', style: 'margin-top:14px', onclick: reset }, 'Start over'));
            if (over) { if (S.cash > 100) won.add('win'); if (locked && S.cash === 100) won.add('safe'); if (won.size === 2) done('You exploited the race and then shut it down.'); }
          }
          reset();
          return root;
        }
      },
      {
        kind: 'spot', title: 'Audit the settings file',
        intro: 'A developer asks you to approve this configuration for a public website. Select every line that creates a vulnerability.',
        lines: [
          ['server_name = shop.example.com'],
          ['tls_versions = 1.0, 1.1, 1.2, 1.3', 'TLS 1.0 and 1.1 are outdated and allow downgrade attacks. Keep 1.2 and 1.3.'],
          ['redirect_http_to_https = true'],
          ['debug_mode = on', 'Debug mode shows visitors internal details when an error happens.'],
          ['db_host = 10.20.5.11'],
          ['db_password = "Sunshine2024"', 'A hardcoded secret. Anyone who sees this file can open the database. Move it to a secrets vault.'],
          ['log_failed_logins = true'],
          ['storage_bucket_access = public-read-write', 'Anyone on the internet could read or replace the stored files.'],
          ['session_timeout_minutes = 15'],
          ['admin_page = /admin, allow_from = 0.0.0.0/0', 'The range 0.0.0.0/0 means every address on the internet can reach the admin page.'],
          ['error_page = "Something went wrong. Please try again."'],
          ['telnet_service = enabled', 'Telnet sends everything, passwords included, in plain text. Use SSH and turn this off.']
        ],
        why: 'Notice that the generic error page is a good setting. It tells the visitor nothing useful, while the details stay in the logs.'
      },
      {
        kind: 'sort', title: 'Name the weakness', n: 10,
        ask: [{ label: 'Which weakness is this?', opts: ['Unsupported', 'Unpatched', 'Shadow IT', 'Zero-day', 'Hardcoded secret', 'Misconfiguration', 'Stale account', 'Malicious update', 'Typosquatting', 'VM sprawl'] }],
        cards: [
          ['A server runs an operating system whose maker stopped releasing fixes two years ago.', 'Unsupported', 'No more patches will come, so it must be replaced or isolated.'],
          ['A fix came out in March. In August, 40 laptops still do not have it.', 'Unpatched', 'The patch exists. Nobody installed it.'],
          ['The sales team stores contracts in a free cloud app that IT has never heard of.', 'Shadow IT', 'It is useful to them, but nobody is protecting or watching it.'],
          ['Attackers use a flaw that the vendor learns about from the attack itself.', 'Zero-day', 'No fix existed when the attacks began.'],
          ['An API key is found inside a script posted on a public code site.', 'Hardcoded secret', 'Secrets belong in a vault. This key must be replaced, not just deleted from the page.'],
          ['A cloud storage bucket of scanned passports can be opened by anyone with the link.', 'Misconfiguration', 'The storage works as designed. The permission setting is wrong.'],
          ['An intern left in June. The intern\'s login still works in December.', 'Stale account', 'Accounts should be turned off the day someone leaves.'],
          ['A normal software update installs a back door because the vendor\'s build system was hacked.', 'Malicious update', 'The trusted channel itself delivered the attack.'],
          ['A developer installs "reqeusts" instead of "requests," and it steals saved passwords.', 'Typosquatting', 'The attacker registered a name that looks like a popular package.'],
          ['An audit finds 23 test virtual machines that nobody remembers creating.', 'VM sprawl', 'Forgotten machines do not get patched or watched.'],
          ['The guest Wi-Fi router still uses the password printed in its manual.', 'Misconfiguration', 'A default setting was never changed.'],
          ['An old service account has not changed its password in nine years, and no one knows what uses it.', 'Stale account', 'Unwatched accounts are easy to take over quietly.']
        ]
      }
    ]
  },
  terms: [
    ['End of support', 'The point after which a vendor releases no more security patches.'],
    ['Race condition', 'A flaw where the result depends on timing.'],
    ['TOCTOU', 'Time-of-check to time-of-use: something changes between the check and the action.'],
    ['Hardcoded secret', 'A password or key written directly into code or a settings file.'],
    ['Fail securely', 'Handling an error so that the system stays safe and reveals nothing useful.'],
    ['VM escape', 'Code breaks out of a virtual machine into the host or other machines.'],
    ['VM sprawl', 'Forgotten virtual machines that nobody patches or watches.'],
    ['Jailbreaking and rooting', 'Removing the built-in protections of an iPhone or an Android phone.'],
    ['Sideloading', 'Installing an app from outside the official store.'],
    ['Zero-day', 'A flaw that is unknown to the vendor or has no patch yet.'],
    ['Downgrade attack', 'Forcing a connection to use an older, weaker protocol.'],
    ['Rogue access point', 'An unauthorized wireless access point on the network.'],
    ['Evil twin', 'A fake Wi-Fi network with the same name as a real one.'],
    ['Shadow IT', 'Technology used without IT\'s knowledge or approval.'],
    ['Typosquatting', 'Using a look-alike name to trick people into the wrong site or package.'],
    ['Misconfiguration', 'An unsafe setting, such as a default password or storage left public.']
  ],
  quiz: [
    {
      q: 'An online store checks that a gift card has $50, then charges it a second later. An attacker sends two orders at the same instant, and both succeed. What is this flaw?',
      a: ['Race condition', 'Buffer overflow', 'Typosquatting', 'VM escape'],
      why: 'Both orders passed the check before either charge was saved. That gap between check and use is a race condition (TOCTOU).'
    },
    {
      q: 'A factory computer runs software whose maker went out of business. It cannot be replaced until next year. What is the **best** step for now?',
      a: ['Isolate it on its own network segment and limit who can reach it', 'Install the next patch as soon as it is released', 'Move it to the public cloud', 'Give all staff administrator access so they can help fix it'],
      why: 'No patch will ever come, so patching is not an option. Isolation is a compensating control that lowers the risk until it is replaced.'
    },
    {
      q: 'What makes a zero-day especially dangerous?',
      a: ['No patch exists when attackers begin to use it', 'It affects only systems that are out of date', 'It can be used only once before it stops working', 'It requires physical access to the computer'],
      why: 'Defenders have no fix and no signature for it yet. Layers, least privilege, and behavior-based detection are what help.'
    },
    {
      q: 'A login page shows this after an error: "SQL error in /var/www/app/db.php line 88, user=webadmin." What is the problem?',
      a: ['Unsafe exception handling', 'A time-of-use race condition', 'Reuse of a resource by a VM', 'Shadow IT'],
      why: 'The error reveals file paths and a database username. A safe program shows a generic message and keeps the details in protected logs.'
    },
    {
      q: 'Employees at the airport connect to "CompanyGuest," but the company has no network there. What have they joined?',
      a: ['An evil twin', 'A honeypot', 'A virtual private network', 'A mesh network'],
      why: 'An attacker copied the name of a network the devices already trust. The devices joined because the name matched.'
    },
    {
      q: 'Which weakness puts **every** connected application at risk if it is compromised?',
      a: ['The identity provider used for single sign-on', 'The printer that everyone in one office shares', 'The public web page that marketing updates', 'The tablet that has missed its last two updates'],
      why: 'The identity provider signs people in to every linked application. Whoever controls it can sign in anywhere.'
    }
  ],
  exam: [
    {
      q: 'A developer removes an exposed cloud key from the public code repository. Two days later, attackers use the key. What should the developer have done?',
      a: ['Revoked the key and issued a new one', 'Renamed the repository', 'Deleted the most recent commit only', 'Added a comment that says the key is private'],
      why: 'Once a secret has been public, assume it was copied, since old versions stay in the history and bots scan constantly. The only safe answer is to revoke it.'
    },
    {
      q: 'A cloud customer starts a new virtual machine and finds fragments of another company\'s files on its disk. Which vulnerability is this?',
      a: ['Resource reuse', 'VM escape', 'Sideloading', 'Downgrade attack'],
      why: 'The storage was handed to a new tenant without being wiped. In a VM escape, code would actively break out of one machine into another.'
    },
    {
      q: 'A scan finds a wireless access point under a desk in accounting. An employee brought it from home to get a better signal. What is the **best** description?',
      a: ['Rogue access point', 'Evil twin', 'Watering hole', 'Bluesnarfing'],
      why: 'It is unauthorized but not hostile. An evil twin is set up by an attacker to copy the name of a real network.'
    },
    {
      q: 'Which finding is the result of a **misconfiguration** rather than a software flaw?',
      a: ['A storage bucket of invoices is readable by anyone', 'A chat program crashes when it receives a very long message', 'A browser bug lets a web page run code', 'A router\'s firmware accepts forged updates'],
      why: 'The storage service works exactly as designed. Someone chose the wrong permission. The other three need a code fix from the vendor.'
    },
    {
      q: 'Match each device problem with its name.',
      match: [['An Android phone had its built-in protections removed', 'Rooting'], ['An app was installed from a website, not the store', 'Sideloading'], ['A laptop never appears in the asset list', 'Unmanaged system'], ['A server still offers Telnet', 'Unneeded service']],
      extra: ['VM escape'],
      why: 'Rooting removes protections, sideloading skips the store\'s checks, an unmanaged device gets no patches or monitoring, and an old plaintext service is an open door.'
    }
  ]
});
