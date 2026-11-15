/* ==================================================================
   💌 Trang tỏ tình / cầu hôn — xử lý
   Nội dung lấy từ config.js
   ================================================================== */
(() => {
  'use strict';

  const P = window.PROPOSAL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = (s) => String(s ?? '').replace(/\{to\}/g, P.to).replace(/\{from\}/g, P.from);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vibrate = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch { /* bỏ qua */ } };
  const center = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  let toastTimer;
  const toast = (msg) => {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  };

  /* Ảnh dự phòng khi link ảnh lỗi */
  const fallbackImg = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd1de"/><stop offset="1" stop-color="#c9a7ff"/></linearGradient></defs><rect width="600" height="700" fill="url(#g)"/><text x="300" y="390" font-size="140" text-anchor="middle">💕</text></svg>'
  );
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el.tagName === 'IMG' && !el.dataset.fb) { el.dataset.fb = '1'; el.src = fallbackImg; }
  }, true);

  /* ---------- Gắn chữ từ config ---------- */
  $$('[data-t]').forEach((el) => {
    const k = el.dataset.t;
    el.textContent = k.startsWith('{') ? t(k) : t(P[k]);
  });
  $$('[data-initial]').forEach((el) => { el.dataset.initial = (t(el.dataset.initial).trim()[0] || '♥').toUpperCase(); });
  document.title = `💌 Có thư cho ${P.to}`;

  /* ==================================================================
     HIỆU ỨNG NỀN: sao lấp lánh, tim bay, pháo hoa, kim tuyến
     ================================================================== */
  const fx = (() => {
    const cv = $('#fx');
    const ctx = cv.getContext('2d');
    const stars = [];
    const parts = [];
    let W, H, running = true, lastAmbient = 0;
    const PINKS = ['#ff7aa2', '#ff9dbb', '#ffd1de', '#ff5c8d', '#f0cf86', '#fff1c1', '#c9a7ff'];
    const pick = (a) => a[(Math.random() * a.length) | 0];

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length) {
        for (let i = 0; i < 80; i++) {
          stars.push({ x: Math.random(), y: Math.random(), r: 0.4 + Math.random() * 1.3, p: Math.random() * 6.3, s: 0.01 + Math.random() * 0.03 });
        }
      }
    };
    resize();
    addEventListener('resize', resize);

    const heart = (s) => {
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.25);
      ctx.bezierCurveTo(0, -s * 0.5, -s * 0.5, -s * 0.5, -s * 0.5, -s * 0.25);
      ctx.bezierCurveTo(-s * 0.5, 0, 0, s * 0.2, 0, s * 0.5);
      ctx.bezierCurveTo(0, s * 0.2, s * 0.5, 0, s * 0.5, -s * 0.25);
      ctx.bezierCurveTo(s * 0.5, -s * 0.5, 0, -s * 0.5, 0, -s * 0.25);
      ctx.fill();
    };

    const add = (p) => { if (parts.length < 450) parts.push(p); };

    const api = {
      hearts(x, y, n = 16) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 4;
          add({ type: 'heart', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: 0.06, drag: 0.98, life: 70 + Math.random() * 30, age: 0, size: 10 + Math.random() * 12, c: pick(PINKS), rot: (Math.random() - 0.5) * 0.6 });
        }
      },
      firework(x, y) {
        const c1 = pick(PINKS), c2 = pick(PINKS);
        for (let i = 0; i < 56; i++) {
          const a = (i / 56) * Math.PI * 2, v = 2.5 + Math.random() * 2.8;
          add({ type: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.045, drag: 0.982, life: 60 + Math.random() * 30, age: 0, size: 2 + Math.random() * 1.6, c: i % 2 ? c1 : c2 });
        }
        add({ type: 'flash', x, y, life: 14, age: 0, size: 70 });
      },
      confetti(n = 140) {
        for (let i = 0; i < n; i++) {
          add({ type: 'confetti', x: Math.random() * W, y: -20 - Math.random() * H * 0.6, vx: (Math.random() - 0.5) * 1.5, vy: 2 + Math.random() * 3, g: 0.02, drag: 0.995, life: 400, age: 0, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, c: pick(PINKS), rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25 });
        }
      },
      async show() {
        api.confetti(160);
        for (let i = 0; i < 7; i++) {
          api.firework(W * (0.18 + Math.random() * 0.64), H * (0.12 + Math.random() * 0.35));
          if (i % 2 === 0) api.hearts(W / 2, H * 0.45, 10);
          await sleep(450 + Math.random() * 350);
        }
        api.confetti(80);
      },
    };

    const frame = (now) => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);

      for (const s of stars) {
        s.p += s.s;
        ctx.globalAlpha = 0.25 + Math.abs(Math.sin(s.p)) * 0.75;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 6.283); ctx.fill();
      }

      // Tim bay lơ lửng nhẹ nhàng ở nền
      if (!reduceMotion && now - lastAmbient > 1100) {
        lastAmbient = now;
        add({ type: 'ambient', x: Math.random() * W, y: H + 20, vx: 0, vy: -(0.5 + Math.random() * 0.6), g: 0, drag: 1, life: 900, age: 0, size: 10 + Math.random() * 14, c: pick(PINKS), sway: Math.random() * 6 });
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.age++;
        if (p.type !== 'flash') {
          p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
          p.x += p.vx; p.y += p.vy;
        }
        const k = 1 - p.age / p.life;
        if (k <= 0 || p.y > H + 60 || p.y < -H) { parts.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        if (p.type === 'heart') {
          ctx.globalAlpha = Math.min(1, k * 1.5); ctx.rotate(p.rot); ctx.fillStyle = p.c; heart(p.size);
        } else if (p.type === 'ambient') {
          p.sway += 0.02; ctx.translate(Math.sin(p.sway) * 12, 0);
          ctx.globalAlpha = 0.22 * Math.min(1, (H + 20 - p.y) / 120); ctx.fillStyle = p.c; heart(p.size);
        } else if (p.type === 'spark') {
          ctx.globalAlpha = k; ctx.fillStyle = p.c;
          ctx.shadowColor = p.c; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(0, 0, p.size * (0.4 + k * 0.6), 0, 6.283); ctx.fill();
        } else if (p.type === 'flash') {
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
          g.addColorStop(0, `rgba(255,240,220,${0.7 * k})`); g.addColorStop(1, 'rgba(255,240,220,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, p.size, 0, 6.283); ctx.fill();
        } else if (p.type === 'confetti') {
          p.rot += p.vr; ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.rot * 2));
          ctx.globalAlpha = 0.95; ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(frame);
    });
    requestAnimationFrame(frame);
    return api;
  })();

  /* ==================================================================
     NHẠC NỀN
     ================================================================== */
  const audio = $('#bgm');
  const musicBtn = $('#musicBtn');
  let wantMusic = true;
  if (P.music) {
    audio.src = P.music;
    audio.volume = 0.6;
    audio.autoplay = true;
    musicBtn.hidden = false;
    audio.addEventListener('play', () => musicBtn.classList.add('playing'));
    audio.addEventListener('pause', () => musicBtn.classList.remove('playing'));
    audio.addEventListener('error', () => { musicBtn.hidden = true; });

    // Cố gắng tự phát ngay lập tức khi vừa vào trang
    const tryAutoplay = () => {
      audio.play().then(() => {
        wantMusic = true;
      }).catch(() => {
        // Trình duyệt chặn autoplay khi chưa có tương tác
      });
    };
    tryAutoplay();
    window.addEventListener('DOMContentLoaded', tryAutoplay);
    window.addEventListener('load', tryAutoplay);
  }
  const startMusic = () => {
    if (!P.music) return;
    wantMusic = true;
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  };
  musicBtn.onclick = () => {
    if (audio.paused) { wantMusic = true; audio.play().catch(() => {}); } else { wantMusic = false; audio.pause(); }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) audio.pause(); else if (wantMusic) audio.play().catch(() => {});
  });
  // Kích hoạt phát nhạc ngay khi click/chạm vào bất kỳ điểm nào trên trang
  const triggerAudio = () => {
    if (!P.music) return;
    wantMusic = true;
    if (audio.paused) {
      audio.play().catch(() => {});
    }
  };
  ['click', 'pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, triggerAudio, true);
    window.addEventListener(evt, triggerAudio, true);
  });

  /* ==================================================================
     ĐIỀU HƯỚNG GIỮA CÁC CẢNH
     ================================================================== */
  const ORDER = ['lock', 'chat', 'quiz', 'memories', 'scratch', 'ask', 'yes'];
  const STEPS = ['chat', 'quiz', 'memories', 'scratch', 'ask'];
  const progress = $('#progress');
  progress.innerHTML = STEPS.map(() => '<i></i>').join('');
  let current = null;

  const hooks = {};
  const go = (name) => {
    current = name;
    $$('.scene').forEach((s) => {
      const on = s.dataset.scene === name;
      s.classList.toggle('active', on);
      if (on) s.scrollTop = 0;
    });
    const idx = STEPS.indexOf(name);
    progress.classList.toggle('off', idx < 0);
    $$('i', progress).forEach((seg, i) => seg.classList.toggle('done', i <= idx));
    if (hooks[name]) hooks[name]();
  };
  const next = () => go(ORDER[ORDER.indexOf(current) + 1]);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-next]')) next(); });

  /* ==================================================================
     1. KHOÁ MẬT MÃ
     ================================================================== */
  (() => {
    const pin = $('#pin');
    const msg = $('#pinMsg');
    const keypad = $('#keypad');
    $('#lockHint').textContent = P.passcode ? t(P.passHint) : 'Chỉ dành riêng cho em thôi nhé 🤫';

    if (!P.passcode) {
      pin.hidden = true; keypad.hidden = true; msg.hidden = true;
      const b = $('#openNoPin');
      b.hidden = false;
      b.onclick = () => { fx.hearts(...center(b), 18); setTimeout(() => go('chat'), 500); };
      return;
    }

    const len = String(P.passcode).length;
    pin.innerHTML = '<i></i>'.repeat(len);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'clear', '0', 'back'];
    keypad.innerHTML = keys.map((k) => {
      if (k === 'clear') return '<button class="fn" data-k="clear" aria-label="Xoá hết">♡</button>';
      if (k === 'back') return '<button class="fn" data-k="back" aria-label="Xoá">⌫</button>';
      return `<button data-k="${k}">${k}</button>`;
    }).join('');

    const WRONG = ['Sai mất rồi 🥺 thử lại nha', 'Hông phải đâu nè 😝', 'Gợi ý ở ngay bên trên đó 👆', 'Nghĩ kỹ lại xem nào 🤭'];
    let code = '', wrongCount = 0, busy = false;
    const render = () => $$('i', pin).forEach((d, i) => d.classList.toggle('on', i < code.length));
    const press = (k) => {
      startMusic();
      if (busy) return;
      vibrate(8);
      if (k === 'back') code = code.slice(0, -1);
      else if (k === 'clear') code = '';
      else if (code.length < len) code += k;
      msg.textContent = '';
      render();
      if (code.length === len) check();
    };
    const check = () => {
      busy = true;
      if (code === String(P.passcode)) {
        pin.classList.add('ok');
        msg.textContent = 'Đúng rồi! Mở thư nè… 💗';
        vibrate([20, 40, 20]);
        fx.hearts(...center(pin), 24);
        setTimeout(() => go('chat'), 900);
      } else {
        pin.classList.add('shake');
        vibrate([60, 40, 60]);
        msg.textContent = WRONG[wrongCount++ % WRONG.length];
        setTimeout(() => { pin.classList.remove('shake'); code = ''; render(); busy = false; }, 500);
      }
    };
    keypad.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });
    addEventListener('keydown', (e) => {
      if (current !== 'lock') return;
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('back');
    });
  })();

  /* ==================================================================
     2. TIN NHẮN
     ================================================================== */
  hooks.chat = (() => {
    let started = false;
    const box = $('#messages');
    const replies = $('#replies');
    const scroll = () => { box.scrollTop = box.scrollHeight; };
    const bubble = (text, who) => {
      const el = document.createElement('div');
      el.className = `bubble ${who}`;
      el.textContent = text;
      box.appendChild(el);
      scroll();
    };
    const type = async (text) => {
      const ty = document.createElement('div');
      ty.className = 'typing';
      ty.innerHTML = '<i></i><i></i><i></i>';
      box.appendChild(ty);
      scroll();
      await sleep(reduceMotion ? 300 : Math.min(2000, 700 + text.length * 28));
      ty.remove();
      bubble(text, 'them');
      vibrate(6);
      await sleep(380);
    };
    return async () => {
      if (started) return;
      started = true;
      await sleep(600);
      for (const m of P.chat) await type(t(m));
      replies.innerHTML = (P.chatReplies || ['💕']).map((r) => `<button class="btn btn-rose">${esc(t(r))}</button>`).join('');
      $$('button', replies).forEach((b, i) => {
        b.style.animationDelay = `${i * 0.1}s`;
        b.onclick = async () => {
          replies.innerHTML = '';
          bubble(b.textContent, 'me');
          await sleep(600);
          await type(t(P.chatAfter));
          await sleep(1400);
          next();
        };
      });
    };
  })();

  /* ==================================================================
     3. CÂU ĐỐ
     ================================================================== */
  hooks.quiz = (() => {
    const box = $('#quiz');
    let qi = 0, score = 0, locked = false;
    const render = () => {
      const q = P.quiz[qi];
      locked = false;
      box.innerHTML = `
        <p class="quiz-step">Câu ${qi + 1} / ${P.quiz.length}</p>
        <h2>${esc(t(q.q))}</h2>
        <div class="options">${q.options.map((o, i) => `
          <button class="option" style="animation-delay:${i * 0.08}s" data-i="${i}"><b>${'ABCDEF'[i]}</b><span>${esc(t(o))}</span></button>`).join('')}
        </div>
        <div id="qReply"></div>`;
      $$('.option', box).forEach((b) => { b.onclick = () => answer(+b.dataset.i, b); });
    };
    const answer = (i, btn) => {
      if (locked) return;
      locked = true;
      const q = P.quiz[qi];
      const ok = i === q.answer;
      if (ok) score++;
      $$('.option', box).forEach((b, j) => {
        b.disabled = true;
        b.classList.add(j === q.answer ? 'right' : j === i ? 'wrong' : 'dim');
      });
      vibrate(ok ? 20 : [30, 30, 30]);
      if (ok) fx.hearts(...center(btn), 14);
      const last = qi === P.quiz.length - 1;
      $('#qReply').innerHTML = `<p class="quiz-reply">${esc(t(ok ? q.right : q.wrong))}</p>
        <button class="btn btn-rose">${last ? 'Xem kết quả 🎉' : 'Câu tiếp theo →'}</button>`;
      $('#qReply .btn').onclick = () => { if (last) end(); else { qi++; render(); } };
      $('#qReply').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const end = () => {
      const perfect = score === P.quiz.length;
      const text = perfect && P.quizPerfect
        ? t(P.quizPerfect)
        : t(P.quizEnd).replace('{score}', score).replace('{total}', P.quiz.length);
      box.innerHTML = `<div style="font-size:56px;line-height:1">💯</div>
        <h2>${esc(text)}</h2>
        <button class="btn btn-rose" data-next>Tiếp tục 💕</button>`;
      fx.hearts(innerWidth / 2, innerHeight / 2, 26);
    };
    return () => { qi = 0; score = 0; render(); };
  })();

  /* ==================================================================
     4. KỶ NIỆM — chồng ảnh, chạm hoặc vuốt để lật
     ================================================================== */
  hooks.memories = (() => {
    const stack = $('#stack');
    const hint = $('#stackHint');
    const endBox = $('#memoriesEnd');
    let drag = null;

    const top = () => stack.lastElementChild;
    const fling = (card, dir) => {
      card.style.transition = 'transform .55s cubic-bezier(.3,.7,.3,1), opacity .55s';
      card.style.transform = `translate(${dir * innerWidth * 1.1}px, -60px) rotate(${dir * 35}deg)`;
      card.style.opacity = '0';
      vibrate(8);
      setTimeout(() => {
        card.remove();
        if (!stack.children.length) {
          hint.hidden = true;
          endBox.hidden = false;
          fx.hearts(innerWidth / 2, innerHeight * 0.4, 20);
        }
      }, 450);
    };

    stack.addEventListener('pointerdown', (e) => {
      const card = top();
      if (!card || !card.contains(e.target)) return;
      drag = { card, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      card.classList.add('dragging');
      card.setPointerCapture(e.pointerId);
    });
    stack.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y;
      drag.card.style.transform = `translate(${drag.dx}px, ${drag.dy}px) rotate(${drag.dx / 14}deg)`;
    });
    const release = () => {
      if (!drag) return;
      const { card, dx, dy } = drag;
      drag = null;
      card.classList.remove('dragging');
      if (Math.abs(dx) > 70) fling(card, Math.sign(dx));
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) fling(card, Math.random() < 0.5 ? -1 : 1); // chạm = lật
      else card.style.transform = ''; // về chỗ cũ
    };
    stack.addEventListener('pointerup', release);
    stack.addEventListener('pointercancel', release);

    return () => {
      endBox.hidden = true;
      hint.hidden = false;
      stack.innerHTML = '';
      [...P.memories].reverse().forEach((m, i) => {
        const el = document.createElement('div');
        el.className = 'polaroid';
        el.style.setProperty('--r', `${(i % 2 ? 1 : -1) * (2 + Math.random() * 5)}deg`);
        el.innerHTML = `<img src="${esc(m.img)}" alt="" draggable="false"><span>${esc(t(m.caption))}</span>`;
        stack.appendChild(el);
      });
    };
  })();

  /* ==================================================================
     5. CÀO THẺ
     ================================================================== */
  hooks.scratch = (() => {
    const wrap = $('#scratch');
    const cv = $('#scratchCanvas');
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    let drawing = false, last = null, moves = 0, done = false, dpr = 1;

    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const paint = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      const w = wrap.clientWidth, h = wrap.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#b88a3a'); g.addColorStop(0.35, '#f3d998'); g.addColorStop(0.6, '#d6ad5c'); g.addColorStop(1, '#a5772c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.35})`;
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 0.6 + Math.random() * 1.8, 0, 6.283); ctx.fill();
      }
      ctx.fillStyle = 'rgba(80, 50, 15, .75)';
      ctx.font = '500 17px "Be Vietnam Pro", system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✨ Cào ở đây nè ✨', w / 2, h / 2);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(36, w * 0.12);
    };
    const coverage = () => {
      const { data } = ctx.getImageData(0, 0, cv.width, cv.height);
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 40) { total++; if (data[i] < 128) clear++; }
      return clear / total;
    };
    const reveal = () => {
      if (done) return;
      done = true;
      cv.classList.add('cleared');
      vibrate([20, 50, 20]);
      fx.hearts(...center(wrap), 30);
      setTimeout(next, 2600);
    };
    const stroke = (p) => {
      ctx.beginPath();
      ctx.moveTo(...(last || p));
      ctx.lineTo(...p);
      ctx.stroke();
      last = p;
      if (++moves % 10 === 0 && coverage() > 0.5) reveal();
    };
    cv.addEventListener('pointerdown', (e) => { if (done) return; drawing = true; last = null; cv.setPointerCapture(e.pointerId); stroke(pos(e)); });
    cv.addEventListener('pointermove', (e) => { if (drawing && !done) stroke(pos(e)); });
    const stop = () => { drawing = false; last = null; if (!done && coverage() > 0.5) reveal(); };
    cv.addEventListener('pointerup', stop);
    cv.addEventListener('pointercancel', stop);

    return () => { done = false; moves = 0; cv.classList.remove('cleared'); requestAnimationFrame(paint); };
  })();

  /* ==================================================================
     6. CẦU HÔN — nút "Không" chạy trốn
     ================================================================== */
  const sayYes = () => {
    vibrate([80, 40, 80, 40, 200]);
    fx.hearts(...center($('#yesBtn')), 30);
    go('yes');
  };
  hooks.ask = (() => {
    const yes = $('#yesBtn');
    const no = $('#noBtn');
    const box = $('#ringbox');
    let count = 0;

    const dodge = (e) => {
      if (no.dataset.mode === 'yes') return;
      if (e) e.preventDefault();
      count++;
      vibrate(15);
      if (count >= P.noTexts.length) {
        // Hết đường lui: nút "Không" cũng thành "Đồng ý" 😝
        no.dataset.mode = 'yes';
        no.textContent = t(P.yes);
        no.className = 'btn btn-rose btn-no runaway';
        return;
      }
      no.textContent = t(P.noTexts[count]);
      yes.style.transform = `scale(${Math.min(1 + count * 0.13, 1.7)})`;

      const r = no.getBoundingClientRect();
      if (!no.classList.contains('runaway')) {
        no.style.left = `${r.left}px`; no.style.top = `${r.top}px`;
        no.classList.add('runaway');
        void no.offsetWidth;
      }
      const yr = yes.getBoundingClientRect();
      const m = 16, safeTop = 70, safeBottom = 30;
      let x, y, tries = 0;
      do {
        x = m + Math.random() * Math.max(0, innerWidth - r.width - m * 2);
        y = safeTop + Math.random() * Math.max(0, innerHeight - r.height - safeTop - safeBottom);
        tries++;
      } while (tries < 30 && (
        Math.hypot(x - r.left, y - r.top) < 110 ||
        (x < yr.right + 12 && x + r.width > yr.left - 12 && y < yr.bottom + 12 && y + r.height > yr.top - 12)
      ));
      no.style.left = `${x}px`; no.style.top = `${y}px`;
    };

    no.addEventListener('pointerdown', (e) => { if (no.dataset.mode !== 'yes') dodge(e); });
    no.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && no.dataset.mode !== 'yes') dodge(e); });
    no.addEventListener('click', (e) => { if (no.dataset.mode === 'yes') sayYes(); else dodge(e); });
    yes.addEventListener('click', sayYes);

    return () => {
      count = 0;
      delete no.dataset.mode;
      no.textContent = t(P.noTexts[0]);
      no.className = 'btn btn-ghost btn-no';
      no.style.left = ''; no.style.top = '';
      yes.style.transform = '';
      box.classList.remove('open');
      setTimeout(() => box.classList.add('open'), 500);
      setTimeout(() => fx.hearts(...center(box), 12), 1500);
    };
  })();

  /* ==================================================================
     7. ĂN MỪNG
     ================================================================== */
  hooks.yes = () => {
    const d = new Date();
    $('#yesTime').textContent = `Lúc ${pad(d.getHours())}:${pad(d.getMinutes())} · ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    try { localStorage.setItem('proposal-yes', d.toISOString()); } catch { /* bỏ qua */ }
    $('#noBtn').classList.remove('runaway');
    fx.show();
  };
  $('#replyBtn').onclick = async () => {
    const text = t(P.replyText);
    if (P.replyPhone) {
      const sep = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) ? '&' : '?';
      location.href = `sms:${P.replyPhone}${sep}body=${encodeURIComponent(text)}`;
      return;
    }
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch { /* người dùng huỷ */ return; }
    }
    try { await navigator.clipboard.writeText(text); toast('Đã chép lời nhắn — dán gửi anh nhé 💌'); } catch { toast(text); }
  };
  $('#replayBtn').onclick = () => {
    try { sessionStorage.setItem('proposal-unlocked', '1'); } catch { /* bỏ qua */ }
    location.reload();
  };

  /* ---------- Bắt đầu ---------- */
  let unlocked = false;
  try { unlocked = sessionStorage.getItem('proposal-unlocked') === '1'; sessionStorage.removeItem('proposal-unlocked'); } catch { /* bỏ qua */ }
  go(unlocked ? 'chat' : 'lock');
})();
