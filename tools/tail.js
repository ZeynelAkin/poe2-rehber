const ORDER=['lich','infernalist','spiritwalker','varashta','shaman','chayula','smith','tactician','pathfinder','infiltrator','assassin'];
const GB=[['+ tüm minyon yetenek seviyesi',100],['% artan Ruh, + Ruh',85],['Can ve direnç',80],['Enerji Kalkanı',70],['Botta hareket hızı',60],['Kaos direnci',45]];
const CHG=['Spektre ve evcil yaratıklarda büyü hasarı hatası düzeltildi: taş seviyesi 20\'de yaklaşık %55 daha az. Saldırı yapan spektre ve yaratıklar biraz telafi aldı.','Yeni "Ölümsüz" (Undead) minyon türü: Hiddetli Ruhlar, spektreler, Mezarından Çıkarma, tüm iskeletler, zombiler.','İskelet İzbandut Parçalayan Kükreme 3 sn (önce 8), %20 daha fazla hasar. Nişancı Gaz Oku 4 sn (önce 6). Buz Büyücüsü Buz Zırhı 6 sn (önce 12).','Cehennem Tazısı artık yoldaş değil, komut.','Diriltme: minyon 7.5 sn, yoldaş 15 sn.','Septerlerde minyon yetenek seviyesi artık önek (önce sonek).','Tüm karakterlere ücretsiz pasif sıfırlama verildi; 38 destek taşı serisi kaldırıldı.'];
const PC=['#e8c26e','#ff8a5c','#e0564a','#e07bb5','#5fd0b8','#b07be0','#8fb4ff'];
/* endgame setups, key uniques, places (from the same guides) */
const X={
 lich:{best:[['Bind Spectre','Veba Hasatçısı (Sv92+) — ana hasar',["Dialla's Desire","Uul-Netol's Embrace"]],['Skeletal Brute','Parçalayan Kükreme komutu',[]],['Skeletal Storm Mage','Şok, Toplanma',["Esh's Radiance"]],['Wolf Pack','Ön saf + %10 hasar azaltma',["Tecrod's Revenge","Romira's Requital",'Loyalty']],['Ravenous Swarm','',["Uruk's Smelting"]],['Skeletal Cleric','İyileştirme, diriltme',['Last Gasp']],['Despair','Lanet (Sonsuz Kavrayış ile)',[]],['Pain Offering','Boss başında',['Efficiency I']],['Convalescence','Savunma',[]]],
  uniq:['Prism Guardian','Evergrasping Ring','Cadigan\'s Epiphany','Bones of Ullr','Enfolding Dawn','Mask of the Stitched Demon','Mageblood'],
  plc:[['Act 1','The King in the Mists','İlk İşlenmemiş Ruh Taşı (seviye 4) → Hiddetli Ruhlar'],['Act 2','The Lost City','Golden Tomb yan görevi: yüksek seviye Ruh Taşı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Ruhsuz Form'],['Act 3','Trial of Chaos','2. yükseliş: Nekromantik Aktarıcı'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı\'nı bağla','Vaal Guard']]},
 infernalist:{best:[['Bind Spectre','Vaal Muhafızı — ana hasar',['Multishot I','Fire Attunement','Feeding Frenzy I']],['Raging Spirits','Ateş büyülerinden ruhlar',['Last Gasp','Fire Attunement','Feeding Frenzy I']],['Skeletal Cleric','',['Last Gasp']],['Flame Wall','Tutuşturma',[]],['Elemental Weakness','Lanet',[]],['Pain Offering','',[]]],
  uniq:['Enfolding Dawn','Waveshaper','Bones of Ullr'],
  plc:[['Act 1','The King in the Mists','İlk Ruh Taşı → Hiddetli Ruhlar'],['Act 2','The Lost City','Golden Tomb: yüksek seviye Ruh Taşı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Sadık Cehennem Tazısı'],['Act 3','Trial of Chaos','2. yükseliş: Değişmiş Beden'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard']]},
 spiritwalker:{best:[['Tame Beast','Zekoa / Kudretli Gümüşyumruk — ana hasar',['Rage III','Rapid Attacks II']],['Wolf Pack','9–10 kurt',["Tecrod's Revenge"]],['Sniper\'s Mark','Şok, zırh kırma',[]],['Despair','Lanet',[]],['Skeletal Cleric','',[]],['Convalescence','Kaos Aşısı savunması',[]],['Pain Offering','',[]]],
  uniq:['Tyranny\'s Grip','Trenchtimbre','Evergrasping Ring','Cadigan\'s Epiphany','Soul Mantle','Mageblood'],
  plc:[['Act 1','Clearfell','Renly\'den Eğreti Arbalet'],['Act 2','The Lost City','Golden Tomb: seviye 6 Ruh Taşı → Açgözlü Sürü'],['Act 2','Trial of the Sekhemas','1. yükseliş: Vahşi Koruyucu, sonra minyon ağacına sıfırla'],['Act 3','Jungle Ruins','Kudretli Gümüşyumruk\'u evcilleştir','Mighty Silverfist'],['Act 3','Trial of Chaos','2. yükseliş: Doğanın Düzeni'],['Harita','Infested Barrens','Troubled Camp nadir yaratıkları: Sürat auralı yoldaş'],['Harita','Rupture','Ya da Nehir Kıyısı: Zekoa, the Headcrusher']]},
 varashta:{best:[['Kelari\'s Deception','Cin komutu — ana hasar',["Vorana's Siege","Kurgal's Leash"]],['Navira\'s Fracturing','Soğumuş Zemin patlatma',[]],['Ice Nova','Güçlendirilmiş: Soğumuş Zemin',[]],['Cast on Minion Death','Buz Novası yükü',['Powered by Verisium']],['Bind Spectre','Kaos Fanatiği',['Wildshards II','Pierce III',"Tecrod's Revenge"]],['Ravenous Swarm','',["Uruk's Smelting"]],['Convalescence','',[]],['Pain Offering','',[]]],
  uniq:['Silks of Veneration','Prism Guardian','Evergrasping Ring','Cadigan\'s Epiphany','Bones of Ullr','Lavianga\'s Spirits'],
  plc:[['Act 1','Cemetery of the Eternals','İsteğe bağlı: nadir Ölüm Şövalyesi spektresi','Death Knight'],['Act 1','The King in the Mists','İlk Ruh Taşı → Hiddetli Ruhlar'],['Act 2','The Lost City','Golden Tomb: yüksek seviye Ruh Taşı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Kelari\'nin Baryası'],['Act 3','Trial of Chaos','2. yükseliş: Ruzhan\'ın Baryası'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard'],['Erken harita','Chaos Zealot','Kıvılcım atan Kaos Fanatiği\'ni bağla','Chaos Zealot']]},
chayula:{best:[['Bind Spectre','Kaos Fanatiği — ana hasar',['Wildshards II','Pierce III',"Dialla's Desire"]],['Skeletal Brute','Korkutma komutu',[]],['Skeletal Sniper','Geç dönem',[]],['Skeletal Storm Mage','Şok',["Esh's Radiance"]],['Ravenous Swarm','',["Uruk's Smelting"]],['Wolf Pack','',['Loyalty']],['Convalescence','',["Uhtred's Constellation"]],['Frost Bomb','Maruziyet',[]],['Pain Offering','',[]]],
  uniq:['Enfolding Dawn','Bonemeld','Bones of Ullr','Prism Guardian','Cadigan\'s Epiphany','Lavianga\'s Spirits'],
  plc:[['Act 1','Clearfell','Renly\'den Eğreti Arbalet'],['Act 1','Freythorn','Ruh Taşı → Savaş Sancağı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Uyanık Rüya'],['Act 3','Azak Bog','+30 Ruh → Kurt Sürüsü'],['Act 3','Trial of Chaos','2. yükseliş'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard'],['Act 5','Blighted Crypt','+40 Ruh, minyona sıfırla'],['Erken harita','Chaos Zealot','Kıvılcım atan Kaos Fanatiği','Chaos Zealot']]},
 shaman:{best:[['Bind Spectre','Buzlu Fanatik — ana hasar',["Dialla's Desire",'Wildshards II']],['Skeletal Storm Mage','Şok',[]],['Skeletal Brute','',[]],['Wolf Pack','',['Loyalty',"Tecrod's Revenge"]],['Despair','',[]],['Pain Offering','',[]],['Convalescence','',[]],['Frost Bomb','',[]]],
  uniq:['Enfolding Dawn','Bones of Ullr','Prism Guardian','Evergrasping Ring','Waveshaper'],
  plc:[['Act 1','Freythorn','İlk Ruh Taşı → Hiddetli Ruhlar'],['Act 2','Valley of the Titans','+1 tılsım yuvası = +40 Ruh (Kutsal Akış)'],['Act 2','Trial of the Sekhemas','1. yükseliş: Kutsal Akış'],['Act 3','Azak Bog','+30 Ruh'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard'],['Act 5','Blighted Crypt','+40 Ruh']]},
 smith:{best:[['Bind Spectre','Kaos Fanatiği — ana hasar',['Wildshards II','Pierce III',"Dialla's Desire"]],['Skeletal Brute','',[]],['Wolf Pack','',['Loyalty']],['Skeletal Cleric','',[]],['Despair','',[]],['Pain Offering','',[]],['War Banner','',[]]],
  uniq:['Prism Guardian','Bones of Ullr','Evergrasping Ring'],
  plc:[['Act 1','Freythorn','Ruh Taşı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Canlı Silah'],['Act 3','Azak Bog','+30 Ruh'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard'],['Act 5','Blighted Crypt','+40 Ruh'],['Erken harita','Chaos Zealot','Kaos Fanatiği','Chaos Zealot']]},
 tactician:{best:[['Bind Spectre','Kaos Fanatiği — ana hasar',['Wildshards II','Pierce III',"Dialla's Desire"]],['War Banner','Sağlam Plan ile yarı rezerv',[]],['Wolf Pack','',['Loyalty']],['Skeletal Brute','',[]],['Skeletal Cleric','',[]],['Pain Offering','',[]],['Despair','',[]]],
  uniq:['Prism Guardian','Bones of Ullr'],
  plc:[['Act 1','Freythorn','Ruh Taşı → Savaş Sancağı'],['Act 2','Trial of the Sekhemas','1. yükseliş: Sağlam Plan'],['Act 3','Azak Bog','+30 Ruh'],['Act 3 sonu','Utzaal','Bombacı Vaal Muhafızı','Vaal Guard'],['Act 5','Blighted Crypt','+40 Ruh'],['Erken harita','Chaos Zealot','Kaos Fanatiği','Chaos Zealot']]},
 pathfinder:{best:[['Tame Beast','Gümüşyumruk / Zekoa — ana hasar',['Rage III','Rapid Attacks II']],['Wolf Pack','',["Tecrod's Revenge"]],['Sniper\'s Mark','',[]],['Despair','',[]],['Skeletal Cleric','',[]],['Convalescence','',[]]],
  uniq:['Tyranny\'s Grip','Trenchtimbre','Bones of Ullr'],
  plc:[['Act 1','Freythorn','Ruh Taşı → Kurt Sürüsü'],['Act 2','Trial of the Sekhemas','1. yükseliş: Yol Arayıcı'],['Act 3','Jungle Ruins','Kudretli Gümüşyumruk\'u evcilleştir','Mighty Silverfist'],['Act 3','Azak Bog','+30 Ruh'],['Act 5','Blighted Crypt','+40 Ruh'],['Harita','Rupture','Ya da Nehir Kıyısı: Kafa Ezici Zekoa']]},
 infiltrator:{best:[['Freezing Trap','Dondurma + ana temizleme',['Deep Freeze']],['Concussive Trap','Boss hasarı',['Cold Attunement']],['Cluster Trap','Endgame',['Contingency Plan']],['Shrapnel Trap','Dart Tuzakları',['Living Lightning II','Chain II','Fork']],['Null Trap','Temizleme',[]],['Frost Bomb','Maruziyet',[]],['Freezing Mark','',[]],['Detonate','',[]],['Shroud','Kaçış',['Conceal']],['Ghost Dance','Ruh',[]]],
  uniq:['Goldrim','Foxshade','Nightwalker','Death Rush','Blackheart','Atsak\'s Sight'],
  plc:[['Act 1','The Red Vale','Kil Tuzağı (tuzak silahı)'],['Act 1','The Red Vale','Paslı Kral: Sarsıcı Tuzak taşı','The Rust King'],['Act 2','Trial of the Sekhemas','1. yükseliş: Uzman Planlama'],['Act 3','Trial of Chaos','2. yükseliş: Lordun Labirenti'],['Act 4','—','Seviye 52: Boşluk Tuzağı ve Soğuk Uyumu'],['Endgame','—','3. ve 4. yükseliş: Maligaro\'nun Atölyesi, Büyük Soygun']]},
 assassin:{best:[['Blade of Night','Temizleme + körleştirme',['Rapid Attacks II','Close Combat II','Brutality II','Inner Rage']],['Shadow Assault','Boss hasarı',['Ancestral Crescendo','Concentrated Area']],['Eclipse','Hasar penceresi',['Glorious Carnage']],['Bloodstalker','İkinci gizlilik',[]],['Shroud','Kaçış + pusu',['Conceal']],['Nightmare','İsteğe bağlı',[]],['Cloak of Darkness','Ruh',[]],['Ghost Dance','Ruh',[]]],
  uniq:['Nightwalker','Goldrim','Atsak\'s Sight','Wanderlust','Ryslatha\'s Coil'],
  plc:[['Act 1','The Red Vale','Kocakarı Bıçağı (silah yığınları) ve Kil Tuzağı'],['Act 1','Freythorn','Ruh Taşı → Tırtıklı Kenar'],['Act 1 sonu','—','Leitis: Gölge Hücumu'],['Act 2','—','Zarka: Gölge Çıkarma'],['Act 2','Trial of the Sekhemas','1. yükseliş: İlk Kan'],['Act 3','Azak Bog','+30 Ruh → Kasvetli Pazarlık'],['Act 3','Trial of Chaos','2. yükseliş: Azrail\'in Dokunuşu'],['Act 4–5','—','Seviye 52: Tutulma']]},
};
const $=id=>document.getElementById(id);
let st={};try{st=JSON.parse(localStorage.getItem('poe2minion')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('poe2minion',JSON.stringify(st))}catch(e){}};
let cur='lich',ph=0;
$('cls').innerHTML=ORDER.map(k=>{const b=B[k];return `<button id="b-${k}" data-k="${k}" aria-pressed="false"><b>${esc(b.cls)}</b>${b.pri?'<span class="pri">Öncelik</span>':''}<small>${esc(b.name)}</small></button>`}).join('');

/* ---------- details dialog ---------- */
const MORE=/daha fazla|daha az|\bmore\b|\bless\b/i;
let lastFocus=null;
function openG(en){
 const g=GD[en];if(!g)return;lastFocus=document.activeElement;
 const L=(g.l||[]).filter(x=>!/[<"]|\[\d+\]$|^Bölge:/.test(x));
 const head=L.slice(1,3);
 const meta=L.filter(x=>/^(Kademe|Seviye|Bedel|Rezerve|Büyü Kullanma|Saldırı|Bekleme|Kritik|Gerektirdiği|Destek Gereksinimleri|Kategori|Kalite:|Zırh:|Enerji Kalkanı:|Kaçınma:|Blok)/.test(x)&&!/:$/.test(x));
 const rest=L.slice(3).filter(x=>!meta.includes(x));
 const desc=g.ty==='skill'||g.ty==='support'?g.d:'';
 const area=(g.l||[]).find(x=>/^Bölge:/.test(x));
 const stats=(g.ty==='passive'||g.ty==='asc')?(g.d||'').split('\n'):rest.filter(x=>x!==desc&&x!==g.tr);
 $('dlgc').innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding-right:40px">${ico(en,'lg')}<div><h3 id="dlgt" style="margin:0">${esc(g.tr)}</h3>${g.tr!==en?`<p class="en" style="margin:2px 0 0">${esc(en)}</p>`:''}<p class="mut sm" style="margin:2px 0 0">${esc(head.join(' · '))}</p></div></div>
 ${meta.length?`<div class="meta">${meta.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}
 ${desc?`<p class="desc">${esc(desc)}</p>`:''}
 ${area?`<p><b>${esc(area)}</b></p>`:''}
 <ul class="st">${stats.filter(Boolean).slice(0,24).map(x=>`<li class="${MORE.test(x)?'more':''}">${esc(x)}</li>`).join('')}</ul>
 <p class="mut sm" style="margin-top:12px">Kaynak: PoE2DB Türkçe. Sarı satırlar "daha fazla/az" çarpanları.</p>`;
 $('dlg').hidden=false;$('dlgx').focus();
}
const closeG=()=>{$('dlg').hidden=true;if(lastFocus)lastFocus.focus()};
$('dlgx').addEventListener('click',closeG);
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))closeG()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dlg').hidden)closeG()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b&&GD[b.dataset.g]){e.preventDefault();openG(b.dataset.g)}});

/* ---------- tree ---------- */
let TD=null;
const cv=$('tc'),cx=cv.getContext('2d');
let V={s:.1,x:0,y:0},tp={upto:99},dpr=1,W=0,H=0,sel=-1;
let nodePh=new Map(),targets=[],ORD=[],tgtSet=new Map(),alloc=new Set();
const NS={Witch:'Cadı / Büyücü',Huntress:'Avcı / Okçu',Warrior:'Savaşçı / Yağmacı',Mercenary:'Paralı Asker / Düellocu',Monk:'Keşiş / Gölge',Druid:'Druid / Tapınak Şv.'};
let OVm=new Map();const IMG=new Map();let rq=0;
const icf=k=>k.replace(/[^A-Za-z0-9]/g,'_');let TIC=null;const BM=new Map();
const tic=(k,c)=>k?'<canvas class="ic'+(c?' '+c:'')+'" width="64" height="64" data-tic="'+esc(icf(k))+'" aria-hidden="true"></canvas>':'';
function paintIc(root){if(!TIC)return;(root||document).querySelectorAll('canvas[data-tic]').forEach(c=>{const b=bmp(c.dataset.tic);if(b){const g=c.getContext('2d');g.clearRect(0,0,64,64);g.drawImage(b,0,0,64,64);c.removeAttribute('data-tic')}})}
function bmp(f){let m=BM.get(f);if(m===undefined){m=null;BM.set(f,null);const s=TIC&&TIC[f];if(s){const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));createImageBitmap(new Blob([u],{type:'image/webp'})).then(b=>{BM.set(f,b);if(!rq){rq=1;requestAnimationFrame(()=>{rq=0;draw();paintIc()})}}).catch(()=>{})}}return m}
function nd(i){const o=OVm.get(i);if(o)return {n:TD.NT[o[1]],st:o[2].map(k=>TD.ST[k]),en:TD.NT[o[3]],ic:TD.IC[o[4]],ov:1};const a=TD.NS[i];return {n:TD.NT[a[0]],st:a[1].map(k=>TD.ST[k]),en:TD.NT[a[2]],ic:a[3]>=0?TD.IC[a[3]]:''}}
function img(k){return bmp(icf(k))}
function loadAlloc(){const a=(st.alloc2&&st.alloc2[cur])||[];alloc=new Set(a)}
function saveAlloc(){st.alloc2=st.alloc2||{};st.alloc2[cur]=[...alloc];save()}
function prepTree(){
 if(!TD)return;
 OVm=new Map(((TD.OV||{})[B[cur].clsEn]||[]).map(o=>[o[0],o]));
 const b=TD.B[cur];nodePh=new Map();targets=[];ORD=[];tgtSet=new Map();
 b.t.forEach((x,i)=>{x[3].forEach(n=>{if(!nodePh.has(n)){nodePh.set(n,x[2]);ORD.push(n)}});targets.push({i:x[0],en:x[1],ph:x[2],n:i+1,cost:x[3].length});tgtSet.set(x[0],i+1)});
 nodePh.set(b.s,-1);loadAlloc();sel=-1;
 const P=B[cur].P,phs=[...new Set(b.t.map(x=>x[2]))].sort((a,c)=>a-c);
 $('upto').innerHTML=phs.map(p=>`<option value="${p}">${esc(P[p]?P[p].tab:'')} sonuna kadar</option>`).join('')+'<option value="99" selected>Tüm yol</option>';
 tp.upto=99;
 $('tleg').innerHTML=phs.map(p=>`<span><i style="background:${PC[p]}"></i>${esc(P[p]?P[p].tab:'')}</span>`).join('')+'<span><i style="background:#fff"></i>Aldığın</span>';
 let cum=0;
 $('tlist').innerHTML=targets.map(x=>{cum+=x.cost;return `<li data-i="${x.i}" data-ph="${x.ph}">${tic(nd(x.i).ic)}<b class="n" style="background:${PC[x.ph]}">${x.n}</b><span>${esc(nd(x.i).n||t(x.en))}${(nd(x.i).n||'')!==x.en?`<small>${esc(x.en)}</small>`:''}<small>+${x.cost} puan · toplam ${cum}</small></span></li>`}).join('');
 $('tinfo').innerHTML='<p class="mut" style="margin:0">Haritada bir düğüme dokun: adı, statları ve yoldaki yeri burada görünür. Oyunda aldığın düğümleri "Sıradaki düğümü al" ile işaretleyerek ilerle; beyaz halka bir sonraki düğümü gösterir.</p>';
 updPts();paintIc($('tlist'));
}
const nextNode=()=>ORD.find(n=>!alloc.has(n));
const nname=i=>nd(i).n||'Nitelik';
function updPts(){
 let c=0;targets.forEach(x=>{if(x.ph<=tp.upto)c+=x.cost});
 $('pts').textContent='Bu kısım için ~'+c+' pasif puanı';
 document.querySelectorAll('#tlist li').forEach(li=>li.classList.toggle('off',+li.dataset.ph>tp.upto));
 const done=ORD.filter(n=>alloc.has(n)).length,extra=[...alloc].filter(n=>!nodePh.has(n)).length;
 $('pcount').textContent=done+' / '+ORD.length;
 $('pbar2').style.width=(ORD.length?done/ORD.length*100:0)+'%';
 const nx=nextNode();
 if(nx===undefined)$('pnext').textContent='Yol tamam!'+(extra?' · yol dışı '+extra:'');
 else{const tg=targets.find(x=>TD.B[cur].t[x.n-1][3].includes(nx));$('pnext').textContent='Sıradaki: '+nname(nx)+(tg?' → hedef '+tg.n+': '+t(tg.en):'')+(extra?' · yol dışı '+extra:'')}
}
function size(){const r=cv.getBoundingClientRect();dpr=window.devicePixelRatio||1;W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr}
function fit(ids,pad){
 let a=1e9,b=1e9,c=-1e9,d=-1e9;ids.forEach(i=>{const x=TD.P[2*i],y=TD.P[2*i+1];a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)});
 const w=Math.max(c-a,20),h=Math.max(d-b,20);V.s=Math.min((W-pad*2)/w,(H-pad*2)/h);V.x=W/2-(a+w/2)*V.s;V.y=H/2-(b+h/2)*V.s;draw();
}
const pathIds=()=>{const b=TD.B[cur];const s=[b.s];b.t.forEach(x=>{if(x[2]<=tp.upto)s.push(...x[3])});return s};
const fitPath=()=>{if(TD&&W)fit(pathIds(),60)};
const fitAll=()=>{if(!TD)return;V.s=Math.min(W/TD.w,H/TD.h)*.96;V.x=(W-TD.w*V.s)/2;V.y=(H-TD.h*V.s)/2;draw()};
const center=(i,s)=>{V.s=s||Math.max(V.s,3);V.x=W/2-TD.P[2*i]*V.s;V.y=H/2-TD.P[2*i+1]*V.s;draw()};
function on(n){const p=nodePh.get(n);return p!==undefined&&p<=tp.upto}
function draw(){
 if(!W||!TD)return;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 const P=TD.P,E=TD.E,F=TD.F,s=V.s,X=i=>P[2*i]*s+V.x,Y=i=>P[2*i+1]*s+V.y;
 const A=TD.A||[];
 const seg=(a,b,q)=>{if(q<0){cx.moveTo(X(a),Y(a));cx.lineTo(X(b),Y(b));return}const gx=A[q+2]*s+V.x,gy=A[q+3]*s+V.y,r=Math.hypot(X(a)-gx,Y(a)-gy);let t1=Math.atan2(Y(a)-gy,X(a)-gx),t2=Math.atan2(Y(b)-gy,X(b)-gx);let d=t2-t1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;cx.moveTo(X(a),Y(a));cx.arc(gx,gy,r,t1,t1+d,d<0)};
 const each=fn=>{for(let k=0;k<E.length;k+=2)fn(E[k],E[k+1],-1);for(let k=0;k<A.length;k+=4)fn(A[k],A[k+1],k)};
 cx.lineWidth=Math.min(Math.max(.5,s*.35),3);cx.strokeStyle='rgba(140,118,90,.32)';cx.beginPath();each(seg);cx.stroke();
 const rr=Math.min(Math.max(1,s*1.15),9);
 for(let i=0;i<F.length;i++){const f=F[i],x=X(i),y=Y(i);if(x<-20||y<-20||x>W+20||y>H+20)continue;
  const r=f===3?rr*2.4:f===2?rr*1.7:f===4?rr*3:f===5?rr*1.6:rr;
  cx.fillStyle=f===3?'#7a5a8c':f===2?'#6b5a44':f===4?'#3a2f28':f===5?'#3d5a6a':'#4a3f35';
  cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 cx.lineCap='round';const lw=Math.min(Math.max(2.5,s*1.3),10);
 each((a,b,q)=>{const pa=on(a)&&on(b),aa=(alloc.has(a)||nodePh.get(a)<0)&&(alloc.has(b)||nodePh.get(b)<0);if(!pa&&!aa)return;
  cx.lineWidth=aa?lw+2:lw;cx.strokeStyle=aa?'#ffffff':PC[Math.max(nodePh.get(a)||0,nodePh.get(b)||0,0)];cx.globalAlpha=aa?1:.75;cx.beginPath();seg(a,b,q);cx.stroke()});
 cx.globalAlpha=1;
 if(rr>=6){for(let i=0;i<F.length;i++){const f=F[i];if(f===4)continue;const x=X(i),y=Y(i);if(x<-30||y<-30||x>W+30||y>H+30)continue;const k=nd(i).ic;if(!k)continue;const m=img(k);if(!m)continue;const r=(f===3?rr*2.4:f===2?rr*1.7:f===5?rr*1.6:rr)*.92;const lit=alloc.has(i)||on(i);cx.save();cx.beginPath();cx.arc(x,y,r,0,7);cx.clip();cx.globalAlpha=lit?1:.45;cx.drawImage(m,x-r,y-r,2*r,2*r);cx.restore()}}
 nodePh.forEach((p,i)=>{if(p>tp.upto)return;const f=F[i];const r=(f===3?rr*2.5:f===2?rr*1.9:rr*1.25)+1;const c=p<0||alloc.has(i)?'#fff':PC[p];cx.beginPath();cx.arc(X(i),Y(i),r,0,7);if(rr>=6&&f!==4){cx.strokeStyle=c;cx.lineWidth=Math.max(2,rr*.35);cx.stroke()}else{cx.fillStyle=c;cx.fill()}});
 alloc.forEach(i=>{if(nodePh.has(i))return;const r=rr*1.6+1;cx.beginPath();cx.arc(X(i),Y(i),r,0,7);if(rr>=6){cx.strokeStyle='#fff';cx.lineWidth=Math.max(2,rr*.35);cx.stroke()}else{cx.fillStyle='#fff';cx.fill()}});
 cx.font='600 13px "Alegreya Sans",sans-serif';cx.textAlign='center';
 for(const c in NS){const i=TD.starts[c];if(i===undefined)continue;const x=X(i),y=Y(i),me=i===TD.B[cur].s;cx.strokeStyle=me?'#fff':'#8a7a64';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,Math.max(8,rr*4),0,7);cx.stroke();
  if(me){cx.fillStyle='#fff';cx.fillText('Başlangıç: '+NS[c],x,y+Math.max(12,rr*4)+14)}}
 const tr=Math.max(11,Math.min(16,s*60));
 targets.forEach(x=>{if(x.ph>tp.upto)return;const px=X(x.i)+(rr>=6?rr*1.6:0),py=Y(x.i)-(rr>=6?rr*1.6:0),got=alloc.has(x.i);
  cx.fillStyle=got?'#fff':PC[x.ph];cx.strokeStyle='#120e0b';cx.lineWidth=2;cx.beginPath();cx.arc(px,py,tr,0,7);cx.fill();cx.stroke();
  cx.fillStyle='#120e0b';cx.font='700 '+Math.round(tr*1.05)+'px Cinzel,serif';cx.textBaseline='middle';cx.fillText(got?'✓':x.n,px,py+1);
  if(s>.5){const lab=nd(x.i).n||t(x.en);cx.font='600 13px "Alegreya Sans",sans-serif';const w=cx.measureText(lab).width+10;
   cx.fillStyle='rgba(14,11,9,.88)';cx.fillRect(px+tr+3,py-10,w,20);cx.fillStyle='#ece3d0';cx.textAlign='left';cx.fillText(lab,px+tr+8,py+1);cx.textAlign='center'}
  cx.textBaseline='alphabetic'});
 if(s>=2.2){cx.font='600 12px "Alegreya Sans",sans-serif';cx.textAlign='center';for(let i=0;i<F.length;i++){const f=F[i];if(f!==2&&f!==3||tgtSet.has(i))continue;const x=X(i),y=Y(i);if(x<0||y<0||x>W||y>H)continue;const lab=nd(i).n;if(!lab)continue;const yy=y+(f===3?rr*2.4:rr*1.7)+13;const w=cx.measureText(lab).width+8;cx.fillStyle='rgba(14,11,9,.75)';cx.fillRect(x-w/2,yy-11,w,15);cx.fillStyle=f===3?'#d7b8ef':'#e6d3a8';cx.fillText(lab,x,yy)}}
 const nx=nextNode();
 if(nx!==undefined){const x=X(nx),y=Y(nx);cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,Math.max(10,rr*3.2),0,7);cx.stroke();cx.setLineDash([4,4]);cx.beginPath();cx.arc(x,y,Math.max(15,rr*4.4),0,7);cx.stroke();cx.setLineDash([])}
 if(sel>=0){const x=X(sel),y=Y(sel);cx.strokeStyle='#5fd0b8';cx.lineWidth=3;cx.beginPath();cx.arc(x,y,Math.max(12,rr*3.6),0,7);cx.stroke()}
}
function showNode(i){
 sel=i;draw();
 const D=nd(i),name=D.n||'',en=D.en||'',stats=D.st;
 const g=GD[en],p=nodePh.get(i),tn=tgtSet.get(i),got=alloc.has(i),f=TD.F[i];
 const kind=f===3?'Kilit taşı':f===2?'Önemli düğüm':f===4?'Sınıf başlangıcı':f===5?'Mücevher yuvası':'Küçük düğüm';
 const where=p===undefined?'Build yolunda değil':p<0?'Başlangıç':'Yolda · '+(B[cur].P[p]?B[cur].P[p].tab:'')+(tn?' · hedef '+tn:'');
 $('tinfo').innerHTML=`${tic(D.ic,'lg')}<div class="tx"><h3 style="margin:0">${esc(name||'Nitelik')}</h3>${en&&en!==name?`<p class="en" style="margin:2px 0 0">${esc(en)}</p>`:''}<p class="lvl" style="margin:4px 0 0">${esc(kind)} · ${esc(where)}</p>${D.ov?`<p class="sm" style="margin:4px 0 0;paintIc($('tinfo'));color:#b07be0">${esc(B[cur].cls)} sınıfına özel düğüm</p>`:''}<ul>${stats.map(x=>`<li>${esc(x).replace(/\n/g,'<br>')}</li>`).join('')||'<li>Stat yok</li>'}</ul></div>${f!==4?`<button class="tbtn${got?' on':''}" id="tgl" data-n="${i}">${got?'Alındı ✓ (kaldır)':'Aldım'}</button>`:''}`;
}
$('tinfo').addEventListener('click',e=>{const b=e.target.closest('#tgl');if(!b)return;const n=+b.dataset.n;alloc.has(n)?alloc.delete(n):alloc.add(n);saveAlloc();updPts();showNode(n)});
function pick(mx,my){let best=-1,bd=196;const P=TD.P;for(let i=0;i<TD.F.length;i++){const dx=P[2*i]*V.s+V.x-mx,dy=P[2*i+1]*V.s+V.y-my,d=dx*dx+dy*dy;if(d<bd){bd=d;best=i}}return best}
function zoom(f,mx,my){const ns=Math.min(Math.max(V.s*f,.15),14);f=ns/V.s;V.x=mx-(mx-V.x)*f;V.y=my-(my-V.y)*f;V.s=ns;draw()}
const ptr=new Map();let pinch=0,moved=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);if(ptr.size===1)moved=0});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);const n=[e.offsetX,e.offsetY];
 if(ptr.size===1){moved+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);V.x+=n[0]-o[0];V.y+=n[1]-o[1];ptr.set(e.pointerId,n);draw()}
 else{moved=99;ptr.set(e.pointerId,n);const [a,b]=[...ptr.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d}});
const tip=document.createElement('div');tip.id='ttip';cv.parentElement.style.position='relative';cv.parentElement.appendChild(tip);let hov=-1;
function hover(e){if(!TD||ptr.size){tip.style.display='none';return}const i=pick(e.offsetX,e.offsetY);const rr=Math.min(Math.max(1,V.s*1.15),9);const P=TD.P,dx=P[2*i]*V.s+V.x-e.offsetX,dy=P[2*i+1]*V.s+V.y-e.offsetY;if(i<0||dx*dx+dy*dy>Math.max(64,rr*rr*6)||TD.F[i]===4){tip.style.display='none';hov=-1;return}
 if(i!==hov){hov=i;const D=nd(i),f=TD.F[i];tip.innerHTML=`<b class="${f===3?'ks':f===2?'nt':''}">${esc(D.n||'Nitelik')}</b>${D.st.map(x=>`<div>${esc(x).replace(/\n/g,'<br>')}</div>`).join('')}`}
 tip.style.display='block';const bw=cv.clientWidth;let lx=e.offsetX+16,ty=e.offsetY+16;if(lx+260>bw)lx=e.offsetX-276;tip.style.left=Math.max(4,lx)+'px';tip.style.top=ty+'px'}
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')hover(e)});cv.addEventListener('pointerleave',()=>{tip.style.display='none'});
const up=e=>{if(ptr.size===1&&moved<6&&TD&&e.type==='pointerup'){const i=pick(e.offsetX,e.offsetY);if(i>=0)showNode(i)}ptr.delete(e.pointerId);pinch=0};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.2:1/1.2,e.offsetX,e.offsetY)},{passive:false});
$('zin').addEventListener('click',()=>zoom(1.4,W/2,H/2));
$('zout').addEventListener('click',()=>zoom(1/1.4,W/2,H/2));
$('zfit').addEventListener('click',fitPath);
$('zall').addEventListener('click',fitAll);
$('znext').addEventListener('click',()=>{const n=nextNode();if(n!==undefined){center(n);showNode(n)}});
$('pgo').addEventListener('click',()=>{const n=nextNode();if(n===undefined)return;alloc.add(n);st.hist2=st.hist2||{};(st.hist2[cur]=st.hist2[cur]||[]).push(n);saveAlloc();updPts();showNode(n)});
$('pundo').addEventListener('click',()=>{const h=(st.hist2&&st.hist2[cur])||[];const n=h.pop();if(n===undefined)return;alloc.delete(n);saveAlloc();updPts();showNode(n)});
$('pphase').addEventListener('click',()=>{const P=ph;TD.B[cur].t.forEach(x=>{if(x[2]<=P)x[3].forEach(n=>alloc.add(n))});saveAlloc();updPts();draw()});
let rArm=0;$('preset').addEventListener('click',()=>{if(!rArm){rArm=1;$('preset').textContent='Emin misin? Tekrar bas';setTimeout(()=>{rArm=0;$('preset').textContent='Sıfırla'},3000);return}rArm=0;$('preset').textContent='Sıfırla';alloc.clear();if(st.hist2)st.hist2[cur]=[];saveAlloc();updPts();draw()});
$('upto').addEventListener('change',e=>{tp.upto=+e.target.value;updPts();fitPath()});
$('tlist').addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;const i=+li.dataset.i;center(i,5);showNode(i)});
const ro=new ResizeObserver(()=>{const first=!W;size();if(first)fitPath();else draw()});ro.observe(cv);
(async()=>{try{const r=await fetch('data/tree.json');if(!r.ok)throw 0;const rd=r.body.getReader();const ch=[];let got=0;for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;$('tload').textContent='Ağaç yükleniyor… '+Math.round(got/1024)+' KB'}
 TD=JSON.parse(new TextDecoder().decode(await new Blob(ch).arrayBuffer()));$('tload').remove();prepTree();fitPath();renderNow();fetch('data/treeicons.json').then(r=>r.json()).then(j=>{TIC=j;BM.clear();draw();paintIc()}).catch(()=>{})}catch(e){$('tload').textContent='Ağaç verisi yüklenemedi. Sayfayı yenilemeyi dene.'}})();

document.addEventListener('click',e=>{const b=e.target.closest('[data-tn]');if(!b||!TD)return;const tg=targets.find(x=>x.en===b.dataset.tn);if(!tg)return;$('route').scrollIntoView({behavior:'smooth'});center(tg.i,5);showNode(tg.i)});
/* ---------- guide ---------- */
function phase(i){
 const b=B[cur],p=b.P[i];ph=i;st.ph=st.ph||{};st.ph[cur]=i;save();
 document.querySelectorAll('#tabs button').forEach((x,j)=>x.setAttribute('aria-selected',j===i));
 $('pbar').style.width=((i+1)/b.P.length*100)+'%';
 $('plvl').textContent=p.lvl;$('ptitle').textContent=p.title;
 $('gems').innerHTML=p.gems.map(g=>`<div class="gem">${nm(g[0],g[1])}${g[2].map(sup).join('')}${g[3]?`<span class="gnote">${esc(g[3])}</span>`:''}</div>`).join('');
 $('rot').innerHTML=p.rot.map((r,k)=>`<li><b>${k+1}</b>${esc(r)}</li>`).join('');
 $('pas').innerHTML=`<div class="tagrow" style="margin:0">${p.pas.map(x=>GD[x]?`<button class="sup" data-g="${esc(x)}">${ico(x,'sm')}${esc(t(x))}${t(x)!==x?` <i class="en">${esc(x)}</i>`:''}</button>`:`<button class="sup" data-tn="${esc(x)}">${esc(t(x))}${t(x)!==x?` <i class="en">${esc(x)}</i>`:''}</button>`).join('')}</div>`;
 const key=cur+'-'+p.id,c=st[key]||{};
 $('todo').innerHTML=p.todo.map((x,k)=>`<label class="chk${c[k]?' done':''}"><input type="checkbox" id="c-${key}-${k}" data-k="${k}"${c[k]?' checked':''}><span>${esc(x)}</span></label>`).join('');
 $('cnt').textContent=Object.values(c).filter(Boolean).length+' / '+p.todo.length;
 $('pwarn').innerHTML=p.warn?`<div class="warn"><b>Uyarı:</b> ${esc(p.warn)}</div>`:'';
}
function renderBest(k){
 const x=X[k];
 $('bestg').innerHTML=x.best.map(s=>`<div class="card bl"><div class="hd">${nm(s[0],'s')}</div>${s[1]?`<p class="mut sm" style="margin:0">${esc(s[1])}</p>`:''}${s[2].length?`<div class="sups">${s[2].map(sup).join('')}</div>`:''}${s[2].map(u=>{const L=GD[u]?(GD[u].l||[]).filter(l=>MORE.test(l)):[];return L.map(l=>`<div class="mline more"><span class="src">${esc(t(u))}</span><b>${esc(l)}</b></div>`).join('')}).join('')}</div>`).join('');
 const rows=[];
 x.best.forEach(s=>{[s[0],...s[2]].forEach(u=>{const g=GD[u];if(!g)return;(g.l||[]).filter(l=>MORE.test(l)&&!/[<"]/.test(l)).forEach(l=>rows.push([u,l]))})});
 B[k].asc.forEach(a=>{const g=GD[a[0]];if(!g)return;(g.d||'').split('\n').filter(l=>MORE.test(l)||/%\d+|\d+%/.test(l)).forEach(l=>rows.push([a[0],l]))});
 const seen=new Set();
 $('mult').innerHTML=rows.filter(r=>{const k2=r[0]+r[1];if(seen.has(k2))return false;seen.add(k2);return true}).map(r=>`<div class="mline${MORE.test(r[1])?' more':''}"><span class="src"><button class="gb2" data-g="${esc(r[0])}">${esc(t(r[0]))}</button></span><b>${esc(r[1])}</b></div>`).join('')||'<p class="mut">Veri yok.</p>';
 $('uniq').innerHTML=x.uniq.map(u=>{const g=GD[u];const mods=g?(g.d||'').split('\n').slice(0,2).join(' · '):'';return `<button data-g="${esc(u)}">${ico(u)}<span><b>${esc(t(u))}</b>${t(u)!==u?` <i class="en">${esc(u)}</i>`:''}<small>${esc(mods)}</small></span></button>`}).join('');
 $('plc').innerHTML=x.plc.map(p=>{const area=t(p[1]);const mon=p[3]&&GD[p[3]]?(GD[p[3]].l||[]).find(l=>/^Bölge:/.test(l)):'';return `<li><div><div class="act2">${esc(p[0])}</div><b>${esc(area)}</b>${area!==p[1]?` <i class="en">${esc(p[1])}</i>`:''}<p style="margin:4px 0 0">${esc(p[2])}</p>${p[3]?`<p class="sm mut" style="margin:4px 0 0"><button class="gb2" data-g="${esc(p[3])}">${esc(t(p[3]))}</button>${mon?' · '+esc(mon):''}</p>`:''}</div></li>`}).join('');
}
/* ---------- now card ---------- */
const CZ=[];CAMP.forEach(a=>a.z.forEach(z=>CZ.push({a:a.act,z})));
let nowT=0;const nowSoon=()=>{clearTimeout(nowT);nowT=setTimeout(renderNow,60)};
function lvlOf(){st.lv=st.lv||{};return Math.min(100,Math.max(1,+st.lv[cur]||1))}
function phaseFor(L){const P=B[cur].P;let k=0;P.forEach((p,i)=>{const m=String(p.lvl).match(/\d+/);if(m&&+m[0]<=L)k=i});return k}
function renderNow(){
 if(!$('nowc'))return;const L=lvlOf();$('nlv').value=L;const cz=st.cz||{},ad=st.ad||{};
 const b=B[cur],pi=phaseFor(L),p=b.P[pi];
 const mains=CZ.filter(o=>o.z[3]==='m');
 const endg=L>=65||cz.a6ref;
 let where='';
 if(!endg){let i=-1;mains.forEach((o,j)=>{if(o.z[2]<=L)i=j});const here=mains[Math.max(0,i)],nx=mains.slice(Math.max(0,i)+1).find(o=>!cz[o.z[0]]);
  where=`<div class="nbox"><div class="nk">Kampanyada büyük ihtimalle</div><b>Perde ${here.a} · ${esc(t(here.z[1]))}</b> <span class="mut sm">(Sv ${here.z[2]})</span>${nx?`<div class="sm" style="margin-top:4px">Sıradaki: <button class="gb2" data-gozone="${nx.z[0]}">${esc(t(nx.z[1]))}</button> <span class="mut">Sv ${nx.z[2]}</span></div>`:''}<div class="sm mut" style="margin-top:4px">Bölge seviyesinin 1–2 üstünde kal.</div></div>`}
 else{const q=ATL.nodes.filter(n=>n.k==='q'||n.k==='z').sort((a,c)=>a.n-c.n).find(n=>!ad[n.id]);
  where=`<div class="nbox"><div class="nk">Endgame</div>${q?`<b>Sıradaki atlas adımı: <button class="gb2" data-goatlas="${q.id}">${esc(t(q.en))}</button></b><div class="sm" style="margin-top:4px">${esc(q.what)}</div>`:'<b>Ana atlas hikâyesi tamam.</b><div class="sm">Bir mekaniğe odaklan; minyon için önce Uçurum ya da Keşif.</div>'}</div>`}
 const miss=CZ.filter(o=>o.z[9]&&/[psrl]/.test(o.z[9])&&o.z[2]<=L&&!cz[o.z[0]]);
 const missH=miss.length?`<div class="nbox warnb"><div class="nk">Kaçırmış olabilirsin (${miss.length})</div><ul class="l sm" style="margin:4px 0 0">${miss.slice(0,5).map(o=>`<li><button class="gb2" data-gozone="${o.z[0]}">${esc(t(o.z[1]))}</button> — ${esc(o.z[7])}</li>`).join('')}</ul>${miss.length>5?`<p class="sm mut" style="margin:4px 0 0">ve ${miss.length-5} tane daha: <a href="#perm">Kalıcı ödüller listesi</a></p>`:''}<p class="sm mut" style="margin:4px 0 0">Aldıysan kampanya haritasında "bitirdim" diye işaretle.</p></div>`:'';
 const qp=CZ.filter(o=>o.z[9]&&o.z[9].includes('p')&&cz[o.z[0]]).length*2,pts=L-1+qp;
 let tree='';
 if(TD){const nx=nextNode(),done=ORD.filter(n=>alloc.has(n)).length;const tg=nx!==undefined?targets.find(x=>TD.B[cur].t[x.n-1][3].includes(nx)):null;
  tree=`<div class="nbox"><div class="nk">Pasif ağaç</div><b>${nx===undefined?'Yol tamam':'Sıradaki düğüm: <button class="gb2" data-gonode="'+nx+'">'+esc(nname(nx))+'</button>'}</b>${tg?`<div class="sm">Hedef: ${esc(nd(tg.i).n||t(tg.en))}</div>`:''}<div class="sm mut" style="margin-top:4px">Seviyene göre ~${pts} puanın olmalı (seviye ${L-1} + görev ${qp}). İşaretli: ${done}.${pts>done?` <b style="color:var(--gold)">${pts-done} puan harcanmamış olabilir.</b>`:''}</div></div>`}
 const gems=`<div class="nbox"><div class="nk">Build aşaman: ${esc(p.tab)} · ${esc(p.lvl)}</div><b>${esc(p.title)}</b><div class="ngems">${p.gems.slice(0,4).map(g=>`<div>${nm(g[0],g[1])}${g[2].length?`<div class="sm mut" style="margin:2px 0 0 40px">+ ${g[2].map(x=>esc(t(x))).join(', ')}</div>`:''}</div>`).join('')}</div><div class="sm" style="margin-top:6px">Tuş sırası: ${p.rot.map(esc).join(' → ')}</div><p class="sm" style="margin:6px 0 0"><button class="gb2" data-gophase="${pi}">Bu aşamanın tamamı ↓</button></p></div>`;
 $('nowc').innerHTML=gems+where+tree+missH;
}
$('nlv').addEventListener('input',e=>{st.lv=st.lv||{};st.lv[cur]=Math.min(100,Math.max(1,+e.target.value||1));save();nowSoon()});
$('nminus').addEventListener('click',()=>{st.lv=st.lv||{};st.lv[cur]=Math.max(1,lvlOf()-1);save();renderNow()});
$('nplus').addEventListener('click',()=>{st.lv=st.lv||{};st.lv[cur]=Math.min(100,lvlOf()+1);save();renderNow()});
document.addEventListener('change',nowSoon);document.addEventListener('click',e=>{if(!e.target.closest('#now'))nowSoon()});
$('nowc').addEventListener('click',e=>{
 const z=e.target.closest('[data-gozone]'),a=e.target.closest('[data-goatlas]'),n=e.target.closest('[data-gonode]'),ph=e.target.closest('[data-gophase]');
 if(z){const o=CZ.find(x=>x.z[0]===z.dataset.gozone);const ab=document.querySelector('#acts button[data-a="'+o.a+'"]');if(ab)ab.click();const g=document.querySelector('#cmap .zn[data-z="'+o.z[0]+'"]');if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}));$('camp').scrollIntoView({behavior:'smooth'})}
 if(a){const g=document.querySelector('#amap .an[data-a="'+a.dataset.goatlas+'"]');if(g)g.dispatchEvent(new MouseEvent('click',{bubbles:true}));$('atlas').scrollIntoView({behavior:'smooth'})}
 if(n){const i=+n.dataset.gonode;$('route').scrollIntoView({behavior:'smooth'});center(i,5);showNode(i)}
 if(ph){phase(+ph.dataset.gophase);$('tool').scrollIntoView({behavior:'smooth'})}
});
function build(k,fromHash){
 if(!B[k])k='lich';cur=k;st.b=k;save();
 const b=B[k];
 document.querySelectorAll('#cls button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k));
 if(location.hash.slice(1)!==k&&!fromHash)history.replaceState(null,'','#'+k);
 $('hcls').textContent=b.cls+' · '+b.sub;$('hname').textContent=b.name;$('hen').textContent=b.en;
 $('htags').innerHTML=b.tags.map(x=>`<span class="tag">${esc(x[0])} <b>${esc(x[1])}</b></span>`).join('');
 $('hintro').textContent=b.intro;$('hverdict').textContent=b.verdict;
 $('gs').setAttribute('stop-color',b.hue);
 $('tabs').innerHTML=b.P.map((p,i)=>`<button role="tab" id="t-${k}-${p.id}" aria-selected="false" data-i="${i}">${esc(p.tab)}</button>`).join('');
 const sp=st.ph&&st.ph[k];phase(Number.isInteger(sp)&&b.P[sp]?sp:0);
 $('rintro').textContent=b.rintro;
 prepTree();fitPath();renderNow();if(typeof renderCraftPicks==="function")renderCraftPicks();
 renderBest(k);
 $('ascs').innerHTML=b.asc.map((a,i)=>{const g=GD[a[0]];return `<div class="card"><div style="display:flex;gap:10px;align-items:center"><div class="big">${i+1}</div>${ico(a[0],'lg')}</div><h3 style="margin-top:8px"><button class="gb2" data-g="${esc(a[0])}" style="font:inherit">${esc(t(a[0]))}</button></h3>${t(a[0])!==a[0]?`<p class="en" style="margin:0 0 4px">${esc(a[0])}</p>`:''}<div class="lvl">${esc(a[1])}</div><p class="sm">${esc(a[2])}</p>${g&&g.d?`<p class="sm" style="color:var(--gold);margin:0">${esc(g.d).replace(/\n/g,'<br>')}</p>`:''}</div>`}).join('');
 $('gtitle').textContent=b.name+' için parçalar';
 $('slots').innerHTML=b.slots.map(s=>{const r=typeof cRecFor==='function'?cRecFor(s[0]):'';return `<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td><td>${esc(s[2])}</td><td>${r?`<a href="#${r}" data-rec="${r}">Tarif →</a>`:''}</td></tr>`}).join('');
 $('spl').innerHTML=b.spirit.map(s=>`<div class="card"><h3>${esc(s[0])}</h3>${s[1].map(x=>`<div class="srow"><span>${esc(x[0])}</span><span class="mut">${esc(x[1])}</span></div>`).join('')}</div>`).join('');
 $('dos').innerHTML=b.dos.map(x=>`<li>${esc(x)}</li>`).join('');
 $('donts').innerHTML=b.donts.map(x=>`<li>${esc(x)}</li>`).join('');
}
$('cls').addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.k==='other'){$('compare').scrollIntoView({behavior:'smooth'});return}build(x.dataset.k)});
$('tabs').addEventListener('click',e=>{const x=e.target.closest('button');if(x)phase(+x.dataset.i)});
$('tabs').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const P=B[cur].P,n=(ph+(e.key==='ArrowRight'?1:-1)+P.length)%P.length;phase(n);const x=$('t-'+cur+'-'+P[n].id);x.focus();x.scrollIntoView({block:'nearest',inline:'nearest'})});
$('todo').addEventListener('change',e=>{const key=cur+'-'+B[cur].P[ph].id;st[key]=st[key]||{};st[key][e.target.dataset.k]=e.target.checked;save();phase(ph)});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(B[h]&&h!==cur)build(h,true)});
$('gearbars').innerHTML=GB.map(g=>`<div class="gb"><span>${esc(g[0])}</span><div class="sbar"><i style="width:${g[1]}%"></i></div></div>`).join('');
$('chg').innerHTML=CHG.map(x=>`<li>${esc(x)}</li>`).join('');
$('cmp').innerHTML=`<div class="crow chead"><span></span>${['Zorluk','Güç tavanı','Tuş yoğunluğu'].map(x=>`<span>${x}</span>`).join('')}</div>`+ORDER.map(k=>{const b=B[k],s=b.score;return `<div class="crow"><span>${esc(b.cls)} · ${esc(b.name)}</span>${[s[0],s[2],s[3]].map(v=>`<div class="sbar" aria-label="${v}/5"><i style="width:${v*20}%"></i></div>`).join('')}</div>`}).join('');
const h=location.hash.slice(1);build(B[h]?h:(B[st.b]?st.b:'lich'),!!B[h]);
/* ---------- campaign map ---------- */
{
const KC={t:'#c8323a',m:'#8a6a3a',o:'#4a5a6a',s:'#4a5a6a',r:'#b0582a'};
const RT={p:['p','+2'],s:['s','Ruh'],r:['r','Direnç'],l:['l','Can/Mana'],a:['a','Yükseliş'],c:['c','Kalıcı'],g:['g','Taş']};
const ZM=new Map();CAMP.forEach(a=>a.z.forEach(z=>ZM.set(z[0],{a,z})));
st.cz=st.cz||{};let act=st.act||1,zsel=null;
const tz=en=>t(en);
function layout(a){
 const ch={},roots=[];a.z.forEach(z=>{if(z[4]&&a.z.some(y=>y[0]===z[4]))(ch[z[4]]=ch[z[4]]||[]).push(z);else roots.push(z)});
 const size=z=>1+(ch[z[0]]||[]).reduce((n,c)=>n+size(c),0);
 const pos={};let row=0;
 const go=(z,d)=>{const c=(ch[z[0]]||[]).slice().sort((x,y)=>(y[3]==='m')-(x[3]==='m')||size(y)-size(x));pos[z[0]]=[d,row];if(!c.length){return}c.forEach((k,i)=>{if(i>0)row++;go(k,d+1)})};
 roots.forEach((r,i)=>{if(i>0)row++;go(r,0)});
 return {pos,ch,rows:row+1};
}
function wrap(s,n){const w=s.split(' ');const L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L.slice(0,3)}
function drawAct(){
 const a=CAMP.find(x=>x.act===act);const {pos,rows}=layout(a);
 const DX=132,DY=118,ox=60,oy=58;let maxd=0;for(const k in pos)maxd=Math.max(maxd,pos[k][0]);
 const W=ox*2+maxd*DX,H=oy+rows*DY;
 const P=k=>[ox+pos[k][0]*DX,oy+pos[k][1]*DY];
 let lines='',nodes='';
 a.z.forEach(z=>{if(!z[4]||!pos[z[4]])return;const [x1,y1]=P(z[4]),[x2,y2]=P(z[0]);const d=y1===y2?`M${x1} ${y1}L${x2} ${y2}`:`M${x1} ${y1}C${x1+DX*.5} ${y1} ${x2-DX*.6} ${y2} ${x2} ${y2}`;
  lines+=`<path d="${d}" fill="none" stroke="${z[3]==='m'||z[3]==='t'?'#8a6a3a':'#4a5a6a'}" stroke-width="${z[3]==='m'||z[3]==='t'?4:2.5}" ${z[3]==='m'||z[3]==='t'?'':'stroke-dasharray="6 5"'}/>`});
 a.z.forEach(z=>{const [x,y]=P(z[0]);const done=st.cz[z[0]],r=z[3]==='t'?20:z[3]==='r'?17:15;const nm=tz(z[1]);const L=wrap(nm,16);
  const badges=[...(z[9]||'')].filter(c=>RT[c]);
  let bx=x-(badges.length*30)/2;
  nodes+=`<g class="zn${done?' done':''}${zsel===z[0]?' sel':''}" data-z="${z[0]}" tabindex="0" role="button" aria-label="${esc(nm)}, seviye ${z[2]}">`+
   `<circle class="bd" cx="${x}" cy="${y}" r="${r}" fill="${KC[z[3]]}" stroke="#120e0b" stroke-width="2" opacity="${done?.45:1}"/>`+
   (z[3]==='t'?`<text x="${x}" y="${y+5}" text-anchor="middle" style="font-size:16px">⌂</text>`:z[5].length?`<text x="${x}" y="${y+5}" text-anchor="middle" style="font-size:14px">☠</text>`:'')+
   (done?`<text x="${x+r-2}" y="${y-r+6}" style="fill:#5fd0b8;font-size:16px;font-weight:700">✓</text>`:'')+
   badges.map((c,i)=>{const [cl,lb]=RT[c];const w=lb.length*6.5+10;const s=`<g class="pr ${cl}"><rect x="${bx}" y="${y-r-22}" width="${w}" height="16" rx="4" fill="${{p:'#5a4512',s:'#164a40',r:'#5a1c1f',l:'#3d2457',a:'#572512',c:'#2c3a4a',g:'#2c3a2c'}[c]}"/><text x="${bx+w/2}" y="${y-r-10}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:${{p:'#ffd98a',s:'#8ff0d8',r:'#ffb0a8',l:'#dcb8ff',a:'#ffb98a',c:'#b8d4ff',g:'#c2e8b0'}[c]}">${lb}</text></g>`;bx+=w+3;return s}).join('')+
   L.map((l,i)=>`<text x="${x}" y="${y+r+16+i*15}" text-anchor="middle">${esc(l)}</text>`).join('')+
   `<text class="lv" x="${x}" y="${y+r+16+L.length*15}" text-anchor="middle">Sv ${z[2]}</text></g>`});
 $('cmap').innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Perde ${act} bölge haritası">${lines}${nodes}</svg>`;
}
function showZone(id){
 const o=ZM.get(id);if(!o)return;zsel=id;const z=o.z;const nm=tz(z[1]);
 const kind={t:'Kasaba',m:'Ana yol',o:'İsteğe bağlı',s:'Yan bölge',r:'Yükseliş denemesi'}[z[3]];
 const par=z[4]&&ZM.get(z[4])?tz(ZM.get(z[4]).z[1]):'';
 const badges=[...(z[9]||'')].filter(c=>RT[c]).map(c=>`<span class="pr ${RT[c][0]}">${RT[c][1]}</span>`).join('');
 $('zinfo').innerHTML=`<div class="act2">Perde ${o.a.act} · ${esc(kind)}</div><h3>${esc(nm)}</h3>${nm!==z[1]?`<p class="en" style="margin:2px 0 0">${esc(z[1])}</p>`:''}
 <p class="lvl" style="margin:6px 0 0">Bölge seviyesi ${z[2]}${par?' · '+esc(par)+'\'dan gelinir':''}</p>${badges?`<div style="margin-top:6px">${badges}</div>`:''}
 <dl>${z[5].length?`<dt>Boss</dt><dd>${z[5].map(b=>{const tb=tz(b);return `<b>${esc(tb)}</b>${tb!==b?` <i class="en">${esc(b)}</i>`:''}`}).join('<br>')}</dd>`:''}
 ${z[6]?`<dt>${z[3]==='t'?'Kişiler':'Görev'}</dt><dd>${esc(tz(z[6]))}${tz(z[6])!==z[6]?` <i class="en">${esc(z[6])}</i>`:''}</dd>`:''}
 ${z[7]?`<dt>Ödül / ne var</dt><dd>${z[9]&&/[psrlac]/.test(z[9])?`<span class="rw">${esc(z[7])}</span>`:esc(z[7])}</dd>`:''}
 ${z[8]?`<dt>İpucu</dt><dd>${esc(z[8])}</dd>`:''}</dl>
 <label class="chk" style="margin-top:12px;border-top:1px solid var(--ln)"><input type="checkbox" id="zdone" ${st.cz[id]?'checked':''}><span>Bu bölgeyi bitirdim</span></label>`;
 drawAct();
}
function setAct(n){act=n;st.act=n;save();
 $('acts').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.a===n));
 const a=CAMP.find(x=>x.act===n);drawAct();
 const first=a.z.find(z=>z[9]&&/[ps]/.test(z[9]))||a.z[0];showZone(first[0]);
}
$('acts').innerHTML=CAMP.map(a=>`<button data-a="${a.act}" aria-pressed="false">Perde ${a.act}<small>Sv ${a.lv} · ${esc(tz(a.town))}</small></button>`).join('');
$('acts').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setAct(+b.dataset.a)});
$('cmap').addEventListener('click',e=>{const g=e.target.closest('.zn');if(g)showZone(g.dataset.z)});
$('cmap').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('.zn');if(g){e.preventDefault();showZone(g.dataset.z)}});
$('zinfo').addEventListener('change',e=>{if(e.target.id==='zdone'){st.cz[zsel]=e.target.checked;save();drawAct();renderPerm()}});
/* permanent rewards */
const PERM=[];CAMP.forEach(a=>a.z.forEach(z=>{if(z[9]&&/[psrlac]/.test(z[9]))PERM.push({a:a.act,z})}));
function renderPerm(){
 let pts=0,spi=0,res=0,oth=0;const sv={a1frey:30,a3azak:30,a5crypt:40};
 PERM.forEach(({z})=>{if(!st.cz[z[0]])return;if(z[9].includes('p'))pts+=2;if(sv[z[0]])spi+=sv[z[0]];if(z[9].includes('r'))res+=10;if(/[lca]/.test(z[9]))oth++});
 const oT=PERM.filter(({z})=>/[lca]/.test(z[9])).length;
 $('rsum').innerHTML=`<div class="card"><b>${pts} / 24</b>Pasif puan</div><div class="card"><b>${spi} / 100</b>Ruh</div><div class="card"><b>%${res} / 30</b>Direnç</div><div class="card"><b>${oth} / ${oT}</b>Diğer kalıcı</div>`;
 let h='',last=0;PERM.forEach(({a,z})=>{if(a!==last){h+=`<div class="ac">Perde ${a}</div>`;last=a}
  h+=`<label class="chk${st.cz[z[0]]?' done':''}"><input type="checkbox" data-z="${z[0]}"${st.cz[z[0]]?' checked':''}><span>${[...z[9]].filter(c=>RT[c]&&c!=='g').map(c=>`<span class="pr ${c}">${RT[c][1]}</span>`).join('')}<b>${esc(tz(z[1]))}</b> — ${esc(z[7])} <button class="gb2" data-goz="${z[0]}" style="font-size:13px">haritada gör</button></span></label>`});
 $('rlist').innerHTML=h;
}
$('rlist').addEventListener('change',e=>{const z=e.target.dataset.z;if(!z)return;st.cz[z]=e.target.checked;save();renderPerm();drawAct();if(zsel===z)showZone(z)});
$('rlist').addEventListener('click',e=>{const b=e.target.closest('[data-goz]');if(!b)return;e.preventDefault();const o=ZM.get(b.dataset.goz);setAct(o.a.act);showZone(b.dataset.goz);$('camp').scrollIntoView({behavior:'smooth'})});
setAct(act);renderPerm();
}
/* ---------- endgame atlas ---------- */
{
const AN=ATL.nodes,AM=new Map(AN.map(n=>[n.id,n]));st.ad=st.ad||{};let asel=null;
const KC2={z:'#c8323a',q:'#c9a24a',m:'#2f9c86',h:'#7c4fb0'};
const MN={abyss:'Uçurum',exped:'Keşif',ritual:'Ritüel',breach:'Yarık',delir:'Hezeyan',temple:'Tapınak (Incursion)'};
const dots=n=>`<span class="dots" aria-label="zorluk ${n}/3">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
function drawAtlas(){
 let L='',N='';
 L+=`<circle cx="500" cy="330" r="290" fill="none" stroke="#2e251d" stroke-width="2" stroke-dasharray="4 8"/><circle cx="500" cy="330" r="150" fill="none" stroke="#2e251d" stroke-width="2" stroke-dasharray="4 8"/>`;
 L+=`<text class="cp" x="500" y="28" text-anchor="middle">K</text><text class="cp" x="500" y="680" text-anchor="middle">G</text><text class="cp" x="22" y="335">B</text><text class="cp" x="970" y="335">D</text>`;
 AN.forEach(n=>(n.to||[]).forEach(t=>{const m=AM.get(t);if(m)L+=`<line x1="${n.x}" y1="${n.y}" x2="${m.x}" y2="${m.y}" stroke="#8a6a3a" stroke-width="3"/>`}));
 AN.filter(n=>n.k==='m').forEach(n=>L+=`<line x1="500" y1="330" x2="${n.x}" y2="${n.y}" stroke="#2f9c86" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/>`);
 AN.forEach(n=>{const r=n.k==='z'?26:n.k==='m'?22:18,lab=n.k==='m'?MN[n.mech]:t(n.en),sub=n.k==='m'?t(n.en):'';
  N+=`<g class="an${st.ad[n.id]?' done':''}${asel===n.id?' sel':''}" data-a="${n.id}" tabindex="0" role="button" aria-label="${esc(lab)}">`+
  `<circle class="bd" cx="${n.x}" cy="${n.y}" r="${r}" fill="${KC2[n.k]}" stroke="#120e0b" stroke-width="2"/>`+
  (n.k==='q'?`<text x="${n.x}" y="${n.y+6}" text-anchor="middle" style="font:700 17px Cinzel,serif;fill:#120e0b">${n.n}</text>`:n.k==='z'?`<text x="${n.x}" y="${n.y+7}" text-anchor="middle" style="font-size:20px">⌂</text>`:n.k==='m'?`<text x="${n.x}" y="${n.y+6}" text-anchor="middle" style="font-size:17px">✦</text>`:`<text x="${n.x}" y="${n.y+6}" text-anchor="middle" style="font-size:16px">♛</text>`)+
  (st.ad[n.id]?`<text x="${n.x+r-4}" y="${n.y-r+8}" style="fill:#5fd0b8;font-size:18px;font-weight:700">✓</text>`:'')+
  `<text x="${n.x}" y="${n.y+r+22}" text-anchor="middle" style="font-weight:700">${esc(lab)}</text>`+(sub?`<text x="${n.x}" y="${n.y+r+40}" text-anchor="middle" style="fill:#b4a792;font-size:16px">${esc(sub)}</text>`:'')+`</g>`});
 $('amap').innerHTML=`<svg viewBox="0 0 1000 700" role="img" aria-label="Şematik endgame atlası">${L}${N}</svg>`;
}
function showA(id){
 const n=AM.get(id);if(!n)return;asel=id;let h;
 if(n.k==='m'){const m=ATL.mech[n.mech];
  h=`<div class="act2">Mekanik merkezi</div><h3>${esc(MN[n.mech])}</h3><p class="en" style="margin:2px 0 0">${esc(m.en)} · ${esc(t(m.hub))}</p><p class="lvl" style="margin:6px 0 0">Tablet: ${esc(t(m.tab))}</p><dl><dt>Nasıl açılır</dt><dd>${esc(m.unlock)}</dd><dt>Zirve bossu</dt><dd>${esc(m.boss)}</dd><dt>Ne kazandırır</dt><dd>${esc(m.use)}</dd></dl><p class="sm"><a href="#m-${n.mech}" data-mopen="${n.mech}">Tüm ayrıntılar ↓</a></p>`}
 else h=`<div class="act2">${n.k==='q'?'Ana hikâye · adım '+n.n:n.k==='h'?'Atlas ustası':'Başlangıç'}</div><h3>${esc(t(n.en))}</h3>${t(n.en)!==n.en?`<p class="en" style="margin:2px 0 0">${esc(n.en)}</p>`:''}<dl>${n.req?`<dt>Gereken</dt><dd>${esc(n.req)}</dd>`:''}<dt>Ne yapılır</dt><dd>${esc(n.what)}</dd>${n.rew?`<dt>Ödül</dt><dd><span class="rw">${esc(n.rew)}</span></dd>`:''}${n.tip?`<dt>İpucu</dt><dd>${esc(n.tip)}</dd>`:''}</dl>`;
 h+=`<label class="chk" style="margin-top:12px;border-top:1px solid var(--ln)"><input type="checkbox" id="adone" ${st.ad[id]?'checked':''}><span>Tamamladım</span></label>`;
 $('ainfo').innerHTML=h;drawAtlas();
}
$('amap').addEventListener('click',e=>{const g=e.target.closest('.an');if(g)showA(g.dataset.a)});
$('amap').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest('.an');if(g){e.preventDefault();showA(g.dataset.a)}});
$('ainfo').addEventListener('change',e=>{if(e.target.id==='adone'){st.ad[asel]=e.target.checked;save();drawAtlas()}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-mopen]');if(!a)return;e.preventDefault();const d=$('m-'+a.dataset.mopen);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}});
const tnote=k=>k<=5?'İlk haritalar, ilk Öncü Kulesi':k<=10?'Geçitlere ilerleme':k<=14?'Bilmece Odaları (T11+), Sv 75+ düğümler':k===15?'Ataerki/Anaerki Salonları, harita bossu ağacı puanları':'En üst kademe';
$('tiers').innerHTML=ATL.tiers.map(([k,l],i,a)=>{const g=tnote(k);const prev=i?tnote(a[i-1][0]):'';return `<tr><td>T${k}</td><td>${l}</td><td>${g!==prev?esc(g):''}</td></tr>`}).join('');
$('arules').innerHTML=ATL.rules.map(r=>`<li>${esc(r)}</li>`).join('');
$('amin').innerHTML=ATL.minion.map(r=>`<li>${esc(r)}</li>`).join('');
const order=Object.keys(ATL.mech).sort((a,b)=>ATL.mech[a].pri-ATL.mech[b].pri);
$('mechs').innerHTML=order.map(k=>{const m=ATL.mech[k];return `<details id="m-${k}"><summary><span><b>${esc(MN[k])}</b><small>${esc(m.en)} · merkez: ${esc(t(m.hub))} · öneri sırası ${m.pri}</small></span>${dots(m.dif)}</summary><div class="db">
 <h4>Nasıl açılır</h4><p class="sm" style="margin:0">${esc(m.unlock)}</p>
 <h4>Haritada nasıl oynanır</h4><ol class="sm">${m.play.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
 <h4>Tablet</h4><p class="sm" style="margin:0">${esc(t(m.tab))} <i class="en">${esc(m.tab)}</i> · 10 kullanım. Haritaya ya da kuleye takılır.</p>
 <h4>Ne düşer</h4><p class="sm" style="margin:0">${esc(m.drop)}</p>
 <h4>Ne işe yarar</h4><p class="sm" style="margin:0">${esc(m.use)}</p>
 <h4>Atlas ağacı</h4><p class="sm" style="margin:0">${esc(m.tree)} Puanlar mekaniğin bilgi kitabından ve zirve bossundan (+3).</p>
 <h4>Zirve bossu</h4><p class="sm" style="margin:0">${esc(m.boss)}</p>
 <h4>Minyon için</h4><p class="sm" style="margin:0">${esc(m.tip)}</p></div></details>`}).join('');
const pin=[['Ana hikâye','Külün Hakemi (The Arbiter of Ash)','Yanan Monolit. 2 Buhran Parçası (kaynaklara göre Bilmece Odaları ya da T15+ Hisarlar).'],['Ana hikâye','Tanrısallığın Hakemi (The Arbiter of Divinity)','Köken Kulesi. Köken Kıvılcımı (Phyx) + Köken Beşiği (Phya), T15+ Salonlar.'],...order.map(k=>[MN[k],ATL.mech[k].boss.split(' (')[0].split('.')[0],ATL.mech[k].boss])];
$('pinn').innerHTML=pin.map(p=>`<tr><td>${esc(p[0])}</td><td><b>${esc(p[1])}</b></td><td>${esc(p[2])}</td></tr>`).join('');
$('aother').innerHTML=ATL.other.map(o=>`<div class="card"><h3 style="margin:0 0 6px">${esc(t(o[0]))}</h3>${t(o[0])!==o[0]?`<p class="en" style="margin:0 0 6px">${esc(o[0])}</p>`:''}<p class="sm" style="margin:0">${esc(o[1])}</p></div>`).join('');
drawAtlas();showA('ref');
}
/* ---------- support links (data/site.json, optional) ---------- */
fetch('data/site.json').then(r=>r.ok?r.json():null).then(c=>{if(!c)return;const L=[['github_sponsors','GitHub Sponsors',u=>'https://github.com/sponsors/'+u],['kreosus','Kreosus',u=>'https://kreosus.com/'+u],['patreon','Patreon',u=>'https://www.patreon.com/'+u]].filter(x=>c[x[0]]&&/^[A-Za-z0-9_.-]+$/.test(c[x[0]]));
 if(L.length){$('suplinks').innerHTML=L.map(x=>'<a class="tbtn" rel="noopener" target="_blank" href="'+esc(x[2](c[x[0]]))+'">'+esc(x[1])+'</a>').join(' ');$('support').hidden=false}
 if(c.repo&&/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(c.repo)){$('repo').href='https://github.com/'+c.repo;$('replink').href='https://github.com/'+c.repo+'/issues/new?labels=hata&title='+encodeURIComponent('Hata: ');$('repline').hidden=false;$('support').hidden=false}}).catch(()=>{});
// ---- Zanaat bölümü ----
var CR=null,CIC=null,CBM=new Map(),crq=0,cCat='basic',cLim=60,CRI={};

const ci=(s,sz)=>{const x=CRI[s];return x&&x.i?`<canvas class="ci" width="64" height="64" data-cic="${x.i}"${sz?` style="width:${sz}px;height:${sz}px"`:''}></canvas>`:'<span class="ci"></span>'};
const cnm=s=>{const x=CRI[s];return x?esc(x.tr):esc(s.replace(/_/g,' '))};
function cbmp(k){let m=CBM.get(k);if(m===undefined){m=null;CBM.set(k,null);const s=CIC&&CIC[k];if(s){const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));createImageBitmap(new Blob([u],{type:'image/webp'})).then(b=>{CBM.set(k,b);if(!crq){crq=1;requestAnimationFrame(()=>{crq=0;cpaint()})}}).catch(()=>{})}}return m}
function cpaint(root){if(!CIC)return;(root||$('craft')).querySelectorAll('canvas[data-cic]').forEach(c=>{const b=cbmp(c.dataset.cic);if(b){const g=c.getContext('2d');g.clearRect(0,0,64,64);g.drawImage(b,0,0,64,64);c.removeAttribute('data-cic')}})}
function cRecFor(slot){const sh=typeof B!=="undefined"&&B[cur]&&B[cur].clsEn==="Shadow";if(sh){if(/silah|tuzak/i.test(slot))return "r_camp";if(/kask|başlık/i.test(slot))return ""}for(const [re,id] of [[/kask|başlık/i,'r_helm'],[/septer|silah|değnek|asa|arbalet/i,'r_scep'],[/bot|ayakkab/i,'r_boots'],[/kolye|yüzük|takı|kemer/i,'r_amu'],[/gövde|zırh|eldiven|kalkan|odak/i,'r_des']])if(re.test(slot))return id;return''}
function renderCraftStatic(){
 $('cflow').innerHTML=CR.flow.map((f,i)=>`${i?'<span class="cfa">→</span>':''}<div class="cfs" data-cs="${f[0]}">${ci(f[0])}<div><b>${cnm(f[0])}</b><small>${esc(f[1])} → ${esc(f[2])}</small></div></div>`).join('');
 $('crules').innerHTML=CR.rules.map(r=>`<li>${esc(r)}</li>`).join('');
 $('cbench').innerHTML='<dl>'+CR.benches.map(b=>`<dt>${esc(b[0])} <small>· ${esc(b[1])}</small></dt><dd>${esc(b[2])}</dd>`).join('')+'</dl>';
 $('crec').innerHTML=CR.recipes.map(r=>`<details id="${r.id}"><summary>${esc(r.t)}<small>${esc(r.when)}</small></summary><ol>${r.steps.map((s,i)=>`<li data-cs="${s[0]}">${ci(s[0])}<div><b>${i+1}. ${cnm(s[0])}</b>${esc(s[1])}</div></li>`).join('')}</ol><p class="mut sm">${esc(r.note)}</p></details>`).join('');
 $('ctabs').innerHTML=[['all','Tümü'],...CR.cats].map(c=>`<button role="tab" data-cc="${c[0]}" aria-selected="${c[0]===cCat}">${esc(c[1])} <small>${c[0]==='all'?CR.items.length:CR.items.filter(x=>x.c===c[0]).length}</small></button>`).join('');
}
function renderCraftPicks(){if(!CR)return;const b=B[cur];$('cpickt').textContent=(b?b.name+' için':'Bu build için')+' önerilen malzemeler';
 const nmn=(CR.noMinion||[]).includes(cur);const L=[...(CR.buildPicks[cur]||[]),...(nmn?[]:CR.picks)];$('cpicks').innerHTML=L.map(p=>`<div class="cpk" data-cs="${p[0]}">${ci(p[0])}<div><b>${cnm(p[0])}</b><small>${esc(p[1])} · ${esc(p[2])}</small></div></div>`).join('');cpaint($('cpicks'))}
function renderCraftGrid(){if(!CR)return;const q=$('cq').value.trim().toLocaleLowerCase('tr');const mo=$('cmin').checked;
 let L=CR.items.filter(x=>(cCat==='all'||q||x.c===cCat)&&(!mo||x.m)&&(!q||(x.tr+' '+x.en+' '+x.d.join(' ')+' '+x.t).toLocaleLowerCase('tr').includes(q)));
 L.sort((a,b)=>(b.t?1:0)-(a.t?1:0));
 $('cgrid').innerHTML=L.slice(0,cLim).map(x=>`<div class="cit${x.m?' mn':''}" data-cid="${x.s}"><div class="h">${ci(x.s)}<div><b>${esc(x.tr)}${x.m?'<span class="ctag">minyon</span>':''}</b><small>${esc(x.en)}</small></div></div>${x.t?`<div class="tp">${esc(x.t)}</div>`:''}<div class="ds">${x.p.map(p=>`<div class="pr2">${esc(p)}</div>`).join('')}${x.d.map(d=>`<div>${esc(d)}</div>`).join('')||'<div class="mut">Açıklama yok.</div>'}</div></div>`).join('')||'<p class="mut">Sonuç yok.</p>';
 $('cmore').hidden=L.length<=cLim;cpaint($('cgrid'))}
function craftGo(s){const x=CRI[s];if(!x)return;cCat=x.c;$('cq').value='';$('cmin').checked=false;cLim=Math.max(60,CR.items.filter(i=>i.c===x.c).length);
 $('ctabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.cc===cCat));renderCraftGrid();
 const el=$('cgrid').querySelector(`[data-cid="${CSS.escape(s)}"]`);if(el){el.classList.add('op');el.scrollIntoView({behavior:'smooth',block:'center'})}}
$('craft').addEventListener('click',e=>{const t=e.target.closest('[data-cc],[data-cid],[data-cs],#cmore');if(!t)return;
 if(t.id==='cmore'){cLim+=120;renderCraftGrid();return}
 if(t.dataset.cc){cCat=t.dataset.cc;cLim=60;$('cq').value='';$('ctabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b===t));renderCraftGrid();return}
 if(t.dataset.cid){t.classList.toggle('op');return}
 if(t.dataset.cs)craftGo(t.dataset.cs)});
let cqT;$('cq').addEventListener('input',()=>{clearTimeout(cqT);cqT=setTimeout(()=>{cLim=60;renderCraftGrid()},150)});
$('cmin').addEventListener('change',()=>{cLim=60;renderCraftGrid()});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-rec]');if(!a)return;e.preventDefault();const d=$(a.dataset.rec);if(!d)return;
 document.querySelectorAll('.crec details.hl').forEach(x=>x.classList.remove('hl'));d.open=true;d.classList.add('hl');d.scrollIntoView({behavior:'smooth',block:'center'})});
fetch('data/craft.json').then(r=>r.json()).then(j=>{CR=j;j.items.forEach(x=>CRI[x.s]=x);renderCraftStatic();renderCraftPicks();renderCraftGrid();
 const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();fetch('data/crafticons.json').then(r=>r.json()).then(k=>{CIC=k;cpaint()}).catch(()=>{})}},{rootMargin:'600px'});io.observe($('craft'))}).catch(()=>{$('cgrid').innerHTML='<p class="mut">Zanaat verisi yüklenemedi.</p>'});

}
