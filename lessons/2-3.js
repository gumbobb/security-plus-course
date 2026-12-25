lesson({
  id: '2.3',
  title: 'Threat vectors and sources',
  short: 'Threat vectors',
  objective: 'Describe threat vectors and sources.',
  mins: 16,
  big: 'A threat vector is the path an attacker takes to reach you: an email, a USB drive, a vendor, the front door. Add up every path and you have your attack surface. Fewer paths, better guarded, means fewer ways in.',
  goals: [
    'Name the vector in a described attack',
    'Explain why QR codes, session tokens, and vendors are popular ways in',
    'Describe living off the land and why antivirus can miss it',
    'Match each vector with a sensible defense'
  ],
  read: `
## Vectors and the attack surface

A **threat vector** is a path in. Your **attack surface** is every path added together. Listing them is the first step of any risk assessment, and removing the ones you do not need is often the cheapest improvement you can make.

[[fig:surface]]

## Messages, images, and attachments

: Message-based | Email is still the top way to deliver phishing and malware. Texts (SMS and the newer RCS) carry **smishing**. Chat tools such as Teams or Slack feel private and trusted, so attackers pretend to be coworkers or IT there.
: Image-based | A **QR code** hides a link you cannot read before you scan it, and it often slips past email filters. Using one to phish is called **quishing**. Pictures can also carry tracking pixels or bad links. Fake "prove you are human" pages trick people into pasting a command that runs malware.
: Attachment-based | Office files can hold **macros**, which are small programs that run if you enable them. RTF files and PDFs can carry exploits or links. Block macros in files from the internet, open attachments in a sandbox, and keep readers patched.

## Inside the browser

: Extensions | A bad or hijacked extension can read every page you visit. Control which ones are allowed.
: JavaScript | Runs automatically on web pages. Attackers use it to skim card numbers on checkout pages or to start a download just because you visited.
: Password managers | A rich target. Malware goes after passwords saved in the browser. A dedicated manager with MFA is still much safer than reusing passwords.
: Cookies and session tokens | After you sign in, a small token proves it. **Steal the token and you can skip the password and the MFA code.** This is called session hijacking.

## The network and remote access

: Network devices | Routers, switches, firewalls, and VPN appliances see all the traffic and are often patched slowly.
: Virtual devices | Virtual machines and virtual appliances have the same weaknesses, plus a shared host underneath.
: Session keys | A stolen or weak key lets an attacker read or take over an encrypted session.
: Remote access | Remote desktop (RDP), VNC, and VPN gateways exist to let people in from anywhere. Attackers love them for the same reason. Require MFA, patch fast, and never expose RDP directly to the internet.

## Endpoints and living off the land

Every laptop, phone, tablet, and server is a way in. A **trusted device**, such as a laptop already joined to the company network, is extra valuable because other systems accept it.

**Living off the land** means using tools that are already on the computer, such as PowerShell or PsExec, for an attack. There is no malware file to find, so defenders have to watch *behavior*. Why is the receptionist's computer running administrator commands at 2 AM?

## Supply chain: attacking someone you trust

Instead of attacking you directly, the attacker compromises a company you rely on and rides that trust in.

- **Managed service providers (MSPs)** often have remote control of many clients at once.
- **Software vendors** can be tricked into shipping a poisoned update. That happened with SolarWinds in 2020.
- **Shipping and logistics companies** handle your hardware on the way to you.
- **SaaS providers** hold your data in their cloud.

In 2013, attackers reached the retailer Target using credentials stolen from a heating and cooling contractor.

## People and places

: Impersonation | Pretending to be IT, a vendor, a boss, or a delivery driver.
: Contractors and visitors | They are inside the building with less vetting than employees.
: Biometric tricks | Faking a fingerprint or face, or forcing a person to unlock a device.
: Watering hole | Infecting a website the target group already visits, then waiting for them to come. A trade forum is a typical choice.
: External media | A USB drive left in a parking lot may hold malware. It may also be a device that poses as a keyboard and types commands the moment you plug it in.
: Physical | Picked locks, copied keys, cloned badges, and people who hold the door open. An **access vestibule** has two doors, and only one opens at a time.

## Things and signals

: IoT | Cameras, sensors, and printers are small computers with default passwords and few updates. The Mirai botnet (2016) turned hundreds of thousands of them into a weapon. Keep them on their own network segment.
: Operational technology (OT) | Computers that run physical processes: power, water, factory lines. They are often old and hard to patch, and **availability and safety come first**, because a shutdown can hurt people. You may also see **ICS** (industrial control system), **SCADA** (the control system for a large site such as a pipeline), and **PLC** (the small computer on each machine).
: Bluetooth | **Bluejacking** sends unwanted messages. **Bluesnarfing** steals data.
: Radio (RF) | Jamming blocks wireless signals. Replay records a signal, such as a car key fob, and plays it back.
: NFC | Contactless cards and badges can be read or relayed from very close range.

:::case One campaign, many vectors
An employee gets a text with a QR code to "re-enroll" in MFA. The code opens a fake sign-in page that captures the session token. The attacker uses it to sign in to the VPN, then uses PowerShell to reach a file server. That is message, image, browser, remote access, and living off the land in one afternoon.
:::

:::tip Exam tip
Name the vector by **how the attacker reached the victim**, not by what happened later. Ransomware that arrived in a PDF is attachment-based. The same ransomware that arrived through a vendor's remote tool is supply chain.
:::

:::why Why this matters
You cannot defend a path you never mapped. Write down your vectors (email, VPN, vendors, printers, the front door), and you have the outline of a security plan.
:::
`,
  figs: [
    {
      id: 'surface', title: 'Your attack surface: every way in',
      cap: 'Each arrow is a path an attacker might use. Together they are the attack surface.',
      svg: (() => {
        const L = [['mail', 'Messages'], ['doc', 'Attachments'], ['computer', 'Browser'], ['phone', 'Images, QR codes'], ['key', 'Remote access'], ['server', 'Network devices']], R = [['person', 'People'], ['building', 'Physical entry'], ['db', 'Supply chain'], ['gear', 'IoT and OT'], ['lock', 'USB drives'], ['cloud', 'Wireless signals']];
        let o = B(256, 118, 168, 168, '', 'navy', { r: 84 }) + PIC('building', 340, 172, 'white', 1.3) + T(340, 222, 'Your\norganization', { w: 750, z: 17.5, c: 'white', v: 'mid' });
        const side = (list, x, dir) => list.forEach(([ic, t], i) => { const y = 8 + i * 66; o += B(x, y, 186, 54, '', 'tint') + PIC(ic, x + 28, y + 27, 'line', .72) + T(x + 52, y + 27, t, { a: 'start', w: 650, z: 15 });
          const a = Math.atan2(202 - (y + 27), dir * 110), ex = 340 - Math.cos(a) * 90, ey = 202 - Math.sin(a) * 90; o += A([[dir > 0 ? x + 188 : x - 2, y + 27], [ex, ey]], { c: 'bad' }); });
        side(L, 4, 1); side(R, 490, -1);
        return SVG(680, 402, 'An organization in the center with twelve paths in: messages, attachments, browser, images, remote access, network devices, people, physical entry, supply chain, IoT and OT, external media, and wireless signals.', o);
      })(),
      how: [
        'The circle is the organization. Every red arrow is one vector.',
        'The left side is mostly digital. The right side is people, places, partners, and things.',
        'Try covering one box. If the company blocked unknown USB drives, that arrow would be gone. That is what "reducing the attack surface" means.'
      ],
      check: ['A company turns off a VPN that nobody uses. What changed?', 'One arrow disappeared. The attack surface is smaller, at almost no cost.']
    },
    {
      id: 'campaign', title: 'One attack, five vectors',
      svg: (() => {
        const s = [['phone', 'Text message', '"Re-enroll in MFA today"', 'Train and report'], ['doc', 'QR code', 'hides a fake address', 'Filter QR links'], ['computer', 'Fake sign-in', 'steals the session token', 'Passkeys'], ['key', 'VPN', 'token opens the door', 'Device checks'], ['server', 'File server', 'reached with PowerShell', 'Watch behavior']];
        let o = T(340, 294, 'Any one of these could end the attack', { w: 700, z: 16, c: 'good' });
        s.forEach(([ic, t, d, f], i) => { const x = 4 + i * 137; o += B(x, 16, 122, 142, '', 'bad') + PIC(ic, x + 61, 44, 'bad', .9) + T(x + 61, 82, t, { w: 750, z: 15.5 }) + T(x + 61, 106, d, { z: 14.5, c: 'ink2', width: 106 }) + NUM(x + 14, 16, i + 1); if (i < 4) o += A([[x + 123, 87], [x + 136, 87]], { c: 'ink', h: 9 }); o += LN(x + 61, 160, x + 61, 214, { c: 'good', dash: true }) + B(x, 216, 122, 52, f, 'good', { z: 15, pad: 6 }); });
        return SVG(680, 308, 'Five steps: a text message, a QR code, a fake sign-in page, the VPN, and a file server. Under each step is a defense that could stop it.', o);
      })(),
      how: [
        'Follow the red boxes from left to right. Each step uses a different vector.',
        'Look below each step. The green box is a control that would break the chain right there.',
        'The attacker needs every step to work. You need to stop only one of them. That is why layers pay off.'
      ],
      check: ['The company already uses text message codes for MFA. Why did that not stop step 3?', 'The victim typed the code into the fake page, and the attacker stole the token that came back. A passkey refuses to work on a fake address.']
    },
    {
      id: 'supply', title: 'Why attackers love a shared vendor',
      svg: (() => {
        let o = PIC('attacker', 46, 156, 'bad', 1.5) + T(46, 206, 'Attacker', { w: 700, z: 15.5 }) + A([[86, 156], [204, 156]], { c: 'bad', w: 5 }) + T(144, 132, 'one break-in', { z: 14.5, w: 600 });
        o += B(208, 104, 172, 104, 'IT provider\nremote control of every client', 'bad', { z: 18 });
        const c = ['School', 'Dentist', 'Law firm', 'City hall', 'Factory'];
        c.forEach((n, i) => { const y = 8 + i * 62; o += A([[382, 156], [430, 156], [430, y + 26], [500, y + 26]], { c: 'bad' }) + B(504, y, 170, 52, n, 'tint', { z: 16.5 }); });
        return SVG(680, 316, 'An attacker breaks into one IT provider and reaches five of its clients: a school, a dentist, a law firm, city hall, and a factory.', o);
      })(),
      how: [
        'The attacker breaks in once, on the left.',
        'The provider has remote access to all of its clients, so every one of them is now exposed.',
        'From the client\'s side, the attack looks like normal work by a trusted partner. Limit vendor access, require MFA, and watch what vendor accounts do.'
      ],
      check: ['The dentist\'s own security was excellent. Why was it still hit?', 'The attack came through a trusted connection. Your security includes the security of everyone you let in.']
    }
  ],
  videos: ['uJ8VQs5NPCk', 'iMvuT2aBTR0', 'rUrvTQ7sL0Q', 'DTY3wIrdZXc', '5LdDHYU7oh4', 'P7EZIszP2Vs', 'G6XFkjAYriY', '3D6EoXLLaCI', 'YA4Fad6eCzs', 'tVp7ItDVY80', 'AJzFzAB6QWc', 'HwVvonoWEHY', 'JLetBAEmaCA', 'MMM9mazuNPg'],
  watchNote: 'This stop has the most videos, but they are short. Start with the ones you feel least sure about, or spread them over a few days.',
  watchFor: [
    'Which tricks need a person to click, and which ones do not',
    'How an image can carry an attack',
    'What a stolen session token lets an attacker do',
    'Why IoT and OT devices are hard to patch',
    'One defense for each vector'
  ],
  activity: {
    title: 'Walk the building',
    intro: 'You were hired to list every way an attacker could get into this small company.',
    parts: [
      {
        kind: 'custom', title: 'Find all ten ways in',
        intro: 'Select anything in the picture that looks like a way in. You can also move through the picture with the Tab key and press Enter.',
        render(done) {
          const H = [
            ['door', 52, 262, 'The propped-open door', 'Physical', 'Someone wedged the door open, so anyone can walk in behind an employee.', 'An access vestibule, a door alarm, and staff who feel free to question strangers.'],
            ['visitor', 118, 250, 'The visitor with no badge', 'Human: impersonation', 'A confident person with a toolbox can get almost anywhere by saying "I\'m here for the air conditioning."', 'Sign visitors in, give them a badge, and escort them.'],
            ['camera', 160, 66, 'The lobby camera', 'IoT', 'It still has the password it shipped with, and it sits on the same network as everything else.', 'Change the password, update it, and put it on its own network segment.'],
            ['email', 286, 176, 'The email on the screen', 'Message and attachment', '"Overdue invoice" with a document that asks to enable macros.', 'Email filtering, blocked macros, and an easy way to report it.'],
            ['usb', 352, 226, 'The USB drive on the desk', 'External media', 'An employee found it outside and is about to plug it in.', 'Block unknown USB devices and turn off autorun.'],
            ['qr', 424, 82, 'The QR code poster', 'Image-based', '"Free lunch! Scan here." Nobody knows who put it up.', 'Teach people to check the address after scanning, and take down posters nobody approved.'],
            ['phone', 456, 208, 'The phone with Bluetooth on', 'Signal-based', 'It is discoverable and has not been updated. A nearby attacker could pull data from it.', 'Turn off discoverable mode, and patch phones through device management.'],
            ['remote', 588, 96, 'The server with open remote desktop', 'Remote access', 'RDP is open to the internet with only a password, so admins can work from home.', 'Put it behind a VPN or a Zero Trust gateway with MFA.'],
            ['vendor', 636, 168, 'The vendor\'s always-on connection', 'Supply chain', 'The IT provider\'s box stays connected all day and night with full administrator rights.', 'Give vendors their own accounts, limit when and where they connect, and log it all.'],
            ['plc', 604, 268, 'The conveyor controller', 'Operational technology', 'It has run the packing line for 15 years and has never been patched.', 'Isolate it from the office network and control who can reach it.']
          ];
          const found = new Set(), note = h('div', { class: 'res', 'aria-live': 'polite' }), tally = h('div', { class: 'tally' });
          const draw = () => fill(tally, h('span', {}, `${found.size} of ${H.length} found`), h('span', {}, found.size < H.length ? 'Select something suspicious' : 'All found'));
          const wall = 'var(--card)', line = 'var(--ink2)', soft = 'var(--tint)', floor = 'var(--rule)';
          const r = (x, y, w, ht, f, rx = 3, s = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${rx}" style="fill:${f};stroke:${s};stroke-width:2"/>`;
          const scene = r(4, 24, 200, 300, wall, 12, floor) + r(208, 24, 296, 300, wall, 12, floor) + r(508, 24, 178, 144, wall, 12, floor) + r(508, 172, 178, 152, wall, 12, floor)
            + T(18, 44, 'Lobby', { a: 'start', w: 700, z: 14.5, c: 'ink2' }) + T(222, 44, 'Office', { a: 'start', w: 700, z: 14.5, c: 'ink2' }) + T(522, 44, 'Server closet', { a: 'start', w: 700, z: 14.5, c: 'ink2' }) + T(522, 192, 'Packing line', { a: 'start', w: 700, z: 14.5, c: 'ink2' })
            + r(6, 312, 678, 8, floor, 2)
            + r(208, 236, 290, 8, line) + r(222, 244, 8, 68, line) + r(476, 244, 8, 68, line);
          const items = {
            door: r(24, 200, 40, 112, soft, 4, line) + `<path d="M64 204l24 12v96l-24-4z" style="fill:${soft};stroke:${line};stroke-width:2"/><circle cx="80" cy="262" r="3.500" style="fill:${line}"/><path d="M84 312l16 0 0-7z" style="fill:var(--bad)"/>`,
            visitor: PIC('person', 128, 282, 'line', 1.75) + r(146, 292, 26, 18, line, 3) + `<path d="M153 292v-5h12v5" style="fill:none;stroke:${line};stroke-width:3"/>`,
            camera: `<path d="M150 56h34l8 8-8 10h-34z" style="fill:${line}"/><circle cx="188" cy="65" r="5" style="fill:var(--line)"/><path d="M160 56v-10h12v10" style="fill:none;stroke:${line};stroke-width:4"/>`,
            email: r(238, 146, 98, 68, line, 6) + r(244, 152, 86, 54, soft, 2) + r(280, 214, 14, 16, line) + r(264, 230, 46, 6, line) + PIC('mail', 287, 170, 'bad', .72) + T(287, 194, 'Invoice', { z: 14, w: 700 }),
            usb: r(344, 224, 26, 12, 'var(--line)', 3) + r(370, 227, 9, 6, line, 1),
            qr: r(384, 58, 80, 78, soft, 4, line) + (() => { let q = ''; const bits = ['1110111', '1010101', '1110111', '0011010', '1110110', '1010011', '1110101']; bits.forEach((row, j) => [...row].forEach((c, i) => { if (c === '1') q += `<rect x="${403 + i * 6}" y="${64 + j * 6}" width="6" height="6" style="fill:var(--ink)"/>`; })); return q; })() + T(424, 122, 'Free lunch', { z: 14, w: 700, }).replace('font-size="14"', 'font-size="12.500"'),
            phone: r(440, 206, 20, 30, line, 4) + r(443, 210, 14, 20, 'var(--line)', 1) + `<path d="M468 208q8 8 0 18M475 202q14 15 0 30" style="fill:none;stroke:var(--line);stroke-width:2.500;stroke-linecap:round"/>`,
            remote: r(532, 62, 62, 98, line, 5) + [70, 90, 110, 130].map(y => r(538, y, 50, 14, soft, 2) + `<circle cx="581" cy="${y + 7}" r="2.500" style="fill:var(--good)"/>`).join(''),
            vendor: r(616, 124, 48, 34, line, 5) + r(621, 129, 38, 17, soft, 2) + `<path d="M640 124v-20h30V76" style="fill:none;stroke:var(--bad);stroke-width:3;stroke-dasharray:5 4"/>`,
            plc: r(528, 272, 138, 12, line, 6) + [544, 580, 616, 652].map(x => `<circle cx="${x}" cy="292" r="7" style="fill:none;stroke:${line};stroke-width:3"/>`).join('') + r(546, 246, 28, 26, soft, 3, line) + r(612, 212, 48, 48, soft, 4, line) + `<circle cx="626" cy="228" r="5" style="fill:var(--good)"/><circle cx="646" cy="228" r="5" style="fill:var(--bad)"/>` + r(620, 242, 32, 8, line, 2)
          };
          const box = { door: [18, 194, 76, 122], visitor: [96, 240, 80, 74], camera: [142, 42, 56, 40], email: [232, 140, 110, 96], usb: [336, 214, 50, 30], qr: [378, 52, 92, 90], phone: [434, 196, 56, 44], remote: [526, 56, 74, 108], vendor: [606, 72, 74, 90], plc: [522, 206, 152, 102] };
          const says = { email: '. It says Invoice.', qr: '. It says Free lunch.' }; // the words drawn in the picture, for screen readers
          const svg = h('div', { class: 'fig', style: 'background:none;padding:0', html: `<svg viewBox="0 0 690 330" role="group" aria-label="A small company seen from the side: a lobby, an office, a server closet, and a packing line">${scene}${H.map(([k, , , name], i) => { const b = box[k]; return `<g class="hot" role="button" tabindex="0" data-i="${i}" aria-label="${esc(name + (says[k] || ''))}"><rect class="ring" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="10" style="fill:transparent;stroke:transparent;stroke-width:3"/>${items[k]}<g class="flag" aria-hidden="true"></g></g>`; }).join('')}</svg>` });
          const pick = g => {
            const i = +g.dataset.i, [k, , , name, vec, how, fix] = H[i], b = box[k];
            if (!found.has(i)) { found.add(i); g.querySelector('.flag').innerHTML = NUM(b[0], b[1], found.size); g.setAttribute('aria-label', `${found.size}. ${name}${says[k] || ''}, found`); }
            svg.querySelectorAll('.ring').forEach(x => { x.style.stroke = 'transparent'; }); g.querySelector('.ring').style.stroke = 'var(--line)';
            fill(note, h('div', { class: 'box' }, h('h4', {}, name), h('p', {}, h('strong', {}, vec + '. '), how), h('p', { style: 'margin-top:8px' }, h('strong', {}, 'Fix: '), fix)));
            draw(); if (found.size === H.length) done('You found all ten ways in.');
          };
          svg.querySelectorAll('.hot').forEach(g => { g.addEventListener('click', () => pick(g)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(g); } }); });
          draw();
          const giveUp = h('button', { class: 'btn small alt', type: 'button', style: 'margin-top:14px', onclick: () => { const g = [...svg.querySelectorAll('.hot')].find(x => !found.has(+x.dataset.i)); if (g) pick(g); } }, 'Show me one I missed');
          return h('div', { class: 'panel' }, tally, svg, note, giveUp);
        }
      },
      {
        kind: 'sort', title: 'Name the vector', n: 10,
        ask: [{ label: 'How did the attacker reach the victim?', opts: ['Message', 'Image', 'Attachment', 'Browser', 'Remote access', 'Supply chain', 'Human', 'External media', 'IoT or OT', 'Signal'] }],
        cards: [
          ['A text says your package is held and gives a link to pay a fee.', 'Message', 'Phishing by text is smishing, a message-based attack.'],
          ['A sticker with a QR code is placed over the real one on a parking meter.', 'Image', 'The code is an image that hides a harmful link.'],
          ['A PDF attached to a job application contains an exploit.', 'Attachment', 'The harmful part arrives inside a file.'],
          ['A popular coupon extension is sold to a new owner, who makes it record everything users type.', 'Browser', 'Extensions run inside the browser and can read pages.'],
          ['Attackers guess a weak password on a server whose remote desktop faces the internet.', 'Remote access', 'Exposed RDP with weak passwords is a common way in for ransomware.'],
          ['A software update from a trusted vendor contains a back door.', 'Supply chain', 'The attacker compromised the vendor and used its trust.'],
          ['Someone in a delivery uniform asks an employee to hold the door.', 'Human', 'The attacker is using impersonation and politeness.'],
          ['A gift-wrapped USB drive arrives by mail and starts typing commands when it is plugged in.', 'External media', 'It poses as a keyboard. This is a keystroke injection device.'],
          ['A smart thermostat with its factory password becomes the first foothold on the network.', 'IoT or OT', 'Small connected devices often keep default passwords.'],
          ['A thief records a key fob\'s radio signal and plays it back to open a car.', 'Signal', 'This is a radio replay attack.'],
          ['A web script on a checkout page copies card numbers as shoppers type them.', 'Browser', 'JavaScript runs in the shopper\'s browser and skims the form.'],
          ['An attacker signs in to 30 small businesses using their shared IT provider\'s management tool.', 'Supply chain', 'A managed service provider\'s access reaches all of its clients.'],
          ['A caller says they are from the help desk and asks for your code.', 'Human', 'Impersonation works on trust. No technical flaw is needed.'],
          ['A nearby stranger pulls contacts from a phone over Bluetooth.', 'Signal', 'Stealing data over Bluetooth is bluesnarfing.']
        ]
      }
    ]
  },
  terms: [
    ['Threat vector', 'The path an attacker uses to reach a target.'],
    ['Attack surface', 'All the possible ways in, added together.'],
    ['Smishing', 'Phishing by text message.'],
    ['Quishing', 'Phishing with a QR code that hides a harmful link.'],
    ['Macro', 'A small program inside an Office document that can run harmful code if enabled.'],
    ['Session token', 'Proof that you already signed in. Anyone who steals it can skip the password and MFA.'],
    ['Living off the land', 'Attacking with tools already on the system, such as PowerShell, so there is no malware file to find.'],
    ['Supply chain attack', 'Compromising a trusted vendor to reach its customers.'],
    ['Managed service provider (MSP)', 'A company that runs IT for many clients, often with remote control of their systems.'],
    ['Watering hole', 'Infecting a website that the target group already visits.'],
    ['Access vestibule', 'A small room with two doors where only one opens at a time.'],
    ['Operational technology (OT)', 'Computers that control physical processes such as power, water, and factory lines.'],
    ['Bluesnarfing', 'Stealing data from a device over Bluetooth.'],
    ['Bluejacking', 'Sending unwanted messages over Bluetooth.'],
    ['Replay attack', 'Recording a valid signal or message and sending it again.']
  ],
  quiz: [
    {
      q: 'Engineers from several aerospace firms all visit the same online parts forum. Attackers plant malware on that forum and wait. What is this called?',
      a: ['Watering hole', 'Smishing', 'Bluejacking', 'Tailgating'],
      why: 'The attacker infects a place the target group already goes. Smishing would send each victim a text message.'
    },
    {
      q: 'An attacker signs in as a user without ever knowing the password or receiving the MFA code. What was most likely stolen?',
      a: ['A session token', 'A password hint', 'A public key', 'A CVE number'],
      why: 'A session token proves that sign-in already happened. Whoever holds it is treated as signed in, so password and MFA checks are skipped.'
    },
    {
      q: 'Security finds that an attacker used only PowerShell and built-in administrator tools. Antivirus found nothing. What is the best way to catch this kind of attack?',
      a: ['Watch for unusual behavior on endpoints', 'Compare files with a list of known malware', 'Block all email attachments', 'Scan for open Wi-Fi networks'],
      why: 'This is living off the land. There is no harmful file to match, so detection depends on behavior, such as an office worker\'s computer running admin commands at night.'
    },
    {
      q: 'Attackers break into an IT provider and use its remote management tool to install ransomware at 60 client companies. For the clients, which vector is this?',
      a: ['Supply chain', 'Attachment-based', 'Watering hole', 'Signal-based'],
      why: 'The attack rode in on a trusted partner\'s access. The clients did not open a file or visit a bad site.'
    },
    {
      q: 'A water treatment plant finds a flaw in a 15-year-old pump controller. Why might the plant isolate it rather than patch it right away?',
      a: ['Downtime could be dangerous, and old controllers may not accept patches', 'Patches are made only for office computers, never for controllers', 'Isolating the controller removes the flaw from its software for good', 'Keeping pump settings secret matters more than keeping pumps running'],
      why: 'In OT, availability and safety come first. Isolating the controller lowers the risk without stopping the pumps. The flaw itself is still there.'
    },
    {
      q: 'Why do attackers like to put phishing links inside QR codes?',
      a: ['People cannot read the address before scanning, and email filters may miss it', 'QR codes can hold much more malware than an ordinary attached file', 'Phones cannot run security software, so every scan is an infection', 'Scanning a QR code turns off multifactor authentication on the phone'],
      why: 'The code hides the address from both the person and many text-based filters. It also moves the victim from a protected work computer to a personal phone.'
    }
  ],
  exam: [
    {
      q: 'Employees report a page that says "Verify you are human" and tells them to press a key combination and paste text into a system window. What is happening?',
      a: ['The page is tricking users into running a harmful command', 'The site is using a newer and much stronger kind of CAPTCHA', 'The browser is updating its certificate before it continues', 'The company\'s web filter is testing whether they are human'],
      why: 'Real CAPTCHA checks never ask you to run commands. The pasted text is a command that downloads malware, and the victim runs it for the attacker.'
    },
    {
      q: 'A company wants to reduce its attack surface this week without buying anything. Which action does that best?',
      a: ['Turn off a remote desktop service that nobody uses anymore', 'Write a detailed report about last year\'s security incidents', 'Ask the insurance company for a policy with better coverage', 'Add a second person to the help desk on weekday mornings'],
      why: 'Removing an unused way in shrinks the attack surface right away. The other choices do not remove a path.'
    },
    {
      q: 'Several hotel guests say their phones received strange pop-up messages over Bluetooth. No data was taken. What is the name for this?',
      a: ['Bluejacking', 'Bluesnarfing', 'NFC skimming', 'RF jamming'],
      why: 'Bluejacking sends unwanted messages. Bluesnarfing steals data. Jamming would block signals instead of sending messages.'
    },
    {
      q: 'Match each defense to the vector it addresses best.',
      match: [['Block macros in files from the internet', 'Attachment-based'], ['Put cameras on their own network segment', 'IoT-based'], ['Require vendors to connect with MFA and limited hours', 'Supply chain-based'], ['Disable autorun and unknown devices', 'External media-based']],
      extra: ['Signal-based'],
      why: 'Each control closes one path: macros arrive in attachments, cameras are IoT devices, vendor access is the supply chain, and autorun matters for USB drives.'
    },
    {
      q: 'An attacker with a cheap reader stands close to an employee in an elevator and later opens the office door with a copy of the employee\'s badge. What should the company change **first**?',
      a: ['Use encrypted badges, and add a PIN at sensitive doors', 'Make employees use longer passwords on their computers', 'Install antivirus software on the door controllers', 'Tell employees to turn off Bluetooth on their phones'],
      why: 'The badge was cloned because it gave up its number to any reader. Encrypted badges resist copying, and a PIN or biometric means that the badge alone is not enough.'
    }
  ]
});
