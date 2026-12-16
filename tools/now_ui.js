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
 const gems=`<div class="nbox"><div class="nk">Build aşaman: ${esc(p.tab)} · ${esc(p.lvl)}</div><b>${esc(p.title)}</b><div class="ngems">${p.gems.slice(0,4).map(g=>`<div>${nm(g[0],g[1])}${g[2].length?`<span class="sm mut"> + ${g[2].map(x=>esc(t(x))).join(', ')}</span>`:''}</div>`).join('')}</div><div class="sm" style="margin-top:6px">Tuş sırası: ${p.rot.map(esc).join(' → ')}</div><p class="sm" style="margin:6px 0 0"><button class="gb2" data-gophase="${pi}">Bu aşamanın tamamı ↓</button></p></div>`;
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
