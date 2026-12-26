/* =========================================================
   과학 탑 4학년 2학기 「밤하늘 관찰」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 4-2 지도서(2022 개정) 1단원(118~173쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 달 모양이 달라지는 까닭, 별자리가 움직이는 까닭은 다루지 않음.
   s4201 [4과13-01] 달의 모양과 표면 (2~3차시)
   s4202 [4과13-01] 여러 날 동안 달의 모양 (4차시)
   s4203 [4과13-02] 태양계 구성원과 행성 (5~7차시)
   s4204 [4과13-03] 별과 별자리 (8차시)
   s4205 [4과13-03] 북극성 주변의 별자리 (9~11차시)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0;
  const nid = () => 'sk' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${day()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (i * 61.803 + 17.3 * ((i * i) % 7)) % m;

  /* ---------- 하늘 ---------- */
  const night = (n = 46, top = '#0b1437', bottom = '#24386e', seed = 3, maxY = 500) => { const g = nid(); return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><rect width="800" height="500" fill="url(#${g})"/>${Array.from({ length: n }, (_, i) => `<circle cx="${f(rnd(i * 7 + seed, 800))}" cy="${f(rnd(i * 13 + seed * 5, maxY))}" r="${f(1 + (i % 4) * .5)}" fill="#e8efff" opacity="${f(.35 + (i % 5) * .11)}"/>`).join('')}`; };
  const hills = (y = 430) => `<path d="M0 ${y} C90 ${y - 34} 170 ${y - 6} 260 ${y - 22} C380 ${y - 44} 470 ${y + 6} 560 ${y - 14} C660 ${y - 36} 730 ${y - 4} 800 ${y - 20} V500 H0Z" fill="#0c1a22"/>`;
  const house = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-58 0 V-62 L0 -108 L58 -62 V0Z" fill="#1b2a3c" stroke="#3b5173" stroke-width="3"/><path d="M-70 -56 L0 -114 L70 -56" fill="none" stroke="#5b7099" stroke-width="8"/><path d="M-36 -48 h28 v26 h-28Z" fill="#ffd976"/><path d="M-22 -48 v26 M-36 -35 h28" stroke="#b7791f" stroke-width="2.5"/><path d="M14 0 V-40 q12 -6 24 0 V0" fill="#3b2c23"/></g>`;

  /* ---------- 달 ---------- */
  // 둘레가 살짝 울퉁불퉁한 닫힌 곡선
  function blob(cx, cy, rx, ry, seed, n = 13, amp = .34) {
    const pts = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + (rnd(i * 5 + seed, 1) - .5) * amp; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(pts[n - 1], pts[0]).map(f)}`;
    pts.forEach((p, i) => { d += `Q${p.map(f)} ${mid(p, pts[(i + 1) % n]).map(f)}`; });
    return d + 'Z';
  }
  // 앞면의 어두운 곳(달의 바다). 반지름 100 기준, 위가 북쪽
  const MARIA = [[-58, -6, 27, 46, 4], [-27, -44, 30, 26, 9], [21, -42, 19, 18, 2], [33, -13, 23, 21, 7], [68, -29, 10, 13, 11], [55, 10, 16, 20, 5], [37, 26, 11, 12, 13], [-22, 36, 20, 17, 1], [-47, 41, 11, 11, 8], [-6, -72, 34, 6, 6], [4, -20, 11, 12, 3]];
  const inMaria = (x, y) => MARIA.some(([cx, cy, rx, ry]) => ((x - cx) / (rx + 4)) ** 2 + ((y - cy) / (ry + 4)) ** 2 < 1);
  const CRATERS = Array.from({ length: 150 }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + .5) / 150) * 93; return [Math.cos(a) * r + rnd(i, 7) - 3.5, Math.sin(a) * r + rnd(i + 8, 7) - 3.5, 1.6 + rnd(i * 3, 10) * .34 + (i % 17 === 0 ? 3.4 : 0)]; }).filter(([x, y]) => !inMaria(x, y));
  const crater = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#aab0ba"/><path d="M${f(x - r)} ${f(y)} A${f(r)} ${f(r)} 0 0 1 ${f(x + r * .2)} ${f(y - r * .98)} Q${f(x - r * .45)} ${f(y - r * .25)} ${f(x - r)} ${f(y)}Z" fill="#7d8591"/><path d="M${f(x + r)} ${f(y)} A${f(r)} ${f(r)} 0 0 1 ${f(x - r * .2)} ${f(y + r * .98)}" fill="none" stroke="#f1f3f6" stroke-width="${f(r * .28)}" stroke-linecap="round"/>`;
  function moonFace() {
    const g = nid(), e = nid(), c = nid();
    const rays = Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.283 + .3, L = 34 + rnd(i, 46); return `M${f(-9 + Math.cos(a) * 9)} ${f(66 + Math.sin(a) * 9)} L${f(-9 + Math.cos(a) * L)} ${f(66 + Math.sin(a) * L)}`; }).join(' ');
    return `<radialGradient id="${g}" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#e6e8ec"/><stop offset="1" stop-color="#bcc2cb"/></radialGradient><radialGradient id="${e}" r=".5"><stop offset=".82" stop-color="#1f2937" stop-opacity="0"/><stop offset="1" stop-color="#1f2937" stop-opacity=".32"/></radialGradient><clipPath id="${c}"><circle r="100"/></clipPath><g clip-path="url(#${c})"><circle r="100" fill="url(#${g})"/>${CRATERS.map(a => crater(...a)).join('')}${MARIA.map(([x, y, rx, ry, s]) => `<path d="${blob(x, y, rx, ry, s)}" fill="#858c97" opacity=".92"/>`).join('')}${MARIA.slice(0, 7).map(([x, y, rx, ry, s]) => `<path d="${blob(x + 2, y - 1, rx * .55, ry * .55, s + 4)}" fill="#767d89" opacity=".55"/>`).join('')}${[[-44, -18, 2.4], [22, -36, 1.8], [-18, 40, 2], [38, -8, 1.6], [-62, 14, 2.2]].map(a => crater(...a)).join('')}<path d="${rays}" stroke="#f4f6f8" stroke-width="1.5" opacity=".65" fill="none" stroke-linecap="round"/>${crater(-9, 66, 8)}${crater(-31, -9, 7.5)}${crater(-57, -6, 4.5)}${crater(-66, -36, 4)}<circle cx="-10" cy="-76" r="5.5" fill="#6f7682"/><circle r="100" fill="url(#${e})"/></g>`;
  }
  const moon = (x, y, r) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(r / 100)})">${moonFace()}</g>`;
  const MONTH = 29.5;
  // age: 음력 날짜에서 1을 뺀 값쯤. 오른쪽부터 차고 오른쪽부터 이지러짐
  function litPath(r, age) {
    const wax = age <= MONTH / 2, a = wax ? age : MONTH - age, k = Math.cos(a / MONTH * Math.PI * 2);
    const rx = f(Math.abs(k) * r);
    return wax ? `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${k > 0 ? 0 : 1} 0 ${-r}Z`
      : `M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${rx} ${r} 0 0 ${k > 0 ? 1 : 0} 0 ${-r}Z`;
  }
  const phase = (x, y, r, age) => { const c = nid(); return `<g transform="translate(${f(x)} ${f(y)})"><circle r="${r}" fill="#27334f"/><circle r="${r}" fill="none" stroke="#56678f" stroke-width="1.5"/><clipPath id="${c}"><path d="${litPath(r, age)}"/></clipPath><g clip-path="url(#${c})"><g transform="scale(${f(r / 100)})">${moonFace()}<circle r="100" fill="#fff6d0" opacity=".28"/></g></g></g>`; };
  const unknownMoon = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#22305a" stroke="#9fb3e0" stroke-width="4" stroke-dasharray="10 12"/><text y="${f(r * .34)}" font-size="${f(r)}" text-anchor="middle" fill="#cfdcff">?</text></g>`;

  /* ---------- 행성 ---------- */
  const REL = { mercury: .383, venus: .949, earth: 1, mars: .532, jupiter: 11.21, saturn: 9.45, uranus: 4.01, neptune: 3.88 };
  const PN = { sun: '태양', mercury: '수성', venus: '금성', earth: '지구', mars: '화성', jupiter: '목성', saturn: '토성', uranus: '천왕성', neptune: '해왕성' };
  const ORDER = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
  function planet(name, x, y, r) {
    const g = nid(), c = nid(), sh = nid();
    const col = { sun: ['#fff7b0', '#f7a11a'], mercury: ['#d3ccc4', '#7f776f'], venus: ['#fbeabb', '#d19a45'], earth: ['#7cc4f4', '#1f5fae'], mars: ['#f09a6a', '#a8432a'], jupiter: ['#f4e0c0', '#c59467'], saturn: ['#f8e6b4', '#c9a262'], uranus: ['#d2f4f2', '#6cbcc6'], neptune: ['#8fb2f4', '#2b4fb0'] }[name];
    const band = (cy, h, color, o = .85) => `<path d="M-110 ${cy - h} C-50 ${cy - h + 7} 50 ${cy - h + 7} 110 ${cy - h} V${cy + h} C50 ${cy + h + 7} -50 ${cy + h + 7} -110 ${cy + h}Z" fill="${color}" opacity="${o}"/>`;
    let d = '';
    if (name === 'sun') d = Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, q = Math.sqrt(i / 70) * 92; return `<path d="${blob(Math.cos(a) * q, Math.sin(a) * q, 7, 6, i, 7)}" fill="${i % 3 ? '#fbbf24' : '#ea7c0c'}" opacity=".5"/>`; }).join('');
    if (name === 'mercury') d = [[-34, -30, 17], [30, 8, 22], [-12, 46, 13], [44, -46, 9], [-58, 18, 10], [8, -62, 8], [60, 44, 11], [-42, 60, 7], [4, -8, 7]].map(a => crater(...a)).join('');
    if (name === 'venus') d = `${band(-46, 10, '#fff4d2', .7)}${band(-4, 14, '#e5b765', .5)}${band(42, 9, '#fff4d2', .6)}<path d="M-80 20 C-30 -10 10 46 80 6" fill="none" stroke="#c98d3a" stroke-width="10" opacity=".45" ${RJ}/>`;
    if (name === 'earth') d = `<path d="${blob(-38, -28, 40, 32, 5, 14, .7)}" fill="#4caf58"/><path d="${blob(-22, 36, 20, 36, 12, 12, .55)}" fill="#3f9a4c"/><path d="${blob(48, -8, 30, 44, 8, 14, .7)}" fill="#59b35c"/><path d="${blob(2, -92, 52, 14, 3)}" fill="#fff"/><path d="${blob(8, 92, 46, 12, 9)}" fill="#fff"/><path d="M-90 -2 q34 -18 70 -4 M6 22 q30 14 62 -2 M-64 56 q30 -10 52 4" fill="none" stroke="#fff" stroke-width="9" opacity=".8" ${RJ}/>`;
    if (name === 'mars') d = `<path d="${blob(-20, -4, 46, 22, 4, 14, .8)}" fill="#8e3620" opacity=".7"/><path d="${blob(42, 34, 26, 16, 14, 12, .8)}" fill="#8e3620" opacity=".6"/><path d="${blob(4, -90, 34, 14, 2)}" fill="#fdf3ee"/>${[[-50, 38, 9], [28, -38, 11]].map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}" fill="#b4553a" stroke="#f3b08a" stroke-width="2.5"/>`).join('')}`;
    if (name === 'jupiter') d = `${band(-72, 9, '#a9714a')}${band(-44, 7, '#d9b08a')}${band(-19, 11, '#a35f3a')}${band(10, 8, '#fbf0da')}${band(37, 10, '#b9794c')}${band(66, 7, '#d4a67c')}${band(88, 7, '#9f7356')}<path d="${blob(34, 42, 22, 12, 6, 12, .12)}" fill="#b9492f" stroke="#f0cfa8" stroke-width="4"/>`;
    if (name === 'saturn') d = `${band(-62, 8, '#c9a15e')}${band(-30, 10, '#e9cf93')}${band(6, 8, '#d3ae6c')}${band(42, 11, '#f6e2ae')}${band(74, 8, '#b99356')}`;
    if (name === 'uranus') d = `${band(-30, 9, '#e6fbfa', .5)}${band(36, 12, '#83ccd4', .45)}`;
    if (name === 'neptune') d = `${band(-26, 8, '#b7ccfb', .5)}${band(40, 10, '#20408f', .45)}<path d="${blob(-26, 14, 18, 10, 6, 10, .2)}" fill="#1d3a86" opacity=".8"/>`;
    const body = `<radialGradient id="${g}" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="${col[0]}"/><stop offset="1" stop-color="${col[1]}"/></radialGradient><clipPath id="${c}"><circle r="100"/></clipPath><radialGradient id="${sh}" cx=".36" cy=".32" r=".74"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient><circle r="100" fill="url(#${g})"/><g clip-path="url(#${c})">${d}</g>${name === 'sun' ? '' : `<circle r="100" fill="url(#${sh})"/>`}`;
    const ring = half => `<g transform="rotate(-12)">${[[158, 16, '#e9d3a0'], [138, 14, '#bfa06a'], [123, 7, '#f3e3bb']].map(([rr, w, cl]) => `<path d="M${-rr} 0 A${rr} ${f(rr * .3)} 0 0 ${half === 'back' ? 1 : 0} ${rr} 0" fill="none" stroke="${cl}" stroke-width="${w}"/>`).join('')}</g>`;
    const glow = () => { const h = nid(); return `<radialGradient id="${h}"><stop offset=".55" stop-color="#ffd23f" stop-opacity=".75"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><circle r="158" fill="url(#${h})"/>`; };
    return `<g transform="translate(${f(x)} ${f(y)}) scale(${(r / 100).toFixed(4)})">${name === 'sun' ? glow() : ''}${name === 'saturn' ? ring('back') : ''}${body}${name === 'saturn' ? ring('front') : ''}</g>`;
  }

  /* ---------- 별과 별자리 (실제 별 위치: 적경(시), 적위(도)) ---------- */
  const STAR = {
    dip: { name: '북두칠성', pts: [[11.06, 61.75, 1.8], [11.03, 56.38, 2.3], [11.9, 53.69, 2.4], [12.26, 57.03, 3.3], [12.9, 55.96, 1.8], [13.4, 54.93, 2.2], [13.79, 49.31, 1.9]], lines: [[6, 5, 4, 3, 0, 1, 2, 3]] },
    cas: { name: '카시오페이아자리', pts: [[0.15, 59.15, 2.3], [0.68, 56.54, 2.2], [0.95, 60.72, 2.2], [1.43, 60.24, 2.7], [1.91, 63.67, 3.3]], lines: [[0, 1, 2, 3, 4]] },
    umi: { name: '작은곰자리', pts: [[2.53, 89.26, 2], [17.54, 86.59, 4.3], [16.77, 82.04, 4.2], [15.73, 77.79, 4.3], [14.85, 74.16, 2.1], [15.35, 71.83, 3], [16.29, 75.76, 4.9]], lines: [[0, 1, 2, 3, 4, 5, 6, 3]] }
  };
  // 북쪽을 바라볼 때의 위치. lst(항성시)가 1 늘면 북극 둘레를 시계 반대 방향으로 15도 돎
  const proj = ([ra, dec], lst, cx, cy, k) => { const a = (lst - ra) * 15 * Math.PI / 180, r = (90 - dec) * k; return [cx - r * Math.sin(a), cy - r * Math.cos(a)]; };
  const fit = (key, lst, cx, cy, w, h) => { const raw = STAR[key].pts.map(s => proj(s, lst, 0, 0, 1)); const xs = raw.map(p => p[0]), ys = raw.map(p => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); const k = Math.min(w / (x1 - x0), h / (y1 - y0)); return raw.map(([x, y]) => [cx + (x - (x0 + x1) / 2) * k, cy + (y - (y0 + y1) / 2) * k]); };
  const star = (x, y, r, o = 1) => `<g transform="translate(${f(x)} ${f(y)})" opacity="${f(o)}"><circle r="${f(r * 2.3)}" fill="#fff4c2" opacity=".2"/><path d="M0 ${f(-r * 2.1)} Q${f(r * .3)} ${f(-r * .3)} ${f(r * 2.1)} 0 Q${f(r * .3)} ${f(r * .3)} 0 ${f(r * 2.1)} Q${f(-r * .3)} ${f(r * .3)} ${f(-r * 2.1)} 0 Q${f(-r * .3)} ${f(-r * .3)} 0 ${f(-r * 2.1)}Z" fill="#fffbe6"/><circle r="${f(r * .85)}" fill="#fff"/></g>`;
  const stars = (key, P, s = 1) => P.map(([x, y], i) => star(x, y, (7.4 - STAR[key].pts[i][2]) * s)).join('');
  // 선을 t(0~1)만큼 차례로 긋기
  function links(key, P, t, col = '#8fd0ff', w = 4) {
    return STAR[key].lines.map(line => { const segs = line.slice(1).map((b, i) => [P[line[i]], P[b]]); const n = segs.length * clamp(t); return segs.map(([a, b], i) => { const u = clamp(n - i); return u ? `<path d="M${a.map(f)} L${f(lerp(a[0], b[0], u))} ${f(lerp(a[1], b[1], u))}" stroke="${col}" stroke-width="${w}" ${RJ} opacity=".95"/>` : ''; }).join(''); }).join('');
  }

  /* =========================================================
     s4201 달의 모양과 표면 [4과13-01]
     ========================================================= */
  if (has('s4201')) {
    const hookArt = () => svg(`${night(60)}${moon(520, 190, 132)}${hills()}${house(150, 440, 1.1)}${house(262, 452, .8)}`, '밤하늘의 달에 얼룩덜룩한 무늬가 있음');
    const FIRST = ['바닷물이 고인 곳이에요', '구름이 걸린 거예요', '색이 다른 땅이에요', '아직 잘 모르겠어요'];
    // 쌍안경
    const binoBody = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}>${[-1, 1].map(d => `<g transform="scale(${d} 1)"><path d="M14 -74 C16 -90 62 -90 66 -74 L74 -30 C90 -20 96 20 94 72 C94 90 24 90 22 72 L20 -30Z" fill="#33445c" stroke="#8fa3c4" stroke-width="4"/><path d="M20 -84 h40 v-18 q-20 -8 -40 0Z" fill="#1c2737" stroke="#8fa3c4" stroke-width="3"/><ellipse cx="58" cy="76" rx="34" ry="10" fill="#7cc6ee" stroke="#c9d7ee" stroke-width="4"/><path d="M28 -10 C30 20 30 44 32 58" fill="none" stroke="#6b7f9f" stroke-width="7"/></g>`).join('')}<path d="M-20 -30 H20 V6 H-20Z" fill="#26344a" stroke="#8fa3c4" stroke-width="4"/><circle cy="-12" r="11" fill="#8fa3c4"/></g>`;
    function bino(p) {
      const t = ease(seg(p, .25, .85));
      return svg(`${night(40)}${binoBody(120, 330, 1.05)}<circle cx="488" cy="236" r="206" fill="#050a1c" stroke="#c9d7ee" stroke-width="10"/>${t ? `<g opacity="${f(t)}">${moon(488, 236, 90 + 100 * t)}</g>` : `<text x="488" y="268" font-size="96" text-anchor="middle" fill="#9fb3e0">?</text>`}${chip(120, 470, '쌍안경(10배)', 32)}`, '쌍안경으로 달 관찰');
    }
    // 달을 돌아가며 보기 (공 모양)
    const SPHERE = [...MARIA.slice(0, 9).map(([x, y, rx, ry, s]) => ({ x, y, rx, ry, s, m: 1 })), ...Array.from({ length: 60 }, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + .5) / 60) * 92; return { x: Math.cos(a) * q, y: Math.sin(a) * q, rx: 3 + rnd(i, 6), s: i, m: 0, back: i % 2 }; })];
    function turn(p) {
      if (p <= .12) return svg(`${night(40)}${moon(400, 250, 190)}${chip(400, 484, '지구에서 본 모습', 32)}`, '지구에서 본 달');
      const ang = ease(seg(p, .15, .92)) * 150 * Math.PI / 180;
      const feats = SPHERE.map(o => {
        const lat = Math.asin(clamp(o.y / 100, -1, 1)), lon0 = Math.asin(clamp(o.x / 100 / Math.max(.05, Math.cos(lat)), -1, 1)) + (o.back ? Math.PI : 0);
        const lon = lon0 - ang, X = 100 * Math.cos(lat) * Math.sin(lon), Y = o.y, Z = Math.cos(lat) * Math.cos(lon);
        if (Z <= .08) return '';
        const dir = Math.atan2(Y, X) * 180 / Math.PI;
        return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(dir)}) scale(${f(Math.max(.15, Z))} 1) rotate(${f(-dir)})">${o.m ? `<path d="${blob(0, 0, o.rx, o.ry, o.s)}" fill="#858c97" opacity=".9"/>` : crater(0, 0, o.rx)}</g>`;
      }).join('');
      const c = nid(), e = nid();
      return svg(`${night(40)}<radialGradient id="${e}" cx=".42" cy=".4" r=".62"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient><g transform="translate(400 250) scale(1.9)"><clipPath id="${c}"><circle r="100"/></clipPath><g clip-path="url(#${c})"><circle r="100" fill="#cfd3da"/>${feats}<circle r="100" fill="url(#${e})"/></g></g>${chip(400, 484, p >= 1 ? '어느 쪽에서 보아도 둥글어요' : p > .12 ? '달 둘레를 돌면서 보기' : '지구에서 본 모습', 32)}`, '달 둘레를 돌면서 본 모습');
    }
    // 가까이 보기
    const earthSky = () => `${night(70, '#020512', '#0b1022', 9, 230)}${planet('earth', 690, 86, 44)}`;
    const rim = (x, y, rx) => { const ry = rx * .3; return `<path d="${blob(x, y, rx * 1.18, ry * 1.4, x % 17, 14, .14)}" fill="#c3c8d0"/><path d="${blob(x, y, rx, ry, y % 13, 14, .12)}" fill="#8b929e"/><path d="M${f(x - rx * .9)} ${f(y)} Q${f(x - rx * .5)} ${f(y - ry * 1.1)} ${x} ${f(y - ry * .95)} Q${f(x + rx * .6)} ${f(y - ry * .8)} ${f(x + rx * .9)} ${f(y - ry * .1)} Q${x} ${f(y - ry * .1)} ${f(x - rx * .9)} ${f(y)}Z" fill="#666d79"/><path d="M${f(x - rx)} ${f(y + ry * .4)} Q${x} ${f(y + ry * 1.45)} ${f(x + rx)} ${f(y + ry * .3)}" fill="none" stroke="#eef0f4" stroke-width="${f(2 + rx * .035)}" ${RJ}/>`; };
    function close(k, p) {
      const t = ease(seg(p, .2, .85));
      const bright = k === 'bright';
      const ground = bright
        ? `<path d="M0 262 L60 226 L112 250 L188 196 L262 252 L330 232 L420 262 L500 208 L566 244 L640 214 L720 252 L800 232 V500 H0Z" fill="#9aa1ac"/><path d="M0 300 C120 276 220 320 340 296 C480 268 600 322 800 290 V500 H0Z" fill="#b6bcc5"/>${rim(170, 390, 112)}${rim(460, 336, 74)}${rim(650, 420, 128)}${rim(330, 462, 66)}${rim(92, 310, 42)}${rim(590, 308, 34)}${rim(372, 306, 24)}${rim(744, 330, 40)}${rim(256, 326, 28)}`
        : `<path d="M0 252 C160 244 300 258 460 250 C600 244 700 256 800 250 V500 H0Z" fill="#5d646f"/><path d="M0 330 C200 318 380 344 800 322 V500 H0Z" fill="#666d79"/><path d="M40 356 q90 -10 170 4 M420 300 q80 8 150 -4 M250 452 q120 -12 230 2" fill="none" stroke="#777e8a" stroke-width="6" ${RJ}/>${rim(600, 392, 44)}${rim(220, 292, 18)}`;
      const rocks = Array.from({ length: bright ? 26 : 9 }, (_, i) => `<path d="${blob(rnd(i * 7, 780) + 10, 300 + rnd(i * 11, 190), 4 + i % 4 * 3, 3 + i % 3 * 2, i, 7, .7)}" fill="${bright ? '#7f8793' : '#4b525c'}"/>`).join('');
      const marker = `<g transform="translate(400 250)"><circle r="170" fill="#8d95a3"/><circle r="56" cx="${bright ? 30 : -46}" cy="${bright ? 60 : -40}" fill="none" stroke="#ffd23f" stroke-width="8" stroke-dasharray="14 12"/></g>`;
      return svg(`${earthSky()}${t < 1 ? `<g opacity="${f(1 - t)}">${marker}</g>` : ''}${t ? `<g opacity="${f(t)}">${ground}${rocks}</g>` : ''}${chip(200, 60, bright ? '밝은 곳 가까이 보기' : '어두운 곳 가까이 보기', 34)}${p >= 1 ? chip(400, 486, bright ? '울퉁불퉁하고 구덩이가 많아요' : '평평하고 매끈한 땅이에요', 34, '#047857') : ''}`, `달의 ${bright ? '밝은' : '어두운'} 곳 가까이 보기`);
    }
    const WHY = ['가까이 보면 다를 것 같아서', '그림책에서 본 것 같아서', '색을 보니까', G];
    const SEE = [
      { k: 'bino', btn: '🔭 쌍안경으로', q: '<em>쌍안경</em>으로 달을 보면 무엇이 더 잘 보일까?', picks: [['T', '나무와 강이 보여요'], ['C', '둥근 구덩이가 많이 보여요'], ['S', '매끈한 한 가지 색이에요']], whys: WHY, go: '🔭 들여다보기', ans: ['C'], ms: 3600, play: bino, result: { name: '쌍안경', what: '둥근 구덩이가 많이 보여요', note: '충돌 구덩이라고 해요' } },
      { k: 'turn', btn: '🔄 돌아가며', q: '달 <em>둘레를 돌면서</em> 보면 어떤 모양일까?', picks: [['F', '접시처럼 납작해요'], ['O', '공처럼 둥글어요'], ['B', '상자처럼 각져요']], whys: WHY, go: '🚀 돌아보기', ans: ['O'], ms: 5600, play: turn, result: { name: '달의 모양', what: '둥근 공 모양이에요', note: '겉은 회색빛이에요' } },
      { k: 'bright', btn: '⚪ 밝은 곳', q: '달의 <em>밝은 곳</em>을 가까이 가서 보면?', picks: [['R', '울퉁불퉁하고 구덩이가 많아요'], ['F', '평평하고 매끈해요'], ['W', '눈이 하얗게 쌓여 있어요']], whys: WHY, go: '🛰️ 가까이 가기', ans: ['R'], ms: 3800, play: p => close('bright', p), result: { name: '밝은 곳', what: '울퉁불퉁하고 구덩이가 많아요', note: '높고 낮은 곳이 많아요' } },
      { k: 'dark', btn: '⚫ 어두운 곳', q: '달의 <em>어두운 곳</em>을 가까이 가서 보면?', picks: [['W', '깊은 물이 출렁여요'], ['T', '숲이 우거져 있어요'], ['F', '평평하고 매끈한 땅이에요']], whys: WHY, go: '🛰️ 가까이 가기', ans: ['F'], ms: 3800, play: p => close('dark', p), result: { name: '어두운 곳', what: '평평하고 매끈한 땅이에요', note: '‘달의 바다’라고 불러도 물은 없어요' } },
    ];
    // 지구와 견주기
    function pair(k, p) {
      const t = ease(seg(p, .2, .85)), water = k === 'water';
      const earthLand = water
        ? `<path d="M0 270 C90 250 150 262 210 300 C250 330 330 320 400 340 V500 H0Z" fill="#8cc76a"/><path d="M210 300 C250 330 330 320 400 340 V420 C330 404 270 420 232 392 C206 370 186 330 210 300Z" fill="#4aa3df"/><path d="M262 356 q20 -10 40 0 t40 0 M300 386 q18 -8 36 0" fill="none" stroke="#d6f0ff" stroke-width="6" ${RJ}/>`
        : `<path d="M0 320 C100 290 220 340 400 300 V500 H0Z" fill="#8cc76a"/>${[[70, 372, 1], [190, 392, 1.3], [320, 366, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-6 30 C-4 8 -4 -10 -2 -24 L6 -24 C6 -8 6 10 9 30Z" fill="#8a5a2b"/><path d="M0 -16 C-36 -14 -40 -46 -20 -52 C-26 -82 14 -90 20 -68 C44 -70 46 -36 24 -32 C24 -20 12 -14 0 -16Z" fill="#4f9d4a" stroke="#2f6b33" stroke-width="3"/></g>`).join('')}<g transform="translate(262 446)" ${RJ}><path d="M-26 0 C-16 -16 10 -16 22 -2 C30 -16 44 -10 40 2 C46 8 34 14 26 8 C10 18 -18 16 -26 0Z" fill="#f59e0b" stroke="#92400e" stroke-width="3"/><circle cx="31" cy="-3" r="2.6" fill="#1f2937"/></g>`;
      const earthHalf = `<rect width="400" height="500" fill="#bfe6ff"/><path d="M60 122 C40 122 40 98 62 98 C64 76 98 72 108 90 C122 70 160 78 158 102 C184 100 184 126 160 124Z" fill="#fff"/>${earthLand}`;
      const moonHalf = `<g transform="translate(400 0)">${`<rect width="400" height="500" fill="#0a0f24"/>`}${t ? `<g opacity="${f(t)}"><path d="M0 296 C90 270 170 312 260 290 C320 276 370 296 400 286 V500 H0Z" fill="#9aa1ac"/>${rim(110, 380, 80)}${rim(280, 434, 92)}${rim(316, 340, 42)}${rim(56, 460, 36)}</g>` : '<text x="200" y="300" font-size="120" text-anchor="middle" fill="#8fa3c4">?</text>'}</g>`;
      return svg(`${earthHalf}${moonHalf}<path d="M400 0 V500" stroke="#fff" stroke-width="8"/>${chip(200, 52, '지구', 40)}${chip(600, 52, '달', 40)}${p >= 1 ? chip(600, 200, water ? '흐르는 물이 없어요' : '생물이 없어요', 36, '#047857') : ''}`, `지구와 달 견주기: ${water ? '물' : '생물'}`);
    }
    const EW = ['하늘에서 반짝이니까', '사람이 살 수 없다고 들어서', '달에 간 사진을 본 것 같아서', G];
    const YN = [['Y', '달에도 있어요'], ['N', '달에는 없어요']];
    const EARTH = [
      { k: 'water', btn: '💧 흐르는 물', q: '지구의 강과 바다처럼 <em>흐르는 물</em>이 달에도 있을까?', picks: YN, whys: EW, go: '🔎 견주어 보기', ans: ['N'], ms: 3000, play: p => pair('water', p), result: { name: '흐르는 물', what: '달에는 없어요', note: '갯벌이나 강도 없어요' } },
      { k: 'life', btn: '🌳 생물', q: '지구의 나무와 동물 같은 <em>생물</em>이 달에도 있을까?', picks: YN, whys: EW, go: '🔎 견주어 보기', ans: ['N'], ms: 3000, play: p => pair('life', p), result: { name: '생물', what: '달에는 없어요', note: '지구와 다른 점이에요' } },
    ];
    const labelMoon = () => svg(`${night(30)}${moon(400, 250, 196)}<g stroke="#ffd23f" stroke-width="5" ${RJ} fill="none"><path d="M180 130 L338 164"/><path d="M620 396 L416 382"/></g>${chip(130, 120, '어두운 곳', 38)}${chip(672, 410, '밝은 곳', 38)}`, '달 표면의 밝은 곳과 어두운 곳');
    const card = i => i === 0 ? turn(1) : i === 1 ? close('bright', 1) : i === 2 ? close('dark', 1) : pair('water', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>달의 바다</em>에 가면 헤엄칠 수 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['어두운 곳을 가까이 가서 본 모습을 떠올려요.'], why: '맞아요! 이름만 바다예요. <em>물이 없는</em> 평평한 땅이에요.', art: s => s ? close('dark', 1) : talk('“달의 바다에서', '헤엄칠 거야.”') },
      { q: '친구가 말해요. “달은 <em>동그란 접시</em>처럼 납작해.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['달 둘레를 돌면서 본 모습을 떠올려요.'], why: '맞아요! 달은 <em>둥근 공</em> 모양이에요.', art: s => s ? turn(1) : talk('“달은 납작한', '접시 모양이야.”') },
    ];
    const Q_PRAC = [
      { q: '달 표면에 있는 <em>움푹 파인 둥근 곳</em>을 무엇이라고 할까요?', opts: ['충돌 구덩이', '달의 바다', '갯벌'], ans: '충돌 구덩이', hints: ['무언가 부딪쳐 생겼어요.'], why: '맞아요! <em>충돌 구덩이</em>예요.', art: s => s ? close('bright', 1) : moonOnly() },
      { q: '달의 <em>어두운 곳</em>에 대한 설명으로 옳은 것은?', opts: ['밝은 곳보다 평평하고 매끈해요', '밝은 곳보다 구덩이가 훨씬 많아요', '물이 가득 차 있어요'], ans: '밝은 곳보다 평평하고 매끈해요', hints: ['정리 카드 3번을 떠올려요.'], why: '맞아요! 어두운 곳은 <em>평평하고 매끈</em>해요.', art: s => s ? labelMoon() : moonOnly() },
      { q: '달을 관찰할 때 <em>바르게</em> 행동한 친구는?', opts: ['어른과 함께 너무 늦지 않게 봤어요', '쌍안경으로 해도 함께 봤어요', '혼자 밤늦게 뒷산에 갔어요'], ans: '어른과 함께 너무 늦지 않게 봤어요', hints: ['안전하게 보는 방법을 골라요.'], why: '맞아요! 쌍안경이나 눈으로 <em>해는 절대 보지 않아요</em>.', art: s => s ? hookArt() : hookArt() },
    ];
    function moonOnly() { return svg(`${night(40)}${moon(400, 250, 196)}`, '달'); }
    window.SROOM.add({
      id: 's4201', labStep: 2, reviewLabel: '🔍 달 관찰 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 달을 가만히 보면 <em>얼룩덜룩한 무늬</em>가 있어요. 저건 뭘까?`, sub: '달을 가까이에서 살펴봐요!' }),
        S_.first({ art: hookArt, q: '달의 <em>어두운 무늬</em>는 무엇일까요?', opts: FIRST }),
        S_.trials({ key: 'see', head: '달은 <em>어떻게 생겼을까요?</em> 여러 방법으로 살펴봐요.', art: k => k === 'bino' ? bino(0) : k === 'turn' ? turn(0) : k ? close(k, 0) : hookArt(), thumb: k => thumbOf(k === 'bino' ? bino(1) : k === 'turn' ? turn(1) : close(k, 1)), cases: SEE, after: conclude('달은 둥근 공 모양이고, 밝은 곳과 어두운 곳의 생김새가 달라요.') }),
        S_.trials({ key: 'earth', head: '<em>지구</em>와 <em>달</em>은 무엇이 다를까요?', art: k => pair(k || 'water', 0), thumb: k => thumbOf(pair(k, 1)), cases: EARTH, after: conclude('달에는 지구처럼 흐르는 물도, 살아 있는 생물도 없어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['달은 <em>둥근 공 모양</em>이고 겉은 <em>회색빛</em>이에요.', '밝은 곳은 <em>울퉁불퉁</em>하고 <em>충돌 구덩이</em>가 많아요.', '어두운 곳은 <em>평평하고 매끈</em>해요. ‘달의 바다’라고 부르지만 <em>물은 없어요</em>.', '달에는 지구와 달리 <em>흐르는 물과 생물</em>이 없어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '달의 <em>어두운 무늬</em>가 무엇인지, 밝은 곳과 견주어 말해 봐요.', wonders: ['점토로 달을 만들면 어떻게 꾸밀까?', '지구에서 안 보이는 달의 뒤쪽은?', '구덩이는 언제 생겼을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 달의 생김새를 알아냈어요!`,
      qNames: { m0: '달의 바다', m1: '공 모양', p0: '충돌 구덩이', p1: '어두운 곳', p2: '안전하게 관찰' },
      preds: predsOf([['see', SEE], ['earth', EARTH]]),
      talk: ['오늘 밤 달을 같이 보고, 어두운 무늬를 종이에 그려 볼까?', '“점토로 달을 만든다면 무엇을 꼭 넣을까?”'],
      limits: ['달 그림은 특징이 잘 보이게 그린 모형이에요. 실제 색과 무늬는 조금 달라요.', '지구에서는 달의 뒤쪽을 볼 수 없어요. ‘돌아가며 보기’는 우주선을 타고 본다고 상상한 장면이에요.', '달에는 흐르는 물은 없지만, 아주 추운 곳에는 얼음이 있을 것으로 보고 탐사하고 있어요.', '쌍안경이나 눈으로 해를 보면 눈을 크게 다쳐요.'],
    });
  }

  /* =========================================================
     s4202 여러 날 동안 달의 모양 [4과13-01]
     ========================================================= */
  if (has('s4202')) {
    const calendar = (x, y, label, big) => `<g transform="translate(${x} ${y})" ${RJ}><rect x="-86" y="-90" width="172" height="180" rx="16" fill="#fff" stroke="#64748b" stroke-width="5"/><path d="M-86 -74 q0 -16 16 -16 H70 q16 0 16 16 V-44 H-86Z" fill="#ef6c4d"/><path d="M-46 -104 v28 M46 -104 v28" stroke="#475569" stroke-width="10"/>${label ? `<text y="-55" font-size="28" text-anchor="middle" fill="#fff">${label}</text>` : ''}<text y="56" font-size="${String(big).length > 3 ? 46 : 68}" text-anchor="middle" fill="#1d3b57">${big}</text></g>`;
    const hookArt = () => svg(`${night(56)}${phase(250, 190, 96, 2.6)}<text x="560" y="232" font-size="150" text-anchor="middle" fill="#cfdcff">?</text><path d="M372 190 h96 m-30 -26 l30 26 l-30 26" fill="none" stroke="#ffd23f" stroke-width="12" ${RJ}/>${chip(250, 340, '오늘', 38)}${chip(560, 340, '여러 날 뒤', 38)}${hills()}${house(690, 446, 1)}`, '오늘은 눈썹 모양 달, 여러 날 뒤 달은?');
    const FIRST = ['그대로 눈썹 모양이에요', '점점 더 둥글어져요', '점점 작아져 사라져요', '아직 잘 모르겠어요'];
    // 음력 3일에서 target 일까지 날이 지남
    function go(target, p) {
      const t = seg(p, .08, .9), d = 3 + (target - 3) * ease(t);
      const shown = p >= .08;
      return svg(`${night(56)}${hills()}${calendar(150, 200, '음력', (shown ? Math.round(d) : target) + '일')}${shown ? phase(500, 210, 140, d - 1) : unknownMoon(500, 210, 140)}`, `음력 ${target}일 무렵의 달`);
    }
    const NAMES = { 8: '상현달', 15: '보름달', 22: '하현달', 27: '그믐달' };
    const done = (target) => go(target, 1).replace('</g></svg>', `${chip(500, 420, NAMES[target], 46, '#047857')}</g></svg>`);
    const play = target => p => p >= 1 ? done(target) : go(target, p);
    const SHAPES = [['R', '오른쪽이 밝은 반달'], ['F', '동그란 달'], ['L', '왼쪽이 밝은 반달'], ['C', '왼쪽이 밝은 눈썹 모양']];
    const pick = keys => keys.map(k => SHAPES.find(s => s[0] === k));
    const WHY = ['점점 둥글어질 것 같아서', '다시 작아질 것 같아서', '달력이나 책에서 본 것 같아서', G];
    const DAYS = [
      { k: 'd8', btn: '음력 7~8일', q: '음력 3일에 눈썹 모양이던 달, <em>7~8일</em>에는?', picks: pick(['L', 'R', 'F']), whys: WHY, go: '⏳ 날 보내기', ans: ['R'], ms: 3600, play: play(8), result: { name: '음력 7~8일', what: '오른쪽이 밝은 반달 (상현달)', note: '해 질 무렵부터 볼 수 있어요' } },
      { k: 'd15', btn: '음력 15일', q: '<em>15일</em>쯤에는 어떤 모양일까?', picks: pick(['R', 'F', 'C']), whys: WHY, go: '⏳ 날 보내기', ans: ['F'], ms: 3600, play: play(15), result: { name: '음력 15일', what: '동그란 달 (보름달)', note: '추석에 보는 달도 이 모양' } },
      { k: 'd22', btn: '음력 22~23일', q: '<em>22~23일</em>쯤에는 어떤 모양일까?', picks: pick(['F', 'R', 'L']), whys: WHY, go: '⏳ 날 보내기', ans: ['L'], ms: 3600, play: play(22), result: { name: '음력 22~23일', what: '왼쪽이 밝은 반달 (하현달)', note: '한밤중에 떠서 아침에도 보여요' } },
      { k: 'd27', btn: '음력 27~28일', q: '<em>27~28일</em>쯤에는 어떤 모양일까?', picks: pick(['C', 'F', 'R']), whys: WHY, go: '⏳ 날 보내기', ans: ['C'], ms: 3600, play: play(27), result: { name: '음력 27~28일', what: '왼쪽이 밝은 눈썹 모양 (그믐달)', note: '새벽에 볼 수 있어요' } },
    ];
    // 되풀이: 날짜 순서대로 늘어놓기
    const ROW = [[3, '초승달'], [8, '상현달'], [15, '보름달'], [22, '하현달'], [27, '그믐달']];
    const row = (n, y = 250, names = true) => ROW.slice(0, n).map(([d, nm], i) => `${phase(88 + i * 156, y, 58, d - 1)}${names ? `${chip(88 + i * 156, y + 100, nm, 30)}<text x="${88 + i * 156}" y="${y + 136}" font-size="24" text-anchor="middle" fill="#cfdcff">음력 ${d}일쯤</text>` : ''}`).join('');
    function cycle(k, p) {
      const t = seg(p, .08, .92);
      if (k === 'full') {
        const n = Math.round(15 + 30 * t), age = (n - 1) % MONTH;
        return svg(`${night(56)}${hills()}${calendar(150, 200, '지난 날', p >= .08 ? (n - 15) + '일' : '0일')}${phase(500, 210, 140, p >= .08 ? age : 14)}${p >= 1 ? chip(500, 420, '약 30일 뒤 다시 보름달', 40, '#047857') : p < .08 ? chip(500, 420, '보름달을 본 날', 36) : ''}`, '보름달 뒤 날이 지나며 달라지는 모양');
      }
      const n = Math.round(3 + 30 * t), age = (n - 1) % MONTH;
      return svg(`${night(56)}${hills()}${calendar(150, 200, '지난 날', p >= .08 ? (n - 3) + '일' : '0일')}${p >= .08 ? phase(500, 210, 140, age) : unknownMoon(500, 210, 140)}${p >= 1 ? chip(500, 420, '다음 달 음력 3일에도 초승달', 38, '#047857') : p < .08 ? chip(500, 420, '약 30일 뒤에는?', 36) : ''}`, '초승달을 본 뒤 30일');
    }
    const AGAIN = [
      { k: 'full', btn: '🌕 다시 보름달', q: '보름달을 본 뒤, <em>다시 보름달</em>이 될 때까지 얼마나 걸릴까?', picks: [['7', '일주일쯤'], ['15', '15일쯤'], ['30', '30일쯤']], whys: ['달력 한 장이 생각나서', '반이 지나면 될 것 같아서', '전에 본 적이 있어서', G], go: '⏳ 날 세어 보기', ans: ['30'], ms: 6000, play: p => cycle('full', p), result: { name: '보름달 → 보름달', what: '30일쯤 걸려요', note: '그 사이에 모양이 차례로 바뀌어요' } },
      { k: 'cres', btn: '🌒 30일 뒤', q: '음력 3일에 초승달을 봤어요. <em>30일쯤 뒤</em>의 달은?', picks: [['F', '동그란 보름달'], ['C', '다시 눈썹 모양 초승달'], ['H', '반달']], whys: ['모양이 되풀이될 것 같아서', '더 커졌을 것 같아서', '날마다 다르니까', G], go: '⏳ 날 보내기', ans: ['C'], ms: 6000, play: p => cycle('cres', p), result: { name: '30일 뒤', what: '다시 초승달이 보여요', note: '모양 변화가 되풀이돼요' } },
    ];
    const rowArt = (names = true) => svg(`${night(56)}${row(5, 220, names)}`, '여러 날 동안 달의 모양');
    const card = i => i === 0 ? rowArt()
      : i === 1 ? svg(`${night(56)}${phase(230, 220, 130, 7)}${phase(570, 220, 130, 21)}${chip(230, 420, '상현달: 오른쪽', 38)}${chip(570, 420, '하현달: 왼쪽', 38)}`, '상현달과 하현달')
      : i === 2 ? cycle('full', 1)
      : svg(`${night(56)}${calendar(190, 220, '음력 8월', '15일')}${phase(520, 220, 140, 14)}${chip(400, 440, '추석 밤에는 보름달', 40)}`, '추석의 보름달');
    const Q_MYTH = [
      { q: '친구가 말해요. “초승달 달이랑 보름달 달은 <em>서로 다른 달</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['날을 보내는 동안 달이 바뀌어 나타났나요, 모양이 달라졌나요?'], why: '맞아요! <em>같은 달</em>인데 보이는 모양이 날마다 달라져요.', art: s => s ? rowArt() : talk('“달은 모양마다', '다른 달이야.”') },
      { q: '친구가 말해요. “달 모양은 <em>15일</em>마다 똑같아져.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['보름달에서 다시 보름달까지 날을 세었지요.'], why: '맞아요! <em>30일쯤</em>마다 되풀이돼요.', art: s => s ? cycle('full', 1) : talk('“15일마다', '똑같아져.”') },
    ];
    const Q_PRAC = [
      { q: '<em>상현달</em>을 본 뒤 며칠 더 지나면 보게 되는 것은?', opts: ['보름달', '초승달', '그믐달'], ans: '보름달', hints: ['초승달 → 상현달 → ?'], why: '맞아요! <em>보름달</em>이에요.', art: s => s ? rowArt() : svg(`${night(56)}${phase(400, 250, 150, 7)}`, '상현달') },
      { q: '<em>추석</em>(음력 8월 15일) 밤에 볼 수 있는 달은?', opts: ['보름달', '그믐달', '상현달'], ans: '보름달', hints: ['음력 15일을 떠올려요.'], why: '맞아요! <em>보름달</em>이에요.', art: s => s ? card(3) : note(['추석 밤의 달은?']) },
      { q: '여러 날 동안 보이는 달의 모양은 어떻게 될까요?', opts: ['달라지고, 30일쯤마다 되풀이돼요', '날마다 똑같아요', '달라지지만 다시는 같아지지 않아요'], ans: '달라지고, 30일쯤마다 되풀이돼요', hints: ['정리 카드 3번을 떠올려요.'], why: '맞아요! 모양이 <em>달라지고 되풀이</em>돼요.', art: s => s ? rowArt() : note(['여러 날 동안', '달의 모양은?']) },
    ];
    window.SROOM.add({
      id: 's4202', labStep: 2, reviewLabel: '🔍 날마다 달 모양 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 오늘 본 달은 <em>눈썹 모양</em>이에요. 며칠 뒤에도 그대로일까?`, sub: '달력을 넘기며 달을 지켜봐요!' }),
        S_.first({ art: hookArt, q: '여러 날이 지나면 달은 <em>어떻게</em> 보일까요?', opts: FIRST }),
        S_.trials({ key: 'days', head: '음력 3일의 <em>초승달</em>부터 날을 보내 봐요.', art: k => k ? go(+k.slice(1), 0) : hookArt(), thumb: k => thumbOf(done(+k.slice(1))), cases: DAYS, after: conclude('달은 초승달, 상현달, 보름달, 하현달, 그믐달 순서로 모양이 달라져요.') }),
        S_.trials({ key: 'again', head: '이 모양은 <em>다시</em> 나타날까요?', art: k => cycle(k || 'full', 0), thumb: k => thumbOf(cycle(k, 1)), cases: AGAIN, after: conclude('달의 모양 변화는 30일쯤마다 되풀이돼요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['여러 날 동안 달은 <em>초승달 → 상현달 → 보름달 → 하현달 → 그믐달</em>로 보여요.', '<em>상현달</em>은 오른쪽, <em>하현달</em>은 왼쪽이 밝은 반달이에요.', '달의 모양 변화는 <em>30일쯤</em>마다 되풀이돼요.', '<em>음력</em> 날짜를 알면 달 모양을 짐작할 수 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '눈썹 모양 달이 여러 날 동안 <em>어떻게 달라지는지</em> 순서대로 말해 봐요.', wonders: ['왜 모양이 달라 보일까?', '낮에도 달을 볼 수 있을까?', '다음 보름달은 언제일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 달 모양의 차례를 알아냈어요!`,
      qNames: { m0: '같은 달', m1: '되풀이 기간', p0: '상현달 다음', p1: '추석 달', p2: '달 모양 변화' },
      preds: predsOf([['days', DAYS], ['again', AGAIN]]),
      talk: ['달력에서 음력 날짜를 찾아보고 오늘 달 모양을 먼저 맞혀 볼까?', '“일주일 뒤 같은 시각에 달이 어떻게 보일지 그려 볼래?”'],
      limits: ['음력 날짜와 달 모양은 하루쯤 어긋날 수 있어요.', '실제 하늘의 달은 보는 시각에 따라 기울어져 보여요.', '보름달 뒤에는 달이 날마다 늦게 떠서, 저녁에 안 보이면 밤늦게나 아침에 찾아야 해요. 밤에는 어른과 함께 관찰해요.'],
    });
  }

  /* =========================================================
     s4203 태양계 [4과13-02]
     ========================================================= */
  if (has('s4203')) {
    const SHOW = { mercury: 11, venus: 18, earth: 19, mars: 14, jupiter: 48, saturn: 40, uranus: 28, neptune: 27 };
    const PX = [156, 206, 264, 318, 404, 532, 648, 732];
    const system = (names, t = 1) => `${night(60)}${PX.map(x => `<path d="M${x - 10} 40 Q${x + 40} 250 ${x - 10} 460" fill="none" stroke="#4a5d92" stroke-width="2.5" transform="translate(${-12} 0)"/>`).join('')}${planet('sun', -40, 250, 130)}${ORDER.map((n, i) => { const x = lerp(400, PX[i], t); return `${planet(n, x, 250, SHOW[n])}${names ? chip(PX[i], i % 2 ? 360 : 160, PN[n], 28) : ''}`; }).join('')}`;
    const hookArt = () => svg(`${night(60)}${planet('sun', -40, 250, 130)}${planet('earth', 264, 250, 34)}${[176, 360, 456, 552, 648, 744].map(x => `<circle cx="${x}" cy="250" r="30" fill="#22305a" stroke="#9fb3e0" stroke-width="3" stroke-dasharray="8 9"/><text x="${x}" y="263" font-size="36" text-anchor="middle" fill="#cfdcff">?</text>`).join('')}${chip(264, 330, '지구', 34)}`, '태양과 지구, 그리고 아직 모르는 이웃들');
    const FIRST = ['태양', '지구', '목성', '아직 잘 모르겠어요'];
    // 태양과 행성 조사
    function look(k, p) {
      const t = ease(seg(p, .2, .85));
      const tablet = `<g ${RJ}><rect x="126" y="40" width="548" height="420" rx="34" fill="#1f2937" stroke="#94a3b8" stroke-width="7"/><rect x="156" y="68" width="488" height="364" rx="10" fill="#050a1c"/><circle cx="141" cy="250" r="6" fill="#64748b"/></g>`;
      const body = t ? `<g opacity="${f(t)}">${k === 'sun' ? `${planet('sun', 320, 272, 96)}<g opacity="${f(seg(p, .6, 1))}">${[-34, 0, 34].map(a => `<path d="M436 ${272 + a * .7} L520 ${272 + a}" stroke="#ffd23f" stroke-width="7" ${RJ}/>`).join('')}${planet('earth', 578, 272, 34)}</g>` : planet(k, 400, 282, k === 'saturn' ? 100 : 128)}</g>` : `<g ${RJ}><circle cx="388" cy="236" r="56" fill="none" stroke="#8fa3c4" stroke-width="14"/><path d="M428 278 L478 330" stroke="#8fa3c4" stroke-width="18"/></g>`;
      return svg(`${day('#e8f1fb')}${tablet}${body}${chip(400, 118, PN[k] + ' 조사하기', 38)}`, `스마트 기기로 ${PN[k]} 조사`);
    }
    const WHY = ['사진에서 본 것 같아서', '이름에서 떠올라서', '다른 것과 다를 것 같아서', G];
    const WHO = [
      { k: 'sun', btn: '☀️ 태양', q: '<em>태양</em>은 어떻게 밝게 보일까?', picks: [['R', '다른 빛을 받아서 밝아요'], ['S', '스스로 빛을 내요'], ['M', '달빛을 모아서 빛나요']], whys: WHY, go: '🔍 조사하기', ans: ['S'], ms: 3600, play: p => look('sun', p), result: { name: '태양', what: '스스로 빛을 내요', note: '태양계의 중심에 있어요' } },
      { k: 'mars', btn: '🔴 화성', q: '<em>화성</em>의 겉모습은 어떨까?', picks: [['B', '온통 파란 바다예요'], ['R', '붉은빛을 띠어요'], ['G', '초록 숲이 덮여 있어요']], whys: WHY, go: '🔍 조사하기', ans: ['R'], ms: 3200, play: p => look('mars', p), result: { name: '화성', what: '붉은빛을 띠어요', note: '지구 바로 바깥쪽 행성' } },
      { k: 'jupiter', btn: '🟤 목성', q: '<em>목성</em>의 겉모습은 어떨까?', picks: [['S', '나란한 줄무늬가 있어요'], ['D', '물방울 무늬만 있어요'], ['N', '아무 무늬도 없이 하얘요']], whys: WHY, go: '🔍 조사하기', ans: ['S'], ms: 3200, play: p => look('jupiter', p), result: { name: '목성', what: '갈색 줄무늬가 나란히 있어요', note: '커다란 붉은 점도 있어요' } },
      { k: 'saturn', btn: '🪐 토성', q: '<em>토성</em>에만 뚜렷하게 보이는 것은?', picks: [['T', '긴 꼬리'], ['R', '진한 고리'], ['H', '뾰족한 뿔']], whys: WHY, go: '🔍 조사하기', ans: ['R'], ms: 3200, play: p => look('saturn', p), result: { name: '토성', what: '뚜렷하고 진한 고리가 있어요', note: '고리를 두른 행성' } },
    ];
    // 순서: 태양에서 가까운 차례
    function order(k, p) {
      const t = ease(seg(p, .15, .85));
      if (p < .15) return svg(`${night(60)}${planet('sun', -40, 250, 130)}${[220, 360, 500, 640].map(x => `<circle cx="${x}" cy="250" r="44" fill="#22305a" stroke="#9fb3e0" stroke-width="4" stroke-dasharray="10 12"/><text x="${x}" y="266" font-size="46" text-anchor="middle" fill="#cfdcff">?</text>`).join('')}${chip(470, 80, k === 'near' ? '태양 가까이부터 누가?' : '지구 바로 바깥은?', 36)}`, '태양에서 가까운 순서');
      return svg(`${system(true, t)}${p >= 1 ? (k === 'near' ? `<circle cx="${PX[0]}" cy="250" r="28" fill="none" stroke="#ffd23f" stroke-width="6"/>${chip(470, 480, '수성이 태양에 가장 가까워요', 32, '#047857')}` : `<circle cx="${PX[3]}" cy="250" r="30" fill="none" stroke="#ffd23f" stroke-width="6"/>${chip(470, 480, '지구 바로 바깥은 화성이에요', 32, '#047857')}`) : ''}`, '태양에서 가까운 순서대로 놓인 행성');
    }
    // 크기: 실제 크기 비율
    const SX = [34, 84, 134, 184, 300, 500, 662, 750];
    function size(k, p) {
      const t = ease(seg(p, .2, .85)), U = 7;
      const bodies = ORDER.map((n, i) => { const r = lerp(22, REL[n] * U, t); return p < .2 ? `<circle cx="${SX[i]}" cy="270" r="22" fill="#22305a" stroke="#9fb3e0" stroke-width="3" stroke-dasharray="6 7"/>` : planet(n, SX[i], 270, r); }).join('');
      const zoom = p >= 1 ? `<rect x="12" y="16" width="330" height="132" rx="18" fill="#101c44" stroke="#9fb3e0" stroke-width="4"/>${ORDER.slice(0, 4).map((n, i) => `${planet(n, 56 + i * 80, 74, REL[n] * U * 4)}<text x="${56 + i * 80}" y="134" font-size="23" text-anchor="middle" fill="#fff">${PN[n]}</text>`).join('')}<text x="414" y="52" font-size="26" text-anchor="middle" fill="#cfdcff">4배 크게</text>` : '';
      const mark = p >= 1 ? { big: [4], small: [0], twin: [1, 2] }[k].map(i => `<path d="M${SX[i]} ${f(270 - REL[ORDER[i]] * U - 14)} l-12 -22 h24Z" fill="#ffd23f"/>`).join('') : '';
      const names = ORDER.map((n, i) => chip(SX[i], i < 4 ? (i % 2 ? 446 : 404) : 404, PN[n], i < 4 ? 26 : 30)).join('');
      return svg(`${night(60)}${bodies}${zoom}${mark}${names}`, '태양계 행성의 크기 비교');
    }
    const OW = ['노래나 책에서 본 것 같아서', '작을수록 가까울 것 같아서', '이름이 익숙해서', G];
    const CMP = [
      { k: 'near', btn: '📍 가장 가까이', q: '태양에 <em>가장 가까운</em> 행성은?', picks: [['V', '금성'], ['M', '수성'], ['E', '지구']], whys: OW, go: '🪐 줄 세우기', ans: ['M'], ms: 3600, play: p => order('near', p), result: { name: '가장 가까운 행성', what: '수성', note: '수 → 금 → 지 → 화 → 목 → 토 → 천 → 해' } },
      { k: 'out', btn: '➡️ 지구 바깥', q: '지구 <em>바로 바깥쪽</em>에 있는 행성은?', picks: [['J', '목성'], ['V', '금성'], ['M', '화성']], whys: OW, go: '🪐 줄 세우기', ans: ['M'], ms: 3600, play: p => order('out', p), result: { name: '지구 바로 바깥', what: '화성', note: '가장 먼 행성은 해왕성' } },
      { k: 'big', btn: '🐘 가장 큰', q: '<em>가장 큰</em> 행성은?', picks: [['S', '토성'], ['E', '지구'], ['J', '목성']], whys: ['줄무늬가 커 보여서', '우리가 사는 곳이라서', '고리까지 있어서', G], go: '📏 크기 견주기', ans: ['J'], ms: 3600, play: p => size('big', p), result: { name: '가장 큰 행성', what: '목성', note: '가장 작은 행성은 수성' } },
      { k: 'twin', btn: '👯 지구와 비슷', q: '<em>지구와 크기가 가장 비슷한</em> 행성은?', picks: [['R', '화성'], ['V', '금성'], ['U', '천왕성']], whys: ['가까이 있어서', '색이 비슷해 보여서', '크기를 그려 본 적이 있어서', G], go: '📏 크기 견주기', ans: ['V'], ms: 3600, play: p => size('twin', p), result: { name: '지구와 비슷한 크기', what: '금성', note: '화성은 지구의 반쯤이에요' } },
    ];
    const sysArt = () => svg(system(true), '태양계');
    const moonSat = () => svg(`${night(60)}${planet('earth', 400, 250, 96)}<ellipse cx="400" cy="250" rx="264" ry="110" fill="none" stroke="#8fa3c4" stroke-width="4" stroke-dasharray="12 12"/>${moon(660, 232, 34)}${chip(400, 414, '행성: 지구', 36)}${chip(660, 154, '위성: 달', 36)}`, '지구 둘레를 도는 달');
    const card = i => i === 0 ? sysArt() : i === 1 ? look('sun', 1) : i === 2 ? size('big', 1) : moonSat();
    const Q_MYTH = [
      { q: '친구가 말해요. “지구 둘레를 도는 <em>달도 행성</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['행성은 태양 둘레를 돌아요.'], why: '맞아요! 행성 둘레를 도는 달은 <em>위성</em>이에요.', art: s => s ? moonSat() : talk('“달도', '행성이야.”') },
      { q: '친구가 말해요. “행성들은 색깔과 무늬가 <em>다 똑같아</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['화성, 목성, 토성의 모습을 떠올려요.'], why: '맞아요! 행성마다 <em>색깔과 무늬</em>가 다양해요.', art: s => s ? size('big', 1) : talk('“행성은 다', '똑같이 생겼어.”') },
    ];
    const Q_PRAC = [
      { q: '태양계의 <em>중심</em>에 있는 것은?', opts: ['태양', '지구', '목성'], ans: '태양', hints: ['행성들이 이것의 둘레를 돌아요.'], why: '맞아요! <em>태양</em>이 중심에 있어요.', art: s => s ? sysArt() : hookArt() },
      { q: '다음 중 <em>행성</em>끼리 모은 것은?', opts: ['지구와 목성', '태양과 지구', '달과 화성'], ans: '지구와 목성', hints: ['태양은 별, 달은 위성이에요.'], why: '맞아요! <em>지구와 목성</em>은 태양 둘레를 도는 행성이에요.', art: s => s ? sysArt() : note(['행성은', '누구일까?']) },
      { q: '<em>뚜렷하고 진한 고리</em>가 있는 행성은?', opts: ['토성', '수성', '금성'], ans: '토성', hints: ['고리를 두른 모습을 떠올려요.'], why: '맞아요! <em>토성</em>이에요.', art: s => s ? look('saturn', 1) : note(['고리가 있는 행성']) },
    ];
    window.SROOM.add({
      id: 's4203', labStep: 2, reviewLabel: '🔍 태양계 조사 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>태양</em> 둘레에는 지구 말고 또 누가 있을까?`, sub: '지구의 이웃을 찾아가 봐요!' }),
        S_.first({ art: hookArt, q: '태양계에서 <em>가장 큰 행성</em>은 무엇일까요?', opts: FIRST }),
        S_.trials({ key: 'who', head: '스마트 기기로 <em>태양과 행성</em>을 조사해요.', art: k => k ? look(k, 0) : hookArt(), thumb: k => thumbOf(look(k, 1)), cases: WHO, after: conclude('태양은 스스로 빛을 내고, 행성은 색깔과 무늬가 저마다 달라요.') }),
        S_.trials({ key: 'cmp', head: '행성의 <em>순서와 크기</em>를 견주어 봐요.', art: k => !k || k === 'near' || k === 'out' ? order(k || 'near', 0) : size(k, 0), thumb: k => thumbOf(k === 'near' || k === 'out' ? order(k, 1) : size(k, 1)), cases: CMP, after: conclude('태양에서 가까운 순서는 수성, 금성, 지구, 화성, 목성, 토성, 천왕성, 해왕성이에요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>태양계</em>는 태양과 태양의 영향을 받는 천체들, 그리고 그 공간이에요.', '<em>태양</em>은 태양계의 중심에 있고 스스로 빛을 내요.', '태양 둘레를 도는 둥근 천체가 <em>행성</em>이에요. 8개 중 <em>목성</em>이 가장 크고 <em>수성</em>이 가장 작아요.', '행성 둘레를 도는 천체는 <em>위성</em>이에요. 달은 지구의 위성이에요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>태양계</em>에 누가 있는지 순서대로 소개해 봐요.', wonders: ['나만의 태양계 모형은 어떻게 만들까?', '다른 행성에도 달이 있을까?', '행성까지 가려면 얼마나 걸릴까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 태양계 식구를 알아냈어요!`,
      qNames: { m0: '달은 위성', m1: '행성의 모습', p0: '중심', p1: '행성 고르기', p2: '고리' },
      preds: predsOf([['who', WHO], ['cmp', CMP]]),
      talk: ['집에 있는 공과 구슬로 태양계 행성을 순서대로 놓아 볼까?', '“가 보고 싶은 행성은 어디야? 왜?”'],
      limits: ['‘크기 견주기’ 그림은 행성끼리의 크기 차이를 맞춘 것이에요. 태양은 너무 커서 같은 크기 비율로 넣지 않았어요.', '줄 세운 그림은 태양과 행성 사이의 거리와 크기가 실제와 달라요.', '행성의 색과 무늬는 특징이 잘 보이게 그린 것이에요.'],
    });
  }

  /* =========================================================
     s4204 별과 별자리 [4과13-03]
     ========================================================= */
  if (has('s4204')) {
    const HK = [['dip', 0.3, 220, 170, 300, 170], ['cas', 13, 590, 140, 220, 120]];
    const hookArt = () => svg(`${night(90)}${HK.map(([k, l, x, y, w, h]) => stars(k, fit(k, l, x, y, w, h), 1.2)).join('')}${hills()}${house(640, 446, 1)}`, '밤하늘에 밝은 별들이 떠 있음');
    const FIRST = ['태양', '지구', '태양과 지구 둘 다', '아직 잘 모르겠어요'];
    // 태양 빛이 닿지 않는다면?
    function shade(k, p) {
      const t = ease(seg(p, .15, .6)), sx = lerp(820, 300, t);
      const lit = k === 'dip';
      const sh = nid();
      const obj = k === 'dip' ? stars('dip', fit('dip', 0.3, 580, 250, 290, 190), 1.15) : planet(k === 'earth' ? 'earth' : 'jupiter', 580, 250, k === 'earth' ? 88 : 116);
      const dark = !lit && t > .6 ? `<circle cx="580" cy="250" r="${k === 'earth' ? 89 : 117}" fill="#050817" opacity="${f((t - .6) / .4 * .93)}"/>` : '';
      const rays = k === 'dip' ? '' : [-44, 0, 44].map(a => `<path d="M176 ${250 + a} L${f(t > .5 ? sx - 14 : 440)} ${250 + a}" stroke="#ffd23f" stroke-width="7" ${RJ} stroke-dasharray="22 14"/>`).join('');
      const screen = `<g ${RJ}><path d="M${f(sx - 14)} 90 q14 -12 28 0 V410 q-14 12 -28 0Z" fill="#6b5b8e" stroke="#c9bdea" stroke-width="5"/></g>`;
      return svg(`${night(60)}<clipPath id="${sh}"><rect width="800" height="500"/></clipPath>${planet('sun', 80, 250, 86)}${rays}${obj}${dark}${p > .1 ? screen : ''}${chip(400, 56, '상상 실험: 태양 빛을 가린다면?', 34)}${p >= 1 ? chip(580, 456, lit ? '그래도 빛나요' : '어두워져요', 38, '#047857') : ''}`, '태양 빛을 가리는 상상 실험');
    }
    const WHY = ['밤에 빛나는 걸 봐서', '햇빛을 받는 것 같아서', '아주 멀리 있으니까', G];
    const KEEP = [['K', '계속 빛나 보여요'], ['D', '어두워져 안 보여요']];
    const LIGHT = [
      { k: 'earth', btn: '🌍 지구', q: '태양 빛을 가리면 <em>지구</em>는?', picks: KEEP, whys: WHY, go: '✋ 가려 보기', ans: ['D'], ms: 3400, play: p => shade('earth', p), result: { name: '지구', what: '어두워져요', note: '스스로 빛을 내지 않아요' } },
      { k: 'jupiter', btn: '🟤 목성', q: '밤하늘에서 반짝여 보이는 <em>목성</em>. 태양 빛을 가리면?', picks: KEEP, whys: WHY, go: '✋ 가려 보기', ans: ['D'], ms: 3400, play: p => shade('jupiter', p), result: { name: '목성', what: '어두워져요', note: '태양 빛을 받아 밝게 보여요' } },
      { k: 'dip', btn: '✨ 북두칠성의 별', q: '태양 빛이 닿지 않아도 <em>북두칠성의 별</em>은?', picks: KEEP, whys: WHY, go: '✋ 가려 보기', ans: ['K'], ms: 3400, play: p => shade('dip', p), result: { name: '북두칠성의 별', what: '계속 빛나요', note: '태양처럼 스스로 빛을 내는 별' } },
    ];
    // 종이컵 별자리
    const CUP = { dip: [0.3, 470, 190, 440, 230], cas: [13, 470, 190, 440, 210], umi: [21.5, 470, 190, 400, 240] };
    function cup(k, p) {
      const on = seg(p, .1, .3), dots = seg(p, .25, .55), line = seg(p, .55, .95);
      const [l, x, y, w, h] = CUP[k], P = fit(k, l, x, y, w, h);
      const lamp = `<g transform="translate(92 436) rotate(-32)" ${RJ}><path d="M-84 -20 H0 L24 -34 H42 V34 H24 L0 20 H-84 Q-96 0 -84 -20Z" fill="#ef6c4d" stroke="#ffd7c9" stroke-width="4"/><rect x="-58" y="-28" width="24" height="9" rx="4" fill="#ffd7c9"/></g>`;
      const paper = `<g transform="translate(158 396) rotate(58)" ${RJ}><path d="M-42 44 L-32 -40 Q0 -52 32 -40 L42 44 Q0 58 -42 44Z" fill="#232b3d" stroke="#aab7d6" stroke-width="5"/><ellipse cx="0" cy="-41" rx="32" ry="11" fill="#39455f" stroke="#aab7d6" stroke-width="4"/>${[[-14, -43], [-2, -39], [12, -45], [18, -38], [-6, -46]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.2" fill="${on ? '#fff3a6' : '#0b1020'}"/>`).join('')}</g>`;
      const beam = on ? `<path d="M178 378 L${f(x - w / 2 - 50)} ${f(y - h / 2 - 20)} L${f(x + w / 2 + 50)} ${f(y + h / 2 + 40)}Z" fill="#fff3a6" opacity="${f(on * .13)}"/>` : '';
      return svg(`<rect width="800" height="500" fill="#111729"/><path d="M0 452 H800 V500 H0Z" fill="#2a2320"/>${beam}${P.map(([a, b], i) => dots * P.length > i ? star(a, b, 6.5) : '').join('')}${links(k, P, line, '#ffd23f', 5)}${lamp}${paper}${p >= 1 ? chip(470, 420, STAR[k].name, 44, '#047857') : p < .1 ? chip(470, 210, '교실을 어둡게 하고', 36) + chip(470, 270, '손전등을 켜면?', 36) : ''}`, '종이컵과 손전등으로 별자리 나타내기');
    }
    const SW = ['이름에서 떠올라서', '밤하늘에서 본 것 같아서', '별 수를 생각해서', G];
    const CUPS = [
      { k: 'dip', btn: '① 북두칠성', q: '<em>북두칠성</em>을 벽에 비추면 무엇을 닮았을까?', picks: [['W', '알파벳 W'], ['L', '국자'], ['O', '동그란 고리']], whys: SW, go: '🔦 비추기', ans: ['L'], ms: 4200, play: p => cup('dip', p), result: { name: '북두칠성', what: '국자를 닮았어요', note: '밝은 별 일곱 개' } },
      { k: 'cas', btn: '② 카시오페이아', q: '<em>카시오페이아자리</em>는 무엇을 닮았을까?', picks: [['W', '알파벳 W'], ['L', '국자'], ['S', '네모 상자']], whys: SW, go: '🔦 비추기', ans: ['W'], ms: 4200, play: p => cup('cas', p), result: { name: '카시오페이아자리', what: '알파벳 W를 닮았어요', note: '밝은 별 다섯 개' } },
      { k: 'umi', btn: '③ 작은곰자리', q: '<em>작은곰자리</em>는 무엇을 닮았을까?', picks: [['O', '동그라미'], ['W', '알파벳 W'], ['H', '작은 손도끼']], whys: SW, go: '🔦 비추기', ans: ['H'], ms: 4200, play: p => cup('umi', p), result: { name: '작은곰자리', what: '작은 손도끼(작은 국자)를 닮았어요', note: '손잡이 끝에 북극성' } },
    ];
    // 큰곰자리와 북두칠성
    function bear() {
      const P = fit('dip', 0.3, 330, 190, 380, 150);
      const [A, B, C, D, E, F, H] = P;
      const at = (p, x, y) => `${f(p[0] + x)} ${f(p[1] + y)}`;
      const body = `M${at(D, -16, 6)} C${at(D, 26, -30)} ${at(A, -46, -30)} ${at(A, 8, -26)} C${at(A, 52, -28)} ${at(A, 72, -6)} ${at(A, 92, -18)} C${at(A, 100, -48)} ${at(A, 124, -46)} ${at(A, 124, -18)} C${at(A, 156, -8)} ${at(A, 178, 22)} ${at(A, 196, 42)} C${at(A, 198, 62)} ${at(A, 160, 64)} ${at(A, 130, 56)} C${at(A, 106, 66)} ${at(A, 90, 80)} ${at(B, 72, 34)} C${at(B, 78, 90)} ${at(B, 80, 150)} ${at(B, 96, 168)} C${at(B, 92, 186)} ${at(B, 48, 182)} ${at(B, 44, 166)} C${at(B, 40, 128)} ${at(B, 30, 104)} ${at(B, 6, 70)} C${at(B, -26, 62)} ${at(C, 50, 40)} ${at(C, 34, 44)} C${at(C, 30, 100)} ${at(C, 36, 136)} ${at(C, 46, 150)} C${at(C, 40, 168)} ${at(C, -4, 162)} ${at(C, -6, 146)} C${at(C, -12, 108)} ${at(C, -34, 76)} ${at(C, -30, 40)} C${at(C, -40, 6)} ${at(D, -38, 40)} ${at(D, -16, 6)}Z`;
      const tail = `M${at(D, -4, 14)} Q${at(E, 0, -4)} ${at(F, 0, 0)} Q${at(F, -40, 4)} ${at(H, -6, 8)}`;
      return svg(`${night(70)}<path d="${tail}" fill="none" stroke="#8fa6d8" stroke-width="34" opacity=".42" ${RJ}/><path d="${body}" fill="#8fa6d8" fill-opacity=".34" stroke="#b9cbf2" stroke-width="4" ${RJ}/><circle cx="${f(A[0] + 148)}" cy="${f(A[1] + 14)}" r="4" fill="#fff"/><path d="M${at(A, 186, 40)} q14 2 12 14" fill="none" stroke="#fff" stroke-width="6" ${RJ}/>${links('dip', P, 1, '#ffd23f', 5)}${stars('dip', P, 1.2)}${chip(220, 70, '북두칠성 (일곱 별)', 36)}${chip(560, 440, '큰곰자리', 40)}`, '큰곰자리 꼬리 부분의 북두칠성');
    }
    const trio = () => svg(`${night(60)}${[['dip', 0.3, 160, 220, 270, 170], ['cas', 13, 430, 220, 200, 130], ['umi', 21.5, 670, 220, 180, 190]].map(([k, l, x, y, w, h]) => { const P = fit(k, l, x, y, w, h); return links(k, P, 1) + stars(k, P, .9); }).join('')}${chip(160, 400, '북두칠성', 34)}${chip(430, 400, '카시오페이아', 34)}${chip(670, 400, '작은곰', 34)}`, '별을 이어 만든 별자리');
    const card = i => i === 0 ? shade('dip', 1) : i === 1 ? shade('earth', 1) : i === 2 ? trio() : bear();
    const Q_MYTH = [
      { q: '친구가 말해요. “아름다운 우리 <em>지구 별</em>! 지구도 별이야.” 과학으로 따지면 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['지구는 스스로 빛을 냈나요?'], why: '맞아요! 지구는 스스로 빛을 내지 않는 <em>행성</em>이에요.', art: s => s ? shade('earth', 1) : talk('“지구도', '별이야.”') },
      { q: '친구가 말해요. “<em>태양</em>은 별이 아니야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['별은 스스로 빛을 내는 천체예요.'], why: '맞아요! 태양은 스스로 빛을 내는 <em>별</em>이에요.', art: s => s ? planetSun() : talk('“태양은', '별이 아니야.”') },
    ];
    function planetSun() { return svg(`${night(60)}${planet('sun', 400, 240, 130)}${chip(400, 450, '태양은 스스로 빛을 내는 별', 38)}`, '태양'); }
    const Q_PRAC = [
      { q: '<em>태양계</em> 안에 있는 별은 몇 개일까요?', opts: ['1개', '8개', '셀 수 없이 많아요'], ans: '1개', hints: ['태양계에서 스스로 빛을 내는 것만 세요.'], why: '맞아요! 태양계의 별은 <em>태양 하나</em>예요.', art: s => s ? planetSun() : note(['태양계에 있는 별은?']) },
      { q: '별의 무리를 <em>연결해 이름 붙인 것</em>은?', opts: ['별자리', '태양계', '위성'], ans: '별자리', hints: ['국자 모양, W 모양을 떠올려요.'], why: '맞아요! <em>별자리</em>예요.', art: s => s ? trio() : hookArt() },
      { q: '<em>북두칠성</em>은 어느 별자리에 속할까요?', opts: ['큰곰자리', '작은곰자리', '카시오페이아자리'], ans: '큰곰자리', hints: ['꼬리 부분을 떠올려요.'], why: '맞아요! <em>큰곰자리</em>의 꼬리 부분이에요.', art: s => s ? bear() : svg(`${night(70)}${(P => stars('dip', P, 1.3))(fit('dip', 0.3, 400, 240, 440, 220))}`, '북두칠성의 별') },
    ];
    window.SROOM.add({
      id: 's4204', labStep: 2, reviewLabel: '🔍 별 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 밤하늘의 <em>별</em>은 달이나 지구와 무엇이 다를까?`, sub: '빛나는 까닭을 따져 보고 별자리도 만들어요!' }),
        S_.first({ art: hookArt, q: '태양과 지구 중에서 <em>별</em>은 무엇일까요?', opts: FIRST }),
        S_.trials({ key: 'light', cols: 'c3', head: '<em>스스로</em> 빛을 내는 것은 누구일까요?', art: k => shade(k || 'earth', 0), thumb: k => thumbOf(shade(k, 1)), cases: LIGHT, after: conclude('태양처럼 스스로 빛을 내는 천체를 별이라고 해요. 행성은 스스로 빛을 내지 않아요.') }),
        S_.trials({ key: 'cup', cols: 'c3', head: '종이컵에 구멍을 뚫어 <em>별자리</em>를 비춰 봐요.', art: k => k ? cup(k, 0) : cup('dip', 0), thumb: k => thumbOf(cup(k, 1)), cases: CUPS, after: conclude('밝게 보이는 별의 무리를 이어 이름 붙인 것을 별자리라고 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['태양처럼 <em>스스로 빛을 내는</em> 천체를 <em>별</em>이라고 해요.', '지구 같은 <em>행성</em>은 스스로 빛을 내지 않아요.', '옛날 사람들은 밝은 별의 무리를 이어 <em>별자리</em>라는 이름을 붙였어요.', '<em>북두칠성</em>은 <em>큰곰자리</em>의 꼬리 부분에 있는 일곱 별이에요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>별</em>과 <em>행성</em>이 어떻게 다른지 말해 봐요.', wonders: ['내가 별자리를 만든다면?', '별은 왜 반짝거릴까?', '별은 얼마나 멀리 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 별과 별자리를 알아냈어요!`,
      qNames: { m0: '지구 별?', m1: '태양은 별', p0: '태양계의 별', p1: '별자리', p2: '북두칠성' },
      preds: predsOf([['light', LIGHT], ['cup', CUPS]]),
      talk: ['종이컵에 구멍을 뚫어 방 벽에 별자리를 함께 비춰 볼까?', '“네가 별을 이어 이름 붙인다면 뭐라고 할래?”'],
      limits: ['‘태양 빛을 가린다면’은 실제로 할 수 없는 상상 실험이에요.', '같은 별자리라도 나라와 문화에 따라 이름과 이야기가 달라요. 북두칠성은 동양에서 부르는 이름이에요.', '별의 밝기와 모양은 알아보기 쉽게 크게 그렸어요. 종이컵 구멍을 뚫을 때는 손을 조심해요.'],
    });
  }

  /* =========================================================
     s4205 북극성 주변의 별자리 [4과13-03]
     ========================================================= */
  if (has('s4205')) {
    const CX = 400, CY = 244, K = 7, L0 = 18.3;
    const at = (k, lst) => STAR[k].pts.map(s => proj(s, lst, CX, CY, K));
    const POLE = lst => proj([2.53, 89.26], lst, CX, CY, K);
    const skyBase = lst => `${night(120, '#081030', '#1d3060', 11, 440)}${stars('dip', at('dip', lst), .8)}${stars('cas', at('cas', lst), .8)}${stars('umi', at('umi', lst), .8)}`;
    const ground = () => `${hills(462)}<text x="400" y="494" font-size="28" text-anchor="middle" fill="#e8efff">북</text><text x="44" y="494" font-size="28" text-anchor="middle" fill="#e8efff">서</text><text x="756" y="494" font-size="28" text-anchor="middle" fill="#e8efff">동</text>`;
    const poleTag = lst => { const [x, y] = POLE(lst); return `<circle cx="${f(x)}" cy="${f(y)}" r="17" fill="none" stroke="#ffd23f" stroke-width="4"/>${chip(x, y + 48, '북극성', 32)}`; };
    const hookArt = () => svg(`${skyBase(L0)}${ground()}${poleTag(L0)}`, '북쪽 밤하늘');
    const FIRST = ['국자 모양 별무리', 'W 모양 별무리', '둘 다 도움이 돼요', '아직 잘 모르겠어요'];
    // 별자리 찾기판 맞추기
    function find(k, p) {
      const P = at(k, L0), t = ease(seg(p, .12, .6)), line = seg(p, .62, .95);
      const cx = P.reduce((a, q) => a + q[0], 0) / P.length, cy = P.reduce((a, q) => a + q[1], 0) / P.length;
      const R = Math.max(...P.map(q => Math.hypot(q[0] - cx, q[1] - cy))) + 30;
      const bx = lerp(k === 'cas' ? 170 : 640, cx, t), by = lerp(100, cy, t), rot = (1 - t) * 150;
      const board = p > .05 && p < .99 ? `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(rot)})"><circle r="${f(R)}" fill="#bfe3ff" fill-opacity=".16" stroke="#bfe3ff" stroke-width="5"/>${P.map(([x, y]) => `<circle cx="${f(x - cx)}" cy="${f(y - cy)}" r="12" fill="none" stroke="#ffd23f" stroke-width="3.5"/>`).join('')}</g>` : '';
      const nm = { dip: [-14, 1], cas: [10, -1], umi: [0, -1] }[k];
      const ys = P.map(q => q[1]);
      const label = p >= 1 ? chip(cx + nm[0], nm[1] > 0 ? Math.max(...ys) + 52 : Math.min(...ys) - 28, STAR[k].name, 36, '#047857') : '';
      return svg(`${skyBase(L0)}${links(k, P, line)}${stars(k, P, .8)}${ground()}${poleTag(L0)}${board}${label}`, `북쪽 하늘에서 ${p >= 1 ? STAR[k].name : '별자리'} 찾기`);
    }
    const SW = ['별을 세어 보면', '모양이 그럴 것 같아서', '전에 본 적이 있어서', G];
    const FIND = [
      { k: 'dip', btn: '🥄 국자 모양 찾기', q: '<em>국자 모양</em> 북두칠성은 별 몇 개로 이루어졌을까?', picks: [['5', '5개'], ['7', '7개'], ['12', '12개']], whys: SW, go: '🔎 찾기판 대 보기', ans: ['7'], ms: 4600, play: p => find('dip', p), result: { name: '북두칠성', what: '별 7개, 국자 모양', note: '큰곰자리의 꼬리 부분' } },
      { k: 'cas', btn: '✨ 카시오페이아 찾기', q: '<em>카시오페이아자리</em>의 밝은 별을 이으면?', picks: [['W', 'W 모양'], ['O', '동그라미'], ['L', '긴 한 줄']], whys: SW, go: '🔎 찾기판 대 보기', ans: ['W'], ms: 4600, play: p => find('cas', p), result: { name: '카시오페이아자리', what: 'W 모양 (돌아가면 M처럼)', note: '밝은 별 5개' } },
      { k: 'umi', btn: '⭐ 북극성의 자리', q: '<em>북극성</em>은 어느 별자리에 있을까?', picks: [['D', '북두칠성'], ['C', '카시오페이아자리'], ['U', '작은곰자리']], whys: ['가까이 있어 보여서', '밝은 별끼리 이으면', '들어 본 적이 있어서', G], go: '🔎 찾기판 대 보기', ans: ['U'], ms: 4600, play: p => find('umi', p), result: { name: '북극성', what: '작은곰자리에 있어요', note: '북쪽 하늘의 별' } },
    ];
    const lines3 = lst => ['dip', 'cas', 'umi'].map(k => links(k, at(k, lst), 1) + stars(k, at(k, lst), .8)).join('');
    const names3 = lst => ['dip', 'cas'].map(k => { const P = at(k, lst), x = P.reduce((a, q) => a + q[0], 0) / P.length; return chip(clamp(x, 130, 650), Math.min(...P.map(q => q[1])) - 24, STAR[k].name, 30); }).join('');
    // 몇 시간 뒤 / 북극성을 사이에 두고
    function later(k, p) {
      if (k === 'later') {
        const t = ease(seg(p, .15, .9)), lst = L0 + 2 * t;
        const ghost = p > .2 ? `<g opacity=".35">${links('dip', at('dip', L0), 1, '#8fa3c4')}${links('cas', at('cas', L0), 1, '#8fa3c4')}</g>` : '';
        const hour = p >= .15 ? chip(116, 56, `${Math.round(2 * t)}시간 뒤`, 36) : chip(116, 56, '지금', 36);
        return svg(`${night(60, '#081030', '#1d3060', 11, 440)}${ghost}${lines3(lst)}${names3(lst)}${ground()}${poleTag(lst)}${hour}`, '몇 시간 뒤 북쪽 하늘');
      }
      const t = ease(seg(p, .2, .85));
      if (p < .2) return svg(`${skyBase(L0)}${ground()}${poleTag(L0)}`, '북극성을 기준으로 본 두 별자리');
      const D = at('dip', L0), C = at('cas', L0), mean = P => [P.reduce((a, q) => a + q[0], 0) / P.length, P.reduce((a, q) => a + q[1], 0) / P.length];
      const a = mean(D), b = mean(C), o = POLE(L0);
      const arrow = q => t ? `<path d="M${o.map(f)} L${f(lerp(o[0], q[0], t * .72))} ${f(lerp(o[1], q[1], t * .72))}" stroke="#ffd23f" stroke-width="7" stroke-dasharray="16 12" ${RJ}/>` : '';
      return svg(`${night(60, '#081030', '#1d3060', 11, 440)}${lines3(L0)}${arrow(a)}${arrow(b)}${names3(L0)}${ground()}${poleTag(L0)}${p >= 1 ? chip(400, 430, '북극성을 사이에 두고 반대쪽', 36, '#047857') : ''}`, '북극성을 기준으로 본 두 별자리');
    }
    const TIME = [
      { k: 'later', btn: '🕘 2시간 뒤', q: '<em>몇 시간 뒤</em>에 다시 보면 북두칠성의 자리는?', picks: [['S', '똑같은 자리에 있어요'], ['M', '자리가 달라져 있어요'], ['X', '하늘에서 없어져요']], whys: ['해와 달도 움직여 보이니까', '별은 가만히 있을 것 같아서', '전에 본 적이 있어서', G], go: '⏳ 2시간 보내기', ans: ['M'], ms: 5600, play: p => later('later', p), result: { name: '2시간 뒤', what: '별자리의 자리가 달라져요', note: '북극성은 거의 그대로' } },
      { k: 'opp', btn: '↔️ 두 별자리', q: '북극성에서 볼 때 <em>북두칠성</em>과 <em>카시오페이아자리</em>는?', picks: [['SAME', '같은 쪽에 붙어 있어요'], ['OPP', '서로 반대쪽에 있어요']], whys: ['찾기판에서 본 자리를 떠올려서', '모양이 달라서', '둘 다 잘 보이니까', G], go: '📍 이어 보기', ans: ['OPP'], ms: 3600, play: p => later('opp', p), result: { name: '두 별자리', what: '서로 반대쪽에 있어요', note: '하나가 안 보이면 다른 하나를 찾아요' } },
    ];
    // 안전하게 관찰하기
    function safe() {
      const icon = (x, y, inner, t) => `<g transform="translate(${x} ${y})"><rect x="-176" y="-108" width="352" height="216" rx="22" fill="#fff" stroke="#b9d6ec" stroke-width="5"/>${inner}${chip(0, 86, t, 30)}</g>`;
      const compass = `<g transform="translate(0 -20)" ${RJ}><circle r="58" fill="#f8fafc" stroke="#475569" stroke-width="7"/><path d="M0 -44 L13 0 H-13Z" fill="#ef4444"/><path d="M0 44 L13 0 H-13Z" fill="#94a3b8"/><circle r="6" fill="#1f2937"/></g>`;
      const coat = `<g transform="translate(0 -22)" ${RJ}><path d="M-26 -58 L-62 -38 L-78 28 L-52 36 L-40 -6 L-42 62 H42 L40 -6 L52 36 L78 28 L62 -38 L26 -58 Q0 -36 -26 -58Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/><path d="M0 -40 V62" stroke="#dbeafe" stroke-width="5"/></g>`;
      const torch = `<g transform="translate(-14 -20) rotate(-24)" ${RJ}><path d="M-60 -16 H4 L24 -28 H38 V28 H24 L4 16 H-60 Q-70 0 -60 -16Z" fill="#ef6c4d" stroke="#9a3412" stroke-width="5"/><path d="M42 -22 L86 -38 L86 38 L42 22Z" fill="#fde68a" opacity=".85"/></g>`;
      const place = `<g transform="translate(0 -18)" ${RJ}><rect x="-84" y="-58" width="168" height="112" rx="12" fill="#101c44"/>${[[-52, -30], [-14, -40], [24, -22], [56, -38], [6, -6]].map(([x, y]) => star(x, y, 4)).join('')}<path d="M-84 30 C-40 6 0 44 40 26 C60 18 76 24 84 28 V54 H-84Z" fill="#4f9d4a"/></g>`;
      return svg(`${day()}${icon(205, 128, compass, '나침반으로 북쪽 찾기')}${icon(595, 128, place, '탁 트이고 어두운 곳')}${icon(205, 372, torch, '어른과 함께, 손전등')}${icon(595, 372, coat, '따뜻한 옷, 너무 늦지 않게')}`, '밤하늘을 안전하게 관찰하는 방법');
    }
    const all = () => svg(`${night(60, '#081030', '#1d3060', 11, 440)}${lines3(L0)}${names3(L0)}${ground()}${poleTag(L0)}`, '북극성 주변의 별자리');
    const card = i => i === 0 ? find('umi', 1) : i === 1 ? all() : i === 2 ? later('later', 1) : safe();
    const Q_MYTH = [
      { q: '친구가 말해요. “별자리는 밤새 <em>같은 자리</em>에 멈춰 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['2시간 뒤의 하늘을 떠올려요.'], why: '맞아요! 시간이 지나면 별자리의 <em>자리가 달라져요</em>.', art: s => s ? later('later', 1) : talk('“별자리는', '안 움직여.”') },
      { q: '친구가 말해요. “북극성은 <em>북두칠성 안</em>에 있는 별이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['북극성은 어느 별자리에 있었나요?'], why: '맞아요! 북극성은 <em>작은곰자리</em>에 있어요.', art: s => s ? find('umi', 1) : talk('“북극성은', '북두칠성에 있어.”') },
    ];
    const Q_PRAC = [
      { q: '<em>북극성</em>은 어느 쪽 하늘에서 볼 수 있을까요?', opts: ['북쪽', '남쪽', '서쪽'], ans: '북쪽', hints: ['이름의 첫 글자를 떠올려요.'], why: '맞아요! <em>북쪽</em> 하늘이에요.', art: s => s ? all() : note(['북극성은', '어느 쪽 하늘?']) },
      { q: '북극성 주변에서 볼 수 있는 <em>W 모양</em> 별자리는?', opts: ['카시오페이아자리', '큰곰자리', '작은곰자리'], ans: '카시오페이아자리', hints: ['찾기판에서 본 모양을 떠올려요.'], why: '맞아요! <em>카시오페이아자리</em>예요.', art: s => s ? find('cas', 1) : note(['W 모양', '별자리는?']) },
      { q: '밤하늘을 <em>바르게</em> 관찰하는 모습은?', opts: ['어른과 함께 탁 트이고 안전한 곳에서', '혼자 가로등 없는 산속에서', '밤새도록 옷을 얇게 입고'], ans: '어른과 함께 탁 트이고 안전한 곳에서', hints: ['안전을 먼저 생각해요.'], why: '맞아요! <em>어른과 함께 안전하게</em> 관찰해요.', art: s => s ? safe() : note(['밤하늘 관찰,', '어떻게 할까?']) },
    ];
    window.SROOM.add({
      id: 's4205', labStep: 2, reviewLabel: '🔍 별자리 찾기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 별이 가득한 <em>북쪽 하늘</em>에서 별자리를 어떻게 찾을까?`, sub: '찾기판을 대 보고 별자리를 찾아요!' }),
        S_.first({ art: hookArt, q: '북극성 둘레에서 <em>길잡이</em>가 되는 모양은 무엇일까요?', opts: FIRST }),
        S_.trials({ key: 'find', cols: 'c3', head: '<em>별자리 찾기판</em>을 밤하늘에 대 봐요.', art: k => k ? find(k, 0) : hookArt(), thumb: k => thumbOf(find(k, 1)), cases: FIND, after: conclude('북극성 주변에는 북두칠성을 포함한 큰곰자리, 작은곰자리, 카시오페이아자리가 있어요.') }),
        S_.trials({ key: 'time', head: '시간이 지나면 <em>자리</em>는 어떻게 될까요?', art: k => later(k || 'later', 0), thumb: k => thumbOf(later(k, 1)), cases: TIME, after: conclude('북두칠성과 카시오페이아자리는 북극성을 사이에 두고 있고, 시간이 지나면 자리가 달라져요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>북극성</em>은 북쪽 하늘의 별이고 <em>작은곰자리</em>에 있어요.', '북극성 둘레에는 <em>북두칠성</em>(큰곰자리), <em>카시오페이아자리</em> 등이 있어요.', '별자리의 <em>자리</em>는 시간이 지나면 달라져요.', '밤하늘은 <em>어른과 함께</em>, 탁 트이고 안전한 곳에서 관찰해요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '밤하늘에서 <em>북극성 주변 별자리</em>를 찾는 방법을 말해 봐요.', wonders: ['우리 집 창문에서도 보일까?', '북극성 주변에 다른 별자리는 뭐가 있을까?', '별자리는 왜 자리가 달라질까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 북쪽 하늘의 별자리를 알아냈어요!`,
      qNames: { m0: '별자리의 자리', m1: '북극성의 별자리', p0: '어느 쪽 하늘', p1: 'W 모양', p2: '안전하게 관찰' },
      preds: predsOf([['find', FIND], ['time', TIME]]),
      talk: ['맑은 날 저녁, 나침반으로 북쪽을 찾고 함께 하늘을 볼까?', '“국자 모양이 안 보이면 무엇을 찾아보면 좋을까?”'],
      limits: ['별의 자리는 실제 위치를 바탕으로 그렸지만, 별의 크기와 수는 알아보기 쉽게 바꾸었어요.', '북두칠성과 카시오페이아자리가 왼쪽·오른쪽 어디에 있는지는 계절과 시각에 따라 달라요.', '건물이나 산에 가리면 낮게 있는 별자리는 안 보일 수 있어요.'],
    });
  }
})();
