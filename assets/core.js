/* Small helpers shared by every page: building elements, turning lesson text
   into HTML, and saving progress in this browser. */
'use strict';

const LESSONS = {};
function lesson(data) { LESSONS[data.id] = data; }

const slug = id => id.replace('.', '-');
const domainOf = id => +id[0];
const allIds = () => COURSE.domains.flatMap(d => d.ids).filter(id => LESSONS[id]);

/* ---------- elements ---------- */
// h('button', { class: 'btn', onclick: fn }, 'Text', otherNode)
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  add(el, kids);
  return el;
}
function add(el, kids) {
  for (const k of [kids].flat(Infinity)) if (k != null && k !== false) el.append(k);
  return el;
}
function fill(el, ...kids) { el.replaceChildren(); return add(el, kids); }

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ICONS = {
  check: '<path d="M4 12.5l5.5 5.5L20 6.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  cross: '<path d="M5.5 5.5l13 13m0-13l-13 13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  play: '<path d="M6 3.5v17a1 1 0 0 0 1.5.9l14-8.5a1 1 0 0 0 0-1.8l-14-8.5A1 1 0 0 0 6 3.5z" fill="currentColor"/>',
  up: '<path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  down: '<path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  left: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  right: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'
};
function icon(name, label) {
  const s = document.createElement('span');
  s.innerHTML = `<svg viewBox="0 0 24 24" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${ICONS[name]}</svg>`;
  return s.firstChild;
}

// Scroll smoothly, unless this person asked their device for less motion.
const glide = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

const bullet = (text, d) => h('span', { class: 'bul', 'data-d': d }, text);

/* ---------- lesson text ----------
   ## and ### headings, - and 1. lists, | tables |, ": Term | meaning" lists,
   :::tip / mix / case / why boxes, [[fig:id]], **bold**, *italic*, ~code~, [text](url) */
function inline(s) {
  const kept = [];
  const keep = html => '\u0001' + (kept.push(html) - 1) + '\u0001';
  s = s.replace(/`([^`]+)`|~([^~\n]+)~/g, (_, a, b) => keep(`<code>${esc(a || b)}</code>`));
  s = esc(s)
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((#[\w-]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => kept[i]);
}

function md(src, figHtml) {
  const lines = src.replace(/\r/g, '').split('\n');
  let i = 0;
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  function block(until) {
    let out = '';
    while (i < lines.length) {
      const l = lines[i].trim();
      if (until && l === until) { i++; break; }
      if (!l) { i++; continue; }
      let m;
      if ((m = l.match(/^:::(tip|mix|case|why)\s*(.*)$/))) {
        i++;
        const inner = block(':::');
        out += `<div class="call ${m[1]}"><b>${inline(m[2])}</b>${inner}</div>`;
      } else if ((m = l.match(/^\[\[fig:([\w-]+)\]\]$/))) {
        i++; out += figHtml ? figHtml(m[1]) : '';
      } else if ((m = l.match(/^(##+)\s+(.*)$/))) {
        i++; const t = m[1].length; out += `<h${t}${t === 2 ? ' tabindex="-1"' : ''}>${inline(m[2])}</h${t}>`;
      } else if (l.startsWith('|')) {
        const head = cells(l); i += 2;
        let rows = '';
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows += '<tr>' + cells(lines[i]).map((c, n) => `<td data-l="${esc(head[n] || '')}">${inline(c)}</td>`).join('') + '</tr>';
          i++;
        }
        out += `<table class="stack"><thead><tr>${head.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
      } else if (/^: .+\|/.test(l)) {
        let rows = '';
        while (i < lines.length && /^: .+\|/.test(lines[i].trim())) {
          const t = lines[i].trim().slice(2), cut = t.indexOf('|');
          rows += `<div><dt>${inline(t.slice(0, cut).trim())}</dt><dd>${inline(t.slice(cut + 1).trim())}</dd></div>`;
          i++;
        }
        out += `<dl>${rows}</dl>`;
      } else if (/^(-|\d+\.)\s/.test(l)) {
        const num = /^\d/.test(l), re = num ? /^\d+\.\s+/ : /^-\s+/;
        let items = '';
        while (i < lines.length && re.test(lines[i].trim())) { items += `<li>${inline(lines[i].trim().replace(re, ''))}</li>`; i++; }
        out += num ? `<ol>${items}</ol>` : `<ul>${items}</ul>`;
      } else {
        let p = l; i++;
        while (i < lines.length && lines[i].trim() && !/^(#|:|\||\[\[|-\s|\d+\.\s)/.test(lines[i].trim())) { p += ' ' + lines[i].trim(); i++; }
        out += `<p>${inline(p)}</p>`;
      }
    }
    return out;
  }
  return block();
}

/* ---------- saved progress ---------- */
const STORE_KEY = 'secplus801.v1';
const EMPTY = () => ({ steps: {}, quiz: {}, qs: {}, vids: {}, cards: {}, exams: [], checks: {}, running: null, date: '', perWeek: 0 });
let state = EMPTY();
let canSave = true;
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) state = Object.assign(EMPTY(), JSON.parse(raw));
} catch (e) { canSave = false; }
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); canSave = true; } catch (e) { canSave = false; }
}

const stepDone = (id, step) => !!(state.steps[id] && state.steps[id][step]);
function markStep(id, step, on = true) {
  (state.steps[id] = state.steps[id] || {})[step] = on ? 1 : 0;
  save();
}
const doneCount = id => COURSE.steps.filter(([s]) => stepDone(id, s)).length;
const percent = id => Math.round(doneCount(id) / COURSE.steps.length * 100);
const finished = id => doneCount(id) === COURSE.steps.length;
const nextStep = id => (COURSE.steps.find(([s]) => !stepDone(id, s)) || COURSE.steps[0])[0];
const nextStop = () => allIds().find(id => !finished(id));

const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const dayOf = iso => { const [y, m, d] = iso.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;

function verdict(ok, ...kids) {
  return h('div', { class: 'fb ' + (ok ? 'ok' : 'no'), role: 'status' }, h('b', { class: 'h' }, ok ? 'Correct' : 'Not quite'), ...kids);
}
async function copyText(text, btn) {
  const label = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
  catch (e) {
    const ta = h('textarea', { class: 'wide', rows: 8, readonly: true, 'aria-label': 'Text to copy' });
    ta.value = text; btn.after(ta); ta.focus(); ta.select();
    btn.textContent = 'Press Ctrl+C to copy';
  }
  setTimeout(() => { btn.textContent = label; }, 2500);
}
