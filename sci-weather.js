/* =========================================================
   과학 탑 5학년 2학기 「날씨와 우리 생활」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-2 지도서(2022 개정) 3단원을 보고 맞춤. 글·그림은 새로 만듦.
   s5231 기상 요소 (2~3) · s5232 규칙성 (4) · s5233 날씨와 생활 (5) · s5234 이슬·안개·구름 (6~7) · s5235 고기압·저기압 (8) · s5236 바람 (9)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, liquid, glass, flame, thermo } = window.SKIT;

  const sun = (x, y, r = 46) => `<g ${RJ}><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${x} ${y - r - 14} v-18" stroke="#f08c00" stroke-width="7" transform="rotate(${i * 45} ${x} ${y})"/>`).join('')}</g>`;
  const cloud = (x, y, s = 1, col = '#fff', edge = '#868e96') => `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" d="M-80 30 C-112 28 -110 -16 -76 -16 C-76 -52 -24 -64 -6 -36 C10 -72 78 -58 74 -14 C112 -18 114 30 80 30Z" fill="${col}" stroke="${edge}" stroke-width="5" ${RJ}/>`;
  const rain = (x, y, w, h, n, p) => Array.from({ length: n }, (_, i) => { const yy = y + ((rnd(i + 5, h) + p * 400) % h); return `<path d="M${f(x + rnd(i, w))} ${f(yy)} l-6 18" stroke="#339af0" stroke-width="5" ${RJ}/>`; }).join('');
  const ground = (y = 420, col = '#94d82d') => `<path d="M0 ${y} q200 -30 400 0 t400 0 V500 H0Z" fill="${col}"/>`;
  const tree = (x, y, sway = 0) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-10 0 C-6 -40 -8 -70 0 -110 C8 -70 6 -40 12 0Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="4"/><path transform="rotate(${f(sway)} 0 -100)" d="M-60 -110 C-90 -150 -40 -200 0 -180 C40 -214 100 -160 64 -118 C86 -84 20 -74 0 -96 C-30 -70 -88 -80 -60 -110Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5"/></g>`;

  /* ---------- s5231 기상 요소 ---------- */
  const hygro = (x, y, t, h) => `<g ${RJ}><rect x="${x - 120}" y="${y - 100}" width="240" height="200" rx="28" fill="#fff" stroke="#495057" stroke-width="7"/><rect x="${x - 96}" y="${y - 76}" width="192" height="152" rx="14" fill="#e6fcf5"/><text x="${x}" y="${y - 10}" font-size="54" text-anchor="middle" fill="#087f5b">${t}</text><text x="${x}" y="${y + 56}" font-size="40" text-anchor="middle" fill="#1864ab">${h}</text></g>`;
  function element(k, p) {
    const end = p >= .85, v = ease(seg(p, .15, .75));
    let body = '', title = '', res = '';
    if (k === 'temp') { title = '그늘에서 온습도계'; body = `${tree(140, 420)}${hygro(450, 260, p > 0 ? (end ? '15℃' : '…') : '- -', '습도 - -')}`; res = '공기의 따뜻하고 차가운 정도'; }
    else if (k === 'humid') { title = '온습도계의 아래 숫자'; body = `${tree(140, 420)}${hygro(450, 260, '15℃', p > 0 ? (end ? '습도 80%' : '습도 …') : '습도 - -')}`; res = '공기 중에 수증기가 든 정도'; }
    else if (k === 'wind') { const w = p > 0 ? Math.sin(p * 30) * 6 + 8 : 0; title = '깃발과 나뭇잎'; body = `${tree(170, 420, -w)}<g ${RJ}><path d="M520 420 V150" stroke="#495057" stroke-width="10"/><path d="M518 156 ${p > 0 ? `q-50 ${f(10 + Math.sin(p * 40) * 10)} -120 4 v64 q70 ${f(6 - Math.sin(p * 40) * 10)} 120 -4Z` : 'q-18 40 -12 100 h12Z'}" fill="#ff6b6b" stroke="#c92a2a" stroke-width="5"/></g>${p > .15 ? `${arrow(720, 130, 600, 130, '#4dabf7', 10)}${chip(660, 100, '동쪽에서', 30, '#1864ab')}` : ''}`; res = '공기의 이동 (방향과 빠르기)'; }
    else if (k === 'cloud') { title = '하늘을 덮은 정도'; body = `${sun(640, 130)}${p > 0 ? cloud(lerp(-100, 200, v), 160, 1.1) + cloud(lerp(900, 430, v), 140, 1.3) + cloud(lerp(-200, 330, v), 240, .9) : ''}`; res = '구름이 하늘을 덮고 있는 정도'; }
    else { title = '비를 받는 통'; const h = v * 90; body = `${cloud(400, 160, 1.1, '#adb5bd', '#495057')}${p > .05 && p < .85 ? rain(345, 200, 110, 150, 24, p) : ''}${liquid(400, 420, 110, h, '#74c0fc')}${glass(400, 420, 110, 190)}${Array.from({ length: 8 }, (_, i) => `<path d="M455 ${400 - i * 20} h${i % 2 ? -12 : -22}" stroke="#495057" stroke-width="3"/>`).join('')}${end ? chip(580, 340, '0.4mm', 44, '#1864ab') : ''}`; res = '땅에 떨어진 비나 눈의 양'; }
    return svg(`${bg()}${ground(420)}${body}${chip(400, 56, title, 36)}${end ? good(res, 34) : ''}`, title);
  }
  room({
    id: 's5231',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(400)}${tree(130, 400, 10)}${cloud(560, 120, 1.3)}${sun(420, 100, 40)}<g ${RJ}><rect x="360" y="250" width="240" height="140" rx="16" fill="#343a40" stroke="#212529" stroke-width="6"/><rect x="380" y="270" width="200" height="100" rx="8" fill="#d0ebff"/><path d="M430 390 L400 420 M530 390 L560 420" stroke="#212529" stroke-width="9"/></g>${chip(480, 332, '“오늘 날씨는…”', 30)}`, '일기 예보를 전하는 화면'),
    hook: ['“오늘 날씨 어때?”에 <em>좋아</em>라고만 하면 옷을 고를 수 있을까요?', '날씨를 자세히 나타내는 방법을 알아봐요.'],
    first: { q: '날씨를 <em>정확하게</em> 전하려면?', opts: ['기분을 말하면 돼요', '기온, 바람처럼 나누어 나타내요', '하늘 색만 말하면 돼요'] },
    trials: {
      head: '우리 동네 날씨를 <em>다섯 가지</em>로 살펴요.', cols: 'c2',
      cases: [
        { k: 'temp', btn: '🌡️ 기온', q: '<em>기온</em>은 무엇을 나타낼까요?', picks: ['공기의 따뜻하고 차가운 정도', '비가 온 양'], whys: ['온도와 비슷한 말이라서', '숫자라서'], go: '🔎 재기', play: p => element('temp', p), name: '기온', what: '15℃', note: '공기의 온도' },
        { k: 'humid', btn: '💧 습도', q: '<em>습도</em>가 높다는 것은?', picks: ['공기 중에 수증기가 많아요', '바람이 세요'], whys: ['습하다는 말이 생각나서', '눅눅하면 바람이 불어서'], go: '🔎 재기', play: p => element('humid', p), name: '습도', what: '80%', note: '수증기가 든 정도' },
        { k: 'wind', btn: '🚩 바람', q: '<em>바람</em>은 무엇이 움직이는 것일까요?', picks: ['공기', '햇빛'], whys: ['깃발을 밀어서', '밝으면 움직여서'], go: '🚩 관찰', play: p => element('wind', p), name: '바람', what: '동쪽에서 불어와요', note: '방향과 빠르기를 말해요' },
        { k: 'cloud', btn: '☁️ 구름의 양', q: '<em>구름의 양</em>은 어떻게 정할까요?', picks: ['하늘을 덮은 정도', '구름의 무게'], whys: ['눈으로 볼 수 있어서', '무거우면 비가 오니까'], go: '👀 관찰', play: p => element('cloud', p), name: '구름의 양', what: '하늘을 덮은 정도', note: '맑음·흐림을 알 수 있어요' },
        { k: 'rain', btn: '🌧️ 강수량', q: '<em>강수량</em>은 무엇의 양일까요?', picks: ['땅에 떨어진 비나 눈', '공기 속 수증기'], whys: ['통에 받아 잴 수 있어서', '물이니까'], go: '🌧️ 받기', ms: 5000, play: p => element('rain', p), name: '강수량', what: '0.4mm', note: '비·눈의 양' },
      ],
      after: '날씨는 기온, 바람, 습도, 구름의 양, 강수량 같은 기상 요소로 나타낼 수 있어요. 나누어 말하면 누구에게나 정확하게 전할 수 있어요.',
    },
    concept: {
      cards: ['<em>기온</em>: 공기의 따뜻하고 차가운 정도', '<em>바람</em>: 공기의 이동, <em>습도</em>: 수증기가 든 정도', '<em>구름의 양</em>: 하늘을 덮은 정도', '<em>강수량</em>: 땅에 떨어진 비나 눈의 양'],
      art: [() => element('temp', 1), () => element('wind', 1), () => element('cloud', 1), () => element('rain', 1)],
    },
    myth: { say: ['“습도는 공기가 얼마나', '따뜻한지를 말해.”'], q: '친구의 말은 맞을까요?', right: false, hint: '온습도계의 두 숫자를 떠올려요.', why: '맞아요! 따뜻한 정도는 <em>기온</em>, 습도는 <em>수증기</em>예요.' },
    prac: [
      { q: '다음 중 <em>강수량</em>의 뜻은?', opts: ['땅에 떨어진 비나 눈의 양', '하늘을 덮은 구름의 정도', '공기의 빠르기'], hint: '통에 받았던 것을 떠올려요.', why: '맞아요! <em>비·눈</em>의 양이에요.', art: s => element('rain', s ? 1 : 0) },
      { q: '“오늘 <em>기온은 15℃</em>, 동쪽에서 약한 바람” 에서 알 수 <em>없는</em> 것은?', opts: ['비가 얼마나 왔는지', '공기의 온도', '바람이 불어오는 쪽'], hint: '말에 없는 기상 요소를 찾아요.', why: '맞아요! <em>강수량</em>은 말하지 않았어요.' },
      { q: '빨래가 잘 <em>마르지 않는</em> 날과 관계 깊은 것은?', opts: ['습도가 높아요', '습도가 낮아요', '구름이 전혀 없어요'], hint: '공기 중에 수증기가 많으면?', why: '맞아요! <em>수증기가 많으면</em> 덜 말라요.', art: s => element('humid', s ? 1 : 0) },
    ],
    names: ['강수량', '알 수 없는 것', '빨래와 습도'],
    explain: { q: '오늘 우리 동네 날씨를 <em>기상 요소 세 가지</em>로 말해 봐요.', wonders: ['기상청은 어떻게 잴까?', '풍속은 무엇일까?', '눈은 어떻게 잴까?'] },
    done: '날씨를 자세히 말하는 법을 알았어요!',
    talk: ['아침에 일기 예보를 함께 보며 기상 요소를 찾아 볼까?', '“옷을 고를 때 어떤 요소가 가장 중요할까? 왜?”'],
    limits: ['화면의 값은 예시예요. 실제 관측은 정해진 높이와 장소에서 해요.'],
  });

  /* ---------- s5232 규칙성 ---------- */
  const TEMP = [13, 12, 11, 10, 14, 17, 20, 22, 21, 19, 17, 15], HUM = [76, 82, 86, 90, 74, 60, 52, 46, 50, 58, 66, 72];
  const HRS = ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23'];
  function chart(k, p) {
    const temp = k === 'temp', D = temp ? TEMP : HUM, days = 3, n = Math.round(seg(p, .1, .85) * D.length * days), end = p >= .9;
    const X = i => 90 + i * (650 / (D.length * days - 1)), Y = v => temp ? 400 - (v - 8) * 16 : 400 - (v - 35) * 4.2;
    const pts = []; for (let i = 0; i < n; i++) pts.push(`${f(X(i))} ${f(Y(D[i % D.length] + (i >= 12 ? (i >= 24 ? -1 : 1) : 0)))}`);
    const peak = temp ? 7 : 3;
    const marks = end ? [0, 1, 2].map(d => `<circle cx="${f(X(d * 12 + peak))}" cy="${f(Y(D[peak] + (d === 1 ? 1 : d === 2 ? -1 : 0)))}" r="14" fill="none" stroke="#c92a2a" stroke-width="7"/>`).join('') : '';
    return svg(`${bg()}<path d="M80 110 V400 H750" fill="none" stroke="#495057" stroke-width="5" ${RJ}/>${[0, 1, 2].map(d => `<rect x="${f(X(d * 12) - 8)}" y="120" width="${f(X(11) - X(0) + 16)}" height="275" fill="${d % 2 ? '#e7f5ff' : '#fff9db'}" opacity=".7"/>${[3, 7, 11].map(i => `<text x="${f(X(d * 12 + i))}" y="430" font-size="24" text-anchor="middle" fill="#495057">${HRS[i]}시</text>`).join('')}${chip(X(d * 12 + 5.5), 468, (d + 1) + '일째', 28)}`).join('')}${pts.length > 1 ? `<path d="M${pts.join(' L')}" fill="none" stroke="${temp ? '#e8590c' : '#1971c2'}" stroke-width="7" ${RJ}/>` : ''}${marks}${chip(400, 56, temp ? '3일 동안의 기온 (℃)' : '3일 동안의 습도 (%)', 36)}${end ? good(temp ? '날마다 15시쯤 가장 높아요 (○)' : '날마다 7시쯤 가장 높아요 (○)', 28, 400, 108) : ''}`, temp ? '3일 동안 시간별 기온 그래프' : '3일 동안 시간별 습도 그래프');
  }
  const thermoDay = p => {
    const T = [15, 17, 19, 20, 21, 22, 23, 22], q = seg(p, .1, .85), i = Math.round(q * 7), end = p >= .9;
    const rows = p > 0 ? T.slice(0, i + 1).map((t, k) => chip(k < 4 ? 450 : 640, 240 + (k % 4) * 48, `${9 + k}시 ${t}℃`, 34, end && t === 23 ? '#c92a2a' : '#343a40')).join('') : '';
    return svg(`${bg('#fff9db')}${sun(lerp(120, 660, q), lerp(135, 115, Math.sin(q * Math.PI)), 28)}${ground(430)}${thermo(230, 390, 210, (T[i] - 8) / 18)}${rows}${chip(400, 52, '그늘에서 1시간마다', 34)}${end ? good('오후 3시쯤이 가장 높아요', 32) : ''}`, '하루 동안 기온 재기');
  };
  room({
    id: 's5232',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}${sun(400, 140, 56)}${chip(400, 300, '하루 중 언제 가장 더울까?', 42)}`, '해가 떠 있는 하늘'),
    hook: ['하루 중 <em>가장 더운 때</em>는 언제일까요? 날마다 다를까요?', '여러 날의 자료를 겹쳐 보면 알 수 있어요.'],
    first: { q: '여러 날의 날씨 자료에는 <em>규칙</em>이 있을까?', opts: ['날마다 제멋대로예요', '비슷한 때에 높아지고 낮아져요', '기온은 하루 종일 같아요'] },
    trials: {
      head: '<em>3일</em> 동안의 자료를 그려 봐요.', cols: 'c3',
      cases: [
        { k: 'temp', btn: '🌡️ 기온', q: '하루 중 기온이 <em>가장 높은 때</em>는?', picks: ['오후 3시쯤', '아침 7시쯤', '밤 11시쯤'], whys: ['낮에 더웠던 기억이 나서', '해가 뜰 때가 뜨거워서'], go: '📈 그리기', ms: 6000, play: p => chart('temp', p), name: '기온', what: '15시쯤 가장 높아요', note: '아침 7시쯤 가장 낮아요' },
        { k: 'humid', btn: '💧 습도', q: '하루 중 <em>습도</em>가 가장 높은 때는?', picks: ['새벽·아침', '낮 3시'], whys: ['아침에 이슬이 있어서', '낮에 땀이 나서'], go: '📈 그리기', ms: 6000, play: p => chart('humid', p), name: '습도', what: '아침 7시쯤 가장 높아요', note: '기온과 반대로 움직여요' },
        { k: 'day', btn: '🕘 직접 재기', q: '9시부터 4시까지 재면 <em>가장 높은 때</em>는?', picks: ['오후 3시쯤', '낮 12시 정각', '오전 9시'], whys: ['땅이 데워지는 데 시간이 걸려서', '해가 가장 높아서'], go: '⏱️ 재기', ms: 6500, play: thermoDay, name: '직접 재기', what: '오후 3시쯤', note: '해가 가장 높은 때보다 늦어요' },
      ],
      after: '여러 날의 자료를 견주면 규칙성을 찾을 수 있어요. 맑은 날 기온은 오후 3시쯤 가장 높고 아침 7시쯤 가장 낮아요. 습도는 반대로 아침에 높고 낮에 낮아요.',
    },
    concept: {
      cards: ['여러 날 자료에서 <em>되풀이되는 모양</em>이 규칙성이에요.', '기온은 <em>오후</em>에 높고 아침에 낮아요.', '습도는 <em>아침</em>에 높고 낮에 낮아요.', '규칙성을 알면 <em>옷차림과 계획</em>을 미리 세울 수 있어요.'],
      art: [() => chart('temp', 1), () => thermoDay(1), () => chart('humid', 1), () => list('미리 준비해요', ['낮엔 덥고 아침엔 쌀쌀', '겉옷을 챙겨 나가요', '빨래는 낮에 말려요'])],
    },
    myth: { say: ['“하루만 재면', '규칙을 알 수 있어.”'], q: '친구의 말은 어떨까요?', right: false, hint: '왜 3일을 겹쳐 봤을까요?', why: '맞아요! <em>여러 날</em>을 견주어야 규칙인지 알 수 있어요.' },
    prac: [
      { q: '위 자료에서 하루 중 기온이 <em>가장 낮은 때</em>는?', opts: ['아침 7시쯤', '오후 3시쯤', '낮 12시쯤'], hint: '선이 가장 아래인 곳은?', why: '맞아요! <em>아침 7시</em>쯤이에요.', art: s => chart('temp', s ? 1 : 0) },
      { q: '기온 그래프에 대한 설명으로 <em>틀린</em> 것은?', opts: ['하루 동안 기온은 거의 같아요', '올라가는 때와 내려가는 때가 있어요', '날마다 비슷한 모양이 되풀이돼요'], hint: '선이 평평했나요?', why: '맞아요! 기온은 하루 동안 <em>변해요</em>.', art: () => chart('temp', 1) },
      { q: '이른 아침에 <em>이슬</em>이 잘 맺히는 것과 관계 깊은 규칙은?', opts: ['아침에 습도가 높아요', '아침에 기온이 가장 높아요', '낮에 습도가 가장 높아요'], hint: '습도 그래프를 떠올려요.', why: '맞아요! <em>습도</em>가 높고 기온이 낮아요.', art: s => chart('humid', s ? 1 : 0) },
    ],
    names: ['가장 낮은 때', '틀린 설명', '이슬과 습도'],
    explain: { q: '여러 날 자료에서 찾은 <em>규칙</em> 하나와 그 쓸모를 말해 봐요.', wonders: ['비 오는 날도 같을까?', '여름과 겨울은 다를까?', '기상청은 몇 년 자료를 쓸까?'] },
    done: '날씨 속 규칙을 찾았어요!',
    talk: ['아침·낮·저녁에 베란다 온도를 함께 적어 볼까?', '“왜 낮 12시보다 3시가 더 더울까?”'],
    limits: ['맑은 날의 보통 모습이에요. 흐리거나 비 오는 날은 다를 수 있어요.', '그래프는 예시 자료예요.'],
  });

  /* ---------- s5233 날씨와 생활 ---------- */
  const person = (x, y, top, extra = '') => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-16 66 C-20 100 -22 130 -24 160 h18 C-2 134 0 108 0 92 C2 108 4 134 8 160 h18 C22 130 20 100 16 66Z" fill="#495057" stroke="#212529" stroke-width="3"/><path d="M-30 -24 C-46 -10 -52 30 -54 52 q4 12 14 4 C-34 30 -30 16 -24 8 V70 Q0 80 24 70 V8 C30 16 34 30 40 56 q10 8 14 -4 C52 30 46 -10 30 -24 Q0 -38 -30 -24Z" fill="${top}" stroke="#1d3b57" stroke-width="4"/>${[1, -1].map(d => `<path transform="scale(${d} 1)" d="M41 53 C40 61 39 68 41 71 q3 3 5 -1 l1 -6 v10 q2.5 4 5 0 v-10 l1.5 8 q3 3 5 -1 l-1.5 -10 q3 5 6 2 C60 58 57 53 54 50Z" fill="#f5c7a1" stroke="#a86b4c" stroke-width="2.5"/><path transform="scale(${d} 1)" d="M7 156 h19 q14 4 14 12 q-2 5 -12 4 h-21Z" fill="#343a40" stroke="#212529" stroke-width="3"/>`).join('')}<circle cy="-62" r="32" fill="#f5c7a1" stroke="#a86b4c" stroke-width="4"/><path d="M-32 -66 q-2 -36 32 -36 q36 0 32 40 q-14 -26 -64 -4z" fill="#5c3a1e"/><path d="M-13 -60 h5 M8 -60 h5" stroke="#212529" stroke-width="6"/><path d="M-10 -46 q10 8 20 0" fill="none" stroke="#a86b4c" stroke-width="4"/>${extra}</g>`;
  const UMB = `<g><path d="M40 -90 V46" stroke="#495057" stroke-width="8"/><path d="M-60 -90 Q40 -210 140 -90Z" fill="#f06595" stroke="#a61e4d" stroke-width="6"/></g>`;
  const FAN = `<g transform="translate(58 40)"><path d="M0 0 v30" stroke="#495057" stroke-width="10"/><circle cy="-26" r="28" fill="#d0ebff" stroke="#1971c2" stroke-width="6"/><path d="M0 -26 l0 -20 M0 -26 l18 10 M0 -26 l-18 10" stroke="#1971c2" stroke-width="8"/></g>`;
  const HAT = `<path d="M-46 -82 q4 -44 46 -44 t46 44 q-46 -16 -92 0Z" fill="#fab005" stroke="#c77700" stroke-width="5"/><path d="M-22 -60 h18 M4 -60 h18 M-4 -60 h8" stroke="#212529" stroke-width="10"/>`;
  function life(k, p) {
    const end = p >= .85, v = ease(seg(p, .1, .6));
    const S_ = {
      rain: ['강수량', `${cloud(400, 90, 1.5, '#adb5bd', '#495057')}${p > 0 ? rain(150, 140, 500, 240, 50, p) : ''}`, person(400, 260, '#ffd43b', p > .3 ? UMB : ''), '우산, 비옷'],
      hot: ['기온', `${sun(130, 110, 56)}`, person(400, 260, '#ff8787', p > .3 ? FAN : ''), '얇은 옷, 선풍기'],
      wind: ['바람', `${p > 0 ? [150, 230, 320].map(y => `<path d="M${f(lerp(40, 160, v))} ${y} q60 -22 120 0 t120 0" fill="none" stroke="#74c0fc" stroke-width="9" ${RJ}/>`).join('') : ''}${tree(680, 420, p > 0 ? 14 : 0)}`, person(470, 260, p > .3 ? '#2b8a3e' : '#4dabf7', p > .3 ? '<path d="M-24 -30 q24 16 48 0" fill="none" stroke="#c92a2a" stroke-width="14"/>' : ''), '바람막이, 목도리'],
      sunny: ['구름의 양', `${sun(640, 110, 60)}`, person(400, 260, '#fff', p > .3 ? HAT : ''), '모자, 선글라스'],
    }[k];
    return svg(`${bg(k === 'rain' ? '#e9ecef' : '#e7f5ff')}${ground(420)}${S_[1]}${S_[2]}${end ? `${chip(160, 250, S_[0], 46, '#c2255c')}${good(S_[3], 36)}` : ''}`, `날씨와 생활: ${S_[0]}`);
  }
  room({
    id: 's5233',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}<g ${RJ}><path d="M230 120 H570 V420 H230Z" fill="#c9a27e" stroke="#8a5a33" stroke-width="8"/><path d="M400 120 V420" stroke="#8a5a33" stroke-width="6"/><circle cx="380" cy="270" r="9" fill="#5c3a1e"/><circle cx="420" cy="270" r="9" fill="#5c3a1e"/></g>${chip(400, 80, '오늘은 무엇을 입고 나갈까?', 38)}`, '닫힌 옷장'),
    hook: ['옷장 앞에서 무엇을 보고 <em>옷과 물건</em>을 고르나요?', '날씨에 따라 사람들의 모습이 어떻게 다른지 살펴봐요.'],
    first: { q: '날씨는 우리 생활에 <em>어떤 영향</em>을 줄까?', opts: ['별로 상관없어요', '옷, 물건, 하는 활동이 달라져요', '옷 색깔만 달라져요'] },
    trials: {
      head: '사진처럼 살펴보고 <em>어떤 기상 요소</em>와 관계 깊은지 골라요.',
      cases: [
        { k: 'rain', btn: '🌧️ 비 오는 거리', q: '<em>우산</em>을 쓰게 하는 요소는?', picks: ['강수량', '기온'], whys: ['비가 내려서', '추워서'], go: '👀 보기', play: p => life('rain', p), name: '비 오는 날', what: '강수량 → 우산', note: '야외 활동도 줄어요' },
        { k: 'hot', btn: '☀️ 무더운 날', q: '<em>휴대용 선풍기</em>를 들게 하는 요소는?', picks: ['기온', '강수량'], whys: ['더워서', '비가 올까 봐'], go: '👀 보기', play: p => life('hot', p), name: '더운 날', what: '기온 → 얇은 옷, 선풍기', note: '냉방 전기도 더 써요' },
        { k: 'wind', btn: '🍃 바람 센 날', q: '<em>바람막이</em>를 입게 하는 요소는?', picks: ['바람', '구름의 양'], whys: ['바람이 옷 속으로 들어와서', '하늘이 흐려서'], go: '👀 보기', play: p => life('wind', p), name: '바람 센 날', what: '바람 → 바람막이', note: '체감은 더 춥게 느껴져요' },
        { k: 'sunny', btn: '🕶️ 구름 없는 날', q: '<em>모자와 선글라스</em>와 관계 깊은 것은?', picks: ['구름의 양', '습도'], whys: ['구름이 없으면 햇빛이 세서', '눈이 건조해서'], go: '👀 보기', play: p => life('sunny', p), name: '맑은 날', what: '구름의 양 → 모자, 선글라스', note: '자외선 차단제도' },
      ],
      after: '날씨에 따라 사람들의 옷차림, 쓰는 생활용품, 활동하는 모습이 달라져요. 한 가지 모습에 여러 기상 요소가 함께 영향을 주기도 해요.',
    },
    concept: {
      cards: ['날씨는 <em>옷차림과 생활용품</em>을 바꿔요.', '<em>습도</em>가 높으면 제습기, 낮으면 가습기를 써요.', '날씨는 <em>건강과 일</em>에도 영향을 줘요.', '<em>날씨 안내판</em>을 만들면 모두가 준비할 수 있어요.'],
      art: [() => life('rain', 1), () => list('습도와 물건', ['습도 높음: 제습기, 제습제', '습도 낮음: 가습기', '건조하면 불조심']), () => list('날씨와 일', ['농부: 비와 기온', '어부: 바람과 파도', '가게: 무엇이 잘 팔릴까']), () => list('날씨 안내판', ['기온과 구름의 양', '바람, 습도, 강수량', '오늘과 내일을 나란히'])],
    },
    myth: { say: ['“날씨는 옷에만', '영향을 줘.”'], q: '친구의 말은 맞을까요?', right: false, hint: '우산, 제습기, 운동회를 떠올려요.', why: '맞아요! <em>건강, 일, 활동</em>에도 영향을 줘요.' },
    prac: [
      { q: '날씨의 영향에 대한 설명으로 <em>옳지 않은</em> 것은?', opts: ['기온이 높아지면 두꺼운 옷을 입어요', '날씨는 건강에 영향을 줘요', '날씨에 따라 쓰는 물건이 달라져요'], hint: '더운 날의 옷을 떠올려요.', why: '맞아요! 더우면 <em>얇은</em> 옷을 입어요.', art: s => life('hot', s ? 1 : 0) },
      { q: '<em>양궁</em> 대회를 하기에 알맞은 날은?', opts: ['비가 없고 바람이 약한 날', '바람이 매우 센 날', '비가 많이 오는 날'], hint: '화살에 무엇이 영향을 줄까요?', why: '맞아요! <em>바람과 비</em>가 적어야 해요.' },
      { q: '“<em>제습기</em>를 켰다” 와 관계 깊은 기상 요소는?', opts: ['습도', '구름의 양', '바람'], hint: '습기를 없애는 기계예요.', why: '맞아요! <em>습도</em>가 높았어요.' },
    ],
    names: ['틀린 설명', '양궁 날씨', '제습기'],
    explain: { q: '내일 소풍이라면 <em>어떤 기상 요소</em>를 확인하고 무엇을 챙길지 말해 봐요.', wonders: ['기상 컨설턴트는 무슨 일을 할까?', '동물도 날씨를 알까?', '미세 먼지도 날씨일까?'] },
    done: '날씨와 생활을 연결했어요!',
    talk: ['내일 일기 예보를 보고 챙길 것을 함께 정해 볼까?', '“아이스크림 가게 주인은 어떤 요소를 볼까?”'],
    limits: ['한 가지 모습이 여러 기상 요소와 관련될 수 있어요. 가장 관계 깊은 것을 골랐어요.'],
  });

  /* ---------- s5234 이슬·안개·구름 ---------- */
  const jar = (x, y, w, h, inner = '') => `${inner}${glass(x, y, w, h)}`;
  const drops = (cx, y0, y1, side, n, grow) => Array.from({ length: n }, (_, i) => { const r = (3 + rnd(i + 30, 6)) * grow; return r > .5 ? `<circle cx="${f(cx + side * rnd(i, 1) * 0 + (rnd(i, 2) - 1) * side)}" cy="${f(y0 + rnd(i + 8, y1 - y0))}" r="${f(r)}" fill="#a5d8ff" stroke="#1971c2" stroke-width="2"/>` : ''; }).join('');
  function dew(p) {
    const end = p >= .9, g = ease(seg(p, .2, .8));
    const cubes = [[350, 330], [420, 350], [390, 300], [450, 310], [340, 380], [410, 395], [465, 375]].map(([x, y], i) => `<rect x="${x - 26}" y="${y - 22}" width="52" height="44" rx="10" fill="#e7f5ff" stroke="#74c0fc" stroke-width="4" transform="rotate(${i * 17} ${x} ${y})"/>`).join('');
    const out = Array.from({ length: 60 }, (_, i) => { const left = i % 2, x = left ? 300 + rnd(i, 40) : 460 + rnd(i, 40), r = (3 + rnd(i + 20, 6)) * g; return r > .6 ? `<circle cx="${f(x)}" cy="${f(270 + rnd(i + 9, 150))}" r="${f(r)}" fill="#fff" stroke="#1971c2" stroke-width="2.5"/>` : ''; }).join('');
    return svg(`${bg()}${desk(440)}${p > 0 ? liquid(400, 440, 220, 170, '#a5d8ff') + cubes : ''}${glass(400, 440, 220, 220)}${out}${end ? `<path d="M302 300 v80 q0 20 12 20" fill="none" stroke="#1971c2" stroke-width="6" ${RJ}/>` : ''}${chip(400, 90, '얼음물을 담은 병', 36)}${chip(400, 140, '겉은 미리 마른 수건으로 닦았어요', 28)}${end ? good('겉면에 물방울이 맺혔어요', 32) : ''}`, '얼음물을 담은 병의 겉면');
  }
  function fog(p) {
    const end = p >= .9, g = ease(seg(p, .3, .85));
    return svg(`${bg('#495057')}${desk(440)}<rect x="296" y="220" width="208" height="214" fill="#fff" opacity="${f(g * .5)}"/>${p > .25 ? Array.from({ length: 70 }, (_, i) => `<circle cx="${f(310 + rnd(i, 180) + Math.sin(p * 12 + i) * 6)}" cy="${f(240 + rnd(i + 4, 170))}" r="${f(4 + rnd(i + 9, 8))}" fill="#fff" opacity="${f(g * .75)}"/>`).join('') : ''}${glass(400, 440, 220, 230)}${p > .1 ? `<g ${RJ}><rect x="300" y="${f(lerp(60, 172, ease(seg(p, .1, .3))))}" width="200" height="40" rx="14" fill="#a5d8ff" stroke="#1971c2" stroke-width="5"/></g>` : ''}${chip(400, 74, '따뜻한 물로 데운 뒤 비운 병', 34)}${chip(400, 122, '향 연기 조금, 위에 얼음 팩', 28)}${end ? good('병 안이 뿌옇게 흐려졌어요', 32) : ''}`, '얼음 팩을 올린 병 안');
  }
  function rise(p) {
    const end = p >= .9, up = ease(seg(p, .1, .65)), c = ease(seg(p, .55, .85));
    return svg(`${bg('#d0ebff')}${ground(430)}${sun(100, 90, 40)}${p > 0 && !end ? Array.from({ length: 10 }, (_, i) => { const y = lerp(400 - rnd(i, 30), 170, clamp(up * 1.3 - i * .03)); return arrow(250 + i * 34, y + 40, 250 + i * 34, y, '#74a9d0', 6); }).join('') : ''}${c > 0 ? `<g opacity="${f(c)}">${cloud(420, 225, lerp(.6, 1.6, c))}</g>` : ''}${chip(400, 60, '올라갈수록 차가워지는 하늘', 34)}${p > .2 && !end ? chip(620, 320, '수증기는 안 보여요', 30) : ''}${end ? good('높은 곳에서 물방울이 되어 구름', 30) : ''}`, '수증기가 하늘로 올라가 구름이 되는 모습');
  }
  room({
    id: 's5234',
    hookArt: () => svg(`${bg('#e9ecef')}${ground(420, '#8ce99a')}${tree(130, 420)}${tree(650, 430)}<g fill="#fff">${[[200, 330, 150], [400, 360, 200], [580, 320, 150]].map(([x, y, w]) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="34" opacity=".85"/>`).join('')}</g>${chip(400, 130, '아침에 본 뿌연 것은 무엇일까?', 38)}`, '뿌연 아침 들판'),
    hook: ['아침 풀잎의 <em>물방울</em>, 뿌연 <em>안개</em>, 하늘의 <em>구름</em>. 서로 다른 것일까요?', '병 속에서 만들어 보면 알 수 있어요.'],
    first: { q: '이슬, 안개, 구름은 <em>무엇으로</em> 만들어질까?', opts: ['각각 다른 것으로', '공기 중의 수증기가 변해서', '땅에서 물이 튀어 올라서'] },
    trials: {
      head: '병과 하늘에서 <em>차가워지면</em> 어떻게 되는지 봐요.', cols: 'c3',
      cases: [
        { k: 'dew', btn: '🧊 얼음물 병', q: '얼음물 병 <em>겉면</em>의 물방울은 어디서 왔을까?', picks: ['공기 중의 수증기', '병 안의 얼음물이 샜어요'], whys: ['병 밖에는 공기뿐이라서', '안에 물이 있어서'], go: '🧊 넣기', ms: 5500, play: dew, name: '얼음물 병 겉', what: '수증기가 물방울로', note: '이슬과 같은 방식' },
        { k: 'fog', btn: '🌫️ 병 속 안개', q: '데운 병 위에 <em>얼음 팩</em>을 올리면 병 안은?', picks: ['뿌옇게 흐려져요', '더 맑아져요'], whys: ['안의 수증기가 차가워져서', '열이 빠져서'], go: '🌫️ 올리기', ms: 5500, play: fog, name: '병 속', what: '뿌옇게 흐려져요', note: '작은 물방울이 떠 있어요' },
        { k: 'rise', btn: '☁️ 하늘로', q: '수증기가 <em>높이</em> 올라가 차가워지면?', picks: ['작은 물방울이 되어 구름이 돼요', '사라져 버려요'], whys: ['차가우면 물방울이 되니까', '안 보이니까'], go: '⬆️ 올리기', ms: 6000, play: rise, name: '하늘 높은 곳', what: '구름', note: '작은 물방울이 떠 있어요' },
      ],
      after: '공기 중의 수증기가 차가워져 물방울로 변하는 것을 응결이라고 해요. 이슬은 차가운 물체 표면에, 안개는 지표면 근처에, 구름은 하늘 높은 곳에 생겨요. 모두 수증기가 응결한 것이에요.',
    },
    concept: {
      cards: ['<em>응결</em>: 수증기가 차가워져 물방울이 되는 것.', '<em>이슬</em>: 차가운 물체 <em>표면</em>에 맺혀요.', '<em>안개</em>: <em>지표면 근처</em>에 떠 있어요.', '<em>구름</em>: <em>하늘 높은 곳</em>에 떠 있어요.'],
      art: [() => list('공통점과 차이점', ['공통: 수증기가 응결', '차이: 생기는 곳', '표면 · 땅 근처 · 높은 하늘']), () => dew(1), () => fog(1), () => rise(1)],
    },
    myth: { say: ['“구름은 수증기라서', '눈에 보이는 거야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '올라가는 수증기가 보였나요?', why: '맞아요! 수증기는 안 보이고, 구름은 <em>작은 물방울</em>이라 보여요.' },
    prac: [
      { q: '이슬·안개·구름의 <em>공통점</em>은?', opts: ['수증기가 응결해서 생겨요', '모두 땅 위에 맺혀요', '모두 높은 하늘에 있어요'], hint: '세 실험에서 공통으로 일어난 일은?', why: '맞아요! <em>응결</em>이에요.' },
      { q: '차가운 캔 겉면의 물방울과 가장 <em>비슷한</em> 것은?', opts: ['이슬', '구름', '비'], hint: '차가운 물체의 표면이에요.', why: '맞아요! <em>이슬</em>이에요.', art: s => dew(s ? 1 : 0) },
      { q: '맑은 날 <em>오후</em>에 이슬이나 안개를 보기 어려운 까닭은?', opts: ['기온이 높아 수증기가 잘 응결하지 않아서', '햇빛이 구름을 만들어서', '수증기가 하나도 없어서'], hint: '낮의 기온을 떠올려요.', why: '맞아요! 따뜻하면 <em>응결</em>이 잘 안 돼요.' },
    ],
    names: ['공통점', '캔의 물방울', '오후의 이슬'],
    explain: { q: '<em>이슬과 안개</em>가 어떻게 다른지, 어떻게 같은지 말해 봐요.', wonders: ['비는 어떻게 내릴까?', '눈은 어떻게 생길까?', '입김은 왜 하얗게 보일까?'] },
    done: '이슬·안개·구름의 비밀을 알았어요!',
    talk: ['얼음 컵 겉면을 함께 만져 보고 어디서 온 물인지 이야기해 볼까?', '“안경에 김이 서리는 것은 무엇과 닮았을까?”'],
    limits: ['높은 하늘의 구름에는 작은 얼음 알갱이도 있어요.', '병 실험은 모형이라 진짜 구름과 크기·과정이 달라요.'],
  });

  /* ---------- s5235 고기압과 저기압 ---------- */
  function press(k, p) {
    const hi = k === 'hi', v = ease(seg(p, .1, .7)), end = p >= .85;
    const air = Array.from({ length: hi ? 60 : 26 }, (_, i) => `<circle cx="${f(210 + rnd(i, 380) + Math.sin(p * 9 + i) * 6)}" cy="${f(210 + rnd(i + 17, 190))}" r="9" fill="#a5d8ff" stroke="#4a8cb8" stroke-width="3"/>`).join('');
    const sky = !p ? '' : hi ? `${sun(400, 110, 44)}` : `${cloud(lerp(-80, 260, v), 110, 1.3, '#ced4da', '#495057')}${cloud(lerp(880, 520, v), 120, 1.4, '#adb5bd', '#495057')}${p > .6 ? rain(220, 160, 360, 60, 14, p) : ''}`;
    return svg(`${bg(!hi && p > .5 ? '#dee2e6' : '#e7f5ff')}<path d="M200 200 H600 V410 H200Z" fill="#fff" fill-opacity=".55" stroke="#4a8cb8" stroke-width="5" stroke-dasharray="16 12"/>${air}${sky}${ground(420)}${chip(100, 300, hi ? '고기압' : '저기압', 44, hi ? '#c92a2a' : '#1864ab')}${chip(696, 290, '같은 넓이', 28)}${chip(696, 326, hi ? '공기 많음' : '공기 적음', 30)}${end ? good(hi ? '구름이 적고 맑은 날이 많아요' : '구름이 많고 흐리거나 비가 와요', 30) : ''}`, hi ? '주변보다 기압이 높은 곳' : '주변보다 기압이 낮은 곳');
  }
  const map = p => { const end = p >= .9, v = seg(p, .1, .8); const H = `<circle cx="220" cy="250" r="90" fill="none" stroke="#c92a2a" stroke-width="5" stroke-dasharray="12 10"/>${chip(220, 270, '고', 60, '#c92a2a')}`, L = `<circle cx="580" cy="250" r="90" fill="none" stroke="#1864ab" stroke-width="5" stroke-dasharray="12 10"/>${chip(580, 270, '저', 60, '#1864ab')}`; return svg(`${bg('#d0ebff')}<path d="M90 140 C200 80 330 130 400 110 C520 80 700 110 730 210 C760 320 640 420 500 390 C420 440 260 430 190 390 C80 370 50 220 90 140Z" fill="#d8f5a2" stroke="#74b816" stroke-width="5" ${RJ}/>${H}${L}${p > .3 ? sun(220, 110, 30) : ''}${p > .5 ? cloud(580, 120, .9 * v + .3, '#adb5bd', '#495057') : ''}${end ? good('고: 맑음   저: 흐림', 36) : ''}${chip(400, 50, '두 곳의 날씨를 견줘요', 34)}`, '고기압과 저기압이 있는 지도'); };
  room({
    id: 's5235',
    hookArt: () => svg(`${bg('#e7f5ff')}${ground(420)}<path d="M400 40 V420" stroke="#495057" stroke-width="6" stroke-dasharray="18 14"/>${sun(200, 130, 50)}${cloud(600, 130, 1.4, '#adb5bd', '#495057')}${rain(520, 180, 170, 180, 18, 0)}${chip(200, 360, '어떤 동네', 34)}${chip(600, 360, '다른 동네', 34)}`, '한쪽은 맑고 한쪽은 비 오는 두 동네'),
    hook: ['같은 시각인데 한 곳은 <em>맑고</em> 다른 곳은 <em>비</em>가 와요. 무엇이 다를까요?', '눈에 안 보이는 공기를 살펴봐요.'],
    first: { q: '공기도 <em>누르는 힘</em>이 있을까?', opts: ['공기는 가벼워서 힘이 없어요', '공기도 무게가 있어 눌러요', '바람 불 때만 힘이 생겨요'] },
    trials: {
      head: '공기가 <em>누르는 힘</em>(기압)이 주변보다 높은 곳과 낮은 곳이에요.', cols: 'c3',
      cases: [
        { k: 'hi', btn: '🔴 고기압', q: '주변보다 기압이 <em>높은</em> 곳의 날씨는?', picks: ['주로 맑아요', '주로 흐리고 비가 와요'], whys: ['구름이 잘 안 생길 것 같아서', '공기가 많으면 비가 와서'], go: '👀 보기', play: p => press('hi', p), name: '고기압', what: '주로 맑음', note: '습도 낮고 구름 적음' },
        { k: 'lo', btn: '🔵 저기압', q: '주변보다 기압이 <em>낮은</em> 곳의 날씨는?', picks: ['주로 흐리고 비가 와요', '주로 맑아요'], whys: ['구름이 잘 생길 것 같아서', '공기가 적으면 맑아서'], go: '👀 보기', play: p => press('lo', p), name: '저기압', what: '주로 흐림·비', note: '습도 높고 구름 많음' },
        { k: 'map', btn: '🗺️ 지도', q: '지도의 <em>‘저’</em> 쪽에 사는 친구는?', picks: ['우산을 챙기는 게 좋아요', '선글라스만 챙겨요'], whys: ['저기압은 흐리기 쉬워서', '낮은 곳은 더워서'], go: '🗺️ 보기', play: map, name: '지도', what: '저: 우산', note: '고: 맑음' },
      ],
      after: '공기의 무게 때문에 생기는 누르는 힘이 기압이에요. 주변보다 기압이 높은 곳을 고기압, 낮은 곳을 저기압이라고 해요. 고기압에서는 주로 맑고, 저기압에서는 주로 흐려요.',
    },
    concept: {
      cards: ['<em>기압</em>: 공기의 무게로 누르는 힘', '<em>고기압</em>: 주변보다 기압이 높은 곳, 주로 맑음', '<em>저기압</em>: 주변보다 기압이 낮은 곳, 주로 흐림', '높고 낮음은 <em>주변과 견준</em> 말이에요.'],
      art: [() => list('기압', ['공기에도 무게가 있어요', '그 무게로 누르는 힘', '상자 속 공기가 많을수록 커요']), () => press('hi', 1), () => press('lo', 1), () => map(1)],
    },
    myth: { say: ['“고기압은 날씨가', '더운 곳이라는 뜻이야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '무엇이 높다는 말이었나요?', why: '맞아요! <em>기압</em>(누르는 힘)이 높다는 뜻이에요.' },
    prac: [
      { q: '공기의 무게 때문에 생기는 누르는 힘은?', opts: ['기압', '기온', '습도'], hint: '누를 압(壓)이 들어가요.', why: '맞아요! <em>기압</em>이에요.' },
      { q: '<em>고기압</em>에서 주로 나타나는 날씨는?', opts: ['맑은 날씨', '비 오는 흐린 날씨', '눈보라'], hint: '구름의 양은 어땠나요?', why: '맞아요! <em>맑아요</em>.', art: s => press('hi', s ? 1 : 0) },
      { q: '<em>저기압</em>에 대한 설명으로 옳은 것은?', opts: ['구름이 많고 비가 자주 와요', '습도가 낮고 구름이 없어요', '항상 뜨거운 곳이에요'], hint: '파란 쪽 하늘을 떠올려요.', why: '맞아요! 주로 <em>흐려요</em>.', art: s => press('lo', s ? 1 : 0) },
    ],
    names: ['기압', '고기압 날씨', '저기압 설명'],
    explain: { q: '일기도에 <em>‘고’</em>가 우리 동네에 오면 날씨가 어떨지 말해 봐요.', wonders: ['태풍은 고기압일까?', '산 위의 기압은 어떨까?', '비행기에서 귀가 먹먹한 건?'] },
    done: '고기압과 저기압을 알았어요!',
    talk: ['일기 예보 지도에서 ‘고’와 ‘저’를 함께 찾아 볼까?', '“내일 우리 동네는 어느 쪽일까?”'],
    limits: ['상자 속 점은 공기가 많고 적음을 나타낸 그림이에요. 실제 공기 알갱이는 훨씬 작고 많아요.', '고기압·저기압의 날씨는 ‘주로’ 그렇다는 뜻이에요.'],
  });

  /* ---------- s5236 바람 ---------- */
  const lampW = (x, y, on) => `<g ${RJ}><path d="M${x - 40} ${y} Q${x} ${y - 56} ${x + 40} ${y}Z" fill="#495057" stroke="#212529" stroke-width="5"/><circle cx="${x}" cy="${y + 6}" r="17" fill="${on ? '#ffe066' : '#f1f3f5'}" stroke="#868e96" stroke-width="4"/></g>`;
  const trays = () => `<path d="M90 390 H330 L316 440 H104Z" fill="#74c0fc" stroke="#1864ab" stroke-width="6" ${RJ}/><path d="M470 390 H710 L696 440 H484Z" fill="#eccb7a" stroke="#a9813c" stroke-width="6" ${RJ}/>${chip(210, 482, '물', 34, '#1864ab')}${chip(590, 482, '모래', 34, '#8a6116')}`;
  function heat2(p) {
    const end = p >= .85, v = seg(p, .15, .8);
    return svg(`${bg()}${desk(442)}${lampW(210, 190, p > .05)}${lampW(590, 190, p > .05)}${p > .1 ? [210, 590].map(x => [-40, 0, 40].map(d => `<path d="M${x + d * .3} 230 L${x + d} 374" stroke="#fab005" stroke-width="6" stroke-dasharray="14 12" ${RJ}/>`).join('')).join('') : ''}${trays()}${chip(210, 100, p > 0 ? `${Math.round(lerp(25, 40, v))}℃` : '25℃', 48, '#1864ab')}${chip(590, 100, p > 0 ? `${Math.round(lerp(25, 80, v))}℃` : '25℃', 48, '#c92a2a')}${chip(400, 50, '같은 전등으로 5분', 34)}${end ? chip(400, 250, '모래가 더 뜨거워요', 36, '#047857') : ''}`, '물과 모래를 전등으로 데우기');
  }
  function smoke(night, p) {
    const end = p >= .85;
    const pts = t => { const x = night ? lerp(400, 190, clamp(t * 1.6)) : lerp(400, 610, clamp(t * 1.6)); const y = t < .62 ? lerp(350, 364, t / .62) : lerp(364, 190, (t - .62) / .38); return [x, y]; };
    const puffs = p > .15 ? Array.from({ length: 34 }, (_, i) => { const t = (seg(p, .15, 1) * 2 - rnd(i, 1)); if (t <= 0) return ''; const [x, y] = pts(t % 1); return `<circle cx="${f(x + rnd(i, 14) - 7)}" cy="${f(y + rnd(i + 5, 14) - 7)}" r="${f(6 + rnd(i + 9, 7))}" fill="#868e96" opacity=".65"/>`; }).join('') : '';
    const lT = night ? '물 (더 따뜻)' : '물 (덜 따뜻)', rT = night ? '모래 (빨리 식음)' : '모래 (더 따뜻)';
    return svg(`${bg(night ? '#495057' : '#eef7ff')}${desk(442)}<rect x="70" y="120" width="660" height="322" rx="14" fill="#fff" fill-opacity=".18" stroke="#4a8cb8" stroke-width="6"/>${trays()}<path d="M400 440 V358" stroke="#8a5a33" stroke-width="7" ${RJ}/><circle cx="400" cy="352" r="7" fill="#e8590c"/>${puffs}${chip(210, 170, lT, 30, '#1864ab')}${chip(590, 170, rT, 30, '#8a6116')}${chip(400, 80, night ? '식은 뒤 (밤)' : '데운 뒤 (낮)', 36)}${end ? `${arrow(night ? 500 : 300, 270, night ? 300 : 500, 270, '#047857', 13)}${chip(400, 240, '연기가 이동', 30, '#047857')}` : ''}`, night ? '식은 뒤 향 연기의 이동' : '데운 뒤 향 연기의 이동');
  }
  room({
    id: 's5236',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 320 q100 -24 200 0 t200 0 V500 H0Z" fill="#74c0fc"/><path d="M400 320 C500 300 650 310 800 290 V500 H360Z" fill="#eccb7a"/>${sun(690, 90, 46)}<g ${RJ}><path d="M520 400 C520 340 530 280 545 230" stroke="#6b4a2e" stroke-width="10" fill="none"/><path d="M545 232 q60 -30 130 4 q30 14 52 6 l-8 58 q-40 14 -80 -6 q-44 -18 -96 -6z" fill="#ff6b6b" stroke="#c92a2a" stroke-width="6"/></g>${chip(300, 120, '낮 바닷가, 손수건이 펄럭펄럭', 36)}`, '바닷가에서 날리는 손수건'),
    hook: ['낮 바닷가에서 손수건이 날아가요. 바람은 <em>어디에서</em> 불어올까요? 왜 불까요?', '물과 모래를 데워 확인해요.'],
    first: { q: '<em>바람</em>은 왜 불까?', opts: ['나무가 흔들어서', '기압이 다른 두 곳 사이로 공기가 움직여서', '지구가 숨을 쉬어서'] },
    trials: {
      head: '물과 모래를 데우고 <em>향 연기</em>를 따라가요.', cols: 'c3',
      cases: [
        { k: 'heat', btn: '💡 데우기', q: '같은 전등으로 데우면 <em>어느 쪽</em>이 더 뜨거워질까?', picks: ['모래', '물', '똑같아요'], whys: ['여름 모래사장이 뜨거워서', '같은 전등이라서'], go: '💡 켜기', ms: 5000, play: heat2, name: '5분 데우기', what: '물 40℃, 모래 80℃', note: '처음은 둘 다 25℃' },
        { k: 'day', btn: '🌞 낮 모형', q: '데운 두 그릇 사이 <em>향 연기</em>는 어느 쪽으로?', picks: ['물 → 모래', '모래 → 물'], whys: ['뜨거운 쪽 공기가 올라가서', '뜨거운 바람이 밀어서'], go: '🕯️ 향 피우기', ms: 6500, play: p => smoke(false, p), name: '낮', what: '물 → 모래', note: '물 쪽이 고기압' },
        { k: 'night', btn: '🌙 밤 모형', q: '모래가 더 <em>빨리 식으면</em> 연기는?', picks: ['모래 → 물', '물 → 모래'], whys: ['낮과 반대일 것 같아서', '늘 같은 쪽이라서'], go: '🕯️ 향 피우기', ms: 6500, play: p => smoke(true, p), name: '밤', what: '모래 → 물', note: '더 차가운 쪽이 고기압' },
      ],
      after: '온도가 낮은 쪽은 주변보다 기압이 높아지고, 높은 쪽은 낮아져요. 공기가 고기압에서 저기압으로 이동하는 것이 바람이에요. 그래서 낮 바닷가에서는 바다에서 육지로 바람이 불어요.',
    },
    concept: {
      cards: ['<em>바람</em>: 공기가 고기압에서 저기압으로 이동하는 것', '온도가 <em>낮은</em> 곳은 고기압, <em>높은</em> 곳은 저기압', '<em>낮</em> 바닷가: 바다 → 육지', '<em>밤</em> 바닷가: 육지 → 바다'],
      art: [() => list('바람', ['공기의 움직임', '고기압 → 저기압', '차이가 클수록 세게']), () => heat2(1), () => smoke(false, 1), () => smoke(true, 1)],
    },
    myth: { say: ['“바람은 저기압에서', '고기압으로 불어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '연기는 어느 쪽에서 어느 쪽으로 갔나요?', why: '맞아요! <em>고기압 → 저기압</em>이에요.' },
    prac: [
      { q: '손수건이 육지에서 <em>바다 쪽</em>으로 날아갔어요. 고기압인 곳은?', opts: ['육지', '바다', '둘 다'], hint: '바람은 어디에서 불어오나요?', why: '맞아요! 바람은 <em>고기압인 육지</em>에서 왔어요.', art: s => smoke(true, s ? 1 : 0) },
      { q: '낮에 모래와 물 중 <em>저기압</em>이 되는 쪽은?', opts: ['더 뜨거운 모래', '덜 뜨거운 물', '둘 다 아니에요'], hint: '온도가 높은 곳은?', why: '맞아요! <em>따뜻한 쪽</em>이 저기압이에요.', art: s => smoke(false, s ? 1 : 0) },
      { q: '모형실험에서 <em>향 연기의 움직임</em>은 무엇을 나타낼까?', opts: ['바람', '구름', '비'], hint: '연기를 옮긴 것은 공기예요.', why: '맞아요! <em>바람</em>이에요.' },
    ],
    names: ['손수건', '저기압인 쪽', '향 연기'],
    explain: { q: '낮 바닷가에서 바람이 <em>바다에서 육지로</em> 부는 까닭을 말해 봐요.', wonders: ['산에서도 낮밤 바람이 다를까?', '태풍은 왜 바람이 셀까?', '선풍기 바람도 같은 원리일까?'] },
    done: '바람이 부는 까닭을 알았어요!',
    talk: ['창문을 마주 열고 휴지로 바람 방향을 함께 볼까?', '“낮과 밤의 바닷바람은 왜 반대일까?”'],
    limits: ['실제 바람은 지형과 지구의 자전에도 영향을 받아요.', '향을 피우는 실험은 어른과 함께 환기하며 해요.'],
  });
})();
