/* 5-2 3단원 「합동과 대칭」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: 합동 → 합동의 성질 → 선대칭도형 → 그 성질·그리기 → 점대칭도형 → 그 성질·그리기). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', WING = '#fdba74', WING2 = '#93c5fd';

const poly = (p, fill = WING, w = 6, extra = '') => `<polygon points="${p.map(q => q.map(v => Math.round(v * 10) / 10).join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const seg = (a, b, c = RED, w = 5, dash = '11 8') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
const dot = (p, c = INK, r = 9) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}"/>`;

/* 나비 날개 반쪽 (접는 선 x=400 의 왼쪽) */
const HALF = [[400, 130], [340, 108], [200, 150], [222, 250], [296, 278], [232, 344], [282, 420], [368, 362], [400, 384]];
const mir = HALF.map(([x, y]) => [800 - x, y]);
const axis = (label = true) => `${seg([400, 92], [400, 432])}${label ? tx(400, 472, '접는 선', 34, RED) : ''}`;
const paper = (inner, title, label) => cream(`${title ? tx(400, 66, title, 44) : ''}${inner}`, label);
const half = () => paper(`${poly(HALF)}${axis()}`, '한쪽 날개만 그렸어요', '접는 선 왼쪽에 그린 나비 날개 반쪽');
const butterfly = () => paper(`${poly(HALF)}${poly(mir)}${axis()}`, '펼친 모양', '좌우가 마주 보는 나비 모양');
const PLA = {
  same: { btn: '➡️ 그대로 옮겨 그리기', name: '옮겨 그리기', ok: false, result: '안 겹쳐요', note: '접으면 모양이 어긋나요', art: () => paper(`${poly(HALF)}${poly(HALF.map(([x, y]) => [x + 204, y]), WING2)}${axis()}`, '그대로 옮기면', '같은 방향의 날개 두 개') },
  flip: { btn: '🪞 접는 선에서 뒤집기', name: '뒤집기', ok: true, result: '딱 겹쳐요', note: '거울에 비친 모양이에요', art: butterfly },
  turn: { btn: '🔄 반 바퀴 돌려 그리기', name: '돌리기', ok: false, result: '안 겹쳐요', note: '위아래가 바뀌어요', art: () => paper(`${poly(HALF)}${poly(HALF.map(([x, y]) => [800 - x, 512 - y]), WING2)}${axis()}`, '반 바퀴 돌리면', '위아래가 뒤집힌 날개') },
  dist: { btn: '📏 거리를 같게 점 찍기', name: '점 찍어 잇기', ok: true, result: '딱 겹쳐요', note: '선에서 거리가 같은 점을 이어요', art: () => paper(`${poly(HALF)}${poly(mir, '#fff', 5, 'fill-opacity="0"')}${[2, 3, 5, 6].map(k => `${seg(HALF[k], mir[k], '#64748b', 3, '6 7')}${dot(HALF[k])}${dot(mir[k], OR)}`).join('')}${axis()}`, '양쪽 거리를 같게', '대응점을 점선으로 이은 나비') },
};

/* 합동 삼각형 (변의 길이로 만든 실제 모양) */
const tri = (a, b, c, x, y, s, flip = false) => { /* ㄴㄷ = a, ㄷㄱ = b, ㄱㄴ = c */
  const ax = (c * c - b * b + a * a) / (2 * a), ay = Math.sqrt(Math.max(c * c - ax * ax, .01));
  const pts = [[ax, -ay], [0, 0], [a, 0]].map(([px, py]) => [x + (flip ? a - px : px) * s, y + py * s]);
  return pts;
};
const sideT = (p, q, o, t) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - o[0], dy = my - o[1], L = Math.hypot(dx, dy) || 1; return tx(mx + dx / L * 54, my + dy / L * 46 + 12, t, 36); };
const vT = (p, o, t) => { const dx = p[0] - o[0], dy = p[1] - o[1], L = Math.hypot(dx, dy) || 1; return tx(p[0] + dx / L * 32, p[1] + dy / L * 32 + 12, t, 40, BL); };
const twoTri = (a, b, c, show) => {
  const s = Math.min(220 / a, 160 / b), P = tri(a, b, c, 90, 236, s), Q = tri(a, b, c, 490, 236, s, true);
  const o = p => [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3];
  let g = `${poly(P, '#fde68a', 5)}${poly(Q, '#bfdbfe', 5)}`;
  ['ㄱ', 'ㄴ', 'ㄷ'].forEach((n, i) => { g += vT(P[i], o(P), n); });
  ['ㄹ', 'ㅁ', 'ㅂ'].forEach((n, i) => { g += vT(Q[i], o(Q), n); });
  if (show) g += sideT(P[1], P[2], o(P), `${a} cm`) + sideT(P[2], P[0], o(P), `${b} cm`) + sideT(P[0], P[1], o(P), `${c} cm`);
  return `<svg viewBox="0 0 800 310" style="width:100%;max-width:580px;display:block;margin:auto" role="img" aria-label="합동인 삼각형 두 개">${g}</svg>`;
};
/* 대칭축·대칭의 중심 그림 */
const symLine = (d) => `<svg viewBox="0 0 400 200" style="width:100%;max-width:340px;display:block;margin:auto">${seg([200, 14], [200, 186])}${dot([70, 100])}${dot([330, 100], OR)}${seg([70, 100], [330, 100], '#64748b', 4, '')}${tx(56, 84, 'ㄱ', 30, BL)}${tx(344, 84, 'ㄴ', 30, BL)}${tx(228, 36, '대칭축', 26, RED, 'start')}${d ? tx(135, 140, `${d} cm`, 30) : ''}</svg>`;
const symPoint = (d) => `<svg viewBox="0 0 400 200" style="width:100%;max-width:340px;display:block;margin:auto">${seg([60, 160], [340, 40], '#64748b', 4, '')}${dot([60, 160])}${dot([340, 40], OR)}${dot([200, 100], RED, 11)}${tx(36, 176, 'ㄱ', 30, BL)}${tx(366, 36, 'ㄴ', 30, BL)}${tx(212, 138, 'ㅇ', 30, RED)}${d ? tx(108, 108, `${d} cm`, 30) : ''}</svg>`;

const nq = (prompt, say, visual, answer, hints, wrong) => ({ prompt, say, visual, kind: 'num', answer, hints, wrong });
const big = e => `<div class="mbig">${e}</div>`;
const chn = (prompt, say, visual, answer, choices, hints) => ({ prompt, say, visual, kind: 'choice', choices: shuffle(choices), answer, hints });
const TRIS = [[8, 5, 7], [9, 6, 7], [8, 4, 6], [9, 5, 8], [10, 6, 9], [7, 5, 6], [11, 7, 9]];
const AXES = [['정삼각형', 3], ['정사각형', 4], ['직사각형', 2], ['정오각형', 5], ['정육각형', 6], ['평행사변형', 0]];
const PT = ['평행사변형', '직사각형', '마름모', '정사각형', '정육각형'], NPT = ['정삼각형', '정오각형', '이등변삼각형'];

/* 누름판: 접는 선 오른쪽 점을 찍어요 */
const GIVEN = [['ㄱ', 3, 0], ['ㄴ', 4, 2], ['ㄷ', 1, 4]];
const gx = d => 220 + d * 46, gy = r => 24 + r * 50;

room({
  css: '.m5pt circle.hit{fill:transparent;cursor:pointer}.m5pt circle.mk{fill:#c2410c}',
  unit: {
    id: 'm523', g: 5, s: 2, name: '합동과 대칭', icon: '🦋',
    concept: '포개면 완전히 겹치는 두 도형은 합동이에요. 접어서 겹치면 선대칭, 반 바퀴 돌려 겹치면 점대칭도형이에요.',
    explore() {
      const on = new Set();
      let g = '';
      for (let r = 0; r < 5; r++) g += `<path d="M36 ${gy(r)}H404" stroke="#d6dee8" stroke-width="2"/>`;
      for (let d = -4; d <= 4; d++) g += `<path d="M${gx(d)} 14V236" stroke="#d6dee8" stroke-width="2"/>`;
      g += `<path d="M220 6V244" stroke="#c22a30" stroke-width="5" stroke-dasharray="11 8"/><polyline points="${GIVEN.map(([, d, r]) => `${gx(-d)},${gy(r)}`).join(' ')}" fill="none" stroke="#1d3b57" stroke-width="5" stroke-linejoin="round"/>`;
      g += GIVEN.map(([n, d, r]) => `<circle cx="${gx(-d)}" cy="${gy(r)}" r="10" fill="#1d3b57"/><text x="${gx(-d) - 24}" y="${gy(r) + 9}" font-size="26" text-anchor="middle" fill="#1d4f91">${n}</text>`).join('');
      for (let r = 0; r < 5; r++) for (let d = 1; d <= 4; d++) g += `<circle class="mk" data-m="${d},${r}" cx="${gx(d)}" cy="${gy(r)}" r="0"/><circle class="hit" data-k="${d},${r}" cx="${gx(d)}" cy="${gy(r)}" r="22"/>`;
      const el = h(`<div style="width:100%;max-width:460px;margin:auto;text-align:center"><svg class="m5pt" viewBox="0 0 440 250" style="width:100%;height:auto;display:block">${g}</svg><div class="m5cnt" style="font-size:clamp(18px,2.6vmin,24px);min-height:1.5em">선 오른쪽에 점을 눌러 찍어요</div></div>`);
      const cnt = $('.m5cnt', el);
      $$('circle.hit', el).forEach(c => c.addEventListener('click', () => {
        const k = c.dataset.k; SFX.tap(); if (on.has(k)) on.delete(k); else on.add(k);
        $(`circle[data-m="${k}"]`, el).setAttribute('r', on.has(k) ? '11' : '0');
        cnt.textContent = on.size ? `찍은 점: ${on.size}개` : '선 오른쪽에 점을 눌러 찍어요';
      }));
      const good = () => on.size === 3 && GIVEN.every(([, d, r]) => on.has(`${d},${r}`));
      return {
        prompt: '접으면 ㄱ, ㄴ, ㄷ과<br><b>딱 겹치는 점</b> 3개를<br>찍어 봐요.', say: '빨간 선을 따라 접으면 기역, 니은, 디귿과 딱 겹치는 점 세 개를 찍어 봐요.', visual: el, kind: 'check', checkLabel: '다 찍었어요 ✔', check: good,
        hints: ['점 하나씩 선까지 몇 칸인지 세어 봐요.', '높이(가로줄)는 그대로예요.', '선에서 같은 칸 수만큼 오른쪽이에요.'],
        wrong: () => on.size !== 3 ? '점은 꼭 3개예요. 다시 누르면 지워져요.' : '선까지의 칸 수가 같은지 다시 세어 봐요.',
      };
    },
    explain: { q: '선대칭도형의 두 대응점은 왜<br><b>대칭축에서 같은 거리</b>에<br>있을까?', c: [
      { t: '접었을 때 두 점이 딱 겹쳐야 해서', ok: true, fb: '맞아요! 겹치려면 접는 선에서 똑같이 떨어져 있어야 해요.' },
      { t: '대칭축이 늘 세로여서', ok: false, fb: '대칭축은 가로나 비스듬한 것도 있어요.' },
      { t: '점이 늘 모눈 위에 있어서', ok: false, fb: '모눈이 없어도 거리는 같아요.' }] },
    gen(lv, i) {
      const t = i % 6, [a, b, c] = pick(TRIS);
      if (t === 0) {
        const k = rand(0, 2), S = [['ㄹㅁ', c], ['ㅁㅂ', a], ['ㅂㄹ', b]][k];
        return nq(`두 삼각형은 합동이에요.<br>(ㄱ↔ㄹ, ㄴ↔ㅁ, ㄷ↔ㅂ)<br>변 <b>${S[0]}</b>은 몇 cm?`, `합동인 두 삼각형에서 변 ${S[0]}의 길이는 몇 센티미터일까요?`, twoTri(a, b, c, true), S[1], ['대응점끼리 이은 변이 대응변이에요.', '합동이면 대응변의 길이가 같아요.']);
      }
      if (t === 1) {
        if (rand(0, 1)) return nq(`두 삼각형은 합동이에요.<br>삼각형 ㄹㅁㅂ의<br><b>둘레</b>는 몇 cm?`, '합동인 삼각형의 둘레는 몇 센티미터일까요?', twoTri(a, b, c, true), a + b + c, ['대응변의 길이가 같아요.', '세 변을 더해요.']);
        const x = rand(40, 80), y = rand(35, 70), z = 180 - x - y;
        return nq(`합동인 삼각형에서<br>각 ㄱ=<b>${x}°</b>, 각 ㄴ=<b>${y}°</b><br>각 ㄷ의 대응각은 몇 °?`, `각 기역이 ${x}도, 각 니은이 ${y}도일 때, 각 디귿의 대응각은 몇 도일까요?`, big('📐'), z, ['삼각형 세 각의 합은 180°예요.', '합동이면 대응각의 크기가 같아요.'], v => +v === x + y && x + y !== z ? '180°에서 빼야 해요.' : null);
      }
      if (t === 2) {
        const [nm, k] = pick(AXES);
        return chn(`<b>${nm}</b>의<br>대칭축은 몇 개?`, `${nm}의 대칭축은 몇 개일까요?`, big('🪞'), `${k}개`, [`${k}개`, ...shuffle([0, 1, 2, 3, 4, 5, 6].filter(v => v !== k)).slice(0, 3).map(v => `${v}개`)], ['접어서 완전히 겹치는 선을 세어요.', '머릿속으로 여러 방향으로 접어 봐요.']);
      }
      if (t === 3) {
        const d = rand(3, 12);
        if (rand(0, 1)) return nq('ㄱ과 ㄴ은 대응점이에요.<br>선분 <b>ㄱㄴ</b>은 몇 cm?', '대응점 기역과 니은을 이은 선분은 몇 센티미터일까요?', symLine(d), d * 2, ['대칭축이 선분을 똑같이 둘로 나눠요.'], v => +v === d ? '그건 절반이에요.' : null);
        return nq(`ㄱ과 ㄴ은 대응점이고<br>선분 ㄱㄴ은 <b>${d * 2} cm</b>예요.<br>ㄱ에서 대칭축까지는?`, `선분 기역니은이 ${d * 2} 센티미터일 때, 기역에서 대칭축까지는 몇 센티미터일까요?`, symLine(0), d, ['대칭축이 선분을 똑같이 둘로 나눠요.'], v => +v === d * 2 ? '전체 길이예요. 반이에요.' : null);
      }
      if (t === 4) {
        const d = rand(3, 12);
        if (rand(0, 1)) return nq('점대칭도형이에요.<br>ㅇ은 대칭의 중심,<br>선분 <b>ㄱㄴ</b>은 몇 cm?', '대칭의 중심이 이응일 때 선분 기역니은은 몇 센티미터일까요?', symPoint(d), d * 2, ['대칭의 중심이 선분을 똑같이 둘로 나눠요.'], v => +v === d ? '그건 중심까지만이에요.' : null);
        return nq(`대칭의 중심 ㅇ,<br>선분 ㄱㄴ은 <b>${d * 2} cm</b>예요.<br>선분 ㄱㅇ은 몇 cm?`, `선분 기역니은이 ${d * 2} 센티미터일 때 선분 기역이응은 몇 센티미터일까요?`, symPoint(0), d, ['대칭의 중심은 한가운데 있어요.'], v => +v === d * 2 ? '전체 길이예요. 반이에요.' : null);
      }
      if (rand(0, 1)) { const ok = pick(PT); return chn('다음 중<br><b>점대칭도형</b>은?', '점대칭도형을 골라요.', big('🔄'), ok, [ok, ...NPT], ['반 바퀴(180°) 돌려 봐요.', '돌려서 처음과 겹치면 점대칭이에요.']); }
      return chn('<b>선대칭은 아니고</b><br><b>점대칭</b>인 것은?', '선대칭도형은 아니고 점대칭도형인 것을 골라요.', big('🧩'), '평행사변형', ['평행사변형', '정사각형', '직사각형', '정삼각형'], ['접어서 겹치는 선이 있는지 봐요.', '반 바퀴 돌려 겹치는지 봐요.']);
    },
  },
  title: '반쪽만 그렸는데 펼치면 어떤 모양일까?',
  story: { art: half, text: '{name}, 다람이가 색종이를 반으로 접고 <em>한쪽 날개만</em> 그려 나비를 만들려고 해요.', sub: '반대쪽은 어떻게 생길까요?' },
  think: { art: half, q: '한쪽만 그려 접어 오리면 <em>반대쪽</em>은 어떤 모양일까?', sub: '맞고 틀린 것은 없어요.', picks: ['거울에 비친 모양', '같은 방향의 모양', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 76, '정사각형', 46)}<rect x="280" y="130" width="240" height="240" fill="#fff" stroke="${INK}" stroke-width="8"/>`, '정사각형'), q: '먼저 아는 것! 정사각형의 <em>네 변</em>의 길이는?', choices: ['모두 달라요', '두 개만 같아요', '모두 같아요'], answer: '모두 같아요', hint: '변을 자로 재어 본다고 생각해요.', fb: '맞아요! 정사각형은 <em>네 변</em>의 길이가 모두 같아요.' },
  predict: {
    art: half, done: butterfly,
    q: '종이를 펼치면 <em>어떤 모양</em>이 될까?', picks: ['좌우가 마주 보는 모양', '같은 날개가 나란히', '한쪽 날개만 그대로'], right: '좌우가 마주 보는 모양',
    whys: ['겹친 채로 함께 잘려서', '거울을 본 것 같아서', '그림이 옮겨 갈 것 같아서'], go: '✂️ 펼쳐 보기',
    say: '겹친 종이가 함께 잘려서 <em>접는 선에서 마주 보는</em> 모양이 돼요.', next: '만드는 방법 견주기 ▶', label: '펼친 모양 예상',
  },
  plans: {
    art: half,
    head: '접지 않고 반대쪽을 <em>네 가지</em> 방법으로 그려 봐요.', items: PLA, label: '반대쪽 날개 그리기',
    ask: { q: '✅ 겹친 두 방법의 <em>같은 점</em>은?', choices: ['접는 선에서 양쪽 거리가 같아요', '그림을 옆으로 밀었어요', '위아래를 바꿨어요'], answer: '접는 선에서 양쪽 거리가 같아요', hint: '점선으로 이은 길이를 견줘 봐요.', fb: '발견! 접었을 때 겹치는 점은 <em>접는 선에서 거리가 같아요</em>. 이런 도형이 <em>선대칭도형</em>이에요.' },
  },
  explainArt: () => PLA.dist.art(),
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    const T = [[120, 360], [330, 360], [180, 150]];
    if (i === 0) return blue(`${head('합동: 포개면 완전히 겹쳐요')}${poly(T, '#fde68a')}${poly(T.map(([x, y]) => [800 - x, y]), '#bfdbfe')}${tx(400, 450, '모양과 크기가 같아요', 42, GR)}`, '합동인 두 삼각형');
    if (i === 1) return cream(`${head('대응점 · 대응변 · 대응각')}${poly(T, '#fde68a')}${poly(T.map(([x, y]) => [800 - x, y]), '#bfdbfe')}${tx(104, 392, '●', 34, RED)}${tx(696, 392, '●', 34, RED)}${seg([120, 360], [330, 360], OR, 10, '')}${seg([470, 360], [680, 360], OR, 10, '')}${tx(400, 450, '대응변·대응각은 같아요', 42, GR)}`, '합동인 삼각형의 대응하는 점과 변');
    if (i === 2) return butterfly();
    if (i === 3) return blue(`${head('대칭축은 여러 개일 수 있어요')}<rect x="90" y="150" width="220" height="220" fill="#fff" stroke="${INK}" stroke-width="7"/>${seg([200, 130], [200, 390])}${seg([70, 260], [330, 260])}${seg([75, 135], [325, 385])}${seg([325, 135], [75, 385])}${tx(200, 440, '정사각형 4개', 38)}<circle cx="590" cy="260" r="120" fill="#fff" stroke="${INK}" stroke-width="7"/>${seg([590, 120], [590, 400])}${seg([450, 260], [730, 260])}${seg([500, 170], [680, 350])}${seg([680, 170], [500, 350])}${tx(590, 440, '원: 셀 수 없이 많아요', 34)}`, '정사각형과 원의 대칭축');
    if (i === 4) return PLA.dist.art();
    if (i === 5) return cream(`${head('점대칭: 반 바퀴 돌리면 겹쳐요')}${poly([[180, 350], [500, 350], [620, 160], [300, 160]], '#bbf7d0')}${dot([400, 255], RED, 13)}${tx(440, 248, 'ㅇ', 34, RED)}<path d="M330 118 Q400 92 470 118 m-24 -18 l24 18 l-30 8" fill="none" stroke="${OR}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${tx(400, 440, 'ㅇ: 대칭의 중심', 42, GR)}`, '평행사변형과 대칭의 중심');
    return blue(`${head('대칭의 중심은 한가운데')}${poly([[180, 350], [500, 350], [620, 160], [300, 160]], '#bbf7d0')}${seg([180, 350], [620, 160], '#64748b', 4, '8 8')}${seg([500, 350], [300, 160], '#64748b', 4, '8 8')}${dot([400, 255], RED, 13)}${tx(400, 450, '대응점까지 거리가 같아요', 42, GR)}`, '점대칭도형에서 대응점을 이은 선');
  },
  cards: [
    { t: '모양과 크기가 같아 포개면 <em>완전히 겹치는</em> 두 도형을 <em>합동</em>이라고 해요.' },
    { t: '합동인 도형은 <em>대응변</em>의 길이와 <em>대응각</em>의 크기가 서로 같아요.' },
    { t: '한 직선을 따라 접으면 완전히 겹치는 도형이 <em>선대칭도형</em>, 그 직선이 <em>대칭축</em>이에요.' },
    { t: '대칭축은 도형에 따라 <em>한 개일 수도, 여러 개일 수도</em> 있어요.' },
    { t: '선대칭도형에서 대응점을 이은 선분은 대칭축과 <em>수직</em>이고, 대칭축이 <em>똑같이 둘로</em> 나눠요.' },
    { t: '한 점을 중심으로 <em>180°</em> 돌려 처음과 겹치면 <em>점대칭도형</em>이에요.', say: '한 점을 중심으로 백팔십 도 돌려 처음과 겹치면 점대칭도형이에요.' },
    { t: '점대칭도형은 <em>대칭의 중심</em>이 대응점을 이은 선분을 똑같이 둘로 나눠요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: butterfly, q: '다람이에게 <em>선대칭도형</em>이 무엇인지 알려 줄래?', sub: '“접으면”이라는 말도 써 봐요.', picks: ['접으면 완전히 겹치는 도형이야', '크기만 같은 도형이야', '아직 잘 모르겠어요'] },
  wonder: ['선대칭이면서 점대칭인 도형도 있을까?', '한글 자음에도 대칭이 있을까?', '눈송이는 대칭축이 몇 개일까?', '지금은 없어요'],
  names: { count: '정사각형의 네 변 (앞에서 배운 것)', same: '겹친 두 방법의 같은 점' },
  tips: ['색종이를 반으로 접어 오려 보고 펼치기 전에 모양 맞히기', '집 안에서 대칭인 물건 찾기', '카드를 반 바퀴 돌려 같은 모양인지 견주기'],
  notes: ['나비 색종이 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「합동과 대칭」 ([6수03-01], [6수03-02]).'],
});

})();
