/* =========================================================
   과학 탑 4학년 2학기 「생물과 환경」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 4-2 지도서(2022 개정) 2단원(178~239쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 광합성은 다루지 않음.
   s4221 [4과14-01] 생태계의 구성 요소 (2~4차시)
   s4222 [4과14-01] 생산자·소비자·분해자 (5차시)
   s4223 [4과14-02] 먹이사슬과 먹이그물 (6~7차시)
   s4224 [4과14-03] 인간 활동과 생태계 (8차시)
   s4225 [4과14-03] 생태계 보전 (9~11차시)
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
  const nid = () => 'ec' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${day()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (i * 61.803 + 17.3 * ((i * i) % 7)) % m;
  // 둘레가 살짝 울퉁불퉁한 닫힌 곡선
  function blob(cx, cy, rx, ry, seed, n = 13, amp = .3) {
    const pts = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + (rnd(i * 5 + seed, 1) - .5) * amp; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let d = `M${mid(pts[n - 1], pts[0]).map(f)}`;
    pts.forEach((p, i) => { d += `Q${p.map(f)} ${mid(p, pts[(i + 1) % n]).map(f)}`; });
    return d + 'Z';
  }
  const G_ = (x, y, s, inner, o = 1, flip = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${(s * flip).toFixed(3)} ${(+s).toFixed(3)})" ${o < 1 ? `opacity="${f(o)}"` : ''} ${RJ}>${inner}</g>`;

  /* ---------- 생물 그림: (0,0)은 발밑 가운데, 오른쪽을 봄 ---------- */
  const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1c1917"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${f(r * .32)}" fill="#fff"/>`;
  const rice = `<g fill="none">${[[-22, -1], [0, .2], [22, 1]].map(([x, d]) => `<path d="M${x} 0 C${x - 2} -40 ${x + d * 6} -70 ${x + d * 14} -92 C${x + d * 22} -108 ${x + d * 34} -106 ${x + d * 38} -88" stroke="#8fae3a" stroke-width="5"/><path d="M${x} -10 C${x - 18} -40 ${x - 22} -56 ${x - 32} -66" stroke="#9fbf45" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(i => { const u = i / 5, px = x + d * lerp(20, 40, u), py = -106 + u * u * 34; return `<path d="M${f(px)} ${f(py)} q6 4 3 13 q-8 -2 -3 -13Z" fill="#e7b93c" stroke="#a97d16" stroke-width="1.6"/><path d="M${f(px - 4)} ${f(py - 2)} q-6 5 -2 12 q8 -3 2 -12Z" fill="#f2cc58" stroke="#a97d16" stroke-width="1.6"/>`; }).join('')}`).join('')}</g>`;
  const hopper = `<path d="M-14 -24 C-30 -52 -46 -68 -58 -66 C-56 -50 -36 -26 -6 -16Z" fill="#6aa332" stroke="#3f6b1c" stroke-width="3"/><path d="M-56 -65 L-48 -2 L-32 0" fill="none" stroke="#4f7f22" stroke-width="5"/><path d="M-64 -28 C-40 -48 10 -52 40 -44 C56 -40 62 -28 54 -20 C28 -10 -24 -12 -64 -28Z" fill="#8cc63f" stroke="#3f6b1c" stroke-width="3"/><path d="M-78 -30 C-40 -52 8 -54 32 -46 C6 -38 -34 -32 -78 -30Z" fill="#b5d96a" stroke="#4f7f22" stroke-width="2"/><path d="M38 -46 C54 -58 74 -48 72 -30 C70 -18 58 -16 50 -22 C42 -28 38 -36 38 -46Z" fill="#8cc63f" stroke="#3f6b1c" stroke-width="3"/>${eye(61, -38, 5)}<path d="M62 -50 C70 -70 84 -78 100 -76 M56 -52 C60 -74 68 -86 80 -92" fill="none" stroke="#3f6b1c" stroke-width="2.5"/><path d="M14 -16 L22 -4 L18 2 M36 -18 L48 -8 L52 2 M-12 -16 L-10 -4 L-20 1" fill="none" stroke="#4f7f22" stroke-width="4"/><path d="M-30 -30 q4 8 0 14 M-6 -32 q4 9 0 17 M18 -32 q4 9 0 17" fill="none" stroke="#5f8f2a" stroke-width="2"/>`;
  const frog = `<path d="M-52 -16 C-58 -52 -22 -72 10 -68 C26 -82 58 -78 62 -58 C72 -52 70 -40 56 -36 C46 -16 22 -8 -8 -8 C-30 -8 -48 -6 -52 -16Z" fill="#5fae4e" stroke="#2f6b2a" stroke-width="3.5"/><path d="M-6 -10 C20 -8 40 -18 52 -34 C36 -30 14 -30 -4 -26Z" fill="#e8efb8"/><path d="M-50 -24 C-34 -52 8 -46 10 -22 C4 -6 -32 -8 -50 -24Z" fill="#4f9d40" stroke="#2f6b2a" stroke-width="3"/><path d="M6 -18 C-10 -6 -26 -4 -38 -2 L14 0" fill="none" stroke="#3f8434" stroke-width="7"/><path d="M14 0 l12 -5 M14 0 l13 2 M14 0 l9 7" fill="none" stroke="#3f8434" stroke-width="3.5"/><path d="M34 -28 C34 -16 40 -8 46 -3" fill="none" stroke="#3f8434" stroke-width="7"/><path d="M46 -3 l11 -4 M46 -3 l11 3 M46 -3 l5 7" fill="none" stroke="#3f8434" stroke-width="3.5"/><path d="M28 -68 C30 -84 50 -86 52 -70Z" fill="#6cbb58" stroke="#2f6b2a" stroke-width="3"/><circle cx="41" cy="-72" r="9" fill="#f5d44a" stroke="#2f6b2a" stroke-width="2"/>${eye(42, -72, 5)}<path d="M68 -50 C54 -44 40 -44 28 -50" fill="none" stroke="#2f6b2a" stroke-width="2.5"/><path d="${blob(-20, -46, 8, 6, 3, 9)}" fill="#3f8434"/><path d="${blob(0, -54, 6, 5, 8, 9)}" fill="#3f8434"/><circle cx="62" cy="-56" r="1.8" fill="#1c1917"/>`;
  const snake = `<path d="M-82 -10 C-94 -2 -102 0 -110 -8" fill="none" stroke="#7a6a2a" stroke-width="8"/><path d="M-84 -10 C-52 -34 -30 8 0 -8 C28 -22 40 -32 46 -46 C50 -60 62 -64 74 -60" fill="none" stroke="#6b5a22" stroke-width="22"/><path d="M-84 -10 C-52 -34 -30 8 0 -8 C28 -22 40 -32 46 -46 C50 -60 62 -64 74 -60" fill="none" stroke="#a6902f" stroke-width="16"/><path d="M-84 -10 C-52 -34 -30 8 0 -8 C28 -22 40 -32 46 -46 C50 -60 62 -64 74 -60" fill="none" stroke="#5b3a1a" stroke-width="10" stroke-dasharray="5 13"/><path d="M62 -70 C78 -78 100 -68 102 -60 C98 -52 82 -50 66 -52 C60 -58 60 -64 62 -70Z" fill="#a6902f" stroke="#6b5a22" stroke-width="3"/>${eye(84, -65, 4)}<path d="M102 -59 h10 l8 -5 M112 -59 l8 5" fill="none" stroke="#d93838" stroke-width="2.6"/><path d="M98 -56 C90 -54 80 -55 74 -55" fill="none" stroke="#6b5a22" stroke-width="2"/>`;
  const hawk = `<path d="M-18 -34 L-50 12 L-38 16 L-30 12 L-22 16 L-2 -24Z" fill="#5b6b7c" stroke="#2f3b47" stroke-width="3"/><path d="M-41 2 L-20 8 M-34 -8 L-14 -2" stroke="#2f3b47" stroke-width="3"/><path d="M-6 -24 C-34 -40 -34 -94 -6 -114 C12 -126 38 -118 38 -96 C42 -68 30 -40 12 -24Z" fill="#f3e9d6" stroke="#5b4a32" stroke-width="3"/>${[[16, -90], [24, -78], [14, -68], [26, -62], [18, -50], [6, -40], [24, -46], [10, -80]].map(([x, y]) => `<path d="M${x - 5} ${y} q5 4 10 0" fill="none" stroke="#7a6346" stroke-width="3"/>`).join('')}<path d="M-10 -102 C-38 -84 -42 -46 -40 -10 C-18 -28 10 -54 12 -88 C4 -102 -4 -106 -10 -102Z" fill="#46586b" stroke="#2f3b47" stroke-width="3"/><path d="M-18 -74 C-26 -60 -30 -46 -32 -30 M-6 -76 C-14 -58 -18 -48 -24 -38" fill="none" stroke="#2f3b47" stroke-width="2.6"/><path d="M-4 -112 C-2 -138 30 -142 40 -122 C42 -112 36 -102 26 -102 C14 -104 4 -104 -4 -112Z" fill="#3b4a5a" stroke="#1f2a35" stroke-width="3"/><path d="M28 -116 C28 -106 26 -100 22 -96 C34 -96 38 -102 38 -112Z" fill="#1f2a35"/><path d="M24 -106 C18 -102 14 -98 12 -92 C24 -90 34 -94 36 -104Z" fill="#fdf7ea"/><path d="M37 -125 C50 -126 56 -116 50 -106 C49 -113 44 -115 37 -115Z" fill="#f2c230" stroke="#3b2f1a" stroke-width="2"/><path d="M50 -114 q3 4 0 8" fill="none" stroke="#1f2937" stroke-width="4"/><circle cx="28" cy="-121" r="6.5" fill="#f7cd3b"/>${eye(28, -121, 4)}<path d="M0 -26 L0 -6 M18 -28 L20 -6" stroke="#e5b424" stroke-width="7"/><path d="M0 -6 l-10 6 M0 -6 l2 8 M0 -6 l12 5 M20 -6 l-9 7 M20 -6 l3 8 M20 -6 l12 4" fill="none" stroke="#c99a12" stroke-width="4"/>`;
  const mouse = `<path d="M-46 -8 C-70 2 -82 -30 -104 -22" fill="none" stroke="#d99a92" stroke-width="5"/><path d="M-48 -6 C-56 -36 -18 -52 12 -44 C28 -50 48 -38 60 -24 C66 -18 60 -12 52 -12 C40 -3 20 -2 0 -2 C-20 -2 -42 0 -48 -6Z" fill="#9a8575" stroke="#5f4d40" stroke-width="3.5"/><path d="M12 -42 C4 -66 34 -72 34 -48 C30 -38 18 -36 12 -42Z" fill="#9a8575" stroke="#5f4d40" stroke-width="3"/><path d="M16 -45 C12 -60 29 -63 29 -48Z" fill="#efb6ae"/>${eye(40, -28, 4.5)}<circle cx="61" cy="-20" r="4" fill="#e6887f"/><path d="M54 -18 l18 -2 M54 -15 l16 6 M52 -20 l14 -10" fill="none" stroke="#5f4d40" stroke-width="1.6"/><path d="M-20 -4 l-6 5 h10 M26 -4 l4 5 h9" fill="none" stroke="#5f4d40" stroke-width="3.5"/>`;
  const tit = `<path d="M-18 -30 L-56 -18 L-50 -8 L-12 -20Z" fill="#54687c" stroke="#2b3947" stroke-width="2.5"/><path d="M-18 -24 C-32 -52 -6 -68 18 -64 C38 -62 44 -40 34 -28 C24 -14 -6 -14 -18 -24Z" fill="#f2df72" stroke="#6b6420" stroke-width="3"/><path d="M-20 -27 C-30 -50 -4 -66 14 -60 C10 -42 -2 -32 -28 -22Z" fill="#7d9164" stroke="#4a5638" stroke-width="2.5"/><path d="M-24 -30 C-12 -36 -2 -42 6 -50" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M8 -58 C6 -82 42 -84 46 -62 C48 -50 38 -44 28 -46 C18 -46 10 -50 8 -58Z" fill="#1f2430"/><path d="M18 -58 C24 -66 40 -62 38 -52 C30 -48 20 -50 18 -58Z" fill="#fdfdf7"/><path d="M31 -47 C26 -34 20 -24 12 -16" fill="none" stroke="#1f2430" stroke-width="6"/><path d="M45 -66 l13 4 l-13 4Z" fill="#3b3b3b"/><circle cx="36" cy="-65" r="3.4" fill="#fff"/><circle cx="36.6" cy="-65" r="2.2" fill="#000"/><path d="M0 -17 L-2 0 M16 -17 L18 0 M-2 0 l-7 2 M-2 0 l7 2 M18 0 l-6 3 M18 0 l8 1" fill="none" stroke="#5b4a3a" stroke-width="3"/>`;
  const bulbul = `<path d="M-24 -34 L-74 -6 L-64 2 L-16 -22Z" fill="#6b6660" stroke="#3b3835" stroke-width="2.5"/><path d="M-26 -26 C-40 -56 -8 -74 22 -68 C44 -66 48 -44 38 -30 C26 -14 -12 -14 -26 -26Z" fill="#a49c92" stroke="#4a4540" stroke-width="3"/>${[[18, -30], [6, -24], [28, -38], [-2, -34], [14, -44]].map(([x, y]) => `<path d="M${x - 4} ${y} q4 4 8 0" fill="none" stroke="#e8e4dc" stroke-width="2.5"/>`).join('')}<path d="M-26 -30 C-34 -52 -4 -66 14 -60 C8 -42 -8 -32 -34 -20Z" fill="#7d756c" stroke="#3b3835" stroke-width="2.5"/><path d="M12 -64 C10 -80 24 -88 34 -84 L32 -94 L40 -84 L46 -92 L46 -80 C54 -74 54 -60 46 -54 C32 -50 16 -52 12 -64Z" fill="#8c8a86" stroke="#4a4540" stroke-width="3"/><path d="${blob(30, -62, 9, 7, 2, 9)}" fill="#8a5a3b"/><path d="M50 -72 l17 4 l-16 6Z" fill="#33302d"/>${eye(41, -72, 4)}<path d="M2 -18 L0 0 M20 -18 L22 0 M0 0 l-7 2 M0 0 l8 2 M22 0 l-7 3 M22 0 l8 1" fill="none" stroke="#4a3f36" stroke-width="3"/>`;
  const acorn = `<path d="M-16 -30 C-18 -10 -6 2 0 4 C8 2 18 -10 16 -30Z" fill="#b9772f" stroke="#6f4518" stroke-width="3"/><path d="M-8 -22 C-8 -12 -4 -6 0 -3" fill="none" stroke="#dba05a" stroke-width="3"/><path d="M-21 -28 C-22 -48 22 -48 21 -28 C8 -22 -8 -22 -21 -28Z" fill="#8a6134" stroke="#5a3c1c" stroke-width="3"/><path d="M-14 -38 L-4 -28 M-4 -42 L10 -28 M8 -41 L17 -32 M14 -38 L4 -28 M4 -43 L-10 -28 M-9 -41 L-18 -31" stroke="#5a3c1c" stroke-width="1.5"/><path d="M0 -43 q1 -10 8 -12" fill="none" stroke="#5a3c1c" stroke-width="4"/>`;
  const acorns = `${G_(-18, -2, .9, acorn)}${G_(18, 0, 1, acorn)}<path d="M-44 -44 C-20 -70 14 -64 26 -46 C4 -40 -22 -34 -44 -44Z" fill="#7aa83c" stroke="#4f7422" stroke-width="3"/><path d="M-44 -44 C-18 -52 0 -52 24 -47" fill="none" stroke="#4f7422" stroke-width="2"/>`;
  const squirrel = `<path d="M-18 -8 C-64 0 -84 -42 -68 -76 C-54 -104 -18 -108 -10 -90 C-28 -94 -42 -80 -40 -62 C-40 -42 -24 -32 -8 -24Z" fill="#b9773c" stroke="#6b431c" stroke-width="3.5"/><path d="M-24 -18 C-58 -16 -68 -48 -56 -74 C-46 -92 -28 -96 -18 -92" fill="none" stroke="#5a3718" stroke-width="5"/><path d="M-18 -6 C-30 -38 -10 -62 14 -62 C32 -60 38 -42 34 -24 C32 -8 16 -4 -18 -6Z" fill="#c88a4a" stroke="#6b431c" stroke-width="3.5"/><path d="M-16 -26 C-12 -46 0 -56 14 -58" fill="none" stroke="#4a2c12" stroke-width="4"/><path d="M-12 -18 C-6 -38 4 -48 18 -52" fill="none" stroke="#f3e2c0" stroke-width="4"/><path d="M-6 -10 C0 -28 10 -40 22 -44" fill="none" stroke="#4a2c12" stroke-width="4"/><path d="M8 -64 C8 -84 30 -96 46 -82 C58 -72 58 -58 46 -54 C32 -50 10 -52 8 -64Z" fill="#c88a4a" stroke="#6b431c" stroke-width="3.5"/><path d="M14 -84 C10 -102 24 -106 27 -88Z M28 -88 C30 -106 44 -102 39 -85Z" fill="#c88a4a" stroke="#6b431c" stroke-width="3"/><path d="M14 -68 C28 -72 40 -72 52 -66" fill="none" stroke="#f3e2c0" stroke-width="4"/>${eye(37, -74, 5)}<circle cx="55" cy="-64" r="3.4" fill="#3b2410"/>${G_(42, -24, .62, acorn)}<path d="M24 -40 C30 -30 34 -28 40 -28 M20 -34 C24 -24 30 -20 36 -20" fill="none" stroke="#6b431c" stroke-width="5"/><path d="M-4 -5 q10 6 24 3" fill="none" stroke="#6b431c" stroke-width="6"/>`;
  const rabbit = `<path d="M-34 -96 C-58 -130 -62 -178 -46 -182 C-30 -185 -22 -142 -18 -104Z" fill="#e7d3bd" stroke="#8a6a4d" stroke-width="4"/><path d="M-14 -102 C-16 -146 -2 -192 14 -186 C29 -180 16 -132 4 -98Z" fill="#f3e3d0" stroke="#8a6a4d" stroke-width="4"/><path d="M-9 -110 C-8 -140 2 -170 10 -170 C17 -164 8 -134 0 -108Z" fill="#f4b8ae"/><path d="M-78 -62 C-78 -90 -54 -110 -28 -106 C0 -106 16 -90 16 -68 C44 -74 82 -62 86 -28 C92 -8 78 4 62 2 L66 -2 C76 2 82 8 76 10 L24 10 C16 10 18 0 28 -2 L-22 -4 C-22 4 -30 12 -40 11 L-64 10 C-72 6 -62 -2 -52 -3 C-48 -14 -48 -24 -52 -32 C-68 -34 -82 -46 -78 -62Z" fill="#f3e3d0" stroke="#8a6a4d" stroke-width="4"/><path d="M28 -2 C18 -26 34 -48 58 -40" fill="none" stroke="#8a6a4d" stroke-width="3.5"/><path d="M84 -34 C100 -40 104 -18 88 -16 C96 -22 90 -30 84 -34Z" fill="#fff" stroke="#8a6a4d" stroke-width="3"/><path d="M-55 -78 q6 -7 12 0 q-6 8 -12 0Z" fill="#2b1a10"/><path d="M-78 -62 q8 -2 9 5 M-69 -57 q-2 9 -10 8 M-70 -62 l-30 -8 M-70 -56 l-30 4" fill="none" stroke="#8a6a4d" stroke-width="2.6"/>`;
  const heart = (a, s = 1) => `<path transform="rotate(${a}) scale(${s})" d="M0 0 C-22 -8 -24 -34 -10 -34 C-4 -34 -1 -30 0 -26 C1 -30 4 -34 10 -34 C24 -34 22 -8 0 0Z" fill="#58a945" stroke="#2f6b2a" stroke-width="3"/><path transform="rotate(${a}) scale(${s})" d="M-10 -20 L0 -13 L10 -20" fill="none" stroke="#cfe9b4" stroke-width="3"/>`;
  const clover = (() => { const leaf = (x, y, s) => `<path d="M${x} 0 Q${x - 4} ${y / 2} ${x} ${y}" fill="none" stroke="#4f8a36" stroke-width="4"/><g transform="translate(${x} ${y}) scale(${s})">${heart(0)}${heart(120)}${heart(240)}</g>`; return `${leaf(-34, -34, .85)}${leaf(2, -52, 1)}${leaf(38, -30, .8)}<path d="M20 0 Q22 -40 30 -66" fill="none" stroke="#4f8a36" stroke-width="4"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 360; return `<path transform="translate(30 -74) rotate(${a})" d="M0 0 q-5 -9 0 -17 q5 8 0 17Z" fill="#fdfdf6" stroke="#9aa77e" stroke-width="1.4"/>`; }).join('')}<circle cx="30" cy="-74" r="5" fill="#e8d9a0"/>`; })();
  const shiitake = `<path d="M-22 0 C-26 -30 -20 -46 -18 -66 L20 -66 C20 -44 28 -26 20 0 Q0 8 -22 0Z" fill="#efe0c2" stroke="#a98b5f" stroke-width="4"/><path d="M-96 -62 C-92 -122 -44 -144 2 -142 C54 -140 92 -116 96 -64 C70 -50 40 -58 0 -54 C-40 -56 -72 -48 -96 -62Z" fill="#8a5a33" stroke="#5b381c" stroke-width="5"/><path d="M-72 -92 Q-48 -122 -8 -126" fill="none" stroke="#b98557" stroke-width="9"/><path d="M-40 -88 l12 6 M14 -108 l14 4 M44 -82 l12 8" stroke="#e9d3ae" stroke-width="7"/>`;
  const apple = `<path d="M0 -20 C-8 -26 -20 -20 -18 -6 C-17 8 -8 18 0 14 C8 18 17 8 18 -6 C20 -20 8 -26 0 -20Z" fill="#e0413a" stroke="#8f1f1c" stroke-width="2.5"/><path d="M0 -20 q0 -10 6 -14" fill="none" stroke="#5b3a1a" stroke-width="3.5"/><path d="M4 -28 q10 -8 16 0 q-9 7 -16 0Z" fill="#5fa33c"/><path d="M-11 -10 q2 -6 7 -7" fill="none" stroke="#ff9d94" stroke-width="3"/>`;
  const appleTree = (apples = 1) => `<path d="M-22 0 C-12 -40 -16 -80 -26 -104 L-48 -128 L-20 -116 L-6 -140 L6 -114 L40 -134 L18 -102 C12 -74 14 -36 26 0 C10 -4 -6 -4 -22 0Z" fill="#8a5a33" stroke="#5a3718" stroke-width="4"/><path d="M-4 -90 q6 30 -2 60" fill="none" stroke="#6b431c" stroke-width="3"/><path d="${blob(0, -178, 110, 76, 4, 17, .22)}" fill="#4f9d4a" stroke="#2f6b33" stroke-width="4"/><path d="${blob(-30, -196, 58, 36, 9, 13, .3)}" fill="#65b257"/><path d="${blob(44, -160, 44, 30, 2, 11, .3)}" fill="#3f8a3e"/>${[[-70, -170], [-28, -142], [20, -190], [66, -172], [-20, -214], [44, -130], [-64, -208]].map(([x, y], i) => i < 7 * apples ? G_(x, y, .9, apple) : '').join('')}`;
  const fish = (c = '#c98a3d', e = '#7a4f17') => `<path d="M-46 0 C-24 -30 28 -30 54 -4 C58 0 58 2 54 5 C30 28 -24 30 -46 4 L-74 -18 C-68 -4 -68 8 -74 22Z" fill="${c}" stroke="${e}" stroke-width="3.5"/><path d="M-8 -22 C2 -36 20 -34 28 -22 M-2 20 C4 32 16 30 20 20" fill="none" stroke="${e}" stroke-width="3"/><path d="M24 -16 q-10 16 0 32" fill="none" stroke="${e}" stroke-width="3"/>${[[-20, -6], [-4, 4], [-22, 10], [-6, -12], [10, -4]].map(([x, y]) => `<path d="M${x} ${y} q6 5 0 10" fill="none" stroke="${e}" stroke-width="1.8"/>`).join('')}${eye(40, -5, 5)}<path d="M56 4 q-6 2 -10 0" fill="none" stroke="${e}" stroke-width="2.5"/>`;
  const heron = `<path d="M-6 -62 L-10 -26 L-6 0 M12 -62 L20 -30 L16 0" fill="none" stroke="#b08a4a" stroke-width="5"/><path d="M-6 0 l-14 4 M-6 0 l10 5 M16 0 l-10 5 M16 0 l13 3" fill="none" stroke="#b08a4a" stroke-width="3.5"/><path d="M-58 -58 C-34 -96 14 -104 34 -84 C40 -70 26 -58 6 -56 C-16 -52 -40 -56 -58 -58Z" fill="#b7c3cf" stroke="#556575" stroke-width="3.5"/><path d="M-60 -58 C-34 -82 -4 -84 14 -74 C-10 -62 -34 -56 -72 -50Z" fill="#7f91a4" stroke="#44525f" stroke-width="3"/><path d="M26 -88 C52 -100 20 -124 30 -142 C34 -156 48 -158 56 -150" fill="none" stroke="#556575" stroke-width="17"/><path d="M26 -88 C52 -100 20 -124 30 -142 C34 -156 48 -158 56 -150" fill="none" stroke="#e8eef3" stroke-width="11"/><path d="M46 -160 C58 -166 70 -158 68 -148 C60 -142 52 -144 46 -150Z" fill="#eef3f7" stroke="#556575" stroke-width="3"/><path d="M44 -158 C54 -164 62 -162 66 -156 L22 -150 Z" fill="#27313c"/><path d="M66 -154 L116 -142 L66 -146Z" fill="#e7b23a" stroke="#8a6210" stroke-width="2"/>${eye(60, -154, 3.4)}`;
  const cattail = `<path d="M0 0 C-2 -60 4 -120 2 -170" fill="none" stroke="#4f7f45" stroke-width="6"/><path d="M-8 0 C-16 -60 -30 -96 -46 -116 C-24 -100 -8 -60 0 0 M8 0 C18 -70 34 -108 54 -130 C30 -112 12 -70 2 0" fill="#6fa453" stroke="#4f7f45" stroke-width="3"/><path d="M-9 -130 C-10 -160 -8 -168 2 -170 C12 -168 13 -160 12 -130 C10 -120 -7 -120 -9 -130Z" fill="#8a5a2b" stroke="#5b3a17" stroke-width="3"/><path d="M2 -170 v-20" stroke="#b79a5a" stroke-width="3"/>`;
  const starfish = `<path d="${(() => { const P = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 17 : 52; return [Math.cos(a) * r, Math.sin(a) * r - 44]; }); const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let d = `M${mid(P[9], P[0]).map(f)}`; P.forEach((p, i) => { d += `Q${p.map(f)} ${mid(p, P[(i + 1) % 10]).map(f)}`; }); return d + 'Z'; })()}" fill="#f08a4b" stroke="#a9481c" stroke-width="3.5"/>${Array.from({ length: 18 }, (_, i) => { const a = (i % 5) / 5 * Math.PI * 2 - Math.PI / 2, r = 6 + (i % 4) * 8; return `<circle cx="${f(Math.cos(a) * r)}" cy="${f(Math.sin(a) * r - 44)}" r="${f(3.4 - (i % 4) * .5)}" fill="#ffd2a8"/>`; }).join('')}`;
  const urchin = `${Array.from({ length: 34 }, (_, i) => { const a = i / 34 * Math.PI * 2, r = 46 + (i % 3) * 7; return `<path d="M${f(Math.cos(a) * 16)} ${f(-36 + Math.sin(a) * 14)} L${f(Math.cos(a) * r)} ${f(-36 + Math.sin(a) * r * .82)}" stroke="#2d1f4a" stroke-width="4"/>`; }).join('')}<path d="${blob(0, -36, 26, 22, 5, 11, .12)}" fill="#4a3372" stroke="#2d1f4a" stroke-width="3"/>${[[-10, -44], [6, -48], [12, -34], [-6, -28], [-14, -36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#8b6fc0"/>`).join('')}`;
  const coral = `<g fill="none" stroke="#e66a7d" stroke-width="13"><path d="M0 0 C-2 -30 4 -50 0 -80 C-2 -96 4 -108 2 -116"/><path d="M0 -40 C-20 -48 -34 -64 -34 -92"/><path d="M-26 -60 C-42 -66 -48 -76 -50 -84"/><path d="M2 -60 C22 -68 34 -80 34 -104"/><path d="M28 -80 C44 -82 50 -90 52 -100"/></g><g fill="#ffb3bd">${[[2, -116], [-34, -92], [-50, -84], [34, -104], [52, -100], [0, -80], [-20, -52], [22, -70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>`;
  const weed = (c = '#4f9a48') => `<g fill="none" stroke="${c}" stroke-width="5">${[-18, 0, 18].map((x, i) => `<path d="M${x} 0 C${x - 16} -30 ${x + 18} -54 ${x + (i - 1) * 6} -92"/>${[-24, -48, -70].map(y => `<path d="M${x + (y % 3) * 2} ${y} q-14 -4 -18 -14 M${x + 2} ${y - 8} q14 -4 18 -14" stroke-width="3.5"/>`).join('')}`).join('')}</g>`;
  const spoonbill = `<path d="M-8 -60 L-12 -26 L-8 0 M12 -60 L18 -28 L14 0" fill="none" stroke="#222" stroke-width="5"/><path d="M-8 0 l-13 4 M-8 0 l10 4 M14 0 l-10 4 M14 0 l12 3" fill="none" stroke="#222" stroke-width="3.5"/><path d="M-62 -56 C-36 -96 14 -102 36 -82 C40 -68 26 -56 6 -54 C-18 -52 -42 -52 -62 -56Z" fill="#fff" stroke="#8a97a3" stroke-width="3.5"/><path d="M-60 -58 C-38 -74 -10 -78 10 -72" fill="none" stroke="#c3ced8" stroke-width="4"/><path d="M26 -84 C46 -96 30 -118 40 -134 C44 -144 54 -144 60 -138" fill="none" stroke="#8a97a3" stroke-width="17"/><path d="M26 -84 C46 -96 30 -118 40 -134 C44 -144 54 -144 60 -138" fill="none" stroke="#fff" stroke-width="11"/><path d="M50 -148 C62 -154 74 -146 72 -136 C64 -130 56 -132 50 -138Z" fill="#fff" stroke="#8a97a3" stroke-width="3"/><path d="M70 -142 C90 -134 98 -116 100 -96 C112 -92 112 -78 100 -76 C88 -78 90 -92 94 -96 C90 -114 82 -126 68 -133Z" fill="#26282c"/>${eye(63, -142, 3.4)}<path d="M50 -146 C40 -154 30 -152 24 -146" fill="none" stroke="#e8d9a0" stroke-width="4"/>`;
  const otter = `<path d="M-62 -18 C-96 -10 -112 -2 -134 -2 C-112 -18 -90 -38 -62 -46Z" fill="#7a5230" stroke="#4a2f18" stroke-width="3.5"/><path d="M-70 -14 C-76 -52 -36 -66 8 -58 C30 -56 40 -70 62 -74 C84 -74 94 -58 90 -46 C86 -36 70 -34 58 -32 C52 -16 30 -8 0 -8 C-30 -8 -62 -4 -70 -14Z" fill="#8a5f38" stroke="#4a2f18" stroke-width="3.5"/><path d="M62 -36 C80 -36 92 -44 91 -52 C78 -50 66 -50 56 -44 C40 -30 20 -20 -2 -18 C24 -12 48 -18 62 -36Z" fill="#e3cba6"/><path d="M52 -68 C50 -82 64 -82 66 -72Z" fill="#8a5f38" stroke="#4a2f18" stroke-width="3"/>${eye(70, -60, 4)}<path d="M86 -58 q9 1 8 7 q-8 3 -10 -3Z" fill="#2a1a10"/><path d="M84 -50 l22 -2 M82 -46 l18 8 M84 -54 l20 -10" fill="none" stroke="#6b5137" stroke-width="1.6"/><path d="M-44 -12 q-6 10 -14 12 h18 M28 -12 q4 10 0 12 h18" fill="none" stroke="#4a2f18" stroke-width="7"/>`;
  const aster = (() => { const fl = (x, y, s) => `<path d="M${x} 0 Q${x - 6} ${y / 2} ${x} ${y}" fill="none" stroke="#4f8a36" stroke-width="4"/><path d="M${x - 2} ${y / 2} q-20 -4 -26 -16 q18 0 26 16Z" fill="#6fae4c"/><g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5})" d="M0 0 q-6 -14 0 -27 q6 13 0 27Z" fill="#b79af0" stroke="#6f55b8" stroke-width="1.5"/>`).join('')}<circle r="8" fill="#f4c531" stroke="#a97d16" stroke-width="2"/></g>`; return `${fl(-36, -62, .9)}${fl(4, -96, 1.1)}${fl(40, -56, .85)}`; })();
  const turtle = `<path d="M40 -6 C52 -40 30 -72 -4 -86 C6 -58 10 -30 14 -12Z" fill="#4c7f5a" stroke="#27483a" stroke-width="3.5"/><path d="M-70 14 C-96 22 -112 44 -108 60 C-90 52 -72 40 -52 26Z" fill="#5a9268" stroke="#27483a" stroke-width="3.5"/><path d="M-86 8 C-76 -54 30 -68 72 -26 C82 -14 82 2 72 12 C32 38 -44 36 -86 8Z" fill="#8a7a3c" stroke="#4a3f16" stroke-width="5"/><path d="M-70 -10 C-40 -40 20 -48 58 -24 M-50 -30 C-46 -10 -44 8 -52 22 M-12 -44 C-10 -18 -6 4 -14 30 M28 -40 C30 -18 36 4 28 28 M-74 8 C-30 20 30 18 70 2" fill="none" stroke="#c9b868" stroke-width="3.5"/><path d="M70 -16 C92 -34 126 -28 132 -8 C134 6 118 14 102 12 C88 12 76 10 70 6Z" fill="#6fa878" stroke="#27483a" stroke-width="4"/>${[[94, -18], [108, -20], [88, -4], [118, -10]].map(([x, y]) => `<path d="${blob(x, y, 5, 4, x, 8)}" fill="#4c7f5a"/>`).join('')}${eye(114, -12, 5)}<path d="M132 -3 C122 2 114 2 108 0" fill="none" stroke="#27483a" stroke-width="2.5"/><path d="M34 16 C48 50 16 90 -32 100 C-16 72 -8 42 0 22Z" fill="#6fa878" stroke="#27483a" stroke-width="4"/>${[[16, 44], [4, 64], [-12, 82], [22, 30]].map(([x, y]) => `<path d="${blob(x, y, 5, 4, y, 8)}" fill="#4c7f5a"/>`).join('')}`;
  const bag = `<path d="M68 -34 C78 -56 92 -52 90 -36 C104 -48 114 -36 102 -24 C118 -8 108 30 86 28 C66 36 50 16 62 -2 C54 -16 58 -28 68 -34Z" fill="#f4f8fb" fill-opacity=".62" stroke="#dbe6ee" stroke-width="4"/><path d="M70 -20 q14 10 8 30 M92 -14 q-4 16 4 30" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`;

  /* ---------- 배경 ---------- */
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="36" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -48 v-16" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="7" ${RJ}/>`).join('')}</g>`;
  const cloud = (x, y, s = 1, fill = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M-84 26 C-112 26 -114 -12 -84 -16 C-86 -48 -44 -62 -24 -38 C-12 -72 40 -70 48 -36 C78 -50 108 -24 90 -2 C118 6 108 32 82 30 Z" fill="${fill}"/>`;
  const tree = (x, y, s = 1) => G_(x, y, s, `<path d="M-6 0 C-3 -14 -4 -26 -2 -38 L4 -38 C4 -24 5 -10 8 0Z" fill="#8a5a2b"/><path d="M0 -30 C-32 -28 -36 -56 -18 -60 C-22 -88 10 -96 16 -74 C38 -78 42 -46 22 -40 C22 -30 10 -26 0 -30Z" fill="#4f9d4a" stroke="#2f6b33" stroke-width="3"/>`);
  const grass = (x, y) => `<path d="M${x - 10} ${y} q2 -14 -4 -22 q10 6 10 18 q2 -18 6 -26 q4 14 2 26 q6 -12 14 -16 q-6 10 -6 20Z" fill="#6fae4c"/>`;
  const meadow = (skyC = '#cdeeff', ground = '#a7d27e') => `${day(skyC)}<path d="M0 270 C140 220 260 260 400 236 C540 214 660 262 800 236 V500 H0Z" fill="#c3e29b"/><path d="M0 350 C200 318 420 372 800 330 V500 H0Z" fill="${ground}"/>${[[60, 466], [250, 488], [430, 462], [610, 490], [742, 448]].map(a => grass(...a)).join('')}`;
  const water = (top = 210, c1 = '#8fd4ee', c2 = '#2f8fc0', bed = '#b9a06e') => { const g = nid(); return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><path d="M0 ${top} C100 ${top - 10} 160 ${top + 10} 260 ${top} C380 ${top - 12} 480 ${top + 12} 600 ${top} C700 ${top - 10} 750 ${top + 8} 800 ${top} V500 H0Z" fill="url(#${g})"/><path d="M0 456 C160 436 300 470 460 452 C600 438 720 466 800 450 V500 H0Z" fill="${bed}"/>${[[90, 476], [214, 470], [388, 482], [560, 470], [700, 478]].map(([x, y], i) => `<path d="${blob(x, y, 20 - i % 3 * 4, 10, i * 7, 9)}" fill="#8f7c55"/>`).join('')}`; };

  /* =========================================================
     s4221 생태계의 구성 요소 [4과14-01]
     ========================================================= */
  const forestScene = () => `${day('#cdeeff')}${sun(716, 76)}${cloud(150, 78, .8)}<path d="M0 250 C120 190 240 240 360 200 C500 160 640 240 800 190 V500 H0Z" fill="#a9d48c"/>${tree(70, 262, 1.5)}${tree(200, 240, 1.1)}${tree(590, 250, 1.3)}${tree(742, 262, 1.6)}<path d="M0 320 C180 290 400 350 800 300 V500 H0Z" fill="#8fbf63"/><path d="M420 388 C460 360 640 362 690 396 C720 430 640 456 540 450 C440 446 390 416 420 388Z" fill="#74c3e6" stroke="#4f98bd" stroke-width="4"/><path d="M0 436 C160 414 300 470 470 476 C620 482 720 452 800 446 V500 H0Z" fill="#b08a5a"/>${G_(130, 418, .95, squirrel)}${G_(560, 428, .7, frog)}${G_(300, 454, .62, shiitake)}${G_(354, 462, .42, shiitake)}${G_(716, 396, .72, tit)}${grass(240, 420)}${grass(480, 366)}${grass(760, 470)}`;
  if (has('s4221')) {
    const hookArt = () => svg(forestScene(), '연못이 있는 숲에 여러 생물이 살고 있음');
    const FIRST = ['다람쥐, 나무 같은 생물만', '생물과 햇빛·물·흙까지 모두', '물과 흙만', '아직 잘 모르겠어요'];
    const ITEM = {
      oak: { nm: '참나무', at: [590, 250], draw: (x, y, s) => G_(x, y, s, `<path d="M-14 0 C-8 -26 -10 -50 -6 -70 L8 -70 C8 -46 10 -22 18 0Z" fill="#8a5a2b" stroke="#5a3718" stroke-width="3"/><path d="${blob(0, -100, 58, 46, 6, 15, .34)}" fill="#4f9d4a" stroke="#2f6b33" stroke-width="3"/>${G_(-20, -84, .4, acorn)}${G_(24, -96, .4, acorn)}`), live: true },
      mush: { nm: '버섯', at: [300, 454], draw: (x, y, s) => G_(x, y, s * .9, shiitake), live: true },
      soil: { nm: '흙', at: [440, 520], draw: (x, y, s) => G_(x, y, s, `<path d="${blob(0, -36, 64, 40, 12, 13, .3)}" fill="#8f6a42" stroke="#5f4326" stroke-width="3"/>${[[-26, -46], [4, -54], [28, -36], [-6, -28], [-34, -26], [20, -58]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="#5f4326"/>`).join('')}`), live: false },
      light: { nm: '햇빛', at: [716, 76], draw: (x, y, s) => G_(x, y - 40 * s, s, `<circle r="34" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -44 v-14" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="7"/>`).join('')}`), live: false },
    };
    const bin = (x, t, col) => `<g transform="translate(${x} 0)"><rect x="-166" y="250" width="332" height="220" rx="26" fill="#fff" stroke="${col}" stroke-width="7"/><rect x="-166" y="250" width="332" height="62" rx="26" fill="${col}"/><text y="294" font-size="36" text-anchor="middle" fill="#fff">${t}</text></g>`;
    function sort(k, p) {
      const it = ITEM[k], t = ease(seg(p, .2, .85));
      if (p < .12 && k === 'soil') return svg(`${forestScene()}<rect x="190" y="450" width="420" height="44" rx="22" fill="none" stroke="#ff5a36" stroke-width="8" stroke-dasharray="18 14"/>${chip(400, 485, '흙', 40)}`, '숲에서 흙 찾기');
      if (p < .12) return svg(`${forestScene()}<circle cx="${it.at[0]}" cy="${it.at[1] - (k === 'light' ? 0 : 50)}" r="86" fill="none" stroke="#ff5a36" stroke-width="8" stroke-dasharray="18 14"/>`, `숲에서 ${it.nm} 찾기`);
      const x = lerp(400, it.live ? 208 : 592, t), y = lerp(220, 440, t);
      return svg(`${day()}${bin(208, '생물 요소', '#3f9d4a')}${bin(592, '비생물 요소', '#4a7fb5')}${it.draw(x, y, .95)}${chip(x, p >= 1 ? 222 : y - 190, it.nm, 40)}`, `${it.nm}: ${it.live ? '생물' : '비생물'} 요소`);
    }
    const SW = ['움직이는 것 같아서', '자라는 것 같아서', '숲에 늘 있으니까', G];
    const LN = [['L', '생물 요소 (살아 있음)'], ['N', '비생물 요소 (살아 있지 않음)']];
    const sc = (k, btn, why) => ({ k, btn, q: `<em>${ITEM[k].nm}</em>은(는) 어느 쪽일까?`, picks: LN, whys: SW, go: '📦 나누어 담기', ans: [ITEM[k].live ? 'L' : 'N'], ms: 2800, play: p => sort(k, p), result: { name: ITEM[k].nm, what: ITEM[k].live ? '생물 요소' : '비생물 요소', note: why } });
    const SORT = [sc('oak', '🌳 참나무', '살아서 자라요'), sc('mush', '🍄 버섯', '식물은 아니지만 살아 있어요'), sc('light', '☀️ 햇빛', '살아 있지 않아요'), sc('soil', '🟤 흙', '살아 있지 않아도 생태계의 구성 요소')];
    // 강·바다 생태계
    const river = tags => `${day('#cdeeff')}${cloud(640, 60, .7)}${water(190)}${G_(96, 232, .85, cattail)}${G_(140, 240, .7, cattail)}${G_(640, 260, .9, heron, 1, -1)}<path d="M302 196 C330 180 370 184 384 198 C360 208 320 208 302 196Z" fill="#8a6a45" stroke="#5a4228" stroke-width="3"/><path d="M372 192 C372 176 392 172 398 184 L410 188 L398 192 C396 200 378 202 372 192Z" fill="#6b4f30"/>${eye(390, 182, 3)}${G_(230, 330, .9, fish())}${G_(470, 390, .7, fish('#8fa3b5', '#4a5b6b'))}${G_(110, 462, 1, weed())}${G_(720, 458, .9, weed('#3f8a5a'))}${tags ? `${chip(120, 60, '부들', 30)}${chip(344, 160, '오리', 30)}${chip(236, 388, '붕어', 30)}${chip(106, 444, '나사말', 28)}${chip(640, 90, '왜가리', 30)}` : ''}`;
    const sea = tags => { const g = nid(); return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0ee"/><stop offset="1" stop-color="#1d5f9a"/></linearGradient><rect width="800" height="500" fill="url(#${g})"/><path d="M0 420 C140 396 300 440 470 418 C620 400 720 436 800 420 V500 H0Z" fill="#e3cf98"/>${G_(120, 444, 1, coral)}${G_(196, 456, .7, coral)}${G_(420, 468, 1, starfish)}${G_(610, 462, 1, urchin)}${G_(712, 450, 1.1, weed('#2f8a5a'))}${G_(300, 190, 1, fish('#f2b134', '#9a6a10'))}${G_(520, 130, .7, fish('#e66a4a', '#8f2f18'))}${G_(600, 260, .8, fish('#f2b134', '#9a6a10'), 1, -1)}${tags ? `${chip(120, 306, '산호', 30)}${chip(420, 376, '불가사리', 30)}${chip(610, 376, '성게', 30)}${chip(300, 140, '물고기', 30)}` : ''}`; };
    function place(k, p) {
      const riverK = k === 'river', t = ease(seg(p, .2, .8));
      const panel = riverK ? `<g opacity="${f(t)}">${['물', '공기', '흙', '햇빛'].map((n, i) => `<rect x="${182 + i * 112}" y="16" width="100" height="56" rx="18" fill="#fff" stroke="#4a7fb5" stroke-width="5"/>${chip(232 + i * 112, 56, n, 32)}`).join('')}</g>` : '';
      return svg(`${riverK ? river(p >= 1) : sea(p >= 1)}${panel}${p >= 1 ? chip(400, 492, riverK ? '비생물 요소: 물·공기·흙·햇빛' : '생물 요소: 산호·불가사리·성게·물고기', 34, '#047857') : chip(riverK ? 400 : 190, 56, riverK ? '' : '바다 생태계', 36)}${p < 1 && riverK ? chip(690, 492, '강 생태계', 32) : ''}`, `${riverK ? '강' : '바다'} 생태계의 구성 요소`);
    }
    const PW = ['살아 있는지 따져 보니까', '물에 있으니까', '전에 본 적이 있어서', G];
    const PLACE = [
      { k: 'river', btn: '🏞️ 강 생태계', q: '강 생태계의 <em>비생물 요소</em>를 모은 것은?', picks: [['A', '부들, 붕어, 왜가리'], ['B', '물, 공기, 흙, 햇빛'], ['C', '오리, 나사말, 세균']], whys: PW, go: '🔎 찾아보기', ans: ['B'], ms: 3000, play: p => place('river', p), result: { name: '강 생태계', what: '물·공기·흙·햇빛이 비생물 요소', note: '세균처럼 눈에 안 보이는 생물도 있어요' } },
      { k: 'sea', btn: '🌊 바다 생태계', q: '바다 생태계의 <em>생물 요소</em>를 모은 것은?', picks: [['A', '물, 흙, 햇빛'], ['B', '모래, 파도, 공기'], ['C', '산호, 불가사리, 성게']], whys: PW, go: '🔎 찾아보기', ans: ['C'], ms: 3000, play: p => place('sea', p), result: { name: '바다 생태계', what: '산호·불가사리·성게는 생물 요소', note: '물·흙·햇빛은 비생물 요소' } },
    ];
    const bowl = () => svg(`${day('#f4ecdf')}<rect y="420" width="800" height="80" fill="#b98a5a"/><path d="M250 112 C150 160 140 340 240 420 H560 C660 340 650 160 550 112Z" fill="#cdeefb" stroke="#7fb8d4" stroke-width="7"/><path d="M196 190 C260 176 540 204 604 190 C650 300 600 390 545 414 H255 C200 390 150 300 196 190Z" fill="#8fd4ee"/><path d="M240 388 C330 372 470 400 560 388 C550 404 540 412 520 416 H280 C262 412 250 402 240 388Z" fill="#b9a06e"/>${G_(300, 396, .8, weed())}${G_(510, 396, .7, weed('#3f8a5a'))}${G_(420, 290, .9, fish('#f07a2a', '#a9480c'))}<path d="M250 112 H550" stroke="#7fb8d4" stroke-width="10" ${RJ}/>${sun(704, 96)}${chip(400, 476, '어항도 작은 생태계', 36)}`, '어항 생태계');
    const card = i => i === 0 ? sort('oak', 1) : i === 1 ? sort('soil', 1) : i === 2 ? hookArt() : bowl();
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>흙이나 햇빛</em>은 살아 있지 않으니까 생태계에서 빼야 해.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['생태계는 어떤 것을 통틀어 말했나요?'], why: '맞아요! 살아 있지 않은 <em>비생물 요소</em>도 생태계에 들어가요.', art: s => s ? sort('soil', 1) : talk('“흙은 생태계가', '아니야.”') },
      { q: '친구가 말해요. “<em>어항</em>은 너무 작아서 생태계가 될 수 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['어항 안에도 살아 있는 것과 아닌 것이 있어요.'], why: '맞아요! 화분, 어항처럼 <em>작은 생태계</em>도 있어요.', art: s => s ? bowl() : talk('“어항은 작아서', '생태계가 아니야.”') },
    ];
    const Q_PRAC = [
      { q: '어떤 곳에서 <em>서로 영향을 주고받는</em> 생물 요소와 비생물 요소를 통틀어 무엇이라고 할까요?', opts: ['생태계', '별자리', '태양계'], ans: '생태계', hints: ['정리 카드 3번을 떠올려요.'], why: '맞아요! <em>생태계</em>예요.', art: s => s ? hookArt() : note(['생물 요소 + 비생물 요소', '통틀어 무엇?']) },
      { q: '다음 중 <em>생물 요소</em>끼리 모은 것은?', opts: ['붕어, 부들, 세균', '물, 붕어, 공기', '햇빛, 흙, 물'], ans: '붕어, 부들, 세균', hints: ['모두 살아 있는 것을 골라요.'], why: '맞아요! 눈에 안 보이는 <em>세균</em>도 생물 요소예요.', art: s => s ? place('river', 1) : note(['살아 있는 것끼리!']) },
      { q: '바다 생태계에서 <em>물이 없어도</em> 생물이 살 수 있을까요?', opts: ['살 수 없어요', '아무 문제 없이 살아요'], ans: '살 수 없어요', keepOrder: true, cls: 'c2', hints: ['생물 요소는 비생물 요소의 영향을 받아요.'], why: '맞아요! 생물은 <em>비생물 요소</em>와 영향을 주고받으며 살아요.', art: s => s ? place('sea', 1) : note(['바다에 물이 없다면?']) },
    ];
    window.SROOM.add({
      id: 's4221', labStep: 2, reviewLabel: '🔍 생태계 조사 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 숲에는 다람쥐, 나무, 버섯이 살아요. <em>살아가려면</em> 또 무엇이 있어야 할까?`, sub: '숲, 강, 바다를 조사해 봐요!' }),
        S_.first({ art: hookArt, q: '<em>생태계</em>에는 어디까지 들어갈까요?', opts: FIRST }),
        S_.trials({ key: 'sort', head: '숲에서 찾은 것을 <em>둘로 나누어</em> 봐요.', art: k => k ? sort(k, 0) : hookArt(), thumb: k => thumbOf(sort(k, 1)), cases: SORT, after: conclude('살아 있는 것은 생물 요소, 햇빛·공기·물·흙처럼 살아 있지 않은 것은 비생물 요소예요.') }),
        S_.trials({ key: 'place', head: '<em>강</em>과 <em>바다</em>에는 무엇이 있을까요?', art: k => place(k || 'river', 0), thumb: k => thumbOf(place(k, 1)), cases: PLACE, after: conclude('숲, 강, 바다마다 사는 생물은 달라도 모두 생물 요소와 비생물 요소로 이루어져요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['동물, 식물처럼 살아 있는 것은 <em>생물 요소</em>예요.', '햇빛, 공기, 물, 흙처럼 살아 있지 않은 것은 <em>비생물 요소</em>예요.', '서로 영향을 주고받는 생물 요소와 비생물 요소를 통틀어 <em>생태계</em>라고 해요.', '생태계는 숲, 강, 바다처럼 큰 것도, <em>화분·어항</em>처럼 작은 것도 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '우리 집 둘레의 <em>생태계</em> 하나를 골라 무엇이 있는지 말해 봐요.', wonders: ['갯벌 생태계에는 누가 살까?', '사막에도 생태계가 있을까?', '화단에는 무엇이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 생태계 식구를 알아냈어요!`,
      qNames: { m0: '흙도 생태계?', m1: '작은 생태계', p0: '생태계', p1: '생물 요소', p2: '비생물의 영향' },
      preds: predsOf([['sort', SORT], ['place', PLACE]]),
      talk: ['화분 하나를 보며 생물 요소와 비생물 요소를 찾아볼까?', '“햇빛이 없으면 화분 생태계는 어떻게 될까?”'],
      limits: ['그림 속 생물은 한곳에 모아 그려서 실제 크기와 사는 모습이 달라요.', '비생물 요소인 공기는 눈에 보이지 않아요.'],
    });
  }

  /* =========================================================
     s4222 생산자·소비자·분해자 [4과14-01]
     ========================================================= */
  if (has('s4222')) {
    const hookArt = () => svg(`${meadow()}${sun(708, 74)}${G_(160, 400, 1.15, appleTree())}${G_(440, 440, 1, rabbit)}${G_(524, 446, .7, clover)}${G_(680, 440, .7, shiitake)}`, '사과나무, 토끼, 버섯');
    const FIRST = ['햇빛 등으로 스스로 만들어요', '죽은 생물을 분해해서 얻어요', '흙을 먹어서 얻어요', '아직 잘 모르겠어요'];
    const log = (crumble) => `<path d="M-130 -4 C-126 -52 -96 -60 -90 -58 L112 -52 C130 -48 138 -10 120 0 L-96 6 C-116 8 -128 4 -130 -4Z" fill="${crumble > .5 ? '#6b4a2c' : '#8a5a33'}" stroke="#4a2f18" stroke-width="4"/><path d="M116 -52 C136 -46 140 -10 122 0 C108 -6 104 -46 116 -52Z" fill="#d7b98a" stroke="#4a2f18" stroke-width="4"/><path d="M118 -40 C128 -32 128 -18 120 -12 M119 -32 q4 6 0 12" fill="none" stroke="#8a5a33" stroke-width="3"/><path d="M-96 -36 q60 -10 130 -4 M-80 -16 q70 8 150 -4" fill="none" stroke="#5a3718" stroke-width="4"/>${Array.from({ length: 14 }, (_, i) => `<path d="${blob(rnd(i * 3, 220) - 110, rnd(i * 7, 40) - 42, 9 * crumble, 6 * crumble, i, 8, .6)}" fill="#3f2a18"/>`).join('')}`;
    function how(k, p) {
      const t = ease(seg(p, .15, .85));
      let body, msg;
      if (k === 'apple') {
        body = `${meadow()}${sun(660, 92)}${p > .15 ? [0, 1, 2].map(i => `<path d="M${612 - i * 16} ${118 + i * 22} L${f(lerp(612 - i * 16, 450 - i * 30, t))} ${f(lerp(118 + i * 22, 176 + i * 40, t))}" stroke="#ffc928" stroke-width="7" stroke-dasharray="18 14" ${RJ}/>`).join('') : ''}${G_(340, 430, 1.35, appleTree(p > .15 ? t : 0))}`;
        msg = '햇빛 등을 이용해 스스로 양분을 만들어요';
      } else if (k === 'rabbit') {
        body = `${meadow()}${G_(360, 420, 1.6, rabbit)}${p > .15 ? G_(196, 430, 1.25 * (1 - .65 * t), clover) : ''}${G_(640, 446, 1, clover)}`;
        msg = '풀을 먹어서 양분을 얻어요';
      } else if (k === 'bird') {
        const dip = Math.sin(seg(p, .15, .8) * Math.PI * 3) * (p > .15 && p < .8 ? 1 : 0);
        body = `${meadow()}<path d="M0 352 C140 330 280 356 420 344 C440 343 470 352 490 350" fill="none" stroke="#8a5a2b" stroke-width="20" ${RJ}/><path d="M300 350 q40 -36 80 -34" fill="none" stroke="#8a5a2b" stroke-width="9" ${RJ}/>${G_(286, 340, 1.9, `<g transform="rotate(${f(Math.abs(dip) * 14)})">${bulbul}</g>`)}${[[446, 318], [470, 330], [452, 340]].map(([x, y], i) => p > .15 && t < (i + 1) / 3.2 ? `<circle cx="${x}" cy="${y}" r="13" fill="#d83a4a" stroke="#8f1f2c" stroke-width="3"/><circle cx="${x - 4}" cy="${y - 4}" r="3" fill="#ffb3bd"/>` : '').join('')}`;
        msg = '열매나 곤충을 먹어서 양분을 얻어요';
      } else {
        body = `${meadow('#cfe3d6', '#7fa160')}${G_(400, 420, 1.7, log(t))}${G_(300, 336, .5 + .35 * t, shiitake)}${G_(360, 336, .25 + .3 * t, shiitake)}${G_(470, 342, .3 + .4 * t, shiitake)}`;
        msg = '죽은 생물을 분해해 양분을 얻어요';
      }
      return svg(`${body}${p >= 1 ? chip(400, 484, msg, 36, '#047857') : ''}`, `${{ apple: '사과나무', rabbit: '토끼', bird: '직박구리', mush: '버섯' }[k]}가 양분을 얻는 방법`);
    }
    const W3 = [['M', '스스로 만들어요'], ['E', '다른 생물을 먹어요'], ['D', '죽은 생물을 분해해요']];
    const HW = ['사는 곳을 보니까', '먹는 모습을 본 적이 있어서', '입이 있는지 생각해서', G];
    const HOW = [
      { k: 'apple', btn: '🍎 사과나무', q: '<em>사과나무</em>는 양분을 어떻게 얻을까?', picks: W3, whys: HW, go: '🔎 지켜보기', ans: ['M'], ms: 3600, play: p => how('apple', p), result: { name: '사과나무', what: '스스로 양분을 만들어요', note: '생산자' } },
      { k: 'rabbit', btn: '🐇 토끼', q: '<em>토끼</em>는 양분을 어떻게 얻을까?', picks: W3, whys: HW, go: '🔎 지켜보기', ans: ['E'], ms: 3600, play: p => how('rabbit', p), result: { name: '토끼', what: '다른 생물(풀)을 먹어요', note: '소비자' } },
      { k: 'bird', btn: '🐦 직박구리', q: '<em>직박구리</em>는 양분을 어떻게 얻을까?', picks: W3, whys: HW, go: '🔎 지켜보기', ans: ['E'], ms: 3600, play: p => how('bird', p), result: { name: '직박구리', what: '열매·곤충을 먹어요', note: '소비자' } },
      { k: 'mush', btn: '🍄 버섯', q: '<em>버섯</em>은 양분을 어떻게 얻을까?', picks: W3, whys: HW, go: '🔎 지켜보기', ans: ['D'], ms: 3600, play: p => how('mush', p), result: { name: '버섯', what: '죽은 생물을 분해해요', note: '분해자' } },
    ];
    const leaf = (x, y, a, c, s = 1) => `<path transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${s})" d="M-22 0 C-10 -16 14 -14 24 0 C12 14 -10 14 -22 0Z M-28 2 L18 0" fill="${c}" stroke="#7a4a18" stroke-width="2.4" ${RJ}/>`;
    function gone(k, p) {
      const t = ease(seg(p, .2, .9));
      if (k === 'nodecomp') {
        const n = 26 + Math.round(t * 190);
        const leaves = Array.from({ length: n }, (_, i) => leaf(rnd(i * 7, 760) + 20, 470 - rnd(i * 13, 46 + (i / 216) * 250), rnd(i * 29, 360), ['#c98a2e', '#a9641f', '#d9a441', '#8f5a20'][i % 4], 1.1)).join('');
        return svg(`${day('#dcefe0')}${tree(110, 380, 2.6)}${tree(690, 372, 2.9)}<path d="M0 420 H800 V500 H0Z" fill="#8a7049"/>${leaves}${chip(400, 56, p > .2 ? '분해자가 없는 숲 (상상)' : '숲속의 낙엽', 36)}${p >= 1 ? chip(400, 486, '낙엽과 죽은 생물이 계속 쌓여요', 36, '#047857') : ''}`, '분해자가 없다면');
      }
      const o = 1 - t;
      return svg(`${meadow('#e3eef2', t > .5 ? '#b9a57c' : '#a7d27e')}<g opacity="${f(o)}">${G_(130, 410, 1, appleTree())}${[[300, 452], [360, 470], [520, 462]].map(([x, y]) => G_(x, y, .8, clover)).join('')}</g>${G_(430, 420, .95, rabbit, 1 - seg(p, .55, .95) * .75)}${G_(650, 420, 1.2, hawk, 1 - seg(p, .7, 1) * .7, -1)}${chip(400, 56, p > .2 ? '생산자가 없다면 (상상)' : '풀밭 생태계', 36)}${p >= 1 ? chip(400, 486, '소비자도 먹이를 구하기 어려워져요', 36, '#047857') : ''}`, '생산자가 없다면');
    }
    const GONE = [
      { k: 'nodecomp', btn: '🍂 분해자가 없다면', q: '버섯·곰팡이·세균 같은 <em>분해자</em>가 없다면 숲은?', picks: [['P', '낙엽과 죽은 생물이 계속 쌓여요'], ['C', '더 깨끗해져요'], ['S', '아무것도 달라지지 않아요']], whys: ['누가 치우는지 생각해서', '곰팡이는 더러우니까', '낙엽은 저절로 없어질 것 같아서', G], go: '⏳ 여러 해 보내기', ans: ['P'], ms: 4800, play: p => gone('nodecomp', p), result: { name: '분해자가 없다면', what: '죽은 생물이 계속 쌓여요', note: '분해된 양분은 다시 식물이 써요' } },
      { k: 'noprod', btn: '🌱 생산자가 없다면', q: '풀과 나무 같은 <em>생산자</em>가 없다면 토끼와 매는?', picks: [['O', '아무 상관 없어요'], ['H', '먹이를 구하기 어려워져요'], ['M', '더 많이 늘어나요']], whys: ['토끼가 풀을 먹으니까', '매는 풀을 안 먹으니까', '동물은 스스로 움직이니까', G], go: '⏳ 지켜보기', ans: ['H'], ms: 4800, play: p => gone('noprod', p), result: { name: '생산자가 없다면', what: '소비자도 살기 어려워져요', note: '풀을 안 먹는 매까지 영향을 받아요' } },
    ];
    const roles = () => svg(`${day('#f2fbee')}${[['생산자', '#3f9d4a', 140], ['소비자', '#d9822b', 400], ['분해자', '#8a5a33', 660]].map(([n, c, x]) => `<rect x="${x - 118}" y="40" width="236" height="420" rx="26" fill="#fff" stroke="${c}" stroke-width="7"/><rect x="${x - 118}" y="40" width="236" height="66" rx="26" fill="${c}"/><text x="${x}" y="86" font-size="38" text-anchor="middle" fill="#fff">${n}</text>`).join('')}${G_(140, 300, .66, appleTree())}${G_(140, 420, 1, clover)}${G_(400, 300, .8, rabbit)}${G_(394, 420, 1, bulbul)}${G_(660, 292, .8, shiitake)}${G_(660, 420, 1, `<path d="${blob(0, -40, 62, 42, 3, 14, .2)}" fill="#f6dfa6" stroke="#b7792f" stroke-width="5"/>${[[-24, -46, 17], [20, -30, 13], [14, -58, 9]].map(([x, y, r]) => `<path d="${blob(x, y, r, r, x, 11, .4)}" fill="#7ea08f" stroke="#f4f7f2" stroke-width="4"/>`).join('')}`)}`, '생산자, 소비자, 분해자');
    const cycle = () => { const arrow = d => `<path d="${d}" fill="none" stroke="#f5a623" stroke-width="10" ${RJ}/>`; return svg(`${day('#f2fbee')}${G_(400, 214, .72, appleTree())}${G_(640, 420, .85, rabbit)}${G_(160, 420, .9, shiitake)}${arrow('M494 130 C580 150 630 200 640 256 m-18 -16 l18 18 l14 -22')}${arrow('M556 420 C460 456 340 456 262 424 m26 -4 l-28 4 l14 24')}${arrow('M150 262 C170 180 230 130 306 124 m-24 -18 l26 18 l-24 20')}${chip(400, 258, '생산자', 34)}${chip(640, 470, '소비자', 34)}${chip(160, 470, '분해자', 34)}${chip(400, 420, '죽은 생물', 30)}${chip(180, 150, '양분', 30)}`, '분해자가 돌려준 양분을 생산자가 이용'); };
    const card = i => i === 0 ? how('apple', 1) : i === 1 ? how('rabbit', 1) : i === 2 ? how('mush', 1) : cycle();
    const Q_MYTH = [
      { q: '친구가 말해요. “버섯은 땅이나 나무에서 자라니까 <em>생산자</em>야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['버섯은 양분을 스스로 만들었나요?'], why: '맞아요! 버섯은 스스로 양분을 못 만드는 <em>분해자</em>예요.', art: s => s ? how('mush', 1) : talk('“버섯은', '생산자야.”') },
      { q: '친구가 말해요. “곰팡이와 세균은 <em>해롭기만</em> 해서 없는 게 나아.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['분해자가 없던 숲을 떠올려요.'], why: '맞아요! <em>분해자</em>가 있어야 죽은 생물이 분해돼요.', art: s => s ? gone('nodecomp', 1) : talk('“곰팡이는 다', '없어져야 해.”') },
    ];
    const Q_PRAC = [
      { q: '<em>생산자</em>끼리 모은 것은?', opts: ['사과나무, 토끼풀', '토끼, 직박구리', '곰팡이, 사과나무'], ans: '사과나무, 토끼풀', hints: ['스스로 양분을 만드는 생물이에요.'], why: '맞아요! <em>식물</em>은 생산자예요.', art: s => s ? roles() : note(['생산자는 누구?']) },
      { q: '다른 생물을 <em>먹어서</em> 양분을 얻는 생물은?', opts: ['소비자', '생산자', '분해자'], ans: '소비자', hints: ['토끼와 직박구리의 역할이에요.'], why: '맞아요! <em>소비자</em>예요.', art: s => s ? how('bird', 1) : note(['다른 생물을 먹는', '생물은?']) },
      { q: '<em>죽은 생물을 분해</em>해 양분을 얻는 생물은?', opts: ['곰팡이, 세균, 버섯', '배추, 감나무', '개미, 참새'], ans: '곰팡이, 세균, 버섯', hints: ['4-1에서 배운 균류와 세균!'], why: '맞아요! <em>분해자</em>예요.', art: s => s ? roles() : note(['분해자는 누구?']) },
    ];
    window.SROOM.add({
      id: 's4222', labStep: 2, reviewLabel: '🔍 양분 얻는 모습 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 토끼는 풀을 먹어요. 그럼 <em>사과나무와 버섯</em>은 무엇을 먹고 살까?`, sub: '양분을 얻는 방법을 지켜봐요!' }),
        S_.first({ art: hookArt, q: '<em>버섯</em>은 양분을 어떻게 얻을까요?', opts: FIRST }),
        S_.trials({ key: 'how', head: '생물은 <em>양분</em>을 어떻게 얻을까요?', art: k => k ? how(k, 0) : hookArt(), thumb: k => thumbOf(how(k, 1)), cases: HOW, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${roles()}</div>`)); conclude('스스로 만드는 생산자, 먹어서 얻는 소비자, 분해해서 얻는 분해자로 나눌 수 있어요.')(done); } }),
        S_.trials({ key: 'gone', head: '한 무리가 <em>사라진다면</em> 어떻게 될까요?', art: k => gone(k || 'nodecomp', 0), thumb: k => thumbOf(gone(k, 1)), cases: GONE, after: conclude('생산자, 소비자, 분해자는 모두 생태계에서 꼭 필요한 역할을 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['스스로 양분을 만드는 생물은 <em>생산자</em>예요.', '다른 생물을 먹어서 양분을 얻는 생물은 <em>소비자</em>예요.', '죽은 생물을 분해해 양분을 얻는 생물은 <em>분해자</em>예요.', '분해자가 분해한 양분은 다시 <em>생산자</em>가 써요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>버섯</em>이 생태계에서 하는 일을 말해 봐요.', wonders: ['벌레 잡는 식물은 어느 쪽일까?', '지렁이는 무슨 일을 할까?', '우리 화단의 분해자는?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 생산자·소비자·분해자를 알아냈어요!`,
      qNames: { m0: '버섯의 역할', m1: '분해자의 필요', p0: '생산자', p1: '소비자', p2: '분해자' },
      preds: predsOf([['how', HOW], ['gone', GONE]]),
      talk: ['저녁 반찬에 있는 생물이 생산자인지 소비자인지 함께 말해 볼까?', '“낙엽을 치우는 청소부가 숲에도 있다면 누굴까?”'],
      limits: ['‘사라진다면’은 생각해 보는 상상이에요. 실제 생태계는 훨씬 많은 생물이 서로 얽혀 있어요.', '식물이 양분을 만드는 자세한 방법은 나중에 배워요.'],
    });
  }

  /* =========================================================
     s4223 먹이사슬과 먹이그물 [4과14-02]
     ========================================================= */
  if (has('s4223')) {
    // 이름: [그림, x, y(발밑), 크기]
    const NODE = { rice: ['벼', rice, 92, 438, .9], nut: ['참나무 열매', acorns, 704, 436, 1.1], hop: ['메뚜기', hopper, 298, 446, .92], rat: ['쥐', mouse, 534, 408, .95], frog: ['개구리', frog, 118, 260, .9], tit: ['박새', tit, 330, 268, 1.05], snake: ['뱀', snake, 650, 260, .9], hawk: ['매', hawk, 420, 134, .82] };
    const LINK = [['rice', 'hop'], ['rice', 'tit'], ['rice', 'rat'], ['nut', 'rat'], ['hop', 'frog'], ['hop', 'tit'], ['hop', 'rat'], ['hop', 'snake'], ['hop', 'hawk'], ['frog', 'snake'], ['frog', 'hawk'], ['rat', 'snake'], ['rat', 'hawk'], ['tit', 'snake'], ['tit', 'hawk'], ['snake', 'hawk']];
    const center = k => [NODE[k][2], NODE[k][3] - (k === 'rice' ? 50 : k === 'hawk' ? 56 : 30)];
    // 먹히는 쪽 → 먹는 쪽
    function arrow(a, b, t = 1, col = '#f59e0b', w = 6, cut = 52) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
      const s = [a[0] + ux * cut, a[1] + uy * cut], e = [b[0] - ux * cut, b[1] - uy * cut];
      const m = [lerp(s[0], e[0], t), lerp(s[1], e[1], t)];
      const head = t >= 1 ? `<path d="M${f(e[0] + ux * 12)} ${f(e[1] + uy * 12)} L${f(e[0] - ux * 10 - uy * w * 1.6)} ${f(e[1] - uy * 10 + ux * w * 1.6)} L${f(e[0] - ux * 10 + uy * w * 1.6)} ${f(e[1] - uy * 10 - ux * w * 1.6)}Z" fill="${col}"/>` : '';
      return t > 0 ? `<path d="M${s.map(f)} L${m.map(f)}" stroke="${col}" stroke-width="${w}" ${RJ}/>${head}` : '';
    }
    const CHAIN = ['rice', 'hop', 'frog', 'snake', 'hawk'];
    const CP = [[82, 340], [238, 362], [398, 332], [552, 346], [716, 336]];
    const chainNode = (k, i, o = 1) => `${G_(CP[i][0], CP[i][1] + (k === 'hawk' ? 20 : 0), (k === 'rice' ? 1 : k === 'snake' ? .78 : .9), NODE[k][1], o)}${chip(CP[i][0], 420, NODE[k][0], 32)}`;
    const chainMid = i => [CP[i][0], CP[i][1] - (i === 4 ? 40 : 40)];
    const fieldBg = () => meadow('#dff2ff', '#bcd97f');
    function chain(n, t = 1) {
      // n: 이어진 고리 수
      return `${CHAIN.map((k, i) => i <= n ? chainNode(k, i) : `<circle cx="${CP[i][0]}" cy="${CP[i][1] - 30}" r="42" fill="#fff" fill-opacity=".6" stroke="#8aa56a" stroke-width="4" stroke-dasharray="9 10"/>${chip(CP[i][0], CP[i][1] - 16, '?', 44)}`).join('')}${Array.from({ length: n }, (_, i) => arrow(chainMid(i), chainMid(i + 1), i === n - 1 ? t : 1, '#f59e0b', 7, 56)).join('')}`;
    }
    const hookArt = () => svg(`${fieldBg()}${sun(86, 74)}${G_(96, 440, 1.3, rice)}${G_(170, 456, 1, rice)}${G_(270, 440, 1.2, hopper)}${G_(442, 430, 1.25, frog)}${G_(626, 440, 1.15, snake, 1, -1)}<path d="M640 200 q40 -10 90 4" fill="none" stroke="#8a5a2b" stroke-width="14" ${RJ}/>${G_(690, 196, 1.1, hawk, 1, -1)}`, '벼, 메뚜기, 개구리, 뱀, 매');
    const FIRST = ['매에게는 아무 일도 없어요', '매도 살기 어려워질 수 있어요', '매가 더 많아져요', '아직 잘 모르겠어요'];
    const link = (i, p) => svg(`${fieldBg()}${chain(p < .15 ? i : i + 1, ease(seg(p, .3, .85)))}${chip(400, 70, p >= 1 ? `${NODE[CHAIN[i]][0]} → ${NODE[CHAIN[i + 1]][0]}` : `${NODE[CHAIN[i]][0]} 다음은?`, 42)}${p >= 1 ? chip(400, 476, '화살표: 먹히는 생물 → 먹는 생물', 34, '#047857') : ''}`, `먹이사슬: ${NODE[CHAIN[i]][0]} 다음`);
    const CW = ['생김새를 보니까', '전에 본 적이 있어서', '몸 크기를 생각해서', G];
    const lk = (i, opts, ans) => ({ k: 'c' + i, btn: `${i + 1}번째 고리`, q: `<em>${NODE[CHAIN[i]][0]}</em>을(를) 먹는 것은 누구일까?`, picks: opts, whys: CW, go: '🔗 이어 보기', ans: [ans], ms: 3000, play: p => link(i, p), result: { name: `${NODE[CHAIN[i]][0]} 다음`, what: `${NODE[CHAIN[i + 1]][0]}`, note: `${NODE[CHAIN[i]][0]} → ${NODE[CHAIN[i + 1]][0]}` } });
    const CHAINS = [lk(0, [['frog', '개구리'], ['hop', '메뚜기'], ['hawk', '매']], 'hop'), lk(1, [['frog', '개구리'], ['rice', '벼'], ['nut', '참나무 열매']], 'frog'), lk(2, [['hop', '메뚜기'], ['rice', '벼'], ['snake', '뱀']], 'snake'), lk(3, [['hawk', '매'], ['frog', '개구리'], ['rice', '벼']], 'hawk')];
    // 먹이그물
    function web(t = 1, gone = 0, mark = null) {
      const lines = LINK.map(([a, b], i) => { const dead = gone && (a === 'frog' || b === 'frog'); const u = clamp(t * LINK.length - i); return `<g opacity="${f(dead ? 1 - gone * .94 : 1)}">${arrow(center(a), center(b), u, mark && b === mark && a !== 'frog' && gone >= 1 ? '#16a34a' : '#e8892b', mark && b === mark && a !== 'frog' && gone >= 1 ? 8 : 4, 46)}</g>`; }).join('');
      const nodes = Object.keys(NODE).map(k => { const [nm, d, x, y, s] = NODE[k]; const o = gone && k === 'frog' ? 1 - gone * .85 : 1; return `${G_(x, y, s, d, o)}<g opacity="${f(o)}">${chip(x, k === 'hawk' ? y + 30 : y + 34, nm, 28)}</g>`; }).join('');
      return `${day('#eef8e4')}${lines}${nodes}`;
    }
    function lose(k, p) {
      const g = ease(seg(p, .2, .6));
      if (k === 'chain') {
        const dim = g;
        return svg(`${fieldBg()}${CHAIN.map((n, i) => `${i === 2 ? chainNode(n, i, 1 - dim * .85) : i > 2 ? chainNode(n, i, 1 - seg(p, .55, .95) * .55) : chainNode(n, i)}`).join('')}${[0, 1, 2, 3].map(i => `<g opacity="${f((i === 1 || i === 2) ? 1 - dim * .9 : 1)}">${arrow(chainMid(i), chainMid(i + 1), 1, '#f59e0b', 7, 56)}</g>`).join('')}${p > .2 ? `<path d="M360 270 L436 350 M436 270 L360 350" stroke="#e0433a" stroke-width="12" ${RJ}/>` : ''}${chip(400, 70, '먹이사슬 하나뿐인 곳', 38)}${p >= 1 ? chip(400, 476, '뱀은 먹이가 없어 살기 어려워져요', 34, '#047857') : ''}`, '먹이사슬에서 개구리가 사라지면');
      }
      return svg(`${web(1, g, 'snake')}${g > 0 ? `<path d="M80 190 L156 266 M156 190 L80 266" stroke="#e0433a" stroke-width="12" ${RJ} opacity="${f(g)}"/>` : ''}${chip(130, 40, '먹이그물', 36)}${p >= 1 ? chip(662, 44, '뱀은 다른 먹이를', 30, '#047857') + chip(662, 82, '먹을 수 있어요', 30, '#047857') : ''}`, '먹이그물에서 개구리가 사라지면');
    }
    const LW = ['화살표를 따라가 보니까', '뱀은 힘이 세니까', '개구리만 좋아할 것 같아서', G];
    const LOSE = [
      { k: 'chain', btn: '⛓️ 사슬 하나일 때', q: '벼→메뚜기→개구리→뱀→매. <em>개구리</em>가 사라지면 뱀은?', picks: [['O', '다른 먹이를 바로 먹어요'], ['H', '먹이가 없어 살기 어려워져요'], ['M', '더 많이 늘어요']], whys: LW, go: '✖️ 개구리 빼기', ans: ['H'], ms: 4400, play: p => lose('chain', p), result: { name: '먹이사슬에서', what: '뱀은 살기 어려워져요', note: '매도 차례로 영향을 받아요' } },
      { k: 'web', btn: '🕸️ 그물일 때', q: '여러 먹이가 얽힌 곳에서 <em>개구리</em>가 사라지면 뱀은?', picks: [['O', '다른 먹이를 먹을 수 있어요'], ['H', '아무것도 못 먹어요'], ['P', '풀을 먹기 시작해요']], whys: LW, go: '✖️ 개구리 빼기', ans: ['O'], ms: 4400, play: p => lose('web', p), result: { name: '먹이그물에서', what: '뱀은 메뚜기·쥐·박새를 먹을 수 있어요', note: '복잡할수록 안정적이에요' } },
    ];
    const webArt = () => svg(web(1), '먹이그물');
    const chainArt = () => svg(`${fieldBg()}${chain(4)}${chip(400, 70, '먹이사슬', 42)}`, '먹이사슬');
    const card = i => i === 0 ? chainArt() : i === 1 ? link(0, 1) : i === 2 ? webArt() : lose('web', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>먹이사슬 하나</em>만 있는 곳이 그물처럼 얽힌 곳보다 더 안전해.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['개구리를 뺐을 때를 견주어 봐요.'], why: '맞아요! <em>먹이그물</em>은 다른 먹이가 있어 더 안정적이에요.', art: s => s ? lose('web', 1) : talk('“사슬 하나가', '더 안전해.”') },
      { q: '친구가 말해요. “화살표는 <em>먹는 쪽에서 먹히는 쪽</em>으로 그려.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['벼에서 메뚜기로 화살표가 갔어요.'], why: '맞아요! <em>먹히는 생물에서 먹는 생물</em> 쪽으로 그려요.', art: s => s ? chainArt() : talk('“화살표는 먹는', '쪽에서 시작해.”') },
    ];
    const Q_PRAC = [
      { q: '여러 개의 먹이사슬이 <em>그물처럼 얽힌</em> 것은?', opts: ['먹이그물', '먹이사슬', '생산자'], ans: '먹이그물', hints: ['이름에 모양이 들어 있어요.'], why: '맞아요! <em>먹이그물</em>이에요.', art: s => s ? webArt() : note(['그물처럼 얽히면?']) },
      { q: '알맞게 이은 <em>먹이사슬</em>은?', opts: ['벼 → 메뚜기 → 개구리', '개구리 → 메뚜기 → 벼', '메뚜기 → 벼 → 개구리'], ans: '벼 → 메뚜기 → 개구리', hints: ['생산자에서 시작해요.'], why: '맞아요! <em>먹히는 쪽에서 먹는 쪽</em>으로 이어요.', art: s => s ? chainArt() : note(['벼 · 메뚜기 · 개구리']) },
      { q: '생태계에서 벼가 <em>모두 사라지면</em> 벼를 먹던 메뚜기는?', opts: ['먹이가 줄어 살기 어려워져요', '아무 영향이 없어요'], ans: '먹이가 줄어 살기 어려워져요', keepOrder: true, cls: 'c2', hints: ['메뚜기는 무엇을 먹었나요?'], why: '맞아요! 메뚜기를 먹는 생물까지 <em>차례로 영향</em>을 받아요.', art: s => s ? chainArt() : note(['벼가 사라지면?']) },
    ];
    window.SROOM.add({
      id: 's4223', labStep: 2, reviewLabel: '🔍 먹이사슬 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 들판의 생물은 서로 <em>먹고 먹혀요</em>. 누가 누구를 먹을까?`, sub: '고리를 하나씩 이어 봐요!' }),
        S_.first({ art: hookArt, q: '들판의 <em>벼가 모두 사라지면</em> 매는 어떻게 될까요?', opts: FIRST }),
        S_.trials({ key: 'chain', head: '<em>벼</em>부터 고리를 하나씩 이어 봐요.', art: k => k ? link(+k.slice(1), 0) : svg(`${fieldBg()}${chain(0)}`, '벼부터 잇기'), thumb: k => thumbOf(link(+k.slice(1), 1)), cases: CHAINS, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${chainArt()}</div>`)); conclude('먹고 먹히는 관계를 사슬처럼 이은 것이 먹이사슬이에요.')(done); } }),
        S_.trials({ key: 'lose', head: '실제로는 먹이가 <em>여러 가지</em>예요. 개구리가 사라진다면?', art: k => k === 'chain' ? lose('chain', 0) : lose('web', 0), thumb: k => thumbOf(lose(k, 1)), cases: LOSE, after: conclude('여러 먹이사슬이 그물처럼 얽힌 먹이그물은 한 생물이 줄어도 다른 먹이가 있어 더 안정적이에요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['먹고 먹히는 관계가 사슬처럼 이어진 것이 <em>먹이사슬</em>이에요.', '화살표는 <em>먹히는 생물에서 먹는 생물</em> 쪽으로 그려요.', '여러 먹이사슬이 그물처럼 얽힌 것이 <em>먹이그물</em>이에요.', '먹이그물이 <em>복잡할수록</em> 생태계가 더 안정적으로 유지돼요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>먹이그물</em>이 먹이사슬보다 안정적인 까닭을 말해 봐요.', wonders: ['바다의 먹이사슬은 어떻게 생겼을까?', '매를 먹는 생물도 있을까?', '사람은 어디에 들어갈까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 먹이그물을 알아냈어요!`,
      qNames: { m0: '사슬과 그물', m1: '화살표 방향', p0: '먹이그물', p1: '먹이사슬 잇기', p2: '벼가 사라지면' },
      preds: predsOf([['chain', CHAINS], ['lose', LOSE]]),
      talk: ['바다 생물 카드 몇 장으로 먹이사슬을 함께 이어 볼까?', '“모기가 다 사라지면 누가 곤란할까?”'],
      limits: ['그림은 몇 가지 생물만 골라 그린 모형이에요. 실제 먹이 관계는 훨씬 복잡해요.', '몸이 크다고 언제나 작은 생물을 먹는 것은 아니에요.', '먹이그물에서도 생물이 사라지면 여러 생물이 영향을 받아요.'],
    });
  }

  /* =========================================================
     s4224 인간 활동과 생태계 [4과14-03]
     ========================================================= */
  if (has('s4224')) {
    const seaBg = () => { const g = nid(); return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcf2"/><stop offset="1" stop-color="#1d5f9a"/></linearGradient><rect width="800" height="500" fill="url(#${g})"/><path d="M0 440 C160 414 320 462 480 440 C620 422 730 458 800 440 V500 H0Z" fill="#d9c48c"/>${G_(110, 462, .9, coral)}${G_(700, 470, 1, weed('#2f8a5a'))}${[[150, 90], [180, 130], [640, 84], [666, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#e6f8ff" stroke-width="3"/>`).join('')}`; };
    const hookArt = () => svg(`${seaBg()}${G_(380, 244, 1.55, turtle + bag)}`, '목에 비닐봉지가 걸린 바다거북');
    const FIRST = ['바닷속에서 저절로 생겼어요', '사람이 버린 것이 바다로 갔어요', '물고기가 만들었어요', '아직 잘 모르겠어요'];
    const car = (x, y, c) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-52 0 V-20 Q-50 -28 -38 -28 L-24 -46 Q-20 -50 -14 -50 H18 Q24 -50 28 -46 L42 -28 Q54 -26 54 -16 V0Z" fill="${c}" stroke="#334155" stroke-width="3.5"/><path d="M-18 -44 H0 V-30 H-28Z M6 -44 H18 L32 -30 H6Z" fill="#dbeafe"/><circle cx="-28" cy="2" r="12" fill="#1f2937"/><circle cx="30" cy="2" r="12" fill="#1f2937"/><circle cx="-28" cy="2" r="4" fill="#cbd5e1"/><circle cx="30" cy="2" r="4" fill="#cbd5e1"/></g>`;
    const factory = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-90 0 V-70 L-50 -96 V-70 L-10 -96 V-70 L30 -96 V0Z" fill="#c9ced8" stroke="#5b6472" stroke-width="4"/><path d="M38 0 V-150 H68 V0Z" fill="#b6bcc8" stroke="#5b6472" stroke-width="4"/><path d="M38 -130 H68 M38 -112 H68" stroke="#e66a4a" stroke-width="7"/>${[-70, -36, -2].map(u => `<rect x="${u}" y="-48" width="20" height="24" fill="#fde68a" stroke="#5b6472" stroke-width="3"/>`).join('')}</g>`;
    const puff = (x, y, s, o) => `<path d="${blob(x, y, 34 * s, 24 * s, Math.round(x), 12, .4)}" fill="#6b6660" opacity="${f(o)}"/>`;
    function poll(k, p) {
      const t = ease(seg(p, .2, .85));
      let body, msg, title;
      if (k === 'air') {
        const smoke = p > .2 ? Array.from({ length: 16 }, (_, i) => { const u = (i / 16); return u < t ? puff(198 - u * 40 + rnd(i, 60) + u * 300, 126 - u * 60 + rnd(i * 3, 30), .7 + u * 1.3, .55) : ''; }).join('') : '';
        const haze = `<rect width="800" height="300" fill="#8a7a55" opacity="${f(t * .35)}"/>`;
        const rain = p > .55 ? Array.from({ length: 22 }, (_, i) => `<path d="M${f(rnd(i * 9, 360) + 420)} ${f(150 + rnd(i * 5 + 3, 190))} l-6 18" stroke="#7a8f3a" stroke-width="5" ${RJ}/>`).join('') : '';
        body = `${meadow('#bfe6fb', '#a7d27e')}${haze}${factory(150, 320)}${car(250, 372, '#e66a4a')}${car(360, 372, '#4a7fb5')}${smoke}${rain}<path d="M460 420 C520 396 700 400 800 420 V470 C700 452 560 452 460 470Z" fill="#74c3e6"/>${G_(620, 456, .55, fish(), 1 - t * .9)}${tree(520, 380, 1.3)}${tree(720, 372, 1.5)}${G_(660, 120, .9, tit, 1 - t * .95)}${G_(540, 156, .7, tit, 1 - t * .95)}`;
        msg = '공기가 더러워지고, 비에 섞여 물과 흙까지'; title = '자동차·공장의 매연';
      } else if (k === 'water') {
        const dirty = `<path d="M0 232 C200 214 420 252 800 226 V500 H0Z" fill="#6b6a3a" opacity="${f(t * .6)}"/>`;
        body = `${day('#cdeeff')}${factory(120, 214)}${water(226)}${G_(300, 350, .95, fish(), 1 - seg(p, .5, .9))}${G_(520, 396, .8, fish('#8fa3b5', '#4a5b6b'), 1 - seg(p, .55, .95))}${G_(640, 320, .7, fish(), 1 - seg(p, .45, .85) * .35)}${G_(420, 460, 1, weed(), 1 - t * .8)}${G_(700, 456, .9, weed(), 1 - t * .8)}${dirty}<path d="M174 194 H232 V230" fill="none" stroke="#7a8290" stroke-width="22"/>${p > .2 ? `<path d="M232 240 C236 270 ${f(236 + t * 90)} 280 ${f(250 + t * 180)} ${f(290 + t * 30)}" fill="none" stroke="#4d4a22" stroke-width="${f(12 + t * 20)}" ${RJ} opacity=".8"/>` : ''}`;
        msg = '물이 더러워져 물에 사는 생물이 줄어요'; title = '공장·집의 더러운 물';
      } else {
        const trash = Array.from({ length: 14 }, (_, i) => { if (i / 14 >= t) return ''; const x = 56 + ((i * 5) % 14) * 52 + rnd(i * 11, 16), y = 384 + rnd(i * 7, 76); return i % 3 === 0 ? `<path d="${blob(x, y, 30, 18, i, 10, .7)}" fill="#e5e9ef" stroke="#7a8290" stroke-width="3"/>` : i % 3 === 1 ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${i * 37 % 70 - 35})" ${RJ}><path d="M-26 -10 H14 L22 -6 H32 V6 H22 L14 10 H-26 Q-32 0 -26 -10Z" fill="#bfe3ff" stroke="#3f7fb5" stroke-width="3"/><rect x="-14" y="-10" width="18" height="20" fill="#e66a4a"/></g>` : `<path d="M${f(x - 18)} ${f(y - 8)} h30 l8 22 h-30Z" fill="#c9a15e" stroke="#7a5a22" stroke-width="3" ${RJ}/>`; }).join('');
        body = `${meadow('#cdeeff', t > .5 ? '#a98f62' : '#9fcf72')}${[[130, 440], [280, 470], [500, 452], [660, 472]].map(([x, y]) => `<g transform="translate(${x} ${y}) skewX(${f(t * -26)}) scale(1 ${f(1 - t * .55)})">${clover}</g>`).join('')}${G_(390, 430, .7, hopper, 1 - t)}${G_(590, 400, .6, mouse, 1 - t * .9)}${p > .2 && p < .9 ? Array.from({ length: 30 }, (_, i) => `<circle cx="${f(120 + rnd(i * 7, 560))}" cy="${f(240 + rnd(i * 13, 130))}" r="4" fill="#b9d36a"/>`).join('') : ''}${trash}`;
        msg = '흙이 더러워져 생물이 잘 못 자라요'; title = '쓰레기와 농약';
      }
      return svg(`${body}${chip(400, 56, title, 38)}${p >= 1 ? chip(400, 488, msg, 32, '#047857') : ''}`, `${title}이 생태계에 미치는 영향`);
    }
    function plastic(p) {
      const t = ease(seg(p, .15, .9)), x = lerp(80, 560, t), y = lerp(120, 300, t) + Math.sin(t * 9) * 14;
      const bagAlone = G_(x - 130, y + 10, 1.3, bag);
      return svg(`<rect width="800" height="500" fill="#cdeeff"/>${water(170, '#9fdcf2', '#1d5f9a', '#d9c48c')}<path d="M0 150 C80 146 140 170 190 196 L150 236 C100 210 40 200 0 204Z" fill="#d9c48c"/>${tree(56, 160, .9)}${G_(600, 320, 1, turtle, p > .15 ? 1 : .0)}${p > .15 ? bagAlone : G_(10, 160, 1.1, bag)}${chip(400, 56, '바닷가에 버린 비닐봉지', 36)}${p >= 1 ? chip(400, 488, '물결을 타고 바다 생물에게 가요', 34, '#047857') : ''}`, '버린 비닐봉지가 바다로 가는 모습');
    }
    const AW = ['냄새나 색이 생각나서', '뉴스나 책에서 본 것 같아서', '멀리 있어서 괜찮을 것 같아서', G];
    const POLL = [
      { k: 'air', btn: '🚗 매연', q: '<em>매연</em>이 많아지면 생태계는 어떻게 될까?', picks: [['S', '하늘에서 사라져 아무 일 없어요'], ['A', '공기는 물론 물과 흙까지 더러워져요'], ['G', '식물이 더 잘 자라요']], whys: AW, go: '🔎 지켜보기', ans: ['A'], ms: 4800, play: p => poll('air', p), result: { name: '매연', what: '공기·물·흙이 더러워져요', note: '대기오염' } },
      { k: 'water', btn: '🏭 더러운 물', q: '<em>더러운 물</em>이 강으로 흘러들면?', picks: [['D', '물고기와 물풀이 줄어요'], ['C', '강이 바로 다시 맑아져 괜찮아요'], ['M', '물고기가 더 많아져요']], whys: AW, go: '🔎 지켜보기', ans: ['D'], ms: 4800, play: p => poll('water', p), result: { name: '더러운 물', what: '물에 사는 생물이 줄어요', note: '수질오염' } },
      { k: 'soil', btn: '🗑️ 쓰레기·농약', q: '<em>쓰레기와 농약</em>이 흙에 많아지면?', picks: [['G', '흙이 기름져져요'], ['S', '아무 변화가 없어요'], ['D', '식물이 시들고 생물이 줄어요']], whys: AW, go: '🔎 지켜보기', ans: ['D'], ms: 4800, play: p => poll('soil', p), result: { name: '쓰레기·농약', what: '흙의 생물이 잘 못 자라요', note: '토양오염' } },
    ];
    const summary = () => svg(`${day('#fff6ee')}${[['대기오염', 'air', 140], ['수질오염', 'water', 400], ['토양오염', 'soil', 660]].map(([n, k, x]) => `<svg x="${x - 120}" y="160" width="240" height="126" viewBox="0 80 800 420">${poll(k, .97).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><rect x="${x - 120}" y="160" width="240" height="126" fill="none" stroke="#c2410c" stroke-width="5" rx="8"/>${chip(x, 366, n, 36)}`).join('')}${chip(400, 74, '환경오염', 44)}${chip(400, 446, '생물의 종류와 수가 줄어요', 36, '#b91c1c')}`, '대기오염, 수질오염, 토양오염');
    const card = i => i === 0 ? poll('air', 1) : i === 1 ? poll('water', 1) : i === 2 ? poll('soil', 1) : summary();
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>바닷가</em>에 버린 쓰레기는 바닷속 생물과 상관없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['바다거북의 비닐봉지는 어디에서 왔나요?'], why: '맞아요! 쓰레기는 물결을 타고 <em>바다 생물</em>에게 가요.', art: s => s ? plastic(1) : talk('“바닷가 쓰레기는', '상관없어.”') },
      { q: '친구가 말해요. “<em>매연</em>은 공기만 더럽히고 끝이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['비가 내릴 때를 떠올려요.'], why: '맞아요! 비에 섞여 <em>물과 흙</em>까지 더럽혀요.', art: s => s ? poll('air', 1) : talk('“매연은 공기만', '더럽혀.”') },
    ];
    const Q_PRAC = [
      { q: '환경이 오염되면 생물의 <em>종류와 수</em>는 어떻게 될까요?', opts: ['줄어들 수 있어요', '늘어나기만 해요'], ans: '줄어들 수 있어요', keepOrder: true, cls: 'c2', hints: ['세 가지 실험을 떠올려요.'], why: '맞아요! 살 곳을 잃고 <em>줄어들어요</em>.', art: s => s ? summary() : note(['환경이 오염되면?']) },
      { q: '<em>공장이나 집의 더러운 물</em> 때문에 생기는 것은?', opts: ['수질오염', '대기오염', '해돋이'], ans: '수질오염', hints: ['‘수’는 물을 뜻해요.'], why: '맞아요! <em>수질오염</em>이에요.', art: s => s ? poll('water', 1) : note(['더러운 물 → ?']) },
      { q: '<em>우리 행동</em> 가운데 환경을 더럽히는 것은?', opts: ['쓰레기를 아무 곳에나 버리기', '가까운 곳은 걸어가기', '물건을 아껴 쓰기'], ans: '쓰레기를 아무 곳에나 버리기', hints: ['쓰레기가 어디로 갈지 생각해요.'], why: '맞아요! 버린 쓰레기는 <em>흙과 물</em>을 더럽혀요.', art: s => s ? poll('soil', 1) : note(['환경을 더럽히는', '행동은?']) },
    ];
    window.SROOM.add({
      id: 's4224', labStep: 2, reviewLabel: '🔍 환경오염 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 바다거북 목에 <em>비닐봉지</em>가 걸렸어요. 이건 어디에서 왔을까?`, sub: '사람이 하는 일이 자연을 어떻게 바꾸는지 봐요!' }),
        S_.first({ art: hookArt, q: '바닷속 비닐봉지는 <em>어디에서</em> 왔을까요?', opts: FIRST }),
        S_.trials({ key: 'poll', cols: 'c3', head: '사람의 활동이 <em>공기·물·흙</em>에 어떤 영향을 줄까요?', art: k => k ? poll(k, 0) : hookArt(), thumb: k => thumbOf(poll(k, 1)), cases: POLL, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${plastic(1)}</div>`)); conclude('공기·물·흙이 오염되면 생물의 종류와 수가 줄어들고, 살 곳을 잃는 등 생태계가 훼손돼요.')(done); } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['자동차·공장의 <em>매연</em>은 공기를 더럽혀요(대기오염).', '공장·집의 <em>더러운 물</em>은 강과 바다를 더럽혀요(수질오염).', '<em>쓰레기와 농약</em>은 흙을 더럽혀요(토양오염).', '환경이 오염되면 생물이 줄고 <em>생태계가 훼손</em>돼요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '우리 행동이 <em>바다 생물</em>에게 어떻게 닿는지 말해 봐요.', wonders: ['우리 동네 하천은 깨끗할까?', '플라스틱은 언제 없어질까?', '바다거북은 어떻게 도울까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 사람이 자연에 주는 영향을 알아냈어요!`,
      qNames: { m0: '바닷가 쓰레기', m1: '매연', p0: '생물의 수', p1: '수질오염', p2: '우리 행동' },
      preds: predsOf([['poll', POLL]]),
      talk: ['오늘 우리 집에서 나온 쓰레기를 함께 살펴볼까?', '“이 비닐봉지는 버리면 어디로 갈까?”'],
      limits: ['오랜 시간에 걸쳐 일어나는 변화를 짧게 줄여 그린 모형이에요.', '인간 활동이 모두 나쁜 것은 아니고, 사람의 노력으로 생태계를 지키거나 되살릴 수도 있어요.'],
    });
  }

  /* =========================================================
     s4225 생태계 보전 [4과14-03]
     ========================================================= */
  if (has('s4225')) {
    const can = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})" ${RJ}><path d="M-12 -18 H12 Q16 0 12 18 H-12 Q-16 0 -12 -18Z" fill="#cbd5e1" stroke="#475569" stroke-width="3"/><path d="M-13 -6 H13 V8 H-13Z" fill="#e66a4a"/></g>`;
    const bottle = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})" ${RJ}><path d="M-9 -26 H9 V-20 Q16 -14 16 -4 V24 Q16 30 10 30 H-10 Q-16 30 -16 24 V-4 Q-16 -14 -9 -20Z" fill="#bfe3ff" stroke="#3f7fb5" stroke-width="3"/><rect x="-9" y="-34" width="18" height="9" rx="3" fill="#3f7fb5"/></g>`;
    const paper = (x, y, s) => `<path d="${blob(x, y, 18 * s, 14 * s, x, 9, .8)}" fill="#fff" stroke="#94a3b8" stroke-width="3"/>`;
    const LITTER = [can(130, 420, 40), bottle(226, 452, -70), paper(330, 418, 1), can(456, 446, -30), bottle(556, 418, 62), paper(640, 456, 1.1), can(722, 410, 80)];
    const park = (litter = LITTER.join('')) => `${day('#cdeeff')}${sun(704, 80)}${cloud(180, 84, .8)}<path d="M0 300 C160 250 320 300 480 270 C620 250 720 290 800 266 V500 H0Z" fill="#a9d48c"/>${tree(90, 316, 1.5)}${tree(660, 310, 1.7)}<path d="M0 392 C240 366 520 420 800 384 V500 H0Z" fill="#d9c6a0"/>${litter}`;
    const sack = `<g ${RJ}><path d="M-44 0 C-60 -40 -40 -70 -14 -78 L-22 -100 Q0 -90 22 -100 L14 -78 C40 -70 60 -40 44 0 Q0 12 -44 0Z" fill="#4a7fb5" stroke="#1d3b57" stroke-width="4"/><path d="M-16 -79 Q0 -72 16 -79" fill="none" stroke="#1d3b57" stroke-width="5"/></g>`;
    const tongs = `<g ${RJ} fill="none"><path d="M0 -130 C-6 -80 -20 -44 -18 -6 M6 -130 C12 -80 22 -44 20 -6" stroke="#64748b" stroke-width="7"/><path d="M-18 -6 q4 10 12 8 M20 -6 q-4 10 -12 8" stroke="#475569" stroke-width="6"/><path d="M-2 -130 q4 -16 12 -2" stroke="#e66a4a" stroke-width="9"/></g>`;
    const hookArt = () => svg(`${park()}${G_(392, 404, 1.2, sack)}${G_(492, 404, 1.1, tongs)}`, '쓰레기가 흩어진 산책길과 봉투, 집게');
    const FIRST = ['하루면 돼요', '저절로 바로 돌아와요', '오랜 시간과 많은 노력이 필요해요', '아직 잘 모르겠어요'];
    const walker = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><circle cx="-34" cy="0" r="30" fill="none" stroke="#334155" stroke-width="6"/><circle cx="34" cy="0" r="30" fill="none" stroke="#334155" stroke-width="6"/><path d="M-34 0 L-10 -34 L20 -34 L34 0 M-10 -34 L6 0 L-34 0 M6 0 L20 -34 M-10 -34 L-14 -46 H-4 M20 -34 L16 -52 H30" fill="none" stroke="#e66a4a" stroke-width="6"/><circle cx="6" cy="0" r="7" fill="none" stroke="#334155" stroke-width="4"/></g>`;
    const car = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-62 0 V-24 Q-60 -32 -46 -32 L-30 -56 Q-26 -60 -18 -60 H22 Q28 -60 34 -56 L50 -34 Q66 -30 66 -18 V0Z" fill="#94a3b8" stroke="#334155" stroke-width="4"/><path d="M-22 -52 H0 V-36 H-34Z M8 -52 H22 L38 -36 H8Z" fill="#dbeafe"/><circle cx="-34" cy="2" r="14" fill="#1f2937"/><circle cx="36" cy="2" r="14" fill="#1f2937"/></g>`;
    const tumbler = (x, y, s) => G_(x, y, s, `<path d="M-30 0 L-38 -100 H38 L30 0 Q0 8 -30 0Z" fill="#3fb5a3" stroke="#0f766e" stroke-width="5"/><rect x="-42" y="-116" width="84" height="18" rx="7" fill="#0f766e"/><path d="M-18 -84 L-14 -22" stroke="#b7efe6" stroke-width="7"/><path d="M-16 -54 q16 -18 32 0 q-16 18 -32 0Z" fill="#b7efe6"/>`);
    const paperCup = (x, y, a, o = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${a})" opacity="${f(o)}" ${RJ}><path d="M-20 24 L-28 -28 H28 L20 24Z" fill="#fff" stroke="#94a3b8" stroke-width="4"/><path d="M-31 -30 H31" stroke="#64748b" stroke-width="8"/><path d="M-22 -4 H22" stroke="#e66a4a" stroke-width="7"/></g>`;
    const binBox = (x, c, t) => `<g transform="translate(${x} 0)" ${RJ}><path d="M-70 300 H70 L58 430 H-58Z" fill="${c}" stroke="#1d3b57" stroke-width="5"/><rect x="-82" y="282" width="164" height="22" rx="8" fill="${c}" stroke="#1d3b57" stroke-width="5"/>${t ? `<text y="382" font-size="34" text-anchor="middle" fill="#fff">${t}</text>` : ''}</g>`;
    function act(k, p) {
      const t = ease(seg(p, .2, .85));
      let body, msg, title;
      if (k === 'move') {
        const smoke = Array.from({ length: 9 }, (_, i) => `<path d="${blob(584 - i * 30, 376 - i * 20, 16 + i * 5, 12 + i * 3, i, 10, .4)}" fill="#6b6660" opacity="${f(p > .15 ? .55 * (1 - t) : 0)}"/>`).join('');
        const steps = Array.from({ length: 9 }, (_, i) => p > .2 && i / 9 < t ? `<path transform="translate(${250 + i * 36} ${i % 2 ? 452 : 430}) rotate(90)" d="M-7 -15 C-13 -6 -10 4 -6 6 C-9 10 -8 16 0 17 C8 16 9 10 6 6 C10 4 13 -6 7 -15 C3 -19 -3 -19 -7 -15Z" fill="#8a6a45"/>` : '').join('');
        body = `${park('')}${car(668, 410)}${smoke}${steps}${walker(130, 420)}`;
        title = '가까운 곳에 갈 때'; msg = '걷거나 자전거를 타면 매연이 줄어요';
      } else if (k === 'cup') {
        const cups = [[250, 428, 74], [330, 446, -38], [420, 420, 112], [180, 456, -84], [500, 452, 40], [380, 470, -6]].map(([x, y, a], i) => paperCup(x, y, a, 1 - seg(p, .2 + i * .1, .4 + i * .1))).join('');
        body = `${park(cups)}${p > .25 ? tumbler(lerp(900, 620, t), 420, 1.4) : ''}`;
        title = '음료를 마실 때'; msg = '여러 번 쓰는 컵을 쓰면 쓰레기가 줄어요';
      } else {
        const things = [[0, can, 40, 1], [1, bottle, -20, 2], [2, (x, y) => paper(x, y, 1.2), 0, 0]];
        const moved = things.map(([i, fn, a, to]) => { const sx = 250 + i * 150, ex = 180 + to * 220, u = ease(seg(p, .2 + i * .15, .6 + i * .15)); const x = lerp(sx, ex, u), y = lerp(408, 252, u) - Math.sin(u * Math.PI) * 190; return u >= 1 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(lerp(1.9, 1.2, u))})">${fn(0, 0, a)}</g>`; }).join('');
        body = `${day('#f1f7ff')}<path d="M0 430 H800 V500 H0Z" fill="#d9c6a0"/>${p > .15 ? binBox(180, '#3f7fb5', '종이') + binBox(400, '#d9822b', '캔') + binBox(620, '#7c5cc4', '플라스틱') : ''}${moved}`;
        title = '쓰레기를 버릴 때'; msg = '종류대로 나누면 다시 쓸 수 있어요';
      }
      return svg(`${body}${chip(400, 56, title, 38)}${p >= 1 ? chip(400, 488, msg, 34, '#047857') : ''}`, `${title} 할 수 있는 일`);
    }
    const AW = ['쓰레기가 덜 생길 것 같아서', '더 편해 보여서', '배운 적이 있어서', G];
    const ACT = [
      { k: 'move', btn: '🚲 갈 때', q: '가까운 곳에 갈 때 <em>공기를 덜 더럽히는</em> 방법은?', picks: [['C', '자동차를 타요'], ['W', '걷거나 자전거를 타요']], whys: ['매연이 안 나오니까', '빨라 보여서', '운동이 되니까', G], go: '▶ 해 보기', ans: ['W'], ms: 3600, play: p => act('move', p), result: { name: '가까운 곳 가기', what: '걷기·자전거', note: '매연이 줄어요' } },
      { k: 'cup', btn: '🥤 마실 때', q: '<em>쓰레기를 줄이는</em> 컵은?', picks: [['R', '여러 번 쓰는 컵'], ['P', '한 번 쓰고 버리는 컵']], whys: AW, go: '▶ 해 보기', ans: ['R'], ms: 3600, play: p => act('cup', p), result: { name: '음료 마시기', what: '여러 번 쓰는 컵', note: '일회용품을 덜 써요' } },
      { k: 'sort', btn: '♻️ 버릴 때', q: '쓰레기를 <em>어떻게</em> 버리면 좋을까?', picks: [['M', '한 봉지에 섞어서'], ['S', '종류별로 나누어서']], whys: AW, go: '▶ 해 보기', ans: ['S'], ms: 3600, play: p => act('sort', p), result: { name: '쓰레기 버리기', what: '분리배출', note: '다시 쓸 수 있어요' } },
    ];
    // 나라와 지역의 노력
    const wet = () => `${day('#cdeeff')}${water(300, '#9fdcf2', '#3b8fbf')}${G_(96, 340, .9, cattail)}${G_(740, 350, 1, cattail)}`;
    function soc(k, p) {
      const t = ease(seg(p, .2, .85)), shown = p > .25;
      let body, msg, title;
      if (k === 'rare') {
        const sign = shown ? `<g opacity="${f(t)}" ${RJ}><path d="M590 470 V330" stroke="#8a5a2b" stroke-width="14"/><rect x="488" y="246" width="204" height="96" rx="14" fill="#fff" stroke="#15803d" stroke-width="7"/><text x="590" y="290" font-size="30" text-anchor="middle" fill="#14532d">멸종 위기</text><text x="590" y="326" font-size="30" text-anchor="middle" fill="#14532d">보호 지역</text></g>` : '';
        body = `${wet()}${G_(230, 366, 1.3, spoonbill)}${G_(372, 392, .85, spoonbill, 1, -1)}${sign}`;
        title = '저어새'; msg = '조사해서 보호하고 관리해요';
      } else if (k === 'test') {
        const vial = shown ? `<g transform="translate(590 ${f(lerp(380, 220, t))})" ${RJ}><path d="M-26 -70 H26 V40 Q26 70 0 70 Q-26 70 -26 40Z" fill="#fff" stroke="#475569" stroke-width="6"/><path d="M-19 -10 H19 V40 Q19 62 0 62 Q-19 62 -19 40Z" fill="#74c3e6"/><path d="M-34 -72 H34" stroke="#475569" stroke-width="9"/></g>` : '';
        body = `${wet()}${G_(260, 420, 1.2, fish())}${G_(420, 390, .8, fish('#8fa3b5', '#4a5b6b'))}${vial}`;
        title = '강과 바다'; msg = '물을 주기적으로 검사해 관리해요';
      } else {
        const fence = shown ? `<g opacity="${f(t)}" ${RJ}>${[236, 316, 396, 476, 556].map(x => `<path d="M${x} 470 V388" stroke="#8a5a2b" stroke-width="14"/>`).join('')}<path d="M222 410 H570 M222 444 H570" stroke="#a9754a" stroke-width="12"/><rect x="296" y="300" width="200" height="74" rx="14" fill="#fff" stroke="#b91c1c" stroke-width="7"/><text x="396" y="348" font-size="34" text-anchor="middle" fill="#7f1d1d">출입 통제</text></g>` : '';
        body = `${day('#cdeeff')}<path d="M0 340 L170 130 L300 260 L450 90 L640 300 L720 220 L800 300 V500 H0Z" fill="#7fae6b"/><path d="M0 370 C200 320 500 380 800 340 V500 H0Z" fill="#8fbf63"/><path d="M350 500 C380 420 420 400 440 350" fill="none" stroke="#d9c6a0" stroke-width="56" ${RJ}/>${tree(110, 420, 1.8)}${tree(690, 410, 2)}${G_(650, 470, .8, squirrel, 1, -1)}${fence}`;
        title = '국립 공원'; msg = '얼마 동안 사람의 출입을 막아 자연을 쉬게 해요';
      }
      return svg(`${body}${chip(400, 56, title, 40)}${p >= 1 ? chip(400, 490, msg, k === 'park' ? 30 : 34, '#047857') : ''}`, `${title}을 지키는 노력`);
    }
    const SW = ['뉴스에서 본 것 같아서', '그래야 생물이 살 것 같아서', '가까이서 보고 싶어서', G];
    const SOC = [
      { k: 'rare', btn: '🦢 저어새', q: '사라질 위기에 놓인 <em>저어새</em>를 위해 나라는 무엇을 할까?', picks: [['H', '잡아서 집에서 기르게 해요'], ['P', '조사해서 사는 곳을 보호해요'], ['N', '그냥 두고 보지 않아요']], whys: SW, go: '🔎 알아보기', ans: ['P'], ms: 3400, play: p => soc('rare', p), result: { name: '멸종 위기 생물', what: '조사해서 보호·관리', note: '수달, 단양쑥부쟁이도 있어요' } },
      { k: 'test', btn: '💧 강과 바다', q: '강과 바다를 <em>깨끗하게</em> 지키려면?', picks: [['T', '물을 주기적으로 검사해요'], ['C', '보기에 맑으면 그냥 둬요'], ['D', '더러워지면 흙으로 덮어요']], whys: SW, go: '🔎 알아보기', ans: ['T'], ms: 3400, play: p => soc('test', p), result: { name: '강과 바다', what: '주기적으로 검사·관리', note: '눈에 안 보이는 오염도 찾아요' } },
      { k: 'park', btn: '⛰️ 국립 공원', q: '지친 산의 자연을 <em>되살리려면</em>?', picks: [['M', '길을 더 많이 내요'], ['F', '더 많은 사람이 들어가게 해요'], ['C', '얼마 동안 출입을 막아요']], whys: SW, go: '🔎 알아보기', ans: ['C'], ms: 3400, play: p => soc('park', p), result: { name: '국립 공원', what: '일정 기간 출입 통제', note: '자연이 회복할 시간' } },
    ];
    const creatures = () => svg(`${day('#eef8e4')}<path d="M0 420 H800 V500 H0Z" fill="#a9d48c"/>${G_(170, 394, 1.5, aster)}${G_(420, 394, 1.3, otter)}${G_(636, 394, 1.3, spoonbill)}${chip(170, 450, '단양쑥부쟁이', 34)}${chip(410, 450, '수달', 34)}${chip(650, 450, '저어새', 34)}${chip(400, 66, '우리가 지켜야 할 생물', 38)}`, '멸종 위기 야생 생물');
    const card = i => i === 0 ? creatures() : i === 1 ? soc('park', 1) : i === 2 ? act('sort', 1) : act('move', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>나 한 사람</em>이 쓰레기를 줄여 봤자 생태계와 상관없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['나도 생태계의 구성원이에요.'], why: '맞아요! <em>작은 실천</em>이 생태계를 지키는 첫걸음이에요.', art: s => s ? act('cup', 1) : talk('“나 하나쯤은', '상관없어.”') },
      { q: '친구가 말해요. “망가진 자연은 <em>금방</em> 원래대로 돌아와.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['국립 공원은 왜 오래 쉬게 할까요?'], why: '맞아요! 되돌리려면 <em>오랜 시간과 많은 노력</em>이 필요해요.', art: s => s ? soc('park', 1) : talk('“자연은 금방', '돌아와.”') },
    ];
    const Q_PRAC = [
      { q: '생태계 보전을 위한 실천으로 <em>옳지 않은</em> 것은?', opts: ['플라스틱 물건을 많이 쓰기', '물 아껴 쓰기', '쓰레기 분리배출하기'], ans: '플라스틱 물건을 많이 쓰기', hints: ['쓰레기가 늘어나는 것을 골라요.'], why: '맞아요! 플라스틱과 일회용품은 <em>줄여야</em> 해요.', art: s => s ? act('sort', 1) : note(['옳지 않은 것은?']) },
      { q: '<em>실천 다짐</em>을 만들 때 좋지 않은 것은?', opts: ['나 말고는 아무도 못 하는 것만 고르기', '매일 할 수 있는 것 고르기', '했는지 표시하는 표 만들기'], ans: '나 말고는 아무도 못 하는 것만 고르기', hints: ['여러 사람이 매일 할 수 있어야 해요.'], why: '맞아요! <em>누구나 매일</em> 할 수 있는 것이 좋아요.', art: s => s ? act('move', 1) : note(['실천 다짐 만들기']) },
      { q: '생태계를 보호하고 <em>유지하는 것</em>을 무엇이라고 할까요?', opts: ['생태계 보전', '생태계 오염', '생태계 훼손'], ans: '생태계 보전', hints: ['지킨다는 뜻의 낱말이에요.'], why: '맞아요! <em>보전</em>이에요.', art: s => s ? creatures() : note(['보호하고 유지하는 것']) },
    ];
    window.SROOM.add({
      id: 's4225', labStep: 2, reviewLabel: '🔍 실천 방법 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 산책하면서 <em>쓰레기를 줍는</em> 사람들이 있어요. 왜 그럴까?`, sub: '생태계를 지키는 방법을 찾아봐요!' }),
        S_.first({ art: hookArt, q: '망가진 생태계를 되돌리려면 <em>얼마나</em> 걸릴까요?', opts: FIRST }),
        S_.trials({ key: 'act', cols: 'c3', head: '<em>내가</em> 할 수 있는 일을 골라 봐요.', art: k => k ? act(k, 0) : hookArt(), thumb: k => thumbOf(act(k, 1)), cases: ACT, after: conclude('일회용품을 덜 쓰고, 분리배출하고, 가까운 곳은 걷는 것처럼 매일 할 수 있는 일이 있어요.') }),
        S_.trials({ key: 'soc', cols: 'c3', head: '<em>나라와 지역</em>에서는 어떤 노력을 할까요?', art: k => soc(k || 'rare', 0), thumb: k => thumbOf(soc(k, 1)), cases: SOC, after: conclude('생태계를 지키려면 나의 실천과 함께 사회의 관심과 노력이 필요해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['생태계를 보호하고 유지하는 것을 <em>생태계 보전</em>이라고 해요.', '망가진 생태계를 되돌리려면 <em>오랜 시간과 많은 노력</em>이 필요해요.', '나는 <em>분리배출, 일회용품 줄이기</em>처럼 매일 실천해요.', '사람도 <em>생태계의 구성원</em>이에요. 가까운 곳은 걸어가요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: creatures, opts: FIRST, q: '지키고 싶은 생물 하나를 골라 <em>약속하는 말</em>을 해 봐요.', wonders: ['수달은 어디에 살까?', '내 실천 점검표를 만들까?', '우리 동네에도 보호 생물이 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 생태계 지킴이가 됐어요!`,
      qNames: { m0: '한 사람의 실천', m1: '되돌리는 시간', p0: '옳지 않은 실천', p1: '실천 다짐', p2: '보전' },
      preds: predsOf([['act', ACT], ['soc', SOC]]),
      talk: ['이번 주에 함께 지킬 약속 하나를 정하고 냉장고에 붙여 볼까?', '“네가 저어새에게 편지를 쓴다면 뭐라고 할래?”'],
      limits: ['실천 하나로 환경 문제가 바로 풀리지는 않아요. 여러 사람이 오래 함께해야 해요.', '야생 생물은 만지거나 데려오지 않아요. 쓰레기를 주울 때는 장갑과 집게를 쓰고 어른과 함께해요.'],
    });
  }
})();
