/* Read mode */
(function(){
 const b=document.createElement('div');b.className='rm-bar';b.setAttribute('role','group');
 b.innerHTML='<button type="button" class="rm-toggle" aria-pressed="false"></button><button type="button" class="rm-size" data-d="-1" aria-label="Smaller text">A−</button><button type="button" class="rm-size" data-d="1" aria-label="Larger text">A+</button>';
 document.body.appendChild(b);
 const tg=b.querySelector('.rm-toggle');let on=false,size=0;
 try{on=localStorage.getItem('arc_read')==='1';size=+localStorage.getItem('arc_read_size')||0}catch(e){}
 function apply(){document.body.classList.toggle('reading',on);document.body.style.setProperty('--rm-scale',(1+size*0.1).toFixed(2));tg.setAttribute('aria-pressed',on);tg.textContent=ARC.t(on?'arc_read_exit':'arc_read');b.querySelectorAll('.rm-size').forEach(x=>x.hidden=!on)}
 tg.addEventListener('click',()=>{on=!on;try{localStorage.setItem('arc_read',on?'1':'0')}catch(e){}apply()});
 b.querySelectorAll('.rm-size').forEach(x=>x.addEventListener('click',()=>{size=Math.max(-2,Math.min(5,size+ +x.dataset.d));try{localStorage.setItem('arc_read_size',size)}catch(e){}apply()}));
 const prev=window.arcSetLang;window.arcSetLang=function(l){if(prev)prev(l);apply()};
 apply();
})();
