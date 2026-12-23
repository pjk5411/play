/* =========================================================
   과학 탑 새 방식 방에서 함께 쓰는 동물 그림 (jaeverse 과학 박재국)
   (0,0) = 발(또는 몸) 바닥 가운데, 너비 약 150. 오른쪽을 봄. 다리 수가 보이게 그림
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S = 'stroke-linejoin="round" stroke-linecap="round"';
  const leg = (d, w, col, line) => `<path d="${d}" fill="none" stroke="${line}" stroke-width="${w + 5}" ${S}/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${S}/>`;
  const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1f2937"/><circle cx="${x + r * .35}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`;
  const ART = {
    dog: () => `<g ${S}>${leg('M-30 -40 Q-36 -22 -28 -4 H-18', 11, '#b8813f', '#6b4423')}${leg('M30 -40 Q30 -22 36 -4 H46', 11, '#b8813f', '#6b4423')}
      <path d="M-52 -58 C-70 -64 -76 -84 -64 -96 C-58 -88 -58 -74 -44 -68Z" fill="#d9a05b" stroke="#6b4423" stroke-width="3.5"/>
      <path d="M-54 -54 C-52 -76 -20 -74 6 -70 C24 -68 30 -84 36 -96 L62 -88 C60 -66 56 -44 40 -34 C22 -24 -34 -24 -46 -32 C-54 -38 -55 -46 -54 -54Z" fill="#d9a05b" stroke="#6b4423" stroke-width="3.5"/>
      ${leg('M-42 -38 Q-52 -20 -44 -4 H-33', 12, '#d9a05b', '#6b4423')}${leg('M18 -36 Q16 -20 18 -4 H29', 12, '#d9a05b', '#6b4423')}
      <path d="M28 -96 C30 -118 58 -124 70 -108 C74 -103 84 -102 89 -97 C94 -90 90 -80 80 -79 C74 -78 68 -76 62 -74 C46 -72 30 -80 28 -96Z" fill="#d9a05b" stroke="#6b4423" stroke-width="3.5"/>
      <path d="M38 -112 C24 -106 22 -86 30 -76 C40 -80 46 -96 46 -108Z" fill="#a86f34" stroke="#6b4423" stroke-width="3"/>
      <ellipse cx="88" cy="-95" rx="6" ry="5" fill="#1f2937"/>${eye(62, -101, 4.5)}<path d="M76 -83 q6 2 10 -3" fill="none" stroke="#6b4423" stroke-width="2.5"/></g>`,
    sparrow: () => `<g ${S}>${leg('M-2 -28 L-4 -6', 4, '#a16207', '#5b3a12')}${leg('M18 -28 L18 -6', 4, '#a16207', '#5b3a12')}<path d="M-4 -6 l-12 4 M-4 -6 l2 6 M-4 -6 l12 3 M18 -6 l-10 4 M18 -6 l3 6 M18 -6 l13 2" stroke="#5b3a12" stroke-width="3" fill="none"/>
      <path d="M-30 -48 L-70 -60 L-68 -44 L-72 -34 L-30 -32Z" fill="#8a5a2b" stroke="#4a2c10" stroke-width="3"/>
      <path d="M-38 -44 C-36 -70 -8 -76 12 -76 C14 -98 46 -100 52 -78 C58 -56 46 -30 20 -24 C-6 -18 -34 -26 -38 -44Z" fill="#c08a52" stroke="#4a2c10" stroke-width="3.5"/>
      <path d="M46 -66 C44 -40 28 -26 8 -25 C22 -36 26 -54 28 -64Z" fill="#f1e4cf"/>
      <path d="M22 -92 C34 -102 50 -96 52 -82 C44 -86 32 -86 22 -82Z" fill="#8a4b23"/>
      <path d="M-24 -58 C-4 -68 22 -60 26 -46 C12 -34 -18 -34 -38 -42 C-36 -50 -32 -55 -24 -58Z" fill="#8a5a2b" stroke="#4a2c10" stroke-width="3"/><path d="M-22 -48 q18 4 36 -4 M-28 -41 q18 4 34 -1" stroke="#4a2c10" stroke-width="2.5" fill="none"/>
      <path d="M50 -82 L68 -76 L50 -69Z" fill="#f2b33d" stroke="#8a5a12" stroke-width="2.5"/>${eye(40, -80, 4.5)}</g>`,
    goldfish: () => `<g ${S}><path d="M-32 -50 C-54 -70 -64 -88 -78 -86 C-70 -68 -72 -60 -60 -50 C-72 -40 -70 -30 -80 -14 C-62 -12 -52 -30 -32 -46Z" fill="#fdba74" stroke="#c2410c" stroke-width="3.5"/>
      <path d="M-6 -78 C2 -100 28 -102 38 -82Z" fill="#fdba74" stroke="#c2410c" stroke-width="3"/><path d="M4 -24 C0 -6 18 -2 26 -20Z" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>
      <path d="M-36 -48 C-22 -80 30 -90 58 -66 C72 -54 72 -44 58 -34 C30 -12 -22 -18 -36 -48Z" fill="#fb923c" stroke="#c2410c" stroke-width="3.5"/>
      <path d="M14 -52 C6 -40 10 -32 24 -30 C28 -40 26 -48 14 -52Z" fill="#fdba74" stroke="#c2410c" stroke-width="2.5"/>
      <path d="M36 -68 C30 -54 30 -44 36 -30" fill="none" stroke="#c2410c" stroke-width="3"/><g fill="none" stroke="#ea580c" stroke-width="2.5"><path d="M-12 -62 q7 7 0 14 M2 -70 q7 7 0 14 M-10 -42 q7 7 0 12"/></g>${eye(50, -58, 6)}<path d="M62 -44 q-6 2 -10 0" stroke="#9a3412" stroke-width="2.5" fill="none"/></g>`,
    snake: () => `<g ${S}><path d="M-74 -10 C-60 -30 -40 -30 -24 -12 C-10 4 18 4 30 -14 C40 -30 34 -52 46 -66" fill="none" stroke="#3f6212" stroke-width="23"/><path d="M-74 -10 C-60 -30 -40 -30 -24 -12 C-10 4 18 4 30 -14 C40 -30 34 -52 46 -66" fill="none" stroke="#84cc16" stroke-width="17"/>
      <g stroke="#4d7c0f" stroke-width="4" fill="none"><path d="M-54 -28 l4 10 M-32 -23 l-7 8 M-6 -6 l0 10 M20 -8 l7 8 M31 -34 l10 1"/></g>
      <path d="M36 -70 C38 -88 66 -90 74 -76 C80 -66 70 -56 58 -57 C46 -56 34 -60 36 -70Z" fill="#84cc16" stroke="#3f6212" stroke-width="3.5"/>${eye(60, -74, 4)}<path d="M74 -66 l14 2 l8 -6 M88 -64 l8 5" fill="none" stroke="#dc2626" stroke-width="3"/></g>`,
    frog: () => `<g ${S}>${leg('M-30 -30 L-48 -22 L-62 -5 L-50 -2', 8, '#4d7c0f', '#2f4f0a')}${leg('M36 -36 L46 -8 L58 -4', 7, '#4d7c0f', '#2f4f0a')}
      <path d="M-44 -26 C-44 -52 -14 -68 14 -68 C18 -86 42 -88 46 -72 C62 -70 72 -60 70 -52 C68 -40 50 -32 36 -22 C16 -10 -38 -6 -44 -26Z" fill="#84cc16" stroke="#3f6212" stroke-width="3.5"/>
      <path d="M68 -52 C54 -44 36 -44 26 -46 C34 -34 40 -28 36 -22 C50 -32 66 -40 68 -52Z" fill="#ecfccb"/>
      <circle cx="30" cy="-76" r="11" fill="#a3e635" stroke="#3f6212" stroke-width="3"/>${eye(32, -76, 6)}<path d="M70 -52 C60 -48 46 -47 34 -49" fill="none" stroke="#3f6212" stroke-width="2.5"/>
      ${leg('M-28 -30 C2 -52 22 -28 2 -18 L-44 -4 L-12 -2', 11, '#84cc16', '#3f6212')}${leg('M28 -34 L30 -8 L44 -2', 8, '#84cc16', '#3f6212')}<path d="M-12 -2 l8 -5 M-12 -2 l8 3 M44 -2 l8 -4 M44 -2 l8 2" stroke="#3f6212" stroke-width="3"/>
      <g fill="#4d7c0f" opacity=".7"><circle cx="-20" cy="-40" r="5"/><circle cx="-4" cy="-54" r="4"/><circle cx="10" cy="-44" r="3.5"/></g></g>`,
    ant: () => { const far = ['M-4 -44 L-24 -56 L-34 -14', 'M10 -44 L6 -64 L16 -14', 'M22 -46 L42 -62 L62 -16'], near = ['M-4 -38 L-30 -40 L-48 -2', 'M8 -36 L-4 -20 L-8 -2', 'M20 -38 L34 -26 L44 -2'];
      return `<g ${S}>${far.map(d => leg(d, 3.5, '#8b5e52', '#8b5e52')).join('')}
      <path d="M58 -66 Q62 -88 80 -86 M50 -68 Q46 -92 62 -98" fill="none" stroke="#3b1f1a" stroke-width="4"/>
      <path d="M-20 -48 C-28 -68 -70 -68 -74 -44 C-78 -20 -30 -18 -20 -36 C-17 -40 -17 -44 -20 -48Z" fill="#5b2c23" stroke="#2b120d" stroke-width="3.5"/>
      <ellipse cx="-13" cy="-43" rx="7" ry="6" fill="#5b2c23" stroke="#2b120d" stroke-width="3"/>
      <path d="M-6 -46 C4 -58 24 -56 28 -46 C24 -34 6 -32 -6 -40Z" fill="#6b3427" stroke="#2b120d" stroke-width="3.5"/>
      <path d="M30 -54 C34 -72 66 -74 70 -56 C74 -40 50 -34 40 -38 C30 -42 28 -48 30 -54Z" fill="#5b2c23" stroke="#2b120d" stroke-width="3.5"/>${eye(56, -58, 4.5)}<path d="M66 -44 q10 0 12 -7 M62 -40 q9 3 14 -1" fill="none" stroke="#2b120d" stroke-width="3"/>
      ${near.map(d => leg(d, 4.5, '#3b1f1a', '#2b120d')).join('')}</g>`; },
    butterfly: () => `<g ${S}>${['M0 -34 L-14 -22 L-18 -4', 'M10 -34 L10 -18 L14 -4', 'M20 -36 L34 -24 L40 -6'].map(d => leg(d, 2.5, '#9ca3af', '#9ca3af')).join('')}
      <path d="M8 -44 C0 -90 -20 -122 -46 -118 C-66 -114 -54 -80 -40 -68 C-70 -70 -68 -36 -44 -32 C-24 -28 -6 -34 8 -44Z" fill="#fffdf2" stroke="#57534e" stroke-width="3.5"/>
      <path d="M-46 -118 C-58 -116 -58 -104 -52 -94 C-48 -108 -36 -116 -24 -112 C-30 -117 -38 -119 -46 -118Z" fill="#57534e"/>
      <g fill="#57534e"><circle cx="-30" cy="-88" r="6"/><circle cx="-42" cy="-50" r="5"/></g><path d="M6 -46 L-28 -104 M6 -46 L-44 -78 M6 -44 L-48 -46" stroke="#d6d3c4" stroke-width="2.5" fill="none"/>
      <path d="M-34 -30 C-20 -48 10 -48 20 -42 C12 -30 -18 -20 -34 -30Z" fill="#44403c" stroke="#1c1917" stroke-width="3"/>
      <ellipse cx="14" cy="-42" rx="14" ry="10" fill="#57534e" stroke="#1c1917" stroke-width="3"/><circle cx="34" cy="-48" r="11" fill="#57534e" stroke="#1c1917" stroke-width="3"/>${eye(38, -50, 4.5)}
      <path d="M36 -58 Q46 -84 62 -90 M30 -59 Q32 -86 44 -100" fill="none" stroke="#1c1917" stroke-width="3"/><circle cx="62" cy="-90" r="4" fill="#1c1917"/><circle cx="44" cy="-100" r="4" fill="#1c1917"/>
      ${['M2 -36 L-18 -20 L-26 -2', 'M12 -34 L4 -16 L4 -1', 'M22 -36 L30 -20 L28 -2'].map(d => leg(d, 3, '#44403c', '#1c1917')).join('')}</g>`,
    snail: () => `<g ${S}><path d="M-70 -4 C-40 -16 20 -10 40 -18 C48 -34 46 -50 58 -56 C74 -62 82 -46 76 -30 C68 -8 50 0 20 0 H-56 C-66 0 -74 0 -70 -4Z" fill="#e7c9a0" stroke="#8a6a45" stroke-width="3.5"/>
      <path d="M60 -54 L60 -82 M70 -52 L82 -76" stroke="#8a6a45" stroke-width="9"/><path d="M60 -54 L60 -82 M70 -52 L82 -76" stroke="#e7c9a0" stroke-width="4"/>${eye(60, -84, 5)}${eye(83, -78, 5)}
      <path d="M-48 -16 C-66 -52 -36 -92 2 -90 C40 -88 56 -52 40 -22 C24 -8 -34 -4 -48 -16Z" fill="#c98a4b" stroke="#7c4a22" stroke-width="4"/>
      <path d="M26 -26 C40 -52 22 -76 -4 -74 C-28 -72 -40 -50 -28 -32 C-18 -18 10 -22 12 -40 C14 -56 -10 -60 -14 -46 C-16 -38 -6 -34 -2 -40" fill="none" stroke="#7c4a22" stroke-width="4"/>
      <path d="M62 -36 q6 4 12 1" fill="none" stroke="#8a6a45" stroke-width="2.5"/></g>`,
    elephant: () => `<g ${S}>${leg('M-44 -50 L-44 -12', 22, '#8b93a3', '#4b5263')}${leg('M24 -50 L26 -12', 22, '#8b93a3', '#4b5263')}
      <path d="M-70 -92 C-84 -84 -84 -62 -88 -44" fill="none" stroke="#4b5263" stroke-width="5"/><path d="M-88 -44 l-6 10 M-88 -44 l3 11" stroke="#4b5263" stroke-width="4"/>
      <path d="M-70 -70 C-74 -122 -20 -132 14 -120 C28 -142 70 -136 76 -106 C82 -80 76 -54 88 -34 C92 -26 100 -26 102 -34 L112 -32 C108 -14 84 -8 76 -24 C66 -42 62 -54 54 -62 C44 -40 -40 -36 -62 -46 C-70 -52 -70 -60 -70 -70Z" fill="#a7afbf" stroke="#4b5263" stroke-width="4"/>
      ${leg('M-56 -48 L-58 -12', 24, '#a7afbf', '#4b5263')}${leg('M8 -48 L8 -12', 24, '#a7afbf', '#4b5263')}<g fill="#eef0f4"><path d="M-68 -4 q4 -8 8 0 M-58 -4 q4 -8 8 0 M-2 -4 q4 -8 8 0 M8 -4 q4 -8 8 0"/></g>
      <path d="M22 -114 C0 -116 -6 -76 16 -64 C32 -58 40 -76 40 -96 C40 -108 32 -114 22 -114Z" fill="#c4cad6" stroke="#4b5263" stroke-width="3.5"/>${eye(54, -104, 4.5)}<path d="M62 -68 q10 8 18 4" fill="none" stroke="#fff" stroke-width="6"/></g>`,
  };
  const NAME = { dog: '개', sparrow: '참새', goldfish: '금붕어', snake: '뱀', frog: '개구리', ant: '개미', butterfly: '나비', snail: '달팽이', elephant: '코끼리' };
  const at = (k, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${ART[k]()}</g>`;
  window.SROOM.animals = { ART, NAME, at };
})();
