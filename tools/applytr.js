// builds stat translation function from st_*.txt
const fs=require('fs');const D=__dirname+'/treedata/';
const miss=JSON.parse(fs.readFileSync(D+'stat_miss.json','utf8'));
const TRL={};
for(const f of ['st_a.txt','st_b.txt','st_c.txt'])for(const line of fs.readFileSync(D+f,'utf8').split(/\r?\n/)){const m=line.match(/^(\d+)\|(.*)$/);if(m)TRL[+m[1]]=m[2].replace(/ ¶ /g,'\n')}
const FIX={458:'Kuşanılmış Botlardaki her {2} Eşya Enerji Kalkanı için Zırha +{1}',461:'Kuşanılmış Eldivenlerdeki her {2} Eşya Zırhı için Kaçınma Derecesine +{1}',462:'Kuşanılmış Miğferdeki her {2} Eşya Enerji Kalkanı için Kaçınma Derecesine +{1}',464:'Kuşanılmış Miğferdeki her {2} Eşya Zırhı için Maksimum Enerji Kalkanına +{1}',465:'Kuşanılmış Gövde Zırhındaki her {2} Eşya Kaçınması için Maksimum Enerji Kalkanına +{1}',466:'Her {2} Maksimum Can için Maksimum Enerji Kalkanına +{1}',467:'Her {2} Maksimum Can için Maksimum Manaya +{1}',470:'Her {2} Maksimum Can için Maksimum Ruha +{1}',473:'Kuşanılmış Gövde Zırhındaki her {2} Kaçınma Derecesi için Ruha +{1}',474:'Kuşanılmış Gövde Zırhındaki her {2} Eşya Enerji Kalkanı için Ruha +{1}',544:'Engellerken her {2} saniyede bir önündeki {1} metredeki düşmanları Kör eder',711:'Varlığında Nadir veya Eşsiz bir canavar varken her {2} saniyede {1} Yiğitlik kazanırsın',712:'Tüketilen her {2} Görkem için {1} Yiğitlik kazanırsın',839:'Mana Şişeleri {2} yükten azken saniyede {1} yük kazanır',948:'Varlığındaki her Nadir veya Eşsiz canavar için Yetenekler her {2} saniyede {1} Görkem kazanır',988:'Totemler Canları {2}\'a indikten {1} saniye sonra ölür',113:'Sınırlandırılmış Kaos Direncinin her %{2}\'i için Zamanla Kaos Hasarında %{1} artış',164:'Saldırı Hasarını Engelleme Şansının her %{2}\'i için Kalkan Yetenekleriyle Hasarda %{1} artış',220:'Eksik Rezerve edilmemiş Canın her %{2}\'i için Can Geri Kazanım hızında %{1} artış'};
Object.assign(TRL,FIX);
const MAP={};miss.forEach((k,i)=>{if(TRL[i])MAP[k]=TRL[i]});
const tp=s=>s.replace(/\d+(\.\d+)?/g,'#');
function trStat(s){const k=tp(s);const t=MAP[k];if(!t)return s;
  // EN placeholders: list of {v, pct}
  const ph=[];k.replace(/#(%?)/g,(m,p,off)=>{ph.push(p==='%');return m});const vals=s.match(/\d+(\.\d+)?/g)||[];
  if(/\{\d\}/.test(t))return t.replace(/\{(\d)\}/g,(m,n)=>vals[n-1]);
  const P=[],Q=[];ph.forEach((pc,i)=>(pc?P:Q).push(vals[i]));let pi=0,qi=0;
  return t.replace(/%#|#/g,m=>m==='%#'?'%'+(P[pi++]??Q[qi++]):(Q[qi++]??P[pi++]));}
module.exports=trStat;
if(require.main===module){console.log(Object.keys(MAP).length,'/',miss.length);['Minions deal 20% increased Damage with Command Skills','+2 to Spirit for every 10 Item Energy Shield on Equipped Body Armour','12% increased Attack Speed per 25 Dexterity, up to a maximum of 30%','15% increased chance to Shock'].forEach(x=>console.log(x,'=>',trStat(x)))}
