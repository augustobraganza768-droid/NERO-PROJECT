for(const card of document.querySelectorAll('[data-project]')){
 const link=card.querySelector('.project-visit'),load=card.querySelector('.project-load'),preview=card.querySelector('.project-preview');
 load.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.title=card.querySelector('h3').textContent;frame.src=link.href;frame.loading='lazy';frame.referrerPolicy='no-referrer';frame.sandbox='allow-scripts allow-same-origin';preview.append(frame);load.hidden=true;});
}
