/* A small practice command line for the log lab in 4.8.
   It knows a handful of real commands (grep, awk, sort, uniq, wc, head, tail, cut, cat, ls) and pipes.
   Nothing leaves the page and nothing on the computer is touched. */
'use strict';

function practiceShell(files) {
  const words = s => { const out = []; let cur = '', q = null, any = false; for (const c of s) { if (q) { if (c === q) q = null; else cur += c; } else if (c === '"' || c === "'") { q = c; any = true; } else if (/\s/.test(c)) { if (cur || any) out.push(cur); cur = ''; any = false; } else cur += c; } if (q) throw 'There is an opening quote without a closing one.'; if (cur || any) out.push(cur); return out; };
  const pipes = s => { const out = []; let cur = '', q = null; for (const c of s) { if (q) { if (c === q) q = null; cur += c; } else if (c === '"' || c === "'") { q = c; cur += c; } else if (c === '|') { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out.map(x => x.trim()); };
  const flags = args => { const f = new Set(), rest = [], val = {}; for (let i = 0; i < args.length; i++) { const a = args[i]; if (/^-\d+$/.test(a)) val.n = +a.slice(1); else if (/^-[ndfk]$/.test(a) && val.takes !== false && args[i + 1] != null && (a !== '-n' || /^\d+$/.test(args[i + 1]))) val[a[1]] = args[++i]; else if (/^-[nru]*k\d/.test(a)) { val.k = a.slice(a.indexOf('k') + 1); [...a.slice(1, a.indexOf('k'))].forEach(c => f.add(c)); } else if (/^-[dfn]./.test(a) && !/^-n[a-z]/.test(a)) val[a[1]] = a.slice(2); else if (/^-[A-Za-z]+$/.test(a)) [...a.slice(1)].forEach(c => f.add(c)); else rest.push(a); } return { f, rest, val }; };
  const read = (names, piped, cmd) => { if (!names.length) { if (piped) return piped; throw `${cmd} needs a file name. Try: ${cmd} ... auth.log`; } return names.flatMap(n => { if (!files[n]) throw `${n}: no such file. Type ls to see the files.`; return files[n]; }); };
  const cmds = {
    ls: () => Object.keys(files),
    cat: (a, p) => read(a, p, 'cat'),
    head: (a, p) => { const { rest, val } = flags(a); return read(rest, p, 'head').slice(0, +(val.n || 10)); },
    tail: (a, p) => { const { rest, val } = flags(a); return read(rest, p, 'tail').slice(-(val.n || 10)); },
    wc: (a, p) => { const { f, rest } = flags(a); const L = read(rest, p, 'wc'); return [f.has('l') || !f.size ? String(L.length) : f.has('w') ? String(L.join(' ').split(/\s+/).length) : String(L.join('\n').length + 1)]; },
    grep: (a, p) => {
      const f = new Set(), rest = []; a.forEach(x => /^-[A-Za-z]+$/.test(x) ? [...x.slice(1)].forEach(c => f.add(c)) : rest.push(x));
      const pat = rest.shift(); if (pat == null) throw 'grep needs something to look for. Try: grep "Failed" auth.log';
      let re; try { re = new RegExp(pat, f.has('i') ? 'i' : ''); } catch { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), f.has('i') ? 'i' : ''); }
      const L = read(rest, p, 'grep').filter(l => re.test(l) !== f.has('v')); return f.has('c') ? [String(L.length)] : L;
    },
    awk: (a, p) => {
      const m = /^\s*(?:\/(.+?)\/)?\s*\{\s*print\s*(.*?)\s*;?\s*\}\s*$/.exec(a[0] || ''); if (!m) throw "This practice awk only knows {print}. Try: awk '{print $1, $2}' auth.log";
      const re = m[1] && new RegExp(m[1]);
      return read(a.slice(1), p, 'awk').filter(l => !re || re.test(l)).map(l => { const w = l.trim().split(/\s+/); return m[2] ? m[2].split(/\s*,\s*/).map(t => { const k = /^\$(?:\(\s*NF\s*(?:-\s*(\d+))?\s*\)|(NF)|(\d+))$/.exec(t); if (!k) throw `awk does not understand ${t}. Use $1, $2, or $NF.`; const n = k[3] != null ? +k[3] : w.length - (+k[1] || 0); return n === 0 ? l : w[n - 1] || ''; }).join(' ') : l; });
    },
    cut: (a, p) => { const { rest, val } = flags(a); const n = +val.f; if (!n) throw 'cut needs a field. Try: cut -d " " -f 1 auth.log'; return read(rest, p, 'cut').map(l => l.split(val.d || '\t')[n - 1] || ''); },
    sort: (a, p) => { const { f, rest, val } = flags(a); (String(val.k || '').match(/[nr]/g) || []).forEach(c => f.add(c)); const k = val.k ? parseInt(val.k, 10) : 0, key = l => k ? l.trim().split(/\s+/).slice(k - 1).join(' ') : l, num = l => parseFloat(key(l)) || 0; const L = read(rest, p, 'sort').slice().sort((x, y) => f.has('n') ? num(x) - num(y) : key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0); if (f.has('r')) L.reverse(); return f.has('u') ? L.filter((l, i) => !i || l !== L[i - 1]) : L; },
    uniq: (a, p) => { const { f, rest } = flags(a); const out = []; read(rest, p, 'uniq').forEach(l => { const e = out[out.length - 1]; e && e[0] === l ? e[1]++ : out.push([l, 1]); }); return f.has('c') ? out.map(([l, n]) => String(n).padStart(7) + ' ' + l) : out.map(e => e[0]); },
    echo: a => [a.join(' ')],
    help: () => ['grep "text" file     show lines that contain the text (-c counts them, -v shows the others)', "awk '{print $1}'     show one column ($NF is the last column)", 'sort                 put lines in order (-n by number, -r reversed, -k5 by column 5)', 'uniq -c              join repeated lines and count them (sort first)', 'head -5   tail -5    show the first or last lines', 'wc -l                count lines', 'a | b                send the result of a into b', 'ls   cat file   clear']
  };
  return line => {
    let data = null;
    for (const part of pipes(line)) {
      const [name, ...args] = words(part);
      if (!name) throw 'There is a pipe with nothing on one side of it.';
      const c = Object.prototype.hasOwnProperty.call(cmds, name) && cmds[name];
      if (!c) throw `${name}: command not found. Type help to see what works here.`;
      data = c(args, data);
    }
    return data;
  };
}
