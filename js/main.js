/* ==================================================================
   THIỆP CƯỚI — xử lý giao diện
   Nội dung được lấy từ js/config.js
   ================================================================== */
(() => {
  'use strict';

  const C = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const noAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  /* ---------- Biểu tượng SVG ---------- */
  const svg = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const ICON_COPY = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
  const DIVIDER = '<svg viewBox="0 0 240 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 12h90M144 12h90"/><circle cx="4" cy="12" r="1.8" fill="currentColor"/><circle cx="236" cy="12" r="1.8" fill="currentColor"/><path d="M102 12l3.5-3.5 3.5 3.5-3.5 3.5z" fill="currentColor"/><path d="M131 12l3.5-3.5 3.5 3.5-3.5 3.5z" fill="currentColor"/><path d="M120 3l9 9-9 9-9-9z"/><path d="M120 8l4 4-4 4-4-4z" fill="currentColor"/></svg>';

  /* Ảnh dự phòng khi link ảnh lỗi */
  const placeholder = (label = 'ẢNH CƯỚI') =>
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EEE2"/><stop offset="1" stop-color="#E4D2BC"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g)"/><rect x="30" y="30" width="740" height="940" fill="none" stroke="#B99A6B" stroke-opacity=".6"/><text x="400" y="540" text-anchor="middle" font-family="serif" font-size="170" fill="#B99A6B" fill-opacity=".55">囍</text><text x="400" y="660" text-anchor="middle" font-family="Georgia,serif" font-size="30" letter-spacing="8" fill="#86673F">${label}</text></svg>`
    );
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el.tagName === 'IMG' && !el.dataset.fb) {
      el.dataset.fb = '1';
      el.src = placeholder();
    }
  }, true);

  /* ---------- Ngày giờ (luôn theo giờ Việt Nam) ---------- */
  function parseVN(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?/.exec(s || '');
    if (!m) return null;
    const [y, mo, d, h, mi] = [+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0)];
    return {
      y, m: mo, d, h, mi,
      date: new Date(Date.UTC(y, mo - 1, d, h - 7, mi)),
      wd: new Date(Date.UTC(y, mo - 1, d)).getUTCDay(),
    };
  }
  const fmt = {
    dots: (t) => `${pad(t.d)} . ${pad(t.m)} . ${t.y}`,
    time: (t) => `${pad(t.h)}:${pad(t.mi)}`,
    weekday: (t) => WEEKDAYS[t.wd],
    day: (t) => pad(t.d),
    month: (t) => pad(t.m),
    year: (t) => String(t.y),
    lunar: (t) => (window.Lunar ? Lunar.lunarText(t.d, t.m, t.y) : ''),
  };

  const main = parseVN(C.date);
  C.mainEvent = C.events.find((e) => e.main) || C.events[C.events.length - 1] || {};
  C.ceremony = C.events.find((e) => e.ceremony) || C.mainEvent;   // lễ hiện ở trang báo tin

  /* ==================================================================
     ĐỔ DỮ LIỆU VÀO TRANG
     ================================================================== */
  function bindAll() {
    document.title = `${C.groom.name} & ${C.bride.name} — Thiệp Cưới`;
    $$('[data-bind]').forEach((el) => { el.textContent = get(C, el.dataset.bind) ?? ''; });
    $$('[data-date]').forEach((el) => {
      const t = (el.dataset.from && parseVN(get(C, el.dataset.from))) || main;
      if (t) el.textContent = fmt[el.dataset.date](t);
    });
    $$('[data-img]').forEach((img) => {
      img.src = get(C, img.dataset.img) || placeholder();
      const pos = img.dataset.pos && get(C, img.dataset.pos);
      if (pos) img.style.objectPosition = pos;
    });
    if (!C.mainEvent.welcome) $('#partyWelcome').remove();
    $$('.divider').forEach((el) => { el.innerHTML = DIVIDER; });

    const initial = (n) => (n.trim().split(/\s+/).pop() || '')[0] || '';
    $$('[data-monogram]').forEach((el) => { el.textContent = C.monogram || `${initial(C.groom.name)}&${initial(C.bride.name)}`; });

    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
  }

  /* ---------- Trình chiếu ảnh bìa ---------- */
  function heroSlides() {
    const wrap = $('#heroSlides');
    const imgs = (C.heroImages || []).filter(Boolean);
    if (!imgs.length) imgs.push(placeholder());
    const slides = imgs.map((src, i) => {
      const s = document.createElement('div');
      s.className = 'hero-slide' + (i === 0 ? ' active' : '');
      const probe = new Image();
      probe.onload = () => { s.style.backgroundImage = `url("${src}")`; };
      probe.onerror = () => { s.style.backgroundImage = `url("${placeholder('')}")`; };
      probe.src = src;
      wrap.appendChild(s);
      return s;
    });
    if (slides.length < 2 || reduceMotion) return;
    let i = 0;
    setInterval(() => {
      slides[i].classList.remove('active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('active');
    }, 6500);
  }

  /* ---------- Lịch tháng ---------- */
  function calendar() {
    const party = parseVN(C.mainEvent.start) || main;   // tim đánh dấu ngày tiệc
    if (!party) return;
    const { y, m, d } = party;
    const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; // Thứ Hai đứng đầu
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let html = `<div class="cal-title">Tháng ${m} <span>${y}</span></div><div class="cal-grid">`;
    html += ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => `<span class="wd">${w}</span>`).join('');
    for (let i = 0; i < first; i++) html += '<span></span>';
    for (let n = 1; n <= days; n++) html += `<span class="d${n === d ? ' wedding' : ''}">${n}</span>`;
    $('#calendar').innerHTML = html + '</div>';
  }

  /* ---------- Đếm ngược ---------- */
  function countdown() {
    if (!main) return;
    const els = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
    const set = (el, v) => {
      const txt = pad(v);
      if (el.textContent !== txt) {
        el.textContent = txt;
        el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
      }
    };
    const tick = () => {
      let diff = Math.max(0, main.date - Date.now());
      if (diff === 0) {
        $('#cdNote').textContent = 'Chúng mình đã chính thức về chung một nhà ♥';
        Object.values(els).forEach((el) => { el.textContent = '00'; });
        return false;
      }
      diff = Math.floor(diff / 1000);
      set(els.d, Math.floor(diff / 86400));
      set(els.h, Math.floor((diff % 86400) / 3600));
      set(els.m, Math.floor((diff % 3600) / 60));
      set(els.s, diff % 60);
      return true;
    };
    if (tick()) {
      const id = setInterval(() => { if (!tick()) clearInterval(id); }, 1000);
    }
  }

  /* ---------- Vòng quay ảnh 3D ---------- */
  function ring(items, openPhoto) {
    const root = $('#gallery');
    const stage = $('#ringStage');
    const n = items.length;
    if (!n) { $('#album').remove(); $('a[href="#album"]')?.remove(); return; }
    const STEP = 42;          // góc giữa hai ảnh (độ)
    const REACH = 2.2;        // số ảnh nhìn thấy mỗi bên
    stage.innerHTML = items.map((g, i) => `<button type="button" class="ring-card" data-i="${i}" aria-label="Ảnh ${i + 1}"><img alt="Ảnh cưới ${i + 1}" draggable="false"></button>`).join('');
    const cards = $$('.ring-card', stage);
    const imgs = cards.map((c) => $('img', c));
    let pos = 0, goal = 0, raf = 0, drag = null, moved = false, seen = false, hover = false, timer;

    const mod = (v) => ((v % n) + n) % n;
    const offset = (i, from = pos) => { let d = mod(i - from); if (d > n / 2) d -= n; return d; };
    const load = (i) => {
      if (imgs[i].src) return;
      const g = items[i];
      if (g.pos) imgs[i].style.objectPosition = g.pos;
      imgs[i].src = g.thumb || g.src;
    };
    const paint = () => {
      const R = cards[0].offsetWidth * 1.5;
      const front = mod(Math.round(pos));
      cards.forEach((c, i) => {
        const d = offset(i), ad = Math.abs(d);
        const show = ad < REACH;
        c.style.visibility = show ? 'visible' : 'hidden';
        c.tabIndex = i === front ? 0 : -1;
        if (seen && ad < REACH + 1.8) load(i);
        if (!show) return;
        c.style.transform = `translateZ(${-R}px) rotateY(${d * STEP}deg) translateZ(${R}px)`;
        c.style.opacity = Math.min(1, (REACH - ad) / 1.2);
        c.style.zIndex = 100 - Math.round(ad * 10);
        c.style.setProperty('--dim', Math.min(0.55, ad * 0.28));
      });
      $('#ringCount').textContent = `${front + 1} / ${n}`;
    };
    const run = () => {
      if (reduceMotion) pos = goal;
      pos += (goal - pos) * (drag ? 0.35 : 0.085);
      if (Math.abs(goal - pos) < 0.001) pos = goal;
      paint();
      raf = pos !== goal || drag ? requestAnimationFrame(run) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(run); };
    const go = (d) => { goal = Math.round(goal) + d; kick(); auto(); };
    const auto = () => {
      clearInterval(timer);
      if (reduceMotion || n < 2) return;
      timer = setInterval(() => {
        const busy = drag || hover || !seen || document.hidden || document.body.classList.contains('locked') || $('#lightbox').classList.contains('open');
        if (!busy) { goal = Math.round(goal) + 1; kick(); }
      }, 3200);
    };

    root.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      drag = { x: e.clientX, from: pos }; moved = false; goal = pos;
    });
    addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) { goal = drag.from - dx / (cards[0].offsetWidth * 0.75); kick(); }
    });
    const drop = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const start = Math.round(drag.from);
      drag = null;
      goal = Math.round(goal);
      if (e.type === 'pointerup' && moved && goal === start && Math.abs(dx) > 30) goal = start + (dx < 0 ? 1 : -1);   // vuốt ngắn cũng sang ảnh
      kick(); auto();
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
    stage.addEventListener('click', (e) => {
      const c = e.target.closest('.ring-card');
      if (!c || (moved && e.detail)) return;   // e.detail = 0: bấm bằng bàn phím
      const i = +c.dataset.i;
      const d = Math.round(offset(i, goal));
      if (d) go(d); else openPhoto(i);
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
    root.addEventListener('mouseenter', () => { hover = true; });
    root.addEventListener('mouseleave', () => { hover = false; });
    $('#ringPrev').onclick = () => go(-1);
    $('#ringNext').onclick = () => go(1);
    addEventListener('resize', kick);
    new IntersectionObserver((ents) => { seen = ents[ents.length - 1].isIntersecting; if (seen) kick(); }, { rootMargin: '1200px' }).observe($('#album'));
    paint();
    auto();
  }

  /* ---------- Album + Lightbox ---------- */
  function gallery() {
    const items = (C.gallery || []).map((g) => (typeof g === 'string' ? { src: g } : g));
    const lb = $('#lightbox');
    const img = $('img', lb);
    const count = $('.lb-count', lb);
    let cur = 0;
    const show = (i) => {
      cur = (i + items.length) % items.length;
      img.classList.add('swap');
      setTimeout(() => {
        img.onload = () => img.classList.remove('swap');
        img.src = items[cur].src.replace(/w=\d+/, 'w=2000');
        count.textContent = `${cur + 1} / ${items.length}`;
        if (img.complete) img.classList.remove('swap');
      }, 180);
    };
    const open = (i) => { show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };

    ring(items, open);
    $('.lb-close', lb).onclick = close;
    $('.lb-prev', lb).onclick = () => show(cur - 1);
    $('.lb-next', lb).onclick = () => show(cur + 1);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });

    if (C.video) {
      const v = $('#videoWrap');
      v.hidden = false;
      v.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(C.video)}?rel=0" title="Video cưới" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    }
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ---------- Mừng cưới: mã QR + số tài khoản ---------- */
  function copyText(text, label) {
    const ok = () => toast(`Đã sao chép ${label}`);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, () => fallback());
    } else fallback();
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch { toast(text); }
      ta.remove();
    }
  }
  function gifts() {
    const list = C.gifts || [];
    if (!list.length) { $('#gift').remove(); $('.fab-gift')?.remove(); $('a[href="#gift"]')?.remove(); return; }
    const memo = noAccent(`MUNG CUOI ${C.groom.name} ${C.bride.name}`).toUpperCase().slice(0, 50);
    $('#giftGrid').innerHTML = list.map((g) => {
      const acc = String(g.accountNo).replace(/\s/g, '');
      const qr = g.qr || `https://img.vietqr.io/image/${encodeURIComponent(g.bankId)}-${encodeURIComponent(acc)}-compact.png?accountName=${encodeURIComponent(noAccent(g.name))}&addInfo=${encodeURIComponent(memo)}`;
      return `
      <div class="gift-card">
        <h4>${esc(g.owner)}</h4>
        <div class="gift-qr"><img src="${esc(qr)}" alt="Mã QR chuyển khoản ${esc(g.owner)}" loading="lazy"></div>
        <p class="gift-bank">${esc(g.bank)}</p>
        <p class="gift-name">${esc(g.name)}</p>
        <p class="gift-acc">${esc(acc)}</p>
        <button type="button" class="copy-btn" data-copy="${esc(acc)}" aria-label="Sao chép số tài khoản ${esc(g.owner)}">${svg(ICON_COPY)}<span>Sao chép</span></button>
      </div>`;
    }).join('');
    $$('[data-copy]').forEach((b) => { b.onclick = () => copyText(b.dataset.copy, 'số tài khoản'); });
  }

  /* ==================================================================
     HIỆU ỨNG
     ================================================================== */
  function reveals() {
    const els = $$('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
  }

  function nav() {
    const bar = $('#nav');
    const toTop = $('#toTop');

    let ticking = false;
    const onScroll = () => {
      const y = scrollY;
      bar.classList.toggle('scrolled', y > innerHeight * 0.6);
      toTop.classList.toggle('show', y > innerHeight);
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
    onScroll();
    toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

    // Cuộn tới mục: các phần chưa dựng (content-visibility) có chiều cao ước lượng,
    // nên sau khi cuộn xong thì căn lại một lần cho đúng vị trí.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const target = document.getElementById(a.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      const go = (behavior) => {
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        scrollTo({ top: target.getBoundingClientRect().top + scrollY - pad, behavior });
      };
      go(reduceMotion ? 'auto' : 'smooth');
      let last = -1, tries = 0;
      const fix = () => {
        const top = Math.round(target.getBoundingClientRect().top);
        if (top === last || ++tries > 8) return; // đã đứng yên
        last = top;
        go('auto');
        setTimeout(fix, 250);
      };
      setTimeout(fix, reduceMotion ? 50 : 900);
    });

    $('#navToggle').onclick = () => {
      const open = bar.classList.toggle('menu-open');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    $$('#navLinks a').forEach((a) => {
      a.addEventListener('click', () => { bar.classList.remove('menu-open'); document.body.style.overflow = ''; });
    });

    const links = $$('#navLinks a');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((a) => { const s = $(a.getAttribute('href')); if (s) io.observe(s); });
  }

  /* ---------- Lá rơi, bụi vàng và trái tim bay ---------- */
  function petals() {
    if (reduceMotion) return;
    const cv = $('#petals');
    const ctx = cv.getContext('2d');
    const palette = [['#C9B08C', '#A98C66'], ['#B5A28C', '#8F7B66'], ['#D8BF93', '#BD9C68'], ['#A8937C', '#836C56']];
    let W, H, dpr, ps, running = true;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const make = (init) => ({
      x: Math.random() * W,
      y: init ? Math.random() * H : -20 - Math.random() * 60,
      r: 5 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.8,
      vx: -0.25 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      sw: Math.random() * Math.PI * 2,
      fl: Math.random() * Math.PI * 2,
      c: palette[(Math.random() * palette.length) | 0],
      a: 0.55 + Math.random() * 0.4,
    });
    resize();
    addEventListener('resize', resize);
    ps = Array.from({ length: W < 700 ? 14 : 26 }, () => make(true));

    /* Bụi vàng lấp lánh trôi lên nhẹ nhàng */
    const mote = (init) => ({
      x: Math.random() * W,
      y: init ? Math.random() * H : H + 10 + Math.random() * 40,
      r: 0.8 + Math.random() * 2.2,
      vy: -(0.12 + Math.random() * 0.3),
      sw: Math.random() * Math.PI * 2,
      ws: 0.006 + Math.random() * 0.012,
      tw: Math.random() * Math.PI * 2,
      ts: 0.015 + Math.random() * 0.03,
    });
    const ms = Array.from({ length: W < 700 ? 16 : 34 }, () => mote(true));

    /* Trái tim bay lên, đung đưa và đập nhẹ */
    const heartColors = [['#E7B9B0', '#C98B84'], ['#F0CFC4', '#D59E94'], ['#E3C39A', '#BF995F'], ['#D9A59B', '#B07468'], ['#F3DCD2', '#DDB1A5']];
    const heart = (init, x, y) => ({
      x: x ?? Math.random() * W,
      y: y ?? (init ? Math.random() * H : H + 20 + Math.random() * 80),
      s: x != null ? 4 + Math.random() * 6 : 5 + Math.random() * 9,
      vy: -(0.35 + Math.random() * 0.75),
      vx: x != null ? (Math.random() - 0.5) * 3.2 : 0,
      sw: Math.random() * Math.PI * 2,
      ws: 0.01 + Math.random() * 0.015,
      rot: (Math.random() - 0.5) * 0.5,
      beat: Math.random() * Math.PI * 2,
      c: heartColors[(Math.random() * heartColors.length) | 0],
      a: 0.5 + Math.random() * 0.4,
      life: x != null ? 1 : Infinity,
    });
    const hs = Array.from({ length: W < 700 ? 18 : 32 }, () => heart(true));
    const burst = [];   // tim bung ra khi chạm vào màn hình

    const drawHeart = (h, alpha) => {
      const k = h.s * (1 + 0.08 * Math.sin(h.beat));
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.rotate(h.rot + Math.sin(h.sw) * 0.25);
      ctx.globalAlpha = alpha;
      const g = ctx.createLinearGradient(0, -k, 0, k);
      g.addColorStop(0, h.c[0]); g.addColorStop(1, h.c[1]);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, k * 0.9);
      ctx.bezierCurveTo(-k * 1.35, 0, -k * 0.75, -k * 1.15, 0, -k * 0.4);
      ctx.bezierCurveTo(k * 0.75, -k * 1.15, k * 1.35, 0, 0, k * 0.9);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, .45)';   // vệt sáng nhỏ
      ctx.beginPath(); ctx.ellipse(-k * 0.42, -k * 0.38, k * 0.18, k * 0.11, -0.6, 0, 6.2832); ctx.fill();
      ctx.restore();
    };

    addEventListener('pointerdown', (e) => {
      for (let i = 0; i < 7; i++) burst.push(heart(false, e.clientX, e.clientY));
      if (burst.length > 60) burst.splice(0, burst.length - 60);
    }, { passive: true });

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (const m of ms) {
        m.y += m.vy; m.sw += m.ws; m.tw += m.ts;
        m.x += Math.sin(m.sw) * 0.35;
        if (m.y < -10) Object.assign(m, mote(false));
        const tw = 0.5 + 0.5 * Math.sin(m.tw);
        ctx.fillStyle = `rgba(226, 190, 128, ${0.12 * tw})`;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 3.2, 0, 6.2832); ctx.fill();
        ctx.fillStyle = `rgba(244, 218, 164, ${0.35 + 0.5 * tw})`;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.2832); ctx.fill();
      }
      for (const p of ps) {
        p.y += p.vy; p.sw += 0.012; p.fl += 0.025; p.rot += p.vr;
        p.x += p.vx + Math.sin(p.sw) * 0.5;
        if (p.y > H + 20 || p.x < -30 || p.x > W + 30) Object.assign(p, make(false));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, 0.35 + Math.abs(Math.cos(p.fl)) * 0.65);
        ctx.globalAlpha = p.a;
        const g = ctx.createLinearGradient(0, -p.r, 0, p.r);
        g.addColorStop(0, p.c[0]); g.addColorStop(1, p.c[1]);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -p.r * 1.25);
        ctx.quadraticCurveTo(p.r, 0, 0, p.r * 1.25);
        ctx.quadraticCurveTo(-p.r, 0, 0, -p.r * 1.25);
        ctx.fill();
        ctx.restore();
      }
      for (const h of hs) {
        h.y += h.vy; h.sw += h.ws; h.beat += 0.06;
        h.x += Math.sin(h.sw) * 0.45;
        if (h.y < -30) Object.assign(h, heart(false));
        const fade = Math.min(1, h.y / (H * 0.25));   // mờ dần khi lên gần đỉnh
        drawHeart(h, h.a * Math.max(0, fade));
      }
      for (let i = burst.length - 1; i >= 0; i--) {
        const h = burst[i];
        h.x += h.vx; h.y += h.vy * 2.2; h.vx *= 0.96; h.sw += h.ws; h.beat += 0.12;
        h.life -= 0.012;
        if (h.life <= 0) { burst.splice(i, 1); continue; }
        drawHeart(h, Math.min(1, h.life * 1.5) * 0.9);
      }
      requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(draw);
    });
    requestAnimationFrame(draw);
  }

  /* ---------- Nhạc nền ---------- */
  const audio = $('#bgm');
  const musicBtn = $('#musicBtn');
  let wantMusic = false;
  function setupMusic() {
    if (!C.music) return;
    audio.src = C.music;
    audio.volume = 0.6;
    musicBtn.hidden = false;
    audio.addEventListener('error', () => { musicBtn.hidden = true; });
    // Ẩn nút nhạc nếu chưa có file nhạc
    fetch(C.music, { method: 'HEAD' })
      .then((r) => { if (!r.ok) musicBtn.hidden = true; })
      .catch(() => { /* mở bằng file:// — bỏ qua */ });
    audio.addEventListener('play', () => musicBtn.classList.add('playing'));
    audio.addEventListener('pause', () => musicBtn.classList.remove('playing'));
    musicBtn.onclick = () => {
      wantMusic = audio.paused;
      if (audio.paused) playMusic(); else audio.pause();
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) audio.pause();
      else if (wantMusic) playMusic();
    });
  }
  function playMusic() {
    if (!C.music) return;
    wantMusic = true;
    audio.play().catch((err) => {
      if (err && err.name !== 'NotAllowedError') { musicBtn.hidden = true; return; }
      // Trình duyệt chặn tự phát nhạc → phát ngay lần đầu khách chạm / bấm / gõ phím
      const evs = ['pointerdown', 'touchend', 'keydown', 'click'];
      const resume = () => {
        evs.forEach((t) => removeEventListener(t, resume, true));
        if (wantMusic && audio.paused) audio.play().catch(() => {});
      };
      evs.forEach((t) => addEventListener(t, resume, { capture: true, passive: true }));
    });
  }

  /* ---------- Màn mở thiệp ---------- */
  function opener() {
    const screen = $('#opener');
    const rest = $$('body > :not(#opener):not(script)');
    history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    rest.forEach((el) => { el.inert = true; });
    petals();
    $('#opBtn').addEventListener('click', () => {
      screen.classList.add('open');
      playMusic();
      const t = reduceMotion ? 0 : 1500;
      setTimeout(() => {
        screen.classList.add('hide');
        document.body.classList.remove('locked');
        document.body.classList.add('opened');
        rest.forEach((el) => { el.inert = false; });
      }, t);
      setTimeout(() => screen.remove(), t + 1100);
    }, { once: true });
  }

  /* ==================================================================
     KHỞI CHẠY
     ================================================================== */
  bindAll();
  heroSlides();
  calendar();
  countdown();
  gallery();
  gifts();
  setupMusic();
  nav();
  reveals();
  opener();
})();
