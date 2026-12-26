/* 5-1 3단원 「약분과 통분」
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: 크기가 같은 분수 → 약분 → 통분 → 분수의 크기 → 분수와 소수의 크기). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', CH = '#a1622d', BASE = '#fdf3dc';

const gcd = (a, b) => b ? gcd(b, a % b) : a;
/* 글 속 분수 */
/* 조사: 「b분의 a」는 분자 a 의 끝소리를 따라요 */
const jo = (n, c, v) => '013678'.includes(String(n).slice(-1)) ? c : v;
const F = (n, d) => `<span class="m5fr"><span>${n}</span><span>${d}</span></span>`;
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
const read = s => String(s).replace(/(\d+)\/(\d+)/g, '$2분의 $1');
/* 그림 속 분수: 가운데 (x,y) */
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .6}" y1="${y}" x2="${x + s * .6}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
/* d칸 막대에서 n칸 색칠 */
const bar = (x, y, w, h_, d, n, c = CH) => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${i < n ? c : BASE}" stroke="#5b3a16" stroke-width="4" stroke-linejoin="round"/>`).join('');

/* 두 막대를 나란히 (왼쪽에 분수, 오른쪽에 막대) */
const pair = (a, b, note, colors = [CH, '#f59e0b']) => `${fr(100, 130, a[0], a[1], 58)}${bar(190, 80, 540, 105, a[1], a[0], colors[0])}${fr(100, 320, b[0], b[1], 58)}${bar(190, 270, 540, 105, b[1], b[0], colors[1])}${tx(400, 468, note, 42)}`;
const same = () => cream(`${pair([2, 3], [4, 6], '색칠한 길이가 같아요')}<path d="M550 70V388" stroke="#c22a30" stroke-width="5" stroke-dasharray="12 10"/>`, '3분의 2와 6분의 4를 나란히 놓기');
const closed = () => cream(`<rect x="90" y="90" width="620" height="90" rx="14" fill="${CH}" stroke="#5b3a16" stroke-width="6"/><rect x="90" y="280" width="620" height="90" rx="14" fill="${CH}" stroke="#5b3a16" stroke-width="6"/>${tx(400, 236, '다람이: 3칸 중 2칸', 46, OR)}${tx(400, 430, '너구리: 6칸 중 4칸', 46, BL)}`, '크기가 같은 초콜릿 두 개');

const PLA = {
  mul: { btn: '✖️ 분모·분자에 2 곱하기', name: '2 곱하기', ok: true, result: '8분의 4', note: '길이가 같아요', art: () => blue(pair([2, 4], [4, 8], '길이가 같아요'), '4분의 2와 8분의 4') },
  add: { btn: '➕ 분모·분자에 2 더하기', name: '2 더하기', ok: false, result: '6분의 4', note: '길이가 달라요', art: () => blue(pair([2, 4], [4, 6], '길이가 달라요'), '4분의 2와 6분의 4') },
  div: { btn: '➗ 분모·분자를 2로 나누기', name: '2로 나누기', ok: true, result: '2분의 1', note: '길이가 같아요', art: () => blue(pair([2, 4], [1, 2], '길이가 같아요'), '4분의 2와 2분의 1') },
  only: { btn: '⬇️ 분모에만 2 곱하기', name: '분모만', ok: false, result: '8분의 2', note: '길이가 절반이에요', art: () => blue(pair([2, 4], [2, 8], '길이가 달라요'), '4분의 2와 8분의 2') },
};

const spk = s => s.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');
const chq = (prompt, say, answer, others, hints, wrong) => ({ prompt, say, visual: '<div class="mbig">🔍</div>', kind: 'choice', choices: [answer, ...others], answer, hints, wrong, label: o => `<span class="m5fr-w">${show(o)}</span>` });

room({
  css: '.m5fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m5fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m5fr>span:last-child{padding:0 .2em}.choices.mch:has(.m5fr-w){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m5fr-w) .choice{width:100%;font-size:27px;min-height:66px}.m5cells{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:0;border:3px solid #5b3a16;border-radius:8px;overflow:hidden}.m5cells button{height:64px;min-width:0;border:0;border-right:2px solid #5b3a16;background:#fdf3dc;padding:0}.m5cells button:last-child{border-right:0}.m5cells button.on{background:#a1622d}',
  unit: {
    id: 'm513', g: 5, s: 1, name: '약분과 통분', icon: '🍫',
    concept: '분모와 분자에 0이 아닌 같은 수를 곱하거나 나누면 크기가 같은 분수예요. 공약수로 나누면 약분, 분모를 같게 하면 통분이에요.',
    explore() {
      const on = new Set();
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg viewBox="0 0 440 66" style="width:100%;height:auto;display:block">${bar(2, 3, 436, 60, 4, 3)}</svg><div style="font-size:18px;margin:6px 0 2px">아래 막대를 눌러 칠해요</div><div class="m5cells">${Array.from({ length: 8 }, (_, i) => `<button data-i="${i}" aria-label="${i + 1}번째 칸"></button>`).join('')}</div></div>`);
      $$('button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on', on.has(i)); SFX.tap(); });
      return {
        prompt: '위 막대는 <b>4분의 3</b>만큼<br>칠했어요. 아래 8칸 막대에도<br><b>똑같은 길이</b>로 칠해요.', say: '위 막대는 사분의 삼만큼 칠했어요. 아래 여덟 칸 막대에도 똑같은 길이로 칠해요.', visual: el, kind: 'check', checkLabel: '똑같이 칠했어요 ✔', check: () => on.size === 6,
        hints: ['위아래 막대의 색칠한 끝을 맞춰 봐요.', '위의 한 칸은 아래의 몇 칸과 길이가 같을까요?', '위의 3칸은 아래의 몇 칸일까요?'],
        wrong: () => on.size === 3 ? '칸의 수가 아니라 길이를 견줘 봐요.' : on.size < 6 ? '아직 길이가 모자라요.' : '위 막대보다 길어졌어요.',
      };
    },
    explain: { q: '분모와 분자에 <b>같은 수를 곱해도</b> 크기가 같은 까닭은?', c: [
      { t: '칸이 늘어난 만큼 한 칸이 작아져서', ok: true, fb: '맞아요! 2배로 잘게 자르면 칠한 칸도 2배, 길이는 그대로예요.' },
      { t: '숫자가 커지면 늘 더 커져서', ok: false, fb: '6분의 4는 3분의 2와 길이가 같았어요.' },
      { t: '분모는 크기와 상관이 없어서', ok: false, fb: '분모만 바꾸면 길이가 달라졌어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      const prime = () => pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 7], [5, 8]]);
      if (t === 0) {
        const [a, b] = prime(), k = rand(2, 4);
        return chq(`${F(a, b)}${jo(a, '과', '와')} 크기가<br><b>같은</b> 분수는?`, `${b}분의 ${a}${jo(a, '과', '와')} 크기가 같은 분수를 골라요.`, `${a * k}/${b * k}`, [`${a + k}/${b + k}`, `${a}/${b * k}`, `${a * k}/${b}`], ['분모와 분자에 같은 수를 곱해 봐요.', '더하는 것은 크기가 달라져요.']);
      }
      if (t === 1) {
        const [p, q] = prime(), d = pick([2, 3]), g = d * pick([2, 3]);
        return chq(`${F(p * g, q * g)}${jo(p * g, '을', '를')}<br><b>기약분수</b>로 나타내면?`, `${q * g}분의 ${p * g}${jo(p * g, '을', '를')} 기약분수로 나타내요.`, `${p}/${q}`, [`${p * d}/${q * d}`, `${p}/${q + 1}`, `${p + 1}/${q + 2}`], ['분모와 분자의 최대공약수로 나눠 봐요.', '더 나눌 수 없을 때까지 해요.'], v => v === `${p * d}/${q * d}` ? '아직 더 약분할 수 있어요.' : null);
      }
      const [b, d, L] = pick([[2, 3, 6], [3, 4, 12], [4, 6, 12], [3, 5, 15], [4, 5, 20], [6, 8, 24], [6, 9, 18], [4, 10, 20]]);
      const num = n => pick(Array.from({ length: n - 1 }, (_, k) => k + 1).filter(k => gcd(k, n) === 1));
      const a = num(b), c = num(d);
      if (t === 2) return { prompt: `${F(a, b)}${jo(a, '과', '와')} ${F(c, d)}${jo(c, '을', '를')} 통분하면<br>${F(a * L / b, L)}${jo(a * L / b, '과', '와')} ${F('□', L)}<br><b>□</b>에 알맞은 수는?`, say: '두 분수를 통분했어요. 네모에 알맞은 수를 써요.', visual: '<div class="mbig">⚖️</div>', kind: 'num', answer: c * L / d, hints: [`분모 ${d}에 몇을 곱하면 ${L}${josa(L, '이', '가')} 될까요?`, '분자에도 같은 수를 곱해요.'], wrong: v => +v === c + (L - d) ? '같은 수를 더하지 말고 곱해요.' : null };
      if (t === 3) return { prompt: `${F(a, b)}${jo(a, '과', '와')} ${F(c, d)}${jo(c, '을', '를')}<br>가장 작은 공통분모로<br>통분할 때 <b>공통분모</b>는?`, say: '가장 작은 공통분모를 구해요.', visual: '<div class="mbig">🔁</div>', kind: 'num', answer: L, hints: ['두 분모의 배수를 차례로 써 봐요.', '처음 겹치는 수가 최소공배수예요.'], wrong: v => +v === b * d ? '공통분모가 될 수 있지만 더 작은 수가 있어요.' : null };
      if (t === 4) {
        const x = a * d, y = c * b;
        return chq('<b>더 큰</b> 분수는?', '더 큰 분수를 골라요.', x > y ? `${a}/${b}` : `${c}/${d}`, [x > y ? `${c}/${d}` : `${a}/${b}`], ['분모를 같게 통분해 봐요.', '분모가 같으면 분자를 견줘요.']);
      }
      const [n, m] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5]]), val = n / m;
      const dec = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => k / 10).filter(v => v !== val && Math.abs(v - val) < .35));
      const frac = `${n}/${m}`, ds = String(dec);
      return chq(`${F(n, m)}${jo(n, '과', '와')} <b>${ds}</b> 중<br><b>더 큰</b> 수는?`, `${m}분의 ${n}${jo(n, '과', '와')} ${ds} 중 더 큰 수를 골라요.`, val > dec ? frac : ds, [val > dec ? ds : frac], ['분수를 분모가 10이나 100인 분수로 바꿔 봐요.', '소수로 바꾸면 견주기 쉬워요.']);
    },
  },
  title: '숫자가 크면 더 많이 먹은 걸까?',
  story: {
    art: closed,
    text: '{name}, 다람이와 너구리가 <em>똑같은 크기</em>의 초콜릿을 하나씩 받았어요.',
    sub: '다람이는 3칸으로 잘라 2칸, 너구리는 6칸으로 잘라 4칸을 먹었어요.',
  },
  think: { art: closed, q: '4칸 먹은 너구리가 2칸 먹은 다람이보다 <em>더 많이</em> 먹었을까?', sub: '맞고 틀린 것은 없어요.', picks: ['네, 칸 수가 더 많으니까요', '아닐 수도 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(bar(100, 180, 600, 130, 4, 1), '네 칸 중 한 칸을 칠한 막대'), q: '먼저 아는 것! 색칠한 부분은 전체의 <em>얼마</em>?', choices: ['4분의 1', '3분의 1', '4분의 3'], answer: '4분의 1', hint: '전체가 몇 칸인지 먼저 세어요.', fb: '맞아요! 똑같이 4로 나눈 것 중 1이에요.' },
  predict: {
    art: closed,
    done: same,
    q: '<em>3분의 2</em>와 <em>6분의 4</em>, 어느 쪽이 더 많을까?', picks: ['3분의 2', '6분의 4', '똑같아요'], right: '똑같아요',
    whys: ['한 칸이 더 커서', '칸 수가 더 많아서', '겹치면 길이가 같을 것 같아서'], go: '🍫 겹쳐 보기',
    say: '색칠한 길이가 <em>똑같아요</em>! 칸은 2배가 됐지만 한 칸은 절반이에요.', next: '크기가 같은 분수 만들기 ▶', label: '초콜릿 예상',
  },
  plans: {
    art: () => blue(`${fr(100, 230, 2, 4, 62)}${bar(190, 180, 540, 110, 4, 2)}`, '4분의 2'),
    head: '<em>4분의 2</em>의 분모와 분자를 <em>네 가지</em>로 바꿔 봐요.', items: PLA, label: '크기가 같은 분수 만들기',
    ask: { q: '✅ 길이가 같았던 방법의 <em>같은 점</em>은?', choices: ['분모와 분자에 똑같이 곱하거나 나눴어요', '분모와 분자에 똑같이 더했어요', '분모만 바꿨어요'], answer: '분모와 분자에 똑같이 곱하거나 나눴어요', hint: '곱하기, 나누기, 더하기 중 어느 것이었나요?', fb: '발견! 분모와 분자에 <em>같은 수를 곱하거나 나누면</em> 크기가 같아요.' },
  },
  explainArt: same,
  concept: i => {
    const eq = (a, b, c, d, op, col) => `${fr(200, 180, a, b, 90)}${tx(400, 130, op, 48, col)}${tx(400, 225, '→', 80, col)}${tx(400, 300, op, 48, col)}${fr(600, 180, c, d, 90)}`;
    if (i === 0) return blue(`${eq(2, 3, 4, 6, '× 2', OR)}${tx(400, 430, '같은 수를 곱해도 크기가 같아요', 42)}`, '곱해서 만든 크기가 같은 분수');
    if (i === 1) return cream(`${eq(6, 9, 2, 3, '÷ 3', BL)}${tx(400, 430, '같은 수로 나눠도 크기가 같아요', 42)}`, '나눠서 만든 크기가 같은 분수');
    if (i === 2) return blue(`${tx(400, 66, '약분', 54)}${fr(150, 220, 8, 12, 80)}${tx(280, 248, '=', 70)}${fr(400, 220, 4, 6, 80)}${tx(520, 248, '=', 70)}${fr(650, 220, 2, 3, 80, OR)}${tx(400, 430, '더 나눌 수 없으면 기약분수', 44, OR)}`, '8분의 12를 약분하기');
    if (i === 3) return cream(`${tx(400, 66, '통분', 54)}${fr(220, 160, 1, 2, 64)}${fr(580, 160, 1, 3, 64)}<path d="M220 245 V280 M580 245 V280" stroke="${OR}" stroke-width="8" stroke-linecap="round"/>${fr(220, 355, 3, 6, 64, OR)}${fr(580, 355, 2, 6, 64, OR)}${tx(400, 380, '분모 6', 46, GR)}`, '2분의 1과 3분의 1을 통분하기');
    if (i === 4) return blue(`${tx(400, 66, '4와 6의 최소공배수는 12', 44)}${fr(150, 200, 3, 4, 66)}${tx(300, 226, '=', 62)}${fr(450, 200, 9, 12, 66, OR)}${fr(150, 390, 5, 6, 66)}${tx(300, 416, '=', 62)}${fr(450, 390, 10, 12, 66, OR)}${tx(650, 310, '공통분모', 40, GR)}`, '최소공배수로 통분하기');
    if (i === 5) return cream(`${pair([9, 12], [10, 12], '9 < 10 이니까 아래가 더 커요')}`, '통분해서 견주기');
    return blue(`${fr(130, 200, 2, 5, 80)}${tx(270, 228, '=', 70)}${fr(400, 200, 4, 10, 80)}${tx(520, 228, '=', 70)}${tx(650, 232, '0.4', 80, OR)}${tx(400, 400, '0.4 > 0.3', 72, BL)}`, '분수를 소수로 바꿔 견주기');
  },
  cards: [
    { t: '분모와 분자에 <em>0이 아닌 같은 수</em>를 곱하면 크기가 같은 분수예요.' },
    { t: '<em>0이 아닌 같은 수로 나눠도</em> 크기가 같아요.' },
    { t: '공약수로 나누는 것이 <em>약분</em>, 더 나눌 수 없으면 <em>기약분수</em>예요.' },
    { t: '분모를 같게 만드는 것이 <em>통분</em>, 같게 한 분모가 <em>공통분모</em>예요.' },
    { t: '공통분모는 두 분모의 <em>최소공배수</em>나 두 분모의 곱으로 할 수 있어요.' },
    { t: '분모가 다른 분수는 <em>통분</em>해서 분자를 견줘요.' },
    { t: '분수와 소수는 <em>같은 모양</em>으로 바꿔서 견줘요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: same, q: '너구리에게 <em>3분의 2</em>와 <em>6분의 4</em>가 왜 같은지 알려 줄래?', sub: '“길이”나 “곱하면”이라는 말도 써 봐요.', picks: ['분모·분자에 2를 곱한 거라 길이가 같아', '숫자가 더 크니까 더 많아', '분모·분자에 2를 더한 거야', '아직 잘 모르겠어요'] },
  wonder: ['크기가 같은 분수는 몇 개나 만들 수 있을까?', '분모가 100이면 무엇이 편할까?', '피자를 더 잘게 자르면 양이 늘까?', '지금은 없어요'],
  names: { count: '4칸 중 1칸 (앞에서 배운 것)', same: '길이가 같았던 방법의 같은 점' },
  tips: ['색종이를 반, 또 반으로 접어 크기가 같은 분수 보기', '“왜 같아?”를 길이로 설명해 보게 하기', '음식 나눌 때 몇 분의 몇인지 말해 보기'],
  notes: ['초콜릿 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「약분과 통분」 ([6수01-06], [6수01-07], [6수01-12]).'],
});

})();
