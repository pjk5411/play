/* =========================================================
   과학 탑 3학년 「갯벌의 가치와 보호」(s3306) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과06-03] (2022 개정)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM.earth) return;
  const { svg, chip, room, myth } = window.SROOM.earth;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const shell = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 6 C -12 -10 12 -10 12 6Z" fill="#f3e2c4" stroke="#8a6a44" stroke-width="1.6"/><path d="M0 -6 V 6 M -6 -4 L -3 6 M 6 -4 L 3 6" stroke="#8a6a44" stroke-width="1.2" fill="none"/></g>`;
  const crab = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#8f2a1f" stroke-width="2" fill="#ef6c4d"><ellipse rx="14" ry="9"/><path d="M-11 -5 L -22 -13 M 11 -5 L 22 -13 M -13 3 L -24 6 M 13 3 L 24 6" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-10" r="2.6"/><circle cx="5" cy="-10" r="2.6"/></g>`;
  const mudBg = `<rect width="360" height="200" fill="#cfeeff"/>${esCloud(70, 34, 1)}<path d="M0 96 Q 90 88 180 100 T 360 94 V200 H0Z" fill="#9a8671" stroke="#6f5d4a" stroke-width="2"/>`;
  const life = (n, o = {}) => { const list = [crab(70, 138), shell(130, 160), crab(250, 128, .85), shell(300, 168), shell(196, 176, .9), crab(176, 130, .7)]; return svg(`${mudBg}${list.slice(0, n).join('')}${esBird(240, 56, 1.2, 1)}${esBird(150, 72, .9, 3)}`, '갯벌의 게, 조개, 새', o.cls || ''); };
  /* 빈 땅처럼 보이는 갯벌 → 파 보기 */
  function dig(p = 0, o = {}) {
    const k = clamp((p - .15) / .7), n = Math.floor(k * 6.99);
    const spade = p > .05 && p < .85 ? `<g transform="translate(${f(120 + 130 * k)} ${f(106 + Math.abs(Math.sin(p * 16)) * 26)}) rotate(24)"><path d="M0 -60 V 0" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M-12 0 H 12 L 8 26 Q 0 34 -8 26Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>` : '';
    const list = [crab(70, 140), shell(130, 160), crab(250, 130, .85), shell(300, 170), shell(196, 176, .9), crab(176, 134, .7)];
    return svg(`${mudBg}${list.slice(0, n).join('')}${spade}${p >= 1 ? chip(180, 30, '숨어 있던 생물이 많았어요', 15, '#4a3b2b') : ''}`, p >= 1 ? '갯벌 속에 게와 조개가 많이 살고 있었어요' : '텅 비어 보이는 갯벌', o.cls || '');
  }
  /* 더러운 물이 갯벌을 지나가요 */
  function clean(p = 0, o = {}) {
    const k = clamp((p - .1) / .8);
    const dirt = Array.from({ length: 60 }, (_, i) => { const u = (i * .618034) % 1, v = (i * .569840) % 1, x = (k * 1.7 - u * .7) * 340, y = 112 + v * 42; if (x < 4) return ''; const stuck = x > 120 && i % 12 !== 0; const xx = stuck ? 120 + u * 140 : x, yy = stuck ? 150 + v * 14 : y; return `<circle cx="${f(xx)}" cy="${f(yy)}" r="2.6" fill="#5b4636"/>`; }).join('');
    const water = `<rect x="0" y="100" width="${f(10 + k * 350)}" height="58" fill="#7cc4ec" opacity=".8"/>`;
    const bed = `<rect x="0" y="158" width="360" height="42" fill="#c9b08a"/><path d="M110 158 Q 190 138 270 158 V200 H110Z" fill="#9a8671" stroke="#6f5d4a" stroke-width="2"/>`;
    const grass = Array.from({ length: 9 }, (_, i) => `<path d="M${124 + i * 17} 156 q -4 -16 2 -28 M ${124 + i * 17} 156 q 8 -12 8 -24" stroke="#5f8f3f" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
    return svg(`<rect width="360" height="200" fill="#eaf6ff"/>${bed}${water}${dirt}${grass}${chip(48, 80, '더러운 물', 13, '#5b4636')}${chip(190, 80, '갯벌', 14)}${p >= 1 ? chip(314, 80, '맑아졌어요', 13, '#0369a1') : ''}`, p >= 1 ? '더러운 물이 갯벌을 지나며 찌꺼기가 걸러져 맑아졌어요' : '갯벌과 더러운 물', o.cls || '');
  }
  /* 큰 파도: 갯벌이 있을 때와 없을 때 */
  function wave(flat, p = 0, o = {}) {
    const k = clamp((p - .1) / .75), x = -40 + k * (flat ? 250 : 300), h = flat ? 52 * (1 - clamp((x - 60) / 170) * .8) : 52;
    const ground = flat ? '<path d="M0 176 L 250 150 H 360 V200 H0Z" fill="#9a8671" stroke="#6f5d4a" stroke-width="2"/>' : '<path d="M0 182 H 236 V 150 H 360 V200 H0Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/>';
    const house = `<g transform="translate(314 150)" stroke="#7c5a3a" stroke-width="2"><path d="M-24 0 V -28 L 0 -46 L 24 -28 V 0Z" fill="#f3d9b1"/><rect x="-7" y="-16" width="14" height="16" fill="#7c4a1e"/></g>`;
    const w = `<path d="M-20 200 V 170 C ${f(x - 60)} 170 ${f(x - 40)} ${f(166 - h)} ${f(x)} ${f(166 - h)} C ${f(x + 26)} ${f(166 - h)} ${f(x + 30)} ${f(166 - h * .6)} ${f(x + 16)} ${f(166 - h * .45)} C ${f(x + 46)} ${f(166 - h * .2)} ${f(x + 40)} 168 ${f(x + 56)} 178 V 200Z" fill="#3b9ae0" opacity=".9"/>`;
    const splash = !flat && p >= 1 ? Array.from({ length: 10 }, (_, i) => `<circle cx="${258 + (i * 13) % 60}" cy="${96 + (i * 29) % 48}" r="${3 + i % 3}" fill="#3b9ae0"/>`).join('') : '';
    const name = flat ? '갯벌이 있는 바닷가' : '갯벌을 메운 곳';
    return svg(`<rect width="360" height="200" fill="#dbe9f6"/>${house}${w}${ground}${splash}${chip(150, 30, name, 15)}${p >= 1 ? chip(150, 56, flat ? '파도가 낮아져 약해졌어요' : '센 파도가 그대로 닿아요', 13, flat ? '#047857' : '#b91c1c') : ''}`, p >= 1 ? `${name}: ${flat ? '파도가 약해졌어요' : '센 파도가 닿아요'}` : name, o.cls || '');
  }
  /* 도움 / 지키기 / 해치기 나누기 */
  const act = () => svg(`${mudBg}<g transform="translate(96 150)"><path d="M-18 -46 H 18 L 24 4 H -24Z" fill="#4fb3e8" stroke="#1f6f9c" stroke-width="2.5"/><path d="M-14 -46 q 14 -24 28 0" fill="none" stroke="#1f6f9c" stroke-width="3"/></g><path d="M170 160 l 14 -8 l 6 10 l -12 8Z M 216 176 l 18 -4 l -2 12 l -14 0Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><g transform="translate(276 128)"><rect x="-28" y="-20" width="56" height="30" rx="4" fill="#fff" stroke="#8a5a2b" stroke-width="2.5"/><path d="M0 10 V 34" stroke="#8a5a2b" stroke-width="5"/><text y="0" font-size="12" font-weight="700" text-anchor="middle" fill="#166534">보호</text></g>`, '갯벌에서 쓰레기 줍기', '');

  room({
    id: 's3306',
    review: '🔍 갯벌의 도움 다시 보기',
    hookArt: () => svg(`${mudBg}<g transform="translate(250 96)"><rect x="-58" y="-42" width="116" height="34" rx="6" fill="#fff" stroke="#8a5a2b" stroke-width="3"/><path d="M0 -8 V 30" stroke="#8a5a2b" stroke-width="7"/><text y="-19" font-size="14" font-weight="700" text-anchor="middle" fill="#7c2d12">메워서 땅으로!</text></g>`, '갯벌에 세운 “메워서 땅으로” 팻말'),
    hook: '어떤 사람은 <em>갯벌을 흙으로 메워</em> 땅으로 쓰자고 해요. 갯벌은 그냥 진흙땅일까?',
    sub: '갯벌이 하는 일을 직접 알아보고 내 생각을 정해요!',
    firstQ: '갯벌은 우리에게 어떤 곳일까요?',
    first: ['쓸모없는 진흙땅이에요', '많은 생물이 살고 우리에게 도움을 줘요', '사람이 갈 수 없는 곳일 뿐이에요', '아직 잘 모르겠어요'],
    prior: {
      head: '먼저 <em>겉으로</em> 보이는 갯벌이에요. 파 보면?',
      cases: [{ k: 'dg', btn: '🥄 갯벌 파 보기', q: '텅 빈 것 같은 갯벌을 <em>살짝 파 보면</em> 무엇이 있을까요?', picks: [['M', '게와 조개 같은 생물'], ['N', '진흙만']], whys: ['구멍이 많아서', '겉에는 아무것도 없어서', '새가 모여드는 것 같아서', '그냥 그럴 것 같아서'], go: '🥄 파 보기', ans: ['M'], ms: 3200, play: (p, o) => dig(p, o), result: { name: '갯벌 속', what: '많은 생물이 살아요', note: '새의 먹이도 돼요' } }],
      why: '갯벌에는 눈에 안 띄는 생물이 많았어요. 그럼 갯벌을 <em>메우면</em> 생물만 없어지고 말까요?',
    },
    hard: {
      head: '갯벌이 <em>보이지 않게 하는 일</em>도 있을지 몰라요.',
      label: '파도도 시험해 보기 ▶',
      cases: [{ k: 'cl', btn: '💧 더러운 물 흘려 보기', q: '더러운 물이 갯벌을 지나가면 어떻게 될까요?', picks: [['C', '더 맑아져요'], ['S', '그대로 더러워요'], ['D', '더 더러워져요']], whys: ['흙과 생물이 걸러 줄 것 같아서', '진흙이라 더 더러워질 것 같아서', '물은 그냥 흘러가니까', '그냥 그럴 것 같아서'], go: '💧 흘려 보기', ans: ['C'], ms: 4200, play: (p, o) => clean(p, o), result: { name: '더러운 물', what: '갯벌을 지나며 맑아져요', note: '흙과 생물이 걸러 줘요' } }],
      ask: { key: 'tq', q: '갯벌을 <em>모두 메워</em> 땅으로 만들면 어떤 일이 생길까요?', opts: ['생물의 집도, 물을 맑게 하는 곳도 사라져요', '아무 일도 안 생겨요', '바닷물이 더 맑아져요'], ans: '생물의 집도, 물을 맑게 하는 곳도 사라져요', hints: ['갯벌 속에서 무엇이 살았나요?', '더러운 물은 어디를 지나 맑아졌나요?'], why: '맞아요! 갯벌이 없어지면 생물이 살 곳과 <em>물을 걸러 주는</em> 도움이 함께 사라져요.' },
    },
    lab: {
      head: '큰 파도가 올 때는 어떨까? 두 곳을 모두 해 봐요.',
      cases: [
        { k: 'wf', btn: '🌊 갯벌이 있는 곳', q: '넓고 완만한 <em>갯벌</em>을 지나는 파도는?', picks: [['W', '점점 약해져요'], ['S', '그대로 세요']], whys: ['얕고 넓은 곳을 지나면 힘이 줄 것 같아서', '파도는 늘 세서', '진흙이 물을 다 먹어서', '그냥 그럴 것 같아서'], go: '🌊 파도 보내기', ans: ['W'], ms: 3200, play: (p, o) => wave(true, p, o), result: { name: '갯벌이 있는 곳', what: '파도가 약해져요', note: '마을을 지켜 줘요' } },
        { k: 'wn', btn: '🌊 갯벌을 메운 곳', q: '갯벌을 메워 <em>곧은 둑</em>만 있는 곳의 파도는?', picks: [['W', '점점 약해져요'], ['S', '세게 부딪쳐요']], whys: ['완만한 곳이 없어서', '둑이 튼튼해서', '파도는 늘 약해져서', '그냥 그럴 것 같아서'], go: '🌊 파도 보내기', ans: ['S'], ms: 3200, play: (p, o) => wave(false, p, o), result: { name: '갯벌을 메운 곳', what: '센 파도가 닿아요', note: '둑 가까이 물이 튀어요' } },
      ],
      why: '갯벌은 파도의 힘을 줄여 <em>바닷가 마을</em>을 지키는 데 도움이 돼요.',
    },
    cards: ['갯벌에는 <em>게, 조개, 새</em> 등 많은 생물이 살아요.', '갯벌은 <em>더러운 물을 걸러</em> 맑게 해 주고, 파도의 힘을 <em>약하게</em> 해 줘요.', '갯벌은 사람들에게 <em>먹을거리</em>와 일할 곳, 체험할 곳도 줘요.', '갯벌을 지키려면 <em>쓰레기를 버리지 않고</em>, 생물을 함부로 잡지 않고, 함부로 메우지 않아요.'],
    cardArt: i => [life(6), clean(1), dig(1), act()][i],
    myths: [
      myth('“갯벌은 쓸모없는', '진흙땅이야.”', '친구가 말해요. “갯벌은 <em>쓸모없는 진흙땅</em>이야.” 맞을까요?', ['파 봤을 때 무엇이 있었나요?', '더러운 물과 파도에는 어떻게 했나요?'], '맞아요! 갯벌은 생물의 집이고, <em>물을 맑게</em> 하고 <em>파도를 약하게</em> 해 줘요.', () => life(6)),
      myth('“갯벌은 메워서', '써야 더 좋아.”', '친구가 말해요. “갯벌은 <em>메워서 써야</em> 언제나 더 좋아.” 맞을까요?', ['메우면 무엇이 사라질까요?', '땅이 생기지만 잃는 것도 있어요.'], '맞아요! 메우면 땅은 생기지만 <em>생물과 갯벌이 주는 도움</em>을 잃어요. 그래서 신중하게 정해야 해요.', () => wave(false, 1)),
    ],
    practice: [
      { q: '갯벌이 <em>우리에게 주는 도움</em>은?', opts: ['더러운 물을 걸러 줘요', '비를 내리게 해요', '바닷물을 없애 줘요'], ans: '더러운 물을 걸러 줘요', hints: ['흘려 보기 실험을 떠올려요.', '흙과 생물이 물을 깨끗하게 해요.'], why: '맞아요! 갯벌은 <em>물을 맑게</em> 해 줘요.', art: () => clean(1) },
      { q: '갯벌을 <em>지키는</em> 행동은?', opts: ['쓰레기를 주워 와요', '작은 게를 모두 잡아 가요', '기름을 버려요'], ans: '쓰레기를 주워 와요', hints: ['생물의 집을 깨끗하게 해요.', '다음에 오는 사람도 생각해요.'], why: '맞아요! <em>쓰레기를 줍는 것</em>이 갯벌을 지켜요.', art: () => act() },
      { q: '갯벌이 <em>파도</em>에 하는 일은?', opts: ['힘을 약하게 해요', '더 세게 만들어요', '파도를 만들어요'], ans: '힘을 약하게 해요', hints: ['갯벌이 있는 곳과 메운 곳을 견줘 봐요.', '마을은 어느 쪽이 안전했나요?'], why: '맞아요! 넓은 갯벌은 <em>파도를 약하게</em> 해 줘요.', art: s => wave(true, s ? 1 : 0) },
      { q: '갯벌 메우기를 <em>정할 때</em> 가장 알맞은 태도는?', opts: ['얻는 것과 잃는 것을 함께 따져 봐요', '무조건 메워요', '아무것도 알아보지 않아요'], ans: '얻는 것과 잃는 것을 함께 따져 봐요', hints: ['땅이 생기면 무엇을 잃나요?', '두 쪽을 모두 살펴요.'], why: '맞아요! <em>얻는 것과 잃는 것</em>을 함께 살펴보고 신중하게 정해요.', art: () => life(6) },
    ],
    explainQ: '“갯벌을 메우자”는 말에 <em>내 생각</em>을 말해 봐요. 직접 알아본 것을 근거로 들어요.',
    wonders: ['갯벌의 게는 무엇을 먹을까?', '새들은 왜 갯벌에 올까?', '우리나라 갯벌은 얼마나 넓을까?', '지금은 다 알 것 같아'],
    done: '갯벌이 하는 일을 알아내고 내 생각을 정했어요!',
    qNames: { tq: '메우면 생기는 일', m0: '쓸모없는 땅?', m1: '메워야 좋다?', p0: '갯벌의 도움', p1: '지키는 행동', p2: '파도', p3: '결정할 때' },
    talkTips: ['“갯벌을 메우면 좋은 점과 잃는 점”을 함께 적어 보기', '갯벌 체험 영상을 보며 생물 이름 찾기', '우리 동네 자연을 지키는 일 하나 정하기'],
    limits: ['물이 걸러지는 모습과 파도가 약해지는 모습은 이해하기 쉽게 그린 것이에요. 실제로는 시간이 걸리고 갯벌마다 달라요.', '갯벌을 메우는 일에는 여러 입장이 있어요. 정답보다 근거를 들어 말하게 도와주세요.'],
  });
  window.SROOM._art3306 = { life, dig, clean, wave, act };
})();
