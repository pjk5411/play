/* 4-2 1단원 「소수의 덧셈과 뺄셈」 — 지도서 흐름: 소수 두 자리 → 세 자리 → 1·0.1·0.01·0.001 관계 → 크기 비교 → 한 자리·두 자리 덧셈 → 뺄셈 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';
const CR = '#f59e0b', SK = '#60a5fa';
/* 천분의 몇(정수)을 소수로 */
const D = n => String(n / 1000);

/* 100칸 모눈 (세로 한 줄 = 0.1). color(i) 가 칸 색 */
const sq = (x, y, s, color) => {
  let g = `<rect x="${x}" y="${y}" width="${s * 10}" height="${s * 10}" fill="#fff"/>`;
  for (let i = 0; i < 100; i++) { const c = color(i); if (c) g += `<rect x="${x + Math.floor(i / 10) * s}" y="${y + (i % 10) * s}" width="${s}" height="${s}" fill="${c}"/>`; }
  for (let k = 0; k <= 10; k++) g += `<line x1="${x + k * s}" y1="${y}" x2="${x + k * s}" y2="${y + 10 * s}" stroke="${INK}" stroke-width="${k % 10 ? 1.5 : 3}"/><line x1="${x}" y1="${y + k * s}" x2="${x + 10 * s}" y2="${y + k * s}" stroke="${INK}" stroke-width="${k % 10 ? .8 : 3}"/>`;
  return g;
};
const upto = (n, c) => i => i < n ? c : '';
const names = () => `${tx(220, 190, '0.45 m', 76, OR)}${tx(220, 280, '다람이', 44)}${tx(580, 190, '0.5 m', 76, BL)}${tx(580, 280, '토끼', 44)}${tx(400, 410, '누가 더 멀리 뛰었을까?', 48)}`;
const twoGrids = () => `${sq(95, 80, 28, upto(45, CR))}${sq(425, 80, 28, upto(50, SK))}${tx(235, 420, '0.45 → 45칸', 40, OR)}${tx(565, 420, '0.5 → 50칸', 40, BL)}`;
const numline = () => {
  const X = v => 60 + v * 680, y = 250;
  return `<line x1="${X(0)}" y1="${y}" x2="${X(1)}" y2="${y}" stroke="${INK}" stroke-width="6"/>${Array.from({ length: 21 }, (_, k) => `<line x1="${X(k / 20)}" y1="${y - (k % 2 ? 9 : 18)}" x2="${X(k / 20)}" y2="${y + (k % 2 ? 9 : 18)}" stroke="${INK}" stroke-width="${k % 2 ? 3 : 5}"/>`).join('')}${tx(X(0), y + 70, '0', 40)}${tx(X(1), y + 70, '1', 40)}<circle cx="${X(.45)}" cy="${y}" r="16" fill="${CR}"/><circle cx="${X(.5)}" cy="${y}" r="16" fill="${SK}"/>${tx(X(.45) - 50, y - 50, '0.45', 44, OR)}${tx(X(.5) + 45, y - 50, '0.5', 44, BL)}`;
};
const place = () => {
  const cell = (x, y, t, c = '#fff', col = INK) => `<rect x="${x}" y="${y}" width="150" height="90" fill="${c}" stroke="${INK}" stroke-width="3"/>${tx(x + 75, y + 60, t, 44, col)}`;
  return `${['일의 자리', '첫째 자리', '둘째 자리'].map((t, i) => `<rect x="${175 + i * 150}" y="90" width="150" height="90" fill="#fde68a" stroke="${INK}" stroke-width="3"/>${tx(250 + i * 150, 148, t, 30)}`).join('')}${cell(175, 180, '0')}${cell(325, 180, '4', '#fed7aa')}${cell(475, 180, '5')}${cell(175, 270, '0')}${cell(325, 270, '5', '#bfdbfe')}${cell(475, 270, '0', '#fff', '#64748b')}${tx(400, 440, '첫째 자리: 4 < 5', 46, OR)}`;
};
const vert = (a, op, b, r, note) => `${tx(520, 130, a, 90, INK, 'end')}${tx(520, 245, b, 90, INK, 'end')}${tx(220, 245, op, 90)}<line x1="190" y1="280" x2="540" y2="280" stroke="${INK}" stroke-width="6"/>${tx(520, 380, r, 90, OR, 'end')}${tx(400, 455, note, 40, BL)}`;

const PLA = {
  grid: { btn: '🟦 모눈 100칸에 색칠', name: '모눈에 색칠', ok: true, result: '0.5가 더 커요', note: '45칸과 50칸', art: () => blue(twoGrids(), '모눈 두 개') },
  line: { btn: '📏 수직선에 나타내기', name: '수직선', ok: true, result: '0.5가 더 커요', note: '더 오른쪽에 있어요', art: () => blue(`${tx(400, 100, '0에서 1까지', 44)}${numline()}`, '수직선') },
  nat: { btn: '🔢 점 뒤의 수를 그대로 견주기', name: '45와 5로 견주기', ok: false, result: '0.45가 크지는 않아요', note: '4와 5는 자리가 같고, 45의 5는 둘째 자리', art: () => blue(`${tx(400, 150, '45 > 5 라서', 70)}${tx(400, 260, '0.45 > 0.5 ?', 70, RED)}${tx(400, 390, '모눈으로 보면 45칸 < 50칸', 44, BL)}`, '잘못 견주기') },
  place: { btn: '📋 자리끼리 견주기', name: '자릿값 표', ok: true, result: '0.5가 더 커요', note: '0.5 = 0.50', art: () => blue(place(), '자릿값 표') },
};

/* 연습 */
const ch = (prompt, ans, wrongs, hints, visual) => {
  const set = [ans];
  for (const w of wrongs) if (set.length < 4 && !set.includes(w) && Number(w) > 0) set.push(w);
  for (let k = 1; set.length < 4; k++) { const w = D(Math.round(Number(ans) * 1000) + k * 10); if (!set.includes(w)) set.push(w); }
  return { prompt, kind: 'choice', choices: set, answer: ans, hints, visual: visual || '<div class="mbig">🔟</div>', say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') };
};

room({
  unit: {
    id: 'm421', s: 2, name: '소수의 덧셈과 뺄셈', icon: '📏',
    concept: '1을 100칸으로 나눈 하나는 0.01이에요. 같은 자리끼리 견주고, 소수점을 맞춰 더하고 빼요.',
    explore() {
      let add = 0;
      const el = h(`<div style="width:100%;max-width:clamp(230px,32vw,330px);margin:auto;text-align:center">
        <svg viewBox="0 0 200 222" style="width:100%;max-width:190px;height:auto;display:block;margin:auto"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px">${[[10, '＋0.1'], [1, '＋0.01'], [0, '다시']].map(([k, t]) => `<button class="bigbtn alt" data-k="${k}" style="margin:0;font-size:18px;padding:6px 2px;min-width:0">${t}</button>`).join('')}</div></div>`);
      const draw = () => { $('svg', el).innerHTML = `${sq(10, 2, 18, i => i < 27 ? CR : i < 27 + add ? SK : '')}${tx(100, 215, `더한 것 ${D(add * 10)}`, 26)}`; };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { const k = +b.dataset.k; if (!k) add = 0; else if (27 + add + k > 100) { SFX.no(); return; } else add += k; SFX.tap(); draw(); });
      return {
        prompt: '<b>0.27</b>(주황)에<br><b>0.35</b>를 더 색칠해요. 합은?', visual: el, kind: 'choice', choices: ['0.62', '0.512', '0.52', '6.2'],
        check: v => add === 35 && v === '0.62',
        hints: ['0.35는 0.1이 3개, 0.01이 5개예요.', '먼저 ＋0.1을 3번, ＋0.01을 5번 눌러요.', '색칠한 칸을 세로줄(0.1)과 낱칸(0.01)으로 세어요.'],
        wrong: () => add !== 35 ? '먼저 0.35만큼 색칠해요.' : null,
      };
    },
    explain: { q: '0.01이 7개와 5개를 더해 <b>12개</b>가 되면 어떻게 할까?', c: [
      { t: '0.01이 10개는 0.1 한 개라서 윗자리로 올려요', ok: true, fb: '맞아요! 그래서 0.1이 6개, 0.01이 2개인 0.62예요.' },
      { t: '12를 그대로 써서 0.512라고 해요', ok: false, fb: '한 자리에는 0부터 9까지만 쓸 수 있어요.' },
      { t: '남는 2개는 버려요', ok: false, fb: '색칠한 칸은 하나도 없어지지 않아요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const n = rand(11, 99) * 10 + (rand(1, 9)); const c = n % 10, b = Math.floor(n / 10) % 10, a = Math.floor(n / 100); return ch(`<b>0.1</b>이 ${a}개, <b>0.01</b>이 ${b}개,<br><b>0.001</b>이 ${c}개인 수는?`, D(n), [D(a * 100 + c * 10 + b), D(n * 10), D(b * 100 + a * 10 + c)], ['자리를 차례로 채워 봐요.', '0.1은 첫째, 0.01은 둘째, 0.001은 셋째 자리예요.']); }
      if (t === 1) { const n = rand(2, 98) * 10 + rand(1, 9), [txt, m] = pick([['10배', 10], ['100배', 100], ['10분의 1', .1]]); const base = n * (m < 1 ? 10 : 1); return ch(`<b>${D(base)}</b>의<br><b>${txt}</b>인 수는?`, D(Math.round(base * m)), [D(base), D(Math.round(base * m * 10)), D(Math.round(base * m / 10))], ['10배는 자리가 하나 올라가요.', '10분의 1은 자리가 하나 내려가요.']); }
      if (t === 2) { const a = rand(1, 8), b = rand(1, 9), x = a * 100 + b * 10, y = (a + pick([1, 0])) * 100 + (b > 4 ? 0 : rand(b + 1, 9) * 10); const hi = Math.max(x, y), lo = Math.min(x, y); const z = hi === lo ? hi + 10 : hi; return { prompt: `더 <b>큰</b> 수는?`, say: '더 큰 수는?', visual: '<div class="mbig">⚖️</div>', kind: 'choice', choices: [D(lo), D(z)], answer: D(z), hints: ['첫째 자리부터 차례로 견줘요.', '끝에 0을 붙여 자릿수를 맞춰 봐요.'] }; }
      if (t === 3) { const a = rand(12, 89), b = pick([rand(2, 9) * 10, rand(12, 89)]), s = (a + b) * 10; return ch(`<b>${D(a * 10)} + ${D(b * 10)}</b> = ?`, D(s), [D(b % 10 ? s - 100 : (a + b / 10) * 10), D(s + 100), D(Math.abs(a - b) * 10)], ['소수점을 맞춰 세로로 써 봐요.', '같은 자리끼리 더하고 10이 되면 올려요.']); }
      if (t === 4) { const a = rand(41, 99), b = pick([rand(1, 3) * 10, rand(12, 39)]), s = (a - b) * 10; return ch(`<b>${D(a * 10)} − ${D(b * 10)}</b> = ?`, D(s), [D(b % 10 ? s + 100 : (a - b / 10) * 10), D((a + b) * 10), D(s - 10)], ['소수점을 맞춰 세로로 써 봐요.', '뺄 수 없으면 윗자리에서 10을 가져와요.']); }
      const a = rand(1, 9), b = rand(0, 9), c = rand(1, 9), n = a * 1000 + b * 100 + c * 10 + rand(1, 9), d = n % 10;
      return ch(`<b>${D(n)}</b>에서<br>숫자 <b>${d}</b>${josa(d, '이', '가')} 있는 <b>셋째 자리</b>가<br>나타내는 수는?`, D(d), [D(d * 10), D(d * 100), D(d * 1000)], ['셋째 자리 한 칸은 0.001이에요.']);
    },
  },
  title: '0.45와 0.5, 어느 것이 클까?',
  story: {
    art: () => cream(names(), '멀리뛰기 기록'),
    text: '{name}, 숲 멀리뛰기에서 다람이는 <em>0.45 m</em>, 토끼는 <em>0.5 m</em>를 뛰었어요.',
    sub: '다람이는 45가 5보다 크니까 자기가 이겼대요. 맞을까요?',
  },
  think: { art: () => cream(names(), '멀리뛰기 기록'), q: '<em>0.45와 0.5</em>를 <em>어떻게</em> 견줄 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['점 뒤의 수를 견줘요', '그림으로 색칠해 봐요', '자로 재 봐요', '잘 모르겠어요'] },
  know: { art: () => blue(`${sq(260, 90, 28, upto(40, CR))}${tx(400, 440, '세로 한 줄은 0.1', 44)}`, '세로 네 줄을 색칠한 모눈'), q: '먼저 아는 것! 색칠한 부분은 <em>얼마</em>?', choices: ['0.4', '4', '0.04'], answer: '0.4', hint: '0.1이 몇 줄인지 세어요.', fb: '맞아요! <em>0.1</em>이 4개라서 0.4예요.' },
  predict: {
    art: () => cream(names(), '멀리뛰기 기록'),
    done: () => cream(twoGrids(), '모눈에 색칠한 두 기록'),
    q: '어느 수가 <em>더 클까</em>?', picks: ['0.45', '0.5', '같아요'], right: '0.5',
    whys: ['점 뒤의 수가 커서', '첫째 자리를 견줘서', '그림을 떠올려 보고'], go: '🟦 모눈에 색칠하기',
    say: '0.45는 <em>45칸</em>, 0.5는 <em>50칸</em>이에요. 그래서 <em>0.5</em>가 더 커요.', next: '여러 방법으로 확인하기 ▶', label: '소수 크기 예상',
  },
  plans: {
    art: () => blue(names(), '멀리뛰기 기록'),
    head: '<em>0.45와 0.5</em>를 <em>네 가지</em>로 견줘 봐요.', items: PLA, label: '소수 견주기',
    ask: { q: '✅ 맞은 방법들의 <em>같은 점</em>은?', choices: ['같은 크기의 칸이나 자리끼리 견줬어요', '점 뒤의 숫자 개수를 세었어요', '항상 긴 수가 컸어요'], answer: '같은 크기의 칸이나 자리끼리 견줬어요', hint: '45칸과 50칸은 칸 크기가 같았어요.', fb: '발견! <em>같은 자리끼리</em> 견줘야 해요. 0.5는 0.50과 같아요.' },
  },
  explainArt: () => blue(`${sq(260, 70, 28, i => i < 27 ? CR : i < 62 ? SK : '')}${tx(400, 420, '0.27 + 0.35', 52)}${tx(400, 478, '0.1이 6개, 0.01이 2개', 40, OR)}`, '합을 색칠한 모눈'),
  concept: i => {
    if (i === 0) return blue(`${sq(260, 60, 28, upto(45, CR))}${tx(400, 400, '한 칸 = 0.01', 46, BL)}${tx(400, 462, '0.45 = 0.1이 4개, 0.01이 5개', 40, OR)}`, '0.45');
    if (i === 1) return cream(`${tx(400, 130, '0.01을 똑같이 10으로 나눈 하나', 40)}${tx(400, 240, '0.001', 110, OR)}${tx(400, 350, '2.347 → 이 점 삼사칠', 52, BL)}${tx(400, 440, '점 뒤는 숫자를 하나씩 읽어요', 40)}`, '소수 세 자리 수');
    if (i === 2) return blue(`${['1', '0.1', '0.01', '0.001'].map((v, k) => tx(110 + k * 193, 240, v, 54, k % 2 ? OR : BL)).join('')}${[0, 1, 2].map(k => `<path d="M${135 + k * 193} 180 Q${206 + k * 193} 100 ${277 + k * 193} 180" fill="none" stroke="${INK}" stroke-width="6"/>${tx(206 + k * 193, 108, '÷10', 34)}<path d="M${277 + k * 193} 290 Q${206 + k * 193} 370 ${135 + k * 193} 290" fill="none" stroke="${INK}" stroke-width="6"/>${tx(206 + k * 193, 385, '×10', 34)}`).join('')}`, '1, 0.1, 0.01, 0.001의 관계');
    if (i === 3) return cream(place(), '자리끼리 크기 비교');
    if (i === 4) return blue(vert('0.27', '+', '0.35', '0.62', '소수점을 맞추고, 10이 되면 올려요'), '소수의 덧셈');
    if (i === 5) return cream(vert('0.62', '−', '0.35', '0.27', '뺄 수 없으면 윗자리에서 10을 가져와요'), '소수의 뺄셈');
    return blue(vert('0.50', '−', '0.27', '0.23', '0.5 = 0.50, 자릿수를 0으로 맞춰요'), '자릿수가 다른 뺄셈');
  },
  cards: [
    { t: '1을 100칸으로 나눈 한 칸은 <em>0.01</em>이에요.' },
    { t: '0.01을 10으로 나눈 하나는 <em>0.001</em>이에요.' },
    { t: '10배 하면 윗자리로, <em>10분의 1</em>은 아랫자리로 가요.' },
    { t: '크기 비교는 <em>자연수, 첫째, 둘째, 셋째</em> 자리 차례로 해요.' },
    { t: '덧셈은 <em>소수점을 맞춰</em> 같은 자리끼리 더해요.' },
    { t: '뺄셈도 소수점을 맞추고, 모자라면 <em>윗자리에서</em> 가져와요.' },
    { t: '자릿수가 다르면 끝에 <em>0</em>이 있다고 생각해요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(twoGrids(), '모눈 두 개'), q: '다람이에게 <em>0.45와 0.5</em>를 견주는 법을 알려 줄래?', sub: '“자리”나 “칸”이라는 말도 써 봐요.', picks: ['같은 자리끼리 견주면 0.5가 더 커', '45가 더 크니까 0.45가 커', '숫자가 많으면 늘 커', '아직 잘 모르겠어요'] },
  wonder: ['0.001보다 작은 수도 있을까?', '소수와 분수는 어떤 사이일까?', '키나 몸무게에는 왜 소수를 쓸까?', '지금은 없어요'],
  names: { count: '0.1이 몇 개인 수 (앞에서 배운 것)', same: '맞은 비교 방법의 같은 점' },
  tips: ['집에서 키·물건 길이를 m와 cm로 함께 말해 보기', '영수증이나 우유팩에서 소수 찾아 읽기', '“어느 쪽이 더 클까?”를 먼저 묻고 까닭 듣기'],
  notes: ['멀리뛰기 기록은 지어낸 예시예요.', '교육과정: 4학년 2학기 「소수의 덧셈과 뺄셈」.'],
});

})();
