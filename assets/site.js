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
  // A low-priority, same-origin document hint on deliberate navigation intent.
  // Native anchors retain normal click, history, keyboard and download behavior.
  const prefetched = new Set();
  const connection = navigator.connection;
  if(!connection?.saveData && !['slow-2g','2g'].includes(connection?.effectiveType)){
    const hint = event => {
      const link = event.target.closest?.('.nav-links a[href]');
      if(!link || link.hasAttribute('download') || link.target === '_blank')return;
      const url = new URL(link.href,location.href);
      if(url.origin !== location.origin || url.hash || url.pathname === location.pathname || prefetched.has(url.href))return;
      if(!['/','/projects/','/about/'].includes(url.pathname))return;
      prefetched.add(url.href);
      const resource=document.createElement('link');resource.rel='prefetch';resource.href=url.href;resource.as='document';
      document.head.append(resource);
    };
    document.querySelector('.nav-links')?.addEventListener('pointerover',hint,{passive:true});
    document.querySelector('.nav-links')?.addEventListener('focusin',hint);
  }
  // The contact entry is a real in-page location on the homepage.
  if(location.pathname==='/' || location.pathname==='/index.html'){
    const navHome=document.querySelector('.nav-links a[href="/"]');
    const navContact=document.querySelector('.nav-links a[href="/#contact"]');
    const syncLocation=()=>{
      if(location.hash==='#contact'){navHome?.removeAttribute('aria-current');navContact?.setAttribute('aria-current','location');}
      else{navContact?.removeAttribute('aria-current');navHome?.setAttribute('aria-current','page');}
    };
    syncLocation();window.addEventListener('hashchange',syncLocation);
  }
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
  // Native mailto opens the local app; copy works independently of mail configuration.
  for(const copy of document.querySelectorAll('[data-copy-email]')){
    copy.addEventListener('click',async()=>{
      const email=copy.dataset.copyEmail;
      const host=copy.closest('.contact-strip,.contact-panel,.split')||copy.parentElement;
      const msg=host.querySelector('.copy-feedback')||document.querySelector('#copy-status');
      let copied=false;
      try{await navigator.clipboard.writeText(email);copied=true;}catch{
        // Fallback for older browsers or clipboard policy restrictions.
        const field=document.createElement('textarea');field.value=email;
        field.setAttribute('readonly','');field.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.append(field);field.select();
        try{copied=document.execCommand('copy');}catch{}field.remove();copy.focus();
      }
      copy.classList.toggle('copied',copied);
      if(msg)msg.textContent=copied?'Email address copied. Paste it into any email service.':'Copy is unavailable. Select and copy the email address shown above.';
      clearTimeout(copy._copyTimer);if(copied)copy._copyTimer=setTimeout(()=>copy.classList.remove('copied'),1800);
    });
  }
  // Pointer-reactive depth only on a fine mouse/trackpad, with no loop while idle.
  const motion=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 951px) and (prefers-reduced-motion: no-preference)');
  const hero=document.querySelector('.cinema-hero');
  if(hero){
    let frame=0, px=0, py=0;
    const reset=()=>{cancelAnimationFrame(frame);frame=0;hero.style.removeProperty('--portrait-x');hero.style.removeProperty('--portrait-y');hero.style.removeProperty('--signal-x');hero.style.removeProperty('--signal-y')};
    hero.addEventListener('pointermove',event=>{
      if(!motion.matches||event.pointerType!=='mouse'){reset();return;}
      const rect=hero.getBoundingClientRect();
      px=Math.max(-1,Math.min(1,(event.clientX-rect.left-rect.width/2)/(rect.width/2)));
      py=Math.max(-1,Math.min(1,(event.clientY-rect.top-rect.height/2)/(rect.height/2)));
      if(!frame)frame=requestAnimationFrame(()=>{hero.style.setProperty('--portrait-x',(px*13).toFixed(2)+'px');hero.style.setProperty('--portrait-y',(py*8).toFixed(2)+'px');hero.style.setProperty('--signal-x',(-px*9).toFixed(2)+'px');hero.style.setProperty('--signal-y',(-py*6).toFixed(2)+'px');frame=0;});
    },{passive:true});
    hero.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);motion.addEventListener?.('change',reset);
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-pending');observer.unobserve(entry.target);}}},{threshold:0.1});
    document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  }
})();
