/* =========================================================
   과학 탑 3학년 「공기는 공간을 차지해요」(s3205) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-02] (2022 개정)
   질문(거꾸로 컵) → 처음 생각 → 뚫린 빨대에 물(아는 것: 빈 곳엔 물이 들어가요) → 컵을 거꾸로: 물이 못 들어와요(막히는 장면)
   → 기울이기·풍선 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'ar' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#fff7ea') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const WL = 240, CX = 540;   // 수조 물의 높이(수면 y), 수조 가운데
  const tank = (level = WL) => `<rect x="300" y="${f(level)}" width="480" height="${f(470 - level)}" fill="#8fd0ee" opacity=".7"/><path d="M300 ${f(level)} H 780" stroke="#2b83b3" stroke-width="6"/>`;
  const tankWall = () => `<path d="M300 130 V 454 Q 300 470 316 470 H 764 Q 780 470 780 454 V 130" fill="none" stroke="#5d9fbd" stroke-width="9" ${RJ}/><path d="M318 160 V 440" stroke="#fff" stroke-width="8" opacity=".55" stroke-linecap="round"/>`;
  const cork = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><path d="M-30 -12 Q -30 -16 -24 -16 H 24 Q 30 -16 30 -12 V 12 Q 30 16 24 16 H -24 Q -30 16 -30 12Z" fill="#c89a5b" stroke="#7c5327" stroke-width="5"/><circle cx="-12" cy="-3" r="3" fill="#8d6234"/><circle cx="10" cy="5" r="3" fill="#8d6234"/><path d="M0 -16 V -44 l 26 9 l -26 9" fill="#e5484d" stroke="#9b2226" stroke-width="3" ${RJ}/></g>`;
  /* 왼쪽 칸의 제목과 결과 글 */
  const side = (title, result, col) => title.map((s, i) => chip(150, 66 + i * 44, s, 34)).join('') + (result ? result.map((s, i) => chip(150, 330 + i * 44, s, 32, col)).join('') : '');
  /* 거꾸로 선 컵: 입구 가운데 (x, mouth). 안에 물이 올라온 높이 rise */
  const CW = 150, CH = 150;
  function upsideCup(x, mouth, rise = 0, deg = 0) {
    const x0 = x - CW / 2, x1 = x + CW / 2, top = mouth - CH;
    const water = rise > 1 ? `<rect x="${x0 + 5}" y="${f(mouth - rise)}" width="${CW - 10}" height="${f(rise)}" fill="#8fd0ee" opacity=".85"/><path d="M${x0 + 5} ${f(mouth - rise)} H ${x1 - 5}" stroke="#2b83b3" stroke-width="5"/>` : '';
    const body = `<path d="M${x0} ${mouth} V ${top + 20} Q ${x0} ${top} ${x0 + 20} ${top} H ${x1 - 20} Q ${x1} ${top} ${x1} ${top + 20} V ${mouth}" fill="#e9f7ff" fill-opacity=".3" stroke="#3f7fa8" stroke-width="8" ${RJ}/><path d="M${x0 + 16} ${top + 30} V ${mouth - 22}" stroke="#fff" stroke-width="9" opacity=".75" stroke-linecap="round"/>`;
    return deg ? `<g transform="rotate(${f(deg)} ${x1} ${mouth})">${water}${body}</g>` : water + body;
  }
  const hand = (x, y) => `<g transform="translate(${f(x)} ${f(y)})" ${RJ}><path d="M-44 -34 C -20 -58 34 -54 46 -28 C 56 -8 44 10 30 4 C 34 26 16 34 6 18 C 6 36 -18 38 -22 18 C -32 32 -52 24 -48 4 C -56 -10 -54 -24 -44 -34Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4"/><path d="M6 18 L 6 -2 M-22 18 L -20 -4" fill="none" stroke="#b9805a" stroke-width="3"/></g>`;
  /* ---------- 양끝이 뚫린 긴 관 ---------- */
  function tube(p = 0, o = {}) {
    const k = ease(clamp((p - .1) / .7)), bottom = 232 + 198 * k, top = bottom - 200, inside = Math.max(0, bottom - WL);
    const water = inside > 0 ? `<rect x="${CX - 44}" y="${WL}" width="88" height="${f(inside)}" fill="#3fa9dc" opacity=".55"/><path d="M${CX - 44} ${WL} H ${CX + 44}" stroke="#2b83b3" stroke-width="6"/>` : '';
    const body = `<path d="M${CX - 46} ${f(top)} V ${f(bottom)} M${CX + 46} ${f(top)} V ${f(bottom)}" stroke="#3f7fa8" stroke-width="8" ${RJ}/><ellipse cx="${CX}" cy="${f(top)}" rx="46" ry="9" fill="none" stroke="#3f7fa8" stroke-width="6"/><ellipse cx="${CX}" cy="${f(bottom)}" rx="46" ry="9" fill="none" stroke="#3f7fa8" stroke-width="6"/>`;
    return svg(`${sky()}${tank()}${water}${body}${tankWall()}${hand(CX + 94, top + 52)}${side(['뚫린 관', '물에 넣기'], p >= 1 ? ['관 속에 물이', '들어왔어요'] : null, '#0b63c5')}`, p >= 1 ? '뚫린 관 속 물 높이가 바깥과 같아요' : '뚫린 관과 수조', o.cls || '');
  }
  /* ---------- 컵을 거꾸로 눌러 넣기 (물에 코르크) ---------- */
  function dunk(p = 0, o = {}) {
    const k = ease(clamp((p - .1) / .7)), mouth = 228 + 214 * k, depth = Math.max(0, mouth - WL);
    const rise = depth * .08;   // 깊어지면 공기가 아주 조금 눌려 물이 조금 들어와요
    const surf = mouth - rise, cy = depth > 0 ? surf - 14 : WL - 14, from = Math.max(WL, mouth - CH + 4);
    const inner = depth > 0 ? `<rect x="${CX - 70}" y="${f(from)}" width="140" height="${f(Math.max(0, surf - from))}" fill="#fff7ea"/>` : '';
    return svg(`${sky()}${tank()}${inner}${upsideCup(CX, mouth, rise)}${cork(CX, cy)}${tankWall()}${hand(CX, mouth - CH - 22)}${side(['컵 거꾸로', '넣기'], p >= 1 ? ['물이 거의', '안 들어왔어요'] : null, '#047857')}`, p >= 1 ? '거꾸로 넣은 컵 속에 물이 거의 안 들어오고 코르크가 아래로 내려갔어요' : '물에 뜬 코르크와 거꾸로 든 컵', o.cls || '');
  }
  /* ---------- 컵 기울이기: 공기가 높은 쪽으로 빠져나가요 (물의 겉면은 수평) ---------- */
  const below = (poly, Y) => { const out = []; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if (a[1] <= Y) out.push(a); if ((a[1] - Y) * (b[1] - Y) < 0) { const t = (Y - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, Y]); } }); return out; };
  const area = poly => Math.abs(poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  function tiltCup(p = 0, o = {}) {
    const k = clamp((p - .15) / .7), deg = -28 * clamp(p / .2), mouth = 392, x1 = CX + CW / 2;
    const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180);
    const at = (x, y) => [x1 + (x - x1) * c - (y - mouth) * s, mouth + (x - x1) * s + (y - mouth) * c];
    const inner = [at(CX - 70, mouth - CH + 5), at(CX + 70, mouth - CH + 5), at(CX + 70, mouth), at(CX - 70, mouth)];
    const most = area(below(inner, mouth)), start = 140 * (CH - 5 - 12);
    const air = Math.min(start, p <= .15 ? start : most + (500 - most) * k);
    let lo = Math.min(...inner.map(q => q[1])), hi = Math.max(...inner.map(q => q[1]));
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (area(below(inner, m)) < air) lo = m; else hi = m; }
    const Y = lo, poly = below(inner, Y), top = poly.filter(q => Math.abs(q[1] - Y) < .5).map(q => q[0]);
    const airPoly = `<path d="M${poly.map(q => `${f(q[0])} ${f(q[1])}`).join('L')}Z" fill="#fff7ea"/><path d="M${f(Math.min(...top))} ${f(Y)} H ${f(Math.max(...top))}" stroke="#2b83b3" stroke-width="5"/>`;
    const bubbles = p > .15 && p < 1 ? Array.from({ length: 6 }, (_, i) => { const t = (p * 5 + i / 6) % 1; return `<circle cx="${f(x1 + 8 + t * 18 + Math.sin(t * 9 + i) * 10)}" cy="${f(mouth - 12 - t * 140)}" r="${f(8 + (i % 3) * 4)}" fill="#fff" fill-opacity=".8" stroke="#2b83b3" stroke-width="3"/>`; }).join('') : '';
    return svg(`${sky()}${tank()}${airPoly}${upsideCup(CX, mouth, 0, deg)}${tankWall()}${bubbles}${side(['물속에서', '컵 기울이기'], p >= 1 ? ['방울이 나가고', '물이 들어왔어요'] : null, '#0b63c5')}`, p >= 1 ? '기울인 컵에서 거품이 나가고 물이 들어왔어요' : '물속의 거꾸로 든 컵', o.cls || '');
  }
  /* ---------- 빈 병 입구의 풍선 누르기 ---------- */
  function bottle(p = 0, o = {}) {
    const k = ease(clamp((p - .1) / .7)), squeeze = k * 40, s = .28 + .72 * k;
    const b = `M366 200 V 220 Q 366 236 ${f(320 + squeeze)} 262 Q ${f(300 + squeeze)} 280 ${f(300 + squeeze)} 306 Q ${f(312 + squeeze * 1.3)} 350 ${f(300 + squeeze * 1.2)} 396 V 420 Q ${f(300 + squeeze)} 436 ${f(318 + squeeze)} 436 H ${f(482 - squeeze)} Q ${f(500 - squeeze)} 436 ${f(500 - squeeze)} 420 V 396 Q ${f(488 - squeeze * 1.3)} 350 ${f(500 - squeeze)} 306 Q ${f(500 - squeeze)} 280 ${f(480 - squeeze)} 262 Q 434 236 434 220 V 200Z`;
    const loon = `<g transform="translate(400 200) scale(${f(s)} ${f(s)})"><path d="M-34 0 C -40 -20 -100 -56 -100 -110 C -100 -160 -56 -186 0 -186 C 56 -186 100 -160 100 -110 C 100 -56 40 -20 34 0Z" fill="#f26b7a" stroke="#a32b3c" stroke-width="${f(6 / s)}" ${RJ}/></g>`;
    return svg(`${sky('#eef6ff')}<rect x="0" y="436" width="800" height="64" fill="#e7cfa8"/><path d="${b}" fill="#d9f1ff" stroke="#3f7fa8" stroke-width="7" ${RJ}/><path d="M${f(330 + squeeze)} 300 V 410" stroke="#fff" stroke-width="9" opacity=".8" stroke-linecap="round"/>${loon}${hand(268 + squeeze * 1.3, 356)}<g transform="translate(800 0) scale(-1 1)">${hand(268 + squeeze * 1.3, 356)}</g>${chip(160, 52, '빈 페트병 누르기', 34)}${p >= 1 ? chip(400, 482, '풍선이 부풀었어요', 34, '#4c1d95') : ''}`, p >= 1 ? '병을 누르자 풍선이 부풀었어요' : '풍선을 씌운 빈 병', o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const hookArt = () => dunk(0);
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>빈 컵</em> 속에는 <em>아무것도 없어</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['컵을 거꾸로 넣었을 때 물은 왜 못 들어왔나요?', '기울였을 때 무엇이 나왔나요?'], why: '맞아요! 빈 컵 속에는 <em>공기</em>가 가득해요. 그래서 물이 바로 못 들어와요.', art: s => s ? tiltCup(.6) : talk('“빈 컵 속에는', '아무것도 없어.”') },
    { q: '친구가 말해요. “공기는 <em>안 보이니까</em> <em>자리를 차지하지 않아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['풍선은 무엇 때문에 커졌나요?', '코르크는 왜 아래로 내려갔나요?'], why: '맞아요! 눈에 안 보여도 공기는 <em>공간을 차지해요</em>.', art: s => s ? dunk(1) : talk('“안 보이니까 자리를', '차지하지 않아.”') },
  ];
  const Q_PRAC = [
    { q: '컵을 거꾸로 눌렀을 때 물이 거의 못 들어온 까닭은?', opts: ['컵 속 공기가 자리를 차지해서', '컵이 물을 싫어해서', '컵 속이 비어 있어서'], ans: '컵 속 공기가 자리를 차지해서', hints: ['컵 속은 정말 비었을까요?', '기울였을 때 나온 것을 떠올려 봐요.'], why: '맞아요! 컵 속 <em>공기</em>가 자리를 차지하고 있어서 물이 거의 못 들어와요.', art: () => dunk(1) },
    { q: '컵을 기울였더니 <em>방울</em>이 올라왔어요. 방울 속에는?', opts: ['컵 속에 있던 공기', '물속의 흙', '아무것도 없어요'], ans: '컵 속에 있던 공기', hints: ['컵에서 무엇이 빠져나갔을까요?', '나간 자리에 물이 들어왔어요.'], why: '맞아요! <em>공기</em>가 나가고, 그 자리에 물이 들어왔어요.', art: s => tiltCup(s ? 1 : .6) },
    { q: '풍선에 <em>공기</em>를 더 불어 넣으면?', opts: ['풍선이 더 커져요', '풍선이 작아져요', '아무 변화가 없어요'], ans: '풍선이 더 커져요', hints: ['공기도 자리를 차지해요.', '공기가 많아지면 자리가 더 필요해요.'], why: '맞아요! 공기가 늘면 <em>차지하는 자리</em>가 커져서 풍선이 커져요.', art: s => bottle(s ? 1 : 0) },
    { q: '생활에서 <em>공기가 자리를 차지하는 것</em>을 이용한 것은?', opts: ['물놀이 튜브', '쇠못', '종이 한 장'], ans: '물놀이 튜브', hints: ['안에 공기를 가득 넣어 쓰는 것이에요.', '불어서 부풀리는 물건을 생각해요.'], why: '맞아요! 튜브는 안에 <em>공기</em>를 넣어 모양을 만들어요.', art: () => svg(`${sky('#eaf6ff')}<rect y="300" width="800" height="200" fill="#8fd0ee" opacity=".7"/><g transform="translate(400 260)"><ellipse rx="200" ry="90" fill="#ffcf3f" stroke="#9c6a09" stroke-width="7"/><ellipse rx="88" ry="30" fill="#eaf6ff" stroke="#9c6a09" stroke-width="7"/><path d="M-150 -40 C -110 -72 -40 -80 0 -78" fill="none" stroke="#fff" stroke-width="14" opacity=".75" stroke-linecap="round"/><path d="M100 -62 L 140 -44 M 172 20 L 150 52 M -100 76 L -56 84" stroke="#e5484d" stroke-width="26" stroke-linecap="round"/></g>`, '물놀이 튜브') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['컵 속에 물이 가득 차요', '컵 속에 물이 거의 안 들어와요', '물이 반만 차요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'tb', btn: '🥤 뚫린 관 넣기', q: '<em>위아래가 뚫린</em> 관을 물에 넣으면 관 속은?', picks: [['F', '물이 들어와요'], ['E', '물이 안 들어와요']], whys: ['비어 있으니 물이 채울 것 같아서', '관이 좁아서', '손으로 잡고 있어서', '그냥 그럴 것 같아서'], go: '⬇️ 넣기', ans: ['F'], ms: 2800, play: p => tube(p), result: { name: '뚫린 관', what: '물이 바깥만큼 들어왔어요', note: '비어 있던 곳을 물이 채워요' } },
  ];
  const HARD = [
    { k: 'dk', btn: '🫗 컵 거꾸로 넣기', q: '“빈” 컵을 <em>거꾸로</em> 세워 물속에 곧게 눌러 넣으면? 코르크를 잘 봐요.', picks: [['F', '관처럼 물이 가득 들어와요'], ['E', '물이 거의 안 들어와요']], whys: ['빈 컵이니까 물이 채울 것 같아서', '컵 속에 뭔가 있을 것 같아서', '컵이 커서', '그냥 그럴 것 같아서'], go: '⬇️ 누르기', ans: ['E'], ms: 3000, play: p => dunk(p), result: { name: '거꾸로 컵', what: '물이 거의 안 들어왔어요', note: '코르크가 컵을 따라 내려갔어요' } },
  ];
  const LAB = [
    { k: 'tl', btn: '↗️ 컵 기울이기', q: '물속에서 그 컵을 <em>비스듬히 기울이면</em> 어떻게 될까요?', picks: [['B', '방울이 나오고 물이 들어와요'], ['N', '아무 일도 없어요']], whys: ['컵 속에 있던 것이 빠져나올 것 같아서', '컵 속은 비어 있어서', '물은 그대로일 것 같아서', '그냥 그럴 것 같아서'], go: '↗️ 기울이기', ans: ['B'], ms: 3200, play: p => tiltCup(p), result: { name: '컵 기울이기', what: '공기 방울이 나왔어요', note: '나간 자리에 물이 들어와요' } },
    { k: 'bt', btn: '🎈 병 누르기', q: '풍선을 씌운 “빈” 페트병을 양손으로 누르면?', picks: [['U', '풍선이 부풀어요'], ['N', '풍선은 그대로예요']], whys: ['병 속 공기가 밀려갈 것 같아서', '병이 비었으니까', '풍선이 새서', '그냥 그럴 것 같아서'], go: '🤲 누르기', ans: ['U'], ms: 2800, play: p => bottle(p), result: { name: '병 누르기', what: '풍선이 부풀었어요', note: '병 속 공기가 풍선으로 옮겨 갔어요' } },
  ];
  const THUMB = { tb: () => tube(1, { cls: 'thumb' }), dk: () => dunk(1, { cls: 'thumb' }), tl: () => tiltCup(.6, { cls: 'thumb' }), bt: () => bottle(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3205',
    labStep: 4,
    reviewLabel: '🔍 방울과 풍선 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, “빈” 컵을 <em>거꾸로</em> 물에 눌러 넣으면, 컵 속에 물이 가득 찰까?`, sub: (S.best && S.best.s3204) ? '기체는 그릇을 가득 채운다고 했지? 빈 컵 속을 알아봐요!' : '물에 뜬 코르크를 잘 지켜봐요!' }),
      S_.first({ art: hookArt, q: '빈 컵을 거꾸로 눌러 넣으면 컵 속은 어떻게 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '먼저 쉬운 것! 뚫린 <em>관</em>을 물에 넣어 봐요.',
        art: () => tube(0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('비어 있는 관에는 물이 들어왔어요. 그럼 “빈” 컵도 똑같을까요?'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '이번에는 <em>한쪽이 막힌</em> 컵을 거꾸로!',
        art: () => dunk(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '컵 속을 더 알아보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '컵 속에 물이 <em>거의 못 들어온</em> 것으로 보아, 컵 속에는?', opts: ['무언가가 자리를 차지하고 있어요', '아무것도 없어요', '물이 벌써 차 있었어요'], ans: '무언가가 자리를 차지하고 있어요', hints: ['관에는 물이 들어왔는데 컵에는 왜 안 들어올까요?', '눈에 안 보이는 것이 있을 수 있어요.'], why: '맞아요! 눈에는 안 보이지만 컵 속에 무언가가 있어요. 무엇인지 확인해 봐요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '그 “무언가”를 밖으로 꺼내 봐요. 두 가지를 모두 해 봐요.',
        art: () => tiltCup(0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('air', { q: '방울과 풍선을 부풀게 한 것은 무엇일까요?', opts: ['공기', '물', '코르크'], ans: '공기', hints: ['눈에 안 보이지만 숨 쉴 때 마셔요.', '기체예요.'], why: '맞아요! <em>공기</em>예요. 공기는 눈에 안 보여도 <em>공간을 차지해요</em>.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '“빈” 컵이나 병 속에는 <em>공기</em>가 있어요. 공기는 <em>기체</em>예요.',
          '공기는 눈에 안 보여도 <em>공간을 차지해요</em>. 그래서 거꾸로 넣은 컵에는 물이 거의 못 들어와요.',
          '공기가 <em>빠져나간 자리</em>에는 물이 들어올 수 있어요. 컵을 기울이면 방울이 나와요.',
          '공기는 <em>다른 곳으로 옮겨 갈</em> 수 있어요. 튜브, 풍선, 축구공은 공기를 넣어 써요.',
        ],
        art: i => [bottle(0), dunk(1), tiltCup(.6), bottle(1)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '거꾸로 넣은 컵에 물이 거의 못 들어오는 까닭을 <em>내 말로</em> 설명해 봐요. 물이 들어오게 하려면 어떻게 할까요?',
        wonders: ['휴지를 컵 안에 넣으면 젖을까?', '공기도 무게가 있을까?', '비눗방울 속에는 뭐가 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 공기가 자리를 차지하는 것을 확인했어요!`,
    qNames: { tq: '컵 속의 무언가', air: '부풀게 한 것', m0: '빈 컵은 비었다?', m1: '안 보이면 자리 없음?', p0: '물이 못 들어온 까닭', p1: '방울 속', p2: '풍선에 공기', p3: '튜브' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '목욕할 때 컵을 거꾸로 넣고 기울여 보기 (플라스틱 컵으로)', '컵 바닥에 휴지를 붙이고 거꾸로 넣으면 젖을지 먼저 맞혀 보기'],
    limits: ['물속 깊이 넣으면 컵 속 공기가 눌려서 물이 아주 조금 들어와요. 그림에도 조금만 들어오게 그렸어요.', '컵을 곧게 세우지 않으면 공기가 새어 나와 결과가 달라져요.'],
  });
  window.SROOM._art3205 = { hookArt, tube, dunk, tiltCup, bottle };
})();
