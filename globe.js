/* Interactive career globe. Draws on a canvas over the still globe, which stays as the fallback.
   Shapes: Natural Earth via world-atlas. Math: d3-geo. Team cities only. */
window.careerGlobe = async function ({ figure, stops, onPick, calm }) {
  const world = await (await fetch('world.json')).json();
  const land = topojson.feature(world, world.objects.land);
  const borders = topojson.mesh(world, world.objects.countries, (a, b) => a !== b);
  const grid = d3.geoGraticule().step([20, 20])();
  const legs = stops.slice(1).map((s, i) => ({ type: 'LineString', coordinates: [stops[i].geo, s.geo] }));
  const lastHop = d3.geoInterpolate(stops[stops.length - 2].geo, stops[stops.length - 1].geo);

  const cv = document.createElement('canvas'), c = cv.getContext('2d');
  cv.tabIndex = 0;
  cv.setAttribute('role', 'application');
  cv.setAttribute('aria-label', "Interactive globe of Deon's career. Drag or use the arrow keys to turn it, plus and minus to zoom. The list of career stops selects places.");
  figure.append(cv);
  figure.classList.add('live');

  const pr = d3.geoOrthographic().clipAngle(90).precision(0.6), path = d3.geoPath(pr, c);
  let size = 0, zoom = 1, rot = [30, -24], sel = stops.length - 1, spin = !calm, hold = 0, fly = null, drag = null, seen = true, dirty = true;

  const fit = () => {
    const w = figure.clientWidth, k = Math.min(devicePixelRatio || 1, 2);
    if (!w) return;
    size = w; cv.width = cv.height = Math.round(w * k); c.setTransform(k, 0, 0, k, 0, 0); dirty = true;
  };
  const facing = p => d3.geoDistance(p, [-rot[0], -rot[1]]) < Math.PI / 2 - 0.03;
  const dot = (p, r, fill) => { const [x, y] = pr(p); c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); return [x, y]; };

  const draw = t => {
    const m = size / 2, R = (m - 6) * zoom;
    pr.scale(R).translate([m, m]).rotate([rot[0], rot[1], 0]);
    c.clearRect(0, 0, size, size);
    const g = c.createRadialGradient(m - R * .3, m - R * .4, R * .1, m, m, R);
    g.addColorStop(0, '#33226a'); g.addColorStop(.6, '#17102E'); g.addColorStop(1, '#0B0816');
    const shape = (o, fill, line, w) => { c.beginPath(); path(o); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = w; c.stroke(); } };
    shape({ type: 'Sphere' }, g);
    shape(grid, null, '#435cd14d', .7);
    shape(land, '#713bb86b', '#B49AF5', 1);
    shape(borders, null, '#b49af559', .5);
    legs.forEach((l, i) => { const now = i === legs.length - 1; c.setLineDash(now ? [6, 6] : []); c.lineDashOffset = calm ? 0 : -t / 60; shape(l, null, now ? '#FF365B' : '#f5ede566', now ? 2.2 : 1.2); });
    c.setLineDash([]);
    if (!calm) { const p = lastHop((t / 5200) % 1); if (facing(p)) dot(p, 3.5, '#F5EDE5'); }
    stops.forEach((s, i) => {
      if (!facing(s.geo)) return;
      const [x, y] = dot(s.geo, s.now ? 8 : 5.5, s.now ? '#FF365B' : '#B49AF5');
      if (s.now && !calm) { const k = (t / 1800) % 1; c.beginPath(); c.arc(x, y, 8 + k * 16, 0, 7); c.strokeStyle = `rgba(255,54,91,${1 - k})`; c.lineWidth = 2; c.stroke(); }
      if (i === sel) {
        c.beginPath(); c.arc(x, y, 13, 0, 7); c.strokeStyle = '#F5EDE5'; c.lineWidth = 2.5; c.stroke();
        c.font = '600 18px "Barlow Condensed",sans-serif';
        const label = s.short, w = c.measureText(label).width + 16, right = x + 20 + w < size * .97, lx = right ? x + 20 : x - 20 - w;
        c.fillStyle = '#0B0816'; c.fillRect(lx, y - 14, w, 28); c.fillStyle = '#F5EDE5'; c.textBaseline = 'middle'; c.fillText(label, lx + 8, y + 1);
      }
    });
    shape({ type: 'Sphere' }, null, '#b49af5b3', 1.5);
  };

  let last = 0;
  const tick = t => {
    requestAnimationFrame(tick);
    if (!size || (!seen && !dirty)) { last = t; return; }
    const dt = Math.min(t - last, 60); last = t;
    if (fly) {
      const k = Math.min((t - fly.t) / fly.ms, 1), q = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      rot = [fly.a[0] + fly.d[0] * q, fly.a[1] + fly.d[1] * q]; dirty = true;
      if (k === 1) { fly = null; hold = t + 6000; }
    } else if (spin && !drag && t > hold) { rot[0] += dt * .009; rot[1] += (-20 - rot[1]) * dt * .0006; }
    if (dirty || !calm) { draw(t); dirty = false; }
  };

  const go = i => {
    sel = i; const [lon, lat] = stops[i].geo, turn = ((-lon - rot[0]) % 360 + 540) % 360 - 180, to = [turn, Math.max(-38, -lat) - rot[1]];
    if (calm) { rot = [rot[0] + to[0], rot[1] + to[1]]; dirty = true; } else fly = { a: [...rot], d: to, t: performance.now(), ms: 1100 };
  };
  const turnBy = (x, y) => { fly = null; rot = [rot[0] + x, Math.max(-75, Math.min(75, rot[1] + y))]; hold = performance.now() + 4000; dirty = true; };
  const zoomBy = f => { zoom = Math.max(1, Math.min(4, zoom * f)); hold = performance.now() + 6000; dirty = true; };
  const nearest = ev => {
    const b = cv.getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top; let best = -1, d = 24;
    stops.forEach((s, i) => { if (!facing(s.geo)) return; const p = pr(s.geo), q = Math.hypot(p[0] - x, p[1] - y); if (q < d) { d = q; best = i; } });
    return best;
  };

  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, far: 0 }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!drag) { cv.style.cursor = nearest(e) >= 0 ? 'pointer' : 'grab'; return; }
    const x = e.clientX - drag.x, y = e.clientY - drag.y; drag.far += Math.abs(x) + Math.abs(y); drag.x = e.clientX; drag.y = e.clientY;
    if (drag.far > 4) { cv.style.cursor = 'grabbing'; const k = 115 / size / zoom; turnBy(x * k, -y * k); }
  });
  cv.addEventListener('pointerup', e => { if (drag && drag.far <= 4) { const i = nearest(e); if (i >= 0) onPick(i); } drag = null; cv.style.cursor = 'grab'; });
  cv.addEventListener('pointercancel', () => { drag = null; });
  cv.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12); } }, { passive: false });
  cv.addEventListener('keydown', e => {
    const m = { ArrowLeft: [12, 0], ArrowRight: [-12, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
    if (m) turnBy(...m); else if (e.key === '+' || e.key === '=') zoomBy(1.3); else if (e.key === '-') zoomBy(1 / 1.3); else return;
    e.preventDefault();
  });

  const sizer = new ResizeObserver(fit); sizer.observe(figure); fit();
  const watcher = new IntersectionObserver(x => { seen = x[0].isIntersecting; }, { rootMargin: '100px' }); watcher.observe(figure);
  requestAnimationFrame(tick);
  return { go, zoomBy, spinning: () => spin, setSpin: on => { spin = on; hold = 0; }, state: () => ({ rot: [...rot], zoom, sel }) };
};
