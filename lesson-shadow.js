/* =========================================================
   과학 탐구 수업 · 그림자는 왜 길어졌다 짧아질까? (jaeverse 과학 박재국)
   흐름: 질문(아침·점심 나무) → 처음 생각(녹음) → 키만으로는 설명 안 됨
        → 손전등 실험(예상 + 까닭 → 비추기) → 개념(카드 하나 = 그림 한 부분)
        → 오개념 점검 → 해와 잇기 → 연습 4문제 → 처음/지금 생각
   AI 없음. 별·코인은 finishGame 을 그대로 씀. 기록은 papa-play-shadow-v1 (녹음은 IndexedDB papa-play-shadow)
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-shadow-v1', GID = 'shadowlab';

  /* ---------- 저장 ---------- */
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return Object.assign({ cur: null, done: [] }, d); } catch (e) { } return { cur: null, done: [] }; };
  let D = load();
  const save_ = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ id: 's' + Date.now(), date: today_(), step: 0, first: {}, tall: null, tq: false, lit: false, trials: {}, order: [], tsum: false, concept: 0, m1: false, m2: false, sun: {}, pr: 0, lamp: null, now: {}, wonder: '', wrong: {}, review: 0 });

  /* ---------- 녹음 ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-shadow', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  function playRec(id) { recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); }); }

  /* =========================================================
     그림 (모두 SVG 벡터, viewBox 800×500)
     땅 위 좌표: 오른쪽 x, 앞쪽(보는 사람 쪽) d, 높이 z. 화면 x = 밑동 + x, y = GY + d×DS − z
     ========================================================= */
  const GY = 400, DS = .5, HC = 130, RC = 52, TW = 11, RAD = Math.PI / 180;
  let uid = 0;
  const f1 = n => n.toFixed(1);
  const lump = p => 1 + .075 * Math.sin(6 * p) + .045 * Math.cos(11 * p + 1);
  function crownPath(cx, cy, r) {
    let d = '';
    for (let i = 0; i < 64; i++) { const p = i / 64 * Math.PI * 2, q = r * lump(p); d += `${i ? 'L' : 'M'}${f1(cx + q * Math.cos(p))} ${f1(cy + q * Math.sin(p))}`; }
    return d + 'Z';
  }
  // 나무: 밑동 (x, y), 크기 s
  function tree(x, y, s = 1, toy = false) {
    const id = 'tr' + (++uid), H = HC * s, r = RC * s, w = TW * s, cy = y - H;
    const leaf = (dx, dy, k) => `<path d="M${f1(x + (dx - k) * s)} ${f1(cy + dy * s)} q${f1(k * .4 * s)} ${f1(-k * .9 * s)} ${f1(k * s)} ${f1(-k * .5 * s)} q${f1(k * .7 * s)} ${f1(-k * .3 * s)} ${f1(k * s)} ${f1(k * .6 * s)}" />`;
    return `<defs><linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b07a48"/><stop offset=".55" stop-color="#8a5a33"/><stop offset="1" stop-color="#5e3a1e"/></linearGradient>
      <radialGradient id="${id}c" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#a5e06a"/><stop offset=".55" stop-color="#54b348"/><stop offset="1" stop-color="#23703a"/></radialGradient></defs>
      ${toy ? `<ellipse cx="${x}" cy="${y + 2}" rx="${30 * s}" ry="${9 * s}" fill="#caa06a" stroke="#8a6236" stroke-width="${3 * s}"/>` : ''}
      <path d="M${x - w * 1.5} ${y} Q${x - w} ${y - 8 * s} ${x - w * .9} ${y - 30 * s} L${x - w * .65} ${cy} L${x + w * .65} ${cy} L${x + w * .9} ${y - 30 * s} Q${x + w} ${y - 8 * s} ${x + w * 1.5} ${y} Q${x} ${y + 4 * s} ${x - w * 1.5} ${y}Z" fill="url(#${id}t)" stroke="#4a2c14" stroke-width="${2.5 * s}" stroke-linejoin="round"/>
      <path d="M${x - 3 * s} ${y - 6 * s} L${x - 2 * s} ${y - 40 * s} M${x + 4 * s} ${y - 20 * s} L${x + 3 * s} ${y - 64 * s}" stroke="#4a2c14" stroke-width="${1.8 * s}" stroke-linecap="round" opacity=".55" fill="none"/>
      <path d="${crownPath(x, cy, r)}" fill="url(#${id}c)" stroke="#1f5c30" stroke-width="${3.5 * s}" stroke-linejoin="round"/>
      <g fill="none" stroke="#2b7a3c" stroke-width="${3 * s}" stroke-linecap="round" opacity=".75">${leaf(-18, 8, 14)}${leaf(16, 24, 13)}${leaf(14, -12, 12)}${leaf(-10, 34, 12)}${leaf(28, 4, 10)}</g>
      <g fill="none" stroke="#d6f7a8" stroke-width="${3.5 * s}" stroke-linecap="round" opacity=".8">${leaf(-22, -18, 12)}${leaf(-4, -34, 10)}</g>`;
  }
  // 그림자: 빛이 나란히 올 때. a = 땅에서 그림자가 뻗는 방향, alt = 빛(해)의 높이(도), g = 자라는 정도
  function shadow(x, y, s, alt, a = [1, 0], g = 1, op = .46) {
    if (g <= 0) return '';
    const H = HC * s, r = RC * s, w = TW * s, A = alt * RAD, k = (alt >= 90 ? 0 : 1 / Math.tan(A)) * g, sn = Math.max(.2, Math.sin(A));
    const sx = (gx, gd) => `${f1(x + gx)} ${f1(y + gd * DS)}`;
    const cx = a[0] * H * k, cd = a[1] * H * k, stretch = 1 + (1 / sn - 1) * g;
    let d = '';
    for (let i = 0; i < 64; i++) {
      const p = i / 64 * Math.PI * 2, q = r * lump(p), u = q * Math.cos(p) * stretch, v = q * Math.sin(p);
      d += `${i ? 'L' : 'M'}${sx(cx + a[0] * u - a[1] * v, cd + a[1] * u + a[0] * v)}`;
    }
    const trunk = `M${sx(-a[1] * w, a[0] * w)}L${sx(cx - a[1] * w * .8, cd + a[0] * w * .8)}L${sx(cx + a[1] * w * .8, cd - a[0] * w * .8)}L${sx(a[1] * w, -a[0] * w)}Z`;
    return `<g class="shx-shadow" opacity="${op}"><path d="${d}Z" fill="#1b2340"/><path d="${trunk}" fill="#1b2340"/></g>`;
  }
  // 그림자 끝까지의 길이 (나란한 빛, 옆에서 본 값)
  const tipLen = (s, alt) => (alt >= 90 ? 0 : HC * s / Math.tan(alt * RAD)) + RC * s / Math.sin(alt * RAD);

  function sunArt(x, y, r = 34) {
    let rays = '';
    for (let i = 0; i < 12; i++) { const a = i * 30 * RAD; rays += `M${f1(x + Math.cos(a) * (r + 9))} ${f1(y + Math.sin(a) * (r + 9))}L${f1(x + Math.cos(a) * (r + 22))} ${f1(y + Math.sin(a) * (r + 22))}`; }
    return `<circle cx="${x}" cy="${y}" r="${r + 26}" fill="#ffe27a" opacity=".3"/><path d="${rays}" stroke="#ffb703" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="#f59f00" stroke-width="4"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="#fff3b0"/>`;
  }
  // 손전등: 렌즈 끝이 (0,0), 오른쪽을 향함
  function torch(x, y, deg, on, sc = 1) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)}) scale(${sc})">
      <rect x="-84" y="-14" width="56" height="28" rx="9" fill="#3b4a6b" stroke="#1f2a44" stroke-width="3"/>
      <path d="M-30 -14 L-10 -23 L-2 -23 Q2 -23 2 -19 L2 19 Q2 23-2 23 L-10 23 L-30 14 Z" fill="#56688f" stroke="#1f2a44" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-74 -14v28 M-66 -14v28 M-58 -14v28" stroke="#283557" stroke-width="3"/>
      <rect x="-48" y="-20" width="14" height="8" rx="3" fill="#ff7a59" stroke="#1f2a44" stroke-width="2"/>
      <path d="M-80 -8 L-32 -8" stroke="#8fa3cc" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="1" cy="0" rx="6" ry="19" fill="${on ? '#fff3a0' : '#aeb9ce'}" stroke="#1f2a44" stroke-width="2.5"/></g>`;
  }

  /* ---------- 손전등 실험 (방 안) ---------- */
  const TX = 270, TR = 180, ANG = { low: 20, mid: 45, high: 68, top: 90 };
  const torchAt = deg => [TX - TR * Math.cos(deg * RAD), GY - HC - TR * Math.sin(deg * RAD)];
  function labSVG(deg, on, g = on ? 1 : 0, cls = '') {
    const [lx, ly] = torchAt(deg), A = deg * RAD, ux = Math.cos(A), uy = Math.sin(A), nx = -uy, ny = ux, L = 640, cid = 'bm' + (++uid);
    const beam = on ? `<clipPath id="${cid}"><rect width="800" height="452"/></clipPath><path clip-path="url(#${cid})" d="M${f1(lx + nx * 17)} ${f1(ly + ny * 17)}L${f1(lx + ux * L + nx * 150)} ${f1(ly + uy * L + ny * 150)}L${f1(lx + ux * L - nx * 150)} ${f1(ly + uy * L - ny * 150)}L${f1(lx - nx * 17)} ${f1(ly - ny * 17)}Z" fill="#fff0a0" opacity=".24"/>` : '';
    const dots = Object.values(ANG).map(a => { const p = torchAt(a); return `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="6" fill="#fff" opacity=".45"/>`; }).join('');
    const arc = `<path d="M${torchAt(ANG.low).map(f1).join(' ')}A${TR} ${TR} 0 0 1 ${torchAt(90).map(f1).join(' ')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 10" opacity=".4"/>`;
    return `<svg class="shx-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="방 안에서 장난감 나무를 손전등으로 비추는 실험">
      <rect width="800" height="500" rx="28" fill="${on ? '#56628a' : '#465078'}"/>
      <path d="M0 330 H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="${on ? '#f3dcb0' : '#cdb78f'}"/>
      <path d="M0 330 H800" stroke="#8a7350" stroke-width="4"/>
      <path d="M0 372H800 M0 436H800 M120 330V372 M430 330V372 M660 330V372 M260 372V436 M560 372V436 M90 436V500 M400 436V500 M700 436V500" stroke="#b8985f" stroke-width="2" opacity=".55"/>
      ${arc}${dots}${beam}${shadow(TX, GY, 1, deg, [1, 0], g)}${tree(TX, GY, 1, true)}${torch(lx, ly, deg, on)}
    </svg>`;
  }
  const labThumb = deg => labSVG(deg, true, 1, 'thumb');

  /* ---------- 바깥: 남쪽을 보고 선 모습 (왼쪽 동쪽, 오른쪽 서쪽). 서울, 춘분·추분 무렵 ---------- */
  function sunDir(hr) {
    const g = sunGeo(hr), hy = Math.hypot(g.E, g.N) || 1;
    return { alt: g.alt, a: [g.E / hy, -g.N / hy], E: g.E, U: g.U };
  }
  const sunPos = (hr, x0) => { const q = sunDir(hr); return [x0 - q.E * 330, 322 - q.U * 325]; };
  const skyOf = hr => hr < 10 ? ['#ffd9b0', '#eaf6ff'] : hr > 14 ? ['#ffc48f', '#ffeccf'] : ['#9fd6ff', '#eef9ff'];
  function ground(w = 800) {
    return `<path d="M0 320 Q${w * .3} 300 ${w * .55} 320 T${w} 316 V472 Q${w} 500 ${w - 28} 500 H28 Q0 500 0 472Z" fill="#a7dd7c"/>
      <path d="M0 356 Q${w * .5} 340 ${w} 356 V472 Q${w} 500 ${w - 28} 500 H28 Q0 500 0 472Z" fill="#b9e58d"/>
      <g stroke="#6fae4c" stroke-width="3" stroke-linecap="round" fill="none"><path d="M54 372l5-12 5 12 M700 366l5-12 5 12 M300 478l5-12 5 12 M560 484l5-12 5 12 M748 450l5-12 5 12 M240 488l5-12 5 12"/></g>`;
  }
  // hr: 8 아침 · 12 점심 · 16 저녁. o.sun 해 보이기, o.sh 그림자 정도(0~1)
  function yardSVG(hr, o = {}) {
    const id = 'sky' + (++uid), x0 = 390, s = .9, q = sunDir(hr), sk = skyOf(hr), [sx, sy] = sunPos(hr, x0);
    const spots = o.spots ? [[8, '①'], [12, '②'], [16, '③']].map(([t, n]) => { const [px, py] = sunPos(t, x0); return o.found === t ? sunArt(px, py, 30) : `<circle cx="${f1(px)}" cy="${f1(py)}" r="34" fill="#fff" opacity=".85" stroke="#f59f00" stroke-width="4" stroke-dasharray="9 8"/><text x="${f1(px)}" y="${f1(py + 14)}" font-size="40" text-anchor="middle" fill="#7a4b00">${n}</text>`; }).join('') : '';
    return `<svg class="shx-svg ${o.cls || ''}" viewBox="0 0 800 500" role="img" aria-label="${o.label || '마당의 나무와 그림자'}">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs>
      <rect width="800" height="500" rx="28" fill="url(#${id})"/>
      ${o.sun ? sunArt(sx, sy) : ''}${spots}${ground()}
      ${shadow(x0, GY, s, q.alt, q.a, o.sh == null ? 1 : o.sh)}${tree(x0, GY, s)}
      ${o.dirs ? '<g font-size="30" fill="#31572c"><text x="24" y="346">동쪽</text><text x="776" y="346" text-anchor="end">서쪽</text></g>' : ''}
    </svg>`;
  }
  const sunLen = (hr, s = .9) => tipLen(s, sunDir(hr).alt);
  function hookSVG() {
    const panel = (ox, hr, label) => {
      const q = sunDir(hr), sk = skyOf(hr), id = 'hk' + (++uid);
      return `<g transform="translate(${ox} 0)"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient><clipPath id="${id}c"><rect width="392" height="500" rx="28"/></clipPath></defs>
        <g clip-path="url(#${id}c)"><rect width="392" height="500" fill="url(#${id})"/><path d="M0 290 Q120 270 220 290 T392 286 V500 H0Z" fill="#a7dd7c"/><path d="M0 326 Q200 310 392 326 V500 H0Z" fill="#b9e58d"/>
        ${shadow(108, 390, .7, q.alt, q.a)}${tree(108, 390, .7)}</g>
        <rect x="126" y="34" width="140" height="62" rx="31" fill="#fff" stroke="#cfe2f2" stroke-width="4"/><text x="196" y="78" font-size="40" text-anchor="middle" fill="#1d3b57">${label}</text></g>`;
    };
    return `<svg class="shx-svg" viewBox="0 0 800 500" role="img" aria-label="같은 나무의 아침 그림자와 점심 그림자">${panel(0, 8, '아침')}${panel(408, 12, '점심')}</svg>`;
  }
  function tallSVG(on, g = on ? 1 : 0) {
    const id = 'tl' + (++uid);
    return `<svg class="shx-svg" viewBox="0 0 800 500" role="img" aria-label="작은 나무와 큰 나무">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcff"/><stop offset="1" stop-color="#eef9ff"/></linearGradient></defs>
      <rect width="800" height="500" rx="28" fill="url(#${id})"/>${ground()}
      ${shadow(130, GY, .6, 45, [1, 0], g)}${shadow(460, GY, 1.15, 45, [1, 0], g)}${tree(130, GY, .6)}${tree(460, GY, 1.15)}
      <g font-size="34" text-anchor="middle" fill="#1d3b57" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round"><text x="130" y="468">작은 나무</text><text x="460" y="468">큰 나무</text></g>
    </svg>`;
  }

  /* ---------- 빛이 곧게 가는 그림 (옆에서 본 빛줄기) ---------- */
  // 땅의 xf 로 가는 빛줄기가 나무에 막히는 곳. 막히지 않으면 null
  function blocked(xf, x0, alt) {
    const c = Math.cos(alt * RAD), s = Math.sin(alt * RAD);
    for (let u = 700; u >= 0; u -= 1.5) {
      const px = xf - u * c, py = GY - u * s;
      if (Math.hypot(px - x0, py - (GY - HC)) < RC * .99 || (Math.abs(px - x0) < TW * .7 && py > GY - HC)) return [px, py];
    }
    return null;
  }
  function ray(xf, alt, o = {}) {
    const c = Math.cos(alt * RAD), s = Math.sin(alt * RAD), L = Math.min(o.len || 560, (GY - 16) / s);
    const x1 = xf - L * c, y1 = GY - L * s, end = o.end || [xf, GY];
    const mx = x1 + (end[0] - x1) * .4, my = y1 + (end[1] - y1) * .4, col = o.col || '#f59f00', w = o.w || 5;
    return `<g opacity="${o.op == null ? 1 : o.op}"><path d="M${f1(x1)} ${f1(y1)}L${f1(end[0])} ${f1(end[1])}" stroke="#fff" stroke-width="${w + 5}" stroke-linecap="round" opacity=".85"/><path d="M${f1(x1)} ${f1(y1)}L${f1(end[0])} ${f1(end[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${o.dash ? 'stroke-dasharray="14 10"' : ''}/>
      <path d="M-14-10L4 0L-14 10Z" transform="translate(${f1(mx)} ${f1(my)}) rotate(${alt})" fill="${col}" stroke="#fff" stroke-width="2"/></g>`;
  }
  const paper = label => `<svg class="shx-svg" viewBox="0 0 800 500" role="img" aria-label="${label}"><rect width="800" height="500" rx="28" fill="#eaf6ff"/><path d="M0 ${GY - 34} H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#f3dcb0"/><path d="M0 ${GY - 34}H800" stroke="#8a7350" stroke-width="4"/><path d="M0 ${GY}H800" stroke="#c9a86c" stroke-width="3"/>`;
  const tag = (x, y, t, col = '#1d3b57', fs = 32) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  function conceptSVG(n) {
    const x0 = 250, alt = 36, far = x0 + tipLen(1, alt);
    let body = '';
    if (n < 3) {
      const hits = [x0 - 120, x0 - 30, x0 + 70, x0 + 165, far + 105, far + 215];
      body += shadow(x0, GY, 1, alt, [1, 0], 1, n === 0 ? .16 : .5) + tree(x0, GY, 1);
      hits.forEach(xf => {
        const b = blocked(xf, x0, alt);
        body += ray(xf, alt, { end: b || undefined, op: n === 1 ? (b ? 1 : .22) : n === 2 ? .2 : 1 });
      });
      if (n === 1) body += tag((x0 + far) / 2 + 20, 458, '그림자', '#1b2340');
      if (n === 2) body += ray(far, alt, { col: '#e8590c', w: 8 }) + `<circle cx="${f1(far)}" cy="${GY}" r="13" fill="#e8590c" stroke="#fff" stroke-width="5"/>` + tag(far, 458, '그림자 끝', '#c2410c');
    } else {
      const lo = 25, hi = 62, fl = x0 + tipLen(1, lo), fh = x0 + tipLen(1, hi);
      body += shadow(x0, GY, 1, lo, [1, 0], 1, .26) + shadow(x0, GY, 1, hi, [1, 0], 1, .42) + tree(x0, GY, 1)
        + ray(fl, lo, { col: '#e8590c', w: 7, len: 520 }) + ray(fh, hi, { col: '#0b63c5', w: 7 })
        + `<circle cx="${f1(fl)}" cy="${GY}" r="12" fill="#e8590c" stroke="#fff" stroke-width="5"/><circle cx="${f1(fh)}" cy="${GY}" r="12" fill="#0b63c5" stroke="#fff" stroke-width="5"/>`
        + tag(fh, 456, '위에서 온 빛', '#0b63c5') + tag(fl + 30, 456, '낮게 온 빛', '#c2410c');
    }
    return paper('빛이 곧게 나아가 그림자가 생기는 모습') + body + '</svg>';
  }
  // 그림자 끝 찾기: 빛줄기를 나무 꼭대기까지만 보여 줌
  const EX = 230, EA = 30, FLAGS = [[410, '①'], [EX + tipLen(1, EA), '②'], [722, '③']];
  function endSVG(solved) {
    const A = EA * RAD, tx = EX + RC * Math.sin(A), ty = GY - HC - RC * Math.cos(A), x1 = tx - 185 * Math.cos(A), y1 = ty - 185 * Math.sin(A);
    const flag = ([x, n], i) => `<g><path d="M${f1(x)} ${GY}V${GY - 74}" stroke="#5c6674" stroke-width="7" stroke-linecap="round"/><path d="M${f1(x + 3)} ${GY - 76}h48l-10 17 10 17h-48Z" fill="${solved && i === 1 ? '#22c55e' : '#ff8fa3'}" stroke="#7a2233" stroke-width="3" stroke-linejoin="round"/><circle cx="${f1(x)}" cy="${GY + 46}" r="27" fill="#fff" stroke="#5c6674" stroke-width="4"/><text x="${f1(x)}" y="${GY + 58}" font-size="34" text-anchor="middle" fill="#1d3b57">${n}</text></g>`;
    const more = solved ? `<path d="M${f1(tx)} ${f1(ty)}L${f1(FLAGS[1][0])} ${GY}" stroke="#e8590c" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>` : '';
    return paper('손전등 빛이 나무 꼭대기를 스쳐 가는 그림') + `${solved ? shadow(EX, GY, 1, EA) : ''}${tree(EX, GY, 1, true)}
      <path d="M${f1(x1)} ${f1(y1)}L${f1(tx)} ${f1(ty)}" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M${f1(x1)} ${f1(y1)}L${f1(tx)} ${f1(ty)}" stroke="#f59f00" stroke-width="7" stroke-linecap="round"/>
      ${more}${torch(x1, y1, EA, true, .9)}${FLAGS.map(flag).join('')}</svg>`;
  }

  /* ---------- 밤의 가로등 (한 점에서 퍼지는 빛) ---------- */
  const LX = 150, LY = 80, NEAR = 92, FAR = 330;
  function lampSVG(d) {
    const s = .7, H = HC * s, r = RC * s, w = TW * s, x = LX + d, cy = GY - H;
    const dx = x - LX, dy = cy - LY, dist = Math.hypot(dx, dy), th = Math.atan2(dy, dx), be = Math.asin(r / dist);
    const hit = a => LX + (GY - LY) * Math.cos(a) / Math.sin(a);
    const near = hit(th + be), far = hit(th - be), t = (GY - LY) / (cy - LY), tipX = x + dx * H / (GY - LY - H);
    return `<svg class="shx-svg" viewBox="0 0 800 500" role="img" aria-label="밤에 가로등 아래 서 있는 나무">
      <rect width="800" height="500" rx="28" fill="#1f2a52"/>
      <g fill="#fff" opacity=".85"><circle cx="330" cy="60" r="3"/><circle cx="470" cy="130" r="2.5"/><circle cx="590" cy="52" r="3.5"/><circle cx="716" cy="160" r="2.5"/><circle cx="650" cy="250" r="2"/><circle cx="392" cy="200" r="2"/></g>
      <path d="M0 340 H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#8b93a8"/><path d="M0 340H800" stroke="#5d647a" stroke-width="4"/>
      <path d="M${LX - 20} ${LY + 6}L16 ${GY + 66}L786 ${GY + 66}L${LX + 26} ${LY + 6}Z" fill="#ffe58a" opacity=".17"/>
      <g class="shx-shadow" opacity=".55"><ellipse cx="${f1((near + far) / 2)}" cy="${GY}" rx="${f1((far - near) / 2)}" ry="${f1(r * t * DS)}" fill="#141a33"/><path d="M${x} ${f1(GY - w * DS)}L${f1(tipX)} ${f1(GY - w * DS)}L${f1(tipX)} ${f1(GY + w * DS)}L${x} ${f1(GY + w * DS)}Z" fill="#141a33"/></g>
      ${tree(x, GY, s, true)}
      <path d="M56 ${GY}V92Q56 56 96 56H132" fill="none" stroke="#c4ccdc" stroke-width="13" stroke-linecap="round"/><path d="M36 ${GY}h40" stroke="#c4ccdc" stroke-width="12" stroke-linecap="round"/>
      <path d="M118 80Q122 48 ${LX} 46Q178 48 182 80Z" fill="#46567e" stroke="#c4ccdc" stroke-width="4" stroke-linejoin="round"/><circle cx="${LX}" cy="${LY + 2}" r="34" fill="#ffe58a" opacity=".35"/><ellipse cx="${LX}" cy="${LY + 2}" rx="24" ry="11" fill="#fff3a0"/>
    </svg>`;
  }

  /* =========================================================
     화면
     ========================================================= */
  const css = `
  #shx{background:linear-gradient(180deg,#ffe7c2 0%,#fff4e2 45%,#fffaf0 100%);color:#1d3b57;word-break:keep-all}
  #shx button{font-family:inherit;cursor:pointer}
  #shx em{font-style:normal;color:#0b63c5}
  .shx-top{display:flex;align-items:center;gap:10px;padding:8px 14px;flex:none}
  .shx-top b{font-weight:normal;font-size:clamp(20px,2.8vmin,28px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
  .shx-top .iconbtn{flex:none}
  .shx-count{font-size:clamp(17px,2.2vmin,22px);background:#fff;border-radius:99px;padding:4px 14px;white-space:nowrap;box-shadow:0 3px 0 rgba(122,75,0,.12)}
  .shx-prog{height:10px;background:rgba(122,75,0,.12);border-radius:99px;margin:0 16px;overflow:hidden;flex:none}
  .shx-prog i{display:block;height:100%;background:linear-gradient(90deg,#ffd23f,#ff922b);border-radius:99px;transition:width .3s}
  .shx-main{flex:1;min-height:0;display:flex;gap:14px;padding:10px 14px}
  .shx-art{flex:1.3;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:26px;box-shadow:0 5px 0 rgba(122,75,0,.09);padding:8px;overflow:hidden}
  .shx-svg{width:100%;height:100%;display:block;font-family:'Jua',sans-serif}
  .shx-panel{flex:1;min-width:0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding:2px 2px 16px}
  .shx-panel>*{flex:none;scroll-margin:12px}
  .shx-go,.shx-opt{scroll-margin:12px}
  .shx-say,.shx-why,.shx-hint,.shx-warn{border-radius:22px;padding:14px 18px;font-size:clamp(22px,3.3vmin,34px);line-height:1.45}
  .shx-say{background:#fff;box-shadow:0 4px 0 rgba(122,75,0,.09)}
  .shx-say small{display:block;font-size:.72em;color:#51708f;margin-top:6px}
  .shx-why{background:#e7fbee;border:3px solid #7fd8a8;font-size:clamp(21px,3.1vmin,31px)}
  .shx-hint{background:#fff6e2;border:3px solid #f7c66a;font-size:clamp(20px,2.9vmin,28px)}
  .shx-warn{background:#ffe9e9;border:3px solid #ff9d9d;font-size:clamp(19px,2.7vmin,27px);padding:10px 14px}
  .shx-opts{display:grid;grid-template-columns:1fr;gap:10px}
  .shx-opts.c2{grid-template-columns:1fr 1fr}
  .shx-opts.c3{grid-template-columns:repeat(3,1fr)}
  .shx-opt{background:#fff;border:3px solid #f1dcb8;border-radius:20px;padding:12px;font-size:clamp(21px,3.1vmin,31px);color:#1d3b57;line-height:1.3;min-height:62px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 4px 0 rgba(122,75,0,.09)}
  .shx-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .shx-opt.ok{border-color:#22c55e;background:#e7fbee}
  .shx-opt.no{border-color:#f59e0b;background:#fff6e2}
  .shx-opt:disabled{opacity:.55;cursor:default}
  .shx-opt.ok:disabled,.shx-opt.sel:disabled{opacity:1}
  .shx-go{border:0;border-radius:22px;padding:14px;font-size:clamp(23px,3.4vmin,33px);color:#fff;background:linear-gradient(#ffb02e,#f08c00);box-shadow:0 5px 0 #b86a00}
  .shx-go.sub{background:#fff;color:#8a5200;box-shadow:0 4px 0 rgba(122,75,0,.18);border:3px solid #f1c784;font-size:clamp(20px,2.9vmin,28px)}
  .shx-go.rec{background:linear-gradient(#ff7a8a,#e5383b);box-shadow:0 5px 0 #a4161a}
  .shx-go:disabled{opacity:.45}
  .shx-stack{display:grid;gap:8px}
  .shx-res{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:8px 12px;font-size:clamp(19px,2.8vmin,28px);line-height:1.35;box-shadow:0 3px 0 rgba(122,75,0,.08)}
  .shx-res>.shx-svg{flex:none;width:clamp(96px,15vmin,150px);height:auto;border-radius:10px}
  .shx-res>div{flex:1;min-width:0}
  .shx-res b{font-weight:normal;color:#0b63c5}
  .shx-res small{display:block;font-size:.76em;color:#6b7f95}
  .shx-bar{display:block;height:13px;border-radius:99px;background:#3d466e;margin:4px 0;min-width:8px}
  .shx-bottom{display:flex;gap:10px;padding:8px 14px 12px;flex:none}
  .shx-bottom button{border:0;border-radius:20px;padding:12px;font-size:clamp(21px,3vmin,30px)}
  .shx-prev{flex:none;min-width:120px;background:#fff;color:#8a5200;box-shadow:0 5px 0 rgba(122,75,0,.18)}
  .shx-next{flex:1;background:linear-gradient(#4ade80,#22c55e);color:#fff;box-shadow:0 5px 0 #15803d}
  .shx-next:disabled{background:#dfe3e8;color:#7d8fa3;box-shadow:0 5px 0 #c3ccd6;cursor:default}
  .shx-card{background:#fff;border-radius:22px;border:4px solid transparent;padding:12px 16px;font-size:clamp(21px,3.1vmin,31px);line-height:1.45;opacity:.55;box-shadow:0 4px 0 rgba(122,75,0,.08);text-align:left;color:#1d3b57}
  .shx-card.on{opacity:1;border-color:#2a8fd8}
  .shx-card i{font-style:normal;display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#2a8fd8;color:#fff;margin-right:8px;font-size:.85em}
  .shx-cards{display:grid;gap:10px}
  .shx-mind{background:#fff;border-radius:22px;padding:12px 16px;font-size:clamp(21px,3vmin,30px);line-height:1.4;box-shadow:0 4px 0 rgba(122,75,0,.09)}
  .shx-mind b{font-weight:normal;display:block;color:#51708f;font-size:.82em;margin-bottom:4px}
  .shx-mind .shx-go{margin-top:8px;width:100%}
  #shx.port .shx-main{flex-direction:column;gap:8px;padding:8px 10px}
  #shx.port .shx-art{flex:none;height:34%;padding:4px}
  #shx.port .shx-panel{flex:1}
  #shx.port .shx-bottom{padding:6px 10px 10px}
  #shx.port .shx-prev{min-width:92px}
  #shx.port .shx-say,#shx.port .shx-why{font-size:20px;padding:10px 14px}
  #shx.port .shx-opt,#shx.port .shx-card,#shx.port .shx-go,#shx.port .shx-mind{font-size:19px}
  #shx.port .shx-hint,#shx.port .shx-warn,#shx.port .shx-res{font-size:18px}
  #shx.port .shx-opt{padding:8px;min-height:50px}
  #shx.port .shx-res>.shx-svg{width:92px}
  #shx.low .shx-top{padding:5px 12px}
  #shx.low .shx-top .iconbtn{width:40px;height:40px;font-size:20px}
  #shx.low .shx-main{padding:7px 12px;gap:12px}
  #shx.low .shx-bottom{padding:5px 12px 8px}
  #shx.low .shx-bottom button{padding:8px;font-size:21px}
  #shx.low .shx-panel{gap:8px}
  #shx.low .shx-say{font-size:20px;line-height:1.4;padding:10px 14px;border-radius:18px}
  #shx.low .shx-opt,#shx.low .shx-go,#shx.low .shx-mind{font-size:19px}
  #shx.low .shx-opt{min-height:48px;padding:7px 8px;border-radius:16px}
  #shx.low .shx-go{padding:10px;border-radius:18px}
  #shx.low .shx-card{font-size:19px;padding:8px 12px;line-height:1.4}
  #shx.low .shx-why{font-size:19px;line-height:1.4;padding:8px 12px}
  #shx.low .shx-hint,#shx.low .shx-warn,#shx.low .shx-res{font-size:17px;padding:7px 12px}
  #shx.low .shx-res>.shx-svg{width:90px}
  #shx.tiny .shx-say,#shx.tiny .shx-why{font-size:17px;padding:7px 10px}
  #shx.tiny .shx-opt,#shx.tiny .shx-go,#shx.tiny .shx-card,#shx.tiny .shx-mind{font-size:16px;min-height:40px;padding:6px}
  #shx.tiny .shx-top .iconbtn{width:36px;height:36px;font-size:18px}
  #shx.tiny .shx-bottom button{padding:6px;font-size:18px}
  .shx-pd .shx-pd-row{margin:10px 0;line-height:1.55;font-size:17px}
  .shx-pd audio{width:100%;max-width:360px;display:block;margin-top:6px}
  .shx-pd ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6}
  .shx-pd summary{font-size:18px;margin-top:8px}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'shx';
  $('#app').appendChild(scr);
  scr.innerHTML = `<div class="shx-top"><button class="iconbtn" data-x aria-label="나가기">✕</button><b>🔦 그림자는 왜 길어질까?</b><button class="iconbtn" data-reset aria-label="처음부터 다시">↺</button><button class="iconbtn" data-say aria-label="다시 듣기">🔊</button><span class="shx-count"></span></div>
    <div class="shx-prog"><i></i></div><div class="shx-main"><div class="shx-art"></div><div class="shx-panel"></div></div>
    <div class="shx-bottom"><button class="shx-prev">◀ 이전</button><button class="shx-next">다음 ▶</button></div>`;
  const art = $('.shx-art', scr), panel = $('.shx-panel', scr), btnNext = $('.shx-next', scr), btnPrev = $('.shx-prev', scr);

  function fitScr() {
    const w = scr.clientWidth, h_ = scr.clientHeight; if (!w || !h_) return;
    const port = w < h_ || w < 640;
    scr.classList.toggle('port', port);
    scr.classList.toggle('low', !port && h_ < 700);
    scr.classList.toggle('tiny', !port && h_ < 440);
  }
  addEventListener('resize', () => setTimeout(fitScr, 100));
  let st = null, my = null, back = 'today', spoken = '', review = null, mr = null, stream = null, recTimer = null;
  const alive = () => my && my.alive && G === my && scr.classList.contains('on');
  const keep = () => { D.cur = st; save_(); };
  const later = (fn, ms) => { const tok = panel.dataset.tok; setTimeout(() => { if (alive() && panel.dataset.tok === tok) fn(); }, ms); };
  function speak(t) { spoken = t.replace(/<[^>]+>/g, ' '); say(spoken); }
  // ms 동안 0→1. 화면이 바뀌면 그만둠
  function anim(ms, frame, done) {
    const tok = panel.dataset.tok; let t0 = null, ended = false;
    const end = () => { if (ended || panel.dataset.tok !== tok || !alive()) return; ended = true; frame(1); done && done(); };
    const step = now => { if (ended || panel.dataset.tok !== tok) return; if (t0 == null) t0 = now; const p = Math.min(1, (now - t0) / ms); if (p >= 1) return end(); frame(p * p * (3 - 2 * p)); requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(end, ms + 500);
  }
  function stopRec(discard) {
    try { if (mr && mr.state === 'recording') { if (discard) mr.onstop = null; mr.stop(); } } catch (e) { }
    if (discard) { clearTimeout(recTimer); try { stream && stream.getTracks().forEach(x => x.stop()); } catch (e) { } mr = null; }
  }
  const el = html => h(html);
  const add = html => { const n = el(html); panel.appendChild(n); return n; };
  const reveal = n => setTimeout(() => { try { n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }, 60);
  function next(label, on) { btnNext.textContent = label || '다음 ▶'; btnNext.disabled = !on; }
  const ready = label => next(label, true);
  function miss(btn, key, hint, review_) {
    st.wrong[key] = (st.wrong[key] || 0) + 1; keep();
    bad(btn, { silent: true, msg: '다시 생각해 봐요' });
    let h_ = $('.shx-hint', panel);
    if (!h_) h_ = add('<div class="shx-hint"></div>');
    h_.innerHTML = `💡 ${hint}`; speak(hint);
    if (review_ && !$('[data-review]', panel)) { const b = add('<button class="shx-go sub" data-review>🔦 손전등 실험 다시 보기</button>'); b.onclick = goReview; }
    reveal(h_);
  }
  // 고르는 문제: 맞히기 전에는 다음으로 못 감
  function ask(key, q, opts, answer, hint, why, done, o = {}) {
    const head = add(`<div class="shx-say">${q}</div>`);
    const box = add(`<div class="shx-opts ${o.cls || ''}"></div>`);
    const finish = btn => {
      $$('.shx-opt', box).forEach(x => { x.disabled = true; x.classList.remove('no'); });
      btn.classList.add('ok'); $$('.shx-hint,[data-review]', panel).forEach(x => x.remove());
      const w = add(`<div class="shx-why">${why}</div>`); reveal(w);
    };
    (o.keepOrder ? opts : shuffle(opts)).forEach(t => {
      const b = el(`<button class="shx-opt">${t}</button>`); box.appendChild(b);
      b.onclick = () => {
        if (b.disabled) return;
        if (t !== answer) { $$('.shx-opt', box).forEach(x => x.classList.remove('no')); return miss(b, key, hint, o.review); }
        good(b, { silent: true }); finish(b); speak(why); done(true);
      };
    });
    // 보기를 다 놓은 뒤에 맞힌 상태를 되살려야 모든 보기가 잠겨요
    if (o.solved) finish($$('.shx-opt', box).find(x => x.textContent === el(`<i>${answer}</i>`).textContent));
    if (o.solved) done(false); else speak(q);
    return head;
  }
  // 예상(둘 중 하나) → 까닭 → 해 보기 단추. 단추를 누르기 전에는 결과가 안 보임
  function predict(work, q, picks, whys, goLabel, run) {
    work.innerHTML = `<div class="shx-say">${q}</div><div class="shx-opts c2" data-p></div>`; speak(q);
    let p = null, why = null;
    const pbox = $('[data-p]', work);
    picks.forEach(([val, label]) => {
      const b = el(`<button class="shx-opt">${label}</button>`); pbox.appendChild(b);
      b.onclick = () => {
        p = val; SFX.pop(); $$('.shx-opt', pbox).forEach(x => x.classList.toggle('sel', x === b));
        if ($('[data-why]', work)) return;
        work.appendChild(el('<div class="shx-say">왜 그렇게 생각해요?</div>'));
        const wb = el('<div class="shx-opts c2" data-why></div>'); work.appendChild(wb);
        whys.forEach(w => {
          const c = el(`<button class="shx-opt">${w}</button>`); wb.appendChild(c);
          c.onclick = () => {
            why = w; SFX.pop(); $$('.shx-opt', wb).forEach(x => x.classList.toggle('sel', x === c));
            if ($('[data-go]', work)) return;
            const g = el(`<button class="shx-go" data-go>${goLabel}</button>`); work.appendChild(g); reveal(g);
            g.onclick = () => { const pp = p, ww = why; work.innerHTML = ''; run(pp, ww); };
          };
        });
        reveal(wb);
      };
    });
    reveal(work);
  }

  /* ---------- 녹음 칸 ---------- */
  function recBox(slot, onReady) {
    const rec = st[slot];
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const box = el(`<div class="shx-opts">${can ? `<button class="shx-go" data-r>🎙️ ${rec.rec ? '다시 녹음' : '눌러서 말하기'}</button><button class="shx-go sub" data-p ${rec.rec ? '' : 'disabled'}>▶ 내 목소리 듣기</button>` : ''}<button class="shx-go sub" data-s>🗣️ 아빠한테 말로 할게요</button></div>`);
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
  const spokeOne = m => !!(m.rec || m.said);

  /* =========================================================
     단계
     ========================================================= */
  const FIRST = ['나무 키가 달라져서', '해가 가까워졌다 멀어져서', '해가 있는 곳이 달라져서', '잘 모르겠어요'];
  const NOW = ['빛이 낮게 오면 길고, 높이 오면 짧아요', '해가 멀어지면 길어져요', '나무 키가 바뀌어요', '아직 잘 모르겠어요'];
  const WHY = ['빛이 옆에서 비스듬히 와서', '빛이 위에서 내려와서', '빛이 세지거나 약해져서', '그냥 그럴 것 같아서'];
  const NAME = { low: '낮게 비춤', mid: '가운데에서 비춤', high: '높게 비춤', top: '바로 위에서 비춤' };
  const MOVED = { low: '낮게', high: '높게', top: '바로 위로' }, SHONE = { low: '낮게', high: '높게', top: '바로 위에서' };
  const LEN = { low: '아주 길어요', mid: '중간이에요', high: '짧아요', top: '아주 짧아요' };
  const ANS = { low: 'long', high: 'short', top: 'short' };
  const word = p => p === 'long' ? '길어진다' : '짧아진다';
  const barW = (len, max) => Math.round(len / max * 100);
  const trialCard = k => {
    const t = st.trials[k];
    return `<div class="shx-res">${labThumb(ANG[k])}<div>${NAME[k]}: <b>${LEN[k]}</b><i class="shx-bar" style="width:${barW(tipLen(1, ANG[k]), tipLen(1, ANG.low))}%"></i>${t ? `<small>내 예상: ${word(t.p)} (${t.why}) · ${t.p === ANS[k] ? '🎯 예상대로!' : '😮 예상과 달라요!'}</small>` : '<small>처음에 켜 본 빛</small>'}</div></div>`;
  };
  const SUN = [
    { k: 'am', hr: 8, n: '아침 해', q: '<em>아침</em>에는 해가 동쪽에 <em>낮게</em> 떠 있어요. 나무 그림자는?', picks: [['long', '길다'], ['short', '짧다']], ans: 'long', whys: ['해가 낮게 떠 있어서', '해가 높이 떠 있어서', '해가 멀리 있어서', '그냥 그럴 것 같아서'], res: '길어요' },
    { k: 'noon', hr: 12, n: '점심 해', q: '<em>점심</em> 무렵에는 해가 <em>높이</em> 떠 있어요. 나무 그림자는?', picks: [['long', '길다'], ['short', '짧다']], ans: 'short', whys: ['해가 낮게 떠 있어서', '해가 높이 떠 있어서', '해가 가까이 있어서', '그냥 그럴 것 같아서'], res: '짧아요' },
    { k: 'pm', hr: 16, n: '저녁 무렵 해', q: '<em>저녁 무렵</em> 해는 서쪽(오른쪽)에 낮게 있어요. 그림자는 <em>어느 쪽</em>에 생길까요?', picks: [['left', '⬅️ 왼쪽'], ['right', '오른쪽 ➡️']], ans: 'left', whys: ['나무가 해 쪽 빛을 막아서', '그림자는 해를 따라가서', '아침과 똑같아서', '그냥 그럴 것 같아서'], res: '왼쪽으로 길어요' },
  ];
  const sunCard = c => {
    const t = st.sun[c.k], said = c.k === 'pm' ? (t.p === 'left' ? '왼쪽' : '오른쪽') : word(t.p).replace('어진', '').replace('아진', '');
    return `<div class="shx-res">${yardSVG(c.hr, { sun: true, cls: 'thumb' })}<div>${c.n}: <b>${c.res}</b><i class="shx-bar" style="width:${barW(sunLen(c.hr), sunLen(8))}%"></i><small>내 예상: ${c.k === 'pm' ? said : t.p === 'long' ? '길다' : '짧다'} · ${t.p === c.ans ? '🎯 예상대로!' : '😮 예상과 달라요!'}</small></div></div>`;
  };

  const STEPS = [
    /* 1. 질문 */
    function hook() {
      art.innerHTML = hookSVG();
      const t = `${S.name}, 두 그림은 <em>똑같은 나무</em>예요. 그런데 아침 그림자는 길고, 점심 그림자는 짧아요!`;
      add(`<div class="shx-say">${t}<small>나무는 그대로인데, 그림자는 왜 길어졌다 짧아질까요?<br>실험해서 알아내 봐요!</small></div>`);
      speak(t + ' 나무는 그대로인데, 그림자는 왜 길어졌다 짧아질까요? 실험해서 알아내 봐요.');
      ready('궁금해! 시작하기 ▶');
    },
    /* 2. 처음 생각 */
    function first() {
      art.innerHTML = hookSVG();
      const t = '아침 그림자는 <em>왜</em> 점심 그림자보다 길까요? 지금 내 생각을 골라요.';
      add(`<div class="shx-say">${t}<small>맞고 틀린 것은 없어요.</small></div>`); speak(t);
      const box = add('<div class="shx-opts c2"></div>');
      let rb = null;
      const after = () => { if (spokeOne(st.first)) ready(); };
      const showRec = () => {
        if (rb) return;
        add('<div class="shx-say">왜 그렇게 생각해요? <em>“왜냐하면…”</em> 하고 말해 봐요.</div>');
        rb = recBox('first', after); panel.appendChild(rb); reveal(rb);
      };
      FIRST.forEach(o => {
        const b = el(`<button class="shx-opt ${st.first.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { $$('.shx-opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); st.first.pick = o; keep(); showRec(); speak(o + '. 왜 그렇게 생각해요?'); after(); };
      });
      next(null, false);
      if (st.first.pick) { showRec(); after(); }
    },
    /* 3. 아는 것으로 풀어 보기 → 안 풀리는 곳 */
    function tall() {
      art.innerHTML = tallSVG(!!st.tall);
      const work = add('<div class="shx-opts"></div>');
      const after = fresh_ => {
        const why = st.tall === 'big' ? '맞아요! 같은 빛을 받으면 <em>키가 큰 나무</em>의 그림자가 더 길어요.' : '어, 달라요! 같은 빛을 받으면 <em>키가 큰 나무</em>의 그림자가 더 길어요.';
        const w = add(`<div class="shx-why">${why}</div>`); if (fresh_) { speak(why); reveal(w); }
        const go = () => {
          ask('tq', '그런데 처음에 본 아침 나무와 점심 나무는 <em>키가 똑같았어요</em>. 나무 키만 알면 그림자 길이를 알 수 있을까요?',
            ['키만 알면 알 수 있어요', '키만으로는 알 수 없어요'], '키만으로는 알 수 없어요',
            '아침 나무와 점심 나무의 키는 어땠나요? 그림자 길이는요?',
            '맞아요! 키가 같아도 그림자 길이가 달랐어요. <em>나무 말고 무언가</em>가 달라진 거예요. 손전등으로 알아봐요!',
            () => { st.tq = true; keep(); ready('손전등 실험하러 가기 ▶'); }, { solved: st.tq });
        };
        if (fresh_) later(go, 1600); else go();
      };
      next(null, false);
      if (st.tall) return after(false);
      predict(work, '지금 아는 것으로 생각해 봐요. 두 나무에 <em>똑같이</em> 햇빛을 비추면 어느 그림자가 더 길까요?',
        [['small', '작은 나무'], ['big', '큰 나무']], ['키가 커서 빛을 더 높이까지 막아서', '키가 작아서 땅에 가까워서', '둘 다 나무라서', '그냥 그럴 것 같아서'], '☀️ 햇빛 비추기',
        p => anim(900, g => { art.innerHTML = tallSVG(true, g); }, () => { st.tall = p; keep(); after(true); }));
    },
    /* 4. 손전등 실험 */
    function lab() {
      let shown = st.lit ? 'mid' : null;
      art.innerHTML = labSVG(ANG.mid, st.lit);
      const head = add('<div class="shx-say"></div>');
      const keys = add('<div class="shx-opts c3"></div>');
      const work = add('<div class="shx-opts"></div>');
      const stack = add('<div class="shx-stack"></div>');
      let busy = false, deg = ANG.mid, asked = false;
      const count = () => Object.keys(st.trials).length;
      const setHead = t => { head.innerHTML = t; };
      const summary = () => {
        if (asked || count() < 3) return; asked = true;
        keys.style.display = 'none'; setHead('손전등 자리 네 곳을 모두 비춰 봤어요! 아래 결과를 견주어 봐요.');
        if (review) return;
        ask('tsum', '손전등이 <em>낮아질수록</em> 그림자는 어떻게 됐나요?', ['점점 길어졌어요', '점점 짧아졌어요', '늘 똑같았어요'], '점점 길어졌어요',
          '카드의 검은 막대를 견주어 봐요. 낮게 비춘 막대는 길이가 어떤가요?',
          '발견했어요! 나무도, 거리도 그대로인데 <em>빛이 오는 높이</em>만 바꿨더니 그림자 길이가 달라졌어요.',
          () => { st.tsum = true; keep(); ready(); }, { solved: st.tsum });
      };
      const moveTo = (to, done) => { const from = deg; busy = true; anim(600, g => { art.innerHTML = labSVG(from + (to - from) * g, false); }, () => { deg = to; busy = false; done && done(); }); };
      const shine = done => { busy = true; anim(800, g => { art.innerHTML = labSVG(deg, true, Math.max(.02, g)); }, () => { busy = false; done(); }); };
      const buttons = () => {
        keys.innerHTML = '';
        ['low', 'high', 'top'].forEach(k => {
          const b = el(`<button class="shx-opt ${st.trials[k] ? 'ok' : ''}">${{ low: '낮게', high: '높게', top: '바로 위' }[k]}</button>`); keys.appendChild(b);
          b.onclick = () => {
            if (busy) return; SFX.pop();
            $$('.shx-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); work.innerHTML = '';
            if (st.trials[k]) { shown = k; return moveTo(ANG[k], () => shine(() => { })); }
            shown = null;
            moveTo(ANG[k], () => { head.style.display = keys.style.display = stack.style.display = 'none'; panel.scrollTop = 0; predict(work, `손전등을 ${MOVED[k]} 옮겼어요. <em>가운데에서 비출 때</em>보다 그림자가?`, [['long', '길어진다'], ['short', '짧아진다']], WHY, '🔦 손전등 켜기', (p, why) => {
              shine(() => {
                st.trials[k] = { p, why }; st.order.push(k); keep(); shown = k;
                b.classList.add('ok'); b.classList.remove('sel');
                const n = el(trialCard(k)); stack.appendChild(n); reveal(n);
                speak(`${SHONE[k]} 비췄더니 그림자가 ${LEN[k]}`);
                head.style.display = keys.style.display = stack.style.display = '';
                summary();
              });
            }); });
          };
        });
      };
      const begin_ = () => {
        setHead('손전등 자리를 하나 골라요. <small>나무와 손전등 사이의 거리는 똑같아요. 높이만 바꿔요.</small>');
        stack.appendChild(el(trialCard('mid'))); st.order.forEach(k => stack.appendChild(el(trialCard(k))));
        buttons(); summary();
      };
      next(null, false);
      if (review) ready('◀ 하던 곳으로 돌아가기');
      else if (st.tsum) ready();
      if (st.lit) return begin_();
      setHead('방 안에 <em>장난감 나무</em>를 놓았어요. 손전등을 켜서 그림자 길이를 잘 봐 둬요.');
      speak('방 안에 장난감 나무를 놓았어요. 손전등을 켜서 그림자 길이를 잘 봐 둬요.');
      const on = el('<button class="shx-go">🔦 손전등 켜기</button>'); work.appendChild(on);
      on.onclick = () => { on.remove(); shine(() => { st.lit = true; keep(); begin_(); }); };
    },
    /* 5. 개념: 카드 하나 = 그림 한 부분 */
    function concept() {
      const CARDS = [
        '빛은 <em>곧게</em> 나아가요. 꺾여서 나무 뒤로 돌아가지 않아요.',
        '나무가 빛을 <em>막아요</em>. 빛이 닿지 못한 곳이 <em>그림자</em>예요.',
        '그림자 <em>끝</em>은 나무 꼭대기를 <em>살짝 스친 빛</em>이 땅에 닿는 곳이에요.',
        '빛이 <em>낮게</em> 비스듬히 오면 멀리 가서 닿아 그림자가 <em>길고</em>, <em>위에서</em> 오면 가까이 닿아 <em>짧아요</em>.',
      ];
      add('<div class="shx-say">왜 그럴까요? 카드를 하나씩 눌러요.</div>');
      const box = add('<div class="shx-cards"></div>');
      const show_ = i => { $$('.shx-card', box).forEach((c, j) => c.classList.toggle('on', j === i)); art.innerHTML = conceptSVG(i); speak(CARDS[i]); };
      const addCard = i => { const c = el(`<button class="shx-card"><i>${i + 1}</i>${CARDS[i]}</button>`); box.appendChild(c); c.onclick = () => { SFX.pop(); show_(i); }; return c; };
      const more = add('<button class="shx-go">다음 카드 보기 👆</button>');
      const upd = () => { if (st.concept >= CARDS.length) { more.remove(); ready(); } };
      if (!st.concept) { st.concept = 1; keep(); }
      for (let i = 0; i < st.concept; i++) addCard(i);
      next(null, false);
      more.onclick = () => { if (st.concept >= CARDS.length) return; SFX.pop(); const c = addCard(st.concept); st.concept++; keep(); show_(st.concept - 1); upd(); reveal(more.isConnected ? more : c); };
      show_(st.concept - 1); upd();
    },
    /* 6. 오개념 점검 */
    function myth() {
      art.innerHTML = labSVG(ANG.mid, !!st.m2); // 그림자가 보이면 답이 드러나므로 맞힌 뒤에 켬
      const O = '⭕ 맞아요', X = '❌ 아니에요';
      const q2 = () => ask('m2', '친구가 말해요. “그림자는 <em>빛이 있는 쪽</em>에 생겨.” 맞을까요?', [O, X], X,
        '손전등 실험에서 손전등은 왼쪽에 있었어요. 그림자는 어느 쪽에 있었나요?',
        '맞아요! 나무가 빛을 막으니까, 그림자는 <em>빛의 반대쪽</em>에 생겨요.',
        () => { st.m2 = true; keep(); art.innerHTML = labSVG(ANG.mid, true); ready(); }, { solved: st.m2, cls: 'c2', keepOrder: true, review: true });
      next(null, false);
      ask('m1', '친구가 말해요. “저녁에 그림자가 긴 건 <em>해가 멀어져서</em>야.” 맞을까요?', [O, X], X,
        '손전등 실험에서 나무와 손전등 사이 거리는 똑같았어요. 무엇만 바꿨지요?',
        '맞아요! 해까지 거리는 아침에도 저녁에도 거의 같아요. 달라진 건 <em>해의 높이</em>예요.',
        fresh_ => { st.m1 = true; keep(); if (fresh_) later(q2, 1200); else q2(); }, { solved: st.m1, cls: 'c2', keepOrder: true, review: true });
    },
    /* 7. 해와 잇기 */
    function sun() {
      const todo = () => SUN.find(c => !st.sun[c.k]);
      const c0 = todo();
      art.innerHTML = c0 ? yardSVG(c0.hr, { sun: true, sh: 0, dirs: true, label: c0.n + '와 나무' }) : yardSVG(16, { sun: true, dirs: true });
      add('<div class="shx-warn">⚠️ 진짜 해는 <em>눈으로 바로 보면 안 돼요</em>. 눈을 크게 다쳐요!</div>');
      const head = add('<div class="shx-say">이번엔 <em>해</em>를 커다란 손전등이라고 생각해 봐요.</div>');
      const work = add('<div class="shx-opts"></div>');
      const stack = add('<div class="shx-stack"></div>');
      SUN.filter(c => st.sun[c.k]).forEach(c => stack.appendChild(el(sunCard(c))));
      const end = fresh_ => {
        head.style.display = stack.style.display = '';
        head.innerHTML = '해가 <em>낮게</em> 뜬 아침과 저녁 무렵에는 그림자가 <em>길고</em>, <em>높이</em> 뜬 점심에는 <em>짧아요</em>.<small>처음에 본 아침 나무의 그림자가 길었던 까닭을 찾았어요!</small>';
        if (fresh_) { speak('해가 낮게 뜬 아침과 저녁 무렵에는 그림자가 길고, 높이 뜬 점심에는 짧아요. 처음에 본 아침 나무의 그림자가 길었던 까닭을 찾았어요!'); reveal(head); }
        ready();
      };
      const one = () => {
        const c = todo(); if (!c) return false;
        art.innerHTML = yardSVG(c.hr, { sun: true, sh: 0, dirs: true, label: c.n + '와 나무' });
        head.style.display = stack.style.display = stack.children.length ? 'none' : '';
        predict(work, c.q, c.picks, c.whys, '☀️ 햇빛 비추기', (p, why) => {
          anim(900, g => { art.innerHTML = yardSVG(c.hr, { sun: true, sh: Math.max(.02, g), dirs: true }); }, () => {
            st.sun[c.k] = { p, why }; keep(); stack.style.display = '';
            const n = el(sunCard(c)); stack.appendChild(n); reveal(n);
            speak(`${c.n}, 그림자는 ${c.res}`);
            if (!todo()) return end(true);
            const g = el('<button class="shx-go">다음 시각 보기 ▶</button>'); work.appendChild(g);
            g.onclick = () => { SFX.pop(); work.innerHTML = ''; one(); panel.scrollTop = 0; };
          });
        });
        return true;
      };
      next(null, false);
      if (!one()) end(false);
    },
    /* 8. 연습 4문제 */
    function practice() {
      const n = Math.min(st.pr, 3);
      const nextQ = () => {
        const g = add('<button class="shx-go">다음 문제 ▶</button>'); reveal(g);
        g.onclick = () => { SFX.pop(); render(); };
      };
      const pass = i => fresh_ => { if (fresh_) { st.pr = i + 1; keep(); } nextQ(); };
      const title = i => add(`<div class="shx-res">✏️ 연습 ${i + 1} / 4</div>`);
      next(null, false);
      if (st.pr >= 4) {
        art.innerHTML = lampSVG(FAR);
        add('<div class="shx-why">🎉 연습 4문제를 모두 풀었어요!<br>가로등에서 멀어질수록 빛이 <em>비스듬히</em> 와서 그림자가 길어져요.</div>');
        return ready();
      }
      title(n);
      if (n === 0) {
        art.innerHTML = endSVG(false);
        ask('p1', '빛이 나무 꼭대기를 스쳐 지나가요. <em>그림자 끝</em>은 어디일까요?', ['①', '②', '③'], '②',
          '빛은 곧게 가요. 손전등에서 나무 꼭대기까지 온 빛을 손가락으로 그대로 쭉 이어 봐요.',
          '맞아요! 빛은 곧게 가니까, 꼭대기를 스친 빛이 닿는 <em>②</em>가 그림자 끝이에요.',
          f => { art.innerHTML = endSVG(true); pass(0)(f); }, { cls: 'c3', keepOrder: true, review: true });
      } else if (n === 1) {
        art.innerHTML = yardSVG(16, { spots: true, label: '왼쪽으로 긴 그림자와 해의 자리 세 곳' });
        ask('p2', '그림자가 <em>왼쪽으로 길게</em> 생겼어요. 해는 어디에 있을까요?', ['① 왼쪽 낮은 곳', '② 높은 곳', '③ 오른쪽 낮은 곳'], '③ 오른쪽 낮은 곳',
          '그림자는 빛의 반대쪽에 생겨요. 그리고 긴 그림자는 빛이 낮게 올 때 생겨요.',
          '맞아요! 그림자가 왼쪽이면 해는 <em>오른쪽</em>, 길면 <em>낮은 곳</em>이에요.',
          f => { art.innerHTML = yardSVG(16, { spots: true, found: 16 }); pass(1)(f); }, { keepOrder: true, review: true });
      } else if (n === 2) {
        art.innerHTML = yardSVG(12, { label: '점심 무렵의 짧은 그림자' });
        ask('p3', '점심에 그림자밟기 놀이를 했더니 그림자가 짧아서 밟기 어려웠어요. <em>긴 그림자</em>로 놀려면 언제 할까요?', ['해가 낮게 기운 늦은 오후', '해가 가장 높이 뜬 점심', '아무 때나 똑같아요'], '해가 낮게 기운 늦은 오후',
          '그림자가 길어지려면 해가 높아야 할까요, 낮아야 할까요?',
          '맞아요! 늦은 오후에는 해가 낮아서 그림자가 길어져요.',
          f => { art.innerHTML = yardSVG(16, { sun: true }); pass(2)(f); }, { review: true });
      } else {
        art.innerHTML = lampSVG(NEAR);
        add('<div class="shx-say">🌙 새로운 문제! 밤에는 해 대신 <em>가로등</em>이 있어요.</div>');
        const work = add('<div class="shx-opts"></div>');
        const done_ = fresh_ => {
          const right = st.lamp === 'long';
          const t = `${right ? '맞았어요!' : '예상과 달랐죠?'} 가로등에서 <em>멀어지면</em> 빛이 더 <em>비스듬히</em> 와서 그림자가 <em>길어져요</em>. 가까우면 빛이 위에서 와서 짧아요.`;
          const w = add(`<div class="shx-why">${t}</div>`); reveal(w);
          const again = add('<button class="shx-go sub">🔁 가까이·멀리 다시 옮겨 보기</button>');
          let at = FAR;
          again.onclick = () => { const from = at, to = at === FAR ? NEAR : FAR; at = to; SFX.pop(); anim(1200, g => { art.innerHTML = lampSVG(from + (to - from) * g); }); };
          if (fresh_) speak(t);
          ready();
        };
        if (st.lamp) { art.innerHTML = lampSVG(FAR); return done_(false); }
        predict(work, '나무를 가로등에서 <em>멀리</em> 옮기면 그림자는?', [['long', '길어진다'], ['short', '짧아진다']], ['빛이 더 비스듬히 와서', '빛이 더 위에서 와서', '나무가 작아져서', '그냥 그럴 것 같아서'], '🌳 멀리 옮겨 보기',
          p => anim(1600, g => { art.innerHTML = lampSVG(NEAR + (FAR - NEAR) * g); }, () => { st.lamp = p; st.pr = 4; keep(); if (p === 'long') good(null, { silent: true }); done_(true); }));
      }
    },
    /* 9. 처음 생각과 지금 생각 */
    function explain() {
      art.innerHTML = hookSVG();
      const n = st.now;
      const mind = add(`<div class="shx-mind"><b>🌱 처음 생각</b>${st.first.pick || '고르지 않았어요'}${st.first.rec ? '<button class="shx-go sub" data-f>▶ 처음 내 목소리</button>' : ''}</div>`);
      const f = $('[data-f]', mind); if (f) f.onclick = () => playRec(st.first.rec);
      const t = '이제 지금 생각을 골라요.';
      add('<div class="shx-say"><em>🌳 지금 생각</em>은요?</div>'); speak(t);
      const box = add('<div class="shx-opts c2"></div>');
      let shown = false, wshown = false;
      const after = () => { if (n.pick && spokeOne(n)) wonder(); };
      const showRec = () => {
        if (shown) return; shown = true;
        add('<div class="shx-say">아침 그림자는 왜 길고, 점심 그림자는 짧았을까요? <em>내 말로</em> 설명해 봐요.</div>');
        panel.appendChild(recBox('now', after));
        const h_ = add('<button class="shx-go sub">🔦 잘 모르겠으면 손전등 실험 다시 보기</button>'); h_.onclick = goReview; reveal(h_);
      };
      function wonder() {
        if (wshown) return; wshown = true;
        add('<div class="shx-say">마지막! 아직 <em>궁금한 것</em>이 있나요?</div>');
        const w = add('<div class="shx-opts c2"></div>');
        ['해는 왜 높아졌다 낮아질까?', '겨울에도 똑같을까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'].forEach(o => {
          const b = el(`<button class="shx-opt ${st.wonder === o ? 'sel' : ''}">${o}</button>`); w.appendChild(b);
          b.onclick = () => { SFX.pop(); $$('.shx-opt', w).forEach(x => x.classList.toggle('sel', x === b)); st.wonder = o; keep(); ready('탐구 마치기 🎉'); };
        });
        if (st.wonder) ready('탐구 마치기 🎉');
        reveal(w);
      }
      NOW.forEach(o => {
        const b = el(`<button class="shx-opt ${n.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { SFX.pop(); $$('.shx-opt', box).forEach(x => x.classList.toggle('sel', x === b)); n.pick = o; keep(); speak(o); showRec(); after(); };
      });
      next('탐구 마치기 🎉', false);
      if (n.pick) { showRec(); after(); }
    },
  ];
  const LAB = 3;

  function render() {
    if (!my || !my.alive) return;
    stopRec(true); fitScr();
    panel.dataset.tok = String(++uid);
    panel.innerHTML = ''; panel.scrollTop = 0; art.innerHTML = '';
    const i = review ? LAB : st.step;
    $('.shx-count', scr).textContent = `${st.step + 1} / ${STEPS.length}`;
    $('.shx-prog i', scr).style.width = Math.round((st.step + 1) / STEPS.length * 100) + '%';
    btnPrev.style.display = st.step > 0 && !review ? '' : 'none';
    $('[data-reset]', scr).style.display = st.step > 0 && !review ? '' : 'none';
    STEPS[i]();
  }
  function goReview() { review = { from: st.step }; st.review++; keep(); SFX.pop(); render(); }
  function finish() {
    const rec = Object.assign({}, st, { done: true, date: today_() });
    D.done = D.done.concat([rec]).slice(-10); D.cur = null; save_();
    finishGame(0, 0, { stars: 3, title: '🎉 과학 탐구 끝!', msg: `${S.name}, 그림자가 길어지고 짧아지는 까닭을 알아냈어요! 정말 멋진 과학자예요!`, againLabel: '처음부터 다시' });
  }
  btnNext.onclick = () => {
    if (btnNext.disabled || !st) return; SFX.pop(); stopRec(true);
    if (review) { review = null; return render(); }
    if (st.step >= STEPS.length - 1) { btnNext.disabled = true; return finish(); }
    st.step++; keep(); render();
  };
  btnPrev.onclick = () => { if (!st || st.step <= 0) return; SFX.tap(); st.step--; keep(); render(); };
  $('[data-reset]', scr).onclick = () => {
    SFX.tap(); stopRec(true);
    modal('<h3>처음부터 다시 할까요?</h3><div class="row"><button class="bigbtn" id="shxYes">네, 처음부터</button><button class="bigbtn alt" data-close>아니요</button></div>', p => {
      $('#shxYes', p).onclick = () => { closeModal(); SFX.pop(); st = fresh(); review = null; keep(); render(); };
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
    st = D.cur && D.cur.step != null && D.cur.trials && D.cur.sun ? D.cur : fresh();
    keep(); show('shx'); render();
  }

  /* ---------- 과학 탑 2층 방으로 등록 · 오늘의 학습에서도 같은 방 ---------- */
  regGame({ id: GID, isl: 'sci', hidden: true, parent: 'stower', name: '탐구 수업: 그림자', icon: '🔦', color: '#ffedc9', desc: '그림자는 왜 길어질까? 손전등으로 알아내요', need: 0, noChar: true, start(ctx) { begin(ctx || G); } });
  { const fl = GAMES.find(g => g.id === 'floatlab'); if (fl) { fl.hidden = true; fl.parent = 'stower'; } } // 1층 방
  const _start = startGame;
  startGame = function (g) { if (g && g.id === GID) { if (window.__labBack) { back = window.__labBack; window.__labBack = null; } else if (window.__curScr && !['game', 'shx'].includes(window.__curScr)) back = window.__curScr; } return _start.apply(this, arguments); };
  function openLesson() { const g = GAMES.find(x => x.id === GID); if (g) { SFX.gameIn(); startGame(g); } }

  /* ---------- 아빠 진도판 카드 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function parentCard(wrap_) {
    if (!wrap_) return;
    D = load();
    const rec = D.cur && D.cur.first && D.cur.first.pick && (!D.done.length || D.cur.id > D.done[D.done.length - 1].id) ? D.cur : D.done[D.done.length - 1];
    let body = '<p class="pd-empty">아직 이 수업을 하지 않았어요. 「오늘의 학습」의 과학 칸이나 과학 탑 2층에서 열 수 있어요.</p>';
    if (rec) {
      const mind = (t, m) => `<div class="shx-pd-row"><b>${t}</b>: ${esc(m.pick || '아직')}${m.rec ? `<audio controls data-shrec="${esc(m.rec)}"></audio>` : m.said ? ' · 말로 했어요' : ''}</div>`;
      const preds = (rec.order || []).map(k => `<li>${NAME[k]}: 예상 「${word(rec.trials[k].p)}」(${esc(rec.trials[k].why)}) → 결과 「${LEN[k]}」</li>`).join('')
        + SUN.filter(c => rec.sun[c.k]).map(c => `<li>${c.n}: 예상 「${c.k === 'pm' ? (rec.sun[c.k].p === 'left' ? '왼쪽' : '오른쪽') : word(rec.sun[c.k].p)}」(${esc(rec.sun[c.k].why)}) → 결과 「${c.res}」</li>`).join('')
        + (rec.lamp ? `<li>가로등에서 멀리: 예상 「${word(rec.lamp)}」 → 결과 「길어진다」</li>` : '');
      const NAMES = { tq: '키만으로 알까', tsum: '실험 정리', m1: '해가 멀어져서?', m2: '그림자는 빛 쪽?', p1: '그림자 끝 찾기', p2: '해의 자리 찾기', p3: '그림자밟기 시각' };
      const wr = Object.entries(rec.wrong || {}).map(([k, v]) => `${NAMES[k] || k} ${v}번`).join(', ');
      body = `<div class="shx-pd-row">${esc(rec.date)} · ${rec.done ? '끝까지 했어요' : `${rec.step + 1} / ${STEPS.length} 단계까지 했어요`}</div>
        ${mind('🌱 처음 생각', rec.first)}${mind('🌳 지금 생각', rec.now)}
        ${preds ? `<ul>${preds}</ul>` : ''}
        <div class="shx-pd-row">다시 생각한 문제: ${wr || '없어요'}${rec.review ? ` · 손전등 실험으로 돌아간 횟수 ${rec.review}` : ''}</div>
        <div class="shx-pd-row">아직 궁금한 것: ${esc(rec.wonder || '아직 고르지 않았어요')}</div>`;
    }
    const card = h(`<div class="pd-card shx-pd"><div class="pd-title">🔦 과학 수업: 그림자 길이</div>${body}
      <details><summary>이렇게 물어봐 주세요</summary><ul>
        <li>처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”</li>
        <li>“그림자를 길게 만들려면 손전등을 어떻게 해야 해? 왜?”</li>
        <li>집에서: 블록을 세워 두고 손전등 거리는 비슷하게, 높이만 바꿔 비추기. 그림자 끝에 종이테이프를 붙여 견주기 (손전등을 눈에 비추지 않기)</li>
        <li>밖에서: 같은 자리에 서서 아침·점심의 그림자를 분필로 따라 그리기 (해는 쳐다보지 않기)</li></ul></details>
      <details><summary>그림이 실제와 다른 점</summary><ul>
        <li>햇빛은 거의 나란하게 오지만, 손전등 빛은 한 점에서 퍼져요. 실험 그림은 빛이 나란히 오는 것처럼 그렸어요. 집에서 가까이 비추면 그림자가 그림보다 커지고, 손전등 거리를 바꿔도 크기가 달라져요.</li>
        <li>그림자 끝의 위치는 정확히는 빛이 오는 각도(높이 각)에 따라 정해져요.</li>
        <li>실제 그림자는 가장자리가 조금 흐릿해요. 주변에서 반사된 빛 때문에 새까맣지도 않아요.</li>
        <li>마당 그림은 서울에서 춘분·추분 무렵, 남쪽을 보고 선 모습으로 오전 8시, 낮 12시, 오후 4시를 계산했어요. 계절에 따라 해의 높이와 뜨는 방향이 달라져요. 해가 가장 높은 때는 우리 시계로 12시 30분 무렵이에요.</li>
        <li>점심 그림자는 보는 사람 앞쪽(북쪽)으로 뻗어요. 비스듬히 본 그림이라 실제보다 짧아 보여서, 길이 견주기는 카드의 막대로 해요.</li>
        <li>해가 움직이는 것처럼 보이는 것은 지구가 스스로 돌기(자전) 때문이에요. 해까지 거리는 하루 동안 거의 같아요.</li></ul></details>
      <p class="pd-help">녹음과 기록은 이 기기의 이 브라우저에만 저장돼요. 가장 최근 한 번을 보여 줘요.</p></div>`);
    const two = $('.pd-two', wrap_);
    if (two) two.insertAdjacentElement('afterend', card); else wrap_.prepend(card);
    $$('audio[data-shrec]', card).forEach(a => recGet(a.dataset.shrec).then(b => { if (b) a.src = URL.createObjectURL(b); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요' })); }));
  }

  window.SHLAB = {
    open: openLesson, parentCard,
    todayButton: () => `<button class="td-extra" data-shx><span class="ic">🔦</span><span class="tx"><span class="nm">탐구 수업: 그림자</span><span class="ds">왜 길어졌다 짧아질까? · 천천히 해도 돼요</span></span></button>`,
  };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-shx]')) openLesson(); });
  // 주소 뒤에 #shadowlab 을 붙이면 이 수업이 바로 열림
  if (location.hash === '#shadowlab') setTimeout(openLesson, 400);
  // 그림 점검용
  window.SHLAB._art = { hookSVG, tallSVG, labSVG, conceptSVG, endSVG, yardSVG, lampSVG };
})();
