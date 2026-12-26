/* =========================================================
   과학 탑 3학년 「힘이 하는 일」(s3111) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과01-01] 물체를 밀거나 당길 때 나타나는 현상 관찰
   질문 → 처음 생각 → 밀기·당기기(아는 것) → 찰흙(막히는 장면) → 실험 4가지
   → 개념 4장 → 오개념 2 → 연습 4 → 처음/지금 생각
   화살표(초록) = 힘의 방향. 움직임은 점선 자국으로만 나타냄(힘과 운동 방향 구분)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = p => p * p * (3 - 2 * p);
  const seg = (p, a, b) => clamp((p - a) / (b - a));

  /* ---------- 공통 그림 ---------- */
  const SK = '#f9cfa8', SK2 = '#eab08a', LN = '#8d5836';
  let uid = 0; // 그림 밖으로 나가는 팔·손가락은 둥근 틀 안에서 잘라요
  const svg = (body, label, cls = '') => { const id = 'sc' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const room_ = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/><path d="M0 400 H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#e9c795"/><path d="M0 400H800" stroke="#a67c46" stroke-width="5"/><path d="M0 448H800 M150 400v48 M420 400v48 M660 400v48 M280 448v52 M560 448v52" stroke="#c9a46b" stroke-width="3" opacity=".7"/>`;
  // 힘 화살표: 힘을 준 쪽을 가리킴
  function force(x1, y1, x2, y2, label, o = {}) {
    const a = Math.atan2(y2 - y1, x2 - x1), hl = 34, hw = 22, bx = x2 - Math.cos(a) * hl, by = y2 - Math.sin(a) * hl;
    const head = `M${f1(x2)} ${f1(y2)}L${f1(bx - Math.sin(a) * hw)} ${f1(by + Math.cos(a) * hw)}L${f1(bx + Math.sin(a) * hw)} ${f1(by - Math.cos(a) * hw)}Z`;
    const lx = o.lx != null ? o.lx : (x1 + x2) / 2, ly = o.ly != null ? o.ly : Math.min(y1, y2) - 24;
    return `<g><path d="M${f1(x1)} ${f1(y1)}L${f1(bx)} ${f1(by)}" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="${head}" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="M${f1(x1)} ${f1(y1)}L${f1(bx + Math.cos(a) * 4)} ${f1(by + Math.sin(a) * 4)}" stroke="#16a34a" stroke-width="14" stroke-linecap="round"/><path d="${head}" fill="#16a34a"/>${label ? `<text x="${f1(lx)}" y="${f1(ly)}" font-size="32" text-anchor="middle" fill="#0f7a37" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${label}</text>` : ''}</g>`;
  }
  // 움직임 자국(점선): 물체 뒤쪽에. (x,y)=물체 가운데, ang=움직이는 방향(rad), r=물체 반지름
  function trail(x, y, ang, r, len = 80) {
    const c = Math.cos(ang), s = Math.sin(ang);
    return [-.55, 0, .55].map((k, i) => { const sx = x - c * (r + 14) - s * r * k, sy = y - s * (r + 14) + c * r * k, L = i === 1 ? len * 1.25 : len; return `<path d="M${f1(sx)} ${f1(sy)}l${f1(-c * L)} ${f1(-s * L)}" stroke="#8b9bb4" stroke-width="7" stroke-linecap="round" stroke-dasharray="16 14" fill="none"/>`; }).join('');
  }
  const chip = (x, y, t, fs = 30) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="#1d3b57" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t}</text>`;

  // 손바닥으로 미는 손(옆모습). (0,0) = 손바닥이 닿는 면의 가운데, 팔은 왼쪽. rot 로 돌리고 flip 으로 뒤집음
  function pushHand(x, y, o = {}) {
    const { rot = 0, sc = 1, flip = false, sleeve = '#4f8ef7' } = o;
    return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${flip ? -sc : sc} ${sc})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-270 30 L-112 16 Q-100 44 -104 76 L-270 112Z" fill="${sleeve}" stroke="#2a55a8" stroke-width="4"/>
      <path d="M-124 17 Q-110 45 -117 77" fill="none" stroke="#2a55a8" stroke-width="3" opacity=".6"/>
      <path d="M-30 -74 C-31 -102 -24 -113 -14 -112 C-4 -111 -1 -96 -1 -70Z" fill="${SK2}" stroke="${LN}" stroke-width="3"/>
      <path d="M-106 18 C-84 14 -64 5 -54 -13 C-45 -30 -41 -53 -39 -72 C-37 -90 -28 -102 -16 -101 C-4 -100 0 -88 0 -72 L0 28 C0 49 -11 60 -30 62 C-55 66 -80 70 -104 75Z" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      <path d="M-18 -68 C-21 -48 -26 -28 -38 -10" fill="none" stroke="${LN}" stroke-width="2.6" opacity=".75"/>
      <path d="M-35 -58 q9 4 15 0 M-42 -34 q10 7 18 4" fill="none" stroke="${LN}" stroke-width="2.4" opacity=".65"/>
      <path d="M-35 -80 C-34 -92 -27 -99 -18 -99 C-23 -93 -27 -87 -28 -79Z" fill="#fde4da" stroke="${LN}" stroke-width="2"/>
      <path d="M-78 43 C-62 26 -52 2 -33 -13 C-22 -22 -8 -23 -3 -14 C2 -5 -6 2 -14 8 C-27 19 -33 37 -46 50 C-55 59 -70 56 -78 43Z" fill="${SK}" stroke="${LN}" stroke-width="3"/>
      <path d="M-20 -14 C-15 -20 -8 -19 -6 -13 C-9 -8 -15 -7 -19 -9Z" fill="#fde4da" stroke="${LN}" stroke-width="2"/>
      <path d="M-44 22 q10 5 18 2" fill="none" stroke="${LN}" stroke-width="2.4" opacity=".6"/></g>`;
  }
  // 위에서 누르는 손. (0,0) = 손끝이 닿는 곳, 팔은 왼쪽 위. 손가락을 하나씩 떨어뜨려 손으로 보이게 그림
  function pressHand(x, y) {
    const finger = (d, w, nx, ny, a) => `<path d="${d}" fill="none" stroke="${LN}" stroke-width="${w + 6}"/><path d="${d}" fill="none" stroke="${SK}" stroke-width="${w}"/><ellipse cx="${nx}" cy="${ny}" rx="9" ry="5" transform="rotate(${a} ${nx} ${ny})" fill="#fde4da" stroke="${LN}" stroke-width="2"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)})" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(-82 -58) rotate(36)"><path d="M-250 -38 L-22 -32 Q-10 2 -22 34 L-250 56Z" fill="#4f8ef7" stroke="#2a55a8" stroke-width="4"/><path d="M-38 -26 L14 -28 L14 30 L-38 30Z" fill="${SK}" stroke="${LN}" stroke-width="3"/></g>
      ${finger('M-30 -76 Q14 -92 34 -52', 20, 33, -54, 62)}
      ${finger('M-22 -68 Q38 -80 58 -30', 23, 58, -33, 66)}
      <path d="M-98 -70 C-72 -94 -28 -96 4 -78 C22 -64 14 -40 -12 -30 C-40 -18 -68 -24 -90 -40Z" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      ${finger('M-18 -54 Q44 -58 62 -10', 25, 62, -13, 70)}
      ${finger('M-34 -44 Q18 -44 30 -8', 26, 30, -11, 72)}
      ${finger('M-78 -44 Q-56 -8 -20 -14', 28, -19, -16, -6)}
      <path d="M-58 -76 q18 -6 32 2 M-22 -58 q8 -6 18 -4" fill="none" stroke="${LN}" stroke-width="2.4" opacity=".55"/></g>`;
  }
  // 손잡이·끈을 쥔 주먹. (0,0) = 쥔 막대의 가운데, 팔은 왼쪽
  function gripHand(x, y, o = {}) {
    const { sc = 1, flip = false, sleeve = '#4f8ef7', bar = '' } = o;
    const finger = (yy, w) => `<path d="M-30 ${yy} H${w - 10} C${w + 2} ${yy} ${w + 2} ${yy + 18} ${w - 10} ${yy + 18} H-30" fill="${SK}" stroke="${LN}" stroke-width="3"/><path d="M${w - 26} ${yy + 3} q5 6 0 12" fill="none" stroke="${LN}" stroke-width="2" opacity=".6"/>`;
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${flip ? -sc : sc} ${sc})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-260 -22 L-98 -26 Q-88 6 -98 40 L-260 60Z" fill="${sleeve}" stroke="#2a55a8" stroke-width="4"/>
      <path d="M-102 -22 C-80 -24 -62 -40 -32 -42 L-6 -38 L-6 38 C-24 46 -52 44 -66 38 L-100 36Z" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      ${bar}
      ${finger(-36, 20)}${finger(-18, 24)}${finger(0, 23)}${finger(18, 17)}
      <path d="M-58 -30 C-42 -52 -8 -54 12 -44 C24 -38 20 -24 8 -26 C-6 -30 -22 -30 -34 -16 C-44 -6 -60 -14 -58 -30Z" fill="${SK}" stroke="${LN}" stroke-width="3"/>
      <path d="M2 -44 C10 -45 17 -40 17 -34 C12 -32 4 -34 0 -37Z" fill="#fde4da" stroke="${LN}" stroke-width="2"/></g>`;
  }
  // 위에서 본 손가락(아래에서 위로 톡). (0,0) = 손가락 끝
  function tapFinger(x, y) {
    return `<g transform="translate(${f1(x)} ${f1(y)})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-40 250 L-22 168 H62 L84 250Z" fill="#4f8ef7" stroke="#2a55a8" stroke-width="4"/>
      <path d="M-20 96 C-36 108 -48 120 -42 140 C-36 160 -30 164 -20 176 H60 C74 156 80 130 74 108 C66 90 44 86 30 92 L20 82 C8 78 -6 80 -20 96Z" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      <path d="M22 100 C22 80 36 74 46 80 C54 86 52 100 50 112 M46 108 C50 90 66 88 72 98 C76 106 74 118 70 126" fill="none" stroke="${LN}" stroke-width="3"/>
      <path d="M-18 112 C-18 80 -18 40 -16 18 C-14 6 -8 0 1 0 C11 0 17 7 18 18 C20 42 20 74 22 104" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      <path d="M-8 9 C-6 5 6 4 10 9 L9 28 C5 32 -3 32 -7 28Z" fill="#fde4da" stroke="${LN}" stroke-width="2.2"/>
      <path d="M-11 50 q12 6 24 0 M-12 58 q13 5 26 0" fill="none" stroke="${LN}" stroke-width="2.2" opacity=".65"/>
      <path d="M-18 112 C-30 118 -30 138 -16 150" fill="none" stroke="${LN}" stroke-width="3"/></g>`;
  }
  // 축구공. rot(도), sx/sy 로 찌그러짐
  function ball(cx, cy, r, rot = 0, sx = 1, sy = 1) {
    const id = 'bc' + Math.random().toString(36).slice(2, 8);
    const pent = (px, py, pr, a0) => Array.from({ length: 5 }, (_, i) => { const a = (a0 + i * 72) * Math.PI / 180; return `${f1(px + Math.cos(a) * pr)},${f1(py + Math.sin(a) * pr)}`; }).join(' ');
    let pat = `<polygon points="${pent(0, 0, r * .34, -90)}" fill="#22314d"/>`;
    for (let i = 0; i < 5; i++) {
      const a = (-90 + i * 72) * Math.PI / 180, px = Math.cos(a) * r * .93, py = Math.sin(a) * r * .93;
      pat += `<path d="M${f1(Math.cos(a) * r * .34)} ${f1(Math.sin(a) * r * .34)}L${f1(Math.cos(a) * r * .66)} ${f1(Math.sin(a) * r * .66)}" stroke="#22314d" stroke-width="${f1(r * .05)}"/><polygon points="${pent(px, py, r * .28, -90 + i * 72 + 180)}" fill="#22314d"/>`;
      const b = (-54 + i * 72) * Math.PI / 180, mx = Math.cos(b) * r * .72, my = Math.sin(b) * r * .72;
      pat += `<path d="M${f1(Math.cos(a) * r * .66)} ${f1(Math.sin(a) * r * .66)}L${f1(mx)} ${f1(my)}L${f1(Math.cos(a + 72 * Math.PI / 180) * r * .66)} ${f1(Math.sin(a + 72 * Math.PI / 180) * r * .66)}M${f1(mx)} ${f1(my)}L${f1(Math.cos(b) * r)} ${f1(Math.sin(b) * r)}" fill="none" stroke="#22314d" stroke-width="${f1(r * .045)}"/>`;
    }
    return `<g transform="translate(${f1(cx)} ${f1(cy)}) scale(${f1(sx * 100) / 100} ${f1(sy * 100) / 100})"><clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r}" fill="#fff"/><g clip-path="url(#${id})"><g transform="rotate(${f1(rot)})">${pat}</g><circle cx="${f1(r * .22)}" cy="${f1(r * .26)}" r="${r}" fill="none" stroke="#1d3b57" stroke-width="${f1(r * .32)}" opacity=".12"/></g><circle r="${r}" fill="none" stroke="#22314d" stroke-width="4"/><ellipse cx="${f1(-r * .4)}" cy="${f1(-r * .46)}" rx="${f1(r * .2)}" ry="${f1(r * .12)}" transform="rotate(-35 ${f1(-r * .4)} ${f1(-r * .46)})" fill="#fff" opacity=".85"/></g>`;
  }
  const shade = (x, w) => `<ellipse cx="${f1(x)}" cy="402" rx="${w}" ry="9" fill="#7a5a30" opacity=".25"/>`;
  // 운동화 신은 발. (0,0) = 앞코가 닿는 점
  function kicker(x, y) {
    return `<g transform="translate(${f1(x)} ${f1(y)})" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-132 -152 L-84 -168 C-74 -122 -62 -82 -54 -40 L-94 -26 C-106 -68 -120 -112 -132 -152Z" fill="${SK}" stroke="${LN}" stroke-width="3.5"/>
      <path d="M-146 -196 L-90 -214 L-76 -152 Q-104 -136 -136 -138Z" fill="#35508c" stroke="#1f3160" stroke-width="4"/>
      <path d="M-102 -58 L-60 -70 L-50 -26 L-96 -10Z" fill="#fff" stroke="#9aa8bd" stroke-width="3"/><path d="M-99 -46 L-57 -58" stroke="#ff8a3d" stroke-width="6"/>
      <path d="M-103 -20 C-90 -30 -66 -34 -52 -26 C-40 -12 -24 -8 -12 -4 C0 1 4 12 0 20 L-6 24 L-106 24 C-112 12 -112 -8 -103 -20Z" fill="#ef4444" stroke="#8f1d1d" stroke-width="3.5"/>
      <path d="M-108 22 L2 20 C4 30 -4 38 -14 38 L-100 38 C-108 36 -110 30 -108 22Z" fill="#fff" stroke="#7b8698" stroke-width="3.5"/>
      <path d="M-28 -7 C-12 -3 0 6 0 18 L-24 20 C-22 10 -22 0 -28 -7Z" fill="#fca5a5" stroke="#8f1d1d" stroke-width="3"/>
      <path d="M-62 -26 L-46 -10 M-74 -24 L-58 -8 M-86 -21 L-72 -6" stroke="#fff" stroke-width="5"/>
      <path d="M-98 8 C-70 4 -50 14 -34 14" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M-90 38v6 M-64 38v6 M-38 38v6 M-16 38v6" stroke="#7b8698" stroke-width="6"/></g>`;
  }
  // 장난감 수레: x = 왼쪽 면, roll = 굴러간 거리
  function cart(x, roll = 0) {
    const wheel = cx => { const a = roll / 32; let s = ''; for (let i = 0; i < 4; i++) { const t = a + i * Math.PI / 4; s += `M${f1(cx - Math.cos(t) * 26)} ${f1(368 - Math.sin(t) * 26)}L${f1(cx + Math.cos(t) * 26)} ${f1(368 + Math.sin(t) * 26)}`; } return `<circle cx="${f1(cx)}" cy="368" r="32" fill="#374151"/><circle cx="${f1(cx)}" cy="368" r="23" fill="#e5e7eb"/><path d="${s}" stroke="#6b7280" stroke-width="5"/><circle cx="${f1(cx)}" cy="368" r="8" fill="#374151"/>`; };
    return `${shade(x + 95, 110)}<g stroke-linejoin="round">
      <rect x="${f1(x + 28)}" y="232" width="50" height="50" rx="8" fill="#60a5fa" stroke="#1d4ed8" stroke-width="4"/><circle cx="${f1(x + 120)}" cy="256" r="28" fill="#fbbf24" stroke="#b45309" stroke-width="4"/>
      <path d="M${f1(x)} 270 H${f1(x + 190)} L${f1(x + 180)} 350 Q${f1(x + 178)} 358 ${f1(x + 168)} 358 H${f1(x + 14)} Q${f1(x + 2)} 358 ${f1(x)} 346Z" fill="#e0a35f" stroke="#8a5525" stroke-width="5"/>
      <path d="M${f1(x + 2)} 298 H${f1(x + 187)} M${f1(x + 2)} 326 H${f1(x + 183)}" stroke="#b9793a" stroke-width="4"/>
      <rect x="${f1(x - 4)}" y="262" width="198" height="14" rx="7" fill="#f2bd7c" stroke="#8a5525" stroke-width="4"/></g>${wheel(x + 44)}${wheel(x + 148)}`;
  }
  const clayBlob = (cx, base, p) => {
    const w = 82 * (1 + .6 * p), hh = 128 * (1 - .56 * p), top = base - hh;
    const d = `M${f1(cx - w * .72)} ${base} C${f1(cx - w * 1.12)} ${f1(base - hh * .12)} ${f1(cx - w * 1.04)} ${f1(top + hh * .28)} ${f1(cx - w * .62)} ${f1(top + hh * .1)} C${f1(cx - w * .28)} ${f1(top - hh * .05 * (1 - p))} ${f1(cx + w * .3)} ${f1(top - hh * .03 * (1 - p))} ${f1(cx + w * .66)} ${f1(top + hh * .12)} C${f1(cx + w * 1.06)} ${f1(top + hh * .3)} ${f1(cx + w * 1.14)} ${f1(base - hh * .1)} ${f1(cx + w * .74)} ${base}Z`;
    return `<path d="${d}" fill="#d9734a" stroke="#8c3f23" stroke-width="5" stroke-linejoin="round"/><path d="M${f1(cx - w * .66)} ${f1(top + hh * .36)} Q${f1(cx - w * .5)} ${f1(top + hh * .16)} ${f1(cx - w * .2)} ${f1(top + hh * .13)}" fill="none" stroke="#f4a47c" stroke-width="11" stroke-linecap="round"/><path d="M${f1(cx + w * .2)} ${f1(base - hh * .3)} q14 8 28 0 M${f1(cx - w * .4)} ${f1(base - hh * .2)} q12 8 26 2" fill="none" stroke="#a9502f" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
  };
  const table = () => `<path d="M150 376 h30 l8 110 h-22Z M620 376 h30 l-16 110 h-22Z" fill="#a9703c" stroke="#6e4520" stroke-width="4"/><rect x="110" y="350" width="580" height="30" rx="10" fill="#cf9456" stroke="#6e4520" stroke-width="5"/><path d="M130 364 H660" stroke="#e8b67c" stroke-width="5" stroke-linecap="round"/>`;
  // 판에 박은 못에 건 고무줄. hx = 손이 쥔 곳
  function bandArt(hx) {
    const k = clamp((hx - 340) / 230), sw = 17 - 8 * k;
    return `<rect x="70" y="180" width="130" height="180" rx="16" fill="#cf9456" stroke="#6e4520" stroke-width="5"/><path d="M84 214h100 M84 326h100" stroke="#b47c41" stroke-width="4"/>
      <path d="M150 248 C${f1(150 + (hx - 150) * .4)} ${f1(234 + 14 * k)} ${f1(150 + (hx - 150) * .6)} ${f1(234 + 14 * k)} ${f1(hx)} 252 M150 292 C${f1(150 + (hx - 150) * .4)} ${f1(306 - 14 * k)} ${f1(150 + (hx - 150) * .6)} ${f1(306 - 14 * k)} ${f1(hx)} 288 M150 248 Q120 270 150 292" fill="none" stroke="#e11d62" stroke-width="${f1(sw)}" stroke-linecap="round"/>
      <circle cx="150" cy="270" r="17" fill="#9aa5b8" stroke="#4b5566" stroke-width="5"/><circle cx="145" cy="264" r="5" fill="#fff" opacity=".8"/>`;
  }
  const bandHand = hx => gripHand(hx, 270, { flip: true, sc: 1.05, bar: `<path d="M-2 -36 V38" stroke="#e11d62" stroke-width="14" stroke-linecap="round"/>` });

  /* ---------- 장면 (p: 0 → 1) ---------- */
  // 수레 밀기 / 당기기
  function pushCart(p) {
    const a = seg(p, .12, .45), b = seg(p, .45, 1);
    const x = 330 + 80 * a * a + 150 * (1.9 * b - .9 * b * b);
    const hx = 330 + (p < .12 ? -26 * (1 - seg(p, 0, .12)) : 80 * a * a) + (p >= .45 ? 22 * ease(seg(p, .45, .65)) : 0);
    const on = p > .12 && p <= .46;
    return svg(`${room_()}${p > .5 && p < 1 ? trail(x + 95, 320, 0, 100, 60) : ''}${cart(x, x - 330)}${pushHand(hx, 310, { sc: 1.05 })}${on ? force(x - 30, 166, x + 120, 166, '미는 힘') : ''}`, '손으로 장난감 수레를 미는 모습');
  }
  function pullCart(p) {
    const a = seg(p, .12, .7), hx = 250 - 150 * ease(a);
    const x = p < .12 ? 400 : 400 - 150 * ease(clamp((p - .16) / .62));
    const on = p > .12 && p <= .72;
    return svg(`${room_()}${p > .25 && p < .78 ? trail(x + 95, 320, Math.PI, 100, 50) : ''}${cart(x, x - 400)}<path d="M${f1(x + 4)} 312 Q${f1((x + hx) / 2)} ${p < .12 ? 340 : 314} ${f1(hx)} 312" fill="none" stroke="#c2410c" stroke-width="8" stroke-linecap="round"/><circle cx="${f1(x + 4)}" cy="312" r="10" fill="#8a5525"/>${gripHand(hx, 312, { bar: '<circle cx="0" cy="0" r="12" fill="#c2410c"/>' })}${on ? force(x - 6, 188, x - 160, 188, '당기는 힘') : ''}`, '끈을 잡고 장난감 수레를 당기는 모습');
  }
  // 찰흙 누르기
  function clayPress(p, o = {}) {
    const down = ease(seg(p, 0, .3)), sq = ease(seg(p, .3, .7)), up = ease(seg(p, .78, 1));
    const top = 350 - 128 * (1 - .56 * sq), hb = p < .3 ? 160 + (top - 160) * down : top - 100 * up;
    return svg(`${room_()}${table()}${clayBlob(400, 350, sq)}${p > 0 || o.hand ? pressHand(398, hb + 10) : ''}${p > .3 && p < .78 ? force(590, hb - 80, 590, hb + 60, '누르는 힘', { lx: 650, ly: hb - 96 }) : ''}`, '책상 위의 찰흙을 손으로 누르는 모습', o.cls);
  }
  // 멈춰 있는 공 차기
  function kickBall(p, o = {}) {
    const R = 55, x0 = 360, tc = .3, tr = .46;
    const c = seg(p, tc, tr), r = seg(p, tr, 1);
    const x = x0 + 46 * c * c + 270 * (1.25 * r - .25 * r * r);
    const toe = p < tc ? x0 - R - 130 * (1 - seg(p, 0, tc) * seg(p, 0, tc)) : x0 - R + 46 * c * c + 26 * ease(seg(p, tr, .75));
    const on = p > tc && p <= tr + .01;
    return svg(`${room_()}${shade(x, 52)}${p > tr + .03 && p < 1 ? trail(x, 345, 0, R, 74) : ''}${kicker(toe, 340)}${ball(x, 345, R, (x - x0) / R * 57.3)}${on ? force(x - 30, 236, x + 130, 236, '차는 힘') : ''}`, '멈춰 있는 공을 발로 차는 모습', o.cls);
  }
  // 천천히 보기: 발이 닿아 있는 동안 공이 살짝 찌그러짐
  function kickSlow(p) {
    const R = 55, x0 = 360, a = seg(p, 0, .25), c = seg(p, .25, .75), r = seg(p, .75, 1);
    const q = Math.sin(Math.PI * c), sx = 1 - .24 * q, sy = 1 + .14 * q;
    const push = 34 * c * c, x = x0 + push + 190 * r;
    const left = x - R * sx; // 공 왼쪽 면(발이 닿는 곳)
    const toe = p < .25 ? x0 - R - 110 * (1 - a) : p < .75 ? left : x0 - R + 34 + 30 * r;
    return svg(`${room_()}${shade(x, 52)}${kicker(toe, 340)}${ball(x, 345, R, (x - x0) / R * 57.3, sx, sy)}${p > .25 && p <= .76 ? force(x - 20, 248, x + 140, 248, '차는 힘') : ''}${chip(664, 60, '🐢 아주 천천히', 34)}`, '공을 차는 순간을 아주 천천히 본 모습');
  }
  // 굴러오는 공 막기
  function stopBall(p, o = {}) {
    const R = 55, hx0 = 262, xc = hx0 + R, x0 = 700, tc = .45;
    const c = seg(p, tc, .66), d = 30 * (2 * c - c * c);
    const x = p < tc ? x0 - (x0 - xc) * seg(p, 0, tc) : xc - d, hx = hx0 - (p < tc ? 0 : d);
    const on = p >= tc && p < .68;
    return svg(`${room_()}${shade(x, 52)}${p > .04 && p < tc ? trail(x, 345, Math.PI, R, 74) : ''}${ball(x, 345, R, -(x0 - x) / R * 57.3)}${pushHand(hx, 352, { sc: 1.05 })}${on ? force(hx - 10, 196, hx + 170, 196, '막는 힘') : ''}`, '굴러오는 공을 손으로 막는 모습', o.cls);
  }
  // 굴러가는 공을 옆에서 톡 (위에서 내려다봄): 힘은 위쪽, 공은 비스듬히
  function turnBall(p, o = {}) {
    const R = 42, y0 = 250, xc = 380, tc = .4, t1 = .5;
    const vx = (xc - 110) / tc, vy = 330;
    let x = 110 + vx * Math.min(p, 1), y = y0, fy = y0 + R + 110;
    if (p > tc && p <= t1) { const u = p - tc; y = y0 - vy * u * u / (2 * (t1 - tc)); }
    else if (p > t1) { y = y0 - vy * (t1 - tc) / 2 - vy * (p - t1); }
    x = 110 + vx * Math.min(p, .9);
    if (p > .9) y = y0 - vy * (t1 - tc) / 2 - vy * (.9 - t1);
    if (p < tc) fy = y0 + R + 110 * (1 - ease(seg(p, .2, tc)));
    else if (p <= t1) fy = y + R;
    else fy = y0 - vy * (t1 - tc) / 2 + R + 110 * ease(seg(p, t1, .75));
    const on = p > tc && p <= t1 + .01;
    const ang = p <= tc ? 0 : Math.atan2(-vy, vx);
    const path = p > t1 ? `<path d="M110 ${y0}H${xc} L${f1(x)} ${f1(y)}" fill="none" stroke="#8b9bb4" stroke-width="7" stroke-dasharray="16 14" stroke-linecap="round" stroke-linejoin="round"/>` : p > .05 ? trail(x, y, ang, R, 60) : '';
    return svg(`<rect width="800" height="500" rx="28" fill="#f0d3a4"/><path d="M0 100H800 M0 200H800 M0 300H800 M0 400H800 M180 0V100 M520 100V200 M300 200V300 M640 300V400 M220 400V500" stroke="#d3ae77" stroke-width="4"/>
      ${chip(130, 56, '👀 위에서 본 모습', 30)}${path}${ball(x, y, R, x * 1.2)}${tapFinger(xc + vx * .03, fy)}${on ? force(xc + 125, y0 + 80, xc + 125, y0 - 70, '톡! 미는 힘', { lx: xc + 232, ly: y0 + 20 }) : ''}`, '굴러가는 공을 옆에서 손가락으로 톡 치는 모습', o.cls);
  }
  // 고무줄 당기기 → 놓기(손의 힘을 빼며 천천히 돌아감)
  function bandPull(p, o = {}) {
    const a = ease(seg(p, .08, .45)), b = ease(seg(p, .7, .95));
    const hx = 340 + 230 * a * (1 - b);
    return svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${p > .3 && p < .75 ? `<path d="M340 190V350" stroke="#8b9bb4" stroke-width="5" stroke-dasharray="12 12"/>${chip(340, 176, '처음 자리', 28)}` : ''}${bandArt(hx)}${bandHand(hx)}${p > .08 && p < .7 ? force(hx - 20, 160, hx + 130, 160, '당기는 힘') : ''}`, '고무줄을 손으로 당기는 모습', o.cls);
  }

  /* ---------- 질문 그림 ---------- */
  function hookArt() {
    return svg(`${room_()}${table()}
      ${ball(215, 308, 42)}${clayBlob(365, 350, 0).replace(/^/, '<g transform="translate(365 350) scale(.62) translate(-365 -350)">')}</g>
      <g transform="translate(520 350) scale(.55) translate(-425 -400)">${cart(330)}</g>
      <g fill="none" stroke="#e11d62" stroke-width="9"><ellipse cx="638" cy="336" rx="36" ry="13" transform="rotate(-8 638 336)"/></g>
      <g transform="translate(400 130)"><circle r="78" fill="#fff" stroke="#0ea5a0" stroke-width="14"/><path d="M56 56 L108 112" stroke="#0f6b5c" stroke-width="24" stroke-linecap="round"/><text y="24" font-size="68" text-anchor="middle" fill="#1d3b57">힘?</text></g>`, '공, 찰흙, 수레, 고무줄이 놓인 책상과 힘을 찾는 돋보기');
  }

  /* ---------- 개념 그림: 카드 하나 = 한 부분 ---------- */
  const panel_ = (x, w, title) => `<rect x="${x}" y="26" width="${w}" height="448" rx="24" fill="#fff" stroke="#cfe2f2" stroke-width="4"/>${chip(x + w / 2, 446, title, 32)}`;
  const half = (inner, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  // 장면에서 필요한 곳(vb)만 크게 잘라 넣음
  const nested = (markup, x, y, w, h_, vb) => markup.replace(/<svg class="srm-svg [^"]*" viewBox="0 0 800 500"/, `<svg x="${x}" y="${y}" width="${w}" height="${h_}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"`);
  function conceptArt(i) {
    let b = '<rect width="800" height="500" rx="28" fill="#eaf6ff"/>';
    if (i === 0) {
      b += panel_(20, 372, '밀기') + panel_(408, 372, '당기기') + nested(pushCart(.4), 30, 60, 352, 330, '150 110 480 310') + nested(pullCart(.45), 418, 60, 352, 330, '60 130 500 290');
    } else if (i === 1) {
      b += panel_(14, 252, '움직이기 시작') + panel_(274, 252, '멈추기') + panel_(534, 252, '방향 바꾸기')
        + nested(kickBall(.45), 20, 80, 240, 300, '190 150 320 280') + nested(stopBall(.55), 280, 80, 240, 300, '140 140 300 290') + nested(turnBall(.82), 540, 80, 240, 300, '290 40 440 440');
    } else if (i === 2) {
      b += panel_(20, 372, '누르면 납작') + panel_(408, 372, '당기면 길쭉') + nested(clayPress(.72), 30, 60, 352, 330, '170 80 520 420') + nested(bandPull(.55), 418, 60, 352, 330, '60 100 690 270');
    } else {
      b += panel_(20, 372, '움직임이 바뀌었다') + panel_(408, 372, '모양이 바뀌었다')
        + nested(kickBall(.85), 30, 50, 352, 290, '260 150 460 270') + nested(clayPress(1), 418, 50, 352, 290, '140 80 540 410')
        + `<g font-size="40" text-anchor="middle"><text x="206" y="390" fill="#0f7a37">→ 힘이 일했어요!</text><text x="594" y="390" fill="#0f7a37">→ 힘이 일했어요!</text></g>`;
    }
    return svg(b, '힘이 하는 일을 정리한 그림');
  }

  /* ---------- 오개념·연습 그림 ---------- */
  function wallArt(push) {
    let bricks = '';
    for (let r = 0; r < 10; r++) for (let c = -1; c < 4; c++) { const x = 470 + c * 100 + (r % 2 ? 50 : 0), y = r * 40; bricks += `<rect x="${x}" y="${y}" width="96" height="36" rx="5" fill="${(r + c) % 3 ? '#d9745a' : '#c9624a'}"/>`; }
    return svg(`${room_()}<clipPath id="wl"><rect x="470" y="0" width="330" height="400"/></clipPath><g clip-path="url(#wl)"><rect x="470" y="0" width="330" height="400" fill="#f1ded2"/>${bricks}</g><path d="M470 0V400" stroke="#8a3f2e" stroke-width="6"/>${pushHand(466, 250, { sc: 1.35 })}${push ? force(230, 80, 440, 80, '미는 힘') : ''}`, '손바닥으로 벽을 힘껏 미는 모습');
  }
  function moveOnlyArt(solved) {
    return solved ? svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${panel_(20, 372, '모양이 바뀜')}${panel_(408, 372, '모양이 바뀜')}${nested(clayPress(.72), 30, 60, 352, 330, '170 80 520 420')}${nested(bandPull(.55), 418, 60, 352, 330, '60 100 690 270')}`, '찰흙과 고무줄의 모양이 바뀐 모습')
      : svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 240)"><path d="M-260 -130 h520 q30 0 30 30 v180 q0 30 -30 30 h-290 l-60 70 l6 -70 h-176 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="52" text-anchor="middle" fill="#1d3b57">“힘은 물체를</text><text y="40" font-size="52" text-anchor="middle" fill="#1d3b57">움직이게만 해.”</text></g>`, '친구의 말풍선');
  }
  // 눈 뭉치기
  function snowArt(solved) {
    const flakes = Array.from({ length: 16 }, (_, i) => `<circle cx="${90 + (i * 173) % 640}" cy="${30 + (i * 97) % 200}" r="${4 + i % 3 * 2}" fill="#fff"/>`).join('');
    const lumps = solved ? '' : Array.from({ length: 9 }, (_, i) => `<circle cx="${340 + (i * 61) % 130}" cy="${388 - (i * 29) % 46}" r="${22 + (i % 3) * 7}" fill="#fff" stroke="#b7cfe8" stroke-width="4"/>`).join('');
    const sb = solved ? `<circle cx="400" cy="270" r="92" fill="#fff" stroke="#9dbbe0" stroke-width="6"/><path d="M340 300 q30 40 90 30 M356 222 q20 -20 46 -20" fill="none" stroke="#cfe0f4" stroke-width="12" stroke-linecap="round"/>` : '';
    return svg(`<rect width="800" height="500" rx="28" fill="#bfdcf7"/>${flakes}<path d="M0 400 Q200 380 420 398 T800 392 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#f4f9ff"/>${lumps}${sb}${solved ? `${pushHand(310, 290, { sc: 1.05 })}${pushHand(490, 290, { sc: 1.05, flip: true })}${force(90, 130, 280, 130, '')}${force(710, 130, 520, 130, '')}${chip(400, 110, '꾹꾹 누르는 힘')}` : ''}`, solved ? '두 손으로 눈을 꾹 눌러 눈덩이를 만든 모습' : '바닥에 소복이 쌓인 눈');
  }
  function racket(x, y, deg) {
    let s = ''; for (let i = -3; i <= 3; i++) s += `M${i * 16} ${-204 + Math.abs(i) * 8}V${-56 - Math.abs(i) * 8}`; for (let j = 0; j < 8; j++) s += `M-52 ${-190 + j * 18}H52`;
    return `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M0 -40 V20" stroke="#64748b" stroke-width="12"/><ellipse cx="0" cy="-130" rx="66" ry="90" fill="#fff" fill-opacity=".6" stroke="#2563eb" stroke-width="12"/><path d="${s}" stroke="#94a3b8" stroke-width="2.5"/><rect x="-11" y="-6" width="22" height="80" rx="9" fill="#334155"/></g>`;
  }
  const shuttle = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M-12 -12 L-66 -38 Q-84 0 -66 38 L-12 12Z" fill="#fff" stroke="#64748b" stroke-width="4" stroke-linejoin="round"/><path d="M-14 -8 L-70 -24 M-14 0 H-74 M-14 8 L-70 24 M-48 -28 Q-60 0 -48 28" stroke="#94a3b8" stroke-width="3" fill="none"/><path d="M-12 -15 h8 a15 15 0 0 1 0 30 h-8z" fill="#e9b872" stroke="#8a5525" stroke-width="4"/></g>`;
  function badmintonArt(solved) {
    // 처음: 셔틀콕이 오른쪽에서 날아와 라켓에 닿기 직전 / 푼 뒤: 오른쪽으로 되돌아감
    const s = solved ? `<path d="M356 190 Q500 150 610 118" fill="none" stroke="#8b9bb4" stroke-width="7" stroke-dasharray="16 14" stroke-linecap="round"/>${shuttle(664, 104, -16)}` : `<path d="M780 130 Q660 140 560 172" fill="none" stroke="#8b9bb4" stroke-width="7" stroke-dasharray="16 14" stroke-linecap="round"/>${shuttle(486, 192, 162)}`;
    return svg(`${room_()}${racket(300, 320, 12)}${gripHand(306, 344, { sc: 1 })}${s}${solved ? `<circle cx="352" cy="190" r="14" fill="none" stroke="#f59e0b" stroke-width="6"/>${force(352, 236, 500, 236, '치는 순간의 힘', { lx: 440, ly: 292 })}` : ''}`, '배드민턴 라켓과 날아오는 셔틀콕');
  }
  function drawerArt(solved) {
    const dx = solved ? 210 : 400;
    return svg(`${room_()}${solved ? `<rect x="${dx + 30}" y="232" width="170" height="66" fill="#8a5a2c"/><path d="M${dx + 50} 232 q10 -30 40 -26 q28 4 30 26z" fill="#f472b6"/><path d="M${dx + 130} 232 q6 -34 40 -30 q30 6 28 30z" fill="#38bdf8"/>` : ''}
      <rect x="400" y="120" width="300" height="280" rx="14" fill="#d9a066" stroke="#7a4d22" stroke-width="6"/><path d="M400 222h300 M400 312h300" stroke="#7a4d22" stroke-width="5"/>
      ${[160, 355].map(y => `<rect x="520" y="${y}" width="60" height="16" rx="8" fill="#8a5a2c"/>`).join('')}
      ${solved ? `<rect x="${dx}" y="232" width="230" height="72" rx="10" fill="#e7b177" stroke="#7a4d22" stroke-width="6"/>` : `<rect x="412" y="232" width="276" height="72" rx="10" fill="#e7b177" stroke="#7a4d22" stroke-width="5"/>`}
      <path d="M${solved ? dx : 400} 268 h-34" stroke="#7a4d22" stroke-width="10" stroke-linecap="round"/><circle cx="${solved ? dx - 42 : 358}" cy="268" r="17" fill="#fbbf24" stroke="#92600a" stroke-width="5"/>
      ${solved ? `${gripHand(dx - 42, 268)}${force(260, 130, 90, 130, '당기는 힘')}` : ''}`, solved ? '서랍 손잡이를 당겨서 연 모습' : '닫혀 있는 서랍');
  }
  function canArt(solved) {
    const crushed = `<g transform="translate(400 350)" stroke-linejoin="round" stroke-linecap="round"><path d="M-62 -170 L58 -180 L66 -150 L58 -126 L18 -100 L56 -82 L64 -60 L62 -10 L50 0 H-52 L-62 -12 L-64 -86 L-46 -100 L-66 -118 L-68 -156Z" fill="#22a7d8" stroke="#12607f" stroke-width="5"/><path d="M-65 -82 L-24 -92 L18 -100 L56 -82 L63 -62 L62 -40 H-63Z" fill="#fff" opacity=".9"/><circle cx="-4" cy="-60" r="15" fill="#f59e0b"/><ellipse cx="-2" cy="-175" rx="61" ry="12" transform="rotate(-5 -2 -175)" fill="#dbe4ee" stroke="#64748b" stroke-width="4"/><ellipse cx="-2" cy="-175" rx="30" ry="5" transform="rotate(-5 -2 -175)" fill="#94a3b8"/><path d="M-66 -118 L-26 -108 L18 -100 M-46 -100 L-8 -88 M18 -100 L34 -128" fill="none" stroke="#12607f" stroke-width="4"/><path d="M-46 -150 L-44 -122 M-44 -30 V-12" stroke="#fff" stroke-width="10" opacity=".45"/></g>`;
    return svg(`${room_()}${shade(400, 90)}${crushed}${solved ? `${pushHand(372, 250, { sc: 1 })}${pushHand(428, 250, { sc: 1, flip: true })}${chip(400, 96, '누군가 꾹 눌렀구나!', 36)}${force(130, 140, 310, 140, '')}${force(670, 140, 490, 140, '')}` : `${chip(400, 100, '🔎 누가 다녀갔을까?', 36)}`}`, '책상에 놓인 찌그러진 음료수 캔');
  }

  /* ---------- 「전에 해 봤지?」 (1층 궁금방의 찰흙 배) ---------- */
  function floatDid() {
    try { const d = JSON.parse(localStorage.getItem('papa-play-float-v1')); return [d.cur].concat(d.done || []).some(r => r && r.clay && r.clay.boat); } catch (e) { return false; }
  }

  /* ---------- 방 정의 ---------- */
  const FIRST = ['물체가 움직여요', '물체 모양이 바뀌어요', '움직일 수도, 모양이 바뀔 수도 있어요', '아직 잘 모르겠어요'];
  const DIR = [['away', '손에서 멀어져요'], ['come', '손 쪽으로 와요']];
  const DIRWHY = ['손이 가는 쪽으로 힘을 주니까', '수레가 무거워서', '바퀴가 있으니까', '그냥 그럴 것 같아서'];
  const WHAT = [['move', '움직임'], ['shape', '모양'], ['both', '둘 다']];

  const PRIOR = [
    { k: 'push', btn: '🖐️ 수레 밀기', q: '손이 수레를 <em>밀면</em> 수레는 어떻게 될까요?', picks: DIR, whys: DIRWHY, go: '🖐️ 밀어 보기', ans: ['away'], ms: 2200, play: pushCart, result: { name: '밀기', what: '손에서 멀어졌어요', note: '손이 미는 쪽으로 움직였어요' } },
    { k: 'pull', btn: '✊ 수레 당기기', q: '손이 끈을 잡고 <em>당기면</em> 수레는 어떻게 될까요?', picks: DIR, whys: DIRWHY, go: '✊ 당겨 보기', ans: ['come'], ms: 2200, play: pullCart, result: { name: '당기기', what: '손 쪽으로 왔어요', note: '손이 당기는 쪽으로 움직였어요' } },
  ];
  const CLAY = [
    { k: 'clay', btn: '👇 찰흙 누르기', q: '책상 위의 찰흙을 위에서 <em>꾹 밀면</em> 어떻게 될까요?', picks: [['move', '어디론가 움직여요'], ['shape', '모양이 바뀌어요']], whys: ['힘을 주면 움직이니까', '찰흙이 말랑말랑해서', '책상이 받치고 있어서', '그냥 그럴 것 같아서'], go: '👇 꾹 누르기', ans: ['shape'], ms: 2600, play: p => clayPress(p, { hand: true }), result: { name: '찰흙 누르기', what: '모양이 바뀌었어요', note: '다른 곳으로 가지 않고 납작해졌어요' } },
  ];
  const LAB = [
    { k: 'ball', btn: '⚽ 공 차기', q: '<em>멈춰 있는 공</em>을 발로 차면 무엇이 바뀔까요?', picks: WHAT, whys: ['공이 가만히 있었으니까', '공이 둥글어서', '발이 세게 밀어서', '그냥 그럴 것 같아서'], go: '⚽ 뻥 차기', ans: ['move', 'both'], ms: 2200, play: p => kickBall(p), result: { name: '공 차기', what: '움직임이 바뀌었어요', note: '멈춰 있다가 굴러갔어요' }, extra: { btn: '🐢 차는 순간 천천히 보기', ms: 3800, play: kickSlow, why: '발이 닿아 있는 동안 공이 <em>살짝 찌그러졌다가</em> 돌아왔어요! 힘은 <em>모양과 움직임을 함께</em> 바꿀 수도 있어요. 발이 떨어지면 차는 힘은 끝나요.' } },
    { k: 'stop', btn: '✋ 공 막기', q: '<em>굴러오는 공</em>을 손으로 막으면 무엇이 바뀔까요?', picks: WHAT, whys: ['공이 굴러오고 있어서', '손이 공을 거꾸로 밀어서', '손이 말랑해서', '그냥 그럴 것 같아서'], go: '✋ 손으로 막기', ans: ['move'], ms: 2400, play: p => stopBall(p), result: { name: '공 막기', what: '움직임이 바뀌었어요', note: '굴러오다가 멈췄어요' } },
    { k: 'turn', btn: '👆 옆에서 톡', q: '<em>굴러가는 공</em>을 옆에서 손가락으로 톡 치면 무엇이 바뀔까요?', picks: WHAT, whys: ['옆에서 미는 힘이 생겨서', '손가락이 작아서', '바닥이 평평해서', '그냥 그럴 것 같아서'], go: '👆 톡 치기', ans: ['move'], ms: 2600, play: p => turnBall(p), result: { name: '옆에서 톡', what: '움직임이 바뀌었어요', note: '가던 방향이 비스듬히 꺾였어요' } },
    { k: 'band', btn: '✊ 고무줄 당기기', q: '못에 건 <em>고무줄</em>을 손으로 당기면 무엇이 바뀔까요?', picks: WHAT, whys: ['고무줄이 잘 늘어나서', '한쪽이 못에 걸려 있어서', '손이 움직이니까', '그냥 그럴 것 같아서'], go: '✊ 쭈욱 당기기', ans: ['shape'], ms: 3000, play: p => bandPull(p), result: { name: '고무줄 당기기', what: '모양이 바뀌었어요', note: '길쭉해졌다가, 힘을 빼니 돌아왔어요' } },
  ];
  const THUMB = { push: () => pushCart(1), pull: () => pullCart(1), clay: () => clayPress(1, { cls: 'thumb' }), ball: () => kickBall(.8, { cls: 'thumb' }), stop: () => stopBall(.8, { cls: 'thumb' }), turn: () => turnBall(.85, { cls: 'thumb' }), band: () => bandPull(.55, { cls: 'thumb' }) };

  const Q_MYTH = [
    { q: '친구가 말해요. “벽을 힘껏 밀었는데 꼼짝도 안 해. 그러니까 <em>난 힘을 안 준 거야</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['지금 벽을 살짝 밀어 봐요. 손바닥에 어떤 느낌이 드나요?', '벽이 움직이지 않아도 손은 벽을 꾹 누르고 있어요.'], why: '맞아요, 힘을 줬어요! 손바닥이 꾹 눌리는 게 느껴지죠. 벽은 아주 단단해서 <em>바뀐 것이 눈에 안 보였을 뿐</em>이에요.', art: s => wallArt(s) },
    { q: '친구가 말해요. “힘은 물체를 <em>움직이게만</em> 해.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['책상 위의 찰흙을 눌렀을 때를 떠올려 봐요.', '찰흙은 다른 곳으로 가지 않았어요. 무엇이 바뀌었나요?'], why: '맞아요! 힘은 찰흙이나 고무줄처럼 <em>모양</em>을 바꾸기도 해요.', art: moveOnlyArt },
  ];
  const Q_PRAC = [
    { q: '눈을 두 손으로 <em>꾹꾹 뭉쳐</em> 눈덩이를 만들었어요. 손의 힘은 주로 눈의 무엇을 바꿨나요?', opts: ['모양', '색깔', '아무것도 안 바꿨어요'], ans: '모양', hints: ['뭉치기 전의 눈과 눈덩이는 무엇이 다를까요?', '흩어져 있던 눈이 동그래졌어요.'], why: '맞아요! 손으로 누르는 힘이 눈의 <em>모양</em>을 동그랗게 바꿨어요.', art: snowArt },
    { q: '날아오는 셔틀콕을 라켓으로 쳤더니 <em>되돌아 날아갔어요</em>. 라켓의 힘은 무엇을 바꿨나요?', opts: ['날아가는 방향', '셔틀콕의 색깔', '아무것도 안 바꿨어요'], ans: '날아가는 방향', hints: ['치기 전과 친 뒤에 셔틀콕이 어느 쪽으로 가는지 견주어 봐요.', '오른쪽에서 오던 셔틀콕이 다시 오른쪽으로 갔어요.'], why: '맞아요! 라켓의 힘이 <em>움직이는 방향</em>을 바꿨어요.', art: badmintonArt },
    { q: '닫힌 서랍을 <em>열려면</em> 손잡이를 잡고 어떻게 해야 할까요?', opts: ['내 쪽으로 당겨요', '안쪽으로 밀어요'], ans: '내 쪽으로 당겨요', cls: 'c2', hints: ['당기면 물체가 손 쪽으로 왔어요. 서랍은 어느 쪽으로 나와야 하나요?', '수레를 당겼을 때를 떠올려 봐요.'], why: '맞아요! 당기는 힘을 주면 서랍이 <em>손 쪽으로</em> 나와요.', art: drawerArt },
    { q: '아무도 안 보는 사이에 캔이 <em>찌그러졌어요</em>. 무엇을 알 수 있나요?', opts: ['무언가가 캔에 힘을 줬어요', '캔이 혼자서 찌그러졌어요', '힘을 못 봤으니 알 수 없어요'], ans: '무언가가 캔에 힘을 줬어요', hints: ['힘은 눈에 안 보이지만, 힘이 일한 자국은 보여요.', '모양이 바뀌었다는 건 무슨 뜻일까요?'], why: '맞아요! 힘은 눈에 안 보여도 <em>바뀐 모양</em>을 보면 힘이 일했다는 걸 알 수 있어요. 과학자 탐정 같아요!', art: canArt },
  ];
  const art0 = () => hookArt();

  window.SROOM.add({
    id: 's3111',
    labStep: 4,
    reviewLabel: '🔍 실험 다시 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, <em>힘</em>은 눈에 보일까요? 공에게 힘을 줘도 “힘”이라는 알갱이는 안 보여요.`, sub: '그럼 힘을 줬는지 안 줬는지는 <em>무엇을 보면</em> 알 수 있을까요? 직접 해 보고 알아내 봐요!' }),
      S_.first({ art: art0, q: '물체에 <em>힘을 주면</em> 어떤 일이 생길까요? 지금 내 생각을 골라요.', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>아는 것</em>으로 해 봐요. <em>밀거나 당기면</em> 힘을 주는 거예요. 두 가지를 모두 해 봐요.',
        art: () => svg(`${room_()}${cart(330)}`, '바닥에 놓인 장난감 수레'), thumb: k => THUMB[k]().replace('class="srm-svg "', 'class="srm-svg thumb"'), cases: PRIOR,
        after: done => { const w = api.add('<div class="srm-why">밀어도, 당겨도 수레가 움직였어요. 그럼 <em>“힘을 주면 움직여요!”</em> 라고 하면 될까요? 정말 늘 그런지 더 해 봐요.</div>'); api.reveal(w); api.speak('밀어도, 당겨도 수레가 움직였어요. 그럼 힘을 주면 움직여요 라고 하면 될까요? 정말 늘 그런지 더 해 봐요.'); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>“힘을 주면 움직여요”</em> 가 찰흙에도 맞을까요?',
        art: () => clayPress(0), thumb: k => THUMB[k](), cases: CLAY, readyLabel: '실험하러 가기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '<em>“힘을 주면 움직여요”</em> 하나만으로, 방금 찰흙에 생긴 일을 다 말할 수 있을까요?', opts: ['말할 수 있어요', '말할 수 없어요'], ans: '말할 수 없어요', keepOrder: true, cls: 'c2', hints: ['찰흙은 다른 곳으로 갔나요? 무엇이 달라졌지요?', '찰흙은 그 자리에서 납작해졌어요.'], why: '맞아요! 찰흙은 다른 곳으로 가지 않고 <em>모양</em>이 바뀌었어요. 힘이 하는 일이 더 있나 봐요.' }, fresh_ => {
            if (floatDid()) api.add('<div class="srm-say">🛟 <em>전에 해 봤지?</em> 1층 궁금방에서 찰흙 공을 배 모양으로 만들었잖아. 그때도 손의 힘이 찰흙의 모양을 바꾼 거예요!</div>');
            done();
          });
        },
      }),
      S_.trials({
        key: 'lab', head: '힘은 물체의 <em>무엇</em>을 바꿀까요? 네 가지를 모두 해 봐요. 결과는 아래에 쌓여요.',
        art: () => svg(`${room_()}${shade(360, 52)}${ball(360, 345, 55)}`, '바닥에 놓인 공'), thumb: k => THUMB[k](), cases: LAB,
        preset: [{ thumb: () => clayPress(1, { cls: 'thumb' }), html: '찰흙 누르기: <b>모양이 바뀌었어요</b><small>앞에서 해 본 것</small>' }],
        after: (done, head) => {
          head.innerHTML = '모두 해 봤어요! 아래 결과를 견주어 봐요.';
          api.ask('tsum', { q: '실험 결과를 보면, 힘은 물체에게 어떤 일을 했나요?', opts: ['움직임이나 모양을 바꿨어요', '움직임만 바꿨어요', '색깔을 바꿨어요'], ans: '움직임이나 모양을 바꿨어요', hints: ['카드의 파란 글씨를 하나씩 읽어 봐요.', '“움직임이 바뀌었어요”와 “모양이 바뀌었어요”가 모두 있어요.'], why: '찾았어요! 힘은 물체의 <em>움직임</em>(시작하기·멈추기·방향)이나 <em>모양</em>을 바꿔요.' }, fresh_ => done());
        },
      }),
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '힘은 물체를 <em>밀거나 당기는</em> 것이에요. 그림에서는 힘을 준 쪽을 <em>초록 화살표</em>로 그려요.',
          '힘은 물체의 <em>움직임</em>을 바꿔요. 움직이게 하고, 멈추게 하고, 가는 방향을 바꿔요.',
          '힘은 물체의 <em>모양</em>도 바꿔요.',
          '힘은 눈에 안 보여요. 하지만 <em>움직임이나 모양이 바뀐 것</em>을 보면 힘이 일했다는 걸 알 수 있어요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '힘은 눈에 안 보이는데, <em>힘을 줬는지</em> 어떻게 알 수 있을까요? 오늘 해 본 것을 넣어 <em>내 말로</em> 설명해 봐요.',
        wonders: ['굴러가던 공은 왜 저절로 멈출까?', '더 세게 밀면 어떻게 될까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 힘은 안 보여도 움직임과 모양을 보면 알 수 있다는 걸 찾아냈어요!`,
    qNames: { tq: '찰흙도 “움직여요”로?', tsum: '실험 정리', m0: '벽 밀기', m1: '움직이게만?', p0: '눈 뭉치기', p1: '셔틀콕', p2: '서랍 열기', p3: '찌그러진 캔' },
    preds: rec => [['prior', PRIOR], ['conflict', CLAY], ['lab', LAB]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“힘은 안 보이는데, 방금 아빠가 힘을 줬는지 어떻게 알아?” (문 밀기, 수건 짜기로 해 보기)', '집에서: 점토를 누르고, 비틀고, 당겨 모양 바꾸기 / 굴러가는 공을 여러 쪽에서 살짝 쳐서 어디로 가는지 보기'],
    limits: ['초록 화살표는 손이나 발이 물체에 주는 힘만 그렸어요. 실제로는 지구가 당기는 힘, 바닥이 받치는 힘, 바닥과의 마찰력 등도 함께 있어요.', '점선 자국은 물체가 지나온 길이에요. 힘의 방향(화살표)과 움직이는 방향(점선)은 다를 수 있어요. “옆에서 톡” 그림에서 볼 수 있어요.', '공이 발에 닿는 시간은 실제로 아주 짧아요(눈 깜짝할 새보다 훨씬 짧게). 천천히 보기는 시간을 늘리고 찌그러짐을 크게 그렸어요.', '벽도 밀면 아주아주 조금은 모양이 바뀌지만 눈으로 알 수 없어요.'],
  });
  window.SROOM.hands = { pressHand, pushHand };
  window.SROOM._h3111 = { svg, room_, force, trail, chip, shade, gripHand, pushHand };
  window.SROOM._art3111 = { hookArt, pushCart, pullCart, clayPress, kickBall, kickSlow, stopBall, turnBall, bandPull, conceptArt, wallArt, moveOnlyArt, snowArt, badmintonArt, drawerArt, canArt };
})();
