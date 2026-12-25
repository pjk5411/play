/* =========================================================
   과학 탑 「지구가 당기는 힘, 중력」(s3114, 교육과정 밖) · 새 방식 (jaeverse 과학 박재국)
   성취기준 없음: 교육과정 밖 도전·심화 방
   빨간 화살표 = 중력(늘 지구 중심 쪽). 파란 화살표 = 움직이는 방향.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.force) return;
  const { svg, chip, sky, arrow, myth, room } = window.SROOM.force;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const ground = `<rect y="420" width="800" height="80" fill="#9fca86"/><path d="M0 420 H800" stroke="#5f8f3f" stroke-width="5"/>`;
  const ball = (x, y, r = 24, c = '#e5484d') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" stroke="#1f2937" stroke-width="4"/><path d="M${f(x - r * .55)} ${f(y - r * .35)} q ${f(r * .2)} ${f(-r * .35)} ${f(r * .55)} ${f(-r * .35)}" fill="none" stroke="#fff" stroke-width="5" opacity=".7" stroke-linecap="round"/>`;
  /* 공을 잡은 손(옆모습): (x, y)는 잡고 있는 공의 가운데. flip이면 손바닥이 아래에서 받쳐요. */
  const hand = (x, y, flip) => `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${flip ? -1 : 1})" stroke="#a96f4a" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M 2 -50 C 26 -52 42 -36 47 -16 C 50 -4 52 8 46 14 C 39 20 31 14 32 4 C 31 -10 26 -22 12 -30Z" fill="#e9b48d"/>
    <path d="M -128 -74 C -104 -72 -88 -72 -72 -70 C -52 -74 -34 -68 -18 -60 C -2 -58 16 -52 27 -42 C 37 -32 42 -18 42 -6 C 43 4 37 10 31 8 C 24 6 24 -2 24 -10 C 22 -22 14 -32 0 -35 C -10 -37 -18 -36 -22 -30 C -28 -22 -28 -10 -26 0 C -24 10 -32 16 -39 11 C -47 5 -48 -12 -46 -24 C -52 -32 -62 -38 -76 -38 C -94 -38 -110 -34 -128 -32Z" fill="#f6cda4"/>
    <path d="M -46 -24 C -42 -38 -30 -46 -14 -46 M 4 -52 C 12 -48 18 -42 20 -36 M -80 -52 C -68 -50 -60 -46 -56 -40" fill="none" stroke-width="2.5"/>
    <path d="M 31 -6 C 34 -10 39 -9 39 -3 C 39 3 36 5 32 4Z M -38 1 C -35 -4 -30 -3 -30 3 C -30 8 -33 10 -37 9Z" fill="#fbe3d0" stroke-width="2"/></g>`;
  /* 손에서 놓기 / 위로 / 옆으로 */
  function toss(kind, p = 0, o = {}) {
    const t = clamp((p - .15) / .7);
    let pos, path = '', vx = 0, vy = 0;
    if (kind === 'drop') { pos = [400, 180 + 214 * t * t]; vy = t > 0 && t < 1 ? 1 : 0; }
    if (kind === 'up') { const u = t * 2.2; pos = [400, 340 - 210 * (2 * u - u * u)]; vy = u < 1 ? -1 : 1; if (u >= 2) pos = [400, 340 + 54 * Math.min(1, (u - 2) / .2)]; }
    if (kind === 'side') { pos = [190 + 470 * t, 180 + 216 * t * t]; vx = 1; vy = t; }
    const trail = Array.from({ length: 10 }, (_, i) => { const s = t * (i / 10), u = s * 2.2; const q = kind === 'drop' ? [400, 180 + 214 * s * s] : kind === 'side' ? [190 + 470 * s, 180 + 216 * s * s] : [400, u < 2 ? 340 - 210 * (2 * u - u * u) : 340 + 54 * Math.min(1, (u - 2) / .2)]; return t > 0 && kind !== 'up' ? `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="6" fill="#94a3b8" opacity=".8"/>` : ''; }).join('');
    const flying = p > .15 && t < 1;
    const g = flying ? arrow(pos[0] + 44, pos[1] - 10, pos[0] + 44, pos[1] + 66, '#e5484d', 10) + chip(pos[0] + 104, pos[1] + 46, '중력', 28, '#b91c1c') : '';
    const vs = vx ? pos[0] - 90 : pos[0] - 46;
    const v = flying && (vx || vy) ? arrow(vs, pos[1], vs + (vx ? 56 : 0), pos[1] + (vx ? 56 * vy : 64 * vy), '#2a8fd8', 8) + chip(vx ? Math.max(60, vs + 10) : vs - 62, vx ? pos[1] + 56 * vy + 34 : pos[1] - 8, '움직임', 26, '#0b63c5') : '';
    const h = kind === 'side' ? (p <= .15 ? hand(190, 180) : hand(150, 160)) : kind === 'up' ? (p <= .15 ? hand(400, 340, true) : hand(290, 340, true)) : (p <= .15 ? hand(400, 180) : hand(360, 150));
    const name = { drop: '가만히 놓기', up: '위로 던지기', side: '옆으로 던지기' }[kind];
    return svg(`${sky()}${ground}${trail}${p <= .15 ? ball(pos[0], pos[1]) + h : h + ball(pos[0], pos[1])}${g}${v}${chip(400, 52, name, 36)}${p >= 1 ? chip(400, 466, '결국 땅으로 내려왔어요', 32, '#166534') : ''}`, p >= 1 ? `${name}: 공이 땅으로 내려왔어요` : name, o.cls || '');
  }
  /* 무거운 공과 가벼운 공 */
  function pair(air, p = 0, o = {}) {
    const t = clamp((p - .15) / .7), yb = 130 + 264 * t * t;
    const yf = air ? 130 + 264 * Math.min(1, (t * .5)) : yb;
    const left = air ? `<g transform="translate(270 ${f(yf)}) rotate(${f(Math.sin(p * 14) * 18)})"><path d="M0 -26 C 22 -10 22 20 0 34 C -22 20 -22 -10 0 -26Z" fill="#cfeefc" stroke="#1f6f9c" stroke-width="4"/><path d="M0 -22 V 46" stroke="#1f6f9c" stroke-width="3"/></g>` : ball(270, yb - 4, 30, '#64748b');
    const name = air ? '쇠공과 깃털' : '무거운 쇠공과 가벼운 공';
    return svg(`${sky()}${ground}${left}${ball(530, air ? yb : yb + 6, air ? 30 : 20, air ? '#64748b' : '#e5484d')}<path d="M210 96 H 590" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>${chip(270, 466, air ? '깃털' : '무거운 쇠공', 28)}${chip(530, 466, air ? '쇠공' : '가벼운 공', 28)}${chip(400, 52, name, 34)}${p >= 1 ? chip(400, 200, air ? '깃털은 천천히 떨어져요' : '거의 동시에 땅에 닿아요', 32, air ? '#b45309' : '#047857') : ''}`, p >= 1 ? (air ? '깃털은 공기 때문에 천천히 떨어져요' : '무거운 공과 가벼운 공이 거의 동시에 떨어져요') : name, o.cls || '');
  }
  /* 지구 반대편 */
  function world(p = 0, o = {}) {
    const t = clamp((p - .2) / .6), cx = 400, cy = 270, R = 130;
    const kid = a => `<g transform="translate(${cx} ${cy}) rotate(${a}) translate(0 ${-R})" stroke-linejoin="round"><path d="M-12 0 L -8 -22 H 8 L 12 0" fill="#4f6fb0" stroke="#32477a" stroke-width="3"/><path d="M-15 -22 C -15 -48 15 -48 15 -22Z" fill="#6cc0a8" stroke="#2f7d68" stroke-width="3"/><circle cy="-54" r="13" fill="#f8d4ad" stroke="#b9805a" stroke-width="3"/><path d="M-13 -58 C -12 -74 12 -74 13 -58 C 6 -64 -6 -64 -13 -58Z" fill="#5a3a2a"/></g>`;
    const balls = [0, 90, 180, 270].map(a => { const r = R + 74 - 58 * t * t; const rad = (a - 90) * Math.PI / 180, x = cx + r * Math.cos(rad) + 26 * Math.cos(rad + Math.PI / 2), y = cy + r * Math.sin(rad) + 26 * Math.sin(rad + Math.PI / 2); const ax = cx + (r + 4) * Math.cos(rad) + 26 * Math.cos(rad + Math.PI / 2), ay = cy + (r + 4) * Math.sin(rad) + 26 * Math.sin(rad + Math.PI / 2); return ball(x, y, 11) + (p > .2 && t < 1 ? arrow(ax, ay, ax - 34 * Math.cos(rad), ay - 34 * Math.sin(rad), '#e5484d', 6) : ''); }).join('');
    return svg(`${sky('#0f172a')}<circle cx="${cx}" cy="${cy}" r="${R}" fill="#3b9ae0" stroke="#bae6fd" stroke-width="4"/><path d="M320 200 C 350 170 400 180 410 210 C 420 240 380 250 360 280 C 340 300 300 270 305 245Z M 420 300 C 470 280 500 310 480 350 C 450 380 410 360 420 300Z" fill="#7fc86b"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/><text x="${cx}" y="${cy + 30}" font-size="22" text-anchor="middle" fill="#fff">지구 중심</text>${[0, 90, 180, 270].map(kid).join('')}${balls}<text x="400" y="34" font-size="28" text-anchor="middle" fill="#fff">지구 둘레의 네 곳에서 공을 놓아요</text>${p >= 1 ? '<text x="400" y="484" font-size="28" text-anchor="middle" fill="#fde68a">모두 지구 중심 쪽(발밑)으로 떨어져요</text>' : ''}`, p >= 1 ? '지구 어디에서나 공은 지구 중심 쪽으로 떨어져요' : '지구 둘레에 선 네 사람', o.cls || '');
  }
  const apple = () => svg(`${sky()}${ground}<path d="M230 420 V 250" stroke="#8a5a2b" stroke-width="34" stroke-linecap="round"/><path d="M230 90 C 110 90 80 200 150 240 C 120 300 230 320 270 280 C 360 300 390 210 330 170 C 340 100 270 80 230 90Z" fill="#5f9f4a" stroke="#3f7a35" stroke-width="5"/><circle cx="300" cy="250" r="20" fill="#e5484d" stroke="#8f1f24" stroke-width="4"/><circle cx="190" cy="180" r="18" fill="#e5484d" stroke="#8f1f24" stroke-width="4"/><circle cx="420" cy="320" r="22" fill="#e5484d" stroke="#8f1f24" stroke-width="4"/><path d="M400 260 v 30 M 440 250 v 30" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>${chip(620, 220, '툭!', 56, '#b91c1c')}`, '나무에서 떨어지는 사과');

  room({
    id: 's3114',
    review: '🔍 무거운 공·지구 반대편 다시 보기',
    hookArt: apple,
    hook: '나무에서 사과가 <em>툭!</em> 손에서 놓은 공도 <em>툭!</em> 왜 늘 <em>아래로</em> 떨어질까?',
    sub: '직접 놓고, 던져서 알아봐요! (도전)',
    firstQ: '공을 손에서 가만히 놓으면 왜 아래로 떨어질까요?',
    first: ['지구가 당기는 힘이 있어서', '공이 아래를 좋아해서', '공기가 위에서 눌러서', '아직 잘 모르겠어요'],
    prior: {
      head: '먼저 <em>가만히</em> 놓아 봐요.',
      cases: [{ k: 'dp', btn: '✋ 가만히 놓기', q: '손에서 공을 가만히 놓으면?', picks: [['D', '아래로 떨어져요'], ['S', '그 자리에 있어요']], whys: ['늘 그랬으니까', '공이 가벼워서', '손을 놓으면 멈춰서', '그냥 그럴 것 같아서'], go: '✋ 놓기', ans: ['D'], ms: 2600, play: (p, o) => toss('drop', p, o), result: { name: '가만히 놓기', what: '아래로 떨어져요', note: '지구가 당겨요' } }],
      why: '지구는 물체를 <em>끌어당겨요</em>. 이 힘을 <em>중력</em>이라고 해요. 그럼 위로 던지면 중력은 사라질까요?',
    },
    hard: {
      head: '이번에는 <em>위로</em> 던져 봐요.',
      label: '더 알아보기 ▶',
      cases: [{ k: 'up', btn: '⬆️ 위로 던지기', q: '공이 <em>올라가는 동안</em> 중력은 어떻게 될까요?', picks: [['D', '계속 아래로 당겨요'], ['N', '없어져요'], ['U', '위로 당겨요']], whys: ['올라가도 결국 내려오니까', '올라가고 있어서', '위로 가니까 위로 당길 것 같아서', '그냥 그럴 것 같아서'], go: '⬆️ 던지기', ans: ['D'], ms: 4200, play: (p, o) => toss('up', p, o), result: { name: '위로 던지기', what: '올라가다가 내려와요', note: '중력은 늘 아래로' } }],
      ask: { key: 'tq', q: '올라가는 공의 <em>움직임</em>은 위쪽인데, <em>중력</em>의 방향은?', opts: ['아래쪽', '위쪽', '없음'], ans: '아래쪽', hints: ['빨간 화살표를 떠올려요.', '그래서 점점 느려졌어요.'], why: '맞아요! 움직이는 방향과 <em>힘의 방향</em>은 다를 수 있어요. 중력은 늘 아래라서 올라가는 공이 점점 느려져요.' },
    },
    lab: {
      head: '무게와 방향, 지구 반대편! 세 가지를 모두 해 봐요.',
      cases: [
        { k: 'pr', btn: '⚖️ 무거운 공·가벼운 공', q: '크기가 다른 단단한 공 두 개를 <em>동시에</em> 놓으면?', picks: [['S', '거의 동시에 닿아요'], ['H', '무거운 것이 훨씬 빨리']], whys: ['둘 다 지구가 당기는데 비슷할 것 같아서', '무거우면 더 빨리 떨어질 것 같아서', '가벼우면 날아가서', '그냥 그럴 것 같아서'], go: '⚖️ 놓기', ans: ['S'], ms: 2600, play: (p, o) => pair(false, p, o), result: { name: '무거운 공·가벼운 공', what: '거의 동시에 닿아요', note: '공기의 영향이 작을 때' } },
        { k: 'fa', btn: '🪶 깃털과 쇠공', q: '그럼 <em>깃털</em>과 쇠공은?', picks: [['L', '깃털이 더 천천히'], ['S', '동시에']], whys: ['깃털은 공기에 많이 걸려서', '무게가 달라도 같다고 배워서', '깃털이 가벼우니까 빨라서', '그냥 그럴 것 같아서'], go: '🪶 놓기', ans: ['L'], ms: 3600, play: (p, o) => pair(true, p, o), result: { name: '깃털과 쇠공', what: '깃털이 천천히', note: '공기가 깃털을 막아요' } },
        { k: 'wd', btn: '🌍 지구 반대편', q: '지구 <em>반대편</em> 사람이 공을 놓으면?', picks: [['C', '그 사람의 발밑(지구 중심 쪽)으로'], ['S', '우주로 떨어져요']], whys: ['지구가 어디서나 당길 것 같아서', '우리 기준으로 위라서', '반대편은 거꾸로라서', '그냥 그럴 것 같아서'], go: '🌍 놓기', ans: ['C'], ms: 3200, play: (p, o) => world(p, o), result: { name: '지구 반대편', what: '지구 중심 쪽으로', note: '“아래”는 지구 중심 쪽이에요' } },
      ],
      why: '“아래”는 <em>지구 중심 쪽</em>이에요. 그래서 지구 어디에 서 있어도 물체는 발밑으로 떨어져요.',
    },
    cards: ['지구가 물체를 <em>끌어당기는 힘</em>을 <em>중력</em>이라고 해요.', '중력은 늘 <em>지구 중심 쪽(아래)</em>으로 작용해요. 올라가는 동안에도 계속 있어요.', '공기의 영향이 작은 물체는 무게가 달라도 <em>거의 같이</em> 떨어져요. 깃털은 공기에 막혀 늦어요.', '지구 어디에서나 “아래”는 <em>발밑</em>, 곧 지구 중심 쪽이에요.'],
    cardArt: i => [apple(), toss('up', .5), pair(false, 1), world(1)][i],
    myths: [
      myth('“무거운 물체가', '늘 더 빨리 떨어져.”', '친구가 말해요. “<em>무거운 물체</em>가 늘 더 빨리 떨어져.” 맞을까요?', ['쇠공과 가벼운 공은 어땠나요?', '깃털이 늦은 까닭은 무게가 아니라 공기 때문이었어요.'], '맞아요! 공기의 영향이 작으면 <em>거의 같이</em> 떨어져요. 깃털이 늦은 것은 공기 때문이에요.', () => pair(false, 1)),
      myth('“위로 올라가는 동안은', '중력이 없어.”', '친구가 말해요. “공이 <em>올라가는 동안</em>에는 중력이 없어.” 맞을까요?', ['올라가면 왜 점점 느려질까요?', '빨간 화살표는 어느 쪽이었나요?'], '맞아요! 올라가는 동안에도 <em>중력은 아래로</em> 계속 작용해요.', () => toss('up', .5)),
    ],
    practice: [
      { q: '나무에 달린 사과가 떨어지는 <em>방향</em>은?', opts: ['지구 중심 쪽(아래)', '하늘 쪽', '옆쪽'], ans: '지구 중심 쪽(아래)', hints: ['중력은 늘 어느 쪽이었나요?', '지구가 당겨요.'], why: '맞아요! 중력은 <em>지구 중심 쪽</em>이에요.', art: () => apple() },
      { q: '옆으로 던진 공이 <em>점점 아래로</em> 휘는 까닭은?', opts: ['중력이 아래로 계속 당겨서', '공이 지쳐서', '공기가 위로 밀어서'], ans: '중력이 아래로 계속 당겨서', hints: ['옆으로 가도 당기는 힘은 있어요.', '점점 아래로 가요.'], why: '맞아요! 옆으로 가는 동안에도 <em>중력</em>이 아래로 당겨요.', art: s => toss('side', s ? 1 : 0) },
      { q: '반대편에 있는 아이가 공을 가만히 놓으면?', opts: ['발밑으로 떨어져요', '우주로 떨어져요', '공중에 떠 있어요'], ans: '발밑으로 떨어져요', hints: ['“아래”는 어디였나요?', '지구 중심 쪽이에요.'], why: '맞아요! 어디서나 <em>지구 중심 쪽</em>이 아래예요.', art: () => world(1) },
      { q: '깃털이 쇠공보다 천천히 떨어지는 주된 까닭은?', opts: ['공기가 깃털을 많이 막아서', '지구가 깃털은 안 당겨서', '깃털이 위로 날려고 해서'], ans: '공기가 깃털을 많이 막아서', hints: ['깃털은 넓고 가벼워요.', '공기에 잘 걸려요.'], why: '맞아요! 깃털은 <em>공기의 방해</em>를 많이 받아요.', art: () => pair(true, 1) },
    ],
    explainQ: '공을 어떻게 던져도 <em>땅으로 떨어지는 까닭</em>을, 직접 본 것을 들어 <em>내 말로</em> 설명해 봐요.',
    wonders: ['달에서도 중력이 있을까?', '우주 정거장에서는 왜 둥둥 떠 있을까?', '지구는 왜 물체를 당길까?', '지금은 다 알 것 같아'],
    done: '지구가 당기는 힘, 중력을 알아냈어요!',
    qNames: { tq: '힘의 방향', m0: '무거우면 빨리?', m1: '올라갈 때 중력 없음?', p0: '사과 방향', p1: '옆으로 던진 공', p2: '반대편', p3: '깃털' },
    talkTips: ['지우개와 종이를 같은 높이에서 놓아 보고, 종이를 구겨 다시 놓아 견주기', '지구본에서 반대편 나라를 찾아 “거기서도 아래는 어디?”', '“던진 공은 왜 돌아올까?” 이야기'],
    limits: ['아주 높이 올라가면 중력은 조금씩 약해져요. 교실과 마당에서의 높이에서는 거의 같아요.', '그림의 화살표는 중력만 빨간색으로, 움직임은 파란색으로 그렸어요. 공기 저항 같은 다른 힘은 생략했어요.'],
  });
  window.SROOM._art3114 = { toss, pair, world, apple };
})();
