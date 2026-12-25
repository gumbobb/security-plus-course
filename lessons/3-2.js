lesson({
  id: '3.2',
  title: 'Managing security architecture',
  short: 'Managing architecture',
  objective: 'Given a scenario, apply concepts related to managing security architecture.',
  mins: 16,
  big: 'A secure network is laid out on purpose, like a hospital. Visitors reach the lobby, patients reach the wards, and only a few people reach the pharmacy. This stop covers the zones, where to put each guard, and how people get in from outside.',
  goals: [
    'Place firewalls, sensors, and servers in the right zone',
    'Choose between inline and passive, and between fail-open and fail-closed',
    'Explain full tunnel, split tunnel, and why Zero Trust access is replacing many VPNs',
    'Fix common account problems such as shared service passwords and privilege creep'
  ],
  read: `
## Zones: group systems by trust

A **security zone** is a part of the network where everything has a similar level of trust. Traffic must pass a control, usually a firewall, to get from one zone to another.

[[fig:zones]]

: Untrusted zone | The internet. Assume everything there may be hostile.
: Screened subnet | Also called a **DMZ**. It holds the servers the public must reach, such as the website. If one is hacked, the attacker is still outside the inner firewall.
: Internal zones | User computers, servers, and smart devices, each on its own VLAN.
: Management network | The most restricted zone. Administrators enter it through a **jump server**, one locked-down computer that is the only door in.

**Attack surface** is everything exposed: services, ports, accounts. Good architecture keeps it small. **Diversity** means using different vendors or technologies in different layers, so that one flaw does not open every door. It costs more and takes more skill to run.

## Where each guard stands

An **inline** device sits in the path of the traffic, so it can **block**. If it breaks, it can also stop everything. A **passive** device gets a copy of the traffic, so it can only **alert**.

[[fig:inline]]

:::mix Easy to mix up
**IDS** (intrusion *detection* system) is usually passive. It watches and warns. **IPS** (intrusion *prevention* system) is inline. It can stop the attack. Remember: the **P** is for "prevention," and prevention needs to be in the path.
:::

## When a device fails

: Fail-open | Traffic keeps flowing without inspection. This favors **availability**. It is fine for a filter that blocks game sites.
: Fail-closed | Traffic stops. This favors **security**. Choose it where nothing should pass without being checked, such as the firewall in front of payment data.

:::tip Exam tip
Doors follow the same idea, but **people come first**. Fire exits must always let people out, whatever that does to security.
:::

## Building Zero Trust

Stop 1.1 covered the idea: never trust, always verify. In practice, every request to open an application is checked three ways.

1. **The user.** Strong MFA, checked on every session and not just once at the front gate.
2. **The device.** Is it registered, patched, encrypted, and healthy?
3. **The application.** The person reaches that one application, not the whole network.

## Getting in from outside

A **VPN** (virtual private network) builds an encrypted tunnel across the internet. **Site-to-site** VPNs join two offices. **Remote access** VPNs connect one person. Require MFA, and patch VPN gateways fast, because attackers target them heavily.

[[fig:tunnel]]

**Tunneling** means wrapping one protocol inside another. IPsec, TLS, and SSH can all do it. IPsec has three helpers: **AH** proves that a packet was not changed, **ESP** also encrypts it, and **IKE** sets up the keys. Attackers tunnel too. For example, they hide stolen data inside DNS lookups.

[[fig:ztna]]

: Security Service Edge (SSE) | Security delivered from the cloud, so it protects people anywhere. It bundles a **secure web gateway** (filters web traffic), a **CASB** (watches and controls cloud app use), **ZTNA** (Zero Trust access to private apps), and a cloud firewall.
: SASE | SSE plus SD-WAN networking, sold together.
: Out-of-band management | A separate network or connection just for managing equipment. Administrators can still get in when the main network is down or under attack.
: File transfer | Replace plain FTP with **SFTP** (runs over SSH), **FTPS** (FTP with TLS), HTTPS, or a managed file transfer system that adds logging.
: End-to-end encrypted messaging | Only the sender and the receiver can read it, not even the company that runs the service. It is great for privacy. It also means the organization cannot inspect or archive messages, which some laws require.

:::mix Easy to mix up
**SFTP** is file transfer through **SSH**, port 22. **FTPS** is old FTP wrapped in **TLS**, ports 989 and 990. The S moves, and so does the technology.
:::

## Accounts that fit the design

: Group managed service account (gMSA) | A Windows account for a service. Active Directory creates a long random password, changes it automatically, and gives it only to approved servers. No person ever knows it.
: Separate administrator accounts | Admins use a normal account for email and the web, and a second account only for admin work. Phishing the first one does not hand over the second.
: Privilege creep | People change jobs and keep their old access "just in case." Over the years it adds up. Regular access reviews and role-based access clean it out.

:::case A flat network
A flat network has no zones. In one, a single infected laptop can reach the file servers, the cameras, and the backups. With zones, that laptop can reach a few approved services, and the attempt to go further shows up at the firewall. Same infection, very different week.
:::

:::why Why this matters
Most of the damage in a breach happens *after* the first computer is infected, when the attacker moves sideways. Architecture decides whether one infected laptop is a help desk ticket or a company-wide shutdown.
:::
`,
  figs: [
    {
      id: 'zones', title: 'A network with zones',
      cap: 'Trust rises from left to right. Every step between zones passes a control.',
      svg: (() => {
        let o = B(4, 96, 92, 86, 'Internet\nuntrusted', 'bad', { z: 16 });
        o += B(196, 34, 160, 214, '', 'tint') + T(276, 56, 'Screened subnet', { w: 750, z: 16 }) + B(210, 76, 132, 72, 'Reverse proxy\nwith a WAF', 'card') + B(210, 164, 132, 72, 'Web server\npublic site', 'card') + A([[276, 150], [276, 162]], { c: 'ink', h: 9 });
        o += B(460, 4, 216, 244, '', 'tint') + T(568, 24, 'Internal zones', { w: 750, z: 16 }) + B(474, 42, 188, 58, 'Users\nworkstations', 'card') + B(474, 110, 188, 58, 'Servers\ndatabases, files', 'card') + B(474, 178, 188, 58, 'Smart devices\ncameras, HVAC', 'card');
        o += A([[98, 139], [112, 139]], { c: 'ink', h: 9 }) + B(114, 104, 66, 70, 'Edge\nfirewall', 'line', { pad: 3 }) + A([[181, 139], [195, 139]], { c: 'ink', h: 9 });
        o += A([[357, 139], [371, 139]], { c: 'ink', h: 9 }) + B(373, 104, 70, 70, 'Inner\nfirewall', 'line', { pad: 3 }) + A([[444, 139], [458, 139]], { c: 'ink', h: 9 });
        o += B(4, 286, 672, 66, '', 'ghost') + T(20, 319, 'Management network', { a: 'start', w: 750, z: 16, v: 'mid' }) + B(204, 296, 150, 46, 'Jump server', 'line', { z: 16 }) + T(372, 319, 'the only door for administrators', { a: 'start', z: 15, c: 'ink2', v: 'mid' });
        o += A([[568, 284], [568, 252]], { c: 'ink2', dash: true }) + A([[276, 284], [276, 252]], { c: 'ink2', dash: true });
        return SVG(680, 358, 'The internet connects through an edge firewall to a screened subnet with a proxy and web server, then through an inner firewall to internal zones for users, servers, and smart devices. A separate management network with a jump server manages them.', o);
      })(),
      how: [
        'Start at the left. Anything from the internet meets the edge firewall first.',
        'The public may reach the screened subnet and nothing more. The proxy with a web application firewall (WAF) checks each request before it reaches the web server.',
        'To go further in, traffic must pass a second firewall.',
        'Inside, users, servers, and smart devices are kept apart, so a hacked camera cannot reach the database.',
        'The management network at the bottom is separate. Dashed arrows show administrators working on equipment through it.'
      ],
      check: ['An attacker takes over the public web server. What still stands between the attacker and the customer database?', 'The inner firewall, which should allow only the few connections the web server truly needs.']
    },
    {
      id: 'inline', title: 'Inline or passive',
      cap: 'To block an attack, a device has to stand in the road.',
      svg: (() => {
        let o = T(4, 16, 'Inline: an IPS or a firewall', { a: 'start', w: 750, z: 17 });
        o += B(4, 36, 116, 66, 'Traffic\nin', 'card') + A([[122, 69], [252, 69]], { c: 'ink', w: 4 }) + B(256, 30, 156, 78, 'IPS\ninspects and can block', 'line') + A([[414, 69], [548, 69]], { c: 'good', w: 4 }) + B(552, 36, 124, 66, 'Servers', 'good');
        o += T(480, 50, 'clean traffic', { z: 14.5, c: 'ink2' }) + T(334, 128, 'if it breaks, the road is cut', { z: 14.5, c: 'ink2' });
        o += T(4, 170, 'Passive: an IDS', { a: 'start', w: 750, z: 17 });
        o += B(4, 190, 116, 66, 'Traffic\nin', 'card') + A([[122, 223], [548, 223]], { c: 'ink', w: 4 }) + B(552, 190, 124, 66, 'Servers', 'card') + C(334, 223, 13, 'line') + T(334, 199, 'switch or tap makes a copy', { z: 14.5, c: 'ink2' });
        o += A([[334, 238], [334, 284]], { c: 'ink2', dash: true }) + B(256, 288, 156, 66, 'IDS\ncan only alert', 'tint') + A([[414, 321], [476, 321]], { c: 'bad' }) + B(480, 296, 196, 50, 'Alert to the analyst', 'bad', { z: 15.5 });
        return SVG(680, 360, 'An inline IPS sits in the traffic path and can block. A passive IDS receives a copy of the traffic and can only send an alert.', o);
      })(),
      how: [
        'In the top picture, all traffic has to go **through** the IPS. It can drop an attack before it arrives.',
        'In the bottom picture, traffic goes straight to the servers. The IDS sees a copy, so the attack has already arrived when the alert goes out.',
        'The price of blocking is risk to availability. The passive sensor can break and nobody notices a slowdown.'
      ],
      check: ['A factory cannot accept any chance of a security device stopping its control traffic, but wants to know about attacks. Which one?', 'A passive IDS. It sees a copy of the traffic and can never interrupt the real thing.']
    },
    {
      id: 'tunnel', title: 'Full tunnel and split tunnel',
      cap: 'The question is where your web browsing goes while you are on the VPN.',
      svg: (() => {
        const half = (y, title, full) => {
          let o = T(4, y + 14, title, { a: 'start', w: 750, z: 17 });
          o += B(4, y + 50, 116, 72, 'Laptop\nat a hotel', 'card') + B(278, y + 34, 150, 104, 'Company VPN\nfilters and logs', 'line') + A([[122, y + 86], [274, y + 86]], { c: 'line', w: 7 }) + T(198, y + 66, 'encrypted', { z: 14.5, c: 'ink2' });
          o += A([[430, y + 64], [536, y + 48]], { c: 'ink' }) + B(540, y + 22, 136, 50, 'Internal files', 'tint', { z: 15.5 });
          o += B(540, y + 104, 136, 50, 'Websites', 'card', { z: 15.5 });
          o += full ? A([[430, y + 108], [536, y + 126]], { c: 'ink' }) : A([[62, y + 124], [62, y + 164], [608, y + 164], [608, y + 157]], { c: 'bad', w: 3 }) + T(335, y + 184, 'goes straight out, not filtered by the company', { z: 14.5, w: 600, c: 'bad' });
          return o;
        };
        return SVG(680, 392, 'Full tunnel sends internal and web traffic through the company VPN. Split tunnel sends only internal traffic through it, and web traffic goes straight to the internet.', half(0, 'Full tunnel', true), half(196, 'Split tunnel', false));
      })(),
      how: [
        '**Full tunnel:** everything goes to the company first, even a visit to a news site. The company can filter and log it.',
        '**Split tunnel:** only company traffic uses the tunnel. Web traffic goes straight out from the hotel.',
        'Full gives more visibility and control. Split saves bandwidth and feels faster.'
      ],
      check: ['A company must inspect all web traffic from its laptops, wherever they are. Which setting?', 'Full tunnel, or a cloud secure web gateway that every laptop has to use.']
    },
    {
      id: 'ztna', title: 'A classic VPN and Zero Trust access',
      svg: (() => {
        const apps = ['Email', 'Files', 'Payroll', 'Backups', 'Cameras', 'Database'];
        const grid = (x, open) => apps.map((a, i) => B(x + (i % 2) * 94, 74 + Math.floor(i / 2) * 52, 86, 44, a, open(i) ? 'bad' : 'card', { z: 14.5, pad: 3, w: 600 })).join('');
        let o = B(4, 4, 328, 268, '', 'card') + T(168, 28, 'VPN: into the network', { w: 750, z: 17 }) + B(348, 4, 328, 268, '', 'card') + T(512, 28, 'ZTNA: into one app', { w: 750, z: 17 });
        o += PIC('computer', 44, 142, 'bad', 1.2) + T(44, 182, 'infected', { z: 14.5, c: 'bad', w: 650 }) + A([[76, 142], [116, 142]], { c: 'bad', w: 4 }) + B(120, 60, 200, 176, '', 'tint') + grid(130, () => true) + T(168, 254, 'one laptop can try everything', { z: 14.5, c: 'ink2' });
        o += PIC('computer', 388, 142, 'bad', 1.2) + T(388, 182, 'infected', { z: 14.5, c: 'bad', w: 650 }) + A([[420, 142], [462, 98]], { c: 'bad', w: 4 }) + grid(474, i => i === 0) + T(512, 254, 'only what this user is allowed', { z: 14.5, c: 'ink2' });
        return SVG(680, 278, 'With a VPN, an infected laptop can reach six systems on the network. With Zero Trust access, it can reach only email.', o);
      })(),
      how: [
        'Both pictures show the same infected laptop. Red boxes are what it can try to attack.',
        'A classic VPN places the laptop **on the network**, so it can knock on every door.',
        'Zero Trust network access (ZTNA) connects a user to **one application** after checking the user and the device. The rest stay invisible.'
      ],
      check: ['Does ZTNA stop the laptop from being infected?', 'No. It limits what the infection can reach. A healthy-device check may also refuse the laptop completely.']
    }
  ],
  videos: ['l64La1xYXL4', '7QuYupuic3Q', 'WlOslEy3ztg', 'uU3e_ntg-3g', 'jHVe_SoQ7q0'],
  watchFor: [
    'What goes into a screened subnet and what never should',
    'The jobs of a jump server and a proxy',
    'Fail-open and fail-closed',
    'What SD-WAN and SASE add for people who work from anywhere'
  ],
  activity: {
    title: 'Build the network',
    intro: 'Put every device where it can do its job, then decide what should happen when things break.',
    parts: [
      {
        kind: 'custom', title: 'Place the devices',
        intro: 'Select a device, then select an empty spot. When all seven are placed, test your network.',
        render(done) {
          const dev = { edge: 'Edge firewall', waf: 'Reverse proxy with WAF', web: 'Public web server', inner: 'Inner firewall', db: 'Customer database', ids: 'IDS sensor', jump: 'Jump server' };
          const spots = [
            { k: 'edge', hint: 'The first thing internet traffic meets' },
            { zone: 'Screened subnet: the public may reach this zone', k: 'waf', hint: 'Checks each web request first' },
            { zone: 1, k: 'web', hint: 'Shows pages to the public' },
            { k: 'inner', hint: 'Guards the way inside' },
            { zone: 'Internal servers: no direct path from the internet', k: 'db', hint: 'Holds the most sensitive records' },
            { zone: 1, k: 'ids', hint: 'Gets a copy of the traffic and can only alert' },
            { zone: 'Management network: administrators only', k: 'jump', hint: 'The single door for administrators' }
          ];
          const wrong = {
            db: { waf: 1, web: 'The customer database is now in the zone that the public can reach. One flaw and it is gone.', edge: 1 },
            web: { db: 'The public web server is inside. Everyone on the internet now needs a path into your internal zone.' },
            ids: { edge: 'An IDS only gets a copy of traffic. In this spot nothing is blocking anything.', inner: 'An IDS can only alert. Nothing is guarding the way inside.' },
            jump: { edge: 'A jump server is the door for administrators. It should not face the whole internet.' }
          };
          const at = spots.map(() => null); let hold = null, tested = false;
          const tray = h('div', { class: 'chips', role: 'group', 'aria-label': 'Devices' }), board = h('div', { class: 'netb' }), res = h('div', { class: 'res' });
          const test = h('button', { class: 'btn', type: 'button', onclick: () => {
            tested = true; const bad = spots.map((s, i) => i).filter(i => at[i] !== spots[i].k); draw();
            fill(res, bad.length ? h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, `${7 - bad.length} of 7 in a good spot`), h('ul', { class: 'plain' }, bad.slice(0, 3).map(i => h('li', {}, typeof (wrong[at[i]] || {})[spots[i].k] === 'string' ? wrong[at[i]][spots[i].k] : `${dev[at[i]]} does not fit "${spots[i].hint.toLowerCase()}."`))), h('p', {}, 'Select a placed device to pick it up again.'))
              : verdict(true, h('p', {}, 'Public traffic is checked twice before it reaches a web server, the database has no path from the internet, and administrators have one guarded door.')));
            if (!bad.length) done('All seven devices are where they belong.');
          } }, 'Test the network');
          const place = i => {
            if (hold == null) { if (at[i]) { hold = at[i]; at[i] = null; } else return; }
            else { const old = at[i]; at[i] = hold; hold = old; }
            tested = false; fill(res); draw();
          };
          function draw() {
            fill(tray, Object.entries(dev).filter(([k]) => !at.includes(k)).map(([k, t]) => h('button', { class: 'chip', type: 'button', 'aria-pressed': String(hold === k), onclick: () => { hold = hold === k ? null : k; draw(); } }, t)));
            if (!tray.firstChild) tray.append(h('p', { class: 'muted' }, 'Every device is placed.'));
            const btn = i => { const s = spots[i], d = at[i]; return h('button', { type: 'button', class: 'slot' + (d ? ' full' : '') + (tested ? (d === s.k ? ' ok' : ' no') : ''), onclick: () => { place(i); const b = board.querySelectorAll('.slot')[i]; if (b) b.focus({ preventScroll: true }); } }, h('b', {}, d ? dev[d] : 'Empty spot'), h('small', {}, s.hint)); };
            const out = [h('div', { class: 'netend' }, 'Internet')]; let zone = null;
            spots.forEach((s, i) => {
              if (typeof s.zone === 'string') { zone = h('div', { class: 'netzone' }, h('span', {}, s.zone), h('div', { class: 'netrow' }, btn(i))); out.push(zone); }
              else if (s.zone) zone.lastChild.append(btn(i));
              else out.push(btn(i));
            });
            fill(board, out); test.disabled = at.some(x => !x);
          }
          draw();
          return h('div', { class: 'panel' }, tray, board, test, res);
        }
      },
      {
        kind: 'sort', title: 'Open or closed?',
        ask: [{ label: 'If it fails, it should:', opts: ['Fail open', 'Fail closed'] }],
        cards: [
          ['The firewall in front of a credit card system', 'Fail closed', 'Better to stop payments for an hour than to let traffic in unchecked.'],
          ['The electronic lock on a fire exit', 'Fail open', 'Life safety comes first. People must be able to get out.'],
          ['A filter that keeps office staff off gaming sites', 'Fail open', 'If it breaks, someone may play a game. That is not worth cutting off the internet.'],
          ['The server that checks sign-ins for the VPN', 'Fail closed', 'If nobody can be verified, nobody should get in.'],
          ['An inline monitoring device on a hospital\'s heart monitor network', 'Fail open', 'Losing the heart monitors could cost a life, so availability wins.'],
          ['An inline scanner that checks files before they enter a classified network', 'Fail closed', 'Nothing should pass without being inspected.']
        ]
      },
      {
        kind: 'match', title: 'Match the problem to the fix',
        pairs: [
          ['A service account has used the same shared password for six years', 'Group managed service account (gMSA)'],
          ['The network is down, and nobody can reach the router to fix it', 'Out-of-band management'],
          ['Payroll files are sent with plain FTP', 'SFTP'],
          ['A contractor needs one internal app, not the whole network', 'ZTNA'],
          ['Staff upload company files to unapproved cloud apps', 'CASB'],
          ['A 12-year employee still has access from four old jobs', 'Access review'],
          ['The same firewall flaw would open both the outer and inner firewalls', 'Diversity']
        ]
      }
    ]
  },
  terms: [
    ['Security zone', 'A part of the network where systems have similar trust, with controls at its borders.'],
    ['Screened subnet (DMZ)', 'A zone for public-facing servers, between the internet and the internal network.'],
    ['Jump server', 'The one locked-down computer administrators must go through to reach sensitive systems.'],
    ['Inline', 'Sits in the traffic path and can block.'],
    ['Passive', 'Receives a copy of traffic and can only alert.'],
    ['Fail-open', 'On failure, traffic keeps flowing without inspection.'],
    ['Fail-closed', 'On failure, traffic stops.'],
    ['Full tunnel', 'All of a device\'s traffic goes through the VPN.'],
    ['Split tunnel', 'Only company traffic goes through the VPN. Web traffic goes direct.'],
    ['Out-of-band management', 'Managing equipment over a separate connection from normal traffic.'],
    ['ZTNA', 'Zero Trust network access: reach one approved application, not the network.'],
    ['CASB', 'Cloud access security broker: sees and controls how cloud apps are used.'],
    ['SSE', 'Security service edge: web gateway, CASB, ZTNA, and firewall delivered from the cloud.'],
    ['SASE', 'SSE combined with SD-WAN networking.'],
    ['gMSA', 'A Windows service account whose long password is managed and changed automatically.'],
    ['Privilege creep', 'Access that piles up as people change roles.']
  ],
  quiz: [
    {
      q: 'Where should a company\'s public website server be placed?',
      a: ['In the screened subnet', 'In the internal server zone', 'On the management network', 'On the same VLAN as user computers'],
      why: 'The public has to reach it, so it may be attacked. In the screened subnet, a takeover does not give direct access to internal systems.'
    },
    {
      q: 'A company wants a device that can **stop** an attack the moment it is recognized. What should it install?',
      a: ['An inline IPS', 'A passive IDS on a mirror port', 'A syslog server', 'A jump server'],
      why: 'Only a device in the traffic path can block. A passive IDS sees a copy, so it can only raise an alert.'
    },
    {
      q: 'Remote staff say video calls are slow because all of their web traffic goes through headquarters. The company changes the VPN so that only internal traffic uses the tunnel. What did it set up?',
      a: ['Split tunnel', 'Full tunnel', 'Site-to-site VPN', 'Out-of-band management'],
      why: 'A split tunnel sends web traffic straight out. It is faster, but the company no longer filters that traffic.'
    },
    {
      q: 'A fire alarm goes off and the power fails. What should the magnetic locks on the exits do?',
      a: ['Fail open so that people can leave', 'Fail closed to protect the building', 'Stay locked until security arrives', 'Lock only from the inside'],
      why: 'Safety of people comes before protection of property. Exits must always open.'
    },
    {
      q: 'Which change gives a remote user access to **one** application, only after checking the user and the health of the device?',
      a: ['Zero Trust network access (ZTNA)', 'A site-to-site VPN between two offices', 'A firewall rule that allows any source', 'Plain FTP with a shared password'],
      why: 'ZTNA grants access per application and per session. A classic VPN usually places the device on the network.'
    },
    {
      q: 'A database service runs with a password that five administrators know and nobody dares to change. What is the **best** fix on Windows?',
      a: ['A group managed service account', 'A longer shared password', 'Writing the password in the ticket system', 'Giving the service a domain administrator account'],
      why: 'Active Directory creates and changes a gMSA password by itself, and only approved servers can get it. No person knows it.'
    }
  ],
  exam: [
    {
      q: 'During a denial-of-service attack, administrators cannot reach the routers they need to reconfigure. What would have helped **most**?',
      a: ['Out-of-band management', 'A split tunnel VPN', 'A second web server', 'End-to-end encrypted messaging'],
      why: 'A separate management connection does not depend on the network that is under attack.'
    },
    {
      q: 'A company buys its outer firewall from one vendor and its inner firewall from another. Which principle is this, and what is the cost?',
      a: ['Diversity, and it adds complexity and training', 'Least privilege, and it slows down users', 'Fail-open, and it lowers availability', 'Split tunneling, and it lowers visibility'],
      why: 'One vendor\'s flaw will not open both layers. The team now has two products to learn and maintain.'
    },
    {
      q: 'Employees store company files in dozens of cloud apps. The security team wants to see which apps are used and block uploads of sensitive data. Which tool fits **best**?',
      a: ['CASB', 'Jump server', 'IDS', 'Load balancer'],
      why: 'A cloud access security broker gives visibility and control over the use of cloud applications.'
    },
    {
      q: 'Which **two** practices reduce the damage if an administrator falls for a phishing email?', n: 2,
      a: ['Using a separate account for administrator work', 'Allowing admin access only through a jump server with MFA', 'Giving every user local administrator rights', 'Placing the mail server on the management network'],
      why: 'The phished everyday account has no special rights, and the attacker would still have to get through the guarded door.'
    },
    {
      q: 'A lawyer wants messages that even the messaging company cannot read. A compliance officer objects. What is the officer\'s **most likely** reason?',
      a: ['The organization could not inspect or archive the messages', 'The messages would travel across the internet in plain text', 'The service would need a VPN connection on every phone', 'Encrypted messages cannot be sent from personal phones'],
      why: 'End-to-end encryption hides content from everyone but the two ends. That includes the employer, which may have a legal duty to keep records.'
    },
    {
      q: 'Match each device with the place where it belongs.',
      match: [['Web application firewall', 'In front of the web server'], ['IDS sensor', 'On a switch mirror port'], ['Jump server', 'At the edge of the management zone'], ['Edge firewall', 'Between the internet and the screened subnet']],
      extra: ['On each user\'s phone'],
      why: 'Each device goes where it can see or stop the traffic it is responsible for.'
    }
  ]
});
