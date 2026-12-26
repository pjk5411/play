/* =========================================================
   과학 탑 3학년 · 성취기준 대조에서 빠졌던 방 5개 (jaeverse 과학 박재국)
   s3126 [4과02-03] 동물에게 배운 물건   s3134 [4과03-03] 식물에게 배운 물건
   s3241 [4과08-01] 옮는 병, 안 옮는 병  s3242 [4과08-02] 손에 묻은 것은 어디로
   s3243 [4과08-03] 감염병을 막는 약속
   흐름은 다른 새 방과 같음: 질문 → 처음 생각 → 해 보기(결과 쌓기) → 개념 → 오개념 → 연습 → 처음/지금 생각
   그림은 알기 쉽게 단순화(실제 크기·걸리는 시간과 다름). 세균·바이러스는 눈에 보이게 그렸지만 실제로는 안 보임.
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const f = n => Math.round(n * 10) / 10;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'xt' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const panel = (x, y, w, h, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${fill}" stroke="#b9d6ec" stroke-width="4"/>`;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${sky()}${panel(60, 60, 680, 380)}${lines.map((t, i) => chip(400, 250 - (lines.length - 1) * 38 + i * 76, t, 46)).join('')}`, label || lines.join(' '));

  /* ---------- 공통 그림 ---------- */
  // 세균·바이러스(눈에 보이게 크게 그림)
  const germ = (x, y, s = 1, c = '#8b5cf6') => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a})"><path d="M0 -15 v-9" stroke="${c}" stroke-width="4" ${RJ}/><circle cy="-26" r="4" fill="${c}"/></g>`).join('')}<circle r="17" fill="${c}"/><circle cx="-6" cy="-4" r="3.5" fill="#fff"/><circle cx="6" cy="-4" r="3.5" fill="#fff"/><path d="M-6 6 q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.5" ${RJ}/></g>`;
  // 손바닥(손가락 마디·손톱)
  const HAND = 'M-40 108 C-44 78 -60 62 -76 40 L-108 0 C-120 -18 -99 -36 -84 -20 L-61 8 L-60 -80 C-60 -104 -34 -104 -34 -80 L-32 -18 L-28 -100 C-28 -125 -1 -125 -1 -100 L-2 -18 L5 -92 C6 -116 32 -115 31 -90 L28 -14 L37 -64 C40 -88 64 -84 61 -60 L53 24 C52 60 42 78 38 108Z';
  const hand = (x, y, s = 1, dots = []) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="${HAND}" fill="#f9cfa8" stroke="#a5683f" stroke-width="4" ${RJ}/>
    ${[[-47, -84], [-15, -104], [18, -95], [49, -68]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="7" ry="10" fill="#ffe7d6" stroke="#c98b66" stroke-width="2"/>`).join('')}<ellipse cx="-96" cy="-13" rx="7" ry="10" transform="rotate(-40 -96 -13)" fill="#ffe7d6" stroke="#c98b66" stroke-width="2"/>
    <path d="M-58 -36 h22 M-27 -40 h24 M5 -36 h23 M37 -22 h18 M-52 34 C-30 20 -6 18 20 24 M-40 58 C-16 46 8 46 34 52" fill="none" stroke="#d99a72" stroke-width="3" ${RJ}/>${dots.map(([a, b]) => `<path d="M${a} ${b - 8} l3 5 6 3 -6 3 -3 5 -3 -5 -6 -3 6 -3z" fill="#f5b301" stroke="#b45309" stroke-width="1.5" ${RJ}/>`).join('')}</g>`;
  const GL = [[-48, -60], [-16, -76], [16, -66], [46, -40], [-86, -10], [-30, -2], [10, 6], [34, 24], [-52, 30], [-6, 40], [22, 66], [-24, 78], [-18, -40], [18, -30], [-48, 4], [40, 56]];
  // 얼굴(기침하는 옆모습)
  const face = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}><path d="M-60 130 C-58 96 -44 84 -46 66 C-84 40 -92 -30 -60 -68 C-26 -108 46 -96 62 -46 C66 -32 64 -20 68 -8 C74 4 86 14 80 22 C74 26 66 24 66 30 C66 38 72 40 68 46 C62 52 68 58 64 68 C58 82 34 78 18 74 C14 92 18 112 26 130Z" fill="#f9cfa8" stroke="#a5683f" stroke-width="4"/>
    <path d="M-60 -68 C-26 -112 50 -100 62 -46 C40 -58 14 -56 2 -40 C-10 -54 -34 -44 -30 -10 C-36 10 -28 26 -46 36 C-86 12 -92 -36 -60 -68Z" fill="#4a3426" stroke="#2f2118" stroke-width="3"/>
    <path d="M28 -14 q10 8 22 2" fill="none" stroke="#2f2118" stroke-width="5"/><path d="M26 -32 q14 -8 28 -2" fill="none" stroke="#2f2118" stroke-width="4"/><path d="M50 50 q8 6 16 0" fill="none" stroke="#a5453a" stroke-width="4"/><path d="M-30 6 c-14 -8 -20 14 -6 20 c6 3 10 0 10 -4" fill="#f4bf94" stroke="#a5683f" stroke-width="3"/></g>`;
  // 유리창
  const glass = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#d6efff" stroke="#6aa9d6" stroke-width="6"/><path d="M${x + 30} ${y + 24} l60 -12 M${x + 34} ${y + 52} l34 -7" stroke="#fff" stroke-width="9" ${RJ} fill="none"/>`;

  /* ---------- 방 만들기 공통 ---------- */
  function addUnit(u) { if (!SCI_UNITS.some(x => x.id === u.id)) return false; return true; }
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };

  /* =========================================================
     s3126 동물에게 배운 물건 [4과02-03]
     ========================================================= */
  (function () {
    const id = 's3126'; if (!addUnit({ id })) return;
    const octoArm = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-190 -96 C-90 -100 40 -70 130 -20 C160 -4 150 34 116 26 C30 4 -90 -6 -190 -10Z" fill="#e8746a" stroke="#9f3a33" stroke-width="5"/>${[[-150, -14, 20], [-100, -10, 18], [-52, -2, 16], [-6, 6, 14], [36, 14, 12], [74, 20, 10]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * .55}" fill="#ffd9d2" stroke="#9f3a33" stroke-width="3.5"/><ellipse cx="${a}" cy="${b}" rx="${r * .45}" ry="${r * .22}" fill="#c4574d"/>`).join('')}</g>`;
    // 유리에 붙였다가 당기기: kind 'cup'(오목한 고무) / 'flat'(납작한 고무)
    function stick(kind, p) {
      const push = seg(p, .05, .3), pull = seg(p, .45, 1), falls = kind === 'flat';
      const x = 300 + (falls ? 0 : pull * 14), y = 190 + (falls ? pull * pull * 210 : 0);
      const body = kind === 'cup'
        ? `<path d="M0 -70 C ${f(58 - push * 34)} -60 ${f(58 - push * 34)} 60 0 70 L -6 70 L -6 -70Z" transform="scale(-1 1)" fill="#ef6b5e" stroke="#9f3a33" stroke-width="5" ${RJ}/>`
        : `<rect x="-2" y="-70" width="26" height="140" rx="8" fill="#ef6b5e" stroke="#9f3a33" stroke-width="5"/>`;
      const hx = kind === 'cup' ? 34 - push * 20 : 24;
      const air = kind === 'cup' && push > 0 && push < 1 ? [-1, 1].map(d => `<path d="M${316} ${190 + d * 82} q 22 ${d * 16} 46 ${d * 10}" fill="none" stroke="#38a3c8" stroke-width="6" ${RJ}/>`).join('') + chip(430, 96, '속의 공기가 빠져요', 32, '#0b63c5') : '';
      return svg(`${sky()}${glass(230, 40, 50, 420)}<g transform="translate(${f(x - 18)} ${f(y)})">${body}<rect x="${f(hx)}" y="-13" width="86" height="26" rx="12" fill="#94a3b8" stroke="#475569" stroke-width="4"/></g>${pull > 0 ? `<path d="M${f(x + 190)} ${f(y)} h70 m-22 -20 l24 20 -24 20" fill="none" stroke="#16a34a" stroke-width="14" ${RJ}/>${chip(x + 220, y - 40, '당기기', 34, '#166534')}` : ''}${air}${p >= 1 ? chip(560, 440, falls ? '툭! 떨어졌어요' : '붙어 있어요', 40, falls ? '#b45309' : '#047857') : ''}`, kind === 'cup' ? '유리에 오목한 고무를 눌러 붙이고 당기기' : '유리에 납작한 고무를 대고 당기기');
    }
    // 물에서 발차기: 'hand' 맨발 / 'fin' 오리발
    function swim(kind, p) {
      const d = kind === 'fin' ? 430 : 180, x = 120 + d * p, kick = Math.sin(p * Math.PI * 8) * 14;
      const foot = kind === 'fin'
        ? `<path d="M-70 -10 L-160 -48 C-176 -20 -176 24 -160 52 L-70 14Z" fill="#fbbf24" stroke="#b45309" stroke-width="5" ${RJ}/><path d="M-84 -6 L-158 -22 M-84 4 L-160 4 M-84 10 L-156 30" stroke="#b45309" stroke-width="3" ${RJ} fill="none"/>`
        : `<path d="M-70 -12 C-96 -16 -112 -10 -112 2 C-112 14 -94 18 -70 14Z" fill="#f9cfa8" stroke="#a5683f" stroke-width="4" ${RJ}/><path d="M-108 -6 l8 3 M-111 3 l9 1" stroke="#a5683f" stroke-width="2.5" ${RJ}/>`;
      return svg(`${sky()}<path d="M0 120 H800 V500 H0Z" fill="#a9ddf7"/><path d="M0 120 q50 -18 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" fill="none" stroke="#4fb3e8" stroke-width="7"/><path d="M122 130 v340" stroke="#fff" stroke-width="6" stroke-dasharray="14 14"/>
        <g transform="translate(${f(x + 60)} 290)" ${RJ}><g transform="rotate(${f(kick)} -40 0)"><path d="M-10 -14 L-74 -10 L-70 14 L-10 16Z" fill="#f9cfa8" stroke="#a5683f" stroke-width="4"/>${foot}</g><path d="M-24 -30 C10 -44 70 -36 92 -14 C100 6 74 26 30 26 C-4 28 -30 16 -30 -2Z" fill="#2a8fd8" stroke="#1d5c99" stroke-width="5"/><circle cx="114" cy="-22" r="34" fill="#f9cfa8" stroke="#a5683f" stroke-width="4"/><path d="M84 -36 C96 -62 138 -62 146 -34 C124 -46 104 -42 84 -36Z" fill="#4a3426"/><circle cx="126" cy="-22" r="4" fill="#1f2937"/></g>
        ${p >= 1 ? chip(x, 440, kind === 'fin' ? '멀리 나아갔어요' : '조금 나아갔어요', 38, '#0b63c5') : ''}`, kind === 'fin' ? '오리발을 신고 발차기' : '맨발로 발차기');
    }
    const duck = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M-20 -6 L-70 56 Q-44 46 -34 60 Q-16 46 -4 62 Q14 48 30 58 L14 -6Z" fill="#f59e0b" stroke="#92400e" stroke-width="5"/><path d="M-4 -4 L-4 56 M-12 -2 L-52 52 M4 -2 L24 52" stroke="#92400e" stroke-width="4" fill="none"/><path d="M-12 -46 L-10 -4 L8 -4 L10 -46Z" fill="#f59e0b" stroke="#92400e" stroke-width="4"/></g>`;
    const hookArt = () => svg(`${sky()}${glass(40, 40, 330, 420)}<circle cx="205" cy="180" r="62" fill="#e5e7eb" stroke="#9ca3af" stroke-width="5"/><path d="M205 205 v46 q0 24 26 20" fill="none" stroke="#475569" stroke-width="14" ${RJ}/>${panel(408, 40, 352, 420)}${octoArm(590, 250)}${chip(205, 430, '유리에 붙은 걸이')}${chip(584, 430, '문어 다리')}`, '유리에 붙은 걸이와 문어 다리');
    const FIRST = ['동물 몸을 보고 물건을 만들 수 있어요', '동물 몸과 물건은 상관없어요', '모양만 똑같이 만들면 돼요', '아직 잘 모르겠어요'];
    const CUP = [
      { k: 'flat', btn: '⬜ 납작한 고무', q: '<em>납작한 고무</em>를 유리에 대고 당기면?', picks: [['S', '붙어 있어요'], ['D', '떨어져요']], whys: ['고무는 끈적해서', '꽉 누르면 되니까', '붙잡을 것이 없어서', '그냥 그럴 것 같아서'], go: '👉 대고 당기기', ans: ['D'], ms: 2800, play: p => stick('flat', p), result: { name: '납작한 고무', what: '툭 떨어졌어요', note: '속에서 뺄 공기가 거의 없어요' } },
      { k: 'cup', btn: '🥣 오목한 고무', q: '<em>오목한 고무</em>를 꾹 누른 뒤 당기면?', picks: [['S', '붙어 있어요'], ['D', '떨어져요']], whys: ['문어 빨판을 닮아서', '속의 공기가 빠져서', '속이 비어 가벼워서', '그냥 그럴 것 같아서'], go: '👉 누르고 당기기', ans: ['S'], ms: 3000, play: p => stick('cup', p), result: { name: '오목한 고무', what: '붙어 있었어요', note: '속의 공기가 빠지면 바깥 공기가 눌러 줘요' } },
    ];
    const FIN = [
      { k: 'hand', btn: '🦶 맨발', q: '<em>맨발</em>로 발차기를 하면?', picks: [['F', '멀리 가요'], ['N', '조금 가요']], whys: ['발이 작아서', '발이 가벼워서', '힘이 세서', '그냥 그럴 것 같아서'], go: '🏊 발차기', ans: ['N'], ms: 3200, play: p => swim('hand', p), result: { name: '맨발', what: '조금 나아갔어요', note: '좁은 발은 물을 조금 밀어요' } },
      { k: 'fin', btn: '🦆 오리발', q: '<em>오리발</em>을 신고 같은 빠르기로 차면?', picks: [['F', '더 멀리 가요'], ['N', '덜 가요']], whys: ['넓어서 물을 많이 밀어서', '무거워져서', '색이 밝아서', '그냥 그럴 것 같아서'], go: '🏊 발차기', ans: ['F'], ms: 3200, play: p => swim('fin', p), result: { name: '오리발', what: '더 멀리 나아갔어요', note: '넓은 발이 물을 많이 밀어요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “문어처럼 <em>다리 모양</em>으로 만들면 뭐든 붙어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['붙게 해 준 것은 다리 모양이었나요, 오목한 빨판이었나요?'], why: '맞아요! 생김새를 통째로 따라 하는 게 아니라, <em>필요한 일을 해 주는 특징</em>(오목한 빨판)을 가져와요.', art: s => s ? stick('cup', 1) : talk('“문어 다리 모양이면', '뭐든 붙어.”') },
    ];
    const Q_PRAC = [
      { q: '<em>눈밭</em>에서 발이 푹푹 안 빠지게 하려면, 어떤 동물의 발을 본뜰까요?', opts: ['발바닥이 넓은 동물', '발톱이 뾰족한 동물', '다리가 긴 동물'], ans: '발바닥이 넓은 동물', hints: ['넓은 판을 밟으면 어떻게 될까요?'], why: '맞아요! <em>넓은 발바닥</em>을 본떠 눈 위에서 신는 설피를 만들 수 있어요.', art: () => note(['눈밭에서', '푹푹 빠지지 않게!']) },
      { q: '유리창에 매달 <em>칫솔걸이</em>를 만들 때 본뜨면 좋은 것은?', opts: ['문어 빨판', '새의 깃털', '거북의 등딱지'], ans: '문어 빨판', hints: ['매끈한 곳에 붙어야 해요.'], why: '맞아요! <em>빨판</em>을 본떠 흡착판을 만들어요.', art: s => s ? stick('cup', 1) : hookArt() },
      { q: '<em>헤엄</em>을 더 잘 치게 해 주는 물건은 오리의 무엇을 본떴을까요?', opts: ['발가락 사이 물갈퀴', '부리', '꼬리 깃털'], ans: '발가락 사이 물갈퀴', hints: ['물을 넓게 미는 곳이에요.'], why: '맞아요! <em>물갈퀴</em>를 본뜬 것이 오리발이에요.', art: s => s ? swim('fin', 1) : svg(`${sky()}${panel(200, 40, 400, 420)}${duck(415, 250, 2.2)}${chip(400, 440, '오리의 발')}`, '오리의 발') },
    ];
    window.SROOM.add({
      id, labStep: 2, reviewLabel: '🔍 붙이기 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 못도 없는데 걸이가 <em>유리</em>에 붙어 있어요. 어떻게 된 걸까?`, sub: '동물의 몸에서 실마리를 찾아봐요!' }),
        S_.first({ art: hookArt, q: '<em>동물의 몸</em>을 보고 물건을 만들 수 있을까요?', opts: FIRST }),
        S_.trials({ key: 'cup', head: '문어 빨판처럼 <em>오목한 고무</em>와 <em>납작한 고무</em>를 유리에 대 봐요.', art: k => k ? stick(k, 0) : hookArt(), thumb: k => stick(k, 0).replace('srm-svg ', 'srm-svg thumb '), cases: CUP, after: conclude('오목한 고무는 속의 공기가 빠져나가 유리에 붙어 있었어요. 문어 빨판도 이렇게 붙어요.') }),
        S_.trials({ key: 'fin', head: '이번에는 <em>오리의 발</em>이에요. 맨발과 오리발로 차 봐요.', art: k => k ? swim(k, 0) : svg(`${sky()}${panel(200, 40, 400, 420)}${duck(415, 250, 2.2)}${chip(400, 440, '오리의 발')}`, '오리의 발'), thumb: k => swim(k, 0).replace('srm-svg ', 'srm-svg thumb '), cases: FIN, after: conclude('넓은 오리발은 물을 많이 밀어서 더 멀리 나아갔어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['동물은 사는 곳에 알맞은 <em>몸의 특징</em>이 있어요.', '<em>문어 빨판</em>을 본떠 매끈한 곳에 붙는 흡착판을 만들어요.', '<em>오리 물갈퀴</em>를 본떠 헤엄을 돕는 오리발을 만들어요.', '물건을 만들 때는 ① 불편한 점 ② 도움이 될 특징 ③ 어떻게 쓸지를 생각해요.'], art: i => [hookArt(), stick('cup', 1), swim('fin', 1), note(['① 불편한 점', '② 도움이 될 특징', '③ 어떻게 쓸까'])][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 설계 연습' }),
        S_.explain({ art: () => note(['나는 발명가!', '어떤 동물의 무엇을 본뜰까?']), opts: FIRST, q: '<em>내 발명품</em>을 말해 봐요. 불편한 점, 본뜬 동물의 특징, 쓰는 방법!', wonders: ['게코 도마뱀은 어떻게 벽에 붙을까?', '상어 비늘도 본뜬 것이 있을까?', '새를 본뜬 물건은?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 동물에게 배워 발명가가 됐어요!`,
      qNames: { m0: '모양만 따라 하면?', p0: '눈밭 발', p1: '칫솔걸이', p2: '오리발' },
      preds: predsOf([['cup', CUP], ['fin', FIN]]),
      talk: ['우리 집에서 빨판으로 붙어 있는 물건을 같이 찾아볼까?', '“네 발명품은 누가 쓰면 좋을까?”'],
      limits: ['흡착판은 속의 공기가 빠진 뒤 바깥 공기가 눌러 주어 붙어 있어요. 시간이 지나 공기가 새어 들어가면 떨어져요.', '실제 문어 빨판은 근육으로 모양을 바꿔 훨씬 복잡하게 붙어요.', '발차기 거리는 견주어 보이려고 정한 그림이에요.'],
    });
  })();

  /* =========================================================
     s3134 식물에게 배운 물건 [4과03-03]
     ========================================================= */
  (function () {
    const id = 's3134'; if (!addUnit({ id })) return;
    const burr = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${RJ}>${Array.from({ length: 16 }, (_, i) => `<g transform="rotate(${i * 22.5})"><path d="M0 -30 L0 -52 q0 -9 9 -7" fill="none" stroke="#6b5a1e" stroke-width="4"/></g>`).join('')}<ellipse rx="34" ry="34" fill="#a3a847" stroke="#6b5a1e" stroke-width="4"/><path d="M-14 -8 l6 8 M6 -16 l6 8 M10 10 l6 8 M-12 14 l6 8" stroke="#6b5a1e" stroke-width="3" fill="none"/></g>`;
    // 천에 갖다 댔다가 떼지 않고 들어 올리기
    function cling(kind, p) {
      const drop = seg(p, 0, .35), lift = seg(p, .5, 1), stay = kind === 'fur';
      const clothY = 330 - lift * 150, by = lift > 0 ? (stay ? clothY - 44 : 286 + lift * 10) : 120 + drop * 166;
      const cloth = kind === 'fur'
        ? `<rect x="180" y="${f(clothY)}" width="440" height="46" rx="14" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/>${Array.from({ length: 28 }, (_, i) => `<path d="M${194 + i * 15} ${f(clothY + 2)} q -4 -18 6 -26 q 8 -4 8 5" fill="none" stroke="#8a5a2b" stroke-width="3" ${RJ}/>`).join('')}`
        : `<rect x="180" y="${f(clothY)}" width="440" height="46" rx="14" fill="#93c5fd" stroke="#1d5c99" stroke-width="5"/><path d="M210 ${f(clothY + 14)} h120" stroke="#fff" stroke-width="7" ${RJ}/>`;
      return svg(`${sky()}${cloth}${burr(400, by)}${lift > 0 ? `<path d="M670 ${f(clothY + 70)} v-90 m-22 24 l22 -26 22 26" fill="none" stroke="#16a34a" stroke-width="14" ${RJ}/>${chip(670, clothY + 118, '들기', 34, '#166534')}` : ''}${p >= 1 ? chip(400, 450, stay ? '따라 올라왔어요' : '남겨졌어요', 42, stay ? '#047857' : '#b45309') : ''}`, kind === 'fur' ? '고리가 많은 털에 열매 대기' : '매끈한 천에 열매 대기');
    }
    const lotus = (x, y, w) => `<g ${RJ}><path d="M${x - w} ${y} C ${x - w * .7} ${y - 46} ${x + w * .7} ${y - 46} ${x + w} ${y} C ${x + w * .6} ${y + 56} ${x - w * .6} ${y + 56} ${x - w} ${y}Z" fill="#4ade80" stroke="#15803d" stroke-width="5"/><path d="M${x} ${y + 4} L${x - w * .8} ${y - 4} M${x} ${y + 4} L${x + w * .8} ${y - 6} M${x} ${y + 4} L${x - w * .5} ${y - 24} M${x} ${y + 4} L${x + w * .5} ${y - 26} M${x} ${y + 4} L${x - w * .5} ${y + 30} M${x} ${y + 4} L${x + w * .5} ${y + 30}" fill="none" stroke="#15803d" stroke-width="3"/></g>`;
    function water(kind, p) {
      const fall = seg(p, 0, .4), act = seg(p, .4, 1), roll = kind === 'lotus';
      let drop = '';
      if (fall < 1) drop = `<path d="M400 ${f(40 + fall * 250)} c -20 30 -28 44 -28 58 a 28 28 0 0 0 56 0 c 0 -14 -8 -28 -28 -58z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="4"/>`;
      else if (roll) { const x = 400 + act * act * 300, y = 318 + seg(act, .6, 1) * 130; drop = `<circle cx="${f(x)}" cy="${f(y)}" r="34" fill="#93c5fd" stroke="#1d4ed8" stroke-width="4"/><circle cx="${f(x - 11)}" cy="${f(y - 11)}" r="8" fill="#fff"/>`; }
      else drop = `<ellipse cx="400" cy="354" rx="${f(40 + act * 120)}" ry="${f(14 + act * 16)}" fill="#7a93b8" fill-opacity=".75"/>`;
      const base = roll ? lotus(400, 370, 240) : `<rect x="180" y="330" width="440" height="56" rx="8" fill="#fef9e7" stroke="#b9a47a" stroke-width="5"/>`;
      return svg(`${sky()}${base}${drop}${p >= 1 ? chip(250, 120, roll ? '또르르 굴러갔어요' : '스며들었어요', 40, roll ? '#047857' : '#b45309') : ''}`, roll ? '연잎에 물방울 떨어뜨리기' : '종이에 물방울 떨어뜨리기');
    }
    const dog = () => `<g ${RJ}><path d="M90 330 C70 250 130 220 220 224 C300 228 330 250 330 300 L332 410 L296 410 L292 340 L180 348 L176 410 L140 410 L134 326Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/><path d="M100 250 C60 240 50 190 62 180 C76 196 96 204 120 232Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/><path d="M290 236 C270 180 300 130 356 134 C404 138 420 172 418 196 C444 200 446 232 418 240 C396 258 340 262 310 256Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/><path d="M314 146 C282 142 268 184 282 220 C304 224 320 190 330 156Z" fill="#8a5a2b"/><circle cx="374" cy="180" r="8" fill="#1f2937"/><circle cx="432" cy="208" r="11" fill="#1f2937"/></g>`;
    const hookArt = () => svg(`${sky()}${panel(16, 16, 470, 468)}${dog()}${burr(200, 290, .55)}${burr(262, 262, .45)}${panel(502, 16, 282, 468)}${burr(643, 220, 1.7)}${chip(251, 456, '산책하고 온 강아지')}${chip(643, 420, '가까이 본 열매', 32)}`, '털에 열매가 붙은 강아지와 갈고리 가시가 있는 열매');
    const FIRST = ['식물을 보고 물건을 만들 수 있어요', '식물은 가만히 있어서 상관없어요', '색깔을 따라 하면 돼요', '아직 잘 모르겠어요'];
    const BUR = [
      { k: 'smooth', btn: '🟦 매끈한 천', q: '갈고리 열매를 <em>매끈한 천</em>에 대고 천을 들면?', picks: [['S', '따라 올라와요'], ['N', '남겨져요']], whys: ['걸릴 곳이 없어서', '가시가 찔러서', '열매가 가벼워서', '그냥 그럴 것 같아서'], go: '👉 대 보고 들기', ans: ['N'], ms: 2800, play: p => cling('smooth', p), result: { name: '매끈한 천', what: '열매가 남겨졌어요', note: '갈고리가 걸릴 곳이 없어요' } },
      { k: 'fur', btn: '🟫 털', q: '갈고리 열매를 <em>털</em>에 대고 들면?', picks: [['S', '따라 올라와요'], ['N', '남겨져요']], whys: ['갈고리가 털에 걸려서', '털이 끈적해서', '털이 따뜻해서', '그냥 그럴 것 같아서'], go: '👉 대 보고 들기', ans: ['S'], ms: 2800, play: p => cling('fur', p), result: { name: '털', what: '열매가 따라 올라왔어요', note: '갈고리가 털 고리에 걸려요' } },
    ];
    const WAT = [
      { k: 'paper', btn: '📄 종이', q: '<em>종이</em>에 물방울이 떨어지면?', picks: [['R', '굴러가요'], ['S', '스며들어요']], whys: ['종이가 물을 빨아들여서', '종이가 평평해서', '물이 무거워서', '그냥 그럴 것 같아서'], go: '💧 떨어뜨리기', ans: ['S'], ms: 3000, play: p => water('paper', p), result: { name: '종이', what: '물이 스며들었어요', note: '종이 속 틈으로 물이 들어가요' } },
      { k: 'lotus', btn: '🪷 연잎', q: '<em>연잎</em>에 물방울이 떨어지면?', picks: [['R', '굴러가요'], ['S', '스며들어요']], whys: ['연잎에서 비가 구르는 걸 봐서', '잎은 물을 마시니까', '잎이 커서', '그냥 그럴 것 같아서'], go: '💧 떨어뜨리기', ans: ['R'], ms: 3200, play: p => water('lotus', p), result: { name: '연잎', what: '물방울이 굴러갔어요', note: '겉에 아주 작은 돌기가 있어요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “연잎처럼 <em>초록색</em>으로 칠하면 옷이 안 젖어.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['물을 굴러가게 한 것은 색깔이었나요, 겉의 생김새였나요?'], why: '맞아요! 색깔이 아니라 <em>겉의 아주 작은 생김새</em>를 본떠야 해요.', art: s => s ? water('lotus', 1) : talk('“초록색으로 칠하면', '안 젖어.”') },
    ];
    const Q_PRAC = [
      { q: '신발을 <em>붙였다 떼었다</em> 하는 찍찍이는 무엇을 본떴을까요?', opts: ['갈고리 가시가 있는 열매', '연잎', '단풍나무 잎'], ans: '갈고리 가시가 있는 열매', hints: ['털에 걸리던 것을 떠올려요.'], why: '맞아요! 찍찍이는 한쪽은 <em>갈고리</em>, 한쪽은 <em>고리</em>예요.', art: s => s ? cling('fur', 1) : note(['붙였다 떼었다', '찍찍이']) },
      { q: '비가 <em>스며들지 않는</em> 우산 천을 만들 때 본뜨면 좋은 것은?', opts: ['연잎', '갈고리 열매', '나무껍질'], ans: '연잎', hints: ['물방울이 굴러가던 잎이에요.'], why: '맞아요! <em>연잎</em>의 겉을 본뜨면 물이 잘 굴러떨어져요.', art: s => s ? water('lotus', 1) : note(['비에 젖지 않는 천']) },
      { q: '<em>빙글빙글</em> 돌며 천천히 떨어지는 장난감은 무엇을 본떴을까요?', opts: ['날개가 달린 단풍나무 씨', '밤송이', '연꽃'], ans: '날개가 달린 단풍나무 씨', hints: ['바람에 빙글 도는 씨를 본 적 있나요?'], why: '맞아요! <em>단풍나무 씨</em>의 날개를 본뜬 장난감이나 날개가 있어요.', art: () => svg(`${sky()}<g ${RJ}><ellipse cx="340" cy="300" rx="44" ry="32" fill="#a16207" stroke="#713f12" stroke-width="5"/><path d="M370 282 C440 180 560 140 620 170 C590 240 480 300 376 312Z" fill="#d9a441" stroke="#713f12" stroke-width="5"/><path d="M376 296 L580 184 M430 266 l30 40 M480 238 l26 38 M528 212 l24 32" stroke="#713f12" stroke-width="3" fill="none"/></g>${chip(400, 440, '단풍나무 씨')}`, '단풍나무 씨') },
    ];
    window.SROOM.add({
      id, labStep: 2, reviewLabel: '🔍 붙이기 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 산책하고 온 강아지 <em>털에 열매</em>가 붙었어요. 풀도 안 발랐는데 왜 붙었을까?`, sub: '열매를 가까이 살펴봐요!' }),
        S_.first({ art: hookArt, q: '<em>식물의 생김새</em>를 보고 물건을 만들 수 있을까요?', opts: FIRST }),
        S_.trials({ key: 'bur', head: '갈고리 가시가 있는 열매를 <em>두 가지 천</em>에 대 봐요.', art: k => k ? cling(k, 0) : hookArt(), thumb: k => cling(k, 0).replace('srm-svg ', 'srm-svg thumb '), cases: BUR, after: conclude('갈고리 가시가 털에 걸려서 따라 올라왔어요.') }),
        S_.trials({ key: 'wat', head: '이번에는 <em>연잎</em>이에요. 종이와 견주어 물방울을 떨어뜨려 봐요.', art: k => k ? water(k, 0) : svg(`${sky()}${lotus(400, 280, 270)}${chip(400, 440, '연잎')}`, '연잎'), thumb: k => water(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: WAT, after: conclude('종이는 물이 스며들고, 연잎에서는 물방울이 굴러갔어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['식물은 저마다 <em>생김새의 특징</em>이 있어요.', '<em>갈고리 열매</em>를 본떠 붙였다 떼는 찍찍이를 만들었어요.', '<em>연잎</em>의 겉을 본떠 물이 잘 스며들지 않는 천을 만들어요.', '물건을 만들 때는 ① 불편한 점 ② 도움이 될 특징 ③ 어떻게 쓸지를 생각해요.'], art: i => [hookArt(), cling('fur', 1), water('lotus', 1), note(['① 불편한 점', '② 도움이 될 특징', '③ 어떻게 쓸까'])][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 설계 연습' }),
        S_.explain({ art: () => note(['나는 발명가!', '어떤 식물의 무엇을 본뜰까?']), opts: FIRST, q: '<em>내 발명품</em>을 말해 봐요. 불편한 점, 본뜬 식물의 특징, 쓰는 방법!', wonders: ['민들레 씨를 본뜬 것도 있을까?', '장미 가시를 본뜬 것은?', '연잎은 왜 작은 돌기가 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 식물에게 배워 발명가가 됐어요!`,
      qNames: { m0: '초록색이면?', p0: '찍찍이', p1: '우산 천', p2: '빙글 장난감' },
      preds: predsOf([['bur', BUR], ['wat', WAT]]),
      talk: ['신발이나 가방의 찍찍이를 돋보기로 같이 볼까?', '산책길에서 잎에 물방울을 떨어뜨려 견줘 볼까?'],
      limits: ['찍찍이는 갈고리 가시가 있는 우엉 열매를 보고 만든 것으로 알려져 있어요. 도꼬마리 열매도 비슷한 갈고리가 있어요.', '연잎의 돌기는 너무 작아서 맨눈에는 보이지 않아요.', '열매가 있는 풀숲을 다녀온 뒤에는 억지로 잡아당기지 말고 살살 떼 주세요.'],
    });
  })();

  /* =========================================================
     s3241 옮는 병, 안 옮는 병 [4과08-01]
     ========================================================= */
  (function () {
    const id = 's3241'; if (!addUnit({ id })) return;
    const cast = (x, y) => `<g transform="translate(${x} ${y})" ${RJ}><path d="M-36 -150 C-44 -60 -40 20 -34 60 C-32 92 -6 100 30 100 L92 100 C112 100 114 70 94 62 L34 50 C28 -10 34 -90 40 -150Z" fill="#f9cfa8" stroke="#a5683f" stroke-width="5"/><path d="M-40 -60 C-40 0 -36 40 -34 62 C-32 92 -6 100 30 100 L70 100 L70 58 L34 50 C28 10 30 -30 32 -60Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="5"/><path d="M-36 -30 q34 10 68 0 M-37 10 q34 10 66 0 M-30 56 q20 -8 40 -2" stroke="#cbd5e1" stroke-width="4" fill="none"/></g>`;
    function spread(kind, p) {
      const t = seg(p, .1, .95);
      if (kind === 'cough') return svg(`${sky()}${face(170, 250)}${face(640, 250).replace(/scale\(1\)/, 'scale(-1 1)')}${[[0, -40], [.12, 10], [.25, -10], [.38, 30], [.5, -60]].map(([d, dy], i) => { const q = seg(t, d, d + .5); return q > 0 ? germ(250 + q * 300, 270 + dy * q, .8) : ''; }).join('')}${p >= 1 ? chip(400, 450, '기침할 때 튀어 옮겨 갔어요', 36, '#6d28d9') : ''}`, '기침하는 친구와 옆 친구');
      if (kind === 'eye') { const stage = p < .4 ? 0 : p < .7 ? 1 : 2; return svg(`${sky()}${hand(160, 270, 1, [])}<rect x="350" y="170" width="120" height="160" rx="24" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><circle cx="410" cy="250" r="30" fill="#fbbf24" stroke="#b45309" stroke-width="5"/>${hand(650, 270, 1, [])}${germ(150, 280, .9)}${stage >= 1 ? germ(410, 190, .9) : ''}${stage >= 2 ? germ(640, 280, .9) : ''}${chip(160, 440, '아픈 친구 손', 30)}${chip(410, 440, '문손잡이', 30)}${chip(650, 440, '내 손', 30)}`, '눈을 비빈 손, 문손잡이, 내 손'); }
      return svg(`${sky()}${cast(230, 260)}${face(600, 250).replace(/scale\(1\)/, 'scale(-1 1)')}${t > 0 ? `<path d="M340 270 H 470" stroke="#94a3b8" stroke-width="10" stroke-dasharray="6 18" ${RJ}/>` : ''}${p >= 1 ? `${chip(400, 250, '✕', 90, '#dc2626')}${chip(400, 450, '옮겨 갈 세균·바이러스가 없어요', 36, '#047857')}` : ''}`, '다리에 깁스한 친구와 옆 친구');
    }
    const hookArt = () => svg(`${sky()}${panel(16, 16, 376, 468)}${face(195, 220, 1.2)}${chip(204, 440, '콜록콜록 감기')}${panel(408, 16, 376, 468)}${cast(590, 240)}${chip(596, 440, '다리 깁스')}`, '기침하는 친구와 다리에 깁스한 친구');
    const FIRST = ['모든 병은 옮아요', '옮는 병도 있고 안 옮는 병도 있어요', '병은 옮지 않아요', '아직 잘 모르겠어요'];
    const PICK = [['Y', '옮을 수 있어요'], ['N', '옮지 않아요']];
    const WAY = [
      { k: 'cough', btn: '😷 감기 기침', q: '감기에 걸린 친구가 <em>가리지 않고 기침</em>하면?', picks: PICK, whys: ['침방울이 튀어서', '같이 있으면 다 옮아서', '기침은 소리뿐이라서', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['Y'], ms: 3200, play: p => spread('cough', p), result: { name: '감기', what: '침방울을 타고 옮겨 갈 수 있어요', note: '눈에 안 보이는 세균·바이러스가 들어 있어요' } },
      { k: 'eye', btn: '👁 눈병', q: '눈병 난 친구가 <em>눈 비빈 손</em>으로 문손잡이를 잡았어요. 나는?', picks: PICK, whys: ['손에 묻어 옮겨 가서', '쳐다보면 옮아서', '친구를 안 만졌으니까', '그냥 그럴 것 같아서'], go: '👀 따라가 보기', ans: ['Y'], ms: 3400, play: p => spread('eye', p), result: { name: '눈병', what: '손과 물건을 거쳐 옮겨 갈 수 있어요', note: '쳐다보기만 해서는 옮지 않아요' } },
      { k: 'leg', btn: '🦵 다리 골절', q: '넘어져서 <em>다리뼈를 다친</em> 친구 옆에 앉으면?', picks: PICK, whys: ['다친 것은 세균·바이러스 때문이 아니라서', '가까이 앉으면 옮아서', '깁스를 만지면 옮아서', '그냥 그럴 것 같아서'], go: '👀 지켜보기', ans: ['N'], ms: 2600, play: p => spread('leg', p), result: { name: '다리 골절', what: '옮지 않아요', note: '부딪혀 다친 것이에요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “눈병 난 친구를 <em>쳐다보기만 해도</em> 옮아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['눈병은 무엇을 거쳐 옮겨 갔나요?'], why: '맞아요! 세균·바이러스는 눈길이 아니라 <em>손, 물건, 침방울</em> 같은 것을 거쳐 옮겨 가요.', art: s => s ? spread('eye', 1) : talk('“쳐다보기만 해도', '눈병이 옮아.”') },
      { q: '친구가 말해요. “<em>세균·바이러스</em>는 크니까 눈으로 보고 피하면 돼.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['실제로 감기를 옮기는 것을 본 적이 있나요?'], why: '맞아요! 세균·바이러스는 <em>아주 작아서 눈에 보이지 않아요</em>. 그림에서는 알아보라고 크게 그렸어요.', art: s => s ? note(['실제로는', '눈에 보이지 않아요']) : talk('“눈으로 보고', '피하면 돼.”') },
    ];
    const Q_PRAC = [
      { q: '다음 중 <em>감염병</em>은?', opts: ['독감', '넘어져 까진 무릎', '부러진 팔'], ans: '독감', hints: ['다른 사람에게 옮길 수 있는 것을 골라요.'], why: '맞아요! <em>독감</em>은 세균·바이러스 때문에 생기고 옮길 수 있어요.', art: s => s ? spread('cough', 1) : hookArt() },
      { q: '감염병이 <em>위험한</em> 까닭은?', opts: ['여러 사람에게 빠르게 퍼질 수 있어서', '언제나 다리가 부러져서', '눈에 잘 보여서'], ans: '여러 사람에게 빠르게 퍼질 수 있어서', hints: ['한 명에게서 다음 사람, 또 다음 사람…'], why: '맞아요! 한 사람에게서 <em>여러 사람에게</em> 퍼질 수 있어요.', art: () => svg(`${sky()}${germ(400, 90, 2)}${[[240, 240], [560, 240]].map(([x, y]) => `<path d="M400 130 L${x} ${y - 40}" stroke="#8b5cf6" stroke-width="6" stroke-dasharray="10 12" ${RJ}/>${germ(x, y, 1.5)}`).join('')}${[[140, 400], [320, 400], [480, 400], [660, 400]].map(([x, y], i) => `<path d="M${i < 2 ? 240 : 560} 280 L${x} ${y - 34}" stroke="#8b5cf6" stroke-width="5" stroke-dasharray="8 10" ${RJ}/>${germ(x, y, 1.2)}`).join('')}`, '세균·바이러스가 한 곳에서 여러 곳으로 퍼지는 그림') },
      { q: '몸이 아프고 <em>열이 나면</em> 어떻게 할까요?', opts: ['어른에게 말하고 병원에 가요', '참고 친구들과 놀아요', '아무에게도 말하지 않아요'], ans: '어른에게 말하고 병원에 가요', hints: ['내 몸을 돌보고 친구도 지키는 방법이에요.'], why: '맞아요! <em>어른에게 말하고</em> 진료를 받아요.', art: () => note(['아프면', '어른에게 말해요']) },
    ];
    window.SROOM.add({
      id, labStep: 2, reviewLabel: '🔍 옮겨 가는 길 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>감기</em>에 걸린 친구와 <em>다리를 다친</em> 친구가 있어요. 둘 다 나에게 옮을까?`, sub: '옮겨 가는 길을 따라가 봐요!' }),
        S_.first({ art: hookArt, q: '<em>병</em>은 모두 다른 사람에게 옮을까요?', opts: FIRST }),
        S_.trials({ key: 'way', cols: 'c3', head: '세 친구를 하나씩 눌러, <em>옮겨 가는지</em> 지켜봐요.', art: k => k ? spread(k, 0) : hookArt(), thumb: k => spread(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: WAY, after: conclude('세균·바이러스가 있는 병은 옮겨 갈 수 있고, 다친 것은 옮지 않았어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['눈에 안 보이는 작은 <em>세균·바이러스</em>가 몸에 들어와 생기고, 옮길 수 있는 병을 <em>감염병</em>이라고 해요.', '감기, 독감, 눈병, 수두 같은 병은 감염병이에요.', '침방울, 손, 물건, 음식이나 물을 거쳐 옮겨 가기도 해요.', '다친 것이나 옮길 세균·바이러스가 없는 병은 옮지 않아요.'], art: i => [note(['세균·바이러스 → 내 몸 → 병', '그리고 옮길 수 있어요']), hookArt(), spread('eye', 1), spread('leg', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '친구에게 <em>옮는 병과 안 옮는 병</em>이 어떻게 다른지 <em>내 말로</em> 말해 봐요.', wonders: ['세균·바이러스는 어떻게 생겼을까?', '예방 주사는 무슨 일을 할까?', '열은 왜 날까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 옮는 병과 안 옮는 병을 가려냈어요!`,
      qNames: { m0: '쳐다보면 옮나', m1: '눈에 보이나', p0: '감염병 고르기', p1: '위험한 까닭', p2: '열이 나면' },
      preds: predsOf([['way', WAY]]),
      talk: ['감기에 걸렸을 때 어땠는지 같이 이야기해 볼까?', '아픈 친구를 놀리거나 멀리하지 않고 지키는 방법은 뭘까?'],
      limits: ['세균·바이러스는 실제로는 눈에 보이지 않고, 생김새도 종류마다 달라요.', '가까이 있다고 반드시 옮는 것은 아니고, 옮길 수 있다는 뜻이에요.'],
    });
  })();

  /* =========================================================
     s3242 손에 묻은 것은 어디로 [4과08-02]
     ========================================================= */
  (function () {
    const id = 's3242'; if (!addUnit({ id })) return;
    const knob = (x, y, on) => `<rect x="${x - 60}" y="${y - 120}" width="120" height="240" rx="20" fill="#e7c9a0" stroke="#8a5a2b" stroke-width="5"/><circle cx="${x}" cy="${y}" r="36" fill="#cbd5e1" stroke="#475569" stroke-width="5"/>${on ? [[-16, -12], [14, -18], [2, 12], [-22, 14], [22, 8]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="6" fill="#f5b301" stroke="#b45309" stroke-width="1.5"/>`).join('') : ''}`;
    function touch(kind, p) {
      const t = seg(p, .15, .85), back = t > .5;
      if (kind === 'knob') return svg(`${sky()}${knob(400, 250, t > .35)}${hand(170, 270, 1, GL)}${hand(640, 270, 1, back ? GL.slice(0, 5) : [])}${chip(170, 440, '가루 묻은 손', 30)}${chip(400, 440, '문손잡이', 30)}${chip(640, 440, '친구 손', 30)}`, '가루 묻은 손이 잡은 문손잡이를 친구가 잡아요');
      return svg(`${sky()}${hand(240, 270, 1.2, GL)}<g transform="translate(560 270) scale(-1.2 1.2)"><g transform="translate(0 0)">${hand(0, 0, 1, t > .4 ? GL.slice(0, 9) : [])}</g></g>${t > .2 && t < .8 ? chip(400, 90, '짝!', 56, '#b45309') : ''}${chip(240, 460, '내 손', 30)}${chip(560, 460, '친구 손', 30)}`, '가루 묻은 손으로 친구와 손뼉 치기');
    }
    const soapArt = (kind, p) => {
      const t = seg(p, .1, .9), keep = kind === 'none' ? GL.length : kind === 'water' ? GL.length - Math.floor(t * 8) : GL.length - Math.floor(t * GL.length * .97);
      const drops = kind !== 'none' && p > 0 && p < 1 ? [0, 1, 2, 3, 4].map(i => `<path d="M${330 + i * 34} ${30 + ((p * 600 + i * 47) % 110)} v26" stroke="#38bdf8" stroke-width="10" ${RJ}/>`).join('') : '';
      const foam = kind === 'soap' && t > 0 && t < .9 ? [[-60, -20], [-20, -50], [20, -10], [-30, 40], [30, 50], [0, 10], [40, -40]].map(([a, b], i) => `<circle cx="${400 + a * 1.3}" cy="${280 + b * 1.3}" r="${20 + (i % 3) * 8}" fill="#fff" fill-opacity=".85" stroke="#bfdbfe" stroke-width="3"/>`).join('') : '';
      const rest = 16 - (16 - keep);
      return svg(`${sky()}${hand(400, 280, 1.45, GL.slice(0, rest))}${drops}${foam}${p >= 1 ? chip(150, 100, kind === 'water' ? '아직 남았어요' : '거의 씻겼어요', 40, kind === 'water' ? '#b45309' : '#047857') : ''}`, kind === 'water' ? '물로만 손 씻기' : '비누로 손 씻기');
    };
    const hookArt = () => svg(`${sky()}${hand(400, 280, 1.5, GL)}${chip(400, 62, '손에 반짝이 가루가!', 40)}`, '반짝이 가루가 묻은 손');
    const FIRST = ['가루는 손에만 남아요', '만지는 곳마다 옮겨 가요', '시간이 지나면 저절로 없어져요', '아직 잘 모르겠어요'];
    const PICK = [['Y', '옮겨 가요'], ['N', '안 옮겨 가요']];
    const GO = [
      { k: 'knob', btn: '🚪 문손잡이', q: '가루 묻은 손으로 <em>문손잡이</em>를 잡고, 친구가 또 잡으면?', picks: PICK, whys: ['손잡이에 묻었다가 옮겨서', '친구를 안 만졌으니까', '손잡이는 미끄러워서', '그냥 그럴 것 같아서'], go: '👀 따라가 보기', ans: ['Y'], ms: 3200, play: p => touch('knob', p), result: { name: '문손잡이', what: '친구 손까지 옮겨 갔어요', note: '손 → 물건 → 손' } },
      { k: 'clap', btn: '👏 손뼉', q: '가루 묻은 손으로 친구와 <em>손뼉</em>을 치면?', picks: PICK, whys: ['닿으면 묻으니까', '잠깐이라서', '친구 손은 깨끗해서', '그냥 그럴 것 같아서'], go: '👏 손뼉 치기', ans: ['Y'], ms: 2800, play: p => touch('clap', p), result: { name: '손뼉', what: '친구 손에 옮겨 갔어요', note: '손 → 손' } },
    ];
    const WASH = [
      { k: 'water', btn: '🚰 물로만', q: '<em>물로만</em> 살짝 헹구면 가루는?', picks: [['A', '다 씻겨요'], ['S', '남아요']], whys: ['물이면 다 씻겨서', '손금 사이에 남아서', '가루가 물을 좋아해서', '그냥 그럴 것 같아서'], go: '💧 헹구기', ans: ['S'], ms: 2600, play: p => soapArt('water', p), result: { name: '물로만 헹굼', what: '가루가 아직 남았어요', note: '손끝·손금에 잘 남아요' } },
      { k: 'soap', btn: '🧼 비누로 30초', q: '<em>비누</em>를 묻혀 손가락 사이, 손끝까지 <em>30초</em> 문지르면?', picks: [['A', '거의 다 씻겨요'], ['S', '물로만과 똑같아요']], whys: ['비누가 떼어 내 줘서', '거품이 예뻐서', '물만 있으면 같아서', '그냥 그럴 것 같아서'], go: '🧼 씻기', ans: ['A'], ms: 4200, play: p => soapArt('soap', p), result: { name: '비누로 30초', what: '거의 다 씻겼어요', note: '문지르며 씻고 흐르는 물로 헹궈요' } },
    ];
    // 생활 습관 나누기
    const HAB = [['cup', '🥤 컵 하나를 같이 쓰기', 1], ['wash', '🧼 밥 먹기 전 손 씻기', 0], ['rub', '👁 씻지 않은 손으로 눈 비비기', 1], ['air', '🪟 창문 열어 공기 바꾸기', 0]];
    function sortLab() {
      const st = api.st, T = st.tr.sort || (st.tr.sort = []);
      const board = () => { const col = (x, label, list, c) => `${panel(x, 12, 380, 476)}${chip(x + 190, 58, label, 36, c)}${list.map((h_, i) => chip(x + 190, 150 + i * 90, h_[1], 26)).join('')}`; return svg(`${sky()}${col(12, '퍼지기 쉬워요', HAB.filter(x => T.includes(x[0]) && x[2]), '#b45309')}${col(408, '막아 줘요', HAB.filter(x => T.includes(x[0]) && !x[2]), '#047857')}`, '습관을 두 무리로 나눈 판'); };
      api.setArt(board());
      const head = api.add('<div class="srm-say">습관을 누르고, 병이 <em>퍼지기 쉬운지</em> <em>막아 주는지</em> 넣어 봐요.</div>');
      const keys = api.add('<div class="srm-opts"></div>'), btns = api.add('<div class="srm-opts c2"></div>');
      const done = () => { keys.style.display = btns.style.display = 'none'; head.innerHTML = '습관에 따라 병이 퍼지기도, 막히기도 해요. 여러 사람이 퍼지기 쉬운 습관을 가지면 <em>유행</em>할 수 있어요.'; api.speak(head.textContent); api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined); };
      if (HAB.every(x => T.includes(x[0]))) return done();
      api.next(null, false);
      let sel = null;
      HAB.filter(x => !T.includes(x[0])).forEach(x => { const b = api.el(`<button class="srm-opt">${x[1]}</button>`); b.dataset.k = x[0]; keys.appendChild(b); b.onclick = () => { SFX.pop(); sel = x; $$('.srm-opt', keys).forEach(e => e.classList.toggle('sel', e === b)); btns.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; });
      [[1, '퍼지기 쉬워요'], [0, '막아 줘요']].forEach(([v, label]) => {
        const b = api.el(`<button class="srm-go sub">${label}</button>`); btns.appendChild(b);
        b.onclick = () => {
          if (!sel) { toast('먼저 습관을 눌러요'); return; }
          if (sel[2] !== v) { SFX.pop(); st.wrong.sort = (st.wrong.sort || 0) + 1; api.keepState(); toast('세균·바이러스가 옮겨 갈 길이 생기는지 다시 생각해 봐요'); api.speak('다시 생각해 봐요.'); return; }
          SFX.ok(); T.push(sel[0]); api.keepState();
          const k = $$('.srm-opt', keys).find(e => e.dataset.k === sel[0]); if (k) k.remove(); sel = null; api.setArt(board());
          if (HAB.every(x => T.includes(x[0]))) done();
        };
      });
      api.speak(head.textContent);
    }
    const Q_MYTH = [
      { q: '친구가 말해요. “손이 <em>깨끗해 보이면</em> 안 씻어도 돼.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['세균·바이러스는 눈에 보였나요?'], why: '맞아요! <em>눈에 안 보이는 세균·바이러스</em>가 묻어 있을 수 있어요.', art: s => s ? soapArt('soap', 1) : talk('“깨끗해 보이면', '안 씻어도 돼.”') },
    ];
    const Q_PRAC = [
      { q: '손을 꼭 씻어야 할 때가 <em>아닌</em> 것은?', opts: ['손을 방금 비누로 씻고 아무것도 안 만졌을 때', '화장실에 다녀온 뒤', '밥 먹기 전'], ans: '손을 방금 비누로 씻고 아무것도 안 만졌을 때', hints: ['다른 곳을 만졌는지 생각해요.'], why: '맞아요! 화장실 다녀온 뒤, 먹기 전, 밖에서 들어온 뒤에는 씻어요.', art: () => soapArt('soap', 1) },
      { q: '교실에 눈병이 <em>퍼지는 것</em>을 줄이는 습관은?', opts: ['수건을 각자 써요', '수건을 같이 써요', '눈을 자주 비벼요'], ans: '수건을 각자 써요', hints: ['세균·바이러스가 옮겨 갈 길을 끊어요.'], why: '맞아요! <em>수건을 각자</em> 쓰면 옮겨 갈 길이 줄어요.', art: s => s ? note(['수건은 각자!']) : touch('knob', 1) },
    ];
    window.SROOM.add({
      id, labStep: 2, reviewLabel: '🔍 가루 따라가기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 손에 <em>반짝이 가루</em>가 묻었어요. 이 손으로 놀면 가루는 어디까지 갈까?`, sub: '가루를 세균·바이러스라고 생각하고 따라가 봐요!' }),
        S_.first({ art: hookArt, q: '손에 묻은 가루는 <em>어떻게 될까요?</em>', opts: FIRST }),
        S_.trials({ key: 'go', head: '가루가 <em>어디로 가는지</em> 따라가 봐요.', art: k => k ? touch(k, 0) : hookArt(), thumb: k => touch(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: GO, after: conclude('가루는 물건과 손을 거쳐 옮겨 갔어요. 세균·바이러스도 이렇게 옮겨 갈 수 있어요.') }),
        S_.trials({ key: 'wash', head: '그럼 <em>어떻게 씻어야</em> 할까요? 두 가지를 견줘 봐요.', art: k => k ? soapArt(k, 0) : hookArt(), thumb: k => soapArt(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: WASH, after: conclude('비누로 꼼꼼히 문질러 씻으면 물로만 헹굴 때보다 훨씬 잘 씻겨요.') }),
        sortLab,
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['세균·바이러스는 <em>손과 물건</em>을 거쳐 옮겨 갈 수 있어요.', '씻지 않은 손으로 눈, 코, 입을 만지면 몸에 들어올 수 있어요.', '<em>비누</em>로 손가락 사이와 손끝까지 30초 넘게 씻고 흐르는 물로 헹궈요.', '여러 사람의 <em>생활 습관</em>에 따라 감염병이 유행하기도, 줄기도 해요.'], art: i => [touch('knob', 1), hookArt(), soapArt('soap', 1), note(['내 습관이', '친구도 지켜요'])][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '동생에게 <em>왜 손을 씻어야 하는지</em>, 가루 놀이를 넣어 <em>내 말로</em> 말해 봐요.', wonders: ['비누는 어떻게 떼어 낼까?', '손 말고 또 어디로 들어올까?', '마스크는 무슨 일을 할까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 세균·바이러스가 옮겨 가는 길을 찾았어요!`,
      qNames: { sort: '습관 나누기', m0: '깨끗해 보이면?', p0: '씻는 때', p1: '눈병 습관' },
      preds: predsOf([['go', GO], ['wash', WASH]]),
      talk: ['저녁 먹기 전에 30초 노래를 부르며 같이 씻어 볼까?', '손에 로션을 바르고 반짝이를 묻혀 직접 해 볼까? (눈·입에 닿지 않게)'],
      limits: ['가루는 세균·바이러스를 눈에 보이게 흉내 낸 것이에요. 실제 세균·바이러스는 보이지 않아요.', '씻어도 100% 없어지는 것은 아니지만 크게 줄어요.'],
    });
  })();

  /* =========================================================
     s3243 감염병을 막는 약속 [4과08-03]
     ========================================================= */
  (function () {
    const id = 's3243'; if (!addUnit({ id })) return;
    function cough(kind, p) {
      const t = seg(p, .05, .9);
      const n = kind === 'none' ? 12 : 2, reach = kind === 'none' ? 440 : 120;
      const drops = Array.from({ length: n }, (_, i) => { const q = seg(t, i * .03, .6 + i * .03); return q > 0 ? `<circle cx="${f(262 + q * reach * (.5 + (i % 5) * .13))}" cy="${f(282 + (i % 4 - 1.5) * 44 * q + q * q * 46)}" r="${8 - i % 3}" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>` : ''; }).join('');
      const cover = kind === 'hand' ? `<g transform="rotate(-72 290 338)">${hand(290, 338, .66, p > .5 ? GL.slice(0, 10) : [])}</g>` : kind === 'sleeve' ? `<path d="M130 470 C150 390 190 330 234 270 C250 248 292 250 300 282 C302 302 280 316 268 334 C240 376 228 420 224 470Z" fill="#f59e0b" stroke="#b45309" stroke-width="5" ${RJ}/><path d="M160 420 q30 14 64 6 M180 380 q28 14 58 6" stroke="#b45309" stroke-width="4" fill="none" ${RJ}/>` : '';
      const end = kind === 'none' ? '멀리까지 튀었어요' : kind === 'hand' ? '덜 튀지만 손에 묻었어요' : '덜 튀고 손도 깨끗해요';
      return svg(`${sky()}${face(180, 250, 1.1)}${drops}${cover}${p >= 1 ? chip(520, 90, end, 38, kind === 'sleeve' ? '#047857' : '#b45309') : ''}`, kind === 'none' ? '가리지 않고 기침' : kind === 'hand' ? '손으로 가리고 기침' : '옷소매로 가리고 기침');
    }
    function room(kind, p) {
      const open = kind === 'open', t = open ? seg(p, .1, 1) : 0, pts = [[180, 180], [260, 300], [340, 160], [420, 260], [300, 380], [200, 340], [460, 360], [380, 320], [140, 250], [500, 200]];
      const gs = pts.map(([x, y], i) => { const q = seg(t, i * .07, i * .07 + .34); if (open && q >= 1 && i < 8) return ''; const bob = Math.sin(p * 12 + i) * 8; return germ(x + q * (640 - x), y + bob + q * (230 - y), .75); }).join('');
      return svg(`${sky('#fdf6e9')}<path d="M0 430H800V500H0Z" fill="#e9c795"/>${open ? `<rect x="590" y="90" width="170" height="260" fill="#bfe8ff" stroke="#8a6a4a" stroke-width="12"/><path d="M590 90 L540 62 V322 L590 350Z" fill="#d6efff" stroke="#8a6a4a" stroke-width="10" ${RJ}/>` : `<rect x="590" y="90" width="170" height="260" fill="#d6efff" stroke="#8a6a4a" stroke-width="12"/><path d="M675 90V350M590 220H760" stroke="#8a6a4a" stroke-width="10"/>`}${gs}${p >= 1 ? chip(300, 80, open ? '밖으로 나가 줄었어요' : '방 안에 머물러요', 40, open ? '#047857' : '#b45309') : ''}`, open ? '창문을 연 방' : '창문을 닫은 방');
    }
    const hookArt = () => svg(`${sky()}${face(200, 260, 1.2)}${[[360, 230], [440, 290], [520, 210], [600, 300], [680, 240]].map(([x, y], i) => germ(x, y, .9 - i * .06)).join('')}${chip(400, 62, '교실에 감기가 돌아요', 42)}`, '기침하는 친구에게서 퍼지는 세균·바이러스');
    const FIRST = ['내가 할 수 있는 일이 있어요', '어른만 막을 수 있어요', '막을 방법은 없어요', '아직 잘 모르겠어요'];
    const COUGH = [
      { k: 'none', btn: '😮 안 가리기', q: '<em>가리지 않고</em> 기침하면?', picks: [['F', '멀리 튀어요'], ['N', '거의 안 튀어요']], whys: ['막는 것이 없어서', '기침은 약해서', '침은 바로 떨어져서', '그냥 그럴 것 같아서'], go: '💨 콜록!', ans: ['F'], ms: 2800, play: p => cough('none', p), result: { name: '안 가리기', what: '침방울이 멀리 튀었어요', note: '둘레 사람에게 닿아요' } },
      { k: 'hand', btn: '✋ 손으로', q: '<em>손</em>으로 가리고 기침하면?', picks: [['H', '손에 묻어요'], ['C', '손은 깨끗해요']], whys: ['침이 손에 닿아서', '빨리 떼면 돼서', '손은 안 묻어서', '그냥 그럴 것 같아서'], go: '💨 콜록!', ans: ['H'], ms: 2800, play: p => cough('hand', p), result: { name: '손으로 가리기', what: '손에 묻었어요', note: '그 손으로 만지면 옮겨 가요' } },
      { k: 'sleeve', btn: '💪 옷소매로', q: '<em>옷소매</em>(팔 안쪽)로 가리고 기침하면?', picks: [['H', '손에 많이 묻어요'], ['C', '덜 튀고 손은 깨끗해요']], whys: ['손을 안 써서', '옷이 막아 줘서', '팔이 길어서', '그냥 그럴 것 같아서'], go: '💨 콜록!', ans: ['C'], ms: 2800, play: p => cough('sleeve', p), result: { name: '옷소매로 가리기', what: '덜 튀고 손도 깨끗해요', note: '휴지로 가리고 버려도 좋아요' } },
    ];
    const AIR = [
      { k: 'shut', btn: '🚪 창문 닫기', q: '창문을 <em>닫아</em> 두면 공기 속 세균·바이러스는?', picks: [['S', '방에 머물러요'], ['O', '저절로 다 나가요']], whys: ['나갈 곳이 없어서', '시간이 지나면 나가서', '방이 넓어서', '그냥 그럴 것 같아서'], go: '⏳ 지켜보기', ans: ['S'], ms: 2600, play: p => room('shut', p), result: { name: '창문 닫기', what: '방 안에 머물렀어요', note: '공기가 잘 안 바뀌어요' } },
      { k: 'open', btn: '🪟 창문 열기', q: '창문을 <em>열면</em>?', picks: [['O', '밖으로 나가 줄어요'], ['S', '그대로예요']], whys: ['새 공기가 들어와서', '창문은 빛만 통해서', '세균·바이러스는 무거워서', '그냥 그럴 것 같아서'], go: '🪟 열기', ans: ['O'], ms: 3600, play: p => room('open', p), result: { name: '창문 열기', what: '밖으로 나가 줄었어요', note: '자주 환기해요' } },
    ];
    const PROM = ['🧼 비누로 30초 손 씻기', '💪 기침은 옷소매에', '🪟 자주 환기하기', '🥤 컵과 수건은 따로', '🗣 아프면 어른에게 말하기', '💉 예방 접종 하기'];
    function promise() {
      const st = api.st, T = st.tr.prom || (st.tr.prom = []);
      const board = () => svg(`${sky('#fff8e1')}${panel(70, 24, 660, 452)}${chip(400, 90, `${S.name}의 약속`, 46, '#b45309')}${T.map((t, i) => chip(400, 190 + i * 92, PROM[t], 38)).join('')}${Array.from({ length: 3 - T.length }, (_, i) => `<path d="M160 ${200 + (T.length + i) * 92}H640" stroke="#cbd5e1" stroke-width="6" stroke-dasharray="10 14"/>`).join('')}`, '내가 고른 약속 판');
      api.setArt(board());
      api.add('<div class="srm-say">내가 <em>꼭 지킬 약속 세 가지</em>를 골라요. 다시 누르면 빠져요.</div>');
      const box = api.add('<div class="srm-opts"></div>');
      const upd = () => { api.setArt(board()); if (T.length === 3) api.ready(); else api.next(null, false); };
      PROM.forEach((t, i) => {
        const b = api.el(`<button class="srm-opt ${T.includes(i) ? 'sel' : ''}">${t}</button>`); box.appendChild(b);
        b.onclick = () => { SFX.pop(); const at = T.indexOf(i); if (at >= 0) T.splice(at, 1); else if (T.length < 3) T.push(i); else { toast('세 가지까지 골라요'); return; } b.classList.toggle('sel', T.includes(i)); api.keepState(); api.speak(t); upd(); };
      });
      upd(); api.speak('내가 꼭 지킬 약속 세 가지를 골라요.');
    }
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>손으로</em> 가리면 제일 좋아.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['손에 묻은 것은 어디로 갈까요?'], why: '맞아요! 손에 묻으면 물건과 친구에게 옮겨 갈 수 있어요. <em>옷소매나 휴지</em>가 좋아요.', art: s => s ? cough('sleeve', 1) : talk('“손으로 가리면', '제일 좋아.”') },
    ];
    const Q_PRAC = [
      { q: '<em>기침이 나는데</em> 사람이 많은 곳에 가요. 챙길 것은?', opts: ['마스크', '선글라스', '장갑'], ans: '마스크', hints: ['침방울이 나가는 곳을 막아요.'], why: '맞아요! <em>마스크</em>는 침방울이 퍼지는 것을 줄여요.', art: s => s ? cough('sleeve', 1) : cough('none', 1) },
      { q: '<em>예방 접종</em>은 무엇을 도와줄까요?', opts: ['몸이 그 병을 막을 힘을 기르게 해요', '손을 대신 씻어 줘요', '창문을 열어 줘요'], ans: '몸이 그 병을 막을 힘을 기르게 해요', hints: ['몸속에서 하는 일이에요.'], why: '맞아요! 예방 접종은 몸이 <em>세균·바이러스를 미리 알아보고</em> 막도록 도와요.', art: () => note(['예방 접종', '몸이 미리 연습해요']) },
    ];
    // 끓인 물과 익힌 음식
  const cooked = () => svg(`${sky('#fdf6e9')}<path d="M0 420H800V500H0Z" fill="#e9c795"/><g stroke-linejoin="round" stroke-linecap="round"><rect x="90" y="380" width="260" height="42" rx="12" fill="#64748b" stroke="#334155" stroke-width="5"/><path d="M130 378 q14 -26 28 0 q14 -30 28 0 q14 -26 28 0 q14 -30 28 0 q14 -26 28 0 q14 -30 28 0" fill="#fb923c" stroke="#c2410c" stroke-width="4"/><path d="M110 224 H330 V330 Q330 356 302 356 H138 Q110 356 110 330Z" fill="#cbd5e1" stroke="#475569" stroke-width="6"/><path d="M110 250 H74 M330 250 H366" stroke="#475569" stroke-width="16"/><rect x="100" y="210" width="240" height="20" rx="10" fill="#94a3b8" stroke="#475569" stroke-width="5"/><circle cx="220" cy="200" r="14" fill="#475569"/><path d="M160 186 q-26 -28 0 -54 t0 -54 M220 172 q-26 -28 0 -54 t0 -50 M280 186 q-26 -28 0 -54 t0 -54" fill="none" stroke="#94a3b8" stroke-width="9"/><ellipse cx="590" cy="378" rx="150" ry="44" fill="#fff" stroke="#64748b" stroke-width="6"/><path d="M500 366 C520 318 640 312 682 358 C652 390 540 396 500 366Z" fill="#d99a5b" stroke="#8a5a2b" stroke-width="5"/><path d="M682 358 L722 334 L716 384Z" fill="#c98548" stroke="#8a5a2b" stroke-width="5"/><path d="M548 338 l16 40 M590 332 l16 46 M632 338 l12 38" stroke="#8a5a2b" stroke-width="5"/><circle cx="526" cy="360" r="6" fill="#5b3a1e"/><path d="M560 300 q-20 -22 0 -44 M620 300 q-20 -22 0 -44" fill="none" stroke="#94a3b8" stroke-width="8"/></g>${chip(220, 462, '끓인 물', 38)}${chip(590, 462, '익힌 음식', 38)}`, '끓는 주전자 물과 익힌 생선');
    window.SROOM.add({
      id, labStep: 2, reviewLabel: '🔍 기침 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 교실에 <em>감기</em>가 돌아요. 내가 막을 수 있는 방법이 있을까?`, sub: '하나씩 해 보고 약속을 정해요!' }),
        S_.first({ art: hookArt, q: '감염병을 막는 데 <em>내가 할 수 있는 일</em>이 있을까요?', opts: FIRST }),
        S_.trials({ key: 'cough', cols: 'c3', head: '기침할 때 <em>세 가지 방법</em>을 견줘 봐요.', art: k => k ? cough(k, 0) : hookArt(), thumb: k => cough(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: COUGH, after: conclude('옷소매로 가리면 침방울이 덜 튀고 손도 깨끗했어요.') }),
        S_.trials({ key: 'air', head: '이번엔 <em>창문</em>이에요. 닫기와 열기를 견줘 봐요.', art: k => k ? room(k, 0) : room('shut', 0), thumb: k => room(k, 1).replace('srm-svg ', 'srm-svg thumb '), cases: AIR, after: conclude('창문을 열면 공기가 바뀌어 방 안의 세균·바이러스가 줄어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>손 씻기</em>: 비누로 30초 넘게, 손가락 사이와 손끝까지.', '<em>기침 예절</em>: 옷소매나 휴지로 입과 코를 가려요.', '<em>환기</em>: 창문을 자주 열어 공기를 바꿔요.', '아프면 어른에게 말하고 쉬어요. <em>예방 접종</em>도 도움이 돼요.', '물은 <em>끓여서</em> 마시고, 음식은 <em>익혀서</em> 먹어요.'], art: i => [note(['🧼 30초 손 씻기']), cough('sleeve', 1), room('open', 1), note(['아프면 말하고 쉬기', '예방 접종']), cooked()][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        promise,
        S_.explain({ art: hookArt, opts: FIRST, q: '가족에게 <em>내 약속</em>을 알려 주고, 왜 그것을 골랐는지 <em>내 말로</em> 말해 봐요.', wonders: ['마스크는 어떻게 막아 줄까?', '열이 나면 왜 쉬어야 할까?', '약속을 포스터로 만들까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 감염병을 막는 약속을 만들었어요!`,
      qNames: { m0: '손으로 가리기', p0: '기침과 마스크', p1: '예방 접종' },
      preds: rec => predsOf([['cough', COUGH], ['air', AIR]])(rec).concat((rec.tr.prom || []).map(i => `고른 약속: ${PROM[i]}`)),
      talk: ['아이가 고른 약속 세 가지를 냉장고에 함께 붙여 볼까?', '“왜 그 약속을 골랐어?”'],
      limits: ['침방울의 수와 거리는 견주어 보이려고 정한 그림이에요. 실제로는 아주 작은 방울이 더 멀리, 오래 떠 있기도 해요.', '환기는 세균·바이러스를 줄이지만 다 없애지는 않아요.'],
    });
  })();
})();
