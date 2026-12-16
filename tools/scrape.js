// Scrape PoE2DB Turkish pages: name, icon, popup lines. Download icons.
const fs = require('fs');
const path = require('path');
const [, , listFile, outJson, iconDir] = process.argv;
const L = JSON.parse(fs.readFileSync(listFile, 'utf8'));
fs.mkdirSync(iconDir, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const dec = s => s.replace(/&#0?39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const slugOf = t => t.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
const out = fs.existsSync(outJson) ? JSON.parse(fs.readFileSync(outJson, 'utf8')) : {};
(async () => {
  for (const type in L) for (const en of L[type]) {
    
    const url = 'https://poe2db.tw/tr/' + encodeURIComponent(en.replace(/ /g, '_'));
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const h = await r.text();
      const o = { type, ok: r.status === 200 };
      const tt = h.match(/<title>([^<]*)<\/title>/); o.tr = tt ? dec(tt[1].replace(/\s*-\s*PoE2DB.*$/, '').trim()) : en;
      const im = h.match(/og:image" content="([^"]+)"/); let img = im ? im[1] : '';
      if (type === 'skill' || type === 'support') { const g = h.match(/<img[^>]*class="gemSkill"[^>]*src="([^"]+)"/) || h.match(/<img[^>]*src="([^"]+)"[^>]*class="gemSkill"/); if (type === 'skill' && g) img = g[1]; }
      if (img && !/^https?:/.test(img)) img = 'https://cdn.poe2db.tw/image/' + img.replace(/\.png$/i, '.webp');
      const ds = h.match(/og:description" content="([^"]*)"/); o.desc = ds ? dec(ds[1]) : '';
      const i = h.indexOf('class="newItemPopup');
      if (i > 0) {
        let s = h.slice(i, i + 12000);
        const cut = s.search(/Show hidden stats|Yetenekler, yetenek panelinde|Etkilerini uygulamak|>\s*ID\s*<|Unique Ründövümü|data-category=/);
        s = s.slice(s.indexOf('>') + 1, cut > 0 ? cut : undefined);
        o.lines = dec(s.replace(/<br ?\/?>/g, '\n').replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, ''))
          .split('\n').map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean)
          .filter(x => !/^(base deal no damage|display |Show hidden|#)/i.test(x) && x !== en);
      }
      if (img && !fs.existsSync(path.join(iconDir, slugOf(en).toLowerCase() + '.webp'))) {
        const fn = slugOf(en).toLowerCase() + '.webp';
        const ir = await fetch(img, { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const ct = ir.headers.get('content-type') || '';
        if (ir.ok && /image/.test(ct)) { fs.writeFileSync(path.join(iconDir, fn), Buffer.from(await ir.arrayBuffer())); o.icon = fn; }
        else o.iconErr = ir.status + ' ' + ct;
      }
      if (!o.icon && fs.existsSync(path.join(iconDir, slugOf(en).toLowerCase() + '.webp'))) o.icon = slugOf(en).toLowerCase() + '.webp';
      out[en] = o;
      console.log(r.status, type, en, '=>', o.tr, o.icon || o.iconErr || '-', (o.lines || []).length);
    } catch (e) { console.log('ERR', en, e.message); }
    await sleep(300);
  }
  fs.writeFileSync(outJson, JSON.stringify(out, null, 1));
})();
