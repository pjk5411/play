/* =========================================================
   과학 탑 3학년 「식물이 사는 곳과 몸」(s3133) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과03-02] (2022 개정)
   단원: 식물의 생활 — 사는 곳에 알맞은 식물의 생김새
   질문(사막·연못) → 처음 생각 → 민들레를 사막·물속에 옮기면(아는 것)
   → 흙에 뿌리를 안 박고 뜨는 부레옥잠(막히는 장면) → 선인장 실험·마르기 모형 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'hb' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;

  /* ---------- 식물 그림: (x,y) = 땅(물) 높이의 가운데 ---------- */
  const at = (x, y, sc, body) => `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">${body}</g>`;
  // 잎 하나: 밑동 (0,0) 에서 각도 a, 길이 L
  const lance = (a, L, w, fill, line = '#2c6b2f') => `<g transform="rotate(${a})"><path d="M0 0 C ${w} ${-L * .25} ${w * .9} ${-L * .7} 0 ${-L} C ${-w * .9} ${-L * .7} ${-w} ${-L * .25} 0 0Z" fill="${fill}" stroke="${line}" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -4 Q 2 ${-L * .5} 0 ${-L * .86}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`;
  // 톱니 잎(민들레): 갈라진 가장자리
  const dleaf = (a, L, fill) => `<g transform="rotate(${a})"><path d="M0 0 L 5 ${-L * .2} L 15 ${-L * .26} L 8 ${-L * .38} L 19 ${-L * .5} L 9 ${-L * .56} L 16 ${-L * .72} L 6 ${-L * .76} L 9 ${-L * .9} L 0 ${-L} L -9 ${-L * .9} L -6 ${-L * .76} L -16 ${-L * .72} L -9 ${-L * .56} L -19 ${-L * .5} L -8 ${-L * .38} L -15 ${-L * .26} L -5 ${-L * .2}Z" fill="${fill}" stroke="#35702a" stroke-width="2.2" stroke-linejoin="round"/><path d="M0 -4 L0 ${-L * .84}" stroke="#d9f0b8" stroke-width="2.4"/></g>`;
  // wilt 0..1: 시듦
  function dandelion(wilt = 0) {
    const g = wilt > .5 ? '#b3a24e' : '#5faa45', d = wilt * 46;
    const roots = `<path d="M0 0 C 2 26 -3 46 2 70 M0 22 C -12 30 -16 40 -24 46 M1 36 C 12 44 16 52 24 56" fill="none" stroke="#b08250" stroke-width="5" stroke-linecap="round"/>`;
    const leaves = [[-78, 84], [-48, 96], [48, 96], [78, 84], [-20, 72], [22, 72]].map(([a, L]) => dleaf(a + (a < 0 ? -d * .5 : d * .5), L, g)).join('');
    const hx = wilt * 62, hy = -128 + wilt * 96;
    const stem = `<path d="M0 -2 Q ${f(hx * .2)} ${f(-90 + wilt * 26)} ${f(hx)} ${f(hy)}" fill="none" stroke="${wilt > .5 ? '#9a8c46' : '#6d9a3a'}" stroke-width="6" stroke-linecap="round"/>`;
    const petals = Array.from({ length: 22 }, (_, i) => `<path transform="rotate(${i * 360 / 22})" d="M0 0 C 6 -12 5 -25 1 -28 C -4 -25 -5 -12 0 0Z" fill="${wilt > .5 ? '#d5a93c' : '#ffd21f'}" stroke="#d99a06" stroke-width="1.2"/>`).join('');
    const head = `<g transform="translate(${f(hx)} ${f(hy)}) scale(${1 - wilt * .25})">${petals}<circle r="9" fill="#f5b800"/></g>`;
    return roots + leaves + stem + head;
  }
  const cactusBody = () => {
    const col = (x, y, w, h) => {
      const r = w / 2, p = `M${x - r} ${y} L${x - r} ${y - h + r} C ${x - r} ${y - h - r * .35} ${x + r} ${y - h - r * .35} ${x + r} ${y - h + r} L${x + r} ${y}Z`;
      let s = `<path d="${p}" fill="#4f9d57" stroke="#245c30" stroke-width="3" stroke-linejoin="round"/>`;
      for (const q of [-.45, 0, .45]) s += `<path d="M${f(x + q * w)} ${y - 4} L${f(x + q * w)} ${f(y - h + r * .7)}" stroke="#2f7a3d" stroke-width="2.4" stroke-linecap="round"/>`;
      for (let yy = y - 18; yy > y - h + r; yy -= 26) for (const q of [-.45, 0, .45]) s += `<path d="M${f(x + q * w)} ${yy} l -8 -6 M${f(x + q * w)} ${yy} l 8 -6 M${f(x + q * w)} ${yy} l 0 -10" stroke="#f4ead0" stroke-width="2" stroke-linecap="round"/>`;
      return s;
    };
    const arm = (d) => `<path d="${d}" fill="none" stroke="#245c30" stroke-width="36" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#4f9d57" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f4ead0" stroke-width="30" stroke-dasharray="2 24" stroke-opacity=".9"/><path d="${d}" fill="none" stroke="#4f9d57" stroke-width="24" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#2f7a3d" stroke-width="2.4" stroke-linecap="round"/>`;
    return arm('M-24 -78 C -62 -78 -66 -92 -66 -132') + arm('M24 -104 C 60 -104 64 -120 64 -154') + col(0, 0, 58, 190) +
      `<g transform="translate(0 -196)">${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M0 0 C 7 -8 6 -17 0 -20 C -6 -17 -7 -8 0 0Z" fill="#ff7bac" stroke="#c2417a" stroke-width="1.4"/>`).join('')}<circle r="6" fill="#ffd54a"/></g>`;
  };
  // 수련: 물 위에 뜬 잎, 긴 잎자루, 바닥 흙의 뿌리. depth = 바닥까지
  function lily(depth = 170) {
    const pad = (x, y, rx) => `<path transform="translate(${x} ${y})" d="M0 0 L ${rx * .92} ${-rx * .11} C ${rx * .7} ${-rx * .36} ${-rx * .7} ${-rx * .36} ${-rx} ${0} C ${-rx * .8} ${rx * .34} ${rx * .7} ${rx * .34} ${rx * .94} ${rx * .09}Z" fill="#43a35a" stroke="#1f6b35" stroke-width="3" stroke-linejoin="round"/><path transform="translate(${x} ${y})" d="M0 0 L ${-rx * .8} 0 M0 0 L ${-rx * .5} ${-rx * .17} M0 0 L ${-rx * .5} ${rx * .17} M0 0 L ${rx * .3} ${-rx * .22} M0 0 L ${rx * .3} ${rx * .22}" stroke="#bfe6c4" stroke-width="1.8" fill="none"/>`;
    const stalk = x => `<path d="M${x} 0 C ${x + 16} ${depth * .35} ${-x * .2} ${depth * .65} 0 ${depth}" fill="none" stroke="#5f8f3a" stroke-width="6" stroke-linecap="round"/>`;
    const petal = (a, L, c) => `<path transform="rotate(${a})" d="M0 0 C ${L * .3} ${-L * .3} ${L * .24} ${-L * .8} 0 ${-L} C ${-L * .24} ${-L * .8} ${-L * .3} ${-L * .3} 0 0Z" fill="${c}" stroke="#d1588b" stroke-width="1.6"/>`;
    return stalk(-70) + stalk(72) + stalk(4) + `<path d="M0 ${depth} q -24 8 -34 24 M0 ${depth} q 4 14 0 30 M0 ${depth} q 22 8 34 22" fill="none" stroke="#a9805a" stroke-width="5" stroke-linecap="round"/>` +
      pad(-72, 2, 62) + pad(76, 8, 54) + `<g transform="translate(4 -6)">${[-72, -46, -20, 20, 46, 72].map(a => petal(a, 46, '#ffc3da')).join('')}${[-30, 0, 30].map(a => petal(a, 40, '#ffa1c5')).join('')}<circle cy="-12" r="8" fill="#ffd54a"/></g>`;
  }
  // 부레옥잠: 볼록한 잎자루, 수염뿌리
  function hyacinth() {
    const roots = Array.from({ length: 13 }, (_, i) => { const x = (i - 6) * 7; return `<path d="M${x * .5} 8 C ${x} 40 ${x * 1.3 + (i % 2 ? 8 : -8)} 62 ${x * 1.4} ${86 + (i % 3) * 16}" fill="none" stroke="#6b4a7a" stroke-width="3" stroke-linecap="round"/>`; }).join('');
    const stalk = (a, L) => `<g transform="rotate(${a})"><path d="M-5 0 C -8 ${-L * .15} -22 ${-L * .28} -20 ${-L * .45} C -18 ${-L * .62} -7 ${-L * .66} -5 ${-L * .76} L 5 ${-L * .76} C 7 ${-L * .66} 18 ${-L * .62} 20 ${-L * .45} C 22 ${-L * .28} 8 ${-L * .15} 5 0Z" fill="#7ab84e" stroke="#3b7a2e" stroke-width="2.6" stroke-linejoin="round"/>
      <path transform="translate(0 ${-L * .76})" d="M0 2 C 30 -4 42 -30 26 -46 C 14 -58 -14 -58 -26 -46 C -42 -30 -30 -4 0 2Z" fill="#4c9b3f" stroke="#2d6b27" stroke-width="2.6"/><path transform="translate(0 ${-L * .76})" d="M0 0 C -2 -18 -2 -36 0 -52 M0 0 C -12 -14 -20 -28 -22 -40 M0 0 C 12 -14 20 -28 22 -40" fill="none" stroke="#cfe9b8" stroke-width="1.8"/></g>`;
    return roots + stalk(-62, 88) + stalk(60, 90) + stalk(-26, 112) + stalk(28, 108) + stalk(0, 92) + `<path d="M-18 4 C -8 14 8 14 18 4 C 8 -4 -8 -4 -18 4Z" fill="#5f8f3a"/>`;
  }
  function aloe() {
    const leaf = (a, L, w) => `<g transform="rotate(${a})"><path d="M${-w} 0 C ${-w * .9} ${-L * .4} ${-w * .4} ${-L * .75} 0 ${-L} C ${w * .4} ${-L * .75} ${w * .9} ${-L * .4} ${w} 0Z" fill="#7cbf8e" stroke="#2f7a54" stroke-width="3" stroke-linejoin="round"/><path d="M0 -8 C 2 ${-L * .4} 1 ${-L * .6} 0 ${-L * .85}" stroke="#d6f0dc" stroke-width="3" fill="none"/><path d="M${-w * .82} ${-L * .3} l -6 -4 M${-w * .5} ${-L * .62} l -6 -4 M${w * .82} ${-L * .3} l 6 -4 M${w * .5} ${-L * .62} l 6 -4" stroke="#2f7a54" stroke-width="3" stroke-linecap="round"/></g>`;
    return leaf(-66, 120, 20) + leaf(66, 120, 20) + leaf(-36, 150, 22) + leaf(36, 150, 22) + leaf(-10, 166, 22) + leaf(14, 140, 20);
  }
  // 검정말: 물속에 잠긴 줄기
  function hydrilla() {
    const one = (x, H, s) => { let o = `<path d="M${x} 0 C ${x + 14 * s} ${-H * .33} ${x - 14 * s} ${-H * .66} ${x + 8 * s} ${-H}" fill="none" stroke="#2f7d4f" stroke-width="5" stroke-linecap="round"/>`; for (let i = 1; i <= 7; i++) { const t = i / 8, px = x + (t < .5 ? 10 : -8) * s * Math.sin(t * Math.PI * 2) * .8, py = -H * t; o += `<g transform="translate(${f(px)} ${f(py)})">${lance(-72, 26, 5, '#4fae6a')}${lance(72, 26, 5, '#4fae6a')}${lance(-30, 22, 4, '#5cbc76')}${lance(30, 22, 4, '#5cbc76')}</g>`; } return o; };
    return one(-34, 150, 1) + one(10, 184, -1) + one(46, 130, 1);
  }

  /* ---------- 장면 ---------- */
  const sky = c => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const field = () => `${sky('#dff1ff')}<path d="M0 352 Q 200 330 400 350 T 800 344 V500 H0Z" fill="#8b6844"/><path d="M0 352 Q 200 330 400 350 T 800 344" fill="none" stroke="#6cae4a" stroke-width="14"/>`;
  const desert = () => `${sky('#fff1d6')}<circle cx="668" cy="96" r="46" fill="#ffc23d"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<path d="M${f(668 + 58 * Math.cos(a))} ${f(96 + 58 * Math.sin(a))} L${f(668 + 74 * Math.cos(a))} ${f(96 + 74 * Math.sin(a))}" stroke="#ffc23d" stroke-width="7" stroke-linecap="round"/>`; }).join('')}<path d="M0 300 Q 190 250 380 312 T 800 290 V500 H0Z" fill="#f2d491"/><path d="M0 362 Q 240 336 480 366 T 800 354 V500 H0Z" fill="#e6bf6c"/>`;
  const pond = (top = 200) => `${sky('#e3f3ff')}<rect y="${top}" width="800" height="${500 - top}" fill="#a9ddf2"/><path d="M0 ${top} q 50 -9 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0 t 100 0" fill="none" stroke="#4aa9d4" stroke-width="5"/><path d="M0 452 Q 200 436 420 454 T 800 446 V500 H0Z" fill="#8b6844"/>`;

  const homes = () => svg(`${sky('#eaf6ff')}<clipPath id="hbL${++uid}"><rect x="16" y="16" width="376" height="468" rx="18"/></clipPath><clipPath id="hbR${uid}"><rect x="408" y="16" width="376" height="468" rx="18"/></clipPath>
    <g clip-path="url(#hbL${uid})"><rect x="16" y="16" width="376" height="468" fill="#fff1d6"/><path d="M16 380 Q 120 350 220 384 T 392 372 V484 H16Z" fill="#f2d491"/>${at(204, 400, 1.35, cactusBody())}</g>
    <g clip-path="url(#hbR${uid})"><rect x="408" y="16" width="376" height="468" fill="#e3f3ff"/><rect x="408" y="200" width="376" height="284" fill="#a9ddf2"/><path d="M408 200 q 47 -9 94 0 t 94 0 t 94 0 t 94 0" fill="none" stroke="#4aa9d4" stroke-width="5"/>${at(596, 214, 1.25, hyacinth())}</g>
    ${chip(204, 462, '사막의 선인장', 34)}${chip(596, 462, '연못의 부레옥잠', 34)}`, '사막의 선인장과 연못의 부레옥잠');
  // 민들레 옮겨 심기: where = 'desert' | 'water'
  function moved(where, p = 0, o = {}) {
    const here = p > .12, wilt = clamp((p - .35) / .55);
    let body;
    if (!here) body = field() + at(400, 350, 1.3, dandelion(0)) + chip(400, 476, '들의 민들레', 34, '#fff').replace('stroke="#fff"', 'stroke="#6b4a2c"');
    else if (where === 'desert') body = desert() + at(400, 372, 1.3, dandelion(wilt)) + (wilt >= 1 ? chip(400, 56, '비가 거의 오지 않아 시들었어요', 34, '#b45309') : chip(400, 56, '사막으로 옮겼어요', 34, '#b45309'));
    else body = pond(120) + at(400, 364, 1.25, dandelion(wilt * .8)) + `<rect y="126" width="800" height="330" fill="#3b9fd0" opacity=".18"/>` + (wilt >= 1 ? chip(400, 56, '물속에 잠겨 살기 어려워요', 34, '#0b63c5') : chip(400, 56, '연못 물속으로 옮겼어요', 34, '#0b63c5'));
    return svg(body, where === 'desert' ? '사막에 옮긴 민들레' : '연못에 옮긴 민들레', o.cls || '');
  }
  /* 부레옥잠 잎자루 */
  const petioleOut = 'M400 452 C 378 408 262 372 268 262 C 274 170 352 154 370 92 L 430 92 C 448 154 526 170 532 262 C 538 372 422 408 400 452Z';
  function holes() {
    let s = '';
    for (let y = 122; y < 420; y += 34) for (let x = 282; x < 530; x += 38) {
      const xx = x + ((y / 34) % 2 ? 19 : 0), dx = Math.abs(xx - 400), half = y < 170 ? 24 : y < 230 ? 76 : y < 320 ? 108 : y < 370 ? 80 : y < 400 ? 46 : 16;
      if (dx < half) s += `<path d="M${xx - 14} ${y} q 0 -14 14 -14 q 15 1 14 15 q -2 13 -15 13 q -14 -1 -13 -14Z" fill="#f4fbe8" stroke="#8fbf63" stroke-width="3"/>`;
    }
    return s;
  }
  function cut(p = 0, o = {}) {
    const open = p > .55, slide = clamp(p / .55);
    const knife = p < .02 ? '' : p < .55 ? `<g transform="translate(400 ${f(30 + slide * 430)})"><path d="M-190 0 L 96 0 L 120 16 L -190 16Z" fill="#dfe6ee" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/><rect x="120" y="-6" width="96" height="28" rx="12" fill="#c0844a" stroke="#7a4f27" stroke-width="4"/></g>` : '';
    const inside = open ? `<path d="${petioleOut}" fill="#dcedc2" stroke="#3b7a2e" stroke-width="10" stroke-linejoin="round"/>${holes()}` : `<path d="${petioleOut}" fill="#7ab84e" stroke="#3b7a2e" stroke-width="10" stroke-linejoin="round"/><path d="M386 110 C 360 190 300 210 304 280" fill="none" stroke="#cfe9b8" stroke-width="10" stroke-linecap="round"/>`;
    return svg(`${sky('#eaf6ff')}<rect x="150" y="24" width="500" height="452" rx="26" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${inside}${knife}${chip(400, 64, open ? '잎자루를 자른 속' : '부레옥잠의 잎자루', 34)}`, open ? '구멍이 아주 많은 잎자루 속' : '볼록한 부레옥잠 잎자루', o.cls || '');
  }
  function press(p = 0, o = {}) {
    const sq = clamp((p - .1) / .2), bub = clamp((p - .3) / .65), pinch = 100 * sq;
    const tong = s => `<g transform="translate(${400 + s * (150 - pinch)} 330) scale(${s} 1)"><path d="M0 -12 C 60 -22 130 -96 176 -190 L 200 -178 C 158 -78 80 0 0 16 C -14 12 -14 -8 0 -12Z" fill="#c9d3df" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/></g>`;
    const bubbles = bub <= 0 ? '' : Array.from({ length: 16 }, (_, i) => { const t = bub * 1.6 - i * .06; if (t <= 0 || t > 1) return p >= 1 && i % 2 ? `<circle cx="${f(330 + (i * 47) % 150)}" cy="${150 + (i % 4) * 18}" r="${7 + i % 3 * 3}" fill="#fff" fill-opacity=".85" stroke="#3b9fd0" stroke-width="3"/>` : ''; return `<circle cx="${f(400 + ((i * 53) % 130 - 65) * (.4 + t))}" cy="${f(300 - t * 170)}" r="${f(6 + (i % 3) * 4)}" fill="#fff" fill-opacity=".85" stroke="#3b9fd0" stroke-width="3"/>`; }).join('');
    const body = `<g transform="translate(400 338) scale(${f((1 - sq * .25) * .52)} .52) translate(-400 -272)"><path d="${petioleOut}" fill="#7ab84e" stroke="#3b7a2e" stroke-width="14" stroke-linejoin="round"/></g>`;
    return svg(`${sky('#eaf6ff')}<path d="M110 70 L 140 440 C 142 462 156 470 180 470 L 620 470 C 644 470 658 462 660 440 L 690 70" fill="#cfeefc" stroke="#64a9cc" stroke-width="7" stroke-linejoin="round"/><path d="M124 128 q 46 -9 92 0 t 92 0 t 92 0 t 92 0 t 92 0 t 92 0" fill="none" stroke="#4aa9d4" stroke-width="5"/>
      ${body}${tong(-1)}${tong(1)}${bubbles}${chip(400, 50, '물속에서 잎자루를 눌러요', 34)}`, p >= 1 ? '눌린 잎자루에서 공기 방울이 올라와요' : '물속의 잎자루와 집게', o.cls || '');
  }
  /* 선인장 줄기 자르고 휴지 대기 */
  function wet(p = 0, o = {}) {
    const open = p > .25, touch = clamp((p - .3) / .3), soak = clamp((p - .55) / .4);
    const whole = at(230, 420, 1.55, cactusBody());
    const slice = `<g transform="translate(230 280)"><path d="M0 -150 C 26 -150 30 -128 56 -134 C 80 -138 78 -108 104 -106 C 134 -100 118 -74 138 -58 C 160 -38 134 -22 146 0 C 160 22 134 38 138 58 C 140 82 112 80 104 106 C 94 130 74 112 56 134 C 38 156 20 138 0 150 C -20 138 -38 156 -56 134 C -74 112 -94 130 -104 106 C -112 80 -140 82 -138 58 C -134 38 -160 22 -146 0 C -134 -22 -160 -38 -138 -58 C -118 -74 -134 -100 -104 -106 C -78 -108 -80 -138 -56 -134 C -30 -128 -26 -150 0 -150Z" fill="#4f9d57" stroke="#245c30" stroke-width="6" stroke-linejoin="round"/><circle r="112" fill="#cdeeb8"/><circle r="48" fill="#e6f7d6" stroke="#9ccc7a" stroke-width="5"/>${[[-70, -30], [62, -52], [-30, 72], [78, 34], [-82, 38], [8, -84], [44, 74]].map(([x, y]) => `<path d="M${x} ${y - 14} C ${x + 10} ${y} ${x + 11} ${y + 9} ${x} ${y + 10} C ${x - 11} ${y + 9} ${x - 10} ${y} ${x} ${y - 14}Z" fill="#fff" fill-opacity=".8"/>`).join('')}</g>`;
    const tx = 620 - touch * 310, tissue = `<g transform="translate(${f(tx)} 250)"><path d="M-62 -74 L 70 -66 L 64 78 L -68 70Z" fill="#fff" stroke="#b6c2cf" stroke-width="5" stroke-linejoin="round"/>${soak > 0 ? `<path d="M${f(-58 * soak)} ${f(-6)} C ${f(-60 * soak)} ${f(-56 * soak)} ${f(-6)} ${f(-48 * soak)} ${f(18 * soak)} ${f(-52 * soak)} C ${f(62 * soak)} ${f(-48 * soak)} ${f(44 * soak)} ${f(2)} ${f(54 * soak)} ${f(30 * soak)} C ${f(46 * soak)} ${f(66 * soak)} ${f(6)} ${f(46 * soak)} ${f(-26 * soak)} ${f(58 * soak)} C ${f(-60 * soak)} ${f(54 * soak)} ${f(-42 * soak)} ${f(22 * soak)} ${f(-58 * soak)} ${f(-6)}Z" fill="#9cc7e8" fill-opacity=".85"/>` : ''}<path d="M-40 -40 q 36 6 76 2 M-42 40 q 40 -4 78 4" fill="none" stroke="#cbd5e1" stroke-width="3"/></g>`;
    return svg(`${sky('#eaf6ff')}${open ? slice + chip(230, 478, '선인장 줄기를 자른 면', 32) : whole + chip(230, 478, '선인장', 32)}${tissue}${chip(touch > 0 ? 600 : tx, touch > 0 ? 440 : 370, soak >= 1 ? '휴지가 젖었어요' : '휴지', 32, soak >= 1 ? '#0b63c5' : '#1d3b57')}`, soak >= 1 ? '선인장 줄기 자른 면에 댄 휴지가 젖었어요' : '선인장과 마른 휴지', o.cls || '');
  }
  /* 젖은 휴지 마르기 (모형) */
  function dry(p = 0, o = {}) {
    const t = clamp((p - .1) / .8), flat = 1 - clamp(t / .6), ball = 1 - t * .35;
    const drop = (x, y, s) => `<path d="M${x} ${y - 14 * s} C ${x + 10 * s} ${y} ${x + 11 * s} ${y + 9 * s} ${x} ${y + 10 * s} C ${x - 11 * s} ${y + 9 * s} ${x - 10 * s} ${y} ${x} ${y - 14 * s}Z" fill="#3b9fd0"/>`;
    const mix = k => `rgb(${Math.round(255 - 99 * k)},${Math.round(255 - 56 * k)},${Math.round(255 - 23 * k)})`;
    const sheet = `<path d="M60 250 L 356 236 L 372 420 L 44 430Z" fill="${mix(flat)}" stroke="#94a3b8" stroke-width="5" stroke-linejoin="round"/>${flat > 0 ? [[120, 300], [210, 280], [300, 310], [160, 380], [260, 372], [330, 390]].map(([x, y]) => drop(x, y, flat)).join('') : ''}`;
    const lump = `<path d="M532 420 C 494 408 492 362 522 350 C 508 310 556 286 586 306 C 604 270 660 278 666 316 C 708 310 730 354 706 374 C 732 404 700 432 668 422 C 646 444 602 442 590 424 C 570 438 542 438 532 420Z" fill="${mix(ball)}" stroke="#94a3b8" stroke-width="5" stroke-linejoin="round"/><path d="M548 370 q 30 -16 56 4 M600 330 q 22 18 46 8 M628 392 q 24 -18 50 -6 M566 408 q 22 -8 40 6" fill="none" stroke="#94a3b8" stroke-width="3"/>${[[566, 388], [624, 352], [668, 390]].map(([x, y]) => drop(x, y, ball)).join('')}`;
    const sun = `<circle cx="400" cy="96" r="44" fill="#ffc23d"/>${Array.from({ length: 10 }, (_, i) => { const a = i * 36 * Math.PI / 180; return `<path d="M${f(400 + 56 * Math.cos(a))} ${f(96 + 56 * Math.sin(a))} L${f(400 + 72 * Math.cos(a))} ${f(96 + 72 * Math.sin(a))}" stroke="#ffc23d" stroke-width="7" stroke-linecap="round"/>`; }).join('')}`;
    return svg(`${sky('#fff7e6')}${sun}${sheet}${lump}${chip(208, 478, t >= 1 ? '펼친 휴지: 말랐어요' : '펼친 젖은 휴지', 32)}${chip(606, 478, t >= 1 ? '뭉친 휴지: 아직 젖음' : '뭉친 젖은 휴지', 32)}`, t >= 1 ? '펼친 휴지는 마르고 뭉친 휴지는 아직 젖어 있어요' : '햇볕 아래 펼친 젖은 휴지와 뭉친 젖은 휴지', o.cls || '');
  }

  /* ---------- 개념·오개념·연습 그림 ---------- */
  const three = () => `<clipPath id="hbA${++uid}"><rect x="16" y="16" width="244" height="468" rx="18"/></clipPath><clipPath id="hbB${uid}"><rect x="278" y="16" width="244" height="468" rx="18"/></clipPath><clipPath id="hbC${uid}"><rect x="540" y="16" width="244" height="468" rx="18"/></clipPath>
    <g clip-path="url(#hbA${uid})"><rect x="16" y="16" width="244" height="468" fill="#dff1ff"/><rect x="16" y="330" width="244" height="154" fill="#8b6844"/><path d="M16 330 h244" stroke="#6cae4a" stroke-width="14"/>${at(138, 328, 1.15, dandelion(0))}</g>
    <g clip-path="url(#hbB${uid})"><rect x="278" y="16" width="244" height="468" fill="#e3f3ff"/><rect x="278" y="222" width="244" height="262" fill="#a9ddf2"/><rect x="278" y="450" width="244" height="34" fill="#8b6844"/><path d="M278 222 h244" stroke="#4aa9d4" stroke-width="5"/>${at(400, 228, .92, hyacinth())}</g>
    <g clip-path="url(#hbC${uid})"><rect x="540" y="16" width="244" height="468" fill="#fff1d6"/><path d="M540 370 Q 640 344 784 364 V484 H540Z" fill="#f2d491"/>${at(662, 390, 1.15, cactusBody())}</g>`;
  const threeArt = () => svg(sky('#eaf6ff') + three() + chip(138, 462, '들·산', 32) + chip(400, 462, '강·연못', 32) + chip(662, 462, '사막', 32), '들의 민들레, 연못의 부레옥잠, 사막의 선인장');
  const pondArt = () => svg(`${pond(212)}${at(170, 220, .92, hyacinth())}${at(440, 222, 1, lily(228))}${at(694, 450, 1.3, hydrilla())}${chip(170, 56, '부레옥잠', 34)}${chip(440, 56, '수련', 34)}${chip(694, 56, '검정말', 34)}`, '물에 떠 있는 부레옥잠, 바닥에 뿌리를 내린 수련, 물속에 잠긴 검정말');
  const cactusArt = () => svg(`${desert()}${at(400, 420, 1.65, cactusBody())}`, '사막의 선인장');
  const plantCard = (body, name, bg_ = '#eaf6ff') => svg(`${sky(bg_)}<rect x="170" y="20" width="460" height="460" rx="22" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${body}${chip(400, 458, name, 36)}`, name);
  const conceptArt = i => [threeArt(), svg(`${field()}${at(220, 350, 1.25, dandelion(0))}${at(560, 356, 1.1, `<path d="M-14 0 C -10 -40 -12 -70 -8 -110 L 8 -110 C 12 -70 10 -40 14 0 C 26 6 34 14 46 18 M -14 0 C -26 6 -34 14 -46 18 M0 4 v 26" fill="#8a5a33" stroke="#6b4527" stroke-width="6" stroke-linejoin="round"/><path d="M0 -232 C 30 -232 44 -214 46 -204 C 76 -206 90 -178 76 -158 C 98 -142 88 -106 58 -108 C 46 -84 12 -86 0 -100 C -12 -86 -46 -84 -58 -108 C -88 -106 -98 -142 -76 -158 C -90 -178 -76 -206 -46 -204 C -44 -214 -30 -232 0 -232Z" fill="#4f9d45" stroke="#2f6b2a" stroke-width="4" stroke-linejoin="round"/>`)}${chip(220, 60, '풀 (민들레)', 34)}${chip(560, 60, '나무', 34)}`, '들과 산의 풀과 나무'), pondArt(), cactusArt()][i];
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “선인장은 <em>물이 없어도</em> 살 수 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['선인장 줄기를 잘라 봤을 때 속에 무엇이 있었나요?', '그 물은 어디에서 왔을까요?'], why: '맞아요! 선인장도 <em>물이 필요해요</em>. 비가 올 때 빨아들인 물을 줄기에 <em>모아 두고</em> 오래 견뎌요.', art: s => s ? wet(1) : talk('“선인장은', '물이 없어도 살아.”') },
    { q: '친구가 말해요. “연못에 사는 식물은 <em>모두 물에 떠다녀</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['수련의 뿌리는 어디에 있을까요?', '물속에 잠겨 사는 식물도 있을까요?'], why: '맞아요! 부레옥잠은 떠서 살지만, <em>수련</em>은 바닥 흙에 뿌리를 내리고, <em>검정말</em>은 물속에 잠겨 살아요.', art: s => s ? pondArt() : talk('“연못의 식물은', '모두 떠다녀.”') },
  ];
  const Q_PRAC = [
    { q: '선인장의 <em>굵은 줄기</em> 속에 많이 있는 것은?', opts: ['물', '모래', '흙'], ans: '물', hints: ['줄기를 자른 면에 휴지를 대 봤어요.', '사막에서 가장 귀한 것이에요.'], why: '맞아요! 선인장은 줄기에 <em>물</em>을 모아 두어요.', art: () => cactusArt() },
    { q: '부레옥잠이 물에 <em>떠서</em> 살 수 있는 까닭은?', opts: ['잎자루 속에 공기가 많아서', '뿌리가 바닥을 밀어서', '잎이 가시 모양이라서'], ans: '잎자루 속에 공기가 많아서', hints: ['잎자루를 자른 속을 떠올려 봐요.', '물속에서 눌렀을 때 무엇이 나왔나요?'], why: '맞아요! 볼록한 <em>잎자루 속에 공기</em>가 많아서 물에 잘 떠요.', art: s => s ? cut(1) : plantCard(at(400, 290, 1.5, hyacinth()), '부레옥잠') },
    { q: '<em>알로에</em>는 잎이 두툼하고 속에 물이 많아요. 어떤 곳에 살기 알맞을까요?', opts: ['비가 적게 오는 곳', '깊은 물속', '늘 눈과 얼음뿐인 곳'], ans: '비가 적게 오는 곳', hints: ['물을 모아 두면 어떤 곳에서 좋을까요?', '선인장이 사는 곳을 떠올려 봐요.'], why: '맞아요! 두툼한 잎에 <em>물을 모아 두면</em> 비가 적게 와도 잘 견딜 수 있어요.', art: () => plantCard(at(400, 394, 1.55, aloe()), '알로에') },
    { q: '<em>연못</em>에서 물에 떠서 살기 알맞은 생김새는?', opts: ['속에 공기 구멍이 많아요', '줄기가 아주 무겁고 단단해요', '잎이 모두 가시예요'], ans: '속에 공기 구멍이 많아요', hints: ['물에 뜨는 데 도움이 되는 것을 골라요.', '부레옥잠의 잎자루 속은 어땠나요?'], why: '맞아요! <em>공기 구멍</em>이 많으면 가벼워서 물에 잘 떠요.', art: () => svg(`${pond(230)}${at(400, 240, 1.3, hyacinth())}`, '연못에 떠 있는 식물') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['어디에 살든 몸이 똑같아요', '사는 곳에 알맞은 몸을 가졌어요', '사람이 늘 돌봐 줘서 살아요', '아직 잘 모르겠어요'];
  const LIVE = [['Y', '잘 살 수 있어요'], ['N', '살기 어려워요']];
  const PRIOR = [
    { k: 'd', btn: '🏜️ 민들레를 사막으로', q: '들에서 잘 자라던 민들레를 <em>사막</em>에 옮겨 심으면 어떻게 될까요?', picks: LIVE, whys: ['비가 거의 안 와서', '햇빛이 많아서 좋으니까', '흙처럼 모래가 있으니까', '그냥 그럴 것 같아서'], go: '🚚 옮겨 심기', ans: ['N'], ms: 3000, play: p => moved('desert', p), result: { name: '사막의 민들레', what: '시들었어요', note: '사막은 비가 거의 오지 않아요' } },
    { k: 'w', btn: '💧 민들레를 물속으로', q: '이번에는 민들레를 <em>연못 물속</em>에 넣으면 어떻게 될까요?', picks: LIVE, whys: ['물이 많으면 좋으니까', '물에 잠기면 힘들어서', '뿌리가 흙에 못 있어서', '그냥 그럴 것 같아서'], go: '🚚 옮겨 보기', ans: ['N'], ms: 3000, play: p => moved('water', p), result: { name: '물속의 민들레', what: '살기 어려워요', note: '잎까지 물에 잠겼어요' } },
  ];
  const BUBBLE = [
    { k: 'cut', btn: '🔪 잎자루 잘라 보기', q: '부레옥잠의 볼록한 <em>잎자루</em>를 자르면 속은 어떨까요?', picks: [['F', '꽉 차 있어요'], ['H', '구멍이 많아요'], ['W', '물만 있어요']], whys: ['볼록하고 단단해 보여서', '물에 떠 있으니까', '풀은 다 그럴 것 같아서', '그냥 그럴 것 같아서'], go: '🔪 잘라 보기', ans: ['H'], ms: 2600, play: p => cut(p), result: { name: '잎자루 속', what: '작은 구멍이 아주 많아요', note: '자른 면을 살펴봤어요' } },
    { k: 'press', btn: '🫧 물속에서 눌러 보기', q: '물속에서 잎자루를 <em>꾹 누르면</em> 어떻게 될까요?', picks: [['N', '아무것도 안 나와요'], ['B', '방울이 올라와요']], whys: ['속에 무언가 들어 있을 것 같아서', '풀이라서 아무것도 없어서', '구멍에 공기가 있을 것 같아서', '그냥 그럴 것 같아서'], go: '🤏 눌러 보기', ans: ['B'], ms: 2800, play: p => press(p), result: { name: '물속에서 누르기', what: '공기 방울이 올라왔어요', note: '속에 공기가 들어 있었어요' } },
  ];
  const CACT = [
    { k: 'wet', btn: '🌵 줄기 자르고 휴지 대기', q: '선인장의 <em>굵은 줄기</em>를 잘라 마른 휴지를 대면 어떻게 될까요?', picks: [['D', '마른 그대로예요'], ['W', '휴지가 젖어요']], whys: ['사막은 메마른 곳이라서', '줄기가 통통해서', '가시가 있어서', '그냥 그럴 것 같아서'], go: '🧻 휴지 대 보기', ans: ['W'], ms: 3200, play: p => wet(p), result: { name: '선인장 줄기 속', what: '휴지가 젖었어요', note: '줄기 속에 물이 많아요' } },
    { k: 'dry', btn: '☀️ 젖은 휴지 말리기', q: '넓게 펼친 휴지와 작게 뭉친 휴지를 햇볕에 두면 <em>어느 쪽이 먼저</em> 마를까요?<small>잎이 넓을 때와 가시처럼 작을 때를 휴지로 흉내 낸 모형 실험이에요.</small>', picks: [['A', '펼친 휴지'], ['B', '뭉친 휴지'], ['S', '똑같이 말라요']], whys: ['햇볕에 닿는 곳이 넓어서', '작은 것이 빨리 말라서', '같은 휴지라서', '그냥 그럴 것 같아서'], go: '☀️ 햇볕에 두기', ans: ['A'], ms: 3400, play: p => dry(p), result: { name: '휴지 말리기', what: '펼친 휴지가 먼저 말랐어요', note: '작게 모여 있으면 물이 천천히 빠져나가요' } },
  ];
  const THUMB = { d: () => moved('desert', 1, { cls: 'thumb' }), w: () => moved('water', 1, { cls: 'thumb' }), cut: () => cut(1, { cls: 'thumb' }), press: () => press(1, { cls: 'thumb' }), wet: () => wet(1, { cls: 'thumb' }), dry: () => dry(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', BUBBLE], ['cactus', CACT]];

  window.SROOM.add({
    id: 's3133',
    labStep: 4,
    reviewLabel: '🔍 선인장 실험 다시 보기',
    steps: [
      S_.hook({ art: homes, text: () => `${S.name}, <em>사막</em>은 비가 거의 안 오는데 선인장이 살아요. <em>연못</em>의 부레옥잠은 흙도 없이 물 위에 떠 있어요. 어떻게 살 수 있을까?`, sub: (S.best && S.best.s3124) ? '동물의 몸이 사는 곳에 알맞았던 것, 기억나지? 식물은 어떨까요?' : '식물의 몸을 자세히 살펴봐요!' }),
      S_.first({ art: homes, q: '사는 곳이 아주 다른데 식물은 <em>어떻게</em> 살 수 있을까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 잘 아는 <em>민들레</em>를 옮겨 봐요. 두 곳 모두 해 봐요.',
        art: () => moved('desert', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('들에서 잘 자라는 민들레도 사막이나 물속에서는 살기 어려워요. 그런데 그곳에 사는 식물들이 있어요!'); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '보통 식물은 흙에 뿌리를 내려요. 그런데 <em>부레옥잠</em>은 왜 안 가라앉을까요?',
        art: () => svg(`${pond(230)}${at(400, 240, 1.3, hyacinth())}${chip(400, 56, '부레옥잠', 36)}`, '연못에 떠 있는 부레옥잠'), thumb: k => THUMB[k](), cases: BUBBLE, readyLabel: '선인장도 살펴보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '부레옥잠이 물에 <em>뜨는 까닭</em>은 무엇일까요?', opts: ['잎자루 속에 공기가 많아서', '뿌리가 아주 길어서', '잎이 초록색이라서'], ans: '잎자루 속에 공기가 많아서', hints: ['잘랐을 때 속은 어땠나요?', '눌렀을 때 올라온 것은 무엇일까요?'], why: '맞아요! 볼록한 잎자루의 <em>구멍에 공기</em>가 들어 있어서 물에 뜰 수 있어요.' }, done);
        },
      }),
      S_.trials({
        key: 'cactus', head: '이번에는 <em>사막의 선인장</em>이에요. 두 가지 실험을 해 봐요.',
        art: () => cactusArt(), thumb: k => THUMB[k](), cases: CACT,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('leaf', { q: '선인장의 잎은 <em>가시</em> 모양이에요. 사막에서 어떤 점이 좋을까요?', opts: ['몸의 물이 덜 빠져나가요', '물에 잘 떠요', '햇빛을 훨씬 많이 받아요'], ans: '몸의 물이 덜 빠져나가요', hints: ['펼친 휴지와 뭉친 휴지 가운데 어느 쪽이 물을 오래 지녔나요?', '사막에서는 물을 아껴야 해요.'], why: '맞아요! 잎이 <em>가시</em>처럼 작아서 물이 <em>덜 빠져나가요</em>. 가시는 동물이 함부로 먹지 못하게도 해요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '식물은 <em>사는 곳에 알맞은 생김새</em>를 가지고 있어요. 생김새를 보면 어디에서 사는지와 이어 생각할 수 있어요.',
          '<em>들과 산</em>의 풀과 나무는 대부분 땅속에 뿌리를 내리고 줄기와 잎을 위로 뻗어요.',
          '<em>강과 연못</em>의 식물은 여러 가지예요. 부레옥잠은 공기가 든 잎자루로 떠 있고, 수련은 바닥에 뿌리를 두고 잎을 물 위에 띄워요. 검정말은 물속에 잠겨 살아요.',
          '<em>사막</em>의 선인장은 굵은 줄기에 물을 모아 두고, 가시 모양 잎으로 물이 덜 빠져나가게 해요. 알로에는 두꺼운 잎에 물을 모아 둬요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: homes, opts: FIRST, q: '친구에게 <em>선인장과 부레옥잠</em>이 그곳에서 살 수 있는 까닭을 알려 주세요. <em>내 말로</em> 설명해 봐요.',
        wonders: ['선인장은 물을 얼마나 오래 모아 둘까?', '연꽃잎에서는 왜 물방울이 굴러갈까?', '바닷가 모래밭에도 식물이 살까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 사는 곳에 알맞은 식물의 생김새를 찾았어요!`,
    qNames: { tq: '부레옥잠이 뜨는 까닭', leaf: '가시 모양 잎', m0: '선인장은 물이 필요 없다?', m1: '연못 식물은 다 뜬다?', p0: '선인장 줄기 속', p1: '부레옥잠', p2: '알로에가 살 곳', p3: '뜨는 생김새' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '집이나 화원의 화분에서 잎이 두툼한 식물을 찾아 “어디에서 살기 좋을까?”', '젖은 수건을 펼쳐 널 때와 뭉쳐 둘 때를 같이 견줘 보기'],
    limits: ['실험 장면은 결과를 알아보기 쉽게 그린 것이고, 식물의 크기 비율은 실제와 달라요.', '휴지 말리기는 잎의 넓이를 흉내 낸 모형이에요. 실제 식물의 물 빠짐은 더 여러 가지가 함께 정해요.', '선인장을 직접 자를 때는 가시에 찔릴 수 있으니 어른과 함께해요.'],
  });
  window.SROOM._art3133 = { homes, moved, cut, press, wet, dry, threeArt, conceptArt, pondArt, cactusArt, plantCard, hyacinth, aloe, at };
})();
