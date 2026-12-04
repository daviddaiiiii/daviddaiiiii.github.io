(() => {
  const root = document.querySelector('.footprints');
  if (!root || !window.footprintLand) return;
  const stage = root.querySelector('.fp-stage');
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const symbols = {};
  const filters = root.querySelector('.fp-filters');
  for (const b of filters.querySelectorAll('[data-filter]:not([data-filter="all"])')) {
    symbols[b.dataset.filter] = b.querySelector('svg');
  }
  const detail = root.querySelector('.fp-detail');
  const directory = root.querySelector('.fp-directory');
  const pins = stage.querySelector('.fp-pins');
  const deg = Math.PI / 180;
  const xyz = (lon, lat) => {
    const c = Math.cos(lat * deg);
    return [c * Math.cos(lon * deg), c * Math.sin(lon * deg), Math.sin(lat * deg)];
  };
  const raw = atob(window.footprintLand);
  const land = [];
  const read = i => (raw.charCodeAt(i) + 256 * raw.charCodeAt(i + 1) - 18000) / 100;
  for (let i = 0; i < raw.length; i += 4) land.push(xyz(read(i), read(i + 2)));
  const circles = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    circles.push(Array.from({length: 121}, (_, i) => xyz(i * 3, lat)));
  }
  for (let lon = 0; lon < 360; lon += 30) {
    circles.push(Array.from({length: 61}, (_, i) => xyz(lon, i * 3 - 90)));
  }

  let lng = 15, lat = 43, w = 0, h = 0, scale = 1;
  let selected = null, filter = 'all', scheduled = 0, flight = 0, pointer = null;
  const wrap = x => ((x + 180) % 360 + 360) % 360 - 180;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  const marker = (kind, label) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fp-icon';
    b.dataset.kind = kind;
    b.title = label;
    b.setAttribute('aria-label', label);
    b.append(symbols[kind].cloneNode(true));
    return b;
  };
  const locations = [...directory.querySelectorAll('[data-location]')].map(row => {
    const {kind, lat, lon} = row.dataset;
    const name = row.querySelector('.fp-name').textContent;
    const note = row.querySelector('small').textContent;
    const link = row.querySelector('a');
    const item = {kind, lat: +lat, lon: +lon, name, note, link, position: xyz(+lon, +lat)};
    const pin = marker(kind, name);
    pin.classList.add('fp-pin');
    pin.tabIndex = -1; // Each pin has a keyboard-accessible equivalent in the directory.
    pin.hidden = true;
    pins.append(pin);
    const rowButton = marker(kind, name);
    rowButton.classList.add('fp-row');
    rowButton.setAttribute('aria-pressed', 'false');
    rowButton.append(document.createTextNode(name));
    row.replaceChildren(rowButton);
    rowButton.addEventListener('click', () => select(item));
    pin.addEventListener('click', () => select(item));
    return Object.assign(item, {pin, rowButton});
  });
  // The equivalent directory buttons are tabbable; pins also work with pointer and AT.
  pins.removeAttribute('aria-hidden');

  function fly(toLng, toLat) {
    cancelAnimationFrame(flight);
    const fromLng = lng, fromLat = lat, delta = wrap(toLng - lng);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lng = wrap(toLng); lat = toLat; queue(); return;
    }
    const t0 = performance.now();
    const animate = now => {
      const t = clamp((now - t0) / 590, 0, 1);
      const eased = t * t * (3 - 2 * t);
      lng = wrap(fromLng + delta * eased);
      lat = fromLat + (toLat - fromLat) * eased;
      queue();
      if (t < 1) flight = requestAnimationFrame(animate);
    };
    flight = requestAnimationFrame(animate);
  }

  function select(item) {
    selected = item;
    for (const p of locations) {
      p.rowButton.setAttribute('aria-pressed', String(p === item));
      p.pin.classList.toggle('is-selected', p === item);
    }
    const title = document.createElement('strong');
    title.textContent = item.name;
    const note = document.createElement('small');
    note.textContent = item.note;
    detail.replaceChildren(title, note);
    if (item.link) detail.append(item.link.cloneNode(true));
    detail.hidden = false;
    fly(item.lon, item.lat);
  }

  filters.addEventListener('click', e => {
    const b = e.target.closest('button[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
    for (const t of filters.querySelectorAll('button')) t.setAttribute('aria-pressed', String(t === b));
    for (const g of directory.querySelectorAll('[data-group]')) g.hidden = filter !== 'all' && g.dataset.group !== filter;
    directory.scrollTop = 0;
    if (selected && filter !== 'all' && selected.kind !== filter) {
      selected.rowButton.setAttribute('aria-pressed', 'false');
      selected.pin.classList.remove('is-selected');
      selected = null; detail.hidden = true;
    }
    if (filter === 'talk' && !selected) fly(13, 43);
    queue();
  });
  for (const b of stage.querySelectorAll('button[data-view]')) {
    b.addEventListener('click', () => fly(...b.dataset.view.split(',').map(Number)));
  }

  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    cancelAnimationFrame(flight);
    pointer = {id: e.pointerId, x: e.clientX, y: e.clientY, lng, lat};
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove', e => {
    if (!pointer || pointer.id !== e.pointerId) return;
    lng = wrap(pointer.lng - (e.clientX - pointer.x) * 140 / w);
    lat = clamp(pointer.lat + (e.clientY - pointer.y) * 125 / h, -85, 85);
    queue();
  });
  canvas.addEventListener('lostpointercapture', () => {
    pointer = null; canvas.classList.remove('is-dragging');
  });
  canvas.addEventListener('keydown', e => {
    const dir = {ArrowLeft: [-12,0], ArrowRight: [12,0], ArrowUp: [0,12], ArrowDown: [0,-12]}[e.key];
    if (!dir) return;
    e.preventDefault();
    cancelAnimationFrame(flight);
    lng = wrap(lng + dir[0]); lat = clamp(lat + dir[1], -85, 85);
    queue();
  });

  function queue() {
    if (!scheduled) scheduled = requestAnimationFrame(draw);
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    w = box.width; h = box.height;
    scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    queue();
  }
  function draw() {
    scheduled = 0;
    if (!w || !h) return;
    const x0 = w / 2, y0 = h / 2, r = Math.min(w, h) * .415;
    const a = lng * deg, b = lat * deg;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const project = ([x,y,z]) => {
      const u = x * ca + y * sa;
      return [x0 + r * (-x * sa + y * ca), y0 - r * (z * cb - u * sb), u * cb + z * sb];
    };
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const sphere = ctx.createRadialGradient(x0-r*.25,y0-r*.33,r*.04,x0,y0,r);
    sphere.addColorStop(0,'#4d4185');
    sphere.addColorStop(.74,'#2f2b5f');
    sphere.addColorStop(1,'#192346');
    ctx.fillStyle = sphere;
    ctx.beginPath(); ctx.arc(x0,y0,r,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#9a8bcd'; ctx.lineWidth = 1; ctx.stroke();
    ctx.lineWidth = .5;
    ctx.strokeStyle = 'rgba(178,161,223,.24)';
    ctx.beginPath();
    for (const line of circles) {
      let prev = false;
      for (const point of line) {
        const [x,y,z] = project(point);
        if (z >= 0) prev ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
        prev = z >= 0;
      }
    }
    ctx.stroke();

    // Batches keep the redraw light on touch screens. Depth controls brightness and dot size.
    const layers = [[], [], []];
    for (const point of land) {
      const [x,y,z] = project(point);
      if (z > .025) layers[Math.min(2,Math.floor(z * 3))].push([x,y]);
    }
    layers.forEach((points, i) => {
      const d = Math.max(.6,r * (.0036 + i * .0017));
      ctx.fillStyle = ['#817bc2','#b393de','#e8aed6'][i];
      ctx.beginPath();
      for (const [x,y] of points) ctx.rect(x-d/2,y-d/2,d,d);
      ctx.fill();
    });

    const placed = [];
    const ordered = [...locations].sort((a,b) => rank(b) - rank(a));
    function rank(p) { return p === selected ? 4 : p.kind === 'talk' ? 3 : p.kind === 'home' ? 2 : 1; }
    for (const p of ordered) {
      const [x,y,z] = project(p.position);
      p.pin.hidden = z < .13 || (filter !== 'all' && filter !== p.kind);
      if (p.pin.hidden) continue;
      let xy = null;
      // Offset dense groups but retain a leader back to their true position.
      for (const d of [0,23,43,59]) {
        for (let i = 0; i < (d ? 8 : 1); i++) {
          const theta = i * Math.PI/4;
          const u = x + d*Math.cos(theta), v = y + d*Math.sin(theta);
          if (u < 15 || w-u < 15 || v < 16 || h-v < 16 || placed.some(([px,py]) => Math.hypot(px-u,py-v) < 22)) continue;
          xy = [u,v]; break;
        }
        if (xy) break;
      }
      if (!xy) { p.pin.hidden = true; continue; }
      const [u,v] = xy;
      placed.push(xy);
      if (Math.hypot(u-x,v-y) > 1) {
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(u,v); ctx.lineWidth = .65;
        ctx.strokeStyle = 'rgba(239,221,251,.65)'; ctx.stroke();
      }
      p.pin.style.left = u + 'px'; p.pin.style.top = v + 'px';
    }
  }

  stage.hidden = false; filters.hidden = false;
  root.classList.add('has-globe');
  if (typeof ResizeObserver === 'function') new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);
  resize();
})();
