import { SITE, ABOUT, PROJECTS } from './data.js';

const C = { bg: '#0A0A0A', bg2: '#141414', bg3: '#1E1E1E', line: '#333333', main: '#F5F5F5', text: '#F5F5F5', muted: '#8C8C8C', accent: '#A3A3A3' };
const AUTOPLAY_MS = 6000;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');

/* ---------- 作品示意圖（SVG） ---------- */
const svg = (inner) =>
  `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.line}" stroke-opacity=".45"/></pattern></defs>
    <rect width="800" height="500" fill="${C.bg}"/><rect width="800" height="500" fill="url(#g)"/>${inner}</svg>`;

const COVERS = {
  arena() {
    let s = `<circle cx="400" cy="250" r="215" fill="${C.bg2}" stroke="${C.line}" stroke-width="3"/>
      <circle cx="400" cy="250" r="150" fill="none" stroke="${C.line}" stroke-opacity=".7"/>
      <circle cx="400" cy="250" r="70" fill="none" stroke="${C.line}" stroke-opacity=".7"/>`;
    // 鎖鏈
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      pts.push([320 + t * 170, 270 - Math.sin(t * Math.PI) * 55 + t * -20]);
    }
    pts.forEach(([x, y], i) => {
      if (i === pts.length - 1) return;
      const [nx, ny] = pts[i + 1];
      const a = (Math.atan2(ny - y, nx - x) * 180) / Math.PI;
      s += `<ellipse cx="${(x + nx) / 2}" cy="${(y + ny) / 2}" rx="8" ry="${i % 2 ? 2.5 : 5}" transform="rotate(${a} ${(x + nx) / 2} ${(y + ny) / 2})" fill="none" stroke="${C.text}" stroke-width="2.5"/>`;
    });
    // 兩名角鬥士
    const glad = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="20" fill="${fill}"/><circle cx="${x}" cy="${y - 4}" r="9" fill="${C.bg}" opacity=".35"/>
      <rect x="${x + 16}" y="${y - 3}" width="34" height="6" fill="${C.muted}" transform="rotate(-30 ${x + 16} ${y})"/>`;
    s += glad(320, 270, C.text) + glad(490, 250, C.muted);
    // 野獸
    [[250, 170], [560, 330], [470, 140], [280, 360]].forEach(([x, y], i) => {
      s += `<rect x="${x - 22}" y="${y - 11}" width="44" height="22" rx="4" fill="#5C5C5C" transform="rotate(${i * 40 - 20} ${x} ${y})"/>`;
    });
    // 衝刺預警
    s += `<rect x="560" y="322" width="150" height="16" fill="#E5484D" opacity=".35" transform="rotate(200 560 330)"/>`;
    return svg(s);
  },
  office() {
    let s = '';
    // 三張桌子 + 貓
    const desks = [[120, 230], [330, 230], [540, 230], [225, 360], [435, 360]];
    desks.forEach(([x, y], i) => {
      const fur = i % 2 ? C.accent : C.main;
      s += `<rect x="${x}" y="${y + 48}" width="140" height="18" fill="${C.bg3}" stroke="${C.line}"/>
        <rect x="${x + 50}" y="${y + 10}" width="56" height="38" fill="${C.bg2}" stroke="${C.line}"/>
        <rect x="${x + 56}" y="${y + 16}" width="44" height="4" fill="${C.main}" opacity=".7"/>
        <rect x="${x + 56}" y="${y + 24}" width="30" height="4" fill="${C.muted}" opacity=".6"/>
        <rect x="${x + 56}" y="${y + 32}" width="36" height="4" fill="${C.muted}" opacity=".6"/>
        <rect x="${x + 6}" y="${y + 16}" width="36" height="32" fill="${fur}"/>
        <path d="M${x + 6} ${y + 16}l0-12 12 12zM${x + 42} ${y + 16}l0-12 -12 12z" fill="${fur}"/>
        <rect x="${x + 14}" y="${y + 26}" width="5" height="5" fill="${C.bg}"/><rect x="${x + 29}" y="${y + 26}" width="5" height="5" fill="${C.bg}"/>`;
    });
    // 經理白板
    s += `<rect x="300" y="60" width="200" height="110" fill="${C.bg2}" stroke="${C.main}" stroke-width="2"/>
      <text x="318" y="92" font-family="monospace" font-size="16" fill="${C.accent}">TODO</text>
      <rect x="318" y="106" width="12" height="12" fill="${C.main}"/><rect x="338" y="108" width="120" height="7" fill="${C.text}" opacity=".7"/>
      <rect x="318" y="128" width="12" height="12" fill="none" stroke="${C.main}"/><rect x="338" y="130" width="90" height="7" fill="${C.text}" opacity=".5"/>
      <rect x="318" y="150" width="12" height="12" fill="none" stroke="${C.main}"/><rect x="338" y="152" width="105" height="7" fill="${C.text}" opacity=".5"/>`;
    return svg(s);
  },
  cards() {
    let s = '';
    const cards = [
      { r: -24, c: C.main, t: '攻擊', n: '6' },
      { r: -8, c: C.accent, t: '格擋', n: '5' },
      { r: 8, c: '#737373', t: '技能', n: '+2' },
      { r: 24, c: C.main, t: '重擊', n: '12' },
    ];
    cards.forEach((k, i) => {
      s += `<g transform="translate(400 520) rotate(${k.r}) translate(-70 -330)">
        <rect width="140" height="200" rx="12" fill="${C.bg2}" stroke="${k.c}" stroke-width="2"/>
        <rect x="12" y="12" width="116" height="80" rx="6" fill="${k.c}" opacity=".18"/>
        <circle cx="70" cy="52" r="${18 + i * 2}" fill="${k.c}" opacity=".85"/>
        <text x="70" y="128" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="${C.text}">${k.t}</text>
        <text x="70" y="168" text-anchor="middle" font-family="monospace" font-size="26" fill="${k.c}">${k.n}</text>
        <circle cx="10" cy="10" r="16" fill="${C.bg}" stroke="${C.accent}" stroke-width="2"/>
        <text x="10" y="16" text-anchor="middle" font-family="monospace" font-size="16" fill="${C.accent}">1</text></g>`;
    });
    // 地圖節點
    const nodes = [[90, 80], [150, 140], [80, 200], [700, 90], [650, 160], [720, 220]];
    nodes.forEach(([x, y], i) => (s += `<circle cx="${x}" cy="${y}" r="9" fill="${i % 3 ? C.bg3 : C.accent}" stroke="${C.muted}"/>`));
    s += `<path d="M90 80L150 140L80 200M700 90L650 160L720 220" stroke="${C.muted}" stroke-dasharray="4 6" fill="none"/>`;
    return svg(s);
  },
  sudoku() {
    const given = '53..7....6..195....98....6.8...6...34..8.3..17...2...6.6....28....419..5....8..79';
    const size = 360, x0 = 220, y0 = 70, cell = size / 9;
    let s = `<rect x="${x0}" y="${y0}" width="${size}" height="${size}" fill="${C.bg2}"/>`;
    s += `<rect x="${x0 + cell * 4}" y="${y0}" width="${cell}" height="${size}" fill="${C.main}" opacity=".07"/>`;
    s += `<rect x="${x0}" y="${y0 + cell * 4}" width="${size}" height="${cell}" fill="${C.main}" opacity=".07"/>`;
    s += `<rect x="${x0 + cell * 4}" y="${y0 + cell * 4}" width="${cell}" height="${cell}" fill="${C.main}" opacity=".3"/>`;
    for (let i = 0; i <= 9; i++) {
      const w = i % 3 ? 1 : 2.5, col = i % 3 ? C.line : C.muted;
      s += `<line x1="${x0 + i * cell}" y1="${y0}" x2="${x0 + i * cell}" y2="${y0 + size}" stroke="${col}" stroke-width="${w}"/>`;
      s += `<line x1="${x0}" y1="${y0 + i * cell}" x2="${x0 + size}" y2="${y0 + i * cell}" stroke="${col}" stroke-width="${w}"/>`;
    }
    [...given].forEach((ch, i) => {
      if (ch === '.') return;
      const r = Math.floor(i / 9), c = i % 9;
      s += `<text x="${x0 + c * cell + cell / 2}" y="${y0 + r * cell + cell / 2 + 9}" text-anchor="middle" font-family="monospace" font-size="24" fill="${C.text}">${ch}</text>`;
    });
    s += `<text x="${x0 + 4 * cell + cell / 2}" y="${y0 + 4 * cell + cell / 2 + 9}" text-anchor="middle" font-family="monospace" font-size="24" fill="${C.main}" font-weight="700">5</text>`;
    s += `<text x="${x0 + cell / 2}" y="${y0 + 6 * cell + cell / 2 + 9}" text-anchor="middle" font-family="monospace" font-size="24" fill="#6B6B6B">4</text>`;
    return svg(s);
  },
  browser() {
    let s = `<rect x="110" y="60" width="580" height="380" rx="12" fill="${C.bg2}" stroke="${C.line}"/>
      <path d="M110 72a12 12 0 0 1 12-12h556a12 12 0 0 1 12 12v24H110z" fill="${C.bg3}"/>
      <circle cx="132" cy="78" r="6" fill="#6B6B6B"/><circle cx="152" cy="78" r="6" fill="${C.accent}"/><circle cx="172" cy="78" r="6" fill="${C.main}"/>
      <rect x="200" y="70" width="300" height="16" rx="8" fill="${C.bg}"/>
      <rect x="130" y="112" width="540" height="190" rx="6" fill="${C.main}" opacity=".16"/>
      <circle cx="560" cy="180" r="56" fill="${C.accent}" opacity=".75"/>
      <rect x="160" y="160" width="220" height="22" fill="${C.text}"/><rect x="160" y="194" width="150" height="10" fill="${C.muted}"/>
      <circle cx="380" cy="282" r="4" fill="${C.main}"/><circle cx="396" cy="282" r="4" fill="${C.line}"/><circle cx="412" cy="282" r="4" fill="${C.line}"/>`;
    [0, 1, 2].forEach((i) => {
      const x = 130 + i * 184;
      s += `<rect x="${x}" y="318" width="172" height="100" rx="6" fill="${C.bg3}"/><rect x="${x + 12}" y="396" width="${80 + i * 20}" height="8" fill="${C.muted}"/>`;
    });
    return svg(s);
  },
  budget() {
    const rows = [
      { t: '固定支出', w: 0.32, c: C.main },
      { t: '緊急備用金', w: 0.12, c: C.accent },
      { t: '儲蓄與投資', w: 0.24, c: '#737373' },
      { t: '生活費', w: 0.22, c: '#525252' },
      { t: '大額支出', w: 0.1, c: '#6B6B6B' },
    ];
    let s = `<text x="150" y="104" font-family="monospace" font-size="20" fill="${C.muted}">剩餘可花</text>
      <text x="650" y="108" text-anchor="end" font-family="monospace" font-size="34" font-weight="700" fill="${C.main}">NT$ 0</text>`;
    let x = 150;
    rows.forEach((r) => {
      const w = 500 * r.w;
      s += `<rect x="${x}" y="130" width="${w - 3}" height="26" fill="${r.c}"/>`;
      x += w;
    });
    rows.forEach((r, i) => {
      const y = 200 + i * 50;
      s += `<rect x="150" y="${y}" width="12" height="12" fill="${r.c}"/>
        <text x="176" y="${y + 12}" font-family="sans-serif" font-size="17" fill="${C.text}">${r.t}</text>
        <rect x="330" y="${y + 2}" width="${300 * r.w * 2.4}" height="8" rx="4" fill="${r.c}" opacity=".55"/>
        <text x="650" y="${y + 12}" text-anchor="end" font-family="monospace" font-size="16" fill="${C.muted}">${Math.round(r.w * 100)}%</text>`;
    });
    return svg(s);
  },
};
const cover = (p) => (COVERS[p.cover] || COVERS.browser)();

/* ---------- 共用內容 ---------- */
function fillStatic() {
  document.title = `${SITE.name} · 軟體工程師作品集`;
  $('#hero-name').textContent = SITE.name;
  $('#hero-role').textContent = SITE.role;
  $('#hero-intro').textContent = SITE.intro;
  $('#nav-gh').href = SITE.github;
  $('#year').textContent = new Date().getFullYear();
  $('#footer-name').textContent = SITE.name;

  $('#about-text').innerHTML = ABOUT.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
  $('#about-facts').innerHTML = ABOUT.facts.map((f) => `<dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd>`).join('');
  $('#skills').innerHTML = ABOUT.skills
    .map((g) => `<div class="skill"><h3>${esc(g.group)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)
    .join('');
  $('#contact-links').innerHTML =
    `<a class="btn primary" href="mailto:${esc(SITE.email)}">寄信給我</a>` +
    `<a class="btn" href="${esc(SITE.github)}" target="_blank" rel="noopener">GitHub @${esc(SITE.handle)} ↗</a>`;
}

/* ---------- 輪播 ---------- */
const carousel = {
  i: 0,
  timer: null,
  hovering: false,
  focused: false,

  init() {
    const track = $('#track');
    track.innerHTML = PROJECTS.map(
      (p, i) => `
      <a class="slide" href="#/work/${p.slug}" role="group" aria-roledescription="作品" aria-label="${i + 1} / ${PROJECTS.length}：${esc(p.title)}" draggable="false">
        <div class="slide-cover">${cover(p)}</div>
        <div class="slide-info">
          <p class="slide-no">${pad(i + 1)} — ${esc(p.year)} · ${esc(p.status)}</p>
          <h3 class="slide-title">${esc(p.title)}</h3>
          <p class="slide-tagline">${esc(p.tagline)}</p>
          <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <span class="more">查看詳細介紹 <span>→</span></span>
        </div>
      </a>`
    ).join('');
    $('#dots').innerHTML = PROJECTS.map(
      (p, i) => `<button class="dot" type="button" role="tab" aria-label="第 ${i + 1} 個：${esc(p.title)}" data-i="${i}"></button>`
    ).join('');
    $('#slide-total').textContent = pad(PROJECTS.length);

    $('#prev').addEventListener('click', () => this.go(this.i - 1, true));
    $('#next').addEventListener('click', () => this.go(this.i + 1, true));
    $('#dots').addEventListener('click', (e) => {
      const b = e.target.closest('.dot');
      if (b) this.go(+b.dataset.i, true);
    });

    const root = $('#carousel');
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(this.i - 1, true); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.go(this.i + 1, true); }
    });
    root.addEventListener('mouseenter', () => { this.hovering = true; this.sync(); });
    root.addEventListener('mouseleave', () => { this.hovering = false; this.sync(); });
    root.addEventListener('focusin', () => { this.focused = true; this.sync(); });
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) { this.focused = false; this.sync(); } });
    document.addEventListener('visibilitychange', () => this.sync());

    this.initDrag(track);
    this.go(0, false);
  },

  initDrag(track) {
    let startX = 0, startY = 0, dx = 0, dragging = false, moved = false, id = null;
    track.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      startX = e.clientX; startY = e.clientY; dx = 0; dragging = true; moved = false; id = e.pointerId;
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging || e.pointerId !== id) return;
      dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - startY)) {
        moved = true;
        track.classList.add('dragging');
        track.setPointerCapture(id);
      }
      if (moved) track.style.transform = `translateX(calc(${-this.i * 100}% + ${dx}px))`;
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('dragging');
      if (moved) {
        const w = track.clientWidth;
        if (dx < -w * 0.15) this.go(this.i + 1, true);
        else if (dx > w * 0.15) this.go(this.i - 1, true);
        else this.go(this.i, true);
      }
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    // 拖曳後不要當成點擊進入作品頁
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  },

  go(n, user) {
    const total = PROJECTS.length;
    this.i = (n + total) % total;
    $('#track').style.transform = `translateX(${-this.i * 100}%)`;
    document.querySelectorAll('.slide').forEach((s, k) => {
      const on = k === this.i;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      s.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('.dot').forEach((d, k) => d.setAttribute('aria-selected', k === this.i ? 'true' : 'false'));
    $('#slide-now').textContent = pad(this.i + 1);
    this.restart(user);
  },

  // 使用者操作後重新計時
  restart() {
    clearTimeout(this.timer);
    this.remaining = AUTOPLAY_MS;
    const bar = $('#progress-bar');
    bar.classList.remove('run');
    void bar.offsetWidth;
    if (!reduceMotion) bar.classList.add('run');
    this.started = performance.now();
    this.sync();
  },

  paused() {
    return reduceMotion || this.hovering || this.focused || document.hidden || !$('#view-detail').hidden;
  },

  sync() {
    const root = $('#carousel');
    clearTimeout(this.timer);
    if (this.paused()) {
      if (!root.classList.contains('paused') && this.started != null) {
        this.remaining = Math.max(0, this.remaining - (performance.now() - this.started));
      }
      root.classList.add('paused');
      return;
    }
    root.classList.remove('paused');
    this.started = performance.now();
    this.timer = setTimeout(() => this.go(this.i + 1, false), this.remaining);
  },
};

/* ---------- 詳細頁 ---------- */
function renderDetail(p) {
  const idx = PROJECTS.indexOf(p);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const list = (arr) => `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const links = p.links.length
    ? `<div class="contact-links">${p.links
        .map((l, k) => `<a class="btn${k === 0 ? ' primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
        .join('')}</div>`
    : `<p class="private">私有專案，原始碼不公開；歡迎來信詢問細節</p>`;

  $('#view-detail').innerHTML = `
    <a class="back" href="#/">← 回到作品</a>
    <header class="detail-head">
      <p class="slide-no">${pad(idx + 1)} / ${pad(PROJECTS.length)}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.tagline)}</p>
    </header>
    <dl class="meta">
      <div><dt>年份</dt><dd>${esc(p.year)}</dd></div>
      <div><dt>角色</dt><dd>${esc(p.role)}</dd></div>
      <div><dt>狀態</dt><dd>${esc(p.status)}</dd></div>
      <div><dt>技術</dt><dd>${esc(p.tags.slice(0, 2).join(' · '))}</dd></div>
    </dl>
    <div class="detail-cover">${cover(p)}</div>
    <div class="detail-body">
      <h2>01 / 概述</h2><div><p>${esc(p.summary)}</p></div>
      <h2>02 / 重點功能</h2><div>${list(p.features)}</div>
      <h2>03 / 技術亮點</h2><div>${list(p.highlights)}</div>
      <h2>04 / 使用技術</h2><div><ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <h2>05 / 連結</h2><div>${links}</div>
    </div>
    <nav class="pager" aria-label="其他作品">
      <a href="#/work/${prev.slug}"><small>← 上一個</small><strong>${esc(prev.title)}</strong></a>
      <a class="next" href="#/work/${next.slug}"><small>下一個 →</small><strong>${esc(next.title)}</strong></a>
    </nav>`;
  document.title = `${p.title} · ${SITE.name}`;
}

/* ---------- 路由 ---------- */
function route() {
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/work\/([\w-]+)/);
  const p = m && PROJECTS.find((x) => x.slug === m[1]);
  const home = $('#view-home'), detail = $('#view-detail');

  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.remove('active'));

  if (p) {
    home.hidden = true;
    detail.hidden = false;
    renderDetail(p);
    window.scrollTo({ top: 0, behavior: 'instant' });
    $('#main').focus({ preventScroll: true });
    document.querySelector('[data-nav="work"]').classList.add('active');
    carousel.go(PROJECTS.indexOf(p), false); // 回首頁時停在剛看的作品
    return;
  }

  const wasDetail = !detail.hidden;
  detail.hidden = true;
  home.hidden = false;
  document.title = `${SITE.name} · 軟體工程師作品集`;
  carousel.sync();

  if (hash === '#/about') {
    document.querySelector('[data-nav="about"]').classList.add('active');
    $('#about').scrollIntoView({ behavior: reduceMotion || wasDetail ? 'instant' : 'smooth' });
  } else {
    document.querySelector('[data-nav="work"]').classList.add('active');
    if (wasDetail) $('#work').scrollIntoView({ behavior: 'instant' });
    else if (hash === '#/') window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  }
}

fillStatic();
carousel.init();
window.addEventListener('hashchange', route);
route();
