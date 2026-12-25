lesson({
  id: '3.4',
  title: 'Resilience and recovery',
  short: 'Resilience and recovery',
  objective: 'Explain the importance of resilience and recovery in security architecture.',
  mins: 17,
  big: 'Disks die, power fails, storms hit, and ransomware locks files. Resilience keeps you running through trouble. Recovery brings you back after it. Both have to be planned, measured, and practiced before the bad day.',
  goals: [
    'Use RTO, RPO, MTTR, and MTBF correctly',
    'Choose a hot, warm, or cold site',
    'Work out which backups you need for a restore',
    'Explain why RAID is not a backup and why backups should be immutable'
  ],
  read: `
## Four numbers that run recovery

[[fig:rporto]]

: RPO | Recovery point objective. **How much data can we afford to lose?** An RPO of 1 hour means copying data at least every hour.
: RTO | Recovery time objective. **How long can we be down?** An RTO of 4 hours means the whole recovery must finish within 4 hours.
: MTTR | Mean time to repair. How long a fix takes on average. Lower is better.
: MTBF | Mean time between failures. How long something runs, on average, before it breaks. Higher is better.

:::mix Easy to mix up
**RPO looks back** from the disaster to your last good copy. **RTO looks forward** to when you are running again. RTO and RPO are goals that the business sets. MTTR and MTBF are measurements of what really happens.
:::

## A second place to work

| Site | What is ready | Time to switch | Cost |
|---|---|---|---|
| **Hot** | Everything, running, with current data | Minutes to hours | Highest |
| **Warm** | Equipment and network, but data must be restored | Hours to days | Medium |
| **Cold** | A room with power and cooling | Days to weeks | Lowest |

Put the second site far enough away that the same storm or power failure cannot hit both. That is **geographic dispersion**. A second cloud region can do the job without another building.

**Platform diversity** means not running everything on one vendor's product. Then one bad update cannot take it all down.

## Keep running through a failure

A **single point of failure** is one part that stops everything when it breaks. Redundancy removes it.

[[fig:ha]]

: Load balancing | Several servers share the work. All are active. If one fails, the rest carry on.
: Clustering | Several servers act as one. Often one is active and another waits, ready to take over. That switch is called **failover**.
: Autoscaling | The cloud adds servers when demand rises and removes them when it falls.
: High availability | A design goal, counted in "nines." Five nines (99.999%) allows about five minutes of downtime a year.

## Power

: UPS | An uninterruptible power supply. Batteries that take over **instantly**, for minutes.
: Generator | Long-term power for hours or days. It needs a little time to start, and the UPS covers that gap.
: Redundant power supply (RPS) | Two power supplies in one server, best on separate circuits. Important servers have two network cards (NICs) for the same reason.
: Surge protector | Shields equipment from voltage spikes such as lightning.

## Disks: RAID

RAID combines disks so that one can fail without losing data.

[[fig:raid]]

**RAID 6** is like RAID 5 with double parity. It needs at least four disks and survives **two** failures.

:::tip Exam tip
**RAID is not a backup.** Delete a file, or let ransomware encrypt it, and every disk faithfully copies the damage at once.
:::

## Backups

[[fig:backups]]

: Full | A copy of everything. Slowest to make, simplest to restore.
: Incremental | Only what changed since the **last backup of any kind**. Fast to make, slow to restore, because you need every piece.
: Differential | Everything changed since the **last full backup**. Grows each day, but a restore needs only two pieces.
: Snapshot | A picture of a virtual machine or disk at one moment. Quick to make and to roll back.
: Retention | How long to keep each backup. Long enough to catch a problem that was found late, but not longer than policy allows.
: Immutable backup | Cannot be changed or deleted for a set time, **even by an administrator**. This is the strongest answer to ransomware, which looks for backups first.

[[fig:rule321]]

Encrypt your backups. A stolen backup is a complete data breach.

## Practice before you need it

: Restoration testing | Actually restore files on a schedule. An untested backup is only a hope.
: Failover testing | Shut the main system off on purpose and confirm that the standby takes over.
: Simulation | People act out a realistic disaster, step by step, without touching real systems.
: Parallel processing | Run the recovery site beside the live one and compare the results.

**Disaster recovery (DR)** is the technical plan for bringing systems back. **Business continuity (BC)** is wider. It keeps the important work going meanwhile, with paper forms, phone trees, or a borrowed office. DR is one part of BC.

**Capacity planning** makes sure there are enough *people*, *technology*, and *infrastructure* for a normal day, for growth, and for a bad day.

:::case The night the backups went too
Attackers get into a small manufacturer on Friday night. Before they encrypt anything, they find the backup server with a stolen administrator password and delete every copy. The company had backups. It did not have a copy that an administrator *could not* delete. One immutable copy would have changed the whole weekend.
:::

:::why Why this matters
Organizations with tested, protected backups restore and move on. Those without them pay criminals, rebuild from nothing, or close. RTO and RPO turn "we need better backups" into numbers that leaders can understand and fund.
:::
`,
  figs: [
    {
      id: 'rporto', title: 'RPO looks back, RTO looks forward',
      cap: 'The company below lost four hours of work and was down for two.',
      svg: (() => {
        let o = PATH('M20 96 H 660', { s: 'ink2', w: 4 });
        o += PATH('M70 96 H 380', { s: 'bad', w: 14 }) + PATH('M380 96 H 560', { s: 'line', w: 14 });
        o += C(70, 96, 17, 'good') + C(380, 96, 21, 'bad') + PATH('M372 88 l16 16 M388 88 l-16 16', { s: 'bad', w: 4 }) + C(560, 96, 17, 'line');
        o += T(70, 134, '9:00', { w: 750, z: 17 }) + T(72, 156, 'last good backup', { z: 15, c: 'ink2' }) + T(380, 138, '1:00', { w: 750, z: 17 }) + T(380, 160, 'ransomware hits', { z: 15, c: 'ink2' }) + T(560, 134, '3:00', { w: 750, z: 17 }) + T(560, 156, 'back online', { z: 15, c: 'ink2' });
        o += T(225, 30, 'RPO: how much data can we lose?', { w: 750, z: 17, c: 'bad' }) + A([[366, 58], [76, 58]], { c: 'bad' }) + T(536, 30, 'RTO: how long can we be down?', { w: 750, z: 17, c: 'line' }) + A([[394, 58], [554, 58]], { c: 'line' });
        o += T(225, 196, '4 hours of work are gone', { z: 15, w: 600 }) + T(470, 196, '2 hours offline', { z: 15, w: 600 });
        return SVG(680, 214, 'A timeline. The last good backup was at 9:00. Ransomware hits at 1:00. Systems are back at 3:00. RPO covers the time before the disaster and RTO the time after.', o);
      })(),
      how: [
        'Find the red X. That is the moment of the disaster.',
        'Go **left** to the last good backup. Everything created in between is lost. RPO is the most the business will accept.',
        'Go **right** to the moment that service is restored. RTO is the longest the business can wait.',
        'To improve RPO, back up more often. To improve RTO, get faster at restoring.'
      ],
      check: ['The business set an RPO of 1 hour and an RTO of 4 hours. In this picture, which goal was missed?', 'RPO. They lost 4 hours of work and accepted only 1. They were down 2 hours, which is within the 4-hour RTO.']
    },
    {
      id: 'ha', title: 'Load balancing and clustering',
      svg: (() => {
        let o = B(4, 4, 326, 250, '', 'card') + T(167, 28, 'Load balancing: all are active', { w: 750, z: 16.5 }) + B(20, 118, 108, 62, 'Load balancer', 'line');
        [0, 1, 2].forEach(i => { const y = 58 + i * 62, bad = i === 1; o += A([[130, 149], [204, y + 24]], { c: bad ? 'bad' : 'ink', dash: bad }) + B(208, y, 106, 48, bad ? 'Failed' : `Server ${i + 1}`, bad ? 'bad' : 'good', { z: 15.5 }); });
        o += B(350, 4, 326, 250, '', 'card') + T(513, 28, 'Cluster: one waits', { w: 750, z: 16.5 }) + B(366, 118, 92, 62, 'Users', 'line');
        o += A([[460, 136], [546, 92]], { c: 'bad', dash: true }) + B(550, 62, 112, 56, 'Active\nfailed', 'bad', { z: 15.5 }) + A([[460, 162], [546, 206]], { c: 'ink' }) + B(550, 178, 112, 56, 'Standby\ntakes over', 'good', { z: 15.5 }) + A([[606, 120], [606, 174]], { c: 'ink2', dash: true }) + T(598, 148, 'failover', { a: 'end', z: 14.5, c: 'ink2', v: 'mid' });
        return SVG(680, 258, 'Left: a load balancer spreads work over three servers, and one has failed. Right: in a cluster, the standby takes over when the active server fails.', o);
      })(),
      how: [
        'On the left, all three servers were working. One fails, and the other two pick up its share.',
        'On the right, only the top server was working. The standby was waiting, and now takes its place.',
        'Exam writers call the left side **active/active** and the right side **active/passive**.'
      ],
      check: ['In the left picture, what is the remaining single point of failure?', 'The load balancer. That is why real designs use at least two of them.']
    },
    {
      id: 'raid', title: 'Four RAID levels',
      cap: 'Each column is one disk. Letters are pieces of your files.',
      svg: (() => {
        const g = [['RAID 0', 'striping', 'survives nothing', [['A1', 'B1', 'C1'], ['A2', 'B2', 'C2']], 'bad'], ['RAID 1', 'mirror', 'survives 1 failure', [['A', 'B', 'C'], ['=A', '=B', '=C']], 'good'], ['RAID 5', 'striping, parity', 'survives 1 failure', [['A1', 'B1', '*P'], ['A2', '*P', 'C1'], ['*P', 'B2', 'C2']], 'good'], ['RAID 10', 'mirrored pairs, striped', 'survives 1 per pair', [['A1', 'B1', 'C1'], ['=A1', '=B1', '=C1'], ['A2', 'B2', 'C2'], ['=A2', '=B2', '=C2']], 'good']];
        let o = '', x = 4;
        g.forEach(([n, d, s, disks, tone]) => {
          const w = Math.max(disks.length * 52 + 16, 134), m = x + w / 2, x0 = m - disks.length * 26;
          o += B(x, 4, w, 258, '', 'card') + T(m, 28, n, { w: 780, z: 18 }) + T(m, 50, d, { z: 14.5, c: 'ink2' });
          disks.forEach((col, i) => { o += B(x0 + i * 52 + 3, 70, 46, 134, '', 'plain') + PATH(`M${x0 + i * 52 + 3} 80 v116 a23 9 0 0 0 46 0 v-116 a23 9 0 0 0 -46 0 a23 9 0 0 0 46 0`, { s: 'ink2', w: 2 }); col.forEach((t, r) => { o += B(x0 + i * 52 + 7, 94 + r * 34, 38, 29, t.replace(/^[=*]/, ''), t[0] === '=' ? 'good' : t[0] === '*' ? 'line' : 'tint', { z: 15, pad: 1, r: 6, sw: 1.5 }); }); });
          o += T(m, 236, s, { w: 700, z: 14.5, c: tone }); x += w + 8;
        });
        o += B(4, 276, 26, 20, '', 'good', { r: 5 }) + T(38, 286, 'a copy', { a: 'start', z: 15, v: 'mid' }) + B(110, 276, 26, 20, '', 'line', { r: 5 }) + T(144, 286, 'parity: math that can rebuild a lost piece', { a: 'start', z: 15, v: 'mid' });
        return SVG(x - 4, 304, 'RAID 0 stripes data with no protection. RAID 1 mirrors two disks. RAID 5 spreads parity over three or more disks. RAID 10 stripes across mirrored pairs.', o);
      })(),
      how: [
        '**RAID 0** splits each file across disks. It is fast, but lose one disk and you lose everything.',
        '**RAID 1** keeps an identical copy on a second disk.',
        '**RAID 5** stores parity, which is math that can rebuild any one missing disk. Parity is spread over all of the disks.',
        '**RAID 10** makes mirrored pairs and then stripes across them. It is fast and safe, but half of the space goes to copies.'
      ],
      check: ['In the RAID 5 picture, the middle disk dies. How is piece A2 brought back?', 'The system calculates it from A1 and the parity block P in the same row.']
    },
    {
      id: 'backups', title: 'Incremental and differential backups',
      cap: 'Each block is one day of changes. Outlined in green: what you need to restore on Thursday morning.',
      svg: (() => {
        const days = ['Mon', 'Tue', 'Wed'];
        const row = (y, title, diff, need, note) => {
          let o = T(4, y + 14, title, { a: 'start', w: 750, z: 17.5 });
          o += B(4, y + 34, 120, 108, 'FULL\nSunday', 'good', { z: 17, sw: 4 });
          days.forEach((d, i) => { const x = 146 + i * 104, blocks = diff ? days.slice(0, i + 1) : [d], ok = diff ? i === 2 : true;
            blocks.forEach((b, k) => { o += B(x + 6, y + 110 - k * 34, 82, 28, b, 'tint', { z: 15, r: 7, w: 600 }); });
            const ht = blocks.length * 34 + 6; if (ok) o += `<rect x="${x}" y="${y + 142 - ht}" width="94" height="${ht}" rx="11" style="fill:none;stroke:var(--good);stroke-width:4"/>`;
            o += T(x + 47, y + 160, d + ' night', { z: 14.5, c: 'ink2' }); });
          o += T(474, y + 56, 'To restore:', { a: 'start', w: 750, z: 16 }) + T(474, y + 80, need, { a: 'start', z: 16 }) + T(474, y + 112, note, { a: 'start', z: 15, c: 'ink2', width: 200 });
          return o;
        };
        return SVG(680, 372, 'Incremental: each night saves only that day, so a restore needs the full backup and every night since. Differential: each night saves everything since Sunday, so a restore needs the full backup and only the last night.',
          row(0, 'Incremental: since the last backup', false, 'Full + Mon + Tue + Wed', 'small and quick to make, slow to restore'), row(194, 'Differential: since the last FULL backup', true, 'Full + Wed', 'grows every night, quick to restore'));
      })(),
      how: [
        'Both plans start with a full backup on Sunday.',
        'Incremental: each night has one block. If Tuesday\'s backup is damaged, everything after it is lost too.',
        'Differential: each night repeats what came before. By Wednesday there are three blocks, but that one backup is enough.',
        'Memory trick: **D**ifferential needs a **D**uo, the full and the last one.'
      ],
      check: ['A company wants the smallest nightly backups and does not mind a slower restore. Which type?', 'Incremental. It copies only what changed since the night before.']
    },
    {
      id: 'rule321', title: 'The 3-2-1 rule',
      svg: (() => {
        let o = '';
        [['server', '1. The original', 'on your server', 'tint', 'line'], ['db', '2. A local copy', 'on a different kind of storage', 'tint', 'line'], ['cloud', '3. An off-site copy', 'in another place, and immutable', 'good', 'good']].forEach(([p, t, d, k, c], i) => { const x = 4 + i * 230; o += B(x, 4, 212, 150, '', k) + PIC(p, x + 106, 44, c, 1.4) + T(x + 106, 92, t, { w: 750, z: 17 }) + T(x + 106, 116, d, { z: 15, c: 'ink2', width: 180 }); });
        o += B(4, 172, 212, 46, '3 copies', 'line', { z: 18 }) + B(234, 172, 212, 46, '2 types of storage', 'line', { z: 18 }) + B(464, 172, 212, 46, '1 off-site', 'line', { z: 18 });
        return SVG(680, 222, 'Three copies of the data, on two types of storage, with one copy off-site.', o);
      })(),
      how: [
        'Count the copies. There are three, including the original.',
        'Two different kinds of storage mean that one flaw cannot ruin both.',
        'One copy is somewhere else, so a fire or flood cannot reach it. Making it immutable means that attackers cannot erase it either.'
      ],
      check: ['A company keeps three copies on one server in one room. How many parts of the rule does it meet?', 'Only the first. The copies share one device and one location, so one failure or one fire destroys them all.']
    }
  ],
  videos: ['sb0dRaQbuBA', '8mGSwRScqIM', 'IhT7Odu4xHc', 'WGlT6-gNwqY', '-EY45MimSBM', 'U-OCdTeZLac'],
  watchFor: [
    'What makes a hot site so expensive',
    'The difference between a snapshot and a backup',
    'How long a UPS is meant to last',
    'What happens in a tabletop exercise',
    'Which RAID levels can survive a failed disk'
  ],
  activity: {
    title: 'Plan the recovery, then run it',
    intro: 'Choose a plan that meets each client\'s goals without wasting money. Then grab the right backups for a real restore.',
    parts: [
      {
        kind: 'custom', title: 'Meet the targets',
        intro: 'Choose how often to copy the data and which recovery site to pay for. The best plan meets both targets at the **lowest cost**.',
        render(done) {
          const freq = [{ t: 'Once a day', h: 24, c: 1, say: '24 hours' }, { t: 'Every 4 hours', h: 4, c: 3, say: '4 hours' }, { t: 'Every hour', h: 1, c: 6, say: '1 hour' }, { t: 'Continuous copy', h: 0.02, c: 14, say: 'about 1 minute' }];
          const site = [{ t: 'Cold site', h: 168, c: 2, say: 'about 1 week' }, { t: 'Warm site', h: 24, c: 10, say: 'about 1 day' }, { t: 'Hot site', h: 0.25, c: 40, say: 'about 15 minutes' }];
          const jobs = [
            { who: 'A tax office', story: 'It enters client forms all day. Losing a morning of typing is painful but possible to redo. It can be closed for a day, not a week.', rpo: 4, rto: 24, r: '4 hours', t: '24 hours', best: [1, 1] },
            { who: 'A hospital', story: 'Nurses need patient records every minute. Lost medication records could hurt someone.', rpo: 0.1, rto: 1, r: '5 minutes', t: '1 hour', best: [3, 2] },
            { who: 'A hiking club', story: 'Its website lists trails and a newsletter. A volunteer updates it on weekends.', rpo: 24, rto: 336, r: '24 hours', t: '2 weeks', best: [0, 0] },
            { who: 'An online store', story: 'Orders come in all day. Each lost hour of orders costs more than the backup system does. The owner can ship by hand for a day.', rpo: 1, rto: 24, r: '1 hour', t: '24 hours', best: [2, 1] }
          ];
          let at = 0, perfect = 0; const root = h('div', { class: 'panel' });
          function show(focus) {
            const j = jobs[at]; let f = null, s = null, tries = 0;
            const out = h('ul', { class: 'big', style: 'margin:22px 0 12px' }), res = h('div', { class: 'res' }), head = h('div', { class: 'bigcard', tabindex: '-1' }, h('div', {}, `${j.who}. ${j.story}`), h('small', {}, `RPO target: ${j.r}. RTO target: ${j.t}.`));
            const li = (b, t) => h('li', {}, h('b', { style: 'font-size:27px' }, b), h('span', {}, t));
            const go = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
              tries++; const F = freq[f], S = site[s], okR = F.h <= j.rpo, okT = S.h <= j.rto, best = f === j.best[0] && s === j.best[1];
              if (best) {
                if (tries === 1) perfect++;
                fill(res, verdict(true, h('p', {}, `Worst case, they lose ${F.say} of data and are back in ${S.say}. Both targets are met, and nothing cheaper would do it.`)), h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < jobs.length ? show(true) : end(); } }, at + 1 < jobs.length ? 'Next client' : 'See results'));
              } else fill(res, h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, !okR && !okT ? 'Misses both targets' : !okR ? 'Misses the RPO' : !okT ? 'Misses the RTO' : 'It works, but they are overpaying'),
                h('p', {}, !okR ? `They could lose ${F.say} of data, and the limit is ${j.r}. Copy the data more often. ` : '', !okT ? `Recovery would take ${S.say}, and the limit is ${j.t}. Choose a faster site.` : '', okR && okT ? 'Both targets are met. A cheaper choice would meet them too. Find it.' : '')), go);
            } }, 'Propose this plan');
            const upd = () => { fill(out, li(f == null ? '?' : freq[f].say, 'most data lost'), li(s == null ? '?' : site[s].say, 'time to recover'), li(f == null || s == null ? '?' : '$' + (freq[f].c + site[s].c) + ',000', 'cost a year (made up)')); go.disabled = f == null || s == null; if (!res.contains(go)) return; fill(res, go); };
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Client ${at + 1} of ${jobs.length}`), h('span', {}, `${perfect} right on the first try`)), head,
              chipRow('Copy the data', freq.map((x, i) => ({ t: x.t, v: i })), v => { f = v; upd(); }), chipRow('Recovery site', site.map((x, i) => ({ t: x.t, v: i })), v => { s = v; upd(); }), out, res);
            res.append(go); upd();
            if (focus) head.focus({ preventScroll: true });
          }
          function end() {
            fill(root, h('h4', { class: 'endh' }, `${perfect} of ${jobs.length} right on the first try`), h('p', {}, 'RPO decided how often to copy. RTO decided which site to pay for. Those two numbers are how security teams justify a budget.'), h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { at = 0; perfect = 0; show(true); } }, 'Start again'));
            done(`Planned recovery for ${jobs.length} clients.`);
          }
          show();
          return root;
        }
      },
      {
        kind: 'custom', title: 'Grab the right backups',
        intro: 'A server dies before work starts. Select **every** backup you need for the restore, and no extras.',
        render(done) {
          const all = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], long = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
          const root = h('div', { class: 'panel' }); let round = 0, good = 0; const rounds = 4;
          const deck = shuffle([['incremental', 3], ['differential', 4], ['incremental', 5], ['differential', 3], ['differential', 6], ['incremental', 4]]).slice(0, rounds);
          if (!deck.some(d => d[0] === 'incremental') || !deck.some(d => d[0] === 'differential')) deck[0] = [deck[0][0] === 'incremental' ? 'differential' : 'incremental', 5];
          function show(focus) {
            const [type, dead] = deck[round], have = all.slice(0, dead), need = type === 'incremental' ? have : [have[0], have[have.length - 1]], on = new Set(), res = h('div', { class: 'res' });
            const head = h('div', { class: 'bigcard', tabindex: '-1' }, `It is ${long[all[dead]]} morning. The company makes a full backup every Sunday night and ${type === 'incremental' ? 'an incremental' : 'a differential'} backup on the other nights.`);
            const tapes = have.map((d, i) => { const b = h('button', { type: 'button', class: 'chip', style: 'border-radius:14px;padding:14px 18px', 'aria-pressed': 'false', onclick: () => { on.has(d) ? on.delete(d) : on.add(d); b.setAttribute('aria-pressed', String(on.has(d))); } }, `${d} night`, h('br'), i ? type : 'full'); return b; });
            const check = h('button', { class: 'btn', type: 'button', onclick: () => {
              const ok = need.length === on.size && need.every(d => on.has(d)); if (ok) good++;
              tapes.forEach((b, i) => { b.disabled = true; const w = need.includes(have[i]); b.setAttribute('aria-pressed', 'false'); if (w) b.classList.add('ok'); else if (on.has(have[i])) b.classList.add('no'); });
              fill(res, verdict(ok, h('p', {}, `You need ${need.map(d => d + (d === 'Sun' ? ' (full)' : '')).join(', ')}. `, type === 'incremental' ? 'Each incremental holds only one day, so you need every one, in order.' : 'The latest differential already holds everything since Sunday.')),
                h('button', { class: 'btn', type: 'button', onclick: () => { round++; round < rounds ? show(true) : end(); } }, round + 1 < rounds ? 'Next restore' : 'See results'));
            } }, 'Start the restore');
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Restore ${round + 1} of ${rounds}`), h('span', {}, `${good} right so far`)), head, h('div', { class: 'picks' }, h('b', {}, 'Backups on the shelf'), h('div', { class: 'chips' }, tapes)), res);
            res.append(check); if (focus) head.focus({ preventScroll: true });
          }
          const end = () => { fill(root, h('h4', { class: 'endh' }, `${good} of ${rounds} restores done right`), h('p', {}, 'Incremental: the full and every one since. Differential: the full and the last one.'), h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { round = 0; good = 0; show(true); } }, 'Again')); done(`${good} of ${rounds} restores done right.`); };
          show();
          return root;
        }
      },
      {
        kind: 'sort', title: 'What saves the day?', n: 9,
        ask: [{ label: 'Best answer', opts: ['UPS', 'Generator', 'RAID 1', 'Load balancing', 'Autoscaling', 'Immutable backup', 'Hot site', 'Restoration test', 'Business continuity plan'] }],
        cards: [
          ['The lights flicker for eight seconds, and the servers must not restart.', 'UPS', 'Batteries take over instantly for short gaps.'],
          ['An ice storm cuts the power for three days.', 'Generator', 'Batteries last minutes. A generator can run as long as it has fuel.'],
          ['One hard drive fails in a small file server, and work must go on.', 'RAID 1', 'A mirrored disk has an identical copy.'],
          ['One of four web servers crashes, and visitors must not notice.', 'Load balancing', 'The other three share the traffic.'],
          ['Concert tickets go on sale, and traffic jumps to 40 times normal for one hour.', 'Autoscaling', 'Cloud servers are added when demand rises and removed afterward.'],
          ['Ransomware with an administrator password tries to erase every copy of the data.', 'Immutable backup', 'It cannot be changed or deleted, even by an administrator.'],
          ['A flood destroys the data center, and a bank must be running again within the hour.', 'Hot site', 'Only a fully running second site is that fast.'],
          ['Nobody knows whether last month\'s backups can actually be read.', 'Restoration test', 'The only proof is to restore something.'],
          ['The computers are down, and the clinic must keep seeing patients on paper.', 'Business continuity plan', 'Continuity keeps the work going while disaster recovery fixes the systems.']
        ]
      }
    ]
  },
  terms: [
    ['RPO', 'Recovery point objective: the most data you can afford to lose, measured in time.'],
    ['RTO', 'Recovery time objective: the longest you can afford to be down.'],
    ['MTTR', 'Mean time to repair: how long a fix takes on average.'],
    ['MTBF', 'Mean time between failures: how long something runs before it breaks, on average.'],
    ['Hot site', 'A running second site with current data. Fastest and most expensive.'],
    ['Warm site', 'A second site with equipment ready, but data must be restored.'],
    ['Cold site', 'An empty site with power and cooling. Cheapest and slowest.'],
    ['Failover', 'Switching to a standby system when the active one fails.'],
    ['Single point of failure', 'One part that stops everything when it breaks.'],
    ['UPS', 'Batteries that take over instantly when the power fails.'],
    ['RAID 1', 'Two disks with identical copies.'],
    ['RAID 5', 'Three or more disks with parity. Survives one failure.'],
    ['Incremental backup', 'Copies what changed since the last backup of any kind.'],
    ['Differential backup', 'Copies what changed since the last full backup.'],
    ['Immutable backup', 'A backup that nobody can change or delete for a set time.'],
    ['3-2-1 rule', 'Three copies, two types of storage, one off-site.'],
    ['Business continuity', 'Keeping essential work going during a disruption.'],
    ['Disaster recovery', 'Bringing systems and data back after a disaster.']
  ],
  quiz: [
    {
      q: 'A company can accept losing up to 15 minutes of orders. Which measurement is that?',
      a: ['RPO', 'RTO', 'MTTR', 'MTBF'],
      why: 'RPO is about how much data can be lost, looking back to the last good copy. RTO is about how long service can be down.'
    },
    {
      q: 'Full backups run on Sunday, and **incremental** backups run every other night. The server fails on Thursday morning. What is needed for the restore?',
      a: ['Sunday, Monday, Tuesday, and Wednesday', 'Sunday and Wednesday', 'Wednesday only', 'Monday, Tuesday, and Wednesday'],
      why: 'Each incremental holds just one day of changes, so all of them are needed in order. With differentials, Sunday and Wednesday would be enough.'
    },
    {
      q: 'Ransomware encrypted a file server that uses RAID 1. Why did RAID not help?',
      a: ['The encrypted files were mirrored to the second disk at once', 'RAID 1 keeps only one copy of the data, so nothing was left', 'RAID works only for databases, not for ordinary shared files', 'The two disks were too large to be rebuilt in a single day'],
      why: 'RAID protects against a failed disk, not against bad changes. Only a separate backup, ideally immutable, can bring back good files.'
    },
    {
      q: 'Which site has hardware and network ready but needs data restored before it can take over?',
      a: ['Warm', 'Hot', 'Cold', 'Mirrored'],
      why: 'Warm is the middle option. A hot site already runs with current data. A cold site has little more than power and cooling.'
    },
    {
      q: 'Why does a data center need a UPS if it already has a generator?',
      a: ['The UPS covers the seconds until the generator is running', 'The UPS can run for many more hours than the generator', 'The generator protects only against lightning strikes', 'The UPS makes backup copies of the data on the servers'],
      why: 'Batteries take over instantly but do not last. The generator lasts but takes time to start. You need both.'
    },
    {
      q: 'What is the **only** way to be sure that a backup works?',
      a: ['Restore data from it on a regular schedule', 'Check that the backup job says "Success"', 'Keep it on the fastest storage', 'Make it twice'],
      why: 'A job can finish without errors and still be unreadable or incomplete. A restoration test proves that it works and shows whether you can meet the RTO.'
    }
  ],
  exam: [
    {
      q: 'A system has an RTO of 2 hours. Records show that its average repair time (MTTR) is 5 hours. What does this mean?',
      a: ['The recovery plan will probably fail its target', 'The system is performing better than required', 'The RPO must be 3 hours', 'The system fails every 5 hours'],
      why: 'If a repair takes longer than the business can wait, the target will be missed. The plan needs redundancy or a faster recovery method.'
    },
    {
      q: 'Which backup feature **best** protects against an attacker who has administrator rights?',
      a: ['Immutability', 'Compression', 'A longer file name', 'Faster disks'],
      why: 'Immutable backups cannot be changed or deleted during the set period, no matter who asks.'
    },
    {
      q: 'A company runs its standby data center on the same workload as the live one for a week and compares the results. Which test is this?',
      a: ['Parallel processing', 'Failover test', 'Tabletop simulation', 'Capacity planning'],
      why: 'Both sites run side by side. In a failover test, the live system would be switched off to see whether the standby takes over.'
    },
    {
      q: 'A database server needs to survive **two** failed disks at once. Which level is designed for that?',
      a: ['RAID 6', 'RAID 0', 'RAID 1', 'RAID 5'],
      why: 'RAID 6 stores double parity. RAID 5 survives one failure, and RAID 0 survives none.'
    },
    {
      q: 'One flawed update from a single vendor crashed every computer in a company at the same time. Which **two** strategies would have limited the damage?', n: 2,
      a: ['Platform diversity', 'Rolling out updates to a small group first', 'A larger UPS', 'Shorter backup retention'],
      why: 'Different platforms do not all fail the same way, and a small pilot group finds a bad update before everyone gets it.'
    },
    {
      q: 'Match each goal with the best solution.',
      match: [['Zero downtime when one web server fails', 'Load balancing'], ['Cheapest possible second site', 'Cold site'], ['Undo a bad change to a virtual machine in minutes', 'Snapshot'], ['Protect equipment from lightning', 'Surge protector']],
      extra: ['Hot site'],
      why: 'Match the tool to the size of the problem. A hot site would be far too expensive for any of these.'
    }
  ]
});
