const langButton=document.querySelector('#lang');
const translated=[...document.querySelectorAll('[data-en]')];
translated.forEach(el=>el.dataset.es=el.textContent);
let lang='es';try{lang=localStorage.getItem('nero-lang')==='en'?'en':'es'}catch{}
function setLanguage(next){lang=next;document.documentElement.lang=lang;translated.forEach(el=>{const value=el.dataset[lang];if(el.hasAttribute('data-editorial')){const words=value.trim().split(/\s+/);if(words.length>1){const last=words.pop();el.textContent=words.join(' ')+' ';const accent=document.createElement('span');accent.className='editorial-accent';accent.textContent=last;el.append(accent);}else{el.textContent=value;}}else{el.textContent=value;}});langButton.textContent=lang==='es'?'EN':'ES';try{localStorage.setItem('nero-lang',lang)}catch{}}
setLanguage(lang);langButton.addEventListener('click',()=>setLanguage(lang==='es'?'en':'es'));
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(!motion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.section h2,.section .lead,.tile,.tags,.email-address,#detalle img').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--delay',`${i%3*70}ms`);observer.observe(el)});
}
if(!motion.matches && matchMedia('(pointer:fine) and (hover:hover)').matches){
 const cursor=document.createElement('div');cursor.className='cursor-ring';cursor.setAttribute('aria-hidden','true');document.body.append(cursor);
 let x=0,y=0,queued=false;window.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!queued){queued=true;requestAnimationFrame(()=>{cursor.style.transform=`translate3d(${x}px,${y}px,0)`;cursor.classList.add('active');queued=false})}cursor.classList.toggle('over-link',!!e.target.closest('a,button'))});document.documentElement.addEventListener('pointerleave',()=>cursor.classList.remove('active'));
 const hero=document.querySelector('.hero img');if(hero){let pending=false;window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{hero.style.setProperty('--parallax',`${Math.min(window.scrollY*.07,35)}px`);pending=false})}},{passive:true})}
}

// 3.3 — accessible gallery and cinematic interactions
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const fine=matchMedia('(pointer:fine) and (hover:hover)').matches;
 const progress=document.createElement('div');progress.className='nero-progress';progress.setAttribute('aria-hidden','true');progress.innerHTML='<i></i>';document.body.append(progress);
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.firstChild.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
 const imgs=[...document.querySelectorAll('main img')];
 const dialog=document.createElement('dialog');dialog.className='nero-gallery';dialog.setAttribute('aria-label','Galería / Gallery');dialog.innerHTML='<div class="nero-gallery-controls"><button type="button" data-prev aria-label="Anterior / Previous">←</button><button type="button" data-close aria-label="Cerrar / Close">×</button><button type="button" data-next aria-label="Siguiente / Next">→</button></div><img alt=""><p aria-live="polite"></p>';document.body.append(dialog);let current=0,trigger=null;
 function show(i){current=(i+imgs.length)%imgs.length;const src=imgs[current];dialog.querySelector('img').src=src.currentSrc||src.src;dialog.querySelector('img').alt=src.alt||'Nero Project — visual concept';dialog.querySelector('p').textContent=`${current+1} / ${imgs.length}`}
 function open(i,b){trigger=b;show(i);dialog.showModal();dialog.querySelector('[data-close]').focus()}
 imgs.forEach((im,i)=>{let b=im.closest('button.image-expand');if(!b){const tile=im.closest('a.tile');if(!tile)return;const shell=document.createElement('div');shell.className='tile-shell';tile.before(shell);shell.append(tile);b=document.createElement('button');b.type='button';b.className='nero-gallery-open';b.setAttribute('aria-label','Ampliar imagen / Enlarge image');b.textContent='⤢';shell.append(b)}b.addEventListener('click',()=>open(i,b))});
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.querySelector('[data-prev]').onclick=()=>show(current-1);dialog.querySelector('[data-next]').onclick=()=>show(current+1);dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
 if(reduced)return;
 const intro=document.createElement('div');intro.className='nero-intro';intro.setAttribute('aria-hidden','true');intro.innerHTML='<img src="img/nero-symbol-v36.svg" alt=""><span>NERO PROJECT</span>';const internal=(()=>{try{const flag=sessionStorage.getItem('nero-internal');sessionStorage.removeItem('nero-internal');return flag==='1'}catch{return false}})();if(internal)intro.classList.add('fast');document.body.append(intro);setTimeout(()=>intro.classList.add('done'),internal?320:1450);setTimeout(()=>intro.remove(),internal?650:2150);
 const exit=document.createElement('div');exit.className='nero-exit';exit.setAttribute('aria-hidden','true');document.body.append(exit);addEventListener('pageshow',()=>exit.classList.remove('on'));
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(exit.classList.contains('on')){e.preventDefault();return}if(u.origin!==location.origin||u.pathname===location.pathname||!u.pathname.endsWith('.html'))return;e.preventDefault();exit.classList.add('on');try{sessionStorage.setItem('nero-internal','1')}catch{}setTimeout(()=>location.href=u.href,220)});
 if(!fine)return;
 document.querySelectorAll('.btn,.tile').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--mx',`${x*12}px`);el.style.setProperty('--my',`${y*9}px`);el.style.setProperty('--rx',`${-y*7}deg`);el.style.setProperty('--ry',`${x*7}deg`);el.style.setProperty('--lx',`${(x+.5)*100}%`);el.style.setProperty('--ly',`${(y+.5)*100}%`)});el.addEventListener('pointerleave',()=>['--mx','--my','--rx','--ry'].forEach(p=>el.style.removeProperty(p)))});
 document.addEventListener('pointermove',e=>document.querySelector('.cursor-ring')?.classList.toggle('over-image',!!e.target.closest('main img,.image-expand,.nero-gallery-open')));
})();
// 6.0: keyboard dismissal and synchronized language control.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
