/* 4-2 3단원 「규칙 찾기와 식 만들기」 — 지도서 흐름: 수 배열 → 모양 배열(수·식) → 계산식 규칙 → 같은 양을 식으로(=) → 옳은 식 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx, acorn } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30', GR = '#15803d';

/* 도토리 묶음: 첫째(1) 둘째(3) 셋째(5) 넷째(7) — 아래 한 개에서 위로 두 줄 */
const group = (cx, n, y = 370, s = .62) => {
  let g = acorn(cx, y, s);
  for (let i = 1; i < n; i++) g += acorn(cx - 24, y - i * 52, s) + acorn(cx + 24, y - i * 52, s);
  return g;
};
const tower = (hide = true) => `${[1, 2, 3, 4].map((n, i) => `${group(110 + i * 165, n)}${tx(110 + i * 165, 450, `${n}번째`, 34)}`).join('')}${hide ? tx(740, 300, '…', 80) : ''}`;
/* 수 배열표 */
const table = () => {
  const rows = [[1001, 1011, 1021, 1031], [1101, 1111, 1121, 1131], [1201, 1211, 1221, 1231], [1301, 1311, 1321, 1331]];
  return rows.map((r, j) => r.map((v, i) => `<rect x="${140 + i * 130}" y="${40 + j * 90}" width="130" height="90" fill="${i === j ? '#fed7aa' : '#fff'}" stroke="${INK}" stroke-width="3"/>${tx(205 + i * 130, 40 + j * 90 + 58, v, 40)}`).join('')).join('');
};
const lines = (rows, y0, gap) => rows.map(([t, c, fs], k) => tx(400, y0 + k * gap, t, fs || 56, c || INK)).join('');
/* 양팔 저울: 왼쪽 l개, 오른쪽 r개 */
const scale = (l, r, ll, rl) => {
  const a = Math.max(-9, Math.min(9, (r - l) * 2.2)), rad = a * Math.PI / 180, dx = 220 * Math.cos(rad), dy = 220 * Math.sin(rad);
  const pan = (x, y, n, label) => `<line x1="${x}" y1="${y}" x2="${x - 90}" y2="${y + 130}" stroke="#64748b" stroke-width="4"/><line x1="${x}" y1="${y}" x2="${x + 90}" y2="${y + 130}" stroke="#64748b" stroke-width="4"/><rect x="${x - 105}" y="${y + 130}" width="210" height="18" rx="9" fill="${INK}"/>${Array.from({ length: n }, (_, k) => `<rect x="${x - 90 + (k % 6) * 30}" y="${y + 102 - Math.floor(k / 6) * 28}" width="27" height="27" rx="5" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>`).join('')}${tx(x, y + 196, label, 40)}`;
  return `<path d="M400 140 L360 420 H440 Z" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/><line x1="${400 - dx}" y1="${140 - dy}" x2="${400 + dx}" y2="${140 + dy}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><circle cx="400" cy="140" r="14" fill="${OR}"/>${pan(400 - dx, 140 - dy, l, ll)}${pan(400 + dx, 140 + dy, r, rl)}`;
};

const PLA = {
  draw: { btn: '✏️ 10번째까지 다 그리기', name: '다 그리기', ok: true, result: '19개', note: '맞지만 오래 걸려요', art: () => blue(`${Array.from({ length: 10 }, (_, i) => tx(130 + (i % 5) * 135, 170 + Math.floor(i / 5) * 160, 2 * i + 1, 60, i === 9 ? OR : INK) + tx(130 + (i % 5) * 135, 230 + Math.floor(i / 5) * 160, `${i + 1}번째`, 30)).join('')}`, '첫째부터 열째까지의 수') },
  add: { btn: '➕ 2씩 더해 가기', name: '2씩 더하기', ok: true, result: '19개', note: '1에 2를 9번', art: () => blue(`${lines([['1, 3, 5, 7, …', INK, 66], ['1 + 2 + 2 + … + 2', BL, 56], ['2를 9번 더하면 19', OR, 60]], 150, 120)}`, '2씩 더하기') },
  formula: { btn: '🧮 순서를 2번 더하고 1 빼기', name: '순서+순서−1', ok: true, result: '19개', note: '10 + 10 − 1', art: () => blue(`${lines([['1번째: 1 + 1 − 1 = 1', INK, 46], ['2번째: 2 + 2 − 1 = 3', INK, 46], ['3번째: 3 + 3 − 1 = 5', INK, 46], ['10번째: 10 + 10 − 1 = 19', OR, 52]], 110, 100)}`, '순서로 만든 식') },
  twice: { btn: '✖️ 순서에 2를 곱하기', name: '순서×2', ok: false, result: '20개는 아니에요', note: '1번째가 2개가 돼요', art: () => blue(`${lines([['1번째: 1 × 2 = 2 ?', RED, 56], ['그림의 1번째는 1개', INK, 50], ['식이 그림과 안 맞아요', OR, 52]], 160, 120)}`, '맞지 않는 식') },
};

/* 연습 */
const ch = (prompt, answer, others, hints) => ({ prompt, kind: 'choice', choices: [answer, ...others], answer, hints, visual: '<div class="mbig">⚖️</div>', say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') });
const num = (prompt, answer, hints, icon = '🔢', wrong) => ({ prompt, kind: 'num', digits: 6, answer, hints, visual: `<div class="mbig">${icon}</div>`, wrong });

room({
  unit: {
    id: 'm423', s: 2, name: '규칙 찾기와 식 만들기', icon: '🧮',
    concept: '배열에서 늘어나는 규칙을 찾아 수나 식으로 나타내요. =는 양쪽의 크기가 같다는 뜻이에요.',
    explore() {
      let add = 0;
      const el = h(`<div style="width:100%;max-width:clamp(250px,36vw,420px);margin:auto;text-align:center">
        <svg viewBox="0 0 800 420" style="width:100%;height:auto;display:block"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-d="-1" style="margin:0;font-size:19px;padding:7px">－ 1개</button><button class="bigbtn alt" data-d="1" style="margin:0;font-size:19px;padding:7px">＋ 1개</button></div></div>`);
      const draw = () => { $('svg', el).innerHTML = scale(13, 6 + add, '8 + 5', '6 + □'); };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { const v = add + +b.dataset.d; if (v < 0 || v > 12) { SFX.no(); return; } add = v; SFX.tap(); draw(); });
      return {
        prompt: '저울이 평평하면<br><b>8 + 5 = 6 + □</b><br>□는 몇일까?', visual: el, kind: 'num', check: v => add === 7 && +v === 7,
        hints: ['왼쪽은 모두 몇 개일까?', '오른쪽에 1개씩 올려 평평하게 만들어요.', '올린 개수를 세어요.'],
        wrong: v => +v === 13 ? '13은 왼쪽의 합이에요. 6에 몇을 더해야 13일까요?' : add !== 7 ? '먼저 저울을 평평하게 만들어요.' : null,
      };
    },
    explain: { q: '<b>=</b>는 무슨 뜻일까?', c: [
      { t: '양쪽의 크기가 같다는 뜻', ok: true, fb: '맞아요! 저울이 평평한 것처럼 8 + 5와 6 + 7의 크기가 같아요.' },
      { t: '바로 뒤에 답을 쓰라는 뜻', ok: false, fb: '=의 오른쪽에도 6 + 7 같은 식이 올 수 있어요.' },
      { t: '왼쪽이 더 크다는 뜻', ok: false, fb: '평평한 저울에서는 어느 쪽이 무거웠나요?' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const d = pick([3, 5, 11, 100, 110, 1000]), a = rand(1, 9) * (d >= 100 ? 1000 : 10) + rand(1, 9); return num(`규칙을 찾아<br><b>${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, □</b>`, a + 4 * d, ['앞의 수와 뒤의 수가 얼마씩 다른지 봐요.'], '🔢'); }
      if (t === 1) { const f = rand(3, 6), d = rand(2, 5), n = rand(6, 9); return num(`1번째 <b>${f}개</b>, 2번째 <b>${f + d}개</b>,<br>3번째 <b>${f + 2 * d}개</b>…<br><b>${n}번째</b>는 몇 개?`, f + (n - 1) * d, [`${d}개씩 늘어나요.`, `${f}에 ${d}${josa(d, '을', '를')} ${n - 1}번 더해요.`], '🧱', v => +v === f + n * d ? '1번째부터는 더하기를 한 번 적게 해요.' : null); }
      if (t === 2) { const k = pick(['pyr', 'sum', 'mul']); if (k === 'pyr') { const n = pick([4, 5, 6]); return num(`1+2+1=4<br>1+2+3+2+1=9<br><b>1+…+${n}+…+1</b> = ?`, n * n, ['가운데 수와 답을 견줘 봐요.', `${n}${josa(n, '을', '를')} ${n}번 더해요.`], '🔺'); } if (k === 'sum') { const a = rand(1, 4) * 100 + 1, b = a + 100; return num(`${a} + ${b} = ${a + b}<br>${a + 10} + ${b + 10} = ${a + b + 20}<br><b>${a + 20} + ${b + 20}</b> = ?`, a + b + 40, ['답이 얼마씩 커지는지 봐요.'], '➕'); } const n = rand(3, 4), ones = m => +'1'.repeat(m), res = m => +('1' + '2'.repeat(m - 1) + '1'); return num(`${ones(2)} × 11 = ${res(2)}<br>${ones(3)} × 11 = ${res(3)}<br><b>${ones(n + 1)} × 11</b> = ?`, res(n + 1), ['1이 하나 늘 때 답에서 무엇이 늘까?'], '✖️'); }
      if (t === 3) { const a = rand(14, 68), b = rand(14, 39), d = rand(2, 9) * pick([1, -1]), c = a + d, x = b - d; return num(`<b>${a} + ${b} = ${c} + □</b>`, x, [`${a}에서 ${c}${'036'.includes(String(c).slice(-1)) ? '으로' : '로'} ${d > 0 ? '커졌어요' : '작아졌어요'}.`, `그러면 □는 ${Math.abs(d)}만큼 ${d > 0 ? '작아져야' : '커져야'} 해요.`], '⚖️', v => +v === a + b ? '그건 왼쪽의 합이에요.' : null); }
      if (t === 4) { const a = rand(6, 24) * 2, b = rand(3, 12); return num(`<b>${a} × ${b} = □ × ${b * 2}</b>`, a / 2, [`${b}${josa(b, '이', '가')} 2배가 되었어요.`, '그러면 □는 절반이어야 해요.'], '⚖️', v => +v === a * 2 ? '곱이 같으려면 반대로 줄여야 해요.' : null); }
      const a = rand(21, 59), b = rand(11, 19);
      return ch('옳은 식을 골라요.', `${a} + ${b} = ${a + 1} + ${b - 1}`, [`${a} + ${b} = ${a + 1} + ${b + 1}`, `${a} − ${b} = ${a + 1} − ${b - 1}`, `${a} + ${b} = ${a + b} + ${b}`], ['양쪽의 크기가 같은지 견줘요.', '한쪽이 1 커지면 다른 쪽은 어떻게 되어야 할까?']);
    },
  },
  title: '10번째는 몇 개일까?',
  story: {
    art: () => cream(tower(), '도토리 배열'),
    text: '{name}, 다람이가 도토리를 <em>규칙 있게</em> 놓고 있어요. <em>10번째</em>에는 몇 개가 필요할지 궁금해해요.',
    sub: '다 놓아 보지 않고도 알 수 있을까요?',
  },
  think: { art: () => cream(tower(), '도토리 배열'), q: '<em>10번째</em>를 <em>어떻게</em> 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 놓아요', '늘어나는 수를 봐요', '순서로 식을 만들어요', '잘 모르겠어요'] },
  know: { art: () => blue(tower(false), '도토리 배열'), q: '먼저 아는 것! <em>1, 3, 5, 7</em> 다음은?', choices: ['8', '9', '10'], answer: '9', hint: '얼마씩 커지는지 봐요.', fb: '맞아요! <em>2씩</em> 커져서 9예요.' },
  predict: {
    art: () => cream(tower(), '도토리 배열'),
    done: () => cream(`${lines([['1, 3, 5, 7, 9, 11, 13, 15, 17, 19', INK, 40], ['10번째는 19개', OR, 66]], 210, 120)}`, '열 번째까지의 수'),
    q: '<em>10번째</em>에 놓을 도토리는?', picks: ['19개', '20개', '21개'], right: '19개',
    whys: ['2씩 커지니까', '10의 두 배니까', '그림을 이어 생각해 보고'], go: '🔍 이어서 세어 보기',
    say: '2씩 커지며 1, 3, 5, …, <em>19</em>. 10번째는 <em>19개</em>예요.', next: '여러 방법으로 알아보기 ▶', label: '열 번째 예상',
  },
  plans: {
    art: () => blue(tower(), '도토리 배열'),
    head: '<em>10번째</em>를 <em>네 가지</em>로 알아봐요.', items: PLA, label: '열 번째 구하기',
    ask: { q: '✅ 맞은 방법들의 <em>같은 점</em>은?', choices: ['2씩 커지는 규칙을 이용했어요', '10에 2를 곱했어요', '그림을 모두 그렸어요'], answer: '2씩 커지는 규칙을 이용했어요', hint: '1번째와 2번째는 몇 개 차이였나요?', fb: '발견! <em>규칙</em>을 찾으면 다 놓지 않아도 알 수 있어요.' },
  },
  explainArt: () => blue(scale(13, 13, '8 + 5', '6 + 7'), '평평한 저울'),
  concept: i => {
    if (i === 0) return blue(`${table()}${tx(400, 450, '→ 10씩, ↓ 100씩, ↘ 110씩', 40, OR)}`, '수 배열의 규칙');
    if (i === 1) return cream(`${tower(false)}${tx(400, 60, '2개씩 늘어요', 52, OR)}`, '모양 배열의 규칙');
    if (i === 2) return blue(`${lines([['101 + 201 = 302'], ['111 + 211 = 322'], ['121 + 221 = 342'], ['답이 20씩 커져요', OR, 54]], 100, 110)}`, '덧셈식의 규칙');
    if (i === 3) return cream(`${lines([['11 × 11 = 121'], ['111 × 11 = 1221'], ['1111 × 11 = 12221'], ['2가 하나씩 늘어요', OR, 54]], 100, 110)}`, '곱셈식의 규칙');
    if (i === 4) return blue(scale(13, 13, '8 + 5', '6 + 7'), '등호와 저울');
    if (i === 5) return cream(`${lines([['25 + 18 = 26 + 17', INK, 60], ['하나 늘고 하나 줄면 합은 같아요', BL, 40], ['12 × 6 = 24 × 3', INK, 60], ['2배와 절반이면 곱은 같아요', BL, 40]], 110, 100)}`, '크기가 같은 두 식');
    return blue(`${lines([['47 + 29 = 29 + 47', INK, 62], ['순서를 바꿔도 합은 같아요', BL, 44], ['계산하지 않고도 알 수 있어요', OR, 44]], 160, 120)}`, '계산하지 않고 판단하기');
  },
  cards: [
    { t: '수 배열은 <em>가로, 세로, 대각선</em> 방향마다 규칙을 찾아요.' },
    { t: '모양이 늘어나는 규칙을 <em>수와 식</em>으로 나타내요.' },
    { t: '덧셈식 배열에서 <em>수가 어떻게 바뀌면 답이 어떻게</em> 바뀌는지 봐요.' },
    { t: '곱셈식 배열에도 <em>규칙</em>이 있어 다음 식을 짐작할 수 있어요.' },
    { t: '<em>=</em>는 양쪽의 <em>크기가 같다</em>는 뜻이에요.' },
    { t: '더할 때는 하나 늘리고 하나 줄여도, 곱할 때는 <em>2배와 절반</em>으로 바꿔도 크기가 같아요.' },
    { t: '식이 옳은지는 <em>계산하지 않고도</em> 알 수 있을 때가 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(tower(false), '도토리 배열'), q: '다람이에게 <em>10번째</em>를 빨리 아는 법을 알려 줄래?', sub: '“씩”이라는 말도 써 봐요.', picks: ['2씩 커지는 규칙으로 식을 세워', '하나씩 다 놓아야만 알 수 있어', '순서에 2를 곱하면 돼', '아직 잘 모르겠어요'] },
  wonder: ['100번째도 알 수 있을까?', '줄어드는 규칙도 있을까?', '달력에는 어떤 규칙이 있을까?', '지금은 없어요'],
  names: { count: '수가 커지는 규칙 (앞에서 배운 것)', same: '맞은 방법들의 같은 점' },
  tips: ['달력에서 가로·세로·대각선 규칙 찾아보기', '바둑돌로 모양을 늘려 가며 “다음엔 몇 개?” 묻기', '=를 “같아요”라고 읽어 보기'],
  notes: ['도토리 배열은 지어낸 예시예요.', '교육과정: 4학년 2학기 「규칙 찾기와 식 만들기」.'],
});

})();
