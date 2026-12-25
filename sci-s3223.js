/* =========================================================
   과학 탑 3학년 「높은 소리와 낮은 소리」(s3223) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과07-02] (2022 개정)
   질문(실로폰) → 처음 생각 → 자를 살짝/세게(아는 것: 크기) → 길이를 줄이면 크기가 아닌 다른 것이 달라져요(막히는 장면)
   → 실로폰 긴·짧은 판, 팽팽한 고무줄 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.sound) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { svg, chip, waves, once, ping, hand } = window.SROOM.sound;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const sky = (c = '#fff7ea') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const play = (hz, vol, dur) => { if (typeof tone === 'function') { tone(hz, dur, 'triangle', vol); tone(hz * 2, dur * .5, 'sine', vol * .2); } };

  /* ---------- 책상 끝의 자 ---------- */
  const desk = () => `<path d="M0 286 H 300 V 500 H 0Z" fill="#c98f55"/><path d="M0 286 H 300 V 330 H 0Z" fill="#e2ac6e" stroke="#7c4a22" stroke-width="5"/><path d="M262 330 V 500" stroke="#7c4a22" stroke-width="10"/>`;
  function rulerShape(len, off, tag) {
    // 책상에 눌린 부분(130~300)은 곧게, 밖으로 나온 부분만 휘어요
    const x1 = 300 + len, N = 16, pts = [];
    for (let i = 0; i <= N; i++) { const u = i / N; pts.push([300 + len * u, 272 + off * u * u]); }
    const top = `M130 272 H 300 ` + pts.map(q => `L${f(q[0])} ${f(q[1])}`).join(' ');
    return `<path d="${top}" fill="none" stroke="#1f6f9c" stroke-width="28" ${RJ}${tag || ''}/><path d="${top}" fill="none" stroke="#7fc8ee" stroke-width="20" ${RJ}${tag || ''}/>`;
  }
  const s1 = once(.3);
  function ruler(kind, p = 0, o = {}) {
    const len = kind === 'short' ? 170 : 380, hz = kind === 'short' ? 520 : 196;
    const strong = kind === 'hard', vol = kind === 'soft' ? .08 : .38, A = kind === 'soft' ? 30 : kind === 'short' ? 46 : kind === 'hard' ? 110 : 30;
    s1(p, () => play(hz, vol, kind === 'soft' ? .8 : 1.3));
    const speed = kind === 'short' ? 13 : 4.5, ms = o.ms || 3200;
    const free = p > .3, t = (p - .3) * ms / 1000;
    const off = !free ? A * clamp((p - .05) / .2) : p >= 1 ? 0 : A * Math.cos(t * speed * Math.PI * 2);
    const amp = kind === 'short' ? 40 : A;
    const ghost = free ? `<g opacity=".3">${rulerShape(len, amp)}${rulerShape(len, -amp)}</g>` : '';
    const tipX = 300 + len, finger = !free && p > .02 ? `<g transform="translate(${tipX - 8} ${f(272 + off - 34)})" ${RJ}><path d="M-18 -90 L 18 -90 L 16 8 C 16 26 -16 26 -16 8Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4"/><path d="M-8 10 q 8 7 16 0" fill="none" stroke="#e7a582" stroke-width="5"/></g>` : '';
    const press = `<g transform="translate(220 258)" ${RJ}><path d="M-60 -60 C -30 -84 40 -80 56 -46 C 66 -20 52 2 36 -2 C 36 16 14 18 8 2 C 2 18 -22 18 -24 -2 C -40 14 -62 4 -58 -14 C -72 -28 -76 -48 -60 -60Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4"/><path d="M8 2 L 8 -18 M-24 -2 L -22 -22" fill="none" stroke="#b9805a" stroke-width="3"/></g>`;
    const label = { soft: '긴 자를 살짝 튕기기', hard: '긴 자를 세게 튕기기', short: '짧게 내민 자 튕기기' }[kind];
    const res = { soft: '느리게 떨리고, 작은 소리', hard: '느리게 떨리고, 큰 소리', short: '빠르게 떨리고, 높은 소리' }[kind];
    return svg(`${sky()}${desk()}${ghost}${rulerShape(len, off)}${press}${finger}${free ? waves(Math.min(tipX + 10, 640), 180, clamp((p - .3) / .4), { r0: 40, dirs: [1], col: kind === 'short' ? '#7c3aed' : '#2a8fd8' }) : ''}${chip(400, 52, label, 36)}${p >= 1 ? chip(540, 440, res, 34, kind === 'short' ? '#6d28d9' : '#0b63c5') : ''}`, p >= 1 ? res : label, o.cls || '');
  }
  /* ---------- 실로폰 ---------- */
  const BARS = ['#e5484d', '#f08c3a', '#f2c53a', '#7fbf5a', '#4fb3e8', '#5b7ff0', '#9b86d6'];
  const barH = i => 300 - i * 30;
  const s2 = once(.3);
  function xylophone(which, p = 0, o = {}) {
    s2(p, () => which && ping(which === 'long' ? 262 : 988, 1.3, .35));
    const i0 = which === 'long' ? 0 : 6;
    const bars = BARS.map((c, i) => { const x = 130 + i * 80, h = barH(i), y = 260 - h / 2, hit = which && i === i0 && p > .3, sh = hit && p < 1 ? Math.sin(p * (which === 'long' ? 70 : 190)) * 6 : 0; return `${hit ? `<rect x="${x - 29}" y="${y - 9}" width="58" height="${h}" rx="14" fill="${c}" opacity=".35"/><rect x="${x - 29}" y="${y + 9}" width="58" height="${h}" rx="14" fill="${c}" opacity=".35"/>` : ''}<rect x="${x - 29}" y="${f(y + sh)}" width="58" height="${h}" rx="14" fill="${c}" stroke="#334155" stroke-width="4"/><circle cx="${x}" cy="${f(y + sh + 16)}" r="5" fill="#fff"/><circle cx="${x}" cy="${f(y + sh + h - 16)}" r="5" fill="#fff"/>`; }).join('');
    const lift = p <= .18 ? clamp(p / .18) : p <= .3 ? 1 - clamp((p - .18) / .12) : clamp((p - .3) / .2) * .7;
    const mx = 130 + i0 * 80, stick = which ? `<path d="M${mx + (i0 ? -100 : 100)} ${f(400 - lift * 60)} L ${mx} ${f(262 - lift * 90)}" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><circle cx="${mx}" cy="${f(262 - lift * 90)}" r="22" fill="#4b5563" stroke="#1f2937" stroke-width="5"/>` : '';
    const label = which === 'long' ? '가장 긴 판 치기' : which === 'short' ? '가장 짧은 판 치기' : '실로폰';
    return svg(`${sky('#eef6ff')}<path d="M90 190 L 650 280 M90 330 L 650 240" stroke="#9c6531" stroke-width="16" stroke-linecap="round"/>${bars}${stick}${p >= 1 && which ? chip(400, 462, which === 'long' ? '낮은 소리 (느리게 떨려요)' : '높은 소리 (빠르게 떨려요)', 34, which === 'long' ? '#0b63c5' : '#6d28d9') : ''}${chip(400, 52, label, 36)}`, p >= 1 && which ? `${label}: ${which === 'long' ? '낮은 소리' : '높은 소리'}` : label, o.cls || '');
  }
  /* ---------- 고무줄 팽팽하게 ---------- */
  const s3 = once(.55);
  function tight(p = 0, o = {}) {
    s3(p, () => play(440, .35, 1.1));
    const wind = clamp((p - .05) / .35), free = p > .55, y0 = 250;
    const mid = !free ? y0 + 56 * clamp((p - .4) / .15) : p < 1 ? y0 + 46 * Math.cos((p - .55) * 210) : y0;
    const lens = free ? `<path d="M130 ${y0} Q 400 ${y0 + 92} 640 ${y0} M130 ${y0} Q 400 ${y0 - 92} 640 ${y0}" fill="none" stroke="#e5484d" stroke-width="4" opacity=".55"/>` : '';
    const peg = `<g transform="translate(664 ${y0}) rotate(${f(wind * 540)})"><circle r="30" fill="#c4ced8" stroke="#596776" stroke-width="6"/><path d="M-44 0 H 44" stroke="#596776" stroke-width="14" stroke-linecap="round"/></g>`;
    return svg(`${sky()}<rect x="90" y="196" width="620" height="130" rx="18" fill="#c98f55" stroke="#7c4a22" stroke-width="6"/><ellipse cx="380" cy="270" rx="80" ry="34" fill="#5b3717"/>${lens}<path d="M130 ${y0} Q 400 ${f(2 * mid - y0)} 640 ${y0}" fill="none" stroke="#e5484d" stroke-width="${f(11 - wind * 4)}" ${RJ}/><circle cx="130" cy="${y0}" r="12" fill="#596776"/>${peg}${chip(400, 52, '고무줄을 더 팽팽하게 감고 튕기기', 34)}${p > .05 && p < .45 ? chip(664, 380, '감는 중', 30, '#475569') : ''}${p >= 1 ? chip(400, 440, '더 빠르게 떨리고, 더 높은 소리', 34, '#6d28d9') : ''}`, p >= 1 ? '팽팽하게 감은 고무줄은 더 빠르게 떨리며 높은 소리' : '고무줄과 감는 손잡이', o.cls || '');
  }
  /* ---------- 그림 ---------- */
  const hookArt = () => xylophone(null);
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const siren = () => svg(`${sky('#eef6ff')}<g ${RJ}><path d="M270 330 V 230 C 270 150 330 120 400 120 C 470 120 530 150 530 230 V 330Z" fill="#e5484d" stroke="#8f1f24" stroke-width="7"/><path d="M300 230 C 302 180 340 156 380 152" fill="none" stroke="#fff" stroke-width="14" opacity=".7"/><rect x="240" y="330" width="320" height="60" rx="14" fill="#4b5563" stroke="#1f2937" stroke-width="7"/></g>${waves(400, 230, 1, { r0: 190, col: '#e5484d' })}${chip(400, 456, '“삐~용 삐~용” 높은 경보 소리', 34)}`, '비상 경보등');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>큰 소리</em>가 곧 <em>높은 소리</em>야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['긴 자를 세게 튕겼을 때 높이가 달라졌나요?', '크기와 높낮이는 서로 다른 것이에요.'], why: '맞아요! <em>크기</em>는 떨림의 크기, <em>높낮이</em>는 떨림의 <em>빠르기</em>와 관계가 있어요.', art: s => s ? ruler('hard', 1) : talk('“큰 소리가 곧', '높은 소리야.”') },
    { q: '친구가 말해요. “<em>높은 소리</em>는 <em>느리게</em> 떨리는 소리야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['짧게 내민 자는 어떻게 떨렸나요?', '긴 자와 짧은 자를 견줘 봐요.'], why: '맞아요! <em>높은 소리</em>는 <em>빠르게</em> 떨려요. 낮은 소리는 느리게 떨려요.', art: s => s ? ruler('short', 1) : talk('“높은 소리는', '느리게 떨려.”') },
  ];
  const Q_PRAC = [
    { q: '실로폰에서 <em>가장 낮은 소리</em>가 나는 판은?', opts: ['가장 긴 판', '가장 짧은 판', '가운데 판'], ans: '가장 긴 판', hints: ['긴 판과 짧은 판 중 무엇이 느리게 떨렸나요?', '느리게 떨리면 낮은 소리예요.'], why: '맞아요! <em>긴 판</em>은 느리게 떨려서 <em>낮은 소리</em>가 나요.', art: s => xylophone(s ? 'long' : null, s ? 1 : 0) },
    { q: '책상 밖으로 내민 자를 <em>더 짧게</em> 하면?', opts: ['더 빠르게 떨리고 높은 소리', '더 느리게 떨리고 낮은 소리', '소리가 안 나요'], ans: '더 빠르게 떨리고 높은 소리', hints: ['짧은 자를 튕겼을 때를 떠올려요.', '떨림의 빠르기가 달라졌어요.'], why: '맞아요! 짧아지면 <em>빠르게</em> 떨려서 <em>높은 소리</em>가 나요.', art: s => ruler('short', s ? 1 : 0) },
    { q: '실로폰의 <em>같은 판</em>을 더 <em>세게</em> 치면?', opts: ['더 큰 소리가 나요, 높이는 그대로예요', '더 높은 소리가 나요', '더 낮은 소리가 나요'], ans: '더 큰 소리가 나요, 높이는 그대로예요', hints: ['긴 자를 살짝/세게 튕겼을 때를 떠올려요.', '판은 그대로, 치는 세기만 달라졌어요.'], why: '맞아요! 세게 치면 <em>크게</em> 떨려서 소리가 커지지만, 판이 같으면 <em>높이</em>는 같아요.', art: () => xylophone(null) },
    { q: '멀리서도 잘 들리게 위험을 알리는 <em>경보기</em>는 주로 어떤 소리를 낼까요?', opts: ['높고 큰 소리', '낮고 아주 작은 소리', '소리를 내지 않아요'], ans: '높고 큰 소리', hints: ['화재 경보를 떠올려 봐요.', '잘 들려야 하는 소리예요.'], why: '맞아요! <em>높고 큰 소리</em>는 잘 알아챌 수 있어서 경보에 써요.', art: () => siren() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['길이가 짧으면 더 높은 소리가 나요', '세게 치면 더 높은 소리가 나요', '길이와 소리는 상관없어요', '아직 잘 모르겠어요'];
  const PRIOR = [
    { k: 'so', btn: '🤏 살짝 튕기기', q: '<em>긴 자</em>를 <em>살짝</em> 튕기면 소리는?', picks: [['Q', '작은 소리'], ['L', '큰 소리']], whys: ['살짝 튕기니까', '자가 길어서', '책상이 울려서', '그냥 그럴 것 같아서'], go: '🤏 튕기기', ans: ['Q'], ms: 3200, play: p => ruler('soft', p), result: { name: '살짝', what: '작은 소리', note: '느리게, 조금 떨려요' } },
    { k: 'ha', btn: '💪 세게 튕기기', q: '같은 긴 자를 <em>세게</em> 튕기면?', picks: [['L', '큰 소리'], ['S', '살짝 튕겼을 때와 같아요']], whys: ['세게 하면 크게 떨려서', '같은 자니까', '자가 딱딱해서', '그냥 그럴 것 같아서'], go: '💪 튕기기', ans: ['L'], ms: 3200, play: p => ruler('hard', p), result: { name: '세게', what: '큰 소리', note: '느리게, 크게 떨려요' } },
  ];
  const HARD = [
    { k: 'sh', btn: '📏 짧게 내밀어 튕기기', q: '자를 책상 밖으로 <em>짧게</em> 내밀고 튕기면 어떤 점이 달라질까요?', picks: [['B', '더 큰 소리만 나요'], ['H', '소리의 높이가 달라져요'], ['S', '똑같아요']], whys: ['세게 튕기면 큰 소리니까', '짧으면 빠르게 떨릴 것 같아서', '같은 자니까', '그냥 그럴 것 같아서'], go: '📏 튕기기', ans: ['H'], ms: 3200, play: p => ruler('short', p), result: { name: '짧게 내민 자', what: '높은 소리가 나요', note: '빠르게 떨려요' } },
  ];
  const LAB = [
    { k: 'xl', btn: '🎵 긴 판 치기', q: '실로폰의 <em>긴 판</em>을 치면 어떤 소리?', picks: [['H', '높은 소리'], ['W', '낮은 소리']], whys: ['길면 느리게 떨릴 것 같아서', '크면 소리가 높을 것 같아서', '빨간색이라서', '그냥 그럴 것 같아서'], go: '🎵 치기', ans: ['W'], ms: 2800, play: p => xylophone('long', p), result: { name: '긴 판', what: '낮은 소리', note: '느리게 떨려요' } },
    { k: 'xs', btn: '🎵 짧은 판 치기', q: '<em>짧은 판</em>을 치면?', picks: [['H', '높은 소리'], ['W', '낮은 소리']], whys: ['짧으면 빠르게 떨릴 것 같아서', '작으면 소리가 낮을 것 같아서', '보라색이라서', '그냥 그럴 것 같아서'], go: '🎵 치기', ans: ['H'], ms: 2800, play: p => xylophone('short', p), result: { name: '짧은 판', what: '높은 소리', note: '빠르게 떨려요' } },
    { k: 'tg', btn: '🪕 팽팽하게', q: '고무줄을 <em>더 팽팽하게</em> 감고 튕기면?', picks: [['H', '더 높은 소리'], ['W', '더 낮은 소리']], whys: ['팽팽하면 빠르게 떨릴 것 같아서', '팽팽하면 무거워져서', '길이가 같으니까', '그냥 그럴 것 같아서'], go: '🪕 감고 튕기기', ans: ['H'], ms: 3800, play: p => tight(p), result: { name: '팽팽한 줄', what: '더 높은 소리', note: '빠르게 떨려요' } },
  ];
  const THUMB = { so: () => ruler('soft', 1, { cls: 'thumb' }), ha: () => ruler('hard', 1, { cls: 'thumb' }), sh: () => ruler('short', 1, { cls: 'thumb' }), xl: () => xylophone('long', 1, { cls: 'thumb' }), xs: () => xylophone('short', 1, { cls: 'thumb' }), tg: () => tight(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3223',
    labStep: 4,
    reviewLabel: '🔍 실로폰·고무줄 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 실로폰에는 <em>긴 판</em>도 있고 <em>짧은 판</em>도 있어요. 왜 길이가 다를까?`, sub: (S.best && S.best.s3222) ? '소리의 크기는 알아봤지? 이번에는 다른 비밀이에요!' : '소리를 켜고 직접 들어 봐요!' }),
      S_.first({ art: hookArt, q: '악기의 <em>길이</em>가 다르면 소리는 어떻게 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>긴 자</em>를 튕겨 봐요. 살짝, 세게 둘 다!',
        art: () => ruler('soft', 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('세게 튕기면 소리가 커졌어요. 떨림은 여전히 “느리게”였어요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '이번에는 자의 <em>길이</em>만 바꿔요.',
        art: () => ruler('short', 0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '다른 악기도 알아보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '짧게 내민 자의 소리는 <em>크기</em>만으로 설명할 수 있을까요?', opts: ['아니에요. 높낮이가 달라졌어요', '네, 그냥 더 큰 소리예요', '네, 아무것도 안 달라졌어요'], ans: '아니에요. 높낮이가 달라졌어요', hints: ['살짝·세게 튕긴 소리와 어떻게 달랐나요?', '떨리는 빠르기가 어땠나요?'], why: '맞아요! 소리에는 <em>크기</em> 말고 <em>높낮이</em>도 있어요. 빠르게 떨리면 높은 소리예요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '실로폰과 고무줄에서도 확인해요. 세 가지를 모두 해 봐요.',
        art: () => xylophone(null), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('fast', { q: '<em>높은 소리</em>가 날 때 물체는 어떻게 떨릴까요?', opts: ['더 빠르게 떨려요', '더 크게 떨려요', '떨리지 않아요'], ans: '더 빠르게 떨려요', hints: ['짧은 자, 짧은 판, 팽팽한 줄의 공통점을 떠올려요.', '빠르기와 크기는 달라요.'], why: '맞아요! <em>빠르게</em> 떨릴수록 <em>높은 소리</em>가 나요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '소리의 <em>높낮이</em>는 <em>떨림의 빠르기</em>와 관계가 있어요.',
          '<em>빠르게 떨리면 높은 소리</em>, <em>느리게 떨리면 낮은 소리</em>가 나요.',
          '<em>크기</em>와 <em>높낮이</em>는 달라요. 세게 치면 커지고, 길이·팽팽한 정도를 바꾸면 높낮이가 달라져요.',
          '악기는 판이나 줄의 <em>길이와 팽팽한 정도</em>를 바꿔서 여러 높이의 소리를 만들어요.',
        ],
        art: i => [ruler('short', 1), xylophone('short', 1), ruler('hard', 1), xylophone(null)][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '긴 판과 짧은 판의 소리가 <em>왜 다른지</em>, 본 것을 들어 <em>내 말로</em> 설명해 봐요.',
        wonders: ['리코더는 구멍을 막으면 왜 소리가 달라질까?', '새 소리는 왜 높을까?', '아주 낮은 소리도 들릴까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 높은 소리와 낮은 소리를 만드는 비밀을 찾았어요!`,
    qNames: { tq: '크기와 높낮이', fast: '높은 소리의 떨림', m0: '큰 소리=높은 소리?', m1: '높은 소리는 느리게?', p0: '가장 낮은 판', p1: '자 짧게', p2: '세게 치기', p3: '경보 소리' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '자를 책상 밖으로 내밀어 길이를 바꿔 가며 튕겨 보기', '낮은 목소리와 높은 목소리로 “아~” 하며 목에 손 대 보기'],
    limits: ['자의 떨림은 눈으로 보이게 실제보다 느리게, 크게 그렸어요.', '기기에서 나는 소리 높이는 실제 자·실로폰과 똑같지는 않아요. 높고 낮음의 차이만 참고해요.', '줄의 두께도 소리 높이를 바꿔요. 3학년에서는 길이와 팽팽한 정도를 주로 봐요.'],
  });
  window.SROOM._art3223 = { ruler, xylophone, tight, hookArt, siren };
})();
