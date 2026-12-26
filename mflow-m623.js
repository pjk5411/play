/* 6-2 3단원 「소수의 나눗셈」
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: (소수)÷(소수) 세 차시 → (자연수)÷(소수) → 몫을 반올림하여 나타내기, 남는 양 구하기). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const BL = '#1d4f91', OR = '#c2410c', GR = '#166534', RED = '#c22a30';
const C = ['#fbbf24', '#f472b6', '#60a5fa', '#34d399'];

const dec = (n, p) => String(n / 10 ** p);
const bar = (x, y, w, h_, d, fill) => Array.from({ length: d }, (_, i) => `<rect x="${x + i * w / d}" y="${y}" width="${w / d}" height="${h_}" fill="${fill(i) || '#fff'}" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>`).join('');
/* n 칸(0.1 L)을 1 L 막대로 나눠 그림. color(i) 는 i번째 칸의 색 */
const liters = (n, x, y, w, h_, gap, color) => Array.from({ length: Math.ceil(n / 10) }, (_, m) => bar(x, y + m * (h_ + gap), w * Math.min(10, n - m * 10) / 10, h_, Math.min(10, n - m * 10), i => color(m * 10 + i))).join('');

const juice = () => cream(`${tx(400, 66, '주스 4.8 L', 52)}${liters(48, 100, 100, 600, 40, 12, () => '#fbbf24')}${tx(400, 420, '한 병에 0.6 L씩', 46, BL)}${tx(400, 478, '몇 병이 될까?', 36, OR)}`, '주스와 병에 담는 양');
const cut = () => cream(`${tx(400, 66, '0.1 L 칸으로 48칸', 46)}${liters(48, 100, 100, 600, 40, 12, i => C[Math.floor(i / 6) % 4])}${tx(400, 420, '48칸 ÷ 6칸 = 8', 46)}${tx(400, 478, '4.8 ÷ 0.6 = 8', 42, OR)}`, '여섯 칸씩 여덟 묶음');
const calc = (head, a, b, note, c) => blue(`${tx(400, 76, head, 46)}${tx(400, 200, a, 54)}${tx(400, 300, b, 54, c)}${tx(400, 420, note, 38, c)}`, head);
const PLA = {
  ten: { btn: '🔟 두 수를 10배', name: '10배', ok: true, result: '4.2', note: '25.2 ÷ 6', art: () => calc('똑같이 10배', '2.52 ÷ 0.6', '= 25.2 ÷ 6 = 4.2', '나누는 수가 자연수가 됐어요', GR) },
  hun: { btn: '💯 두 수를 100배', name: '100배', ok: true, result: '4.2', note: '252 ÷ 60', art: () => calc('똑같이 100배', '2.52 ÷ 0.6', '= 252 ÷ 60 = 4.2', '둘 다 자연수가 됐어요', GR) },
  frac: { btn: '🍰 분수로 바꾸기', name: '분수', ok: true, result: '4.2', note: '252 ÷ 60', art: () => calc('100분의 몇으로', '100분의 252 ÷ 100분의 60', '= 252 ÷ 60 = 4.2', '분모가 같으니 분자끼리', GR) },
  one: { btn: '☝️ 나누는 수만 10배', name: '하나만 10배', ok: false, result: '0.42', note: '10분의 1로 줄어요', art: () => calc('하나만 10배 하면', '2.52 ÷ 6', '= 0.42', '0.6이 4번쯤 들어가는데 너무 작아요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const chq = (prompt, say, ans, cands, hints, emoji) => {
  const others = [];
  cands.forEach(s => { if (others.length < 3 && s !== ans && !others.includes(s)) others.push(s); });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: shuffle([ans, ...others]), answer: ans, hints };
};

room({
  css: '.m623b{width:100%;min-height:46px;margin-top:4px;border:3px solid #92400e;border-radius:14px;background:#fffbeb;font:inherit;font-size:clamp(16px,2.2vmin,20px);color:#1d3b57}',
  unit: {
    id: 'm623', g: 6, s: 2, name: '소수의 나눗셈', icon: '🧃',
    concept: '소수의 나눗셈은 두 수를 똑같이 10배, 100배 해서 나누는 수를 자연수로 만들면 계산할 수 있어요. 몫이 끝나지 않으면 반올림해요.',
    explore() {
      let n = 0;
      const el = h(`<div style="width:100%;max-width:400px;margin:auto"><svg viewBox="0 0 400 190" style="width:100%;display:block"></svg><button class="m623b">0.5 L 병에 담기</button></div>`);
      const sv = $('svg', el), btn = $('button', el);
      const draw = () => { sv.innerHTML = liters(32, 20, 6, 360, 36, 10, i => i < n * 5 ? C[(Math.floor(i / 5) + 1) % 4] : '#fef3c7'); };
      btn.onclick = () => { if (n >= 6) { SFX.no(); toast('남은 우유로는 한 병이 안 차요'); return; } n++; SFX.tap(); draw(); };
      draw();
      return {
        prompt: '우유 <b>3.2 L</b>를<br><b>0.5 L</b> 병에<br>가득씩 담아요.', say: '우유 삼 점 이 리터를 영 점 오 리터 병에 가득 차게 담을 수 있는 만큼 담아 봐요.', visual: el, kind: 'check', checkLabel: '다 담았어요 ✔', check: () => n === 6,
        hints: ['한 병은 작은 칸 5개예요.', '5칸이 안 남을 때까지 담아요.'],
        wrong: () => '아직 한 병을 더 채울 수 있어요.',
      };
    },
    explain: { q: '나눗셈에서 두 수를<br>똑같이 <b>10배</b> 해도<br>되는 까닭은?', c: [
      { t: '몇 번 들어가는지는 똑같아서', ok: true, fb: '맞아요! 4.8 L에 0.6 L가 드는 횟수는 0.1 L 칸으로 세어도 같아요.' },
      { t: '소수점은 없어도 되는 점이라서', ok: false, fb: '소수점을 마음대로 지우면 다른 수가 돼요.' },
      { t: '10배는 1배와 같아서', ok: false, fb: '10배는 수가 커져요. 둘 다 커지니 몫이 같은 거예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const B = rand(2, 9), q = rand(3, 12); return { prompt: `<b>${dec(B * q, 1)} ÷ ${dec(B, 1)}</b>`, say: '소수 나누기 소수예요.', visual: big('🧃'), kind: 'num', answer: q, hints: ['두 수를 똑같이 10배 해요.', `${B * q} ÷ ${B}`] }; }
      if (t === 1) { let B; do { B = rand(12, 95); } while (B % 10 === 0); const q = rand(3, 9); return { prompt: `<b>${dec(B * q, 2)} ÷ ${dec(B, 2)}</b>`, say: '소수 두 자리 수끼리 나눠요.', visual: big('📏'), kind: 'num', answer: q, hints: ['두 수를 똑같이 100배 해요.', `${B * q} ÷ ${B}`] }; }
      if (t === 2) { const B = rand(2, 9); let Q; do { Q = rand(12, 78); } while (Q % 10 === 0 || (B * Q) % 10 === 0); const a = dec(B * Q, 2), b = dec(B, 1); return chq(`<b>${a} ÷ ${b}</b>`, '자릿수가 다른 소수의 나눗셈이에요.', dec(Q, 1), [String(Q), dec(Q, 2), dec(Q + 10, 1), dec(Q + 1, 1), dec(Q - 1, 1)], ['나누는 수가 자연수가 되게 두 수를 10배 해요.', `${dec(B * Q, 1)} ÷ ${B}`], '🔢'); }
      if (t === 3) { let B, q; do { B = pick([2, 4, 5, 8, 12, 15, 25, 35]); q = rand(2, 30); } while ((B * q) % 10 !== 0 || B * q > 600); const N = B * q / 10; return { prompt: `<b>${N} ÷ ${dec(B, 1)}</b>`, say: '자연수 나누기 소수예요.', visual: big('🔟'), kind: 'num', answer: q, hints: [`${N}도 똑같이 10배 해요.`, `${N * 10} ÷ ${B}`] }; }
      if (t === 4) { const B = pick([3, 6, 7, 9]); let A; do { A = rand(11, 89); } while ((A * 10) % B === 0); const v = A / B, r = Math.round(v * 10), f = Math.floor(v * 10); return chq(`<b>${dec(A, 1)} ÷ ${dec(B, 1)}</b><br>반올림하여<br>소수 첫째 자리까지`, '몫을 반올림하여 소수 첫째 자리까지 나타내요.', (r / 10).toFixed(1), [(f / 10).toFixed(1), ((r + 1) / 10).toFixed(1), ((r - 1) / 10).toFixed(1), (r / 100).toFixed(2), ((r + 2) / 10).toFixed(1)], ['몫을 소수 둘째 자리까지 구해요.', '둘째 자리가 5 이상이면 올리고, 아니면 버려요.'], '🎯'); }
      const B = pick([2, 3, 4, 5]); let A; do { A = rand(B * 12, B * 80); } while (A % (B * 10) === 0 || A % 10 === 0); const q = Math.floor(A / (B * 10)), rem = A - q * B * 10;
      return chq(`물 <b>${dec(A, 1)} L</b>를<br><b>${B} L</b>씩 담고<br>남는 물은?`, `물 ${dec(A, 1)} 리터를 ${B} 리터씩 가득 담으면 남는 물은 몇 리터일까요?`, `${dec(rem, 1)} L`, [`${rem} L`, `${dec(rem, 2)} L`, `${q} L`, `${dec(rem + 10, 1)} L`, `${dec(rem + 1, 1)} L`], ['몇 통까지 가득 채울 수 있는지 먼저 구해요.', `${dec(A, 1)}에서 ${B} × (통의 수)를 빼요.`], '🪣');
    },
  },
  title: '소수로 나누면 몇 번 들어갈까?',
  story: {
    art: juice,
    text: `{name}, 다람이가 <em>주스 4.8 L</em>를 병에 나눠 담아요.`,
    sub: '한 병에는 0.6 L씩 들어가요.',
  },
  think: { art: juice, q: '<em>소수</em>로도 나눌 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['나눌 수 있어요', '소수로는 못 나눠요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 80, '48개를 6개씩', 50)}${Array.from({ length: 48 }, (_, i) => `<circle cx="${136 + (i % 12) * 48}" cy="${170 + Math.floor(i / 12) * 60}" r="18" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/>`).join('')}`, '동그라미 마흔여덟 개'), q: '먼저 아는 것! <em>48 ÷ 6</em>은 얼마일까?', choices: ['8', '6', '42'], answer: '8', hint: '6개씩 묶으면 몇 묶음인지 세요.', fb: '맞아요! 6개씩 <em>8묶음</em>이에요.' },
  predict: {
    art: juice,
    done: cut,
    q: '병은 <em>몇 개</em> 필요할까?', picks: ['8개', '0.8개', '80개'], right: '8개',
    whys: ['0.1 L 칸으로 세면 48칸과 6칸이니까', '소수가 있으니 답도 소수니까', '10배씩 했으니 답도 10배니까'], go: '✂️ 0.6 L씩 묶어 보기',
    say: '0.1 L 칸이 <em>48칸</em>, 한 병은 <em>6칸</em>. 48 ÷ 6 = 8병이에요.', next: '자릿수가 다르면? ▶', label: '병의 수 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 110, '끈 2.52 m를', 50)}${tx(400, 190, '0.6 m씩 자르면?', 50)}${tx(400, 330, '2.52 ÷ 0.6', 80, BL)}`, '이 점 오이 나누기 영 점 육'),
    head: '<em>2.52 ÷ 0.6</em>을 <em>네 가지</em>로 계산해 봐요.', items: PLA, label: '자릿수가 다른 소수의 나눗셈',
    ask: { q: '✅ 맞게 나온 방법들의 <em>같은 점</em>은?', choices: ['두 수를 똑같이 바꿨어요', '한 수만 크게 했어요', '소수점을 모두 지웠어요'], answer: '두 수를 똑같이 바꿨어요', hint: '2.52와 0.6이 각각 어떻게 바뀌었나요?', fb: '발견! <em>두 수를 똑같이</em> 10배, 100배 하면 몫은 그대로예요.' },
  },
  explainArt: cut,
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return cut();
    if (i === 1) return blue(`${head('나누는 수를 자연수로')}${tx(400, 190, '4.8 ÷ 0.6', 58)}${tx(400, 290, '10배 ↓   10배 ↓', 40, BL)}${tx(400, 390, '48 ÷ 6 = 8', 62, OR)}`, '두 수를 열 배');
    if (i === 2) return cream(`${head('소수 두 자리끼리')}${tx(400, 200, '1.35 ÷ 0.45', 58)}${tx(400, 310, '= 135 ÷ 45', 54, BL)}${tx(400, 420, '= 3', 68, OR)}`, '두 수를 백 배');
    if (i === 3) return PLA.ten.art();
    if (i === 4) return cream(`${head('자연수 ÷ 소수')}${tx(400, 200, '9 ÷ 1.5', 58)}${tx(400, 310, '= 90 ÷ 15', 54, BL)}${tx(400, 420, '= 6', 68, OR)}`, '구 나누기 일 점 오');
    if (i === 5) return blue(`${head('끝나지 않는 몫')}${tx(400, 190, '1.6 ÷ 0.7', 58)}${tx(400, 300, '= 2.2857…', 56, BL)}${tx(400, 410, '소수 첫째 자리까지 2.3', 42, OR)}`, '몫을 반올림');
    return cream(`${head('담고 남는 양')}${liters(32, 100, 110, 600, 46, 14, k => k < 30 ? C[(Math.floor(k / 5) + 1) % 4] : '#fef3c7')}${tx(400, 410, '3.2 ÷ 0.5 → 6병', 44)}${tx(400, 472, '남는 우유 0.2 L', 40, OR)}`, '여섯 병을 담고 남은 우유');
  },
  cards: [
    { t: '두 수를 <em>똑같이 10배, 100배</em> 해도 몫은 같아요.' },
    { t: '나누는 수가 <em>자연수</em>가 되게 만들어 계산해요.' },
    { t: '자릿수가 달라도 두 수의 소수점을 <em>같은 칸</em>만큼 옮겨요.' },
    { t: '<em>자연수 ÷ 소수</em>는 자연수 뒤에 0을 붙여 함께 옮겨요.' },
    { t: '몫이 끝나지 않으면 <em>반올림</em>하여 나타낼 수 있어요.' },
    { t: '담고 <em>남는 양</em>의 소수점은 처음 양의 소수점 자리를 따라요.' },
    { t: '1보다 작은 수로 나누면 몫은 나누어지는 수보다 <em>커져요</em>.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: cut, q: '다람이에게 <em>4.8 ÷ 0.6</em>을 알려 줄래?', sub: '“10배”라는 말도 써 봐요.', picks: ['둘 다 10배 해서 48 ÷ 6을 해', '0.6만 10배 하면 돼', '아직 잘 모르겠어요'] },
  wonder: ['가게의 100 g당 가격은 어떻게 구할까?', '10 ÷ 3처럼 끝없는 수는 또 있을까?', '환율 계산에도 소수 나눗셈을 쓸까?', '지금은 없어요'],
  names: { count: '48 ÷ 6 (앞에서 배운 것)', same: '맞게 나온 방법들의 같은 점' },
  tips: ['음료를 컵에 나눠 담으며 몇 컵일지 어림하기', '영수증에서 무게와 가격 살펴보기', '계산 전에 “몇쯤 나올까?” 묻기'],
  notes: ['주스·우유 이야기는 지어낸 예시예요.', '교육과정: 6학년 2학기 「소수의 나눗셈」.'],
});

})();
