/* =========================================================
   과학 탑 「소리의 성질」 방들이 함께 쓰는 그림과 소리 (jaeverse 과학 박재국)
   window.SROOM.sound = { svg, chip, fork, mallet, waves, ping, once, hand, girl }
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label, cls = '') => { const id = 'sn' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  /* 소리굽쇠: (0,0) = 두 갈래가 갈라지는 곳, 갈래는 위로 len. spread = 갈래 끝이 벌어진 정도(떨림) */
  function fork(x, y, o = {}) {
    const len = o.len || 190, w = 34, d = o.spread || 0, flip = o.flip ? -1 : 1;
    const one = (s, op) => `<g opacity="${op}"><path d="M${-w - 9} 0 C ${-w - 9} ${-len * .5} ${f(-w - 9 - s)} ${-len * .8} ${f(-w - 9 - s)} ${-len} M ${w + 9} 0 C ${w + 9} ${-len * .5} ${f(w + 9 + s)} ${-len * .8} ${f(w + 9 + s)} ${-len}" fill="none" stroke="#596776" stroke-width="24" stroke-linecap="round"/><path d="M${-w - 9} 0 C ${-w - 9} ${-len * .5} ${f(-w - 9 - s)} ${-len * .8} ${f(-w - 9 - s)} ${-len} M ${w + 9} 0 C ${w + 9} ${-len * .5} ${f(w + 9 + s)} ${-len * .8} ${f(w + 9 + s)} ${-len}" fill="none" stroke="#c4ced8" stroke-width="15" stroke-linecap="round"/></g>`;
    const base = `<path d="M${-w - 9} -4 C ${-w - 9} 40 ${w + 9} 40 ${w + 9} -4" fill="none" stroke="#596776" stroke-width="24"/><path d="M${-w - 9} -4 C ${-w - 9} 40 ${w + 9} 40 ${w + 9} -4" fill="none" stroke="#c4ced8" stroke-width="15"/><path d="M0 30 V 104" stroke="#596776" stroke-width="22" stroke-linecap="round"/><path d="M0 30 V 104" stroke="#c4ced8" stroke-width="13" stroke-linecap="round"/><circle cy="108" r="14" fill="#c4ced8" stroke="#596776" stroke-width="5"/>`;
    const ghost = o.blur ? one(o.blur, .32) + one(-o.blur, .32) : '';
    return `<g transform="translate(${f(x)} ${f(y)}) scale(1 ${flip})">${ghost}${one(d, 1)}${base}</g>`;
  }
  /* 고무 망치: 머리 가운데 (x,y), a = 손잡이 방향(도) */
  const mallet = (x, y, a = 40) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M10 0 H 150" stroke="#8a5a2b" stroke-width="18" stroke-linecap="round"/><rect x="-26" y="-32" width="52" height="64" rx="18" fill="#4b5563" stroke="#1f2937" stroke-width="5"/><path d="M-10 -20 V 16" stroke="#8b95a5" stroke-width="7" stroke-linecap="round"/></g>`;
  /* 소리가 퍼지는 표시 (둥근 줄). k = 0~1 */
  function waves(x, y, k, o = {}) {
    if (k <= 0) return '';
    const col = o.col || '#2a8fd8', dirs = o.dirs || [-1, 1], r0 = o.r0 || 60;
    return dirs.map(d => [0, 1, 2].map(i => { const r = r0 + i * 34; const a = clamp((k * 3 - i)); return a <= 0 ? '' : `<path d="M${f(x + d * r * .72)} ${f(y - r * .7)} Q ${f(x + d * r * 1.22)} ${f(y)} ${f(x + d * r * .72)} ${f(y + r * .7)}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity="${f(a * (1 - i * .22))}"/>`; }).join('')).join('');
  }
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  /* 한 번만 소리 내기: p 가 at 을 넘는 순간 */
  function once(at = .15) { let last = 1; return (p, fn) => { if (p > at && last <= at) { try { fn(); } catch (e) { } } last = p; }; }
  const ping = (hz, dur = 1.2, vol = .28) => { if (typeof tone === 'function') tone(hz, dur, 'sine', vol); };
  /* 손: 손목이 오른쪽, 손가락이 왼쪽. (0,0) = 검지 끝 근처 */
  const hand = (x, y, s = 1, a = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${s})" ${RJ} fill="#f6cda4" stroke="#b9805a" stroke-width="4"><path d="M12 -12 C 0 -12 0 8 12 8 L 58 10 C 60 10 62 12 60 14 L 20 16 C 6 16 6 36 20 36 L 64 34 C 62 38 58 40 50 40 L 30 42 C 18 44 18 62 32 62 L 74 58 C 96 72 128 72 150 62 L 196 66 L 204 -8 L 156 -22 C 136 -36 112 -40 96 -34 L 62 -18 C 58 -16 52 -12 46 -12Z"/><path d="M96 -34 C 82 -52 62 -58 56 -48 C 50 -38 66 -30 76 -22" /><path d="M60 14 L 76 14 M 64 34 L 78 34" fill="none" stroke-width="3"/><path d="M14 -7 h 12" fill="none" stroke="#e7a582" stroke-width="5"/></g>`;
  /* 여자아이 상반신 (입 벌림 open 0~1) */
  function girl(o = {}) {
    const open = o.open || 0;
    return `<g ${RJ}><path d="M398 40 C 280 36 248 130 256 214 C 260 270 240 320 214 344 C 262 362 306 346 322 316 L 480 316 C 498 346 540 362 588 342 C 560 316 540 270 544 210 C 550 120 506 44 398 40Z" fill="#5a3a2a" stroke="#3b251a" stroke-width="4"/>
      <path d="M232 500 C 238 440 282 408 352 398 C 372 394 366 364 364 330 L 436 330 C 434 364 428 394 448 398 C 518 408 562 440 568 500Z" fill="#f6cda4" stroke="#b9805a" stroke-width="4"/>
      <path d="M232 500 C 238 446 280 414 344 402 C 356 436 444 436 456 402 C 520 414 562 446 568 500Z" fill="#6cc0a8" stroke="#2f7d68" stroke-width="4"/>
      <path d="M298 196 C 298 112 340 92 400 92 C 460 92 502 112 502 196 C 502 284 452 344 400 344 C 348 344 298 284 298 196Z" fill="#f8d4ad" stroke="#b9805a" stroke-width="4"/>
      <path d="M292 210 C 270 110 318 56 400 58 C 484 56 532 112 508 208 C 500 170 482 150 462 126 C 430 162 356 180 314 166 C 304 180 296 192 292 210Z" fill="#5a3a2a" stroke="#3b251a" stroke-width="4"/>
      <path d="M338 216 q 18 -16 36 0 M 426 216 q 18 -16 36 0" fill="none" stroke="#3b251a" stroke-width="6"/>
      <ellipse cx="334" cy="254" rx="20" ry="11" fill="#f4a4a0" opacity=".7" stroke="none"/><ellipse cx="466" cy="254" rx="20" ry="11" fill="#f4a4a0" opacity=".7" stroke="none"/>
      <path d="M396 232 q -8 24 8 26" fill="none" stroke="#c98d66" stroke-width="4"/>
      ${open > .05 ? `<ellipse cx="400" cy="294" rx="${f(12 + open * 9)}" ry="${f(4 + open * 17)}" fill="#8f3b3b" stroke="#6d2626" stroke-width="4"/><ellipse cx="400" cy="${f(298 + open * 9)}" rx="${f(6 + open * 7)}" ry="${f(open * 6)}" fill="#f08a8a" stroke="none"/>` : '<path d="M378 292 q 22 16 44 0" fill="none" stroke="#8f3b3b" stroke-width="6"/>'}</g>`;
  }
  window.SROOM.sound = { svg, chip, fork, mallet, waves, ping, once, hand, girl };
})();
