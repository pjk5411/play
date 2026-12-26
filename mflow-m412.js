/* 4-1 2단원 「각도」 — 지도서 흐름: 크기 비교 → 각도기(1°) → 예각·둔각 → 어림 → 합과 차 → 삼각형 180° → 사각형 360° */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57';
const R = d => d * Math.PI / 180;
/* 꼭짓점에서 rot 도 방향으로 len 만큼 (수학처럼 반시계가 +) */
const pt = (x, y, rot, len) => [x + len * Math.cos(R(rot)), y - len * Math.sin(R(rot))];
const f = n => Math.round(n * 10) / 10;
/* 부채꼴 (각의 안쪽) */
const wedge = (x, y, r, a0, a1, fill, stroke = 'none') => { const [sx, sy] = pt(x, y, a0, r), [ex, ey] = pt(x, y, a1, r); return `<path d="M${f(x)} ${f(y)} L${f(sx)} ${f(sy)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f(ex)} ${f(ey)} Z" fill="${fill}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>`; };
const arc = (x, y, r, a0, a1, c, w = 6) => { const [sx, sy] = pt(x, y, a0, r), [ex, ey] = pt(x, y, a1, r); return `<path d="M${f(sx)} ${f(sy)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f(ex)} ${f(ey)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
const ray = (x, y, rot, len, c = INK, w = 8) => { const [ex, ey] = pt(x, y, rot, len); return `<path d="M${f(x)} ${f(y)} L${f(ex)} ${f(ey)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
/* 각 하나 */
const angle = (x, y, deg, len, rot = 0, c = '#f76b15', len2 = len) => `${arc(x, y, Math.min(len, len2) * .34, rot, rot + deg, c)}${ray(x, y, rot, len)}${ray(x, y, rot + deg, len2)}<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="${INK}"/>`;
/* 각 하나를 그림 상자 가운데에 맞춰 그리기 (문제용) */
const angleFig = (deg, rot, len = 150) => {
  const P = [[0, 0], pt(0, 0, rot, len), pt(0, 0, rot + deg, len)];
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const x = 200 - (Math.min(...xs) + Math.max(...xs)) / 2, y = 140 - (Math.min(...ys) + Math.max(...ys)) / 2;
  return `<svg viewBox="0 0 400 280" style="width:100%;max-height:56vh;height:auto;display:block;margin:auto">${angle(x, y, deg, len, rot)}</svg>`;
};
/* 각도기: 중심 (x,y), 반지름 r. 바깥 눈금은 왼쪽 0, 안쪽 눈금은 오른쪽 0 */
const protractor = (x, y, r) => {
  let s = `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y} L${x + r} ${y + r * .1} L${x - r} ${y + r * .1} Z" fill="#dff1ff" stroke="#4a90c2" stroke-width="3" stroke-linejoin="round"/>`;
  for (let a = 0; a <= 180; a += 5) { const [x1, y1] = pt(x, y, a, r), [x2, y2] = pt(x, y, a, r - (a % 10 ? r * .03 : r * .055)); s += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#2b5d85" stroke-width="${a % 10 ? 1 : 2}"/>`; }
  for (let a = 0; a <= 180; a += 10) {
    const lift = a === 0 || a === 180 ? r * .035 : 0, [ox, oy] = pt(x, y, a, r * .875), [ix, iy] = pt(x, y, a, r * .72);
    s += `<text x="${f(ox)}" y="${f(oy + r * .022 - lift)}" font-size="${f(r * .06)}" fill="#7a3b9a" text-anchor="middle">${180 - a}</text><text x="${f(ix)}" y="${f(iy + r * .022 - lift)}" font-size="${f(r * .056)}" fill="#14532d" text-anchor="middle">${a}</text>`;
  }
  return s + `<path d="M${x - r} ${y}H${x + r}" stroke="#2b5d85" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * .025}" fill="none" stroke="#c22a30" stroke-width="3"/>`;
};
const protFig = deg => `<svg viewBox="0 0 440 250" style="width:100%;max-height:56vh;height:auto;display:block;margin:auto">${protractor(220, 215, 200)}${ray(220, 215, 0, 212, '#c2410c', 5)}${ray(220, 215, deg, 212, '#c2410c', 5)}</svg>`;

/* 각이 주어진 다각형 (삼각형·사각형) 꼭짓점 구하기 */
const triPts = (A, B) => { const L = 300, c = L * Math.sin(R(B)) / Math.sin(R(180 - A - B)); return [[0, 0], [L, 0], [c * Math.cos(R(A)), -c * Math.sin(R(A))]]; };
const quadPts = (A, B, C, D) => {
  const dir = [0, 180 - B, 360 - B - C, 540 - B - C - D], v = dir.map(d => [Math.cos(R(d)), -Math.sin(R(d))]);
  for (const [l1, l2] of [[240, 170], [240, 130], [200, 200], [260, 110], [170, 200], [280, 150], [150, 150], [220, 90]]) {
    const rx = -(l1 * v[0][0] + l2 * v[1][0]), ry = -(l1 * v[0][1] + l2 * v[1][1]), det = v[2][0] * v[3][1] - v[2][1] * v[3][0];
    const l3 = (rx * v[3][1] - ry * v[3][0]) / det, l4 = (v[2][0] * ry - v[2][1] * rx) / det;
    if (l3 > 80 && l4 > 80) { const p1 = [l1 * v[0][0], l1 * v[0][1]], p2 = [p1[0] + l2 * v[1][0], p1[1] + l2 * v[1][1]]; return [[0, 0], p1, p2, [p2[0] + l3 * v[2][0], p2[1] + l3 * v[2][1]]]; }
  }
  return null;
};
const fit = (P, box) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), w = Math.max(...xs) - Math.min(...xs), h_ = Math.max(...ys) - Math.min(...ys), k = Math.min((box[2]) / w, (box[3]) / h_); return P.map(p => [box[0] + (p[0] - Math.min(...xs)) * k + (box[2] - w * k) / 2, box[1] + (p[1] - Math.min(...ys)) * k + (box[3] - h_ * k) / 2]); };
const COL = ['#fca5a5', '#86efac', '#93c5fd', '#fcd34d'];
const dirOf = (p, q) => Math.atan2(-(q[1] - p[1]), q[0] - p[0]) * 180 / Math.PI;
const poly = (P, labels, o = {}) => {
  const n = P.length; let s = `<path d="M${P.map(p => `${f(p[0])} ${f(p[1])}`).join(' L')}Z" fill="#fff"/>`;
  P.forEach((p, i) => {
    const next = P[(i + 1) % n], prev = P[(i - 1 + n) % n]; let a0 = dirOf(p, next), a1 = dirOf(p, prev); while (a1 < a0) a1 += 360;
    s += wedge(p[0], p[1], o.r || 34, a0, a1, COL[i]);
  });
  s += `<path d="M${P.map(p => `${f(p[0])} ${f(p[1])}`).join(' L')}Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n;
  P.forEach((p, i) => {
    if (!labels[i]) return;
    const d = Math.hypot(cx - p[0], cy - p[1]), k = Math.min(.62, (o.d || 62) / d);
    s += tx(f(p[0] + (cx - p[0]) * k), f(p[1] + (cy - p[1]) * k + 9), labels[i], o.fs || 26);
  });
  return s;
};

/* 부채: 꼭짓점 (x,y), 벌어진 각 deg, 살 길이 len */
const fan = (x, y, deg, len, c) => { const a0 = 90 - deg / 2, a1 = 90 + deg / 2; let s = wedge(x, y, len, a0, a1, c, '#7a4a16'); for (let k = 0; k <= 5; k++) s += ray(x, y, a0 + deg * k / 5, len, '#7a4a16', k === 0 || k === 5 ? 8 : 3); return s + `<circle cx="${x}" cy="${y}" r="9" fill="#5b3a16"/>`; };
const fans = () => cream(`${fan(230, 390, 60, 290, '#fde68a')}${fan(600, 390, 110, 150, '#fbcfe8')}${tx(230, 460, '큰 부채', 44)}${tx(600, 460, '작은 부채', 44)}`, '크기가 다른 두 부채');
const overlay = () => cream(`${tx(400, 56, '꼭짓점과 한 변을 맞춰 겹치면', 42)}${wedge(300, 420, 150, 0, 110, 'rgba(244,114,182,.35)')}${wedge(300, 420, 300, 0, 60, 'rgba(250,204,21,.45)')}${ray(300, 420, 0, 320)}${ray(300, 420, 60, 320, '#a16207')}${ray(300, 420, 110, 190, '#be185d')}<circle cx="300" cy="420" r="9" fill="${INK}"/>${tx(560, 320, '큰 부채', 40, '#a16207')}${tx(150, 250, '작은 부채', 40, '#be185d')}${tx(560, 478, '더 벌어진 쪽은?  작은 부채', 34, '#c2410c')}`, '두 부채의 각을 겹쳐 본 그림');

const unit110 = () => { let s = ''; for (let k = 0; k < 11; k++) s += wedge(400, 360, 230, k * 10, k * 10 + 10, k % 2 ? '#fed7aa' : '#fdba74', '#c2410c'); return s + ray(400, 360, 0, 260) + ray(400, 360, 110, 260); };
const PLA = {
  dist: { btn: '📏 두 변 끝 사이를 자로 재기', name: '끝 사이 거리', ok: false, result: '길이가 바뀌면 달라져요', note: '같은 각인데도 변이 길면 거리가 커져요', art: () => blue(`${tx(400, 60, '같은 각, 다른 거리', 44)}${[[90, 130], [430, 280]].map(([x, len]) => { const [ex, ey] = pt(x, 400, 60, len); return `${angle(x, 400, 60, len)}<path d="M${x + len} 400 L${f(ex)} ${f(ey)}" stroke="#c22a30" stroke-width="6" stroke-dasharray="14 10"/>`; }).join('')}${tx(160, 470, '짧은 거리', 38, '#c22a30')}${tx(570, 470, '긴 거리', 38, '#c22a30')}`, '변의 길이가 다른 같은 각') },
  eye: { btn: '👀 「꽤 많이」라고 말하기', name: '눈으로 말하기', ok: false, result: '사람마다 달라요', note: '듣는 사람은 얼마나인지 몰라요', art: () => blue(`${angle(330, 360, 110, 220)}${tx(400, 70, '「꽤 많이 벌어졌어!」', 48)}${tx(600, 420, '얼마나?', 56, '#c22a30')}`, '벌어진 각') },
  unit: { btn: '🍕 작은 각 조각이 몇 개인지 세기', name: '조각 세기', ok: true, result: '조각 11개', note: '같은 조각을 빈틈없이 놓고 세요', art: () => blue(`${tx(400, 60, '같은 조각이 11개', 46)}${unit110()}${tx(400, 450, '조각이 다르면 수도 달라져요', 38, '#1d5b8f')}`, '작은 각 조각으로 채운 그림') },
  pro: { btn: '📐 각도기로 재기', name: '각도기', ok: true, result: '110°', note: '누가 재어도 같은 단위(도)를 써요', art: () => blue(`${protractor(400, 400, 340)}${ray(400, 400, 0, 355, '#c2410c', 7)}${ray(400, 400, 110, 355, '#c2410c', 7)}${tx(400, 470, '110°', 52, '#c2410c')}`, '각도기로 잰 각') },
};

room({
  css: '.m412-p{touch-action:none;cursor:pointer}',
  unit: {
    id: 'm412', s: 1, name: '각도', icon: '📐',
    concept: '각의 크기는 벌어진 정도예요. 각도기로 재어 도(°)로 나타내고, 삼각형의 세 각은 합이 180°, 사각형의 네 각은 360°예요.',
    explore() {
      let a = 0;
      const el = h(`<div style="width:100%;max-width:520px;margin:auto;text-align:center">
        <svg class="m412-p" viewBox="0 0 440 250" style="width:100%;height:auto;display:block">${protractor(220, 215, 196)}${ray(220, 215, 0, 204, '#c2410c', 5)}<g class="m412-r">${ray(220, 215, 0, 204, '#c2410c', 5)}<circle cx="${220 + 204}" cy="215" r="13" fill="#f76b15" stroke="#fff" stroke-width="3"/></g></svg>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px"><button class="bigbtn alt" data-d="5" style="margin:0;font-size:19px;padding:8px 2px">◀ 더 벌리기</button><button class="bigbtn alt" data-d="-5" style="margin:0;font-size:19px;padding:8px 2px">오므리기 ▶</button></div></div>`);
      const svg_ = $('svg', el), g = $('.m412-r', el);
      const set = v => { a = Math.max(0, Math.min(180, Math.round(v / 5) * 5)); g.setAttribute('transform', `rotate(${-a} 220 215)`); };
      const from = e => { const r = svg_.getBoundingClientRect(), x = (e.clientX - r.left) * 440 / r.width - 220, y = 215 - (e.clientY - r.top) * 250 / r.height; set(y < 0 ? (x > 0 ? 0 : 180) : Math.atan2(y, x) * 180 / Math.PI); };
      let drag = false;
      svg_.addEventListener('pointerdown', e => { drag = true; try { svg_.setPointerCapture(e.pointerId); } catch (err) { } from(e); });
      svg_.addEventListener('pointermove', e => { if (drag) from(e); });
      ['pointerup', 'pointercancel'].forEach(n => svg_.addEventListener(n, () => { drag = false; }));
      $$('button', el).forEach(b => b.onclick = () => { set(a + +b.dataset.d); SFX.tap(); });
      return {
        prompt: '주황 점을 끌어서<br><b>65°</b>인 각을 만들어 봐요.', visual: el, kind: 'check', checkLabel: '다 만들었어요 ✔', check: () => a === 65,
        hints: ['밑에 놓인 변이 가리키는 0부터 눈금을 읽어요.', '오른쪽에서 0으로 시작하는 눈금은 안쪽 눈금이에요.', '60과 70의 가운데를 찾아요.'],
        wrong: () => a === 115 ? '0에서 시작하는 눈금이 아닌 쪽을 읽었어요!' : a > 90 ? '65°는 직각보다 작아야 해요.' : null,
      };
    },
    explain: { q: '두 각의 크기를 견줄 때 <b>변의 길이</b>는 어떻게 생각해야 할까?', c: [
      { t: '상관없어요. 벌어진 정도만 봐요', ok: true, fb: '맞아요! 변을 길게 늘여도 각의 크기는 그대로예요.' },
      { t: '변이 긴 각이 항상 더 커요', ok: false, fb: '큰 부채와 작은 부채를 겹쳤던 그림을 떠올려 봐요.' },
      { t: '변이 짧은 각이 항상 더 커요', ok: false, fb: '짧고 좁게 벌어진 각도 있어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) { const d = pick([30, 40, 50, 60, 70, 110, 120, 130, 140, 150]); return { prompt: '밑의 변은 오른쪽을 향해요.<br>이 각은 <b>몇 도</b>일까?', visual: protFig(d), kind: 'choice', choices: [...new Set([d, 180 - d, d + 10, d - 10])].map(v => v + '°'), answer: d + '°', hints: ['직각보다 큰지 작은지 먼저 봐요.', '밑의 변이 가리키는 0에서 시작하는 눈금을 읽어요.'] }; }
      if (t === 1) { const kind = pick(['예각', '직각', '둔각']), d = kind === '예각' ? rand(4, 13) * 5 : kind === '직각' ? 90 : rand(22, 32) * 5; return { prompt: '이 각은 <b>어떤 각</b>일까?', visual: angleFig(d, rand(0, 35) * 10), kind: 'choice', choices: ['예각', '직각', '둔각'], answer: kind, hints: ['직각(90°)과 견주어요.', '직각보다 작으면 예각, 크면 둔각이에요.'] }; }
      if (t === 2) { const d = pick([30, 60, 90, 120, 150]); return { prompt: '각도를 <b>어림</b>해 봐요.<br>약 몇 도일까?', visual: angleFig(d, rand(0, 35) * 10), kind: 'choice', choices: shuffle([30, 60, 90, 120, 150].filter(v => v !== d)).slice(0, 3).concat(d).map(v => `약 ${v}°`), answer: `약 ${d}°`, hints: ['직각보다 작을까, 클까?', '직각을 셋으로 나누면 한 조각이 30°예요.'] }; }
      if (t === 3) {
        if (rand(0, 1)) { const x = rand(4, 22) * 5, y = rand(3, 13) * 5; return { prompt: `<b>${x}° + ${y}°</b>는 몇 도일까?`, visual: '<div class="mbig">📐 ＋ 📐</div>', kind: 'num', answer: x + y, hints: ['자연수의 덧셈처럼 더해요.', '답은 도(°) 수만 써요.'] }; }
        const x = rand(20, 34) * 5, y = rand(4, 18) * 5; return { prompt: `<b>${x}° − ${y}°</b>는 몇 도일까?`, visual: '<div class="mbig">📐 − 📐</div>', kind: 'num', answer: x - y, hints: ['자연수의 뺄셈처럼 빼요.', '답은 도(°) 수만 써요.'] };
      }
      if (t === 4) { let A, B; do { A = rand(7, 20) * 5; B = rand(7, 16) * 5; } while (180 - A - B < 35); const C = 180 - A - B, P = fit(triPts(A, B), [50, 30, 300, 220]); return { prompt: '삼각형의 <b>?</b>는 몇 도일까?', visual: `<svg viewBox="0 0 400 280" style="width:100%;max-height:56vh;height:auto;display:block;margin:auto">${poly(P, [A + '°', B + '°', '?'], { d: 58, fs: 24 })}</svg>`, kind: 'num', answer: C, hints: ['삼각형의 세 각의 크기의 합은 얼마일까?', '180°에서 두 각을 빼요.'], wrong: v => +v === A + B ? '그건 두 각의 합이에요. 180에서 빼야 해요.' : +v === 360 - A - B ? '삼각형은 세 각의 합이 360°일까?' : null }; }
      let A, B, C, D, P;
      do { A = rand(14, 22) * 5; B = rand(14, 22) * 5; C = rand(14, 24) * 5; D = 360 - A - B - C; P = D >= 60 && D <= 130 ? quadPts(A, B, C, D) : null; } while (!P);
      P = fit(P, [50, 30, 300, 220]);
      return { prompt: '사각형의 <b>?</b>는 몇 도일까?', visual: `<svg viewBox="0 0 400 280" style="width:100%;max-height:56vh;height:auto;display:block;margin:auto">${poly(P, [A + '°', B + '°', C + '°', '?'], { d: 52, fs: 22, r: 28 })}</svg>`, kind: 'num', answer: D, hints: ['사각형의 네 각의 크기의 합은 얼마일까?', '360°에서 세 각을 빼요.'], wrong: v => +v === A + B + C ? '그건 세 각의 합이에요. 360에서 빼야 해요.' : null };
    },
  },
  title: '어느 쪽이 더 많이 벌어졌을까?',
  story: {
    art: () => fans(),
    text: '{name}, 다람이와 곰이 부채를 폈어요. 서로 <em>“내 부채가 더 많이 벌어졌어!”</em>래요.',
    sub: '누구 말이 맞는지 어떻게 알 수 있을까요?',
  },
  think: { art: () => fans(), q: '<em>벌어진 정도</em>는 <em>어떻게</em> 견주면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['부채의 크기를 견줘요', '겹쳐 보거나 재어 봐요', '눈으로 한 번 보면 돼요', '잘 모르겠어요'] },
  know: { art: () => blue(`${angle(70, 340, 40, 190)}${angle(340, 340, 90, 190)}${angle(645, 340, 130, 115)}${tx(150, 430, '㉮', 52)}${tx(400, 430, '㉯', 52)}${tx(650, 430, '㉰', 52)}`, '세 개의 각'), q: '먼저 아는 것! <em>직각</em>은 어느 것일까?', choices: ['㉮', '㉯', '㉰'], answer: '㉯', hint: '책의 모서리처럼 생긴 각이에요.', fb: '맞아요! ㉯가 <em>직각</em>이에요.' },
  predict: {
    art: fans, done: overlay,
    q: '어느 부채의 <em>각</em>이 더 클까?', picks: ['큰 부채', '작은 부채', '똑같아요'], right: '작은 부채',
    whys: ['부채살이 더 길어서', '더 넓게 벌어져서', '종이가 더 커 보여서'], go: '🔍 겹쳐 보기',
    say: '꼭짓점과 한 변을 맞춰 겹치면 <em>작은 부채</em>가 더 많이 벌어졌어요. 변의 길이는 상관없어요.', next: '얼마나인지 말하는 법 찾기 ▶', label: '어느 부채의 각이 더 큰지 예상',
  },
  plans: {
    art: () => blue(`${tx(400, 60, '이 각이 얼마나 벌어졌는지', 44)}${angle(330, 420, 110, 280)}`, '벌어진 각'),
    head: '멀리 있는 친구에게 이 각이 <em>얼마나</em> 벌어졌는지 알려 주려면?', items: PLA, label: '벌어진 정도 알려 주기',
    ask: { q: '✅ 두 방법의 <em>좋은 점</em>은?', choices: ['벌어진 정도를 수로 말할 수 있어요', '변의 길이를 알 수 있어요', '재지 않고 말할 수 있어요'], answer: '벌어진 정도를 수로 말할 수 있어요', hint: '「11개」와 「110°」의 공통점은 무엇일까요?', fb: '발견! 작은 각을 <em>단위</em>로 삼으면 수로 말할 수 있어요. 모두가 함께 쓰는 단위가 <em>도(°)</em>예요.' },
  },
  explainArt: () => blue(`${angle(100, 380, 50, 160)}${angle(420, 380, 50, 330)}${tx(400, 60, '두 각 모두 50°', 46)}${tx(180, 450, '짧은 변', 40)}${tx(600, 450, '긴 변', 40)}`, '변의 길이가 다른 같은 각'),
  concept: i => {
    if (i === 0) return blue(`${angle(100, 380, 50, 160)}${angle(420, 380, 50, 330)}${tx(400, 60, '벌어진 정도가 같으면 같은 크기', 40)}${tx(180, 450, '50°', 50, '#c2410c')}${tx(600, 450, '50°', 50, '#c2410c')}`, '같은 크기의 각 두 개');
    if (i === 1) { let s = ''; for (let a = 0; a <= 90; a += 5) { const [x1, y1] = pt(230, 420, a, 300), [x2, y2] = pt(230, 420, a, a % 15 ? 280 : 262); s += `<path d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}" stroke="#2b5d85" stroke-width="3"/>`; } return cream(`${wedge(230, 420, 260, 0, 1.6, '#f76b15', '#f76b15')}${angle(230, 420, 90, 320)}${s}<path d="M230 385H265V420" fill="none" stroke="${INK}" stroke-width="4"/>${tx(630, 200, '직각 = 90°', 54)}${tx(630, 290, '90으로 나눈 하나', 34, '#1d5b8f')}${tx(630, 350, '= 1° (1도)', 50, '#c2410c')}`, '직각을 90으로 나눈 그림'); }
    if (i === 2) return blue(`${protractor(400, 390, 330)}${ray(400, 390, 0, 345, '#c2410c', 7)}${ray(400, 390, 50, 345, '#c2410c', 7)}${tx(400, 465, '0에서 시작하는 눈금 → 50°', 40, '#c2410c')}`, '각도기로 50도를 재는 그림');
    if (i === 3) return cream(`${angle(60, 320, 45, 180)}${angle(330, 320, 90, 180)}<path d="M330 290H360V320" fill="none" stroke="${INK}" stroke-width="4"/>${angle(650, 320, 135, 130)}${tx(150, 400, '예각', 50, '#1d5b8f')}${tx(390, 400, '직각', 50)}${tx(640, 400, '둔각', 50, '#c2410c')}${tx(150, 450, '90°보다 작음', 28)}${tx(390, 450, '90°', 28)}${tx(640, 450, '90°보다 큼', 28)}`, '예각 직각 둔각');
    if (i === 4) return blue(`${[30, 45, 90].map((d, k) => `${angle(80 + k * 270, 330, d, 170)}${tx(150 + k * 265, 410, d + '°', 50, '#c2410c')}`).join('')}${tx(400, 80, '어림할 때 쓰는 기준', 46)}`, '기준이 되는 각');
    if (i === 5) return cream(`${wedge(250, 420, 260, 0, 40, '#fca5a5', INK)}${wedge(250, 420, 260, 40, 70, '#86efac', INK)}${arc(250, 420, 130, 0, 70, '#f76b15')}${ray(250, 420, 0, 300)}${ray(250, 420, 70, 300)}<circle cx="250" cy="420" r="8" fill="${INK}"/>${tx(400, 70, '40° + 30° = 70°', 58)}${tx(640, 260, '70° − 30° = 40°', 36, '#1d5b8f')}`, '각도의 합');
    if (i === 6) { const P = fit(triPts(70, 50), [60, 60, 300, 260]); return blue(`${poly(P, ['70°', '50°', '60°'], { r: 46, d: 74, fs: 30 })}${wedge(590, 300, 130, 0, 70, COL[0], INK)}${wedge(590, 300, 130, 70, 130, COL[2], INK)}${wedge(590, 300, 130, 130, 180, COL[1], INK)}<path d="M440 300H740" stroke="${INK}" stroke-width="5"/>${tx(590, 355, '한 직선 = 180°', 36)}${tx(400, 450, '삼각형의 세 각의 합 = 180°', 46, '#c2410c')}`, '삼각형의 세 각을 모으면 직선'); }
    const P = fit(quadPts(100, 80, 110, 70), [50, 70, 300, 250]);
    return cream(`${poly(P, ['100°', '80°', '110°', '70°'], { r: 40, d: 62, fs: 28 })}${wedge(600, 220, 125, 0, 100, COL[0], INK)}${wedge(600, 220, 125, 100, 180, COL[1], INK)}${wedge(600, 220, 125, 180, 290, COL[2], INK)}${wedge(600, 220, 125, 290, 360, COL[3], INK)}${tx(600, 385, '한 바퀴 = 360°', 36)}${tx(400, 460, '사각형의 네 각의 합 = 360°', 46, '#c2410c')}`, '사각형의 네 각을 모으면 한 바퀴');
  },
  cards: [
    { t: '각의 크기는 <em>벌어진 정도</em>예요. 변의 길이와 상관없어요.' },
    { t: '직각을 똑같이 90으로 나눈 하나가 <em>1°</em>(1도)예요. 직각은 90°.', say: '직각을 똑같이 구십으로 나눈 하나가 일 도예요. 직각은 구십 도.' },
    { t: '각도기의 <em>중심</em>은 꼭짓점에, <em>밑금</em>은 한 변에 맞추고 0에서 시작하는 눈금을 읽어요.' },
    { t: '90°보다 작으면 <em>예각</em>, 90°보다 크고 180°보다 작으면 <em>둔각</em>이에요.', say: '구십 도보다 작으면 예각, 구십 도보다 크고 백팔십 도보다 작으면 둔각이에요.' },
    { t: '어림할 때는 <em>30°, 45°, 90°</em> 같은 기준을 떠올려요.' },
    { t: '각도는 자연수처럼 <em>더하고 뺄</em> 수 있어요.' },
    { t: '삼각형의 세 각의 크기의 합은 <em>180°</em>예요.' },
    { t: '사각형의 네 각의 크기의 합은 <em>360°</em>예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => overlay(), q: '곰에게 <em>각의 크기 견주는 법</em>을 알려 줄래?', sub: '“벌어진”이라는 말도 써 봐요.', picks: ['부채가 크면 각도 커', '벌어진 정도를 각도기로 재면 돼', '변이 길면 각이 커', '아직 잘 모르겠어요'] },
  wonder: ['1°보다 작은 각도 있을까?', '오각형의 각을 다 더하면 얼마일까?', '한 바퀴는 왜 360°일까?', '지금은 없어요'],
  names: { count: '직각 찾기 (앞에서 배운 것)', same: '벌어진 정도를 말하는 방법' },
  tips: ['집에서 문·노트북·가위를 벌려 보고 예각인지 둔각인지 말하기', '“직각보다 클까, 작을까?”를 먼저 물어보기', '종이 삼각형의 세 귀퉁이를 찢어 한 줄로 모아 보기'],
  notes: ['삼각형·사각형 그림은 주어진 각도에 맞춰 그렸어요. 화면에서는 각도기로 직접 재는 것과 조금 다를 수 있어요.', '교육과정: 4학년 1학기 「각도」.'],
});

})();
