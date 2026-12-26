/* 4-1 6단원 「막대그래프」 — 지도서 흐름: 막대그래프 알기 → 나타내기 → 자료 모아 나타내고 해석 → 문제 해결 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';
const NAMES = ['도토리', '밤', '산딸기', '버섯'], VALS = [12, 8, 16, 6], COL = ['#b45309', '#92400e', '#e11d48', '#a16207'];

/* 세로 막대그래프: cells[i] 칸, 눈금 한 칸 k. 수는 0과 5칸마다만 적어요 */
const chart = (names, cells, k, o = {}) => {
  const n = o.max || Math.max(10, ...cells), x0 = 120, y0 = 430, h_ = 330 / n, w = 640 / names.length;
  let g = o.title ? tx(410, 48, o.title, 36) : '';
  for (let i = 0; i <= n; i++) g += `<line x1="${x0}" y1="${y0 - i * h_}" x2="${x0 + 640}" y2="${y0 - i * h_}" stroke="${i ? '#cbd5e1' : INK}" stroke-width="${i % 5 ? 2 : 3}"/>`;
  for (let i = 0; i <= n; i += 5) g += tx(x0 - 34, y0 - i * h_ + 11, i * k, 32);
  g += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - n * h_}" stroke="${INK}" stroke-width="4"/>${tx(x0 - 34, y0 - n * h_ - 30, o.unit || '(명)', 28)}`;
  cells.forEach((c, i) => { g += `<rect x="${x0 + i * w + w * .22}" y="${y0 - c * h_}" width="${w * .56}" height="${c * h_}" fill="${(o.col || COL)[i % 4]}" opacity=".9"/>${tx(x0 + i * w + w / 2, y0 + 46, names[i], 32)}`; });
  return g;
};
/* 표 */
const table = (y = 150) => {
  const xs = [60, 240, 370, 500, 630, 760], cell = (i, j, t, c) => `<rect x="${xs[i]}" y="${y + j * 90}" width="${xs[i + 1] - xs[i]}" height="90" fill="${c}" stroke="${INK}" stroke-width="3"/>${tx((xs[i] + xs[i + 1]) / 2, y + j * 90 + 57, t, 34)}`;
  return ['간식', ...NAMES].map((t, i) => cell(i, 0, t, '#fde68a')).join('') + ['친구 수(명)', ...VALS].map((t, i) => cell(i, 1, t, '#fff')).join('');
};
/* 가로 막대그래프 */
const side = () => {
  let g = tx(400, 48, '좋아하는 간식별 친구 수', 36);
  for (let i = 0; i <= 8; i++) g += `<line x1="${200 + i * 65}" y1="80" x2="${200 + i * 65}" y2="420" stroke="${i ? '#cbd5e1' : INK}" stroke-width="${i % 5 ? 2 : 3}"/>`;
  g += tx(200, 460, '0', 32) + tx(525, 460, '10', 32) + tx(750, 460, '(명)', 30);
  NAMES.forEach((n, i) => { g += `${tx(110, 135 + i * 82, n, 34)}<rect x="200" y="${102 + i * 82}" width="${VALS[i] / 2 * 65}" height="46" fill="${COL[i]}"/>`; });
  return g;
};
/* 눈금 간격이 들쭉날쭉한 그래프 */
const bad = () => {
  const ys = [430, 390, 350, 200, 160, 120], lab = [0, 2, 4, 6, 8, 16];
  let g = tx(410, 48, '눈금이 들쭉날쭉한 그래프', 36);
  ys.forEach((y, i) => { g += `<line x1="120" y1="${y}" x2="760" y2="${y}" stroke="${i ? '#cbd5e1' : INK}" stroke-width="3"/>${tx(86, y + 11, lab[i], 32, i === 3 || i === 5 ? RED : INK)}`; });
  [120, 110, 120, 200].forEach((v, i) => { const h_ = [290, 270, 310, 230][i]; g += `<rect x="${155 + i * 160}" y="${430 - h_}" width="90" height="${h_}" fill="${COL[i]}" opacity=".9"/>${tx(200 + i * 160, 476, NAMES[i], 32)}`; });
  return g;
};
const main = o => chart(NAMES, VALS.map(v => v / 2), 2, Object.assign({ title: '좋아하는 간식별 친구 수' }, o));

const PLA = {
  tbl: { btn: '📋 표로 보기', name: '표', ok: false, result: '수를 하나씩 견줘야 해요', note: '정확한 수는 잘 보여요', art: () => blue(`${tx(400, 90, '좋아하는 간식별 친구 수', 40)}${table(160)}`, '간식 표') },
  ver: { btn: '📊 세로 막대로 나타내기', name: '세로 막대그래프', ok: true, result: '한눈에 비교돼요', note: '눈금 한 칸이 2명', art: () => blue(main(), '세로 막대그래프') },
  hor: { btn: '↔️ 가로 막대로 나타내기', name: '가로 막대그래프', ok: true, result: '한눈에 비교돼요', note: '눕혀도 길이로 견줘요', art: () => blue(side(), '가로 막대그래프') },
  odd: { btn: '🌀 눈금 간격을 마음대로', name: '들쭉날쭉 눈금', ok: false, result: '길이가 수와 안 맞아요', note: '눈금은 똑같은 간격으로', art: () => blue(bad(), '눈금이 잘못된 그래프') },
};

/* 연습 문제 */
const SETS = [
  { t: '좋아하는 운동별 학생 수', n: ['축구', '수영', '줄넘기', '피구'], u: '(명)', one: '명' },
  { t: '모은 재활용품 개수', n: ['병', '캔', '종이', '상자'], u: '(개)', one: '개' },
  { t: '좋아하는 계절별 학생 수', n: ['봄', '여름', '가을', '겨울'], u: '(명)', one: '명' },
];
const sample = () => { const s = pick(SETS), k = pick([1, 2, 5, 10]), cells = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); return { s, k, cells, vals: cells.map(c => c * k), art: `<svg viewBox="0 0 800 500" style="width:100%;max-width:460px;display:block;margin:auto">${chart(s.n, cells, k, { title: s.t, unit: s.u })}</svg>` }; };

room({
  unit: {
    id: 'm416', s: 1, name: '막대그래프', icon: '📊',
    concept: '막대그래프는 조사한 수를 막대의 길이로 나타내요. 눈금 한 칸이 얼마인지 먼저 보면 한눈에 비교할 수 있어요.',
    explore() {
      const cells = [0, 0, 0, 0], want = VALS.map(v => v / 2);
      const el = h(`<div style="width:100%;max-width:clamp(290px,45vw,440px);margin:auto;text-align:center">
        <div style="font-size:14px">${NAMES.map((n, i) => `${n} <b>${VALS[i]}</b>`).join(' · ')} (명)</div>
        <svg viewBox="0 0 800 500" style="width:100%;height:auto;display:block"></svg>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding-left:12%;padding-right:3%">${NAMES.map((n, i) => `<div style="display:flex;gap:2px;justify-content:center"><button class="bigbtn alt" data-i="${i}" data-d="-1" aria-label="${n} 한 칸 내리기" style="margin:0;font-size:clamp(18px,2.4vw,24px);padding:clamp(6px,1vw,10px) 0;min-width:0;flex:1">−</button><button class="bigbtn alt" data-i="${i}" data-d="1" aria-label="${n} 한 칸 올리기" style="margin:0;font-size:clamp(18px,2.4vw,24px);padding:clamp(6px,1vw,10px) 0;min-width:0;flex:1">＋</button></div>`).join('')}</div></div>`);
      const draw = () => { $('svg', el).innerHTML = chart(NAMES, cells, 2, { max: 10 }); };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i, v = cells[i] + +b.dataset.d; if (v < 0 || v > 10) return; cells[i] = v; SFX.tap(); draw(); });
      return {
        prompt: '표를 보고 막대를 완성해요.<br><b>눈금 한 칸은 2명</b>이에요.', visual: el, kind: 'check', checkLabel: '다 그렸어요 ✔', check: () => want.every((v, i) => cells[i] === v),
        hints: ['한 칸이 2명이면, 12명은 몇 칸일까?', '친구 수를 2씩 세어 가며 칸을 올려요.', '도토리는 6칸이에요.'],
        wrong: () => cells.every((c, i) => c === Math.min(10, VALS[i])) ? '한 칸은 1명이 아니라 2명이에요.' : null,
      };
    },
    explain: { q: '눈금 한 칸을 <b>1명이 아니라 2명</b>으로 하면 뭐가 좋을까?', c: [
      { t: '수가 커도 그래프가 너무 길어지지 않아서', ok: true, fb: '맞아요! 가장 큰 수까지 나타낼 수 있게 눈금 한 칸의 크기를 정해요.' },
      { t: '친구 수가 두 배로 늘어나서', ok: false, fb: '눈금을 바꿔도 친구 수는 그대로예요.' },
      { t: '막대 색이 예뻐져서', ok: false, fb: '눈금은 수를 나타내는 약속이에요.' }] },
    gen(lv, i) {
      const t = i % 6, { s, k, cells, vals, art } = sample(), a = rand(0, 3);
      if (t === 0) return { prompt: `<b>${s.n[a]}</b> 막대는<br>몇 ${s.one}일까?`, say: `${s.n[a]} 막대는 몇 ${s.one}일까요?`, visual: art, kind: 'num', answer: vals[a], hints: [`눈금 5칸이 ${5 * k}${josa(5 * k, '이에요', '예요')}. 한 칸은?`, '막대가 몇 칸인지 세어요.'], wrong: v => k > 1 && +v === cells[a] ? `눈금 한 칸이 ${k}${s.one}${josa(s.one, '이에요', '예요')}.` : null };
      if (t === 1) { const most = pick([true, false]), v = (most ? Math.max : Math.min)(...vals); return { prompt: `<b>가장 ${most ? '많은' : '적은'}</b> 것은?`, visual: art, kind: 'choice', choices: s.n.slice(), answer: s.n[vals.indexOf(v)], hints: [`막대가 가장 ${most ? '긴' : '짧은'} 것을 찾아요.`] }; }
      if (t === 2) { const b = (a + rand(1, 3)) % 4, [p, q] = vals[a] > vals[b] ? [a, b] : [b, a]; return { prompt: `<b>${s.n[p]}</b>, <b>${s.n[q]}</b><br>두 수의 <b>차</b>는?`, say: `${s.n[p]}, ${s.n[q]}. 두 수의 차는 얼마일까요?`, visual: art, kind: 'num', answer: vals[p] - vals[q], hints: ['두 막대의 길이가 몇 칸 차이 날까?', `눈금 한 칸은 ${k}${s.one}${josa(s.one, '이에요', '예요')}.`], wrong: v => k > 1 && +v === cells[p] - cells[q] ? '그건 칸의 차이예요. 한 칸의 크기를 곱해요.' : null }; }
      if (t === 3) { const u = pick([2, 5, 10]), c = rand(3, 9); return { prompt: `눈금 한 칸이 <b>${u}명</b>일 때<br><b>${u * c}명</b>은 몇 칸?`, visual: '<div class="mbig">📊</div>', kind: 'num', answer: c, hints: [`${u}씩 몇 번 세면 ${u * c}일까?`], wrong: v => +v === u * c ? '그건 사람 수예요. 칸 수를 물었어요.' : null }; }
      if (t === 4) { const u = pick([2, 5, 10, 20]), c = pick([5, 10]); return { prompt: `눈금 <b>${c}칸</b>이 <b>${u * c}명</b>이면<br>한 칸은 몇 명?`, visual: '<div class="mbig">📏</div>', kind: 'num', answer: u, hints: [`${u * c}명을 ${c}칸에 똑같이 나눠요.`] }; }
      return { prompt: `모두 합하면<br>몇 ${s.one}일까?`, visual: art, kind: 'num', digits: 4, answer: vals.reduce((x, y) => x + y, 0), hints: ['막대 하나씩 수를 읽어요.', '네 수를 차례로 더해요.'] };
    },
  },
  title: '어떤 간식이 가장 인기일까?',
  story: {
    art: () => cream(`${tx(400, 90, '숲 친구 42명의 좋아하는 간식', 40)}${table(160)}`, '간식 표'),
    text: '{name}, 다람이가 숲 친구들에게 <em>좋아하는 간식</em>을 물어 표로 정리했어요.',
    sub: '어떤 간식이 얼마나 인기인지 한눈에 보고 싶어요.',
  },
  think: { art: () => cream(`${tx(400, 90, '숲 친구 42명의 좋아하는 간식', 40)}${table(160)}`, '간식 표'), q: '<em>한눈에 비교</em>하려면 어떻게 나타낼까?', sub: '맞고 틀린 것은 없어요.', picks: ['간식 그림을 세어 그려요', '칸을 쌓아 올려요', '표를 크게 써요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '좋아하는 간식별 친구 수', 40)}${table(160)}`, '간식 표'), q: '먼저 아는 것! 표에서 <em>산딸기</em>를 고른 친구는?', choices: ['12명', '16명', '8명'], answer: '16명', hint: '산딸기 아래 칸을 봐요.', fb: '맞아요! <em>16명</em>이에요.' },
  predict: {
    art: () => cream(`${chart(['도토리'], [6], 1, { max: 10, title: '눈금 한 칸이 2명이라면?', unit: ' ' }).replace(/<text[^>]*>(5|10)<\/text>/g, '')}`, '여섯 칸짜리 막대'),
    done: () => cream(`${chart(['도토리'], [6], 2, { max: 10, title: '눈금 한 칸 2명 × 6칸' })}${tx(695, 250, '12명', 52, OR)}`, '열두 명을 나타내는 막대'),
    q: '눈금 한 칸이 <em>2명</em>일 때, 막대가 <em>6칸</em>이면 몇 명일까?', picks: ['6명', '12명', '3명'], right: '12명',
    whys: ['2씩 6번 세어서', '칸 수만 세어서', '반으로 나눠서'], go: '🔢 2씩 세어 보기',
    say: '2, 4, 6, 8, 10, <em>12</em>. 한 칸이 2명이라 <em>12명</em>이에요.', next: '여러 모양으로 나타내기 ▶', label: '눈금 읽기 예상',
  },
  plans: {
    art: () => blue(`${tx(400, 90, '좋아하는 간식별 친구 수', 40)}${table(160)}`, '간식 표'),
    head: '같은 자료를 <em>네 가지</em>로 나타내 봐요.', items: PLA, label: '간식 자료 나타내기',
    ask: { q: '✅ 두 막대그래프의 <em>같은 점</em>은?', choices: ['막대 길이로 수를 나타내요', '막대 색이 수를 나타내요', '표보다 친구가 많아져요'], answer: '막대 길이로 수를 나타내요', hint: '막대가 긴 간식은 친구가 어땠나요?', fb: '발견! <em>막대그래프</em>는 <em>막대의 길이</em>로 수를 나타내요.' },
  },
  explainArt: () => blue(main(), '눈금 한 칸이 2명인 막대그래프'),
  concept: i => {
    if (i === 0) return blue(main(), '막대그래프');
    if (i === 1) return cream(`${tx(400, 110, '가로: 간식 종류', 52, BL)}${tx(400, 230, '세로: 친구 수', 52, BL)}${tx(400, 350, '눈금 한 칸: 2명', 56, OR)}`, '먼저 볼 것');
    if (i === 2) return blue(main(), '막대의 길이 비교');
    if (i === 3) return cream(`${['① 가로와 세로 정하기', '② 눈금 한 칸의 크기 정하기', '③ 가장 큰 수까지 눈금 만들기', '④ 수만큼 막대 그리기', '⑤ 알맞은 제목 쓰기'].map((s, k) => tx(400, 90 + k * 85, s, 40, k === 1 ? OR : INK)).join('')}`, '그리는 순서');
    if (i === 4) return blue(`${tx(400, 100, '표', 56, BL)}${tx(400, 180, '정확한 수와 합계', 46)}${tx(400, 320, '막대그래프', 56, OR)}${tx(400, 400, '많고 적음을 한눈에', 46)}`, '표와 막대그래프');
    if (i === 5) return cream(chart(['축구', '수영', '줄넘기', '피구'], [8, 4, 6, 3], 5, { max: 10, title: '눈금 한 칸이 5명인 그래프' }), '눈금 한 칸이 5명');
    return blue(`${tx(400, 110, '산딸기가 가장 많아요', 48, OR)}${tx(400, 220, '밤보다 8명 많아요', 48)}${tx(400, 330, '버섯이 가장 적어요', 48)}${tx(400, 440, '→ 잔치 간식을 정할 때 써요', 40, BL)}`, '그래프로 알 수 있는 것');
  },
  cards: [
    { t: '조사한 수를 <em>막대 모양</em>으로 나타낸 그래프가 <em>막대그래프</em>예요.' },
    { t: '가로와 세로가 무엇인지, <em>눈금 한 칸</em>이 얼마인지 먼저 봐요.' },
    { t: '<em>막대가 길수록</em> 수가 커요. 한눈에 비교할 수 있어요.' },
    { t: '그릴 때는 가장 큰 수까지 나타낼 수 있게 <em>눈금</em>을 정해요.' },
    { t: '표는 <em>정확한 수</em>, 막대그래프는 <em>비교</em>하기에 편해요.' },
    { t: '눈금 한 칸은 1명, 2명, 5명, 10명처럼 <em>다를 수</em> 있어요.' },
    { t: '그래프를 읽고 <em>무엇을 할지 정할</em> 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(main(), '간식 막대그래프'), q: '다람이에게 <em>막대그래프 읽는 법</em>을 알려 줄래?', sub: '“눈금”이라는 말도 써 봐요.', picks: ['눈금 한 칸이 얼마인지 보고 막대 길이를 읽어', '막대 색을 보면 돼', '칸 수가 늘 사람 수야', '아직 잘 모르겠어요'] },
  wonder: ['선으로 잇는 그래프도 있을까?', '아주 큰 수는 어떻게 나타낼까?', '우리 집에서는 무엇을 조사해 볼까?', '지금은 없어요'],
  names: { count: '표에서 수 읽기 (앞에서 배운 것)', same: '두 막대그래프의 같은 점' },
  tips: ['가족이 좋아하는 과일을 조사해 모눈종이에 막대로 그려 보기', '“눈금 한 칸이 얼마야?”를 먼저 물어보기', '그래프를 보고 알 수 있는 것을 하나씩 말하기'],
  notes: ['간식 조사 자료는 지어낸 예시예요.', '교육과정: 4학년 1학기 「막대그래프」.'],
});

})();
