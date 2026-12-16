<script>
{
const TR=__TR__;
const GD=__GD__;
const CAMP=__CAMP__;
const ATL=__ATL__;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=en=>TR[en]||(GD[en]&&GD[en].tr)||en;
const ico=(en,c)=>{const g=GD[en];return g&&g.ic?`<img class="ic ${c||''}" alt="" loading="lazy" src="icons/${esc(g.ic)}">`:''};
const nm=(en,cls)=>{const tr=t(en);const inner=`${ico(en)}<span><span class="gname ${cls||''}">${esc(tr)}</span>${tr!==en?` <i class="en">${esc(en)}</i>`:''}</span>`;return GD[en]?`<button class="gb2" data-g="${esc(en)}">${inner}</button>`:`<span class="gb2">${inner}</span>`};
const sup=en=>{const tr=t(en);const inner=`${ico(en,'sm')}${esc(tr)}${tr!==en?` <i class="en">${esc(en)}</i>`:''}`;return GD[en]?`<button class="sup" data-g="${esc(en)}">${inner}</button>`:`<span class="sup">${inner}</span>`};
