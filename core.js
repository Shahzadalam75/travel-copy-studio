(function(root,factory){const core=factory();if(typeof module==='object'&&module.exports)module.exports=core;else root.TravelCopy=core;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const words = s => String(s||'').trim().match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[];
const normal = s => String(s||'').trim().toLocaleLowerCase('en-GB');
function parseRoute(input){return String(input||'').split(/\r?\n/).map(x=>x.trim().replace(/^[-•]\s+|^\d+[.)]\s+/,'')).filter(Boolean).map((stop,i)=>({id:i+1,stop,notes:'',copy:''}));}
function inspect(rows,target){
 const counts = new Map();
 rows.forEach(r=>{const k=normal(r.copy);if(k)counts.set(k,(counts.get(k)||0)+1);});
 return rows.map(r=>{const count=words(r.copy).length, delta=count-target;
 const dup=!!normal(r.copy)&&counts.get(normal(r.copy))>1;
 return {...r,count,delta,dup,status:!count?'Missing':dup?'Duplicate':delta===0?'Ready':delta>0?'Over target':'Under target'};});
}
function repeatedPhrases(rows,n=4){
 const phrases=new Map();
 rows.forEach((r,i)=>{const w=words(r.copy).map(x=>x.toLowerCase());const seen=new Set();for(let j=0;j<=w.length-n;j++){const p=w.slice(j,j+n).join(' ');if(!seen.has(p)){seen.add(p);if(!phrases.has(p))phrases.set(p,[]);phrases.get(p).push(i+1);}}});
 return [...phrases].filter(([,ids])=>ids.length>1).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0])).map(([phrase,stops])=>({phrase,stops}));
}
function brief(rows,target){
 return 'Write distinct UK English travel brochure descriptions of exactly '+target+' words per itinerary stop. Keep the listed order and repeated visits. Use only verified facts and supplied details; do not invent included excursions, ship amenities, guarantees or access. Distinguish repeat visits with different experiences where supported. Avoid recycled phrases. Return each stop as a heading followed by its description.\n\n'+rows.map((r,i)=>(i+1)+'. '+r.stop+(r.notes.trim()?' — '+r.notes.trim():'')).join('\n');
}
function csv(rows,target){
 const escape = x=>{let s=String(x??'');if(/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 const data=[['Stop','Notes','Description','Word count','Target','Status'],...inspect(rows,target).map(r=>[r.stop,r.notes,r.copy,r.count,target,r.status])];
 return data.map(r=>r.map(escape).join(',')).join('\r\n')+'\r\n';
}
return {words,parseRoute,inspect,repeatedPhrases,brief,csv};
});
