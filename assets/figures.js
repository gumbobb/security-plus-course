/* Drawing helpers for the course diagrams. Each lesson draws its own figures
   with these, so the text stays real text and follows the light or dark theme. */
'use strict';

const TONES = {
  card:  { f: 'var(--card)', s: 'var(--rule)', t: 'var(--ink)', u: 'var(--ink2)' },
  tint:  { f: 'var(--tint)', s: 'var(--line)', t: 'var(--ink)', u: 'var(--ink2)' },
  line:  { f: 'var(--fill)', s: 'var(--fill)', t: '#fff', u: '#fff' },
  navy:  { f: '#0a1838', s: '#0a1838', t: '#fff', u: '#cfdaf7' },
  good:  { f: 'var(--goodbg)', s: 'var(--good)', t: 'var(--ink)', u: 'var(--ink2)' },
  bad:   { f: 'var(--badbg)', s: 'var(--bad)', t: 'var(--ink)', u: 'var(--ink2)' },
  ghost: { f: 'none', s: 'var(--ink2)', t: 'var(--ink)', u: 'var(--ink2)', dash: '6 6' },
  plain: { f: 'none', s: 'none', t: 'var(--ink)', u: 'var(--ink2)' }
};
const INKS = { ink: 'var(--ink)', ink2: 'var(--ink2)', line: 'var(--lineink)', good: 'var(--good)', bad: 'var(--bad)', white: '#fff', rule: 'var(--rule)', stroke: 'var(--line)' };

// Rough width of a string in ems, close enough to wrap labels.
function ems(s) {
  let n = 0;
  for (const c of s) n += /[ilj.,:;'!|]/.test(c) ? .27 : /[ tfrI()\-\/"]/.test(c) ? .35 : /[mwMW@]/.test(c) ? .84 : /[A-Z0-9&%$]/.test(c) ? .63 : .54;
  return n;
}
function wrapText(s, width, size) {
  const out = [];
  for (const part of String(s).split('\n')) {
    let line = '';
    for (const w of part.split(' ')) {
      const next = line ? line + ' ' + w : w;
      if (line && ems(next) * size > width) { out.push(line); line = w; } else line = next;
    }
    out.push(line);
  }
  return out;
}

// Text: T(x, y, 'words', { a: 'start|middle|end', z: size, w: weight, c: ink, m: mono, width: wrap })
function T(x, y, s, o = {}) {
  const z = o.z || 16, lines = o.width ? wrapText(s, o.width, z) : String(s).split('\n'), lh = z * 1.26;
  const y0 = o.v === 'mid' ? y - (lines.length - 1) * lh / 2 : y;
  return `<text x="${x}" y="${y0}" font-size="${z}" font-weight="${o.w || 450}" text-anchor="${o.a || 'middle'}"${o.m ? ' class="m"' : ''} style="fill:${INKS[o.c || 'ink'] || o.c}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>`
    + lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : z * .35}">${esc(l)}</tspan>`).join('') + '</text>';
}

// Box: B(x, y, w, h, 'Title\nsmaller words', 'tone', { z: title size, s: sub size, r: corner, a: 'start' })
function B(x, y, w, ht, s, tone = 'card', o = {}) {
  const k = TONES[tone], z = o.z || 16, sz = o.s || 14.5, pad = o.pad == null ? 12 : o.pad;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${o.r == null ? 12 : o.r}" style="fill:${k.f};stroke:${k.s};stroke-width:${o.sw || 2}${k.dash || o.dash ? ';stroke-dasharray:' + (o.dash || k.dash) : ''}"/>`;
  if (s) {
    const [head, ...rest] = String(s).split('\n');
    const a = head ? wrapText(head, w - pad * 2, z * (o.w === 450 ? 1 : 1.04)) : [], b = rest.length ? wrapText(rest.join('\n'), w - pad * 2, sz) : [];
    const lz = z * 1.24, ls = sz * 1.3, gap = a.length && b.length ? 3 : 0, total = a.length * lz + b.length * ls + gap;
    const left = o.a === 'start', tx = left ? x + pad : x + w / 2;
    let cy = (o.top ? y + (o.topPad || 12) : y + (ht - total) / 2);
    const line = (l, size, h1, weight, ink) => { const r = `<text x="${tx}" y="${(cy + h1 / 2 + size * .35).toFixed(1)}" font-size="${size}" font-weight="${weight}" text-anchor="${left ? 'start' : 'middle'}"${o.m ? ' class="m"' : ''} style="fill:${ink}">${esc(l)}</text>`; cy += h1; return r; };
    out += a.map(l => line(l, z, lz, o.w || 700, k.t)).join('');
    cy += gap;
    out += b.map(l => line(l, sz, ls, 450, k.u)).join('');
  }
  return out;
}

// Arrow through points: A([[x,y],[x,y]], { c: ink, w: width, dash, both, none })
function A(pts, o = {}) {
  const c = INKS[o.c || 'ink2'] || o.c, w = o.w || 2.5, hs = o.h || 6 + w * 2;
  const tip = (p, q) => {
    const an = Math.atan2(q[1] - p[1], q[0] - p[0]), bx = q[0] - Math.cos(an) * hs, by = q[1] - Math.sin(an) * hs;
    const dx = Math.sin(an) * hs * .52, dy = -Math.cos(an) * hs * .52;
    return { d: `<path d="M${q[0]} ${q[1]}L${(bx + dx).toFixed(1)} ${(by + dy).toFixed(1)}L${(bx - dx).toFixed(1)} ${(by - dy).toFixed(1)}z" style="fill:${c}"/>`, at: [bx, by] };
  };
  const p = pts.map(q => q.slice()); let heads = '';
  if (!o.none) { const e = tip(p[p.length - 2], p[p.length - 1]); heads += e.d; p[p.length - 1] = e.at; }
  if (o.both) { const e = tip(p[1], p[0]); heads += e.d; p[0] = e.at; }
  return `<polyline points="${p.map(q => q.map(n => +n.toFixed(1)).join(',')).join(' ')}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${o.dash ? ';stroke-dasharray:' + (o.dash === true ? '6 7' : o.dash) : ''}"/>` + heads;
}
const LN = (x1, y1, x2, y2, o = {}) => A([[x1, y1], [x2, y2]], Object.assign({ none: true }, o));

// Circle and free path
function C(x, y, r, tone = 'card', s, o = {}) {
  const k = TONES[tone];
  return `<circle cx="${x}" cy="${y}" r="${r}" style="fill:${o.f || k.f};stroke:${o.stroke || k.s};stroke-width:${o.sw || 2}${k.dash || o.dash ? ';stroke-dasharray:' + (o.dash || k.dash) : ''}"/>`
    + (s != null ? T(x, y, s, { z: o.z || 16, w: o.w || 700, c: k.t, v: 'mid', width: o.width }) : '');
}
const PATH = (d, o = {}) => `<path d="${d}" style="fill:${TONES[o.f] ? TONES[o.f].f : INKS[o.f] || o.f || 'none'};stroke:${INKS[o.s] || o.s || 'none'};stroke-width:${o.w || 2};stroke-linejoin:round;stroke-linecap:round${o.dash ? ';stroke-dasharray:' + o.dash : ''}${o.o ? ';opacity:' + o.o : ''}"/>`;
const NUM = (x, y, n) => C(x, y, 14, 'line', n, { z: 15 });

// Little pictures: person, computer, server, lock, key, envelope, cloud, database, phone, doc, bug
const PICS = {
  person: '<circle cx="0" cy="-11" r="8"/><path d="M-15 17c0-12 6-17 15-17s15 5 15 17z"/>',
  attacker: '<path d="M-10 -9c0-8 4-12 10-12s10 4 10 12l5 3h-30z"/><circle cx="0" cy="-6" r="7"/><path d="M-16 18c0-12 6-16 16-16s16 4 16 16z"/>',
  computer: '<path d="M-19-15h38a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3h-38a3 3 0 0 1-3-3v-20a3 3 0 0 1 3-3zm2 4v17h34v-17zM-9 17h18l2-6h-22z" fill-rule="evenodd"/>',
  server: '<path d="M-16-18h32v10h-32zM-16-5h32v10h-32zM-16 8h32v10h-32z"/>',
  lock: '<path d="M-13-2h26v19h-26zM-8-2v-7a8 8 0 0 1 16 0v7h-4v-7a4 4 0 0 0-8 0v7z"/>',
  key: '<path d="M-10-8a8 8 0 1 0 7 12h6v5h5v-5h4v5h5v-9h-20a8 8 0 0 0-7-8zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" fill-rule="evenodd"/>',
  mail: '<path d="M-19-13h38l-19 14zM-19-9v22h38v-22l-19 14z"/>',
  cloud: '<path d="M-14 13a10 10 0 0 1-1-20 13 13 0 0 1 24-3 9 9 0 0 1 8 9 8 8 0 0 1-5 14z"/>',
  db: '<path d="M-15-12c0-7 30-7 30 0v24c0 7-30 7-30 0zM-15-3c0 6 30 6 30 0v3c0 6-30 6-30 0zm0 9c0 6 30 6 30 0v3c0 6-30 6-30 0z" fill-rule="evenodd"/>',
  phone: '<path d="M-9-19h18a3 3 0 0 1 3 3v32a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-32a3 3 0 0 1 3-3zm1 5v24h16v-24z" fill-rule="evenodd"/>',
  doc: '<path d="M-13-19h17l9 9v29h-26zm5 15v3h16v-3zm0 7v3h16v-3zm0 7v3h11v-3z" fill-rule="evenodd"/>',
  shield: '<path d="M0-20l17 6c0 17-5 27-17 34-12-7-17-17-17-34z"/>',
  gear: '<path d="M-3-18h6l1 5 4 2 5-3 4 4-3 5 2 4 5 1v6l-5 1-2 4 3 5-4 4-5-3-4 2-1 5h-6l-1-5-4-2-5 3-4-4 3-5-2-4-5-1v-6l5-1 2-4-3-5 4-4 5 3 4-2zm3 12a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fill-rule="evenodd"/>',
  building: '<path d="M-15-20h30v38h-10v-9h-10v9h-10zm6 6v5h5v-5zm13 0v5h5v-5zm-13 10v5h5v-5zm13 0v5h5v-5z" fill-rule="evenodd"/>',
  bot: '<path d="M-2-20h4v6h9a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5h-22a5 5 0 0 1-5-5v-18a5 5 0 0 1 5-5h9zM-7-6a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm14 0a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM-7 6v3h14v-3z" fill-rule="evenodd"/>'
};
const PIC = (name, x, y, c = 'line', k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" style="fill:${INKS[c] || c}">${PICS[name]}</g>`;

function SVG(w, ht, label, ...parts) {
  return `<svg viewBox="0 0 ${w} ${ht}" role="img" aria-label="${esc(label)}">${parts.flat(Infinity).join('')}</svg>`;
}
