/* OCEAN AI 첫 화면의 움직임. 문구는 index.html STRINGS, 유형 이름·요약은 TYPE-LINKS 블록(생성기)에서 읽는다. */
(function () {
  const $ = i => document.getElementById(i), land = $('screen-landing'); if (!land || !$('oc-steps')) return;
  const still = matchMedia('(prefers-reduced-motion:reduce)'), root = document.documentElement;
  const COL = ['#0B2A5B','#1F4FE0','#FF5A3A','#5CC6E6','#EDF6F3'];
  const GROUND = [['#BFE7F0','#0B2A5B'],['#F6C9B8','#0B2A5B'],['#0B2A5B','#EDF6F3'],['#1F4FE0','#FFFFFF'],['#D23A1C','#FFFFFF']];
  const shape = (code, cols) => [0,1,2,3,4].map(i => `<use href="#oc-m${code[i]}${code[(i+1)%5]}" transform="rotate(${72*i})"${cols ? ` fill="${cols[i]}"` : code[i] === '1' ? '' : ' opacity=".42"'}/>`).join('');
  const box = (code, cols) => `<svg viewBox="-185 -185 370 370" aria-hidden="true">${shape(code, cols)}</svg>`;
  const active = () => land.classList.contains('active');

  land.querySelectorAll('.tl-grid a[data-code]').forEach(a => a.insertAdjacentHTML('afterbegin', box(a.dataset.code)));
  land.querySelectorAll('[data-slot]').forEach(s => { s.innerHTML = box('11111', COL); });
  $('oc-sm').innerHTML = shape('10110', ['#0B2A5B','#1F4FE0','#FF5A3A','#5CC6E6','#9DBDB3']);

  // 유형 고르기
  let code = [1,0,1,1,0], kick = 0; const demo = [1,1,1,1,1];
  function pick() {
    const c = code.join(''), a = land.querySelector(`.tl-grid a[data-code="${c}"]`); if (!a) return;
    $('oc-sw').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!!code[+b.dataset.k])));
    $('oc-rn').textContent = a.querySelector('.tl-name').textContent; $('oc-rs').textContent = a.dataset.s; $('oc-ra').href = a.getAttribute('href');
    land.querySelector('[data-slot=pick]').innerHTML = box(c, COL);
  }
  $('oc-sw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { code[+b.dataset.k] ^= 1; kick = .5; pick(); } });
  $('oc-mix').addEventListener('click', () => { const was = code.join(''); do code = code.map(() => +(Math.random() < .5)); while (code.join('') === was); kick = 3; pick(); });
  $('oc-steps').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; demo[+b.dataset.k] = +b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  window.oceanHomeSync = pick; pick();

  const card = $('heroSample');
  if (!still.matches && 'IntersectionObserver' in window) { card.classList.add('oc-wait'); const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { card.classList.remove('oc-wait'); seen.disconnect(); } }), { threshold: .35 }); seen.observe(card); }

  // 결과 예시 카드의 3D 고리 (shape.js). 카드가 보일 때 시작하고, 첫 화면으로 돌아오면 다시 붙인다
  const mini = $('oc-mini'); let miniSeen = false;
  const mini3d = () => { if (miniSeen && active() && window.oceanShape && !root.classList.contains('oc-nogl') && !(navigator.connection && navigator.connection.saveData) && !mini.querySelector('canvas')) window.oceanShape(mini, { lv: [1,0,1,1,0], ground: '#EDF6F3', turn: .18 }); };
  if ('IntersectionObserver' in window) { const near = new IntersectionObserver(es => { if (es[es.length - 1].isIntersecting) { miniSeen = true; mini3d(); near.disconnect(); } }, { threshold: .6 }); near.observe(mini); }

  // 스크롤 위치에 따른 배경색과 성향 단계
  const secs = [...land.querySelectorAll('[data-g]')], traits = $('oc-traits'), steps = [...land.querySelectorAll('.oc-step')]; let step = -1, sec = null;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), set = (k, v) => root.style.setProperty(k, v);
  function scan() {
    if (!active()) { if (sec) { sec = null; root.style.removeProperty('--oc-g'); root.style.removeProperty('--oc-i'); } return; }
    const r = traits.getBoundingClientRect(), k = clamp(Math.floor(-r.top / ((r.height - innerHeight) / 5)), 0, 4);
    if (k !== step) { step = k; steps.forEach((s, i) => s.classList.toggle('oc-on', i === k)); set('--oc-tg', GROUND[k][0]); set('--oc-ti', GROUND[k][1]); }
    const s = secs.filter(x => x.getBoundingClientRect().top <= 40).pop() || secs[0];
    if (s !== sec) { sec = s; set('--oc-g', s.dataset.g); set('--oc-i', s.dataset.i); }
  }
  addEventListener('scroll', scan, { passive: true }); addEventListener('resize', scan); scan();
  let wake = () => {};
  new MutationObserver(() => { scan(); if (active()) { wake(); mini3d(); } }).observe(land, { attributes: true, attributeFilter: ['class'] });

  // 3D 고리: 글이 먼저 보인 뒤에 준비한다. WebGL이 없으면 평면 로고가 대신 보인다
  const flat = () => root.classList.add('oc-nogl');
  function start() {
    const cv = $('oc-sea'); let mk = null; const phone = innerWidth <= 820;
    const net = navigator.connection; if (net && net.saveData) return flat();   // 데이터 절약 모드는 평면 로고
    try { mk = window.OceanMark && window.OceanMark.create(cv, { small: phone }); } catch (e) {}
    if (!mk) return flat();
    const S = mk.st, slots = [...land.querySelectorAll('[data-slot]')], lin = h => [1,3,5].map(i => (parseInt(h.substr(i,2),16)/255) ** 2.2);
    const ptr = { x: 0, y: 0 }, spin = { x: 0, y: 0, vx: 0, vy: 0 }; let drag = null;
    addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth - .5; ptr.y = e.clientY / innerHeight - .5; if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; spin.vy = dx * .009; spin.vx = dy * .006; spin.x += spin.vx; spin.y += spin.vy; drag = { x: e.clientX, y: e.clientY }; } });
    slots.forEach(s => s.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; }));
    ['pointerup','pointercancel'].forEach(n => addEventListener(n, () => drag = null));
    let ratio = phone ? 1.75 : 2, slow = 0;   // 느린 기기에서는 해상도를 낮춘다
    const size = () => { const d = Math.min(devicePixelRatio || 1, ratio); cv.width = innerWidth * d; cv.height = innerHeight * d; }; size(); addEventListener('resize', size);

    const off = [...Array(5)].map((_, i) => { const a = (90 - 72*i) * Math.PI/180; return still.matches ? [0,0,0,0] : [Math.cos(a)*3.4, Math.sin(a)*3.4, 1.5 + i*.5, -2.6]; });
    const vel = off.map(() => [0,0,0,0]), lvv = [0,0,0,0,0]; S.lv = still.matches ? [1,1,1,1,1] : [.3,.3,.3,.3,.3];
    const cur = { rx: -.3, ry: .5, rz: 0, g: lin('#F6C9B8') }; let rz = still.matches ? 0 : -2.4, t0 = performance.now(), last = t0, live = false;
    const TAU5 = Math.PI * 2 / 5;

    const where = () => { // 슬롯 사이를 스크롤에 따라 이어 준다
      const H = innerHeight, y = scrollY, hold = slots.map(s => { const r = s.getBoundingClientRect(), b = { cx: r.left + r.width/2, cy: r.top + r.height/2, s: Math.min(r.width, r.height), n: s.dataset.slot };
        if (b.n === 'traits') { const q = traits.getBoundingClientRect(); b.a = q.top + y; b.b = q.bottom + y - H; } else if (b.n === 'how') { const q = s.closest('section').getBoundingClientRect(); b.a = q.top + y; b.b = Math.max(b.a, q.bottom + y - H); } else { b.a = b.b = Math.max(0, r.top + y + r.height/2 - H*.5); } return b; });
      if (hold[0].a > 0) hold[0].a = hold[0].b = 0;
      let i = 0; while (i < hold.length - 1 && y > hold[i].b) { if (y >= hold[i+1].a) i++; else break; }
      const A = hold[i], B = hold[i+1];
      if (!B || y <= A.b) return { ...A, p: 0, from: A.n, to: A.n };
      const gap = B.a - A.b, u = (y - A.b) / gap;
      if (gap > H * 2) return u < .5 ? { ...A, p: 0, from: A.n, to: A.n } : { ...B, p: 0, from: B.n, to: B.n };
      const e = u*u*(3 - 2*u), m = (a, b) => a + (b - a) * e; return { cx: m(A.cx, B.cx), cy: m(A.cy, B.cy), s: m(A.s, B.s), p: e, from: A.n, to: B.n }; };

    function frame(now) {
      if (!active() || document.hidden) { live = false; return; }
      requestAnimationFrame(frame);
      const raw = now - last, dt = Math.min(.04, raw / 1000); if (raw > 45 && raw < 500) { if (++slow > 24 && ratio > .8) { ratio = ratio > 1 ? 1 : .75; slow = 0; size(); } } else if (slow) slow--;
      last = now; const T = (now - t0) / 1000, w = where(), H = innerHeight, quiet = still.matches;
      if (w.cy + w.s < 0 || w.cy - w.s > H) { if (S.alpha) { S.alpha = 0; mk.draw(); } return; } S.alpha = 1;
      const at = w.p > .5 ? w.to : w.from, inT = at === 'traits', ease = 1 - Math.exp(-dt * 6);
      S.x = (w.cx - innerWidth/2) / (H/2); S.y = -(w.cy - H/2) / (H/2); S.scale = w.s / H / (inT ? 1.95 : at === 'pick' ? 2 : 1.78);
      // 회전
      if (inT) { let target = Math.PI/2 + step * TAU5; if (innerWidth <= 820) target -= Math.PI/2; const d = ((target - rz + Math.PI) % 6.28318 + 6.28318) % 6.28318 - Math.PI; rz += d * (1 - Math.exp(-dt * 4)); }
      else if (at === 'pick') { const d = ((0 - rz + Math.PI) % 6.28318 + 6.28318) % 6.28318 - Math.PI; rz += d * (1 - Math.exp(-dt * 3.4)); }
      else if (!quiet) rz -= dt * (.22 + 5 * Math.exp(-T * 1.6));
      const base = { hero: [-.42, .46], how: [-.34, -.40], traits: [-.18, -.42], pick: [-.12, .16], end: [-.72, .12] }[at];
      if (!drag) { spin.x += spin.vx; spin.y += spin.vy; spin.vx *= .94; spin.vy *= .94; spin.x *= 1 - dt*1.6; spin.y *= 1 - dt*1.6; }
      kick *= Math.exp(-dt * 3); const sway = quiet ? 0 : 1;
      cur.rx += (base[0] + ptr.y*.5*sway + Math.sin(T*.7)*.05*sway - cur.rx) * ease; cur.ry += (base[1] + ptr.x*.7*sway + Math.cos(T*.5)*.07*sway - cur.ry) * ease;
      S.rx = cur.rx + spin.x; S.ry = cur.ry + spin.y + (quiet ? 0 : Math.sin(kick * 2.1) * .9); S.rz = rz;
      const want = lin(inT ? GROUND[step][0] : at === 'how' ? '#B9C6FA' : '#F6C9B8'); cur.g = cur.g.map((v, i) => v + (want[i] - v) * ease); S.ground = cur.g;
      // 조각: 용수철
      for (let i = 0; i < 5; i++) {
        const a = (90 - 72*i) * Math.PI/180, act = inT && step === i, k = act ? .34 : inT ? .05 : 0, breathe = at === 'end' && !quiet ? .10 + .10*Math.sin(T*1.1) : 0;
        const beat = at === 'how' && !quiet ? .24 * Math.pow(Math.max(0, Math.cos((T*.55 - i) * TAU5)), 6) : 0;   // 다섯 성향이 차례로 나온다
        const goal = [Math.cos(a)*(k + breathe + beat), Math.sin(a)*(k + breathe + beat), act ? .45 : beat * 1.2, 0], ready = T > .15 + i*.11;
        if (ready) for (let j = 0; j < 4; j++) { if (quiet) off[i][j] = goal[j]; else { vel[i][j] += ((goal[j] - off[i][j]) * 46 - vel[i][j] * 9.5) * dt; off[i][j] += vel[i][j] * dt; } }
        const L = at === 'pick' ? code[i] : act ? demo[i] : 1;
        if (ready) { if (quiet) S.lv[i] = L; else { lvv[i] += ((L - S.lv[i]) * 120 - lvv[i] * 11) * dt; S.lv[i] += lvv[i] * dt; } }
        S.dim[i] += ((inT && !act ? .72 : 0) - S.dim[i]) * ease;
      }
      S.off = off; S.shadow += ((inT ? (step === 2 ? .5 : .34) : .30) - S.shadow) * ease; mk.draw();
    }
    wake = () => { if (live || !active() || document.hidden) return; live = true; last = performance.now(); requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', () => wake());
    cv.addEventListener('webglcontextlost', () => { cv.style.display = 'none'; flat(); });
    wake();
  }
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 900 }) : setTimeout(start, 60));
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
