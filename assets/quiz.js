/* Mini-quizzes, domain checkpoints, and the practice exam.
   A question: { q, a: [right answers first, then wrong ones], n: how many are right (1 if left out),
                 why, ex: optional log or output to read }
   A matching question: { q, match: [[left, right], ...], extra: [unused rights], why } */
'use strict';

function questionId(id, pool, n) { return id + (pool === 'exam' ? 'x' : 'q') + n; }
function pool(id, which) {
  const L = LESSONS[id], out = [];
  if (which !== 'exam') (L.quiz || []).forEach((q, n) => out.push(Object.assign({ key: questionId(id, 'quiz', n), lesson: id }, q)));
  if (which !== 'quiz') (L.exam || []).forEach((q, n) => out.push(Object.assign({ key: questionId(id, 'exam', n), lesson: id, examOnly: true }, q)));
  return out;
}
function findQuestion(key) {
  const m = key.match(/^(\d\.\d)([qx])(\d+)$/), L = m && LESSONS[m[1]];
  const q = L && (m[2] === 'x' ? L.exam : L.quiz)[+m[3]];
  return q && Object.assign({ key, lesson: m[1] }, q);
}

// Fix the order of the choices once, so a question looks the same when you come back to it.
function deal(q) {
  if (q.match) return { key: q.key, order: shuffle(q.match.map((p, i) => i)), picks: {} };
  return { key: q.key, order: shuffle(q.a.map((x, i) => i)), picks: [] };
}
function isRight(q, d) {
  if (q.match) return q.match.every((p, i) => d.picks[i] === p[1]);
  const n = q.n || 1;
  return d.picks.length === n && d.picks.every(i => i < n);
}
const answered = (q, d) => q.match ? q.match.every((p, i) => d.picks[i]) : d.picks.length === (q.n || 1);

function answerText(q) {
  if (q.match) return h('ul', {}, q.match.map(p => h('li', { html: inline(`**${p[0]}**: ${p[1]}`) })));
  return h('span', { html: q.a.slice(0, q.n || 1).map(inline).join('; ') });
}

// Draws one question. When locked, it shows which choices were right.
function questionCard(q, d, { locked, onpick, heading }) {
  const n = q.n || 1;
  const title = h('h2', { tabindex: '-1', html: inline(q.q) });
  const box = h('div', { class: 'q' }, heading, title, q.ex && h('pre', { class: 'log', tabindex: '0', html: esc(q.ex) }));
  if (q.match) {
    const rights = shuffle([...new Set(q.match.map(p => p[1]).concat(q.extra || []))]).sort();
    box.append(h('p', { class: 'hint' }, 'Match every row. A choice may be used once, more than once, or not at all.'));
    box.append(h('div', { class: 'matchq' }, d.order.map(i => {
      const ok = d.picks[i] === q.match[i][1];
      const sel = h('select', { disabled: locked, onchange: e => { d.picks[i] = e.target.value; onpick && onpick(); } },
        h('option', { value: '' }, 'Choose'), rights.map(r => h('option', { value: r }, r)));
      sel.value = d.picks[i] || '';
      return h('label', { class: locked ? (ok ? 'ok' : 'no') : '' }, h('span', { html: inline(q.match[i][0]) }), sel,
        locked && !ok && h('span', { class: 'fix' }, 'Answer: ' + q.match[i][1]));
    })));
    return box;
  }
  if (n > 1) box.append(h('p', { class: 'hint' }, `Choose ${['', '', 'two', 'three', 'four'][n]}.`));
  const list = h('ul', { class: 'opts', role: n > 1 ? 'group' : 'radiogroup', 'aria-label': 'Answer choices' });
  const buttons = d.order.map(i => {
    const on = d.picks.includes(i), good = i < n;
    const b = h('button', {
      type: 'button', class: 'opt' + (n > 1 ? ' multi' : '') + (locked && good ? ' ok' : locked && on ? ' no' : ''),
      role: n > 1 ? 'checkbox' : 'radio', 'aria-checked': String(on), disabled: locked,
      onclick: () => {
        if (n === 1) d.picks = [i];
        else if (d.picks.includes(i)) d.picks = d.picks.filter(x => x !== i);
        else if (d.picks.length < n) d.picks = d.picks.concat(i);
        d.order.forEach((j, at) => buttons[at].setAttribute('aria-checked', String(d.picks.includes(j))));
        onpick && onpick();
      }
    }, h('span', { class: 'bx' }, locked && good ? icon('check', 'Right answer') : locked && on ? icon('cross', 'Your answer') : null),
      h('span', { html: inline(q.a[i]) }));
    return b;
  });
  if (n === 1) list.addEventListener('keydown', e => {
    const at = buttons.indexOf(document.activeElement), step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (at < 0 || !step) return;
    e.preventDefault(); buttons[(at + step + buttons.length) % buttons.length].focus();
  });
  list.append(...buttons.map(b => h('li', { role: 'presentation' }, b)));
  box.append(list);
  return box;
}

// Remember how each question went, for the weak spots list.
function logAnswer(key, ok) {
  if (!key) return;
  const r = state.qs[key] || [0, 0];
  state.qs[key] = [r[0] + 1, r[1] + (ok ? 1 : 0), ok ? 1 : 0];
  save();
}

// A quiz with feedback after every question. done(right, total, missed) returns extra nodes for the results page.
function quizView(questions, done, noun) {
  const root = h('div', { class: 'quiz' }), all = questions;
  let at = 0, dealt = [], results = [];
  const start = qs => { questions = qs; dealt = qs.map(deal); results = []; at = 0; show(true); };

  function show(quiet) {
    const q = questions[at], d = dealt[at];
    let locked = results[at] !== undefined;
    const bar = h('div', { class: 'qbar', role: 'img', 'aria-label': `Question ${at + 1} of ${questions.length}` },
      questions.map((x, i) => h('i', { class: results[i] === true ? 'ok' : results[i] === false ? 'no' : i === at ? 'on' : '' })));
    const check = h('button', { class: 'btn', type: 'button', disabled: !answered(q, d), onclick: () => {
      const ok = isRight(q, d); results[at] = ok; logAnswer(q.key, ok); show(true);
      const f = root.querySelector('.fb'); f.tabIndex = -1; f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'nearest', behavior: glide() });
    } }, 'Check answer');
    const card = questionCard(q, d, { locked, heading: h('div', {}, h('p', { class: 'muted' }, `${noun || (q.key ? 'Question' : 'Case')} ${at + 1} of ${questions.length}`), q.scene && h('div', { class: 'scene md', html: md(q.scene) })), onpick: () => { check.disabled = !answered(q, d); } });
    fill(root, bar, card);
    if (locked) {
      root.append(verdict(results[at], h('p', { html: inline(q.why) })),
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: () => { at++; at < questions.length ? show() : finish(); } },
          at + 1 < questions.length ? (noun ? 'Next one' : q.key ? 'Next question' : 'Next case') : 'See my score')));
    } else root.append(h('div', { class: 'row' }, check));
    if (!quiet) card.querySelector('h2').focus({ preventScroll: true });
  }
  function finish() {
    const right = results.filter(Boolean).length, missed = questions.filter((q, i) => !results[i]);
    const extra = done(right, questions.length, missed);
    fill(root,
      h('div', { class: 'score', tabindex: '-1' }, h('div', { class: 'n' }, Math.round(right / questions.length * 100) + '%'), h('div', {}, extra)),
      missed.length ? h('section', {}, h('h2', { style: 'font-size:21px' }, 'Go over what you missed'), missedList(missed)) : null,
      h('div', { class: 'row', style: 'margin-top:22px' },
        missed.length && missed.length < questions.length ? h('button', { class: 'btn alt', type: 'button', onclick: () => start(shuffle(missed)) }, 'Retry the ones I missed') : null,
        h('button', { class: 'btn alt', type: 'button', onclick: () => start(shuffle(all)) },
          questions.length === all.length ? 'Take it again' : all[0].key ? 'Take the full quiz again' : 'Do all of them again')));
    root.querySelector('.score').focus({ preventScroll: true });
    root.scrollIntoView({ block: 'start', behavior: glide() });
  }
  start(questions);
  return root;
}
function missedList(qs) {
  return h('ul', { class: 'missed' }, qs.map(q => h('li', {},
    h('p', { html: inline(q.q) }),
    q.ex && h('pre', { class: 'log', tabindex: '0', html: esc(q.ex) }),
    h('div', {}, h('strong', {}, 'Answer: '), answerText(q)),
    h('p', { class: 'muted', html: inline(q.why) }),
    q.lesson && h('a', { href: `#lesson-${slug(q.lesson)}` }, `Review ${q.lesson} ${LESSONS[q.lesson].title}`))));
}

/* ---------- practice exam ---------- */
const EXAMS = {
  full: { name: 'Full practice exam', n: 90, mins: 90 },
  half: { name: 'Half exam', n: 45, mins: 45 },
  short: { name: 'Quick check', n: 20, mins: 20 }
};
// Split n questions across the domains by exam weight, then take turns through each domain's lessons.
function buildExam(n) {
  const raw = COURSE.domains.map(d => n * d.weight / 100), take = raw.map(Math.floor);
  raw.map((r, i) => [r - take[i], i]).sort((a, b) => b[0] - a[0]).slice(0, n - take.reduce((a, b) => a + b, 0)).forEach(x => take[x[1]]++);
  const out = [];
  COURSE.domains.forEach((d, i) => {
    // Least-seen questions first, so a second attempt brings new ones.
    const piles = shuffle(d.ids.filter(id => LESSONS[id])).map(id => shuffle(pool(id)).sort((a, b) => seen(a) - seen(b)));
    let got = 0;
    while (got < take[i] && piles.some(p => p.length)) for (const p of piles) if (got < take[i] && p.length) { out.push(p.shift()); got++; }
  });
  const matching = out.filter(q => q.match), rest = out.filter(q => !q.match);
  return shuffle(matching).concat(shuffle(rest)); // matching tasks come first, like the real exam's hands-on items
}
const seen = q => ((state.qs[q.key] || [0])[0]) * 2 + (q.examOnly ? 0 : 1);

function examPage(root) {
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  addEventListener('hashchange', stop, { once: true });
  lobby(); fillResume();

  function lobby() {
    stop();
    const last = state.exams.slice(-6).reverse();
    fill(root, h('div', { class: 'band' }, h('div', { class: 'wrap' },
      h('h1', { class: 'pt' }, 'Practice exam'),
      h('p', { class: 'lede', style: 'max-width:62ch;margin:12px 0 26px' }, 'Timed, mixed questions in the same domain proportions as the real test. You see your answers and the explanations at the end.'),
      h('div', { class: 'grid3' }, Object.entries(EXAMS).map(([k, e]) => h('div', { class: 'panel' },
        h('h2', { style: 'font-size:22px' }, e.name), h('p', { class: 'muted', style: 'margin:6px 0 16px' }, `${e.n} questions, ${e.mins} minutes`),
        h('button', { class: 'btn' + (k === 'full' ? '' : ' alt'), type: 'button', onclick: () => begin(k) }, 'Start')))),
      last.length ? h('section', { style: 'margin-top:44px' }, h('h2', {}, 'Your attempts'),
        h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ['Date', 'Exam', 'Score', 'Time used'].map(t => h('th', { scope: 'col' }, t)))),
          h('tbody', {}, last.map(x => h('tr', {}, h('td', {}, x.date), h('td', { 'data-l': 'Exam' }, EXAMS[x.kind].name),
            h('td', { 'data-l': 'Score' }, `${Math.round(x.right / x.total * 100)}% (${x.right} of ${x.total})`), h('td', { 'data-l': 'Time used' }, plural(Math.max(1, Math.round(x.secs / 60)), 'minute'))))))) : null,
      h('section', { style: 'margin-top:44px;max-width:70ch' }, h('h2', {}, 'How the real exam works'),
        h('ul', { class: 'plain' },
          h('li', {}, 'Up to 90 questions in 90 minutes: multiple choice plus performance-based tasks you do on screen.'),
          h('li', {}, 'You need 750 on a scale of 100 to 900. CompTIA does not publish how raw points turn into that scale, so this page shows a plain percent.'),
          h('li', {}, 'Performance-based tasks usually take longest. You can flag one, move on, and come back.'),
          h('li', {}, 'There is no penalty for a wrong answer, so never leave one blank.')),
        h('p', { class: 'muted' }, 'A reasonable goal here is 80 percent or better on two full exams in a row before you book the test. That is a study guideline, not a CompTIA rule.')))));
  }
  function begin(kind) {
    const qs = buildExam(EXAMS[kind].n);
    state.running = { kind, at: 0, left: EXAMS[kind].mins * 60, dealt: qs.map(deal), flags: [] };
    save(); resume();
  }
  function resume() {
    const R = state.running, qs = R.dealt.map(d => findQuestion(d.key));
    if (qs.some(q => !q)) { state.running = null; save(); return lobby(); } // the question bank changed since this attempt began
    const clock = h('div', { class: 'clock', role: 'timer' }), nav = h('div', { class: 'nav90' }), main = h('div', { class: 'quiz' });
    const tick = () => { clock.textContent = `${Math.floor(R.left / 60)}:${String(R.left % 60).padStart(2, '0')}`; };
    const turnIn = h('div', {});
    fill(root, h('h1', { class: 'sr' }, EXAMS[R.kind].name), h('div', { class: 'band' }, h('div', { class: 'wrap examq' }, main,
      h('aside', {}, h('p', { class: 'muted' }, 'Time left'), clock, h('p', { class: 'muted', style: 'margin:16px 0 8px' }, 'Questions'), nav,
        h('p', { class: 'muted', style: 'font-size:15px;margin:10px 0 18px' }, 'Shaded means answered. A pink edge means flagged.'), turnIn))));
    const askTurnIn = () => {
      const blank = qs.filter((q, i) => !answered(q, R.dealt[i])).length;
      fill(turnIn, h('p', { style: 'margin-bottom:10px' }, blank ? `${plural(blank, 'question')} still ${blank === 1 ? 'needs' : 'need'} an answer. Finish anyway?` : 'Finish and see your score?'),
        h('div', { class: 'row' }, h('button', { class: 'btn small', type: 'button', onclick: grade }, 'Finish'), h('button', { class: 'btn small alt', type: 'button', onclick: offer }, 'Keep going')));
      turnIn.querySelector('button').focus();
    };
    const offer = () => fill(turnIn, h('div', { class: 'row' }, h('button', { class: 'btn small', type: 'button', onclick: askTurnIn }, 'Finish exam'),
      h('button', { class: 'btn small alt', type: 'button', onclick: () => { save(); lobby(); fillResume(); } }, 'Pause')));
    function drawNav() {
      fill(nav, qs.map((q, i) => h('button', { type: 'button', class: (answered(q, R.dealt[i]) ? 'a ' : '') + (R.flags.includes(i) ? 'f' : ''), 'aria-current': i === R.at ? 'true' : null,
        'aria-label': `Question ${i + 1}${answered(q, R.dealt[i]) ? ', answered' : ''}${R.flags.includes(i) ? ', flagged' : ''}`, onclick: () => go(i) }, i + 1)));
    }
    function go(i) {
      R.at = i; save(); drawNav();
      const flagged = R.flags.includes(i);
      const card = questionCard(qs[i], R.dealt[i], { heading: h('p', { class: 'muted' }, `Question ${i + 1} of ${qs.length}`), onpick: () => { save(); drawNav(); } });
      fill(main, card, h('div', { class: 'row' },
        i > 0 && h('button', { class: 'btn alt', type: 'button', onclick: () => go(i - 1) }, 'Back'),
        i + 1 < qs.length ? h('button', { class: 'btn', type: 'button', onclick: () => go(i + 1) }, 'Next') : h('button', { class: 'btn', type: 'button', onclick: askTurnIn }, 'Finish exam'),
        h('button', { class: 'btn alt', type: 'button', 'aria-pressed': String(flagged), onclick: () => { R.flags = flagged ? R.flags.filter(x => x !== i) : R.flags.concat(i); go(i); } }, flagged ? 'Remove flag' : 'Flag for later')));
      card.querySelector('h2').focus({ preventScroll: true });
      if (main.getBoundingClientRect().top < 0) main.scrollIntoView({ block: 'start' });
    }
    function grade() {
      stop();
      const E = EXAMS[R.kind], right = qs.map((q, i) => isRight(q, R.dealt[i]));
      qs.forEach((q, i) => logAnswer(q.key, right[i]));
      const rec = { kind: R.kind, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), right: right.filter(Boolean).length, total: qs.length, secs: E.mins * 60 - R.left, by: {} };
      qs.forEach((q, i) => { const b = rec.by[q.lesson] = rec.by[q.lesson] || [0, 0]; b[1]++; if (right[i]) b[0]++; });
      state.exams.push(rec); state.running = null; save();
      results(rec, qs.filter((q, i) => !right[i]));
    }
    offer(); tick(); go(R.at);
    stop();
    const end = Date.now() + R.left * 1000; // follow the real clock, since browsers slow timers in hidden tabs
    timer = setInterval(() => {
      R.left = Math.max(0, Math.round((end - Date.now()) / 1000)); tick();
      if (R.left % 10 === 0) save();
      if (!R.left) grade();
    }, 1000);
  }
  function fillResume() {
    if (!state.running) return;
    const R = state.running, n = R.dealt.length;
    root.querySelector('.lede').after(h('div', { class: 'call tip' }, h('b', {}, `${EXAMS[R.kind].name} is paused`),
      h('p', {}, `You are on question ${R.at + 1} of ${n} with ${plural(Math.ceil(R.left / 60), 'minute')} left. Starting a new exam replaces this one.`),
      h('div', { class: 'row', style: 'margin-top:12px' }, h('button', { class: 'btn', type: 'button', onclick: resume }, 'Resume'),
        h('button', { class: 'btn alt', type: 'button', onclick: () => { state.running = null; save(); lobby(); } }, 'Throw it away'))));
  }
  function results(rec, missed) {
    const pct = Math.round(rec.right / rec.total * 100);
    const byDomain = COURSE.domains.map(d => d.ids.reduce((a, id) => rec.by[id] ? [a[0] + rec.by[id][0], a[1] + rec.by[id][1]] : a, [0, 0]));
    const weak = Object.entries(rec.by).filter(([, b]) => b[0] / b[1] < .7).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 6);
    fill(root, h('div', { class: 'band' }, h('div', { class: 'wrap' },
      h('div', { class: 'score', tabindex: '-1' }, h('div', { class: 'n' }, pct + '%'),
        h('div', {}, h('h1', { style: 'font-size:30px' }, `${rec.right} of ${rec.total} right`),
          h('p', {}, pct >= 85 ? 'Strong result. Look over the misses, then try another full exam on a different day.' : pct >= 70 ? 'You are close. The stops below will move your score the most.' : 'Good first look. Work through the stops below, then come back.'))),
      h('div', { class: 'two' },
        h('section', {}, h('h2', {}, 'By domain'), h('table', { class: 'dt' }, h('tbody', {}, COURSE.domains.map((d, i) => h('tr', { 'data-d': d.n },
          h('td', {}, h('div', { class: 'nm' }, bullet(d.n, d.n), d.name)), h('td', { style: 'width:28%' }, h('div', { class: 'meter', style: `--v:${byDomain[i][1] ? byDomain[i][0] / byDomain[i][1] * 100 : 0}` }, h('i'))),
          h('td', { class: 'num' }, `${byDomain[i][0]} of ${byDomain[i][1]}`)))))),
        weak.length ? h('section', {}, h('h2', {}, 'Go back to these stops'), stopList(weak.map(([id, b]) => [id, `${b[0]} of ${b[1]} right`]))) : null),
      missed.length ? h('section', { style: 'margin-top:44px;max-width:80ch' }, h('h2', {}, `${plural(missed.length, 'question')} to go over`), missedList(missed)) : null,
      h('div', { class: 'row', style: 'margin-top:26px' }, h('button', { class: 'btn', type: 'button', onclick: lobby }, 'Back to practice exams')))));
    scrollTo(0, 0); root.querySelector('.score').focus({ preventScroll: true });
  }
}
function stopList(rows) {
  return h('ul', { class: 'todo' }, rows.map(([id, note]) => h('li', { 'data-d': domainOf(id) },
    h('a', { href: `#lesson-${slug(id)}` }, bullet(id, domainOf(id)), h('b', {}, LESSONS[id].title), h('span', { class: 'r' }, note)))));
}
