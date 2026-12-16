/* Archive index page */
(function(){
const D=JSON.parse(document.getElementById('adata').textContent);
const CATS=[['Archive',d=>[d.archive]],['Decade',d=>d.decade?[d.decade]:[]],['Document type',d=>[d.type]],['People',d=>d.tags.People||[]],['Person',d=>d.tags.Person||[]],['Place',d=>d.tags.Place||[]],['Topic',d=>d.tags.Topic||[]]];
const get=Object.fromEntries(CATS);const sel=new Set();const esc=ARC.esc;
const has=(d,k)=>{const i=k.indexOf(':');const f=get[k.slice(0,i)];return f?f(d).includes(k.slice(i+1)):false};
const match=d=>[...sel].every(k=>has(d,k));
let ui=null,lastQ='';
function search(l){
 const box=document.getElementById('search');const inp=box.querySelector('input');if(inp)lastQ=inp.value;
 if(ui&&ui.destroy)ui.destroy();box.innerHTML='';
 const tr=Object.assign({},ARC.pagefind[l]||{});tr.placeholder=ARC.t('arc_search_ph',l);
 ui=new PagefindUI({element:'#search',showSubResults:true,showImages:false,resetStyles:false,excerptLength:24,translations:tr});
 const q=lastQ||new URLSearchParams(location.search).get('q');if(q)ui.triggerSearch(q);
}
function idx(l){
 document.getElementById('idx').innerHTML=CATS.map(([c,f])=>{const m=new Map();D.forEach(d=>f(d).forEach(t=>m.set(t,(m.get(t)||0)+1)));
  const items=[...m].sort((a,b)=>c==='Decade'?a[0].localeCompare(b[0]):b[1]-a[1]||ARC.tag(a[0],l).localeCompare(ARC.tag(b[0],l)));
  return `<div class="idxcat"><h3>${esc(ARC.cat(c,l))}</h3><table><tbody>${items.map(([t,n])=>`<tr data-t="${n}"><td><button class="itag" data-k="${esc(c+':'+t)}">${esc(ARC.tag(t,l))}</button></td><td class="n">${n}</td></tr>`).join('')}</tbody></table></div>`}).join('');
}
function title(d,l){const tl=ARC.textLang(l);return tl==='tr'?(d.title_tr_head||d.title_en):tl==='ru'?(d.title_ru||d.title_en):d.title_en}
function ddate(d,l){const tl=ARC.textLang(l);return tl==='tr'&&d.date_tr?d.date_tr:ARC.date(d.date,l)}
function draw(){const l=ARC.lang();const L=D.filter(match);
 document.getElementById('docs').innerHTML=L.map(d=>`<li><a href="${d.no}/index.html"><small>No. ${d.no} · ${esc(ddate(d,l)||ARC.t('arc_undated',l))} · ${esc(ARC.tag(d.archive,l))}</small>${esc(title(d,l))}</a></li>`).join('');
 const t=(k)=>ARC.t(k,l).replace('{n}',D.length).replace('{m}',L.length);
 document.getElementById('sel').innerHTML=sel.size?`<span>${esc(t('arc_of'))}</span> ${[...sel].map(k=>{const i=k.indexOf(':');return `<button class="itag on" data-k="${esc(k)}">${esc(ARC.cat(k.slice(0,i),l))}: ${esc(ARC.tag(k.slice(i+1),l))} ✕</button>`}).join(' ')} <button class="clear" id="clr">${esc(t('arc_clear'))}</button>`:`<span>${esc(t('arc_all'))}</span>`;
 document.querySelectorAll('#idx .itag').forEach(b=>{b.classList.toggle('on',sel.has(b.dataset.k));const n=L.filter(d=>has(d,b.dataset.k)).length;const tr=b.closest('tr');tr.classList.toggle('zero',!n&&sel.size>0);tr.querySelector('.n').textContent=sel.size?n:tr.dataset.t});
 const u=new URL(location);u.searchParams.delete('tag');sel.forEach(k=>u.searchParams.append('tag',k));history.replaceState(null,'',u)}
document.addEventListener('click',e=>{const b=e.target.closest('.itag');if(b){const k=b.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);draw()}else if(e.target.id==='clr'){sel.clear();draw()}});
new URLSearchParams(location.search).getAll('tag').forEach(k=>sel.add(k));
let cur=null;
window.arcSetLang=function(l){if(l===cur)return;cur=l;idx(l);draw();search(l)};
if(typeof setLang==='function')setLang(ARC.lang(),false);
if(sel.size)document.getElementById('browse').scrollIntoView();
})();
