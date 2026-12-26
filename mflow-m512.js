/* 5-1 2단원 「약수와 배수」
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: 약수 → 배수와 약수·배수 관계 → 공약수·최대공약수 → 공배수·최소공배수). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx, acorn } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534';

const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a * b / gcd(a, b);
const wa = n => `${n}${'013678'.includes(String(n).slice(-1)) ? '과' : '와'}`;
const divs = n => Array.from({ length: n }, (_, i) => i + 1).filter(k => n % k === 0);

/* 도토리 12개 / 접시에 담기 */
const dozen = (y = 170) => Array.from({ length: 12 }, (_, i) => acorn(175 + (i % 6) * 90, y + Math.floor(i / 6) * 100, .9)).join('');
const plates = (n, per, left = 0) => {
  const gap = 760 / n, cols = per === 6 ? 3 : per === 4 ? 2 : per, rows = Math.ceil(per / cols);
  let s = '';
  for (let k = 0; k < n; k++) {
    const cx = 400 + (k - (n - 1) / 2) * gap;
    s += `<ellipse cx="${cx}" cy="220" rx="${Math.min(gap / 2 - 8, 140)}" ry="${rows > 1 ? 92 : 62}" fill="#fff" stroke="#8aa8c4" stroke-width="6"/>`;
    for (let i = 0; i < per; i++) s += acorn(cx + (i % cols - (cols - 1) / 2) * 50, 220 + (Math.floor(i / cols) - (rows - 1) / 2) * 62, .66);
  }
  if (left) s += Array.from({ length: left }, (_, i) => acorn(360 + i * 80, 372, .66)).join('');
  return s;
};
const share = n => { const q = Math.floor(12 / n), r = 12 % n; return cream(`${tx(400, 76, `12 ÷ ${n} = ${q}${r ? ` … ${r}` : ''}`, 64, r ? '#c22a30' : BL)}${plates(n, q, r)}${tx(400, 462, r ? `${r}개가 남아요` : `접시마다 ${q}개, 남는 것 없음`, 44)}`, `도토리 12개를 접시 ${n}개에 담기`); };

const PLA = Object.fromEntries([2, 3, 4, 5].map(n => { const r = 12 % n; return ['p' + n, { btn: `🍽️ 접시 ${n}개`, name: `접시 ${n}개`, ok: !r, result: r ? `${r}개 남아요` : `${12 / n}개씩`, note: r ? `12 ÷ ${n} = ${Math.floor(12 / n)} … ${r}` : `12 ÷ ${n} = ${12 / n}`, art: () => share(n) }]; }));

/* 두 수의 약수 겹쳐 보기 */
const venn = () => blue(`<ellipse cx="300" cy="270" rx="230" ry="170" fill="#fde68a" fill-opacity=".55" stroke="#b7821a" stroke-width="6"/><ellipse cx="500" cy="270" rx="230" ry="170" fill="#bfdbfe" fill-opacity=".55" stroke="#1d4f91" stroke-width="6"/>
  ${tx(200, 66, '12의 약수', 46, OR)}${tx(600, 66, '18의 약수', 46, BL)}${tx(150, 250, '4', 56)}${tx(150, 340, '12', 56)}${tx(650, 250, '9', 56)}${tx(650, 340, '18', 56)}
  ${tx(365, 250, '1', 56)}${tx(435, 250, '2', 56)}${tx(365, 340, '3', 56)}${tx(435, 340, '6', 56)}${tx(400, 484, '겹친 곳이 공약수', 40, GR)}`, '12와 18의 약수를 겹쳐 본 그림');

const jumps = () => cream(`${tx(400, 90, '3의 배수', 54, OR)}<path d="M50 340 H750" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${80 + k * 160}" cy="340" r="11" fill="${INK}"/>${tx(80 + k * 160, 410, String(k * 3), 48)}`).join('')}${[0, 1, 2, 3].map(k => `<path d="M${86 + k * 160} 325 Q${160 + k * 160} 180 ${234 + k * 160} 325 m-30 -12 l30 12 l2 -32" fill="none" stroke="#f76b15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${tx(160 + k * 160, 215, '+3', 38, OR)}`).join('')}`, '3씩 뛰어 세기');

room({
  css: '.m5num{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;max-width:440px;margin:0 auto}.m5num button{min-height:48px;border:3px solid #9cc8ea;border-radius:12px;background:#fff;font-size:26px;font-family:inherit;color:#1d4f91;padding:0;min-width:0}.m5num button.y{background:#bbf7d0;border-color:#16a34a}.m5num button.n{background:#fee2e2;border-color:#ef4444}',
  unit: {
    id: 'm512', g: 5, s: 1, name: '약수와 배수', icon: '🍪',
    concept: '어떤 수를 나누어떨어지게 하는 수는 약수, 몇 배한 수는 배수예요. 두 수의 공약수 중 가장 큰 것이 최대공약수, 공배수 중 가장 작은 것이 최소공배수예요.',
    explore() {
      const got = new Set();
      const el = h(`<div style="width:100%;max-width:460px;margin:auto;text-align:center"><div class="m5num">${Array.from({ length: 12 }, (_, i) => `<button data-n="${i + 1}">${i + 1}</button>`).join('')}</div>
        <div class="m5eq" style="font-size:clamp(20px,3vmin,30px);min-height:1.6em;line-height:1.6">수를 눌러 나눠 봐요</div><div class="m5y" style="font-size:clamp(18px,2.6vmin,26px);color:#166534;min-height:1.5em"></div><div class="m5n" style="font-size:clamp(18px,2.6vmin,26px);color:#b91c1c;min-height:1.5em"></div></div>`);
      const no = new Set(), list = s => [...s].sort((a, b) => a - b).join(', ');
      $$('button', el).forEach(b => b.onclick = () => {
        const n = +b.dataset.n, q = Math.floor(12 / n), r = 12 % n;
        $('.m5eq', el).textContent = `12 ÷ ${n} = ${q}${r ? ` … ${r}` : ''}`; SFX.tap();
        (r ? no : got).add(n); b.classList.add(r ? 'n' : 'y');
        $('.m5y', el).textContent = got.size ? `남김없이: ${list(got)}` : ''; $('.m5n', el).textContent = no.size ? `남아요: ${list(no)}` : '';
      });
      return {
        prompt: '도토리 <b>12개</b>를 남김없이<br>나눌 수 있는 <b>접시 수</b>를<br>모두 찾아요.', say: '도토리 열두 개를 남김없이 나눌 수 있는 접시 수를 모두 찾아요.', visual: el, kind: 'check', checkLabel: '다 찾았어요 ✔', check: () => got.size === 6,
        hints: ['1부터 차례로 눌러 봐요.', '접시 1개에 모두 담는 것도 남김없는 거예요.', '곱해서 12가 되는 두 수를 짝지어 봐요.'],
        wrong: () => '아직 남김없이 나눠지는 수가 더 있어요.',
      };
    },
    explain: { q: '약수는 <b>어떤</b> 수일까?', c: [
      { t: '나누었을 때 남는 것이 없게 하는 수', ok: true, fb: '맞아요! 12 ÷ 3 = 4처럼 남는 것이 없으면 3은 12의 약수예요.' },
      { t: '12보다 큰 수', ok: false, fb: '12의 약수는 12보다 클 수 없어요.' },
      { t: '짝수만 되는 수', ok: false, fb: '3처럼 홀수도 12의 약수예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const N = pick([12, 18, 20, 24, 28, 30, 36]), bad = pick(Array.from({ length: 10 }, (_, k) => k + 3).filter(k => N % k !== 0));
        return { prompt: `<b>${N}</b>의 약수가 <b>아닌</b> 것은?`, visual: '<div class="mbig">🔍</div>', kind: 'choice', choices: [bad, ...shuffle(divs(N).filter(k => k > 1)).slice(0, 3)], answer: bad, hints: [`${N}${josa(N, '을', '를')} 그 수로 나눠 봐요.`, '남는 것이 있으면 약수가 아니에요.'] };
      }
      if (t === 1) {
        const a = rand(3, 12), k = rand(3, 8);
        return { prompt: `<b>${a}</b>의 배수를<br>작은 수부터 쓸 때<br><b>${k}번째</b> 수는?`, visual: '<div class="mbig">🐾</div>', kind: 'num', answer: a * k, hints: [`첫 번째는 ${a}, 두 번째는 ${a * 2}${josa(a * 2, '이에요', '예요')}.`, `${a}의 ${k}배예요.`], wrong: v => +v === a + k ? '더하지 말고 몇 배인지 생각해요.' : null };
      }
      if (t === 2) {
        const a = rand(3, 9), k = rand(3, 8), ok = `${a}, ${a * k}`, no = [];
        while (no.length < 2) { const x = rand(3, 9), y = x * rand(2, 6) + rand(1, x - 1), s = `${x}, ${y}`; if (!no.includes(s)) no.push(s); }
        return { prompt: '두 수가<br><b>약수와 배수</b> 관계인 것은?', visual: '<div class="mbig">🤝</div>', kind: 'choice', choices: [ok, ...no], answer: ok, hints: ['큰 수를 작은 수로 나눠 봐요.', '나누어떨어지면 약수와 배수 관계예요.'] };
      }
      const g = rand(2, 6), [m, n] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), a = g * m, b = g * n;
      if (t === 3) return { prompt: `<b>${a}</b>${wa(a).slice(-1)} <b>${b}</b>의<br><b>최대공약수</b>는?`, say: `${wa(a)} ${b}의 최대공약수를 구해요.`, visual: '<div class="mbig">✂️</div>', kind: 'num', answer: g, hints: ['두 수의 약수를 각각 써 봐요.', '공통인 것 중 가장 큰 수를 찾아요.'], wrong: v => +v === g * m * n ? '그건 최소공배수예요. 약수에서 찾아요.' : a % +v === 0 && b % +v === 0 ? '공약수이지만 더 큰 것이 있어요.' : null };
      if (t === 4) return { prompt: `<b>${a}</b>${wa(a).slice(-1)} <b>${b}</b>의<br><b>최소공배수</b>는?`, say: `${wa(a)} ${b}의 최소공배수를 구해요.`, visual: '<div class="mbig">🔁</div>', kind: 'num', answer: g * m * n, hints: ['두 수의 배수를 차례로 써 봐요.', '처음으로 겹치는 수를 찾아요.'], wrong: v => +v === g ? '그건 최대공약수예요. 배수에서 찾아요.' : +v === a * b ? '공배수이지만 더 작은 것이 있어요.' : null };
      if (rand(0, 1)) return { prompt: `사탕 <b>${a}개</b>와 젤리 <b>${b}개</b>를<br>남김없이 똑같이 나눠 담아요.<br>봉지는 <b>최대</b> 몇 개?`, visual: '<div class="mbig">🍬</div>', kind: 'num', answer: g, hints: ['봉지 수는 두 수를 모두 나누어떨어지게 해야 해요.', '최대공약수를 생각해요.'] };
      return { prompt: `빨간 등은 <b>${a}초</b>마다,<br>파란 등은 <b>${b}초</b>마다 켜져요.<br>함께 켜진 뒤 몇 초 뒤에<br>다시 함께 켜질까?`, visual: '<div class="mbig">🏮</div>', kind: 'num', answer: g * m * n, hints: ['각 등이 켜지는 때를 차례로 써 봐요.', '처음 겹치는 때를 찾아요.'] };
    },
  },
  title: '남김없이 똑같이 나눌 수 있을까?',
  story: {
    art: () => cream(`${dozen(200)}${tx(400, 90, '도토리 12개', 54)}${tx(400, 450, '남김없이 똑같이!', 48, OR)}`, '도토리 열두 개'),
    text: '{name}, 다람이가 도토리 <em>12개</em>를 접시에 똑같이 나눠 담으려고 해요.',
    sub: '하나도 남기고 싶지 않대요.',
  },
  think: { art: () => cream(dozen(200), '도토리 열두 개'), q: '남김없이 똑같이 담을 수 있는 <em>접시 수</em>는 몇 가지나 될까?', sub: '맞고 틀린 것은 없어요.', picks: ['한 가지뿐이에요', '여러 가지예요', '몇 개든 다 돼요', '잘 모르겠어요'] },
  know: { art: () => blue(`${dozen(80)}${[0, 1, 2].map(k => `<ellipse cx="${147 + k * 253}" cy="370" rx="112" ry="70" fill="#fff" stroke="#8aa8c4" stroke-width="6"/>`).join('')}`, '도토리 12개와 빈 접시 3개'), q: '먼저 아는 것! <em>12 ÷ 3</em>은?', choices: ['3', '4', '9'], answer: '4', hint: '접시 3개에 하나씩 돌아가며 담아 봐요.', fb: '맞아요! <em>12 ÷ 3 = 4</em>예요.' },
  predict: {
    art: () => cream(`${dozen(200)}${tx(400, 90, '도토리 12개', 54)}`, '도토리 열두 개'),
    done: () => share(5),
    q: '남김없이 똑같이 담을 수 <em>없는</em> 접시 수는?', picks: ['3개', '4개', '5개'], right: '5개',
    whys: ['나눠 보면 남을 것 같아서', '곱셈구구에 그런 곱이 없어서', '홀수라서'], go: '🍽️ 다섯 접시에 담아 보기',
    say: '5접시에 2개씩 담으면 <em>2개가 남아요</em>.', next: '다른 접시 수도 해 보기 ▶', label: '못 나누는 접시 수 예상',
  },
  plans: {
    art: () => cream(dozen(200), '도토리 열두 개'),
    head: '접시 수를 <em>바꿔 가며</em> 12개를 담아 봐요.', items: PLA, label: '12개 나눠 담기',
    ask: { q: '✅ 남김없이 담긴 접시 수의 <em>같은 점</em>은?', choices: ['12를 나누면 남는 것이 없어요', '모두 짝수예요', '모두 4보다 커요'], answer: '12를 나누면 남는 것이 없어요', hint: '나눗셈식의 나머지를 견줘 봐요.', fb: '발견! 12를 <em>나누어떨어지게</em> 하는 수를 12의 <em>약수</em>라고 해요.' },
  },
  explainArt: () => blue(`${tx(400, 90, '12의 약수', 56)}${[1, 2, 3, 4, 6, 12].map((v, k) => `<rect x="${55 + k * 118}" y="200" width="100" height="100" rx="20" fill="#fff" stroke="#16a34a" stroke-width="6"/>${tx(105 + k * 118, 270, String(v), 52, INK, 'middle', false)}`).join('')}${tx(400, 420, '나누면 남는 것이 없어요', 46, GR)}`, '12의 약수 여섯 개'),
  concept: i => {
    if (i === 0) return blue(`${tx(400, 80, '12의 약수', 56)}${tx(400, 190, '1, 2, 3, 4, 6, 12', 68, BL)}${tx(400, 310, '12 ÷ 4 = 3', 60)}${tx(400, 420, '남는 것이 없으면 약수', 46, GR)}`, '12의 약수');
    if (i === 1) return jumps();
    if (i === 2) return cream(`${tx(400, 130, '3 × 4 = 12', 96)}<rect x="70" y="200" width="660" height="100" rx="26" fill="#fde68a"/>${tx(400, 268, '12는 3과 4의 배수', 52, OR)}<rect x="70" y="340" width="660" height="100" rx="26" fill="#bfdbfe"/>${tx(400, 408, '3과 4는 12의 약수', 52, BL)}`, '곱셈식으로 보는 약수와 배수');
    if (i === 3) return venn();
    if (i === 4) return cream(`${tx(400, 66, '12와 18의 최대공약수', 46)}${tx(160, 170, '2 )', 58, OR)}${tx(360, 170, '12', 58)}${tx(520, 170, '18', 58)}<path d="M250 195 H600" stroke="${INK}" stroke-width="5"/>${tx(160, 270, '3 )', 58, OR)}${tx(360, 270, '6', 58)}${tx(520, 270, '9', 58)}<path d="M250 295 H600" stroke="${INK}" stroke-width="5"/>${tx(360, 370, '2', 58)}${tx(520, 370, '3', 58)}${tx(400, 458, '2 × 3 = 6', 62, BL)}`, '공약수로 나누어 최대공약수 구하기');
    if (i === 5) return blue(`${tx(400, 80, '4의 배수', 48, OR)}${tx(400, 160, '4, 8, 12, 16, 20, 24, …', 46)}${tx(400, 260, '6의 배수', 48, BL)}${tx(400, 340, '6, 12, 18, 24, …', 46)}${tx(400, 450, '공배수: 12, 24, …', 54, GR)}`, '4와 6의 공배수');
    return cream(`${tx(400, 90, '4 = 2 × 2', 62, OR)}${tx(400, 185, '6 = 2 × 3', 62, BL)}<path d="M150 230 H650" stroke="#e7cfa4" stroke-width="6"/>${tx(400, 320, '2 × 2 × 3 = 12', 66)}${tx(400, 430, '최소공배수 12', 54, GR)}`, '4와 6의 최소공배수');
  },
  cards: [
    { t: '어떤 수를 <em>나누어떨어지게</em> 하는 수를 <em>약수</em>라고 해요.' },
    { t: '어떤 수를 1배, 2배, 3배 … 한 수를 <em>배수</em>라고 해요.' },
    { t: '<em>3 × 4 = 12</em>이면 12는 3과 4의 배수, 3과 4는 12의 약수예요.', say: '삼 곱하기 사는 십이니까, 십이는 삼과 사의 배수이고 삼과 사는 십이의 약수예요.' },
    { t: '두 수에 공통인 약수를 <em>공약수</em>라고 해요.' },
    { t: '공약수 중 가장 큰 수가 <em>최대공약수</em>예요. 공약수는 최대공약수의 약수예요.' },
    { t: '두 수에 공통인 배수를 <em>공배수</em>라고 해요.' },
    { t: '공배수 중 가장 작은 수가 <em>최소공배수</em>예요. 공배수는 최소공배수의 배수예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => cream(plates(4, 3), '접시 4개에 담은 도토리'), q: '다람이에게 <em>약수</em>가 무엇인지 알려 줄래?', sub: '“나누면”이라는 말도 써 봐요.', picks: ['나누면 남는 것이 없게 하는 수야', '몇 배한 수야', '더 큰 수야', '아직 잘 모르겠어요'] },
  wonder: ['약수가 두 개뿐인 수도 있을까?', '100의 약수는 몇 개일까?', '달력 날짜에도 배수가 숨어 있을까?', '지금은 없어요'],
  names: { count: '12 ÷ 3 (앞에서 배운 것)', same: '남김없이 담긴 접시 수의 같은 점' },
  tips: ['과자를 접시에 남김없이 나누는 방법 모두 찾아보기', '곱셈식 하나를 보고 약수와 배수 말하기', '“언제 다시 만날까?”를 달력에서 세어 보기'],
  notes: ['도토리와 접시 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「약수와 배수」 ([6수01-04], [6수01-05]).'],
});

})();
