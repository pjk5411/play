/* 6-1 4단원 「비와 비율」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: 두 양의 크기 비교·비 → 비율 → 비율이 쓰이는 경우 → 백분율 → 백분율이 쓰이는 경우). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', SYR = '#a16207', WAT = '#dbeafe';

/* 컵 눈금 잔: 모두 n컵, 아래 k컵이 매실청 */
const glass = (x, base, n, k, label, note = '') => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${base - (i + 1) * 30}" width="170" height="30" fill="${i < k ? SYR : WAT}" stroke="#64748b" stroke-width="2.5"/>`).join('') + `<path d="M${x - 4} ${base - n * 30 - 24}V${base + 4}H${x + 174}V${base - n * 30 - 24}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + tx(x + 85, base + 40, label, 36) + (note ? tx(x + 85, base + 78, note, 32, OR) : '');
const two = (na = '', nb = '', title = '어느 잔이 더 진할까?') => cream(`${tx(400, 46, title, 40)}${glass(140, 404, 8, 2, '㉠ 청 2 · 주스 8', na)}${glass(490, 404, 10, 3, '㉡ 청 3 · 주스 10', nb)}`, '매실청과 주스의 양이 다른 두 잔');

const calc = (top, l1, l2, note, c) => blue(`${tx(400, 80, top, 46)}${tx(400, 200, l1, 54)}${tx(400, 290, l2, 54)}${tx(400, 420, note, 40, c)}`, top);
const PLA = {
  syr: { btn: '🍯 청의 양만 견주기', name: '청만', ok: false, result: '알 수 없어요', note: '주스 양이 달라요', art: () => calc('청만 보면', '㉠ 청 2컵', '㉡ 청 3컵', '주스 양이 다르면 공평하지 않아요', RED) },
  wat: { btn: '💧 물의 양만 견주기', name: '물만', ok: false, result: '㉠이라고?', note: '㉠ 물 6, ㉡ 물 7', art: () => calc('물만 보면', '㉠ 물 6컵', '㉡ 물 7컵', '물이 적다고 더 진한 것은 아니에요', RED) },
  rate: { btn: '➗ 주스에 대한 청의 비율', name: '비율', ok: true, result: '㉡', note: '0.25 < 0.3', art: () => calc('청 ÷ 주스', '㉠ 2 ÷ 8 = 0.25', '㉡ 3 ÷ 10 = 0.3', '㉡이 더 진해요', GR) },
  pct: { btn: '💯 백분율로 바꾸기', name: '백분율', ok: true, result: '㉡', note: '25% < 30%', art: () => calc('100컵이라면', '㉠ 청 25컵 → 25%', '㉡ 청 30컵 → 30%', '㉡이 더 진해요', GR) },
};

const big = e => `<div class="mbig">${e}</div>`;
const ch = (prompt, say, answer, others, hints, emoji) => ({ prompt, say, visual: big(emoji), kind: 'choice', choices: [answer, ...others], answer, hints });
const nq = (prompt, say, answer, hints, emoji, wrong) => ({ prompt, say, visual: big(emoji), kind: 'num', answer, hints, wrong });
const dec = v => String(Math.round(v * 1000) / 1000);
const gcd = (a, b) => b ? gcd(b, a % b) : a;

room({
  css: '.m614{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;max-width:300px;margin:0 auto}.m614 button{height:40px;border:3px solid #64748b;border-radius:8px;background:#fff;padding:0}.m614 button.on{background:#a16207;border-color:#713f12}',
  unit: {
    id: 'm614', g: 6, s: 1, name: '비와 비율', icon: '🥤',
    concept: '비는 두 수를 나눗셈으로 비교한 것이에요. 비율은 비교하는 양을 기준량으로 나눈 값이고, 기준량을 100으로 보면 백분율이에요.',
    explore() {
      const on = new Set();
      const el = h(`<div style="width:100%;text-align:center"><div class="m614">${Array.from({ length: 20 }, (_, i) => `<button data-i="${i}" aria-label="칸 ${i + 1}"></button>`).join('')}</div><div class="m6cnt" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6">칸을 눌러 색칠해요</div></div>`);
      const cnt = $('.m6cnt', el);
      $$('button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; SFX.tap(); if (on.has(i)) on.delete(i); else on.add(i); b.classList.toggle('on', on.has(i)); cnt.textContent = on.size ? `색칠한 칸: ${on.size}칸` : '칸을 눌러 색칠해요'; });
      return {
        prompt: '전체의<br><b>35%</b>만큼<br>색칠해 봐요.', say: '전체의 삼십오 퍼센트만큼 색칠해 봐요.', visual: el, kind: 'check', checkLabel: '다 칠했어요 ✔', check: () => on.size === 7,
        hints: ['전체는 몇 칸인지 먼저 세어요.', '35%는 100칸 중 35칸이라는 뜻이에요.', '20칸은 100칸의 5분의 1이에요.'],
        wrong: () => on.size < 7 ? '조금 더 칠해야 해요.' : '너무 많이 칠했어요.',
      };
    },
    explain: { q: '<b>2 : 3</b>과 <b>3 : 2</b>는<br>왜 다를까?', c: [
      { t: '기준이 되는 양이 서로 달라서', ok: true, fb: '맞아요! 2 : 3은 3이 기준, 3 : 2는 2가 기준이에요.' },
      { t: '두 수를 더한 값이 달라서', ok: false, fb: '더한 값은 둘 다 5예요.' },
      { t: '쓰는 숫자가 달라서', ok: false, fb: '숫자는 같지만 순서, 곧 기준이 달라요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        let a, b; do { a = rand(2, 12); b = rand(2, 12); } while (a === b);
        const [p, q, u] = pick([['사과', '배', '개'], ['남학생', '여학생', '명'], ['빨강', '파랑', '장'], ['고양이', '개', '마리']]);
        return ch(`${p} <b>${a}${u}</b>, ${q} <b>${b}${u}</b><br><b>${q}에 대한 ${p}</b>의 비는?`, `${q}에 대한 ${p}의 비는 무엇일까요?`, `${a} : ${b}`, [`${b} : ${a}`, `${a} : ${a + b}`, `${b} : ${a + b}`], ['“~에 대한”의 앞이 기준이에요.', '기준은 : 의 뒤에 써요.'], '⚖️');
      }
      if (t === 1) {
        let a, b; do { a = rand(2, 15); b = rand(2, 15); } while (a === b);
        const [txt, say] = pick([[`${a} : ${b}`, `${a} 대 ${b}`], [`${b}에 대한 ${a}의 비`, `${b}에 대한 ${a}의 비`], [`${a}의 ${b}에 대한 비`, `${a}의 ${b}에 대한 비`]]);
        const askBase = rand(0, 1);
        return nq(`<b>${txt}</b>에서<br><b>${askBase ? '기준량' : '비교하는 양'}</b>은?`, `${say}에서 ${askBase ? '기준량' : '비교하는 양'}은 얼마일까요?`, askBase ? b : a, ['기준량은 비에서 : 의 뒤에 있어요.', '“~에 대한”의 앞에 있는 수가 기준이에요.'], '🎯');
      }
      if (t === 2) {
        const b = pick([4, 5, 10, 20, 25, 50]); let a; do { a = rand(1, b - 1); } while (b > 10 && gcd(a, b) > 1 && rand(0, 1));
        const v = a / b, seen = new Set([v]), others = [];
        [b / a, a / (a + b), v * 10, v / 10, v + .1, v + .05].forEach(x => { const s = dec(x); if (others.length < 3 && !seen.has(+s) && +s > 0) { seen.add(+s); others.push(s); } });
        return ch(`<b>${a} : ${b}</b>의 비율을<br>소수로 나타내면?`, `${a} 대 ${b}의 비율을 소수로 나타내요.`, dec(v), others, ['비교하는 양 ÷ 기준량', `${a} ÷ ${b}`], '🔢');
      }
      if (t === 3) {
        const b = pick([2, 4, 5, 10, 20, 25, 50]), a = rand(1, b - 1), p = a * 100 / b, kind = rand(0, 1);
        return nq(kind ? `비율 <b>${dec(a / b)}</b>${josa(dec(a / b), '을', '를')}<br>백분율로 나타내면 몇 %?` : `<b>${b}칸</b> 중 <b>${a}칸</b>은<br>전체의 몇 %?`, kind ? `비율 ${dec(a / b)}${josa(dec(a / b), '을', '를')} 백분율로 나타내요.` : `${b}칸 중 ${a}칸은 전체의 몇 퍼센트일까요?`, p, ['기준량을 100으로 만들어요.', '비율에 100을 곱해요.'], '💯', v => +v === a ? '칸 수가 아니라 100칸일 때의 수예요.' : null);
      }
      if (t === 4) {
        if (rand(0, 1)) {
          const hr = rand(2, 5), v = pick([40, 45, 50, 60, 70, 80, 90]);
          return nq(`<b>${hr}시간</b>에 <b>${hr * v} km</b>를<br>간 자동차의 걸린 시간에<br>대한 간 거리의 비율은?`, `${hr}시간에 ${hr * v}킬로미터를 간 자동차의, 걸린 시간에 대한 간 거리의 비율은 얼마일까요?`, v, ['기준량은 걸린 시간이에요.', '거리 ÷ 시간'], '🚗');
        }
        const area = rand(2, 6), d = rand(12, 60) * 10;
        return nq(`넓이 <b>${area} km²</b>에<br><b>${area * d}명</b>이 살 때,<br><b>1 km²</b>당 인구는?`, `넓이 ${area}제곱킬로미터에 ${area * d}명이 살 때, 1제곱킬로미터당 인구는 몇 명일까요?`, d, ['넓이가 기준이에요.', '인구 ÷ 넓이'], '🏘️');
      }
      if (rand(0, 1)) {
        const price = rand(2, 20) * 1000, off = pick([10, 20, 25, 30, 40, 50]), sale = price - price * off / 100;
        return nq(`<b>${price}원</b>짜리를<br><b>${sale}원</b>에 팔면<br>할인율은 몇 %?`, `${price}원짜리를 ${sale}원에 팔면 할인율은 몇 퍼센트일까요?`, off, ['얼마를 깎았는지 먼저 구해요.', '깎은 금액 ÷ 원래 가격 × 100'], '🏷️', v => +v === 100 - off ? '판 가격의 비율이에요. 깎은 만큼을 구해요.' : null);
      }
      const n = pick([20, 25, 50]), k = rand(2, n - 3), p = k * 100 / n;
      return nq(`투표한 <b>${n}명</b> 중<br><b>${k}명</b>이 뽑은 후보의<br>득표율은 몇 %?`, `${n}명 중 ${k}명이 뽑은 후보의 득표율은 몇 퍼센트일까요?`, p, ['기준량은 투표한 사람 수예요.', '100명이라면 몇 명일지 생각해요.'], '🗳️', v => +v === k ? '100명 중 몇 명인지로 바꿔요.' : null);
    },
  },
  title: '어느 주스가 더 진할까?',
  story: {
    art: () => two(),
    text: `{name}, 다람이가 매실청으로 <em>주스 두 잔</em>을 만들었어요.`,
    sub: '㉠은 8컵 중 청이 2컵, ㉡은 10컵 중 청이 3컵이에요.',
  },
  think: { art: () => two(), q: '두 잔의 진하기는 <em>청과 물의 차이</em>만 보면 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['차이만 보면 돼요', '다른 방법이 필요해요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '2 ÷ 5', 90)}${Array.from({ length: 5 }, (_, i) => `<rect x="${110 + i * 116}" y="200" width="116" height="110" fill="${i < 2 ? '#60a5fa' : '#fff'}" stroke="#475569" stroke-width="5"/>`).join('')}`, '다섯 칸 중 두 칸'), q: '먼저 아는 것! <em>2 ÷ 5</em>를 소수로 나타내면?', choices: ['0.2', '0.4', '2.5'], answer: '0.4', hint: '2를 10분의 1 단위 20개로 바꿔 5로 나눠요.', fb: '맞아요! <em>2 ÷ 5 = 0.4</em>예요.' },
  predict: {
    art: () => two(),
    done: () => two('25%', '30%', '청이 차지하는 비율'),
    q: '어느 잔의 주스가 <em>더 진할까?</em>', picks: ['㉠', '㉡', '똑같아요'], right: '㉡',
    whys: ['물이 더 적으니까', '청이 더 많이 들어 있으니까', '전체에서 청이 차지하는 만큼을 봐서'], go: '🧮 비율로 따져 보기',
    say: '㉠은 8컵 중 2컵(25%), ㉡은 10컵 중 3컵(30%). <em>㉡이 더 진해요!</em>', next: '견주는 방법 따져 보기 ▶', label: '더 진한 잔 예상',
  },
  plans: {
    art: () => two(),
    head: '두 잔의 <em>진하기</em>를 <em>네 가지</em>로 견주어 봐요.', items: PLA, label: '진하기 견주기',
    ask: { q: '✅ 알맞은 두 방법의 <em>같은 점</em>은?', choices: ['주스 전체를 기준으로 견주었어요', '청의 컵 수만 세었어요', '청에서 물을 뺐어요'], answer: '주스 전체를 기준으로 견주었어요', hint: '무엇을 무엇으로 나눴나요?', fb: '발견! <em>기준을 같게</em> 해야 공평해요. 그 값이 <em>비율</em>이에요.' },
  },
  explainArt: () => cream(`${tx(400, 100, '2 : 3', 90)}${tx(400, 200, '3에 대한 2', 40)}${tx(400, 330, '3 : 2', 90)}${tx(400, 430, '2에 대한 3', 40)}`, '2 대 3과 3 대 2'),
  concept: i => {
    const head = t => tx(400, 60, t, 44);
    if (i === 0) return blue(`${head('비')}${tx(400, 190, '2 : 3', 90)}${tx(400, 300, '2 대 3', 40)}${tx(400, 370, '3에 대한 2의 비', 40)}${tx(400, 440, '2의 3에 대한 비', 40)}`, '2 대 3을 읽는 방법');
    if (i === 1) return cream(`${head('기준량과 비교하는 양')}${tx(400, 190, '2 : 3', 90)}${tx(250, 300, '비교하는 양 2', 36, BL)}${tx(560, 300, '기준량 3', 36, OR)}${tx(400, 420, '기준량은 : 의 뒤', 40)}`, '기준량과 비교하는 양');
    if (i === 2) return blue(`${head('비율')}${tx(400, 170, '비교하는 양 ÷ 기준량', 46)}${tx(400, 290, '3 : 10 → 0.3', 60, OR)}${tx(400, 400, '분수로는 10분의 3', 40)}`, '비율');
    if (i === 3) return cream(`${head('비율이 쓰이는 곳')}${tx(400, 170, '속력: 거리 ÷ 시간', 42)}${tx(400, 270, '인구 밀도: 인구 ÷ 넓이', 42)}${tx(400, 370, '용액의 진하기: 용질 ÷ 용액', 42)}`, '비율이 쓰이는 곳');
    if (i === 4) return blue(`${head('백분율')}${Array.from({ length: 100 }, (_, k) => `<rect x="${260 + (k % 10) * 28}" y="${90 + Math.floor(k / 10) * 28}" width="28" height="28" fill="${k < 30 ? '#f59e0b' : '#fff'}" stroke="#64748b" stroke-width="2"/>`).join('')}${tx(400, 440, '100칸 중 30칸 = 30%', 44, OR)}`, '백 칸 중 서른 칸');
    if (i === 5) return cream(`${head('백분율로 바꾸기')}${tx(400, 200, '0.35 × 100 = 35%', 56)}${tx(400, 320, '4분의 1 = 100분의 25 = 25%', 44)}`, '백분율로 바꾸기');
    return blue(`${head('할인율')}${tx(400, 180, '8000원 → 6000원', 52)}${tx(400, 290, '깎은 금액 2000원', 42)}${tx(400, 400, '2000 ÷ 8000 = 25%', 52, OR)}`, '할인율 구하기');
  },
  cards: [
    { t: '두 수를 나눗셈으로 비교할 때 <em>2 : 3</em>처럼 써요. 이것이 <em>비</em>예요.', say: '두 수를 나눗셈으로 비교할 때 이 대 삼처럼 써요. 이것이 비예요.' },
    { t: '비에서 <em>:</em> 뒤의 수가 <em>기준량</em>, 앞의 수가 <em>비교하는 양</em>이에요.', say: '비에서 뒤의 수가 기준량, 앞의 수가 비교하는 양이에요.' },
    { t: '<em>비율</em>은 비교하는 양을 기준량으로 나눈 값이에요. 분수나 소수로 써요.' },
    { t: '빠르기, 인구 밀도, 진하기는 모두 <em>비율</em>로 견주어요.' },
    { t: '<em>백분율</em>은 기준량을 100으로 본 비율이에요. 기호 <em>%</em>를 써요.' },
    { t: '비율에 <em>100</em>을 곱하면 백분율이 돼요.' },
    { t: '<em>할인율, 득표율, 진하기</em>처럼 백분율은 생활 곳곳에 쓰여요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => two('25%', '30%', '청이 차지하는 비율'), q: '다람이에게 <em>어느 잔이 진한지</em> 알려 줄래?', sub: '“비율”이라는 말도 써 봐요.', picks: ['청의 비율이 큰 ㉡이 더 진해', '청의 컵 수만 보면 돼', '아직 잘 모르겠어요'] },
  wonder: ['100%보다 큰 백분율도 있을까?', '지도의 1 : 25000은 무슨 뜻일까?', '야구의 타율도 비율일까?', '지금은 없어요'],
  names: { count: '2 ÷ 5 (앞에서 배운 것)', same: '알맞은 두 방법의 같은 점' },
  tips: ['마트에서 “몇 % 할인” 계산해 보기', '물에 주스 원액을 타며 비를 말해 보기', '“전체 중 몇 칸”을 %로 바꿔 말하기'],
  notes: ['주스 이야기는 지어낸 예시예요.', '진하기는 여기서 “주스 전체에 대한 청의 비율”로 견주었어요. 컵은 부피를 뜻해요.', '교육과정: 6학년 1학기 「비와 비율」.'],
});

})();
