/* 6-1 1단원 「분수의 나눗셈」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: (자연수)÷(자연수)의 몫 <1 → >1 → 분수의 곱셈으로 → (진분수)÷(자연수) → (대분수)÷(자연수)). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', CAKE = '#f6c56b', EDGE = '#8a5a2b', MINE = '#ea580c';

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F = (n, d) => `<span class="m5fr"><span>${n}</span><span>${d}</span></span>`;
const show = s => String(s).replace(/(\d+)\/(\d+)/g, (m, n, d) => F(n, d));
const fmt = (n, d) => { const g = gcd(n, d) || 1, a = n / g, b = d / g, w = Math.floor(a / b), r = a % b; return !w ? `${r}/${b}` : !r ? `${w}` : `${w} ${r}/${b}`; };
const fr = (x, y, n, d, s = 56, c = INK) => `${tx(x, y - s * .22, n, s, c, 'middle', false)}<line x1="${x - s * .6}" y1="${y}" x2="${x + s * .6}" y2="${y}" stroke="${c}" stroke-width="${Math.max(3, s / 13)}" stroke-linecap="round"/>${tx(x, y + s * .92, d, s, c, 'middle', false)}`;
const op = (x, y, t, s = 56, c = INK) => tx(x, y + s * .36, t, s, c, 'middle', false);
/* 팬케이크: n조각, fills[i]가 있으면 그 색 */
const sector = (cx, cy, r, i, n) => { const a = i / n * 2 * Math.PI - Math.PI / 2, b = (i + 1) / n * 2 * Math.PI - Math.PI / 2; return `M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z`; };
const pan = (cx, cy, r, n = 1, fills = []) => n === 1 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fills[0] || CAKE}" stroke="${EDGE}" stroke-width="6"/>` : Array.from({ length: n }, (_, i) => `<path d="${sector(cx, cy, r, i, n)}" fill="${fills[i] || CAKE}" stroke="${EDGE}" stroke-width="5" stroke-linejoin="round"/>`).join('');
const bar = (x, y, w, h_, d, n, c = '#60a5fa', from = 0) => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${i >= from && i < from + n ? c : '#fff'}" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>`).join('');

const three = () => cream(`${tx(400, 66, '팬케이크 3장', 50)}${[0, 1, 2].map(k => pan(170 + k * 230, 220, 95)).join('')}${[0, 1, 2, 3].map(k => `<circle cx="${190 + k * 140}" cy="390" r="30" fill="${['#f59e0b', '#60a5fa', '#34d399', '#f472b6'][k]}" stroke="${INK}" stroke-width="5"/>`).join('')}${tx(400, 470, '네 친구가 똑같이 나눠 먹어요', 36)}`, '팬케이크 세 장과 네 친구');
const shared = () => cream(`${tx(400, 66, '한 장을 4조각씩 잘라요', 46)}${[0, 1, 2].map(k => pan(170 + k * 230, 220, 95, 4, [MINE])).join('')}${tx(400, 400, '한 친구: 4분의 1 조각이 3개', 44, MINE)}${tx(400, 468, '3 ÷ 4 = 4분의 3', 48, OR)}`, '각 팬케이크에서 한 조각씩 세 조각');

const bars = (note, c = GR) => cream(`${tx(400, 66, '7분의 6을 3묶음으로', 44)}${bar(90, 140, 620, 110, 7, 6)}<path d="M267 120 V270 M444 120 V270 M621 120 V270" stroke="${OR}" stroke-width="7" stroke-dasharray="14 10"/>${tx(400, 420, note, 44, c)}`, '일곱 칸 중 여섯 칸을 두 칸씩 세 묶음으로 나눔');
const calc = (top, body, note, c) => blue(`${tx(400, 80, top, 46)}${body}${tx(400, 420, note, 40, c)}`, top);
const PLA = {
  bar: { btn: '🟦 막대 그림 나누기', name: '막대', ok: true, result: '7분의 2', note: '6칸이 2칸씩 3묶음', art: () => bars('한 묶음은 7분의 2') },
  num: { btn: '➗ 분자를 3으로 나누기', name: '분자 나누기', ok: true, result: '7분의 2', note: '6 ÷ 3 = 2', art: () => calc('분자를 나누면', `${fr(200, 240, 6, 7, 70)}${op(310, 240, '÷ 3', 56)}${op(420, 240, '=', 60)}${fr(560, 240, '6÷3', 7, 70, GR)}`, '7분의 1이 6개 → 2개씩 3묶음', GR) },
  inv: { btn: '✖️ 3분의 1을 곱하기', name: '3분의 1 곱', ok: true, result: '21분의 6', note: '7분의 2와 크기가 같아요', art: () => calc('3분의 1을 곱하면', `${fr(170, 240, 6, 7, 70)}${op(260, 240, '×', 60)}${fr(350, 240, 1, 3, 70)}${op(440, 240, '=', 60)}${fr(560, 240, 6, 21, 70, GR)}`, '21분의 6 = 7분의 2', GR) },
  tri: { btn: '🔁 3을 곱하기', name: '3 곱', ok: false, result: '2와 7분의 4', note: '나눴는데 처음보다 커요', art: () => calc('3을 곱해 보면', `${fr(200, 240, 6, 7, 70)}${op(310, 240, '× 3', 56)}${op(420, 240, '=', 60)}${fr(560, 240, 18, 7, 70, RED)}`, '나눴는데 1보다 커졌어요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const chq = (prompt, say, n, L, cands, hints, emoji = '🥞') => {
  const ans = fmt(n, L), others = [];
  cands.concat([[n + 1, L], [n, L + 1], [n + L, L], [n + 2, L]]).forEach(([x, y]) => { if (others.length < 3 && x > 0 && y > 0 && x * L !== n * y) { const s = fmt(x, y); if (s !== ans && !others.includes(s)) others.push(s); } });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: [ans, ...others], answer: ans, hints, label: o => `<span class="m5fr-w">${show(o)}</span>` };
};
const co = (lo, hi, a) => { let d; do { d = rand(lo, hi); } while (gcd(d, a) !== 1); return d; };

room({
  css: '.m5fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .14em;font-size:.82em;font-weight:700}.m5fr>span:first-child{border-bottom:3px solid currentColor;padding:0 .2em}.m5fr>span:last-child{padding:0 .2em}.choices.mch:has(.m5fr-w){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(440px,90vw);max-width:100%;margin-inline:auto}.choices.mch:has(.m5fr-w) .choice{width:100%;font-size:27px;min-height:66px}.m611 path{cursor:pointer}.m611 svg{width:100%;max-width:330px;display:block;margin:auto}',
  unit: {
    id: 'm611', g: 6, s: 1, name: '분수의 나눗셈', icon: '🥞',
    concept: '자연수끼리 나눈 몫은 분수로 쓸 수 있어요. 분수를 자연수로 나누는 것은 그 수의 분의 1을 곱하는 것과 같아요.',
    explore() {
      const on = new Set();
      const el = h(`<div class="m611" style="width:100%;text-align:center"><svg viewBox="0 0 450 160"></svg><div class="m6cnt" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6">조각을 눌러 담아요</div></div>`);
      const sv = $('svg', el), cnt = $('.m6cnt', el);
      const draw = () => {
        sv.innerHTML = [0, 1, 2].map(k => Array.from({ length: 4 }, (_, i) => { const id = k * 4 + i; return `<path data-i="${id}" d="${sector(78 + k * 147, 80, 68, i, 4)}" fill="${on.has(id) ? MINE : CAKE}" stroke="${EDGE}" stroke-width="5" stroke-linejoin="round"/>`; }).join('')).join('');
        $$('path', sv).forEach(p => p.onclick = () => { const id = +p.dataset.i; SFX.tap(); if (on.has(id)) on.delete(id); else on.add(id); draw(); cnt.textContent = on.size ? `담은 조각: ${on.size}개` : '조각을 눌러 담아요'; });
      };
      draw();
      return {
        prompt: '네 친구 중 <b>한 친구</b>의<br>몫만큼 담아 봐요.', say: '팬케이크 세 장을 네 친구가 똑같이 나눠요. 한 친구의 몫만큼 조각을 담아 봐요.', visual: el, kind: 'check', checkLabel: '다 담았어요 ✔', check: () => on.size === 3,
        hints: ['조각은 모두 몇 개인지 세어 봐요.', '12조각을 4명에게 똑같이 나눠요.'],
        wrong: () => on.size < 3 ? '아직 모자라요.' : '다른 친구 몫까지 담았어요.',
      };
    },
    explain: { q: '3 ÷ 4의 몫은<br>왜 <b>4분의 3</b>일까?', c: [
      { t: '1 ÷ 4인 4분의 1이 3번 있어서', ok: true, fb: '맞아요! 한 장마다 4분의 1씩, 세 장이에요.' },
      { t: '나누는 수는 늘 분자가 되어서', ok: false, fb: '나누는 수 4는 분모가 됐어요.' },
      { t: '3이 4보다 작아 나눌 수 없어서', ok: false, fb: '나눌 수 있어요. 한 친구가 받았잖아요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const b = rand(3, 9), a = rand(1, b - 1);
        return chq(`<b>${a} ÷ ${b}</b>`, '몫을 분수로 나타내요.', a, b, [[b, a], [1, a * b], [a, a + b]], [`1 ÷ ${b}부터 생각해요.`, `그것이 ${a}번 있어요.`]);
      }
      if (t === 1) {
        const b = rand(2, 7); let a; do { a = rand(b + 1, 3 * b); } while (a % b === 0);
        return chq(`<b>${a} ÷ ${b}</b>`, '몫을 분수로 나타내요.', a, b, [[b, a], [Math.floor(a / b), b], [1, a * b]], ['먼저 한 명이 통째로 몇 개씩 받을까?', '남은 것을 다시 똑같이 나눠요.']);
      }
      if (t === 2) {
        const b = rand(3, 9), a = rand(2, 12);
        return { prompt: `<b>${a} ÷ ${b} = ${a} × ${F(1, '□')}</b>`, say: `${a} 나누기 ${b}를 곱셈으로 바꿔요. 네모에 알맞은 수는 무엇일까요?`, visual: big('🔁'), kind: 'num', answer: b, hints: ['몇으로 똑같이 나누나요?', '그중 하나만큼을 곱해요.'] };
      }
      if (t === 3) {
        const k = rand(2, 4), q = rand(1, 3), d = co(k * q + 1, k * q + 6, k * q);
        return chq(`<b>${F(k * q, d)} ÷ ${k}</b>`, '분수를 자연수로 나눠요.', q, d, [[k * q, d * d], [k * q * k, d], [q, d * k]], [`분자를 ${k}묶음으로 나눠요.`, '분모는 조각의 크기라 그대로예요.']);
      }
      if (t === 4) {
        const k = rand(2, 5); let a, d; do { d = rand(3, 9); a = rand(1, d - 1); } while (gcd(a, d) !== 1 || a % k === 0);
        if (rand(0, 1)) return chq(`<b>${F(a, d)} ÷ ${k}</b>`, '분수를 자연수로 나눠요.', a, d * k, [[a * k, d], [k, a * d], [a, d + k]], [`${k}분의 1을 곱해 봐요.`, '분모에 곱해져서 조각이 더 작아져요.']);
        return chq(`주스 <b>${F(a, d)} L</b>, <b>${k}</b>명이<br>똑같이 나누면 몇 L씩?`, '한 명이 마시는 주스는 몇 리터일까요?', a, d * k, [[a * k, d], [k, a * d], [a, d + k]], ['똑같이 나누니 나눗셈이에요.', `${k}분의 1을 곱해요.`], '🧃');
      }
      const k = rand(2, 5), w = rand(1, 3), d = rand(2, 7), a = co(1, d - 1, d), n = w * d + a;
      return chq(`<b>${w} ${F(a, d)} ÷ ${k}</b>`, '대분수를 자연수로 나눠요.', n, d * k, [[n * k, d], [w * d * k + a, d * k], [a, d * k]], ['대분수를 가분수로 바꿔요.', `${k}분의 1을 곱해요.`]);
    },
  },
  title: '나누는 수가 더 커도 나눌 수 있을까?',
  story: {
    art: three,
    text: `{name}, 다람이가 팬케이크 <em>3장</em>을 구웠어요.`,
    sub: '친구까지 모두 네 명이 똑같이 나눠 먹으려고 해요.',
  },
  think: { art: three, q: '<em>3 ÷ 4</em>처럼 앞의 수가 더 작아도 <em>나눌 수 있을까?</em>', sub: '맞고 틀린 것은 없어요.', picks: ['나눌 수 있어요', '나눌 수 없어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 80, '1장을 4명이 똑같이', 46)}${pan(400, 290, 150, 4, [MINE])}`, '네 조각 중 한 조각이 색칠된 팬케이크'), q: '먼저 아는 것! <em>1장</em>을 <em>4명</em>이 똑같이 나누면 한 명은 <em>몇 장</em>?', choices: ['4분의 1장', '1장', '4장'], answer: '4분의 1장', hint: '한 장을 똑같이 네 조각으로 잘라요.', fb: '맞아요! <em>1 ÷ 4 = 1/4</em>이에요.' },
  predict: {
    art: three,
    done: shared,
    q: '한 친구는 팬케이크 <em>몇 장</em>만큼 먹을까?', picks: ['3분의 4장', '12분의 1장', '4분의 3장'], right: '4분의 3장',
    whys: ['4를 3으로 나눌 것 같아서', '한 장씩 4명에게 나누니까', '12조각이 되니까'], go: '🔪 팬케이크를 잘라 보기',
    say: '한 장마다 <em>4분의 1</em>씩, 세 장이니 <em>4분의 3장</em>이에요!', next: '분수도 나눠 보기 ▶', label: '한 친구 몫 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 120, '우유 7분의 6 L를 3컵에', 46)}${fr(250, 290, 6, 7, 90)}${op(400, 290, '÷', 80)}${tx(550, 320, '3', 90)}`, '7분의 6 나누기 3'),
    head: '<em>7분의 6 ÷ 3</em>을 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '분수를 자연수로 나누기',
    ask: { q: '✅ 맞게 나온 방법들의 <em>같은 점</em>은?', choices: ['3묶음 중 한 묶음을 구했어요', '3번 더했어요', '분모를 3으로 나눴어요'], answer: '3묶음 중 한 묶음을 구했어요', hint: '막대 그림의 점선을 봐요.', fb: '발견! <em>÷ 3</em>은 <em>3분의 1</em>을 구하는 것과 같아요.' },
  },
  explainArt: shared,
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return shared();
    if (i === 1) return blue(`${head('5 ÷ 4')}${[0, 1, 2, 3, 4].map(k => pan(120 + k * 140, 200, 60, 4, [MINE])).join('')}${tx(400, 340, '4분의 1이 5개', 44)}${tx(400, 440, '= 4분의 5 = 1과 4분의 1', 46, OR)}`, '5 나누기 4');
    if (i === 2) return cream(`${head('나눗셈을 곱셈으로')}${tx(400, 200, '3 ÷ 4', 66)}${tx(400, 310, '↓ 4로 나눈 것 중 하나', 36, '#475569')}${tx(330, 420, '3 ×', 66)}${fr(480, 396, 1, 4, 66, OR)}`, '3 나누기 4는 3 곱하기 4분의 1');
    if (i === 3) return bars('6 ÷ 3 = 2 → 7분의 2');
    if (i === 4) return blue(`${head('분자가 안 나누어지면')}${bar(90, 130, 620, 80, 5, 3)}${bar(90, 250, 620, 80, 10, 3, MINE)}${tx(400, 400, '5분의 3 ÷ 2 = 10분의 3', 44, OR)}${tx(400, 466, '칸을 더 잘게 나눠요', 36)}`, '5분의 3 나누기 2는 10분의 3');
    if (i === 5) return cream(`${head('대분수 ÷ 자연수')}${tx(400, 170, '1과 4분의 1 ÷ 3', 48)}${tx(400, 260, '↓ 가분수로', 36, '#475569')}${fr(190, 370, 5, 4, 62)}${op(290, 370, '×', 56)}${fr(390, 370, 1, 3, 62)}${op(490, 370, '=', 56)}${fr(600, 370, 5, 12, 62, OR)}`, '대분수를 가분수로 바꿔 나누기');
    return calc('나누기 = 분의 1 곱하기', `${fr(150, 240, 6, 7, 70)}${op(250, 240, '÷ 3', 56)}${op(360, 240, '=', 60)}${fr(470, 240, 6, 7, 70)}${op(570, 240, '×', 60)}${fr(670, 240, 1, 3, 70, OR)}`, '÷ 자연수는 × 자연수분의 1', OR);
  },
  cards: [
    { t: '<em>1 ÷ 4</em>의 몫은 <em>4분의 1</em>이에요.', say: '일 나누기 사의 몫은 사분의 일이에요.' },
    { t: '<em>자연수 ÷ 자연수</em>의 몫은 <em>나누어지는 수가 분자</em>, 나누는 수가 분모인 분수예요.' },
    { t: '<em>÷ 4</em>는 <em>× 4분의 1</em>로 바꿔 계산할 수 있어요.', say: '나누기 사는 곱하기 사분의 일로 바꿔요.' },
    { t: '분자가 나누어떨어지면 <em>분자만</em> 나누고 분모는 그대로 둬요.' },
    { t: '분자가 나누어떨어지지 않으면 <em>분의 1을 곱해요</em>. 조각이 더 잘게 나뉘어요.' },
    { t: '<em>대분수</em>는 먼저 <em>가분수</em>로 바꾸고 나눠요.' },
    { t: '<em>분수 ÷ 자연수 = 분수 × 자연수분의 1</em>이에요.', say: '분수 나누기 자연수는 분수 곱하기 자연수분의 일이에요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: shared, q: '다람이에게 <em>3 ÷ 4</em>의 몫을 알려 줄래?', sub: '“조각”이라는 말도 써 봐요.', picks: ['4분의 1 조각이 3개라 4분의 3', '3이 작아서 나눌 수 없어', '아직 잘 모르겠어요'] },
  wonder: ['분수를 분수로도 나눌 수 있을까?', '소수로 나타낼 수도 있을까?', '피자 2판을 3명이 나누면?', '지금은 없어요'],
  names: { count: '1장을 4명이 나누기 (앞에서 배운 것)', same: '맞게 나온 방법들의 같은 점' },
  tips: ['빵이나 피자를 똑같이 나누고 “몇 분의 몇”으로 말해 보기', '“÷ 3은 3분의 1”이라고 말해 보기', '리본을 잘라 한 사람 몫 재어 보기'],
  notes: ['팬케이크 이야기는 지어낸 예시예요.', '교육과정: 6학년 1학기 「분수의 나눗셈」.'],
});

})();
