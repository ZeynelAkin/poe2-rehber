// Fetch Turkish names from poe2db.tw/tr/<slug> titles
const fs = require('fs');
const terms = [...new Set(fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean))];
const out = {};
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  for (const t of terms) {
    const slug = encodeURIComponent(t.replace(/ /g, '_')).replace(/%2C/g, ',');
    try {
      const r = await fetch('https://poe2db.tw/tr/' + slug, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const h = await r.text();
      const m = h.match(/<title>([^<]*)<\/title>/);
      let tt = m ? m[1].replace(/\s*-\s*PoE2DB.*$/, '').trim() : '';
      tt = tt.replace(/&#039;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');
      out[t] = r.status === 200 ? tt : null;
      console.log(r.status, t, '=>', tt);
    } catch (e) { out[t] = null; console.log('ERR', t, e.message); }
    await sleep(250);
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
})();
