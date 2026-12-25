/* =========================================================
   과학 탑 3학년 「쓰임에 알맞은 물체 설계하기」(s3206) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과05-03] (2022 개정)
   질문(우산을 무엇으로?) → 처음 생각 → 천 우산(아는 것: 가볍고 부드러움) → 단단한 것이 좋을까?(막히는 장면: 유리 물병 떨어뜨리기, 금속 신발 밑창)
   → 필요한 성질 먼저 정하기 → 설계실 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.matter) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { obj, shape } = window.SROOM.matter;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'ds' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const drop = (x, y, s = 1) => `<path d="M${f(x)} ${f(y - 14 * s)} C ${f(x + 10 * s)} ${f(y)} ${f(x + 11 * s)} ${f(y + 9 * s)} ${f(x)} ${f(y + 10 * s)} C ${f(x - 11 * s)} ${f(y + 9 * s)} ${f(x - 10 * s)} ${f(y)} ${f(x)} ${f(y - 14 * s)}Z" fill="#3b9fd0"/>`;
  /* ---------- 우산 ---------- */
  const CANOPY = 'M-170 0 C -168 -96 -90 -146 0 -146 C 90 -146 168 -96 170 0 C 148 -18 116 -18 86 0 C 62 -18 26 -18 0 0 C -26 -18 -62 -18 -86 0 C -116 -18 -148 -18 -170 0Z';
  const umbrella = (mat, x, y) => `<g transform="translate(${x} ${y})"><path d="M0 -140 V 150 Q 0 176 22 176 Q 44 176 44 156" fill="none" stroke="#4b5563" stroke-width="11" ${RJ}/>${mat === 'vinyl' ? `<path d="${CANOPY}" fill="#cfeefc" fill-opacity=".75" stroke="#2b83b3" stroke-width="5" ${RJ}/><path d="M-110 -60 C -90 -100 -50 -124 -14 -130" fill="none" stroke="#fff" stroke-width="12" ${RJ}/>` : shape(CANOPY, 'cloth')}<path d="M0 -146 V -162" stroke="#4b5563" stroke-width="10" ${RJ}/><path d="M-86 0 Q -70 -96 0 -146 Q 70 -96 86 0" fill="none" stroke="#00000033" stroke-width="3"/></g>`;
  function rain(mat, p = 0, o = {}) {
    const x = 400, y = 236, on = p > .05 && p < 1;
    const fall = p > .05 ? Array.from({ length: 22 }, (_, i) => { const t = (p * 3 + (i * 7 % 22) / 22) % 1, rx = 190 + i * 20, hit = Math.abs(rx - x) < 170, top = hit ? y - 140 + Math.pow((rx - x) / 170, 2) * 120 : 430; return on || p >= 1 ? drop(rx, 90 + t * (top - 96), .7) : ''; }).join('') : '';
    const wet = mat === 'cloth' && p > .4 ? Array.from({ length: 6 }, (_, i) => drop(330 + i * 28, 262 + ((p * 6 + i * .3) % 1) * 150, .9)).join('') : '';
    const soak = mat === 'cloth' && p > .25 ? `<path d="${CANOPY}" transform="translate(${x} ${y})" fill="#2e1f6e" opacity="${f(clamp((p - .25) * 1.6) * .42)}"/>` : '';
    const name = mat === 'cloth' ? '그냥 천 우산' : '비닐 우산';
    return svg(`${sky('#dbe4f0')}<rect y="430" width="800" height="70" fill="#9fb0c0"/>${umbrella(mat, x, y)}${soak}${fall}${wet}${chip(400, 52, `${name}에 비 내리기`, 36)}${p >= 1 ? chip(400, 474, mat === 'cloth' ? '천이 젖고 아래로 물이 떨어져요' : '물이 흘러내리고 아래는 안 젖어요', 34, mat === 'cloth' ? '#4c1d95' : '#047857') : ''}`, p >= 1 ? `${name}: ${mat === 'cloth' ? '물이 스며들어요' : '물이 스며들지 않아요'}` : `${name}`, o.cls || '');
  }
  /* ---------- 물병 떨어뜨리기 ---------- */
  const BOTTLE = 'M-22 -176 H 22 V -150 C 22 -130 50 -128 50 -100 V -12 Q 50 0 38 0 H -38 Q -50 0 -50 -12 V -100 C -50 -128 -22 -130 -22 -150Z';
  const bottleArt = (mat, x, y, deg = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)})">${shape(BOTTLE, mat)}<rect x="-26" y="-194" width="52" height="20" rx="6" fill="#4b5563"/></g>`;
  function fallBottle(mat, p = 0, o = {}) {
    const fl = 420, k = clamp(p / .55), after = clamp((p - .55) / .35), hit = p >= .55, x = 400, y = 260 + (fl - 260) * k * k;
    let body;
    if (!hit) body = bottleArt(mat, x, y);
    else if (mat === 'glass') {
      const piece = (d, dx, dy, r) => `<g transform="translate(${f(x + dx * after)} ${f(fl + dy * after)}) rotate(${f(r * after)})">${shape(d, 'glass')}</g>`;
      body = piece('M-50 -96 L -8 -70 L -16 -16 L -46 -12 Z', -90, 8, -70) + piece('M-22 -170 L 20 -166 L 10 -128 L -18 -132 Z', -26, 126, 100) + piece('M-4 -108 L 48 -98 L 30 -52 Z', 80, 46, 70) + piece('M6 -60 L 48 -74 L 46 -8 L 16 -4 Z', 36, 0, 18) + piece('M-34 -30 L 8 -48 L 30 -2 L -30 2 Z', 0, 2, 3);
    } else body = bottleArt(mat, x, fl - Math.sin(after * Math.PI) * 50, Math.sin(after * Math.PI) * 10);
    const name = mat === 'glass' ? '유리' : '플라스틱';
    return svg(`${sky('#fff7ea')}<rect y="${fl}" width="800" height="80" fill="#cbd2da"/><path d="M0 ${fl} H800" stroke="#8a96a3" stroke-width="6"/>${body}${chip(400, 52, `${name} 물병 떨어뜨리기`, 36)}${p >= 1 ? chip(400, 110, mat === 'glass' ? '깨져서 위험해요' : '안 깨졌어요', 34, mat === 'glass' ? '#b91c1c' : '#047857') : ''}`, p >= 1 ? `${name} 물병: ${mat === 'glass' ? '깨졌어요' : '안 깨졌어요'}` : `${name} 물병`, o.cls || '');
  }
  /* ---------- 신발 밑창 누르기 ---------- */
  function sole(mat, p = 0, o = {}) {
    const k = clamp((p - .1) / .7), squash = mat === 'rubber' ? Math.sin(k * Math.PI / 2) * 20 : 0, down = Math.min(k * 1.4, 1), footY = 120 + 108 * down + squash * down;
    const shoe = `<g transform="translate(400 ${f(footY)})"><path d="M-130 110 C -136 46 -112 -30 -70 -34 C -46 -36 -40 -4 -8 6 C 40 22 108 30 134 62 C 154 86 148 110 140 116 L -126 116Z" fill="#f2b84b" stroke="#8a5a12" stroke-width="6" ${RJ}/><path d="M-20 14 l 22 -18 M 10 22 l 22 -18 M 40 28 l 22 -18" stroke="#fff" stroke-width="8" ${RJ}/></g>`;
    const h = 56 - squash, plate = shape(`M-140 ${f(400 - h)} H 146 Q 162 ${f(400 - h)} 162 ${f(400 - h + 16)} V 384 Q 162 400 146 400 H -140 Q -154 400 -154 384 V ${f(400 - h + 16)} Q -154 ${f(400 - h)} -140 ${f(400 - h)}Z`, mat);
    const hitMark = mat === 'metal' && p > .7 ? `<g stroke="#e5484d" stroke-width="8" stroke-linecap="round" fill="none"><path d="M228 300 l -34 -14 M 232 340 h -40 M 572 300 l 34 -14 M 568 340 h 40"/></g>` : '';
    const name = mat === 'rubber' ? '고무' : '금속';
    return svg(`${sky('#eef6ff')}<rect y="400" width="800" height="100" fill="#e7cfa8"/><path d="M0 400 H800" stroke="#b08d5c" stroke-width="6"/><g transform="translate(400 0)">${plate}</g>${shoe}${hitMark}${chip(400, 52, `${name} 밑창으로 쿵!`, 36)}${p >= 1 ? chip(400, 462, mat === 'rubber' ? '밑창이 눌리며 푹신해요' : '눌리지 않아 딱딱해요', 34, mat === 'rubber' ? '#047857' : '#b91c1c') : ''}`, p >= 1 ? `${name} 밑창: ${mat === 'rubber' ? '푹신해요' : '딱딱해요'}` : `${name} 밑창 신발`, o.cls || '');
  }
  /* ---------- 설계실 ---------- */
  const DESIGN = [
    { k: 'kite', n: '연', need: '바람에 뜨려면 <em>가벼워야</em> 해요.', opts: [['paper', '종이'], ['metal', '금속'], ['glass', '유리']], ans: 'paper', no: '무거워서 바람에 뜨기 어려워요.' },
    { k: 'glove', n: '설거지 장갑', need: '손이 <em>젖지 않고</em> 잘 구부러져야 해요.', opts: [['cloth', '섬유(천)'], ['rubber', '고무'], ['wood', '나무']], ans: 'rubber', no: '물이 스며들거나 손가락이 안 구부러져요.' },
    { k: 'pot', n: '냄비', need: '불 위에서도 <em>타지 않고 녹지 않아야</em> 해요.', opts: [['paper', '종이'], ['plastic', '플라스틱'], ['metal', '금속']], ans: 'metal', no: '불 위에서는 타거나 녹을 수 있어요.' },
  ];
  const designArt = k => {
    const kite = `<g transform="translate(400 230)"><path d="M0 -150 L 110 -30 L 0 120 L -110 -30Z" fill="#fbf4e2" stroke="#a5936b" stroke-width="6" ${RJ}/><path d="M0 -150 V 120 M-110 -30 H 110" stroke="#9c6531" stroke-width="6"/><path d="M0 120 C 30 160 -20 190 20 230 C 40 250 70 236 86 250" fill="none" stroke="#e5484d" stroke-width="6" ${RJ}/></g>`;
    const glove = `<g transform="translate(400 260)">${shape('M-62 150 L -62 30 C -96 14 -122 -30 -108 -46 C -94 -60 -74 -30 -58 -24 L -58 -120 C -58 -146 -30 -146 -30 -120 L -28 -44 L -24 -148 C -22 -172 8 -172 8 -148 L 8 -46 L 14 -140 C 16 -164 46 -162 44 -138 L 40 -38 L 52 -104 C 58 -126 86 -118 80 -94 L 66 14 C 66 40 56 60 56 80 L 56 150Z', 'rubber')}<path d="M-64 124 H 58" stroke="#97331f" stroke-width="10"/></g>`;
    const pot = `<g transform="translate(400 300)">${shape('M-130 -70 H 130 L 122 70 Q 120 90 100 90 H -100 Q -120 90 -122 70Z', 'metal')}<path d="M-130 -56 C -186 -60 -186 -16 -128 -26 M130 -56 C 186 -60 186 -16 128 -26" fill="none" stroke="#3f3f46" stroke-width="14" ${RJ}/><path d="M-140 -74 H 140" stroke="#596776" stroke-width="12" ${RJ}/><path d="M-70 110 q 14 26 0 52 M 0 110 q 14 26 0 52 M 70 110 q 14 26 0 52" fill="none" stroke="#f97316" stroke-width="14" ${RJ}/></g>`;
    return svg(`${sky()}${{ kite, glove, pot }[k]}`, DESIGN.find(d => d.k === k).n);
  };
  function designLab() {
    const st = api.st, T = st.tr.design || (st.tr.design = []);
    const next = () => DESIGN.find(d => !T.includes(d.k));
    api.setArt(designArt((next() || DESIGN[DESIGN.length - 1]).k));
    const head = api.add('<div class="srm-say"></div>');
    const btns = api.add('<div class="srm-opts an4"></div>');
    const log = api.add('<div></div>');
    api.next(null, false);
    const done = () => {
      btns.style.display = 'none';
      head.innerHTML = '세 가지를 모두 설계했어요!';
      api.ask('order', { q: '새 물건을 설계할 때 <em>가장 먼저</em> 할 일은?', opts: ['필요한 성질을 정해요', '아무 물질이나 골라요', '색부터 정해요'], ans: '필요한 성질을 정해요', hints: ['설계실에서 무엇을 먼저 읽었나요?', '연은 왜 종이였나요?'], why: '맞아요! <em>쓰임</em>을 보고 <em>필요한 성질</em>을 정한 다음, 그 성질을 가진 물질을 골라요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    const added = d => log.insertAdjacentHTML('beforeend', `<div class="srm-why">${d.n}: <em>${d.opts.find(x => x[0] === d.ans)[1]}</em> · ${d.need}</div>`);
    T.forEach(k => added(DESIGN.find(d => d.k === k)));
    const step = () => {
      const d = next(); if (!d) return done();
      api.setArt(designArt(d.k)); btns.innerHTML = '';
      head.innerHTML = `<b>${d.n}</b>을(를) 만들어요. ${d.need}<br>어떤 물질이 좋을까요?`;
      d.opts.forEach(([m, label]) => {
        const b = api.el(`<button class="srm-opt"><span>${label}</span></button>`); btns.appendChild(b);
        b.onclick = () => {
          if (m !== d.ans) { SFX.pop(); b.classList.add('no'); b.disabled = true; st.wrong['design_' + d.k] = (st.wrong['design_' + d.k] || 0) + 1; api.keepState(); toast(`${label}: ${d.no}`); api.speak('필요한 성질을 다시 읽어 봐요.'); return; }
          SFX.ok(); T.push(d.k); api.keepState(); added(d); step();
        };
      });
      api.speak(head.textContent);
    };
    step();
  }

  /* ---------- 개념·문제 그림 ---------- */
  const row = (list, title, tags = true) => svg(`${sky()}${chip(400, 58, title, 34)}${list.map(([k, m, t], i) => { const w = 800 / list.length, x = w * i + w / 2; return `${panel(x - w / 2 + 10, 90, w - 20, 360)}${obj(k, m, x, 320, list.length > 3 ? .9 : 1.15)}${tags ? chip(x, 400, t, 32) : ''}`; }).join('')}`, title);
  const hookArt = () => svg(`${sky('#dbe4f0')}<rect y="430" width="800" height="70" fill="#9fb0c0"/>${umbrella('cloth', 220, 250)}${umbrella('vinyl', 580, 250)}${Array.from({ length: 14 }, (_, i) => drop(60 + i * 54, 40 + (i * 37 % 60), .7)).join('')}`, '천 우산과 비닐 우산');
  const bike = () => svg(`${sky()}${panel(100, 30, 600, 440)}${obj('bike', '', 400, 390, 2)}`, '자전거');
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>제일 단단한</em> 물질이 <em>언제나</em> 제일 좋아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['금속 신발 밑창은 어땠나요?', '유리는 단단했지만 떨어뜨리면?'], why: '맞아요! 푹신해야 할 때는 <em>고무</em>처럼 눌리는 물질이 좋아요. <em>쓰임</em>에 맞는 성질이 먼저예요.', art: s => s ? sole('rubber', 1) : talk('“제일 단단한 게', '언제나 제일 좋아.”') },
    { q: '친구가 말해요. “<em>어떤 물질</em>로 만들어도 <em>쓰임은 같아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['천 우산과 비닐 우산의 결과가 같았나요?', '종이 냄비를 불에 올리면?'], why: '맞아요! 물질의 <em>성질</em>에 따라 잘 쓸 수 있는 곳이 달라요.', art: s => s ? rain('cloth', 1) : talk('“어떤 물질이든', '쓰임은 같아.”') },
  ];
  const Q_PRAC = [
    { q: '물 속에서 신는 <em>장화</em>의 재료로 알맞은 것은?', opts: ['고무', '종이', '섬유(천)'], ans: '고무', hints: ['발이 젖으면 안 돼요.', '걷는 동안 잘 휘어져야 해요.'], why: '맞아요! <em>고무</em>는 물이 스며들지 않고 잘 휘어져요.', art: () => svg(`${sky()}<rect y="370" width="800" height="130" fill="#8fd0ee" opacity=".8"/><g transform="translate(400 250)">${shape('M-70 -150 H 30 L 34 20 C 90 30 140 50 148 90 C 152 130 130 140 100 140 L -74 140Z', 'rubber')}<path d="M-74 118 H 144 M -70 -126 H 30" stroke="#97331f" stroke-width="10"/></g>`, '장화') },
    { q: '밖이 <em>보이면서</em> 떨어뜨려도 <em>잘 깨지지 않는</em> 물병의 재료는?', opts: ['투명한 플라스틱', '유리', '나무'], ans: '투명한 플라스틱', hints: ['속이 보여야 하고 깨지면 안 돼요.', '물병 실험을 떠올려 봐요.'], why: '맞아요! <em>투명한 플라스틱</em>은 빛이 통과하고 잘 깨지지 않아요.', art: s => fallBottle(s ? 'plastic' : 'glass', s ? 1 : 0) },
    { q: '<em>자전거 타이어</em>에 고무를 쓰는 까닭은?', opts: ['눌렸다 돌아와 덜컹거림이 적어서', '아주 단단해서', '속이 보여서'], ans: '눌렸다 돌아와 덜컹거림이 적어서', hints: ['고무를 눌렀을 때 어땠나요?', '타이어는 살짝 눌려야 편해요.'], why: '맞아요! <em>고무</em>는 눌렸다가 다시 돌아와 충격을 줄여 줘요.', art: () => bike() },
    { q: '숟가락을 <em>금속</em>과 <em>나무</em> 두 가지로 만드는 까닭으로 알맞은 것은?', opts: ['쓰임에 따라 필요한 성질이 달라서', '아무 까닭이 없어서', '색이 같아야 해서'], ans: '쓰임에 따라 필요한 성질이 달라서', hints: ['뜨거운 국을 저을 때는 어떤 게 좋을까요?', '튼튼해야 할 때와 뜨겁지 않아야 할 때가 있어요.'], why: '맞아요! 금속은 <em>튼튼하고</em>, 나무는 <em>뜨거운 것을 저어도 손이 덜 뜨거워요</em>. 쓰임에 따라 골라요.', art: () => row([['spoon', 'metal', '금속'], ['spoon', 'wood', '나무']], '두 가지 숟가락') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['아무 물질이나 써도 돼요', '쓰임에 맞는 성질의 물질을 골라야 해요', '제일 단단한 물질이면 돼요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'cl', btn: '☂️ 천 우산', q: '<em>그냥 천</em>으로 우산을 만들면 비를 막을 수 있을까요?', picks: [['Y', '막아 줘요'], ['N', '젖어요']], whys: ['우산 모양이면 막을 것 같아서', '천은 물이 스며들어서', '천이 촘촘해서', '그냥 그럴 것 같아서'], go: '🌧️ 비 내리기', ans: ['N'], ms: 3600, play: p => rain('cloth', p), result: { name: '천 우산', what: '젖고 물이 떨어져요', note: '천에는 물이 스며들어요' } },
    { k: 'vy', btn: '☂️ 비닐 우산', q: '<em>비닐</em>(플라스틱)로 만들면?', picks: [['Y', '막아 줘요'], ['N', '젖어요']], whys: ['물이 스며들지 않을 것 같아서', '얇아서 뚫릴 것 같아서', '투명해서', '그냥 그럴 것 같아서'], go: '🌧️ 비 내리기', ans: ['Y'], ms: 3600, play: p => rain('vinyl', p), result: { name: '비닐 우산', what: '물이 흘러내려요', note: '아래는 안 젖어요' } },
  ];
  const HARD = [
    { k: 'gb', btn: '🫙 유리 물병', q: '<em>단단하고</em> 속도 보이는 <em>유리</em>로 가방에 넣는 물병을 만들면, 떨어뜨렸을 때?<small>진짜 유리로는 해 보지 않아요. 깨진 조각에 다칠 수 있어요.</small>', picks: [['S', '단단하니까 안 깨져요'], ['B', '깨질 수 있어요']], whys: ['단단하면 안 깨질 것 같아서', '유리컵이 깨진 걸 본 적이 있어서', '물이 들어 있으니까', '그냥 그럴 것 같아서'], go: '👇 떨어뜨리기', ans: ['B'], ms: 2600, play: p => fallBottle('glass', p), result: { name: '유리 물병', what: '단단해도 깨졌어요', note: '단단함만으로는 부족해요' } },
    { k: 'ms', btn: '👟 금속 밑창', q: '<em>아주 단단한 금속</em>으로 신발 밑창을 만들면 뛸 때 어떨까요?', picks: [['G', '더 좋아요'], ['B', '딱딱해서 불편해요']], whys: ['단단하면 튼튼할 것 같아서', '눌리지 않아서 발이 아플 것 같아서', '금속은 비싸니까', '그냥 그럴 것 같아서'], go: '👟 쿵!', ans: ['B'], ms: 2800, play: p => sole('metal', p), result: { name: '금속 밑창', what: '눌리지 않아 딱딱해요', note: '밑창은 푹신해야 해요' } },
  ];
  const LAB = [
    { k: 'pb', btn: '🧴 플라스틱 물병', q: '<em>투명한 플라스틱</em> 물병을 떨어뜨리면?', picks: [['S', '안 깨져요'], ['B', '깨져요']], whys: ['장난감처럼 튼튼해서', '얇아서 깨질 것 같아서', '유리처럼 투명해서', '그냥 그럴 것 같아서'], go: '👇 떨어뜨리기', ans: ['S'], ms: 2600, play: p => fallBottle('plastic', p), result: { name: '플라스틱 물병', what: '안 깨졌어요', note: '속도 보여요' } },
    { k: 'rs', btn: '👟 고무 밑창', q: '<em>고무</em> 밑창은 뛸 때 어떨까요?', picks: [['G', '눌리며 푹신해요'], ['B', '딱딱해요']], whys: ['고무는 눌렸다 돌아와서', '고무는 두꺼우니까', '고무는 검은색이라', '그냥 그럴 것 같아서'], go: '👟 쿵!', ans: ['G'], ms: 2800, play: p => sole('rubber', p), result: { name: '고무 밑창', what: '눌리며 푹신해요', note: '발이 편해요' } },
  ];
  const THUMB = { cl: () => rain('cloth', 1, { cls: 'thumb' }), vy: () => rain('vinyl', 1, { cls: 'thumb' }), gb: () => fallBottle('glass', 1, { cls: 'thumb' }), ms: () => sole('metal', 1, { cls: 'thumb' }), pb: () => fallBottle('plastic', 1, { cls: 'thumb' }), rs: () => sole('rubber', 1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3206',
    labStep: 4,
    reviewLabel: '🔍 물병과 밑창 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 비 오는 날이에요! <em>천 우산</em>과 <em>비닐 우산</em>, 무엇으로 만들어야 좋을까?`, sub: (S.best && S.best.s3202) ? '물질의 성질을 비교해 봤지? 이번에는 직접 설계해요!' : '물건을 만들 재료는 어떻게 고를까?' }),
      S_.first({ art: hookArt, q: '물건을 만들 <em>물질</em>은 어떻게 골라야 할까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>우산</em>! 두 가지를 모두 해 봐요.',
        art: () => rain('cloth', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('우산에는 물이 스며들지 않는 성질이 필요했어요. 실제 천 우산은 물이 안 스며들게 처리한 천이에요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '그럼 <em>가장 단단한</em> 물질을 고르면 다 될까요?',
        art: () => fallBottle('glass', 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '바꿔서 만들어 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '유리 물병과 금속 밑창에서 알 수 있는 것은?', opts: ['쓰임에 필요한 성질이 여러 가지예요', '단단하기만 하면 돼요', '재료는 아무래도 돼요'], ans: '쓰임에 필요한 성질이 여러 가지예요', hints: ['물병은 안 깨져야 하고, 밑창은 푹신해야 해요.', '단단함 하나로는 부족했어요.'], why: '맞아요! 물병은 <em>안 깨지는 성질</em>, 밑창은 <em>눌리는 성질</em>이 필요해요. 쓰임마다 달라요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '재료를 <em>바꿔</em> 봐요. 두 가지를 모두 해 봐요.',
        art: () => fallBottle('plastic', 0), thumb: k => THUMB[k](), cases: LAB, readyLabel: '설계실로 ▶',
        after: done => { why('쓰임에 필요한 성질을 먼저 생각하고, 그 성질을 가진 물질을 골랐어요.'); done(); },
      }),
      designLab,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '물체는 <em>쓰임</em>이 있어요. 쓰임을 보면 <em>필요한 성질</em>을 알 수 있어요.',
          '우산·장화는 <em>물이 스며들지 않는</em> 물질, 밑창·타이어는 <em>눌렸다 돌아오는</em> 고무가 알맞아요.',
          '<em>같은 쓰임</em>이어도 여러 물질을 쓸 수 있어요. 컵은 유리, 플라스틱, 금속, 종이로 만들어요.',
          '한 물체에 <em>여러 물질</em>을 함께 쓰면 좋은 점을 모을 수 있어요. 자전거는 고무, 금속, 플라스틱을 써요.',
        ],
        art: i => [hookArt(), sole('rubber', 1), row([['cup', 'glass', '유리'], ['cup', 'plastic', '플라스틱'], ['cup', 'metal', '금속'], ['cup', 'paper', '종이']], '여러 물질의 컵'), bike()][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '내가 만들고 싶은 <em>물건 하나</em>를 골라, 어떤 성질이 필요하고 어떤 물질로 만들지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['비에도 안 젖는 옷은 어떻게 만들까?', '깨지지 않는 유리도 있을까?', '우주복은 무엇으로 만들까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 쓰임에 알맞은 물질을 고르는 설계사가 됐어요!`,
    qNames: { tq: '여러 성질', order: '설계의 첫 단계', design_kite: '연 재료', design_glove: '장갑 재료', design_pot: '냄비 재료', m0: '단단하면 최고?', m1: '어떤 물질이든 같다?', p0: '장화', p1: '투명 물병', p2: '타이어', p3: '숟가락 두 가지' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '집 물건 하나를 골라 “왜 이 물질로 만들었을까?”', '종이·천·비닐로 작은 우산을 만들고 물을 뿌려 보기'],
    limits: ['실제 천 우산은 물이 스며들지 않게 처리한 천이에요. 여기서는 처리하지 않은 천으로 그렸어요.', '플라스틱도 세게 부딪치면 깨질 수 있고, 유리도 안 깨질 때가 있어요. 그림은 흔한 경우예요.', '냄비 손잡이는 뜨거워지지 않게 다른 물질을 쓰기도 해요.'],
  });
  window.SROOM._art3206 = { rain, fallBottle, sole, designArt, hookArt, row, bike };
})();
