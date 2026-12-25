/* =========================================================
   과학 탐구 (1·2학년) — 예상 → 하나씩 해 보기(누른 뒤에만 결과, 아래에 쌓임)
   → 견주기·생각 문제(힌트) → 오늘의 생각 정리
   기존 별·코인 처리는 finishGame 을 그대로 씁니다.
   ========================================================= */
(function () {
  'use strict';
  const css = `
  .s12-w{word-break:keep-all}
  .s12-w .th-opt{justify-content:center;text-align:center;font-size:clamp(22px,3.2vw,27px)}
  .s12-w .th-note{font-size:clamp(17px,2.6vw,20px)}
  #game:has(.s12-w) #gchar,#game:has(.s12-w) #bubble{display:none}
  .s12-stage{display:grid;place-items:center;background:#fff;border-radius:22px;padding:8px;box-shadow:0 4px 0 rgba(0,0,0,.06)}
  .s12-svg{width:min(92%,460px);height:auto;display:block}
  @media (orientation:landscape){.s12-stage .s12-svg{max-height:40vh}}
  .s12-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px}
  .s12-cards .snd-card{align-items:center;text-align:center;font-size:clamp(19px,2.8vw,23px)}
  .s12-cards .s12-svg{width:100%;max-width:250px}
  .s12-spin{transform-box:fill-box;transform-origin:center;animation:s12spin var(--sp,2s) linear infinite}
  .s12-fan{transform-box:fill-box;transform-origin:50% 100%;animation:s12fan var(--sp,1s) ease-in-out infinite alternate}
  .s12-go{animation:s12go 1.8s cubic-bezier(.2,.7,.4,1) both}
  .s12-pop{animation:s12pop .8s ease-out both}
  .s12-stir{transform-box:fill-box;transform-origin:50% 90%;animation:s12fan .35s ease-in-out 6 alternate}
  @keyframes s12spin{to{transform:rotate(360deg)}}
  @keyframes s12fan{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
  @keyframes s12go{from{transform:translateX(calc(-1 * var(--d,0px)))}to{transform:translateX(0)}}
  @keyframes s12pop{from{opacity:.15}to{opacity:1}}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const wrap = (inner, label) => `<svg class="s12-svg" viewBox="0 0 360 220" role="img" aria-label="${label}">${inner}</svg>`;
  const cube = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30-22 L-16-36 L44-36 L30-22 Z" fill="#e8f8ff"/><path d="M30-22 L44-36 L44 20 L30 34 Z" fill="#9fd6f2"/><rect x="-30" y="-22" width="60" height="56" rx="7" fill="#c3ebff" stroke="#6cbbe0" stroke-width="3"/><path d="M-20-10 L-4-12 M-20 0 L-20 14" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
  const glass = body => `<ellipse cx="180" cy="204" rx="84" ry="9" fill="#000" opacity=".07"/>${body}<path d="M112 46 L128 190 Q130 202 144 202 L216 202 Q230 202 232 190 L248 46" fill="none" stroke="#7fa9c4" stroke-width="5" stroke-linecap="round"/>`;
  const waterFill = (top, col = '#8fd3f4', op = .75) => { const dx = (190 - top) * .11; return `<path d="M${128 - dx} ${top} L128 188 Q130 199 144 199 L216 199 Q230 199 232 188 L${232 + dx} ${top} Z" fill="${col}" opacity="${op}"/>`; };

  /* ---------- 1. 얼음 ---------- */
  function iceSVG(k) {
    const bg = k === 'sun' ? '<rect x="2" y="2" width="356" height="216" rx="18" fill="#fff6d6"/><circle cx="52" cy="48" r="26" fill="#ffc933"/><g stroke="#ffb300" stroke-width="6" stroke-linecap="round"><path d="M52 8v8M52 80v10M10 48h8M86 48h10M22 18l7 7M82 18l-7 7M22 78l7-7M82 78l-7-7"/></g>'
      : k === 'room' ? '<rect x="2" y="2" width="356" height="216" rx="18" fill="#eef0f7"/><path d="M18 30h66v70H18z M51 30v70 M18 65h66" fill="#dfe6f5" stroke="#9aa6c4" stroke-width="4"/>'
        : k === 'cold' ? '<rect x="2" y="2" width="356" height="216" rx="18" fill="#e2f4ff"/><g stroke="#7cc4ec" stroke-width="4" stroke-linecap="round"><path d="M50 30v40M33 40l34 20M67 40L33 60M305 90v34M290 99l30 17M320 99l-30 17"/></g>' : '';
    const body = k === 'sun' ? `<g class="s12-pop">${waterFill(150)}${cube(180, 184, .35)}</g>` : k === 'room' ? `<g class="s12-pop">${waterFill(172)}${cube(180, 160, .8)}</g>` : cube(180, 160, 1.15);
    return wrap(bg + glass(body), '컵에 담긴 얼음');
  }
  /* ---------- 2. 바람 ---------- */
  function windSVG(k) {
    const sp = k === 'hard' ? '.45s' : k === 'soft' ? '2.6s' : '';
    const blade = c => `<path d="M0 0 L0-66 Q34-58 40-34 Z" fill="${c}" stroke="#fff" stroke-width="2"/>`;
    const fan = (k === 'soft' || k === 'hard') ? `<g class="s12-fan" style="--sp:${k === 'hard' ? '.22s' : '.8s'}"><path d="M62 196 L14 108 Q62 70 110 108 Z" fill="#ffd166" stroke="#e0a100" stroke-width="3"/><path d="M62 196 L40 92 M62 196 L62 88 M62 196 L84 92" stroke="#e0a100" stroke-width="3" fill="none"/></g>` : '';
    const air = k === 'hard' ? '<path d="M128 80q22-12 44 0M122 108q30-14 56 0M128 136q22-12 44 0" fill="none" stroke="#69b7e8" stroke-width="6" stroke-linecap="round"/>' : k === 'soft' ? '<path d="M134 108q20-9 38 0" fill="none" stroke="#9fd0ee" stroke-width="4" stroke-linecap="round"/>' : '';
    return wrap(`<path d="M250 108 L250 208" stroke="#a5754a" stroke-width="10" stroke-linecap="round"/><g transform="translate(250 108)"><g ${sp ? `class="s12-spin" style="--sp:${sp}"` : ''}><circle r="68" fill="none"/>${['#ef476f', '#118ab2', '#06d6a0', '#ffb703'].map((c, i) => `<g transform="rotate(${i * 90})">${blade(c)}</g>`).join('')}</g><circle r="9" fill="#fff" stroke="#555" stroke-width="4"/></g>${fan}${air}`, '바람개비');
  }
  /* ---------- 3. 자동차 ---------- */
  function carSVG(k) {
    const X = { wood: 306, carpet: 236, quilt: 168 }[k] || 66;
    const Y = k ? 162 : 112, tilt = k ? 0 : 30;
    const floor = k === 'carpet' ? '<rect x="120" y="182" width="232" height="16" rx="4" fill="#c97b84"/><path d="M122 182' + 'l4-6 4 6 '.repeat(28) + '" fill="#b4606b"/>'
      : k === 'quilt' ? '<path d="M120 198 V182 q15-16 29 0 q15-16 29 0 q15-16 29 0 q15-16 29 0 q15-16 29 0 q15-16 29 0 q15-16 29 0 q15-16 29 0 V198 Z" fill="#8ec5ff" stroke="#4d8fd6" stroke-width="3"/>'
        : k === 'wood' ? '<rect x="120" y="182" width="232" height="16" fill="#d9a566"/><path d="M178 182v16M236 182v16M294 182v16" stroke="#b07d3f" stroke-width="3"/>' : '<rect x="120" y="182" width="232" height="16" fill="#dcdfe6"/>';
    return wrap(`<path d="M10 92 L124 182 L124 198 L10 198 Z" fill="#c9a0dc"/><path d="M10 92 L124 182" stroke="#8d5fa8" stroke-width="6"/>${floor}<path d="M6 200H354" stroke="#8a8f99" stroke-width="4"/>
      <g ${k ? `class="s12-go" style="--d:${X - 66}px"` : ''}><g transform="translate(${X} ${Y}) rotate(${k ? 0 : 38})"><path d="M-36 4 Q-36-8-24-10 L-14-26 Q-12-29-6-29 L12-29 Q18-29 22-22 L30-10 Q40-8 40 4 L38 8 L-34 8 Z" fill="#ef476f" stroke="#b52b50" stroke-width="3"/><path d="M-10-23H0V-11H-18Z M5-23H12Q15-23 18-19L23-11H5Z" fill="#dff4ff"/><circle cx="-18" cy="9" r="11" fill="#333"/><circle cx="22" cy="9" r="11" fill="#333"/><circle cx="-18" cy="9" r="4" fill="#ccc"/><circle cx="22" cy="9" r="4" fill="#ccc"/></g></g>`, '비탈길과 장난감 자동차');
  }
  /* ---------- 4. 새싹 ---------- */
  function plantSVG(k) {
    const leaf = (x, y, r, c, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 C14-22 42-20 54-2 C40 16 14 16 0 0 Z" fill="${c}" stroke="#4a6b34" stroke-width="2"/>`;
    let bg = '', p;
    if (k === 'good') { bg = '<circle cx="54" cy="46" r="26" fill="#ffc933"/>'; p = `<path d="M180 160 C178 120 182 96 180 62" stroke="#3e9b45" stroke-width="11" fill="none" stroke-linecap="round"/>${leaf(180, 112, -20, '#4cb84f', 1.25)}${leaf(180, 112, 200, '#4cb84f', 1.25)}${leaf(180, 68, -38, '#6cd163')}${leaf(180, 68, 218, '#6cd163')}`; }
    else if (k === 'dry') { bg = '<circle cx="54" cy="46" r="26" fill="#ffc933"/>'; p = `<path d="M180 160 C178 122 196 104 222 116" stroke="#9a8b4a" stroke-width="7" fill="none" stroke-linecap="round"/>${leaf(194, 118, 100, '#b59b57')}${leaf(222, 116, 72, '#b59b57', .9)}`; }
    else if (k === 'dark') { bg = '<rect x="2" y="2" width="356" height="216" rx="18" fill="#56597a"/>'; p = `<path d="M180 160 C160 120 204 92 182 22" stroke="#e8e6b0" stroke-width="5" fill="none" stroke-linecap="round"/>${leaf(182, 24, -30, '#f1e27a', .55)}${leaf(182, 24, 210, '#f1e27a', .55)}`; }
    else p = `<path d="M180 160 C179 146 181 134 180 124" stroke="#4cb84f" stroke-width="8" fill="none" stroke-linecap="round"/>${leaf(180, 126, -30, '#6cd163', .7)}${leaf(180, 126, 210, '#6cd163', .7)}`;
    return wrap(`${bg}<g class="${k ? 's12-pop' : ''}">${p}</g><path d="M130 160H230L218 210H142Z" fill="#d97b4a"/><rect x="122" y="152" width="116" height="16" rx="6" fill="#e8935f"/><ellipse cx="180" cy="154" rx="50" ry="5" fill="${k === 'dry' ? '#c7a77d' : '#6b4a32'}"/>`, '화분의 새싹');
  }
  /* ---------- 5. 물에 넣고 젓기 ---------- */
  function mixSVG(k) {
    let body = waterFill(84);
    if (k === 'sand') body += '<g class="s12-pop"><path d="M129 186 Q180 162 231 186 L229 194 Q224 199 216 199 H144 Q134 199 130 192 Z" fill="#c79a5b"/><g fill="#8f6a36"><circle cx="150" cy="188" r="3"/><circle cx="172" cy="180" r="3"/><circle cx="196" cy="186" r="3"/><circle cx="214" cy="190" r="3"/></g></g>';
    if (k === 'oil') body += '<g class="s12-pop"><path d="M116.3 84 L119.6 114 H240.4 L243.7 84 Z" fill="#ffd23f"/><g fill="#ffe27a"><circle cx="152" cy="132" r="7"/><circle cx="208" cy="126" r="5"/></g></g>';
    const spoon = k ? '<g class="s12-stir"><path d="M214 18 L184 150" stroke="#9aa3b2" stroke-width="9" stroke-linecap="round"/><ellipse cx="181" cy="160" rx="13" ry="19" transform="rotate(13 181 160)" fill="#c6ced9"/></g>' : '';
    return wrap(glass(body + spoon), '물이 담긴 컵');
  }

  /* ---------- 6. 빨래 ---------- */
  function drySVG(k) {
    const sun = (k === 'open' || k === 'fold') ? '<circle cx="52" cy="46" r="26" fill="#ffc933"/>' : '';
    const bg = k === 'shade' ? '<rect x="2" y="2" width="356" height="216" rx="18" fill="#dfe3ee"/>' : '';
    const wet = k === 'open' ? '#ffd9e2' : k === 'shade' ? '#e98ba3' : '#d96a86';
    const towel = k === 'fold'
      ? `<path d="M152 62 H208 L214 150 Q180 164 146 150 Z" fill="#d96a86" stroke="#a63e5c" stroke-width="3"/><path d="M168 66L164 152M190 66L194 154" stroke="#a63e5c" stroke-width="3" fill="none"/>`
      : `<rect x="104" y="62" width="152" height="112" rx="8" fill="${wet}" stroke="#a63e5c" stroke-width="3"/><path d="M104 148H256M104 160H256" stroke="#fff" stroke-width="5"/>`;
    const drops = (k === 'fold' || k === 'shade') ? '<g fill="#4fb3e8" class="s12-pop"><path d="M150 176q9 13 0 18q-9-5 0-18Z M184 182q9 13 0 18q-9-5 0-18Z M214 174q9 13 0 18q-9-5 0-18Z"/></g>' : '';
    return wrap(`${bg}${sun}<path d="M24 62H336" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/><g class="${k ? 's12-pop' : ''}">${towel}</g>${drops}<g fill="#ffb703"><rect x="${k === 'fold' ? 154 : 112}" y="50" width="10" height="26" rx="4"/><rect x="${k === 'fold' ? 196 : 238}" y="50" width="10" height="26" rx="4"/></g>`, '빨랫줄의 수건');
  }
  /* ---------- 7. 컵 속 공기 ---------- */
  function airSVG(k) {
    const tank = '<path d="M50 104 V206 Q50 216 60 216 H300 Q310 216 310 206 V104" fill="#bfe6fa" stroke="#7fa9c4" stroke-width="5"/>';
    const y = k ? 126 : 18, rot = k === 'tilt' ? 34 : 0, wet = k === 'tilt' || k === 'hole';
    const inWater = wet ? `<path class="s12-pop" d="M148 ${y + 8} H212 L221 ${y + 80} H139 Z" fill="#8fd3f4"/>` : k === 'straight' ? `<path d="M141 ${y + 70} H219 L221 ${y + 80} H139 Z" fill="#8fd3f4"/>` : '';
    const paper = c => `<path d="M162 ${y + 18} q9-13 20-3 q17-7 17 11 q-4 14-21 8 q-15 9-20-4 q-7-6 4-12Z" fill="${c}" stroke="#8b93a5" stroke-width="2.5"/>`;
    const bubble = list => `<g class="s12-pop" fill="#fff" stroke="#7fa9c4" stroke-width="2">${list.map(([x, by, r]) => `<circle cx="${x}" cy="${by}" r="${r}"/>`).join('')}</g>`;
    const bub = k === 'tilt' ? bubble([[240, 168, 9], [250, 144, 7], [242, 122, 6], [252, 100, 4]]) : k === 'hole' ? bubble([[180, 114, 7], [190, 98, 6], [176, 84, 5]]) : '';
    const hole = k === 'hole' ? `<circle cx="180" cy="${y + 3}" r="6" fill="#33415c"/>` : '';
    return wrap(`${tank}<path d="M54 108 H306" stroke="#4fb3e8" stroke-width="4"/><g transform="rotate(${rot} 180 ${y + 44})">${inWater}${paper(wet ? '#9fb4cc' : '#fff')}<path d="M138 ${y + 82} L148 ${y + 3} H212 L222 ${y + 82}" fill="none" stroke="#5b7f99" stroke-width="5" stroke-linejoin="round"/>${hole}</g>${bub}`, '물통과 뒤집은 컵');
  }
  /* ---------- 8. 용수철 ---------- */
  function springSVG(k) {
    const n = { one: 1, two: 2, three: 3 }[k] || 0, len = 40 + n * 28;
    const step = len / 8; let d = 'M180 28';
    for (let i = 0; i < 8; i++) d += ` q24 ${step * .25} 0 ${step * .5} q-24 ${step * .25} 0 ${step * .5}`;
    let w = ''; for (let i = 0; i < n; i++) w += `<rect x="158" y="${28 + len + 8 + i * 17}" width="44" height="15" rx="4" fill="#5c6b8a" stroke="#333f5c" stroke-width="2"/>`;
    return wrap(`<path d="M80 18H280" stroke="#8a6a4a" stroke-width="10" stroke-linecap="round"/><g class="${k ? 's12-pop' : ''}"><path d="${d}" fill="none" stroke="#7d8597" stroke-width="5" stroke-linecap="round"/><path d="M180 ${28 + len} v8" stroke="#7d8597" stroke-width="5"/>${w}</g><path d="M96 ${28 + 40}H140" stroke="#ef476f" stroke-width="3" stroke-dasharray="7 5"/>`, '용수철');
  }

  const LIST = [
    {
      id: 's12ice', name: '얼음 탐정', icon: '🧊', color: '#e0f4ff', desc: '얼음은 어디에서 먼저 녹을까?', svg: iceSVG,
      story: '크기가 같은 얼음을 컵에 하나씩 담았어요.<br><b>어디에 두면</b> 가장 많이 녹을까요?',
      tryQ: '한 곳씩 눌러서, 같은 시간이 지난 뒤를 확인해요',
      cases: [{ k: 'sun', n: '햇볕 드는 창가', i: '🪟', res: '거의 다 녹아 물이 됐어요' }, { k: 'room', n: '그늘진 방 안', i: '🏠', res: '조금 녹고 얼음이 남았어요' }, { k: 'cold', n: '냉동실', i: '❄️', res: '녹지 않고 그대로예요' }],
      quiz: [
        { q: '얼음이 가장 많이 녹은 곳은 어디였나요?', opts: ['햇볕 드는 창가', '그늘진 방 안', '냉동실'], ans: '햇볕 드는 창가', hint: '아래 그림에서 물이 가장 많은 컵을 찾아봐요.', why: '따뜻한 곳일수록 얼음이 빨리 녹아요.' },
        { q: '녹아서 생긴 물을 냉동실에 오래 두면 어떻게 될까요?', opts: ['다시 얼음이 돼요', '계속 물이에요', '설탕이 돼요'], ans: '다시 얼음이 돼요', hint: '냉동실 안은 아주 차가워요. 얼음은 어떻게 만들까요?', why: '물은 아주 차가워지면 얼음이 되고, 따뜻해지면 다시 물이 돼요.' },
        { q: '아이스크림을 들고 집에 가요. 덜 녹게 하려면?', opts: ['얼음 주머니와 함께 가방에 넣어요', '햇볕에 들고 천천히 걸어요'], ans: '얼음 주머니와 함께 가방에 넣어요', hint: '어느 쪽이 더 차갑게 지켜 줄까요?', why: '차갑게 해 주면 천천히 녹아요.' },
      ],
      concept: '얼음은 따뜻하면 녹아 물이 되고, 물은 아주 차가워지면 다시 얼음이 돼요.',
    },
    {
      id: 's12wind', name: '바람 탐정', icon: '🌬️', color: '#e6f7ff', desc: '바람개비를 빨리 돌리려면?', svg: windSVG,
      story: '창문을 닫은 방에 바람개비가 있어요.<br>바람개비를 <b>빨리</b> 돌리려면 어떻게 해야 할까요?',
      tryQ: '한 가지씩 해 보고 바람개비를 살펴봐요',
      cases: [{ k: 'none', n: '가만히 두기', i: '🧍', res: '돌지 않아요' }, { k: 'soft', n: '부채 살살', i: '🪭', res: '천천히 돌아요' }, { k: 'hard', n: '부채 세게', i: '💨', res: '아주 빠르게 돌아요' }],
      quiz: [
        { q: '바람개비가 가장 빨리 돌 때는 언제였나요?', opts: ['가만히 두기', '부채 살살', '부채 세게'], ans: '부채 세게', hint: '아래에 쌓인 결과를 견주어 봐요.', why: '바람이 셀수록 바람개비가 빨리 돌아요.' },
        { q: '부채질을 하면 무엇이 바람개비를 밀었을까요?', opts: ['움직이는 공기', '부채의 색깔', '방의 불빛'], ans: '움직이는 공기', hint: '얼굴 앞에서 부채질을 하면 무엇이 느껴지나요?', why: '바람은 공기가 움직이는 것이에요. 눈에 안 보이지만 물건을 밀 수 있어요.' },
        { q: '바람 없는 날, 밖에서 바람개비를 돌리려면?', opts: ['들고 앞으로 달려요', '가만히 서서 기다려요'], ans: '들고 앞으로 달려요', hint: '달리면 얼굴에 무엇이 느껴지나요?', why: '달려 나가면 공기가 바람개비에 와서 부딪쳐 돌아가요.' },
      ],
      concept: '바람은 공기가 움직이는 것이에요. 바람이 셀수록 바람개비가 빨리 돌아요.',
    },
    {
      id: 's12car', name: '자동차 멀리 가기', icon: '🚗', color: '#ffe8ef', desc: '어떤 바닥에서 멀리 갈까?', svg: carSVG,
      story: '같은 자동차를 같은 높이의 비탈에서 가만히 놓아요.<br>어떤 <b>바닥</b>에서 가장 멀리 갈까요?',
      tryQ: '바닥을 하나씩 바꿔 가며 굴려 봐요',
      cases: [{ k: 'wood', n: '매끈한 마루', i: '🪵', res: '아주 멀리 갔어요' }, { k: 'carpet', n: '털 짧은 카펫', i: '🟥', res: '중간쯤에서 멈췄어요' }, { k: 'quilt', n: '두툼한 이불', i: '🛏️', res: '금방 멈췄어요' }],
      quiz: [
        { q: '자동차가 가장 멀리 간 바닥은 어디였나요?', opts: ['매끈한 마루', '털 짧은 카펫', '두툼한 이불'], ans: '매끈한 마루', hint: '아래 그림에서 자동차의 위치를 견주어 봐요.', why: '매끈하고 단단한 바닥에서는 바퀴가 잘 굴러서 멀리 가요.' },
        { q: '바닥을 견줄 때 자동차를 같은 높이에서 놓은 까닭은?', opts: ['바닥만 다르게 해서 견주려고', '그래야 자동차가 예뻐 보여서'], ans: '바닥만 다르게 해서 견주려고', hint: '한 번은 높은 곳, 한 번은 낮은 곳에서 놓으면 공평할까요?', why: '한 가지(바닥)만 바꾸고 나머지는 똑같이 해야 공평하게 견줄 수 있어요.' },
        { q: '욕실 바닥에 올록볼록한 매트를 까는 까닭은?', opts: ['덜 미끄러지게', '더 잘 미끄러지게'], ans: '덜 미끄러지게', hint: '욕실에서는 미끄러지면 어떻게 될까요?', why: '올록볼록한 바닥은 발이 덜 미끄러지게 해 줘요.' },
      ],
      concept: '바닥이 매끈하고 단단하면 바퀴가 잘 굴러가고, 폭신하고 털이 있으면 빨리 멈춰요. 견줄 때는 한 가지만 다르게 해요.',
    },
    {
      id: 's12plant', name: '새싹 돌보기', icon: '🌱', color: '#e9ffe0', desc: '새싹에게 무엇이 필요할까?', svg: plantSVG,
      story: '싹이 난 강낭콩 화분이 세 개 있어요.<br>일주일 동안 다르게 돌보면 <b>어떤 모습</b>이 될까요?',
      tryQ: '돌보는 방법을 하나씩 눌러 일주일 뒤를 확인해요',
      cases: [{ k: 'good', n: '물 주고 햇빛', i: '☀️', res: '초록 잎이 튼튼하게 자랐어요' }, { k: 'dry', n: '물 안 주고 햇빛', i: '🏜️', res: '잎이 마르고 축 처졌어요' }, { k: 'dark', n: '물 주고 깜깜한 상자', i: '📦', res: '가늘고 길게, 누렇게 자랐어요' }],
      quiz: [
        { q: '가장 튼튼하게 자란 화분은 어떻게 돌본 것인가요?', opts: ['물 주고 햇빛', '물 안 주고 햇빛', '물 주고 깜깜한 상자'], ans: '물 주고 햇빛', hint: '초록 잎이 크게 자란 그림을 찾아봐요.', why: '식물이 튼튼하게 자라려면 물과 햇빛이 필요해요. 공기와 알맞은 온도도 필요해요.' },
        { q: '상자 속 새싹은 물을 줬는데도 왜 누렇게 됐을까요?', opts: ['햇빛을 못 받아서', '물 색깔이 달라서'], ans: '햇빛을 못 받아서', hint: '첫 번째 화분과 다른 점이 무엇이었나요?', why: '빛을 못 받으면 잎이 초록색이 되지 못하고, 빛을 찾듯이 가늘고 길게 자라요.' },
        { q: '집 화분의 잎이 축 처지고 흙이 바싹 말랐어요. 어떻게 할까요?', opts: ['물을 줘요', '상자를 덮어 둬요'], ans: '물을 줘요', hint: '흙이 말랐다는 건 무엇이 모자란 걸까요?', why: '흙이 마르면 물을 알맞게 줘요. 너무 많이 주면 뿌리가 썩을 수 있어요.' },
      ],
      concept: '식물이 잘 자라려면 물, 햇빛, 공기, 알맞은 온도가 필요해요.',
    },
    {
      id: 's12mix', name: '물속에 넣고 젓기', icon: '🥄', color: '#e4f0ff', desc: '저으면 어떻게 될까?', svg: mixSVG,
      story: '물이 담긴 컵에 설탕, 모래, 식용유를 따로 넣고 저어요.<br>넣은 것이 <b>눈에 안 보이게</b> 되는 것은 어느 것일까요?',
      tryQ: '하나씩 넣고 저은 뒤, 잠깐 기다려 봐요', preds: ['설탕', '모래', '식용유'],
      cases: [{ k: 'sugar', n: '설탕', i: '🍬', res: '알갱이가 안 보이고 물이 맑아요' }, { k: 'sand', n: '모래', i: '🏖️', res: '바닥에 가라앉아 보여요' }, { k: 'oil', n: '식용유', i: '🫗', res: '물 위에 떠서 따로 있어요' }],
      quiz: [
        { q: '저은 뒤 눈에 안 보이게 된 것은 무엇이었나요?', opts: ['설탕', '모래', '식용유'], ans: '설탕', hint: '아래 컵 그림에서 아무것도 안 보이는 것을 찾아봐요.', why: '설탕은 물에 녹아요.' },
        { q: '설탕은 정말 없어진 걸까요?', opts: ['아주 작게 나뉘어 물속에 있어요', '완전히 사라졌어요'], ans: '아주 작게 나뉘어 물속에 있어요', hint: '설탕물을 마시면 어떤 맛이 날까요?', why: '눈에 안 보일 만큼 작게 나뉘어 물속에 고루 퍼져 있어요. 그래서 단맛이 나고, 무게도 없어지지 않아요.' },
        { q: '물에 섞인 모래를 건져 내려면 무엇이 좋을까요?', opts: ['촘촘한 거름종이', '구멍이 커다란 바구니'], ans: '촘촘한 거름종이', hint: '모래 알갱이가 빠져나가지 못해야 해요.', why: '거름종이는 물은 지나가고 모래는 남게 해요.' },
      ],
      concept: '설탕은 물에 녹아 안 보이지만 없어진 게 아니에요. 모래는 가라앉고, 식용유는 물 위에 떠요.',
    },
    {
      id: 's12dry', name: '빨래 말리기', icon: '🧺', color: '#ffeef3', desc: '어떻게 널면 빨리 마를까?', svg: drySVG,
      story: '똑같이 젖은 수건이 있어요.<br><b>어떻게 널어야</b> 가장 빨리 마를까요?',
      tryQ: '하나씩 널어 보고, 같은 시간 뒤를 확인해요',
      cases: [{ k: 'open', n: '햇볕에 활짝', i: '☀️', res: '거의 다 말랐어요' }, { k: 'shade', n: '그늘에 활짝', i: '⛱️', res: '아직 조금 축축해요' }, { k: 'fold', n: '햇볕에 뭉쳐', i: '🌀', res: '속이 많이 젖어 있어요' }],
      quiz: [
        { q: '가장 많이 마른 수건은 어떻게 널었나요?', opts: ['햇볕에 활짝', '그늘에 활짝', '햇볕에 뭉쳐'], ans: '햇볕에 활짝', hint: '물방울이 없고 색이 밝아진 수건을 찾아봐요.', why: '햇볕이 있고 넓게 펼치면 물이 빨리 날아가요.' },
        { q: '마른 수건의 물은 어디로 갔을까요?', opts: ['눈에 안 보이게 공기 속으로 갔어요', '완전히 없어져 버렸어요'], ans: '눈에 안 보이게 공기 속으로 갔어요', hint: '물은 아주 작아지면 눈에 보이지 않기도 해요.', why: '물은 수증기가 되어 공기 속으로 가요. 이것을 증발이라고 해요.' },
        { q: '젖은 우산을 빨리 말리려면?', opts: ['활짝 펴 두어요', '꼭 접어 두어요'], ans: '활짝 펴 두어요', hint: '수건을 뭉쳤을 때는 어땠나요?', why: '넓게 펴면 공기와 닿는 곳이 많아져 빨리 말라요.' },
      ],
      concept: '젖은 것은 햇볕이 있고 넓게 펼칠수록 빨리 말라요. 물은 수증기가 되어 공기 속으로 가요.',
    },
    {
      id: 's12air', name: '컵 속의 비밀', icon: '🥛', color: '#e3f6ff', desc: '물속의 휴지는 젖을까?', svg: airSVG,
      story: '컵 바닥에 휴지를 꼭 끼우고, 컵을 뒤집어 물속에 넣어요.<br>어떻게 넣으면 휴지가 <b>안 젖을까요?</b>',
      tryQ: '세 가지 방법으로 넣어 봐요',
      cases: [{ k: 'straight', n: '똑바로 넣기', i: '⬇️', res: '휴지가 안 젖었어요' }, { k: 'tilt', n: '기울여 넣기', i: '↘️', res: '거품이 나오고 휴지가 젖었어요' }, { k: 'hole', n: '구멍 뚫린 컵', i: '🕳️', res: '구멍으로 거품이 나오고 휴지가 젖었어요' }],
      quiz: [
        { q: '휴지가 안 젖은 것은 어떻게 넣었을 때인가요?', opts: ['똑바로 넣기', '기울여 넣기', '구멍 뚫린 컵'], ans: '똑바로 넣기', hint: '휴지가 하얀 그대로인 그림을 찾아봐요.', why: '컵 속에 공기가 남아 있으면 물이 휴지까지 올라오지 못해요.' },
        { q: '뽀글뽀글 올라온 거품 속에는 무엇이 들어 있을까요?', opts: ['컵 속에 있던 공기', '아무것도 없어요'], ans: '컵 속에 있던 공기', hint: '빈 것처럼 보이는 컵에도 정말 아무것도 없었을까요?', why: '빈 컵에도 공기가 가득해요. 공기가 빠져나간 자리에 물이 들어와요.' },
        { q: '공기를 넣으면 빵빵해지는 것은?', opts: ['풍선', '돌멩이'], ans: '풍선', hint: '입으로 후 불어 본 것을 떠올려 봐요.', why: '공기는 눈에 안 보여도 자리를 차지해요. 그래서 풍선이 빵빵해져요.' },
      ],
      concept: '공기는 눈에 보이지 않지만 자리를 차지해요.',
    },
    {
      id: 's12spring', name: '쭉쭉 용수철', icon: '🪀', color: '#eee9ff', desc: '추를 매달면 용수철은?', svg: springSVG,
      story: '용수철에 똑같은 추를 매달아요.<br>추를 <b>더 많이</b> 매달면 용수철은 어떻게 될까요?',
      tryQ: '추의 수를 바꿔 가며 매달아 봐요', preds: ['더 길게 늘어나요', '그대로예요', '더 짧아져요'],
      cases: [{ k: 'one', n: '추 1개', i: '1️⃣', res: '조금 늘어났어요' }, { k: 'two', n: '추 2개', i: '2️⃣', res: '더 늘어났어요' }, { k: 'three', n: '추 3개', i: '3️⃣', res: '가장 많이 늘어났어요' }],
      quiz: [
        { q: '추를 하나씩 더 매달 때마다 용수철은?', opts: ['비슷한 길이만큼 더 늘어나요', '점점 짧아져요', '그대로예요'], ans: '비슷한 길이만큼 더 늘어나요', hint: '빨간 점선에서 용수철 끝까지를 견주어 봐요.', why: '똑같은 추를 더할 때마다 똑같은 만큼씩 더 늘어나요. (너무 무겁게 매달지 않을 때)' },
        { q: '모르는 물건을 매달았더니 추 2개 때만큼 늘어났어요. 이 물건은?', opts: ['추 2개만큼 무거워요', '추 1개보다 가벼워요'], ans: '추 2개만큼 무거워요', hint: '추 2개 그림의 길이와 같다는 뜻이에요.', why: '늘어난 길이를 보면 무게를 알 수 있어요. 용수철저울이 이렇게 무게를 재요.' },
        { q: '추를 모두 떼면 용수철은 어떻게 될까요?', opts: ['처음 길이로 돌아가요', '늘어난 채로 있어요'], ans: '처음 길이로 돌아가요', hint: '머리끈을 살짝 당겼다 놓으면 어떻게 되나요?', why: '용수철은 살짝 당겼다 놓으면 처음 모양으로 돌아가요. 이런 성질을 탄성이라고 해요.' },
      ],
      concept: '용수철은 매단 것이 무거울수록 길게 늘어나고, 떼면 처음 길이로 돌아가요.',
    },
  ];

  function run(a) {
    const my = G, body = my.body; let right = 0, pred = null;
    const alive = () => my.alive && G === my;
    const speak = t => { const x = t.replace(/<[^>]+>/g, ' '); say(x); setRepeat(() => say(x)); };
    const card = x => `<div class="snd-card">${a.svg(x.k)}<b>${x.i} ${x.n}</b><span>${x.res}</span></div>`;
    const preds = a.preds || a.cases.map(x => x.n);
    const s1 = () => {
      setProg(0, a.quiz.length + 2);
      body.innerHTML = `<div class="th-wrap s12-w"><div class="s12-stage">${a.svg(null)}</div><div class="th-story">${a.story}</div>
        <div class="th-opts">${preds.concat('잘 모르겠어요').map(p => `<button class="th-opt" data-v="${p}"><span>${p}</span></button>`).join('')}</div>
        <div class="th-note">먼저 내 생각을 골라요. 틀려도 괜찮아요!</div></div>`;
      speak(a.story);
      $$('.th-opt', body).forEach(b => b.onclick = () => { if (pred) return; pred = b.dataset.v; SFX.pop(); b.classList.add('sel'); setTimeout(() => alive() && s2(), 500); });
    };
    const s2 = () => {
      setProg(1, a.quiz.length + 2);
      const w = h(`<div class="th-wrap s12-w"><div class="qprompt">${a.tryQ}</div><div class="th-note">내 예상: ${pred}</div><div class="s12-stage">${a.svg(null)}</div>
        <div class="snd-btns">${a.cases.map(x => `<button class="bigbtn alt" data-k="${x.k}" style="font-size:22px">${x.i} ${x.n}</button>`).join('')}</div>
        <div class="s12-cards"><div class="snd-empty">버튼을 누르면 결과가 여기에 쌓여요</div></div>
        <div class="row"><button class="bigbtn" disabled style="font-size:24px">결과 견주기 ▶</button></div></div>`);
      const done = new Set(), stage = $('.s12-stage', w), res = $('.s12-cards', w), nb = $('.row button', w);
      $$('.snd-btns button', w).forEach(b => b.onclick = () => {
        const x = a.cases.find(c => c.k === b.dataset.k);
        stage.innerHTML = a.svg(x.k); SFX.tap(); vibrate(15); speak(`${x.n}. ${x.res}`);
        if (!done.has(x.k)) { done.add(x.k); const e = $('.snd-empty', res); e && e.remove(); res.appendChild(h(card(x))); }
        if (done.size === a.cases.length) nb.disabled = false;
      });
      nb.onclick = () => { if (nb.disabled) return; SFX.pop(); q(0); };
      body.innerHTML = ''; body.appendChild(w);
      speak(a.tryQ);
    };
    const q = i => {
      if (!alive()) return;
      if (i >= a.quiz.length) {
        const n = a.quiz.length;
        finishGame(right, n, { stars: right === n ? 3 : right >= n - 1 ? 2 : 1, title: `${a.icon} ${a.name} 끝!`, msg: '먼저 생각하고, 해 보고, 견주어 봤어요!' });
        return;
      }
      setProg(i + 2, a.quiz.length + 2);
      const Q = a.quiz[i];
      const w = h(`<div class="th-wrap s12-w"><div class="qprompt">${Q.q}</div>
        <div class="th-opts">${shuffle(Q.opts).map(o => `<button class="th-opt" data-v="${o}"><span>${o}</span></button>`).join('')}</div>
        <div class="mhint-area"></div><div class="row"></div><div class="s12-cards">${a.cases.map(card).join('')}</div></div>`);
      let first = true, solved = false;
      $$('.th-opt', w).forEach(b => b.onclick = () => {
        if (solved) return;
        if (b.dataset.v === Q.ans) {
          solved = true; if (first) right++; b.classList.add('sel'); SFX.ok();
          $('.mhint-area', w).innerHTML = `<div class="mhint">🔬 ${Q.why}</div>`; speak(Q.why);
          const nx = h(`<button class="bigbtn" style="font-size:24px">다음으로 ▶</button>`); nx.onclick = () => { nx.disabled = true; SFX.pop(); q(i + 1); }; $('.row', w).appendChild(nx);
          nx.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } else {
          first = false; SFX.tap(); $('.mhint-area', w).innerHTML = `<div class="mhint">💡 ${Q.hint}</div>`; speak(Q.hint);
        }
      });
      body.innerHTML = ''; body.appendChild(w); body.scrollTop = 0;
      speak(Q.q);
    };
    s1();
  }

  window.SCI12_CONCEPT = {};
  window.SCI12_IDS = LIST.map(a => a.id);
  // 궁금방(sci-wonder.js)이 처음·끝 화면에 같은 그림을 씀
  window.SCI12_ART = Object.fromEntries(LIST.map(a => [a.id, k => a.svg(k)]));
  window.SCI12_CASES = Object.fromEntries(LIST.map(a => [a.id, a.cases.map(c => ({ k: c.k, n: c.n }))]));
  LIST.forEach(a => {
    window.SCI12_CONCEPT[a.id] = a.concept;
    regGame({ id: a.id, isl: 'sci', name: a.name, icon: a.icon, color: a.color, desc: a.desc, need: 4, start() { run(a); } });
  });
})();
