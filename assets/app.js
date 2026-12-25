/* Pages and navigation. Addresses look like #lesson-1-3-watch, so any step can be linked. */
'use strict';

const NAV = [['map', 'Map'], ['flashcards', 'Flashcards'], ['exam', 'Exam'], ['reference', 'Reference'], ['progress', 'Progress']];

function start() {
  document.body.prepend(h('a', { class: 'skip', href: '#main', onclick: e => { e.preventDefault(); main.focus(); } }, 'Skip to the lesson'), header(), h('main', { id: 'main', tabindex: '-1' }), footer());
  const main = document.getElementById('main');
  addEventListener('hashchange', route);
  addEventListener('resize', reachScrollers);
  route();
}

function header() {
  return h('header', { class: 'top' }, h('div', { class: 'wrap' },
    h('a', { class: 'brand', href: '#map', html: `<svg viewBox="0 0 46 30" aria-hidden="true"><path d="M3 7h22l8 8h10" fill="none" stroke="#1fa8ee" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 23h22l8-8" fill="none" stroke="#17b39a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="33" cy="15" r="6.500" fill="#0a1838" stroke="#fff" stroke-width="4"/></svg><span>${esc(COURSE.title)}</span>` }),
    h('nav', { 'aria-label': 'Main' }, NAV.map(([id, t]) => h('a', { href: '#' + id }, t)))));
}
function footer() {
  return h('footer', { class: 'foot' }, h('div', { class: 'wrap' },
    h('p', {}, `Study course for the CompTIA Security+ ${COURSE.exam} exam. Not affiliated with or endorsed by CompTIA. Security+ is a trademark of CompTIA, Inc.`),
    h('p', {}, 'Videos belong to their creators and play from YouTube. Your progress is saved only in this browser. Try security tools only on systems you own or have written permission to test.')));
}

function route() {
  const root = document.getElementById('main'), key = location.hash.slice(1) || 'map';
  const L = key.match(/^lesson-(\d)-(\d)(?:-(\w+))?$/), C = key.match(/^checkpoint-(\d)$/), R = key.match(/^reference(?:-(\w+))?$/);
  const page = L ? 'lesson' : C ? 'checkpoint' : R ? 'reference' : key;
  document.querySelectorAll('.top nav a').forEach(a => {
    const to = a.getAttribute('href').slice(1), on = to === page || (to === 'map' && (L || C));
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  root.removeAttribute('data-d');
  let title = '';
  if (L && LESSONS[`${L[1]}.${L[2]}`]) title = lessonPage(root, `${L[1]}.${L[2]}`, COURSE.steps.some(s => s[0] === L[3]) ? L[3] : 'read');
  else if (C && COURSE.domains[C[1] - 1]) title = checkpointPage(root, COURSE.domains[C[1] - 1]);
  else if (page === 'flashcards') title = cardsPage(root);
  else if (page === 'exam') { examPage(root); title = 'Practice exam'; }
  else if (page === 'reference') title = referencePage(root, R[1] || '');
  else if (page === 'progress') title = progressPage(root);
  else homePage(root);
  document.title = title ? `${title} | ${COURSE.title}` : COURSE.title;
  scrollTo(0, 0);
  reachScrollers();
}

// On a narrow screen a wide diagram or table scrolls sideways, so let the keyboard reach it.
function reachScrollers() {
  document.querySelectorAll('.fig, .scroll').forEach(el => {
    if (el.scrollWidth > el.clientWidth + 1) el.tabIndex = 0; else el.removeAttribute('tabindex');
  });
}

/* ---------- home: the map ---------- */
function homePage(root) {
  const nx = nextStop(), ids = allIds(), started = ids.some(id => doneCount(id));
  const stopMark = (p, label) => h('span', { class: 'mk', style: `--p:${p}` }, p === 100 ? icon('check', label) : null);
  const lines = COURSE.domains.map(d => h('div', { class: 'lrow', 'data-d': d.n },
    h('div', { class: 'lname' }, bullet(d.n), h('div', {}, h('b', {}, d.name), h('small', {}, `${d.weight}% of the exam`))),
    h('ol', { class: 'stops', style: `--w:${Math.round(d.weight * .62)}px` }, d.ids.map(id => {
      const L = LESSONS[id]; if (!L) return null;
      return h('li', {}, h('a', { class: 'stop' + (id === nx ? ' here' : ''), href: `#lesson-${slug(id)}` },
        stopMark(percent(id), 'Finished'), h('b', {}, id), h('span', { class: 't' }, L.short || L.title),
        h('span', { class: 'sr' }, finished(id) ? '' : `${doneCount(id)} of 5 steps done`)));
    }))));
  const nextCard = nx
    ? h('a', { class: 'next', 'data-d': domainOf(nx), href: `#lesson-${slug(nx)}-${nextStep(nx)}` }, bullet(nx, domainOf(nx)),
      h('small', {}, started ? 'Your next stop' : 'Your first stop'), h('b', {}, LESSONS[nx].title), h('span', { class: 'go' }, doneCount(nx) ? 'Keep going' : 'Start'))
    : h('a', { class: 'next', href: '#exam' }, bullet('27', 1), h('small', {}, 'Every stop finished'), h('b', {}, 'Take a full practice exam'), h('span', { class: 'go' }, 'Start'));

  const fin = ids.filter(finished).length, qz = ids.filter(id => state.quiz[id]), avg = qz.length ? Math.round(qz.reduce((a, id) => a + state.quiz[id].best, 0) / qz.length) : null;
  const left = state.date ? dayOf(state.date) - today() : null;
  const weak = weakSpots();
  fill(root,
    h('section', { class: 'mapband' }, h('div', { class: 'wrap' },
      h('div', { class: 'maphead' }, h('div', {}, h('h1', {}, COURSE.title), h('p', { class: 'sub' }, `All ${ids.length} objectives of the CompTIA ${COURSE.exam} exam. Every stop has a reading, pictures, videos, a hands-on activity, and a quiz.`)), nextCard),
      h('nav', { class: 'map', 'aria-label': 'Course map' }, lines, h('a', { class: 'terminal', href: '#exam' }, h('span', {}, 'Practice exam'), h('small', {}, `${COURSE.examQuestions} questions`))),
      h('div', { class: 'maplegend' }, h('span', {}, stopMark(0), 'Not started'), h('span', {}, stopMark(60), 'Part done'), h('span', {}, stopMark(100), 'Finished'), h('span', {}, 'Thicker lines count for more of the exam')))),
    h('section', { class: 'band' }, h('div', { class: 'wrap two' },
      h('div', {}, h('h2', {}, 'Your progress'),
        h('ul', { class: 'big' }, stat(`${fin} of ${ids.length}`, 'stops finished'), stat(avg == null ? 'None yet' : avg + '%', 'average quiz score'),
          left != null && left >= 0 ? stat(left, left === 1 ? 'day to your exam' : 'days to your exam') : null),
        h('table', { class: 'dt' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Domain'), h('th', { scope: 'col', style: 'width:24%' }, 'Done'), h('th', { scope: 'col', class: 'num' }, 'Checkpoint'))),
          h('tbody', {}, COURSE.domains.map(d => {
            const has = d.ids.filter(id => LESSONS[id]), p = has.length ? Math.round(has.reduce((a, id) => a + percent(id), 0) / has.length) : 0, c = state.checks[d.n];
            return h('tr', { 'data-d': d.n }, h('td', {}, h('div', { class: 'nm' }, bullet(d.n), d.name)), h('td', {}, h('div', { class: 'meter', style: `--v:${p}`, role: 'img', 'aria-label': `${p} percent done` }, h('i'))),
              h('td', { class: 'num' }, h('a', { href: `#checkpoint-${d.n}` }, c != null ? `${c}%, retake` : 'Take it')));
          })))),
      h('div', {}, h('h2', {}, weak.length ? 'Go back to these' : 'How to use this class'),
        weak.length ? [h('p', { class: 'muted' }, 'Stops where your recent answers were shaky.'), stopList(weak)]
          : h('ol', { class: 'plain' }, h('li', {}, 'Go in order, or jump to any stop. Nothing is locked.'), h('li', {}, `A stop is finished when all five steps are done. The quiz step needs ${COURSE.passMark}% or better, and you can retake it.`),
            h('li', {}, 'After the last stop on a line, take that domain’s checkpoint.'), h('li', {}, ['Set your exam date on the ', h('a', { href: '#progress' }, 'Progress'), ' page to get a weekly plan.'])),
        !canSave && h('p', { class: 'call', role: 'status' }, 'This browser is blocking saved data, so your progress will be lost when you close the page.')))),
    h('section', { class: 'band' }, h('div', { class: 'wrap' }, h('h2', {}, 'What happens at each stop'),
      h('ol', { class: 'howit' }, [['Read', 'A plain-English lesson with every term the exam expects.'], ['Picture', 'Diagrams with steps for reading them and a question to check yourself.'], ['Watch', 'Short videos picked for that objective.'], ['Practice', 'Something to do: sort, build, investigate, or decide.'], ['Quiz', 'Six exam-style questions with explanations.']]
        .map(([t, d], i) => h('li', {}, h('span', { class: 'mk' }, i + 1), h('b', {}, t), h('p', {}, d)))))));
}
const stat = (n, label) => h('li', {}, h('b', {}, n), h('span', {}, label));

// Stops with the lowest share of right answers over the last look at each question.
function weakSpots() {
  const by = {};
  for (const [key, r] of Object.entries(state.qs)) {
    const id = key.slice(0, 3); if (!LESSONS[id]) continue;
    const b = by[id] = by[id] || [0, 0]; b[1]++; if (r[2]) b[0]++;
  }
  return Object.entries(by).filter(([, b]) => b[1] >= 3 && b[0] / b[1] < .75).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 5)
    .map(([id, b]) => [id, `${b[0]} of ${b[1]} right`]);
}

/* ---------- lesson ---------- */
const STEP_NOTES = {
  read: L => `${L.mins} min`, picture: L => plural(L.figs.length, 'diagram'), watch: L => plural(L.videos.length, 'video'),
  practice: () => 'Hands-on', quiz: L => state.quiz[L.id] ? `Best ${state.quiz[L.id].best}%` : plural(L.quiz.length, 'question')
};
function lessonPage(root, id, step) {
  const L = LESSONS[id], d = COURSE.domains[domainOf(id) - 1], ids = allIds(), at = ids.indexOf(id);
  root.setAttribute('data-d', d.n);
  const stepsBar = h('nav', { class: 'steps', 'aria-label': 'Steps in this stop' });
  const drawSteps = () => fill(stepsBar, h('div', { class: 'wrap' }, h('ol', {}, COURSE.steps.map(([s, t]) => h('li', { class: stepDone(id, s) ? 'done' : '' },
    h('a', { href: `#lesson-${slug(id)}${s === 'read' ? '' : '-' + s}`, 'aria-current': s === step ? 'step' : null },
      h('span', { class: 'mk' }, stepDone(id, s) ? icon('check', 'Done') : null), h('span', { class: 'lab' }, t), h('small', {}, STEP_NOTES[s](L))))))));
  drawSteps();
  const i = COURSE.steps.findIndex(s => s[0] === step), nextS = COURSE.steps[i + 1];
  const finish = (s = step) => { markStep(id, s); drawSteps(); drawNav(); };
  const nav = h('div', { class: 'stepnav' });
  const goOn = () => { location.hash = nextS ? `#lesson-${slug(id)}-${nextS[0]}` : ids[at + 1] ? `#lesson-${slug(ids[at + 1])}` : '#exam'; };
  function drawNav() {
    const on = stepDone(id, step), lastStop = !ids[at + 1];
    const label = nextS ? `go to ${nextS[1]}` : lastStop ? 'go to the practice exam' : `go to ${ids[at + 1]}`;
    fill(nav,
      step === 'quiz' ? h('button', { class: 'btn' + (on ? '' : ' alt'), type: 'button', onclick: goOn }, label[0].toUpperCase() + label.slice(1))
        : h('button', { class: 'btn', type: 'button', onclick: () => { if (!on) finish(); goOn(); } }, on ? label[0].toUpperCase() + label.slice(1) : `Done, ${label}`),
      on && step !== 'quiz' ? h('button', { class: 'btn alt', type: 'button', onclick: () => { markStep(id, step, false); drawSteps(); drawNav(); } }, 'Mark as not done') : null,
      finished(id) ? h('span', { class: 'muted' }, 'This stop is finished.') : null);
  }
  drawNav();
  const body = { read: readStep, picture: pictureStep, watch: watchStep, practice: practiceStep, quiz: quizStep }[step](L, finish);
  fill(root,
    h('div', { class: 'lhead' }, h('div', { class: 'wrap' },
      h('p', { class: 'crumb' }, h('a', { href: '#map' }, 'Map'), h('span', { 'aria-hidden': 'true' }, '/'), h('span', {}, `Domain ${d.n}: ${d.name}`)),
      h('div', { class: 'lt' }, h('span', { class: 'obj' }, id), h('h1', {}, L.title)),
      step === 'read' && h('p', { class: 'objective' }, `CompTIA says you should be able to: “${L.objective}”`))),
    stepsBar,
    h('div', { class: 'step wrap' }, body, nav),
    h('nav', { class: 'pn', 'aria-label': 'Nearby stops' }, h('div', { class: 'wrap' },
      ids[at - 1] ? h('a', { href: `#lesson-${slug(ids[at - 1])}` }, icon('left'), bullet(ids[at - 1], domainOf(ids[at - 1])), LESSONS[ids[at - 1]].title) : h('span'),
      ids[at + 1] ? h('a', { href: `#lesson-${slug(ids[at + 1])}` }, bullet(ids[at + 1], domainOf(ids[at + 1])), LESSONS[ids[at + 1]].title, icon('right')) : h('a', { href: '#exam' }, 'Practice exam', icon('right')))));
  root.querySelectorAll('.pn svg').forEach(s => { s.style.width = '20px'; });
  return `${id} ${L.title}`;
}

function readStep(L) {
  const figHtml = fid => { const f = L.figs.find(x => x.id === fid); return f ? `<figure><div class="fig">${f.svg}</div><figcaption class="figcap">${inline(f.cap || f.title)}</figcaption></figure>` : ''; };
  const article = h('article', { class: 'md', html: md(L.read, figHtml) });
  const heads = [...article.querySelectorAll('h2')];
  const termsHead = h('h2', { tabindex: '-1' }, 'Key terms');
  const jump = el => { el.scrollIntoView({ behavior: glide(), block: 'start' }); el.focus({ preventScroll: true }); };
  return h('div', { class: 'read' },
    h('div', {}, h('p', { class: 'lede', html: inline(L.big) }),
      h('section', { class: 'goals' }, h('h2', {}, 'After this stop you can'), h('ul', {}, L.goals.map(g => h('li', { html: inline(g) })))),
      article,
      h('section', { class: 'md' }, termsHead, h('p', { class: 'muted' }, 'Say what each one means, then select it to check.'),
        h('div', { class: 'terms' }, L.terms.map(([t, def]) => {
          const b = h('button', { class: 'term', type: 'button', 'aria-pressed': 'false' });
          const draw = open => { fill(b, h('b', {}, t), open ? h('span', { html: inline(def) }) : h('i', {}, 'Show meaning')); b.setAttribute('aria-pressed', String(open)); };
          b.addEventListener('click', () => draw(b.getAttribute('aria-pressed') !== 'true')); draw(false);
          return b;
        })))),
    h('aside', { class: 'toc' }, h('h2', {}, 'On this page'), h('ul', {}, heads.concat(termsHead).map(x => h('li', {}, h('button', { type: 'button', onclick: () => jump(x) }, x.textContent))))));
}

function pictureStep(L) {
  return h('div', {}, L.figs.map(f => h('section', { class: 'pic' }, h('h2', {}, f.title),
    h('figure', {}, h('div', { class: 'fig', html: f.svg })),
    h('div', { class: 'how' }, h('h3', {}, 'How to read it'), h('ol', {}, f.how.map(s => h('li', { html: inline(s) }))),
      f.check && h('details', { class: 'ask' }, h('summary', { html: inline(f.check[0]) }), h('p', { html: inline(f.check[1]) }))))));
}

/* YouTube plays only on a real web address. Opened from disk, or inside Claude, each video links out instead. */
let embedsBlocked = !/^https?:$/.test(location.protocol) || !!window.claude || /claude/.test(location.hostname);
document.addEventListener('securitypolicyviolation', e => {
  if (/youtube/.test(e.blockedURI) && !embedsBlocked) { embedsBlocked = true; if (/-watch$/.test(location.hash)) route(); }
});
function watchStep(L, finish) {
  const vids = L.videos.filter(v => VIDEOS[v]);
  let at = Math.max(0, vids.findIndex(v => !state.vids[v]));
  const screen = h('div', { class: 'screen' }), meta = h('div', { class: 'vmeta' }), list = h('ol', { class: 'vlist' });
  const url = v => `https://www.youtube.com/watch?v=${v}`;
  function draw(play) {
    const v = vids[at], [title, by, len, ver] = VIDEOS[v];
    if (play !== 'keep') fill(screen, embedsBlocked
      ? h('a', { class: 'poster', href: url(v), target: '_blank', rel: 'noopener' }, h('b', {}, title), h('span', { class: 'pl' }, icon('play'), 'Watch on YouTube'))
      : h('iframe', { src: `${COURSE.videoHost}/embed/${v}?rel=0${play ? '&autoplay=1' : ''}`, title: `${title}, ${by}`, allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true }));
    const seenIt = !!state.vids[v];
    fill(meta, h('div', {}, h('h2', {}, title), h('p', { class: 'muted' }, [by, len].filter(Boolean).join(', '),
        ver === '701' ? '. Made for the previous exam, SY0-701. The topic still applies, but its objective number is different.' : ver === '801' ? '. Made for SY0-801.' : '.')),
      h('div', { class: 'row' }, h('button', { class: 'btn small' + (seenIt ? ' alt' : ''), type: 'button', onclick: () => {
        if (seenIt) delete state.vids[v]; else state.vids[v] = 1;
        save();
        if (!seenIt && vids.every(x => state.vids[x])) finish('watch');
        draw('keep');
      } }, seenIt ? 'Watched. Undo' : 'Mark as watched'), !embedsBlocked && h('a', { class: 'btn small alt', href: url(v), target: '_blank', rel: 'noopener' }, 'Open on YouTube')));
    fill(list, vids.map((x, i) => h('li', {}, h('button', { type: 'button', 'aria-current': i === at ? 'true' : null, onclick: () => { at = i; draw(true); } },
      h('span', { class: 'mk' + (state.vids[x] ? ' on' : '') }, state.vids[x] ? icon('check', 'Watched') : null), h('b', {}, VIDEOS[x][0]), h('time', {}, VIDEOS[x][2]), h('small', {}, VIDEOS[x][1])))));
  }
  draw();
  const mins = Math.round(vids.reduce((a, v) => { const [m, s] = (VIDEOS[v][2] || '0:00').split(':').map(Number); return a + m + s / 60; }, 0));
  return h('div', { class: 'theater' }, h('div', {}, screen, meta, h('section', { class: 'watchfor' }, h('h3', {}, 'While you watch, listen for'), h('ul', {}, L.watchFor.map(w => h('li', { html: inline(w) }))))),
    h('div', {}, h('h3', { style: 'font-size:18px;margin-bottom:6px' }, `${plural(vids.length, 'video')}, about ${mins} minutes`),
      L.watchNote && h('p', { class: 'muted', style: 'margin-bottom:10px;font-size:16px' }, L.watchNote), list,
      h('p', { class: 'muted', style: 'margin-top:14px;font-size:16px' }, h('a', { href: COURSE.playlist, target: '_blank', rel: 'noopener' }, 'Professor Messer’s full SY0-801 playlist'), ' is still growing. New videos appear there first.')));
}

function practiceStep(L, finish) { return activityView(L.activity, finish); }

function quizStep(L, finish) {
  return h('div', {}, quizView(shuffle(pool(L.id, 'quiz')), (right, total) => {
    const pct = Math.round(right / total * 100), old = state.quiz[L.id] || { best: 0, tries: 0 };
    if (total >= L.quiz.length) { state.quiz[L.id] = { best: Math.max(old.best, pct), tries: old.tries + 1 }; save(); }
    const pass = total >= L.quiz.length && pct >= COURSE.passMark;
    if (pass) finish('quiz');
    return [h('p', { style: 'font-size:21px;font-weight:650' }, `${right} of ${total} right`),
      h('p', { class: 'muted' }, pass ? 'That passes. This step is done.' : stepDone(L.id, 'quiz') ? 'You already passed this quiz.' : total < L.quiz.length ? 'Good practice. Take the full quiz again to finish this step.' : `You need ${COURSE.passMark}% to finish this step. Go over the misses and try again.`)];
  }));
}

/* ---------- domain checkpoint ---------- */
function checkpointPage(root, d) {
  root.setAttribute('data-d', d.n);
  const n = Math.min(20, Math.max(12, d.ids.length * 4)), piles = d.ids.filter(id => LESSONS[id]).map(id => shuffle(pool(id)).sort((a, b) => seen(a) - seen(b)));
  const qs = [];
  while (qs.length < n && piles.some(p => p.length)) for (const p of piles) if (p.length && qs.length < n) qs.push(p.shift());
  fill(root, h('div', { class: 'lhead' }, h('div', { class: 'wrap' }, h('p', { class: 'crumb' }, h('a', { href: '#map' }, 'Map')),
    h('div', { class: 'lt' }, h('span', { class: 'obj' }, d.n), h('h1', {}, `Checkpoint: ${d.name}`)), h('p', { class: 'objective' }, `${qs.length} mixed questions from ${d.ids[0]} to ${d.ids[d.ids.length - 1]}. A new mix every time.`))),
    h('div', { class: 'step wrap' }, quizView(shuffle(qs), (right, total) => {
      const pct = Math.round(right / total * 100);
      if (total === n) { state.checks[d.n] = Math.max(state.checks[d.n] || 0, pct); save(); }
      return [h('p', { style: 'font-size:21px;font-weight:650' }, `${right} of ${total} right`), h('p', { class: 'muted' }, pct >= COURSE.passMark ? 'You know this domain well enough to move on.' : 'Review the stops below before you move on.')];
    })));
  return `Checkpoint ${d.n}`;
}

/* ---------- flashcards ---------- */
const BOX_DAYS = [0, 1, 3, 7, 16];
function cardsPage(root) {
  const all = allIds().flatMap(id => LESSONS[id].terms.map(([t, def]) => ({ id, t, def, key: id + ':' + t })));
  let scope = 'all', deck = [], at = 0, got = 0;
  const body = h('div', { style: 'max-width:760px;margin-top:22px' });
  const inScope = () => all.filter(c => scope === 'all' || c.id === scope || c.id[0] === scope);
  const due = c => { const s = state.cards[c.key]; return !s || s[1] <= today(); };
  const pickScope = h('select', { onchange: e => { scope = e.target.value; lobby(); }, 'aria-label': 'Which terms' }, h('option', { value: 'all' }, 'All terms'),
    COURSE.domains.map(d => h('optgroup', { label: `Domain ${d.n}` }, h('option', { value: String(d.n) }, `All of domain ${d.n}`), d.ids.filter(id => LESSONS[id]).map(id => h('option', { value: id }, `${id} ${LESSONS[id].title}`)))));
  function lobby() {
    const mine = inScope(), ready = mine.filter(due), known = mine.filter(c => (state.cards[c.key] || [0])[0] >= 3).length;
    fill(body, h('ul', { class: 'big' }, stat(mine.length, 'terms here'), stat(ready.length, 'ready to review'), stat(known, 'known well')),
      h('div', { class: 'row' }, ready.length ? h('button', { class: 'btn', type: 'button', onclick: () => begin(shuffle(ready).slice(0, 20)) }, `Review ${Math.min(20, ready.length)} cards`) : null,
        h('button', { class: 'btn alt', type: 'button', onclick: () => begin(shuffle(mine).slice(0, 20)) }, 'Shuffle 20 from here')),
      !ready.length && h('p', { class: 'muted', style: 'margin-top:14px' }, 'Nothing is due today. Cards you know come back after 1, 3, 7, and 16 days.'));
  }
  function begin(cards) { deck = cards; at = 0; got = 0; front(); }
  function front() {
    const c = deck[at];
    const b = h('button', { class: 'fcard', type: 'button', 'data-d': domainOf(c.id), onclick: back }, h('span', {}, h('b', {}, c.t), h('small', {}, 'Say what it means, then turn the card')));
    fill(body, h('div', { class: 'tally' }, h('span', {}, `Card ${at + 1} of ${deck.length}`), h('span', {}, `${got} known`)), b); b.focus({ preventScroll: true });
  }
  function back() {
    const c = deck[at], grade = ok => {
      const box = (state.cards[c.key] || [0])[0], nb = ok ? Math.min(4, box + 1) : 0;
      state.cards[c.key] = [nb, today() + BOX_DAYS[nb]]; save();
      if (ok) got++; at++; at < deck.length ? front() : end();
    };
    const know = h('button', { class: 'btn', type: 'button', onclick: () => grade(true) }, 'I knew it');
    fill(body, h('div', { class: 'tally' }, h('span', {}, `Card ${at + 1} of ${deck.length}`), h('span', {}, `${got} known`)),
      h('div', { class: 'fcard back', 'data-d': domainOf(c.id) }, h('span', {}, h('span', { html: inline(c.def) }), h('small', {}, `${c.t}, from ${c.id}`))),
      h('div', { class: 'row', style: 'margin-top:16px' }, know, h('button', { class: 'btn alt', type: 'button', onclick: () => grade(false) }, 'Show me again soon')));
    know.focus({ preventScroll: true });
  }
  function end() { lobby(); body.prepend(h('div', { class: 'call tip', role: 'status' }, h('b', {}, `${got} of ${deck.length} known`), h('p', {}, 'The ones you missed stay in today’s pile.'))); }
  fill(root, h('div', { class: 'band' }, h('div', { class: 'wrap' }, h('h1', { class: 'pt' }, 'Flashcards'),
    h('p', { style: 'max-width:62ch;margin:10px 0 20px' }, 'Every key term in the course. Cards you know come back less and less often.'),
    h('div', { class: 'fields' }, h('label', {}, 'Which terms', pickScope)), body)));
  lobby();
  return 'Flashcards';
}

/* ---------- my progress ---------- */
function progressPage(root) {
  const ids = allIds(), left = () => ids.filter(id => !finished(id));
  const plan = h('div', { style: 'margin-top:18px' });
  function drawPlan() {
    const todo = left();
    if (!state.date) return fill(plan, h('p', { class: 'muted' }, 'Pick a date to see how many stops to do each week.'));
    const days = dayOf(state.date) - today(), weeks = Math.floor(days / 7);
    if (days < 0) return fill(plan, h('p', { class: 'muted' }, 'That date has passed. Pick a new one to plan again.'));
    if (!todo.length) return fill(plan, h('p', {}, `Every stop is finished. Use the ${plural(days, 'day')} left for flashcards and full practice exams.`));
    const studyWeeks = Math.max(1, weeks - (weeks > 4 ? 2 : weeks > 2 ? 1 : 0)), per = Math.ceil(todo.length / studyWeeks);
    const rows = [];
    for (let w = 0; w * per < todo.length; w++) rows.push([w, todo.slice(w * per, w * per + per)]);
    const from = w => new Date(Date.now() + w * 7 * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    fill(plan, h('p', { style: 'margin-bottom:14px' }, `${plural(days, 'day')} left. Finish ${plural(per, 'stop')} a week${weeks > rows.length ? `, then use the last ${plural(weeks - rows.length, 'week')} for practice exams` : ''}.`),
      h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Week of'), h('th', { scope: 'col' }, 'Stops'))),
        h('tbody', {}, rows.map(([w, list]) => h('tr', {}, h('td', {}, from(w)), h('td', {}, h('ul', { class: 'plain bare' },
          list.map(id => h('li', {}, h('a', { href: `#lesson-${slug(id)}` }, `${id} ${LESSONS[id].title}`))))))))));
  }
  const report = () => {
    const lines = [`${COURSE.title} (${COURSE.exam}) progress, ${new Date().toLocaleDateString('en-US')}`, `Stops finished: ${ids.filter(finished).length} of ${ids.length}`, ''];
    ids.forEach(id => lines.push(`${id} ${LESSONS[id].title}: ${doneCount(id)}/5 steps${state.quiz[id] ? `, quiz best ${state.quiz[id].best}% in ${plural(state.quiz[id].tries, 'try', 'tries')}` : ''}`));
    COURSE.domains.forEach(d => { if (state.checks[d.n] != null) lines.push(`Checkpoint ${d.n}: ${state.checks[d.n]}%`); });
    state.exams.forEach(x => lines.push(`${EXAMS[x.kind].name}, ${x.date}: ${Math.round(x.right / x.total * 100)}% (${x.right}/${x.total})`));
    return lines.join('\n');
  };
  const box = h('textarea', { class: 'wide', rows: 3, 'aria-label': 'Progress code', placeholder: 'Paste a progress code here' }), msg = h('p', { role: 'status', class: 'muted' });
  const encode = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))), decode = s => JSON.parse(decodeURIComponent(escape(atob(s.trim()))));
  const wipe = h('div', { class: 'row' });
  const drawWipe = sure => fill(wipe, sure
    ? [h('span', {}, 'Erase everything saved in this browser?'), h('button', { class: 'btn small', type: 'button', onclick: () => { state = EMPTY(); save(); progressPage(root); } }, 'Yes, erase it'), h('button', { class: 'btn small alt', type: 'button', onclick: () => drawWipe(false) }, 'Keep it')]
    : h('button', { class: 'btn small alt', type: 'button', onclick: () => drawWipe(true) }, 'Erase my progress'));
  drawWipe(false);
  fill(root, h('div', { class: 'band' }, h('div', { class: 'wrap' }, h('h1', { class: 'pt' }, 'My progress'),
    h('div', { class: 'two prog', style: 'margin-top:26px' },
      h('section', {}, h('h2', {}, 'Stops'), h('table', { class: 'grid5' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Stop'), COURSE.steps.map(s => h('th', { scope: 'col', class: 'c' }, s[1])), h('th', { scope: 'col', class: 'num' }, 'Best quiz'))),
        h('tbody', {}, ids.map(id => h('tr', { 'data-d': domainOf(id) }, h('td', {}, h('a', { href: `#lesson-${slug(id)}` }, h('b', {}, id), h('span', { class: 'tn' }, ' ' + LESSONS[id].title))),
          COURSE.steps.map(([s, t]) => h('td', { class: 'c' }, stepDone(id, s) ? h('span', { class: 'dot on' }, icon('check', t + ' done')) : h('span', { class: 'dot', role: 'img', 'aria-label': t + ' not done' }))),
          h('td', { class: 'num' }, state.quiz[id] ? state.quiz[id].best + '%' : '')))))),
      h('div', {}, h('section', {}, h('h2', {}, 'Exam date'), h('div', { class: 'fields' }, h('label', {}, 'The day you plan to test', h('input', { type: 'date', value: state.date, onchange: e => { state.date = e.target.value; save(); drawPlan(); } }))), plan),
        h('section', { style: 'margin-top:44px' }, h('h2', {}, 'Share your results'), h('p', {}, 'Copies a plain list of your stops and scores, ready to paste into an assignment or a message.'),
          h('button', { class: 'btn', type: 'button', onclick: e => copyText(report(), e.currentTarget) }, 'Copy my report')),
        h('section', { style: 'margin-top:44px' }, h('h2', {}, 'Move to another device'), h('p', {}, 'Progress stays in this browser. Copy the code here, then paste it on the other device.'),
          h('div', { class: 'row', style: 'margin-bottom:14px' }, h('button', { class: 'btn alt', type: 'button', onclick: e => copyText(encode(state), e.currentTarget) }, 'Copy my code')), box,
          h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn small alt', type: 'button', onclick: () => {
            try { const s = decode(box.value); if (!s || typeof s.steps !== 'object') throw 0; state = Object.assign(EMPTY(), s); save(); progressPage(root); }
            catch (e) { msg.textContent = 'That code did not work. Copy the whole code and try again.'; }
          } }, 'Load a code'), msg)),
        h('section', { style: 'margin-top:44px' }, h('h2', {}, 'Start over'), wipe))))));
  drawPlan();
  return 'My progress';
}
