(function(){
'use strict';
const C=window.TravelCopy,$=id=>document.getElementById(id),key='travel-copy-studio-v1';
const sample=[
 {stop:'Fly from UK to Tokyo',notes:'International departure; avoid promising flight timings.',copy:''},
 {stop:'2 Night Stay in Tokyo',notes:'Explore neighbourhoods and local food at your own pace.',copy:''},
 {stop:'Tokyo',notes:'City departure; distinguish this from the hotel stay.',copy:''},
 {stop:'Kyoto',notes:'Historic streets and gardens; check actual tour access.',copy:''},
 {stop:'Fly back to UK',notes:'Return journey; avoid implying a direct flight.',copy:''}
];
let rows=[],target=50;
function tell(s){$('feedback').textContent=s;}
function save(){try{localStorage.setItem(key,JSON.stringify({rows,target,route:$('route').value}));}catch(_){tell('Local saving is unavailable. Export your work to keep it.');}}
function update(){
 const results=C.inspect(rows,target);
 $('stops').textContent=rows.length;$('ready').textContent=results.filter(r=>r.status==='Ready').length;$('issueCount').textContent=results.filter(r=>r.status!=='Ready').length;
 results.forEach((r,i)=>{const el=$('status-'+i);if(el){el.textContent=r.count+' / '+target+' · '+r.status;el.className='status '+(r.status==='Ready'?'ready':r.dup?'duplicate':'');}});
 const phrases=$('phrases');phrases.replaceChildren();const repeated=C.repeatedPhrases(rows);
 if(!repeated.length){const li=document.createElement('li');li.textContent='No repeated four-word phrases detected.';phrases.append(li);}
 else repeated.slice(0,30).forEach(p=>{const li=document.createElement('li');li.textContent='“'+p.phrase+'” — stops '+p.stops.join(', ');phrases.append(li);});
 save();
}
function render(){
 $('empty').hidden=!!rows.length;const holder=$('items');holder.replaceChildren();
 rows.forEach((row,i)=>{
 const item=document.createElement('article');item.className='item';const head=document.createElement('div');head.className='itemhead';
 const h=document.createElement('h3');h.textContent=(i+1)+'. '+row.stop;const count=document.createElement('span');count.id='status-'+i;count.className='status';head.append(h,count);item.append(head);
 [['notes','Verified details / editorial angle','Add details you want covered',2],['copy','Description','Write or paste your copy',4]].forEach(([field,title,placeholder,lines])=>{
 const label=document.createElement('label');label.htmlFor=field+'-'+i;label.textContent=title;const box=document.createElement('textarea');box.id=label.htmlFor;box.rows=lines;box.placeholder=placeholder;box.value=row[field];box.addEventListener('input',()=>{row[field]=box.value;update();});item.append(label,box);
 });holder.append(item);
 });update();
}
function replace(next){
 if(rows.some(r=>r.copy.trim()||r.notes.trim())&&!window.confirm('Replace your existing itinerary and drafts?'))return;
 rows=next;$('route').value=rows.map(r=>r.stop).join('\n');render();tell(rows.length?'Itinerary loaded.':'No stops entered.');
}
$('load').addEventListener('click',()=>replace(C.parseRoute($('route').value)));
$('example').addEventListener('click',()=>replace(sample.map((r,i)=>({...r,id:i+1}))));
$('target').addEventListener('input',()=>{let n=Number($('target').value);if(Number.isInteger(n)&&n>=1&&n<=500){target=n;update();}});
$('target').addEventListener('change',()=>{$('target').value=target;});
$('route').addEventListener('input',save);
$('brief').addEventListener('click',async()=>{if(!rows.length)return tell('Build an itinerary first.');const text=C.brief(rows,target);try{await navigator.clipboard.writeText(text);tell('Writing brief copied.');}catch(_){const blob=new Blob([text],{type:'text/plain;charset=utf-8'});download(blob,'travel-writing-brief.txt');tell('Clipboard unavailable. Brief downloaded instead.');}});
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('export').addEventListener('click',()=>{if(!rows.length)return tell('Build an itinerary first.');download(new Blob(['\uFEFF',C.csv(rows,target)],{type:'text/csv;charset=utf-8'}),'travel-itinerary-copy.csv');tell('CSV exported.');});
try{const s=JSON.parse(localStorage.getItem(key)||'null');if(s&&Array.isArray(s.rows)){rows=s.rows.filter(r=>r&&typeof r.stop==='string').map((r,i)=>({id:i+1,stop:r.stop,notes:String(r.notes||''),copy:String(r.copy||'')}));target=Number.isInteger(s.target)&&s.target>=1&&s.target<=500?s.target:50;$('route').value=String(s.route||'');$('target').value=target;}}catch(_){}
render();
})();
