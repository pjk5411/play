/* 5-1 6단원 「다각형의 둘레와 넓이」
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: 둘레 → 1㎠ → 직사각형 → ㎡·㎢ → 평행사변형 → 삼각형 → 사다리꼴 → 마름모). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', SOIL = '#fde68a', GRASS = '#bbf7d0';

const poly = (p, fill = SOIL, w = 6, extra = '') => `<polygon points="${p.map(q => q.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const dash = (a, b, c = RED) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="5" stroke-dasharray="11 8" stroke-linecap="round"/>`;
const grid = (x, y, cols, rows, s) => `${Array.from({ length: cols - 1 }, (_, i) => `<line x1="${x + (i + 1) * s}" y1="${y}" x2="${x + (i + 1) * s}" y2="${y + rows * s}" stroke="#64748b" stroke-width="2"/>`).join('')}${Array.from({ length: rows - 1 }, (_, i) => `<line x1="${x}" y1="${y + (i + 1) * s}" x2="${x + cols * s}" y2="${y + (i + 1) * s}" stroke="#64748b" stroke-width="2"/>`).join('')}`;
const rect = (x, y, w, h_, fill = SOIL) => poly([[x, y], [x + w, y], [x + w, y + h_], [x, y + h_]], fill);

/* 둘레가 같은 두 밭 */
const fields = (counted) => cream(`${rect(90, 120, 200, 200, GRASS)}${rect(400, 180, 320, 80, GRASS)}${counted ? grid(90, 120, 5, 5, 40) + grid(400, 180, 8, 2, 40) : ''}
  ${tx(190, 102, '5 m', 36)}${tx(50, 232, '5 m', 36)}${tx(560, 162, '8 m', 36)}${tx(762, 232, '2 m', 36)}
  ${tx(190, 376, counted ? '가: 25칸' : '가 밭', 46, counted ? GR : INK)}${tx(560, 376, counted ? '나: 16칸' : '나 밭', 46, counted ? BL : INK)}${tx(400, 462, counted ? '둘레는 같아도 넓이는 달라요' : '둘레는 둘 다 20 m', 44, OR)}`, counted ? '한 칸이 1제곱미터인 두 밭' : '둘레가 같은 두 밭');

/* 평행사변형: 밑변 6, 높이 4, 비스듬한 변 5 (한 칸 60) */
const PA = [[130, 360], [490, 360], [670, 120], [310, 120]];
const para = (inner = '', labels = true) => `${poly(PA)}${inner}${labels ? `${tx(310, 406, '6 cm', 38)}${dash([310, 120], [310, 360])}${tx(368, 252, '4 cm', 38, RED)}${tx(160, 222, '5 cm', 38)}` : ''}`;
const cut = note => cream(`${tx(400, 66, '삼각형을 잘라 옮기면', 46)}${poly([[310, 120], [490, 120], [490, 360], [310, 360]])}${poly([[490, 120], [670, 120], [490, 360]])}${poly([[490, 360], [670, 120], [670, 360]], '#fca5a5', 6)}${poly([[130, 360], [310, 120], [310, 360]], 'none', 4, 'stroke-dasharray="12 10"')}<path d="M220 388 Q400 438 580 388 m-30 -6 l30 6 l-16 26" fill="none" stroke="#f76b15" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${tx(400, 474, note, 40, OR)}`, '평행사변형의 한쪽 삼각형을 옮겨 직사각형 만들기');
const moved = note => cream(`${tx(400, 66, '삼각형을 옮기면 직사각형', 46)}${rect(220, 120, 360, 240)}${grid(220, 120, 6, 4, 60)}${tx(400, 406, '6 cm', 38)}${tx(636, 252, '4 cm', 38)}${tx(400, 476, note, 44, OR)}`, '가로 6, 세로 4 직사각형');

const PLA = {
  side: { btn: '✖️ 밑변 × 비스듬한 변', name: '비스듬한 변 곱하기', ok: false, result: '30', note: '비스듬한 변은 높이가 아니에요', art: () => cream(`${para('', false)}${dash([130, 360], [130, 60])}${dash([490, 360], [490, 60])}${dash([130, 60], [490, 60])}${tx(400, 428, '6 × 5 = 30 은 점선 직사각형', 42, RED)}${tx(400, 482, '높이 4 cm보다 1 cm 더 높아요', 40, RED)}`, '비스듬한 변만큼 높은 직사각형과 견주기') },
  move: { btn: '✂️ 잘라 옮겨 직사각형', name: '잘라 옮기기', ok: true, result: '24', note: '6 × 4 = 24', art: () => moved('6 × 4 = 24 (칸)') },
  cell: { btn: '🔲 1 ㎠ 칸 세어 보기', name: '칸 세기', ok: true, result: '24', note: '반 칸끼리 모으면 24칸', art: () => cream(`${tx(400, 66, '1 ㎠ 칸을 대 보면', 46)}<clipPath id="m5pa"><polygon points="${PA.map(q => q.join(',')).join(' ')}"/></clipPath>${poly(PA)}<g clip-path="url(#m5pa)">${grid(130, 120, 9, 4, 60)}</g>${poly(PA, 'none')}${tx(400, 436, '잘린 칸끼리 맞추면 24칸', 44, OR)}`, '평행사변형에 모눈 대기') },
  peri: { btn: '➕ 네 변 모두 더하기', name: '변 더하기', ok: false, result: '22', note: '이건 둘레(길이)예요', art: () => cream(`${tx(400, 66, '6 + 5 + 6 + 5 = 22', 46)}${poly(PA, 'none', 14)}${tx(310, 406, '6 cm', 38)}${tx(490, 108, '6 cm', 38)}${tx(160, 222, '5 cm', 38)}${tx(650, 260, '5 cm', 38)}${tx(400, 466, '테두리 길이: 22 cm', 44, RED)}`, '평행사변형의 둘레') },
};

/* ---------- 연습 그림 (비율대로) ---------- */
const pv = g => `<svg viewBox="0 0 400 290" style="width:100%;max-width:clamp(250px,30vw,370px);display:block;margin:auto">${g}</svg>`;
const fit = (w, h_) => Math.min(250 / w, 180 / h_);
const figRect = (a, b) => { const s = fit(a, b), w = a * s, hh = b * s, x = 200 - w / 2, y = 135 - hh / 2; return pv(`${rect(x, y, w, hh)}${tx(200, y + hh + 38, `${a} cm`, 30)}${tx(x - 38, 145, `${b} cm`, 28)}`); };
const figPara = (a, hh, side) => { const off = hh * .5, s = fit(a + off, hh), x = 200 - (a + off) * s / 2, y = 135 - hh * s / 2, B = y + hh * s; return pv(`${poly([[x, B], [x + a * s, B], [x + (a + off) * s, y], [x + off * s, y]])}${dash([x + off * s, y], [x + off * s, B])}${tx(x + off * s + 34, y + hh * s / 2 + 10, `${hh} cm`, 28, RED)}${tx(x + a * s / 2, B + 38, `${a} cm`, 30)}${side ? tx(x + off * s / 2 - 34, y + hh * s / 2 - 6, `${side} cm`, 26) : ''}`); };
const figTri = (a, hh) => { const s = fit(a, hh), x = 200 - a * s / 2, y = 135 - hh * s / 2, B = y + hh * s, ax = x + a * s * .35; return pv(`${poly([[x, B], [x + a * s, B], [ax, y]])}${dash([ax, y], [ax, B])}${tx(ax + 40, y + hh * s * .66, `${hh} cm`, 28, RED)}${tx(200, B + 38, `${a} cm`, 30)}`); };
const figTrap = (a, b, hh) => { const s = fit(b, hh), x = 200 - b * s / 2, y = 135 - hh * s / 2, B = y + hh * s, tl = 200 - a * s / 2; return pv(`${poly([[x, B], [x + b * s, B], [tl + a * s, y], [tl, y]])}${dash([200, y], [200, B])}${tx(238, y + hh * s / 2 + 10, `${hh} cm`, 28, RED)}${tx(200, y - 12, `${a} cm`, 28)}${tx(200, B + 38, `${b} cm`, 30)}`); };
const figRhom = (p, q) => { const s = Math.min(250 / p, 200 / q), w = p * s / 2, v = q * s / 2; return pv(`${poly([[200 - w, 130], [200, 130 - v], [200 + w, 130], [200, 130 + v]])}${dash([200 - w, 130], [200 + w, 130])}${dash([200, 130 - v], [200, 130 + v])}${tx(200, 130 + v + 38, `두 대각선 ${p} cm, ${q} cm`, 28)}`); };
const nq = (prompt, say, visual, answer, hints, wrong, digits) => ({ prompt, say, visual, kind: 'num', answer, hints, wrong, digits });

room({
  css: '.m5w{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.m5w button{min-height:46px;border:3px solid #9cc8ea;border-radius:10px;background:#fff;font-size:22px;font-family:inherit;color:#1d4f91;padding:0;min-width:0}.m5w button.on{background:#dbeafe;border-color:#1d4f91}',
  unit: {
    id: 'm516', g: 5, s: 1, name: '둘레와 넓이', icon: '📐',
    concept: '둘레는 변의 길이의 합이에요. 넓이는 1㎠ 같은 단위가 몇 개인지예요. 평행사변형은 밑변×높이, 삼각형은 밑변×높이÷2예요.',
    explore() {
      const got = new Set();
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg viewBox="0 0 440 120" style="width:100%;height:auto;display:block"></svg><div style="font-size:17px">가로 칸 수를 눌러요</div><div class="m5w">${[1, 2, 3, 4, 5, 6, 7].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><div class="m5rows" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;margin-top:4px;font-size:clamp(15px,2.2vmin,22px)"></div></div>`);
      const sv = $('svg', el), rows = $('.m5rows', el);
      $$('button', el).forEach(b => b.onclick = () => {
        const n = +b.dataset.n, m = 8 - n, s = 16; SFX.tap(); $$('button', el).forEach(x => x.classList.toggle('on', x === b));
        sv.innerHTML = `<rect x="${220 - n * s / 2}" y="${60 - m * s / 2}" width="${n * s}" height="${m * s}" fill="#bbf7d0" stroke="#166534" stroke-width="3"/>${grid(220 - n * s / 2, 60 - m * s / 2, n, m, s)}`;
        if (!got.has(n)) { got.add(n); rows.appendChild(h(`<div style="background:#fff;border-radius:8px;padding:2px">${n}×${m}=<b>${n * m}</b></div>`)); }
      });
      return {
        prompt: '<b>둘레가 16칸</b>인 직사각형을<br>여러 개 만들어 봐요.<br>가장 넓을 때 <b>가로</b>는 몇 칸?', say: '둘레가 열여섯 칸인 직사각형을 여러 개 만들어 봐요. 가장 넓을 때 가로는 몇 칸일까요?', visual: el, kind: 'num', check: v => got.size >= 3 && +v === 4,
        hints: ['서로 다른 가로를 세 개 넘게 눌러요.', '아래에 쌓인 넓이를 견줘 봐요.', '가로와 세로의 차이가 작을수록 어떻게 되나요?'],
        wrong: () => got.size < 3 ? '먼저 세 가지 넘게 만들어 봐요.' : null,
      };
    },
    explain: { q: '평행사변형의 넓이는 왜 <b>밑변 × 높이</b>일까?', c: [
      { t: '잘라 옮기면 가로가 밑변, 세로가 높이인 직사각형이 돼서', ok: true, fb: '맞아요! 모양을 옮겨도 넓이는 그대로예요.' },
      { t: '비스듬한 변이 높이와 같아서', ok: false, fb: '비스듬한 변은 5 cm, 높이는 4 cm였어요.' },
      { t: '둘레와 넓이가 같아서', ok: false, fb: '둘레는 길이, 넓이는 칸의 수예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const f = rand(0, 2);
        if (f === 0) { const n = rand(3, 8), a = rand(3, 12), nm = ['삼', '사', '오', '육', '칠', '팔'][n - 3]; return nq(`한 변이 <b>${a} cm</b>인<br><b>정${nm}각형</b>의 둘레는<br>몇 cm?`, `한 변이 ${a} 센티미터인 정${nm}각형의 둘레는?`, '<div class="mbig">📏</div>', n * a, ['모든 변의 길이가 같아요.', '한 변의 길이 × 변의 수']); }
        const a = rand(5, 14), b = rand(3, 9);
        if (f === 1) return nq('직사각형의 <b>둘레</b>는<br>몇 cm?', '직사각형의 둘레는 몇 센티미터일까요?', figRect(a, b), (a + b) * 2, ['네 변의 길이를 모두 더해요.', '(가로 + 세로) × 2'], v => +v === a * b ? '그건 넓이예요. 둘레는 테두리 길이예요.' : +v === a + b ? '두 변만 더했어요. 네 변이에요.' : null);
        const c = rand(4, 15); return nq(`한 변이 <b>${c} cm</b>인<br><b>마름모</b>의 둘레는<br>몇 cm?`, `한 변이 ${c} 센티미터인 마름모의 둘레는?`, '<div class="mbig">🔷</div>', c * 4, ['마름모는 네 변의 길이가 같아요.']);
      }
      if (t === 1) {
        if (rand(0, 2) === 0) { const a = rand(2, 9), km = rand(0, 1) === 1; return nq(km ? `<b>${a} ㎢</b>는<br>몇 <b>㎡</b>일까?` : `<b>${a} ㎡</b>는<br>몇 <b>㎠</b>일까?`, km ? `${a} 제곱킬로미터는 몇 제곱미터일까요?` : `${a} 제곱미터는 몇 제곱센티미터일까요?`, '<div class="mbig">🗺️</div>', a * (km ? 1000000 : 10000), km ? ['1 ㎢는 한 변이 1000 m인 정사각형이에요.', '1000 × 1000을 생각해요.'] : ['1 ㎡는 한 변이 100 cm인 정사각형이에요.', '100 × 100을 생각해요.'], null, 7); }
        const a = rand(5, 14), b = rand(3, 9); return nq('직사각형의 <b>넓이</b>는<br>몇 ㎠?', '직사각형의 넓이는 몇 제곱센티미터일까요?', figRect(a, b), a * b, ['1 ㎠가 가로에 몇 개, 몇 줄인지 생각해요.', '가로 × 세로'], v => +v === (a + b) * 2 ? '그건 둘레예요.' : null);
      }
      if (t === 2) { const a = rand(6, 14), hh = rand(4, 9), side = hh + rand(1, 2); return nq('평행사변형의 <b>넓이</b>는<br>몇 ㎠?', '평행사변형의 넓이는 몇 제곱센티미터일까요?', figPara(a, hh, side), a * hh, ['높이는 밑변과 수직인 길이예요.', '밑변 × 높이'], v => +v === a * side ? '비스듬한 변이 아니라 높이를 곱해요.' : null); }
      if (t === 3) { const a = rand(3, 7) * 2, hh = rand(3, 9); return nq('삼각형의 <b>넓이</b>는<br>몇 ㎠?', '삼각형의 넓이는 몇 제곱센티미터일까요?', figTri(a, hh), a * hh / 2, ['똑같은 삼각형 2개로 평행사변형을 만들어요.', '밑변 × 높이 ÷ 2'], v => +v === a * hh ? '삼각형은 평행사변형의 절반이에요.' : null); }
      if (t === 4) { let a, b, hh; do { a = rand(3, 8); b = a + rand(2, 7); hh = rand(3, 9); } while ((a + b) * hh % 2); return nq('사다리꼴의 <b>넓이</b>는<br>몇 ㎠?', '사다리꼴의 넓이는 몇 제곱센티미터일까요?', figTrap(a, b, hh), (a + b) * hh / 2, ['똑같은 사다리꼴 2개를 돌려 붙여 봐요.', '(윗변 + 아랫변) × 높이 ÷ 2'], v => +v === (a + b) * hh ? '2개를 붙인 넓이예요. 반으로 나눠요.' : null); }
      const p = rand(3, 7) * 2, q = rand(4, 9); return nq('마름모의 <b>넓이</b>는<br>몇 ㎠?', '마름모의 넓이는 몇 제곱센티미터일까요?', figRhom(p, q), p * q / 2, ['마름모를 둘러싼 직사각형을 그려 봐요.', '한 대각선 × 다른 대각선 ÷ 2'], v => +v === p * q ? '둘러싼 직사각형의 넓이예요. 반이에요.' : null);
    },
  },
  title: '둘레가 같으면 넓이도 같을까?',
  story: {
    art: () => fields(false),
    text: '{name}, 다람이와 너구리가 울타리 <em>20 m</em>씩으로 밭을 만들었어요.',
    sub: '누구 밭이 더 넓을까요?',
  },
  think: { art: () => fields(false), q: '테두리 길이가 같으면 <em>안의 넓이</em>도 같을까?', sub: '맞고 틀린 것은 없어요.', picks: ['길이가 같으니 넓이도 같아요', '모양에 따라 다를 수 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${rect(280, 130, 240, 240)}${tx(400, 112, '4 cm', 42)}`, '한 변이 4센티미터인 정사각형'), q: '먼저 아는 것! 한 변이 <em>4 cm</em>인 정사각형의 둘레는?', choices: ['8 cm', '12 cm', '16 cm'], answer: '16 cm', hint: '네 변의 길이를 모두 더해요.', fb: '맞아요! <em>4 × 4 = 16 cm</em>예요.' },
  predict: {
    art: () => fields(false),
    done: () => fields(true),
    q: '둘레가 20 m로 같은 두 밭, <em>넓이</em>는?', picks: ['둘이 같아요', '가 밭이 넓어요', '나 밭이 넓어요'], right: '가 밭이 넓어요',
    whys: ['둘레가 같아서', '나 밭이 더 길어서', '가 밭이 안이 더 꽉 차 보여서'], go: '🔲 1 m 칸 깔아 보기',
    say: '1 m 칸을 깔면 가 밭은 <em>25칸</em>, 나 밭은 <em>16칸</em>이에요.', next: '기울어진 밭의 넓이 ▶', label: '어느 밭이 넓은지 예상',
  },
  plans: {
    art: () => cream(para(), '밑변 6, 높이 4, 비스듬한 변 5인 평행사변형'),
    head: '이번엔 <em>기울어진 밭</em>(평행사변형)의 넓이를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '평행사변형 넓이 구하기',
    ask: { q: '✅ 넓이가 맞게 나온 방법의 <em>같은 점</em>은?', choices: ['안에 1 ㎠가 몇 개 들어가는지 알아냈어요', '비스듬한 변의 길이를 곱했어요', '변의 길이를 모두 더했어요'], answer: '안에 1 ㎠가 몇 개 들어가는지 알아냈어요', hint: '잘라 옮기기와 칸 세기를 견줘 봐요.', fb: '발견! 넓이는 <em>1 ㎠가 몇 개</em>인지예요. 평행사변형은 <em>밑변 × 높이</em>로 셀 수 있어요.' },
  },
  explainArt: () => cut('넓이는 그대로예요'),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return blue(`${head('둘레: 변의 길이의 합')}${poly([[300, 130], [500, 130], [600, 270], [500, 410], [300, 410], [200, 270]], SOIL)}${tx(400, 116, '3 cm', 34)}${tx(400, 285, '정육각형', 46)}${tx(400, 476, '3 × 6 = 18 cm', 52, OR)}`, '정육각형의 둘레');
    if (i === 1) return cream(`${head('둘레 구하기')}${rect(90, 150, 260, 150)}${tx(220, 355, '직사각형', 40)}${tx(220, 420, '(가로+세로) × 2', 36, OR)}${poly([[580, 110], [680, 230], [580, 350], [480, 230]])}${tx(580, 400, '마름모', 40)}${tx(580, 458, '한 변 × 4', 36, OR)}`, '직사각형과 마름모의 둘레');
    if (i === 2) return blue(`${head('넓이의 단위')}${rect(110, 170, 80, 80, GRASS)}${tx(150, 310, '1 ㎠', 46)}${tx(150, 370, '한 변 1 cm', 32)}${rect(320, 130, 160, 160, GRASS)}${tx(400, 350, '1 ㎡', 46)}${tx(400, 410, '한 변 1 m', 32)}${rect(560, 110, 200, 200, GRASS)}${tx(660, 370, '1 ㎢', 46)}${tx(660, 430, '한 변 1 km', 32)}${tx(400, 484, '그림 크기는 실제와 달라요', 30, '#475569')}`, '제곱센티미터, 제곱미터, 제곱킬로미터');
    if (i === 3) return cream(`${head('직사각형의 넓이')}${rect(250, 120, 300, 200)}${grid(250, 120, 6, 4, 50)}${tx(400, 366, '6 cm', 36)}${tx(600, 232, '4 cm', 36)}${tx(400, 450, '가로 × 세로 = 24 ㎠', 48, OR)}`, '직사각형의 넓이');
    if (i === 4) return cut('밑변 × 높이');
    if (i === 5) return blue(`${head('삼각형 2개 = 평행사변형')}${poly([[180, 360], [500, 360], [300, 140]], SOIL)}${poly([[500, 360], [620, 140], [300, 140]], '#bfdbfe')}${dash([300, 140], [300, 360])}${tx(340, 290, '높이', 34, RED)}${tx(340, 406, '밑변', 38)}${tx(400, 476, '밑변 × 높이 ÷ 2', 48, OR)}`, '삼각형의 넓이');
    return cream(`${poly([[60, 300], [380, 300], [300, 130], [140, 130]])}${tx(220, 116, '윗변', 34)}${tx(220, 346, '아랫변', 34)}${tx(220, 420, '(윗변+아랫변)', 34, OR)}${tx(220, 466, '× 높이 ÷ 2', 34, OR)}${poly([[580, 100], [710, 230], [580, 360], [450, 230]])}${dash([450, 230], [710, 230])}${dash([580, 100], [580, 360])}${tx(580, 420, '대각선×대각선', 34, BL)}${tx(580, 466, '÷ 2', 34, BL)}`, '사다리꼴과 마름모의 넓이');
  },
  cards: [
    { t: '<em>둘레</em>는 변의 길이를 모두 더한 거예요. 정다각형은 <em>한 변 × 변의 수</em>예요.' },
    { t: '직사각형과 평행사변형의 둘레는 <em>(두 변의 합) × 2</em>, 마름모는 <em>한 변 × 4</em>예요.' },
    { t: '넓이는 <em>1 ㎠, 1 ㎡, 1 ㎢</em> 같은 단위가 몇 개인지로 나타내요.', say: '넓이는 일 제곱센티미터, 일 제곱미터, 일 제곱킬로미터 같은 단위가 몇 개인지로 나타내요.' },
    { t: '직사각형의 넓이는 <em>가로 × 세로</em>예요.' },
    { t: '평행사변형의 넓이는 <em>밑변 × 높이</em>예요. 비스듬한 변이 아니에요.' },
    { t: '삼각형의 넓이는 <em>밑변 × 높이 ÷ 2</em>예요.' },
    { t: '사다리꼴은 <em>(윗변+아랫변) × 높이 ÷ 2</em>, 마름모는 <em>대각선 × 대각선 ÷ 2</em>예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => cream(para(), '평행사변형'), q: '다람이에게 <em>평행사변형</em>의 넓이 구하는 법을 알려 줄래?', sub: '“높이”라는 말도 써 봐요.', picks: ['밑변에 높이를 곱해', '밑변에 비스듬한 변을 곱해', '네 변을 모두 더해', '아직 잘 모르겠어요'] },
  wonder: ['둘레가 같을 때 가장 넓은 모양은 뭘까?', '우리 집 넓이는 몇 ㎡일까?', '동그란 밭의 넓이는 어떻게 구할까?', '지금은 없어요'],
  names: { count: '정사각형의 둘레 (앞에서 배운 것)', same: '넓이가 맞게 나온 방법의 같은 점' },
  tips: ['책상·공책의 둘레를 재고 넓이도 어림해 보기', '“둘레야, 넓이야?”를 먼저 말하게 하기', '색종이를 잘라 옮겨 평행사변형을 직사각형으로 바꿔 보기'],
  notes: ['밭 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「다각형의 둘레와 넓이」 ([6수03-11] ~ [6수03-14]).'],
});

})();
