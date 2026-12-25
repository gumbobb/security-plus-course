lesson({
  id: '4.2',
  title: 'Asset management',
  short: 'Asset management',
  objective: 'Explain the security implications of proper hardware, software, and data asset management.',
  mins: 11,
  big: 'You cannot protect what you do not know you have. Asset management follows every laptop, program, and set of data from the day someone plans to buy it until the day it is destroyed. Skip a step, and it turns into a forgotten way in.',
  goals: [
    'Put the five stages of an asset\'s life in order',
    'Explain why every asset needs an owner',
    'Spot rogue and missing devices by comparing the list with reality',
    'Choose the right way to wipe or destroy a drive'
  ],
  read: `
## From plan to shredder

[[fig:cycle]]

: 1. Planning | Decide what you need and what security it must support, *before* anyone shops. Does it allow encryption? How long will it get updates?
: 2. Acquisition | Buy from approved, trusted sellers. Put security requirements in the contract. Check that the equipment is genuine, down to small plug-in network modules (**SFP**, or the older **GBIC**), which are sometimes counterfeit. Check that support will not end next year.
: 3. Assignment | Give it a tag and a named **owner**. Record its location and what kind of data it holds. The master list is often called a **CMDB** (configuration management database).
: 4. Monitoring | Keep the list true. Discovery scans find new devices, agents report in, and audits compare the list with reality.
: 5. Disposal | Take it off the list, turn off its accounts and certificates, keep any data the law requires, wipe or destroy the storage, and keep proof.

This applies to cloud servers, software licenses, and sets of data just as much as to laptops.

:::tip Exam tip
**Ownership** is a favorite answer. If nobody is named as the owner, nobody patches the device, nobody answers the alert, and nobody notices when it disappears.
:::

## Compare the list with reality

[[fig:compare]]

Two differences matter. A device on the network that is **not on the list** may be rogue. A device on the list that **stops reporting** may be lost, stolen, broken, or hiding an attacker who turned off its security agent.

## Getting rid of things safely

Deleting a file removes only its name from the index. The data stays on the drive until something writes over it. Proper disposal is called **sanitization**.

| Method | How it works | Works on | Can you reuse it? |
|---|---|---|---|
| **Overwriting** | Writes new data over every part | Hard drives. Less reliable on SSDs | Yes |
| **Secure erase** | A command built into the drive | SSDs and hard drives | Yes |
| **Crypto erase** | Destroys the encryption key, leaving only scrambled data | Self-encrypting drives, phones | Yes |
| **Degaussing** | A powerful magnet | Hard drives and tape. **Not SSDs** | No |
| **Physical destruction** | Shred, drill, crush, or burn | Everything | No |

NIST SP 800-88 groups these into three levels: **Clear**, **Purge**, and **Destroy**.

:::mix Easy to mix up
**Degaussing does nothing to an SSD.** SSDs store data as electrical charge in chips, not as magnetism. For SSDs, use secure erase, crypto erase, or a shredder.
:::

**Certification** is the last step. A certificate of destruction lists the serial numbers, the method, and the date. It is your proof for an auditor.

[[fig:choose]]

:::case A bargain laptop
An office sells 30 old laptops online. Somebody "deleted everything" first. The buyer runs a free recovery tool and finds tax records. Nobody hacked anything. A skipped step at the end of the asset's life became a reportable data breach.
:::

:::why Why this matters
Unknown assets are never patched, never watched, and never backed up. Many breaches begin on a forgotten server, an old VPN box, or a test cloud machine that nobody remembered.
:::
`,
  figs: [
    {
      id: 'cycle', title: 'The life of an asset',
      cap: 'Security has a job at every stage, not only in the middle.',
      svg: (() => {
        let o = PATH('M66 62 H 616', { s: 'line', w: 12 });
        [['Plan', 'what do we need, and what must it support?'], ['Acquire', 'buy genuine, from trusted sellers'], ['Assign', 'tag it, name an owner, record it'], ['Monitor', 'scan, patch, and check the list'], ['Dispose', 'wipe or destroy, keep proof']].forEach(([t, d], i) => { const x = 68 + i * 137; o += C(x, 62, 27, 'line', i + 1, { z: 20, stroke: 'var(--soft)', sw: 5 }) + T(x, 114, t, { w: 750, z: 17.5 }) + T(x, 140, d, { z: 15, c: 'ink2', width: 126 }); });
        o += A([[616, 34], [616, 14], [68, 14], [68, 30]], { c: 'ink2', dash: true }) + B(262, 2, 160, 26, 'then replace it', 'plain', { z: 14.5, w: 500 }).replace('fill:none', 'fill:var(--soft)');
        return SVG(684, 212, 'Five stages: plan, acquire, assign, monitor, and dispose. Then the cycle starts again.', o);
      })(),
      how: [
        'Read from left to right. Each stage has its own security task.',
        'Most of an asset\'s life is spent in stage 4, which is why keeping the list accurate matters so much.',
        'Stage 5 is the one people rush. It is also where old data leaks.'
      ],
      check: ['A company buys 200 cameras and learns that they can never be updated. Which stage was skipped?', 'Planning. "How long will it get security updates?" should be asked before anything is bought.']
    },
    {
      id: 'compare', title: 'The list and the real network',
      cap: 'An inventory is useful only if you check it against reality.',
      svg: (() => {
        const rows = [['Laptop 0114', 1, 1, 'Fine', 'good'], ['Printer 0032', 1, 1, 'Fine', 'good'], ['Server 0007', 1, 0, 'Missing. Lost, broken, or hiding?', 'bad'], ['Unknown device', 0, 1, 'Not on the list. Rogue?', 'bad']];
        let o = T(180, 18, 'On our list', { w: 750, z: 16 }) + T(330, 18, 'On the network', { w: 750, z: 16 });
        rows.forEach(([n, a, b, s, k], i) => { const y = 36 + i * 52; o += T(4, y + 22, n, { a: 'start', z: 15.5, w: 600, v: 'mid' }) + B(130, y, 100, 44, a ? 'Yes' : 'No', a ? 'tint' : 'bad', { z: 16 }) + B(280, y, 100, 44, b ? 'Yes' : 'No', b ? 'tint' : 'bad', { z: 16 }) + A([[384, y + 22], [414, y + 22]], { c: 'ink', h: 10 }) + B(418, y, 258, 44, s, k, { z: 15.5, w: 600 }); });
        return SVG(680, 246, 'A comparison. A laptop and a printer appear in both. A server is on the list but not on the network. An unknown device is on the network but not on the list.', o);
      })(),
      how: [
        'The first column is what the records say. The second is what a scan of the network finds.',
        'Two "Yes" answers are fine.',
        'Yes and No: something that should be there has gone silent. Find out why.',
        'No and Yes: something is there that nobody approved. Find out what it is.'
      ],
      check: ['Which row is **shadow IT** most likely to appear in?', 'The last one. Shadow IT is in use but was never recorded, so it is on the network and not on the list.']
    },
    {
      id: 'choose', title: 'Which way to wipe a drive',
      svg: (() => {
        let o = B(236, 4, 212, 58, 'Will anyone use the drive again?', 'line', { z: 16 }) + A([[234, 34], [112, 34], [112, 88]], { c: 'ink' }) + T(170, 20, 'No', { w: 750, z: 16 }) + A([[450, 34], [540, 34], [540, 88]], { c: 'ink' }) + T(500, 20, 'Yes', { w: 750, z: 16 });
        o += B(4, 92, 216, 92, 'Destroy it\nShred, crush, or burn. Best for the most sensitive data.', 'bad', { z: 17, s: 15 });
        o += B(434, 92, 212, 58, 'What kind of drive is it?', 'line', { z: 16 }) + A([[470, 152], [390, 192]], { c: 'ink' }) + A([[600, 152], [600, 192]], { c: 'ink' });
        o += B(284, 196, 190, 92, 'Hard drive\nOverwrite it, or use secure erase', 'tint', { z: 17, s: 15 }) + B(490, 196, 190, 92, 'SSD or phone\nSecure erase or crypto erase', 'tint', { z: 17, s: 15 });
        o += B(4, 204, 216, 84, 'Then get proof\nserial number, method, date', 'good', { z: 17, s: 15 }) + A([[112, 186], [112, 200]], { c: 'ink', h: 10 }) + A([[282, 246], [224, 246]], { c: 'ink' }) + A([[585, 290], [585, 312], [112, 312], [112, 292]], { c: 'ink' });
        return SVG(684, 318, 'If nobody will reuse the drive, destroy it. If it will be reused, overwrite or secure erase a hard drive, and secure erase or crypto erase an SSD or phone. Then get proof.', o);
      })(),
      how: [
        'Start with the question at the top.',
        'If the drive will not be used again, destroying it is the surest choice.',
        'If it will be, the type of drive decides the method. SSDs spread data around, so simple overwriting can miss some of it.',
        'Every path ends at the green box. Proof protects you later.'
      ],
      check: ['A technician runs an SSD full of patient data through a degausser and throws it away. What went wrong?', 'The magnet did nothing. The patient data is still on the SSD. It should have been crypto erased or shredded.']
    }
  ],
  videos: ['BJ2UMB4a04g'],
  watchFor: [
    'Why the purchasing process is part of security',
    'What an asset tag connects to',
    'The difference between wiping and destroying',
    'What a certificate of destruction proves'
  ],
  activity: {
    title: 'Audit the assets',
    intro: 'Compare the official list with a real scan, then decide how each old drive should leave the building.',
    parts: [
      {
        kind: 'custom', title: 'Find what does not match',
        intro: 'This is the official inventory.',
        render(done) {
          return h('div', {},
            h('pre', { class: 'log', tabindex: '0' }, 'TAG    DEVICE               OWNER        SUPPORT ENDS\n0114   Laptop, sales        M. Rivera    2029\n0115   Laptop, sales        T. Okafor    2029\n0032   Printer, 2nd floor   Facilities   2028\n0007   Server, payroll      (none)       2030\n0051   Server, file share   IT           2025\n0088   Tablet, lobby        Front desk   2028'),
            h('p', { class: 'intro' }, 'This is what the network scan found on December 1, 2026. Select every line that needs follow-up.'),
            KINDS.spot({
              lines: [
                ['0114  Laptop, sales. Agent reporting. Disk encrypted.'],
                ['0115  Laptop, sales. No contact for 41 days.', 'It is on the list but has gone silent. It may be lost or stolen, or its security agent may be off.'],
                ['0032  Printer, 2nd floor. Online.'],
                ['0007  Server, payroll. Online. Owner field is blank.', 'With no owner, nobody is responsible for patching a server that holds payroll data.'],
                ['0051  Server, file share. Online. Vendor support ended in 2025.', 'There will be no more security patches. Replace it or isolate it.'],
                ['0088  Tablet, lobby. Agent reporting.'],
                ['????  Unknown device, name "wifi-extender-home".', 'It is on the network but not on the list. This looks like a rogue device from someone\'s home.'],
                ['????  Virtual server "test-delete-me", created 3 years ago.', 'A forgotten test machine. This is VM sprawl: no owner, no patches, no monitoring.']
              ],
              why: 'The scan found five problems, and none of them needed a hacker. That is the value of comparing the list with reality on a schedule.'
            }, done));
        }
      },
      {
        kind: 'sort', title: 'How should it leave?', n: 8,
        ask: [{ label: 'Best method', opts: ['Overwrite', 'Crypto erase', 'Degauss', 'Physical destruction'] }],
        cards: [
          ['A magnetic hard drive from a library catalog computer will be donated to a school.', 'Overwrite', 'Low-risk data on a hard drive that will be reused. Overwriting is enough.'],
          ['Fifty self-encrypting SSDs must be ready for reuse tonight.', 'Crypto erase', 'Destroying the key takes seconds and leaves only scrambled data.'],
          ['A hard drive held top secret files.', 'Physical destruction', 'The most sensitive data calls for the most certain method.'],
          ['An SSD with patient records is broken and will not turn on.', 'Physical destruction', 'You cannot send an erase command to a dead drive, so shred it.'],
          ['Three hundred old magnetic backup tapes must be erased quickly in bulk, and will never be used again.', 'Degauss', 'A strong magnet clears magnetic tape in seconds.'],
          ['An encrypted company phone will be given to a new employee.', 'Crypto erase', 'A factory reset on an encrypted phone destroys the key.'],
          ['A leased laptop with an encrypted SSD goes back to the leasing company.', 'Crypto erase', 'The drive must still work, and overwriting is less reliable on an SSD.'],
          ['A box of unlabeled USB sticks from the finance office is no longer needed.', 'Physical destruction', 'They are cheap, may hold anything, and use flash memory, so a magnet would do nothing.'],
          ['Old desktop hard drives with public brochures will be reused in a training lab.', 'Overwrite', 'This is a simple, effective choice for a hard drive that stays in use.']
        ]
      },
      {
        kind: 'order', title: 'Retire a server',
        intro: 'A server that stores customer contracts is being replaced. Put the steps in order.',
        items: [
          ['Confirm that the data has moved and that required records are kept', 'You cannot undo the next steps'],
          ['Turn off its accounts, certificates, and network access', 'Nothing should trust it any longer'],
          ['Sanitize or destroy the drives', 'Use a method that fits the type of drive'],
          ['Get a certificate of destruction', 'Serial numbers, method, and date'],
          ['Update the inventory to show that it is retired', 'The list matches reality again']
        ],
        why: 'Check for data you must keep first, because destruction is final. Close the record last, once you have the proof to attach to it.'
      }
    ]
  },
  terms: [
    ['Asset owner', 'The named person who answers for an asset.'],
    ['CMDB', 'Configuration management database: the master list of assets and how they connect.'],
    ['Discovery scan', 'A scan that finds which devices are really on the network.'],
    ['Rogue device', 'A device on the network that nobody approved.'],
    ['Sanitization', 'Removing data from storage so that it cannot be recovered.'],
    ['Overwriting', 'Writing new data over old data. Good for hard drives.'],
    ['Crypto erase', 'Destroying the encryption key so the data stays scrambled forever.'],
    ['Degaussing', 'Erasing magnetic storage with a strong magnet. Does not work on SSDs.'],
    ['Certificate of destruction', 'Proof of what was destroyed, how, and when.'],
    ['NIST SP 800-88', 'The guide to wiping storage: Clear, Purge, and Destroy.']
  ],
  quiz: [
    {
      q: 'A server was hacked through a two-year-old flaw. The security team did not know that the server existed. What failed **first**?',
      a: ['Asset inventory', 'The firewall rules', 'Password length', 'Data classification'],
      why: 'A device that nobody knows about never gets patched or watched. Finding and recording assets comes before every other protection.'
    },
    {
      q: 'Which method will **not** remove data from an SSD?',
      a: ['Degaussing', 'Crypto erase', 'Shredding', 'Secure erase'],
      why: 'SSDs do not store data magnetically, so a magnet does nothing. The other three all work.'
    },
    {
      q: 'Why should each asset have a named owner?',
      a: ['So that someone is responsible for patching and protecting it', 'So that the owner may take it home at the end of each day', 'So that it costs less to insure and to replace each year', 'So that only people who work in IT are allowed to use it'],
      why: 'Without an owner, everyone assumes that someone else is taking care of it.'
    },
    {
      q: 'An auditor asks for proof that 40 old drives were destroyed. What should you show?',
      a: ['A certificate of destruction with serial numbers', 'An email that says the drives were thrown away', 'The receipt from the day the drives were bought', 'A photo of the shelf where they used to sit'],
      why: 'A certificate lists each serial number, the method, and the date. It ties the proof to the actual drives.'
    },
    {
      q: 'A laptop on the inventory has not checked in for six weeks. What is the **best** next step?',
      a: ['Contact its owner and investigate whether it is lost or stolen', 'Delete it from the list so that the inventory is accurate again', 'Leave it alone and look for it again during the next yearly audit', 'Order a replacement with the same name and reuse its asset tag'],
      why: 'A silent asset is a warning sign. If it is lost, you may need to wipe it from far away and report it.'
    },
    {
      q: 'At which stage should a company ask how long a product will receive security updates?',
      a: ['Planning, before it is bought', 'Monitoring', 'Disposal', 'After the first incident'],
      why: 'Security requirements belong in the plan and the contract. Afterward, you are stuck with what you bought.'
    }
  ],
  exam: [
    {
      q: 'A company sells used laptops. Employees deleted the files and emptied the recycle bin first. Why is the data still at risk?',
      a: ['Deleting removes the reference to a file, not the data itself', 'Deleted files are sent back to the company that made the laptop', 'Laptop drives are sealed, so there is no way to wipe them', 'The recycle bin keeps a second copy of every file forever'],
      why: 'The data stays on the drive until it is overwritten. Recovery tools can read it, so the drives must be sanitized.'
    },
    {
      q: 'Which action belongs to the **acquisition** stage?',
      a: ['Verifying that hardware is genuine and from an approved vendor', 'Running a discovery scan of the whole network every month', 'Issuing a certificate of destruction for each retired drive', 'Reassigning a wiped laptop to an employee who just started'],
      why: 'Buying is where counterfeit and tampered products can enter, so that is where they should be caught.'
    },
    {
      q: 'Hundreds of self-encrypting drives must be cleared quickly and then reused. Which method is **best**?',
      a: ['Crypto erase', 'Degaussing', 'Incineration', 'Deleting the files'],
      why: 'Destroying the encryption key makes all of the data unreadable in seconds, and the drives still work.'
    },
    {
      q: 'Match each asset problem with the control that addresses it.',
      match: [['Nobody patches the old web server', 'Assign an owner'], ['An unknown device joins the network', 'Discovery scans'], ['A sold phone still has company email on it', 'Sanitization before disposal'], ['A new product stops getting updates after six months', 'Planning requirements']],
      extra: ['Degaussing an SSD'],
      why: 'Each stage of the life cycle prevents a different problem.'
    }
  ]
});
