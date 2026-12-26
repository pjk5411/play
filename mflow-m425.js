/* 4-2 5단원 「꺾은선그래프」 — 지도서 흐름: 알아봐요 → 나타내요 → 자료 모아 나타내고 해석 → 문제 해결 → 알맞은 그래프 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';
const HOURS = ['9시', '11시', '13시', '15시', '17시'], TEMP = [12, 16, 20, 18, 14];

/* 꺾은선그래프: cells[i] 칸(null 이면 점 없음), 눈금 한 칸 k */
const chart = (names, cells, k, o = {}) => {
  const n = o.max || 10, base = o.base || 0, x0 = 130, y0 = 420, h_ = 320 / n, w = 640 / names.length;
  const X = i => x0 + i * w + w / 2, Y = c => y0 - c * h_;
  let g = o.title ? tx(410, 46, o.title, 34) : '';
  for (let i = 0; i <= n; i++) g += `<line x1="${x0}" y1="${Y(i)}" x2="${x0 + 640}" y2="${Y(i)}" stroke="${i ? '#cbd5e1' : INK}" stroke-width="${i % 5 ? 2 : 3}"/>`;
  for (let i = 0; i <= n; i += 5) g += tx(x0 - 38, Y(i) + 11, i || !base ? base + i * k : '', 32);
  if (base) g += `<path d="M${x0 - 20} ${y0 - 4} q10 -12 20 0 t20 0 M${x0 - 20} ${y0 + 10} q10 -12 20 0 t20 0" fill="none" stroke="${INK}" stroke-width="4"/>${tx(x0 - 38, y0 + 44, '0', 32)}`;
  g += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(n)}" stroke="${INK}" stroke-width="4"/>${tx(x0 - 38, Y(n) - 28, o.unit || '(°C)', 28)}`;
  names.forEach((nm, i) => { g += `<line x1="${X(i)}" y1="${y0}" x2="${X(i)}" y2="${Y(n)}" stroke="#e2e8f0" stroke-width="2"/>${tx(X(i), y0 + 50, nm, 32)}`; });
  const pts = cells.map((c, i) => c == null ? null : [X(i), Y(c)]);
  if (o.bar) return g + pts.map(p => p ? `<rect x="${p[0] - w * .26}" y="${p[1]}" width="${w * .52}" height="${y0 - p[1]}" fill="${BL}" opacity=".85"/>` : '').join('');
  if (!o.noline) for (let i = 1; i < pts.length; i++) if (pts[i - 1] && pts[i]) g += `<line x1="${pts[i - 1][0]}" y1="${pts[i - 1][1]}" x2="${pts[i][0]}" y2="${pts[i][1]}" stroke="${OR}" stroke-width="7" stroke-linecap="round"/>`;
  return g + pts.map(p => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${OR}" stroke="#fff" stroke-width="3"/>` : '').join('');
};
const cellsOf = TEMP.map(v => v / 2);
const main = o => chart(HOURS, cellsOf, 2, Object.assign({ title: '숲의 하루 기온' }, o));
/* 표 */
const table = (y = 150) => {
  const xs = [40, 215, 326, 437, 548, 659, 770], cell = (i, j, t, c) => `<rect x="${xs[i]}" y="${y + j * 90}" width="${xs[i + 1] - xs[i]}" height="90" fill="${c}" stroke="${INK}" stroke-width="3"/>${tx((xs[i] + xs[i + 1]) / 2, y + j * 90 + 57, t, 32)}`;
  return ['시각', ...HOURS].map((t, i) => cell(i, 0, t, '#fde68a')).join('') + ['기온(°C)', ...TEMP].map((t, i) => cell(i, 1, t, '#fff')).join('');
};

const PLA = {
  tbl: { btn: '📋 표로 보기', name: '표', ok: false, result: '변화가 한눈에 안 보여요', note: '정확한 수는 잘 보여요', art: () => blue(`${tx(400, 90, '숲의 하루 기온', 40)}${table(160)}`, '기온 표') },
  bar: { btn: '📊 막대그래프', name: '막대그래프', ok: true, result: '높낮이를 견줘요', note: '변하는 흐름은 덜 보여요', art: () => blue(main({ bar: true }), '기온 막대그래프') },
  line: { btn: '📈 점을 선으로 잇기', name: '꺾은선그래프', ok: true, result: '변화가 한눈에 보여요', note: '기울기로 알 수 있어요', art: () => blue(main(), '기온 꺾은선그래프') },
  wave: { btn: '〰️ 물결선 넣기', name: '물결선 그래프', ok: true, result: '작은 변화가 크게 보여요', note: '0~10은 줄였어요', art: () => blue(chart(HOURS, TEMP.map(v => v - 10), 1, { base: 10, max: 10, title: '물결선을 넣은 그래프' }), '물결선을 넣은 꺾은선그래프') },
};

/* 연습 */
const sample = () => {
  const s = pick([{ t: '하루 기온', u: '(°C)', one: '°C', n: ['9시', '11시', '13시', '15시', '17시'] }, { t: '강낭콩 키', u: '(cm)', one: 'cm', n: ['1일', '3일', '5일', '7일', '9일'] }, { t: '저금한 돈', u: '(개)', one: '개', n: ['월', '화', '수', '목', '금'] }]);
  const k = pick(s.one === '°C' ? [1, 2] : [1, 2, 5]);
  let c; do { c = Array.from({ length: 5 }, () => rand(1, 10)); if (s.one === '°C') { c = [rand(3, 8)]; for (let j = 1; j < 5; j++) c.push(Math.max(1, Math.min(10, c[j - 1] + pick([-3, -2, -1, 1, 2, 3])))); } if (s.one === 'cm') c.sort((a, b) => a - b); } while (new Set(c).size < 4 || c.every((v, i) => !i || Math.abs(v - c[i - 1]) < 2));
  return { s, k, c, v: c.map(x => x * k), art: `<svg viewBox="0 0 800 500" style="width:100%;max-width:460px;display:block;margin:auto">${chart(s.n, c, k, { title: s.t === '저금한 돈' ? '모은 구슬 수' : s.t, unit: s.u })}</svg>` };
};
const ch = (prompt, answer, others, hints, visual) => ({ prompt, kind: 'choice', choices: [answer, ...others], answer, hints, visual, label: o => `<span class="m425c">${o}</span>`, say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') });

room({
  css: '.choices.mch:has(.m425c){grid-template-columns:minmax(0,1fr)}',
  unit: {
    id: 'm425', s: 2, name: '꺾은선그래프', icon: '📈',
    concept: '시간에 따라 변하는 수를 점으로 찍고 선분으로 이으면 꺾은선그래프예요. 선의 기울기로 변화를 알 수 있어요.',
    explore() {
      const want = cellsOf, cells = [0, 0, 0, 0, 0];
      const el = h(`<div style="width:100%;max-width:clamp(290px,42vw,440px);margin:auto;text-align:center">
        <div style="font-size:13px">${HOURS.map((t, i) => `${t} <b>${TEMP[i]}</b>`).join(' · ')} (°C)</div>
        <svg viewBox="0 0 800 480" style="width:100%;max-width:clamp(260px,30vw,340px);height:auto;display:block;margin:auto"></svg>
        <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3px;padding-left:12%">${HOURS.map((t, i) => `<div style="display:flex;flex-direction:column;gap:2px"><button class="bigbtn alt" data-i="${i}" data-d="1" aria-label="${t} 점 올리기" style="margin:0;font-size:17px;padding:5px 0;min-width:0">▲</button><button class="bigbtn alt" data-i="${i}" data-d="-1" aria-label="${t} 점 내리기" style="margin:0;font-size:17px;padding:5px 0;min-width:0">▼</button></div>`).join('')}</div></div>`);
      const draw = () => { $('svg', el).innerHTML = chart(HOURS, cells, 2, { max: 10 }); };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i, v = cells[i] + +b.dataset.d; if (v < 0 || v > 10) return; cells[i] = v; SFX.tap(); draw(); });
      return {
        prompt: '표를 보고 점을 옮겨요.<br><b>눈금 한 칸은 2°C</b>예요.', visual: el, kind: 'check', checkLabel: '다 그렸어요 ✔', check: () => want.every((v, i) => cells[i] === v),
        hints: ['한 칸이 2°C면, 12°C는 몇 칸일까?', '시각마다 점을 올려 기온에 맞춰요.', '9시는 6칸이에요.'],
        wrong: () => cells.every((c, i) => c === Math.min(10, TEMP[i])) ? '한 칸은 1°C가 아니라 2°C예요.' : null,
      };
    },
    explain: { q: '점과 점을 <b>선분으로 잇는</b> 까닭은 뭘까?', c: [
      { t: '시간이 흐르며 변하는 모습을 보려고', ok: true, fb: '맞아요! 선이 올라가면 늘고, 내려가면 준 것을 바로 알 수 있어요.' },
      { t: '점이 떨어지지 않게 묶으려고', ok: false, fb: '선의 모양이 무엇을 알려 주는지 생각해 봐요.' },
      { t: '수를 더하려고', ok: false, fb: '선분은 더하기 기호가 아니라 변화를 보여 줘요.' }] },
    gen(lv, i) {
      const t = i % 6, { s, k, c, v, art } = sample();
      if (t === 0) { const a = rand(0, 4); return { prompt: `<b>${s.n[a]}</b>의 값은<br>몇 ${s.one}일까?`, say: `${s.n[a]}의 값은 몇일까요?`, visual: art, kind: 'num', answer: v[a], hints: [`눈금 5칸이 ${5 * k}${josa(5 * k, '이에요', '예요')}. 한 칸은?`, '점이 몇 칸 높이에 있는지 세어요.'], wrong: x => k > 1 && +x === c[a] ? `눈금 한 칸이 ${k}${josa(k, '이에요', '예요')}.` : null }; }
      if (t === 1) { const hi = Math.max(...v); if (v.filter(x => x === hi).length > 1) return this.gen(lv, i); return ch('값이 <b>가장 큰</b> 때는?', s.n[v.indexOf(hi)], shuffle(s.n.filter((_, j) => v[j] !== hi)).slice(0, 3), ['점이 가장 높은 곳을 찾아요.'], art); }
      if (t === 2) { const d = [1, 2, 3, 4].map(j => Math.abs(v[j] - v[j - 1])), mx = Math.max(...d); if (d.filter(x => x === mx).length > 1) return this.gen(lv, i); const lab = d.map((_, j) => `${s.n[j]}~${s.n[j + 1]}`); return ch('값이 <b>가장 많이 변한</b><br>때는?', lab[d.indexOf(mx)], lab.filter((_, j) => j !== d.indexOf(mx)), ['선이 가장 많이 기울어진 곳을 찾아요.'], art); }
      if (t === 3) { const j = rand(0, 3); if (s.one === '개' || Math.abs(c[j + 1] - c[j]) < 2) return this.gen(lv, i); const lo = Math.min(v[j], v[j + 1]), hi = Math.max(v[j], v[j + 1]), mid = (lo + hi) / 2, u = s.one; return ch(`<b>${s.n[j]}</b>${josa(s.n[j], '과', '와')} <b>${s.n[j + 1]}</b>의<br>가운데 때는 얼마쯤일까?`, `${mid} ${u}`, [...new Set([hi + (hi - lo), Math.max(0, lo - (hi - lo)), lo + hi, hi + 2 * (hi - lo), hi + 3 * (hi - lo)])].filter(x => x !== mid).slice(0, 3).map(x => `${x} ${u}`), ['두 점을 이은 선의 가운데를 봐요.', `${lo}${josa(lo, '과', '와')} ${hi} 사이예요.`], art); }
      if (t === 4) { const j = rand(0, 3), a = j, b = j + 1; if (v[a] === v[b]) return this.gen(lv, i); const up = v[b] > v[a]; return { prompt: `<b>${s.n[a]}</b>부터 <b>${s.n[b]}</b>까지<br>몇 ${s.one} <b>${up ? '늘었' : '줄었'}</b>을까?`, say: `${s.n[a]}부터 ${s.n[b]}까지 얼마나 ${up ? '늘었을까요' : '줄었을까요'}?`, visual: art, kind: 'num', answer: Math.abs(v[b] - v[a]), hints: ['두 점이 몇 칸 차이 날까?', `눈금 한 칸은 ${k}${s.one}예요.`], wrong: x => k > 1 && +x === Math.abs(c[b] - c[a]) ? '그건 칸의 차이예요. 한 칸의 크기를 곱해요.' : null }; }
      const [q, a] = pick([['하루 동안<br>교실 온도의 변화', '꺾은선그래프'], ['반 친구들이<br>좋아하는 과일', '막대그래프'], ['1년 동안<br>내 키의 변화', '꺾은선그래프'], ['학년별<br>안경 쓴 학생 수', '막대그래프']]);
      return ch(`<b>${q}</b>${josa(q, '을', '를')}<br>나타내기 알맞은 것은?`, a, [a === '막대그래프' ? '꺾은선그래프' : '막대그래프'], ['시간에 따라 변하나요, 항목끼리 견주나요?'], '<div class="mbig">🤔</div>');
    },
  },
  title: '12시의 기온은 알 수 있을까?',
  story: {
    art: () => cream(`${tx(400, 90, '숲의 하루 기온', 40)}${table(160)}`, '기온 표'),
    text: '{name}, 다람이가 숲의 <em>기온</em>을 두 시간마다 재어 표로 적었어요.',
    sub: '그런데 12시는 안 쟀대요. 알 수 있을까요?',
  },
  think: { art: () => cream(`${tx(400, 90, '숲의 하루 기온', 40)}${table(160)}`, '기온 표'), q: '<em>기온이 변하는 모습</em>을 어떻게 보면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['표를 계속 읽어요', '막대로 그려요', '점을 찍어 이어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '숲의 하루 기온', 40)}${table(160)}`, '기온 표'), q: '먼저 아는 것! <em>13시</em>의 기온은?', choices: ['16°C', '20°C', '18°C'], answer: '20°C', hint: '13시 아래 칸을 봐요.', fb: '맞아요! <em>20°C</em>예요.' },
  predict: {
    art: () => cream(main({ title: '12시는 몇 °C쯤일까?' }), '기온 꺾은선그래프'),
    done: () => cream(`${main({ title: '11시와 13시 사이를 봐요' })}<circle cx="386" cy="132" r="14" fill="none" stroke="${RED}" stroke-width="7"/>${tx(312, 118, '약 18°C', 36, RED)}`, '12시 기온 짐작'),
    q: '<em>12시</em>의 기온은 얼마쯤이었을까?', picks: ['12°C', '18°C', '26°C'], right: '18°C',
    whys: ['11시와 13시 사이니까', '점을 이은 선을 보고', '그냥 낮이라서'], go: '🔍 선을 따라가 보기',
    say: '11시 16°C와 13시 20°C의 가운데라서 <em>약 18°C</em>예요. 정확한 값은 재 봐야 알아요.', next: '여러 모양으로 보기 ▶', label: '중간 기온 짐작',
  },
  plans: {
    art: () => blue(`${tx(400, 90, '숲의 하루 기온', 40)}${table(160)}`, '기온 표'),
    head: '같은 기온을 <em>네 가지</em>로 나타내 봐요.', items: PLA, label: '기온 나타내기',
    ask: { q: '✅ 꺾은선그래프에서 <em>가장 많이 변한 때</em>는 어떻게 알까?', choices: ['선이 가장 많이 기울어진 곳', '점이 가장 높은 곳', '눈금이 가장 큰 곳'], answer: '선이 가장 많이 기울어진 곳', hint: '선이 평평하면 변화가 있을까요?', fb: '발견! <em>선이 많이 기울수록</em> 많이 변한 거예요.' },
  },
  explainArt: () => blue(main(), '기온 꺾은선그래프'),
  concept: i => {
    if (i === 0) return blue(main(), '꺾은선그래프');
    if (i === 1) return cream(`${tx(400, 110, '가로: 시각', 52, BL)}${tx(400, 230, '세로: 기온', 52, BL)}${tx(400, 350, '눈금 한 칸: 2°C', 56, OR)}`, '먼저 볼 것');
    if (i === 2) return blue(`${[[130, 330, 270, 130, '늘어요'], [330, 230, 470, 230, '그대로'], [530, 130, 670, 330, '줄어요']].map(([a, b, c, d, t]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${OR}" stroke-width="10" stroke-linecap="round"/><circle cx="${a}" cy="${b}" r="14" fill="${OR}"/><circle cx="${c}" cy="${d}" r="14" fill="${OR}"/>${tx((a + c) / 2, 420, t, 46)}`).join('')}`, '선의 모양');
    if (i === 3) return cream(`${['① 가로와 세로 정하기', '② 눈금 한 칸의 크기 정하기', '③ 수에 맞게 점 찍기', '④ 점을 선분으로 잇기', '⑤ 알맞은 제목 쓰기'].map((s, k) => tx(400, 90 + k * 85, s, 40, k === 3 ? OR : INK)).join('')}`, '그리는 순서');
    if (i === 4) return blue(chart(HOURS, TEMP.map(v => v - 10), 1, { base: 10, max: 10, title: '필요 없는 부분은 물결선으로' }), '물결선');
    if (i === 5) return cream(main({ title: '점과 점 사이는 짐작할 수 있어요' }), '중간 값 짐작');
    return blue(`${tx(400, 110, '항목끼리 견줄 때', 46, BL)}${tx(400, 190, '→ 막대그래프', 52)}${tx(400, 320, '시간에 따라 변할 때', 46, OR)}${tx(400, 400, '→ 꺾은선그래프', 52)}`, '알맞은 그래프');
  },
  cards: [
    { t: '수를 점으로 찍고 <em>선분</em>으로 이은 그래프가 <em>꺾은선그래프</em>예요.' },
    { t: '가로와 세로가 무엇인지, <em>눈금 한 칸</em>이 얼마인지 먼저 봐요.' },
    { t: '선이 올라가면 늘고, 내려가면 줄어요. <em>많이 기울수록</em> 많이 변해요.' },
    { t: '점을 찍고, <em>차례대로</em> 선분으로 이어요.' },
    { t: '필요 없는 부분은 <em>물결선</em>으로 줄이면 변화가 잘 보여요.' },
    { t: '점과 점 <em>사이의 값</em>은 짐작할 수 있어요. 정확한 값은 재 봐야 해요.' },
    { t: '<em>시간에 따른 변화</em>는 꺾은선그래프, <em>항목 비교</em>는 막대그래프가 알맞아요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => blue(main(), '기온 꺾은선그래프'), q: '다람이에게 <em>꺾은선그래프</em>가 좋은 까닭을 알려 줄래?', sub: '“변화”라는 말도 써 봐요.', picks: ['변하는 모습이 한눈에 보여', '막대보다 색이 예뻐', '모든 값을 정확히 다 알 수 있어', '아직 잘 모르겠어요'] },
  wonder: ['앞으로의 값도 짐작할 수 있을까?', '선이 두 개인 그래프도 있을까?', '내 키는 어떻게 변해 왔을까?', '지금은 없어요'],
  names: { count: '표에서 기온 읽기 (앞에서 배운 것)', same: '많이 변한 때를 아는 법' },
  tips: ['하루에 몇 번 창밖 온도를 적어 그래프로 그려 보기', '키를 잰 날짜와 함께 적어 두기', '뉴스·날씨의 꺾은선을 보고 “언제 많이 변했어?” 묻기'],
  notes: ['기온·키 자료는 지어낸 예시예요.', '교육과정: 4학년 2학기 「꺾은선그래프」.'],
});

})();
