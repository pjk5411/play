/* =========================================================
   과학 탑 3학년 「지구를 둘러싼 대기」(s3301) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과06-01] (2022 개정)
   질문(푸른 띠) → 처음 생각 → 부채질(아는 것: 공기) → 높이 올라가면?(막히는 장면) → 하늘의 일 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.earth) return;
  const { svg, chip, room, myth } = window.SROOM.earth;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  /* 우주에서 본 지구와 푸른 띠 */
  const space = (lab, o = {}) => svg(esSpace() + esAtm(180, 112, 66, 11) + esGlobe(180, 112, 66, 2, 10) + (lab ? chip(180, 22, '지구를 감싼 푸른 띠', 15, '#0c4a6e') : ''), '우주에서 본 지구와 둘레의 푸른 띠', o.cls || '');
  /* 부채질 */
  function fan(p = 0, o = {}) {
    const sw = p > .1 && p < 1 ? Math.sin(p * 40) * 22 : 0;
    const hand = `<path d="M262 150 C 272 140 296 142 300 156 C 304 170 290 182 276 178 L 262 196 L 246 196 L 252 168 C 248 158 254 152 262 150Z" fill="#f6cda4" stroke="#b9805a" stroke-width="2" stroke-linejoin="round"/>`;
    const fanArt = `<g transform="rotate(${f(sw - 18)} 262 168)"><path d="M262 168 L 196 96 C 222 62 292 58 320 92Z" fill="#fbf4e2" stroke="#a5936b" stroke-width="3" stroke-linejoin="round"/><path d="M262 168 L 214 80 M262 168 L 244 70 M262 168 L 272 66 M262 168 L 300 76" stroke="#a5936b" stroke-width="2"/></g>`;
    const wind = p > .2 ? [0, 1, 2].map(i => { const t = p >= 1 ? .5 : (p * 3 + i * .33) % 1; return `<path d="M${f(186 - t * 60)} ${70 + i * 34} q -14 -8 -28 0 t -28 0" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity="${f(1 - t * .6)}"/>`; }).join('') : '';
    const hair = `<g stroke="#5a3a2a" stroke-width="3" fill="none" stroke-linecap="round">${[0, 1, 2, 3].map(i => `<path d="M${40 - i} ${84 + i * 7} q ${p > .3 ? -14 : -5} ${p > .3 ? -2 : 9} ${p > .3 ? -26 : -5} ${p > .3 ? 3 : 24}"/>`).join('')}</g>`;
    const face = `<g transform="translate(70 104)"><ellipse rx="34" ry="40" fill="#f8d4ad" stroke="#b9805a" stroke-width="2"/><path d="M-36 -10 C -40 -50 36 -56 36 -10 C 18 -26 -16 -30 -36 -10Z" fill="#5a3a2a"/><path d="M-16 0 q 6 -6 12 0 M 8 0 q 6 -6 12 0 M -8 20 q 10 ${p > .3 ? 12 : 6} 20 0" fill="none" stroke="#3b251a" stroke-width="2.4" stroke-linecap="round"/></g>`;
    return svg(`<rect width="360" height="200" fill="#fff7ea"/>${face}${hair}${fanArt}${hand}${wind}${chip(180, 24, '부채질하기', 16)}${p >= 1 ? chip(180, 192, '바람이 느껴져요', 15, '#0369a1') : ''}`, p >= 1 ? '부채를 부치자 머리카락이 날리고 바람이 느껴져요' : '부채를 든 손과 얼굴', o.cls || '');
  }
  /* 높이 올라가기: 공기 점이 점점 드물어져요 */
  function climb(p = 0, o = {}) {
    const k = clamp((p - .1) / .75), y = 172 - 136 * k;
    const sky = `<defs><linearGradient id="esClimb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#bfe6ff"/><stop offset=".55" stop-color="#4f9bd8"/><stop offset="1" stop-color="#0f172a"/></linearGradient></defs><rect width="360" height="200" fill="url(#esClimb)"/>`;
    const dots = Array.from({ length: 160 }, (_, i) => { const u = (i * .618034) % 1, v = (i * .569840 + i * i * .0137) % 1, yy = 190 - Math.pow(v, 2.6) * 180; return `<circle cx="${f(u * 360)}" cy="${f(yy)}" r="1.8" fill="#fff" opacity=".75"/>`; }).join('');
    const ground = `<path d="M0 186 Q 90 170 150 184 L 210 128 L 232 150 L 250 136 L 310 186 Q 340 180 360 186 V200 H0Z" fill="#6fae5a" stroke="#3f7a35" stroke-width="2" stroke-linejoin="round"/>`;
    const lift = `<g transform="translate(96 ${f(y)})"><path d="M0 -30 C 20 -30 24 -6 0 6 C -24 -6 -20 -30 0 -30Z" fill="#f26b7a" stroke="#a32b3c" stroke-width="2"/><path d="M-6 4 L -8 12 M 6 4 L 8 12" stroke="#6b7280" stroke-width="1.6"/><rect x="-11" y="12" width="22" height="12" rx="3" fill="#c98f55" stroke="#7c4a22" stroke-width="2"/></g>`;
    const tags = p >= 1 ? chip(270, 34, '우주: 공기가 거의 없어요', 13, '#0c4a6e') + chip(280, 104, '높은 곳: 공기가 적어요', 13, '#0c4a6e') + chip(290, 180, '땅 가까이: 많아요', 13, '#0c4a6e') : '';
    return svg(`${sky}${dots}${ground}${lift}${tags}${chip(96, 196, '위로 올라가기', 13)}`, p >= 1 ? '높이 올라갈수록 공기가 점점 적어지고 우주에는 거의 없어요' : '땅에서 위로 올라가는 기구', o.cls || '');
  }
  const scene = (k, p, label, result, o = {}) => svg(`${esSkyScene(k, p * 3 + .2)}${chip(180, 22, label, 15)}${p >= 1 ? chip(180, 192, result, 13, '#0369a1') : ''}`, p >= 1 ? result : label, o.cls || '');
  const rain = (p, o) => scene('rain', p, '구름과 비', '대기 안에서 만들어져요', o);
  const bird = (p, o) => scene('bird', p, '나는 새', '공기를 날개로 받쳐요', o);
  const wind = (p, o) => scene('wind', p, '바람개비', '움직이는 공기가 돌려요', o);
  const astro = () => svg(`${esSpace()}<path d="M0 170 Q 90 150 180 160 T 360 156 V200 H0Z" fill="#9aa3ad"/><g transform="translate(180 108)" stroke="#6b7280" stroke-width="3" stroke-linejoin="round"><path d="M-22 34 L -30 64 L -12 66 L -6 40 M 6 40 L 12 66 L 30 64 L 22 34" fill="#e6eaf0"/><rect x="-28" y="-8" width="56" height="48" rx="16" fill="#f3f4f6"/><circle cy="-28" r="28" fill="#f3f4f6"/><ellipse cy="-27" rx="20" ry="17" fill="#2b4c7e"/></g>${chip(180, 24, '우주복', 16, '#0c4a6e')}`, '우주복을 입은 우주 비행사');

  room({
    id: 's3301',
    review: '🔍 구름·새·바람 다시 보기',
    hookArt: () => space(true),
    hook: '우주에서 보면 지구 둘레에 <em>푸른 띠</em>가 있어요. 저 안에는 무엇이 있을까?',
    sub: '지구를 감싼 것의 정체를 알아봐요!',
    firstQ: '지구를 둘러싼 푸른 띠 안에는 무엇이 있을까요?',
    first: ['아무것도 없어요', '공기가 있어요', '바닷물이 있어요', '아직 잘 모르겠어요'],
    prior: {
      head: '먼저 가까운 것부터! 부채를 부쳐 봐요.',
      cases: [{ k: 'fn', btn: '🪭 부채질', q: '얼굴 가까이에서 <em>부채</em>를 부치면?', picks: [['W', '바람이 느껴져요'], ['N', '아무것도 안 느껴져요']], whys: ['공기가 움직일 것 같아서', '부채 안에 바람이 들어 있어서', '손이 빨라서', '그냥 그럴 것 같아서'], go: '🪭 부치기', ans: ['W'], ms: 2800, play: (p, o) => fan(p, o), result: { name: '부채질', what: '바람이 느껴져요', note: '공기가 움직였어요' } }],
      why: '우리 둘레에는 <em>공기</em>가 있어요. 바람은 공기가 움직이는 거예요. 그럼 하늘 높은 곳에도 똑같이 있을까요?',
    },
    hard: {
      head: '이번에는 <em>하늘 높이</em> 올라가 봐요.',
      label: '하늘에서 일어나는 일 보기 ▶',
      cases: [{ k: 'cl', btn: '🎈 위로 올라가기', q: '땅에서 점점 <em>높이</em> 올라가면 공기는 어떻게 될까요? (점은 공기가 있는 정도를 나타낸 그림이에요.)', picks: [['S', '어디서나 똑같아요'], ['L', '점점 적어져요'], ['M', '점점 많아져요']], whys: ['지구 둘레라 똑같을 것 같아서', '높은 산에서 숨이 차다고 들어서', '하늘은 넓으니까', '그냥 그럴 것 같아서'], go: '⬆️ 올라가기', ans: ['L'], ms: 3600, play: (p, o) => climb(p, o), result: { name: '위로 올라가기', what: '공기가 점점 적어져요', note: '우주에는 거의 없어요' } }],
      ask: { key: 'tq', q: '푸른 띠(대기)는 끝없이 이어질까요?', opts: ['아니에요. 지구 둘레에 층처럼 있어요', '네, 우주 끝까지 있어요', '띠 안에는 아무것도 없어요'], ans: '아니에요. 지구 둘레에 층처럼 있어요', hints: ['올라갈수록 공기 점이 어떻게 되었나요?', '우주에는 거의 없었어요.'], why: '맞아요! 지구를 <em>둘러싼 공기</em>를 <em>대기</em>라고 해요. 높이 올라갈수록 적어지고, 우주에는 거의 없어요.' },
    },
    lab: {
      head: '대기 안에서는 무슨 일이 일어날까? 세 가지를 모두 해 봐요.',
      label: undefined,
      cases: [
        { k: 'rn', btn: '🌧️ 구름과 비', q: '구름과 비는 <em>어디에서</em> 만들어질까요?', picks: [['A', '공기(대기) 안에서'], ['G', '땅속에서']], whys: ['구름이 하늘에 떠 있어서', '물은 땅에 있으니까', '우주에서 와서', '그냥 그럴 것 같아서'], go: '🌧️ 보기', ans: ['A'], ms: 3000, play: (p, o) => rain(p, o), result: { name: '구름과 비', what: '대기 안에서 만들어져요', note: '날씨는 대기에서 일어나요' } },
        { k: 'bd', btn: '🐦 나는 새', q: '새가 날 수 있는 것은 <em>무엇</em>과 관계가 있을까요?', picks: [['A', '날개를 받쳐 주는 공기'], ['N', '아무것도 필요 없어요']], whys: ['날개로 공기를 밀어서', '새는 가벼워서 그냥 떠서', '해가 끌어당겨서', '그냥 그럴 것 같아서'], go: '🐦 보기', ans: ['A'], ms: 3000, play: (p, o) => bird(p, o), result: { name: '나는 새', what: '공기가 있어서 날아요', note: '비행기도 그래요' } },
        { k: 'wd', btn: '🌬️ 바람개비', q: '<em>바람</em>은 무엇일까요?', picks: [['M', '움직이는 공기'], ['F', '공기와 상관없는 힘']], whys: ['부채질처럼 공기가 움직일 것 같아서', '바람은 눈에 안 보여서', '바람은 따로 있는 것 같아서', '그냥 그럴 것 같아서'], go: '🌬️ 보기', ans: ['M'], ms: 3000, play: (p, o) => wind(p, o), result: { name: '바람', what: '움직이는 공기', note: '바람개비가 돌아요' } },
      ],
      why: '구름과 비, 새의 비행, 바람 모두 <em>대기</em>(공기)와 관계가 있어요.',
    },
    cards: ['지구를 둘러싼 공기를 <em>대기</em>라고 해요.', '구름, 비, 눈, 바람 같은 <em>날씨</em>는 대기에서 일어나요.', '새와 비행기는 <em>공기</em>가 있어서 날 수 있어요. 우리는 공기로 숨을 쉬어요.', '높이 올라갈수록 공기가 적어져요. 우주에는 거의 없어서 <em>우주복</em>이 필요해요.'],
    cardArt: i => [space(true), rain(1), bird(1), astro()][i],
    myths: [
      myth('“하늘에는', '아무것도 없어.”', '친구가 말해요. “하늘에는 <em>아무것도 없어</em>.” 맞을까요?', ['부채를 부쳤을 때를 떠올려 봐요.', '새가 날 때 날개를 받쳐 주는 것은?'], '맞아요! 눈에 안 보여도 하늘에는 <em>공기</em>가 있어요.', () => space(true)),
      myth('“바람은 공기랑', '상관없는 힘이야.”', '친구가 말해요. “바람은 <em>공기와 상관없는</em> 따로 있는 힘이야.” 맞을까요?', ['부채를 부치면 무엇이 움직이나요?', '공기가 없는 곳에도 바람이 불까요?'], '맞아요! <em>바람은 움직이는 공기</em>예요.', () => wind(1)),
    ],
    practice: [
      { q: '<em>대기</em>란 무엇일까요?', opts: ['지구를 둘러싼 공기', '지구 속의 뜨거운 돌', '바다의 물'], ans: '지구를 둘러싼 공기', hints: ['푸른 띠 안에 있던 것은?', '우리가 숨 쉬는 것이에요.'], why: '맞아요! <em>대기</em>는 지구를 둘러싼 공기예요.', art: () => space(true) },
      { q: '우주 비행사가 <em>우주복</em>을 입는 까닭으로 알맞은 것은?', opts: ['우주에는 숨 쉴 공기가 거의 없어서', '멋있어 보이려고', '우주에는 비가 많이 와서'], ans: '우주에는 숨 쉴 공기가 거의 없어서', hints: ['높이 올라갈수록 공기는?', '우주에서 숨을 쉴 수 있을까요?'], why: '맞아요! 우주에는 공기가 거의 없어서 <em>숨 쉴 공기를 담은</em> 우주복을 입어요.', art: () => astro() },
      { q: '<em>비</em>는 어디에서 만들어질까요?', opts: ['대기 안에서', '땅속 깊은 곳에서', '바닷속에서'], ans: '대기 안에서', hints: ['구름은 어디에 떠 있나요?', '비는 구름에서 내려요.'], why: '맞아요! 구름과 비는 <em>대기</em> 안에서 만들어져요.', art: s => rain(s ? 1 : 0) },
      { q: '<em>대기</em>가 없다면 일어날 수 <em>없는</em> 일은?', opts: ['바람이 부는 것', '해가 뜨는 것', '땅이 있는 것'], ans: '바람이 부는 것', hints: ['바람은 무엇이 움직이는 것이었나요?', '공기가 없으면?'], why: '맞아요! 바람은 공기가 움직이는 것이라서, 공기가 없으면 <em>바람</em>도 없어요.', art: () => wind(1) },
    ],
    explainQ: '지구를 감싼 <em>대기</em>가 무엇인지, 대기가 있어서 일어나는 일을 <em>내 말로</em> 설명해 봐요.',
    wonders: ['공기는 왜 우주로 날아가지 않을까?', '하늘은 왜 파랄까?', '비행기는 얼마나 높이 날까?', '지금은 다 알 것 같아'],
    done: '지구를 감싼 공기, 대기를 알아냈어요!',
    qNames: { tq: '대기는 어디까지', m0: '하늘은 비었다?', m1: '바람은 따로?', p0: '대기란', p1: '우주복', p2: '비', p3: '대기가 없다면' },
    talkTips: ['창문을 열고 바람을 느끼며 “이건 뭐가 움직이는 걸까?”', '우주 사진에서 지구 둘레의 푸른 띠 찾아보기', '“공기가 없으면 어떤 일이 생길까?” 상상 이야기'],
    limits: ['푸른 띠는 알아보기 쉽게 두껍게 그렸어요. 실제 대기는 지구 크기에 견주면 아주 얇아요.', '공기 점은 많고 적음만 나타낸 것이에요. 대기의 끝은 뚜렷한 선이 아니에요.', '지구 그림의 땅 모양은 간단히 그렸어요.'],
  });
  window.SROOM._art3301 = { space, fan, climb, rain, bird, wind, astro };
})();
