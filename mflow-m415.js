/* 4-1 5단원 「분수의 덧셈과 뺄셈」 — 분모가 같은 분수: 진분수 덧셈 → 합이 1보다 큰 덧셈 → 대분수 덧셈 → 진분수 뺄셈 → 1·자연수에서 빼기 → 대분수 뺄셈(받아내림, 가분수) */
(() => {
if (!window.MFG4) return;
const { room, blue, cream, style } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';
const CR = '#f59e0b', SK = '#60a5fa', BASE = '#fdf3dc';

/* 글 속 분수 */
const F = (n, d) => `<span class="m4fr"><span>${n}</span><span>${d}</span></span>`;
/* 'w n/d' 꼴 글자를 분수 모양으로 */
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
const read = s => String(s).replace(/(\d+) (\d+)\/(\d+)/g, (_, w, n, d) => `${w}${josa(w, '과', '와')} ${d}분의 ${n}`).replace(/(\d+)\/(\d+)/g, '$2분의 $1');
const fmt = (t, d) => { const w = Math.floor(t / d), r = t % d; return !w ? `${r}/${d}` : !r ? `${w}` : `${w} ${r}/${d}`; };
/* 그림 속 분수: 가운데 (x,y) */
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .55}" y1="${y}" x2="${x + s * .55}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
/* 둥근 케이크: d조각, colors[i] 가 없으면 빈 조각. d=1 은 자르지 않은 한 판 */
const pie = (cx, cy, r, d, colors) => {
  if (d === 1) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${colors[0] || BASE}" stroke="#92400e" stroke-width="4"/>`;
  return Array.from({ length: d }, (_, i) => {
    const a = i / d * 2 * Math.PI - Math.PI / 2, b = (i + 1) / d * 2 * Math.PI - Math.PI / 2;
    return `<path d="M${cx} ${cy} L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)} Z" fill="${colors[i] || BASE}" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>`;
  }).join('');
};
const fill = (n, c) => Array(n).fill(c);
/* 3/8 + 4/8 두 접시 */
const two = () => `${pie(220, 210, 125, 8, fill(3, CR))}${tx(400, 232, '+', 80)}${pie(580, 210, 125, 8, fill(4, SK))}${fr(220, 420, 3, 8, 50)}${fr(580, 420, 4, 8, 50)}`;
const numline = () => {
  const X = k => 80 + k * 80, y = 270;
  const hop = (a, b, c, t) => `<path d="M${X(a)} ${y - 8} Q${(X(a) + X(b)) / 2} ${y - 150} ${X(b)} ${y - 8}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>${tx((X(a) + X(b)) / 2, y - 105, t, 40, c)}`;
  return `<line x1="${X(0)}" y1="${y}" x2="${X(8)}" y2="${y}" stroke="${INK}" stroke-width="6"/>${Array.from({ length: 9 }, (_, k) => `<line x1="${X(k)}" y1="${y - 16}" x2="${X(k)}" y2="${y + 16}" stroke="${INK}" stroke-width="5"/>`).join('')}${tx(X(0), y + 80, '0', 44)}${tx(X(8), y + 80, '1', 44)}${tx(X(7), y + 80, '?', 44, OR)}${hop(0, 3, OR, '3칸')}${hop(3, 7, BL, '4칸')}`;
};

const PLA = {
  plate: { btn: '🍰 한 접시에 모으기', name: '한 접시에 모으기', ok: true, result: '8분의 7', note: '8분의 1이 7개', art: () => blue(`${pie(400, 215, 160, 8, [...fill(3, CR), ...fill(4, SK)])}${tx(400, 450, '8분의 1이 3개와 4개', 46, OR)}`, '한 판에 모은 케이크') },
  line: { btn: '📏 수직선에서 뛰기', name: '수직선', ok: true, result: '8분의 7', note: '3칸 가고 4칸 더', art: () => blue(`${tx(400, 80, '0에서 1까지를 똑같이 8칸으로', 42)}${numline()}`, '수직선에서 더하기') },
  top: { btn: '🔢 분자끼리만 더하기', name: '분자끼리 더하기', ok: true, result: '8분의 7', note: '분모 8은 그대로', art: () => blue(`${fr(150, 230, 3, 8, 90)}${tx(270, 262, '+', 80)}${fr(390, 230, 4, 8, 90)}${tx(510, 262, '=', 80)}${fr(650, 230, '3+4', 8, 90, OR)}`, '분자끼리 더하는 식') },
  both: { btn: '✏️ 분모끼리도 더하기', name: '분모끼리도 더하기', ok: false, result: '16분의 7은 아니에요', note: '조각 크기가 달라져요', art: () => blue(`${pie(230, 230, 150, 8, [...fill(3, CR), ...fill(4, SK)])}${pie(590, 230, 150, 16, [...fill(3, CR), ...fill(4, SK)])}${tx(230, 450, '먹은 양', 46)}${tx(590, 450, '16분의 7', 46, RED)}`, '8조각 케이크와 16조각 케이크') },
};

/* 연습 문제: 답과 헷갈리기 쉬운 보기 */
const ask = (expr, ans, wrongs, d, hints) => {
  const set = [ans];
  for (const w of wrongs) if (set.length < 4 && !set.includes(w)) set.push(w);
  const val = s => { const m = s.match(/^(?:(\d+) )?(?:(\d+)\/(\d+))?$/); return m ? +(m[1] || 0) + (m[2] ? m[2] / m[3] : 0) : +s; };
  for (let k = 1; set.length < 4; k++) { const t = Math.round(val(ans) * d) + k; const s = fmt(t, d); if (!set.includes(s)) set.push(s); }
  return { prompt: `<b>${show(expr)}</b> = ?`, say: (r => `${r}${josa(r, '은', '는')} 얼마일까요?`)(read(expr).replace('+', '더하기').replace('−', '빼기')), kind: 'choice', choices: set, answer: ans, label: show, hints };
};

room({
  css: '.choices.mch:has(.m4fr){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m4fr) .choice{width:100%;font-size:27px;min-height:66px}.m4fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m4fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m4fr>span:last-child{padding:0 .2em}',
  unit: {
    id: 'm415', s: 1, name: '분수의 덧셈과 뺄셈', icon: '🍰',
    concept: '분모가 같은 분수는 단위분수가 몇 개인지 세어요. 분모는 그대로, 분자끼리 더하거나 빼요. 뺄 수 없으면 자연수 1을 분수로 바꿔요.',
    explore() {
      let whole = 2, part = 1, eat = 0;
      const el = h(`<div style="width:100%;max-width:360px;margin:auto;text-align:center">
        <svg viewBox="0 0 440 180" style="width:100%;height:auto;display:block"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="cut" style="margin:0;font-size:18px;padding:8px 6px">🔪 한 판 자르기</button><button class="bigbtn alt" data-k="eat" style="margin:0;font-size:18px;padding:8px 6px">😋 4분의 1 먹기</button></div></div>`);
      const draw = () => {
        const items = Array(whole).fill(1);
        for (let p = part; p > 0; p -= 4) items.push({ n: Math.min(4, p) });
        const w = 440 / Math.max(items.length, 1);
        $('svg', el).innerHTML = items.map((it, i) => { const cx = w * i + w / 2, r = Math.min(64, w / 2 - 8); return it === 1 ? pie(cx, 80, r, 1, [CR]) : pie(cx, 80, r, 4, fill(it.n, CR)); }).join('') + tx(220, 172, `먹은 조각 ${eat}개`, 28);
      };
      draw();
      $$('button', el).forEach(b => b.onclick = () => {
        if (b.dataset.k === 'cut') { if (!whole) { SFX.no(); toast('자를 판이 더 없어요'); return; } if (part > 0 && eat >= 3) { toast('다 먹었어요. 남은 양을 골라요'); return; } whole--; part += 4; }
        else { if (eat >= 3) { toast('4분의 3을 다 먹었어요. 남은 양을 골라요'); return; } if (!part) { SFX.no(); toast('낱조각이 없어요. 어떻게 하면 될까?'); return; } part--; eat++; }
        SFX.pop(); draw();
      });
      return {
        prompt: `케이크 <b>${show('2 1/4')}</b>판에서<br><b>${show('3/4')}</b>판을 먹으면 남는 것은?`, say: '케이크 2와 4분의 1판에서 4분의 3판을 먹으면 남는 것은 얼마일까요?', visual: el, kind: 'choice', choices: ['1 2/4', '2 2/4', '1 1/4', '2 1/4'], label: show,
        check: v => eat === 3 && v === '1 2/4',
        hints: ['낱조각은 1개뿐이에요. 3개를 먹으려면?', '한 판을 4조각으로 자른 다음 먹어 봐요.', '남은 판과 남은 조각을 세어요.'],
        wrong: () => eat < 3 ? '먼저 4분의 1을 세 번 먹어 봐요.' : null,
      };
    },
    explain: { q: '왜 <b>한 판을 4조각으로</b> 잘라야 했을까?', c: [
      { t: '4분의 1짜리가 1개뿐이라 3개를 뺄 수 없어서', ok: true, fb: '맞아요! 자연수 1을 4분의 4로 바꾸면 뺄 수 있어요.' },
      { t: '케이크가 더 많아져야 해서', ok: false, fb: '잘라도 케이크의 양은 그대로예요.' },
      { t: '분모를 빼야 해서', ok: false, fb: '분모는 조각의 크기를 나타내요. 빼지 않아요.' }] },
    gen(lv, i) {
      const t = i % 6, d = rand(5, 11);
      if (t === 0) { const a = rand(1, d - 3), b = rand(1, d - 1 - a); return ask(`${a}/${d} + ${b}/${d}`, fmt(a + b, d), [`${a + b}/${d * 2}`, fmt(Math.abs(a - b) || 1, d), fmt(a + b + 1, d)], d, ['분모가 같으면 조각 크기가 같아요.', '단위분수가 모두 몇 개인지 세어요.']); }
      if (t === 1) { const a = rand(3, d - 1), b = rand(d - a + 1, d - 1); return ask(`${a}/${d} + ${b}/${d}`, fmt(a + b, d), [`${a + b}/${d * 2}`, fmt(a + b - d, d), fmt(a + b + d, d)], d, ['분자끼리 더해 봐요.', '1보다 크면 대분수로 바꿔요.']); }
      if (t === 2) { const w1 = rand(1, 3), w2 = rand(1, 3), a = rand(1, d - 1), b = rand(1, d - 1), s = (w1 + w2) * d + a + b; return ask(`${w1} ${a}/${d} + ${w2} ${b}/${d}`, fmt(s, d), [fmt(s - d, d), fmt(s + d, d), `${w1 + w2} ${a + b}/${d * 2}`], d, ['자연수끼리, 분수끼리 더해요.', '분수의 합이 1보다 크면 자연수에 1을 더해요.']); }
      if (t === 3) { const a = rand(3, d - 1), b = rand(1, a - 1); return ask(`${a}/${d} − ${b}/${d}`, fmt(a - b, d), [fmt(a + b, d), `${a - b}/${d * 2}`, fmt(a - b + 1, d)], d, ['분모는 그대로 두어요.', '단위분수가 몇 개 남는지 세어요.']); }
      if (t === 4) { const w = rand(2, 5), b = rand(1, d - 1), r = w * d - b; return ask(`${w} − ${b}/${d}`, fmt(r, d), [fmt(r + d, d), fmt((w - 1) * d + b, d), fmt(r - d, d)], d, ['자연수에서 1을 떼어 분수로 바꿔요.', '1은 분모와 분자가 같은 분수예요.']); }
      const w2 = rand(1, 2), w1 = w2 + rand(1, 3), a = rand(1, d - 2), b = rand(a + 1, d - 1), r = (w1 - w2) * d + a - b;
      return ask(`${w1} ${a}/${d} − ${w2} ${b}/${d}`, fmt(r, d), [fmt((w1 - w2) * d + b - a, d), fmt(r + d, d), fmt(r + 1, d)], d, ['분수끼리 바로 뺄 수 있나요?', '자연수에서 1을 빌려 분수로 바꾸거나, 가분수로 바꿔 계산해요.']);
    },
  },
  title: '케이크는 모두 얼마나 먹었을까?',
  story: {
    art: () => cream(`${two()}${tx(220, 62, '다람이', 44)}${tx(580, 62, '친구', 44)}`, '8조각 케이크 두 접시'),
    text: '{name}, 같은 크기의 케이크를 <em>8조각</em>으로 잘라 다람이는 <em>3조각</em>, 친구는 <em>4조각</em> 먹었어요.',
    sub: '둘이 먹은 것은 한 판의 얼마일까요?',
  },
  think: { art: () => cream(`${fr(230, 230, 3, 8, 110)}${tx(400, 270, '+', 100)}${fr(570, 230, 4, 8, 110)}`, '8분의 3 더하기 8분의 4'), q: '<em>8분의 3</em>과 <em>8분의 4</em>를 <em>어떻게</em> 더할까?', sub: '맞고 틀린 것은 없어요.', picks: ['조각을 모아서 세어요', '위의 수끼리만 더해요', '위아래를 모두 더해요', '잘 모르겠어요'] },
  know: { art: () => blue(`${pie(400, 250, 180, 8, fill(3, CR))}`, '8조각 중 3조각이 색칠된 케이크'), q: '먼저 아는 것! 색칠한 부분은 <em>얼마</em>?', choices: ['8분의 3', '3분의 8', '8분의 5'], answer: '8분의 3', hint: '전체 조각 수가 분모예요.', fb: '맞아요! <em>8분의 1</em>이 3개예요.' },
  predict: {
    art: () => cream(two(), '두 접시의 케이크'),
    done: () => cream(`${pie(400, 215, 160, 8, [...fill(3, CR), ...fill(4, SK)])}${tx(400, 450, '8조각 중 7조각', 50, OR)}`, '한 판에 모은 케이크'),
    q: '둘이 먹은 것은 한 판의 <em>얼마</em>일까?', picks: ['8분의 7', '16분의 7', '8분의 12'], right: '8분의 7',
    whys: ['조각 수를 세어 보고', '위아래를 더해서', '그림을 겹쳐 보고'], go: '🍽️ 한 접시에 모으기',
    say: '8분의 1조각이 <em>모두 7개</em>라서 <em>8분의 7</em>이에요.', next: '여러 방법으로 확인하기 ▶', label: '케이크 덧셈 예상',
  },
  plans: {
    art: () => blue(two(), '두 접시의 케이크'),
    head: '<em>네 가지</em> 방법으로 확인해 봐요.', items: PLA, label: '분수 더하기',
    ask: { q: '✅ 맞은 방법들의 <em>같은 점</em>은?', choices: ['8분의 1이 몇 개인지 세었어요', '분모를 더했어요', '케이크를 더 잘게 잘랐어요'], answer: '8분의 1이 몇 개인지 세었어요', hint: '조각 하나의 크기는 바뀌었나요?', fb: '발견! <em>분모는 그대로</em> 두고 <em>분자끼리</em> 더해요.' },
  },
  explainArt: () => blue(`${pie(130, 200, 105, 1, [CR])}${pie(385, 200, 105, 4, fill(4, CR))}${pie(650, 200, 105, 4, fill(1, CR))}${tx(130, 370, '1판', 44)}${fr(385, 390, 4, 4, 46)}${fr(650, 390, 1, 4, 46)}`, '한 판을 4조각으로 자른 케이크'),
  concept: i => {
    if (i === 0) return blue(`${fr(150, 190, 3, 8, 80)}${tx(265, 218, '+', 70)}${fr(380, 190, 4, 8, 80)}${tx(495, 218, '=', 70)}${fr(630, 190, 7, 8, 80, OR)}${tx(400, 420, '분모는 그대로, 분자끼리', 46, OR)}`, '진분수의 덧셈');
    if (i === 1) return cream(`${pie(200, 170, 120, 8, fill(8, CR))}${pie(580, 170, 120, 8, fill(3, CR))}${fr(120, 390, 5, 8, 48)}${tx(190, 410, '+', 48)}${fr(260, 390, 6, 8, 48)}${tx(340, 410, '=', 48)}${fr(420, 390, 11, 8, 48)}${tx(505, 410, '=', 48)}${tx(590, 410, '1', 60, OR)}${fr(660, 390, 3, 8, 48, OR)}`, '합이 1보다 큰 덧셈');
    if (i === 2) return blue(`${tx(400, 90, '자연수끼리, 분수끼리', 46, BL)}${tx(120, 280, '1', 90)}${fr(200, 250, 2, 5, 70)}${tx(295, 282, '+', 70)}${tx(385, 280, '2', 90)}${fr(465, 250, 1, 5, 70)}${tx(560, 282, '=', 70)}${tx(650, 280, '3', 90, OR)}${fr(730, 250, 3, 5, 70, OR)}`, '대분수의 덧셈');
    if (i === 3) return cream(`${fr(150, 190, 5, 6, 80)}${tx(265, 218, '−', 70)}${fr(380, 190, 3, 6, 80)}${tx(495, 218, '=', 70)}${fr(630, 190, 2, 6, 80, OR)}${tx(400, 420, '남은 6분의 1은 2개', 46, OR)}`, '진분수의 뺄셈');
    if (i === 4) return blue(`${pie(400, 180, 130, 4, [BASE, CR, CR, CR])}${tx(90, 420, '1', 70)}${tx(160, 420, '−', 60)}${fr(230, 400, 1, 4, 54)}${tx(320, 420, '=', 60)}${fr(410, 400, 4, 4, 54, BL)}${tx(490, 420, '−', 60)}${fr(560, 400, 1, 4, 54)}${tx(645, 420, '=', 60)}${fr(725, 400, 3, 4, 54, OR)}`, '1에서 분수 빼기');
    if (i === 5) return cream(`${tx(110, 190, '2', 80)}${fr(180, 165, 1, 4, 62)}${tx(270, 192, '−', 62)}${fr(350, 165, 3, 4, 62)}${tx(400, 330, '=', 62)}${tx(470, 328, '1', 80, BL)}${fr(540, 303, 5, 4, 62, BL)}${tx(625, 330, '−', 62)}${fr(705, 303, 3, 4, 62)}${tx(400, 455, '= 1과 4분의 2', 52, OR)}`, '자연수에서 빌려 빼기');
    return blue(`${tx(400, 80, '가분수로 바꿔도 돼요', 46, BL)}${tx(70, 232, '3', 66)}${fr(130, 210, 1, 5, 54)}${tx(200, 232, '−', 54)}${tx(270, 232, '1', 66)}${fr(330, 210, 4, 5, 54)}${tx(400, 232, '=', 54)}${fr(480, 210, 16, 5, 54, BL)}${tx(555, 232, '−', 54)}${fr(630, 210, 9, 5, 54, BL)}${tx(330, 400, '=', 62)}${fr(420, 378, 7, 5, 62)}${tx(510, 400, '=', 62)}${tx(590, 398, '1', 80, OR)}${fr(660, 376, 2, 5, 62, OR)}`, '가분수로 바꾸어 빼기');
  },
  cards: [
    { t: '분모가 같은 분수는 <em>분모는 그대로</em> 두고 <em>분자끼리</em> 더해요.' },
    { t: '합이 1보다 크면 <em>대분수</em>로 바꿀 수 있어요.' },
    { t: '대분수는 <em>자연수끼리, 분수끼리</em> 더해요.' },
    { t: '뺄셈도 분모는 그대로, <em>분자끼리</em> 빼요.' },
    { t: '자연수 1은 <em>분모와 분자가 같은 분수</em>로 바꿀 수 있어요.' },
    { t: '분수끼리 뺄 수 없으면 <em>자연수에서 1</em>을 빌려 분수로 바꿔요.' },
    { t: '대분수를 <em>가분수</em>로 바꿔서 계산해도 돼요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(two(), '두 접시의 케이크'), q: '다람이에게 <em>분수를 더하는 법</em>을 알려 줄래?', sub: '“조각”이나 “분모”라는 말도 써 봐요.', picks: ['분모는 그대로 두고 분자끼리 더해', '분모끼리도 더해', '분자끼리 곱해', '아직 잘 모르겠어요'] },
  wonder: ['분모가 다른 분수는 어떻게 더할까?', '분수 말고 다른 방법으로 나타낼 수 있을까?', '케이크 말고 또 어디에 분수를 쓸까?', '지금은 없어요'],
  names: { count: '색칠한 부분을 분수로 (앞에서 배운 것)', same: '맞은 덧셈 방법의 같은 점' },
  tips: ['피자나 색종이를 똑같이 나누어 “몇 분의 몇”으로 말해 보기', '합치기 전에 “1보다 클까?” 먼저 물어보기', '한 판을 잘라 빼는 상황을 직접 해 보기'],
  notes: ['케이크는 지어낸 예시예요. 두 케이크의 크기는 같다고 해요.', '교육과정: 4학년 1학기 「분수의 덧셈과 뺄셈」.'],
});

})();
