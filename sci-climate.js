/* =========================================================
   과학 탑 4학년 2학기 「기후변화와 우리 생활」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 4-2 지도서(2022 개정) 4단원(296~351쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 지도서대로 온실 효과는 다루지 않음.
   s4241 [4과16-01] 기후변화 현상 (1~3차시)
   s4242 [4과16-01] 기후변화와 사람의 활동 (4차시)
   s4243 [4과16-02] 해수면이 높아지면 (5~6차시)
   s4244 [4과16-02] 생활과 환경의 변화 (7차시)
   s4245 [4과16-03] 기후변화에 대응하기 (8~11차시)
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
  const nid = () => 'cl' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 34) => chip(400, 486, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${day()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (i * 61.803 + 17.3 * ((i * i) % 7)) % m;

  /* ---------- 공통 그림 ---------- */
  const sun = (x, y, r = 42) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fcc419"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${-r - 14} v-20" transform="rotate(${i * 45})" stroke="#f59f00" stroke-width="8" ${RJ}/>`).join('')}</g>`;
  const cloud = (x, y, s = 1, c = '#fff', e = '#b9d6ec') => `<path transform="translate(${f(x)} ${f(y)}) scale(${s})" d="M-70 24 C-96 24 -98 -14 -66 -18 C-66 -52 -22 -62 -4 -36 C14 -60 58 -48 56 -18 C92 -20 96 24 64 24Z" fill="${c}" stroke="${e}" stroke-width="4" ${RJ}/>`;
  const house = (x, y, w = 110, wall = '#fff3bf', roof = '#e8590c') => `<g ${RJ}><path d="M${x - w / 2} ${y - w * .62} H${x + w / 2} V${y} H${x - w / 2}Z" fill="${wall}" stroke="#8a6a45" stroke-width="5"/><path d="M${x - w / 2 - 14} ${y - w * .6} L${x} ${y - w * 1.08} L${x + w / 2 + 14} ${y - w * .6}Z" fill="${roof}" stroke="#7f2d0a" stroke-width="5"/><rect x="${x - w * .12}" y="${y - w * .32}" width="${w * .24}" height="${w * .32}" rx="4" fill="#a9855a"/><rect x="${x - w * .38}" y="${y - w * .46}" width="${w * .2}" height="${w * .2}" rx="3" fill="#a5d8ff" stroke="#4a8cb8" stroke-width="3"/><rect x="${x + w * .18}" y="${y - w * .46}" width="${w * .2}" height="${w * .2}" rx="3" fill="#a5d8ff" stroke="#4a8cb8" stroke-width="3"/></g>`;
  const car = (x, y, s = 1, col = '#4dabf7', edge = '#1864ab', plate = '#fff') => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-112 -32 C-112 -56 -98 -62 -74 -66 C-56 -100 -34 -114 6 -114 C46 -114 68 -98 84 -68 C106 -64 116 -54 116 -34 V-24 Q116 -16 106 -16 H-102 Q-112 -16 -112 -26Z" fill="${col}" stroke="${edge}" stroke-width="5"/><path d="M-60 -68 C-46 -94 -28 -104 -4 -104 V-68Z M8 -104 C40 -102 58 -90 70 -68 H8Z" fill="#e7f5ff" stroke="${edge}" stroke-width="4"/><rect x="86" y="-46" width="26" height="14" rx="3" fill="${plate}" stroke="#495057" stroke-width="3"/>${[-64, 66].map(d => `<circle cx="${d}" cy="-16" r="24" fill="#343a40"/><circle cx="${d}" cy="-16" r="9" fill="#ced4da"/>`).join('')}</g>`;
  const puff = (x, y, o = 1, s = 1) => o > .02 ? `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" opacity="${f(o)}" fill="#adb5bd"><circle cx="0" cy="0" r="14"/><circle cx="18" cy="-12" r="18"/><circle cx="42" cy="-18" r="14"/></g>` : '';
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-7 0 L-5 -46 H5 L7 0Z" fill="#8d5a2b"/><path d="M-40 -46 C-62 -56 -54 -92 -30 -90 C-36 -122 4 -138 18 -112 C44 -124 62 -90 42 -74 C62 -58 44 -38 22 -46 C8 -32 -22 -32 -40 -46Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5"/></g>`;
  const stump = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-16 0 L-12 -24 H12 L16 0Z" fill="#8d5a2b" stroke="#5c3a1a" stroke-width="3"/><ellipse cx="0" cy="-24" rx="12" ry="5" fill="#e8c393" stroke="#5c3a1a" stroke-width="3"/></g>`;
  const thermo = (x, y, v) => `<g ${RJ}><rect x="${x - 14}" y="${y - 190}" width="28" height="190" rx="14" fill="#fff" stroke="#495057" stroke-width="5"/><rect x="${x - 6}" y="${f(y - 20 - v * 150)}" width="12" height="${f(20 + v * 150)}" fill="#fa5252"/><circle cx="${x}" cy="${y + 10}" r="26" fill="#fa5252" stroke="#495057" stroke-width="5"/>${[40, 80, 120, 160].map(d => `<path d="M${x + 14} ${y - d} h14" stroke="#495057" stroke-width="4"/>`).join('')}</g>`;

  /* ---------- 날씨 장면 ---------- */
  function drought(t) {
    const col = t < .5 ? '#2f9e44' : '#7a5c12';
    return `${day('#fff4d6')}${sun(690, 80, 34 + t * 18)}<path d="M0 270 C200 250 560 292 800 262 V500 H0Z" fill="#e2c08c"/>${Array.from({ length: 14 }, (_, i) => { const x = 60 + (i % 7) * 112 + (i > 6 ? 40 : 0), y = i > 6 ? 440 : 350, d = t * 26; return `<g ${RJ} stroke="${col}" stroke-width="6" fill="none"><path d="M${x} ${y} Q${x - 4} ${y - 46} ${x - 22 - d} ${f(y - 62 + d * 1.6)}"/><path d="M${x} ${y} Q${x + 2} ${y - 56} ${x + d * .6} ${f(y - 72 + d * 1.6)}"/><path d="M${x} ${y} Q${x + 8} ${y - 40} ${x + 24 + d} ${f(y - 56 + d * 1.5)}"/></g>`; }).join('')}<g opacity="${f(t)}" fill="none" stroke="#7a5230" stroke-width="5" ${RJ}><path d="M20 390 L86 402 L112 382 L170 398 M112 382 L120 356 M250 470 L300 448 L362 468 L404 450 M300 448 L292 420 M430 382 L492 398 L524 378 M492 398 L502 428 M600 466 L650 446 L716 470 L780 452 M650 446 L664 418 M590 372 L640 394 L690 374"/></g>`;
  }
  function flood(t) {
    const w = 440 - t * 92;
    return `${day(t > .1 ? '#cfd8e3' : '#e3f2fd')}${cloud(120, 76, 1.1, '#adb5bd', '#868e96')}${cloud(690, 80, 1.05, '#adb5bd', '#868e96')}<path d="M0 420 H800 V500 H0Z" fill="#adb5bd"/><path d="M20 462 H90 M160 462 H230 M300 462 H370 M440 462 H510 M580 462 H650 M720 462 H790" stroke="#fff" stroke-width="8" ${RJ}/>${house(170, 420, 130)}${tree(720, 420, 1.1)}${car(470, 434, .9, '#ffd43b', '#a67c00')}${t > .02 ? `<path d="M0 ${f(w)} q50 -12 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#7ca9c9" fill-opacity=".72"/>` : ''}${Array.from({ length: 46 }, (_, i) => { const x = rnd(i * 5, 780) + 10, y = 130 + (rnd(i * 11, 260) + t * 300) % 260; return t > .05 ? `<path d="M${f(x)} ${f(y)} l-8 22" stroke="#4a8cb8" stroke-width="4" ${RJ}/>` : ''; }).join('')}`;
  }
  function heat(t) {
    return `${day(t > .1 ? '#ffe8cc' : '#e3f2fd')}${sun(660, 90, 38 + t * 26)}<path d="M0 420 H800 V500 H0Z" fill="#ced4da"/>${[[120, 250, '#d0bfff'], [260, 200, '#ffc9c9'], [400, 270, '#b2f2bb']].map(([x, h, c]) => `<g ${RJ}><rect x="${x - 54}" y="${420 - h}" width="108" height="${h}" rx="6" fill="${c}" stroke="#495057" stroke-width="5"/>${[0, 1, 2, 3].map(r => 420 - h + 26 + r * 50).filter(y => y < 390).map(y => `<rect x="${x - 34}" y="${y}" width="24" height="26" fill="#e7f5ff"/><rect x="${x + 10}" y="${y}" width="24" height="26" fill="#e7f5ff"/>`).join('')}</g>`).join('')}${thermo(560, 390, .35 + t * .6)}${t > .5 ? [200, 330, 640].map(x => `<path d="M${x} 448 q18 -14 36 0 t36 0" fill="none" stroke="#e8590c" stroke-width="7" ${RJ} opacity="${f(seg(t, .5, 1))}"/>`).join('') : ''}<g ${RJ} opacity="${f(seg(t, .4, .9))}"><path d="M704 420 V350 Q704 338 716 334 V316 H740 V334 Q752 338 752 350 V420Z" fill="#a5d8ff" stroke="#1971c2" stroke-width="5"/></g>`;
  }
  function snow(t) {
    return `${day(t > .05 ? '#dbe4ee' : '#e3f2fd')}<path d="M0 420 H800 V500 H0Z" fill="#adb5bd"/>${house(180, 420, 140, '#d0ebff', '#1c7ed6')}${tree(690, 420, 1.2)}${car(450, 434, 1, '#ff8787', '#c92a2a')}${t > .02 ? `<g fill="#fff" stroke="#bbd6ee" stroke-width="4" ${RJ}><path d="M0 ${f(440 - t * 44)} C120 ${f(424 - t * 56)} 260 ${f(452 - t * 46)} 400 ${f(436 - t * 40)} C540 ${f(420 - t * 46)} 660 ${f(448 - t * 54)} 800 ${f(432 - t * 44)} V500 H0Z"/><path d="M96 ${f(337)} L180 269 L264 337 L254 ${f(337 - t * 14)} L180 ${f(269 - t * 30)} L106 ${f(337 - t * 14)}Z"/><path d="M380 320 C394 ${f(320 - t * 36)} 500 ${f(320 - t * 40)} 520 320Z"/></g>` : ''}${Array.from({ length: 50 }, (_, i) => { const x = rnd(i * 7, 780) + 10, y = (rnd(i * 13, 400) + t * 320) % 400 + 10; return t > .02 ? `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#fff" stroke="#a5c8e8" stroke-width="2"/>` : ''; }).join('')}`;
  }
  // 북극곰 (왼쪽을 봄). (x, y)는 발바닥
  const bear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fffdf7" stroke="#8d99a6" stroke-width="5" ${RJ}><path d="M-74 -94 C-44 -112 -10 -102 20 -108 C68 -112 102 -84 100 -48 C100 -32 94 -22 92 -8 Q94 2 82 2 H58 C58 -12 56 -24 48 -34 C32 -26 8 -28 -8 -32 C-8 -22 -10 -10 -10 2 H-38 C-38 -14 -40 -26 -50 -36 C-60 -30 -62 -16 -64 2 H-92 C-94 -20 -96 -34 -88 -52 C-92 -66 -88 -84 -74 -94Z"/><path d="M-70 -92 C-88 -116 -112 -122 -130 -108 C-146 -100 -168 -90 -172 -80 C-174 -68 -156 -62 -138 -62 C-120 -50 -92 -52 -78 -62Z"/><path d="M-112 -116 C-112 -136 -90 -134 -92 -114" /><circle cx="-130" cy="-90" r="4.5" fill="#1d3b57" stroke="none"/><path d="M-172 -82 q-6 4 0 10 q8 0 8 -6z" fill="#1d3b57" stroke="none"/><path d="M-160 -68 q10 4 20 0" fill="none" stroke-width="3"/><path d="M-80 2 v-6 M-72 2 v-6 M70 2 v-6 M80 2 v-6 M-28 2 v-6 M-20 2 v-6" stroke-width="3"/></g>`;
  const floe = (cx, y, w) => `<g ${RJ}><path d="M${cx - w} ${y} C${cx - w * .6} ${y - 18} ${cx + w * .5} ${y - 14} ${cx + w} ${y} L${cx + w * .84} ${y + 26} L${cx + w * .5} ${y + 40} L${cx - w * .3} ${y + 34} L${cx - w * .82} ${y + 44}Z" fill="#e7f5ff" stroke="#74a9cf" stroke-width="5"/></g>`;
  const arctic = () => svg(`${day('#d9ecfb')}<path d="M0 370 q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#4c8fbf"/>${floe(400, 368, 150)}${floe(110, 408, 54)}${floe(690, 420, 66)}${bear(420, 362, 1.05)}<path d="M180 366 C260 340 560 340 630 368" fill="none" stroke="#74a9cf" stroke-width="5" stroke-dasharray="14 12"/>${chip(400, 90, '줄어드는 빙하 위의 북극곰', 42)}`, '작은 얼음 위의 북극곰');

  /* =========================================================
     s4241 기후변화 현상 [4과16-01]
     ========================================================= */
  if (has('s4241')) {
    const SC = { dry: [drought, '비가 오랫동안 안 와요', '가뭄', '논바닥이 갈라졌어요'], rain: [flood, '비가 아주 많이 와요', '홍수', '길과 집이 물에 잠겼어요'], hot: [heat, '영국 · 2022년 6월', '폭염', '아주 심한 더위가 왔어요'], snowy: [snow, '일본 · 2022년 12월', '폭설', '눈이 아주 많이 쌓였어요'] };
    const scene = (k, p) => { const [fn, title, name, what] = SC[k], t = ease(seg(p, .12, .9)); return svg(`${fn(t)}${chip(400, 50, title, 38)}${p >= 1 ? done_(`${name}: ${what}`) : ''}`, p >= 1 ? `${name} 장면` : title); };
    const world = () => svg(`${day()}${[['dry', 210, 130], ['rain', 590, 130], ['hot', 210, 360], ['snowy', 590, 360]].map(([k, x, y]) => `<g transform="translate(${x - 180} ${y - 108}) scale(.45)">${SC[k][0](1)}</g><rect x="${x - 180}" y="${y - 108}" width="360" height="225" rx="12" fill="none" stroke="#b9d6ec" stroke-width="4"/>${chip(x, y + 102, SC[k][2], 36)}`).join('')}`, '가뭄, 홍수, 폭염, 폭설');
    const weatherVs = () => svg(`${day()}<g ${RJ}><rect x="40" y="60" width="340" height="380" rx="24" fill="#fff" stroke="#74c0fc" stroke-width="6"/><rect x="420" y="60" width="340" height="380" rx="24" fill="#fff" stroke="#ffa94d" stroke-width="6"/></g>${chip(210, 126, '날씨', 52, '#1864ab')}${chip(590, 126, '기후', 52, '#c2410c')}${cloud(180, 236, .9)}${sun(270, 210, 28)}${chip(210, 340, '오늘, 내일처럼', 34)}${chip(210, 388, '짧은 동안', 34)}${[0, 1, 2, 3].map(i => `<rect x="${466 + i * 62}" y="190" width="46" height="90" rx="8" fill="${['#b2f2bb', '#ffa8a8', '#ffe066', '#a5d8ff'][i]}" stroke="#495057" stroke-width="3"/>`).join('')}${chip(590, 340, '오랜 기간의', 34)}${chip(590, 388, '평균 날씨', 34)}`, '날씨와 기후');
    const FIRST = ['예전보다 더 자주, 더 심해졌어요', '예전이랑 똑같아요', '우리나라만 달라졌어요', '아직 잘 모르겠어요'];
    const W1 = ['비가 안 오면 땅이 마르니까', '비가 한꺼번에 오면 물이 넘치니까', '뉴스에서 본 적이 있어서', G];
    const KR = [
      { k: 'dry', btn: '☀️ 비가 안 와요', q: '비가 <em>아주 오랫동안</em> 안 오면 논은 어떻게 될까요?', picks: [['D', '말라서 갈라져요'], ['F', '물에 잠겨요'], ['S', '그대로예요']], whys: W1, go: '⏳ 지켜보기', ans: ['D'], ms: 3800, play: p => scene('dry', p), result: { name: '가뭄', what: '논바닥이 갈라지고 벼가 말라요', note: '비가 너무 적게 와요' } },
      { k: 'rain', btn: '🌧️ 비가 쏟아져요', q: '비가 <em>아주 많이</em> 한꺼번에 오면 마을은 어떻게 될까요?', picks: [['D', '땅이 갈라져요'], ['F', '길이 물에 잠겨요'], ['S', '그대로예요']], whys: W1, go: '⏳ 지켜보기', ans: ['F'], ms: 3800, play: p => scene('rain', p), result: { name: '홍수', what: '길과 집이 물에 잠겨요', note: '비가 너무 많이 와요' } },
    ];
    const W2 = ['다른 나라에도 여름과 겨울이 있으니까', '기후변화는 지구 여기저기에서 생길 것 같아서', '뉴스에서 본 적이 있어서', G];
    const WD = [
      { k: 'hot', btn: '🇬🇧 영국', q: '2022년 여름, 영국에 <em>아주 심한 더위</em>가 왔어요. 무엇이라고 할까요?', picks: [['H', '폭염'], ['C', '한파'], ['S', '폭설']], whys: W2, go: '🔎 살펴보기', ans: ['H'], ms: 3600, play: p => scene('hot', p), result: { name: '영국', what: '폭염', note: '아주 심한 더위' } },
      { k: 'snowy', btn: '🇯🇵 일본', q: '2022년 겨울, 일본에 <em>눈이 아주 많이</em> 내렸어요. 무엇이라고 할까요?', picks: [['H', '폭염'], ['D', '가뭄'], ['S', '폭설']], whys: W2, go: '🔎 살펴보기', ans: ['S'], ms: 3600, play: p => scene('snowy', p), result: { name: '일본', what: '폭설', note: '아주 많은 눈' } },
    ];
    const card = i => i === 0 ? weatherVs() : i === 1 ? world() : i === 2 ? scene('rain', 1) : note(['우리나라에서도', '세계 여러 나라에서도', '더 자주 나타나요']);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>기후변화 현상</em>은 먼 나라에서만 생겨.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['우리나라의 가뭄과 홍수를 떠올려요.'], why: '맞아요! <em>우리나라에서도</em> 가뭄, 홍수, 폭염 같은 현상이 나타나요.', art: s => s ? world() : talk('“기후변화 현상은', '먼 나라 일이야.”') },
      { q: '친구가 말해요. “<em>오늘 비가 왔으니</em> 우리나라는 비가 많은 기후야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['기후는 얼마 동안의 날씨일까요?'], why: '맞아요! <em>기후</em>는 오랜 기간의 평균 날씨예요. 하루로는 알 수 없어요.', art: s => s ? weatherVs() : talk('“오늘 비 왔으니', '비 많은 기후야.”') },
    ];
    const Q_PRAC = [
      { q: '어떤 지역에서 <em>오랜 기간</em>에 걸쳐 나타나는 평균적인 날씨는?', opts: ['기후', '날씨', '계절'], ans: '기후', hints: ['하루하루의 것은 날씨예요.'], why: '맞아요! <em>기후</em>예요.', art: s => s ? weatherVs() : note(['오랜 기간의', '평균 날씨']) },
      { q: '<em>한파</em>는 어떤 현상일까요?', opts: ['아주 심한 추위', '아주 심한 더위', '비가 오래 안 오는 것'], ans: '아주 심한 추위', hints: ['“한”은 차다는 뜻이에요.'], why: '맞아요! 2022년 겨울 미국에서는 심한 <em>한파</em>가 있었어요.', art: () => svg(`${snow(1)}${chip(400, 60, '미국 · 2022년 12월', 38)}`, '추운 겨울 마을') },
      { q: '요즘 <em>기후변화 현상</em>은 예전과 비교하면?', opts: ['더 자주, 더 심하게 나타나요', '점점 사라지고 있어요', '똑같아요'], ans: '더 자주, 더 심하게 나타나요', hints: ['교과서의 여러 나라 사진을 떠올려요.'], why: '맞아요! <em>더 자주</em> 나타나고 있어요.', art: () => world() },
    ];
    window.SROOM.add({
      id: 's4241', labStep: 2, reviewLabel: '🔍 날씨 장면 다시 보기',
      steps: [
        S_.hook({ art: arctic, text: () => `${S.name}, 북극곰이 서 있는 <em>얼음이 줄고</em> 있어요. 지구에 무슨 일이 생기는 걸까?`, sub: '날씨와 기후를 살펴봐요!' }),
        S_.first({ art: arctic, q: '요즘 지구의 <em>날씨</em>는 예전과 비교해 어떨까요?', opts: FIRST }),
        S_.trials({ key: 'kr', head: '<em>우리나라</em>에서 생기는 일을 살펴봐요.', art: k => k ? scene(k, 0) : svg(`${day()}${house(250, 420, 150)}${tree(560, 420, 1.6)}<path d="M0 420 H800 V500 H0Z" fill="#8ccf7e"/>${sun(680, 80, 30)}${cloud(150, 80, .9)}`, '보통 날의 마을'), thumb: k => thumbOf(scene(k, 1)), cases: KR, after: conclude('가뭄, 홍수, 폭설, 폭염, 한파 같은 일이 우리나라에서도 예전보다 자주, 심하게 나타나요.') }),
        S_.trials({ key: 'wd', head: '<em>다른 나라</em>는 어떨까요?', art: k => scene(k || 'hot', 0), thumb: k => thumbOf(scene(k, 1)), cases: WD, after: conclude('세계 여러 나라에서도 기후변화 현상이 더 자주 나타나고 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>날씨</em>는 짧은 동안의 것이고, <em>기후</em>는 오랜 기간의 평균 날씨예요.', '기후가 오랜 시간에 걸쳐 변하는 것이 <em>기후변화</em>예요.', '오늘날은 기후변화가 <em>빨라져</em> 가뭄, 홍수, 폭염, 한파, 폭설이 더 심하고 잦아졌어요.', '우리나라뿐 아니라 <em>세계 여러 나라</em>에서 나타나요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => world(), opts: FIRST, q: '<em>기후변화 현상</em> 하나를 골라 설명해 봐요.', wonders: ['우리 동네 여름은 예전보다 더 더울까?', '북극곰은 어디로 갈까?', '눈이 많이 오면 왜 기후변화일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 기후변화 현상을 알아냈어요!`,
      qNames: { m0: '먼 나라 일', m1: '날씨와 기후', p0: '기후의 뜻', p1: '한파', p2: '요즘의 현상' },
      preds: predsOf([['kr', KR], ['wd', WD]]),
      talk: ['“할머니 어릴 적 여름은 어땠을까?” 함께 여쭤볼까?', '오늘 일기예보를 보고, 그건 날씨인지 기후인지 말해 볼까?'],
      limits: ['한 번의 폭우나 폭염만으로 기후변화라고 하지는 않아요. 오랜 기간 동안 더 잦아지고 심해지는지를 봐요.', '그림은 상황을 보여 주려고 새로 그린 것이에요. 실제 그 나라의 모습은 아니에요.'],
    });
  }

  /* =========================================================
     s4242 기후변화와 사람의 활동 [4과16-01]
     ========================================================= */
  if (has('s4242')) {
    // 같은 곳의 여름: t=0 골짜기 빙하가 물가까지, t=1 빙하가 산 위로 물러남
    const alaskaBody = t => {
      const y = lerp(404, 232, t), l = lerp(196, 386, t), r = lerp(612, 420, t);
      const edge = `M352 128 C380 112 424 118 452 132 C446 ${f(lerp(190, 160, t))} ${f(lerp(520, 450, t))} ${f(lerp(280, 180, t))} ${f(r)} ${f(y)} C${f(lerp(540, 418, t))} ${f(y + 14 + t * 16)} ${f(lerp(300, 386, t))} ${f(y + 14 + t * 16)} ${f(l)} ${f(y)} C${f(lerp(300, 386, t))} ${f(lerp(280, 190, t))} 366 ${f(lerp(190, 160, t))} 352 128Z`;
      return `${day('#d6ecfb')}<path d="M0 250 L110 116 L200 196 L330 72 L400 150 L476 78 L600 200 L706 112 L800 196 V420 H0Z" fill="#9aabc2"/><path d="M304 98 L330 72 L352 96 L338 92 L328 106 L318 94Z M452 104 L476 78 L500 104 L486 100 L474 110 L464 98Z" fill="#fff"/><path d="M340 132 C390 116 420 120 466 134 C500 240 600 330 660 420 H140 C220 330 300 240 340 132Z" fill="#a89a86"/><path d="${edge}" fill="#e3f4ff" stroke="#5aa9d6" stroke-width="5" ${RJ}/><g fill="none" stroke="#8fc8ea" stroke-width="5" ${RJ}><path d="M376 152 q24 10 50 0"/><path d="M${f(lerp(350, 374, t))} ${f(lerp(214, 172, t))} q${f(lerp(52, 24, t))} ${f(lerp(20, 8, t))} ${f(lerp(104, 48, t))} 0"/><path opacity="${f(1 - t)}" d="M${f(lerp(296, 368, t))} ${f(lerp(292, 192, t))} q108 34 216 0"/><path opacity="${f(1 - t)}" d="M244 362 q158 42 316 0 M250 404 l4 -24 M320 410 l2 -30 M404 414 v-32 M488 410 l-2 -30 M558 404 l-4 -24"/></g><path d="M0 182 C70 190 150 262 214 320 C250 356 250 390 262 420 H0Z M800 156 C720 178 650 256 592 318 C556 358 552 392 540 420 H800Z" fill="#71839e"/><path d="M0 396 H800 V500 H0Z" fill="#4c8fbf"/><g opacity="${f(t)}"><path d="M0 318 C90 330 170 372 270 396 C310 410 330 420 340 428 C220 432 90 440 0 458Z M800 306 C710 326 620 372 520 396 C490 408 470 420 462 428 C580 432 710 440 800 460Z" fill="#69b96a"/>${[[50, 366], [118, 392], [186, 408], [616, 404], [690, 388], [752, 368]].map(([x, yy]) => `<path d="M${x} ${yy} l14 -40 l14 40Z" fill="#2f7d4a"/>`).join('')}</g>`;
    };
    const alaska = (p, label = true) => { const t = ease(seg(p, .15, .9)); return svg(`${alaskaBody(t)}${label ? chip(400, 56, p >= .9 ? '오늘날의 여름' : p > .15 ? '시간이 흘러요' : '100년쯤 전의 여름', 40) : ''}${p >= 1 ? done_('빙하가 많이 줄었어요') : ''}`, p >= 1 ? '빙하가 줄고 풀이 난 오늘날의 모습' : '빙하가 덮인 옛날 여름'); };
    const hookArt = () => svg(`${day()}<g transform="translate(10 120) scale(.5)">${alaskaBody(0)}</g><rect x="10" y="120" width="400" height="250" fill="none" stroke="#495057" stroke-width="5"/><rect x="430" y="120" width="360" height="250" rx="6" fill="#fff" stroke="#495057" stroke-width="5" stroke-dasharray="14 10"/>${chip(610, 275, '?', 90, '#0b63c5')}${chip(210, 420, '100년쯤 전 여름', 34)}${chip(610, 420, '오늘날 여름', 34)}${chip(400, 74, '알래스카의 같은 곳', 40)}`, '빙하의 옛날 사진과 물음표');
    const boat = (x, y) => `<g ${RJ}><path d="M${x} ${y - 20} V${y - 170}" stroke="#8d5a2b" stroke-width="8"/><path d="M${x + 6} ${y - 166} C${x + 80} ${y - 130} ${x + 96} ${y - 80} ${x + 92} ${y - 40} H${x + 6}Z" fill="#fff4e6" stroke="#d9480f" stroke-width="5"/><path d="M${x - 92} ${y - 24} H${x + 104} C${x + 90} ${y + 16} ${x + 60} ${y + 22} ${x + 30} ${y + 22} H${x - 36} C${x - 66} ${y + 22} ${x - 82} ${y} ${x - 92} ${y - 24}Z" fill="#b07a45" stroke="#6f4518" stroke-width="5"/></g>`;
    const prints = () => [0, 1, 2, 3, 4, 5].map(i => `<path transform="translate(${60 + i * 56} ${i % 2 ? 438 : 466}) rotate(84)" d="M-9 14 C-16 -4 -10 -22 2 -22 C14 -22 15 -4 10 6 C8 12 10 18 4 24 C-2 28 -8 22 -9 14Z" fill="#8d6b47"/>`).join('');
    const plane = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-120 8 C-118 -14 -90 -20 -60 -20 H70 C90 -22 106 -30 118 -62 H136 L128 -8 C130 4 120 14 96 16 H-86 C-106 16 -118 14 -120 8Z" fill="#f8f9fa" stroke="#364fc7" stroke-width="5"/><path d="M-20 0 L34 62 H62 L30 0Z" fill="#91a7ff" stroke="#364fc7" stroke-width="5"/>${[-84, -56, -28, 0, 28, 56].map(d => `<circle cx="${d}" cy="-6" r="6" fill="#a5d8ff" stroke="#364fc7" stroke-width="3"/>`).join('')}</g>`;
    const ship = (x, y) => `<g ${RJ}><rect x="${x - 70}" y="${y - 82}" width="130" height="46" rx="8" fill="#fff" stroke="#495057" stroke-width="5"/><rect x="${x + 10}" y="${y - 116}" width="30" height="34" fill="#e03131" stroke="#7f1d1d" stroke-width="4"/><path d="M${x - 108} ${y - 36} H${x + 112} L${x + 84} ${y + 16} H${x - 82}Z" fill="#495057" stroke="#212529" stroke-width="5"/>${[-44, -8, 28].map(d => `<circle cx="${x + d}" cy="${y - 59}" r="9" fill="#a5d8ff"/>`).join('')}</g>`;
    const waves = y => `<path d="M0 ${y} q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#74b9e8"/>`;
    const oldMove = () => `${day('#f4ecd8')}${boat(590, 372)}<path d="M400 380 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 V420 H400Z" fill="#74b9e8"/><path d="M0 418 C200 396 340 430 800 416 V500 H0Z" fill="#d8b98f"/>${prints()}${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${430 + i * 68} ${i % 2 ? 446 : 470}) rotate(86)" d="M-12 14 C-22 -8 -12 -20 0 -20 C12 -20 22 -8 12 14" fill="none" stroke="#8d6b47" stroke-width="8" ${RJ}/>`).join('')}${cloud(150, 110, 1.3)}${chip(220, 250, '걷기 · 말 타기', 36)}${chip(600, 160, '바람의 힘', 36)}`;
    const newMove = () => `${day()}${plane(330, 130)}${waves(370)}${ship(620, 366)}<path d="M0 420 H470 V500 H0Z" fill="#adb5bd"/>${car(190, 434, 1)}${puff(36, 410, .9)}${puff(764, 240, .8)}${chip(570, 130, '비행기', 34)}${chip(190, 280, '자동차', 34)}${chip(620, 206, '배', 34)}${chip(330, 486, '석유 · 천연가스를 써요', 34, '#c2410c')}`;
    const fire = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M0 0 C-36 -10 -34 -50 -14 -70 C-14 -46 -4 -44 0 -40 C-4 -70 8 -86 20 -98 C18 -70 44 -56 36 -26 C34 -10 20 -2 0 0Z" fill="#ff922b" stroke="#e8590c" stroke-width="4"/><path d="M2 -4 C-12 -10 -10 -28 4 -44 C16 -28 18 -10 2 -4Z" fill="#ffe066"/></g>`;
    const wheel = (x, y, r) => `<g ${RJ} stroke="#6f4518" stroke-width="7" fill="none"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * .24}" fill="#b07a45"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${x} ${y - r * .24} V${y - r - 14}" transform="rotate(${i * 45} ${x} ${y})"/>`).join('')}</g>`;
    const mill = (x, y) => `<g ${RJ}><path d="M${x - 42} ${y} L${x - 26} ${y - 170} H${x + 26} L${x + 42} ${y}Z" fill="#fff4e6" stroke="#8a6a45" stroke-width="5"/>${[45, 135, 225, 315].map(a => `<g transform="rotate(${a} ${x} ${y - 170})"><path d="M${x} ${y - 170} h104" stroke="#6f4518" stroke-width="7"/><rect x="${x + 34}" y="${y - 170}" width="70" height="30" rx="4" fill="#ffe8a1" stroke="#8a6a45" stroke-width="4"/></g>`).join('')}<circle cx="${x}" cy="${y - 170}" r="12" fill="#6f4518"/></g>`;
    const oldEnergy = () => `${day('#f4ecd8')}<path d="M0 418 H800 V500 H0Z" fill="#d8b98f"/><g ${RJ}><path d="M50 418 V330 Q50 300 82 300 H214 Q246 300 246 330 V418Z" fill="#c9996b" stroke="#6f4518" stroke-width="5"/><path d="M104 418 V370 Q148 330 192 370 V418Z" fill="#3b2a1a"/><path d="M112 412 L186 396 M112 396 L186 412" stroke="#8d5a2b" stroke-width="12"/></g>${fire(148, 396, .62)}<path d="M320 400 q30 -10 60 0 t60 0 t60 0 V418 H320Z" fill="#74b9e8"/>${wheel(410, 336, 68)}${mill(650, 418)}${chip(148, 244, '나무 태우기', 34)}${chip(410, 220, '물의 힘', 34)}${chip(650, 80, '바람의 힘', 34)}`;
    const plant = (x, y, o = 1) => `<g ${RJ}><path d="M${x - 130} ${y} V${y - 100} L${x - 66} ${y - 136} V${y - 100} L${x} ${y - 136} V${y - 100} H${x + 130} V${y}Z" fill="#ced4da" stroke="#495057" stroke-width="5"/><path d="M${x + 50} ${y - 100} V${y - 214} H${x + 80} V${y - 100} M${x + 96} ${y - 100} V${y - 190} H${x + 122} V${y - 100}" fill="#adb5bd" stroke="#495057" stroke-width="5"/>${[-100, -52, -4, 44].map(d => `<rect x="${x + d}" y="${y - 66}" width="30" height="30" fill="#ffe066" stroke="#495057" stroke-width="3"/>`).join('')}</g>${puff(x + 66, y - 232, o)}${puff(x + 110, y - 208, o * .8, .8)}`;
    const newEnergy = () => `${day()}<path d="M0 418 H800 V500 H0Z" fill="#ced4da"/>${plant(170, 418)}<g ${RJ}><rect x="370" y="340" width="190" height="78" rx="12" fill="#495057"/><path d="M400 340 H530" stroke="#212529" stroke-width="12"/><path d="M416 336 c-8 -16 6 -22 8 -34 c10 12 14 24 4 34z M460 336 c-10 -20 6 -28 8 -44 c12 16 18 30 4 44z M504 336 c-8 -16 6 -22 8 -34 c10 12 14 24 4 34z" fill="#74c0fc" stroke="#1971c2" stroke-width="4"/><rect x="620" y="262" width="100" height="156" rx="14" fill="#ff8787" stroke="#c92a2a" stroke-width="5"/><rect x="638" y="282" width="64" height="46" rx="8" fill="#e7f5ff"/><path d="M720 300 q40 6 30 60 q-4 30 -24 24" fill="none" stroke="#495057" stroke-width="9"/></g>${chip(170, 130, '석탄으로 전기', 34)}${chip(465, 250, '천연가스로 요리', 32)}${chip(672, 232, '석유', 34)}`;
    function move(k, p) {
      const t = ease(seg(p, .2, .8)), [a, b] = k === 'ride' ? [oldMove, newMove] : [oldEnergy, newEnergy];
      // 옛 그림이 다 흐려진 뒤에 새 그림이 나와서 글자가 겹치지 않게
      const fade = t < .5 ? t * 2 : (1 - t) * 2;
      return svg(`${t < .5 ? a() : b()}<rect width="800" height="500" fill="#f6f7f9" opacity="${f(fade)}"/>${chip(400, 52, t >= .5 ? '오늘날' : '옛날', 40, t >= .5 ? '#c2410c' : '#6f4518')}`, t >= .5 ? '오늘날의 모습' : '옛날의 모습');
    }
    function cut(p) {
      const t = ease(seg(p, .15, .85));
      return svg(`${day(t > .5 ? '#ffe8cc' : '#e3f2fd')}${sun(90, 90, 34)}<path d="M0 390 C200 360 420 410 800 372 V500 H0Z" fill="#8ccf7e"/>${[60, 150, 240, 330].map(x => `<g opacity="${f(1 - seg(t, .1, .6))}">${tree(x, 410, 1.25)}</g><g opacity="${f(seg(t, .1, .6))}">${stump(x, 412, 1.3)}</g>`).join('')}<g opacity="${f(t)}">${plant(530, 392)}${car(440, 470, .7)}${puff(330, 456, .8, .8)}</g>${thermo(740, 330, .3 + t * .6)}${p >= 1 ? done_('지구의 온도가 점점 높아져요') : ''}`, p >= 1 ? '나무가 베어지고 온도가 오른 모습' : '나무가 많은 숲');
    }
    const FIRST = ['사람들이 사는 방식과 관련 있어요', '사람과는 아무 상관 없어요', '알래스카에서만 생기는 일이에요', '아직 잘 모르겠어요'];
    const MW = ['요즘 내가 타는 것을 떠올려서', '기계가 많이 생겨서', '옛날이야기에서 봐서', G];
    const MOVE = [
      { k: 'ride', btn: '🚗 타는 것', q: '옛날에는 걷거나 동물·바람의 힘을 썼어요. <em>오늘날</em>은 주로 무엇으로 움직일까요?', picks: [['O', '석유·천연가스'], ['H', '말의 힘'], ['W', '바람만']], whys: MW, go: '⏩ 시간 보내기', ans: ['O'], ms: 3800, play: p => move('ride', p), result: { name: '타는 것', what: '석유·천연가스로 움직여요', note: '자동차, 비행기, 배' } },
      { k: 'energy', btn: '🔥 쓰는 에너지', q: '옛날에는 나무를 태우고 물·바람의 힘을 썼어요. <em>오늘날</em>은?', picks: [['W', '나무만 태워요'], ['O', '석유·석탄·천연가스'], ['N', '에너지를 안 써요']], whys: MW, go: '⏩ 시간 보내기', ans: ['O'], ms: 3800, play: p => move('energy', p), result: { name: '쓰는 에너지', what: '석유·석탄·천연가스를 많이 써요', note: '전기, 요리, 난방' } },
    ];
    const TW = ['오늘날 석유·석탄을 많이 쓰니까', '여름이 더 더워진 것 같아서', '얼음은 원래 그대로일 것 같아서', G];
    const CHANGE = [
      { k: 'ice', btn: '🏔️ 빙하', q: '사람들이 석유·석탄·천연가스를 많이 쓰게 된 뒤, <em>알래스카의 빙하</em>는?', picks: [['U', '더 커졌어요'], ['S', '그대로예요'], ['D', '많이 줄었어요']], whys: TW, go: '⏩ 시간 보내기', ans: ['D'], ms: 4400, play: p => alaska(p), result: { name: '알래스카의 빙하', what: '많이 줄었어요', note: '지구가 따뜻해졌어요' } },
      { k: 'temp', btn: '🌳 숲과 온도', q: '숲을 없애고 석유·석탄·천연가스를 계속 쓰면 <em>지구의 온도</em>는?', picks: [['U', '점점 높아져요'], ['S', '그대로예요'], ['D', '점점 낮아져요']], whys: TW, go: '⏩ 시간 보내기', ans: ['U'], ms: 4200, play: p => cut(p), result: { name: '숲과 온도', what: '지구의 온도가 높아져요', note: '기후변화가 일어나요' } },
    ];
    const chain = () => svg(`${day('#fffdf3')}${[['석유·석탄·천연가스 사용, 숲 파괴', 90, '#ffe8cc', '#e8590c'], ['지구의 온도가 점점 높아짐', 250, '#ffd8d8', '#e03131'], ['기후변화', 410, '#d0ebff', '#1971c2']].map(([t, y, c, e]) => `<rect x="90" y="${y - 50}" width="620" height="90" rx="26" fill="${c}" stroke="${e}" stroke-width="6"/>${chip(400, y + 8, t, 38)}`).join('')}${[132, 292].map(y => `<path d="M400 ${y} V${y + 56}" stroke="#495057" stroke-width="12" ${RJ}/><path d="M376 ${y + 44} L400 ${y + 70} L424 ${y + 44}Z" fill="#495057"/>`).join('')}`, '사람의 활동에서 기후변화까지');
    const card = i => i === 0 ? move('ride', 1) : i === 1 ? move('energy', 1) : i === 2 ? cut(1) : chain();
    const Q_MYTH = [
      { q: '친구가 말해요. “기후변화는 <em>사람이 사는 것과 아무 상관 없어</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['옛날과 오늘날, 무엇이 달라졌나요?'], why: '맞아요! 기후변화는 <em>사람의 활동</em>과 깊은 관련이 있어요.', art: s => s ? chain() : talk('“기후변화는', '사람과 상관없어.”') },
      { q: '친구가 말해요. “빙하가 줄었으니 기후변화는 <em>알래스카에서만</em> 생겨.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['우리나라의 가뭄과 홍수도 떠올려요.'], why: '맞아요! 지구 <em>여러 곳</em>에서 함께 일어나요.', art: s => s ? svg(`${heat(1)}${chip(400, 56, '다른 곳도 뜨거워지고 있어요', 36)}`, '더운 도시') : talk('“그건 알래스카만의', '일이야.”') },
    ];
    const Q_PRAC = [
      { q: '다음 중 <em>석유·석탄·천연가스를 쓰지 않는</em> 것은?', opts: ['바람으로 가는 돛단배', '휘발유 자동차', '천연가스로 만드는 전기'], ans: '바람으로 가는 돛단배', hints: ['무엇의 힘으로 움직이나요?'], why: '맞아요! 돛단배는 <em>바람의 힘</em>으로 가요.', art: s => s ? oldScene() : note(['석유·석탄·천연가스를', '안 쓰는 것은?']) },
      { q: '알래스카의 빙하가 <em>줄어든 까닭</em>으로 알맞은 것은?', opts: ['지구의 온도가 높아져서', '사람들이 얼음을 가져가서', '바람이 세게 불어서'], ans: '지구의 온도가 높아져서', hints: ['얼음은 따뜻해지면 어떻게 되나요?'], why: '맞아요! 따뜻해지면 얼음이 <em>녹아요</em>.', art: s => s ? alaska(1) : alaska(0, false) },
      { q: '지구의 온도가 높아지는 데 <em>영향을 주는</em> 일은?', opts: ['나무를 마구 베어 내기', '숲 만들기', '가까운 곳 걸어가기'], ans: '나무를 마구 베어 내기', hints: ['숲은 어떻게 되었나요?'], why: '맞아요! <em>숲 파괴</em>도 영향을 줘요.', art: s => s ? cut(1) : cut(0) },
    ];
    function oldScene() { return svg(oldMove(), '바람으로 가는 돛단배'); }
    window.SROOM.add({
      id: 's4242', labStep: 2, reviewLabel: '🔍 옛날과 오늘날 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 100년쯤 전 알래스카는 여름에도 <em>빙하</em>가 가득했어요. 지금은 어떨까?`, sub: '그동안 사람들의 생활도 살펴봐요!' }),
        S_.first({ art: hookArt, q: '<em>기후변화</em>는 사람과 관련이 있을까요?', opts: FIRST }),
        S_.trials({ key: 'move', head: '<em>옛날과 오늘날</em> 생활은 어떻게 다를까요?', art: k => move(k || 'ride', 0), thumb: k => thumbOf(move(k, 1)), cases: MOVE, after: conclude('오늘날 사람들은 편리하게 살려고 석유, 석탄, 천연가스를 많이 써요.') }),
        S_.trials({ key: 'change', head: '그동안 <em>자연</em>은 어떻게 되었을까요?', art: k => k === 'temp' ? cut(0) : alaska(0), thumb: k => thumbOf(k === 'temp' ? cut(1) : alaska(1)), cases: CHANGE, after: conclude('석유·석탄·천연가스를 많이 쓰고 숲을 없애면서 지구가 따뜻해졌어요. 기후변화는 사람의 활동과 깊은 관련이 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['오늘날 <em>타는 것</em>은 석유와 천연가스를 많이 써요.', '전기와 요리, 난방에도 <em>석유·석탄·천연가스</em>를 써요.', '이런 물질을 쓰고 <em>숲을 파괴</em>하면 지구의 온도가 높아져요.', '그래서 <em>기후변화는 사람의 활동</em>과 깊은 관련이 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => chain(), opts: FIRST, q: '<em>사람의 활동</em>이 기후변화와 어떻게 이어지는지 말해 봐요.', wonders: ['전기가 갑자기 없으면 어떻게 살까?', '옛날 사람은 어떻게 여행했을까?', '빙하가 다 녹을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 기후변화와 사람의 관계를 알아냈어요!`,
      qNames: { m0: '사람과 상관없다', m1: '알래스카만의 일', p0: '석유 없이 가는 것', p1: '빙하가 준 까닭', p2: '숲 베기' },
      preds: predsOf([['move', MOVE], ['change', CHANGE]]),
      talk: ['오늘 우리가 석유나 전기를 쓴 일을 세 가지 찾아볼까?', '“전기가 하루 없으면 무엇이 불편할까?”'],
      limits: ['지구의 기후는 아주 오래전에도 천천히 변해 왔어요. 오늘날은 사람의 활동 때문에 훨씬 빠르게 변해요.', '알래스카 그림은 지도서에 실린 옛날·오늘날 사진 이야기를 바탕으로 새로 그린 것이에요. 실제 지형과는 달라요.'],
    });
  }

  /* =========================================================
     s4243 해수면이 높아지면 [4과16-02]
     ========================================================= */
  if (has('s4243')) {
    // 바닷가 마을 모형: level = 바닷물 높이(y)
    const land = `M150 440 C230 424 300 402 372 388 C420 378 450 346 500 340 C560 334 590 300 620 276 C660 250 720 248 770 244 V440Z`;
    const town = (level, extra = '') => `<path d="${land}" fill="#d9a86c" stroke="#9a6b35" stroke-width="5" ${RJ}/>${car(408, 377, .42, '#ffd43b', '#a67c00')}${house(524, 337, 78)}${house(690, 249, 82, '#d0ebff', '#1c7ed6')}${tree(752, 247, .7)}${tree(588, 306, .6)}<path d="M30 ${f(level)} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t20 0 V440 H30Z" fill="#4dabf7" fill-opacity=".55"/><path d="M30 110 V440 H770 V110" fill="none" stroke="#748ffc" stroke-width="7" stroke-opacity=".7" ${RJ}/>${extra}`;
    const mark = (y, t, col = '#495057') => `<path d="M30 ${y} H300" stroke="${col}" stroke-width="5" stroke-dasharray="12 9"/>${chip(128, y - 14, t, 28, col)}`;
    const jug = on => on > 0 ? `<g ${RJ}><path d="M128 124 C150 150 160 220 164 ${f(330)}" fill="none" stroke="#4dabf7" stroke-width="14" opacity="${f(on)}"/><path d="M40 72 L112 58 Q134 66 136 94 L140 128 L116 122 L98 150 L52 150Z" fill="#e7f5ff" stroke="#4a8cb8" stroke-width="5"/><path d="M44 92 Q14 96 18 122 Q22 140 50 134" fill="none" stroke="#4a8cb8" stroke-width="7"/></g>` : '';
    const L0 = 408;
    function pour(k, p) {
      const to = k === 'little' ? 370 : 312, t = ease(seg(p, .12, .9)), level = lerp(L0, to, t);
      return svg(`${day()}<path d="M0 446 H800 V500 H0Z" fill="#d8b98f"/>${town(level, `${mark(L0, '처음 높이')}${jug(p > .1 && p < .86 ? 1 : 0)}`)}${chip(470, 70, k === 'little' ? '바다 쪽에 물 조금 붓기' : '바다 쪽에 물 많이 붓기', 36)}${p >= 1 ? done_(k === 'little' ? '낮은 곳이 잠기기 시작해요' : '자동차와 낮은 집이 잠겼어요') : ''}`, p >= 1 ? '물이 높아진 바닷가 마을 모형' : '바닷가 마을 모형');
    }
    const town0 = () => svg(`${day()}<path d="M0 446 H800 V500 H0Z" fill="#d8b98f"/>${town(L0)}${chip(400, 70, '바닷가 마을 모형', 40)}${chip(120, 360, '바다', 34, '#1864ab')}`, '바닷가 마을 모형');
    function melt(p) {
      const t = ease(seg(p, .12, .92)), sea = lerp(392, 334, t);
      return svg(`${day('#e7f5ff')}${sun(400, 80, 34)}<path d="M0 500 V250 L150 130 L260 236 L360 392 L420 470 V500Z" fill="#8a7a66"/><path d="M${f(lerp(60, 104, t))} ${f(lerp(202, 167, t))} L150 130 L${f(lerp(248, 190, t))} ${f(lerp(224, 168, t))} C${f(lerp(214, 176, t))} ${f(lerp(252, 182, t))} ${f(lerp(168, 156, t))} ${f(lerp(206, 162, t))} ${f(lerp(140, 138, t))} ${f(lerp(232, 178, t))} C${f(lerp(112, 126, t))} ${f(lerp(210, 170, t))} ${f(lerp(86, 116, t))} ${f(lerp(236, 180, t))} ${f(lerp(60, 104, t))} ${f(lerp(202, 167, t))}Z" fill="#e3f4ff" stroke="#74b9e8" stroke-width="5" ${RJ}/>${p > .14 && p < .95 ? `<path d="M168 196 C200 240 222 236 246 262 C280 290 296 330 ${f(340)} ${f(sea)}" fill="none" stroke="#4dabf7" stroke-width="12" ${RJ}/>` : ''}<path d="M800 500 V300 C760 296 720 316 690 340 C640 380 590 460 560 500Z" fill="#c9a36b"/>${house(752, 302, 70)}<path d="M290 ${f(sea)} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V500 H290Z" fill="#4dabf7" fill-opacity=".6"/><path d="M360 392 H640" stroke="#495057" stroke-width="5" stroke-dasharray="12 9"/>${chip(520, 432, '처음 높이', 28)}${chip(150, 80, '땅 위의 빙하', 34)}${p >= 1 ? chip(520, 300, '해수면이 높아졌어요', 36, '#047857') : chip(520, 300, '바다', 34, '#1864ab')}`, '땅 위의 빙하와 바다');
    }
    function island(p) {
      const t = ease(seg(p, .15, .9)), sea = lerp(380, 318, t);
      const palm = (x, y) => `<g ${RJ}><path d="M${x} ${y} C${x + 10} ${y - 50} ${x - 4} ${y - 90} ${x + 8} ${y - 124}" fill="none" stroke="#8d5a2b" stroke-width="12"/><g fill="#40c057" stroke="#2b8a3e" stroke-width="4"><path d="M${x + 8} ${y - 124} C${x - 30} ${y - 160} ${x - 66} ${y - 138} ${x - 76} ${y - 112} C${x - 46} ${y - 130} ${x - 20} ${y - 122} ${x + 8} ${y - 124}Z"/><path d="M${x + 8} ${y - 124} C${x + 40} ${y - 168} ${x + 78} ${y - 148} ${x + 90} ${y - 116} C${x + 60} ${y - 136} ${x + 32} ${y - 122} ${x + 8} ${y - 124}Z"/><path d="M${x + 8} ${y - 124} C${x - 6} ${y - 176} ${x + 26} ${y - 188} ${x + 46} ${y - 182} C${x + 22} ${y - 164} ${x + 20} ${y - 144} ${x + 8} ${y - 124}Z"/></g></g>`;
      return svg(`${day('#e7f5ff')}${sun(690, 80, 34)}<path d="M110 440 C190 356 260 340 400 344 C540 338 620 362 700 440Z" fill="#f4d58d" stroke="#c9973a" stroke-width="5"/>${palm(250, 362)}${house(400, 346, 92)}${palm(560, 360)}<path d="M0 ${f(sea)} q50 -12 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#4dabf7" fill-opacity=".72"/><path d="M0 380 H800" stroke="#495057" stroke-width="4" stroke-dasharray="12 10"/>${chip(100, 460, '처음 높이', 28)}${chip(400, 66, '낮은 섬나라 투발루', 40)}${p >= 1 ? done_('땅이 점점 물에 잠겨요') : ''}`, p >= 1 ? '땅이 물에 잠긴 낮은 섬' : '낮은 섬');
    }
    const hookArt = () => town0();
    const FIRST = ['집과 길이 물에 잠겨요', '아무 일도 없어요', '바다가 멀어져요', '아직 잘 모르겠어요'];
    const PW = ['바닷물이 많아지면 높아지니까', '높은 곳은 물이 안 닿으니까', '흙이 물을 다 먹으니까', G];
    const POUR = [
      { k: 'little', btn: '💧 조금 붓기', q: '바다 쪽에 물을 <em>조금</em> 부으면?', picks: [['L', '낮은 곳이 잠겨요'], ['A', '모든 집이 잠겨요'], ['S', '그대로예요']], whys: PW, go: '🫗 물 붓기', ans: ['L'], ms: 4000, play: p => pour('little', p), result: { name: '조금 붓기', what: '낮은 땅과 자동차 바퀴가 잠겨요', note: '낮은 곳부터 잠겨요' } },
      { k: 'much', btn: '🌊 많이 붓기', q: '물을 <em>많이</em> 부으면 어디까지 잠길까요?', picks: [['L', '낮은 집까지'], ['A', '산꼭대기까지'], ['S', '그대로예요']], whys: PW, go: '🫗 물 붓기', ans: ['L'], ms: 4400, play: p => pour('much', p), result: { name: '많이 붓기', what: '자동차와 낮은 집이 잠겨요', note: '높은 집은 남아요' } },
    ];
    const RW = ['녹은 물이 바다로 가니까', '바닷물이 많아지면 높아지니까', '얼음과 바다는 상관없으니까', G];
    const REAL = [
      { k: 'melt', btn: '🏔️ 빙하가 녹으면', q: '지구가 뜨거워져 <em>땅 위의 빙하</em>가 녹으면 바닷물의 높이는?', picks: [['U', '높아져요'], ['S', '그대로예요'], ['D', '낮아져요']], whys: RW, go: '🌡️ 따뜻해지기', ans: ['U'], ms: 4600, play: p => melt(p), result: { name: '빙하가 녹으면', what: '해수면이 높아져요', note: '바닷물의 양이 늘어요' } },
      { k: 'isle', btn: '🏝️ 낮은 섬', q: '해수면이 계속 높아지면 <em>낮은 섬나라</em>는 어떻게 될까요?', picks: [['U', '섬이 더 높아져요'], ['D', '점점 물에 잠겨요'], ['S', '아무 일 없어요']], whys: RW, go: '⏩ 시간 보내기', ans: ['D'], ms: 4200, play: p => island(p), result: { name: '낮은 섬', what: '땅이 점점 물에 잠겨요', note: '살 곳을 잃을 수 있어요' } },
    ];
    const harm = () => svg(`${day('#fffdf3')}${chip(400, 66, '해수면이 높아지면', 42)}${[['🏠', '살던 곳을 잃어요', 170], ['🌾', '농사지을 땅이 줄어요', 280], ['🚧', '둑을 쌓고, 기후변화에 대응해요', 390]].map(([e, t, y]) => `<rect x="80" y="${y - 56}" width="640" height="88" rx="26" fill="#fff" stroke="#4dabf7" stroke-width="5"/><text x="148" y="${y + 4}" font-size="44" text-anchor="middle">${e}</text>${chip(440, y, t, 36)}`).join('')}`, '해수면 상승의 피해와 대응');
    const card = i => i === 0 ? pour('much', 1) : i === 1 ? melt(1) : i === 2 ? island(1) : harm();
    const Q_MYTH = [
      { q: '친구가 말해요. “해수면은 <em>파도처럼 갑자기</em> 솟아서 마을을 덮쳐.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['해수면 상승은 긴 시간에 걸쳐 일어나요.'], why: '맞아요! 해수면 상승은 <em>오랜 시간에 걸쳐 조금씩</em> 일어나요.', art: s => s ? pour('little', 1) : talk('“바닷물이 갑자기', '확 솟아올라.”') },
      { q: '친구가 말해요. “<em>바닷가에 안 살면</em> 해수면 상승은 아무 문제 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['농사지을 땅과 그곳 사람들은 어떻게 될까요?'], why: '맞아요! 살 곳과 <em>식량을 기르는 땅</em>이 줄면 모두에게 영향을 줘요.', art: s => s ? harm() : talk('“바닷가만 아니면', '상관없어.”') },
    ];
    const Q_PRAC = [
      { q: '모형실험에서 바다 쪽에 <em>물을 붓는 것</em>은 실제로 무엇과 같을까요?', opts: ['바닷물의 양이 늘어남', '비가 안 옴', '바람이 붊'], ans: '바닷물의 양이 늘어남', hints: ['물을 부으면 무엇이 달라졌나요?'], why: '맞아요! 바닷물이 늘면 <em>해수면</em>이 높아져요.', art: s => s ? pour('much', 1) : pour('much', 0) },
      { q: '<em>해수면</em>은 무엇일까요?', opts: ['바닷물의 표면', '바다 밑바닥', '바닷가 모래'], ans: '바닷물의 표면', hints: ['“면”은 겉을 뜻해요.'], why: '맞아요! <em>바닷물의 겉면</em>이에요.', art: s => town0() },
      { q: '해수면이 높아지면 생기는 <em>피해</em>는?', opts: ['바닷가 마을이 물에 잠겨요', '바다가 사라져요', '산이 낮아져요'], ans: '바닷가 마을이 물에 잠겨요', hints: ['모형 마을을 떠올려요.'], why: '맞아요! 살 곳과 농사지을 땅을 <em>잃게</em> 돼요.', art: s => s ? pour('much', 1) : note(['해수면이 높아지면?']) },
    ];
    window.SROOM.add({
      id: 's4243', labStep: 2, reviewLabel: '🔍 바닷가 모형 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 바닷가에 마을이 있어요. <em>바닷물이 높아지면</em> 어떻게 될까?`, sub: '모형을 만들어 알아봐요!' }),
        S_.first({ art: hookArt, q: '바닷물이 <em>높아지면</em> 바닷가 마을은?', opts: FIRST }),
        S_.trials({ key: 'pour', head: '<em>모형</em>의 바다 쪽에 물을 부어 봐요.', art: k => k ? pour(k, 0) : town0(), thumb: k => thumbOf(pour(k, 1)), cases: POUR, after: conclude('바닷물이 늘어 해수면이 높아지면 낮은 곳부터 물에 잠겨요.') }),
        S_.trials({ key: 'real', head: '<em>실제 지구</em>에서는 어떨까요?', art: k => k === 'isle' ? island(0) : melt(0), thumb: k => thumbOf(k === 'isle' ? island(1) : melt(1)), cases: REAL, after: conclude('기후변화로 땅 위의 빙하가 녹으면 해수면이 높아지고, 바닷가 사람들은 살 곳을 잃을 수 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>해수면</em>은 바닷물의 표면이에요. 높아지면 낮은 곳부터 잠겨요.', '지구가 뜨거워지면 <em>빙하가 녹아</em> 해수면이 높아져요.', '낮은 섬나라는 <em>살 곳을 잃을</em> 수 있어요.', '지금부터 기후변화에 <em>대응하면</em> 피해를 줄일 수 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>해수면이 높아지면</em> 어떤 일이 생기는지 말해 봐요.', wonders: ['우리나라 바닷가는 어떻게 될까?', '둑을 높이 쌓으면 괜찮을까?', '투발루 사람들은 어디로 갈까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 해수면 상승을 알아냈어요!`,
      qNames: { m0: '갑자기 솟는다', m1: '바닷가만의 일', p0: '물 붓기의 뜻', p1: '해수면', p2: '해수면 상승 피해' },
      preds: predsOf([['pour', POUR], ['real', REAL]]),
      talk: ['대야에 흙 언덕과 장난감 집을 놓고 물을 부어 볼까?', '“바닷가에 산다면 무엇을 준비할까?”'],
      limits: ['바다에 떠 있는 얼음이 녹는 것은 해수면을 거의 높이지 않아요. 땅 위의 빙하가 녹아 흘러들거나, 바닷물이 따뜻해져 부피가 늘어날 때 높아져요.', '모형은 땅과 물의 크기가 실제와 아주 달라요. 실제 해수면은 아주 천천히 높아져요.'],
    });
  }

  /* =========================================================
     s4244 생활과 환경의 변화 [4과16-02]
     ========================================================= */
  if (has('s4244')) {
    const NAMES = ['봄', '여름', '가을', '겨울'], COL = ['#b2f2bb', '#ffa8a8', '#ffe066', '#a5d8ff'];
    const OLD = [90, 101, 71, 103], NEW = [87, 127, 64, 87];
    // show: 오늘날 막대에서 보여 줄 계절 번호들
    const bar = (days, y, show, grow) => { let x = 80; return days.map((d, i) => { const on = show.includes(i), w = (on ? lerp(OLD[i], d, grow) : d) * 640 / 365; const out = `<rect x="${f(x)}" y="${y}" width="${f(w)}" height="96" fill="${on ? COL[i] : '#e9ecef'}" stroke="#495057" stroke-width="4"/>${on ? chip(x + w / 2, y + 42, NAMES[i], 30) + (grow >= 1 ? chip(x + w / 2, y + 82, d + '일', 30) : '') : chip(x + w / 2, y + 62, '?', 34, '#868e96')}`; x += w; return out; }).join(''); };
    function season(k, p) {
      const i = k === 'summer' ? 1 : 3, grow = ease(seg(p, .15, .85));
      return svg(`${day()}${chip(400, 66, '1951년~1960년', 34)}${bar(OLD, 88, [0, 1, 2, 3], 1)}${chip(400, 262, '2011년~2020년', 34)}${p > .1 ? bar(NEW, 284, [i], grow) : `<rect x="80" y="284" width="640" height="96" rx="6" fill="#fff" stroke="#495057" stroke-width="4" stroke-dasharray="14 10"/>${chip(400, 346, '?', 54, '#0b63c5')}`}${p >= 1 ? done_(k === 'summer' ? '여름이 101일에서 127일로 늘었어요' : '겨울이 103일에서 87일로 줄었어요', 34) : chip(400, 440, `${NAMES[i]}의 길이를 비교해요`, 32)}`, p >= 1 ? `${NAMES[i]} 길이 변화` : '1951년부터 1960년까지의 계절 길이');
    }
    const both = () => svg(`${day()}${chip(400, 66, '1951년~1960년', 34)}${bar(OLD, 88, [0, 1, 2, 3], 1)}${chip(400, 262, '2011년~2020년', 34)}${bar(NEW, 284, [0, 1, 2, 3], 1)}${chip(400, 440, '여름은 길어지고 겨울은 짧아졌어요', 34, '#047857')}`, '계절 길이의 변화');
    const coral = (t) => `<g ${RJ} fill="none"><g stroke="#f783ac" stroke-width="24">${[220, 400, 590].map((x, i) => `<path d="M${x} 450 V${370 - i % 2 * 30} M${x} 410 C${x - 40} 400 ${x - 60} 370 ${x - 58} 330 M${x} 390 C${x + 34} 380 ${x + 56} 350 ${x + 52} 306 M${x - 40} 388 q-34 -6 -40 -34 M${x + 40} 372 q34 -2 44 -30"/>`).join('')}</g><g stroke="#f8f9fa" stroke-width="24" opacity="${f(t)}">${[220, 400, 590].map((x, i) => `<path d="M${x} 450 V${370 - i % 2 * 30} M${x} 410 C${x - 40} 400 ${x - 60} 370 ${x - 58} 330 M${x} 390 C${x + 34} 380 ${x + 56} 350 ${x + 52} 306 M${x - 40} 388 q-34 -6 -40 -34 M${x + 40} 372 q34 -2 44 -30"/>`).join('')}</g></g>`;
    const fish = (x, y, c, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-40 0 C-22 -30 24 -30 44 0 C24 30 -22 30 -40 0Z" fill="${c}" stroke="#495057" stroke-width="4"/><path d="M-40 0 L-66 -20 V20Z" fill="${c}" stroke="#495057" stroke-width="4"/><circle cx="24" cy="-6" r="5" fill="#1d3b57"/></g>`;
    function sea(p) {
      const t = ease(seg(p, .18, .9));
      return svg(`${day('#bfe3f5')}<rect y="110" width="800" height="390" fill="#5aa9d6"/>${sun(90, 56, 26)}<path d="M0 450 C160 432 300 466 460 446 C580 434 700 456 800 440 V500 H0Z" fill="#e8d5a3"/>${coral(t)}<g opacity="${f(1 - seg(t, .4, 1))}">${fish(150 - t * 130, 220, '#ffa94d')}${fish(520 + t * 200, 190, '#ffd43b', .85)}</g>${fish(690, 250 + t * 30, '#b197fc', .8)}${thermo(740, 420, .3 + t * .6)}${chip(360, 60, '바닷속 산호 마을', 38)}${p >= 1 ? done_('산호가 하얗게 변해 죽어 가요') : ''}`, p >= 1 ? '하얗게 변한 산호' : '색이 고운 산호와 물고기');
    }
    const corn = (x, y, t) => { const c = t < .5 ? '#40c057' : '#c99a2e', d = t * 40; return `<g ${RJ}><path d="M${x} ${y} Q${x - 2} ${y - 90} ${x + d * .5} ${f(y - 168 + d * .6)}" fill="none" stroke="${c}" stroke-width="12"/><path d="M${x} ${y - 52} Q${x - 52} ${y - 100} ${x - 74 - d * .3} ${f(y - 80 + d * 1.6)}" fill="none" stroke="${c}" stroke-width="10"/><path d="M${x} ${y - 90} Q${x + 52} ${y - 136} ${x + 76 + d * .3} ${f(y - 112 + d * 1.7)}" fill="none" stroke="${c}" stroke-width="10"/><path d="M${x + 4} ${y - 80} C${x + 30} ${y - 90} ${x + 34} ${y - 132} ${x + 14} ${y - 142} C${x} ${y - 124} ${x - 2} ${y - 100} ${x + 4} ${y - 80}Z" fill="${t < .5 ? '#ffd43b' : '#d9a441'}" stroke="#a67c00" stroke-width="4"/></g>`; };
    function farm(p) {
      const t = ease(seg(p, .18, .9));
      return svg(`${day(t > .3 ? '#ffe8cc' : '#e3f2fd')}${sun(690, 84, 34 + t * 22)}<path d="M0 400 C200 380 560 420 800 392 V500 H0Z" fill="#b98a55"/>${[120, 260, 400, 540].map(x => corn(x, 430, t)).join('')}${thermo(710, 360, .3 + t * .6)}${chip(330, 62, '옥수수밭', 38)}${p >= 1 ? done_('너무 더워 농작물이 잘 자라지 못해요') : ''}`, p >= 1 ? '더위에 시든 옥수수' : '잘 자란 옥수수');
    }
    const banana = () => svg(`${day('#e9fbe9')}${sun(690, 84, 36)}<path d="M0 430 H800 V500 H0Z" fill="#c9a36b"/><g ${RJ}><path d="M380 430 C386 340 370 250 392 170" fill="none" stroke="#6ba84f" stroke-width="30"/><g fill="#51cf66" stroke="#2b8a3e" stroke-width="5"><path d="M392 172 C300 90 170 110 120 196 C220 156 310 176 392 172Z"/><path d="M392 172 C470 70 610 90 670 170 C570 140 480 170 392 172Z"/><path d="M392 172 C330 60 380 30 440 30 C430 80 430 120 392 172Z"/></g><path d="M398 190 C430 200 446 230 446 262" fill="none" stroke="#6f8f3a" stroke-width="10"/><g fill="#ffd43b" stroke="#a67c00" stroke-width="4">${[0, 1, 2, 3].map(i => `<path d="M${428 + i * 6} ${238 + i * 14} C${470 + i * 8} ${244 + i * 14} ${498 + i * 6} ${224 + i * 14} ${508 + i * 4} ${200 + i * 16} C${520 + i * 4} ${240 + i * 16} ${474 + i * 6} ${282 + i * 14} ${428 + i * 4} ${256 + i * 14}Z"/>`).join('')}</g></g>${chip(180, 380, '우리나라의 바나나', 36)}`, '우리나라에서 열린 바나나');
    const FIRST = ['생활과 자연이 여러 가지로 달라져요', '아무것도 안 달라져요', '모든 생물이 더 잘 살아요', '아직 잘 모르겠어요'];
    const SW = ['지구의 온도가 높아지고 있으니까', '요즘 여름이 오래가는 것 같아서', '계절은 늘 똑같을 것 같아서', G];
    const L3 = [['U', '길어졌어요'], ['S', '똑같아요'], ['D', '짧아졌어요']];
    const SEASON = [
      { k: 'summer', btn: '🌞 여름', q: '옛날(1951~1960년)과 비교해 요즘 <em>여름의 길이</em>는?', picks: L3, whys: SW, go: '📊 자료 열기', ans: ['U'], ms: 3400, play: p => season('summer', p), result: { name: '여름', what: '101일 → 127일, 길어졌어요', note: '26일 늘었어요' } },
      { k: 'winter', btn: '⛄ 겨울', q: '그러면 <em>겨울의 길이</em>는?', picks: L3, whys: SW, go: '📊 자료 열기', ans: ['D'], ms: 3400, play: p => season('winter', p), result: { name: '겨울', what: '103일 → 87일, 짧아졌어요', note: '16일 줄었어요' } },
    ];
    const EW = ['너무 더우면 살기 힘드니까', '따뜻하면 다 좋을 것 같아서', '바다와 밭은 온도와 상관없어서', G];
    const EFFECT = [
      { k: 'sea', btn: '🪸 바다', q: '바닷물의 온도가 자꾸 올라가면 <em>산호</em>는?', picks: [['B', '더 잘 자라요'], ['W', '하얗게 변해 죽어 가요'], ['S', '그대로예요']], whys: EW, go: '🌡️ 따뜻해지기', ans: ['W'], ms: 4200, play: p => sea(p), result: { name: '바다', what: '산호가 하얗게 변해요', note: '물고기가 살 곳도 줄어요' } },
      { k: 'farm', btn: '🌽 밭', q: '날이 <em>너무 덥고</em> 오래 더우면 농작물은?', picks: [['B', '더 많이 열려요'], ['S', '그대로예요'], ['W', '잘 자라지 못해요']], whys: EW, go: '🌡️ 더워지기', ans: ['W'], ms: 4200, play: p => farm(p), result: { name: '밭', what: '농작물이 피해를 입어요', note: '먹을거리에 영향' } },
    ];
    const list = () => svg(`${day('#fffdf3')}${chip(215, 62, '우리 생활', 40, '#c2410c')}${chip(585, 62, '환경', 40, '#047857')}${[['건강이 나빠져요', '농작물 피해', '마실 물 부족'], ['바닷가가 잠겨요', '생물이 사는 곳 변화', '사라질 위기의 생물']].map((a, c) => a.map((t, i) => `<rect x="${44 + c * 370}" y="${100 + i * 118}" width="342" height="92" rx="24" fill="#fff" stroke="${c ? '#69db7c' : '#ffa94d'}" stroke-width="5"/>${chip(215 + c * 370, 158 + i * 118, t, 32)}`).join('')).join('')}`, '기후변화가 생활과 환경에 미치는 영향');
    const card = i => i === 0 ? both() : i === 1 ? farm(1) : i === 2 ? sea(1) : list();
    const Q_MYTH = [
      { q: '친구가 말해요. “지구가 따뜻해지면 <em>모든 생물이 살기 좋아져</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['산호는 어떻게 되었나요?'], why: '맞아요! 사는 곳이 달라져 <em>사라질 위기</em>에 놓이는 생물도 있어요.', art: s => s ? sea(1) : talk('“따뜻하면 모두', '살기 좋아.”') },
      { q: '친구가 말해요. “기후변화는 <em>사람의 건강</em>과는 상관없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['아주 더운 날 몸은 어떤가요?'], why: '맞아요! 더위로 병에 걸리는 사람이 많아져요. <em>어린이와 노약자</em>는 더 조심해야 해요.', art: s => s ? list() : talk('“건강이랑은', '상관없어.”') },
    ];
    const Q_PRAC = [
      { q: '계절 자료를 보고 <em>알 수 있는 것</em>은?', opts: ['옛날보다 더워졌어요', '옛날보다 추워졌어요', '아무것도 알 수 없어요'], ans: '옛날보다 더워졌어요', hints: ['어느 계절이 길어졌나요?'], why: '맞아요! <em>여름이 길어지고</em> 겨울이 짧아졌어요.', art: () => both() },
      { q: '우리나라에서 <em>바나나 같은 열대 과일</em>을 기르게 된 까닭과 관련 있는 것은?', opts: ['온도가 높아진 것', '눈이 많이 온 것', '바람이 세진 것'], ans: '온도가 높아진 것', hints: ['바나나는 더운 곳에서 자라요.'], why: '맞아요! 우리나라의 <em>온도가 높아졌어요</em>.', art: () => banana() },
      { q: '기후변화가 계속되면 <em>귤</em>을 기를 수 있는 곳은?', opts: ['더 북쪽까지 넓어질 수 있어요', '모두 사라져요', '추운 북극만 남아요'], ans: '더 북쪽까지 넓어질 수 있어요', hints: ['따뜻한 곳이 어디까지 올라올까요?'], why: '맞아요! 따뜻한 곳에서 자라는 작물의 재배지가 <em>북쪽으로</em> 올라가요.', art: () => note(['귤은 따뜻한 곳에서', '잘 자라요']) },
    ];
    window.SROOM.add({
      id: 's4244', labStep: 2, reviewLabel: '🔍 자료와 장면 다시 보기',
      steps: [
        S_.hook({ art: banana, text: () => `${S.name}, 더운 나라 과일 <em>바나나</em>가 우리나라에서도 열려요. 무슨 일일까?`, sub: '생활과 자연이 어떻게 달라지는지 알아봐요!' }),
        S_.first({ art: banana, q: '기후가 변하면 우리 <em>생활과 환경</em>은?', opts: FIRST }),
        S_.trials({ key: 'season', head: '<em>계절의 길이</em> 자료를 열어 봐요.', art: k => season(k || 'summer', 0), thumb: k => thumbOf(season(k, 1)), cases: SEASON, after: conclude('여름은 길어지고 겨울은 짧아졌어요. 옛날보다 더워진 거예요.') }),
        S_.trials({ key: 'effect', head: '더워지면 <em>자연</em>에는 어떤 일이 생길까요?', art: k => k === 'farm' ? farm(0) : sea(0), thumb: k => thumbOf(k === 'farm' ? farm(1) : sea(1)), cases: EFFECT, after: conclude('기후변화는 사람의 건강, 농작물, 자연환경과 생물에 영향을 미쳐요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['요즘은 <em>여름이 길어지고</em> 겨울이 짧아졌어요.', '더위와 가뭄, 홍수로 <em>농작물</em>이 피해를 입어요.', '<em>생물이 사는 곳</em>이 변하고 사라질 위기에 놓이기도 해요.', '기후변화는 우리 <em>생활과 환경</em> 모두에 영향을 미쳐요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => list(), opts: FIRST, q: '<em>여름이 더 길어지면</em> 우리 생활이 어떻게 달라질지 말해 봐요.', wonders: ['우리 동네에서도 귤이 자랄까?', '산호는 다시 살아날까?', '겨울이 없어지면 어떻게 될까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 기후변화의 영향을 알아냈어요!`,
      qNames: { m0: '모두 살기 좋다', m1: '건강', p0: '계절 자료', p1: '열대 과일', p2: '귤 기르는 곳' },
      preds: predsOf([['season', SEASON], ['effect', EFFECT]]),
      talk: ['마트에서 과일이 어디에서 자랐는지 함께 찾아볼까?', '“여름이 한 달 더 길면 무엇을 바꿔야 할까?”'],
      limits: ['계절 길이는 교과서에 실린 기상청 자료예요. 여름은 하루 평균 기온 20℃ 이상, 겨울은 5℃ 이하인 기간을 말해요.', '산호가 하얗게 변해도 바닷물 온도가 곧 내려가면 다시 살아나기도 해요.'],
    });
  }

  /* =========================================================
     s4245 기후변화에 대응하기 [4과16-03]
     ========================================================= */
  if (has('s4245')) {
    const phone = (x, y, a, b, o) => o > .02 ? `<g opacity="${f(o)}" ${RJ}><rect x="${x - 92}" y="${y - 130}" width="184" height="262" rx="28" fill="#343a40"/><rect x="${x - 78}" y="${y - 110}" width="156" height="220" rx="12" fill="#fff"/><path d="M${x} ${y - 90} L${x + 30} ${y - 36} H${x - 30}Z" fill="#ffd43b" stroke="#e8590c" stroke-width="5"/><text x="${x}" y="${y - 46}" font-size="30" text-anchor="middle" fill="#7c2d00">!</text><text x="${x}" y="${y + 18}" font-size="30" text-anchor="middle" fill="#1d3b57">${a}</text><text x="${x}" y="${y + 62}" font-size="30" text-anchor="middle" fill="#1d3b57">${b}</text></g>` : '';
    function gauge(p) {
      const t = ease(seg(p, .15, .6)), w = lerp(404, 318, t);
      return svg(`${day('#e7f5ff')}${cloud(150, 80, 1.1, t > .2 ? '#adb5bd' : '#fff', t > .2 ? '#868e96' : '#b9d6ec')}<path d="M0 300 C60 312 90 420 150 470 H560 C620 420 650 312 800 296 V500 H0Z" fill="#8ccf7e"/><path d="M${f(lerp(104, 74, t))} ${f(w)} q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 ${t > .5 ? 't80 0' : ''} C590 ${f(w + 40)} 560 470 540 470 H170 C140 446 120 420 ${f(lerp(104, 74, t))} ${f(w)}Z" fill="#4dabf7" fill-opacity=".8"/><g ${RJ}><rect x="560" y="178" width="92" height="178" rx="14" fill="#f1f3f5" stroke="#495057" stroke-width="5"/><rect x="578" y="204" width="56" height="42" rx="6" fill="#a5d8ff"/><path d="M606 178 V118" stroke="#495057" stroke-width="7"/><path d="M584 116 Q606 144 628 116" fill="none" stroke="#495057" stroke-width="7"/><path d="M560 260 H520 V470" fill="none" stroke="#495057" stroke-width="10"/>${[300, 340, 380, 420, 460].map(y => `<path d="M520 ${y} h-20" stroke="#495057" stroke-width="5"/>`).join('')}</g>${p > .55 && p < 1 ? `<path d="M640 110 q24 10 26 36 M656 90 q38 18 42 56" fill="none" stroke="#1971c2" stroke-width="6" ${RJ}/>` : ''}${phone(236, 180, '홍수 주의!', '미리 피해요', seg(p, .65, .9))}${chip(624, 400, '수위 관측소', 32)}${p >= 1 ? done_('물 높이를 재어 미리 알려 줘요') : ''}`, '강가의 수위 관측소');
    }
    function power(p) {
      const t = ease(seg(p, .15, .9)), a = f(p * 720);
      const turbine = (x, y, s) => `<g ${RJ}><path d="M${x - 8 * s} 420 L${x - 3 * s} ${y} H${x + 3 * s} L${x + 8 * s} 420Z" fill="#f1f3f5" stroke="#495057" stroke-width="4"/><g transform="rotate(${a} ${x} ${y})">${[0, 120, 240].map(d => `<path transform="rotate(${d} ${x} ${y})" d="M${x} ${y} C${x - 16 * s} ${y - 40 * s} ${x - 10 * s} ${y - 84 * s} ${x} ${y - 100 * s} C${x + 6 * s} ${y - 70 * s} ${x + 10 * s} ${y - 36 * s} ${x} ${y}Z" fill="#fff" stroke="#495057" stroke-width="4"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${9 * s}" fill="#495057"/></g>`;
      return svg(`${day('#d9f0ff')}${sun(90, 84, 36)}<path d="M0 420 C200 396 560 436 800 408 V500 H0Z" fill="#8ccf7e"/>${turbine(520, 180, 1.2)}${turbine(690, 220, .95)}<g ${RJ}><path d="M80 420 L140 320 H360 L320 420Z" fill="#364fc7" stroke="#1c2f7a" stroke-width="5"/><path d="M110 370 H340 M196 320 L150 420 M252 320 L220 420 M306 320 L286 420" stroke="#91a7ff" stroke-width="4"/></g>${[260, 340, 420].map((x, i) => { const on = seg(p, .4 + i * .14, .55 + i * .14); return `<g ${RJ}><circle cx="${x}" cy="130" r="30" fill="${on > .5 ? '#ffe066' : '#e9ecef'}" stroke="#868e96" stroke-width="5"/><rect x="${x - 13}" y="156" width="26" height="22" rx="4" fill="#adb5bd"/>${on > .5 ? [-60, 0, 60].map(d => `<path d="M${x} 88 v-18" transform="rotate(${d} ${x} 130)" stroke="#f59f00" stroke-width="7"/>`).join('') : ''}</g>`; }).join('')}${chip(200, 468, '햇빛', 32)}${chip(600, 468, '바람', 32)}${p >= 1 ? chip(400, 250, '석유·석탄 없이', 34, '#047857') + chip(400, 296, '전기가 생겨요', 34, '#047857') : ''}`, '태양 전지와 풍력 발전기');
    }
    function plug(p) {
      const t = ease(seg(p, .2, .7)), off = p >= .7;
      const px = lerp(0, 90, t);
      return svg(`${day('#fdf6e9')}<path d="M0 430 H800 V500 H0Z" fill="#d8b98f"/><g ${RJ}><rect x="80" y="150" width="270" height="180" rx="16" fill="#343a40"/><rect x="96" y="166" width="238" height="148" rx="8" fill="#495057"/><path d="M180 330 L170 370 H260 L250 330" fill="#343a40"/><circle cx="322" cy="322" r="7" fill="${off ? '#868e96' : '#ff6b6b'}"/><path d="M350 260 C430 270 430 400 500 396 C530 394 ${f(540 + px * .4)} 340 ${f(590 + px)} 300" fill="none" stroke="#495057" stroke-width="9"/><rect x="${f(556 + px)}" y="270" width="50" height="60" rx="12" fill="#f1f3f5" stroke="#495057" stroke-width="5"/>${[284, 312].map(y => `<path d="M${f(554 + px)} ${y} h-20" stroke="#adb5bd" stroke-width="9"/>`).join('')}<rect x="510" y="240" width="44" height="120" rx="12" fill="#fff" stroke="#868e96" stroke-width="5"/><circle cx="532" cy="284" r="5" fill="#495057"/><circle cx="532" cy="312" r="5" fill="#495057"/></g>${chip(215, 110, '안 보는 텔레비전', 34)}${off ? chip(400, 466, '새던 전기를 아꼈어요', 36, '#047857') : chip(400, 466, '꺼져 있어도 코드는 꽂혀 있어요', 30)}`, off ? '플러그를 뽑은 텔레비전' : '플러그가 꽂힌 텔레비전');
    }
    function tray(p) {
      const t = ease(seg(p, .15, .85));
      const tr = (x, fill, left) => `<g ${RJ}><rect x="${x - 160}" y="190" width="320" height="220" rx="30" fill="#e9ecef" stroke="#868e96" stroke-width="6"/><rect x="${x - 140}" y="210" width="130" height="80" rx="16" fill="#fff"/><rect x="${x + 10}" y="210" width="130" height="80" rx="16" fill="#fff"/><rect x="${x - 140}" y="308" width="130" height="84" rx="36" fill="#fff"/><rect x="${x + 10}" y="308" width="130" height="84" rx="36" fill="#fff"/>${[[-75, 252, '#fff3bf', 44], [75, 252, '#ff8787', 34], [-75, 352, '#e8c393', 46], [75, 352, '#69db7c', 40]].map(([dx, y, c, r]) => `<ellipse cx="${x + dx}" cy="${y}" rx="${f(r * fill)}" ry="${f(r * .6 * fill)}" fill="${c}" stroke="#8a6a45" stroke-width="3" opacity="${fill > .08 ? 1 : 0}"/>`).join('')}</g>`;
      const bin = (x, amt) => `<g ${RJ}><path d="M${x - 50} 430 H${x + 50} L${x + 40} 492 H${x - 40}Z" fill="#adb5bd" stroke="#495057" stroke-width="5"/>${amt > .05 ? `<path d="M${x - 46} 430 C${x - 30} ${f(430 - 44 * amt)} ${x + 26} ${f(430 - 50 * amt)} ${x + 46} 430Z" fill="#b98a55" stroke="#6f4518" stroke-width="3"/>` : ''}</g>`;
      return svg(`${day('#fffdf3')}${chip(215, 76, '산더미처럼 담기', 34)}${chip(585, 76, '먹을 만큼 담기', 34)}${tr(215, lerp(1.25, .9, t), 1)}${tr(585, lerp(.78, .06, t), 0)}${bin(215, t)}${bin(585, 0)}${p >= 1 ? chip(215, 160, '음식이 많이 남아요', 30, '#c2410c') + chip(585, 160, '남는 게 거의 없어요', 30, '#047857') : chip(400, 160, p > .15 ? '점심을 먹어요' : '점심 먹기 전', 30)}`, '두 급식판 비교');
    }
    const ev = () => svg(`${day('#e7f5ff')}<path d="M0 420 H800 V500 H0Z" fill="#adb5bd"/>${car(340, 434, 1.7, '#e7f5ff', '#1864ab', '#74c0fc')}<g ${RJ}><rect x="628" y="230" width="92" height="192" rx="18" fill="#69db7c" stroke="#2b8a3e" stroke-width="6"/><rect x="646" y="252" width="56" height="46" rx="8" fill="#fff"/><path d="M678 316 L660 352 H676 L668 382 L692 340 H676Z" fill="#ffd43b" stroke="#a67c00" stroke-width="3"/><path d="M628 330 C580 330 590 392 538 372" fill="none" stroke="#343a40" stroke-width="9"/></g>${chip(400, 90, '파란 번호판의 전기 자동차', 40)}`, '충전 중인 전기 자동차');
    const FIRST = ['나도 할 수 있는 일이 있어요', '어른만 할 수 있어요', '할 수 있는 일이 없어요', '아직 잘 모르겠어요'];
    const NW = ['미리 알면 대비할 수 있으니까', '석유·석탄을 덜 쓸 수 있으니까', '텔레비전에서 봐서', G];
    const SOC = [
      { k: 'gauge', btn: '📡 수위 관측소', q: '강물의 높이를 늘 재는 <em>수위 관측소</em>는 무엇에 대비할까요?', picks: [['E', '지진'], ['F', '홍수와 가뭄'], ['L', '번개']], whys: NW, go: '🌧️ 비 내리기', ans: ['F'], ms: 4600, play: p => gauge(p), result: { name: '수위 관측소', what: '홍수·가뭄을 미리 알려요', note: '긴급 문자도 보내요' } },
      { k: 'power', btn: '☀️ 햇빛과 바람', q: '<em>햇빛과 바람</em>으로 전기를 만들면 석유·석탄은?', picks: [['U', '더 많이 써요'], ['S', '똑같이 써요'], ['D', '덜 써도 돼요']], whys: NW, go: '💡 전기 만들기', ans: ['D'], ms: 4200, play: p => power(p), result: { name: '햇빛과 바람', what: '석유·석탄을 덜 써요', note: '나라와 사회의 노력' } },
    ];
    const LW = ['전기를 만들 때 석유·석탄을 쓰니까', '남은 음식을 버리는 데도 에너지가 드니까', '어른이 하라고 해서', G];
    const LIFE = [
      { k: 'plug', btn: '🔌 플러그 뽑기', q: '안 쓰는 전기 제품의 <em>코드를 빼 두면</em>?', picks: [['D', '전기를 아껴요'], ['S', '달라지는 게 없어요'], ['U', '전기를 더 써요']], whys: LW, go: '✋ 뽑기', ans: ['D'], ms: 3600, play: p => plug(p), result: { name: '플러그 뽑기', what: '전기를 아껴요', note: '석유·석탄도 덜 써요' } },
      { k: 'tray', btn: '🍱 급식', q: '급식을 <em>먹을 만큼만</em> 담으면?', picks: [['U', '음식 쓰레기가 늘어요'], ['D', '음식 쓰레기가 줄어요'], ['S', '똑같아요']], whys: LW, go: '🥄 점심 먹기', ans: ['D'], ms: 3800, play: p => tray(p), result: { name: '급식', what: '음식 쓰레기가 줄어요', note: '버리는 에너지도 줄어요' } },
    ];
    const cardsList = (title, col, items, label) => svg(`${day('#fffdf3')}${chip(400, 62, title, 42)}${items.map((t, i) => `<rect x="${44 + (i % 2) * 370}" y="${96 + Math.floor(i / 2) * 120}" width="342" height="96" rx="24" fill="#fff" stroke="${col}" stroke-width="5"/>${chip(215 + (i % 2) * 370, 156 + Math.floor(i / 2) * 120, t, 30)}`).join('')}`, label);
    const soc = () => cardsList('나라와 사회의 노력', '#4dabf7', ['숲 만들기', '햇빛·바람 전기', '전기 자동차', '수위 관측과 문자', '에너지 적게 쓰는 제품', '나라끼리의 약속'], '나라와 사회의 노력');
    const me = () => cardsList('내가 할 수 있는 일', '#69db7c', ['걷기·자전거', '대중교통 타기', '장바구니 쓰기', '음식 남기지 않기', '안 쓰는 전등 끄기', '겨울엔 내복 입기'], '내가 할 수 있는 일');
    const card = i => i === 0 ? gauge(1) : i === 1 ? soc() : i === 2 ? me() : note(['나 혼자보다', '모두 함께 꾸준히!']);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>나 한 사람</em>이 불을 끄는 건 아무 소용 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['모든 사람이 함께 하면?'], why: '맞아요! 혼자서는 작아도 <em>모두가 함께</em> 하면 큰 힘이 돼요.', art: s => s ? me() : talk('“나 하나 불 꺼도', '소용없어.”') },
      { q: '친구가 말해요. “기후변화 대응은 <em>나라에서만</em> 하면 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['생활 속에서 할 수 있는 일이 있었나요?'], why: '맞아요! 나라와 사회도, <em>우리도</em> 함께 해야 해요.', art: s => s ? soc() : talk('“그건 나라에서', '할 일이야.”') },
    ];
    const Q_PRAC = [
      { q: '기후변화에 대응하는 <em>알맞은 방법</em>은?', opts: ['가까운 거리는 걸어가요', '일회용품을 많이 써요', '안 보는 텔레비전을 켜 둬요'], ans: '가까운 거리는 걸어가요', hints: ['석유나 전기를 덜 쓰는 것을 찾아요.'], why: '맞아요! 걸어가면 <em>석유를 덜</em> 써요.', art: s => s ? me() : note(['알맞은 방법을', '골라 봐요']) },
      { q: '<em>“음식은 먹을 만큼만”</em> 붙임딱지를 붙이기에 알맞은 곳은?', opts: ['급식실', '운동장', '도서관'], ans: '급식실', hints: ['어디에서 음식을 담나요?'], why: '맞아요! <em>급식실</em>이에요.', art: s => s ? tray(1) : note(['음식은', '먹을 만큼만']) },
      { q: '겨울에 <em>내복을 입으면</em> 기후변화 대응에 도움이 되는 까닭은?', opts: ['난방에 쓰는 에너지를 줄여서', '눈이 덜 와서', '옷이 예뻐서'], ans: '난방에 쓰는 에너지를 줄여서', hints: ['따뜻하면 난방을 어떻게 할까요?'], why: '맞아요! <em>난방 온도</em>를 낮출 수 있어요.', art: () => note(['겨울엔 내복!', '난방은 조금만']) },
    ];
    window.SROOM.add({
      id: 's4245', labStep: 2, reviewLabel: '🔍 대응 방법 다시 보기',
      steps: [
        S_.hook({ art: ev, text: () => `${S.name}, <em>파란 번호판</em> 자동차를 본 적 있니? 왜 전기 자동차가 늘어날까?`, sub: '기후변화에 대응하는 방법을 찾아봐요!' }),
        S_.first({ art: ev, q: '기후변화에 대응하려고 <em>내가</em> 할 수 있는 일이 있을까요?', opts: FIRST }),
        S_.trials({ key: 'soc', head: '<em>나라와 사회</em>는 어떤 노력을 할까요?', art: k => k === 'power' ? power(0) : gauge(0), thumb: k => thumbOf(k === 'power' ? power(1) : gauge(1)), cases: SOC, after: conclude('나라와 사회는 피해를 미리 막고, 석유·석탄·천연가스를 덜 쓰려고 노력해요.') }),
        S_.trials({ key: 'life', head: '<em>우리 생활</em>에서도 할 수 있어요.', art: k => k === 'tray' ? tray(0) : plug(0), thumb: k => thumbOf(k === 'tray' ? tray(1) : plug(1)), cases: LIFE, after: conclude('전기와 물건, 음식을 아끼는 작은 실천이 기후변화 대응이 돼요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['홍수·가뭄·더위에 <em>미리 대비</em>해요.', '숲을 만들고 햇빛·바람으로 전기를 만들어 <em>석유·석탄을 덜</em> 써요.', '걷기, 장바구니, 음식 남기지 않기처럼 <em>생활 속 실천</em>을 해요.', '<em>모두 함께</em> 꾸준히 하면 피해를 줄일 수 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => me(), opts: FIRST, q: '내가 <em>오늘부터 할 일</em> 하나를 골라 다짐을 말해 봐요.', wonders: ['우리 집 전기는 어디에서 올까?', '나무 한 그루는 무슨 일을 할까?', '전기 자동차는 어떻게 충전할까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 기후변화 대응 방법을 알아냈어요!`,
      qNames: { m0: '한 사람의 실천', m1: '나라만의 일', p0: '알맞은 방법', p1: '붙임딱지', p2: '내복' },
      preds: predsOf([['soc', SOC], ['life', LIFE]]),
      talk: ['오늘부터 할 일 하나를 정해 냉장고에 붙여 볼까?', '자기 전에 안 쓰는 플러그를 함께 찾아볼까? (플러그는 마른 손으로, 어른과 함께)'],
      limits: ['전기 자동차는 달릴 때 석유를 쓰지 않아요. 전기를 무엇으로 만드는지도 중요해요.', '한 사람의 실천만으로는 기후변화를 막기 어려워요. 나라·사회의 노력과 함께 가야 해요.'],
    });
  }
})();
