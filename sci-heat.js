/* =========================================================
   과학 탑 5학년 2학기 「열과 우리 생활」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-2 지도서(2022 개정) 2단원을 보고 맞춤. 글·그림은 새로 만듦.
   s5221 온도 재기 (2~3차시) · s5222 접촉과 열 (4) · s5223 고체 (5) · s5224 액체·기체 (6~7) · s5225 빛 (8~9) · s5226 단열 (10~12)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, liquid, glass, hand, flame, candle, thermo, nid } = window.SKIT;
  const WARM = '#ffc9c9', COLD = '#a5d8ff', LUKE = '#d0f0e0';
  const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const x = h(a), y = h(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };

  /* ---------- s5221 온도 ---------- */
  const tub = (cx, col, label) => `${liquid(cx, 420, 210, 92, col)}${glass(cx, 420, 210, 130)}${chip(cx, 466, label, 34)}`;
  function hands(p) {
    const inSide = p < .45 ? ease(seg(p, .02, .18)) : 1 - ease(seg(p, .45, .55));
    const mid = ease(seg(p, .6, .75)), end = p >= .85;
    const lx = mid > 0 ? lerp(160, 345, mid) : 160, rx = mid > 0 ? lerp(640, 455, mid) : 640;
    const hy = mid > 0 ? lerp(190, 268, mid) : lerp(190, 268, inSide);
    return svg(`${bg()}${tub(160, WARM, '따뜻한 물')}${tub(400, LUKE, '미지근한 물')}${tub(640, COLD, '차가운 물')}${p <= 0 ? '' : hand(lx, hy, .85, 1) + hand(rx, hy, .85, -1)}${end ? `${chip(230, 70, '왼손: “차갑다!”', 40, '#1864ab')}${chip(580, 70, '오른손: “따뜻하다!”', 40, '#c92a2a')}` : p > 0 && p < .45 ? chip(400, 70, '두 손을 담가 두어요', 36) : p >= .55 && p < .85 ? chip(400, 70, '같은 물에 함께 넣기', 36) : ''}`, '손으로 따뜻한 정도 느껴 보기');
  }
  const irGun = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-70 -40 H50 Q66 -40 66 -24 V10 H-70Z" fill="#495057" stroke="#212529" stroke-width="5"/><path d="M0 10 L34 10 L52 92 H18Z" fill="#343a40" stroke="#212529" stroke-width="5"/><rect x="-86" y="-30" width="18" height="30" rx="4" fill="#adb5bd" stroke="#495057" stroke-width="4"/><path d="M6 16 q-20 8 -14 30" fill="none" stroke="#212529" stroke-width="6"/></g>`;
  const screen = (x, y, t) => `<rect x="${x - 90}" y="${y - 44}" width="180" height="80" rx="14" fill="#e6fcf5" stroke="#0ca678" stroke-width="6"/><text x="${x}" y="${y + 14}" font-size="44" text-anchor="middle" fill="#087f5b">${t}</text>`;
  function measure(k, p) {
    const end = p >= .85, v = ease(seg(p, .2, .75));
    let body = '';
    if (k === 'book') body = `<path d="M150 380 L420 356 L470 408 L196 436Z" fill="#74b816" stroke="#2b8a3e" stroke-width="6" ${RJ}/><path d="M196 436 L470 408 L470 428 L196 456 L150 400 V380Z" fill="#fff" stroke="#2b8a3e" stroke-width="5" ${RJ}/>${p > .05 ? irGun(560, 220) : ''}${p > .15 && p < .8 ? `<path d="M474 205 L330 390" stroke="#fa5252" stroke-width="5" stroke-dasharray="14 12" ${RJ}/>` : ''}${p > 0 ? screen(590, 100, end ? '24.2℃' : '- -') : ''}`;
    else if (k === 'water') body = `${liquid(310, 440, 260, 150, COLD)}${glass(310, 440, 260, 210)}<path d="M${lerp(480, 340, ease(seg(p, .02, .25)))} ${lerp(80, 170, ease(seg(p, .02, .25)))} L${lerp(430, 290, ease(seg(p, .02, .25)))} ${lerp(270, 390, ease(seg(p, .02, .25)))}" stroke="#adb5bd" stroke-width="12" ${RJ}/><rect x="${lerp(470, 330, ease(seg(p, .02, .25)))}" y="${lerp(30, 120, ease(seg(p, .02, .25)))}" width="70" height="56" rx="14" fill="#f76707" stroke="#d9480f" stroke-width="5"/>${p > 0 ? screen(590, 190, end ? '23.8℃' : '- -') : ''}`;
    else body = `${thermo(400, 400, 250, p > 0 ? lerp(.15, .42, v) : .15)}<path d="M400 150 V104" stroke="#868e96" stroke-width="5"/>${hand(400, 75, .4, 1)}${p > 0 ? `<g fill="none" stroke="#74c0fc" stroke-width="8" ${RJ}><path d="M120 200 q50 -26 100 0 t90 0"/><path d="M110 300 q50 -26 100 0 t90 0"/></g>` : ''}${end ? screen(590, 250, '20.1℃') : ''}`;
    const nm = { book: ['책 (적외선 온도계)', '표면을 겨누어 단추를 눌러요'], water: ['물 (탐침 온도계)', '끝부분을 물속에 넣어요'], air: ['교실 공기 (알코올 온도계)', '눈높이를 맞추어 읽어요'] }[k];
    return svg(`${bg()}${desk(455)}${body}${chip(k === 'air' ? 185 : 230, 70, nm[0], k === 'air' ? 30 : 36)}${end ? good(nm[1], 32) : ''}`, `${nm[0]} 온도 재기`);
  }
  room({
    id: 's5221',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(430)}${liquid(400, 430, 260, 100, LUKE)}${glass(400, 430, 260, 140)}${hand(345, 235, .75, 1)}${hand(455, 235, .75, -1)}${chip(400, 60, '이 물은 따뜻할까? 차가울까?', 40)}`, '미지근한 물에 손을 넣으려는 모습'),
    hook: ['같은 물인데 친구는 <em>따뜻하다</em>, 나는 <em>차갑다</em>고 해요. 누가 맞을까요?', '손으로 느끼는 것만으로 정확히 알 수 있을까요?'],
    first: { q: '따뜻하고 차가운 정도를 <em>정확하게</em> 알려면?', opts: ['손을 대 보면 정확해요', '온도계로 재서 숫자로 나타내요', '눈으로 색깔을 보면 알아요'] },
    trials: {
      head: '손으로 먼저 느껴 보고, <em>온도계</em>로 재 봐요.', cols: 'c2',
      cases: [
        { k: 'hands', btn: '✋ 손으로 느끼기', q: '한 손은 따뜻한 물, 다른 손은 차가운 물에 있다가 <em>미지근한 물</em>에 함께 넣으면?', picks: ['두 손이 다르게 느껴요', '두 손이 똑같이 느껴요'], whys: ['앞에 있던 물이 달라서', '같은 물이니까'], go: '💧 담그기', ms: 6000, play: hands, name: '손의 느낌', what: '두 손이 다르게 느껴요', note: '같은 물인데도 달라요' },
        { k: 'book', btn: '📕 책', q: '책 <em>겉면</em>의 온도를 재기에 알맞은 것은?', picks: ['적외선 온도계', '물속에 넣는 탐침 온도계'], whys: ['겉면을 겨누기만 하면 되니까', '끝이 뾰족해서'], go: '🔴 재기', play: p => measure('book', p), name: '책', what: '24.2℃', note: '적외선 온도계' },
        { k: 'water', btn: '🥛 물', q: '비커 속 <em>물</em>의 온도는 어디에 무엇을 대고 잴까요?', picks: ['탐침을 물속에 넣어요', '비커 바깥 책상을 겨눠요'], whys: ['재려는 것에 닿아야 해서', '책상이 가까워서'], go: '🌡️ 재기', play: p => measure('water', p), name: '물', what: '23.8℃', note: '탐침 온도계' },
        { k: 'air', btn: '🌬️ 교실 공기', q: '알코올 온도계를 공기 중에 두면 <em>빨간 액체</em>를 언제 읽을까요?', picks: ['움직임이 멈춘 뒤에', '걸자마자 바로'], whys: ['온도가 맞춰질 때까지 걸려서', '빨리 읽어야 해서'], go: '⏱️ 기다리기', ms: 5000, play: p => measure('air', p), name: '공기', what: '20.1℃', note: '멈춘 뒤 눈높이에서' },
      ],
      after: '손의 느낌은 사람과 때에 따라 달라요. 따뜻하고 차가운 정도를 숫자로 나타낸 것이 온도이고, 단위는 ℃(섭씨도)예요. 온도계를 쓰면 정확하게 잴 수 있어요.',
    },
    concept: {
      cards: ['따뜻하고 차가운 정도를 숫자로 나타낸 것이 <em>온도</em>, 단위는 <em>℃</em>.', '<em>적외선 온도계</em>는 고체의 겉면을 겨누어 재요.', '<em>탐침 온도계</em>는 액체 속에 탐침을 넣어 재요.', '<em>알코올 온도계</em>는 액체가 멈춘 뒤 눈높이를 맞추어 읽어요.'],
      art: [() => list('온도', ['따뜻하고 차가운 정도를', '숫자로 나타낸 것', '예: 20.1℃ (섭씨 이십 점 일 도)']), () => measure('book', 1), () => measure('water', 1), () => measure('air', 1)],
    },
    myth: { say: ['“손으로 만져 보면', '온도를 정확히 알아.”'], q: '친구의 말은 맞을까요?', right: false, hint: '미지근한 물에서 두 손은 어떻게 느꼈나요?', why: '맞아요! 손의 느낌은 달라질 수 있어서 <em>온도계</em>로 재요.' },
    prac: [
      { q: '온도의 <em>단위</em>는?', opts: ['℃ (섭씨도)', 'm (미터)', 'g (그램)'], hint: '온도계 숫자 뒤에 무엇이 붙었나요?', why: '맞아요! <em>℃</em>예요.', art: s => measure('water', s ? 1 : 0) },
      { q: '책상 <em>겉면</em>의 온도를 재기에 알맞은 온도계는?', opts: ['적외선 온도계', '탐침 온도계를 공중에 들기', '눈금 있는 자'], hint: '겨누어 재는 온도계가 있었어요.', why: '맞아요! 겉면은 <em>적외선 온도계</em>가 편해요.', art: s => measure('book', s ? 1 : 0) },
      { q: '알코올 온도계의 눈금을 <em>바르게</em> 읽는 방법은?', opts: ['액체 끝에 눈높이를 맞추어 읽어요', '위에서 내려다보며 읽어요', '온도계를 흔들면서 읽어요'], hint: '눈은 어디에 두어야 할까요?', why: '맞아요! <em>눈높이</em>를 맞춰요.', art: s => measure('air', s ? 1 : 0) },
    ],
    explain: { q: '손 대신 <em>온도계</em>를 쓰는 까닭을 말해 봐요.', wonders: ['우리 몸의 온도는 무엇으로 잴까?', '냉장고 속은 몇 도일까?', '온도계 속 액체는 왜 움직일까?'] },
    names: ['온도의 단위', '온도계 고르기', '눈금 읽기'],
    done: '온도를 재는 방법을 알아냈어요!',
    talk: ['집에 있는 온도계(체온계, 냉장고 온도 표시)를 함께 찾아 볼까?', '“손으로 느낀 것과 온도계가 다르면 무엇을 믿을까? 왜?”'],
    limits: ['화면의 온도는 예시 값이에요.', '온도계를 햇빛이나 손으로 데우지 않아야 바르게 잴 수 있어요.'],
  });

  /* ---------- s5222 접촉한 두 물체 ---------- */
  const COLDS = [15.0, 20.4, 23.9, 26.3, 27.9, 29.0, 29.8, 30.2], HOTS = [45.0, 41.6, 38.9, 36.8, 35.3, 34.1, 33.2, 32.6];
  const graph = (n, extra) => { const X = i => 450 + i * (extra ? 17 : 40), Y = t => 400 - (t - 10) * 8.2; const line = (a, col) => { const pts = a.slice(0, n).map((t, i) => `${f(X(i))} ${f(Y(t))}`); return `${pts.length > 1 ? `<path d="M${pts.join(' L')}" fill="none" stroke="${col}" stroke-width="7" ${RJ}/>` : ''}${pts.length ? `<circle cx="${pts[pts.length - 1].split(' ')[0]}" cy="${pts[pts.length - 1].split(' ')[1]}" r="10" fill="${col}"/>` : ''}`; }; const hot = extra ? HOTS.concat([32.1, 31.8, 31.6, 31.5, 31.4, 31.4, 31.3, 31.3, 31.3]) : HOTS, cold = extra ? COLDS.concat([30.5, 30.7, 30.9, 31.0, 31.1, 31.1, 31.2, 31.2, 31.2]) : COLDS; return `<path d="M440 100 V400 H760" fill="none" stroke="#495057" stroke-width="5" ${RJ}/>${line(hot, '#e03131')}${line(cold, '#1971c2')}${chip(600, 448, extra ? '시간 (더 오래)' : '시간 (1분마다)', 30)}`; };
  const canBeaker = (cold, hot) => `${liquid(220, 430, 260, 170, mix('#ffa8a8', '#ffd8a8', 1 - hot))}${glass(220, 430, 260, 210)}<g ${RJ}><rect x="165" y="190" width="110" height="200" rx="16" fill="#dee2e6" stroke="#495057" stroke-width="6"/><rect x="174" y="220" width="92" height="160" rx="10" fill="${mix('#74c0fc', '#ffd8a8', cold)}"/><ellipse cx="220" cy="190" rx="55" ry="12" fill="#f1f3f5" stroke="#495057" stroke-width="5"/></g>`;
  function contact(k, p) {
    const long = k === 'long', N = long ? 17 : 8, n = p <= 0 ? 1 : Math.min(N, 1 + Math.floor(seg(p, .05, .85) * N)), end = p >= .88;
    const C = long ? COLDS.concat([30.5, 30.7, 30.9, 31.0, 31.1, 31.1, 31.2, 31.2, 31.2]) : COLDS, H = long ? HOTS.concat([32.1, 31.8, 31.6, 31.5, 31.4, 31.4, 31.3, 31.3, 31.3]) : HOTS;
    const c = C[n - 1], h = H[n - 1];
    return svg(`${bg()}${desk(440)}${canBeaker((c - 15) / 30, (h - 30) / 15)}${graph(n, long)}${chip(220, 150, `캔 속 ${c.toFixed(1)}℃`, 34, '#1864ab')}${chip(220, 480, `비커 ${h.toFixed(1)}℃`, 34, '#c92a2a')}${chip(600, 60, long ? '계속 두면?' : '온도 변화', 36)}${end ? good(long ? '두 온도가 비슷해졌어요' : '차가운 물↑ 따뜻한 물↓', 30, 600, 488) : ''}`, '차가운 물 캔을 따뜻한 물에 넣고 온도 재기');
  }
  function fish(p) {
    const end = p >= .85, go = seg(p, .15, .8);
    return svg(`${bg()}${desk(430)}<g ${RJ}>${[[230, 370], [310, 392], [390, 368], [470, 390], [550, 372]].map(([x, y], i) => `<rect x="${x - 42}" y="${y - 32}" width="84" height="66" rx="14" fill="#d0ebff" stroke="#4dabf7" stroke-width="5" transform="rotate(${i * 13 - 20} ${x} ${y})"/>`).join('')}<path d="M220 292 C290 222 450 226 520 290 C450 350 290 354 220 292Z" fill="#adb5bd" stroke="#495057" stroke-width="6"/><path d="M515 290 L590 240 L578 292 L590 344Z" fill="#868e96" stroke="#495057" stroke-width="6"/><circle cx="262" cy="280" r="9" fill="#212529"/><path d="M304 254 q22 36 0 74" fill="none" stroke="#495057" stroke-width="5"/></g>${p > 0 && !end ? [300, 380, 460].map((x, i) => arrow(x, 300 + go * 30, x, 352 + go * 30)).join('') : ''}${end ? `${[300, 380, 460].map(x => arrow(x, 318, x, 376)).join('')}${good('열: 생선 → 얼음', 40)}` : ''}${chip(400, 100, '얼음 위의 생선', 44)}`, '얼음 위에 생선을 놓기');
  }
  room({
    id: 's5222',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(440)}${canBeaker(0, 1)}${chip(220, 140, '차가운 캔', 36, '#1864ab')}${chip(220, 482, '따뜻한 물', 36, '#c92a2a')}${chip(590, 260, '두 물의 온도는?', 44)}`, '따뜻한 물에 담근 차가운 캔'),
    hook: ['차가운 음료수 캔을 <em>따뜻한 물</em>에 담갔어요. 두 물의 온도는 어떻게 될까요?', '1분마다 온도를 재 봐요.'],
    first: { q: '온도가 다른 두 물체가 <em>닿으면</em>?', opts: ['차가운 것이 더 차가워져요', '따뜻한 쪽에서 차가운 쪽으로 열이 옮겨 가요', '두 온도는 그대로예요'] },
    trials: {
      head: '온도계와 <em>그래프</em>로 확인해요.',
      cases: [
        { k: 'can', btn: '🥫 8번 재기', q: '캔 속 <em>차가운 물</em>의 온도는?', picks: ['점점 높아져요', '점점 낮아져요', '그대로예요'], whys: ['따뜻한 물에 둘러싸여서', '차가운 게 더 세서'], go: '⏱️ 재기', ms: 6500, play: p => contact('can', p), name: '7분 동안', what: '차가운 물 15.0→30.2℃', note: '따뜻한 물 45.0→32.6℃' },
        { k: 'long', btn: '⏳ 더 오래 두기', q: '<em>훨씬 오래</em> 두면 두 온도는?', picks: ['비슷해져요', '서로 뒤바뀌어요', '계속 벌어져요'], whys: ['둘의 차이가 점점 줄어서', '계속 옮겨 갈 것 같아서'], go: '⏩ 기다리기', ms: 6500, play: p => contact('long', p), name: '오래 두기', what: '두 온도가 비슷해져요', note: '31℃쯤에서 만나요 (예시)' },
        { k: 'fish', btn: '🐟 얼음과 생선', q: '얼음 위에 생선을 두면 <em>열</em>은 어디서 어디로?', picks: ['생선에서 얼음으로', '얼음에서 생선으로'], whys: ['생선이 온도가 더 높아서', '차가운 기운이 올라가서'], go: '❄️ 올려놓기', play: fish, name: '얼음 위 생선', what: '생선 → 얼음', note: '그래서 생선이 차가워져요' },
      ],
      after: '온도가 다른 두 물체가 접촉하면, 열은 온도가 높은 물체에서 낮은 물체로 이동해요. 그래서 높은 쪽은 온도가 내려가고 낮은 쪽은 올라가요. 물이 옮겨 간 것이 아니라 열이 이동한 거예요.',
    },
    concept: {
      cards: ['열은 온도가 <em>높은 곳 → 낮은 곳</em>으로 이동해요.', '차가운 물은 온도가 <em>오르고</em>, 따뜻한 물은 <em>내려가요</em>.', '오래 두면 두 온도가 <em>비슷해져요</em>.', '“차가움이 옮겨 간다”가 아니라 <em>열</em>이 이동해요.'],
      art: [() => fish(1), () => contact('can', 1), () => contact('long', 1), () => list('열의 방향', ['따뜻한 코코아 컵 → 손', '생선 → 얼음', '따뜻한 물 → 차가운 캔'])],
    },
    myth: { say: ['“얼음의 차가움이', '생선으로 들어가.”'], q: '과학에서는 이렇게 말할까요?', right: false, hint: '열은 온도가 어느 쪽에서 어느 쪽으로 갔나요?', why: '맞아요! <em>열이 생선에서 얼음으로</em> 이동한다고 말해요.' },
    prac: [
      { q: '따뜻한 코코아가 든 컵을 손으로 잡으면 열은?', opts: ['컵에서 손으로', '손에서 컵으로', '움직이지 않아요'], hint: '온도가 높은 쪽은?', why: '맞아요! <em>높은 곳 → 낮은 곳</em>.' },
      { q: '캔의 차가운 물과 비커의 따뜻한 물 실험에서 <em>옳은</em> 것은?', opts: ['따뜻한 물에서 차가운 물로 열이 이동해요', '차가운 물의 온도는 점점 낮아져요', '따뜻한 물의 온도는 점점 높아져요'], hint: '빨간 선과 파란 선을 떠올려요.', why: '맞아요! 그래서 두 선이 <em>가까워졌어요</em>.', art: s => contact('can', s ? 1 : 0) },
      { q: '갓 삶은 달걀을 찬물에 담그면?', opts: ['달걀은 식고 물은 조금 따뜻해져요', '달걀은 더 뜨거워져요', '물만 더 차가워져요'], hint: '열은 어디에서 어디로 갈까요?', why: '맞아요! 달걀에서 물로 <em>열이 이동</em>해요.' },
    ],
    explain: { q: '얼음찜질을 하면 왜 이마가 시원해지는지 <em>열</em>이라는 말을 넣어 말해 봐요.', wonders: ['아이스크림은 왜 녹을까?', '뜨거운 국은 왜 식을까?', '숟가락은 왜 뜨거워질까?'] },
    names: ['코코아 컵', '온도 변화', '삶은 달걀'],
    done: '열이 어디로 이동하는지 알아냈어요!',
    talk: ['뜨거운 국이 식는 동안 열이 어디로 갔을지 함께 이야기해 볼까?', '“냉장고에서 꺼낸 우유는 시간이 지나면 왜 미지근해질까?”'],
    limits: ['그래프의 온도는 예시 실험 값이에요. 실제로는 그릇과 공기로도 열이 빠져나가요.'],
  });

  /* ---------- s5223 고체에서 열 ---------- */
  const SHAPES = {
    long: { cells: Array.from({ length: 12 }, (_, i) => [i, 0]), src: [0, 0], x: 100, y: 180, c: 50, candle: 360, ch: 70 },
    square: { cells: Array.from({ length: 49 }, (_, i) => [i % 7, Math.floor(i / 7)]), src: [3, 3], x: 260, y: 70, c: 40, candle: 460, ch: 52 },
    u: { cells: [...Array.from({ length: 7 }, (_, i) => [0, i]), ...[1, 2, 3, 4].map(i => [i, 0]), ...Array.from({ length: 7 }, (_, i) => [5, i])], src: [0, 6], x: 265, y: 72, c: 45, candle: 488, ch: 46 },
  };
  Object.values(SHAPES).forEach(s => {
    const key = (a, b) => a + ',' + b, set = new Set(s.cells.map(([a, b]) => key(a, b))), d = { [key(...s.src)]: 0 }, q = [s.src];
    while (q.length) { const [a, b] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([i, j]) => { const k = key(a + i, b + j); if (set.has(k) && d[k] == null) { d[k] = d[key(a, b)] + 1; q.push([a + i, b + j]); } }); }
    s.d = d; s.max = Math.max(...Object.values(d));
  });
  function plate(k, p) {
    const s = SHAPES[k], reach = p <= 0 ? -1 : seg(p, .1, .9) * (s.max + 1.2), end = p >= .9;
    const col = dist => { const t = clamp((reach - dist) / 1.2); return mix('#2b4c3f', dist < 2 ? '#fa5252' : '#ffd43b', t); };
    const cells = s.cells.map(([a, b]) => `<rect x="${s.x + a * s.c}" y="${s.y + b * s.c}" width="${s.c + 1}" height="${s.c + 1}" fill="${col(s.d[a + ',' + b])}"/>`).join('');
    const edge = s.cells.map(([a, b]) => { const has_ = (i, j) => s.cells.some(c => c[0] === i && c[1] === j), x = s.x + a * s.c, y = s.y + b * s.c, c = s.c; return `${has_(a, b - 1) ? '' : `M${x} ${y}h${c}`}${has_(a, b + 1) ? '' : `M${x} ${y + c}h${c}`}${has_(a - 1, b) ? '' : `M${x} ${y}v${c}`}${has_(a + 1, b) ? '' : `M${x + c} ${y}v${c}`}`; }).join('');
    const hx = s.x + s.src[0] * s.c + s.c / 2, hy = s.y + s.src[1] * s.c + s.c / 2;
    const mark = `<circle cx="${hx}" cy="${hy}" r="17" fill="none" stroke="#fff" stroke-width="6"/><circle cx="${hx}" cy="${hy}" r="17" fill="none" stroke="#c92a2a" stroke-width="3"/>`;
    const nm = { long: '긴 구리판 · 한쪽 끝 가열', square: '네모 구리판 · 가운데 가열', u: '말굽 모양 구리판 · 한쪽 끝 가열' }[k];
    return svg(`${bg()}${chip(400, 48, nm, 34)}${cells}<path d="${edge}" fill="none" stroke="#b5651d" stroke-width="7" ${RJ}/>${mark}${candle(hx, s.candle, s.ch, p > 0)}${end ? good({ long: '가까운 곳부터 차례로!', square: '가운데에서 사방으로!', u: '판을 따라 돌아서 갔어요' }[k], 28, 650, 450) : ''}`, `${nm}: 열 변색 붙임딱지 색 변화`);
  }
  room({
    id: 's5223',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}<g ${RJ}>${liquid(380, 390, 260, 110, '#f8f0fc')}<path d="M250 260 H510 L490 390 Q486 400 470 400 H290 Q274 400 270 390Z" fill="none" stroke="#868e96" stroke-width="9"/><path d="M470 330 L640 120" stroke="#adb5bd" stroke-width="24"/><ellipse cx="646" cy="114" rx="18" ry="24" fill="#ced4da" stroke="#868e96" stroke-width="5" transform="rotate(38 646 114)"/></g>${hand(690, 60, .55, -1, 40)}${chip(300, 120, '뜨거운 국 속 숟가락', 40)}`, '뜨거운 국에 담긴 숟가락 손잡이를 잡는 손'),
    hook: ['뜨거운 국에 숟가락을 담가 두었더니 <em>손잡이</em>까지 뜨거워졌어요. 어떻게 된 걸까요?', '열이 지나간 길을 색깔로 볼 수 있어요.'],
    first: { q: '<em>고체</em>에서 열은 어떻게 이동할까?', opts: ['가열한 곳부터 물체를 따라 차례로', '한꺼번에 모든 곳이 똑같이', '떨어져 있어도 가까운 곳으로 건너뛰어'] },
    trials: {
      head: '온도가 오르면 색이 변하는 <em>붙임딱지</em>를 구리판에 붙였어요.',
      cases: [
        { k: 'long', btn: '➖ 긴 판', q: '긴 판의 <em>왼쪽 끝</em>을 가열하면?', picks: ['왼쪽부터 차례로 변해요', '오른쪽 끝부터 변해요', '한꺼번에 변해요'], whys: ['가까운 곳부터 뜨거워지니까', '멀리 먼저 갈 것 같아서'], go: '🔥 가열', ms: 5500, play: p => plate('long', p), name: '긴 판', what: '가까운 곳부터', note: '판을 따라 이동' },
        { k: 'square', btn: '⬛ 네모 판', q: '네모 판의 <em>가운데</em>를 가열하면?', picks: ['가운데에서 사방으로 퍼져요', '한쪽으로만 가요', '테두리부터 변해요'], whys: ['어느 쪽이든 이어져 있어서', '모서리가 잘 뜨거워져서'], go: '🔥 가열', ms: 5000, play: p => plate('square', p), name: '네모 판', what: '사방으로', note: '가운데에서 바깥으로' },
        { k: 'u', btn: '∩ 말굽 모양 판', q: '말굽 모양 판의 <em>왼쪽 아래 끝</em>을 가열하면 오른쪽 아래 끝은?', picks: ['판을 돌아서 가장 늦게 변해요', '바로 옆이라서 곧 변해요'], whys: ['사이가 끊겨 있어서', '거리가 가까워서'], go: '🔥 가열', ms: 7000, play: p => plate('u', p), name: '말굽 모양 판', what: '판을 돌아서 가장 늦게', note: '끊긴 곳은 못 건너요' },
      ],
      after: '고체에서는 열이 온도가 높은 곳에서 낮은 곳으로 물체를 따라 이동해요. 이런 방식을 전도라고 해요. 끊겨 있는 곳으로는 물체를 따라 건너갈 수 없어요.',
    },
    concept: {
      cards: ['고체에서 열이 물체를 따라 이동하는 것이 <em>전도</em>예요.', '<em>가열한 곳에서 먼 곳</em>으로 차례로 이동해요.', '<em>끊어진 곳</em>은 물체를 따라 건너가지 못해요.', '프라이팬, 다리미, 숟가락에서 전도를 볼 수 있어요.'],
      art: [() => plate('long', 1), () => plate('square', 1), () => plate('u', 1), () => list('생활 속 전도', ['프라이팬 → 달걀', '국 속 숟가락 → 손잡이', '빵틀 → 빵'])],
    },
    myth: { say: ['“가까이만 있으면 고체의', '열은 바로 건너가.”'], q: '말굽 모양 판에서 본 것과 같을까요?', right: false, hint: '오른쪽 아래 끝은 언제 색이 변했나요?', why: '맞아요! 전도는 <em>물체를 따라</em> 가요.' },
    prac: [
      { q: '고체에서 열이 물체를 따라 이동하는 것을 무엇이라고 하나요?', opts: ['전도', '증발', '용해'], hint: '새로 배운 낱말이에요.', why: '맞아요! <em>전도</em>예요.', art: s => plate('long', s ? 1 : 0) },
      { q: '긴 구리판의 한쪽 끝을 가열할 때 <em>가장 먼저</em> 색이 변하는 곳은?', opts: ['가열하는 끝', '가운데', '반대쪽 끝'], hint: '열은 어디에서 출발하나요?', why: '맞아요! <em>가열한 곳</em>부터예요.', art: s => plate('long', s ? 1 : 0) },
      { q: '구리판 가운데에 <em>구멍</em>을 뚫고 둘레를 가열하면, 구멍 속(빈 곳)은?', opts: ['판이 없어서 색이 변할 것도 없고 판을 따라 돌아가요', '구멍을 먼저 건너가요', '구멍이 가장 뜨거워져요'], hint: '전도는 무엇을 따라 가나요?', why: '맞아요! 열은 <em>이어진 판</em>을 따라 돌아가요.', art: s => plate('u', s ? 1 : 0) },
    ],
    explain: { q: '숟가락 손잡이가 뜨거워진 까닭을 <em>어디에서 어디로</em> 말해 봐요.', wonders: ['나무 숟가락은 왜 덜 뜨거울까?', '냄비 손잡이는 왜 플라스틱일까?', '유리도 전도가 될까?'] },
    names: ['전도', '먼저 변하는 곳', '끊긴 곳'],
    done: '고체에서 열이 가는 길을 알아냈어요!',
    talk: ['냄비와 손잡이를 보며 무엇으로 만들었는지, 왜 그런지 이야기해 볼까?', '“긴 금속 젓가락 끝을 데우면 손은 언제 뜨거워질까?”'],
    limits: ['공기를 통해서도 열이 조금 전해지지만 여기서는 판을 따라 가는 열만 보여 줘요.', '뜨거운 것은 어른과 함께 다뤄요.'],
  });

  /* ---------- s5224 액체와 기체 ---------- */
  function ink(p) {
    const end = p >= .9, heat = seg(p, .15, .95);
    const dots = Array.from({ length: 90 }, (_, i) => { const ph = p <= .15 ? 0 : heat * 1.6 - rnd(i, 1); if (ph <= 0) return `<circle cx="${f(268 + rnd(i, 50))}" cy="${f(362 + rnd(i + 90, 20))}" r="6" fill="#5f3dc4"/>`; const t = ph % 1; let x, y; if (t < .25) { x = 285 + rnd(i, 26) - 13; y = lerp(372, 200, t / .25); } else if (t < .5) { x = lerp(285, 500, (t - .25) / .25); y = 196 + rnd(i + 5, 22); } else if (t < .75) { x = 500 + rnd(i, 24) - 12; y = lerp(206, 368, (t - .5) / .25); } else { x = lerp(500, 285, (t - .75) / .25); y = 362 + rnd(i + 7, 20); } return `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#5f3dc4" opacity=".85"/>`; }).join('');
    return svg(`${bg()}${liquid(400, 390, 300, 220, '#d0ebff', .8)}${dots}${glass(400, 390, 300, 260)}${candle(285, 480, 56, p > .1)}<path d="M236 396 H564" stroke="#495057" stroke-width="10" ${RJ}/><path d="M250 400 L230 490 M550 400 L570 490" stroke="#495057" stroke-width="10" ${RJ}/>${end ? `${arrow(220, 350, 220, 200)}${arrow(580, 200, 580, 350, '#1971c2')}${chip(130, 280, '올라가요', 32, '#c92a2a')}${chip(680, 280, '내려와요', 32, '#1864ab')}` : ''}${chip(400, 70, '잉크를 넣은 물 (아래 왼쪽 가열)', 34)}`, '잉크가 든 물을 가열할 때 잉크의 이동');
  }
  function jars(warmBottom, p) {
    const end = p >= .9, m = warmBottom ? ease(seg(p, .2, .85)) : ease(seg(p, .2, .85)) * .06;
    const bot = warmBottom ? '#ff8787' : '#74c0fc', top = warmBottom ? '#74c0fc' : '#ff8787', purple = '#b197fc';
    const jar = (y, col) => `<path d="M320 ${y} h160 v150 q0 14 -14 14 h-132 q-14 0 -14 -14Z" fill="${col}"/>`;
    const blobs = warmBottom && p > .2 && !end ? Array.from({ length: 12 }, (_, i) => { const u = seg(p, .2, .85), up = i % 2 === 0; const y = up ? lerp(330, 120 + rnd(i, 80), u) : lerp(150, 320 + rnd(i, 80), u); return `<circle cx="${f(340 + rnd(i + 11, 120) + Math.sin(u * 9 + i) * 10)}" cy="${f(y)}" r="${f(10 + rnd(i + 2, 8))}" fill="${up ? '#ff8787' : '#74c0fc'}"/>`; }).join('') : '';
    const frame = `<g fill="none" ${RJ}><path d="M320 74 h160 v150 q0 14 -14 14 h-132 q-14 0 -14 -14Z M320 248 h160 v150 q0 14 -14 14 h-132 q-14 0 -14 -14Z" stroke="#4a8cb8" stroke-width="7"/></g>`;
    return svg(`${bg()}${desk(430)}${jar(74, mix(top, purple, m))}${jar(246, mix(bot, purple, m))}${blobs}${frame}${p < .12 ? `<path d="M296 242 H504" stroke="#adb5bd" stroke-width="10" ${RJ}/>` : p < .2 ? `<path d="M${f(296 + seg(p, .12, .2) * 260)} 242 h208" stroke="#adb5bd" stroke-width="10" ${RJ}/>` : ''}${chip(170, 160, warmBottom ? '위: 차가운 물' : '위: 따뜻한 물', 32)}${chip(170, 340, warmBottom ? '아래: 따뜻한 물' : '아래: 차가운 물', 32)}${end ? good(warmBottom ? '서로 자리를 바꾸며 섞였어요' : '층이 거의 그대로예요', 32) : ''}`, warmBottom ? '따뜻한 물 위에 차가운 물 병 올리기' : '차가운 물 위에 따뜻한 물 병 올리기');
  }
  function box(p) {
    const end = p >= .9, st = (d) => mix('#2b4c3f', '#ffd43b', seg(p, d, d + .22));
    return svg(`${bg()}${desk(440)}<g ${RJ}><path d="M270 90 H530 V440 H270Z" fill="#e7f5ff" fill-opacity=".5" stroke="#74a9d0" stroke-width="7"/><ellipse cx="400" cy="106" rx="70" ry="13" fill="${st(.25)}" stroke="#212529" stroke-width="3"/><rect x="284" y="140" width="20" height="240" fill="${st(.62)}" stroke="#212529" stroke-width="3"/><rect x="496" y="140" width="20" height="240" fill="${st(.62)}" stroke="#212529" stroke-width="3"/></g>${candle(400, 440, 60, p > .05)}${p > .12 && !end ? [0, 1, 2, 3, 4].map(i => { const u = (p * 3 + i / 5) % 1; return `<path d="M${f(390 + Math.sin(u * 8 + i) * 16)} ${f(lerp(320, 140, u))} q10 -12 0 -24" fill="none" stroke="#ff8787" stroke-width="7" ${RJ} opacity=".8"/>`; }).join('') : ''}${chip(400, 50, '촛불을 덮은 아크릴 통', 36)}${chip(150, 110, '윗면 딱지', 30)}<path d="M214 104 H322" stroke="#495057" stroke-width="3"/>${chip(150, 270, '옆면 딱지', 30)}<path d="M214 262 H282" stroke="#495057" stroke-width="3"/>${end ? good('윗면이 가장 먼저 변했어요', 32) : ''}`, '아크릴 통 안 붙임딱지의 색 변화');
  }
  room({
    id: 's5224',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 440 q200 -40 400 0 t400 0 V500 H0Z" fill="#94d82d"/><g ${RJ}><path d="M400 50 C530 50 560 170 500 250 L440 310 H360 L300 250 C240 170 270 50 400 50Z" fill="#ff922b" stroke="#d9480f" stroke-width="6"/><path d="M400 52 C360 120 360 230 380 308 M400 52 C440 120 440 230 420 308" fill="none" stroke="#ffe8cc" stroke-width="9"/><path d="M366 312 L378 372 M434 312 L422 372" stroke="#495057" stroke-width="5"/><rect x="368" y="372" width="64" height="48" rx="8" fill="#a9825c" stroke="#6b4a2e" stroke-width="5"/></g>${flame(400, 362, .9)}${chip(160, 120, '열기구', 44)}`, '불을 피워 떠오르는 열기구'),
    hook: ['<em>열기구</em>는 안의 공기를 데우면 떠올라요. 데워진 공기와 물은 어떻게 움직일까요?', '잉크와 색깔 붙임딱지로 확인해요.'],
    first: { q: '액체와 기체를 <em>아래에서</em> 데우면?', opts: ['고체처럼 가까운 곳으로만 열이 전해져요', '데워진 부분이 위로 올라가며 열을 옮겨요', '데워진 부분이 아래에 남아요'] },
    trials: {
      head: '<em>물</em>과 <em>공기</em>를 데워 봐요.', cols: 'c2',
      cases: [
        { k: 'ink', btn: '🧪 잉크 넣은 물', q: '바닥의 잉크 아래를 가열하면 잉크는?', picks: ['위로 올라갔다가 내려와요', '바닥에서 옆으로만 가요', '그대로 있어요'], whys: ['데워진 물이 올라가니까', '무거워서 못 올라가서'], go: '🔥 가열', ms: 7500, play: ink, name: '잉크 넣은 물', what: '위로 올라갔다 내려와요', note: '물이 돌며 섞여요' },
        { k: 'wb', btn: '🫙 따뜻한 물이 아래', q: '<em>따뜻한 물</em> 병 위에 <em>차가운 물</em> 병을 올리고 막은 것을 빼면?', picks: ['위아래 물이 섞여요', '층이 그대로예요'], whys: ['따뜻한 물이 올라가려 해서', '병 속이라 못 움직여서'], go: '✋ 막 빼기', ms: 6000, play: p => jars(true, p), name: '따뜻한 물이 아래', what: '섞여요', note: '자리를 바꿔요' },
        { k: 'cb', btn: '🫙 차가운 물이 아래', q: '거꾸로 <em>차가운 물이 아래</em>면?', picks: ['층이 거의 그대로예요', '똑같이 섞여요'], whys: ['따뜻한 물이 이미 위에 있어서', '막을 빼면 섞이니까'], go: '✋ 막 빼기', ms: 5000, play: p => jars(false, p), name: '차가운 물이 아래', what: '층이 거의 그대로', note: '올라갈 것이 이미 위에' },
        { k: 'box', btn: '🕯️ 아크릴 통 속 공기', q: '촛불을 덮으면 <em>어느 딱지</em>가 먼저 변할까?', picks: ['윗면', '촛불에 가까운 옆면'], whys: ['데워진 공기가 위로 가서', '불에 가까워서'], go: '🕯️ 덮기', ms: 6000, play: box, name: '통 속 공기', what: '윗면이 먼저', note: '뜨거운 공기가 위로' },
      ],
      after: '액체와 기체에서는 온도가 높아진 물질이 위로 올라가고, 위에 있던 온도가 낮은 물질이 아래로 밀려 내려와요. 이렇게 물질이 돌면서 열이 이동하는 방식을 대류라고 해요.',
    },
    concept: {
      cards: ['온도가 높아진 물질은 <em>위로</em>, 낮은 물질은 <em>아래로</em>.', '물질이 <em>직접 움직이며</em> 열을 옮기는 것이 <em>대류</em>예요.', '<em>액체와 기체</em>에서 일어나요.', '난방기는 아래쪽, 에어컨은 위쪽에 두면 고루 잘 퍼져요.'],
      art: [() => jars(true, .55), () => ink(1), () => box(1), () => list('생활 속 대류', ['주전자 물: 아래만 데워도 전체가', '난로 위 공기가 올라가요', '에어컨 찬 공기는 내려와요'])],
    },
    myth: { say: ['“주전자 아래만 데우면', '윗물은 계속 차가워.”'], q: '친구의 말은 맞을까요?', right: false, hint: '잉크는 어디까지 올라갔나요?', why: '맞아요! <em>대류</em>로 물 전체가 따뜻해져요.' },
    prac: [
      { q: '물을 가열할 때 <em>온도가 높아진 물</em>은?', opts: ['위로 올라가요', '아래에 가라앉아요', '제자리에 있어요'], hint: '촛불 위의 잉크를 떠올려요.', why: '맞아요! 위의 찬물은 <em>아래로</em> 밀려 내려와요.', art: s => ink(s ? 1 : 0) },
      { q: '<em>대류</em>가 일어나는 것끼리 짝 지은 것은?', opts: ['액체와 기체', '고체와 액체만', '고체만'], hint: '스스로 흘러 움직일 수 있는 것은?', why: '맞아요! 흐를 수 있는 <em>액체와 기체</em>예요.' },
      { q: '난로를 방의 <em>아래쪽</em>에 두는 까닭은?', opts: ['데워진 공기가 올라가며 방에 퍼지게', '공기가 아래에만 머물게', '난로를 시원하게 하려고'], hint: '뜨거운 공기는 어디로 가나요?', why: '맞아요! <em>대류</em>로 방 전체가 따뜻해져요.', art: s => box(s ? 1 : 0) },
    ],
    explain: { q: '주전자 바닥만 데워도 물 전체가 따뜻해지는 까닭을 말해 봐요.', wonders: ['바람도 대류일까?', '목욕물 위쪽은 왜 더 따뜻할까?', '우주선 안에서도 대류가 될까?'] },
    names: ['데워진 물', '대류가 일어나는 곳', '난로의 자리'],
    done: '대류를 알아냈어요!',
    talk: ['목욕물의 위와 아래 온도가 다른지 (뜨겁지 않은 물로) 함께 느껴 볼까?', '“에어컨은 왜 위에 달까?”'],
    limits: ['실제 물의 흐름은 더 복잡해요. 점들은 흐름의 큰 방향만 나타내요.', '촛불 실험은 어른과 함께 해요.'],
  });

  /* ---------- s5225 빛에 의한 열 ---------- */
  const lamp = (x, y, on) => `<g ${RJ}><path d="M${x - 50} ${y} Q${x} ${y - 70} ${x + 50} ${y}Z" fill="#495057" stroke="#212529" stroke-width="6"/><circle cx="${x}" cy="${y + 8}" r="22" fill="${on ? '#ffe066' : '#f1f3f5'}" stroke="#868e96" stroke-width="4"/><path d="M${x} ${y - 36} V0" stroke="#495057" stroke-width="10"/></g>`;
  const rays = (x, y1, y2) => [-60, -20, 20, 60].map(dx => `<path d="M${x + dx * .3} ${y1} L${x + dx} ${y2}" stroke="#fab005" stroke-width="7" stroke-dasharray="18 14" ${RJ}/>`).join('');
  const sticker = (x, y, t) => `<ellipse cx="${x}" cy="${y}" rx="100" ry="30" fill="${mix('#2b4c3f', '#ffd43b', t)}" stroke="#212529" stroke-width="5"/>`;
  function lit(k, p) {
    const on = p > .08, end = p >= .9, t = k === 'lamp' ? seg(p, .2, .85) : 0;
    const paper = k === 'paper' ? `<path d="M140 ${f(lerp(120, 270, ease(seg(p, 0, .15))))} h240 l-20 26 h-240Z" fill="#f8f9fa" stroke="#868e96" stroke-width="6" ${RJ}/>` : '';
    return svg(`${bg()}${desk(410)}${lamp(240, 130, on)}${on ? rays(240, 170, k === 'paper' ? 268 : 390) : ''}${sticker(240, 415, t)}${sticker(590, 415, 0)}${paper}${chip(240, 482, k === 'paper' ? '빛을 가린 딱지' : '빛을 비춘 딱지', 32)}${chip(590, 482, '빛 없는 딱지', 32)}${k === 'paper' ? chip(590, 250, '종이로 가리기', 36) : ''}${end ? chip(590, 160, k === 'lamp' ? '비춘 것만 변했어요' : '둘 다 그대로예요', 36, '#047857') : ''}`, k === 'lamp' ? '전등 빛을 한쪽 붙임딱지에만 비추기' : '종이로 전등 빛 가리기');
  }
  function sun(p) {
    const end = p >= .9, v = seg(p, .15, .85);
    const card = (x) => `<path d="M${x - 100} 420 h200 l24 34 h-248Z" fill="#343a40" stroke="#000" stroke-width="4" ${RJ}/>`;
    return svg(`${bg('#fff9db')}${desk(405)}<circle cx="110" cy="90" r="48" fill="#ffd43b" stroke="#f08c00" stroke-width="6"/>${rays(230, 120, 400)}<g ${RJ}><path d="M490 260 Q590 150 690 260Z" fill="#4dabf7" stroke="#1864ab" stroke-width="6"/><path d="M590 260 V400" stroke="#495057" stroke-width="9"/></g><path d="M470 410 h240 l20 50 h-280Z" fill="#000" opacity=".22"/>${card(230)}${card(590)}${chip(230, 250, p > 0 ? `${f(lerp(21, 45.3, v)).toFixed(1)}℃` : '- -', 46, '#c92a2a')}${chip(590, 340, p > 0 ? '21.2℃' : '- -', 46, '#1864ab')}${chip(230, 488, '양달', 34)}${chip(590, 488, '응달', 34)}`, '양달과 응달의 검은 종이 온도');
  }
  const WAYS = [['숟가락 손잡이', '전도'], ['주전자 속 물', '대류'], ['햇볕 쬐기', '복사']];
  room({
    id: 's5225',
    hookArt: () => svg(`${bg('#e7f5ff')}<circle cx="120" cy="100" r="56" fill="#ffd43b" stroke="#f08c00" stroke-width="7"/><path d="M0 420 q200 -40 400 0 t400 0 V500 H0Z" fill="#94d82d"/><g ${RJ}><path d="M430 190 Q560 60 690 190Z" fill="#f06595" stroke="#a61e4d" stroke-width="7"/><path d="M560 190 V330" stroke="#495057" stroke-width="10"/></g><g ${RJ}><circle cx="520" cy="300" r="34" fill="#f5c7a1" stroke="#a86b4c" stroke-width="4"/><path d="M486 300 q-2 -40 34 -40 q38 0 34 42 q-16 -26 -68 -2z" fill="#5c3a1e"/><path d="M508 302 h4 M532 302 h4" stroke="#212529" stroke-width="6"/><path d="M508 316 q12 10 24 0" fill="none" stroke="#a86b4c" stroke-width="4"/><path d="M488 344 q32 -16 66 0 l8 66 h-82Z" fill="#4dabf7" stroke="#1864ab" stroke-width="5"/><path d="M552 352 q22 -8 16 -40 q-2 -12 -10 -2" fill="#f5c7a1" stroke="#a86b4c" stroke-width="5"/><path d="M500 410 L494 462 M544 410 L552 462" stroke="#495057" stroke-width="18"/></g>${chip(260, 250, '햇볕이 뜨거운 날', 40)}`, '뜨거운 햇볕 아래 양산을 쓴 아이'),
    hook: ['해와 우리 사이는 거의 <em>텅 빈 우주</em>예요. 햇볕의 열은 어떻게 올까요?', '전등과 햇빛으로 알아봐요.'],
    first: { q: '빛으로도 <em>열</em>이 이동할까?', opts: ['물체나 공기를 타고서만 와요', '빛에 의해 직접 올 수 있어요', '빛은 밝게만 하고 열은 없어요'] },
    trials: {
      head: '빛을 <em>비춘 곳</em>과 <em>가린 곳</em>을 견주어요.',
      cases: [
        { k: 'lamp', btn: '💡 전등 비추기', q: '한쪽 딱지에만 전등을 비추면?', picks: ['비춘 딱지만 색이 변해요', '둘 다 변해요', '둘 다 그대로예요'], whys: ['빛이 닿은 곳이 데워져서', '방이 다 따뜻해져서'], go: '💡 켜기', ms: 5000, play: p => lit('lamp', p), name: '전등', what: '비춘 딱지만 변해요', note: '빛으로 열이 이동' },
        { k: 'paper', btn: '📄 종이로 가리기', q: '빛과 딱지 사이를 <em>종이</em>로 가리면?', picks: ['색이 변하지 않아요', '그래도 똑같이 변해요'], whys: ['빛이 막혀서', '전등이 뜨거워서'], go: '📄 가리기', ms: 5000, play: p => lit('paper', p), name: '종이 가리개', what: '색이 안 변해요', note: '빛에 의한 열을 막아요' },
        { k: 'sun', btn: '☀️ 양달과 응달', q: '검은 종이를 두면 <em>어디</em>가 더 따뜻할까?', picks: ['양달', '응달', '똑같아요'], whys: ['햇빛을 바로 받아서', '그늘에 열이 모여서'], go: '🌡️ 재기', ms: 5000, play: sun, name: '양달·응달', what: '양달 45.3℃, 응달 21.2℃', note: '양달이 훨씬 높아요' },
      ],
      after: '빛에 의해 열이 직접 이동하는 방식을 복사라고 해요. 물질의 도움 없이도 이동할 수 있어서 햇볕이 우주를 지나 우리에게 와요.',
    },
    concept: {
      cards: ['<em>복사</em>: 물질의 도움 없이 빛에 의해 열이 직접 이동.', '<em>전도</em>: 고체에서 물체를 따라 이동.', '<em>대류</em>: 액체·기체가 직접 움직이며 이동.', '<em>양산</em>과 그늘은 복사로 오는 열을 가려 줘요.'],
      art: [() => lit('lamp', 1), () => list('전도', WAYS.filter(w => w[1] === '전도').map(w => w[0]).concat('빵틀에서 빵으로')), () => list('대류', ['주전자 속 물', '난방기를 튼 방의 공기']), () => sun(1)],
    },
    myth: { say: ['“공기가 없으면 열은', '절대로 못 와.”'], q: '햇볕을 생각해 봐요. 맞는 말일까요?', right: false, hint: '해와 지구 사이에는 거의 아무것도 없어요.', why: '맞아요! <em>복사</em>는 물질이 없어도 돼요.' },
    prac: [
      { q: '<em>햇볕을 쬘 때</em> 열이 이동하는 방식은?', opts: ['복사', '전도', '대류'], hint: '손에 닿는 물체가 없어요.', why: '맞아요! <em>복사</em>예요.', art: s => sun(s ? 1 : 0) },
      { q: '떡국에 담가 둔 <em>숟가락</em>이 뜨거워지는 방식은?', opts: ['전도', '복사', '대류'], hint: '고체를 따라 가요.', why: '맞아요! <em>전도</em>예요.' },
      { q: '전기 주전자 속 <em>물</em> 전체가 뜨거워지는 방식은?', opts: ['대류', '전도', '복사'], hint: '물이 직접 움직여요.', why: '맞아요! <em>대류</em>예요.' },
    ],
    names: ['햇볕', '숟가락', '주전자'],
    explain: { q: '<em>전도, 대류, 복사</em> 중 두 가지를 골라 어떻게 다른지 말해 봐요.', wonders: ['검은 옷은 왜 더 뜨거울까?', '난로 앞에 서면 왜 앞만 뜨거울까?', '보온병은 어떻게 막을까?'] },
    done: '열이 이동하는 세 가지 방법을 알아냈어요!',
    talk: ['집 안에서 전도·대류·복사를 하나씩 찾아 볼까?', '“양산을 쓰면 왜 덜 더울까?”'],
    limits: ['생활에서는 세 가지가 함께 일어날 때가 많아요. 가장 큰 방식을 골라 말해요.', '전등과 햇빛은 똑바로 보지 않아요.'],
  });

  /* ---------- s5226 단열 ---------- */
  function cup(k, p) {
    const T = { none: 10.2, gap: 7.3, full: 5.9 }[k], end = p >= .88, v = seg(p, .15, .85), now = lerp(5.1, T, v);
    const wrap = k === 'none' ? '' : `<g ${RJ}>${Array.from({ length: 46 }, (_, i) => { const side = i % 2 ? 1 : -1, x = 250 + side * (88 + rnd(i, 34)), y = 240 + rnd(i + 30, 180); return k === 'gap' && side > 0 && y < 340 ? '' : `<circle cx="${f(x)}" cy="${f(y)}" r="20" fill="#fff" stroke="#adb5bd" stroke-width="4"/>`; }).join('')}<path d="M118 200 V440 H382 V${k === 'gap' ? 350 : 200}" fill="none" stroke="#b08968" stroke-width="14"/>${k === 'full' ? '<path d="M110 196 H390" stroke="#b08968" stroke-width="18"/>' : ''}</g>`;
    const heat = p > .12 && !end ? [260, 320, 380].map((y, i) => `${k === 'full' ? '' : arrow(k === 'gap' ? 440 : 40, y, k === 'gap' ? 366 : 118, y, '#fa5252', 9)}${k === 'none' ? arrow(460, y, 382, y, '#fa5252', 9) : ''}`).join('') : '';
    const nm = { none: '아무것도 안 감싼 컵', gap: '빈틈이 있게 감싼 컵', full: '빈틈없이 감싼 컵' }[k];
    return svg(`${bg()}${desk(445)}${wrap}${liquid(250, 430, 150, 170, '#a5d8ff')}${glass(250, 430, 150, 215)}${heat}${thermo(610, 400, 280, clamp(now / 25))}${chip(610, 80, p > 0 ? `${now.toFixed(1)}℃` : '5.1℃', 48, '#1864ab')}${chip(250, 80, nm, 34)}${chip(250, 135, p <= 0 ? '처음' : '15분 동안', 30)}${end ? good(k === 'full' ? '조금만 올랐어요' : k === 'gap' ? '빈틈으로 열이 들어왔어요' : '많이 올랐어요', 32, 400, 486) : ''}`, `${nm}의 차가운 물 온도`);
  }
  room({
    id: 's5226',
    hookArt: () => svg(`${bg('#fff4e6')}${desk(420)}<g ${RJ}><path d="M230 200 H570 L540 420 H260Z" fill="#4dabf7" stroke="#1864ab" stroke-width="8"/><path d="M220 170 H580 V204 H220Z" fill="#e7f5ff" stroke="#1864ab" stroke-width="8"/><path d="M310 170 Q400 90 490 170" fill="none" stroke="#1864ab" stroke-width="14"/></g><circle cx="680" cy="90" r="50" fill="#ffd43b" stroke="#f08c00" stroke-width="6"/>${chip(400, 320, '아이스박스', 48)}`, '햇볕 아래의 아이스박스'),
    hook: ['더운 날 <em>아이스박스</em> 안의 음료수는 왜 오래 시원할까요?', '차가운 물을 담은 컵을 여러 가지로 감싸 봐요.'],
    first: { q: '차가운 물을 <em>오래 차갑게</em> 두려면?', opts: ['열이 들어오는 것을 줄여요', '차가움이 만들어지게 해요', '얇은 금속으로만 감싸요'] },
    trials: {
      head: '처음 <em>5.1℃</em>인 물, 15분 뒤에는?',
      cases: [
        { k: 'none', btn: '🥛 안 감싸기', q: '아무것도 안 감싸면?', picks: ['온도가 많이 올라요', '그대로예요', '더 내려가요'], whys: ['주위가 더 따뜻해서', '컵이 차가워서'], go: '⏱️ 15분', ms: 5000, play: p => cup('none', p), name: '안 감싼 컵', what: '10.2℃', note: '가장 많이 올랐어요' },
        { k: 'gap', btn: '🕳️ 빈틈 있게', q: '솜으로 감쌌는데 <em>빈틈</em>이 있으면?', picks: ['빈틈으로 열이 들어와요', '빈틈이 있어도 똑같이 막아요'], whys: ['뚫린 곳이 있어서', '솜이 있으니까'], go: '⏱️ 15분', ms: 5000, play: p => cup('gap', p), name: '빈틈 있는 컵', what: '7.3℃', note: '덜 올랐지만 아쉬워요' },
        { k: 'full', btn: '📦 빈틈없이', q: '솜과 골판지로 <em>빈틈없이</em> 감싸고 뚜껑까지 덮으면?', picks: ['온도가 가장 조금 올라요', '전혀 안 변해요', '가장 많이 올라요'], whys: ['열이 들어오기 어려워서', '완전히 막으면 안 변하니까'], go: '⏱️ 15분', ms: 5000, play: p => cup('full', p), name: '빈틈없는 컵', what: '5.9℃', note: '그래도 조금은 올라요' },
      ],
      after: '두 물체 사이에서 열의 이동을 줄이는 것을 단열이라고 해요. 단열이 잘되는 재료로 빈틈없이 감싸면 온도를 더 오래 유지할 수 있어요.',
    },
    concept: {
      cards: ['<em>단열</em>: 두 물체 사이에서 열의 이동을 줄이는 것.', '바깥의 더운 열이 <em>안으로</em> 들어오는 것을 줄여요.', '안의 따뜻한 열이 <em>밖으로</em> 나가는 것도 줄여요.', '뽁뽁이, 스타이로폼, 이중창, 주방 장갑, 방한복.'],
      art: [() => cup('full', 1), () => cup('none', 1), () => list('따뜻하게 지키기', ['방한복: 몸의 열이 덜 나가요', '배달 가방: 음식이 덜 식어요', '벽 속 단열재: 실내 온도 유지']), () => list('생활 속 단열', ['아이스박스, 컵 싸개', '이중창, 창문의 뽁뽁이', '주방 장갑, 냄비 받침'])],
    },
    myth: { say: ['“단열을 잘하면 열이', '하나도 안 움직여.”'], q: '빈틈없이 감싼 컵을 떠올려요. 맞을까요?', right: false, hint: '5.1℃가 몇 도가 되었나요?', why: '맞아요! 단열은 열의 이동을 <em>줄이는</em> 것이에요.' },
    prac: [
      { q: '<em>단열</em>의 뜻은?', opts: ['열의 이동을 줄이는 것', '열을 새로 만드는 것', '열을 빠르게 옮기는 것'], hint: '끊을 단, 열 열이에요.', why: '맞아요! 이동을 <em>줄여요</em>.' },
      { q: '뜨거운 그릇을 잡을 때 <em>주방 장갑</em>을 끼는 까닭은?', opts: ['손으로 가는 열을 줄이려고', '그릇을 더 뜨겁게 하려고', '그릇의 열을 손으로 모으려고'], hint: '장갑이 무엇을 줄일까요?', why: '맞아요! <em>손을 보호</em>해요.' },
      { q: '15분 뒤 온도가 <em>가장 조금</em> 변한 컵은?', opts: ['빈틈없이 감싼 컵', '빈틈 있게 감싼 컵', '안 감싼 컵'], hint: '5.9℃를 떠올려요.', why: '맞아요! <em>빈틈없이</em>가 중요해요.', art: s => cup('full', s ? 1 : 0) },
    ],
    names: ['단열의 뜻', '주방 장갑', '가장 잘 막은 컵'],
    explain: { q: '내가 <em>보온 장치</em>를 만든다면 무엇으로 어떻게 감쌀지 까닭과 함께 말해 봐요.', wonders: ['패딩은 왜 두꺼울까?', '이중창 사이의 공기는 무슨 일을 할까?', '에어로젤은 무엇일까?'] },
    done: '단열을 알아냈어요!',
    talk: ['아이스박스나 보온병을 함께 살펴보고 어디가 열을 막는지 찾아 볼까?', '“겨울에 문을 닫으면 왜 덜 추울까?”'],
    limits: ['온도는 예시 값이에요. 재료와 주위 온도에 따라 달라져요.'],
  });
})();
