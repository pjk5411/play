/* =========================================================
   과학 탑 3학년 「식물의 한살이(강낭콩)」(s3143) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과04-03] (2022 개정)
   질문(마른 콩) → 처음 생각 → 물 준 콩·안 준 콩(아는 것) → 싹은 어디부터? 떡잎은?(막히는 장면)
   → 자라고 꽃 피고 열매 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM || !window.SROOM._art3132) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const fruit = window.SROOM._art3132.fruit;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'bz' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';

  // 강낭콩 씨: (0,0) 가운데. sw: 물 먹어 부푼 정도
  const seed = (x, y, s, rot = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})" ${RJ}><path d="M-46 -4 C -46 -30 -20 -34 0 -26 C 20 -34 48 -28 48 0 C 48 26 24 32 0 30 C -28 32 -46 20 -46 -4Z" fill="#b4433a" stroke="#6e221d" stroke-width="4"/><path d="M-16 -24 q 16 7 32 0" fill="none" stroke="#f6e7d8" stroke-width="6"/><path d="M-32 -8 q 4 -12 16 -12" fill="none" stroke="#e8877d" stroke-width="5"/></g>`;
  const root = (len, x = 0, y = 0) => len <= 0 ? '' : `<path d="M${x} ${y} C ${x + 8} ${f(y + len * .35)} ${x - 10} ${f(y + len * .65)} ${x + 2} ${f(y + len)}" fill="none" stroke="#e9d9b4" stroke-width="10" stroke-linecap="round"/>${len > 60 ? `<path d="M${x} ${f(y + len * .4)} q -18 8 -30 24 M${x - 3} ${f(y + len * .6)} q 20 8 30 24" fill="none" stroke="#e9d9b4" stroke-width="5" stroke-linecap="round"/>` : ''}`;
  // 잎 (본잎): 심장 모양
  const leafT = (x, y, a, s) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${f(s)})" ${RJ}><path d="M0 0 C 30 6 58 -20 46 -48 C 36 -70 12 -80 0 -98 C -12 -80 -36 -70 -46 -48 C -58 -20 -30 6 0 0Z" fill="#4f9e48" stroke="#2d6b27" stroke-width="4"/><path d="M0 -4 L0 -82 M0 -30 q 14 -6 24 -18 M0 -30 q -14 -6 -24 -18 M0 -54 q 10 -4 18 -14 M0 -54 q -10 -4 -18 -14" fill="none" stroke="#cdeeb0" stroke-width="3"/></g>`;
  // 떡잎: wilt 0..1
  const coty = (x, y, a, s, wilt = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a + wilt * (a < 0 ? -55 : 55))}) scale(${f(s * (1 - wilt * .35))})" ${RJ}><path d="M0 0 C 26 -4 30 -40 16 -56 C 4 -68 -16 -62 -20 -46 C -24 -24 -14 -6 0 0Z" fill="${wilt > .5 ? '#c9a95c' : '#a8c95a'}" stroke="${wilt > .5 ? '#8a6f30' : '#5b7d2a'}" stroke-width="4"/></g>`;
  /* 젖은 솜이 있는 투명 컵 */
  const cup = (x, wet) => `<path d="M${x - 130} 150 L ${x - 104} 440 Q ${x - 102} 456 ${x - 86} 456 L ${x + 86} 456 Q ${x + 102} 456 ${x + 104} 440 L ${x + 130} 150" fill="#fff" fill-opacity=".55" stroke="#64a9cc" stroke-width="6" ${RJ}/><path d="M${x - 118} 282 q 30 -18 60 -2 q 28 -16 58 0 q 30 -18 60 0 q 30 -14 58 2 L ${x + 106} 420 Q ${x} 440 ${x - 106} 420Z" fill="${wet ? '#dcecf8' : '#f4f1ea'}" stroke="${wet ? '#9cc7e8' : '#d6d0c2'}" stroke-width="4" ${RJ}/>`;
  /* 물 준 콩 / 안 준 콩 */
  function soak(wet, p = 0, o = {}) {
    const k = clamp((p - .3) / .6), sw = wet ? clamp(p / .3) : 0;
    const drops = wet && p > .02 && p < .3 ? [0, 1, 2].map(i => { const t = (p * 8 + i / 3) % 1; return `<path transform="translate(${350 + i * 40} ${90 + t * 150})" d="M0 -14 C 10 0 11 9 0 10 C -11 9 -10 0 0 -14Z" fill="#3b9fd0"/>`; }).join('') : '';
    const sprout = wet && k > 0 ? root(k * 118, 412, 290) : '';
    return svg(`${sky()}${cup(400, wet)}${sprout}${seed(400, 272, 1 + sw * .28, wet ? 8 : 0)}${drops}${chip(400, 62, wet ? '물을 준 콩' : '물을 안 준 콩', 40)}${p >= 1 ? chip(660, 250, wet ? '싹이 텄어요' : '그대로예요', 36, wet ? '#047857' : '#b45309') : p > .3 ? chip(660, 250, '며칠 뒤…', 34, '#51708f') : ''}`, p >= 1 ? (wet ? '물을 준 콩에서 뿌리가 나왔어요' : '물을 안 준 콩은 그대로예요') : '솜 위의 강낭콩', o.cls || '');
  }
  /* 싹: 흙 높이 y=300 */
  const soil = () => `${sky('#dff1ff')}<rect y="300" width="800" height="200" fill="#8b6844"/><path d="M0 300 h800" stroke="#6cae4a" stroke-width="12"/>`;
  // stage: rootLen, up(줄기 높이), cot(떡잎 펼침), trueL(본잎 크기), wilt
  function seedling(x, o) {
    const up = o.up || 0, ty = 300 - up;
    const stem = up > 0 ? `<path d="M${x} 346 C ${x - 6} ${f(318 - up * .4)} ${x + 6} ${f(318 - up * .7)} ${x} ${f(ty)}" fill="none" stroke="#3f7d2c" stroke-width="14" stroke-linecap="round"/><path d="M${x} 346 C ${x - 6} ${f(318 - up * .4)} ${x + 6} ${f(318 - up * .7)} ${x} ${f(ty)}" fill="none" stroke="#8cc55a" stroke-width="8" stroke-linecap="round"/>` : '';
    const cy = 300 - Math.min(up, o.trueL ? up * .5 : up);
    const c = o.cot ? coty(x - 2, cy, -70, o.cot * 1.1, o.wilt || 0) + coty(x + 2, cy, 70, o.cot * 1.1, o.wilt || 0) : '';
    const t = o.trueL ? leafT(x, ty + 6, -48, o.trueL) + leafT(x, ty + 6, 48, o.trueL) + leafT(x, ty, 0, o.trueL * .6) : '';
    const s = up < 40 ? seed(x, 330 - up, .9, 8) : '';
    return root(o.root || 0, x, 340) + stem + s + c + t;
  }
  function sprout(p = 0, o = {}) {
    const k = clamp((p - .12) / .8), r = clamp(k / .45) * 130, up = clamp((k - .5) / .5) * 90;
    return svg(`${soil()}${seedling(400, { root: r, up, cot: up > 30 ? clamp((up - 30) / 60) : 0 })}${chip(400, 62, p >= 1 ? '뿌리가 먼저, 그다음 떡잎' : r > 0 ? '흙 속을 들여다보면…' : '흙에 심은 콩', 38)}`, p >= 1 ? '뿌리가 먼저 나오고 그다음 떡잎이 올라왔어요' : '흙 속의 강낭콩', o.cls || '');
  }
  function leaves(p = 0, o = {}) {
    const k = clamp((p - .12) / .8), tl = clamp(k / .7), wilt = clamp((k - .5) / .45);
    return svg(`${soil()}${seedling(400, { root: 130, up: 90 + tl * 50, cot: 1, trueL: tl > 0 ? tl * .9 : 0, wilt })}${chip(400, 62, p >= 1 ? '본잎이 자라고 떡잎은 시들었어요' : k > 0 ? '며칠 뒤…' : '떡잎이 나온 강낭콩', 38)}`, p >= 1 ? '본잎이 자라고 떡잎은 시들었어요' : '떡잎이 두 장 나온 강낭콩', o.cls || '');
  }
  function taller(p = 0, o = {}) {
    const k = clamp((p - .12) / .8), H = 130 + k * 130, x = 400;
    const stem = `<path d="M${x} 346 C ${x - 14} ${f(318 - H * .35)} ${x + 14} ${f(318 - H * .7)} ${x} ${f(318 - H)}" fill="none" stroke="#3f7d2c" stroke-width="14" stroke-linecap="round"/>`;
    const n = 2 + Math.floor(k * 4); let ls = '';
    for (let i = 0; i < n; i++) { const t = (i + 1) / (n + .4), side = i % 2 ? 1 : -1; ls += leafT(x + side * 4, 318 - H * t, side * 62, .62 + k * .2); }
    const bud = p >= 1 ? `<g transform="translate(${x} ${f(318 - H - 6)})">${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0 C 12 -6 11 -22 0 -26 C -11 -22 -12 -6 0 0Z" fill="#fff" stroke="#c7a8c0" stroke-width="2.5"/>`).join('')}<circle r="6" fill="#ffcf33"/></g>` : leafT(x, 318 - H, 0, .45);
    return svg(`${soil()}${root(150, x, 340)}${stem}${ls}${bud}${chip(160, 80, p >= 1 ? '꽃이 피었어요' : k > 0 ? '쑥쑥 자라요' : '어린 강낭콩', 38)}`, p >= 1 ? '강낭콩이 자라 꽃이 피었어요' : '자라는 강낭콩', o.cls || '');
  }
  const stages = () => {
    const cell = (x, y, label, body) => `${panel(x, y, 252, 232)}${body}${chip(x + 126, y + 214, label, 30)}`;
    const mini = (x, y, o) => `<g transform="translate(${x} ${y}) scale(.44) translate(-400 -300)"><path d="M250 306 h300" stroke="#6cae4a" stroke-width="14"/>${seedling(400, o)}</g>`;
    return svg(`${sky()}${cell(12, 12, '씨(콩)', seed(138, 100, 1.5))}${cell(274, 12, '싹(뿌리·떡잎)', mini(400, 112, { root: 120, up: 90, cot: 1 }))}${cell(536, 12, '본잎이 자람', mini(662, 130, { root: 120, up: 160, cot: 1, trueL: .9, wilt: .8 }))}
      ${cell(536, 256, '꽃', `<g transform="translate(662 352)">${[0, 60, 120, 180, 240, 300].map(a => `<path transform="rotate(${a})" d="M0 0 C 30 -18 28 -58 0 -64 C -28 -58 -30 -18 0 0Z" fill="#fff" stroke="#c7a8c0" stroke-width="3"/>`).join('')}<circle r="12" fill="#ffcf33"/></g>`)}
      ${cell(274, 256, '꼬투리(열매)', `<g transform="translate(400 280) scale(.62)" ${RJ}><path d="M-6 0 C 44 10 50 110 6 210 C -34 150 -40 40 -6 0Z" fill="#7ab84e" stroke="#3b7a2e" stroke-width="6"/>${[55, 105, 152].map(y => `<circle cx="4" cy="${y}" r="21" fill="#9ccf6a" stroke="#4d8a35" stroke-width="4"/>`).join('')}</g>`)}
      ${cell(12, 256, '다시 씨', seed(100, 334, .9, -18) + seed(172, 358, .9, 14) + seed(128, 410, .9, 4))}
      ${[['M266 128 h6', 278, 128, 0], ['M528 128 h6', 540, 128, 0]].map(([, x, y, a]) => `<path transform="translate(${x - 8} ${y}) rotate(${a})" d="M12 0 L -8 -13 L -8 13Z" fill="#2a8fd8"/>`).join('')}<path transform="translate(662 250)" d="M0 12 L -13 -8 L 13 -8Z" fill="#2a8fd8"/><path transform="translate(532 372)" d="M-12 0 L 8 -13 L 8 13Z" fill="#2a8fd8"/><path transform="translate(270 372)" d="M-12 0 L 8 -13 L 8 13Z" fill="#2a8fd8"/><path transform="translate(138 250)" d="M0 -12 L -13 8 L 13 8Z" fill="#2a8fd8"/>`, '씨에서 싹, 본잎, 꽃, 꼬투리를 거쳐 다시 씨가 되는 강낭콩의 한살이');
  };
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const dryBean = () => svg(`${sky()}${panel(200, 90, 400, 360)}${seed(400, 260, 3, -8)}${chip(400, 424, '마른 강낭콩', 38)}`, '마른 강낭콩');
  const persimmon = () => svg(`${sky()}<rect y="420" width="800" height="80" fill="#bfe3a0"/><path d="M386 424 C 392 360 386 300 366 250 L 394 280 L 402 230 L 414 280 L 446 244 C 424 300 418 360 426 424Z" fill="#8a5a33" stroke="#5f3d20" stroke-width="5" stroke-linejoin="round"/><path d="M400 60 C 450 50 488 78 494 100 C 550 96 586 140 570 176 C 610 200 594 264 540 268 C 522 306 460 310 430 288 C 400 312 340 310 320 278 C 264 286 222 240 246 200 C 214 170 236 112 298 108 C 306 74 360 52 400 60Z" fill="#4f9d45" stroke="#2f6b2a" stroke-width="5"/>${[[310, 160], [380, 110], [470, 150], [340, 240], [450, 230], [530, 210], [400, 180]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#ff8c2a" stroke="#c25e10" stroke-width="4"/><path d="M${x - 12} ${y - 16} q 12 8 24 0" stroke="#3f7d2c" stroke-width="5" fill="none"/>`).join('')}${chip(160, 78, '감나무', 40)}`, '해마다 열매를 맺는 감나무');
  const Q_MYTH = [
    { q: '친구가 말해요. “마른 콩은 딱딱하니까 <em>죽은 거야</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['마른 콩에 물을 줬더니 어떻게 되었나요?', '죽은 것에서 뿌리가 나올까요?'], why: '맞아요! 마른 콩은 <em>살아 있는 씨</em>예요. 물과 알맞은 따뜻함이 있으면 싹이 터요.', art: s => s ? soak(true, 1) : talk('“마른 콩은', '죽은 거야.”') },
    { q: '친구가 말해요. “강낭콩 <em>꽃</em>은 예쁘기만 하고 하는 일이 없어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['꽃이 진 자리에 무엇이 생겼나요?', '꼬투리 속에는 무엇이 있었나요?'], why: '맞아요! 꽃이 지면 그 자리에 <em>열매(꼬투리)</em>가 생기고 속에 <em>씨</em>가 들어 있어요.', art: s => s ? fruit(1) : talk('“꽃은 예쁘기만 해.', '하는 일이 없어.”') },
  ];
  const Q_PRAC = [
    { q: '강낭콩 씨에서 <em>가장 먼저</em> 나오는 것은?', opts: ['뿌리', '꽃', '본잎'], ans: '뿌리', hints: ['흙 속을 들여다봤던 장면을 떠올려 봐요.', '아래쪽으로 먼저 뻗었어요.'], why: '맞아요! <em>뿌리</em>가 먼저 나와 물을 빨아들여요.', art: s => s ? sprout(1) : dryBean() },
    { q: '강낭콩의 한살이 <em>순서</em>로 알맞은 것은?', opts: ['씨 → 싹 → 꽃 → 열매', '씨 → 꽃 → 싹 → 열매', '싹 → 씨 → 열매 → 꽃'], ans: '씨 → 싹 → 꽃 → 열매', hints: ['꽃은 다 자란 뒤에 피었어요.', '열매는 꽃이 진 자리에 생겼어요.'], why: '맞아요! <em>씨 → 싹 → 꽃 → 열매</em>이고, 열매 속 씨가 다시 싹 터요.', art: s => s ? stages() : dryBean() },
    { q: '콩이 싹 트려면 <em>꼭 있어야 하는</em> 것은?', opts: ['물', '모래', '장난감'], ans: '물', hints: ['두 컵의 다른 점은 무엇이었나요?', '싹이 튼 컵에만 넣은 것이에요.'], why: '맞아요! <em>물</em>이 있어야 싹이 터요. 알맞게 따뜻해야 하기도 해요.', art: s => s ? soak(true, 1) : dryBean() },
    { q: '<em>감나무</em>는 여러 해를 살며 해마다 열매를 맺어요. 이런 식물은?', opts: ['여러해살이 식물', '한해살이 식물', '물에 사는 식물'], ans: '여러해살이 식물', hints: ['강낭콩은 한 해 만에 한살이를 마쳐요.', '여러 해를 사는 식물의 이름이에요.'], why: '맞아요! 강낭콩은 <em>한해살이</em>, 감나무는 <em>여러해살이</em> 식물이에요.', art: () => persimmon() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['마른 콩은 죽어서 아무 일도 없어요', '물을 주면 싹이 터서 자라요', '콩알이 점점 커지기만 해요', '아직 잘 모르겠어요'];
  const PICK = [['Y', '싹이 터요'], ['N', '그대로예요']];
  const PRIOR = [
    { k: 'dry', btn: '🫘 물을 안 주면', q: '마른 솜 위에 콩을 올려 두고 <em>물을 주지 않아요</em>. 며칠 뒤에는?', picks: PICK, whys: ['콩 속에 물이 있으니까', '식물은 물이 있어야 하니까', '씨는 저절로 자라니까', '그냥 그럴 것 같아서'], go: '⏳ 며칠 기다리기', ans: ['N'], ms: 3000, play: p => soak(false, p), result: { name: '물을 안 준 콩', what: '그대로였어요', note: '딱딱한 채였어요' } },
    { k: 'wet', btn: '💧 물을 주면', q: '이번에는 솜에 <em>물을 적셔</em> 줘요. 며칠 뒤에는?', picks: PICK, whys: ['콩 속에 물이 있으니까', '식물은 물이 있어야 하니까', '물에 젖으면 썩을 것 같아서', '그냥 그럴 것 같아서'], go: '💧 물 주고 기다리기', ans: ['Y'], ms: 3600, play: p => soak(true, p), result: { name: '물을 준 콩', what: '싹이 텄어요', note: '부풀더니 뿌리가 나왔어요' } },
  ];
  const HARD = [
    { k: 'first', btn: '🔍 어디부터 나올까?', q: '흙에 심은 콩은 안 보여요. 싹이 틀 때 <em>가장 먼저</em> 나오는 것은?', picks: [['L', '잎'], ['R', '뿌리'], ['S', '줄기']], whys: ['흙 위로 잎이 먼저 보여서', '물을 먼저 빨아들여야 해서', '줄기가 있어야 잎이 달려서', '그냥 그럴 것 같아서'], go: '🔍 흙 속 들여다보기', ans: ['R'], ms: 3800, play: p => sprout(p), result: { name: '싹이 트는 순서', what: '뿌리가 먼저 나왔어요', note: '그다음 떡잎이 올라왔어요' } },
    { k: 'coty', btn: '🌱 떡잎은 어떻게?', q: '처음 나온 두 장의 <em>떡잎</em>은 본잎이 자라면 어떻게 될까요?', picks: [['B', '점점 더 커져요'], ['W', '시들어 떨어져요'], ['F', '꽃이 돼요']], whys: ['잎은 계속 자라니까', '양분을 다 써 버려서', '가장 먼저 나온 것이 꽃이 돼서', '그냥 그럴 것 같아서'], go: '⏳ 며칠 지켜보기', ans: ['W'], ms: 3800, play: p => leaves(p), result: { name: '떡잎', what: '시들고 본잎이 자랐어요', note: '떡잎은 점점 쪼그라들었어요' } },
  ];
  const LAB = [
    { k: 'tall', btn: '📏 더 키워 보기', q: '본잎이 난 강낭콩을 <em>계속 돌보면</em> 어떻게 될까요?', picks: [['K', '키가 크고 잎이 늘어요'], ['S', '그대로 있어요']], whys: ['물과 빛이 있으면 자라서', '이미 다 자란 것 같아서', '식물은 천천히 안 자라서', '그냥 그럴 것 같아서'], go: '⏳ 지켜보기', ans: ['K'], ms: 3600, play: p => taller(p), result: { name: '자라는 강낭콩', what: '키가 크고 잎이 늘고 꽃이 폈어요', note: '물과 빛을 받으며 자라요' } },
    { k: 'pod', btn: '🌸 꽃이 지면', q: '강낭콩 <em>꽃이 지면</em> 그 자리에는?', picks: [['N', '아무것도 안 남아요'], ['F', '꼬투리가 생겨요'], ['L', '새 잎이 나요']], whys: ['꽃은 지면 끝이라서', '콩이 꼬투리에 들어 있어서', '진 자리에 잎이 날 것 같아서', '그냥 그럴 것 같아서'], go: '⏳ 지켜보기', ans: ['F'], ms: 3400, play: p => fruit(p), result: { name: '꽃이 진 자리', what: '꼬투리와 씨가 생겼어요', note: '열매 속에 콩이 들어 있어요' } },
  ];
  const THUMB = { dry: () => soak(false, 1, { cls: 'thumb' }), wet: () => soak(true, 1, { cls: 'thumb' }), first: () => sprout(1, { cls: 'thumb' }), coty: () => leaves(1, { cls: 'thumb' }), tall: () => taller(1, { cls: 'thumb' }), pod: () => fruit(1, { cls: 'thumb' }) };
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  const ALL = [['prior', PRIOR], ['conflict', HARD], ['lab', LAB]];

  window.SROOM.add({
    id: 's3143',
    labStep: 4,
    reviewLabel: '🔍 자라는 강낭콩 다시 보기',
    steps: [
      S_.hook({ art: dryBean, text: () => `${S.name}, 딱딱하고 마른 <em>콩 한 알</em>이 있어요. 이 콩은 살아 있을까? 심으면 무슨 일이 생길까?`, sub: (S.best && S.best.s3132) ? '식물이 물을 어디로 마시는지 해 봤지? 이번에는 씨부터 지켜봐요!' : '콩 한 알이 어떻게 자라는지 끝까지 지켜봐요!' }),
      S_.first({ art: dryBean, q: '마른 콩 한 알은 <em>어떻게</em> 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '두 컵에 콩을 올려요. <em>물</em>을 주고 안 주고, 둘 다 해 봐요.',
        art: () => soak(false, 0), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { why('물을 준 콩은 부풀고 뿌리가 나왔어요. 물을 안 준 콩은 그대로였어요. 마른 콩은 물을 기다리는 살아 있는 씨예요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '흙 속에서는 <em>무슨 일</em>이 생길까요?',
        art: () => sprout(0), thumb: k => THUMB[k](), cases: HARD, readyLabel: '더 키워 보기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '떡잎이 <em>점점 쪼그라든</em> 까닭은 무엇일까요?', opts: ['떡잎 속 양분을 자라는 데 써서', '햇빛이 싫어서', '뿌리가 먹어 버려서'], ans: '떡잎 속 양분을 자라는 데 써서', hints: ['본잎이 아직 없을 때 싹은 무엇으로 자랐을까요?', '떡잎은 도시락 같은 일을 해요.'], why: '맞아요! 싹은 처음에 <em>떡잎 속 양분</em>으로 자라요. 본잎이 양분을 만들면 떡잎은 할 일을 마쳐요.' }, done);
        },
      }),
      S_.trials({
        key: 'lab', head: '강낭콩은 끝에 <em>무엇</em>을 남길까요? 두 가지를 지켜봐요.',
        art: () => taller(0), thumb: k => THUMB[k](), cases: LAB,
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('again', { q: '꼬투리 속의 <em>콩</em>을 다시 심고 물을 주면?', opts: ['다시 싹이 터서 자라요', '아무 일도 없어요', '바로 꽃이 피어요'], ans: '다시 싹이 터서 자라요', hints: ['꼬투리 속 콩도 씨예요.', '처음에 심은 것도 콩이었어요.'], why: '맞아요! 새 씨가 다시 싹 터요. 이렇게 <em>한살이</em>가 되풀이돼요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '씨는 <em>물</em>과 알맞은 따뜻함이 있으면 <em>싹</em>이 터요. 뿌리가 먼저 나와요.',
          '<em>떡잎</em>의 양분으로 자라다가, <em>본잎</em>이 나오면 떡잎은 시들어요.',
          '다 자라면 <em>꽃</em>이 피고, 꽃이 진 자리에 <em>열매(꼬투리)</em>와 <em>씨</em>가 생겨요. 이것이 식물의 <em>한살이</em>예요.',
          '강낭콩처럼 한 해에 한살이를 마치면 <em>한해살이</em>, 감나무처럼 여러 해를 살면 <em>여러해살이</em> 식물이에요.',
        ],
        art: i => [sprout(1), leaves(1), stages(), persimmon()][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: stages, opts: FIRST, q: '<em>콩 한 알</em>이 다시 콩이 되기까지를 <em>내 말로</em> 들려주세요.',
        wonders: ['물이 없으면 씨는 얼마나 기다릴 수 있을까?', '사과씨를 심으면 사과나무가 될까?', '떡잎이 한 장인 식물도 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 콩 한 알의 한살이를 끝까지 지켜봤어요!`,
    qNames: { tq: '떡잎이 쪼그라든 까닭', again: '다시 심으면', m0: '마른 콩은 죽었다?', m1: '꽃은 할 일이 없다?', p0: '먼저 나오는 것', p1: '한살이 순서', p2: '싹 트는 데 필요한 것', p3: '여러해살이' },
    preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '젖은 솜에 콩 두 알을 올려 함께 키우며 날마다 그림 그리기', '밥에 든 콩을 보며 “이 콩은 어디에서 왔을까?”'],
    limits: ['실제로는 싹 트는 데 며칠, 꼬투리가 생기기까지 두세 달이 걸려요.', '씨가 싹 트려면 물 말고도 알맞은 온도와 공기가 필요해요.', '그림의 크기 비율은 실제와 달라요.'],
  });
  window.SROOM._art3143 = { soak, sprout, leaves, taller, stages, dryBean, persimmon };
})();
