/* 5-2 4단원 「소수의 곱셈」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: (소수)×(자연수) → (자연수)×(소수) → (소수)×(소수) → 곱의 소수점 위치). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30';

/* 정수 n 을 10^p 으로 나눈 소수 글자 (끝의 0 은 지움) */
const dec = (n, p) => { let s = String(n).padStart(p + 1, '0'); if (p) s = `${s.slice(0, -p)}.${s.slice(-p)}`; return s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s; };
/* 모눈 100칸: 가로 c칸, 세로 r칸을 색칠 */
const grid = (x, y, s, c, r, one = '#fbbf24') => {
  let g = `<rect x="${x}" y="${y}" width="${s * 10}" height="${s * 10}" fill="#fff"/>`;
  if (c && r) g += `<rect x="${x}" y="${y}" width="${s * c}" height="${s * r}" fill="${one}"/>`;
  for (let k = 0; k <= 10; k++) g += `<path d="M${x + k * s} ${y}V${y + 10 * s}M${x} ${y + k * s}H${x + 10 * s}" stroke="#8aa8c4" stroke-width="${k % 10 ? 2 : 6}"/>`;
  return g;
};
const claim = () => cream(`${tx(400, 90, '0.6 × 0.8 = ?', 66)}<rect x="60" y="150" width="320" height="180" rx="30" fill="#fff" stroke="#a9713c" stroke-width="7"/><rect x="420" y="150" width="320" height="180" rx="30" fill="#fff" stroke="#1d4f91" stroke-width="7"/>${tx(220, 225, '6×8=48이니까', 36)}${tx(220, 295, '4.8 아닐까?', 44, OR)}${tx(580, 225, '1보다 작은데', 36)}${tx(580, 295, '더 작지 않을까?', 40, BL)}${tx(220, 392, '다람', 34)}${tx(580, 392, '너구리', 34)}`, '영 점 육 곱하기 영 점 팔의 답을 두고 다람이와 너구리가 다른 생각을 함');
const g68 = note => cream(`${grid(250, 30, 30, 6, 8)}${tx(400, 376, note || '48칸, 한 칸은 0.01', 42, GR)}${tx(400, 440, '0.6 × 0.8 = 0.48', 52, OR)}`, '모눈 백 칸 중 마흔여덟 칸이 색칠됨');

const PLA = {
  grid: { btn: '🟨 모눈 칠하기', name: '모눈 칠하기', ok: true, result: '0.12', note: '12칸, 한 칸은 0.01', art: () => cream(`${grid(250, 30, 30, 4, 3)}${tx(400, 376, '12칸, 한 칸은 0.01', 42, GR)}${tx(400, 440, '0.4 × 0.3 = 0.12', 52, OR)}`, '모눈 백 칸 중 열두 칸') },
  frac: { btn: '🔢 분수로 바꾸기', name: '분수로', ok: true, result: '0.12', note: '100분의 12', art: () => blue(`${tx(400, 100, '0.4 × 0.3', 60)}${tx(400, 210, '10분의 4 × 10분의 3', 48, BL)}${tx(400, 320, '= 100분의 12', 52)}${tx(400, 430, '= 0.12', 60, OR)}`, '분수로 바꾸어 계산') },
  nat: { btn: '✖️ 자연수처럼 곱하기', name: '자연수 곱', ok: true, result: '0.12', note: '4×3=12, 100분의 1배', art: () => cream(`${tx(400, 100, '4 × 3 = 12', 66)}${tx(400, 220, '0.4는 4의 10분의 1', 42)}${tx(400, 300, '0.3은 3의 10분의 1', 42)}${tx(400, 420, '12의 100분의 1 = 0.12', 48, OR)}`, '자연수의 곱을 이용') },
  one: { btn: '📍 점을 한 번만 찍기', name: '점 한 번', ok: false, result: '1.2', note: '0.4보다 커요', art: () => blue(`${tx(400, 130, '4 × 3 = 12 → 1.2', 62, RED)}${tx(400, 260, '0.4의 0.3만큼인데', 44)}${tx(400, 340, '0.4보다 커졌어요', 44, RED)}`, '소수점을 한 번만 찍은 잘못된 계산') },
};

const big = e => `<div class="mbig">${e}</div>`;
/* 정답 n/10^p, 소수점 위치가 다른 오답 */
const chd = (prompt, say, n, p, hints, emoji = '🐟') => {
  const ans = dec(n, p), others = [];
  [[n, p - 1], [n, p + 1], [n, p + 2], [n, p - 2], [n + 10, p], [n + 1, p]].forEach(([x, q]) => { if (others.length < 3 && q >= 0) { const s = dec(x, q); if (s !== ans && !others.includes(s)) others.push(s); } });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: [ans, ...others], answer: ans, hints };
};
const nz = (a, b) => { let v; do { v = rand(a, b); } while (v % 10 === 0); return v; };

room({
  css: '.m5gr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.m5gr button{min-height:40px;border:3px solid #9cc8ea;border-radius:12px;background:#fff;font-size:21px;font-family:inherit;color:#1d4f91;padding:0 10px}',
  unit: {
    id: 'm524', g: 5, s: 2, name: '소수의 곱셈', icon: '🐟',
    concept: '소수의 곱셈은 자연수처럼 곱한 뒤 소수점 위치를 맞춰요. 0.1끼리 곱하면 0.01처럼 더 작은 단위가 돼요.',
    explore() {
      let c = 0, r = 0;
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg viewBox="0 0 220 220" style="width:100%;max-width:172px;height:auto;display:block;margin:auto"></svg><div class="m5rd" style="font-size:clamp(18px,2.6vmin,24px);min-height:1.4em;line-height:1.4"></div><div class="m5gr"><button data-k="c-">가로 −</button><button data-k="c+">가로 ＋</button><button data-k="r-">세로 −</button><button data-k="r+">세로 ＋</button></div></div>`);
      const sv = $('svg', el), rd = $('.m5rd', el);
      const draw = () => { sv.innerHTML = grid(10, 10, 20, c, r); rd.textContent = `가로 ${dec(c, 1)} · 세로 ${dec(r, 1)}`; };
      $$('button', el).forEach(b => b.onclick = () => { const [k, d] = b.dataset.k; const v = d === '+' ? 1 : -1; if (k === 'c') c = Math.max(0, Math.min(10, c + v)); else r = Math.max(0, Math.min(10, r + v)); SFX.tap(); draw(); });
      draw();
      return {
        prompt: '<b>0.7의 0.5만큼</b>을<br>모눈에 직사각형으로<br>만들어 봐요.', say: '영 점 칠의 영 점 오만큼을 모눈에 직사각형으로 만들어 봐요.', visual: el, kind: 'check', checkLabel: '다 만들었어요 ✔', check: () => (c === 7 && r === 5) || (c === 5 && r === 7),
        hints: ['한 줄은 전체의 0.1이에요.', '먼저 가로를 0.7만큼 만들어요.', '그중 0.5만큼이 되게 세로를 정해요.'],
        wrong: () => !c || !r ? '가로와 세로를 모두 정해요.' : '가로와 세로가 0.7과 0.5인지 다시 봐요.',
      };
    },
    explain: { q: '0.1과 0.1을 곱하면<br>왜 0.1이 아니라<br><b>0.01</b>이 될까?', c: [
      { t: '10칸으로 나눈 것을 또 10칸으로 나눠서', ok: true, fb: '맞아요! 100칸 중 한 칸이라 0.01이에요.' },
      { t: '소수점은 늘 두 개라서', ok: false, fb: '0.1 × 3처럼 한 자리만 생기기도 해요.' },
      { t: '곱하면 늘 커져야 해서', ok: false, fb: '1보다 작은 수를 곱하면 작아져요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const p = rand(1, 2), a = nz(p === 1 ? 2 : 12, p === 1 ? 89 : 399), k = rand(2, 9);
        return chd(`<b>${dec(a, p)} × ${k}</b>`, '소수에 자연수를 곱해요.', a * k, p, [`${a} × ${k}${josa(k, '을', '를')} 먼저 계산해요.`, '곱해지는 수의 소수점 자리를 생각해요.']);
      }
      if (t === 1) {
        const p = rand(1, 2), b = nz(p === 1 ? 2 : 12, p === 1 ? 49 : 199), k = rand(3, 24);
        return chd(`<b>${k} × ${dec(b, p)}</b>`, '자연수에 소수를 곱해요.', k * b, p, [`${k} × ${b}${josa(b, '을', '를')} 먼저 계산해요.`, '곱하는 수가 1보다 작으면 결과도 작아져요.']);
      }
      if (t === 2) {
        const a = rand(2, 9), b = rand(2, 9);
        return chd(`<b>0.${a} × 0.${b}</b>`, '두 소수를 곱해요.', a * b, 2, [`0.1이 몇 개씩인지 생각해요.`, `${a} × ${b}${josa(b, '을', '를')} 한 뒤 100분의 1배를 해요.`]);
      }
      if (t === 3) {
        const a = nz(12, 59), b = rand(0, 1) ? nz(12, 39) : nz(2, 9);
        return chd(`<b>${dec(a, 1)} × ${dec(b, 1)}</b>`, '두 소수를 곱해요.', a * b, 2, [`${a} × ${b}${josa(b, '을', '를')} 먼저 계산해요.`, '소수점 아래 자리 수를 합해요.']);
      }
      if (t === 4) {
        const a = nz(12, 98), b = nz(12, 98), n = a * b, k = rand(0, 3);
        const [x, y, p] = [[dec(a, 1), String(b), 1], [dec(a, 1), dec(b, 1), 2], [String(a), dec(b, 2), 2], [dec(a, 2), dec(b, 1), 3]][k];
        return chd(`<b>${a} × ${b} = ${n}</b>${josa(n, '이에요', '예요')}.<br><b>${x} × ${y}</b>는?`, `${a} 곱하기 ${b}${josa(b, '이', '가')} ${n}일 때 ${x} 곱하기 ${y}${josa(y, '은', '는')}?`, n, p, ['소수점 아래 자리 수를 합해 봐요.', '몇 분의 1배가 됐는지 봐요.'], '📍');
      }
      const w = rand(0, 2), k = rand(3, 8);
      if (w === 0) { const a = nz(12, 45); return chd(`우유가 <b>${dec(a, 2)} L</b>씩 든<br>컵이 <b>${k}개</b>예요.<br>모두 몇 L?`, `우유가 ${dec(a, 2)} 리터씩 든 컵 ${k}개는 모두 몇 리터일까요?`, a * k, 2, ['“씩 몇 개”는 곱셈이에요.'], '🥛'); }
      if (w === 1) { const a = nz(12, 48); return chd(`리본 <b>${k} m</b>의<br><b>${dec(a, 2)}</b>만큼을 썼어요.<br>쓴 길이는 몇 m?`, `리본 ${k} 미터의 ${dec(a, 2)}만큼은 몇 미터일까요?`, k * a, 2, ['“~의 몇만큼”은 곱셈이에요.'], '🎀'); }
      const a = nz(11, 39), b = nz(11, 29);
      return chd(`가로 <b>${dec(a, 1)} m</b>, 세로 <b>${dec(b, 1)} m</b>인<br>꽃밭의 넓이는<br>몇 ㎡?`, `가로 ${dec(a, 1)} 미터, 세로 ${dec(b, 1)} 미터인 꽃밭의 넓이는 몇 제곱미터일까요?`, a * b, 2, ['직사각형의 넓이는 가로 × 세로예요.'], '🌷');
    },
  },
  title: '6×8은 48인데, 0.6×0.8은?',
  story: { art: claim, text: '{name}, 다람이와 너구리가 <em>0.6 × 0.8</em>의 답을 두고 생각이 달라요.', sub: '누구 말이 맞을까요?' },
  think: { art: claim, q: '1보다 <em>작은 두 수</em>를 곱하면 답은 어떨까?', sub: '맞고 틀린 것은 없어요.', picks: ['두 수보다 커져요', '두 수보다 작아져요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 110, '10칸 막대', 46)}${Array.from({ length: 10 }, (_, k) => `<rect x="${100 + k * 60}" y="200" width="60" height="130" fill="${k < 6 ? '#60a5fa' : '#fff'}" stroke="#475569" stroke-width="4"/>`).join('')}${tx(400, 420, '한 칸은 0.1', 46, BL)}`, '10칸 중 6칸이 색칠된 막대'), q: '먼저 아는 것! <em>0.1이 6개</em>면?', choices: ['0.06', '0.6', '6'], answer: '0.6', hint: '0.1이 10개면 1이에요.', fb: '맞아요! <em>0.1이 6개면 0.6</em>이에요.' },
  predict: {
    art: claim, done: () => g68(),
    q: '<em>0.6 × 0.8</em>은 얼마일까?', picks: ['4.8', '0.48', '0.048'], right: '0.48',
    whys: ['6×8=48이라서', '1보다 작은 수끼리 곱해서', '소수점을 두 번 옮길 것 같아서'], go: '🟨 모눈 100칸에 칠해 보기',
    say: '가로 0.6, 세로 0.8이 겹친 칸은 <em>48칸</em>! 한 칸이 0.01이라 <em>0.48</em>', next: '네 가지 방법 견주기 ▶', label: '0.6 × 0.8 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 220, '0.4 × 0.3', 92)}${tx(400, 350, '네 가지로 구해 봐요', 44, OR)}`, '영 점 사 곱하기 영 점 삼'),
    head: '<em>0.4 × 0.3</em>을 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '0.4 × 0.3 구하기',
    ask: { q: '✅ 맞게 나온 방법의 <em>같은 점</em>은?', choices: ['0.01이 12개인지를 알아냈어요', '소수점을 한 번만 찍었어요', '4와 3을 더했어요'], answer: '0.01이 12개인지를 알아냈어요', hint: '모눈 그림의 칸 하나가 얼마인지 봐요.', fb: '발견! <em>4 × 3 = 12</em>개의 <em>0.01</em>이라서 <em>0.12</em>예요.' },
  },
  explainArt: () => cream(`${grid(250, 30, 30, 1, 1, '#ea580c')}${tx(400, 390, '0.1 × 0.1', 54)}${tx(400, 460, '진한 칸은 얼마일까?', 38, OR)}`, '모눈 백 칸 중 한 칸'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return blue(`${head('소수 × 자연수')}${[0, 1, 2].map(r => Array.from({ length: 10 }, (_, k) => `<rect x="${200 + k * 40}" y="${110 + r * 70}" width="40" height="52" fill="${k < 6 ? '#60a5fa' : '#fff'}" stroke="#475569" stroke-width="3"/>`).join('')).join('')}${tx(400, 380, '0.6 × 3 → 0.1이 18개', 40)}${tx(400, 450, '= 1.8', 52, OR)}`, '영 점 육 곱하기 삼');
    if (i === 1) return cream(`${head('자연수 × 소수')}${tx(400, 190, '6 × 4 = 24', 62)}${tx(400, 300, '0.4는 4의 10분의 1', 42)}${tx(400, 400, '6 × 0.4 = 2.4', 62, OR)}`, '육 곱하기 영 점 사');
    if (i === 2) return blue(`${head('곱하면 커질까, 작아질까?')}${tx(400, 190, '6 × 0.5 = 3  (작아져요)', 44, BL)}${tx(400, 300, '6 × 1 = 6  (그대로)', 44)}${tx(400, 410, '6 × 1.5 = 9  (커져요)', 44, OR)}`, '곱하는 소수에 따라 달라지는 크기');
    if (i === 3) return cream(`${head('분수로 바꾸어 곱하기')}${tx(400, 190, '0.7 × 0.3', 58)}${tx(400, 290, '10분의 7 × 10분의 3', 46, BL)}${tx(400, 390, '= 100분의 21 = 0.21', 50, OR)}`, '영 점 칠 곱하기 영 점 삼');
    if (i === 4) return g68('소수 한 자리 × 한 자리 → 두 자리');
    if (i === 5) return blue(`${head('10배, 100배 → 점이 오른쪽')}${tx(400, 180, '3.14 × 1 = 3.14', 46)}${tx(400, 270, '3.14 × 10 = 31.4', 46, BL)}${tx(400, 360, '3.14 × 100 = 314', 46, OR)}${tx(400, 450, '0이 하나면 한 칸', 40, GR)}`, '곱하는 수가 커질 때 소수점의 위치');
    return cream(`${head('0.1배, 0.01배 → 점이 왼쪽')}${tx(400, 200, '314 × 0.1 = 31.4', 48, BL)}${tx(400, 310, '314 × 0.01 = 3.14', 48, OR)}${tx(400, 420, '자리 수만큼 왼쪽으로', 40, GR)}`, '곱하는 수가 작아질 때 소수점의 위치');
  },
  cards: [
    { t: '<em>소수 × 자연수</em>는 0.1이나 0.01이 <em>몇 개</em>인지 세어 계산해요.' },
    { t: '<em>자연수 × 소수</em>는 자연수처럼 곱한 뒤 소수점 위치를 맞춰요.' },
    { t: '1보다 <em>작은 소수</em>를 곱하면 작아지고, <em>큰 소수</em>를 곱하면 커져요.' },
    { t: '<em>소수 × 소수</em>는 분수로 바꾸어 계산할 수 있어요.' },
    { t: '자연수처럼 곱하고, 두 수의 <em>소수점 아래 자리 수를 합한 만큼</em> 점을 찍어요.' },
    { t: '곱하는 수가 <em>10배, 100배</em>면 소수점이 <em>오른쪽</em>으로 한 칸, 두 칸 옮겨가요.' },
    { t: '<em>0.1배, 0.01배</em>면 소수점이 <em>왼쪽</em>으로 한 칸, 두 칸 옮겨가요.', say: '영 점 일 배, 영 점 영 일 배면 소수점이 왼쪽으로 한 칸, 두 칸 옮겨가요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => g68(), q: '다람이에게 <em>0.6 × 0.8</em>을 구하는 법을 알려 줄래?', sub: '“0.01”이라는 말도 써 봐요.', picks: ['6×8=48, 0.01이 48개야', '6×8=48, 점은 한 번만 찍어', '아직 잘 모르겠어요'] },
  wonder: ['소수로 나누는 것도 있을까?', '키가 1.1배가 되면 얼마나 클까?', '가게의 0.5 할인은 무슨 뜻일까?', '지금은 없어요'],
  names: { count: '0.1이 6개 (앞에서 배운 것)', same: '맞게 나온 방법의 같은 점' },
  tips: ['우유 0.2 L 컵 몇 개가 1 L인지 말해 보기', '영수증에서 무게 × 값 어림해 보기', '답을 내기 전에 “커질까, 작아질까?” 먼저 말하기'],
  notes: ['다람이와 너구리의 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「소수의 곱셈」 ([6수01-13]).'],
});

})();
