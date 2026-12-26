/* 6-1 2단원 「각기둥과 각뿔」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: 각기둥 → 이름·구성 요소 → 각기둥의 전개도 알기·그리기 → 각뿔 → 이름·구성 요소). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', SIDE = '#bfdbfe', BASE = '#fbbf24', PALE = '#fff';
const KR = { 3: '삼', 4: '사', 5: '오', 6: '육', 7: '칠', 8: '팔' };
const PR = n => `${KR[n]}각기둥`, PY = n => `${KR[n]}각뿔`;

/* 입체 그림: 보이는 모서리는 실선, 가려진 모서리는 점선 */
const C = .93, S = .37;
const sub = (a, b) => a.map((v, i) => v - b[i]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const mean = ps => ps[0].map((_, i) => ps.reduce((s, p) => s + p[i], 0) / ps.length);
const solid = (cx, cy, V, F, fill = () => SIDE, o = {}) => {
  const P = V.map(([x, y, z]) => [cx + x, cy - y * C + z * S]);
  const mid = mean(V);
  const vis = F.map(f => { let n = cross(sub(V[f[1]], V[f[0]]), sub(V[f[2]], V[f[0]])); if (dot(n, sub(mean(f.map(i => V[i])), mid)) < 0) n = n.map(v => -v); return dot(n, [0, S, C]) > 1e-6; });
  const E = new Map();
  F.forEach((f, k) => f.forEach((a, j) => { const b = f[(j + 1) % f.length], key = a < b ? a + '-' + b : b + '-' + a; E.set(key, E.get(key) || vis[k]); }));
  const pts = f => f.map(i => P[i].map(v => v.toFixed(1)).join(',')).join(' ');
  let s = F.map((f, k) => vis[k] ? `<polygon points="${pts(f)}" fill="${fill(k)}" fill-opacity=".8"/>` : '').join('');
  if (o.hiddenFill) s += F.map((f, k) => !vis[k] && fill(k) !== SIDE ? `<polygon points="${pts(f)}" fill="${fill(k)}" fill-opacity=".45"/>` : '').join('');
  [false, true].forEach(front => E.forEach((v, key) => { if (v !== front) return; const [a, b] = key.split('-').map(Number); s += `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${INK}" stroke-width="${front ? 6 : 4}" stroke-linecap="round"${front ? '' : ' stroke-dasharray="10 11"'}/>`; }));
  return { s, P, vis };
};
const ring = (n, R, y, turn = 0) => Array.from({ length: n }, (_, i) => { const t = Math.PI / 2 + (i + .5) * 2 * Math.PI / n + turn; return [R * Math.cos(t), y, R * Math.sin(t)]; });
const turnOf = n => n === 4 ? .35 : n === 6 ? .12 : 0;
const prism = (cx, cy, n, R = 110, H = 170, fill, o) => {
  const V = [...ring(n, R, -H / 2, turnOf(n)), ...ring(n, R, H / 2, turnOf(n))];
  const F = [Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => n + i), ...Array.from({ length: n }, (_, i) => [i, (i + 1) % n, n + (i + 1) % n, n + i])];
  return solid(cx, cy, V, F, fill || (k => k < 2 ? BASE : SIDE), o);
};
const pyramid = (cx, cy, n, R = 120, H = 200, fill, o) => {
  const V = [...ring(n, R, -H / 2, turnOf(n)), [0, H / 2, 0]];
  const F = [Array.from({ length: n }, (_, i) => i), ...Array.from({ length: n }, (_, i) => [i, (i + 1) % n, n])];
  return solid(cx, cy, V, F, fill || (k => k ? SIDE : BASE), o);
};
/* 눕힌 삼각기둥: 밑면은 양옆의 삼각형 */
const lying = (cx, cy, fill) => {
  const tri = x => [[x, -70, 90], [x, -70, -90], [x, 80, 0]];
  const turn = ([x, y, z]) => { const a = .55; return [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)]; };
  const V = [...tri(-170), ...tri(170)].map(turn);
  return solid(cx, cy, V, [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]], fill, { hiddenFill: true });
};
/* 각기둥의 전개도: 옆면 n개를 나란히, 밑면 2개를 위아래에 (same이면 둘 다 위) */
const net = (cx, cy, n, s = 62, H = 130, same = false) => {
  const x0 = cx - n * s / 2, y0 = cy - H / 2, k = Math.floor((n - 1) / 2);
  const poly = (ax, y, dir) => { const R = s / (2 * Math.sin(Math.PI / n)), ap = R * Math.cos(Math.PI / n), mx = ax + s / 2, my = y + dir * ap; return Array.from({ length: n }, (_, i) => { const t = -dir * Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; return `${(mx + R * Math.cos(t)).toFixed(1)},${(my + R * Math.sin(t)).toFixed(1)}`; }).join(' '); };
  const base = (i, y, dir) => `<polygon points="${poly(x0 + i * s, y, dir)}" fill="${BASE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const fold = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="6"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 7"/>`;
  const folds = () => Array.from({ length: n - 1 }, (_, i) => fold(x0 + (i + 1) * s, y0 + 3, x0 + (i + 1) * s, y0 + H - 3)).join('') + (same ? fold(x0 + 3, y0, x0 + s - 3, y0) + fold(x0 + (n - 1) * s + 3, y0, x0 + n * s - 3, y0) : fold(x0 + k * s + 3, y0, x0 + (k + 1) * s - 3, y0) + fold(x0 + k * s + 3, y0 + H, x0 + (k + 1) * s - 3, y0 + H));
  return Array.from({ length: n }, (_, i) => `<rect x="${x0 + i * s}" y="${y0}" width="${s}" height="${H}" fill="${SIDE}" stroke="${INK}" stroke-width="5"/>`).join('') + (same ? base(0, y0, -1) + base(n - 1, y0, -1) : base(k, y0, -1) + base(k, y0 + H, 1)) + folds();
};

const SV = (body, vb = '0 0 400 300', label = '입체도형 그림') => `<svg viewBox="${vb}" style="width:100%;max-width:clamp(230px,32vw,380px);display:block;margin:auto" role="img" aria-label="${label}">${body}</svg>`;
const lie = (mode = 0) => lying(400, 260, k => mode && k < 2 ? BASE : SIDE);
const tent = () => cream(`${tx(400, 66, '삼각 지붕 초콜릿 상자', 46)}${lie(0).s}${tx(400, 468, '눕혀 놓은 상자', 36)}`, '옆으로 눕힌 삼각기둥 모양 상자');
const found = () => cream(`${tx(400, 66, '서로 평행하고 합동인 두 면', 42)}${lie(1).s}${tx(400, 468, '노란 두 삼각형이 밑면', 40, OR)}`, '양옆의 두 삼각형이 색칠된 삼각기둥');
const fiveE = (note, c, mode) => cream(`${tx(400, 60, '오각기둥의 모서리', 44)}${prism(400, 250, 5, 140, 200, null).s}${tx(400, 456, note, 40, c)}`, '오각기둥 겨냥도');
const calc = (top, line, note, c) => blue(`${tx(400, 100, top, 46)}${tx(400, 260, line, 70, c)}${tx(400, 400, note, 40, c)}`, top);
const PLA = {
  count: { btn: '👆 겨냥도에서 하나씩 세기', name: '세기', ok: true, result: '15개', note: '점선까지 세요', art: () => fiveE('실선과 점선 모두 15개', GR) },
  tri: { btn: '✖️ 밑면의 변 수 × 3', name: '×3', ok: true, result: '15개', note: '위 5 + 아래 5 + 옆 5', art: () => calc('위·아래·옆을 더하면', '5 × 3 = 15', '위 5개, 아래 5개, 옆 5개', GR) },
  ver: { btn: '🔵 꼭짓점 수와 같다', name: '꼭짓점', ok: false, result: '10개', note: '세로 모서리를 빠뜨려요', art: () => calc('꼭짓점을 세면', '5 × 2 = 10', '모서리 수와 달라요', RED) },
  face: { btn: '🟦 면마다 4개씩', name: '면×4', ok: false, result: '28개', note: '한 모서리를 두 번 세요', art: () => calc('면 7개에 4개씩 하면', '7 × 4 = 28', '모서리 하나는 두 면이 함께 써요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
const ch = (prompt, say, answer, others, hints, visual) => ({ prompt, say, visual, kind: 'choice', choices: [answer, ...others], answer, hints });
const nq = (prompt, say, visual, answer, hints) => ({ prompt, say, visual, kind: 'num', answer, hints });

room({
  css: '.m612 svg{width:100%;max-width:280px;display:block;margin:auto}.m612 circle{cursor:pointer}@media (min-width:700px){.m612 svg{max-width:340px}}',
  unit: {
    id: 'm612', g: 6, s: 1, name: '각기둥과 각뿔', icon: '⛺',
    concept: '각기둥은 서로 평행하고 합동인 두 밑면과 직사각형 옆면이 있고, 각뿔은 밑면 하나와 한 점에서 만나는 삼각형 옆면이 있어요.',
    explore() {
      const on = new Set();
      const el = h(`<div class="m612" style="width:100%;text-align:center"><svg viewBox="0 -18 400 286"></svg><div class="m6cnt" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6">꼭짓점을 눌러 세요</div></div>`);
      const sv = $('svg', el), cnt = $('.m6cnt', el);
      const g = prism(200, 125, 5, 135, 150, k => k < 2 ? '#fde68a' : SIDE);
      const draw = () => {
        sv.innerHTML = g.s + g.P.map((p, i) => `<circle data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="17" fill="${on.has(i) ? '#ea580c' : '#fff'}" fill-opacity="${on.has(i) ? 1 : .01}" stroke="${on.has(i) ? '#7c2d12' : 'none'}" stroke-width="3"/>`).join('');
        $$('circle', sv).forEach(c => c.onclick = () => { const i = +c.dataset.i; SFX.tap(); if (on.has(i)) on.delete(i); else on.add(i); draw(); cnt.textContent = on.size ? `누른 점: ${on.size}개` : '꼭짓점을 눌러 세요'; });
      };
      draw();
      return {
        prompt: '이 각기둥의<br><b>꼭짓점</b>을<br>모두 눌러 봐요.', say: '이 각기둥의 꼭짓점을 모두 눌러 봐요.', visual: el, kind: 'check', checkLabel: '다 눌렀어요 ✔', check: () => on.size === 10,
        hints: ['꼭짓점은 모서리와 모서리가 만나는 점이에요.', '점선이 만나는 뒤쪽 점도 있어요.'],
        wrong: () => '아직 안 누른 꼭짓점이 있어요.',
      };
    },
    explain: { q: '각뿔의 옆면은<br>왜 모두 <b>삼각형</b>일까?', c: [
      { t: '밑면의 각 변이 한 점과 이어져서', ok: true, fb: '맞아요! 변의 두 끝점과 꼭대기 점, 세 점이 삼각형이에요.' },
      { t: '밑면이 언제나 삼각형이라서', ok: false, fb: '밑면은 사각형, 오각형도 될 수 있어요.' },
      { t: '옆면은 직사각형을 반으로 잘라서', ok: false, fb: '자른 것이 아니라 한 점에 모인 거예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const n = rand(3, 6), isP = rand(0, 1), N = isP ? PR : PY, M = isP ? PY : PR;
        return ch('이 입체도형의<br><b>이름</b>은?', '이 입체도형의 이름은 무엇일까요?', N(n), [M(n), N(n === 6 ? 4 : n + 1), N(n === 3 ? 5 : n - 1)], ['밑면이 몇 개인지 먼저 봐요.', '밑면의 모양으로 이름을 붙여요.'], SV((isP ? prism(200, 150, n, 120, 150) : pyramid(200, 150, n, 120, 210)).s));
      }
      if (t === 1) {
        const n = rand(3, 8), [w, v] = pick([['면', n + 2], ['모서리', 3 * n], ['꼭짓점', 2 * n]]);
        return nq(`<b>${PR(n)}</b>의<br><b>${w}</b>${josa(w, '은', '는')} 몇 개?`, `${PR(n)}의 ${w}${josa(w, '은', '는')} 몇 개일까요?`, big('⛺'), v, [`밑면은 ${KR[n]}각형이에요.`, '위, 아래, 옆을 나눠 세요.']);
      }
      if (t === 2) {
        const n = rand(3, 8), [w, v] = pick([['면', n + 1], ['모서리', 2 * n], ['꼭짓점', n + 1]]);
        return nq(`<b>${PY(n)}</b>의<br><b>${w}</b>${josa(w, '은', '는')} 몇 개?`, `${PY(n)}의 ${w}${josa(w, '은', '는')} 몇 개일까요?`, big('🔺'), v, [`밑면은 ${KR[n]}각형이에요.`, '꼭대기 점을 잊지 마요.']);
      }
      if (t === 3) {
        const n = rand(3, 7), isP = rand(0, 1), N = isP ? PR : PY, [w, v] = isP ? pick([['모서리', 3 * n], ['꼭짓점', 2 * n], ['면', n + 2]]) : pick([['모서리', 2 * n], ['면', n + 1]]);
        return ch(`<b>${w}</b>${josa(w, '이', '가')} <b>${v}개</b>인<br><b>${isP ? '각기둥' : '각뿔'}</b>의 이름은?`, `${w}${josa(w, '이', '가')} ${v}개인 ${isP ? '각기둥' : '각뿔'}의 이름은 무엇일까요?`, N(n), [n + 1, n - 1, n + 2].map(k => k < 3 ? 6 : k > 8 ? 4 : k).filter((k, j, a) => k !== n && a.indexOf(k) === j).map(N), ['밑면의 변이 몇 개인지 거꾸로 생각해요.'], big('🔍'));
      }
      if (t === 4) {
        const n = pick([3, 4, 5, 6]);
        return ch('이 전개도를 접으면<br>무엇이 될까?', '이 전개도를 접으면 어떤 입체도형이 될까요?', PR(n), [PY(n), PR(n === 6 ? 4 : n + 1), PR(n === 3 ? 5 : n - 1)], ['직사각형 옆면이 몇 개인지 세요.'], SV(net(200, 150, n, n > 4 ? 56 : 70, 100), '0 0 400 300', '각기둥의 전개도'));
      }
      const [p, ok, a, b] = pick([['<b>각기둥</b>에 대한<br>맞는 말은?', '두 밑면은 합동', '옆면은 삼각형', '밑면은 1개'], ['<b>각뿔</b>에 대한<br>맞는 말은?', '밑면은 1개', '옆면은 직사각형', '두 밑면이 평행'], ['<b>각기둥</b>의 밑면은?', '옆면과 수직', '늘 바닥에 있음', '1개뿐'], ['<b>각뿔의 높이</b>는?', '꼭대기에서 수직인 길이', '옆 모서리의 길이', '밑면 한 변의 길이']]);
      return ch(p, p.replace('<br>', ' ').replace(/<[^>]+>/g, ''), ok, [a, b], ['밑면과 옆면의 모양과 개수를 떠올려요.'], big('🤔'));
    },
  },
  title: '바닥에 닿은 면이 늘 밑면일까?',
  story: {
    art: tent,
    text: `{name}, 다람이가 <em>삼각 지붕 모양</em> 초콜릿 상자를 받았어요.`,
    sub: '상자는 옆으로 눕혀져 있어요.',
  },
  think: { art: tent, q: '입체도형의 <em>밑면</em>은 늘 <em>바닥</em>에 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['늘 바닥이에요', '아닐 수도 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 66, '직육면체', 46)}${prism(400, 280, 4, 170, 190, () => SIDE).s}`, '직육면체 겨냥도'), q: '먼저 아는 것! 직육면체에서 <em>서로 평행한 면</em>은 몇 쌍?', choices: ['1쌍', '3쌍', '6쌍'], answer: '3쌍', hint: '마주 보는 면끼리 짝을 지어요.', fb: '맞아요! 마주 보는 면이 <em>3쌍</em>이에요.' },
  predict: {
    art: tent,
    done: found,
    q: '이 각기둥의 <em>밑면</em>은 어느 면일까?', picks: ['바닥에 닿은 직사각형', '양옆의 두 삼각형', '비스듬한 두 직사각형'], right: '양옆의 두 삼각형',
    whys: ['바닥에 있으니까', '서로 평행하고 똑같이 생겨서', '면이 넓으니까'], go: '🔎 평행한 면 찾아보기',
    say: '<em>서로 평행하고 합동</em>인 두 삼각형이 밑면이에요. 바닥이 아니어도 돼요!', next: '모서리 수 세어 보기 ▶', label: '밑면 예상',
  },
  plans: {
    art: () => fiveE('모서리는 모두 몇 개?', INK),
    head: '<em>오각기둥의 모서리 수</em>를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '모서리 수 구하기',
    ask: { q: '✅ 맞게 나온 두 방법의 <em>같은 점</em>은?', choices: ['모서리를 한 번씩만 셌어요', '점선은 빼고 셌어요', '면의 수를 곱했어요'], answer: '모서리를 한 번씩만 셌어요', hint: '28개가 나온 방법은 무엇이 문제였나요?', fb: '발견! <em>★각기둥의 모서리 = 밑면의 변 × 3</em>, 하나도 겹치거나 빠지지 않아요.' },
  },
  explainArt: () => cream(`${tx(400, 60, '사각뿔', 46)}${pyramid(400, 270, 4, 170, 280).s}`, '사각뿔 겨냥도'),
  concept: i => {
    const head = t => tx(400, 56, t, 44);
    if (i === 0) return blue(`${head('각기둥')}${prism(400, 260, 3, 160, 210).s}${tx(400, 460, '밑면 2개(평행·합동), 옆면은 직사각형', 36)}`, '삼각기둥');
    if (i === 1) return cream(`${head('밑면의 모양이 이름')}${[3, 5, 6].map((n, k) => prism(140 + k * 260, 240, n, 95, 160).s + tx(140 + k * 260, 420, PR(n), 36)).join('')}`, '삼각기둥 오각기둥 육각기둥');
    if (i === 2) { const g = prism(360, 260, 4, 160, 220); return blue(`${head('구성 요소')}${g.s}<path d="M620 ${g.P[4][1]} V ${g.P[0][1]}" stroke="${OR}" stroke-width="7" stroke-linecap="round"/>${tx(690, 270, '높이', 40, OR)}${tx(400, 468, '높이: 두 밑면 사이의 거리', 36)}`, '사각기둥의 높이'); }
    if (i === 3) return cream(`${head('각기둥의 전개도')}${net(400, 260, 4, 100, 130)}${tx(400, 476, '모서리를 잘라 펼친 그림', 36)}`, '사각기둥의 전개도');
    if (i === 4) return blue(`${head('각뿔')}${pyramid(400, 260, 5, 160, 260).s}${tx(400, 468, '밑면 1개, 옆면은 삼각형', 36)}`, '오각뿔');
    if (i === 5) { const g = pyramid(400, 270, 4, 170, 280); return cream(`${head('각뿔의 꼭짓점과 높이')}${g.s}<line x1="${g.P[4][0]}" y1="${g.P[4][1]}" x2="400" y2="${270 + 140 * C}" stroke="${OR}" stroke-width="7" stroke-dasharray="14 9"/><circle cx="${g.P[4][0]}" cy="${g.P[4][1]}" r="11" fill="${OR}"/>${tx(600, 150, '각뿔의 꼭짓점', 34, OR)}${tx(600, 270, '점선: 높이', 34, OR)}`, '사각뿔의 높이'); }
    return blue(`${head('수의 규칙 (밑면의 변 = □)')}${tx(400, 150, '각기둥', 44, BL)}${tx(400, 220, '면 □+2 · 모서리 □×3 · 꼭짓점 □×2', 36)}${tx(400, 340, '각뿔', 44, OR)}${tx(400, 410, '면 □+1 · 모서리 □×2 · 꼭짓점 □+1', 36)}`, '각기둥과 각뿔의 수 규칙');
  },
  cards: [
    { t: '<em>각기둥</em>은 서로 평행하고 합동인 두 면이 있고, 옆면이 모두 직사각형이에요.' },
    { t: '각기둥은 <em>밑면의 모양</em>에 따라 삼각기둥, 사각기둥…이라고 해요.' },
    { t: '면과 면이 만나는 선은 <em>모서리</em>, 모서리가 만나는 점은 <em>꼭짓점</em>, 두 밑면 사이의 거리는 <em>높이</em>예요.' },
    { t: '<em>전개도</em>에서 잘린 모서리는 실선, 접는 모서리는 점선으로 그려요. 밑면 2개는 서로 반대쪽에 있어요.', say: '전개도에서 두 밑면은 서로 반대쪽에 있어요.' },
    { t: '<em>각뿔</em>은 밑면이 1개이고, 옆면이 모두 <em>삼각형</em>이에요.' },
    { t: '옆면이 모두 만나는 점이 <em>각뿔의 꼭짓점</em>, 거기서 밑면까지 수직인 길이가 <em>높이</em>예요.' },
    { t: '밑면의 변이 □개면 각기둥의 모서리는 <em>□×3</em>, 각뿔의 모서리는 <em>□×2</em>예요.', say: '각기둥의 모서리는 밑면의 변 수의 세 배, 각뿔은 두 배예요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: found, q: '다람이에게 각기둥의 <em>밑면</em>을 알려 줄래?', sub: '“평행”이라는 말도 써 봐요.', picks: ['서로 평행하고 합동인 두 면이야', '바닥에 닿은 면이야', '아직 잘 모르겠어요'] },
  wonder: ['밑면이 동그라미면 무엇이 될까?', '삼각뿔은 어느 면이 밑면일까?', '피라미드는 어떤 각뿔일까?', '지금은 없어요'],
  names: { count: '직육면체의 평행한 면 (앞에서 배운 것)', same: '맞게 나온 두 방법의 같은 점' },
  tips: ['집에 있는 상자에서 밑면 두 개 찾아보기', '상자를 잘라 전개도 만들어 보기', '“이 건 몇 각기둥?” 놀이 하기'],
  notes: ['초콜릿 상자는 지어낸 예시예요.', '겨냥도의 점선은 보이지 않는 모서리, 전개도의 점선은 접는 선이에요.', '교육과정: 6학년 1학기 「각기둥과 각뿔」.'],
});

})();
