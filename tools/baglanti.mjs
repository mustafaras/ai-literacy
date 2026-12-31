// Kaynak bağlantılarını sınar (yalnız herkese açık adresler): node tools/baglanti.mjs
import {LESSONS} from '../src/sira.ts';const m=new Map();for(const l of LESSONS)for(const [n,u] of l.links)m.set(u.split('#')[0],[...(m.get(u.split('#')[0])??[]),l.id]);
const out=await Promise.all([...m].map(async([u,k])=>{try{const r=await fetch(u,{redirect:'follow',signal:AbortSignal.timeout(20000),headers:{'user-agent':'Mozilla/5.0'}});return [r.status,u,k]}catch(e){return [String(e.cause?.code??e.name),u,k]}}));
console.log(out.length,'bağlantı;',out.filter(o=>o[0]===200).length,'tanesi 200');for(const o of out)if(o[0]!==200)console.log(o[0],o[1],o[2].join());
