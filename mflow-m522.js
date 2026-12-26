/* 5-2 2단원 「분수의 곱셈」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: (분수)×(자연수) → (자연수)×(분수) → (분수)×(분수): 단위분수, 진분수, 대분수, 세 분수). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', RICE = '#fff3d6', MINE = '#fbbf24', GIVE = '#ea580c';

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F = (n, d) => `<span class="m5fr"><span>${n}</span><span>${d}</span></span>`;
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
/* n/d 를 기약분수·대분수 글자로 */
const fmt = (n, d) => { const g = gcd(n, d) || 1, a = n / g, b = d / g, w = Math.floor(a / b), r = a % b; return !w ? `${r}/${b}` : !r ? `${w}` : `${w} ${r}/${b}`; };
const mix = (w, n, d) => `${w} ${F(n, d)}`;
/* 그림 속 분수 */
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .6}" y1="${y}" x2="${x + s * .6}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
const op = (x, y, t, s = 56, c = INK) => tx(x, y + s * .36, t, s, c, 'middle', false);
/* 떡판: 가로 c칸 × 세로 r줄, 왼쪽 a칸은 받은 몫, 그중 위 b줄은 나눠 준 몫 */
const cake = (x, y, w, h_, c, r, a = 0, b = 0) => {
  let s = '';
  for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) s += `<rect x="${x + i * w / c}" y="${y + j * h_ / r}" width="${w / c}" height="${h_ / r}" fill="${i < a ? (j < b ? GIVE : MINE) : RICE}" stroke="#8a5a2b" stroke-width="4" stroke-linejoin="round"/>`;
  return s + `<rect x="${x}" y="${y}" width="${w}" height="${h_}" fill="none" stroke="#6b4320" stroke-width="7" rx="6"/>`;
};
/* 가로 막대: d칸, n칸 색칠 */
const bar = (x, y, w, h_, d, n, c = '#60a5fa') => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${i < n ? c : '#fff'}" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>`).join('');

const whole = () => cream(`${tx(400, 66, '시루떡 한 판', 50)}${cake(150, 100, 500, 320, 4, 1, 1, 0)}${tx(212, 462, '받은 몫', 36, OR)}${tx(520, 462, '그중 일부를 또 나눠요', 36)}`, '네 조각 가운데 한 조각이 색칠된 떡 한 판');
const cut = () => cream(`${tx(400, 66, '4칸 × 3줄 = 12칸', 46)}${cake(150, 96, 500, 312, 4, 3, 1, 1)}${tx(400, 468, '진한 칸은 12칸 중 1칸', 44, GIVE)}`, '열두 칸으로 나눈 떡에서 한 칸이 진하게 색칠됨');

/* 3/4 × 2/5 네 가지 방법 */
const truth = (note, c = GR) => cream(`${tx(400, 60, '5줄 중 2줄의, 4칸 중 3칸', 42)}${cake(200, 90, 400, 300, 4, 5, 3, 2)}${tx(400, 456, note, 42, c)}`, '스무 칸 가운데 여섯 칸이 진하게 색칠됨');
const calc = (top, n, d, note, c) => blue(`${tx(400, 80, top, 46)}${fr(220, 240, 3, 4, 70)}${op(310, 240, '×', 60)}${fr(400, 240, 2, 5, 70)}${op(490, 240, '=', 60)}${fr(590, 240, n, d, 70, c)}${tx(400, 420, note, 42, c)}`, top);
const PLA = {
  add: { btn: '➕ 분자끼리, 분모끼리 더하기', name: '더하기', ok: false, result: '9분의 5', note: '처음 양 5분의 2보다 커요', art: () => calc('더해 보면', 5, 9, '일부인데 처음보다 커졌어요', RED) },
  grid: { btn: '🟨 떡 그림에서 칸 세기', name: '칸 세기', ok: true, result: '20분의 6', note: '20칸 중 6칸', art: () => truth('20칸 중 진한 칸은 6칸') },
  mul: { btn: '✖️ 분자끼리, 분모끼리 곱하기', name: '곱하기', ok: true, result: '20분의 6', note: '3×2=6, 4×5=20', art: () => calc('곱해 보면', 6, 20, '칸 세기와 같아요', GR) },
  crs: { btn: '🔀 엇갈려 곱하기', name: '엇갈려', ok: false, result: '8분의 15', note: '한 판보다 커져 버려요', art: () => calc('엇갈려 곱하면', 15, 8, '1보다 커요. 일부인데 이상해요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const chq = (prompt, say, n, L, cands, hints, emoji = '🍰') => {
  const ans = fmt(n, L), others = [];
  cands.concat([[n + 1, L], [n + L, L], [n + 2, L], [n, L + 1]]).forEach(([x, y]) => { if (others.length < 3 && x > 0 && y > 0 && x * L !== n * y) { const s = fmt(x, y); if (s !== ans && !others.includes(s)) others.push(s); } });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: [ans, ...others], answer: ans, hints, label: o => `<span class="m5fr-w">${show(o)}</span>` };
};
const proper = () => { let d, n; do { d = rand(3, 9); n = rand(1, d - 1); } while (gcd(n, d) !== 1); return [n, d]; };

room({
  css: '.m5fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m5fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m5fr>span:last-child{padding:0 .2em}.choices.mch:has(.m5fr-w){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m5fr-w) .choice{width:100%;font-size:27px;min-height:66px}.m5pick{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;max-width:300px;margin:0 auto}.m5pick button{height:38px;border:3px solid #8a5a2b;border-radius:8px;background:#fff3d6;padding:0}.m5pick button.base{background:#fde68a}.m5pick button.on{background:#ea580c;border-color:#7c2d12}',
  unit: {
    id: 'm522', g: 5, s: 2, name: '분수의 곱셈', icon: '🍰',
    concept: '분수의 곱셈은 어떤 양의 몇 분의 몇을 구하는 거예요. 분수끼리는 분자끼리, 분모끼리 곱해요.',
    explore() {
      const on = new Set();
      const el = h(`<div style="width:100%;max-width:420px;margin:auto;text-align:center"><div style="font-size:clamp(17px,2.4vmin,22px);margin-bottom:2px;line-height:1.1">연한 노란색 = 떡의 ${F(2, 3)}</div><div class="m5pick">${Array.from({ length: 12 }, (_, i) => `<button data-i="${i}" class="${i % 3 < 2 ? 'base' : ''}" aria-label="칸 ${i + 1}"></button>`).join('')}</div><div class="m5cnt" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6">칸을 눌러 색칠해요</div></div>`);
      const cnt = $('.m5cnt', el), outN = () => [...on].filter(i => i % 3 === 2).length;
      $$('button', el).forEach(b => b.onclick = () => {
        const i = +b.dataset.i; SFX.tap(); if (on.has(i)) on.delete(i); else on.add(i); b.classList.toggle('on', on.has(i));
        cnt.textContent = on.size ? `고른 칸: ${on.size}칸` : '칸을 눌러 색칠해요';
      });
      return {
        prompt: `떡의 <b>${F(2, 3)}</b>의<br><b>${F(3, 4)}</b>만큼<br>색칠해 봐요.`, say: '떡의 삼분의 이의, 사분의 삼만큼 색칠해 봐요.', visual: el, kind: 'check', checkLabel: '다 칠했어요 ✔', check: () => on.size === 6 && !outN(),
        hints: ['먼저 연한 노란색 부분만 봐요.', '그 부분을 가로줄 4개로 나누어 생각해요.', '4줄 가운데 3줄이에요.'],
        wrong: () => outN() ? '연한 노란색 부분 안에서만 골라요.' : on.size < 6 ? '조금 더 칠해야 해요.' : '너무 많이 칠했어요.',
      };
    },
    explain: { q: '분수끼리 곱할 때<br>왜 <b>분모끼리</b> 곱할까?', c: [
      { t: '나눈 것을 또 나누면 칸 수가 곱해져서', ok: true, fb: '맞아요! 5줄을 4칸씩 나누면 20칸이 생겨요.' },
      { t: '분모를 더해도 똑같아서', ok: false, fb: '4 + 5 = 9칸이 아니라 20칸이 생겼어요.' },
      { t: '분모가 클수록 답이 커져서', ok: false, fb: '분모가 크면 한 칸은 더 작아져요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const [a, b] = proper(), k = rand(2, 7);
        return chq(`<b>${F(a, b)} × ${k}</b>`, '분수에 자연수를 곱해요.', a * k, b, [[a * k, b * k], [a + k, b]], ['분자와 자연수를 곱해요.', '분모는 그대로예요.']);
      }
      if (t === 1) {
        const [a, b] = proper(), m = rand(2, 6), N = b * m;
        if (rand(0, 1)) return { prompt: `<b>${N}</b>의 <b>${F(a, b)}</b>${josa(a, '은', '는')}?`, say: `${N}의 ${b}분의 ${a}${josa(a, '은', '는')} 얼마일까요?`, visual: big('🍡'), kind: 'num', answer: a * m, hints: [`${N}${josa(N, '을', '를')} 똑같이 ${b}묶음으로 나눠요.`, `그중 ${a}묶음이에요.`], wrong: v => +v === m && a > 1 ? '한 묶음만 셌어요.' : null };
        const k = rand(2, 9);
        return chq(`<b>${k} × ${F(a, b)}</b>`, '자연수에 분수를 곱해요.', k * a, b, [[a * k, b * k], [a, b * k]], ['자연수와 분자를 곱해요.', '분모는 그대로예요.']);
      }
      if (t === 2) {
        const [a, b] = proper(), w = rand(1, 3), k = rand(2, 5), n = (w * b + a) * k;
        return chq(rand(0, 1) ? `<b>${mix(w, a, b)} × ${k}</b>` : `<b>${k} × ${mix(w, a, b)}</b>`, '대분수가 있는 곱셈을 해요.', n, b, [[w * k * b + a, b], [w * b + a * k, b]], ['대분수를 가분수로 바꿔요.', '자연수 부분에도 곱해야 해요.']);
      }
      if (t === 3) {
        const [a, b] = proper(), [c, d] = proper();
        return chq(`<b>${F(a, b)} × ${F(c, d)}</b>`, '두 분수를 곱해요.', a * c, b * d, [[a + c, b + d], [a * d, b * c], [a * c, b + d]], ['분자끼리 곱해요.', '분모끼리 곱해요.']);
      }
      if (t === 4) {
        if (rand(0, 1)) {
          const [a, b] = proper(), N = rand(4, 20), ch = [`${N} × ${F(a, b)}`, `${N} × 1`, `${N} × ${mix(1, a, b)}`];
          return { prompt: `계산 결과가<br><b>${N}보다 작은</b> 것은?`, say: `계산 결과가 ${N}보다 작은 것을 골라요.`, visual: big('🔍'), kind: 'choice', choices: ['ㄱ', 'ㄴ', 'ㄷ'], answer: 'ㄱ', label: o => `<span class="m5fr-w">${ch['ㄱㄴㄷ'.indexOf(o)]}</span>`, hints: ['1보다 작은 수를 곱하면 작아져요.', '1을 곱하면 그대로예요.'] };
        }
        const [a, b] = proper(), [c, d] = proper(), w = rand(1, 2), v = rand(1, 2);
        return chq(`<b>${mix(w, a, b)} × ${mix(v, c, d)}</b>`, '두 대분수를 곱해요.', (w * b + a) * (v * d + c), b * d, [[w * v * b * d + a * c, b * d], [(w * b + a) * (v * d + c), b + d]], ['먼저 가분수로 바꿔요.', '분자끼리, 분모끼리 곱해요.']);
      }
      if (rand(0, 1)) {
        const [a, b] = proper(), [c, d] = proper(), [e, f] = proper();
        return chq(`<b>${F(a, b)} × ${F(c, d)} × ${F(e, f)}</b>`, '세 분수를 곱해요.', a * c * e, b * d * f, [[a + c + e, b + d + f], [a * c, b * d]], ['분자 세 개를 곱해요.', '분모 세 개를 곱해요.']);
      }
      const [a, b] = proper(), [c, d] = proper();
      return chq(`밭의 <b>${F(a, b)}</b>에 채소를 심고<br>그중 <b>${F(c, d)}</b>${josa(c, '이', '가')} 상추예요.<br>상추는 밭의 얼마?`, '밭 가운데 상추를 심은 부분은 얼마일까요?', a * c, b * d, [[a + c, b + d], [a * d, b * c]], ['“~의 ~”는 곱셈이에요.', '밭을 나눈 것을 또 나눠요.'], '🥬');
    },
  },
  title: '조각의 조각은 얼마만큼일까?',
  story: {
    art: whole,
    text: `{name}, 다람이가 시루떡 한 판의 <em>4분의 1</em>을 받았어요.`,
    sub: '그중 3분의 1을 새로 이사 온 너구리에게 나눠 주려고 해요.',
  },
  think: { art: whole, q: '곱셈을 하면 수가 <em>늘 커질까?</em>', sub: '맞고 틀린 것은 없어요.', picks: ['늘 커져요', '작아질 수도 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 100, '5칸 막대', 46)}${bar(100, 190, 600, 130, 5, 1)}${fr(160, 400, 1, 5, 60)}`, '5칸 중 1칸이 색칠된 막대'), q: '먼저 아는 것! <em>5분의 1</em>을 3번 더하면?', choices: ['15분의 1', '5분의 3', '15분의 3'], answer: '5분의 3', hint: '같은 크기의 칸이 몇 개가 되는지 세어요.', fb: '맞아요! <em>1/5 × 3 = 3/5</em>이에요.' },
  predict: {
    art: whole,
    done: cut,
    q: '너구리가 받는 떡은 <em>한 판 전체의 얼마</em>?', picks: ['7분의 1', '12분의 1', '3분의 1'], right: '12분의 1',
    whys: ['4와 3을 더하면 될 것 같아서', '한 조각을 또 3으로 나누니까', '3분의 1을 준다고 해서'], go: '🔪 떡을 잘라 보기',
    say: '4칸을 3줄로 자르면 <em>12칸</em>! 4분의 1의 3분의 1 → <em>12분의 1</em>', next: '네 가지 방법 견주기 ▶', label: '너구리 몫 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 130, '5분의 2의 4분의 3', 56)}${fr(230, 300, 3, 4, 84)}${op(400, 300, '×', 70)}${fr(570, 300, 2, 5, 84)}`, '4분의 3 곱하기 5분의 2'),
    head: '<em>4분의 3 × 5분의 2</em>를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '분수의 곱 구하기',
    ask: { q: '✅ 맞게 나온 두 방법의 <em>같은 점</em>은?', choices: ['4×5로 칸이 생기고 3×2만큼 겹쳐요', '분모끼리 더해요', '답이 1보다 커요'], answer: '4×5로 칸이 생기고 3×2만큼 겹쳐요', hint: '떡 그림의 전체 칸과 진한 칸을 세어 봐요.', fb: '발견! <em>분모끼리</em> 곱하면 전체 칸 수, <em>분자끼리</em> 곱하면 진한 칸 수예요.' },
  },
  explainArt: () => truth('진한 6칸 / 전체 20칸'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return blue(`${head('분수 × 자연수')}${[0, 1, 2].map(k => bar(150, 100 + k * 80, 500, 62, 5, 2)).join('')}${tx(400, 400, '2칸씩 3번 = 6칸', 40)}${tx(400, 468, '5분의 6 = 1과 5분의 1', 42, OR)}`, '5분의 2 곱하기 3');
    if (i === 1) return cream(`${head('대분수 × 자연수')}${mixArt()}`, '1과 4분의 1 곱하기 3');
    if (i === 2) return blue(`${head('6의 3분의 2')}${Array.from({ length: 6 }, (_, k) => `<circle cx="${175 + k * 90}" cy="210" r="34" fill="${k < 4 ? '#f59e0b' : '#fff'}" stroke="#8a5a2b" stroke-width="6"/>`).join('')}<path d="M310 150 V270 M490 150 V270" stroke="${INK}" stroke-width="5" stroke-dasharray="10 8"/>${tx(400, 340, '3묶음 중 2묶음 = 4', 42)}${tx(400, 440, '6 × 3분의 2 = 4', 48, OR)}`, '여섯의 삼분의 이는 넷');
    if (i === 3) return cream(`${head('곱하면 커질까, 작아질까?')}${tx(400, 180, '6 × 3분의 2 = 4  (작아져요)', 40, BL)}${tx(400, 290, '6 × 1 = 6  (그대로)', 40)}${tx(400, 400, '6 × 1과 2분의 1 = 9  (커져요)', 40, OR)}`, '곱하는 수에 따라 달라지는 크기');
    if (i === 4) return cut();
    if (i === 5) return truth('4분의 3 × 5분의 2 = 20분의 6 = 10분의 3');
    return blue(`${head('대분수 × 대분수')}${tx(400, 160, '1과 2분의 1  ×  2와 3분의 1', 40)}${tx(400, 250, '↓ 가분수로', 36, '#475569')}${fr(150, 360, 3, 2, 60)}${op(250, 360, '×', 56)}${fr(350, 360, 7, 3, 60)}${op(450, 360, '=', 56)}${fr(550, 360, 7, 2, 60, OR)}${tx(690, 376, '= 3과 2분의 1', 30, OR)}`, '대분수끼리의 곱');
  },
  cards: [
    { t: '<em>분수 × 자연수</em>는 분모는 그대로 두고 <em>분자와 자연수</em>를 곱해요.' },
    { t: '<em>대분수</em>는 가분수로 바꾸거나, 자연수와 분수로 나눠서 곱해요.' },
    { t: '<em>6 × 3분의 2</em>는 6의 3분의 2예요. 자연수와 분자를 곱해요.', say: '육 곱하기 삼분의 이는 육의 삼분의 이예요.' },
    { t: '1보다 <em>작은 수</em>를 곱하면 처음보다 <em>작아지고</em>, 1보다 <em>큰 수</em>를 곱하면 <em>커져요</em>.' },
    { t: '<em>단위분수끼리</em> 곱하면 분자는 1, 분모는 두 분모의 곱이에요.' },
    { t: '<em>분수 × 분수</em>는 분자끼리, 분모끼리 곱해요. 약분하면 간단해져요.' },
    { t: '<em>대분수</em>끼리는 먼저 <em>가분수</em>로 바꿔요. 세 분수도 한꺼번에 곱할 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: cut, q: '다람이에게 <em>분수끼리 곱하는 법</em>을 알려 줄래?', sub: '“끼리”라는 말도 써 봐요.', picks: ['분자끼리, 분모끼리 곱해', '분자끼리, 분모끼리 더해', '아직 잘 모르겠어요'] },
  wonder: ['어떤 수를 곱하면 그대로일까?', '분수로 나누는 것도 있을까?', '요리법을 절반만 만들 땐 어떻게 할까?', '지금은 없어요'],
  names: { count: '5분의 1을 3번 더하기 (앞에서 배운 것)', same: '맞게 나온 두 방법의 같은 점' },
  tips: ['색종이를 접어 “절반의 절반” 만들어 보기', '요리할 때 “3분의 2컵의 절반” 말해 보기', '“~의 ~”를 곱셈식으로 바꿔 말하기'],
  notes: ['떡을 나누는 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「분수의 곱셈」 ([6수01-09]).'],
});

function mixArt() {
  return `${[0, 1, 2].map(k => `${bar(150, 100 + k * 80, 240, 62, 4, 4, '#f59e0b')}${bar(420, 100 + k * 80, 240, 62, 4, 1, '#60a5fa')}`).join('')}${tx(270, 392, '1 × 3 = 3', 36, OR)}${tx(540, 392, '4분의 1 × 3', 36, BL)}${tx(400, 468, '합치면 3과 4분의 3', 44, GR)}`;
}

})();
