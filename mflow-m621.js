/* 6-2 1단원 「분수의 나눗셈」
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: (분수)÷(분수) 세 차시 → (자연수)÷(분수) → (분수)÷(분수)를 분수의 곱셈으로 → 대분수의 나눗셈). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30';
const C = ['#60a5fa', '#f472b6', '#34d399', '#fbbf24'];

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F = (n, d) => `<span class="m5fr"><span>${n}</span><span>${d}</span></span>`;
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
const fmt = (n, d) => { const g = gcd(n, d) || 1, a = n / g, b = d / g, w = Math.floor(a / b), r = a % b; return !w ? `${r}/${b}` : !r ? `${w}` : `${w} ${r}/${b}`; };
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .6}" y1="${y}" x2="${x + s * .6}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
const op = (x, y, t, s = 56, c = INK) => tx(x, y + s * .36, t, s, c, 'middle', false);
const bar = (x, y, w, h_, d, fill) => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${fill(i) || '#fff'}" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>`).join('');

const rope = () => cream(`${tx(400, 70, '리본 7분의 6 m', 50)}${bar(60, 140, 680, 110, 7, i => i < 6 ? '#fca5a5' : '')}${tx(400, 320, '작은 장식 하나에 7분의 2 m', 40)}${bar(206, 350, 194, 80, 2, () => '#f472b6')}${tx(400, 480, '장식을 몇 개 만들 수 있을까?', 36, OR)}`, '리본과 장식 한 개에 쓰는 길이');
const cut = () => cream(`${tx(400, 70, '2칸씩 묶으면 3묶음', 50)}${bar(60, 160, 680, 130, 7, i => i < 6 ? C[Math.floor(i / 2)] : '')}${tx(400, 380, '6칸 ÷ 2칸 = 3', 50)}${tx(400, 460, '7분의 6 ÷ 7분의 2 = 3', 46, OR)}`, '여섯 칸을 두 칸씩 세 묶음');
const calc = (top, body, note, c) => blue(`${tx(400, 80, top, 46)}${body}${tx(400, 420, note, 38, c)}`, top);
const eq3 = (a, b, mid, c, d, ans, col = GR) => `${fr(120, 240, a, b, 62)}${op(215, 240, mid, 50)}${fr(310, 240, c, d, 62)}${op(420, 240, '=', 56)}${tx(600, 262, ans, 54, col)}`;
const PLA = {
  com: { btn: '🔁 통분해서 분자끼리 나누기', name: '통분', ok: true, result: '8분의 15', note: '15 ÷ 8', art: () => calc('분모를 같게', eq3(15, 20, '÷', 8, 20, '15 ÷ 8'), '20분의 1이 15개를 8개씩 = 8분의 15', GR) },
  inv: { btn: '🙃 뒤집어 곱하기', name: '뒤집어 곱', ok: true, result: '8분의 15', note: '× 2분의 5', art: () => calc('나누는 분수를 뒤집어', eq3(3, 4, '×', 5, 2, '8분의 15'), '÷ 5분의 2 → × 2분의 5', GR) },
  est: { btn: '📏 몇 번 들어가는지 어림', name: '어림', ok: true, result: '2번 조금 안', note: '1.875쯤', art: () => blue(`${tx(400, 66, '5분의 2가 몇 번?', 46)}${bar(100, 130, 600, 90, 20, i => i < 15 ? '#fca5a5' : '')}${bar(100, 270, 600, 90, 20, i => i < 8 ? C[0] : i < 16 ? C[1] : '')}${tx(400, 430, '2번(16칸)에는 한 칸 모자라요', 40, GR)}`, '막대 비교') },
  mul: { btn: '✖️ 그냥 곱하기', name: '그냥 곱', ok: false, result: '20분의 6', note: '나눗셈이 곱셈이 됐어요', art: () => calc('뒤집지 않고 곱하면', eq3(3, 4, '×', 2, 5, '20분의 6', RED), '들어가는 횟수인데 1보다 작아졌어요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const chq = (prompt, say, n, L, cands, hints, emoji = '🎀') => {
  const ans = fmt(n, L), others = [];
  cands.concat([[n + 1, L], [n, L + 1], [n + L, L], [n + 2, L]]).forEach(([x, y]) => { if (others.length < 3 && x > 0 && y > 0 && x * L !== n * y) { const s = fmt(x, y); if (s !== ans && !others.includes(s)) others.push(s); } });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: [ans, ...others], answer: ans, hints, label: o => `<span class="m5fr-w">${show(o)}</span>` };
};
const proper = (lo = 3, hi = 9) => { let d, n; do { d = rand(lo, hi); n = rand(1, d - 1); } while (gcd(n, d) !== 1); return [n, d]; };

room({
  css: '.m5fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m5fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m5fr>span:last-child{padding:0 .2em}.choices.mch:has(.m5fr-w){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m5fr-w) .choice{width:100%;font-size:27px;min-height:66px}.m621b{width:100%;min-height:46px;margin-top:4px;border:3px solid #9d174d;border-radius:14px;background:#fdf2f8;font:inherit;font-size:clamp(16px,2.2vmin,20px);color:#1d3b57}',
  unit: {
    id: 'm621', g: 6, s: 2, name: '분수의 나눗셈', icon: '🎀',
    concept: '분수의 나눗셈은 나누는 분수가 몇 번 들어가는지 구해요. 분모가 같으면 분자끼리 나누고, 언제나 나누는 분수를 뒤집어 곱할 수 있어요.',
    explore() {
      let n = 0;
      const el = h(`<div style="width:100%;max-width:420px;margin:auto;text-align:center"><svg viewBox="0 0 400 200" style="width:100%;display:block"></svg><button class="m621b">4분의 3 m 잘라 내기</button></div>`);
      const sv = $('svg', el), btn = $('button', el);
      const draw = () => { sv.innerHTML = [0, 1, 2].map(m => tx(26, 44 + m * 62, `${m + 1}m`, 24) + bar(56, 14 + m * 62, 336, 46, 4, i => { const k = m * 4 + i; return k < n * 3 ? C[Math.floor(k / 3)] : ''; })).join(''); };
      btn.onclick = () => { if (n >= 4) { SFX.no(); toast('남은 리본이 없어요'); return; } n++; SFX.tap(); draw(); };
      draw();
      return {
        prompt: '리본 <b>3 m</b>를<br><b>4분의 3 m</b>씩<br>모두 잘라 봐요.', say: '리본 삼 미터를 사분의 삼 미터씩 모두 잘라 봐요.', visual: el, kind: 'check', checkLabel: '다 잘랐어요 ✔', check: () => n === 4,
        hints: ['한 번 자르면 몇 칸을 쓰나요?', '칸은 모두 12개예요.'],
        wrong: () => '아직 남은 리본이 있어요.',
      };
    },
    explain: { q: '<b>÷ 4분의 3</b>이<br>왜 <b>× 3분의 4</b>가 될까?', c: [
      { t: '1 m에 4분의 3 m가 3분의 4번 들어가서', ok: true, fb: '맞아요! 3 m라면 3 × 3분의 4 = 4번이에요.' },
      { t: '나눗셈은 언제나 곱셈과 같아서', ok: false, fb: '그냥 곱하면 답이 달라져요. 뒤집어야 해요.' },
      { t: '분수는 위아래를 바꿔도 같아서', ok: false, fb: '4분의 3과 3분의 4는 다른 수예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const d = rand(5, 13), a = rand(1, 3), k = rand(2, Math.max(2, Math.floor((d - 1) / a))); const A = a * k, D = Math.max(d, A + 1); return { prompt: `<b>${F(A, D)} ÷ ${F(a, D)}</b>`, say: '분모가 같은 분수의 나눗셈이에요.', visual: big('🎀'), kind: 'num', answer: k, hints: ['분모가 같으면 몇 칸씩 묶는지 봐요.', `${A}칸을 ${a}칸씩 묶어요.`] }; }
      if (t === 1) { const d = rand(5, 13); let a, b; do { a = rand(1, d - 1); b = rand(2, d - 1); } while (a % b === 0 || a === b); return chq(`<b>${F(a, d)} ÷ ${F(b, d)}</b>`, '분모가 같은 분수의 나눗셈이에요.', a, b, [[b, a], [a * b, d * d], [a, d]], ['분자끼리 나눠요.', `${a} ÷ ${b}를 분수로 나타내요.`]); }
      if (t === 2) { const [a, b] = proper(); let c, d; do { [c, d] = proper(); } while (d === b); return chq(`<b>${F(a, b)} ÷ ${F(c, d)}</b>`, '분모가 다른 분수의 나눗셈이에요.', a * d, b * c, [[a * c, b * d], [b * c, a * d], [a, b * c]], ['통분해서 분자끼리 나눠도 돼요.', '나누는 분수의 분자와 분모를 바꿔 곱해요.']); }
      if (t === 3) { const [a, d] = proper(2, 9), k = rand(1, 4), N = a * k; return { prompt: `<b>${N} ÷ ${F(a, d)}</b>`, say: '자연수를 분수로 나눠요.', visual: big('🧃'), kind: 'num', answer: k * d, hints: [`${N}${josa(N, '을', '를')} ${a}${'036'.includes(String(a).slice(-1)) ? '으로' : '로'} 나눈 뒤 ${d}${josa(d, '을', '를')} 곱해요.`, `${N} ÷ ${a} × ${d}`] }; }
      if (t === 4) {
        let a, d; do { [a, d] = proper(3, 9); } while (a < 2); const inv = `× ${F(d, a)}`, ch = [inv, `× ${F(a, d)}`, `× ${F(1, a)}`];
        return { prompt: `<b>÷ ${F(a, d)}</b>${josa(a, '과', '와')}<br>같은 것은?`, say: '같은 계산을 골라요.', visual: big('🔁'), kind: 'choice', choices: shuffle(['ㄱ', 'ㄴ', 'ㄷ']), answer: 'ㄱ', label: o => `<span class="m5fr-w">${ch['ㄱㄴㄷ'.indexOf(o)]}</span>`, hints: ['나누는 분수의 분자와 분모를 바꿔 곱해요.'] };
      }
      const [a, d] = proper(3, 7), [c, f] = proper(3, 7), w = rand(1, 3);
      return chq(`<b>${w} ${F(a, d)} ÷ ${F(c, f)}</b>`, '대분수를 분수로 나눠요.', (w * d + a) * f, d * c, [[(w * d + a) * c, d * f], [w * f * d + a, d * c], [(w + a) * f, d * c]], ['대분수를 먼저 가분수로 바꿔요.', '나누는 분수를 뒤집어 곱해요.']);
    },
  },
  title: '분수 안에 분수가 몇 번 들어갈까?',
  story: {
    art: rope,
    text: `{name}, 다람이에게 <em>리본 7분의 6 m</em>가 있어요.`,
    sub: '장식 하나를 만드는 데 7분의 2 m가 들어요.',
  },
  think: { art: rope, q: '<em>분수</em>를 <em>분수</em>로 나눌 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['나눌 수 있어요', '분수로는 못 나눠요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 80, '6칸을 2칸씩', 50)}${bar(100, 180, 600, 130, 6, () => '#93c5fd')}`, '여섯 칸'), q: '먼저 아는 것! <em>6 ÷ 2</em>는 무슨 뜻일까?', choices: ['6 안에 2가 몇 번 들어가나', '6에서 2를 한 번 빼기', '6을 2번 더하기'], answer: '6 안에 2가 몇 번 들어가나', hint: '묶어 세기를 떠올려요.', fb: '맞아요! <em>6 안에 2가 3번</em> 들어가요.' },
  predict: {
    art: rope,
    done: cut,
    q: '장식은 <em>몇 개</em> 만들 수 있을까?', picks: ['3개', '49분의 12개', '7분의 4개'], right: '3개',
    whys: ['분자 6과 2만 보면 되니까', '분자끼리, 분모끼리 곱해야 하니까', '7분의 6에서 7분의 2를 빼야 하니까'], go: '✂️ 2칸씩 잘라 보기',
    say: '7분의 1이 6개를 <em>2개씩</em> 묶으면 <em>3묶음</em>! 장식 3개예요.', next: '분모가 다르면? ▶', label: '장식 개수 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 100, '물 4분의 3 L를', 46)}${tx(400, 170, '5분의 2 L 컵에', 46)}${fr(250, 320, 3, 4, 90)}${op(400, 320, '÷', 80)}${fr(550, 320, 2, 5, 90)}`, '4분의 3 나누기 5분의 2'),
    head: '<em>4분의 3 ÷ 5분의 2</em>를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '분모가 다른 분수의 나눗셈',
    ask: { q: '✅ 맞게 나온 방법들의 <em>같은 점</em>은?', choices: ['5분의 2가 몇 번 들어가는지 구했어요', '두 분수를 더했어요', '분모끼리만 나눴어요'], answer: '5분의 2가 몇 번 들어가는지 구했어요', hint: '막대 그림에서 무엇을 세었나요?', fb: '발견! <em>나누는 분수를 뒤집어 곱해</em>도 같은 답이에요.' },
  },
  explainArt: () => cream(`${tx(400, 70, '1 m에 4분의 3 m가', 46)}${bar(100, 160, 600, 120, 4, i => i < 3 ? C[0] : C[1])}${tx(400, 380, '1번하고 3분의 1번', 46)}${tx(400, 460, '= 3분의 4번', 46, OR)}`, '1 안에 4분의 3이 3분의 4번'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return cut();
    if (i === 1) return blue(`${head('분자가 안 나누어지면')}${bar(100, 140, 600, 100, 9, k => k < 7 ? (k < 2 ? C[0] : k < 4 ? C[1] : k < 6 ? C[2] : C[3]) : '')}${tx(400, 330, '7 ÷ 2 = 2분의 7', 50)}${tx(400, 430, '9분의 7 ÷ 9분의 2 = 3과 2분의 1', 38, OR)}`, '일곱 칸을 두 칸씩');
    if (i === 2) return cream(`${head('분모가 다르면 통분')}${tx(400, 180, '4분의 3 ÷ 8분의 3', 46)}${tx(400, 290, '= 8분의 6 ÷ 8분의 3', 46, BL)}${tx(400, 400, '= 6 ÷ 3 = 2', 52, OR)}`, '통분해서 나누기');
    if (i === 3) return blue(`${head('자연수 ÷ 분수')}${tx(400, 180, '6 ÷ 3분의 2', 52)}${tx(400, 290, '= 6 ÷ 2 × 3', 48, BL)}${tx(400, 400, '= 9', 60, OR)}`, '6 나누기 3분의 2');
    if (i === 4) return cream(`${head('뒤집어 곱하기')}${eq3(3, 4, '÷', 2, 5, '')}${fr(160, 400, 3, 4, 56)}${op(260, 400, '×', 50)}${fr(360, 400, 5, 2, 56, OR)}${op(460, 400, '=', 50)}${fr(560, 400, 15, 8, 56, OR)}`, '4분의 3 나누기 5분의 2');
    if (i === 5) return blue(`${head('대분수의 나눗셈')}${tx(400, 170, '1과 2분의 1 ÷ 4분의 3', 46)}${tx(400, 270, '= 2분의 3 × 3분의 4', 46, BL)}${tx(400, 380, '= 2', 60, OR)}`, '대분수 나누기');
    return cut();
  },
  cards: [
    { t: '분모가 같은 분수끼리는 <em>분자끼리</em> 나눠요.' },
    { t: '분자가 나누어떨어지지 않으면 몫을 <em>분수</em>로 나타내요.' },
    { t: '분모가 다르면 <em>통분</em>한 뒤 분자끼리 나눠요.' },
    { t: '<em>자연수 ÷ 분수</em>는 자연수를 분자로 나누고 분모를 곱해 구할 수 있어요.' },
    { t: '<em>÷ 분수</em>는 나누는 분수의 분자와 분모를 바꿔 <em>곱해요</em>.', say: '나누기 분수는 나누는 분수의 분자와 분모를 바꿔 곱해요.' },
    { t: '<em>대분수</em>는 가분수로 바꾼 뒤 계산해요.' },
    { t: '나눗셈의 몫은 <em>몇 번 들어가는지</em>예요. 1보다 작은 분수로 나누면 처음보다 커져요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: cut, q: '다람이에게 <em>분모가 같은 분수의 나눗셈</em>을 알려 줄래?', sub: '“칸”이라는 말도 써 봐요.', picks: ['칸의 수끼리 나누면 돼', '분모끼리 나누면 돼', '아직 잘 모르겠어요'] },
  wonder: ['나누면 더 커지는 일이 또 있을까?', '소수도 분수처럼 나눌 수 있을까?', '요리법의 4분의 3컵은 몇 번 담을까?', '지금은 없어요'],
  names: { count: '6 ÷ 2의 뜻 (앞에서 배운 것)', same: '맞게 나온 방법들의 같은 점' },
  tips: ['컵으로 물을 덜어 “몇 번 들어갈까” 세어 보기', '리본을 같은 길이로 잘라 보기', '계산 전에 “1보다 클까 작을까?” 묻기'],
  notes: ['리본 이야기는 지어낸 예시예요.', '교육과정: 6학년 2학기 「분수의 나눗셈」.'],
});

})();
