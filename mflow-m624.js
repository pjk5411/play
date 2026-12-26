/* 6-2 4단원 「비례식과 비례배분」
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: 비의 성질 → 비의 성질 이용 → 비례식 → 비례식의 성질 → 비례식 활용 → 비례배분). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const BL = '#1d4f91', OR = '#c2410c', GR = '#166534', RED = '#c22a30';
const PINK = '#f472b6', MILK = '#ffffff';
const gcd = (a, b) => b ? gcd(b, a % b) : a;

const cup = (x, y, s, fill) => `<path d="M${x} ${y}h${s}l-${s * .14} ${s * 1.2}h-${s * .72}z" fill="${fill}" stroke="#475569" stroke-width="${Math.max(3, s / 14)}" stroke-linejoin="round"/>`;
const cups = (n, x, y, s, fill, gap = 10) => Array.from({ length: n }, (_, i) => cup(x + i * (s + gap), y, s, fill)).join('');
/* 딸기청 2컵 + 우유 5컵 한 묶음 */
const batch = (y, s, x = 100) => cups(2, x, y, s, PINK) + cups(5, x + 2 * (s + 10) + 40, y, s, MILK);

const milk = () => cream(`${tx(400, 70, '맛있는 딸기우유', 50)}${tx(400, 150, '딸기청 2컵에 우유 5컵', 40, BL)}${batch(200, 62, 130)}${tx(400, 380, '우유를 15컵 넣으면', 42)}${tx(400, 450, '딸기청은 몇 컵?', 46, OR)}`, '딸기청 두 컵과 우유 다섯 컵');
const three = () => cream(`${tx(400, 66, '같은 맛 한 묶음을 3번', 44)}${[0, 1, 2].map(k => batch(100 + k * 96, 56, 150)).join('')}${tx(400, 448, '딸기청 6컵 : 우유 15컵', 44, OR)}`, '세 묶음이면 딸기청 여섯 컵, 우유 열다섯 컵');
const calc = (head, a, b, note, c) => blue(`${tx(400, 76, head, 46)}${tx(400, 200, a, 54)}${tx(400, 300, b, 50, c)}${tx(400, 420, note, 36, c)}`, head);
const PLA = {
  prop: { btn: '✖️ 비의 성질 이용', name: '비의 성질', ok: true, result: '16', note: '앞뒤에 ×4', art: () => calc('앞뒤에 같은 수를', '3 : 4 = 12 : □', '× 4 → □ = 16', '3이 12가 됐으니 4도 4배', GR) },
  rate: { btn: '📊 비율 이용', name: '비율', ok: true, result: '16', note: '4분의 3 = 16분의 12', art: () => calc('비율이 같아야', '4분의 3 = □분의 12', '□ = 16', '분자와 분모에 똑같이 4배', GR) },
  cross: { btn: '🤝 바깥과 안쪽의 곱', name: '곱', ok: true, result: '16', note: '3×□ = 4×12', art: () => calc('바깥끼리, 안쪽끼리', '3 × □ = 4 × 12', '□ = 48 ÷ 3 = 16', '비례식의 성질', GR) },
  add: { btn: '➕ 똑같이 더하기', name: '더하기', ok: false, result: '13', note: '맛이 달라져요', art: () => calc('9를 더하면', '3 : 4 = 12 : 13?', '비율이 달라요', '4분의 3과 13분의 12는 다른 비율', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const pair = (lo = 2, hi = 9) => { let a, b; do { a = rand(lo, hi); b = rand(lo, hi); } while (gcd(a, b) !== 1 || a === b); return [a, b]; };
const chq = (prompt, say, ans, cands, hints, emoji) => {
  const others = [], v = s => { const [a, b] = s.split(' : ').map(Number); return a / b; };
  cands.forEach(s => { if (others.length < 3 && !others.includes(s) && Math.abs(v(s) - v(ans)) > 1e-9) others.push(s); });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: shuffle([ans, ...others]), answer: ans, hints };
};

room({
  css: '.m624b{width:100%;min-height:46px;margin-top:4px;border:3px solid #9d174d;border-radius:14px;background:#fdf2f8;font:inherit;font-size:clamp(16px,2.2vmin,20px);color:#1d3b57}',
  unit: {
    id: 'm624', g: 6, s: 2, name: '비례식과 비례배분', icon: '🍓',
    concept: '비의 앞뒤에 0이 아닌 같은 수를 곱하거나 나누어도 비율은 같아요. 비례식에서는 바깥 두 수의 곱과 안쪽 두 수의 곱이 같고, 전체를 정해진 비로 나누는 것이 비례배분이에요.',
    explore() {
      let n = 0;
      const el = h(`<div style="width:100%;max-width:400px;margin:auto"><svg viewBox="0 0 400 190" style="width:100%;display:block"></svg><button class="m624b">3개와 4개씩 나눠 주기</button></div>`);
      const sv = $('svg', el), btn = $('button', el);
      const candy = (x, y, c) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}" stroke="#7c2d12" stroke-width="2.5"/>`;
      const draw = () => {
        const left = 21 - n * 7;
        sv.innerHTML = Array.from({ length: left }, (_, i) => candy(70 + (i % 11) * 26, 18 + Math.floor(i / 11) * 24, '#fbbf24')).join('')
          + [['동생', 3, 12, '#60a5fa'], ['나', 4, 210, '#f472b6']].map(([nm, k, x, c]) => `<rect x="${x}" y="72" width="178" height="112" rx="14" fill="#fff7ed" stroke="#7c4a12" stroke-width="3"/>${tx(x + 89, 98, nm, 20, BL)}${Array.from({ length: n * k }, (_, i) => candy(x + 22 + (i % 6) * 27, 118 + Math.floor(i / 6) * 24, c)).join('')}`).join('');
      };
      btn.onclick = () => { if (n >= 3) { SFX.no(); toast('남은 사탕이 없어요'); return; } n++; SFX.tap(); draw(); };
      draw();
      return {
        prompt: '사탕 <b>21개</b>를<br>동생과 내가<br><b>3 : 4</b>로 나눠요.', say: '사탕 스물한 개를 동생과 내가 삼 대 사로 나눠 가져 봐요.', visual: el, kind: 'check', checkLabel: '다 나눴어요 ✔', check: () => n === 3,
        hints: ['한 번에 모두 몇 개가 나가나요?', '사탕이 없어질 때까지 눌러요.'],
        wrong: () => '아직 남은 사탕이 있어요.',
      };
    },
    explain: { q: '딸기청과 우유를<br>똑같이 <b>3배</b> 하면<br>왜 맛이 같을까?', c: [
      { t: '같은 맛 묶음이 3개라서', ok: true, fb: '맞아요! 묶음 수만 늘고, 묶음 안의 섞는 비는 그대로예요.' },
      { t: '우유가 많으면 언제나 맛있어서', ok: false, fb: '우유만 늘리면 맛이 연해져요.' },
      { t: '두 수에 같은 수를 더해도 같아서', ok: false, fb: '더하면 섞는 비가 달라져요. 곱해야 해요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const [a, b] = pair(), k = rand(2, 9); return chq(`<b>${a * k} : ${b * k}</b>${josa(b * k, '을', '를')}<br>간단한<br>자연수의 비로`, '간단한 자연수의 비로 나타내요.', `${a} : ${b}`, [`${b} : ${a}`, `${a * k - b * k > 0 ? a * k - b * k : a + 1} : ${b * k}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`, `${a + 2} : ${b}`], ['두 수를 같은 수로 나눠요.', '가장 큰 공약수로 나누면 가장 간단해요.'], '✂️'); }
      if (t === 1) { const [a, b] = pair(), k = rand(2, 9); return { prompt: `<b>${a} : ${b}</b> =<br><b>${a * k} : □</b>`, say: '네모에 알맞은 수를 써요.', visual: big('✖️'), kind: 'num', digits: 3, answer: b * k, hints: ['앞의 수가 몇 배가 되었나요?', '뒤의 수에도 똑같이 곱해요.'] }; }
      if (t === 2) { const [a, b] = pair(), k = rand(2, 6); return chq(`<b>${a} : ${b}</b>${josa(b, '과', '와')}<br>비율이 같은 비는?`, '비율이 같은 비를 골라요.', `${a * k} : ${b * k}`, [`${a + k} : ${b + k}`, `${b * k} : ${a * k}`, `${a * k} : ${b * k + 1}`, `${a * k + 1} : ${b * k}`, `${a} : ${b * k}`], ['앞뒤에 같은 수를 곱한 비를 찾아요.', '비율을 분수로 나타내 견줘요.'], '🔍'); }
      if (t === 3) { const [a, b] = pair(), k = rand(2, 9), v = [a, b, a * k, b * k], p = rand(0, 3), s = v.map((x, j) => j === p ? '□' : x); return { prompt: `<b>${s[0]} : ${s[1]} = ${s[2]} : ${s[3]}</b><br>□는 얼마일까?`, say: '비례식에서 네모에 알맞은 수를 써요.', visual: big('🤝'), kind: 'num', digits: 3, answer: v[p], hints: ['바깥 두 수의 곱과 안쪽 두 수의 곱은 같아요.', '곱을 구한 뒤 남은 수로 나눠요.'] }; }
      if (t === 4) { const n = rand(2, 5), price = rand(3, 9) * 100, k = rand(3, 8); return { prompt: `연필 <b>${n}자루</b>에<br><b>${n * price}원</b>.<br>${n * k}자루는?`, say: `연필 ${n}자루에 ${n * price}원이에요. ${n * k}자루는 얼마일까요?`, visual: big('✏️'), kind: 'num', digits: 6, answer: n * price * k, hints: [`${n} : ${n * price} = ${n * k} : □`, '연필 수가 몇 배인지 먼저 구해요.'] }; }
      const [a, b] = pair(1, 7), k = rand(3, 9), big_ = Math.max(a, b);
      return { prompt: `<b>${(a + b) * k}개</b>를<br><b>${a} : ${b}</b>로 나눌 때<br>많은 쪽은 몇 개?`, say: `${(a + b) * k}개를 ${a} 대 ${b}로 나눌 때 많은 쪽은 몇 개일까요?`, visual: big('🍬'), kind: 'num', digits: 3, answer: big_ * k, hints: [`전체를 ${a} + ${b}묶음으로 생각해요.`, '한 묶음이 몇 개인지 먼저 구해요.'] };
    },
  },
  title: '양을 늘려도 똑같은 맛을 내려면?',
  story: {
    art: milk,
    text: `{name}, 다람이가 <em>딸기우유</em>를 많이 만들려고 해요.`,
    sub: '맛있는 비법은 딸기청 2컵에 우유 5컵이에요.',
  },
  think: { art: milk, q: '양을 늘려도 <em>똑같은 맛</em>을 낼 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['낼 수 있어요', '많이 만들면 달라져요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 80, '딸기청 : 우유 = 2 : 5', 48)}${batch(180, 70, 100)}`, '이 대 오'), q: '먼저 아는 것! <em>2 : 5</em>의 비율은?', choices: ['5분의 2', '2분의 5', '7분의 2'], answer: '5분의 2', hint: '기준은 비의 뒤에 있는 수예요.', fb: '맞아요! 비율은 <em>5분의 2</em>예요.' },
  predict: {
    art: milk,
    done: three,
    q: '우유 15컵에는 딸기청이 <em>몇 컵</em>일까?', picks: ['6컵', '12컵', '2컵'], right: '6컵',
    whys: ['우유가 3배면 딸기청도 3배니까', '우유가 10컵 늘었으니 10컵을 더해야 하니까', '딸기청은 처음 그대로면 되니까'], go: '🥛 묶음으로 만들어 보기',
    say: '우유 15컵은 5컵의 <em>3배</em>. 딸기청도 3배인 <em>6컵</em>이에요.', next: '다른 방법은? ▶', label: '딸기청 양 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 110, '가로와 세로가 3 : 4인 사진', 40)}${tx(400, 180, '가로를 12 cm로 키우면?', 40)}${tx(400, 330, '3 : 4 = 12 : □', 70, BL)}`, '삼 대 사는 십이 대 네모'),
    head: '<em>3 : 4 = 12 : □</em>를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '비례식 풀기',
    ask: { q: '✅ 맞게 나온 방법들의 <em>같은 점</em>은?', choices: ['두 비의 비율이 같게 했어요', '같은 수를 더했어요', '큰 수에서 작은 수를 뺐어요'], answer: '두 비의 비율이 같게 했어요', hint: '3 : 4와 12 : 16은 무엇이 같을까요?', fb: '발견! <em>비율이 같은 두 비</em>를 =로 이은 것이 비례식이에요.' },
  },
  explainArt: three,
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return three();
    if (i === 1) return blue(`${head('비의 성질')}${tx(400, 190, '2 : 5', 64)}${tx(400, 290, '앞뒤 × 3 ↓', 40, BL)}${tx(400, 390, '6 : 15', 68, OR)}`, '앞뒤에 삼을 곱하기');
    if (i === 2) return cream(`${head('간단한 자연수의 비')}${tx(400, 190, '12 : 18', 64)}${tx(400, 290, '앞뒤 ÷ 6 ↓', 40, BL)}${tx(400, 390, '2 : 3', 68, OR)}`, '앞뒤를 육으로 나누기');
    if (i === 3) return blue(`${head('비례식')}${tx(400, 230, '2 : 5 = 6 : 15', 72)}${tx(400, 350, '비율 5분의 2 = 15분의 6', 40, OR)}`, '이 대 오는 육 대 십오');
    if (i === 4) return cream(`${head('바깥 곱 = 안쪽 곱')}${tx(400, 220, '2 : 5 = 6 : 15', 68)}${tx(400, 330, '바깥 2 × 15 = 30', 44, BL)}${tx(400, 420, '안쪽 5 × 6 = 30', 44, OR)}`, '바깥 두 수의 곱과 안쪽 두 수의 곱');
    if (i === 5) return PLA.cross.art();
    return blue(`${head('비례배분')}${tx(400, 170, '사탕 21개를 3 : 4로', 46)}${tx(400, 290, '21 × 7분의 3 = 9', 52, BL)}${tx(400, 400, '21 × 7분의 4 = 12', 52, OR)}`, '스물한 개를 삼 대 사로');
  },
  cards: [
    { t: '비의 앞뒤에 0이 아닌 <em>같은 수를 곱해도</em> 비율은 같아요.' },
    { t: '같은 수로 <em>나누어</em> 간단한 자연수의 비로 나타낼 수 있어요.' },
    { t: '비율이 같은 두 비를 <em>=</em>로 이은 식이 <em>비례식</em>이에요.' },
    { t: '비례식에서 <em>바깥 두 수의 곱</em>과 <em>안쪽 두 수의 곱</em>은 같아요.' },
    { t: '비례식을 세우면 <em>모르는 양</em>을 구할 수 있어요.' },
    { t: '전체를 주어진 비로 나누는 것을 <em>비례배분</em>이라고 해요.' },
    { t: '양을 늘릴 때는 <em>더하지 말고 곱해야</em> 섞는 비가 그대로예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: three, q: '다람이에게 <em>똑같은 맛 내는 법</em>을 알려 줄래?', sub: '“몇 배”라는 말도 써 봐요.', picks: ['두 양을 같은 배수만큼 늘려', '두 양에 같은 컵 수를 더해', '아직 잘 모르겠어요'] },
  wonder: ['지도의 거리도 비례식으로 구할까?', '그림자 길이로 키 큰 나무를 잴 수 있을까?', '용돈을 정해진 비로 나눠 모을까?', '지금은 없어요'],
  names: { count: '2 : 5의 비율 (앞에서 배운 것)', same: '맞게 나온 방법들의 같은 점' },
  tips: ['음료를 만들며 “두 배로 만들려면?” 물어보기', '간식을 정해진 비로 나눠 담기', '사진을 키울 때 가로·세로 살펴보기'],
  notes: ['딸기우유 이야기는 지어낸 예시예요.', '교육과정: 6학년 2학기 「비례식과 비례배분」.'],
});

})();
