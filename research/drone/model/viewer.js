(() => {
  'use strict';
  const panel = document.getElementById('model');
  if (!panel) return;
  const track = panel.closest('.exhibit-track');
  const canvas = panel.querySelector('canvas');
  const controls = panel.querySelector('.exhibit-controls');
  const slider = controls.querySelector('input');
  const views = Array.from(controls.querySelectorAll('[data-view]'));
  const button = name => controls.querySelector('[data-action="' + name + '"]');
  const source = new URL('scene.js', document.currentScript.src);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const tau = Math.PI * 2;
  const maxZoom = 2.8;
  const pointers = new Map();

  // Keyframes for the spectator camera. Page scrolling stays native, including on touch.
  const stops = [
    { angle: -.49, tilt: .21, zoom: 1 },
    { angle:  .87, tilt: .54, zoom: 1.06 },
    { angle: 2.64, tilt: .31, zoom: 2.38 },
    { angle: 4.12, tilt: 1.04, zoom: 1.04 },
    { angle: tau + .18, tilt: .15, zoom: 1 }
  ];
  const end = stops.length - 1;
  const current = { ...stops[0] };
  const target = { ...current };
  let scene, visible = false, ready = false, frameId = 0, lastTime = 0;
  let spinning = false, resizing = true, readScroll = true, selected = -1;
  let progress = 0, full = false, manual = false, mobileScale = 1, angleOffset = 0;
  let fullScroll = 0;

  function state(key, pressed, off, on) {
    const node = button(key);
    node.setAttribute('aria-pressed', String(pressed));
    node.title = pressed ? on : off;
    node.setAttribute('aria-label', node.title);
  }

  function requestDraw() {
    if (frameId || !ready || !visible || document.hidden) return;
    frameId = requestAnimationFrame(render);
  }

  function spin(value) {
    spinning = value;
    state('spin', spinning, 'Вращать автоматически', 'Остановить вращение');
    requestDraw();
  }

  function select(index) {
    if (index === selected) return;
    selected = index;
    views.forEach((v, i) => v.setAttribute('aria-current', String(i === index)));
  }

  function updateScale(value) {
    target.zoom = clamp(value, 1, maxZoom);
    const percent = Math.round(target.zoom * 100);
    slider.value = String(percent);
    slider.style.setProperty('--amount', ((percent - 100) / 1.8) + '%');
    slider.setAttribute('aria-valuetext', percent + ' %');
    button('in').disabled = percent >= 280;
    button('out').disabled = percent <= 100;
  }

  function setPose(step) {
    progress = step;
    const i = Math.min(end - 1, Math.floor(step));
    const a = stops[i], b = stops[i + 1], x = step - i;
    const blend = x * x * (3 - 2 * x);
    // Keep the close view in the portrait frame without stretching the image.
    const portraitTurn = angleOffset * (i === 1 ? blend : i === 2 ? 1 - blend : 0);
    target.angle = a.angle + (b.angle - a.angle) * blend - portraitTurn;
    target.tilt = a.tilt + (b.tilt - a.tilt) * blend;
    // Leave the close crop before the next turn reaches the side edge.
    const pullBack = i === 2 ? 1 - (1 - blend) ** 3 : blend;
    updateScale(1 + ((a.zoom - 1) + (b.zoom - a.zoom) * pullBack) * mobileScale);
    select(Math.round(step));
    manual = false;
  }

  function pagePose() {
    if (full || reduced.matches) return;
    const travel = track.offsetHeight - panel.offsetHeight;
    if (travel <= 0) return;
    const step = end * clamp(-track.getBoundingClientRect().top / travel, 0, 1);
    if (Math.abs(step - progress) > .0001) {
      if (spinning) spin(false);
      setPose(step);
    }
  }

  function render(now) {
    frameId = 0;
    if (!ready || !visible || document.hidden) return;
    const dt = lastTime ? clamp(now - lastTime, 1, 50) : 16;
    lastTime = now;
    if (resizing) {
      scene.size();
      const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
      mobileScale = clamp(aspect * .45 + .29, .55, 1);
      angleOffset = .54 * (1 - clamp((aspect - 1.14) / .64, 0, 1));
      if (!manual && !spinning) setPose(progress);
      resizing = false;
    }
    if (readScroll) { readScroll = false; pagePose(); }
    const first = !panel.classList.contains('ready');
    const k = first || reduced.matches ? 1 : 1 - Math.exp(-dt / (pointers.size ? 33 : 90));
    if (spinning) {
      target.angle += dt * .00037;
      manual = true;
    }
    const gap = target.angle - current.angle;
    const turn = Math.atan2(Math.sin(gap), Math.cos(gap));
    const pitch = target.tilt - current.tilt;
    const scale = target.zoom - current.zoom;
    current.angle += turn * k;
    current.tilt += pitch * k;
    current.zoom += scale * k;
    scene.draw(current.angle, current.tilt, current.zoom);
    if (first) {
      panel.classList.add('ready');
      controls.hidden = false;
    }
    if (spinning || (k < 1 && Math.abs(turn) + Math.abs(pitch) + Math.abs(scale) > .0006)) {
      requestDraw();
    } else {
      lastTime = 0;
    }
  }

  function go(index) {
    spin(false);
    const step = (index + stops.length) % stops.length;
    const travel = track.offsetHeight - panel.offsetHeight;
    if (!full && !reduced.matches && travel > 0) {
      const top = window.scrollY + track.getBoundingClientRect().top + travel * step / end;
      // The sticky stage stays in place. Only the camera interpolates between views.
      window.scrollTo({top, behavior:'instant'});
    }
    setPose(step);
    requestDraw();
  }

  function zoom(value) {
    manual = true;
    updateScale(value);
    requestDraw();
  }
  function rotate(dx, dy) {
    manual = true;
    target.angle -= dx;
    target.tilt = clamp(target.tilt + dy, .04, 1.14);
    requestDraw();
  }

  function syncFullscreen() {
    const prev = full;
    full = document.fullscreenElement === panel || panel.classList.contains('expanded');
    if (prev && !full) window.scrollTo({top:fullScroll,behavior:'instant'});
    state('expand', full, 'На весь экран', 'Выйти из полноэкранного режима');
    readScroll = resizing = true;
    requestDraw();
  }
  async function expand() {
    if (document.fullscreenElement === panel) {
      await document.exitFullscreen();
    } else if (panel.classList.contains('expanded')) {
      panel.classList.remove('expanded');
    } else {
      fullScroll = window.scrollY;
      try { await panel.requestFullscreen(); }
      catch { panel.classList.add('expanded'); }
    }
    syncFullscreen();
  }

  function bind() {
    setPose(0);
    spin(false);
    views.forEach((item, index) => item.addEventListener('click', () => go(index)));
    button('prev').addEventListener('click', () => go(selected - 1));
    button('next').addEventListener('click', () => go(selected + 1));
    button('reset').addEventListener('click', () => go(0));
    button('in').addEventListener('click', () => zoom(target.zoom * 1.25));
    button('out').addEventListener('click', () => zoom(target.zoom / 1.25));
    slider.addEventListener('input', () => zoom(Number(slider.value) / 100));
    button('spin').addEventListener('click', () => spin(!spinning));
    button('expand').addEventListener('click', expand);
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && panel.classList.contains('expanded')) expand();
    });

    const gap = () => {
      const [a,b] = pointers.values();
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0 || pointers.size >= 2) return;
      spin(false);
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    });
    canvas.addEventListener('pointermove', e => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const prevGap = pointers.size === 2 ? gap() : 0;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (prevGap > 0) zoom(target.zoom * gap() / prevGap);
      else rotate(dx * 5.2 / Math.min(760,canvas.clientWidth), dy * 2.3 / canvas.clientHeight);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      canvas.addEventListener(event, e => pointers.delete(e.pointerId));
    }
    canvas.addEventListener('dblclick', () => go(0));
    canvas.addEventListener('wheel', e => {
      if (!full || e.ctrlKey) return;
      e.preventDefault();
      zoom(target.zoom * Math.exp(-clamp(e.deltaY, -150, 150) * .002));
    }, { passive: false });
    canvas.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const change = { ArrowRight:[.16,0], ArrowLeft:[-.16,0], ArrowUp:[0,.09], ArrowDown:[0,-.09] }[e.key];
      if (change) { spin(false); rotate(...change); }
      else if (e.key === '+' || e.key === '=') zoom(target.zoom * 1.2);
      else if (e.key === '-') zoom(target.zoom / 1.2);
      else if (e.key === '0' || e.key === 'Home') go(0);
      else if (e.key === ' ') spin(!spinning);
      else return;
      e.preventDefault();
    });
    window.addEventListener('scroll', () => {
      if (!visible || full || reduced.matches) return;
      readScroll = true;
      requestDraw();
    }, {passive:true});
    new ResizeObserver(() => { readScroll = resizing = true; requestDraw(); }).observe(canvas);
    reduced.addEventListener('change', () => { spin(false); readScroll = resizing = true; requestDraw(); });
    document.addEventListener('visibilitychange', () => { lastTime = 0; readScroll = true; requestDraw(); });
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      ready = false;
      panel.classList.remove('ready');
      controls.hidden = true;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      ready = resizing = readScroll = true;
      requestDraw();
    });
  }

  function fallback() {
    ready = false;
    canvas.hidden = true;
    controls.hidden = true;
    track.classList.remove('has-scene');
    panel.classList.remove('ready');
  }

  const preload = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const script = document.createElement('script');
    script.src = source.href;
    script.onerror = fallback;
    script.onload = () => {
      try {
        scene = window.RenotExhibit.setup(canvas);
        track.classList.add('has-scene');
        ready = true;
        bind();
        requestDraw();
      } catch { fallback(); }
    };
    document.head.append(script);
  }, {rootMargin:'320px 0px'});
  preload.observe(track);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    lastTime = 0;
    readScroll = true;
    if (visible) requestDraw();
  }).observe(panel);
})();
