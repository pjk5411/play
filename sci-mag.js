/* =========================================================
   과학 탑 4학년 1학기 「자석의 이용」 (jaeverse 과학 박재국)
   차시 순서·실험 거리는 미래엔 과학 4-1 「자석의 이용」(8~27쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦.
   s4101 [4과09-01] 자석에 붙는 물체, 당기는 힘 (1·2차시)
   s4102 [4과09-02] 자석의 극 (3차시)
   s4103 [4과09-02] 자석과 자석, 고리 자석 (4차시)
   s4104 [4과09-02] 나침반과 자석 (5차시)
   s4105 [4과09-03] 자석의 이용과 장치 설계 (6·7차시)
   화살표(초록) = 힘의 방향(힘을 받는 물체에 그림), 점선 = 움직인 자국.
   자석 두 개 사이의 힘은 두 자석 모두에 같은 크기·반대 방향으로 그림.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'mg' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${sky()}${panel(60, 60, 680, 380)}${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 46)).join('')}`, label || lines.join(' '));
  const arrow = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 26, W = 18, bx = x2 - Math.cos(a) * L, by = y2 - Math.sin(a) * L; return `<path d="M${f(x1)} ${f(y1)}L${f(bx)} ${f(by)}" stroke="#16a34a" stroke-width="12" ${RJ}/><path d="M${f(x2)} ${f(y2)}L${f(bx - Math.sin(a) * W)} ${f(by + Math.cos(a) * W)}L${f(bx + Math.sin(a) * W)} ${f(by - Math.cos(a) * W)}Z" fill="#16a34a" stroke="#16a34a" stroke-width="3" ${RJ}/>`; };
  const trail = (x1, y1, x2, y2) => `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#64748b" stroke-width="6" stroke-dasharray="3 16" ${RJ}/>`;

  /* ---------- 물건 그림 ---------- */
  // 막대자석: 가운데 (x,y), flip 이면 N극이 오른쪽
  function bar(x, y, w = 260, hh = 70, o = {}) {
    const L = -w / 2, T = -hh / 2, left = o.flip ? ['#3b82f6', '#1d4ed8', 'S'] : ['#ef4444', '#b91c1c', 'N'], right = o.flip ? ['#ef4444', '#b91c1c', 'N'] : ['#3b82f6', '#1d4ed8', 'S'];
    const half = (x0, c) => `<rect x="${x0}" y="${T}" width="${w / 2}" height="${hh}" fill="${c[0]}" stroke="${c[1]}" stroke-width="4"/><rect x="${x0 + 6}" y="${T + 7}" width="${w / 2 - 12}" height="${hh * .18}" rx="4" fill="#fff" fill-opacity=".35"/>${o.plain ? '' : `<text x="${x0 + w / 4}" y="${hh * .2}" font-size="${hh * .58}" text-anchor="middle" fill="#fff">${c[2]}</text>`}`;
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${o.rot || 0})">${half(L, left)}${half(0, right)}</g>`;
  }
  const clip = (x, y, s = 1, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})"><path d="M-8 -18 V18 a9 9 0 0 0 18 0 V-22 a13 13 0 0 0 -26 0 V14" fill="none" stroke="#64748b" stroke-width="5" ${RJ}/></g>`;
  const nail = (x, y, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})" ${RJ}><rect x="-60" y="-7" width="108" height="14" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="4"/><path d="M48 -7 L68 0 L48 7Z" fill="#94a3b8" stroke="#475569" stroke-width="4"/><rect x="-72" y="-18" width="14" height="36" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="4"/></g>`;
  const wood = (x, y) => `<g transform="translate(${f(x)} ${f(y)})" ${RJ}><rect x="-66" y="-16" width="132" height="32" rx="6" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/><path d="M-54 -4 q30 -8 60 0 t50 0 M-48 7 q24 -5 50 0" fill="none" stroke="#8a5a2b" stroke-width="2.5"/></g>`;
  const can = (x, y) => `<g transform="translate(${f(x)} ${f(y)})" ${RJ}><path d="M-34 -50 Q-34 -58 0 -58 Q34 -58 34 -50 V46 Q34 56 0 56 Q-34 56 -34 46Z" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/><ellipse cx="0" cy="-51" rx="30" ry="7" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/><rect x="-34" y="-24" width="68" height="46" fill="#38bdf8" fill-opacity=".8"/><path d="M-22 -40 v82" stroke="#fff" stroke-width="7" opacity=".6"/></g>`;
  const coin = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="40" fill="#d4d4d8" stroke="#71717a" stroke-width="5"/><circle r="31" fill="none" stroke="#a1a1aa" stroke-width="3"/><text y="11" font-size="30" text-anchor="middle" fill="#52525b">100</text></g>`;
  const table = () => `<path d="M0 410 H800 V500 H0Z" fill="#e9c795"/><path d="M0 410 H800" stroke="#a67c46" stroke-width="6"/>`;

  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);

  /* =========================================================
     s4101 자석에 붙는 것, 떨어져서도 닿는 힘 [4과09-01]
     ========================================================= */
  if (has('s4101')) {
    const OBJ = { nail: [nail, '쇠못', true], wood: [wood, '나무 막대', false], can: [can, '알루미늄 캔', false], coin: [coin, '100원 동전', false] };
    // 자석을 위에서 가까이 가져갔다가 들어 올리기
    function test(k, p) {
      const [draw, name, sticks] = OBJ[k], down = ease(seg(p, 0, .45)), up = ease(seg(p, .6, 1));
      const my = 70 + down * 210 - up * 190, restY = k === 'can' ? 354 : k === 'coin' ? 370 : k === 'nail' ? 391 : 394;
      const top = k === 'can' ? 58 : k === 'coin' ? 40 : k === 'nail' ? 18 : 16;
      const stuck = sticks && p > .45, oy = stuck ? my + 35 + top : restY;
      return svg(`${sky()}${table()}${up > 0 && sticks ? trail(400, restY, 400, oy + top + 6) : ''}${draw(400, oy)}${bar(400, my)}${stuck && p < 1 ? arrow(500, oy + 30, 500, oy - 50) : ''}${p >= 1 ? chip(400, 462, sticks ? '자석에 붙어 올라왔어요' : '그대로 남았어요', 40, sticks ? '#047857' : '#b45309') : chip(400, 462, name, 36)}`, `${name}에 자석 대 보기`);
    }
    // 실에 묶은 클립: 'float' 조금 떨어뜨리기, 'sheet' 사이에 종이·플라스틱판, 'far' 멀리
    function gapTest(k, p) {
      const mx = 190, gapY = 250, peg = 640;
      let magX = mx, cx = 410, cy = gapY, sheet = '';
      if (k === 'float') { const t = ease(seg(p, 0, .6)); magX = 40 + t * 150; cy = 396 - ease(seg(p, .35, .75)) * 146; }
      if (k === 'sheet') { const t = ease(seg(p, .1, .7)); sheet = `<g transform="translate(360 ${f(-200 + t * 290)})"><rect x="-8" y="0" width="16" height="250" rx="4" fill="#5eead4" stroke="#0f766e" stroke-width="4"/>${chip(0, -14, '색종이·플라스틱판', 28)}</g>`; }
      if (k === 'far') { const t = ease(seg(p, .1, .7)); magX = mx - t * 110; cy = gapY + ease(seg(p, .45, .8)) * 146; }
      const thread = `<path d="M${peg} 404 Q${f((peg + cx) / 2)} ${f((404 + cy) / 2 + (cy > 380 ? 6 : 0))} ${cx + 34} ${f(cy)}" fill="none" stroke="#dc2626" stroke-width="4"/><rect x="${peg - 26}" y="394" width="52" height="16" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="3"/>`;
      const up = cy < 300, done = p >= 1;
      const msg = { float: '닿지 않았는데 클립이 떠 있어요', sheet: '사이에 넣어도 클립이 떠 있어요', far: '멀어지니 클립이 떨어졌어요' }[k];
      return svg(`${sky()}${table()}<rect x="${f(magX - 70)}" y="286" width="140" height="124" rx="10" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/>${bar(magX, gapY, 230, 66, { flip: true })}${thread}${clip(cx, cy, 1.4, 90)}${up && p > .05 ? arrow(cx + 16, cy - 56, cx - 66, cy - 56) : ''}${sheet}${done ? chip(400, 462, msg, 38, k === 'far' ? '#b45309' : '#047857') : ''}`, '실에 묶은 클립과 자석');
    }
    const gapStart = () => svg(`${sky()}${table()}${bar(190, 377, 230, 66, { flip: true })}${clip(410, 400, 1.4, 90)}<path d="M640 404 L444 400" stroke="#dc2626" stroke-width="4"/><rect x="614" y="394" width="52" height="16" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="3"/>${chip(400, 90, '실에 묶은 클립', 40)}`, '실 끝에 묶은 클립과 막대자석');
    const hookArt = () => svg(`${sky()}${table()}${bar(400, 110)}${nail(130, 391)}${coin(330, 370)}${can(510, 354)}${wood(690, 394)}`, '막대자석과 쇠못, 동전, 캔, 나무 막대');
    const FIRST = ['금속은 모두 자석에 붙어요', '철로 만든 것이 붙어요', '가벼운 것이 붙어요', '아직 잘 모르겠어요'];
    const PICK = [['Y', '붙어요'], ['N', '안 붙어요']];
    const T = (k, q, whys, ans, what, note_) => ({ k, btn: OBJ[k][1], q, picks: PICK, whys, go: '🧲 자석 대 보기', ans: [ans], ms: 3200, play: p => test(k, p), result: { name: OBJ[k][1], what, note: note_ } });
    const KNOW = [
      T('nail', '<em>쇠못</em>에 자석을 대면?', ['철로 만들어서', '뾰족해서', '금속이라서', '그냥 그럴 것 같아서'], 'Y', '자석에 붙었어요', '철로 만든 물체'),
      T('wood', '<em>나무 막대</em>에 자석을 대면?', ['철이 아니라서', '가벼워서', '갈색이라서', '그냥 그럴 것 같아서'], 'N', '붙지 않았어요', '나무'),
    ];
    const HARD = [
      T('can', '<em>알루미늄 캔</em>도 반짝이는 금속이에요. 자석을 대면?', ['금속은 다 붙어서', '철이 아니라서', '속이 비어서', '그냥 그럴 것 같아서'], 'N', '붙지 않았어요', '금속이지만 철이 아니에요'),
      T('coin', '<em>100원 동전</em>에 자석을 대면?', ['금속은 다 붙어서', '철이 아니라서', '납작해서', '그냥 그럴 것 같아서'], 'N', '붙지 않았어요', '구리와 니켈을 섞어 만들었어요'),
    ];
    const GP = [['A', '떠 있어요'], ['B', '떨어져요']];
    const DIST = [
      { k: 'float', btn: '✋ 안 닿게', q: '실에 묶은 클립을 자석에 <em>닿지 않게</em> 조금 떨어뜨려 두면?', picks: GP, whys: ['떨어져도 힘이 닿아서', '닿아야만 붙어서', '클립이 무거워서', '그냥 그럴 것 같아서'], go: '👀 해 보기', ans: ['A'], ms: 3200, play: p => gapTest('float', p), result: { name: '안 닿게', what: '클립이 공중에 떠 있었어요', note: '떨어져 있어도 당겨요' } },
      { k: 'sheet', btn: '📄 사이에 넣기', q: '뜬 클립과 자석 사이에 <em>색종이나 얇은 플라스틱판</em>을 넣으면?', picks: GP, whys: ['힘이 종이를 지나가서', '종이가 막아서', '바람이 불어서', '그냥 그럴 것 같아서'], go: '👉 넣어 보기', ans: ['A'], ms: 3200, play: p => gapTest('sheet', p), result: { name: '사이에 넣기', what: '클립이 계속 떠 있었어요', note: '종이·플라스틱을 사이에 두어도 당겨요' } },
      { k: 'far', btn: '📏 멀리', q: '자석을 클립에서 <em>더 멀리</em> 옮기면?', picks: GP, whys: ['자석 힘은 어디든 같아서', '멀면 힘이 약해서', '실이 잡아 줘서', '그냥 그럴 것 같아서'], go: '👉 옮겨 보기', ans: ['B'], ms: 3200, play: p => gapTest('far', p), result: { name: '멀리', what: '클립이 툭 떨어졌어요', note: '멀어지면 힘이 약해져요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>금속</em>은 모두 자석에 붙어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['알루미늄 캔은 어땠나요?'], why: '맞아요! <em>철</em>처럼 자석에 붙는 금속도 있지만, 알루미늄 캔이나 동전은 붙지 않았어요.', art: s => s ? test('can', 1) : talk('“금속은 모두', '자석에 붙어.”') },
      { q: '친구가 말해요. “자석은 <em>닿아야만</em> 당길 수 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['실에 묶은 클립은 자석에 닿았나요?'], why: '맞아요! 자석의 힘은 <em>떨어져 있어도</em> 작용해요. 다만 멀어지면 약해져요.', art: s => s ? gapTest('float', 1) : talk('“자석은 닿아야만', '당길 수 있어.”') },
    ];
    const scissors = s => svg(`${sky()}<g ${RJ}><path d="M150 216 L470 262 L462 286 L150 232Z" fill="#cbd5e1" stroke="#475569" stroke-width="5"/><path d="M150 292 L470 250 L462 226 L150 276Z" fill="#e2e8f0" stroke="#475569" stroke-width="5"/><circle cx="560" cy="196" r="62" fill="none" stroke="#f472b6" stroke-width="30"/><circle cx="560" cy="316" r="62" fill="none" stroke="#f472b6" stroke-width="30"/><path d="M462 280 L512 230 M462 232 L512 282" stroke="#f472b6" stroke-width="28"/><circle cx="460" cy="256" r="9" fill="#475569"/></g>${s ? bar(230, 150, 190, 60, { rot: 90 }) + chip(330, 440, '철로 된 날에 붙어요', 38, '#047857') : chip(400, 440, '날은 쇠, 손잡이는 플라스틱', 38)}`, '날은 쇠로, 손잡이는 플라스틱으로 된 가위');
    const Q_PRAC = [
      { q: '<em>가위</em>에 자석을 대면 어느 곳에 붙을까요?', opts: ['쇠로 된 날', '플라스틱 손잡이', '아무 데도 안 붙어요'], ans: '쇠로 된 날', hints: ['한 물건 안에도 여러 재료가 있어요.'], why: '맞아요! 같은 물건이라도 <em>철로 된 부분</em>에만 붙어요.', art: s => scissors(s) },
      { q: '물이 든 유리컵 속의 <em>쇠 클립</em>을, 손을 적시지 않고 꺼내려면?', opts: ['컵 바깥에서 자석을 대고 위로 끌어 올려요', '컵을 세게 흔들어요', '나무 막대로 저어요'], ans: '컵 바깥에서 자석을 대고 위로 끌어 올려요', hints: ['자석의 힘은 유리를 사이에 두고도 작용할까요?'], why: '맞아요! 자석의 힘은 <em>유리와 물</em>을 사이에 두고도 작용해요.', art: () => svg(`${sky()}<path d="M290 110 L310 430 Q312 446 330 446 H470 Q488 446 490 430 L510 110" fill="#d6efff" stroke="#6aa9d6" stroke-width="7" ${RJ}/><path d="M298 200 H502 L489 428 Q487 440 470 440 H330 Q313 440 311 428Z" fill="#93c5fd" fill-opacity=".7"/>${clip(400, 420, 1.3, 75)}`, '물컵 속 클립') },
      { q: '재활용장에서 <em>철 캔</em>만 골라내는 가장 쉬운 방법은?', opts: ['자석을 대 봐요', '색깔을 봐요', '냄새를 맡아요'], ans: '자석을 대 봐요', hints: ['철만 무엇에 붙을까요?'], why: '맞아요! <em>철</em>은 자석에 붙고 알루미늄은 붙지 않아요.', art: s => s ? test('nail', 1) : svg(`${sky()}${can(280, 270)}${can(520, 270)}${chip(400, 440, '두 캔 중 어느 것이 철일까?', 36)}`, '똑같아 보이는 두 캔') },
    ];
    window.SROOM.add({
      id: 's4101', labStep: 3, reviewLabel: '🔍 대 보기 다시 하기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 책상 위에 <em>자석</em>이 있어요. 무엇이 착 붙을까?`, sub: '먼저 생각하고 하나씩 대 봐요!' }),
        S_.first({ art: hookArt, q: '<em>자석에 붙는 것</em>은 어떤 것일까요?', opts: FIRST }),
        S_.trials({ key: 'know', head: '먼저 <em>쇠못</em>과 <em>나무 막대</em>에 대 봐요.', art: k => k ? test(k, 0) : hookArt(), thumb: k => thumbOf(test(k, 1)), cases: KNOW, after: conclude('쇠못은 붙고 나무는 붙지 않았어요.') }),
        S_.trials({ key: 'hard', head: '그럼 <em>금속</em>이면 다 붙을까요?', art: k => k ? test(k, 0) : hookArt(), thumb: k => thumbOf(test(k, 1)), cases: HARD, after: conclude('알루미늄 캔과 100원 동전은 금속인데도 붙지 않았어요.') }),
        S_.trials({ key: 'dist', cols: 'c3', head: '이번에는 자석과 클립을 <em>떨어뜨려</em> 봐요.', art: k => k ? gapTest(k, 0) : gapStart(), thumb: k => thumbOf(gapTest(k, 1)), cases: DIST, after: conclude('힘은 떨어져 있어도 작용하지만, 멀어지면 약해져요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>철</em>로 만든 물체는 자석에 붙어요.', '유리, 나무, 플라스틱은 붙지 않아요. 알루미늄 캔처럼 <em>안 붙는 금속</em>도 있어요.', '자석과 철 사이에는 <em>서로 당기는 힘</em>이 있어요. 조금 떨어져도, 종이를 사이에 두어도요.', '자석에서 <em>멀어질수록</em> 힘은 약해져요.'], art: i => [test('nail', 1), test('can', 1), gapTest('sheet', 1), gapTest('far', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '동생에게 <em>자석에 붙는 것과 자석의 힘</em>을, 해 본 것을 넣어 말해 봐요.', wonders: ['왜 철만 잘 붙을까?', '아주 센 자석은 어디에 쓸까?', '자석 힘은 얼마나 멀리 갈까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 자석에 붙는 것을 가려냈어요!`,
      qNames: { m0: '금속은 다 붙나', m1: '닿아야만 하나', p0: '컵 속 클립', p1: '철 캔 고르기' },
      preds: predsOf([['know', KNOW], ['hard', HARD], ['dist', DIST]]),
      talk: ['냉장고, 문손잡이, 숟가락에 자석을 같이 대 보고 먼저 맞혀 볼까?', '“금속인데 안 붙은 것은 뭐였어?”'],
      limits: ['자석과 클립은 서로 같은 크기로 당겨요. 그림의 화살표는 클립이 받는 힘만 그렸어요.', '스테인리스처럼 종류에 따라 붙기도 하고 안 붙기도 하는 금속이 있어요.', '거리와 힘의 크기는 견주어 보이려고 정한 그림이에요.'],
    });
  }

  /* =========================================================
     s4102 자석의 극 [4과09-02]
     ========================================================= */
  if (has('s4102')) {
    const pile = () => Array.from({ length: 14 }, (_, i) => clip(170 + i * 34, 396 + (i % 3) * 6, .8, 70 + (i * 37) % 50)).join('');
    function dip(k, p) {
      const down = ease(seg(p, 0, .4)), up = ease(seg(p, .55, 1)), end = k === 'end';
      const y = 80 + down * 260 - up * 230, got = p > .45;
      // 끝: 양 끝에 클립이 줄줄이, 가운데: 거의 안 붙음
      const hang = got ? (end ? [-118, -96, 96, 118].map((dx, i) => [0, 1, 2].map(j => clip(400 + dx + (i % 2 ? 4 : -4) * j, y + 60 + j * 38, .8, j % 2 ? 8 : -8)).join('')).join('') : clip(392, y + 60, .8, 6)) : '';
      return svg(`${sky()}${table()}${end && got ? Array.from({ length: 4 }, (_, i) => clip(250 + i * 100, 398, .8, 80)).join('') : pile()}${hang}${bar(400, y)}${end ? '' : `<path d="M400 ${f(y - 86)} v36 m-14 -16 l14 18 14 -18" fill="none" stroke="#475569" stroke-width="7" ${RJ}/>`}${p >= 1 ? chip(400, 462, end ? '양 끝에 많이 붙었어요' : '가운데에는 거의 안 붙어요', 38, end ? '#047857' : '#b45309') : ''}`, end ? '막대자석의 양 끝을 클립 더미에 대기' : '막대자석의 가운데를 클립 더미에 대기');
    }
    const horse = (x, y) => `<g transform="translate(${f(x - 400)} ${f(y - 190)})" ${RJ}><path d="M310 300 V170 A90 90 0 0 1 400 80 V140 A30 30 0 0 0 370 170 V300Z" fill="#ef4444" stroke="#b91c1c" stroke-width="5"/><path d="M400 80 A90 90 0 0 1 490 170 V300 H430 V170 A30 30 0 0 0 400 140Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="5"/><text x="340" y="262" font-size="40" text-anchor="middle" fill="#fff">N</text><text x="460" y="262" font-size="40" text-anchor="middle" fill="#fff">S</text></g>`;
    // 다른 모양 자석: 'horse' 말굽, 'rod' 둥근기둥
    function shape(k, p) {
      const down = ease(seg(p, 0, .4)), up = ease(seg(p, .55, 1)), got = p > .45, h = k === 'horse';
      const y = h ? 130 + down * 150 - up * 140 : 90 + down * 260 - up * 220;
      const tips = h ? [[-72, 112], [-50, 112], [50, 112], [72, 112]] : [[-148, 8], [-126, 20], [126, 20], [148, 8]];
      const hang = got ? tips.map(([dx, dy], i) => [0, 1].map(j => clip(400 + dx + (i < 2 ? -6 : 6) * j, y + dy + 22 + j * 36, .8, j ? 10 : -6)).join('')).join('') : '';
      const mag = h ? horse(400, y) : `${bar(400, y, 300, 44)}<ellipse cx="550" cy="${f(y)}" rx="9" ry="22" fill="#93c5fd" stroke="#1d4ed8" stroke-width="4"/>`;
      return svg(`${sky()}${table()}${got ? '' : pile()}${got ? [250, 390, 530].map(x => clip(x, 398, .8, 80)).join('') : ''}${hang}${mag}${p >= 1 ? chip(400, 462, '두 끝에 몰려 붙었어요', 38, '#047857') : chip(400, 56, h ? '말굽 모양 자석' : '둥근기둥 모양 자석', 36)}`, h ? '말굽 모양 자석을 클립에 대기' : '둥근기둥 모양 자석을 클립에 대기');
    }
    const cut = s => svg(`${sky()}${bar(400, 140, 360, 76)}${s ? `<path d="M400 190 v60 m-18 -22 l18 22 18 -22" fill="none" stroke="#475569" stroke-width="8" ${RJ}/>${bar(240, 340, 190, 76)}${bar(560, 340, 190, 76)}${chip(400, 456, '조각마다 N극과 S극이 있어요', 36, '#047857')}` : `<path d="M400 70 v150" stroke="#475569" stroke-width="7" stroke-dasharray="12 12"/>${chip(400, 320, '✂️ 반으로 자르면?', 40)}`}`, s ? '자른 조각마다 두 극' : '막대자석을 반으로 자르기');
    const hookArt = () => svg(`${sky()}${table()}${pile()}${bar(400, 150, 300, 76, { plain: true })}${chip(400, 62, '클립은 어디에 붙을까?', 40)}`, '막대자석과 클립 더미');
    const FIRST = ['가운데에 가장 많이 붙어요', '양쪽 끝에 많이 붙어요', '어디나 똑같이 붙어요', '아직 잘 모르겠어요'];
    const WHERE = [
      { k: 'mid', btn: '가운데 대기', q: '자석의 <em>가운데</em>를 클립에 대면?', picks: [['L', '많이 붙어요'], ['F', '거의 안 붙어요']], whys: ['가운데가 가장 커서', '끝이 힘이 세서', '어디나 똑같아서', '그냥 그럴 것 같아서'], go: '🧲 대고 들기', ans: ['F'], ms: 3400, play: p => dip('mid', p), result: { name: '가운데', what: '거의 붙지 않았어요', note: '가운데는 힘이 약해요' } },
      { k: 'end', btn: '양 끝 대기', q: '자석의 <em>양 끝</em>을 클립에 대면?', picks: [['L', '많이 붙어요'], ['F', '거의 안 붙어요']], whys: ['끝에서 힘이 세서', '끝이 뾰족해서', '끝은 좁아서', '그냥 그럴 것 같아서'], go: '🧲 대고 들기', ans: ['L'], ms: 3400, play: p => dip('end', p), result: { name: '양 끝', what: '클립이 줄줄이 붙었어요', note: '양 끝의 힘이 세요' } },
    ];
    const SP = [['T', '두 곳에 몰려요'], ['A', '온몸에 고루 붙어요']];
    const SHAPE = [['horse', '🧲 말굽 자석', '말굽 모양'], ['rod', '🥢 둥근기둥', '둥근기둥 모양']].map(([k, btn, n]) => ({ k, btn, q: `<em>${n}</em> 자석에는 클립이 어떻게 붙을까?`, picks: SP, whys: ['모양이 달라도 극이 있어서', '온몸이 자석이라서', '끝이 좁아서', '그냥 그럴 것 같아서'], go: '🧲 대고 들기', ans: ['T'], ms: 3400, play: p => shape(k, p), result: { name: n, what: '두 끝에 몰려 붙었어요', note: '극은 두 곳' } }));
    const Q_MYTH = [
      { q: '친구가 말해요. “자석을 반으로 자르면 <em>N극만 있는 조각</em>이 생겨.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['자석의 극은 몇 개였나요?'], why: '맞아요! 잘라도 조각마다 <em>N극과 S극</em>이 함께 있어요.', art: s => cut(s) },
    ];
    const Q_PRAC = [
      { q: '자석의 <em>극</em>은 몇 개일까요?', opts: ['두 개', '한 개', '아주 많아요'], ans: '두 개', keepOrder: true, hints: ['클립이 몰린 곳을 세어 봐요.'], why: '맞아요! 어떤 자석이든 극은 <em>N극과 S극, 두 개</em>예요.', art: s => s ? shape('horse', 1) : hookArt() },
      { q: '막대자석에서 클립이 <em>가장 많이</em> 붙는 곳은?', opts: ['양쪽 끝', '가운데', '어디나 똑같이'], ans: '양쪽 끝', hints: ['아까 어디에 줄줄이 붙었나요?'], why: '맞아요! 당기는 힘이 가장 큰 양 끝을 <em>자석의 극</em>이라고 해요.', art: s => s ? dip('end', 1) : hookArt() },
    ];
    window.SROOM.add({
      id: 's4102', labStep: 2, reviewLabel: '🔍 클립 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>막대자석</em>을 클립 더미에 가져가면 클립은 어디에 붙을까?`, sub: '자석 몸의 어디가 센지 찾아봐요!' }),
        S_.first({ art: hookArt, q: '클립은 자석의 <em>어디에</em> 많이 붙을까요?', opts: FIRST }),
        S_.trials({ key: 'where', head: '<em>가운데</em>와 <em>양 끝</em>을 하나씩 대 봐요.', art: k => k ? dip(k, 0) : hookArt(), thumb: k => thumbOf(dip(k, 1)), cases: WHERE, after: conclude('클립은 양 끝에 많이 붙었어요. 당기는 힘이 가장 큰 이 두 곳을 자석의 극이라고 해요. 하나는 N극, 다른 하나는 S극이에요.') }),
        S_.trials({ key: 'shape', head: '<em>모양이 다른 자석</em>은 어떨까요?', art: k => k ? shape(k, 0) : svg(`${sky()}${horse(400, 220)}`, '말굽 자석'), thumb: k => thumbOf(shape(k, 1)), cases: SHAPE, after: conclude('모양이 달라도 클립이 몰려 붙는 극은 두 곳이었어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['당기는 힘이 가장 큰 곳을 <em>자석의 극</em>이라고 해요.', '자석의 극은 <em>늘 두 개</em>, N극과 S극이에요.', '막대자석의 극은 <em>양쪽 끝</em>에 있어요.', '말굽·둥근기둥처럼 <em>모양이 달라도</em> 극에 많이 붙어요.'], art: i => [dip('end', 1), cut(true), dip('end', 1), shape('horse', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '친구에게 <em>자석의 극</em>이 무엇인지, 해 본 것을 넣어 말해 봐요.', wonders: ['동그란 자석의 극은 어디일까?', '가운데는 왜 안 붙을까?', '자석을 아주 잘게 자르면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 자석의 극을 찾았어요!`,
      qNames: { m0: '자르면 한 극?', p0: '극의 개수', p1: '가장 센 곳' },
      preds: predsOf([['where', WHERE], ['shape', SHAPE]]),
      talk: ['집에 있는 자석에 클립을 붙여 보고 극이 어디인지 먼저 맞혀 볼까?', '“클립이 몰린 곳은 몇 군데였어?”'],
      limits: ['붙는 클립의 수는 견주어 보이려고 정한 그림이에요.', '동그란 자석은 보통 넓은 두 면이 극이에요.'],
    });
  }

  /* =========================================================
     s4103 자석과 자석, 고리 자석 [4과09-02]
     ========================================================= */
  if (has('s4103')) {
    // 두 자석: 'NN' 'NS' 'SS'
    function pair(k, p) {
      const same = k !== 'NS', t = ease(seg(p, .35, 1));
      // 왼쪽 자석의 오른쪽 끝, 오른쪽 자석의 왼쪽 끝이 k 의 두 글자
      const leftFlip = k[0] === 'N', rightFlip = k[1] === 'S';
      const gap = 110, lx = 250 - (same ? t * 90 : -t * (gap / 2 - 2)), rx = 550 + (same ? t * 90 : -t * (gap / 2 - 2));
      const y = 250;
      const arrows = p > .35 ? (same ? arrow(lx - 40, y - 80, lx - 130, y - 80) + arrow(rx + 40, y - 80, rx + 130, y - 80) : arrow(lx - 30, y - 80, lx + 60, y - 80) + arrow(rx + 30, y - 80, rx - 60, y - 80)) : '';
      return svg(`${sky()}${table()}${t > 0 && same ? trail(250, 330, lx + 30, 330) + trail(550, 330, rx - 30, 330) : ''}${bar(lx, y, 190, 66, { flip: leftFlip })}${bar(rx, y, 190, 66, { flip: rightFlip })}${arrows}${chip(400, 80, `${k[0]}극 과 ${k[1]}극`, 40)}${p >= 1 ? chip(400, 462, same ? '서로 밀어냈어요' : '서로 끌어당겨 붙었어요', 40, same ? '#b45309' : '#047857') : ''}`, `${k[0]}극과 ${k[1]}극을 마주 보게 놓기`);
    }
    // 고리 자석 탑: 'same' 같은 극이 마주, 'diff' 다른 극이 마주
    const ringM = (y, col, edge) => `<g transform="translate(400 ${f(y)})" ${RJ}><rect x="-110" y="-28" width="220" height="56" rx="24" fill="${col}" stroke="${edge}" stroke-width="6"/><rect x="-92" y="-18" width="184" height="10" rx="5" fill="#fff" fill-opacity=".35"/></g>`;
    function ring(k, p) {
      const same = k === 'same', t = seg(p, 0, .7), end = same ? 236 : 330;
      const y = 120 + ease(t) * (end - 120) + (same ? Math.sin(t * Math.PI * 5) * 20 * (1 - t) * (t > 0 ? 1 : 0) : 0);
      const stand = `<rect x="388" y="70" width="24" height="340" rx="10" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/><ellipse cx="400" cy="420" rx="160" ry="26" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/>`;
      const arrows = p >= .7 ? (same ? arrow(545, y, 545, y - 80) + arrow(545, 386, 545, 466) : arrow(545, y - 30, 545, y + 40) + arrow(545, 400, 545, 340)) : '';
      return svg(`${sky()}${stand}${ringM(386, '#a78bfa', '#6d28d9')}${ringM(y, '#4ade80', '#15803d')}${chip(150, f(y + 12), `아랫면 ${same ? 'N' : 'S'}극`, 34)}${chip(150, 398, '윗면 N극', 34)}${arrows}${p >= 1 ? chip(650, 200, same ? '떠 있어요' : '딱 붙었어요', 34, same ? '#b45309' : '#047857') : ''}`, same ? '같은 극이 마주 보게 고리 자석 끼우기' : '다른 극이 마주 보게 고리 자석 끼우기');
    }
    const hookArt = () => svg(`${sky()}<rect x="388" y="90" width="24" height="320" rx="10" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/><ellipse cx="400" cy="420" rx="160" ry="26" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/>${ringM(386, '#a78bfa', '#6d28d9')}${ringM(236, '#4ade80', '#15803d')}${chip(400, 56, '위의 고리는 왜 떠 있을까?', 40)}`, '막대에 끼운 고리 자석 하나가 공중에 떠 있는 모습');
    const FIRST = ['보이지 않는 실이 있어요', '자석끼리 밀어내서예요', '초록 고리가 가벼워서예요', '아직 잘 모르겠어요'];
    const P2 = [['A', '끌어당겨요'], ['R', '밀어내요']];
    const PAIR = [['NN', 'R'], ['NS', 'A'], ['SS', 'R']].map(([k, a]) => ({ k, btn: `${k[0]}극 · ${k[1]}극`, q: `<em>${k[0]}극</em>과 <em>${k[1]}극</em>을 마주 보게 하면?`, picks: P2, whys: ['같은 극이라서', '다른 극이라서', '자석은 늘 붙어서', '그냥 그럴 것 같아서'], go: '👀 가까이 가져가기', ans: [a], ms: 2800, play: p => pair(k, p), result: { name: `${k[0]}극과 ${k[1]}극`, what: a === 'A' ? '서로 끌어당겼어요' : '서로 밀어냈어요', note: a === 'A' ? '다른 극' : '같은 극' } }));
    const RP = [['F', '떠 있어요'], ['S', '딱 붙어요']];
    const RING = [['same', '같은 극 마주', 'F'], ['diff', '다른 극 마주', 'S']].map(([k, btn, a]) => ({ k, btn, q: `고리 자석을 <em>${k === 'same' ? '같은' : '다른'} 극</em>끼리 마주 보게 끼우면?`, picks: RP, whys: ['같은 극은 밀어내서', '다른 극은 당겨서', '고리라서', '그냥 그럴 것 같아서'], go: '👇 끼워 보기', ans: [a], ms: 3400, play: p => ring(k, p), result: { name: btn, what: a === 'F' ? '위 고리가 떠 있었어요' : '두 고리가 딱 붙었어요', note: a === 'F' ? '서로 밀어요' : '서로 당겨요' } }));
    const Q_MYTH = [
      { q: '친구가 말해요. “자석끼리는 <em>언제나 서로 당겨</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['N극끼리는 어땠나요?'], why: '맞아요! <em>같은 극</em>끼리는 밀고, <em>다른 극</em>끼리만 당겨요.', art: s => s ? pair('NN', 1) : talk('“자석끼리는', '언제나 당겨.”') },
    ];
    const Q_PRAC = [
      { q: '극을 모르는 자석 ㉮의 한쪽 끝을 <em>N극</em>에 가까이 했더니 <em>밀려났어요</em>. 그 끝은?', opts: ['N극', 'S극', '극이 아니에요'], ans: 'N극', hints: ['어떤 극끼리 밀어냈나요?'], why: '맞아요! 밀어내는 것은 <em>같은 극</em>끼리라서 그 끝은 N극이에요.', art: s => s ? pair('NN', 1) : svg(`${sky()}${bar(250, 250, 190, 66, { flip: true })}<g transform="translate(550 250)"><rect x="-95" y="-33" width="190" height="66" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/><text y="14" font-size="40" text-anchor="middle" fill="#334155">㉮</text></g>`, '극을 모르는 자석') },
      { q: '아래 고리의 윗면이 <em>S극</em>이고, 위 고리가 <em>떠 있어요</em>. 위 고리의 아랫면은?', opts: ['S극', 'N극', '알 수 없어요'], ans: 'S극', hints: ['떠 있다는 것은 밀고 있다는 뜻이에요.'], why: '맞아요! 떠 있으면 서로 <em>밀고 있으니</em> 같은 극, S극이에요.', art: s => s ? svg(`${sky()}<rect x="388" y="90" width="24" height="320" rx="10" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/>${ringM(386, '#f87171', '#b91c1c')}${ringM(236, '#4ade80', '#15803d')}${chip(170, 248, '아랫면 S극', 36)}${chip(170, 398, '윗면 S극', 36)}`, '같은 극이 마주 본 고리 자석') : svg(`${sky()}<rect x="388" y="90" width="24" height="320" rx="10" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/>${ringM(386, '#f87171', '#b91c1c')}${ringM(236, '#4ade80', '#15803d')}${chip(170, 248, '아랫면 ?', 36)}${chip(170, 398, '윗면 S극', 36)}`, '윗면이 S극인 고리 위에 떠 있는 고리') },
    ];
    window.SROOM.add({
      id: 's4103', labStep: 3, reviewLabel: '🔍 고리 자석 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 막대에 끼운 <em>고리 자석</em> 하나가 둥둥 떠 있어요. 마술일까?`, sub: '자석 두 개를 가까이 해서 밝혀 봐요!' }),
        S_.first({ art: hookArt, q: '위의 고리는 왜 <em>떠 있을까요</em>?', opts: FIRST }),
        S_.trials({ key: 'pole', cols: 'c3', head: '먼저 <em>막대자석</em> 두 개를 극끼리 마주 보게 해 봐요.', art: k => k ? pair(k, 0) : pair('NS', 0), thumb: k => thumbOf(pair(k, 1)), cases: PAIR, after: conclude('같은 극끼리는 밀어내고, 다른 극끼리는 끌어당겨요.') }),
        S_.trials({ key: 'ring', head: '이제 <em>고리 자석</em>이에요. 고리 자석의 극은 양쪽 둥근 면에 있어요.', art: k => k ? ring(k, 0) : hookArt(), thumb: k => thumbOf(ring(k, 1)), cases: RING, after: conclude('떠 있던 고리는 같은 극끼리 밀어내고 있었어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>같은 극</em>끼리는 서로 <em>미는 힘</em>이 있어요.', '<em>다른 극</em>끼리는 서로 <em>당기는 힘</em>이 있어요.', '<em>고리 자석</em>의 극은 양쪽 둥근 면에 있어요.', '밀거나 당기는 것을 보면 <em>모르는 극</em>도 알아낼 수 있어요.'], art: i => [pair('NN', 1), pair('NS', 1), ring('diff', 1), ring('same', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>떠 있는 고리 자석의 비밀</em>을 동생에게 설명해 봐요.', wonders: ['고리를 더 쌓으면 어떻게 될까?', '기차도 자석으로 띄울 수 있을까?', '왜 같은 극은 밀어낼까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 떠 있는 고리의 비밀을 풀었어요!`,
      qNames: { m0: '늘 당길까', p0: '모르는 극 알아내기', p1: '떠 있는 고리의 극' },
      preds: predsOf([['pole', PAIR], ['ring', RING]]),
      talk: ['자석 두 개를 천천히 가까이 하며 손의 느낌을 말해 볼까?', '“밀어낼 때 손에 어떤 느낌이었어?”'],
      limits: ['막대자석 두 개는 서로 같은 크기의 힘을 주고받아요.', '떠 있는 고리는 밀어내는 힘과 고리의 무게가 서로 비겨서 멈춰 있어요. 그림의 화살표는 자석 힘만 그렸어요.', '다른 극끼리 붙일 때 손가락이 끼지 않게 해 주세요.'],
    });
  }

  /* =========================================================
     s4104 나침반과 자석 [4과09-02]
     ========================================================= */
  if (has('s4104')) {
    const compass = (x, y, r, ang) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="#475569" stroke-width="7"/><text y="${-r + 30}" font-size="26" text-anchor="middle" fill="#475569">북</text><g transform="rotate(${f(ang)})"><path d="M0 ${-r * .72} L12 0 H-12Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" ${RJ}/><path d="M0 ${r * .72} L12 0 H-12Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3" ${RJ}/></g><circle r="7" fill="#1f2937"/></g>`;
    // 'n' N극 가까이, 's' S극 가까이, 'away' 가까웠던 자석 치우기
    function near(k, p) {
      const away = k === 'away', t = ease(seg(p, 0, .7)), turn = ease(seg(p, .35, 1));
      const mx = away ? 570 + t * 330 : 900 - t * 330;
      const ang = k === 'n' ? -90 * turn : away ? 90 * (1 - turn) : 90 * turn;
      const msg = { n: '빨간 쪽이 자석 반대쪽으로 돌았어요', s: '빨간 쪽이 자석 쪽으로 돌았어요', away: '바늘이 다시 북쪽으로 돌아왔어요' }[k];
      return svg(`${sky()}${compass(280, 250, 150, ang)}${bar(mx, 250, 230, 62, { flip: k !== 'n' })}${p >= 1 ? chip(400, 462, msg, 36, '#047857') : ''}`, k === 'n' ? '나침반에 자석의 N극 가까이 하기' : k === 's' ? '나침반에 자석의 S극 가까이 하기' : '나침반에서 자석 치우기');
    }
    const forest = () => svg(`${sky('#e8f7e0')}${[[90, 150], [190, 90], [660, 120], [720, 220], [110, 330], [640, 360]].map(([x, y]) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M0 -70 L48 10 H-48Z" fill="#22a05a" stroke="#14653a" stroke-width="4"/><path d="M0 -34 L58 56 H-58Z" fill="#2cb56a" stroke="#14653a" stroke-width="4"/><rect x="-9" y="56" width="18" height="30" fill="#8a5a2b"/></g>`).join('')}<g transform="translate(400 260)" ${RJ}><path d="M-130 -80 L-44 -104 L44 -80 L130 -104 V90 L44 114 L-44 90 L-130 114Z" fill="#fef3c7" stroke="#b45309" stroke-width="5"/><path d="M-44 -104 V90 M44 -80 V114" stroke="#d6a14e" stroke-width="3"/><path d="M-96 60 q40 -70 90 -40 t90 -54" fill="none" stroke="#dc2626" stroke-width="7" stroke-dasharray="14 14"/></g>${chip(400, 462, '어느 쪽이 북쪽일까?', 40)}`, '숲속에서 지도를 펼친 모습');
    const rest = () => svg(`${sky()}${compass(400, 250, 170, 0)}`, '바늘이 북쪽을 가리키는 나침반');
    const two = s => svg(`${sky()}${s ? `${compass(400, 150, 110, 0)}${compass(400, 372, 110, 0)}${chip(620, 270, '위 바늘의 아래쪽(S)', 28)}${chip(620, 306, '아래 바늘의 위쪽(N)', 28)}` : `${compass(230, 260, 150, 0)}${compass(570, 260, 150, 0)}${chip(400, 60, '바늘 두 개를 가까이 하면?', 38)}`}`, '나침반 두 개');
    const FIRST = ['바늘은 꼼짝하지 않아요', '바늘이 자석 때문에 움직여요', '바늘이 빙글빙글 계속 돌아요', '아직 잘 모르겠어요'];
    const NP = [['T', '빨간 쪽이 자석 쪽으로'], ['O', '빨간 쪽이 반대쪽으로']];
    const POLE = [['n', 'N극 가까이', 'O', '빨간 쪽이 반대로 돌았어요', '흰(파란) 쪽이 N극에 끌려요'], ['s', 'S극 가까이', 'T', '빨간 쪽이 자석 쪽으로 돌았어요', '빨간 쪽이 S극에 끌려요']].map(([k, btn, a, what, note_]) => ({ k, btn, q: `나침반에 자석의 <em>${k === 'n' ? 'N극' : 'S극'}</em>을 가까이 하면 빨간 바늘은?`, picks: NP, whys: ['바늘도 자석이라서', '같은 극은 밀어서', '다른 극은 당겨서', '그냥 그럴 것 같아서'], go: '👉 가까이 하기', ans: [a], ms: 3200, play: p => near(k, p), result: { name: btn, what, note: note_ } }));
    const AWAY = [{ k: 'away', btn: '✋ 자석 치우기', q: '자석을 다시 <em>멀리</em> 치우면 바늘은?', picks: [['B', '북쪽으로 돌아와요'], ['K', '그대로 있어요']], whys: ['원래 북쪽을 가리키던 거라서', '한번 돌면 그대로라서', '자석이 기억해서', '그냥 그럴 것 같아서'], go: '✋ 치워 보기', ans: ['B'], ms: 3200, play: p => near('away', p), result: { name: '자석 치우기', what: '다시 북쪽을 가리켰어요', note: '원래 방향으로' } }];
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>나침반 바늘</em>은 자석이 아니야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['자석의 극에 따라 바늘은 밀리기도 당겨지기도 했어요.'], why: '맞아요! 나침반 바늘은 <em>작은 자석</em>이에요. 그래서 자석의 극과 밀고 당겨요.', art: s => s ? near('s', 1) : talk('“나침반 바늘은', '자석이 아니야.”') },
    ];
    const Q_PRAC = [
      { q: '나침반으로 <em>바른 방향</em>을 알려면?', opts: ['자석에서 멀리 두고 평평하게 놓아요', '자석 옆에 놓아요', '세게 흔들어요'], ans: '자석에서 멀리 두고 평평하게 놓아요', hints: ['가까운 자석은 바늘을 어떻게 했나요?'], why: '맞아요! 가까운 자석은 바늘을 <em>엉뚱한 쪽</em>으로 돌려요.', art: () => rest() },
      { q: '나침반 바늘 <em>두 개</em>를 가까이 하면 서로 붙기도 해요. 왜 그럴까요?', opts: ['둘 다 자석이라서', '먼지가 있어서', '바람이 불어서'], ans: '둘 다 자석이라서', hints: ['바늘은 무엇이었나요?'], why: '맞아요! 바늘도 자석이라 <em>다른 극</em>끼리 만나면 당겨요.', art: s => two(s) },
    ];
    window.SROOM.add({
      id: 's4104', labStep: 2, reviewLabel: '🔍 나침반 실험 다시 보기',
      steps: [
        S_.hook({ art: forest, text: () => `${S.name}, 숲에서 지도를 폈는데 <em>나침반</em>이 자꾸 엉뚱한 곳을 가리켜요. 가방 속에 자석이 있대요!`, sub: '자석이 바늘에 무슨 일을 할까?' }),
        S_.first({ art: rest, q: '나침반 가까이에 <em>자석</em>을 가져가면?', opts: FIRST }),
        S_.trials({ key: 'pole', head: '자석의 <em>N극</em>과 <em>S극</em>을 하나씩 가까이 해 봐요.', art: k => k ? near(k, 0) : rest(), thumb: k => thumbOf(near(k, 1)), cases: POLE, after: conclude('자석의 극에 따라 바늘이 반대로 돌았어요. 바늘도 자석이라서 밀거나 당기는 거예요.') }),
        S_.trials({ key: 'away', head: '이번에는 가까이 있던 자석을 <em>치워</em> 봐요.', art: () => near('away', 0), thumb: () => thumbOf(near('away', 1)), cases: AWAY, after: conclude('자석을 치우면 바늘은 원래 가리키던 북쪽으로 돌아와요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>나침반</em> 바늘의 빨간 쪽은 북쪽을 가리켜요.', '나침반 바늘도 <em>작은 자석</em>이에요.', '자석을 가까이 하면 바늘이 <em>자석의 극</em> 쪽에 맞춰 돌아요.', '자석을 <em>멀리</em> 하면 원래 방향으로 돌아와요.'], art: i => [rest(), two(true), near('s', 1), near('away', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: forest, opts: FIRST, q: '숲에서 헤매는 친구에게 <em>바늘이 엉뚱했던 까닭</em>을 말해 봐요.', wonders: ['바늘은 왜 북쪽을 가리킬까?', '새는 어떻게 방향을 알까?', '휴대전화에도 나침반이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 나침반의 비밀을 알아냈어요!`,
      qNames: { m0: '바늘은 자석?', p0: '나침반 쓰는 법', p1: '바늘끼리 붙는 까닭' },
      preds: predsOf([['pole', POLE], ['away', AWAY]]),
      talk: ['나침반이나 휴대전화 나침반으로 우리 집 북쪽을 함께 찾아볼까?', '“자석을 가까이 했을 때 바늘은 어떻게 됐어?”'],
      limits: ['나침반이 북쪽을 가리키는 것은 지구가 커다란 자석처럼 행동하기 때문이에요.', '휴대전화나 카드 가까이에 센 자석을 오래 두지 않는 것이 좋아요.'],
    });
  }

  /* =========================================================
     s4105 자석의 이용과 장치 설계 [4과09-03]
     ========================================================= */
  if (has('s4105')) {
    // 가구 밑 좁은 틈의 클립 꺼내기
    function gap(k, p) {
      const inT = ease(seg(p, 0, .45)), out = ease(seg(p, .55, 1)), mag = k === 'mag';
      const tip = 90 + inT * 520 - out * 430, clipX = mag ? (p > .45 ? tip + 16 : 626) : 626 + ease(seg(p, .38, .55)) * 70;
      const tool = mag ? `<rect x="${f(tip - 420)}" y="352" width="400" height="24" rx="8" fill="#d9a066" stroke="#8a5a2b" stroke-width="4"/>${bar(tip - 24, 364, 56, 30, { plain: true })}` : `<rect x="${f(tip - 420)}" y="356" width="420" height="16" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="4"/>`;
      return svg(`${sky()}<path d="M0 392 H800 V500 H0Z" fill="#e9c795"/><path d="M0 392H800" stroke="#a67c46" stroke-width="6"/>${tool}<g ${RJ}><rect x="220" y="90" width="540" height="232" rx="16" fill="#c08457" stroke="#7c4a1e" stroke-width="6"/><path d="M490 108 V304 M240 200 H740" stroke="#7c4a1e" stroke-width="4"/><rect x="232" y="322" width="24" height="70" fill="#7c4a1e"/><rect x="724" y="322" width="24" height="70" fill="#7c4a1e"/></g>${clip(clipX, 378, 1.1, 90)}${chip(150, 120, '좁은 틈', 34)}${p >= 1 ? chip(400, 462, mag ? '클립이 붙어 나왔어요' : '클립이 더 깊이 들어갔어요', 38, mag ? '#047857' : '#b45309') : ''}`, mag ? '끝에 자석을 붙인 막대로 틈 속 클립 꺼내기' : '플라스틱 자로 틈 속 클립 꺼내기');
    }
    // 냉장고 문: 'plain' 고무만 / 'mag' 자석이 든 고무
    function door(k, p) {
      const close = ease(seg(p, 0, .45)), back = ease(seg(p, .55, 1)), mag = k === 'mag';
      const open = 34 * (1 - close) + (mag ? 0 : back * 16);
      const strip = mag ? '#475569' : '#e2e8f0';
      return svg(`${sky('#fdf6e9')}<rect x="200" y="40" width="300" height="430" rx="18" fill="#e2e8f0" stroke="#64748b" stroke-width="6"/><rect x="224" y="66" width="252" height="380" rx="10" fill="#dbeafe"/><path d="M224 200H476M224 326H476" stroke="#94a3b8" stroke-width="5"/><g transform="rotate(${f(-open)} 500 250)"><rect x="500" y="40" width="44" height="430" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="6"/><rect x="494" y="52" width="10" height="406" rx="4" fill="${strip}" stroke="#64748b" stroke-width="2"/><rect x="548" y="190" width="14" height="110" rx="7" fill="#94a3b8"/></g>${p >= 1 ? chip(660, 110, mag ? '꼭 닫혀 있어요' : '스르르 열려요', 36, mag ? '#047857' : '#b45309') : ''}`, mag ? '자석이 든 고무를 두른 냉장고 문 닫기' : '고무만 두른 냉장고 문 닫기');
    }
    const hookArt = () => svg(`${sky()}<path d="M0 392 H800 V500 H0Z" fill="#e9c795"/><g ${RJ}><rect x="220" y="90" width="540" height="232" rx="16" fill="#c08457" stroke="#7c4a1e" stroke-width="6"/><path d="M490 108 V304 M240 200 H740" stroke="#7c4a1e" stroke-width="4"/><rect x="232" y="322" width="24" height="70" fill="#7c4a1e"/><rect x="724" y="322" width="24" height="70" fill="#7c4a1e"/></g>${clip(626, 378, 1.1, 90)}${clip(560, 384, 1, 60)}${clip(670, 384, 1, 110)}${chip(400, 462, '틈 속에 클립이 쏙!', 40)}`, '서랍장 밑 좁은 틈에 떨어진 클립');
    const FIRST = ['자석의 성질을 쓰면 만들 수 있어요', '자석은 장난감에만 써요', '센 자석이면 무엇이든 돼요', '아직 잘 모르겠어요'];
    const GAP = [
      { k: 'rule', btn: '📏 플라스틱 자', q: '<em>플라스틱 자</em>를 틈에 넣어 긁어내면?', picks: [['O', '잘 나와요'], ['I', '안 나올 수도 있어요']], whys: ['자가 길어서', '클립을 붙잡지 못해서', '틈이 좁아서', '그냥 그럴 것 같아서'], go: '👉 넣어 보기', ans: ['I'], ms: 3400, play: p => gap('rule', p), result: { name: '플라스틱 자', what: '클립이 더 깊이 갔어요', note: '밀기만 해요' } },
      { k: 'mag', btn: '🧲 자석 막대', q: '막대 끝에 <em>자석</em>을 붙여 넣으면?', picks: [['O', '붙어 나와요'], ['I', '그대로예요']], whys: ['자석이 철을 당겨서', '막대가 길어서', '틈에서는 힘이 없어서', '그냥 그럴 것 같아서'], go: '👉 넣어 보기', ans: ['O'], ms: 3600, play: p => gap('mag', p), result: { name: '자석 막대', what: '클립이 붙어 나왔어요', note: '철을 끌어당기는 성질' } },
    ];
    const DOOR = [
      { k: 'plain', btn: '⬜ 고무만', q: '냉장고 문에 <em>고무만</em> 두르고 살짝 닫으면?', picks: [['C', '꼭 닫혀요'], ['O', '벌어질 수 있어요']], whys: ['고무가 붙잡지 않아서', '고무가 끈적해서', '문이 무거워서', '그냥 그럴 것 같아서'], go: '🚪 닫아 보기', ans: ['O'], ms: 3200, play: p => door('plain', p), result: { name: '고무만', what: '문이 스르르 열렸어요', note: '붙잡는 힘이 없어요' } },
      { k: 'mag', btn: '🧲 자석 든 고무', q: '고무 속에 <em>자석</em>을 넣고 닫으면?', picks: [['C', '꼭 닫혀요'], ['O', '벌어져요']], whys: ['자석이 철판을 당겨서', '고무가 두꺼워져서', '자석이 밀어내서', '그냥 그럴 것 같아서'], go: '🚪 닫아 보기', ans: ['C'], ms: 3200, play: p => door('mag', p), result: { name: '자석 든 고무', what: '꼭 닫혀 있었어요', note: '냉장고 몸의 철판을 당겨요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “작은 <em>구슬 자석</em>은 작으니까 입에 넣고 놀아도 돼.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['몸속에 들어간 자석끼리는 어떻게 될까요?'], why: '맞아요! <em>절대 안 돼요</em>. 삼키면 몸속에서 자석끼리 서로 당겨 크게 다칠 수 있어요. 삼켰다면 바로 어른에게 말해요.', art: () => note(['자석은 입에 넣지 않아요', '삼키면 바로 어른에게!']) },
    ];
    // 장난감 자동차 뒤의 자석(뒤쪽이 N극)
    function car(p) {
      const come = ease(seg(p, 0, .55)), go = ease(seg(p, .4, 1)), x = 390 + go * 210;
      return svg(`${sky()}${table()}<g transform="translate(${f(x)} 0)" ${RJ}><path d="M-100 372 V330 H-10 L14 286 H86 L104 330 H130 V372Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="6"/><circle cx="-58" cy="378" r="32" fill="#475569" stroke="#1f2937" stroke-width="6"/><circle cx="90" cy="378" r="32" fill="#475569" stroke="#1f2937" stroke-width="6"/></g>${bar(x - 45, 310, 120, 40)}${p > 0 ? bar(20 + come * 120 + go * 130, 310, 150, 40, { flip: true }) : ''}${p > .4 ? arrow(x - 40, 240, x + 90, 240) : ''}${p >= 1 ? chip(400, 462, 'N극끼리 밀어서 자동차가 가요', 38, '#047857') : chip(400, 120, '자동차 뒤쪽은 N극', 36)}`, '자석을 붙인 장난감 자동차');
    }
    const Q_PRAC = [
      { q: '자동차 뒤에 붙인 자석의 뒤쪽이 <em>N극</em>이에요. 손을 안 대고 <em>앞으로 밀려면</em> 어느 극을 뒤에 가져갈까요?', opts: ['N극', 'S극', '어느 것도 안 돼요'], ans: 'N극', hints: ['밀어내는 것은 어떤 극끼리였나요?'], why: '맞아요! <em>같은 극</em>끼리 밀어내는 성질을 쓰면 돼요.', art: s => car(s ? 1 : 0) },
      { q: '<em>필통 뚜껑</em>이 저절로 잘 닫히게 하려면?', opts: ['뚜껑에 자석, 몸통에 철판을 붙여요', '뚜껑과 몸통에 같은 극이 마주 보게 붙여요', '나무 조각을 붙여요'], ans: '뚜껑에 자석, 몸통에 철판을 붙여요', hints: ['서로 끌어당겨야 닫혀요.'], why: '맞아요! 자석은 <em>철을 끌어당겨요</em>. 같은 극이 마주 보면 밀어내서 열려요.', art: s => s ? door('mag', 1) : note(['저절로 닫히는 필통']) },
      { q: '자석을 <em>가까이 두지 않는 것</em>이 좋은 물건은?', opts: ['카드의 검은 띠', '쇠못', '종이'], ans: '카드의 검은 띠', hints: ['정보를 자석으로 적어 둔 것이 있어요.'], why: '맞아요! 카드의 <em>검은 띠</em>에 적힌 정보가 망가질 수 있어요.', art: () => svg(`${sky()}<g ${RJ}><rect x="190" y="110" width="420" height="270" rx="24" fill="#93c5fd" stroke="#1d5c99" stroke-width="6"/><rect x="190" y="160" width="420" height="56" fill="#1f2937"/><rect x="230" y="260" width="200" height="40" rx="6" fill="#fff"/><rect x="230" y="320" width="120" height="20" rx="4" fill="#fff" opacity=".8"/></g>`, '뒷면에 검은 띠가 있는 카드') },
    ];
    window.SROOM.add({
      id: 's4105', labStep: 2, reviewLabel: '🔍 틈 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>클립</em>이 좁은 틈에 빠졌어요. 손가락은 안 닿아요. 어떻게 꺼낼까?`, sub: '자석으로 편리한 장치를 생각해 봐요!' }),
        S_.first({ art: hookArt, q: '<em>자석</em>으로 편리한 장치를 만들 수 있을까요?', opts: FIRST }),
        S_.trials({ key: 'gap', head: '두 가지 도구로 <em>클립 꺼내기</em>를 해 봐요.', art: k => k ? gap(k, 0) : hookArt(), thumb: k => thumbOf(gap(k, 1)), cases: GAP, after: conclude('자석을 붙인 막대는 클립을 붙잡아 꺼냈어요.') }),
        S_.trials({ key: 'door', head: '<em>냉장고 문</em>에도 자석이 숨어 있어요. 견줘 봐요.', art: k => k ? door(k, 0) : door('mag', 0), thumb: k => thumbOf(door(k, 1)), cases: DOOR, after: conclude('자석이 든 고무는 냉장고의 철판을 당겨 문을 꼭 닫아 줘요.') }),
        S_.concept({ head: '장치를 만들 때 쓸 수 있는 성질이에요.', cards: ['<em>철을 끌어당겨요</em>: 틈 속 클립 꺼내기, 자석 필통', '<em>가방 단추, 신발 끈 고리, 장식 자석</em>도 붙는 성질을 써요', '<em>같은 극은 밀고 다른 극은 당겨요</em>: 밀려 가는 장난감, 기차 연결', '설계 순서: ① 불편한 점 ② 쓸 성질 ③ 모양 ④ 조심할 점'], art: i => [gap('mag', 1), note(['가방 단추 · 신발 끈 고리', '딱 붙고, 당기면 떨어져요']), note(['N ↔ N  밀어내요', 'N ↔ S  당겨요']), note(['① 불편한 점  ② 쓸 성질', '③ 모양  ④ 조심할 점'])][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 설계 연습' }),
        S_.explain({ art: () => note(['나는 발명가!', '어떤 불편함을 자석으로?']), opts: FIRST, q: '<em>내 자석 장치</em>를 말해 봐요. 불편한 점, 쓴 성질, 모양, 조심할 점!', wonders: ['기차를 띄우는 자석이 있을까?', '전기로 자석을 만들 수 있을까?', '스피커에도 자석이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 자석 발명가가 됐어요!`,
      qNames: { m0: '구슬 자석 안전', p0: '밀려 가는 자동차', p1: '닫히는 필통', p2: '카드 띠' },
      preds: predsOf([['gap', GAP], ['door', DOOR]]),
      talk: ['집에서 자석이 숨어 있는 물건을 같이 찾아볼까?', '“네 장치는 누구에게 편리할까? 조심할 점은?”'],
      limits: ['작은 자석은 삼키면 매우 위험해요. 어린아이 손이 닿지 않게 보관해 주세요.', '냉장고 문 그림은 알기 쉽게 단순하게 그렸어요. 실제로는 고무 안에 긴 자석이 들어 있어요.'],
    });
  }
})();
