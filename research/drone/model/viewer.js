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
  const source = new URL('scene.js?v=2', document.currentScript.src);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const tau = Math.PI * 2;
  const maxZoom = 2.8;
  const pointers = new Map();

  // Keyframes for the spectator camera. Page scrolling stays native, including on touch.
  const stops = [
    { angle: -.49, tilt: .21, zoom: 1 },
    { angle:  .48, tilt: .47, zoom: 1.04 },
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

  // Pair the visible features by camera stop. Positions refer to the general
  // view only. Descriptive names for the artwork have no drawing number.
  const pairs = [
    [
      ['Поворотная головка', 'На головку приходится около 5 кг из 12 кг общей массы.', [0,4.43,.268], 'right', .34, 1],
      ['Стойка-тренога', 'По чертежу штатив должен выдерживать не менее 8 кг.', [-.62,.75,.44], 'left', .68, 2]
    ],
    [
      ['Блок управления', 'Электроника размещена в отдельном корпусе на стойке.', [-.17,2.88,.094], 'left', .33, 3],
      ['Стык секций', 'Здесь верхняя секция колонны входит в более широкую нижнюю.', [.07,2.45,.07], 'right', .64]
    ],
    [
      ['Боковая панель', 'Круглые накладки видны с обеих сторон корпуса.', [0,4.435,-.268], 'right', .20],
      ['Камера', 'Угол обзора составляет 60°. Размер кадра — 960 × 540 пикселей.', [.71,4.38,-.045], 'left', .74]
    ],
    [
      ['Основание стойки', 'Здесь три наклонные опоры сходятся у центральной колонны.', [-.06,1.48,-.10], 'left', .37],
      ['Наконечники опор', 'Сверху видно, как три точки опоры образуют треугольник.', [-1.12,.09,.79], 'right', .71]
    ],
    [
      ['Площадка штатива', 'Здесь заканчивается штатив и начинается поворотная головка.', [.07,4,.19], 'right', .36],
      ['Центральная колонна', 'На общем виде высота всей установки чуть больше двух метров.', [0,2.04,.08], 'left', .64]
    ]
  ];
  const notes = panel.querySelector('.exhibit-notes');
  const captions = pairs.flatMap((pair, view) => {
    views[view].setAttribute('aria-description', pair.map(([name, body]) => name + '. ' + body).join(' '));
    return pair.map(([name, body, point, side, level, ref], order) => {
      const item = document.createElement('div');
      item.className = 'exhibit-note ' + side + (order ? ' lower' : ' upper');
      item.innerHTML = '<svg><polyline pathLength="1" stroke-dasharray="1 1"/><g fill="currentColor"><circle r="11" opacity=".19"/><circle r="5" stroke="#132b27" stroke-width="1.25"/></g></svg><div class="exhibit-copy"><strong></strong><span></span></div>';
      const label = item.lastElementChild;
      label.firstChild.textContent = name;
      label.lastChild.textContent = body;
      if (ref) {
        const key = document.createElement('small');
        key.textContent = 'Общий вид · поз. ' + ref;
        label.append(key);
      }
      notes.append(item);
      const [line, dot] = item.firstElementChild.children;
      return { item, label, line, dot, view, side, level, order, point, opacity: 0 };
    });
  });
  let width, height, canvasTop;
  function layoutNotes() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvasTop = canvas.offsetTop;
    const narrow = matchMedia('(max-width: 1024px) and (orientation: portrait)').matches;
    for (const note of captions) {
      note.label.style.top = narrow ? '' : (note.level * height) + 'px';
    }
    const bounds = notes.getBoundingClientRect();
    for (const note of captions) {
      const rect = note.label.getBoundingClientRect();
      const right = note.side === 'right';
      note.tx = (right ? rect.left - 13 : rect.right + 13) - bounds.left;
      note.ty = rect.top - bounds.top + rect.height / 2;
      if (narrow) {
        note.tx = right ? width - 18 : 18;
        note.ty = (note.order ? rect.top - 9 : rect.bottom + 9) - bounds.top;
      }
      note.narrow = narrow;
    }
  }
  function annotate(dt, distance) {
    let fading = false;
    for (const note of captions) {
      const { item, line, dot, point, view, tx, ty, narrow } = note;
      const level = view === selected && !manual && !spinning
        ? clamp((.49 - Math.abs(progress - view)) * 6, 0, 1) * clamp(1.44 - distance * 1.6, 0, 1) : 0;
      if (!level && !note.opacity) continue;
      const k = reduced.matches ? 1 : 1 - Math.exp(-dt / (level > note.opacity ? 85 + note.order * 30 : 52));
      note.opacity += (level - note.opacity) * k;
      if (Math.abs(level - note.opacity) < .004) note.opacity = level;
      else fading = true;
      const a = note.opacity;
      item.style.opacity = String(a);
      if (!a) continue;
      const [px, py] = scene.project(point);
      const x = px * width, y = py * height + canvasTop;
      // On phones, route longer lines past the silhouette in the side margins.
      const offset = tx - x;
      let path = x+','+y+' '+(x + offset * .54)+','+ty+' '+tx+','+ty;
      if (narrow && Math.abs(ty-y) > height * .21) {
        const rail = note.side === 'right' ? width * .865 : width * .135;
        const bend = y + Math.sign(ty-y) * Math.min(Math.abs(ty-y)*.34, Math.abs(rail-x)*.47);
        path = x+','+y+' '+rail+','+bend+' '+rail+','+ty+' '+tx+','+ty;
      }
      line.setAttribute('points', path);
      line.setAttribute('stroke-dashoffset', 1 - a);
      dot.setAttribute('transform', 'translate('+x+' '+y+') scale('+((.45 + a * .55) * (narrow ? .75 : 1))+')');
    }
    return fading;
  }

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
    // Let each view pause briefly while scrolling so the labels stay legible.
    const t = clamp((x - .16) / .68, 0, 1);
    const blend = t * t * (3 - 2 * t);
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
      layoutNotes();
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
    const distance = Math.abs(turn) + Math.abs(pitch) + Math.abs(scale);
    const fading = annotate(dt, distance * (1 - k));
    if (spinning || fading || (k < 1 && distance > .0006)) {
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
    document.fonts.ready.then(() => { resizing = true; requestDraw(); });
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
