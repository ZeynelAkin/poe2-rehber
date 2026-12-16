// Build compact 1.0 tree from poe2db data (US structure + TR text), with class overrides and build paths
const fs = require('fs');
const D = __dirname + '/treedata/';
const US = JSON.parse(fs.readFileSync(D + 'tree_us.json', 'utf8'));
const TRJ = JSON.parse(fs.readFileSync(D + 'tree_tr.json', 'utf8'));
const N = US.nodes, TN = TRJ.nodes, G = US.groups;
const CLS = US.classes.map(c => c.name);
const trStat = require('./applytr.js');
const clean = x => trStat(String(x).replace(/\[([^\]|]*)\|([^\]]*)\]/g, '$2').replace(/\[([^\]]*)\]/g, '$1'));
const keep = id => { const n = N[id]; return n && !n.ascendancyName && !n.isMastery && n.x !== undefined && n.group !== undefined; };
const ids = Object.keys(N).filter(keep);
const ix = {}; ids.forEach((id, i) => ix[id] = i);
// adjacency
const adj = {}; const edges = new Map();
for (const id of ids) {
  for (const t of [...(N[id].out || []), ...(N[id].in || [])].map(String)) {
    if (ix[t] === undefined || t === id) continue;
    (adj[id] = adj[id] || new Set()).add(t); (adj[t] = adj[t] || new Set()).add(id);
    const k = id < t ? id + ',' + t : t + ',' + id;
    if (!edges.has(k)) edges.set(k, [id, t]);
  }
}
// class starts
const starts = {};
for (const id of ids) { const c = N[id].classStartIndex; if (c) (Array.isArray(c) ? c : [c]).forEach(i => starts[CLS[i]] = id); }
const isStart = id => N[id].classStartIndex !== undefined;
// overrides per class: base node id -> override skill
const OVR = {}; US.classes.forEach(c => { if (c.overridePairs) OVR[c.name] = c.overridePairs; });
const SO = US.skillOverrides || {}, TSO = TRJ.skillOverrides || {};
const nodeText = (id, cls) => {
  const o = cls && OVR[cls] && OVR[cls][id];
  if (o && SO[o]) { const u = SO[o], t = TSO[o] || {}; return { en: u.name, tr: t.name || u.name, st: (t.stats && t.stats.length ? t.stats : u.stats || []).map(clean), icon: u.icon, ov: 1 }; }
  const u = N[id], t = TN[id] || {};
  return { en: u.name || '', tr: t.name || u.name || '', st: (t.stats && t.stats.length ? t.stats : u.stats || []).map(clean), icon: u.icon };
};
function bfs(from, target) {
  const prev = {}, q = [...from], seen = new Set(from);
  while (q.length) { const u = q.shift(); if (u === target) break;
    for (const v of adj[u] || []) { if (seen.has(v)) continue; if (isStart(v) && v !== target) continue; seen.add(v); prev[v] = u; q.push(v); } }
  if (!seen.has(target)) return null;
  const p = []; let u = target; while (!from.has(u)) { p.push(u); u = prev[u]; } return p.reverse();
}
const builds = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const B = {};
for (const b in builds) {
  const { cls, targets } = builds[b];
  const byName = {};
  for (const id of ids) { const n = N[id]; if (!(n.isNotable || n.isKeystone)) continue; const nm = nodeText(id, cls).en; (byName[nm] = byName[nm] || []).push(id); }
  const st = starts[cls]; const alloc = new Set([st]); const tg = [];
  for (const [nm, phase] of targets) {
    const c = byName[nm]; if (!c) { console.error('MISSING', b, nm); continue; }
    let best = null; for (const id of c) { const p = bfs(alloc, id); if (p && (!best || p.length < best.length)) best = p; }
    if (!best) { console.error('NOPATH', b, nm); continue; }
    if (!best.length) { console.error('DUP', b, nm); continue; }
    best.forEach(x => alloc.add(x)); tg.push([ix[best[best.length - 1]], nm, phase, best.map(x => ix[x])]);
  }
  B[b] = { s: ix[st], t: tg };
  console.error(b, cls, 'points', alloc.size - 1, tg.map(t => t[1] + ':' + t[3].length).join(' | '));
}
// tables
const NT = [], NI = {}, ST = [], SI = {}, IC = [], II = {};
const nmI = x => { if (!(x in NI)) { NI[x] = NT.length; NT.push(x); } return NI[x]; };
const stI = x => { if (!(x in SI)) { SI[x] = ST.length; ST.push(x); } return SI[x]; };
const icI = x => { const k = (x || '').replace(/^Art\/2DArt\/SkillIcons\/passives\//, '').replace(/\.png$/i, ''); if (!(k in II)) { II[k] = IC.length; IC.push(k); } return II[k]; };
let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
ids.forEach(id => { const n = N[id]; minx = Math.min(minx, n.x); miny = Math.min(miny, n.y); maxx = Math.max(maxx, n.x); maxy = Math.max(maxy, n.y); });
const S = 1 / 20, X = v => Math.round((v - minx) * S * 10) / 10, Y = v => Math.round((v - miny) * S * 10) / 10;
const P = [], F = [], NS = [];
ids.forEach(id => {
  const n = N[id]; P.push(X(n.x), Y(n.y));
  F.push(isStart(id) ? 4 : n.isKeystone ? 3 : n.isNotable ? 2 : n.isJewelSocket ? 5 : n.isGenericAttribute ? 6 : 1);
  const t = nodeText(id); NS.push([nmI(t.tr), t.st.map(stI), nmI(t.en), icI(t.icon)]);
});
// edges: arc when same group & orbit
const E = [], A = [];
edges.forEach(([a, b]) => { const na = N[a], nb = N[b];
  if (na.group === nb.group && na.orbit === nb.orbit && na.orbit > 0 && G[na.group]) { const g = G[na.group]; A.push(ix[a], ix[b], X(g.x), Y(g.y)); }
  else E.push(ix[a], ix[b]); });
const OV = {};
for (const c in OVR) { OV[c] = []; for (const base in OVR[c]) { if (ix[base] === undefined) continue; const t = nodeText(base, c); OV[c].push([ix[base], nmI(t.tr), t.st.map(stI), nmI(t.en), icI(t.icon)]); } }
const startsIx = {}; for (const c in starts) startsIx[c] = ix[starts[c]];
const out = { w: X(maxx), h: Y(maxy), P, F, E, A, starts: startsIx, B, NT, ST, NS, IC, OV };
fs.writeFileSync(process.argv[3], JSON.stringify(out));
fs.writeFileSync(D + 'icons_needed.json', JSON.stringify(IC));
console.error('nodes', ids.length, 'edges', E.length / 2, 'arcs', A.length / 4, 'icons', IC.length, 'size', fs.statSync(process.argv[3]).size, 'starts', JSON.stringify(starts));
