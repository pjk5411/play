/* 4-2 2단원 「삼각형」 — 지도서 흐름: 분류하기 → 이등변·정삼각형 → 이등변의 성질 → 정삼각형의 성질 → 예각·둔각삼각형 */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', RED = '#c22a30';
const rad = d => d * Math.PI / 180;

/* 밑변 두 각(A 왼쪽, B 오른쪽)으로 꼭짓점 셋 만들기: 상자 (x,y,w,h) 안에 가득 */
const pts = (A, B, x, y, w, h_) => {
  const c = Math.sin(rad(B)) / Math.sin(rad(180 - A - B)), raw = [[0, 0], [1, 0], [c * Math.cos(rad(A)), -c * Math.sin(rad(A))]];
  const xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), bw = Math.max(...xs) - Math.min(...xs), bh = Math.max(...ys) - Math.min(...ys), s = Math.min(w / bw, h_ / bh);
  return raw.map(([px, py]) => [x + (w - bw * s) / 2 + (px - Math.min(...xs)) * s, y + (h_ - bh * s) / 2 + (py - Math.min(...ys)) * s]);
};
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const cen = P => [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
const shape = (P, fill = '#fde68a') => `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
/* 각의 크기 글: 꼭짓점 i 안쪽 */
const ang = (P, i, t, c = INK, fs = 34) => {
  const v = P[i], u = [P[(i + 1) % 3], P[(i + 2) % 3]].map(q => { const d = Math.hypot(q[0] - v[0], q[1] - v[1]); return [(q[0] - v[0]) / d, (q[1] - v[1]) / d]; });
  const b = [u[0][0] + u[1][0], u[0][1] + u[1][1]], L = Math.hypot(...b), half = Math.acos(Math.max(-1, Math.min(1, u[0][0] * u[1][0] + u[0][1] * u[1][1]))) / 2;
  const r = Math.max(54, Math.min(120, fs * .95 / Math.sin(half)));
  return tx(v[0] + b[0] / L * r, v[1] + b[1] / L * r + fs * .35, t, fs, c, 'middle', false);
};
/* 변 i(꼭짓점 i와 i+1 사이)의 길이 글 */
const side = (P, i, t, c = BL) => { const m = mid(P[i], P[(i + 1) % 3]), g = cen(P), d = Math.hypot(m[0] - g[0], m[1] - g[1]) || 1; return tx(m[0] + (m[0] - g[0]) / d * 46, m[1] + (m[1] - g[1]) / d * 46 + 12, t, 34, c); };
/* 길이가 같은 변 표시 */
const tick = (P, i, c = RED) => { const p = P[i], q = P[(i + 1) % 3], m = mid(p, q), d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d]; return `<line x1="${m[0] - n[0] * 18}" y1="${m[1] - n[1] * 18}" x2="${m[0] + n[0] * 18}" y2="${m[1] + n[1] * 18}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`; };
/* 이등변삼각형: 0,1 이 밑각, 같은 변은 1-2, 2-0 */
const iso = (base = 70, x = 180, y = 70, w = 440, h_ = 330) => pts(base, base, x, y, w, h_);
const isoArt = (P, extra = '') => shape(P) + tick(P, 1) + tick(P, 2) + extra;

const PLA = {
  fold: { btn: '📄 반으로 접어 겹치기', name: '접어 보기', ok: true, result: '두 각이 딱 겹쳐요', note: '접은 선 양쪽이 같아요', art: () => { const P = iso(); const m = mid(P[0], P[1]); return blue(`${isoArt(P)}<polygon points="${m.join(',')} ${P[1].join(',')} ${P[2].join(',')}" fill="#fca5a5" opacity=".7"/><line x1="${m[0]}" y1="${m[1]}" x2="${P[2][0]}" y2="${P[2][1]}" stroke="${INK}" stroke-width="5" stroke-dasharray="14 10"/>${tx(400, 468, '반으로 접으면 두 쪽이 겹쳐요', 40, OR)}`, '반으로 접은 삼각형'); } },
  meter: { btn: '📐 각도기로 재기', name: '각도기', ok: true, result: '70°와 70°', note: '밑의 두 각이 같아요', art: () => { const P = iso(); return blue(`${isoArt(P, ang(P, 0, '70°', OR) + ang(P, 1, '70°', OR))}${tx(400, 468, '두 각이 똑같이 70°', 40, OR)}`, '두 각을 잰 삼각형'); } },
  len: { btn: '📏 변의 길이만 재기', name: '길이만 재기', ok: false, result: '각의 크기는 알 수 없어요', note: '길이와 각은 다른 것', art: () => { const P = iso(); return blue(`${isoArt(P, side(P, 1, '6 cm') + side(P, 2, '6 cm'))}${ang(P, 0, '?', RED, 50)}${ang(P, 1, '?', RED, 50)}`, '길이만 잰 삼각형'); } },
  eye: { btn: '👀 눈으로만 보기', name: '눈대중', ok: false, result: '정확히는 몰라요', note: '비슷해 보여도 확인해야 해요', art: () => { const P = pts(70, 66, 180, 70, 440, 330); return blue(`${shape(P)}${tx(400, 468, '같아 보여도 다를 수 있어요', 40, RED)}`, '비슷해 보이는 삼각형'); } },
};

const T = 'triangle';
const pv = P => `<svg viewBox="0 0 440 320" style="width:100%;max-width:clamp(300px,34vw,420px);display:block;margin:auto">${P}</svg>`;
const choice = (prompt, answer, others, hints, visual) => ({ prompt, kind: 'choice', choices: [answer, ...others], answer, hints, visual, label: o => `<span class="m422c">${o}</span>`, say: prompt.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '') });
const byAngle = a => Math.max(...a) > 90 ? '둔각삼각형' : Math.max(...a) === 90 ? '직각삼각형' : '예각삼각형';
const ANG = ['예각삼각형', '직각삼각형', '둔각삼각형'];
const angSet = () => pick([[pick([50, 55, 60]), pick([65, 70])], [90, pick([40, 45, 50])], [pick([110, 115, 120]), pick([35, 40])]]);

room({
  css: '.choices.mch:has(.m422c){grid-template-columns:minmax(0,1fr)}',
  unit: {
    id: 'm422', s: 2, name: '삼각형', icon: '🔺',
    concept: '두 변의 길이가 같으면 이등변삼각형, 세 변이 같으면 정삼각형이에요. 각의 크기로는 예각·직각·둔각삼각형으로 나눠요.',
    explore() {
      let s = 6;
      const el = h(`<div style="width:100%;max-width:clamp(240px,36vw,400px);margin:auto;text-align:center">
        <svg viewBox="0 0 440 262" style="width:100%;max-width:clamp(300px,30vw,400px);height:auto;display:block;margin:auto"></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-d="-1" style="margin:0;font-size:18px;padding:6px">두 변 줄이기</button><button class="bigbtn alt" data-d="1" style="margin:0;font-size:18px;padding:6px">두 변 늘이기</button></div></div>`);
      const draw = () => {
        const u = 22, hgt = Math.sqrt(s * s - 16) * u, P = [[132, 244], [308, 244], [220, 244 - hgt]];
        const lab = (x, y, t) => tx(x, y, t, 30, BL);
        $('svg', el).innerHTML = `${shape(P)}${lab(220, 232, '8 cm')}${lab(Math.min(P[0][0], 176) - 54, 244 - hgt / 2, `${s} cm`)}${lab(Math.max(P[1][0], 264) + 54, 244 - hgt / 2, `${s} cm`)}`;
      };
      draw();
      $$('button', el).forEach(b => b.onclick = () => { const v = s + +b.dataset.d; if (v < 5 || v > 11) { SFX.no(); return; } s = v; SFX.tap(); draw(); });
      return {
        prompt: '<b>세 변이 모두 같게</b> 만들고<br><b>한 각의 크기</b>를 골라요.', visual: el, kind: 'choice', choices: ['45°', '60°', '90°', '30°'],
        check: v => s === 8 && v === '60°',
        hints: ['아래 변은 8 cm예요. 두 변도 몇 cm여야 할까?', '세 변이 같으면 세 각은 어떨까?', '세 각의 합은 180°예요.'],
        wrong: () => s !== 8 ? '먼저 세 변의 길이를 같게 만들어요.' : null,
      };
    },
    explain: { q: '정삼각형의 한 각은 왜 <b>60°</b>일까?', c: [
      { t: '세 각이 모두 같고, 더하면 180°라서', ok: true, fb: '맞아요! 180°를 똑같이 셋으로 나누면 60°예요.' },
      { t: '변이 8 cm라서', ok: false, fb: '변이 5 cm인 정삼각형도 한 각은 60°예요.' },
      { t: '삼각형의 각은 모두 60°라서', ok: false, fb: '직각삼각형에는 90°인 각이 있어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const [A, B] = angSet(), C = 180 - A - B, P = pts(A, B, 30, 30, 380, 260); return choice('각의 크기로 나누면<br>어떤 삼각형일까?', byAngle([A, B, C]), ANG.filter(n => n !== byAngle([A, B, C])), ['90°보다 큰 각이 있나 봐요.', '예각삼각형은 세 각이 모두 90°보다 작아요.'], pv(shape(P) + ang(P, 0, `${A}°`, INK, 26) + ang(P, 1, `${B}°`, INK, 26) + ang(P, 2, `${C}°`, INK, 26))); }
      if (t === 1) {
        const k = pick(['iso', 'eq', 'sca']), a = rand(5, 8);
        const [l, A, B] = k === 'eq' ? [[a, a, a], 60, 60] : k === 'iso' ? [[a, a + 3, a + 3], null, null] : [[7, 6, 5], null, null];
        let P;
        if (A) P = pts(A, B, 80, 30, 280, 210);
        else { const [c0, a1, b2] = l; const angA = Math.acos((c0 * c0 + b2 * b2 - a1 * a1) / (2 * c0 * b2)) * 180 / Math.PI, angB = Math.acos((c0 * c0 + a1 * a1 - b2 * b2) / (2 * c0 * a1)) * 180 / Math.PI; P = pts(angA, angB, 90, 30, 260, 210); }
        const vis = pv(shape(P) + l.map((v, j) => side(P, j, `${v} cm`)).join(''));
        const name = { iso: '이등변삼각형', eq: '정삼각형', sca: '세 변이 다 다른 삼각형' };
        return choice('변의 길이를 보고<br>알맞은 이름을 골라요.', name[k], k === 'eq' ? ['직각삼각형', '둔각삼각형'] : Object.values(name).filter(n => n !== name[k]), ['길이가 같은 변이 몇 개인지 봐요.'], vis);
      }
      if (t === 2) { const v = rand(2, 5) * 20, b = (180 - v) / 2, P = pts(b, b, 40, 30, 360, 250); return { prompt: '두 변이 같은 삼각형이에요.<br><b>□</b>는 몇 도?', visual: pv(isoArt(P, ang(P, 2, `${v}°`, INK, 26) + ang(P, 0, '□', OR, 34))), kind: 'num', answer: b, hints: ['길이가 같은 두 변 아래의 두 각은 같아요.', `180°에서 ${v}°를 빼고 반으로 나눠요.`], wrong: x => +x === 180 - v ? '그건 두 각의 합이에요. 반으로 나눠요.' : null }; }
      if (t === 3) { const b = rand(8, 14) * 5, v = 180 - 2 * b, P = pts(b, b, 40, 30, 360, 250); return { prompt: '두 변이 같은 삼각형이에요.<br><b>□</b>는 몇 도?', visual: pv(isoArt(P, ang(P, 0, `${b}°`, INK, 26) + ang(P, 2, '□', OR, 34))), kind: 'num', answer: v, hints: [`밑의 두 각은 모두 ${b}°예요.`, `180°에서 ${b}°를 두 번 빼요.`], wrong: x => +x === 180 - b ? '밑의 각이 두 개예요.' : null }; }
      if (t === 4) { const a = rand(4, 19), back = rand(0, 1); return back ? { prompt: `세 변의 길이의 합이<br><b>${a * 3} cm</b>인 정삼각형의<br>한 변은 몇 cm?`, visual: '<div class="mbig">🔺</div>', kind: 'num', answer: a, hints: ['정삼각형은 세 변이 같아요.', `${a * 3}${josa(a * 3, '을', '를')} 셋으로 똑같이 나눠요.`] } : { prompt: `한 변이 <b>${a} cm</b>인<br>정삼각형의 세 변의 합은<br>몇 cm?`, visual: '<div class="mbig">🔺</div>', kind: 'num', answer: a * 3, hints: ['정삼각형은 세 변이 같아요.', `${a}${josa(a, '을', '를')} 세 번 더해요.`] }; }
      const [A, B] = pick([[30, 40], [50, 60], [45, 45], [35, 55], [20, 50], [70, 80], [60, 30], [40, 30]]), C = 180 - A - B;
      return choice(`두 각이 <b>${A}°, ${B}°</b>인<br>삼각형은?`, byAngle([A, B, C]), ANG.filter(n => n !== byAngle([A, B, C])), ['남은 한 각을 먼저 구해요.', '세 각의 합은 180°예요.'], '<div class="mbig">📐</div>');
    },
  },
  title: '어떤 삼각형끼리 닮았을까?',
  story: {
    art: () => { const P = pts(70, 70, 70, 90, 260, 300), Q = pts(60, 60, 470, 90, 260, 300); return cream(`${isoArt(P, side(P, 1, '6 cm') + side(P, 2, '6 cm'))}${shape(Q, '#bfdbfe')}`, '깃발 두 개'); },
    text: '{name}, 다람이가 막대로 <em>삼각형 깃발</em>을 만들고 있어요. 두 막대를 <em>같은 길이</em>로 골랐대요.',
    sub: '길이가 같으면 각도 같아질까요?',
  },
  think: { art: () => { const P = iso(); return cream(isoArt(P), '두 변이 같은 삼각형'); }, q: '삼각형을 <em>어떻게</em> 무리 지을 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['변의 길이를 봐요', '각의 크기를 봐요', '색깔을 봐요', '잘 모르겠어요'] },
  know: { art: () => { const P = pts(60, 70, 180, 70, 440, 330); return blue(`${shape(P)}${ang(P, 0, '①')}${ang(P, 1, '②')}${ang(P, 2, '③')}`, '삼각형의 세 각'); }, q: '먼저 아는 것! 삼각형 <em>세 각의 합</em>은?', choices: ['90°', '180°', '360°'], answer: '180°', hint: '1학기 「각도」에서 세 각을 모아 봤어요.', fb: '맞아요! <em>180°</em>예요.' },
  predict: {
    art: () => { const P = iso(); return cream(`${isoArt(P)}${ang(P, 0, '?', OR, 50)}${ang(P, 1, '?', OR, 50)}${tx(400, 468, '빨간 표시가 있는 두 변은 길이가 같아요', 38)}`, '두 변이 같은 삼각형'); },
    done: () => { const P = iso(); return cream(`${isoArt(P, ang(P, 0, '70°', OR) + ang(P, 1, '70°', OR))}${tx(400, 468, '두 각이 같아요', 44, OR)}`, '두 각이 같은 삼각형'); },
    q: '두 변이 같으면 <em>아래의 두 각</em>은 어떨까?', picks: ['같아요', '달라요', '때마다 달라요'], right: '같아요',
    whys: ['양쪽이 똑같이 생겨서', '긴 변 때문에', '접으면 겹칠 것 같아서'], go: '📐 확인해 보기',
    say: '아래의 두 각이 <em>똑같이 70°</em>예요. 이렇게 두 변이 같은 삼각형을 <em>이등변삼각형</em>이라고 해요.', next: '여러 방법으로 확인하기 ▶', label: '이등변삼각형 예상',
  },
  plans: {
    art: () => { const P = iso(); return blue(isoArt(P), '두 변이 같은 삼각형'); },
    head: '두 각이 같은지 <em>네 가지</em>로 알아봐요.', items: PLA, label: '두 각 확인하기',
    ask: { q: '✅ 맞은 두 방법으로 <em>알게 된 것</em>은?', choices: ['길이가 같은 두 변 아래의 두 각이 같아요', '세 각이 모두 90°예요', '변이 길면 각도 늘 커져요'], answer: '길이가 같은 두 변 아래의 두 각이 같아요', hint: '접었을 때 어느 곳이 겹쳤나요?', fb: '발견! <em>이등변삼각형</em>은 <em>두 각의 크기</em>가 같아요.' },
  },
  explainArt: () => { const P = pts(60, 60, 180, 60, 440, 340); return blue(`${shape(P)}${tick(P, 0)}${tick(P, 1)}${tick(P, 2)}${ang(P, 0, '60°', OR)}${ang(P, 1, '60°', OR)}${ang(P, 2, '60°', OR)}${tx(400, 470, '60° + 60° + 60° = 180°', 44)}`, '정삼각형'); },
  concept: i => {
    const P = pts(70, 70, 80, 60, 260, 300), Q = pts(60, 60, 460, 60, 260, 300);
    if (i === 0) return blue(`${isoArt(P)}${shape(Q, '#bfdbfe')}${tick(Q, 0)}${tick(Q, 1)}${tick(Q, 2)}${tx(210, 430, '이등변삼각형', 42, OR)}${tx(590, 430, '정삼각형', 42, BL)}`, '이등변삼각형과 정삼각형');
    if (i === 1) return cream(`${shape(Q, '#bfdbfe')}${tick(Q, 0)}${tick(Q, 1)}${tick(Q, 2)}${tx(220, 180, '세 변이 같으면', 44)}${tx(220, 260, '두 변도 같으니', 44)}${tx(220, 340, '이등변삼각형이기도', 40, OR)}`, '정삼각형은 이등변삼각형');
    if (i === 2) { const R = iso(); return blue(`${isoArt(R, ang(R, 0, '70°', OR) + ang(R, 1, '70°', OR))}${tx(400, 468, '밑의 두 각이 같아요', 42)}`, '이등변삼각형의 두 각'); }
    if (i === 3) { const R = pts(60, 60, 180, 60, 440, 340); return cream(`${shape(R)}${ang(R, 0, '60°', OR)}${ang(R, 1, '60°', OR)}${ang(R, 2, '60°', OR)}${tx(400, 470, '정삼각형의 세 각은 60°', 42)}`, '정삼각형의 세 각'); }
    const A = pts(65, 60, 30, 90, 220, 260), B = pts(90, 45, 290, 90, 220, 260), C = pts(120, 30, 540, 130, 240, 200);
    if (i === 4) return blue(`${shape(A, '#bbf7d0')}${shape(B)}${shape(C, '#fecaca')}${tx(140, 420, '예각삼각형', 34)}${tx(400, 420, '직각삼각형', 34)}${tx(660, 420, '둔각삼각형', 34)}`, '각의 크기로 나눈 삼각형');
    if (i === 5) { const R = pts(120, 30, 90, 90, 620, 260); return cream(`${shape(R, '#fecaca')}${ang(R, 0, '120°', RED)}${ang(R, 1, '30°')}${ang(R, 2, '30°')}${tx(400, 440, '둔각이 하나라도 있으면 둔각삼각형', 40, OR)}`, '둔각삼각형'); }
    const R = pts(30, 30, 90, 110, 620, 230);
    return blue(`${isoArt(R, ang(R, 2, '120°', RED))}${tx(400, 70, '한 삼각형, 두 가지 이름', 46)}${tx(400, 430, '이등변삼각형이면서 둔각삼각형', 40, OR)}`, '두 가지로 부를 수 있는 삼각형');
  },
  cards: [
    { t: '두 변의 길이가 같으면 <em>이등변삼각형</em>, 세 변이 같으면 <em>정삼각형</em>이에요.' },
    { t: '정삼각형은 <em>이등변삼각형</em>이라고도 할 수 있어요.' },
    { t: '이등변삼각형은 <em>두 각의 크기</em>가 같아요.' },
    { t: '정삼각형은 <em>세 각이 모두 60°</em>예요.' },
    { t: '세 각이 모두 예각이면 <em>예각삼각형</em>, 둔각이 있으면 <em>둔각삼각형</em>이에요.' },
    { t: '둔각삼각형에도 <em>예각은 두 개</em> 있어요. 둔각이 하나라도 있는지 봐요.' },
    { t: '한 삼각형을 <em>변</em>과 <em>각</em>, 두 가지로 부를 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => { const P = iso(); return blue(isoArt(P, ang(P, 0, '70°', OR) + ang(P, 1, '70°', OR)), '이등변삼각형'); }, q: '다람이에게 <em>이등변삼각형</em>의 비밀을 알려 줄래?', sub: '“두 변”이나 “두 각”이라는 말도 써 봐요.', picks: ['두 변이 같으면 두 각도 같아', '세 각이 모두 같아', '각은 늘 90°야', '아직 잘 모르겠어요'] },
  wonder: ['둔각이 두 개인 삼각형도 있을까?', '정삼각형을 모으면 어떤 모양이 될까?', '집에서 이등변삼각형을 찾을 수 있을까?', '지금은 없어요'],
  names: { count: '삼각형 세 각의 합 (1학기에 배운 것)', same: '두 각을 확인한 결과' },
  tips: ['색종이를 반으로 접어 잘라 이등변삼각형 만들어 보기', '지붕·옷걸이에서 삼각형 찾아 이름 붙이기', '“왜 그렇게 생각해?”를 한 번 물어보기'],
  notes: ['그림의 길이는 지어낸 예시예요. 화면의 크기는 실제 cm가 아니에요.', '교육과정: 4학년 2학기 「삼각형」.'],
});

})();
