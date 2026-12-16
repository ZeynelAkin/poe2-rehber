// ---- Zanaat bölümü ----
let CR=null,CIC=null,CBM=new Map(),crq=0,cCat='basic',cLim=60;const CRI={};
const SLOTR=[[/kask|başlık/i,'r_helm'],[/septer|silah|değnek|asa|arbalet/i,'r_scep'],[/bot|ayakkab/i,'r_boots'],[/kolye|yüzük|takı|kemer/i,'r_amu'],[/gövde|zırh|eldiven|kalkan|odak/i,'r_des']];
const ci=(s,sz)=>{const x=CRI[s];return x&&x.i?`<canvas class="ci" width="64" height="64" data-cic="${x.i}"${sz?` style="width:${sz}px;height:${sz}px"`:''}></canvas>`:'<span class="ci"></span>'};
const cnm=s=>{const x=CRI[s];return x?esc(x.tr):esc(s.replace(/_/g,' '))};
function cbmp(k){let m=CBM.get(k);if(m===undefined){m=null;CBM.set(k,null);const s=CIC&&CIC[k];if(s){const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));createImageBitmap(new Blob([u],{type:'image/webp'})).then(b=>{CBM.set(k,b);if(!crq){crq=1;requestAnimationFrame(()=>{crq=0;cpaint()})}}).catch(()=>{})}}return m}
function cpaint(root){if(!CIC)return;(root||$('craft')).querySelectorAll('canvas[data-cic]').forEach(c=>{const b=cbmp(c.dataset.cic);if(b){const g=c.getContext('2d');g.clearRect(0,0,64,64);g.drawImage(b,0,0,64,64);c.removeAttribute('data-cic')}})}
function cRecFor(slot){for(const [re,id] of SLOTR)if(re.test(slot))return id;return''}
function renderCraftStatic(){
 $('cflow').innerHTML=CR.flow.map((f,i)=>`${i?'<span class="cfa">→</span>':''}<div class="cfs" data-cs="${f[0]}">${ci(f[0])}<div><b>${cnm(f[0])}</b><small>${esc(f[1])} → ${esc(f[2])}</small></div></div>`).join('');
 $('crules').innerHTML=CR.rules.map(r=>`<li>${esc(r)}</li>`).join('');
 $('cbench').innerHTML='<dl>'+CR.benches.map(b=>`<dt>${esc(b[0])} <small>· ${esc(b[1])}</small></dt><dd>${esc(b[2])}</dd>`).join('')+'</dl>';
 $('crec').innerHTML=CR.recipes.map(r=>`<details id="${r.id}"><summary>${esc(r.t)}<small>${esc(r.when)}</small></summary><ol>${r.steps.map((s,i)=>`<li data-cs="${s[0]}">${ci(s[0])}<div><b>${i+1}. ${cnm(s[0])}</b>${esc(s[1])}</div></li>`).join('')}</ol><p class="mut sm">${esc(r.note)}</p></details>`).join('');
 $('ctabs').innerHTML=[['all','Tümü'],...CR.cats].map(c=>`<button role="tab" data-cc="${c[0]}" aria-selected="${c[0]===cCat}">${esc(c[1])} <small>${c[0]==='all'?CR.items.length:CR.items.filter(x=>x.c===c[0]).length}</small></button>`).join('');
}
function renderCraftPicks(){if(!CR)return;const b=B[cur];$('cpickt').textContent=(b?b.name+' için':'Bu build için')+' önerilen malzemeler';
 const L=[...(CR.buildPicks[cur]||[]),...CR.picks];$('cpicks').innerHTML=L.map(p=>`<div class="cpk" data-cs="${p[0]}">${ci(p[0])}<div><b>${cnm(p[0])}</b><small>${esc(p[1])} · ${esc(p[2])}</small></div></div>`).join('');cpaint($('cpicks'))}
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
