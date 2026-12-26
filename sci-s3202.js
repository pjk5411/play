/* =========================================================
   과학 탑 3학년 「물질의 성질 비교하기」(s3202) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-01] (2022 개정)
   질문(나무 창문?) → 처음 생각 → 눌러 보기(아는 것: 단단함) → 단단한데 휘어지는 자(막히는 장면)
   → 빛 비추기·물 붓기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.matter) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { MAT, obj, shape } = window.SROOM.matter;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'pr' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const table = y => `<rect x="0" y="${y}" width="800" height="${500 - y}" fill="#e7cfa8"/><path d="M0 ${y} H800" stroke="#b08d5c" stroke-width="6"/>`;
  // 두 손가락 대신 누름 도구 (막대)
  const presser = (x, y) => `<rect x="${x - 16}" y="${y - 130}" width="32" height="112" rx="12" fill="#7c8796" stroke="#4b5563" stroke-width="4"/><path d="M${x - 40} ${y - 22} h80 l -6 22 h -68Z" fill="#9aa4b2" stroke="#4b5563" stroke-width="4" ${RJ}/>`;
  /* ---------- 눌러 보기 ---------- */
  function press(mat, p = 0, o = {}) {
    const down = clamp((p - .1) / .5), squash = mat === 'rubber' ? down * .42 : 0;
    const top = 330 - 130 * (1 - squash), py = Math.min(top, 80 + down * (top - 80));
    const w = 1 + squash * .5, block = `<g transform="translate(400 390) scale(${f(w)} ${f(1 - squash)})">${shape('M-120 -130 H 120 Q 130 -130 130 -118 V -4 Q 130 0 120 0 H -120 Q -130 0 -130 -4 V -118 Q -130 -130 -120 -130Z', mat)}</g>`;
    return svg(`${sky('#fff7ea')}${table(390)}${block}${presser(400, f(py + 60))}${chip(400, 52, `${MAT[mat].n} 덩어리 누르기`, 36)}${p >= 1 ? chip(400, 466, mat === 'rubber' ? '말랑하게 눌렸어요' : '모양이 그대로예요 (단단해요)', 36, mat === 'rubber' ? '#b91c1c' : '#047857') : ''}`, p >= 1 ? `${MAT[mat].n}: ${mat === 'rubber' ? '눌렸어요' : '안 눌렸어요'}` : `${MAT[mat].n} 누르기`, o.cls || '');
  }
  /* ---------- 자 구부리기 ---------- */
  function bend(p = 0, o = {}) {
    const k = clamp((p - .1) / .7), rise = k * 110, sag = k * 40;
    const ruler = `M140 ${250 + rise * .5} Q 400 ${250 - rise} 660 ${250 + rise * .5}`;
    const hand = (x, y, m) => `<g transform="translate(${x} ${f(y)}) scale(${m} 1) rotate(${f(k * 22)})"><path d="M-36 -34 C -10 -44 34 -40 40 -22 C 46 -8 30 -4 20 -6 C 40 0 40 20 22 22 C 34 30 28 46 8 44 C -16 46 -40 34 -46 14 C -52 -10 -50 -26 -36 -34Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4" ${RJ}/><path d="M20 -6 H -6 M22 22 H -4" fill="none" stroke="#b9805a" stroke-width="3"/></g>`;
    return svg(`${sky('#fff7ea')}<path d="${ruler}" fill="none" stroke="#1f6f9c" stroke-width="44"/><path d="${ruler}" fill="none" stroke="#7fc8ee" stroke-width="36"/>${Array.from({ length: 21 }, (_, i) => { const t = (i + 1) / 22, x = (1 - t) * (1 - t) * 140 + 2 * t * (1 - t) * 400 + t * t * 660, y = (1 - t) * (1 - t) * (250 + rise * .5) + 2 * t * (1 - t) * (250 - rise) + t * t * (250 + rise * .5); return `<path d="M${f(x)} ${f(y - 18)} v ${i % 5 === 4 ? 16 : 9}" stroke="#fff" stroke-width="3"/>`; }).join('')}${hand(150, 262 + rise * .5, 1)}${hand(650, 262 + rise * .5, -1)}${chip(400, 52, '플라스틱 자 구부리기', 36)}${p >= 1 ? chip(400, 440, '휘어졌다가, 놓으면 다시 펴져요', 36, '#0b63c5') : ''}`, p >= 1 ? '플라스틱 자가 휘어졌어요' : '플라스틱 자를 두 손으로 잡아요', o.cls || '');
  }
  /* ---------- 빛 비추기 ---------- */
  const torch = () => `<g transform="translate(110 250)" ${RJ}><path d="M-86 -30 H 0 L 40 -50 V 50 L 0 30 H -86Z" fill="#4b5563" stroke="#1f2937" stroke-width="5"/><ellipse cx="42" cy="0" rx="9" ry="50" fill="#ffe27a" stroke="#1f2937" stroke-width="4"/><rect x="-60" y="-42" width="26" height="12" rx="5" fill="#e5484d"/></g>`;
  function light(mat, p = 0, o = {}) {
    const k = clamp((p - .1) / .5), through = mat === 'glass';
    const wall = `<rect x="640" y="70" width="90" height="360" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="5"/>`;
    const beam = k > 0 ? `<path d="M156 206 L ${f(156 + Math.min(k * 2, 1) * 224)} ${f(206 - Math.min(k * 2, 1) * 26)} L ${f(156 + Math.min(k * 2, 1) * 224)} ${f(294 + Math.min(k * 2, 1) * 26)} L 156 294Z" fill="#ffe27a" opacity=".65"/>` : '';
    const beam2 = through && k > .5 ? `<path d="M416 180 L ${f(416 + (k - .5) * 2 * 224)} ${f(180 - (k - .5) * 2 * 24)} L ${f(416 + (k - .5) * 2 * 224)} ${f(320 + (k - .5) * 2 * 24)} L 416 320Z" fill="#ffe27a" opacity=".55"/><ellipse cx="660" cy="250" rx="22" ry="${f((k - .5) * 2 * 100)}" fill="#ffd83d" opacity=".9"/>` : '';
    const plate = shape('M380 130 H 416 Q 424 130 424 138 V 382 Q 424 390 416 390 H 380 Q 372 390 372 382 V 138 Q 372 130 380 130Z', mat);
    return svg(`${sky('#dbe4f0')}${wall}${beam}${plate}${beam2}${torch()}${chip(400, 52, `${MAT[mat].n}판에 빛 비추기`, 36)}${p >= 1 ? chip(400, 466, through ? '빛이 통과해 벽이 밝아요' : '빛이 통과하지 못해요', 36, through ? '#047857' : '#b45309') : ''}`, p >= 1 ? `${MAT[mat].n}: 빛이 ${through ? '통과해요' : '통과하지 못해요'}` : `${MAT[mat].n}판과 손전등`, o.cls || '');
  }
  /* ---------- 물 붓기 ---------- */
  const drop = (x, y, s = 1) => `<path d="M${f(x)} ${f(y - 14 * s)} C ${f(x + 10 * s)} ${f(y)} ${f(x + 11 * s)} ${f(y + 9 * s)} ${f(x)} ${f(y + 10 * s)} C ${f(x - 11 * s)} ${f(y + 9 * s)} ${f(x - 10 * s)} ${f(y)} ${f(x)} ${f(y - 14 * s)}Z" fill="#3b9fd0"/>`;
  function pour(mat, p = 0, o = {}) {
    const k = clamp((p - .15) / .7), soak = mat === 'cloth';
    const jug = p > .02 && p < .85 ? `<g transform="translate(250 176) rotate(${f(Math.min(p * 4, 1) * 42)})" ${RJ}><path d="M-50 -46 H 44 L 62 -60 L 50 -34 L 40 50 H -40Z" fill="#cfeefc" stroke="#3f7fa8" stroke-width="5"/><path d="M-50 -30 C -84 -26 -84 20 -42 22" fill="none" stroke="#3f7fa8" stroke-width="9"/></g>` : '';
    const stream = p > .1 && p < .8 ? [0, 1, 2, 3, 4].map(i => { const t = (p * 7 + i / 5) % 1; return drop(330 + t * 70, 205 + t * t * 135, .9); }).join('') : '';
    const sheet = `<g transform="translate(400 350)">${shape('M-190 -28 L 170 -36 L 200 30 L -170 36Z', mat)}</g>`;
    const wet = k <= 0 ? '' : soak ? `<ellipse cx="404" cy="350" rx="${f(150 * k)}" ry="${f(26 * k)}" fill="#3b2b86" opacity=".55"/>` : `<path d="M${f(404 - 110 * k)} 350 C ${f(404 - 100 * k)} ${f(350 - 36 * k)} ${f(404 + 90 * k)} ${f(350 - 40 * k)} ${f(404 + 112 * k)} ${f(350 - 4 * k)} C ${f(404 + 100 * k)} ${f(350 + 24 * k)} ${f(404 - 90 * k)} ${f(350 + 26 * k)} ${f(404 - 110 * k)} 350Z" fill="#7cc4ec" opacity=".85" stroke="#3b9fd0" stroke-width="3"/><path d="M${f(404 - 60 * k)} ${f(350 - 14 * k)} q ${f(30 * k)} ${f(-9 * k)} ${f(64 * k)} 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
    return svg(`${sky('#fff7ea')}${table(400)}${sheet}${wet}${jug}${stream}${chip(400, 52, `${MAT[mat].n}에 물 붓기`, 36)}${p >= 1 ? chip(400, 470, soak ? '물이 스며들어 젖었어요' : '물이 스며들지 않고 고여요', 36, soak ? '#4c1d95' : '#047857') : ''}`, p >= 1 ? `${MAT[mat].n}: 물이 ${soak ? '스며들어요' : '스며들지 않아요'}` : `${MAT[mat].n}과 물병`, o.cls || '');
  }
  /* ---------- 견주는 그림 ---------- */
  const pairArt = (a, b, ta, tb) => svg(`${sky()}${panel(16, 30, 376, 440)}${panel(408, 30, 376, 440)}${a}${b}${chip(204, 430, ta, 36)}${chip(596, 430, tb, 36)}`, `${ta}과 ${tb}`);
  const hookArt = () => { const house = (x, mat) => `${panel(x, 30, 376, 440)}<rect x="${x + 70}" y="90" width="236" height="230" rx="10" fill="#f3d9b1" stroke="#a9743f" stroke-width="6"/><g transform="translate(${x + 188} 205)">${shape('M-70 -70 H 70 V 70 H -70Z', mat)}<path d="M0 -70 V 70 M-70 0 H 70" stroke="#6b5139" stroke-width="7"/></g>`; return svg(`${sky()}${house(16, 'glass')}${house(408, 'wood')}${chip(204, 420, '유리로 만든 창', 34)}${chip(596, 420, '나무로 만든 창', 34)}`, '유리 창문과 나무 창문'); };
  const blocks = () => pairArt(obj('block', 'wood', 204, 300, 1.4), obj('ball', 'rubber', 596, 300, 1.4), '나무 블록', '고무공');
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const one = body => svg(`${sky()}${panel(170, 20, 460, 460)}${body}`, '물체');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>단단한</em> 물질은 <em>절대 휘어지지 않아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['플라스틱 자를 구부렸을 때를 떠올려 봐요.', '눌러도 안 눌리던 자가 어떻게 되었나요?'], why: '맞아요! 플라스틱 자는 <em>단단하지만 휘어져요</em>. 단단한 것과 휘어지는 것은 따로 살펴봐야 해요.', art: s => s ? bend(1) : talk('“단단한 것은', '절대 안 휘어져.”') },
    { q: '친구가 말해요. “<em>겉모습</em>만 보면 성질을 <em>모두</em> 알 수 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['눌러 보기, 빛 비추기, 물 붓기를 해 봤어요.', '보기만 해서는 휘어지는지 알 수 있나요?'], why: '맞아요! <em>눌러 보고, 구부려 보고, 빛을 비추고, 물을 부어</em> 봐야 성질을 알 수 있어요.', art: s => s ? pour('cloth', 1) : talk('“보기만 하면', '성질을 다 알아.”') },
  ];
  const Q_PRAC = [
    { q: '밖이 잘 보이는 <em>창문</em>을 만들기에 알맞은 물질은?', opts: ['유리', '나무', '섬유(천)'], ans: '유리', hints: ['빛이 통과해야 밖이 보여요.', '빛 비추기 실험을 떠올려 봐요.'], why: '맞아요! <em>유리</em>는 빛이 통과해서 밖이 잘 보여요.', art: s => s ? light('glass', 1) : hookArt() },
    { q: '손으로 눌렀을 때 <em>말랑하게 눌리는</em> 물질은?', opts: ['고무', '금속', '유리'], ans: '고무', hints: ['눌러 보기 실험을 떠올려 봐요.', '공이나 지우개에 쓰는 물질이에요.'], why: '맞아요! <em>고무</em>는 누르면 눌렸다가 다시 돌아와요.', art: s => s ? press('rubber', 1) : blocks() },
    { q: '<em>물이 스며드는</em> 물질은?', opts: ['섬유(천)', '유리', '금속'], ans: '섬유(천)', hints: ['물 붓기 실험을 떠올려 봐요.', '수건은 무엇으로 만들까요?'], why: '맞아요! <em>섬유(천)</em>는 물이 스며들어요. 그래서 수건으로 써요.', art: s => s ? pour('cloth', 1) : pairArt(obj('shirt', 'cloth', 204, 320, 1.4), obj('cup', 'glass', 596, 320, 1.6), '옷', '유리컵') },
    { q: '<em>나무</em>와 <em>금속</em>의 같은 점은?', opts: ['눌러도 단단해요', '빛이 통과해요', '물에 녹아요'], ans: '눌러도 단단해요', hints: ['둘 다 눌러 본다고 생각해 봐요.', '고무처럼 말랑한가요?'], why: '맞아요! 나무와 금속은 모두 <em>단단해요</em>.', art: () => pairArt(obj('chair', 'wood', 204, 340, 1.4), obj('nail', 'metal', 596, 340, 1.5), '나무', '금속') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['물질은 모두 성질이 같아요', '물질마다 성질이 달라요', '색깔만 다르고 나머지는 같아요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'pw', btn: '🪵 나무 누르기', q: '<em>나무</em> 덩어리를 꾹 누르면 어떻게 될까요?', picks: [['H', '그대로예요'], ['S', '눌려요']], whys: ['의자처럼 튼튼해서', '세게 누르면 눌릴 것 같아서', '무거워 보여서', '그냥 그럴 것 같아서'], go: '👇 누르기', ans: ['H'], ms: 2400, play: p => press('wood', p), result: { name: '나무 누르기', what: '단단해서 그대로예요', note: '모양이 안 변했어요' } },
    { k: 'pr', btn: '🔴 고무 누르기', q: '<em>고무</em> 덩어리를 꾹 누르면?', picks: [['H', '그대로예요'], ['S', '눌려요']], whys: ['공처럼 말랑해서', '덩어리라 튼튼해서', '두꺼워 보여서', '그냥 그럴 것 같아서'], go: '👇 누르기', ans: ['S'], ms: 2400, play: p => press('rubber', p), result: { name: '고무 누르기', what: '말랑하게 눌렸어요', note: '힘을 빼면 다시 돌아와요' } },
  ];
  const HARD = [
    { k: 'bend', btn: '📏 단단한 자 구부리기', q: '플라스틱 <em>자</em>는 눌러도 안 눌리는 <em>단단한</em> 물체예요. 두 손으로 구부리면?', picks: [['N', '안 휘어져요'], ['B', '휘어져요'], ['C', '바로 부러져요']], whys: ['단단하니까', '얇아서 휠 것 같아서', '딱딱한 것은 부러져서', '그냥 그럴 것 같아서'], go: '🤲 살살 구부리기', ans: ['B'], ms: 2800, play: p => bend(p), result: { name: '플라스틱 자', what: '단단한데도 휘어졌어요', note: '단단함과 휘어짐은 달라요' } },
  ];
  const LAB = [
    { k: 'lg', btn: '🔦 유리에 빛', q: '<em>유리</em>판에 손전등을 비추면 뒤의 벽은?', picks: [['Y', '밝아져요'], ['N', '어두워요']], whys: ['유리창으로 밖이 보여서', '유리가 딱딱해서', '판이 막고 있어서', '그냥 그럴 것 같아서'], go: '🔦 비추기', ans: ['Y'], ms: 2600, play: p => light('glass', p), result: { name: '유리와 빛', what: '빛이 통과했어요', note: '벽이 밝아졌어요' } },
    { k: 'lw', btn: '🔦 나무에 빛', q: '<em>나무</em>판에 비추면 뒤의 벽은?', picks: [['Y', '밝아져요'], ['N', '어두워요']], whys: ['나무 문 뒤는 안 보여서', '빛이 세면 지나갈 것 같아서', '얇은 판이라서', '그냥 그럴 것 같아서'], go: '🔦 비추기', ans: ['N'], ms: 2600, play: p => light('wood', p), result: { name: '나무와 빛', what: '빛이 통과하지 못했어요', note: '벽이 그대로예요' } },
    { k: 'wc', btn: '💧 천에 물', q: '<em>섬유(천)</em>에 물을 부으면?', picks: [['S', '스며들어요'], ['T', '위에 고여요']], whys: ['수건이 물을 닦아서', '천이 촘촘해 보여서', '물은 늘 고여서', '그냥 그럴 것 같아서'], go: '💧 붓기', ans: ['S'], ms: 2800, play: p => pour('cloth', p), result: { name: '천과 물', what: '물이 스며들었어요', note: '젖어서 색이 짙어졌어요' } },
    { k: 'wp', btn: '💧 플라스틱에 물', q: '<em>플라스틱</em>판에 물을 부으면?', picks: [['S', '스며들어요'], ['T', '위에 고여요']], whys: ['컵에 물이 담겨서', '오래 두면 스며들어서', '매끈해 보여서', '그냥 그럴 것 같아서'], go: '💧 붓기', ans: ['T'], ms: 2800, play: p => pour('plastic', p), result: { name: '플라스틱과 물', what: '스며들지 않고 고였어요', note: '겉에 물이 남아 있어요' } },
  ];
  const THUMB = { pw: () => press('wood', 1, { cls: 'thumb' }), pr: () => press('rubber', 1, { cls: 'thumb' }), bend: () => bend(1, { cls: 'thumb' }), lg: () => light('glass', 1, { cls: 'thumb' }), lw: () => light('wood', 1, { cls: 'thumb' }), wc: () => pour('cloth', 1, { cls: 'thumb' }), wp: () => pour('plastic', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  // 금속의 광택과 나무의 무늬
  const looks = () => svg(`${sky()}<g stroke-linejoin="round"><rect x="90" y="110" width="620" height="90" rx="20" fill="#aab4c2" stroke="#5b6778" stroke-width="6"/><path d="M112 134H688" stroke="#fff" stroke-width="14" stroke-linecap="round"/><path d="M112 178H688" stroke="#7d8899" stroke-width="10" stroke-linecap="round"/><path d="M590 82 l10 26 26 10 -26 10 -10 26 -10 -26 -26 -10 26 -10z" fill="#fff" stroke="#f59e0b" stroke-width="4"/><rect x="90" y="300" width="620" height="90" rx="20" fill="#d99a5b" stroke="#8a5a2b" stroke-width="6"/><path d="M110 322 q90 -18 180 0 t180 -4 t220 6 M110 346 q80 14 150 0 q30 -26 66 0 q-34 26 -66 0 M340 350 q100 -16 200 2 t150 -4 M110 370 q120 -12 240 0 t340 -6" fill="none" stroke="#9a6231" stroke-width="5" stroke-linecap="round"/></g><text x="400" y="250" font-size="40" text-anchor="middle" fill="#1d3b57">금속: 광택</text><text x="400" y="448" font-size="40" text-anchor="middle" fill="#1d3b57">나무: 무늬</text>`, '광택이 있는 금속 막대와 무늬가 있는 나무 막대');
  window.SROOM.add({
    id: 's3202',
    labStep: 4,
    reviewLabel: '🔍 빛과 물 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 창문을 <em>나무</em>로 만들면 어떨까? 왜 창문은 보통 <em>유리</em>로 만들까?`, sub: (S.best && S.best.s3201) ? '물체를 만드는 재료가 물질이었지? 물질마다 무엇이 다른지 알아봐요!' : '물질마다 무엇이 다른지 직접 해 봐요!' }),
      S_.first({ art: hookArt, q: '유리, 나무, 고무 같은 <em>물질</em>은 무엇이 다를까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 손쉬운 방법! <em>눌러</em> 봐요. 둘 다 해 봐요.',
        art: () => press('wood', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('눌러 보니 나무는 단단하고, 고무는 말랑했어요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 “단단하다 / 말랑하다”만 알면 충분할까요?',
        art: () => bend(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '빛과 물도 시험하기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '플라스틱 자를 보면 알 수 있는 것은?', opts: ['단단해도 휘어질 수 있어요', '단단하면 절대 안 휘어져요', '플라스틱은 말랑해요'], ans: '단단해도 휘어질 수 있어요', hints: ['눌렀을 때와 구부렸을 때를 따로 생각해요.', '자는 부러지지 않고 어떻게 되었나요?'], why: '맞아요! <em>단단함</em>만으로는 다 설명할 수 없어요. <em>휘어지는 정도</em>처럼 여러 성질을 살펴봐야 해요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '이번에는 <em>빛</em>과 <em>물</em>이에요. 네 가지를 모두 해 봐요.',
        art: () => light('glass', 0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('rain', { q: '비를 막는 <em>우산 천</em>은 어떤 성질이어야 할까요?', opts: ['물이 스며들지 않아야 해요', '물이 잘 스며들어야 해요', '눌러서 부서져야 해요'], ans: '물이 스며들지 않아야 해요', hints: ['우산 아래 있는 사람은 젖지 않아야 해요.', '물 붓기 실험에서 고인 것과 스며든 것을 견줘요.'], why: '맞아요! 쓰임에 따라 알맞은 <em>성질</em>의 물질을 골라요. 우산 천은 물이 스며들지 않게 만든 천이에요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '물질마다 <em>단단한 정도</em>가 달라요. 나무와 금속은 단단하고, 고무는 말랑해요.',
          '<em>휘어지는 정도</em>도 달라요. 단단한 플라스틱도 휘어질 수 있어요.',
          '<em>빛이 통과</em>하는 물질이 있어요. 유리와 투명한 플라스틱은 빛이 지나가요.',
          '<em>물이 스며드는</em> 물질도 있어요. 천과 종이는 젖고, 유리와 금속은 젖어 들지 않아요.',
          '겉모습도 달라요. 금속은 <em>광택</em>이 있고, 나무는 <em>무늬</em>가 있고, 유리는 <em>투명</em>해요.',
        ],
        art: i => [press('rubber', 1), bend(1), light('glass', 1), pour('cloth', 1), looks()][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '창문을 <em>유리</em>로 만드는 까닭을 <em>내 말로</em> 설명해 봐요. 나무로 만들면 어떻게 될까요?',
        wonders: ['투명한데 안 깨지는 물질도 있을까?', '고무는 왜 다시 돌아올까?', '종이는 왜 물에 약할까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 직접 해 보며 물질의 성질을 비교했어요!`,
    qNames: { tq: '단단해도 휘어짐', rain: '우산 천', m0: '단단하면 안 휜다?', m1: '겉만 보면 다 안다?', p0: '창문 물질', p1: '눌리는 물질', p2: '스며드는 물질', p3: '나무와 금속' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '집 안 물건을 눌러 보고, 손전등을 비춰 보며 성질 말하기', '“비 오는 날 신발은 어떤 성질의 물질이 좋을까?”'],
    limits: ['얇은 종이나 얇은 천은 빛이 조금 통과해요. 나무판은 두꺼운 판으로 그렸어요.', '같은 물질이라도 두께나 만든 방법에 따라 휘어지는 정도가 달라요.', '우산 천은 섬유에 물이 스며들지 않게 처리한 것이에요.'],
  });
  window.SROOM._art3202 = { press, bend, light, pour, hookArt, blocks };
})();
