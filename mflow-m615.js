/* 6-1 5단원 「여러 가지 그래프」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: 띠그래프·원그래프 알기 → 띠그래프로 나타내기 → 원그래프로 나타내기 → 자료를 모아 나타내고 해석 → 여러 가지 그래프 비교 → 그래프로 문제 해결). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30';
const COL = ['#fca5a5', '#fde68a', '#a7f3d0', '#bfdbfe'];

/* 띠그래프: items = [[이름, %]], hide = %를 □로 가릴 번호, pct = % 글자 보이기 */
const strip = (x, y, w, h_, items, { pct = true, hide = -1 } = {}) => {
  let acc = 0, s = '';
  items.forEach(([n, p], i) => {
    const sx = x + w * acc / 100, sw = w * p / 100; acc += p;
    s += `<rect x="${sx}" y="${y}" width="${sw}" height="${h_}" fill="${COL[i]}" stroke="${INK}" stroke-width="4"/>` + tx(sx + sw / 2, y + (pct ? h_ / 2 - 6 : h_ / 2 + 14), n, Math.min(42, sw * .92 / n.length)) + (pct ? tx(sx + sw / 2, y + h_ / 2 + 38, i === hide ? '□%' : p + '%', Math.min(38, sw / 2.2)) : '');
  });
  for (let k = 0; k <= 10; k++) s += `<line x1="${x + w * k / 10}" y1="${y + h_}" x2="${x + w * k / 10}" y2="${y + h_ + 12}" stroke="${INK}" stroke-width="3"/>` + (k % 2 ? '' : tx(x + w * k / 10, y + h_ + 46, String(k * 10), 30));
  return s;
};
const arc = (cx, cy, r, from, to) => { const a = from / 50 * Math.PI - Math.PI / 2, b = to / 50 * Math.PI - Math.PI / 2; return `M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 ${to - from > 50 ? 1 : 0} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z`; };
const pie = (cx, cy, r, items, { pct = true, names = true } = {}) => {
  let acc = 0, s = '';
  items.forEach(([n, p], i) => {
    const mid = (acc + p / 2) / 50 * Math.PI - Math.PI / 2; s += `<path d="${arc(cx, cy, r, acc, acc + p)}" fill="${COL[i]}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`; acc += p;
    const x = cx + r * .62 * Math.cos(mid), y = cy + r * .62 * Math.sin(mid);
    if (names) s += tx(x, y + (pct ? -2 : 10), n, r * .17) + (pct ? tx(x, y + r * .17, p + '%', r * .14) : '');
  });
  for (let k = 0; k < 20; k++) { const a = k / 10 * Math.PI - Math.PI / 2; s += `<line x1="${cx + r * Math.cos(a)}" y1="${cy + r * Math.sin(a)}" x2="${cx + (r + 9) * Math.cos(a)}" y2="${cy + (r + 9) * Math.sin(a)}" stroke="${INK}" stroke-width="3"/>`; }
  return s;
};
const DATA = [['떡', 40], ['과일', 25], ['빵', 20], ['젤리', 15]];
const table = () => `<g>${['간식', '떡', '과일', '빵', '젤리', '합계'].map((n, i) => `<rect x="${40 + i * 120}" y="140" width="120" height="70" fill="${i ? '#fff' : '#e2e8f0'}" stroke="${INK}" stroke-width="3"/>${tx(100 + i * 120, 188, n, 34)}`).join('')}${['학생 수', '16', '10', '8', '6', '40'].map((n, i) => `<rect x="${40 + i * 120}" y="210" width="120" height="70" fill="${i ? '#fff' : '#e2e8f0'}" stroke="${INK}" stroke-width="3"/>${tx(100 + i * 120, 258, n, i ? 36 : 28)}`).join('')}</g>`;
const bars = () => `<path d="M110 90V400H720" fill="none" stroke="${INK}" stroke-width="5"/>` + [['떡', 16], ['과일', 10], ['빵', 8], ['젤리', 6]].map(([n, v], i) => `<rect x="${160 + i * 140}" y="${400 - v * 17}" width="80" height="${v * 17}" fill="${COL[i]}" stroke="${INK}" stroke-width="4"/>${tx(200 + i * 140, 390 - v * 17, v + '명', 30)}${tx(200 + i * 140, 442, n, 34)}`).join('');

const survey = () => cream(`${tx(400, 70, '좋아하는 간식 (40명)', 48)}${table()}${tx(400, 390, '전체에서 얼마만큼인지', 38)}${tx(400, 450, '한눈에 보고 싶어요', 38, OR)}`, '간식별 학생 수 표');
const shown = () => cream(`${tx(400, 80, '좋아하는 간식 (40명)', 46)}${strip(50, 150, 700, 160, DATA)}${tx(400, 450, '10명 ÷ 40명 = 25%', 46, OR)}`, '간식 띠그래프');
const PLA = {
  table: { btn: '📋 표 그대로 보기', name: '표', ok: false, result: '수만 보여요', note: '비율은 계산해야 해요', art: () => blue(`${tx(400, 80, '표', 46)}${table()}${tx(400, 390, '전체에 대한 비율은 안 보여요', 38, RED)}`, '표') },
  bar: { btn: '📊 막대그래프', name: '막대', ok: false, result: '많고 적음', note: '전체와 견주기 어려워요', art: () => blue(`${tx(400, 60, '막대그래프', 44)}${bars()}`, '막대그래프') },
  strip: { btn: '📏 띠그래프', name: '띠', ok: true, result: '비율이 한눈에', note: '띠 전체가 100%', art: () => blue(`${tx(400, 90, '띠그래프', 46)}${strip(50, 170, 700, 160, DATA)}`, '띠그래프') },
  pie: { btn: '🥧 원그래프', name: '원', ok: true, result: '비율이 한눈에', note: '원 전체가 100%', art: () => blue(`${tx(400, 56, '원그래프', 44)}${pie(400, 270, 180, DATA)}`, '원그래프') },
};

const big = e => `<div class="mbig">${e}</div>`;
const SV = (body, vb, label) => `<svg viewBox="${vb}" style="width:100%;max-width:clamp(280px,38vw,440px);display:block;margin:auto" role="img" aria-label="${label}">${body}</svg>`;
const SETS = [['좋아하는 계절', ['봄', '여름', '가을', '겨울']], ['좋아하는 운동', ['축구', '수영', '야구', '농구']], ['좋아하는 과목', ['수학', '과학', '국어', '영어']], ['키우고 싶은 동물', ['개', '고양이', '토끼', '새']]];
/* 5의 배수이고 모두 다른, 합이 100인 네 비율 (각 15 이상) */
const split = () => { let v; do { const a = rand(3, 9) * 5, b = rand(3, 8) * 5, c = rand(3, 6) * 5; v = [a, b, c, 100 - a - b - c]; } while (v[3] < 15 || new Set(v).size < 4); return v; };
const sample = () => { const [title, ns] = pick(SETS), v = split(); return { title, items: ns.map((n, i) => [n, v[i]]) }; };
const graph = (s, kind, o) => kind ? SV(pie(200, 160, 145, s.items, o), '0 0 400 320', s.title + ' 원그래프') : SV(strip(30, 20, 736, 180, s.items, o), '0 0 800 260', s.title + ' 띠그래프');

room({
  css: '.m615 svg{width:100%;max-width:250px;display:block;margin:auto}@media (min-width:700px){.m615 svg{max-width:330px}}.m615 path{cursor:pointer}',
  unit: {
    id: 'm615', g: 6, s: 1, name: '여러 가지 그래프', icon: '🥧',
    concept: '띠그래프와 원그래프는 전체를 100%로 보고 각 부분의 비율을 넓이로 나타내요.',
    explore() {
      const list = shuffle(DATA), fruit = list.findIndex(d => d[0] === '과일'); let sel = -1;
      const el = h(`<div class="m615" style="width:100%;text-align:center"><svg viewBox="0 0 320 250"></svg><div class="m6cnt" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6">조각을 눌러 골라요</div></div>`);
      const sv = $('svg', el), cnt = $('.m6cnt', el);
      const draw = () => {
        let acc = 0;
        sv.innerHTML = list.map(([, p], i) => { const d = arc(160, 125, 112, acc, acc + p); acc += p; return `<path data-i="${i}" d="${d}" fill="${i === sel ? '#f97316' : '#e2e8f0'}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`; }).join('') + Array.from({ length: 20 }, (_, k) => { const a = k / 10 * Math.PI - Math.PI / 2; return `<line x1="${160 + 112 * Math.cos(a)}" y1="${125 + 112 * Math.sin(a)}" x2="${160 + 121 * Math.cos(a)}" y2="${125 + 121 * Math.sin(a)}" stroke="${INK}" stroke-width="3"/>`; }).join('');
        $$('path', sv).forEach(p => p.onclick = () => { sel = +p.dataset.i; SFX.tap(); draw(); cnt.textContent = '한 조각을 골랐어요'; });
      };
      draw();
      return {
        prompt: '과일은 <b>25%</b>예요.<br>어느 조각일까?', say: '과일은 이십오 퍼센트예요. 어느 조각일까요?', visual: el, kind: 'check', checkLabel: '이 조각이에요 ✔', check: () => sel === fruit,
        hints: ['25%는 전체의 4분의 1이에요.', '눈금 한 칸은 5%예요.', '눈금 5칸짜리 조각을 찾아요.'],
        wrong: () => sel < 0 ? '먼저 조각을 골라요.' : list[sel][1] > 25 ? '그 조각은 더 넓어요.' : '그 조각은 더 좁아요.',
      };
    },
    explain: { q: '원그래프의 둘레 눈금<br>한 칸이 <b>5%</b>인 까닭은?', c: [
      { t: '전체 100%를 20칸으로 똑같이 나눠서', ok: true, fb: '맞아요! 100 ÷ 20 = 5예요.' },
      { t: '항목이 늘 다섯 개라서', ok: false, fb: '지금 항목은 네 개예요.' },
      { t: '원은 원래 5로 되어 있어서', ok: false, fb: '눈금 수를 정하면 한 칸의 크기가 달라져요.' }] },
    gen(lv, i) {
      const t = i % 6, s = sample(), a = rand(0, 3), kind = rand(0, 1), names = s.items.map(x => x[0]);
      if (t === 0) { const most = rand(0, 1), v = (most ? Math.max : Math.min)(...s.items.map(x => x[1])); return { prompt: `${s.title}<br><b>가장 ${most ? '많은' : '적은'}</b> 것은?`, say: `가장 ${most ? '많은' : '적은'} 것은 무엇일까요?`, visual: graph(s, kind, { pct: false }), kind: 'choice', choices: names, answer: s.items.find(x => x[1] === v)[0], hints: [`차지하는 넓이가 가장 ${most ? '넓은' : '좁은'} 것을 찾아요.`] }; }
      if (t === 1) return { prompt: `<b>□</b>에 알맞은 수는?`, say: '네모에 알맞은 수를 써요.', visual: graph(s, 0, { hide: a }), kind: 'num', answer: s.items[a][1], hints: ['네 비율을 모두 더하면 100%예요.', '100에서 나머지를 빼요.'] };
      if (t === 2) { const N = pick([40, 60, 80, 200, 300]), [n, p] = s.items[a]; return { prompt: `전체가 <b>${N}명</b>일 때<br><b>${n}</b>${josa(n, '은', '는')} 몇 명?`, say: `전체가 ${N}명일 때 ${n}${josa(n, '은', '는')} 몇 명일까요?`, visual: graph(s, kind), kind: 'num', answer: N * p / 100, hints: [`${n}의 백분율을 찾아요.`, '전체에 비율을 곱해요.'], wrong: v => +v === p ? '퍼센트가 아니라 사람 수를 구해요.' : null }; }
      if (t === 3) {
        const [big_, small] = pick([[40, 20], [30, 15], [45, 15], [50, 10], [60, 20], [40, 10]]), k = big_ / small, rest = 100 - big_ - small, r = Math.floor(rest / 10) * 5;
        const ns = s.items.map(x => x[0]), items = [[ns[0], big_], [ns[1], small], [ns[2], r], [ns[3], rest - r]];
        return { prompt: `<b>${ns[0]}</b>의 비율은<br><b>${ns[1]}</b>의 몇 배?`, say: `${ns[0]}의 비율은 ${ns[1]}의 몇 배일까요?`, visual: graph({ title: s.title, items }, 0), kind: 'num', answer: k, hints: ['두 항목의 백분율을 찾아요.', `${big_} ÷ ${small}`] };
      }
      if (t === 4) {
        if (rand(0, 1)) { const p = rand(3, 12) * 5; return { prompt: `눈금 한 칸이 <b>5%</b>인<br>띠그래프에서 <b>${p}%</b>는<br>몇 칸일까?`, say: `눈금 한 칸이 5퍼센트일 때 ${p}퍼센트는 몇 칸일까요?`, visual: big('📏'), kind: 'num', answer: p / 5, hints: [`5%씩 몇 번이면 ${p}%일까?`] }; }
        const N = pick([20, 25, 40, 50]), p = pick(N === 25 ? [12, 20, 24, 36, 40] : [10, 20, 30, 40]), m = N * p / 100;
        return { prompt: `<b>${N}명</b> 중 <b>${m}명</b>은<br>원그래프에서 몇 %?`, say: `${N}명 중 ${m}명은 몇 퍼센트일까요?`, visual: big('🥧'), kind: 'num', answer: p, hints: [`${m} ÷ ${N}${josa(N, '을', '를')} 구해요.`, '100을 곱하면 백분율이에요.'], wrong: v => +v === m ? '사람 수가 아니라 비율을 써요.' : null };
      }
      const [q, ans] = pick([['한 해 동안의<br>키 변화', '꺾은선그래프'], ['하루 생활 시간의<br>비율', '원그래프'], ['마을별 나무 수의<br>많고 적음', '막대그래프'], ['하루 동안의<br>기온 변화', '꺾은선그래프'], ['용돈 쓰임의<br>비율', '원그래프'], ['학급별 모은<br>책의 수', '막대그래프']]);
      return { prompt: `<b>${q}</b><br>알맞은 그래프는?`, say: `${q.replace('<br>', ' ')}를 나타내기에 알맞은 그래프는?`, visual: big('🤔'), kind: 'choice', choices: ['막대그래프', '꺾은선그래프', '원그래프'], answer: ans, hints: ['변화인지, 비율인지, 수의 많고 적음인지 생각해요.'] };
    },
  },
  title: '전체에서 얼마만큼일까?',
  story: {
    art: survey,
    text: `{name}, 다람이가 친구 <em>40명</em>에게 좋아하는 간식을 물었어요.`,
    sub: '전체에서 얼마만큼인지 한눈에 보여 주고 싶어 해요.',
  },
  think: { art: survey, q: '<em>표</em>만 보면 전체에서 <em>차지하는 만큼</em>이 바로 보일까?', sub: '맞고 틀린 것은 없어요.', picks: ['바로 보여요', '그림이 있으면 좋겠어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 110, '20명 중 5명', 64)}${Array.from({ length: 20 }, (_, k) => `<circle cx="${190 + (k % 5) * 105}" cy="${190 + Math.floor(k / 5) * 70}" r="26" fill="${k < 5 ? '#f59e0b' : '#fff'}" stroke="#8a5a2b" stroke-width="5"/>`).join('')}`, '스무 명 중 다섯 명'), q: '먼저 아는 것! <em>20명 중 5명</em>은 몇 %?', choices: ['5%', '25%', '20%'], answer: '25%', hint: '100명이라면 몇 명일까요?', fb: '맞아요! <em>5 ÷ 20 = 0.25 = 25%</em>예요.' },
  predict: {
    art: survey,
    done: shown,
    q: '40명 중 <em>과일</em>을 고른 10명은 <em>몇 %</em>일까?', picks: ['10%', '25%', '40%'], right: '25%',
    whys: ['10명이니까 10%', '10은 40의 4분의 1이라서', '전체가 40명이라서'], go: '📏 띠그래프로 그려 보기',
    say: '<em>10 ÷ 40 = 0.25</em>, 그래서 <em>25%</em>! 띠에서 4분의 1을 차지해요.', next: '그래프 견주어 보기 ▶', label: '과일의 비율 예상',
  },
  plans: {
    art: survey,
    head: '간식 자료를 <em>네 가지</em>로 나타내 봐요.', items: PLA, label: '비율을 보여 주는 방법',
    ask: { q: '✅ 비율이 한눈에 보인 두 그래프의 <em>같은 점</em>은?', choices: ['전체를 100%로 보고 나눴어요', '막대 높이로 수를 나타냈어요', '점을 선으로 이었어요'], answer: '전체를 100%로 보고 나눴어요', hint: '띠 전체와 원 전체는 얼마일까요?', fb: '발견! <em>띠그래프</em>와 <em>원그래프</em>는 전체에 대한 <em>비율</em>을 보여 줘요.' },
  },
  explainArt: () => cream(`${tx(400, 56, '눈금이 20칸', 46)}${pie(400, 270, 180, DATA)}`, '원그래프'),
  concept: i => {
    const head = t => tx(400, 60, t, 44);
    if (i === 0) return blue(`${head('띠그래프')}${strip(50, 150, 700, 170, DATA)}${tx(400, 450, '전체를 띠 모양으로', 38)}`, '띠그래프');
    if (i === 1) return cream(`${head('원그래프')}${pie(400, 270, 180, DATA)}`, '원그래프');
    if (i === 2) return blue(`${head('띠그래프로 나타내기')}${tx(400, 140, '① 각 항목의 백분율 구하기', 36)}${tx(400, 210, '② 합이 100%인지 확인', 36)}${tx(400, 280, '③ 백분율만큼 띠 나누기', 36)}${tx(400, 350, '④ 이름과 %, 제목 쓰기', 36)}`, '띠그래프 그리는 순서');
    if (i === 3) return cream(`${head('백분율 구하기')}${tx(400, 160, '떡 16 ÷ 40 = 40%', 44)}${tx(400, 240, '과일 10 ÷ 40 = 25%', 44)}${tx(400, 320, '빵 8 ÷ 40 = 20%', 44)}${tx(400, 400, '젤리 6 ÷ 40 = 15%', 44)}`, '항목별 백분율');
    if (i === 4) return blue(`${head('해석하기')}${strip(50, 130, 700, 150, DATA)}${tx(400, 390, '떡이 가장 많고', 40, OR)}${tx(400, 450, '과일 + 젤리 = 40% = 떡', 40)}`, '띠그래프 해석');
    if (i === 5) return cream(`${head('그래프 고르기')}${tx(400, 170, '막대: 수의 많고 적음', 40)}${tx(400, 270, '꺾은선: 시간에 따른 변화', 40)}${tx(400, 370, '띠·원: 전체에 대한 비율', 40, OR)}`, '그래프의 쓰임');
    return blue(`${head('그래프로 문제 해결')}${tx(400, 180, '간식을 200개 산다면?', 46)}${tx(400, 290, '떡: 200 × 40% = 80개', 48, OR)}${tx(400, 390, '비율을 써서 준비해요', 38)}`, '그래프로 계획 세우기');
  },
  cards: [
    { t: '<em>띠그래프</em>는 전체에 대한 각 부분의 비율을 <em>띠 모양</em>에 나타낸 그래프예요.' },
    { t: '<em>원그래프</em>는 전체에 대한 각 부분의 비율을 <em>원 모양</em>에 나타낸 그래프예요.' },
    { t: '그릴 때는 <em>백분율</em>을 구하고, 합이 100%인지 확인한 뒤 그만큼 나눠요.', say: '그릴 때는 백분율을 구하고, 합이 백 퍼센트인지 확인한 뒤 그만큼 나눠요.' },
    { t: '백분율 = 항목의 수 ÷ 전체 × 100이에요.' },
    { t: '넓이를 보면 어느 항목이 많은지, 몇 배인지 알 수 있어요.' },
    { t: '알고 싶은 것에 따라 <em>막대, 꺾은선, 띠·원</em>그래프를 골라요.' },
    { t: '그래프의 비율을 써서 <em>얼마나 준비할지</em> 정할 수도 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: shown, q: '다람이에게 <em>띠그래프의 좋은 점</em>을 알려 줄래?', sub: '“전체”라는 말도 써 봐요.', picks: ['전체에서 차지하는 비율이 한눈에 보여', '시간에 따른 변화가 보여', '아직 잘 모르겠어요'] },
  wonder: ['뉴스의 원그래프는 무엇을 보여 줄까?', '내 하루를 원그래프로 그리면?', '항목이 아주 많으면 어떻게 할까?', '지금은 없어요'],
  names: { count: '20명 중 5명의 백분율 (앞에서 배운 것)', same: '비율이 보인 두 그래프의 같은 점' },
  tips: ['하루 24시간을 색칠해 생활 그래프 만들기', '신문·광고에서 띠·원그래프 찾아보기', '“전체의 얼마쯤?”을 먼저 말해 보기'],
  notes: ['조사 결과는 지어낸 예시예요.', '교육과정: 6학년 1학기 「여러 가지 그래프」.'],
});

})();
