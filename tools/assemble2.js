const fs = require('fs'), path = require('path');
const d = __dirname, out = process.argv[2];
const T = fs.readFileSync(d + '/template.html', 'utf8').split('\n');
let src;
const TI = T.findIndex(l => l.includes('id="treedata"'));
if (TI >= 0) {
  const end = T.findIndex((l, i) => i > 400 && l.startsWith('const ORDER='));
  src = [...T.slice(0, TI), fs.readFileSync(d + '/head.js', 'utf8'), ...T.slice(TI + 8, end), fs.readFileSync(d + '/tail.js', 'utf8'), '</script>', '</body>', '</html>', ''].join('\n');
  fs.writeFileSync(d + '/template2.html', src);
} else src = fs.readFileSync(d + '/template2.html', 'utf8');
// translations
const TR = {};
for (const f of ['tr.json', 'tr2.json', 'tr3.json', 'tr4.json', 'tr5.json']) { const j = JSON.parse(fs.readFileSync(d + '/trpages/' + f, 'utf8')); for (const k in j) if (j[k] && j[k] !== k && !/_/.test(j[k])) TR[k] = j[k]; }
Object.assign(TR, { 'Enfolding Dawn': 'Saran Şafak', 'Bones of Ullr': "Ullr'ın Kemikleri", 'Waveshaper': 'Dalgabiçen', 'Soul Mantle': 'Ruh Mantosu', 'Prism Guardian': 'Prizma Muhafızı', 'Evergrasping Ring': 'Sonsuz Kavrayış Yüzüğü', 'Mageblood': 'Büyükanı', 'Trenchtimbre': 'Siper Tınısı', "Tyranny's Grip": 'Zorba Yumruğu', 'Silks of Veneration': 'Hürmet İpeği', 'Mask of the Stitched Demon': 'Dikişli İblis Maskesi', "Lavianga's Spirits": "Lavianga'nın Ruhu", 'Prism of Belief': 'İnanç Prizması', 'Time-Lost Sapphire': 'Zamanda Kaybolmuş Safir', 'Rattling Sceptre': 'Tıkırdayan Septer', 'Shrine Sceptre': 'Mabet Septeri', 'Chronal Sceptre': 'Zaman Bükümlü Septer', 'Sacramental Robe': 'Mukaddes Cübbe', 'Vile Robe': 'Menfur Cübbe', 'Makeshift Crossbow': 'Eğreti Arbalet', 'Cruel Hegemony': 'Zalim Üstünlük' });
Object.assign(TR,{'Nightwalker':'Gölge Takibi','Blackheart':'Karayürek','Foxshade':'Tilki Kılığı','Goldrim':'Yaldızlı Kenar','Death Rush':'Tez Ölüm',"Atsak's Sight":"Atsak'ın Bakışı",'Expert Planning':'Uzman Planlaması',"Ryslatha's Coil":"Ruslatha'nın Sarmalı",'Wanderlust':'Keşfetme Arzusu','First Blood':'İlk Kan',"Reaper's Touch":"Azrail'in Dokunuşu",'Dark Fortune':'Kara Servet',"Prospero's Blade":"Prospero'nun Bıçağı","Target: The Lord's Labyrinth":'Hedef: Lordun Labirenti',"Target: Maligaro's Workshop":"Hedef: Maligaro'nun Atölyesi",'The Grand Heist':'Büyük Soygun','The Rust King':'Paslı Kral'});
delete TR['Command'];
Object.assign(TR, { 'Origin Tower': 'Köken Kulesi', 'Well of Souls': 'Ruhlar Kuyusu', 'Ruins of Kingsmarch': 'Kingsmarch Harabeleri', 'Origin Cradle': 'Köken Beşiği', 'Simulacrum': 'Benzetim' });
const TD2 = JSON.parse(fs.readFileSync(d + '/treedata/compact2.json', 'utf8'));
const addT = (en, tr) => { if (en && tr && en !== tr && !TR[en]) TR[en] = tr; };
TD2.NS.forEach(a => addT(TD2.NT[a[2]], TD2.NT[a[0]])); for (const c in TD2.OV) TD2.OV[c].forEach(o => addT(TD2.NT[o[3]], TD2.NT[o[1]]));
// gem / item details
const I = JSON.parse(fs.readFileSync(d + '/trpages/items.json', 'utf8'));
const GD = {};
for (const en in I) { const o = I[en]; if (!o.ok) continue;
  GD[en] = { tr: TR[en] || o.tr, ty: o.type, ic: o.icon || '', d: o.desc || '', l: (o.lines || []).filter(x => !/[<"]|\[\d+\]$/.test(x)).slice(0, 40) }; }
const J = x => JSON.stringify(x).replace(/</g, '\\u003c');
src = src.replace('__TR__', () => J(TR)).replace('__GD__', () => J(GD)).replace('__CAMP__', () => J(require(d + '/campaign.js'))).replace('__ATL__', () => J(require(d + '/atlas.js')));
fs.writeFileSync(path.join(out, 'index.html'), src);
fs.mkdirSync(path.join(out, 'icons'), { recursive: true }); fs.mkdirSync(path.join(out, 'data'), { recursive: true });
let n = 0; for (const en in GD) if (GD[en].ic) { const src = path.join(d, 'icons', GD[en].ic); if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, 'icons', GD[en].ic)); n++; }
fs.copyFileSync(d + '/treedata/compact2.json', path.join(out, 'data', 'tree.json'));
fs.copyFileSync(d + '/treedata/treeicons.json', path.join(out, 'data', 'treeicons.json'));
fs.copyFileSync(d + '/craftdata/craft.json', path.join(out, 'data', 'craft.json'));
fs.copyFileSync(d + '/craftdata/crafticons.json', path.join(out, 'data', 'crafticons.json'));
console.log('index', src.length, 'GD', Object.keys(GD).length, 'icons', n);
