/* =========================================================
   과학 탑 4학년 2학기 「여러 가지 기체」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 4-2 지도서(2022 개정) 3단원(240~291쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 입자 모형으로 까닭을 설명하지 않음.
   s4231 [4과15-01] 기체의 무게 (1~3차시)
   s4232 [4과15-02] 온도와 기체의 부피 (4차시)
   s4233 [4과15-02] 압력과 기체의 부피 (5차시)
   s4234 [4과15-02] 온도일까 압력일까 (6차시)
   s4235 [4과15-03] 생활 속 여러 기체 (7~8차시)
   s4236 [4과15-04] 기체의 성질 이용하기 (9~11차시)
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
  const nid = () => 'gs' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const desk = (y = 440) => `<path d="M0 ${y} H800 V500 H0Z" fill="#d8b98f"/><path d="M0 ${y} H800" stroke="#a9855a" stroke-width="6"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 34) => chip(400, 486, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${day()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (i * 61.803 + 17.3 * ((i * i) % 7)) % m;
  const arrow = (x1, y1, x2, y2, c = '#e8590c', w = 14) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, hx = x2 - ux * w * 1.8, hy = y2 - uy * w * 1.8; return `<path d="M${f(x1)} ${f(y1)} L${f(hx)} ${f(hy)}" stroke="${c}" stroke-width="${w}" ${RJ}/><path d="M${f(x2)} ${f(y2)} L${f(hx - uy * w * 1.3)} ${f(hy + ux * w * 1.3)} L${f(hx + uy * w * 1.3)} ${f(hy - ux * w * 1.3)}Z" fill="${c}" stroke="${c}" stroke-width="4" ${RJ}/>`; };

  /* ---------- 도구 그림 ---------- */
  // 전자저울: (cx, y)는 접시 윗면
  const scale = (cx, y, val) => `<g ${RJ}><path d="M${cx - 150} ${y + 18} H${cx + 150} L${cx + 166} ${y + 96} H${cx - 166}Z" fill="#e2e8f0" stroke="#64748b" stroke-width="4"/><rect x="${cx - 140}" y="${y}" width="280" height="18" rx="9" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/><rect x="${cx - 82}" y="${y + 34}" width="164" height="50" rx="8" fill="#14332b"/><text x="${cx}" y="${y + 70}" font-size="34" text-anchor="middle" fill="#7cf5b8">${val}</text></g>`;
  // 페트병: (cx, b)는 바닥. bulge>0 부풂, <0 찌그러짐
  const pet = (cx, b, { water = 0, bulge = 0, cap = true, tint = '#dff1ff' } = {}) => {
    const u = bulge * 22;
    const body = `M${cx - 18} ${b - 232} C${cx - 18} ${b - 206} ${cx - 56} ${b - 196} ${cx - 56} ${b - 162} C${cx - 56 - u} ${b - 124} ${cx - 56 - u} ${b - 68} ${cx - 56} ${b - 30} C${cx - 56} ${b - 6} ${cx - 44} ${b} ${cx - 28} ${b} H${cx + 28} C${cx + 44} ${b} ${cx + 56} ${b - 6} ${cx + 56} ${b - 30} C${cx + 56 + u} ${b - 68} ${cx + 56 + u} ${b - 124} ${cx + 56} ${b - 162} C${cx + 56} ${b - 196} ${cx + 18} ${b - 206} ${cx + 18} ${b - 232}Z`;
    const id = nid();
    return `<clipPath id="${id}"><path d="${body}"/></clipPath><path d="${body}" fill="${tint}" fill-opacity=".75"/>${water ? `<rect x="${cx - 90}" y="${b - water}" width="180" height="${water}" fill="#5bb5e8" clip-path="url(#${id})"/>` : ''}<path d="${body}" fill="none" stroke="#4a8cb8" stroke-width="5" ${RJ}/><path d="M${cx - 40} ${b - 150} C${cx - 44} ${b - 110} ${cx - 44} ${b - 70} ${cx - 40} ${b - 40}" fill="none" stroke="#fff" stroke-width="7" ${RJ}/>${cap ? `<rect x="${cx - 24}" y="${b - 256}" width="48" height="26" rx="6" fill="#2f7fc4" stroke="#1d4f7c" stroke-width="4"/>` : ''}`;
  };
  // 공기 주입 마개 (병 입구 위의 고무 주머니)
  const airCap = (cx, y, sq = 0) => `<g ${RJ}><rect x="${cx - 26}" y="${y - 22}" width="52" height="26" rx="5" fill="#475569" stroke="#1e293b" stroke-width="4"/><path d="M${cx - 30} ${y - 22} C${cx - 44} ${y - 46 - 0} ${cx - 34} ${y - 88 + sq * 34} ${cx} ${y - 90 + sq * 36} C${cx + 34} ${y - 88 + sq * 34} ${cx + 44} ${y - 46} ${cx + 30} ${y - 22}Z" fill="#334155" stroke="#0f172a" stroke-width="4"/><path d="M${cx - 16} ${y - 68 + sq * 28} q10 -10 22 -8" fill="none" stroke="#94a3b8" stroke-width="5"/></g>`;
  // 공기 빼는 장치: (cx, b)는 바닥
  const vac = (cx, b, pull = 0) => `<g ${RJ}><path d="M${cx - 80} ${b - 150} V${b - 14} Q${cx - 80} ${b} ${cx - 64} ${b} H${cx + 64} Q${cx + 80} ${b} ${cx + 80} ${b - 14} V${b - 150}Z" fill="#dff1ff" fill-opacity=".75" stroke="#4a8cb8" stroke-width="5"/><path d="M${cx - 60} ${b - 130} V${b - 30}" stroke="#fff" stroke-width="8"/><rect x="${cx - 88}" y="${b - 172}" width="176" height="24" rx="9" fill="#94a3b8" stroke="#475569" stroke-width="4"/><rect x="${cx - 8}" y="${b - 190}" width="16" height="20" fill="#475569"/>${pull > 0 ? `<g><rect x="${cx - 18}" y="${b - 262}" width="36" height="74" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="4"/><path d="M${cx} ${b - 262} V${b - 262 - 40 * pull}" stroke="#475569" stroke-width="10"/><path d="M${cx - 30} ${b - 262 - 40 * pull} H${cx + 30}" stroke="#2f7fc4" stroke-width="16"/></g>` : ''}</g>`;
  // 고무풍선
  const balloon = (cx, b, r, c = '#f06595', e = '#a61e4d') => `<g ${RJ}><path d="M${cx} ${b} C${cx - r * .5} ${b - r * .25} ${cx - r} ${b - r * .8} ${cx - r} ${b - r * 1.3} C${cx - r} ${b - r * 1.95} ${cx - r * .55} ${b - r * 2.3} ${cx} ${b - r * 2.3} C${cx + r * .55} ${b - r * 2.3} ${cx + r} ${b - r * 1.95} ${cx + r} ${b - r * 1.3} C${cx + r} ${b - r * .8} ${cx + r * .5} ${b - r * .25} ${cx} ${b}Z" fill="${c}" stroke="${e}" stroke-width="5"/><path d="M${cx - r * .62} ${b - r * 1.45} C${cx - r * .6} ${b - r * 1.8} ${cx - r * .38} ${b - r * 2} ${cx - r * .1} ${b - r * 2.05}" fill="none" stroke="#fff" stroke-width="${f(Math.max(4, r * .09))}" opacity=".75"/><path d="M${cx - 8} ${b + 10} L${cx} ${b - 2} L${cx + 8} ${b + 10}Z" fill="${c}" stroke="${e}" stroke-width="4"/></g>`;
  // 과자 봉지: puff 0~1
  const snack = (cx, cy, puff = 0, label = '') => { const w = 96 + puff * 30, m = 14 + puff * 34; return `<g ${RJ}><path d="M${cx - w} ${cy - 120} L${cx + w} ${cy - 120} C${cx + w - 16 + m} ${cy - 60} ${cx + w - 16 + m} ${cy + 60} ${cx + w} ${cy + 120} L${cx - w} ${cy + 120} C${cx - w + 16 - m} ${cy + 60} ${cx - w + 16 - m} ${cy - 60} ${cx - w} ${cy - 120}Z" fill="#f59f00" stroke="#b35c00" stroke-width="5"/><path d="M${cx - w} ${cy - 120} l12 -16 l14 16 l14 -16 l14 16 M${cx - w} ${cy + 120} H${cx + w}" fill="none" stroke="#b35c00" stroke-width="4"/><path d="M${cx - 62} ${cy - 30} C${cx - 20} ${cy - 62} ${cx + 40} ${cy - 56} ${cx + 66} ${cy - 24} C${cx + 46} ${cy + 26} ${cx - 34} ${cy + 34} ${cx - 62} ${cy - 30}Z" fill="#ffe066" stroke="#e8890c" stroke-width="4"/><path d="M${cx - w * .62} ${cy - 92} C${cx - w * .76} ${cy - 40} ${cx - w * .76} ${cy + 20} ${cx - w * .64} ${cy + 76}" fill="none" stroke="#ffd8a8" stroke-width="${f(7 + puff * 6)}"/>${label ? `<text x="${cx}" y="${cy + 80}" font-size="36" text-anchor="middle" fill="#7c2d00">${label}</text>` : ''}</g>`; };
  // 비커 (물: warm/ice)
  const beaker = (cx, b, kind) => { const warm = kind === 'warm'; return `<g ${RJ}><path d="M${cx - 130} ${b - 150} V${b - 16} Q${cx - 130} ${b} ${cx - 112} ${b} H${cx + 112} Q${cx + 130} ${b} ${cx + 130} ${b - 16} V${b - 150}Z" fill="#fff" fill-opacity=".35"/><path d="M${cx - 127} ${b - 112} H${cx + 127} V${b - 14} Q${cx + 127} ${b - 3} ${cx + 112} ${b - 3} H${cx - 112} Q${cx - 127} ${b - 3} ${cx - 127} ${b - 14}Z" fill="${warm ? '#ffc9a3' : '#a5d8ff'}" fill-opacity=".8"/>${warm ? [-150, 150].map(d => `<path d="M${cx + d} ${b - 130} q-12 -18 0 -36 q12 -18 0 -36" fill="none" stroke="#e8590c" stroke-width="6" opacity=".65"/>`).join('') : [[-96, -92, -12], [-70, -44, 18], [88, -86, 24], [96, -36, -16]].map(([x, y, a]) => `<rect x="${cx + x - 17}" y="${b + y - 17}" width="34" height="34" rx="8" transform="rotate(${a} ${cx + x} ${b + y})" fill="#f1f9ff" stroke="#74b9e8" stroke-width="3"/>`).join('')}</g>`; };
  const beakerFront = (cx, b) => `<path d="M${cx - 142} ${b - 156} Q${cx - 130} ${b - 152} ${cx - 130} ${b - 140} V${b - 16} Q${cx - 130} ${b} ${cx - 112} ${b} H${cx + 112} Q${cx + 130} ${b} ${cx + 130} ${b - 16} V${b - 150}" fill="none" stroke="#4a8cb8" stroke-width="5" ${RJ}/>`;
  // 삼각 플라스크: (cx, b) 바닥, film -1(안으로) ~ 0 ~ 1(부풂)
  const flask = (cx, b, film) => {
    const top = b - 230;
    const fy = film >= 0 ? `M${cx - 30} ${top} C${cx - 36} ${top - 74 * film} ${cx + 36} ${top - 74 * film} ${cx + 30} ${top}` : `M${cx - 30} ${top} C${cx - 24} ${top - 92 * film} ${cx + 24} ${top - 92 * film} ${cx + 30} ${top}`;
    return `<g ${RJ}><path d="M${cx - 30} ${top} V${b - 158} L${cx - 96} ${b - 34} Q${cx - 110} ${b - 4} ${cx - 78} ${b - 4} H${cx + 78} Q${cx + 110} ${b - 4} ${cx + 96} ${b - 34} L${cx + 30} ${b - 158} V${top}" fill="#f8fcff" fill-opacity=".45" stroke="#3d7ea8" stroke-width="5"/><path d="M${cx - 38} ${top} H${cx - 24} M${cx + 24} ${top} H${cx + 38}" stroke="#3d7ea8" stroke-width="7"/><path d="${fy}" fill="#b197fc" fill-opacity="${film > .05 ? .35 : 0}" stroke="#7048e8" stroke-width="6"/><path d="M${cx - 66} ${b - 40} L${cx - 26} ${b - 118}" stroke="#fff" stroke-width="7"/></g>`;
  };
  // 주사기 (입구가 왼쪽, 마개로 막음). px는 고무 피스톤 위치
  const syringe = (px, y = 250) => `<g ${RJ}><rect x="150" y="${y - 14}" width="50" height="28" rx="6" fill="#dbe4ec" stroke="#64748b" stroke-width="4"/><rect x="112" y="${y - 24}" width="44" height="48" rx="9" fill="#e8590c" stroke="#9a3412" stroke-width="4"/><rect x="200" y="${y - 62}" width="${f(px - 200)}" height="124" fill="#c5e6fb"/><rect x="200" y="${y - 62}" width="360" height="124" rx="8" fill="none" stroke="#4a8cb8" stroke-width="6"/><path d="M560 ${y - 84} V${y + 84}" stroke="#4a8cb8" stroke-width="12"/><rect x="${f(px + 24)}" y="${y - 13}" width="200" height="26" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/><rect x="${f(px)}" y="${y - 59}" width="28" height="118" rx="7" fill="#343a40"/><rect x="${f(px + 220)}" y="${y - 62}" width="22" height="124" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="4"/>${[240, 280, 320, 360, 400, 440, 480, 520].map(x => `<path d="M${x} ${y - 62} v18" stroke="#4a8cb8" stroke-width="3"/>`).join('')}<path d="M216 ${y - 44} H300" stroke="#fff" stroke-width="7"/></g>`;
  // 축구공
  const ball = (cx, cy, r, sx = 1, sy = 1) => `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(sx * 100) / 100} ${f(sy * 100) / 100})" ${RJ}><circle r="${r}" fill="#fff" stroke="#1f2937" stroke-width="6"/><path d="M0 ${-r * .34} L${r * .32} ${-r * .1} L${r * .2} ${r * .28} L${-r * .2} ${r * .28} L${-r * .32} ${-r * .1}Z" fill="#1f2937"/>${[0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})"><path d="M0 ${-r * .34} V${-r * .7}" stroke="#1f2937" stroke-width="5"/><path d="M${-r * .22} ${-r * .94} Q0 ${-r * .56} ${r * .22} ${-r * .94} Q0 ${-r * 1.02} ${-r * .22} ${-r * .94}Z" fill="#1f2937"/></g>`).join('')}</g>`;
  // 냉장고 안 / 햇볕
  const sun = (x, y) => `<g transform="translate(${x} ${y})"><circle r="42" fill="#fcc419"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -56 v-20" transform="rotate(${i * 45})" stroke="#f59f00" stroke-width="8" ${RJ}/>`).join('')}</g>`;
  const fridge = () => `<g ${RJ}><rect x="180" y="86" width="440" height="368" rx="22" fill="#e7f5ff" stroke="#74a9cf" stroke-width="8"/><path d="M200 420 H600" stroke="#a5d8ff" stroke-width="10"/>${[[228, 134], [572, 140], [236, 370], [566, 376]].map(([x, y]) => [0, 60, 120].map(a => `<path d="M${x - 18} ${y} H${x + 18}" transform="rotate(${a} ${x} ${y})" stroke="#4dabf7" stroke-width="5"/>`).join('')).join('')}</g>`;
  // 공기 침대 + 가방
  const bag = (cx, b) => `<g ${RJ}><path d="M${cx - 58} ${b - 104} q0 -46 58 -46 q58 0 58 46" fill="none" stroke="#1c4f82" stroke-width="12"/><path d="M${cx - 82} ${b} C${cx - 92} ${b - 80} ${cx - 72} ${b - 122} ${cx} ${b - 122} C${cx + 72} ${b - 122} ${cx + 92} ${b - 80} ${cx + 82} ${b}Z" fill="#3b82c4" stroke="#1c4f82" stroke-width="5"/><path d="M${cx - 52} ${b - 16} V${b - 58} Q${cx} ${b - 72} ${cx + 52} ${b - 58} V${b - 16}" fill="#63a4dd" stroke="#1c4f82" stroke-width="4"/><path d="M${cx - 30} ${b - 42} H${cx + 30}" stroke="#ffd43b" stroke-width="7"/></g>`;
  const airbed = dip => `<g ${RJ}><path d="M90 320 C160 300 280 ${300 + dip * 4} 318 ${306 + dip * 40} C350 ${312 + dip * 62} 450 ${312 + dip * 62} 482 ${306 + dip * 40} C520 ${300 + dip * 4} 640 300 710 320 C730 350 730 400 700 424 H100 C70 400 70 350 90 320Z" fill="#74c0fc" stroke="#1971c2" stroke-width="7"/>${[190, 280, 520, 610].map(x => `<path d="M${x} 324 C${x + 8} 356 ${x + 8} 390 ${x} 416" fill="none" stroke="#1971c2" stroke-width="5" opacity=".55"/>`).join('')}<path d="M118 368 H684" stroke="#d0ebff" stroke-width="6" opacity=".7"/></g>`;
  // 랩 씌운 그릇
  const bowl = (cx, b, sag) => { const y = b - 124, c = y + sag * 92; return `<g ${RJ}><path d="M${cx - 140} ${b - 120} C${cx - 130} ${b - 20} ${cx - 80} ${b} ${cx} ${b} C${cx + 80} ${b} ${cx + 130} ${b - 20} ${cx + 140} ${b - 120}Z" fill="#fff4e6" stroke="#d9480f" stroke-width="6"/><path d="M${cx - 124} ${b - 58} C${cx - 60} ${b - 70} ${cx + 60} ${b - 46} ${cx + 124} ${b - 58} C${cx + 108} ${b - 20} ${cx + 66} ${b - 6} ${cx} ${b - 6} C${cx - 66} ${b - 6} ${cx - 108} ${b - 20} ${cx - 124} ${b - 58}Z" fill="#ffa94d"/><path d="M${cx - 152} ${y} C${cx - 60} ${c} ${cx + 60} ${c} ${cx + 152} ${y}Z" fill="#a5d8ff" fill-opacity=".55"/><path d="M${cx - 152} ${y} C${cx - 60} ${c} ${cx + 60} ${c} ${cx + 152} ${y}" fill="none" stroke="#228be6" stroke-width="7"/>${sag > .05 ? `<path d="M${cx - 152} ${y} H${cx + 152}" stroke="#868e96" stroke-width="4" stroke-dasharray="10 10"/>` : ''}<path d="M${cx - 152} ${y} l-8 24 M${cx + 152} ${y} l8 24" stroke="#228be6" stroke-width="6"/></g>`; };
  // 공기 주머니가 있는 운동화: press 0~1
  const shoe = (press, lift = 0) => { const h = 58 - press * 30, y = 404 - lift; return `<g ${RJ}><path d="M214 ${y - h - 20} C206 ${y - h - 110} 232 ${y - h - 138} 268 ${y - h - 132} C282 ${y - h - 96} 336 ${y - h - 92} 356 ${y - h - 128} L396 ${y - h - 116} C424 ${y - h - 66} 500 ${y - h - 72} 556 ${y - h - 48} C596 ${y - h - 32} 596 ${y - h - 4} 572 ${y - h} L232 ${y - h}Z" fill="#4dabf7" stroke="#1864ab" stroke-width="7"/><path d="M404 ${y - h - 100} l34 26 M430 ${y - h - 88} l34 24 M456 ${y - h - 78} l32 22" stroke="#fff" stroke-width="8"/><path d="M250 ${y - h - 34} C340 ${y - h - 4} 430 ${y - h - 58} 520 ${y - h - 34}" fill="none" stroke="#ffd43b" stroke-width="12"/><path d="M214 ${y - h} H584 C596 ${y - h + 20} 590 ${y - 6} 560 ${y} H236 C214 ${y - 6} 206 ${y - h + 20} 214 ${y - h}Z" fill="#f1f3f5" stroke="#495057" stroke-width="6"/><rect x="246" y="${f(y - h + 9)}" width="124" height="${f(Math.max(10, h - 20))}" rx="${f(Math.max(5, (h - 20) / 2))}" fill="#a5d8ff" stroke="#1971c2" stroke-width="5"/></g>`; };
  // 양초와 유리병: flame 0~1.7
  const candle = (flame, smoke = 0, gas = '', gasA = 0) => `${gasA > 0 ? `<path d="M284 150 H516 V414 H284Z" fill="${gas}" opacity="${f(gasA * .45)}"/>` : ''}<g ${RJ}><rect x="370" y="300" width="60" height="120" rx="8" fill="#ffe8a1" stroke="#c99a2e" stroke-width="5"/><path d="M400 300 V280" stroke="#495057" stroke-width="6"/>${flame > .02 ? `<g transform="translate(400 282) scale(${f(flame * 10) / 10})"><path d="M0 4 C-30 -6 -26 -42 0 -78 C26 -42 30 -6 0 4Z" fill="#ff922b" stroke="#e8590c" stroke-width="4"/><path d="M0 -2 C-13 -8 -12 -26 0 -44 C12 -26 13 -8 0 -2Z" fill="#ffe066"/></g>` : ''}${smoke > 0 ? `<path d="M400 268 q-22 -30 0 -56 q22 -28 0 -58" fill="none" stroke="#adb5bd" stroke-width="7" opacity="${f(smoke)}"/>` : ''}<path d="M260 150 V400 Q260 422 284 422 H516 Q540 422 540 400 V150" fill="none" stroke="#4a8cb8" stroke-width="7"/><path d="M246 150 H290 M510 150 H554" stroke="#4a8cb8" stroke-width="9"/><path d="M282 200 V370" stroke="#fff" stroke-width="8"/></g>`;
  const tank = (x, y, col, edge, name) => `<g ${RJ}><path d="M${x - 52} ${y} V${y - 180} Q${x - 52} ${y - 226} ${x} ${y - 226} Q${x + 52} ${y - 226} ${x + 52} ${y - 180} V${y} Q${x} ${y + 12} ${x - 52} ${y}Z" fill="${col}" stroke="${edge}" stroke-width="6"/><rect x="${x - 14}" y="${y - 252}" width="28" height="28" fill="#adb5bd" stroke="#495057" stroke-width="4"/><path d="M${x - 30} ${y - 252} H${x + 30}" stroke="#495057" stroke-width="10"/><rect x="${x - 50}" y="${y - 138}" width="100" height="52" fill="#fff"/><text x="${x}" y="${y - 101}" font-size="${name.length > 3 ? 22 : 34}" text-anchor="middle" fill="#1d3b57">${name}</text></g>`;
  const fire = (x, y, s) => s > .03 ? `<g transform="translate(${x} ${y}) scale(${f(s * 100) / 100})" ${RJ}><path d="M-66 0 C-90 -50 -44 -60 -46 -104 C-18 -90 -16 -70 -14 -62 C-14 -106 8 -128 26 -148 C24 -100 62 -94 56 -60 C70 -66 76 -84 74 -94 C100 -62 92 -22 68 0Z" fill="#ff6b35" stroke="#d9480f" stroke-width="5"/><path d="M-30 0 C-40 -30 -6 -40 2 -76 C14 -46 42 -36 30 0Z" fill="#ffe066"/></g>` : '';
  // 스포이트: 머리를 아래로, level 0~1 (물방울 높이)
  const dropper = (cx, level) => { const y = lerp(250, 110, level); return `<g ${RJ}><path d="M${cx - 16} 330 V92 H${cx + 16} V330" fill="#f8fbff" fill-opacity=".8" stroke="#64748b" stroke-width="5"/><path d="M${cx - 16} 326 C${cx - 46} 336 ${cx - 50} 416 ${cx} 420 C${cx + 50} 416 ${cx + 46} 336 ${cx + 16} 326Z" fill="#e9eef3" stroke="#64748b" stroke-width="5"/><rect x="${cx - 13}" y="${f(y - 16)}" width="26" height="34" rx="9" fill="#e03131"/></g>`; };
  const cup = (cx, kind) => { const warm = kind === 'warm'; return `<g ${RJ}><path d="M${cx - 102} 326 H${cx + 102} L${cx + 92} 440 H${cx - 92}Z" fill="${warm ? '#ffc9a3' : '#a5d8ff'}" fill-opacity=".62"/><path d="M${cx - 110} 296 L${cx - 94} 434 Q${cx - 92} 444 ${cx - 80} 444 H${cx + 80} Q${cx + 92} 444 ${cx + 94} 434 L${cx + 110} 296" fill="none" stroke="#4a8cb8" stroke-width="5"/>${warm ? [-138, 138].map(d => `<path d="M${cx + d} 360 q-12 -18 0 -36 q12 -18 0 -36" fill="none" stroke="#e8590c" stroke-width="6" opacity=".65"/>`).join('') : [[-62, 356, -14], [64, 392, 20]].map(([x, y, a]) => `<rect x="${cx + x - 17}" y="${y - 17}" width="34" height="34" rx="8" transform="rotate(${a} ${cx + x} ${y})" fill="#f1f9ff" stroke="#74b9e8" stroke-width="3"/>`).join('')}</g>`; };
  const hotair = (s, flame) => `<g ${RJ}><path d="M400 350 C${400 - 40 - s * 40} 330 ${400 - 60 - s * 130} ${300 - s * 60} ${400 - 60 - s * 120} ${270 - s * 120} C${400 - 60 - s * 110} ${250 - s * 220} ${400 + 60 + s * 110} ${250 - s * 220} ${400 + 60 + s * 120} ${270 - s * 120} C${400 + 60 + s * 130} ${300 - s * 60} ${440 + s * 40} 330 400 350Z" fill="#ff8787" stroke="#c92a2a" stroke-width="6"/><path d="M400 ${f(250 - s * 220 + (250 - (250 - s * 220)) * .24)} C${f(370 - s * 30)} ${240 - s * 60} ${380 - s * 20} 310 400 350 C${420 + s * 20} 310 ${430 + s * 30} ${240 - s * 60} 400 ${f(250 - s * 220 + (250 - (250 - s * 220)) * .24)}Z" fill="#ffd43b" stroke="#c92a2a" stroke-width="4"/><path d="M386 348 L372 420 M414 348 L428 420" stroke="#495057" stroke-width="5"/><path d="M362 418 H438 L430 462 H370Z" fill="#b07a45" stroke="#6f4518" stroke-width="5"/>${fire(400, 410, flame * .34)}</g>`;
  const rocket = y => `<g transform="translate(590 ${f(y)})" ${RJ}><path d="M-30 0 V-84 C-30 -128 -10 -148 0 -156 C10 -148 30 -128 30 -84 V0Z" fill="#f8f9fa" stroke="#364fc7" stroke-width="6"/><path d="M-22 -122 C-14 -140 -6 -150 0 -156 C6 -150 14 -140 22 -122Z" fill="#fa5252"/><circle cy="-78" r="14" fill="#a5d8ff" stroke="#364fc7" stroke-width="5"/><path d="M-30 -40 L-54 8 L-30 0Z M30 -40 L54 8 L30 0Z" fill="#fa5252" stroke="#c92a2a" stroke-width="5"/></g>`;
  const airbag = press => `<g ${RJ}><path d="M250 420 C300 450 420 446 500 436 C540 432 560 428 590 420 V388" fill="none" stroke="#868e96" stroke-width="14"/><path d="M92 430 C78 ${430 - 110 + press * 84} 130 ${430 - 140 + press * 112} 176 ${430 - 140 + press * 112} C222 ${430 - 140 + press * 112} 274 ${430 - 110 + press * 84} 260 430Z" fill="#69db7c" stroke="#2b8a3e" stroke-width="7"/></g>`;

  /* =========================================================
     s4231 기체의 무게 [4과15-01]
     ========================================================= */
  if (has('s4231')) {
    const sodaArt = puff => svg(`${day()}${desk(440)}${pet(400, 440, { water: 120, cap: false })}${[[386, 390], [416, 360], [398, 340], [380, 366], [420, 402]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}${puff ? balloon(400, 212, 64) : `<path d="M376 208 q24 -30 48 0 q20 30 50 40 q10 14 -8 20 q-40 0 -56 -34 q-10 -12 -26 -12Z" fill="#f06595" stroke="#a61e4d" stroke-width="5" ${RJ}/>`}`, puff ? '풍선이 부푼 탄산수병' : '풍선을 씌운 탄산수병');
    const hookArt = () => sodaArt(true);
    const FIRST = ['가벼워져요', '그대로예요', '무거워져요', '아직 잘 모르겠어요'];
    function weigh(k, p) {
      const run = seg(p, .15, .75), after = p >= .85;
      if (k === 'push') {
        const sq = p > .15 && p < .75 ? Math.abs(Math.sin(run * Math.PI * 6)) : 0;
        return svg(`${day()}${scale(400, 390, after ? '48.8 g' : '48.5 g')}${pet(400, 390, { cap: false, bulge: run * .35 })}${airCap(400, 158, sq)}${p > .15 && p < .75 ? arrow(400, 14, 400, 56) : ''}${p >= 1 ? chip(660, 150, '공기를', 36, '#047857') + chip(660, 196, '넣은 뒤', 36, '#047857') + chip(660, 262, '늘었어요', 40, '#047857') : chip(660, 170, p > .15 ? '누르는 중' : '넣기 전', 36)}${chip(140, 170, '페트병', 36)}`, '공기를 넣을 때의 무게');
      }
      const pull = p > .15 && p < .75 ? .2 + Math.abs(Math.sin(run * Math.PI * 4)) * .8 : p > .1 && p <= .15 ? .2 : 0;
      return svg(`${day()}${scale(400, 390, after ? '279.8 g' : '280.3 g')}${vac(400, 390, pull)}${p >= 1 ? chip(660, 150, '공기를', 36, '#047857') + chip(660, 196, '뺀 뒤', 36, '#047857') + chip(660, 262, '줄었어요', 40, '#047857') : chip(660, 170, p > .15 ? '빼는 중' : '빼기 전', 36)}${chip(150, 280, '빈 용기', 36)}`, '공기를 뺄 때의 무게');
    }
    const WW = ['공기는 안 보이니까', '공기도 물질일 것 같아서', '풍선이 가벼우니까', G];
    const W3 = [['U', '늘어나요'], ['S', '그대로예요'], ['D', '줄어들어요']];
    const WEIGH = [
      { k: 'push', btn: '➕ 공기 넣기', q: '페트병에 <em>공기를 더 넣으면</em> 저울의 수는?', picks: W3, whys: WW, go: '🫱 공기 넣기', ans: ['U'], ms: 4200, play: p => weigh('push', p), result: { name: '공기 넣기', what: '48.5 g → 48.8 g 늘었어요', note: '들어간 공기만큼 무거워져요' } },
      { k: 'pull', btn: '➖ 공기 빼기', q: '튼튼한 용기에서 <em>공기를 빼면</em> 저울의 수는?', picks: W3, whys: WW, go: '⬆️ 공기 빼기', ans: ['D'], ms: 4200, play: p => weigh('pull', p), result: { name: '공기 빼기', what: '280.3 g → 279.8 g 줄었어요', note: '빠져나간 공기만큼 가벼워져요' } },
    ];
    const room = () => svg(`${day('#f4f0e8')}<path d="M100 80 H700 L780 30 H20Z" fill="#e9ecef"/><path d="M100 80 H700 V360 H100Z" fill="#fff9ec" stroke="#c9b896" stroke-width="5"/><path d="M100 360 H700 L800 500 H0Z" fill="#d8b98f"/><rect x="170" y="130" width="150" height="110" fill="#cdeeff" stroke="#8a6a45" stroke-width="7"/><path d="M245 130 V240" stroke="#8a6a45" stroke-width="5"/><rect x="420" y="140" width="220" height="120" rx="6" fill="#2b8a5e" stroke="#8a6a45" stroke-width="8"/>${[250, 400, 550].map(x => `<path d="M${x - 50} 390 H${x + 50} M${x - 36} 390 V448 M${x + 36} 390 V448" stroke="#8a6a45" stroke-width="10" ${RJ}/>`).join('')}${chip(400, 310, '교실 안 공기: 약 200 kg', 40, '#047857')}`, '교실 안 공기의 무게');
    const tanks = () => svg(`${day()}${desk(440)}${scale(220, 340, '14.2 kg')}${tank(220, 340, '#ffd43b', '#a67c00', '공기')}${scale(580, 340, '12.9 kg')}${tank(580, 340, '#ffd43b', '#a67c00', '공기')}${chip(220, 60, '가', 40)}${chip(580, 60, '나', 40)}`, '무게가 다른 공기통 두 개');
    const card = i => i === 0 ? weigh('push', 1) : i === 1 ? weigh('pull', 1) : i === 2 ? room() : sodaArt(true);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>공기</em>는 눈에 안 보이니까 무게가 없어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['저울의 수가 어떻게 바뀌었나요?'], why: '맞아요! 눈에 안 보여도 <em>공기는 무게가 있어요</em>.', art: s => s ? weigh('push', 1) : talk('“공기는 안 보이니', '무게가 없어.”') },
      { q: '친구가 말해요. “용기에서 공기를 <em>빼도</em> 용기는 그대로니까 무게도 그대로야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['빠져나간 것에도 무게가 있어요.'], why: '맞아요! 빠져나간 <em>공기의 무게</em>만큼 줄어요.', art: s => s ? weigh('pull', 1) : talk('“공기를 빼도', '무게는 같아.”') },
    ];
    const Q_PRAC = [
      { q: '크기와 모양이 같은 공기통 <em>가</em>와 <em>나</em>. 공기를 <em>더 많이 쓴</em> 것은?', opts: ['나 (12.9 kg)', '가 (14.2 kg)', '무게로는 알 수 없어요'], ans: '나 (12.9 kg)', keepOrder: true, hints: ['쓰면 통 속 공기가 줄어요.'], why: '맞아요! 더 가벼운 <em>나</em> 통에 공기가 적게 남았어요.', art: () => tanks() },
      { q: '공기를 빼면 무게가 줄어들어요. 이것으로 알 수 있는 것은?', opts: ['공기는 무게가 있어요', '공기는 색깔이 있어요', '공기는 모양이 일정해요'], ans: '공기는 무게가 있어요', hints: ['저울은 무엇을 재나요?'], why: '맞아요! <em>기체도 무게</em>가 있어요.', art: s => s ? weigh('pull', 1) : note(['공기를 빼니', '무게가 줄었다!']) },
      { q: '탄산수병에 씌운 풍선이 부푼 것은 풍선 속에 무엇이 들어갔기 때문일까요?', opts: ['탄산수에서 나온 기체', '햇빛', '아무것도 안 들어갔어요'], ans: '탄산수에서 나온 기체', hints: ['기체도 공간을 차지해요.'], why: '맞아요! 탄산수에서 나온 <em>기체</em>가 풍선 속을 채웠어요.', art: s => sodaArt(true) },
    ];
    window.SROOM.add({
      id: 's4231', labStep: 2, reviewLabel: '🔍 저울 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 탄산수병에 씌운 풍선이 <em>부풀었어요</em>. 안에 든 기체도 무게가 있을까?`, sub: '저울로 재어 봐요!' }),
        S_.first({ art: hookArt, q: '병에 <em>공기를 더 넣으면</em> 병의 무게는?', opts: FIRST }),
        S_.trials({ key: 'weigh', head: '<em>전자저울</em>로 무게가 바뀌는지 재어 봐요.', art: k => k ? weigh(k, 0) : svg(`${day()}${scale(400, 390, '0.0 g')}`, '전자저울'), thumb: k => thumbOf(weigh(k, 1)), cases: WEIGH, after: conclude('공기를 넣으면 무게가 늘고, 빼면 줄어요. 공기 같은 기체도 무게가 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['용기에 공기를 <em>넣으면</em> 무게가 늘어나요.', '용기에서 공기를 <em>빼면</em> 무게가 줄어들어요.', '공기 같은 <em>기체도 무게</em>가 있어요. 교실 안 공기는 약 200 kg이에요.', '기체는 눈에 잘 보이지 않아도 <em>공간을 차지</em>해요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>공기에 무게가 있다</em>는 것을 어떻게 알 수 있는지 말해 봐요.', wonders: ['하늘의 공기는 얼마나 무거울까?', '헬륨 풍선은 왜 뜰까?', '공기를 다 빼면 어떻게 될까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 공기의 무게를 알아냈어요!`,
      qNames: { m0: '안 보이는 공기', m1: '공기 빼기', p0: '공기통', p1: '기체의 무게', p2: '풍선 속 기체' },
      preds: predsOf([['weigh', WEIGH]]),
      talk: ['바람 빠진 공과 가득 찬 공을 부엌 저울에 올려 볼까?', '“안 보이는데 있는 것, 또 뭐가 있을까?”'],
      limits: ['저울의 수는 병과 마개까지 함께 잰 것이에요. 공기만의 무게가 아니에요.', '그림의 숫자는 예시예요. 실제 실험에서는 조금씩 다를 수 있어요.', '집에서는 병에 공기를 세게 넣지 않아요. 마개가 튈 수 있어요.'],
    });
  }

  /* =========================================================
     s4232 온도와 기체의 부피 [4과15-02]
     ========================================================= */
  if (has('s4232')) {
    function film(k, p) {
      const down = ease(seg(p, .1, .45)), t = ease(seg(p, .45, .95)), warm = k === 'warm';
      const b = lerp(268, 436, down);
      return svg(`${day()}${desk(440)}${beaker(400, 440, warm ? 'warm' : 'ice')}${flask(400, b, warm ? t : -t)}${beakerFront(400, 440)}${chip(120, 80, warm ? '따뜻한 물' : '얼음물', 40, warm ? '#c2410c' : '#1864ab')}${p >= 1 ? done_(warm ? '비누막이 부풀어 올랐어요' : '비누막이 안으로 내려갔어요') : ''}`, `${warm ? '따뜻한 물' : '얼음물'}에 넣은 플라스크`);
    }
    const flask0 = () => svg(`${day()}${desk(440)}${flask(400, 440, 0)}${chip(600, 214, '비누막', 36)}<path d="M550 204 L440 206" stroke="#7048e8" stroke-width="5" ${RJ}/>`, '입구에 비누막이 있는 플라스크');
    function place(k, p) {
      const t = ease(seg(p, .2, .9)), out = k === 'out';
      const r = out ? lerp(104, 72, t) : lerp(72, 104, t);
      const bg = out ? `${day('#e3f2fd')}${Array.from({ length: 26 }, (_, i) => `<circle cx="${f(rnd(i * 7, 780) + 10)}" cy="${f((rnd(i * 13, 420) + p * 90) % 420 + 10)}" r="6" fill="#fff" stroke="#bbdefb" stroke-width="2"/>`).join('')}<path d="M0 430 C200 410 560 450 800 424 V500 H0Z" fill="#fff" stroke="#bbdefb" stroke-width="4"/>` : `${day('#fff3e0')}<rect x="60" y="80" width="170" height="150" fill="#cdeeff" stroke="#8a6a45" stroke-width="9"/><path d="M145 80 V230 M60 155 H230" stroke="#8a6a45" stroke-width="6"/><rect x="580" y="290" width="170" height="130" rx="12" fill="#c0392b" stroke="#7f241a" stroke-width="6"/>${fire(665, 410, .6)}${desk(440)}`;
      return svg(`${bg}<path d="M400 400 q-18 22 4 44" fill="none" stroke="#495057" stroke-width="4"/>${balloon(400, 396, r)}${chip(400, 60, out ? '추운 겨울, 밖에 두기' : '따뜻한 방에 두기', 38)}${p >= 1 ? done_(out ? '풍선이 쪼그라들었어요' : '풍선이 부풀어 올랐어요') : ''}`, `풍선을 ${out ? '추운 밖' : '따뜻한 방'}에 둘 때`);
    }
    const hookArt = () => svg(`${day()}${desk(440)}<g ${RJ}><path d="M300 300 C300 240 340 200 400 200 C430 200 452 210 468 226 C446 244 440 270 456 296 C470 310 488 306 498 298 C496 358 456 400 400 400 C340 400 300 360 300 300Z" fill="#fff" stroke="#868e96" stroke-width="7"/><path d="M468 226 C446 244 440 270 456 296 C470 310 488 306 498 298" fill="#f1f3f5" stroke="#868e96" stroke-width="5"/><path d="M330 262 C340 236 362 224 388 222" fill="none" stroke="#dee2e6" stroke-width="10"/></g>${chip(400, 120, '찌그러진 탁구공', 40)}`, '찌그러진 탁구공');
    const FIRST = ['찌그러진 곳이 펴져요', '더 찌그러져요', '아무 일도 없어요', '아직 잘 모르겠어요'];
    const bagArt = hot => svg(`${day('#fff8ee')}${desk(440)}${snack(470, 270, hot ? 1 : 0)}<g ${RJ}><path d="M70 196 Q70 150 130 150 H230 L262 168 V232 L230 250 H170 L154 340 H104 L116 250 Q70 246 70 196Z" fill="#9775fa" stroke="#5f3dc4" stroke-width="7"/></g>${hot ? [176, 200, 224].map(y => `<path d="M278 ${y} q20 -12 40 0 t40 0" fill="none" stroke="#e8590c" stroke-width="7" ${RJ}/>`).join('') : ''}${hot ? done_('따뜻해지니 봉지가 부풀었어요') : ''}`, hot ? '뜨거운 바람에 부푼 과자 봉지' : '과자 봉지와 머리 말리개');
    const TW = ['물이 밀어 올릴 것 같아서', '온도가 달라지니까', '플라스크가 커지거나 작아져서', G];
    const F3 = [['U', '밖으로 부풀어요'], ['F', '그대로 평평해요'], ['D', '안으로 내려가요']];
    const FILM = [
      { k: 'warm', btn: '♨️ 따뜻한 물', q: '비누막이 있는 플라스크를 <em>따뜻한 물</em>에 넣으면?', picks: F3, whys: TW, go: '🫙 넣어 보기', ans: ['U'], ms: 4200, play: p => film('warm', p), result: { name: '따뜻한 물', what: '비누막이 부풀어 올라요', note: '속 기체의 부피가 늘어요' } },
      { k: 'ice', btn: '🧊 얼음물', q: '비누막이 있는 플라스크를 <em>얼음물</em>에 넣으면?', picks: F3, whys: TW, go: '🫙 넣어 보기', ans: ['D'], ms: 4200, play: p => film('ice', p), result: { name: '얼음물', what: '비누막이 안으로 내려가요', note: '속 기체의 부피가 줄어요' } },
    ];
    const PW = ['아까 플라스크처럼', '풍선 고무가 얼거나 녹아서', '바람이 새어 나가서', G];
    const PLACE = [
      { k: 'out', btn: '❄️ 추운 밖', q: '부푼 풍선을 <em>추운 겨울 밖</em>에 두면?', picks: [['S', '쪼그라들어요'], ['B', '더 부풀어요'], ['F', '그대로예요']], whys: PW, go: '⏳ 두어 보기', ans: ['S'], ms: 4000, play: p => place('out', p), result: { name: '추운 밖', what: '풍선이 쪼그라들어요', note: '온도↓ → 부피↓' } },
      { k: 'in', btn: '🏠 따뜻한 방', q: '쪼그라든 풍선을 <em>따뜻한 방</em>으로 가져오면?', picks: [['S', '더 쪼그라들어요'], ['B', '다시 부풀어요'], ['F', '그대로예요']], whys: PW, go: '⏳ 두어 보기', ans: ['B'], ms: 4000, play: p => place('in', p), result: { name: '따뜻한 방', what: '풍선이 다시 부풀어요', note: '온도↑ → 부피↑' } },
    ];
    const card = i => i === 0 ? film('warm', 1) : i === 1 ? film('ice', 1) : i === 2 ? place('out', 1) : bagArt(true);
    const Q_MYTH = [
      { q: '친구가 말해요. “플라스크 속은 <em>비어 있어서</em> 아무것도 안 늘어나.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['빈 것처럼 보여도 공기가 들어 있어요.'], why: '맞아요! 플라스크 속 <em>공기의 부피</em>가 늘어난 거예요.', art: s => s ? film('warm', 1) : talk('“속은 비었으니', '늘 것이 없어.”') },
      { q: '친구가 말해요. “추운 곳에서 쪼그라든 풍선은 <em>바람이 새서</em> 다시는 안 부풀어.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['따뜻한 방으로 가져왔더니?'], why: '맞아요! 온도가 높아지면 <em>다시 부풀어요</em>.', art: s => s ? place('in', 1) : talk('“바람이 샜으니', '다시 안 커져.”') },
    ];
    const Q_PRAC = [
      { q: '기체의 온도가 <em>높아지면</em> 기체의 부피는?', opts: ['늘어나요', '줄어들어요', '변하지 않아요'], ans: '늘어나요', keepOrder: true, hints: ['따뜻한 물의 비누막을 떠올려요.'], why: '맞아요! 온도가 높아지면 부피가 <em>늘어나요</em>.', art: s => s ? film('warm', 1) : note(['온도가 높아지면?']) },
      { q: '<em>찌그러진 탁구공</em>을 펴려면 어떻게 할까요?', opts: ['뜨거운 물에 넣어요', '얼음물에 넣어요', '그늘에 두어요'], ans: '뜨거운 물에 넣어요', hints: ['속 공기의 부피를 늘려야 해요.'], why: '맞아요! 속 공기가 <em>늘어나</em> 공을 밀어 펴요. 뜨거운 물은 어른과 함께!', art: () => hookArt() },
      { q: '여름에 밖에 둔 풍선을 <em>시원한 방</em>으로 옮기면?', opts: ['쪼그라들어요', '더 부풀어요'], ans: '쪼그라들어요', keepOrder: true, cls: 'c2', hints: ['온도가 낮아져요.'], why: '맞아요! 온도가 낮아지면 부피가 <em>줄어들어요</em>.', art: s => s ? place('out', 1) : note(['더운 밖 → 시원한 방']) },
    ];
    window.SROOM.add({
      id: 's4232', labStep: 2, reviewLabel: '🔍 온도 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 탁구공이 <em>찌그러졌어요</em>. 뜨거운 물에 넣으면 어떻게 될까?`, sub: '온도를 바꿔 가며 살펴봐요!' }),
        S_.first({ art: hookArt, q: '찌그러진 탁구공을 <em>뜨거운 물</em>에 넣으면?', opts: FIRST }),
        S_.trials({ key: 'film', head: '<em>비누막</em>의 모양을 지켜봐요.', art: k => k ? film(k, 0) : flask0(), thumb: k => thumbOf(film(k, 1)), cases: FILM, after: conclude('기체의 온도가 높아지면 부피가 늘어나고, 낮아지면 부피가 줄어들어요.') }),
        S_.trials({ key: 'place', head: '<em>풍선</em>도 그럴까요?', art: k => place(k || 'out', 0), thumb: k => thumbOf(place(k, 1)), cases: PLACE, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${bagArt(true)}</div>`)); conclude('과자 봉지에 뜨거운 바람을 불어도 속 기체의 부피가 늘어 부풀어요.')(done); } }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['기체의 온도가 <em>높아지면</em> 부피가 늘어나요.', '기체의 온도가 <em>낮아지면</em> 부피가 줄어들어요.', '추운 곳의 풍선은 <em>쪼그라들고</em> 따뜻한 곳에서 다시 부풀어요.', '그래서 <em>기체의 부피는 온도에 따라</em> 달라져요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>찌그러진 탁구공</em>이 펴지는 까닭을 말해 봐요.', wonders: ['물이 든 병을 얼리면?', '여름에 자전거 바퀴는?', '뜨거운 국그릇 뚜껑은 왜 안 열릴까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 온도와 기체의 부피를 알아냈어요!`,
      qNames: { m0: '빈 플라스크', m1: '쪼그라든 풍선', p0: '온도가 높아지면', p1: '탁구공', p2: '시원한 방' },
      preds: predsOf([['film', FILM], ['place', PLACE]]),
      talk: ['부푼 풍선을 냉장고에 잠깐 넣었다 꺼내 볼까?', '“겨울 아침에 공이 말랑한 까닭은 뭘까?”'],
      limits: ['비누막은 금방 터질 수 있어요. 그림은 터지지 않은 모습이에요.', '뜨거운 물은 화상을 입을 수 있어 꼭 어른과 함께해요.'],
    });
  }

  /* =========================================================
     s4233 압력과 기체의 부피 [4과15-02]
     ========================================================= */
  if (has('s4233')) {
    const PX0 = 380;
    function push(k, p) {
      const t = ease(seg(p, .2, .8)), inK = k === 'in', px = lerp(PX0, inK ? 270 : 500, t);
      const ar = p > .1 && p < .9 ? (inK ? arrow(px + 340, 250, px + 256, 250) : arrow(px + 252, 120, px + 336, 120)) : '';
      return svg(`${day()}<path d="M200 330 V360 H${PX0} V330" fill="none" stroke="#94a3b8" stroke-width="5" ${RJ}/>${chip((200 + PX0) / 2, 400, '처음 크기', 30)}${syringe(px)}${ar}${chip(120, 170, '마개', 34)}${chip(400, 70, inK ? '피스톤 밀기' : '피스톤 당기기', 40)}${p >= 1 ? done_(inK ? '속 기체의 부피가 줄었어요' : '속 기체의 부피가 늘었어요') : ''}`, `주사기 피스톤 ${inK ? '밀기' : '당기기'}`);
    }
    const syr0 = () => svg(`${day()}${syringe(PX0)}${chip(120, 170, '마개', 34)}${chip(330, 370, '공기', 38)}`, '입구를 막은 주사기');
    function hit(k, p) {
      if (k === 'wall') {
        const go = ease(seg(p, .1, .55)), sq = ease(seg(p, .55, .9));
        const sx = 1 - sq * .3, cx = lerp(140, 640 - 110, go) + sq * 110 * .3;
        return svg(`${day()}${desk(420)}<path d="M640 60 H720 V420 H640Z" fill="#c2714f" stroke="#7a3f28" stroke-width="6"/>${[120, 180, 240, 300, 360].map((y, i) => `<path d="M640 ${y} H720 M${i % 2 ? 680 : 664} ${y} v60" stroke="#f1d3c2" stroke-width="5"/>`).join('')}${ball(cx, 270, 110, sx, 1 + sq * .14)}${p >= 1 ? done_('부딪친 순간 공이 찌그러져요') : ''}`, '공이 벽에 부딪치는 순간');
      }
      const fall = ease(seg(p, .1, .55)), dip = ease(seg(p, .5, .9));
      return svg(`${day('#fff8ee')}${desk(424)}${airbed(dip)}${bag(400, lerp(150, 312, fall) + dip * 44)}${p >= 1 ? done_('가방 아래가 움푹 들어가요') : ''}`, '공기 침대에 무거운 가방 올리기');
    }
    const hookArt = () => svg(`${day('#e9f7ef')}<path d="M0 400 H800 V500 H0Z" fill="#8ccf7e"/>${ball(400, 290, 112)}${[[120, 420], [250, 462], [580, 446], [700, 416]].map(([x, y]) => `<path d="M${x - 10} ${y} q2 -14 -4 -22 q10 6 10 18 q2 -18 6 -26 q4 14 2 26 q6 -12 14 -16 q-6 10 -6 20Z" fill="#5f9f48"/>`).join('')}${chip(400, 90, '공기가 든 축구공', 40)}`, '축구공');
    const FIRST = ['공이 찌그러지고 속 공기가 줄어요', '공이 커져요', '아무 변화가 없어요', '아직 잘 모르겠어요'];
    const PW = ['누르면 눌릴 것 같아서', '공기는 빠질 데가 없으니까', '주사기를 써 본 적이 있어서', G];
    const PUSH = [
      { k: 'in', btn: '👉 밀기', q: '입구를 막은 주사기의 <em>피스톤을 밀면</em> 속 공기의 부피는?', picks: [['U', '늘어나요'], ['S', '그대로예요'], ['D', '줄어들어요']], whys: PW, go: '👉 밀어 보기', ans: ['D'], ms: 3600, play: p => push('in', p), result: { name: '피스톤 밀기', what: '기체의 부피가 줄어요', note: '압력을 높였어요' } },
      { k: 'out', btn: '👈 당기기', q: '입구를 막은 주사기의 <em>피스톤을 당기면</em> 속 공기의 부피는?', picks: [['U', '늘어나요'], ['S', '그대로예요'], ['D', '줄어들어요']], whys: PW, go: '👈 당겨 보기', ans: ['U'], ms: 3600, play: p => push('out', p), result: { name: '피스톤 당기기', what: '기체의 부피가 늘어요', note: '압력을 낮췄어요' } },
    ];
    const HW = ['주사기처럼 눌리니까', '공과 침대는 단단하니까', '본 적이 있어서', G];
    const HIT = [
      { k: 'wall', btn: '⚽ 공 부딪치기', q: '공이 벽에 <em>세게 부딪치는 순간</em> 공 속 기체의 부피는?', picks: [['D', '줄어들어요'], ['U', '늘어나요'], ['S', '그대로예요']], whys: HW, go: '⚽ 던져 보기', ans: ['D'], ms: 3200, play: p => hit('wall', p), result: { name: '공이 부딪치는 순간', what: '찌그러지며 부피가 줄어요', note: '압력이 높아져요' } },
      { k: 'bed', btn: '🎒 공기 침대', q: '공기 침대에 <em>무거운 가방</em>을 올리면?', picks: [['U', '가방 아래가 볼록해져요'], ['D', '가방 아래가 움푹 들어가요'], ['S', '아무 변화가 없어요']], whys: HW, go: '🎒 올려 보기', ans: ['D'], ms: 3200, play: p => hit('bed', p), result: { name: '공기 침대', what: '눌린 곳이 움푹 들어가요', note: '내리면 다시 늘어나요' } },
    ];
    const card = i => i === 0 ? push('in', 1) : i === 1 ? push('out', 1) : i === 2 ? hit('wall', 1) : hit('bed', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “피스톤을 밀어 부피가 줄면 <em>주사기 속 공기가 없어진</em> 거야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['입구를 마개로 막았어요.'], why: '맞아요! 막혀 있어 못 나가요. 공기가 차지하는 <em>부피만 줄었어요</em>.', art: s => s ? push('in', 1) : talk('“밀었더니 공기가', '없어졌어.”') },
      { q: '친구가 말해요. “가방을 내려도 움푹 들어간 침대는 <em>그대로</em>야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['누르던 것이 없어지면 압력은?'], why: '맞아요! 압력이 낮아지면 부피가 <em>다시 늘어나요</em>.', art: s => s ? svg(`${day('#fff8ee')}${desk(424)}${airbed(0)}`, '다시 부푼 공기 침대') : talk('“한번 들어가면', '그대로야.”') },
    ];
    const Q_PRAC = [
      { q: '기체에 가하는 압력을 <em>높이면</em> 기체의 부피는?', opts: ['줄어들어요', '늘어나요', '변하지 않아요'], ans: '줄어들어요', hints: ['피스톤을 밀었을 때예요.'], why: '맞아요! 압력이 높아지면 부피가 <em>줄어들어요</em>.', art: s => s ? push('in', 1) : note(['압력을 높이면?']) },
      { q: '기체에 가하는 압력을 <em>낮추면</em> 기체의 부피는?', opts: ['늘어나요', '줄어들어요', '변하지 않아요'], ans: '늘어나요', hints: ['피스톤을 당겼을 때예요.'], why: '맞아요! 압력이 낮아지면 부피가 <em>늘어나요</em>.', art: s => s ? push('out', 1) : note(['압력을 낮추면?']) },
      { q: '<em>마개 닫은 빈 페트병</em>을 손으로 꾹 누르면 속 기체의 부피는?', opts: ['줄어들어요', '늘어나요'], ans: '줄어들어요', keepOrder: true, cls: 'c2', hints: ['누르는 것은 압력을 높이는 거예요.'], why: '맞아요! 병이 찌그러지며 부피가 <em>줄어요</em>.', art: s => svg(`${day()}${desk(440)}${pet(400, 440, { bulge: s ? -1.2 : 0 })}${s ? arrow(220, 320, 310, 320) + arrow(580, 320, 490, 320) : ''}`, s ? '눌려 찌그러진 페트병' : '마개 닫은 빈 페트병') },
    ];
    window.SROOM.add({
      id: 's4233', labStep: 2, reviewLabel: '🔍 주사기 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 공을 <em>뻥 차는 순간</em> 공 속의 공기는 어떻게 될까?`, sub: '주사기로 알아봐요!' }),
        S_.first({ art: hookArt, q: '공을 차는 <em>순간</em> 공은?', opts: FIRST }),
        S_.trials({ key: 'push', head: '입구를 <em>막은 주사기</em>를 밀고 당겨 봐요.', art: k => k ? push(k, 0) : syr0(), thumb: k => thumbOf(push(k, 1)), cases: PUSH, after: conclude('압력을 높이면 기체의 부피가 줄고, 압력을 낮추면 기체의 부피가 늘어요.') }),
        S_.trials({ key: 'hit', head: '<em>생활 속</em>에서도 눌러 봐요.', art: k => hit(k || 'wall', 0), thumb: k => thumbOf(hit(k, 1)), cases: HIT, after: conclude('부딪치거나 무거운 것에 눌리면 기체에 가하는 압력이 높아져 부피가 줄어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['피스톤을 밀어 <em>압력을 높이면</em> 기체의 부피가 줄어요.', '피스톤을 당겨 <em>압력을 낮추면</em> 기체의 부피가 늘어요.', '공이 <em>부딪치는 순간</em>에는 속 기체의 부피가 줄어요.', '그래서 <em>기체의 부피는 압력에 따라</em> 달라져요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>범퍼카</em>가 부딪칠 때 기체가 든 부분은 어떻게 되는지 말해 봐요.', wonders: ['물을 넣은 주사기도 눌릴까?', '깊은 바닷속 거품은?', '타이어는 왜 푹신할까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 압력과 기체의 부피를 알아냈어요!`,
      qNames: { m0: '사라진 공기?', m1: '다시 부풀기', p0: '압력을 높이면', p1: '압력을 낮추면', p2: '페트병 누르기' },
      preds: predsOf([['push', PUSH], ['hit', HIT]]),
      talk: ['약국 주사기(바늘 없는 것)로 손가락으로 입구를 막고 눌러 볼까?', '“풍선을 살짝 누르면 옆은 어떻게 될까?”'],
      limits: ['주사기 입구는 사람에게 향하지 않고, 피스톤을 너무 세게 밀거나 당기지 않아요.', '부피가 얼마나 줄고 느는지는 그림과 실제가 다를 수 있어요.'],
    });
  }

  /* =========================================================
     s4234 온도일까 압력일까 [4과15-02]
     ========================================================= */
  if (has('s4234')) {
    function ex(k, p) {
      const t = ease(seg(p, .25, .85));
      if (k === 'wrap') {
        const inT = ease(seg(p, .1, .35));
        return svg(`${day()}${fridge()}${bowl(lerp(180, 400, inT), 418, t)}${chip(400, 58, '랩 씌운 따뜻한 음식 → 냉장고', 34)}${p >= 1 ? done_('랩이 오목하게 들어가요') : ''}`, '랩 씌운 그릇을 냉장고에 넣기');
      }
      if (k === 'pet') return svg(`${day('#fff3bf')}${sun(660, 100)}${desk(440)}${pet(400, 440, { water: 100, bulge: t })}${chip(400, 90, '햇볕', 40, '#e67700')}${p >= 1 ? done_('페트병이 부풀어요') : ''}`, '햇볕에 둔 페트병');
      if (k === 'shoe') {
        const step = ease(seg(p, .15, .7)), lift = (1 - ease(seg(p, .1, .5))) * 60;
        return svg(`${day('#eef7ff')}<path d="M0 404 H800 V500 H0Z" fill="#ced4da"/>${shoe(ease(seg(p, .5, .85)), lift)}${p > .1 && p < .9 ? arrow(330, 60, 330, 150 - step * 0) : ''}${chip(600, 130, '발을 디딜 때', 36)}${p >= 1 ? done_('공기 주머니가 작아져요') : ''}`, '공기 주머니가 있는 운동화');
      }
      const inT = ease(seg(p, .1, .35));
      return svg(`${day()}${fridge()}${pet(400, lerp(330, 416, inT), { water: 90, bulge: -t * 1.2 })}${chip(400, 58, '마개 닫은 페트병 → 냉장고', 34)}${p >= 1 ? done_('페트병이 찌그러져요') : ''}`, '냉장고에 둔 페트병');
    }
    const hookArt = () => svg(`${day()}${desk(440)}${pet(230, 440, { water: 100 })}${pet(570, 440, { water: 100, bulge: -1.2 })}${chip(230, 80, '처음', 40)}${chip(570, 80, '나중', 40)}${arrow(330, 300, 470, 300, '#868e96')}`, '멀쩡한 페트병과 찌그러진 페트병');
    const FIRST = ['온도 때문이에요', '압력 때문이에요', '물이 새서 그래요', '아직 잘 모르겠어요'];
    const CAUSE = [['TU', '온도가 높아져서'], ['TD', '온도가 낮아져서'], ['PU', '누르는 압력 때문에']];
    const WW = ['어디에 두었는지 보고', '무엇이 누르는지 보고', '실험에서 본 것과 비슷해서', G];
    const mk = (k, btn, q, ans, what) => ({ k, btn, q, picks: CAUSE, whys: WW, go: '🔎 지켜보기', ans: [ans], ms: 3800, play: p => ex(k, p), result: { name: btn.replace(/^\S+ /, ''), what, note: ans === 'PU' ? '압력↑ → 부피↓' : ans === 'TU' ? '온도↑ → 부피↑' : '온도↓ → 부피↓' } });
    const EX1 = [mk('pet', '☀️ 햇볕의 병', '물이 반쯤 든 병을 <em>햇볕</em>에 두었더니 부풀었어요. 까닭은?', 'TU', '온도가 높아져 부풀어요'), mk('cold', '🧊 냉장고의 병', '물이 반쯤 든 병을 <em>냉장고</em>에 두었더니 찌그러졌어요. 까닭은?', 'TD', '온도가 낮아져 찌그러져요')];
    const EX2 = [mk('shoe', '👟 공기 운동화', '운동화를 신고 <em>발을 디디면</em> 공기 주머니가 작아져요. 까닭은?', 'PU', '눌려서 작아져요'), mk('wrap', '🥣 랩 씌운 그릇', '랩 씌운 따뜻한 음식을 <em>냉장고</em>에 두면 랩이 들어가요. 까닭은?', 'TD', '온도가 낮아져 들어가요')];
    const two = () => svg(`${day()}<rect x="30" y="50" width="350" height="400" rx="26" fill="#fff" stroke="#e8590c" stroke-width="7"/><rect x="420" y="50" width="350" height="400" rx="26" fill="#fff" stroke="#1971c2" stroke-width="7"/>${chip(205, 108, '온도', 46, '#c2410c')}${chip(595, 108, '압력', 46, '#1864ab')}${chip(205, 200, '햇볕의 병 ↑', 34)}${chip(205, 280, '냉장고의 병 ↓', 34)}${chip(205, 360, '랩 씌운 그릇 ↓', 34)}${chip(595, 200, '공기 운동화 ↓', 34)}${chip(595, 280, '호핑볼에 앉기 ↓', 34)}${chip(595, 360, '짐 실은 타이어 ↓', 34)}`, '온도 때문인 예와 압력 때문인 예');
    const card = i => i === 0 ? ex('pet', 1) : i === 1 ? ex('cold', 1) : i === 2 ? ex('shoe', 1) : two();
    const jar = open => svg(`${day('#fff8ee')}${desk(440)}${beaker(400, 440, 'warm')}<g ${RJ}><path d="M326 190 H474 V420 Q474 434 458 434 H342 Q326 434 326 420Z" fill="#f08c4a" fill-opacity=".85" stroke="#4a8cb8" stroke-width="6"/><path d="M326 250 H474" stroke="#ffd8a8" stroke-width="8"/><rect x="316" y="${open ? 120 : 160}" width="168" height="34" rx="8" fill="#e03131" stroke="#8a1c1c" stroke-width="5" transform="rotate(${open ? -14 : 0} 400 ${open ? 137 : 177})"/></g>${beakerFront(400, 440)}${chip(400, 76, open ? '뚜껑이 열렸어요' : '안 열리는 잼 뚜껑', 38)}`, open ? '열린 잼 병' : '뜨거운 물에 담근 잼 병');
    const Q_MYTH = [
      { q: '친구가 말해요. “풍선이나 병의 크기가 바뀌면 <em>언제나 온도</em> 때문이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['운동화는 온도가 바뀌었나요?'], why: '맞아요! <em>압력</em> 때문에 바뀌기도 해요.', art: s => s ? ex('shoe', 1) : talk('“크기가 바뀌면', '다 온도 탓이야.”') },
      { q: '친구가 말해요. “찌그러진 병은 <em>속 공기가 사라져서</em> 그래.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['마개를 닫아 두었어요.'], why: '맞아요! 공기는 그대로이고 <em>온도가 낮아져 부피가 줄었어요</em>.', art: s => s ? ex('cold', 1) : talk('“병 속 공기가', '없어진 거야.”') },
    ];
    const Q_PRAC = [
      { q: '<em>온도</em> 때문에 기체의 부피가 달라진 예는?', opts: ['햇볕에 둔 과자 봉지가 부풀었다', '호핑볼에 앉으니 찌그러졌다', '사람이 많이 타니 타이어가 눌렸다'], ans: '햇볕에 둔 과자 봉지가 부풀었다', hints: ['누르는 것이 없는 것을 골라요.'], why: '맞아요! 햇볕에 <em>온도</em>가 높아졌어요.', art: s => s ? two() : note(['온도 때문인 것은?']) },
      { q: '<em>압력</em> 때문에 기체의 부피가 달라진 예는?', opts: ['호핑볼에 앉으니 찌그러졌다', '냉장고에 둔 병이 찌그러졌다', '햇볕에 둔 병이 부풀었다'], ans: '호핑볼에 앉으니 찌그러졌다', hints: ['무언가 누르는 것을 골라요.'], why: '맞아요! 몸의 무게가 <em>눌렀어요</em>.', art: s => s ? two() : note(['압력 때문인 것은?']) },
      { q: '<em>안 열리는 잼 뚜껑</em>. 병 아랫부분을 뜨거운 물에 담그면 왜 열릴까요?', opts: ['속 기체의 부피가 늘어 뚜껑을 밀어서', '속 기체가 사라져서', '잼이 가벼워져서'], ans: '속 기체의 부피가 늘어 뚜껑을 밀어서', hints: ['온도가 높아지면 부피는?'], why: '맞아요! 늘어난 기체가 <em>뚜껑을 밀어요</em>. 뜨거운 물은 어른과 함께!', art: s => jar(s) },
    ];
    window.SROOM.add({
      id: 's4234', labStep: 2, reviewLabel: '🔍 생활 속 예 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 마개를 닫아 둔 병이 <em>찌그러졌어요</em>. 누가 그랬을까?`, sub: '온도일까, 압력일까?' }),
        S_.first({ art: hookArt, q: '아무도 안 눌렀는데 병이 찌그러진 까닭은?', opts: FIRST }),
        S_.trials({ key: 'a', head: '<em>까닭</em>을 골라 보고 지켜봐요. (1)', art: k => k ? ex(k, 0) : hookArt(), thumb: k => thumbOf(ex(k, 1)), cases: EX1, after: conclude('햇볕처럼 온도가 높아지면 부풀고, 냉장고처럼 온도가 낮아지면 찌그러져요.') }),
        S_.trials({ key: 'b', head: '<em>까닭</em>을 골라 보고 지켜봐요. (2)', art: k => ex(k || 'shoe', 0), thumb: k => thumbOf(ex(k, 1)), cases: EX2, after: conclude('무엇이 누르면 압력 때문이고, 따뜻함과 차가움이 바뀌면 온도 때문이에요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['온도가 <em>높아지면</em> 부풀어요. 햇볕에 둔 병이 그래요.', '온도가 <em>낮아지면</em> 줄어요. 냉장고의 병이 그래요.', '<em>눌리면</em> 줄어요. 공기 운동화가 그래요.', '까닭을 찾을 때는 <em>온도</em>와 <em>압력</em>을 살펴요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '우리 집에서 <em>기체의 부피가 바뀌는 예</em>를 하나 말해 봐요.', wonders: ['비행기에서 과자 봉지는?', '자전거 바퀴는 여름에 어떨까?', '빵은 왜 부풀까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 온도와 압력을 구별했어요!`,
      qNames: { m0: '언제나 온도?', m1: '사라진 공기?', p0: '온도 때문', p1: '압력 때문', p2: '잼 뚜껑' },
      preds: predsOf([['a', EX1], ['b', EX2]]),
      talk: ['빈 페트병 마개를 닫아 냉동실에 넣었다가 꺼내 볼까?', '“이건 온도 때문일까, 압력 때문일까?”'],
      limits: ['실제로 병이 찌그러지고 부푸는 정도는 그림보다 작을 수 있어요.', '마개를 닫은 병을 뜨거운 곳에 오래 두지 않아요.'],
    });
  }

  /* =========================================================
     s4235 생활 속 여러 기체 [4과15-03]
     ========================================================= */
  if (has('s4235')) {
    const GAS = { o: ['산소', '#ffa8a8', '#c92a2a'], c: ['이산화 탄소', '#b2f2bb', '#2b8a3e'], n: ['질소', '#bac8ff', '#364fc7'] };
    function jarGas(k, p) {
      const t = ease(seg(p, .2, .55)), u = ease(seg(p, .45, .9)), ox = k === 'o';
      const flame = ox ? 1 + u * .75 : 1 - u;
      return svg(`${day('#f6f1e7')}${desk(430)}${candle(flame, !ox && u > .6 ? (u - .6) * 2.2 : 0, GAS[k][1], t)}${tank(690, 420, GAS[k][1], GAS[k][2], GAS[k][0])}<path d="M690 168 C690 70 520 60 470 150 L464 200" fill="none" stroke="#868e96" stroke-width="12" ${RJ}/>${chip(130, 90, GAS[k][0], 40, GAS[k][2])}${p >= 1 ? done_(ox ? '불꽃이 더 크고 밝게 타요' : '촛불이 꺼졌어요') : ''}`, `${GAS[k][0]}를 넣은 병 속 촛불`);
    }
    const jar0 = () => svg(`${day('#f6f1e7')}${desk(430)}${candle(1)}`, '유리병 속 촛불');
    function use(k, p) {
      const t = ease(seg(p, .2, .85));
      if (k === 'snack') return svg(`${day('#fff8ee')}${desk(440)}${snack(400, 300, t, p >= 1 ? '질소' : '')}${tank(130, 440, p > .15 ? '#bac8ff' : '#e9ecef', p > .15 ? '#364fc7' : '#868e96', p > .15 ? '질소' : '?')}${p > .15 && p < .9 ? arrow(196, 260, 286, 260, '#364fc7') : ''}${p >= 1 ? done_('과자가 덜 상하고 덜 부서져요') : ''}`, '과자 봉지에 질소 채우기');
      if (k === 'mask') {
        const flow = p > .2 ? Array.from({ length: 5 }, (_, i) => { const u = (t * 2 + i / 5) % 1; const bz = (a, b, c, d) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d; return `<circle cx="${f(bz(214, 290, 400, 492))}" cy="${f(bz(188, 330, 340, 268))}" r="8" fill="#e03131"/>`; }).join('') : '';
        return svg(`${day('#f1f8ff')}${desk(440)}${tank(200, 440, p > .15 ? '#ffa8a8' : '#e9ecef', p > .15 ? '#c92a2a' : '#868e96', p > .15 ? '산소' : '?')}<path d="M214 188 C290 330 400 340 492 268" fill="none" stroke="#74c0fc" stroke-width="16" ${RJ}/>${flow}<g ${RJ}><path d="M488 250 C488 190 540 150 586 156 C640 164 668 220 662 268 C656 300 628 318 592 316 C540 312 500 296 488 250Z" fill="#d0ebff" fill-opacity=".85" stroke="#1971c2" stroke-width="7"/><path d="M660 222 C712 190 720 290 660 284" fill="none" stroke="#868e96" stroke-width="7"/></g>${p >= 1 ? done_('숨쉬기 힘든 환자를 도와요') : chip(580, 110, '호흡 장치', 36)}`, '산소 호흡 장치');
      }
      const spray = p > .2 ? Array.from({ length: 22 }, (_, i) => { const u = ((i / 22) + t * 1.5) % 1; return i / 22 < t * 1.4 ? `<circle cx="${f(lerp(300, 580, u))}" cy="${f(lerp(270, 390, u) + (rnd(i, 70) - 35) * u)}" r="${f(8 + u * 16)}" fill="#e9f7ef" stroke="#8ce99a" stroke-width="3" opacity=".85"/>` : ''; }).join('') : '';
      return svg(`${day('#fff5f5')}${desk(430)}<g ${RJ}><path d="M130 420 V220 Q130 180 190 180 Q250 180 250 220 V420 Q190 434 130 420Z" fill="#e03131" stroke="#8a1c1c" stroke-width="6"/><rect x="164" y="150" width="52" height="32" fill="#495057"/><path d="M150 144 H232" stroke="#212529" stroke-width="14"/><path d="M216 162 C264 164 270 220 300 262" fill="none" stroke="#212529" stroke-width="18"/>${p > .15 ? `<text x="190" y="300" font-size="26" text-anchor="middle" fill="#fff">이산화</text><text x="190" y="336" font-size="26" text-anchor="middle" fill="#fff">탄소</text>` : `<text x="190" y="326" font-size="52" text-anchor="middle" fill="#fff">?</text>`}</g>${fire(590, 428, 1.25 * (1 - ease(seg(p, .4, .95))))}${spray}${p >= 1 ? done_('타는 것을 막아 불을 꺼요') : chip(190, 100, '소화기', 36)}`, '이산화 탄소 소화기');
    }
    const trio = (show) => svg(`${day()}${desk(440)}${tank(170, 440, '#bac8ff', '#364fc7', '질소')}${tank(400, 440, '#ffa8a8', '#c92a2a', '산소')}${tank(630, 440, '#b2f2bb', '#2b8a3e', '이산화 탄소')}${show ? chip(400, 80, '모두 색깔과 냄새가 없어요', 40, '#047857') + chip(400, 140, '(통 색은 구별하려고 칠한 것)', 30) : ''}`, '질소, 산소, 이산화 탄소');
    const hookArt = () => svg(`${day('#fff8ee')}${desk(440)}${snack(400, 290, 1)}${chip(400, 100, '빵빵한 과자 봉지', 40)}`, '빵빵한 과자 봉지');
    const FIRST = ['산소', '질소', '아무것도 없는 빈 공간', '아직 잘 모르겠어요'];
    const CW = ['불이 타려면 산소가 필요하니까', '이름을 들어 본 적이 있어서', '소화기가 생각나서', G];
    const F3 = [['B', '더 세게 타요'], ['S', '그대로 타요'], ['O', '꺼져요']];
    const mk = (k, ans, what, noteT) => ({ k, btn: `${k === 'o' ? '🔴' : k === 'c' ? '🟢' : '🔵'} ${GAS[k][0]}`, q: `촛불이 켜진 병에 <em>${GAS[k][0]}</em>를 채우면?`, picks: F3, whys: CW, go: '🫙 채워 보기', ans: [ans], ms: 4200, play: p => jarGas(k, p), result: { name: GAS[k][0], what, note: noteT } });
    const BURN = [mk('o', 'B', '더 세게 타요', '탈 때 필요한 기체'), mk('c', 'O', '촛불이 꺼져요', '타는 것을 막아요'), mk('n', 'O', '촛불이 꺼져요', '질소 속에서도 못 타요')];
    BURN[2].q = '촛불이 켜진 병에 <em>질소</em>를 채우면?';
    BURN[0].q = '촛불이 켜진 병에 <em>산소</em>를 채우면?';
    BURN[1].q = '촛불이 켜진 병에 <em>이산화 탄소</em>를 채우면?';
    const UW = ['촛불 실험을 떠올려서', '본 적이 있어서', '이름이 어울려서', G];
    const U3 = [['o', '산소'], ['c', '이산화 탄소'], ['n', '질소']];
    const USE = [
      { k: 'snack', btn: '🍟 과자 봉지', q: '<em>과자 봉지</em>를 채워 내용물을 지키는 기체는?', picks: U3, whys: UW, go: '🔎 알아보기', ans: ['n'], ms: 3600, play: p => use('snack', p), result: { name: '과자 봉지', what: '질소', note: '비행기 타이어·에어백에도' } },
      { k: 'mask', btn: '😷 호흡 장치', q: '숨쉬기 힘든 <em>환자의 호흡 장치</em>에 쓰는 기체는?', picks: U3, whys: UW, go: '🔎 알아보기', ans: ['o'], ms: 3600, play: p => use('mask', p), result: { name: '호흡 장치', what: '산소', note: '금속을 자를 때도' } },
      { k: 'ext', btn: '🧯 소화기', q: '<em>불을 끄는 소화기</em>에 넣기 좋은 기체는?', picks: U3, whys: UW, go: '🔎 알아보기', ans: ['c'], ms: 3600, play: p => use('ext', p), result: { name: '소화기', what: '이산화 탄소', note: '탄산음료·구명조끼에도' } },
    ];
    const card = i => i === 0 ? trio(true) : i === 1 ? jarGas('o', 1) : i === 2 ? use('ext', 1) : use('snack', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “타는 것을 막는 기체는 <em>이산화 탄소뿐</em>이야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['질소를 채웠을 때 촛불은?'], why: '맞아요! <em>질소</em> 속에서도 촛불이 꺼졌어요.', art: s => s ? jarGas('n', 1) : talk('“불을 막는 건', '이산화 탄소뿐이야.”') },
      { q: '친구가 말해요. “<em>산소 캔</em>은 촛불 옆에서 뿌려도 괜찮아.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['산소를 채운 촛불은?'], why: '맞아요! 불이 크게 번질 수 있어 <em>위험해요</em>.', art: s => s ? jarGas('o', 1) : talk('“산소 캔은 불', '옆에서 써도 돼.”') },
    ];
    const Q_PRAC = [
      { q: '질소, 산소, 이산화 탄소의 <em>같은 점</em>은?', opts: ['색깔과 냄새가 없어요', '모두 불을 잘 타게 해요', '모두 노란색이에요'], ans: '색깔과 냄새가 없어요', hints: ['눈으로 구별할 수 있었나요?'], why: '맞아요! 셋 다 <em>색깔과 냄새가 없어요</em>.', art: s => trio(s) },
      { q: '<em>탄산음료</em>를 만들 때 넣는 기체는?', opts: ['이산화 탄소', '산소', '질소'], ans: '이산화 탄소', hints: ['소화기에도 들어 있어요.'], why: '맞아요! <em>이산화 탄소</em>예요.', art: s => svg(`${day('#f1f8ff')}${desk(440)}${pet(400, 440, { water: 150, tint: '#e9f7ef' })}${[[386, 400], [414, 366], [396, 330], [378, 356], [422, 410], [404, 386]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}${s ? chip(400, 100, '이산화 탄소', 40, '#2b8a3e') : ''}`, '거품이 올라오는 탄산음료') },
      { q: '<em>다른 물질이 탈 때 필요한</em> 기체는?', opts: ['산소', '질소', '이산화 탄소'], ans: '산소', hints: ['촛불이 더 커졌던 기체예요.'], why: '맞아요! <em>산소</em>예요.', art: s => s ? jarGas('o', 1) : note(['탈 때 필요한 기체는?']) },
    ];
    window.SROOM.add({
      id: 's4235', labStep: 2, reviewLabel: '🔍 촛불 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 과자 봉지가 <em>빵빵해요</em>. 이 속에는 무엇이 들었을까?`, sub: '여러 가지 기체를 만나 봐요!' }),
        S_.first({ art: hookArt, q: '과자 봉지를 채운 것은?', opts: FIRST }),
        S_.trials({ key: 'burn', cols: 'c3', head: '기체마다 <em>촛불</em>이 어떻게 되는지 봐요.', art: k => k ? jarGas(k, 0) : jar0(), thumb: k => thumbOf(jarGas(k, 1)), cases: BURN, after: done => { api.reveal(api.add(`<div style="width:100%;aspect-ratio:8/5">${trio(true)}</div>`)); conclude('산소는 물질이 탈 때 필요하고, 이산화 탄소와 질소 속에서는 촛불이 꺼져요.')(done); } }),
        S_.trials({ key: 'use', cols: 'c3', head: '<em>어디에</em> 어떤 기체를 쓸까요?', art: k => k ? use(k, 0) : hookArt(), thumb: k => thumbOf(use(k, 1)), cases: USE, after: conclude('기체의 성질에 맞게 생활 속 여러 곳에서 이용해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['질소, 산소, 이산화 탄소는 <em>색깔과 냄새</em>가 없어요.', '<em>산소</em>는 물질이 탈 때 필요해요. 호흡 장치에 써요.', '<em>이산화 탄소</em>는 타는 것을 막아요. 소화기, 탄산음료에 써요.', '<em>질소</em>는 과자 봉지에 넣어 내용물을 지켜요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => trio(true), opts: FIRST, q: '기체 하나를 골라 <em>성질과 쓰임</em>을 소개해 봐요.', wonders: ['산소는 누가 처음 알아냈을까?', '풍선 속 헬륨은?', '식물은 산소를 만들까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 여러 가지 기체를 알아냈어요!`,
      qNames: { m0: '질소와 불', m1: '산소 캔', p0: '같은 점', p1: '탄산음료', p2: '타는 데 필요한 기체' },
      preds: predsOf([['burn', BURN], ['use', USE]]),
      talk: ['집 안 소화기가 어디 있는지 함께 찾아볼까?', '“과자 봉지에 왜 공기 대신 질소를 넣을까?”'],
      limits: ['촛불 실험은 화면으로만 해요. 불은 어른만 다뤄요.', '기체 통의 색은 구별하려고 칠한 것이에요. 기체는 색깔이 없어요.', '이산화 탄소나 질소만 있는 곳에서는 사람이 숨을 쉴 수 없어요.'],
    });
  }

  /* =========================================================
     s4236 기체의 성질 이용하기 [4과15-04]
     ========================================================= */
  if (has('s4236')) {
    function drop(k, p) {
      const t = ease(seg(p, .35, .95)), warm = k === 'warm';
      const inY = (1 - ease(seg(p, .05, .3))) * -60;
      return svg(`${day()}${desk(448)}${cup(400, warm ? 'warm' : 'ice')}<g transform="translate(0 ${f(inY)})">${dropper(400, warm ? .4 + t * .55 : .4 - t * .36)}</g><path d="M300 182 H352 M448 182 H500" stroke="#94a3b8" stroke-width="5" stroke-dasharray="10 8"/>${chip(236, 194, '처음 높이', 30)}${chip(640, 130, warm ? '따뜻한 물' : '차가운 물', 38, warm ? '#c2410c' : '#1864ab')}${p >= 1 ? done_(warm ? '색 물방울이 올라갔어요' : '색 물방울이 내려갔어요') : ''}`, `${warm ? '따뜻한' : '차가운'} 물에 넣은 스포이트`);
    }
    const drop0 = () => svg(`${day()}${dropper(400, .4)}${chip(560, 190, '색 물방울', 36)}<path d="M504 182 L420 186" stroke="#e03131" stroke-width="5" ${RJ}/>${chip(560, 390, '공기', 36)}<path d="M524 380 L440 380" stroke="#64748b" stroke-width="5" ${RJ}/>`, '색 물방울이 든 스포이트');
    function dev(k, p) {
      if (k === 'air') {
        const press = ease(seg(p, .15, .35)), fly = ease(seg(p, .35, .9));
        return svg(`${day('#e7f5ff')}<path d="M0 436 H800 V500 H0Z" fill="#8ccf7e"/>${airbag(press)}<rect x="560" y="370" width="60" height="26" rx="6" fill="#495057"/>${rocket(378 - fly * 190)}${p > .1 && p < .4 ? arrow(176, 160, 176, 260) : ''}${p >= 1 ? done_('공기 주머니를 누르니 로켓이 날아요') : chip(176, 120, '공기 주머니', 34)}`, '에어 로켓');
      }
      const t = ease(seg(p, .2, .95));
      return svg(`${day('#e7f5ff')}<path d="M0 462 H800 V500 H0Z" fill="#8ccf7e"/>${hotair(t, p > .15 && p < .97 ? 1 : 0)}${p >= 1 ? chip(130, 160, '풍선 속 기체를', 30, '#047857') + chip(130, 204, '데우니', 30, '#047857') + chip(666, 160, '풍선이', 30, '#047857') + chip(666, 204, '부풀었어요', 30, '#047857') : chip(140, 180, '열기구', 36)}`, '열기구 풍선 부풀리기');
    }
    const cupsQ = show => svg(`${day()}${desk(448)}${[[230, .93, '가'], [570, .06, '나']].map(([x, lv, n]) => `<g ${RJ}><path d="M${x - 110} 296 L${x - 94} 434 Q${x - 92} 444 ${x - 80} 444 H${x + 80} Q${x + 92} 444 ${x + 94} 434 L${x + 110} 296" fill="none" stroke="#4a8cb8" stroke-width="5"/><path d="M${x - 102} 326 H${x + 102} L${x + 92} 440 H${x - 92}Z" fill="#cfd8e3" fill-opacity=".6"/></g>${dropper(x, lv)}${chip(x, 58, n, 44)}`).join('')}${show ? chip(230, 486, '따뜻한 물', 34, '#c2410c') + chip(570, 486, '차가운 물', 34, '#1864ab') : ''}`, '색 물방울의 높이가 다른 두 컵');
    const hookArt = () => svg(`${day()}${desk(448)}${[230, 570].map(x => `<g ${RJ}><path d="M${x - 110} 196 L${x - 94} 434 Q${x - 92} 444 ${x - 80} 444 H${x + 80} Q${x + 92} 444 ${x + 94} 434 L${x + 110} 196" fill="none" stroke="#4a8cb8" stroke-width="6"/><path d="M${x - 104} 270 H${x + 104} L${x + 92} 440 H${x - 92}Z" fill="#a5d8ff" fill-opacity=".55"/></g>`).join('')}${chip(400, 100, '어느 쪽이 따뜻한 물일까?', 40)}`, '똑같아 보이는 물 두 컵');
    const FIRST = ['손가락을 넣어 봐야만 알아요', '기체의 부피가 바뀌는 것을 보면 알아요', '눈으로 색을 보면 알아요', '아직 잘 모르겠어요'];
    const DW = ['온도가 높으면 기체가 늘어나니까', '따뜻한 것은 위로 가니까', '물이 밀어서', G];
    const D3 = [['U', '올라가요'], ['S', '그대로예요'], ['D', '내려가요']];
    const DROP = [
      { k: 'warm', btn: '♨️ 따뜻한 물', q: '스포이트 머리를 <em>따뜻한 물</em>에 넣으면 색 물방울은?', picks: D3, whys: DW, go: '💧 넣어 보기', ans: ['U'], ms: 4000, play: p => drop('warm', p), result: { name: '따뜻한 물', what: '물방울이 올라가요', note: '속 공기가 늘었어요' } },
      { k: 'ice', btn: '🧊 차가운 물', q: '스포이트 머리를 <em>차가운 물</em>에 넣으면 색 물방울은?', picks: D3, whys: DW, go: '💧 넣어 보기', ans: ['D'], ms: 4000, play: p => drop('ice', p), result: { name: '차가운 물', what: '물방울이 내려가요', note: '속 공기가 줄었어요' } },
    ];
    const VW = ['눌리면 부피가 줄어드니까', '데우면 부피가 늘어나니까', '본 적이 있어서', G];
    const V3 = [['P', '압력에 따른 부피 변화'], ['T', '온도에 따른 부피 변화'], ['W', '기체의 색깔 변화']];
    const DEV = [
      { k: 'air', btn: '🚀 에어 로켓', q: '공기 주머니를 눌러 날리는 <em>에어 로켓</em>. 무엇을 이용할까?', picks: V3, whys: VW, go: '👇 누르기', ans: ['P'], ms: 4000, play: p => dev('air', p), result: { name: '에어 로켓', what: '압력에 따른 부피 변화', note: '눌린 공기가 밀려 나가요' } },
      { k: 'hot', btn: '🎈 열기구', q: '<em>열기구</em> 풍선을 부풀릴 때는 무엇을 이용할까?', picks: V3, whys: VW, go: '🔥 불 켜기', ans: ['T'], ms: 4400, play: p => dev('hot', p), result: { name: '열기구', what: '온도에 따른 부피 변화', note: '데우면 부피가 늘어요' } },
    ];
    const make = () => svg(`${day('#fffdf3')}${chip(400, 64, '나만의 장치 설계하기', 42)}${[['1', '무엇을 하는 장치?', 170], ['2', '기체의 어떤 성질?', 270], ['3', '재료와 만드는 순서', 370]].map(([n, t, y]) => `<rect x="120" y="${y - 52}" width="560" height="80" rx="24" fill="#fff" stroke="#f59f00" stroke-width="5"/><circle cx="170" cy="${y - 12}" r="28" fill="#f59f00"/><text x="170" y="${y + 1}" font-size="34" text-anchor="middle" fill="#fff">${n}</text><text x="420" y="${y}" font-size="36" text-anchor="middle" fill="#1d3b57">${t}</text>`).join('')}`, '장치 설계 세 단계');
    const card = i => i === 0 ? drop('warm', 1) : i === 1 ? dev('air', 1) : i === 2 ? dev('hot', 1) : make();
    const Q_MYTH = [
      { q: '친구가 말해요. “스포이트 물방울이 올라간 건 <em>컵의 물이 스포이트로 들어와서</em>야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['스포이트 속 아래에는 무엇이 있었나요?'], why: '맞아요! 속 <em>공기의 부피</em>가 늘어 물방울을 밀어 올렸어요.', art: s => s ? drop('warm', 1) : talk('“컵의 물이', '들어온 거야.”') },
      { q: '친구가 말해요. “에어 로켓은 <em>공기를 데워서</em> 날아가는 거야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['불을 켰나요, 눌렀나요?'], why: '맞아요! 눌러서 <em>압력</em>을 높여 날린 거예요.', art: s => s ? dev('air', 1) : talk('“공기를 데워서', '날아가는 거야.”') },
    ];
    const Q_PRAC = [
      { q: '손을 대지 않고 알아내요. <em>따뜻한 물</em>이 든 컵은?', opts: ['가', '나'], ans: '가', keepOrder: true, cls: 'c2', hints: ['온도가 높으면 속 공기가 늘어나요.'], why: '맞아요! 물방울이 <em>올라간 가</em>가 따뜻한 물이에요.', art: s => cupsQ(s) },
      { q: '<em>열기구</em>가 이용하는 기체의 성질은?', opts: ['온도가 높아지면 부피가 늘어난다', '압력을 높이면 부피가 줄어든다', '색깔이 없다'], ans: '온도가 높아지면 부피가 늘어난다', hints: ['불로 무엇을 했나요?'], why: '맞아요! 속 기체를 <em>데워요</em>.', art: s => s ? dev('hot', 1) : note(['열기구의 비밀은?']) },
      { q: '장치를 설계할 때 <em>가장 먼저</em> 정할 것은?', opts: ['무엇을 하는 장치를 만들지', '무슨 색으로 칠할지', '누가 먼저 쓸지'], ans: '무엇을 하는 장치를 만들지', hints: ['목표가 있어야 재료를 골라요.'], why: '맞아요! <em>할 일</em>을 정하고, 이용할 성질을 골라요.', art: () => make() },
    ];
    window.SROOM.add({
      id: 's4236', labStep: 2, reviewLabel: '🔍 장치 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>손을 대지 않고</em> 따뜻한 물을 찾을 수 있을까?`, sub: '배운 것으로 장치를 만들어요!' }),
        S_.first({ art: hookArt, q: '손을 대지 않고 따뜻한 물을 찾는 방법은?', opts: FIRST }),
        S_.trials({ key: 'drop', head: '<em>스포이트</em>에 색 물방울을 넣었어요.', art: k => k ? drop(k, 0) : drop0(), thumb: k => thumbOf(drop(k, 1)), cases: DROP, after: conclude('물방울이 올라가면 따뜻한 물, 내려가면 차가운 물이에요.') }),
        S_.trials({ key: 'dev', head: '이 장치는 기체의 <em>어떤 성질</em>을 썼을까요?', art: k => dev(k || 'air', 0), thumb: k => thumbOf(dev(k, 1)), cases: DEV, after: conclude('에어 로켓은 압력, 열기구는 온도에 따른 기체의 부피 변화를 이용해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['온도에 따라 부피가 바뀌는 성질로 <em>물의 따뜻함</em>을 알 수 있어요.', '눌러서 <em>압력</em>을 높이면 에어 로켓을 날릴 수 있어요.', '<em>데우면</em> 부피가 늘어 열기구 풍선이 부풀어요.', '장치는 <em>할 일 → 이용할 성질 → 만들기</em> 순서로 설계해요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => make(), opts: FIRST, q: '내가 만들고 싶은 <em>장치</em>와 이용할 성질을 말해 봐요.', wonders: ['종이컵으로 로켓을 만들까?', '공기로 인형을 움직일까?', '뽁뽁이는 왜 충격을 막을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 기체의 성질로 장치를 생각해 냈어요!`,
      qNames: { m0: '물방울의 까닭', m1: '에어 로켓', p0: '따뜻한 컵', p1: '열기구', p2: '설계 순서' },
      preds: predsOf([['drop', DROP], ['dev', DEV]]),
      talk: ['비닐봉지와 빨대로 바람 장치를 함께 만들어 볼까?', '“공기를 눌러서 할 수 있는 일이 또 뭐가 있을까?”'],
      limits: ['열기구의 불은 화면으로만 보아요. 불놀이는 하지 않아요.', '로켓은 사람을 향해 쏘지 않아요.'],
    });
  }
})();
