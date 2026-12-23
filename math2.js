/* 수학 모험 탑 — 2층(2학년) 12단원. index.html 의 addUnit · mRunUnit 을 그대로 써요. */
(() => {
const M2_START = MATH_UNITS.length;
/* ---------- 2학년 1학기: 세 자리 수 · 여러 가지 도형 · 덧셈과 뺄셈 ---------- */
// 2-1-1 세 자리 수
const m211_grid = (c, r, col) => `<svg viewBox="-1 -1 ${c * 9 + 2} ${r * 9 + 2}" width="${c * 9 + 2}" height="${r * 9 + 2}" style="flex:none;display:block"><rect width="${c * 9}" height="${r * 9}" rx="1.5" fill="${col}"/>${Array.from({ length: c - 1 }, (_, k) => `<path d="M${(k + 1) * 9} 0V${r * 9}" stroke="#fff" stroke-width="1"/>`).join('')}${Array.from({ length: r - 1 }, (_, k) => `<path d="M0 ${(k + 1) * 9}H${c * 9}" stroke="#fff" stroke-width="1"/>`).join('')}<rect width="${c * 9}" height="${r * 9}" rx="1.5" fill="none" stroke="#334155" stroke-width="1.4"/></svg>`;
const m211_model = (a, b, c) => `<div style="display:flex;flex-wrap:wrap;gap:12px 18px;justify-content:center;align-items:flex-end;max-width:460px;margin:6px auto">
  ${a ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${m211_grid(10, 10, '#fb923c').repeat(a)}</div>` : ''}
  ${b ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${m211_grid(1, 10, '#60a5fa').repeat(b)}</div>` : ''}
  ${c ? `<div style="display:grid;grid-template-columns:repeat(${Math.min(c, 5)},12px);gap:7px">${m211_grid(1, 1, '#facc15').repeat(c)}</div>` : ''}</div>`;
function m211_read(n) { const a = Math.floor(n / 100), r = n % 100; return (a > 1 ? KO_SINO[a] : '') + '백' + (r ? koSino(r) : ''); }
const m211_boxes = (arr) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px auto">${arr.map(x => `<span style="background:#fff;border:3px solid #c7d2fe;border-radius:14px;padding:8px 10px;min-width:62px;text-align:center;font-size:24px">${x}</span>`).join('')}</div>`;
const m211_coin = v => `<svg viewBox="0 0 48 48" width="48" height="48" style="flex:none"><circle cx="24" cy="24" r="22" fill="${v === 100 ? '#cbd5e1' : '#f0b58a'}" stroke="${v === 100 ? '#64748b' : '#b45309'}" stroke-width="2.5"/><circle cx="24" cy="24" r="17.5" fill="none" stroke="${v === 100 ? '#94a3b8' : '#c2703d'}" stroke-width="1"/><text x="24" y="30.5" text-anchor="middle" font-size="18" fill="#1e293b">${v}</text></svg>`;
addUnit({
  id: 'm211', g: 2, s: 1, name: '세 자리 수', icon: '💯',
  concept: '10이 10개 모이면 100이 돼요. 세 자리 수는 백, 십, 일의 자리로 이루어져 있고, 같은 숫자라도 어느 자리에 있는지에 따라 나타내는 값이 달라요.',
  hook: { e: '🔮📦📦', t: '구슬 가게에 구슬이 가득해요. 100개씩 든 상자가 2개, 10개씩 묶은 줄이 13개, 낱개가 4개! 하나씩 다 세지 않고도 알 수 있을까?', who: '🐿️' },
  predict: { q: '구슬은 300개보다 많을까, 적을까?', vis: () => m211_model(2, 13, 4), c: ['300개보다 적어요', '딱 300개예요', '300개보다 많아요'], ans: '300개보다 많아요' },
  explore() {
    let a = 2, b = 13;
    const el = h(`<div style="width:100%;text-align:center"><div class="m211-v"></div><button class="bigbtn alt" style="font-size:19px">📦 10줄을 100 한 판으로 바꾸기</button></div>`);
    const draw = () => { $('.m211-v', el).innerHTML = m211_model(a, b, 4); }; draw();
    $('button', el).onclick = () => { if (b >= 10) { b -= 10; a++; SFX.unlock(); draw(); } else { SFX.no(); toast('파란 줄이 10개보다 적어서 바꿀 수 없어요'); } };
    return { prompt: '버튼을 눌러 구슬을 정리하고, 모두 몇 개인지 써요.', visual: el, kind: 'num', check: v => v === 334, hints: ['파란 줄이 10개가 넘어요. 10줄이 모이면 얼마가 될까?', '바꾼 뒤에 주황 판, 파란 줄, 노란 낱개가 각각 몇 개인지 세어 봐요.', '판의 수, 줄의 수, 낱개의 수를 차례대로 써 볼까?'], wrong: v => b >= 10 ? '파란 줄 10개를 묶어서 바꿔 보면 세기 쉬워요!' : v === 234 ? '새로 생긴 주황 판도 세었나요?' : null };
  },
  explain: { q: '파란 줄 10개를 왜 주황 판 1개로 바꿀 수 있었을까요?', c: [{ t: '10이 10개면 100이니까요', ok: true, fb: '맞아요! 모양은 달라져도 구슬의 수는 그대로예요.' }, { t: '판이 더 예뻐서요', ok: false, fb: '구슬의 수가 같아야 바꿀 수 있어요. 한 줄에 몇 개씩 있었나요?' }, { t: '10줄이면 10개니까요', ok: false, fb: '한 줄에 구슬이 10개씩 있어요. 열, 스물, 서른… 이렇게 줄을 세어 볼까?' }] },
  gen(lv, i) {
    if (i === 0) { const a = rand(1, 4), b = rand(1, 6), c = rand(1, 9), n = a * 100 + b * 10 + c; return { prompt: '수 모형이 나타내는 수는?', visual: m211_model(a, b, c), kind: 'num', answer: n, hints: ['큰 판은 100, 긴 줄은 10, 작은 것은 1이에요.', '큰 판부터 차례대로 몇 개인지 세어 봐요.', '판의 수는 백의 자리, 줄의 수는 십의 자리에 써요.'], wrong: v => v === a + b + c ? '판, 줄, 낱개는 나타내는 수가 서로 달라요!' : null }; }
    if (i === 1) { const a = rand(2, 9), b = rand(1, 9), t = pick([a * 100 + b, a * 100 + b * 10]), n = t; return { prompt: `도서관 책 번호가 <b>${m211_read(n)}</b>이래요. 숫자로 쓰면?`, visual: '<div class="mbig">📚</div>', kind: 'choice', choices: [a * 100 + b, a * 100 + b * 10, a * 10 + b, a * 110 + b].filter((x, k, z) => z.indexOf(x) === k), answer: n, hints: ['백의 자리 숫자부터 찾아봐요.', '"십"이라는 말이 들어 있나요?', '읽지 않은 자리에는 0을 써서 자리를 지켜요.'], wrong: v => +v < 100 ? '"백"이 들어 있으면 몇 자리 수일까?' : '십의 자리와 일의 자리를 다시 살펴봐요.' }; }
    if (i === 2) { const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), p = rand(0, 2), n = d[0] * 100 + d[1] * 10 + d[2], x = d[p]; return { prompt: `밑줄 친 숫자가 나타내는 값은?`, visual: `<div class="mbig">${d.map((q, k) => k === p ? `<u style="color:#6366f1">${q}</u>` : q).join('')}</div>`, kind: 'choice', choices: [x, x * 10, x * 100], answer: x * [100, 10, 1][p], hints: ['밑줄 친 숫자가 어느 자리에 있는지 봐요.', '오른쪽부터 일, 십, 백의 자리예요.', '그 자리의 1은 1, 10, 100 중 무엇을 뜻할까?'], wrong: () => '숫자는 같아도 자리에 따라 값이 달라요. 어느 자리일까?', say: '밑줄 친 숫자가 나타내는 값은?' }; }
    if (i === 3) { const st = pick([100, 10, 1]), s = st === 100 ? rand(110, 480) : st === 10 ? rand(12, 85) * 10 + rand(1, 9) : rand(120, 990), q = [0, 1, 2, 3, 4].map(k => s + st * k), m = rand(2, 3); return { prompt: '🦘 캥거루가 똑같은 수만큼 뛰어 세어요. 빈칸의 수는?', visual: m211_boxes(q.map((x, k) => k === m ? '❓' : x)), kind: 'num', answer: q[m], hints: ['처음 두 수를 비교해요. 어느 자리 숫자가 바뀌었나요?', '바뀌는 자리의 숫자는 얼마씩 커질까?', '빈칸 바로 앞의 수에서 한 번 더 뛰어 봐요.'], wrong: v => v === q[m - 1] || v === q[m + 1] ? '그 수는 이미 있어요! 그 사이의 수를 찾아봐요.' : null }; }
    if (i === 4) { const a = rand(2, 8), b = rand(1, 8), c = rand(1, 8), x = a * 100 + b * 10 + c, y = a * 100 + (b + 1) * 10 + rand(0, c - 1), z = (a - 1) * 100 + 90 + rand(5, 9), big = Math.random() < .5; const ans = big ? Math.max(x, y, z) : Math.min(x, y, z); return { prompt: `줄넘기 대회 기록이에요. <b>가장 ${big ? '많이' : '적게'}</b> 넘은 기록은?`, visual: '<div class="mbig">🏅</div>', kind: 'choice', choices: [x, y, z], answer: ans, hints: ['가장 높은 자리인 백의 자리부터 비교해요.', '백의 자리가 같으면 다음 자리를 봐요.', '십의 자리 숫자가 다르면 일의 자리는 안 봐도 될까?'], wrong: v => +v === z ? '뒤쪽 숫자가 크다고 큰 수일까? 백의 자리부터 봐요.' : '백의 자리가 같은 수끼리 십의 자리를 비교해 봐요.' }; }
    const a = rand(1, 3), b = rand(11, 14); return { prompt: '저금통을 열었어요. 모두 얼마일까? (원)', visual: `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:330px;margin:auto">${m211_coin(100).repeat(a)}</div><div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:280px;margin:8px auto">${m211_coin(10).repeat(b)}</div>`, kind: 'num', answer: a * 100 + b * 10, hints: ['10원짜리가 몇 개인지 먼저 세어 봐요.', '10원짜리 10개를 모으면 얼마와 같을까?', '100원짜리로 바꾼 것과 남은 10원짜리를 함께 생각해요.'], wrong: v => v === a * 100 + b ? '10원짜리는 1개가 10원이에요!' : v === a * 100 + b * 10 - 100 ? '10원짜리 10개로 만든 돈도 넣었나요?' : null };
  },
  boss(k) {
    if (k === 0) { const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), c = shuffle([0, ...d]), [lo, hi] = d.slice().sort((x, y) => x - y); return { prompt: '🃏 카드 3장을 한 번씩 모두 써서 <b>가장 작은</b> 세 자리 수를 만들어요!', visual: m211_boxes(c), kind: 'num', answer: lo * 100 + hi, hints: ['백의 자리에 작은 숫자를 놓을수록 작은 수가 돼요.', '0을 맨 앞에 놓으면 세 자리 수가 될까?', '백의 자리를 정한 다음, 남은 카드로 십의 자리를 골라요.'], wrong: v => v < 100 ? '0이 맨 앞에 오면 세 자리 수가 아니에요!' : v === hi * 100 + lo * 10 ? '그건 가장 큰 수예요! 가장 작은 수를 찾아봐요.' : v === lo * 100 + hi * 10 ? '거의 다 왔어요! 십의 자리를 더 작게 할 수 있을까?' : null }; }
    const a = rand(3, 8), c = rand(1, 9), n = a * 100 + 50 + c; return { prompt: `🕵️ 비밀 번호를 찾아요!<br>· ${a - 1}99보다 크고 ${a + 1}00보다 작아요<br>· 십의 자리 숫자는 50을 나타내요<br>· 일의 자리 숫자는 ${c}예요`.replace(/([2459])예요$/, '$1예요').replace(/([13678])예요$/, '$1이에요'), kind: 'num', answer: n, hints: ['단서를 하나씩 풀어요. 첫째 단서로 백의 자리를 알 수 있어요.', '십의 자리에서 50을 나타내는 숫자는 무엇일까?', '세 자리의 숫자를 차례로 놓아 봐요.'], wrong: v => v < 100 ? '세 자리 수를 찾아야 해요!' : '세 단서에 모두 맞는지 하나씩 확인해 봐요.' };
  },
});

// 2-1-2 여러 가지 도형
const m212_P = { t3: [[60, 12], [110, 104], [14, 90]], t3b: [[14, 24], [106, 50], [40, 108]], q4: [[24, 18], [96, 26], [110, 98], [12, 104]], q4b: [[60, 8], [108, 58], [60, 112], [18, 60]], p5: [[60, 10], [110, 48], [92, 106], [28, 106], [10, 48]], h6: [[34, 14], [86, 14], [112, 60], [86, 106], [34, 106], [8, 60]] };
const m212_poly = (k, col = '#93c5fd') => `<polygon points="${m212_P[k].map(p => p.join(',')).join(' ')}" fill="${col}" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>`;
const m212_svg = (inner, w = 120) => `<svg viewBox="0 0 120 120" width="${w}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:auto">${inner}</svg>`;
const m212_etc = { ci: '<circle cx="60" cy="60" r="48" fill="#fde047" stroke="#1e3a8a" stroke-width="4"/>', open: '<path d="M52 16L14 100L108 94L70 28" fill="none" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>', curve: '<path d="M60 12Q104 40 108 100Q60 82 12 100Q18 40 60 12Z" fill="#f9a8d4" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>', oval: '<ellipse cx="60" cy="60" rx="52" ry="30" fill="#fde047" stroke="#1e3a8a" stroke-width="4"/>' };
const m212_pic = o => m212_svg(m212_etc[o] || m212_poly(o), 100);
// 칠교판: 4×4 정사각형을 7조각으로
const m212_TAN = [['0,0 4,0 2,2', '#f87171'], ['0,0 0,4 2,2', '#60a5fa'], ['4,4 4,2 2,4', '#34d399'], ['4,0 4,2 3,1', '#fbbf24'], ['3,1 4,2 3,3 2,2', '#c084fc'], ['2,2 3,3 1,3', '#f472b6'], ['0,4 2,4 3,3 1,3', '#a3e635']];
const m212_tan = () => `<svg viewBox="-0.1 -0.1 4.2 4.2" style="width:100%;max-width:240px;height:auto;display:block;margin:auto">${m212_TAN.map(t => `<polygon points="${t[0]}" fill="${t[1]}" stroke="#1e293b" stroke-width=".05" stroke-linejoin="round"/>`).join('')}</svg>`;
// 쌓기나무: [오른쪽 x, 뒤쪽 y, 위 z]
function m212_cubes(list, w = 220) {
  const S = 40, D = 16, px = (x, y) => x * S + y * D, py = (y, z) => -z * S - y * D;
  const L = list.slice().sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]);
  const mx = Math.max(...L.map(c => px(c[0], c[1]))) + S + D, my = Math.min(...L.map(c => py(c[1], c[2]))) - S - D, W = mx + 6, H = -my + 6;
  return `<svg viewBox="-3 ${my - 3} ${W} ${H}" style="width:100%;max-width:${w}px;height:auto;display:block;margin:auto"><g stroke="#78350f" stroke-width="2" stroke-linejoin="round">${L.map(c => { const x = px(c[0], c[1]), y = py(c[1], c[2]); return `<path d="M${x} ${y}h${S}v${-S}h${-S}z" fill="#fcd34d"/><path d="M${x} ${y - S}l${D} ${-D}h${S}l${-D} ${D}z" fill="#fef3c7"/><path d="M${x + S} ${y}l${D} ${-D}v${-S}l${-D} ${D}z" fill="#d97706"/>`; }).join('')}</g></svg>`;
}
const m212_ST = { 3: [[[0, 0, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 0], [1, 0, 0], [1, 0, 1]]], 4: [[[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 0, 1]], [[0, 0, 0], [1, 0, 0], [0, 0, 1], [0, 0, 2]], [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0]]], 5: [[[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [2, 0, 1]], [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 0, 1], [2, 0, 2]], [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [2, 1, 0]]] };
addUnit({
  id: 'm212', g: 2, s: 1, name: '여러 가지 도형', icon: '🔷',
  concept: '곧은 선은 변, 두 변이 만나는 점은 꼭짓점이라고 해요. 삼각형, 사각형, 오각형, 육각형은 변의 수와 꼭짓점의 수가 같아요. 원은 뾰족한 곳도 곧은 선도 없어요.',
  hook: { e: '🐝🍯', t: '꿀벌이 집을 지어요. 방의 곧은 선을 따라 걸었더니 선이 6개였대요. "그럼 뾰족한 곳은 몇 개일까?"', who: '🐝' },
  predict: { q: '곧은 선이 6개인 방에는 뾰족한 곳이 몇 개 있을까?', c: ['5개', '6개', '7개'], ans: '6개' },
  explore() {
    const D = [['t3', '삼각형', 3], ['q4', '사각형', 4], ['p5', '오각형', 5], ['h6', '육각형', 6]], done = {}; let cur = 0, busy = false;
    const el = h(`<div style="width:100%;max-width:460px;text-align:center">
      <div class="m212-t" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${D.map((d, k) => `<button data-k="${k}" style="background:#fff;border:3px solid #cbd5e1;border-radius:14px;padding:6px;min-height:56px">${m212_svg(m212_poly(d[0]), 48)}</button>`).join('')}</div>
      <div class="m212-v" style="margin:8px auto"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="m212-b" data-a="s" style="background:#fee2e2;border-radius:14px;min-height:54px;font-size:20px;padding:6px">📏 변 따라가기</button><button class="m212-b" data-a="v" style="background:#dbeafe;border-radius:14px;min-height:54px;font-size:20px;padding:6px">📍 꼭짓점 찍기</button></div>
      <div class="m212-o" style="margin-top:8px;font-size:19px;text-align:left"></div></div>`);
    const show = () => { $('.m212-v', el).innerHTML = m212_svg(m212_poly(D[cur][0], '#eff6ff') + '<g class="m212-g"></g>', 190); $$('.m212-t button', el).forEach((b, k) => b.style.borderColor = k === cur ? '#6366f1' : '#cbd5e1'); };
    const log = () => { $('.m212-o', el).innerHTML = D.map((d, k) => { const s = done[k + 's'], v = done[k + 'v']; return s || v ? `<div style="background:#fff;border-radius:12px;padding:6px 12px;margin-top:5px;display:flex;flex-wrap:wrap;gap:2px 14px"><b style="font-weight:normal;color:#6366f1">${d[1]}</b><span>변 ${s ? d[2] + '개' : '?'}</span><span>꼭짓점 ${v ? d[2] + '개' : '?'}</span></div>` : ''; }).join(''); };
    $$('.m212-t button', el).forEach(b => b.onclick = () => { if (busy) return; cur = +b.dataset.k; SFX.tap(); show(); });
    $$('.m212-b', el).forEach(b => b.onclick = () => {
      if (busy) return; busy = true; show(); const P = m212_P[D[cur][0]], g = $('.m212-g', el), a = b.dataset.a, k0 = cur; let k = 0;
      const step = () => {
        if (k >= P.length) { busy = false; done[k0 + a] = 1; log(); return; }
        const p = P[k], q = P[(k + 1) % P.length];
        g.innerHTML += a === 's' ? `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#2563eb"/>`;
        SFX.pop(); k++; setTimeout(step, 380);
      }; step();
    });
    show();
    return { prompt: '도형을 고르고 두 버튼을 눌러요. 네 도형을 모두 살펴보고 비교해 봐요!', visual: el, kind: 'check', checkLabel: '다 비교했어요 ✔', check: () => Object.keys(done).length === 8, hints: ['위에서 도형을 하나씩 골라 두 버튼을 모두 눌러요.', '아래에 쌓인 결과에서 ?가 남은 곳을 찾아봐요.', '변의 수와 꼭짓점의 수를 나란히 비교해 봐요.'], wrong: () => '아직 살펴보지 않은 도형이 있어요! 네 도형에서 변과 꼭짓점을 모두 세어 봐요.' };
  },
  explain: { q: '네 도형을 비교해 보니 무엇을 알 수 있나요?', c: [{ t: '한 도형에서 변의 수와 꼭짓점의 수가 같아요', ok: true, fb: '맞아요! 변과 변이 만날 때마다 꼭짓점이 하나씩 생겨요.' }, { t: '꼭짓점이 변보다 항상 1개 많아요', ok: false, fb: '삼각형의 결과를 떠올려 봐요. 두 수가 달랐나요?' }, { t: '모든 도형은 변의 수가 같아요', ok: false, fb: '삼각형과 육각형을 나란히 떠올려 봐요. 곧은 선의 수가 같았나요?' }] },
  gen(lv, i) {
    if (i === 0) { const q = pick([['삼각형', pick(['t3', 't3b']), ['open', 'curve', 'q4']], ['사각형', pick(['q4', 'q4b']), ['t3', 'p5', 'open']], ['원', 'ci', ['oval', 'h6', 'curve']]]); return { prompt: `<b>${q[0]}</b>을 찾아요!`, kind: 'choice', choices: [q[1], ...q[2]], answer: q[1], label: m212_pic, hints: q[0] === '원' ? ['뾰족한 곳이 있는지 살펴봐요.', '어느 쪽으로 보아도 똑같이 동그란가요?'] : ['선이 모두 곧은지 살펴봐요.', '끊어진 곳 없이 이어져 있나요?', '도형의 이름에 변의 수가 숨어 있어요. 삼, 사, 오…'], wrong: v => v === 'open' ? '선이 끊어진 곳이 있어요!' : v === 'curve' ? '선이 곧은지 다시 봐요!' : v === 'oval' ? '옆으로 길쭉해요. 어느 쪽으로 보아도 똑같은 모양일까?' : null }; }
    if (i === 1) { const k = pick(['q4', 'p5', 'h6', 't3']), v = Math.random() < .5, n = m212_P[k].length; return { prompt: `이 도형의 <b>${v ? '꼭짓점' : '변'}</b>은 몇 개일까?`, visual: m212_svg(m212_poly(k), 180), kind: 'num', answer: n, hints: [v ? '두 변이 만나는 점을 찾아봐요.' : '곧은 선을 하나씩 찾아봐요.', '시작한 곳을 손가락으로 짚어 두고 한 바퀴 돌아요.', '시작한 곳을 두 번 세지 않도록 조심해요!'], wrong: x => Math.abs(x - n) === 1 ? '하나 차이예요! 빠뜨리거나 두 번 센 곳이 있나 봐요.' : null }; }
    if (i === 2) { const q = pick([['굴렁쇠처럼 어느 쪽으로 보아도 똑같이 동그란 도형은?', '원'], ['뾰족한 곳도 곧은 선도 없는 도형은?', '원'], ['변이 5개인 도형은?', '오각형'], ['꼭짓점이 6개인 도형은?', '육각형']]); return { prompt: `🔎 ${q[0]}`, kind: 'choice', choices: ['원', '삼각형', '오각형', '육각형'], answer: q[1], hints: ['각 도형을 머릿속으로 그려 봐요.', '변과 꼭짓점이 몇 개인지 떠올려요.', '이름의 첫 글자가 무엇을 알려 줄까?'], wrong: v => `${v}의 변과 꼭짓점을 떠올려 봐요. 문제와 맞나요?` }; }
    if (i === 3) { const tri = Math.random() < .6; return { prompt: `칠교판 조각 중 <b>${tri ? '삼각형' : '사각형'}</b>은 모두 몇 개일까?`, visual: m212_tan(), kind: 'num', answer: tri ? 5 : 2, hints: ['조각의 색을 하나씩 짚으며 봐요.', '비스듬히 놓여 있어도 변의 수를 세면 알 수 있어요.', '큰 조각과 작은 조각을 모두 세었나요?'], wrong: v => v === 7 ? '그건 칠교판 조각 전체의 수예요!' : v === (tri ? 2 : 5) ? '변이 3개인 조각과 4개인 조각을 바꾸어 센 것 같아요.' : '변이 몇 개인지 조각마다 다시 살펴봐요.' }; }
    if (i === 4) { const n = rand(4, 5), L = pick(m212_ST[n]); return { prompt: '쌓기나무로 만든 모양이에요. 쌓기나무는 모두 몇 개일까?<br><small style="font-size:18px">(뒤에 가려서 안 보이는 것은 없어요)</small>', visual: m212_cubes(L, 230), kind: 'num', answer: n, hints: ['1층부터 세어 봐요.', '그다음 2층, 3층에는 몇 개가 있나요?', '윗면이 밝은 노란색이에요. 층마다 센 수를 모아 봐요.'], wrong: v => v === n + 1 || v === n - 1 ? '하나 차이예요! 층마다 천천히 다시 세어 봐요.' : null }; }
    const A = ['맨 왼쪽', '가운데', '맨 오른쪽'], k = rand(0, 2); return { prompt: `쌓기나무 3개를 옆으로 나란히 놓고, <b>${A[k]}</b> 쌓기나무 위에 1개를 더 올렸어요. 어떤 모양일까?`, kind: 'choice', choices: ['s0', 's1', 's2'], answer: 's' + k, label: o => m212_cubes([[0, 0, 0], [1, 0, 0], [2, 0, 0], [+o[1], 0, 1]], 130), hints: ['먼저 1층에 나란히 놓은 3개를 찾아요.', '왼손과 오른손을 들어 방향을 확인해 봐요.', '2층에 있는 쌓기나무가 어느 자리 위에 있나요?'], wrong: () => '2층 쌓기나무 바로 아래가 어느 자리인지 다시 봐요!' };
  },
  boss(k) {
    if (k === 0) return { prompt: '🧩 똑같은 삼각형 2조각을 길이가 같은 변끼리 꼭 맞게 붙여요. <b>만들 수 없는</b> 도형은?', visual: `<svg viewBox="0 0 220 110" style="width:100%;max-width:260px;height:auto"><g stroke="#1e293b" stroke-width="3" stroke-linejoin="round"><polygon points="8,102 100,102 8,10" fill="#fbbf24"/><polygon points="120,102 212,102 120,10" fill="#f472b6"/></g></svg>`, kind: 'choice', choices: ['삼각형', '사각형', '육각형'], answer: '육각형', hints: ['종이로 똑같은 삼각형 2개를 만들어 이리저리 붙여 봐도 좋아요.', '긴 변끼리 붙이면 어떤 모양이 될까? 짧은 변끼리 붙이면?', '붙인 변은 안쪽으로 숨어요. 바깥에 남는 변은 많아야 몇 개일까?'], wrong: v => v === '사각형' ? '긴 변끼리 꼭 맞게 붙인 모양을 떠올려 봐요!' : '한 조각을 거울처럼 뒤집어 짧은 변끼리 붙인 모양을 떠올려 봐요!' };
    const q = pick([[8, '사각형'], [10, '오각형'], [12, '육각형']]); return { prompt: `🕵️ 변의 수와 꼭짓점의 수를 더하면 <b>${q[0]}</b>인 도형은?`, kind: 'choice', choices: ['삼각형', '사각형', '오각형', '육각형'], answer: q[1], hints: ['한 도형에서 변의 수와 꼭짓점의 수는 어떤 사이였나요?', `똑같은 두 수를 더해서 ${q[0]}${q[0] === 12 ? '가' : '이'} 되는 수를 찾아봐요.`, '삼각형부터 차례로 변과 꼭짓점의 수를 더해 봐요.'], wrong: v => `${v}의 변의 수와 꼭짓점의 수를 더해 봐요. ${q[0]}${q[0] === 12 ? '가' : '이'} 되나요?` };
  },
});

// 2-1-3 덧셈과 뺄셈 — 두 자리 수, 받아올림·받아내림
const m213_two = (a, b) => { const w = h('<div style="display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center;align-items:center"></div>'); w.append(mBlocks({ tens: Math.floor(a / 10), ones: a % 10 }).el, h('<span class="mbig">＋</span>'), mBlocks({ tens: Math.floor(b / 10), ones: b % 10, color: '#f472b6' }).el); return w; };
function m213_open(a) { // 십 모형 1개를 낱개 10개로 바꾸기
  const m = mBlocks({ tens: Math.floor(a / 10), ones: a % 10 }); let d = false;
  const w = h('<div style="text-align:center"><button class="bigbtn alt" style="font-size:19px;margin-top:8px">✂️ 십 모형 1개를 낱개 10개로</button></div>'); w.prepend(m.el);
  $('button', w).onclick = () => { if (d) { SFX.no(); toast('한 번만 바꾸면 돼요!'); return; } d = true; m.set(m.tens - 1, m.ones + 10); SFX.unlock(); }; return w;
}
const m213_show = (mk, t) => v => { if (v) { v.innerHTML = ''; v.appendChild(mk()); } return t; };
const m213_eq = t => `<div class="mbig">${t}</div>`;
function m213_add(a, b, prompt, visual) {
  const s = a + b, no = s - 10; return { prompt, visual, kind: 'num', answer: s, hints: [m213_show(() => m213_two(a, b), '수 모형으로 나타내 봤어요. 낱개끼리 모으면 10개가 넘을까?'), `일의 자리부터 더해요. ${a % 10} ＋ ${b % 10}에서 10은 어디로 보낼까?`, '십의 자리끼리 더할 때, 받아올린 십 모형 1개도 잊지 말아요!'],
    wrong: v => v === no ? '받아올린 10을 잊은 것 같아요. 십의 자리를 다시 봐요!' : v === a - b ? '많아지는 계산이에요!' : b < 10 && v === a + b * 10 ? `${b}${[1, 3, 6, 7, 8].includes(b) ? '은' : '는'} 낱개예요. 낱개는 낱개끼리 더해요.` : null };
}
function m213_sub(a, b, prompt, visual) {
  const r = a - b, rev = (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + (b % 10 - a % 10); return { prompt, visual, kind: 'num', answer: r, hints: [m213_show(() => m213_open(a), `수 모형으로 ${a}만큼 나타냈어요. 낱개만으로 ${b % 10}개를 뺄 수 있나요?`), `일의 자리에서 뺄 수 없으면 십 모형 1개를 낱개로 바꿔요. ${a % 10 + 10} － ${b % 10}부터 해 봐요.`, '낱개로 바꾼 십 모형 1개는 십의 자리에서 줄어들어요. 남은 십 모형에서 빼 봐요.'],
    wrong: v => v === rev ? `${a % 10}에서 ${b % 10}만큼 빼야 하는데 거꾸로 뺀 것 같아요!` : v === r + 10 ? '낱개로 바꾼 십 모형 1개를 십의 자리에서 줄였나요?' : v === a + b ? '줄어드는 계산이에요!' : null };
}
function m213_box(a, b, plus, prompt) { // plus: □ ＋ a = b / 아니면 □ － a = b
  const ans = plus ? b - a : a + b; return { prompt, visual: m213_eq(plus ? `□ ＋ ${a} = ${b}` : `□ － ${a} = ${b}`), kind: 'num', answer: ans, hints: [plus ? `어떤 수에 ${a}만큼 더했더니 ${b}만큼 되었어요. □는 ${b}보다 클까, 작을까?` : `어떤 수에서 ${a}만큼 뺐더니 ${b}만큼 남았어요. □는 ${b}보다 클까, 작을까?`, '거꾸로 생각해요. 더한 것은 빼고, 뺀 것은 더하면 처음 수로 돌아가요.', '구한 수를 □에 넣어서 맞는지 확인해 봐요.'], wrong: v => v === (plus ? a + b : Math.abs(b - a)) ? '거꾸로 생각해 봐요. 처음 수로 돌아가려면 더할까, 뺄까?' : `그 수를 □에 넣으면 ${b}만큼 나오나요?` };
}
addUnit({
  id: 'm213', g: 2, s: 1, name: '덧셈과 뺄셈', icon: '🥕',
  concept: '낱개끼리 더해서 10이 되거나 넘으면 십의 자리로 받아올려요. 낱개가 모자라 뺄 수 없으면 십 모형 1개를 낱개 10개로 바꾸는 받아내림을 해요. 덧셈과 뺄셈은 서로 거꾸로 하는 계산이에요.',
  hook: { e: '🐰🥕🥕🥕', t: '토끼가 당근을 28개 뽑았는데, 친구가 15개를 더 주었어요. "10개씩 묶어서 옮기자!" 묶음은 몇 개가 될까?', who: '🐰' },
  predict: { q: '당근 28개와 15개를 모으면 10개씩 묶음은 몇 개가 될까?', c: ['3개', '4개', '5개'], ans: '4개' },
  explore() {
    let merged = false, m = null; const el = h('<div style="width:100%;text-align:center"><div class="m213-r"></div><button class="bigbtn alt m213-b" style="font-size:19px;margin-top:8px">🤝 같은 모형끼리 모으기</button></div>');
    const r = $('.m213-r', el), b = $('.m213-b', el); r.appendChild(m213_two(28, 15));
    b.onclick = () => { if (merged) return; merged = true; r.innerHTML = ''; m = mBlocks({ tens: 3, ones: 13, bundle: true }); r.appendChild(m.el); b.style.display = 'none'; SFX.unlock(); };
    return { prompt: '수 모형을 모으고 묶어 봐요. <b>28 ＋ 15</b>는 얼마일까?', visual: el, kind: 'num', check: v => v === 43, hints: ['먼저 같은 모형끼리 모아 봐요.', '낱개가 10개보다 많아졌어요. 어떻게 하면 세기 쉬울까?', '묶은 다음 긴 막대와 낱개를 각각 세어 봐요.'], wrong: v => v === 33 ? '낱개를 묶어 새로 생긴 막대도 세었나요?' : v === 313 ? '낱개가 10개를 넘었어요. 10개를 묶으면 어떻게 될까?' : !merged ? '모형을 모아서 확인해 볼까?' : null };
  },
  explain: { q: '낱개 8개와 5개를 모았더니 10개가 넘었어요. 어떻게 했나요?', c: [{ t: '10개를 묶어 십 모형 1개로 바꿨어요', ok: true, fb: '맞아요! 이것을 "받아올림"이라고 해요.' }, { t: '10개가 넘는 것은 버렸어요', ok: false, fb: '버리면 당근이 사라져요! 묶었을 때 낱개는 무엇으로 바뀌었나요?' }, { t: '낱개 13개를 그대로 옆에 붙여 썼어요', ok: false, fb: '한 자리에는 숫자를 하나만 쓸 수 있어요. 10개는 어디로 갈 수 있을까?' }] },
  gen(lv, i) {
    if (i === 0) { const o = rand(3, 9), a = rand(1, 7) * 10 + o, b = rand(10 - o, 9); return m213_add(a, b, `🚌 버스에 ${a}명이 있었는데 ${b}명이 더 탔어요. 모두 몇 명?`); }
    if (i === 1) { const o = rand(0, 7), a = rand(2, 8) * 10 + o, b = rand(o + 1, 9); return m213_sub(a, b, '계산해 봐요!', m213_eq(`${a} － ${b} = ?`)); }
    if (i === 2) { const o = rand(3, 9), a = rand(2, 6) * 10 + o, b = rand(1, 6) * 10 + rand(11 - o, 9); return m213_add(a, b, '계산해 봐요!', m213_eq(`${a} ＋ ${b} = ?`)); }
    if (i === 3) { const o = rand(0, 7), t = rand(4, 9), a = t * 10 + o, b = rand(1, t - 2) * 10 + rand(o + 1, 9); const q = pick([`🍓 딸기 ${a}개 중에서 ${b}개를 먹었어요. 남은 딸기는?`, `📖 ${a}쪽짜리 책을 ${b}쪽까지 읽었어요. 몇 쪽이 남았을까?`]); return m213_sub(a, b, q); }
    if (i === 4) { const o = rand(4, 9), a = rand(2, 4) * 10 + o, b = rand(1, 3) * 10 + rand(11 - o, 9), s = a + b; let c = rand(1, 2) * 10 + rand(1, 9); if (c === a || c === b) c = c % 10 > 1 ? c - 1 : c + 1; if (c === a || c === b) c = 10; return { prompt: '세 수를 계산해요.', visual: m213_eq(`${a} ＋ ${b} － ${c}`), kind: 'num', answer: s - c, hints: ['세 수의 계산은 앞에서부터 차례대로 해요.', `먼저 ${a} ＋ ${b}부터! 나온 수를 종이에 적어 둬요.`, `적어 둔 수에서 ${c}만큼 빼요. 받아내림이 있는지 살펴봐요.`], wrong: v => v === s ? '앞의 두 수만 더했어요! 아직 한 번 더 남았어요.' : v === s + c ? '마지막은 더하기일까, 빼기일까?' : null }; }
    const plus = Math.random() < .5, o = rand(3, 9), a = rand(1, 3) * 10 + o; let x = rand(1, 5) * 10 + rand(11 - o, 9); if (x === a) x += 10;
    return plus ? m213_box(a, a + x, true, `🎁 상자에 구슬이 □개 있었어요. ${a}개를 더 넣었더니 ${a + x}개! □는?`) : m213_box(a, x, false, `🎈 풍선 □개 중에서 ${a}개를 나누어 주었더니 ${x}개가 남았어요. □는?`);
  },
  boss(k) {
    if (k === 0) { const a = rand(5, 7) * 10 + rand(1, 5), b = rand(1, 2) * 10 + rand(6, 9), c = rand(1, 2) * 10 + rand(1, 5), d = a - b; return { prompt: `🚂 기차에 ${a}명이 타고 있었어요. 이번 역에서 ${b}명이 내리고 ${c}명이 탔어요. 지금 몇 명일까?`, kind: 'num', answer: d + c, hints: ['일어난 일을 차례대로 식으로 써 봐요.', '사람이 내리면 줄어들까, 늘어날까?', `${a} － ${b}부터 하고, 나온 수에 탄 사람을 더해요.`], wrong: v => v === d ? '새로 탄 사람도 생각했나요?' : v === a + b - c ? '내린 것과 탄 것을 바꾸어 계산한 것 같아요!' : null }; }
    const t = rand(5, 9), o = rand(1, 4), p = rand(1, t - 3), q = rand(o + 2, 9), a = t * 10 + o, b = p * 10 + q, bad = (t - p) * 10 + (q - o);
    return { prompt: '🧸 곰돌이가 이렇게 계산했는데 틀렸대요! 어디서 틀렸는지 찾고 바르게 계산해 줘요.', visual: m213_eq(`${a} － ${b} = <s style="color:#ef4444">${bad}</s>`), say: '곰돌이가 계산을 틀렸대요. 바르게 계산해 줘요.', kind: 'num', answer: a - b, hints: [`곰돌이가 일의 자리에서 ${o}과 ${q} 중 어느 수에서 어느 수를 뺐을까?`.replace(/([24])과/, '$1와'), `낱개가 ${o}개뿐이라 ${q}개를 뺄 수 없어요. 십 모형을 어떻게 하면 될까?`, '받아내림을 한 뒤에 십 모형이 몇 개 남는지 확인해요.'], wrong: v => v === bad ? '그건 곰돌이의 답이에요!' : v === a - b + 10 ? '낱개로 바꾼 십 모형 1개를 십의 자리에서 줄였나요?' : null };
  },
});

/* ===== 2학년 1학기 (B): m214 길이 재기 · m215 분류하기 · m216 곱셈 ===== */

/* ---------- m214 길이 재기 ---------- */
const m214_U = 40; // 그림 속 1 cm 의 길이
// 물건 그림: x0 에서 x1 까지 정확히 그림
function m214_obj(kind, x0, x1, y) {
  const w = x1 - x0;
  if (kind === 'pencil') return `<rect x="${x0}" y="${y}" width="10" height="26" rx="4" fill="#fb7185"/><rect x="${x0 + 10}" y="${y}" width="8" height="26" fill="#cbd5e1"/><rect x="${x0 + 18}" y="${y}" width="${w - 42}" height="26" fill="#fbbf24"/><rect x="${x0 + 18}" y="${y + 9}" width="${w - 42}" height="8" fill="#f59e0b"/><path d="M${x1 - 24} ${y}L${x1} ${y + 13}L${x1 - 24} ${y + 26}Z" fill="#fde7c3"/><path d="M${x1 - 9} ${y + 8.1}L${x1} ${y + 13}L${x1 - 9} ${y + 17.9}Z" fill="#334155"/>`;
  if (kind === 'crayon') return `<rect x="${x0}" y="${y}" width="${w - 18}" height="26" rx="4" fill="#34d399"/><rect x="${x0 + 8}" y="${y}" width="6" height="26" fill="#047857"/><rect x="${x1 - 32}" y="${y}" width="6" height="26" fill="#047857"/><path d="M${x1 - 18} ${y + 3}L${x1 - 3} ${y + 8}Q${x1} ${y + 13} ${x1 - 3} ${y + 18}L${x1 - 18} ${y + 23}Z" fill="#10b981"/>`;
  return `<rect x="${x0}" y="${y}" width="${w}" height="26" fill="#c4b5fd"/><path d="M${x0} ${y + 13}H${x1}" stroke="#8b5cf6" stroke-width="4" stroke-dasharray="10 7"/>`;
}
const m214_NAME = { pencil: '연필', crayon: '크레파스', tape: '색 테이프' };
const m214_kind = () => pick(['pencil', 'crayon', 'tape']);
// 자 위에 물건 올리기: from~to 는 자의 눈금 값, 자에는 lo~hi 눈금
function m214_ruler({ kind = 'tape', from = 0, to = 5, lo = 0, hi = 9, broken = false }) {
  const U = m214_U, L = 24, X = v => L + (v - lo) * U, W = X(hi) + 24;
  let t = '';
  for (let v = lo; v <= hi; v++) t += `<line x1="${X(v)}" y1="58" x2="${X(v)}" y2="78" stroke="#334155" stroke-width="2.5"/><text x="${X(v)}" y="103" text-anchor="middle" font-size="24" font-weight="bold" fill="#334155">${v}</text>`;
  const body = broken ? `M10 58L4 70L14 82L5 96L11 114H${W - 4}V58Z` : `M4 58H${W - 4}V114H4Z`;
  return `<svg viewBox="0 0 ${W} 120" style="display:block;width:100%;max-width:560px;height:auto" role="img" aria-label="자 위에 놓인 물건"><path d="${body}" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round"/>${t}${m214_obj(kind, X(from), X(to), 14)}<path d="M${X(from)} 6V78M${X(to)} 6V78" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 4"/></svg>`;
}
// 단위 물건(클립·지우개·연필)을 끝에 맞춰 이어 놓은 그림
function m214_unit(kind, x, w, y) {
  if (kind === 'clip') { const a = x + 3, b = x + w - 3; return `<path d="M${a + 13} ${y + 17}H${b - 11}a5 5 0 0 0 0 -10H${a + 10}a8.5 8.5 0 0 0 0 17H${b - 9}a11 11 0 0 0 0 -21H${a + 14}" transform="translate(0 0)" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>`; }
  if (kind === 'eraser') return `<rect x="${x + 1}" y="${y}" width="${w - 2}" height="26" rx="5" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="${x + w * .3}" y="${y}" width="${w * .69 - 1}" height="26" rx="3" fill="#60a5fa"/>`;
  return m214_obj('pencil', x, x + w, y);
}
function m214_units(kind, n, w, top = '') {
  const W = n * w + 12;
  return `<svg viewBox="0 0 ${W} ${top ? 84 : 36}" style="display:block;width:100%;max-width:${Math.min(560, W * 1.4)}px;height:auto" role="img" aria-label="이어 놓은 물건">${top ? m214_obj(top, 6, 6 + n * w, 6) : ''}<g>${Array.from({ length: n }, (_, k) => m214_unit(kind, 6 + k * w, w, top ? 48 : 5)).join('')}</g></svg>`;
}
addUnit({
  id: 'm214', g: 2, s: 1, name: '길이 재기', icon: '📏',
  concept: '길이는 무엇으로 재느냐에 따라 잰 횟수가 달라져요. 그래서 모두가 똑같이 쓰는 1 cm 를 정했어요. 자로 잴 때는 한쪽 끝을 눈금 0 에 맞추고 다른 쪽 끝의 눈금을 읽어요.',
  hook: { e: '🐻📏🐭', t: '곰이 "이 책상은 내 뼘으로 2뼘이야!" 했더니, 생쥐가 "아니야, 20뼘이야!" 했어요. 같은 책상인데 왜 다르게 말할까?', who: '🐭' },
  predict: { q: '같은 책상을 연필, 지우개, 클립으로 재어 볼 거예요. 어느 것으로 잴 때 가장 여러 번 놓아야 할까?', c: ['연필', '지우개', '클립'], ans: '클립' },
  explore() {
    const D = { pencil: { n: 2, w: 180, t: '연필' }, eraser: { n: 4, w: 90, t: '지우개' }, clip: { n: 6, w: 60, t: '클립' } }, done = {};
    const el = h(`<div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:10px">
      <svg viewBox="0 0 372 40" style="display:block;width:100%;height:auto" role="img" aria-label="책상"><rect x="6" y="4" width="360" height="16" rx="3" fill="#b45309"/><rect x="20" y="20" width="12" height="20" fill="#92400e"/><rect x="340" y="20" width="12" height="20" fill="#92400e"/></svg>
      <div class="m214-log" style="display:flex;flex-direction:column;gap:8px"></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${Object.entries(D).map(([k, d]) => `<button data-k="${k}" style="min-height:52px;padding:8px 16px;font-size:20px;border-radius:16px;background:#dbeafe;border:3px solid #60a5fa">${d.t}${d.t === '클립' ? '으로' : '로'} 재기</button>`).join('')}</div></div>`);
    $$('button', el).forEach(b => b.onclick = () => {
      const k = b.dataset.k, d = D[k]; if (done[k]) return; done[k] = 1; b.disabled = true; b.style.opacity = .45; SFX.pop();
      $('.m214-log', el).appendChild(h(`<div style="background:#fff;border-radius:12px;padding:6px 0"><svg viewBox="0 0 372 36" style="display:block;width:100%;height:auto">${Array.from({ length: d.n }, (_, i) => m214_unit(k, 6 + i * d.w, d.w, 5)).join('')}</svg><div style="font-size:20px;text-align:center">${d.t}${d.t === '클립' ? '으로' : '로'} <b>${d.n}번</b></div></div>`));
    });
    const all = () => Object.keys(done).length === 3;
    return {
      prompt: '책상 길이를 세 가지로 모두 재어 봐요. 가장 <b>여러 번</b> 놓은 것은?', visual: el, kind: 'choice', choices: ['연필', '지우개', '클립'], answer: '클립', check: v => all() && v === '클립',
      hints: ['아래 버튼을 눌러 하나씩 재어 봐요.', '쌓인 세 줄을 위아래로 견주어 봐요.', '놓은 횟수가 가장 큰 줄을 찾아봐요.'],
      wrong: () => all() ? '세 줄에 적힌 횟수를 다시 견주어 봐요!' : '아직 재어 보지 않은 물건이 있어요. 세 가지를 모두 재어 봐요!',
    };
  },
  explain: { q: '같은 책상인데 왜 잰 횟수가 달랐을까?', c: [{ t: '재는 물건의 길이가 서로 달라서요', ok: true, fb: '맞아요! 짧은 것으로 재면 여러 번, 긴 것으로 재면 적게 놓아요. 그래서 모두 똑같은 1 cm 를 써요.' }, { t: '책상이 늘었다 줄었다 해서요', ok: false, fb: '책상은 그대로였어요. 무엇이 바뀌었는지 떠올려 봐요!' }, { t: '재는 물건의 색깔이 달라서요', ok: false, fb: '색깔이 같아도 횟수가 다를 수 있어요. 물건의 길이를 견주어 볼까?' }] },
  gen(lv, i) {
    const k = m214_kind(), nm = m214_NAME[k];
    if (i === 0) { const n = rand(4, 8), u = pick(['clip', 'eraser']), un = u === 'clip' ? '클립' : '지우개'; return { prompt: `${nm}의 길이는 ${un}${un === '클립' ? '으로' : '로'} 몇 번일까?`, visual: m214_units(u, n, 60, k), kind: 'choice', choices: mChoices(n, [n - 1, n + 1, n + 2, n - 2], 4, 1), answer: n, hints: [`${un}가 빈틈없이 이어져 있어요.`.replace('클립가', '클립이'), '왼쪽 끝부터 하나씩 짚으며 세어 봐요.', '맨 끝에 있는 것까지 세었나요?'], wrong: v => Math.abs(v - n) === 1 ? '하나 차이예요! 양쪽 끝까지 다시 짚어 봐요.' : null }; }
    if (i === 1) { const n = rand(3, 8); return { prompt: `${nm}의 길이는 몇 cm 일까?`, visual: m214_ruler({ kind: k, to: n }), kind: 'num', answer: n, hints: ['왼쪽 끝이 어느 눈금에 맞춰져 있나요?', '오른쪽 끝에서 빨간 점선을 따라 내려가 봐요.', '점선이 닿은 눈금의 수를 읽어요.'], wrong: v => Math.abs(v - n) === 1 ? '바로 옆 눈금을 읽은 것 같아요. 점선을 따라가 봐요!' : null }; }
    if (i === 2) { const s = rand(1, 3), n = rand(3, 5), e = s + n; return { prompt: `앗, ${nm}의 끝이 눈금 0 에 있지 않아요! 길이는 몇 cm 일까?`, visual: m214_ruler({ kind: k, from: s, to: e }), kind: 'num', answer: n, hints: ['왼쪽 끝은 어느 눈금에 있나요?', '눈금 한 칸은 1 cm 예요.', '왼쪽 점선부터 오른쪽 점선까지 몇 칸인지 세어 봐요.'], wrong: v => v === e ? '오른쪽 끝의 수만 읽었어요. 0 에서 시작했나요?' : v === n + 1 ? '눈금 줄이 아니라 칸의 수를 세어 봐요!' : null }; }
    if (i === 3) { const n = rand(4, 7), d = pick([-.25, -.2, .2, .25]); return { prompt: `${nm}의 끝이 눈금에 딱 맞지 않아요. 길이는 <b>약</b> 몇 cm 일까?`, visual: m214_ruler({ kind: k, to: n + d }), kind: 'choice', choices: [n - 1, n, n + 1].map(x => `약 ${x} cm`), answer: `약 ${n} cm`, hints: ['오른쪽 끝의 양옆에 있는 두 눈금을 찾아봐요.', '두 눈금 가운데 어느 쪽이 더 가까울까?', '더 가까운 눈금의 수에 "약"을 붙여 말해요.'], wrong: () => '두 눈금 중에서 점선에 더 가까운 쪽을 살펴봐요!' }; }
    if (i === 4) { const a = rand(5, 7), b = a + rand(2, 3), sw = Math.random() < .5, x = sw ? b : a, y = sw ? a : b; return { prompt: `같은 칠판을 뼘으로 재었더니 지호는 <b>${x}뼘</b>, 서아는 <b>${y}뼘</b>이었어요. 한 뼘이 더 <b>긴</b> 친구는?`, visual: '<div class="mbig">✋ 🖐️</div>', kind: 'choice', choices: ['지호', '서아', '둘이 똑같아요'], answer: x < y ? '지호' : '서아', hints: ['칠판의 길이는 똑같아요.', '연필과 클립으로 책상을 재었던 것을 떠올려 봐요.', '한 번에 길게 재면 횟수는 많아질까, 적어질까?'], wrong: v => v === '둘이 똑같아요' ? '뼘이 똑같다면 잰 횟수도 똑같았을 거예요!' : '많이 놓았다고 더 긴 뼘일까? 클립을 떠올려 봐요.' }; }
    const n = rand(5, 8), o = shuffle([0, 1, 2]), g = []; g[o[0]] = n + pick([1, -1]); g[o[1]] = n + 3; g[o[2]] = n - 3; const nn = ['하나', '두리', '세찬'];
    return { prompt: `눈으로 ${nm}의 길이를 어림했어요. 자로 재어 보고, <b>가장 가깝게</b> 어림한 친구를 찾아봐요.`, visual: `<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px">${m214_ruler({ kind: k, to: n, hi: 9 })}<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;font-size:20px">${nn.map((x, j) => `<span style="background:#fff;border-radius:12px;padding:8px 12px">${x}: 약 ${g[j]} cm</span>`).join('')}</div></div>`, kind: 'choice', choices: nn, answer: nn[o[0]], hints: ['먼저 자로 잰 길이를 읽어 봐요.', '친구마다 잰 길이와 몇 cm 차이 나는지 견주어요.', '차이가 가장 작은 친구가 가장 가깝게 어림했어요.'], wrong: () => '더 작은 차이로 어림한 친구가 있어요!' };
  },
  boss(k) {
    if (k === 0) { const lo = rand(2, 4), s = lo + 1, n = rand(4, 6), kd = m214_kind(); return { prompt: `🔨 자의 앞부분이 부러졌어요! 그래도 ${m214_NAME[kd]}의 길이를 알 수 있을까? 몇 cm 일까?`, visual: m214_ruler({ kind: kd, from: s, to: s + n, lo, hi: lo + 8, broken: true }), kind: 'num', answer: n, hints: ['0 이 없어도 눈금 한 칸은 언제나 1 cm 예요.', '왼쪽 점선에서 출발해요.', '오른쪽 점선까지 1 cm 가 몇 번 들어갈까?'], wrong: v => v === s + n ? '그건 오른쪽 끝의 눈금이에요. 0 에서 시작하지 않았어요!' : v === n + 1 ? '눈금 줄 말고 칸의 수를 세어 봐요!' : null }; }
    const n = rand(5, 7), U = m214_U, W = 9 * U;
    return { prompt: '🕵️ 이번에는 자가 없어요! 위의 짧은 막대가 <b>1 cm</b> 라면, 아래 색 테이프는 약 몇 cm 일까?', visual: `<svg viewBox="0 0 ${W} 96" style="display:block;width:100%;max-width:520px;height:auto" role="img" aria-label="1 cm 막대와 색 테이프"><rect x="12" y="10" width="${U}" height="20" fill="#f87171"/><text x="${U + 24}" y="29" font-size="24" fill="#334155">1 cm</text>${m214_obj('tape', 12, 12 + n * U, 56)}</svg>`, kind: 'choice', choices: ['약 2 cm', `약 ${n} cm`, `약 ${n * 2 + 1} cm`], answer: `약 ${n} cm`, hints: ['짧은 막대를 머릿속에 담아 봐요.', '손가락으로 1 cm 만큼 벌려 테이프 위를 옮겨 가 봐요.', '몇 번 옮겨 갔는지가 어림한 길이예요.'], wrong: () => '짧은 막대를 테이프 위에 이어 놓는다고 생각해 봐요!', onRight: v => { v.innerHTML = m214_ruler({ kind: 'tape', to: n }); } };
  },
});

/* ---------- m215 분류하기 ---------- */
const m215_C = { r: ['빨간색', '#ef4444', '#991b1b'], b: ['파란색', '#3b82f6', '#1e3a8a'], y: ['노란색', '#facc15', '#a16207'] };
const m215_S = { o: '동그라미', t: '세모', q: '네모' };
// 단추 그림: s 모양, c 색깔, n 구멍 수(2·4)
function m215_btn(it, size = 56) {
  const [, f, st] = m215_C[it.c], cy = it.s === 't' ? 38 : 30;
  const sh = it.s === 'o' ? `<circle cx="30" cy="30" r="25"/>` : it.s === 't' ? `<path d="M30 5L56 53H4Z"/>` : `<rect x="6" y="6" width="48" height="48" rx="5"/>`;
  const hs = it.n === 2 ? [[-7, 0], [7, 0]] : [[-6, -6], [6, -6], [-6, 6], [6, 6]];
  return `<svg viewBox="0 0 60 60" width="${size}" height="${size}" style="display:block" role="img" aria-label="${m215_C[it.c][0]} ${m215_S[it.s]} 단추"><g fill="${f}" stroke="${st}" stroke-width="3" stroke-linejoin="round">${sh}</g>${hs.map(([x, y]) => `<circle cx="${30 + x}" cy="${cy + y}" r="3.6" fill="#fff" stroke="${st}" stroke-width="1.5"/>`).join('')}</svg>`;
}
const m215_mk = a => a.split(' ').map(x => ({ s: x[0], c: x[1], n: +x[2] }));
const m215_row = (a, size) => `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center">${a.map(x => m215_btn(x, size)).join('')}</div>`;
const m215_box = (inner, title = '') => `<div style="flex:1 1 130px;min-width:0;background:#fff;border:3px solid #fcd34d;border-radius:16px;padding:8px;font-size:20px;text-align:center">${title ? `<div>${title}</div>` : ''}${inner}</div>`;
const m215_wrap = s => `<div style="width:100%;max-width:540px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${s}</div>`;
// 톡 누르면 표시가 되는 세기판
function m215_tap(items) {
  const el = h(`<div style="width:100%;max-width:480px;display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${items.map(x => `<button style="min-width:58px;min-height:58px;padding:3px;border-radius:14px;border:3px solid transparent;background:#fff;font-size:34px;line-height:1;display:flex;align-items:center;justify-content:center">${x}</button>`).join('')}</div>`);
  $$('button', el).forEach(b => b.onclick = () => { const on = b.dataset.on !== '1'; b.dataset.on = on ? '1' : ''; b.style.borderColor = on ? '#8b5cf6' : 'transparent'; b.style.opacity = on ? .55 : 1; SFX.tap(); });
  return el;
}
// 종류별 개수가 서로 다른 조사 자료
function m215_data(kinds, max) { const ns = shuffle([2, 3, 4, 5, 6, 7].filter(x => x <= max)).slice(0, kinds.length); return { ns, all: shuffle(kinds.flatMap((k, j) => Array(ns[j]).fill(k[0]))), of: f => kinds[ns.indexOf(f(...ns))] }; }
addUnit({
  id: 'm215', g: 2, s: 1, name: '분류하기', icon: '🧺',
  concept: '분류할 때는 누가 나누어도 결과가 같은 분명한 기준을 정해요. 색깔, 모양, 다리 수 같은 것이 분명한 기준이에요. 분류한 뒤에 세어 보면 무엇이 많고 적은지 쉽게 말할 수 있어요.',
  hook: { e: '🧵🪡🧺', t: '단추 가게 상자가 와르르 쏟아졌어요! 지호와 서아가 따로따로 정리했는데, 두 상자가 서로 달라졌대요. 왜 그랬을까?', who: '🧵' },
  predict: { q: '둘이 따로 나누어도 결과가 <b>똑같으려면</b> 어떤 기준이 좋을까?', c: ['예쁜 것', '색깔', '마음에 드는 것'], ans: '색깔' },
  explore() {
    const A = m215_mk('or2 tb4 qy2 ob4 tr2 qb2'), done = {};
    const pt = (idx) => [A.filter((_, j) => idx.includes(j)), A.filter((_, j) => !idx.includes(j))];
    const byC = ['r', 'b', 'y'].map(c => A.filter(x => x.c === c));
    const R = { '예쁜 것': [pt([0, 2, 4]), pt([1, 2, 3, 5])], '색깔': [byC, byC], '마음에 드는 것': [pt([1, 3]), pt([0, 3, 4, 5])] };
    const line = (who, gs) => `<div style="display:flex;align-items:center;gap:6px"><span style="flex:none;font-size:18px">${who}</span>${gs.map(g => `<span style="flex:${g.length} 1 0;min-width:0;display:flex;flex-wrap:wrap;gap:2px;justify-content:center;background:#fef3c7;border-radius:10px;padding:4px 2px">${g.map(x => m215_btn(x, 30)).join('')}</span>`).join('')}</div>`;
    const el = h(`<div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:10px">${m215_row(A, 46)}<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${Object.keys(R).map(k => `<button data-k="${k}" style="min-height:52px;padding:8px 14px;font-size:20px;border-radius:16px;background:#fef3c7;border:3px solid #f59e0b">${k}</button>`).join('')}</div><div class="m215-log" style="display:flex;flex-direction:column;gap:8px"></div></div>`);
    $$('button', el).forEach(b => b.onclick = () => { const k = b.dataset.k; if (done[k]) return; done[k] = 1; b.disabled = true; b.style.opacity = .45; SFX.pop(); $('.m215-log', el).appendChild(h(`<div style="background:#fff;border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px"><b style="font-size:20px">${k}</b>${line('지호', R[k][0])}${line('서아', R[k][1])}</div>`)); });
    const all = () => Object.keys(done).length === 3;
    return { prompt: '기준을 하나씩 눌러 두 친구가 나눈 결과를 봐요. 두 친구의 결과가 <b>똑같은</b> 기준은?', visual: el, kind: 'choice', choices: Object.keys(R), answer: '색깔', check: v => all() && v === '색깔', hints: ['기준 버튼 세 개를 모두 눌러 봐요.', '지호 줄과 서아 줄을 위아래로 견주어 봐요.', '두 줄의 칸에 같은 단추가 들어 있는 것을 찾아요.'], wrong: () => all() ? '두 친구의 줄이 서로 다른 곳이 있어요. 다시 견주어 봐요!' : '아직 눌러 보지 않은 기준이 있어요!' };
  },
  explain: { q: '"예쁜 것"은 왜 좋은 기준이 아닐까?', c: [{ t: '사람마다 생각이 달라서요', ok: true, fb: '맞아요! 누가 나누어도 결과가 같아야 분명한 기준이에요.' }, { t: '예쁜 단추가 하나도 없어서요', ok: false, fb: '지호와 서아는 예쁜 단추를 골랐어요. 그런데 고른 것이 같았나요?' }, { t: '단추가 너무 작아서요', ok: false, fb: '크기와는 상관없어요. 두 친구의 결과가 왜 달랐는지 떠올려 봐요!' }] },
  gen(lv, i) {
    if (i === 0) { const q = pick([['👕👖🧥🩳👚', '옷', '윗옷과 아래옷', ['멋진 옷과 안 멋진 옷', '편한 옷과 불편한 옷']], ['🚲🚗🛵🚌🏍️', '탈것', '바퀴의 수', ['좋은 것과 싫은 것', '멋진 것과 안 멋진 것']], ['🐶🐔🐱🦆🐰', '동물', '다리의 수', ['귀여운 것과 안 귀여운 것', '무서운 것과 안 무서운 것']]]); return { prompt: `${q[1]}을 분류하려고 해요. <b>분명한 기준</b>은 어느 것일까?`.replace('옷을', '옷을'), visual: `<div class="mbig">${q[0]}</div>`, kind: 'choice', choices: [q[2], ...q[3]], answer: q[2], hints: ['친구와 내가 따로 나누어도 결과가 같을까?', '사람마다 생각이 다를 수 있는 것은 빼 봐요.', '눈으로 보거나 세어서 누구나 똑같이 알 수 있는 것은?'], wrong: () => '그건 사람마다 다르게 생각할 수 있어요!' }; }
    if (i === 1) { const V = { '색깔': [m215_mk('or2 tr4 qr2'), m215_mk('ob4 tb2 qb4'), m215_mk('oy2 ty4 qy4')], '모양': [m215_mk('or2 ob4 oy2'), m215_mk('tr4 tb2 ty4'), m215_mk('qr2 qb4 qy2')], '구멍의 수': [m215_mk('or2 tb2 qy2 ob2'), m215_mk('oy4 tr4 qb4 tb4')] }, a = pick(Object.keys(V)); return { prompt: '단추를 이렇게 분류했어요. 무엇을 기준으로 했을까?', visual: m215_wrap(shuffle(V[a].slice()).map(g => m215_box(m215_row(shuffle(g.slice()), 46))).join('')), kind: 'choice', choices: Object.keys(V), answer: a, hints: ['한 상자 안에 있는 단추끼리 무엇이 같을까?', '색깔, 모양, 구멍을 차례로 살펴봐요.', '한 상자 안에서 모두 똑같은 것이 기준이에요.'], wrong: v => `한 상자 안의 단추들을 봐요. ${v === '구멍의 수' ? '구멍의 수가' : v === '색깔' ? '색깔이' : '모양이'} 모두 같은가요?` }; }
    if (i === 2) { const cs = shuffle(['r', 'b', 'y']), n = rand(4, 6), rest = [rand(2, 4), rand(2, 4)], one = c => ({ s: pick(['o', 't', 'q']), c, n: pick([2, 4]) }), its = shuffle([...Array(n).fill(cs[0]), ...Array(rest[0]).fill(cs[1]), ...Array(rest[1]).fill(cs[2])].map(one)); return { prompt: `색깔에 따라 세어 봐요. <b>${m215_C[cs[0]][0]}</b> 단추는 몇 개일까?`, visual: m215_tap(its.map(x => m215_btn(x, 46))), kind: 'choice', choices: mChoices(n, [n - 1, n + 1, n + 2, n - 2], 4, 1), answer: n, hints: ['단추를 톡 누르면 센 것에 표시가 돼요.', '모양은 달라도 괜찮아요. 색깔만 봐요!', '표시한 단추만 다시 세어 봐요.'], wrong: v => Math.abs(v - n) === 1 ? '하나 차이예요! 빠뜨리거나 두 번 센 것이 있을까?' : null }; }
    if (i === 3) {
      const its = shuffle(m215_mk('or2 oy4 tb2 tr4 qb4 qy2 ob2')), at = its.map(() => null);
      const el = h(`<div style="width:100%;max-width:520px;display:flex;flex-direction:column;gap:10px"><div class="m215-pool" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:62px"></div><div style="display:flex;gap:6px">${Object.entries(m215_S).map(([k, t]) => `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:4px"><button class="m215-bin" data-k="${k}" style="min-height:52px;font-size:18px;padding:6px 2px;border-radius:14px;background:#fde68a;border:3px solid #f59e0b">${t}</button><div class="m215-in" data-k="${k}" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;min-height:64px;background:#fff;border-radius:12px;padding:4px"></div></div>`).join('')}</div></div>`);
      let sel = 0;
      const draw = () => {
        const pool = $('.m215-pool', el); pool.innerHTML = ''; $$('.m215-in', el).forEach(x => x.innerHTML = '');
        if (sel == null || at[sel]) { const f = at.findIndex(x => !x); sel = f < 0 ? null : f; }
        its.forEach((it, j) => { const b = h(`<button style="width:56px;height:56px;padding:3px;border-radius:12px;background:${j === sel ? '#ede9fe' : '#fff'};border:3px solid ${j === sel ? '#8b5cf6' : 'transparent'};display:flex;align-items:center;justify-content:center">${m215_btn(it, 42)}</button>`); b.onclick = () => { SFX.tap(); at[j] = null; sel = j; draw(); }; (at[j] ? $(`.m215-in[data-k="${at[j]}"]`, el) : pool).appendChild(b); });
      };
      $$('.m215-bin', el).forEach(b => b.onclick = () => { if (sel == null) return; at[sel] = b.dataset.k; SFX.pop(); draw(); });
      draw();
      return { prompt: '단추를 <b>모양</b>에 따라 분류해요. 보라색 테두리 단추를 넣을 칸의 이름을 눌러요!', visual: el, kind: 'check', check: () => its.every((it, j) => at[j] === it.s), hints: ['색깔과 구멍은 잠시 잊고 모양만 봐요.', '잘못 넣은 단추는 톡 누르면 다시 나와요.', '칸마다 모두 같은 모양인지 살펴봐요.'], wrong: () => at.some(x => !x) ? '아직 넣지 않은 단추가 있어요!' : '다른 모양이 섞인 칸이 있어요. 하나씩 살펴봐요!' };
    }
    if (i === 4) { const K = pick([[['🍎', '사과'], ['🍌', '바나나'], ['🍇', '포도']], [['🐶', '강아지'], ['🐱', '고양이'], ['🐰', '토끼']], [['⚽', '축구공'], ['🏀', '농구공'], ['🎾', '테니스공']]]), d = m215_data(K, 6), mx = Math.random() < .5, a = d.of(mx ? Math.max : Math.min); return { prompt: `친구들이 좋아하는 것을 붙였어요. 종류별로 세어 볼 때 가장 <b>${mx ? '많은' : '적은'}</b> 것은?`, visual: m215_tap(d.all), kind: 'choice', choices: K.map(x => x[1]), answer: a[1], label: o => `${K.find(x => x[1] === o)[0]} ${o}`, hints: ['한 종류씩 골라 톡톡 표시하며 세어 봐요.', '센 수를 종류마다 손가락이나 종이에 적어 둬요.', `세 수 가운데 가장 ${mx ? '큰' : '작은'} 수는 어느 것일까?`], wrong: () => '눈으로만 보면 헷갈려요. 종류별로 다시 세어 볼까?' }; }
    const c = pick(['r', 'b', 'y']), nh = pick([2, 4]), n = rand(3, 4), oc = ['r', 'b', 'y'].filter(x => x !== c), ss = () => pick(['o', 't', 'q']);
    const same = rand(1, 2), its = shuffle([...Array.from({ length: n }, () => ({ s: ss(), c, n: nh })), ...Array.from({ length: same }, () => ({ s: ss(), c, n: 6 - nh })), ...Array.from({ length: 5 }, (_, j) => ({ s: ss(), c: oc[j % 2], n: j < 3 ? nh : 6 - nh }))]);
    return { prompt: `두 가지를 함께 살펴봐요. <b>${m215_C[c][0]}</b>이면서 <b>구멍이 ${nh}개</b>인 단추는 몇 개일까?`, visual: m215_tap(its.map(x => m215_btn(x, 48))), kind: 'num', answer: n, hints: [`먼저 ${m215_C[c][0]} 단추만 눌러 표시해요.`, '표시한 단추의 구멍을 하나씩 살펴봐요.', '구멍 수가 다른 단추는 다시 눌러 표시를 지워요.'], wrong: v => v === n + same ? '색깔만 보고 센 것 같아요. 구멍도 살펴봐요!' : v === n + 3 ? '구멍만 보고 센 것 같아요. 색깔도 살펴봐요!' : null };
  },
  boss(k) {
    if (k === 0) { const Q = pick([{ g: [['땅', ['🚗', '🚌', '🚲']], ['하늘', ['✈️', '🚁', '🎈']], ['물', ['⛵', '🚤', '🚢']]], q: '다니는 곳' }, { g: [['다리 2개', ['🐔', '🦆', '🐧']], ['다리 4개', ['🐶', '🐱', '🐷']], ['다리 0개', ['🐟', '🐍', '🐬']]], q: '다리의 수' }]), g = Q.g.map(x => [x[0], x[1].slice()]), a = rand(0, 2), b = (a + rand(1, 2)) % 3, odd = g[a][1].pop(); const opts = [odd, g[b][1][0], g[a][1][0], g[3 - a - b][1][0]]; g[b][1].push(odd); g[b][1] = shuffle(g[b][1]); return { prompt: `🔎 <b>${Q.q}</b>에 따라 분류했는데 하나가 잘못 들어갔어요! 어느 것일까?`, visual: m215_wrap(g.map(x => m215_box(`<div style="font-size:34px;line-height:1.3">${x[1].join(' ')}</div>`, x[0])).join('')), kind: 'choice', choices: opts, answer: odd, label: o => `<span style="font-size:1.5em">${o}</span>`, hints: ['상자 이름을 먼저 읽어 봐요.', '상자마다 이름에 맞는 것만 들어 있는지 하나씩 짚어요.', '다른 상자로 옮겨야 어울리는 것을 찾아봐요.'], wrong: () => '그건 상자 이름과 잘 어울려요. 다른 것을 살펴봐요!' }; }
    const K = [['🍦', '아이스크림'], ['🍩', '도넛'], ['🧁', '컵케이크'], ['🍪', '쿠키']], d = m215_data(K, 7), a = d.of(Math.max);
    return { prompt: '🏪 오늘 가게에서 팔린 간식이에요. 내일 <b>가장 많이</b> 준비하면 좋을 간식은 무엇일까?', visual: m215_tap(d.all), kind: 'choice', choices: K.map(x => x[1]), answer: a[1], label: o => `${K.find(x => x[1] === o)[0]} ${o}`, hints: ['오늘 많이 팔린 것은 내일도 찾는 사람이 많을 거예요.', '네 종류를 하나씩 표시하며 세어 봐요.', '센 수가 가장 큰 간식은 무엇일까?'], wrong: () => '그것보다 더 많이 팔린 간식이 있어요. 종류별로 세어 봐요!' };
  },
});

/* ---------- m216 곱셈 ---------- */
const m216_groups = (e, a, b, fs = 26) => `<div style="width:100%;max-width:540px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${Array.from({ length: b }, () => `<span style="display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:2px;max-width:${Math.ceil(a > 4 ? a / 2 : a) * (fs * 1.35 + 2) + 20}px;padding:6px 8px;border:3px solid #a78bfa;border-radius:18px;background:#fff;font-size:${fs}px;line-height:1.25">${`<i style="font-style:normal;width:${fs * 1.35}px;text-align:center">${e}</i>`.repeat(a)}</span>`).join('')}</div>`;
// 막대로 몇 배 견주기
const m216_bars = (n, split) => { const w = 48, W = n * w + 12; return `<svg viewBox="0 0 ${Math.max(W, 300)} 96" style="display:block;width:100%;max-width:520px;height:auto" role="img" aria-label="노란 막대와 파란 막대"><rect x="6" y="8" width="${w}" height="32" fill="#facc15" stroke="#a16207" stroke-width="2"/><rect x="6" y="56" width="${n * w}" height="32" fill="#60a5fa" stroke="#1e3a8a" stroke-width="2"/>${split ? Array.from({ length: n - 1 }, (_, k) => `<path d="M${6 + (k + 1) * w} 56V88" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="4 3"/>`).join('') : ''}</svg>`; };
addUnit({
  id: 'm216', g: 2, s: 1, name: '곱셈', icon: '✖️',
  concept: '똑같은 수만큼 묶으면 빠르게 셀 수 있어요. 3씩 4묶음은 3의 4배이고, 3 + 3 + 3 + 3 과 같아요. 이것을 짧게 3 × 4 라고 써요.',
  hook: { e: '🐧🐟🐟🐟', t: '펭귄이 물고기를 하나, 둘, 셋… 세다가 자꾸 잊어버려요. 하나씩 세지 않고 더 빨리 세는 방법이 있을까?', who: '🐧' },
  predict: { q: '같은 물고기를 2마리씩 묶어 셀 때와 4마리씩 묶어 셀 때, 전체 수는 어떻게 될까?', vis: () => `<div style="font-size:30px;text-align:center;max-width:300px;line-height:1.4">${'🐟'.repeat(12)}</div>`, c: ['2씩 묶을 때 더 많아요', '똑같아요', '4씩 묶을 때 더 많아요'], ans: '똑같아요' },
  explore() {
    const done = {}, el = h(`<div style="width:100%;max-width:540px;display:flex;flex-direction:column;align-items:center;gap:10px"><div style="font-size:28px;text-align:center;max-width:280px;line-height:1.35">${'🐟'.repeat(12)}</div><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${[2, 3, 4, 6].map(a => `<button data-a="${a}" style="min-height:52px;padding:8px 14px;font-size:20px;border-radius:16px;background:#ede9fe;border:3px solid #a78bfa">${a}씩 묶기</button>`).join('')}</div><div class="m216-log" style="width:100%;display:flex;flex-direction:column;gap:10px"></div></div>`);
    $$('button', el).forEach(b => b.onclick = () => { const a = +b.dataset.a; if (done[a]) return; done[a] = 1; b.disabled = true; b.style.opacity = .45; SFX.pop(); $('.m216-log', el).appendChild(h(`<div style="background:#f5f3ff;border-radius:14px;padding:8px"><div style="font-size:20px;text-align:center;margin-bottom:6px"><b>${a}씩 ${12 / a}묶음</b></div>${m216_groups('🐟', a, 12 / a, 18)}</div>`)); });
    const cnt = () => Object.keys(done).length;
    return { prompt: '네 가지로 모두 묶어 보고, 물고기가 전부 몇 마리인지 써요.', visual: el, kind: 'num', answer: 12, check: v => cnt() === 4 && v === 12, hints: ['버튼을 눌러 여러 가지로 묶어 봐요.', '묶음을 하나씩 짚으며 뛰어 세어 봐요.', '다른 방법으로 묶은 줄도 세어 보고 서로 견주어 봐요.'], wrong: () => cnt() < 4 ? '아직 해 보지 않은 묶기가 있어요!' : '묶음을 하나씩 짚으며 뛰어 세어 볼까?' };
  },
  explain: { q: '묶는 방법이 달라도 왜 전체 수는 같았을까?', c: [{ t: '물고기를 더하거나 빼지 않아서요', ok: true, fb: '맞아요! 묶는 방법만 바뀌고 물고기는 그대로예요.' }, { t: '묶음의 수가 모두 같아서요', ok: false, fb: '쌓인 줄을 떠올려 봐요. 2씩 묶을 때와 6씩 묶을 때 묶음의 수가 같았나요?' }, { t: '크게 묶으면 물고기가 늘어나서요', ok: false, fb: '묶기만 했는데 새 물고기가 왔을까? 다시 생각해 봐요!' }] },
  gen(lv, i) {
    const e = pick(M_ITEMS);
    if (i === 0) { const a = pick([2, 3, 5]), b = rand(3, 5), n = a * b; return { prompt: `${a}개씩 ${b}묶음이에요. 모두 몇 개일까?`, visual: m216_groups(e, a, b), kind: 'choice', choices: mChoices(n, [n - a, n + a, a + b, n + 1], 4, 1), answer: n, hints: ['하나씩 세지 말고 묶음을 짚어 봐요.', `${a}씩 뛰어 세어 봐요. ${a}, ${a * 2}, …`, `묶음 ${b}개를 모두 짚었나요?`], wrong: v => +v === a + b ? '두 수를 더한 것 같아요. 한 묶음에 몇 개씩 있나요?' : Math.abs(v - n) === a ? '한 묶음을 빠뜨렸거나 더 센 것 같아요!' : null }; }
    if (i === 1) { const a = rand(2, 6); let b = rand(3, 5); if (a === b) b = a === 5 ? 4 : a + 1; return { prompt: '똑같은 수를 여러 번 더했어요. 곱셈식으로 짧게 쓰면?', say: '똑같은 수를 여러 번 더했어요. 곱셈식으로 짧게 쓰면?', visual: `<div class="mbig" style="text-align:center;font-size:clamp(26px,8vw,44px)">${Array(b).fill(a).join(' + ')}</div>`, kind: 'choice', choices: [`${a} × ${b}`, `${b} × ${a}`, `${a} × ${b + 1}`, `${a} + ${b}`], answer: `${a} × ${b}`, hints: ['어떤 수를 자꾸 더하고 있나요?', '그 수를 몇 번 더했는지 세어 봐요.', '더하는 수를 먼저 쓰고, × 뒤에 더한 횟수를 써요.'], wrong: v => v === `${b} × ${a}` ? '전체 수는 같지만, 이 덧셈을 나타내는 식은 더하는 수를 먼저 써요!' : v === `${a} + ${b}` ? '+ 는 한 번만 더하는 거예요. 여러 번 더할 때 쓰는 기호는?' : '더한 횟수를 다시 세어 봐요!' }; }
    if (i === 2) { const n = rand(3, 6); return { prompt: '파란 막대의 길이는 노란 막대의 <b>몇 배</b>일까?', visual: m216_bars(n), kind: 'choice', choices: mChoices(n, [n - 1, n + 1, n + 2], 4, 2).map(x => `${x}배`), answer: `${n}배`, hints: ['노란 막대를 파란 막대 위에 이어 놓는다고 생각해 봐요.', v => { v.innerHTML = m216_bars(n, true); return '파란 막대에 노란 막대만큼씩 점선을 그었어요!'; }, '점선으로 나뉜 칸이 몇 개인지 세어 봐요.'], wrong: () => '노란 막대가 몇 번 들어가는지 손가락으로 짚어 볼까?' }; }
    if (i === 3) { const a = rand(3, 6); let b = rand(2, 5); if (a === b) b = b === 5 ? 4 : b + 1; return { prompt: '그림을 보고 만든 곱셈식은? (한 묶음의 수를 먼저 써요)', visual: m216_groups(e, a, b, 22), kind: 'choice', choices: [`${a} × ${b}`, `${b} × ${a}`, `${a} × ${b + 1}`, `${a + 1} × ${b}`], answer: `${a} × ${b}`, hints: ['한 묶음에 몇 개씩 들어 있나요?', '묶음은 모두 몇 개일까?', '"몇씩 몇 묶음"을 차례대로 × 앞과 뒤에 써요.'], wrong: v => v === `${b} × ${a}` ? '앞뒤가 바뀌었어요. 한 묶음의 수부터 써 볼까?' : '한 묶음의 수와 묶음의 수를 하나씩 다시 세어 봐요!' }; }
    if (i === 4) { const q = pick([['세발자전거', '대', '바퀴', '개', 3, '🛞'], ['자동차', '대', '바퀴', '개', 4, '🚗'], ['문어', '마리', '다리', '개', 8, '🐙'], ['무당벌레', '마리', '다리', '개', 6, '🐞']]), b = rand(3, 5), n = q[4] * b; return { prompt: `${q[0]} 한 ${q[1]}에는 ${q[2]}가 ${q[4]}개 있어요. ${q[0]} <b>${b}${q[1]}</b>에는 ${q[2]}가 모두 몇 개일까?`, visual: q[0] === '세발자전거' ? '' : `<div style="font-size:44px;text-align:center">${q[5].repeat(b)}</div>`, kind: 'num', answer: n, hints: [`한 ${q[1]}마다 똑같은 수만큼 있어요.`, `${q[4]}씩 몇 번 더하면 될까?`, `${q[4]} × ${b} 를 덧셈으로 풀어 써 봐요.`], wrong: v => v === q[4] + b ? '두 수를 더한 것 같아요. 한 대, 한 마리마다 몇 개씩인지 떠올려 봐요!' : Math.abs(v - n) === q[4] ? '한 번 덜 더했거나 더 더한 것 같아요!' : null }; }
    const a = rand(3, 7), b = rand(3, 5), n = a * b;
    return { prompt: `서아는 스티커를 <b>${a}장</b> 모았어요. 지호는 서아의 <b>${b}배</b>만큼 모았어요. 지호의 스티커는 몇 장일까?`, visual: `<div style="font-size:30px;text-align:center;line-height:1.4">서아<br>${'⭐'.repeat(a)}</div>`, kind: 'num', answer: n, hints: [`${b}배는 똑같은 묶음이 ${b}개라는 뜻이에요.`, '서아의 별 한 줄을 여러 줄 그려 볼까?', `${a}씩 뛰어 세며 손가락을 하나씩 접어 봐요.`], wrong: v => v === a + b ? '"배"는 그만큼 더 많다는 뜻이 아니라, 똑같은 묶음이 몇 개인지를 말해요!' : v === n + a || v === n - a ? '아깝다! 묶음의 수를 다시 세어 봐요.' : null };
  },
  boss(k) {
    if (k === 0) {
      const c = rand(5, 7), r = rand(3, 5), U = 44, W = c * U + 8, H = r * U + 8, dot = Array.from({ length: r * c }, (_, j) => `<g transform="translate(${4 + (j % c) * U + U / 2} ${4 + Math.floor(j / c) * U + U / 2})"><circle r="16" fill="#f59e0b" stroke="#b45309" stroke-width="2"/><circle cx="-5" cy="-4" r="2.4" fill="#7c2d12"/><circle cx="6" cy="-2" r="2.4" fill="#7c2d12"/><circle cx="-1" cy="7" r="2.4" fill="#7c2d12"/></g>`).join('');
      const cv = `<rect class="m216-cv" x="${4 + U * 1.98}" y="${4 + U * 1.02}" width="${(c - 2) * U + 1}" height="${(r - 1) * U - 1}" rx="12" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>`;
      return { prompt: '🍪 쿠키가 줄을 맞춰 놓여 있는데 파란 수건이 덮였어요! 쿠키는 모두 몇 개일까?', visual: `<svg viewBox="0 0 ${W} ${H}" style="display:block;width:100%;max-width:${W * 1.15}px;height:auto" role="img" aria-label="수건에 일부가 덮인 쿠키">${dot}${cv}</svg>`, kind: 'num', answer: r * c, hints: ['수건 밑에도 줄이 똑같이 이어져 있어요.', '맨 윗줄에는 몇 개씩 있나요? 줄은 모두 몇 줄일까?', '한 줄의 수를 줄의 수만큼 더해 봐요.'], wrong: v => v === c + (r - 1) * 2 ? '보이는 쿠키만 세었어요. 수건 밑에는?' : v === r + c ? '한 줄의 수와 줄의 수를 더했어요. 줄마다 똑같이 있다면?' : null, onRight: v => { const x = v.querySelector('.m216-cv'); if (x) x.setAttribute('opacity', '.15'); } };
    }
    const q = pick([['3 × 4', '2 × 6', ['2 × 5', '4 × 4']], ['2 × 9', '3 × 6', ['3 × 5', '4 × 5']], ['3 × 8', '4 × 6', ['4 × 5', '5 × 5']], ['2 × 8', '4 × 4', ['3 × 5', '3 × 6']]]), [a, b] = q[0].split(' × ').map(Number);
    return { prompt: `🧠 달걀이 <b>${q[0]}</b> 만큼 있어요. 다르게 묶어도 전체 수가 <b>같은</b> 것은?`, visual: m216_groups('🥚', a, b, 20), kind: 'choice', choices: [q[1], ...q[2]], answer: q[1], hints: ['달걀이 모두 몇 개인지 먼저 알아봐요.', '보기를 하나씩 뛰어 세어 봐요. 앞의 수씩, 뒤의 수만큼!', '물고기를 여러 가지로 묶었던 것을 떠올려 봐요.'], wrong: () => '그렇게 묶으면 전체 수가 달라져요. 뛰어 세어 견주어 봐요!' };
  },
});

/* ===== 2학년 2학기 (1) m221 네 자리 수 · m222 곱셈구구 · m223 길이 재기 ===== */

/* ---------- m221 도구 ---------- */
const m221_ko = n => { const u = ['천', '백', '십', ''], d = String(n).padStart(4, '0').split('').map(Number); return d.map((x, k) => !x ? '' : (x === 1 && k < 3 ? '' : KO_SINO[x]) + u[k]).join(''); };
const m221_num = ds => ds.reduce((s, x) => s * 10 + x, 0);
const m221_opts = (ans, near) => { const s = [ans]; for (const x of near.concat([ans + 1000, ans - 1000, ans + 100, ans - 100, ans + 10])) { if (s.length >= 4) break; if (x >= 1000 && x <= 9999 && !s.includes(x)) s.push(x); } return s; };
const m221_ds = zero => { const p = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); if (zero) p[zero] = 0; return p; };
// 수 모형: 천(큰 상자) · 백(판) · 십(막대) · 일(낱개)
const m221_ICON = [
  '<svg viewBox="0 0 34 34" width="32" height="32"><path d="M2 11 L11 2 H32 V23 L23 32 H2Z" fill="#fbbf24"/><path d="M2 11 L11 2 H32 L23 11Z" fill="#fde68a"/><path d="M23 11 L32 2 V23 L23 32Z" fill="#d97706"/><path d="M2 11 H23 V32 H2Z M23 11 L32 2 M2 11 L11 2 H32 V23 L23 32" fill="none" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 30 30" width="28" height="28"><rect x="1" y="1" width="28" height="28" fill="#6ee7b7" stroke="#047857" stroke-width="1.6"/><path d="' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `M${1 + k * 2.8} 1V29M1 ${1 + k * 2.8}H29`).join('') + '" stroke="#059669" stroke-width=".5"/></svg>',
  '<svg viewBox="0 0 8 34" width="8" height="34"><rect x="1" y="1" width="6" height="32" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/><path d="' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `M1 ${1 + k * 3.2}H7`).join('') + '" stroke="#1d4ed8" stroke-width=".6"/></svg>',
  '<svg viewBox="0 0 12 12" width="13" height="13"><rect x="1" y="1" width="10" height="10" fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"/></svg>'];
const m221_won = (v, bill) => bill
  ? `<svg viewBox="0 0 74 36" width="70" height="34" style="max-width:100%;height:auto"><rect x="1.5" y="1.5" width="71" height="33" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><text x="37" y="24" text-anchor="middle" font-size="18" fill="#1e3a8a">${v}</text></svg>`
  : `<svg viewBox="0 0 40 40" width="38" height="38" style="max-width:100%;height:auto"><circle cx="20" cy="20" r="18" fill="${v === 100 ? '#e2e8f0' : '#fdba74'}" stroke="${v === 100 ? '#64748b' : '#c2410c'}" stroke-width="2"/><text x="20" y="26" text-anchor="middle" font-size="16" fill="#1f2937">${v}</text></svg>`;
const m221_model = ds => `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%;max-width:560px">${ds.map((d, k) => `<div style="background:#fff;border:2px solid #e5e7eb;border-radius:14px;padding:6px 4px;min-width:0"><div style="font-size:18px;text-align:center;color:#475569">${['천', '백', '십', '일'][k]}</div><div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:flex-start;min-height:74px">${m221_ICON[k].repeat(d)}</div></div>`).join('')}</div>`;
const m221_place = ds => `<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;width:100%;max-width:340px;text-align:center;font-size:20px">${['천', '백', '십', '일'].map(x => `<span style="background:#e0e7ff;border-radius:8px;padding:4px 0">${x}</span>`).join('')}${ds.map(x => `<b style="background:#fff;border-radius:8px;padding:6px 0;font-size:28px;font-weight:normal">${x}</b>`).join('')}</div>`;

// 2-2-1 네 자리 수
addUnit({
  id: 'm221', g: 2, s: 2, name: '네 자리 수', icon: '💰',
  concept: '100이 10개 모이면 1000이에요. 네 자리 수는 천, 백, 십, 일의 자리로 되어 있어요. 같은 숫자라도 어느 자리에 있느냐에 따라 나타내는 값이 달라요.',
  hook: { e: '🐷🪙🪙🪙', t: '돼지 저금통을 열었더니 100원짜리 동전이 와르르! 동전이 무거워서 종이돈으로 바꾸고 싶대요. 동전을 몇 개 모아야 할까?', who: '🐷' },
  predict: { q: '100원짜리 동전 <b>10개</b>를 모으면 얼마일까?', c: ['110원', '900원', '1000원'], ans: '1000원' },
  explore() {
    let n = 0;
    const el = h(`<div style="width:100%;max-width:560px;display:flex;flex-direction:column;align-items:center;gap:10px"><div class="m221-c" style="display:grid;grid-template-columns:repeat(5,44px);gap:6px;justify-content:center;min-height:88px;align-content:start"></div><button class="bigbtn alt" style="font-size:20px">🪙 100원 넣기</button><div class="m221-l" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:18px"></div></div>`);
    const b = $('button', el);
    b.onclick = () => {
      if (n >= 10) return; n++; SFX.pop();
      $('.m221-c', el).innerHTML = m221_won(100).repeat(n);
      $('.m221-l', el).appendChild(h(`<span style="background:#fff;border-radius:10px;padding:4px 10px">${n}개 → ${n < 10 ? n * 100 + '원' : '❓'}</span>`));
      if (n >= 10) { b.disabled = true; b.style.opacity = .5; }
    };
    return {
      prompt: '동전을 하나씩 <b>10개</b> 넣어 봐요. 100원이 10개면 얼마일까?', visual: el, kind: 'choice', choices: [1000, 910, 110, 990], answer: 1000, label: o => o + '원',
      check: v => n === 10 && String(v) === '1000',
      hints: ['동전을 넣을 때마다 얼마씩 커지는지 봐요.', '아래에 쌓인 기록을 차례로 읽어 봐요. 100, 200, 300…', '9개일 때보다 100원이 더 많아요. 백의 자리가 꽉 차면 어떻게 될까?'],
      wrong: v => n < 10 ? '아직 동전이 10개가 아니에요. 더 넣어 봐요!' : v == 910 ? '마지막에 10원을 넣었나요? 이 동전은 100원짜리예요.' : null,
      onRight: () => { $('.m221-l', el).lastChild.textContent = '10개 → 1000원 (천 원)'; },
    };
  },
  explain: { q: '3333에서 맨 앞의 3과 맨 뒤의 3은 같은 값일까요?', c: [
    { t: '달라요. 자리가 다르면 값도 달라요', ok: true, fb: '맞아요! 맨 앞의 3은 3000, 맨 뒤의 3은 3을 나타내요.' },
    { t: '같아요. 똑같은 숫자 3이니까요', ok: false, fb: '모양은 같아요! 그런데 천 원짜리 3장과 1원짜리 3개는 같을까?' },
    { t: '맨 뒤의 3이 더 커요', ok: false, fb: '맨 뒤는 일의 자리예요. 천의 자리와 견주어 봐요!' }] },
  gen(lv, i) {
    const t = i % 6;
    if (t === 0) {
      const ds = [rand(1, 4), rand(1, 6), rand(1, 6), rand(1, 6)]; if (ds[1] === ds[2]) ds[2] = ds[2] % 6 + 1; const n = m221_num(ds);
      return { prompt: '수 모형이 나타내는 수는?', visual: m221_model(ds), kind: 'choice', choices: m221_opts(n, [m221_num([ds[0], ds[2], ds[1], ds[3]]), m221_num([ds[3], ds[1], ds[2], ds[0]]), n + 100]), answer: n,
        hints: ['칸마다 모형이 몇 개인지 하나씩 세어 봐요.', '천 모형의 개수가 맨 앞 숫자가 돼요.', '천, 백, 십, 일 차례로 센 개수를 나란히 써 봐요.'],
        wrong: v => v == m221_num([ds[0], ds[2], ds[1], ds[3]]) && ds[1] !== ds[2] ? '백 모형과 십 모형을 바꾸어 센 것 같아요!' : null };
    }
    if (t === 1) {
      const z = pick([0, 1, 2]), ds = m221_ds(z), n = m221_num(ds), r = [ds[0], ds[2], ds[1], ds[3]], s = [ds[0], ds[1], ds[3], ds[2]], q = [ds[3], ds[1], ds[2], ds[0]];
      return { prompt: `🎫 내 번호표의 수예요. 어떻게 읽을까?<br><span class="mbig">${n}</span>`, say: '번호표의 수를 어떻게 읽을까?', kind: 'choice', choices: [n, ...[r, s, q].map(m221_num)].filter(x => x >= 1000).map(m221_ko), answer: m221_ko(n),
        hints: [v => { v.innerHTML = m221_place(ds); return '자리마다 숫자를 나누어 놓아 봤어요.'; }, '천의 자리부터 차례로 읽어요.', '숫자가 0인 자리는 읽지 않아요. 1인 자리는 "일백"이 아니라 "백"처럼 읽어요.'] };
    }
    if (t === 2) {
      const ds = m221_ds(0), k = rand(0, 3), d = ds[k];
      return { prompt: '밑줄 친 숫자가 나타내는 값은?', visual: `<div class="mbig" style="letter-spacing:4px">${ds.map((x, j) => j === k ? `<span style="color:#dc2626;border-bottom:5px solid #dc2626">${x}</span>` : x).join('')}</div>`, kind: 'choice', choices: [d, d * 10, d * 100, d * 1000], answer: d * [1000, 100, 10, 1][k],
        hints: ['밑줄 친 숫자가 뒤에서 몇 번째에 있나요?', '뒤에서부터 일, 십, 백, 천의 자리예요.', '그 자리의 모형이 몇 개 있는 것인지 떠올려 봐요.'],
        wrong: v => v == d ? '숫자만 읽었어요! 이 숫자가 있는 자리를 봐요.' : null };
    }
    if (t === 3) {
      const st = pick([1000, 100, 10]), a = st === 1000 ? rand(1, 4) * 1000 + rand(1, 9) * 100 + rand(0, 9) * 10 : st === 100 ? rand(1, 8) * 1000 + rand(1, 8) * 100 + rand(1, 9) * 10 : rand(1, 8) * 1000 + rand(1, 9) * 100 + rand(1, 8) * 10 + rand(1, 9);
      const seq = [0, 1, 2, 3].map(k => a + st * k), ans = a + st * 4;
      return { prompt: '🐸 개구리가 똑같이 뛰어 세고 있어요. 다음 수는?', visual: `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-size:22px">${seq.map(x => `<span style="background:#dcfce7;border-radius:12px;padding:8px 10px">${x}</span>`).join('➜')}➜<span style="background:#fef9c3;border-radius:12px;padding:8px 14px">❓</span></div>`, kind: 'choice', choices: m221_opts(ans, [1000, 100, 10, 1].filter(x => x !== st).map(x => seq[3] + x)), answer: ans,
        hints: ['옆의 수와 견주어 어느 자리 숫자가 바뀌는지 봐요.', '바뀌는 자리의 숫자가 얼마씩 커지고 있나요?', '마지막 수에서 똑같이 한 번 더 뛰어요. 9 다음에는 앞자리가 커져요!'] };
    }
    if (t === 4) {
      const ds = m221_ds(0), e = ds.slice(), k = rand(1, 2); e[k] = ds[k] === 9 ? 8 : ds[k] + 1; e[3] = ds[k] === 9 ? 9 : 1; if (ds[k] !== 9 && ds[3] === 1) ds[3] = 9;
      const a = m221_num(ds), b = m221_num(e), [x, y] = shuffle([a, b]);
      return { prompt: `👟 어제는 <b>${x}</b>걸음, 오늘은 <b>${y}</b>걸음 걸었어요. 언제 더 많이 걸었을까?`, kind: 'choice', choices: ['어제', '오늘'], answer: x > y ? '어제' : '오늘',
        hints: [v => { v.innerHTML = `<div style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%">${m221_place(String(x).split(''))}${m221_place(String(y).split(''))}</div>`; return '두 수를 자리에 맞추어 놓아 봤어요. 위가 어제예요.'; }, '천의 자리부터 차례로 견주어 봐요.', '숫자가 처음으로 달라지는 자리를 찾아봐요. 거기서 정해져요!'] };
    }
    const c = [rand(1, 4), rand(1, 5), rand(1, 5), 0]; if (c[1] === c[2]) c[2] = c[2] % 5 + 1; const n = m221_num(c);
    return { prompt: '🏪 문구점에서 이만큼 돈을 냈어요. 모두 얼마일까?', visual: `<div style="display:flex;flex-direction:column;gap:8px;align-items:center;background:#fff;border-radius:16px;padding:10px;width:100%;max-width:420px">${[[1000, 1], [100, 0], [10, 0]].map(([v, b], k) => `<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center">${m221_won(v, b).repeat(c[k])}</div>`).join('')}</div>`, kind: 'choice', choices: m221_opts(n, [m221_num([c[0], c[2], c[1], 0]), m221_num([c[0], c[1], 0, c[2]]), n + 100]), answer: n, label: o => o + '원',
      hints: ['천 원짜리부터 종류별로 세어 봐요.', '100원짜리는 백의 자리, 10원짜리는 십의 자리예요.', '1원짜리는 없어요. 일의 자리에는 무엇을 쓸까?'],
      wrong: v => v == m221_num([c[0], c[1], 0, c[2]]) ? '10원짜리를 1원짜리처럼 셌어요!' : null };
  },
  boss(k) {
    if (k === 0) {
      const p = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), s = p.slice().sort((a, b) => b - a), n = m221_num(s);
      return { prompt: '🃏 카드 4장을 한 번씩만 써서 <b>가장 큰</b> 네 자리 수를 만들면?', visual: `<div style="display:flex;gap:8px;justify-content:center">${p.map(x => `<span style="background:#fff;border:3px solid #818cf8;border-radius:12px;padding:10px 16px;font-size:30px">${x}</span>`).join('')}</div>`, kind: 'choice', choices: [n, m221_num([s[0], s[2], s[1], s[3]]), m221_num([s[1], s[0], s[2], s[3]]), m221_num(s.slice().reverse())], answer: n,
        hints: ['어느 자리의 숫자가 커야 수가 가장 커질까?', '천의 자리에 어떤 카드를 놓을지 먼저 정해요.', '남은 카드로 백, 십, 일의 자리도 같은 생각으로 정해요.'],
        wrong: v => v == m221_num(s.slice().reverse()) ? '그건 가장 작은 수예요! 거꾸로 생각해 봐요.' : null };
    }
    const h0 = rand(3, 7), d = rand(2, 8);
    return { prompt: `🤔 얼룩에 가려진 숫자는 무엇일까?<br><b>${d}🟣52 는 ${d}${h0}52 보다 작아요</b>`, say: '얼룩에 가려진 숫자는 무엇일까?', kind: 'choice', choices: [h0 - 1, h0, h0 + 1, h0 + 2], answer: h0 - 1,
      hints: ['천의 자리, 십의 자리, 일의 자리는 두 수가 똑같아요.', '그러면 백의 자리만 견주면 돼요.', '보기를 하나씩 넣어 보고, 정말 더 작은지 확인해요.'],
      wrong: v => v == h0 ? '그러면 두 수가 똑같아져요! 더 작아야 해요.' : '넣어 보니 더 커졌어요!' };
  },
});

/* ---------- m222 도구 ---------- */
const m222_grp = (a, b, e) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:560px">${`<div style="display:grid;grid-template-columns:repeat(${a <= 4 ? 2 : 3},1.25em);justify-content:center;align-content:center;background:#fff;border:3px solid #fcd34d;border-radius:18px;padding:6px;font-size:22px;line-height:1.25">${`<span>${e}</span>`.repeat(a)}</div>`.repeat(b)}</div>`;
const m222_dots = (a, b) => `<svg viewBox="0 0 ${a * 24 + 8} ${b * 24 + 8}" style="width:100%;max-width:${a * 28 + 8}px;background:#fff;border-radius:12px">${Array.from({ length: a * b }, (_, k) => `<circle cx="${16 + k % a * 24}" cy="${16 + Math.floor(k / a) * 24}" r="9" fill="${Math.floor(k / a) % 2 ? '#60a5fa' : '#f472b6'}"/>`).join('')}</svg>`;
const m222_wr = (a, b) => v => +v === a + b ? '두 수를 더했어요! 같은 수가 몇 번 있는지 생각해요.' : +v === a * (b + 1) ? `${a}씩 한 번 더 셌어요!` : +v === a * (b - 1) ? `${a}씩 한 번 덜 셌어요!` : null;
const m222_hints = (a, b) => [v => { v.innerHTML = m222_dots(a, b); return `한 줄에 ${a}개씩 ${b}줄로 놓아 봤어요.`; }, `${a}씩 뛰어 세어 봐요. ${a}, ${a * 2}, …`, b > 2 ? `${a} × ${b - 1}에서 ${a}만큼 더 커져요. ${a}단을 처음부터 외워 볼까?` : `${a}단을 처음부터 외워 볼까?`];

// 2-2-2 곱셈구구
addUnit({
  id: 'm222', g: 2, s: 2, name: '곱셈구구', icon: '✖️',
  concept: '곱셈구구는 같은 수를 여러 번 더한 것을 빠르게 아는 방법이에요. 3단은 3씩, 7단은 7씩 커져요. 어떤 수에 1을 곱하면 그대로, 0을 곱하면 0이에요.',
  hook: { e: '🍡🍡🍡', t: '경단 가게에 손님이 몰려왔어요! 꼬치 하나에 경단이 3개씩. 하나, 둘, 셋… 일일이 세다가는 밤이 되겠어요. 더 빨리 아는 방법이 있을까?', who: '🐰' },
  predict: { q: '경단이 3개씩 꽂힌 꼬치가 <b>6개</b>! 경단은 모두 몇 개일까?', c: ['9개', '18개', '36개'], ans: '18개' },
  explore() {
    let n = 0;
    const el = h(`<div style="width:100%;max-width:560px;display:flex;flex-direction:column;align-items:center;gap:10px"><div class="m222-s" style="font-size:44px;line-height:1.2;min-height:54px;text-align:center">&nbsp;</div><button class="bigbtn alt" style="font-size:20px">🍡 한 꼬치 더</button><div class="m222-l" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;font-size:20px;width:100%;max-width:340px;text-align:center"></div></div>`);
    const b = $('button', el);
    b.onclick = () => {
      if (n >= 6) return; n++; SFX.pop(); $('.m222-s', el).textContent = '🍡'.repeat(n);
      $('.m222-l', el).appendChild(h(`<span style="background:#fff;border-radius:10px;padding:5px 4px">3 × ${n} = ${n < 6 ? n * 3 : '❓'}</span>`));
      if (n >= 6) { b.disabled = true; b.style.opacity = .5; }
    };
    return {
      prompt: '꼬치를 하나씩 <b>6개</b> 놓아 봐요. 경단은 모두 몇 개일까?', visual: el, kind: 'num', answer: 18, check: v => n === 6 && +v === 18,
      hints: ['꼬치를 하나 놓을 때마다 경단이 몇 개씩 늘어나는지 봐요.', '쌓인 기록을 차례로 읽어 봐요. 똑같은 만큼 커지고 있어요!', '꼬치 5개일 때보다 한 꼬치만큼 더 많아요.'],
      wrong: v => n < 6 ? '아직 꼬치가 6개가 아니에요. 더 놓아 봐요!' : +v === 9 ? '3과 6을 더했어요! 3개씩 6번이에요.' : null,
      onRight: () => { $('.m222-l', el).lastChild.textContent = '3 × 6 = 18'; },
    };
  },
  explain: { q: '3 × 6을 알면 3 × 7은 어떻게 알 수 있을까요?', c: [
    { t: '3만큼 더 커져요', ok: true, fb: '맞아요! 한 꼬치가 늘면 경단 3개가 더 늘어요.' },
    { t: '1만큼 더 커져요', ok: false, fb: '꼬치는 1개 늘지만, 경단은 몇 개가 늘어날까?' },
    { t: '7만큼 더 커져요', ok: false, fb: '꼬치 하나에 경단이 몇 개 꽂혀 있었나요?' }] },
  gen(lv, i) {
    const t = i % 6;
    if (t === 0) { const [a, e, w] = pick([[2, '🍒', '접시'], [5, '🍓', '접시'], [3, '🍪', '봉지'], [4, '🥚', '바구니']]), b = rand(3, 6); return { prompt: `${e} 한 ${w}에 ${a}개씩, ${b}${w}예요. 모두 몇 개일까?`, visual: m222_grp(a, b, e), kind: 'num', answer: a * b, hints: ['하나씩 세지 않고 묶음으로 세어 볼까?', `${a}씩 뛰어 세어 봐요. ${a}, ${a * 2}, …`, '손가락으로 묶음을 하나씩 짚으며 뛰어 세어요.'], wrong: m222_wr(a, b) }; }
    if (t === 1) { const a = rand(2, 6); let b = rand(3, 5); if (a === b) b++; return { prompt: '그림에 알맞은 곱셈식은?', visual: m222_grp(a, b, pick(['🍎', '🍩', '⭐', '🐥'])), kind: 'choice', choices: [`${a} × ${b}`, `${a} ＋ ${b}`, `${a} × ${b + 1}`, `${b} × ${b}`], answer: `${a} × ${b}`, hints: ['한 묶음에 몇 개씩 들어 있나요?', '그런 묶음이 몇 개 있나요?', '(한 묶음의 수) × (묶음의 수)로 써 봐요.'], wrong: v => v.includes('＋') ? '그건 두 수를 한 번만 더한 거예요! 묶음을 다시 봐요.' : v === `${a} × ${b + 1}` ? '묶음의 수를 다시 세어 봐요.' : null }; }
    if (t === 2) { const a = pick([3, 4, 6]), b = rand(3, 8); return { prompt: `🔍 □에 알맞은 수는?<br><span class="mbig">${a} × □ = ${a * b}</span>`, say: '빈칸에 알맞은 수는?', kind: 'num', answer: b, hints: [`${a}씩 몇 번 뛰면 ${a * b}에 닿을까?`, `${a}단을 처음부터 외우면서 손가락을 하나씩 펴 봐요.`, `${a * b}에 닿았을 때 펴진 손가락의 수를 세어요.`], wrong: v => +v === a * b - a && +v !== b ? '빼기를 했어요! 몇 번 곱해야 하는지 찾아봐요.' : +v === a * b ? '그건 곱한 결과예요. 몇 번인지 찾아봐요.' : null }; }
    if (t === 3) { const n = rand(3, 9), z = Math.random() < .5; return { prompt: z ? `🎯 <b>0점</b> 칸에 화살을 ${n}개 맞혔어요. 몇 점일까?` : `🐘 코끼리 한 마리에 코가 <b>1개</b>씩! 코끼리 ${n}마리의 코는 몇 개일까?`, visual: `<div class="mbig">${z ? 0 : 1} × ${n}</div>`, kind: 'num', answer: z ? 0 : n, hints: z ? ['화살 하나를 맞힐 때마다 몇 점을 얻나요?', '아무것도 얻지 못한 것을 여러 번 더하면 어떻게 될까?'] : ['코끼리 두 마리면 코는 몇 개일까? 세 마리면?', '코끼리 수와 코의 수를 견주어 봐요.'], wrong: v => z && +v === n ? '화살의 수예요! 점수를 생각해 봐요.' : !z && +v === n + 1 ? '더하기를 했어요! 1개씩 여러 번이에요.' : null }; }
    if (t === 4) {
      const r = rand(4, 7), c = rand(3, 7), R = [r, r + 1, r + 2], C = [c, c + 1, c + 2], x = rand(0, 2), y = rand(0, 2), a = R[x], b = C[y], td = 'border:2px solid #cbd5e1;padding:10px 4px;text-align:center;';
      return { prompt: '🗺️ 곱셈표의 한 조각이에요. ❓에 들어갈 수는?', visual: `<table style="border-collapse:collapse;font-size:23px;width:100%;max-width:340px;table-layout:fixed;background:#fff"><tr><th style="${td}background:#e0e7ff">×</th>${C.map(q => `<th style="${td}background:#e0e7ff">${q}</th>`).join('')}</tr>${R.map((p, j) => `<tr><th style="${td}background:#e0e7ff">${p}</th>${C.map((q, k) => `<td style="${td}${j === x && k === y ? 'background:#fef9c3' : ''}">${j === x && k === y ? '❓' : p * q}</td>`).join('')}</tr>`).join('')}</table>`, kind: 'num', answer: a * b,
        hints: ['❓가 있는 줄의 맨 왼쪽 수와 맨 위의 수를 찾아봐요.', '그 두 수를 곱하면 돼요.', `같은 줄의 옆 칸과는 ${a}만큼 차이가 나요.`], wrong: m222_wr(a, b) };
    }
    const [a, f] = pick([[8, b => `🐙 문어 한 마리의 다리는 8개예요. 문어 ${b}마리의 다리는 모두 몇 개일까?`], [6, b => `🐞 무당벌레 한 마리의 다리는 6개예요. ${b}마리의 다리는 모두 몇 개일까?`], [7, b => `📅 일주일은 7일이에요. ${b}주일은 며칠일까?`], [9, b => `⚾ 야구 한 팀은 9명이에요. ${b}팀이 모이면 모두 몇 명일까?`]]), b = rand(3, 8);
    return { prompt: f(b), kind: 'num', answer: a * b, hints: m222_hints(a, b), wrong: m222_wr(a, b) };
  },
  boss(k) {
    if (k === 0) { const q = pick([[2, 6, '3 × 4', ['2 × 8', '3 × 5', '4 × 4']], [3, 6, '2 × 9', ['3 × 5', '4 × 4', '2 × 8']], [4, 6, '3 × 8', ['5 × 5', '4 × 7', '3 × 7']]]); return { prompt: `🍫 초콜릿을 <b>${q[0]}개씩 ${q[1]}줄</b>로 놓았어요. 남거나 모자라지 않게 다시 놓을 수 있는 것은?`, visual: m222_dots(q[0], q[1]), kind: 'choice', choices: [q[2], ...q[3]], answer: q[2], hints: ['초콜릿의 전체 개수는 바뀌지 않아요.', '먼저 전체가 몇 개인지 곱셈으로 알아봐요.', '보기를 하나씩 곱해 보고 전체 개수와 견주어요.'] }; }
    return { prompt: '🤔 7 × 7 = 49는 외웠는데 다음 것이 생각나지 않아요. <b>7 × 8</b>은 얼마일까?', kind: 'num', answer: 56, hints: ['7씩 7번 뛴 곳까지는 알고 있어요.', '7씩 8번이면 몇 번 더 뛰어야 할까?', '49에서 한 번 더 뛰어 봐요. 얼마만큼 뛰어야 하지?'], wrong: v => +v === 50 ? '1만 더했어요! 한 번에 몇씩 뛰나요?' : +v === 57 ? '8만큼 더했어요! 7단은 몇씩 커질까?' : null };
  },
});

/* ---------- m223 도구 ---------- */
const m223_t = c => { const m = Math.floor(c / 100), r = c % 100; return (m ? m + ' m' : '') + (m && r ? ' ' : '') + (r || !m ? r + ' cm' : ''); };
// 길이에 꼭 맞는 띠 그림 (rows: [[ [cm,색], … ], …]), 1 m 마다 점선
const m223_bars = (rows, names) => { const mx = Math.max(...rows.map(r => r.reduce((s, x) => s + x[0], 0))), M = Math.ceil(mx / 100), k = 320 / (M * 100), H = rows.length * 62 + 6; return `<svg viewBox="0 0 340 ${H}" style="width:100%;max-width:560px;background:#fff;border-radius:14px">${Array.from({ length: M + 1 }, (_, j) => `<path d="M${10 + j * 100 * k} 2V${H - 2}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 4"/>`).join('')}${rows.map((r, j) => { let x = 10; return `<text x="12" y="${22 + j * 62}" font-size="18" fill="#334155">${names[j]}</text>` + r.map(([c, col]) => { const s = `<rect x="${x}" y="${30 + j * 62}" width="${c * k}" height="24" fill="${col}" stroke="#334155" stroke-width="1.5"/>`; x += c * k; return s; }).join(''); }).join('')}</svg>`; };
// 줄자 100~150 cm 부분 (1 cm = 6칸, 눈금은 실제 값과 같음)
const m223_tape = end => { const X = c => 20 + (c - 100) * 6; return `<svg viewBox="0 0 340 118" style="width:100%;max-width:600px;background:#fff;border-radius:14px"><path d="M0 14H${X(end)}V40H0Z" fill="#f472b6"/><path d="M0 14H${X(end)}V40H0" fill="none" stroke="#9d174d" stroke-width="2"/><path d="M${X(end)} 40V50" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/><rect x="0" y="50" width="340" height="60" fill="#fde047"/><path d="M0 50H340M0 110H340" stroke="#a16207" stroke-width="2"/>${Array.from({ length: 54 }, (_, j) => 98 + j).filter(c => X(c) <= 338).map(c => `<path d="M${X(c)} 50v${c % 10 === 0 ? 24 : c % 5 === 0 ? 17 : 10}" stroke="#422006" stroke-width="${c % 10 ? 1 : 2}"/>`).join('')}${[100, 110, 120, 130, 140, 150].map(c => `<text x="${X(c)}" y="97" text-anchor="middle" font-size="19" fill="#422006">${c}</text>`).join('')}</svg>`; };

// 2-2-3 길이 재기
addUnit({
  id: 'm223', g: 2, s: 2, name: '길이 재기', icon: '📏',
  concept: '100 cm를 1 m라고 해요. 1 m보다 긴 길이는 몇 m 몇 cm로 나타내요. 길이를 더하거나 뺄 때는 m는 m끼리, cm는 cm끼리 계산해요.',
  hook: { e: '🐘📏😵', t: '코끼리의 키를 짧은 자로 재려니까 자를 옮기고, 또 옮기고… 너무 힘들어요! 긴 길이를 편하게 나타내는 방법이 없을까?', who: '🐭' },
  predict: { q: '1 m는 어린이가 두 팔을 벌린 길이와 비슷해요. 10 cm 막대를 몇 개 이으면 <b>1 m</b>가 될까?', c: ['5개', '10개', '20개'], ans: '10개' },
  explore() {
    let n = 0;
    const el = h(`<div style="width:100%;max-width:600px;display:flex;flex-direction:column;align-items:center;gap:10px"><svg viewBox="0 0 340 92" style="width:100%;background:#fff;border-radius:14px"><text x="8" y="22" font-size="18" fill="#334155">1 m 끈</text><rect x="8" y="30" width="270" height="14" rx="2" fill="#fb923c" stroke="#9a3412" stroke-width="1.5"/><path d="M278 26V88" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/><g class="m223-g"></g></svg><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center"><button class="bigbtn alt" data-d="1" style="font-size:19px;padding:12px 18px">➕ 10 cm 막대</button><button class="bigbtn alt" data-d="-1" style="font-size:19px;padding:12px 18px">↩ 하나 빼기</button></div><div class="m223-l" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;font-size:18px"></div></div>`);
    const draw = () => {
      $('.m223-g', el).innerHTML = Array.from({ length: n }, (_, k) => `<rect x="${8 + k * 27}" y="56" width="27" height="22" fill="${k % 2 ? '#93c5fd' : '#3b82f6'}" stroke="#1e3a8a" stroke-width="1.5"/>`).join('');
      $('.m223-l', el).innerHTML = Array.from({ length: n }, (_, k) => `<span style="background:#fff;border-radius:10px;padding:4px 9px">${k + 1}개 → ${(k + 1) * 10} cm</span>`).join('');
    };
    $$('button', el).forEach(b => b.onclick = () => { const m = n + +b.dataset.d; if (m < 0 || m > 12) return; n = m; SFX.pop(); draw(); });
    return {
      prompt: '10 cm 막대를 이어서 <b>1 m 끈과 똑같은 길이</b>를 만들어 봐요!', visual: el, kind: 'check', check: () => n === 10,
      hints: ['막대를 하나씩 이으면서 끈의 끝과 견주어 봐요.', '빨간 점선이 끈의 끝이에요.', '막대의 끝이 점선에 꼭 맞을 때까지 잇거나 빼 봐요.'],
      wrong: () => n < 10 ? '아직 끈보다 짧아요!' : '끈보다 길어졌어요! 하나씩 빼 볼까?',
      onRight: () => { $('.m223-l', el).appendChild(h('<span style="background:#dcfce7;border-radius:10px;padding:4px 12px">⭐ 100 cm = 1 m</span>')); },
    };
  },
  explain: { q: '교실의 긴 쪽 길이를 잴 때 m를 쓰면 무엇이 좋을까요?', c: [
    { t: '긴 길이를 작은 수로 간단히 나타내요', ok: true, fb: '맞아요! 800 cm보다 8 m가 훨씬 간단해요.' },
    { t: '교실이 더 길어져요', ok: false, fb: '단위를 바꾸어도 진짜 길이는 그대로예요!' },
    { t: 'm로는 짧은 것만 잴 수 있어요', ok: false, fb: '1 m는 1 cm보다 길까, 짧을까? 막대를 이은 것을 떠올려 봐요.' }] },
  gen(lv, i) {
    const t = i % 6;
    if (t === 0) { const m = rand(1, 5), c = rand(2, 9) * 10 + rand(0, 9), n = m * 100 + c; return { prompt: `🎀 리본의 길이는 <b>${m} m ${c} cm</b>예요. 모두 몇 cm일까?`, say: `리본의 길이는 ${m}미터 ${c}센티미터예요. 모두 몇 센티미터일까?`, kind: 'num', answer: n, hints: ['1 m는 몇 cm였나요? 막대를 이은 것을 떠올려 봐요.', `${m} m는 100 cm가 몇 번 있는 길이일까?`, `m를 cm로 바꾼 다음, 남은 ${c} cm를 더해요.`], wrong: v => +v === m + c ? '단위가 다른 수를 그냥 더했어요! m를 먼저 cm로 바꿔요.' : +v === m * 10 + c ? '1 m를 10 cm로 생각한 것 같아요!' : null }; }
    if (t === 1) { const a = rand(1, 8), r = rand(1, 9) * 10, ok = `${a} m ${r} cm`; return { prompt: `🪢 줄의 길이를 재었더니 <b>${a * 100 + r} cm</b>! 몇 m 몇 cm일까?`, kind: 'choice', choices: [ok, `${a} m ${r / 10} cm`, `${a * 10} m ${r} cm`, `${a + 1} m ${r} cm`], answer: ok, hints: ['100 cm가 모이면 1 m가 돼요.', '100 cm가 몇 번 들어 있는지 찾아봐요.', '100 cm씩 묶고 남은 것이 cm예요.'], wrong: v => v === `${a} m ${r / 10} cm` ? '남은 cm를 다시 읽어 봐요. 십의 자리와 일의 자리가 모두 있어요!' : null }; }
    if (t === 2) { const e = pick([115, 120, 125, 130, 135, 140, 145]), r = e - 100; return { prompt: '📏 리본의 한쪽 끝을 줄자의 0에 맞추고, 다른 쪽 끝을 보았어요. 리본의 길이는?', visual: m223_tape(e), kind: 'choice', choices: [e, e + 10, e - 10, 200 + r].map(m223_t), answer: m223_t(e), hints: ['빨간 점선이 닿은 눈금을 찾아봐요.', '작은 눈금 한 칸은 1 cm, 큰 눈금 사이는 10 cm예요.', '눈금의 수에서 100 cm를 1 m로 바꾸어 읽어요.'], wrong: v => v === m223_t(200 + r) ? '100 cm가 몇 번 있나요?' : '눈금을 한 칸씩 다시 짚어 봐요.' }; }
    if (t === 3) { const a = rand(1, 3) * 100 + rand(1, 4) * 10, b = rand(1, 3) * 100 + rand(2, 5) * 10 + (lv > 1 ? 5 : 0), s = a + b; return { prompt: `🚂 <b>${m223_t(a)}</b> 기찻길에 <b>${m223_t(b)}</b> 기찻길을 이었어요. 모두 얼마나 길까?`, visual: m223_bars([[[a, '#60a5fa'], [b, '#f9a8d4']]], ['이은 기찻길']), kind: 'choice', choices: [s, s + 100, s + 10, s - 100].map(m223_t), answer: m223_t(s), hints: ['m는 m끼리, cm는 cm끼리 더해요.', `cm끼리 먼저: ${a % 100} ＋ ${b % 100}`, `이제 m끼리: ${Math.floor(a / 100)} ＋ ${Math.floor(b / 100)}`] }; }
    if (t === 4) { const d = rand(2, 3) * 100 + rand(1, 4) * 10, b = 100 + rand(3, 5) * 10, a = b + d; return { prompt: `🦒 기린의 키는 <b>${m223_t(a)}</b>, 🐴 말의 키는 <b>${m223_t(b)}</b>예요. 기린은 말보다 얼마나 더 클까?`, visual: m223_bars([[[a, '#fcd34d']], [[b, '#c4a484']]], ['기린', '말']), kind: 'choice', choices: [d, a + b, d + 10, d + 100].map(m223_t), answer: m223_t(d), hints: ['두 띠의 길이가 얼마나 차이 나는지 봐요.', 'm는 m끼리, cm는 cm끼리 빼요.', `cm끼리 먼저: ${a % 100} － ${b % 100}`], wrong: v => v === m223_t(a + b) ? '두 키를 더했어요! 얼마나 "더" 큰지 찾아봐요.' : null }; }
    const q = pick([['🚌 버스의 긴 쪽 길이', '약 10 m', ['약 10 cm', '약 1 m', '약 100 m']], ['✏️ 새 연필의 길이', '약 18 cm', ['약 2 cm', '약 1 m', '약 18 m']], ['🚪 교실 문의 높이', '약 2 m', ['약 20 cm', '약 2 cm', '약 20 m']], ['🥄 숟가락의 길이', '약 20 cm', ['약 2 cm', '약 2 m', '약 20 m']]]);
    return { prompt: `${q[0]}는 얼마쯤일까? 어림해 봐요.`, kind: 'choice', choices: [q[1], ...q[2]], answer: q[1], hints: ['두 팔을 벌리면 1 m쯤이에요. 그것보다 길까, 짧을까?', '손가락 한 마디쯤은 1 cm, 손 한 뼘은 10 cm보다 조금 길어요.', '보기의 길이를 팔이나 손으로 만들어 보고 견주어요.'] };
  },
  boss(k) {
    if (k === 0) { const n = rand(3, 5), r = pick([20, 30, 40]); return { prompt: `🧵 길이가 1 m인 막대로 카펫을 재었어요. 막대로 <b>${n}번</b> 재고 <b>${r} cm</b>가 남았어요. 카펫의 길이는?`, visual: m223_bars([[...Array.from({ length: n }, (_, j) => [100, j % 2 ? '#86efac' : '#4ade80']), [r, '#fde047']]], ['카펫']), kind: 'choice', choices: [n * 100 + r, n * 100 + r / 10, (n + 1) * 100 + r, n * 10 + r].map(m223_t), answer: m223_t(n * 100 + r), hints: ['막대 하나의 길이가 얼마였나요?', '1 m를 여러 번 이으면 몇 m가 될까?', '막대로 잰 길이에 남은 길이를 더해요.'] }; }
    const m = rand(2, 4), c = pick([50, 60, 70]); const o = [`${m * 100 + c} cm`, `${m} m 5 cm`, `${m} m ${c - 5} cm`];
    return { prompt: '🐍 가장 <b>긴</b> 뱀은 누구일까?', kind: 'choice', choices: o, answer: o[0], label: x => `🐍 ${x}`, hints: ['단위가 서로 달라서 견주기 어려워요. 똑같게 바꾸어 볼까?', '모두 cm로 바꾸거나, 모두 몇 m 몇 cm로 바꿔요.', 'm가 같으면 cm를 견주어 봐요. 5 cm와 50 cm는 달라요!'] };
  },
});

/* ===== 2-2-4 시각과 시간 ===== */
// 시계 SVG. o.mins: 바깥에 보여 줄 분 숫자들(비계), o.w: 최대 폭
function m224_clk(hh, m, o = {}) {
  const P = (a, r) => [(Math.sin(a * Math.PI / 180) * r).toFixed(2), (-Math.cos(a * Math.PI / 180) * r).toFixed(2)];
  let s = '';
  for (let k = 0; k < 60; k++) { const a = P(k * 6, k % 5 ? 90 : 85), b = P(k * 6, 96); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${k % 5 ? '#94a3b8' : '#334155'}" stroke-width="${k % 5 ? 1.6 : 3}"/>`; }
  let nums = ''; // 숫자는 바늘 위에 흰 테두리로 그려서 바늘에 가려지지 않게
  for (let k = 1; k <= 12; k++) { const p = P(k * 30, 70); nums += `<text x="${p[0]}" y="${p[1]}" dy="8" text-anchor="middle" font-size="23" fill="#334155" stroke="#fff" stroke-width="6" stroke-linejoin="round" paint-order="stroke">${k}</text>`; }
  (o.mins || []).forEach(v => { const p = P(v * 6, 119); s += `<text x="${p[0]}" y="${p[1]}" dy="7" text-anchor="middle" font-size="20" fill="#2563eb">${v}</text>`; });
  return `<svg class="m224c" viewBox="${o.mins ? '-136 -136 272 272' : '-106 -106 212 212'}" style="width:100%;max-width:${o.w || 270}px;display:block"><circle r="100" fill="#fff" stroke="#6366f1" stroke-width="7"/>${s}<g class="m224h" transform="rotate(${(hh % 12) * 30 + m / 2})"><path d="M-5 10L-5 -38L0 -50L5 -38L5 10Z" fill="#ef4444"/></g><g class="m224m" transform="rotate(${m * 6})"><path d="M-3.2 14L-3.2 -72L0 -84L3.2 -72L3.2 14Z" fill="#1e3a8a"/></g><circle r="7" fill="#1e3a8a"/>${nums}</svg>`;
}
const m224_T = (hh, m) => `${hh}시${m ? ` ${m}분` : ''}`;
const m224_two = (a, b, la, lb) => `<div style="display:flex;gap:6px;justify-content:center;width:100%;max-width:520px">${[[a, la], [b, lb]].map(([t, l]) => `<div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center"><div style="font-size:20px">${l}</div>${m224_clk(t[0], t[1], { w: 230 })}</div>`).join('')}</div>`;
const m224_add = (hh, m, d) => { const t = ((hh % 12) * 60 + m + d + 1440) % 720; return [Math.floor(t / 60) || 12, t % 60]; };
// 바늘을 움직이는 시계
function m224_edit(hh, m, steps) {
  let t = (hh % 12) * 60 + m;
  const el = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="width:100%;display:flex;justify-content:center">${m224_clk(hh, m)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%;max-width:340px">${steps.map(s => { const n = s === 60 ? '1시간' : s + '분'; return `<button class="bigbtn alt" data-d="${-s}" style="font-size:19px;padding:12px 6px;min-height:50px">◀ ${n}</button><button class="bigbtn alt" data-d="${s}" style="font-size:19px;padding:12px 6px;min-height:50px">${n} ▶</button>`; }).join('')}</div></div>`);
  $$('button', el).forEach(b => b.onclick = () => { t = (t + +b.dataset.d + 720) % 720; SFX.tap(); $('.m224h', el).setAttribute('transform', `rotate(${t / 2})`); $('.m224m', el).setAttribute('transform', `rotate(${(t % 60) * 6})`); });
  return { el, get h() { return Math.floor(t / 60) || 12; }, get m() { return t % 60; } };
}
// 달력 SVG. first: 1일의 요일(0=일), days: 날수, mark: 표시할 날
function m224_cal(first, days, mark) {
  const W = 46, rows = Math.ceil((first + days) / 7); let s = '';
  ['일', '월', '화', '수', '목', '금', '토'].forEach((d, k) => { s += `<text x="${k * W + W / 2 + 4}" y="28" text-anchor="middle" font-size="21" fill="${k === 0 ? '#dc2626' : k === 6 ? '#2563eb' : '#334155'}">${d}</text>`; });
  for (let n = 1; n <= days; n++) { const c = (first + n - 1) % 7, r = Math.floor((first + n - 1) / 7), x = c * W + W / 2 + 4, y = 58 + r * 38; if (n === mark) s += `<circle cx="${x}" cy="${y - 1}" r="18" fill="#fde047"/>`; s += `<text x="${x}" y="${y + 7}" text-anchor="middle" font-size="21" fill="${c === 0 ? '#dc2626' : c === 6 ? '#2563eb' : '#334155'}">${n}</text>`; }
  return `<svg viewBox="0 0 330 ${50 + rows * 38}" style="width:100%;max-width:400px;display:block;background:#fff;border-radius:16px"><line x1="8" y1="37" x2="322" y2="37" stroke="#cbd5e1" stroke-width="2"/>${s}</svg>`;
}
// 하루 시간 띠 (오전 줄, 오후 줄). a,b: 0~24 표시할 시각, fill: 사이 색칠
function m224_day(a, b, fill) {
  const W = 26, X = 14; let s = '';
  [0, 1].forEach(r => { const y = 34 + r * 104;
    s += `<text x="${X}" y="${y - 10}" font-size="20" fill="#334155">${r ? '🌙 오후' : '☀️ 오전'}</text>`;
    for (let k = 0; k < 12; k++) { const t = r * 12 + k; s += `<rect x="${X + k * W}" y="${y}" width="${W}" height="30" fill="${fill && t >= a && t < b ? '#fde047' : '#fff'}" stroke="#64748b" stroke-width="1.5"/>`; }
    for (let k = 0; k <= 12; k += 2) s += `<text x="${X + k * W}" y="${y + 50}" text-anchor="middle" font-size="18" fill="#334155">${k}</text>`;
    [[a, '#ef4444'], [b, '#2563eb']].forEach(([t, c]) => { if (Math.floor(t / 12) === r) { const x = X + (t % 12) * W; s += `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 32}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`; } });
  });
  return `<svg viewBox="0 0 340 196" style="width:100%;max-width:460px;display:block">${s}</svg>`;
}
addUnit({
  id: 'm224', g: 2, s: 2, name: '시각과 시간', icon: '⏰',
  concept: '긴바늘이 작은 눈금 한 칸을 가면 1분, 한 바퀴를 돌면 60분이에요. 60분은 1시간과 같아요. 하루는 24시간, 1주일은 7일, 1년은 12개월이에요.',
  hook: { e: '🍪⏲️', t: '쿠키를 오븐에 넣었어요. 긴바늘이 <b>숫자 1</b>에 오면 꺼내야 해요. 그런데 숫자 1은 정말 "1분"일까?', who: '🧑‍🍳' },
  predict: { q: '긴바늘이 12에서 출발해 숫자 1까지 가면 몇 분이 지날까?', c: ['1분', '5분', '10분'], ans: '5분' },
  explore() {
    const did = new Set(); let busy = false;
    const el = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="width:100%;display:flex;justify-content:center">${m224_clk(3, 0)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${[1, 2, 3].map(k => `<button class="bigbtn alt" data-n="${k}" style="font-size:19px;padding:12px 16px;min-height:50px">12 → ${k}</button>`).join('')}</div><div class="m224o" style="width:100%;max-width:400px;display:flex;flex-direction:column;gap:6px;font-size:20px"></div></div>`);
    $$('button', el).forEach(b => b.onclick = () => {
      if (busy || did.has(b.dataset.n)) return; busy = true; const n = +b.dataset.n; let c = 0;
      const step = () => { if (!el.isConnected) return; $('.m224m', el).setAttribute('transform', `rotate(${c * 6})`); $('.m224h', el).setAttribute('transform', `rotate(${90 + c / 2})`); if (c < n * 5) { c++; SFX.tap(); setTimeout(step, 170); } else { did.add(b.dataset.n); b.disabled = true; b.style.opacity = .5; busy = false; $('.m224o', el).appendChild(h(`<div style="background:#fff;border-radius:12px;padding:8px 12px">숫자 ${n}까지 → 작은 눈금 <b>${n * 5}</b>칸 → <b>${n * 5}분</b></div>`)); } };
      step();
    });
    return { prompt: '버튼을 하나씩 눌러 긴바늘이 간 눈금을 세어 봐요. 그럼 긴바늘이 <b>숫자 4</b>에 오면 몇 분일까?', visual: el, kind: 'num', check: v => did.size === 3 && v === 20,
      hints: ['버튼 세 개를 모두 눌러 결과를 쌓아 봐요.', '쌓인 결과를 위에서 아래로 읽어요. 얼마씩 커질까?', '숫자 3일 때보다 작은 눈금 다섯 칸을 더 가요.'], wrong: v => did.size < 3 ? '아직 안 눌러 본 버튼이 있어요!' : v === 4 ? '숫자 4까지 작은 눈금은 네 칸보다 훨씬 많아요!' : null };
  },
  explain: { q: '긴바늘이 숫자 1에 있을 때 왜 1분이 아닐까요?', c: [{ t: '12에서 1까지 작은 눈금이 5칸이라서요', ok: true, fb: '맞아요! 작은 눈금 한 칸이 1분이니까 5칸은 5분이에요.' }, { t: '긴바늘이 빨라서요', ok: false, fb: '빠르기보다 지나간 작은 눈금의 수를 떠올려 봐요!' }, { t: '짧은바늘이 안 움직여서요', ok: false, fb: '짧은바늘도 아주 조금씩 움직여요. 긴바늘이 지난 눈금을 세어 볼까?' }] },
  gen(lv, i) {
    if (i === 0 || (i === 2 && Math.random() < .5)) {
      const H = rand(1, 12); let m; do { m = i === 0 ? rand(1, 11) * 5 : rand(6, 54); } while (i === 2 && m % 5 === 0);
      const near = Math.floor(m / 5), sw = near || 12, ans = m224_T(H, m), up = m224_T(H % 12 + 1, m), rd = m224_T(H, sw);
      const other = i === 0 ? m224_T(H, m === 55 ? 50 : m + 5) : m224_T(H, m + 1);
      return { prompt: '시계가 나타내는 시각은?', visual: m224_clk(H, m), kind: 'choice', choices: [ans, up, rd, other], answer: ans,
        hints: ['짧은바늘(빨강)이 지나온 숫자가 "시"예요.', v => { v.innerHTML = m224_clk(H, m, { mins: [5, 10, 15] }); return '파란 숫자는 "분"이에요. 같은 규칙으로 이어 세어 봐요.'; }, i === 0 ? '12에서 시작해 숫자 하나마다 5분씩 뛰어 세어요.' : '긴바늘 바로 앞의 숫자까지 5분씩 세고, 작은 눈금은 1분씩 더 세어요.'],
        wrong: v => v === up ? '짧은바늘이 아직 다음 숫자에 닿지 않았어요. 지나온 숫자를 읽어요!' : v === rd ? '긴바늘이 가리키는 숫자를 그대로 읽었나요? 숫자 1은 몇 분이었지?' : null };
    }
    if (i === 1) {
      if (Math.random() < .5) {
        const q = pick([['아침에 학교 가는 8시', '오전'], ['점심 먹고 나서 놀이터에 간 3시', '오후'], ['저녁밥을 먹는 6시', '오후'], ['해가 뜨기 전 새벽 5시', '오전'], ['밤에 잠자리에 드는 9시', '오후'], ['아침 간식을 먹는 10시', '오전']]);
        return { prompt: `「${q[0]}」는 오전일까, 오후일까?`, visual: `<div class="mbig">🌅 🕛 🌃</div>`, kind: 'choice', choices: ['오전', '오후'], answer: q[1], hints: ['하루의 한가운데는 낮 12시예요.', '밤 12시부터 낮 12시까지를 오전, 낮 12시부터 밤 12시까지를 오후라고 해요.', '이 일은 점심때보다 먼저일까, 나중일까?'] };
      }
      const x = rand(1, 5) * 10, back = Math.random() < .5;
      return back ? { prompt: `만화 영화를 <b>${60 + x}분</b> 동안 봤어요. 1시간하고 몇 분 더 봤을까?`, visual: '<div class="mbig">📺</div>', kind: 'num', answer: x, hints: ['긴바늘이 한 바퀴 돌면 1시간이에요. 한 바퀴는 몇 분이지?', `${60 + x}분에서 1시간만큼을 덜어 내 봐요.`, '십 모형끼리 빼면 쉬워요.'] }
        : { prompt: `공원에서 <b>1시간 ${x}분</b> 동안 놀았어요. 모두 몇 분일까?`, visual: '<div class="mbig">🛝</div>', kind: 'num', answer: 60 + x, hints: ['1시간은 긴바늘이 한 바퀴 도는 시간이에요.', '한 바퀴에는 작은 눈금이 60칸 있어요.', `한 바퀴 60분에 ${x}분을 더해 봐요.`], wrong: v => v === 100 + x ? '1시간은 100분이 아니에요. 시계 한 바퀴를 떠올려 봐요!' : null };
    }
    if (i === 2) {
      const H = rand(1, 12); let m; do { m = rand(6, 54); } while (m % 5 === 0);
      const s = m224_add(H, m, -rand(1, 2) * 60 - rand(7, 14)), ck = m224_edit(s[0], s[1], [60, 5, 1]);
      return { prompt: `시계를 <b>${H}시 ${m}분</b>으로 맞춰 봐요!`, visual: ck.el, kind: 'check', check: () => ck.h === H && ck.m === m, hints: ['1시간 버튼으로 "시"부터 맞춰요.', '긴바늘은 숫자 하나에 5분씩이에요. 5분 버튼으로 가까이 가요.', '남은 만큼은 1분 버튼으로 작은 눈금을 한 칸씩 가요.'], wrong: () => ck.m !== m && ck.h === H ? '"시"는 맞았어요! 긴바늘을 12부터 다시 세어 봐요.' : ck.m === m ? '"분"은 맞았어요! 짧은바늘이 지나온 숫자를 봐요.' : '짧은바늘과 긴바늘을 하나씩 확인해 봐요.' };
    }
    if (i === 3) {
      const H = rand(1, 12), b = pick([5, 10, 15]), nx = H % 12 + 1, ans = `${nx}시 ${b}분 전`;
      return { prompt: `지금은 ${H}시 ${60 - b}분이에요. 다르게 말하면?`, visual: m224_clk(H, 60 - b), kind: 'choice', choices: [ans, `${H}시 ${b}분 전`, `${nx}시 ${b === 5 ? 10 : 5}분 전`, `${nx}시 ${60 - b}분 전`], answer: ans, hints: ['긴바늘이 12까지 가려면 조금 더 가야 해요.', '긴바늘부터 12까지 숫자 한 칸마다 5분씩 세어 봐요.', '긴바늘이 12에 오면 짧은바늘은 어느 숫자에 닿을까? 그 시각이 되기 "전"이에요.'], wrong: v => v.startsWith(`${H}시 `) ? '짧은바늘은 이미 그 숫자를 지났어요. 곧 닿을 숫자는?' : '12까지 남은 눈금을 다시 세어 봐요.' };
    }
    if (i === 4) {
      const H = rand(1, 10), s = rand(1, 9) * 5, long = Math.random() < .5, d = long ? 60 + rand(1, 5) * 10 : rand(4, 11) * 5, e = m224_add(H, s, d);
      const w = pick(['🎨 그림 그리기', '📚 책 읽기', '🧩 퍼즐 맞추기', '⚽ 공놀이']), L = x => `1시간 ${x}분`, x = d - 60;
      const vis = m224_two([H, s], e, '시작', '끝'), hs = ['시작 시각과 끝난 시각을 먼저 읽어 봐요.', '긴바늘을 시작한 자리에서 5분씩 뛰어 세며 끝난 자리까지 가요.', long ? '한 바퀴를 돌면 1시간! 한 바퀴를 돈 뒤 얼마나 더 갔을까?' : '12를 지나가도 멈추지 말고 이어 세어요.'];
      return long ? { prompt: `${w}를 했어요. 걸린 시간은?`, visual: vis, kind: 'choice', choices: [L(x), `${x}분`, L(x === 50 ? 40 : x + 10), `2시간 ${x}분`], answer: L(x), hints: hs, wrong: v => v === `${x}분` ? '짧은바늘도 봐요. 긴바늘이 한 바퀴를 넘게 돌았어요!' : null }
        : { prompt: `${w}를 했어요. 몇 분 걸렸을까?`, visual: vis, kind: 'num', answer: d, hints: hs, wrong: v => v === e[1] ? '그건 끝난 시각의 "분"이에요. 시작한 때부터 세어요.' : null };
    }
    const k = rand(0, 4);
    if (k === 4) return { prompt: '하루는 오전과 오후로 나뉘어요. 띠 한 칸이 1시간이라면, 하루는 모두 몇 시간일까?', visual: m224_day(-1, -1), kind: 'num', answer: 24, hints: ['오전 줄은 모두 몇 칸일까?', '오후 줄도 칸을 세어 봐요. 오전 줄과 견주면 어때?', '오전의 시간과 오후의 시간을 더해요.'], wrong: v => v === 12 ? '그건 한 줄만 센 거예요. 하루에는 두 줄이 있어요!' : null };
    if (k <= 1) { const f = rand(0, 6), n = rand(2, 20), wk = pick([1, 1, 2]), a = n + 7 * wk; if (a <= 30) return { prompt: `노란 날은 🌱 씨앗을 심은 날이에요. <b>${wk}주일 뒤</b>에 싹을 보러 가요. 며칠일까?`, visual: m224_cal(f, 30, n), kind: 'num', answer: a, hints: ['1주일이 지나면 같은 요일이 다시 와요.', '달력에서 같은 요일은 어느 쪽에 있을까?', `노란 날에서 아래로 ${wk}줄 내려가 봐요.`], wrong: v => v === n + wk ? '하루씩 갔어요! 1주일은 며칠이지?' : v === n ? '그건 씨앗을 심은 날이에요.' : null }; }
    if (k === 2) { const y = rand(1, 9); return { prompt: `강아지가 태어난 지 <b>1년 ${y}개월</b> 되었어요. 모두 몇 개월일까?`, visual: '<div class="mbig">🐶🎂</div>', kind: 'num', answer: 12 + y, hints: ['1월부터 시작해 한 해의 마지막 달까지 세어 봐요.', '한 해의 마지막 달은 겨울이에요. 몇 월이지?', `1년의 개월 수에 ${y}개월을 더해요.`], wrong: v => v === 10 + y ? '1년은 10개월보다 길어요. 달 이름을 모두 말해 볼까?' : null }; }
    const f = rand(0, 6), d = rand(0, 6), nm = '일월화수목금토'[d], first = (d - f + 7) % 7 + 1;
    return { prompt: `이달의 <b>셋째 ${nm}요일</b>은 며칠일까?`, visual: m224_cal(f, 30), kind: 'num', answer: first + 14, hints: [`맨 윗줄에서 "${nm}"을 찾아요.`, '그 아래로 첫째, 둘째… 차례로 짚어 봐요.', '빈칸은 세지 않아요. 숫자가 있는 칸만 세어요.'], wrong: v => v === first + 7 ? '그건 둘째예요!' : v === first + 21 ? '한 줄 더 내려갔어요!' : null };
  },
  boss(k) {
    if (k === 0) { const H = rand(2, 11), b = pick([5, 10]), s = m224_add(H, 0, -80), ck = m224_edit(s[0], s[1], [60, 5, 1]); return { prompt: `기차가 <b>${H}시 ${b}분 전</b>에 떠나요! 🚂 떠나는 시각으로 시계를 맞춰요.`, visual: ck.el, kind: 'check', check: () => ck.h === (H - 1) && ck.m === 60 - b, hints: [`먼저 ${H}시를 만들고 생각해 봐요.`, '"전"이니까 바늘을 거꾸로 돌려야 해요.', `${H}시에서 ◀ 쪽으로 ${b}분만큼 가요.`], wrong: () => ck.h === H && ck.m === b ? `그건 ${H}시에서 ${b}분이 지난 시각이에요. "전"은 반대쪽!` : '바늘을 다시 확인해 봐요.' }; }
    const a = rand(9, 11), b = 12 + rand(1, 4);
    return { prompt: `오전 ${a}시에 동물원에 들어가 오후 ${b - 12}시에 나왔어요. 몇 시간 있었을까?`, visual: m224_day(a, b), kind: 'num', answer: b - a, hints: ['낮 12시에서 오전이 끝나고 오후가 시작돼요.', '오전에 있던 시간과 오후에 있던 시간을 따로 세어요.', v => { v.innerHTML = m224_day(a, b, true); return '있었던 시간을 노랗게 칠했어요. 한 칸이 1시간이에요.'; }], wrong: v => v === a - (b - 12) ? '두 숫자를 빼면 안 돼요. 12시를 지나갔어요!' : null };
  },
});

/* ===== 2-2-5 표와 그래프 ===== */
const m225_SETS = [['좋아하는 과일', ['🍎', '🍌', '🍇', '🍓']], ['좋아하는 동물', ['🐶', '🐱', '🐰', '🐼']], ['타고 싶은 것', ['🚌', '🚂', '🚁', '🚲']], ['좋아하는 간식', ['🍪', '🍕', '🧁', '🧀']]];
// ○ 그래프 (아래에서 위로 한 칸에 하나씩)
function m225_graph(cat, n, max, o = {}) {
  const W = 62, H = 34, X = 38, Y = 8, B = Y + max * H; let s = '';
  for (let r = 0; r < max; r++) { s += `<text x="${X - 10}" y="${B - r * H - H / 2 + 7}" text-anchor="end" font-size="20" fill="#475569">${r + 1}</text>`; cat.forEach((_, c) => { s += `<rect x="${X + c * W}" y="${B - (r + 1) * H}" width="${W}" height="${H}" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>`; }); }
  cat.forEach((e, c) => { for (let r = 0; r < n[c]; r++) s += `<circle cx="${X + c * W + W / 2}" cy="${B - r * H - H / 2}" r="12" fill="none" stroke="#6366f1" stroke-width="4"/>`; s += `<text x="${X + c * W + W / 2}" y="${B + 32}" text-anchor="middle" font-size="28">${e}</text>`; });
  return `<svg viewBox="0 0 ${X + cat.length * W + 8} ${B + 44}" style="width:100%;max-width:${o.w || 340}px;display:block">${s}</svg>`;
}
const m225_table = (cat, n, sum) => { const c = 'border:2px solid #94a3b8;padding:8px 2px;text-align:center;background:#fff'; return `<table style="border-collapse:collapse;width:100%;max-width:440px;table-layout:fixed;font-size:22px"><tr>${cat.map(e => `<td style="${c};font-size:28px">${e}</td>`).join('')}${sum == null ? '' : `<td style="${c};background:#eef2ff;font-size:18px">합계</td>`}</tr><tr>${n.map(v => `<td style="${c}">${v}</td>`).join('')}${sum == null ? '' : `<td style="${c};background:#eef2ff">${sum}</td>`}</tr></table>`; };
const m225_diff = (k, lo, hi) => shuffle(Array.from({ length: hi - lo + 1 }, (_, x) => lo + x)).slice(0, k);
const m225_sum = a => a.reduce((x, y) => x + y, 0);
const m225_cap = t => `<div style="width:100%;text-align:center;font-size:20px;margin-bottom:6px">${t}</div>`;
// 톡톡 누르면 표시되는 자료 판
function m225_data(items) {
  const el = h(`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:420px">${items.map(e => `<button style="width:52px;height:52px;font-size:32px;background:#fff;border-radius:12px;border:3px solid #e2e8f0;line-height:1">${e}</button>`).join('')}</div>`);
  $$('button', el).forEach(b => b.onclick = () => { const on = b.dataset.on = b.dataset.on ? '' : '1'; b.style.background = on ? '#fef08a' : '#fff'; b.style.borderColor = on ? '#f59e0b' : '#e2e8f0'; SFX.pop(); });
  return el;
}
addUnit({
  id: 'm225', g: 2, s: 2, name: '표와 그래프', icon: '📊',
  concept: '흩어진 자료를 종류별로 나누어 세면 표를 만들 수 있어요. 표는 하나하나의 수와 합계를 알기 쉽고, ○ 그래프는 무엇이 가장 많고 적은지 한눈에 보여요.',
  hook: { e: '🍎🍌🍇🍎🍇', t: '친구들이 먹고 싶은 과일을 하나씩 붙였어요. 가장 많은 과일로 잔치를 열 거래요. 뒤죽박죽인데 어떻게 하면 한눈에 알 수 있을까?', who: '🐻' },
  predict: { q: '잠깐만 보여 줄게! 어느 과일이 가장 많을까?', vis: () => { const el = h(`<div class="mflash" style="text-align:center;max-width:320px">🍇🍎🍌🍎🍇🍇<br>🍎🍇🍌🍇🍎🍌</div>`); setTimeout(() => el.classList.add('gone'), 2200); return el; }, c: ['🍎', '🍌', '🍇'], ans: '🍇' },
  explore() {
    const cat = ['🍎', '🍌', '🍇'], n = [0, 0, 0], items = [...'🍇🍎🍌🍎🍇🍇🍎🍇🍌🍇🍎🍌']; let left = items.length;
    const el = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><div class="m225d" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:360px">${items.map(e => `<button data-e="${e}" style="width:50px;height:50px;font-size:30px;background:#fff;border-radius:12px;border:3px solid #e2e8f0;line-height:1">${e}</button>`).join('')}</div><div class="m225g" style="width:100%;display:flex;justify-content:center"></div></div>`);
    const draw = () => $('.m225g', el).innerHTML = m225_graph(cat, n, 6, { w: 280 }); draw();
    $$('.m225d button', el).forEach(b => b.onclick = () => { if (b.disabled) return; b.disabled = true; b.style.opacity = .2; n[cat.indexOf(b.dataset.e)]++; left--; SFX.pop(); draw(); });
    return { prompt: '과일을 하나씩 톡 누르면 그래프에 ○가 쌓여요. 모두 옮긴 뒤, 가장 많은 과일을 골라요!', visual: el, kind: 'choice', choices: cat, label: o => `<span style="font-size:1.5em">${o}</span>`, answer: '🍇', check: v => left === 0 && v === '🍇', hints: ['위의 과일을 남김없이 눌러 봐요.', '○가 쌓인 높이를 견주어 봐요.', '가장 높이 쌓인 칸 아래의 그림을 봐요.'], wrong: () => left ? '아직 옮기지 않은 과일이 있어요!' : '○가 가장 높이 쌓인 곳을 다시 봐요.' };
  },
  explain: { q: '○ 그래프로 나타내면 무엇이 좋을까요?', c: [{ t: '무엇이 가장 많은지 한눈에 보여요', ok: true, fb: '맞아요! ○의 높이만 견주면 바로 알 수 있어요.' }, { t: '누가 무엇을 골랐는지 이름이 보여요', ok: false, fb: '○에는 이름이 없어요. ○를 보고 무엇을 알 수 있었나요?' }, { t: '과일이 더 많아져요', ok: false, fb: '옮기기만 했으니 개수는 그대로예요! 무엇이 더 쉬워졌을까?' }] },
  gen(lv, i) {
    const [nm, all] = pick(m225_SETS), t = i % 6;
    if (t === 0) { const cat = all.slice(0, 3), n = [rand(2, 6), rand(2, 6), rand(2, 5)], q = rand(0, 2), it = shuffle(cat.flatMap((e, k) => Array(n[k]).fill(e))); return { prompt: `${nm}을 조사했어요. ${cat[q]} 고른 친구는 몇 명일까?`, visual: m225_data(it), kind: 'num', answer: n[q], hints: [`${cat[q]}만 톡톡 눌러 표시해 봐요.`, '한 줄씩 차례로 보면 빠뜨리지 않아요.', '표시한 것만 천천히 세어 봐요.'], wrong: v => v === it.length ? '모두를 세었어요! 한 가지만 세어 봐요.' : Math.abs(v - n[q]) === 1 ? '하나 차이예요! 표시하면서 다시 세어 볼까?' : null }; }
    if (t === 1) { const cat = all.slice(0, 3), n = [rand(2, 6), rand(2, 6), rand(1, 5)], s = m225_sum(n); return { prompt: '표를 보고, 조사한 친구가 <b>모두</b> 몇 명인지 써요.', visual: m225_cap(nm) + m225_table(cat, n, '❓'), kind: 'num', answer: s, hints: ['"합계"는 모두 더한 수예요.', '세 칸의 수를 차례로 더해요.', '먼저 두 칸을 더하고, 남은 칸의 수를 더해요.'], wrong: v => v === n[0] + n[1] ? '마지막 칸도 더했나요?' : null }; }
    if (t === 2) { const n = m225_diff(4, 1, 7), mx = Math.random() < .5, a = all[n.indexOf(mx ? Math.max(...n) : Math.min(...n))]; return { prompt: `그래프에서 가장 <b>${mx ? '많은' : '적은'}</b> 친구가 고른 것은?`, visual: m225_cap(nm) + m225_graph(all, n, 7), kind: 'choice', choices: all, label: o => `<span style="font-size:1.5em">${o}</span>`, answer: a, hints: ['숫자를 읽지 않고도 알 수 있어요. ○의 높이를 봐요.', mx ? '가장 높이 쌓인 곳을 찾아요.' : '가장 낮게 쌓인 곳을 찾아요.', '그 ○들 맨 아래에 있는 그림을 봐요.'], wrong: v => v === all[n.indexOf(mx ? Math.min(...n) : Math.max(...n))] ? `"가장 ${mx ? '많은' : '적은'}" 것을 찾는 문제예요. 반대로 골랐어요!` : null }; }
    if (t === 3) {
      const cat = all.slice(0, 3), n = m225_diff(3, 1, 6), my = [0, 0, 0];
      const el = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%">${m225_table(cat, n)}<div class="m225g" style="width:100%;display:flex;justify-content:center"></div><div style="display:flex;gap:10px;justify-content:center">${cat.map((e, k) => `<div style="display:flex;flex-direction:column;gap:8px;align-items:center;font-size:26px">${e}<button class="bigbtn alt" data-k="${k}" data-d="1" style="font-size:20px;padding:10px 0;width:88px;min-height:48px">＋ ○</button><button class="bigbtn alt" data-k="${k}" data-d="-1" style="font-size:20px;padding:10px 0;width:88px;min-height:48px">－ ○</button></div>`).join('')}</div></div>`);
      const draw = () => $('.m225g', el).innerHTML = m225_graph(cat, my, 6, { w: 250 }); draw();
      $$('button', el).forEach(b => b.onclick = () => { const k = +b.dataset.k; my[k] = Math.max(0, Math.min(6, my[k] + +b.dataset.d)); SFX.pop(); draw(); });
      return { prompt: '표를 보고 ○를 쌓아 그래프를 완성해요!', visual: el, kind: 'check', check: () => n.every((v, k) => v === my[k]), hints: ['표에서 첫째 그림의 수부터 읽어요.', '그 수만큼 ○를 아래부터 쌓아요.', '왼쪽 숫자와 ○의 맨 위 칸이 표의 수와 같은지 봐요.'], wrong: () => `${cat[n.findIndex((v, k) => v !== my[k])]} 칸의 ○ 수를 표와 견주어 봐요.` };
    }
    if (t === 4) { const n = m225_diff(4, 1, 7); let [a, b] = shuffle([0, 1, 2, 3]).slice(0, 2); if (n[a] < n[b]) [a, b] = [b, a]; return { prompt: `${all[a]} 고른 친구는 ${all[b]} 고른 친구보다 몇 명 더 많을까?`, visual: m225_cap(nm) + m225_graph(all, n, 7), kind: 'num', answer: n[a] - n[b], hints: ['두 그림 위에 쌓인 ○를 견주어 봐요.', '같은 높이까지는 짝을 지어요.', '짝이 없이 위로 남은 ○를 세어 봐요.'], wrong: v => v === n[a] ? `그건 ${all[a]}의 수예요. "더 많은" 만큼만 세어요.` : v === n[a] + n[b] ? '더하지 말고 차이를 찾아요!' : null }; }
    const cat = all.slice(0, 3), n = [rand(3, 9), rand(3, 9), rand(2, 9)], q = rand(0, 2), s = m225_sum(n), o = n.filter((_, k) => k !== q);
    return { prompt: '표에 물감이 묻었어요! ❓에 들어갈 수는?', visual: m225_cap(nm) + m225_table(cat, n.map((v, k) => k === q ? '❓' : v), s), kind: 'num', answer: n[q], hints: ['합계는 세 칸을 모두 더한 수예요.', '보이는 두 칸을 먼저 더해 봐요.', '합계에서 보이는 두 수를 빼면 무엇이 남을까?'], wrong: v => v === o[0] + o[1] ? '보이는 두 칸을 더한 수예요. 합계까지 얼마나 모자랄까?' : null };
  },
  boss(k) {
    const [nm, all] = pick(m225_SETS), cat = all.slice(0, 3);
    if (k === 0) { const n = m225_diff(3, 2, 6), bad = rand(0, 2), g = n.slice(); g[bad] += g[bad] >= 6 ? -1 : 1; return { prompt: '표를 보고 그린 그래프인데 <b>한 군데</b>가 틀렸어요. 어디일까?', visual: m225_cap(nm) + m225_table(cat, n) + '<div style="width:100%;height:10px"></div>' + m225_graph(cat, g, 6, { w: 270 }), kind: 'choice', choices: cat, label: o => `<span style="font-size:1.5em">${o}</span>`, answer: cat[bad], hints: ['표의 수와 ○의 수를 하나씩 짝지어 봐요.', '왼쪽 숫자를 보면 ○가 몇 개인지 빨리 알 수 있어요.', '하나씩 맞는지 확인하고, 맞는 것은 지워 가요.'] }; }
    const r = rand(3, 6), d = rand(1, 3), x = rand(2, 5);
    return { prompt: `${cat[0]} 고른 친구는 ${r}명, ${cat[1]} 고른 친구는 그보다 ${d}명 많고, ${cat[2]} 고른 친구는 ${x}명이에요. 모두 몇 명?`, visual: m225_cap(nm) + m225_table(cat, ['', '', ''], '❓'), kind: 'num', answer: r + r + d + x, hints: ['표의 빈칸을 하나씩 채운다고 생각해요.', `${cat[1]}의 수부터 구해요. ${r}보다 ${d} 큰 수예요.`, '세 칸의 수를 모두 더해요.'], wrong: v => v === r + d + x ? `${d}명은 "더 많은" 수예요. ${cat[1]} 고른 친구는 모두 몇 명일까?` : null };
  },
});

/* ===== 2-2-6 규칙 찾기 ===== */
// 쌓기나무: hs = 왼쪽부터 각 줄의 높이
function m226_cubes(hs, w) {
  const S = 34, D = 11, mh = Math.max(...hs), H = mh * S + D + 6; let s = '';
  for (let r = 0; r < mh; r++) hs.forEach((v, c) => { if (r >= v) return; const x = 4 + c * S, y = H - 3 - (r + 1) * S; s += `<path d="M${x} ${y}l${D} ${-D}h${S}l${-D} ${D}Z" fill="#fde68a"/><path d="M${x + S} ${y}l${D} ${-D}v${S}l${-D} ${D}Z" fill="#d97706"/><rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#fbbf24"/>`.replace(/\/>/g, ' stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>'); });
  const W = hs.length * S + D + 8; return `<svg viewBox="0 0 ${W} ${H}" style="width:${w ? w + 'px' : W * 1.05 + 'px'};max-width:100%;display:block">${s}</svg>`;
}
const m226_stair = n => Array.from({ length: n }, (_, k) => n - k);
// 모양 조각
function m226_sh(k, c, w = 48) { const P = { ci: '<circle cx="30" cy="30" r="23"/>', sq: '<rect x="8" y="8" width="44" height="44" rx="2"/>', tr: '<path d="M30 6L55 52H5Z"/>' }; return `<svg viewBox="0 0 60 60" style="width:${w}px;height:${w}px;display:block"><g fill="${c}" stroke="#334155" stroke-width="2.5" stroke-linejoin="round">${P[k]}</g></svg>`; }
// 네 칸 창문 (한 칸 색칠: 0 왼위,1 오른위,2 오른아래,3 왼아래)
const m226_win = (q, w = 56) => `<svg viewBox="0 0 60 60" style="width:${w}px;height:${w}px;display:block">${[[4, 4], [30, 4], [30, 30], [4, 30]].map(([x, y], k) => `<rect x="${x}" y="${y}" width="26" height="26" fill="${k === +q ? '#6366f1' : '#fff'}" stroke="#334155" stroke-width="2.5"/>`).join('')}</svg>`;
const m226_row = a => `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;max-width:460px">${a.join('')}</div>`;
const m226_q = '<span style="width:48px;height:48px;display:grid;place-items:center;font-size:30px;border:3px dashed #94a3b8;border-radius:12px;box-sizing:border-box">?</span>';
// 덧셈표·곱셈표. q:[행,열] 빈칸, hl(r,c): 색칠
function m226_tab(op, rs, cs, q, hl) {
  const W = 50, H = 42, f = (x, y) => op === '＋' ? x + y : x * y; let s = '';
  const cell = (c, r, t, bg, col) => { s += `<rect x="${2 + c * W}" y="${2 + r * H}" width="${W}" height="${H}" fill="${bg}" stroke="#64748b" stroke-width="1.6"/><text x="${2 + c * W + W / 2}" y="${2 + r * H + 29}" text-anchor="middle" font-size="22" fill="${col || '#334155'}">${t}</text>`; };
  cell(0, 0, op, '#c7d2fe'); cs.forEach((v, c) => cell(c + 1, 0, v, '#e0e7ff')); rs.forEach((v, r) => { cell(0, r + 1, v, '#e0e7ff'); cs.forEach((x, c) => { const isq = q && q[0] === r && q[1] === c; cell(c + 1, r + 1, isq ? '?' : f(v, x), isq ? '#fecaca' : hl && hl(r, c) ? '#fde047' : '#fff', isq ? '#dc2626' : ''); }); });
  return `<svg viewBox="0 0 ${4 + (cs.length + 1) * W} ${4 + (rs.length + 1) * H}" style="width:100%;max-width:${(cs.length + 1) * 62}px;display:block">${s}</svg>`;
}
const m226_seq = (a, n) => Array.from({ length: n }, (_, k) => a + k);
addUnit({
  id: 'm226', g: 2, s: 2, name: '규칙 찾기', icon: '🧩',
  concept: '무늬, 쌓은 모양, 덧셈표와 곱셈표, 달력에는 규칙이 숨어 있어요. 무엇이 되풀이되는지, 얼마씩 커지는지 찾으면 다음을 알 수 있어요.',
  hook: { e: () => h(`<div style="display:flex;gap:18px;align-items:flex-end;justify-content:center;flex-wrap:wrap">${[1, 2, 3].map(n => m226_cubes(m226_stair(n))).join('')}</div>`), t: '다람쥐가 나무 블록으로 계단을 쌓아요. 계단이 한 층씩 높아질 때마다 블록이 점점 많이 필요해요. 4층 계단에는 블록이 몇 개 있어야 할까?', who: '🐿️' },
  predict: { q: '4층 계단을 만들려면 블록이 모두 몇 개 필요할까?', c: ['8개', '10개', '12개'], ans: '10개' },
  explore() {
    let n = 0, all = 0;
    const el = h(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><button class="bigbtn alt" style="font-size:20px;min-height:52px">🧱 한 층 높이기</button><div class="m226o" style="display:flex;flex-direction:column;gap:8px;width:100%;max-width:400px"></div></div>`);
    const b = $('button', el);
    b.onclick = () => { if (n >= 3) return; n++; all += n; SFX.pop(); $('.m226o', el).appendChild(h(`<div style="background:#fff;border-radius:14px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:20px"><span style="flex:0 0 130px">${m226_cubes(m226_stair(n))}</span><span>${n}층<br>모두 <b>${all}</b>개</span></div>`)); if (n === 3) { b.disabled = true; b.style.opacity = .5; } };
    return { prompt: '버튼을 눌러 3층까지 쌓아 봐요. 규칙을 찾아 <b>4층</b> 계단의 블록 수를 써요.', visual: el, kind: 'num', check: v => n === 3 && v === 10, hints: ['3층까지 모두 쌓고, 결과를 위에서 아래로 견주어 봐요.', '한 층 높아질 때 새로 는 블록 수는 늘 같을까?', '새로 는 블록은 2개, 그다음 3개였어요. 그다음은 몇 개가 늘까?'], wrong: v => n < 3 ? '먼저 3층까지 쌓아 봐요!' : v === 9 ? '이번에도 3개만 늘까? 늘어난 수를 다시 견주어 봐요.' : null };
  },
  explain: { q: '계단 블록에는 어떤 규칙이 있었나요?', c: [{ t: '늘어나는 블록 수가 하나씩 커져요', ok: true, fb: '맞아요! 2개, 3개, 4개… 늘어나는 수에도 규칙이 있어요.' }, { t: '늘 2개씩 늘어나요', ok: false, fb: '1층에서 2층은 2개 늘었어요. 2층에서 3층은 어땠나요?' }, { t: '규칙이 없어요', ok: false, fb: '새로 는 블록만 차례로 말해 볼까? 무언가 보일 거예요!' }] },
  gen(lv, i) {
    const t = i % 6;
    if (t === 0) {
      const C = shuffle(['#f87171', '#60a5fa', '#facc15', '#4ade80']), K = shuffle(['ci', 'sq', 'tr']);
      const pat = pick([[[K[0], C[0]], [K[1], C[1]], [K[1], C[1]]], [[K[0], C[0]], [K[1], C[1]], [K[2], C[2]]], [[K[0], C[0]], [K[0], C[1]], [K[1], C[0]]]]).map(x => x.join('|'));
      const L = 6 + rand(0, 2), ans = pat[L % 3], sv = o => m226_sh(...o.split('|')), draw = g => m226_row(Array.from({ length: L }, (_, k) => `<span style="border-radius:10px;padding:2px;background:${g && k < 3 ? '#fde68a' : 'transparent'}">${sv(pat[k % 3])}</span>`).concat(m226_q));
      const extra = [K[0] + '|' + C[1], K[1] + '|' + C[0], K[2] + '|' + C[3]].filter(x => !pat.includes(x));
      return { prompt: '무늬의 규칙을 찾아요. ? 에 올 모양은?', visual: draw(), kind: 'choice', choices: [...new Set([...pat, extra[0]])], answer: ans, label: o => `<span style="display:inline-block">${sv(o)}</span>`, hints: ['모양과 색을 함께 소리 내어 읽어 봐요.', v => { v.innerHTML = draw(1); return '노란 부분이 한 묶음이에요. 묶음이 되풀이돼요.'; }, '묶음을 손가락으로 짚으며 ? 자리까지 따라가요.'], wrong: v => v.split('|')[0] === ans.split('|')[0] ? '모양은 맞았어요! 색도 규칙에 맞을까?' : null };
    }
    if (t === 1) { const a = rand(1, 5), b = rand(1, 5), r = rand(1, 3), c = rand(1, 3), x = a + r + b + c, rs = m226_seq(a, 4), cs = m226_seq(b, 4); return { prompt: '덧셈표의 ? 에 알맞은 수는?', visual: m226_tab('＋', rs, cs, [r, c]), kind: 'num', answer: x, hints: ['표에서 오른쪽으로 한 칸 가면 수가 어떻게 변할까?', v => { v.innerHTML = m226_tab('＋', rs, cs, [r, c], (R, K) => R === r); return '노란 줄의 수를 차례로 읽어 봐요. 얼마씩 커질까?'; }, '? 와 같은 줄의 왼쪽 끝 수와 맨 위 수를 더해도 알 수 있어요.'], wrong: v => Math.abs(v - x) === 1 ? '한 칸 옆의 수예요. ? 자리를 손가락으로 짚어 봐요.' : null }; }
    if (t === 2) {
      const ty = rand(0, 2), F = [n => [n, 1], n => Array(n).fill(2), n => [1, n, 1]][ty], cnt = n => m225_sum(F(n)), s0 = ty === 0 ? 1 : ty === 1 ? 1 : 2;
      return { prompt: '규칙에 따라 쌓았어요. <b>다음</b>에 쌓을 모양에는 쌓기나무가 몇 개 필요할까?', visual: `<div style="display:flex;gap:14px;align-items:flex-end;justify-content:center;flex-wrap:wrap">${[0, 1, 2].map(k => m226_cubes(F(s0 + k))).join('')}<span style="align-self:center">${m226_q}</span></div>`, kind: 'num', answer: cnt(s0 + 3), hints: ['모양마다 쌓기나무를 세어 차례로 말해 봐요.', '앞 모양에서 어디에 새로 놓았는지 찾아봐요.', `한 번에 ${ty === 1 ? 2 : 1}개씩 늘어나요. 마지막 모양에서 한 번 더!`], wrong: v => v === cnt(s0 + 2) ? '그건 마지막에 보이는 모양의 수예요. 그다음은?' : null };
    }
    if (t === 3) { const a = rand(2, 5), rs = m226_seq(a, 4), cs = m226_seq(rand(1, 5), 4), r = rand(0, 3), c = rand(1, 3), x = rs[r] * cs[c]; return { prompt: '곱셈표의 ? 에 알맞은 수는?', visual: m226_tab('×', rs, cs, [r, c]), kind: 'num', answer: x, hints: ['? 가 있는 가로줄은 몇 단일까?', v => { v.innerHTML = m226_tab('×', rs, cs, [r, c], (R, K) => R === r); return `노란 줄은 ${rs[r]}단이에요. 오른쪽으로 갈수록 얼마씩 커질까?`; }, `바로 왼쪽 수 ${rs[r] * cs[c - 1]}에서 ${rs[r]}만큼 더 가요.`], wrong: v => v === rs[r] + cs[c] ? '더했어요! 이 표는 곱셈표예요.' : null }; }
    if (t === 4) {
      if (Math.random() < .5) { const s = rand(1, 7), f = s - 1; return { prompt: `달력에 물감이 묻었어요! ${s}일부터 ↓ 아래로 내려가며 읽어요. <b>${s}, ${s + 7}, ${s + 14}, ?</b>`, visual: m224_cal(0, f + 15 + (6 - f), s), kind: 'num', answer: s + 21, hints: ['달력에서 바로 아래 칸으로 가면 며칠이 지날까?', `${s} 다음에 ${s + 7}! 얼마나 커졌을까?`, `${s + 14}에 똑같은 수를 더해 봐요.`], wrong: v => v === s + 15 ? '바로 옆 칸으로 갔어요. 아래 칸은 1주일 뒤예요!' : null }; }
      const d = pick([10, 15, 5]), H = rand(7, 10), st = d === 15 ? 0 : 10, T = k => { const m = st + d * k; return m224_T(H, m); };
      return { prompt: '버스가 규칙에 따라 와요. 넷째 버스가 오는 시각은?', visual: m226_row([0, 1, 2].map(k => `<span style="background:#fff;border-radius:14px;padding:10px 12px;font-size:21px">🚌 ${T(k)}</span>`).concat('<span style="background:#fff;border-radius:14px;padding:10px 12px;font-size:21px">🚌 ?</span>')), kind: 'choice', choices: [T(3), T(4 - (d === 15 ? 4 : 0)), m224_T(H, st + d * 3 + (d === 5 ? 10 : -5)), m224_T(H, st + d * 2)], answer: T(3), hints: ['버스와 버스 사이는 몇 분일까?', '첫째에서 둘째, 둘째에서 셋째 버스까지 똑같은지 봐요.', `셋째 버스 시각에 ${d}분을 더 가요.`], wrong: v => v === T(2) ? '그건 셋째 버스예요!' : null };
    }
    const s = rand(0, 3), dir = pick([1, 3]), L = 5, at = k => (s + dir * k) % 4;
    return { prompt: '색칠한 칸이 돌아가요! ? 에 올 그림은?', visual: m226_row(Array.from({ length: L }, (_, k) => m226_win(at(k))).concat(m226_q)), kind: 'choice', choices: [0, 1, 2, 3], answer: at(L), label: o => `<span style="display:inline-block">${m226_win(o, 64)}</span>`, hints: ['색칠한 칸이 어디로 옮겨 가는지 손가락으로 따라가요.', '시계 방향으로 돌까, 반대 방향으로 돌까?', '마지막 그림에서 같은 방향으로 한 칸 더 돌려요.'], wrong: v => +v === at(L - 1) ? '마지막 그림과 똑같아요. 한 칸 더 돌려 봐요!' : +v === at(L - 2) ? '도는 방향이 반대예요!' : null };
  },
  boss(k) {
    if (k === 0) { const a = rand(1, 4), rs = m226_seq(a, 4), cs = m226_seq(a + 1, 4); return { prompt: '덧셈표의 노란 칸을 ↘ 방향으로 읽으면 몇씩 커질까?', visual: m226_tab('＋', rs, cs, null, (r, c) => r === c), kind: 'num', answer: 2, hints: ['노란 칸의 수만 차례로 읽어 봐요.', '↘ 로 가는 것은 → 한 칸, ↓ 한 칸을 간 것과 같아요.', '→ 로 가며 커진 만큼과 ↓ 로 가며 커진 만큼을 모아요.'], wrong: v => v === 1 ? '오른쪽으로만 갈 때는 그래요. ↘ 는 아래로도 가요!' : null }; }
    const w = pick([5, 6, 7, 8]), r = rand(2, 3), c = rand(2, w - 1), W = 40;
    let s = ''; for (let R = 0; R < 4; R++) for (let C = 0; C < w; C++) { const n = R * w + C + 1, me = R === r && C === c - 1; s += `<rect x="${C * W + 4}" y="${R * 46 + 4}" width="34" height="38" rx="8" fill="${me ? '#fecaca' : '#fff'}" stroke="#64748b" stroke-width="2"/>`; if (me || R === 0 || (R === 1 && C === 0)) s += `<text x="${C * W + 21}" y="${R * 46 + 31}" text-anchor="middle" font-size="21" fill="#334155">${me ? '?' : n}</text>`; }
    return { prompt: '🎭 극장 의자 번호가 지워졌어요! ? 의자는 몇 번일까?', visual: `<svg viewBox="0 0 ${w * W + 4} 190" style="width:100%;max-width:${w * 52}px;display:block">${s}</svg>`, kind: 'num', answer: r * w + c, hints: ['번호는 왼쪽에서 오른쪽으로 하나씩 커져요.', '바로 뒷줄로 한 칸 가면 얼마가 커질까? 맨 왼쪽 의자를 봐요.', `맨 앞줄에서 같은 자리는 ${c}번이에요. 한 줄 뒤로 갈 때마다 똑같이 뛰어 세어요.`], wrong: v => v === (r + 1) * w + c || v === (r - 1) * w + c ? '한 줄이 어긋났어요! 줄을 다시 세어 봐요.' : null };
  },
});

const M2 = MATH_UNITS.slice(M2_START);
window.MORE_CONCEPT = Object.assign(window.MORE_CONCEPT || {}, Object.fromEntries(M2.filter(u => u.concept).map(u => [u.id, u.concept])));
M2.forEach((u, k) => { const ui = M2_START + k; regGame({ id: u.id, isl: 'num', hidden: true, name: `${u.g}-${u.s} ${u.name}`, icon: u.icon, color: '#e0e7ff', desc: u.name, need: 0, parent: 'mtower', start() { mRunUnit(u, ui); } }); });
})();
