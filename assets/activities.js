/* The hands-on activities. An activity has one or more parts, and each part names its kind:
     sort   pick a label for each card              cards: [[text, answer or [answers], why], ...]
     order  put steps in order                      items: [[step, detail], ...] in the right order
     match  pair up two columns                     pairs: [[left, right], ...]
     cases  read a scene or a log, then decide      cases: [{ scene, ex, q, a, why }, ...]
     spot   select the lines that are a problem     lines: [[text, why it is a problem (leave out if fine)], ...]
     story  a decision that changes what is next    nodes: { start: { t, ex, opts: [...] }, ... }
     custom anything a lesson draws for itself      render(done) returns an element */
'use strict';

const KINDS = {};

function activityView(A, onAllDone) {
  const parts = A.parts, finishedParts = new Set();
  const root = h('div', { class: 'act' }, h('h2', { tabindex: '-1' }, A.title), h('p', { class: 'intro', html: inline(A.intro) }));
  parts.forEach((p, i) => {
    const note = h('p', { class: 'partdone', role: 'status' });
    const done = msg => {
      finishedParts.add(i);
      fill(note, icon('check'), h('span', {}, msg || 'Part complete.'));
      if (finishedParts.size === parts.length) onAllDone();
    };
    root.append(h('section', { class: 'part' },
      parts.length > 1 && h('h3', {}, `Part ${i + 1}: ${p.title}`),
      p.intro && h('p', { class: 'intro', html: inline(p.intro) }),
      p.kind === 'custom' ? p.render(done) : KINDS[p.kind](p, done), note));
  });
  return root;
}

/* Pick a label (or several) for each card. */
KINDS.sort = (p, done) => {
  const asks = p.ask, root = h('div', { class: 'panel' });
  let deck, at, right, missed;
  const start = cards => { deck = cards; at = 0; right = 0; missed = []; show(); };
  function show(focus) {
    const [text, answer, why] = deck[at], want = [answer].flat(), picks = asks.map(() => null);
    const tally = h('div', { class: 'tally' }, h('span', {}, `Card ${at + 1} of ${deck.length}`), h('span', {}, `${right} right so far`));
    const card = h('div', { class: 'bigcard', tabindex: '-1', html: inline(text) });
    const after = h('div', { class: 'res' });
    const rows = asks.map((ask, r) => {
      const chips = ask.opts.map(o => h('button', { class: 'chip', type: 'button', 'aria-pressed': 'false', onclick: () => {
        picks[r] = o; chips.forEach((c, i) => c.setAttribute('aria-pressed', String(ask.opts[i] === o)));
        if (picks.every(Boolean)) asks.length === 1 ? check() : ready();
      } }, o));
      return { chips, node: h('div', { class: 'picks', role: 'group', 'aria-label': ask.label }, h('b', {}, ask.label), h('div', { class: 'chips' }, chips)) };
    });
    const ready = () => { if (!after.firstChild) after.append(h('button', { class: 'btn', type: 'button', onclick: check }, 'Check')); };
    function check() {
      const ok = want.every((w, r) => picks[r] === w);
      if (ok) right++; else missed.push(deck[at]);
      rows.forEach((row, r) => row.chips.forEach((c, i) => {
        c.disabled = true; const o = asks[r].opts[i];
        if (o === want[r]) c.classList.add('ok'); else if (o === picks[r]) c.classList.add('no');
        c.setAttribute('aria-pressed', 'false');
      }));
      const next = h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < deck.length ? show(true) : end(); } }, at + 1 < deck.length ? 'Next card' : 'See results');
      fill(after, verdict(ok, h('p', { html: inline((ok ? '' : `**${want.join(', ')}.** `) + why) })), next);
      next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest', behavior: glide() });
    }
    fill(root, tally, card, rows.map(r => r.node), after);
    if (focus) card.focus({ preventScroll: true });
  }
  function end() {
    fill(root, h('h4', { class: 'endh' }, `${right} of ${deck.length} right`),
      missed.length ? h('ul', { class: 'missed' }, missed.map(([t, a, w]) => h('li', { html: `<p>${inline(t)}</p><p><strong>${esc([a].flat().join(', '))}.</strong> ${inline(w)}</p>` }))) : h('p', {}, 'Nothing missed.'),
      h('div', { class: 'row', style: 'margin-top:16px' }, missed.length ? h('button', { class: 'btn', type: 'button', onclick: () => start(shuffle(missed)) }, 'Redo the ones I missed') : null,
        h('button', { class: 'btn alt', type: 'button', onclick: () => start(pick()) }, 'New set')));
    done(`Sorted ${right} of ${deck.length} correctly.`);
  }
  const pick = () => shuffle(p.cards).slice(0, p.n || p.cards.length);
  start(pick());
  return root;
};

/* Put the steps in order. Buttons work for touch and keyboard; a mouse can also drag. */
KINDS.order = (p, done) => {
  const n = p.items.length;
  let order, tries = 0, dragging = null;
  do order = shuffle([...Array(n).keys()]); while (order.every((x, i) => x === i));
  const list = h('ol', { class: 'ord' }), after = h('div', { class: 'res' }), root = h('div', { class: 'panel' }, list, after);
  function draw(marks, focus) {
    fill(list, order.map((x, i) => {
      const li = h('li', { draggable: 'true', class: marks ? (x === i ? 'ok' : 'no') : '' },
        h('div', {}, h('b', { html: inline(p.items[x][0]) }), p.items[x][1] && h('small', { html: inline(p.items[x][1]) })),
        h('div', { class: 'mv' },
          h('button', { type: 'button', disabled: i === 0, 'aria-label': `Move "${p.items[x][0]}" up`, onclick: () => move(i, i - 1, 'up') }, icon('up')),
          h('button', { type: 'button', disabled: i === n - 1, 'aria-label': `Move "${p.items[x][0]}" down`, onclick: () => move(i, i + 1, 'down') }, icon('down'))));
      li.addEventListener('dragstart', e => { dragging = x; li.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); });
      li.addEventListener('dragend', () => { dragging = null; draw(); });
      li.addEventListener('dragover', e => {
        e.preventDefault(); if (dragging == null || dragging === x) return;
        const from = order.indexOf(dragging), to = order.indexOf(x);
        order.splice(to, 0, order.splice(from, 1)[0]);
        const nodes = [...list.children], me = nodes.find(k => k.classList.contains('drag'));
        to > from ? li.after(me) : li.before(me);
      });
      return li;
    }));
    if (focus) { const b = list.children[focus[0]].querySelectorAll('button'), want = b[focus[1] === 'up' ? 0 : 1]; (want.disabled ? b[focus[1] === 'up' ? 1 : 0] : want).focus(); }
  }
  function move(i, j, dir) { order.splice(j, 0, order.splice(i, 1)[0]); draw(null, [j, dir]); }
  const why = () => p.why && h('p', { html: inline(p.why) });
  const buttons = h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => {
    tries++; const ok = order.every((x, i) => x === i), placed = order.filter((x, i) => x === i).length;
    draw(true);
    if (ok) { fill(after, verdict(true, why())); done(tries === 1 ? 'Right order on the first try.' : `Right order in ${tries} tries.`); }
    else fill(after, h('div', { class: 'fb no', role: 'status' }, h('b', { class: 'h' }, `${placed} of ${n} in the right place`), h('p', {}, 'Move the red ones and check again.')), buttons,
      tries > 1 && h('button', { class: 'btn alt', type: 'button', style: 'margin-top:12px', onclick: () => { order = [...Array(n).keys()]; draw(true); fill(after, why()); done('Reviewed the right order.'); } }, 'Show me the right order'));
  } }, 'Check my order'));
  draw(); after.append(buttons);
  return root;
};

/* Pair up two columns: choose one side, then the other. */
KINDS.match = (p, done) => {
  const pairs = p.n ? shuffle(p.pairs).slice(0, p.n) : p.pairs, L = shuffle(pairs.map((x, i) => i)), R = shuffle(pairs.map((x, i) => i));
  let left = null, right = null, found = 0, wrong = 0;
  const say = h('p', { class: 'tally', role: 'status' }, `Choose one from each side. ${pairs.length} pairs to find.`);
  const make = (i, side) => {
    const b = h('button', { class: 'pair', type: 'button', 'aria-pressed': 'false', html: inline(pairs[i][side]), onclick: () => {
      if (b.classList.contains('ok')) return;
      const col = side ? rs : ls; col.forEach(x => x.el.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      if (side) right = i; else left = i;
      if (left != null && right != null) test();
    } });
    return { i, el: b };
  };
  const ls = L.map(i => make(i, 0)), rs = R.map(i => make(i, 1));
  function test() {
    const a = ls.find(x => x.i === left).el, b = rs.find(x => x.i === right).el, same = left === right || pairs[left][1] === pairs[right][1];
    const pairIndex = left; left = right = null;
    [a, b].forEach(x => x.setAttribute('aria-pressed', 'false'));
    if (same) {
      found++;
      [a, b].forEach(x => { x.classList.add('ok'); x.prepend(h('span', { class: 'tag' }, found)); });
      say.textContent = found < pairs.length ? `Match. ${pairs.length - found} to go.` : `All ${pairs.length} matched${wrong ? ` with ${plural(wrong, 'wrong try', 'wrong tries')}` : ' without a miss'}.`;
      if (found === pairs.length) { if (p.why) root.append(h('div', { class: 'res', html: `<p>${inline(p.why)}</p>` })); done(say.textContent); }
    } else {
      wrong++; say.textContent = `Those two do not go together.${pairs[pairIndex][2] ? ' ' + pairs[pairIndex][2] : ''} Try again.`;
      [a, b].forEach(x => { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 900); });
    }
  }
  const long = side => pairs.reduce((n, x) => n + x[side].length, 0);
  const root = h('div', { class: 'panel' }, say, h('div', { class: long(0) > long(1) ? 'pairs flip' : 'pairs' }, h('div', { class: 'col' }, ls.map(x => x.el)), h('div', { class: 'col' }, rs.map(x => x.el))));
  return root;
};

/* Read the evidence and make a call. Uses the quiz engine without saving scores. */
KINDS.cases = (p, done) => h('div', { class: 'panel' }, quizView(p.n ? shuffle(p.cases).slice(0, p.n) : p.cases, (right, total) => {
  done(`${right} of ${total} cases solved.`);
  return h('p', { style: 'font-size:20px' }, right === total ? 'You solved every case.' : `You solved ${right} of ${total}.`);
}));

/* Select the risky lines in a file, a rule list, or a log. */
KINDS.spot = (p, done) => {
  const total = p.lines.filter(l => l[1]).length, on = new Set();
  const after = h('div', { class: 'res' }), count = h('span', {});
  const draw = () => { count.textContent = `${on.size} selected`; };
  const rows = p.lines.map((l, i) => {
    const b = h('button', { type: 'button', class: 'line', 'aria-pressed': 'false', onclick: () => { on.has(i) ? on.delete(i) : on.add(i); b.setAttribute('aria-pressed', String(on.has(i))); draw(); } }, h('span', { class: 'ln' }, i + 1), h('span', { class: 'mono' }, l[0]));
    return h('li', {}, b);
  });
  const check = h('button', { class: 'btn', type: 'button', onclick: () => {
    let hit = 0, extra = 0;
    rows.forEach((li, i) => {
      const bad = p.lines[i][1], b = li.firstChild; b.disabled = true;
      if (bad) { if (on.has(i)) hit++; b.classList.add(on.has(i) ? 'ok' : 'miss'); li.append(h('p', { html: (on.has(i) ? '' : '<strong>Missed.</strong> ') + inline(bad) })); }
      else if (on.has(i)) { extra++; b.classList.add('no'); li.append(h('p', {}, 'This line is fine.')); }
    });
    const msg = `Found ${hit} of ${total}${extra ? `, with ${plural(extra, 'false alarm')}` : ''}.`;
    fill(after, h('p', { style: 'font-weight:700;font-size:19px', role: 'status' }, msg), p.why && h('p', { style: 'margin-top:6px', html: inline(p.why) }),
      h('button', { class: 'btn alt', type: 'button', style: 'margin-top:14px', onclick: () => root.replaceWith(KINDS.spot(p, done)) }, 'Try again'));
    done(msg);
  } }, 'Check my picks');
  draw(); after.append(check);
  const root = h('div', { class: 'panel' }, h('div', { class: 'tally' }, h('span', {}, `Find ${total} problems`), count), h('ol', { class: 'spot' }, rows), after);
  return root;
};

/* A story where each choice leads somewhere. opts: [{ t: label, say: what happened, to: next node, good: true }] */
KINDS.story = (p, done) => {
  const root = h('div', { class: 'panel' });
  let trail = [], best = 0;
  function go(id, focus) {
    const n = p.nodes[id];
    const head = h('div', { class: 'bigcard md', tabindex: '-1', html: md(n.t) });
    const ex = n.ex && h('pre', { class: 'log', tabindex: '0', html: esc(n.ex) });
    if (!n.opts) {
      fill(root, head, ex, h('h4', { class: 'endh' }, `Best call on ${best} of ${trail.length} decisions`),
        h('ol', { class: 'trail' }, trail.map(x => h('li', { class: x.good ? 'ok' : 'no' }, icon(x.good ? 'check' : 'cross', x.good ? 'Best call' : 'Not the best call'), h('div', { html: `<b>${inline(x.t)}</b><p>${inline(x.say)}</p>` })))),
        h('button', { class: 'btn alt', type: 'button', onclick: () => { trail = []; best = 0; go('start', true); } }, 'Play it again'));
      done(`Finished with ${best} of ${trail.length} best calls.`);
    } else {
      const after = h('div', { class: 'res' });
      const opts = shuffle(n.opts).map(o => h('button', { class: 'opt', type: 'button', onclick: e => {
        trail.push(o); if (o.good) best++;
        opts.forEach(b => { b.disabled = true; });
        e.currentTarget.classList.add(o.good ? 'ok' : 'no'); e.currentTarget.firstChild.append(icon(o.good ? 'check' : 'cross'));
        const c = h('button', { class: 'btn', type: 'button', onclick: () => go(o.to, true) }, 'Continue');
        fill(after, h('div', { class: 'fb ' + (o.good ? 'ok' : 'no'), role: 'status' }, h('b', { class: 'h' }, o.good ? 'Good call' : 'There was a better call'), h('p', { html: inline(o.say) })), c);
        c.focus({ preventScroll: true }); c.scrollIntoView({ block: 'nearest', behavior: glide() });
      } }, h('span', { class: 'bx' }), h('span', { html: inline(o.t) })));
      fill(root, h('div', { class: 'tally' }, h('span', {}, `Decision ${trail.length + 1}`)), head, ex, n.q && h('p', { style: 'font-weight:700;margin-top:18px', html: inline(n.q) }), h('ul', { class: 'opts' }, opts.map(o => h('li', {}, o))), after);
    }
    if (focus) { head.focus({ preventScroll: true }); if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start', behavior: glide() }); }
  }
  go('start');
  return root;
};

/* A chip group for custom activities: chips(['a','b'], value => ...) */
function chipRow(label, opts, onpick, value) {
  const chips = opts.map(o => h('button', { class: 'chip', type: 'button', 'aria-pressed': String((o.v ?? o) === value), onclick: () => {
    chips.forEach((c, i) => c.setAttribute('aria-pressed', String(opts[i] === o))); onpick(o.v ?? o);
  } }, o.t ?? o));
  return h('div', { class: 'picks', role: 'group', 'aria-label': label }, h('b', {}, label), h('div', { class: 'chips' }, chips));
}

/* SHA-256 written out, so the hashing labs work offline and without a secure (https) address. */
function sha256(text) {
  const bytes = [...new TextEncoder().encode(text)], len = bytes.length * 8;
  const primes = []; for (let n = 2; primes.length < 64; n++) if (primes.every(p => n % p)) primes.push(n);
  const frac = x => Math.floor((x - Math.floor(x)) * 2 ** 32) | 0;
  const K = primes.map(p => frac(Math.cbrt(p))), H = primes.slice(0, 8).map(p => frac(Math.sqrt(p)));
  bytes.push(0x80); while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(Math.floor(len / 2 ** (i * 8)) & 255);
  const rot = (x, n) => (x >>> n) | (x << (32 - n));
  for (let at = 0; at < bytes.length; at += 64) {
    const w = []; for (let i = 0; i < 64; i++) {
      if (i < 16) w[i] = bytes[at + i * 4] << 24 | bytes[at + i * 4 + 1] << 16 | bytes[at + i * 4 + 2] << 8 | bytes[at + i * 4 + 3];
      else { const a = w[i - 15], b = w[i - 2]; w[i] = (w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + w[i - 7] + (rot(b, 17) ^ rot(b, 19) ^ (b >>> 10))) | 0; }
    }
    let [a, b, c, d, e, f, g, h2] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h2 + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h2 = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, h2].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}
