/* 5-1 5단원 「분수의 덧셈과 뺄셈」 — 분모가 다른 분수
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: 덧셈 (1)~(3) → 뺄셈 (1)~(3)). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', JU = '#f59e0b', MK = '#60a5fa', BASE = '#fff';

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F = (n, d) => `<span class="m5fr"><span>${n}</span><span>${d}</span></span>`;
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
/* n/d 를 기약분수·대분수 글자로 */
const fmt = (n, d) => { const g = gcd(n, d) || 1, a = n / g, b = d / g, w = Math.floor(a / b), r = a % b; return !w ? `${r}/${b}` : !r ? `${w}` : `${w} ${r}/${b}`; };
const mix = (w, n, d) => w ? `${w} ${F(n, d)}` : F(n, d);
/* 그림 속 분수 */
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .6}" y1="${y}" x2="${x + s * .6}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
/* 한 컵(가로 막대)을 d칸으로, colors[i] 가 색 */
const cup = (x, y, w, h_, d, colors) => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${colors[i] || BASE}" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>`).join('');
const fill = (n, c) => Array(n).fill(c);

const two = (dy = 0) => `${fr(95, 130 + dy, 1, 2, 56)}${cup(190, 80 + dy, 540, 100, 2, [JU])}${fr(95, 320 + dy, 1, 3, 56)}${cup(190, 270 + dy, 540, 100, 3, [MK])}`;
const story = () => cream(`${two()}${tx(460, 462, '주스와 우유, 합치면?', 46)}`, '주스 2분의 1컵과 우유 3분의 1컵');
const merged = (note = '6칸 중 5칸') => cream(`${tx(400, 80, '한 컵을 6칸으로', 46)}${cup(100, 160, 600, 130, 6, [...fill(3, JU), ...fill(2, MK)])}${tx(250, 350, '3칸', 46, OR)}${tx(600, 350, '2칸', 46, BL)}${tx(400, 450, note, 52, GR)}`, '6칸 컵에 주스 3칸과 우유 2칸');
/* 네 가지 방법의 결과를 실제 양(6분의 5)과 견주기 */
const vs = (d, n, label, note) => blue(`${tx(400, 60, '실제로 섞은 양', 40)}${cup(130, 90, 540, 90, 6, [...fill(3, JU), ...fill(2, MK)])}${tx(400, 250, label, 40)}${cup(130, 280, 540, 90, d, fill(n, '#86efac'))}${tx(400, 450, note, 44, OR)}`, label);

const PLA = {
  all: { btn: '➕ 분자끼리, 분모끼리 더하기', name: '끼리끼리 더하기', ok: false, result: '5분의 2', note: '2분의 1보다도 적어요', art: () => vs(5, 2, '5분의 2라면', '주스만 넣은 것보다 적어요') },
  keep: { btn: '🔢 분모 2에 분자만 더하기', name: '분자만 더하기', ok: false, result: '2분의 2', note: '실제보다 많아요', art: () => vs(2, 2, '2분의 2라면', '가득 차지는 않았어요') },
  six: { btn: '6️⃣ 6칸으로 맞춰 더하기', name: '6칸으로', ok: true, result: '6분의 5', note: '3칸 + 2칸', art: () => vs(6, 5, '6분의 3 + 6분의 2', '실제 양과 같아요') },
  twelve: { btn: '🔟 12칸으로 맞춰 더하기', name: '12칸으로', ok: true, result: '12분의 10', note: '6칸 + 4칸', art: () => vs(12, 10, '12분의 6 + 12분의 4', '실제 양과 같아요') },
};

/* ---------- 연습 ---------- */
const PAIRS = [[2, 3], [2, 5], [3, 4], [4, 6], [3, 5], [2, 7], [4, 5], [6, 8], [6, 9]];
const num = d => pick(Array.from({ length: d - 1 }, (_, k) => k + 1).filter(k => gcd(k, d) === 1));
const make = test => { for (let k = 0; k < 400; k++) { let [b, d] = pick(PAIRS); if (rand(0, 1)) [b, d] = [d, b]; const a = num(b), c = num(d); if (test(a, b, c, d)) return [a, b, c, d]; } return [1, 2, 1, 3]; };
/* 정답 n/L, 오답 후보 [n,d] 중 값이 다른 것 두세 개 */
const chq = (prompt, say, n, L, cands, hints) => {
  const ans = fmt(n, L), others = [];
  cands.concat([[n + 1, L], [n + L, L], [n + 2, L]]).forEach(([x, y]) => { if (others.length < 3 && x > 0 && y > 0 && x * L !== n * y) { const s = fmt(x, y); if (s !== ans && !others.includes(s)) others.push(s); } });
  return { prompt, say, visual: '<div class="mbig">🧃</div>', kind: 'choice', choices: [ans, ...others], answer: ans, hints, label: o => `<span class="m5fr-w">${show(o)}</span>` };
};

room({
  css: '.m5fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m5fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m5fr>span:last-child{padding:0 .2em}.choices.mch:has(.m5fr-w){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m5fr-w) .choice{width:100%;font-size:27px;min-height:66px}.m5cut{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.m5cut button{min-height:48px;border:3px solid #9cc8ea;border-radius:12px;background:#fff;font-size:22px;font-family:inherit;color:#1d4f91;padding:0}.m5cut button.on{background:#dbeafe;border-color:#1d4f91}',
  unit: {
    id: 'm515', g: 5, s: 1, name: '분수 덧셈 뺄셈', icon: '🧃',
    concept: '분모가 다른 분수는 통분해서 칸의 크기를 맞춘 뒤 분자끼리 더하거나 빼요.',
    explore() {
      let k = 0;
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg viewBox="0 0 440 140" style="width:100%;height:auto;display:block"></svg><div class="m5cut">${[4, 5, 6, 8].map(v => `<button data-k="${v}">${v}칸</button>`).join('')}</div><div class="m5msg" style="font-size:clamp(18px,2.6vmin,26px);min-height:1.6em;margin-top:4px">칸 수를 골라 잘라 봐요</div></div>`);
      const sv = $('svg', el);
      const draw = () => {
        const bar = (y, to, c) => `<rect x="10" y="${y}" width="420" height="56" fill="#fff" stroke="#475569" stroke-width="3"/><rect x="10" y="${y}" width="${420 * to}" height="56" fill="${c}"/>` + (k ? Array.from({ length: k - 1 }, (_, i) => `<path d="M${10 + (i + 1) * 420 / k} ${y}v56" stroke="#1e293b" stroke-width="3"/>`).join('') : '') + `<rect x="10" y="${y}" width="420" height="56" fill="none" stroke="#475569" stroke-width="3"/>`;
        sv.innerHTML = bar(6, 1 / 2, JU) + bar(78, 1 / 3, MK);
      };
      $$('button', el).forEach(b => b.onclick = () => {
        k = +b.dataset.k; SFX.tap(); $$('button', el).forEach(x => x.classList.toggle('on', x === b)); draw();
        const a = k % 2 === 0, c = k % 3 === 0;
        $('.m5msg', el).textContent = a && c ? '두 색의 끝이 모두 선에 맞아요' : a ? '파란 색의 끝이 선에 안 맞아요' : c ? '주황 색의 끝이 선에 안 맞아요' : '두 색의 끝이 선에 안 맞아요';
      });
      draw();
      return {
        prompt: '위는 <b>2분의 1</b>, 아래는<br><b>3분의 1</b>이에요. 두 색의 끝이<br><b>모두 선에 맞게</b> 잘라 봐요.', say: '두 색의 끝이 모두 선에 맞게 잘라 봐요.', visual: el, kind: 'check', checkLabel: '이렇게 자를래요 ✔', check: () => k === 6,
        hints: ['칸 수를 바꿔 가며 눌러 봐요.', '2로도 3으로도 나누어떨어지는 수를 생각해요.', '2와 3의 공배수예요.'],
        wrong: () => k ? '한쪽 끝이 선에 맞지 않아요.' : '먼저 칸 수를 골라요.',
      };
    },
    explain: { q: '분모가 다른 분수는 왜 <b>통분</b>하고 더할까?', c: [
      { t: '칸의 크기가 같아야 칸 수를 셀 수 있어서', ok: true, fb: '맞아요! 크기가 같은 칸으로 바꾸면 몇 칸인지 더할 수 있어요.' },
      { t: '분모가 크면 답이 커지기 때문에', ok: false, fb: '분모가 크면 한 칸은 더 작아져요.' },
      { t: '분자끼리 더하면 안 되기 때문에', ok: false, fb: '통분한 다음에는 분자끼리 더해요.' }] },
    gen(lv, i) {
      const t = i % 6, L = (b, d) => b * d / gcd(b, d);
      const hints = ['두 분모를 같게 통분해요.', '분모는 그대로 두고 분자끼리 계산해요.'];
      if (t === 0 || t === 1) {
        const [a, b, c, d] = make((a, b, c, d) => t === 0 ? a * d + c * b < b * d : a * d + c * b > b * d), l = L(b, d), n = a * l / b + c * l / d;
        return chq(`<b>${F(a, b)} + ${F(c, d)}</b>`, '두 분수를 더해요.', n, l, [[a + c, b + d], [a + c, l]], hints);
      }
      if (t === 2) {
        const [a, b, c, d] = make(() => true), l = L(b, d), w = rand(1, 3), v = rand(1, 3), n = (w + v) * l + a * l / b + c * l / d;
        return chq(`<b>${mix(w, a, b)} + ${mix(v, c, d)}</b>`, '두 대분수를 더해요.', n, l, [[(w + v) * (b + d) + a + c, b + d], [(w + v) * l + a + c, l]], ['자연수끼리, 분수끼리 더해요.', '분수 부분은 통분해요.']);
      }
      if (t === 3) {
        const [a, b, c, d] = make((a, b, c, d) => a * d > c * b), l = L(b, d), n = a * l / b - c * l / d;
        return chq(`<b>${F(a, b)} − ${F(c, d)}</b>`, '두 분수의 차를 구해요.', n, l, [[Math.abs(a - c), Math.abs(b - d)], [Math.abs(a - c), l]], hints);
      }
      const borrow = t === 5, [a, b, c, d] = make((a, b, c, d) => borrow ? a * d < c * b : a * d > c * b), l = L(b, d), v = rand(1, 2), w = v + rand(1, 2), n = (w - v) * l + a * l / b - c * l / d;
      return chq(`<b>${mix(w, a, b)} − ${mix(v, c, d)}</b>`, '두 대분수의 차를 구해요.', n, l, borrow ? [[(w - v) * l + c * l / d - a * l / b, l], [n + l, l]] : [[(w - v) * l + Math.abs(a - c), l]], borrow ? ['분수 부분이 모자라는지 먼저 봐요.', '자연수에서 1을 빌려 분수로 바꿔요.'] : ['자연수끼리, 분수끼리 빼요.', '분수 부분은 통분해요.']);
    },
  },
  title: '주스와 우유를 섞으면 얼마일까?',
  story: {
    art: story,
    text: '{name}, 다람이가 컵에 주스 <em>2분의 1</em>컵과 우유 <em>3분의 1</em>컵을 부으려고 해요.',
    sub: '컵 하나에 얼마만큼 찰까요?',
  },
  think: { art: story, q: '분모가 <em>다른</em> 두 분수는 어떻게 더할 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['분자끼리, 분모끼리 더해요', '칸의 크기를 같게 만들어요', '더할 수 없어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${cup(100, 180, 600, 130, 7, [...fill(3, JU), ...fill(2, MK)])}`, '7칸 중 3칸과 2칸'), q: '먼저 아는 것! <em>7분의 3 + 7분의 2</em>는?', choices: ['7분의 5', '14분의 5', '7분의 6'], answer: '7분의 5', hint: '색칠한 칸을 모두 세어요.', fb: '맞아요! 분모가 같으면 분자끼리 더해요.' },
  predict: {
    art: story,
    done: () => merged(),
    q: '<em>2분의 1</em>컵과 <em>3분의 1</em>컵을 합치면?', picks: ['5분의 2컵', '6분의 5컵', '1컵 가득'], right: '6분의 5컵',
    whys: ['위아래를 더하면 그렇게 돼서', '2분의 1보다는 많을 것 같아서', '컵이 다 찰 것 같아서'], go: '🧃 한 컵에 부어 보기',
    say: '6칸으로 나눠 보면 주스 3칸, 우유 2칸. 모두 <em>6분의 5</em>컵이에요.', next: '계산 방법 견주기 ▶', label: '섞은 양 예상',
  },
  plans: {
    art: () => blue(two(), '2분의 1과 3분의 1'),
    head: '<em>2분의 1 + 3분의 1</em>을 <em>네 가지</em>로 계산해요.', items: PLA, label: '2분의 1 + 3분의 1 계산',
    ask: { q: '✅ 실제 양과 맞은 방법의 <em>같은 점</em>은?', choices: ['칸의 크기를 똑같이 맞추고 더했어요', '분모끼리도 더했어요', '분모 하나만 골라 썼어요'], answer: '칸의 크기를 똑같이 맞추고 더했어요', hint: '6칸, 12칸으로 맞춘 그림을 떠올려요.', fb: '발견! <em>통분</em>해서 칸의 크기를 맞춘 뒤 <em>분자끼리</em> 더해요.' },
  },
  explainArt: () => merged('3칸 + 2칸 = 5칸'),
  concept: i => {
    const head = t => tx(400, 70, t, 48);
    if (i === 0) return blue(`${head('통분해서 더하기')}${fr(70, 210, 1, 2, 60)}${tx(150, 232, '+', 56)}${fr(230, 210, 1, 3, 60)}${tx(310, 232, '=', 56)}${fr(390, 210, 3, 6, 60, OR)}${tx(470, 232, '+', 56)}${fr(550, 210, 2, 6, 60, OR)}${tx(630, 232, '=', 56)}${fr(715, 210, 5, 6, 60, BL)}${cup(100, 340, 600, 100, 6, [...fill(3, JU), ...fill(2, MK)])}`, '2분의 1 더하기 3분의 1');
    if (i === 1) return cream(`${head('합이 1보다 크면')}${fr(130, 210, 3, 4, 70)}${tx(260, 236, '+', 66)}${fr(390, 210, 5, 6, 70)}${fr(190, 390, 9, 12, 60, OR)}${tx(300, 412, '+', 56)}${fr(400, 390, 10, 12, 60, OR)}${tx(500, 412, '=', 56)}${tx(600, 414, '1', 80, BL)}${fr(680, 390, 7, 12, 60, BL)}`, '4분의 3 더하기 6분의 5');
    if (i === 2) return blue(`${head('자연수끼리, 분수끼리')}${tx(90, 232, '1', 80)}${fr(170, 210, 1, 2, 58)}${tx(270, 232, '+', 66)}${tx(370, 232, '2', 80)}${fr(450, 210, 1, 3, 58)}${tx(300, 392, '=', 70)}${tx(400, 392, '3', 80, BL)}${fr(480, 370, 5, 6, 60, BL)}`, '대분수의 덧셈');
    if (i === 3) return cream(`${head('뺄셈도 통분해서')}${fr(90, 230, 3, 4, 62)}${tx(180, 252, '−', 60)}${fr(270, 230, 1, 6, 62)}${tx(360, 252, '=', 60)}${fr(450, 230, 9, 12, 58, OR)}${tx(540, 252, '−', 60)}${fr(620, 230, 2, 12, 58, OR)}${tx(400, 420, '=', 66)}${fr(490, 398, 7, 12, 66, BL)}`, '4분의 3 빼기 6분의 1');
    if (i === 4) return blue(`${head('대분수의 뺄셈')}${tx(90, 232, '3', 80)}${fr(170, 210, 2, 3, 58)}${tx(270, 232, '−', 66)}${tx(370, 232, '1', 80)}${fr(450, 210, 1, 4, 58)}${tx(300, 392, '=', 70)}${tx(400, 392, '2', 80, BL)}${fr(480, 370, 5, 12, 60, BL)}`, '3과 3분의 2 빼기 1과 4분의 1');
    if (i === 5) return cream(`${head('모자라면 1을 빌려요')}${tx(90, 182, '3', 70)}${fr(160, 160, 3, 12, 50)}${tx(250, 182, '−', 60)}${tx(340, 182, '1', 70)}${fr(410, 160, 8, 12, 50)}${tx(80, 372, '=', 60)}${tx(170, 372, '2', 70)}${fr(250, 350, 15, 12, 50, OR)}${tx(340, 372, '−', 60)}${tx(430, 372, '1', 70)}${fr(500, 350, 8, 12, 50)}${tx(580, 372, '=', 60)}${tx(655, 372, '1', 74, BL)}${fr(730, 350, 7, 12, 50, BL)}`, '자연수에서 1을 빌려 빼기');
    return blue(`${head('먼저 어림해 봐요')}${two(40)}${tx(400, 478, '2분의 1보다 많아야 해요', 44, GR)}`, '어림하기');
  },
  cards: [
    { t: '분모가 다르면 <em>통분</em>해서 칸의 크기를 맞춘 뒤 분자끼리 더해요.' },
    { t: '합이 가분수면 <em>대분수</em>로 바꿀 수 있어요.' },
    { t: '대분수는 <em>자연수끼리, 분수끼리</em> 더해요. 가분수로 바꿔 계산해도 돼요.' },
    { t: '뺄셈도 <em>통분</em>한 뒤 분자끼리 빼요.' },
    { t: '대분수의 뺄셈도 <em>자연수끼리, 분수끼리</em> 빼요.' },
    { t: '분수 부분이 모자라면 자연수에서 <em>1을 빌려</em> 와요.' },
    { t: '계산하기 전에 <em>어림</em>해 보면 틀린 답을 알아챌 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => merged('6칸 중 5칸'), q: '너구리에게 <em>2분의 1 + 3분의 1</em> 계산하는 법을 알려 줄래?', sub: '“칸”이나 “통분”이라는 말도 써 봐요.', picks: ['6칸으로 맞춰서 3칸과 2칸을 더해', '분자끼리, 분모끼리 더해', '그냥 2분의 2야', '아직 잘 모르겠어요'] },
  wonder: ['분수 세 개도 한 번에 더할 수 있을까?', '통분은 꼭 가장 작은 수로 해야 할까?', '음악의 박자도 분수일까?', '지금은 없어요'],
  names: { count: '분모가 같은 분수의 덧셈 (앞에서 배운 것)', same: '맞게 나온 방법의 같은 점' },
  tips: ['눈금컵으로 물을 부으며 어림하기', '계산 전에 “1보다 클까?” 물어보기', '분모끼리 더하면 그림으로 다시 확인하기'],
  notes: ['주스와 우유 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「분수의 덧셈과 뺄셈」 ([6수01-08]).'],
});

})();
