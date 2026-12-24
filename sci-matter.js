/* =========================================================
   과학 탑 「물체와 물질」 방들이 함께 쓰는 그림 (jaeverse 과학 박재국)
   window.SROOM.matter = { MAT, obj(kind, mat, x, y, s), shape(d, mat) }
   물체 그림: (0,0) = 바닥 가운데, 높이 약 150
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const MAT = {
    wood: { n: '나무', fill: '#c98f55', line: '#7c4a22' },
    metal: { n: '금속', fill: '#b9c4cf', line: '#596776' },
    plastic: { n: '플라스틱', fill: '#4fb3e8', line: '#1f6f9c' },
    glass: { n: '유리', fill: '#dff3fb', line: '#5d9fbd' },
    paper: { n: '종이', fill: '#fbf4e2', line: '#a5936b' },
    rubber: { n: '고무', fill: '#e8735a', line: '#97331f' },
    cloth: { n: '섬유(천)', fill: '#9b86d6', line: '#584594' },
  };
  /* 물질의 겉모습 (무늬) */
  function deco(mat) {
    let s = '';
    if (mat === 'wood') for (let y = -170; y < 30; y += 19) s += `<path d="M-130 ${y} q 40 -9 70 1 t 70 -3 t 70 2 t 60 -1" fill="none" stroke="#9c6531" stroke-width="2.6"/>`;
    if (mat === 'metal') s = '<path d="M-86 30 L -20 -190 L 6 -190 L -60 30Z" fill="#fff" opacity=".55"/><path d="M-30 30 L 36 -190 L 46 -190 L -20 30Z" fill="#fff" opacity=".35"/><path d="M40 30 L 106 -190 L 130 -190 L 64 30Z" fill="#7f8d9c" opacity=".25"/>';
    if (mat === 'plastic') s = '<path d="M-64 30 L -24 -190 L -8 -190 L -48 30Z" fill="#fff" opacity=".38"/>';
    if (mat === 'glass') s = '<path d="M-60 30 L -10 -190 L 6 -190 L -44 30Z" fill="#fff" opacity=".9"/><path d="M-6 30 L 44 -190 L 50 -190 L 0 30Z" fill="#fff" opacity=".7"/>';
    if (mat === 'paper') for (let x = -90; x < 100; x += 26) s += `<path d="M${x} -180 L ${x + 6} 30" stroke="#e2d6b6" stroke-width="3"/>`;
    if (mat === 'rubber') for (let i = 0; i < 60; i++) s += `<circle cx="${-100 + (i * 37) % 200}" cy="${-170 + (i * 53) % 200}" r="2.4" fill="#b4452f"/>`;
    if (mat === 'cloth') { for (let x = -120; x < 130; x += 13) s += `<path d="M${x} -190 V 30" stroke="#c3b4ee" stroke-width="2"/>`; for (let y = -185; y < 30; y += 13) s += `<path d="M-130 ${y} H 130" stroke="#7a64bd" stroke-width="1.6"/>`; }
    return s;
  }
  function shape(d, mat) {
    const m = MAT[mat], id = 'mt' + (++uid);
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${m.fill}"${mat === 'glass' ? ' fill-opacity=".72"' : ''}/><g clip-path="url(#${id})">${deco(mat)}</g><path d="${d}" fill="none" stroke="${m.line}" stroke-width="4.5" ${RJ}/>`;
  }
  const K = {
    cup: mat => shape('M-52 -132 L -40 -8 Q -38 2 -26 2 L 26 2 Q 38 2 40 -8 L 52 -132 Z', mat) + `<ellipse cx="0" cy="-132" rx="52" ry="11" fill="${mat === 'glass' ? '#eefaff' : '#fff'}" fill-opacity=".55" stroke="${MAT[mat].line}" stroke-width="4.5"/>`,
    spoon: mat => shape('M0 -156 C 30 -156 36 -118 24 -98 C 18 -88 9 -86 9 -74 L 11 -10 C 11 6 -11 6 -11 -10 L -9 -74 C -9 -86 -18 -88 -24 -98 C -36 -118 -30 -156 0 -156Z', mat) + `<path d="M-13 -142 C -22 -132 -23 -116 -16 -104" fill="none" stroke="#fff" stroke-width="5" opacity=".7" ${RJ}/>`,
    chair: mat => [ 'M-52 -168 L -36 -168 L -36 0 L -52 0Z', 'M42 -80 L 58 -80 L 58 0 L 42 0Z', 'M-42 -162 L 20 -162 L 20 -142 L -42 -142Z', 'M-42 -130 L 20 -130 L 20 -110 L -42 -110Z', 'M-56 -84 L 62 -84 L 62 -64 L -56 -64Z' ].map(d => shape(d, mat)).join(''),
    nail: mat => shape('M-30 -150 L 30 -150 L 30 -136 L 9 -134 L 9 -30 L 0 2 L -9 -30 L -9 -134 L -30 -136Z', mat),
    ruler: mat => `<g transform="translate(0 -70) rotate(-24)">${shape('M-100 -22 H 100 V 22 H -100Z', mat)}${Array.from({ length: 19 }, (_, i) => `<path d="M${-90 + i * 10} -22 v ${i % 5 ? 10 : 18}" stroke="#fff" stroke-width="3"/>`).join('')}</g>`,
    marble: mat => `<g transform="translate(0 -44)">${shape('M0 -46 C 61 -46 61 46 0 46 C -61 46 -61 -46 0 -46Z', mat)}<path d="M-26 6 C -8 -24 16 26 30 -6" fill="none" stroke="#e8595f" stroke-width="7" ${RJ} opacity=".85"/><circle cx="-17" cy="-20" r="9" fill="#fff"/></g>`,
    block: mat => [ 'M-66 -82 H 66 V 0 H -66Z', 'M-50 -104 H -14 V -82 H -50Z', 'M14 -104 H 50 V -82 H 14Z' ].map(d => shape(d, mat)).join(''),
    ball: mat => `<g transform="translate(0 -62)">${shape('M0 -62 C 82 -62 82 62 0 62 C -82 62 -82 -62 0 -62Z', mat)}<path d="M-60 -12 C -20 16 20 16 60 -12" fill="none" stroke="#fff" stroke-width="8" opacity=".7" ${RJ}/></g>`,
    shirt: mat => shape('M-30 -150 C -18 -132 18 -132 30 -150 L 84 -118 L 66 -84 L 46 -94 L 46 0 L -46 0 L -46 -94 L -66 -84 L -84 -118Z', mat),
    band: mat => `<g transform="translate(0 -66)"><ellipse rx="70" ry="46" fill="none" stroke="${MAT[mat].line}" stroke-width="24"/><ellipse rx="70" ry="46" fill="none" stroke="${MAT[mat].fill}" stroke-width="15"/></g>`,
    pencil: () => `<g transform="translate(0 -80) rotate(38)">${shape('M-17 -70 H 17 V 56 H -17Z', 'wood')}<path d="M-17 -70 L 0 -108 L 17 -70Z" fill="#e8c79a" stroke="#7c4a22" stroke-width="4" ${RJ}/><path d="M-6 -95 L 0 -108 L 6 -95Z" fill="#374151"/>${shape('M-17 56 H 17 V 74 H -17Z', 'metal')}${shape('M-17 74 H 17 V 90 Q 17 100 0 100 Q -17 100 -17 90Z', 'rubber')}</g>`,
    bike: () => { const wheel = x => `<circle cx="${x}" cy="-48" r="46" fill="none" stroke="#3f3f46" stroke-width="13"/><circle cx="${x}" cy="-48" r="35" fill="none" stroke="#b9c4cf" stroke-width="5"/>${[0, 45, 90, 135].map(a => `<path d="M${x - 34} -48 H ${x + 34}" stroke="#b9c4cf" stroke-width="2.5" transform="rotate(${a} ${x} -48)"/>`).join('')}`;
      return `${wheel(-78)}${wheel(78)}<path d="M-78 -48 L -34 -110 L 40 -110 L -6 -48 Z M -6 -48 L -46 -130 M 78 -48 L 34 -134" fill="none" stroke="#e5484d" stroke-width="10" ${RJ}/><path d="M-66 -134 q 20 -10 42 0 l -4 10 q -18 -4 -34 0Z" fill="#3f3f46"/><path d="M14 -140 q 22 -10 42 4" fill="none" stroke="#3f3f46" stroke-width="10" ${RJ}/>`; },
  };
  const obj = (kind, mat, x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${K[kind](mat)}</g>`;
  window.SROOM.matter = { MAT, obj, shape };
})();
