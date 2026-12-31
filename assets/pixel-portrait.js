(() => {
  'use strict';
  const section = document.querySelector('[data-pixel-portrait]');
  if (!section) return;
  const viewer = section.querySelector('[data-pixel-viewer]');
  const controls = section.querySelector('[data-pixel-controls]');
  const instruction = section.querySelector('.pixel-instruction');
  const label = section.querySelector('[data-pixel-label]');
  const status = section.querySelector('[data-pixel-status]');
  const poses = ['left','left-angle','front','right-angle','right'];
  const names = ['Left profile','Three-quarter left','Front view','Three-quarter right','Right profile'];
  const buttons = [...section.querySelectorAll('[data-pixel-direction]')];
  const images = [...viewer.querySelectorAll('[data-pixel-image]')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let pose = 2, wanted = 2, frame = 0, touchId = null, transient = false;
  const imageFor = index => images.find(img => img.dataset.pixelImage === ([0,4].includes(index) ? 'side' : poses[index]));
  // Lazy images are ready before they replace the current frame. A failed
  // optional image never leaves a blank portrait.
  function select(index, source = 'manual') {
    index = Math.max(0, Math.min(poses.length - 1, index));
    wanted = index;
    const sprite = imageFor(index);
    if (!sprite.complete || !sprite.naturalWidth) {
      sprite.loading = 'eager';
      return;
    }
    pose = index;
    transient = source === 'pointer';
    viewer.dataset.pose = poses[index];
    label.textContent = names[index];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (source === 'manual') status.textContent = names[index];
  }
  for (const sprite of images) sprite.addEventListener('load', () => {
    if (sprite === imageFor(wanted)) select(wanted, transient ? 'pointer' : 'manual');
  });
  function indexAt(clientX) {
    const rect = viewer.getBoundingClientRect();
    if (!rect.width) return 2;
    return Math.max(0, Math.min(4, Math.floor(5 * (clientX - rect.left) / rect.width)));
  }
  function follow(clientX) {
    wanted = indexAt(clientX);
    transient = true;
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; select(wanted, 'pointer'); });
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (transient) select(2, 'pointer');
    transient = false;
  }
  viewer.addEventListener('pointermove', event => {
    if (!motion.matches) return;
    if (event.pointerType === 'mouse' || event.pointerId === touchId) follow(event.clientX);
  }, {passive:true});
  viewer.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') stop();
  }, {passive:true});
  viewer.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      touchId = event.pointerId;
      select(indexAt(event.clientX), 'manual');
    }
  }, {passive:true});
  function endTouch(event) {
    if (event.pointerId !== touchId) return;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    touchId = null;
    if (event.type !== 'pointercancel') select(wanted, 'manual');
    else transient = false;
  }
  viewer.addEventListener('pointerup', endTouch, {passive:true});
  viewer.addEventListener('pointercancel', endTouch, {passive:true});
  viewer.addEventListener('keydown', event => {
    let next = pose;
    if (event.key === 'ArrowLeft') next--;
    else if (event.key === 'ArrowRight') next++;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 4;
    else return;
    event.preventDefault();
    select(next, 'manual');
  });
  for (const button of buttons) button.addEventListener('click', () => select(Number(button.dataset.pixelDirection)));
  motion.addEventListener?.('change', stop);
  window.addEventListener('blur', stop);
  controls.hidden = false;
  instruction.hidden = false;
  viewer.tabIndex = 0;
  viewer.setAttribute('aria-label', 'Interactive pixel portrait. Use left and right arrow keys to turn, Home and End for full profiles.');
})();
