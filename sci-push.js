/* =========================================================
   과학 탑 3학년 1학기 「힘과 우리 생활」 지도서 대조로 더한 두 방 (jaeverse 과학 박재국)
   미래엔 과학 3-1 지도서(2022 개정)의 차시 흐름을 보고 맞춤. 글·그림은 새로 만듦.
   s3115 [4과01-01] 무거운 물체와 가벼운 물체를 밀거나 당기기 (4차시)
   s3116 [4과01-03] 용수철저울·가정용 저울로 무게 재기 (7~8차시)
   화살표(초록) = 손이 주는 힘. 길수록 큰 힘. 움직임은 점선 자국으로만.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM._h3111) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const { svg, room_, force, trail, chip, shade, gripHand, pushHand } = window.SROOM._h3111;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const thumbOf = s => s.replace('class="srm-svg "', 'class="srm-svg thumb"');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));

  /* =========================================================
     s3115 밀기와 당기기, 무거운 것과 가벼운 것
     ========================================================= */
  if (has('s3115')) {
    // 책
    const book = (x, y, w, h, c, line, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})" stroke-linejoin="round"><rect width="${w}" height="${h}" rx="4" fill="${c}" stroke="${line}" stroke-width="3.5"/><path d="M5 ${h * .28}h${w - 10}M5 ${h * .72}h${w - 10}" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></g>`;
    // 상자: x = 왼쪽 면, 바닥은 400
    function crate(x, heavy) {
      const load = heavy ? `${book(x + 20, 196, 30, 92, '#ef4444', '#991b1b', -6)}${book(x + 56, 178, 34, 108, '#3b82f6', '#1e40af')}${book(x + 94, 200, 28, 90, '#22c55e', '#166534', 4)}${book(x + 126, 184, 36, 104, '#a855f7', '#6b21a8', -3)}${book(x + 166, 206, 30, 84, '#f59e0b', '#92400e', 8)}${book(x + 34, 254, 150, 30, '#0ea5e9', '#075985', -2)}` : '';
      const slats = [296, 336].map(y => `<rect x="${f(x + 16)}" y="${y}" width="178" height="18" rx="9" fill="#9a5b12" fill-opacity=".35"/>`).join('');
      return `${shade(x + 105, 122)}${load}<g stroke-linejoin="round"><path d="M${f(x)} 270 H${f(x + 210)} L${f(x + 198)} 398 H${f(x + 12)}Z" fill="#f59e42" stroke="#a85a12" stroke-width="5"/>${slats}<rect x="${f(x - 7)}" y="258" width="224" height="22" rx="10" fill="#fbbf65" stroke="#a85a12" stroke-width="5"/></g>`;
    }
    const still = (heavy, label) => svg(`${room_()}${crate(300, heavy)}`, label);
    // 밀기: move 가 거짓이면 손이 힘을 주어도 상자가 그대로
    function push(heavy, big, move, p) {
      const come = ease(seg(p, 0, .2)), go = ease(seg(p, .28, .9));
      const x = 280 + (move ? 190 * go : 0);
      const hx = p < .2 ? x - 90 * (1 - come) : x + (!move && p > .28 && p < .9 ? Math.sin(p * 46) * 2.5 : 0);
      const on = p > .24 && p < .99, len = big ? 210 : 96;
      const msg = move ? (heavy ? '큰 힘으로 미니 움직였어요' : '작은 힘에도 움직였어요') : '같은 힘으로는 꿈쩍도 안 해요';
      return svg(`${room_()}${crate(x, heavy)}${pushHand(hx - 7, 326, { sc: 1.05 })}${on ? force(x + 4 - len * .25, 140, x + 4 - len * .25 + len, 140, '미는 힘') : ''}${p >= 1 ? chip(400, 70, msg, 40) : ''}`, heavy ? '책이 든 상자를 미는 손' : '빈 상자를 미는 손');
    }
    function pull(heavy, big, p) {
      const come = ease(seg(p, 0, .2)), go = ease(seg(p, .28, .9));
      const x = 450 - 170 * go, hx = x - 160 - (1 - come) * 40;
      const on = p > .24 && p < .99, len = big ? 210 : 96;
      const rope = `<path d="M${f(x)} 320 Q${f((x + hx) / 2)} ${p < .24 ? 348 : 322} ${f(hx)} 320" fill="none" stroke="#c2410c" stroke-width="9" stroke-linecap="round"/><circle cx="${f(x)}" cy="320" r="11" fill="#8a5525"/>`;
      return svg(`${room_()}${p > .45 ? trail(x + 105, 360, Math.PI, 115, 70) : ''}${crate(x, heavy)}${rope}${gripHand(hx, 320, { bar: '<circle cx="0" cy="0" r="12" fill="#c2410c"/>' })}${on ? force(x + 40, 140, x + 40 - len, 140, '당기는 힘') : ''}${p >= 1 ? chip(430, 70, heavy ? '큰 힘으로 당기니 왔어요' : '작은 힘에도 왔어요', 40) : ''}`, heavy ? '책이 든 상자를 끈으로 당기는 손' : '빈 상자를 끈으로 당기는 손');
    }
    const two = () => svg(`${room_()}${crate(90, false)}${crate(500, true)}${chip(195, 446, '빈 상자', 34)}${chip(605, 446, '책이 든 상자', 34)}`, '빈 상자와 책이 든 상자');

    const WHERE = [['away', '손에서 먼 쪽으로'], ['come', '손 쪽으로'], ['stay', '그대로']];
    const PRIOR = [
      { k: 'ep', btn: '🖐️ 빈 상자 밀기', q: '빈 상자를 손으로 <em>밀면</em> 상자는 어느 쪽으로 갈까요?', picks: WHERE, whys: ['미는 쪽으로 가니까', '손에 붙어서 오니까', '상자는 혼자 못 가니까', '그냥 그럴 것 같아서'], go: '🖐️ 밀어 보기', ans: ['away'], ms: 2400, play: p => push(false, false, true, p), result: { name: '빈 상자 밀기', what: '손에서 먼 쪽으로 움직였어요', note: '작은 힘으로도 움직였어요' } },
      { k: 'el', btn: '✊ 빈 상자 당기기', q: '끈을 잡고 빈 상자를 <em>당기면</em> 어느 쪽으로 갈까요?', picks: WHERE, whys: ['당기는 쪽으로 가니까', '끈이 밀어서', '상자는 혼자 못 가니까', '그냥 그럴 것 같아서'], go: '✊ 당겨 보기', ans: ['come'], ms: 2400, play: p => pull(false, false, p), result: { name: '빈 상자 당기기', what: '손 쪽으로 움직였어요', note: '작은 힘으로도 움직였어요' } },
    ];
    const MOVE = [['go', '똑같이 움직여요'], ['no', '안 움직여요'], ['fast', '더 빨리 움직여요']];
    const HARD = [
      { k: 'hs', btn: '📚 책이 든 상자를 같은 힘으로 밀기', q: '이번에는 책이 가득 든 상자를 <em>아까와 똑같은 힘</em>으로 밀어요. 어떻게 될까요?', picks: MOVE, whys: ['같은 힘이니까 똑같을 것 같아서', '책이 많아 무거우니까', '책이 상자를 밀어 줘서', '그냥 그럴 것 같아서'], go: '🖐️ 같은 힘으로 밀기', ans: ['no'], ms: 2600, play: p => push(true, false, false, p), result: { name: '무거운 상자, 같은 힘', what: '움직이지 않았어요', note: '빈 상자를 밀던 힘으로는 모자랐어요' } },
    ];
    const NEED = [['more', '더 큰 힘이 필요해요'], ['less', '더 작은 힘이 필요해요'], ['same', '힘은 상관없어요']];
    const TRY = [
      { k: 'bp', btn: '🖐️ 힘을 더 크게 밀기', q: '무거운 상자를 움직이려면 <em>미는 힘</em>은 어때야 할까요?', picks: NEED, whys: ['아까 힘으로는 안 됐으니까', '살살 해야 잘 가니까', '상자가 알아서 가니까', '그냥 그럴 것 같아서'], go: '💪 세게 밀기', ans: ['more'], ms: 2600, play: p => push(true, true, true, p), result: { name: '무거운 상자 밀기', what: '더 큰 힘으로 밀자 움직였어요', note: '무거울수록 큰 힘' } },
      { k: 'bl', btn: '✊ 힘을 더 크게 당기기', q: '끈으로 <em>당길 때</em>도 무거운 상자는 다를까요?', picks: NEED, whys: ['밀 때처럼 무거우니까', '당기기는 늘 쉬우니까', '끈이 있으면 힘이 안 들어서', '그냥 그럴 것 같아서'], go: '💪 세게 당기기', ans: ['more'], ms: 2600, play: p => pull(true, true, p), result: { name: '무거운 상자 당기기', what: '더 큰 힘으로 당기자 왔어요', note: '당길 때도 같아요' } },
    ];
    const THUMB = { ep: () => still(false, '빈 상자 밀기'), el: () => still(false, '빈 상자 당기기'), hs: () => push(true, false, false, .6), bp: () => push(true, true, true, .6), bl: () => pull(true, true, .6) };
    const thumb = k => thumbOf(THUMB[k]());
    const FIRST = ['무거운 것은 더 큰 힘이 필요해요', '가벼운 것은 더 큰 힘이 필요해요', '똑같은 힘이면 돼요', '아직 잘 모르겠어요'];
    const conceptArt = i => [svg(`${room_()}${crate(330, false)}${pushHand(323, 326, { sc: 1.05 })}${force(280, 140, 420, 140, '미는 힘')}`, '상자를 미는 힘'), pull(false, false, .5), push(true, true, true, .7), two()][i];
    const Q_MYTH = [
      { q: '친구가 말해요. “무거운 상자도 <em>살살</em> 밀면 잘 움직여.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['책이 든 상자를 작은 힘으로 밀었을 때를 떠올려요.', '그때 상자가 움직였나요?'], why: '맞아요! 무거운 상자는 <em>큰 힘</em>이 있어야 움직여요.', art: ok => ok ? push(true, false, false, 1) : still(true, '책이 든 상자') },
      { q: '친구가 말해요. “<em>당길 때</em>는 무거운지 가벼운지 상관없어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['두 상자를 당길 때 화살표 길이를 떠올려요.', '짧은 화살표와 긴 화살표 중 무거운 상자는?'], why: '맞아요! 당길 때도 <em>무거울수록 큰 힘</em>이 필요해요.', art: ok => ok ? pull(true, true, 1) : still(true, '책이 든 상자') },
    ];
    const Q_PRAC = [
      { q: '어느 쪽을 밀 때 <em>더 큰 힘</em>이 들까요?', opts: ['책이 가득 든 서랍', '텅 빈 서랍'], ans: '책이 가득 든 서랍', hints: ['어느 쪽이 더 무거운가요?'], why: '맞아요! <em>무거운 서랍</em>이 더 큰 힘이 필요해요.', art: two },
      { q: '장난감 자동차를 밀 때 <em>가장 큰 힘</em>이 드는 때는?', opts: ['아무도 안 탔을 때', '인형 하나가 탔을 때', '인형이 가방까지 메고 탔을 때'], ans: '인형이 가방까지 메고 탔을 때', hints: ['무거운 정도를 견줘 봐요.'], why: '맞아요! 가장 <em>무거울 때</em> 가장 큰 힘이 들어요.', art: () => two() },
      { q: '빈 수레를 <em>당기면</em> 수레는 어느 쪽으로 갈까요?', opts: ['당기는 사람 쪽으로', '당기는 사람에게서 먼 쪽으로', '옆으로'], ans: '당기는 사람 쪽으로', hints: ['끈으로 상자를 당겼을 때를 떠올려요.'], why: '맞아요! 당기면 <em>당기는 쪽</em>으로 와요.', art: ok => pull(false, false, ok ? 1 : 0) },
    ];
    window.SROOM._art3115 = { two, push, pull, conceptArt };
    window.SROOM.add({
      id: 's3115', labStep: 4, reviewLabel: '🔍 상자 밀고 당기기 다시 보기',
      steps: [
        S_.hook({ art: two, text: () => `${S.name}, <em>빈 상자</em>와 <em>책이 든 상자</em>가 있어요. 둘 다 똑같이 밀면 될까?`, sub: '직접 밀고 당겨서 알아봐요!' }),
        S_.first({ art: two, q: '<em>무거운 것</em>을 움직일 때와 <em>가벼운 것</em>을 움직일 때, 힘은 어떨까요?', opts: FIRST }),
        S_.trials({ key: 'prior', head: '먼저 <em>가벼운 빈 상자</em>부터 밀고 당겨 봐요. 두 가지를 모두 해 봐요.', art: k => still(false, '바닥에 놓인 빈 상자'), thumb, cases: PRIOR, after: conclude('빈 상자는 작은 힘으로도 <em>밀면 먼 쪽</em>, <em>당기면 손 쪽</em>으로 움직였어요. 그럼 어떤 상자든 이 힘이면 될까요?') }),
        S_.trials({ key: 'hard', cols: ' ', head: '그럼 <em>책이 든 상자</em>도 같은 힘이면 움직일까요?', art: () => still(true, '책이 든 상자'), thumb, cases: HARD, readyLabel: '힘을 바꿔 보기 ▶', after: conclude('상자는 그대로였어요. 무엇을 바꾸면 움직일까요?') }),
        S_.trials({ key: 'try', head: '이번에는 <em>힘의 크기</em>를 바꿔 봐요. 화살표 길이를 잘 봐요!', art: () => still(true, '책이 든 상자'), thumb, cases: TRY, readyLabel: '정리하러 가기 ▶', after: (done, head) => {
          head.innerHTML = '아래 결과를 견주어 봐요.';
          api.ask('tsum', { q: '<em>무거운 상자</em>를 밀거나 당겨 움직이려면?', opts: ['가벼울 때보다 더 큰 힘이 필요해요', '가벼울 때보다 작은 힘이면 돼요', '힘의 크기는 상관없어요'], ans: '가벼울 때보다 더 큰 힘이 필요해요', hints: ['빈 상자 때의 화살표와 책 상자 때의 화살표 길이를 견줘 봐요.', '같은 힘으로는 책 상자가 안 움직였어요.'], why: '맞아요! 무거울수록 <em>더 큰 힘</em>이 필요해요.' }, done);
        } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: [
          '물체를 <em>밀면</em> 미는 손에서 <em>먼 쪽</em>으로 움직여요.',
          '물체를 <em>당기면</em> 당기는 손 <em>쪽</em>으로 움직여요.',
          '<em>무거운 물체</em>를 밀거나 당겨 움직이려면 <em>더 큰 힘</em>이 필요해요.',
          '그림의 <em>초록 화살표</em>는 손이 주는 힘이에요. 길수록 큰 힘이에요.',
        ], art: conceptArt }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: two, opts: FIRST, q: '빈 상자와 책이 든 상자를 움직일 때 <em>힘이 어떻게 달랐는지</em> <em>내 말로</em> 설명해 봐요.', wonders: ['바닥이 미끄러우면 힘이 덜 들까?', '바퀴를 달면 어떻게 될까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 무거운 것은 더 큰 힘이 필요하다는 걸 알아냈어요!`,
      qNames: { tsum: '무거운 상자', m0: '살살 밀기', m1: '당길 때는 상관없다?', p0: '무거운 서랍', p1: '가장 큰 힘', p2: '당기는 방향' },
      preds: predsOf([['prior', PRIOR], ['hard', HARD], ['try', TRY]]),
      talk: ['“장 본 수레와 빈 수레 중 어느 쪽을 밀 때 더 힘들었어?” 이야기해 보기', '빈 가방과 책 넣은 가방을 바닥에서 밀고 당겨 견주기 (천천히, 어른과 함께)'],
      limits: ['상자와 바닥 사이에는 마찰력이 있어요. 그림의 “꿈쩍도 안 해요”는 미는 힘이 마찰력보다 크지 않은 경우예요.', '화살표는 손이 상자에 주는 힘만 그렸고, 길이는 크고 작음을 견주기 위한 것이에요.'],
    });
  }

  /* =========================================================
     s3116 용수철저울과 가정용 저울
     ========================================================= */
  if (has('s3116')) {
    const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
    const G = g => 112 + g * .4; // 눈금 g 의 높이 (0 → 112, 500 → 312)
    const ITEM = {
      case: (x, y) => `<g transform="translate(${f(x)} ${f(y)})" stroke-linejoin="round"><rect x="-58" y="10" width="116" height="52" rx="22" fill="#38bdf8" stroke="#075985" stroke-width="4"/><path d="M-44 28H44" stroke="#075985" stroke-width="3" stroke-dasharray="6 6"/><circle cx="46" cy="28" r="6" fill="#fde047" stroke="#075985" stroke-width="2.5"/></g>`,
      glue: (x, y) => `<g transform="translate(${f(x)} ${f(y)})" stroke-linejoin="round"><rect x="-22" y="8" width="44" height="18" rx="6" fill="#f97316" stroke="#9a3412" stroke-width="4"/><rect x="-28" y="22" width="56" height="62" rx="10" fill="#fde047" stroke="#a16207" stroke-width="4"/><rect x="-28" y="40" width="56" height="24" fill="#fff" stroke="#a16207" stroke-width="3"/></g>`,
      milk: (x, y) => `<g transform="translate(${f(x)} ${f(y)})" stroke-linejoin="round"><path d="M-30 30 L0 8 L30 30Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="4"/><rect x="-30" y="30" width="60" height="68" fill="#fff" stroke="#1d4ed8" stroke-width="4"/><path d="M-30 62 q15 -10 30 0 t30 0 V98 H-30Z" fill="#60a5fa"/><rect x="-30" y="30" width="60" height="68" fill="none" stroke="#1d4ed8" stroke-width="4"/></g>`,
    };
    // 용수철저울: cx=가운데, g=표시 자가 가리키는 값, item=걸린 물건 이름
    function scale(cx, g, item, o = {}) {
      const y = G(g), stretch = y - G(0);
      let coil = `M${cx} 92`; const n = 12, h = (y - 92) / n;
      for (let i = 0; i < n; i++) coil += ` L${f(cx + (i % 2 ? -20 : 20))} ${f(92 + h * (i + .5))}`;
      coil += ` L${cx} ${f(y)}`;
      let ticks = '';
      for (let v = 0; v <= 500; v += 20) { const major = v % 100 === 0; ticks += `<path d="M${cx + 28} ${f(G(v))}h${major ? 20 : 11}" stroke="#334155" stroke-width="${major ? 4 : 2}"/>${major ? `<text x="${cx + 56}" y="${f(G(v) + 8)}" font-size="24" fill="#0f172a">${v}</text>` : ''}`; }
      const hookTop = 340, hookY = hookTop + stretch * .2;
      return `<g stroke-linejoin="round" stroke-linecap="round">
        <circle cx="${cx}" cy="36" r="20" fill="none" stroke="#475569" stroke-width="9"/><path d="M${cx} 56v14" stroke="#475569" stroke-width="9"/>
        <rect x="${cx - 46}" y="68" width="${o.plain ? 92 : 146}" height="272" rx="18" fill="#f8fafc" stroke="#2563eb" stroke-width="6"/>
        <rect x="${cx - 14}" y="66" width="28" height="18" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="3.5"/>
        <path d="${coil}" fill="none" stroke="#64748b" stroke-width="4.5"/>${ticks}
        <path d="M${cx - 36} ${f(y)}H${cx + 40}" stroke="#dc2626" stroke-width="7"/>
        <path d="M${cx} ${f(y)}V${f(hookY)}" stroke="#94a3b8" stroke-width="6"/>
        <path d="M${cx} ${f(hookY)}v14 c0 20 -30 18 -26 0" fill="none" stroke="#475569" stroke-width="7"/></g>${item ? `<path d="M${cx - 8} ${f(hookY + 16)}L${cx - 26} ${f(hookY + 40)}M${cx - 8} ${f(hookY + 16)}L${cx + 22} ${f(hookY + 40)}" stroke="#7c2d12" stroke-width="3"/>${ITEM[item](cx - 2, hookY + 30)}` : ''}`;
    }
    // 눈금 크게 보기
    function zoom(g, majorOnly) {
      const Z = v => 250 + (v - g) * 2.6;
      let t = '';
      for (let v = Math.ceil((g - 40) / 20) * 20; v <= g + 60; v += 20) { if (v < 0 || v > 500) continue; const major = v % 100 === 0; t += `<path d="M560 ${f(Z(v))}h${major ? 54 : 34}" stroke="#334155" stroke-width="${major ? 6 : 4}"/>${!majorOnly || major ? `<text x="628" y="${f(Z(v) + 13)}" font-size="36" fill="#0f172a">${v}</text>` : ''}`; }
      return `<rect x="500" y="60" width="240" height="380" rx="28" fill="#fff" stroke="#b9d6ec" stroke-width="6"/>${chip(620, 105, '눈금 크게 보기', 28)}${t}<path d="M524 250H618" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/>`;
    }
    const view = (g, item, label, extra = '') => svg(`${sky()}${scale(230, g, item)}${extra}`, label);
    // 걸기: 영점이 off 만큼 어긋난 상태
    function hang(item, weight, off, p) {
      const t = ease(seg(p, .05, .55)), wob = p > .55 && p < .9 ? Math.sin(p * 40) * 14 * (1 - seg(p, .55, .9)) : 0;
      const g = off + weight * t + wob, final = off + weight;
      return view(g, p > .03 ? item : null, '용수철저울에 물건 걸기', p >= .9 ? zoom(final) : '');
    }
    function zeroing(p) {
      const t = ease(seg(p, .15, .7)), off = 40 * (1 - t);
      const turn = p > .1 && p < .75 ? `<path d="M196 56 a40 22 0 0 1 68 0" fill="none" stroke="#16a34a" stroke-width="9" stroke-linecap="round"/><path d="M270 44 L266 66 L248 52Z" fill="#16a34a"/>` : '';
      return view(off, null, '영점 조절 나사를 돌려 0에 맞추기', turn + (p >= .9 ? zoom(0) : ''));
    }
    // 가정용 저울: 눈금 0~1000 g
    function home(p) {
      const t = ease(seg(p, .1, .6)), w = 300, v = w * t, A = v / 1000 * 300 + 90;
      const wob = p > .6 && p < .9 ? Math.sin(p * 40) * 7 * (1 - seg(p, .6, .9)) : 0;
      let ticks = '';
      for (let i = 0; i <= 1000; i += 50) { const a = (i / 1000 * 300 + 90) * Math.PI / 180, big = i % 200 === 0, r1 = big ? 92 : 102; ticks += `<path d="M${f(300 - Math.cos(a) * r1)} ${f(318 - Math.sin(a) * r1)}L${f(300 - Math.cos(a) * 112)} ${f(318 - Math.sin(a) * 112)}" stroke="#334155" stroke-width="${big ? 4.5 : 2}"/>${big && i < 1000 ? `<text x="${f(300 - Math.cos(a) * 68)}" y="${f(318 - Math.sin(a) * 68 + 8)}" font-size="22" text-anchor="middle" fill="#0f172a">${i}</text>` : ''}`; }
      const ay = 40 + 105 * ease(seg(p, 0, .1)) + 4 * t;
      const apples = [-52, 52, 0].map((dx, i) => `<g transform="translate(${300 + dx} ${f(ay - (i === 2 ? 36 : 0))})"><path d="M0 -26 C16 -42 44 -28 40 0 C36 28 14 36 0 28 C-14 36 -36 28 -40 0 C-44 -28 -16 -42 0 -26Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/><path d="M0 -26 q2 -16 12 -22" fill="none" stroke="#5b3a1e" stroke-width="5" stroke-linecap="round"/></g>`).join('');
      const zoomed = p >= .9 ? `<rect x="500" y="170" width="250" height="150" rx="28" fill="#fff" stroke="#b9d6ec" stroke-width="6"/>${chip(625, 218, '바늘이 가리키는 값', 26)}${chip(625, 290, '300 g', 60)}` : '';
      return svg(`${sky()}<path d="M0 462H800V500H0Z" fill="#e9c795"/>${apples}<g stroke-linejoin="round"><rect x="186" y="${f(ay + 30)}" width="228" height="20" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="5"/><path d="M300 ${f(ay + 50)}V200" stroke="#475569" stroke-width="14"/><path d="M164 196 H436 Q456 196 460 216 L470 446 Q470 462 452 462 H148 Q130 462 130 446 L140 216 Q144 196 164 196Z" fill="#fda4af" stroke="#9f1239" stroke-width="6"/><circle cx="300" cy="318" r="118" fill="#fff" stroke="#9f1239" stroke-width="6"/>${ticks}<path d="M300 318 L${f(300 - Math.cos((A + wob) * Math.PI / 180) * 100)} ${f(318 - Math.sin((A + wob) * Math.PI / 180) * 100)}" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/><circle cx="300" cy="318" r="12" fill="#334155"/></g>${zoomed}`, '가정용 저울에 사과 올리기');
    }
    const empty = () => view(0, null, '아무것도 걸지 않은 용수철저울');
    const offArt = () => view(40, null, '눈금이 0에 맞지 않은 용수철저울');
    const hookArt = () => svg(`${sky()}${scale(220, 0, null)}<g transform="translate(560 250)" stroke-linejoin="round"><rect x="-110" y="-80" width="220" height="170" rx="14" fill="#d9a066" stroke="#8a5a2b" stroke-width="6"/><path d="M0 -80V90 M-110 -10H110" stroke="#b45309" stroke-width="16"/><rect x="24" y="20" width="70" height="48" rx="6" fill="#fff" stroke="#8a5a2b" stroke-width="3"/></g>${chip(560, 390, '이 소포는 몇 g일까?', 40)}`, '용수철저울과 소포');
    const parts = () => svg(`${sky()}${scale(260, 0, null)}${[[36, '손잡이', 284], [76, '영점 조절 나사', 280], [G(0), '표시 자', 292], [G(300), '눈금', 296], [350, '고리', 270]].map(([y, t, x], i) => `<path d="M${x} ${y}L470 ${[46, 112, 186, 258, 356][i]}" stroke="#64748b" stroke-width="3.5" stroke-dasharray="6 7"/><circle cx="${x}" cy="${y}" r="7" fill="#64748b"/><text x="482" y="${[58, 124, 198, 270, 368][i]}" font-size="34" fill="#0f172a">${t}</text>`).join('')}`, '용수철저울 각 부분의 이름');

    const MOVE = [['down', '아래로 내려가요'], ['up', '위로 올라가요'], ['stay', '그대로예요']];
    const PRIOR = [
      { k: 'glue', btn: '🧴 풀 걸기', q: '고리에 <em>풀</em>을 걸면 빨간 <em>표시 자</em>는 어떻게 될까요?', picks: MOVE, whys: ['물건이 아래로 당기니까', '용수철이 튀어 올라서', '작은 물건이라서', '그냥 그럴 것 같아서'], go: '🧴 걸어 보기', ans: ['down'], ms: 2400, play: p => hang('glue', 60, 0, p), result: { name: '풀', what: '60 g', note: '용수철이 조금 늘어났어요' } },
      { k: 'case', btn: '✏️ 필통 걸기', q: '더 무거운 <em>필통</em>을 걸면 표시 자는 풀보다?', picks: [['more', '더 많이 내려가요'], ['less', '덜 내려가요'], ['same', '똑같아요']], whys: ['더 무거우니까', '필통이 더 커 보여서', '저울은 늘 같으니까', '그냥 그럴 것 같아서'], go: '✏️ 걸어 보기', ans: ['more'], ms: 2400, play: p => hang('case', 180, 0, p), result: { name: '필통', what: '180 g', note: '용수철이 더 많이 늘어났어요' } },
    ];
    const HARD = [
      { k: 'off', btn: '🤔 다른 저울로 필통 다시 재기', q: '친구 저울은 걸기 전부터 <em>40</em>을 가리켜요. 180 g 필통을 걸면?', picks: [['ok', '180을 가리켜요'], ['big', '180보다 큰 값을 가리켜요'], ['small', '180보다 작은 값을 가리켜요']], whys: ['같은 필통이니까', '처음부터 40만큼 내려가 있으니까', '저울이 낡아서', '그냥 그럴 것 같아서'], go: '✏️ 걸어 보기', ans: ['big'], ms: 2600, play: p => hang('case', 180, 40, p), result: { name: '0을 안 맞춘 저울', what: '220 g', note: '같은 필통인데 값이 달라졌어요' } },
    ];
    const TRY = [
      { k: 'zero', btn: '🔧 영점 조절 나사 돌리기', q: '맨 위의 주황색 <em>나사</em>를 돌리면 무엇을 고칠 수 있을까요?', picks: [['zero', '걸기 전 표시 자를 0에 맞춰요'], ['heavy', '필통을 가볍게 만들어요'], ['long', '저울을 길게 만들어요']], whys: ['걸기 전 눈금이 어긋나 있었으니까', '나사는 늘 물건을 바꾸니까', '용수철이 길어지니까', '그냥 그럴 것 같아서'], go: '🔧 돌려 보기', ans: ['zero'], ms: 2400, play: zeroing, result: { name: '영점 맞추기', what: '표시 자가 0에', note: '재기 전에 먼저 0에 맞춰요' } },
      { k: 'again', btn: '✏️ 0에 맞춘 뒤 필통 걸기', q: '0에 맞춘 뒤 같은 필통을 걸면?', picks: [['ok', '180을 가리켜요'], ['big', '220을 가리켜요'], ['zero', '0을 가리켜요']], whys: ['이제 0에서 시작하니까', '아까 220이었으니까', '0에 맞췄으니까', '그냥 그럴 것 같아서'], go: '✏️ 걸어 보기', ans: ['ok'], ms: 2400, play: p => hang('case', 180, 0, p), result: { name: '0에 맞추고 재기', what: '180 g', note: '바른 값이 나왔어요' } },
      { k: 'home', btn: '🍎 가정용 저울에 사과 올리기', q: '이번엔 <em>가정용 저울</em>이에요. 접시에 사과를 올리면?', picks: [['turn', '바늘이 돌아가요'], ['stay', '바늘은 그대로예요'], ['fall', '접시가 올라가요']], whys: ['접시가 눌리면 바늘이 움직이니까', '바늘은 시계처럼 혼자 가니까', '사과가 가벼워서', '그냥 그럴 것 같아서'], go: '🍎 올려 보기', ans: ['turn'], ms: 2600, play: home, result: { name: '가정용 저울', what: '사과 300 g', note: '접시에 올리고 바늘이 가리키는 눈금을 읽어요' } },
    ];
    const THUMB = { glue: () => hang('glue', 60, 0, .95), case: () => hang('case', 180, 0, .95), off: () => hang('case', 180, 40, .95), zero: () => zeroing(1), again: () => hang('case', 180, 0, .95), home: () => home(1) };
    const thumb = k => thumbOf(THUMB[k]());
    const FIRST = ['용수철이 늘어난 만큼 눈금을 읽어요', '저울이 소리로 알려 줘요', '물건의 색이 바뀌어요', '아직 잘 모르겠어요'];
    const conceptArt = i => [parts(), zeroing(1), hang('case', 180, 0, 1), view(180, 'case', '눈높이를 맞춰 눈금 읽기', `${zoom(180)}<path d="M356 ${G(180)}H486" stroke="#16a34a" stroke-width="6" stroke-dasharray="14 10"/>${chip(420, G(180) - 22, '👀 눈높이', 30)}`), home(1)][i];
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>0에 안 맞춰도</em> 저울은 늘 바른 값을 알려 줘.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['40에서 시작한 저울을 떠올려요.', '필통이 몇 g으로 나왔나요?'], why: '맞아요! 먼저 <em>0에 맞춰야</em> 바른 값이 나와요.', art: () => offArt() },
      { q: '친구가 말해요. “<em>무거울수록</em> 용수철은 <em>덜</em> 늘어나.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['풀과 필통 중 표시 자가 더 내려간 것은?'], why: '맞아요! 무거울수록 용수철이 <em>더 많이</em> 늘어나요.', art: ok => ok ? hang('case', 180, 0, .95) : empty() },
    ];
    const Q_PRAC = [
      { q: '이 용수철저울에 걸린 <em>우유</em>는 몇 g일까요?', opts: ['220 g', '200 g', '250 g'], ans: '220 g', hints: ['작은 눈금 한 칸은 20 g이에요.', '200에서 한 칸 더 내려갔어요.'], why: '맞아요! 200에서 한 칸 더 간 <em>220 g</em>이에요.', art: ok => view(220, 'milk', '우유를 건 용수철저울', zoom(220, !ok)) },
      { q: '걸기 전에 표시 자를 0에 맞출 때 돌리는 것은?', opts: ['영점 조절 나사', '고리', '손잡이'], ans: '영점 조절 나사', hints: ['주황색 부분이에요.'], why: '맞아요! <em>영점 조절 나사</em>예요.', art: () => offArt() },
      { q: '고리에 걸 수 없는 <em>구슬 여러 개</em>의 무게를 재려면?', opts: ['구멍 낸 지퍼 백에 넣어 걸어요', '손에 쥐고 눈금을 읽어요', '잴 수 없어요'], ans: '구멍 낸 지퍼 백에 넣어 걸어요', hints: ['고리에 걸 수 있게 만들어요.'], why: '맞아요! <em>지퍼 백</em>에 담으면 고리에 걸 수 있어요.', art: () => empty() },
    ];
    window.SROOM._art3116 = { hookArt, hang, zeroing, home, offArt, conceptArt, view, zoom };
    window.SROOM.add({
      id: 's3116', labStep: 4, reviewLabel: '🔍 저울 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 우체국에서는 소포를 <em>저울</em>로 재요. 용수철이 든 저울은 무게를 어떻게 알려 줄까?`, sub: '물건을 직접 걸어 보며 알아봐요!' }),
        S_.first({ art: hookArt, q: '<em>용수철저울</em>에 물건을 걸면 무게를 어떻게 알 수 있을까요?', opts: FIRST }),
        S_.trials({ key: 'prior', head: '두 가지를 모두 <em>걸어 봐요</em>. 빨간 표시 자를 잘 봐요.', art: () => empty(), thumb, cases: PRIOR, after: conclude('무거울수록 용수철이 <em>더 많이 늘어나고</em>, 표시 자가 가리키는 눈금이 커졌어요. 그럼 저울만 있으면 언제나 바른 값이 나올까요?') }),
        S_.trials({ key: 'hard', cols: ' ', head: '친구가 <em>다른 저울</em>로 같은 필통을 재 본대요.', art: () => offArt(), thumb, cases: HARD, readyLabel: '어떻게 고칠까 ▶', after: conclude('같은 필통인데 <em>220</em>이 나왔어요. 걸기 전부터 40만큼 어긋나 있었거든요. 어떻게 고칠까요?') }),
        S_.trials({ key: 'try', head: '하나씩 해 봐요. <em>결과는 아래에 쌓여요.</em>', art: () => offArt(), thumb, cases: TRY, readyLabel: '정리하러 가기 ▶', after: (done, head) => {
          head.innerHTML = '아래 결과를 견주어 봐요.';
          api.ask('tsum', { q: '저울로 <em>바르게</em> 재려면 먼저 무엇을 해야 할까요?', opts: ['눈금을 0에 맞춰요', '물건을 세게 당겨요', '저울을 흔들어요'], ans: '눈금을 0에 맞춰요', hints: ['40에서 시작했을 때 어떤 일이 있었나요?'], why: '맞아요! 재기 전에 <em>0에 맞춰요</em>.' }, done);
        } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: [
          '용수철저울에는 <em>손잡이, 영점 조절 나사, 표시 자, 눈금, 고리</em>가 있어요.',
          '재기 전에 <em>영점 조절 나사</em>를 돌려 표시 자를 <em>0</em>에 맞춰요.',
          '고리에 물건을 걸면 용수철이 늘어나요. <em>무거울수록 많이</em> 늘어나요. 다 멈출 때까지 기다려요.',
          '표시 자와 <em>눈높이</em>를 맞추고, 숫자와 <em>단위(g, kg)</em>를 함께 읽어요.',
          '<em>가정용 저울</em>도 먼저 0에 맞추고, 접시에 올려 바늘이 가리키는 눈금을 읽어요. 저울마다 잴 수 있는 가장 큰 무게가 있어요.',
        ], art: conceptArt }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '용수철저울로 <em>바르게</em> 무게를 재는 방법을 <em>내 말로</em> 설명해 봐요.', wonders: ['아주 무거운 것을 걸면 용수철은 어떻게 될까?', '전자저울 속에도 용수철이 있을까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 용수철저울로 바르게 재는 방법을 알아냈어요!`,
      qNames: { tsum: '바르게 재기', m0: '0 안 맞춰도?', m1: '무거울수록 덜?', p0: '눈금 읽기', p1: '영점 나사', p2: '걸 수 없는 것' },
      preds: predsOf([['prior', PRIOR], ['hard', HARD], ['try', TRY]]),
      talk: ['집 주방저울이 0인지 먼저 확인하고 과일 무게 재 보기', '“왜 재기 전에 0을 확인해야 할까?” 이야기해 보기'],
      limits: ['실제 용수철저울은 너무 무거운 것을 걸면 용수철이 늘어난 채 돌아오지 않을 수 있어요. 잴 수 있는 무게를 먼저 확인해요.', '실제 저울에는 g중, N 같은 단위가 적혀 있기도 해요. 초등에서는 g, kg으로 읽어요.', '그림의 물건 무게와 눈금은 알기 쉽게 정한 값이에요.'],
    });
  }
})();
