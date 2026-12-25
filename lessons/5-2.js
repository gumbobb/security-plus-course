lesson({
  id: '5.2',
  title: 'Risk management',
  short: 'Risk',
  objective: 'Explain the impact of risk management processes on the security of the organization.',
  mins: 14,
  big: 'No company can fix everything. Risk management is how it decides what to fix first, what to live with, and how much to spend. You will use some simple multiplication here, and it is the kind of math that gets budgets approved.',
  goals: [
    'Follow a risk from discovery to decision',
    'Place a risk on a heat map',
    'Calculate SLE, ARO, and ALE',
    'Choose to mitigate, transfer, accept, or avoid'
  ],
  read: `
## One risk, from start to finish

[[fig:cycle]]

: Identify | List what you have and what could go wrong. Risk is always risk *to something*: data, systems, people, buildings, or reputation.
: Assess and analyze | How likely is it? How much would it hurt? What protection is already there?
: Record | Write it in the **risk register**, and give it an owner.
: Treat | Decide what to do about it.
: Monitor | Look again. Businesses, attackers, and controls all change.

An assessment can be done **one time** (before a big project), on a **recurring** schedule (every year), or **continuously** (with tools that never stop checking).

Every risk needs a **risk owner**: a person with the authority and the budget to make the decision. That is usually a business leader, not the person who found the problem.

## Two ways to measure risk

### In words: qualitative

Rate likelihood and impact as low, medium, or high. It is quick, and it is easy to compare one risk with another. It is also an opinion.

[[fig:heat]]

### In money: quantitative

Put a price on the risk. This is harder, because you need good data. But it lets you compare the risk with the cost of the solution.

[[fig:ale]]

: Asset value (AV) | What the thing is worth.
: Exposure factor (EF) | The share of that value lost in one incident. A stolen laptop is 100 percent. A small fire might be 25 percent.
: Single loss expectancy (SLE) | What one incident costs. **AV × EF**
: Annualized rate of occurrence (ARO) | How many times a year you expect it.
: Annualized loss expectancy (ALE) | What it costs in an average year. **SLE × ARO**

:::tip Exam tip
Turn "once every so many years" into a yearly number. Once every 10 years is 1 ÷ 10, so the ARO is **0.1**. Twice a year is **2**. Then compare: a control is worth buying if it saves more each year than it costs each year.
:::

## The risk register

The risk register is the one list of every known risk. It is reviewed regularly, and leaders use it to see the whole picture.

| Risk | Owner | Likelihood | Impact | Treatment | Review |
|---|---|---|---|---|---|
| Laptops are stolen | IT director | High | Medium | Encrypt and track them | June |
| The old print server is hacked | Office manager | Medium | Low | Accept until it is replaced | March |

A **key risk indicator (KRI)** is a number that warns you early. If "servers without patches" climbs from 5 to 50, a risk is growing.

## Four things you can do about a risk

[[fig:treat]]

: Mitigate | Make it less likely or less harmful. This is the most common choice.
: Transfer | Move the cost to someone else, with cyber insurance or a contract.
: Accept | Live with it on purpose, because fixing it costs more than it is worth. The owner signs for it. A formal **exception** or **exemption** records why, and for how long.
: Avoid | Stop doing the thing that causes the risk.

:::mix Easy to mix up
**Mitigate** means that you keep doing the activity, but more safely. **Avoid** means that you stop doing it. **Transfer** moves the *bill*, not the *responsibility*. If your insured company loses customer data, it is still your breach.
:::

## How much risk is too much?

[[fig:residual]]

: Inherent risk | The risk before any controls.
: Residual risk | The risk that is left after the controls.
: Risk appetite | How much risk the leaders are willing to take overall. **Expansionary** accepts more in order to grow, **conservative** prefers safety, and **neutral** is in between.
: Risk tolerance | How much variation is acceptable for one specific risk.
: Risk threshold | The line that forces somebody to act.

## Business impact analysis

A **business impact analysis (BIA)** asks what would happen if each part of the business stopped. It finds the critical functions, the systems they depend on, and how the damage grows by the hour. It also sets the RPO and RTO targets that you met in stop 3.4, and the order in which things are restored.

These are business decisions, so business leaders, legal, finance, and IT all take part. Leaders remain responsible for the result. One limit applies to everyone: if a law requires a control, "it costs too much" is not an answer.

:::case Same server, different sentence
An engineer asks for $20,000 to replace an old server "because its CVSS score is 9.1." The answer is no. A month later, the engineer tries again: "If this server is broken into, we lose about $800,000. We expect that once every two years. That is $400,000 a year, and $20,000 fixes it." The answer is yes. The server did not change. The language did.
:::

:::why Why this matters
Security budgets always run out before the problems do. Risk management turns a technical worry into a business decision, so that the money goes where it prevents the most harm.
:::
`,
  figs: [
    {
      id: 'cycle', title: 'Follow one risk through the process',
      svg: (() => {
        const s = [['Identify', 'Laptops can be stolen.'], ['Assess', 'About 4 a year. Medium harm.'], ['Record', 'Added to the register. Owner: IT director.'], ['Treat', 'Encrypt and track every laptop.'], ['Monitor', 'Count the thefts. Look again in June.']];
        let o = '';
        s.forEach(([t, d], i) => { const x = 4 + i * 136; o += B(x, 4, 126, 52, t, 'line', { z: 18 }) + B(x, 64, 126, 98, '', 'card') + T(x + 63, 113, d, { z: 15.5, width: 106, v: 'mid' }); if (i < 4) o += A([[x + 126, 30], [x + 137, 30]], { c: 'ink', h: 8 }); });
        o += A([[611, 164], [611, 196], [67, 196], [67, 166]], { c: 'ink' }) + T(339, 214, 'Things change, so start again', { z: 15.5, w: 600, c: 'ink2' });
        return SVG(676, 230, 'Identify, assess, record, treat, and monitor, then start again. The example follows the risk of stolen laptops.', o);
      })(),
      how: [
        'The top row shows the steps. The cards below follow one risk through them.',
        'Notice that the third step names a person. A risk without an owner is a risk that nobody treats.',
        'The arrow goes back to the beginning, because the answer is only good until something changes.'
      ],
      check: ['Which step would show you that the treatment is not working?', 'Monitor. If laptops are still being stolen at the same rate, the risk goes around the loop again with better treatment.']
    },
    {
      id: 'heat', title: 'A risk heat map',
      cap: 'The farther up and to the right, the sooner you act.',
      svg: (() => {
        const lvl = [[1, 2, 2], [0, 1, 2], [0, 0, 1]], name = ['Low', 'Medium', 'High'], tone = ['card', 'tint', 'line'], x0 = 106, y0 = 4, w = 118, ht = 84;
        let o = T(14, 130, 'Impact', { r: -90, z: 17, w: 700 }) + T(x0 + w * 1.5, 298, 'Likelihood', { z: 17, w: 700 });
        ['High', 'Medium', 'Low'].forEach((t, r) => { o += T(96, y0 + r * ht + ht / 2, t, { a: 'end', z: 15, c: 'ink2', v: 'mid' }); });
        ['Low', 'Medium', 'High'].forEach((t, c) => { o += T(x0 + c * w + w / 2, y0 + 3 * ht + 14, t, { z: 15, c: 'ink2' }); });
        lvl.forEach((row, r) => row.forEach((v, c) => { o += B(x0 + c * w + 2, y0 + r * ht + 2, w - 4, ht - 4, '', tone[v], { r: 10 }) + T(x0 + c * w + 14, y0 + r * ht + 18, name[v], { a: 'start', z: 14.5, w: 650, c: v === 2 ? 'white' : 'ink' }); }));
        const dot = (n, c, r, on) => C(x0 + c * w + 88, y0 + r * ht + 54, 17, 'card', String(n), { f: on ? '#fff' : 'var(--ink)', stroke: on ? '#fff' : 'var(--ink)' }).replace(/<text[\s\S]*?<\/text>/, '') + T(x0 + c * w + 88, y0 + r * ht + 54, String(n), { z: 17, w: 780, v: 'mid', c: on ? '#0a1838' : 'var(--card)' });
        o += dot(1, 2, 0, 1) + dot(2, 0, 0) + dot(3, 2, 1, 1) + dot(4, 0, 2);
        [['1', 'Ransomware on the main file server'], ['2', 'A flood in the server room'], ['3', 'A stolen laptop'], ['4', 'A lost visitor badge']].forEach(([n, t], i) => { o += T(486, 40 + i * 58, n, { a: 'start', z: 20, w: 780, c: 'line', v: 'mid' }) + T(510, 40 + i * 58, t, { a: 'start', z: 16, width: 168, v: 'mid' }); });
        return SVG(682, 312, 'A grid of likelihood and impact. Ransomware is high and high. A flood is unlikely with high impact. A stolen laptop is likely with medium impact. A lost visitor badge is low on both.', o);
      })(),
      how: [
        'From left to right, a risk becomes more likely. From bottom to top, it hurts more.',
        'Risk 1 is in the top right corner: likely and very harmful. It comes first.',
        'Risk 2 would be terrible but is rare. Risk 3 is common, with medium harm. The map helps you to compare them.'
      ],
      check: ['Encryption is added to every laptop. In which direction does risk 3 move?', 'Down. Thefts are just as likely, but each one hurts less, because the data cannot be read. A lock or a tracking tag would move it to the left.']
    },
    {
      id: 'ale', title: 'From one stolen laptop to a yearly budget',
      svg: (() => {
        const n = (x, y, w, big, small, tone) => B(x, y, w, 78, `${big}\n${small}`, tone, { z: 24, s: 15 }), op = (x, y, s) => T(x, y, s, { z: 28, w: 700, v: 'mid' });
        return SVG(682, 330, 'Asset value 900 dollars times exposure factor 100 percent equals a single loss expectancy of 900 dollars. Times 4 a year equals an annualized loss expectancy of 3,600 dollars. A 1,500 dollar service that prevents half of it saves 1,800 dollars and is worth buying.',
          n(4, 4, 190, '$900', 'asset value (AV)', 'card'), op(216, 43, '×'), n(238, 4, 190, '100%', 'exposure factor (EF)', 'card'), op(450, 43, '='), n(472, 4, 206, '$900', 'single loss (SLE)', 'tint'),
          A([[575, 84], [575, 98], [99, 98], [99, 112]], { c: 'ink' }),
          n(4, 114, 190, '$900', 'single loss (SLE)', 'tint'), op(216, 153, '×'), n(238, 114, 190, '4 a year', 'rate (ARO)', 'card'), op(450, 153, '='), n(472, 114, 206, '$3,600', 'loss a year (ALE)', 'line'),
          B(4, 222, 332, 102, 'Tracking service: $1,500 a year\nPrevents half of the thefts and saves $1,800. Worth buying.', 'good', { z: 17, s: 15.5 }), B(346, 222, 332, 102, 'Locked cabinets: $5,000 a year\nCosts more than the whole loss of $3,600. Not worth it.', 'bad', { z: 17, s: 15.5 }));
      })(),
      how: [
        'Start at the top left. A laptop is worth $900. When it is stolen, all of the value is gone, so the exposure factor is 100 percent.',
        'One theft costs $900. Four thefts a year cost $3,600.',
        'Now compare. A service that saves $1,800 and costs $1,500 is a good deal. Cabinets that cost $5,000 are not.'
      ],
      check: ['Only one laptop is stolen every two years. What are the ARO and the ALE?', 'The ARO is 1 ÷ 2 = 0.5. The ALE is $900 × 0.5 = $450 a year. Now even the $1,500 tracking service costs too much.']
    },
    {
      id: 'treat', title: 'One old web server, four choices',
      svg: (() => {
        const r = [['Mitigate', 'shield', 'Patch it and add a firewall.', 'The risk gets smaller.'], ['Transfer', 'doc', 'Buy cyber insurance.', 'Someone else pays part of the bill.'], ['Accept', 'person', 'The owner signs an exception until June.', 'The risk stays the same, on purpose.'], ['Avoid', 'cross', 'Switch the server off for good.', 'The risk and the service are gone.']];
        let o = '';
        r.forEach(([t, p, d, res], i) => {
          const x = 4 + i * 170; o += B(x, 4, 162, 226, '', 'card') + `<rect x="${x}" y="4" width="162" height="46" rx="12" style="fill:var(--fill)"/>` + T(x + 81, 27, t, { z: 18, w: 750, c: 'white', v: 'mid' });
          o += p === 'cross' ? PIC('server', x + 81, 84, 'line', 1.15) + LN(x + 58, 107, x + 104, 61, { c: 'bad', w: 5 }) : PIC(p, x + 81, 84, 'line', 1.15);
          o += T(x + 81, 146, d, { z: 15.5, w: 600, width: 142, v: 'mid' }) + T(x + 81, 200, res, { z: 15, c: 'ink2', width: 142, v: 'mid' });
        });
        return SVG(682, 234, 'Mitigate by patching, transfer with insurance, accept with a signed exception, or avoid by switching the server off.', o);
      })(),
      how: [
        'All four cards are about the same old server.',
        'Only **mitigate** and **avoid** change the danger itself.',
        '**Transfer** changes who pays. **Accept** changes nothing, except that someone has taken responsibility in writing.'
      ],
      check: ['A manager says, "We know about the problem, and we will leave it." Nothing is written down. Is that risk acceptance?', 'No. It is just ignoring the risk. Acceptance needs an owner, a reason, a signature, and usually an end date.']
    },
    {
      id: 'residual', title: 'Controls shrink risk, but never to zero',
      svg: (() => {
        const b = [['No controls', 190, 'Inherent risk', 'bad'], ['Add patching', 136, '', 'card'], ['Add MFA', 88, '', 'card'], ['Add backups', 50, 'Residual risk', 'good']], base = 202;
        let o = '';
        b.forEach(([t, v, tag, tone], i) => { const x = 40 + i * 126; o += B(x, base - v, 96, v, tag, tone, { r: 8, z: 15.5, pad: 4, top: i === 0 }) + T(x + 48, base + 20, t, { z: 15.5, w: 600 }); });
        o += LN(20, base, 540, base, { c: 'ink', w: 2 }) + LN(20, 128, 540, 128, { c: 'ink', w: 2.5, dash: '8 7' }) + T(552, 128, 'Risk appetite: as much as the leaders will accept', { a: 'start', z: 15, w: 650, width: 128, v: 'mid' });
        return SVG(682, 238, 'Risk is tall with no controls and shrinks with patching, MFA, and backups until it is under the dashed risk appetite line. Some residual risk remains.', o);
      })(),
      how: [
        'The first bar is the **inherent risk**, before you do anything.',
        'Each control takes some of it away.',
        'The last bar is the **residual risk**. It is under the dashed line, so the leaders can accept it. It is not zero, and it never will be.'
      ],
      check: ['A new law makes the leaders more careful, and the dashed line moves down below the last bar. What now?', 'The residual risk is higher than the appetite, so more treatment is needed: another control, insurance, or stopping the activity.']
    }
  ],
  videos: ['cLhUMoQS1a8', 'Ykx7t54y-oo', 'pmyuWY7Pbag', 'myI-v3mj7Kc'],
  watchFor: [
    'The difference between a one-time, a recurring, and a continuous assessment',
    'How SLE, ARO, and ALE fit together',
    'Why a company would choose to accept a risk',
    'What RTO, RPO, MTTR, and MTBF measure'
  ],
  activity: {
    title: 'Run the risk meeting',
    intro: 'You are the risk analyst. Do the math, fill in the map, and tell the leaders what to do.',
    parts: [
      {
        kind: 'custom', title: 'Is it worth the money?',
        intro: 'Work out each number, and then decide. A calculator is fine. Remember: **SLE = asset value × exposure factor**, and **ALE = SLE × ARO**.',
        render(done) {
          const R = [
            { who: 'Stolen tablets', t: 'A clinic uses tablets worth $500 each. About 6 are stolen every year. A stolen tablet is a total loss.', av: 500, ef: 1, aro: 6, c: 'Locking carts cost $900 a year and would prevent half of the thefts.', cost: 900, cut: .5, ans: 0 },
            { who: 'A flood', t: 'A warehouse holds equipment worth $200,000. A flood would destroy 25 percent of it. Floods come about once every 10 years.', av: 200000, ef: .25, aro: .1, c: 'A flood wall costs $12,000 a year and would prevent all of the damage.', cost: 12000, cut: 1, ans: 1 },
            { who: 'Ransomware', t: 'Ransomware would cost a factory everything on its file server, worth $300,000. The team expects it about once every 5 years.', av: 300000, ef: 1, aro: .2, c: 'Offline backups cost $15,000 a year and would prevent 80 percent of the loss.', cost: 15000, cut: .8, ans: 0 },
            { who: 'Patient records', t: 'A clinic keeps patient records on laptops worth $800 each. One is stolen about every 2 years. Count only the price of the laptop.', av: 800, ef: 1, aro: .5, c: 'Encryption costs $1,000 a year. A health privacy law says that patient records must be protected.', cost: 1000, cut: 0, ans: 2 }
          ];
          const usd = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US'), num = s => { const v = String(s).replace(/[$,\s]/g, ''); return v === '' || isNaN(v) ? NaN : Number(v); };
          const opts = ['Yes, buy it', 'No, it costs too much', 'The law decides, so buy it'];
          let at = 0, first = 0; const root = h('div', { class: 'panel' });
          function show(focus) {
            const r = R[at], sle = r.av * r.ef, ale = sle * r.aro, save = ale * r.cut, res = h('div', { class: 'res' }); let slip = false;
            const head = h('div', { class: 'bigcard', tabindex: '-1' }, `${r.who}. ${r.t}`);
            const row = (label, want, help, money) => {
              const id = 'c52' + at + label.slice(0, 3), inp = h('input', { type: 'text', inputmode: 'decimal', id, autocomplete: 'off', class: 'wide' }), msg = h('span', { role: 'status', class: 'cmsg' }); let tries = 0, ok = false;
              const b = h('button', { class: 'btn small', type: 'button', onclick: test }, 'Check');
              function test() {
                if (ok || !inp.value.trim()) return;
                if (Math.abs(num(inp.value) - want) < 1e-6) { ok = true; inp.disabled = b.disabled = true; msg.className = 'cmsg yes'; msg.textContent = 'Correct.'; next(); }
                else { slip = true; tries++; msg.className = 'cmsg nope'; msg.textContent = tries > 1 ? help : 'Not yet. Try again.'; }
              }
              inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); test(); } });
              return { node: h('div', { class: 'crow' }, h('label', { for: id }, label), h('div', { class: 'row', style: 'flex-wrap:nowrap' }, h('b', money ? {} : { style: 'visibility:hidden', 'aria-hidden': 'true' }, '$'), inp, b), msg), inp };
            };
            const rows = [row('SLE: cost of one incident', sle, `${usd(r.av)} × ${r.ef} = ${usd(sle)}`, true), row('ARO: times a year', r.aro, r.aro < 1 ? `1 ÷ ${Math.round(1 / r.aro)} = ${r.aro}` : `It happens ${r.aro} times a year.`), row('ALE: cost in an average year', ale, `${usd(sle)} × ${r.aro} = ${usd(ale)}`, true)];
            const box = h('div', { class: 'crows' }, rows[0].node); let step = 0;
            const next = () => { step++; if (step < 3) { box.append(rows[step].node); rows[step].inp.focus({ preventScroll: true }); } else ask(); };
            const ask = () => {
              const q = chipRow('Should they buy it?', opts.map((t, v) => ({ t, v })), v => {
                const ok = v === r.ans; if (!ok) slip = true;
                [...q.querySelectorAll('.chip')].forEach((c, i) => { c.disabled = true; c.setAttribute('aria-pressed', 'false'); if (i === r.ans) c.classList.add('ok'); else if (i === v) c.classList.add('no'); });
                if (!slip) first++;
                const say = r.ans === 2 ? `The laptops alone lose only ${usd(ale)} a year, so the math says no. But the records are worth far more than the laptops, and the law does not ask about the price.` : `The control saves ${usd(save)} a year and costs ${usd(r.cost)}. ${save > r.cost ? `The company is ${usd(save - r.cost)} better off each year.` : `The company would lose ${usd(r.cost - save)} a year. Insurance or accepting the risk makes more sense.`}`;
                fill(res, verdict(ok, h('p', {}, say)), h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < R.length ? show(true) : end(); } }, at + 1 < R.length ? 'Next risk' : 'See results'));
              });
              fill(res, h('div', { class: 'bigcard', style: 'margin-top:18px' }, r.c), q);
            };
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Risk ${at + 1} of ${R.length}`), h('span', {}, `${first} without a mistake`)), head, box, res);
            if (focus) head.focus({ preventScroll: true });
          }
          const end = () => { fill(root, h('h4', { class: 'endh' }, `${first} of ${R.length} without a mistake`), h('p', {}, 'Two controls paid for themselves, one did not, and one was required no matter what the math said. Real risk decisions look just like that.'), h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { at = 0; first = 0; show(true); } }, 'Do it again')); done(`Priced ${R.length} risks.`); };
          show();
          return root;
        }
      },
      {
        kind: 'custom', title: 'Fill in the heat map',
        intro: 'Read each risk, and select the square where it belongs. The scale is on the edges of the map.',
        render(done) {
          const R = shuffle([
            ['Ransomware on the file server', 'Similar companies are hit about once a year. It would cost about $300,000.', 1, 2],
            ['Lost visitor badges', 'It happens several times a month. A new badge costs $15.', 2, 0],
            ['The office floods', 'The last flood was 40 years ago. The damage would be about $400,000.', 0, 2],
            ['A stolen laptop', 'It happens about once a year. The laptops are encrypted, so each one costs $2,000 to replace.', 1, 1],
            ['A fake invoice is paid', 'It works on somebody several times a year, for about $9,000 each time.', 2, 1],
            ['The lobby screen fails', 'It has happened once in 15 years. A new screen costs $300.', 0, 0]
          ]), L = ['Low', 'Medium', 'High'], often = ['less than once in 10 years', 'about once a year', 'many times a year'], price = ['under $1,000', 'up to $50,000', 'more than $50,000'], score = (a, b) => (a + b >= 3 ? 2 : a + b === 2 ? 1 : 0);
          let at = 0, right = 0, tries = 0; const placed = {}, root = h('div', { class: 'panel' });
          function grid(live) {
            const rows = [2, 1, 0].map(im => h('tr', {}, h('th', { scope: 'row' }, L[im], h('small', {}, price[im])), [0, 1, 2].map(li => {
              const here = R.map((r, i) => [r, i]).filter(([r, i]) => placed[i] && r[2] === li && r[3] === im).map(([, i]) => i + 1), s = score(li, im);
              return h('td', {}, h('button', { type: 'button', class: 'hm hm' + s, disabled: !live, onclick: () => pick(li, im) }, h('span', { class: 'sr' }, `Likelihood ${L[li].toLowerCase()}, impact ${L[im].toLowerCase()}: `), h('span', { class: 'lv' }, L[s]), here.map(n => h('b', {}, n))));
            })));
            return h('table', { class: 'heat' }, h('caption', {}, 'Impact goes up. Likelihood goes to the right.'), h('tbody', {}, rows), h('tfoot', {}, h('tr', {}, h('td', {}), L.map((t, i) => h('th', { scope: 'col' }, t, h('small', {}, often[i]))))));
          }
          function pick(li, im) {
            const r = R[at], okL = li === r[2], okI = im === r[3], res = root.querySelector('.res');
            if (okL && okI) {
              if (!tries) right++; placed[at] = true; tries = 0; const s = score(li, im);
              root.querySelector('table').replaceWith(grid(false));
              const b = h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < R.length ? show(true) : end(); } }, at + 1 < R.length ? 'Next risk' : 'See the register');
              fill(res, verdict(true, h('p', {}, `Likelihood ${L[li].toLowerCase()}, impact ${L[im].toLowerCase()}. That makes it a ${L[s].toLowerCase()} risk.`)), b); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: glide() });
            } else { tries++; fill(res, h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, okL ? 'Right column, wrong row' : okI ? 'Right row, wrong column' : 'Not there'), h('p', {}, okL ? 'Look at the cost again.' : okI ? 'Look again at how often it happens.' : 'Check both facts against the scale on the edges.'))); }
          }
          function show(focus) {
            const r = R[at], head = h('div', { class: 'bigcard', tabindex: '-1' }, `${at + 1}. ${r[0]}`, h('small', {}, r[1]));
            fill(root, h('div', { class: 'tally' }, h('span', {}, `Risk ${at + 1} of ${R.length}`), h('span', {}, `${right} right on the first try`)), head, grid(true), h('div', { class: 'res' }));
            if (focus) { head.focus({ preventScroll: true }); if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start', behavior: glide() }); }
          }
          function end() {
            const list = R.map((r, i) => ({ r, i, s: score(r[2], r[3]) })).sort((a, b) => b.s - a.s || b.r[3] - a.r[3]);
            fill(root, h('h4', { class: 'endh' }, `${right} of ${R.length} right on the first try`), h('p', { style: 'margin-bottom:10px' }, 'This is your risk register, with the most urgent risks first.'), grid(false),
              h('ol', { class: 'plain' }, list.map(x => h('li', {}, h('b', {}, x.r[0]), `: ${L[x.s].toLowerCase()} risk (number ${x.i + 1} on the map)`))), h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => { at = right = tries = 0; Object.keys(placed).forEach(k => delete placed[k]); show(true); } }, 'Start again'));
            done(`Placed ${R.length} risks on the map.`);
          }
          show();
          return root;
        }
      },
      {
        kind: 'sort', title: 'Name the treatment',
        ask: [{ label: 'They chose to', opts: ['Mitigate', 'Transfer', 'Accept', 'Avoid'] }],
        cards: [
          ['A shop buys cyber insurance.', 'Transfer', 'The insurance company will pay part of the cost.'],
          ['A contract says that the vendor pays for any damage that it causes.', 'Transfer', 'The contract moves the cost to the vendor.'],
          ['A company turns on MFA for every account.', 'Mitigate', 'Stolen passwords become much less useful.'],
          ['A bank adds a second firewall and trains its staff.', 'Mitigate', 'Both make a successful attack less likely.'],
          ['An online store decides never to keep card numbers.', 'Avoid', 'Data that you do not have cannot be stolen from you.'],
          ['A library shuts down an old booking system that nobody needs.', 'Avoid', 'The activity stops, and the risk ends with it.'],
          ['A manager signs a form: the old printer stays until July, and we understand the danger.', 'Accept', 'The risk is known, owned, written down, and limited in time.'],
          ['Fixing a flaw would cost $90,000. The expected loss is $300 a year. The owner documents the decision to leave it.', 'Accept', 'The fix costs far more than the risk.']
        ]
      },
      {
        kind: 'match', title: 'Say it in risk language',
        pairs: [
          ['The risk before any controls', 'Inherent risk'],
          ['The risk that is left after the controls', 'Residual risk'],
          ['How much risk the leaders will take overall', 'Risk appetite'],
          ['The line that forces somebody to act', 'Risk threshold'],
          ['The person who has the authority and budget to decide', 'Risk owner'],
          ['A number that warns that a risk is growing', 'Key risk indicator'],
          ['The study that finds the critical parts of the business', 'Business impact analysis']
        ]
      }
    ]
  },
  terms: [
    ['Risk register', 'The list of all known risks, with owner, rating, treatment, and review date.'],
    ['Risk owner', 'The person with the authority and budget to decide how a risk is treated.'],
    ['Qualitative analysis', 'Rating risk in words, such as low, medium, and high.'],
    ['Quantitative analysis', 'Putting a price on risk.'],
    ['SLE', 'Single loss expectancy: asset value × exposure factor.'],
    ['ARO', 'Annualized rate of occurrence: how many times a year it is expected.'],
    ['ALE', 'Annualized loss expectancy: SLE × ARO.'],
    ['Exposure factor', 'The share of the value that is lost in one incident.'],
    ['Inherent risk', 'Risk before controls.'],
    ['Residual risk', 'Risk that remains after controls.'],
    ['Risk appetite', 'How much risk the leaders are willing to take overall.'],
    ['Risk tolerance', 'How much variation is acceptable for one specific risk.'],
    ['BIA', 'Business impact analysis: finds critical functions and what it costs if they stop.'],
    ['KRI', 'Key risk indicator: a number that warns that a risk is growing.']
  ],
  quiz: [
    {
      q: 'A server is worth $50,000. A fire would destroy 40 percent of its value. A fire is expected once every 10 years. What is the ALE?',
      a: ['$2,000', '$20,000', '$5,000', '$200,000'],
      why: 'SLE = $50,000 × 0.4 = $20,000. ARO = 1 ÷ 10 = 0.1. ALE = $20,000 × 0.1 = $2,000 a year.'
    },
    {
      q: 'A company buys cyber insurance. Which risk treatment is this?',
      a: ['Transfer', 'Avoid', 'Accept', 'Mitigate'],
      why: 'Part of the financial cost moves to the insurer. The company is still responsible for the data.'
    },
    {
      q: 'All of the planned controls are in place, and some risk is still there. What is it called?',
      a: ['Residual risk', 'Inherent risk', 'Risk appetite', 'Risk avoidance'],
      why: 'Residual means "left over." Inherent risk is the amount before any controls.'
    },
    {
      q: 'A team rates each risk as low, medium, or high, based on experience. What kind of analysis is this?',
      a: ['Qualitative', 'Quantitative', 'Annualized', 'Residual'],
      why: 'Words and categories are qualitative. Dollar amounts are quantitative.'
    },
    {
      q: 'Which study finds out which business functions are critical and what happens when they stop?',
      a: ['A business impact analysis', 'A penetration test', 'A vulnerability scan', 'A gap analysis'],
      why: 'The BIA also sets the recovery targets (RTO and RPO) and the order of recovery.'
    },
    {
      q: 'An old system cannot be patched for 90 days. The risk owner signs a document that explains why and when it ends. What is this?',
      a: ['Risk acceptance with a formal exception', 'Risk avoidance by ending the activity', 'Risk transfer through an insurance policy', 'A key risk indicator with a threshold'],
      why: 'The risk is known, owned, documented, and limited in time. That is proper acceptance.'
    }
  ],
  exam: [
    {
      q: 'A risk has an ALE of $30,000. A control that costs $12,000 a year would cut the loss in half. What should the company conclude?',
      a: ['The control is worth it, because it saves $15,000 and costs $12,000', 'The control is not worth it, because the ALE does not drop to zero', 'The control saves $30,000 a year', 'The control costs more than it saves'],
      why: 'Half of $30,000 is $15,000. After paying $12,000, the company is $3,000 better off each year.'
    },
    {
      q: 'The leaders of a startup accept more risk than usual so that the company can grow quickly. How would you describe their risk appetite?',
      a: ['Expansionary', 'Conservative', 'Neutral', 'Residual'],
      why: 'An expansionary appetite accepts more risk for growth. A conservative one prefers safety.'
    },
    {
      q: 'A company learns that a feature in its app reveals where customers live. It removes the feature. Which treatment is this?',
      a: ['Avoid', 'Mitigate', 'Transfer', 'Accept'],
      why: 'The activity that creates the risk has stopped. Mitigation would keep the feature and make it safer.'
    },
    {
      q: 'Match each term with its meaning.',
      match: [['SLE', 'Cost of one incident'], ['ARO', 'Incidents in a year'], ['ALE', 'Cost in an average year'], ['Exposure factor', 'Percent of the value lost']],
      extra: ['Time needed to recover'],
      why: 'AV × EF = SLE, and SLE × ARO = ALE. The time needed to recover is about RTO, not about money.'
    }
  ]
});
