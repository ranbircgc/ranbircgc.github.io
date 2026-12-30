(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const root=document.documentElement;
  const theme=document.querySelector('[data-theme-toggle]');
  let stored=null;
  try{stored=localStorage.getItem('rk-theme');}catch{}
  function setTheme(value,save=false){
    root.dataset.theme=value;
    if(theme){
      const dark=value==='dark';
      theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
      theme.setAttribute('aria-pressed',String(dark));
      theme.querySelector('.theme-label').textContent=dark?'Light':'Dark';
    }
    if(save){try{localStorage.setItem('rk-theme',value);}catch{}}
  }
  setTheme(stored==='light'||stored==='dark'?stored:'dark');
  theme?.addEventListener('click',()=>{stored=root.dataset.theme==='dark'?'light':'dark';setTheme(stored,true);});
  const filters=[...document.querySelectorAll('[data-filter]')];
  const cards=[...document.querySelectorAll('[data-project]')];
  const status=document.querySelector('#filter-status');
  for(const btn of filters)btn.addEventListener('click',()=>{
    const key=btn.dataset.filter;
    filters.forEach(item=>item.setAttribute('aria-pressed',String(item===btn)));
    let count=0;
    cards.forEach(card=>{const show=key==='all'||card.dataset.project.split(' ').includes(key);card.hidden=!show;if(show)count++;});
    if(status)status.textContent=`${count} project${count===1?'':'s'} shown`;
  });
  const copy=document.querySelector('[data-copy-email]');
  copy?.addEventListener('click',async()=>{
    const msg=document.querySelector('#copy-status');
    try{await navigator.clipboard.writeText(copy.dataset.copyEmail);if(msg)msg.textContent='Email address copied.';}
    catch{if(msg)msg.textContent='Copy unavailable. Select the email address above.';}
  });
  // The halo is decorative: retain the native pointer, never capture events.
  const pointer=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const halo=document.createElement('div');
  halo.className='cursor-halo'; halo.setAttribute('aria-hidden','true');
  let frame=0, xpos=0, ypos=0;
  function hideHalo(){halo.classList.remove('is-visible','is-active');}
  function moveHalo(event){
    if(!pointer.matches||event.pointerType!=='mouse'){hideHalo();return;}
    xpos=event.clientX;ypos=event.clientY;
    const target=event.target;
    halo.classList.toggle('is-active',target instanceof Element&&!!target.closest('a[href],button,summary'));
    halo.classList.add('is-visible');
    if(!frame)frame=requestAnimationFrame(()=>{halo.style.transform=`translate3d(${xpos}px,${ypos}px,0)`;frame=0;});
  }
  function syncHalo(){
    if(pointer.matches){if(!halo.isConnected)document.body.append(halo);}
    else{hideHalo();halo.remove();}
  }
  syncHalo();pointer.addEventListener?.('change',syncHalo);
  window.addEventListener('pointermove',moveHalo,{passive:true});
  document.documentElement.addEventListener('pointerleave',hideHalo);
  window.addEventListener('blur',hideHalo);
  document.addEventListener('keydown',hideHalo);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-pending');observer.unobserve(entry.target);}}},{threshold:0.1});
    document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  }
})();
