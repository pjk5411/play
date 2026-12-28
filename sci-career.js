/* =========================================================
   과학 탑 6학년 2학기 「과학과 나의 진로」 (jaeverse 과학 박재국)
   차시 순서·내용은 미래엔 과학 6-2 지도서(2022 개정) 4단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6241 직업과 도구 (1) · s6242 미래 문제와 과학 (2~5) · s6243 직업의 변화 (6~7) · s6244 나의 진로 (8~)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, f, seg, ease, lerp, RJ, svg, bg, desk, chip, good, arrow, flame } = window.SKIT;
  const card = (title, lines, col = '#c2255c') => svg(`${bg('#fff9db')}${chip(400, 90, title, 46, col)}${lines.map((t, i) => chip(400, 196 + i * 88, t, 38)).join('')}`, title);

  /* ---------- 도구 그림 ---------- */
  const stetho = on => `<g ${RJ} fill="none"><path d="M292 116 C268 190 280 250 352 268 M452 116 C476 190 464 250 352 268" stroke="#495057" stroke-width="14"/><path d="M292 116 l24 -16 M452 116 l-24 -16" stroke="#adb5bd" stroke-width="12"/><circle cx="320" cy="98" r="11" fill="#343a40" stroke="none"/><circle cx="424" cy="98" r="11" fill="#343a40" stroke="none"/><path d="M352 268 C352 350 372 398 436 398 C500 398 520 352 540 318" stroke="#1864ab" stroke-width="17"/><circle cx="556" cy="292" r="44" fill="#ced4da" stroke="#495057" stroke-width="8"/><circle cx="556" cy="292" r="24" fill="#f1f3f5" stroke="#868e96" stroke-width="5"/></g>${on ? `<g fill="none" stroke="#e8590c" stroke-width="7" stroke-linecap="round"><path d="M616 262 q20 30 0 60 M642 244 q34 48 0 96"/></g><path d="M690 290 c-18 -30 -56 -6 -36 24 l36 36 36 -36 c20 -30 -18 -54 -36 -24Z" fill="#ff8787" stroke="#c92a2a" stroke-width="5" ${RJ}/>` : ''}`;
  const stove = (on, t) => `<g ${RJ}><path d="M220 380 h360 q14 0 14 14 v40 h-388 v-40 q0 -14 14 -14Z" fill="#dee2e6" stroke="#495057" stroke-width="6"/><circle cx="540" cy="410" r="13" fill="#343a40"/><path d="M320 380 v-18 h160 v18 M340 362 v-12 M460 362 v-12" fill="none" stroke="#343a40" stroke-width="10"/><path d="M296 232 h208 l-8 100 q-2 18 -20 18 h-152 q-18 0 -20 -18Z" fill="#74c0fc" stroke="#1864ab" stroke-width="6"/><path d="M284 232 h232" stroke="#1864ab" stroke-width="12"/><path d="M296 260 h-34 M504 260 h34" stroke="#343a40" stroke-width="14"/><path d="M304 232 q96 -46 192 0" fill="#a5d8ff" stroke="#1864ab" stroke-width="6"/><circle cx="400" cy="200" r="11" fill="#343a40"/></g>${on ? [356, 400, 444].map(x => flame(x, 372, .55)).join('') + [340, 462].map((x, i) => `<path d="M${x} 186 q-22 -22 0 -46 t0 -46" fill="none" stroke="#adb5bd" stroke-width="9" stroke-linecap="round" opacity="${f(.5 + .4 * Math.sin(t * 9 + i))}"/>`).join('') : ''}`;
  const level = tilt => { const dx = -tilt / 9 * 46; return `<g transform="rotate(${f(tilt)} 400 290)" ${RJ}><path d="M150 312 h500 v30 h-500Z" fill="#e8b97a" stroke="#8a5a33" stroke-width="6"/><rect x="230" y="238" width="340" height="72" rx="14" fill="#ffd43b" stroke="#a9813c" stroke-width="7"/><rect x="330" y="252" width="140" height="40" rx="20" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="5"/><ellipse cx="${f(400 + dx)}" cy="270" rx="19" ry="12" fill="#fff" stroke="#2b8a3e" stroke-width="4"/><path d="M378 252 v40 M422 252 v40" stroke="#2b8a3e" stroke-width="4"/></g>`; };
  // 케플러식 망원경 속: 대물렌즈(250) → 초점(520) → 접안렌즈(580)
  const scope = (on, p) => { const q = ease(seg(p, .3, .7)), rays = [-40, 0, 40].map(d => `M80 ${250 + d} H250 L520 250 L580 ${f(250 - d * 60 / 270)} H720`).join(' '); return `<g ${RJ}><path d="M244 182 L590 214 V286 L244 318Z" fill="#e7f5ff" stroke="#1864ab" stroke-width="8"/><path d="M250 190 q34 60 0 120 q-34 -60 0 -120Z" fill="#a5d8ff" stroke="#1971c2" stroke-width="5"/><path d="M580 224 q18 26 0 52 q-18 -26 0 -52Z" fill="#a5d8ff" stroke="#1971c2" stroke-width="5"/><path d="M390 306 v30 M390 336 L330 440 M390 336 L450 440 M390 336 V440" fill="none" stroke="#495057" stroke-width="11"/></g>${on ? `<path d="${rays}" fill="none" stroke="#f08c00" stroke-width="5" ${RJ} stroke-dasharray="900" stroke-dashoffset="${f(900 * (1 - q))}"/>` : ''}`; };
  function tool(k, p) {
    const on = p > .25, end = p >= .75;
    const info = { stetho: ['청진기', '몸속 소리를 모아 귀로 전해요', () => stetho(on)], stove: ['냄비와 가스 불', '연소로 난 열이 음식에 전해져요', () => stove(on, p)], level: ['수평계', '기포가 높은 쪽으로 가요', () => level(on ? lerp(0, 9, ease(seg(p, .25, .65))) : 0)], scope: ['망원경 속', '렌즈에서 빛이 꺾여 모여요', () => scope(on, p)] }[k];
    return svg(`${bg('#f8f9fa')}${info[2]()}${chip(400, 56, info[0], 40)}${end ? good(info[1], 32, 400, 482) : ''}`, info[0]);
  }
  const tc = (k, btn, q, a, b, name, what, note) => ({ k, btn, q, picks: [a, b], whys: ['전에 배운 것을 떠올려서', '도구 모양을 보고'], go: '🔍 써 보기', ms: 4600, play: p => tool(k, p), name, what, note });
  room({
    id: 's6241',
    hookArt: () => svg(`${bg('#e7f5ff')}<g transform="translate(-60 30) scale(.62)">${stetho(false)}</g><g transform="translate(300 10) scale(.62)">${stove(false, 0)}</g>${chip(400, 80, '직업마다 쓰는 도구, 그 속의 과학은?', 36)}${chip(230, 450, '의사의 도구', 30)}${chip(580, 450, '요리사의 도구', 30)}`, '청진기와 냄비'),
    hook: ['의사, 요리사, 건축가는 저마다 다른 <em>도구</em>를 써요. 그 도구 속에도 <em>과학</em>이 있을까요?', '네 가지 도구를 직접 써 봐요.'],
    first: { q: '과학은 <em>누구에게</em> 필요할까?', opts: ['과학자에게만 필요해요', '여러 직업에서 필요해요', '학교에서만 필요해요'] },
    trials: {
      head: '도구를 고르고, 어떤 <em>과학</em>이 있는지 예상해요.',
      cases: [
        tc('stetho', '🩺 청진기', '<em>청진기</em>에는 어떤 과학이 있을까?', '소리가 전해지는 것', '전기로 자석이 되는 것', '청진기', '의사의 도구', '소리'),
        tc('stove', '🍲 냄비', '<em>요리할 때</em> 쓰는 과학은?', '연소와 열의 이동', '자석의 밀고 당김', '냄비와 불', '요리사의 도구', '연소와 열'),
        tc('level', '📏 수평계', '한쪽이 <em>들리면</em> 기포는?', '높은 쪽으로 가요', '낮은 쪽으로 가요', '수평계', '건축가의 도구', '기포의 움직임'),
        tc('scope', '🔭 망원경', '<em>망원경</em>에는 어떤 과학이?', '렌즈에서 빛이 꺾여요', '전선에 전기가 흘러요', '망원경', '천문학자의 도구', '빛의 굴절'),
      ],
      after: '청진기에는 소리, 요리에는 연소와 열, 수평계에는 기포, 망원경에는 빛의 성질이 쓰여요. 여러 직업에서 과학을 활용해요.',
    },
    concept: {
      cards: ['직업마다 쓰는 <em>도구</em>가 달라요.', '도구 속에는 <em>과학 원리</em>가 있어요.', '요리사는 <em>동식물</em>과 <em>연소·열</em>을 알면 좋아요.', '과학은 <em>여러 직업</em>에서 쓰여요.'],
      art: [() => tool('stetho', 1), () => tool('scope', 1), () => tool('stove', 1), () => card('과학을 쓰는 직업', ['의사 · 요리사', '건축가 · 천문학자', '그 밖에도 아주 많아요'])],
    },
    myth: { say: ['“요리사는 과학을', '몰라도 돼.”'], q: '친구의 말은 맞을까요?', right: false, hint: '냄비와 불에서 본 것은?', why: '맞아요! 요리에도 <em>연소와 열</em>, 재료에 대한 과학이 필요해요.' },
    prac: [
      { q: '<em>청진기</em>와 가장 관계있는 것은?', opts: ['소리의 전달', '전자석', '산과 염기'], hint: '귀에 꽂고 무엇을 들을까요?', why: '맞아요!', art: s => tool('stetho', s ? 1 : 0) },
      { q: '<em>요리사</em>에게 특히 도움이 되는 과학은?', opts: ['연소와 열, 동식물', '달의 모양 변화', '지층과 화석'], hint: '불을 쓰고 재료를 다뤄요.', why: '맞아요!', art: s => tool('stove', s ? 1 : 0) },
      { q: '집을 지을 때 <em>수평</em>을 확인하는 도구는?', opts: ['수평계', '청진기', '망원경'], hint: '기포가 가운데 오면?', why: '맞아요!', art: s => tool('level', s ? 1 : 0) },
    ],
    names: ['청진기', '요리사의 과학', '수평계'],
    explain: { q: '<em>직업 하나</em>를 골라, 그 일에 어떤 과학이 쓰이는지 말해 봐요.', wonders: ['미용사도 과학을 쓸까?', '운동선수는?', '화가는?'] },
    done: '직업 속의 과학을 찾았어요!',
    talk: ['아빠·엄마가 일할 때 쓰는 도구 하나를 소개해 줄까?', '“그 도구에는 어떤 과학이 있을까?”'],
    limits: ['직업은 아주 많고, 한 직업에서도 여러 과학이 쓰여요.'],
  });

  /* ---------- s6242 미래 문제와 과학 ---------- */
  const panel = x => `<g ${RJ}><path d="M${x} 330 l40 -74 h104 l-30 74Z" fill="#1c7ed6" stroke="#495057" stroke-width="6"/><path d="M${x + 20} 293 h106 M${x + 56} 330 l38 -74 M${x + 90} 330 l34 -74" stroke="#a5d8ff" stroke-width="4" fill="none"/><path d="M${x + 62} 330 v52" stroke="#495057" stroke-width="10"/></g>`;
  const turbine = (x, a) => `<g ${RJ}><path d="M${x - 8} 404 L${x - 3} 200 H${x + 3} L${x + 8} 404Z" fill="#f1f3f5" stroke="#495057" stroke-width="5"/><g transform="rotate(${f(a)} ${x} 200)">${[0, 120, 240].map(d => `<path transform="rotate(${d} ${x} 200)" d="M${x - 6} 196 C${x - 16} 150 ${x - 8} 112 ${x} 100 C${x + 6} 130 ${x + 8} 170 ${x + 6} 196Z" fill="#fff" stroke="#495057" stroke-width="4"/>`).join('')}</g><circle cx="${x}" cy="200" r="11" fill="#868e96" stroke="#495057" stroke-width="4"/></g>`;
  const bottle = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})" ${RJ}><path d="M-9 -58 h18 v10 q0 8 12 16 q6 6 6 16 v62 q0 10 -10 10 h-34 q-10 0 -10 -10 v-62 q0 -10 6 -16 q12 -8 12 -16Z" fill="#d0ebff" stroke="#1971c2" stroke-width="5"/><path d="M-9 -66 h18 v9 h-18Z" fill="#40c057" stroke="#2b8a3e" stroke-width="3"/><path d="M-27 2 h54 v24 h-54Z" fill="#ffa8a8"/></g>`;
  const car = (x, y, col) => `<g ${RJ}><path d="M${x - 52} ${y} v-20 q0 -8 10 -9 l16 -24 q4 -6 12 -6 h34 q8 0 12 6 l14 24 q10 2 10 10 v19Z" fill="${col}" stroke="#343a40" stroke-width="5"/><path d="M${x - 22} ${y - 30} l11 -18 h14 v18Z M${x + 10} ${y - 48} h9 l12 18 h-21Z" fill="#e7f5ff" stroke="#343a40" stroke-width="3"/><circle cx="${x - 28}" cy="${y}" r="13" fill="#343a40"/><circle cx="${x + 30}" cy="${y}" r="13" fill="#343a40"/></g>`;
  const sprout = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M0 0 V-24" stroke="#2b8a3e" stroke-width="5"/><path d="M0 -20 C-22 -20 -30 -36 -28 -44 C-10 -46 0 -34 0 -20Z M0 -24 C22 -24 30 -40 28 -48 C10 -50 0 -38 0 -24Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="3"/></g>`;
  const AF = {
    energy: p => `${`<circle cx="120" cy="140" r="42" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>`}${panel(150)}${panel(330)}${turbine(610, p * 720)}<path d="M40 404 H760" stroke="#2b8a3e" stroke-width="8" stroke-linecap="round"/>`,
    plastic: () => `${bottle(130, 270, -8)}${arrow(188, 270, 262, 270)}<g ${RJ}><path d="M300 210 h100 v18 h-100Z M300 318 h100 v18 h-100Z" fill="#e8b97a" stroke="#8a5a33" stroke-width="5"/><path d="M314 228 h72 v90 h-72Z" fill="#74c0fc" stroke="#1971c2" stroke-width="5"/><path d="M314 248 l72 12 M314 270 l72 12 M314 292 l72 12" stroke="#1971c2" stroke-width="4"/></g>${arrow(430, 270, 504, 270)}<path d="M580 176 q42 26 84 0 l70 44 -30 54 -30 -14 v120 h-104 v-120 l-30 14 -30 -54Z" fill="#63e6be" stroke="#087f5b" stroke-width="6" ${RJ}/>${chip(130, 420, '페트병', 30)}${chip(350, 420, '실', 30)}${chip(622, 440, '옷', 30)}`,
    city: p => `<path d="M40 330 H760 V410 H40Z" fill="#868e96"/><path d="M60 370 H740" stroke="#fff" stroke-width="6" stroke-dasharray="30 24"/>${[0, 1, 2].map(i => car(170 + i * 240 + p * 50, 388, ['#ff8787', '#74c0fc', '#ffd43b'][i])).join('')}<g ${RJ}><path d="M400 330 V150" stroke="#495057" stroke-width="12"/><rect x="368" y="118" width="64" height="120" rx="16" fill="#343a40" stroke="#212529" stroke-width="5"/><circle cx="400" cy="146" r="14" fill="#5c2b2b"/><circle cx="400" cy="178" r="14" fill="#5c4b1b"/><circle cx="400" cy="210" r="14" fill="#40c057"/></g><g fill="none" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"><path d="M448 130 q22 30 0 60 M474 114 q36 46 0 92 M352 130 q-22 30 0 60 M326 114 q-36 46 0 92"/></g>`,
    farm: () => `<g ${RJ}><path d="M180 130 V420 M620 130 V420" stroke="#495057" stroke-width="12"/>${[210, 310, 410].map(y => `<path d="M180 ${y} H620" stroke="#495057" stroke-width="10"/><path d="M200 ${y - 82} H600" stroke="#cc5de8" stroke-width="10"/><path d="M200 ${y - 74} H600" stroke="#eebefa" stroke-width="6" opacity=".7"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${224 + i * 80} ${y - 22} h48 l-6 18 h-36Z" fill="#adb5bd" stroke="#495057" stroke-width="3"/>${sprout(248 + i * 80, y - 22, .85)}`).join('')}`).join('')}<rect x="660" y="230" width="84" height="100" rx="12" fill="#343a40"/><path d="M674 260 h56 M674 282 h40 M674 304 h50" stroke="#69db7c" stroke-width="7"/></g>`,
  };
  const BF = {
    energy: p => `<g ${RJ}><path d="M130 404 V280 l70 40 v-40 l70 40 v-40 l70 40 v84Z" fill="#adb5bd" stroke="#495057" stroke-width="7"/><path d="M360 404 V170 h44 V404Z M440 404 V210 h44 V404Z" fill="#868e96" stroke="#495057" stroke-width="7"/></g>${[[382, 140], [462, 180]].map(([x, y], i) => [0, 1, 2].map(j => `<circle cx="${x + j * 30}" cy="${f(y - j * 34 - ((p * 40 + i * 9) % 20))}" r="${24 + j * 10}" fill="#868e96" opacity="${f(.55 - j * .12)}"/>`).join('')).join('')}<circle cx="660" cy="140" r="46" fill="#ff8787" stroke="#e03131" stroke-width="5"/><path d="M40 404 H760" stroke="#868e96" stroke-width="8" stroke-linecap="round"/>`,
    plastic: () => [[200, 370, -70], [300, 340, 24], [390, 372, 84], [470, 336, -30], [560, 372, 68], [350, 284, -12], [440, 268, 46], [610, 320, -52], [255, 300, 58]].map(([x, y, r]) => bottle(x, y, r)).join(''),
    city: () => `<path d="M40 330 H760 V410 H40Z" fill="#868e96"/>${[0, 1, 2, 3, 4, 5].map(i => car(108 + i * 118, 388, ['#ff8787', '#74c0fc', '#ffd43b', '#b197fc', '#63e6be', '#ffa94d'][i])).join('')}${[90, 210, 330, 450, 570].map((x, i) => `<path d="M${x} 320 V${150 + (i % 3) * 40} h90 V320Z" fill="#ced4da" stroke="#495057" stroke-width="5"/>${[0, 1].map(c => [0, 1].map(r => `<rect x="${x + 16 + c * 38}" y="${168 + (i % 3) * 40 + r * 44}" width="22" height="24" fill="#fff3bf" stroke="#495057" stroke-width="3"/>`).join('')).join('')}`).join('')}`,
    farm: () => `<path d="M40 380 H760 V430 H40Z" fill="#b08968"/>${[150, 330, 510, 660].map(x => `<path d="M${x} 380 q-8 -22 6 -38" fill="none" stroke="#a9813c" stroke-width="6" stroke-linecap="round"/><path d="M${x + 6} 342 q20 -6 22 10 q-16 8 -22 -10Z" fill="#d9b38c" stroke="#8a5a33" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${90 + i * 112} 190 h80 q-4 54 -40 54 q-36 0 -40 -54Z" fill="#fff" stroke="#495057" stroke-width="6" stroke-linejoin="round"/>`).join('')}`,
  };
  function future(k, p) {
    const on = p > .3, end = p >= .75;
    const info = { energy: ['화석 연료를 태워 기후가 변해요', '햇빛·바람으로 전기를 만들어요'], plastic: ['플라스틱 쓰레기가 쌓여요', '다시 써서 실과 옷감을 만들어요'], city: ['사람이 도시에 몰려 길이 막혀요', '스마트 도시: 감지기로 신호를 조절해요'], farm: ['세계 인구가 늘어 식량이 더 필요해요', '스마트 팜: 빛·물을 조절해 길러요'] }[k];
    return svg(`${bg(on ? '#e6fcf5' : '#fff4e6')}${on ? AF[k](p) : BF[k](p)}${chip(400, 52, info[0], 34, '#c92a2a')}${end ? good(info[1], 32, 400, 482) : ''}`, on ? info[1] : info[0]);
  }
  const fc = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['문제의 까닭을 떠올려서', '전에 배운 것을 떠올려서'], go: '🚀 과학 더하기', ms: 4800, play: p => future(k, p), name, what, note: '' });
  room({
    id: 's6242',
    hookArt: () => svg(`${bg('#fff4e6')}<g transform="translate(20 20) scale(.95)">${BF.energy(0)}</g>${chip(400, 62, '미래의 문제, 과학이 도울 수 있을까?', 36)}`, '연기를 내는 공장과 뜨거운 해'),
    hook: ['앞으로 <em>기후변화, 쓰레기, 식량</em> 같은 문제가 있을 수 있어요. <em>과학</em>은 무엇을 할 수 있을까요?', '문제마다 알맞은 방법을 골라 봐요.'],
    first: { q: '미래 사회의 <em>문제</em>를 푸는 데 과학은?', opts: ['아무 도움이 안 돼요', '여러 가지 방법을 찾는 데 도움이 돼요', '과학은 문제를 만들기만 해요'] },
    trials: {
      head: '문제를 보고 <em>과학적인 해결 방법</em>을 골라요.',
      cases: [
        fc('energy', '🌡️ 기후', '<em>기후변화</em>를 줄이려면?', '햇빛·바람 에너지 쓰기', '석탄을 더 태우기', '기후변화', '재생 에너지'),
        fc('plastic', '🧴 쓰레기', '<em>플라스틱 쓰레기</em>는?', '다시 써서 옷감 만들기', '땅에 그냥 쌓기', '플라스틱', '자원 재활용'),
        fc('city', '🚗 도시', '<em>길이 막히는 도시</em>에는?', '감지기로 신호 조절하기', '신호등 없애기', '도시 집중', '스마트 도시'),
        fc('farm', '🌱 식량', '<em>식량</em>이 더 필요할 때는?', '스마트 팜으로 기르기', '밭을 없애기', '식량 문제', '스마트 팜'),
      ],
      after: '재생 에너지, 자원 재활용, 스마트 도시, 스마트 팜처럼 과학은 미래 사회의 문제를 해결하는 데 이바지해요.',
    },
    concept: {
      cards: ['미래 문제: <em>기후변화</em>, 환경오염, 인구 변화, 도시 집중', '<em>햇빛·바람</em> 같은 재생 에너지를 써요.', '버리는 것을 <em>다시</em> 써요.', '일할 사람이 줄면 <em>로봇</em>이 도울 수 있어요.'],
      art: [() => card('미래 사회의 문제', ['기후변화 · 환경오염', '세계 인구 증가', '우리나라 인구 감소 · 도시 집중']), () => future('energy', 1), () => future('plastic', 1), () => card('과학이 돕는 방법', ['로봇이 힘든 일을 돕기', '스마트 팜 · 스마트 도시', '재생 에너지 · 재활용'], '#047857')],
    },
    myth: { say: ['“미래의 문제는', '과학자 혼자 다 풀어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '전등을 끄는 것은 누가 할까요?', why: '맞아요! 여러 사람이 함께해요. <em>우리의 실천</em>도 필요해요.' },
    prac: [
      { q: '<em>재생 에너지</em>는?', opts: ['햇빛과 바람', '석탄', '석유'], hint: '다시 생기는 에너지예요.', why: '맞아요!', art: s => future('energy', s ? 1 : 0) },
      { q: '버려진 <em>페트병</em>으로 만들 수 있는 것은?', opts: ['실과 옷감', '새 석유', '새 식량'], hint: '옷에도 쓰여요.', why: '맞아요!', art: s => future('plastic', s ? 1 : 0) },
      { q: '빛·온도·물을 조절해 작물을 기르는 곳은?', opts: ['스마트 팜', '박물관', '천문대'], hint: '농장을 뜻하는 말이에요.', why: '맞아요!', art: s => future('farm', s ? 1 : 0) },
    ],
    names: ['재생 에너지', '재활용', '스마트 팜'],
    explain: { q: '<em>미래 문제 하나</em>와 과학으로 돕는 방법을 말해 봐요.', wonders: ['바닷물도 마실 수 있을까?', '우주 쓰레기는?', '로봇은 어떤 일을 할까?'] },
    done: '과학이 미래를 돕는 방법을 알았어요!',
    talk: ['우리 동네에서 고치고 싶은 문제 하나를 골라 볼까?', '“과학으로 어떻게 도울 수 있을까? 우리가 할 일은?”'],
    limits: ['한 가지 방법으로 문제가 다 풀리지는 않아요. 여러 노력이 함께 필요해요.'],
  });

  /* ---------- s6243 직업의 변화 ---------- */
  const yoke = () => `<g ${RJ}><path d="M180 190 q220 -44 440 0" fill="none" stroke="#8a5a33" stroke-width="18"/>${[210, 590].map(x => `<path d="M${x} 186 L${x - 42} 296 M${x} 186 L${x + 42} 296" fill="none" stroke="#a9813c" stroke-width="6"/><path d="M${x - 56} 296 h112 l-14 104 h-84Z" fill="#c9a27e" stroke="#8a5a33" stroke-width="6"/><path d="M${x - 52} 326 h104 M${x - 45} 374 h90" stroke="#495057" stroke-width="8"/><ellipse cx="${x}" cy="300" rx="48" ry="8" fill="#74c0fc"/>`).join('')}</g>`;
  const tap = p => `<g ${RJ}><path d="M240 150 h60 v70 h-60Z" fill="#adb5bd" stroke="#495057" stroke-width="6"/><path d="M300 168 h110 q40 0 40 40 v30 h-40 v-22 q0 -8 -8 -8 h-102Z" fill="#ced4da" stroke="#495057" stroke-width="6"/><path d="M350 168 v-36 M322 130 h56" stroke="#495057" stroke-width="14"/><path d="M418 244 q${f(5 * Math.sin(p * 30))} 50 2 90 h24 q${f(-5 * Math.sin(p * 30))} -40 -2 -90Z" fill="#74c0fc" opacity=".85"/><path d="M370 334 h120 l-14 84 h-92Z" fill="#e7f5ff" stroke="#1971c2" stroke-width="6"/><path d="M378 372 h104 l-8 42 h-88Z" fill="#74c0fc"/></g>`;
  const ice = () => `<g ${RJ}><path d="M270 250 l54 -44 h190 l-48 44Z" fill="#e7f5ff" stroke="#4a8cb8" stroke-width="6"/><path d="M270 250 h196 v140 h-196Z" fill="#d0ebff" stroke="#4a8cb8" stroke-width="6"/><path d="M466 250 l48 -44 v138 l-48 46Z" fill="#a5d8ff" stroke="#4a8cb8" stroke-width="6"/><path d="M300 278 l40 40 M300 320 l18 18" stroke="#fff" stroke-width="8"/><path d="M390 130 q-60 20 -34 92 M396 130 q60 20 34 92 M356 222 l18 8 M430 222 l-18 8" fill="none" stroke="#343a40" stroke-width="10"/><circle cx="393" cy="134" r="10" fill="#868e96"/></g>`;
  const fridge = () => `<g ${RJ}><rect x="300" y="110" width="200" height="320" rx="20" fill="#f1f3f5" stroke="#495057" stroke-width="7"/><path d="M300 224 h200" stroke="#495057" stroke-width="7"/><path d="M328 150 v44 M328 256 v80" stroke="#495057" stroke-width="12"/><path d="M430 150 v36 M414 159 l32 18 M414 177 l32 -18" stroke="#1c7ed6" stroke-width="6"/><path d="M320 430 v12 M480 430 v12" stroke="#495057" stroke-width="14"/></g>`;
  const board = () => `<g ${RJ}><rect x="200" y="110" width="400" height="260" rx="14" fill="#c9a27e" stroke="#8a5a33" stroke-width="8"/>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<circle cx="${250 + c * 75}" cy="${160 + r * 62}" r="14" fill="#343a40" stroke="#dee2e6" stroke-width="5"/>`).join('')).join('')}<path d="M250 160 C270 300 330 310 400 222" fill="none" stroke="#e03131" stroke-width="9"/><path d="M325 284 C360 350 500 340 550 160" fill="none" stroke="#1c7ed6" stroke-width="9"/><path d="M200 370 h400 l30 40 h-460Z" fill="#8a5a33" stroke="#5c3a1e" stroke-width="6"/></g>`;
  const phone = p => `<g ${RJ}>${[220, 580].map(x => `<rect x="${x - 56}" y="150" width="112" height="220" rx="20" fill="#343a40" stroke="#212529" stroke-width="6"/><rect x="${x - 44}" y="174" width="88" height="160" rx="8" fill="#d0ebff"/><circle cx="${x}" cy="352" r="8" fill="#868e96"/><path d="M${x - 14} 232 q-6 30 24 40 l12 -12 -10 -12 -8 6 q-10 -6 -10 -16 l10 -5 -5 -15Z" fill="#2b8a3e"/>`).join('')}<path d="M296 260 q104 -60 208 0" fill="none" stroke="#1c7ed6" stroke-width="8" stroke-dasharray="4 22" stroke-dashoffset="${f(-p * 200)}"/></g>`;
  const drone = (y, a, ctrl) => `<g ${RJ}><path d="M300 ${y} h200 M340 ${y} l-40 -30 M460 ${y} l40 -30" stroke="#495057" stroke-width="12"/><ellipse cx="400" cy="${y + 10}" rx="62" ry="30" fill="#f1f3f5" stroke="#343a40" stroke-width="6"/><circle cx="400" cy="${y + 26}" r="13" fill="#343a40"/>${[300, 500].map(x => `<path d="M${x} ${y} v-34" stroke="#495057" stroke-width="10"/><ellipse cx="${x}" cy="${y - 38}" rx="${f(a ? 26 + 40 * Math.abs(Math.cos(a)) : 66)}" ry="7" fill="#74c0fc" stroke="#1864ab" stroke-width="4"/>`).join('')}<path d="M356 ${y + 34} l-18 30 M444 ${y + 34} l18 30 M322 ${y + 64} h36 M442 ${y + 64} h36" stroke="#495057" stroke-width="8"/></g>${ctrl ? `<g ${RJ}><path d="M596 330 h120 q22 0 22 26 l-6 40 q-4 18 -22 6 l-18 -22 h-72 l-18 22 q-18 12 -22 -6 l-6 -40 q0 -26 22 -26Z" fill="#495057" stroke="#212529" stroke-width="5"/><circle cx="624" cy="356" r="11" fill="#adb5bd"/><circle cx="688" cy="356" r="11" fill="#adb5bd"/></g>` : ''}`;
  function change(k, p) {
    const on = p > .3, end = p >= .75;
    const info = {
      water: ['물을 길어 파는 물장수', '수도가 놓이자 점점 사라졌어요', () => on ? tap(p) : yoke()],
      ice: ['얼음을 파는 얼음 장수', '냉장고가 퍼지자 점점 사라졌어요', () => on ? fridge() : ice()],
      call: ['전화를 이어 주는 교환원', '자동으로 연결되며 사라졌어요', () => on ? phone(p) : board()],
      drone: ['새로 나온 기계, 드론', '드론 조종사라는 직업이 생겼어요', () => on ? drone(lerp(330, 190, ease(seg(p, .35, .75))), p * 40, true) : drone(330, 0, false)],
    }[k];
    return svg(`${bg(on ? '#e6fcf5' : '#fff9db')}${desk(446)}${info[2]()}${chip(400, 56, info[0], 36)}${end ? good(info[1], 32, 400, 488) : ''}`, on ? info[1] : info[0]);
  }
  const hc = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['생활이 달라질 것 같아서', '어디선가 들어 본 것 같아서'], go: '⏩ 시간 보내기', ms: 4600, play: p => change(k, p), name, what, note: '' });
  room({
    id: 's6243',
    hookArt: () => svg(`${bg('#fff9db')}${desk(446)}${yoke()}${chip(400, 80, '옛날에 있던 「물장수」, 왜 사라졌을까?', 36)}`, '물지게와 물통'),
    hook: ['옛날에는 물을 길어다 파는 <em>물장수</em>가 있었어요. 지금은 왜 보기 어려울까요?', '시간을 빨리 감아 직업의 변화를 봐요.'],
    first: { q: '<em>직업</em>은 시간이 지나면?', opts: ['언제나 똑같아요', '사라지기도 하고 새로 생기기도 해요', '사라지기만 해요'] },
    trials: {
      head: '무엇이 생기면 직업이 <em>어떻게</em> 될지 예상해요.',
      cases: [
        hc('water', '🪣 물장수', '집마다 <em>수도</em>가 놓이면?', '물장수가 점점 사라져요', '물장수가 늘어요', '물장수', '사라짐'),
        hc('ice', '🧊 얼음 장수', '집마다 <em>냉장고</em>가 생기면?', '얼음 장수가 점점 사라져요', '얼음 장수가 늘어요', '얼음 장수', '사라짐'),
        hc('call', '☎️ 교환원', '전화가 <em>자동으로</em> 연결되면?', '교환원이 점점 사라져요', '교환원이 늘어요', '전화 교환원', '사라짐'),
        hc('drone', '🚁 드론', '<em>드론</em>이 널리 쓰이면?', '새로운 직업이 생겨요', '직업에는 변화가 없어요', '드론 조종사', '새로 생김'),
      ],
      after: '과학 기술이 발달하고 생활이 달라지면서 어떤 직업은 사라지고, 새로운 직업이 생겨요. 새 직업의 많은 수가 과학과 관련이 있어요.',
    },
    concept: {
      cards: ['과학 기술은 <em>생활</em>을 바꿔요.', '생활이 바뀌면 <em>사라지는</em> 직업이 있어요.', '<em>새로 생기는</em> 직업도 있어요.', '미래의 직업에는 <em>과학</em>이 많이 쓰여요.'],
      art: [() => change('water', 1), () => change('ice', 0), () => change('drone', 1), () => card('새로운 직업', ['스마트 도시 전문가 · 스마트 팜 구축가', '로봇 컨설턴트 · 드론 조종사', '친환경 건축 전문가 · 우주여행 안내원'], '#047857')],
    },
    myth: { say: ['“지금 있는 직업은', '앞으로도 모두 그대로야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '물장수는 어떻게 됐나요?', why: '맞아요! 직업은 <em>사라지기도, 새로 생기기도</em> 해요.' },
    prac: [
      { q: '지금은 <em>거의 볼 수 없는</em> 직업은?', opts: ['전화 교환원', '의사', '요리사'], hint: '전화가 자동으로 연결돼요.', why: '맞아요!', art: s => change('call', s ? 1 : 0) },
      { q: '<em>스마트 도시 전문가</em>가 하는 일은?', opts: ['기술로 도시의 교통·에너지 문제를 풀기', '얼음을 배달하기', '물을 길어 나르기'], hint: '도시를 똑똑하게 만들어요.', why: '맞아요!' },
      { q: '직업이 <em>달라지는</em> 까닭은?', opts: ['과학 기술과 생활이 바뀌어서', '날짜가 지나기만 해서', '사람들이 심심해서'], hint: '수도와 냉장고를 떠올려요.', why: '맞아요!' },
    ],
    names: ['사라진 직업', '새 직업', '변화의 까닭'],
    explain: { q: '<em>사라진 직업</em>이나 <em>새 직업</em> 하나를 들고 까닭을 말해 봐요.', wonders: ['내가 어른이 되면 어떤 직업이 있을까?', '로봇이 일하면?', '우주에서 일하는 직업은?'] },
    done: '직업이 변하는 까닭을 알았어요!',
    talk: ['아빠가 어릴 때는 있었는데 지금은 보기 힘든 것을 들려줄까?', '“앞으로 어떤 직업이 생길 것 같아?”'],
    limits: ['직업이 사라지는 데에는 과학 기술 말고 다른 까닭도 있어요.'],
  });

  /* ---------- s6244 나의 진로 ---------- */
  const paw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#a9713c" stroke="#5c3a1e" stroke-width="5" ${RJ}><path d="M0 0 C34 0 56 30 46 52 C38 70 18 56 0 56 C-18 56 -38 70 -46 52 C-56 30 -34 0 0 0Z"/><ellipse cx="-54" cy="-8" rx="17" ry="23" transform="rotate(-24 -54 -8)"/><ellipse cx="-20" cy="-36" rx="18" ry="26"/><ellipse cx="20" cy="-36" rx="18" ry="26"/><ellipse cx="54" cy="-8" rx="17" ry="23" transform="rotate(24 54 -8)"/></g>`;
  const rocket = (x, y, s = 1) => `<g transform="translate(${x} ${y}) rotate(28) scale(${s})" ${RJ}><path d="M0 -96 C40 -60 40 10 26 56 H-26 C-40 10 -40 -60 0 -96Z" fill="#f1f3f5" stroke="#495057" stroke-width="6"/><circle cy="-30" r="17" fill="#a5d8ff" stroke="#1864ab" stroke-width="6"/><path d="M-30 14 L-60 70 L-26 56 M30 14 L60 70 L26 56" fill="#ff8787" stroke="#c92a2a" stroke-width="6"/>${flame(0, 100, 1)}</g>`;
  const gear = (x, y, r, a) => `<g transform="translate(${x} ${y}) rotate(${f(a)})" ${RJ}>${Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45})" d="M-14 ${-r + 6} l5 -24 h18 l5 24Z" fill="#868e96" stroke="#495057" stroke-width="4"/>`).join('')}<circle r="${r}" fill="#adb5bd" stroke="#495057" stroke-width="6"/><circle r="${f(r * .34)}" fill="#f1f3f5" stroke="#495057" stroke-width="5"/></g>`;
  const pan = (x, y) => `<g ${RJ}><ellipse cx="${x}" cy="${y}" rx="86" ry="30" fill="#343a40" stroke="#212529" stroke-width="6"/><path d="M${x + 80} ${y - 4} l84 -26" stroke="#8a5a33" stroke-width="18"/><ellipse cx="${x - 14}" cy="${y - 4}" rx="42" ry="14" fill="#fff" stroke="#dee2e6" stroke-width="3"/><ellipse cx="${x - 14}" cy="${y - 8}" rx="16" ry="8" fill="#fcc419"/></g>`;
  const JOB = {
    animal: ['동물을 좋아해요', '수의사', '동물의 몸과 생활', a => paw(190, 260, 1.15)],
    space: ['우주가 궁금해요', '천문학자', '지구와 달의 움직임', a => rocket(190, 250, 1)],
    make: ['만들기를 좋아해요', '로봇 개발자', '전기와 힘', a => gear(160, 240, 56, a * 180) + gear(256, 312, 36, -a * 280)],
    cook: ['요리를 좋아해요', '요리사', '연소와 열, 동식물', a => `<path d="M104 380 h112 l-10 24 h-92Z" fill="#868e96" stroke="#343a40" stroke-width="6" stroke-linejoin="round"/>` + pan(160, 280) + flame(160, 372, 1)],
  };
  function job(k, p) {
    const on = p > .25, end = p >= .75, [like, name, sci, art] = JOB[k];
    const cardBox = `<g ${RJ}><rect x="352" y="120" width="400" height="290" rx="24" fill="#fff" stroke="#c2255c" stroke-width="7"/><path d="M352 188 h400" stroke="#c2255c" stroke-width="5"/></g>`;
    const inside = !on ? `${chip(552, 168, '진로 소개 카드', 34, '#c2255c')}${chip(552, 310, '?', 80, '#868e96')}` : `${chip(552, 168, name, 40, '#c2255c')}${chip(552, 250, '필요한 과학', 30, '#495057')}${end ? chip(552, 318, sci, 36, '#047857') : ''}${end ? chip(552, 380, '더 알아보고 준비해요', 28) : ''}`;
    return svg(`${bg('#f3f0ff')}${art(on ? p : 0)}${cardBox}${inside}${chip(400, 62, like, 40)}`, like + ' 진로 카드');
  }
  const jc = (k, btn, q, a, b, name, what) => ({ k, btn, q, picks: [a, b], whys: ['하는 일을 떠올려서', '전에 배운 것을 떠올려서'], go: '🪪 카드 만들기', ms: 4200, play: p => job(k, p), name, what, note: '' });
  room({
    id: 's6244',
    hookArt: () => svg(`${bg('#f3f0ff')}${paw(140, 280, .8)}${rocket(320, 270, .75)}${gear(480, 290, 48, 0)}<g transform="translate(650 300) scale(.75)">${pan(0, 0)}</g>${chip(400, 90, '내가 좋아하는 것 → 어떤 직업? 어떤 과학?', 34)}`, '발자국, 로켓, 톱니바퀴, 프라이팬'),
    hook: ['동물, 우주, 만들기, 요리… <em>좋아하는 것</em>에서 <em>직업</em>을 떠올려 볼 수 있어요. 거기에 과학이 필요할까요?', '진로 소개 카드를 만들어 봐요.'],
    first: { q: '<em>진로</em>를 준비할 때 먼저 할 일은?', opts: ['남이 정해 주는 대로 해요', '내가 좋아하고 잘하는 것과 필요한 공부를 알아봐요', '아무 준비도 필요 없어요'] },
    trials: {
      head: '좋아하는 것을 고르고 <em>필요한 과학</em>을 예상해요.',
      cases: [
        jc('animal', '🐾 동물', '<em>수의사</em>에게 특히 필요한 것은?', '동물의 몸과 생활 알기', '전자석 만들기', '수의사', '동물'),
        jc('space', '🚀 우주', '<em>천문학자</em>에게 특히 필요한 것은?', '지구와 달의 움직임 알기', '용액의 진하기 알기', '천문학자', '우주'),
        jc('make', '⚙️ 만들기', '<em>로봇 개발자</em>에게 특히 필요한 것은?', '전기와 힘 알기', '화석의 종류 알기', '로봇 개발자', '전기와 힘'),
        jc('cook', '🍳 요리', '<em>요리사</em>에게 특히 필요한 것은?', '연소와 열, 동식물 알기', '별자리 알기', '요리사', '열과 동식물'),
      ],
      after: '좋아하는 것에서 직업을 떠올리고, 그 일에 필요한 과학을 알아보면 진로를 준비할 수 있어요. 한 직업에는 여러 과학이 필요하고, 꿈은 바뀔 수도 있어요.',
    },
    concept: {
      cards: ['내가 <em>좋아하고 잘하는 것</em>을 살펴요.', '그 일에 필요한 <em>과학</em>을 알아봐요.', '<em>소개 카드</em>에 하는 일과 준비할 것을 적어요.', '어떤 진로든 <em>탐구하는 태도</em>가 도움이 돼요.'],
      art: [() => job('animal', 0), () => job('space', 1), () => job('cook', 1), () => card('탐구하는 태도', ['궁금해하기', '관찰하고 확인하기', '함께 생각 나누기'], '#047857')],
    },
    myth: { say: ['“한번 정한 꿈은', '절대 바꾸면 안 돼.”'], q: '친구의 말은 맞을까요?', right: false, hint: '새 직업이 생기기도 했어요.', why: '맞아요! 더 알아 가며 <em>바뀔 수 있어요</em>.' },
    prac: [
      { q: '<em>요리사 소개 카드</em>의 「필요한 과학」에 알맞은 것은?', opts: ['연소와 열, 동식물', '행성의 순서', '전자석의 극'], hint: '불과 재료를 다뤄요.', why: '맞아요!', art: s => job('cook', s ? 1 : 0) },
      { q: '미래의 직업을 준비할 때 <em>공통으로</em> 도움이 되는 것은?', opts: ['과학을 알고 탐구하는 태도', '아무것도 묻지 않기', '한 가지만 외우기'], hint: '새 직업은 과학과 관련이 많아요.', why: '맞아요!' },
      { q: '내 진로를 <em>소개</em>할 때 넣으면 좋은 것은?', opts: ['하는 일과 필요한 과학', '친구의 비밀', '우리 집 주소'], hint: '듣는 사람이 그 일을 알 수 있게.', why: '맞아요!', art: s => job('space', s ? 1 : 0) },
    ],
    names: ['요리사 카드', '공통 준비', '소개할 것'],
    explain: { q: '<em>되고 싶은 직업</em>, 하는 일, 필요한 과학을 말해 봐요.', wonders: ['두 가지를 다 하는 직업은?', '아직 없는 직업도 만들 수 있을까?', '그 일을 하는 사람을 만나면?'] },
    done: '나만의 진로 이야기를 시작했어요!',
    talk: ['10년 뒤의 나에게 짧은 편지를 말로 해 볼까?', '“그 일을 하려면 지금 무엇이 궁금해?”'],
    limits: ['카드의 직업과 과학은 예시예요. 정답이 하나가 아니에요.'],
  });
})();
