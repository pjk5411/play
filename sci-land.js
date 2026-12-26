/* =========================================================
   과학 탑 4학년 1학기 「땅의 변화」 (jaeverse 과학 박재국)
   차시 순서·실험은 미래엔 과학 4-1 지도서(2022 개정) 3단원(244~311쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦.
   s4131 [4과11-01] 흐르는 물의 작용 (2차시)
   s4132 [4과11-01] 강 상류와 강 하류 (3차시)
   s4133 [4과11-02] 화산과 화산이 아닌 산 (4차시)
   s4134 [4과11-02] 화산 분출물과 화산 활동 모형 (5~6차시)
   s4135 [4과11-03] 화성암: 현무암과 화강암 (7차시)
   s4136 [4과11-04] 화산 활동과 우리 생활 (8·11차시)
   s4137 [4과11-04] 지진과 대처 방법 (9~12차시)
   지도서에 따라 지형 이름(삼각주 등), 활화산·사화산, 지진 규모는 다루지 않음.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = 'ld' + (++uid); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${sky()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';

  /* ---------- 함께 쓰는 그림 ---------- */
  const cloudShape = (x, y, s, fill = '#fff', o = 1) => `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" d="M-84 26 C-112 26 -114 -12 -84 -16 C-86 -48 -44 -62 -24 -38 C-12 -72 40 -70 48 -36 C78 -50 108 -24 90 -2 C118 6 108 32 82 30 Z" fill="${fill}" opacity="${f(o)}"/>`;
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="40" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -54 v-18" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="7" ${RJ}/>`).join('')}</g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" ${RJ}><path d="M-5 0 C-3 -14 -4 -24 -2 -34 L4 -34 C4 -22 5 -10 7 0Z" fill="#8a5a2b"/><path d="M0 -28 C-30 -26 -34 -52 -18 -58 C-22 -84 8 -92 16 -70 C36 -74 40 -44 22 -38 C22 -28 10 -24 0 -28Z" fill="#4f9d4a" stroke="#2f6b33" stroke-width="3"/><path d="M-12 -54 q8 -14 20 -12" fill="none" stroke="#86c96f" stroke-width="5"/></g>`;
  // 손: 손바닥과 손가락 마디. (0,0)이 손목
  const hand = (x, y, rot, skin = '#f3c29b') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})" ${RJ}><path d="M-9 0 C-12 10 -11 19 -8 22 L-7 32 Q-4 36 -2 31 L-1 24 L0 36 Q3 40 5 35 L5 24 L7 34 Q10 37 11 32 L10 22 C13 18 13 8 10 0Z" fill="${skin}" stroke="#b97a55" stroke-width="2.2"/><path d="M-8 8 C-16 10 -20 16 -19 22 Q-15 25 -13 20 L-8 16" fill="${skin}" stroke="#b97a55" stroke-width="2.2"/><path d="M-2 24 v-6 M5 24 v-6" stroke="#b97a55" stroke-width="1.6" fill="none"/></g>`;
  const limb = (d, w, col, edge) => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 6}" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`;
  const SKIN = '#f3c29b', HAIR = '#4a2f1d', SHIRT = '#3b82f6', SHIRT_E = '#1d4ed8', PANTS = '#475569', PANTS_E = '#1f2937';
  // 머리(옆·앞 겸용). (0,0) 얼굴 가운데
  const head = (x, y, rot = 0, look = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${look} 1)" ${RJ}><path d="M-30 -4 C-32 -30 -10 -38 6 -36 C28 -34 34 -14 30 6 C27 25 12 33 -2 32 C-18 31 -29 18 -30 -4Z" fill="${SKIN}" stroke="#b97a55" stroke-width="3"/><path d="M-30 6 C-40 -22 -22 -46 6 -44 C30 -43 40 -24 33 -6 C26 -16 18 -22 10 -30 C0 -18 -14 -14 -22 -14 C-24 -4 -24 4 -30 6Z" fill="${HAIR}"/><path d="M-22 -2 C-30 -4 -32 8 -23 11" fill="${SKIN}" stroke="#b97a55" stroke-width="2.5"/><circle cx="8" cy="-1" r="3.4" fill="#2b1a10"/><circle cx="23" cy="-1" r="3" fill="#2b1a10"/><path d="M3 -10 q6 -4 11 -1 M20 -10 q4 -2 7 1" fill="none" stroke="${HAIR}" stroke-width="2.5"/><path d="M10 14 q6 4 12 0" fill="none" stroke="#a0522d" stroke-width="2.8"/><ellipse cx="3" cy="11" rx="5" ry="3" fill="#f59e8b" opacity=".55"/></g>`;
  const shoe = (x, y, dir = 1) => `<path transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)" d="M-12 -12 C4 -14 10 -8 22 -5 C30 -3 30 7 22 7 L-10 7 C-15 7 -16 -10 -12 -12Z" fill="#1f2937" stroke="#0f172a" stroke-width="2.5"/>`;
  const torso = d => `<path d="${d}" fill="${SHIRT}" stroke="${SHIRT_E}" stroke-width="3.5" ${RJ}/>`;

  /* =========================================================
     s4131 흐르는 물의 작용 [4과11-01]
     ========================================================= */
  if (has('s4131')) {
    const X0 = 140, X1 = 672, BASE = 424, N = 44;
    const orig = x => { const u = (x - X0) / (X1 - X0); return lerp(178, BASE - 16, ease(clamp(u * 1.05))); };
    // amt: 깎인 정도
    const surf = (x, t, amt) => orig(x) + amt * t * (48 * Math.exp(-(((x - 270) / 82) ** 2)) - 44 * Math.exp(-(((x - 570) / 74) ** 2)));
    const line = (t, amt) => Array.from({ length: N + 1 }, (_, i) => { const x = lerp(X0, X1, i / N); return `${f(x)} ${f(Math.min(BASE, surf(x, t, amt)))}`; });
    // o: {much, sand, mark(0~3 정리 카드)}
    function pour(p, o = {}) {
      const amt = o.much ? 1.5 : 1, t = ease(seg(p, .12, .9)), flow = p > .08 && p < .94;
      const pts = line(t, amt);
      const hill = `<path d="M${X0} ${BASE} L${pts.join(' L')} L${X1} ${BASE}Z" fill="#b97f4a" stroke="#7c4a1e" stroke-width="5" ${RJ}/>`;
      const speck = Array.from({ length: 70 }, (_, i) => { const x = X0 + 18 + (i * 89) % (X1 - X0 - 36), y = surf(x, t, amt) + 14 + (i * 37) % 90; return y < BASE - 6 ? `<circle cx="${x}" cy="${f(y)}" r="${2 + i % 3}" fill="#8a5a2b" opacity=".55"/>` : ''; }).join('');
      const run = seg(p, .08, .34);
      const chan = p > .08 ? (() => { const n = Math.max(2, Math.round((N - 6) * run) + 1); const c = Array.from({ length: n }, (_, i) => { const x = lerp(214, 214 + 420 * run, i / (n - 1)); return `${f(x)} ${f(surf(x, t, amt) + 3)}`; }); return `<path d="M${c.join(' L')}" fill="none" stroke="#5cb8f0" stroke-width="${o.much ? 20 : 11}" opacity="${flow ? .95 : .35}" ${RJ}/>${flow ? `<path d="M${c.join(' L')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 26" stroke-dashoffset="${f(-p * 600)}" ${RJ}/>` : ''}`; })() : '';
      const pool = `<ellipse cx="672" cy="${BASE - 6}" rx="${f(56 * seg(p, .3, .9) * (o.much ? 1.25 : 1))}" ry="${f(10 * seg(p, .3, .9))}" fill="#5cb8f0" opacity=".85"/>`;
      const sand = o.sand ? Array.from({ length: 46 }, (_, i) => { const m = ease(seg(p, .14 + (i % 9) * .045, .56 + (i % 9) * .045)); const x = lerp(196 + (i * 17) % 90, 520 + (i * 31) % 112, m); return `<circle cx="${f(x)}" cy="${f(surf(x, t, amt) - 3 - (i % 3) * 3)}" r="4.5" fill="${i % 4 ? '#facc15' : '#f97316'}" stroke="#a16207" stroke-width="1"/>`; }).join('') : '';
      const ghost = p >= 1 ? `<path d="M${line(0, 1).join(' L')}" fill="none" stroke="#334155" stroke-width="4" stroke-dasharray="4 12" ${RJ}/>` : '';
      const tilt = ease(seg(p, 0, .1)) * 34;
      const cup = `<g transform="translate(180 118) rotate(${f(tilt)})" ${RJ}><path d="M-34 -46 H34 L24 38 H-24Z" fill="#fff" stroke="#64748b" stroke-width="5"/><path d="M-28 -8 H28 L23 34 H-23Z" fill="#8fd0ff" opacity="${f(1 - seg(p, .2, .92) * .85)}"/><circle cx="14" cy="34" r="4" fill="#334155"/><path d="M-30 -46 H30" stroke="#94a3b8" stroke-width="7"/></g>`;
      const stream = flow ? `<path d="M176 ${f(160)} C196 168 210 ${f(surf(214, t, amt) - 30)} 214 ${f(surf(214, t, amt))}" fill="none" stroke="#5cb8f0" stroke-width="${o.much ? 15 : 8}" ${RJ}/>` : '';
      const tray = `<path d="M96 388 L112 436 Q116 446 130 446 H688 Q702 446 706 436 L722 388" fill="none" stroke="#94a3b8" stroke-width="10" ${RJ}/><path d="M112 434 H706" stroke="#cbd5e1" stroke-width="12"/>`;
      const lab = (cx, cy, text, col) => `<g ${RJ}><ellipse cx="${cx}" cy="${cy}" rx="78" ry="46" fill="none" stroke="${col}" stroke-width="7" stroke-dasharray="14 8"/>${chip(cx, cy - 62, text, 36, col)}</g>`;
      const m = o.mark;
      const marks = m == null ? '' : m === 0 ? lab(270, f(surf(270, 1, 1)), '깎이는 곳 (침식)', '#b91c1c') : m === 1 ? `<path d="M318 190 Q450 196 520 300" fill="none" stroke="#7c2d12" stroke-width="9" ${RJ}/><path d="M492 290 L522 302 L524 268" fill="none" stroke="#7c2d12" stroke-width="9" ${RJ}/>${chip(470, 190, '옮겨요 (운반)', 36, '#7c2d12')}` : m === 2 ? lab(570, f(surf(570, 1, 1)), '쌓이는 곳 (퇴적)', '#1d4ed8') : `${lab(270, f(surf(270, 1, 1)), '침식', '#b91c1c')}${lab(570, f(surf(570, 1, 1)), '퇴적', '#1d4ed8')}`;
      const msg = o.sand ? '색 모래가 아래쪽으로 옮겨졌어요' : o.much ? '더 많이 깎이고 더 많이 쌓였어요' : '위쪽은 깎이고 아래쪽에 쌓였어요';
      return svg(`${sky()}${hill}${speck}${chan}${pool}${sand}${ghost}${tray}${stream}${cup}${marks}${m != null ? '' : p >= 1 ? chip(470, 70, msg, 34, '#047857') : chip(520, 70, o.sand ? '위쪽에 색 모래' : o.much ? '물을 더 많이' : '흙 언덕과 물컵', 36)}`, '플라스틱 상자에 만든 흙 언덕에 물을 흘려 보내기');
    }
    const sandStart = () => pour(0, { sand: true });
    // 비 온 뒤 산의 흙탕물
    const hookArt = () => svg(`${sky('#dce8f2')}${cloudShape(210, 92, 1.1, '#b6c3d2')}${cloudShape(520, 74, 1.3, '#a9b8c9')}${Array.from({ length: 26 }, (_, i) => `<path d="M${90 + (i * 97) % 640} ${140 + (i * 53) % 110} l-8 22" stroke="#6b9fd0" stroke-width="5" ${RJ}/>`).join('')}<path d="M0 420 C90 380 180 190 300 170 C380 158 420 260 500 250 C590 238 640 330 800 372 V500 H0Z" fill="#7fae6c" stroke="#4f7f45" stroke-width="5"/>${[[120, 376], [170, 318], [236, 232], [372, 240], [468, 290], [566, 280], [650, 356], [720, 380]].map(([x, y]) => tree(x, y, .8)).join('')}<path d="M292 176 C300 230 352 262 340 310 C330 354 424 372 414 414 C406 446 500 470 540 500 H380 C372 468 300 448 318 412 C338 374 262 358 282 312 C300 270 268 236 292 176Z" fill="#b08a5a" stroke="#8a6638" stroke-width="4" ${RJ}/><path d="M300 214 q26 34 18 66 M328 330 q-8 30 40 58 M352 420 q30 26 66 52" fill="none" stroke="#d8c19a" stroke-width="5" ${RJ}/>${chip(590, 448, '비가 온 뒤', 36)}`, '비가 온 뒤 산에서 누런 흙탕물이 흘러내림');
    const FIRST = ['물이 흙을 깎아 함께 데려가요', '원래 물 색이 누레요', '빗방울이 누런색이에요', '아직 잘 모르겠어요'];
    const HILL = [
      { k: 'where', btn: '💧 물 흘려 보내기', q: '흙 언덕 위에서 물을 흘려 보내면, 흙이 <em>움푹 파이는 곳</em>은?', picks: [['U', '언덕 위쪽'], ['D', '언덕 아래쪽']], whys: ['물이 처음 닿는 곳이라서', '위는 가파르게 흘러서', '물이 아래에 모여서', G], go: '💧 흘려 보내기', ans: ['U'], ms: 6000, play: p => pour(p), result: { name: '흙 언덕', what: '위쪽이 깎이고 아래쪽에 쌓였어요', note: '흙의 모양이 달라졌어요' } },
      { k: 'sand', btn: '🟡 색 모래 뿌리기', q: '언덕 <em>위쪽에 색 모래</em>를 뿌리고 물을 흘리면, 색 모래는?', picks: [['S', '제자리에 있어요'], ['M', '아래쪽으로 가요'], ['G', '녹아 없어져요']], whys: ['모래가 무거워서', '물이 밀고 가서', '물에 닿으면 녹아서', G], go: '💧 흘려 보내기', ans: ['M'], ms: 6200, play: p => pour(p, { sand: true }), result: { name: '색 모래', what: '아래쪽으로 옮겨져 쌓였어요', note: '물이 흙과 모래를 옮겨요' } },
    ];
    const MORE = [
      { k: 'much', btn: '🌊 물을 더 많이', q: '물을 <em>더 많이</em> 흘려 보내면 언덕은?', picks: [['M', '더 많이 깎여요'], ['S', '아까와 똑같아요'], ['L', '덜 깎여요']], whys: ['물이 많으면 더 세게 밀어서', '흙은 그대로라서', '물이 흙을 눌러 줘서', G], go: '🌊 많이 흘려 보내기', ans: ['M'], ms: 5600, play: p => pour(p, { much: true }), result: { name: '물을 더 많이', what: '더 많이 깎이고 더 많이 쌓였어요', note: '점선은 처음 언덕' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “언덕 아래에 쌓인 흙은 <em>원래부터 거기 있던 흙</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['위에 뿌린 색 모래는 어디에서 나타났나요?'], why: '맞아요! 위쪽의 흙이 깎여 <em>아래쪽으로 옮겨져</em> 쌓인 거예요. 색 모래가 증거예요.', art: s => s ? pour(1, { sand: true }) : talk('“아래 흙은 원래', '거기 있던 거야.”') },
      { q: '친구가 말해요. “흐르는 물은 흙을 깎아 <em>높은 곳</em>으로 옮겨.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['색 모래는 어느 쪽으로 갔나요?'], why: '맞아요! 흐르는 물은 깎은 흙을 <em>낮은 곳</em>으로 옮겨 쌓아요.', art: s => s ? pour(1, { sand: true }) : talk('“물이 흙을', '위로 옮겨.”') },
    ];
    const Q_PRAC = [
      { q: '흐르는 물이 바위나 흙을 <em>깎는 것</em>을 무엇이라고 할까요?', opts: ['침식 작용', '운반 작용', '퇴적 작용'], ans: '침식 작용', hints: ['정리 카드 1번을 떠올려요.'], why: '맞아요! 깎는 것은 <em>침식</em> 작용이에요.', art: s => s ? pour(1, { mark: 0 }) : note(['흙을 깎아요']) },
      { q: '옮겨 온 모래와 흙이 <em>쌓이는 것</em>은?', opts: ['침식 작용', '운반 작용', '퇴적 작용'], ans: '퇴적 작용', hints: ['언덕 아래쪽에서 일어난 일이에요.'], why: '맞아요! 쌓이는 것은 <em>퇴적</em> 작용이에요.', art: s => s ? pour(1, { mark: 2 }) : note(['모래와 흙이', '쌓여요']) },
      { q: '흙 언덕 실험에서 <em>퇴적</em>이 가장 활발한 곳은?', opts: ['언덕 아래쪽', '언덕 꼭대기', '물컵 속'], ans: '언덕 아래쪽', hints: ['흙이 두껍게 쌓인 곳을 찾아요.'], why: '맞아요! 위에서는 침식, <em>아래쪽</em>에서는 퇴적이 활발해요.', art: s => s ? pour(1, { mark: 3 }) : pour(0) },
    ];
    window.SROOM.add({
      id: 's4131', labStep: 2, reviewLabel: '🔍 흙 언덕 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 비가 온 뒤 산에서 내려오는 물이 <em>누렇게</em> 흐려졌어요. 왜 그럴까?`, sub: '작은 흙 언덕을 만들어 알아봐요!' }),
        S_.first({ art: hookArt, q: '내려오는 물은 왜 <em>누런색</em>일까요?', opts: FIRST }),
        S_.trials({ key: 'hill', head: '플라스틱 상자에 <em>흙 언덕</em>을 만들었어요. 물을 흘려 봐요.', art: k => k === 'sand' ? sandStart() : pour(0), thumb: k => thumbOf(pour(1, { sand: k === 'sand' })), cases: HILL, after: conclude('흐르는 물이 위쪽의 흙을 깎아, 아래쪽으로 옮겨 쌓았어요.') }),
        S_.trials({ key: 'more', head: '그럼 <em>물의 양</em>이 달라지면 어떻게 될까요?', art: () => pour(0, { much: true }), thumb: () => thumbOf(pour(1, { much: true })), cases: MORE, after: conclude('물이 많이 흐르면 땅의 모습이 더 많이 변해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['흐르는 물이 바위·돌·흙을 깎는 것을 <em>침식 작용</em>이라고 해요.', '깎인 돌·모래·흙을 옮기는 것은 <em>운반 작용</em>이에요.', '옮겨 온 것이 쌓이는 것은 <em>퇴적 작용</em>이에요.', '흐르는 물은 오랜 시간에 걸쳐 <em>땅의 모습</em>을 서서히 바꿔요.'], art: i => pour(1, { mark: i }) }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '비 온 뒤 물이 <em>누런 까닭</em>을 침식과 운반으로 말해 봐요.', wonders: ['깎인 흙은 끝에 어디까지 갈까?', '바위도 물에 깎일까?', '흙이 덜 깎이게 하려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물이 땅을 바꾸는 방법을 알아냈어요!`,
      qNames: { m0: '원래 있던 흙?', m1: '어디로 옮기나', p0: '깎는 작용', p1: '쌓는 작용', p2: '퇴적이 활발한 곳' },
      preds: predsOf([['hill', HILL], ['more', MORE]]),
      talk: ['쟁반에 흙 언덕을 만들고 어디가 파일지 먼저 손가락으로 짚어 볼까?', '“흙이 위에서 아래로 갔다는 걸 어떻게 알았어?”'],
      limits: ['흙 언덕은 모형이에요. 실제 산의 흙은 풀과 나무뿌리가 붙잡고 있고, 아주 오랜 시간에 걸쳐 변해요.', '물을 높은 곳에서 쏟아부으면 떨어지는 힘에 파여요. 여기서는 흘러내리는 물이 깎는 모습이에요.'],
    });
  }

  /* =========================================================
     s4132 강 상류와 강 하류 [4과11-01]
     ========================================================= */
  if (has('s4132')) {
    const boulder = (x, y, s, rot = 0) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})" d="M-40 14 L-34 -18 L-10 -34 L24 -28 L42 -4 L34 22 L4 30 L-24 28Z" fill="#9aa3ad" stroke="#5b636e" stroke-width="${f(3 / s + 1)}" ${RJ}/><path transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})" d="M-22 -14 L-6 -26 L16 -22" fill="none" stroke="#cdd3da" stroke-width="5" ${RJ}/>`;
    const sandDots = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => `<circle cx="${f(x + (i * 61.8) % w)}" cy="${f(y + (i * 23.7) % h)}" r="${1.8 + (i % 3) * .8}" fill="${i % 3 ? '#c59a52' : '#e7c788'}"/>`).join('');
    // 위에서 본 강: up=true 상류
    function top(up, o = {}) {
      const half = up ? 34 : 104;
      const bank = up ? '#8fae77' : '#a9c98b';
      const mid = x => 250 + (up ? Math.sin(x / 57) * 40 : Math.sin(x / 130) * 34);
      const xs = Array.from({ length: 41 }, (_, i) => i * 10);
      const upper = xs.map(x => `${x} ${f(mid(x) - half)}`), lower = xs.map(x => `${x} ${f(mid(x) + half)}`).reverse();
      const water = `<path d="M${upper.join(' L')} L${lower.join(' L')}Z" fill="#62b7ee"/><path d="M${xs.filter(x => x > 20 && x < 380).map(x => `${x} ${f(mid(x))}`).join(' L')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="${up ? '22 16' : '20 44'}" stroke-dashoffset="${f(-(o.flow || 0) * (up ? 420 : 130))}" ${RJ}/>`;
      const things = up ? [[40, -1, 1], [105, 1, 1.15], [175, -1, .85], [240, 1, 1], [315, -1, 1.1], [370, 1, .8]].map(([x, s, k], i) => boulder(x, mid(x) + s * (half + 20 * k), .78 * k, i * 40)).join('') + boulder(150, mid(150) + 6, .42, 20) + boulder(285, mid(285) - 8, .36, 70)
        : `<path d="M${xs.map(x => `${x} ${f(mid(x) - half - 26)}`).join(' L')}" fill="none" stroke="#e6c583" stroke-width="44"/><path d="M${xs.map(x => `${x} ${f(mid(x) + half + 26)}`).join(' L')}" fill="none" stroke="#e6c583" stroke-width="44"/>${sandDots(10, 96, 380, 40, 50)}${sandDots(10, 362, 380, 40, 50)}`;
      const trees = up ? [[30, 116], [120, 146], [230, 100], [330, 140], [60, 420], [200, 400], [350, 430]].map(([x, y]) => tree(x, y, .9)).join('') : [[40, 70], [180, 60], [330, 74], [70, 476], [250, 470]].map(([x, y]) => tree(x, y, .75)).join('');
      return { body: `<rect width="400" height="500" fill="${bank}"/>${things}${water}${up ? boulder(150, mid(150) + 6, .42, 20) + boulder(285, mid(285) - 8, .36, 70) : ''}${trees}`, mid, half };
    }
    const pane = (x, inner, title) => `<svg x="${x}" y="0" width="398" height="500" viewBox="0 0 398 500">${inner}</svg>${chip(x + 199, 46, title, 38)}`;
    // 강폭 재기
    function width(p) {
      const t = ease(seg(p, .15, .85));
      const one = (up) => { const r = top(up), x = 200, y0 = r.mid(x) - r.half, y1 = y0 + r.half * 2 * t; return r.body + (p > .15 ? `<path d="M${x} ${f(y0)} V${f(y1)} M${x - 16} ${f(y0)} h32 M${x - 16} ${f(y1)} h32" stroke="#b91c1c" stroke-width="7" fill="none" ${RJ}/>` : ''); };
      return svg(`${sky()}${pane(0, one(true), '강 상류')}${pane(402, one(false), '강 하류')}${p >= 1 ? chip(400, 480, '하류의 강폭이 더 넓어요', 36, '#047857') : ''}`, '위에서 본 강 상류와 강 하류의 강폭 재기');
    }
    // 경사 견주기: 옆에서 본 모습, 나뭇잎 배 띄우기
    function slope(p) {
      const t = seg(p, .1, .95);
      const leaf = (x, y, a) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})" ${RJ}><path d="M-22 0 Q-6 -16 22 -4 Q6 14 -22 0Z" fill="#4ade80" stroke="#15803d" stroke-width="3"/><path d="M-22 0 L16 -3" stroke="#15803d" stroke-width="2.5" fill="none"/></g>`;
      const slopeOf = (y0, y1, label, k) => { const u = clamp(t * k); const x = lerp(120, 660, u), y = lerp(y0, y1, u); const a = Math.atan2(y1 - y0, 540) * 180 / Math.PI; return `<path d="M100 ${y0 - 4} L680 ${y1 + 2} V${Math.max(y0, y1) + 26} H100Z" fill="#b08a5a" stroke="#7c5a33" stroke-width="4" ${RJ}/><path d="M100 ${y0 - 8} L680 ${y1 - 2}" stroke="#62b7ee" stroke-width="16" ${RJ}/>${leaf(x, y - 20, a)}${chip(label === '강 상류' ? 640 : 160, label === '강 상류' ? y0 + 20 : y1 - 60, label, 36)}`; };
      return svg(`${sky()}${slopeOf(70, 232, '강 상류', 1.9)}${slopeOf(356, 424, '강 하류', .82)}${p >= 1 ? chip(400, 486, '상류의 경사가 더 급해요', 36, '#047857') : ''}`, '옆에서 본 강 상류와 강 하류의 경사, 나뭇잎 띄우기');
    }
    // 강가의 돌
    function stones(p) {
      const t = ease(seg(p, .2, .8));
      const glass = (cx, inner) => `<g opacity="${f(seg(p, .08, .3))}" transform="translate(${cx} ${f(lerp(150, 292, t))})"><clipPath id="ldg${cx}${uid}"><circle r="108"/></clipPath><circle r="108" fill="#f6efe0"/><g clip-path="url(#ldg${cx}${uid})">${inner}</g><circle r="108" fill="none" stroke="#475569" stroke-width="12"/><path d="M78 78 L122 122" stroke="#8a5a2b" stroke-width="24" ${RJ}/></g>`;
      return svg(`${sky()}${pane(0, top(true).body, '강 상류')}${pane(402, top(false).body, '강 하류')}${glass(190, boulder(-46, -20, 1.5, 12) + boulder(52, 10, 1.3, -30) + boulder(-18, 68, 1.1, 60))}${glass(592, `<rect x="-110" y="-110" width="220" height="220" fill="#e6c583"/>${sandDots(-104, -104, 208, 208, 240)}`)}${p >= 1 ? chip(400, 484, '상류는 큰 바위, 하류는 모래가 많아요', 34, '#047857') : ''}`, '강 상류와 강 하류의 강가를 돋보기로 보기');
    }
    // 상류/하류에서 활발한 작용
    function work(up, p) {
      const t = seg(p, .05, .95);
      if (up) {
        const chips = Array.from({ length: 14 }, (_, i) => { const u = seg(t, (i % 7) * .08, (i % 7) * .08 + .4); if (!u) return ''; const x = lerp(318 + (i % 3) * 8, 430 + (i * 47) % 320, u), y = lerp(246 + (i % 3) * 4, 222 + (x - 260) * .345 - 2, u) - Math.sin(u * Math.PI) * 22; return boulder(x, y, .2 + (i % 3) * .06, i * 50 + u * 200); }).join('');
        return svg(`${sky()}<path d="M0 90 L250 230 L800 420 V500 H0Z" fill="#b08a5a" stroke="#7c5a33" stroke-width="5" ${RJ}/><path d="M0 72 L260 212 L800 398 V418 L250 240 L0 108Z" fill="#62b7ee"/><path d="M20 90 L260 222 L780 402" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="26 22" stroke-dashoffset="${f(-t * 600)}" ${RJ}/><path d="M262 300 L272 ${f(236 + 18 * t)} L${f(306 - 16 * t)} 214 L${f(352 - 26 * t)} ${f(244 + 16 * t)} L356 306 L300 320Z" fill="#9aa3ad" stroke="#5b636e" stroke-width="5" ${RJ}/>${chips}${p >= 1 ? chip(470, 96, '바위가 깎여 나가요 (침식)', 36, '#047857') : chip(560, 96, '강 상류', 40)}`, '강 상류에서 빠른 물이 바위를 깎음');
      }
      const grains = Array.from({ length: 70 }, (_, i) => { const u = seg(t, (i % 10) * .06, (i % 10) * .06 + .4); const x = lerp(30 + (i * 97.7) % 260, 250 + (i * 43) % 470, u); const ground = 396 - 34 * Math.exp(-(((x - 480) / 160) ** 2)) * t; const y = lerp(300 + (i * 17) % 70, ground + (i % 4) * 5, u); return `<circle cx="${f(x)}" cy="${f(y)}" r="${3 + i % 3}" fill="${i % 3 ? '#c59a52' : '#e7c788'}"/>`; }).join('');
      const bar = Array.from({ length: 33 }, (_, i) => { const x = i * 25; return `${x} ${f(404 - 46 * t * Math.exp(-(((x - 480) / 160) ** 2)) + x * .016)}`; });
      return svg(`${sky()}<path d="M0 252 Q200 236 420 260 T800 262 V302 L0 284Z" fill="#a9c98b"/><path d="M0 282 L800 300 V420 L0 408Z" fill="#62b7ee"/><path d="M20 312 L780 330" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="20 46" stroke-dashoffset="${f(-t * 170)}" ${RJ}/><path d="M${bar.join(' L')} V500 H0Z" fill="#e6c583" stroke="#a8813c" stroke-width="5" ${RJ}/>${grains}${[[90, 270], [690, 276]].map(([x, y]) => tree(x, y, 1)).join('')}${p >= 1 ? chip(430, 96, '모래가 가라앉아 쌓여요 (퇴적)', 36, '#047857') : chip(560, 96, '강 하류', 40)}`, '강 하류에서 느린 물에 모래가 쌓임');
    }
    const whole = (hi) => svg(`${sky()}<path d="M0 232 L96 84 L168 180 L236 96 L330 232Z" fill="#7d9b6a" stroke="#56744a" stroke-width="5" ${RJ}/><path d="M0 232 C170 196 330 224 480 250 C640 276 720 250 800 262 V500 H0Z" fill="#a9c98b"/><path d="M168 182 C200 214 168 236 232 252 C300 268 248 298 322 314 C420 334 372 376 474 388 C560 398 540 420 640 432 L800 440 V500 H520 C480 462 420 460 372 440 C300 410 340 366 270 350 C200 332 230 290 194 270 C160 248 188 214 162 186Z" fill="#62b7ee"/>${[[150, 210, .5], [198, 216, .42], [180, 262, .5], [236, 270, .34]].map(([x, y, s]) => boulder(x, y, s, x)).join('')}${sandDots(420, 402, 180, 20, 50)}${sandDots(330, 446, 160, 22, 40)}<path d="M640 432 L800 440 V500 H520Z" fill="#3f8fd0"/>${[[60, 300], [110, 360], [350, 266], [520, 300], [660, 330], [720, 300]].map(([x, y]) => tree(x, y, .8)).join('')}${hi === 0 || hi === 2 ? `<ellipse cx="200" cy="240" rx="92" ry="70" fill="none" stroke="#b91c1c" stroke-width="7" stroke-dasharray="14 8"/>` : ''}${hi === 1 || hi === 2 ? `<ellipse cx="516" cy="430" rx="130" ry="56" fill="none" stroke="#1d4ed8" stroke-width="7" stroke-dasharray="14 8"/>` : ''}${chip(360, 122, '강 상류', 38, hi === 0 ? '#b91c1c' : '#1d3b57')}${chip(620, 374, '강 하류', 38, hi === 1 ? '#1d4ed8' : '#1d3b57')}`, '산에서 바다까지 흐르는 강');
    const hookArt = () => whole(-1);
    const FIRST = ['어디나 모습이 똑같아요', '산 쪽과 바다 쪽이 서로 달라요', '비가 올 때만 달라요', '아직 잘 모르겠어요'];
    const SIDE = [['U', '강 상류'], ['D', '강 하류'], ['S', '비슷해요']];
    const LOOK = [
      { k: 'width', btn: '↔️ 강폭', q: '<em>강폭</em>(강의 너비)은 어디가 더 넓을까요?', picks: SIDE, whys: ['물이 모여서', '산이 높아서', '강은 다 같아서', G], go: '📏 재 보기', ans: ['D'], ms: 3400, play: width, result: { name: '강폭', what: '하류가 더 넓어요', note: '상류는 좁아요' } },
      { k: 'slope', btn: '📐 경사', q: '<em>강의 경사</em>(기울어진 정도)는 어디가 더 급할까요?', picks: SIDE, whys: ['산에서 시작해서', '바다에 가까워서', '강은 다 같아서', G], go: '🍃 나뭇잎 띄우기', ans: ['U'], ms: 4200, play: slope, result: { name: '경사', what: '상류가 더 급해요', note: '하류는 완만해요' } },
      { k: 'stone', btn: '🪨 강가의 돌', q: '<em>고운 모래</em>가 더 많은 곳은 어디일까요?', picks: SIDE, whys: ['돌이 굴러오며 작아져서', '산에 돌이 많아서', '강은 다 같아서', G], go: '🔍 돋보기로 보기', ans: ['D'], ms: 3400, play: stones, result: { name: '강가의 돌', what: '상류는 바위, 하류는 모래가 많아요', note: '돌의 크기가 달라요' } },
    ];
    const DO = [['E', '깎이는 일(침식)'], ['P', '쌓이는 일(퇴적)']];
    const WORK = [
      { k: 'up', btn: '⛰️ 상류의 물', q: '<em>상류</em>의 빠른 물에서 더 활발한 일은?', picks: DO, whys: ['경사가 급해 물이 빨라서', '바위가 많아서', '물이 느려서', G], go: '👀 지켜보기', ans: ['E'], ms: 4600, play: p => work(true, p), result: { name: '상류', what: '침식 작용이 더 활발해요', note: '퇴적보다 침식' } },
      { k: 'down', btn: '🌾 하류의 물', q: '<em>하류</em>의 느린 물에서 더 활발한 일은?', picks: DO, whys: ['물이 느려져서', '강폭이 넓어서', '물이 빨라서', G], go: '👀 지켜보기', ans: ['P'], ms: 4600, play: p => work(false, p), result: { name: '하류', what: '퇴적 작용이 더 활발해요', note: '침식보다 퇴적' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “상류에서는 <em>깎이기만</em> 하고 쌓이는 일은 전혀 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['산골짜기 물가에도 모래가 조금 쌓인 곳이 있어요.'], why: '맞아요! 강의 <em>어느 곳에서나</em> 침식·운반·퇴적이 함께 일어나요. 상류는 침식이 <em>더</em> 활발할 뿐이에요.', art: s => s ? whole(2) : talk('“상류는 깎이기만', '해.”') },
      { q: '친구가 말해요. “강은 어디서나 <em>같은 모습</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['강폭과 돌의 크기를 떠올려요.'], why: '맞아요! 상류와 하류는 <em>강폭·경사·돌의 크기</em>가 서로 달라요.', art: s => s ? stones(1) : talk('“강은 어디나', '똑같아.”') },
    ];
    const Q_PRAC = [
      { q: '<em>큰 바위</em>가 많고 강폭이 좁은 곳은?', opts: ['강 상류', '강 하류'], ans: '강 상류', keepOrder: true, cls: 'c2', hints: ['산에 가까운 쪽이에요.'], why: '맞아요! <em>강 상류</em>는 경사가 급하고 바위가 많아요.', art: s => s ? whole(0) : note(['큰 바위가 많고', '강폭이 좁아요']) },
      { q: '강 <em>하류</em>에서는 (　)보다 (　)이 활발해요. 알맞게 짝지은 것은?', opts: ['침식보다 퇴적', '퇴적보다 침식'], ans: '침식보다 퇴적', cls: 'c2', hints: ['하류에는 모래가 많이 쌓여 있었어요.'], why: '맞아요! 하류는 <em>침식보다 퇴적</em>이 활발해요.', art: s => s ? work(false, 1) : whole(1) },
      { q: '강 주변의 모습이 곳곳에서 다른 <em>까닭</em>은?', opts: ['흐르는 물이 하는 일이 곳에 따라 달라서', '사람이 돌을 모두 옮겨서', '물 색깔이 달라서'], ans: '흐르는 물이 하는 일이 곳에 따라 달라서', hints: ['침식과 퇴적을 떠올려요.'], why: '맞아요! <em>흐르는 물</em>의 침식·운반·퇴적이 오랜 시간 땅을 바꿔요.', art: () => whole(-1) },
    ];
    window.SROOM.add({
      id: 's4132', labStep: 2, reviewLabel: '🔍 상류와 하류 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 같은 강인데 <em>산골짜기</em>의 돌과 <em>바다 가까운</em> 강가의 모래는 왜 이렇게 다를까?`, sub: '상류와 하류를 견주어 봐요!' }),
        S_.first({ art: hookArt, q: '산에서 바다까지, 강의 모습은 <em>어떨까요</em>?', opts: FIRST }),
        S_.trials({ key: 'look', cols: 'c3', head: '강의 <em>상류</em>와 <em>하류</em>를 세 가지로 견주어 봐요.', art: () => whole(-1), thumb: k => thumbOf({ width, slope, stone: stones }[k](1)), cases: LOOK, after: conclude('상류는 강폭이 좁고 경사가 급하며 바위가 많고, 하류는 넓고 완만하며 모래가 많아요.') }),
        S_.trials({ key: 'work', head: '왜 이렇게 다를까요? <em>물이 하는 일</em>을 지켜봐요.', art: () => whole(2), thumb: k => thumbOf(work(k === 'up', 1)), cases: WORK, after: conclude('상류에서는 침식이, 하류에서는 퇴적이 더 활발해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>강 상류</em>는 강폭이 좁고 경사가 급해요. 침식이 퇴적보다 활발해요.', '<em>강 하류</em>는 강폭이 넓고 경사가 완만해요. 퇴적이 침식보다 활발해요.', '그래도 강의 <em>어느 곳에서나</em> 침식·운반·퇴적이 함께 일어나요.'], art: i => whole(i) }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '상류와 하류가 <em>다른 까닭</em>을 흐르는 물로 설명해 봐요.', wonders: ['강의 끝에서는 모래가 어떻게 될까?', '우리 동네 강은 상류일까 하류일까?', '강물을 깨끗이 지키려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 강 상류와 하류를 가려냈어요!`,
      qNames: { m0: '깎이기만 할까', m1: '어디나 같을까', p0: '바위 많은 곳', p1: '하류의 작용', p2: '다른 까닭' },
      preds: predsOf([['look', LOOK], ['work', WORK]]),
      talk: ['다음에 냇가에 가면 돌이 큰지 작은지, 물이 빠른지 함께 볼까?', '“상류랑 하류는 뭐가 달랐어?”'],
      limits: ['그림은 차이가 잘 보이게 그린 모형이에요. 실제 강은 상류에서 하류로 조금씩 달라져요.', '강가는 미끄럽고 물살이 빠를 수 있어 꼭 어른과 함께 가요.'],
    });
  }

  /* =========================================================
     s4133 화산과 화산이 아닌 산 [4과11-02]
     ========================================================= */
  if (has('s4133')) {
    const forest = (pts) => pts.map(([x, y, s]) => tree(x, y, s || .7)).join('');
    const ground = `<path d="M0 438 Q400 418 800 438 V500 H0Z" fill="#8fbf73"/>`;
    const BODY = {
      // 꼭대기(y<210) 모양만 서로 다름
      halla: `<path d="M20 450 C170 396 250 270 318 188 Q334 166 352 176 Q400 214 450 172 Q468 162 484 186 C556 272 640 392 780 450Z" fill="#6e9a5c" stroke="#47693c" stroke-width="6" ${RJ}/><path d="M340 180 Q400 222 462 176 Q440 164 400 168 Q362 164 340 180Z" fill="#5a5148"/><ellipse cx="401" cy="192" rx="36" ry="9" fill="#62b7ee"/>`,
      baek: `<path d="M20 450 C170 396 240 280 300 186 L322 148 L344 176 L362 160 Q400 192 444 156 L466 174 L486 146 L506 190 C566 282 640 392 780 450Z" fill="#8d8a80" stroke="#57544c" stroke-width="6" ${RJ}/><path d="M322 150 L344 176 L362 160 Q400 192 444 156 L466 174 L486 148 L470 210 Q400 240 336 208Z" fill="#62b7ee" stroke="#2f7fb8" stroke-width="5" ${RJ}/><path d="M360 206 q40 12 82 -2" fill="none" stroke="#fff" stroke-width="5" ${RJ}/><path d="M300 186 L322 148 L330 190 M506 190 L486 146 L478 188" fill="none" stroke="#fff" stroke-width="6" ${RJ}/>`,
      seorak: `<path d="M20 450 C170 396 230 296 290 222 L306 152 L326 196 L352 92 L380 176 L402 120 L424 170 L452 78 L476 188 L498 138 L520 232 C580 306 650 394 780 450Z" fill="#7e9472" stroke="#4d5f45" stroke-width="6" ${RJ}/><path d="M306 154 L322 214 M352 96 L346 190 L372 236 M402 124 L396 200 M452 82 L446 170 L462 244 M498 140 L492 214" fill="none" stroke="#d5d9cf" stroke-width="7" ${RJ}/>`,
      popo: `<path d="M20 450 C180 392 280 250 342 166 Q360 150 372 162 Q400 188 430 162 Q444 150 460 168 C520 252 620 392 780 450Z" fill="#8b7462" stroke="#5a483a" stroke-width="6" ${RJ}/><path d="M342 166 Q358 214 344 246 L366 224 L382 262 L398 220 L420 250 L432 212 L456 232 L460 168 Q430 150 400 180 Q372 150 342 166Z" fill="#f4f8fb"/>`,
    };
    const NAME = { halla: '한라산', baek: '백두산', seorak: '설악산', popo: '포포카테페틀산' };
    const flank = forest([[160, 418], [218, 384], [262, 408], [300, 356, .6], [520, 360, .6], [560, 402], [610, 386], [668, 424], [360, 420], [450, 426]]);
    // p: 구름이 걷히는 정도
    function mount(k, p) {
      const t = ease(seg(p, .08, .9));
      const cl = `<g opacity="${f(1 - seg(p, .6, .95))}">${cloudShape(330 - 270 * t, 176, 1.5)}${cloudShape(470 + 270 * t, 166, 1.6)}${cloudShape(400, 116 - 210 * t, 1.5)}${cloudShape(400 - 120 * t, 196 - 160 * t, 1.1)}${cloudShape(322 - 300 * t, 224, 1.25)}${cloudShape(476 + 300 * t, 222, 1.3)}</g>`;
      const msg = { halla: '꼭대기에 분화구가 있어요', baek: '분화구에 물이 고여 호수가 됐어요', seorak: '뾰족한 봉우리뿐, 분화구가 없어요' }[k];
      return svg(`${sky()}${sun(706, 80)}${BODY[k]}${flank}${ground}${p >= 1 ? '' : cl}${chip(130, 70, NAME[k], 40)}${p >= 1 ? chip(400, 482, msg, 36, '#047857') : ''}`, `${NAME[k]}의 모습${p >= 1 ? '' : ', 꼭대기는 구름에 가림'}`);
    }
    // 땅속을 자른 모형: 마그마가 분출
    function erupt(p) {
      const up = ease(seg(p, .05, .45)), burst = seg(p, .4, .85), grow = ease(seg(p, .45, .95));
      const h_ = lerp(0, 1, grow), peak = lerp(262, 138, h_), dip = 40 * grow;
      const mtn = `<path d="M110 270 C230 264 300 ${f(peak + 70)} 356 ${f(peak)} Q400 ${f(peak + dip * 1.4)} 444 ${f(peak)} C500 ${f(peak + 70)} 570 264 690 270 Z" fill="#8b7462" stroke="#5a483a" stroke-width="5" ${RJ}/>`;
      const pipeTop = lerp(386, peak + dip * .7, up);
      const magma = `<ellipse cx="400" cy="428" rx="150" ry="52" fill="#f97316" stroke="#b91c1c" stroke-width="6"/><path d="M386 396 L390 ${f(pipeTop)} H410 L414 396Z" fill="#f97316" stroke="#b91c1c" stroke-width="3"/><ellipse cx="370" cy="420" rx="60" ry="18" fill="#fbbf24" opacity=".8"/>`;
      const sparks = burst > 0 && p < 1 ? Array.from({ length: 16 }, (_, i) => { const u = (burst * 1.6 + i * .13) % 1; return `<circle cx="${f(400 + (i % 2 ? 1 : -1) * u * (30 + (i * 23) % 130))}" cy="${f(peak - Math.sin(u * Math.PI) * (50 + (i * 17) % 70) + u * u * 60)}" r="${5 + i % 4}" fill="${i % 3 ? '#f97316' : '#57534e'}"/>`; }).join('') : '';
      const smoke = burst > 0 ? `${cloudShape(400, peak - 60 - 30 * burst, .35 + .5 * burst, '#8f8a85', .95)}${cloudShape(440, peak - 40 - 50 * burst, .2 + .4 * burst, '#a8a29e', .9)}` : '';
      const lava = grow > .2 ? `<path d="M384 ${f(peak + dip * .6)} C350 ${f(peak + 50)} 330 ${f(peak + 80)} ${f(322 - 60 * grow)} ${f(lerp(peak + 60, 258, grow))}" fill="none" stroke="#ef4444" stroke-width="10" ${RJ}/><path d="M420 ${f(peak + dip * .6)} C452 ${f(peak + 60)} 470 ${f(peak + 90)} ${f(470 + 80 * grow)} ${f(lerp(peak + 70, 262, grow))}" fill="none" stroke="#ef4444" stroke-width="8" ${RJ}/>` : '';
      return svg(`${sky()}<path d="M0 270 H800 V500 H0Z" fill="#b08a5a"/><path d="M0 270 H800" stroke="#4f7f45" stroke-width="10"/><path d="M0 340 Q400 320 800 344" fill="none" stroke="#9a7648" stroke-width="8"/>${mtn}${magma}${lava}${smoke}${sparks}${chip(636, 436, '마그마', 36, '#b91c1c')}${p >= 1 ? chip(176, 130, '꼭대기에 움푹한', 34, '#047857') + chip(176, 176, '분화구가 생겼어요', 34, '#047857') : chip(160, 150, '땅속 깊은 곳', 34)}`, '땅속 마그마가 땅 위로 분출해 화산이 만들어지는 모형');
    }
    const hookArt = () => svg(`${sky()}${sun(706, 80)}${BODY.popo}${flank}${ground}${cloudShape(402, 104, .5, '#b9b4ae')}${cloudShape(438, 62, .7, '#a8a29e')}${chip(150, 80, '먼 나라의 산', 36)}`, '꼭대기에서 연기가 나오는 산');
    const FIRST = ['모든 산에서 연기가 날 수 있어요', '땅속에서 뭔가 나온 산은 달라요', '높은 산에서만 연기가 나요', '아직 잘 모르겠어요'];
    const CR = [['Y', '움푹 파인 곳이 있어요'], ['N', '없어요']];
    const WH = ['이름을 들어 봐서', '땅속에서 뭔가 나온 산 같아서', '산은 꼭대기가 뾰족해서', G];
    const MTS = ['halla', 'seorak', 'baek'].map(k => ({ k, btn: `⛰️ ${NAME[k]}`, q: `<em>${NAME[k]}</em> 꼭대기에는 움푹 파인 곳이 있을까요?`, picks: CR, whys: WH, go: '☁️ 구름 걷기', ans: [k === 'seorak' ? 'N' : 'Y'], ms: 3400, play: p => mount(k, p), result: { name: NAME[k], what: k === 'seorak' ? '분화구가 없어요' : '분화구가 있어요', note: k === 'seorak' ? '화산이 아닌 산' : '화산' } }));
    const BORN = [
      { k: 'born', btn: '🌋 땅속 들여다보기', q: '땅속의 <em>마그마</em>가 땅 위로 뿜어져 나오면, 산꼭대기는?', picks: [['H', '움푹 파인 곳이 생겨요'], ['S', '뾰족하게 솟아요'], ['N', '아무 일도 없어요']], whys: ['물질이 나온 구멍이 남아서', '아래에서 밀어 올려서', '땅속 일은 겉과 상관없어서', G], go: '🌋 분출 보기', ans: ['H'], ms: 6200, play: erupt, result: { name: '마그마 분출', what: '산이 되고 분화구가 남았어요', note: '이렇게 생긴 지형이 화산' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>높은 산</em>은 모두 화산이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['설악산에는 분화구가 있었나요?'], why: '맞아요! 높이가 아니라 <em>마그마가 분출했는지</em>가 중요해요.', art: s => s ? mount('seorak', 1) : talk('“높은 산은', '다 화산이야.”') },
      { q: '친구가 말해요. “<em>한라산</em>은 마그마가 분출해서 만들어진 산이야.” 맞을까요?', opts: yesNo, ans: yesNo[0], keepOrder: true, cls: 'c2', hints: ['한라산 꼭대기에는 무엇이 있었나요?'], why: '맞아요! 한라산은 <em>화산</em>이에요. 꼭대기의 분화구에 물이 고이기도 해요.', art: s => s ? mount('halla', 1) : talk('“한라산은', '화산이야.”') },
    ];
    const Q_PRAC = [
      { q: '<em>마그마가 분출</em>하여 만들어진 지형을 무엇이라고 할까요?', opts: ['화산', '강', '언덕'], ans: '화산', hints: ['오늘 견준 산의 이름이에요.'], why: '맞아요! <em>화산</em>이에요.', art: s => s ? erupt(1) : note(['마그마가 분출해', '만들어진 지형']) },
      { q: '화산 꼭대기에 <em>움푹 파인 곳</em>의 이름은?', opts: ['분화구', '마그마', '골짜기'], ans: '분화구', hints: ['마그마가 나온 구멍이에요.'], why: '맞아요! <em>분화구</em>예요. 물이 고여 호수가 되기도 해요.', art: s => mount('baek', s ? 1 : .99) },
      { q: '<em>화산이 아닌 산</em>은?', opts: ['설악산', '한라산', '백두산'], ans: '설악산', hints: ['분화구가 없었던 산이에요.'], why: '맞아요! <em>설악산</em>은 마그마가 분출해 생긴 산이 아니에요.', art: s => s ? mount('seorak', 1) : note(['한라산 · 백두산 · 설악산']) },
    ];
    window.SROOM.add({
      id: 's4133', labStep: 2, reviewLabel: '🔍 산꼭대기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 어떤 산은 꼭대기에서 <em>연기</em>가 나요! 보통 산과 무엇이 다를까?`, sub: '산꼭대기를 살펴봐요!' }),
        S_.first({ art: hookArt, q: '연기가 나는 산은 <em>무엇이 다를까요</em>?', opts: FIRST }),
        S_.trials({ key: 'mt', cols: 'c3', head: '우리나라 산 꼭대기가 <em>구름</em>에 가려졌어요. 하나씩 걷어 봐요.', art: () => hookArt(), thumb: k => thumbOf(mount(k, 1)), cases: MTS, after: conclude('한라산과 백두산에는 움푹 파인 곳이 있고, 설악산에는 없어요.') }),
        S_.trials({ key: 'born', head: '그 <em>움푹 파인 곳</em>은 어떻게 생겼을까요?', art: () => erupt(0), thumb: () => thumbOf(erupt(1)), cases: BORN, after: conclude('땅속의 마그마가 분출해 화산이 만들어지고, 나온 곳에 분화구가 남아요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>마그마</em>는 땅속 깊은 곳에서 암석이 열에 녹아 있는 물질이에요.', '마그마가 분출하여 만들어진 지형이 <em>화산</em>이에요.', '화산 꼭대기에는 대부분 <em>분화구</em>가 있어요. 물이 고이기도 해요.', '우리나라의 한라산, 백두산, 울릉도, 독도도 <em>화산</em>이에요.'], art: i => [erupt(.3), erupt(1), mount('baek', 1), mount('halla', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>화산과 화산이 아닌 산</em>을 가려내는 방법을 말해 봐요.', wonders: ['화산에서는 무엇이 나올까?', '화산은 지금도 분출할까?', '바닷속에도 화산이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 화산을 알아보게 됐어요!`,
      qNames: { m0: '높으면 화산?', m1: '한라산', p0: '화산이라는 말', p1: '분화구', p2: '화산 아닌 산' },
      preds: predsOf([['mt', MTS], ['born', BORN]]),
      talk: ['가족 사진이나 지도에서 산꼭대기를 보고 화산인지 함께 맞혀 볼까?', '“화산인지 어떻게 알 수 있어?”'],
      limits: ['산 그림은 꼭대기의 차이가 잘 보이게 그렸어요. 실제 모습은 사진으로도 함께 봐요.', '독도처럼 오랜 시간 깎여 분화구가 사라진 화산도 있고, 꼭대기가 파여 있지 않은 화산도 있어요.', '땅속 그림은 자른 모형이에요. 실제 분출은 모양이 여러 가지예요.'],
    });
  }

  /* =========================================================
     s4134 화산 분출물, 화산 활동 모형 [4과11-02]
     ========================================================= */
  if (has('s4134')) {
    const volcano = (o = {}) => {
      const t = o.t == null ? 1 : o.t, hi = o.hi;
      const dim = k => hi && hi !== k ? .28 : 1;
      const plume = `<g opacity="${dim('gas')}">${cloudShape(392, 118, .7 * t, '#c9c4bf')}${cloudShape(452, 74, .95 * t, '#b4aea9')}${cloudShape(352, 62, .75 * t, '#d6d2ce')}</g>`;
      const ash = `<g opacity="${dim('ash') * t}" fill="#6b6560">${Array.from({ length: 70 }, (_, i) => `<circle cx="${470 + (i * 43) % 250}" cy="${70 + (i * 29) % 190 + ((i * 43) % 250) * .24}" r="${1.8 + i % 3}"/>`).join('')}</g>`;
      const rocks = `<g opacity="${dim('rock') * t}">${[[236, 150, 1.2, 10], [180, 214, .9, 80], [300, 92, .7, 140], [152, 300, 1, 200], [590, 292, 1.1, 40], [660, 352, .8, 110]].map(([x, y, s, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-18 6 L-12 -14 L6 -18 L20 -4 L12 16 L-6 18Z" fill="#6e5a4c" stroke="#3f332b" stroke-width="3" ${RJ}/>`).join('')}</g>`;
      const lava = `<g opacity="${dim('lava')}" fill="none" ${RJ}><path d="M386 190 C360 240 350 268 322 300 C296 330 300 372 ${f(300 - 70 * t)} ${f(lerp(300, 440, t))}" stroke="#ef4444" stroke-width="18"/><path d="M416 192 C440 240 432 280 470 320 C502 354 490 396 ${f(470 + 90 * t)} ${f(lerp(320, 440, t))}" stroke="#ef4444" stroke-width="14"/><path d="M386 190 C360 240 350 268 322 300 C296 330 300 372 ${f(300 - 70 * t)} ${f(lerp(300, 440, t))}" stroke="#fbbf24" stroke-width="5"/></g>`;
      return `<path d="M90 450 C220 396 300 262 364 184 Q400 210 438 184 C500 262 590 396 720 450Z" fill="#6f5a4b" stroke="#453629" stroke-width="6" ${RJ}/><path d="M364 184 Q400 214 438 184 Q400 170 364 184Z" fill="#f97316"/>${lava}${plume}${ash}${rocks}<path d="M-160 446 H960 V500 H-160Z" fill="#8a7a66"/>`;
    };
    // 분출물 하나 크게 보기
    const lens = (inner, p) => `<g transform="translate(636 250) scale(${f(ease(seg(p, .1, .45)))})"><clipPath id="ldz${uid}"><circle r="134"/></clipPath><circle r="134" fill="#fff"/><g clip-path="url(#ldz${uid})">${inner}</g><circle r="134" fill="none" stroke="#475569" stroke-width="10"/></g>`;
    const ZOOM = {
      gas: p => `${[0, 1, 2, 3, 4].map(i => { const u = (p * 1.4 + i * .2) % 1; return cloudShape(Math.sin(i * 2.4) * 48 * u, 118 - u * 210, .28 + .4 * u, '#cfd6dd', .92); }).join('')}`,
      lava: p => `<rect x="-140" y="-140" width="280" height="280" fill="#57413a"/><path d="M-140 ${f(-60)} C-70 -90 -30 -20 40 -36 C90 -48 110 -10 140 -20 V${f(30 + 60 * seg(p, .3, 1))} C90 ${f(70 + 40 * seg(p, .3, 1))} 30 40 -20 ${f(60 + 60 * seg(p, .3, 1))} C-70 100 -100 50 -140 70Z" fill="#ef4444"/><path d="M-120 -30 C-60 -50 -20 10 60 -4 M-80 30 C-30 16 20 40 96 26" fill="none" stroke="#fbbf24" stroke-width="12" ${RJ}/>`,
      ash: () => `<rect x="-140" y="-140" width="280" height="280" fill="#f8fafc"/><path d="M-110 90 C-60 20 -30 0 6 4 C50 8 74 52 112 90Z" fill="#b8b5b0" stroke="#8a8681" stroke-width="4"/>${Array.from({ length: 150 }, (_, i) => { const x = -96 + (i * 47) % 192, top_ = 4 + Math.abs(x) * .78; return `<circle cx="${x}" cy="${f(top_ + (i * 19) % Math.max(8, 88 - top_))}" r="${1.4 + i % 3 * .7}" fill="${i % 3 ? '#8f8b86' : '#d9d6d2'}"/>`; }).join('')}`,
      rock: () => `<rect x="-140" y="-140" width="280" height="280" fill="#f8fafc"/>${[[-48, -32, 2.6, 15], [50, 6, 1.9, 100], [-30, 66, 1.3, 210], [42, -68, 1, 300], [70, 72, .7, 40]].map(([x, y, s, r]) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-18 6 L-12 -14 L6 -18 L20 -4 L12 16 L-6 18Z" fill="#6e5a4c" stroke="#3f332b" stroke-width="${f(3 / s + .5)}" ${RJ}/><circle cx="${x + 6}" cy="${y - 4}" r="${f(3 * s)}" fill="#4d3d33"/>`).join('')}`,
    };
    const ITEM = { gas: ['화산 가스', '기체', 'G', '대부분 수증기예요'], lava: ['용암', '액체', 'L', '뜨거워 불을 내기도 해요'], ash: ['화산재', '고체', 'S', '아주 작은 돌가루예요'], rock: ['화산 암석 조각', '고체', 'S', '크기와 모양이 여러 가지'] };
    function show(k, p) {
      return svg(`${sky('#e8eef6')}<g transform="translate(-130 0)">${volcano({ hi: k })}</g>${lens(ZOOM[k](p), p)}${chip(636, 72, ITEM[k][0], 40)}${p >= 1 ? chip(636, 440, `${ITEM[k][1]} 상태`, 40, '#047857') : ''}`, `화산에서 나오는 ${ITEM[k][0]} 크게 보기`);
    }
    // 쿠킹 컵 + 알루미늄 포일 + 마시멜로 모형
    function model(p, bare) {
      const heat = seg(p, .02, .18), swell = ease(seg(p, .18, .5)), flow = ease(seg(p, .42, .9)), smoke = seg(p, .25, .9);
      const foil = `<path d="M230 392 C290 368 326 268 354 222 Q366 206 372 216 L392 232 L410 214 L432 222 Q446 218 450 232 C478 280 512 370 570 392Z" fill="#cfd6de" stroke="#7d8896" stroke-width="5" ${RJ}/><path d="M290 372 l30 -46 l-10 -10 l32 -52 M512 376 l-34 -40 l12 -16 l-30 -56 M356 368 l16 -50 l-12 -22 l18 -38 M442 372 l-8 -58 l14 -20 M254 388 l40 -20 M546 388 l-40 -22" fill="none" stroke="#f4f6f8" stroke-width="6" ${RJ}/>`;
      const bubble = swell > 0 ? `<path d="M366 228 C${f(358 - 14 * swell)} ${f(216 - 46 * swell)} ${f(390)} ${f(210 - 62 * swell)} 402 ${f(214 - 40 * swell)} C${f(426 + 16 * swell)} ${f(204 - 50 * swell)} ${f(448 + 10 * swell)} ${f(226 - 24 * swell)} 436 230 C420 244 382 244 366 228Z" fill="#fb7185" stroke="#be123c" stroke-width="4" ${RJ}/>` : '';
      const goo = flow > 0 ? `<g fill="none" stroke="#fb7185" ${RJ}><path d="M374 228 C346 252 352 290 326 ${f(lerp(252, 330, flow))}" stroke-width="22"/><path d="M430 228 C452 260 444 300 ${f(468 + 30 * flow)} ${f(lerp(250, 368, flow))}" stroke-width="18"/><path d="M400 236 C396 260 406 270 402 ${f(lerp(244, 306, flow))}" stroke-width="14"/></g><ellipse cx="${f(498)}" cy="392" rx="${f(52 * seg(flow, .7, 1))}" ry="${f(10 * seg(flow, .7, 1))}" fill="#fb7185"/>` : '';
      const puffs = smoke > 0 && p < 1 ? [0, 1, 2, 3].map(i => { const u = (smoke * 2 + i * .25) % 1; return cloudShape(402 + Math.sin(i * 3) * 34 * u, 180 - u * 150, .2 + .38 * u, '#c3c9d0', .9 * (1 - u * .6)); }).join('') : p >= 1 ? cloudShape(410, 96, .5, '#c3c9d0', .85) : '';
      const stove = `<ellipse cx="400" cy="398" rx="206" ry="26" fill="#d9dee5" stroke="#8b95a3" stroke-width="5"/><ellipse cx="400" cy="394" rx="180" ry="18" fill="#eef1f5"/><path d="M180 412 H620 L600 470 Q596 480 582 480 H218 Q204 480 200 470Z" fill="#475569" stroke="#1f2937" stroke-width="5" ${RJ}/><rect x="212" y="420" width="376" height="12" rx="6" fill="${heat > 0 && p < 1 ? '#f97316' : '#64748b'}"/><circle cx="548" cy="456" r="11" fill="${heat > 0 && p < 1 ? '#ef4444' : '#94a3b8'}"/>`;
      return svg(`${sky()}${stove}${foil}${goo}${bubble}${puffs}${bare ? '' : p >= 1 ? chip(650, 120, '연기가 나고', 34, '#047857') + chip(650, 168, '녹은 것이 흘렀어요', 34, '#047857') : chip(150, 100, p > 0 ? '가열 중' : '포일 화산', 36)}`, '마시멜로를 넣은 알루미늄 포일 화산 모형을 가열하기');
    }
    const real = () => svg(`${sky('#e8eef6')}${volcano({})}`, '실제 화산이 분출하는 모습 그림');
    const both = () => svg(`${sky()}<svg x="0" y="70" width="398" height="360" viewBox="120 0 560 500">${model(1, true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><svg x="402" y="70" width="398" height="360" viewBox="120 0 560 500">${real().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>${chip(200, 50, '모형', 38)}${chip(600, 50, '실제 화산', 38)}`, '화산 활동 모형과 실제 화산 견주기');
    const hookArt = () => svg(`${sky('#e8eef6')}${volcano({})}${chip(146, 100, '콰광!', 46, '#b91c1c')}`, '화산이 분출하는 모습');
    const FIRST = ['불만 뿜어져 나와요', '기체, 액체, 고체가 함께 나올 수 있어요', '뜨거운 돌만 나와요', '아직 잘 모르겠어요'];
    const ST = [['G', '기체'], ['L', '액체'], ['S', '고체']];
    const OUT = [
      ['gas', '💨 화산 가스', ['흩어져 퍼져서', '흘러내려서', '알갱이라서']],
      ['lava', '🔥 용암', ['흘러내려서', '흩어져 퍼져서', '단단해서']],
      ['ash', '🌫️ 화산재', ['작아도 알갱이라서', '연기처럼 보여서', '흘러내려서']],
      ['rock', '🪨 암석 조각', ['단단한 덩어리라서', '뜨거워서', '흘러내려서']],
    ].map(([k, btn, whys]) => ({ k, btn, q: `화산에서 나오는 <em>${ITEM[k][0]}</em>${k === 'lava' ? '은' : k === 'rock' ? '은' : k === 'ash' ? '는' : '는'} 어떤 상태일까요?`, picks: ST, whys: whys.concat(G), go: '🔍 크게 보기', ans: [ITEM[k][2]], ms: 3200, play: p => show(k, p), result: { name: ITEM[k][0], what: `${ITEM[k][1]}예요`, note: ITEM[k][3] } }));
    const MODEL = [
      { k: 'heat', btn: '♨️ 모형 가열하기', q: '마시멜로를 넣은 <em>포일 화산</em>을 가열하면?', picks: [['A', '연기가 나고 녹아 흘러나와요'], ['N', '아무 변화가 없어요'], ['C', '포일이 녹아 없어져요']], whys: ['마시멜로가 열에 녹아서', '포일 속에 숨어 있어서', '쇠는 뜨거우면 다 녹아서', G], go: '🔥 가열하기', ans: ['A'], ms: 7000, play: model, result: { name: '화산 활동 모형', what: '연기가 나고 마시멜로가 흘렀어요', note: '어른과 함께 하는 실험' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “화산 <em>모형</em>은 실제 화산과 <em>똑같아</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['모형에서 화산재나 큰 소리가 났나요?'], why: '맞아요! 실제 화산은 <em>더 여러 가지 물질</em>이 나오고 큰 소리가 나기도 해요. 모형은 비슷한 점만 보여 줘요.', art: s => s ? both() : talk('“모형이랑 진짜는', '똑같아.”') },
      { q: '친구가 말해요. “화산 가스는 <em>대부분 수증기</em>야.” 맞을까요?', opts: yesNo, ans: yesNo[0], keepOrder: true, cls: 'c2', hints: ['화산 가스 카드를 떠올려요.'], why: '맞아요! 화산 가스는 <em>대부분 수증기</em>이고 여러 기체가 섞여 있어요.', art: s => s ? show('gas', 1) : talk('“화산 가스는 거의', '수증기야.”') },
    ];
    const Q_PRAC = [
      { q: '<em>액체</em> 상태의 화산 분출물은?', opts: ['용암', '화산재', '화산 가스'], ans: '용암', hints: ['흘러내리는 것은?'], why: '맞아요! <em>용암</em>은 마그마가 땅 위로 나온 액체예요.', art: s => s ? show('lava', 1) : real() },
      { q: '모형에서 <em>흘러나온 마시멜로</em>는 실제 화산의 무엇을 나타낼까요?', opts: ['용암', '화산재', '분화구'], ans: '용암', hints: ['땅 위로 흘러내리는 것이에요.'], why: '맞아요! 흐르는 마시멜로는 <em>용암</em>, 연기는 <em>화산 가스</em>를 나타내요.', art: s => s ? both() : model(1) },
      { q: '<em>화산재</em>에 대한 설명으로 옳은 것은?', opts: ['아주 작은 돌가루예요', '나무가 타고 남은 재예요', '뜨거운 기체예요'], ans: '아주 작은 돌가루예요', hints: ['크게 보기에서 무엇이 보였나요?'], why: '맞아요! 화산재는 이름에 ‘재’가 있지만 <em>작은 돌가루</em>예요.', art: s => s ? show('ash', 1) : note(['화산재는', '무엇일까?']) },
    ];
    window.SROOM.add({
      id: 's4134', labStep: 2, reviewLabel: '🔍 분출물 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 화산이 <em>콰광!</em> 분출해요. 분화구에서는 무엇이 나올까?`, sub: '하나씩 크게 보고, 모형 화산도 만들어 봐요!' }),
        S_.first({ art: hookArt, q: '화산이 분출할 때 <em>무엇이</em> 나올까요?', opts: FIRST }),
        S_.trials({ key: 'out', cols: 'c2', head: '화산에서 나오는 것을 <em>하나씩</em> 살펴봐요.', art: () => real(), thumb: k => thumbOf(show(k, 1)), cases: OUT, after: conclude('화산에서는 기체, 액체, 고체 물질이 나와요. 이것을 화산 분출물이라고 해요.') }),
        S_.trials({ key: 'model', head: '이번에는 <em>모형 화산</em>이에요. 뜨거운 실험은 어른과 함께 해요.', art: () => model(0), thumb: () => thumbOf(model(1)), cases: MODEL, after: conclude('모형의 연기는 화산 가스, 흐르는 마시멜로는 용암을 나타내요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['화산이 분출할 때 나오는 물질이 <em>화산 분출물</em>이에요.', '<em>화산 가스</em>는 기체예요. 대부분 수증기예요.', '<em>용암</em>은 마그마가 땅 위로 분출해 흐르는 액체예요.', '<em>화산재</em>와 <em>화산 암석 조각</em>은 고체예요.', '화산마다 나오는 물질이 다를 수 있어요.'], art: i => i === 0 ? real() : i === 1 ? show('gas', 1) : i === 2 ? show('lava', 1) : i === 3 ? show('rock', 1) : both() }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>모형과 실제 화산</em>의 같은 점과 다른 점을 말해 봐요.', wonders: ['용암이 식으면 무엇이 될까?', '화산재는 얼마나 멀리 갈까?', '화산 근처에 사람이 살까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 화산 분출물을 모두 알아냈어요!`,
      qNames: { m0: '모형과 실제', m1: '화산 가스', p0: '액체 분출물', p1: '마시멜로', p2: '화산재' },
      preds: predsOf([['out', OUT], ['model', MODEL]]),
      talk: ['탄산음료 병 속처럼 눈에 안 보이던 기체가 나오는 걸 함께 찾아볼까?', '“모형 화산이 진짜랑 다른 점은 뭐였어?”'],
      limits: ['가열 실험은 뜨겁고 위험해요. 직접 할 때는 어른이 보호 장비를 갖추고 해요. 실험에 쓴 마시멜로는 먹지 않아요.', '그림의 연기 기둥에는 화산 가스와 화산재가 섞여 있어요.', '화산 가스의 색과 분출 모습은 화산마다 달라요.'],
    });
  }

  /* =========================================================
     s4135 화성암 [4과11-03]
     ========================================================= */
  if (has('s4135')) {
    const SHAPE = ['M-150 40 C-160 -30 -108 -88 -40 -92 C10 -122 90 -98 112 -58 C160 -30 164 40 120 72 C90 112 0 108 -52 100 C-110 104 -142 82 -150 40Z', 'M-142 56 L-128 -36 L-62 -96 L36 -104 L120 -66 L156 14 L118 82 L20 104 L-80 96Z'];
    // kind: 'bh' 구멍 있는 현무암, 'bn' 구멍 없는 현무암, 'gg' 회색 화강암, 'gp' 분홍 화강암
    const grains = (kind, n, r) => {
      const b = kind[0] === 'b';
      const cols = b ? ['#3b4046', '#565c63', '#454a51'] : kind === 'gg' ? ['#f8fafc', '#9ca3af', '#3f3f46', '#e5e7eb', '#cbd5e1'] : ['#f9cbc4', '#f8fafc', '#52525b', '#eeb4ab', '#d6d3d1'];
      return Array.from({ length: n }, (_, i) => { const x = -160 + ((i * 97.3) % 320), y = -124 + ((i * 53.9) % 240), s = r * (.7 + (i % 4) * .22); return b ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s)}" fill="${cols[i % 3]}"/>` : `<path transform="translate(${f(x)} ${f(y)}) rotate(${(i * 47) % 360}) scale(${f(s / 10)})" d="M-10 -3 L-3 -10 L8 -7 L11 3 L3 10 L-8 8Z" fill="${cols[i % 5]}"/>`; }).join('');
    };
    const holes = k => k === 'bh' ? [[-84, -20, 14], [-20, -60, 10], [44, -34, 17], [96, 14, 11], [20, 40, 13], [-58, 52, 9], [70, 66, 8], [-110, 30, 7], [-10, 0, 7], [66, -72, 7], [-44, -12, 5], [112, -20, 6]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * .82)}" fill="#17191d" stroke="#6b7178" stroke-width="2.5"/>`).join('') : '';
    const rockBody = (k, sh = 0) => `<clipPath id="ldr${k}${++uid}"><path d="${SHAPE[sh]}"/></clipPath><path d="${SHAPE[sh]}" fill="${k[0] === 'b' ? '#4b5157' : k === 'gg' ? '#dfe2e6' : '#f2d5cf'}"/><g clip-path="url(#ldr${k}${uid})">${grains(k, k[0] === 'b' ? 260 : 190, k[0] === 'b' ? 3.2 : 13)}${holes(k)}</g><path d="${SHAPE[sh]}" fill="none" stroke="#2f3338" stroke-width="5" ${RJ}/><path d="M-116 -30 Q-70 -84 -6 -86" fill="none" stroke="#fff" stroke-width="10" opacity=".35" ${RJ}/>`;
    const rock = (k, x, y, s, sh) => `<g transform="translate(${x} ${y}) scale(${s})">${rockBody(k, sh == null ? (k === 'bn' || k === 'gp' ? 1 : 0) : sh)}</g>`;
    const SAMPLES = [['s1', '1번', 'bh'], ['s2', '2번', 'gg'], ['s3', '3번', 'bn'], ['s4', '4번', 'gp']];
    // 확대경으로 보기
    function look(k, n, p) {
      const t = ease(seg(p, .1, .7)), cx = lerp(700, 560, t), cy = lerp(110, 250, t), big = k[0] === 'b';
      const lensId = 'ldm' + (++uid);
      const inner = `<g transform="scale(2.4)">${rockBody(k, k === 'bn' || k === 'gp' ? 1 : 0)}</g>`;
      return svg(`${sky()}<ellipse cx="240" cy="392" rx="200" ry="24" fill="#e2e8f0"/><path d="M52 372 H428 L450 420 H30Z" fill="#fff" stroke="#cbd5e1" stroke-width="4"/>${rock(k, 240, 282, 1.05)}<clipPath id="${lensId}"><circle cx="${f(cx)}" cy="${f(cy)}" r="140"/></clipPath><g opacity="${f(seg(p, .1, .3))}"><circle cx="${f(cx)}" cy="${f(cy)}" r="140" fill="#fff"/><g clip-path="url(#${lensId})"><g transform="translate(${f(cx)} ${f(cy)})">${inner}</g></g><circle cx="${f(cx)}" cy="${f(cy)}" r="140" fill="none" stroke="#475569" stroke-width="12"/><path d="M${f(cx + 100)} ${f(cy + 100)} l54 54" stroke="#8a5a2b" stroke-width="30" ${RJ}/></g>${chip(110, 66, n, 44)}${p >= 1 ? chip(400, 476, big ? '알갱이가 작아서 잘 안 보여요' : '알갱이가 커서 잘 보여요', 36, '#047857') : ''}`, `${n} 암석을 확대경으로 관찰하기`);
    }
    const four = (groups) => svg(`${sky()}${groups ? `<rect x="24" y="66" width="360" height="410" rx="24" fill="#fff" stroke="#64748b" stroke-width="4" stroke-dasharray="14 9"/><rect x="416" y="66" width="360" height="410" rx="24" fill="#fff" stroke="#64748b" stroke-width="4" stroke-dasharray="14 9"/>${rock('bh', 204, 176, .7)}${rock('bn', 204, 370, .7)}${rock('gg', 596, 176, .7)}${rock('gp', 596, 370, .7)}${chip(204, 46, '알갱이가 작아요', 34)}${chip(596, 46, '알갱이가 커요', 34)}` : SAMPLES.map(([, n, k], i) => `${rock(k, i % 2 ? 580 : 220, i < 2 ? 140 : 366, .68)}${chip(i % 2 ? 428 : 68, i < 2 ? 80 : 306, n, 38)}`).join('')}`, groups ? '알갱이 크기로 나눈 두 무리의 암석' : '번호를 붙인 네 가지 암석');
    const twoRocks = hi => svg(`${sky()}${rock('bh', 210, 258, .98)}${rock('gg', 590, 258, .98)}${chip(210, 80, '현무암', 46, hi === 0 ? '#b91c1c' : '#1d3b57')}${chip(590, 80, '화강암', 46, hi === 1 ? '#b91c1c' : '#1d3b57')}${chip(210, 436, '작은 알갱이 · 어두운색', 30)}${chip(590, 436, '큰 알갱이 · 밝은색', 30)}`, '현무암과 화강암');
    // 돌하르방, 맷돌, 첨성대
    const HARU = `<g ${RJ}><path d="M330 430 C316 360 318 300 336 262 C318 240 322 180 344 156 L456 156 C478 180 482 240 464 262 C482 300 484 360 470 430Z" fill="#565b61" stroke="#2f3338" stroke-width="5"/><path d="M322 150 C330 96 362 82 400 82 C438 82 470 96 478 150 Q440 166 400 164 Q360 166 322 150Z" fill="#4b5056" stroke="#2f3338" stroke-width="5"/><path d="M316 152 Q400 178 484 152" fill="none" stroke="#2f3338" stroke-width="9"/><ellipse cx="374" cy="194" rx="19" ry="17" fill="#6b7178" stroke="#2f3338" stroke-width="4"/><ellipse cx="426" cy="194" rx="19" ry="17" fill="#6b7178" stroke="#2f3338" stroke-width="4"/><path d="M400 204 C394 222 384 232 386 238 Q400 246 414 238 C416 232 406 222 400 204Z" fill="#62686f" stroke="#2f3338" stroke-width="3.5"/><path d="M376 254 Q400 262 424 254" fill="none" stroke="#2f3338" stroke-width="5"/><path d="M338 300 C372 294 404 302 420 318 C408 326 376 322 344 326Z M462 334 C430 330 400 340 384 356 C398 364 428 360 458 362Z" fill="#62686f" stroke="#2f3338" stroke-width="4"/><path d="M420 318 l-14 4 M416 326 l-14 2 M384 356 l15 -1 M390 364 l13 -4" stroke="#2f3338" stroke-width="3"/>${[[350, 224], [452, 232], [362, 282], [440, 290], [344, 372], [398, 392], [450, 406], [380, 118], [436, 126], [352, 410], [414, 274], [356, 130]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${4 + i % 3}" ry="${3 + i % 3}" fill="#1f2328"/>`).join('')}</g>`;
    const MILL = `<g ${RJ}><path d="M222 330 C222 372 302 396 400 396 C498 396 578 372 578 330 V382 C578 424 498 448 400 448 C302 448 222 424 222 382Z" fill="#4b5056" stroke="#2f3338" stroke-width="5"/><ellipse cx="400" cy="330" rx="178" ry="56" fill="#5d636a" stroke="#2f3338" stroke-width="5"/><path d="M262 236 V300 C262 326 324 344 400 344 C476 344 538 326 538 300 V236Z" fill="#565b61" stroke="#2f3338" stroke-width="5"/><ellipse cx="400" cy="236" rx="138" ry="42" fill="#686e75" stroke="#2f3338" stroke-width="5"/><ellipse cx="370" cy="232" rx="24" ry="9" fill="#1f2328"/><path d="M516 262 L560 252 L560 160" fill="none" stroke="#8a5a2b" stroke-width="22"/>${[[290, 292], [340, 318], [420, 304], [470, 322], [506, 290], [260, 392], [340, 420], [430, 418], [520, 402], [300, 232], [446, 226], [414, 258], [240, 340], [556, 336]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${4 + i % 3}" ry="${3 + i % 2}" fill="#23272c"/>`).join('')}</g>`;
    const CHEOM = (() => { const W = [208, 200, 190, 178, 166, 152, 140, 130, 122, 118, 116, 116, 118]; let s = `<rect x="284" y="432" width="232" height="30" fill="#dcd8cf" stroke="#6b665c" stroke-width="4"/>`; W.forEach((w, i) => { const y = 410 - i * 25; s += `<rect x="${400 - w / 2}" y="${y}" width="${w}" height="24" rx="6" fill="${i % 2 ? '#e8e4da' : '#dedacf'}" stroke="#6b665c" stroke-width="3.5"/>${Array.from({ length: 3 }, (_, j) => `<path d="M${400 - w / 2 + (j + 1) * w / 4 + (i % 2) * 12} ${y + 2} v20" stroke="#6b665c" stroke-width="2.5"/>`).join('')}${Array.from({ length: 16 }, (_, j) => `<circle cx="${400 - w / 2 + 8 + (j * 37 + i * 13) % (w - 16)}" cy="${y + 5 + (j * 7) % 15}" r="2" fill="${j % 3 ? '#77736b' : '#4b4740'}"/>`).join('')}`; }); s += `<rect x="378" y="228" width="44" height="46" fill="#3b3730" stroke="#6b665c" stroke-width="5"/>${[0, 1].map(i => `<rect x="${328 + i * 6}" y="${86 - i * 22}" width="${144 - i * 12}" height="20" rx="3" fill="#e3dfd4" stroke="#6b665c" stroke-width="3.5"/>`).join('')}`; return `<g ${RJ}>${s}</g>`; })();
    const THING = { haru: ['돌하르방', HARU, 'bh'], mill: ['맷돌', MILL, 'bh'], cheom: ['첨성대', CHEOM, 'gg'] };
    function made(k, p) {
      const [n, art_, kind] = THING[k], t = ease(seg(p, .15, .7)), big = kind[0] === 'b';
      const id = 'ldt' + (++uid);
      return svg(`${sky()}<path d="M0 462 H800 V500 H0Z" fill="#c9bfa8"/>${n === '첨성대' ? `<g transform="translate(-100 0)">${art_}</g>` : `<g transform="translate(-110 0)">${art_}</g>`}<g opacity="${f(t)}"><clipPath id="${id}"><circle cx="646" cy="230" r="124"/></clipPath><circle cx="646" cy="230" r="124" fill="#fff"/><g clip-path="url(#${id})"><g transform="translate(646 230) scale(2)">${rockBody(kind, 0)}</g></g><circle cx="646" cy="230" r="124" fill="none" stroke="#475569" stroke-width="10"/></g>${chip(130, 58, n, 42)}${p >= 1 ? chip(646, 412, big ? '현무암' : '화강암', 46, '#047857') : ''}`, `${n}을 이루는 암석 살펴보기`);
    }
    const thingArt = k => svg(`${sky()}<path d="M0 462 H800 V500 H0Z" fill="#c9bfa8"/>${THING[k][1]}${chip(160, 58, THING[k][0], 42)}`, THING[k][0]);
    const hookArt = () => thingArt('haru');
    const FIRST = ['땅속의 마그마가 굳어 생긴 돌이에요', '흙이 물에 쌓여 굳은 돌이에요', '사람이 만든 돌이에요', '아직 잘 모르겠어요'];
    const SIZE = [['S', '작아서 잘 안 보여요'], ['B', '커서 잘 보여요']];
    const OBS = SAMPLES.map(([k, n, kind]) => ({ k, btn: `🪨 ${n}`, q: `<em>${n}</em> 암석의 알갱이는 어느 쪽일까요?`, picks: SIZE, whys: ['색이 어두워 보여서', '색이 밝아 보여서', '얼룩무늬가 보여서', G], go: '🔍 확대경 대기', ans: [kind[0] === 'b' ? 'S' : 'B'], ms: 2800, play: p => look(kind, n, p), result: { name: n, what: kind[0] === 'b' ? '알갱이가 작아요' : '알갱이가 커요', note: kind === 'bh' ? '어두운색, 구멍이 있어요' : kind === 'bn' ? '어두운색, 구멍이 없어요' : '밝은색' } }));
    const RK = [['B', '현무암'], ['G', '화강암']];
    const USE = Object.keys(THING).map(k => ({ k, btn: `🏛️ ${THING[k][0]}`, q: `<em>${THING[k][0]}</em>의 돌은 현무암일까요, 화강암일까요?`, picks: RK, whys: ['색이 어두워서', '색이 밝아서', '작은 구멍이 보여서', G], go: '🔍 돌 살펴보기', ans: [THING[k][2][0] === 'b' ? 'B' : 'G'], ms: 2800, play: p => made(k, p), result: { name: THING[k][0], what: THING[k][2][0] === 'b' ? '현무암이에요' : '화강암이에요', note: THING[k][2][0] === 'b' ? '어두운색, 작은 알갱이' : '밝은색, 큰 알갱이' } }));
    const Q_MYTH = [
      { q: '친구가 말해요. “현무암에는 <em>모두 구멍</em>이 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['3번 암석을 떠올려요.'], why: '맞아요! <em>구멍이 없는 현무암</em>도 있어요. 3번처럼요.', art: s => s ? look('bn', '3번', 1) : talk('“현무암은 다', '구멍이 있어.”') },
      { q: '친구가 말해요. “화성암을 나눌 때는 <em>알갱이 크기</em>를 살펴볼 수 있어.” 맞을까요?', opts: yesNo, ans: yesNo[0], keepOrder: true, cls: 'c2', hints: ['확대경으로 무엇을 견주었나요?'], why: '맞아요! <em>알갱이의 크기</em>로 두 무리로 나눌 수 있어요. 색은 성분에 따라 여러 가지예요.', art: s => s ? four(true) : talk('“알갱이 크기를', '보면 돼.”') },
    ];
    const Q_PRAC = [
      { q: '<em>마그마가 굳어져</em> 만들어진 암석은?', opts: ['화성암', '모래', '화산재'], ans: '화성암', hints: ['현무암과 화강암을 함께 부르는 이름이에요.'], why: '맞아요! <em>화성암</em>이에요.', art: s => s ? twoRocks(-1) : note(['마그마가 굳어져', '만들어진 암석']) },
      { q: '알갱이가 <em>크고 색이 밝은</em> 화성암은?', opts: ['화강암', '현무암'], ans: '화강암', cls: 'c2', keepOrder: true, hints: ['2번과 4번 암석이에요.'], why: '맞아요! <em>화강암</em>이에요. 반짝이는 알갱이도 보여요.', art: s => s ? twoRocks(1) : note(['큰 알갱이', '밝은색']) },
      { q: '<em>돌하르방</em>을 만든, 작은 알갱이의 어두운색 암석은?', opts: ['현무암', '화강암'], ans: '현무암', cls: 'c2', keepOrder: true, hints: ['제주에 많은 돌이에요.'], why: '맞아요! <em>현무암</em>이에요.', art: s => s ? made('haru', 1) : thingArt('haru') },
    ];
    window.SROOM.add({
      id: 's4135', labStep: 2, reviewLabel: '🔍 네 암석 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 제주의 <em>돌하르방</em>은 까맣고 구멍이 송송! 이 돌은 어디에서 왔을까?`, sub: '여러 암석을 확대경으로 살펴봐요!' }),
        S_.first({ art: hookArt, q: '이런 돌은 <em>어떻게</em> 생겨났을까요?', opts: FIRST }),
        S_.trials({ key: 'obs', cols: 'c2', head: '마그마가 굳은 암석 <em>네 개</em>예요. 알갱이를 관찰해요.', art: () => four(false), thumb: k => thumbOf(look(SAMPLES.find(s => s[0] === k)[2], SAMPLES.find(s => s[0] === k)[1], 1)), cases: OBS, after: done => { api.add(`<div style="width:100%;aspect-ratio:8/5">${four(true)}</div>`); conclude('1·3번은 알갱이가 작은 무리, 2·4번은 알갱이가 큰 무리로 나눌 수 있어요.')(done); } }),
        S_.trials({ key: 'use', cols: 'c3', head: '우리 주변의 돌은 <em>어느 암석</em>일까요?', art: () => note(['돌하르방 · 맷돌 · 첨성대', '하나를 골라요']), thumb: k => thumbOf(made(k, 1)), cases: USE, after: conclude('돌하르방과 맷돌은 현무암, 첨성대는 화강암으로 만들었어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['마그마가 굳어져 만들어진 암석을 <em>화성암</em>이라고 해요.', '<em>현무암</em>은 알갱이가 작고 색이 어두워요. 구멍이 있는 것도, 없는 것도 있어요.', '<em>화강암</em>은 알갱이가 크고 색이 밝아요. 분홍빛이나 회색빛도 있어요.', '두 암석은 <em>알갱이 크기</em>로 나눌 수 있어요.'], art: i => [twoRocks(-1), twoRocks(0), twoRocks(1), four(true)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => twoRocks(-1), opts: FIRST, q: '<em>현무암과 화강암</em>이 어떻게 다른지 말해 봐요.', wonders: ['알갱이 크기는 왜 다를까?', '우리 집 근처에도 화강암이 있을까?', '구멍은 왜 생겼을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 현무암과 화강암을 나눌 수 있어요!`,
      qNames: { m0: '구멍과 현무암', m1: '나누는 기준', p0: '화성암', p1: '밝은 암석', p2: '돌하르방' },
      preds: predsOf([['obs', OBS], ['use', USE]]),
      talk: ['길에서 본 돌계단이나 비석을 가까이 들여다보고 알갱이가 보이는지 찾아볼까?', '“현무암이랑 화강암은 어떻게 구별해?”'],
      limits: ['그림의 알갱이는 차이가 잘 보이게 그렸어요. 실제 암석은 직접 만져 보고 관찰해요.', '모든 돌이 화성암은 아니에요. 구멍이 있다고 모두 현무암인 것도 아니에요.'],
    });
  }

  /* =========================================================
     s4136 화산 활동과 우리 생활 [4과11-04]
     ========================================================= */
  if (has('s4136')) {
    const house = (x, y, ash = 0, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><rect x="-52" y="-58" width="104" height="58" fill="#fde9c8" stroke="#92610a" stroke-width="4"/><path d="M-68 -54 L0 -108 L68 -54Z" fill="#dc6a4a" stroke="#8c3a24" stroke-width="4"/><rect x="-16" y="-36" width="28" height="36" fill="#8a5a2b"/><rect x="22" y="-44" width="22" height="22" fill="#bfe3fb" stroke="#4d86b3" stroke-width="3"/>${ash > 0 ? `<path d="M-72 -54 L0 -${f(108 + 18 * ash)} L72 -54 L60 -54 L0 -100 L-60 -54Z" fill="#8f8b86" opacity="${f(ash)}"/>` : ''}</g>`;
    const hill = (x = 130, s = 1, glow = true) => `<g transform="translate(${x} 440) scale(${s})" ${RJ}><path d="M-190 0 C-100 -50 -60 -150 -30 -210 Q0 -190 30 -210 C60 -150 100 -50 190 0Z" fill="#6f5a4b" stroke="#453629" stroke-width="6"/>${glow ? `<path d="M-30 -210 Q0 -186 30 -210 Q0 -222 -30 -210Z" fill="#f97316"/>` : ''}</g>`;
    const ground = (c = '#8fbf73') => `<path d="M0 438 H800 V500 H0Z" fill="${c}"/>`;
    const flame = (x, y, s) => s <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${f(s)})"><path d="M-18 0 C-30 -26 -4 -34 -8 -62 C18 -46 8 -30 20 -38 C32 -18 20 0 0 2Z" fill="#f97316"/><path d="M-8 0 C-14 -16 2 -20 0 -36 C16 -24 14 -8 4 2Z" fill="#fde047"/></g>`;
    const ashfall = (p, n = 90) => `<g fill="#77716b">${Array.from({ length: n }, (_, i) => `<circle cx="${(i * 83) % 800}" cy="${f(((i * 47) % 420 + p * 460) % 440)}" r="${1.6 + i % 3}" opacity="${f(seg(p, 0, .3))}"/>`).join('')}</g>`;
    const DO = {
      lava: p => { const t = ease(seg(p, .08, .8)); return `${sky('#f3e7df')}${hill(150, 1.2)}${ground()}<path d="M150 188 C190 260 170 320 236 372 C290 414 ${f(250 + 250 * t)} 420 ${f(200 + 350 * t)} 446" fill="none" stroke="#ef4444" stroke-width="22" ${RJ}/>${[420, 470, 530, 588].map((x, i) => tree(x, 440 - (i % 2) * 8, 1.3) + flame(x, 420 - (i % 2) * 24, 1.3 * seg(t, .45 + i * .12, .75 + i * .08))).join('')}${house(700, 440)}`; },
      ash: p => { const t = seg(p, .1, .95); return `${sky('#ddd9d5')}${hill(130)}${cloudShape(150, 130, 1.3, '#9b958f')}${ground()}<path d="M0 438 H800 V${f(438 + 18 * t)} H0Z" fill="#8f8b86"/>${house(440, 440, t)}${house(620, 440, t, 1.1)}${tree(720, 440, 1.2)}${ashfall(p)}`; },
      plane: p => { const t = ease(seg(p, .1, .9)); const x = lerp(760, 540, t); return `${sky(t > .5 ? '#d7d3cf' : '#dbeafe')}${hill(120, .9)}${ground()}${cloudShape(f(150 + 180 * t), 150, 1.2 + .9 * t, '#9b958f', .92)}${cloudShape(f(100 + 250 * t), 190, .8 + .6 * t, '#8a847e', .9)}<g transform="translate(${f(x)} ${f(170 - 30 * ease(seg(p, .6, 1)))}) rotate(${f(12 * seg(p, .6, 1))})" ${RJ}><path d="M-96 6 C-84 -12 -50 -18 60 -18 L96 -46 L110 -44 L92 -6 C100 -2 98 8 88 10 L-78 16 C-92 16 -100 12 -96 6Z" fill="#f8fafc" stroke="#475569" stroke-width="4"/><path d="M-10 0 L44 44 L62 42 L34 -2Z" fill="#cbd5e1" stroke="#475569" stroke-width="4"/><path d="M-80 -6 h22" stroke="#60a5fa" stroke-width="7"/></g>`; },
      spa: p => { const t = seg(p, .1, 1); return `${sky()}${hill(150, 1)}${ground('#a9c98b')}<ellipse cx="540" cy="412" rx="200" ry="56" fill="#cbb89a" stroke="#8a6f4d" stroke-width="6"/><ellipse cx="540" cy="406" rx="170" ry="40" fill="#7fcdf5"/>${[440, 520, 610].map((x, i) => [0, 1].map(j => { const u = (t * 1.6 + i * .3 + j * .5) % 1; return `<path d="M${x} ${f(380 - u * 130)} c-20 -12 -2 -30 10 -20 c8 -20 34 -8 24 8" fill="none" stroke="#fff" stroke-width="9" opacity="${f(seg(p, .2, .4) * (1 - u))}" ${RJ}/>`; }).join('')).join('')}${[[480, 392], [600, 396]].map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.95)">${head(0, -18, 0, i ? -1 : 1)}<path d="M-30 14 Q0 2 30 14" fill="none" stroke="#f3c29b" stroke-width="12" ${RJ}/></g>`).join('')}`; },
      power: p => { const t = seg(p, .25, .9); return `${sky()}${ground('#a9c98b')}<path d="M0 462 H800 V500 H0Z" fill="#b08a5a"/><ellipse cx="250" cy="505" rx="180" ry="46" fill="#f97316"/><path d="M250 466 V${f(lerp(466, 330, ease(seg(p, .05, .4))))}" stroke="#ef4444" stroke-width="16" ${RJ}/><g ${RJ}><rect x="170" y="270" width="170" height="168" fill="#e2e8f0" stroke="#475569" stroke-width="5"/><path d="M188 270 L200 196 H236 L244 270Z M262 270 L272 218 H306 L316 270Z" fill="#cbd5e1" stroke="#475569" stroke-width="5"/></g>${cloudShape(222, 160 - 20 * t, .3 + .2 * t, '#fff', t)}${cloudShape(292, 184 - 20 * t, .25 + .2 * t, '#fff', t)}<path d="M340 350 C420 300 470 300 540 366" fill="none" stroke="#334155" stroke-width="6"/>${p > .55 ? `<path d="M424 296 l-12 30 h16 l-12 30" fill="none" stroke="#f59e0b" stroke-width="8" ${RJ}/>` : ''}${house(620, 440, 0, 1.4)}<rect x="650" y="378" width="30" height="30" fill="${t > .7 ? '#fde047' : '#bfe3fb'}" stroke="#4d86b3" stroke-width="4"/>`; },
      soil: p => { const t = ease(seg(p, .15, .9)); return `${sky()}${sun(690, 80)}${hill(130, .95, false)}${ground()}<path d="M250 402 H760 L790 470 H220Z" fill="#6b5f55" stroke="#463d35" stroke-width="5" ${RJ}/>${[0, 1, 2].map(r => Array.from({ length: 8 }, (_, i) => { const x = 280 + i * 62 + r * 6, y = 418 + r * 22; return `<g transform="translate(${x} ${y}) scale(${f(t * (.8 + r * .15))})" ${RJ}><path d="M0 0 V-26" stroke="#15803d" stroke-width="5"/><path d="M0 -14 Q-22 -14 -22 -32 Q-4 -34 0 -14Z M0 -22 Q22 -22 22 -40 Q4 -42 0 -22Z" fill="#4ade80" stroke="#15803d" stroke-width="3"/></g>`; }).join('')).join('')}${chip(500, 160, p < .15 ? '화산재가 덮인 땅' : p < 1 ? '아주 오랜 시간 뒤…' : '', 36)}`; },
    };
    const SC = { lava: ['🌲 용암', '용암이 흘러 산불이 났어요', 'H', '용암이 숲과 마을로 흘러오면?'], ash: ['🏠 화산재', '화산재가 마을을 덮었어요', 'H', '화산재가 마을에 두껍게 내리면?'], plane: ['✈️ 비행기', '비행기가 다니기 어려워졌어요', 'H', '화산재 구름이 하늘에 퍼지면, 비행기에게는?'], spa: ['♨️ 온천', '온천을 즐길 수 있어요', 'B', '화산 주변 땅속의 열로 데워진 물은?'], power: ['💡 지열 발전', '땅속 열로 전기를 만들어요', 'B', '화산 주변 땅속의 뜨거운 열은?'], soil: ['🌱 화산재 땅', '땅이 기름져 농작물이 잘 자라요', 'B', '화산재가 쌓인 땅에서 <em>오랜 시간</em>이 지나면?'] };
    const scene = (k, p) => svg(`${DO[k](p)}${p >= 1 ? chip(400, 62, SC[k][1], 38, SC[k][2] === 'B' ? '#047857' : '#b91c1c') : chip(150, 62, SC[k][0].replace(/^\S+ /, ''), 38)}`, `화산 활동과 우리 생활: ${SC[k][0].replace(/^\S+ /, '')}`);
    const HB = [['H', '피해가 돼요'], ['B', '도움이 돼요']];
    const caseOf = k => ({ k, btn: SC[k][0], q: SC[k][3], picks: HB, whys: ['아주 뜨거워서', '작은 돌가루라서', '오랜 시간 뒤에는 달라져서', G], go: '👀 지켜보기', ans: [SC[k][2]], ms: 3600, play: p => scene(k, p), result: { name: SC[k][0].replace(/^\S+ /, ''), what: SC[k][1], note: SC[k][2] === 'B' ? '이로운 점' : '피해' } });
    const AFFECT = ['lava', 'ash', 'plane', 'spa', 'power', 'soil'].map(caseOf);
    // 화산재가 날릴 때
    const room_ = (body, win) => `${sky('#fff4ec')}<rect x="40" y="40" width="720" height="420" rx="18" fill="#fff9f0" stroke="#c9a878" stroke-width="7"/><path d="M40 408 H760" stroke="#c9a878" stroke-width="7"/><g ${RJ}><rect x="80" y="90" width="230" height="190" fill="#d7d3cf" stroke="#8a5a2b" stroke-width="10"/><path d="M195 90 V280" stroke="#8a5a2b" stroke-width="8"/><g fill="#77716b">${Array.from({ length: 40 }, (_, i) => `<circle cx="${92 + (i * 53) % 206}" cy="${102 + (i * 37) % 166}" r="${2 + i % 3}"/>`).join('')}</g>${win || ''}</g>${body}`;
    const person = (x, mask) => `<g transform="translate(${x} 0)">${limb('M-22 342 C-24 372 -20 390 -24 404', 24, PANTS, PANTS_E)}${limb('M22 342 C24 372 20 390 24 404', 24, PANTS, PANTS_E)}${shoe(-28, 408, -1)}${shoe(28, 408)}${torso('M-40 262 C-26 246 26 246 40 262 L36 348 Q0 362 -36 348Z')}${limb(mask > .4 ? 'M-34 268 C-58 300 -46 320 -18 250' : 'M-34 268 C-52 296 -54 322 -52 348', 18, SHIRT, SHIRT_E)}${limb('M34 268 C52 296 54 322 52 348', 18, SHIRT, SHIRT_E)}${hand(52, 344, -6)}${head(0, 214, 0, 1)}${mask > 0 ? `<g opacity="${f(mask)}" ${RJ}><path d="M-10 220 Q10 210 30 220 L28 238 Q10 250 -8 238Z" fill="#fff" stroke="#64748b" stroke-width="3"/><path d="M-10 222 L-26 214 M30 222 L32 212" stroke="#64748b" stroke-width="2.5" fill="none"/></g>` : ''}${mask > .4 ? hand(-16, 252, 176) : hand(-52, 344, 6)}</g>`;
    const SAFE_DO = {
      window: p => { const t = ease(seg(p, .15, .9)); const tape = `<path d="M80 90 h${f(230 * t)}" stroke="#facc15" stroke-width="18"/><path d="M80 280 h${f(230 * t)}" stroke="#facc15" stroke-width="18"/><path d="M80 90 v${f(190 * t)}" stroke="#facc15" stroke-width="18"/><path d="M310 90 v${f(190 * t)}" stroke="#facc15" stroke-width="18"/><path d="M195 90 v${f(190 * t)}" stroke="#facc15" stroke-width="12"/>`; return room_(`${person(520, 0)}`, tape); },
      mask: p => room_(person(470, ease(seg(p, .2, .8)))),
      wrap: p => { const t = ease(seg(p, .15, .85)); return room_(`<g ${RJ}><rect x="420" y="360" width="260" height="48" fill="#b08a5a" stroke="#7c5a33" stroke-width="5"/><rect x="450" y="190" width="200" height="140" rx="10" fill="#334155" stroke="#0f172a" stroke-width="5"/><rect x="464" y="204" width="172" height="112" fill="#60a5fa"/><path d="M530 330 h40 l8 30 h-56z" fill="#475569"/><path d="M${f(440 - 6)} ${f(178 - 120 * (1 - t))} Q550 ${f(152 - 120 * (1 - t))} 664 ${f(178 - 120 * (1 - t))} L672 ${f(358 - 120 * (1 - t))} Q550 ${f(372 - 120 * (1 - t))} 430 ${f(358 - 120 * (1 - t))}Z" fill="#e0f2fe" opacity=".55" stroke="#7fb2d6" stroke-width="5"/><path d="M462 ${f(196 - 120 * (1 - t))} l40 110 M606 ${f(190 - 120 * (1 - t))} l36 70" stroke="#fff" stroke-width="7" opacity=".8" fill="none"/></g>`); },
    };
    const SF = { window: ['🪟 창문 틈', '창문 틈을 막아요', '화산재가 날릴 때 <em>창문 틈</em>은 어떻게 할까요?', [['Y', '테이프로 막아요'], ['N', '살짝 열어 둬요']]], mask: ['😷 코와 입', '실내에 머물고 코와 입을 막아요', '화산재가 날릴 때 <em>코와 입</em>은?', [['Y', '마스크나 천으로 막아요'], ['N', '입을 벌려 크게 숨 쉬어요']]], wrap: ['🖥️ 전자 제품', '비닐이나 랩으로 감싸요', '화산재로부터 <em>전자 제품</em>을 지키려면?', [['Y', '비닐로 감싸요'], ['N', '창가에 내놓아요']]] };
    const safe = (k, p) => svg(`${SAFE_DO[k](p)}${p >= 1 ? chip(400, 484, SF[k][1], 36, '#047857') : ''}`, `화산재 대처: ${SF[k][1]}`);
    const SAFE = Object.keys(SF).map(k => ({ k, btn: SF[k][0], q: SF[k][2], picks: SF[k][3], whys: ['화산재가 작은 돌가루라서', '숨 쉬는 데 해로워서', '바람이 통해야 해서', G], go: '👀 해 보기', ans: ['Y'], ms: 3000, play: p => safe(k, p), result: { name: SF[k][0].replace(/^\S+ /, ''), what: SF[k][1], note: '화산재 대처 방법' } }));
    const both = () => svg(`${sky()}<svg x="0" y="100" width="398" height="300" viewBox="0 0 800 500">${DO.ash(1)}</svg><svg x="402" y="100" width="398" height="300" viewBox="0 0 800 500">${DO.spa(1)}</svg>${chip(200, 70, '피해', 42, '#b91c1c')}${chip(600, 70, '이로운 점', 42, '#047857')}`, '화산 활동의 피해와 이로운 점');
    const hookArt = () => svg(`${sky('#e8eef6')}${hill(190, 1.35)}${cloudShape(190, 100, 1.1, '#9b958f')}${cloudShape(270, 70, .8, '#b4aea9')}${ground()}${house(560, 440)}${house(690, 440, 0, .9)}${tree(470, 440, 1.2)}${chip(590, 120, '화산 아래 마을', 38)}`, '분출하는 화산과 그 아래 마을');
    const FIRST = ['피해만 줘요', '피해도 주고 도움도 줘요', '우리 생활과 상관없어요', '아직 잘 모르겠어요'];
    const Q_MYTH = [
      { q: '친구가 말해요. “화산 활동은 우리에게 <em>피해만</em> 줘.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['온천과 화산재 땅을 떠올려요.'], why: '맞아요! 피해도 크지만 <em>온천, 지열 발전, 관광, 기름진 땅</em> 같은 이로운 점도 있어요.', art: s => s ? both() : talk('“화산은 피해만', '줘.”') },
      { q: '친구가 말해요. “화산재가 날리면 <em>밖에 나가 구경</em>하자.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['화산재는 작은 돌가루예요.'], why: '맞아요! 되도록 <em>실내</em>에 머물고 코와 입을 막아야 해요.', art: s => s ? safe('mask', 1) : talk('“밖에 나가', '구경하자.”') },
    ];
    const Q_PRAC = [
      { q: '화산 활동의 <em>피해</em>는 어느 것일까요?', opts: ['용암으로 생긴 산불', '온천', '건축물의 재료가 되는 암석'], ans: '용암으로 생긴 산불', hints: ['위험한 일을 골라요.'], why: '맞아요! 용암은 <em>산불</em>을 내고 마을을 덮칠 수 있어요.', art: s => s ? scene('lava', 1) : note(['피해일까,', '이로운 점일까?']) },
      { q: '화산 주변 <em>땅속의 열</em>을 이용하는 것은?', opts: ['지열 발전', '화산재 청소', '얼음 만들기'], ans: '지열 발전', hints: ['전기를 만드는 방법이에요.'], why: '맞아요! 땅속 열로 전기를 만드는 <em>지열 발전</em>이에요.', art: s => s ? scene('power', 1) : note(['땅속의 뜨거운 열']) },
      { q: '화산재가 날릴 때 <em>알맞은 행동</em>은?', opts: ['창문 틈을 막고 실내에 머물러요', '창문을 활짝 열어요', '운동장에서 뛰어놀아요'], ans: '창문 틈을 막고 실내에 머물러요', hints: ['화산재가 몸에 들어오지 않게 해요.'], why: '맞아요! <em>틈을 막고 실내</em>에 머무는 것이 좋아요.', art: s => s ? safe('window', 1) : note(['화산재가 날려요']) },
    ];
    window.SROOM.add({
      id: 's4136', labStep: 2, reviewLabel: '🔍 화산과 생활 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 화산 가까이에도 <em>사람들이 살아요</em>. 화산은 우리에게 어떤 일을 할까?`, sub: '피해와 이로운 점을 가려 봐요!' }),
        S_.first({ art: hookArt, q: '화산 활동은 우리 생활에 <em>어떤 영향</em>을 줄까요?', opts: FIRST }),
        S_.trials({ key: 'aff', cols: 'c3', head: '하나씩 골라 <em>피해</em>일지 <em>도움</em>일지 먼저 생각해요.', art: () => hookArt(), thumb: k => thumbOf(scene(k, 1)), cases: AFFECT, after: conclude('화산 활동은 우리에게 피해를 주기도 하고, 이로움을 주기도 해요.') }),
        S_.trials({ key: 'safe', cols: 'c3', head: '화산재가 날려요! <em>어떻게 대처</em>할까요?', art: () => svg(`${room_(person(520, 0))}`, '화산재가 날리는 날의 방 안'), thumb: k => thumbOf(safe(k, 1)), cases: SAFE, after: conclude('화산재가 날리면 실내에 머물고, 틈을 막고, 코와 입을 가려요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>피해</em>: 용암으로 산불이 나고, 화산재가 마을과 밭을 덮어요.', '<em>피해</em>: 화산재와 화산 가스로 숨 쉬기 힘든 병이 생기고, 비행기가 다니기 어려워요.', '<em>이로운 점</em>: 온천·관광, 지열 발전, 건축에 쓰는 암석.', '<em>이로운 점</em>: 오랜 시간이 지나면 화산재 쌓인 땅이 기름져요.', '화산 활동은 막을 수 없어요. <em>대처 방법</em>을 미리 익혀요.'], art: i => [scene('lava', 1), scene('plane', 1), scene('power', 1), scene('soil', 1), safe('window', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => both(), opts: FIRST, q: '화산 활동의 <em>피해 하나, 이로운 점 하나</em>와 대처 방법을 말해 봐요.', wonders: ['화산이 터질지 미리 알 수 있을까?', '우리나라 화산은 안전할까?', '화산재로 무엇을 만들까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 화산과 함께 사는 방법을 알았어요!`,
      qNames: { m0: '피해만 줄까', m1: '밖에 나갈까', p0: '피해 고르기', p1: '지열 발전', p2: '화산재 대처' },
      preds: predsOf([['aff', AFFECT], ['safe', SAFE]]),
      talk: ['온천이나 화산섬에 간 적이 있다면, 화산 덕분인 것을 함께 찾아볼까?', '“화산재가 날리면 우리 집에서는 뭐부터 할까?”'],
      limits: ['화산재가 땅을 기름지게 하는 데는 아주 오랜 시간이 걸려요.', '모든 온천이 화산 때문에 생긴 것은 아니에요.'],
    });
  }

  /* =========================================================
     s4137 지진과 대처 방법 [4과11-04]
     ========================================================= */
  if (has('s4137')) {
    const shake = p => p > 0 && p < .75 ? Math.sin(p * 90) * 7 * (1 - p / .75) : 0;
    const dust = p => p > .05 && p < .8 ? `<g stroke="#8a7a66" stroke-width="6" fill="none" ${RJ}><path d="M40 190 l-14 14 M60 230 l-20 6 M754 186 l14 14 M740 232 l22 6 M60 424 q-18 -6 -20 -20 M742 424 q18 -6 20 -20"/></g>` : '';
    const floor = `<path d="M0 438 H800 V500 H0Z" fill="#d9c3a0"/><path d="M0 438 H800" stroke="#a8895c" stroke-width="6"/>`;
    const lamp = p => `<g transform="translate(130 0) rotate(${f(shake(p) * 2.4)})" ${RJ}><path d="M0 0 V70" stroke="#475569" stroke-width="5"/><path d="M-40 110 Q-34 70 0 68 Q34 70 40 110Z" fill="#fde047" stroke="#b45309" stroke-width="5"/></g>`;
    const table_ = (x, w = 250) => `<g ${RJ}><rect x="${x - w / 2}" y="270" width="${w}" height="22" rx="8" fill="#c8884e" stroke="#7c4a1e" stroke-width="5"/><path d="M${x - w / 2 + 22} 292 V438 M${x + w / 2 - 22} 292 V438" stroke="#7c4a1e" stroke-width="20"/><path d="M${x - w / 2 + 22} 292 V438 M${x + w / 2 - 22} 292 V438" stroke="#c8884e" stroke-width="11"/></g>`;
    // 탁자 아래 웅크려 다리를 잡은 아이 (옆모습). legX: 잡는 탁자 다리의 x
    const crouch = legX => { const x = legX - 112; return `${limb(`M${x - 18} 392 C${x + 30} 372 ${x + 42} 404 ${x + 24} 424`, 26, PANTS, PANTS_E)}${shoe(x + 30, 430)}${limb(`M${x - 30} 396 C${x - 8} 426 ${x - 44} 426 ${x - 56} 428`, 24, PANTS, PANTS_E)}${shoe(x - 66, 430, -1)}${torso(`M${x - 46} 390 C${x - 54} 346 ${x - 6} 322 ${x + 30} 334 C${x + 50} 344 ${x + 46} 368 ${x + 24} 376 C${x + 2} 386 ${x - 4} 402 ${x - 24} 406 Q${x - 42} 406 ${x - 46} 390Z`)}${head(x + 56, 340, 18)}${limb(`M${x + 24} 356 C${x + 46} 398 ${x + 66} 388 ${x + 90} 384`, 16, SHIRT, SHIRT_E)}${hand(x + 90, 384, -90)}`; };
    const standing = (x, arms) => `${limb(`M${x - 18} 344 C${x - 22} 374 ${x - 20} 396 ${x - 24} 424`, 24, PANTS, PANTS_E)}${limb(`M${x + 18} 344 C${x + 22} 374 ${x + 20} 396 ${x + 24} 424`, 24, PANTS, PANTS_E)}${shoe(x - 28, 430, -1)}${shoe(x + 28, 430)}${torso(`M${x - 36} 266 C${x - 22} 250 ${x + 22} 250 ${x + 36} 266 L${x + 32} 350 Q${x} 364 ${x - 32} 350Z`)}${arms}${head(x, 218)}`;
    const bagUp = (x, t) => { const y = lerp(300, 150, t); return standing(x, `${limb(`M${x - 30} 272 C${x - 66} 270 ${x - 70} ${f(y + 60)} ${x - 48} ${f(y + 14)}`, 17, SHIRT, SHIRT_E)}${limb(`M${x + 30} 272 C${x + 66} 270 ${x + 70} ${f(y + 60)} ${x + 48} ${f(y + 14)}`, 17, SHIRT, SHIRT_E)}`) + `<g ${RJ}><path d="M${x - 62} ${f(y - 34)} Q${x} ${f(y - 56)} ${x + 62} ${f(y - 34)} L${x + 56} ${f(y + 14)} Q${x} ${f(y + 24)} ${x - 56} ${f(y + 14)}Z" fill="#ef4444" stroke="#991b1b" stroke-width="5"/><path d="M${x - 34} ${f(y - 26)} h68" stroke="#fca5a5" stroke-width="7"/></g>${hand(x - 48, y + 22, 180)}${hand(x + 48, y + 22, 180)}`; };
    const stairs = () => `<path d="M128 438 V408 H96 V378 H64 V348 H32 V318 H-4 V438Z" fill="#cbd5e1" stroke="#64748b" stroke-width="6" ${RJ}/><rect x="36" y="120" width="128" height="62" rx="12" fill="#15803d"/><text x="100" y="163" font-size="34" text-anchor="middle" fill="#fff">계단</text>`;
    const DO = {
      home: p => { const t = ease(seg(p, .25, .8)), j = shake(p); return `${sky('#fff4ec')}${floor}<g transform="translate(${f(j)} 0)">${lamp(p)}<g ${RJ}><rect x="640" y="150" width="120" height="288" fill="#b98a5a" stroke="#7c4a1e" stroke-width="5"/><path d="M640 222 h120 M640 298 h120" stroke="#7c4a1e" stroke-width="5"/></g>${[[660, 176, '#ef4444'], [690, 250, '#3b82f6'], [724, 176, '#22c55e']].map(([x, y, c], i) => `<rect x="${f(x - (i + 1) * 36 * seg(p, .2 + i * .1, .7))}" y="${f(y + (420 - y) * ease(seg(p, .2 + i * .1, .7)))}" width="22" height="44" rx="4" fill="${c}" transform="rotate(${f(90 * seg(p, .4 + i * .1, .7))} ${f(x - (i + 1) * 36 * seg(p, .2 + i * .1, .7) + 11)} ${f(y + (420 - y) * ease(seg(p, .2 + i * .1, .7)) + 22)})"/>`).join('')}${t < .5 ? standing(120, `${limb('M90 272 C72 300 70 322 70 348', 17, SHIRT, SHIRT_E)}${limb('M150 272 C168 300 170 322 170 348', 17, SHIRT, SHIRT_E)}${hand(70, 344, 6)}${hand(170, 344, -6)}`) : crouch(453)}${table_(350)}</g>${dust(p)}`; },
      outside: p => { const t = ease(seg(p, .2, .55)), m = ease(seg(p, .55, .95)), j = shake(p); return `${sky()}${floor}<g transform="translate(${f(j)} 0)" ${RJ}><rect x="40" y="70" width="230" height="368" fill="#cbd5e1" stroke="#64748b" stroke-width="6"/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${66 + c * 66}" y="${100 + r * 90}" width="44" height="56" fill="#bfe3fb" stroke="#4d86b3" stroke-width="4"/>`).join('')).join('')}<path d="M150 70 l-14 40 l22 30 l-18 40" fill="none" stroke="#475569" stroke-width="5" opacity="${f(seg(p, .2, .4))}"/></g>${[0, 1, 2, 3].map(i => { const u = ease(seg(p, .25 + i * .09, .65 + i * .09)); return `<path transform="translate(${f(282 + i * 16)} ${f(lerp(110 + i * 40, 424, u))}) rotate(${f(u * 260 + i * 40)})" d="M-14 -8 L10 -12 L16 6 L-6 12Z" fill="#94a3b8" stroke="#475569" stroke-width="4" opacity="${f(seg(p, .2 + i * .09, .3 + i * .09))}"/>`; }).join('')}${tree(748, 438, 1.6)}${bagUp(lerp(330, 570, m), t)}${dust(p)}`; },
      lift: p => { const t = seg(p, .15, .45), o = ease(seg(p, .62, .85)), j = shake(p); const btn = (i) => `<circle cx="${i % 2 ? 594 : 546}" cy="${168 + Math.floor(i / 2) * 44}" r="17" fill="${seg(t, i / 8, i / 8 + .12) > .5 ? '#fde047' : '#f1f5f9'}" stroke="#475569" stroke-width="4"/>${chip(i % 2 ? 594 : 546, 175 + Math.floor(i / 2) * 44, 8 - i, 20)}`; const out = ease(seg(p, .85, 1)); return `${sky('#e5e7eb')}${floor}${o > 0 ? stairs() : ''}<g transform="translate(${f(j)} 0)" ${RJ}><rect x="200" y="60" width="440" height="382" fill="#f8fafc" stroke="#475569" stroke-width="8"/><rect x="220" y="90" width="270" height="348" fill="#d9c3a0"/><rect x="220" y="90" width="${f(135 * (1 - o))}" height="348" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><rect x="${f(355 + 135 * o)}" y="90" width="${f(135 * (1 - o))}" height="348" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><rect x="516" y="136" width="108" height="200" rx="12" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => btn(i)).join('')}</g>${out > 0 ? standing(lerp(590, 164, out), `${limb(`M${f(lerp(560, 134, out))} 272 C${f(lerp(542, 116, out))} 300 ${f(lerp(540, 114, out))} 322 ${f(lerp(540, 114, out))} 348`, 17, SHIRT, SHIRT_E)}${limb(`M${f(lerp(620, 194, out))} 272 C${f(lerp(638, 212, out))} 300 ${f(lerp(640, 214, out))} 322 ${f(lerp(640, 214, out))} 348`, 17, SHIRT, SHIRT_E)}${hand(lerp(540, 114, out), 344, 6)}${hand(lerp(640, 214, out), 344, -6)}`) : standing(668, `${limb(`M638 272 C618 290 ${f(lerp(622, 650, seg(p, .05, .2)))} ${f(lerp(322, 176 + 132 * t, seg(p, .05, .2)))} ${f(lerp(638, 628, seg(p, .05, .2)))} ${f(lerp(346, 168 + 132 * t, seg(p, .05, .2)))}`, 17, SHIRT, SHIRT_E)}${limb('M698 272 C716 300 718 322 718 348', 17, SHIRT, SHIRT_E)}${hand(lerp(638, 628, seg(p, .05, .2)), lerp(344, 168 + 132 * t, seg(p, .05, .2)), 92 * seg(p, .05, .2))}${hand(718, 344, -6)}`)}${dust(p)}`; },
      school: p => { const t = ease(seg(p, .25, .75)), j = shake(p); return `${sky('#f0f9ff')}${floor}<g transform="translate(${f(j)} 0)"><g ${RJ}><rect x="70" y="80" width="330" height="140" rx="8" fill="#2f6b4f" stroke="#8a5a2b" stroke-width="12"/><path d="M100 130 q50 -16 100 0 M100 170 h140" stroke="#fff" stroke-width="6" fill="none"/></g>${t < .5 ? standing(230, `${limb('M200 272 C182 300 180 322 180 348', 17, SHIRT, SHIRT_E)}${limb('M260 272 C278 300 280 322 280 348', 17, SHIRT, SHIRT_E)}${hand(180, 344, 6)}${hand(280, 344, -6)}`) : crouch(578)}${table_(480, 240)}</g>${dust(p)}`; },
      bus: p => { const t = ease(seg(p, .15, .5)), j = shake(p); return `${sky('#dbeafe')}<g ${RJ}><rect x="30" y="50" width="740" height="420" rx="40" fill="#fef3c7" stroke="#d97706" stroke-width="9"/>${[70, 250, 430].map(x => `<rect x="${x}" y="100" width="150" height="130" rx="14" fill="#bfe3fb" stroke="#4d86b3" stroke-width="6"/>`).join('')}<path d="M30 438 H770" stroke="#a8895c" stroke-width="10"/><path d="M460 58 V436" stroke="#94a3b8" stroke-width="18"/><path d="M460 58 V436" stroke="#e2e8f0" stroke-width="6"/></g><g transform="translate(${f(j * 2)} 0)">${standing(384, `${limb(`M354 272 C330 300 328 322 328 348`, 17, SHIRT, SHIRT_E)}${limb(`M414 272 C${f(440)} ${f(lerp(300, 290, t))} ${f(440)} ${f(lerp(322, 262, t))} ${f(lerp(436, 444, t))} ${f(lerp(348, 266, t))}`, 17, SHIRT, SHIRT_E)}${hand(328, 344, 6)}${hand(lerp(436, 444, t), lerp(344, 266, t), lerp(-6, -92, t))}`)}</g>${dust(p)}`; },
      door: p => { const t = ease(seg(p, .15, .6)), m = ease(seg(p, .6, .95)); return `${sky('#fff4ec')}${floor}<g ${RJ}><rect x="480" y="92" width="190" height="346" fill="#bfe3fb" stroke="#7c4a1e" stroke-width="12"/><path d="M486 438 Q575 396 664 438Z" fill="#8fbf73"/><path d="M486 98 L${f(486 + 178 * (1 - t * .78))} ${f(98 - 30 * t)} V${f(432 + 6 * t + 20 * t)} L486 432Z" fill="#c8884e" stroke="#7c4a1e" stroke-width="6"/><circle cx="${f(486 + 150 * (1 - t * .78))}" cy="270" r="10" fill="#fde047" stroke="#92610a" stroke-width="3"/></g>${standing(lerp(250, 566, m), `${limb(`M${f(lerp(220, 536, m))} 272 C${f(lerp(202, 518, m))} 300 ${f(lerp(200, 516, m))} 322 ${f(lerp(200, 516, m))} 348`, 17, SHIRT, SHIRT_E)}${limb(`M${f(lerp(280, 596, m))} 272 C${f(lerp(360, 614, m))} 300 ${f(lerp(390, 616, m))} 290 ${f(lerp(420, 616, m))} ${f(lerp(280, 348, m))}`, 17, SHIRT, SHIRT_E)}${hand(lerp(200, 516, m), 344, 6)}${hand(lerp(420, 616, m), lerp(280, 344, m), lerp(-90, -6, m))}`)}`; },
      open: p => { const t = ease(seg(p, .1, .9)); const x = lerp(170, 560, t); return `${sky()}${sun(90, 80)}<path d="M0 396 H800 V500 H0Z" fill="#a9c98b"/><g ${RJ}><rect x="20" y="130" width="150" height="270" fill="#cbd5e1" stroke="#64748b" stroke-width="6"/>${[0, 1, 2].map(r => [0, 1].map(c => `<rect x="${42 + c * 62}" y="${154 + r * 76}" width="40" height="48" fill="#bfe3fb" stroke="#4d86b3" stroke-width="4"/>`).join('')).join('')}</g><g transform="translate(0 -6)">${standing(x, `${limb(`M${f(x - 30)} 272 C${f(x - 48)} 300 ${f(x - 50)} 322 ${f(x - 50)} 348`, 17, SHIRT, SHIRT_E)}${limb(`M${f(x + 30)} 272 C${f(x + 48)} 300 ${f(x + 50)} 322 ${f(x + 50)} 348`, 17, SHIRT, SHIRT_E)}${hand(x - 50, 344, 6)}${hand(x + 50, 344, -6)}`)}</g>${tree(748, 420, 1.3)}`; },
    };
    const PL = {
      home: ['🏠 집', '튼튼한 탁자 아래로 들어가요', '<em>집</em>에서 땅이 흔들려요! 어떻게 할까요?', [['Y', '탁자 아래로 들어가요'], ['N', '책장 옆에 서 있어요']], ['위에서 물건이 떨어질 수 있어서', '빨리 밖으로 뛰어야 해서', '높은 곳이 안전해서']],
      outside: ['🚶 건물 밖', '머리를 보호하고 건물에서 멀리 가요', '<em>길</em>에서 땅이 흔들려요! 어떻게 할까요?', [['Y', '머리를 가리고 건물에서 멀어져요'], ['N', '건물 벽에 바짝 붙어요']], ['유리나 간판이 떨어질 수 있어서', '벽이 막아 줄 것 같아서', '건물 옆이 덜 흔들려서']],
      lift: ['🛗 승강기', '모든 층을 누르고 먼저 열리는 층에서 계단으로', '<em>승강기</em> 안에서 흔들려요! 어떻게 할까요?', [['Y', '모든 층을 눌러 먼저 내려요'], ['N', '그대로 끝까지 타고 가요']], ['갇힐 수 있어서', '승강기가 더 빨라서', '안에 있으면 안전해서']],
      school: ['🏫 교실', '책상 아래로 들어가 다리를 잡아요', '<em>교실</em>에서 흔들려요! 어떻게 할까요?', [['Y', '책상 아래에서 다리를 잡아요'], ['N', '바로 복도로 뛰어나가요']], ['머리와 몸을 지킬 수 있어서', '흔들릴 때는 넘어지기 쉬워서', '먼저 나가야 안전해서']],
      bus: ['🚌 버스', '손잡이나 기둥을 꼭 잡아요', '<em>버스</em>에서 흔들려요! 어떻게 할까요?', [['Y', '손잡이나 기둥을 꼭 잡아요'], ['N', '일어나 문 쪽으로 뛰어요']], ['넘어지지 않으려고', '빨리 내려야 해서', '버스는 안 흔들려서']],
    };
    const AFTER = {
      door: ['🚪 문 열기', '문을 열어 나갈 길을 만들어요', '흔들림이 <em>멈췄어요</em>. 건물 안에서 먼저 할 일은?', [['Y', '문을 열어 나갈 길을 만들어요'], ['N', '문을 꼭 닫고 있어요']], ['문이 틀어져 안 열릴 수 있어서', '바람이 들어와서', '밖이 더 위험해서']],
      open: ['🌳 대피할 곳', '넓은 공간으로 대피해요', '밖으로 나왔어요. <em>어디로</em> 갈까요?', [['Y', '건물이 없는 넓은 곳'], ['N', '높은 건물 바로 아래']], ['떨어지는 것이 없어서', '그늘이 있어서', '건물이 지켜 줘서']],
    };
    const act = (k, p) => { const d = PL[k] || AFTER[k]; return svg(`${DO[k](p)}${p >= 1 ? chip(400, 484, d[1], k === 'lift' ? 30 : 34, '#047857') : chip(400, 44, d[0].replace(/^\S+ /, ''), 36)}`, `지진 대처: ${d[0].replace(/^\S+ /, '')}`); };
    const caseOf = (k, d, ms) => ({ k, btn: d[0], q: d[2], picks: d[3], whys: d[4].concat(G), go: '👀 해 보기', ans: ['Y'], ms, play: p => act(k, p), result: { name: d[0].replace(/^\S+ /, ''), what: d[1], note: PL[k] ? '흔들릴 때' : '흔들림이 멈춘 뒤' } });
    const DURING = Object.keys(PL).map(k => caseOf(k, PL[k], 4600));
    const LATER = Object.keys(AFTER).map(k => caseOf(k, AFTER[k], 3800));
    const quakeArt = p => svg(`${sky('#e8eef6')}<g transform="translate(${f(shake(p))} 0)">${floor.replace(/d9c3a0/, 'b0a494')}<g ${RJ}><path d="M90 438 V210 L170 150 L250 210 V438Z" fill="#fde9c8" stroke="#92610a" stroke-width="6"/><path d="M150 438 V370 H196 V438" fill="#8a5a2b"/><path d="M176 190 l-16 40 l22 28 l-20 44 l14 26" fill="none" stroke="#7c4a1e" stroke-width="6"/><rect x="520" y="190" width="200" height="248" fill="#cbd5e1" stroke="#64748b" stroke-width="6"/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${540 + c * 60}" y="${214 + r * 68}" width="40" height="42" fill="#bfe3fb" stroke="#4d86b3" stroke-width="4"/>`).join('')).join('')}</g><path d="M300 440 L344 456 L330 468 L392 476 L384 488 L470 500 M392 476 L446 452 L432 444 L500 440" fill="none" stroke="#3f332b" stroke-width="9" ${RJ}/>${[[286, 424], [472, 420], [306, 414]].map(([x, y], i) => `<path transform="translate(${x} ${y}) rotate(${i * 40})" d="M-16 -8 L10 -14 L18 8 L-8 14Z" fill="#94a3b8" stroke="#475569" stroke-width="4"/>`).join('')}</g>${dust(.3)}${chip(400, 90, '땅이 흔들려요', 42)}`, '지진으로 벽이 갈라지고 땅이 갈라진 모습');
    const hookArt = () => quakeArt(0);
    const FIRST = ['땅속 일이라 우리와 상관없어요', '피해를 줄 수 있어 미리 익혀야 해요', '먼 나라에서만 일어나요', '아직 잘 모르겠어요'];
    const Q_MYTH = [
      { q: '친구가 말해요. “지진이 나면 <em>항상 아주 큰 피해</em>가 생겨.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['느끼지 못할 만큼 작은 지진도 있어요.'], why: '맞아요! 거의 느끼지 못하는 <em>작은 지진</em>도 자주 일어나요. 하지만 큰 지진에 대비해야 해요.', art: s => s ? note(['작은 지진도', '자주 일어나요']) : talk('“지진은 늘', '큰 피해를 줘.”') },
      { q: '친구가 말해요. “<em>우리나라</em>에는 지진이 일어나지 않아.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['경주와 포항에서 있었던 일을 떠올려요.'], why: '맞아요! <em>경주(2016년)</em>와 <em>포항(2017년)</em>에서 큰 지진이 났어요.', art: s => s ? quakeArt(0) : talk('“우리나라는', '지진이 안 나.”') },
    ];
    const Q_PRAC = [
      { q: '<em>지진</em>은 무엇일까요?', opts: ['땅이 흔들리는 현상', '바람이 세게 부는 현상', '물이 넘치는 현상'], ans: '땅이 흔들리는 현상', hints: ['지(땅) 진(흔들림)!'], why: '맞아요! 지진은 <em>땅이 흔들리는 현상</em>이에요.', art: s => s ? quakeArt(0) : note(['지진이란', '무엇일까?']) },
      { q: '지진이 났을 때 <em>승강기</em>는?', opts: ['타지 않고 계단을 이용해요', '얼른 타고 내려가요', '안에서 기다려요'], ans: '타지 않고 계단을 이용해요', hints: ['전기가 끊기면 어떻게 될까요?'], why: '맞아요! 갇힐 수 있으니 <em>계단</em>을 이용해요.', art: s => s ? act('lift', 1) : note(['승강기를', '탈까 말까?']) },
      { q: '<em>학교</em>에서 지진이 났어요. 흔들림이 <em>멈춘 뒤</em>에는?', opts: ['선생님 안내에 따라 질서 있게 운동장으로', '서로 먼저 뛰어나가요', '교실에 계속 누워 있어요'], ans: '선생님 안내에 따라 질서 있게 운동장으로', hints: ['밀치면 다칠 수 있어요.'], why: '맞아요! <em>질서를 지켜 넓은 곳</em>으로 대피해요.', art: s => s ? act('open', 1) : act('school', 1) },
    ];
    window.SROOM.add({
      id: 's4137', labStep: 2, reviewLabel: '🔍 대처 방법 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 갑자기 <em>땅이 흔들려요</em>! 지진은 예고 없이 와요. 지금 어디에 있느냐에 따라 할 일이 달라요.`, sub: '장소마다 어떻게 할지 익혀 봐요!' }),
        S_.first({ art: hookArt, q: '<em>지진</em>은 우리 생활에 어떤 영향을 줄까요?', opts: FIRST }),
        S_.trials({ key: 'now', cols: 'c3', head: '땅이 <em>흔들릴 때</em>, 장소마다 어떻게 할까요?', art: () => quakeArt(0), thumb: k => thumbOf(act(k, 1)), cases: DURING, after: conclude('흔들릴 때는 머리와 몸을 보호하고, 넘어지거나 갇히지 않게 해요.') }),
        S_.trials({ key: 'later', head: '흔들림이 <em>멈춘 뒤</em>에는요?', art: () => quakeArt(1), thumb: k => thumbOf(act(k, 1)), cases: LATER, after: conclude('흔들림이 멈추면 나갈 길을 열고, 넓은 곳으로 대피해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>지진</em>은 땅이 흔들리는 현상이에요.', '건물이 무너지고 길이 끊기는 <em>피해</em>가 생길 수 있어요. 우리나라에서도 일어나요.', '흔들릴 때: 탁자·책상 <em>아래</em>, 밖에서는 <em>머리 보호</em>, 승강기는 <em>모든 층</em> 누르기.', '멈춘 뒤: <em>문 열기</em>, 계단으로 <em>넓은 곳</em>에 대피.', '지진은 막을 수 없어요. <em>미리 익혀 두면</em> 피해를 줄일 수 있어요.'], art: i => [quakeArt(0), quakeArt(1), act('home', 1), act('open', 1), act('school', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => act('home', 1), opts: FIRST, q: '기자처럼 <em>학교에서 지진이 났을 때</em> 할 일을 알려 줘요.', wonders: ['지진은 왜 일어날까?', '우리 집 근처 대피 장소는 어디일까?', '건물을 튼튼하게 짓는 방법은?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 지진이 와도 침착하게 할 수 있어요!`,
      qNames: { m0: '늘 큰 피해?', m1: '우리나라 지진', p0: '지진이란', p1: '승강기', p2: '멈춘 뒤 학교' },
      preds: predsOf([['now', DURING], ['later', LATER]]),
      talk: ['우리 집에서 지진이 나면 어느 탁자 아래로 갈지, 대피 장소는 어디인지 함께 정해 볼까?', '“학교에서 흔들리면 제일 먼저 뭘 할 거야?”'],
      limits: ['상황에 따라 안전한 행동이 다를 수 있어요. 실제로는 어른과 안내 방송을 따라요.', '흔들림이 심할 때는 억지로 움직이지 않고 먼저 몸을 보호해요.'],
    });
  }
})();
