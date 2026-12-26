/* 6-2 6단원 「원기둥, 원뿔, 구」
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: 원기둥 → 원기둥의 전개도 → 원뿔 → 구). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', BL = '#1d4f91', OR = '#c2410c', GR = '#166534', RED = '#dc2626';
const EDGE = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

const back = (cx, y, r, c = INK) => `<path d="M${cx - r} ${y}A${r} ${r * .3} 0 0 1 ${cx + r} ${y}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="9 8"/>`;
const front = (cx, y, r, c, w = 7) => `<path d="M${cx - r} ${y}A${r} ${r * .3} 0 0 0 ${cx + r} ${y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const seg = (x1, y1, x2, y2, c = RED, dash = false) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="7" stroke-linecap="round"${dash ? ' stroke-dasharray="12 10"' : ''}/>`;
const dot = (x, y, c = RED) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`;
const cyl = (cx, y, r, h_, side = '#93c5fd', cap = '#dbeafe') => `<path d="M${cx - r} ${y}V${y + h_}A${r} ${r * .3} 0 0 0 ${cx + r} ${y + h_}V${y}z" fill="${side}" ${EDGE}/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${r * .3}" fill="${cap}" ${EDGE}/>${back(cx, y + h_, r)}`;
const cone = (cx, y, r, h_, side = '#fbbf24') => `<path d="M${cx} ${y}L${cx - r} ${y + h_}A${r} ${r * .3} 0 0 0 ${cx + r} ${y + h_}z" fill="${side}" ${EDGE}/>${back(cx, y + h_, r)}`;
const ball = (cx, cy, r, fill = '#f9a8d4') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${EDGE}/><ellipse cx="${cx - r * .38}" cy="${cy - r * .45}" rx="${r * .22}" ry="${r * .14}" fill="#fff" opacity=".8"/>${back(cx, cy, r)}${front(cx, cy, r, INK, 3)}`;
/* 원기둥의 전개도 : (x, y)는 옆면 왼쪽 위, a·b는 위·아래 원의 가로 위치 */
const net = (x, y, r, h_, w = 2 * Math.PI * r, a = w / 2, b = w / 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h_}" fill="#93c5fd" ${EDGE}/><circle cx="${x + a}" cy="${y - r}" r="${r}" fill="#dbeafe" ${EDGE}/><circle cx="${x + b}" cy="${y + h_ + r}" r="${r}" fill="#dbeafe" ${EDGE}/>`;

const can = () => cream(`${tx(400, 66, '둥근 통에 이름표 두르기', 46)}${cyl(400, 180, 130, 210)}${tx(400, 484, '옆면에 딱 맞는 종이는?', 38, OR)}`, '원기둥 모양의 통');
const unrolled = () => blue(`${tx(400, 56, '옆면을 잘라 펼치면', 44)}${net(243, 188, 50, 160)}${tx(400, 278, '옆면', 40)}${tx(400, 478, '옆면은 직사각형', 40, OR)}`, '원기둥의 전개도');
const cylParts = () => cream(`${tx(400, 60, '원기둥', 48)}${cyl(360, 160, 120, 230)}${seg(520, 160, 520, 390)}${tx(585, 290, '높이', 40, RED)}${tx(360, 172, '밑면', 36)}${tx(360, 290, '옆면', 36)}${tx(360, 478, '밑면은 평행하고 합동인 두 원', 38, BL)}`, '원기둥의 밑면, 옆면, 높이');
const coneParts = () => blue(`${tx(400, 60, '원뿔', 48)}${cone(380, 130, 150, 260)}${seg(380, 130, 380, 390, RED, true)}${seg(380, 130, 530, 390, GR)}${dot(380, 130)}${tx(470, 120, '꼭짓점', 36, RED)}${tx(300, 300, '높이', 36, RED)}${tx(570, 290, '모선', 36, GR)}${tx(380, 482, '밑면은 원 하나', 38, BL)}`, '원뿔의 꼭짓점, 높이, 모선');
const ballParts = () => cream(`${tx(400, 60, '구', 48)}${ball(400, 270, 170)}${seg(400, 270, 570, 270)}${dot(400, 270)}${tx(400, 250, '중심', 36, BL)}${tx(486, 320, '반지름', 36, RED)}`, '구의 중심과 반지름');

const PLA = {
  a: { btn: '🅰️ 원이 위아래 하나씩', name: '가', ok: true, result: '접혀요', note: '딱 맞아요', art: () => cream(`${tx(400, 56, '가', 46)}${net(243, 188, 50, 160)}${tx(400, 478, '말면 뚜껑과 바닥이 생겨요', 38, GR)}`, '원이 위아래에 하나씩 있는 전개도') },
  b: { btn: '🅱️ 원이 둘 다 위에', name: '나', ok: false, result: '안 돼요', note: '바닥이 없어요', art: () => blue(`${tx(400, 56, '나', 46)}<rect x="243" y="220" width="314" height="160" fill="#93c5fd" ${EDGE}/><circle cx="310" cy="170" r="50" fill="#dbeafe" ${EDGE}/><circle cx="490" cy="170" r="50" fill="#dbeafe" ${EDGE}/>${tx(400, 478, '위에서 겹치고 아래는 뚫려요', 38, '#c22a30')}`, '원이 둘 다 위에 있는 그림') },
  c: { btn: '🅲 옆면 가로가 지름만큼', name: '다', ok: false, result: '안 돼요', note: '한 바퀴 못 감아요', art: () => cream(`${tx(400, 56, '다', 46)}${net(350, 188, 50, 160, 100)}${tx(400, 478, '종이가 짧아 둘레가 벌어져요', 38, '#c22a30')}`, '옆면이 좁은 그림') },
  d: { btn: '🅳 원의 자리가 옆으로', name: '라', ok: true, result: '접혀요', note: '둘레에 닿으면 돼요', art: () => blue(`${tx(400, 56, '라', 46)}${net(243, 188, 50, 160, 2 * Math.PI * 50, 70, 244)}${tx(400, 478, '긴 변 어디에 붙어도 접혀요', 38, GR)}`, '원이 옆으로 치우쳐 붙은 전개도') },
};

const pic = (inner, w = 300, h_ = 220) => `<svg viewBox="0 0 ${w} ${h_}" style="width:100%;max-width:300px;display:block;margin:auto">${inner}</svg>`;
const chq = (prompt, say, visual, ans, cands, hints) => {
  const others = [];
  shuffle(cands.slice()).forEach(s => { if (others.length < 3 && s !== ans && !others.includes(s)) others.push(s); });
  return { prompt, say, visual, kind: 'choice', choices: shuffle([ans, ...others]), answer: ans, hints };
};
const PARTS = [
  { ans: '밑면', art: () => cyl(150, 50, 80, 130, '#93c5fd', '#f87171') },
  { ans: '옆면', art: () => cyl(150, 50, 80, 130, '#f87171', '#dbeafe') },
  { ans: '높이', art: () => cyl(130, 50, 80, 130) + seg(240, 50, 240, 180) },
  { ans: '모선', art: () => cone(150, 30, 90, 150) + seg(150, 30, 240, 180) },
  { ans: '높이', art: () => cone(150, 30, 90, 150) + seg(150, 30, 150, 180, RED, true) },
  { ans: '꼭짓점', art: () => cone(150, 30, 90, 150) + dot(150, 30) },
  { ans: '반지름', art: () => ball(150, 110, 90) + seg(150, 110, 240, 110) + dot(150, 110, INK) },
  { ans: '중심', art: () => ball(150, 110, 90) + dot(150, 110) },
];
const CLUES = [
  ['위와 아래가<br>평행하고 합동인<br>원인 입체', '원기둥'],
  ['밑면이 원 하나이고<br>뾰족한 꼭짓점이<br>있는 입체', '원뿔'],
  ['어느 방향에서<br>보아도<br>원인 입체', '구'],
  ['직사각형을<br>한 변을 축으로<br>한 바퀴 돌린 입체', '원기둥'],
  ['직각삼각형을<br>한 변을 축으로<br>한 바퀴 돌린 입체', '원뿔'],
  ['반원을 지름을<br>축으로<br>한 바퀴 돌린 입체', '구'],
];

room({
  css: '.m626r{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:4px}.m626r button{min-height:48px;border:3px solid #1d4f91;border-radius:12px;background:#eff6ff;font:inherit;font-size:clamp(14px,2vmin,18px);color:#1d3b57;padding:2px}',
  unit: {
    id: 'm626', g: 6, s: 2, name: '원기둥, 원뿔, 구', icon: '🥫',
    concept: '원기둥은 평행하고 합동인 두 원을 밑면으로 하고, 원뿔은 원 하나를 밑면으로 하며 꼭짓점이 있어요. 구는 어느 방향에서 보아도 원이에요.',
    explore() {
      const done = [false, false, false];
      const flat = [x => `<rect x="${x}" y="20" width="38" height="70" fill="#93c5fd" ${EDGE}/>`, x => `<path d="M${x} 20V90H${x + 42}z" fill="#fbbf24" ${EDGE}/>`, x => `<path d="M${x} 20A35 35 0 0 1 ${x} 90z" fill="#f9a8d4" ${EDGE}/>`];
      const solid = [cx => cyl(cx, 128, 38, 70), cx => cone(cx, 128, 42, 70), cx => ball(cx, 164, 40)];
      const el = h(`<div style="width:100%;max-width:400px;margin:auto"><svg viewBox="0 0 400 214" style="width:100%;display:block"></svg><div class="m626r">${['네모 돌리기', '세모 돌리기', '반원 돌리기'].map(t => `<button>${t}</button>`).join('')}</div></div>`);
      const sv = $('svg', el), bs = $$('button', el);
      const draw = () => { sv.innerHTML = [0, 1, 2].map(k => { const x = 50 + k * 134; return `<line x1="${x}" y1="4" x2="${x}" y2="104" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>${flat[k](x)}${done[k] ? solid[k](x + 18) : tx(x + 18, 180, '?', 44, BL)}`; }).join(''); };
      bs.forEach((b, k) => { b.onclick = () => { done[k] = true; SFX.tap(); draw(); }; });
      draw();
      return {
        prompt: '점선을 축으로<br>돌리면 어떤<br>모양이 될까요?', say: '점선을 축으로 한 바퀴 돌리면 어떤 입체가 될지 먼저 생각하고, 하나씩 눌러 확인해 봐요.', visual: el, kind: 'check', checkLabel: '다 돌려 봤어요 ✔', check: () => done.every(Boolean),
        hints: ['세 가지를 모두 돌려 봐야 해요.'],
        wrong: () => '아직 안 돌려 본 모양이 있어요.',
      };
    },
    explain: { q: '옆면의 가로가<br><b>밑면의 둘레</b>와<br>같은 까닭은?', c: [
      { t: '옆면이 둘레를 한 바퀴 감아서', ok: true, fb: '맞아요! 펼치면 감겨 있던 둘레가 곧은 변이 돼요.' },
      { t: '가로는 늘 세로보다 길어서', ok: false, fb: '통이 길쭉하면 세로가 더 길 수도 있어요.' },
      { t: '밑면이 두 개라서', ok: false, fb: '밑면 하나의 둘레와 같아요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const r = rand(2, 15); return { prompt: `밑면 반지름 <b>${r} cm</b><br>옆면의 가로는?<br><small>(원주율 3)</small>`, say: `밑면의 반지름이 ${r} 센티미터인 원기둥 전개도에서 옆면의 가로는 몇 센티미터일까요? 원주율은 3으로 해요.`, visual: pic(net(56, 70, 30, 80, 188), 300, 214), kind: 'num', digits: 3, answer: 6 * r, hints: ['옆면의 가로는 밑면의 둘레와 같아요.', `${r} × 2 × 3`] }; }
      if (t === 1) { const d = rand(3, 20), w = String(Math.round(d * 31) / 10); return { prompt: `옆면 가로 <b>${w} cm</b><br>밑면의 지름은?<br><small>(원주율 3.1)</small>`, say: `원기둥 전개도에서 옆면의 가로가 ${w} 센티미터예요. 밑면의 지름은? 원주율은 3점 1로 해요.`, visual: pic(net(56, 70, 30, 80, 188), 300, 214), kind: 'num', digits: 3, answer: d, hints: ['옆면의 가로는 밑면의 둘레예요.', `${w} ÷ 3.1`] }; }
      if (t === 2) { const p = pick(PARTS); return chq('빨간 부분의<br>이름은?', '빨간 부분의 이름을 골라요.', pic(p.art()), p.ans, ['밑면', '옆면', '높이', '모선', '꼭짓점', '반지름', '중심'], ['어떤 입체인지 먼저 봐요.']); }
      if (t === 3) { const c = pick(CLUES); return chq(c[0], c[0].replace(/<br>/g, ' ') + '. 무슨 입체일까요?', '<div class="mbig">🔍</div>', c[1], ['원기둥', '원뿔', '구', '각기둥', '각뿔'], ['밑면의 모양과 개수를 떠올려요.']); }
      if (t === 4) {
        const a = rand(3, 20), k = rand(0, 2);
        if (k === 0) return { prompt: `가로 <b>${a} cm</b>인<br>직사각형을<br>세로를 축으로 돌리면<br>밑면의 지름은?`, say: `가로가 ${a} 센티미터인 직사각형을 세로를 축으로 한 바퀴 돌리면 밑면의 지름은 몇 센티미터일까요?`, visual: pic(`<line x1="110" y1="16" x2="110" y2="204" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/><rect x="110" y="40" width="100" height="140" fill="#93c5fd" ${EDGE}/>${tx(160, 212, `${a} cm`, 26, BL)}`), kind: 'num', digits: 3, answer: 2 * a, hints: ['가로가 밑면의 반지름이 돼요.', `${a} × 2`] };
        return { prompt: `지름 <b>${2 * a} cm</b>인<br>반원을 돌려 만든<br>구의 반지름은?`, say: `지름이 ${2 * a} 센티미터인 반원을 지름을 축으로 돌려 만든 구의 반지름은 몇 센티미터일까요?`, visual: pic(`<line x1="120" y1="12" x2="120" y2="208" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/><path d="M120 30A80 80 0 0 1 120 190z" fill="#f9a8d4" ${EDGE}/>`), kind: 'num', digits: 3, answer: a, hints: ['반원의 반지름이 구의 반지름이에요.', '지름의 반을 구해요.'] };
      }
      const s = pick([['원기둥', '위', '원'], ['원기둥', '앞', '직사각형'], ['원뿔', '위', '원'], ['원뿔', '앞', '삼각형'], ['구', '위', '원'], ['구', '앞', '원']]);
      const icon = s[0] === '원기둥' ? cyl(150, 50, 80, 130) : s[0] === '원뿔' ? cone(150, 30, 90, 150) : ball(150, 110, 90);
      return chq(`<b>${s[0]}</b>${josa(s[0], '을', '를')}<br><b>${s[1]}</b>에서 보면?`, `${s[0]}${josa(s[0], '을', '를')} ${s[1]}에서 본 모양은 무엇일까요?`, pic(icon), s[2], ['원', '직사각형', '삼각형', '사다리꼴', '육각형'], [`${s[1]}에서 똑바로 본다고 생각해요.`]);
    },
  },
  title: '둥근 통의 옆면을 펴면 무슨 모양일까?',
  story: {
    art: can,
    text: `{name}, 다람이가 <em>둥근 통</em>에 이름표를 두르려고 해요.`,
    sub: '옆면을 겹치지 않게 딱 한 바퀴 덮을 종이가 필요해요.',
  },
  think: { art: can, q: '<em>굽은 면</em>도 <em>평평한 종이</em>로 만들 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['만들 수 있어요', '굽은 종이가 있어야 해요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 66, '둥근 통의 바닥', 46)}<circle cx="400" cy="290" r="160" fill="#dbeafe" ${EDGE}/>${seg(240, 290, 560, 290, BL)}${tx(400, 262, '지름', 40, BL)}`, '원과 지름'), q: '먼저 아는 것! 원의 <em>둘레</em>는 어떻게 구할까?', choices: ['지름 × 원주율', '반지름 × 원주율', '지름 × 지름'], answer: '지름 × 원주율', hint: '지름의 약 3.14배였어요.', fb: '맞아요! <em>원주 = 지름 × 원주율</em>이에요.' },
  predict: {
    art: can,
    done: unrolled,
    q: '옆면을 세로로 잘라 펼치면 <em>무슨 모양</em>일까?', picks: ['직사각형', '타원', '사다리꼴'], right: '직사각형',
    whys: ['위아래 둘레가 같고 높이가 일정해서', '통이 둥그니까 펼쳐도 둥글어서', '위는 좁고 아래는 넓어서'], go: '✂️ 잘라서 펼쳐 보기',
    say: '옆면을 펼치면 <em>직사각형</em>이에요. 가로는 밑면의 둘레, 세로는 통의 높이예요.', next: '원은 어디에 붙을까? ▶', label: '펼친 모양 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 100, '통을 만들 종이 그림', 46)}${tx(400, 180, '네 장이 있어요', 46)}${cyl(400, 270, 90, 140)}`, '만들려는 원기둥'),
    head: '어느 그림이 <em>원기둥</em>이 될까? <em>네 장</em>을 접어 봐요.', items: PLA, label: '원기둥의 전개도',
    ask: { q: '✅ 접히는 그림의 <em>같은 점</em>은?', choices: ['원 둘이 긴 변의 양쪽에 있어요', '원이 꼭 가운데에 있어요', '원이 하나만 있어요'], answer: '원 둘이 긴 변의 양쪽에 있어요', hint: '가와 라의 원은 어디에 붙어 있나요?', fb: '발견! 옆면의 <em>긴 변 = 밑면의 둘레</em>, 두 원은 <em>서로 반대쪽</em>이에요.' },
  },
  explainArt: unrolled,
  concept: i => {
    if (i === 0) return unrolled();
    if (i === 1) return cylParts();
    if (i === 2) return PLA.a.art();
    if (i === 3) return coneParts();
    if (i === 4) return ballParts();
    if (i === 5) return blue(`${tx(400, 60, '한 바퀴 돌리면', 46)}${[140, 400, 660].map(x => `<line x1="${x - 40}" y1="100" x2="${x - 40}" y2="250" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>`).join('')}<rect x="100" y="120" width="60" height="110" fill="#93c5fd" ${EDGE}/><path d="M360 120V230H425z" fill="#fbbf24" ${EDGE}/><path d="M620 120A55 55 0 0 1 620 230z" fill="#f9a8d4" ${EDGE}/>${cyl(140, 320, 60, 110)}${cone(400, 320, 66, 110)}${ball(660, 375, 62)}${[140, 400, 660].map(x => tx(x, 292, '↓', 40, OR)).join('')}`, '네모, 세모, 반원을 돌려 만든 입체');
    return cream(`${tx(400, 60, '위에서는 모두 원', 46)}${cyl(150, 140, 75, 140)}${cone(400, 120, 85, 170)}${ball(650, 205, 85)}${tx(150, 380, '앞: 직사각형', 34, BL)}${tx(400, 380, '앞: 삼각형', 34, BL)}${tx(650, 380, '앞: 원', 34, BL)}${tx(400, 462, '보는 방향에 따라 달라요', 38, OR)}`, '원기둥, 원뿔, 구를 앞에서 본 모양');
  },
  cards: [
    { t: '<em>원기둥</em>의 두 밑면은 평행하고 합동인 원이에요.' },
    { t: '원기둥의 <em>높이</em>는 두 밑면에 수직인 선분의 길이예요.' },
    { t: '전개도의 옆면은 직사각형, <em>가로는 밑면의 둘레</em>예요.' },
    { t: '<em>원뿔</em>은 밑면이 원 하나이고, 꼭짓점과 모선이 있어요.' },
    { t: '<em>구</em>는 중심에서 겉면까지의 거리가 모두 같아요.' },
    { t: '직사각형·직각삼각형·반원을 <em>돌리면</em> 원기둥·원뿔·구가 돼요.' },
    { t: '같은 입체도 <em>보는 방향</em>에 따라 모양이 달라 보여요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: unrolled, q: '다람이에게 <em>이름표 종이</em>를 어떻게 자를지 알려 줄래?', sub: '“둘레”, “높이”라는 말도 써 봐요.', picks: ['가로는 둘레, 세로는 높이로 잘라', '가로를 지름만큼 잘라', '아직 잘 모르겠어요'] },
  wonder: ['원뿔의 옆면을 펴면 무슨 모양일까?', '지구는 완전한 구일까?', '음료수 통은 왜 둥글까?', '지금은 없어요'],
  names: { count: '원의 둘레 (앞에서 배운 것)', same: '접히는 전개도의 같은 점' },
  tips: ['휴지 심을 잘라 펼쳐 보기', '집에서 원기둥·원뿔·구 모양 찾기', '통의 그림자를 방향마다 비춰 보기'],
  notes: ['통 이야기는 지어낸 예시예요.', '여기의 원기둥과 원뿔은 밑면에 곧게 선 모양이에요.', '교육과정: 6학년 2학기 「원기둥, 원뿔, 구」.'],
});

})();
