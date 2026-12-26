/* 6-1 6단원 「직육면체의 겉넓이와 부피」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: 직육면체의 겉넓이 → 1cm³ → 직육면체의 부피 → 1m³). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', FR = '#fde68a', TOP = '#fef3c7', SIDE = '#fbbf24';

/* 비스듬히 본 상자. (x, y)는 앞면의 왼쪽 아래. 가로 a, 세로(깊이) b, 높이 c칸, 한 칸 u */
const box = (x, y, a, b, c, u, grid = true) => {
  const P = (i, j, k) => `${(x + i * u + j * u * .55).toFixed(1)},${(y - k * u - j * u * .4).toFixed(1)}`;
  const face = (pts, f) => `<polygon points="${pts.join(' ')}" fill="${f}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const line = (p, q) => `<line x1="${p.split(',')[0]}" y1="${p.split(',')[1]}" x2="${q.split(',')[0]}" y2="${q.split(',')[1]}" stroke="${INK}" stroke-width="1.8"/>`;
  let s = face([P(0, 0, 0), P(a, 0, 0), P(a, 0, c), P(0, 0, c)], FR) + face([P(0, 0, c), P(a, 0, c), P(a, b, c), P(0, b, c)], TOP) + face([P(a, 0, 0), P(a, b, 0), P(a, b, c), P(a, 0, c)], SIDE);
  if (grid) {
    for (let i = 1; i < a; i++) s += line(P(i, 0, 0), P(i, 0, c)) + line(P(i, 0, c), P(i, b, c));
    for (let k = 1; k < c; k++) s += line(P(0, 0, k), P(a, 0, k)) + line(P(a, 0, k), P(a, b, k));
    for (let j = 1; j < b; j++) s += line(P(0, j, c), P(a, j, c)) + line(P(a, j, 0), P(a, j, c));
  }
  return s;
};
/* 모서리 길이를 적은 상자 */
const sized = (x, y, a, b, c, u, unit = 'cm') => box(x, y, a, b, c, u, false) + tx(x + a * u / 2, y + 40, `${a} ${unit}`, 34) + tx(x + a * u + b * u * .3 + 56, y - b * u * .2 + 16, `${b} ${unit}`, 34) + tx(x - 52, y - c * u / 2 + 10, `${c} ${unit}`, 34);

const two = (na = '', nb = '') => cream(`${tx(400, 60, '어느 상자에 더 많이 담길까?', 42)}${box(70, 390, 5, 4, 3, 42)}${box(470, 390, 4, 4, 4, 42)}${tx(175, 450, '가: 5 × 4 × 3', 36)}${tx(555, 450, '나: 4 × 4 × 4', 36)}${tx(175, 488, na, 30, OR)}${tx(555, 488, nb, 30, OR)}`, '모서리 길이가 다른 두 상자');
const net94 = (note, c = GR) => blue(`${tx(400, 60, '5 cm × 4 cm × 3 cm 상자', 40)}${sized(240, 340, 5, 4, 3, 50)}${tx(400, 450, note, 38, c)}`, '겉넓이를 구할 상자');
const calc = (top, l1, l2, note, c) => blue(`${tx(400, 80, top, 46)}${tx(400, 200, l1, 46)}${tx(400, 290, l2, 54, c)}${tx(400, 420, note, 38, c)}`, top);
const PLA = {
  six: { btn: '🟨 여섯 면을 하나씩 더하기', name: '여섯 면', ok: true, result: '94 cm²', note: '면 6개의 합', art: () => calc('여섯 면 더하기', '20+20+15+15+12+12', '= 94 cm²', '마주 보는 면은 넓이가 같아요', GR) },
  pair: { btn: '✖️ 세 면을 구해 2배', name: '2배', ok: true, result: '94 cm²', note: '(20+15+12)×2', art: () => calc('합동인 면이 2개씩', '(20 + 15 + 12) × 2', '= 94 cm²', '세 쌍의 면을 2배 해요', GR) },
  side: { btn: '🎀 옆면을 두르고 뚜껑 2개', name: '옆면', ok: true, result: '94 cm²', note: '18×3 + 20×2', art: () => calc('옆면 띠 + 밑면 2개', '(5+4+5+4)×3 + 20×2', '= 54 + 40 = 94 cm²', '옆면은 긴 띠 하나로 펼쳐져요', GR) },
  vol: { btn: '📦 세 길이를 곱하기', name: '세 길이 곱', ok: false, result: '60', note: '겉면의 넓이가 아니에요', art: () => calc('세 길이를 곱하면', '5 × 4 × 3', '= 60', '이건 안에 담기는 크기(부피)예요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const SV = (a, b, c) => `<svg viewBox="0 0 400 260" style="width:100%;max-width:clamp(240px,32vw,380px);display:block;margin:auto" role="img" aria-label="직육면체">${(() => { const u = Math.min(36, 210 / (a + .55 * b), 170 / (c + .4 * b)), x = 200 - (a + .55 * b) * u / 2 + 6; return box(x, 210, a, b, c, u, false) + tx(x + a * u / 2, 246, `${a} cm`, 24) + tx(x + a * u + b * u * .3 + 42, 210 - b * u * .2 + 12, `${b} cm`, 24) + tx(x - 36, 210 - c * u / 2 + 8, `${c} cm`, 24); })()}</svg>`;
const nq = (prompt, say, visual, answer, hints, wrong) => ({ prompt, say, visual, kind: 'num', digits: 5, answer, hints, wrong });
const ch = (prompt, say, answer, others, hints, visual) => ({ prompt, say, visual, kind: 'choice', choices: [answer, ...others], answer, hints });

room({
  css: '.m616{width:100%;max-width:420px;margin:auto;text-align:center}.m616 svg{width:100%;max-width:220px;display:block;margin:auto}@media (min-width:700px){.m616 svg{max-width:340px}}.m616 .m616b{display:grid;grid-template-columns:1fr 1fr;gap:6px}.m616 .m616b button{min-height:46px;border:3px solid #92600a;border-radius:14px;background:#fff8e1;font:inherit;font-size:clamp(16px,2.2vmin,20px);color:#1d3b57}',
  unit: {
    id: 'm616', g: 6, s: 1, name: '겉넓이와 부피', icon: '🎁',
    concept: '겉넓이는 여섯 면의 넓이의 합이고, 부피는 가로 × 세로 × 높이예요. 1cm³는 한 모서리가 1cm인 정육면체의 부피예요.',
    explore() {
      let n = 1;
      const el = h(`<div class="m616"><svg viewBox="0 0 270 230"></svg><div class="m616b"><button data-d="1">한 층 쌓기</button><button data-d="-1">한 층 빼기</button></div></div>`);
      const sv = $('svg', el);
      const draw = () => { sv.innerHTML = Array.from({ length: n }, (_, k) => box(30, 220 - k * 30, 4, 3, 1, 30)).join(''); };
      $$('button', el).forEach(b => b.onclick = () => { const d = +b.dataset.d; if (n + d < 1 || n + d > 5) { SFX.no(); return; } n += d; SFX.tap(); draw(); });
      draw();
      return {
        prompt: '부피가 <b>36 cm³</b>인<br>상자 모양을<br>만들어 봐요.', say: '부피가 삼십육 세제곱센티미터인 상자 모양을 쌓아 봐요. 작은 쌓기나무 하나는 일 세제곱센티미터예요.', visual: el, kind: 'check', checkLabel: '다 쌓았어요 ✔', check: () => n === 3,
        hints: ['작은 상자 하나가 1 cm³예요.', '한 층에 몇 개가 있는지 세어요.', '36개가 되려면 몇 층일까?'],
        wrong: () => n < 3 ? '아직 모자라요.' : '너무 많이 쌓았어요.',
      };
    },
    explain: { q: '직육면체의 부피는 왜<br><b>가로 × 세로 × 높이</b>일까?', c: [
      { t: '한 층의 개수를 층의 수만큼 더하는 것이라서', ok: true, fb: '맞아요! 가로 × 세로가 한 층, 높이가 층의 수예요.' },
      { t: '여섯 면의 넓이를 곱한 것이라서', ok: false, fb: '면을 곱하지 않아요. 속을 채운 개수를 세요.' },
      { t: '모서리가 모두 12개라서', ok: false, fb: '모서리 수와는 상관없어요.' }] },
    gen(lv, i) {
      const t = i % 6, a = rand(3, 9), b = rand(2, 7), c = rand(2, 8), V = a * b * c, S = 2 * (a * b + b * c + c * a);
      if (t === 0) return nq('직육면체의<br><b>부피</b>는 몇 cm³?', '직육면체의 부피는 몇 세제곱센티미터일까요?', SV(a, b, c), V, ['가로 × 세로 × 높이', '한 층의 개수부터 구해요.'], v => +v === S ? '겉넓이가 아니라 부피를 구해요.' : null);
      if (t === 1) return nq('직육면체의<br><b>겉넓이</b>는 몇 cm²?', '직육면체의 겉넓이는 몇 제곱센티미터일까요?', SV(a, b, c), S, ['서로 다른 세 면의 넓이를 구해요.', '세 넓이의 합에 2를 곱해요.'], v => +v === V ? '부피가 아니라 겉넓이를 구해요.' : null);
      if (t === 2) { const e = rand(2, 9), vol = rand(0, 1); return nq(`한 모서리가 <b>${e} cm</b>인<br>정육면체의<br><b>${vol ? '부피' : '겉넓이'}</b>는?`, `한 모서리가 ${e}센티미터인 정육면체의 ${vol ? '부피' : '겉넓이'}는 얼마일까요?`, big('🎲'), vol ? e * e * e : 6 * e * e, vol ? ['모서리 × 모서리 × 모서리'] : ['한 면의 넓이부터 구해요.', '똑같은 면이 6개예요.']); }
      if (t === 3) {
        const k = rand(2, 9), back = rand(0, 1), m = k * 1000000;
        return back ? ch(`<b>${m} cm³</b>는<br>몇 m³일까?`, `${m} 세제곱센티미터는 몇 세제곱미터일까요?`, `${k} m³`, [`${k * 10} m³`, `${k * 100} m³`, `${k * 10000} m³`], ['1 m³ = 1000000 cm³'], big('🚚')) : ch(`<b>${k} m³</b>는<br>몇 cm³일까?`, `${k} 세제곱미터는 몇 세제곱센티미터일까요?`, `${m} cm³`, [`${k * 100} cm³`, `${k * 1000} cm³`, `${k * 10000} cm³`], ['1 m는 100 cm예요.', '100 × 100 × 100을 해요.'], big('🚚'));
      }
      if (t === 4) return nq(`부피가 <b>${V} cm³</b>이고<br>가로 <b>${a} cm</b>, 세로 <b>${b} cm</b>면<br>높이는 몇 cm?`, `부피가 ${V}세제곱센티미터, 가로 ${a}센티미터, 세로 ${b}센티미터면 높이는 몇 센티미터일까요?`, big('📏'), c, ['가로 × 세로로 한 층의 크기를 구해요.', `${V} ÷ ${a * b}`]);
      return nq(`가로 <b>${a} m</b>, 세로 <b>${b} m</b>,<br>높이 <b>${c} m</b>인 창고의<br>부피는 몇 m³?`, `가로 ${a}미터, 세로 ${b}미터, 높이 ${c}미터인 창고의 부피는 몇 세제곱미터일까요?`, big('🏠'), V, ['길이의 단위가 m면 부피는 m³예요.', '가로 × 세로 × 높이']);
    },
  },
  title: '키가 큰 상자에 더 많이 담길까?',
  story: {
    art: () => two(),
    text: `{name}, 다람이가 도토리를 담을 <em>상자 두 개</em>를 가져왔어요.`,
    sub: '작은 정육면체 모양으로 빈틈없이 채울 때 어느 쪽이 더 많이 들어갈까요?',
  },
  think: { art: () => two(), q: '상자에 담기는 크기는 <em>어느 한 길이</em>만 보고 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['가로만 긴 쪽이 커요', '길이를 모두 봐야 해요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 100, '가로 4 cm, 세로 3 cm', 46)}<rect x="240" y="160" width="320" height="240" fill="#fde68a" stroke="${INK}" stroke-width="6"/>`, '가로 4, 세로 3인 직사각형'), q: '먼저 아는 것! 이 <em>직사각형의 넓이</em>는?', choices: ['7 cm²', '12 cm²', '14 cm²'], answer: '12 cm²', hint: '1 cm² 정사각형이 몇 개 들어갈까요?', fb: '맞아요! <em>4 × 3 = 12 cm²</em>예요.' },
  predict: {
    art: () => two(),
    done: () => two('한 층 20개 × 3층 = 60개', '한 층 16개 × 4층 = 64개'),
    q: '작은 정육면체가 <em>더 많이</em> 들어가는 상자는?', picks: ['가', '나', '똑같아요'], right: '나',
    whys: ['가로가 더 기니까', '높이가 더 높으니까', '한 층의 개수와 층 수를 따져서'], go: '🧊 층층이 세어 보기',
    say: '가는 20개씩 3층 <em>60개</em>, 나는 16개씩 4층 <em>64개</em>. <em>나</em>가 더 커요!', next: '겉넓이도 구해 보기 ▶', label: '더 큰 상자 예상',
  },
  plans: {
    art: () => net94('포장지는 몇 cm² 필요할까?', INK),
    head: '상자 <em>겉면 전체의 넓이</em>를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '겉넓이 구하기',
    ask: { q: '✅ 맞게 나온 방법들의 <em>같은 점</em>은?', choices: ['여섯 면을 빠짐없이 한 번씩 더했어요', '세 길이를 곱했어요', '앞면만 구했어요'], answer: '여섯 면을 빠짐없이 한 번씩 더했어요', hint: '상자의 면은 몇 개인가요?', fb: '발견! <em>겉넓이</em>는 <em>여섯 면의 넓이의 합</em>이에요.' },
  },
  explainArt: () => cream(`${tx(400, 60, '한 층 12개 × 3층', 46)}${box(220, 390, 4, 3, 3, 60)}${tx(400, 460, '4 × 3 × 3 = 36 cm³', 44, OR)}`, '한 층에 12개씩 3층'),
  concept: i => {
    const head = t => tx(400, 60, t, 44);
    if (i === 0) return net94('겉넓이 = 여섯 면의 합');
    if (i === 1) return calc('겉넓이 구하기', '합동인 면이 2개씩', '(㉠ + ㉡ + ㉢) × 2', '정육면체는 한 면 × 6', INK);
    if (i === 2) return cream(`${head('1 cm³ (일 세제곱센티미터)')}${box(310, 330, 1, 1, 1, 140, false)}${tx(400, 420, '모서리 1 cm인 정육면체', 40)}`, '1 세제곱센티미터');
    if (i === 3) return blue(`${head('직육면체의 부피')}${box(220, 340, 5, 3, 3, 55)}${tx(400, 440, '가로 × 세로 × 높이', 46, OR)}`, '직육면체의 부피');
    if (i === 4) return cream(`${head('정육면체의 부피')}${box(290, 360, 3, 3, 3, 60)}${tx(400, 450, '모서리 × 모서리 × 모서리', 42, OR)}`, '정육면체의 부피');
    if (i === 5) return blue(`${head('1 m³ (일 세제곱미터)')}${tx(400, 180, '모서리 1 m인 정육면체', 44)}${tx(400, 290, '100 × 100 × 100', 56)}${tx(400, 400, '= 1000000 cm³', 56, OR)}`, '1 세제곱미터');
    return cream(`${head('겉넓이와 부피')}${tx(400, 190, '겉넓이: 겉을 덮는 넓이 (cm²)', 40, BL)}${tx(400, 320, '부피: 속을 채우는 크기 (cm³)', 40, OR)}`, '겉넓이와 부피의 차이');
  },
  cards: [
    { t: '직육면체의 <em>겉넓이</em>는 여섯 면의 넓이의 합이에요.' },
    { t: '마주 보는 면은 합동이니, 서로 다른 세 면의 합에 <em>2를 곱해요</em>.' },
    { t: '한 모서리가 1 cm인 정육면체의 부피가 <em>1 cm³</em>예요.', say: '한 모서리가 일 센티미터인 정육면체의 부피가 일 세제곱센티미터예요.' },
    { t: '직육면체의 부피 = <em>가로 × 세로 × 높이</em>예요.' },
    { t: '정육면체의 부피 = <em>한 모서리를 세 번 곱한 것</em>이에요.' },
    { t: '큰 부피는 <em>1 m³</em>를 써요. <em>1 m³ = 1000000 cm³</em>예요.', say: '큰 부피는 일 세제곱미터를 써요. 일 세제곱미터는 백만 세제곱센티미터예요.' },
    { t: '<em>겉넓이</em>는 겉을 덮는 넓이, <em>부피</em>는 속을 채우는 크기예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => two('60개', '64개'), q: '다람이에게 <em>부피 구하는 법</em>을 알려 줄래?', sub: '“층”이라는 말도 써 봐요.', picks: ['한 층의 개수에 층 수를 곱해', '겉면의 넓이를 모두 더해', '아직 잘 모르겠어요'] },
  wonder: ['상자가 아닌 물건의 부피는 어떻게 잴까?', '1 m³에는 무엇이 얼마나 들어갈까?', '겉넓이가 같으면 부피도 같을까?', '지금은 없어요'],
  names: { count: '직사각형의 넓이 (앞에서 배운 것)', same: '맞게 나온 방법들의 같은 점' },
  tips: ['각설탕이나 블록을 층층이 쌓아 세어 보기', '선물 상자의 여섯 면을 손으로 짚어 보기', '줄자로 1 m³ 크기를 바닥에 그려 보기'],
  notes: ['상자와 도토리는 지어낸 예시예요. 그림의 길이 단위는 cm예요.', '교육과정: 6학년 1학기 「직육면체의 겉넓이와 부피」.'],
});

})();
