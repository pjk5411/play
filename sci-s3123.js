/* =========================================================
   과학 탑 3학년 「동물이 사는 곳과 몸」(s3123) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과02-02] (2022 개정)
   단원: 동물의 생활 — 사는 곳에 알맞은 생김새와 움직임
   질문(날고 헤엄치고) → 처음 생각 → 개·새(아는 것) → 다리 없는 뱀·금붕어(막히는 장면)
   → 물갈퀴 발 실험 → 개념 → 오개념 → 연습 4(두더지 앞발 = 새 상황) → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { at } = window.SROOM.animals;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'hb' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const arrow = (x1, y, x2, col) => { const d = x2 > x1 ? -1 : 1; return `<path d="M${x1} ${y} H${x2}" stroke="#fff" stroke-width="18" ${RJ}/><path d="M${x1} ${y} H${x2} M${x2 + d * 20} ${y - 14} L${x2} ${y} L${x2 + d * 20} ${y + 14}" fill="none" stroke="${col}" stroke-width="10" ${RJ}/>`; };
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2937"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;

  /* ---------- 새로 그린 동물 (0,0 = 몸 가운데 아래) ---------- */
  function flyBird(x, y, sc, f = 0) { /* f: 날갯짓 -1(아래)~1(위) */
    const tip = -62 * f - 18;
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <path d="M-10 -30 C-20 ${-30 + tip * .7} -46 ${-34 + tip} -66 ${-30 + tip} C-52 ${-22 + tip * .7} -40 -22 14 -24 Z" fill="#6f4a22" stroke="#3f2a10" stroke-width="3"/>
      <path d="M-40 -22 L-78 -34 L-74 -20 L-80 -8 L-40 -10 Z" fill="#8a5a2b" stroke="#4a2c10" stroke-width="3"/>
      <path d="M-46 -18 C-44 -38 -16 -42 8 -40 C16 -58 46 -56 50 -36 C54 -18 40 -4 14 -2 C-16 2 -44 -4 -46 -18 Z" fill="#c08a52" stroke="#4a2c10" stroke-width="3.5"/>
      <path d="M46 -30 C40 -10 22 -4 2 -4 C20 -12 28 -22 30 -30 Z" fill="#f1e4cf"/>
      <path d="M-14 -28 C-20 ${-28 + tip * .8} -34 ${-34 + tip * 1.1} -54 ${-34 + tip * 1.15} C-32 ${-52 + tip} 8 ${-44 + tip * .6} 20 -28 Z" fill="#8a5a2b" stroke="#4a2c10" stroke-width="3.5"/>
      <path d="M50 -40 L66 -34 L49 -28 Z" fill="#f2b33d" stroke="#8a5a12" stroke-width="2.5"/>${eye(38, -40, 4.5)}</g>`;
  }
  function fishSwim(x, y, sc, w = 0) { /* w: 꼬리 흔들기 -1~1 */
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <g transform="rotate(${w * 16} -34 0)"><path d="M-30 -4 C-52 -22 -62 -38 -76 -36 C-68 -18 -70 -10 -58 0 C-70 10 -68 20 -78 36 C-60 38 -50 20 -30 4 Z" fill="#fdba74" stroke="#c2410c" stroke-width="3"/></g>
      <path d="M-6 -28 C2 -50 28 -52 38 -32 Z" fill="#fdba74" stroke="#c2410c" stroke-width="3"/><path d="M4 26 C0 44 18 48 26 30 Z" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>
      <path d="M-36 2 C-22 -30 30 -40 58 -16 C72 -4 72 6 58 16 C30 38 -22 32 -36 2 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3.5"/>
      <path d="M14 -2 C6 10 10 18 24 20 C28 10 26 2 14 -2 Z" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>
      <path d="M36 -18 C30 -4 30 6 36 20" fill="none" stroke="#c2410c" stroke-width="3"/>${eye(50, -8, 6)}</g>`;
  }
  function snakeWave(x, y, sc, ph = 0) {
    const pts = []; for (let i = 0; i <= 24; i++) { const u = -110 + i * 8; pts.push([u, Math.sin(u / 26 - ph) * 17 * (i > 20 ? (24 - i) / 4 : 1)]); }
    const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
    return `<g transform="translate(${x} ${y - 22 * sc}) scale(${sc})" ${RJ} fill="none"><path d="${d}" stroke="#3f6212" stroke-width="26"/><path d="${d}" stroke="#84cc16" stroke-width="19"/>
      <path d="M80 -14 C84 -30 112 -30 120 -18 C126 -8 116 2 102 2 C90 2 78 -4 80 -14 Z" fill="#84cc16" stroke="#3f6212" stroke-width="3.5"/>${eye(106, -18, 4)}<path d="M122 -8 l12 2 l8 -5 M134 -6 l8 6" stroke="#dc2626" stroke-width="3"/></g>`;
  }
  /* 오리: (0,0) = 물 높이, 가운데. foot: 1 = 물갈퀴, 0 = 갈퀴 없음, kick: 발을 뒤로 민 정도 0~1 */
  function duck(x, y, sc, foot = 1, kick = 0) {
    const a = 24 - kick * 58;
    const toes = foot ? `<path d="M0 24 L-24 46 Q-10 40 -4 52 Q6 40 18 46 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3"/>` : '';
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <g transform="translate(-8 4) rotate(${-a})"><path d="M0 0 L0 24" stroke="#c2410c" stroke-width="11"/><path d="M0 0 L0 24" stroke="#fb923c" stroke-width="6"/>${toes}<path d="M0 24 L-24 46 M0 24 L-4 52 M0 24 L18 46" fill="none" stroke="#c2410c" stroke-width="6"/><path d="M0 24 L-24 46 M0 24 L-4 52 M0 24 L18 46" fill="none" stroke="#fb923c" stroke-width="3"/></g>
      <path d="M-70 -10 C-78 -24 -84 -38 -88 -40 C-72 -44 -62 -40 -54 -44 C-34 -56 -12 -56 6 -54 C30 -54 36 -64 36 -82 C40 -112 74 -114 84 -94 C90 -82 84 -72 74 -68 C64 -62 62 -52 68 -40 C76 -18 62 6 30 10 L-36 10 C-58 8 -66 0 -70 -10 Z" fill="#fff6dd" stroke="#8a5a2b" stroke-width="4"/>
      <path d="M-46 -30 C-22 -48 18 -46 32 -24 C10 -6 -28 -8 -60 -20 C-56 -24 -52 -28 -46 -30 Z" fill="#f5e3bd" stroke="#8a5a2b" stroke-width="3"/>
      <path d="M82 -92 C96 -92 108 -88 112 -82 C104 -74 92 -74 80 -78 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3"/>${eye(68, -92, 5)}</g>`;
  }
  /* 발바닥 모양 (아래에서 본 모습) */
  function footShape(x, y, sc, web) {
    const skin = 'M0 34 L-44 -22 M0 34 L0 -42 M0 34 L44 -22';
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>${web ? '<path d="M0 36 C-16 22 -34 -2 -46 -24 Q-22 -16 0 -40 Q22 -16 46 -24 C34 -2 16 22 0 36 Z" fill="#fdba74" stroke="#c2410c" stroke-width="4"/>' : ''}
      <path d="${skin}" fill="none" stroke="#c2410c" stroke-width="15"/><path d="${skin}" fill="none" stroke="#fb923c" stroke-width="9"/><path d="M0 34 L0 52" stroke="#c2410c" stroke-width="17"/><path d="M0 34 L0 52" stroke="#fb923c" stroke-width="11"/></g>`;
  }
  function mole(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <path d="M-92 -18 C-104 -16 -108 -8 -112 -4" fill="none" stroke="#e8a5a5" stroke-width="7"/>
      <path d="M-40 -14 l-12 14 h14 Z" fill="#f2b8b5" stroke="#9f5f5f" stroke-width="3"/>
      <path d="M-94 -22 C-96 -68 -46 -86 4 -80 C40 -76 62 -62 92 -36 C102 -28 104 -24 98 -22 C76 -12 56 -6 30 -6 C-20 -2 -92 2 -94 -22 Z" fill="#57534e" stroke="#292524" stroke-width="4"/>
      <ellipse cx="99" cy="-27" rx="9" ry="7" fill="#f2b8b5" stroke="#9f5f5f" stroke-width="3"/><circle cx="56" cy="-48" r="3.5" fill="#111827"/>
      <path d="M26 -30 C44 -38 66 -28 70 -14 L86 -4 L74 -2 L80 8 L64 4 L66 14 L50 6 L44 14 L38 2 C22 -4 18 -20 26 -30 Z" fill="#f2b8b5" stroke="#9f5f5f" stroke-width="4"/>
      <path d="M74 -2 l12 -2 M66 4 l14 4 M54 7 l12 7" stroke="#fff" stroke-width="3"/></g>`;
  }

  /* ---------- 하늘·땅·물 풍경 ---------- */
  const land = () => `<rect width="800" height="500" fill="#d6efff"/><path d="M0 252 Q120 218 240 252 T480 252 T720 252 T960 252 V500 H0 Z" fill="#b7e08a"/><path d="M0 330 Q200 300 400 328 T800 326 V500 H0 Z" fill="#9fd06d"/>
    <path d="M490 300 Q560 282 640 300 T800 294 V500 H430 Q500 420 490 300 Z" fill="#6fc3ee"/><path d="M510 312 q22 -9 44 0 t44 0 t44 0 M560 352 q22 -9 44 0 t44 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  const world = (o = {}) => svg(`${land()}${flyBird(190, 158, 1.25, .8)}${at('butterfly', 420, 190, .75)}${at('dog', 120, 400, 1.15)}${at('snake', 320, 440, .95)}${at('ant', 420, 350, .45)}${fishSwim(640, 410, 1, .5)}${duck(680, 312, .75)}`, '하늘을 나는 새와 나비, 땅의 개와 뱀과 개미, 물의 금붕어와 오리', o.cls || '');
  /* 동물 한 마리의 움직임 */
  function moveScene(k, p = 0, o = {}) {
    const q = clamp((p - .05) / .9), s = Math.sin(q * Math.PI * 8);
    let b = '', label = '';
    if (k === 'dog') { b = `${land()}${at('dog', 120 + 300 * q, 420 - Math.abs(s) * 26, 1.7)}`; label = '개가 움직이는 모습'; }
    if (k === 'bird') { b = `${land()}${flyBird(160 + 440 * q, 262 - 30 * Math.sin(q * Math.PI), 2, q ? s : .8)}`; label = '새가 움직이는 모습'; }
    if (k === 'snake') { b = `${land()}${snakeWave(160 + 210 * q, 420, 1.5, q * Math.PI * 8)}`; label = '뱀이 움직이는 모습'; }
    if (k === 'fish') { b = `<rect width="800" height="500" fill="#8fd0f5"/><path d="M0 440 q200 -30 400 0 t400 0 v60 h-800z" fill="#e8d3a0"/><path d="M80 446 v-70 M104 446 v-96 M700 446 v-80" stroke="#3f9a4a" stroke-width="10" stroke-linecap="round"/>${fishSwim(180 + 420 * q, 250, 2.2, q ? s : 0)}`; label = '금붕어가 움직이는 모습'; }
    return svg(b, label, o.cls || '');
  }
  /* 발 모양 실험: 같은 오리, 같은 힘으로 한 번 젓기 */
  function paddle(web, p = 0, o = {}) {
    const go = clamp((p - .12) / .7), kick = clamp((p - .02) / .25), dist = (web ? 390 : 150) * (1 - Math.pow(1 - go, 2));
    const x = 190 + dist, n = web ? 6 : 2;
    const drops = kick > 0 && p < 1 ? Array.from({ length: n }, (_, i) => `<circle cx="${160 - go * 90 - (i % 3) * 22}" cy="${318 + (i % 2) * 20 + Math.floor(i / 3) * 16}" r="7" fill="#fff" opacity=".9"/>`).join('') : '';
    return svg(`<rect width="800" height="500" fill="#e3f4ff"/><rect y="262" width="800" height="238" fill="#7cc7f0"/><path d="M0 262 q25 -8 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M190 214 V450" stroke="#475569" stroke-width="4" stroke-dasharray="10 10"/>${chip(190, 488, '출발', 32)}
      ${drops}<g>${duck(x, 262, 1.5, web ? 1 : 0, kick)}</g><rect y="262" width="800" height="238" fill="#38a0e8" opacity=".18"/>
      ${p > .1 ? arrow(x - 20, 388, x - 170, '#dc2626') + chip(x - 70, 432, '발이 물을 뒤로', 30, '#b91c1c') : ''}
      ${go > .2 ? arrow(x - 30, 66, x + 110, '#1d4ed8') + chip(x + 40, 46, '몸은 앞으로', 30, '#1d4ed8') : ''}
      <circle cx="90" cy="100" r="70" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${footShape(90, 94, .92, web)}${chip(90, 204, '발바닥 모양', 28)}`, (web ? '물갈퀴가 있는 발' : '물갈퀴가 없는 발') + (p >= 1 ? (web ? ': 멀리 나아감' : ': 조금 나아감') : ''), o.cls || '');
  }
  const feetPair = () => svg(`<rect width="800" height="500" fill="#eaf6ff"/><rect x="24" y="40" width="364" height="420" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/><rect x="412" y="40" width="364" height="420" rx="18" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${footShape(206, 224, 2.4, false)}${footShape(594, 224, 2.4, true)}${chip(206, 424, '물갈퀴 없는 발', 34)}${chip(594, 424, '물갈퀴 있는 발', 34)}`, '물갈퀴 없는 발과 있는 발');
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const moleArt = () => svg(`<rect width="800" height="500" fill="#eaf6ff"/><rect y="370" width="800" height="130" fill="#d9c7a3"/>${mole(370, 372, 2.5)}`, '앞발이 넓은 동물');
  const one = (k, label) => svg(`<rect width="800" height="500" fill="#eaf6ff"/>${k === 'fish' ? fishSwim(400, 260, 2.8) : at(k, 400, 390, 2.4)}`, label);
  const waterPals = () => svg(`<rect width="800" height="500" fill="#d6efff"/><rect y="250" width="800" height="250" fill="#6fc3ee"/>${duck(180, 260, 1.3)}<path d="M300 266 q120 -26 240 0 q-120 30 -240 0 Z" fill="#3f9a4a"/>${at('frog', 420, 262, 1.4)}${fishSwim(640, 390, 1.5)}`, '물에서 사는 오리, 개구리, 금붕어');

  const Q_MYTH = [
    { q: '친구가 말해요. “<em>물에 사는 동물</em>은 모두 <em>물고기</em>야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['물갈퀴로 헤엄치던 동물을 떠올려 봐요.', '오리도 물고기일까요?'], why: '맞아요! <em>오리, 개구리</em>처럼 물고기가 아닌데 물에서 사는 동물도 있어요.', art: s => s ? waterPals() : talk('“물에 사는 동물은', '모두 물고기야.”') },
    { q: '친구가 말해요. “<em>다리가 없으면</em> 움직일 수 없어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['아까 뱀이 어떻게 움직였나요?', '금붕어에게도 다리가 있었나요?'], why: '맞아요! 뱀은 <em>몸을 구부려서</em>, 금붕어는 <em>지느러미와 꼬리</em>로 움직여요.', art: s => s ? moveScene('snake', .5) : talk('“다리가 없으면', '움직일 수 없어.”') },
  ];
  const Q_PRAC = [
    { q: '오리 발의 <em>물갈퀴</em>는 언제 도움이 될까요?', opts: ['물에서 헤엄칠 때', '땅속을 팔 때', '하늘을 날 때'], ans: '물에서 헤엄칠 때', hints: ['발 모양 실험을 떠올려 봐요.', '무엇을 뒤로 밀었나요?'], why: '맞아요! 넓은 물갈퀴로 <em>물을 뒤로</em> 많이 밀어서 앞으로 나아가요.', art: () => feetPair() },
    { q: '금붕어가 <em>헤엄칠 때</em> 쓰는 부분은?', opts: ['지느러미', '날개', '더듬이'], ans: '지느러미', hints: ['몸에서 팔랑거리는 곳을 봐요.', '새의 날개와는 다른 이름이에요.'], why: '맞아요! 금붕어는 <em>지느러미</em>(꼬리지느러미도요)로 헤엄쳐요.', art: () => one('fish', '금붕어') },
    { q: '처음 보는 동물이에요. <em>앞발이 넓고 삽처럼</em> 생겼어요. 어떤 곳에서 살기에 알맞을까요?', opts: ['땅속', '물속', '하늘'], ans: '땅속', hints: ['삽은 무엇을 할 때 쓰나요?', '넓은 앞발로 흙을 밀어낼 수 있어요.'], why: '맞아요! 이 동물은 <em>두더지</em>예요. 넓은 앞발로 <em>흙을 파서</em> 땅속에서 살아요.', art: () => moleArt() },
    { q: '사는 모습과 몸이 <em>잘못</em> 짝지어진 것은?', opts: ['새 – 지느러미 – 날기', '금붕어 – 지느러미 – 헤엄', '개 – 다리 – 달리기'], ans: '새 – 지느러미 – 날기', hints: ['하나씩 그림을 떠올려 봐요.', '새는 무엇으로 날았나요?'], why: '맞아요! 새는 지느러미가 아니라 <em>날개</em>로 날아요.', art: () => world() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['몸의 생김새가 사는 곳에 알맞아서', '열심히 연습해서', '그냥 처음부터 정해져 있어서', '아직 잘 모르겠어요'];
  const KNOW = [
    { k: 'dog', btn: '🐕 개는 어떻게 움직일까?', q: '<em>개</em>는 무엇을 써서 움직일까요?', picks: [['L', '다리'], ['W', '날개'], ['F', '지느러미']], whys: ['본 적이 있어서', '몸에 그 부분이 있어서', '그냥 그럴 것 같아서'], go: '🔎 움직여 보기', ans: ['L'], ms: 2400, play: p => moveScene('dog', p), result: { name: '개', what: '다리로 땅 위를 달려요', note: '땅에서 살아요' } },
    { k: 'bird', btn: '🐦 새는 어떻게 움직일까?', q: '<em>새</em>는 무엇을 써서 날까요?', picks: [['L', '다리'], ['W', '날개'], ['F', '지느러미']], whys: ['본 적이 있어서', '몸에 그 부분이 있어서', '그냥 그럴 것 같아서'], go: '🔎 움직여 보기', ans: ['W'], ms: 2400, play: p => moveScene('bird', p), result: { name: '새', what: '날개를 움직여 날아요', note: '날아다니는 동물이에요' } },
  ];
  const NOLEG = [
    { k: 'snake', btn: '🐍 다리 없는 뱀은?', q: '<em>뱀</em>은 다리가 없어요. 어떻게 될까요?', picks: [['N', '움직일 수 없어요'], ['B', '몸을 구부려 움직여요'], ['H', '숨은 다리로 걸어요']], whys: ['다리가 없어서', '몸이 길고 잘 휘어서', '본 적이 있어서', '그냥 그럴 것 같아서'], go: '🔎 움직여 보기', ans: ['B'], ms: 2800, play: p => moveScene('snake', p), result: { name: '뱀', what: '몸을 구불구불 움직여요', note: '다리가 없어도 움직여요' } },
    { k: 'fish', btn: '🐟 물속 금붕어는?', q: '<em>금붕어</em>는 다리도 날개도 없어요. 물속에서 어떻게 할까요?', picks: [['N', '가만히 떠다니기만 해요'], ['F', '지느러미와 꼬리를 움직여요'], ['H', '숨은 다리로 걸어요']], whys: ['다리가 없어서', '지느러미가 보여서', '본 적이 있어서', '그냥 그럴 것 같아서'], go: '🔎 움직여 보기', ans: ['F'], ms: 2800, play: p => moveScene('fish', p), result: { name: '금붕어', what: '지느러미와 꼬리로 헤엄쳐요', note: '물에서 살기에 알맞아요' } },
  ];
  const FEET = [
    { k: 'plain', btn: '🦶 물갈퀴 없는 발', q: '<em>물갈퀴가 없는 발</em>로 물을 한 번 저으면 어떻게 될까요?', picks: [['far', '멀리 나아가요'], ['near', '조금 나아가요'], ['back', '뒤로 가요']], whys: ['발가락 사이로 물이 빠져서', '발이 물을 밀어서', '그냥 그럴 것 같아서'], go: '🦆 한 번 젓기', ans: ['near'], ms: 2600, play: p => paddle(false, p), result: { name: '물갈퀴 없는 발', what: '조금 나아갔어요', note: '물이 발가락 사이로 빠져나가요' } },
    { k: 'web', btn: '🦆 물갈퀴 있는 발', q: '이번에는 <em>물갈퀴가 있는 발</em>이에요. 같은 힘으로 한 번 저으면?', picks: [['far', '더 멀리 나아가요'], ['near', '똑같이 조금 나아가요'], ['stop', '물에 걸려 못 가요']], whys: ['넓어서 물을 많이 밀어서', '넓어서 물에 걸려서', '발 모양은 상관없어서', '그냥 그럴 것 같아서'], go: '🦆 한 번 젓기', ans: ['far'], ms: 2600, play: p => paddle(true, p), result: { name: '물갈퀴 있는 발', what: '더 멀리 나아갔어요', note: '물을 더 많이 뒤로 밀어요' } },
  ];
  const THUMB = { dog: () => moveScene('dog', .5, { cls: 'thumb' }), bird: () => moveScene('bird', .5, { cls: 'thumb' }), snake: () => moveScene('snake', .5, { cls: 'thumb' }), fish: () => moveScene('fish', .5, { cls: 'thumb' }), plain: () => paddle(false, 1, { cls: 'thumb' }), web: () => paddle(true, 1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3123',
    labStep: 4,
    reviewLabel: '🔍 발 모양 실험 다시 보기',
    steps: [
      S_.hook({ art: () => world(), text: () => `${S.name}, 어떤 동물은 <em>날고</em>, 어떤 동물은 <em>헤엄치고</em>, 어떤 동물은 <em>달려요</em>. 어떻게 그럴 수 있을까요?`, sub: '몸의 생김새와 움직임을 살펴봐요!' }),
      S_.first({ art: () => world(), q: '새는 날고 금붕어는 헤엄칠 수 있는 까닭은 무엇일까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>잘 아는 동물</em>의 움직임을 살펴봐요.',
        art: () => world(), thumb: k => THUMB[k](), cases: KNOW,
        after: done => { const t = '개는 다리로 달리고, 새는 날개로 날아요. 움직일 때 쓰는 몸의 부분이 달라요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '그럼 <em>다리도 날개도 없는</em> 동물은 어떻게 할까요?',
        art: () => world(), thumb: k => THUMB[k](), cases: NOLEG, readyLabel: '발 모양 실험하기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('fit', { q: '개, 새, 뱀, 금붕어를 보고 알 수 있는 것은 무엇일까요?', opts: ['다리가 있어야만 움직일 수 있어요', '사는 곳에 알맞은 몸과 움직임이 있어요', '모든 동물은 똑같이 움직여요'], ans: '사는 곳에 알맞은 몸과 움직임이 있어요', hints: ['뱀은 다리 없이 움직였어요.', '물속, 땅 위, 하늘에서 쓰는 몸의 부분이 서로 달랐어요.'], why: '맞아요! 동물은 <em>사는 곳</em>에 알맞은 몸으로 저마다 다르게 움직여요.' }, done);
        },
      }),
      S_.trials({
        key: 'feet', head: '<em>발 모양</em>이 다르면 헤엄도 달라질까요? 두 가지를 모두 해 봐요.',
        art: () => feetPair(), thumb: k => THUMB[k](), cases: FEET, readyLabel: '정리하러 가기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('web', { q: '<em>물갈퀴</em>가 있는 발은 왜 더 멀리 나아갔을까요?', opts: ['발이 더 무거워져서', '물을 더 많이 뒤로 밀어서', '발 색깔이 달라서'], ans: '물을 더 많이 뒤로 밀어서', hints: ['아래에 쌓인 두 결과의 발바닥 모양을 견주어 봐요.', '넓은 발과 가는 발 중 어느 쪽이 물을 더 많이 밀까요?'], why: '맞아요! 넓은 발로 <em>물을 뒤로</em> 많이 밀면, 몸은 <em>앞으로</em> 더 잘 나아가요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '동물은 <em>사는 곳</em>에서 살아가기에 알맞은 몸을 가지고 있어요.',
          '날아다니는 동물은 <em>날개</em>가 있어요. 새도 나비도 날개로 날아요.',
          '물에 사는 금붕어는 <em>지느러미</em>로, 오리는 <em>물갈퀴</em>가 있는 발로 헤엄쳐요.',
          '땅에 사는 개는 <em>다리</em>로 달리고, 다리가 없는 뱀은 <em>몸을 구부려</em> 움직여요.',
        ],
        art: i => [world(), moveScene('bird', .5), paddle(true, 1), moveScene('snake', .5)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => world(), opts: FIRST, q: '새는 날고 금붕어는 헤엄칠 수 있는 까닭을 <em>내 말로</em> 설명해 봐요.',
        wonders: ['펭귄은 날개가 있는데 왜 못 날까?', '고래는 물고기일까?', '낙타는 사막에서 어떻게 살까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 동물의 몸이 사는 곳에 알맞다는 것을 알아냈어요!`,
    qNames: { fit: '사는 곳과 몸', web: '물갈퀴의 까닭', m0: '물에 살면 모두 물고기?', m1: '다리 없으면 못 움직임?', p0: '물갈퀴', p1: '지느러미', p2: '두더지 앞발', p3: '잘못된 짝' },
    preds: rec => [['prior', KNOW], ['conflict', NOLEG], ['feet', FEET]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '목욕할 때 손가락을 벌리고, 모으고 물을 저어 보며 어느 쪽이 물을 더 많이 미는지 느껴 보기', '“이 동물은 몸을 보니 어디에서 살 것 같아?”'],
    limits: ['그림의 크기와 오리가 나아간 거리는 실제와 달라요. 물갈퀴가 있으면 더 잘 나아간다는 것만 보여 줘요.', '새와 나비는 늘 하늘에만 있지 않고, 쉴 때는 나무·땅·풀 위에서 지내요. 그래서 “날아다니는 동물”이라고 했어요.'],
  });
  window.SROOM._art3123 = { world, moveScene, paddle, feetPair, moleArt, one, waterPals, duck };
})();
