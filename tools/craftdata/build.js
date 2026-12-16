// node craftdata/build.js <iconDir>  -> craftdata/craft.json, craftdata/crafticons.json
const fs=require('fs'),path=require('path');const D=__dirname;const iconDir=process.argv[2];
const j=require(D+'/cur.json'),u=require(D+'/curus.json'),G=require(D+'/craft_guide.js');
const sub=(k,c)=>{if(c==='Essence')return'ess';if(c==='Omen')return'omen';if(c==='Rune')return'rune';if(c==='Soul_Core')return'soul';if(c==='Catalysts')return'cat';
 if(/Jawbone|Rib$|Collarbone|Cranium|Vertebrae/.test(k))return'bone';if(/Liquid/.test(k)||k==='Simulacrum_Splinter')return'liq';
 if(/Artifact|Exotic_Coinage|Verisium|Crest|Starlit_Ore|_Flux$|Triskelion|Runic_Splinter/.test(k)&&!/Thaumaturgic/.test(k))return'exp';
 if(/_Iron$|_Hide$|_Gold$|_Copper$|_Leather$|_Silver$|Bloodstone|Bloodvial|Mark_of_Silas/.test(k)&&k!=='Gold')return'forge';
 if(/Vaal|Sacrifice|Crystallised_Corruption|Core_Destabiliser|Ancient_Infuser|Architects_Orb/.test(k))return'vaal';
 if(/Whetstone|Etcher|Scrap|Bauble|Gemcutter|Jeweller|Artificer|Extraction/.test(k))return'qual';
 if(/Orb|Shard|Mirror|Hinekora|Scroll_of_Wisdom|Fracturing/.test(k)&&!/Thaumaturgic/.test(k))return'basic';return'other'};
const icKey={},icons={};let n=0;const items=[];
for(const k in j){const o=j[k];let ik=icKey[o.ic];if(!ik&&o.ic){ik=icKey[o.ic]='i'+(n++).toString(36);const f=path.join(iconDir,k.replace(/[^A-Za-z0-9]/g,'_')+'.webp');if(fs.existsSync(f))icons[ik]=fs.readFileSync(f).toString('base64')}
 const s=sub(k,o.cat);const d=o.mods.map(x=>x.replace(/\n\s*\n/g,'\n').replace(/\s*\n\s*/g,' ').trim()).filter(Boolean);
 const p=o.props.filter(x=>!/İstif Boyutu/.test(x));
 items.push({s:k,en:(u[k]&&u[k].tr)||k.replace(/_/g,' '),tr:o.tr,c:s,d,p,i:ik||'',m:/[Mm]inyon/.test(d.join(' '))?1:0,t:G.tips[k]||''})}
const order=G.cats.map(c=>c[0]);items.sort((a,b)=>order.indexOf(a.c)-order.indexOf(b.c));
const {slotRecipe,...g}=G;fs.writeFileSync(D+'/craft.json',JSON.stringify({items,...g}));fs.writeFileSync(D+'/crafticons.json',JSON.stringify(icons));
const cnt={};items.forEach(x=>cnt[x.c]=(cnt[x.c]||0)+1);console.log(items.length,cnt,'icons',Object.keys(icons).length,fs.statSync(D+'/craft.json').size,fs.statSync(D+'/crafticons.json').size);
