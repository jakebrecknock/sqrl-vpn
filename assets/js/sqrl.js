// SQrL site interactions. Everything here is an enhancement: the site works without it.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const root = document.documentElement;

  // ---------- Colour themes ----------
  // The starting theme is set in hooks/head-end.html before the page draws.
  const THEMES = {
    daylight: { scheme: 'light', bar: '#f2f3ef', label: 'Daylight' },
    night: { scheme: 'dark', bar: '#101215', label: 'Night' },
    terminal: { scheme: 'dark', bar: '#060906', label: 'Terminal' },
    blueprint: { scheme: 'dark', bar: '#0f3460', label: 'Blueprint' },
  };
  const order = Object.keys(THEMES);
  const current = () => (THEMES[root.dataset.sqrlTheme] ? root.dataset.sqrlTheme : 'daylight');
  const pickers = $$('.sqrl-themes');
  const showTheme = () => {
    const t = current();
    pickers.forEach((p) => {
      p.hidden = false;
      $$('.sqrl-swatch', p).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.theme === t)));
      const name = $('.sqrl-themes__name', p);
      if (name) name.textContent = THEMES[t].label.toLowerCase();
    });
  };
  let fadeTimer;
  const setTheme = (t) => {
    if (!THEMES[t]) return;
    if (!reduceMotion) {
      root.classList.add('sqrl-theme-fade');
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => root.classList.remove('sqrl-theme-fade'), 450);
    }
    root.dataset.sqrlTheme = t;
    root.setAttribute('data-bs-theme', THEMES[t].scheme);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEMES[t].bar);
    try { localStorage.setItem('sqrl-theme', t); } catch (e) { /* private mode: just don't remember */ }
    showTheme();
  };
  pickers.forEach((p) => p.addEventListener('click', (e) => {
    const b = e.target.closest('.sqrl-swatch');
    if (b) setTheme(b.dataset.theme);
  }));
  showTheme();

  // ---------- Hero: "who can see what" switch ----------
  const hero = $('.sqrl-hero');
  const demo = $('[data-sqrl-demo]');
  if (hero && demo) {
    const sw = $('[data-sqrl-switch]', demo);
    const fields = $$('[data-off][data-on]', hero);
    const glyphs = 'abcdef0123456789';
    const scramble = (el, target) => {
      if (reduceMotion || !el.hasAttribute('data-scramble') && target.length < 4) { el.textContent = target; return; }
      const from = el.textContent;
      const len = Math.max(from.length, target.length);
      const t0 = performance.now();
      const dur = 420;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const fixed = Math.floor(k * len);
        let s = '';
        for (let i = 0; i < len; i += 1) {
          if (i < fixed) s += target[i] || '';
          else if (i < target.length) s += target[i] === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0];
        }
        el.textContent = s;
        if (k < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
    };
    let on = false;
    let touched = false;
    const set = (v) => {
      on = v;
      sw.setAttribute('aria-checked', String(on));
      hero.classList.toggle('is-on', on);
      fields.forEach((el) => scramble(el, on ? el.dataset.on : el.dataset.off));
    };
    sw.addEventListener('click', () => { touched = true; set(!on); });
    // Show the idea once on arrival: after a moment the switch flips itself on.
    if (!reduceMotion) {
      setTimeout(() => {
        if (!touched && window.scrollY < 200 && document.visibilityState === 'visible') set(true);
      }, 1600);
    }
  }

  // ---------- Homepage route rail ("traceroute") ----------
  const hops = $$('[data-hop]');
  if (hops.length > 1) {
    const rail = document.createElement('nav');
    rail.className = 'sqrl-rail';
    rail.setAttribute('aria-label', 'Sections on this page');
    rail.innerHTML = '<p class="sqrl-rail__cmd">traceroute sqrl</p><ol></ol>';
    const ol = $('ol', rail);
    const packet = document.createElement('span');
    packet.className = 'sqrl-rail__packet';
    packet.setAttribute('aria-hidden', 'true');
    ol.appendChild(packet);
    const links = hops.map((h) => {
      const target = h.id || ($('h2[id]', h) || {}).id || '';
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${target}`;
      a.innerHTML = '<span class="n"></span><span class="name"></span>';
      $('.n', a).textContent = h.dataset.hop;
      $('.name', a).textContent = h.dataset.hopName || '';
      li.appendChild(a);
      ol.appendChild(li);
      return a;
    });
    document.body.appendChild(rail);
    let ticking = false;
    const update = () => {
      ticking = false;
      const mid = window.innerHeight * 0.4;
      let idx = 0;
      hops.forEach((h, i) => { if (h.getBoundingClientRect().top <= mid) idx = i; });
      links.forEach((a, i) => {
        a.classList.toggle('is-active', i === idx);
        a.classList.toggle('is-passed', i < idx);
        if (i === idx) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
      // the line fills from the first hop down to where the reader is
      const first = links[0].getBoundingClientRect();
      const cur = links[idx].getBoundingClientRect();
      const top = ol.getBoundingClientRect().top;
      packet.style.top = `${first.top + first.height / 2 - top}px`;
      packet.style.height = `${cur.top - first.top}px`;
      rail.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.35);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  // ---------- Server map demo ----------
  $$('[data-sqrl-map]').forEach((map) => {
    const pins = $$('.sqrl-pin', map);
    const rows = $$('.sqrl-city', map);
    const canvas = $('.sqrl-map__canvas', map);
    const tunnel = $('.sqrl-map__tunnel', map);
    const state = $('.sqrl-map__state', map);
    const detail = $('.sqrl-map__detail', map);
    const fastestBtn = $('[data-sqrl-fastest]', map);
    const offBtn = $('[data-sqrl-disconnect]', map);
    const idleText = detail.textContent;
    const yx = Number(map.dataset.youX);
    const yy = Number(map.dataset.youY);
    const tierName = { fastest: 'Fastest', fast: 'Fast', slow: 'Slow', slowest: 'Slowest' };
    const flag = (cc) => String.fromCodePoint(...cc.split('').map((c) => 127397 + c.charCodeAt(0)));

    // Keep the tunnel line about 2.5px thick whatever size the map is drawn at.
    const sizeLine = () => {
      const w = canvas.clientWidth || 360;
      tunnel.style.strokeWidth = String((2.5 * 360) / w);
    };
    sizeLine();
    window.addEventListener('resize', sizeLine, { passive: true });

    const mark = (i) => {
      pins.forEach((p) => p.classList.toggle('is-active', p.dataset.i === i));
      rows.forEach((r) => {
        const isOn = r.dataset.i === i;
        r.classList.toggle('is-active', isOn);
        r.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      });
    };
    const connect = (pin) => {
      mark(pin.dataset.i);
      map.classList.add('is-connected');
      map.dataset.tier = pin.dataset.tier;
      const x = Number(pin.dataset.x);
      const y = Number(pin.dataset.y);
      const cx = (yx + x) / 2;
      const cy = Math.max(3, Math.min(yy, y) - Math.max(12, Math.abs(x - yx) * 0.18));
      sizeLine();
      tunnel.setAttribute('d', `M${yx} ${yy} Q${cx} ${cy} ${x} ${y}`);
      tunnel.classList.remove('is-drawn');
      void tunnel.getBoundingClientRect();
      tunnel.classList.add('is-drawn');
      state.textContent = 'Protected';
      detail.textContent = '';
      const strong = document.createElement('b');
      strong.textContent = `${flag(pin.dataset.cc)} ${pin.dataset.city}`;
      const t = document.createElement('span');
      t.className = `sqrl-tier-text sqrl-tier-text--${pin.dataset.tier}`;
      t.textContent = tierName[pin.dataset.tier];
      detail.append(strong, ` · ${pin.dataset.ms} ms · `, t);
      offBtn.hidden = false;
    };
    const disconnect = () => {
      mark(null);
      map.classList.remove('is-connected');
      delete map.dataset.tier;
      tunnel.classList.remove('is-drawn');
      tunnel.setAttribute('d', '');
      state.textContent = 'Not connected';
      detail.textContent = idleText;
      offBtn.hidden = true;
    };
    const pinFor = (el) => pins.find((p) => p.dataset.i === el.dataset.i);
    pins.forEach((p) => p.addEventListener('click', () => connect(p)));
    rows.forEach((r) => {
      r.addEventListener('click', () => connect(pinFor(r)));
      // pointing at a city in the list lights up its pin on the map
      const hover = (isOn) => () => pinFor(r).classList.toggle('is-hover', isOn);
      r.addEventListener('pointerenter', hover(true));
      r.addEventListener('pointerleave', hover(false));
      r.addEventListener('focus', hover(true));
      r.addEventListener('blur', hover(false));
    });
    fastestBtn.addEventListener('click', () => {
      connect(pins.reduce((a, b) => (Number(b.dataset.ms) < Number(a.dataset.ms) ? b : a)));
    });
    offBtn.addEventListener('click', () => { disconnect(); fastestBtn.focus(); });
  });

  // ---------- Homepage competency table: filters ----------
  $$('[data-sqrl-ctable]').forEach((box) => {
    const filters = $('.sqrl-ctable__filters', box);
    const rows = $$('tbody tr', box);
    const empty = $('.sqrl-ctable__empty', box);
    const count = $('.sqrl-ctable__count', box);
    const text = $('[data-filter-text]', box);
    let cat = '';
    let level = '';
    filters.hidden = false;
    const apply = () => {
      const q = text.value.trim().toLowerCase();
      let shown = 0;
      rows.forEach((r) => {
        const ok = (!cat || r.dataset.cat === cat) && (!level || r.dataset.level === level) && (!q || r.dataset.name.includes(q));
        r.hidden = !ok;
        if (ok) shown += 1;
      });
      empty.hidden = shown > 0;
      count.textContent = `${shown} of ${rows.length} competencies`;
    };
    const group = (attr, setter) => {
      const btns = $$(`[${attr}]`, box);
      btns.forEach((b) => b.addEventListener('click', () => {
        btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        setter(b.getAttribute(attr));
        apply();
      }));
    };
    group('data-filter-cat', (v) => { cat = v; });
    group('data-filter-level', (v) => { level = v; });
    text.addEventListener('input', apply);
    apply();
  });

  // ---------- Tech page: architecture boxes open their tab ----------
  $$('.sqrl-arch__node[data-tab]').forEach((node) => {
    node.addEventListener('click', () => {
      const want = node.dataset.tab.toLowerCase();
      const tab = $$('.td-content .nav-tabs .nav-link').find((b) => b.textContent.trim().toLowerCase().startsWith(want));
      if (!tab) return;
      tab.click();
      tab.closest('.nav-tabs').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  });

  // ---------- Keyboard: ← → move between pages, / jumps to search, t changes theme ----------
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    // Tabs, menus and the map use the arrow keys themselves.
    if (t && t.closest && t.closest('[role="tab"], [role="tablist"], [role="menu"], .dropdown-menu, .popover, [data-sqrl-map]')) return;
    if (e.shiftKey && e.key !== '/') return;
    if (e.key === '/') {
      const s = $$('.td-search__input').find((i) => i.offsetParent !== null);
      if (s) { e.preventDefault(); s.focus(); }
    } else if (e.key === 't' || e.key === 'T') {
      setTheme(order[(order.indexOf(current()) + 1) % order.length]);
    } else if (e.key === 'ArrowLeft') {
      const p = $('[data-sqrl-prev]');
      if (p) window.location.href = p.href;
    } else if (e.key === 'ArrowRight') {
      const n = $('[data-sqrl-next]');
      if (n) window.location.href = n.href;
    }
  });
})();
