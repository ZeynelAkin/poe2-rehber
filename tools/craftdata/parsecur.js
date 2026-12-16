const fs=require('fs');const dir=process.argv[2];
const dec=s=>s.replace(/&#0?39;/g,"'").replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ');
const txt=x=>dec(x.replace(/<br ?\/?>/g,'\n').replace(/<[^>]+>/g,'')).trim();
const out={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 const h=fs.readFileSync(dir+'/'+f,'utf8');
 const imgs={};for(const m of h.matchAll(/href="([^"]+)"><img[^>]*src="([^"]+)"/g))imgs[m[1]]=imgs[m[1]]||m[2];
 const re=/<a class="(?:item_currency|whiteitem|magicitem)[^"]*"[^>]*data-hover="([^"]*)"[^>]*href="([^"]+)">(?:<img[^>]*src="([^"]+)"[^>]*\/>)?([^<]+)<\/a>([\s\S]*?)(?=<div class="col"|<\/tbody>|<\/table>)/g;let m;
 while(m=re.exec(h)){const slug=m[2];if(out[slug]||/^https?:/.test(slug))continue;const body=m[5];
  const props=[...body.matchAll(/<div class="(?:property|requirements)">([\s\S]*?)<\/div>/g)].map(x=>txt(x[1]));
  const mods=[...body.matchAll(/<div class="(?:explicitMod|implicitMod|enchantMod)">([\s\S]*?)<\/div>/g)].map(x=>txt(x[1]));
  out[slug]={tr:dec(m[4]).trim(),ic:m[3]||imgs[slug]||'',hov:m[1],cat:f.replace('.html',''),props,mods}}
}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
const c={};for(const k in out)c[out[k].cat]=(c[out[k].cat]||0)+1;console.log(Object.keys(out).length,c);
