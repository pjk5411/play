/* 4-2 4단원 「사각형」 — 지도서 흐름: 수직·수선 → 평행·평행선 → 평행선 사이의 거리 → 사다리꼴 → 평행사변형 → 마름모 → 여러 가지 사각형 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30', GR = '#15803d';

const ln = (x1, y1, x2, y2, c = INK, w = 8, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
/* 직각 표시: (x,y)에서 가로·세로 방향 */
const sq = (x, y, sx = 1, sy = -1, c = RED) => `<path d="M${x + sx * 26} ${y} L${x + sx * 26} ${y + sy * 26} L${x} ${y + sy * 26}" fill="none" stroke="${c}" stroke-width="5"/>`;
const poly = (p, fill = '#fde68a') => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
/* 두 평행선과 그 사이의 선분 셋 */
const rails = (done = false) => `${ln(70, 130, 730, 130)}${ln(70, 350, 730, 350)}${ln(150, 130, 260, 350, BL, 6)}${ln(400, 130, 400, 350, OR, 6)}${ln(660, 130, 520, 350, GR, 6)}${tx(165, 265, '가', 44, BL)}${tx(432, 255, '나', 44, OR)}${tx(640, 265, '다', 44, GR)}${done ? sq(400, 350) + tx(200, 400, '4.5 cm', 36, BL) + tx(400, 400, '4 cm', 40, OR) + tx(540, 400, '4.8 cm', 36, GR) + tx(400, 472, '나가 가장 짧아요', 42, OR) : ''}`;
const shelves = () => `${ln(120, 160, 680, 160, '#92400e', 26)}${ln(120, 340, 680, 340, '#92400e', 26)}`;

const PLA = {
  ruler: { btn: '📐 직각자를 대어 보기', name: '직각자', ok: true, result: '나란해요', note: '두 선이 한 직선에 수직', art: () => blue(`${ln(80, 150, 720, 150)}${ln(80, 340, 720, 340)}${ln(400, 70, 400, 420, OR, 7)}${sq(400, 150, 1, 1)}${sq(400, 340)}${tx(400, 475, '둘 다 직각이라 평행해요', 40, OR)}`, '한 직선에 수직인 두 직선') },
  gap: { btn: '📏 여러 곳에서 간격 재기', name: '간격 재기', ok: true, result: '어디나 4 cm', note: '거리가 늘 같아요', art: () => blue(`${ln(80, 150, 720, 150)}${ln(80, 340, 720, 340)}${[170, 400, 630].map(x => ln(x, 150, x, 340, BL, 6) + sq(x, 340) + tx(x + 55, 260, '4 cm', 34, BL)).join('')}${tx(400, 450, '어디서 재도 4 cm', 40, OR)}`, '세 곳에서 잰 간격') },
  long: { btn: '➡️ 끝없이 늘여 생각하기', name: '늘여 보기', ok: true, result: '만나지 않아요', note: '평행의 뜻', art: () => blue(`${ln(0, 180, 800, 180)}${ln(0, 320, 800, 320)}${tx(100, 265, '←', 70, OR)}${tx(700, 265, '→', 70, OR)}${tx(400, 450, '아무리 늘여도 안 만나요', 40, OR)}`, '늘여도 만나지 않는 두 직선') },
  eye: { btn: '👀 눈으로만 보기', name: '눈대중', ok: false, result: '확실하지 않아요', note: '조금만 기울어도 만나요', art: () => blue(`${ln(60, 170, 620, 200)}${ln(60, 330, 620, 300)}${ln(620, 200, 780, 209, RED, 5, '14 10')}${ln(620, 300, 780, 291, RED, 5, '14 10')}${tx(400, 440, '비슷해 보여도 늘이면 가까워져요', 36, RED)}`, '조금 기운 두 직선') },
};

/* 연습용 직선 그림: 가를 기울여 놓고 나(수직)·다(평행)·라(비스듬) 를 섞어 이름 붙임 */
const lineQuiz = () => {
  const tilt = pick([-20, -10, 0, 12, 22]), names = shuffle(['나', '다', '라']), kinds = { perp: names[0], para: names[1], slant: names[2] };
  const at = (cx, cy, deg, len, c, label, end = 1) => { const r = deg * Math.PI / 180, dx = Math.cos(r) * len / 2, dy = Math.sin(r) * len / 2; return ln(cx - dx, cy - dy, cx + dx, cy + dy, c, 6) + tx(cx + end * dx * 1.13, cy + end * dy * 1.13 + 12, label, 34, c); };
  const art = `${at(200, 190, tilt, 300, INK, '가')}${at(200, 95, tilt, 260, BL, kinds.para, -1)}${at(140, 180, tilt + 90, 250, OR, kinds.perp)}${at(270, 180, tilt + 48, 240, GR, kinds.slant)}`;
  return { kinds, art: `<svg viewBox="-20 -10 440 390" style="width:100%;max-width:clamp(260px,32vw,400px);display:block;margin:auto">${art}</svg>` };
};
const pv = g => `<svg viewBox="0 0 400 260" style="width:100%;max-width:clamp(280px,32vw,400px);display:block;margin:auto">${g}</svg>`;
const ch = (prompt, answer, others, hints, visual) => ({ prompt, kind: 'choice', choices: [answer, ...others], answer, hints, visual, label: o => `<span class="m424c">${o}</span>`, say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') });

room({
  css: '.choices.mch:has(.m424c){grid-template-columns:minmax(0,1fr)}',
  unit: {
    id: 'm424', s: 2, name: '사각형', icon: '🔷',
    concept: '만나지 않는 두 직선은 평행해요. 마주 보는 변이 평행한지, 변의 길이가 같은지로 사각형을 나눠요.',
    explore() {
      let shift = 0, top = 6;
      const el = h(`<div style="width:100%;max-width:clamp(250px,38vw,420px);margin:auto;text-align:center">
        <svg viewBox="0 0 440 196" style="width:100%;max-width:320px;height:auto;display:block;margin:auto"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px">${[['l', '◀ 윗변 옮기기'], ['r', '윗변 옮기기 ▶'], ['s', '윗변 줄이기'], ['b', '윗변 늘이기']].map(([k, t]) => `<button class="bigbtn alt" data-k="${k}" style="margin:0;font-size:16px;padding:5px 2px">${t}</button>`).join('')}</div></div>`);
      const len = (dx) => { const v = Math.round(Math.sqrt(dx * dx + 9) * 10) / 10; return `${v} cm`; };
      const draw = () => {
        const u = 26, x0 = 116, y0 = 156, P = [[x0, y0], [x0 + 8 * u, y0], [x0 + (shift + top) * u, y0 - 3 * u], [x0 + shift * u, y0 - 3 * u]];
        const mx = (a, b) => (P[a][0] + P[b][0]) / 2;
        $('svg', el).innerHTML = `${poly(P)}${tx((P[2][0] + P[3][0]) / 2, P[2][1] - 12, `${top} cm`, 28, BL)}${tx(x0 + 4 * u, y0 + 32, '8 cm', 28, BL)}${tx(mx(0, 3) - 52, y0 - 30, len(shift), 26, OR)}${tx(mx(1, 2) + 52, y0 - 30, len(shift + top - 8), 26, OR)}`;
      };
      draw();
      $$('button', el).forEach(b => b.onclick = () => {
        const k = b.dataset.k, ns = shift + (k === 'l' ? -1 : k === 'r' ? 1 : 0), nt = top + (k === 's' ? -1 : k === 'b' ? 1 : 0);
        if (nt < 3 || nt > 10 || ns < -2 || ns + nt > 11) { SFX.no(); return; }
        shift = ns; top = nt; SFX.tap(); draw();
      });
      return {
        prompt: '<b>두 쌍의 변</b>이 평행한<br>비스듬한 모양을 만들면<br>마주 보는 변의 길이는?', visual: el, kind: 'choice', choices: ['서로 같아요', '서로 달라요'], label: o => `<span class="m424c">${o}</span>`,
        check: v => top === 8 && shift !== 0 && v === '서로 같아요',
        hints: ['위와 아래는 이미 평행해요. 양옆은 언제 평행할까?', '윗변을 아랫변과 같은 8 cm로 만들고 옆으로 옮겨 봐요.', '양옆에 적힌 길이를 견줘 봐요.'],
        wrong: () => top !== 8 ? '양옆이 아직 평행하지 않아요. 윗변 길이를 살펴봐요.' : shift === 0 ? '지금은 직사각형이에요. 윗변을 옆으로 옮겨 비스듬하게 해 봐요.' : null,
      };
    },
    explain: { q: '<b>직사각형</b>도 평행사변형이라고 할 수 있을까?', c: [
      { t: '네, 마주 보는 두 쌍의 변이 서로 평행해서', ok: true, fb: '맞아요! 평행사변형의 약속에 딱 맞아요.' },
      { t: '아니요, 비스듬해야만 해서', ok: false, fb: '평행사변형의 약속에 비스듬해야 한다는 말은 없어요.' },
      { t: '아니요, 각이 직각이라서', ok: false, fb: '각이 직각이어도 마주 보는 변은 평행해요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const { kinds, art } = lineQuiz(), perp = pick([true, false]); return ch(`직선 <b>가</b>에<br><b>${perp ? '수직' : '평행'}</b>인 직선은?`, `직선 ${perp ? kinds.perp : kinds.para}`, [`직선 ${perp ? kinds.para : kinds.perp}`, `직선 ${kinds.slant}`], [perp ? '만나서 직각을 이루는 직선을 찾아요.' : '가와 만나지 않을 직선을 찾아요.'], art); }
      if (t === 1) { const d = rand(3, 8), a = d + rand(1, 2), b = d + rand(3, 4); const art = pv(`${ln(20, 60, 380, 60)}${ln(20, 200, 380, 200)}${ln(50, 60, 120, 200, BL, 5)}${ln(200, 60, 200, 200, BL, 5)}${ln(350, 60, 260, 200, BL, 5)}${sq(200, 200)}${tx(52, 145, `${a} cm`, 24, BL)}${tx(238, 140, `${d} cm`, 24, BL)}${tx(358, 145, `${b} cm`, 24, BL)}`); return { prompt: '두 직선은 평행해요.<br><b>평행선 사이의 거리</b>는<br>몇 cm?', visual: art, kind: 'num', answer: d, hints: ['두 직선에 수직인 선분을 찾아요.', '직각 표시가 있는 선분이에요.'], wrong: v => +v === a || +v === b ? '비스듬한 선분은 더 길어요.' : null }; }
      if (t === 2) { const k = pick([[[[60, 210], [340, 210], [260, 60], [120, 60]], '1쌍'], [[[50, 210], [260, 210], [350, 60], [140, 60]], '2쌍'], [[[90, 210], [310, 210], [310, 60], [90, 60]], '2쌍'], [[[60, 220], [350, 190], [290, 50], [110, 80]], '0쌍']]); return ch('서로 <b>평행한 변</b>은<br>몇 쌍일까?', k[1], ['0쌍', '1쌍', '2쌍'].filter(v => v !== k[1]), ['늘여도 만나지 않는 두 변을 찾아요.', '위와 아래, 왼쪽과 오른쪽을 따로 봐요.'], pv(poly(k[0]))); }
      if (t === 3) { const a = rand(11, 17) * 5, back = pick([true, false]); const art = pv(`${poly([[50, 210], [270, 210], [350, 60], [130, 60]])}${tx(94, 195, `${a}°`, 26)}${back ? tx(245, 195, '□', 34, OR) : tx(306, 95, '□', 34, OR)}`); return { prompt: '평행사변형이에요.<br><b>□</b>는 몇 도?', visual: art, kind: 'num', answer: back ? 180 - a : a, hints: back ? ['평행사변형에서 이웃한 두 각의 합은 180°예요.'] : ['평행사변형은 마주 보는 각의 크기가 같아요.'], wrong: v => back && +v === a ? '이웃한 각이에요. 180°에서 빼요.' : null }; }
      if (t === 4) { const n = rand(4, 19), back = pick([true, false]); return { prompt: back ? `네 변의 길이의 합이<br><b>${n * 4} cm</b>인 마름모의<br>한 변은 몇 cm?` : `한 변이 <b>${n} cm</b>인<br>마름모의 네 변의 합은<br>몇 cm?`, visual: pv(poly([[200, 20], [330, 130], [200, 240], [70, 130]], '#bfdbfe')), kind: 'num', answer: back ? n : n * 4, hints: ['마름모는 네 변의 길이가 모두 같아요.'] }; }
      const yes = pick(['정사각형은 마름모라고 할 수 있어요', '직사각형은 평행사변형이라고 할 수 있어요', '평행사변형은 사다리꼴이라고 할 수 있어요', '정사각형은 직사각형이라고 할 수 있어요']);
      return ch('<b>옳은</b> 말을 골라요.', yes, shuffle(['마름모는 모두 정사각형이에요', '사다리꼴은 모두 평행사변형이에요', '직사각형은 모두 정사각형이에요', '평행사변형은 모두 마름모예요']).slice(0, 2), ['각 사각형의 약속을 떠올려 봐요.', '“모두”가 맞는지 다른 모양을 하나 생각해 봐요.'], '<div class="mbig">🔷</div>');
    },
  },
  title: '두 선반은 나란할까?',
  story: {
    art: () => cream(`${shelves()}${tx(400, 450, '나란하게 달렸을까?', 48)}`, '선반 두 개'),
    text: '{name}, 다람이가 도토리 선반 <em>두 개</em>를 달았어요. 도토리가 굴러가지 않게 <em>나란해야</em> 해요.',
    sub: '나란한지 어떻게 확인할까요?',
  },
  think: { art: () => cream(shelves(), '선반 두 개'), q: '두 선반이 <em>나란한지</em> <em>어떻게</em> 알까?', sub: '맞고 틀린 것은 없어요.', picks: ['눈으로 봐요', '사이를 자로 재요', '직각자를 대 봐요', '잘 모르겠어요'] },
  know: { art: () => blue(`${ln(150, 380, 650, 380)}${ln(400, 380, 400, 90)}${sq(400, 380)}`, '직각으로 만나는 두 직선'), q: '먼저 아는 것! <em>직각</em>은 몇 도?', choices: ['45°', '90°', '180°'], answer: '90°', hint: '1학기 「각도」에서 봤어요.', fb: '맞아요! <em>90°</em>예요. 이렇게 직각으로 만나면 <em>수직</em>이라고 해요.' },
  predict: {
    art: () => cream(`${rails()}${tx(400, 70, '평행한 두 직선', 44)}`, '평행선 사이의 세 선분'),
    done: () => cream(`${rails(true)}${tx(400, 70, '평행한 두 직선', 44)}`, '수직인 선분이 가장 짧아요'),
    q: '두 직선 사이를 잇는 선분 중 <em>가장 짧은</em> 것은?', picks: ['가', '나', '다'], right: '나',
    whys: ['똑바로 내려가니까', '눈으로 짧아 보여서', '비스듬하면 돌아가니까'], go: '📏 재어 보기',
    say: '직각으로 내려간 <em>나</em>가 가장 짧아요. 이 길이가 <em>평행선 사이의 거리</em>예요.', next: '평행한지 확인하기 ▶', label: '가장 짧은 선분 예상',
  },
  plans: {
    art: () => blue(`${ln(80, 170, 720, 170)}${ln(80, 330, 720, 330)}`, '두 직선'),
    head: '두 직선이 평행한지 <em>네 가지</em>로 알아봐요.', items: PLA, label: '평행 확인하기',
    ask: { q: '✅ 맞은 방법들은 무엇을 확인했을까?', choices: ['두 직선이 만나지 않는다는 것', '두 직선의 길이가 같다는 것', '두 직선이 직각으로 만난다는 것'], answer: '두 직선이 만나지 않는다는 것', hint: '간격이 늘 같으면 어떻게 될까요?', fb: '발견! 늘여도 <em>만나지 않는</em> 두 직선이 <em>평행</em>이에요.' },
  },
  explainArt: () => blue(`${poly([[180, 380], [620, 380], [620, 120], [180, 120]])}${sq(180, 380)}${sq(620, 380, -1, -1)}${sq(620, 120, -1, 1)}${sq(180, 120, 1, 1)}${tx(400, 462, '직사각형', 46)}`, '직사각형'),
  concept: i => {
    if (i === 0) return blue(`${ln(150, 370, 650, 370)}${ln(400, 370, 400, 80, OR)}${sq(400, 370)}${tx(400, 455, '직각으로 만나면 수직, 그 선이 수선', 38)}`, '수직과 수선');
    if (i === 1) return cream(`${ln(80, 180, 720, 180)}${ln(80, 320, 720, 320)}${tx(400, 440, '만나지 않는 두 직선: 평행', 44, OR)}`, '평행과 평행선');
    if (i === 2) return blue(`${ln(80, 130, 720, 130)}${ln(80, 350, 720, 350)}${ln(400, 130, 400, 350, OR)}${sq(400, 350)}${tx(400, 450, '수선의 길이 = 평행선 사이의 거리', 38, OR)}`, '평행선 사이의 거리');
    if (i === 3) return cream(`${poly([[140, 340], [660, 340], [520, 130], [240, 130]])}${ln(240, 130, 520, 130, OR, 12)}${ln(140, 340, 660, 340, OR, 12)}${tx(400, 450, '평행한 변이 있으면 사다리꼴', 42)}`, '사다리꼴');
    if (i === 4) return blue(`${poly([[110, 340], [540, 340], [690, 130], [260, 130]])}${ln(260, 130, 690, 130, OR, 12)}${ln(110, 340, 540, 340, OR, 12)}${ln(110, 340, 260, 130, GR, 12)}${ln(540, 340, 690, 130, GR, 12)}${tx(400, 450, '두 쌍 모두 평행: 평행사변형', 42)}`, '평행사변형');
    if (i === 5) return cream(`${poly([[400, 50], [620, 230], [400, 410], [180, 230]], '#bfdbfe')}${tx(400, 470, '네 변이 모두 같으면 마름모', 42)}`, '마름모');
    return blue(`${poly([[90, 270], [330, 270], [330, 90], [90, 90]], '#bbf7d0')}${tx(210, 330, '정사각형', 38)}${tx(560, 110, '직사각형이에요', 40)}${tx(560, 190, '마름모예요', 40)}${tx(560, 270, '평행사변형이에요', 40)}${tx(560, 350, '사다리꼴이에요', 40)}${tx(400, 450, '약속에 맞으면 여러 이름', 42, OR)}`, '여러 이름을 가진 정사각형');
  },
  cards: [
    { t: '두 직선이 <em>직각</em>으로 만나면 서로 <em>수직</em>이에요.' },
    { t: '늘여도 <em>만나지 않는</em> 두 직선은 <em>평행</em>해요.' },
    { t: '평행선 사이의 거리는 <em>수선의 길이</em>예요.' },
    { t: '평행한 변이 한 쌍이라도 있으면 <em>사다리꼴</em>이에요.' },
    { t: '마주 보는 두 쌍의 변이 평행하면 <em>평행사변형</em>이에요. 마주 보는 변과 각이 같아요.' },
    { t: '네 변의 길이가 모두 같으면 <em>마름모</em>예요.' },
    { t: '<em>정사각형</em>은 직사각형, 마름모, 평행사변형, 사다리꼴이라고도 할 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(`${ln(80, 170, 720, 170)}${ln(80, 330, 720, 330)}`, '평행한 두 직선'), q: '다람이에게 <em>평행</em>이 무엇인지 알려 줄래?', sub: '“만나지”라는 말도 써 봐요.', picks: ['늘여도 만나지 않는 두 직선이야', '길이가 같은 두 직선이야', '직각으로 만나는 두 직선이야', '아직 잘 모르겠어요'] },
  wonder: ['집에서 평행한 것을 찾을 수 있을까?', '사각형이 아니어도 평행한 변이 있을까?', '마름모는 왜 마름모일까?', '지금은 없어요'],
  names: { count: '직각의 크기 (1학기에 배운 것)', same: '평행 확인 방법의 같은 점' },
  tips: ['창틀·기찻길에서 평행과 수직 찾기', '색종이를 접어 수직인 선 만들어 보기', '네 막대로 사각형을 만들고 이름 붙이기'],
  notes: ['그림의 길이는 지어낸 예시예요.', '교육과정: 4학년 2학기 「사각형」.'],
});

})();
