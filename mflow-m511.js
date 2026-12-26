/* 5-1 1단원 「자연수의 혼합 계산」
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: +,− → ×,÷ → +,−,× → +,−,÷ → ( ) → 모두). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx, acorn } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';

/* 그림 조각 */
const row = (x, y, n, gap = 52, s = .62) => Array.from({ length: n }, (_, i) => acorn(x + i * gap, y, s)).join('');
const bag = (x, y, label = '4개') => `<g transform="translate(${x} ${y})"><path d="M-46 -62 Q0 -40 46 -62 L34 -34 C96 -4 96 96 40 108 L-40 108 C-96 96 -96 -4 -34 -34Z" fill="#e9c98a" stroke="#7a4a16" stroke-width="6" stroke-linejoin="round"/><path d="M-36 -34 H36" stroke="#b91c1c" stroke-width="10" stroke-linecap="round"/>${tx(0, 54, label, 42, INK, 'middle', false)}</g>`;
const basket = (x, y) => `<g transform="translate(${x} ${y})">${acorn(-44, -18, .72, -12)}${acorn(0, -28, .72)}${acorn(44, -18, .72, 12)}<path d="M-92 0 H92 L70 76 Q0 98 -70 76Z" fill="#c58b4c" stroke="#5b3a16" stroke-width="6" stroke-linejoin="round"/><path d="M-78 30 H78 M-72 56 H72" stroke="#8a5a26" stroke-width="5" stroke-linecap="round"/></g>`;
const given = () => `${basket(160, 250)}${bag(430, 230)}${bag(640, 230)}${tx(160, 400, '바구니 3개', 42)}${tx(535, 400, '4개씩 2봉지', 42)}`;

/* 식 한 줄: hl=[처음,끝] 칸을 한 덩어리로 칠해요 */
const expr = (tok, y, hl, size = 72, fill = '#fde68a') => {
  const w = tok.map(t => String(t).length * size * .56 + size * .55), total = w.reduce((a, b) => a + b, 0);
  let x = 400 - total / 2; const xs = w.map(v => { const l = x; x += v; return l; });
  const box = hl ? `<rect x="${xs[hl[0]]}" y="${y - size * .92}" width="${xs[hl[1]] + w[hl[1]] - xs[hl[0]]}" height="${size * 1.24}" rx="${size * .3}" fill="${fill}" stroke="${OR}" stroke-width="5"/>` : '';
  return box + tok.map((t, i) => tx(xs[i] + w[i] / 2, y, String(t), size, INK, 'middle', false)).join('');
};

const story = () => cream(`${expr([3, '+', 4, '×', 2], 130, null, 90)}
  <rect x="50" y="220" width="320" height="120" rx="30" fill="#fff" stroke="#a9713c" stroke-width="5"/>${tx(210, 273, '난 앞에서부터', 38)}${tx(210, 320, '차례로!', 38)}
  <rect x="430" y="220" width="320" height="120" rx="30" fill="#fff" stroke="#1d4f91" stroke-width="5"/>${tx(590, 273, '난 곱셈부터', 38)}${tx(590, 320, '먼저!', 38)}
  ${tx(210, 430, '너구리', 44, OR)}${tx(590, 430, '다람이', 44, BL)}`, '같은 식을 두고 순서가 다른 두 친구');

/* 3+4×2 가 11 인 모습 */
const eleven = (note) => cream(`${expr([3, '+', 4, '×', 2], 82, [2, 4], 64)}
  ${row(118, 190, 3, 60, .7)}${tx(178, 270, '바구니 3', 36)}
  ${row(340, 160, 4, 56, .7)}${row(340, 225, 4, 56, .7)}<rect x="304" y="122" width="240" height="140" rx="22" fill="none" stroke="${OR}" stroke-width="5" stroke-dasharray="14 10"/>${tx(424, 310, '4 × 2 = 8', 40, OR)}
  ${tx(660, 215, '11', 90, BL)}${tx(400, 420, note, 44)}`, '바구니 3개와 4개씩 2묶음');
const set7 = x => `${row(x, 210, 3, 56, .7)}${row(x, 290, 4, 56, .7)}<rect x="${x - 42}" y="166" width="256" height="166" rx="26" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="14 10"/>`;
const fourteen = () => cream(`${expr(['(', 3, '+', 4, ')', '×', 2], 100, [0, 4], 60)}${set7(128)}${set7(505)}${tx(400, 410, '= 7 × 2 = 14', 54, OR)}${tx(400, 468, '바구니까지 두 번 센 모습', 36)}`, '3개와 4개를 묶은 것이 두 번');

const PLA = {
  left: { btn: '➡️ 앞에서부터 차례로', name: '앞에서부터', ok: false, result: '14', note: '바구니까지 두 번 셌어요', art: fourteen },
  chunk: { btn: '🫧 곱셈 덩어리 먼저', name: '곱셈 먼저', ok: true, result: '11', note: '3 + 8 = 11', art: () => eleven('봉지의 도토리만 두 번') },
  add: { btn: '➕ 곱셈을 덧셈으로 풀기', name: '덧셈으로', ok: true, result: '11', note: '3 + 4 + 4 = 11', art: () => blue(`${expr([3, '+', 4, '+', 4], 150, [2, 4], 84)}${tx(400, 280, '= 11', 84, BL)}${tx(400, 420, '4 × 2 는 4 + 4', 48, OR)}`, '3 더하기 4 더하기 4') },
  count: { btn: '☝️ 하나씩 세어 보기', name: '하나씩 세기', ok: true, result: '11', note: '눈앞의 도토리 수', art: () => cream(`${Array.from({ length: 11 }, (_, i) => { const x = 130 + (i % 6) * 108, y = 110 + Math.floor(i / 6) * 190; return `${acorn(x, y, .9)}${tx(x, y + 100, String(i + 1), 44, i < 3 ? BL : OR)}`; }).join('')}${tx(400, 468, '파랑은 바구니, 주황은 봉지', 36)}`, '도토리를 하나씩 센 것') },
};

/* 연습 */
const wrap = s => `<span class="m5ex">${s}</span>`;
const q = (e, answer, hints, wrong) => ({ prompt: `계산해 봐요.<br><b style="white-space:nowrap">${e}</b>`, say: '계산 순서를 생각하며 계산해 봐요.', visual: '<div class="mbig">🧮</div>', kind: 'num', answer, hints, wrong });
const whenIs = (bad, msg) => v => +v === bad ? msg : null;

room({
  css: '.mw-panel .choices.mch:has(.m5ex){grid-template-columns:minmax(0,1fr)}.mw-panel .choices.mch .choice:has(.m5ex){min-height:52px;font-size:clamp(20px,2.8vmin,30px)}.m5tok{display:flex;justify-content:center;align-items:center;gap:4px;font-size:clamp(26px,4vmin,40px)}.m5tok button{min-width:46px;min-height:52px;border:3px solid #9cc8ea;border-radius:12px;background:#fff;font-size:inherit;font-family:inherit;color:#1d4f91}.m5tok span{padding:0 4px}',
  unit: {
    id: 'm511', g: 5, s: 1, name: '혼합 계산', icon: '🧮',
    concept: '덧셈·뺄셈만, 곱셈·나눗셈만 있으면 앞에서부터 해요. 섞여 있으면 ×와 ÷를 먼저, ( )가 있으면 ( ) 안을 가장 먼저 해요.',
    explore() {
      const tok = [15, '−', 3, '×', 4, '+', 6];
      const el = h(`<div style="width:100%;max-width:460px;margin:auto;text-align:center"><div class="m5tok"></div><div class="m5st" style="font-size:clamp(22px,3.4vmin,32px);line-height:1.5;color:#c2410c"></div></div>`);
      const line = $('.m5tok', el), st = $('.m5st', el);
      const draw = () => {
        line.innerHTML = tok.map((t, i) => typeof t === 'string' ? `<button data-i="${i}">${t}</button>` : `<span>${t}</span>`).join('');
        $$('button', line).forEach(b => b.onclick = () => {
          const i = +b.dataset.i, md = tok.findIndex(t => t === '×' || t === '÷'), first = md >= 0 ? md : tok.findIndex(t => t === '+' || t === '−');
          if (i !== first) { SFX.no(); toast(md >= 0 ? '아직이에요. 한 덩어리부터 찾아요' : '남은 것은 앞에서부터 해요'); return; }
          const a = tok[i - 1], o = tok[i], c = tok[i + 1], r = o === '×' ? a * c : o === '÷' ? a / c : o === '+' ? a + c : a - c;
          tok.splice(i - 1, 3, r); SFX.pop(); st.appendChild(h(`<div>${a} ${o} ${c} = ${r}</div>`)); draw();
        });
      };
      draw();
      return {
        prompt: '15개에서 3개씩 4봉지를<br>주고 6개를 주웠어요.<br>먼저 할 <b>기호</b>부터 눌러요.', say: '도토리 열다섯 개에서 세 개씩 네 봉지를 주고 여섯 개를 주웠어요. 먼저 계산할 기호부터 눌러요.', visual: el, kind: 'check', checkLabel: '다 계산했어요 ✔', check: () => tok.length === 1,
        hints: ['「3개씩 4봉지」는 어느 부분일까요?', '그 덩어리를 수 하나로 바꾼 뒤 남은 것을 봐요.', '+와 −만 남으면 앞에서부터 해요.'],
        wrong: () => '식이 수 하나가 될 때까지 기호를 눌러요.',
      };
    },
    explain: { q: '계산 순서는 <b>왜</b> 약속할까?', c: [
      { t: '같은 식은 누가 해도 같은 결과여야 해서', ok: true, fb: '맞아요! 순서가 제각각이면 같은 식에서 답이 여러 개가 돼요.' },
      { t: '곱셈이 덧셈보다 어려워서', ok: false, fb: '어렵고 쉬운 것과는 상관없어요.' },
      { t: '왼쪽에 있는 수가 더 중요해서', ok: false, fb: '수의 중요함을 정한 것이 아니에요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        if (rand(0, 1)) { const b = rand(3, 20), a = b + rand(5, 30), c = rand(2, 20); return q(`${a} − ${b} + ${c}`, a - b + c, ['+와 −만 있어요.', '앞에서부터 차례로 해요.'], a - b - c >= 0 ? whenIs(a - b - c, '뒤의 덧셈을 먼저 묶으면 안 돼요. 앞에서부터 해요.') : null); }
        const a = rand(10, 40), b = rand(5, 30), c = rand(2, a); return q(`${a} + ${b} − ${c}`, a + b - c, ['+와 −만 있어요.', '앞에서부터 차례로 해요.']);
      }
      if (t === 1) {
        const b = rand(2, 6), k = rand(2, 9), c = rand(2, 6), a = b * k * (rand(0, 1) ? c : 1);
        return q(`${a} ÷ ${b} × ${c}`, a / b * c, ['×와 ÷만 있어요.', '앞에서부터 차례로 해요.'], a % (b * c) === 0 ? whenIs(a / (b * c), '곱셈을 먼저 하지 않아요. 앞에서부터 해요.') : null);
      }
      if (t === 2) {
        const b = rand(2, 9), c = rand(2, 9), a = rand(10, 40), d = rand(2, a);
        return q(`${a} + ${b} × ${c} − ${d}`, a + b * c - d, ['어느 것이 한 덩어리일까요?', `${b} × ${c}부터 해요.`, '남은 것은 앞에서부터 해요.'], whenIs((a + b) * c - d, '×는 한 덩어리라서 먼저 해요.'));
      }
      if (t === 3) {
        const c = rand(2, 9), k = rand(2, 9), b = c * k, a = rand(k + 2, 40), d = rand(2, 20);
        return q(`${a} − ${b} ÷ ${c} + ${d}`, a - k + d, ['어느 것이 한 덩어리일까요?', `${b} ÷ ${c}부터 해요.`, '남은 것은 앞에서부터 해요.'], a > b && (a - b) % c === 0 ? whenIs((a - b) / c + d, '÷는 한 덩어리라서 먼저 해요.') : null);
      }
      if (t === 4) {
        const f = rand(0, 2);
        if (f === 0) { const b = rand(3, 12), c = rand(3, 12), a = b + c + rand(3, 30); return q(`${a} − (${b} + ${c})`, a - b - c, ['( )가 있어요.', '( ) 안을 가장 먼저 해요.'], whenIs(a - b + c, '( ) 안을 먼저 계산해요.')); }
        if (f === 1) { const a = rand(2, 9), b = rand(2, 9), c = rand(2, 9); return q(`(${a} + ${b}) × ${c}`, (a + b) * c, ['( )가 있어요.', '( ) 안을 가장 먼저 해요.'], whenIs(a + b * c, '( ) 안을 먼저 계산해요.')); }
        const a = rand(2, 6), b = rand(2, 6), k = rand(2, 9), N = (a + b) * k;
        return q(`${N} ÷ (${a} + ${b})`, k, ['( )가 있어요.', `${a} + ${b}부터 해요.`], N % a === 0 ? whenIs(N / a + b, '( ) 안을 먼저 계산해요.') : null);
      }
      const f = rand(0, 2);
      if (f === 0) {
        const M = pick([3000, 5000]), P = pick([300, 400, 500]), n = rand(2, 4), Q = pick([600, 700, 800]);
        return { prompt: `<b>${M}원</b>으로 ${P}원 사탕 ${n}개와<br>${Q}원 껌 1개를 샀어요.<br>남은 돈을 구하는 식은?`, visual: '<div class="mbig">🛒</div>', kind: 'choice', choices: [`${M} − (${P} × ${n} + ${Q})`, `${M} − ${P} × ${n} + ${Q}`, `(${M} − ${P}) × ${n} − ${Q}`], answer: `${M} − (${P} × ${n} + ${Q})`, label: wrap, hints: ['산 것의 값을 모두 한 덩어리로 생각해요.', '한 덩어리에는 ( )를 써요.'] };
      }
      if (f === 1) {
        const a = rand(3, 6), b = a + rand(1, 3), N = (a + b) * rand(2, 5);
        return { prompt: `딱지 <b>${N}장</b>을 남학생 ${a}명,<br>여학생 ${b}명이 똑같이 나눠요.<br>한 명의 몫을 구하는 식은?`, visual: '<div class="mbig">🎴</div>', kind: 'choice', choices: [`${N} ÷ (${a} + ${b})`, `${N} ÷ ${a} + ${b}`, `${N} − (${a} + ${b})`], answer: `${N} ÷ (${a} + ${b})`, label: wrap, hints: ['나눠 갖는 사람은 모두 몇 명일까요?', '그 사람 수를 ( )로 묶어요.'] };
      }
      const b = rand(2, 6), c = rand(2, 6), e = rand(2, 6), k = rand(2, 6), a = rand(k + 2, 30);
      return q(`${a} + ${b} × ${c} − ${e * k} ÷ ${e}`, a + b * c - k, ['×와 ÷ 덩어리를 먼저 찾아요.', `${b} × ${c}, ${e * k} ÷ ${e}${josa(e, '을', '를')} 먼저 해요.`, '남은 것은 앞에서부터 해요.']);
    },
  },
  title: '순서가 다르면 답도 다를까?',
  story: {
    art: story,
    text: '{name}, 다람이와 너구리가 <em>같은 식</em>을 두고 다투고 있어요.',
    sub: '계산하는 순서가 서로 달라요.',
  },
  think: { art: () => cream(expr([3, '+', 4, '×', 2], 290, null, 130), '삼 더하기 사 곱하기 이'), q: '계산하는 <em>순서</em>가 다르면 <em>결과</em>도 달라질까?', sub: '맞고 틀린 것은 없어요.', picks: ['똑같이 나올 거예요', '다르게 나올 수 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${bag(270, 230)}${bag(530, 230)}${tx(400, 430, '4개씩 2봉지', 46)}`, '4개씩 2봉지'), q: '먼저 아는 것! <em>4개씩 2봉지</em>는 몇 개?', choices: ['6개', '8개', '42개'], answer: '8개', hint: '4를 두 번 더해 봐요.', fb: '맞아요! <em>4 × 2 = 8</em>이에요.' },
  predict: {
    art: () => cream(given(), '바구니의 도토리 3개와 4개씩 든 봉지 2개'),
    done: () => eleven('모두 11개'),
    q: '이 도토리는 <em>모두</em> 몇 개일까?', picks: ['11개', '14개', '9개'], right: '11개',
    whys: ['봉지에 든 것을 먼저 세어서', '앞에서부터 계산해서', '보이는 수를 모두 더해서'], go: '🧺 봉지 풀어 보기',
    say: '두 봉지는 <em>4 × 2 = 8</em>개, 바구니 3개를 더해 <em>11개</em>예요.', next: '식을 네 가지로 계산하기 ▶', label: '도토리 수 예상',
  },
  plans: {
    art: () => cream(given(), '바구니와 봉지'),
    head: '바구니와 봉지를 나타낸 <em>3 + 4 × 2</em>를 네 가지로 계산해요.', items: PLA, label: '3 + 4 × 2 계산',
    ask: { q: '✅ <em>11</em>이 나온 방법들의 같은 점은?', choices: ['봉지의 도토리만 두 번 셌어요', '왼쪽 수부터 차례로 했어요', '바구니의 도토리를 두 번 셌어요'], answer: '봉지의 도토리만 두 번 셌어요', hint: '바구니 3개를 몇 번 셌는지 견줘 봐요.', fb: '발견! <em>4 × 2</em>는 두 봉지라는 <em>한 덩어리</em>라서 먼저 계산해요.' },
  },
  explainArt: () => eleven('3 + 8 = 11'),
  concept: i => {
    if (i === 0) return blue(`${expr([12, '−', 5, '+', 3], 130, [0, 2])}${expr([7, '+', 3], 280, [0, 2])}${tx(400, 420, '= 10', 80, BL)}`, '덧셈과 뺄셈은 앞에서부터');
    if (i === 1) return cream(`${expr([24, '÷', 4, '×', 2], 130, [0, 2])}${expr([6, '×', 2], 280, [0, 2])}${tx(400, 420, '= 12', 80, BL)}`, '곱셈과 나눗셈은 앞에서부터');
    if (i === 2) return eleven('3 + 8 = 11');
    if (i === 3) return blue(`${expr([20, '−', 12, '÷', 4], 130, [2, 4])}${expr([20, '−', 3], 280, null)}${tx(400, 420, '= 17', 80, BL)}`, '나눗셈 덩어리 먼저');
    if (i === 4) return fourteen();
    if (i === 5) return cream(`${expr([20, '−', '(2 + 3)', '×', 2], 90, [2, 2], 56)}${expr([20, '−', 5, '×', 2], 210, [2, 4], 56)}${expr([20, '−', 10], 330, [0, 2], 56)}${tx(400, 450, '= 10', 72, BL)}`, '괄호, 곱셈, 뺄셈 차례');
    return blue(`${tx(400, 80, '500원 지우개 2개', 46)}${tx(400, 140, '700원 자 1개, 낸 돈 3000원', 46)}${expr([3000, '−', '(500 × 2 + 700)'], 270, [2, 2], 56)}${tx(400, 370, '= 3000 − 1700', 56)}${tx(400, 450, '= 1300원', 64, BL)}`, '산 물건값을 한 덩어리로');
  },
  cards: [
    { t: '+, −만 있으면 <em>앞에서부터</em> 차례로 계산해요.' },
    { t: '×, ÷만 있어도 <em>앞에서부터</em> 차례로 해요.' },
    { t: '+, −와 섞여 있으면 <em>곱셈 덩어리</em>를 먼저 해요.' },
    { t: '<em>÷</em>도 ×처럼 덧셈·뺄셈보다 먼저 해요.' },
    { t: '<em>( )</em>는 「여기가 한 덩어리」라는 표시라서 가장 먼저 해요.', say: '괄호는 여기가 한 덩어리라는 표시라서 가장 먼저 해요.' },
    { t: '모두 섞이면 <em>( )</em> → <em>×, ÷</em> → <em>+, −</em> 차례예요.', say: '모두 섞이면 괄호, 곱셈과 나눗셈, 덧셈과 뺄셈 차례예요.' },
    { t: '문장을 식으로 쓸 때는 <em>한 덩어리</em>가 무엇인지 먼저 찾아요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: story, q: '너구리에게 <em>3 + 4 × 2</em> 계산하는 법을 알려 줄래?', sub: '“덩어리”나 “먼저”라는 말도 써 봐요.', picks: ['앞에서부터 차례로 하면 돼', '4 × 2가 한 덩어리라서 먼저 해', '큰 수부터 하면 돼', '아직 잘 모르겠어요'] },
  wonder: ['( ) 안에 또 ( )가 있으면?', '계산기도 순서를 알까?', '장 본 것도 식 하나로 쓸 수 있을까?', '지금은 없어요'],
  names: { count: '4개씩 2봉지 (앞에서 배운 것)', same: '11이 나온 방법의 같은 점' },
  tips: ['장 본 것을 식 하나로 써 보기 (예: 5000 − 800 × 3)', '“어느 것이 한 덩어리야?”를 먼저 물어보기', '( )를 붙였을 때와 뺐을 때 결과 견줘 보기'],
  notes: ['도토리와 가게 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「자연수의 혼합 계산」 ([6수01-01]).'],
});

})();
