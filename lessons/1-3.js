lesson({
  id: '1.3',
  title: 'Cryptographic solutions',
  short: 'Cryptography',
  objective: 'Explain the importance of using appropriate cryptographic solutions.',
  mins: 24,
  big: 'Cryptography is a set of tools, and each one solves a different problem. Encryption hides data. Hashing shows whether data changed. Signatures prove who sent it. Certificates let strangers trust each other.',
  goals: [
    'Choose encryption, hashing, or a signature for a given problem',
    'Say which key does what in a public and private key pair',
    'Follow a browser as it sets up a secure connection and checks a certificate',
    'Explain why passwords are salted and stretched',
    'Match hardware such as a TPM or an HSM to its job'
  ],
  read: `
## The words you need first

: Plaintext | Readable data, before encryption.
: Ciphertext | The scrambled result, after encryption.
: Algorithm | The public recipe that does the scrambling, such as AES or RSA. Everyone may know the recipe.
: Key | The secret value that controls the recipe. The same recipe with a different key gives completely different ciphertext.
: Key length | How many bits the key has. Every added bit **doubles** the number of possible keys, so longer keys are far harder to guess.

A good lock is one where everybody knows how it works and nobody can open it without the key. In the same way, security comes from keeping the **key** secret, never from hiding the algorithm.

## Two kinds of encryption

**Symmetric** encryption uses one shared key to lock and unlock. **Asymmetric** encryption uses a pair: a **public key** that you give to everyone and a **private key** that you never share. What one key of the pair locks, only the other can unlock.

[[fig:keys]]

| Question | Symmetric | Asymmetric |
|---|---|---|
| Keys | One shared secret | A public key and a private key |
| Speed | Very fast | Slow |
| Used for | Disks, files, and network traffic | Swapping keys, signatures, small amounts of data |
| Hard part | Getting the key to the other person safely | The math is heavy |
| Names to know | AES, ChaCha20 | RSA, ECC, Diffie-Hellman |
| Typical size | 128 or 256 bits | RSA 2048 or 3072 bits, ECC 256 bits |

DES, 3DES, and RC4 are old symmetric ciphers that should no longer be used. ECC reaches the same strength as RSA with a much smaller key, which suits phones and small devices.

:::tip Exam tip
Keys needed for a group of *n* people: symmetric needs one key for every pair, or n(n-1)/2. Asymmetric needs two per person, or 2n. For 10 people that is 45 against 20.
:::

## Key exchange: agreeing on a secret in public

Real systems use both kinds. Asymmetric math solves the "how do we share a key?" problem. Then a fast symmetric **session key** protects the actual data.

**Diffie-Hellman** lets two people arrive at the same secret even though everyone can see the messages they trade. The Picture step shows it with paint. Its elliptic-curve version is called **ECDHE**. The last E stands for *ephemeral*, which means a fresh temporary key for every session.

Fresh keys give you **perfect forward secrecy**. If someone steals the server's long-term key next year, they still cannot unlock the sessions they recorded this year.

## How much should you encrypt?

You can wrap a whole drive or protect a single field.

| Level | What it covers | Example |
|---|---|---|
| Full disk | The whole drive, including the operating system | BitLocker, FileVault |
| Partition | One section of a physical disk | A separate data partition |
| Volume | Logical storage that may span several disks | An encrypted volume |
| File | Individual files | EFS, GPG |
| Database | The whole database while it is stored | Transparent data encryption |
| Record | One row, column, or field | A Social Security number column |

Full-disk encryption protects a **stolen or powered-off** laptop. Once you have signed in, the disk is open, and it does nothing against malware or a snooping coworker. Record-level encryption keeps protecting one sensitive field even from a database administrator who can see the rest of the table.

## Protecting data on the move

| Protocol | What it protects |
|---|---|
| TLS 1.2 and 1.3 | Websites (HTTPS), email delivery, many apps. SSL and TLS 1.0 and 1.1 are out of date. |
| IPsec | Whole network packets, usually for VPNs. AH proves integrity only. ESP adds encryption. |
| SSH | Remote command lines and file transfer (SFTP, SCP). It replaced Telnet. |
| S/MIME and PGP | Individual email messages, encrypted and signed end to end |
| WPA3 | Wireless traffic between your device and the access point |

IPsec has two modes. **Tunnel mode** wraps the entire packet and is typical between two offices. **Transport mode** protects only the contents. IKE is the part that negotiates the keys.

## Hashing: a fingerprint for data

A **hash** turns any input into a short fingerprint of fixed length. The same input always gives the same hash. The smallest change gives a completely different one. You cannot work backward from the hash to the input.

| Text | Start of its SHA-256 hash |
|---|---|
| ~Security+~ | ~cc22061f4ed6d176~ |
| ~security+~ | ~cb1623f25a2ba256~ |

Hashing gives you **integrity**. It does not hide anything, because there is no key and nothing to unlock.

- **Use these:** the SHA-2 family (such as SHA-256) and SHA-3.
- **Retire these:** MD5 and SHA-1. Attackers can create **collisions**, which are two different files with the same hash.
- **HMAC** mixes a secret key into the hash. It proves the data is unchanged *and* that the sender had the key.

:::mix Easy to mix up
**Encryption** is two-way: with the key, you get the data back. **Hashing** is one-way: nobody gets it back. **Encoding**, such as Base64, is neither. It only changes the format, and anyone can reverse it without a key.
:::

## Storing passwords: salt and stretch

A website should never store your password. It stores a hash and compares hashes when you sign in. Two problems remain.

1. Two people with the same password get the same hash. Attackers also keep huge lists of common passwords already hashed, called **rainbow tables**. A **salt** fixes both. It is a random value, different for each account, mixed in before hashing. The salt sits next to the hash and does not need to be secret.
2. Fast hashes can be guessed billions of times per second. **Key stretching** makes each guess slow on purpose by repeating the work thousands of times or demanding lots of memory. PBKDF2, bcrypt, scrypt, and Argon2 are built for this.

## Digital signatures

A **digital signature** is a hash locked with the sender's **private** key. Anyone can check it with the sender's **public** key. If the hashes match, you know three things: the message did not change (**integrity**), it came from the holder of that key (**authentication**), and the sender cannot deny it (**non-repudiation**).

:::tip Exam tip
Watch the direction of the keys. To **encrypt for** Ben, use *Ben's public* key. To **sign as** Ana, use *Ana's private* key. The private key is always used by its owner.
:::

A signature does not hide the message. If it must be secret and signed, do both.

## PKI: how strangers trust each other

Ana can publish a public key, but how do you know it is really hers? **Public key infrastructure (PKI)** answers that. A **certificate authority (CA)** checks who you are and then signs a **digital certificate** that says, "this public key belongs to this name."

Your browser already trusts a short list of **root CAs**. A root signs **intermediate CAs**, and an intermediate signs the website's certificate. Your browser follows the signatures back up to a root it knows. That path is the **chain of trust**.

[[fig:chain]]

: Third-party certificate | Signed by a public CA your devices already trust. Right for public websites.
: Self-signed certificate | Signed by its own key. It encrypts just as well, but nobody trusts it automatically. Fine for a lab.
: Wildcard certificate | ~*.example.com~ covers ~www~ and ~mail~, but not ~example.com~ itself and not ~a.b.example.com~. One stolen key exposes every site it covers.
: SAN certificate | Lists specific names instead of using a wildcard.
: Key escrow | A trusted party holds a copy of a key so data can be recovered if the key is lost or an employee leaves.

### Getting a certificate

1. Create a key pair on your server.
2. Create a **certificate signing request (CSR)** with your public key and your name, and sign it with your private key.
3. Send the CSR to the CA. Your **private key never leaves your system**.
4. The CA checks you and sends back a signed certificate to install.

### Canceling a certificate

If a private key is stolen, the CA **revokes** the certificate before its expiration date. Browsers can find out two ways. A **CRL** is a published list of revoked certificates, which can be large and slightly out of date. **OCSP** asks about one certificate in real time. With **OCSP stapling**, the server attaches a recent signed answer itself, which is faster and more private.

:::case In the real world
Certificates that run out cause outages at even the largest companies. Public website certificates used to last more than a year. That limit is now being cut in steps, down to [47 days by March 2029](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/), so renewal has to be automated (4.6).
:::

## Where keys live

: TPM | A chip on the motherboard that stores keys for **one computer**. BitLocker uses it to unlock the disk only if the startup process has not been tampered with.
: HSM | A tamper-resistant device or cloud service that creates, stores, and uses keys for a **whole organization**. Banks and CAs rely on them.
: Key management system | Handles the full life of many keys: creating, distributing, rotating, revoking, and destroying them.
: Secure enclave | A walled-off area **inside a processor** that keeps keys or fingerprints away from the main operating system.

## Hiding without encrypting: obfuscation

: Steganography | Hiding data inside other data, such as a message buried in a photo. Attackers use it to sneak data out.
: Tokenization | Swapping a real value for a random stand-in. The real value stays in a protected vault. Common for card numbers.
: Data masking | Showing only part of a value, such as ~****-****-****-4417~.

:::why Why this matters
Most real failures are not broken math. They are wrong choices and careless handling: an expired certificate, MD5 still in use, a private key posted with some code, passwords stored without salt. Knowing what each tool is for lets you catch those mistakes.
:::
`,
  figs: [
    {
      id: 'keys', title: 'One key or two: symmetric and asymmetric encryption',
      cap: 'Symmetric uses the same key twice. Asymmetric uses a matched pair.',
      svg: (() => {
        const row = (y, title, k1, k2, c1, c2, t1, t2) => T(6, y, title, { a: 'start', w: 750, z: 17.5 })
          + B(6, y + 74, 130, 70, 'Hello Ben\nplaintext', 'card') + A([[138, y + 109], [266, y + 109]], { c: c1, w: 4 }) + B(270, y + 74, 140, 70, 'x9$Kq#2v\nciphertext', 'navy', { m: true }) + A([[412, y + 109], [540, y + 109]], { c: c2, w: 4 }) + B(544, y + 74, 130, 70, 'Hello Ben\nplaintext', 'card')
          + PIC('key', 202, y + 78, c1, .95) + T(202, y + 48, k1, { z: 15, w: 650, width: 130, v: 'mid' }) + T(202, y + 130, t1, { z: 14.5, c: 'ink2' })
          + PIC('key', 476, y + 78, c2, .95) + T(476, y + 48, k2, { z: 15, w: 650, width: 130, v: 'mid' }) + T(476, y + 130, t2, { z: 14.5, c: 'ink2' });
        return SVG(680, 372, 'Top: symmetric encryption, the same shared key encrypts and decrypts. Bottom: asymmetric encryption, Ben\'s public key encrypts and only Ben\'s private key decrypts.',
          row(14, 'Symmetric: one shared key', 'Shared key', 'Same shared key', 'line', 'line', 'encrypt', 'decrypt'), LN(6, 186, 674, 186, { c: 'rule', w: 2 }),
          row(212, 'Asymmetric: a matched pair', 'Ben\'s public key', 'Ben\'s private key', 'good', 'bad', 'encrypt', 'decrypt'));
      })(),
      how: [
        'In the top row, both keys are the same color because they are the same key. Ana and Ben must share it ahead of time without anyone else seeing it.',
        'In the bottom row the keys differ. Ana locks the message with Ben\'s public key, which anyone may have.',
        'Only Ben\'s private key opens it. Not even Ana can unlock the message after she locks it.'
      ],
      check: ['Which row would you use to encrypt a 2-terabyte backup, and why?', 'The top row. Symmetric encryption is far faster, so it handles bulk data. Asymmetric encryption could then protect the one small symmetric key.']
    },
    {
      id: 'paint', title: 'Diffie-Hellman: mixing paint in public',
      svg: (() => {
        const blob = (x, y, col, t, w = 116) => `<circle cx="${x}" cy="${y}" r="25" style="fill:${col};stroke:var(--card);stroke-width:4"/>` + T(x, y + 42, t, { z: 14.5, w: 600, width: w });
        let o = B(4, 4, 208, 506, '', 'card', { r: 18 }) + B(236, 4, 208, 506, '', 'ghost', { r: 18 }) + B(468, 4, 208, 506, '', 'card', { r: 18 });
        o += T(108, 30, 'Ana', { w: 750, z: 18 }) + T(340, 30, 'Everyone can see', { w: 750, z: 18, c: 'ink2' }) + T(572, 30, 'Ben', { w: 750, z: 18 });
        o += blob(340, 80, '#e8c61e', 'Shared yellow') + blob(108, 80, '#d8385c', 'Ana\'s secret red') + blob(572, 80, '#2a6fdb', 'Ben\'s secret blue');
        o += A([[108, 142], [108, 176]], { c: 'ink2' }) + A([[572, 142], [572, 176]], { c: 'ink2' });
        o += blob(108, 208, '#e27f3d', 'yellow + red') + blob(572, 208, '#5ea35c', 'yellow + blue');
        o += A([[136, 208], [312, 250], [312, 278]], { c: 'ink', w: 3 }) + A([[544, 208], [368, 250], [368, 278]], { c: 'ink', w: 3 });
        o += `<circle cx="312" cy="304" r="20" style="fill:#e27f3d;stroke:var(--card);stroke-width:4"/><circle cx="368" cy="304" r="20" style="fill:#5ea35c;stroke:var(--card);stroke-width:4"/>` + T(340, 344, 'The mixes are traded.\nThe secrets are not.', { z: 14.5, w: 600 });
        o += T(108, 300, 'Ben\'s mix', { z: 14.5 }) + T(108, 320, '+ Ana\'s red', { z: 14.5 }) + T(572, 300, 'Ana\'s mix', { z: 14.5 }) + T(572, 320, '+ Ben\'s blue', { z: 14.5 });
        o += A([[108, 340], [108, 384]], { c: 'ink2' }) + A([[572, 340], [572, 384]], { c: 'ink2' });
        o += blob(108, 420, '#7d5a4a', 'Same secret brown') + blob(572, 420, '#7d5a4a', 'Same secret brown');
        o += LN(140, 420, 540, 420, { c: 'good', w: 3, dash: true }) + B(258, 396, 164, 48, 'They match', 'good', { r: 24 });
        return SVG(680, 514, 'Ana and Ben each mix a private color with a shared yellow, trade the mixes in public, then add their own private color again. Both end with the same brown.', o);
      })(),
      how: [
        'Both sides start with the same yellow. It is public, and an eavesdropper sees it too.',
        'Each person mixes in a private color. Un-mixing paint is very hard, so the mixes are safe to send in the open.',
        'Each person adds their own private color to the mix they received. Both now have yellow, red, and blue, so both get the same brown.',
        'The brown is the session key. It was never sent. In real life the paint is math with very large numbers.'
      ],
      check: ['The eavesdropper has the yellow and both mixes. Why can they not make the brown?', 'They would need a private color. Mixing the two public mixes adds yellow twice and gives a different color.']
    },
    {
      id: 'tls', title: 'What happens when the padlock appears',
      svg: (() => {
        const m = (y, dir, n, s, c = 'ink') => A(dir > 0 ? [[112, y], [566, y]] : [[568, y], [114, y]], { c, w: 3 }) + NUM(dir > 0 ? 138 : 542, y, n) + T(340, y - 18, s, { z: 15.5, w: 600 });
        return SVG(680, 372, 'A browser and server trade hellos and key shares, the server proves its identity with a certificate, both compute the same session key, and data then flows encrypted.',
          B(40, 6, 140, 52, 'Your browser', 'tint') + B(500, 6, 140, 52, 'Web server', 'tint') + LN(110, 60, 110, 366, { c: 'ink2', w: 2 }) + LN(570, 60, 570, 366, { c: 'ink2', w: 2 }),
          m(104, 1, 1, 'Hello. Here is my key share.'), m(158, -1, 2, 'Hello. Here is mine, plus my certificate.'),
          B(136, 186, 408, 66, 'Browser checks the certificate\nright name, not expired, trusted chain', 'card'), NUM(136, 219, 3),
          B(20, 270, 180, 42, 'Session key', 'good', { r: 21 }) + B(480, 270, 180, 42, 'Session key', 'good', { r: 21 }) + T(340, 291, 'Both sides compute the same key', { z: 15, w: 600 }) + NUM(20, 291, 4),
          A([[112, 344], [566, 344]], { c: 'good', w: 6, both: true }) + B(214, 326, 252, 36, 'Encrypted with AES', 'good', { r: 18 }) + NUM(196, 344, 5));
      })(),
      how: [
        'Your browser says hello and sends its half of a Diffie-Hellman exchange.',
        'The server answers with its half and its certificate.',
        'Your browser checks the certificate. This is what stops an impostor from pretending to be your bank.',
        'Both sides work out the same session key. It never crossed the network.',
        'From here on, fast symmetric encryption carries the page. Asymmetric math was needed only at the start.'
      ],
      check: ['What does the padlock prove about a shopping site, and what does it not prove?', 'It proves the connection is encrypted and that the certificate matches the name in the address bar. It does not prove the store is honest. Scam sites can get certificates too.']
    },
    {
      id: 'sign', title: 'Signing and checking a message',
      svg: (() => {
        let o = B(4, 4, 326, 356, '', 'tint', { r: 20 }) + B(350, 4, 326, 356, '', 'card', { r: 20 }) + T(167, 30, 'Ana signs', { w: 750, z: 18 }) + T(513, 30, 'Ben checks', { w: 750, z: 18 });
        o += B(24, 58, 122, 58, 'Message', 'card') + A([[85, 118], [85, 158]], { c: 'ink' }) + T(97, 138, 'hash it', { a: 'start', z: 14.5, c: 'ink2' }) + B(24, 162, 122, 56, 'cc22061f...', 'navy', { m: true, z: 15 }) + A([[85, 220], [85, 272]], { c: 'bad', w: 4 }) + PIC('key', 184, 244, 'bad') + T(212, 244, 'Ana\'s\nprivate key', { a: 'start', z: 14.5, w: 650, v: 'mid' }) + B(24, 276, 122, 62, 'Signature', 'line');
        o += A([[148, 87], [366, 87]], { c: 'ink2' }) + A([[148, 307], [366, 307]], { c: 'ink2' });
        o += B(370, 58, 122, 58, 'Message', 'card') + A([[431, 118], [431, 158]], { c: 'ink' }) + T(443, 138, 'hash it', { a: 'start', z: 14.5, c: 'ink2' }) + B(370, 162, 122, 46, 'cc22061f...', 'navy', { m: true, z: 15 });
        o += B(370, 276, 122, 62, 'Signature', 'line') + A([[431, 274], [431, 262]], { c: 'good', w: 4, none: true }) + B(370, 216, 122, 46, 'cc22061f...', 'navy', { m: true, z: 15 }) + PIC('key', 526, 300, 'good') + T(552, 300, 'Ana\'s\npublic key', { a: 'start', z: 14.5, w: 650, v: 'mid' });
        o += A([[494, 185], [548, 200]], { c: 'ink' }) + A([[494, 239], [548, 222]], { c: 'ink' }) + B(552, 176, 108, 70, 'Match?\nthen it is real', 'good', { pad: 6 });
        return SVG(680, 366, 'Ana hashes a message and encrypts the hash with her private key. Ben hashes the message himself, opens the signature with Ana\'s public key, and compares the two hashes.', o);
      })(),
      how: [
        'On the left, Ana hashes her message and locks the hash with her **private** key. That locked hash is the signature.',
        'She sends the message and the signature together. The message itself is still readable.',
        'On the right, Ben hashes the message himself. He also opens the signature with Ana\'s **public** key to see the hash she made.',
        'If the two hashes match, nothing changed and only Ana could have signed it.'
      ],
      check: ['Someone changes one word of the message on the way to Ben. What does he see?', 'His hash of the message is completely different from the one inside the signature, so the match fails and he knows not to trust it.']
    },
    {
      id: 'chain', title: 'The chain of trust',
      cap: 'Each certificate is vouched for by the one above it, up to a root your device already trusts.',
      svg: (() => {
        let o = B(170, 4, 330, 84, 'Root CA\nsigns itself, is kept offline, and comes preinstalled on your device', 'navy', { z: 18 });
        o += A([[335, 90], [335, 128]], { c: 'ink', w: 3 }) + T(347, 109, 'signs', { a: 'start', z: 15, w: 600 });
        o += B(170, 132, 330, 78, 'Intermediate CA\ndoes the daily signing so the root stays safe', 'line', { z: 18 });
        o += A([[335, 212], [335, 250]], { c: 'ink', w: 3 }) + T(347, 231, 'signs', { a: 'start', z: 15, w: 600 });
        o += B(170, 254, 330, 78, 'Website certificate\nwww.example.com and its public key', 'tint', { z: 18 });
        o += A([[166, 292], [60, 292], [60, 46], [166, 46]], { c: 'good', w: 4 }) + T(8, 344, 'Your browser checks upward', { a: 'start', z: 15, w: 700, c: 'good' });
        o += PIC('shield', 60, 170, 'good', 1.1) + B(526, 254, 148, 78, 'Break a link\nand you see a warning', 'bad');
        return SVG(680, 358, 'A root CA signs an intermediate CA, which signs a website certificate. The browser checks each signature back up to the root.', o);
      })(),
      how: [
        'Signing goes **down**. The root signs the intermediate, and the intermediate signs the website.',
        'Checking goes **up**. Your browser starts with the website\'s certificate and follows each signature until it reaches a root it already trusts.',
        'The root is kept offline because everything depends on it. If an intermediate is stolen, only that branch has to be replaced.'
      ],
      check: ['Your new internal website uses a self-signed certificate, and every employee sees a warning. Is the connection encrypted?', 'Yes. The warning is about identity, because no trusted CA vouches for the site. The usual fix is to use a certificate from a CA the devices trust.']
    },
    {
      id: 'levels', title: 'From the whole drive down to one field',
      svg: (() => {
        const s = [['Full disk', 'BitLocker, FileVault'], ['Partition', 'one section of a disk'], ['Volume', 'may span several disks'], ['File', 'EFS, GPG'], ['Database', 'the whole database'], ['Record', 'a single field']];
        let o = A([[8, 26], [672, 26]], { c: 'line', w: 4, both: true }) + T(20, 50, 'Broad and simple', { a: 'start', w: 700, z: 15.5 }) + T(660, 50, 'Narrow and precise', { a: 'end', w: 700, z: 15.5 });
        s.forEach((b, i) => { const ht = 214 - i * 29; o += B(6 + i * 112.500, 76 + (214 - ht), 104, ht, b[0] + '\n' + b[1], i === 0 ? 'line' : i === 5 ? 'navy' : 'tint', { pad: 7, s: 14 }); });
        o += B(6, 306, 250, 58, 'Protects a stolen laptop\nbut stops once you sign in', 'ghost', { z: 15 }) + B(424, 306, 250, 58, 'Protects one secret\neven from the database admin', 'ghost', { z: 15 });
        return SVG(680, 370, 'Six levels of encryption from broad to narrow: full disk, partition, volume, file, database, record.', o);
      })(),
      how: [
        'Read left to right. The boxes shrink because each level covers less data.',
        'The left side is simple to turn on and protects a lost device. After sign-in, everything on the disk is readable to whoever is using it.',
        'The right side takes more planning, but it protects specific data even while the system is running.'
      ],
      check: ['A database administrator needs to manage a customer table but should never see Social Security numbers. Which level fits?', 'Record level. Encrypting that one column keeps the numbers unreadable while the administrator works with the rest of the table.']
    }
  ],
  videos: ['dx_UYePRdZY', '4URhGAVRfqQ', 'x_yGRSG3q4A', '2byIgTsN4xw', '95NEPMw5ghc', 'OZsjwZTAjUM', 'NmM9HA2MQGI'],
  watchFor: [
    'Which key encrypts and which key decrypts, every time you hear "key pair"',
    'What changes in the hash when one letter of the input changes',
    'Why the private key never goes to the certificate authority',
    'The difference between a CRL and OCSP',
    'How the paint example (last video) maps to the numbers a computer uses'
  ],
  activity: {
    title: 'Crypto lab',
    intro: 'Try real hashing in your browser, then practice choosing the right key and the right tool.',
    parts: [
      {
        kind: 'custom', title: 'Break a hash with one letter',
        intro: 'Both boxes are hashed with SHA-256 as you type. Change one letter in the second box and watch the fingerprint.',
        render(done) {
          const a = h('input', { type: 'text', value: 'Pay Ana $100', maxlength: 60 }), b = h('input', { type: 'text', value: 'Pay Ana $100', maxlength: 60 });
          const out1 = h('p', { class: 'out' }), out2 = h('p', { class: 'out' }), note = h('div', { class: 'res', role: 'status' });
          const bits = x => [...x].map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
          const seen = new Set();
          const draw = () => {
            const x = sha256(a.value), y = sha256(b.value); out1.textContent = x;
            fill(out2, [...y].map((c, i) => c === x[i] ? c : h('span', { class: 'flip' }, c)));
            const bx = bits(x), by = bits(y), n = [...bx].filter((c, i) => c !== by[i]).length;
            fill(note, x === y ? h('p', {}, h('strong', {}, 'The hashes match. '), 'The two texts are identical, so nothing changed.')
              : h('p', {}, h('strong', {}, `${n} of 256 bits flipped. `), 'About half the bits change no matter how small the edit is. That is why a tampered file cannot hide.'));
            if (x !== y) seen.add('diff'); else if (seen.has('diff')) seen.add('same');
            if (seen.size === 2) done('You broke the match and then fixed it. That is an integrity check.');
          };
          [a, b].forEach(i => i.addEventListener('input', draw)); draw();
          return h('div', { class: 'panel' }, h('div', { class: 'grid2' },
            h('div', { class: 'box' }, h('div', { class: 'fields' }, h('label', { style: 'width:100%' }, 'Original message', a)), h('h4', { style: 'margin-top:14px' }, 'SHA-256'), out1),
            h('div', { class: 'box' }, h('div', { class: 'fields' }, h('label', { style: 'width:100%' }, 'Message that arrived', b)), h('h4', { style: 'margin-top:14px' }, 'SHA-256'), out2)),
            note, h('p', { class: 'muted', style: 'margin-top:10px' }, 'To finish: change something in the second box, then change it back.'));
        }
      },
      {
        kind: 'custom', title: 'Why passwords need salt',
        intro: 'An attacker stole this user table and has a list of common passwords already hashed. Give two users the same password, look it up, then turn on salt and try again.',
        render(done) {
          const common = ['123456', 'password', 'Password1', 'qwerty', 'dragon', 'iloveyou', 'letmein', 'monkey'];
          const table = Object.fromEntries(common.map(w => [sha256(w), w]));
          let salted = false; const tried = new Set();
          const pw = { Ana: 'Password1', Ben: 'Password1' }, salt = { Ana: '7f3a91', Ben: 'c02be8' };
          const view = h('div', {}), note = h('div', { class: 'res', role: 'status' });
          const hashOf = u => sha256((salted ? salt[u] : '') + pw[u]);
          const draw = () => {
            fill(view, h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ['User', 'Password they chose', 'Salt', 'What the server stores', 'Attack'].map(t => h('th', { scope: 'col' }, t)))),
              h('tbody', {}, ['Ana', 'Ben'].map(u => {
                const sel = h('select', { 'aria-label': `Password for ${u}`, onchange: e => { pw[u] = e.target.value; fill(note); draw(); } }, common.map(w => h('option', { value: w }, w))); sel.value = pw[u];
                return h('tr', {}, h('td', {}, u), h('td', { 'data-l': 'Password' }, sel), h('td', { 'data-l': 'Salt', class: 'mono' }, salted ? salt[u] : 'none'), h('td', { 'data-l': 'Stored hash', class: 'mono' }, hashOf(u).slice(0, 20) + '...'),
                  h('td', {}, h('button', { class: 'btn small', type: 'button', onclick: () => look(u) }, 'Look it up')));
              }))));
          };
          const look = u => {
            const hit = table[hashOf(u)];
            fill(note, h('div', { class: 'fb ' + (hit ? 'no' : 'ok') }, h('b', { class: 'h' }, hit ? `Cracked: ${u} uses "${hit}"` : 'Not in the attacker\'s table'),
              h('p', {}, hit ? 'The hash was already in the list, so no guessing was needed.' : 'The salt changed the hash, so the ready-made list is useless. The attacker must now guess for each user separately.')));
            tried.add(hit ? 'hit' : 'miss'); if (tried.size === 2) done('You saw the same password fall without salt and hold up with it.');
          };
          draw();
          return h('div', { class: 'panel' }, chipRow('How does the server store passwords?', [{ t: 'Plain SHA-256', v: false }, { t: 'SHA-256 with a salt', v: true }], v => { salted = v; fill(note); draw(); }, false), h('div', { class: 'box', style: 'margin-top:18px' }, view), note,
            h('p', { class: 'muted', style: 'margin-top:10px' }, 'Salt stops ready-made lists. A real system also adds key stretching with bcrypt or Argon2 so each guess is slow.'));
        }
      },
      {
        kind: 'sort', title: 'Whose key is it?', intro: 'Ana and Ben each have a key pair. Pick the key that does the job.',
        ask: [{ label: 'Which key?', opts: ['Ana\'s public', 'Ana\'s private', 'Ben\'s public', 'Ben\'s private'] }],
        cards: [
          ['Ana encrypts a message that only Ben should be able to read.', 'Ben\'s public', 'Encrypt for someone with their public key. Only their private key can open it.'],
          ['Ben opens the secret message Ana sent him.', 'Ben\'s private', 'It was locked with Ben\'s public key, so only his private key works.'],
          ['Ana signs a contract.', 'Ana\'s private', 'You always sign with your own private key, since only you have it.'],
          ['Ben checks that Ana really signed the contract.', 'Ana\'s public', 'Anyone can verify a signature with the signer\'s public key.'],
          ['Ben sends a secret reply that only Ana can read.', 'Ana\'s public', 'The direction flipped. He encrypts for Ana, so he uses her public key.'],
          ['Ana opens Ben\'s secret reply.', 'Ana\'s private', 'Her private key opens what her public key locked.'],
          ['Ben signs his reply so he cannot deny sending it.', 'Ben\'s private', 'Signing is what gives non-repudiation, and it needs his private key.'],
          ['Ana checks that the reply was not changed and came from Ben.', 'Ben\'s public', 'She opens his signature with his public key and compares hashes.']
        ]
      },
      {
        kind: 'match', title: 'Right tool for the job', n: 8,
        pairs: [
          ['Unlock one laptop\'s disk only if startup was not tampered with', 'TPM'],
          ['Protect a bank\'s most valuable keys in dedicated hardware', 'HSM'],
          ['Ask about one certificate\'s status in real time', 'OCSP'],
          ['Request a certificate without sending your private key', 'CSR'],
          ['Hide a message inside a photo', 'Steganography'],
          ['Swap card numbers for random stand-ins kept in a vault', 'Tokenization'],
          ['Show only the last four digits', 'Data masking'],
          ['Recover data after an employee leaves with the key', 'Key escrow'],
          ['Slow down every password guess', 'Key stretching'],
          ['Prove a message is unchanged and the sender knew the secret', 'HMAC'],
          ['Keep fingerprints walled off inside a phone\'s processor', 'Secure enclave'],
          ['Keep last year\'s recorded sessions safe if a server key leaks', 'Perfect forward secrecy']
        ]
      }
    ]
  },
  terms: [
    ['Symmetric encryption', 'One shared key locks and unlocks. Fast, so it handles bulk data. Example: AES.'],
    ['Asymmetric encryption', 'A public key and a private key work as a pair. Slower. Examples: RSA and ECC.'],
    ['Session key', 'A temporary symmetric key used for one connection.'],
    ['Diffie-Hellman', 'A way for two sides to agree on a secret key without ever sending it.'],
    ['Perfect forward secrecy', 'Fresh keys for each session, so stealing a long-term key does not unlock past traffic.'],
    ['Hash', 'A one-way, fixed-length fingerprint used to check integrity.'],
    ['Collision', 'Two different inputs that produce the same hash.'],
    ['HMAC', 'A hash mixed with a secret key. It proves integrity and that the sender had the key.'],
    ['Salt', 'A random value added to each password before hashing. It defeats rainbow tables.'],
    ['Key stretching', 'Making each password guess slow on purpose with bcrypt, scrypt, PBKDF2, or Argon2.'],
    ['Digital signature', 'A hash encrypted with the sender\'s private key. It gives integrity, authentication, and non-repudiation.'],
    ['PKI', 'The CAs, certificates, and rules that tie public keys to identities.'],
    ['Certificate authority (CA)', 'A trusted organization that checks identity and signs certificates.'],
    ['CSR', 'A certificate signing request: your public key and identity, sent to a CA.'],
    ['CRL', 'A published list of revoked certificates.'],
    ['OCSP', 'A real-time check of one certificate\'s status.'],
    ['Wildcard certificate', 'One certificate that covers every single-level name under a domain, such as *.example.com.'],
    ['TPM', 'A chip in one computer that stores keys and helps verify startup.'],
    ['HSM', 'Tamper-resistant hardware that manages keys for a whole organization.'],
    ['Secure enclave', 'An isolated area of a processor that protects keys and biometric data.'],
    ['Key escrow', 'A trusted party holds a copy of a key for recovery.'],
    ['Steganography', 'Hiding data inside other data, such as an image.'],
    ['Tokenization', 'Replacing a sensitive value with a random token. The original stays in a vault.'],
    ['Data masking', 'Hiding part of a value from view.']
  ],
  quiz: [
    {
      q: 'Lena wants to send Omar a file that only he can open. She has never shared a secret with him. Which key should she use to encrypt it?',
      a: ['Omar\'s public key', 'Omar\'s private key', 'Her own private key', 'Her own public key'],
      why: 'Encrypt for someone with their public key, and only their matching private key can open it. Lena\'s private key would sign the file, which proves who sent it but does not hide it.'
    },
    {
      q: 'A company publishes a SHA-256 hash next to each software download. What can a customer do with it?',
      a: ['Confirm the file was not altered or damaged', 'Decrypt the file after downloading it', 'Keep others from seeing the file', 'Recover the file if it is deleted'],
      why: 'Hashing the download and comparing the two values checks integrity. A hash cannot hide, unlock, or rebuild data.'
    },
    {
      q: 'Two users have the same password, yet their stored password hashes are different. What explains this?',
      a: ['Each password was salted before hashing', 'The hashes were encrypted with AES', 'One hash is a collision', 'The system uses key escrow'],
      why: 'A unique salt for each account changes the hash even when passwords match, which also makes rainbow tables useless.'
    },
    {
      q: 'A web server\'s private key was stolen. What should the administrator do **first** about the certificate?',
      a: ['Have the CA revoke it and issue a new one with a new key pair', 'Wait for it to expire, and then renew it with the same key pair', 'Move the certificate and its key to a newer, faster web server', 'Send the CA a new CSR that was made with the same key pair'],
      why: 'Anyone with the private key can pretend to be the site, so the certificate must be revoked. Reusing the same key pair in a new CSR would leave the thief\'s copy working.'
    },
    {
      q: 'A traveling employee\'s laptop has full-disk encryption. In which situation does that encryption protect the data?',
      a: ['The laptop is stolen while it is powered off', 'Malware runs while the employee is signed in', 'A coworker uses the laptop while it is unlocked', 'The employee emails a file to the wrong person'],
      why: 'Full-disk encryption protects data at rest. Once the user signs in, the disk is unlocked and files are readable to anything running on the system.'
    },
    {
      q: 'A bank needs dedicated, tamper-resistant hardware to generate and use the signing keys for all of its payment systems. What should it choose?',
      a: ['HSM', 'TPM', 'Secure enclave', 'Full-disk encryption'],
      why: 'A hardware security module serves a whole organization and handles many operations. A TPM protects keys for the one computer it is built into, and a secure enclave is an area inside a processor.'
    }
  ],
  exam: [
    {
      q: 'A security team learns that a competitor recorded months of encrypted web traffic and later stole the server\'s private key. The recordings still cannot be read. Which property protected them?',
      a: ['Perfect forward secrecy', 'Key escrow', 'Certificate pinning', 'Transport mode'],
      why: 'With ephemeral Diffie-Hellman, each session uses a fresh key that is thrown away. The long-term key only proved identity, so stealing it later does not reveal old sessions.'
    },
    {
      q: 'Which statement about digital signatures is correct?',
      a: ['The sender signs with a private key, and anyone can verify with the public key', 'The sender signs with the recipient\'s public key, so only the recipient can check it', 'A signature keeps the message confidential until the recipient opens it', 'A signature can be verified only with a copy of the sender\'s private key'],
      why: 'Signing uses the sender\'s own private key. A signature gives integrity, authentication, and non-repudiation. It does not hide the message.'
    },
    {
      q: 'A company has 12 separate web servers under ~shop.example.com~, including ~eu.shop.example.com~ and ~us.shop.example.com~. The administrator buys one certificate for ~*.example.com~. What happens?',
      a: ['Browsers show a name mismatch for eu.shop.example.com', 'All 12 servers work, because a wildcard covers every level', 'The certificate also covers example.com by default', 'Browsers reject every wildcard certificate'],
      why: 'A wildcard covers one level only. ~*.example.com~ matches ~shop.example.com~ but not ~eu.shop.example.com~. The company needs ~*.shop.example.com~ or a SAN certificate.'
    },
    {
      q: 'Developers must store customer passwords. Which option is the **best** choice?',
      a: ['Argon2 with a unique salt for each user', 'SHA-256 with one salt for all users', 'AES-256 with the key stored on the same server', 'MD5 with a long pepper'],
      why: 'Argon2 is slow and memory-heavy by design, and a unique salt stops precomputed tables. Plain SHA-256 is too fast to guess against, MD5 is broken, and encrypted passwords can all be decrypted if the key is stolen.'
    },
    {
      q: 'Investigators find that an employee posted vacation photos online whose pixels contained pieces of a product design. Which technique was used?',
      a: ['Steganography', 'Tokenization', 'Data masking', 'Homomorphic encryption'],
      why: 'Steganography hides the fact that a message exists at all by burying it in another file. Tokenization swaps values for stand-ins, and masking hides part of a value from view.'
    },
    {
      q: 'Match each need to the technology that meets it.',
      match: [['Encrypt all traffic between two branch offices', 'IPsec in tunnel mode'], ['Manage a Linux server from a remote command line', 'SSH'], ['Encrypt and sign one email message', 'S/MIME'], ['Protect wireless traffic to the access point', 'WPA3']],
      extra: ['Full-disk encryption'],
      why: 'IPsec tunnel mode wraps whole packets between sites, SSH replaces Telnet, S/MIME works on individual messages, and WPA3 secures Wi-Fi.'
    },
    {
      q: 'A browser needs to know right now whether one particular certificate has been revoked, without downloading a long list. Which mechanism does this?',
      a: ['OCSP', 'CRL', 'CSR', 'SAN'],
      why: 'OCSP checks one certificate in real time. A CRL is the full list, published on a schedule. A CSR requests a certificate, and a SAN lists extra names on one.'
    },
    {
      q: 'Why do secure web connections use asymmetric cryptography only at the start and then switch to symmetric encryption?',
      a: ['Symmetric encryption is much faster for large amounts of data', 'Asymmetric encryption can be used only once with each server', 'Symmetric keys never have to be shared with the other side', 'Asymmetric keys expire a few seconds after they are created'],
      why: 'Asymmetric math solves key agreement and proves identity, but it is slow. A symmetric session key then carries the data at full speed.'
    }
  ]
});
