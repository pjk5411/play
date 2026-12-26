/* 6-2 5단원 「원의 둘레와 넓이」
   기준: 2022 개정 미래엔 수학 지도서 6-2 (차시: 원주와 원주율 → 원주와 지름 구하기 → 원의 넓이 어림 → 원의 넓이 구하기 → 넓이 활용). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', BL = '#1d4f91', OR = '#c2410c', GR = '#166534';

const num = v => String(Math.round(v * 100) / 100);
const circle = (cx, cy, r, fill = '#fde68a') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#92400e" stroke-width="6"/>`;
const dia = (cx, cy, r) => `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${BL}" stroke-width="7" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="7" fill="${INK}"/>`;
/* 부채꼴 n 조각으로 자른 원 */
const wedges = (cx, cy, r, n) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n, b = a + 2 * Math.PI / n; return `<path d="M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 0 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}z" fill="${i < n / 2 ? '#fbbf24' : '#60a5fa'}" stroke="${INK}" stroke-width="2.5"/>`; }).join('');
/* 조각을 위아래로 엇갈려 붙이기. 왼쪽 위에서 시작 */
const strip = (x, y, r, n) => {
  const th = Math.PI / n, s = r * Math.sin(th), hh = r * Math.cos(th);
  return Array.from({ length: n }, (_, i) => {
    const ax = x + s + i * s, up = i % 2 === 0;
    const d = up ? `M${ax} ${y}L${ax - s} ${y + hh}A${r} ${r} 0 0 0 ${ax + s} ${y + hh}z` : `M${ax} ${y + hh}L${ax - s} ${y}A${r} ${r} 0 0 1 ${ax + s} ${y}z`;
    return `<path d="${d}" fill="${up ? '#fbbf24' : '#60a5fa'}" stroke="${INK}" stroke-width="2.5"/>`;
  }).join('');
};

const cup = () => cream(`${tx(400, 66, '둥근 상자에 끈 두르기', 46)}${circle(400, 290, 170)}${dia(400, 290, 170)}${tx(400, 260, '지름', 40, BL)}`, '지름이 그려진 원');
const unroll = () => blue(`${tx(400, 60, '둘레를 곧게 펴 보니', 46)}${circle(160, 180, 75, '#fff7d6')}${dia(160, 180, 75)}<line x1="70" y1="330" x2="${70 + 150 * Math.PI}" y2="330" stroke="#dc2626" stroke-width="14"/>${[0, 1, 2].map(k => `<rect x="${70 + k * 150}" y="358" width="150" height="30" fill="#93c5fd" stroke="${INK}" stroke-width="4"/>`).join('')}${tx(400, 450, '지름 3개하고 조금 더', 46, OR)}${tx(520, 190, '빨간 줄 = 원의 둘레', 34)}`, '원의 둘레를 편 길이와 지름 세 개');

const sqArt = () => `${circle(400, 270, 160, '#fde68a')}<rect x="240" y="110" width="320" height="320" fill="none" stroke="#dc2626" stroke-width="6"/><polygon points="400,110 560,270 400,430 240,270" fill="none" stroke="${BL}" stroke-width="6"/>`;
const gridArt = () => { let s = ''; for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) { const near = (a) => Math.min(Math.abs(a), Math.abs(a + 1)), far = a => Math.max(Math.abs(a), Math.abs(a + 1)); const full = far(i) ** 2 + far(j) ** 2 <= 25, touch = near(i) ** 2 + near(j) ** 2 < 25; s += `<rect x="${400 + i * 32}" y="${270 + j * 32}" width="32" height="32" fill="${full ? '#fbbf24' : touch ? '#fef3c7' : '#fff'}" stroke="#94a3b8" stroke-width="2"/>`; } return s + `<circle cx="400" cy="270" r="160" fill="none" stroke="#92400e" stroke-width="6"/>`; };
const PLA = {
  sq: { btn: '🟥 안팎 정사각형', name: '정사각형', ok: true, result: '50~100', note: '그 사이예요', art: () => blue(`${tx(400, 62, '안쪽 50, 바깥 100', 44)}${sqArt()}${tx(400, 482, '50 ㎠보다 크고 100 ㎠보다 작아요', 34, GR)}`, '원 안과 밖의 정사각형') },
  grid: { btn: '🔲 1 ㎠ 모눈 세기', name: '모눈', ok: true, result: '60~88', note: '그 사이예요', art: () => blue(`${tx(400, 62, '칸을 세어 보면', 44)}${gridArt()}${tx(400, 482, '꽉 찬 칸 60, 걸친 칸까지 88', 34, GR)}`, '모눈 위의 원') },
  cut: { btn: '✂️ 잘게 잘라 붙이기', name: '잘라 붙이기', ok: true, result: '78.5', note: '15.7 × 5', art: () => cream(`${tx(400, 66, '직사각형에 가까워져요', 44)}${wedges(400, 190, 90, 24)}${strip(248, 320, 98, 24)}${tx(400, 472, '가로 15.7 × 세로 5 = 78.5', 38, GR)}`, '원을 잘라 직사각형처럼 붙인 모양') },
  dd: { btn: '✖️ 지름 × 지름', name: '지름×지름', ok: false, result: '100', note: '바깥 네모예요', art: () => blue(`${tx(400, 62, '10 × 10 = 100', 46)}${circle(400, 270, 160)}<rect x="240" y="110" width="320" height="320" fill="none" stroke="#dc2626" stroke-width="7" stroke-dasharray="20 12"/>${tx(400, 482, '원 밖의 모서리까지 들어가요', 34, '#c22a30')}`, '원을 둘러싼 정사각형') },
};

const big = e => `<div class="mbig">${e}</div>`;
const pic = (inner, w = 300, h_ = 190) => `<svg viewBox="0 0 ${w} ${h_}" style="width:100%;max-width:320px;display:block;margin:auto">${inner}</svg>`;
const rPic = (r, label, isR) => pic(`${circle(150, 95, 84)}${isR ? `<line x1="150" y1="95" x2="234" y2="95" stroke="${BL}" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="95" r="6" fill="${INK}"/>${tx(192, 80, label, 24, BL)}` : `${dia(150, 95, 84)}${tx(150, 78, label, 24, BL)}`}`);
const chq = (prompt, say, visual, ans, cands, unit, hints) => {
  const others = [];
  cands.forEach(v => { const s = num(v); if (others.length < 3 && v > 0 && s !== num(ans) && !others.includes(s)) others.push(s); });
  const a = `${num(ans)} ${unit}`;
  return { prompt, say, visual, kind: 'choice', choices: shuffle([a, ...others.map(s => `${s} ${unit}`)]), answer: a, hints };
};

room({
  css: '.m625b{width:100%;min-height:46px;margin-top:4px;border:3px solid #92400e;border-radius:14px;background:#fffbeb;font:inherit;font-size:clamp(16px,2.2vmin,20px);color:#1d3b57}',
  unit: {
    id: 'm625', g: 6, s: 2, name: '원의 둘레와 넓이', icon: '🎡',
    concept: '지름에 대한 원주의 비율을 원주율이라고 해요. 원주는 지름에 원주율을 곱하고, 원의 넓이는 반지름을 두 번 곱한 뒤 원주율을 곱해요.',
    explore() {
      let n = 0;
      const el = h(`<div style="width:100%;max-width:420px;margin:auto"><svg viewBox="0 0 420 170" style="width:100%;display:block"></svg><button class="m625b">바퀴를 4분의 1바퀴 굴리기</button></div>`);
      const sv = $('svg', el), btn = $('button', el);
      const draw = () => {
        const D = 90, R = 45, go = n * Math.PI * D / 4, x = 60 + go;
        sv.innerHTML = `<line x1="10" y1="120" x2="412" y2="120" stroke="#475569" stroke-width="4"/>${[0, 1, 2, 3].map(k => `<line x1="${60 + k * D}" y1="120" x2="${60 + k * D}" y2="138" stroke="#475569" stroke-width="4"/>${tx(60 + k * D, 164, String(k), 22, INK, 'middle', false)}`).join('')}<line x1="60" y1="120" x2="${x}" y2="120" stroke="#dc2626" stroke-width="10"/><g transform="rotate(${n * 90} ${x} 75)"><circle cx="${x}" cy="75" r="${R}" fill="#fde68a" fill-opacity=".85" stroke="#92400e" stroke-width="5"/><line x1="${x}" y1="30" x2="${x}" y2="120" stroke="${BL}" stroke-width="4"/><circle cx="${x}" cy="116" r="9" fill="#dc2626"/></g>`;
      };
      btn.onclick = () => { if (n >= 4) { SFX.no(); toast('한 바퀴를 다 굴렸어요'); return; } n++; SFX.tap(); draw(); };
      draw();
      return {
        prompt: '빨간 점이<br>다시 바닥에 올 때까지<br>굴려 봐요.', say: '빨간 점이 다시 바닥에 올 때까지, 바퀴를 한 바퀴 굴려 봐요. 바닥의 눈금 한 칸은 바퀴의 지름이에요.', visual: el, kind: 'check', checkLabel: '한 바퀴 굴렸어요 ✔', check: () => n === 4,
        hints: ['4분의 1바퀴를 몇 번 굴려야 한 바퀴일까요?', '빨간 줄이 눈금의 어디까지 갔는지 봐요.'],
        wrong: () => '아직 한 바퀴가 안 됐어요.',
      };
    },
    explain: { q: '<b>원주 ÷ 지름</b>이<br>늘 같은 까닭은?', c: [
      { t: '둘레도 같은 배수로 커져서', ok: true, fb: '맞아요! 모양이 같아서 둘레와 지름이 같은 배수로 커져요.' },
      { t: '원은 둘레가 모두 같아서', ok: false, fb: '큰 원은 둘레가 더 길어요.' },
      { t: '둘레는 안 커져서', ok: false, fb: '지름이 커지면 둘레도 길어져요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const d = rand(3, 30); return { prompt: `지름 <b>${d} cm</b><br>원주는?<br><small>(원주율 3)</small>`, say: `지름이 ${d} 센티미터인 원의 원주는 몇 센티미터일까요? 원주율은 3으로 해요.`, visual: rPic(d, `${d} cm`, false), kind: 'num', digits: 3, answer: d * 3, hints: ['원주 = 지름 × 원주율', `${d} × 3`] }; }
      if (t === 1) { const d = rand(3, 30), C = num(d * 3.1); return { prompt: `원주 <b>${C} cm</b><br>지름은?<br><small>(원주율 3.1)</small>`, say: `원주가 ${C} 센티미터인 원의 지름은 몇 센티미터일까요? 원주율은 3점 1로 해요.`, visual: rPic(d, '□ cm', false), kind: 'num', digits: 3, answer: d, hints: ['지름 = 원주 ÷ 원주율', `${C} ÷ 3.1`] }; }
      if (t === 2) { const r = rand(3, 20); return chq(`반지름 <b>${r} cm</b><br>원주는?<br><small>(원주율 3.14)</small>`, `반지름이 ${r} 센티미터인 원의 원주는? 원주율은 3점 1 4로 해요.`, rPic(r, `${r} cm`, true), 2 * r * 3.14, [r * 3.14, r * r * 3.14, 4 * r * 3.14, 2 * r * 3.14 + 3.14], 'cm', ['먼저 지름을 구해요.', `${2 * r} × 3.14`]); }
      if (t === 3) { const r = rand(2, 15); return { prompt: `반지름 <b>${r} cm</b><br>넓이는 몇 ㎠?<br><small>(원주율 3)</small>`, say: `반지름이 ${r} 센티미터인 원의 넓이는? 원주율은 3으로 해요.`, visual: rPic(r, `${r} cm`, true), kind: 'num', digits: 4, answer: r * r * 3, hints: ['넓이 = 반지름 × 반지름 × 원주율', `${r} × ${r} × 3`] }; }
      if (t === 4) { const r = rand(2, 10), d = 2 * r; return chq(`지름 <b>${d} cm</b><br>넓이는?<br><small>(원주율 3.14)</small>`, `지름이 ${d} 센티미터인 원의 넓이는? 원주율은 3점 1 4로 해요.`, rPic(r, `${d} cm`, false), r * r * 3.14, [d * d * 3.14, d * 3.14, r * 3.14, r * r * 3.14 * 2], '㎠', ['먼저 반지름을 구해요.', `${r} × ${r} × 3.14`]); }
      const r = rand(3, 12), a = 2 * r;
      return { prompt: `색칠한 곳의<br>넓이는 몇 ㎠?<br><small>(원주율 3)</small>`, say: `한 변이 ${a} 센티미터인 정사각형에서 꼭 맞는 원을 뺀 넓이는? 원주율은 3으로 해요.`, visual: pic(`<rect x="66" y="8" width="168" height="168" fill="#f472b6" stroke="#9d174d" stroke-width="4"/><circle cx="150" cy="92" r="84" fill="#fff" stroke="#9d174d" stroke-width="4"/>${tx(150, 208, `${a} cm`, 24, BL)}`, 300, 218), kind: 'num', digits: 4, answer: r * r, hints: ['정사각형 넓이에서 원의 넓이를 빼요.', `${a} × ${a} − ${r} × ${r} × 3`] };
    },
  },
  title: '원의 둘레는 지름의 몇 배일까?',
  story: {
    art: cup,
    text: `{name}, 다람이가 <em>둥근 상자</em>에 끈을 두르려고 해요.`,
    sub: '자가 곧아서 둘레는 재기 어렵고, 지름은 쉽게 잴 수 있어요.',
  },
  think: { art: cup, q: '<em>지름</em>만 알면 <em>둘레</em>도 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['알 수 있어요', '직접 감아 봐야만 알아요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 66, '원의 가운데를 지나는 선', 44)}${circle(400, 290, 160)}${dia(400, 290, 160)}`, '원의 지름'), q: '먼저 아는 것! 원의 <em>지름</em>은 반지름의 몇 배일까?', choices: ['2배', '3배', '4배'], answer: '2배', hint: '반지름은 가운데에서 원 위까지예요.', fb: '맞아요! 지름은 반지름의 <em>2배</em>예요.' },
  predict: {
    art: cup,
    done: unroll,
    q: '둘레에 두른 끈은 지름의 <em>몇 배쯤</em>일까?', picks: ['3배쯤', '2배쯤', '5배쯤'], right: '3배쯤',
    whys: ['안에 육각형을 그리면 둘레가 지름의 3배라서', '지름 두 개면 왕복이라서', '둘레는 구불구불해서 아주 길어서'], go: '📏 둘레를 곧게 펴 보기',
    say: '곧게 편 둘레는 <em>지름 3개보다 조금 더</em> 길어요. 약 3.14배예요.', next: '넓이는 어떻게? ▶', label: '둘레의 길이 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 62, '지름 10 cm인 원', 46)}${circle(400, 290, 165)}${dia(400, 290, 165)}${tx(400, 262, '10 cm', 40, BL)}`, '지름 십 센티미터 원'),
    head: '이 원의 <em>넓이</em>를 <em>네 가지</em>로 알아봐요.', items: PLA, label: '원의 넓이 알아보기',
    ask: { q: '✅ <em>잘게 자를수록</em> 붙인 모양은?', choices: ['직사각형에 가까워져요', '삼각형이 돼요', '넓이가 늘어나요'], answer: '직사각형에 가까워져요', hint: '조각이 아주 가늘면 물결 모양이 어떻게 될까요?', fb: '발견! <em>가로는 원주의 반</em>, <em>세로는 반지름</em>인 직사각형이 돼요.' },
  },
  explainArt: () => blue(`${tx(400, 66, '원의 크기가 달라도', 46)}${circle(220, 260, 70)}${dia(220, 260, 70)}${circle(540, 260, 140)}${dia(540, 260, 140)}${tx(400, 468, '원주 ÷ 지름 = 약 3.14', 46, OR)}`, '크기가 다른 두 원'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return unroll();
    if (i === 1) return cream(`${head('원주율')}${circle(400, 230, 120)}${dia(400, 230, 120)}${tx(400, 430, '원주 ÷ 지름 = 3.14159…', 46, OR)}`, '원주율');
    if (i === 2) return blue(`${head('원주 구하기')}${tx(400, 220, '원주 = 지름 × 원주율', 52, BL)}${tx(400, 340, '지름 10 cm → 31.4 cm', 46, OR)}${tx(400, 440, '(원주율 3.14)', 36)}`, '원주는 지름 곱하기 원주율');
    if (i === 3) return cream(`${head('지름 구하기')}${tx(400, 220, '지름 = 원주 ÷ 원주율', 52, BL)}${tx(400, 340, '원주 62 cm → 20 cm', 46, OR)}${tx(400, 440, '(원주율 3.1)', 36)}`, '지름은 원주 나누기 원주율');
    if (i === 4) return PLA.sq.art();
    if (i === 5) return PLA.cut.art();
    return blue(`${head('원의 넓이')}${tx(400, 200, '원주의 반 × 반지름', 50)}${tx(400, 310, '= 반지름 × 반지름 × 원주율', 42, BL)}${tx(400, 420, '5 × 5 × 3.14 = 78.5 ㎠', 46, OR)}`, '원의 넓이 구하는 식');
  },
  cards: [
    { t: '원의 둘레를 <em>원주</em>라고 해요.' },
    { t: '지름에 대한 원주의 비율이 <em>원주율</em>이에요. 약 3.14예요.' },
    { t: '<em>원주 = 지름 × 원주율</em>' },
    { t: '<em>지름 = 원주 ÷ 원주율</em>' },
    { t: '원의 넓이는 안팎의 <em>정사각형</em>이나 <em>모눈</em>으로 어림해요.' },
    { t: '원을 잘게 잘라 붙이면 <em>직사각형</em>에 가까워져요.' },
    { t: '<em>원의 넓이 = 반지름 × 반지름 × 원주율</em>' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: unroll, q: '다람이에게 <em>끈 길이 구하는 법</em>을 알려 줄래?', sub: '“지름”, “3.14”라는 말도 써 봐요.', picks: ['지름에 3.14쯤을 곱해', '지름에 2를 곱해', '아직 잘 모르겠어요'] },
  wonder: ['원주율은 끝이 있는 수일까?', '자전거 바퀴가 한 번 돌면 얼마나 갈까?', '피자는 지름이 2배면 양도 2배일까?', '지금은 없어요'],
  names: { count: '지름과 반지름 (앞에서 배운 것)', same: '잘게 자를 때의 모양' },
  tips: ['둥근 그릇에 실을 감아 지름과 견주기', '바퀴에 표시하고 한 바퀴 굴린 거리 재기', '둥근 것의 지름을 먼저 어림해 보기'],
  notes: ['상자 이야기는 지어낸 예시예요.', '원주율은 문제마다 3, 3.1, 3.14 가운데 정해 준 값을 써요.', '교육과정: 6학년 2학기 「원의 둘레와 넓이」.'],
});

})();
