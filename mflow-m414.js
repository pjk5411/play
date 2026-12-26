/* 4-1 4단원 「평면도형의 이동」 — 지도서 흐름: 밀기 → 뒤집기 → 돌리기 → 물건의 이동 → 점의 이동 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30', GR = '#15803d';

/* 모양 조각: 칸 좌표 [x,y] 묶음. 뒤집기·돌리기는 좌표를 바꿔서 해요 */
const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
const key = c => norm(c).join(';');
const unkey = k => String(k).split(';').map(s => s.split(',').map(Number));
const flipH = c => norm(c.map(([x, y]) => [-x, y]));   // 왼쪽·오른쪽으로 뒤집기
const flipV = c => norm(c.map(([x, y]) => [x, -y]));   // 위쪽·아래쪽으로 뒤집기
const cw = c => norm(c.map(([x, y]) => [-y, x]));      // 시계 방향 90°
const ccw = c => norm(c.map(([x, y]) => [y, -x]));     // 시계 반대 방향 90°
const half = c => cw(cw(c));
const L = [[0, 0], [0, 1], [0, 2], [1, 2]];
const SHAPES = [L, [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1]], [[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]], [[0, 0], [1, 0], [0, 1], [0, 2], [0, 3], [1, 2]]];

/* 조각 그리기: 가운데 (cx,cy), 한 칸 s */
const piece = (c, cx, cy, s, fill = '#fbbf24', stroke = '#92400e') => {
  const n = norm(c), w = Math.max(...n.map(p => p[0])) + 1, h_ = Math.max(...n.map(p => p[1])) + 1;
  return n.map(([x, y]) => `<rect x="${cx - w * s / 2 + x * s}" y="${cy - h_ * s / 2 + y * s}" width="${s}" height="${s}" fill="${fill}" stroke="${stroke}" stroke-width="${Math.max(3, s / 14)}"/>`).join('');
};
/* 구멍: 점선 자리 */
const hole = (c, cx, cy, s) => piece(c, cx, cy, s, '#e2e8f0', '#64748b').replace(/<rect /g, '<rect stroke-dasharray="10 7" ');
/* 구멍에 조각을 겹쳐 본 모습: 맞는 칸 초록, 삐져나온 칸 빨강 */
const fit = (mv, hc, cx, cy, s) => {
  const h_ = norm(hc), m = norm(mv), w = Math.max(...h_.map(p => p[0])) + 1, ht = Math.max(...h_.map(p => p[1])) + 1, set = new Set(h_.map(String));
  return hole(hc, cx, cy, s) + m.map(p => `<rect x="${cx - w * s / 2 + p[0] * s + 5}" y="${cy - ht * s / 2 + p[1] * s + 5}" width="${s - 10}" height="${s - 10}" rx="5" fill="${set.has(String(p)) ? '#86efac' : '#fca5a5'}" stroke="${set.has(String(p)) ? GR : RED}" stroke-width="4"/>`).join('');
};
const arrow = (x1, y1, x2, y2, c = OR) => { const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - 24 * Math.cos(a + d)},${y2 - 24 * Math.sin(a + d)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="10" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${c}"/>`; };
const qbox = (x, y) => `<rect x="${x - 70}" y="${y - 90}" width="140" height="180" rx="16" fill="#fff" stroke="#94a3b8" stroke-width="4" stroke-dasharray="12 8"/>${tx(x, y + 28, '?', 80, '#64748b')}`;
/* 보기 그림 */
const pic = k => `<svg viewBox="0 0 100 100" width="76" height="76" style="display:block;margin:auto">${piece(unkey(k), 50, 50, 22)}</svg>`;

/* 점의 이동: 모눈 */
const grid = (W, H, marks, x0, y0, s) => {
  let g = `<rect x="${x0}" y="${y0}" width="${W * s}" height="${H * s}" fill="#fff" stroke="#94a3b8" stroke-width="3"/>`;
  for (let i = 1; i < W; i++) g += `<line x1="${x0 + i * s}" y1="${y0}" x2="${x0 + i * s}" y2="${y0 + H * s}" stroke="#cbd5e1" stroke-width="2"/>`;
  for (let j = 1; j < H; j++) g += `<line x1="${x0}" y1="${y0 + j * s}" x2="${x0 + W * s}" y2="${y0 + j * s}" stroke="#cbd5e1" stroke-width="2"/>`;
  return g + marks.map(([i, j, t, c]) => `<circle cx="${x0 + i * s}" cy="${y0 + j * s}" r="${s * .34}" fill="${c}" stroke="${INK}" stroke-width="3"/>${t ? tx(x0 + i * s, y0 + j * s + s * .13, t, s * .38, '#fff', 'middle', false) : ''}`).join('');
};

const H1 = cw(L);
const holeArt = inner => blue(`${inner}${tx(590, 90, '구멍', 44)}`, '모양 조각과 구멍');
const PLA = {
  slide: { btn: '👉 오른쪽으로 밀기', name: '밀기', ok: false, result: '모양이 안 맞아요', note: '위치만 바뀌어요', art: () => holeArt(`${piece(L, 130, 270, 60, '#e2e8f0', '#94a3b8')}${arrow(230, 270, 370, 270)}${fit(L, H1, 590, 270, 80)}`) },
  flip: { btn: '🪞 오른쪽으로 뒤집기', name: '뒤집기', ok: false, result: '모양이 안 맞아요', note: '좌우가 바뀌어요', art: () => holeArt(`${piece(L, 130, 270, 60, '#e2e8f0', '#94a3b8')}${arrow(230, 270, 370, 270)}${fit(flipH(L), H1, 590, 270, 80)}`) },
  cw: { btn: '↻ 시계 방향 90° 돌리기', name: '90° 돌리기', ok: true, result: '딱 맞아요', note: '위쪽이 오른쪽으로 가요', art: () => holeArt(`${piece(L, 130, 270, 60, '#e2e8f0', '#94a3b8')}${arrow(230, 270, 370, 270)}${fit(cw(L), H1, 590, 270, 80)}`) },
  ccw: { btn: '↺ 반대 방향 270° 돌리기', name: '반대로 270°', ok: true, result: '딱 맞아요', note: '반대로 세 번 돌린 것', art: () => holeArt(`${piece(L, 130, 270, 60, '#e2e8f0', '#94a3b8')}${arrow(230, 270, 370, 270)}${fit(ccw(ccw(ccw(L))), H1, 590, 270, 80)}`) },
};

room({
  css: '.mw-panel .choices.mch:has(svg[width="76"]){grid-template-columns:repeat(2,minmax(0,1fr))}',
  unit: {
    id: 'm414', s: 1, name: '평면도형의 이동', icon: '🧩',
    concept: '밀면 위치만, 뒤집으면 거울처럼, 돌리면 위쪽이 옮겨 가요. 점의 이동은 방향과 칸 수로 말해요.',
    explore() {
      const target = cw(flipH(L));
      let cur = norm(L);
      const el = h(`<div style="width:100%;max-width:360px;margin:auto;text-align:center">
        <svg viewBox="0 0 440 190" style="width:100%;height:auto;display:block"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${[['h', '🪞 옆으로 뒤집기'], ['v', '🪞 위아래 뒤집기'], ['c', '↻ 90° 돌리기'], ['a', '↺ 반대로 90°']].map(([k, t]) => `<button class="bigbtn alt" data-k="${k}" style="margin:0;font-size:17px;padding:7px 6px">${t}</button>`).join('')}</div></div>`);
      const draw = () => { $('svg', el).innerHTML = `${tx(110, 28, '내 조각', 26)}${tx(330, 28, '맞출 모양', 26)}${piece(cur, 110, 112, 46)}${hole(target, 330, 112, 46)}`; };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { cur = ({ h: flipH, v: flipV, c: cw, a: ccw })[b.dataset.k](cur); SFX.tap(); draw(); });
      return {
        prompt: '조각을 <b>뒤집고 돌려서</b><br>맞출 모양과 똑같이 만들어요.', visual: el, kind: 'check', checkLabel: '똑같이 됐어요 ✔', check: () => key(cur) === key(target),
        hints: ['돌리기만으로도 될까?', '먼저 한 번 뒤집고, 돌려 봐요.', '옆으로 뒤집은 다음 시계 방향으로 돌려 봐요.'],
        wrong: () => key(cur) !== key(target) ? '아직 달라요. 뒤집기도 써 봤나요?' : null,
      };
    },
    explain: { q: '돌리기만 해서는 <b>안 되는 모양</b>이 있었어요. 왜 그럴까?', c: [
      { t: '뒤집으면 거울처럼 바뀌는데, 돌리기로는 그렇게 안 바뀌어서', ok: true, fb: '맞아요! 돌리면 방향만 바뀌고, 거울 모양은 뒤집어야 나와요.' },
      { t: '돌리면 조각이 작아져서', ok: false, fb: '돌려도 크기는 그대로였어요.' },
      { t: '먼저 밀지 않아서', ok: false, fb: '밀면 위치만 바뀌어요.' }] },
    gen(lv, i) {
      const t = i % 6, sh = pick(SHAPES);
      const show = (c, extra = '') => `<svg viewBox="0 0 240 160" style="width:100%;max-width:300px;display:block;margin:auto">${piece(c, 120, 80, 34)}${extra}</svg>`;
      const four = (ans, others) => { const a = key(ans), s = new Set([a]); for (const o of others) { if (s.size >= 4) break; s.add(key(o)); } return { answer: a, choices: [...s], label: pic, kind: 'choice' }; };
      const all = c => [c, flipH(c), flipV(c), half(c), cw(c), ccw(c)];
      if (t === 0) { const dir = pick(['위쪽', '아래쪽', '왼쪽', '오른쪽']); return Object.assign({ prompt: `조각을 <b>${dir}으로 밀면</b><br>어떤 모양일까?`, visual: show(sh), hints: ['밀 때 바뀌는 것은 무엇일까?', '모양은 그대로예요.'] }, four(sh, shuffle(all(sh).slice(1)))); }
      if (t === 1) { const [dir, f] = pick([['위쪽', flipV], ['아래쪽', flipV], ['왼쪽', flipH], ['오른쪽', flipH]]); return Object.assign({ prompt: `조각을 <b>${dir}으로 뒤집으면</b><br>어떤 모양일까?`, visual: show(sh), hints: [f === flipH ? '왼쪽과 오른쪽이 서로 바뀌어요.' : '위쪽과 아래쪽이 서로 바뀌어요.', '거울에 비친 모습을 떠올려 봐요.'] }, four(f(sh), [sh, f === flipH ? flipV(sh) : flipH(sh), half(sh), cw(sh)])); }
      if (t === 2) { const [txt, f, hint] = pick([['시계 방향으로 90°', cw, '위쪽이 오른쪽으로 가요.'], ['시계 반대 방향으로 90°', ccw, '위쪽이 왼쪽으로 가요.'], ['시계 방향으로 180°', half, '위쪽이 아래쪽으로 가요.'], ['시계 방향으로 270°', ccw, '90°씩 세 번 돌려 봐요.']]); return Object.assign({ prompt: `조각을 <b>${txt} 돌리면</b><br>어떤 모양일까?`, visual: show(sh), hints: ['조각의 위쪽이 어디로 가는지 봐요.', hint] }, four(f(sh), shuffle([...all(sh), flipH(cw(sh))].filter(c => key(c) !== key(f(sh)))))); }
      if (t === 3) { const [a, ans, no1, no2] = pick([['위쪽으로 뒤집은', '아래로 뒤집기', '옆으로 뒤집기', '90° 돌리기'], ['왼쪽으로 뒤집은', '오른쪽 뒤집기', '위로 뒤집기', '180° 돌리기'], ['시계 방향으로 90° 돌린', '반대로 270°', '반대로 90°', '옆으로 뒤집기'], ['시계 방향으로 180° 돌린', '반대로 180°', '아래로 뒤집기', '반대로 90°']]); return { prompt: `<b>${a}</b> 모양과<br>언제나 같은 것은?`, visual: show(sh), kind: 'choice', answer: ans, choices: [ans, no1, no2], hints: ['조각을 머릿속으로 움직여 봐요.', '반대쪽으로 움직여도 같아지는 것을 찾아요.'] }; }
      const x1 = rand(1, 3), y1 = rand(1, 2), dx = rand(2, 5), dy = rand(1, 3);
      const g = `<svg viewBox="0 0 360 260" style="width:100%;max-width:340px;display:block;margin:auto">${grid(9, 6, [[x1, y1, '가', OR], [x1 + dx, y1 + dy, '나', BL]], 18, 10, 36)}</svg>`;
      if (t === 4) return { prompt: '<b>가</b>에서 <b>나</b>까지 가려면<br><b>오른쪽</b>으로 몇 칸?', visual: g, kind: 'num', answer: dx, hints: ['세로줄을 한 칸씩 세어요.', '가가 있는 세로줄은 0부터 세어요.'], wrong: v => +v === dy ? '그건 아래쪽으로 간 칸 수예요.' : null };
      return { prompt: `<b>가</b>에서 오른쪽 ${dx}칸 간 뒤,<br>아래로 <b>몇 칸</b>?`, visual: g, kind: 'num', answer: dy, hints: ['가로줄을 한 칸씩 세어요.', '가에서 아래로 내려가며 세어요.'], wrong: v => +v === dx ? '그건 오른쪽으로 간 칸 수예요.' : null };
    },
  },
  title: '조각을 어떻게 움직일까?',
  story: {
    art: () => holeArt(`${piece(L, 210, 270, 80)}${hole(H1, 590, 270, 80)}`),
    text: '{name}, 다람이가 나무 조각을 <em>구멍</em>에 끼우려는데 <em>안 들어가요.</em>',
    sub: '조각을 어떻게 움직이면 될까요?',
  },
  think: { art: () => holeArt(`${piece(L, 210, 270, 80)}${hole(H1, 590, 270, 80)}`), q: '<em>조각이 안 맞을 때</em> 어떻게 해 볼까요?', sub: '맞고 틀린 것은 없어요.', picks: ['옆으로 밀어요', '빙글 돌려요', '거꾸로 뒤집어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${piece(L, 180, 250, 80)}${arrow(290, 250, 500, 250)}${piece(L, 620, 250, 80)}${tx(400, 460, '조각을 오른쪽으로 밀었어요', 44)}`, '조각을 오른쪽으로 밀기'), q: '먼저 아는 것! 밀었더니 <em>바뀐 것</em>은?', choices: ['위치', '모양', '크기'], answer: '위치', hint: '두 조각을 겹쳐 생각해 봐요.', fb: '맞아요! 밀면 <em>위치</em>만 바뀌어요.' },
  predict: {
    art: () => cream(`${qbox(140, 250)}${arrow(300, 250, 225, 250)}${piece(L, 400, 250, 70)}${arrow(500, 250, 575, 250)}${qbox(660, 250)}${tx(400, 70, '왼쪽과 오른쪽으로 뒤집기', 44)}`, '조각을 양쪽으로 뒤집기'),
    done: () => cream(`${piece(flipH(L), 140, 250, 60, '#93c5fd', BL)}${arrow(300, 250, 225, 250)}${piece(L, 400, 250, 70)}${arrow(500, 250, 575, 250)}${piece(flipH(L), 660, 250, 60, '#93c5fd', BL)}${tx(400, 70, '왼쪽과 오른쪽으로 뒤집기', 44)}${tx(400, 450, '두 모양이 똑같아요', 46, OR)}`, '양쪽으로 뒤집은 모양'),
    q: '<em>왼쪽</em>으로 뒤집은 모양과 <em>오른쪽</em>으로 뒤집은 모양은 같을까?', picks: ['같아요', '달라요'], right: '같아요',
    whys: ['좌우가 바뀌니까', '방향이 반대니까', '머릿속으로 뒤집어 보고'], go: '🪞 뒤집어 보기',
    say: '둘 다 <em>왼쪽과 오른쪽이 바뀌어</em> 똑같아요. 위·아래로 뒤집을 때도 같아요.', next: '구멍에 끼우기 ▶', label: '뒤집기 예상',
  },
  plans: {
    art: () => holeArt(`${piece(L, 210, 270, 80)}${hole(H1, 590, 270, 80)}`),
    head: '<em>네 가지</em>로 움직여 구멍에 끼워 봐요.', items: PLA, label: '구멍에 끼우기',
    ask: { q: '✅ 맞은 두 방법의 <em>같은 점</em>은?', choices: ['돌린 뒤 모양이 똑같아요', '조각이 커졌어요', '위치만 바뀌었어요'], answer: '돌린 뒤 모양이 똑같아요', hint: '두 방법으로 옮긴 조각을 견주어 봐요.', fb: '발견! <em>시계 방향 90°</em>와 <em>반대 방향 270°</em>는 같은 모양이 돼요.' },
  },
  explainArt: () => blue(`${tx(190, 80, '뒤집은 조각', 40)}${piece(flipH(L), 190, 260, 75, '#93c5fd', BL)}${tx(610, 80, '원래 조각', 40)}${piece(L, 610, 260, 75)}<line x1="400" y1="110" x2="400" y2="430" stroke="#64748b" stroke-width="6" stroke-dasharray="14 10"/>`, '거울처럼 바뀐 조각'),
  concept: i => {
    if (i === 0) return blue(`${piece(L, 180, 250, 75, '#e2e8f0', '#94a3b8')}${arrow(290, 250, 500, 250)}${piece(L, 620, 250, 75)}${tx(400, 450, '모양·크기는 그대로, 위치만', 44, OR)}`, '밀기');
    if (i === 1) return cream(`${piece(L, 220, 250, 75)}<line x1="400" y1="90" x2="400" y2="410" stroke="#64748b" stroke-width="6" stroke-dasharray="14 10"/>${piece(flipH(L), 580, 250, 75, '#93c5fd', BL)}${tx(400, 460, '거울처럼 바뀌어요', 46, OR)}`, '뒤집기');
    if (i === 2) return blue(`${tx(220, 70, '위로 뒤집기', 40)}${piece(flipV(L), 220, 250, 70, '#93c5fd', BL)}${tx(580, 70, '아래로 뒤집기', 40)}${piece(flipV(L), 580, 250, 70, '#93c5fd', BL)}${tx(400, 450, '서로 똑같아요', 46, OR)}`, '위와 아래로 뒤집기');
    if (i === 3) return cream(`${piece(L, 200, 260, 70)}${arrow(320, 260, 470, 260)}${piece(cw(L), 620, 260, 70)}${tx(400, 80, '시계 방향으로 90°', 48)}${tx(400, 450, '위쪽 → 오른쪽', 48, OR)}`, '시계 방향 90도 돌리기');
    if (i === 4) return blue(`${[L, cw(L), half(L), ccw(L)].map((c, k) => piece(c, 110 + k * 193, 240, 48)).join('')}${[0, 90, 180, 270].map((d, k) => tx(110 + k * 193, 370, `${d}°`, 40)).join('')}${tx(400, 455, '360° 돌리면 처음 모양', 46, OR)}`, '90도씩 돌리기');
    if (i === 5) return cream(`${grid(7, 5, [[1, 1, '', OR], [5, 4, '', BL]], 190, 60, 60)}${arrow(250, 120, 490, 120, OR)}${arrow(490, 120, 490, 300, OR)}${tx(400, 450, '오른쪽 4칸, 아래쪽 3칸', 46, OR)}`, '점의 이동');
    return blue(`${[0, 1, 2, 3].map(k => piece(k % 2 ? flipH(L) : L, 140 + k * 173, 170, 48, k % 2 ? '#93c5fd' : '#fbbf24')).join('')}${[0, 1, 2, 3].map(k => piece(k % 2 ? half(L) : flipV(L), 140 + k * 173, 330, 48, k % 2 ? '#fbbf24' : '#93c5fd')).join('')}${tx(400, 460, '움직여서 만든 무늬', 46, OR)}`, '무늬 만들기');
  },
  cards: [
    { t: '<em>밀면</em> 모양과 크기는 그대로, <em>위치</em>만 바뀌어요.' },
    { t: '<em>뒤집으면</em> 뒤집는 방향으로 <em>거울처럼</em> 바뀌어요.' },
    { t: '<em>위쪽</em>과 <em>아래쪽</em>으로 뒤집은 모양은 같고, 왼쪽과 오른쪽도 같아요.' },
    { t: '<em>돌리면</em> 돌린 만큼 위쪽이 옮겨 가요.' },
    { t: '90°씩 네 번, <em>360°</em> 돌리면 처음 모양이에요.' },
    { t: '점의 이동은 <em>어느 쪽</em>으로 <em>몇 칸</em>인지 말해요.' },
    { t: '밀고, 뒤집고, 돌려서 <em>규칙 있는 무늬</em>를 만들 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(`${tx(190, 80, '뒤집기', 46)}${piece(flipH(L), 190, 260, 75, '#93c5fd', BL)}${tx(610, 80, '돌리기', 46)}${piece(cw(L), 610, 260, 75)}`, '뒤집기와 돌리기'), q: '다람이에게 <em>뒤집기와 돌리기</em>의 다른 점을 알려 줄래?', sub: '“거울”이나 “방향”이라는 말도 써 봐요.', picks: ['뒤집으면 거울처럼, 돌리면 방향이 바뀌어', '둘은 늘 똑같아', '뒤집으면 크기가 커져', '아직 잘 모르겠어요'] },
  wonder: ['어떤 모양은 뒤집어도 똑같을까?', '글자 중에 뒤집어도 같은 것이 있을까?', '무늬는 어디에 쓰일까?', '지금은 없어요'],
  names: { count: '밀기에서 바뀌는 것', same: '두 돌리기의 같은 점' },
  tips: ['색종이 조각을 직접 밀고 뒤집고 돌려 보기', '거울 옆에 글자를 놓고 어떻게 보이는지 말하기', '집에서 “오른쪽 세 걸음, 앞으로 두 걸음” 길 안내 놀이하기'],
  notes: ['조각과 구멍은 지어낸 예시예요.', '교육과정: 4학년 1학기 「평면도형의 이동」.'],
});

})();
