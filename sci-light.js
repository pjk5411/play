/* =========================================================
   과학 탑 5학년 1학기 「빛의 성질」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-1 지도서(2022 개정) 2단원을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 입사각·반사각의 크기 관계, 초점, 굴절의 까닭은
   지도서 본 수업 범위를 넘어 다루지 않음.
   s5121 [6과02-01] 물체를 보려면 (2~3차시)
   s5122 [6과02-02] 빛이 나아가는 길 (4~5차시)
   s5123 [6과02-02] 거울에 닿은 빛 (6차시)
   s5124 [6과02-02] 물과 유리를 만난 빛 (7~8차시)
   s5125 [6과02-02] 볼록 렌즈와 오목 렌즈 (7~8차시)
   s5126 [6과02-03] 거울과 렌즈의 쓰임새 (9~11차시)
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
  const nid = () => 'lt' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 36) => chip(400, 482, t, fs, '#047857');
  const quiet = s => s.replace(/<text[^>]*fill="#047857"[^>]*>[^<]*<\/text>/g, '');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';

  /* ---------- 공통 그림 ---------- */
  // 눈: dir 1 = 오른쪽을 봄, -1 = 왼쪽을 봄
  const eye = (x, y, dir = 1, s = 1) => `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})" ${RJ}><path d="M-38 0 C-18 -34 18 -34 34 -14 C42 -6 42 6 34 14 C18 34 -18 34 -38 0Z" fill="#fff" stroke="#6b4a36" stroke-width="6"/><ellipse cx="22" cy="0" rx="13" ry="18" fill="#8a5a34"/><ellipse cx="26" cy="0" rx="6" ry="10" fill="#241a14"/><circle cx="22" cy="-6" r="4" fill="#fff"/><path d="M-38 -4 C-20 -46 22 -48 44 -20" fill="none" stroke="#6b4a36" stroke-width="7"/><path d="M-6 -40 l-4 -14 M14 -40 l4 -14 M32 -32 l12 -10" stroke="#6b4a36" stroke-width="5"/></g>`;
  // 손전등: (x,y)=렌즈 가운데, a=방향(도)
  const torch = (x, y, a = 0, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${s})" ${RJ}><path d="M0 -34 L-36 -23 H-148 Q-164 -23 -164 -10 V10 Q-164 23 -148 23 H-36 L0 34Z" fill="#4a6fa5" stroke="#2b4670" stroke-width="5"/><path d="M-36 -23 V23" stroke="#2b4670" stroke-width="4"/><rect x="-108" y="-31" width="34" height="11" rx="5" fill="#fcc419" stroke="#b98900" stroke-width="3"/><path d="M-148 -8 H-60 M-148 8 H-60" stroke="#7d9ccb" stroke-width="4"/><path d="M0 -34 V34" stroke="#ffe066" stroke-width="10"/></g>`;
  // 레이저 지시기: (x,y)=빛이 나오는 끝
  const pointer = (x, y, a = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" ${RJ}><rect x="-104" y="-15" width="104" height="30" rx="13" fill="#495057" stroke="#212529" stroke-width="4"/><rect x="-14" y="-15" width="14" height="30" fill="#adb5bd" stroke="#212529" stroke-width="4"/><rect x="-74" y="-23" width="26" height="10" rx="4" fill="#fa5252" stroke="#a61e1e" stroke-width="3"/><path d="M-96 -6 H-30" stroke="#868e96" stroke-width="4"/></g>`;
  // 꺾은선 빛을 t(0~1)만큼 그림
  function beam(pts, t, col = '#ff2d2d', w = 9, glow = true) {
    if (t <= 0) return '';
    const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = L.reduce((a, b) => a + b, 0) * clamp(t), d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < L.length && left > 0; i++) {
      const u = Math.min(1, left / L[i]);
      d += ` L${f(lerp(pts[i][0], pts[i + 1][0], u))} ${f(lerp(pts[i][1], pts[i + 1][1], u))}`;
      left -= L[i];
    }
    return `${glow ? `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w * 2.6}" stroke-opacity=".22" ${RJ}/>` : ''}<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`;
  }
  const head_ = (x, y, a, col = '#ff2d2d') => `<path d="M16 0 L-12 -16 L-4 0 L-12 16Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" fill="${col}" stroke="#fff" stroke-width="3" ${RJ}/>`;
  const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M0 -44 C28 -66 76 -48 74 2 C72 52 42 82 20 72 C10 68 6 66 0 70 C-6 66 -10 68 -20 72 C-42 82 -72 52 -74 2 C-76 -48 -28 -66 0 -44Z" fill="#e03131" stroke="#8b1d1d" stroke-width="5"/><path d="M-52 -14 C-48 -34 -32 -42 -20 -40" fill="none" stroke="#ff8787" stroke-width="10"/><path d="M0 -44 C0 -60 6 -74 16 -82" fill="none" stroke="#7a5230" stroke-width="9"/><path d="M8 -66 C22 -90 52 -86 60 -74 C46 -58 22 -56 8 -66Z" fill="#51a93f" stroke="#2f6e25" stroke-width="4"/></g>`;

  /* =========================================================
     s5121 물체를 보려면 [6과02-01]
     ========================================================= */
  if (has('s5121')) {
    function box(k, p) {
      const lit = k === 'light', t = ease(seg(p, .08, .55)), end = p >= .85;
      const hasTorch = lit && p > 0;
      const room = `<rect width="800" height="500" rx="28" fill="#dfe8f5"/><path d="M0 436 H800 V500 H0Z" fill="#c79f74"/>`;
      const cube = `<g ${RJ}><path d="M80 190 L130 140 H470 L420 190Z" fill="#6d5a4a" stroke="#3b2f26" stroke-width="5"/><path d="M420 190 L470 140 V380 L420 436Z" fill="#3f332a" stroke="#3b2f26" stroke-width="5"/><path d="M80 190 H420 V436 H80Z" fill="#544537" stroke="#3b2f26" stroke-width="5"/><ellipse cx="278" cy="165" rx="52" ry="16" fill="#0b0d12" stroke="#c9b29a" stroke-width="4"/><circle cx="250" cy="312" r="30" fill="#0b0d12" stroke="#c9b29a" stroke-width="6"/></g>`;
      const lidX = hasTorch ? lerp(278, 130, ease(seg(p, .05, .25))) : 278, lidY = hasTorch ? lerp(162, 108, ease(seg(p, .05, .25))) : 162;
      const lid = `<g ${RJ}><ellipse cx="${f(lidX)}" cy="${f(lidY)}" rx="62" ry="20" fill="#a9855a" stroke="#6b4a30" stroke-width="5"/><ellipse cx="${f(lidX)}" cy="${f(lidY - 9)}" rx="14" ry="7" fill="#c79f74" stroke="#6b4a30" stroke-width="4"/></g>`;
      const tc = hasTorch ? `${t > .7 ? '<ellipse cx="278" cy="165" rx="40" ry="11" fill="#ffe066"/>' : ''}${torch(278, lerp(40, 138, t), 90, .72)}` : '';
      let view = `<circle cx="630" cy="290" r="128" fill="#adb5bd" stroke="#c9b29a" stroke-width="12"/><text x="630" y="326" font-size="110" text-anchor="middle" fill="#fff">?</text>`;
      if (p > .35 || (p > 0 && !lit)) {
        if (lit && p > .6) view = `<circle cx="630" cy="290" r="128" fill="#5c4a35" stroke="#c9b29a" stroke-width="12"/><ellipse cx="630" cy="270" rx="96" ry="104" fill="#ffe8a3" fill-opacity=".3"/><ellipse cx="630" cy="368" rx="74" ry="12" fill="#2b2118"/>${apple(630, 296, .95)}`;
        else view = `<circle cx="630" cy="290" r="128" fill="#06070a" stroke="#c9b29a" stroke-width="12"/>`;
      }
      const link = `<path d="M280 312 L500 290" stroke="#6b7a90" stroke-width="5" stroke-dasharray="4 14" ${RJ}/>`;
      const clock = k === 'wait' && p > 0 ? `<g transform="translate(372 260)"><circle r="34" fill="#fff" stroke="#3b2f26" stroke-width="6"/><path d="M0 0 V-24" stroke="#1d3b57" stroke-width="5" ${RJ} transform="rotate(${f(seg(p, 0, .85) * 1440)})"/><path d="M0 0 V-15" stroke="#e8590c" stroke-width="6" ${RJ} transform="rotate(${f(seg(p, 0, .85) * 120)})"/></g>` : '';
      const msg = end ? done_(k === 'cover' ? '아무것도 보이지 않아요' : k === 'wait' ? '오래 기다려도 보이지 않아요' : '빛을 비추니 사과가 보여요') : '';
      return svg(`${room}${cube}${link}${lid}${tc}${clock}${view}${chip(630, 124, '옆 구멍으로 본 모습', 34)}${msg}`, '구멍 뚫린 어둠상자');
    }
    const hookArt = () => box('cover', 0);
    const FIRST = ['눈을 크게 뜨면 보여요', '오래 기다리면 보여요', '빛을 비춰야 보여요', '아직 잘 모르겠어요'];
    const LOOK = [
      { k: 'cover', btn: '👁️ 뚜껑 덮고 보기', q: '윗구멍을 <em>덮은</em> 상자 속을 옆 구멍으로 보면?', picks: [['Y', '물체가 보여요'], ['N', '안 보여요']], whys: ['눈이 있으니까', '상자 속이 깜깜해서', G], go: '👁️ 들여다보기', ans: ['N'], ms: 3200, play: p => box('cover', p), result: { name: '뚜껑 덮음', what: '안 보여요', note: '상자 속에 빛이 없어요' } },
      { k: 'wait', btn: '⏰ 오래 보기', q: '눈을 떼지 않고 <em>오래</em> 들여다보면?', picks: [['Y', '점점 보여요'], ['N', '그래도 안 보여요']], whys: ['눈이 익숙해지니까', '빛이 생기지 않으니까', G], go: '⏰ 기다리기', ans: ['N'], ms: 4200, play: p => box('wait', p), result: { name: '오래 기다림', what: '그래도 안 보여요', note: '시간이 지나도 빛은 생기지 않아요' } },
      { k: 'light', btn: '🔦 손전등 비추기', q: '윗구멍으로 <em>손전등</em>을 비추면?', picks: [['Y', '물체가 보여요'], ['N', '안 보여요']], whys: ['빛이 상자에 들어가서', '손전등은 눈이 아니라서', G], go: '🔦 비추기', ans: ['Y'], ms: 3800, play: p => box('light', p), result: { name: '손전등 비춤', what: '물체가 보여요', note: '빛이 물체를 비춰요' } },
    ];
    // 밤 장면 (불을 켜기 전·후)
    const night = (on, bare) => svg(`<rect width="800" height="500" rx="28" fill="#151a2e"/>${on ? '<path d="M262 250 L800 120 V440 H420Z" fill="#ffe8a3" fill-opacity=".34"/>' : ''}<path d="M0 440 H800 V500 H0Z" fill="#232a44"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${430 + i * 70} 440 V${400 - i * 44} H${500 + i * 70} V440Z" fill="${on ? '#b9895f' : '#1d2338'}" stroke="${on ? '#6b4a30' : '#1d2338'}" stroke-width="5" ${RJ}/>`).join('')}${bare ? '' : torch(262, 250, on ? 12 : 0)}${on ? done_('손전등을 켜니 계단이 보여요', 34) : ''}`, '밤에 손전등을 든 장면');
    const card = i => i === 0 ? box('light', 1) : i === 1 ? box('cover', 1) : i === 2 ? night(true) : svg(`${day('#fff7e0')}${torch(470, 180, 0, 1.5)}${chip(400, 340, '정전에 대비해', 46)}${chip(400, 410, '비상 손전등을 준비해요', 46)}`, '비상 손전등');
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>깜깜한 방</em>에서도 눈이 좋으면 다 볼 수 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['뚜껑을 덮은 상자를 떠올려요.'], why: '맞아요! 눈이 좋아도 <em>빛이 하나도 없으면</em> 볼 수 없어요.', art: () => talk('“눈이 좋으면', '깜깜해도 다 보여.”') },
      { q: '밤에 <em>계단</em>을 안전하게 내려가려면 무엇이 필요할까요?', opts: ['빛', '큰 소리', '따뜻한 옷'], ans: '빛', hints: ['상자 속 사과를 보려고 무엇을 했나요?'], why: '맞아요! <em>빛</em>이 있어야 계단이 보여요.', art: s => night(s, !s) },
    ];
    const Q_PRAC = [
      { q: '어두운 상자 속 물체를 보려면 어떻게 할까요?', opts: ['상자 속에 빛을 비춰요', '눈을 더 크게 떠요', '상자를 흔들어요'], ans: '상자 속에 빛을 비춰요', hints: ['어떤 때에 사과가 보였나요?'], why: '맞아요! 물체를 보려면 <em>빛</em>이 필요해요.', art: s => box('light', s ? 1 : 0) },
      { q: '갑자기 <em>정전</em>이 되었을 때를 대비해 준비하면 좋은 것은?', opts: ['비상 손전등', '부채', '우산'], ans: '비상 손전등', hints: ['어두울 때 필요한 것은 무엇일까요?'], why: '맞아요! <em>비상 손전등</em>으로 빛을 낼 수 있어요.', art: s => night(s, !s) },
    ];
    window.SROOM.add({
      id: 's5121', labStep: 2, reviewLabel: '📦 상자 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>어둠상자</em> 속에 무언가 숨어 있어요. 옆 구멍으로 들여다볼 거예요.`, sub: '어떻게 하면 보일까요?' }),
        S_.first({ art: hookArt, q: '상자 속 물체를 <em>보려면</em> 어떻게 해야 할까?', opts: FIRST }),
        S_.trials({ key: 'look', cols: 'c3', head: '<em>세 가지 방법</em>으로 상자 속을 봐요.', art: k => box(k || 'cover', 0), thumb: k => thumbOf(box(k, 1)), cases: LOOK, after: conclude('물체를 보려면 빛이 필요해요. 빛이 없으면 눈을 뜨고 있어도 물체가 보이지 않아요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물체를 보려면 <em>빛</em>이 필요해요.', '빛이 없는 곳에서는 눈을 떠도 물체가 <em>보이지 않아요</em>.', '어두운 곳에서는 <em>빛을 내는 도구</em>로 비추면 볼 수 있어요.', '빛이 없으면 걷거나 물건을 찾기가 <em>불편하고 위험해요</em>.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '상자 속 물체가 <em>어떤 때</em> 보였는지 말해 봐요.', wonders: ['빛은 어떤 길로 갈까?', '달빛만 있어도 보일까?', '동물은 깜깜해도 볼까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물체를 보려면 무엇이 필요한지 찾았어요!`,
      qNames: { m0: '깜깜한 방', m1: '밤의 계단', p0: '어둠상자', p1: '정전 대비' },
      preds: predsOf([['look', LOOK]]),
      talk: ['불을 끄고 방에서 물건 찾기를 해 볼까? (넘어지지 않게 조심) 커튼 틈 빛이 있으면 어떻게 달라질까?', '“빛이 없으면 우리 하루에서 무엇이 가장 불편할까?”'],
      limits: ['실제 상자는 틈으로 빛이 조금 새면 물체가 어렴풋이 보일 수 있어요. 빛이 하나도 없을 때를 생각해요.'],
    });
  }

  /* =========================================================
     s5122 빛이 나아가는 길 [6과02-02]
     ========================================================= */
  if (has('s5122')) {
    const lamp = (x, y) => `<g transform="translate(${x} ${y})"><circle r="62" fill="#ffe066" fill-opacity=".35"/><circle r="38" fill="#ffd43b" stroke="#e8a800" stroke-width="5"/><path d="M-18 -4 q9 -16 18 0 t18 0" fill="none" stroke="#e8590c" stroke-width="5" ${RJ}/><rect x="-18" y="34" width="36" height="30" rx="7" fill="#adb5bd" stroke="#495057" stroke-width="4"/></g>`;
    function tube(bent, p) {
      const t = ease(seg(p, .1, .75)), end = p >= .85;
      const wall = bent ? 'M170 215 H315 L437 102 L483 158 L346 285 H170Z' : 'M170 215 H560 V285 H170Z';
      const lx = bent ? 540 : 640, ly = bent ? 57 : 250;
      const path = bent ? [[540, 57], [330, 250], [292, 285]] : [[640, 250], [168, 250]];
      const msg = end ? done_(bent ? '구부린 관: 전등이 안 보여요' : '곧은 관: 전등이 보여요') : '';
      return svg(`${day('#dde6f2')}<path d="${wall}" fill="#b8c4d6" stroke="#495057" stroke-width="7" ${RJ}/>${lamp(lx, ly)}${beam(path, t, '#f59f00', 12)}${t > 0 && !bent ? head_(lerp(600, 250, t), 250, 180, '#f59f00') : ''}${eye(114, 250, 1)}${end && !bent ? '<circle cx="114" cy="250" r="66" fill="none" stroke="#f59f00" stroke-width="8" stroke-dasharray="6 16" stroke-linecap="round"/>' : ''}${msg}`, bent ? '구부린 관으로 전등 보기' : '곧은 관으로 전등 보기');
    }
    function fog(p) {
      const t = ease(seg(p, .2, .85)), end = p >= .9;
      const mist = Array.from({ length: 26 }, (_, i) => { const x = 250 + (i * 67) % 320, y = 175 + (i * 43) % 150 - (p > 0 ? (p * 30 + i) % 14 : 0); return `<circle cx="${x}" cy="${f(y)}" r="${26 + (i % 5) * 7}" fill="#dbe4f0" fill-opacity=".13"/>`; }).join('');
      const hum = `<g ${RJ}><path d="M350 440 C340 390 352 366 372 362 H448 C468 366 480 390 470 440Z" fill="#74c0fc" stroke="#1c6fb8" stroke-width="5"/><path d="M386 362 V346 H434 V362" fill="#d0ebff" stroke="#1c6fb8" stroke-width="5"/><circle cx="410" cy="406" r="13" fill="#fff" stroke="#1c6fb8" stroke-width="4"/></g>`;
      const sc = `<rect x="690" y="130" width="26" height="240" rx="8" fill="#000" stroke="#868e96" stroke-width="5"/><path d="M703 370 V440" stroke="#868e96" stroke-width="12"/>`;
      return svg(`<rect width="800" height="500" rx="28" fill="#1c2236"/><path d="M0 440 H800 V500 H0Z" fill="#2c344f"/>${mist}${hum}${sc}${beam([[150, 250], [690, 250]], t)}${t >= 1 ? '<circle cx="690" cy="250" r="14" fill="#ff8787"/>' : ''}${pointer(150, 250)}${chip(410, 90, '가습기의 김', 34)}${end ? done_('레이저 빛이 곧게 나아가요') : ''}`, '김 사이로 레이저 빛 비추기');
    }
    const SHAPE = { T: 'M0 -52 L50 38 H-50Z', C: 'M0 -48 a48 48 0 1 1 -0.1 0Z', S: 'M0 -56 L15 -18 L55 -17 L24 9 L34 48 L0 26 L-34 48 L-24 9 L-55 -17 L-15 -18Z' };
    const NAME = { T: '세모', C: '원', S: '별' };
    function shadow(k, p) {
      const t = ease(seg(p, .1, .7)), end = p >= .85;
      const src = [150, 280], top = [360, 232], bot = [360, 328], sx = 540;
      const at = q => src[1] + (q[1] - src[1]) * (sx - src[0]) / (q[0] - src[0]);
      const rays = t > 0 ? [beam([src, [sx, at(top) - 46]], t, '#f59f00', 6, false), beam([src, [sx, at(bot) + 46]], t, '#f59f00', 6, false), beam([src, top], t, '#f59f00', 6, false), beam([src, bot], t, '#f59f00', 6, false), t >= 1 ? `<path d="M360 232 L${sx} ${f(at(top))} M360 328 L${sx} ${f(at(bot))}" stroke="#f59f00" stroke-width="4" stroke-dasharray="3 14" ${RJ}/>` : ''].join('') : '';
      const screen = `<rect x="${sx}" y="90" width="18" height="350" rx="6" fill="#fff" stroke="#868e96" stroke-width="5"/>${t >= 1 ? `<path d="M${sx + 9} ${f(at(top))} V${f(at(bot))}" stroke="#343a40" stroke-width="18"/>` : ''}`;
      const inset = `<rect x="584" y="150" width="194" height="250" rx="18" fill="#fff" stroke="#868e96" stroke-width="5"/>${end ? `<circle cx="681" cy="275" r="90" fill="#ffe066"/><path d="${SHAPE[k]}" transform="translate(681 280) scale(1.2)" fill="#343a40"/>` : '<text x="681" y="310" font-size="96" text-anchor="middle" fill="#adb5bd">?</text>'}${chip(681, 130, '스크린 앞모습', 32)}`;
      const paper = `<path d="M360 232 V328" stroke="#c92a2a" stroke-width="12" ${RJ}/><path d="M360 328 V440" stroke="#868e96" stroke-width="10"/><rect x="306" y="66" width="108" height="112" rx="16" fill="#fff" stroke="#c92a2a" stroke-width="4"/><path d="${SHAPE[k]}" transform="translate(360 125) scale(.8)" fill="#ff8787" stroke="#c92a2a" stroke-width="5" ${RJ}/>${chip(360, 52, '종이 모양', 30)}`;
      return svg(`${day('#e9eef7')}<path d="M0 440 H800 V500 H0Z" fill="#c79f74"/>${rays}${paper}${screen}${torch(150, 280, 0, .85)}${inset}${end ? done_(`${NAME[k]} 모양 종이 → ${NAME[k]} 모양 그림자`, 34) : ''}`, '손전등, 모양 종이, 스크린');
    }
    const hookArt = () => svg(`<rect width="800" height="500" rx="28" fill="#202845"/>${lamp(660, 210)}<path d="M0 440 H800 V500 H0Z" fill="#2c344f"/>${eye(130, 250, 1, 1.2)}<text x="380" y="286" font-size="110" text-anchor="middle" fill="#fff">?</text>`, '전등과 눈 사이의 빛');
    const FIRST = ['곧게 나아가요', '구불구불 휘어서 가요', '아무 데로나 돌아가요', '아직 잘 모르겠어요'];
    const PATH = [
      { k: 'straight', btn: '📏 곧은 관', q: '<em>곧은 관</em>으로 전등을 보면?', picks: [['Y', '전등이 보여요'], ['N', '안 보여요']], whys: ['빛이 곧게 올 것 같아서', '관이 길어서', G], go: '👁️ 보기', ans: ['Y'], ms: 3200, play: p => tube(false, p), result: { name: '곧은 관', what: '전등이 보여요', note: '빛이 곧게 눈까지 와요' } },
      { k: 'bent', btn: '↪️ 구부린 관', q: '<em>구부린 관</em>으로 전등을 보면?', picks: [['Y', '전등이 보여요'], ['N', '안 보여요']], whys: ['빛이 관을 따라 돌아서', '빛은 꺾어 돌지 못해서', G], go: '👁️ 보기', ans: ['N'], ms: 3200, play: p => tube(true, p), result: { name: '구부린 관', what: '전등이 안 보여요', note: '빛이 관 벽에 막혀요' } },
      { k: 'fog', btn: '💨 김 속 레이저', q: '가습기 김 사이로 <em>레이저 빛</em>을 비추면 어떤 모양?', picks: [['S', '곧은 선'], ['C', '구불구불한 선']], whys: ['곧게 나아갈 것 같아서', '김이 움직여서', G], go: '🔴 비추기', ans: ['S'], ms: 3600, play: p => fog(p), result: { name: '김 속 레이저', what: '곧은 선', note: '김이 움직여도 빛은 곧아요' } },
      { k: 'T', btn: '🔺 세모 종이', q: '<em>세모 모양</em> 종이에 손전등을 비추면 그림자는?', picks: [['T', '세모 모양'], ['C', '둥근 모양']], whys: ['빛이 곧게 가서', '손전등이 둥글어서', G], go: '🔦 비추기', ans: ['T'], ms: 3600, play: p => shadow('T', p), result: { name: '세모 종이', what: '세모 그림자', note: '종이 모양을 닮았어요' } },
      { k: 'S', btn: '⭐ 별 종이', q: '<em>별 모양</em> 종이의 그림자는?', picks: [['S', '별 모양'], ['C', '둥근 모양']], whys: ['빛이 곧게 가서', '빛이 퍼져서', G], go: '🔦 비추기', ans: ['S'], ms: 3600, play: p => shadow('S', p), result: { name: '별 종이', what: '별 그림자', note: '종이 모양을 닮았어요' } },
    ];
    const card = i => i === 0 ? fog(1) : i === 1 ? shadow('T', 1) : i === 2 ? shadow('S', 1) : svg(`<rect width="800" height="500" rx="28" fill="#1f2a4d"/><path d="M0 410 q50 -14 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V500 H0Z" fill="#2b5c8a"/><path d="M300 150 L800 60 V240Z M300 150 L0 90 V210Z" fill="#ffe8a3" fill-opacity=".45"/><path d="M262 420 L278 180 H322 L338 420Z" fill="#f1f3f5" stroke="#495057" stroke-width="5" ${RJ}/><path d="M270 300 H330 L334 350 H266Z" fill="#e8590c"/><rect x="274" y="126" width="52" height="54" fill="#ffe066" stroke="#495057" stroke-width="5"/><path d="M262 126 L300 90 L338 126Z" fill="#c92a2a" stroke="#495057" stroke-width="5" ${RJ}/>${done_('등대의 빛도 곧게 나아가요', 36)}`, '등대의 빛');
    const Q_MYTH = [
      { q: '친구가 말해요. “빛은 <em>구불구불한 길</em>도 따라 돌아갈 수 있어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['구부린 관에서 전등이 보였나요?'], why: '맞아요! 빛은 <em>곧게</em> 나아가요.', art: s => s ? tube(true, 1) : talk('“빛은 길을 따라', '돌아갈 수 있어.”') },
      { q: '<em>그림자</em>는 왜 생길까요?', opts: ['곧게 가던 빛이 물체에 막혀서', '물체에서 검은색이 나와서', '빛이 물체를 돌아가서'], ans: '곧게 가던 빛이 물체에 막혀서', hints: ['손전등 빛이 종이를 만나면?'], why: '맞아요! 빛이 <em>닿지 못한 곳</em>이 그림자예요.', art: s => shadow('T', s ? 1 : 0) },
    ];
    const Q_PRAC = [
      { q: '<em>원 모양</em> 종이에 손전등을 비추면 그림자는 어떤 모양일까요?', opts: ['원 모양', '세모 모양', '네모 모양'], ans: '원 모양', hints: ['세모 종이, 별 종이의 그림자를 떠올려요.'], why: '맞아요! 빛이 직진해서 <em>물체의 모양과 비슷한</em> 그림자가 생겨요.', art: s => shadow('C', s ? 1 : 0) },
      { q: '빛이 곧게 나아가는 성질을 무엇이라고 할까요?', opts: ['빛의 직진', '빛의 반사', '빛의 굴절'], ans: '빛의 직진', hints: ['‘곧을 직’, ‘나아갈 진’.'], why: '맞아요! <em>빛의 직진</em>이에요.', art: s => s ? fog(1) : quiet(fog(1)) },
    ];
    window.SROOM.add({
      id: 's5122', labStep: 2, reviewLabel: '🔦 빛의 길 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 전등의 빛은 <em>어떤 길</em>로 우리 눈까지 올까요?`, sub: '관과 김, 종이로 알아봐요.' }),
        S_.first({ art: hookArt, q: '빛은 <em>어떻게</em> 나아갈까?', opts: FIRST }),
        S_.trials({ key: 'path', cols: 'c3', head: '<em>빛의 길</em>을 하나씩 확인해요. 눈에 빛을 직접 비추지 않아요.', art: k => k === 'bent' ? tube(true, 0) : k === 'fog' ? fog(0) : k === 'T' || k === 'S' ? shadow(k, 0) : tube(false, 0), thumb: k => thumbOf(k === 'straight' ? tube(false, 1) : k === 'bent' ? tube(true, 1) : k === 'fog' ? fog(1) : shadow(k, 1)), cases: PATH, after: conclude('빛은 곧게 나아가요. 이것을 빛의 직진이라고 해요. 곧게 가던 빛이 물체에 막히면 뒤에 물체 모양을 닮은 그림자가 생겨요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['빛이 곧게 나아가는 성질을 <em>빛의 직진</em>이라고 해요.', '곧게 가던 빛이 물체에 막히면 뒤쪽에 <em>그림자</em>가 생겨요.', '빛이 직진해서 그림자의 모양은 <em>물체의 모양과 비슷해요</em>.', '등대의 빛, 구름 사이 햇빛, 무대 조명에서 <em>직진</em>을 볼 수 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '그림자가 <em>물체를 닮은 까닭</em>을 말해 봐요.', wonders: ['빛이 거울을 만나면?', '빛은 물속에서도 곧게 갈까?', '그림자를 더 크게 만들려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 빛의 직진을 알아냈어요!`,
      qNames: { m0: '빛의 길', m1: '그림자가 생기는 까닭', p0: '원 종이 그림자', p1: '빛의 직진' },
      preds: predsOf([['path', PATH]]),
      talk: ['손전등으로 손 그림자 놀이를 해 볼까? 개, 토끼, 새 모양을 만들어 봐요. (눈에는 비추지 않기)', '“구부러진 빨대로 전등을 보면 어떨까? 왜?”'],
      limits: ['구부린 관 속에서도 벽에 부딪혀 흩어진 빛이 아주 조금 보일 수 있어요. 전등의 모습이 곧장 보이지는 않아요.', '그림자가 종이와 닮으려면 종이와 스크린이 나란해야 해요. 기울이면 모양이 늘어나요.', '전등빛은 여러 방향으로 퍼져 나가요. 퍼진 빛 하나하나는 곧게 가요.'],
    });
  }

  /* =========================================================
     s5123 거울에 닿은 빛 [6과02-02]
     ========================================================= */
  if (has('s5123')) {
    const HIT = [400, 138];
    const PATHS = {
      none: [[216, 322], [492, 46]],
      mid: [[216, 322], HIT, [584, 322]],
      wide: [[164, 248], HIT, [636, 248]],
      front: [[388, 340], [388, 138], [412, 138], [412, 340]],
    };
    function top(k, p, ghost) {
      const t = ease(seg(p, .1, .8)), end = p >= .9, pts = PATHS[k];
      const mirror = k === 'none' ? '' : `<g ${RJ}><rect x="196" y="108" width="408" height="30" rx="5" fill="#cfe8ff" stroke="#495057" stroke-width="5"/><path d="M240 130 l18 -16 M330 130 l18 -16 M450 130 l18 -16 M540 130 l18 -16" stroke="#fff" stroke-width="6"/>${[212, 588].map(x => `<rect x="${x - 17}" y="84" width="34" height="32" rx="6" fill="#343a40"/><path d="M${x - 10} 84 q10 -34 20 0" fill="none" stroke="#868e96" stroke-width="6"/>`).join('')}</g>`;
      const a = Math.atan2(HIT[1] - pts[0][1], (k === 'front' ? pts[0][0] : HIT[0]) - pts[0][0]) * 180 / Math.PI;
      const paper = `<rect width="800" height="500" rx="28" fill="#c79f74"/><rect x="60" y="30" width="680" height="410" rx="10" fill="#fff" stroke="#ced4da" stroke-width="4"/>`;
      let heads = '';
      if (end && k === 'mid') heads = head_(300, 238, -45) + head_(500, 238, 45);
      if (end && k === 'wide') heads = head_(272, 198, -25) + head_(528, 198, 25);
      if (end && k === 'front') heads = head_(388, 232, -90) + head_(412, 248, 90);
      if (end && k === 'none') heads = head_(354, 184, -45);
      const msg = end ? done_({ none: '거울이 없으면 곧게 계속 가요', mid: '거울에서 방향이 바뀌었어요', wide: '비추는 각도가 바뀌니 나가는 방향도 바뀌어요', front: '왔던 길로 되돌아가요' }[k], k === 'wide' ? 32 : 36) : '';
      return svg(`${paper}${mirror}${ghost || ''}${beam(pts, t)}${heads}${pointer(pts[0][0], pts[0][1], a)}${msg}`, '흰 종이 위의 거울과 레이저 (위에서 본 모습)');
    }
    const bear = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-38 46 C-70 70 -66 150 -44 168 H40 C62 150 66 70 38 46Z" fill="#c68a53" stroke="#7a4f2b" stroke-width="5"/><path d="M28 80 C58 84 66 100 64 112" fill="none" stroke="#7a4f2b" stroke-width="16"/><circle cx="-24" cy="-42" r="22" fill="#c68a53" stroke="#7a4f2b" stroke-width="5"/><circle cx="0" cy="0" r="55" fill="#c68a53" stroke="#7a4f2b" stroke-width="5"/><ellipse cx="42" cy="14" rx="24" ry="20" fill="#f1d9b8" stroke="#7a4f2b" stroke-width="4"/><ellipse cx="62" cy="8" rx="8" ry="10" fill="#3b2a1e"/><circle cx="28" cy="-12" r="7" fill="#241a14"/></g>`;
    function doll(on) {
      const mirrorImg = on ? `<g transform="translate(735 270) scale(-.7 .7)" opacity=".6">${bear(0, 0)}</g>` : '';
      return svg(`${day('#eef3fa')}<path d="M0 440 H800 V500 H0Z" fill="#c79f74"/><rect x="680" y="70" width="110" height="370" fill="#d6ecff"/><path d="M680 70 V440" stroke="#495057" stroke-width="12"/><clipPath id="mrclip"><rect x="686" y="76" width="100" height="360"/></clipPath><g clip-path="url(#mrclip)">${mirrorImg}</g>${bear(400, 270)}${on ? beam([[462, 265], [680, 227], [160, 141]], 1, '#f59f00', 8) + head_(580, 244, -10, '#f59f00') + head_(300, 164, 189, '#f59f00') : ''}${eye(112, 134, 1)}${on ? done_('인형에서 나온 빛이 거울에서 반사되어 눈에 와요', 30) : ''}`, '인형 뒤에서 거울 보기');
    }
    const hookArt = () => svg(`${day('#dbefff')}<path d="M0 440 H800 V500 H0Z" fill="#a5b4c8"/><g ${RJ}><path d="M150 440 V90 H420 V440Z" fill="#8fc3ee" stroke="#3d5a80" stroke-width="8"/><path d="M285 90 V440 M150 210 H420 M150 325 H420" stroke="#3d5a80" stroke-width="7"/><path d="M180 190 L250 120 M320 300 L392 228" stroke="#fff" stroke-width="12"/></g>${sun(640, 100, 44)}<path d="M582 136 L352 222" stroke="#f59f00" stroke-width="10" ${RJ}/>${head_(470, 178, 159.5, '#f59f00')}<text x="470" y="330" font-size="96" text-anchor="middle" fill="#3d5a80">?</text>${eye(652, 348, -1, 1.1)}<text x="652" y="262" font-size="80" text-anchor="middle" fill="#e8590c">!</text>`, '유리창에 햇빛이 비쳐 눈이 부신 장면');
    function sun(x, y, r) { return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fcc419"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${-r - 13} v-18" transform="rotate(${i * 45})" stroke="#f59f00" stroke-width="8" ${RJ}/>`).join('')}</g>`; }
    const FIRST = ['거울을 뚫고 지나가요', '거울에 스며들어 사라져요', '방향이 바뀌어 다른 곳으로 가요', '아직 잘 모르겠어요'];
    const LASER = [
      { k: 'none', btn: '⬜ 거울 없이', q: '<em>거울이 없을 때</em> 레이저 빛은?', picks: [['S', '곧게 계속 가요'], ['B', '저절로 휘어요']], whys: ['빛은 직진하니까', '종이가 있으니까', G], go: '🔴 비추기', ans: ['S'], ms: 3000, play: p => top('none', p), result: { name: '거울 없음', what: '곧게 계속 가요', note: '직진해요' } },
      { k: 'mid', btn: '🪞 비스듬히', q: '거울에 <em>비스듬히</em> 비추면?', picks: [['P', '거울을 뚫고 곧게 가요'], ['R', '방향이 바뀌어 나가요']], whys: ['빛은 직진만 하니까', '거울이 빛을 되돌려서', G], go: '🔴 비추기', ans: ['R'], ms: 3400, play: p => top('mid', p), result: { name: '비스듬히', what: '방향이 바뀌어요', note: '거울에 부딪쳐 다른 쪽으로 가요' } },
      { k: 'wide', btn: '📐 더 눕혀서', q: '더 <em>눕혀서</em> 비추면 나가는 방향은 아까와?', picks: [['S', '똑같아요'], ['D', '달라져요']], whys: ['같은 거울이니까', '들어오는 방향이 달라서', G], go: '🔴 비추기', ans: ['D'], ms: 3400, play: p => top('wide', p), result: { name: '더 눕혀서', what: '나가는 방향도 달라져요', note: '들어온 만큼 누워서 나가요' } },
      { k: 'front', btn: '⬆️ 똑바로', q: '거울을 <em>똑바로 마주</em> 보고 비추면?', picks: [['B', '왔던 길로 되돌아가요'], ['P', '거울을 뚫고 가요']], whys: ['거울이 빛을 되돌려서', '똑바로 가니까', G], go: '🔴 비추기', ans: ['B'], ms: 3400, play: p => top('front', p), result: { name: '똑바로', what: '되돌아가요', note: '그림은 두 길을 나란히 띄워 그렸어요' } },
    ];
    const card = i => i === 0 ? top('mid', 1) : i === 1 ? top('wide', 1) : i === 2 ? doll(true) : svg(`${day('#fff5e8')}<rect x="60" y="80" width="30" height="340" rx="6" fill="#cfe8ff" stroke="#495057" stroke-width="5"/><rect x="710" y="80" width="30" height="340" rx="6" fill="#cfe8ff" stroke="#495057" stroke-width="5"/>${chip(400, 210, '미용실에서 거울 두 개면', 46)}${chip(400, 300, '내 뒷모습도 볼 수 있어요', 46)}`, '거울 두 개');
    const Q_MYTH = [
      { q: '거울에 비친 인형 <em>얼굴</em>을 뒤에서 볼 수 있는 까닭은?', opts: ['인형에서 온 빛이 거울에서 반사되어 눈에 와서', '눈에서 나간 빛이 인형을 찍어 와서', '거울 속에 진짜 인형이 하나 더 있어서'], ans: '인형에서 온 빛이 거울에서 반사되어 눈에 와서', hints: ['물체를 보려면 빛이 눈에 들어와야 해요.'], why: '맞아요! <em>반사</em>된 빛이 눈에 들어와요.', art: s => doll(s) },
    ];
    const Q_PRAC = [
      { q: '빛이 나아가다가 거울에 부딪치면 방향이 바뀌는 성질은?', opts: ['빛의 반사', '빛의 직진', '그림자'], ans: '빛의 반사', hints: ['‘돌이킬 반’, ‘쏠 사’.'], why: '맞아요! <em>빛의 반사</em>예요.', art: s => s ? top('mid', 1) : quiet(top('mid', 1)) },
      { q: '거울에 레이저를 비스듬히 비추면 빛은 어떻게 될까요?', opts: ['방향이 바뀌어 다른 곳으로 나아가요', '거울 앞에서 멈춰요', '거울 뒤로 곧게 지나가요'], ans: '방향이 바뀌어 다른 곳으로 나아가요', hints: ['흰 종이 위의 빨간 선을 떠올려요.'], why: '맞아요! 거울에서 <em>반사</em>돼요.', art: s => top('wide', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5123', labStep: 2, reviewLabel: '🪞 거울 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 건물 유리창을 보다가 <em>눈이 부셨어요</em>. 햇빛이 유리창에 닿은 뒤 어디로 간 걸까요?`, sub: '거울과 레이저로 알아봐요.' }),
        S_.first({ art: hookArt, q: '곧게 가던 빛이 <em>거울</em>을 만나면?', opts: FIRST }),
        S_.trials({ key: 'laser', cols: 'c2', head: '위에서 내려다본 책상이에요. <em>레이저 빛의 길</em>을 봐요.', art: k => top(k || 'mid', 0), thumb: k => thumbOf(top(k, 1)), cases: LASER, after: conclude('빛은 곧게 가다가 거울에 부딪치면 방향이 바뀌어 나아가요. 이것을 빛의 반사라고 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['빛이 거울에 부딪쳐 <em>방향이 바뀌어</em> 나아가는 것이 <em>빛의 반사</em>예요.', '거울에 비추는 각도가 달라지면 <em>반사되어 나가는 방향</em>도 달라져요.', '물체에서 온 빛이 거울에서 반사되어 눈에 들어오면 <em>거울 속 모습</em>이 보여요.', '거울을 더 쓰면 <em>직접 볼 수 없는 곳</em>도 볼 수 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '유리창 때문에 <em>눈이 부신 까닭</em>을 말해 봐요.', wonders: ['거울이 두 개면 어떻게 보일까?', '거울 속은 왜 좌우가 바뀔까?', '물도 빛을 반사할까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 빛의 반사를 알아냈어요!`,
      qNames: { m0: '거울 속 얼굴', p0: '빛의 반사', p1: '거울에 닿은 빛' },
      preds: predsOf([['laser', LASER]]),
      talk: ['손거울로 햇빛을 그늘 벽에 비춰 보자. 거울을 돌리면 밝은 점이 어떻게 움직일까? (사람 눈에는 비추지 않기)', '“미용실에서 뒷머리를 어떻게 볼 수 있었지?”'],
      limits: ['레이저 빛은 공기 중에서는 잘 보이지 않아요. 흰 종이에 살짝 닿게 비추면 길이 보여요.', '레이저 빛은 절대 눈에 비추지 않아요.', '유리창은 빛의 일부만 반사하고 나머지는 통과시켜요.'],
    });
  }

  /* =========================================================
     s5124 물과 유리를 만난 빛 [6과02-02]
     ========================================================= */
  if (has('s5124')) {
    function tank(mat, straight, p) {
      const t = ease(seg(p, .1, .8)), end = p >= .9;
      const smoke = Array.from({ length: 34 }, (_, i) => `<circle cx="${160 + (i * 89) % 480}" cy="${f(70 + (i * 37) % (mat === 'water' ? 165 : 150))}" r="${10 + i % 4 * 5}" fill="#c9d3e6" fill-opacity=".12"/>`).join('');
      const medium = mat === 'water'
        ? `<path d="M140 260 H660 V448 H140Z" fill="#7cc7e8" fill-opacity=".55"/><path d="M140 260 H660" stroke="#cdeeff" stroke-width="5"/>${chip(610, 232, '공기', 34)}${chip(610, 410, '물', 34)}`
        : `<path d="M140 340 H660 V448 H140Z" fill="#111728" fill-opacity=".4"/><rect x="180" y="240" width="440" height="100" rx="4" fill="#bfe3ee" fill-opacity=".6" stroke="#e3fafc" stroke-width="5"/><path d="M220 340 L204 448 M580 340 L596 448" stroke="#adb5bd" stroke-width="12" ${RJ}/>${chip(586, 302, '유리', 34)}${chip(610, 205, '공기', 34)}`;
      let pts, a, ghost = '';
      if (straight) { pts = [[400, 100], [400, 430]]; a = 90; }
      else if (mat === 'water') { pts = [[231.5, 118.6], [400, 260], [519, 430]]; a = 40; ghost = 'M400 260 L570 402.7'; }
      else { pts = [[222, 124], [360, 240], [420, 340], [515, 420]]; a = 40; ghost = 'M360 240 L578 423'; }
      const heads = !end ? '' : straight ? head_(400, 200, 90) + head_(400, 396, 90) : mat === 'water' ? head_(318, 191, 40) + head_(464, 351, 55) : head_(292, 183, 40) + head_(392, 293, 59) + head_(478, 389, 40);
      const g = end && ghost ? `<path d="${ghost}" stroke="#fff" stroke-width="5" stroke-dasharray="8 14" ${RJ}/>` : '';
      const msg = end ? done_(straight ? '수직으로 들어가면 그대로 곧게 가요' : '경계에서 꺾여서 나아가요') : '';
      const glass = `<path d="M140 60 V448 H660 V60" fill="none" stroke="#8ec5e8" stroke-width="9" ${RJ}/>`;
      return svg(`<rect width="800" height="500" rx="28" fill="#1c2236"/>${smoke}${medium}${g}${beam(pts, t)}${heads}${glass}${pointer(pts[0][0], pts[0][1], a)}${msg}`, mat === 'water' ? '물이 든 수조에 레이저 비추기' : '유리판에 레이저 비추기');
    }
    const hookArt = () => svg(`<rect width="800" height="500" rx="28" fill="#2b2a35"/><path d="M0 0 H800 V500 H0Z M300 0 L330 40 L420 52 L470 0Z" fill="#3d3b49" fill-rule="evenodd"/><path d="M330 30 L420 40 L470 350 L380 350Z" fill="#fff3bf" fill-opacity=".45"/><path d="M0 350 q100 -22 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#1d4f70"/><path d="M60 392 q40 -12 80 0 M560 418 q40 -12 80 0 M250 454 q40 -12 80 0" fill="none" stroke="#74c0fc" stroke-width="6" ${RJ}/><path d="M0 0 H150 C130 90 90 130 60 250 C40 300 20 320 0 330Z M800 0 H640 C660 110 720 150 740 260 C760 310 785 320 800 330Z" fill="#232230"/><text x="425" y="446" font-size="80" text-anchor="middle" fill="#fff">?</text>`, '동굴 구멍으로 들어온 빛이 물에 닿는 장면');
    const FIRST = ['물에서도 똑같이 곧게만 가요', '물에 닿으면 사라져요', '물에 들어갈 때 꺾일 수 있어요', '아직 잘 모르겠어요'];
    const PICK = [['B', '꺾여서 가요'], ['S', '그대로 곧게 가요']];
    const BEND = [
      { k: 'wo', btn: '💧 물에 비스듬히', q: '공기에서 <em>물</em>로 <em>비스듬히</em> 비추면?', picks: PICK, whys: ['물질이 바뀌어서', '빛은 직진하니까', G], go: '🔴 비추기', ans: ['B'], ms: 3400, play: p => tank('water', false, p), result: { name: '물·비스듬히', what: '꺾여서 가요', note: '물과 공기의 경계에서 꺾여요' } },
      { k: 'wv', btn: '💧 물에 수직으로', q: '물에 <em>수직</em>으로(똑바로 위에서) 비추면?', picks: PICK, whys: ['물질이 바뀌어서', '똑바로 들어가서', G], go: '🔴 비추기', ans: ['S'], ms: 3000, play: p => tank('water', true, p), result: { name: '물·수직', what: '그대로 곧게 가요', note: '꺾이지 않아요' } },
      { k: 'go', btn: '🧊 유리에 비스듬히', q: '공기에서 <em>유리</em>로 <em>비스듬히</em> 비추면?', picks: PICK, whys: ['유리도 물처럼 다른 물질이라', '유리는 딱딱해서 막혀서', G], go: '🔴 비추기', ans: ['B'], ms: 3600, play: p => tank('glass', false, p), result: { name: '유리·비스듬히', what: '꺾여서 가요', note: '나올 때 한 번 더 꺾여요' } },
      { k: 'gv', btn: '🧊 유리에 수직으로', q: '유리에 <em>수직</em>으로 비추면?', picks: PICK, whys: ['물의 결과를 보니', '유리는 다를 것 같아서', G], go: '🔴 비추기', ans: ['S'], ms: 3000, play: p => tank('glass', true, p), result: { name: '유리·수직', what: '그대로 곧게 가요', note: '꺾이지 않아요' } },
    ];
    const card = i => i === 0 ? tank('water', false, 1) : i === 1 ? tank('water', true, 1) : i === 2 ? tank('glass', false, 1) : svg(`${day('#e5f4ff')}${chip(400, 190, '빛이 굴절하는 도구', 46)}${chip(400, 270, '렌즈', 60, '#c2255c')}${chip(400, 360, '다음 방에서 만나요', 40)}`, '렌즈');
    const Q_MYTH = [
      { q: '친구가 말해요. “빛은 물에 들어갈 때 <em>언제나</em> 꺾여.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['똑바로 위에서 비췄을 때를 떠올려요.'], why: '맞아요! <em>수직</em>으로 들어가면 꺾이지 않아요.', art: s => s ? tank('water', true, 1) : talk('“물에 들어갈 땐', '언제나 꺾여.”') },
    ];
    const Q_PRAC = [
      { q: '빛이 서로 다른 물질의 경계에서 꺾여서 나아가는 현상은?', opts: ['빛의 굴절', '빛의 반사', '빛의 직진'], ans: '빛의 굴절', hints: ['‘굽을 굴’, ‘꺾을 절’.'], why: '맞아요! <em>빛의 굴절</em>이에요.', art: s => s ? tank('water', false, 1) : quiet(tank('water', false, 1)) },
      { q: '물에 레이저를 <em>비스듬히</em> 비추었어요. 빛이 꺾이는 곳은?', opts: ['공기와 물의 경계', '레이저 지시기 바로 앞', '물속 한가운데'], ans: '공기와 물의 경계', hints: ['선의 방향이 바뀐 곳을 찾아요.'], why: '맞아요! <em>경계</em>에서 꺾여요.', art: s => tank('water', false, s ? 1 : 0) },
      { q: '거울에서 방향이 바뀌는 것과 물에 들어가며 꺾이는 것, 다른 점은?', opts: ['굴절은 빛이 다른 물질 속으로 들어가요', '반사는 빛이 거울 속으로 들어가요', '두 가지는 똑같은 현상이에요'], ans: '굴절은 빛이 다른 물질 속으로 들어가요', hints: ['빛이 되돌아 나왔나요, 들어갔나요?'], why: '맞아요! <em>반사</em>는 되돌아 나오고, <em>굴절</em>은 다른 물질로 들어가며 꺾여요.', art: s => s ? tank('water', false, 1) : quiet(tank('water', false, 1)) },
    ];
    window.SROOM.add({
      id: 's5124', labStep: 2, reviewLabel: '💧 수조 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 동굴 구멍으로 들어온 빛이 <em>물</em>을 만났어요.`, sub: '물속에서 빛은 어디로 갈까요?' }),
        S_.first({ art: hookArt, q: '곧게 가던 빛이 <em>물</em>에 들어가면?', opts: FIRST }),
        S_.trials({ key: 'bend', cols: 'c2', head: '우유 몇 방울과 향 연기를 넣은 <em>수조</em>예요. 빛의 길이 보여요.', art: k => k === 'go' ? tank('glass', false, 0) : k === 'gv' ? tank('glass', true, 0) : k === 'wv' ? tank('water', true, 0) : tank('water', false, 0), thumb: k => thumbOf(k[0] === 'w' ? tank('water', k === 'wv', 1) : tank('glass', k === 'gv', 1)), cases: BEND, after: conclude('공기에서 물이나 유리로 비스듬히 들어가면 빛이 경계에서 꺾여요. 이것을 빛의 굴절이라고 해요. 수직으로 들어가면 그대로 가요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['빛이 서로 다른 물질의 경계에서 <em>꺾여서</em> 나아가는 것이 <em>빛의 굴절</em>이에요.', '<em>수직</em>으로 들어가면 꺾이지 않고 곧게 가요.', '공기와 <em>유리</em>의 경계에서도 빛이 굴절해요.', '이 성질을 이용한 도구가 <em>렌즈</em>예요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '물에 빛을 비출 때 <em>꺾일 때</em>와 <em>안 꺾일 때</em>를 말해 봐요.', wonders: ['물속 물체는 왜 떠 보일까?', '물속에서 밖으로 비추면?', '렌즈를 만나면 어떻게 될까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 빛의 굴절을 알아냈어요!`,
      qNames: { m0: '언제나 꺾일까', p0: '빛의 굴절', p1: '꺾이는 곳', p2: '반사와 굴절' },
      preds: predsOf([['bend', BEND]]),
      talk: ['투명한 컵에 물을 담고 빨대를 비스듬히 넣어 옆에서 보면 어떻게 보일까?', '“어느 곳에서 꺾여 보였어? 물속이야, 물의 겉이야?”'],
      limits: ['실제로는 경계에서 빛의 일부가 반사되기도 해요. 그림에는 꺾여 들어가는 빛만 그렸어요.', '점선은 ‘꺾이지 않았다면 갔을 길’을 견주어 보려고 그린 것이에요.', '여기서는 공기에서 물·유리로 들어갈 때를 다뤄요.'],
    });
  }

  /* =========================================================
     s5125 볼록 렌즈와 오목 렌즈 [6과02-02]
     ========================================================= */
  if (has('s5125')) {
    const GL = 'fill="#bfe9f5" fill-opacity=".75" stroke="#e3fafc" stroke-width="6" stroke-linejoin="round"';
    const LENS = {
      flat: `<rect x="382" y="120" width="36" height="260" rx="6" ${GL}/>`,
      vex: `<path d="M400 116 Q464 250 400 384 Q336 250 400 116Z" ${GL}/>`,
      cave: `<path d="M360 120 H440 Q392 250 440 380 H360 Q408 250 360 120Z" ${GL}/>`,
    };
    const END = { flat: [180, 320], vex: [311, 189], cave: [49, 451] };
    function rays(k, p) {
      const t = ease(seg(p, .1, .8)), end = p >= .9, e = END[k];
      const lines = [[[130, 180], [400, 180], [700, e[0]]], [[130, 250], [700, 250]], [[130, 320], [400, 320], [700, e[1]]]];
      const laser = `<g ${RJ}><rect x="30" y="140" width="100" height="220" rx="18" fill="#495057" stroke="#adb5bd" stroke-width="5"/>${[180, 250, 320].map(y => `<rect x="112" y="${y - 12}" width="18" height="24" fill="#adb5bd"/>`).join('')}<rect x="52" y="116" width="44" height="24" rx="7" fill="#fa5252"/></g>`;
      const heads = end ? [180, 250, 320].map((y, i) => head_(250, y, 0)).join('') : '';
      const msg = end ? done_({ flat: '그대로 곧게 지나가요', vex: '바깥쪽 빛이 가운데 쪽으로 꺾여요', cave: '바깥쪽 빛이 바깥쪽으로 꺾여요' }[k]) : '';
      return svg(`<rect width="800" height="500" rx="28" fill="#1c2236"/>${LENS[k]}${lines.map(l => beam(l, t)).join('')}${heads}${laser}${msg}`, '세 갈래 레이저 빛과 렌즈 (위에서 본 모습)');
    }
    const shapes = (order, labels) => svg(`${day('#22304f')}${order.map((k, i) => `<g transform="translate(${i ? 190 : -190} 0)">${LENS[k]}</g>`).join('')}${labels.map((t, i) => chip(i ? 590 : 210, 444, t, 40)).join('')}`, '두 렌즈의 옆모양');
    const hookArt = () => shapes(['vex', 'cave'], ['가', '나']);
    const FIRST = ['두 렌즈에서 빛이 똑같이 가요', '렌즈 모양에 따라 다르게 꺾여요', '빛이 렌즈에서 멈춰요', '아직 잘 모르겠어요'];
    const PICK = [['I', '가운데 쪽으로 꺾여요'], ['O', '바깥쪽으로 꺾여요'], ['S', '곧장 가요']];
    const THRU = [
      { k: 'flat', btn: '▮ 평평한 유리', q: '<em>평평한 유리</em>에 똑바로 비추면 바깥쪽 두 빛은?', picks: PICK, whys: ['수직으로 들어가서', '유리라서 꺾일 것 같아서', G], go: '🔴 비추기', ans: ['S'], ms: 3000, play: p => rays('flat', p), result: { name: '평평한 유리', what: '곧장 가요', note: '수직으로 들어가서 그대로' } },
      { k: 'vex', btn: '( ) 볼록 렌즈', q: '<em>가운데가 두꺼운</em> 렌즈를 지나면 바깥쪽 두 빛은?', picks: PICK, whys: ['렌즈 겉이 둥글게 기울어서', '평평한 유리와 같을 것 같아서', G], go: '🔴 비추기', ans: ['I'], ms: 3600, play: p => rays('vex', p), result: { name: '볼록 렌즈', what: '가운데 쪽으로 꺾여요', note: '가운데가 가장자리보다 두꺼워요' } },
      { k: 'cave', btn: ') ( 오목 렌즈', q: '<em>가운데가 얇은</em> 렌즈를 지나면 바깥쪽 두 빛은?', picks: PICK, whys: ['볼록 렌즈와 모양이 반대라서', '렌즈는 다 같을 것 같아서', G], go: '🔴 비추기', ans: ['O'], ms: 3600, play: p => rays('cave', p), result: { name: '오목 렌즈', what: '바깥쪽으로 꺾여요', note: '가운데가 가장자리보다 얇아요' } },
    ];
    const card = i => i === 0 ? shapes(['vex', 'cave'], ['볼록 렌즈', '오목 렌즈']) : i === 1 ? rays('vex', 1) : i === 2 ? rays('cave', 1) : rays('vex', 1);
    const Q_PRAC = [
      { q: '<em>볼록 렌즈</em>는 어느 것일까요?', opts: ['가', '나'], ans: '나', keepOrder: true, cls: 'c2', hints: ['가운데가 두꺼운 것을 찾아요.'], why: '맞아요! 볼록 렌즈는 <em>가운데가 두꺼워요</em>.', art: s => shapes(['cave', 'vex'], s ? ['가: 오목', '나: 볼록'] : ['가', '나']) },
      { q: '빛이 이렇게 나아갔어요. 어떤 렌즈를 지났을까요?', opts: ['볼록 렌즈', '오목 렌즈'], ans: '오목 렌즈', keepOrder: true, cls: 'c2', hints: ['바깥쪽 빛이 벌어졌나요, 모였나요?'], why: '맞아요! <em>오목 렌즈</em>를 지난 빛은 바깥쪽으로 꺾여요.', art: s => svg(`<rect width="800" height="500" rx="28" fill="#1c2236"/>${s ? LENS.cave : ''}${[[[60, 180], [400, 180], [700, 49]], [[60, 250], [700, 250]], [[60, 320], [400, 320], [700, 451]]].map(l => beam(l, 1)).join('')}${s ? '' : '<rect x="340" y="110" width="120" height="280" rx="20" fill="#868e96"/><text x="400" y="286" font-size="100" text-anchor="middle" fill="#fff">?</text>'}`, '렌즈를 지난 빛') },
      { q: '<em>볼록 렌즈</em>를 지난 빛은 어떻게 나아갈까요?', opts: ['가운데 쪽으로 꺾여요', '바깥쪽으로 꺾여요', '되돌아와요'], ans: '가운데 쪽으로 꺾여요', hints: ['세 빛이 어디로 모였나요?'], why: '맞아요! <em>가운데 쪽</em>으로 굴절해요.', art: s => rays('vex', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5125', labStep: 2, reviewLabel: '🔍 렌즈 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 두 렌즈를 옆에서 잘라 봤어요. <em>모양</em>이 달라요!`, sub: '빛을 비추면 무엇이 다를까요?' }),
        S_.first({ art: hookArt, q: '모양이 다른 두 렌즈를 지난 <em>빛</em>은?', opts: FIRST }),
        S_.trials({ key: 'thru', cols: 'c3', head: '위에서 본 모습이에요. <em>세 갈래 빛</em>을 비춰요.', art: k => rays(k || 'vex', 0), thumb: k => thumbOf(rays(k, 1)), cases: THRU, after: conclude('볼록 렌즈를 지난 빛은 가운데 쪽으로, 오목 렌즈를 지난 빛은 바깥쪽으로 꺾여요. 렌즈는 빛의 굴절을 이용한 도구예요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>볼록 렌즈</em>는 가운데가 두껍고, <em>오목 렌즈</em>는 가운데가 얇아요.', '볼록 렌즈를 지난 빛은 <em>가운데 쪽</em>으로 굴절해요.', '오목 렌즈를 지난 빛은 <em>바깥쪽</em>으로 굴절해요.', '어느 렌즈든 <em>가운데를 똑바로</em> 지난 빛은 곧게 가요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>볼록 렌즈</em>와 <em>오목 렌즈</em>의 다른 점을 말해 봐요.', wonders: ['돋보기는 어떤 렌즈일까?', '안경은 어떤 렌즈일까?', '볼록 렌즈로 보면 왜 커 보일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 두 렌즈의 차이를 찾았어요!`,
      qNames: { p0: '볼록 렌즈의 모양', p1: '벌어진 빛', p2: '볼록 렌즈의 빛' },
      preds: predsOf([['thru', THRU]]),
      talk: ['돋보기를 만져 보고 가운데와 가장자리 두께를 견줘 볼까? (햇빛을 모아 물건이나 손에 비추지 않기)', '“돋보기로 글씨를 보면 어떻게 보여?”'],
      limits: ['렌즈의 두께와 빛이 꺾인 정도는 잘 보이도록 크게 그렸어요.', '실제로는 렌즈에 들어갈 때와 나올 때 두 번 꺾여요. 그림은 한 번에 꺾이게 간단히 그렸어요.'],
    });
  }

  /* =========================================================
     s5126 거울과 렌즈의 쓰임새 [6과02-03]
     ========================================================= */
  if (has('s5126')) {
    const flower = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="0" cy="-24" rx="15" ry="22" transform="rotate(${i * 60})" fill="#f783ac" stroke="#c2255c" stroke-width="4"/>`).join('')}<circle r="17" fill="#ffd43b" stroke="#e8a800" stroke-width="4"/></g>`;
    function peri(n, p) {
      const t = ease(seg(p, .1, .8)), end = p >= .9;
      const wall = `<g><rect x="210" y="200" width="70" height="240" fill="#c56a4c" stroke="#7d3c28" stroke-width="5"/>${[240, 280, 320, 360, 400].map((y, i) => `<path d="M210 ${y} H280 M${i % 2 ? 232 : 258} ${y - 40} V${y}" stroke="#f1d2c4" stroke-width="4"/>`).join('')}</g>`;
      const tubeB = `<path d="M330 80 H430 V340 H520 V420 H330 V170 H330Z" fill="#dee2e6"/><path d="M330 90 V80 H430 V340 H520 M520 420 H330 V170" fill="none" stroke="#495057" stroke-width="9" ${RJ}/>`;
      const mir = y => `<path d="M340 ${y - 40} L420 ${y + 40}" stroke="#495057" stroke-width="18" ${RJ}/><path d="M340 ${y - 40} L420 ${y + 40}" stroke="#a5d8ff" stroke-width="9" ${RJ}/>`;
      const mirrors = n === 0 ? '' : n === 1 ? mir(130) : mir(130) + mir(380);
      const path = n === 0 ? [[120, 130], [424, 130]] : n === 1 ? [[120, 130], [380, 130], [380, 414]] : [[120, 130], [380, 130], [380, 380], [546, 380]];
      const msg = end ? done_(n === 2 ? '담 너머 꽃이 보여요' : '꽃이 보이지 않아요') : '';
      return svg(`${day('#e5f4ff')}<path d="M0 440 H800 V500 H0Z" fill="#8fbf72"/><path d="M100 150 C92 270 106 350 100 440" fill="none" stroke="#51a93f" stroke-width="12" ${RJ}/>${wall}${tubeB}${mirrors}${beam(path, t, '#f59f00', 10)}${end && n === 2 ? head_(470, 380, 0, '#f59f00') : ''}${flower(100, 130)}${eye(600, 380, -1)}${msg}`, '담과 통, 거울');
    }
    const ant = `<g transform="translate(400 280)" ${RJ} fill="#3b2a1e" stroke="#3b2a1e"><ellipse cx="-18" rx="11" ry="8"/><circle r="6"/><circle cx="14" cy="-2" r="8"/><path d="M-6 4 l-8 14 M2 4 l0 16 M8 4 l10 14 M16 -8 l8 -12 M10 -9 l0 -13" fill="none" stroke-width="3"/></g>`;
    const SIT = [
      // 세수한 내 얼굴
      `${day('#e9f6ff')}<g ${RJ}><path d="M300 300 C300 180 340 110 400 110 C460 110 500 180 500 300 C500 380 450 420 400 420 C350 420 300 380 300 300Z" fill="#ffd8b5" stroke="#c98d5f" stroke-width="6"/><path d="M298 250 C290 130 360 80 420 92 C490 96 520 160 504 250 C480 190 440 180 420 150 C390 200 340 210 298 250Z" fill="#5b3a29"/><ellipse cx="360" cy="270" rx="12" ry="16" fill="#241a14"/><ellipse cx="440" cy="270" rx="12" ry="16" fill="#241a14"/><path d="M364 352 q36 30 72 0" fill="none" stroke="#a0522d" stroke-width="8"/><circle cx="452" cy="326" r="14" fill="#fff" stroke="#74c0fc" stroke-width="4"/></g>${chip(400, 56, '내 얼굴에 묻은 거품을 보려면?', 36)}`,
      // 작은 개미
      `${day('#f4fbe8')}<path d="M0 300 q200 -20 400 0 t400 0 V500 H0Z" fill="#c9e4a0"/>${ant}${chip(400, 90, '아주 작은 개미를 크게 보려면?', 36)}`,
      // 뒤에 오는 차
      `${day('#e9eef7')}<path d="M0 340 H800 V470 H0Z" fill="#868e96"/><path d="M20 405 H780" stroke="#fff" stroke-width="8" stroke-dasharray="44 30"/>${[[150, '#4dabf7'], [530, '#ffa94d']].map(([x, c]) => `<g transform="translate(${x} 372)" ${RJ}><path d="M-92 20 V-12 L-56 -18 L-34 -58 H38 L66 -18 L94 -10 V20Z" fill="${c}" stroke="#343a40" stroke-width="6"/><path d="M-30 -48 H0 V-20 H-44Z M12 -48 H32 L50 -20 H12Z" fill="#e7f5ff" stroke="#343a40" stroke-width="4"/><circle cx="-52" cy="24" r="22" fill="#343a40"/><circle cx="56" cy="24" r="22" fill="#343a40"/></g>`).join('')}${chip(400, 90, '고개를 돌리지 않고', 36)}${chip(400, 150, '뒤에 오는 차를 보려면?', 36)}`,
      // 멀리 있는 새
      `${day('#dff0ff')}<path d="M0 420 C200 360 420 400 800 340 V500 H0Z" fill="#8fbf72"/><g ${RJ}><path d="M640 366 V296" stroke="#7a5230" stroke-width="10"/><circle cx="640" cy="274" r="34" fill="#4c9a44"/><path d="M628 236 q6 -12 14 -2 q8 -10 14 2 q-8 0 -14 8 q-6 -8 -14 -8z" fill="#c92a2a"/></g>${eye(150, 300, 1)}${chip(400, 90, '멀리 있는 새를 크게 보려면?', 36)}`,
      // 반복 무늬
      `${day('#201c33')}<g transform="translate(400 250)">${Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60})${i % 2 ? ' scale(-1 1)' : ''}"><path d="M0 0 L104 -180 H-104Z" fill="#35305a" stroke="#6c63a8" stroke-width="3"/><circle cx="-30" cy="-112" r="24" fill="#ffd43b"/><path d="M20 -158 l26 46 h-52z" fill="#4dabf7"/><path d="M12 -76 l18 -18 l18 18 l-18 18z" fill="#ff6b6b"/></g>`).join('')}</g>`,
    ];
    const sit = i => svg(SIT[i], ['거품 묻은 얼굴', '작은 개미', '도로의 차', '멀리 있는 새', '반복되는 무늬'][i]);
    const hookArt = () => svg(`${day('#e5f4ff')}<path d="M0 440 H800 V500 H0Z" fill="#8fbf72"/><path d="M100 150 C92 270 106 350 100 440" fill="none" stroke="#51a93f" stroke-width="12" ${RJ}/><rect x="210" y="200" width="70" height="240" fill="#c56a4c" stroke="#7d3c28" stroke-width="5"/>${flower(100, 130)}${eye(600, 380, -1)}<text x="440" y="300" font-size="110" text-anchor="middle" fill="#e8590c">?</text>`, '담 너머에 핀 꽃과 담 아래의 눈');
    const FIRST = ['거울로 빛의 방향을 바꿔요', '눈을 크게 뜨면 돼요', '빛은 담을 돌아서 와요', '아직 잘 모르겠어요'];
    const PERI = [
      { k: 'm0', btn: '▯ 빈 통', q: '<em>빈 통</em>을 대고 보면 담 너머 꽃이 보일까?', picks: [['Y', '보여요'], ['N', '안 보여요']], whys: ['통이 위로 솟아서', '빛이 꺾어 돌지 못해서', G], go: '👁️ 보기', ans: ['N'], ms: 3200, play: p => peri(0, p), result: { name: '빈 통', what: '안 보여요', note: '빛이 곧게 가다 벽에 닿아요' } },
      { k: 'm1', btn: '◸ 거울 1장', q: '통 <em>위쪽에만</em> 거울을 비스듬히 넣으면?', picks: [['Y', '보여요'], ['N', '안 보여요']], whys: ['거울이 빛을 아래로 보내서', '눈 쪽으로 보낼 거울이 더 필요해서', G], go: '👁️ 보기', ans: ['N'], ms: 3400, play: p => peri(1, p), result: { name: '거울 1장', what: '안 보여요', note: '빛이 통 바닥으로 가요' } },
      { k: 'm2', btn: '◸◸ 거울 2장', q: '<em>아래에도</em> 거울을 넣으면?', picks: [['Y', '보여요'], ['N', '안 보여요']], whys: ['빛이 두 번 방향을 바꿔 눈에 와서', '거울이 많으면 어두워져서', G], go: '👁️ 보기', ans: ['Y'], ms: 3800, play: p => peri(2, p), result: { name: '거울 2장', what: '꽃이 보여요', note: '이런 도구가 잠망경이에요' } },
    ];
    const list = (title, a, b) => svg(`${day('#fff7e0')}${chip(400, 130, title, 52, '#c2255c')}${chip(400, 260, a, 44)}${chip(400, 350, b, 44)}`, title);
    const card = i => i === 0 ? list('거울', '세면대 거울 · 옷 가게 거울', '자동차 뒷거울 · 승강기 거울') : i === 1 ? list('렌즈', '돋보기안경 · 현미경 · 사진기', '망원경 · 쌍안경 · 빔 프로젝터') : i === 2 ? peri(2, 1) : sit(4);
    const q2 = (i, text, ans, why, hint) => ({ q: text, opts: ['🪞 거울', '🔍 렌즈'], ans, keepOrder: true, cls: 'c2', hints: [hint], why, art: () => sit(i) });
    const Q_USE = [
      q2(0, '내 <em>얼굴</em>을 보고 싶어요. 무엇을 이용할까요?', '🪞 거울', '맞아요! 내 얼굴에서 나온 빛이 <em>거울</em>에서 반사되어 눈에 와요.', '빛을 되돌려 보내야 해요.'),
      q2(1, '작은 것을 <em>크게</em> 보고 싶어요. 무엇을 이용할까요?', '🔍 렌즈', '맞아요! 돋보기나 현미경은 <em>렌즈</em>를 이용해요.', '빛을 통과시키며 꺾는 것은?'),
      q2(2, '운전하며 <em>뒤</em>를 보려면 무엇을 이용할까요?', '🪞 거울', '맞아요! 자동차 <em>뒷거울</em>이 뒤의 빛을 반사해 줘요.', '뒤에서 온 빛의 방향을 바꿔야 해요.'),
      q2(3, '멀리 있는 것을 <em>크게</em> 보려면 무엇을 이용할까요?', '🔍 렌즈', '맞아요! 망원경과 쌍안경은 <em>렌즈</em>를 이용해요.', '쌍안경 앞에는 무엇이 달려 있나요?'),
      q2(4, '<em>만화경</em> 속 무늬가 여러 번 반복돼요. 안에 무엇이 들어 있을까요?', '🪞 거울', '맞아요! 거울 여러 장에서 빛이 <em>거듭 반사</em>돼요.', '같은 모습을 자꾸 비춰 주는 것은?'),
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “잠망경은 <em>렌즈</em>가 빛을 모아서 담 너머를 보여 줘.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['통 안에 무엇을 넣었나요?'], why: '맞아요! 여기서 만든 잠망경은 <em>거울 두 장</em>에서 빛이 반사돼요.', art: s => s ? peri(2, 1) : talk('“잠망경은 렌즈로', '담 너머를 보여 줘.”') },
    ];
    window.SROOM.add({
      id: 's5126', labStep: 2, reviewLabel: '🔭 통 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 담 너머에 <em>꽃</em>이 피었대요. 담보다 키가 작은데 어떻게 볼까요?`, sub: '통과 거울로 도구를 만들어 봐요.' }),
        S_.first({ art: hookArt, q: '담 너머 꽃을 <em>보려면</em>?', opts: FIRST }),
        S_.trials({ key: 'peri', cols: 'c3', head: '<em>ㄱ자 통</em> 속에 거울을 몇 장 넣을까요?', art: k => peri(k === 'm2' ? 2 : k === 'm1' ? 1 : 0, 0), thumb: k => thumbOf(peri(+k[1], 1)), cases: PERI, after: conclude('거울 두 장이 빛의 방향을 두 번 바꿔서 담 너머가 보여요. 이렇게 거울과 렌즈의 성질을 이용해 도구를 만들어요.') }),
        S_.concept({ head: '우리 주위에서 찾아볼까요? 카드를 눌러요.', cards: ['<em>거울</em>은 빛의 반사를 이용해요.', '<em>렌즈</em>는 빛의 굴절을 이용해요.', '<em>잠망경</em>은 거울로 숨은 곳을 보는 도구예요.', '<em>만화경</em>은 거울로 여러 가지 무늬를 만들어요.'], art: card }),
        S_.quiz({ key: 'u', items: Q_USE, title: '🔎 거울일까 렌즈일까' }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '거울이나 렌즈로 <em>어떤 도구</em>를 만들고 싶은지, 어떤 성질을 쓰는지 말해 봐요.', wonders: ['만화경을 직접 만들면?', '망원경은 어떻게 만들까?', '자동차 옆 거울은 왜 다르게 보일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 거울과 렌즈의 쓰임새를 찾았어요!`,
      qNames: { u0: '얼굴 비추기', u1: '작은 것 크게', u2: '뒤 보기', u3: '먼 것 크게', u4: '만화경', m0: '잠망경' },
      preds: predsOf([['peri', PERI]]),
      talk: ['집에서 거울이나 렌즈가 있는 물건을 함께 찾아 “무엇에 쓰지? 빛을 어떻게 하지?” 이야기해 볼까?', '우유갑과 작은 거울 두 장으로 잠망경을 함께 만들어 보자. (거울 모서리 조심)'],
      limits: ['망원경 가운데에는 렌즈 대신 거울을 쓰는 것도 있어요.', '잠망경 그림은 빛 한 줄기만 그렸어요. 실제로는 꽃에서 온 많은 빛이 눈에 들어와요.'],
    });
  }
})();
