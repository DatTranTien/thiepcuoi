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

  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* bỏ qua */ }
    },
  };

  /* ---------- Biểu tượng SVG ---------- */
  const svg = (inner, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;
  const HEART = '<path fill="currentColor" stroke="none" d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 5 6.8 5c2 0 3.6 1.1 5.2 3 1.6-1.9 3.2-3 5.2-3 3.5 0 5.6 3.6 4.3 6.8C19.5 16.4 12 21 12 21z"/>';
  const ICONS = {
    tray: '<path d="M4 11h16v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M3 8.5C3 7.7 3.7 7 4.5 7h15c.8 0 1.5.7 1.5 1.5V11H3z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="M7 15.5h3.5M13.5 15.5H17"/><circle cx="12" cy="15.5" r="1.5"/>',
    lantern: '<path d="M12 1.5v2.5M9 4.5h6M9 19.5h6M12 20v2.5"/><ellipse cx="12" cy="12" rx="6.5" ry="7"/><path d="M12 5c-2.6 2-2.6 12 0 14M12 5c2.6 2 2.6 12 0 14"/>',
    incense: '<path d="M4 20.5h16"/><path d="M6.5 20.5v-3h11v3"/><path d="M8 17.5c0-2 1.8-3.2 4-3.2s4 1.2 4 3.2"/><path d="M9.5 14.5V7M12 14.3V5M14.5 14.5V7"/><path d="M9.5 5.2c-.6-.8.6-1.4 0-2.4M12 3.2c-.6-.8.6-1.4 0-2.4M14.5 5.2c-.6-.8.6-1.4 0-2.4"/>',
    rings: '<circle cx="9" cy="14.5" r="5.5"/><circle cx="15" cy="14.5" r="5.5"/><path d="M7.6 6 9 3.8 10.4 6 9 7.6z"/>',
    cheers: '<path d="M4.5 3h6l-.6 6.2a2.4 2.4 0 0 1-4.8 0z"/><path d="M7.5 11.6V20M5 20h5"/><path d="M13.5 3h6l-.6 6.2a2.4 2.4 0 0 1-4.8 0z"/><path d="M16.5 11.6V20M14 20h5"/><path d="M12 1v1.5M10.2 1.8l.6.8M13.8 1.8l-.6.8"/>',
  };
  const ICON_PIN = '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
  const ICON_CAL = '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>';
  const ICON_COPY = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>';
  const DIVIDER = '<svg viewBox="0 0 240 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 12h90M144 12h90"/><circle cx="4" cy="12" r="1.8" fill="currentColor"/><circle cx="236" cy="12" r="1.8" fill="currentColor"/><path d="M102 12l3.5-3.5 3.5 3.5-3.5 3.5z" fill="currentColor"/><path d="M131 12l3.5-3.5 3.5 3.5-3.5 3.5z" fill="currentColor"/><path d="M120 3l9 9-9 9-9-9z"/><path d="M120 8l4 4-4 4-4-4z" fill="currentColor"/></svg>';

  /* Ảnh dự phòng khi link ảnh lỗi */
  const placeholder = (label = 'ẢNH CƯỚI') =>
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EEE2"/><stop offset="1" stop-color="#EBD3C9"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g)"/><rect x="30" y="30" width="740" height="940" fill="none" stroke="#C6A15B" stroke-opacity=".6"/><text x="400" y="540" text-anchor="middle" font-family="serif" font-size="170" fill="#C6A15B" fill-opacity=".55">囍</text><text x="400" y="660" text-anchor="middle" font-family="Georgia,serif" font-size="30" letter-spacing="8" fill="#96733A">${label}</text></svg>`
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
    slash: (t) => `${pad(t.d)}/${pad(t.m)}/${t.y}`,
    time: (t) => `${pad(t.h)}:${pad(t.mi)}`,
    hourText: (t) => `${t.h} giờ ${pad(t.mi)}`,
    weekday: (t) => WEEKDAYS[t.wd],
    day: (t) => pad(t.d),
    month: (t) => pad(t.m),
    year: (t) => String(t.y),
    lunar: (t) => (window.Lunar ? Lunar.lunarText(t.d, t.m, t.y) : ''),
  };
  const gcalStamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  const main = parseVN(C.date);
  C.mainEvent = C.events.find((e) => e.main) || C.events[C.events.length - 1] || {};

  /* ==================================================================
     ĐỔ DỮ LIỆU VÀO TRANG
     ================================================================== */
  function bindAll() {
    document.title = `${C.groom.name} & ${C.bride.name} — Thiệp Cưới`;
    $$('[data-bind]').forEach((el) => { el.textContent = get(C, el.dataset.bind) ?? ''; });
    $$('[data-bind-html]').forEach((el) => { el.innerHTML = get(C, el.dataset.bindHtml) ?? ''; });
    $$('[data-date]').forEach((el) => { if (main) el.textContent = fmt[el.dataset.date](main); });
    $$('[data-date-of]').forEach((el) => {
      const t = parseVN(get(C, el.dataset.dateOf));
      if (t) el.textContent = fmt.slash(t); else el.closest('p')?.remove();
    });
    $$('[data-img]').forEach((img) => {
      img.src = get(C, img.dataset.img) || placeholder();
      const pos = img.dataset.pos && get(C, img.dataset.pos);
      if (pos) img.style.objectPosition = pos;
    });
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
    if (!main) return;
    const { y, m, d } = main;
    const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; // Thứ Hai đứng đầu
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let html = `<div class="cal-title">Tháng ${m}</div><div class="cal-year">${y}</div><div class="cal-grid">`;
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

  /* ---------- Chuyện tình ---------- */
  function story() {
    $('#timeline').innerHTML = (C.story || []).map((s, i) => `
      <div class="tl-item">
        <div class="tl-media ${i % 2 ? 'reveal-right' : 'reveal-left'}">
          <div class="tl-photo"><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy"></div>
        </div>
        <div class="tl-dot reveal-zoom">${svg(HEART)}</div>
        <div class="tl-body reveal">
          <span class="tl-date">${esc(s.date)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
        </div>
      </div>`).join('');
  }

  /* ---------- Các nghi lễ ---------- */
  const mapsLink = (addr) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`;
  function events() {
    const list = [...(C.events || [])].sort((a, b) => (parseVN(a.start)?.date || 0) - (parseVN(b.start)?.date || 0));
    $('#eventGrid').innerHTML = list.map((e, i) => {
      const t = parseVN(e.start);
      const end = parseVN(e.end) || (t && { date: new Date(t.date.getTime() + 2 * 3600e3) });
      const gcal = t ? 'https://calendar.google.com/calendar/render?action=TEMPLATE'
        + `&text=${encodeURIComponent(`${e.title} — ${C.groom.name} & ${C.bride.name}`)}`
        + `&dates=${gcalStamp(t.date)}/${gcalStamp(end.date)}`
        + `&details=${encodeURIComponent(e.desc || '')}`
        + `&location=${encodeURIComponent(`${e.place}, ${e.address}`)}` : '#';
      return `
      <article class="event-card${e.main ? ' main' : ''} reveal" style="--d:${i * 0.12}s">
        <div class="ev-icon">${svg(ICONS[e.icon] || ICONS.rings)}</div>
        <span class="ev-side">${esc(e.side)}</span>
        <h3 class="ev-title">${esc(e.title)}</h3>
        ${t ? `<div class="ev-time">${fmt.time(t)}</div>
        <div class="ev-date">${fmt.weekday(t)}, ${fmt.slash(t)}</div>
        <div class="ev-lunar">(${fmt.lunar(t)})</div>` : ''}
        <div class="ev-sep"></div>
        <div class="ev-place">${esc(e.place)}</div>
        <div class="ev-addr">${esc(e.address)}</div>
        ${e.desc ? `<p class="ev-desc">${esc(e.desc)}</p>` : ''}
        <div class="ev-actions">
          <a class="btn btn-line" href="${mapsLink(e.address)}" target="_blank" rel="noopener">${svg(ICON_PIN, 'width="14" height="14"')} Chỉ đường</a>
          <a class="btn btn-line" href="${gcal}" target="_blank" rel="noopener">${svg(ICON_CAL, 'width="14" height="14"')} Lưu lịch</a>
        </div>
      </article>`;
    }).join('');

    const dc = C.dressCode;
    if (dc && dc.colors?.length) {
      $('#swatches').innerHTML = dc.colors.map((c) => `<span style="background:${esc(c)}" title="${esc(c)}"></span>`).join('');
    } else {
      $('#dresscode').remove();
    }
  }

  /* ---------- Album + Lightbox ---------- */
  function gallery() {
    const items = (C.gallery || []).map((g) => (typeof g === 'string' ? { src: g } : g));
    $('#gallery').innerHTML = items.map((g, i) => `
      <div class="g-item ${esc(g.size || '')} reveal" style="--d:${(i % 4) * 0.08}s" data-i="${i}" role="button" tabindex="0" aria-label="Xem ảnh ${i + 1}">
        <img src="${esc(g.src)}" alt="Ảnh cưới ${i + 1}" loading="lazy">
      </div>`).join('');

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

    $('#gallery').addEventListener('click', (e) => {
      const it = e.target.closest('.g-item');
      if (it) open(+it.dataset.i);
    });
    $('#gallery').addEventListener('keydown', (e) => {
      const it = e.target.closest('.g-item');
      if (it && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+it.dataset.i); }
    });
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

  /* ---------- Bản đồ ---------- */
  function maps() {
    const groups = [];
    (C.events || []).forEach((e) => {
      let g = groups.find((x) => x.address === e.address);
      if (!g) groups.push((g = { address: e.address, place: e.place, titles: [], main: false }));
      g.titles.push(e.title);
      if (e.main) g.main = true;
    });
    if (!groups.length) { $('#map').remove(); return; }
    const frame = $('#mapFrame');
    const info = $('#mapInfo');
    const tabs = $('#mapTabs');
    const select = (i) => {
      const g = groups[i];
      frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(g.address)}&z=16&hl=vi&output=embed`;
      info.innerHTML = `<div><b>${esc(g.place)}</b><span>${esc(g.address)}</span></div>
        <a class="btn btn-red" href="${mapsLink(g.address)}" target="_blank" rel="noopener">${svg(ICON_PIN, 'width="16" height="16"')} Mở Google Maps</a>`;
      $$('button', tabs).forEach((b, j) => b.classList.toggle('active', j === i));
      // Trên điện thoại các tab cuộn ngang: đưa tab đang chọn vào giữa (không cuộn cả trang)
      const btn = $$('button', tabs)[i];
      tabs.scrollTo({ left: btn.offsetLeft - (tabs.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
    };
    tabs.innerHTML = groups.map((g) => `<button type="button">${esc(g.titles.join(' · '))}</button>`).join('');
    $$('button', tabs).forEach((b, i) => { b.onclick = () => select(i); });
    if (groups.length < 2) tabs.hidden = true;
    const start = Math.max(0, groups.findIndex((g) => g.main));
    // Chỉ tải bản đồ khi khách cuộn tới gần
    new IntersectionObserver((ents, ob) => {
      if (ents[0].isIntersecting) { select(start); ob.disconnect(); }
    }, { rootMargin: '400px' }).observe($('#map'));
  }

  /* ---------- Gửi dữ liệu lên Google Sheets (nếu cấu hình) ---------- */
  async function send(data) {
    if (!C.endpoint) return;
    try {
      await fetch(C.endpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) });
    } catch { /* mạng lỗi — dữ liệu vẫn lưu cục bộ */ }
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

  /* ---------- Lời chúc ---------- */
  let wishes = [];
  const wishTime = (iso) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d)) return '';
    const v = new Date(d.getTime() + 7 * 3600e3);
    return `${pad(v.getUTCDate())}/${pad(v.getUTCMonth() + 1)}/${v.getUTCFullYear()} · ${pad(v.getUTCHours())}:${pad(v.getUTCMinutes())}`;
  };
  function renderWishes() {
    $('#wishCount').textContent = wishes.length;
    $('#wishList').innerHTML = wishes.map((w) => `
      <div class="wish">
        <div class="wish-avatar">${esc((w.name.trim().split(/\s+/).pop() || '?')[0].toUpperCase())}</div>
        <div><b>${esc(w.name)}</b><p>${esc(w.message)}</p>${w.time ? `<time>${wishTime(w.time)}</time>` : ''}</div>
      </div>`).join('');
  }
  function addWish(w, sendIt = true) {
    const local = store.get('wedding-wishes', []);
    local.unshift(w);
    store.set('wedding-wishes', local.slice(0, 50));
    wishes.unshift(w);
    renderWishes();
    $('#wishList').scrollTop = 0;
    if (sendIt) send({ type: 'wish', ...w });
  }
  function wishBook() {
    const seed = C.wishesSeed || [];
    wishes = [...store.get('wedding-wishes', []), ...seed];
    renderWishes();

    if (C.endpoint) {
      fetch(`${C.endpoint}${C.endpoint.includes('?') ? '&' : '?'}action=wishes`)
        .then((r) => r.json())
        .then((list) => {
          if (Array.isArray(list)) {
            wishes = [...list.filter((w) => w && w.name && w.message), ...seed];
            renderWishes();
          }
        })
        .catch(() => { /* giữ danh sách cục bộ */ });
    }

    const form = $('#wishForm');
    const chips = ['Trăm năm hạnh phúc', 'Đầu bạc răng long', 'Sớm sinh quý tử', 'Mãi yêu nhau như ngày đầu', 'Thuận vợ thuận chồng'];
    $('#wishChips').innerHTML = chips.map((c) => `<button type="button">${c}</button>`).join('');
    $$('#wishChips button').forEach((b) => {
      b.onclick = () => {
        const ta = form.message;
        ta.value = (ta.value.trim() ? ta.value.trim().replace(/[.!]?$/, ', ') + b.textContent.toLowerCase() : b.textContent) + '!';
        ta.focus();
      };
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      ['name', 'message'].forEach((k) => {
        const el = form[k];
        const bad = !el.value.trim();
        el.classList.toggle('invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) { toast('Bạn điền tên và lời chúc giúp chúng mình nhé ♥'); return; }
      addWish({ name: form.name.value.trim(), message: form.message.value.trim(), time: new Date().toISOString() });
      form.message.value = '';
      toast('Cảm ơn lời chúc của bạn ♥');
    });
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
    $('#giftGrid').innerHTML = list.map((g, i) => {
      const acc = String(g.accountNo).replace(/\s/g, '');
      const qr = g.qr || `https://img.vietqr.io/image/${encodeURIComponent(g.bankId)}-${encodeURIComponent(acc)}-compact.png?accountName=${encodeURIComponent(noAccent(g.name))}&addInfo=${encodeURIComponent(memo)}`;
      return `
      <div class="gift-card reveal" style="--d:${i * 0.15}s">
        <div class="gift-head"><span>Mừng cưới</span><h3>${esc(g.owner)}</h3></div>
        <div class="gift-qr"><img src="${esc(qr)}" alt="Mã QR chuyển khoản ${esc(g.owner)}" loading="lazy"></div>
        <div class="gift-body">
          <div class="gift-bank">${esc(g.bank)}</div>
          <div class="gift-name">${esc(g.name)}</div>
          <div class="gift-acc"><span>${esc(acc.replace(/(\d{4})(?=\d)/g, '$1 '))}</span>
            <button type="button" class="copy-btn" data-copy="${esc(acc)}" aria-label="Sao chép số tài khoản">${svg(ICON_COPY)}</button>
          </div>
        </div>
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
    const thanksBg = $('#thanksBg');
    thanksBg.style.backgroundImage = `url("${C.footerImage || C.heroImages?.[0] || ''}")`;

    let ticking = false;
    const onScroll = () => {
      const y = scrollY;
      bar.classList.toggle('scrolled', y > innerHeight * 0.6);
      toTop.classList.toggle('show', y > innerHeight);
      const r = thanksBg.parentElement.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0 && !reduceMotion) {
        thanksBg.style.transform = `translateY(${(r.top / innerHeight) * -40}px)`;
      }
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

  /* ---------- Cánh hoa rơi ---------- */
  function petals() {
    if (reduceMotion) return;
    const cv = $('#petals');
    const ctx = cv.getContext('2d');
    const palette = [['#F8CFD1', '#EBA3A9'], ['#FCE6E3', '#F1BDBE'], ['#F6D9CB', '#E7A898'], ['#FFF5F0', '#F2CFC8'], ['#F3E0B5', '#D9B46E']];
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

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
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
        ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r * 0.95, -p.r * 0.7, p.r * 0.75, p.r * 0.75, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.75, p.r * 0.75, -p.r * 0.95, -p.r * 0.7, 0, -p.r);
        ctx.fill();
        ctx.restore();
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

  /* ---------- Mở phong bì ---------- */
  function envelope() {
    const screen = $('#envelopeScreen');
    const env = $('#envelope');
    history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    let opened = false;
    const open = () => {
      if (opened) return;
      opened = true;
      screen.classList.add('opening');
      env.classList.add('open');
      playMusic();
      setTimeout(() => {
        screen.classList.add('hide');
        document.body.classList.remove('locked');
        document.body.classList.add('opened');
        petals();
      }, 2000);
      setTimeout(() => screen.remove(), 3300);
    };
    // Tự mở thiệp sau ~1 giây (vừa đủ để phong bì hiện lên + vệt sáng lướt qua).
    // Nếu font tải chậm thì chờ thêm tối đa 0.6s để tên hiển thị đẹp. Chạm vào phong bì → mở ngay.
    env.addEventListener('click', open);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([wait(reduceMotion ? 300 : 1000), Promise.race([fontsReady, wait(1600)])]).then(open);
  }

  /* ==================================================================
     KHỞI CHẠY
     ================================================================== */
  bindAll();
  heroSlides();
  calendar();
  countdown();
  story();
  events();
  gallery();
  maps();
  wishBook();
  gifts();
  setupMusic();
  nav();
  reveals();
  envelope();
})();
