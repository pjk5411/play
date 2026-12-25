/* =========================================================
   과학 탑 3학년 「소리의 전달과 소음 줄이기」(s3224) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과07-03] (2022 개정)
   질문(소리는 어떻게 귀까지?) → 처음 생각 → 공기로 듣기(아는 것) → 공기를 뺀 유리통(막히는 장면: 떨리는데 안 들려요)
   → 물·실·책상 → 소음 줄이기(상자 속 알람) → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.sound) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { svg, chip, waves, once, hand, girl } = window.SROOM.sound;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const sky = (c = '#eef6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>`;
  const beep = (vol, n = 3) => { if (typeof tone === 'function') for (let i = 0; i < n; i++) tone(880, .18, 'square', vol, i * .32); };
  /* 귀 (바깥귀): 가운데 (0,0) */
  const ear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-6 -78 C 44 -82 66 -44 54 -8 C 46 16 30 24 28 48 C 26 74 -4 92 -28 74 C -44 62 -30 44 -36 30 C -52 10 -58 -16 -52 -36 C -46 -62 -30 -76 -6 -78Z" fill="#f8d4ad" stroke="#b9805a" stroke-width="6"/><path d="M-26 -40 C -12 -60 30 -58 34 -28 C 38 -4 14 2 12 20 C 10 36 -6 40 -14 32 M -22 -18 C -6 -30 14 -20 6 -4" fill="none" stroke="#b9805a" stroke-width="7"/></g>`;
  /* 탁상 알람 시계 */
  const clock = (x, y, s = 1, p = 0) => { const sh = p > .15 && p < 1 ? Math.sin(p * 190) * 5 : 0; return `<g transform="translate(${f(x + sh)} ${y}) scale(${s})" ${RJ}><path d="M-44 46 L -58 68 M 44 46 L 58 68" stroke="#4b5563" stroke-width="12"/><circle cx="-44" cy="-52" r="22" fill="#f2b84b" stroke="#8a5a12" stroke-width="5"/><circle cx="44" cy="-52" r="22" fill="#f2b84b" stroke="#8a5a12" stroke-width="5"/><circle r="62" fill="#e5484d" stroke="#8f1f24" stroke-width="6"/><circle r="48" fill="#fff"/><path d="M0 -32 V 0 L 24 12" fill="none" stroke="#1f2937" stroke-width="7"/><circle r="5" fill="#1f2937"/></g>`; };
  /* ---------- 공기 중에서 듣기 / 유리통의 공기 빼기 ---------- */
  const s1 = once(.15), s2 = once(.15);
  function jar(vac, p = 0, o = {}) {
    (vac ? s2 : s1)(p, () => {
      if (!vac) beep(.14);
      else if (typeof tone === 'function') for (let i = 0; i < 7; i++) tone(880, .16, 'square', .14 * Math.max(0, 1 - i / 5.5), i * .38);
    });
    const out = vac ? clamp((p - .15) / .65) : 0, on = p > .15;
    const dots = Array.from({ length: 34 }, (_, i) => { const u = (i * .618034) % 1, v = (i * .569840) % 1, gone = vac && i / 34 < out * 1.02; return gone ? '' : `<circle cx="${f(190 + u * 230)}" cy="${f(170 + v * 210)}" r="6" fill="#8ec9ee"/>`; }).join('');
    const dome = `<path d="M170 420 V 250 C 170 160 230 120 305 120 C 380 120 440 160 440 250 V 420" fill="#dff3fb" fill-opacity=".35" stroke="#5d9fbd" stroke-width="9" ${RJ}/><path d="M194 380 V 250 C 196 196 224 166 262 152" fill="none" stroke="#fff" stroke-width="10" opacity=".8" ${RJ}/><rect x="140" y="420" width="330" height="30" rx="12" fill="#4b5563" stroke="#1f2937" stroke-width="5"/>`;
    const pump = vac ? `<path d="M440 436 C 500 436 500 390 520 390" fill="none" stroke="#4b5563" stroke-width="12" ${RJ}/><rect x="512" y="358" width="76" height="92" rx="14" fill="#f2b84b" stroke="#8a5a12" stroke-width="5"/><path d="M550 358 V ${f(330 + (p > .15 && p < .82 ? Math.sin(p * 40) * 20 : 0))} M524 ${f(330 + (p > .15 && p < .82 ? Math.sin(p * 40) * 20 : 0))} H 576" stroke="#4b5563" stroke-width="10" ${RJ}/>` : '';
    const loud = on ? (vac ? Math.max(0, 1 - out * 1.15) : 1) : 0;
    const snd = loud > 0 ? `<g opacity="${f(loud)}">${waves(470, 250, 1, { r0: 30, dirs: [1] })}</g>` : '';
    const title = vac ? '유리통의 공기 빼기' : '공기가 든 유리통';
    return svg(`${sky()}${dots}${clock(305, 344, .9, p)}${dome}${pump}${snd}${ear(690, 250)}${chip(400, 52, title, 36)}${p >= 1 ? chip(400, 492, vac ? '시계는 떨리는데 거의 안 들려요' : '“삐삐삐” 잘 들려요', 34, vac ? '#b91c1c' : '#0b63c5') : ''}`, p >= 1 ? (vac ? '공기를 빼자 시계는 떨리지만 소리가 거의 안 들려요' : '공기가 있으면 알람 소리가 잘 들려요') : title, o.cls || '');
  }
  /* ---------- 물속 ---------- */
  const s3 = once(.3);
  function water(p = 0, o = {}) {
    s3(p, () => { if (typeof tone === 'function') { tone(600, .25, 'sine', .3); tone(600, .2, 'sine', .18, .3); } });
    const hit = p > .3, gap = hit ? 0 : 36 * (1 - clamp((p - .05) / .2));
    const stone = (x, y, r) => `<g transform="translate(${f(x)} ${y}) rotate(${r})"><path d="M-40 -10 L -28 -36 L 8 -44 L 38 -24 L 40 10 L 14 30 L -26 24Z" fill="#9aa3ad" stroke="#4b5563" stroke-width="5" ${RJ}/></g>`;
    const tank = `<rect x="80" y="150" width="640" height="290" fill="#8fd0ee" opacity=".75"/><path d="M80 150 H 720" stroke="#2b83b3" stroke-width="6"/><path d="M80 90 V 424 Q 80 440 96 440 H 704 Q 720 440 720 424 V 90" fill="none" stroke="#5d9fbd" stroke-width="9" ${RJ}/>`;
    return svg(`${sky()}${tank}${stone(192 - gap, 300, -10)}${stone(266 + gap, 300, 14)}${hand(150 - gap, 300, .5, 180)}${hand(306 + gap, 300, .5, 0)}${hit ? waves(304, 300, clamp((p - .3) / .5), { r0: 60, dirs: [1], col: '#1d4ed8' }) : ''}${ear(620, 300, .8)}${chip(400, 52, '물속에서 돌 두 개 부딪치기', 36)}${p >= 1 ? chip(400, 486, '“딱!” 물속에서도 들려요', 34, '#0b63c5') : ''}`, p >= 1 ? '물속에서 부딪친 돌 소리가 귀에 전해져요' : '물속의 돌 두 개와 귀', o.cls || '');
  }
  /* ---------- 실 전화기 ---------- */
  const s4 = once(.3);
  function phone(p = 0, o = {}) {
    s4(p, () => { if (typeof tone === 'function') { tone(330, .2, 'triangle', .3, 0, 300); tone(392, .3, 'triangle', .3, .25, 350); } });
    const on = p > .2;
    const cup = (x, d) => `<g transform="translate(${x} 250) scale(${d} 1)" ${RJ}><path d="M-10 -34 L 66 -48 V 48 L -10 34Z" fill="#fbf4e2" stroke="#a5936b" stroke-width="6"/><ellipse cx="66" cy="0" rx="12" ry="48" fill="#fff" stroke="#a5936b" stroke-width="5"/></g>`;
    const amp = on && p < 1 ? 7 : 0, pts = Array.from({ length: 41 }, (_, i) => { const x = 196 + i * 10.2, y = 250 + amp * Math.sin(i * .9 - p * 60) * Math.sin(Math.PI * i / 40); return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`; }).join('');
    const trace = on && p >= 1 ? '<path d="M196 243 Q 400 235 604 243 M196 257 Q 400 265 604 257" fill="none" stroke="#e5484d" stroke-width="3" opacity=".5"/>' : '';
    return svg(`${sky()}<path d="${pts}" fill="none" stroke="#e5484d" stroke-width="5"/>${trace}${cup(196, -1)}${cup(604, 1)}${ear(724, 244, .8)}<g transform="translate(74 262) scale(.36) translate(-400 -270)">${girl({ open: on ? .8 : 0 })}</g>${on ? waves(100, 246, clamp((p - .2) / .3), { r0: 18, dirs: [1] }) : ''}${chip(400, 52, '실 전화기', 36)}${p >= 1 ? chip(400, 440, '실이 떨리며 소리를 전해요', 34, '#b91c1c') : ''}`, p >= 1 ? '말하면 실이 떨리며 소리를 전해요' : '실 전화기', o.cls || '');
  }
  /* ---------- 책상에 귀 대기 ---------- */
  const s5 = once(.4);
  function desk(p = 0, o = {}) {
    s5(p, () => { if (typeof tone === 'function') { tone(120, .2, 'sine', .55, 0, 70); tone(120, .2, 'sine', .55, .35, 70); } });
    const tap = p > .15 && p < .7 ? Math.abs(Math.sin((p - .15) * 18)) : 1, on = p > .4;
    return svg(`${sky()}<rect x="40" y="300" width="720" height="44" rx="10" fill="#e2ac6e" stroke="#7c4a22" stroke-width="6"/><path d="M110 344 V 480 M 690 344 V 480" stroke="#7c4a22" stroke-width="22" stroke-linecap="round"/>${ear(180, 236, .82)}${hand(590, 256 - tap * 50, .72, -24)}${on ? `<g fill="none" stroke="#e5484d" stroke-width="6" ${RJ}>${[0, 1, 2].map(i => `<path d="M${520 - i * 100} 306 q -14 16 0 32" opacity="${f(clamp((p - .4) * 4 - i))}"/>`).join('')}</g>` : ''}${chip(400, 52, '책상에 귀를 대고 톡톡', 36)}${p >= 1 ? chip(470, 118, '단단한 책상으로도 들려요', 34, '#b91c1c') : ''}`, p >= 1 ? '책상을 두드린 소리가 책상을 지나 귀에 전해져요' : '책상에 댄 귀와 두드리는 손', o.cls || '');
  }
  /* ---------- 소음 줄이기: 상자 속 알람 ---------- */
  const NAMES = { none: '아무것도 없이', paper: '얇은 종이로 덮기', foam: '스펀지 상자에 넣기' };
  const s6 = { none: once(.15), paper: once(.15), foam: once(.15) };
  const LOUD = { none: 1, paper: .72, foam: .25 };
  function muffle(kind, p = 0, o = {}) {
    s6[kind](p, () => beep(.16 * LOUD[kind] * LOUD[kind]));
    const on = p > .15, x = 270, y = 336;
    const cover = kind === 'paper' ? `<path d="M${x - 116} 420 L ${x - 92} 236 Q ${x} 208 ${x + 92} 236 L ${x + 116} 420" fill="#fbf4e2" fill-opacity=".86" stroke="#a5936b" stroke-width="6" ${RJ}/>` : kind === 'foam' ? `<rect x="${x - 140}" y="196" width="280" height="228" rx="30" fill="#f2c94c" fill-opacity=".9" stroke="#9c6a09" stroke-width="7"/><rect x="${x - 96}" y="240" width="192" height="180" rx="18" fill="#fff7ea" fill-opacity=".85" stroke="#9c6a09" stroke-width="4"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${f(x - 128 + ((i * .618034) % 1) * 256)}" cy="${f(204 + ((i * .569840) % 1) * 30)}" r="5" fill="#d9a826"/>`).join('')}` : '';
    const body = kind === 'foam' ? cover + clock(x, y, .9, p) : clock(x, y, .9, p) + cover;
    const k = LOUD[kind], n = kind === 'none' ? 1 : kind === 'paper' ? .66 : .34;
    const bar = p >= 1 ? `<g transform="translate(70 120)">${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 34}" y="${60 - i * 12}" width="26" height="${20 + i * 12}" rx="6" fill="${i < Math.round(k * 5) ? '#e5484d' : '#d6dee8'}"/>`).join('')}</g>` : '';
    const res = { none: '아주 크게 들려요', paper: '조금 줄었어요', foam: '훨씬 작게 들려요' }[kind];
    return svg(`${sky()}<rect y="424" width="800" height="76" fill="#e7cfa8"/>${body}${on ? waves(x + 120, 290, n, { r0: 50, dirs: [1], col: '#2a8fd8' }) : ''}${ear(690, 290)}${bar}${chip(400, 52, NAMES[kind], 36)}${p >= 1 ? chip(400, 474, res, 34, kind === 'foam' ? '#047857' : '#475569') : ''}`, p >= 1 ? `${NAMES[kind]}: ${res}` : NAMES[kind], o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const hookArt = () => svg(`${sky()}<rect y="420" width="800" height="80" fill="#e7cfa8"/>${clock(150, 340, 1.1)}${ear(650, 280, 1.2)}${chip(400, 290, '?', 90, '#2a8fd8')}<path d="M270 320 H 540" stroke="#9aa4b2" stroke-width="8" stroke-dasharray="4 26" stroke-linecap="round"/>`, '알람 시계와 귀 사이의 물음표');
  const moonArt = () => svg(`<rect width="800" height="500" rx="28" fill="#141c34"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${f(((i * .618034) % 1) * 800)}" cy="${f(((i * .569840) % 1) * 300)}" r="${2 + i % 3}" fill="#fff" opacity=".8"/>`).join('')}<path d="M0 400 C 140 356 260 380 400 370 C 560 358 680 384 800 366 V 500 H 0Z" fill="#9aa3ad"/><ellipse cx="180" cy="430" rx="62" ry="16" fill="#7c8593"/><ellipse cx="600" cy="454" rx="80" ry="18" fill="#7c8593"/><g transform="translate(400 250)" ${RJ}><path d="M-56 60 L -76 130 L -40 134 L -18 80 M 18 80 L 40 134 L 76 130 L 56 60" fill="#e6eaf0" stroke="#6b7280" stroke-width="6"/><path d="M-62 -10 C -96 0 -110 44 -96 66 L -70 58 M 62 -10 C 96 0 110 44 96 66 L 70 58" fill="#e6eaf0" stroke="#6b7280" stroke-width="6"/><rect x="-64" y="-20" width="128" height="106" rx="36" fill="#f3f4f6" stroke="#6b7280" stroke-width="6"/><circle cy="-66" r="62" fill="#f3f4f6" stroke="#6b7280" stroke-width="6"/><ellipse cy="-64" rx="44" ry="38" fill="#2b4c7e"/><path d="M-26 -80 q 14 -16 34 -14" fill="none" stroke="#fff" stroke-width="7" opacity=".8"/></g><text x="400" y="60" font-size="34" text-anchor="middle" fill="#fff">달에는 공기가 없어요</text>`, '공기가 없는 달에 선 우주 비행사');
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const road = () => svg(`${sky()}<rect y="340" width="800" height="160" fill="#6b7280"/><path d="M0 430 H 800" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/><g transform="translate(150 370)" ${RJ}><path d="M-100 30 V -10 L -60 -16 L -34 -52 H 40 L 74 -14 L 100 -6 V 30Z" fill="#e5484d" stroke="#8f1f24" stroke-width="5"/><path d="M-24 -44 H 30 L 52 -18 H -40Z" fill="#cfeefc"/><circle cx="-58" cy="32" r="22" fill="#1f2937"/><circle cx="58" cy="32" r="22" fill="#1f2937"/></g><g ${RJ}><path d="M360 340 V 150 H 396 V 340Z" fill="#9c8b72" stroke="#5f5341" stroke-width="6"/><path d="M360 200 H 396 M 360 250 H 396 M 360 300 H 396" stroke="#5f5341" stroke-width="4"/><path d="M520 340 V 190 L 620 110 L 720 190 V 340Z" fill="#f3d9b1" stroke="#a9743f" stroke-width="6"/><rect x="592" y="240" width="56" height="56" fill="#cfeefc" stroke="#5d9fbd" stroke-width="5"/></g>${waves(260, 300, 1, { r0: 40, dirs: [1], col: '#e5484d' })}${chip(378, 110, '방음벽', 32)}`, '도로와 집 사이에 세운 방음벽');
  const Q_MYTH = [
    { q: '친구가 말해요. “소리는 <em>공기</em>로만 전해져.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['물속의 돌 소리, 책상의 톡톡 소리를 떠올려요.', '실 전화기는 무엇으로 전했나요?'], why: '맞아요! 소리는 공기뿐 아니라 <em>물</em>, <em>실이나 책상 같은 단단한 물체</em>로도 전해져요.', art: s => s ? water(1) : talk('“소리는 공기로만', '전해져.”') },
    { q: '친구가 말해요. “물체가 <em>떨리기만 하면</em>, 아무것도 없는 곳에서도 들려.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['유리통의 공기를 뺐을 때를 떠올려요.', '시계는 떨고 있었는데?'], why: '맞아요! 떨림을 <em>귀까지 전해 줄 것</em>(공기, 물, 물체)이 있어야 들려요.', art: s => s ? jar(true, 1) : talk('“떨리기만 하면', '어디서나 들려.”') },
  ];
  const Q_PRAC = [
    { q: '<em>실 전화기</em>에서 소리는 무엇을 지나 전해질까요?', opts: ['팽팽한 실', '종이컵의 색', '아무것도 지나지 않아요'], ans: '팽팽한 실', hints: ['두 컵을 이은 것은?', '떨리던 것은 무엇이었나요?'], why: '맞아요! 팽팽한 <em>실</em>이 떨리며 소리를 전해요. 실을 손으로 잡으면 잘 안 들려요.', art: () => phone(0) },
    { q: '<em>달</em>에는 공기가 없어요. 두 사람이 무전기 없이 그냥 말하면?', opts: ['잘 안 들려요', '지구보다 잘 들려요', '지구와 똑같이 들려요'], ans: '잘 안 들려요', hints: ['유리통의 공기를 뺐을 때는?', '소리를 전해 줄 것이 있나요?'], why: '맞아요! 달에는 소리를 전할 <em>공기가 없어서</em> 말소리가 안 들려요. 그래서 무전기를 써요.', art: () => moonArt() },
    { q: '도로 옆 집의 <em>소음</em>을 줄이는 방법은?', opts: ['방음벽을 세워요', '창문을 활짝 열어요', '자동차 경적을 눌러요'], ans: '방음벽을 세워요', hints: ['스펀지 상자에 넣었을 때를 떠올려요.', '소리가 지나가는 길을 막아요.'], why: '맞아요! <em>방음벽</em>이 소리가 가는 길을 막아서 집에 닿는 소리를 줄여요.', art: () => road() },
    { q: '피아노 소리를 <em>옆집에 덜 들리게</em> 하려면?', opts: ['두꺼운 커튼과 흡음판을 달아요', '창문을 열어요', '얇은 종이를 한 장 붙여요'], ans: '두꺼운 커튼과 흡음판을 달아요', hints: ['얇은 종이와 스펀지 중 어느 쪽이 더 줄였나요?', '푹신하고 두꺼운 것이 좋아요.'], why: '맞아요! <em>푹신하고 두꺼운 재료</em>는 소리를 흡수해서 덜 새어 나가요.', art: s => muffle(s ? 'foam' : 'none', s ? 1 : 0) },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['떨림을 전해 주는 것(공기 등)이 있어야 해요', '소리는 혼자서 날아가요', '귀가 소리를 당겨 와요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'air', btn: '⏰ 공기 중 알람', q: '유리통 안에서 알람 시계가 <em>삐삐</em> 울려요. 통 안팎에 <em>공기</em>가 있어요. 들릴까요?', picks: [['Y', '들려요'], ['N', '안 들려요']], whys: ['평소처럼 들릴 것 같아서', '통이 막고 있어서', '유리가 두꺼워서', '그냥 그럴 것 같아서'], go: '⏰ 알람 울리기', ans: ['Y'], ms: 2600, play: p => jar(false, p), result: { name: '공기 있을 때', what: '잘 들려요', note: '공기가 떨림을 전해요' } },
  ];
  const HARD = [
    { k: 'vac', btn: '🫧 공기 빼고 알람', q: '이번에는 통 안의 <em>공기를 펌프로 빼요</em>. 시계는 계속 떨고 있어요. 소리는?<small>진짜 실험은 선생님이 하는 것을 보는 실험이에요.</small>', picks: [['S', '똑같이 들려요'], ['W', '거의 안 들려요'], ['L', '더 크게 들려요']], whys: ['시계가 그대로 떨리니까', '전해 줄 공기가 없어져서', '방해가 없어지니까', '그냥 그럴 것 같아서'], go: '🫧 공기 빼기', ans: ['W'], ms: 3600, play: p => jar(true, p), result: { name: '공기를 뺐을 때', what: '거의 안 들려요', note: '시계는 여전히 떨고 있었어요' } },
  ];
  const LAB = [
    { k: 'wt', btn: '🪨 물속 돌', q: '<em>물속</em>에서 돌 두 개를 부딪치면 귀에 들릴까요?', picks: [['Y', '들려요'], ['N', '안 들려요']], whys: ['물도 떨림을 전할 것 같아서', '물이 소리를 다 막아서', '돌이 커서', '그냥 그럴 것 같아서'], go: '🪨 부딪치기', ans: ['Y'], ms: 2800, play: p => water(p), result: { name: '물속', what: '들려요', note: '물도 소리를 전해요' } },
    { k: 'ph', btn: '🧵 실 전화기', q: '실 전화기에 말하면 <em>실</em>은?', picks: [['V', '떨려요'], ['S', '그대로예요']], whys: ['실이 떨림을 전할 것 같아서', '실은 가만히 있어서', '컵만 울려서', '그냥 그럴 것 같아서'], go: '🗣️ 말하기', ans: ['V'], ms: 3200, play: p => phone(p), result: { name: '실 전화기', what: '실이 떨려요', note: '실이 소리를 전해요' } },
    { k: 'dk', btn: '🪵 책상에 귀', q: '책상에 <em>귀를 대고</em> 멀리서 톡톡 치면?', picks: [['Y', '잘 들려요'], ['N', '안 들려요']], whys: ['책상으로도 전해질 것 같아서', '책상이 막아서', '손이 작아서', '그냥 그럴 것 같아서'], go: '👆 톡톡', ans: ['Y'], ms: 3000, play: p => desk(p), result: { name: '책상', what: '잘 들려요', note: '단단한 물체도 소리를 전해요' } },
  ];
  const NOISE = [
    { k: 'n0', btn: '⏰ 그대로', q: '알람을 <em>그대로</em> 두면 귀에는?', picks: [['B', '크게 들려요'], ['S', '작게 들려요']], whys: ['가리는 것이 없으니까', '시계가 작아서', '귀가 멀어서', '그냥 그럴 것 같아서'], go: '⏰ 울리기', ans: ['B'], ms: 2400, play: p => muffle('none', p), result: { name: '그대로', what: '아주 크게', note: '견주어 볼 기준' } },
    { k: 'n1', btn: '📄 얇은 종이', q: '<em>얇은 종이</em>로 덮으면?', picks: [['G', '아주 조용해져요'], ['L', '조금만 줄어요']], whys: ['얇아서 떨림이 지나갈 것 같아서', '덮으면 다 막혀서', '종이는 흰색이라', '그냥 그럴 것 같아서'], go: '📄 덮고 울리기', ans: ['L'], ms: 2400, play: p => muffle('paper', p), result: { name: '얇은 종이', what: '조금 줄어요', note: '얇아서 많이 새요' } },
    { k: 'n2', btn: '🧽 스펀지 상자', q: '<em>두꺼운 스펀지 상자</em>에 넣으면?', picks: [['W', '훨씬 작게 들려요'], ['S', '똑같이 들려요']], whys: ['푹신한 것이 떨림을 흡수할 것 같아서', '시계는 그대로 떨리니까', '노란색이라', '그냥 그럴 것 같아서'], go: '🧽 넣고 울리기', ans: ['W'], ms: 2400, play: p => muffle('foam', p), result: { name: '스펀지 상자', what: '훨씬 작게', note: '푹신하고 두꺼워요' } },
  ];
  const THUMB = { air: () => jar(false, 1, { cls: 'thumb' }), vac: () => jar(true, 1, { cls: 'thumb' }), wt: () => water(1, { cls: 'thumb' }), ph: () => phone(1, { cls: 'thumb' }), dk: () => desk(1, { cls: 'thumb' }), n0: () => muffle('none', 1, { cls: 'thumb' }), n1: () => muffle('paper', 1, { cls: 'thumb' }), n2: () => muffle('foam', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB], ['noise', NOISE]];

  window.SROOM.add({
    id: 's3224',
    labStep: 4,
    reviewLabel: '🔍 물·실·책상 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 알람 시계는 저기 있는데, 소리는 <em>어떻게 내 귀까지</em> 올까?`, sub: (S.best && S.best.s3221) ? '소리 나는 물체는 떨렸지? 그 떨림의 여행을 따라가요!' : '소리를 켜고 들어 봐요!' }),
      S_.first({ art: hookArt, q: '소리가 귀까지 오려면 무엇이 필요할까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', cols: ' ', head: '먼저 평소처럼! <em>공기</em>가 있는 유리통이에요.',
        art: () => jar(false, 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('잘 들렸어요. 그런데 소리가 오는 길에 있던 <em>공기</em>를 없애면 어떻게 될까요?'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '시계는 그대로, <em>공기만</em> 빼 볼게요.',
        art: () => jar(true, 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '공기 말고도 알아보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '시계가 <em>떨고 있는데도</em> 안 들린 까닭은?', opts: ['떨림을 귀까지 전해 줄 공기가 없어서', '시계가 멈춰서', '귀가 막혀서'], ans: '떨림을 귀까지 전해 줄 공기가 없어서', hints: ['시계의 모습은 어땠나요?', '달라진 것은 무엇 하나였나요?'], why: '맞아요! 소리는 <em>떨림이 공기 같은 것을 타고</em> 전해져야 들려요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '공기 말고 다른 것도 소리를 전할까요? 세 가지를 모두 해 봐요.',
        art: () => water(0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('med', { q: '소리를 전해 줄 수 있는 것을 모두 고르면?', opts: ['공기, 물, 단단한 물체', '공기만', '아무것도 필요 없어요'], ans: '공기, 물, 단단한 물체', hints: ['세 실험을 떠올려요.', '물속, 실, 책상 모두에서 어땠나요?'], why: '맞아요! 소리는 <em>공기, 물, 실이나 책상 같은 물체</em>를 지나 전해져요.' }, done);
        },
      }),
      S_.trials({
        key: 'noise', head: '듣기 싫은 소리(<em>소음</em>)는 어떻게 줄일까? 세 가지를 견줘 봐요.',
        art: () => muffle('none', 0), thumb: k => THUMB[k](), cases: NOISE,
        after: done => { why('푹신하고 두꺼운 것으로 감싸면 소리가 훨씬 덜 새어 나가요.'); done(); },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '소리는 물체의 <em>떨림</em>이 <em>공기</em> 같은 것을 타고 귀까지 와요.',
          '<em>물</em>과 <em>실·책상 같은 단단한 물체</em>로도 소리가 전해져요. 공기가 없으면 들리지 않아요.',
          '듣기 싫거나 몸에 나쁜 소리를 <em>소음</em>이라고 해요.',
          '소음은 소리를 <em>작게 내거나</em>, <em>방음벽</em>으로 막거나, <em>푹신한 재료</em>로 흡수해 줄여요.',
        ],
        art: i => [jar(false, 1), phone(1), road(), muffle('foam', 1)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '알람 소리가 <em>어떻게 내 귀까지</em> 오는지, 그리고 <em>소음을 줄이는 방법</em>을 <em>내 말로</em> 설명해 봐요.',
        wonders: ['고래는 물속에서 어떻게 이야기할까?', '아파트에서 층간 소음은 어떻게 전해질까?', '귀마개는 왜 조용하게 할까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 소리의 여행길을 알아냈어요!`,
    qNames: { tq: '안 들린 까닭', med: '전해 주는 것', m0: '공기로만?', m1: '떨리면 어디서나?', p0: '실 전화기', p1: '달', p2: '방음벽', p3: '피아노 소음' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '종이컵과 실로 실 전화기를 만들어 실을 손으로 잡아 보기', '우리 집에서 소음을 줄일 방법 하나 같이 정하기'],
    limits: ['유리통의 하늘색 점은 공기가 있다는 표시예요. 실제 알갱이의 모습이나 수가 아니에요.', '실제 실험에서는 통 안 공기를 다 빼기 어려워서, 받침을 통해 소리가 조금 들릴 수 있어요.', '기기에서 나는 소리 크기는 실제와 달라요.'],
  });
  window.SROOM._art3224 = { jar, water, phone, desk, muffle, hookArt, road, moonArt };
})();
