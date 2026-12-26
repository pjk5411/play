/* =========================================================
   과학 탑 3학년 「사막과 극지방에 사는 동물」(s3125) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과02-02] (2022 개정)
   단원: 동물의 생활 — 특수한 환경에서 사는 동물
   질문(이런 곳에서 어떻게?) → 처음 생각 → 사막·극지방은 어떤 곳(아는 것)
   → 낙타 혹(“물이 들었다”가 안 맞는 장면) → 넓은 발·지방층 실험 → 개념 → 오개념 → 연습 4(사막여우 = 새 상황) → 처음/지금 생각
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'de' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#111827"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
  const leg = (d, w, col, line) => `<path d="${d}" fill="none" stroke="${line}" stroke-width="${w + 6}" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`;

  /* ---------- 동물 (0,0 = 발바닥 가운데, 오른쪽을 봄) ---------- */
  /* h: 혹 크기 (1 = 통통, .25 = 홀쭉) */
  function camel(x, y, sc, h = 1) {
    const top = -168 - 56 * h;
    const pad = px => `<path d="M${px - 16} -2 q16 -14 34 0 q-4 5 -17 4 q-13 1 -17 -4z" fill="#a9763f" stroke="#6b4423" stroke-width="3"/>`;
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      ${leg('M-52 -112 L-62 -62 L-56 -6', 14, '#b98a52', '#6b4423')}${leg('M48 -112 L44 -62 L52 -6', 14, '#b98a52', '#6b4423')}${pad(-54)}${pad(54)}
      <path d="M-82 -132 C-98 -124 -100 -100 -96 -84" fill="none" stroke="#6b4423" stroke-width="7"/><path d="M-96 -86 l-8 16 M-96 -86 l2 17" stroke="#6b4423" stroke-width="5"/>
      <path d="M-86 -130 C-84 -166 -56 -168 -40 -166 C-28 ${-168 - 10 * h} -22 ${top} 0 ${top} C22 ${top} 28 ${-168 - 10 * h} 40 -164 C58 -162 70 -152 78 -156 C96 -168 96 -214 116 -238 C130 -254 156 -250 168 -236 C184 -232 188 -218 180 -210 C168 -204 152 -204 142 -208 C130 -204 124 -180 120 -156 C114 -112 86 -94 48 -92 C16 -84 -34 -90 -60 -96 C-82 -102 -88 -114 -86 -130 Z" fill="#d9a866" stroke="#6b4423" stroke-width="4"/>
      <path d="M124 -246 C118 -266 132 -270 140 -252" fill="#d9a866" stroke="#6b4423" stroke-width="3.5"/>${eye(154, -231, 5)}<path d="M144 -239 q10 -8 22 0 M148 -240 l-3 -8 M156 -242 l0 -9 M163 -240 l4 -8" fill="none" stroke="#3f2a10" stroke-width="2.6"/>
      <path d="M180 -218 q-10 4 -20 2 M176 -229 l5 2" fill="none" stroke="#6b4423" stroke-width="2.6"/>
      ${leg('M-66 -108 L-78 -58 L-74 -6', 16, '#d9a866', '#6b4423')}${leg('M30 -106 L24 -58 L28 -6', 16, '#d9a866', '#6b4423')}${pad(-72)}${pad(30)}</g>`;
  }
  function lizard(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      ${leg('M-20 -20 L-30 -34 L-44 -6 L-56 -4', 7, '#b48a4a', '#5b4420')}${leg('M36 -22 L50 -36 L60 -8 L72 -6', 7, '#b48a4a', '#5b4420')}
      <path d="M-134 -2 C-100 -4 -72 -12 -48 -28 C-30 -46 20 -48 46 -36 C58 -50 86 -50 98 -34 C104 -26 98 -20 88 -18 C74 -16 62 -14 50 -12 C20 0 -20 0 -44 -12 C-70 -4 -104 2 -134 -2 Z" fill="#d3a85e" stroke="#5b4420" stroke-width="4"/>
      <g fill="#8a6a2f"><circle cx="-20" cy="-30" r="5"/><circle cx="6" cy="-34" r="4"/><circle cx="26" cy="-26" r="5"/><circle cx="-58" cy="-17" r="3.5"/></g>${eye(80, -34, 4.5)}
      ${leg('M-12 -14 L-6 -30 L-18 -2 L-28 0', 7, '#d3a85e', '#5b4420')}${leg('M38 -16 L48 -28 L40 -2 L54 0', 7, '#d3a85e', '#5b4420')}</g>`;
  }
  function bear(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      ${leg('M-58 -60 L-64 -14', 30, '#e6e9ee', '#64748b')}${leg('M52 -62 L56 -14', 26, '#e6e9ee', '#64748b')}
      <path d="M-104 -70 C-108 -130 -52 -144 -4 -130 C24 -122 46 -138 72 -132 C84 -154 116 -156 130 -134 C144 -130 164 -122 162 -108 C158 -94 134 -96 120 -92 C108 -78 92 -66 74 -52 C40 -30 -46 -28 -82 -40 C-98 -46 -104 -56 -104 -70 Z" fill="#fbfcfe" stroke="#64748b" stroke-width="4"/>
      <circle cx="90" cy="-146" r="11" fill="#fbfcfe" stroke="#64748b" stroke-width="4"/><ellipse cx="158" cy="-111" rx="8" ry="7" fill="#111827"/>${eye(124, -122, 4.5)}<path d="M150 -98 q-12 3 -24 -1" fill="none" stroke="#64748b" stroke-width="3"/>
      ${leg('M-76 -62 L-86 -12 L-66 -10', 34, '#fbfcfe', '#64748b')}${leg('M36 -58 L30 -12 L50 -10', 30, '#fbfcfe', '#64748b')}
      <path d="M-98 -2 h50 M20 -2 h46" stroke="#64748b" stroke-width="5"/></g>`;
  }
  function penguin(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      <path d="M-22 -10 l-22 10 h34 z M22 -10 l-8 10 h34 z" fill="#f59e0b" stroke="#92400e" stroke-width="3.5"/>
      <path d="M0 -182 C34 -182 40 -148 44 -122 C60 -90 62 -50 46 -26 C32 -6 -32 -6 -46 -26 C-62 -50 -60 -90 -44 -122 C-40 -148 -34 -182 0 -182 Z" fill="#26344d" stroke="#111827" stroke-width="4"/>
      <path d="M4 -144 C26 -142 28 -118 34 -100 C46 -70 46 -40 30 -24 C16 -12 -16 -12 -28 -24 C-40 -42 -36 -76 -24 -104 C-18 -122 -14 -142 4 -144 Z" fill="#fbfcfe"/>
      <path d="M-42 -114 C-62 -90 -76 -62 -76 -44 C-60 -52 -48 -66 -38 -84 Z M44 -114 C62 -92 74 -66 76 -48 C60 -54 50 -68 40 -86 Z" fill="#26344d" stroke="#111827" stroke-width="4"/>
      <circle cx="-4" cy="-156" r="9" fill="#fff"/><circle cx="22" cy="-156" r="8" fill="#fff"/>${eye(-2, -156, 5)}${eye(22, -156, 4.5)}
      <path d="M2 -144 C16 -148 36 -142 46 -136 C32 -130 14 -130 4 -134 Z" fill="#f59e0b" stroke="#92400e" stroke-width="3"/></g>`;
  }
  function fox(x, y, sc) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" ${RJ}>
      ${leg('M-34 -36 L-38 -4', 9, '#d8b27a', '#7c5a2e')}${leg('M28 -36 L32 -4', 9, '#d8b27a', '#7c5a2e')}
      <path d="M-52 -46 C-92 -52 -120 -30 -118 -8 C-96 -6 -70 -18 -50 -30 Z" fill="#e8c48a" stroke="#7c5a2e" stroke-width="3.5"/><path d="M-118 -8 C-112 -20 -104 -24 -96 -22 C-100 -14 -108 -8 -118 -8z" fill="#4b3620"/>
      <path d="M-56 -46 C-52 -72 -14 -72 14 -66 C22 -76 30 -80 40 -80 L60 -62 C58 -38 40 -26 16 -24 C-14 -20 -50 -24 -56 -46 Z" fill="#e8c48a" stroke="#7c5a2e" stroke-width="3.5"/>
      <path d="M34 -92 C16 -116 8 -150 16 -168 C36 -156 50 -126 52 -104 Z M66 -104 C72 -130 90 -158 108 -164 C110 -140 100 -112 82 -92 Z" fill="#e8c48a" stroke="#7c5a2e" stroke-width="3.5"/>
      <path d="M32 -108 C24 -126 20 -144 22 -154 C34 -142 42 -124 44 -108 Z M74 -108 C80 -126 90 -144 100 -152 C100 -134 92 -116 80 -102 Z" fill="#f4b9a8"/>
      <path d="M32 -74 C30 -100 56 -112 76 -104 C90 -96 94 -82 114 -68 C108 -58 88 -56 72 -56 C52 -54 34 -60 32 -74 Z" fill="#f0d3a2" stroke="#7c5a2e" stroke-width="3.5"/>
      <ellipse cx="113" cy="-67" rx="6" ry="5" fill="#111827"/>${eye(72, -82, 5)}
      ${leg('M-44 -34 L-50 -2 L-40 -2', 10, '#e8c48a', '#7c5a2e')}${leg('M16 -32 L14 -2 L24 -2', 10, '#e8c48a', '#7c5a2e')}</g>`;
  }

  /* ---------- 배경 ---------- */
  const desert = () => `<rect width="800" height="500" fill="#fdebc4"/><circle cx="668" cy="80" r="44" fill="#fbbf24"/><path d="M0 300 q150 -80 300 -16 q150 60 300 -24 q110 -36 200 0 v240 H0z" fill="#f2cd86"/><path d="M0 396 q200 -50 400 0 t400 0 v110 H0z" fill="#e8b96a"/><g fill="#4c9f50" stroke="#2f7a38" stroke-width="3"><rect x="722" y="220" width="30" height="130" rx="15"/><path d="M722 272 h-26 q-14 0 -14 -16 v-24 h18 v20 h22z"/></g>`;
  // 바위산의 산양: 뒤로 휜 뿔, 회갈색 털, 흰 목무늬, 짧고 튼튼한 다리와 발굽
  function mountain() {
    const hoof = (x, y) => `<path d="M${x - 11} ${y - 10} h20 l5 12 h-30z" fill="#2f2a26" stroke="#1c1917" stroke-width="3"/>`;
    const legP = (d, x, y, c) => `<path d="${d}" fill="${c}" stroke="#57493c" stroke-width="4"/>${hoof(x, y)}`;
    return svg(`<rect width="800" height="500" fill="#dceefc"/><path d="M0 330 L130 150 L230 260 L380 70 L520 250 L640 140 L800 300 V500 H0Z" fill="#b6c2cf" stroke="#8d9bab" stroke-width="4"/><path d="M340 120 L380 70 L424 126 L398 118 L382 138 L364 116Z" fill="#fff"/><path d="M110 500 L170 420 L250 392 L330 360 L520 356 L590 402 L690 420 L760 500Z" fill="#9a8f84" stroke="#6b6158" stroke-width="5"/><path d="M250 392 L300 470 M520 356 L500 430 L560 500 M690 420 L640 480" fill="none" stroke="#6b6158" stroke-width="4"/>
    <g stroke-linejoin="round" stroke-linecap="round">
      ${legP('M332 280 C326 310 322 330 318 360 L338 362 C344 336 352 316 362 296Z', 328, 362, '#7d6c5c')}
      ${legP('M474 282 C484 308 488 330 486 356 L506 356 C510 328 508 300 500 270Z', 496, 356, '#7d6c5c')}
      <path d="M322 214 C346 186 398 196 434 196 C482 194 524 204 528 240 C532 278 500 298 462 300 C424 304 388 306 354 298 C324 290 308 252 322 214Z" fill="#9c8772" stroke="#57493c" stroke-width="5"/>
      <path d="M524 226 C546 228 552 246 544 262 C538 250 530 244 522 244Z" fill="#5f5045" stroke="#57493c" stroke-width="4"/>
      ${legP('M352 276 C350 306 350 332 352 366 L374 366 C374 338 380 312 392 292Z', 363, 366, '#8f7b68')}
      ${legP('M450 280 C448 308 452 330 456 358 L478 358 C478 332 484 308 496 286Z', 467, 358, '#8f7b68')}
      <path d="M344 208 C330 180 316 160 296 150 C280 138 262 140 250 154 C238 168 224 186 222 196 C222 210 240 214 256 208 C270 204 278 208 286 224 C296 248 314 264 336 268 C356 252 360 228 344 208Z" fill="#9c8772" stroke="#57493c" stroke-width="5"/>
      <path d="M286 224 C292 244 306 258 322 264 C312 244 310 232 312 220 C304 226 294 228 286 224Z" fill="#f5f0e6"/>
      <path d="M274 146 C270 114 284 94 312 88 C296 104 290 122 290 146Z" fill="#3f3631" stroke="#1c1917" stroke-width="3.5"/>
      <path d="M262 146 C254 118 262 98 284 84 C274 104 274 122 278 144Z" fill="#4a403a" stroke="#1c1917" stroke-width="3.5"/>
      <path d="M294 156 C312 140 332 142 338 152 C326 166 310 170 298 166Z" fill="#8f7b68" stroke="#57493c" stroke-width="4"/>
      <ellipse cx="262" cy="172" rx="7" ry="9" fill="#1c1917"/><circle cx="264" cy="169" r="2.4" fill="#fff"/>
      <path d="M224 192 q8 -6 16 -2 M226 204 q10 4 20 0" fill="none" stroke="#3f3631" stroke-width="3.5"/>
      <path d="M356 218 q34 -12 70 -6 M392 278 q30 8 60 0" fill="none" stroke="#7d6c5c" stroke-width="4"/></g>`, '바위산에 서 있는 산양');
  }
  const polar = () => `<rect width="800" height="500" fill="#dbeeff"/><path d="M0 290 l120 -110 l90 70 l110 -96 l140 120 l110 -70 l230 100 v220 H0z" fill="#f4f8fc" stroke="#c7dbee" stroke-width="3"/><rect y="330" width="800" height="170" fill="#fff"/><path d="M0 420 q200 -34 400 0 t400 0 v80 H0z" fill="#e6eef6"/>`;
  const both = (o = {}) => svg(`<svg x="4" y="70" width="394" height="360" viewBox="140 40 520 475" preserveAspectRatio="xMidYMid slice">${desert()}${camel(380, 450, 1.25)}${lizard(560, 470, .9)}</svg><svg x="402" y="70" width="394" height="360" viewBox="140 40 520 475" preserveAspectRatio="xMidYMid slice">${polar()}${bear(300, 440, 1.15)}${penguin(578, 448, .95)}</svg>${chip(201, 476, '사막', 40)}${chip(599, 476, '극지방', 40)}`, '사막의 낙타와 도마뱀, 극지방의 북극곰과 펭귄', o.cls || '');
  const desertOne = (o = {}) => svg(`${desert()}${camel(330, 452, 1.3)}${lizard(620, 460, 1.1)}`, '사막의 낙타와 도마뱀', o.cls || '');
  const polarOne = (o = {}) => svg(`${polar()}${bear(270, 440, 1.45)}${penguin(648, 446, 1.2)}`, '극지방의 북극곰과 펭귄', o.cls || '');
  /* 사막·극지방은 어떤 곳 */
  function placeScene(k, p = 0, o = {}) {
    if (k === 'desert') {
      const q = clamp((p - .1) / .8);
      return svg(`${desert()}<g stroke="#f59e0b" stroke-width="8" stroke-linecap="round" opacity="${q}">${[0, 1, 2, 3, 4].map(i => `<path d="M${610 - i * 62} ${130 + i * 18} l-30 46"/>`).join('')}</g>${p > .7 ? chip(280, 90, '덥고, 비가 아주 적어요', 40, '#b45309') + chip(280, 144, '모래와 바위가 많아요', 34) : ''}`, '사막', o.cls || '');
    }
    const flakes = p > .1 ? Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 137) % 780 + 10}" cy="${(i * 71 + p * 420) % 320 + 10}" r="${4 + i % 3}" fill="#fff" stroke="#93c5fd" stroke-width="1.5"/>`).join('') : '';
    return svg(`${polar()}${flakes}${p > .7 ? chip(400, 90, '아주 춥고, 눈과 얼음이 많아요', 40, '#1d4ed8') : ''}`, '극지방', o.cls || '');
  }
  /* 낙타 혹 실험 */
  function humpScene(k, p = 0, o = {}) {
    const q = clamp((p - .12) / .7);
    if (k === 'hungry') {
      const day = Math.round(q * 3), h = 1 - .75 * q;
      return svg(`${desert()}${camel(360, 462, 1.45, h)}${p > .1 ? chip(140, 66, q < 1 ? (day ? `먹지 못한 날: ${day}` : '먹이가 없어요') : '오랫동안 못 먹으면', 34, '#b91c1c') : ''}${p >= 1 ? chip(360, 70, '혹이 작아져요', 40, '#b91c1c') : ''}`, p >= 1 ? '혹이 작아진 낙타' : '낙타', o.cls || '');
    }
    const level = 150 + 24 * q;
    const trough = `<g ${RJ}><path d="M652 196 V466" stroke="#6b4423" stroke-width="22"/><path d="M652 196 V466" stroke="#a9763f" stroke-width="13"/><path d="M572 140 H724 L706 196 Q702 204 692 204 H602 Q592 204 589 196 Z" fill="#b98a52" stroke="#6b4423" stroke-width="5"/><path d="M584 ${level} H713 L704 192 Q702 196 696 196 H598 Q593 196 592 192 Z" fill="#60a5fa"/></g>`;
    return svg(`${desert()}${camel(340, 462, 1.45, 1)}${trough}${p > .1 && p < 1 ? chip(668, 110, '꿀꺽꿀꺽', 34, '#1d4ed8') : ''}${p >= 1 ? chip(270, 70, '물을 마셔도 혹은 그대로', 40, '#1d4ed8') : ''}`, p >= 1 ? '물을 마셔도 혹 크기는 그대로인 낙타' : '물을 마시는 낙타', o.cls || '');
  }
  /* 모래 위의 발: 같은 무게, 다른 넓이 */
  function sandScene(wide, p = 0, o = {}) {
    const q = clamp((p - .12) / .6), depth = (wide ? 16 : 72) * q, w = wide ? 190 : 56, footY = 318 + depth;
    const surface = `M0 318 H${400 - w / 2 - 18} Q${400 - w / 2 - 4} ${318 - depth * .18} ${400 - w / 2} ${footY} H${400 + w / 2} Q${400 + w / 2 + 4} ${318 - depth * .18} ${400 + w / 2 + 18} 318 H800 V500 H0 Z`;
    const foot = `<g ${RJ}><path d="M382 ${footY - 160} h36 v${160 - 28} h-36z" fill="#b98a52" stroke="#6b4423" stroke-width="4"/><path d="M${400 - w / 2} ${footY} Q${400 - w / 2} ${footY - 34} ${400 - w / 4} ${footY - 32} H${400 + w / 4} Q${400 + w / 2} ${footY - 34} ${400 + w / 2} ${footY} Z" fill="#a9763f" stroke="#6b4423" stroke-width="4"/>
      <rect x="338" y="${footY - 244}" width="124" height="86" rx="14" fill="#64748b" stroke="#1f2937" stroke-width="4"/>${chip(400, footY - 190, '같은 무게', 24)}</g>`;
    return svg(`<rect width="800" height="500" fill="#fdebc4"/><path d="${surface}" fill="#e8b96a" stroke="#b9843c" stroke-width="4"/><path d="M40 318 H760" stroke="#92400e" stroke-width="3" stroke-dasharray="10 12" opacity=".7"/>${foot}${chip(140, 80, wide ? '넓은 발바닥' : '좁은 발바닥', 38)}${p >= 1 ? chip(640, 420, wide ? '조금 빠져요' : '푹 빠져요', 38, '#b91c1c') : ''}`, (wide ? '넓은 발바닥' : '좁은 발바닥') + (p >= 1 ? (wide ? ': 조금 빠짐' : ': 많이 빠짐') : ''), o.cls || '');
  }
  /* 얼음물 속의 손: 지방층 장갑 */
  function gloveScene(p = 0, o = {}) {
    const q = clamp((p - .12) / .75);
    const hand = (cx, fat) => {
      const glove = `M${cx - 48} 120 C${cx - 50} 200 ${cx - 56} 250 ${cx - 52} 292 C${cx - 74} 276 ${cx - 98} 262 ${cx - 100} 284 C${cx - 90} 306 ${cx - 66} 326 ${cx - 52} 344 C${cx - 48} 380 ${cx - 46} 404 ${cx - 32} 408 C${cx - 18} 410 ${cx - 20} 388 ${cx - 18} 372 C${cx - 18} 400 ${cx - 14} 428 ${cx} 428 C${cx + 14} 428 ${cx + 12} 398 ${cx + 12} 374 C${cx + 14} 398 ${cx + 18} 420 ${cx + 32} 418 C${cx + 46} 416 ${cx + 42} 388 ${cx + 40} 366 C${cx + 46} 386 ${cx + 56} 396 ${cx + 64} 388 C${cx + 72} 372 ${cx + 56} 330 ${cx + 54} 292 C${cx + 52} 240 ${cx + 46} 190 ${cx + 46} 120 Z`;
      return `<g ${RJ}>${fat ? `<path d="${glove}" fill="#fff7d6" stroke="#eab308" stroke-width="34"/>` : ''}<path d="${glove}" fill="#f8cfa6" stroke="#b9784a" stroke-width="4"/><path d="M${cx - 12} 404 q12 -10 24 0 M${cx + 20} 396 q10 -8 20 -2 M${cx - 42} 386 q10 -8 20 -2" fill="none" stroke="#b9784a" stroke-width="2.5"/></g>`;
    };
    const heat = (cx, n, far) => q > 0 ? Array.from({ length: n }, (_, i) => { const s = i % 2 ? 1 : -1, yy = 250 + Math.floor(i / 2) * 56, x0 = cx + s * far; return `<path d="M${x0} ${yy} h${s * 40} m${-s * 12} -10 l${s * 12} 10 l${-s * 12} 10" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="${q}"/>`; }).join('') : '';
    return svg(`<rect width="800" height="500" fill="#eaf6ff"/><path d="M70 200 H730 V452 q0 26 -26 26 H96 q-26 0 -26 -26 Z" fill="#a5d8f6" stroke="#3b82c4" stroke-width="5"/>${hand(230, false)}${hand(570, true)}<rect x="74" y="202" width="652" height="272" fill="#38a0e8" opacity=".14"/>
      ${[[110, 222], [380, 226], [420, 300], [682, 218], [372, 420]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="36" rx="9" fill="#fff" stroke="#93c5fd" stroke-width="3" opacity=".9"/>`).join('')}
      ${heat(230, 6, 88)}${heat(570, 2, 100)}${chip(230, 64, '맨손', 36)}${chip(570, 64, '지방층을 두른 손', 34)}${p >= 1 ? chip(230, 110, '금방 차가워져요', 30, '#b91c1c') + chip(570, 110, '천천히 차가워져요', 30, '#047857') : ''}`, p >= 1 ? '지방층을 두른 손은 천천히 차가워짐' : '얼음물에 넣은 두 손', o.cls || '');
  }

  /* ---------- 오개념·연습 ---------- */
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const penguinSwim = () => svg(`<rect width="800" height="500" fill="#d9f0ff"/><rect y="110" width="800" height="390" fill="#3f9fe0"/><path d="M0 110 q25 -9 50 0 ${'t50 0 '.repeat(15)}" fill="none" stroke="#fff" stroke-width="5"/><g transform="translate(400 300) rotate(72)">${penguin(0, 92, 1.5)}</g><g fill="#fff" opacity=".8"><circle cx="190" cy="270" r="10"/><circle cx="150" cy="310" r="7"/><circle cx="210" cy="340" r="8"/></g>${chip(400, 466, '날개를 저어 헤엄쳐요', 36, '#fff').replace('stroke="#fff"', 'stroke="#1e3a5f"')}`, '날개로 헤엄치는 펭귄');
  const foxArt = () => svg(`${desert()}${fox(390, 452, 2.2)}`, '귀가 큰 사막 동물');
  const Q_MYTH = [
    { q: '친구가 말해요. “낙타의 <em>혹</em>에는 <em>물</em>이 가득 들어 있어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['물을 마셨을 때 혹이 커졌나요?', '못 먹었을 때 혹은 어떻게 되었나요?'], why: '맞아요! 혹에는 <em>지방(양분)</em>이 저장돼 있어요. 먹지 못할 때 써서 작아져요.', art: s => s ? humpScene('hungry', 1) : talk('“낙타의 혹에는', '물이 가득 들어 있어.”') },
    { q: '친구가 말해요. “펭귄은 날개가 있으니까 <em>하늘을 날아</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['펭귄이 사는 곳을 떠올려 봐요. 바다에서 무엇을 먹을까요?', '날개가 짧고 납작해요.'], why: '맞아요! 펭귄은 하늘을 날지 못해요. 날개는 <em>물속에서 헤엄</em>칠 때 써요.', art: s => s ? penguinSwim() : talk('“펭귄은 날개가 있으니까', '하늘을 날아.”') },
  ];
  const Q_PRAC = [
    { q: '낙타가 <em>모래 위</em>를 잘 걸을 수 있는 까닭은?', opts: ['발바닥이 넓어서 덜 빠져요', '혹이 있어서 가벼워져요', '다리가 여섯 개라서'], ans: '발바닥이 넓어서 덜 빠져요', hints: ['모래 실험을 떠올려 봐요.', '어느 발이 조금만 빠졌나요?'], why: '맞아요! <em>넓은 발바닥</em>은 모래에 덜 빠져요.', art: () => desertOne() },
    { q: '북극곰이 <em>추운 곳</em>에서 살 수 있는 까닭은?', opts: ['두꺼운 털과 지방층이 있어서', '혹에 물이 있어서', '귀가 아주 커서'], ans: '두꺼운 털과 지방층이 있어서', hints: ['얼음물 실험을 떠올려 봐요.', '따뜻함이 천천히 빠져나가게 하는 것은?'], why: '맞아요! <em>두꺼운 털과 지방층</em> 덕분에 몸의 따뜻함이 천천히 빠져나가요.', art: () => polarOne() },
    { q: '처음 보는 동물이에요. <em>귀가 아주 커서</em> 몸의 열을 잘 내보내요. 어떤 곳에서 살기에 알맞을까요?', opts: ['더운 사막', '추운 극지방', '깊은 바다'], ans: '더운 사막', hints: ['열을 내보내야 좋은 곳은 더운 곳일까요, 추운 곳일까요?', '추운 곳에서는 열을 지켜야 해요.'], why: '맞아요! 이 동물은 <em>사막여우</em>예요. 큰 귀로 몸의 열을 내보내 더위를 견뎌요.', art: () => foxArt() },
    { q: '사막과 극지방에서도 동물이 살 수 있는 까닭은?', opts: ['그곳에 알맞은 몸과 생활 방법이 있어서', '모든 동물은 어디서나 살 수 있어서', '사람이 옷을 입혀 줘서'], ans: '그곳에 알맞은 몸과 생활 방법이 있어서', hints: ['낙타, 도마뱀, 북극곰, 펭귄을 떠올려 봐요.', '저마다 몸에 어떤 특징이 있었나요?'], why: '맞아요! 저마다 <em>사는 곳에 알맞은</em> 몸과 생활 방법이 있어요.', art: () => both() },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['그곳에 알맞은 몸을 가지고 있어서', '더위와 추위를 꾹 참아서', '그런 곳에는 동물이 살 수 없어요', '아직 잘 모르겠어요'];
  const PLACE = [
    { k: 'desert', btn: '🏜️ 사막은 어떤 곳?', q: '<em>사막</em>은 어떤 곳일까요?', picks: [['H', '덥고 비가 적은 곳'], ['C', '춥고 눈이 많은 곳'], ['R', '비가 자주 오는 숲']], whys: ['그림이나 영상에서 봐서', '모래가 많다고 들어서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['H'], ms: 2400, play: p => placeScene('desert', p), result: { name: '사막', what: '덥고 비가 아주 적어요', note: '먹이와 물을 구하기 어려워요' } },
    { k: 'polar', btn: '🧊 극지방은 어떤 곳?', q: '<em>극지방</em>(북극·남극)은 어떤 곳일까요?', picks: [['H', '덥고 비가 적은 곳'], ['C', '춥고 눈과 얼음이 많은 곳'], ['R', '비가 자주 오는 숲']], whys: ['그림이나 영상에서 봐서', '북극곰이 산다고 들어서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['C'], ms: 2400, play: p => placeScene('polar', p), result: { name: '극지방', what: '아주 춥고 눈과 얼음이 많아요', note: '몸의 따뜻함을 지켜야 해요' } },
  ];
  const HUMP = [
    { k: 'hungry', btn: '🐪 오랫동안 못 먹으면', q: '낙타가 <em>오랫동안 먹지 못하면</em> 등의 혹은 어떻게 될까요?', picks: [['S', '그대로예요'], ['D', '작아져요'], ['U', '커져요']], whys: ['혹에 물이 들어 있으니까', '혹에 든 것을 꺼내 쓰니까', '혹은 뼈라서', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['D'], ms: 3400, play: p => humpScene('hungry', p), result: { name: '오랫동안 못 먹으면', what: '혹이 작아져요', note: '혹에 저장한 지방을 써요' } },
    { k: 'water', btn: '💧 물을 많이 마시면', q: '낙타가 <em>물을 많이 마시면</em> 혹은 어떻게 될까요?', picks: [['S', '크기가 그대로예요'], ['U', '풍선처럼 커져요'], ['D', '작아져요']], whys: ['물은 혹으로 가니까', '혹은 물주머니가 아니라서', '배가 먼저 부르니까', '그냥 그럴 것 같아서'], go: '🔎 살펴보기', ans: ['S'], ms: 3200, play: p => humpScene('water', p), result: { name: '물을 많이 마시면', what: '혹은 그대로예요', note: '혹은 물주머니가 아니에요' } },
  ];
  const TRY = [
    { k: 'narrow', btn: '🦶 좁은 발로 모래에', q: '<em>좁은 발</em>로 모래를 누르면 어떻게 될까요?', picks: [['deep', '푹 빠져요'], ['little', '조금만 빠져요'], ['none', '안 빠져요']], whys: ['모래는 부드러워서', '좁은 곳만 눌려서', '그냥 그럴 것 같아서'], go: '🔎 올려 보기', ans: ['deep'], ms: 2600, play: p => sandScene(false, p), result: { name: '좁은 발', what: '모래에 푹 빠져요', note: '같은 무게예요' } },
    { k: 'wide', btn: '🐪 넓은 발로 모래에', q: '무게는 같고 발바닥만 <em>넓게</em> 하면?', picks: [['deep', '더 푹 빠져요'], ['little', '조금만 빠져요'], ['same', '똑같이 빠져요']], whys: ['넓은 곳이 함께 받쳐 줘서', '발이 커서 무거워져서', '무게가 같으니까', '그냥 그럴 것 같아서'], go: '🔎 올려 보기', ans: ['little'], ms: 2600, play: p => sandScene(true, p), result: { name: '넓은 발', what: '모래에 조금만 빠져요', note: '낙타의 발바닥이 넓어요' } },
    { k: 'glove', btn: '🧊 얼음물과 지방층', q: '한 손에는 <em>지방층</em>을 두르고, 두 손을 <em>얼음물</em>에 넣으면?', picks: [['fat', '지방층 손이 덜 차가워요'], ['bare', '맨손이 덜 차가워요'], ['same', '둘이 똑같아요']], whys: ['지방층이 감싸 줘서', '지방은 차가워서', '물 온도가 같으니까', '그냥 그럴 것 같아서'], go: '🔎 넣어 보기', ans: ['fat'], ms: 3200, play: p => gloveScene(p), result: { name: '지방층을 두른 손', what: '천천히 차가워져요', note: '따뜻함이 천천히 빠져나가요' } },
  ];
  const THUMB = { desert: () => placeScene('desert', 1, { cls: 'thumb' }), polar: () => placeScene('polar', 1, { cls: 'thumb' }), hungry: () => humpScene('hungry', 1, { cls: 'thumb' }), water: () => humpScene('water', 1, { cls: 'thumb' }), narrow: () => sandScene(false, 1, { cls: 'thumb' }), wide: () => sandScene(true, 1, { cls: 'thumb' }), glove: () => gloveScene(1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3125',
    labStep: 4,
    reviewLabel: '🔍 발·지방층 실험 다시 보기',
    steps: [
      S_.hook({ art: () => both(), text: () => `${S.name}, 뜨겁고 메마른 <em>사막</em>, 꽁꽁 언 <em>극지방</em>! 이런 곳에서 동물은 어떻게 살까요?`, sub: '낙타의 혹부터 북극곰의 몸까지 파헤쳐 봐요!' }),
      S_.first({ art: () => both(), q: '아주 덥거나 추운 곳에서 동물이 살 수 있는 까닭은?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 두 곳이 <em>어떤 곳</em>인지 살펴봐요.',
        art: () => both(), thumb: k => THUMB[k](), cases: PLACE,
        after: done => { const t = '사막은 덥고 메마르고, 극지방은 아주 추워요. 둘 다 살기 어려운 곳이에요. 그런데도 동물이 살아요!'; api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', head: '낙타 등의 <em>혹</em>에는 무엇이 들었을까요? 두 가지를 살펴봐요.',
        art: () => desertOne(), thumb: k => THUMB[k](), cases: HUMP, readyLabel: '발과 지방층 실험하기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('hump', { q: '두 결과를 보면, 낙타의 <em>혹</em>에 든 것은?', opts: ['물', '지방(양분)', '공기'], ans: '지방(양분)', hints: ['물을 마셔도 혹이 커지지 않았어요.', '먹지 못하면 혹이 작아졌어요. 먹이 대신 쓰는 것은?'], why: '맞아요! 혹에는 <em>지방</em>이 저장돼 있어요. 먹이가 없을 때 이 양분을 써요.' }, done);
        },
      }),
      S_.trials({
        key: 'try', head: '이런 몸은 왜 좋을까요? <em>세 가지</em>를 모두 실험해요.',
        art: () => both(), thumb: k => THUMB[k](), cases: TRY, readyLabel: '정리하러 가기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('body', { q: '실험으로 알 수 있는 것은?', opts: ['몸의 생김새는 사는 것과 상관없어요', '넓은 발과 지방층은 그곳에서 살아가는 데 도움이 돼요', '지방층은 몸을 차갑게 해요'], ans: '넓은 발과 지방층은 그곳에서 살아가는 데 도움이 돼요', hints: ['넓은 발은 모래에 어떻게 되었나요?', '지방층을 두른 손은 어땠나요?'], why: '맞아요! <em>넓은 발</em>은 모래나 눈에 덜 빠지게 하고, <em>지방층</em>은 따뜻함을 지켜 줘요.' }, done);
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '<em>낙타</em>는 혹에 지방을 저장하고, 넓은 발바닥으로 모래 위를 걸어요. 긴 속눈썹은 모래를 막아 줘요.',
          '<em>사막 도마뱀</em>은 한낮의 더위를 피해 땅속이나 그늘에 숨기도 해요.',
          '<em>북극곰</em>(북극)과 <em>펭귄</em>(남극 쪽)은 털·깃털과 두꺼운 지방층으로 추위를 견뎌요.',
          '동물은 저마다 <em>사는 곳에 알맞은</em> 몸과 생활 방법이 있어요.',
          '높고 바위가 많은 <em>산악 지형</em>에는 <em>산양</em>이 살아요. 발굽 바닥이 말랑해서 바위에서 잘 미끄러지지 않고, 털색이 바위와 비슷해요.',
        ],
        art: i => [desertOne(), svg(`${desert()}${lizard(400, 430, 2.6)}`, '사막 도마뱀'), polarOne(), both(), mountain()][i],
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => both(), opts: FIRST, q: '사막이나 극지방에서 동물이 살 수 있는 까닭을 <em>내 말로</em> 설명해 봐요.',
        wonders: ['북극곰의 털은 정말 흰색일까?', '낙타는 물 없이 며칠을 버틸까?', '펭귄은 왜 모여 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 사막과 극지방 동물의 비밀을 알아냈어요!`,
    qNames: { hump: '낙타 혹', body: '넓은 발·지방층', m0: '혹에 물?', m1: '펭귄이 날까?', p0: '모래 위 걷기', p1: '북극곰의 추위 견디기', p2: '사막여우 귀', p3: '사는 곳과 몸' },
    preds: rec => [['prior', PLACE], ['conflict', HUMP], ['try', TRY]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '베개처럼 부드러운 곳을 손가락 하나로, 손바닥으로 눌러 보고 어느 쪽이 더 들어가는지 견주어 보기', '“더운 곳에 사는 동물과 추운 곳에 사는 동물은 몸이 어떻게 다를까?”'],
    limits: ['낙타의 혹은 오래 굶어야 눈에 띄게 작아져요. 그림은 빠르게 줄여서 보여 줘요.', '발 실험은 같은 무게를 좁은 발과 넓은 발에 올린 모형이에요.', '얼음물 실험의 빨간 화살표는 손의 따뜻함(열)이 물로 빠져나가는 것을 나타내요. 직접 해 볼 때는 어른과 함께 짧게 하세요.'],
  });
  window.SROOM._art3125 = { camel, lizard, bear, penguin, fox, both, desertOne, polarOne, placeScene, humpScene, sandScene, gloveScene, penguinSwim, foxArt };
})();
