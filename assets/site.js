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
      if(!frame)frame=requestAnimationFrame(()=>{hero.style.setProperty('--portrait-x',(px*26).toFixed(2)+'px');hero.style.setProperty('--portrait-y',(py*16).toFixed(2)+'px');hero.style.setProperty('--signal-x',(-px*17).toFixed(2)+'px');hero.style.setProperty('--signal-y',(-py*10).toFixed(2)+'px');frame=0;});
    },{passive:true});
    hero.addEventListener('pointerleave',reset);window.addEventListener('blur',reset);motion.addEventListener?.('change',reset);
  }
  // About portrait: a short, pointer-driven depth response, never an ongoing loop.
  const aboutArt=document.querySelector('.about-portrait-art');
  const aboutMotion=matchMedia('(hover: hover) and (pointer: fine) and (min-width: 721px) and (prefers-reduced-motion: no-preference)');
  if(aboutArt){
    let aboutFrame=0,aboutX=0,aboutY=0;
    const resetAbout=()=>{cancelAnimationFrame(aboutFrame);aboutFrame=0;aboutArt.style.removeProperty('--about-x');aboutArt.style.removeProperty('--about-y')};
    aboutArt.addEventListener('pointermove',event=>{
      if(!aboutMotion.matches||event.pointerType!=='mouse'){resetAbout();return;}
      const rect=aboutArt.getBoundingClientRect();
      aboutX=Math.max(-1,Math.min(1,(event.clientX-rect.left-rect.width/2)/(rect.width/2)));
      aboutY=Math.max(-1,Math.min(1,(event.clientY-rect.top-rect.height/2)/(rect.height/2)));
      if(!aboutFrame)aboutFrame=requestAnimationFrame(()=>{aboutArt.style.setProperty('--about-x',(aboutX*10).toFixed(2)+'px');aboutArt.style.setProperty('--about-y',(aboutY*6).toFixed(2)+'px');aboutFrame=0;});
    },{passive:true});
    aboutArt.addEventListener('pointerleave',resetAbout);window.addEventListener('blur',resetAbout);aboutMotion.addEventListener?.('change',resetAbout);
  }
  // An optional focus cue accompanies the stable Optic center pointer.
  // It never replaces the native-rendered cursor or intercepts input.
  const kineticMedia=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const streak=document.createElement('div');
  streak.className='pointer-kinetic';streak.setAttribute('aria-hidden','true');
  streak.innerHTML='<svg viewBox="0 0 44 44" fill="none" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round"><path d="M3 10V3h7m24 0h7v7m0 24v7h-7m-24 0H3v-7" stroke="#101927" stroke-width="2.45"/><path d="M3 10V3h7m24 0h7v7m0 24v7h-7m-24 0H3v-7" stroke="#dceaff" stroke-width="1.2"/></g></svg>';
  let streakFrame=0,streakTimer=0,clickFrame=0,clickTimer=0,streakX=0,streakY=0,streakReady=false,lastCursorTarget=null,lastCursorAllowed=false;
  const resetStreak=()=>{cancelAnimationFrame(streakFrame);cancelAnimationFrame(clickFrame);clearTimeout(streakTimer);clearTimeout(clickTimer);streakFrame=0;clickFrame=0;streak.classList.remove('is-moving','is-click','is-focus')};
  const syncStreak=()=>{if(kineticMedia.matches&&streakReady){if(!streak.isConnected)document.body.append(streak);}else{resetStreak();streak.remove();}};
  // Only draw the accent after a real custom cursor asset has loaded.
  // CSS alone provides the precise native fallback if loading or JS fails.
  const cursorAsset=new Image();const cursorBase=new URL('.',document.querySelector('script[src*="site.js"]')?.src||location.href);
  cursorAsset.onload=()=>{streakReady=cursorAsset.naturalWidth===28&&cursorAsset.naturalHeight===28;syncStreak()};
  cursorAsset.onerror=()=>{if(!cursorAsset.src.endsWith('.png'))cursorAsset.src=new URL('optic-max.png',cursorBase).href;else{streakReady=false;syncStreak()}};
  if(kineticMedia.matches)cursorAsset.src=new URL('optic-max.svg',cursorBase).href;
  const cursorAllowsAccent=target=>{
    if(!(target instanceof Element))return false;
    if(target===lastCursorTarget)return lastCursorAllowed;
    lastCursorTarget=target;
    const cursor=getComputedStyle(target).cursor;
    lastCursorAllowed=cursor.includes('optic-max');
    return lastCursorAllowed;
  };
  window.addEventListener('pointermove',event=>{
    if(!kineticMedia.matches||!streakReady||event.pointerType!=='mouse'||!cursorAllowsAccent(event.target)){resetStreak();return;}
    streakX=event.clientX-22;streakY=event.clientY-22;
    if(!streakFrame)streakFrame=requestAnimationFrame(()=>{streak.style.transform=`translate3d(${streakX}px,${streakY}px,0)`;streakFrame=0});
    streak.classList.toggle('is-focus',Boolean(event.target.closest?.('a[href],button:not(:disabled),summary,[role=button]')));clearTimeout(streakTimer);
  },{passive:true});
  window.addEventListener('pointerdown',event=>{
    if(!kineticMedia.matches||!streakReady||event.pointerType!=='mouse'||!cursorAllowsAccent(event.target))return;
    streak.classList.remove('is-click');cancelAnimationFrame(clickFrame);clearTimeout(clickTimer);
    clickFrame=requestAnimationFrame(()=>{clickFrame=0;streak.classList.add('is-click');clickTimer=setTimeout(()=>streak.classList.remove('is-click'),350)});
  },{passive:true});
  window.addEventListener('blur',resetStreak);window.addEventListener('scroll',resetStreak,{passive:true});window.addEventListener('keydown',resetStreak);window.addEventListener('pointercancel',resetStreak,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)resetStreak()});document.documentElement.addEventListener('pointerleave',resetStreak);kineticMedia.addEventListener?.('change',()=>{lastCursorTarget=null;if(kineticMedia.matches&&!cursorAsset.src)cursorAsset.src=new URL('optic-max.svg',cursorBase).href;syncStreak()});syncStreak();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
    document.documentElement.classList.add('motion-ready');
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('reveal-pending');observer.unobserve(entry.target);}}},{threshold:0.1});
    document.querySelectorAll('[data-reveal],[data-moment]').forEach(el=>observer.observe(el));
  }
})();
