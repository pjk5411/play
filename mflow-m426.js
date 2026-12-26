/* 4-2 6단원 「다각형」 — 지도서 흐름: 다각형 → 정다각형 → 대각선 → 모양 만들기 → 모양 채우기 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';

/* 정n각형 꼭짓점 */
const reg = (n, cx, cy, r, turn = 0) => Array.from({ length: n }, (_, i) => { const a = (turn + i * 360 / n - 90) * Math.PI / 180; return [+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]; });
const poly = (p, fill = '#fde68a', w = 6) => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`;
const ln = (a, b, c = OR, w = 7) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
/* 바닥 채우기 무늬 */
const triFloor = () => { let g = ''; const s = 110, h_ = s * .866; for (let r = 0; r < 3; r++) for (let k = 0; k < 10; k++) { const x = 100 + k * s / 2, y = 90 + r * h_, up = (k + r) % 2 === 0; g += poly(up ? [[x, y + h_], [x + s, y + h_], [x + s / 2, y]] : [[x, y], [x + s, y], [x + s / 2, y + h_]], up ? '#fde68a' : '#bfdbfe', 4); } return g; };
const sqFloor = () => { let g = ''; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) g += poly([[130 + k * 90, 80 + r * 90], [220 + k * 90, 80 + r * 90], [220 + k * 90, 170 + r * 90], [130 + k * 90, 170 + r * 90]], (k + r) % 2 ? '#bfdbfe' : '#fde68a', 4); return g; };
const hexFloor = () => { const R = 66, w = R * Math.sqrt(3); let g = ''; for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) g += poly(reg(6, 140 + k * w + (r % 2) * w / 2, 130 + r * R * 1.5, R), ['#fde68a', '#bfdbfe', '#bbf7d0'][(k + r * 2) % 3], 4); return g; };
const circFloor = () => { let g = `<rect x="130" y="80" width="540" height="270" fill="#fca5a5"/>`; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) g += `<circle cx="${175 + k * 90}" cy="${125 + r * 90}" r="45" fill="#fde68a" stroke="${INK}" stroke-width="4"/>`; return g; };

const floorArt = (inner, note) => blue(`${inner}${tx(400, 450, note, 44, OR)}`, note);
const PLA = {
  tri: { btn: '🔺 정삼각형 타일', name: '정삼각형', ok: true, result: '빈틈없이 채워져요', note: '세 변, 세 각이 같아요', art: () => floorArt(triFloor(), '빈틈도 겹침도 없어요') },
  sq: { btn: '🟨 정사각형 타일', name: '정사각형', ok: true, result: '빈틈없이 채워져요', note: '한 점에 4개가 모여요', art: () => floorArt(sqFloor(), '빈틈도 겹침도 없어요') },
  hex: { btn: '🛑 정육각형 타일', name: '정육각형', ok: true, result: '빈틈없이 채워져요', note: '한 점에 3개가 모여요', art: () => floorArt(hexFloor(), '벌집처럼 딱 맞아요') },
  circ: { btn: '⚪ 원 타일', name: '원', ok: false, result: '빈틈이 생겨요', note: '원은 다각형이 아니에요', art: () => floorArt(circFloor(), '빨간 곳이 비어요') },
};
const two = () => `<circle cx="230" cy="230" r="130" fill="#fde68a" stroke="${INK}" stroke-width="6"/>${poly(reg(6, 570, 230, 140), '#bfdbfe')}${tx(230, 430, '원', 50)}${tx(570, 430, '정육각형', 50)}`;

/* 연습 그림 */
const pv = g => `<svg viewBox="0 0 400 300" style="width:100%;max-width:clamp(260px,30vw,380px);display:block;margin:auto">${g}</svg>`;
const mini = g => `<svg viewBox="0 0 100 100" width="82" height="82" style="display:block;margin:auto">${g}</svg>`;
const PICS = {
  p3: poly(reg(3, 50, 56, 44), '#fde68a', 5), p5: poly(reg(5, 50, 53, 44), '#fde68a', 5), p6: poly(reg(6, 50, 50, 44), '#fde68a', 5),
  rect: poly([[8, 28], [92, 28], [92, 72], [8, 72]], '#fde68a', 5), rhom: poly([[50, 6], [78, 50], [50, 94], [22, 50]], '#fde68a', 5), irr: poly([[10, 80], [30, 14], [92, 36], [72, 90]], '#fde68a', 5),
  curve: `<path d="M14 80 L14 40 C20 0 80 0 86 40 L86 80 Z" fill="#fde68a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
  open: `<path d="M20 82 L10 30 L55 10 L90 42 L70 82" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
};
const pics = (prompt, answer, others, hints) => ({ prompt, kind: 'choice', choices: [answer, ...others], answer, hints, visual: '<div class="mbig">🔍</div>', label: k => mini(PICS[k]), say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') });

room({
  css: '.choices.mch:has(svg[width="82"]){grid-template-columns:repeat(2,minmax(0,1fr))}',
  unit: {
    id: 'm426', s: 2, name: '다각형', icon: '🛑',
    concept: '선분으로만 둘러싸인 도형이 다각형이에요. 변과 각이 모두 같으면 정다각형이고, 이웃하지 않는 꼭짓점을 이은 선분이 대각선이에요.',
    explore() {
      const P = reg(5, 220, 136, 108), done_ = [];
      let first = -1;
      const el = h(`<div style="width:100%;max-width:clamp(230px,32vw,400px);margin:auto;text-align:center">
        <svg viewBox="0 0 440 268" style="width:100%;max-width:clamp(300px,32vw,400px);height:auto;display:block;margin:auto"></svg></div>`);
      const svg_ = $('svg', el);
      const draw = () => {
        svg_.innerHTML = `${poly(P)}${done_.map(k => ln(P[+k[0]], P[+k[1]])).join('')}${P.map((p, i) => `<g data-i="${i}" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="32" fill="transparent"/><circle cx="${p[0]}" cy="${p[1]}" r="${i === first ? 17 : 12}" fill="${i === first ? RED : BL}" stroke="#fff" stroke-width="3"/></g>`).join('')}`;
        $$('g[data-i]', el).forEach(g => g.onclick = () => {
          const i = +g.dataset.i;
          if (first < 0) { first = i; SFX.tap(); }
          else if (first === i) first = -1;
          else {
            const gap = Math.abs(first - i), k = [first, i].sort().join('');
            if (gap === 1 || gap === 4) { SFX.no(); toast('이웃한 꼭짓점을 이으면 변이에요'); }
            else if (!done_.includes(k)) { done_.push(k); SFX.pop(); }
            first = -1;
          }
          draw();
        });
      };
      draw();
      return {
        prompt: '점 두 개를 차례로 눌러<br><b>대각선</b>을 모두 그려요.<br>모두 몇 개일까?', visual: el, kind: 'num', check: v => done_.length === 5 && +v === 5,
        hints: ['이웃하지 않는 두 꼭짓점을 이어요.', '한 꼭짓점에서 몇 개를 그을 수 있을까?', '그린 주황색 선분을 세어요.'],
        wrong: () => done_.length < 5 ? '아직 그릴 수 있는 대각선이 남았어요.' : null,
      };
    },
    explain: { q: '<b>원</b>은 왜 다각형이 아닐까?', c: [
      { t: '선분이 아니라 굽은 선으로 둘러싸여 있어서', ok: true, fb: '맞아요! 다각형은 선분으로만 둘러싸인 도형이에요.' },
      { t: '색을 칠할 수 있어서', ok: false, fb: '다각형도 색을 칠할 수 있어요.' },
      { t: '크기가 너무 커서', ok: false, fb: '크기는 상관없어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const n = rand(5, 8), name = m => `${['오', '육', '칠', '팔'][m - 5]}각형`; return { prompt: '이 다각형의 이름은?', say: '이 다각형의 이름은 무엇일까요?', visual: pv(poly(reg(n, 200, 154, 135, rand(0, 30)))), kind: 'choice', choices: [5, 6, 7, 8].map(name), answer: name(n), hints: ['변이 몇 개인지 세어요.'] }; }
      if (t === 1) { const n = rand(3, 8), a = rand(3, 15), kor = ['삼', '사', '오', '육', '칠', '팔'][n - 3], nm = `정${kor}각형`, back = pick([true, false]); return { prompt: back ? `모든 변의 길이의 합이<br><b>${n * a} cm</b>인 ${nm}의<br>한 변은 몇 cm?` : `한 변이 <b>${a} cm</b>인<br>${nm}의 모든 변의<br>길이의 합은 몇 cm?`, visual: pv(poly(reg(n, 200, 154, 135))), kind: 'num', answer: back ? a : n * a, hints: [`${nm}은 ${n}개의 변이 모두 같아요.`] }; }
      if (t === 2) { const n = pick([4, 5, 6]), ans = n * (n - 3) / 2; return { prompt: '대각선은<br>모두 몇 개일까?', say: '대각선은 모두 몇 개일까요?', visual: pv(poly(reg(n, 200, 154, 135, n === 4 ? 45 : 0))), kind: 'num', answer: ans, hints: ['이웃하지 않는 꼭짓점끼리 이어요.', `한 꼭짓점에서 ${n - 3}개를 그을 수 있어요.`, '같은 선을 두 번 세지 않게 해요.'], wrong: v => +v === n * (n - 3) ? '같은 선을 두 번 셌어요.' : null }; }
      if (t === 3) return pics('<b>다각형이 아닌</b> 것은?', pick(['curve', 'open']), shuffle(['p3', 'p5', 'p6', 'irr', 'rect']).slice(0, 3), ['선분으로만 둘러싸였는지 봐요.', '굽은 선이 있거나 열려 있으면 다각형이 아니에요.']);
      if (t === 4) return pics('<b>정다각형</b>은?', pick(['p3', 'p5', 'p6']), ['rect', 'rhom', 'irr'], ['변의 길이와 각의 크기가 모두 같은 것을 찾아요.']);
      const [nm, k, fig] = pick([['정육각형', 6, poly(reg(6, 200, 150, 130), '#fde68a')], ['사다리꼴', 3, poly([[60, 220], [340, 220], [270, 100], [130, 100]], '#fca5a5')], ['마름모', 2, poly([[60, 220], [200, 220], [340, 70], [200, 70]].map((p, j) => j === 2 ? [270, 98] : j === 3 ? [130, 98] : p), '#bfdbfe')]]);
      return { prompt: `모양 조각 <b>${nm}</b> 하나는<br>작은 <b>정삼각형</b> 조각<br>몇 개로 채울까?`, visual: pv(fig), kind: 'num', answer: k, hints: ['삼각형을 빈틈없이 겹치지 않게 놓아 봐요.', '선을 그어 삼각형으로 나눠 봐요.'] };
    },
  },
  title: '바닥을 빈틈없이 채우려면?',
  story: {
    art: () => cream(`${two()}`, '원과 정육각형 타일'),
    text: '{name}, 다람이가 집 바닥에 타일을 깔려고 해요. <em>빈틈없이</em> 깔고 싶대요.',
    sub: '어떤 모양이 좋을까요?',
  },
  think: { art: () => cream(two(), '원과 정육각형'), q: '빈틈없이 깔려면 타일이 <em>어떤 모양</em>이어야 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['곧은 변이 있어야 해요', '동그래야 해요', '아주 작아야 해요', '잘 모르겠어요'] },
  know: { art: () => blue(poly(reg(3, 400, 280, 200)), '삼각형'), q: '먼저 아는 것! <em>삼각형</em>은 선분 몇 개로 둘러싸여요?', choices: ['2개', '3개', '4개'], answer: '3개', hint: '변을 하나씩 세어요.', fb: '맞아요! <em>3개</em>예요.' },
  predict: {
    art: () => cream(two(), '원과 정육각형 타일'),
    done: () => cream(hexFloor() + tx(400, 450, '정육각형은 딱 맞아요', 46, OR), '정육각형으로 채운 바닥'),
    q: '<em>빈틈없이</em> 채울 수 있는 것은?', picks: ['원', '정육각형', '둘 다'], right: '정육각형',
    whys: ['변이 곧아서', '동그란 게 예뻐서', '벌집을 본 적이 있어서'], go: '🧩 깔아 보기',
    say: '<em>정육각형</em>은 변끼리 딱 붙어 빈틈이 없어요. 원은 사이가 비어요.', next: '여러 타일로 깔아 보기 ▶', label: '타일 예상',
  },
  plans: {
    art: () => blue(two(), '원과 정육각형'),
    head: '<em>네 가지</em> 타일로 바닥을 깔아 봐요.', items: PLA, label: '바닥 채우기',
    ask: { q: '✅ 빈틈없이 채운 타일의 <em>같은 점</em>은?', choices: ['선분으로 둘러싸여 변끼리 딱 붙어요', '모두 변이 4개예요', '모두 둥근 모양이에요'], answer: '선분으로 둘러싸여 변끼리 딱 붙어요', hint: '타일과 타일이 만나는 곳을 봐요.', fb: '발견! 곧은 <em>변</em>끼리 붙으면 빈틈이 안 생겨요. 이렇게 선분으로만 둘러싸인 도형이 <em>다각형</em>이에요.' },
  },
  explainArt: () => blue(two(), '원과 정육각형'),
  concept: i => {
    if (i === 0) return blue(`${poly(reg(5, 160, 220, 120))}<path d="M330 320 L330 180 C350 70 470 70 480 180 L480 320 Z" fill="#fecaca" stroke="${INK}" stroke-width="6"/><path d="M580 320 L560 160 L660 100 L740 200 L690 320" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${tx(160, 420, '다각형', 42, OR)}${tx(405, 420, '아니에요', 42)}${tx(660, 420, '아니에요', 42)}`, '다각형과 다각형이 아닌 도형');
    if (i === 1) return cream(`${[3, 4, 5, 6].map((n, k) => poly(reg(n, 110 + k * 193, 220, 80, n === 4 ? 45 : 0)) + tx(110 + k * 193, 380, `${['삼', '사', '오', '육'][k]}각형`, 40)).join('')}`, '변의 수와 이름');
    if (i === 2) return blue(`${[3, 4, 5, 6].map((n, k) => poly(reg(n, 110 + k * 193, 210, 80, n === 4 ? 45 : 0), '#bfdbfe')).join('')}${tx(400, 380, '변과 각이 모두 같으면', 46)}${tx(400, 450, '정다각형', 56, OR)}`, '정다각형');
    if (i === 3) return cream(`${poly([[80, 160], [360, 160], [360, 300], [80, 300]])}${poly([[550, 60], [650, 230], [550, 400], [450, 230]])}${tx(220, 380, '각만 같아요', 40)}${tx(250, 450, '둘 다 정다각형이 아니에요', 40, RED)}${tx(715, 130, '변만', 40)}${tx(715, 185, '같아요', 40)}`, '정다각형이 아닌 도형');
    if (i === 4) { const P = reg(5, 400, 240, 170); return blue(`${poly(P)}${ln(P[0], P[2])}${tx(400, 468, '이웃하지 않는 두 꼭짓점을 이은 선분', 38, OR)}`, '대각선'); }
    if (i === 5) { const A = reg(3, 180, 250, 130), B = reg(4, 560, 230, 150, 45); return cream(`${poly(A)}${poly(B)}${ln(B[0], B[2])}${ln(B[1], B[3])}${tx(180, 420, '삼각형: 0개', 42)}${tx(560, 420, '사각형: 2개', 42, OR)}`, '대각선의 수'); }
    const H = reg(6, 400, 220, 180);
    return blue(`${poly(H)}${[0, 1, 2].map(k => ln(H[k], H[k + 3], BL, 5)).join('')}${tx(400, 468, '정삼각형 6개로 정육각형', 42, OR)}`, '모양 조각으로 채우기');
  },
  cards: [
    { t: '<em>선분</em>으로만 둘러싸인 도형을 <em>다각형</em>이라고 해요.' },
    { t: '변이 5개면 <em>오각형</em>, 6개면 <em>육각형</em>이에요.' },
    { t: '<em>변의 길이</em>와 <em>각의 크기</em>가 모두 같은 다각형이 <em>정다각형</em>이에요.' },
    { t: '직사각형이나 마름모는 늘 <em>정다각형</em>은 아니에요.' },
    { t: '<em>이웃하지 않는</em> 두 꼭짓점을 이은 선분이 <em>대각선</em>이에요.' },
    { t: '삼각형은 대각선이 <em>없고</em>, 사각형은 <em>2개</em>예요.' },
    { t: '모양 조각은 <em>빈틈없이, 겹치지 않게</em> 놓아 모양을 만들고 채워요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => { const P = reg(5, 400, 250, 180); return blue(`${poly(P)}${ln(P[0], P[2])}${ln(P[0], P[3])}`, '오각형과 대각선'); }, q: '다람이에게 <em>다각형</em>이 무엇인지 알려 줄래?', sub: '“선분”이라는 말도 써 봐요.', picks: ['선분으로만 둘러싸인 도형이야', '동그란 모양이야', '변이 네 개인 것만이야', '아직 잘 모르겠어요'] },
  wonder: ['벌집은 왜 육각형일까?', '변이 100개면 어떤 모양일까?', '축구공에는 어떤 다각형이 있을까?', '지금은 없어요'],
  names: { count: '삼각형의 변의 수 (앞에서 배운 것)', same: '빈틈없이 채운 타일의 같은 점' },
  tips: ['색종이 모양 조각으로 빈틈없이 무늬 만들기', '표지판·타일에서 다각형 찾아 이름 말하기', '“왜 다각형이야?”를 한 번 물어보기'],
  notes: ['타일 깔기는 지어낸 예시예요.', '교육과정: 4학년 2학기 「다각형」.'],
});

})();
