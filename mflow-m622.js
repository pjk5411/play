/* 6-2 2단원 「공간과 입체」(쌓기나무)
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: 여러 방향에서 본 모양 → 본 모양 그리기 → 개수 구하기 두 차시 → 쌓은 모양 알아보기 → 여러 가지 모양 만들기). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const OR = '#c2410c', BL = '#1d4f91', GR = '#166534';

/* h[r][c] : r 은 뒤(0)에서 앞으로, c 는 왼쪽에서 오른쪽 */
const iso = (map, cx, cy, s) => {
  const cubes = [];
  map.forEach((row, y) => row.forEach((n, x) => { for (let z = 0; z < n; z++) cubes.push([x, y, z]); }));
  cubes.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]));
  const R = map.length, C = map[0].length, top = Math.max(1, ...map.flat());
  const P = (x, y, z) => [(x - y) * .866 * s, (x + y) * .5 * s - z * s];
  const xs = [P(0, R, 0)[0], P(C, 0, 0)[0]], ys = [P(0, 0, top)[1], P(C, R, 0)[1]];
  const ox = cx - (xs[0] + xs[1]) / 2, oy = cy - (ys[0] + ys[1]) / 2;
  const q = (pts, f) => `<polygon points="${pts.map(p => { const [a, b] = P(...p); return `${(a + ox).toFixed(1)},${(b + oy).toFixed(1)}`; }).join(' ')}" fill="${f}" stroke="#7c4a12" stroke-width="${Math.max(2, s / 18)}" stroke-linejoin="round"/>`;
  return cubes.map(([x, y, z]) => q([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#fde3a7') + q([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#e9a84c') + q([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], '#c9822f')).join('');
};
const front = m => m[0].map((_, c) => Math.max(...m.map(r => r[c])));
const side = m => m.map(r => Math.max(...r)).reverse();
/* 앞·옆에서 본 모양 : 열마다 cols[i] 칸, 아래를 맞춤 */
const view = (cols, x, y, s, fill = '#93c5fd') => cols.map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${x + i * s}" y="${y - (k + 1) * s}" width="${s}" height="${s}" fill="${fill}" stroke="#1e3a8a" stroke-width="${Math.max(2, s / 14)}"/>`).join('')).join('');
/* 위에서 본 모양 */
const top = (m, x, y, s, num, test = n => n > 0) => m.map((r, j) => r.map((n, i) => !test(n) ? '' : `<rect x="${x + i * s}" y="${y + j * s}" width="${s}" height="${s}" fill="#fff7d6" stroke="#7c4a12" stroke-width="${Math.max(2, s / 14)}"/>${num ? tx(x + i * s + s / 2, y + j * s + s * .7, n, s * .55, '#1d3b57', 'middle', false) : ''}`).join('')).join('');

const SAMPLE = [[3, 1, 2], [1, 2, 1]];
const HIDE5 = [[1, 1], [1, 2]], HIDE4 = [[0, 1], [1, 2]];

const two = () => cream(`${tx(400, 60, '앞에서 보면 똑같대요', 44)}${iso([[2, 1], [1, 1]], 210, 240, 74)}${iso([[1, 1], [2, 1]], 590, 240, 74)}${tx(210, 440, '다람이 집', 34, BL)}${tx(590, 440, '친구 집', 34, OR)}`, '서로 다르게 쌓은 두 모양');
const hid = () => cream(`${tx(400, 60, '쌓기나무는 모두 몇 개?', 46)}${iso(HIDE5, 400, 280, 110)}`, '쌓기나무를 비스듬히 본 그림');
const hidDone = () => blue(`${tx(400, 60, '위에서 내려다보니', 46)}${top(HIDE4, 140, 120, 100, true)}${top(HIDE5, 470, 120, 100, true)}${tx(240, 390, '4개', 44, OR)}${tx(570, 390, '5개', 44, OR)}${tx(400, 462, '비스듬히 보면 그림이 똑같아요', 36, BL)}`, '네 개일 때와 다섯 개일 때의 위에서 본 모양');

const PLA = {
  one: { btn: '👀 앞에서 본 모양만', name: '앞 모양만', ok: false, result: '여러 가지', note: '뒤를 알 수 없어요', art: () => blue(`${tx(400, 66, '앞에서 본 모양', 46)}${view(front(SAMPLE), 265, 370, 90)}${tx(400, 450, '앞뒤에 몇 개인지는 몰라요', 38, OR)}`, '앞에서 본 모양') },
  flat: { btn: '🗺️ 위에서 본 모양만', name: '위 모양만', ok: false, result: '높이 모름', note: '자리만 알아요', art: () => blue(`${tx(400, 66, '위에서 본 모양', 46)}${top(SAMPLE, 265, 130, 90, false)}${tx(400, 420, '몇 층인지는 몰라요', 38, OR)}`, '위에서 본 모양') },
  num: { btn: '🔢 위에서 본 모양에 수 쓰기', name: '수 쓰기', ok: true, result: '10개', note: '자리마다 층수', art: () => cream(`${tx(400, 66, '자리마다 층수를 써요', 46)}${iso(SAMPLE, 220, 260, 56)}${top(SAMPLE, 450, 180, 90, true)}${tx(400, 462, '3+1+2+1+2+1 = 10', 40, GR)}`, '쌓은 모양과 자리별 층수') },
  layer: { btn: '🍰 층별로 모양 그리기', name: '층별', ok: true, result: '10개', note: '6+3+1', art: () => cream(`${tx(400, 66, '층마다 잘라서 봐요', 46)}${[1, 2, 3].map((k, i) => top(SAMPLE, 40 + i * 260, 170, 70, false, n => n >= k) + tx(145 + i * 260, 370, `${k}층`, 38, BL)).join('')}${tx(400, 450, '6 + 3 + 1 = 10', 44, GR)}`, '일 층, 이 층, 삼 층 모양') },
};

const rmap = (R, C, max, zero) => { let m; do { m = Array.from({ length: R }, () => Array.from({ length: C }, () => Math.random() < zero ? 0 : rand(1, max))); } while (front(m).includes(0) || side(m).includes(0) || Math.max(...m.flat()) < 2); return m; };
const stair = () => { let m; do { m = []; let prev = [3, 3, 3]; for (let r = 0; r < 3; r++) { let lim = 3; const row = prev.map(p => { const v = rand(0, Math.min(p, lim)); lim = v; return v; }); m.push(row); prev = row; } } while (m[0][0] < 2 || m[0][1] < 1 || m[1][0] < 1 || m.flat().reduce((a, b) => a + b, 0) < 5); return m; };
const sum = m => m.flat().reduce((a, b) => a + b, 0);
const pic = (inner, w, h_, max = 330) => `<svg viewBox="0 0 ${w} ${h_}" style="width:100%;max-width:${max}px;display:block;margin:auto">${inner}</svg>`;
const numMap = m => pic(top(m, 90, 8, 58, true) + tx(177, 8 + 58 * m.length + 30, '앞', 24, BL), 354, 48 + 58 * m.length, 280);

const viewQ = (label, say, m, ans, other) => {
  const a = ans.join(','), list = [a], add = c => { const s = c.join(','); if (list.length < 4 && c.length === ans.length && c.every(v => v >= 1 && v <= 4) && !list.includes(s)) list.push(s); };
  add([...ans].reverse()); add(other);
  for (let k = 0; k < 40 && list.length < 4; k++) { const c = [...ans], i = rand(0, c.length - 1); c[i] += pick([-1, 1]); add(c); }
  return { prompt: `${label}에서 본 모양은?`, say, visual: numMap(m), kind: 'choice', choices: shuffle(list.slice()), answer: a, label: o => `<span class="m622v">${pic(view(o.split(',').map(Number), (132 - o.split(',').length * 30) / 2, 126, 30), 132, 132, 110)}</span>`, hints: [label === '앞' ? '앞에서는 세로줄마다 가장 높은 층이 보여요.' : '오른쪽 옆에서는 가로줄마다 가장 높은 층이 보여요. 앞줄이 왼쪽에 와요.', '줄마다 가장 큰 수를 찾아요.'] };
};

room({
  css: '.choices.mch:has(.m622v){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(420px,90vw);max-width:100%;margin-inline:auto;gap:8px}.choices.mch:has(.m622v) .choice{width:100%;padding:4px}.m622v{display:block}.m622g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;width:44%}.m622g button{min-height:52px;border:3px solid #7c4a12;border-radius:10px;background:#fff7d6;font:inherit;font-size:24px;color:#1d3b57;padding:0}',
  unit: {
    id: 'm622', g: 6, s: 2, name: '공간과 입체', icon: '🧊',
    concept: '쌓은 모양은 한쪽에서만 보면 알 수 없어요. 위에서 본 모양에 층수를 쓰거나 층별로 나타내면 모양과 개수를 정확히 알 수 있어요.',
    explore() {
      const m = [[1, 1, 1], [1, 1, 1]], want = [[3, 1, 2], [1, 2, 1]];
      const el = h(`<div style="width:100%;max-width:420px;margin:auto"><div style="display:flex;gap:8px;align-items:center;justify-content:center"><svg class="m622i" viewBox="0 0 220 180" style="width:52%"></svg><div class="m622g">${m.flat().map((_, i) => `<button aria-label="${i < 3 ? '뒷줄' : '앞줄'} ${i % 3 + 1}번째 자리">1</button>`).join('')}</div></div><svg viewBox="0 0 400 104" style="width:100%;display:block">${tx(78, 58, '앞에서', 24, BL)}${view(front(want), 135, 100, 30)}${tx(286, 58, '옆에서', 24, BL)}${view(side(want), 335, 100, 30)}</svg></div>`);
      const sv = $('.m622i', el), bs = $$('button', el);
      const draw = () => { sv.innerHTML = iso(m, 110, 90, 34); bs.forEach((b, i) => { b.textContent = m[Math.floor(i / 3)][i % 3]; }); };
      bs.forEach((b, i) => { b.onclick = () => { const r = Math.floor(i / 3), c = i % 3; m[r][c] = m[r][c] % 3 + 1; SFX.tap(); draw(); }; });
      draw();
      return {
        prompt: '자리를 눌러<br><b>앞·옆 모양</b>이<br>똑같게 쌓아요.', say: '자리를 눌러 앞에서 본 모양과 옆에서 본 모양이 똑같게 쌓아 봐요. 옆은 오른쪽에서 본 모양이에요.', visual: el, kind: 'check', checkLabel: '다 쌓았어요 ✔', check: () => front(m).join() === front(want).join() && side(m).join() === side(want).join(),
        hints: ['앞에서 볼 때 왼쪽 줄은 몇 층인가요?', '옆에서 왼쪽은 앞줄, 오른쪽은 뒷줄이에요.'],
        wrong: () => '앞이나 옆에서 본 모양이 아직 달라요.',
      };
    },
    explain: { q: '그림 한 장만 보면<br>왜 <b>개수</b>를 모를 수 있을까?', c: [
      { t: '뒤에 가려진 쌓기나무가 있을 수 있어서', ok: true, fb: '맞아요! 그래서 위에서 본 모양과 층수가 필요해요.' },
      { t: '쌓기나무가 모두 같은 모양이라서', ok: false, fb: '모양이 같아도 다 보이면 셀 수 있어요.' },
      { t: '그림이 너무 작아서', ok: false, fb: '크게 그려도 뒤는 여전히 안 보여요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const m = rmap(2, 3, 3, .15); return { prompt: '쌓기나무는<br>모두 몇 개?', say: '위에서 본 모양의 수는 그 자리의 층수예요. 모두 몇 개일까요?', visual: numMap(m), kind: 'num', answer: sum(m), hints: ['칸의 수는 그 자리에 쌓은 개수예요.', '칸의 수를 모두 더해요.'] }; }
      if (t === 1) { const m = rmap(2, 3, 3, .1), lv3 = [1, 2, 3].filter(k => m.flat().some(n => n >= k)); return { prompt: '층별 모양이에요.<br>모두 몇 개?', say: '층마다의 모양이에요. 쌓기나무는 모두 몇 개일까요?', visual: pic(lv3.map((k, j) => top(m, 10 + j * 130, 10, 36, false, n => n >= k) + tx(64 + j * 130, 116, `${k}층`, 24, BL)).join(''), 10 + lv3.length * 130, 126, 400), kind: 'num', answer: sum(m), hints: ['층마다 칸을 세요.', '층마다 센 수를 더해요.'] }; }
      if (t === 2) { const m = rmap(3, 3, 3, .3); return viewQ('앞', '위에서 본 모양의 수를 보고, 앞에서 본 모양을 골라요.', m, front(m), side(m)); }
      if (t === 3) { const m = rmap(3, 3, 3, .3); return viewQ('오른쪽 옆', '위에서 본 모양의 수를 보고, 오른쪽 옆에서 본 모양을 골라요.', m, side(m), front(m)); }
      if (t === 4) { const m = rmap(3, 3, 3, .2), k = pick([2, 2, 3].filter(x => m.flat().some(n => n >= x))); return { prompt: `<b>${k}층</b>에 놓인<br>쌓기나무는 몇 개?`, say: `${k}층에 놓인 쌓기나무는 몇 개일까요?`, visual: numMap(m), kind: 'num', answer: m.flat().filter(n => n >= k).length, hints: [`${k}층이 있는 자리는 수가 ${k} 이상이에요.`, `${k} 이상인 칸을 세요.`] }; }
      const m = stair();
      return { prompt: '위에서 본 모양을<br>보고 세요.<br>모두 몇 개?', say: '비스듬히 본 그림과 위에서 본 모양이에요. 쌓기나무는 모두 몇 개일까요?', visual: pic(iso(m, 130, 105, 42) + tx(330, 40, '위에서', 22, BL) + top(m, 282, 52, 32, false), 390, 210, 420), kind: 'num', answer: sum(m), hints: ['위에서 본 모양의 자리마다 몇 층인지 세요.', '자리마다 센 층수를 더해요.'] };
    },
  },
  title: '한쪽에서만 보고 똑같이 쌓을 수 있을까?',
  story: {
    art: two,
    text: `{name}, 다람이와 친구가 <em>쌓기나무</em>로 집을 지었어요.`,
    sub: '둘 다 “앞에서 보면 왼쪽은 2층, 오른쪽은 1층”이래요.',
  },
  think: { art: two, q: '<em>앞에서 본 모양</em>이 같으면 똑같이 쌓은 걸까?', sub: '맞고 틀린 것은 없어요.', picks: ['똑같이 쌓은 거예요', '다를 수도 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 70, '쌓기나무 3개를 위로', 46)}${iso([[3]], 400, 290, 100)}`, '세 층으로 쌓은 쌓기나무'), q: '먼저 아는 것! 이 탑을 <em>바로 위에서</em> 보면 어떻게 보일까?', choices: ['네모 1칸', '네모 3칸이 세로로', '네모 3칸이 가로로'], answer: '네모 1칸', hint: '머리 위에서 내려다본다고 생각해요.', fb: '맞아요! 위에서는 <em>맨 위의 면</em>만 보여요.' },
  predict: {
    art: hid,
    done: hidDone,
    q: '이 그림만 보고 <em>개수</em>를 정확히 알 수 있을까?', picks: ['알 수 없어요', '4개가 확실해요', '5개가 확실해요'], right: '알 수 없어요',
    whys: ['뒤에 안 보이는 자리가 있을 수 있어서', '보이는 것만 세면 되니까', '바닥 자리마다 하나씩은 꼭 있으니까'], go: '🔍 위에서 내려다보기',
    say: '뒤에 하나가 <em>있어도 없어도</em> 그림이 같아요. 그래서 4개일 수도, 5개일 수도 있어요.', next: '정확히 알려면? ▶', label: '가려진 곳 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 66, '이 모양을 친구에게', 46)}${tx(400, 126, '똑같이 알려 주려면?', 46)}${iso(SAMPLE, 400, 325, 56)}`, '친구에게 알려 줄 쌓은 모양'),
    head: '모양을 알려 주는 방법을 <em>네 가지</em> 써 봐요.', items: PLA, label: '쌓은 모양 알려 주기',
    ask: { q: '✅ 똑같이 쌓을 수 있는 방법의 <em>같은 점</em>은?', choices: ['자리마다 높이를 알 수 있어요', '한쪽에서만 보고 그렸어요', '색을 칠했어요'], answer: '자리마다 높이를 알 수 있어요', hint: '수를 쓴 것과 층별 모양에서 무엇을 알 수 있나요?', fb: '발견! <em>어느 자리에 몇 층</em>인지 알면 똑같이 쌓을 수 있어요.' },
  },
  explainArt: hidDone,
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return hidDone();
    if (i === 1) return blue(`${head('보는 방향마다 달라요')}${top(SAMPLE, 50, 160, 68, false)}${view(front(SAMPLE), 310, 340, 68)}${view(side(SAMPLE), 590, 340, 68)}${tx(152, 420, '위', 40, BL)}${tx(412, 420, '앞', 40, BL)}${tx(658, 420, '오른쪽 옆', 40, BL)}`, '위, 앞, 옆에서 본 모양');
    if (i === 2) return PLA.num.art();
    if (i === 3) return PLA.layer.art();
    if (i === 4) return blue(`${head('앞에서는 가장 높은 층')}${top(SAMPLE, 70, 170, 90, true)}${view(front(SAMPLE), 450, 440, 90)}<path d="M360 260h60m-22 -18l22 18-22 18" fill="none" stroke="${OR}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${tx(205, 420, '앞', 38, BL)}`, '세로줄의 가장 큰 수가 앞에서 본 높이');
    if (i === 5) return cream(`${head('붙여서 여러 모양 만들기')}${iso([[1, 1, 1]], 150, 260, 60)}${iso([[1, 1], [1, 0]], 420, 260, 60)}${iso([[2], [1]], 670, 260, 60)}${tx(400, 450, '3개를 붙여도 모양이 여러 가지', 38, OR)}`, '쌓기나무 세 개를 붙인 여러 모양');
    return hidDone();
  },
  cards: [
    { t: '같은 모양도 <em>보는 방향</em>에 따라 다르게 보여요.' },
    { t: '<em>위·앞·옆</em>에서 본 모양을 그려 나타낼 수 있어요.' },
    { t: '위에서 본 모양의 각 칸에 <em>층수</em>를 쓰면 개수를 알 수 있어요.' },
    { t: '<em>층별 모양</em>을 그리면 층마다 세어 더할 수 있어요.' },
    { t: '앞과 옆에서는 줄마다 <em>가장 높은 층</em>이 보여요.' },
    { t: '쌓기나무를 붙이면 <em>여러 가지 모양</em>을 만들 수 있어요.' },
    { t: '한쪽 모습만으로는 <em>가려진 곳</em>을 알 수 없어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: two, q: '다람이에게 <em>똑같이 쌓는 방법</em>을 알려 줄래?', sub: '“위에서”, “층”이라는 말도 써 봐요.', picks: ['위에서 본 모양에 층수를 써', '앞에서 본 모양만 알려 주면 돼', '아직 잘 모르겠어요'] },
  wonder: ['건물 설계도에는 어떤 그림이 있을까?', '4개를 붙이면 모양이 몇 가지일까?', '거울에 비춘 모양은 같은 모양일까?', '지금은 없어요'],
  names: { count: '위에서 본 탑 (앞에서 배운 것)', same: '똑같이 쌓는 방법의 같은 점' },
  tips: ['블록으로 탑을 쌓고 위·앞·옆에서 사진 찍어 보기', '사진 한 장만 보여 주고 똑같이 쌓게 해 보기', '“뒤에 뭐가 있을 것 같아?” 묻기'],
  notes: ['집 짓기 이야기는 지어낸 예시예요.', '여기서 옆은 오른쪽에서 본 모양이에요.', '교육과정: 6학년 2학기 「공간과 입체」.'],
});

})();
