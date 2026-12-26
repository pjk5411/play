/* 5-2 6단원 「평균과 가능성」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: 평균의 의미 → 평균 구하기 → 자료 모아 해석 → 가능성을 말로 → 수로 → 예상·판단). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', AC = '#f59e0b', BC = '#60a5fa';

/* 블록 기둥: 왼쪽 x, 바닥 y, 값 배열, 블록 크기 */
const towers = (x, y, vals, c, s = 34, gap = 14, num = true) => vals.map((v, i) => `${Array.from({ length: v }, (_, k) => `<rect x="${x + i * (s + gap)}" y="${y - (k + 1) * s * .8}" width="${s}" height="${s * .8}" rx="4" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('')}${num ? tx(x + i * (s + gap) + s / 2, y + 38, String(v), 32) : ''}`).join('');
const A = [3, 5, 4, 4], B = [6, 4, 5];
const teams = (a, b, na, nb, label) => cream(`${towers(70, 366, a, AC, 56)}${towers(500, 366, b, BC, 56)}<path d="M400 90V430" stroke="#d6bc8c" stroke-width="5"/>${tx(208, 66, na, 40, OR)}${tx(603, 66, nb, 40, BL)}${label ? tx(400, 462, label, 42, GR) : ''}`, '두 모둠이 넣은 공의 수를 블록으로 쌓은 그림');
const story = () => teams(A, B, '다람이네 4명', '너구리네 3명', '누가 더 잘 넣었을까?');
const level = () => teams([4, 4, 4, 4], [5, 5, 5], '고르게: 4개씩', '고르게: 5개씩', '한 사람당 개수');
const PLA = {
  sum: { btn: '➕ 모두 더해 견주기', name: '합 견주기', ok: false, result: '16과 15', note: '사람 수가 달라 불공평해요', art: () => blue(`${tx(400, 100, '모두 더하면', 46)}${tx(400, 230, '다람이네 16개', 56, OR)}${tx(400, 330, '너구리네 15개', 56, BL)}${tx(400, 440, '다람이네는 사람이 더 많아요', 40, RED)}`, '합으로 견주기') },
  max: { btn: '🥇 가장 많이 넣은 수', name: '최고 기록', ok: false, result: '5와 6', note: '한 사람만 본 거예요', art: () => blue(`${tx(400, 100, '가장 많이 넣은 사람', 46)}${tx(400, 230, '다람이네 5개', 56, OR)}${tx(400, 330, '너구리네 6개', 56, BL)}${tx(400, 440, '나머지 사람은 빠졌어요', 40, RED)}`, '최고 기록으로 견주기') },
  move: { btn: '🧱 블록 옮겨 고르게', name: '고르게 하기', ok: true, result: '4와 5', note: '너구리네가 더 많아요', art: level },
  div: { btn: '➗ 합을 사람 수로 나누기', name: '나누기', ok: true, result: '4와 5', note: '16÷4=4, 15÷3=5', art: () => cream(`${tx(400, 100, '전체 ÷ 사람 수', 50)}${tx(400, 230, '16 ÷ 4 = 4', 72, OR)}${tx(400, 350, '15 ÷ 3 = 5', 72, BL)}${tx(400, 450, '한 사람당 개수', 42, GR)}`, '합을 사람 수로 나누기') },
};

/* 주머니 속 공 */
const bag = (reds, blues) => {
  const balls = [...Array(reds).fill('#ef4444'), ...Array(blues).fill('#3b82f6')];
  const cols = Math.min(balls.length, 4), rows = Math.ceil(balls.length / 4);
  return `<svg viewBox="0 0 300 220" style="width:100%;max-width:clamp(220px,28vw,320px);display:block;margin:auto" role="img" aria-label="빨간 공 ${reds}개와 파란 공 ${blues}개"><path d="M60 46 Q150 20 240 46 Q286 130 262 190 Q150 214 38 190 Q14 130 60 46Z" fill="#f4d9a0" stroke="#8a5a2b" stroke-width="6"/>${balls.map((c, i) => { const r = Math.floor(i / 4), n = Math.min(4, balls.length - r * 4); return `<circle cx="${150 + (i % 4 - (n - 1) / 2) * 48}" cy="${124 + (r - (rows - 1) / 2) * 48}" r="21" fill="${c}" stroke="${INK}" stroke-width="3"/>`; }).join('')}</svg>`;
};
/* 회전판: k/8 이 빨강 */
const spin = (cx, k, name) => {
  let s = `<circle cx="${cx}" cy="80" r="62" fill="#fff"/>`;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, b = a + Math.PI / 4; s += `<path d="M${cx} 80L${(cx + 62 * Math.cos(a)).toFixed(1)} ${(80 + 62 * Math.sin(a)).toFixed(1)}A62 62 0 0 1 ${(cx + 62 * Math.cos(b)).toFixed(1)} ${(80 + 62 * Math.sin(b)).toFixed(1)}Z" fill="${i < k ? '#ef4444' : '#fff'}" stroke="${INK}" stroke-width="2"/>`; }
  return s + `<circle cx="${cx}" cy="80" r="7" fill="${INK}"/>${tx(cx, 184, name, 30)}`;
};
const nq = (prompt, say, visual, answer, hints, wrong) => ({ prompt, say, visual, kind: 'num', answer, hints, wrong });
const big = e => `<div class="mbig">${e}</div>`;
const row = (vals, unit) => `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px auto;max-width:420px">${vals.map((v, i) => `<div style="background:#fff;border:3px solid #9cc8ea;border-radius:12px;padding:6px 10px;font-size:clamp(20px,3vmin,30px);min-width:64px;text-align:center">${v}${v === '?' ? '' : unit}</div>`).join('')}</div>`;
/* 평균이 m 인 정수 n 개 */
const around = (m, n) => { let v; do { v = Array.from({ length: n - 1 }, () => m + rand(-4, 4)); v.push(m * n - v.reduce((a, b) => a + b, 0)); } while (v.some(x => x < 1 || Math.abs(x - m) > 6) || v.every(x => x === m)); return shuffle(v); };
const WORDS = ['불가능하다', '~아닐 것 같다', '반반이다', '~일 것 같다', '확실하다'];
const EVENTS = [
  ['주사위를 던지면 7이 나올 거예요', 0], ['해가 서쪽에서 뜰 거예요', 0], ['주사위를 던지면 6이 나올 거예요', 1], ['주사위를 던지면 1이 나올 거예요', 1],
  ['동전을 던지면 그림 면이 나올 거예요', 2], ['주사위를 던지면 짝수가 나올 거예요', 2], ['주사위를 던지면 2 이상이 나올 거예요', 3], ['주사위를 던지면 6이 아닌 수가 나올 거예요', 3],
  ['12월 다음에는 1월이 올 거예요', 4], ['주사위를 던지면 1부터 6까지 중 하나가 나올 거예요', 4],
];

room({
  css: '.m5tw rect{cursor:pointer}',
  unit: {
    id: 'm526', g: 5, s: 2, name: '평균과 가능성', icon: '⚖️',
    concept: '평균은 자료를 고르게 한 값이에요. 가능성은 0부터 1까지의 수로 나타낼 수 있어요.',
    explore() {
      const v = [2, 6, 3, 5]; let from = -1;
      const el = h(`<div style="width:100%;max-width:420px;margin:auto;text-align:center"><svg class="m5tw" viewBox="0 0 360 230" style="width:100%;max-width:300px;height:auto;display:block;margin:auto"></svg><div class="m5msg" style="font-size:clamp(17px,2.4vmin,22px);min-height:1.5em"></div></div>`);
      const sv = $('svg', el), msg = $('.m5msg', el);
      const draw = () => {
        sv.innerHTML = v.map((n, i) => `<rect data-i="${i}" x="${18 + i * 84}" y="6" width="72" height="218" rx="12" fill="${i === from ? '#fde68a' : '#f1f5f9'}"/>${Array.from({ length: n }, (_, k) => `<rect data-i="${i}" x="${28 + i * 84}" y="${198 - k * 26}" width="52" height="24" rx="4" fill="${AC}" stroke="${INK}" stroke-width="3"/>`).join('')}`).join('');
        $$('rect', sv).forEach(r => r.addEventListener('click', () => tap(+r.dataset.i)));
        msg.textContent = from < 0 ? '블록을 뺄 기둥을 눌러요' : '블록을 놓을 기둥을 눌러요';
      };
      const tap = i => { SFX.tap(); if (from < 0) { if (v[i]) from = i; } else { if (i !== from && v[i] < 8) { v[from]--; v[i]++; } from = -1; } draw(); };
      draw();
      return {
        prompt: '블록을 옮겨 네 기둥의<br>높이를 <b>똑같게</b> 만들어요.', say: '블록을 옮겨 네 기둥의 높이를 똑같게 만들어요.', visual: el, kind: 'check', checkLabel: '고르게 했어요 ✔', check: () => v.every(x => x === 4),
        hints: ['가장 높은 기둥에서 가장 낮은 기둥으로 옮겨요.', '블록의 수는 늘거나 줄지 않아요.'],
        wrong: () => '아직 높이가 다른 기둥이 있어요.',
      };
    },
    explain: { q: '평균은 왜 <b>모두 더해서</b><br>자료의 <b>개수로 나눌까?</b>', c: [
      { t: '전체를 개수만큼 똑같이 나눈 값이라서', ok: true, fb: '맞아요! 블록을 고르게 한 높이와 같아요.' },
      { t: '가장 큰 값을 고르기 위해서', ok: false, fb: '평균은 가장 큰 값보다 클 수 없어요.' },
      { t: '항상 가운데 자료의 값이라서', ok: false, fb: '평균과 같은 자료가 없을 수도 있어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const m = rand(6, 30), vals = around(m, rand(3, 5)), unit = pick(['개', '권', '번', '점']);
        return nq(`자료의 <b>평균</b>은?`, '자료의 평균은 얼마일까요?', row(vals, unit), m, ['모두 더해요.', '더한 값을 자료의 개수로 나눠요.'], v => +v === vals.reduce((a, b) => a + b, 0) ? '개수로 한 번 더 나눠요.' : null);
      }
      if (t === 1) {
        const m = rand(7, 25), vals = around(m, 4), k = rand(0, 3), hidden = vals[k];
        return nq(`평균 <b>${m}</b>일 때 <b>?</b>는?`, `네 수의 평균이 ${m}일 때 모르는 수는 얼마일까요?`, row(vals.map((x, j) => j === k ? '?' : x), ''), hidden, ['평균 × 4 = 네 수의 합이에요.', '합에서 아는 수를 빼요.'], v => +v === m && m !== hidden ? '평균이 아니라 모르는 수를 구해요.' : null);
      }
      if (t === 2) {
        const m = rand(7, 20), d = rand(1, 3), a = around(m, 4), b = around(m + d, 3), first = rand(0, 1) === 1;
        const [ga, gb] = first ? [b, a] : [a, b];
        return { prompt: '평균이 더 <b>큰</b> 모둠은?', say: '평균이 더 큰 모둠은 어디일까요?', visual: `<div style="width:100%"><div style="text-align:center;font-size:clamp(18px,2.6vmin,24px)">가 모둠</div>${row(ga, '개')}<div style="text-align:center;font-size:clamp(18px,2.6vmin,24px)">나 모둠</div>${row(gb, '개')}</div>`, kind: 'choice', choices: ['가 모둠', '나 모둠', '똑같아요'], answer: first ? '가 모둠' : '나 모둠', hints: ['모둠마다 평균을 구해요.', '사람 수가 달라 합만 보면 안 돼요.'] };
      }
      if (t === 3) {
        const [e, k] = pick(EVENTS);
        return { prompt: `<b>${e}.</b><br>일이 일어날 가능성은?`, say: `${e}. 이 일이 일어날 가능성을 골라요.`, visual: big('🎲'), kind: 'choice', choices: shuffle([WORDS[k], ...shuffle(WORDS.filter(w => w !== WORDS[k])).slice(0, 3)]), answer: WORDS[k], hints: ['절대 안 되는 일인지, 꼭 되는 일인지 먼저 봐요.'] };
      }
      if (t === 4) {
        const [r, b] = pick([[4, 0], [0, 4], [2, 2], [3, 3], [6, 0], [1, 1]]), want = rand(0, 1) ? '빨간' : '파란', k = want === '빨간' ? r : b;
        const ans = k === 0 ? '0' : k === r + b ? '1' : '2분의 1';
        return { prompt: `공 1개를 꺼낼 때<br><b>${want} 공</b>이 나올 가능성을<br>수로 나타내면?`, say: `공 한 개를 꺼낼 때 ${want} 공이 나올 가능성을 수로 나타내면 얼마일까요?`, visual: bag(r, b), kind: 'choice', choices: ['0', '2분의 1', '1'], answer: ans, hints: ['불가능하면 0, 확실하면 1이에요.', '반반이면 2분의 1이에요.'] };
      }
      const ks = shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 3), most = rand(0, 1) === 1, pickK = most ? Math.max(...ks) : Math.min(...ks), N = ['가', '나', '다'];
      return { prompt: `빨간색이 나올 가능성이<br>가장 <b>${most ? '높은' : '낮은'}</b> 회전판은?`, say: `빨간색이 나올 가능성이 가장 ${most ? '높은' : '낮은'} 회전판을 골라요.`, visual: `<svg viewBox="0 0 450 196" style="width:100%;max-width:clamp(260px,36vw,430px);display:block;margin:auto" role="img" aria-label="회전판 세 개">${ks.map((k, j) => spin(75 + j * 150, k, N[j])).join('')}</svg>`, kind: 'choice', choices: [...N], answer: N[ks.indexOf(pickK)], hints: ['빨간 칸이 차지하는 넓이를 견줘요.'] };
    },
  },
  title: '사람 수가 다른 두 모둠, 누가 더 잘했을까?',
  story: { art: story, text: '{name}, 다람이네와 너구리네가 바구니에 <em>공 넣기</em>를 했어요. 모둠의 사람 수가 달라요.', sub: '어느 모둠이 더 잘 넣었을까요?' },
  think: { art: story, q: '사람 수가 다를 때 <em>무엇으로</em> 견주어야 공평할까?', sub: '맞고 틀린 것은 없어요.', picks: ['넣은 공을 모두 더해요', '가장 잘한 사람을 봐요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '사탕 12개, 4명', 46)}${Array.from({ length: 12 }, (_, k) => `<circle cx="${145 + (k % 6) * 102}" cy="${210 + Math.floor(k / 6) * 100}" r="34" fill="#f472b6" stroke="#9d174d" stroke-width="5"/>`).join('')}`, '사탕 열두 개'), q: '먼저 아는 것! <em>12개</em>를 <em>4명</em>이 똑같이 나누면 한 명에 몇 개?', choices: ['3개', '4개', '8개'], answer: '3개', hint: '한 개씩 돌아가며 나눠 줘요.', fb: '맞아요! <em>12 ÷ 4 = 3</em>이에요.' },
  predict: {
    art: story, done: level,
    q: '<em>누구네</em>가 더 잘 넣었을까?', picks: ['다람이네', '너구리네', '똑같아요'], right: '너구리네',
    whys: ['모두 더해 봤어요', '한 사람 한 사람을 견줬어요', '기둥 높이를 눈으로 봤어요'], go: '🧱 고르게 나눠 보기',
    say: '고르게 하면 한 사람에 다람이네는 <em>4개</em>, 너구리네는 <em>5개</em>예요.', next: '견주는 방법 따져 보기 ▶', label: '더 잘 넣은 모둠 예상',
  },
  plans: {
    art: story,
    head: '두 모둠을 <em>네 가지</em> 방법으로 견주어 봐요.', items: PLA, label: '두 모둠 견주기',
    ask: { q: '✅ 공평한 두 방법의 <em>같은 점</em>은?', choices: ['한 사람당 몇 개인지 알아냈어요', '가장 큰 수를 골랐어요', '사람 수를 빼고 더했어요'], answer: '한 사람당 몇 개인지 알아냈어요', hint: '4와 5가 무엇을 뜻하는지 생각해요.', fb: '발견! 자료를 <em>고르게</em> 한 값을 <em>평균</em>이라고 해요.' },
  },
  explainArt: () => cream(`${tx(400, 66, '3, 5, 4, 4 의 평균', 46)}${towers(232, 362, A, AC, 66, 22)}${tx(400, 450, '(3+5+4+4) ÷ 4 = 4', 48, OR)}`, '네 자료의 평균'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return cream(`${head('평균: 고르게 한 값')}${towers(70, 340, A, AC, 56)}${tx(400, 250, '→', 70)}${towers(490, 340, [4, 4, 4, 4], AC, 56)}${tx(400, 450, '평균 4', 52, OR)}`, '블록을 고르게 하여 구한 평균');
    if (i === 1) return blue(`${head('평균 구하기')}${tx(400, 200, '자료 값을 모두 더하고', 46)}${tx(400, 280, '자료의 수로 나눠요', 46)}${tx(400, 410, '(6+4+5) ÷ 3 = 5', 62, BL)}`, '평균을 구하는 식');
    if (i === 2) return cream(`${head('평균으로 견주고 해석하기')}${tx(400, 200, '다람이네 평균 4개', 52, OR)}${tx(400, 310, '너구리네 평균 5개', 52, BL)}${tx(400, 430, '한 사람당 1개 더 넣었어요', 40, GR)}`, '두 모둠의 평균 비교');
    if (i === 3) return blue(`${head('평균으로 모르는 값 찾기')}${tx(400, 190, '평균 × 자료의 수 = 합', 50)}${tx(400, 310, '평균 5, 3명 → 합 15', 46, BL)}${tx(400, 420, '6 + 4 + ? = 15  →  ? = 5', 46, OR)}`, '평균을 이용해 모르는 값 찾기');
    if (i === 4) return cream(`${head('가능성을 말로')}<path d="M70 250H730" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${80 + k * 160}" cy="250" r="14" fill="${k < 2 ? BC : k > 2 ? AC : '#a3a3a3'}" stroke="${INK}" stroke-width="4"/>`).join('')}${tx(95, 200, '불가능', 34, BL)}${tx(240, 330, '아닐 것 같다', 30)}${tx(400, 200, '반반', 34)}${tx(560, 330, '일 것 같다', 30)}${tx(710, 200, '확실', 34, OR)}${tx(400, 440, '오른쪽일수록 잘 일어나요', 40, GR)}`, '가능성의 다섯 가지 말');
    if (i === 5) return blue(`${head('가능성을 수로')}<path d="M100 260H700" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${[[100, '0', '불가능'], [400, '2분의 1', '반반'], [700, '1', '확실']].map(([x, n, w]) => `<circle cx="${x}" cy="260" r="16" fill="${AC}" stroke="${INK}" stroke-width="4"/>${tx(x, 210, n, 44, OR)}${tx(x, 340, w, 36)}`).join('')}${tx(400, 450, '0과 1 사이의 수', 40, GR)}`, '가능성을 0, 2분의 1, 1로 나타내기');
    return cream(`${head('가능성을 보고 판단하기')}<g transform="translate(175 130) scale(1.9)">${spin(0, 2, '')}${spin(230, 6, '')}</g>${tx(175, 450, '가: 잘 안 나와요', 34)}${tx(612, 450, '나: 잘 나와요', 34, OR)}`, '빨간 칸이 다른 두 회전판');
  },
  cards: [
    { t: '자료의 값을 <em>고르게</em> 한 수가 <em>평균</em>이에요.' },
    { t: '평균은 자료 값을 <em>모두 더한 뒤</em> 자료의 <em>수로 나눠</em> 구해요.' },
    { t: '개수가 다른 자료는 <em>평균</em>으로 견주면 공평해요.' },
    { t: '<em>평균 × 자료의 수</em>는 합이에요. 모르는 값을 찾을 수 있어요.' },
    { t: '일이 일어날 가능성은 <em>불가능하다, ~아닐 것 같다, 반반이다, ~일 것 같다, 확실하다</em>로 말해요.', say: '일이 일어날 가능성은 불가능하다, 아닐 것 같다, 반반이다, 일 것 같다, 확실하다로 말해요.' },
    { t: '가능성은 <em>0, 2분의 1, 1</em> 같은 수로도 나타내요.', say: '가능성은 영, 이분의 일, 일 같은 수로도 나타내요.' },
    { t: '가능성을 따져 보면 <em>어느 쪽을 고를지</em> 판단할 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: level, q: '다람이에게 <em>평균</em>이 무엇인지 알려 줄래?', sub: '“고르게”라는 말도 써 봐요.', picks: ['자료를 고르게 한 값이야', '자료 중 가장 큰 값이야', '아직 잘 모르겠어요'] },
  wonder: ['평균이 8살이면 모두 8살일까?', '일기 예보의 “비 올 확률”은 무슨 뜻일까?', '우리 가족 평균 키는 얼마일까?', '지금은 없어요'],
  names: { count: '12개를 4명이 나누기 (앞에서 배운 것)', same: '공평한 두 방법의 같은 점' },
  tips: ['일주일 동안 읽은 쪽수의 평균 구해 보기', '“반반이야?” “확실해?”로 가능성 말해 보기', '주사위를 여러 번 던져 결과 적어 보기'],
  notes: ['공 넣기 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「평균과 가능성」 ([6수04-01], [6수04-04] ~ [6수04-06]).'],
});

})();
