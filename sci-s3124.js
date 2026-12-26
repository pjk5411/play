/* =========================================================
   과학 탑 3학년 「강·호수와 바다에 사는 동물」(s3124) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과02-02] (2022 개정)
   단원: 동물의 생활 — 물에 사는 동물의 생김새와 생활
   질문(고래는 물고기?) → 처음 생각 → 붕어·개구리(아는 것) → 고래의 숨·새끼(막히는 장면)
   → 강·호수와 바다 살펴보기 → 개념 → 오개념 → 연습 4(돌고래 = 새 상황) → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.animals || !window.SROOM._art3123) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { at } = window.SROOM.animals;
  const { duck } = window.SROOM._art3123;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'wa' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#111827"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
  const arrowP = (d, hx, hy, ang, col) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="15" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="8" ${RJ}/><g transform="translate(${hx} ${hy}) rotate(${ang})"><path d="M-16 -12 L0 0 L-16 12" fill="none" stroke="${col}" stroke-width="8" ${RJ}/></g>`;

  /* ---------- 동물 (0,0 = 몸 가운데, 오른쪽을 봄) ---------- */
  /* 물고기: 붕어(carp)와 바닷물고기(sea). w = 꼬리 흔들기 */
  function fish(x, y, sc, w = 0, kind = 'carp') {
    const [body, fin, line] = kind === 'carp' ? ['#8d9a5b', '#c3bd7a', '#4d5528'] : ['#5b8fc9', '#a9c8ea', '#1e3a5f'];
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <g transform="rotate(${w * 14} -52 0)"><path d="M-48 -8 C-62 -16 -74 -34 -92 -34 C-84 -14 -84 14 -92 34 C-74 34 -62 16 -48 8 Z" fill="${fin}" stroke="${line}" stroke-width="3"/></g>
      <path d="M-24 -32 C-8 -54 22 -52 32 -36 Z" fill="${fin}" stroke="${line}" stroke-width="3"/><path d="M-18 30 C-22 46 -4 50 4 34 Z" fill="${fin}" stroke="${line}" stroke-width="3"/>
      <path d="M-54 0 C-38 -32 22 -48 62 -20 C74 -12 80 -4 80 2 C76 10 70 18 58 24 C20 46 -36 32 -54 0 Z" fill="${body}" stroke="${line}" stroke-width="3.5"/>
      ${kind === 'carp' ? '<g fill="none" stroke="#4d5528" stroke-width="2" opacity=".55"><path d="M-32 -10 q8 8 0 18 M-16 -18 q9 9 0 20 M-14 8 q8 8 0 16 M2 -22 q9 9 0 20 M2 2 q9 9 0 20 M18 -14 q8 9 0 18"/></g>' : '<path d="M-40 -6 C-10 -20 16 -20 34 -16" fill="none" stroke="#1e3a5f" stroke-width="5" opacity=".6"/>'}
      <path d="M38 -28 C26 -10 26 10 38 28" fill="none" stroke="${line}" stroke-width="4"/>
      <path d="M30 8 C16 12 12 26 18 34 C28 30 34 20 30 8 Z" fill="${fin}" stroke="${line}" stroke-width="2.5"/>
      <path d="M80 2 L68 5" fill="none" stroke="${line}" stroke-width="3"/>${eye(56, -9, 6.5)}</g>`;
  }
  function whale(x, y, sc, o = {}) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <path d="M-124 -6 C-146 -12 -156 -34 -178 -38 C-172 -20 -168 -10 -156 -2 C-168 6 -176 16 -178 34 C-156 28 -146 10 -124 6 Z" fill="#3f5f8a" stroke="#1e3352" stroke-width="4"/>
      <path d="M-130 0 C-100 -30 -40 -58 40 -54 C100 -50 134 -22 134 6 C130 40 80 56 20 52 C-50 48 -100 20 -130 0 Z" fill="#4a6fa5" stroke="#1e3352" stroke-width="4"/>
      <path d="M132 16 C100 20 60 20 20 30 C-30 34 -74 22 -108 12 C-70 38 -30 50 24 52 C78 55 126 42 132 16 Z" fill="#dbe7f3"/>
      <path d="M46 32 C62 36 84 36 104 34 M40 42 C58 46 80 46 96 44" fill="none" stroke="#9fb6cf" stroke-width="3"/>
      <path d="M134 6 C104 12 80 10 62 0" fill="none" stroke="#1e3352" stroke-width="3.5"/>
      <path d="M22 26 C10 46 -6 62 -30 66 C-22 46 -12 30 0 20 Z" fill="#3f5f8a" stroke="#1e3352" stroke-width="4"/>
      <ellipse cx="42" cy="-53" rx="8" ry="3.5" fill="#1e3352"/>${eye(82, -8, o.r || 6)}</g>`;
  }
  function crab(x, y, sc, s = 0) {
    const legs = [-1, 1].map(m => [0, 1, 2, 3].map(i => { const k = Math.sin(s * 3 + i * 1.7) * 4; return `<path d="M${m * 30} ${i * 8 - 6} L${m * (58 + i * 2)} ${i * 13 - 16 + k} L${m * (70 + i * 3)} ${i * 14 + 8 + k}" fill="none" stroke="#9a2c14" stroke-width="10"/><path d="M${m * 30} ${i * 8 - 6} L${m * (58 + i * 2)} ${i * 13 - 16 + k} L${m * (70 + i * 3)} ${i * 14 + 8 + k}" fill="none" stroke="#e8603c" stroke-width="5"/>`; }).join('')).join('');
    const claw = m => `<g transform="scale(${m} 1)"><path d="M28 -14 L54 -34" stroke="#9a2c14" stroke-width="15" fill="none"/><path d="M28 -14 L54 -34" stroke="#e8603c" stroke-width="9" fill="none"/><path d="M48 -36 C44 -58 62 -74 80 -66 L66 -56 L84 -48 C78 -30 58 -26 48 -36 Z" fill="#f0704a" stroke="#9a2c14" stroke-width="3.5"/></g>`;
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>${legs}${claw(1)}${claw(-1)}
      <path d="M-42 0 C-42 -26 -22 -34 0 -34 C22 -34 42 -26 42 0 C42 20 22 30 0 30 C-22 30 -42 20 -42 0 Z" fill="#f0704a" stroke="#9a2c14" stroke-width="4"/>
      <path d="M-10 -32 L-12 -48 M10 -32 L12 -48" stroke="#9a2c14" stroke-width="5"/>${eye(-12, -50, 6)}${eye(12, -50, 6)}
      <path d="M-10 -12 Q0 -5 10 -12" fill="none" stroke="#9a2c14" stroke-width="3"/></g>`;
  }

  /* ---------- 배경 ---------- */
  const weed = (x, y, h, col = '#3f9a4a') => `<path d="M${x} ${y} q-14 ${-h * .25} 0 ${-h * .5} q14 ${-h * .25} 0 ${-h * .5}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`;
  const pondBg = () => `<rect width="800" height="500" fill="#d9f0ff"/><rect y="120" width="800" height="380" fill="#86cdee"/><path d="M0 120 q25 -7 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M620 120 C660 100 730 92 800 104 V500 H730 C720 360 690 220 620 120 Z" fill="#9fd06d"/><path d="M0 452 q200 -26 400 0 t400 0 v48 h-800z" fill="#b59b6c"/>${weed(60, 458, 190)}${weed(92, 462, 130)}${weed(680, 456, 150)}<path d="M668 118 v-70 M690 112 v-86 M712 108 v-60" stroke="#4d9a3b" stroke-width="7" stroke-linecap="round"/>`;
  const seaBg = () => `<rect width="800" height="500" fill="#d9f0ff"/><rect y="90" width="800" height="410" fill="#3f9fe0"/><rect y="270" width="800" height="230" fill="#2577bd"/><path d="M0 90 q25 -9 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M0 448 q130 -30 270 0 t270 0 t260 0 v52 h-800z" fill="#e8d3a0"/>${weed(42, 462, 160, '#1f8a54')}${weed(748, 458, 190, '#1f8a54')}${weed(720, 466, 110, '#1f8a54')}`;
  /* 붕어의 숨: 입으로 물을 마시고 아가미로 내보냄 */
  function breathCarp(p = 0, o = {}) {
    const q = clamp((p - .05) / .85), w = Math.sin(q * Math.PI * 6);
    const dots = q > 0 && p < 1 ? [0, 1, 2].map(i => { const t = (q * 3 + i / 3) % 1; return `<circle cx="${700 - t * 300}" cy="${262 + Math.sin(t * Math.PI) * (i - 1) * 16 + t * 30}" r="8" fill="#fff" opacity=".9"/>`; }).join('') : '';
    return svg(`${pondBg()}${fish(390, 260, 2.6, w)}${dots}${p > .25 ? arrowP('M720 270 H614', 614, 270, 180, '#1d4ed8') + chip(668, 228, '① 입으로 물', 30, '#1d4ed8') : ''}${p > .6 ? arrowP('M462 300 Q440 362 380 384', 380, 384, 158, '#b91c1c') + chip(420, 426, '② 아가미로 나가요', 32, '#b91c1c') : ''}`, '붕어가 숨 쉬는 모습', o.cls || '');
  }
  function frogScene(p = 0, o = {}) {
    const q = clamp((p - .1) / .8), jump = Math.sin(clamp(q / .5) * Math.PI), x = 130 + 420 * q, inWater = q > .5;
    const y = inWater ? 318 : 170 - jump * 40;
    return svg(`<rect width="800" height="500" fill="#d9f0ff"/><rect y="220" width="800" height="280" fill="#86cdee"/><path d="M0 170 C90 150 200 160 290 176 C300 260 270 380 250 500 H0 Z" fill="#9fd06d"/><path d="M280 220 q25 -7 50 0 ${'t50 0 '.repeat(10)}" fill="none" stroke="#fff" stroke-width="5"/>${weed(720, 496, 170)}${at('frog', x, y + 4, 1.2)}${inWater ? '<rect x="290" y="222" width="510" height="278" fill="#38a0e8" opacity=".16"/>' : ''}`, '개구리가 뛰어서 물에 들어가 헤엄치는 모습', o.cls || '');
  }
  /* 고래의 숨: 물속 → 물 위로 올라와 숨 내쉼 */
  function whaleBreath(p = 0, o = {}) {
    const up = clamp((p - .1) / .45), y = 330 - 212 * up, blow = p > .62;
    const mist = blow ? `<g fill="#fff" opacity=".95"><path d="M448 58 C430 40 414 34 408 16 M448 58 C450 36 452 22 448 8 M448 58 C466 40 482 34 492 18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="408" cy="14" r="10"/><circle cx="448" cy="10" r="12"/><circle cx="492" cy="16" r="10"/></g>` : '';
    return svg(`${seaBg()}${whale(400, y, 1.25)}${up > .7 ? '<path d="M0 90 q25 -9 50 0 ' + 't50 0 '.repeat(15) + 'V140 H0 Z" fill="#3f9fe0" opacity=".45"/>' : ''}${mist}${blow ? chip(206, 54, '숨을 내쉬어요(물안개)', 30, '#1d4ed8') : ''}`, blow ? '고래가 물 위로 올라와 숨을 쉬는 모습' : '물속의 고래', o.cls || '');
  }
  function whaleBaby(p = 0, o = {}) {
    const q = clamp((p - .1) / .7), bx = 150 + 248 * q;
    return svg(`${seaBg()}${whale(440, 214, 1.55)}${whale(bx, 336, .6, { r: 8 })}${p > .85 ? chip(360, 470, '새끼가 어미 젖을 먹어요', 34, '#b91c1c') : ''}`, p > .85 ? '새끼 고래가 어미 젖을 먹는 모습' : '어미 고래와 새끼 고래', o.cls || '');
  }

  /* ---------- 살펴보기 ---------- */
  const WHO = {
    carp: { n: '붕어', env: 'pond', box: [250, 330, 190, 110], f: '<b>지느러미</b>로 헤엄치고 <b>아가미</b>로 물속에서 숨을 쉬어요.' },
    duck: { n: '오리', env: 'pond', box: [332, 100, 216, 168], f: '<b>물갈퀴</b>로 헤엄치고, 깃털에는 물이 잘 묻지 않아요.' },
    frog: { n: '개구리', env: 'pond', box: [682, 150, 140, 110], f: '긴 <b>뒷다리</b>로 뛰고 물갈퀴로 헤엄쳐요. 물과 땅에서 살아요.' },
    whale: { n: '고래', env: 'sea', box: [330, 190, 430, 170], f: '지느러미로 헤엄치지만 <b>물 위에서 숨</b>을 쉬고 <b>젖</b>을 먹여요.' },
    crab: { n: '게', env: 'sea', box: [600, 408, 200, 120], f: '단단한 <b>껍데기</b>와 <b>집게다리</b>가 있고 옆으로 걸어요.' },
    seafish: { n: '바닷물고기', env: 'sea', box: [185, 370, 190, 110], f: '<b>지느러미</b>로 헤엄치고 <b>아가미</b>로 숨을 쉬어요.' },
  };
  const ENVN = { pond: '강·호수', sea: '바다' };
  const ring = k => { const [x, y, w, h] = WHO[k].box; return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${h / 2}" fill="none" stroke="#facc15" stroke-width="9" stroke-dasharray="16 10"/>`; };
  const scene = (env, sel, o = {}) => svg(env === 'pond'
    ? `${pondBg()}${duck(322, 122, .95)}${fish(250, 330, 1.05, 0)}<path d="M640 200 q52 -16 96 0 q-48 16 -96 0z" fill="#3f9a4a"/>${at('frog', 682, 200, 1)}${sel && WHO[sel].env === 'pond' ? ring(sel) : ''}${chip(100, 52, '강·호수', 40)}`
    : `${seaBg()}${whale(350, 190, 1.2)}${fish(185, 370, 1.05, 0, 'sea')}${crab(600, 418, 1.05)}${sel && WHO[sel].env === 'sea' ? ring(sel) : ''}${chip(84, 52, '바다', 40)}`,
    ENVN[env] + (sel && WHO[sel].env === env ? ': ' + WHO[sel].n : ''), o.cls || '');
  const both = (o = {}) => svg(`<svg x="4" y="100" width="394" height="300" viewBox="120 0 660 500" preserveAspectRatio="xMidYMid slice">${pondBg()}${duck(322, 122, .95)}${fish(400, 330, 1.3, 0)}${at('frog', 690, 200, 1)}</svg><svg x="402" y="100" width="394" height="300" viewBox="70 0 660 500" preserveAspectRatio="xMidYMid slice">${seaBg()}${whale(390, 220, 1.35)}${fish(200, 380, 1, 0, 'sea')}${crab(580, 408, 1.1)}</svg>${chip(201, 448, '강·호수', 38)}${chip(599, 448, '바다', 38)}`, '강·호수와 바다에 사는 동물들', o.cls || '');
  const whaleFish = () => svg(`${seaBg()}${whale(400, 230, 1.35)}${fish(230, 396, 1.15, 0, 'sea')}${chip(560, 340, '고래', 40)}${chip(228, 470, '물고기', 34)}`, '고래와 물고기');
  function envLab() {
    const st = api.st, T = st.tr.seen || (st.tr.seen = []);
    let env = T.length ? WHO[T[T.length - 1]].env : 'pond';
    api.setArt(scene(env, T[T.length - 1]));
    api.add('<div class="srm-say">두 곳을 탐험해요. <em>여섯 동물</em>을 모두 눌러 봐요.</div>');
    const tabs = api.add('<div class="srm-opts c2"></div>');
    const keys = api.add('<div class="srm-opts c3"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    const card = k => api.el(`<div class="srm-res"><div><b>${WHO[k].n}</b> (${ENVN[WHO[k].env]}): ${WHO[k].f}</div></div>`);
    T.forEach(k => out.appendChild(card(k)));
    let asked = false;
    const done = () => {
      if (asked) return; asked = true;
      api.ask('water', { q: '물에 사는 동물들을 견주어 보면 알 수 있는 것은?', opts: ['모두 지느러미가 있어요', '생김새가 저마다 달라도 물에서 살기에 알맞아요', '모두 아가미로 숨을 쉬어요'], ans: '생김새가 저마다 달라도 물에서 살기에 알맞아요', hints: ['게와 오리에게 지느러미가 있었나요?', '고래는 어디에서 숨을 쉬었지요?'], why: '맞아요! 물갈퀴, 지느러미, 집게다리처럼 <em>생김새는 달라도</em> 저마다 물에서 살기에 알맞아요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    const draw = () => {
      keys.innerHTML = '';
      Object.keys(WHO).filter(k => WHO[k].env === env).forEach(k => {
        const b = api.el(`<button class="srm-opt${T.includes(k) ? ' sel' : ''}">${WHO[k].n}</button>`); keys.appendChild(b);
        b.onclick = () => {
          SFX.pop(); api.setArt(scene(env, k)); b.classList.add('sel');
          if (!T.includes(k)) { T.push(k); api.keepState(); const c = card(k); out.appendChild(c); api.reveal(c); api.speak(c.textContent); }
          if (T.length === 6) done();
        };
      });
      $$('button', tabs).forEach(b => b.classList.toggle('sel', b.dataset.e === env));
    };
    api.next(null, false);
    ['pond', 'sea'].forEach(e => { const b = api.el(`<button class="srm-opt" data-e="${e}">${e === 'pond' ? '🏞️' : '🌊'} ${ENVN[e]}</button>`); tabs.appendChild(b); b.onclick = () => { SFX.pop(); env = e; api.setArt(scene(env)); draw(); }; });
    draw();
    if (T.length === 6) done();
  }

  /* ---------- 오개념·연습 ---------- */
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const noFin = () => svg(`<rect width="800" height="500" fill="#d9f0ff"/><rect y="250" width="800" height="250" fill="#6fc3ee"/>${duck(170, 260, 1.3)}<path d="M300 266 q120 -26 240 0 q-120 30 -240 0 Z" fill="#3f9a4a"/>${at('frog', 420, 262, 1.4)}${crab(650, 400, 1.3)}`, '지느러미가 없는 오리, 개구리, 게');
  const gillArt = () => svg(`${pondBg()}${fish(390, 280, 2.6)}`, '붕어');
  const dolphinArt = () => svg(`${seaBg()}<g transform="translate(400 196)" ${RJ}>
    <path d="M-150 26 C-176 14 -184 -6 -206 -6 C-196 12 -196 24 -186 32 C-196 42 -194 56 -200 70 C-180 62 -172 46 -150 36 Z" fill="#7d93ab" stroke="#2f4057" stroke-width="4"/>
    <path d="M-154 32 C-110 -18 -40 -54 40 -42 C78 -36 96 -20 104 -6 C128 -2 152 4 164 14 C148 22 122 24 100 22 C60 52 -10 60 -70 50 C-110 44 -140 38 -154 32 Z" fill="#8ea6bf" stroke="#2f4057" stroke-width="4"/>
    <path d="M-20 -42 C-12 -66 6 -84 30 -86 C20 -70 20 -56 28 -42 Z" fill="#7d93ab" stroke="#2f4057" stroke-width="4"/>
    <path d="M100 22 C70 24 30 22 -10 36 C-50 46 -100 40 -130 36 C-80 56 -10 62 40 48 C70 40 90 32 100 22 Z" fill="#e6eef6"/>
    <path d="M26 34 C18 54 2 70 -18 76 C-12 58 -4 44 6 36 Z" fill="#7d93ab" stroke="#2f4057" stroke-width="4"/>
    <path d="M164 14 C140 14 122 14 106 8" fill="none" stroke="#2f4057" stroke-width="3"/>${eye(80, -6, 6)}</g>`, '돌고래');
  const Q_MYTH = [
    { q: '친구가 말해요. “물에 사는 동물은 모두 <em>지느러미</em>가 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['오리는 무엇으로 헤엄쳤나요?', '게에게 지느러미가 있었나요?'], why: '맞아요! <em>오리·개구리·게</em>는 지느러미 없이도 물에서 살아요.', art: s => s ? noFin() : talk('“물에 사는 동물은', '모두 지느러미가 있어.”') },
    { q: '친구가 말해요. “물에 사는 동물은 모두 <em>물속에서</em> 숨을 쉬어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['고래가 숨 쉴 때 어디로 갔나요?', '바다에 산다고 모두 아가미가 있는 건 아니에요.'], why: '맞아요! <em>고래</em>는 물속에 살지만 <em>물 위로 올라와</em> 숨을 쉬어요.', art: s => s ? whaleBreath(1) : talk('“물에 살면 모두', '물속에서 숨을 쉬어.”') },
  ];
  const Q_PRAC = [
    { q: '<em>붕어</em>가 물속에서 <em>숨을 쉬는 곳</em>은?', opts: ['아가미', '지느러미', '꼬리'], ans: '아가미', hints: ['입으로 들어간 물이 어디로 나갔나요?', '눈 뒤쪽에 뚜껑처럼 생긴 곳이에요.'], why: '맞아요! 붕어는 <em>아가미</em>로 숨을 쉬어요.', art: s => s ? breathCarp(1) : gillArt() },
    { q: '<em>바다</em>에서 사는 동물끼리 짝지은 것은?', opts: ['고래와 게', '붕어와 오리', '게와 붕어'], ans: '고래와 게', hints: ['바다 그림에 있던 동물을 떠올려 봐요.', '붕어는 강·호수에서 살아요.'], why: '맞아요! <em>고래와 게</em>는 바다에서 살아요.', art: () => both() },
    { q: '처음 보는 동물 <em>돌고래</em>예요. 물 위로 올라와 숨을 쉬고, 새끼에게 <em>젖</em>을 먹여요. 물고기일까요?', opts: ['물고기가 아니에요', '지느러미가 있으니 물고기예요'], ans: '물고기가 아니에요', cls: 'c2', hints: ['이 두 가지를 하던 동물이 있었어요.', '고래를 떠올려 봐요.'], why: '맞아요! 돌고래도 고래처럼 <em>물고기가 아니에요</em>.', art: () => dolphinArt() },
    { q: '오리 깃털에 <em>물이 잘 묻지 않으면</em> 무엇이 좋을까요?', opts: ['몸이 잘 젖지 않아 물 위에서 지내기 좋아요', '하늘로 더 높이 날 수만 있어요', '물속에서 숨을 쉴 수 있어요'], ans: '몸이 잘 젖지 않아 물 위에서 지내기 좋아요', hints: ['우산에 물이 묻지 않으면 어떤가요?', '오리는 주로 어디에서 지내나요?'], why: '맞아요! 깃털이 잘 <em>젖지 않아서</em> 물 위에서 지내기 좋아요.', art: () => svg(`<rect width="800" height="500" fill="#d9f0ff"/><rect y="300" width="800" height="200" fill="#6fc3ee"/>${duck(390, 310, 2.2)}<g fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"><path d="M300 150 q14 22 0 30 q-14 -8 0 -30z"/><path d="M372 120 q14 22 0 30 q-14 -8 0 -30z"/><path d="M236 196 q14 22 0 30 q-14 -8 0 -30z"/></g>`, '오리 깃털 위의 물방울') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['물에 살고 지느러미가 있으니 물고기예요', '물고기가 아닐 것 같아요', '아직 잘 모르겠어요'];
  const KNOW = [
    { k: 'carp', btn: '🐟 붕어의 숨 쉬기', q: '<em>붕어</em>는 물속에서 어디로 숨을 쉴까요?', picks: [['G', '아가미'], ['N', '코'], ['F', '지느러미']], whys: ['본 적이 있어서', '물속에 계속 있으니까', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['G'], ms: 3200, play: p => breathCarp(p), result: { name: '붕어', what: '아가미로 숨을 쉬어요', note: '지느러미로 헤엄쳐요' } },
    { k: 'frog', btn: '🐸 개구리는 어디에서?', q: '<em>개구리</em>는 어디에서 지낼까요?', picks: [['W', '물속에서만'], ['L', '땅 위에서만'], ['B', '물과 땅 두 곳에서']], whys: ['본 적이 있어서', '다리도 있고 헤엄도 쳐서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['B'], ms: 3000, play: p => frogScene(p), result: { name: '개구리', what: '물과 땅 두 곳에서 살아요', note: '뒷다리로 뛰고 헤엄쳐요' } },
  ];
  const WHALE = [
    { k: 'breath', btn: '🐋 고래의 숨 쉬기', q: '<em>고래</em>는 물속에 살아요. 어떻게 숨을 쉴까요?', picks: [['G', '붕어처럼 아가미로 물속에서'], ['U', '물 위로 올라와서'], ['N', '숨을 안 쉬어요']], whys: ['지느러미가 있는 물고기 같아서', '물 뿜는 그림을 본 적이 있어서', '몸이 아주 커서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['U'], ms: 3200, play: p => whaleBreath(p), result: { name: '고래의 숨', what: '물 위로 올라와서 쉬어요', note: '아가미가 없어요' } },
    { k: 'baby', btn: '🍼 고래의 새끼', q: '<em>고래의 새끼</em>는 어떻게 자랄까요?', picks: [['E', '알에서 나와 혼자 먹어요'], ['M', '새끼로 태어나 젖을 먹어요'], ['S', '어미 입속에서 자라요']], whys: ['물고기는 알을 낳으니까', '고래는 다르다고 들어서', '몸이 아주 커서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['M'], ms: 3200, play: p => whaleBaby(p), result: { name: '고래의 새끼', what: '새끼를 낳아 젖을 먹여요', note: '붕어는 알을 낳아요' } },
  ];
  const THUMB = { carp: () => breathCarp(1, { cls: 'thumb' }), frog: () => frogScene(1, { cls: 'thumb' }), breath: () => whaleBreath(1, { cls: 'thumb' }), baby: () => whaleBaby(1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3124',
    labStep: 4,
    reviewLabel: '🔍 강·호수와 바다 다시 보기',
    steps: [
      S_.hook({ art: () => whaleFish(), text: () => `${S.name}, <em>고래</em>는 바다에 살고 지느러미도 있어요. 그럼 고래는 <em>물고기</em>일까요?`, sub: '숨 쉬는 모습과 새끼를 살펴봐요!' }),
      S_.first({ art: () => whaleFish(), q: '고래는 물고기일까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>강·호수의 동물</em>을 살펴봐요.',
        art: () => scene('pond'), thumb: k => THUMB[k](), cases: KNOW,
        after: done => { const t = '붕어는 지느러미로 헤엄치고 아가미로 숨을 쉬는 물고기예요. 개구리는 물과 땅 두 곳에서 살아요.'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '이번에는 바다의 <em>고래</em>예요. 붕어와 똑같을까요?',
        art: () => whaleFish(), thumb: k => THUMB[k](), cases: WHALE, readyLabel: '두 곳 탐험하기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('whale', { q: '그럼 <em>고래</em>는 물고기일까요?', opts: ['물에 사니까 물고기예요', '지느러미가 있어도 물고기가 아니에요'], ans: '지느러미가 있어도 물고기가 아니에요', cls: 'c2', hints: ['고래의 숨 쉬기가 붕어와 같았나요?', '아래에 쌓인 결과를 견주어 봐요.'], why: '맞아요! 고래는 <em>물 위에서 숨</em>을 쉬고 새끼에게 <em>젖</em>을 먹여요. 지느러미가 있어도 물고기가 아니에요.' }, done);
        },
      }),
      envLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>강·호수</em>에는 붕어, 오리, 개구리 같은 동물이 살아요.',
          '<em>바다</em>에는 고래, 게, 여러 바닷물고기가 살아요.',
          '<em>물고기</em>는 지느러미로 헤엄치고 아가미로 숨을 쉬어요.',
          '<em>고래</em>는 물 위에서 숨을 쉬고 젖을 먹여 길러요. 물고기가 아니에요.',
          '<em>갯벌</em>에는 조개와 칠게가 살아요. 조개는 바닥을 <em>기어서</em>, 칠게는 <em>다리로 걸어서</em> 움직여요.',
        ],
        art: i => i < 4 ? [scene('pond'), scene('sea'), breathCarp(1), whaleBreath(1)][i] : (window.SROOM._art3304 ? window.SROOM._art3304.ebb(1) : scene('sea')),
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => whaleFish(), opts: FIRST, q: '고래는 지느러미가 있는데 왜 물고기가 아닐까요? <em>내 말로</em> 설명해 봐요.',
        wonders: ['고래는 숨을 얼마나 참을 수 있을까?', '게는 왜 옆으로 걸을까?', '올챙이는 어떻게 개구리가 될까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 고래가 물고기가 아닌 까닭을 알아냈어요!`,
    qNames: { whale: '고래는 물고기?', water: '물에 사는 동물 견주기', m0: '모두 지느러미?', m1: '모두 물속 숨?', p0: '아가미', p1: '바다 동물', p2: '돌고래', p3: '오리 깃털' },
    preds: rec => [['prior', KNOW], ['conflict', WHALE]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“물고기인지 아닌지 알아보려면 무엇을 살펴보면 좋을까?”', '수족관이나 영상에서 물에 사는 동물이 어떻게 숨 쉬고 움직이는지 함께 보기'],
    limits: ['그림의 크기 비율은 실제와 달라요. 고래는 그림보다 훨씬 커요.', '물을 마시고 내보내는 방울과 화살표는 숨 쉬는 길을 보여 주려고 그린 것이에요.', '고래가 내뿜는 것은 내쉰 숨이 물안개처럼 보이는 것이에요.'],
  });
  window.SROOM._art3124 = { fish, whale, crab, scene, both, breathCarp, frogScene, whaleBreath, whaleBaby, whaleFish, noFin, dolphinArt };
})();
