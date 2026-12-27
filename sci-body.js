/* =========================================================
   과학 탑 5학년 1학기 「우리 몸의 구조와 기능」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-1 지도서(2022 개정) 4단원(310~377쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 콩팥의 재흡수와 세부 구조는 지도서가
   다루지 말라고 한 내용이라 넣지 않음. 1차시 인형 만들기는 앱 활동에서 뺌.
   s5141 [6과04-01] 뼈와 근육 (2차시)
   s5142 [6과04-01] 팔이 움직이는 원리 (3차시)
   s5143 [6과04-02] 음식물이 가는 길 (4차시)
   s5144 [6과04-02] 온몸을 도는 혈액 (5차시)
   s5145 [6과04-02] 숨 쉬는 길 (6차시)
   s5146 [6과04-02] 노폐물 내보내기 (7차시)
   s5147 [6과04-02] 운동하면 생기는 일 (8차시)
   s5148 [6과04-03] 건강 지키기 (9~11차시)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = p => p * p * (3 - 2 * p);
  const lerp = (a, b, t) => a + (b - a) * t;
  let uid = 0;
  const nid = () => 'bd' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 34, x = 400, y = 482) => chip(x, y, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="44" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="44" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const DK = '아직 잘 모르겠어요';
  const list = (title, lines, label) => svg(`${day('#fff7e0')}${chip(400, 110, title, 50, '#c2255c')}${lines.map((t, i) => chip(400, 220 + i * 90, t, 40)).join('')}`, label || title);

  /* ---------- 공통 그림: 몸 ---------- */
  const SKIN = '#ffd9b8', SKINE = '#c98b63', HAIR = '#4a2f23';
  // 머리와 윗몸 (앞모습). back=true 이면 뒷모습
  const torso = (back = false, shirt = false) => `<g ${RJ}>
    <path d="M378 112 C378 132 374 142 362 148 C330 156 296 160 282 190 C268 222 256 300 246 390 C243 412 270 420 278 398 C290 340 300 290 314 252 C318 300 322 340 320 372 C316 420 308 462 304 510 H496 C492 462 484 420 480 372 C478 340 482 300 486 252 C500 290 510 340 522 398 C530 420 557 412 554 390 C544 300 532 222 518 190 C504 160 470 156 438 148 C426 142 422 132 422 112Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/>
    ${shirt ? `<path d="M362 148 C330 156 296 160 282 190 C274 208 268 236 264 262 L306 272 L316 246 C320 300 322 340 320 372 L312 440 H488 L480 372 C478 340 480 300 484 246 L494 272 L536 262 C532 236 526 208 518 190 C504 160 470 156 438 148 C420 168 380 168 362 148Z" fill="#8ec5ff" stroke="#2f74c0" stroke-width="4"/>` : ''}
    <path d="M346 58 C346 14 374 4 400 4 C426 4 454 14 454 58 C454 100 428 124 400 124 C372 124 346 100 346 58Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/>
    ${back ? `<path d="M344 66 C336 14 372 0 400 0 C430 0 464 14 456 66 C456 92 446 108 436 112 C420 120 380 120 364 112 C354 108 344 92 344 66Z" fill="${HAIR}"/><path d="M400 8 C392 40 392 70 400 108" fill="none" stroke="#6b4636" stroke-width="3"/>` :
      `<path d="M344 62 C338 16 372 0 400 0 C430 0 462 16 456 62 C446 40 436 34 424 32 C404 44 372 44 356 34 C350 40 346 50 344 62Z" fill="${HAIR}"/>
      <ellipse cx="380" cy="62" rx="5" ry="7" fill="#33241c"/><ellipse cx="420" cy="62" rx="5" ry="7" fill="#33241c"/>
      <path d="M399 70 q-6 12 3 13" fill="none" stroke="${SKINE}" stroke-width="3"/><path d="M386 96 q14 10 28 0" fill="none" stroke="#a5494a" stroke-width="4"/>`}
  </g>`;
  // 온몸 (작게 서 있는 모습): 가운데 x, 위 y
  const kid = (x, y, s = 1, extra = '', oneArm = false) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}>
    <path d="M-30 318 C-34 360 -36 396 -36 436 H-12 C-8 396 -4 360 0 330 C4 360 8 396 12 436 H36 C36 396 34 360 30 318Z" fill="#5c7cfa" stroke="#364fc7" stroke-width="4"/>
    <path d="M-38 436 q-18 4 -18 16 h46 v-16z M38 436 q18 4 18 16 h-46 v-16z" fill="#495057" stroke="#212529" stroke-width="3"/>
    <path d="M-42 136 C-68 160 -80 222 -86 284 C-94 296 -92 318 -80 322 C-70 324 -66 314 -68 306 C-62 312 -56 304 -60 298 L-66 284 C-60 242 -48 212 -32 186Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/><path d="M-84 306 l1 12 M-76 307 l1 13" fill="none" stroke="${SKINE}" stroke-width="2.5"/>
    ${oneArm ? '' : `<path d="M42 136 C68 160 80 222 86 284 C94 296 92 318 80 322 C70 324 66 314 68 306 C62 312 56 304 60 298 L66 284 C60 242 48 212 32 186Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/><path d="M84 306 l-1 12 M76 307 l-1 13" fill="none" stroke="${SKINE}" stroke-width="2.5"/>`}
    <path d="M-20 116 C-44 122 -52 134 -52 158 L-34 188 C-34 236 -36 282 -34 322 H34 C36 282 34 236 34 188 L52 158 C52 134 44 122 20 116Z" fill="#a5d8ff" stroke="#2f74c0" stroke-width="4"/>
    <rect x="-12" y="92" width="24" height="30" rx="8" fill="${SKIN}" stroke="${SKINE}" stroke-width="3"/>
    <path d="M-46 50 C-46 10 -22 0 0 0 C22 0 46 10 46 50 C46 86 24 104 0 104 C-24 104 -46 86 -46 50Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/>
    <path d="M-48 52 C-52 10 -26 -4 0 -4 C28 -4 52 10 48 52 C38 34 30 28 20 28 C4 38 -24 38 -36 28 C-42 34 -46 42 -48 52Z" fill="${HAIR}"/>
    <ellipse cx="-16" cy="52" rx="4" ry="6" fill="#33241c"/><ellipse cx="16" cy="52" rx="4" ry="6" fill="#33241c"/><path d="M-12 76 q12 9 24 0" fill="none" stroke="#a5494a" stroke-width="4"/>${extra}</g>`;
  // 뼈 하나: 양끝이 둥글고 가운데가 가는 모양
  const bone = (x1, y1, x2, y2, w, col = '#fff6e0', edge = '#b99a63') => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx) * 180 / Math.PI, h = w / 2, m = w * .28;
    return `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(a)})" ${RJ}><path d="M${f(h * .2)} ${f(-h)} C${f(h * 1.4)} ${f(-h)} ${f(h * 1.2)} ${f(-m)} ${f(L * .3)} ${f(-m)} L${f(L * .7)} ${f(-m)} C${f(L - h * 1.2)} ${f(-m)} ${f(L - h * 1.4)} ${f(-h)} ${f(L - h * .2)} ${f(-h)} C${f(L + h * .7)} ${f(-h)} ${f(L + h * .3)} 0 ${f(L)} 0 C${f(L + h * .3)} 0 ${f(L + h * .7)} ${f(h)} ${f(L - h * .2)} ${f(h)} C${f(L - h * 1.4)} ${f(h)} ${f(L - h * 1.2)} ${f(m)} ${f(L * .7)} ${f(m)} L${f(L * .3)} ${f(m)} C${f(h * 1.2)} ${f(m)} ${f(h * 1.4)} ${f(h)} ${f(h * .2)} ${f(h)} C${f(-h * .7)} ${f(h)} ${f(-h * .3)} 0 0 0 C${f(-h * .3)} 0 ${f(-h * .7)} ${f(-h)} ${f(h * .2)} ${f(-h)}Z" fill="${col}" stroke="${edge}" stroke-width="${f(Math.max(2, w * .08))}"/></g>`;
  };
  // 근육: 두 점 사이의 가운데가 볼록한 모양
  const muscle = (x1, y1, x2, y2, w, bulge = 0, col = '#e8646c', edge = '#a8323b') => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx) * 180 / Math.PI;
    return `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(a)})" ${RJ}><path d="M0 0 C${f(L * .2)} ${f(-w + bulge)} ${f(L * .8)} ${f(-w + bulge)} ${f(L)} 0 C${f(L * .8)} ${f(w + bulge)} ${f(L * .2)} ${f(w + bulge)} 0 0Z" fill="${col}" stroke="${edge}" stroke-width="3"/><path d="M${f(L * .12)} ${f(bulge * .6)} C${f(L * .35)} ${f(-w * .35 + bulge * .8)} ${f(L * .65)} ${f(-w * .35 + bulge * .8)} ${f(L * .88)} ${f(bulge * .6)} M${f(L * .12)} ${f(bulge * .6)} C${f(L * .35)} ${f(w * .35 + bulge * .8)} ${f(L * .65)} ${f(w * .35 + bulge * .8)} ${f(L * .88)} ${f(bulge * .6)}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/></g>`;
  };

  /* ---------- 공통 그림: 몸속 기관 ---------- */
  const line = (on, col, w) => `stroke="${on ? '#f59f00' : col}" stroke-width="${on ? 9 : w}"`;
  const tube = (d, w, col, edge, on = false) => `<g fill="none" ${RJ}><path d="${d}" stroke="${on ? '#f59f00' : edge}" stroke-width="${w + (on ? 12 : 5)}"/><path d="${d}" stroke="${col}" stroke-width="${w}"/></g>`;
  // 폐 (왼쪽 그림 = 몸의 오른쪽 폐). k=부푼 정도
  const lungs = (k = 0, on = '') => { const s = 1 + k * .07; return `<g ${RJ}>
    <g transform="translate(358 236) scale(${f(s)}) translate(-358 -236)"><path d="M384 180 C366 160 336 186 328 232 C320 276 322 306 336 310 C352 312 374 298 388 296 C392 260 394 206 384 180Z" fill="#ffb3b8" ${line(on === 'lung', '#c9505e', 4)}/></g>
    <g transform="translate(442 236) scale(${f(s)}) translate(-442 -236)"><path d="M416 180 C434 160 464 186 472 232 C480 276 478 306 464 310 C450 310 436 300 424 298 C440 284 442 262 424 254 C412 232 410 200 416 180Z" fill="#ffb3b8" ${line(on === 'lung', '#c9505e', 4)}/></g></g>`; };
  const windpipe = (on = '') => `${tube('M400 104 V202', 13, '#dbeafe', '#5c84b8', on === 'pipe')}${[120, 136, 152, 168, 184].map(y => `<path d="M394 ${y} h12" stroke="#5c84b8" stroke-width="3"/>`).join('')}`;
  const branches = (on = '') => { const d = 'M400 200 L374 222 L352 222 M374 222 L366 252 L346 268 M366 252 L374 276 M400 200 L428 220 L450 222 M428 220 L440 248 L456 268 M440 248 L432 272'; return tube(d, 5, '#dbeafe', '#5c84b8', on === 'branch'); };
  const heart = (cx, cy, s = 1, on = false) => `<g transform="translate(${cx} ${cy}) scale(${f(s)})" ${RJ}><path d="M-6 -24 C-2 -40 14 -40 16 -28 M-14 -22 C-18 -34 -28 -34 -30 -26" fill="none" stroke="#b02a37" stroke-width="9"/><path d="M-4 -22 C14 -34 34 -18 30 4 C27 22 12 34 4 36 C-18 30 -32 10 -28 -10 C-24 -26 -12 -26 -4 -22Z" fill="#e03e4c" ${line(on, '#8c1d28', 4)}/><path d="M-4 -18 C2 -2 2 14 8 26" fill="none" stroke="#8c1d28" stroke-width="3" opacity=".7"/></g>`;
  const esophagus = on => tube('M400 100 C398 170 402 250 412 290 C416 300 420 306 428 310', 9, '#f7b7a3', '#b5654d', on);
  const liver = () => `<path d="M322 322 C332 296 392 290 432 308 C420 322 406 326 392 332 C372 346 338 352 326 344 C320 340 320 330 322 322Z" fill="#a65d4e" stroke="#6e342a" stroke-width="3" ${RJ} opacity=".85"/>`;
  const stomach = on => `<path d="M424 306 C432 296 456 296 468 312 C482 332 478 360 452 368 C434 374 416 372 402 362 C398 354 404 346 412 350 C428 356 440 348 436 334 C432 322 424 318 424 306Z" fill="#f4a08c" ${line(on, '#b5503c', 4)} ${RJ}/>`;
  const SI = 'M404 362 C388 368 372 378 368 392 C364 406 432 390 430 404 C428 418 368 402 370 418 C372 432 430 416 430 430 C430 442 390 436 384 442';
  const smallGut = on => tube(SI, 13, '#ffc9a8', '#c06a48', on);
  const LI = 'M384 442 C372 450 346 450 344 436 C340 414 338 396 346 380 C356 366 444 366 456 380 C464 396 462 420 456 438 C450 456 414 448 404 462 C400 470 400 478 400 484';
  const bigGut = on => tube(LI, 20, '#e8a87c', '#9c5a32', on);
  const digest = (on = '') => `${esophagus(on === 'eso')}${liver()}${bigGut(on === 'big')}${smallGut(on === 'small')}${stomach(on === 'stom')}`;
  const mouthGlow = on => on ? `<ellipse cx="400" cy="97" rx="26" ry="15" fill="none" stroke="#f59f00" stroke-width="7"/>` : '';
  // 뒷모습의 배설기관 (화면 왼쪽 = 몸의 왼쪽)
  const kidney = (x, y, dir, on) => `<g transform="translate(${x} ${y}) scale(${dir} 1)" ${RJ}><path d="M8 -30 C-22 -36 -30 -12 -26 6 C-22 28 -2 34 12 26 C24 18 16 8 8 4 C0 0 0 -6 8 -10 C18 -16 22 -28 8 -30Z" fill="#b5473f" ${line(on, '#76251f', 4)}/></g>`;
  const UL = 'M366 326 C380 350 386 390 392 412', UR = 'M434 342 C420 366 414 392 408 412';
  const urine = (on = '', fill = .25) => `<g ${RJ}><path d="M400 180 V300" stroke="#e8d9bd" stroke-width="12"/>${[190, 210, 230, 250, 270, 290].map(y => `<path d="M388 ${y} h24" stroke="#d6c29b" stroke-width="7"/>`).join('')}
    ${tube(UL, 6, '#ffe8a3', '#a9822a', on === 'ureter')}${tube(UR, 6, '#ffe8a3', '#a9822a', on === 'ureter')}${tube('M400 446 V474', 7, '#ffe8a3', '#a9822a', on === 'urethra')}
    <ellipse cx="400" cy="429" rx="${f(20 + fill * 14)}" ry="${f(16 + fill * 8)}" fill="#fff4cc" ${line(on === 'bladder', '#a9822a', 4)}/><ellipse cx="400" cy="${f(429 + (1 - fill) * 8)}" rx="${f((20 + fill * 14) * fill * .85)}" ry="${f((16 + fill * 8) * fill * .8)}" fill="#ffd43b"/>
    ${kidney(356, 314, 1, on === 'kidney')}${kidney(444, 330, -1, on === 'kidney')}</g>`;
  const drop = (x, y, r, col = '#ffd43b', edge = '#a9822a') => `<path d="M${f(x)} ${f(y - r * 1.5)} C${f(x + r)} ${f(y - r * .4)} ${f(x + r)} ${f(y + r)} ${f(x)} ${f(y + r)} C${f(x - r)} ${f(y + r)} ${f(x - r)} ${f(y - r * .4)} ${f(x)} ${f(y - r * 1.5)}Z" fill="${col}" stroke="${edge}" stroke-width="2"/>`;
  // 점 여러 개가 길(꺾은선)을 따라 움직임
  const along = (pts, t) => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), sum = L.reduce((a, b) => a + b, 0); let d = clamp(t) * sum; for (let i = 0; i < L.length; i++) { if (d <= L[i]) { const u = L[i] ? d / L[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; } d -= L[i]; } return pts[pts.length - 1]; };

  /* =========================================================
     s5141 뼈와 근육 [6과04-01]
     ========================================================= */
  if (has('s5141')) {
    // 손을 찍은 엑스레이
    const xhand = () => {
      const C = '#e9f6ff', E = '#9cc3e0';
      const fingers = [[[372, 372], [292, 306], [252, 262], null, [228, 226]], [[388, 362], [350, 250], [332, 180], [322, 134], [315, 100]], [[410, 360], [406, 240], [404, 160], [403, 108], [402, 68]], [[432, 362], [462, 250], [478, 178], [486, 130], [492, 94]], [[448, 372], [512, 286], [538, 232], [551, 200], [562, 170]]];
      const bones = fingers.map((p, i) => { const q = p.filter(Boolean); return q.slice(1).map((pt, j) => bone(lerp(q[j][0], pt[0], .03), lerp(q[j][1], pt[1], .03), lerp(q[j][0], pt[0], .95), lerp(q[j][1], pt[1], .95), Math.max(16, 30 - j * 5), C, E)).join(''); }).join('');
      const carp = [[378, 392, 17], [408, 386, 19], [440, 392, 16], [366, 416, 15], [394, 414, 16], [424, 416, 18], [450, 414, 13]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f(r * .8)}" fill="${C}" stroke="${E}" stroke-width="3"/>`).join('');
      const flesh = fingers.map(p => { const q = p.filter(Boolean); return `<path d="M${q.map(v => v.join(' ')).join(' L')}" fill="none" stroke="#5b7f9e" stroke-width="48" opacity=".45" ${RJ}/>`; }).join('');
      return `<rect x="150" y="30" width="500" height="456" rx="20" fill="#0f2233" stroke="#495057" stroke-width="10"/>${flesh}<path d="M350 330 C340 380 356 420 348 480 H472 C466 420 480 380 462 330Z" fill="#5b7f9e" opacity=".5"/>${bone(384, 438, 378, 500, 40, C, E)}${bone(436, 438, 444, 500, 34, C, E)}${carp}${bones}`;
    };
    const hookArt = () => svg(`${day('#dbe7f0')}${xhand()}`, '손을 찍은 엑스레이 사진');
    // 확대한 뼈
    const Z = {
      skull: `<g ${RJ}><path d="M-95 -20 C-95 -92 -56 -120 0 -120 C56 -120 95 -92 95 -20 C95 14 82 30 66 38 C62 56 58 76 40 86 C24 96 -24 96 -40 86 C-58 76 -62 56 -66 38 C-82 30 -95 14 -95 -20Z" fill="#fff6e0" stroke="#b99a63" stroke-width="6"/><ellipse cx="-38" cy="-6" rx="25" ry="23" fill="#7c6a4c"/><ellipse cx="38" cy="-6" rx="25" ry="23" fill="#7c6a4c"/><path d="M0 16 L-12 42 H12Z" fill="#7c6a4c"/><path d="M-42 58 Q0 72 42 58 M-26 56 v18 M-9 62 v18 M9 62 v18 M26 56 v18" fill="none" stroke="#b99a63" stroke-width="4"/></g>`,
      rib: `<g fill="none" ${RJ}>${[0, 1, 2, 3, 4, 5].map(i => { const y = -92 + i * 33, w = 70 + Math.min(i, 3) * 14; return [-1, 1].map(s => `<path d="M${s * 12} ${y - 8} C${s * w * .8} ${y - 34} ${s * (w + 34)} ${y + 6} ${s * w} ${y + 24} C${s * w * .7} ${y + 36} ${s * 34} ${y + 26} ${s * 10} ${y + 14}" stroke="#b99a63" stroke-width="15"/><path d="M${s * 12} ${y - 8} C${s * w * .8} ${y - 34} ${s * (w + 34)} ${y + 6} ${s * w} ${y + 24} C${s * w * .7} ${y + 36} ${s * 34} ${y + 26} ${s * 10} ${y + 14}" stroke="#fff6e0" stroke-width="9"/>`).join(''); }).join('')}<path d="M0 -104 V100" stroke="#b99a63" stroke-width="22"/><path d="M0 -104 V100" stroke="#fff6e0" stroke-width="14"/></g>`,
      arm: bone(0, -112, 0, 108, 46),
      spine: `<g ${RJ}>${Array.from({ length: 8 }, (_, i) => `<g transform="translate(${f(Math.sin(i * .8) * 10)} ${-112 + i * 30})"><path d="M-46 -4 q-18 4 -22 14 M46 -4 q18 4 22 14" fill="none" stroke="#b99a63" stroke-width="10"/><rect x="-44" y="-12" width="88" height="23" rx="10" fill="#fff6e0" stroke="#b99a63" stroke-width="5"/></g>`).join('')}</g>`,
      leg: bone(0, -124, 0, 120, 62),
    };
    const PART = { skull: { n: '머리', hx: 0, hy: 52, r: 52 }, arm: { n: '팔', hx: -66, hy: 214, r: 50 }, rib: { n: '가슴', hx: 0, hy: 172, r: 46 }, spine: { n: '등', hx: 0, hy: 230, r: 58 }, leg: { n: '다리', hx: -22, hy: 366, r: 54 } };
    function look(k, p) {
      const q = PART[k], in_ = ease(seg(p, .1, .7)), end = p >= .85, kx = 190, ky = 20, s = .98;
      const spot = `<circle cx="${kx + q.hx * s}" cy="${ky + q.hy * s}" r="${q.r}" fill="#ffe066" fill-opacity=".35" stroke="#f59f00" stroke-width="6" stroke-dasharray="14 10"/>`;
      const lens = `<circle cx="560" cy="250" r="190" fill="#fff" stroke="#f59f00" stroke-width="8"/>${in_ > 0 ? `<g transform="translate(560 ${k === 'skull' ? 260 : 250}) scale(${f(.35 + .95 * in_)})" opacity="${f(in_)}">${Z[k]}</g>` : `<text x="560" y="290" font-size="110" text-anchor="middle" fill="#e8590c">?</text>`}`;
      return svg(`${day()}${kid(kx, ky, s)}${spot}${lens}${chip(q.n === '머리' ? 70 : 70, 56, `${q.n}뼈`, 40)}${end ? done_('뼈의 모양을 살펴봐요', 32, 560, 488) : ''}`, `${q.n}에 있는 뼈 살펴보기`);
    }
    const PICK = [['R', '둥근 모양'], ['L', '긴 막대 모양'], ['C', '휘어진 모양'], ['S', '짧은 뼈가 줄줄이 이어진 모양']];
    const WHY = ['손으로 만져 본 느낌이 그래서', '하는 일을 생각해 보니', G];
    const mk = (k, ans, what, note, whys) => ({ k, btn: `🦴 ${PART[k].n}`, q: `<em>${PART[k].n}</em>에 있는 뼈는 어떤 모양일까요? 만져 보고 골라요.`, picks: PICK, whys: whys || WHY, go: '🔍 모형 보기', ans: [ans], ms: 3600, play: p => look(k, p), result: { name: `${PART[k].n}뼈`, what, note } });
    const SEE = [mk('skull', 'R', '둥근 모양', '머리뼈는 둥글어요'), mk('arm', 'L', '긴 막대 모양', '곧고 길어요'), mk('rib', 'C', '휘어진 모양', '갈비뼈는 휘어 있어요'), mk('spine', 'S', '짧은 뼈가 줄줄이 이어진 모양', '척추뼈는 위아래로 이어져요'), mk('leg', 'L', '긴 막대 모양', '팔뼈보다 길고 두꺼워요')];
    // 뼈와 근육이 하는 일
    const jobs = i => {
      if (i === 0) return svg(`${day('#fff7e0')}${kid(400, 26, .98, `<g transform="translate(0 52) scale(.42)">${Z.skull}</g><g transform="translate(0 196) scale(.3 .36)">${Z.rib}</g>${bone(-48, 146, -68, 214, 13)}${bone(-68, 214, -78, 288, 10)}${bone(48, 146, 68, 214, 13)}${bone(68, 214, 78, 288, 10)}${bone(-20, 318, -24, 376, 16)}${bone(-24, 376, -26, 434, 12)}${bone(20, 318, 24, 376, 16)}${bone(24, 376, 26, 434, 12)}`)}${chip(150, 200, '몸의 형태를', 40, '#c2255c')}${chip(150, 260, '만들어요', 40, '#c2255c')}${chip(650, 200, '몸을', 40, '#c2255c')}${chip(650, 260, '지탱해요', 40, '#c2255c')}`, '몸속 뼈대');
      if (i === 1) return svg(`${day('#fff7e0')}<g transform="translate(230 260)">${Z.skull}<ellipse cy="-52" rx="58" ry="36" fill="#f4a6b8" stroke="#b5526a" stroke-width="4"/><path d="M-40 -58 q14 -18 26 0 q14 -20 28 -2 q14 -14 26 4 M-42 -38 q18 14 32 -2 q16 16 30 0 q10 10 22 2" fill="none" stroke="#b5526a" stroke-width="3"/></g><g transform="translate(580 250)"><g transform="scale(.9)">${lungsHeart()}</g>${`<g opacity=".8">${Z.rib}</g>`}</g>${chip(400, 80, '속의 기관을 보호해요', 46, '#c2255c')}${chip(230, 440, '머리뼈 · 뇌', 36)}${chip(580, 440, '갈비뼈 · 심장과 폐', 36)}`, '머리뼈와 갈비뼈가 속의 기관을 감싸는 모습');
      if (i === 2) return svg(`${day('#fff7e0')}${bone(150, 250, 420, 250, 56)}${bone(420, 250, 650, 180, 40)}${muscle(160, 236, 470, 220, 52, -10)}${chip(400, 90, '근육은 뼈에 연결되어 있어요', 40, '#c2255c')}${chip(400, 420, '근육이 뼈를 움직이게 해요', 40)}`, '뼈에 붙은 근육');
      return svg(`${day('#fff7e0')}${muscle(110, 180, 300, 180, 78)}${muscle(380, 180, 700, 180, 34)}${muscle(120, 330, 330, 330, 30, 0)}<path d="M430 300 C470 262 620 262 660 300 C650 380 560 390 545 356 C530 390 440 380 430 300Z" fill="#e8646c" stroke="#a8323b" stroke-width="4" ${RJ}/><path d="M448 306 C490 330 520 336 543 350 M642 306 C600 330 570 336 547 350 M545 282 V350" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>${chip(400, 80, '근육은 모양과 크기가 다양해요', 40, '#c2255c')}`, '여러 가지 모양의 근육');
    };
    function lungsHeart() { return `<g transform="translate(-400 -240)">${lungs(0)}${heart(418, 262, .9)}</g>`; }
    const FIRST = ['모두 똑같이 생겼어요', '부분마다 모양과 크기가 달라요', '긴 뼈 하나로 이어져 있어요', DK];
    const Q_MYTH = [{ q: '친구가 말해요. “몸속의 <em>뼈</em>는 모두 긴 막대 모양이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['머리와 가슴의 뼈를 떠올려요.'], why: '맞아요! <em>둥근 뼈, 휘어진 뼈</em>도 있어요.', art: s => s ? look('skull', 1) : talk('“뼈는 모두', '긴 막대 모양이야.”') }];
    const Q_PRAC = [
      { q: '<em>갈비뼈</em>가 둘러싸서 지켜 주는 것은?', opts: ['심장과 폐', '발가락', '머리카락'], ans: '심장과 폐', hints: ['가슴 속에 무엇이 있을까요?'], why: '맞아요! 뼈는 <em>속의 기관을 보호</em>해요.', art: s => s ? jobs(1) : look('rib', 0) },
      { q: '뼈를 <em>움직이게</em> 하는 것은?', opts: ['근육', '머리카락', '손톱'], ans: '근육', hints: ['뼈에 연결되어 있어요.'], why: '맞아요! <em>근육</em>이 뼈를 움직여요.', art: s => s ? jobs(2) : hookArt() },
      { q: '뼈가 하는 일이 <em>아닌</em> 것은?', opts: ['음식물을 소화해요', '몸의 형태를 만들어요', '몸을 지탱해요'], ans: '음식물을 소화해요', hints: ['뼈는 단단한 틀이에요.'], why: '맞아요! 소화는 <em>소화기관</em>이 해요.', art: () => jobs(0) },
    ];
    window.SROOM.add({
      id: 's5141', labStep: 2, reviewLabel: '🦴 뼈 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 손을 찍은 <em>엑스레이 사진</em>이에요. 밝게 보이는 것은 무엇일까요?`, sub: '내 손을 만져 보며 생각해 봐요.' }),
        S_.first({ art: hookArt, q: '우리 몸속의 <em>뼈</em>는 어떻게 생겼을까?', opts: FIRST }),
        S_.trials({ key: 'see', cols: 'c3', head: '내 몸을 <em>만져 본 뒤</em> 뼈 모형을 살펴봐요.', art: k => look(k || 'skull', 0), thumb: k => thumbOf(look(k, 1)), cases: SEE, after: conclude('뼈는 부분마다 모양과 크기가 달라요. 머리뼈는 둥글고, 팔뼈와 다리뼈는 길고, 갈비뼈는 휘어 있고, 척추뼈는 짧은 뼈가 줄줄이 이어져 있어요.') }),
        S_.concept({ head: '뼈와 근육이 하는 일을 알아봐요. 카드를 눌러요.', cards: ['뼈는 <em>몸의 형태</em>를 만들고 <em>몸을 지탱</em>해요.', '뼈는 몸속의 <em>여러 기관을 보호</em>해요.', '<em>근육</em>은 뼈에 연결되어 뼈를 <em>움직이게</em> 해요.', '근육은 <em>모양과 크기</em>가 다양해요.'], art: jobs }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => jobs(0), opts: FIRST, q: '만약 몸속에 <em>뼈가 없다면</em> 어떻게 될지 말해 봐요.', wonders: ['뼈는 몇 개나 될까?', '뼈도 자랄까?', '혀에도 근육이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 뼈와 근육을 알아냈어요!`,
      qNames: { m0: '뼈의 모양', p0: '갈비뼈', p1: '뼈를 움직이는 것', p2: '뼈가 하는 일' },
      preds: predsOf([['see', SEE]]),
      talk: ['팔, 다리, 머리, 가슴을 서로 만져 보며 “여기 뼈는 어떤 모양일까?” 이야기해 볼까?', '점토로 인형을 만들 때 속에 철사를 먼저 넣는 까닭을 우리 몸과 견주어 물어봐요.'],
      limits: ['그림의 뼈는 대표 모양만 간단히 그렸어요. 실제 몸에는 뼈가 훨씬 많아요.', '근육의 빨간색은 알아보기 쉽게 칠한 색이에요.'],
    });
  }

  /* =========================================================
     s5142 팔이 움직이는 원리 [6과04-01]
     ========================================================= */
  if (has('s5142')) {
    const EX = 300, EY = 350;
    // 뼈와 근육 모형. b=0 펴짐, 1 구부러짐
    function model(b, air, opt = {}) {
      const a = -b * 75 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const R = (x, y) => [EX + x * c - y * s, EY + x * s + y * c];
      const A = [150, 318], B = R(105, -30), L = Math.hypot(B[0] - A[0], B[1] - A[1]), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
      const th = 9 + air * 46;
      const card = (d, t = '') => `<path d="${d}" ${t} fill="#f3d9a4" stroke="#a9813c" stroke-width="5" ${RJ}/>`;
      const fore = `<g transform="translate(${EX} ${EY}) rotate(${f(-b * 75)})">${card('M-24 -28 L190 -22 C214 -26 224 -44 248 -40 C268 -36 262 -24 246 -20 L272 -18 C290 -16 288 -2 270 -2 L282 4 C296 10 290 22 272 20 L260 20 C270 32 258 40 244 34 L190 26 L-20 30 C-42 24 -42 -20 -24 -28Z')}</g>`;
      const upper = card('M96 322 C110 310 130 314 150 316 L318 322 C338 330 338 374 316 380 L140 386 C104 388 88 366 96 322Z');
      const bag = `<g transform="translate(${f(mx)} ${f(my)}) rotate(${f(ang)})"><path d="M${f(-L / 2)} 0 C${f(-L * .3)} ${f(-th)} ${f(L * .3)} ${f(-th)} ${f(L / 2)} 0 C${f(L * .3)} ${f(th)} ${f(-L * .3)} ${f(th)} ${f(-L / 2)} 0Z" fill="#a5d8ff" fill-opacity=".85" stroke="#1c7ed6" stroke-width="4" ${RJ}/><path d="M${f(-L * .25)} ${f(-th * .4)} C${f(-L * .05)} ${f(-th * .62)} ${f(L * .1)} ${f(-th * .62)} ${f(L * .22)} ${f(-th * .42)}" fill="none" stroke="#fff" stroke-width="5" ${RJ}/></g>`;
      const tapes = [A, B].map(p => `<rect x="${f(p[0] - 17)}" y="${f(p[1] - 10)}" width="34" height="20" rx="4" fill="#fff3bf" opacity=".9" stroke="#e0b12f" stroke-width="2"/>`).join('');
      const pump = `<path d="M${A[0] - 6} ${A[1] - 2} C110 300 96 250 ${f(100)} 196" fill="none" stroke="#f76707" stroke-width="9" ${RJ}/><g transform="translate(100 150)" ${RJ}><rect x="-32" y="-30" width="64" height="76" rx="14" fill="#ced4da" stroke="#495057" stroke-width="5"/><path d="M0 -30 V${f(opt.push ? -38 : -68)}" stroke="#495057" stroke-width="10"/><path d="M-30 ${f(opt.push ? -40 : -70)} h60" stroke="#e03131" stroke-width="14"/></g>`;
      return `${upper}${fore}<circle cx="${EX}" cy="${EY}" r="13" fill="#868e96" stroke="#343a40" stroke-width="4"/>${pump}${bag}${tapes}`;
    }
    // 실제 팔. b=0 펴짐, 1 구부러짐
    function realArm(b, names = true) {
      const EXr = 450, EYr = 340, a = -b * 95 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const R = (x, y) => [EXr + x * c - y * s, EYr + x * s + y * c];
      const sh = [180, 300], W = R(200, 6), T = R(62, -10), O = R(-30, 14);
      const skinUp = `<path d="M150 268 C190 ${f(232 - b * 30)} 330 ${f(264 - b * 62)} 442 306 C470 318 488 340 482 362 C440 392 280 ${f(398 - b * 8)} 190 384 C150 372 132 300 150 268Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="5" ${RJ}/>`;
      const skinFore = `<g transform="translate(${EXr} ${EYr}) rotate(${f(-b * 95)})"><path d="M-10 -34 C60 -44 130 -24 204 -22 C226 -32 236 -54 252 -46 C262 -40 252 -26 244 -20 C270 -22 296 -12 292 2 C302 8 298 20 286 22 C292 32 278 40 264 36 C250 44 224 40 204 30 C140 34 70 48 0 40 C-34 36 -40 -26 -10 -34Z" fill="${SKIN}" stroke="${SKINE}" stroke-width="5" ${RJ}/></g>`;
      const bic = muscle(sh[0] + 8, sh[1] - 14, T[0], T[1], lerp(34, 58, b), lerp(-4, -22, b));
      const tri = muscle(sh[0] + 4, sh[1] + 26, O[0], O[1], lerp(46, 28, b), lerp(10, 6, b));
      return `${skinUp}${skinFore}${tri}${bone(sh[0], sh[1] + 4, EXr - 6, EYr, 44)}${bone(...R(2, -8), W[0], W[1], 24)}${bone(...R(-22, 14), ...R(196, 22), 22)}${bic}${names ? '' : ''}`;
    }
    function move(k, p) {
      if (k === 'in' || k === 'out') {
        const t = ease(seg(p, .15, .8)), b = k === 'in' ? t : 1 - t, end = p >= .85;
        const msg = end ? done_(k === 'in' ? '봉지 길이가 줄며 팔이 구부러졌어요' : '봉지 길이가 늘며 팔이 펴졌어요') : '';
        return svg(`${day()}${model(b, b, { push: k === 'in' && p > .15 && p < .8 && Math.floor(p * 18) % 2 === 0 })}${chip(520, 70, k === 'in' ? '공기를 넣기' : '공기를 빼기', 40)}${msg}`, k === 'in' ? '비닐봉지에 공기를 넣는 팔 모형' : '비닐봉지에서 공기를 빼는 팔 모형');
      }
      const t = ease(seg(p, .15, .8)), b = k === 'bend' ? t : 1 - t, end = p >= .85;
      const msg = end ? done_(k === 'bend' ? '안쪽 근육이 줄며 팔이 구부러졌어요' : '바깥쪽 근육이 줄며 팔이 펴졌어요', 32) : '';
      return svg(`${day('#fff4ea')}${realArm(b)}${chip(150, 70, k === 'bend' ? '팔 구부리기' : '팔 펴기', 40)}${end ? `${chip(230, 170, k === 'bend' ? '안쪽: 짧아짐' : '안쪽: 길어짐', 34, '#c2255c')}${chip(270, 440, k === 'bend' ? '바깥쪽: 길어짐' : '바깥쪽: 짧아짐', 34, '#1864ab')}` : ''}${msg}`, k === 'bend' ? '실제 팔을 구부릴 때의 근육' : '실제 팔을 펼 때의 근육');
    }
    const hookArt = () => svg(`${day('#fff4ea')}${kid(400, 24, 1)}<path d="M500 190 q40 30 20 80" fill="none" stroke="#f76707" stroke-width="9" ${RJ}/><path d="M506 266 l14 8 l6 -16" fill="none" stroke="#f76707" stroke-width="9" ${RJ}/><text x="620" y="250" font-size="100" text-anchor="middle" fill="#e8590c">?</text>`, '팔을 움직이려는 아이');
    const FIRST = ['뼈가 스스로 구부러져요', '근육의 길이가 변하며 뼈를 움직여요', '피부가 뼈를 잡아당겨요', DK];
    const WHY = ['내 팔을 만져 보니', '근육은 뼈에 붙어 있으니까', G];
    const DO = [
      { k: 'in', btn: '💨 공기 넣기', q: '모형의 비닐봉지에 <em>공기를 넣으면</em>?', picks: [['B', '길이가 줄고 팔이 구부러져요'], ['E', '길이가 늘고 팔이 펴져요'], ['N', '아무 일도 없어요']], whys: WHY, go: '💨 넣기', ans: ['B'], ms: 4200, play: p => move('in', p), result: { name: '공기 넣기', what: '길이가 줄고 팔이 구부러져요', note: '봉지가 부풀며 짧아졌어요' } },
      { k: 'out', btn: '🫳 공기 빼기', q: '구부러진 모형에서 <em>공기를 빼면</em>?', picks: [['B', '더 구부러져요'], ['E', '길이가 늘고 팔이 펴져요'], ['N', '아무 일도 없어요']], whys: WHY, go: '🫳 빼기', ans: ['E'], ms: 4200, play: p => move('out', p), result: { name: '공기 빼기', what: '길이가 늘고 팔이 펴져요', note: '봉지가 납작해지며 길어졌어요' } },
      { k: 'bend', btn: '💪 내 팔 구부리기', q: '<em>내 팔을 구부리며</em> 위팔 안쪽을 만져 봐요. 안쪽 근육은?', picks: [['S', '짧아지고 볼록해져요'], ['L', '길어지고 평평해져요'], ['N', '그대로예요']], whys: WHY, go: '👀 속 보기', ans: ['S'], ms: 4200, play: p => move('bend', p), result: { name: '팔 구부리기', what: '짧아지고 볼록해져요', note: '바깥쪽 근육은 길어져요' } },
      { k: 'open', btn: '✋ 내 팔 펴기', q: '이번에는 <em>팔을 펴면서</em> 만져 봐요. 안쪽 근육은?', picks: [['S', '더 짧아져요'], ['L', '길어지고 평평해져요'], ['N', '그대로예요']], whys: WHY, go: '👀 속 보기', ans: ['L'], ms: 4200, play: p => move('open', p), result: { name: '팔 펴기', what: '길어지고 평평해져요', note: '바깥쪽 근육은 짧아져요' } },
    ];
    const card = i => i === 0 ? move('in', 1) : i === 1 ? move('bend', 1) : i === 2 ? move('open', 1) : list('우리 몸이 움직이는 원리', ['근육의 길이가', '줄거나 늘어나면서', '뼈가 움직여요']);
    const Q_PRAC = [
      { q: '모형의 <em>비닐봉지</em>는 우리 몸의 무엇과 같을까요?', opts: ['근육', '뼈', '피부'], ans: '근육', hints: ['길이가 변하면서 팔을 움직였어요.'], why: '맞아요! 비닐봉지는 <em>근육</em> 역할이에요.', art: s => s ? move('in', 1) : move('in', 0) },
      { q: '팔을 <em>구부릴 때</em> 위팔 안쪽 근육은?', opts: ['길이가 줄어요', '길이가 늘어요', '뼈로 바뀌어요'], ans: '길이가 줄어요', hints: ['팔을 구부리며 만져 봐요.'], why: '맞아요! 안쪽 근육이 <em>줄어들어요</em>.', art: s => s ? move('bend', 1) : move('bend', 0) },
      { q: '모형은 <em>안쪽 근육만</em> 만들었어요. 실제 팔은 어떨까요?', opts: ['안쪽과 바깥쪽 근육이 함께 움직여요', '안쪽 근육만 있어요', '근육 없이 뼈만 움직여요'], ans: '안쪽과 바깥쪽 근육이 함께 움직여요', hints: ['팔 바깥쪽도 만져 봐요.'], why: '맞아요! 한쪽이 <em>줄면</em> 다른 쪽은 <em>늘어나요</em>.', art: s => s ? move('open', 1) : realSvg() },
    ];
    function realSvg() { return svg(`${day('#fff4ea')}${realArm(.5)}`, '팔 속의 뼈와 근육'); }
    window.SROOM.add({
      id: 's5142', labStep: 2, reviewLabel: '💪 팔 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 뼈는 혼자 움직이지 못해요. <em>팔</em>은 어떻게 구부러질까요?`, sub: '모형을 만들어 알아봐요.' }),
        S_.first({ art: hookArt, q: '팔이 <em>구부러지는</em> 까닭은?', opts: FIRST }),
        S_.trials({ key: 'do', cols: 'c2', head: '<em>모형</em>과 <em>내 팔</em>을 견주어 봐요.', art: k => move(k || 'in', 0), thumb: k => thumbOf(move(k, 1)), cases: DO, after: conclude('근육은 뼈에 연결되어 있어요. 근육의 길이가 줄거나 늘어나면서 뼈가 움직이고 우리 몸도 움직여요.') }),
        S_.concept({ head: '모형과 팔을 견주어 정리해요. 카드를 눌러요.', cards: ['<em>모형</em>: 봉지가 부풀며 <em>짧아지면</em> 팔이 구부러져요.', '<em>구부릴 때</em>: 안쪽 근육은 줄고, 바깥쪽 근육은 늘어요.', '<em>펼 때</em>: 안쪽 근육은 늘고, 바깥쪽 근육은 줄어요.', '이렇게 <em>근육이 뼈를 움직여요</em>.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: realSvg, opts: FIRST, q: '<em>팔이 구부러지는 원리</em>를 “근육”, “뼈”를 넣어 말해 봐요.', wonders: ['다리를 펼 때는 어느 근육이 줄까?', '웃을 때도 근육을 쓸까?', '운동하면 근육이 왜 커질까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 몸이 움직이는 원리를 알아냈어요!`,
      qNames: { p0: '비닐봉지의 역할', p1: '구부릴 때 안쪽 근육', p2: '함께 움직이는 근육' },
      preds: predsOf([['do', DO]]),
      talk: ['두꺼운 종이, 할핀, 비닐봉지, 빨대로 팔 모형을 함께 만들어 볼까? 할핀 끝은 어른이 벌려 줘요.', '“다리를 펼 때 허벅지 앞쪽 근육은 어떻게 될까?” 만져 보며 이야기해요.'],
      limits: ['비닐봉지 모형은 안쪽 근육 하나만 흉내 냈어요. 실제로는 여러 근육이 함께 일해요.', '실제 근육은 공기가 들어가서 부푸는 것이 아니라 스스로 줄어들어요.'],
    });
  }

  /* =========================================================
     s5143 음식물이 가는 길 [6과04-02]
     ========================================================= */
  if (has('s5143')) {
    const path = [[400, 97], [400, 200], [404, 260], [414, 296], [446, 322], [458, 346], [432, 360], [404, 362], [368, 392], [430, 404], [370, 418], [430, 430], [384, 442], [344, 436], [344, 382], [400, 370], [456, 382], [456, 436], [404, 462], [400, 484]];
    const TO = { mouth: 0, eso: 2 / 19, stom: 5 / 19, small: 12 / 19, big: 18 / 19 };
    const AT = { mouth: [0, 0], eso: [0, 3 / 19], stom: [3 / 19, 7 / 19], small: [7 / 19, 12 / 19], big: [12 / 19, 1] };
    // 화면 왼쪽: 몸 / 오른쪽: 확대
    const body = (on, food) => `<g transform="translate(-175 0)">${torso()}${mouthGlow(on === 'mouth')}${digest(on)}${food || ''}</g>`;
    const lens = inner => `<circle cx="590" cy="244" r="180" fill="#fff" stroke="#f59f00" stroke-width="8"/>${inner}`;
    const bits = (cx, cy, n, r, spread, col = '#d9a441') => Array.from({ length: n }, (_, i) => `<circle cx="${f(cx + Math.cos(i * 2.4) * spread * Math.sqrt((i + 1) / n))}" cy="${f(cy + Math.sin(i * 2.4) * spread * Math.sqrt((i + 1) / n))}" r="${r}" fill="${col}" stroke="#8a6116" stroke-width="2"/>`).join('');
    function zoom(k, t) {
      const C = 590, Y = 244;
      if (k === 'mouth') { const bite = Math.abs(Math.sin(t * 16)) * 26 * (t < 1 ? 1 : 0); const teeth = (y, d) => `<path d="M${C - 120} ${y} ${Array.from({ length: 6 }, () => `q20 ${d * 44} 40 0`).join(' ')}" fill="#fff" stroke="#868e96" stroke-width="4" ${RJ}/>`; return `<path d="M${C - 140} ${Y - 80} Q${C} ${Y - 140} ${C + 140} ${Y - 80} L${C + 120} ${Y - 56} H${C - 120}Z" fill="#f08080"/><path d="M${C - 140} ${Y + 80} Q${C} ${Y + 140} ${C + 140} ${Y + 80} L${C + 120} ${Y + 56} H${C - 120}Z" fill="#f08080"/>${teeth(Y - 60 + bite * .5, 1)}${teeth(Y + 60 - bite * .5, -1)}${t < .4 ? `<rect x="${C - 46}" y="${Y - 26}" width="92" height="52" rx="20" fill="#d9a441" stroke="#8a6116" stroke-width="4"/>` : bits(C, Y, Math.round(8 + t * 14), lerp(14, 8, t), 66)}${[0, 1, 2].map(i => drop(C - 60 + i * 60, Y - 4 + ((t * 90 + i * 20) % 30), 8, '#a5d8ff', '#1c7ed6')).join('')}`; }
      if (k === 'eso') return `<path d="M${C - 46} ${Y - 160} C${C - 70} ${Y - 60} ${C - 20} ${Y} ${C - 46} ${Y + 160} M${C + 46} ${Y - 160} C${C + 70} ${Y - 60} ${C + 20} ${Y} ${C + 46} ${Y + 160}" fill="none" stroke="#b5654d" stroke-width="12" ${RJ}/><path d="M${C} ${Y - 150} V${Y + 150}" stroke="#f7b7a3" stroke-width="60" opacity=".45"/>${bits(C, lerp(Y - 110, Y + 110, t), 14, 8, 32)}<path d="M${C + 90} ${Y - 40} v70 l-14 -18 m14 18 l14 -18" fill="none" stroke="#e8590c" stroke-width="9" ${RJ}/>`;
      if (k === 'stom') { const sq = Math.sin(t * 18) * 10 * (t < 1 ? 1 : 0); return `<path d="M${C - 40} ${Y - 140} C${C + 80 - sq} ${Y - 130} ${C + 130 - sq} ${Y - 20} ${C + 100 - sq} ${Y + 60} C${C + 60} ${Y + 140} ${C - 60 + sq} ${Y + 130} ${C - 120 + sq} ${Y + 70} C${C - 130 + sq} ${Y + 30} ${C - 90} ${Y + 10} ${C - 70} ${Y + 40} C${C - 20} ${Y + 70} ${C + 30} ${Y + 40} ${C + 20} ${Y - 20} C${C + 10} ${Y - 70} ${C - 40} ${Y - 90} ${C - 40} ${Y - 140}Z" fill="#ffd0c2" stroke="#b5503c" stroke-width="8" ${RJ}/>${bits(C + 36 + sq, Y + 40, Math.round(10 + t * 30), lerp(11, 4, t), 56)}${[0, 1, 2, 3].map(i => drop(C + 30 + i * 16, Y - 60 + ((t * 120 + i * 34) % 80), 9, '#b2f2bb', '#2b8a3e')).join('')}`; }
      if (k === 'small') { const out = seg(t, .25, 1); return `<path d="M${C - 170} ${Y - 30} H${C + 170} M${C - 170} ${Y + 50} H${C + 170}" stroke="#c06a48" stroke-width="12" ${RJ}/><rect x="${C - 170}" y="${Y - 24}" width="340" height="68" fill="#ffe3d3"/>${bits(C, Y + 10, 26, 6, 150)}${Array.from({ length: 8 }, (_, i) => { const x = C - 140 + i * 40, up = i % 2 ? -1 : 1, y = Y + 10 + up * lerp(20, 112, out); return out > 0 ? `<circle cx="${x}" cy="${f(y)}" r="10" fill="${i % 3 ? '#69db7c' : '#74c0fc'}" stroke="#2b8a3e" stroke-width="2"/><path d="M${x} ${f(Y + 10 + up * 46)} V${f(y - up * 16)}" stroke="#2b8a3e" stroke-width="3" stroke-dasharray="6 6"/>` : ''; }).join('')}`; }
      const soak = seg(t, .2, 1);
      return `<path d="M${C - 160} ${Y - 70} q45 -34 90 0 q45 -34 90 0 q45 -34 140 0 M${C - 160} ${Y + 70} q45 34 90 0 q45 34 90 0 q45 34 140 0" fill="none" stroke="#9c5a32" stroke-width="14" ${RJ}/><rect x="${C - 150}" y="${f(Y - 46 + soak * 12)}" width="300" height="${f(92 - soak * 24)}" rx="36" fill="${soak > .6 ? '#9c6b3f' : '#c99a6b'}"/>${Array.from({ length: 6 }, (_, i) => soak > 0 ? drop(C - 120 + i * 48, Y + (i % 2 ? -1 : 1) * lerp(24, 120, soak), 10, '#a5d8ff', '#1c7ed6') : '').join('')}`;
    }
    const NAME = { mouth: '입', eso: '식도', stom: '위', small: '작은창자', big: '큰창자' };
    function eat(k, p) {
      const t = seg(p, .35, .95), go = ease(seg(p, 0, .35)), end = p >= .95;
      const [a, b] = AT[k], u = p < .35 ? a * go : lerp(a, b, t);
      const [x, y] = along(path, u);
      const food = p > 0 ? `<circle cx="${f(x)}" cy="${f(y)}" r="11" fill="#d9a441" stroke="#8a6116" stroke-width="4"/>` : '';
      const msg = end ? done_({ mouth: '잘게 부서지고 침과 섞였어요', eso: '음식물이 위로 지나갔어요', stom: '액체와 섞여 더 잘게 쪼개졌어요', small: '영양소와 수분이 흡수됐어요', big: '찌꺼기에서 수분이 흡수됐어요' }[k], 32, 590, 476) : '';
      return svg(`${day()}${body(p > 0 ? k : '', food)}${lens(p > .3 ? zoom(k, t) : `<text x="590" y="284" font-size="110" text-anchor="middle" fill="#e8590c">?</text>`)}${chip(590, 52, NAME[k], 44)}${msg}`, `${NAME[k]}에서 음식물에 일어나는 일`);
    }
    const hookArt = () => svg(`${day('#fff4ea')}<g transform="translate(-175 0)">${torso(false, true)}</g><g ${RJ}><path d="M430 280 C430 220 500 190 560 196 C630 190 690 224 686 282 C686 300 668 304 662 308 L656 390 H462 L454 308 C440 302 430 296 430 280Z" fill="#f2c078" stroke="#a86b23" stroke-width="7"/><path d="M462 292 C462 244 506 222 560 226 C616 222 656 248 654 290 L636 300 L630 368 H488 L482 300Z" fill="#ffe8bd"/></g>${chip(560, 450, '방금 먹은 빵', 40)}`, '빵을 앞에 둔 아이');
    const FIRST = ['먹은 그대로 온몸에 퍼져요', '길게 이어진 기관을 지나며 잘게 쪼개져요', '배 속 주머니에 계속 모여 있어요', DK];
    const P_ = [['M', '잘게 부수고 침과 섞어요'], ['E', '위로 보내는 길이에요'], ['S', '액체와 섞어 더 잘게 쪼개요'], ['N', '영양소와 대부분의 수분을 흡수해요'], ['W', '찌꺼기에서 수분을 흡수해요']];
    const WHY = ['생김새를 보니', '먹을 때 느낌을 떠올려 보니', G];
    const mk = (k, ans, note, pk) => ({ k, btn: `${{ mouth: '👄', eso: '⬇️', stom: '🫙', small: '➰', big: '🔁' }[k]} ${NAME[k]}`, q: `<em>${NAME[k]}</em>에서는 음식물에 어떤 일이 생길까요?`, picks: pk.map(c => P_.find(x => x[0] === c)), whys: WHY, go: '🍞 따라가기', ans: [ans], ms: 5600, play: p => eat(k, p), result: { name: NAME[k], what: P_.find(x => x[0] === ans)[1], note } });
    const ORG = [mk('mouth', 'M', '물러지게 해요', ['M', 'E', 'W']), mk('eso', 'E', '입과 위를 이어요', ['S', 'E', 'N']), mk('stom', 'S', '주머니 모양이에요', ['E', 'S', 'W']), mk('small', 'N', '길고 구불구불해요', ['M', 'N', 'W']), mk('big', 'W', '굵고 주름져 있어요', ['N', 'W', 'S'])];
    const order = () => svg(`${day('#fff7e0')}${chip(400, 80, '소화되는 길', 46, '#c2255c')}${['입', '식도', '위'].map((t, i) => chip(170 + i * 230, 200, t, 44)).join('')}${['작은창자', '큰창자', '항문'].map((t, i) => chip(170 + i * 230, 330, t, 44)).join('')}${[285, 515].map(x => `<path d="M${x - 18} 186 h36 l-14 -12 m14 12 l-14 12 M${x - 8} 316 h24 l-10 -10 m10 10 l-10 10" fill="none" stroke="#e8590c" stroke-width="7" ${RJ}/>`).join('')}<path d="M630 224 C630 266 170 250 170 282 l-12 -16 m12 16 l13 -15" fill="none" stroke="#e8590c" stroke-width="7" ${RJ}/>${chip(400, 440, '남은 찌꺼기는 항문으로 나가요', 36)}`, '입, 식도, 위, 작은창자, 큰창자, 항문의 순서');
    const card = i => i === 0 ? list('소화란?', ['영양소가 흡수될 수 있게', '음식물을 잘게', '쪼개는 과정']) : i === 1 ? order() : i === 2 ? svg(`${day()}<g transform="translate(0 0)">${torso()}${digest('')}</g><path d="M330 336 L190 330" stroke="#6e342a" stroke-width="4"/>${chip(130, 306, '간', 44)}${chip(150, 380, '쓸개·이자도', 34)}${chip(660, 330, '소화를', 40, '#c2255c')}${chip(660, 386, '도와줘요', 40, '#c2255c')}`, '소화를 돕는 간') : eat('small', 1);
    const Q_PRAC = [
      { q: '<em>영양소와 대부분의 수분</em>을 흡수하는 곳은?', opts: ['작은창자', '식도', '입'], ans: '작은창자', hints: ['길고 구불구불한 관이에요.'], why: '맞아요! <em>작은창자</em>에서 흡수해요.', art: s => s ? eat('small', 1) : svg(`${day()}${torso()}${digest('')}`, '몸속 소화기관') },
      { q: '음식물이 지나가는 순서로 옳은 것은?', opts: ['입 → 식도 → 위 → 작은창자 → 큰창자', '입 → 위 → 식도 → 큰창자 → 작은창자', '입 → 식도 → 큰창자 → 위 → 작은창자'], ans: '입 → 식도 → 위 → 작은창자 → 큰창자', hints: ['입 다음은 긴 통로예요.'], why: '맞아요! 마지막에 남은 것은 <em>항문</em>으로 나가요.', art: s => s ? order() : svg(`${day()}${torso()}${digest('')}`, '몸속 소화기관') },
      { q: '밥보다 <em>죽</em>이 소화가 잘되는 까닭은?', opts: ['이미 잘고 부드러워서', '뜨거우면 다 녹아서', '씹으면 안 되는 음식이라서'], ans: '이미 잘고 부드러워서', hints: ['소화는 음식물을 어떻게 하는 걸까요?'], why: '맞아요! 벌써 <em>잘게</em> 되어 있어요.', art: () => svg(`${day('#fdf3e3')}<path d="M220 260 H580 Q560 410 400 414 Q240 410 220 260Z" fill="#fff" stroke="#868e96" stroke-width="7" ${RJ}/><ellipse cx="400" cy="260" rx="180" ry="44" fill="#fff6d8" stroke="#868e96" stroke-width="7"/>${[330, 400, 470].map(x => `<path d="M${x} 190 q-18 -30 0 -56 q18 -26 0 -52" fill="none" stroke="#ced4da" stroke-width="9" ${RJ}/>`).join('')}`, '김이 나는 죽 한 그릇') },
    ];
    window.SROOM.add({
      id: 's5143', labStep: 2, reviewLabel: '🍞 따라가기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 방금 먹은 <em>빵</em>은 몸속에서 어떻게 될까요?`, sub: '빵 조각을 따라가 봐요.' }),
        S_.first({ art: hookArt, q: '먹은 음식물은 <em>몸속에서</em> 어떻게 될까?', opts: FIRST }),
        S_.trials({ key: 'eat', cols: 'c3', head: '<em>소화기관</em>을 차례로 따라가 봐요.', art: k => eat(k || 'mouth', 0), thumb: k => thumbOf(eat(k, 1)), cases: ORG, after: conclude('영양소가 흡수될 수 있게 음식물을 잘게 쪼개는 과정을 소화라고 해요. 음식물은 입, 식도, 위, 작은창자, 큰창자를 지나고 남은 찌꺼기는 항문으로 나가요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['음식물을 잘게 쪼개는 과정이 <em>소화</em>예요.', '음식물은 <em>정해진 순서</em>로 지나가요.', '<em>간·쓸개·이자</em>는 소화를 도와주는 기관이에요.', '<em>작은창자</em>에서 영양소와 대부분의 수분이 흡수돼요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: order, opts: FIRST, q: '<em>빵 한 조각의 여행</em>을 순서대로 말해 봐요.', wonders: ['왜 꼭꼭 씹으라고 할까?', '작은창자는 얼마나 길까?', '방귀는 어디서 생길까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 음식물의 여행을 알아냈어요!`,
      qNames: { p0: '흡수하는 곳', p1: '소화 순서', p2: '죽과 밥' },
      preds: predsOf([['eat', ORG]]),
      talk: ['식사할 때 “지금 이 밥은 어디를 지나고 있을까?” 하고 순서를 함께 말해 볼까?', '꼭꼭 씹은 밥과 대충 씹은 밥이 어떻게 다를지 이야기해요.'],
      limits: ['음식물이 다 지나가는 데는 실제로 하루 넘게 걸리기도 해요. 그림은 아주 빠르게 보여 줘요.', '기관의 모양과 크기는 알아보기 쉽게 단순하게 그렸어요. 작은창자는 실제로 훨씬 길어요.'],
    });
  }

  /* =========================================================
     s5144 온몸을 도는 혈액 [6과04-02]
     ========================================================= */
  if (has('s5144')) {
    // 순환기관 실험 장치: 펌프 + 가지 달린 삼각 플라스크 + 투명 관
    const loop = [[330, 130], [330, 80], [620, 80], [680, 140], [680, 330], [620, 380], [380, 380]];
    function device(k, p) {
      const rate = k === 'fast' ? 9 : k === 'slow' ? 3 : 0, run = seg(p, .1, .88), end = p >= .9;
      const press = rate && p > .1 && p < .88 ? Math.abs(Math.sin(run * Math.PI * rate)) : 0;
      const shift = k === 'fast' ? run * 3 : k === 'slow' ? run * 1 : 0;
      const dRed = `M330 130 V104 Q330 80 356 80 H620 Q680 80 680 140 V320 Q680 380 620 380 H372`;
      const dots = Array.from({ length: 14 }, (_, i) => { const [x, y] = along(loop, (i / 14 + shift) % 1); return `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#fff" opacity=".9"/>`; }).join('');
      const bulb = `<g transform="translate(330 ${f(152 + press * 10)})" ${RJ}><ellipse rx="56" ry="${f(32 - press * 13)}" fill="#495057" stroke="#212529" stroke-width="5"/></g>`;
      const flask = `<g ${RJ}><path d="M308 190 V250 L226 420 Q218 444 244 446 H416 Q442 444 434 420 L352 250 V190Z" fill="#fff" fill-opacity=".6" stroke="#4a8cb8" stroke-width="6"/><path d="M269 332 L229 418 Q222 440 246 442 H414 Q438 440 431 418 L391 332Z" fill="#e8434f" opacity=".9"/><path d="M286 312 L254 380" stroke="#fff" stroke-width="7"/></g>`;
      const stem = `<path d="M330 190 V420" stroke="#e8434f" stroke-width="12"/><path d="M330 190 V420" stroke="#4a8cb8" stroke-width="18" opacity=".25"/>`;
      const msg = end ? done_({ slow: '붉은 물이 천천히 돌았어요', fast: '붉은 물이 더 빠르게 돌았어요', stop: '붉은 물이 움직이지 않았어요' }[k], 34) : '';
      return svg(`${day()}<path d="M0 448 H800 V500 H0Z" fill="#d8b98f"/>${flask}${stem}<g fill="none" ${RJ}><path d="${dRed}" stroke="#4a8cb8" stroke-width="28"/><path d="${dRed}" stroke="#e8434f" stroke-width="18"/></g>${dots}<rect x="306" y="178" width="48" height="24" rx="6" fill="#868e96"/>${bulb}${chip(530, 240, { slow: '천천히 누르기', fast: '빠르게 누르기', stop: '누르지 않기' }[k], 38)}${end ? msg : ''}`, '펌프로 붉은 색소 물을 돌리는 실험 장치');
    }
    // 몸속의 심장과 혈관
    const vessel = d => `<path d="${d}" fill="none" stroke="#d6414e" stroke-width="6" ${RJ}/>`;
    const net = () => ['M404 246 C404 220 400 190 400 150 M400 170 C390 150 384 130 382 104 M400 170 C412 150 416 128 418 104', 'M400 196 C360 176 320 178 298 204 C282 250 272 320 262 388 M298 204 C300 230 292 260 292 280', 'M400 196 C440 176 480 178 502 204 C518 250 528 320 538 388 M502 204 C500 230 508 260 508 280', 'M410 280 C404 330 400 380 400 410 M400 410 C380 430 370 470 364 500 M400 410 C420 430 430 470 436 500', 'M402 330 C370 330 350 350 340 372 M402 330 C432 330 452 350 462 372'].map(vessel).join('');
    const bodyHeart = (beat = 1, label = true) => svg(`${day()}<g transform="translate(-160 0)">${torso()}${net()}${heart(416, 250, 1.15 * beat)}</g>${label ? `${chip(590, 170, '심장', 48, '#c2255c')}${chip(590, 230, '주먹만 한 크기', 34)}${chip(590, 340, '혈관', 48, '#c2255c')}${chip(590, 400, '온몸에 퍼져 있어요', 34)}<path d="M548 166 L274 244 M548 336 L372 310" stroke="#495057" stroke-width="4"/>` : ''}`, '심장과 온몸에 퍼진 혈관');
    const hookArt = () => svg(`${day('#fff4ea')}${kid(400, 24, 1, `<g fill="none" ${RJ}><path d="M42 144 C68 178 74 208 58 216 C40 222 20 204 6 188" stroke="${SKINE}" stroke-width="21"/><path d="M42 144 C68 178 74 208 58 216 C40 222 20 204 6 188" stroke="${SKIN}" stroke-width="14"/></g><ellipse cx="0" cy="180" rx="15" ry="11" fill="${SKIN}" stroke="${SKINE}" stroke-width="3" transform="rotate(32 0 180)"/>`, true)}<g fill="none" stroke="#e03e4c" stroke-width="8" ${RJ}><path d="M500 150 q20 22 0 44 M530 134 q36 38 0 76"/></g>${chip(636, 186, '두근두근', 44, '#c2255c')}`, '가슴에 손을 댄 아이');
    const FIRST = ['심장이 펌프처럼 혈액을 온몸으로 보내요', '혈액은 다리 쪽에 가만히 고여 있어요', '혈액은 뼈 속을 따라 흘러요', DK];
    const WHY = ['손으로 펌프를 눌러 본 느낌이 그래서', '도로처럼 이어져 있으니까', G];
    const PK = [['S', '천천히 돌아요'], ['F', '빠르게 돌아요'], ['N', '움직이지 않아요']];
    const TRY = [
      { k: 'slow', btn: '🐢 천천히', q: '펌프를 <em>천천히</em> 눌렀다 떼면 붉은 물은?', picks: PK, whys: WHY, go: '✊ 누르기', ans: ['S'], ms: 5200, play: p => device('slow', p), result: { name: '천천히 누르기', what: '천천히 돌아요', note: '관을 따라 플라스크로 돌아와요' } },
      { k: 'fast', btn: '🐇 빠르게', q: '펌프를 <em>빠르게</em> 눌렀다 떼면?', picks: PK, whys: WHY, go: '✊ 누르기', ans: ['F'], ms: 5200, play: p => device('fast', p), result: { name: '빠르게 누르기', what: '빠르게 돌아요', note: '누를 때마다 밀려 나가요' } },
      { k: 'stop', btn: '✋ 안 누르기', q: '펌프를 <em>누르지 않으면</em>?', picks: PK, whys: WHY, go: '⏰ 지켜보기', ans: ['N'], ms: 3600, play: p => device('stop', p), result: { name: '누르지 않기', what: '움직이지 않아요', note: '밀어 주는 힘이 없어요' } },
    ];
    const match = () => svg(`${day('#fff7e0')}${chip(400, 80, '장치와 몸을 견주기', 44, '#c2255c')}${[['펌프', '심장'], ['투명 관', '혈관'], ['붉은 색소 물', '혈액']].map(([a, b], i) => `${chip(220, 200 + i * 100, a, 44)}<path d="M370 ${186 + i * 100} h60 l-18 -14 m18 14 l-18 14" fill="none" stroke="#e8590c" stroke-width="8" ${RJ}/>${chip(580, 200 + i * 100, b, 44, '#c2255c')}`).join('')}`, '펌프는 심장, 투명 관은 혈관, 붉은 색소 물은 혈액');
    const card = i => i === 0 ? bodyHeart() : i === 1 ? match() : i === 2 ? list('혈액이 나르는 것', ['영양소와 산소', '이산화 탄소', '노폐물']) : svg(`${day()}<g transform="translate(-160 0)">${torso()}${net()}${heart(416, 250, 1.15)}</g>${chip(580, 180, '심장에서 나가', 40)}${chip(580, 260, '온몸을 돌고', 40)}${chip(580, 340, '다시 심장으로!', 40, '#c2255c')}`, '혈액이 심장에서 나가 온몸을 돌고 돌아오는 그림');
    const Q_PRAC = [
      { q: '실험 장치의 <em>펌프</em>는 우리 몸의 무엇과 같을까요?', opts: ['심장', '혈관', '혈액'], ans: '심장', hints: ['붉은 물을 밀어 보냈어요.'], why: '맞아요! <em>심장</em>이 펌프 작용을 해요.', art: s => s ? match() : device('slow', 0) },
      { q: '<em>심장</em>은 몸의 어디에 있을까요?', opts: ['가슴 가운데에서 왼쪽으로 약간', '배 아래쪽', '등허리 양옆'], ans: '가슴 가운데에서 왼쪽으로 약간', hints: ['두근두근 뛰는 곳을 만져 봐요.'], why: '맞아요! 크기는 <em>자기 주먹만</em> 해요.', art: s => s ? bodyHeart() : hookArt() },
      { q: '<em>혈관</em>이 하는 일은?', opts: ['혈액이 지나가는 통로예요', '음식물을 잘게 쪼개요', '숨을 들이마셔요'], ans: '혈액이 지나가는 통로예요', hints: ['장치의 투명 관을 떠올려요.'], why: '맞아요! 혈관은 <em>혈액의 길</em>이에요.', art: s => s ? bodyHeart() : device('stop', 0) },
    ];
    window.SROOM.add({
      id: 's5144', labStep: 2, reviewLabel: '🫀 장치 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 가슴에 손을 대 봐요. <em>두근두근</em>, 무엇이 뛰고 있을까요?`, sub: '펌프 장치로 알아봐요.' }),
        S_.first({ art: hookArt, q: '<em>혈액</em>은 어떻게 온몸으로 갈까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>펌프</em>를 눌러 붉은 색소 물을 지켜봐요.', art: k => device(k || 'stop', 0), thumb: k => thumbOf(device(k, 1)), cases: TRY, after: conclude('심장은 펌프처럼 혈액을 내보내고, 혈액은 혈관을 따라 온몸을 돈 뒤 다시 심장으로 돌아와요. 이것을 혈액 순환이라고 해요.') }),
        S_.concept({ head: '순환기관을 알아봐요. 카드를 하나씩 눌러요.', cards: ['순환기관에는 <em>심장</em>과 <em>혈관</em>이 있어요.', '펌프는 <em>심장</em>, 관은 <em>혈관</em>, 색소 물은 <em>혈액</em>과 같아요.', '혈액은 <em>영양소, 산소, 이산화 탄소, 노폐물</em>을 날라요.', '혈액은 <em>돌고 돌아</em> 심장으로 와요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: match, opts: FIRST, q: '<em>심장이 멈추지 않고 뛰어야 하는 까닭</em>을 말해 봐요.', wonders: ['피는 왜 빨갈까?', '잠잘 때도 심장이 뛸까?', '심장 충격기는 왜 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 혈액이 도는 길을 알아냈어요!`,
      qNames: { p0: '펌프와 심장', p1: '심장의 위치', p2: '혈관이 하는 일' },
      preds: predsOf([['try', TRY]]),
      talk: ['손목에 손가락을 살짝 대고 맥박을 함께 세어 볼까? 세게 누르지 않아요.', '“우리 동네 도로와 혈관은 무엇이 닮았을까?”'],
      limits: ['실제 심장은 밖에서 눌러 주지 않아도 스스로 뛰어요.', '혈관 그림은 큰 길만 몇 개 그렸어요. 실제 혈관은 아주 가는 것까지 온몸에 퍼져 있어요.'],
    });
  }

  /* =========================================================
     s5145 숨 쉬는 길 [6과04-02]
     ========================================================= */
  if (has('s5145')) {
    // 페트병 호흡기관 모형. d=아래를 누른 정도
    function bottle(d, air) {
      const br = lerp(70, 34, d), len = lerp(116, 76, d);
      return `<g ${RJ}><path d="M330 130 H410 C410 160 470 176 470 222 V${f(424)} Q470 448 446 450 C420 ${f(450 - d * 74)} 320 ${f(450 - d * 74)} 294 450 Q270 448 270 424 V222 C270 176 330 160 330 130Z" fill="#d7f0ff" fill-opacity=".55" stroke="#4a8cb8" stroke-width="6"/>
        <path d="M370 222 C${f(370 - br * .5)} 226 ${f(370 - br)} ${f(222 + len * .4)} ${f(370 - br)} ${f(222 + len * .65)} C${f(370 - br)} ${f(222 + len * 1.12)} ${f(370 + br)} ${f(222 + len * 1.12)} ${f(370 + br)} ${f(222 + len * .65)} C${f(370 + br)} ${f(222 + len * .4)} ${f(370 + br * .5)} 226 370 222Z" fill="#ff8787" fill-opacity=".9" stroke="#c92a2a" stroke-width="5"/>
        <path d="M370 66 V230" stroke="#f76707" stroke-width="18"/><path d="M364 70 V228" stroke="#ffd8a8" stroke-width="4"/><rect x="324" y="106" width="92" height="28" rx="7" fill="#495057"/>
        ${d > .03 ? `<path d="M370 500 V${f(452 - d * 58)}" stroke="#e8590c" stroke-width="16"/><path d="M350 ${f(470 - d * 56)} L370 ${f(448 - d * 56)} L390 ${f(470 - d * 56)}" fill="none" stroke="#e8590c" stroke-width="12"/>` : ''}</g>${air}`;
    }
    const arrows = (dir, t) => Array.from({ length: 3 }, (_, i) => { const u = (t * 2 + i / 3) % 1, y = dir > 0 ? lerp(12, 62, u) : lerp(62, 12, u); return `<path d="M${416 + i * 22} ${f(y)} v${dir * 22} m${-9} ${-dir * 10} l9 ${dir * 10} l9 ${-dir * 10}" fill="none" stroke="#1c7ed6" stroke-width="7" ${RJ}/>`; }).join('');
    const airPath = s => [[400, 72], [400, 110], [400, 200], [400 + s * 28, 222], [400 + s * 40, 250], [400 + s * 54, 272]];
    function breath(k, p) {
      if (k === 'push' || k === 'free') {
        const t = seg(p, .15, .8), e = ease(t), d = k === 'push' ? e : 1 - e, end = p >= .85;
        const msg = end ? done_(k === 'push' ? '풍선이 작아지고 공기가 나갔어요' : '풍선이 커지고 공기가 들어왔어요', 32, 400, 36) : '';
        return svg(`${day()}${bottle(p > 0 ? d : k === 'free' ? 1 : 0, p > .15 && p < .82 ? arrows(k === 'push' ? -1 : 1, t) : '')}${chip(140, 250, k === 'push' ? '아래를' : '손을', 40)}${chip(140, 306, k === 'push' ? '누르기' : '놓기', 40)}${msg}`, k === 'push' ? '페트병 아래를 누르는 호흡기관 모형' : '누르던 손을 놓는 호흡기관 모형');
      }
      const t = seg(p, .1, .85), end = p >= .9, s_ = k === 'in' ? 1 : -1;
      const size = p <= 0 ? (k === 'in' ? 0 : 1) : k === 'in' ? ease(t) : 1 - ease(t);
      const dots = p > .1 && p < .88 ? [-1, 1].flatMap(side => [0, 1, 2, 3].map(i => { const u = clamp(t * 1.8 - i * .22); if (u <= 0 || u >= 1) return ''; const [x, y] = along(airPath(side), k === 'in' ? u : 1 - u); return `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="#4dabf7" stroke="#fff" stroke-width="2"/>`; })).join('') : '';
      const msg = end ? done_(k === 'in' ? '코 → 숨관 → 숨관가지 → 폐' : '폐 → 숨관가지 → 숨관 → 코', 34) : '';
      return svg(`${day()}${torso()}${windpipe()}${lungs(size)}${branches()}${dots}${chip(140, 230, k === 'in' ? '숨을' : '숨을', 42)}${chip(140, 290, k === 'in' ? '들이마시기' : '내쉬기', 42)}${msg}`, k === 'in' ? '숨을 들이마실 때 공기가 가는 길' : '숨을 내쉴 때 공기가 나가는 길');
    }
    const hookArt = () => svg(`${day('#e9f9ee')}${[[110, 1.1], [680, 1], [580, .7]].map(([x, s]) => `<g transform="translate(${x} 440) scale(${s})"><rect x="-16" y="-110" width="32" height="110" fill="#8a5a33"/><path d="M-90 -110 Q-110 -200 -40 -220 Q-40 -300 30 -270 Q110 -260 80 -190 Q130 -130 60 -110Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="5" ${RJ}/></g>`).join('')}<path d="M0 440 H800 V500 H0Z" fill="#8ce99a"/>${kid(360, 30, .92)}<g fill="none" stroke="#1c7ed6" stroke-width="7" ${RJ}><path d="M250 96 q40 -12 76 6 M236 130 q48 -6 86 -12"/></g>`, '숲에서 숨을 크게 들이마시는 아이');
    const FIRST = ['코로 들어온 공기가 관을 지나 폐로 가요', '공기가 입에서 위로 내려가요', '공기는 코에서만 머물다 나가요', DK];
    const WHY = ['숨 쉴 때 가슴이 움직여서', '관이 이어져 있으니까', G];
    const TRY = [
      { k: 'in', btn: '😤 들이마시기', q: '<em>숨을 들이마실 때</em> 공기가 지나는 순서는?', picks: [['A', '코 → 숨관 → 숨관가지 → 폐'], ['B', '폐 → 숨관가지 → 숨관 → 코'], ['C', '코 → 식도 → 위 → 폐']], whys: WHY, go: '💨 따라가기', ans: ['A'], ms: 4600, play: p => breath('in', p), result: { name: '들이마시기', what: '코 → 숨관 → 숨관가지 → 폐', note: '폐가 커져요' } },
      { k: 'out', btn: '😮‍💨 내쉬기', q: '<em>숨을 내쉴 때</em>는 어떤 순서일까요?', picks: [['A', '코 → 숨관 → 숨관가지 → 폐'], ['B', '폐 → 숨관가지 → 숨관 → 코'], ['C', '위 → 식도 → 입']], whys: WHY, go: '💨 따라가기', ans: ['B'], ms: 4600, play: p => breath('out', p), result: { name: '내쉬기', what: '폐 → 숨관가지 → 숨관 → 코', note: '폐가 작아져요' } },
      { k: 'push', btn: '👇 모형 누르기', q: '페트병 모형의 <em>아래를 누르면</em> 속의 풍선은?', picks: [['U', '커져요'], ['D', '작아져요'], ['N', '그대로예요']], whys: WHY, go: '👇 누르기', ans: ['D'], ms: 4200, play: p => breath('push', p), result: { name: '아래 누르기', what: '작아져요', note: '숨을 내쉴 때와 같아요' } },
      { k: 'free', btn: '✋ 손 놓기', q: '누르던 손을 <em>놓으면</em> 풍선은?', picks: [['U', '커져요'], ['D', '더 작아져요'], ['N', '그대로예요']], whys: WHY, go: '✋ 놓기', ans: ['U'], ms: 4200, play: p => breath('free', p), result: { name: '손 놓기', what: '커져요', note: '숨을 들이마실 때와 같아요' } },
    ];
    const parts = i => {
      const on = ['', 'pipe', 'branch', 'lung'][i] || '', name = ['코', '숨관', '숨관가지', '폐'][i];
      const desc = [['공기가', '드나드는 곳'], ['굵고 곧은 관', '공기의 통로'], ['나뭇가지 모양', '숨관과 폐를 이어요'], ['가슴 좌우 1쌍', '주머니 모양']][i];
      const nose = i === 0 ? `<ellipse cx="400" cy="76" rx="18" ry="14" fill="none" stroke="#f59f00" stroke-width="7"/>` : '';
      return svg(`${day('#fff7e0')}<g transform="translate(-170 0)">${torso()}${windpipe(on)}${lungs(0, on)}${branches(on)}${nose}</g>${chip(590, 170, name, 56, '#c2255c')}${chip(590, 270, desc[0], 36)}${chip(590, 330, desc[1], 36)}`, `호흡기관 가운데 ${name}`);
    };
    const gas = () => svg(`${day()}<g transform="translate(-170 0)">${torso()}${windpipe()}${lungs(0)}${branches()}</g>${chip(590, 150, '폐에서', 44, '#c2255c')}${chip(590, 240, '산소를 받아들이고', 36)}${chip(590, 310, '이산화 탄소를', 36)}${chip(590, 370, '내보내요', 36)}`, '폐에서 산소를 받아들이고 이산화 탄소를 내보냄');
    const Q_MYTH = [{ q: '친구가 말해요. “<em>내쉬는 공기</em>에는 산소가 하나도 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['몸이 산소를 모두 써 버릴까요?'], why: '맞아요! 내쉬는 공기에도 <em>산소가 남아</em> 있어요.', art: s => s ? breath('out', 1) : talk('“내쉬는 공기에는', '산소가 없어.”') }];
    const Q_PRAC = [
      { q: '<em>숨관</em>과 <em>폐</em>를 이어 주는 것은?', opts: ['숨관가지', '식도', '혈관'], ans: '숨관가지', hints: ['나뭇가지처럼 생겼어요.'], why: '맞아요! <em>숨관가지</em>예요.', art: s => s ? parts(2) : breath('in', 0) },
      { q: '폐로 들어온 공기에서 몸이 <em>받아들이는</em> 것은?', opts: ['산소', '영양소', '노폐물'], ans: '산소', hints: ['숨 쉬며 얻는 기체예요.'], why: '맞아요! 그리고 <em>이산화 탄소</em>를 내보내요.', art: s => s ? gas() : breath('in', 0) },
      { q: '페트병 모형의 <em>풍선</em>은 무엇을 나타낼까요?', opts: ['폐', '심장', '위'], ans: '폐', hints: ['공기가 드나들었어요.'], why: '맞아요! 풍선은 <em>폐</em>, 빨대는 공기의 길이에요.', art: s => s ? breath('free', 1) : breath('push', 0) },
    ];
    window.SROOM.add({
      id: 's5145', labStep: 2, reviewLabel: '💨 숨길 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 숲에서 <em>숨을 크게</em> 들이마셨어요. 그 공기는 어디로 갈까요?`, sub: '공기를 따라가 봐요.' }),
        S_.first({ art: hookArt, q: '들이마신 <em>공기</em>는 어디로 갈까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c2', head: '<em>몸속</em>과 <em>페트병 모형</em>을 살펴봐요.', art: k => breath(k || 'in', 0), thumb: k => thumbOf(breath(k, 1)), cases: TRY, after: conclude('숨을 들이마시고 내쉬는 활동을 호흡이라고 해요. 들이마신 공기는 코, 숨관, 숨관가지를 거쳐 폐로 가고, 내쉴 때는 거꾸로 나가요.') }),
        S_.concept({ head: '호흡기관을 하나씩 알아봐요. 카드를 눌러요.', cards: ['<em>코</em>는 공기가 드나드는 곳이에요.', '<em>숨관</em>은 공기가 지나는 굵은 관이에요.', '<em>숨관가지</em>는 숨관과 폐를 이어요.', '<em>폐</em>에서 산소를 받아들이고 이산화 탄소를 내보내요.'], art: parts }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: gas, opts: FIRST, q: '<em>숨을 쉬어야 하는 까닭</em>을 “산소”를 넣어 말해 봐요.', wonders: ['잠수부는 왜 공기통을 멜까?', '달리면 왜 숨이 찰까?', '재채기는 왜 나올까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 숨 쉬는 길을 알아냈어요!`,
      qNames: { m0: '내쉬는 공기', p0: '숨관과 폐를 잇는 것', p1: '받아들이는 것', p2: '풍선의 뜻' },
      preds: predsOf([['try', TRY]]),
      talk: ['가슴에 손을 얹고 함께 크게 숨 쉬며 가슴이 어떻게 움직이는지 느껴 볼까?', '페트병, 풍선, 빨대로 모형을 만들어 봐요. 뚜껑 구멍 뚫기는 어른이 해요.'],
      limits: ['실제로 숨을 쉴 때는 갈비뼈와 가로막이 움직여 가슴 속 공간이 커지고 작아져요. 페트병 아래를 누르는 것은 이것을 흉내 낸 거예요.', '파란 점은 공기가 가는 길을 보여 주려고 그린 거예요.'],
    });
  }

  /* =========================================================
     s5146 노폐물 내보내기 [6과04-02]
     ========================================================= */
  if (has('s5146')) {
    const NAME = { kidney: '콩팥', ureter: '오줌관', bladder: '방광', urethra: '요도' };
    const back = (on, fill, extra = '') => `<g transform="translate(-175 0)">${torso(true)}${urine(on, fill)}${extra}</g>`;
    const lens = inner => `<circle cx="590" cy="244" r="180" fill="#fff" stroke="#f59f00" stroke-width="8"/>${inner}`;
    function zoom(k, t) {
      const C = 590, Y = 244;
      if (k === 'kidney') { const dots = Array.from({ length: 9 }, (_, i) => { const u = (t * 1.4 + i / 9) % 1, waste = i % 3 === 0; const x = lerp(C - 160, C + 160, u), y = waste && u > .5 ? Y - 80 + (u - .5) * 340 : Y - 80 + (i % 2) * 22; return waste ? `<path d="M${f(x > C ? C : x)} ${f(y - 9)} l9 9 l-9 9 l-9 -9z" fill="#fab005" stroke="#8a6116" stroke-width="2"/>` : `<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#e8434f"/>`; }).join(''); return `<path d="M${C - 172} ${Y - 80} H${C + 172}" stroke="#ffc9c9" stroke-width="56" ${RJ}/><g transform="translate(${C} ${Y + 4}) scale(2)"><path d="M8 -30 C-22 -36 -30 -12 -26 6 C-22 28 -2 34 12 26 C24 18 16 8 8 4 C0 0 0 -6 8 -10 C18 -16 22 -28 8 -30Z" fill="#b5473f" stroke="#76251f" stroke-width="3" opacity=".55"/></g>${dots}${t > .5 ? drop(C - 8, Y + 112, 22) : ''}`; }
      if (k === 'ureter') return `<path d="M${C - 40} ${Y - 160} C${C - 80} ${Y - 40} ${C + 40} ${Y + 40} ${C} ${Y + 160} M${C + 34} ${Y - 160} C${C - 6} ${Y - 40} ${C + 114} ${Y + 40} ${C + 74} ${Y + 160}" fill="none" stroke="#a9822a" stroke-width="10" ${RJ}/>${[0, 1, 2].map(i => { const u = (t * 1.2 + i / 3) % 1; const [x, y] = along([[C, Y - 140], [C - 20, Y - 60], [C + 14, Y], [C + 48, Y + 60], [C + 38, Y + 140]], u); return drop(x, y, 17); }).join('')}`;
      if (k === 'bladder') { const h = lerp(20, 130, t); return `<clipPath id="bladW"><ellipse cx="${C}" cy="${Y + 10}" rx="118" ry="100"/></clipPath><ellipse cx="${C}" cy="${Y + 10}" rx="118" ry="100" fill="#fff4cc"/><g clip-path="url(#bladW)"><rect x="${C - 130}" y="${f(Y + 110 - h)}" width="260" height="${f(h + 10)}" fill="#ffd43b"/></g><ellipse cx="${C}" cy="${Y + 10}" rx="118" ry="100" fill="none" stroke="#a9822a" stroke-width="10"/>${t < 1 ? drop(C - 30, Y - 130 + ((t * 300) % 70), 12) + drop(C + 30, Y - 130 + ((t * 300 + 35) % 70), 12) : ''}`; }
      const left = 1 - seg(t, .1, 1);
      return `<ellipse cx="${C}" cy="${Y - 70}" rx="88" ry="70" fill="#fff4cc" stroke="#a9822a" stroke-width="9"/><ellipse cx="${C}" cy="${f(Y - 70 + (1 - left) * 30)}" rx="${f(76 * left)}" ry="${f(56 * left)}" fill="#ffd43b"/><path d="M${C - 20} ${Y - 4} V${Y + 100} M${C + 20} ${Y - 4} V${Y + 100}" stroke="#a9822a" stroke-width="9" ${RJ}/>${[0, 1].map(i => t > .1 && t < 1 ? drop(C, Y + 10 + ((t * 260 + i * 60) % 120), 14) : '').join('')}<path d="M${C} ${Y + 122} v34 m-16 -16 l16 16 l16 -16" fill="none" stroke="#e8590c" stroke-width="9" ${RJ}/>`;
    }
    function filt(k, p) {
      const t = seg(p, .15, .9), end = p >= .92;
      const fill = k === 'bladder' ? lerp(.15, .9, t) : k === 'urethra' ? lerp(.9, .1, t) : .3;
      const msg = end ? done_({ kidney: '혈액 속 노폐물을 걸러 냈어요', ureter: '오줌이 방광 쪽으로 갔어요', bladder: '오줌이 차곡차곡 모였어요', urethra: '오줌이 몸 밖으로 나갔어요' }[k], 32, 590, 476) : '';
      return svg(`${day()}${back(p > 0 ? k : '', p > 0 ? fill : k === 'urethra' ? .9 : .15)}${lens(p > .1 ? zoom(k, t) : `<text x="590" y="284" font-size="110" text-anchor="middle" fill="#e8590c">?</text>`)}${chip(590, 52, NAME[k], 44)}${msg}`, `${NAME[k]}이 하는 일`);
    }
    const hookArt = () => svg(`${day('#eef4ff')}<g transform="translate(400 0)" ${RJ}><rect x="-110" y="70" width="220" height="370" rx="30" fill="#fff" stroke="#495057" stroke-width="7"/><rect x="-84" y="100" width="168" height="120" rx="12" fill="#d0ebff" stroke="#1c7ed6" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M-84 ${250 + i * 40} H84" stroke="#868e96" stroke-width="14"/>`).join('')}<path d="M-50 40 q10 16 -4 30 M0 34 q10 16 -4 30 M50 40 q10 16 -4 30" fill="none" stroke="#74c0fc" stroke-width="7"/></g>${chip(170, 260, '더러운 공기', 40)}${chip(640, 260, '깨끗한 공기', 40)}<path d="M270 300 h30 M500 300 h30 m-14 -12 l14 12 l-14 12" fill="none" stroke="#e8590c" stroke-width="9" ${RJ}/>`, '공기를 걸러 주는 공기 청정기');
    const FIRST = ['몸에 생긴 노폐물을 걸러 오줌으로 내보내요', '마신 물이 그대로 방광으로 가요', '노폐물은 몸속에 계속 쌓여요', DK];
    const P_ = [['F', '혈액 속 노폐물을 걸러 내요'], ['T', '오줌을 방광으로 보내는 길'], ['S', '오줌을 모아 두었다가 내보내요'], ['O', '오줌이 몸 밖으로 나가는 길']];
    const WHY = ['생김새를 보니', '이어진 순서를 보니', G];
    const mk = (k, ans, note) => ({ k, btn: `${{ kidney: '🫘', ureter: '〰️', bladder: '🎈', urethra: '⬇️' }[k]} ${NAME[k]}`, q: `<em>${NAME[k]}</em>은 어떤 일을 할까요?`, picks: P_, whys: WHY, go: '🔍 들여다보기', ans: [ans], ms: 5000, play: p => filt(k, p), result: { name: NAME[k], what: P_.find(x => x[0] === ans)[1], note } });
    const ORG = [mk('kidney', 'F', '강낭콩 모양, 2개예요'), mk('ureter', 'T', '가늘고 긴 관이에요'), mk('bladder', 'S', '작은 공처럼 생겼어요'), mk('urethra', 'O', '몸 밖과 이어져요')];
    const order = () => svg(`${day('#fff7e0')}${chip(400, 76, '노폐물이 나가는 길', 46, '#c2255c')}${['혈액', '콩팥', '오줌관'].map((t, i) => chip(150 + i * 250, 210, t, 46)).join('')}${['방광', '요도', '몸 밖'].map((t, i) => chip(150 + i * 250, 350, t, 46)).join('')}${[275, 525].map(x => `<path d="M${x - 24} 195 h46 l-14 -12 m14 12 l-14 12 M${x - 24} 335 h46 l-14 -12 m14 12 l-14 12" fill="none" stroke="#e8590c" stroke-width="7" ${RJ}/>`).join('')}<path d="M650 236 C650 280 150 260 150 300 l-12 -16 m12 16 l13 -15" fill="none" stroke="#e8590c" stroke-width="7" ${RJ}/>`, '혈액, 콩팥, 오줌관, 방광, 요도, 몸 밖의 순서');
    const where = () => svg(`${day()}${back('kidney', .3)}${chip(590, 180, '콩팥', 56, '#c2255c')}${chip(590, 270, '등허리 쪽', 40)}${chip(590, 330, '좌우에 2개', 40)}`, '뒷모습에서 본 콩팥의 위치');
    const card = i => i === 0 ? list('배설이란?', ['몸에 생긴 노폐물을', '몸 밖으로', '내보내는 과정']) : i === 1 ? where() : i === 2 ? order() : list('내보내지 않으면?', ['노폐물이 몸에 쌓여', '건강에 해로워요']);
    const Q_PRAC = [
      { q: '혈액에 있는 <em>노폐물을 걸러 내는</em> 곳은?', opts: ['콩팥', '방광', '위'], ans: '콩팥', hints: ['강낭콩 모양이에요.'], why: '맞아요! <em>콩팥</em>이 걸러요.', art: s => s ? filt('kidney', 1) : svg(`${day()}${torso(true)}${urine('', .3)}`, '뒷모습의 배설기관') },
      { q: '<em>방광</em>이 하는 일은?', opts: ['오줌을 모아 두었다가 내보내요', '혈액을 온몸으로 보내요', '산소를 받아들여요'], ans: '오줌을 모아 두었다가 내보내요', hints: ['작은 공처럼 생겼어요.'], why: '맞아요! 모았다가 <em>요도</em>로 내보내요.', art: s => s ? filt('bladder', 1) : svg(`${day()}${torso(true)}${urine('', .3)}`, '뒷모습의 배설기관') },
      { q: '<em>물을 많이</em> 마시면 어떻게 될까요?', opts: ['오줌의 양이 늘어요', '오줌관이 없어져요', '콩팥이 쉬어요'], ans: '오줌의 양이 늘어요', hints: ['화장실에 자주 가게 돼요.'], why: '맞아요! 방광이 더 자주 <em>차요</em>.', art: () => svg(`${day('#e9f6ff')}<g ${RJ}><path d="M320 120 L344 420 Q348 440 370 440 H430 Q452 440 456 420 L480 120Z" fill="#fff" fill-opacity=".6" stroke="#4a8cb8" stroke-width="8"/><path d="M330 200 L346 416 Q350 432 370 432 H430 Q450 432 454 416 L470 200Z" fill="#a5d8ff"/></g>`, '물이 든 컵') },
    ];
    window.SROOM.add({
      id: 's5146', labStep: 2, reviewLabel: '🫘 콩팥 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 공기 청정기는 더러운 것을 걸러요. 우리 몸에도 <em>거르는 곳</em>이 있을까요?`, sub: '몸의 뒷모습을 살펴봐요.' }),
        S_.first({ art: hookArt, q: '몸에 생긴 <em>노폐물</em>(필요 없거나 해로운 것)은 어떻게 될까?', opts: FIRST }),
        S_.trials({ key: 'org', cols: 'c2', head: '<em>배설기관</em>을 하나씩 들여다봐요.', art: k => filt(k || 'kidney', 0), thumb: k => thumbOf(filt(k, 1)), cases: ORG, after: conclude('몸에 생긴 노폐물을 몸 밖으로 내보내는 과정을 배설이라고 해요. 콩팥이 혈액의 노폐물을 거르면 오줌이 되어 오줌관, 방광, 요도를 거쳐 몸 밖으로 나가요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['노폐물을 내보내는 것이 <em>배설</em>이에요.', '<em>콩팥</em>은 등허리 쪽 좌우에 2개 있어요.', '노폐물은 <em>정해진 길</em>로 나가요.', '노폐물을 <em>내보내지 못하면</em> 몸에 해로워요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: order, opts: FIRST, q: '<em>오줌이 만들어져 나가기까지</em>를 순서대로 말해 봐요.', wonders: ['땀에도 노폐물이 있을까?', '오줌 색은 왜 달라질까?', '콩팥이 아프면 어떻게 할까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 노폐물이 나가는 길을 알아냈어요!`,
      qNames: { p0: '거르는 곳', p1: '방광', p2: '물을 많이 마시면' },
      preds: predsOf([['org', ORG]]),
      talk: ['등허리에 손을 대고 콩팥이 있는 곳을 함께 짚어 볼까?', '“오줌을 너무 오래 참으면 왜 안 좋을까?”'],
      limits: ['배설기관은 뒤에서 본 모습으로 그렸어요. 노란색과 노란 조각은 노폐물을 알아보기 쉽게 나타낸 것이에요.', '콩팥 속에서 일어나는 자세한 과정은 나중에 배워요.'],
    });
  }

  /* =========================================================
     s5147 운동하면 생기는 일 [6과04-02]
     ========================================================= */
  if (has('s5147')) {
    const VAL = { sit: [80, 20], run: [125, 34], rest: [86, 22] };
    const NM = { sit: '가만히 앉아 있기', run: '1분 제자리 뛰기', rest: '뛴 뒤 쉬기' };
    function runner(x, y, ph) {
      const a = Math.sin(ph), up = Math.abs(a) * 16;
      const limb = (d, w, col, edge) => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 7}" ${RJ}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`;
      const la = Math.max(0, a) * 60, lb = Math.max(0, -a) * 60;
      return `<g transform="translate(${x} ${f(y - up)})">${limb(`M-18 250 Q${f(-30 - la * .4)} ${f(310 - la * .7)} ${f(-24 - la * .2)} ${f(372 - la)}`, 24, '#5c7cfa', '#364fc7')}${limb(`M18 250 Q${f(30 + lb * .4)} ${f(310 - lb * .7)} ${f(24 + lb * .2)} ${f(372 - lb)}`, 24, '#5c7cfa', '#364fc7')}${limb(`M-30 140 Q-70 ${f(176 - a * 18)} ${f(-62 - a * 10)} ${f(214 - a * 46)}`, 17, SKIN, SKINE)}${limb(`M30 140 Q70 ${f(176 + a * 18)} ${f(62 - a * 10)} ${f(214 + a * 46)}`, 17, SKIN, SKINE)}<path d="M-20 108 C-42 116 -46 132 -40 150 L-30 262 H30 L40 150 C46 132 42 116 20 108Z" fill="#a5d8ff" stroke="#2f74c0" stroke-width="4" ${RJ}/><circle cx="0" cy="62" r="46" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/><path d="M-48 60 C-52 18 -26 6 0 6 C28 6 52 18 48 60 C38 42 30 36 20 36 C4 46 -24 46 -36 36 C-42 42 -46 50 -48 60Z" fill="${HAIR}"/><circle cx="-15" cy="62" r="5" fill="#33241c"/><circle cx="15" cy="62" r="5" fill="#33241c"/><path d="M-12 82 q12 10 24 0" fill="none" stroke="#a5494a" stroke-width="4"/></g>`;
    }
    const sitter = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-70 170 V360 M-70 270 H50 M44 270 V360" stroke="#8a5a33" stroke-width="16"/><path d="M-20 252 H64 Q84 254 84 276 V356 H56 V282 H-20Z" fill="#5c7cfa" stroke="#364fc7" stroke-width="4"/><path d="M-34 108 C-56 116 -60 134 -54 154 L-40 266 H22 L30 150 C36 132 30 116 8 108Z" fill="#a5d8ff" stroke="#2f74c0" stroke-width="4"/><path d="M14 146 Q40 200 20 232 Q40 244 56 244" fill="none" stroke="${SKINE}" stroke-width="24"/><path d="M14 146 Q40 200 20 232 Q40 244 56 244" fill="none" stroke="${SKIN}" stroke-width="17"/><circle cx="-12" cy="62" r="46" fill="${SKIN}" stroke="${SKINE}" stroke-width="4"/><path d="M-60 60 C-64 18 -38 6 -12 6 C16 6 40 18 36 60 C26 42 18 36 8 36 C-8 46 -36 46 -48 36 C-54 42 -58 50 -60 60Z" fill="${HAIR}"/><circle cx="-24" cy="62" r="5" fill="#33241c"/><circle cx="6" cy="62" r="5" fill="#33241c"/><path d="M-20 82 q11 8 22 0" fill="none" stroke="#a5494a" stroke-width="4"/></g>`;
    function meter(k, p) {
      const t = seg(p, .05, .5), count = seg(p, .5, .88), end = p >= .9;
      const [hr, br] = VAL[k];
      const fig = k === 'run' ? runner(210, 46, p > 0 && p < .5 ? t * 40 : 0) : sitter(200, 70);
      const clockG = k === 'rest' && p > 0 && p < .5 ? `<g transform="translate(360 90)"><circle r="44" fill="#fff" stroke="#495057" stroke-width="6"/><path d="M0 0 V-30" stroke="#1d3b57" stroke-width="6" ${RJ} transform="rotate(${f(t * 1800)})"/></g>` : '';
      const n = v => p < .5 ? '-' : String(Math.round(v * count));
      const beat = p >= .5 && p < .88 ? 1 + Math.abs(Math.sin(count * (k === 'run' ? 30 : 18))) * .25 : 1;
      const panel = `<rect x="430" y="70" width="340" height="340" rx="26" fill="#fff" stroke="#495057" stroke-width="6"/>${heart(490, 160, beat)}${chip(640, 150, '1분 맥박 수', 30)}${chip(640, 214, `${n(hr)}회`, 56, '#c2255c')}<g transform="translate(490 318) scale(${f(beat)})"><path d="M-4 -34 V4 M-6 0 C-40 -12 -40 32 -30 34 C-18 36 -8 24 -6 14 M-2 0 C32 -12 32 32 22 34 C10 36 0 24 -2 14" fill="none" stroke="#1c7ed6" stroke-width="8" ${RJ}/></g>${chip(640, 298, '1분 호흡수', 30)}${chip(640, 362, `${n(br)}회`, 56, '#1864ab')}`;
      const msg = end ? done_({ sit: '기준이 되는 값을 재었어요', run: '맥박 수와 호흡수가 늘었어요', rest: '다시 줄어들었어요' }[k], 34) : '';
      return svg(`${day(k === 'run' ? '#fff4ea' : '#eef7ff')}<path d="M0 440 H800 V500 H0Z" fill="#d8b98f"/>${fig}${clockG}${panel}${chip(210, 40, NM[k], 36)}${msg}`, `${NM[k]} 뒤 맥박 수와 호흡수 재기`);
    }
    const hookArt = () => svg(`${day('#fff4ea')}<path d="M0 440 H800 V500 H0Z" fill="#d8b98f"/>${runner(400, 46, 1.3)}<g fill="none" stroke="#868e96" stroke-width="7" ${RJ}><path d="M240 200 h60 M230 250 h80 M250 300 h50"/></g>${drop(478, 96, 10, '#a5d8ff', '#1c7ed6')}${drop(496, 130, 8, '#a5d8ff', '#1c7ed6')}${chip(630, 190, '헉헉', 50, '#1864ab')}${chip(630, 290, '두근두근', 50, '#c2255c')}`, '달리고 나서 숨이 찬 아이');
    const FIRST = ['운동에 필요한 것을 빨리 나르려고 함께 바빠져요', '다리만 움직이고 다른 기관은 그대로예요', '심장은 쉬고 근육만 일해요', DK];
    const PK = [['U', '앉아 있을 때보다 늘어요'], ['S', '앉아 있을 때와 똑같아요'], ['D', '앉아 있을 때보다 줄어요']];
    const WHY = ['달리고 나면 숨이 차서', '몸은 늘 똑같이 일하니까', G];
    const TRY = [
      { k: 'sit', btn: '🪑 앉아서 재기', q: '먼저 <em>가만히 앉아서</em> 재요. 1분 동안 심장은 몇 번쯤 뛸까요?', picks: [['A', '10번쯤'], ['B', '80번쯤'], ['C', '1000번쯤']], whys: ['손목을 짚어 보니', '그냥 그럴 것 같아서', '친구에게 들어서'], go: '⏱️ 재기', ans: ['B'], ms: 4600, play: p => meter('sit', p), result: { name: '앉아서', what: '80번쯤', note: '맥박 80회, 호흡 20회 (예시)' } },
      { k: 'run', btn: '🏃 뛰고 재기', q: '<em>1분 제자리 뛰기</em>를 한 바로 뒤에는?', picks: PK, whys: WHY, go: '🏃 뛰고 재기', ans: ['U'], ms: 5600, play: p => meter('run', p), result: { name: '뛴 바로 뒤', what: '앉아 있을 때보다 늘어요', note: '맥박 125회, 호흡 34회 (예시)' } },
      { k: 'rest', btn: '😌 쉬고 재기', q: '<em>5분쯤 쉰 뒤</em>에 다시 재면, 뛴 바로 뒤보다?', picks: [['U', '더 늘어요'], ['S', '그대로예요'], ['D', '줄어들어요']], whys: ['쉬면 숨이 가라앉아서', '한 번 빨라지면 계속 빠를 것 같아서', G], go: '⏰ 쉬고 재기', ans: ['D'], ms: 5600, play: p => meter('rest', p), result: { name: '쉰 뒤', what: '줄어들어요', note: '맥박 86회, 호흡 22회 (예시)' } },
    ];
    const team = i => {
      if (i === 0) return list('호흡기관', ['산소를 받아들이고', '이산화 탄소를', '내보내요']);
      if (i === 1) return list('소화기관과 순환기관', ['소화기관은 영양소 흡수', '순환기관은 산소와 영양소를', '온몸으로 빠르게 운반']);
      if (i === 2) return list('배설기관', ['몸에서 생긴', '노폐물을 걸러', '내보내요']);
      return svg(`${day('#fff7e0')}${chip(400, 70, '서로 영향을 주고받아요', 44, '#c2255c')}${[['뼈와 근육', 400, 150], ['호흡기관', 160, 260], ['순환기관', 640, 260], ['소화기관', 230, 420], ['배설기관', 570, 420]].map(([t, x, y]) => chip(x, y, t, 40)).join('')}${kid(400, 222, .42)}<g fill="none" stroke="#e8590c" stroke-width="6" stroke-dasharray="10 10" ${RJ}><path d="M400 170 V240 M250 262 L340 292 M550 262 L460 292 M290 390 L360 340 M510 390 L440 340"/></g>`, '뼈와 근육, 호흡, 순환, 소화, 배설기관의 관련');
    };
    const Q_PRAC = [
      { q: '운동할 때 생기는 변화로 <em>옳지 않은</em> 것은?', opts: ['맥박 수가 크게 줄어요', '호흡이 빨라져요', '몸이 더워지고 땀이 나요'], ans: '맥박 수가 크게 줄어요', hints: ['달린 뒤 가슴을 떠올려요.'], why: '맞아요! 운동하면 맥박 수는 <em>늘어요</em>.', art: s => s ? meter('run', 1) : hookArt() },
      { q: '받아들인 <em>산소를 온몸으로 나르는</em> 기관은?', opts: ['순환기관', '소화기관', '배설기관'], ans: '순환기관', hints: ['심장과 혈관이 속해요.'], why: '맞아요! <em>심장과 혈관</em>이 날라요.', art: s => s ? team(1) : hookArt() },
      { q: '운동할 때 맥박 수와 호흡수가 늘면 좋은 점은?', opts: ['산소와 영양소를 더 빨리 보낼 수 있어요', '뼈가 더 길어져요', '음식을 먹지 않아도 돼요'], ans: '산소와 영양소를 더 빨리 보낼 수 있어요', hints: ['일하는 근육에 무엇이 필요할까요?'], why: '맞아요! 노폐물과 이산화 탄소도 <em>빨리</em> 내보내요.', art: s => s ? team(3) : hookArt() },
    ];
    window.SROOM.add({
      id: 's5147', labStep: 2, reviewLabel: '⏱️ 재기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 달리고 나면 <em>숨이 차고</em> 가슴이 뛰어요. 왜 그럴까요?`, sub: '맥박 수와 호흡수를 재 봐요.' }),
        S_.first({ art: hookArt, q: '<em>운동할 때</em> 몸속 기관들은 어떻게 될까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>차례대로</em> 재어 견주어 봐요.', art: k => meter(k || 'sit', 0), thumb: k => thumbOf(meter(k, 1)), cases: TRY, after: conclude('운동하면 맥박 수와 호흡수가 늘어요. 산소와 영양소를 빨리 보내고 노폐물과 이산화 탄소를 빨리 내보내기 위해서예요. 쉬면 다시 줄어요.') }),
        S_.concept({ head: '기관들이 어떻게 돕는지 알아봐요. 카드를 눌러요.', cards: ['<em>호흡기관</em>은 산소를 받아들여요.', '<em>순환기관</em>은 산소와 영양소를 온몸으로 날라요.', '<em>배설기관</em>은 노폐물을 내보내요.', '우리 몸의 기관은 <em>서로 관련</em>이 있어요.'], art: team }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '달리면 <em>숨이 차고 심장이 빨리 뛰는 까닭</em>을 두 기관을 넣어 말해 봐요.', wonders: ['땀은 왜 날까?', '운동선수의 맥박은 다를까?', '잠잘 때는 몇 번 뛸까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 몸의 기관이 함께 일하는 것을 알아냈어요!`,
      qNames: { p0: '운동할 때 변화', p1: '산소를 나르는 기관', p2: '빨라지면 좋은 점' },
      preds: predsOf([['try', TRY]]),
      talk: ['1분 제자리 뛰기 전과 뒤에 맥박과 호흡을 함께 세어 볼까? 주변에 부딪힐 것이 없는지 먼저 살피고, 힘들면 바로 쉬어요.', '“뛰고 나서 왜 바로 쉬면 다시 편해질까?”'],
      limits: ['맥박 수와 호흡수는 사람마다, 때마다 달라요. 여기 숫자는 견주어 보기 위한 예시예요.', '호흡수는 들이마시고 내쉬는 것을 1번으로 세요.'],
    });
  }

  /* =========================================================
     s5148 건강 지키기 [6과04-03]
     ========================================================= */
  if (has('s5148')) {
    const ICON = {
      chew: `<g ${RJ}><path d="M-120 20 H120 Q108 110 0 112 Q-108 110 -120 20Z" fill="#fff" stroke="#868e96" stroke-width="7"/><path d="M-100 20 C-90 -34 -40 -46 0 -40 C50 -50 94 -30 100 20Z" fill="#fffbea" stroke="#d6b46a" stroke-width="5"/><path d="M70 -90 L128 -20 M96 -102 L150 -34" stroke="#8a5a33" stroke-width="12"/></g>`,
      wash: `<g ${RJ}><path d="M-60 -110 H20 Q48 -110 48 -82 V-60" fill="none" stroke="#868e96" stroke-width="22"/>${[0, 1, 2].map(i => drop(48, -26 + i * 26, 8, '#74c0fc', '#1c7ed6')).join('')}<path d="M-92 66 C-70 30 -20 30 10 48 L60 40 Q80 44 66 60 L20 78 C-10 96 -60 96 -92 90Z M92 72 C70 44 30 40 0 56" fill="#ffd9b8" stroke="#c98b63" stroke-width="6"/>${[[-30, 24, 16], [8, 14, 11], [44, 22, 14], [-60, 40, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#74c0fc" stroke-width="4"/>`).join('')}</g>`,
      salt: `<g ${RJ}><path d="M-70 -10 L-62 -80 H-10 L-2 -10 V70 H-70Z" fill="#e9ecef" stroke="#495057" stroke-width="6"/><rect x="-66" y="-108" width="60" height="30" rx="8" fill="#adb5bd" stroke="#495057" stroke-width="5"/><path d="M50 -70 v110 m-30 -34 l30 34 l30 -34" fill="none" stroke="#e8590c" stroke-width="16"/></g>`,
      water: `<g ${RJ}><path d="M-70 -90 L-52 90 Q-50 104 -34 104 H34 Q50 104 52 90 L70 -90Z" fill="#fff" fill-opacity=".7" stroke="#4a8cb8" stroke-width="7"/><path d="M-62 -34 L-50 86 Q-48 96 -34 96 H34 Q48 96 50 86 L62 -34Z" fill="#a5d8ff"/></g>`,
    };
    const ORGAN = { chew: ['소화기관', () => digest('stom')], wash: ['호흡기관', () => `${windpipe()}${lungs(0, 'lung')}${branches()}`], salt: ['순환기관', () => heart(416, 250, 1.3, true)], water: ['배설기관', () => urine('kidney', .4)] };
    const T = { chew: ['음식 꼭꼭 씹어 먹기', '소화 불량'], wash: ['마스크 쓰기·손 씻기', '폐렴'], salt: ['싱겁게 먹고 운동하기', '심장병'], water: ['적당한 양의 물 마시기', '방광염'] };
    function habit(k, p) {
      const t = ease(seg(p, .2, .7)), end = p >= .8, [organ, draw] = ORGAN[k];
      const right = p > .2 ? `<g transform="translate(95 0)" opacity="${f(t)}"><g transform="translate(150 0)">${torso(k === 'water')}${draw()}</g></g>` : `<text x="610" y="290" font-size="140" text-anchor="middle" fill="#e8590c">?</text>`;
      return svg(`${day(end ? '#e9f9ee' : '#eef7ff')}<g transform="translate(180 230)">${ICON[k]}</g>${chip(205, 400, T[k][0], 32)}${right}${end ? `<rect x="14" y="14" width="372" height="92" rx="22" fill="#fff" stroke="#12b886" stroke-width="6"/>${chip(200, 74, `${organ} · ${T[k][1]} 예방`, 32, '#047857')}` : ''}`, `${T[k][0]}로 지키는 기관`);
    }
    const hookArt = () => svg(`${day('#fff4ea')}${kid(300, 26, .98)}<g ${RJ}><path d="M450 130 h250 q30 0 30 30 v90 q0 30 -30 30 h-190 l-60 40 l16 -40 h-16 q-30 0 -30 -30 v-90 q0 -30 30 -30z" fill="#fff" stroke="#e8590c" stroke-width="6"/></g>${chip(575, 198, '배가 아프고', 38)}${chip(575, 250, '더부룩해요', 38)}`, '배가 아프다고 말하는 아이');
    const FIRST = ['기관에 문제가 생기면 병이 나고, 생활 습관으로 지킬 수 있어요', '병은 운이라서 지킬 수 없어요', '약만 먹으면 어떻게 생활해도 괜찮아요', DK];
    const PK = [['D', '소화기관'], ['C', '순환기관'], ['B', '호흡기관'], ['E', '배설기관']];
    const WHY = ['무엇이 드나드는 곳인지 떠올려서', '어른께 들어서', G];
    const mk = (k, ans) => ({ k, btn: `${{ chew: '🥢', wash: '😷', salt: '🧂', water: '🥛' }[k]} ${{ chew: '씹기', wash: '손 씻기', salt: '싱겁게', water: '물 마시기' }[k]}`, q: `<em>${T[k][0]}</em>는 어느 기관의 건강에 가장 도움이 될까요?`, picks: PK, whys: WHY, go: '🔍 확인', ans: [ans], ms: 3600, play: p => habit(k, p), result: { name: T[k][0], what: PK.find(x => x[0] === ans)[1], note: `${T[k][1]} 예방에 도움` } });
    const HAB = [mk('chew', 'D'), mk('wash', 'B'), mk('salt', 'C'), mk('water', 'E')];
    const card = i => i === 0 ? list('소화기관 · 소화 불량', ['꼭꼭 씹어 먹기', '적당한 양 먹기', '급하게 먹지 않기']) : i === 1 ? list('순환기관 · 심장병', ['싱겁게 먹기', '적절한 몸무게 지키기', '규칙적으로 운동하기']) : i === 2 ? list('호흡기관 · 폐렴', ['마스크 쓰기', '비누로 손 씻기', '규칙적으로 운동하기']) : list('배설기관 · 방광염', ['적당한 양의 물 마시기', '잠 충분히 자기', '규칙적으로 운동하기']);
    const Q_PRAC = [
      { q: '<em>폐렴</em>을 예방하는 생활로 알맞은 것은?', opts: ['비누로 손을 깨끗이 씻어요', '음식을 짜게 먹어요', '밤늦게까지 놀아요'], ans: '비누로 손을 깨끗이 씻어요', hints: ['세균이 몸에 들어오지 않게 해요.'], why: '맞아요! <em>마스크</em>도 도움이 돼요.', art: s => habit('wash', s ? 1 : 0) },
      { q: '건강을 위한 실천으로 <em>옳지 않은</em> 것은?', opts: ['음식을 급하게 먹어요', '규칙적으로 운동해요', '잠을 충분히 자요'], ans: '음식을 급하게 먹어요', hints: ['소화기관이 힘들어지는 것은?'], why: '맞아요! <em>천천히 꼭꼭</em> 씹어요.', art: s => habit('chew', s ? 1 : 0) },
      { q: '<em>정기적인 건강 검진</em>의 좋은 점은?', opts: ['문제를 일찍 알아차릴 수 있어요', '운동을 안 해도 돼요', '병에 절대 안 걸려요'], ans: '문제를 일찍 알아차릴 수 있어요', hints: ['검진은 살펴보는 일이에요.'], why: '맞아요! <em>일찍</em> 알면 빨리 돌볼 수 있어요.', art: () => list('건강 검진', ['아프기 전에', '몸의 여러 곳을', '살펴봐요']) },
    ];
    window.SROOM.add({
      id: 's5148', labStep: 2, reviewLabel: '🩺 습관 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 몸의 <em>기관</em>이 아프면 어떻게 될까요?`, sub: '건강을 지키는 습관을 찾아봐요.' }),
        S_.first({ art: hookArt, q: '우리 몸의 <em>건강</em>은 어떻게 지킬까?', opts: FIRST }),
        S_.trials({ key: 'hab', cols: 'c2', head: '습관이 <em>어느 기관</em>을 지키는지 알아봐요.', art: k => habit(k || 'chew', 0), thumb: k => thumbOf(habit(k, 1)), cases: HAB, after: conclude('우리 몸의 기관에 문제가 생기면 질병에 걸릴 수 있어요. 꼭꼭 씹기, 손 씻기, 싱겁게 먹기, 물 마시기, 규칙적인 운동처럼 날마다의 습관이 건강을 지켜요.') }),
        S_.concept({ head: '기관별 예방 방법이에요. 카드를 눌러요.', cards: ['<em>소화기관</em>을 지키는 습관', '<em>순환기관</em>을 지키는 습관', '<em>호흡기관</em>을 지키는 습관', '<em>배설기관</em>을 지키는 습관'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '내가 <em>일주일 동안 지킬 건강 약속</em> 하나를 까닭과 함께 말해 봐요.', wonders: ['왜 짜게 먹으면 안 좋을까?', '잠을 자면 몸에서 무슨 일이 생길까?', '미세 먼지가 많은 날은?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 건강을 지키는 방법을 알아냈어요!`,
      qNames: { p0: '폐렴 예방', p1: '옳지 않은 실천', p2: '건강 검진' },
      preds: predsOf([['hab', HAB]]),
      talk: ['일주일 동안 지킬 건강 약속을 하나 정해 달력에 함께 표시해 볼까?', '“우리 집에서 바꾸면 좋을 습관은 무엇일까?”'],
      limits: ['습관 하나가 병을 모두 막아 주지는 않아요. 아프면 어른께 말하고 병원에 가요.', '한 습관이 여러 기관에 도움이 되기도 해요. 여기서는 가장 가까운 기관 하나와 이었어요.'],
    });
  }
})();
