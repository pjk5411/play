/* =========================================================
   과학 탐구 수업 · 뜰까 가라앉을까 (샘플 차시, jaeverse 과학 박재국)
   흐름: 질문 → 처음 생각(녹음) → 예상·실험 → 부딪힘 → 같은 크기의 물과 견주기
        → 개념(카드 하나 = 그림 한 부분) → 확인 → 한계(찰흙 배) → 써먹기 → 처음/지금 생각
   AI 없음. 별·코인은 finishGame 을 그대로 씀. 기록은 papa-play-float-v1 (녹음은 IndexedDB papa-play-float)
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-float-v1', GID = 'floatlab';

  /* ---------- 저장 ---------- */
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return Object.assign({ cur: null, done: [] }, d); } catch (e) { } return { cur: null, done: [] }; };
  let D = load();
  const save_ = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ id: 'f' + Date.now(), date: today_(), step: 0, first: {}, pred: {}, bal1: false, q4: false, water: {}, q5: false, concept: 0, check1: false, check2: false, clay: {}, apply: {}, now: {}, wonder: '', wrong: {}, review: 0 });

  /* ---------- 녹음 ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-float', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  function playRec(id) { recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); }); }

  /* =========================================================
     그림 (모두 SVG 벡터). 물건은 가운데가 (0,0)
     ========================================================= */
  let uid = 0;
  const OBJ = {
    log: {
      n: '커다란 통나무', w: 230, h: 130, area: 26000, floats: true, draft: .58,
      path: 'M-84-65 L85-65 C102-65 115-36 115 0 C115 36 102 65 85 65 L-84 65 C-101 65-115 36-115 0 C-115-36-101-65-84-65 Z',
      art(id) {
        return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a55"/><stop offset=".45" stop-color="#9a6537"/><stop offset="1" stop-color="#62391d"/></linearGradient></defs>
        <path d="${this.path}" fill="url(#${id}b)" stroke="#4a2a14" stroke-width="4"/>
        <g fill="none" stroke="#5c3418" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M-92-40 C-60-46-30-34 4-40 S46-44 62-38"/><path d="M-100-12 C-72-16-58-8-34-12"/><path d="M-10-14 C14-20 36-8 60-14"/><path d="M-96 18 C-66 12-40 24-6 18"/><path d="M14 22 C30 18 46 26 64 20"/><path d="M-78 44 C-46 40-12 50 22 44 S54 40 66 44"/></g>
        <path d="M-52-12 c10-12 30-10 34 2 c-10 12-28 10-34-2Z" fill="#6d4022" stroke="#4a2a14" stroke-width="2.5"/>
        <path d="M-78-55 C-40-61 20-57 70-57" fill="none" stroke="#e2b684" stroke-width="5" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="85" cy="0" rx="29" ry="63" fill="#e9c489" stroke="#4a2a14" stroke-width="5"/>
        <g fill="none" stroke="#b9854c" stroke-width="3"><ellipse cx="85" cy="1" rx="21" ry="47"/><ellipse cx="86" cy="2" rx="13" ry="30"/><ellipse cx="86" cy="3" rx="6" ry="13"/></g>
        <path d="M87 4 L100-30 M84 6 L72 38" stroke="#a5713c" stroke-width="2" stroke-linecap="round"/>`;
      }
    },
    ball: {
      n: '작은 쇠구슬', w: 48, h: 48, area: 1800, floats: false, speed: 210,
      path: 'M-24 0 C-24-13.3-13.3-24 0-24 C13.3-24 24-13.3 24 0 C24 13.3 13.3 24 0 24 C-13.3 24-24 13.3-24 0 Z',
      art(id) {
        return `<defs><radialGradient id="${id}s" cx=".34" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#d5dce4"/><stop offset=".6" stop-color="#8b96a5"/><stop offset=".9" stop-color="#4a5361"/><stop offset="1" stop-color="#687282"/></radialGradient></defs>
        <circle r="24" fill="url(#${id}s)" stroke="#3b434f" stroke-width="2"/><path d="M-15 12 C-6 20 8 20 16 12" fill="none" stroke="#c9d1dc" stroke-width="3" stroke-linecap="round" opacity=".65"/><ellipse cx="-9" cy="-11" rx="6" ry="4" transform="rotate(-35 -9 -11)" fill="#fff"/>`;
      }
    },
    stone: {
      n: '커다란 돌', w: 188, h: 126, area: 18500, floats: false, speed: 180,
      path: 'M-92 28 C-100-4-74-40-40-52 C-14-68 38-66 62-44 C90-32 100 6 86 38 C72 62 30 64-8 62 C-46 66-84 58-92 28 Z',
      art(id) {
        return `<defs><linearGradient id="${id}r" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#c3c7cc"/><stop offset=".5" stop-color="#8e949b"/><stop offset="1" stop-color="#585e66"/></linearGradient></defs>
        <path d="${this.path}" fill="url(#${id}r)" stroke="#454a51" stroke-width="4"/>
        <path d="M-40-52 C-24-28-30-6-58 8 L-92 28 M-30-22 C-4-30 26-20 40 2 C50 18 70 22 86 38 M40 2 C30 24 8 34-10 62" fill="none" stroke="#5d636b" stroke-width="3" stroke-linejoin="round" opacity=".7"/>
        <path d="M-62-24 C-44-44-14-56 18-56" fill="none" stroke="#e6e9ec" stroke-width="6" stroke-linecap="round" opacity=".6"/>
        <g fill="#e9ecef" opacity=".7"><circle cx="12" cy="-32" r="3"/><circle cx="-52" cy="34" r="2.5"/><circle cx="46" cy="30" r="3.5"/></g><g fill="#474c53" opacity=".55"><circle cx="-10" cy="12" r="4"/><circle cx="62" cy="-12" r="3"/><circle cx="-66" cy="4" r="3"/><circle cx="20" cy="44" r="2.5"/></g>`;
      }
    },
    chip: {
      n: '작은 나무 조각', w: 72, h: 54, area: 3400, floats: true, draft: .6,
      path: 'M-36-15 L-22-27 L36-27 L36 15 L22 27 L-36 27 Z',
      art() {
        return `<path d="M-36-15 L-22-27 L36-27 L22-15 Z" fill="#f0cf96" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/><path d="M22-15 L36-27 L36 15 L22 27 Z" fill="#b98648" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/><rect x="-36" y="-15" width="58" height="42" fill="#dcae6b" stroke="#8a5a2b" stroke-width="2.5" stroke-linejoin="round"/>
        <g fill="none" stroke="#a9773d" stroke-width="2.2" stroke-linecap="round"><path d="M-30-5 C-16-9 0 0 16-5"/><path d="M-30 6 C-18 3-8 10 4 7 S14 4 16 6"/><path d="M-30 18 C-12 14 4 22 16 17"/></g>`;
      }
    },
    clay: {
      n: '찰흙 공', w: 90, h: 90, area: 6400, floats: false, speed: 170,
      path: 'M-45 0 C-45-25-25-45 0-45 C25-45 45-25 45 0 C45 25 25 45 0 45 C-25 45-45 25-45 0 Z',
      art(id) {
        return `<defs><radialGradient id="${id}c" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#f2a97c"/><stop offset=".55" stop-color="#cf7548"/><stop offset="1" stop-color="#93492a"/></radialGradient></defs>
        <circle r="45" fill="url(#${id}c)" stroke="#7c3b20" stroke-width="3"/><path d="M-24-12 C-12-22 4-22 12-16 M-6 12 C8 6 24 12 28 22" fill="none" stroke="#a2542f" stroke-width="3" stroke-linecap="round" opacity=".7"/><ellipse cx="-16" cy="-22" rx="10" ry="6" transform="rotate(-32 -16 -22)" fill="#ffd2b0" opacity=".75"/>`;
      }
    },
    boat: {
      n: '찰흙 배', w: 250, h: 90, area: 16500, floats: true, draft: .6,
      path: 'M-125-45 L125-45 C118 16 82 45 0 45 C-82 45-118 16-125-45 Z',
      art(id) {
        return `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e18b5d"/><stop offset="1" stop-color="#97492a"/></linearGradient></defs>
        <path d="${this.path}" fill="url(#${id}h)" stroke="#7c3b20" stroke-width="4" stroke-linejoin="round"/>
        <path class="fl-hollow" d="M-111-45 L111-45 C104 6 72 30 0 30 C-72 30-104 6-111-45 Z" fill="#f6d3bb" stroke="#a5542f" stroke-width="3"/>
        <path class="fl-inwater" d="M-110-44 L110-44 C103 6 72 29 0 29 C-72 29-103 6-110-44 Z" fill="#4cc3f0" opacity="0"/>
        <path d="M-127-45 L-108-45 M108-45 L127-45" stroke="#f0a87e" stroke-width="7" stroke-linecap="round"/>`;
      }
    },
    tang: {
      n: '껍질째 귤', w: 96, h: 92, area: 6500, floats: true, draft: .82,
      path: 'M-48 2 C-48-28-26-44 0-44 C26-44 48-28 48 2 C48 32 26 46 0 46 C-26 46-48 32-48 2 Z',
      art(id) {
        return `<defs><radialGradient id="${id}t" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffc766"/><stop offset=".55" stop-color="#ff9a1f"/><stop offset="1" stop-color="#d96f00"/></radialGradient></defs>
        <path d="${this.path}" fill="url(#${id}t)" stroke="#b85c00" stroke-width="3"/>
        <g fill="#d97a0c" opacity=".55"><circle cx="-22" cy="12" r="1.8"/><circle cx="-6" cy="24" r="1.8"/><circle cx="14" cy="14" r="1.8"/><circle cx="28" cy="-4" r="1.8"/><circle cx="6" cy="-8" r="1.8"/><circle cx="-30" cy="-8" r="1.8"/><circle cx="22" cy="28" r="1.8"/></g>
        <path d="M-2-42 C-6-50 4-52 6-44" fill="none" stroke="#5d7a2a" stroke-width="5" stroke-linecap="round"/><path d="M4-44 C16-56 32-52 34-46 C24-38 12-38 4-44 Z" fill="#5fa83a" stroke="#3f7a24" stroke-width="2"/><ellipse cx="-18" cy="-20" rx="10" ry="6" transform="rotate(-35 -18 -20)" fill="#ffe2ad" opacity=".85"/>`;
      }
    },
    peel: {
      n: '깐 귤', w: 84, h: 76, area: 5000, floats: false, speed: 90,
      path: 'M-42 2 C-42-22-22-36 0-36 C22-36 42-22 42 2 C42 26 22 40 0 40 C-22 40-42 26-42 2 Z',
      art() {
        return `<path d="${this.path}" fill="#ffab3d" stroke="#d9780a" stroke-width="3"/><g fill="none" stroke="#ffe7c2" stroke-width="3" stroke-linecap="round"><path d="M0-32 C-4-12-4 14 0 36"/><path d="M-8-31 C-28-16-30 16-12 34"/><path d="M8-31 C28-16 30 16 12 34"/><path d="M-20-27 C-42-10-40 16-26 28"/><path d="M20-27 C42-10 40 16 26 28"/></g><ellipse cx="0" cy="-30" rx="8" ry="4" fill="#fff1d6"/>`;
      }
    },
  };
  const draw = (k, id) => OBJ[k].art(id || 'o' + (++uid));
  const icon = (k, w = 92) => { const o = OBJ[k], p = 8; return `<svg class="fl-ic" width="${w}" viewBox="${-o.w / 2 - p} ${-Math.max(o.h, o.w * .62) / 2 - p} ${o.w + p * 2} ${Math.max(o.h, o.w * .62) + p * 2}" aria-hidden="true">${draw(k)}</svg>`; };
  const waterLump = k => `<path d="${OBJ[k].path}" fill="#59c6f2" opacity=".72"/><path d="${OBJ[k].path}" fill="none" stroke="#1583bd" stroke-width="4" stroke-dasharray="10 7"/><path d="M${-OBJ[k].w * .28} ${-OBJ[k].h * .18} q${OBJ[k].w * .09} ${-OBJ[k].h * .12} ${OBJ[k].w * .18} 0 t${OBJ[k].w * .18} 0" fill="none" stroke="#fff" stroke-width="${Math.max(3, OBJ[k].h * .05)}" stroke-linecap="round"/>`;

  /* ---------- 수조 ---------- */
  const SURF = 220, FLOOR = 476, TANKW = 1000, HELD = 96;
  function tankSVG(label) {
    const id = 't' + (++uid);
    const wave = y => { let d = `M44 ${y}`; for (let x = 44; x < 756; x += 89) d += ` q22-7 44.5 0 t44.5 0`; return d; };
    return `<svg class="fl-svg fl-tank" viewBox="0 0 800 510" role="img" aria-label="${label}">
      <defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeafd"/><stop offset="1" stop-color="#5bb8e8"/></linearGradient></defs>
      <ellipse cx="400" cy="494" rx="380" ry="12" fill="#0a3d62" opacity=".09"/>
      <rect x="42" y="60" width="716" height="418" rx="10" fill="#f4fbff"/>
      <rect class="wb" x="42" y="${SURF}" width="716" height="${478 - SURF}" fill="url(#${id}w)"/>
      <g class="objs"></g>
      <rect class="wf" x="42" y="${SURF}" width="716" height="${478 - SURF}" fill="#36aee6" opacity=".2" pointer-events="none"/>
      <path class="ws" d="${wave(SURF)}" fill="none" stroke="#1f93cf" stroke-width="5" stroke-linecap="round"/>
      <g class="top"></g>
      <g class="fl-spl" pointer-events="none"></g>
      <path d="M36 52 L36 470 Q36 484 50 484 L750 484 Q764 484 764 470 L764 52" fill="none" stroke="#7da7c4" stroke-width="9" stroke-linecap="round"/>
      <path d="M56 80 L56 200" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>
      <g class="over"></g>
    </svg>`;
  }
  const NS = 'http://www.w3.org/2000/svg';
  const addG = (parent, html, cls) => { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); g.innerHTML = html; parent.appendChild(g); return g; };
  // 잠긴 물건이 차지하는 자리만큼 물 높이가 조금 올라감. 떠 있는 물건은 새 물 높이를 따라감
  const riseOf = (svg, it) => it.floating ? it.area * it.o.draft / TANKW : it.area * Math.max(0, Math.min(1, (it.y + it.h / 2 - (SURF - (svg._rise || 0))) / it.h)) / TANKW;
  function setWater(svg) {
    const rise = (svg._items || []).reduce((a, it) => a + riseOf(svg, it), 0);
    svg._rise = rise;
    const s = SURF - rise;
    (svg._items || []).forEach(it => { if (it.floating) { it.y = s + (it.o.draft - .5) * it.h; place(it); } });
    $('.wb', svg).setAttribute('y', s); $('.wb', svg).setAttribute('height', 478 - s);
    $('.wf', svg).setAttribute('y', s); $('.wf', svg).setAttribute('height', 478 - s);
    $('.ws', svg).setAttribute('transform', `translate(0 ${-rise})`);
  }
  function put(svg, k, x, y) {
    // 배는 속이 비어 있어 보여야 하므로 물 색 덮개보다 위에 그림
    const o = OBJ[k], g = addG($(k === 'boat' ? '.top' : '.objs', svg), draw(k), 'obj-' + k);
    const it = { k, x, y, h: o.h, area: o.area, g, o };
    (svg._items || (svg._items = [])).push(it); place(it); return it;
  }
  // 이미 물에 넣어 둔 물건
  function putRest(svg, k, x) {
    const o = OBJ[k], it = put(svg, k, x, o.floats ? SURF : FLOOR - o.h / 2);
    it.floating = o.floats; setWater(svg); setWater(svg); return it;
  }
  const place = it => it.g.setAttribute('transform', `translate(${it.x} ${it.y.toFixed(1)})`);
  function splash(svg, x, s, big) {
    const g = addG($('.fl-spl', svg), [-1.6, -1, -.45, .45, 1, 1.6].map((d, i) => `<circle cx="${x + d * 26}" cy="${s}" r="${big ? 7 : 4}" fill="#4cc3f0"><animate attributeName="cy" values="${s};${s - (big ? 62 : 34) - (i % 2) * 14};${s}" dur=".6s" fill="freeze"/><animate attributeName="cx" values="${x + d * 20};${x + d * (big ? 62 : 36)}" dur=".6s" fill="freeze"/><animate attributeName="opacity" values="1;1;0" dur=".6s" fill="freeze"/></circle>`).join(''));
    setTimeout(() => g.remove(), 800);
  }
  // 물에 넣기: 뜨는 것은 오르내리다가 멈추고, 가라앉는 것은 바닥까지 내려감
  function drop(svg, it, done, opt = {}) {
    const floats = opt.floats != null ? opt.floats : it.o.floats;
    it.floating = false;
    let y = it.y, v = 0, wet = y + it.h / 2 >= SURF - (svg._rise || 0), t0 = null, last = null, ended = false;
    const target = () => {
      if (!floats) return FLOOR - it.h / 2;
      const rise = (svg._items || []).filter(x => x !== it).reduce((a, x) => a + riseOf(svg, x), 0) + it.area * it.o.draft / TANKW;
      return SURF - rise + (it.o.draft - .5) * it.h;
    };
    const finish = () => { if (ended) return; ended = true; it.y = target(); it.floating = floats; place(it); setWater(svg); setWater(svg); done && done(); };
    const step = now => {
      if (ended || !it.g.isConnected) return;
      if (t0 == null) { t0 = last = now; }
      const dt = Math.min(.033, (now - last) / 1000); last = now;
      const s = SURF - (svg._rise || 0);
      if (!wet && y + it.h / 2 >= s) { wet = true; splash(svg, it.x, s, it.o.w > 80); try { SFX.pop(); } catch (e) { } v *= .35; }
      if (!wet) v += 900 * dt;
      else if (floats) v += (-34 * (y - target()) - 4.2 * v) * dt;
      else v += ((it.o.speed || 160) - v) * 6 * dt;
      y += v * dt;
      if (!floats && y >= FLOOR - it.h / 2) { y = FLOOR - it.h / 2; return finish(); }
      it.y = y; place(it); setWater(svg);
      if (floats && wet && Math.abs(y - target()) < 1 && Math.abs(v) < 6) return finish();
      if (now - t0 > 4200) return finish();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(finish, 4800);
  }
  // 물속에서 차지하는 자리(물 높이 아래 부분)를 노란 점선으로
  function outline(svg) {
    setWater(svg);
    const s = SURF - (svg._rise || 0), over = $('.over', svg);
    (svg._items || []).forEach(it => {
      const id = 'c' + (++uid), boat = it.k === 'boat', top = boat ? s - it.y : -it.h / 2 - 8;
      const line = boat ? `<path d="M-121 ${top} L121 ${top}" stroke="#ffd60a" stroke-width="7" stroke-dasharray="14 9"/>` : '';
      addG(over, `<g transform="translate(${it.x} ${it.y})"><clipPath id="${id}"><rect x="-140" y="${top}" width="280" height="220"/></clipPath>
        <g clip-path="url(#${id})"><path d="${it.o.path}" fill="#ffe45c" fill-opacity=".28" stroke="#ffd60a" stroke-width="8" stroke-dasharray="14 9"/></g>${line}</g>
        <text x="${it.x}" y="${boat ? it.y + 100 : it.y - 72}" font-size="32" text-anchor="middle" fill="#1d3b57" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${boat ? '넓은 자리' : '좁은 자리'}</text>`);
    });
  }

  /* ---------- 윗접시저울 (접시가 위에 있어 물건을 가리지 않음) ---------- */
  function balanceSVG(label) {
    const post = x => `<g class="prop"><rect x="${x - 11}" y="286" width="22" height="152" rx="5" fill="#c9a06c" stroke="#8a6236" stroke-width="3"/><rect x="${x - 30}" y="434" width="60" height="14" rx="7" fill="#a97f4c"/></g>`;
    const pan = cls => `<g class="${cls}"><path d="M0 14 L0 90" stroke="#7d8796" stroke-width="14" stroke-linecap="round"/><path d="M-132 0 L132 0 Q122 20 0 20 Q-122 20-132 0 Z" fill="#f6c552" stroke="#b9861d" stroke-width="4" stroke-linejoin="round"/><g class="load"></g><circle cy="90" r="9" fill="#f6c552" stroke="#b9861d" stroke-width="3"/></g>`;
    return `<svg class="fl-svg fl-bal" viewBox="0 0 800 492" role="img" aria-label="${label}">
      <ellipse cx="400" cy="452" rx="370" ry="11" fill="#0a3d62" opacity=".08"/>
      <path d="M388 362 L412 362 L436 440 L364 440 Z" fill="#8d97a6" stroke="#5c6674" stroke-width="3"/><rect x="322" y="436" width="156" height="22" rx="11" fill="#5c6674"/>
      ${post(72)}${post(728)}
      <g class="beam"><rect x="144" y="351" width="512" height="18" rx="9" fill="#a3adbb" stroke="#5c6674" stroke-width="3"/></g>
      <circle cx="400" cy="360" r="17" fill="#f6c552" stroke="#b9861d" stroke-width="4"/>
      ${pan('pl')}${pan('pr')}
      <g font-size="32" fill="#1d3b57" text-anchor="middle"><text class="capl" x="168" y="484"></text><text class="capr" x="632" y="484"></text></g>
    </svg>`;
  }
  function balAngle(svg, a) {
    const cs = Math.cos(a) * 248, sn = Math.sin(a) * 248;
    $('.beam', svg).setAttribute('transform', `rotate(${a * 180 / Math.PI} 400 360)`);
    $('.pl', svg).setAttribute('transform', `translate(${400 - cs} ${270 - sn})`);
    $('.pr', svg).setAttribute('transform', `translate(${400 + cs} ${270 + sn})`);
  }
  // side: 'pl' | 'pr', k: 물건, water: 같은 크기의 물
  function load_(svg, side, k, water, cap) {
    const o = OBJ[k], sc = k === 'ball' ? 1.5 : k === 'chip' ? 1.35 : k === 'boat' ? .9 : k === 'log' ? .92 : 1;
    $('.' + side + ' .load', svg).innerHTML = `<g transform="translate(0 ${-o.h / 2 * sc - 1}) scale(${sc})">${water ? waterLump(k) : draw(k)}</g>`;
    $(side === 'pl' ? '.capl' : '.capr', svg).textContent = cap || (water ? '똑같은 크기의 물' : o.n);
  }
  function setBalance(svg, dir) { $$('.prop', svg).forEach(p => p.style.display = 'none'); balAngle(svg, dir * .2); }
  function weigh(svg, dir, done) { // dir: -1 왼쪽이 더 무거움, 1 오른쪽, 0 같음
    $$('.prop', svg).forEach(p => p.style.display = 'none');
    const T = dir * .2; let t0 = null, ended = false;
    const finish = () => { if (ended) return; ended = true; balAngle(svg, T); done && done(); };
    const step = now => {
      if (ended || !svg.isConnected) return; if (t0 == null) t0 = now;
      const t = (now - t0) / 1000;
      balAngle(svg, T ? T * (1 - Math.exp(-3 * t) * Math.cos(7 * t)) : .05 * Math.exp(-3 * t) * Math.sin(9 * t));
      if (t > 1.7) return finish(); requestAnimationFrame(step);
    };
    try { SFX.tap(); } catch (e) { }
    requestAnimationFrame(step); setTimeout(finish, 2200);
  }

  /* ---------- 바다의 쇠배 ---------- */
  function shipSVG() {
    const wv = (y, c, cls) => { let d = `M-160 ${y}`; for (let x = -160; x < 960; x += 160) d += ` q40-18 80 0 t80 0`; return `<path class="${cls}" d="${d} L960 510 L-160 510 Z" fill="${c}"/>`; };
    const box = (x, y, c) => `<rect x="${x}" y="${y}" width="66" height="34" rx="3" fill="${c}" stroke="#0004" stroke-width="2"/><path d="M${x + 14} ${y + 5}v24M${x + 33} ${y + 5}v24M${x + 52} ${y + 5}v24" stroke="#fff6" stroke-width="3"/>`;
    return `<svg class="fl-svg" viewBox="0 0 800 500" role="img" aria-label="바다에 떠 있는 커다란 쇠배">
      <defs><linearGradient id="flsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcff"/><stop offset="1" stop-color="#eef9ff"/></linearGradient></defs>
      <rect width="800" height="500" rx="28" fill="url(#flsky)"/>
      <circle cx="690" cy="82" r="44" fill="#ffd54a"/>
      <path d="M86 92 c10-34 62-36 74-6 c26-16 62 2 54 30 H70 c-24 0-22-28 16-24Z" fill="#fff"/>
      ${wv(330, '#7cc8ee', 'fl-wave2')}
      <g class="fl-bob">
        ${box(166, 222, '#e85d4a')}${box(236, 222, '#3a86c8')}${box(306, 222, '#3ca66b')}${box(376, 222, '#f2a93b')}${box(446, 222, '#7b62c4')}
        ${box(200, 186, '#3ca66b')}${box(270, 186, '#f2a93b')}${box(340, 186, '#e85d4a')}${box(410, 186, '#3a86c8')}
        <path d="M548 256 L548 150 L646 150 L646 256 Z" fill="#fff" stroke="#8aa0b8" stroke-width="4"/>
        <rect x="560" y="164" width="74" height="22" rx="4" fill="#5bb8e8"/><rect x="560" y="200" width="20" height="18" rx="3" fill="#5bb8e8"/><rect x="590" y="200" width="20" height="18" rx="3" fill="#5bb8e8"/>
        <path d="M606 150 L606 112 L634 112 L634 150" fill="#d94b3d" stroke="#8d2b22" stroke-width="3"/>
        <path d="M96 256 L716 256 L662 388 C640 398 200 398 168 388 C130 350 108 306 96 256 Z" fill="#33475f" stroke="#1f2c3d" stroke-width="5" stroke-linejoin="round"/>
        <path d="M128 332 L686 332 L662 388 C640 398 200 398 168 388 C152 372 138 353 128 332 Z" fill="#b8433a"/>
        <path d="M100 272 L710 272" stroke="#dfe8f2" stroke-width="5"/>
        <g fill="#dfe8f2"><circle cx="190" cy="300" r="7"/><circle cx="230" cy="300" r="7"/><circle cx="270" cy="300" r="7"/></g>
      </g>
      ${wv(370, '#3fa4dc', 'fl-wave')}
      ${wv(420, '#2c8cc6', 'fl-wave3')}
    </svg>`;
  }

  /* ---------- 개념 그림: 물속의 통나무와 쇠구슬 ---------- */
  const arrow = (x, y, len, col, cls, label, lx, ly) => { const d = len > 0 ? 1 : -1, L = Math.abs(len), hd = 18; return `<g class="${cls}"><path d="M${x} ${y} L${x} ${y + d * (L - hd + 2)}" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M${x} ${y} L${x} ${y + d * (L - hd + 2)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/><path d="M${x - 14} ${y + d * (L - hd)} L${x} ${y + d * L} L${x + 14} ${y + d * (L - hd)} Z" fill="${col}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="7" fill="${col}" stroke="#fff" stroke-width="3"/>${label ? `<text x="${lx}" y="${ly}" font-size="30" fill="${col}" stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round" text-anchor="middle">${label}</text>` : ''}</g>`; };
  const UP = '#0b63c5', DOWN = '#d1342f';
  function conceptArt(box, n) {
    box.innerHTML = tankSVG('물속의 물건에 작용하는 힘');
    const svg = $('svg', box), over = $('.over', svg);
    if (n < 2) { // 물속에서 막 놓은 순간: 위로 미는 힘 > 무게
      put(svg, 'log', 250, 368); setWater(svg); setWater(svg);
      addG(over, arrow(232, 368, -125, UP, 'a-up' + (n === 1 ? ' hi' : ''), '물이 위로 미는 힘', 232, 230) + arrow(272, 368, 76, DOWN, 'a-dn dim', '무게', 326, 448));
      if (n === 1) {
        addG(over, `<g transform="translate(590 368)">${waterLump('log')}</g><text x="590" y="290" font-size="30" text-anchor="middle" fill="#0b5a86" stroke="#fff" stroke-width="7" paint-order="stroke">똑같은 크기의 물</text>` + arrow(590, 342, 125, '#0a7d6c', 'a-ghost', '이 물의 무게', 484, 462), 'hi');
      }
    } else if (n === 2) { // 떠서 멈춤: 두 힘이 같음
      const it = put(svg, 'log', 400, 330);
      const go = () => { if (!over.isConnected) return; const y = it.y; addG(over, arrow(378, y, -78, UP, 'a-up', '물이 위로 미는 힘', 228, y - 88) + arrow(422, y, 78, DOWN, 'a-dn', '무게', 476, y + 82)); };
      drop(svg, it, go, { floats: true });
    } else { // 가라앉는 중: 무게 > 위로 미는 힘
      addG($('.objs', svg), `<g transform="translate(400 320) scale(1.9)">${draw('ball')}</g>`);
      addG(over, arrow(378, 320, -30, UP, 'a-up', '물이 위로 미는 힘', 230, 298) + arrow(422, 320, 135, DOWN, 'a-dn', '무게', 478, 446));
    }
  }

  /* ---------- 구명조끼 · 잠수함 ---------- */
  function vestSVG() {
    return `<svg class="fl-svg" viewBox="0 0 800 500" role="img" aria-label="물놀이 구명조끼">
      <rect width="800" height="500" rx="28" fill="#e6f6ff"/>
      <ellipse cx="400" cy="452" rx="190" ry="16" fill="#0a3d62" opacity=".1"/>
      <g stroke="#b9470f" stroke-width="6" stroke-linejoin="round">
        <path d="M332 72 C300 74 262 92 250 122 C262 156 262 190 232 212 L226 420 Q228 438 248 440 L386 446 L386 196 C356 172 334 130 332 72 Z" fill="#ff8a2a"/>
        <path d="M468 72 C500 74 538 92 550 122 C538 156 538 190 568 212 L574 420 Q572 438 552 440 L414 446 L414 196 C444 172 466 130 468 72 Z" fill="#ff8a2a"/>
      </g>
      <g stroke="#ffb06b" stroke-width="5" fill="none" stroke-linecap="round"><path d="M250 250 L366 254 M248 330 L366 334 M434 254 L550 250 M434 334 L552 330"/></g>
      <g fill="#e8eef5" stroke="#aab7c6" stroke-width="3"><rect x="230" y="374" width="154" height="22" rx="4"/><rect x="416" y="374" width="154" height="22" rx="4"/></g>
      <g fill="#2c3e55"><rect x="226" y="276" width="348" height="20" rx="6"/><rect x="372" y="268" width="56" height="36" rx="8"/></g>
      <rect x="388" y="278" width="24" height="16" rx="4" fill="#8fa3bd"/>
      <circle cx="530" cy="200" r="12" fill="#ffd23f" stroke="#c79a12" stroke-width="4"/>
    </svg>`;
  }
  function subSVG(filled) {
    return `<svg class="fl-svg fl-subsvg ${filled ? 'down' : ''}" viewBox="0 0 800 500" role="img" aria-label="바닷속 잠수함">
      <defs><linearGradient id="flsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9bdcf7"/><stop offset="1" stop-color="#14547f"/></linearGradient></defs>
      <rect width="800" height="500" rx="28" fill="url(#flsea)"/>
      <path d="M0 92 q50-20 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 L800 28 Q800 0 772 0 L28 0 Q0 0 0 28 Z" fill="#eef9ff"/>
      <path d="M0 470 C120 440 200 488 330 468 S560 440 660 470 S760 458 800 462 L800 472 Q800 500 772 500 L28 500 Q0 500 0 472 Z" fill="#d9bd85"/>
      <g class="fl-sub">
        <path d="M352 138 L352 76 L386 76" fill="none" stroke="#56636f" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M300 198 L312 138 L412 138 L430 198 Z" fill="#f2b92e" stroke="#9a6f0c" stroke-width="5" stroke-linejoin="round"/>
        <path d="M150 260 C150 208 230 190 390 190 C540 190 640 222 660 260 C640 298 540 330 390 330 C230 330 150 312 150 260 Z" fill="#ffcc3d" stroke="#9a6f0c" stroke-width="6"/>
        <path d="M656 260 L712 222 L704 260 L712 298 Z" fill="#8d97a6" stroke="#56636f" stroke-width="4" stroke-linejoin="round"/>
        <g fill="#bfeaff" stroke="#9a6f0c" stroke-width="6"><circle cx="222" cy="246" r="22"/><circle cx="360" cy="164" r="13"/></g>
        <g class="fl-tankg"><rect x="270" y="262" width="300" height="48" rx="22" fill="#fff4cf" stroke="#9a6f0c" stroke-width="4"/>
        <rect class="fl-tankwater" x="274" y="266" width="292" height="40" rx="18" fill="#2f9fd8"/>
        <text x="420" y="250" font-size="26" text-anchor="middle" fill="#6b4a00">몸속의 물통</text></g>
      </g>
    </svg>`;
  }

  /* ---------- 맹물과 소금물의 달걀 ---------- */
  function eggSVG(float) {
    const cup = (x, salt) => `<ellipse cx="${x}" cy="452" rx="150" ry="13" fill="#0a3d62" opacity=".1"/>
      <path d="M${x - 120} 196 L${x - 120} 420 Q${x - 120} 444 ${x - 94} 444 L${x + 94} 444 Q${x + 120} 444 ${x + 120} 420 L${x + 120} 196 Z" fill="${salt ? '#9fd8ee' : '#b6e4fa'}"/>
      <path d="M${x - 120} 196 q30-9 60 0 t60 0 t60 0 t60 0" fill="none" stroke="#1f93cf" stroke-width="5" stroke-linecap="round"/>
      <path d="M${x - 126} 104 L${x - 126} 420 Q${x - 126} 450 ${x - 96} 450 L${x + 96} 450 Q${x + 126} 450 ${x + 126} 420 L${x + 126} 104" fill="none" stroke="#7da7c4" stroke-width="9" stroke-linecap="round"/>`;
    const egg = '<path d="M0-52 C24-52 40-12 40 12 C40 38 22 52 0 52 C-22 52-40 38-40 12 C-40-12-24-52 0-52 Z" fill="#f6dfc0" stroke="#b98a58" stroke-width="4"/><ellipse cx="-15" cy="-20" rx="8" ry="14" transform="rotate(22 -15 -20)" fill="#fff6e8"/>';
    const grains = [-86, -52, -20, 16, 48, 82, -68, 34, 66, -4].map((d, i) => `<circle cx="${575 + d}" cy="${434 - (i % 3) * 7}" r="3.5" fill="#fff"/>`).join('');
    return `<svg class="fl-svg fl-egg ${float ? 'up' : ''}" viewBox="0 0 800 512" role="img" aria-label="맹물과 소금물에 넣는 달걀">
      ${cup(225, false)}${cup(575, true)}${grains}
      <g transform="translate(225 388)">${egg}</g>
      <g transform="translate(575 112)"><g class="fl-egg2">${egg}</g></g>
      <g font-size="32" fill="#1d3b57" text-anchor="middle"><text x="225" y="498">맹물</text><text x="575" y="498">소금을 많이 녹인 물</text></g>
    </svg>`;
  }

  /* =========================================================
     화면
     ========================================================= */
  const css = `
  #flab{background:linear-gradient(180deg,#cfefff 0%,#eef9ff 45%,#fffaf0 100%);color:#1d3b57;word-break:keep-all}
  #flab button{font-family:inherit;cursor:pointer}
  .fl-top{display:flex;align-items:center;gap:10px;padding:8px 14px;flex:none}
  .fl-top b{font-weight:normal;font-size:clamp(20px,2.8vmin,28px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
  .fl-top .iconbtn{flex:none}
  .fl-count{font-size:clamp(17px,2.2vmin,22px);background:#fff;border-radius:99px;padding:4px 14px;white-space:nowrap;box-shadow:0 3px 0 rgba(22,70,122,.12)}
  .fl-prog{height:10px;background:rgba(22,70,122,.1);border-radius:99px;margin:0 16px;overflow:hidden;flex:none}
  .fl-prog i{display:block;height:100%;background:linear-gradient(90deg,#4ade80,#18c3a0);border-radius:99px;transition:width .3s}
  .fl-main{flex:1;min-height:0;display:flex;gap:14px;padding:10px 14px}
  .fl-art{flex:1.2;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:26px;box-shadow:0 5px 0 rgba(22,70,122,.09);padding:8px;overflow:hidden}
  .fl-svg{width:100%;height:100%;display:block;font-family:'Jua',sans-serif}
  .fl-panel{flex:1;min-width:0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding:2px 2px 16px}
  .fl-panel>*{flex:none}
  .fl-say{background:#fff;border-radius:22px;padding:14px 18px;font-size:clamp(22px,3.3vmin,34px);line-height:1.45;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .fl-say small{display:block;font-size:.72em;color:#51708f;margin-top:6px}
  #flab em{font-style:normal;color:#0b63c5}
  .fl-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px}
  .fl-opts.fl-c2{grid-template-columns:1fr 1fr}
  .fl-opts.fl-c1{grid-template-columns:1fr}
  .fl-opt{background:#fff;border:3px solid #cfe2f2;border-radius:20px;padding:12px 12px;font-size:clamp(20px,3vmin,30px);color:#1d3b57;line-height:1.3;min-height:60px;display:flex;align-items:center;justify-content:center;gap:10px;text-align:center;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .fl-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .fl-opt.ok{border-color:#22c55e;background:#e7fbee}
  .fl-opt.no{border-color:#f59e0b;background:#fff6e2}
  .fl-opt:disabled{opacity:.55;cursor:default}
  .fl-opt.ok:disabled,.fl-opt.sel:disabled{opacity:1}
  .fl-things{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .fl-things .fl-opt{flex-direction:column;gap:4px;font-size:clamp(18px,2.6vmin,26px)}
  .fl-ic{max-width:100%;height:clamp(46px,8vmin,80px)}
  .fl-go{border:0;border-radius:22px;padding:14px;font-size:clamp(22px,3.3vmin,32px);color:#fff;background:linear-gradient(#4cc9f0,#2a8fd8);box-shadow:0 5px 0 #1d6aa5}
  .fl-go.sub{background:#fff;color:#1d5b8f;box-shadow:0 4px 0 rgba(22,70,122,.18);border:3px solid #9cc8ea;font-size:clamp(19px,2.8vmin,27px)}
  .fl-go.rec{background:linear-gradient(#ff7a8a,#e5383b);box-shadow:0 5px 0 #a4161a}
  .fl-go:disabled{opacity:.45}
  .fl-hint{background:#fff6e2;border:3px solid #f7c66a;border-radius:20px;padding:10px 14px;font-size:clamp(19px,2.8vmin,27px);line-height:1.4}
  .fl-why{background:#e7fbee;border:3px solid #7fd8a8;border-radius:20px;padding:10px 14px;font-size:clamp(20px,3vmin,30px);line-height:1.45}
  .fl-stack{display:grid;gap:8px}
  .fl-res{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:8px 14px;font-size:clamp(18px,2.7vmin,26px);line-height:1.35;box-shadow:0 3px 0 rgba(22,70,122,.08)}
  .fl-res svg{flex:none;width:clamp(58px,9vmin,86px);height:auto;max-height:64px}
  .fl-res b{font-weight:normal;color:#0b63c5}
  .fl-res b.sink{color:#8a4b12}
  .fl-res small{display:block;font-size:.78em;color:#6b7f95}
  .fl-bottom{display:flex;gap:10px;padding:8px 14px 12px;flex:none}
  .fl-bottom button{border:0;border-radius:20px;padding:12px;font-size:clamp(21px,3vmin,30px)}
  .fl-prev{flex:none;min-width:120px;background:#fff;color:#1d5b8f;box-shadow:0 5px 0 rgba(22,70,122,.18)}
  .fl-next{flex:1;background:linear-gradient(#4ade80,#22c55e);color:#fff;box-shadow:0 5px 0 #15803d}
  .fl-next:disabled{background:#d5dee8;color:#7d8fa3;box-shadow:0 5px 0 #b7c4d2;cursor:default}
  .fl-cards{display:grid;gap:10px}
  .fl-card{background:#fff;border-radius:22px;border:4px solid transparent;padding:12px 16px;font-size:clamp(21px,3.1vmin,31px);line-height:1.45;opacity:.55;box-shadow:0 4px 0 rgba(22,70,122,.08);text-align:left;color:#1d3b57}
  .fl-card.on{opacity:1;border-color:#2a8fd8}
  .fl-card i{font-style:normal;display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#2a8fd8;color:#fff;margin-right:8px;font-size:.85em}
  .fl-bal .cap{font-family:'Jua',sans-serif}
  .fl-tank .over .dim{opacity:.22}
  .fl-bob{animation:flbob 4s ease-in-out infinite}
  .fl-wave{animation:flwave 6s linear infinite}
  .fl-wave2{animation:flwave 9s linear infinite reverse}
  .fl-wave3{animation:flwave 4.5s linear infinite}
  @keyframes flbob{50%{transform:translateY(7px)}}
  @keyframes flwave{to{transform:translateX(160px)}}
  .fl-sub,.fl-tankwater{transition:transform 2.6s cubic-bezier(.45,0,.3,1)}
  .fl-tankwater{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0)}
  .fl-subsvg.down .fl-tankwater{transform:scaleY(1);transition-duration:1.4s}
  .fl-tankg{opacity:0;transition:opacity .6s}
  .fl-subsvg.down .fl-tankg{opacity:1}
  .fl-subsvg.down .fl-sub{transform:translateY(128px);transition-delay:.9s}
  .fl-inwater{transition:opacity 1s}
  .fl-egg2{transition:transform 1.8s cubic-bezier(.3,0,.3,1.25)}
  .fl-egg.up .fl-egg2{transform:translateY(108px)}
  .fl-num{font-size:clamp(17px,2.4vmin,23px);color:#51708f;padding:0 6px}
  .fl-vs{display:grid;gap:10px}
  .fl-mind{background:#fff;border-radius:22px;padding:12px 16px;font-size:clamp(20px,2.9vmin,29px);line-height:1.4;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .fl-mind b{font-weight:normal;display:block;color:#51708f;font-size:.85em;margin-bottom:4px}
  .fl-mind .fl-go{margin-top:8px;width:100%}
  #flab.fl-port .fl-main{flex-direction:column;gap:8px;padding:8px 10px}
  #flab.fl-port .fl-art{flex:none;height:38%;padding:4px}
  #flab.fl-port .fl-art.tall{height:30%}
  #flab.fl-port .fl-panel{flex:1}
  #flab.fl-port .fl-bottom{padding:6px 10px 10px}
  #flab.fl-port .fl-prev{min-width:92px}
  #flab.fl-port .fl-say,#flab.fl-port .fl-why{font-size:20px;padding:10px 14px}
  #flab.fl-port .fl-opt,#flab.fl-port .fl-card,#flab.fl-port .fl-go,#flab.fl-port .fl-mind{font-size:19px}
  #flab.fl-port .fl-hint,#flab.fl-port .fl-res{font-size:18px}
  #flab.fl-port .fl-opt{padding:8px;min-height:50px}
  #flab.fl-low .fl-top{padding:5px 12px}
  #flab.fl-low .fl-top .iconbtn{width:40px;height:40px;font-size:20px}
  #flab.fl-low .fl-main{padding:7px 12px;gap:12px}
  #flab.fl-low .fl-bottom{padding:5px 12px 8px}
  #flab.fl-low .fl-bottom button{padding:8px;font-size:21px}
  #flab.fl-low .fl-panel{gap:8px}
  #flab.fl-low .fl-say{font-size:20px;line-height:1.4;padding:10px 14px;border-radius:18px}
  #flab.fl-low .fl-opt,#flab.fl-low .fl-go,#flab.fl-low .fl-mind{font-size:19px}
  #flab.fl-low .fl-opt{min-height:48px;padding:7px 8px;border-radius:16px}
  #flab.fl-low .fl-go{padding:10px;border-radius:18px}
  #flab.fl-low .fl-card{font-size:19px;padding:8px 12px;line-height:1.4}
  #flab.fl-low .fl-why{font-size:19px;line-height:1.4;padding:8px 12px}
  #flab.fl-low .fl-hint,#flab.fl-low .fl-res{font-size:17px;padding:7px 12px}
  #flab.fl-low .fl-ic{height:44px}
  #flab.fl-tiny .fl-say,#flab.fl-tiny .fl-why{font-size:17px;padding:7px 10px}
  #flab.fl-tiny .fl-opt,#flab.fl-tiny .fl-go,#flab.fl-tiny .fl-card,#flab.fl-tiny .fl-mind{font-size:16px;min-height:40px;padding:6px}
  #flab.fl-tiny .fl-top .iconbtn{width:36px;height:36px;font-size:18px}
  #flab.fl-tiny .fl-bottom button{padding:6px;font-size:18px}
  .fl-things.fl-mini{grid-template-columns:repeat(4,1fr);gap:6px}
  .fl-things.fl-mini .fl-opt span{display:none}
  .fl-pd .fl-pd-row{margin:10px 0;line-height:1.55;font-size:17px}
  .fl-pd audio{width:100%;max-width:360px;display:block;margin-top:6px}
  .fl-pd ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6}
  .fl-pd summary{font-size:18px;margin-top:8px}
  .td-extra{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:linear-gradient(#e2f7ff,#d5f5ec);border:3px solid #6fcdb8;border-radius:18px;padding:10px 12px;margin-top:10px;color:inherit;font-family:inherit}
  .td-extra .ic{width:54px;height:54px;border-radius:15px;background:#fff;display:grid;place-items:center;font-size:31px;flex:none}
  .td-extra .tx{flex:1;min-width:0}
  .td-extra .nm{display:block;font-size:clamp(19px,2.8vw,22px);line-height:1.25;word-break:keep-all}
  .td-extra .ds{display:block;font-size:clamp(14px,2vw,16px);color:#3d6a60;word-break:keep-all}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'flab';
  $('#app').appendChild(scr);
  scr.innerHTML = `<div class="fl-top"><button class="iconbtn" data-x aria-label="나가기">✕</button><b>🧪 뜰까 가라앉을까</b><button class="iconbtn" data-reset aria-label="처음부터 다시">↺</button><button class="iconbtn" data-say aria-label="다시 듣기">🔊</button><span class="fl-count"></span></div>
    <div class="fl-prog"><i></i></div><div class="fl-main"><div class="fl-art"></div><div class="fl-panel"></div></div>
    <div class="fl-bottom"><button class="fl-prev">◀ 이전</button><button class="fl-next">다음 ▶</button></div>`;
  const art = $('.fl-art', scr), panel = $('.fl-panel', scr), btnNext = $('.fl-next', scr), btnPrev = $('.fl-prev', scr);

  // 화면 크기에 맞춤 (PC 화면 확대와 태블릿 배율이 같은 모양이 되게, 실제 상자 크기로 판단)
  function fitScr() {
    const w = scr.clientWidth, h_ = scr.clientHeight; if (!w || !h_) return;
    const port = w < h_ || w < 640;
    scr.classList.toggle('fl-port', port);
    scr.classList.toggle('fl-low', !port && h_ < 700);
    scr.classList.toggle('fl-tiny', !port && h_ < 440);
  }
  addEventListener('resize', () => setTimeout(fitScr, 100));
  let st = null, my = null, back = 'today', spoken = '', review = null, mr = null, stream = null, recTimer = null;
  const alive = () => my && my.alive && G === my && scr.classList.contains('on');
  const keep = () => { D.cur = st; save_(); };
  const later = (fn, ms) => { const tok = panel.dataset.tok; setTimeout(() => { if (alive() && panel.dataset.tok === tok) fn(); }, ms); };
  function speak(t) { spoken = t.replace(/<[^>]+>/g, ' '); say(spoken); }
  function stopRec(discard) {
    try { if (mr && mr.state === 'recording') { if (discard) mr.onstop = null; mr.stop(); } } catch (e) { }
    if (discard) { clearTimeout(recTimer); try { stream && stream.getTracks().forEach(x => x.stop()); } catch (e) { } mr = null; }
  }
  const el = html => h(html);
  const add = html => { const n = el(html); panel.appendChild(n); return n; };
  const reveal = n => setTimeout(() => { try { n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }, 60);
  function next(label, on) { btnNext.textContent = label || '다음 ▶'; btnNext.disabled = !on; }
  const ready = label => { next(label, true); };
  function ok(btn) { good(btn || null, { silent: true }); }
  function miss(btn, key, hint, review_) {
    st.wrong[key] = (st.wrong[key] || 0) + 1; keep();
    bad(btn, { silent: true, msg: '다시 생각해 봐요' });
    let h_ = $('.fl-hint', panel);
    if (!h_) h_ = add('<div class="fl-hint"></div>');
    const tip = Array.isArray(hint) ? hint[Math.min(st.wrong[key], hint.length) - 1] : hint;
    h_.innerHTML = `💡 ${tip}`; speak(tip);
    if (review_ && !$('[data-review]', panel)) { const b = add('<button class="fl-go sub" data-review>⚖️ 무게 비교 다시 보기</button>'); b.onclick = () => goReview(); }
    reveal(h_);
  }
  // 고르는 문제: 맞히기 전에는 다음으로 못 감
  function ask(key, q, opts, answer, hint, why, done, o = {}) {
    add(`<div class="fl-say">${q}</div>`);
    const box = add(`<div class="fl-opts ${o.cls || 'fl-c1'}"></div>`);
    const finish = btn => {
      $$('.fl-opt', box).forEach(x => { x.disabled = true; x.classList.remove('no'); });
      btn.classList.add('ok'); $$('.fl-hint,[data-review]', panel).forEach(x => x.remove());
      const w = add(`<div class="fl-why">${why}</div>`); reveal(w);
    };
    shuffle(opts.slice()).forEach(t => {
      const b = el(`<button class="fl-opt">${t}</button>`); box.appendChild(b);
      b.onclick = () => {
        if (b.disabled) return;
        if (t !== answer) { $$('.fl-opt', box).forEach(x => x.classList.remove('no')); return miss(b, key, hint, o.review); }
        ok(b); finish(b); speak(why); done(true);
      };
    });
    // 보기를 다 놓은 뒤에 맞힌 상태를 되살려야 모든 보기가 잠겨요
    if (o.solved) finish($$('.fl-opt', box).find(x => x.textContent === el(`<i>${answer}</i>`).textContent));
    if (o.solved) done(false); else speak(q);
  }

  /* ---------- 녹음 칸 ---------- */
  function recBox(slot, onReady) {
    const rec = st[slot];
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const box = el(`<div class="fl-opts fl-c1">${can ? `<button class="fl-go" data-r>🎙️ ${rec.rec ? '다시 녹음' : '눌러서 말하기'}</button><button class="fl-go sub" data-p ${rec.rec ? '' : 'disabled'}>▶ 내 목소리 듣기</button>` : ''}<button class="fl-go sub" data-s>🗣️ 아빠한테 말로 할게요</button></div>`);
    if (can) {
      const rb = $('[data-r]', box), pb = $('[data-p]', box);
      rb.onclick = async () => {
        if (mr && mr.state === 'recording') { stopRec(); return; }
        try { speechSynthesis.cancel(); } catch (e) { }
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
        if (!box.isConnected) { stream.getTracks().forEach(x => x.stop()); return; }
        const chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        const mine = st, id = st.id + '-' + slot;
        mr.onstop = () => {
          clearTimeout(recTimer); stream.getTracks().forEach(x => x.stop());
          const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
          recPut(id, blob).then(okk => {
            if (!okk) return toast('녹음을 저장하지 못했어요');
            mine[slot].rec = id; if (st === mine) keep();
            if (!box.isConnected) return;
            rb.textContent = '🎙️ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onReady();
          });
        };
        mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec');
        recTimer = setTimeout(() => stopRec(), 40000);
      };
      pb.onclick = () => st[slot].rec && playRec(st[slot].rec);
    }
    $('[data-s]', box).onclick = () => { SFX.pop(); st[slot].said = true; keep(); $('[data-s]', box).classList.add('sel'); onReady(); };
    return box;
  }
  const spokeFirst = m => !!(m.rec || m.said);

  /* =========================================================
     단계
     ========================================================= */
  const FIRST = ['무거우면 가라앉아요', '크면 가라앉아요', '모양에 따라 달라요', '잘 모르겠어요'];
  const NOW = ['같은 크기의 물보다 가벼우면 떠요', '무거우면 늘 가라앉아요', '작으면 늘 떠요', '아직 잘 모르겠어요'];
  const THINGS = ['log', 'ball', 'stone', 'chip'];
  const XPOS = { log: 190, ball: 368, stone: 545, chip: 706 };
  const WHY = ['무거워서', '가벼워서', '커서', '작아서', '무엇으로 만들어져서', '그냥 그럴 것 같아서'];
  const floatWord = f => f ? '뜬다' : '가라앉는다';
  const resWord = f => f ? '<b>⬆ 떴어요</b>' : '<b class="sink">⬇ 가라앉았어요</b>';

  const STEPS = [
    /* 1. 질문 */
    function hook() {
      art.innerHTML = shipSVG();
      const t = `${S.name}, 바다를 봐요! 이렇게 <em>커다란 쇠배</em>가 물에 떠 있어요.`;
      add(`<div class="fl-say">${t}<small>쇠로 만든 큰 배는 어떻게 떠 있을까요?<br>끝까지 탐구하면 알게 돼요!</small></div>`);
      speak(t + ' 쇠로 만든 큰 배는 어떻게 떠 있을까요? 끝까지 탐구하면 알게 돼요.');
      ready('궁금해! 시작하기 ▶');
    },
    /* 2. 처음 생각 */
    function first() {
      art.innerHTML = tankSVG('물이 담긴 수조');
      const svg = $('svg', art);
      THINGS.forEach(k => put(svg, k, XPOS[k], HELD));
      const t = '물에 넣으면 어떤 것은 뜨고, 어떤 것은 가라앉아요. <em>왜</em> 그럴까요? 지금 내 생각을 골라요.';
      add(`<div class="fl-say">${t}<small>맞고 틀린 것은 없어요.</small></div>`); speak(t);
      const box = add('<div class="fl-opts fl-c2"></div>');
      let rb = null;
      const after = () => { if (spokeFirst(st.first)) ready(); };
      const showRec = () => {
        if (rb) return;
        add('<div class="fl-say">왜 그렇게 생각해요? <em>“왜냐하면…”</em> 하고 말해 봐요.</div>');
        rb = recBox('first', after); panel.appendChild(rb); reveal(rb);
      };
      FIRST.forEach(o => {
        const b = el(`<button class="fl-opt ${st.first.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { $$('.fl-opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); st.first.pick = o; keep(); showRec(); speak(o + '. 왜 그렇게 생각해요?'); after(); };
      });
      next(null, false);
      if (st.first.pick) { showRec(); after(); }
    },
    /* 3. 예상하고 넣어 보기 */
    function predict() {
      art.innerHTML = tankSVG('네 가지 물건을 넣는 수조');
      const svg = $('svg', art);
      THINGS.forEach(k => { if (st.pred[k] && st.pred[k].done) putRest(svg, k, XPOS[k]); });
      const head = add('<div class="fl-say">하나를 고르고, <em>뜰지 가라앉을지</em> 먼저 예상해요.</div>');
      const things = add('<div class="fl-things"></div>');
      const work = add('<div class="fl-opts fl-c1"></div>');
      const stack = add('<div class="fl-stack"></div>');
      let busy = false, cur = null, held = null;
      const card = k => { const p = st.pred[k], f = OBJ[k].floats; return `<div class="fl-res">${icon(k)}<div>${OBJ[k].n} ${resWord(f)}<small>내 예상: ${floatWord(p.p)} (${p.why}) · ${p.p === f ? '🎯 예상대로!' : '😮 예상과 달라요!'}</small></div></div>`; };
      const count = () => THINGS.filter(k => st.pred[k] && st.pred[k].done).length;
      THINGS.forEach(k => {
        const done = st.pred[k] && st.pred[k].done;
        const b = el(`<button class="fl-opt ${done ? 'ok' : ''}" ${done ? 'disabled' : ''}>${icon(k)}<span>${OBJ[k].n}</span></button>`); b.dataset.k = k; things.appendChild(b);
        b.onclick = () => { if (!busy) choose(k, b); };
        if (done) stack.appendChild(el(card(k)));
      });
      const check = () => { if (count() === 4) { things.style.display = 'none'; head.innerHTML = '네 가지를 모두 넣어 봤어요! 아래에서 견주어 봐요.'; ready(); } };
      function choose(k, btn) {
        cur = k; $$('.fl-opt', things).forEach(x => x.classList.toggle('sel', x === btn)); SFX.pop(); things.classList.add('fl-mini');
        if (held) { held.g.remove(); svg._items.splice(svg._items.indexOf(held), 1); }
        held = put(svg, k, XPOS[k], HELD);
        work.innerHTML = `<div class="fl-say">${OBJ[k].n}을(를) 물에 넣으면?</div><div class="fl-opts fl-c2" data-p><button class="fl-opt">⬆ 뜬다</button><button class="fl-opt">⬇ 가라앉는다</button></div>`;
        josa(work); speak(`${OBJ[k].n}, 물에 넣으면 뜰까요, 가라앉을까요?`); reveal(work);
        let p = null;
        $$('[data-p] .fl-opt', work).forEach((b, i) => b.onclick = () => {
          p = i === 0; $$('[data-p] .fl-opt', work).forEach(x => x.classList.toggle('sel', x === b)); SFX.pop();
          if ($('[data-why]', work)) return;
          work.appendChild(el('<div class="fl-say">왜 그렇게 생각해요?</div>'));
          const wb = el('<div class="fl-opts fl-c2" data-why></div>'); work.appendChild(wb);
          WHY.forEach(w => {
            const c = el(`<button class="fl-opt">${w}</button>`); wb.appendChild(c);
            c.onclick = () => {
              $$('.fl-opt', wb).forEach(x => x.classList.toggle('sel', x === c)); SFX.pop();
              if ($('[data-go]', work)) { $('[data-go]', work).dataset.why = w; return; }
              const g = el('<button class="fl-go" data-go>💧 물에 넣기</button>'); g.dataset.why = w; work.appendChild(g); reveal(g);
              g.onclick = () => {
                busy = true; const why = g.dataset.why; work.innerHTML = '';
                drop(svg, held, () => {
                  if (!alive()) return;
                  held = null; busy = false; things.classList.remove('fl-mini');
                  st.pred[k] = { p, why, done: true }; keep();
                  btn.disabled = true; btn.classList.remove('sel'); btn.classList.add('ok');
                  const n = el(card(k)); stack.appendChild(n); reveal(n);
                  speak(`${OBJ[k].n}은(는) ${OBJ[k].floats ? '떴어요' : '가라앉았어요'}!`);
                  check();
                });
              };
            };
          });
          reveal(wb);
        });
      }
      next(null, false); check();
      if (count() < 4) speak('하나를 고르고, 뜰지 가라앉을지 먼저 예상해요.');
    },
    /* 4. 부딪힘 */
    function conflict() {
      art.innerHTML = balanceSVG('통나무와 쇠구슬을 올린 양팔저울');
      const svg = $('svg', art);
      load_(svg, 'pl', 'log'); load_(svg, 'pr', 'ball'); balAngle(svg, 0);
      add(`<div class="fl-stack"><div class="fl-res">${icon('log')}<div>커다란 통나무 ${resWord(true)}</div></div><div class="fl-res">${icon('ball')}<div>작은 쇠구슬 ${resWord(false)}</div></div></div>`);
      const q = () => {
        add('<div class="fl-why">⚖️ 통나무가 쇠구슬보다 <em>훨씬 무거워요</em>.</div>');
        ask('q4', '더 <em>무거운</em> 통나무는 떴고, 더 <em>가벼운</em> 쇠구슬은 가라앉았어요. 무게만 보면 뜰지 알 수 있을까요?',
          ['무게만 보면 알 수 있어요', '무게만 봐서는 알 수 없어요'], '무게만 봐서는 알 수 없어요',
          '무거운 통나무는 어떻게 됐나요? 가벼운 쇠구슬은요?',
          '맞아요! 무거워도 뜨고, 가벼워도 가라앉아요. 크기만 봐도 알 수 없어요. 큰 돌은 가라앉고 작은 나무 조각은 떴으니까요. <em>무엇과 견주어야</em> 할까요?',
          () => { st.q4 = true; keep(); ready(); }, { solved: st.q4 });
      };
      next(null, false);
      if (st.bal1) { setBalance(svg, -1); q(); return; }
      const t = '통나무와 쇠구슬, 어느 쪽이 더 무거울까요? 저울에 올려 확인해요.';
      const s = add(`<div class="fl-say">${t}</div>`); speak(t);
      const g = add('<button class="fl-go">⚖️ 받침대 빼기</button>');
      g.onclick = () => { g.disabled = true; weigh(svg, -1, () => { if (!alive()) return; st.bal1 = true; keep(); g.remove(); s.remove(); q(); reveal(panel.lastElementChild); }); };
    },
    /* 5. 같은 크기의 물과 견주기 */
    function water() {
      art.innerHTML = balanceSVG('물건과 똑같은 크기의 물을 견주는 양팔저울');
      const svg = $('svg', art);
      balAngle(svg, 0);
      const t = '같은 <em>크기</em>끼리 견주면 어떨까요? 물건과 <em>똑같은 크기의 물</em>을 저울에 올려 봐요.';
      add(`<div class="fl-say">${t}<small>물을 물건 모양 그대로 얇은 통에 담았다고 생각해요.</small></div>`);
      const things = add('<div class="fl-things"></div>');
      const work = add('<div class="fl-opts fl-c1"></div>');
      const stack = add('<div class="fl-stack"></div>');
      let busy = false;
      const card = k => { const f = OBJ[k].floats; return `<div class="fl-res">${icon(k)}<div>같은 크기의 물보다 ${f ? '<b>가벼워요</b>' : '<b class="sink">무거워요</b>'}<small>${OBJ[k].n} · 아까 ${f ? '떴어요' : '가라앉았어요'}</small></div></div>`; };
      const count = () => THINGS.filter(k => st.water[k]).length;
      let asked = false;
      const q = () => {
        if (asked || count() < 4) return; asked = true;
        ask('q5', '아래 네 가지를 견주어 봐요. <em>뜬 것들</em>은 같은 크기의 물보다 어땠나요?',
          ['같은 크기의 물보다 가벼웠어요', '같은 크기의 물보다 무거웠어요'], '같은 크기의 물보다 가벼웠어요',
          '통나무와 나무 조각 카드를 봐요. 물과 견주면 어땠나요?',
          '발견했어요! <em>같은 크기의 물보다 가벼우면 뜨고</em>, 무거우면 가라앉아요.',
          () => { st.q5 = true; keep(); if (!review) ready(); }, { solved: st.q5 });
      };
      THINGS.forEach(k => {
        const b = el(`<button class="fl-opt ${st.water[k] ? 'ok' : ''}">${icon(k)}<span>${OBJ[k].n}</span></button>`); things.appendChild(b);
        if (st.water[k]) stack.appendChild(el(card(k)));
        b.onclick = () => {
          if (busy) return; SFX.pop();
          $$('.fl-opt', things).forEach(x => x.classList.toggle('sel', x === b));
          $$('.prop', svg).forEach(p => p.style.display = ''); balAngle(svg, 0);
          load_(svg, 'pl', k); load_(svg, 'pr', k, true);
          work.innerHTML = '<button class="fl-go">⚖️ 받침대 빼기</button>'; reveal(work);
          const g = $('button', work);
          g.onclick = () => {
            busy = true; g.disabled = true;
            weigh(svg, OBJ[k].floats ? 1 : -1, () => {
              if (!alive()) return; busy = false; work.innerHTML = ''; b.classList.remove('sel'); b.classList.add('ok');
              speak(`${OBJ[k].n}은(는) 같은 크기의 물보다 ${OBJ[k].floats ? '가벼워요' : '무거워요'}.`);
              if (!st.water[k]) { st.water[k] = true; keep(); const n = el(card(k)); stack.appendChild(n); reveal(n); q(); }
            });
          };
        };
      });
      speak(t);
      if (review) ready('◀ 하던 곳으로 돌아가기'); else next(null, false);
      q();
    },
    /* 6. 개념: 카드 하나 = 그림 한 부분 */
    function concept() {
      const CARDS = [
        '물은 물속의 물건을 <em>위로 밀어 줘요</em>.',
        '완전히 잠겼을 때 미는 힘은 <em>똑같은 크기의 물 무게</em>만큼이에요.',
        '물건이 그 물보다 <em>가벼우면</em> 위로 올라가 떠요. 다 올라오면 조금만 잠긴 채 멈춰요.',
        '물건이 그 물보다 <em>무거우면</em> 밀어 줘도 아래로 가라앉아요.',
      ];
      add('<div class="fl-say">왜 그럴까요? 카드를 하나씩 눌러요.</div>');
      const box = add('<div class="fl-cards"></div>');
      let now = 0;
      const show_ = i => {
        now = i; $$('.fl-card', box).forEach((c, j) => c.classList.toggle('on', j === i));
        conceptArt(art, i); speak(CARDS[i]);
      };
      const addCard = i => {
        const c = el(`<button class="fl-card"><i>${i + 1}</i>${CARDS[i]}</button>`); box.appendChild(c);
        c.onclick = () => { SFX.pop(); show_(i); };
        return c;
      };
      const more = add('<button class="fl-go">다음 카드 보기 👆</button>');
      const upd = () => { if (st.concept >= CARDS.length) { more.remove(); ready(); } };
      for (let i = 0; i < Math.max(1, st.concept); i++) addCard(i);
      if (!st.concept) { st.concept = 1; keep(); }
      next(null, false);
      more.onclick = () => { if (st.concept >= CARDS.length) return; SFX.pop(); const c = addCard(st.concept); st.concept++; keep(); show_(st.concept - 1); upd(); reveal(more.isConnected ? more : c); };
      show_(Math.max(0, st.concept - 1)); upd();
    },
    /* 7. 이해 확인 */
    function check() {
      art.innerHTML = tankSVG('물이 담긴 수조');
      const q2 = () => ask('check2', '어떤 <em>아주 큰</em> 덩어리가 같은 크기의 물보다 <em>가벼워요</em>. 물에 넣으면?',
        ['떠요', '가라앉아요'], '떠요', '크기가 커도 괜찮아요. 같은 크기의 물과 견주면 어땠지요?',
        '맞아요! 아무리 커도 같은 크기의 물보다 가벼우면 떠요.',
        () => { st.check2 = true; keep(); ready(); }, { solved: st.check2, review: true, cls: 'fl-c2' });
      next(null, false);
      ask('check1', '처음 보는 물건이 뜰지 알고 싶어요. 그 물건의 무게를 <em>무엇</em>과 견주면 될까요?',
        ['똑같은 크기의 물', '아주 무거운 돌', '수조에 든 물 전부'], '똑같은 크기의 물',
        '통나무와 쇠구슬을 저울에 올릴 때, 반대쪽에 무엇을 놓았나요?',
        '맞아요! <em>똑같은 크기의 물</em>과 견주면 알 수 있어요.',
        fresh_ => { st.check1 = true; keep(); if (fresh_) later(q2, 600); else q2(); }, { solved: st.check1, review: true });
    },
    /* 8. 한계: 찰흙 공과 찰흙 배 */
    function clay() {
      const c = st.clay;
      let svg;
      const tank = () => {
        art.innerHTML = tankSVG('찰흙을 넣는 수조'); svg = $('svg', art);
        if (c.ball) putRest(svg, 'clay', 180);
        if (c.boat) putRest(svg, 'boat', 500);
      };
      const predictBox = (title, k, x, saveAs) => {
        const q = add(`<div class="fl-say">${title}</div>`); speak(title);
        const held = put(svg, k, x, HELD);
        const box = add('<div class="fl-opts fl-c2"><button class="fl-opt">⬆ 뜬다</button><button class="fl-opt">⬇ 가라앉는다</button></div>');
        reveal(box);
        let go = null, p = null;
        $$('.fl-opt', box).forEach((b, i) => b.onclick = () => {
          p = i === 0; SFX.pop(); $$('.fl-opt', box).forEach(x_ => x_.classList.toggle('sel', x_ === b));
          if (go) return;
          go = add('<button class="fl-go">💧 물에 넣기</button>'); reveal(go);
          go.onclick = () => { const pp = p; q.remove(); box.remove(); go.remove(); drop(svg, held, () => { if (!alive()) return; c[saveAs] = { p: pp }; keep(); render(); }); };
        });
      };
      next(null, false);
      if (!c.ball) { tank(); predictBox('<em>찰흙 공</em>을 물에 넣으면 어떻게 될까요?', 'clay', 180, 'ball'); return; }
      if (!c.boat) { tank(); add(`<div class="fl-why">찰흙 공은 가라앉았어요. 같은 크기의 물보다 <em>무겁기</em> 때문이에요.</div>`); predictBox('이번엔 <em>같은 찰흙</em>을 오목한 <em>배 모양</em>으로 만들었어요. 어떻게 될까요?', 'boat', 500, 'boat'); return; }
      if (!c.same) {
        tank();
        const t = '찰흙 배는 떴어요! 배를 만들 때 찰흙이 가벼워진 걸까요? 저울로 확인해요.';
        add(`<div class="fl-say">${t}</div>`); speak(t);
        const g = add('<button class="fl-go">⚖️ 저울로 견주기</button>');
        g.onclick = () => {
          art.innerHTML = balanceSVG('찰흙 공과 찰흙 배를 올린 양팔저울'); const b = $('svg', art);
          load_(b, 'pl', 'clay'); load_(b, 'pr', 'boat'); balAngle(b, 0);
          g.textContent = '⚖️ 받침대 빼기'; g.onclick = () => { g.disabled = true; weigh(b, 0, () => { if (!alive()) return; c.same = true; keep(); render(); }); };
        };
        return;
      }
      if (!c.why) {
        art.innerHTML = balanceSVG('수평을 이룬 저울'); const b = $('svg', art);
        load_(b, 'pl', 'clay'); load_(b, 'pr', 'boat'); setBalance(b, 0);
        add('<div class="fl-why">⚖️ 저울이 <em>평평해요</em>. 공과 배의 찰흙 무게는 똑같아요.</div>');
      } else { tank(); outline(svg); }
      ask('clay', '무게는 똑같은데 배는 왜 떴을까요?',
        ['물속에서 차지하는 자리가 커졌어요', '찰흙이 가벼워졌어요', '이름이 배라서 떠요'], '물속에서 차지하는 자리가 커졌어요',
        '저울을 봤지요? 무게는 그대로예요. 공과 배의 <em>모양</em>이 어떻게 다른지 봐요.',
        '맞아요! 배는 속이 비어서 물속에서 <em>넓은 자리</em>를 차지해요. 그 자리만큼의 물이 더 많으니, 다 잠기기 전에 찰흙 무게만큼 밀어 줘서 떠요.',
        fresh_ => {
          c.why = true; keep();
          const more = () => {
            if (fresh_) { tank(); outline(svg); }
            add('<div class="fl-say">바다의 큰 쇠배도 <em>속이 넓게 비어 있어서</em> 떠요!</div>');
            const w = add('<button class="fl-go sub">🫗 배 안에 물을 넣으면?</button>'); reveal(w);
            w.onclick = () => {
              const it = svg._items.find(i => i.k === 'boat'); if (!it) return;
              w.disabled = true; $$('.over *', svg).forEach(n => n.remove()); $('.fl-inwater', it.g).style.opacity = .85;
              later(() => drop(svg, it, () => { if (!alive()) return; const n = add('<div class="fl-why">배 안에 물이 차면 그만큼 무거워져서 가라앉아요. 빈 자리가 있어야 떠요.</div>'); reveal(n); speak('배 안에 물이 차면 그만큼 무거워져서 가라앉아요.'); }, { floats: false }), 900);
            };
            ready();
          };
          if (fresh_) later(more, 500); else more();
        }, { solved: c.why, review: true });
    },
    /* 9. 써먹기: 4문제, 뒤로 갈수록 어렵게 */
    function apply() {
      const a = st.apply, KEYS = ['sub', 'vest', 'tang', 'egg'];
      const cur = KEYS.find(k => !a[k]) || 'egg';
      const head = () => add(`<div class="fl-num">써먹기 문제 ${KEYS.indexOf(cur) + 1} / ${KEYS.length}</div>`);
      // 맞히면: 마지막 문제면 다음 단계로, 아니면 「다음 문제」
      const solved = () => {
        a[cur] = true; keep();
        if (cur === 'egg') return ready();
        const g = add('<button class="fl-go">다음 문제 ▶</button>'); reveal(g);
        g.onclick = () => { SFX.pop(); render(); };
      };
      next(null, false);
      if (cur === 'sub') {
        art.innerHTML = subSVG(false); head();
        ask('sub', '<em>잠수함</em>은 떠 있다가 어떻게 바닷속으로 내려갈까요?',
          ['몸속 물통에 바닷물을 채워요', '엔진을 꺼요', '몸이 가벼워져요'], '몸속 물통에 바닷물을 채워요',
          ['찰흙 배 안에 물이 차면 어떻게 됐나요?', '크기는 그대로인데 무거워지면 내려가요. 무엇을 담으면 무거워질까요?'],
          '맞아요! 물통에 바닷물을 채우면 <em>같은 크기인데 더 무거워져서</em> 내려가요. 물을 빼면 다시 올라와요.',
          () => { const s = $('.fl-subsvg', art); if (s) s.classList.add('down'); solved(); }, { review: true });
      } else if (cur === 'vest') {
        art.innerHTML = vestSVG(); head();
        ask('vest', '<em>구명조끼</em>를 입으면 왜 물에 더 잘 뜰까요?',
          ['아주 가벼운데 자리를 크게 차지해요', '옷이 두꺼우면 무엇이든 떠요', '사람 몸무게가 줄어요'], '아주 가벼운데 자리를 크게 차지해요',
          ['찰흙 배를 떠올려요. 무게는 그대로인데 무엇이 커졌나요?', '조끼를 입으면 무게는 아주 조금 늘어요. 물속에서 차지하는 자리는 어떻게 될까요?'],
          '맞아요! 몸과 조끼를 합치면 <em>같은 크기의 물보다 가벼워져서</em> 잘 떠요. 물놀이할 땐 꼭 입어요.',
          solved, { review: true });
      } else if (cur === 'tang') {
        art.innerHTML = tankSVG('귤 두 개를 넣는 수조'); const svg = $('svg', art);
        head();
        const why = () => ask('tang', '껍질을 까면 더 <em>가벼워지는데</em> 왜 가라앉았을까요?',
          ['껍질에 공기가 있어서, 가벼운데 자리를 차지했어요', '껍질을 까면 귤이 더 무거워져요', '주황색 껍질은 무엇이든 띄워요'], '껍질에 공기가 있어서, 가벼운데 자리를 차지했어요',
          ['귤껍질을 눌러 보면 폭신폭신해요. 그 속에 무엇이 있을까요?', '구명조끼처럼, 껍질은 자리에 비해 아주 가벼워요. 벗기면 무엇이 사라질까요?'],
          '맞아요! 귤껍질은 <em>공기가 든 구명조끼</em> 같아요. 껍질을 벗기면, 남은 알맹이는 <em>같은 크기의 물보다 무거워요</em>.',
          solved, { review: true });
        if (a.tangSeen) { putRest(svg, 'tang', 260); putRest(svg, 'peel', 540); why(); return; }
        const one = put(svg, 'tang', 260, HELD), two = put(svg, 'peel', 540, HELD);
        const q = add('<div class="fl-say"><em>귤</em> 하나는 껍질째, 하나는 껍질을 까서 넣어 봐요. 어떻게 될까요?</div>'); speak(q.textContent);
        const g = add('<button class="fl-go">💧 둘 다 물에 넣기</button>');
        g.onclick = () => {
          g.disabled = true;
          drop(svg, one, () => { if (!alive()) return; drop(svg, two, () => { if (!alive()) return; a.tangSeen = true; keep(); q.remove(); g.remove(); why(); reveal(panel.lastElementChild); }); });
        };
      } else {
        art.innerHTML = eggSVG(a.egg); head();
        ask('egg', '<em>달걀</em>은 맹물에서 가라앉아요. 소금을 아주 많이 녹인 물에 넣으면 어떻게 될까요?',
          ['물이 더 무거워져서 달걀이 떠요', '달걀이 가벼워져서 떠요', '똑같이 가라앉아요'], '물이 더 무거워져서 달걀이 떠요',
          ['소금을 녹이면 달걀은 그대로예요. 달라지는 것은 무엇일까요?', '같은 크기의 물과 견줬지요? 소금을 녹인 물은 맹물보다 무거워요.'],
          '맞아요! 소금을 녹이면 <em>같은 크기의 물이 더 무거워져요</em>. 달걀이 같은 크기의 소금물보다 가벼워지면 떠요. 바다에서 몸이 더 잘 뜨는 것도 같은 까닭이에요.',
          () => { const s = $('.fl-egg', art); if (s) later(() => s.classList.add('up'), 60); solved(); }, { solved: a.egg, review: true });
      }
    },
    /* 10. 처음 생각과 지금 생각 */
    function explain() {
      art.innerHTML = tankSVG('네 가지 물건이 뜨고 가라앉은 수조');
      const svg = $('svg', art);
      THINGS.forEach(k => putRest(svg, k, XPOS[k]));
      const n = st.now;
      const vs = add('<div class="fl-vs"></div>');
      vs.appendChild(el(`<div class="fl-mind"><b>🌱 처음 생각</b>${st.first.pick || '고르지 않았어요'}${st.first.rec ? '<button class="fl-go sub" data-f>▶ 처음 내 목소리</button>' : ''}</div>`));
      const f = $('[data-f]', vs); if (f) f.onclick = () => playRec(st.first.rec);
      const t = '이제 지금 생각을 골라요.';
      add(`<div class="fl-say"><em>🌳 지금 생각</em>은요?</div>`); speak(t);
      const box = add('<div class="fl-opts fl-c2"></div>');
      let shown = false;
      const after = () => { if (n.pick && spokeFirst(n)) wonder(); };
      const showRec = () => {
        if (shown) return; shown = true;
        add('<div class="fl-say">큰 돌은 왜 가라앉고, 통나무는 왜 떴을까요? <em>내 말로</em> 설명해 봐요.</div>');
        panel.appendChild(recBox('now', after));
        const h_ = add('<button class="fl-go sub">⚖️ 잘 모르겠으면 무게 비교 다시 보기</button>'); h_.onclick = () => goReview(); reveal(h_);
      };
      let wshown = false;
      function wonder() {
        if (wshown) return; wshown = true;
        add('<div class="fl-say">마지막! 아직 <em>궁금한 것</em>이 있나요?</div>');
        const w = add('<div class="fl-opts fl-c2"></div>');
        ['물은 왜 위로 밀어 줄까?', '헬륨 풍선은 왜 하늘로 뜰까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'].forEach(o => {
          const b = el(`<button class="fl-opt ${st.wonder === o ? 'sel' : ''}">${o}</button>`); w.appendChild(b);
          b.onclick = () => { SFX.pop(); $$('.fl-opt', w).forEach(x => x.classList.toggle('sel', x === b)); st.wonder = o; keep(); ready('탐구 마치기 🎉'); };
        });
        if (st.wonder) ready('탐구 마치기 🎉');
        reveal(w);
      }
      NOW.forEach(o => {
        const b = el(`<button class="fl-opt ${n.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { SFX.pop(); $$('.fl-opt', box).forEach(x => x.classList.toggle('sel', x === b)); n.pick = o; keep(); speak(o); showRec(); after(); };
      });
      next('탐구 마치기 🎉', false);
      if (n.pick) { showRec(); after(); }
    },
  ];

  // 「이름을(를)」 처럼 적은 곳의 조사를 맞춤
  function josa(root) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('(')) n.nodeValue = josaFix(n.nodeValue); }

  function render() {
    if (!my || !my.alive) return;
    stopRec(true); fitScr();
    panel.dataset.tok = String(++uid);
    panel.innerHTML = ''; panel.scrollTop = 0; art.innerHTML = '';
    art.classList.toggle('tall', st.step === 2 || st.step === 4);
    const i = review ? 4 : st.step;
    $('.fl-count', scr).textContent = `${st.step + 1} / ${STEPS.length}`;
    $('.fl-prog i', scr).style.width = Math.round((st.step + 1) / STEPS.length * 100) + '%';
    btnPrev.style.display = st.step > 0 && !review ? '' : 'none';
    $('[data-reset]', scr).style.display = st.step > 0 && !review ? '' : 'none';
    STEPS[i]();
    josa(panel);
  }
  function goReview() { review = { from: st.step }; st.review++; keep(); SFX.pop(); render(); }
  function finish() {
    const rec = Object.assign({}, st, { done: true, date: today_() });
    D.done = D.done.concat([rec]).slice(-10); D.cur = null; save_();
    my.coinsGot = my.coinsGot || 0;
    finishGame(0, 0, { stars: 3, title: '🎉 과학 탐구 끝!', msg: `${S.name}, 왜 뜨고 가라앉는지 탐구를 마쳤어요! 정말 멋진 과학자예요!`, againLabel: '처음부터 다시' });
  }
  btnNext.onclick = () => {
    if (btnNext.disabled || !st) return; SFX.pop(); stopRec(true);
    if (review) { review = null; return render(); }
    if (st.step >= STEPS.length - 1) { next(btnNext.textContent, false); return finish(); }
    st.step++; keep(); render();
  };
  btnPrev.onclick = () => { if (!st || st.step <= 0) return; SFX.tap(); st.step--; keep(); render(); };
  $('[data-reset]', scr).onclick = () => {
    SFX.tap(); stopRec(true);
    modal('<h3>처음부터 다시 할까요?</h3><div class="row"><button class="bigbtn" id="flYes">네, 처음부터</button><button class="bigbtn alt" data-close>아니요</button></div>', p => {
      $('#flYes', p).onclick = () => { closeModal(); SFX.pop(); st = fresh(); review = null; keep(); render(); };
    });
  };
  $('[data-say]', scr).onclick = () => { SFX.tap(); say(spoken, 'ko-KR', true); };
  $('[data-x]', scr).onclick = () => {
    stopRec(true); if (G) G.alive = false; try { speechSynthesis.cancel(); } catch (e) { } closeModal(); SFX.gameOut();
    if (back === 'tower') { window._sciV = { v: 'tower', back: true }; startGame(GAMES.find(x => x.id === 'stower'), true); }
    else if (back === 'today' && window.openToday) window.openToday({ quiet: true }); else openIsland('sci');
  };

  function begin(ctx) {
    my = ctx; D = load(); review = null;
    st = D.cur && D.cur.step != null && D.cur.clay ? D.cur : fresh();
    keep(); show('flab'); render();
  }

  /* ---------- 과학섬에 등록 (맨 앞) · 오늘의 학습에서 열기 ---------- */
  regGame({ id: GID, isl: 'sci', name: '탐구 수업: 왜 뜰까?', icon: '🧪', color: '#d9f6ee', desc: '왜 뜰까? 예상하고, 견주고, 내 말로 설명해요', need: 0, noChar: true, start(ctx) { begin(ctx || G); } });
  { const me = GAMES.pop(), i = GAMES.findIndex(g => g.isl === 'sci'); GAMES.splice(i < 0 ? GAMES.length : i, 0, me); }
  const _start = startGame;
  startGame = function (g) { if (g && g.id === GID) { if (window.__labBack) { back = window.__labBack; window.__labBack = null; } else if (window.__curScr && !['game', 'flab'].includes(window.__curScr)) back = window.__curScr; } return _start.apply(this, arguments); };
  function openLesson() { const g = GAMES.find(x => x.id === GID); if (g) { SFX.gameIn(); startGame(g); } }

  /* ---------- 아빠 진도판 카드 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function parentCard(wrap_) {
    if (!wrap_) return;
    D = load();
    const rec = D.cur && D.cur.first && D.cur.first.pick && (!D.done.length || D.cur.id > D.done[D.done.length - 1].id) ? D.cur : D.done[D.done.length - 1];
    let body = '<p class="pd-empty">아직 이 수업을 하지 않았어요. 「오늘의 학습」의 과학 칸이나 과학 탑 1층에서 열 수 있어요.</p>';
    if (rec) {
      const mind = (t, m) => `<div class="fl-pd-row"><b>${t}</b>: ${esc(m.pick || '아직')}${m.rec ? `<audio controls data-flrec="${esc(m.rec)}"></audio>` : m.said ? ' · 말로 했어요' : ''}</div>`;
      const preds = THINGS.filter(k => rec.pred[k]).map(k => `<li>${OBJ[k].n}: 예상 「${floatWord(rec.pred[k].p)}」(${esc(rec.pred[k].why)}) → 결과 「${floatWord(OBJ[k].floats)}」</li>`).join('');
      const NAMES = { q4: '무게만 보면 알까', q5: '같은 크기의 물과 견주기', check1: '무엇과 견줄까', check2: '큰 덩어리', clay: '찰흙 배', sub: '잠수함', vest: '구명조끼', tang: '귤', egg: '소금물 달걀' };
      const wr = Object.entries(rec.wrong || {}).map(([k, v]) => `${NAMES[k] || k} ${v}번`).join(', ');
      body = `<div class="fl-pd-row">${esc(rec.date)} · ${rec.done ? '끝까지 했어요' : `${rec.step + 1} / ${STEPS.length} 단계까지 했어요`}</div>
        ${mind('🌱 처음 생각', rec.first)}${mind('🌳 지금 생각', rec.now)}
        ${preds ? `<ul>${preds}</ul>` : ''}
        <div class="fl-pd-row">다시 생각한 문제: ${wr || '없어요'}${rec.review ? ` · 무게 비교로 돌아간 횟수 ${rec.review}` : ''}</div>
        <div class="fl-pd-row">아직 궁금한 것: ${esc(rec.wonder || '아직 고르지 않았어요')}</div>`;
    }
    const card = h(`<div class="pd-card fl-pd"><div class="pd-title">🧪 과학 수업: 뜰까 가라앉을까</div>${body}
      <details><summary>이렇게 물어봐 주세요</summary><ul>
        <li>처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”</li>
        <li>“통나무는 무거운데 왜 떴을까?”</li>
        <li>집에서: 사과와 감자를 넣기 전에 먼저 예상하고, 왜 다른지 말해 보기</li></ul></details>
      <details><summary>그림이 실제와 다른 점</summary><ul>
        <li>물 덩어리만 따로 저울에 올릴 수는 없어요. 모양대로 얇은 통에 담았다고 생각한 그림이에요. 실제로는 물을 가득 채운 그릇에 물건을 완전히 잠그고, 넘친 물이 같은 크기(부피)의 물이에요.</li>
        <li>화살표는 눈에 보이지 않는 힘이에요. 길이는 크고 작음을 견주는 정도이고 정확한 비율은 아니에요.</li>
        <li>평면 그림이라 물건 크기, 잠기는 깊이, 물 높이가 올라가는 정도는 대략이에요.</li>
        <li>떠 있는 물체는 잠긴 부분만큼의 물 무게가 물체 무게와 같아요.</li>
        <li>나무도 종류에 따라 가라앉는 것(흑단 등)이 있고, 돌도 구멍이 많은 부석은 뜨기도 해요. 작은 바늘이나 클립은 살살 올리면 표면장력 때문에 떠 있을 수 있어요.</li>
        <li>바닷물은 같은 크기의 민물보다 무거워서 조금 더 잘 떠요. 다만 바닷물 정도의 짠맛으로는 날달걀이 뜨지 않아요. 집에서는 물 한 컵에 소금을 크게 두세 숟가락 녹여 보세요. 오래된 달걀은 맹물에서도 뜰 수 있어요.</li>
        <li>귤은 종류와 익은 정도에 따라 결과가 다를 수 있어요. 직접 해 보고 다르면 왜 그런지 이야기해 보세요.</li></ul></details>
      <p class="pd-help">녹음과 기록은 이 기기의 이 브라우저에만 저장돼요. 가장 최근 한 번을 보여 줘요.</p></div>`);
    const two = $('.pd-two', wrap_);
    if (two) two.insertAdjacentElement('afterend', card); else wrap_.prepend(card);
    $$('audio[data-flrec]', card).forEach(a => recGet(a.dataset.flrec).then(b => { if (b) a.src = URL.createObjectURL(b); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요' })); }));
  }

  window.FLAB = {
    open: openLesson, parentCard,
    todayButton: () => `<button class="td-extra" data-flab><span class="ic">🧪</span><span class="tx"><span class="nm">탐구 수업: 왜 뜰까?</span><span class="ds">뜰까 가라앉을까 · 천천히 해도 돼요</span></span></button>`,
  };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-flab]')) openLesson(); });
  // 주소 뒤에 #floatlab 을 붙이면 이 수업이 바로 열림
  if (location.hash === '#floatlab') setTimeout(openLesson, 400);
})();
