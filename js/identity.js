/* Yazan Jomar — quiet interactive identity layer */
(()=>{
 'use strict';
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const nav=document.querySelector('.nav');
 const updateNav=()=>{if(nav)nav.classList.toggle('solid',window.scrollY>24)};
 updateNav();window.addEventListener('scroll',updateNav,{passive:true});

 // Keep the current page visibly marked in the bilingual navigation.
 const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 document.querySelectorAll('.nav [data-page]').forEach(link=>{
  const target=(link.getAttribute('href')||'').split('#')[0].toLowerCase();
  if(target===current){link.classList.add('active');link.setAttribute('aria-current','page')}
 });

 // An original, restrained string-line drawing on the homepage hero.
 const hero=document.querySelector('.home-hero');
 if(hero){
  const ornament=document.createElement('div');
  ornament.className='hero-oud-strings';ornament.setAttribute('aria-hidden','true');
  ornament.innerHTML='<svg viewBox="0 0 520 430" fill="none"><g stroke="currentColor" stroke-width="1"><path d="M275 8C256 91 238 151 205 204C173 256 166 317 206 365C247 414 339 415 384 365C428 315 420 254 388 204C354 151 337 91 318 8"/><path d="M296 18V374M281 18L245 365M311 18L350 365M266 18L222 357M326 18L373 357"/><circle cx="296" cy="292" r="44"/><circle cx="296" cy="292" r="30"/><circle cx="296" cy="292" r="8"/><path d="M246 365Q296 390 346 365"/></g></svg>';
  hero.appendChild(ornament);
 }

 // Keyboard navigation for the existing photo carousels.
 document.querySelectorAll('.image-carousel').forEach(gallery=>{
  gallery.addEventListener('keydown',event=>{
   if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
   const active=document.activeElement;
   if(!active||!active.classList.contains('gallery-panel'))return;
   event.preventDefault();
   const step=event.key==='ArrowRight'?1:-1;
   const panels=[...gallery.querySelectorAll('.gallery-panel')];
   const currentIndex=panels.indexOf(active);
   const target=panels[currentIndex+step];
   if(target)target.focus();
   else gallery.querySelector(step>0?'.gallery-next':'.gallery-previous')?.click();
  });
 });

 // Tiny pointer response only on desktop; controls retain their normal hit areas.
 if(finePointer&&!reduce){
  document.querySelectorAll('.btn,.cta,.home-hero .button').forEach(button=>{
   button.addEventListener('pointermove',event=>{
    const r=button.getBoundingClientRect();
    const x=(event.clientX-r.left)/r.width-.5;
    const y=(event.clientY-r.top)/r.height-.5;
    button.style.setProperty('--hover-x',`${(x*5).toFixed(2)}px`);
    button.style.setProperty('--hover-y',`${(y*4).toFixed(2)}px`);
    button.style.transform=`translate3d(${(x*3).toFixed(2)}px,${(y*2).toFixed(2)}px,0)`;
   });
   button.addEventListener('pointerleave',()=>{button.style.transform='';button.style.removeProperty('--hover-x');button.style.removeProperty('--hover-y')});
  });
 }

 // Do not let an accidental double-tap zoom the swipeable carousel stage.
 document.querySelectorAll('.gallery-stage').forEach(stage=>{stage.style.touchAction='pan-y pinch-zoom'});
})();
