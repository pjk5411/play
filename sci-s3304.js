/* =========================================================
   과학 탑 3학년 「바닷가의 여러 모습」(s3304) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과06-02] (2022 개정)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.earth) return;
  const { svg, chip, room, myth } = window.SROOM.earth;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const strip = s => s.replace(/<text [^>]*>[^<]*<\/text>/g, '');
  const NAME = { flat: '갯벌', sand: '모래사장', rock: '바위 해안' };
  const coast = (k, p, o = {}, name = true) => {
    const reveal = p >= 1;
    const body = strip(esCoastG(k, p * 3));
    return svg(`${body}${name && reveal ? chip(180, 24, NAME[k], 18) : ''}`, reveal && name ? NAME[k] : '바닷가 한 곳', o.cls || '');
  };
  /* 썰물로 넓게 드러나는 갯벌 */
  function ebb(p = 0, o = {}) {
    const k = clamp((p - .1) / .75), y = 118 + 62 * k;
    const ground = `<path d="M0 110 Q 90 104 180 116 T 360 112 V200 H0Z" fill="#9a8671" stroke="#6f5d4a" stroke-width="2"/>`;
    const water = `<path d="M0 ${f(y)} Q 45 ${f(y - 6)} 90 ${f(y)} T 180 ${f(y)} T 270 ${f(y)} T 360 ${f(y)} V200 H0Z" fill="#52b6ea" opacity=".93"/>`;
    const holes = p > .6 ? [[50, 130], [96, 150], [150, 124], [206, 144], [262, 132], [316, 154]].map(([x, yy]) => `<ellipse cx="${x}" cy="${yy}" rx="5" ry="2.4" fill="#6f5d4a"/>`).join('') : '';
    const crab = p >= 1 ? `<g transform="translate(200 164)" stroke="#8f2a1f" stroke-width="2" fill="#ef6c4d"><ellipse rx="16" ry="10"/><path d="M-12 -6 L -24 -14 M 12 -6 L 24 -14 M -14 2 L -26 6 M 14 2 L 26 6" fill="none"/><circle cx="-5" cy="-11" r="3"/><circle cx="5" cy="-11" r="3"/></g>` : '';
    return svg(`<rect width="360" height="200" fill="#cfeeff"/>${esCloud(80, 36, 1.1)}<circle cx="304" cy="34" r="16" fill="#ffd23f"/>${ground}${holes}${water}${crab}${chip(180, 24, '바닷물이 빠지면', 16)}${p >= 1 ? chip(96, 186, '넓은 진흙 땅이 드러나요', 13, '#4a3b2b') : ''}`, p >= 1 ? '바닷물이 빠지자 넓은 진흙 땅이 드러났어요' : '물이 찬 진흙 바닷가', o.cls || '');
  }
  /* 흙 알갱이 크게 보기 */
  function grain(kind, p = 0, o = {}) {
    const k = clamp((p - .1) / .7), r = kind === 'mud' ? 2.6 : 8;
    const dots = Array.from({ length: kind === 'mud' ? 260 : 46 }, (_, i) => { const u = (i * .618034) % 1, v = (i * .569840 + i * i * .0137) % 1, x = 180 + (u - .5) * 130, y = 108 + (v - .5) * 110; if ((x - 180) * (x - 180) + (y - 108) * (y - 108) > 58 * 58) return ''; return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${kind === 'mud' ? '#8a7560' : '#e8c67c'}" stroke="${kind === 'mud' ? '#6f5d4a' : '#b8914f'}" stroke-width="${kind === 'mud' ? .6 : 1.4}"/>`; }).join('');
    const name = kind === 'mud' ? '갯벌 흙' : '모래';
    const lens = `<circle cx="180" cy="108" r="60" fill="#fff" stroke="#374151" stroke-width="7"/><g>${k > .5 ? dots : ''}</g><path d="M224 152 L 262 190" stroke="#374151" stroke-width="11" stroke-linecap="round"/>`;
    const handful = k <= .5 ? `<ellipse cx="180" cy="108" rx="${f(40)}" ry="24" fill="${kind === 'mud' ? '#9a8671' : '#f3dca6'}"/>` : '';
    return svg(`<rect width="360" height="200" fill="#fff7ea"/>${lens}${handful}${chip(180, 26, `${name}를 돋보기로 보기`, 15)}${p >= 1 ? chip(60, 110, kind === 'mud' ? '아주 고운' : '알갱이가', 14) + chip(60, 130, kind === 'mud' ? '알갱이' : '더 커요', 14) : ''}`, p >= 1 ? (kind === 'mud' ? '갯벌 흙은 알갱이가 아주 고와요' : '모래는 알갱이가 더 커요') : name, o.cls || '');
  }
  const three = o => { const mk = (k, x) => `<svg x="${x}" y="30" width="116" height="140" viewBox="80 40 230 160" preserveAspectRatio="xMidYMid slice">${strip(esCoastG(k, 1))}</svg>`; return svg(`<rect width="360" height="200" fill="#eaf6ff"/>${mk('flat', 4)}${mk('sand', 122)}${mk('rock', 240)}`, '바닷가 세 곳', (o && o.cls) || ''); };

  // 파도에 깎인 절벽의 동굴과 동물 모양 바위
  const carved = () => svg(`<rect width="360" height="200" fill="#d9efff"/><path d="M0 34 C40 24 74 40 104 34 C130 40 142 62 140 92 L150 150 H0Z" fill="#a89684" stroke="#6f5d4a" stroke-width="3"/><path d="M0 34 C40 24 74 40 104 34 L112 46 C76 52 40 40 0 48Z" fill="#6da95a"/><path d="M48 150 C46 112 60 92 80 92 C102 92 112 116 110 150Z" fill="#4a3b30" stroke="#3a2e25" stroke-width="3"/><path d="M14 70 l30 8 M108 74 l24 10 M16 110 l20 4 M120 120 l18 6" stroke="#8a7765" stroke-width="3" stroke-linecap="round"/><path d="M228 152 C222 126 232 104 250 98 C250 84 252 70 264 62 L268 46 L278 62 C286 60 292 62 296 66 L306 52 L306 74 C314 86 310 100 298 104 C312 114 318 132 312 152Z" fill="#a89684" stroke="#6f5d4a" stroke-width="3" stroke-linejoin="round"/><path d="M246 112 l14 10 -4 14 M300 118 l-10 14 8 12 M262 92 q12 6 26 2 M236 136 l18 4" fill="none" stroke="#8a7765" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 146 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V200 H0Z" fill="#52b6ea"/><path d="M20 166 q14 -8 28 0 M190 174 q14 -8 28 0 M300 164 q14 -8 28 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`, '파도에 깎여 생긴 동굴과 동물 모양 바위');
  room({
    id: 's3304',
    review: '🔍 흙 알갱이 다시 보기',
    hookArt: () => three(),
    hook: '바닷가는 <em>어디나 똑같을까?</em> 사진 세 장이 조금씩 달라요. 무엇이 다를까?',
    sub: '바닷가를 하나씩 살펴봐요!',
    firstQ: '우리나라 바닷가의 모습은 어떨까요?',
    first: ['어디나 모래로 되어 똑같아요', '곳마다 모습이 달라요', '모두 진흙이에요', '아직 잘 모르겠어요'],
    prior: {
      head: '먼저 가장 익숙한 <em>여름 바닷가</em>예요.',
      cases: [{ k: 'sd', btn: '🏖️ 해수욕장 보기', q: '해수욕하러 간 <em>바닷가</em>의 땅은 보통 무엇으로 되어 있을까요?', picks: [['S', '모래'], ['M', '진흙'], ['R', '바위']], whys: ['모래놀이를 해 봐서', '물이 많으니까', '단단해 보여서', '그냥 그럴 것 같아서'], go: '🏖️ 가 보기', ans: ['S'], ms: 2800, play: (p, o) => coast('sand', p, o), result: { name: '해수욕장', what: '모래사장', note: '모래가 넓게 쌓였어요' } }],
      why: '모래사장은 모래가 쌓인 바닷가였어요. 그럼 <em>모든</em> 바닷가에 모래만 있을까요?',
    },
    hard: {
      head: '이번에는 <em>바닷물이 빠진 뒤</em>의 다른 바닷가예요.',
      label: '흙을 자세히 보기 ▶',
      cases: [{ k: 'eb', btn: '🌊 바닷물 빼 보기', q: '이 바닷가에서 바닷물이 빠지면 무엇이 드러날까요? (모래사장을 떠올려 봐요.)', picks: [['S', '모래사장이 드러나요'], ['M', '넓은 진흙 땅이 드러나요'], ['R', '바위 절벽이 드러나요']], whys: ['바닷가는 모두 모래니까', '물 밑에 고운 흙이 쌓였을 것 같아서', '바다 밑은 바위라서', '그냥 그럴 것 같아서'], go: '🌊 물 빼기', ans: ['M'], ms: 3600, play: (p, o) => ebb(p, o), result: { name: '바닷물 빠지기', what: '넓은 갯벌이 드러났어요', note: '게와 조개가 살아요' } }],
      ask: { key: 'tq', q: '이 바닷가가 <em>모래사장</em>과 다른 점은?', opts: ['고운 흙이 넓게 쌓여 있어요', '바위만 있어요', '바닷물이 없어요'], ans: '고운 흙이 넓게 쌓여 있어요', hints: ['물이 빠진 자리의 색과 모습을 봐요.', '게가 사는 땅이었어요.'], why: '맞아요! <em>갯벌</em>은 고운 흙이 넓고 평평하게 쌓인 곳이에요. 바닷가는 곳마다 달라요.' },
    },
    lab: {
      head: '흙과 바위, 손으로 만지듯 <em>돋보기</em>로 비교해요. 세 가지를 모두 해 봐요.',
      cases: [
        { k: 'gm', btn: '🔎 갯벌 흙', q: '갯벌 흙을 돋보기로 보면?', picks: [['F', '아주 고운 알갱이'], ['B', '굵은 알갱이']], whys: ['발이 푹푹 빠질 것 같아서', '모래처럼 보일 것 같아서', '물이 섞여서', '그냥 그럴 것 같아서'], go: '🔎 보기', ans: ['F'], ms: 2800, play: (p, o) => grain('mud', p, o), result: { name: '갯벌 흙', what: '아주 고운 알갱이', note: '물에 젖으면 질퍽해요' } },
        { k: 'gs', btn: '🔎 모래', q: '모래를 돋보기로 보면? (갯벌 흙과 견줘 봐요)', picks: [['F', '아주 고운 알갱이'], ['B', '더 굵은 알갱이']], whys: ['갯벌 흙과 달리 손에서 흘러내려서', '둘 다 흙이니까', '색이 밝아서', '그냥 그럴 것 같아서'], go: '🔎 보기', ans: ['B'], ms: 2800, play: (p, o) => grain('sand', p, o), result: { name: '모래', what: '알갱이가 더 커요', note: '손가락 사이로 흘러요' } },
        { k: 'rk', btn: '🪨 바위 해안', q: '파도가 <em>세게</em> 치는 바닷가에는 주로 무엇이 있을까요?', picks: [['R', '바위와 절벽'], ['M', '고운 진흙']], whys: ['센 파도가 고운 흙을 쓸어 갈 것 같아서', '진흙이 물에 잘 붙어서', '파도는 흙을 만들어서', '그냥 그럴 것 같아서'], go: '🪨 가 보기', ans: ['R'], ms: 2800, play: (p, o) => coast('rock', p, o), result: { name: '바위 해안', what: '바위와 절벽', note: '파도에 깎여요' } },
      ],
      why: '바닷가의 모습은 <em>파도</em>와 쌓이는 흙의 <em>크기</em>에 따라 달라져요.',
    },
    cards: ['<em>모래사장</em>: 모래가 쌓인 바닷가예요.', '<em>갯벌</em>: 고운 흙이 넓고 평평하게 쌓인 곳이에요. 물이 빠지면 드러나요.', '<em>바위 해안</em>: 바위와 절벽이 있어요. 파도가 세게 치는 곳이 많아요.', '바닷가의 모습은 <em>곳마다 달라요</em>. 그래서 사는 생물과 사람들이 하는 일도 달라요.', '파도는 오랫동안 바위를 깎아 <em>절벽</em>, <em>동굴</em>, <em>동물 모양 바위</em>를 만들기도 해요.'],
    cardArt: i => [coast('sand', 1), ebb(1), coast('rock', 1), three(), carved()][i],
    myths: [
      myth('“바닷가는 어디나', '똑같이 생겼어.”', '친구가 말해요. “바닷가는 <em>어디나 똑같이</em> 생겼어.” 맞을까요?', ['갯벌, 모래사장, 바위 해안을 떠올려요.', '흙의 알갱이 크기가 같았나요?'], '맞아요! 바닷가는 <em>곳마다 모습이 달라요</em>.', () => three()),
      myth('“파도가 센 곳에', '고운 진흙이 잘 쌓여.”', '친구가 말해요. “<em>파도가 센 곳</em>에 고운 진흙이 잘 쌓여.” 맞을까요?', ['파도가 세면 고운 알갱이는 어떻게 될까요?', '바위 해안을 떠올려요.'], '맞아요! 센 파도는 고운 알갱이를 쓸어 가요. 고운 흙은 <em>파도가 잔잔한 곳</em>에 잘 쌓여요.', () => coast('rock', 1)),
    ],
    practice: [
      { q: '게와 조개가 구멍을 파고 사는, 물이 빠지면 넓게 드러나는 곳은?', opts: ['갯벌', '바위 절벽', '산'], ans: '갯벌', hints: ['바닷물을 뺐을 때 드러난 곳이에요.', '고운 흙이 쌓였어요.'], why: '맞아요! <em>갯벌</em>이에요.', art: s => s ? ebb(1) : three() },
      { q: '<em>모래 알갱이</em>와 <em>갯벌 흙 알갱이</em>를 견주면?', opts: ['모래 알갱이가 더 커요', '갯벌 흙 알갱이가 더 커요', '크기가 똑같아요'], ans: '모래 알갱이가 더 커요', hints: ['돋보기로 본 모습을 떠올려요.', '손에서 흘러내리는 것은 어느 쪽?'], why: '맞아요! <em>모래</em>의 알갱이가 더 굵어요.', art: s => grain('sand', s ? 1 : 0) },
      { q: '<em>바위 해안</em>에서 자주 볼 수 있는 모습은?', opts: ['파도에 깎인 바위와 절벽', '넓고 평평한 진흙', '모래 언덕만'], ans: '파도에 깎인 바위와 절벽', hints: ['센 파도는 바위를 깎아요.', '바위 해안 그림을 떠올려요.'], why: '맞아요! 파도가 오랫동안 바위를 깎아 <em>바위와 절벽</em>이 보여요.', art: () => coast('rock', 1) },
      { q: '<em>해수욕</em>하며 모래성 쌓기에 알맞은 곳은?', opts: ['모래사장', '갯벌', '바위 절벽'], ans: '모래사장', hints: ['모래가 넓게 쌓인 곳이에요.', '여름에 많이 가요.'], why: '맞아요! <em>모래사장</em>은 해수욕에 알맞아요.', art: () => coast('sand', 1) },
    ],
    explainQ: '바닷가의 <em>여러 모습</em>이 어떻게 다른지 <em>내 말로</em> 설명해 봐요.',
    wonders: ['갯벌의 구멍 속에는 누가 살까?', '바위 절벽은 어떻게 만들어질까?', '모래는 어디에서 왔을까?', '지금은 다 알 것 같아'],
    done: '바닷가마다 다른 모습을 알아냈어요!',
    qNames: { tq: '갯벌의 특징', m0: '어디나 똑같다?', m1: '센 파도에 진흙?', p0: '게가 사는 곳', p1: '알갱이 크기', p2: '바위 해안', p3: '해수욕' },
    talkTips: ['바닷가에 다녀온 이야기를 하며 어떤 바닷가였는지 말해 보기', '모래와 흙을 돋보기로 견줘 보기', '“갯벌에서는 무엇을 조심해야 할까?” 이야기 (물 들어오는 시간 살피기)'],
    limits: ['갯벌에는 모래가 많이 섞인 모래갯벌도 있어요. 그림은 고운 흙 갯벌이에요.', '실제 바닷가는 이 세 가지가 함께 섞여 있기도 해요.', '흙 알갱이 크기는 알아보기 쉽게 과장해서 그렸어요.'],
  });
  window.SROOM._art3304 = { coast, ebb, grain, three };
})();
