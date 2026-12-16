/* Document page: language switching */
(function(){
const no=document.querySelector('main[data-no]').dataset.no;
function tab(l){document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.l===l));document.querySelectorAll('article.txt').forEach(a=>a.hidden=a.dataset.l!==l)}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{tab(b.dataset.l);try{sessionStorage.setItem('arch_tab',b.dataset.l)}catch(e){}}));
window.arcSetLang=function(l){
 const tl=ARC.textLang(l);const h=document.getElementById('dtitle'),dl=document.getElementById('dlabel'),dd=document.getElementById('ddate'),ds=document.getElementById('dsrc');
 const ti=(tl==='tr'&&h.dataset.tr)?h.dataset.tr:(tl==='ru'&&h.dataset.ru)?h.dataset.ru:h.dataset.en;
 h.textContent='No. '+no+' · '+ti;h.dir=(l==='ar'&&tl==='en')?'ltr':'';
 const dt=(tl==='tr'&&dd.dataset.tr)?dd.dataset.tr:ARC.date(dd.dataset.en,l);
 dd.textContent=dt||'—';dl.textContent=(tl==='ru')?'':dt;
 ds.textContent=((tl==='tr'&&ds.dataset.tr)||(tl==='ru'&&ds.dataset.ru)||ds.dataset.en)||'—';
 document.querySelectorAll('[data-tag]').forEach(e=>e.textContent=ARC.tag(e.dataset.tag,l));
 const av=document.querySelector('.avail');if(av)av.hidden=!ARC.t('arc_avail',l);
 let saved=null;try{saved=sessionStorage.getItem('arch_tab')}catch(e){}
 tab(saved||tl);
};
if(typeof setLang==='function')setLang(ARC.lang(),false);
})();
