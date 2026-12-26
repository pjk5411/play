/* 4-1 3단원 「곱셈과 나눗셈」 — 지도서 흐름: ×몇십 → ×몇십몇 → ÷몇십 → ÷몇십몇(몫 한 자리·두 자리) → 어림셈 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91';

/* 꽃씨 봉지: 가운데 위 (x,y) */
const bag = (x, y, s = 1, label = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 10 C-40 40-42 76-28 84 H28 C42 76 40 40 26 10Z" fill="#f4d9a0" stroke="#8a6a2e" stroke-width="4" stroke-linejoin="round"/><path d="M-26 10 L-18-6 L-6 6 L0-8 L8 6 L18-6 L26 10Z" fill="#e9c47c" stroke="#8a6a2e" stroke-width="4" stroke-linejoin="round"/><path d="M-27 12H27" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/><path d="M0 40c10 0 14 12 8 20c-4 6-12 6-16 0c-6-8-2-20 8-20Z" fill="#8a5a2b"/></g>${label ? tx(x, y + 126 * s, label, 30) : ''}`;
const bags24 = () => Array.from({ length: 24 }, (_, k) => bag(95 + (k % 8) * 87, 130 + Math.floor(k / 8) * 98, .85)).join('');
/* 넓이 모형 */
const area = () => {
  const xs = [110, 500, 640, 700], ys = [130, 340, 420];
  const cell = (i, j, t, c, fs = 40) => `<rect x="${xs[i]}" y="${ys[j]}" width="${xs[i + 1] - xs[i]}" height="${ys[j + 1] - ys[j]}" fill="${c}" stroke="${INK}" stroke-width="4"/>${tx((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2 + fs * .36, t, fs, INK, 'middle', false)}`;
  return `${cell(0, 0, '2000', '#fde68a', 50)}${cell(1, 0, '600', '#bbf7d0')}${cell(2, 0, '100', '#bfdbfe', 28)}${cell(0, 1, '400', '#fed7aa')}${cell(1, 1, '120', '#a7f3d0')}${cell(2, 1, '20', '#c7d2fe', 28)}${tx(305, 112, '100', 36)}${tx(570, 112, '30', 36)}${tx(670, 112, '5', 36)}${tx(70, 250, '20', 36)}${tx(70, 395, '4', 36)}`;
};
const lines = (rows, y0 = 120, gap = 90) => rows.map(([t, c, fs], k) => tx(400, y0 + k * gap, t, fs || 54, c || INK)).join('');

const PLA = {
  add: { btn: '🐢 135를 24번 더하기', name: '계속 더하기', ok: false, result: '너무 오래 걸려요', note: '더하다가 틀리기도 쉬워요', art: () => blue(`${lines([['135 + 135 + 135 + 135', INK, 50], ['+ 135 + 135 + 135 + 135', INK, 50], ['+ 135 + 135 + …', INK, 50], ['24번이나!', '#c22a30', 56]], 130, 100)}`, '135를 여러 번 더하는 식') },
  wrong: { btn: '✏️ 135×2와 135×4를 더하기', name: '2와 4로 곱하기', ok: false, result: '810은 너무 작아요', note: '24의 2는 20을 나타내요', art: () => blue(`${lines([['135 × 2 = 270'], ['135 × 4 = 540'], ['270 + 540 = 810', OR], ['10번만 담아도 1350인데?', '#c22a30', 46]], 130, 100)}`, '자릿값을 놓친 계산') },
  split: { btn: '✂️ 24를 20과 4로 나누기', name: '20과 4로 나누기', ok: true, result: '3240', note: '2700 + 540', art: () => blue(`${lines([['135 × 20 = 2700', BL], ['135 × 4 = 540', BL], ['2700 + 540 = 3240', OR, 62]], 150, 120)}`, '몇십과 몇으로 나누어 곱하기') },
  area: { btn: '🧱 모눈을 나누어 넓이로 보기', name: '넓이 모형', ok: true, result: '여섯 칸의 합 3240', note: '여섯 칸을 모두 더해요', art: () => blue(`${tx(400, 62, '135 × 24 를 여섯 칸으로', 44)}${area()}${tx(400, 478, '모두 더하면 3240', 44, OR)}`, '넓이 모형') },
};

room({
  unit: {
    id: 'm413', s: 1, name: '곱셈과 나눗셈', icon: '✖️',
    concept: '몇십몇을 곱할 때는 몇십과 몇으로 나누어 곱해 더해요. 나눗셈은 곱셈으로 몫을 찾고, 나머지는 나누는 수보다 작아요.',
    explore() {
      let bags = 0, left = 200;
      const el = h(`<div style="width:100%;max-width:360px;margin:auto;text-align:center">
        <div class="m413-n" style="font-size:26px"></div>
        <svg viewBox="0 0 440 196" style="width:100%;height:auto;display:block"></svg>
        <button class="bigbtn alt" style="margin:0;font-size:19px;padding:7px 14px">🫘 24개씩 한 봉지 담기</button></div>`);
      const draw = () => {
        $('.m413-n', el).textContent = `남은 꽃씨 ${left}개`;
        $('svg', el).innerHTML = Array.from({ length: bags }, (_, k) => bag(48 + (k % 5) * 86, 12 + Math.floor(k / 5) * 100, .95)).join('');
      };
      draw();
      $('button', el).onclick = () => { if (left < 24) { SFX.no(); toast('남은 꽃씨가 24개보다 적어요'); return; } left -= 24; bags++; SFX.pop(); draw(); };
      return {
        prompt: '꽃씨 <b>200개</b>를 <b>24개씩</b> 담아요.<br>봉지는 몇 개까지 만들 수 있을까?', visual: el, kind: 'num', check: v => left < 24 && v === 8,
        hints: ['한 봉지씩 담아 보고, 언제 더 못 담는지 봐요.', '담은 봉지의 수를 세어요.', '24×8과 200을 견주어 봐요.'],
        wrong: () => left >= 24 ? '아직 24개를 더 담을 수 있어요!' : null,
      };
    },
    explain: { q: '나머지는 왜 <b>나누는 수보다 작아야</b> 할까?', c: [
      { t: '나누는 수만큼 남으면 한 번 더 담을 수 있어서', ok: true, fb: '맞아요! 24개가 남았다면 한 봉지를 더 만들 수 있어요.' },
      { t: '나머지는 늘 0이어야 해서', ok: false, fb: '200을 24개씩 담으면 8개가 남았어요.' },
      { t: '큰 수는 남길 수 없어서', ok: false, fb: '나누는 수와 견주어 생각해 봐요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const a = rand(123, 876), b = rand(2, 8) * 10; return { prompt: `<b>${a} × ${b}</b> = ?`, visual: '<div class="mbig">✖️</div>', kind: 'num', digits: 5, answer: a * b, hints: [`${a} × ${b / 10}${josa(b / 10, '을', '를')} 먼저 구해요.`, '그 값의 10배를 해요.'], wrong: v => +v === a * b / 10 ? '10배를 잊었어요! 몇십을 곱했어요.' : null }; }
      if (t === 1) { const a = rand(123, 678), b = rand(2, 7) * 10 + rand(2, 9), o = b % 10, ten = b - o; return { prompt: `<b>${a} × ${b}</b> = ?`, visual: '<div class="mbig">✖️</div>', kind: 'num', digits: 5, answer: a * b, hints: [`${b}${josa(b, '을', '를')} ${ten}과 ${o}${'036'.includes(String(o)) ? '으로' : '로'} 나누어 생각해요.`, `${a} × ${ten}과 ${a} × ${o}${josa(o, '을', '를')} 각각 구해요.`, '두 값을 더해요.'], wrong: v => +v === a * (ten / 10) + a * o ? `${b}의 ${ten / 10}${josa(ten / 10, '은', '는')} ${ten}을 나타내요.` : null }; }
      if (t === 2) { const d = rand(2, 8) * 10, q = rand(3, 9), r = rand(0, d / 10 - 1) * 10, n = d * q + r; return { prompt: `<b>${n} ÷ ${d}</b><br>몫은?`, visual: '<div class="mbig">➗</div>', kind: 'num', answer: q, hints: [`${d}에 몇을 곱하면 ${n}에 가까울까?`, `곱이 ${n}${josa(n, '을', '를')} 넘지 않는 가장 큰 수를 찾아요.`] }; }
      if (t === 3) { const d = rand(13, 48), q = rand(3, 24), r = rand(1, d - 1), n = d * q + r; return { prompt: `<b>${n} ÷ ${d}</b><br><b>나머지</b>는?`, visual: '<div class="mbig">➗</div>', kind: 'num', answer: r, hints: ['몫을 어림해서 곱해 봐요.', '나누어지는 수에서 곱을 빼요.', '나머지는 나누는 수보다 작아야 해요.'], wrong: v => +v === q ? '그건 몫이에요. 남는 수를 물었어요.' : +v >= d ? '나머지가 나누는 수보다 크거나 같으면 더 나눌 수 있어요!' : null }; }
      if (t === 4) { const d = rand(12, 39), q = rand(3, 9), r = rand(1, d - 1); return { prompt: `<b>□ ÷ ${d} = ${q} … ${r}</b><br>□에 알맞은 수는?`, visual: '<div class="mbig">🔎</div>', kind: 'num', answer: d * q + r, hints: ['(나누는 수) × (몫) + (나머지)', `${d} × ${q}${josa(q, '을', '를')} 먼저 구해요.`], wrong: v => +v === d * q ? '나머지도 더해야 해요!' : null }; }
      const h_ = rand(2, 8) * 100, t_ = rand(2, 7) * 10, a = h_ + pick([-3, -2, -1, 1, 2, 3]), b = t_ + pick([-2, -1, 1, 2]), c = h_ * t_;
      return { prompt: `<b>${a} × ${b}</b>${josa(b, '은', '는')}<br>약 얼마일까?`, visual: '<div class="mbig">🔍</div>', kind: 'choice', choices: [c / 10, c, c * 10].map(v => `약 ${v}`), answer: `약 ${c}`, hints: ['앞의 수는 몇백에, 뒤의 수는 몇십에 가까울까?', `${h_} × ${t_}을 생각해요.`] };
    },
  },
  title: '큰 곱셈은 어떻게 할까?',
  story: {
    art: () => cream(`${tx(400, 70, '한 봉지에 꽃씨 135개', 48)}${bags24()}${tx(400, 462, '봉지는 모두 24개', 46, OR)}`, '꽃씨 봉지 스물네 개'),
    text: '{name}, 다람이가 꽃씨를 <em>135개씩</em> <em>24봉지</em> 담으려고 해요.',
    sub: '꽃씨는 모두 몇 개 필요할까요?',
  },
  think: { art: () => cream(`${tx(400, 260, '135 × 24', 120)}${tx(400, 390, '하나씩 더하지 않고 구하려면?', 40, '#c22a30')}`, '백삼십오 곱하기 이십사'), q: '<em>135개씩 24봉지</em>는 <em>어떻게</em> 구하면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['135를 계속 더해요', '24를 20과 4로 나누어 곱해요', '135와 24를 더해요', '잘 모르겠어요'] },
  know: { art: () => blue(`${[0, 1, 2, 3].map(k => bag(175 + k * 150, 150, 1.3)).join('')}${tx(400, 380, '135개씩 4봉지', 56)}`, '꽃씨 봉지 네 개'), q: '먼저 아는 것! <em>135 × 4</em>는?', choices: ['139', '520', '540'], answer: '540', hint: '일의 자리부터 곱하고 올려요.', fb: '맞아요! <em>540개</em>예요.' },
  predict: {
    art: () => cream(`${tx(400, 70, '135개씩 24봉지', 48)}${bags24()}${tx(400, 462, '약 몇 개일까?', 46, '#c22a30')}`, '꽃씨 봉지'),
    done: () => cream(`${lines([['135 × 20 = 2700', BL], ['4봉지가 더 있어요', INK, 46], ['2700보다 조금 커요 → 약 3000', OR, 50]], 150, 120)}`, '어림하기'),
    q: '꽃씨는 모두 <em>약 몇 개</em>일까?', picks: ['약 300', '약 3000', '약 30000'], right: '약 3000',
    whys: ['가까운 쉬운 수로 바꿔 보고', '수가 두 개라서', '그냥 많아 보여서'], go: '🔍 쉬운 수로 어림하기',
    say: '20봉지만 해도 <em>2700개</em>예요. 그보다 조금 크니 <em>약 3000개</em>예요.', next: '정확히 구하는 법 찾기 ▶', label: '꽃씨 수 어림',
  },
  plans: {
    art: () => blue(`${tx(400, 290, '135 × 24', 130)}`, '곱셈식'),
    head: '<em>135 × 24</em>를 <em>네 가지</em>로 해 봐요.', items: PLA, label: '135×24 구하기',
    ask: { q: '✅ 두 방법의 <em>같은 점</em>은?', choices: ['24를 20과 4로 나누어 곱했어요', '24를 2와 4로 바꾸었어요', '135를 24번 더했어요'], answer: '24를 20과 4로 나누어 곱했어요', hint: '넓이 모형의 왼쪽에 적힌 수를 봐요.', fb: '발견! <em>몇십몇</em>은 <em>몇십</em>과 <em>몇</em>으로 나누어 곱한 뒤 더해요.' },
  },
  explainArt: () => blue(`${tx(400, 80, '200 ÷ 24 = 8 … 8', 62)}${Array.from({ length: 8 }, (_, k) => bag(120 + (k % 4) * 140, 130 + Math.floor(k / 4) * 120, 1)).join('')}${tx(400, 450, '남은 8개는 한 봉지가 안 돼요', 42, OR)}`, '여덟 봉지와 남은 꽃씨'),
  concept: i => {
    if (i === 0) return cream(`${lines([['135 × 2 = 270'], ['135 × 20 = 2700', OR, 64], ['몇십을 곱하면 10배', BL, 46]], 150, 130)}`, '몇십 곱하기');
    if (i === 1) return blue(`${tx(400, 62, '135 × 24 = 135 × 20 + 135 × 4', 40)}${area()}${tx(400, 478, '2700 + 540 = 3240', 46, OR)}`, '몇십몇 곱하기');
    if (i === 2) return cream(`${lines([['170 ÷ 20', INK, 70], ['20 × 8 = 160', BL], ['20 × 9 = 180 (넘어요)', '#c22a30', 46], ['몫 8, 나머지 10', OR, 62]], 110, 105)}`, '몇십으로 나누기');
    if (i === 3) return blue(`${lines([['98 ÷ 23', INK, 70], ['몫을 5로 어림: 23 × 5 = 115 (커요)', '#c22a30', 38], ['1 작게: 23 × 4 = 92', BL], ['98 − 92 = 6 → 몫 4, 나머지 6', OR, 46]], 110, 105)}`, '몫을 어림하고 고치기');
    if (i === 4) return cream(`${lines([['345 ÷ 23', INK, 70], ['23 × 10 = 230, 남은 115', BL, 50], ['23 × 5 = 115, 남은 0', BL, 50], ['몫 10 + 5 = 15', OR, 64]], 110, 105)}`, '몫이 두 자리인 나눗셈');
    if (i === 5) return blue(`${lines([['200 ÷ 24 = 8 … 8', INK, 62], ['확인', BL, 44], ['24 × 8 = 192', INK, 56], ['192 + 8 = 200', OR, 62]], 110, 105)}`, '나눗셈 확인하기');
    return cream(`${lines([['198 × 31 은?', INK, 66], ['200 × 30 = 6000 쯤', BL, 56], ['답이 600이나 60000이면', INK, 42], ['다시 계산해 봐요', OR, 52]], 120, 100)}`, '어림으로 확인하기');
  },
  cards: [
    { t: '<em>몇십</em>을 곱할 때는 몇을 곱한 값의 <em>10배</em>예요.' },
    { t: '<em>몇십몇</em>은 몇십과 몇으로 나누어 곱한 뒤 <em>더해요</em>.' },
    { t: '나눗셈의 몫은 <em>곱셈</em>으로 찾아요. 곱이 넘지 않는 가장 큰 수!' },
    { t: '어림한 몫이 너무 크면 <em>1 작게</em>, 남은 수가 나누는 수 이상이면 <em>1 크게</em> 해요.' },
    { t: '몫이 두 자리면 <em>십의 자리</em>부터 구해요.' },
    { t: '확인: <em>나누는 수 × 몫 + 나머지</em> = 나누어지는 수.', say: '확인은 나누는 수 곱하기 몫 더하기 나머지가 나누어지는 수가 되는지 봐요.' },
    { t: '계산하기 전에 <em>어림</em>해 두면 틀린 답을 알아챌 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(`${tx(400, 62, '135 × 24', 52)}${area()}`, '넓이 모형'), q: '다람이에게 <em>몇십몇을 곱하는 법</em>을 알려 줄래?', sub: '“나누어”라는 말도 써 봐요.', picks: ['24를 2와 4로 바꿔 곱하면 돼', '20과 4로 나누어 곱하고 더하면 돼', '135를 24번 더해야만 해', '아직 잘 모르겠어요'] },
  wonder: ['세 자리 수끼리도 곱할 수 있을까?', '나눗셈은 뺄셈으로도 할 수 있을까?', '계산기 없던 옛날에는 어떻게 했을까?', '지금은 없어요'],
  names: { count: '(세 자리)×(한 자리) (앞에서 배운 것)', same: '두 곱셈 방법의 같은 점' },
  tips: ['마트에서 “한 팩에 12개, 25팩이면?” 처럼 함께 어림하기', '“약 얼마쯤일까?”를 먼저 물어보기', '나머지가 나누는 수보다 작은지 살펴보기'],
  notes: ['꽃씨와 봉지 수는 지어낸 예시예요. 그림의 씨앗은 실제 개수대로 그리지 않았어요.', '교육과정: 4학년 1학기 「곱셈과 나눗셈」.'],
});

})();
