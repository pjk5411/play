/* =========================================================
   과학 탑 4학년 1학기 「다양한 생물과 우리 생활」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 4-1 지도서(2022 개정) 4단원(312~371쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦.
   s4141 [4과12-01] 버섯과 곰팡이: 균류 (2~3차시)
   s4142 [4과12-01] 해캄과 짚신벌레: 원생생물 (4~5차시)
   s4143 [4과12-01] 세균 (6차시)
   s4144 [4과12-02] 다양한 생물이 우리 생활에 미치는 영향 (7~8차시)
   s4145 [4과12-03] 우리 생활에 이용되는 생명과학 (9~11차시)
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
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = 'lf' + (++uid); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${sky()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (i * 61.803 + 17.3 * ((i * i) % 7)) % m;

  /* ---------- 함께 쓰는 그림 ---------- */
  const cloudShape = (x, y, s, fill = '#fff', o = 1) => `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" d="M-84 26 C-112 26 -114 -12 -84 -16 C-86 -48 -44 -62 -24 -38 C-12 -72 40 -70 48 -36 C78 -50 108 -24 90 -2 C118 6 108 32 82 30 Z" fill="${fill}" opacity="${f(o)}"/>`;
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="40" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -54 v-18" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="7" ${RJ}/>`).join('')}</g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" ${RJ}><path d="M-5 0 C-3 -14 -4 -24 -2 -34 L4 -34 C4 -22 5 -10 7 0Z" fill="#8a5a2b"/><path d="M0 -28 C-30 -26 -34 -52 -18 -58 C-22 -84 8 -92 16 -70 C36 -74 40 -44 22 -38 C22 -28 10 -24 0 -28Z" fill="#4f9d4a" stroke="#2f6b33" stroke-width="3"/><path d="M-12 -54 q8 -14 20 -12" fill="none" stroke="#86c96f" stroke-width="5"/></g>`;
  // 둥근 확대 화면. r: 반지름, inner: (0,0) 가운데 기준 그림(반지름 200 기준)
  const lens = (cx, cy, r, inner, bg = '#f8fbf4') => { const id = 'lfc' + (++uid); return `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(r / 200)})"><clipPath id="${id}"><circle r="200"/></clipPath><circle r="200" fill="${bg}"/><g clip-path="url(#${id})">${inner}</g><circle r="200" fill="none" stroke="#334155" stroke-width="14"/><circle r="210" fill="none" stroke="#94a3b8" stroke-width="5"/></g>`; };
  // 실체 현미경. (0,0)은 받침 가운데 바닥
  const stereo = (x, y, s, onStage = '', light = false) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-120 0 H110 Q126 0 126 -14 V-30 Q126 -40 112 -40 H-106 Q-120 -40 -120 -28Z" fill="#e5e9ef" stroke="#64748b" stroke-width="5"/><ellipse cx="-10" cy="-42" rx="92" ry="17" fill="${light ? '#fef3c7' : '#f8fafc'}" stroke="#64748b" stroke-width="5"/><path d="M84 -40 C112 -90 114 -200 84 -250 L52 -250 L52 -220 L70 -214 C84 -170 80 -90 60 -40Z" fill="#cbd5e1" stroke="#475569" stroke-width="5"/><circle cx="92" cy="-182" r="20" fill="#475569" stroke="#1f2937" stroke-width="4"/><path d="M92 -198 v32 M76 -182 h32" stroke="#94a3b8" stroke-width="3"/>${onStage}<path d="M-58 -270 H66 Q76 -270 76 -258 V-214 Q76 -204 64 -204 H-52 Q-64 -204 -64 -214 V-256 Q-64 -270 -52 -270Z" fill="#e5e9ef" stroke="#475569" stroke-width="5"/><path d="M-30 -204 H10 L6 -168 H-26Z" fill="#334155" stroke="#1f2937" stroke-width="4"/><path d="M-46 -270 L-74 -330 L-48 -340 L-20 -270Z M4 -270 L-14 -340 L14 -344 L30 -270Z" fill="#64748b" stroke="#334155" stroke-width="4"/><path d="M-80 -328 L-44 -344 L-50 -358 L-84 -344Z M-20 -340 L18 -346 L16 -362 L-22 -356Z" fill="#1f2937"/></g>`;
  // 디지털 현미경. (0,0)은 받침 가운데 바닥
  const digital = (x, y, s, screen = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-110 0 H110 Q122 0 122 -12 V-28 Q122 -36 110 -36 H-108 Q-120 -36 -120 -26Z" fill="#e5e9ef" stroke="#64748b" stroke-width="5"/><ellipse cx="-20" cy="-40" rx="70" ry="10" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/><rect x="-52" y="-52" width="66" height="11" rx="3" fill="#dbeafe" stroke="#475569" stroke-width="3"/><path d="M76 -36 V-250" stroke="#94a3b8" stroke-width="18"/><path d="M76 -170 H-6" stroke="#64748b" stroke-width="22"/><path d="M-36 -196 H8 V-132 H-36Z" fill="#334155" stroke="#1f2937" stroke-width="4"/><path d="M-30 -132 H2 L-4 -112 H-24Z" fill="#475569" stroke="#1f2937" stroke-width="4"/><circle cx="76" cy="-112" r="16" fill="#475569" stroke="#1f2937" stroke-width="4"/><rect x="-92" y="-360" width="196" height="132" rx="12" fill="#1f2937" stroke="#0f172a" stroke-width="5"/><rect x="-78" y="-348" width="168" height="108" rx="5" fill="#eef7f1"/>${screen}</g>`;
  // 균사(가지 치는 실)
  const hyphae = (seed, col, w, n = 16) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + rnd(i + seed, 1); const x0 = Math.cos(a) * 230, y0 = Math.sin(a) * 230; const x1 = rnd(i * 3 + seed, 160) - 80, y1 = rnd(i * 5 + seed, 160) - 80; const mx = (x0 + x1) / 2 + rnd(i * 7 + seed, 140) - 70, my = (y0 + y1) / 2 + rnd(i * 11 + seed, 140) - 70; return `<path d="M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)} M${f(mx * .9)} ${f(my * .9)} q${f(rnd(i + 2, 70) - 35)} ${f(rnd(i + 4, 70) - 35)} ${f(rnd(i + 6, 120) - 60)} ${f(rnd(i + 8, 120) - 60)}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`; }).join('');
  const molds = () => `<rect x="-200" y="-200" width="400" height="400" fill="#f3ddae"/>${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${f(rnd(i, 380) - 190)}" cy="${f(rnd(i + 9, 380) - 190)}" rx="${8 + i % 4 * 4}" ry="${6 + i % 3 * 3}" fill="#e2c284"/>`).join('')}${hyphae(3, '#fdfdfb', 6, 22)}${hyphae(11, '#c9d6cf', 3.5, 18)}${Array.from({ length: 22 }, (_, i) => { const x = rnd(i + 21, 300) - 150, y = rnd(i + 33, 300) - 150; return `<path d="M${f(x)} ${f(y + 34)} q${i % 2 ? 8 : -8} -16 0 -34" fill="none" stroke="#f8fafc" stroke-width="4" ${RJ}/><circle cx="${f(x)}" cy="${f(y)}" r="${9 + i % 3 * 2}" fill="#3f5d55" stroke="#1f332e" stroke-width="3"/><circle cx="${f(x - 3)}" cy="${f(y - 3)}" r="3" fill="#8fb3a6"/>`; }).join('')}`;
  const shiitakeThreads = () => `<rect x="-200" y="-200" width="400" height="400" fill="#f6ead7"/>${hyphae(1, '#b99b72', 9, 20)}${hyphae(7, '#d8bf95', 7, 22)}${hyphae(13, '#8f7350', 3, 16)}`;
  // 표고버섯 (0,0)은 자루 아래
  const shiitake = (x, y, s, gills = false) => gills
    ? `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><ellipse cx="0" cy="-70" rx="92" ry="62" fill="#8a5a33" stroke="#5b381c" stroke-width="5"/><ellipse cx="0" cy="-66" rx="78" ry="50" fill="#f3e6cc"/>${Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2; return `<path d="M${f(Math.cos(a) * 18)} ${f(-66 + Math.sin(a) * 12)} L${f(Math.cos(a) * 76)} ${f(-66 + Math.sin(a) * 48)}" stroke="#c7ad82" stroke-width="3"/>`; }).join('')}<ellipse cx="0" cy="-64" rx="19" ry="14" fill="#e8d3ad" stroke="#a98b5f" stroke-width="4"/></g>`
    : `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-22 0 C-26 -30 -20 -46 -18 -66 L20 -66 C20 -44 28 -26 20 0 Q0 8 -22 0Z" fill="#efe0c2" stroke="#a98b5f" stroke-width="4"/><path d="M-96 -62 C-92 -122 -44 -144 2 -142 C54 -140 92 -116 96 -64 C70 -50 40 -58 0 -54 C-40 -56 -72 -48 -96 -62Z" fill="#8a5a33" stroke="#5b381c" stroke-width="5"/><path d="M-72 -92 Q-48 -122 -8 -126" fill="none" stroke="#b98557" stroke-width="9"/><path d="M-40 -88 l12 6 M14 -108 l14 4 M44 -82 l12 8 M-8 -76 l10 -4" stroke="#e9d3ae" stroke-width="7"/></g>`;
  // 곰팡이 핀 빵 (0,0) 가운데
  const bread = (x, y, s, mold = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-110 90 V-30 C-146 -50 -126 -112 -70 -108 C-44 -132 44 -132 70 -108 C126 -112 146 -50 110 -30 V90 Q0 104 -110 90Z" fill="#f6dfa6" stroke="#b7792f" stroke-width="10"/>${Array.from({ length: 24 }, (_, i) => `<ellipse cx="${f(rnd(i, 180) - 90)}" cy="${f(rnd(i + 5, 160) - 80)}" rx="${3 + i % 3 * 2}" ry="${2 + i % 2 * 2}" fill="#e0bd74"/>`).join('')}${[[-44, -36, 34], [46, 22, 26], [-30, 48, 18], [50, -58, 14]].map(([cx, cy, r], j) => mold > (j * .2) ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f7f2" opacity=".85"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${f(cx + Math.cos(i / 14 * 6.283) * r)}" cy="${f(cy + Math.sin(i / 14 * 6.283) * r)}" r="${f(r * .18)}" fill="#f4f7f2"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="${f(r * .62)}" fill="#7ea08f"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${f(cx + rnd(i + j, r) - r / 2)}" cy="${f(cy + rnd(i + 3 + j, r) - r / 2)}" r="2.6" fill="#35524a"/>`).join('')}` : '').join('')}</g>`;
  // 짚신벌레 (0,0) 가운데, 길이 약 280
  function paramecium(p = 0, stained = true) {
    const fill = stained ? '#5fb7b0' : '#d9e6e2', edge = stained ? '#2f7f86' : '#7d9992';
    const body = 'M-140 -6 C-136 -46 -90 -58 -40 -54 C20 -62 108 -58 138 -18 C160 14 132 48 80 52 C30 58 10 30 -36 44 C-92 62 -144 36 -140 -6Z';
    const pts = [[-138, 4], [-128, -30], [-104, -46], [-76, -54], [-46, -54], [-14, -57], [20, -59], [56, -55], [90, -48], [118, -36], [138, -18], [147, 4], [142, 26], [122, 43], [94, 51], [62, 53], [34, 48], [8, 40], [-18, 38], [-48, 46], [-78, 54], [-108, 46], [-130, 28]];
    const cilia = pts.map(([x, y], i) => { const n = Math.hypot(x / 140, y / 55) || 1; const nx = x / 140 / n, ny = y / 55 / n; const w = Math.sin(p * 40 + i * .9) * 9; return `<path d="M${x} ${y} q${f(nx * 12 - ny * w)} ${f(ny * 12 + nx * w)} ${f(nx * 20 + ny * w * .4)} ${f(ny * 20 - nx * w * .4)} M${f(x * .97 + 8)} ${f(y * .97)} q${f(nx * 10 - ny * w)} ${f(ny * 10 + nx * w)} ${f(nx * 16)} ${f(ny * 16)}" fill="none" stroke="${edge}" stroke-width="2.6" ${RJ}/>`; }).join('');
    return `${cilia}<path d="${body}" fill="${fill}" fill-opacity="${stained ? .9 : .92}" stroke="${edge}" stroke-width="5"/><path d="M-10 -20 C10 0 30 16 44 40" fill="none" stroke="${edge}" stroke-width="9" opacity=".55" ${RJ}/><ellipse cx="34" cy="-8" rx="30" ry="21" fill="${stained ? '#1f5f73' : '#9fb6b0'}" opacity=".85"/><circle cx="-84" cy="-10" r="13" fill="#fff" opacity=".7"/><circle cx="96" cy="8" r="11" fill="#fff" opacity=".7"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${f(rnd(i, 210) - 110)}" cy="${f(rnd(i + 4, 60) - 28)}" r="${3 + i % 3}" fill="${edge}" opacity=".45"/>`).join('')}`;
  }
  // 해캄: 마디(세포) 안에 나선 모양 초록 띠. (0,0) 가운데, 가로로 길게
  function spiro(y = 0, w = 54, x0 = -260, x1 = 260, off = 0) {
    const L = 118; let out = `<rect x="${x0}" y="${y - w / 2}" width="${x1 - x0}" height="${w}" fill="#dff3d2" stroke="#3f7d3a" stroke-width="4"/>`;
    for (let x = x0 + off; x < x1; x += L) {
      out += `<path d="M${x} ${y - w / 2} V${y + w / 2}" stroke="#3f7d3a" stroke-width="4"/>`;
      const wave = k => Array.from({ length: 21 }, (_, i) => `${f(x + 6 + i * (L - 12) / 20)} ${f(y + Math.sin(i / 20 * Math.PI * 4 + k) * (w / 2 - 9))}`).join(' L');
      out += `<path d="M${wave(0)}" fill="none" stroke="#3aa34a" stroke-width="${f(w * .17)}" ${RJ}/><path d="M${wave(0)}" fill="none" stroke="#8fd16f" stroke-width="3" stroke-dasharray="3 12" ${RJ}/><circle cx="${x + L / 2}" cy="${y}" r="${f(w * .14)}" fill="#1f5f3a"/>`;
    }
    return out;
  }
  const slide = (x, y, inner, tag) => `<g transform="translate(${x} ${y})" ${RJ}><rect x="-150" y="-46" width="300" height="92" rx="10" fill="#e8f4fb" stroke="#64748b" stroke-width="5"/><circle cx="20" cy="0" r="34" fill="#f8fdff" stroke="#94a3b8" stroke-width="3"/>${inner}<rect x="-138" y="-32" width="66" height="64" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="3"/><path d="M-126 -12 h42 M-126 4 h30" stroke="#94a3b8" stroke-width="5"/>${tag || ''}</g>`;
  // 옆으로 앉은 토끼. (0,0) 발바닥 가운데
  const rabbit = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-34 -96 C-58 -130 -62 -178 -46 -182 C-30 -185 -22 -142 -18 -104Z" fill="#e7d3bd" stroke="#8a6a4d" stroke-width="4"/><path d="M-14 -102 C-16 -146 -2 -192 14 -186 C29 -180 16 -132 4 -98Z" fill="#f3e3d0" stroke="#8a6a4d" stroke-width="4"/><path d="M-9 -110 C-8 -140 2 -170 10 -170 C17 -164 8 -134 0 -108Z" fill="#f4b8ae"/><path d="M-78 -62 C-78 -90 -54 -110 -28 -106 C0 -106 16 -90 16 -68 C44 -74 82 -62 86 -28 C92 -8 78 4 62 2 L66 -2 C76 2 82 8 76 10 L24 10 C16 10 18 0 28 -2 L-22 -4 C-22 4 -30 12 -40 11 L-64 10 C-72 6 -62 -2 -52 -3 C-48 -14 -48 -24 -52 -32 C-68 -34 -82 -46 -78 -62Z" fill="#f3e3d0" stroke="#8a6a4d" stroke-width="4"/><path d="M28 -2 C18 -26 34 -48 58 -40" fill="none" stroke="#8a6a4d" stroke-width="3.5"/><path d="M84 -34 C100 -40 104 -18 88 -16 C96 -22 90 -30 84 -34Z" fill="#fff" stroke="#8a6a4d" stroke-width="3"/><path d="M-55 -78 q6 -7 12 0 q-6 8 -12 0Z" fill="#2b1a10"/><path d="M-78 -62 q8 -2 9 5 M-69 -57 q-2 9 -10 8" fill="none" stroke="#8a6a4d" stroke-width="3"/><path d="M-70 -62 l-30 -8 M-70 -56 l-30 4" stroke="#8a6a4d" stroke-width="2" fill="none"/></g>`;
  // 배추벌레. (0,0) 몸 가운데. sick: 곰팡이가 덮인 정도 0~1
  const worm = (x, y, rot, s_, sick, seed = 0) => { const body = sick > .5 ? '#b7b3a8' : '#a3d65c', edge = sick > .5 ? '#6f6a5e' : '#4d7c0f';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s_})" ${RJ}>${[-42, -22, -2, 18, 36].map(u => `<path d="M${u} 14 q-2 8 -8 10" fill="none" stroke="${edge}" stroke-width="5"/>`).join('')}<path d="M-58 6 C-62 -8 -50 -18 -40 -12 C-36 -24 -20 -24 -16 -14 C-10 -26 6 -26 10 -14 C16 -26 32 -24 34 -12 C40 -26 62 -24 66 -8 C72 4 66 18 52 18 C30 20 8 18 -12 19 C-32 20 -54 20 -58 6Z" fill="${body}" stroke="${edge}" stroke-width="4"/><path d="M-40 -11 q4 14 0 30 M-16 -13 q4 16 0 31 M10 -13 q4 16 0 31 M34 -11 q4 14 0 29" fill="none" stroke="${edge}" stroke-width="2.5"/><path d="M50 -10 q4 -6 8 -2" fill="none" stroke="#1f2937" stroke-width="5"/><path d="M58 -18 q6 -12 14 -12 M50 -20 q0 -12 6 -16" fill="none" stroke="${edge}" stroke-width="3"/>${sick > 0 ? Array.from({ length: 16 }, (_, j) => { const u = rnd(j + seed, 108) - 50, v = rnd(j + 5 + seed, 30) - 16, r = (4 + j % 3 * 2) * sick; return `<path d="M${f(u - r)} ${f(v)} q${f(r)} ${f(-r * 1.3)} ${f(r * 2)} 0 q${f(-r * .4)} ${f(r * 1.4)} ${f(-r * 2)} 0Z M${f(u)} ${f(v - r)} v${f(-r)}" fill="#fff" stroke="#fff" stroke-width="2" opacity=".94"/>`; }).join('') : ''}</g>`; };
  // 세균 모양들 (0,0) 화면 가운데
  const cocci = (col = '#a855f7', edge = '#6b21a8') => [[-90, -70], [30, -20], [-40, 80], [90, 70], [80, -110], [-130, 40]].map(([x, y], j) => Array.from({ length: 5 + j % 4 }, (_, i) => `<circle cx="${f(x + rnd(i + j * 3, 70) - 35)}" cy="${f(y + rnd(i + j * 5 + 2, 70) - 35)}" r="18" fill="${col}" stroke="${edge}" stroke-width="4"/>`).join('')).join('');
  const bacilli = (col = '#ec4899', edge = '#9d174d') => Array.from({ length: 18 }, (_, i) => { const x = [-120, -30, 70, 130, -90, 20, 100, -140, -10, 120, -70, 50, -20, 90, -110, 0, 140, -50][i], y = [-90, -120, -80, -20, -20, -40, 30, 50, 40, 90, 90, 100, 150, -140, 130, -5, -100, -55][i]; return `<g transform="translate(${x} ${y}) rotate(${(i * 47) % 180})"><rect x="-32" y="-12" width="64" height="24" rx="12" fill="${col}" stroke="${edge}" stroke-width="4"/><path d="M-20 -4 H14" stroke="#fff" stroke-width="3" opacity=".6"/></g>`; }).join('');
  const spirals = (col = '#f59e0b', edge = '#92400e') => [[-70, -90, 20], [60, -30, -40], [-60, 50, -10], [70, 100, 35], [110, -120, 75]].map(([x, y, a]) => { const d = `M-62 0 C-50 -34 -34 -34 -22 0 S6 34 18 0 S46 -34 58 -4`; return `<g transform="translate(${x} ${y}) rotate(${a})" ${RJ}><path d="${d}" fill="none" stroke="${edge}" stroke-width="22"/><path d="${d}" fill="none" stroke="${col}" stroke-width="15"/><path d="M58 -4 q18 16 10 30 q-6 10 8 20 M58 -4 q22 2 30 16 q6 10 20 8" fill="none" stroke="${edge}" stroke-width="2.6"/></g>`; }).join('');
  const toothShape = (x, y, s, spot = false) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-70 -60 C-70 -100 -30 -106 0 -88 C30 -106 70 -100 70 -60 C70 -30 56 -10 52 14 C48 50 44 92 28 92 C12 92 16 42 0 42 C-16 42 -12 92 -28 92 C-44 92 -48 50 -52 14 C-56 -10 -70 -30 -70 -60Z" fill="#fff" stroke="#94a3b8" stroke-width="7"/><path d="M-50 -66 q8 -18 26 -18" fill="none" stroke="#dbeafe" stroke-width="10"/>${spot ? '<path d="M22 -52 q22 -10 26 12 q2 18 -18 20 q-24 -2 -8 -32Z" fill="#7c5a3a" stroke="#4a3320" stroke-width="4"/>' : ''}</g>`;

  /* =========================================================
     s4141 버섯과 곰팡이 [4과12-01]
     ========================================================= */
  if (has('s4141')) {
    const plate = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * .24}" fill="#fff" stroke="#94a3b8" stroke-width="5"/><ellipse cx="${x}" cy="${y - 2}" rx="${rx * .74}" ry="${rx * .15}" fill="none" stroke="#dbe2ea" stroke-width="4"/>`;
    const hookArt = () => svg(`${sky('#fff6e6')}<rect y="372" width="800" height="128" fill="#c99b6a"/><path d="M0 372 H800" stroke="#8a5a2b" stroke-width="7"/>${plate(330, 388, 200)}${bread(330, 260, 1.15)}<g transform="translate(650 150)" ${RJ}><rect x="-80" y="-74" width="160" height="150" rx="12" fill="#fff" stroke="#64748b" stroke-width="6"/><path d="M-80 -36 H80" stroke="#64748b" stroke-width="6"/><path d="M-44 -90 v30 M44 -90 v30" stroke="#475569" stroke-width="10"/>${chip(0, 40, '며칠 뒤', 36)}</g>`, '며칠 동안 식탁에 둔 빵에 솜털 같은 것이 생김');
    const FIRST = ['먼지가 앉은 거예요', '살아 있는 생물이 자란 거예요', '빵 색이 저절로 변한 거예요', '아직 잘 모르겠어요'];
    // 현미경으로 보기
    function scope(k, p) {
      const t = ease(seg(p, .2, .85));
      const spec = k === 'mush' ? shiitake(-10, -46, .55, true) : bread(-10, -68, .3);
      const view = k === 'mush' ? shiitakeThreads() : molds();
      const eye = k === 'mush' ? `${plate(560, 390, 150)}${shiitake(504, 384, 1.1)}${shiitake(634, 392, .9, true)}` : `${plate(570, 388, 160)}${bread(570, 288, .95)}`;
      return svg(`${sky()}<path d="M0 446 H800" stroke="#cbd5e1" stroke-width="6"/>${stereo(178, 446, 1.05, spec, p > .08)}${p < .2 ? `${eye}${chip(565, 120, '맨눈으로 본 모습', 36)}` : `${lens(560, 250, lerp(60, 196, t), view)}`}${p >= 1 ? chip(742, 462, k === 'mush' ? '40배' : '20배', 34, '#047857') : ''}${chip(178, 484, '실체 현미경', 32)}`, `${k === 'mush' ? '표고버섯' : '빵에 핀 곰팡이'}을 실체 현미경으로 관찰`);
    }
    // 사는 곳 조사
    const zoomDot = (x, y, p, inner) => { const t = ease(seg(p, .45, .9)); return t ? `<g opacity="${f(t)}">${lens(x, y, 40 + 46 * t, inner)}</g>` : ''; };
    const shroom = (x, y, s, o) => `<g opacity="${f(o)}">${shiitake(x, y, s)}</g>`;
    const patch = (x, y, r, o) => `<g opacity="${f(o)}">${Array.from({ length: 16 }, (_, i) => `<circle cx="${f(x + rnd(i, r * 2) - r)}" cy="${f(y + rnd(i + 7, r * 1.6) - r * .8)}" r="${f(r * (.18 + (i % 4) * .06))}" fill="${i % 3 ? '#5f7d70' : '#2f4a41'}" opacity=".85"/>`).join('')}</g>`;
    function place(k, p) {
      const s = ease(seg(p, .15, .6)), lit = seg(p, .05, .4);
      const half = (x, inner, title, good) => `<g><rect x="${x}" y="0" width="400" height="500" fill="${good ? '#dbe7ee' : '#fff3c4'}"/>${inner}${chip(x + 200, 52, title, 34)}</g>`;
      let L, R, msg;
      if (k === 'forest') {
        const ground = x => `<path d="M${x} 372 q100 -18 200 -4 t200 4 V500 H${x}Z" fill="#8a7a55"/>`;
        L = `${ground(0)}${tree(88, 374, 2)}${tree(304, 366, 2.1)}<g ${RJ}><path d="M70 392 C150 372 260 378 330 366 L338 416 C262 432 150 428 76 440Z" fill="#8a5a33" stroke="#5b381c" stroke-width="5"/><ellipse cx="74" cy="416" rx="16" ry="25" fill="#d7b98a" stroke="#5b381c" stroke-width="4"/><path d="M120 400 q60 -10 130 -6" fill="none" stroke="#a9754a" stroke-width="6"/></g>${shroom(150, 386, .48, s)}${shroom(212, 382, .66, s)}${shroom(284, 376, .4, s)}${[0, 1, 2].map(i => `<path transform="translate(${110 + i * 90} ${462 + i % 2 * 8})" d="M-9 -10 Q6 4 0 14 Q-12 8 -9 -10Z" fill="#62b7ee" opacity=".9"/>`).join('')}`;
        R = `${ground(400)}${sun(724, 120)}<path d="M466 420 C470 340 540 300 620 316 C704 322 748 372 746 424Z" fill="#c9c3b6" stroke="#857f72" stroke-width="6" ${RJ}/><path d="M524 352 l30 26 l-8 24 M660 344 l-20 30" fill="none" stroke="#857f72" stroke-width="5" ${RJ}/>`;
        L = half(0, L, '그늘지고 축축한 나무', true); R = half(400, R, '햇볕에 마른 바위'); msg = '축축하고 그늘진 나무에 버섯!';
      } else if (k === 'home') {
        const wall = (x, c) => `<rect x="${x + 36}" y="90" width="328" height="330" fill="${c}" stroke="#94a3b8" stroke-width="5"/><path d="M${x + 36} 420 h328" stroke="#8a5a2b" stroke-width="14"/>`;
        L = `${wall(0, '#eef0ea')}${patch(92, 390, 44, s)}${patch(132, 356, 30, seg(p, .3, .7))}${patch(72, 330, 24, seg(p, .42, .8))}${[0, 1, 2, 3].map(i => `<path transform="translate(${230 + i * 32} ${170 + (i % 2) * 40})" d="M0 -12 Q12 4 0 12 Q-12 4 0 -12Z" fill="#62b7ee"/>`).join('')}${zoomDot(272, 320, p, molds())}`;
        R = `${wall(400, '#fffdf6')}<g ${RJ}><rect x="496" y="140" width="208" height="160" fill="#bfe3ff" stroke="#8a5a2b" stroke-width="10"/><path d="M600 140 V300 M496 220 H704" stroke="#8a5a2b" stroke-width="7"/></g>${sun(660, 178)}<path opacity="${f(lit * .55)}" d="M496 300 L704 300 L744 420 L560 420Z" fill="#fde68a"/>`;
        L = half(0, L, '바람이 안 통하는 벽', true); R = half(400, R, '햇볕 드는 마른 벽'); msg = '축축하고 그늘진 벽에 곰팡이!';
      } else {
        const corn = (x, y) => `<g transform="translate(${x} ${y}) rotate(-18)" ${RJ}><ellipse rx="106" ry="44" fill="#facc15" stroke="#b7791f" stroke-width="5"/>${Array.from({ length: 36 }, (_, i) => `<ellipse cx="${-84 + (i % 12) * 15}" cy="${-22 + Math.floor(i / 12) * 22}" rx="6.5" ry="9" fill="#fde047" stroke="#d99a16" stroke-width="2"/>`).join('')}<path d="M-102 -8 C-150 -50 -170 -20 -184 -40 C-168 10 -150 40 -98 18 C-112 8 -116 0 -102 -8Z" fill="#86b84a" stroke="#4f7f2a" stroke-width="4"/></g>`;
        L = `<rect x="30" y="360" width="340" height="30" rx="8" fill="#a9754a"/><path d="M60 390 v90 M340 390 v90" stroke="#8a5a2b" stroke-width="18"/>${corn(206, 320)}${patch(186, 318, 34, s)}${patch(252, 300, 24, seg(p, .35, .75))}${sun(330, 140)}${zoomDot(120, 180, p, molds())}`;
        R = `<g ${RJ}><rect x="452" y="96" width="296" height="366" rx="18" fill="#e2e8f0" stroke="#64748b" stroke-width="7"/><rect x="478" y="128" width="244" height="300" rx="10" fill="#f0f9ff" stroke="#93c5fd" stroke-width="5"/><path d="M478 366 H722" stroke="#93c5fd" stroke-width="8"/></g>${corn(618, 320)}${[[510, 180], [690, 170], [520, 270], [696, 264]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -18 V18 M-16 -9 L16 9 M-16 9 L16 -9" stroke="#60a5fa" stroke-width="5" ${RJ}/>`).join('')}`;
        L = half(0, L, '따뜻한 탁자 위', true); R = half(400, R, '차가운 냉동실'); msg = '따뜻한 곳의 옥수수에 곰팡이!';
      }
      return svg(`${L}${R}<path d="M400 0 V500" stroke="#fff" stroke-width="8"/>${p >= 1 ? chip(400, 488, msg, 34, '#047857') : ''}`, '버섯과 곰팡이가 사는 곳 견주어 보기');
    }
    const WP = ['버섯 결이 잘 갈라져서', '식물처럼 자라니까', '단단해 보여서', G];
    const SEE = [
      { k: 'mush', btn: '🍄 표고버섯', q: '표고버섯에서 떼어 낸 것을 <em>현미경</em>으로 크게 보면?', picks: [['H', '실 같은 것이 엉켜 있어요'], ['B', '벽돌 같은 네모가 쌓여 있어요'], ['L', '작은 잎이 달려 있어요']], whys: WP, go: '🔬 현미경으로 보기', ans: ['H'], ms: 4600, play: p => scope('mush', p), result: { name: '표고버섯', what: '가늘고 긴 실 같은 것이 엉켜 있어요', note: '갓 안쪽에는 주름도 있어요' } },
      { k: 'mold', btn: '🍞 빵의 곰팡이', q: '빵에 핀 것을 <em>현미경</em>으로 크게 보면?', picks: [['D', '먼지 알갱이만 흩어져 있어요'], ['H', '가는 실과 둥근 알갱이가 있어요'], ['W', '작은 벌레가 기어 다녀요']], whys: ['솜털처럼 보여서', '점처럼 보여서', '음식에 생겨서', G], go: '🔬 현미경으로 보기', ans: ['H'], ms: 4600, play: p => scope('mold', p), result: { name: '빵의 곰팡이', what: '가는 실과 작고 둥근 알갱이가 있어요', note: '맨눈에는 솜털·점처럼 보여요' } },
    ];
    const WW = ['물기가 있어야 할 것 같아서', '햇볕이 있어야 할 것 같아서', '집에서 본 적이 있어서', G];
    const WHERE = [
      { k: 'forest', btn: '🌲 숲에서', q: '숲에서 <em>버섯</em>을 찾으려면 어디를 볼까?', picks: [['W', '그늘지고 축축한 쓰러진 나무'], ['D', '햇볕에 바짝 마른 바위']], whys: WW, go: '🔎 찾아보기', ans: ['W'], ms: 3600, play: p => place('forest', p), result: { name: '숲', what: '축축한 나무에서 버섯을 찾았어요', note: '죽은 나무에서도 자라요' } },
      { k: 'home', btn: '🏠 집에서', q: '<em>곰팡이</em>가 더 잘 생기는 벽은?', picks: [['D', '햇볕이 잘 드는 마른 벽'], ['W', '바람이 안 통해 축축한 벽']], whys: WW, go: '🔎 지켜보기', ans: ['W'], ms: 3800, play: p => place('home', p), result: { name: '집 벽', what: '축축하고 그늘진 벽에 곰팡이가 생겼어요', note: '바람이 통하면 덜 생겨요' } },
      { k: 'food', btn: '🌽 음식에서', q: '삶은 옥수수를 며칠 두면 <em>곰팡이</em>가 먼저 생기는 쪽은?', picks: [['W', '따뜻한 탁자 위'], ['C', '차가운 냉동실 안']], whys: WW, go: '⏳ 며칠 기다리기', ans: ['W'], ms: 3800, play: p => place('food', p), result: { name: '삶은 옥수수', what: '따뜻한 곳에서 곰팡이가 생겼어요', note: '음식에서도 자라요' } },
    ];
    const card = i => i === 0 ? svg(`${sky()}${shiitake(140, 372, 1.35)}${lens(400, 240, 130, shiitakeThreads())}${bread(660, 290, .9)}${chip(400, 446, '균사로 이루어진 균류', 40, '#047857')}`, '버섯과 곰팡이의 균사')
      : i === 1 ? svg(`${sky()}<path d="M0 420 H800 V500 H0Z" fill="#a9c98b"/>${tree(160, 420, 3)}${shiitake(420, 424, 1.5)}${rabbit(652, 424)}${chip(160, 476, '식물', 38)}${chip(420, 476, '균류', 38, '#b91c1c')}${chip(650, 476, '동물', 38)}`, '식물, 균류, 동물')
      : i === 2 ? place('home', 1) : place('forest', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “버섯은 땅이나 나무에서 자라니까 <em>식물</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['버섯을 크게 보면 무엇으로 이루어져 있었나요?'], why: '맞아요! 버섯은 균사로 이루어진 <em>균류</em>예요. 식물과는 다른 생물이에요.', art: s => s ? card(1) : talk('“버섯은', '식물이야.”') },
      { q: '친구가 말해요. “빵의 곰팡이는 <em>살아 있지 않은 얼룩</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['현미경으로 본 모습을 떠올려요.'], why: '맞아요! 곰팡이는 균사로 자라는 <em>살아 있는 생물</em>이에요.', art: s => s ? scope('mold', 1) : talk('“곰팡이는 그냥', '얼룩이야.”') },
    ];
    const Q_PRAC = [
      { q: '버섯과 곰팡이를 이루는 <em>가늘고 긴 실</em> 같은 것은?', opts: ['균사', '뿌리', '털실'], ans: '균사', hints: ['정리 카드 1번을 떠올려요.'], why: '맞아요! <em>균사</em>예요.', art: s => s ? card(0) : note(['가늘고 긴', '실 같은 것']) },
      { q: '버섯, 곰팡이처럼 균사로 이루어진 생물은?', opts: ['식물', '균류', '동물'], ans: '균류', hints: ['균사의 “균”이 들어가요.'], why: '맞아요! <em>균류</em>라고 해요.', art: s => s ? card(0) : note(['버섯 · 곰팡이']) },
      { q: '곰팡이가 <em>가장 잘 자라는</em> 곳은?', opts: ['따뜻하고 축축하며 그늘진 곳', '춥고 메마른 곳', '뜨거운 햇볕이 내리쬐는 마른 곳'], ans: '따뜻하고 축축하며 그늘진 곳', hints: ['벽과 옥수수 조사를 떠올려요.'], why: '맞아요! <em>따뜻하고 축축하며 그늘진 곳</em>이에요.', art: s => s ? place('home', 1) : note(['곰팡이는', '어디에서 잘 자랄까?']) },
    ];
    window.SROOM.add({
      id: 's4141', labStep: 2, reviewLabel: '🔍 현미경 관찰 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 며칠 둔 빵에 <em>솜털 같은 것</em>이 생겼어요. 이건 대체 뭘까?`, sub: '현미경으로 크게 들여다봐요!' }),
        S_.first({ art: hookArt, q: '빵에 생긴 것은 <em>무엇</em>일까요?', opts: FIRST }),
        S_.trials({ key: 'see', head: '<em>실체 현미경</em>으로 버섯과 곰팡이를 관찰해요.', art: k => scope(k || 'mush', 0), thumb: k => thumbOf(scope(k, 1)), cases: SEE, after: conclude('버섯도 곰팡이도 가늘고 긴 실 같은 것으로 이루어져 있어요.') }),
        S_.trials({ key: 'where', cols: 'c3', head: '버섯과 곰팡이는 <em>어디에서</em> 살까요? 조사해 봐요.', art: k => k ? place(k, 0) : hookArt(), thumb: k => thumbOf(place(k, 1)), cases: WHERE, after: conclude('버섯과 곰팡이는 주로 따뜻하고 축축하며 그늘진 곳에서 잘 자라요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['버섯과 곰팡이처럼 실처럼 가늘고 긴 <em>균사</em>로 이루어진 생물을 <em>균류</em>라고 해요.', '균류는 <em>동물도 식물도 아닌</em> 생물이에요.', '균류는 주로 <em>따뜻하고 축축하며 그늘진 곳</em>에서 잘 자라요.', '죽은 나무, 음식, 동물이나 식물의 <em>몸</em>에서도 자라요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '빵에 생긴 것이 <em>무엇인지</em> 균사와 균류로 말해 봐요.', wonders: ['곰팡이는 어디에서 날아왔을까?', '버섯은 무엇을 먹고 자랄까?', '곰팡이가 안 생기게 하려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 균류를 알아냈어요!`,
      qNames: { m0: '버섯은 식물?', m1: '살아 있을까', p0: '가는 실의 이름', p1: '균류', p2: '잘 자라는 곳' },
      preds: predsOf([['see', SEE], ['where', WHERE]]),
      talk: ['마트에서 버섯을 사면 갓 안쪽 주름을 돋보기로 함께 볼까?', '“버섯이랑 상추는 뭐가 다를까?”'],
      limits: ['곰팡이는 맨손으로 만지거나 냄새를 맡지 않아요. 곰팡이 핀 음식은 먹지 않아요.', '들이나 산에서 본 버섯은 독이 있을 수 있으니 따 먹지 않아요.', '현미경 속 그림은 특징이 잘 보이게 그린 모형이에요.'],
    });
  }

  /* =========================================================
     s4142 해캄과 짚신벌레 [4과12-01]
     ========================================================= */
  if (has('s4142')) {
    const pondBg = () => `${sky()}<path d="M0 176 C200 160 560 190 800 170 V500 H0Z" fill="#7fcbe8"/><path d="M0 456 Q400 420 800 456 V500 H0Z" fill="#9a8560"/>${[[60, 170], [96, 182], [736, 172]].map(([x, y]) => `<g ${RJ}><path d="M${x} ${y + 40} C${x - 6} ${y - 20} ${x + 4} ${y - 70} ${x} ${y - 96}" fill="none" stroke="#4f7f45" stroke-width="7"/><ellipse cx="${x}" cy="${y - 92}" rx="10" ry="30" fill="#8a5a2b"/></g>`).join('')}`;
    const tuft = (x, y, s = 1) => Array.from({ length: 11 }, (_, i) => `<path transform="translate(${x} ${y}) scale(${s})" d="M${-90 + i * 16} ${(i % 3) * 14 - 14} c30 -30 ${40 + (i % 4) * 8} 34 ${76 + (i % 3) * 16} ${(i % 2) * 18 - 8} s40 -16 ${58 - i % 4 * 6} 12" fill="none" stroke="${i % 2 ? '#3f9a45' : '#57b354'}" stroke-width="4.5" ${RJ}/>`).join('');
    const lily = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M0 0 L58 -10 C52 -30 -56 -34 -62 0 C-58 24 52 28 58 6Z" fill="#4f9d4a" stroke="#2f6b33" stroke-width="4"/></g>`;
    const fish = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-48 0 C-24 -30 30 -28 52 0 C30 28 -24 30 -48 0 L-76 -22 L-72 0 L-76 22Z" fill="#f59e42" stroke="#b45309" stroke-width="4"/><circle cx="30" cy="-6" r="5" fill="#1f2937"/><path d="M10 -16 q-10 16 0 32" fill="none" stroke="#b45309" stroke-width="3"/></g>`;
    const hookArt = () => svg(`${pondBg()}${lily(200, 180)}${lily(560, 196)}${fish(600, 340, 1.1)}${tuft(280, 300, 1.4)}${tuft(470, 390)}${chip(400, 80, '연못 속 초록 실', 40)}`, '연못에 초록색 실 같은 것이 떠 있음');
    const FIRST = ['실밥이 빠진 거예요', '작지만 살아 있는 생물이에요', '연못 식물의 뿌리예요', '아직 잘 모르겠어요'];
    function micro(k, p) {
      const t = ease(seg(p, .2, .8));
      const spec = k === 'spiro' ? '<path d="M-44 -48 q14 -8 24 0 t24 0" fill="none" stroke="#3f9a45" stroke-width="3"/>' : '<circle cx="-20" cy="-47" r="2.6" fill="#2f7f86"/>';
      const mini = p > .2 ? (k === 'spiro' ? `<svg x="-78" y="-348" width="168" height="108" viewBox="-200 -128 400 256">${spiro(0, 70)}</svg>` : `<svg x="-78" y="-348" width="168" height="108" viewBox="-200 -128 400 256">${paramecium(0)}</svg>`) : '';
      const eye = k === 'spiro' ? slide(565, 250, `<g>${[0, 1, 2].map(i => `<path d="M${-6 + i * 3} ${-14 + i * 12} q14 -10 26 0 t24 2" fill="none" stroke="#3f9a45" stroke-width="3"/>`).join('')}</g>`) : slide(565, 250, '<circle cx="12" cy="-6" r="3.4" fill="#2f7f86"/><circle cx="34" cy="10" r="3" fill="#2f7f86"/>');
      const view = k === 'spiro' ? `${spiro(-118, 62, -240, 240, 20)}${spiro(10, 78, -240, 240, 66)}${spiro(130, 56, -240, 240, 40)}` : `<g transform="rotate(-18) scale(1.18)">${paramecium(0)}</g>`;
      return svg(`${sky()}<path d="M0 446 H800" stroke="#cbd5e1" stroke-width="6"/>${digital(170, 446, 1.05, mini)}${p < .2 ? `${eye}${chip(565, 130, '맨눈으로 본 영구표본', 36)}` : lens(560, 250, lerp(60, 196, t), view)}${p >= 1 ? chip(742, 462, k === 'spiro' ? '150배' : '100배', 34, '#047857') : ''}${chip(170, 484, '디지털 현미경', 32)}`, `${k === 'spiro' ? '해캄' : '짚신벌레'} 영구표본을 디지털 현미경으로 관찰`);
    }
    // 살아 있는 것: 움직일까?
    function move(k, p) {
      const marks = [[-130, -90], [120, -60], [-60, 110], [90, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#8fa9a0" opacity=".7"/>`).join('');
      let inner;
      if (k === 'spiro') inner = `${marks}${spiro(Math.sin(p * 6.283) * 3, 58, -240, 240, 36)}`;
      else {
        const path = u => [-120 + 230 * u, 70 * Math.sin(u * Math.PI * 2) - 10 * u];
        const [x, y] = path(p), [x2, y2] = path(Math.min(1, p + .02)), [x1, y1] = path(Math.max(0, p - .02));
        const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
        const trail = p > .05 ? `<path d="M${Array.from({ length: 21 }, (_, i) => path(p * i / 20).map(f).join(' ')).join(' L')}" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="3 14" ${RJ}/>` : '';
        inner = `${marks}${trail}<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(.46)">${paramecium(p, false)}</g>`;
      }
      return svg(`${sky()}${lens(400, 232, 196, inner, '#e6f6f8')}${p >= 1 ? chip(400, 478, k === 'spiro' ? '제자리에 있어요' : '털을 움직여 헤엄쳐 다녀요', 36, '#047857') : chip(130, 70, k === 'spiro' ? '살아 있는 해캄' : '살아 있는 짚신벌레', 30)}`, `살아 있는 ${k === 'spiro' ? '해캄' : '짚신벌레'} 지켜보기`);
    }
    const SHAPE = ['눈으로 본 모습 때문에', '이름을 보고', '물에 사니까', G];
    const LOOK = [
      { k: 'spiro', btn: '🟢 해캄', q: '초록 실 <em>해캄</em>을 현미경으로 크게 보면?', picks: [['P', '뿌리·줄기·잎이 나뉘어 있어요'], ['T', '마디가 있는 가는 실 모양이에요'], ['B', '털 달린 다리가 있어요']], whys: SHAPE, go: '🔬 현미경으로 보기', ans: ['T'], ms: 4600, play: p => micro('spiro', p), result: { name: '해캄', what: '마디가 있는 가는 실 모양이에요', note: '뿌리·줄기·잎이 없어요' } },
      { k: 'para', btn: '🔵 짚신벌레', q: '점처럼 작은 <em>짚신벌레</em>를 크게 보면?', picks: [['L', '다리가 여섯 개 있어요'], ['S', '실처럼 아주 길어요'], ['O', '길쭉하고 끝이 둥글어요']], whys: SHAPE, go: '🔬 현미경으로 보기', ans: ['O'], ms: 4600, play: p => micro('para', p), result: { name: '짚신벌레', what: '길쭉하고 끝이 둥글며 털이 많아요', note: '표본의 색은 물들인 것' } },
    ];
    const YN = [['Y', '스스로 헤엄쳐 다녀요'], ['N', '스스로 움직이지 못해요']];
    const MOVE = [
      { k: 'spiro', btn: '🟢 해캄', q: '살아 있는 <em>해캄</em>은 스스로 움직일까?', picks: YN, whys: ['살아 있으니까', '식물처럼 생겨서', '다리가 없어서', G], go: '👀 지켜보기', ans: ['N'], ms: 3600, play: p => move('spiro', p), result: { name: '해캄', what: '스스로 움직이지 못해요', note: '물결에는 흔들려요' } },
      { k: 'para', btn: '🔵 짚신벌레', q: '살아 있는 <em>짚신벌레</em>는 스스로 움직일까?', picks: YN, whys: ['살아 있으니까', '털이 많아서', '다리가 없어서', G], go: '👀 지켜보기', ans: ['Y'], ms: 6000, play: p => move('para', p), result: { name: '짚신벌레', what: '스스로 헤엄쳐 다녀요', note: '바깥쪽의 털을 움직여요' } },
    ];
    // 여러 가지 원생생물
    const others = () => {
      const crescent = `<path d="M-140 40 C-90 -90 90 -90 140 40 C90 -20 -90 -20 -140 40Z" fill="#86d16a" stroke="#2f7d32" stroke-width="7" ${RJ}/><path d="M0 -58 V-6" stroke="#eafbe0" stroke-width="7"/>${[-84, -48, 48, 84].map(x => `<circle cx="${x}" cy="${f(-30 + Math.abs(x) * .14)}" r="9" fill="#2f7d32"/>`).join('')}`;
      const bell = `<path d="M-6 30 C20 80 -30 100 6 180" fill="none" stroke="#7d9992" stroke-width="9" ${RJ}/><path d="M-90 -80 C-80 10 -40 40 -4 40 C32 40 74 10 84 -80 C40 -58 -46 -58 -90 -80Z" fill="#dbe9e5" stroke="#5f8279" stroke-width="7" ${RJ}/><ellipse cx="-3" cy="-78" rx="88" ry="18" fill="#eef7f5" stroke="#5f8279" stroke-width="5"/>${Array.from({ length: 15 }, (_, i) => `<path d="M${-86 + i * 12} ${f(-92 - Math.sin(i / 14 * Math.PI) * 6)} l${(i - 7) * 2} -24" stroke="#5f8279" stroke-width="4" ${RJ}/>`).join('')}<circle cx="20" cy="-20" r="18" fill="#8fb3aa"/>`;
      return svg(`${sky()}${lens(145, 228, 122, '<g transform="rotate(-20) scale(1.15)">' + paramecium(0) + '</g>')}${lens(400, 228, 122, '<g transform="translate(0 20)">' + crescent + '</g>')}${lens(655, 228, 122, '<g transform="translate(0 -10)">' + bell + '</g>')}${chip(145, 410, '짚신벌레', 36)}${chip(400, 410, '반달말', 36)}${chip(655, 410, '종벌레', 36)}`, '여러 가지 원생생물');
    };
    const card = i => i === 0 ? others()
      : i === 1 ? svg(`${sky()}${lens(210, 220, 150, spiro(-60, 56, -240, 240, 30) + spiro(60, 66, -240, 240, 80))}${lens(590, 220, 150, '<g transform="rotate(-15)">' + paramecium(0) + '</g>')}${chip(210, 444, '해캄', 40)}${chip(590, 444, '짚신벌레', 40)}`, '해캄과 짚신벌레')
      : i === 2 ? svg(`${sky()}${lens(210, 220, 150, spiro(0, 66, -240, 240, 36))}${lens(590, 220, 150, '<path d="M-150 90 C-90 130 -40 30 20 30" fill="none" stroke="#64748b" stroke-width="5" stroke-dasharray="3 14" ' + RJ + '/><g transform="translate(40 -10) rotate(-20) scale(.75)">' + paramecium(.3, false) + '</g>', '#e6f6f8')}${chip(210, 444, '못 움직여요', 40)}${chip(590, 444, '움직여요', 40)}`, '해캄은 못 움직이고 짚신벌레는 움직임')
      : svg(`${pondBg()}${lily(220, 184)}${tuft(300, 310, 1.3)}${fish(590, 350)}${chip(400, 76, '논·연못(고인 물), 도랑·하천(흐르는 물)', 34)}`, '원생생물이 사는 연못');
    const Q_MYTH = [
      { q: '친구가 말해요. “해캄은 초록색이니까 <em>식물</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['해캄에게 뿌리, 줄기, 잎이 있었나요?'], why: '맞아요! 해캄은 뿌리·줄기·잎이 없는 <em>원생생물</em>이에요.', art: s => s ? card(1) : talk('“초록색이니까', '해캄은 식물이야.”') },
      { q: '친구가 말해요. “짚신벌레는 이름에 벌레가 있으니 <em>곤충</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['곤충처럼 머리·가슴·배와 다리 여섯 개가 있었나요?'], why: '맞아요! 짚신벌레는 생김새가 단순한 <em>원생생물</em>이에요. 곤충이 아니에요.', art: s => s ? micro('para', 1) : talk('“짚신벌레는', '곤충이야.”') },
    ];
    const Q_PRAC = [
      { q: '동물·식물·균류 어디에도 속하지 않고 생김새가 <em>단순한</em> 해캄, 짚신벌레 같은 생물은?', opts: ['원생생물', '곤충', '식물'], ans: '원생생물', hints: ['정리 카드 1번을 떠올려요.'], why: '맞아요! <em>원생생물</em>이에요.', art: s => s ? others() : note(['해캄 · 짚신벌레']) },
      { q: '해캄과 짚신벌레를 <em>찾으러</em> 가기 좋은 곳은?', opts: ['연못이나 논', '마른 운동장 흙', '냉장고 안'], ans: '연못이나 논', hints: ['물이 있는 곳이에요.'], why: '맞아요! 주로 <em>고인 물이나 흐르는 물</em>에서 살아요.', art: s => s ? card(3) : note(['어디에서', '찾을 수 있을까?']) },
      { q: '<em>스스로 움직이는</em> 것은?', opts: ['짚신벌레', '해캄'], ans: '짚신벌레', keepOrder: true, cls: 'c2', hints: ['털이 많았던 생물이에요.'], why: '맞아요! <em>짚신벌레</em>는 털을 움직여 헤엄쳐요.', art: s => s ? card(2) : note(['해캄 · 짚신벌레']) },
    ];
    window.SROOM.add({
      id: 's4142', labStep: 2, reviewLabel: '🔍 현미경 관찰 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 연못에 <em>초록 실</em> 같은 것이 떠 있어요. 물속에는 붕어 말고 또 누가 살까?`, sub: '현미경으로 작은 생물을 만나요!' }),
        S_.first({ art: hookArt, q: '연못의 초록 실은 <em>무엇</em>일까요?', opts: FIRST }),
        S_.trials({ key: 'look', head: '<em>디지털 현미경</em>으로 영구표본을 관찰해요.', art: k => micro(k || 'spiro', 0), thumb: k => thumbOf(micro(k, 1)), cases: LOOK, after: conclude('해캄과 짚신벌레는 동물이나 식물보다 생김새가 단순해요.') }),
        S_.trials({ key: 'move', head: '살아 있는 모습을 지켜봐요. <em>움직일까요?</em>', art: k => move(k || 'spiro', 0), thumb: k => thumbOf(move(k, 1)), cases: MOVE, after: conclude('원생생물에는 해캄처럼 못 움직이는 것도, 짚신벌레처럼 움직이는 것도 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['해캄, 짚신벌레, 반달말, 종벌레 같은 생물을 <em>원생생물</em>이라고 해요.', '원생생물은 <em>동물·식물·균류 어디에도 속하지 않고</em>, 생김새가 단순해요.', '해캄은 움직이지 못하고, 짚신벌레는 <em>움직일 수</em> 있어요.', '주로 <em>논·연못</em>처럼 물이 고인 곳, <em>도랑·하천</em>처럼 물이 흐르는 곳에서 살아요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '연못의 초록 실이 <em>식물과 다른 까닭</em>을 말해 봐요.', wonders: ['바다에도 원생생물이 살까?', '짚신벌레는 무엇을 먹을까?', '해캄은 어떻게 늘어날까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물속의 원생생물을 만났어요!`,
      qNames: { m0: '해캄은 식물?', m1: '짚신벌레는 곤충?', p0: '원생생물', p1: '사는 곳', p2: '움직이는 것' },
      preds: predsOf([['look', LOOK], ['move', MOVE]]),
      talk: ['연못에 가면 초록 실이나 거품 같은 것이 있는지 함께 찾아볼까?', '“눈에 안 보여도 물속에 생물이 있다는 걸 어떻게 알았어?”'],
      limits: ['영구표본은 잘 보이게 물들인 것이라 살아 있을 때의 색과 달라요.', '현미경 속 그림은 특징이 잘 보이게 그린 모형이고, 배율이 서로 달라요.', '연못가에서는 꼭 어른과 함께하고 물은 마시지 않아요.'],
    });
  }

  /* =========================================================
     s4143 세균 [4과12-01]
     ========================================================= */
  if (has('s4143')) {
    const brush = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})" ${RJ}><path d="M-10 -8 H230 Q246 -8 246 8 Q246 24 230 24 H30 L-10 14Z" fill="#38bdf8" stroke="#0369a1" stroke-width="5"/><rect x="-100" y="-12" width="96" height="30" rx="12" fill="#38bdf8" stroke="#0369a1" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-92 + i * 10} 18 v30" stroke="#f8fafc" stroke-width="7"/><path d="M${-92 + i * 10} 18 v30" stroke="#94a3b8" stroke-width="2"/>`).join('')}</g>`;
    const hookArt = () => svg(`${sky()}${toothShape(260, 250, 1.9)}${brush(470, 150, 14)}${[[180, 120], [386, 168], [152, 300]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6Z" fill="#fde047"/>`).join('')}${chip(560, 400, '치카치카', 44)}`, '칫솔로 이를 닦음');
    const FIRST = ['눈에 안 보이는 생물이 살아서', '이가 저절로 닳아서', '음식 색이 남아서', '아직 잘 모르겠어요'];
    const OBJ = {
      phone: () => `<g transform="translate(180 250) rotate(-8)" ${RJ}><rect x="-80" y="-150" width="160" height="300" rx="26" fill="#334155" stroke="#0f172a" stroke-width="6"/><rect x="-66" y="-128" width="132" height="250" rx="10" fill="#bfdbfe"/><circle cx="0" cy="136" r="8" fill="#94a3b8"/><path d="M-50 -96 l70 -16 M-52 -70 l40 -10" stroke="#fff" stroke-width="10"/></g>`,
      yogurt: () => `<g transform="translate(180 260)" ${RJ}><path d="M-92 -100 H92 L70 130 Q0 146 -70 130Z" fill="#fff" stroke="#64748b" stroke-width="7"/><ellipse cx="0" cy="-100" rx="92" ry="24" fill="#fdf6ec" stroke="#64748b" stroke-width="7"/><path d="M-82 -10 H82 L75 60 H-75Z" fill="#f9a8d4"/><path d="M28 -106 C40 -150 70 -186 104 -196" fill="none" stroke="#94a3b8" stroke-width="14"/></g>`,
      stomach: () => `<g transform="translate(180 250)" ${RJ}><path d="M-14 -170 C-12 -120 -8 -96 -22 -82 C-96 -84 -126 -16 -104 50 C-84 112 -4 138 56 106 C94 86 100 62 132 64 L138 24 C96 16 86 44 56 46 C22 46 30 -10 46 -52 C56 -86 40 -96 22 -92 C14 -108 16 -136 16 -170Z" fill="#f9b4a8" stroke="#b45f55" stroke-width="7"/><path d="M-72 -20 c20 -16 40 14 62 -4 M-78 36 c26 -14 44 18 72 4 M-42 82 c20 -10 36 8 56 0" fill="none" stroke="#d9837a" stroke-width="7"/></g>`,
    };
    const BUG = { phone: cocci(), yogurt: bacilli(), stomach: spirals() };
    const BNAME = { phone: '휴대전화 겉', yogurt: '요구르트 속', stomach: '사람의 위 속' };
    const SHAPE = { phone: '공 모양', yogurt: '막대 모양', stomach: '나선 모양' };
    function find(k, p) {
      const t = ease(seg(p, .2, .8));
      const zoom = p > .12 ? `<path d="M230 225 L${f(lerp(240, 390, t))} ${f(lerp(215, 130, t))} M230 275 L${f(lerp(240, 390, t))} ${f(lerp(285, 370, t))}" stroke="#94a3b8" stroke-width="4" stroke-dasharray="10 8" fill="none" ${RJ}/><circle cx="220" cy="250" r="22" fill="none" stroke="#b91c1c" stroke-width="6"/>` : '';
      return svg(`${sky()}${OBJ[k]()}${zoom}${p > .2 ? lens(565, 250, lerp(40, 196, t), BUG[k]) : chip(565, 264, '아주 크게 보면?', 36)}${chip(180, 58, BNAME[k], 34)}${p >= 1 ? chip(565, 484, `${SHAPE[k]} 세균 (수천 배 이상)`, 32, '#047857') : ''}`, `${BNAME[k]}을 아주 크게 확대해 보기`);
    }
    function size(p) {
      const t = ease(seg(p, .15, .6)), u = ease(seg(p, .6, .95));
      const inner = `<g transform="translate(-20 -20) rotate(-14) scale(${f(1.05)})" opacity="${f(t)}">${paramecium(0)}</g><g opacity="${f(t)}">${[[96, 92], [104, 98], [90, 103], [112, 90]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="4" height="1.8" rx=".9" fill="#9d174d" transform="rotate(${i * 50} ${x + 2} ${y + 1})"/>`).join('')}</g>`;
      const zoomed = u > 0 ? `<g opacity="${f(u)}"><path d="M${f(285 + 101 * .98)} ${f(250 + 98 * .98 - 12)} L548 196 M${f(285 + 101 * .98)} ${f(250 + 98 * .98 + 12)} L566 400" stroke="#b91c1c" stroke-width="4" stroke-dasharray="10 8" fill="none"/><circle cx="384" cy="346" r="20" fill="none" stroke="#b91c1c" stroke-width="5"/>${lens(645, 298, 118, '<g transform="scale(1.3)">' + bacilli() + '</g>')}</g>` : '';
      return svg(`${sky()}${lens(285, 250, 196, p > .15 ? inner : '')}${p <= .15 ? chip(285, 262, '?', 90, '#94a3b8') : ''}${zoomed}${chip(285, 34, '같은 배율', 32)}${u > 0 ? chip(645, 156, '점을 더 크게', 32, '#b91c1c') : ''}${p >= 1 ? chip(400, 488, '빨간 동그라미 속 점이 세균이에요', 34, '#047857') : ''}`, '짚신벌레와 세균의 크기를 같은 배율로 견주기');
    }
    const WHY = ['깨끗해 보여서', '손이 많이 닿아서', '어디에나 있을 것 같아서', G];
    const HAVE = [['Y', '세균이 있어요'], ['N', '세균이 없어요']];
    const FIND = [
      { k: 'phone', btn: '📱 휴대전화', q: '반짝이는 <em>휴대전화</em> 겉에도 세균이 있을까?', picks: HAVE, whys: WHY, go: '🔬 아주 크게 보기', ans: ['Y'], ms: 4200, play: p => find('phone', p), result: { name: '휴대전화', what: '공 모양 세균이 여럿 모여 있어요', note: '손이 닿는 물건에도 살아요' } },
      { k: 'yogurt', btn: '🥛 요구르트', q: '맛있는 <em>요구르트</em> 속에도 세균이 있을까?', picks: HAVE, whys: ['먹는 것이라서', '음식을 만들 때 넣을 것 같아서', '어디에나 있을 것 같아서', G], go: '🔬 아주 크게 보기', ans: ['Y'], ms: 4200, play: p => find('yogurt', p), result: { name: '요구르트', what: '막대 모양 세균이 있어요', note: '음식 속에도 살아요' } },
      { k: 'stomach', btn: '🫃 위 속', q: '음식을 녹이는 <em>위 속</em>에도 세균이 살 수 있을까?', picks: HAVE, whys: ['위 속은 살기 힘들 것 같아서', '음식과 함께 들어가서', '어디에나 있을 것 같아서', G], go: '🔬 아주 크게 보기', ans: ['Y'], ms: 4200, play: p => find('stomach', p), result: { name: '위 속', what: '나선 모양 세균이 살기도 해요', note: '동물의 몸에도 살아요' } },
    ];
    const SIZE = [
      { k: 'size', btn: '📏 크기 견주기', q: '짚신벌레와 세균을 <em>같은 배율</em>로 나란히 보면?', picks: [['E', '둘의 크기가 비슷해요'], ['B', '세균이 더 커요'], ['S', '세균이 훨씬 작아요']], whys: ['둘 다 작은 생물이라서', '병을 일으키니 클 것 같아서', '맨눈에 아예 안 보여서', G], go: '🔬 나란히 보기', ans: ['S'], ms: 5200, play: size, result: { name: '크기', what: '세균이 훨씬 작아요', note: '짚신벌레 옆의 작은 점' } },
    ];
    const card = i => i === 0 ? size(1)
      : i === 1 ? svg(`${sky()}${lens(145, 228, 122, '<g transform="scale(1.3)">' + bacilli() + '</g>')}${lens(400, 228, 122, '<g transform="rotate(-15) scale(1.1)">' + paramecium(0) + '</g>')}${lens(655, 228, 122, shiitakeThreads())}${chip(145, 410, '세균', 36, '#b91c1c')}${chip(400, 410, '원생생물', 36)}${chip(655, 410, '균류', 36)}`, '세균, 원생생물, 균류의 생김새')
      : i === 2 ? svg(`${sky()}${lens(145, 228, 122, cocci())}${lens(400, 228, 122, bacilli())}${lens(655, 228, 122, spirals())}${chip(145, 410, '공 모양', 36)}${chip(400, 410, '막대 모양', 36)}${chip(655, 410, '나선 모양', 36)}`, '공 모양, 막대 모양, 나선 모양 세균')
      : svg(`${sky()}<path d="M0 390 H800 V500 H0Z" fill="#b08a5a"/><path d="M0 390 H800" stroke="#4f7f45" stroke-width="12"/><path d="M0 436 C200 412 300 470 520 440 S720 420 800 440 V500 H0Z" fill="#62b7ee"/>${cloudShape(170, 92, 1)}${tree(110, 390, 2.3)}${toothShape(330, 300, .85)}<g transform="translate(560 290) scale(.62) translate(-180 -250)">${OBJ.phone()}</g>${[[60, 180], [260, 150], [430, 210], [640, 120], [720, 300], [200, 440], [520, 470], [390, 90], [470, 330], [130, 300], [330, 300]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 37})"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="#ec4899" stroke="#9d174d" stroke-width="3"/></g>`).join('')}${chip(400, 52, '물·땅·공기·몸·물건, 어디에나', 36)}`, '세균은 어디에나 있음(크게 그린 모형)');
    const Q_MYTH = [
      { q: '친구가 말해요. “눈에 안 보이니까 이 책상에는 세균이 <em>하나도 없어</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['휴대전화 겉을 크게 봤을 때를 떠올려요.'], why: '맞아요! 세균은 너무 <em>작아서 안 보일</em> 뿐, 우리 주변 어디에나 있어요.', art: s => s ? find('phone', 1) : talk('“안 보이니까', '세균이 없어.”') },
      { q: '친구가 말해요. “세균은 모두 <em>공 모양</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['요구르트와 위 속의 세균은 어떻게 생겼었나요?'], why: '맞아요! <em>공, 막대, 나선</em> 모양 등이 있어요.', art: s => s ? card(2) : talk('“세균은 다', '동그래.”') },
    ];
    const Q_PRAC = [
      { q: '세균에 대해 <em>바른</em> 설명은?', opts: ['크기가 매우 작고 생김새가 단순해요', '뿌리·줄기·잎이 있어요', '돋보기 없이도 잘 보여요'], ans: '크기가 매우 작고 생김새가 단순해요', hints: ['크기 견주기를 떠올려요.'], why: '맞아요! 균류나 원생생물보다 <em>더 단순</em>하고 작아요.', art: s => s ? size(1) : note(['세균은', '어떤 생물일까?']) },
      { q: '주사를 맞기 전에 <em>소독솜</em>으로 피부를 닦는 까닭은?', opts: ['피부의 세균이 몸속에 들어가지 않게', '피부를 예쁘게 하려고', '주삿바늘을 잘 보이게 하려고'], ans: '피부의 세균이 몸속에 들어가지 않게', hints: ['피부에도 세균이 있어요.'], why: '맞아요! 바늘과 함께 <em>세균이 들어가지 않게</em> 닦아요.', art: () => note(['주사 전에는', '소독솜으로 쓱쓱']) },
    ];
    window.SROOM.add({
      id: 's4143', labStep: 2, reviewLabel: '🔍 세균 관찰 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 음식을 먹고 나면 왜 <em>이를 닦아야</em> 할까?`, sub: '눈에 안 보이는 것을 아주 크게 봐요!' }),
        S_.first({ art: hookArt, q: '이를 깨끗이 닦아야 하는 <em>까닭</em>은?', opts: FIRST }),
        S_.trials({ key: 'find', cols: 'c3', head: '<em>세균</em>은 어디에 있을까요? 아주 크게 확대해 봐요.', art: k => k ? find(k, 0) : hookArt(), thumb: k => thumbOf(find(k, 1)), cases: FIND, after: conclude('세균은 물건, 음식, 동물의 몸 등 우리 주변 곳곳에 있어요.') }),
        S_.trials({ key: 'size', head: '세균은 <em>얼마나</em> 작을까요?', art: () => size(0), thumb: () => thumbOf(size(1)), cases: SIZE, after: conclude('세균은 크기가 매우 작아서 아주 높은 배율로 확대해야 보여요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>세균</em>은 크기가 매우 작아 맨눈에 보이지 않아요.', '균류나 원생생물보다 생김새가 <em>단순</em>해요.', '<em>공 모양, 막대 모양, 나선 모양</em>이 있고, 하나씩 있거나 여럿이 모여 있어요.', '<em>물·땅·공기, 동물이나 식물의 몸, 물건</em> 등 어디에나 살아요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>이를 닦아야 하는 까닭</em>을 세균으로 말해 봐요.', wonders: ['내 몸에는 세균이 얼마나 있을까?', '손을 씻으면 세균이 어떻게 될까?', '착한 세균도 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 눈에 안 보이는 세균을 알아냈어요!`,
      qNames: { m0: '안 보이면 없을까', m1: '모두 공 모양?', p0: '세균의 특징', p1: '소독하는 까닭' },
      preds: predsOf([['find', FIND], ['size', SIZE]]),
      talk: ['손 씻기 전에 “지금 손에는 뭐가 있을까?” 하고 물어볼까?', '“안 보이는데 있다는 건 어떻게 알 수 있었어?”'],
      limits: ['세균 그림의 색은 알아보기 쉽게 입힌 것이고, 화면마다 확대한 정도가 달라요.', '모든 세균이 병을 일으키는 것은 아니에요.'],
    });
  }

  /* =========================================================
     s4144 다양한 생물이 우리 생활에 미치는 영향 [4과12-02]
     ========================================================= */
  if (has('s4144')) {
    const table = (y = 392) => `<rect y="${y}" width="800" height="${500 - y}" fill="#c99b6a"/><path d="M0 ${y} H800" stroke="#8a5a2b" stroke-width="7"/>`;
    const cheese = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-110 10 L70 -60 L110 -20 V50 L-110 60Z" fill="#fdf0b8" stroke="#c79a2b" stroke-width="6"/><path d="M-110 10 L110 -20" fill="none" stroke="#c79a2b" stroke-width="5"/>${[[-60, 34, 9], [-20, 28, 6], [24, 26, 11], [66, 14, 7], [46, -18, 6], [-30, -2, 5], [84, 36, 5]].map(([x, y, r]) => `<path d="M${x - r} ${y} q${r} ${-r * 1.4} ${r * 2} -2 q-2 ${r * 1.3} ${-r} ${r} q${-r} 2 ${-r} ${-r + 2}Z" fill="#5f8f86"/>`).join('')}</g>`;
    const meju = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-60 -200 L-40 -76 M60 -200 L40 -76" stroke="#d6b35a" stroke-width="7" fill="none"/><path d="M-84 -74 Q-90 -86 -70 -88 L70 -90 Q92 -88 88 -70 L84 62 Q82 80 64 80 L-66 82 Q-86 80 -84 62Z" fill="#b98a4e" stroke="#7c5a2b" stroke-width="6"/><path d="M-30 -89 V81 M34 -90 V80 M-84 -4 H88" stroke="#d6b35a" stroke-width="8" fill="none"/></g>`;
    const onggi = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-56 -70 H56 C100 -40 100 50 54 84 H-54 C-100 50 -100 -40 -56 -70Z" fill="#6b4226" stroke="#3f2614" stroke-width="6"/><ellipse cx="0" cy="-74" rx="62" ry="15" fill="#8a5a36" stroke="#3f2614" stroke-width="6"/><path d="M-60 -30 q30 20 60 0 t60 0" fill="none" stroke="#a9754a" stroke-width="6"/></g>`;
      const kimchiBowl = (x, y, red, bubbles, p = 0) => { const col = (a, b) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], red))).join(',')})`;
      const leaf = (cx, cy, rot, s_) => `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s_})"><path d="M-44 22 C-54 4 -46 -10 -36 -10 C-42 -30 -18 -38 -8 -28 C-2 -46 26 -44 28 -26 C46 -32 58 -10 44 0 C54 10 46 24 34 24Z" fill="${col([190, 222, 130], [220, 62, 40])}" stroke="${col([101, 140, 60], [138, 35, 20])}" stroke-width="3.5"/><path d="M-42 20 C-16 16 4 0 18 -28 M-8 10 C0 8 16 8 34 -4 M-4 4 C-10 -6 -14 -14 -24 -18" fill="none" stroke="#fdf6d8" stroke-width="6"/>${red > .5 ? '<path d="M-20 -6 l6 3 M8 14 l7 -2 M26 -14 l5 5 M-30 12 l6 -1" stroke="#7f1d1d" stroke-width="4"/>' : ''}</g>`;
      return `<g transform="translate(${x} ${y})" ${RJ}>${leaf(-70, -62, -18, .95)}${leaf(6, -78, 6, 1.05)}${leaf(78, -60, 22, .95)}${leaf(-96, -36, -30, .9)}${leaf(-30, -44, 14, 1.05)}${leaf(44, -40, -12, 1.1)}${leaf(102, -34, 28, .85)}<path d="M-150 -26 H150 C140 56 80 84 0 84 C-80 84 -140 56 -150 -26Z" fill="#fff" stroke="#64748b" stroke-width="7"/>${bubbles ? Array.from({ length: 10 }, (_, i) => { const u = (p * 2 + i * .13) % 1; return `<circle cx="${-100 + i * 22}" cy="${f(-90 - u * 90)}" r="${f(4 + i % 3 * 2)}" fill="none" stroke="#64748b" stroke-width="3" opacity="${f(1 - u)}"/>`; }).join('') : ''}</g>`; };

    const EFF = {
      meju: {
        name: '메주', who: '곰팡이 (균류)', good: true, msg: '곰팡이 덕분에 된장·간장을!',
        art: p => { const g = ease(seg(p, .08, .55)), o = ease(seg(p, .62, .95)); return `${table()}<g transform="translate(${f(lerp(400, 232, o))} 0)">${meju(0, 270, 1.2)}${Array.from({ length: 26 }, (_, i) => `<circle cx="${f(rnd(i, 170) - 85)}" cy="${f(rnd(i + 6, 160) + 186)}" r="${f((5 + i % 4 * 2) * g)}" fill="${i % 3 ? '#f8fafc' : '#b7c9a8'}" opacity=".92"/>`).join('')}</g>${o ? `<g opacity="${f(o)}">${onggi(560, 310, 1.15)}<path d="M360 250 h72 m-22 -20 l22 20 l-22 20" fill="none" stroke="#047857" stroke-width="12" ${RJ}/></g>` : ''}`; },
      },
      rot: {
        name: '상한 빵', who: '곰팡이 (균류)', good: false, msg: '곰팡이 때문에 음식이 상해요',
        art: p => `${table()}<ellipse cx="400" cy="398" rx="210" ry="40" fill="#fff" stroke="#94a3b8" stroke-width="5"/>${bread(400, 268, 1.2, seg(p, .1, .9) * 1)}`,
      },
      kimchi: {
        name: '김치', who: '세균', good: true, msg: '세균 덕분에 김치가 맛있게 익어요',
        art: p => `${table()}${kimchiBowl(360, 312, ease(seg(p, .1, .5)) * .35 + .65, p > .25 && p < 1, p)}${p > .3 ? `<g opacity="${f(seg(p, .3, .6))}">${lens(660, 170, 100, bacilli('#22c55e', '#166534'))}</g>` : ''}`,
      },
      tooth: {
        name: '충치', who: '세균', good: false, msg: '세균 때문에 이가 썩어요',
        art: p => { const g = ease(seg(p, .2, .9)); return `${toothShape(330, 260, 1.75)}<g transform="translate(372 172) scale(${f(g)})"><path d="M-18 -8 q22 -22 40 2 q10 22 -16 26 q-32 4 -24 -28Z" fill="#6b4a2f" stroke="#3f2a18" stroke-width="5"/></g>${p > .15 ? `<g opacity="${f(seg(p, .15, .45))}">${lens(640, 200, 108, cocci())}</g>` : ''}`; },
      },
      oxygen: {
        name: '해캄', who: '원생생물', good: true, msg: '원생생물이 산소를 만들어요',
        art: p => `<path d="M0 120 Q400 104 800 122 V500 H0Z" fill="#a5dbf0"/>${sun(700, 66)}${Array.from({ length: 12 }, (_, i) => `<path d="M${170 + i * 26} 452 c${i % 2 ? 26 : -26} -60 ${i % 2 ? -20 : 20} -110 ${i % 2 ? 10 : -10} -${170 + (i % 4) * 24}" fill="none" stroke="${i % 2 ? '#3f9a45' : '#57b354'}" stroke-width="6" ${RJ}/>`).join('')}${p > .1 ? Array.from({ length: 16 }, (_, i) => { const u = (seg(p, .1, 1) * 1.6 + i * .137) % 1; return `<circle cx="${f(190 + (i * 53) % 290 + Math.sin(u * 9 + i) * 8)}" cy="${f(300 - u * 170)}" r="${f(6 + i % 3 * 3)}" fill="#fff" fill-opacity=".8" stroke="#2a8fd8" stroke-width="3"/>`; }).join('') : ''}${p > .6 ? chip(580, 200, '산소 방울', 34) : ''}`,
      },
      tide: {
        name: '적조', who: '원생생물 등', good: false, msg: '너무 많아지면 바다에 피해를 줘요',
        art: p => { const g = ease(seg(p, .12, .8)); const fishAt = (x, y, i) => `<g transform="translate(${x} ${f(y - g * 96)}) rotate(${f(g * 180)})" ${RJ}><path d="M-34 0 C-16 -22 22 -20 38 0 C22 20 -16 22 -34 0 L-54 -16 L-50 0 L-54 16Z" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>${g > .7 ? '<path d="M18 -9 l10 10 M28 -9 l-10 10" stroke="#1f2937" stroke-width="3.5"/>' : '<circle cx="22" cy="-4" r="4" fill="#1f2937"/>'}</g>`; return `<path d="M0 150 Q200 130 400 150 T800 148 V500 H0Z" fill="#7fcbe8"/><path d="M0 150 Q200 130 400 150 T800 148 V500 H0Z" fill="#d9534f" opacity="${f(g * .72)}"/>${fishAt(230, 320, 0)}${fishAt(430, 380, 1)}${fishAt(610, 300, 2)}${g > .2 ? Array.from({ length: 60 }, (_, i) => `<circle cx="${f(rnd(i, 780) + 10)}" cy="${f(rnd(i + 11, 300) + 176)}" r="${f((3 + i % 3) * g)}" fill="#991b1b"/>`).join('') : ''}`; },
      },
    };
    const eff = (k, p) => { const d = EFF[k]; return svg(`${sky()}${d.art(p)}${chip(150, 62, d.name, 40)}${p >= 1 ? chip(400, 478, d.msg, 36, d.good ? '#047857' : '#b91c1c') : ''}`, `${d.name}: ${d.who}`); };
    const hookArt = () => svg(`${sky('#fff6e6')}${table()}${cheese(240, 330, 1.25)}${meju(590, 300, .95)}${chip(240, 120, '푸른 점이 있는 치즈', 36)}${chip(590, 60, '메주', 36)}`, '푸른 점이 있는 치즈와 메주');
    const FIRST = ['우리에게 해롭기만 해요', '우리에게 이롭기만 해요', '이롭기도 하고 해롭기도 해요', '아직 잘 모르겠어요'];
    const GB = [['G', '우리에게 이로워요'], ['B', '우리에게 해로워요']];
    const mk = (k, btn, q, whys, what, note_) => ({ k, btn, q, picks: GB, whys, go: '👀 지켜보기', ans: [EFF[k].good ? 'G' : 'B'], ms: 4200, play: p => eff(k, p), result: { name: EFF[k].name, what, note: note_ } });
    const HOME = [
      mk('meju', '🟫 메주', '메주에 <em>곰팡이</em>가 피면 우리에게?', ['곰팡이는 더러우니까', '된장을 만든다고 들어서', '냄새가 나니까', G], '곰팡이를 이용해 된장·간장을 만들어요', '곰팡이 · 균류'),
      mk('rot', '🍞 빵', '빵에 <em>곰팡이</em>가 피면 우리에게?', ['먹을 수 없게 되니까', '치즈처럼 맛있어지니까', '냄새가 나니까', G], '곰팡이 때문에 음식이 상해요', '곰팡이 · 균류'),
      mk('kimchi', '🥬 김치', '김치 속에서 <em>세균</em>이 늘어나면?', ['세균은 병을 일으키니까', '김치가 익는다고 들어서', '거품이 생기니까', G], '세균 덕분에 김치가 맛있게 익어요', '세균'),
    ];
    const WORLD = [
      mk('tooth', '🦷 이', '입안의 <em>세균</em>이 음식 찌꺼기를 먹고 늘어나면?', ['이가 썩는다고 들어서', '찌꺼기를 치워 주니까', '세균은 작으니까', G], '세균 때문에 이가 썩을 수 있어요', '세균'),
      mk('oxygen', '🟢 해캄', '햇빛을 받는 <em>해캄</em>은 우리에게?', ['물이 지저분해 보여서', '거품 같은 것을 내놓아서', '초록색이라서', G], '원생생물이 산소를 만들어요', '해캄 · 원생생물'),
      mk('tide', '🌊 바다', '바다에 작은 <em>원생생물 등</em>이 아주 많아지면?', ['물고기 먹이가 늘어서', '바닷물 색이 변해서', '숨 쉬기 힘들 것 같아서', G], '바닷물이 붉게 변하는 적조로 피해를 줘요', '원생생물 등'),
    ];
    const sorted = () => { const col = (x, head_, lines, c, bg) => `<rect x="${x}" y="30" width="370" height="440" rx="22" fill="${bg}" stroke="${c}" stroke-width="5"/>${chip(x + 185, 92, head_, 40, c)}${lines.map((t, i) => chip(x + 185, 164 + i * 62, t, 32)).join('')}`; return svg(`${sky()}${col(20, '이로운 영향', ['버섯: 음식·약 (균류)', '곰팡이: 메주·치즈', '세균: 김치·요구르트', '원생생물: 음식 재료', '원생생물: 산소'], '#047857', '#ecfdf5')}${col(410, '해로운 영향', ['곰팡이: 병, 상한 음식', '곰팡이: 물건 망가뜨림', '세균: 병을 일으킴', '세균: 상한 음식', '원생생물: 적조'], '#b91c1c', '#fef2f2')}`, '다양한 생물이 우리 생활에 주는 이로운 영향과 해로운 영향'); };
    const after2 = done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${sorted()}</div>`)); conclude('균류, 원생생물, 세균은 우리에게 이롭기도 하고 해롭기도 해요.')(done); };
    const card = i => i === 0 ? svg(`${sky('#fff6e6')}${table()}${shiitake(150, 396, 1.3)}${cheese(400, 340, .95)}${meju(650, 310, .85)}${chip(400, 70, '균류: 버섯·곰팡이', 40, '#047857')}`, '균류를 이용한 음식')
      : i === 1 ? svg(`${sky('#fff6e6')}${table()}${kimchiBowl(220, 312, 1, false)}<g transform="translate(590 320) scale(.85) translate(-180 -260)" ${RJ}><path d="M88 160 H272 L250 390 Q180 406 110 390Z" fill="#fff" stroke="#64748b" stroke-width="7"/><ellipse cx="180" cy="160" rx="92" ry="24" fill="#fdf6ec" stroke="#64748b" stroke-width="7"/><path d="M98 250 H262 L255 320 H105Z" fill="#f9a8d4"/></g>${chip(400, 70, '세균: 김치·요구르트', 40, '#047857')}`, '세균을 이용한 음식')
      : i === 2 ? eff('tide', 1) : sorted();
    const Q_MYTH = [
      { q: '친구가 말해요. “곰팡이는 나쁘기만 하니 <em>모두 없어져야</em> 해.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['메주와 치즈를 떠올려요.'], why: '맞아요! 곰팡이는 <em>음식을 만드는 데</em>도 이용돼요. 모두 함께 살아가는 생물이에요.', art: s => s ? card(0) : talk('“곰팡이는 다', '없어져야 해.”') },
      { q: '친구가 말해요. “세균은 <em>병만</em> 일으켜.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['김치는 어떻게 익었나요?'], why: '맞아요! 김치·요구르트를 만드는 <em>이로운</em> 세균도 있어요.', art: s => s ? card(1) : talk('“세균은 병만', '일으켜.”') },
    ];
    const Q_PRAC = [
      { q: '<em>해로운</em> 영향은 어느 것일까요?', opts: ['세균에 의해 김치가 익어요', '곰팡이 때문에 음식이 상해요', '버섯으로 요리를 해요'], ans: '곰팡이 때문에 음식이 상해요', hints: ['먹을 수 없게 되는 것을 골라요.'], why: '맞아요! 음식이 <em>상하는 것</em>은 해로운 영향이에요.', art: s => s ? eff('rot', 1) : note(['이로울까,', '해로울까?']) },
      { q: '작은 생물이 아주 많아져 바닷물이 <em>붉게</em> 변하는 일은?', opts: ['적조', '홍수', '단풍'], ans: '적조', hints: ['붉을 적(赤)이 들어가요.'], why: '맞아요! <em>적조</em>예요.', art: s => s ? eff('tide', 1) : note(['바닷물이', '붉게 변해요']) },
    ];
    window.SROOM.add({
      id: 's4144', labStep: 2, reviewLabel: '🔍 이로움과 해로움 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 어떤 <em>치즈</em>에는 일부러 곰팡이를 키운대요. 곰팡이는 나쁜 것 아니었어?`, sub: '작은 생물이 우리 생활에 하는 일을 알아봐요!' }),
        S_.first({ art: hookArt, q: '버섯·곰팡이·세균 같은 생물은 우리에게 어떨까요?', opts: FIRST }),
        S_.trials({ key: 'food', cols: 'c3', head: '<em>부엌</em>에서 만나요. 이로울까요, 해로울까요?', art: k => k ? eff(k, 0) : hookArt(), thumb: k => thumbOf(eff(k, 1)), cases: HOME, after: conclude('같은 곰팡이라도 된장을 만들기도 하고 음식을 상하게도 해요.') }),
        S_.trials({ key: 'world', cols: 'c3', head: '<em>우리 몸과 바다</em>에서도 만나요.', art: k => k ? eff(k, 0) : hookArt(), thumb: k => thumbOf(eff(k, 1)), cases: WORLD, after: after2 }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>균류</em>: 버섯은 음식과 약이 되고, 곰팡이는 메주·치즈를 만들어요. 병을 일으키거나 물건을 망가뜨리기도 해요.', '<em>세균</em>: 김치·요구르트를 만들어요. 병을 일으키거나 음식을 상하게도 해요.', '<em>원생생물</em>: 음식 재료가 되고 산소를 만들어요. 너무 많아지면 적조를 일으켜요.', '다양한 생물은 우리와 <em>함께 살아가는 소중한 생명</em>이에요.'], art: i => card([0, 1, 2, 3][i]) }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '작은 생물의 <em>이로운 점과 해로운 점</em>을 하나씩 말해 봐요.', wonders: ['우리 집 음식 중 세균이 만든 것은?', '적조는 왜 생길까?', '음식이 안 상하게 하려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 작은 생물의 두 얼굴을 알아냈어요!`,
      qNames: { m0: '곰팡이 없애기', m1: '세균은 병만?', p0: '해로운 영향', p1: '적조' },
      preds: predsOf([['food', HOME], ['world', WORLD]]),
      talk: ['냉장고에서 작은 생물의 도움으로 만든 음식을 함께 찾아볼까?', '“곰팡이가 좋을 때랑 나쁠 때는 언제였어?”'],
      limits: ['곰팡이로 만든 음식은 안전한 곰팡이를 골라 키운 것이에요. 저절로 곰팡이가 핀 음식은 먹지 않아요.', '그림은 변화를 빠르게, 작은 생물을 크게 그린 모형이에요.'],
    });
  }

  /* =========================================================
     s4145 우리 생활에 이용되는 생명과학 [4과12-03]
     ========================================================= */
  if (has('s4145')) {
    const plant = () => `<path d="M0 240 H800 V500 H0Z" fill="#a9c98b"/>${[[190, 340], [440, 340]].map(([x, y], i) => `<g ${RJ}><ellipse cx="${x}" cy="${y}" rx="112" ry="62" fill="#e2e8f0" stroke="#64748b" stroke-width="7"/><ellipse cx="${x}" cy="${y - 4}" rx="92" ry="46" fill="${i ? '#8fd0ff' : '#8a7a5c'}"/><path d="M${x - 92} ${y - 4} H${x + 92}" stroke="#475569" stroke-width="7"/></g>`).join('')}<path d="M20 340 H78 M302 340 H328 M552 340 H640 C690 340 700 420 800 426" fill="none" stroke="#64748b" stroke-width="16" ${RJ}/><g ${RJ}><path d="M610 240 V150 L660 180 V150 L710 180 H752 V240Z" fill="#f8fafc" stroke="#64748b" stroke-width="6"/></g>${tree(70, 244, 1.6)}${tree(730, 300, 1.4)}`;
    const hookArt = () => svg(`${sky()}${plant()}${chip(400, 90, '더러운 물이 맑아지는 곳', 38)}`, '하수 처리장의 둥근 수조');
    const FIRST = ['사람이 손으로 하나하나 골라내요', '작은 생물의 힘도 빌려요', '그냥 두면 저절로 깨끗해져요', '아직 잘 모르겠어요'];
    // 약: 세균 배지와 곰팡이
    function med(p) {
      const g = seg(p, .1, .85);
      const colonies = Array.from({ length: 110 }, (_, i) => { const a = i * 2.39996, r = 22 + Math.sqrt(i + 1) * 17.5; const x = 400 + Math.cos(a) * r, y = 250 + Math.sin(a) * r; const d = Math.hypot(x - 352, y - 222); if (d < 96) return g < 1 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3 * (1 - g))}" fill="#f5c45e"/>` : ''; const born = rnd(i, 70) / 100; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3 + (3 + i % 4 * 2) * ease(seg(g, born, born + .3)))}" fill="#f5c45e" stroke="#b7791f" stroke-width="${g > 0 ? 2.5 : 0}"/>`; }).join('');
      const mold = `<g transform="translate(352 222)">${Array.from({ length: 16 }, (_, i) => `<circle cx="${f(Math.cos(i / 16 * 6.283) * 34)}" cy="${f(Math.sin(i / 16 * 6.283) * 34)}" r="9" fill="#f4f7f2"/>`).join('')}<circle r="36" fill="#f4f7f2"/><circle r="27" fill="#4f8f87"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${f(rnd(i, 36) - 18)}" cy="${f(rnd(i + 3, 36) - 18)}" r="3" fill="#2f5f59"/>`).join('')}</g>`;
      return svg(`${sky()}<circle cx="400" cy="250" r="212" fill="#fdf3d8" stroke="#94a3b8" stroke-width="10"/>${colonies}${mold}${p >= 1 ? `<circle cx="352" cy="222" r="90" fill="none" stroke="#047857" stroke-width="6" stroke-dasharray="14 9"/>` : ''}${chip(110, 80, '푸른곰팡이', 34, '#0f766e')}<path d="M150 98 L316 200" stroke="#0f766e" stroke-width="4" fill="none"/>${chip(690, 420, '세균', 34, '#b7791f')}<path d="M660 408 L556 344" stroke="#b7791f" stroke-width="4" fill="none"/>${p >= 1 ? chip(400, 488, '곰팡이 둘레에는 세균이 못 자라요', 34, '#047857') : ''}`, '세균을 기르는 접시 가운데 푸른곰팡이');
    }
    const tank = (inner, water) => `<g ${RJ}><path d="M220 100 V420 Q220 440 244 440 H556 Q580 440 580 420 V100" fill="none" stroke="#64748b" stroke-width="10"/><path d="M226 160 H574 V418 Q574 434 556 434 H244 Q226 434 226 418Z" fill="${water}"/>${inner}</g>`;
    const bugs = (n, x0, x1, y0, y1, p, col = '#22c55e') => Array.from({ length: n }, (_, i) => `<g transform="translate(${f(x0 + rnd(i, x1 - x0) + Math.sin(p * 9 + i) * 8)} ${f(y0 + rnd(i + 13, y1 - y0) + Math.cos(p * 7 + i) * 6)}) rotate(${(i * 47) % 180})"><rect x="-12" y="-5" width="24" height="10" rx="5" fill="${col}" stroke="#14532d" stroke-width="2.5"/></g>`).join('');
    function water(p) {
      const g = ease(seg(p, .2, .9));
      const mix = (a, b) => Math.round(lerp(a, b, g));
      const dirt = Array.from({ length: 70 }, (_, i) => i / 70 > g * .93 ? `<path transform="translate(${f(240 + rnd(i, 320))} ${f(180 + rnd(i + 9, 236))})" d="M-7 -3 L0 -8 L8 -2 L4 7 L-5 5Z" fill="#6b5636"/>` : '').join('');
      const air = p > .08 && p < 1 ? Array.from({ length: 18 }, (_, i) => { const u = (p * 3 + i * .17) % 1; return `<circle cx="${f(260 + (i * 41) % 280)}" cy="${f(424 - u * 250)}" r="${f(4 + i % 3 * 2)}" fill="#fff" opacity=".75"/>`; }).join('') : '';
      return svg(`${sky()}${tank(`${dirt}${p > .06 ? bugs(26, 244, 556, 190, 410, p) : ''}${air}<path d="M258 424 H542" stroke="#475569" stroke-width="10"/>`, `rgb(${mix(160, 190)},${mix(140, 228)},${mix(100, 248)})`)}<path d="M258 424 H190 V70 H130" fill="none" stroke="#475569" stroke-width="10" ${RJ}/>${chip(110, 50, '공기', 34)}${p > .06 ? chip(690, 240, '초록 점:', 30, '#166534') + chip(690, 280, '세균(크게)', 30, '#166534') : ''}${p >= 1 ? chip(400, 484, '오염 물질이 분해되어 맑아졌어요', 34, '#047857') : chip(400, 76, '더러운 물', 36)}`, '더러운 물에 세균과 공기를 넣음');
    }
    function oil(p) {
      const g = ease(seg(p, .25, .92));
      const slick = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${f(s)})"><path d="M-120 0 C-110 -34 -30 -30 10 -40 C60 -44 124 -22 118 4 C112 30 46 24 4 36 C-50 44 -128 30 -120 0Z" fill="#3b2a1a" opacity=".9"/><path d="M-70 -8 q30 -16 70 -12" fill="none" stroke="#8b6fb0" stroke-width="7" ${RJ}/></g>`;
      const s = 1 - g * .82;
      return svg(`${sky()}<path d="M0 190 Q200 172 400 190 T800 188 V500 H0Z" fill="#62b7ee"/><path d="M30 440 q40 -18 80 0 t80 0 M560 450 q40 -18 80 0 t80 0" fill="none" stroke="#bfe3ff" stroke-width="7" ${RJ}/>${slick(240, 280, s * 1.2)}${slick(520, 330, s * 1.35)}${slick(420, 250, s * .8)}${p > .08 ? `${bugs(14, 140, 340, 256, 312, p)}${bugs(16, 420, 620, 306, 362, p)}${bugs(8, 370, 470, 236, 266, p)}` : ''}<g transform="translate(120 ${f(lerp(70, 96, seg(p, 0, .1)))}) rotate(${p > .02 && p < .2 ? 40 : 0})" ${RJ}><path d="M-14 -52 H14 V-36 C34 -30 36 -18 36 -6 V40 Q36 50 26 50 H-26 Q-36 50 -36 40 V-6 C-36 -18 -34 -30 -14 -36Z" fill="#fff" stroke="#64748b" stroke-width="6"/><path d="M-18 -62 H18 V-50 H-18Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/><path d="M-36 2 H36 V30 H-36Z" fill="#bbf7d0"/><path d="M-18 12 h16 M4 20 h14" stroke="#15803d" stroke-width="8"/></g>${chip(430, 90, p > .5 ? '여러 날 뒤' : '바다에 퍼진 기름', 36)}${p >= 1 ? chip(400, 484, '세균이 기름을 분해해 줄었어요', 34, '#047857') : ''}`, '바다에 퍼진 기름에 기름을 분해하는 세균을 뿌림');
    }
    function pest(p) {
      const g = ease(seg(p, .15, .9));
      const leaf = `<path d="M60 300 C180 80 520 60 760 180 C640 420 260 450 60 300Z" fill="#4ade80" stroke="#15803d" stroke-width="7" ${RJ}/><path d="M60 300 C300 260 520 210 740 184 M230 272 q40 -80 110 -110 M360 250 q50 60 120 80 M470 226 q40 -60 110 -80" fill="none" stroke="#16a34a" stroke-width="5" ${RJ}/>`;
      const list = [[200, 268], [300, 186], [386, 326], [478, 150], [550, 270], [650, 190]];
      const spray = p > .02 && p < .22 ? Array.from({ length: 30 }, (_, i) => `<circle cx="${f(130 + rnd(i, 520))}" cy="${f(50 + rnd(i + 8, 120) + p * 500)}" r="4" fill="#fff" stroke="#94a3b8" stroke-width="2"/>`).join('') : '';
      return svg(`${sky()}${leaf}${list.map(([x, y], i) => worm(x, y, (i * 53) % 40 - 20, .95, i < 5 ? seg(g, i * .16, i * .16 + .3) : 0, i * 3)).join('')}${spray}${chip(150, 70, '배춧잎의 해충', 34)}${p >= 1 ? chip(400, 478, '곰팡이가 해충의 몸에서 자라 해충이 줄어요', 32, '#047857') : ''}`, '해충에게 곰팡이를 뿌림');
    }
    const WHY = ['곰팡이·세균은 더러우니까', '생물마다 성질이 다르니까', '들어 본 적이 있어서', G];
    const DO1 = [
      { k: 'med', btn: '🧫 곰팡이와 세균', q: '세균 접시에 <em>푸른곰팡이</em>가 함께 자라면?', picks: [['M', '곰팡이 둘레에 세균이 더 모여요'], ['S', '곰팡이와 상관없이 똑같아요'], ['N', '곰팡이 둘레에는 잘 못 자라요']], whys: WHY, go: '⏳ 며칠 기다리기', ans: ['N'], ms: 4800, play: med, result: { name: '푸른곰팡이', what: '둘레에 세균이 잘 못 자라요', note: '질병을 치료하는 약으로' } },
      { k: 'water', btn: '💧 더러운 물', q: '더러운 물에 <em>오염 물질을 분해하는 세균</em>과 공기를 넣으면?', picks: [['C', '점점 맑아져요'], ['D', '더 탁해지기만 해요'], ['S', '아무 변화가 없어요']], whys: WHY, go: '🫧 지켜보기', ans: ['C'], ms: 5600, play: water, result: { name: '하수 처리', what: '물이 점점 맑아졌어요', note: '하수 처리장에서 이용해요' } },
    ];
    const DO2 = [
      { k: 'oil', btn: '🛢️ 바다의 기름', q: '퍼진 기름에 <em>기름을 분해하는 세균</em>을 뿌리고 여러 날이 지나면?', picks: [['M', '기름이 더 늘어요'], ['L', '기름이 점점 줄어요'], ['S', '기름은 그대로예요']], whys: WHY, go: '⏳ 여러 날 기다리기', ans: ['L'], ms: 5200, play: oil, result: { name: '바다의 기름', what: '기름이 점점 줄었어요', note: '바다를 되살리는 데' } },
      { k: 'pest', btn: '🐛 배추의 해충', q: '해충 몸에서 자라는 <em>곰팡이</em>를 뿌리면?', picks: [['D', '해충이 줄어요'], ['M', '해충이 늘어요'], ['S', '아무 일도 없어요']], whys: WHY, go: '⏳ 지켜보기', ans: ['D'], ms: 5200, play: pest, result: { name: '해충', what: '해충이 병들어 줄어요', note: '생물 농약으로 이용해요' } },
    ];
    // 더 많은 이용
    const uses = () => { const box = (x, y, inner, t) => `<g transform="translate(${x} ${y})"><rect x="-176" y="-112" width="352" height="224" rx="22" fill="#fff" stroke="#b9d6ec" stroke-width="5"/>${inner}${chip(0, 92, t, 30)}</g>`;
      const pump = `<g ${RJ}><rect x="-52" y="-86" width="70" height="128" rx="10" fill="#22c55e" stroke="#166534" stroke-width="6"/><rect x="-40" y="-70" width="46" height="34" rx="4" fill="#ecfdf5"/><path d="M18 -50 C56 -50 46 20 62 22 C78 22 74 -30 62 -52" fill="none" stroke="#475569" stroke-width="9"/><path d="M-68 42 H34" stroke="#475569" stroke-width="12"/></g>`;
      const cup = `<g ${RJ}><path d="M-50 -76 H50 L34 44 H-34Z" fill="#d9f99d" stroke="#4d7c0f" stroke-width="6"/><path d="M-58 -76 H58" stroke="#4d7c0f" stroke-width="10"/><path d="M-10 -30 q30 -22 34 4 q-22 26 -34 -4Z" fill="#65a30d"/></g>`;
      const bag = `<g ${RJ}><path d="M-60 -48 H60 Q72 -48 72 -34 V38 Q72 50 58 50 H-58 Q-72 50 -72 38 V-34 Q-72 -48 -60 -48Z" fill="#b08968" stroke="#6f4e37" stroke-width="6"/><path d="M-36 -48 C-36 -100 36 -100 36 -48" fill="none" stroke="#6f4e37" stroke-width="10"/><path d="M-72 -10 H72" stroke="#6f4e37" stroke-width="5"/><circle cy="-10" r="9" fill="#fcd34d"/></g>`;
      const pills = `<g ${RJ}><rect x="-70" y="-60" width="64" height="104" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="6"/><rect x="-58" y="-80" width="40" height="22" rx="5" fill="#3b82f6"/><rect x="-60" y="-30" width="44" height="44" fill="#bbf7d0"/>${[[26, -20], [56, 6], [24, 28]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="11" transform="rotate(${i * 40 - 30} ${x} ${y})" fill="#22c55e" stroke="#166534" stroke-width="4"/>`).join('')}</g>`;
      return svg(`${sky()}${box(205, 128, pump, '친환경 연료 (원생생물)')}${box(595, 128, cup, '친환경 플라스틱 (세균)')}${box(205, 372, pills, '건강식품 (원생생물)')}${box(595, 372, bag, '버섯 균사 가죽 (균류)')}`, '친환경 연료, 친환경 플라스틱, 건강식품, 균사 가죽'); };
    const card = i => i === 0 ? svg(`${sky()}${lens(200, 210, 130, shiitakeThreads())}<path d="M352 210 h86 m-28 -24 l28 24 l-28 24" fill="none" stroke="#047857" stroke-width="14" ${RJ}/><g ${RJ}><path d="M490 130 H710 V300 H490Z" fill="#fff" stroke="#64748b" stroke-width="7"/><path d="M572 160 h56 v36 h36 v56 h-36 v36 h-56 v-36 h-36 v-56 h36Z" fill="#16a34a"/></g>${chip(200, 420, '생물의 성질', 40)}${chip(600, 420, '생활의 문제 해결', 40)}`, '생물의 성질을 생활에 이용')
      : i === 1 ? med(1) : i === 2 ? water(1) : uses();
    const Q_MYTH = [
      { q: '친구가 말해요. “생명과학은 실험실에만 있고 <em>우리 생활과는 상관없어</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['하수 처리장과 약을 떠올려요.'], why: '맞아요! 약, 물 깨끗이 하기, 연료처럼 <em>생활 곳곳</em>에 이용돼요.', art: s => s ? uses() : talk('“생명과학은 나랑', '상관없어.”') },
    ];
    const Q_PRAC = [
      { q: '<em>푸른곰팡이</em>의 어떤 성질을 이용해 약을 만들까요?', opts: ['세균이 잘 자라지 못하게 하는 성질', '빛을 내는 성질', '물에 뜨는 성질'], ans: '세균이 잘 자라지 못하게 하는 성질', hints: ['접시 실험을 떠올려요.'], why: '맞아요! <em>세균을 못 자라게</em> 하는 성질이에요.', art: s => s ? med(1) : med(0) },
      { q: '더러운 물을 깨끗하게 하는 데 이용하는 것은?', opts: ['오염 물질을 분해하는 세균', '음식을 상하게 하는 곰팡이', '적조를 일으키는 생물'], ans: '오염 물질을 분해하는 세균', hints: ['하수 처리 실험을 떠올려요.'], why: '맞아요! 세균이 <em>오염 물질을 분해</em>해요.', art: s => s ? water(1) : water(0) },
      { q: '<em>친환경 연료</em>를 만드는 데 이용하는 것은?', opts: ['기름 성분이 많은 원생생물', '충치를 만드는 세균', '독이 있는 버섯'], ans: '기름 성분이 많은 원생생물', hints: ['몸에 기름이 많은 생물이에요.'], why: '맞아요! <em>원생생물</em>에서 얻은 기름으로 연료를 만들어요.', art: s => s ? uses() : note(['친환경 연료는', '무엇으로 만들까?']) },
    ];
    window.SROOM.add({
      id: 's4145', labStep: 2, reviewLabel: '🔍 생명과학 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 우리가 쓰고 버린 <em>더러운 물</em>은 어떻게 다시 맑아질까?`, sub: '작은 생물의 성질을 빌려 쓰는 방법을 알아봐요!' }),
        S_.first({ art: hookArt, q: '하수 처리장에서는 어떻게 물을 <em>맑게</em> 할까요?', opts: FIRST }),
        S_.trials({ key: 'use', head: '작은 생물의 <em>성질</em>을 지켜봐요.', art: k => k === 'water' ? water(0) : med(0), thumb: k => thumbOf({ med, water }[k](1)), cases: DO1, after: conclude('곰팡이와 세균의 성질을 이용해 약을 만들고 물을 깨끗하게 해요.') }),
        S_.trials({ key: 'more', head: '<em>환경을 지키는 데</em>도 쓸 수 있을까요?', art: k => k === 'pest' ? pest(0) : oil(0), thumb: k => thumbOf({ oil, pest }[k](1)), cases: DO2, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${uses()}</div>`)); conclude('연료, 플라스틱, 가죽을 만드는 데에도 작은 생물이 이용돼요.')(done); } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['생물의 성질을 연구해 생활의 문제를 푸는 데 쓰는 것이 <em>생명과학</em>의 한 모습이에요.', '어떤 균류·세균은 다른 생물을 못 자라게 해 <em>약이나 살충제</em>가 돼요.', '어떤 세균·원생생물은 <em>오염된 물</em>을 깨끗하게 해요.', '<em>친환경 연료, 친환경 플라스틱, 건강식품, 균사 가죽</em>도 만들어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '작은 생물의 어떤 성질로 <em>해결하고 싶은 문제</em>가 있는지 말해 봐요.', wonders: ['쓰레기를 먹는 생물이 더 있을까?', '새 약은 어떻게 만들까?', '버섯 가죽은 어떤 느낌일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 생명과학이 하는 일을 알아냈어요!`,
      qNames: { m0: '생활과 상관?', p0: '약이 되는 성질', p1: '물 깨끗이', p2: '친환경 연료' },
      preds: predsOf([['use', DO1], ['more', DO2]]),
      talk: ['우리 동네 하수는 어디로 갈지 함께 알아볼까?', '“네가 과학자라면 어떤 생물의 성질을 어디에 쓰고 싶어?”'],
      limits: ['그림은 여러 날에 걸친 변화를 짧게 줄인 모형이에요. 실제 하수 처리와 약 만들기는 여러 단계를 거쳐요.', '곰팡이를 직접 키우거나 약처럼 쓰면 위험해요.'],
    });
  }
})();
