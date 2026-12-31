/* 유형별 3D 로고 한 개를 원하는 자리에 띄운다 (결과·로딩 화면, 유형 페이지).
   oceanShape(el, { lv:[O,C,E,A,N 각 0~1], ground:'#F6C9B8', load:true })
   캔버스는 페이지에 하나만 두고 자리만 옮긴다. WebGL이 없으면 el 안의 평면 로고가 그대로 보인다. */
(function () {
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  let cv, mk, host, opt, off, vel, lvv, t0, last, live = false, seen = true, spin = { x: 0, y: 0, vx: 0, vy: 0 }, drag = null, slow = 0, ratio = 0;
  const watch = 'IntersectionObserver' in window ? new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen) wake(); }) : null;
  const visible = () => host && host.isConnected && host.offsetWidth && !document.hidden && seen;
  function wake() { if (!live && mk && visible()) { live = true; last = performance.now(); requestAnimationFrame(frame); } }
  function size() { const d = Math.min(devicePixelRatio || 1, ratio || 2), w = Math.round(host.offsetWidth * d), h = Math.round(host.offsetHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
  function frame(now) {
    if (!visible()) { live = false; return; }
    const raw = now - last, dt = Math.min(.04, raw / 1000), T = (now - t0) / 1000, S = mk.st, quiet = still.matches; last = now;
    if (raw > 45) { if (++slow === 24 && (ratio || 2) > 1) { ratio = 1; } } else if (slow) slow--;
    size(); S.scale = Math.min(1, host.offsetWidth / host.offsetHeight) / 1.9; S.x = 0; S.y = .03;
    if (!drag) { spin.x += spin.vx; spin.y += spin.vy; spin.vx *= .94; spin.vy *= .94; spin.x *= 1 - dt * 1.5; spin.y *= 1 - dt * 1.5; }
    S.rx = -.28 + spin.x + (quiet ? 0 : Math.sin(T * .7) * .07); S.ry = .34 + spin.y + (quiet ? 0 : Math.cos(T * .55) * .13);
    S.rz = opt.load && !quiet ? -T * 1.1 : quiet ? 0 : -2.2 * Math.exp(-T * 1.7) - (opt.turn || 0) * T;
    for (let i = 0; i < 5; i++) {
      const ready = T > (opt.load ? .1 + i * .5 : .1 + i * .1);
      for (let j = 0; j < 4; j++) { if (quiet) off[i][j] = 0; else if (ready) { vel[i][j] += (-off[i][j] * 46 - vel[i][j] * 9.5) * dt; off[i][j] += vel[i][j] * dt; } }
      if (quiet) S.lv[i] = opt.lv[i]; else if (ready) { lvv[i] += ((opt.lv[i] - S.lv[i]) * 60 - lvv[i] * 9) * dt; S.lv[i] += lvv[i] * dt; }
    }
    S.off = off; S.dim = opt.load ? off.map(o => Math.min(.8, Math.hypot(o[0], o[1]) * .5)) : [0, 0, 0, 0, 0]; mk.draw();
    if (quiet && T > .4) { live = false; return; }
    requestAnimationFrame(frame);
  }
  window.oceanShape = function (el, o) {
    if (!el || !window.OceanMark) return;
    if (!cv) {
      cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab';
      try { mk = OceanMark.create(cv, { small: innerWidth <= 820 }); } catch (e) {}
      if (!mk) { cv = null; return; }
      cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; });
      addEventListener('pointermove', e => { if (!drag) return; spin.vy = (e.clientX - drag.x) * .009; spin.vx = (e.clientY - drag.y) * .006; spin.x += spin.vx; spin.y += spin.vy; drag = { x: e.clientX, y: e.clientY }; wake(); });
      ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { drag = null; }));
      document.addEventListener('visibilitychange', wake); addEventListener('resize', wake);
      cv.addEventListener('webglcontextlost', () => { if (host) host.classList.remove('is-3d'); cv.remove(); cv = mk = null; });
    }
    if (host && watch) watch.unobserve(host); if (host) host.classList.remove('is-3d');
    host = el; opt = Object.assign({ lv: [1, 1, 1, 1, 1], ground: '#F6C9B8' }, o); seen = true; slow = 0;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(cv); el.classList.add('is-3d'); if (watch) watch.observe(el);
    off = [0, 1, 2, 3, 4].map(i => { const a = (90 - 72 * i) * Math.PI / 180, r = opt.load ? 2.3 : 1.5; return still.matches ? [0, 0, 0, 0] : [Math.cos(a) * r, Math.sin(a) * r, .8, -1.2]; });
    vel = off.map(() => [0, 0, 0, 0]); lvv = [0, 0, 0, 0, 0]; mk.st.lv = opt.lv.map(v => v * .4); mk.st.ground = opt.ground; mk.st.shadow = .3;
    t0 = last = performance.now(); live = false; wake();
  };
  // 유형 페이지: <div data-shape="10110" data-ground="#…">
  const auto = () => document.querySelectorAll('[data-shape]').forEach(e => window.oceanShape(e, { lv: e.dataset.shape.split('').map(Number), ground: e.dataset.ground }));
  if (document.readyState === 'complete') auto(); else addEventListener('load', auto);
})();
