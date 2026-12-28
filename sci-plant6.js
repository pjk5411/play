/* =========================================================
   과학 탑 6학년 1학기 「식물의 구조와 기능」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 6-1 지도서(2022 개정) 3단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6131 식물 세포 (2~3) · s6132 뿌리 (4) · s6133 줄기 (5) · s6134 잎과 양분 (6~7) · s6135 증산 · s6136 꽃 · s6137 함께 일하기
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, liquid, glass } = window.SKIT;

  const leaf = (x, y, rot, s = 1, col = '#40c057') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})" ${RJ}><path d="M0 0 C14 -34 56 -44 96 -10 C104 -4 110 0 116 2 C108 6 102 10 94 16 C58 44 14 32 0 0Z" fill="${col}" stroke="#2b8a3e" stroke-width="4"/><path d="M4 0 Q52 -4 104 2 M34 -2 l16 -18 M34 0 l16 18 M64 -1 l16 -16 M64 1 l15 16" fill="none" stroke="#d3f9d8" stroke-width="3"/></g>`;
  const roots = (x, y, col = '#c9a66b') => `<g fill="none" stroke="${col}" ${RJ}><path d="M${x} ${y} q4 44 -2 86" stroke-width="9"/><path d="M${x} ${y + 14} q-30 14 -40 56 M${x} ${y + 12} q32 16 40 60 M${x - 2} ${y + 40} q-22 14 -24 44 M${x} ${y + 44} q22 12 26 42" stroke-width="5"/><path d="${[[-34, 60], [-24, 72], [36, 62], [28, 74], [-4, 68], [6, 56]].map(([a, b]) => `M${x + a} ${y + b} l-12 6 M${x + a} ${y + b} l12 8`).join(' ')}" stroke-width="2"/></g>`;
  const plant = (x, y, s = 1, withRoot = true, withLeaf = true, rc = '#fff4e6') => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M0 0 C-4 -50 6 -100 0 -160" fill="none" stroke="#2f9e44" stroke-width="10"/>${withLeaf ? leaf(0, -60, -18, .8) + leaf(0, -92, -162, .8) + leaf(0, -130, -34, .7) + leaf(0, -154, -146, .65) : ''}${withRoot ? roots(0, -2, rc) : ''}</g>`;

  /* ---------- s6131 식물 세포 ---------- */
  const cells = (stain, p = 1) => { const out = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x = 130 + c * 140 + (r % 2 ? 66 : 0), y = 130 + r * 62; if (x > 620) continue; out.push(`<path d="M${x} ${y + 8} q4 -8 14 -8 h104 q12 2 14 10 l-2 40 q-4 10 -14 10 h-102 q-12 -2 -14 -12Z" fill="${stain ? '#fcc2d7' : '#f1f8e9'}" stroke="#5c940d" stroke-width="7" ${RJ}/><path d="M${x + 8} ${y + 10} q2 -4 8 -4 h100 q8 2 8 6 l-2 36 q-2 6 -8 6 h-98 q-8 0 -8 -8Z" fill="none" stroke="#a9c96b" stroke-width="2.5"/>${stain ? `<ellipse cx="${f(x + 40 + rnd(r * 4 + c, 50))}" cy="${f(y + 24 + rnd(r + c * 7, 14))}" rx="14" ry="11" fill="#a61e4d"/>` : ''}`); } return out.join(''); };
  function scope(k, p) {
    const end = p >= .85;
    let body, title, res;
    if (k === 'eye') { title = '양파 껍질을 눈으로 보면'; res = '얇은 막만 보여요'; body = `${desk(420)}<g ${RJ}><path d="M250 420 C170 410 150 300 230 250 q20 -60 40 -10 q90 30 70 120 q-12 56 -90 60Z" fill="#f3d9b1" stroke="#a9713c" stroke-width="7"/><path d="M262 245 q-10 80 -4 170 M262 245 q50 70 40 166" fill="none" stroke="#c99a5b" stroke-width="4"/><path transform="translate(${f(lerp(300, 500, ease(seg(p, .1, .6))))} ${f(lerp(300, 280, seg(p, .1, .6)))})" d="M0 0 q60 -20 120 6 q-10 50 -20 70 q-60 14 -100 -10Z" fill="#fff9db" fill-opacity=".85" stroke="#a9a06b" stroke-width="4"/></g>`; }
    else { const stain = k === 'stain'; title = stain ? '염색액을 넣고 현미경으로' : '현미경으로 (염색 전)'; res = stain ? '각 칸마다 둥근 핵이 보여요' : '벽돌처럼 쌓인 칸이 보여요'; const r = lerp(30, 172, ease(seg(p, .1, .7))); body = `<defs><clipPath id="c6131${k}"><circle cx="400" cy="280" r="${f(r)}"/></clipPath></defs><circle cx="400" cy="280" r="${f(r + 10)}" fill="#343a40"/><g clip-path="url(#c6131${k})"><path d="M0 0 H800 V500 H0Z" fill="#fff"/>${cells(stain)}</g>`; }
    return svg(`${bg()}${body}${chip(400, 56, title, 34)}${end ? good(res, 32, 400, k === 'eye' ? 116 : 488) : ''}`, title);
  }
  const prep = () => list('표본 만드는 순서', ['① 얇은 막을 받침 유리에', '② 물 → 덮개 유리 비스듬히', '③ 염색액 넣고 반대쪽 닦기']);
  room({
    id: 's6131',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(420)}<g ${RJ}><path d="M300 420 C180 410 180 270 300 240 q30 -90 60 -100 q-10 60 20 100 q130 30 110 130 q-20 56 -110 50Z" fill="#f3d9b1" stroke="#a9713c" stroke-width="8"/><path d="M330 240 q-40 90 -10 176 M360 240 q60 80 46 176" fill="none" stroke="#c99a5b" stroke-width="5"/></g>${chip(400, 80, '양파는 무엇으로 이루어졌을까?', 36)}`, '양파 한 개'),
    hook: ['양파를 까면 얇은 막이 나와요. 이 막을 <em>아주 크게</em> 보면 무엇이 보일까요?', '현미경으로 들여다봐요.'],
    first: { q: '식물의 몸은 <em>무엇</em>으로 이루어졌을까?', opts: ['통째로 한 덩어리', '아주 작은 칸(세포)들', '물만'] },
    trials: {
      head: '양파 막을 <em>점점 자세히</em> 봐요.', cols: 'c3',
      cases: [
        { k: 'eye', btn: '👀 눈으로', q: '눈으로 보면 <em>칸</em>이 보일까?', picks: ['잘 안 보여요', '또렷이 보여요'], whys: ['너무 작을 것 같아서', '무늬가 있어서'], go: '✂️ 벗기기', ms: 4500, play: p => scope('eye', p), name: '눈', what: '얇은 막', note: '세포는 너무 작아요' },
        { k: 'raw', btn: '🔬 현미경', q: '현미경으로 보면 어떤 <em>모양</em>일까?', picks: ['벽돌을 쌓은 듯한 칸', '동그란 구슬 하나'], whys: ['식물은 튼튼해야 해서', '양파가 둥글어서'], go: '🔬 보기', ms: 5000, play: p => scope('raw', p), name: '현미경', what: '벽돌처럼 쌓인 칸', note: '칸 하나가 세포' },
        { k: 'stain', btn: '🩸 염색', q: '<em>아세트산 카민</em>으로 염색하면?', picks: ['칸 속 둥근 것이 붉게 보여요', '칸이 사라져요'], whys: ['속에 무언가 있을 것 같아서', '약이 녹일 것 같아서'], go: '💧 염색', ms: 5000, play: p => scope('stain', p), name: '염색', what: '핵이 붉게', note: '세포 속 핵' },
      ],
      after: '식물은 세포로 이루어져 있어요. 세포에는 핵이 있고, 세포막과 그 바깥의 세포벽이 있어요. 양파 표피 세포는 벽돌을 쌓은 것처럼 보여요.',
    },
    concept: {
      cards: ['식물의 몸은 <em>세포</em>로 이루어져요.', '세포 속에 <em>핵</em>이 있어요.', '<em>세포막</em> 바깥을 <em>세포벽</em>이 감싸요.', '현미경은 <em>낮은 배율</em>부터 관찰해요.'],
      art: [() => scope('raw', 1), () => scope('stain', 1), () => scope('raw', 1), () => prep()],
    },
    myth: { say: ['“세포는', '눈으로 다 볼 수 있어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '눈으로 봤을 때를 떠올려요.', why: '맞아요! 대부분의 세포는 <em>현미경</em>이 있어야 보여요.' },
    prac: [
      { q: '식물을 이루는 <em>작은 칸</em>의 이름은?', opts: ['세포', '씨', '잎맥'], hint: '현미경에서 본 칸이에요.', why: '맞아요!' },
      { q: '아세트산 카민 용액이 <em>잘 보이게</em> 해 준 것은?', opts: ['핵', '뿌리', '꽃가루'], hint: '붉게 물든 둥근 것은?', why: '맞아요! <em>핵</em>이에요.', art: s => scope('stain', s ? 1 : 0) },
      { q: '덮개 유리를 <em>비스듬히</em> 덮는 까닭은?', opts: ['공기 방울이 생기지 않게', '유리를 깨뜨리려고', '물을 말리려고'], hint: '한 번에 덮으면 무엇이 갇힐까요?', why: '맞아요!', art: () => prep() },
    ],
    names: ['세포', '핵', '덮개 유리'],
    explain: { q: '양파 세포를 <em>어떤 모양</em>으로 봤는지, 그 속에 무엇이 있었는지 말해 봐요.', wonders: ['사람도 세포로 되어 있을까?', '세포는 얼마나 작을까?', '현미경은 누가 만들었을까?'] },
    done: '식물 세포를 만났어요!',
    talk: ['돋보기로 양파 막과 잎을 함께 살펴볼까?', '“벽돌 모양이면 뭐가 좋을까?”'],
    limits: ['세포의 모양은 식물과 부위마다 달라요.', '현미경 표본과 약품은 선생님과 함께 다뤄요.'],
  });

  /* ---------- s6132 뿌리 ---------- */
  function rootExp(k, p) {
    const d = seg(p, .15, .8), end = p >= .85, withRoot = k === 'with', level = 200 - (withRoot ? d * 90 : d * 14), day = Math.round(d * 4);
    return svg(`${bg()}${desk(440)}${liquid(400, 438, 120, level * .9, '#a5d8ff')}<g ${RJ}><path d="M400 ${f(260)} C396 220 406 170 400 120" fill="none" stroke="#2f9e44" stroke-width="10"/>${leaf(400, 214, -18, .8)}${leaf(400, 182, -162, .8)}${leaf(400, 144, -34, .7)}${withRoot ? roots(400, 262) : '<path d="M400 258 v80" stroke="#2f9e44" stroke-width="10"/>'}</g>${glass(400, 440, 120, 230)}<path d="M366 214 h68 v16 h-68Z" fill="#f8f9fa" stroke="#868e96" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => `<path d="M460 ${424 - i * 22} h-${i % 2 ? 14 : 26}" stroke="#495057" stroke-width="3"/>`).join('')}<path d="M466 ${f(438 - 180)} h60" stroke="#868e96" stroke-width="4" stroke-dasharray="8 6"/>${chip(596, 262, '처음 높이', 28)}${chip(180, 250, `${p > 0 ? day : 0}일`, 48, '#1864ab')}${chip(400, 56, withRoot ? '뿌리가 있는 고추 모종' : '뿌리를 자른 고추 모종', 34)}${end ? good(withRoot ? '물이 많이 줄었어요' : '물이 거의 줄지 않았어요', 32, 400, 484) : ''}`, withRoot ? '뿌리가 있는 모종의 물 높이 변화' : '뿌리를 자른 모종의 물 높이 변화');
  }
  const rootJobs = () => svg(`${bg('#fff9db')}<path d="M0 250 H800 V500 H0Z" fill="#c9a27e"/>${plant(150, 260, 1)}${arrow(70, 340, 126, 310, '#1c7ed6', 9)}${chip(150, 448, '흡수', 40, '#1864ab')}${plant(400, 260, 1)}<path d="M330 110 q30 -10 60 0 M318 140 q34 -10 66 0" fill="none" stroke="#74c0fc" stroke-width="8"/>${chip(400, 448, '지지', 40, '#1864ab')}<g ${RJ}><path d="M650 250 C640 190 656 160 650 140" fill="none" stroke="#2f9e44" stroke-width="9"/>${leaf(650, 190, -30, .7)}${leaf(650, 170, -150, .7)}<path d="M612 262 q38 -16 76 0 q-10 80 -38 130 q-30 -50 -38 -130Z" fill="#ff922b" stroke="#d9480f" stroke-width="6"/></g>${chip(650, 448, '저장', 40, '#1864ab')}${chip(400, 52, '뿌리가 하는 일', 36)}`, '흡수, 지지, 저장하는 뿌리');
  room({
    id: 's6132',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 320 H800 V500 H0Z" fill="#c9a27e"/>${plant(400, 330, 1.2, false)}${chip(150, 420, '땅속에는?', 38)}${chip(400, 60, '흙 속에 숨은 것은 무슨 일을 할까?', 34)}`, '흙 위에 보이는 식물'),
    hook: ['화분의 흙은 마르는데 식물은 싱싱해요. 물은 <em>어디로</em> 갔을까요?', '뿌리가 있는 모종과 없는 모종을 견줘요.'],
    first: { q: '<em>뿌리</em>는 무슨 일을 할까?', opts: ['꽃을 피워요', '물을 빨아들여요', '햇빛을 받아요'] },
    trials: {
      head: '물의 양, 모종 크기, 잎 수는 같게. <em>뿌리</em>만 다르게!',
      cases: [
        { k: 'with', btn: '🌱 뿌리 있음', q: '<em>뿌리가 있는</em> 모종의 물은 며칠 뒤?', picks: ['많이 줄어요', '그대로예요'], whys: ['뿌리가 빨아들일 것 같아서', '뚜껑을 막아서'], go: '📅 4일 지켜보기', ms: 6000, play: p => rootExp('with', p), name: '뿌리 있음', what: '많이 줄어듦', note: '뿌리가 물을 흡수' },
        { k: 'cut', btn: '✂️ 뿌리 자름', q: '<em>뿌리를 자른</em> 모종의 물은?', picks: ['거의 줄지 않아요', '더 많이 줄어요'], whys: ['빨아들일 뿌리가 없어서', '잘린 곳으로 샐 것 같아서'], go: '📅 4일 지켜보기', ms: 6000, play: p => rootExp('cut', p), name: '뿌리 없음', what: '거의 그대로', note: '흡수가 잘 안 돼요' },
      ],
      after: '뿌리는 흙 속의 물을 흡수해요. 뿌리에 난 가는 뿌리털 덕분에 물을 잘 빨아들여요. 뿌리는 식물을 지지하고, 당근처럼 양분을 저장하기도 해요.',
    },
    concept: {
      cards: ['<em>흡수</em>: 뿌리는 물을 빨아들여요.', '<em>뿌리털</em>: 흙과 닿는 곳을 넓혀요.', '<em>지지</em>: 식물이 쓰러지지 않게 해요.', '<em>저장</em>: 당근·고구마에 양분을 모아요.'],
      art: [() => rootExp('with', 1), () => svg(`${bg('#c9a27e')}<g transform="translate(400 90) scale(3.4)">${roots(0, 0, '#fff4e6')}</g>${chip(400, 460, '가는 털이 뿌리털', 34)}`, '뿌리털'), () => rootJobs(), () => rootJobs()],
    },
    myth: { say: ['“뿌리는 식물을', '붙잡아 주는 일만 해.”'], q: '친구의 말은 맞을까요?', right: false, hint: '물의 높이는 어땠나요?', why: '맞아요! 뿌리는 <em>물을 흡수</em>하고 양분을 저장하기도 해요.' },
    prac: [
      { q: '이 실험에서 <em>다르게</em> 한 것은?', opts: ['뿌리가 있고 없음', '물의 양', '잎의 수'], hint: '알고 싶은 것 하나만 바꿔요.', why: '맞아요!' },
      { q: '실험으로 알 수 있는 <em>뿌리의 일</em>은?', opts: ['물을 흡수해요', '양분을 만들어요', '씨를 만들어요'], hint: '무엇이 줄었나요?', why: '맞아요!', art: s => rootExp('with', s ? 1 : 0) },
      { q: '<em>당근</em>을 먹을 때 먹는 부분이 하는 일은?', opts: ['양분 저장', '꽃가루받이', '빛 받기'], hint: '두툼한 뿌리예요.', why: '맞아요!', art: () => rootJobs() },
    ],
    names: ['다르게 한 것', '뿌리의 일', '당근'],
    explain: { q: '<em>뿌리가 하는 일</em>을 실험 결과를 들어 말해 봐요.', wonders: ['물에서 자라는 식물의 뿌리는?', '뿌리는 얼마나 길어질까?', '거름은 어떻게 흡수될까?'] },
    done: '뿌리가 하는 일을 알았어요!',
    talk: ['파 뿌리를 물컵에 꽂고 며칠 지켜볼까?', '“뿌리가 없으면 나무는 어떻게 될까?”'],
    limits: ['물은 잎을 통해서도 빠져나가요. 입구를 솜으로 막아 물이 저절로 날아가지 않게 해요.'],
  });

  /* ---------- s6133 줄기 ---------- */
  const lily = (x, y, h, up) => `<g ${RJ}><path d="M${x - 16} ${y} h32 v-${h} h-32Z" fill="#8ce99a" stroke="#2b8a3e" stroke-width="5"/>${up > 0 ? [-8, 0, 8].map(d => `<path d="M${x + d} ${y} v-${f((h - 6) * up)}" stroke="#e03131" stroke-width="4"/>`).join('') : ''}${[[-1, 130], [1, 180]].map(([d, hh]) => `<path d="M${x + d * 14} ${y - hh} q${d * 60} -16 ${d * 86} -62 q${-d * 56} 4 ${-d * 86} 40Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="4"/>`).join('')}${[-66, 66, -34, 34, 0].map(a => `<path transform="rotate(${a} ${x} ${y - h + 8})" d="M${x} ${y - h + 8} C${x - 26} ${y - h - 24} ${x - 22} ${y - h - 70} ${x} ${y - h - 96} C${x + 22} ${y - h - 70} ${x + 26} ${y - h - 24} ${x} ${y - h + 8}Z" fill="${up > .95 ? '#ffc9c9' : '#fff'}" stroke="#868e96" stroke-width="4"/>`).join('')}${[-22, 0, 22].map(a => `<g transform="rotate(${a} ${x} ${y - h})"><path d="M${x} ${y - h} v-52" stroke="#82c91e" stroke-width="4"/><ellipse cx="${x}" cy="${y - h - 56}" rx="5" ry="9" fill="#d9480f"/></g>`).join('')}</g>`;
  function stem(k, p) {
    const d = ease(seg(p, .15, .8)), end = p >= .85;
    let body, title, res;
    if (k === 'dye') { title = '붉은 색소 물에 꽂은 백합'; res = '색소 물이 줄기를 타고 올라가요'; body = `${desk(440)}${liquid(400, 438, 150, 90, '#ff6b6b')}${lily(400, 420, 250, d)}${glass(400, 440, 150, 150)}${chip(170, 250, `${p > 0 ? Math.round(d * 5) : 0}시간`, 46, '#1864ab')}`; }
    else if (k === 'cross') { title = '줄기를 가로로 자르면'; res = '여러 개의 붉은 점이 보여요'; body = `<g ${RJ}><circle cx="400" cy="270" r="160" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="12"/>${p > .25 ? Array.from({ length: 17 }, (_, i) => { const a = i * 2.4, r = 24 + (i % 6) * 21; return `<circle cx="${f(400 + Math.cos(a) * r)}" cy="${f(270 + Math.sin(a) * r)}" r="${f(13 * d)}" fill="#e03131" stroke="#a51111" stroke-width="3"/>`; }).join('') : ''}</g>${p > 0 && p < .25 ? '<path d="M180 120 L620 420" stroke="#495057" stroke-width="10"/>' : ''}`; }
    else { title = '줄기를 세로로 자르면'; res = '아래에서 위로 이어진 붉은 선'; body = `<g ${RJ}><path d="M300 90 h200 v360 h-200Z" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="12"/>${p > .2 ? [330, 366, 404, 440, 472].map(x => `<path d="M${x} 444 v-${f(348 * d)}" stroke="#e03131" stroke-width="10"/>`).join('') : ''}</g>`; }
    return svg(`${bg()}${body}${chip(400, 50, title, 34)}${end ? good(res, 30, k === 'long' ? 400 : 400, 486) : ''}`, title);
  }
  const pipe = () => svg(`${bg('#fff9db')}<g ${RJ}><path d="M120 420 V180 q0 -30 30 -30 h120" fill="none" stroke="#868e96" stroke-width="54"/><path d="M120 420 V180 q0 -30 30 -30 h120" fill="none" stroke="#74c0fc" stroke-width="22"/></g>${plant(560, 380, 1.4, true, true, '#a9713c')}<path d="M560 376 v-200" stroke="#1c7ed6" stroke-width="7" stroke-dasharray="14 12"/>${chip(190, 470, '수도관', 34)}${chip(560, 488, '줄기', 34)}${chip(400, 56, '물이 지나가는 길', 36)}`, '수도관과 줄기');
  room({
    id: 's6133',
    hookArt: () => svg(`${bg('#fdf3e3')}${desk(440)}${lily(280, 438, 230, 0)}${lily(520, 438, 230, 1)}${chip(400, 60, '흰 백합이 붉어졌다고?', 38)}`, '흰 백합과 붉게 물든 백합'),
    hook: ['흰 꽃을 색깔 물에 꽂았더니 꽃잎까지 <em>물들었어요</em>. 물은 어디로 지나갔을까요?', '줄기를 잘라 확인해요.'],
    first: { q: '뿌리가 빨아들인 물은 <em>어떻게</em> 잎까지 갈까?', opts: ['공기로 날아서', '줄기 속 통로를 따라', '줄기 겉을 타고'] },
    trials: {
      head: '백합을 <em>붉은 색소 물</em>에 4~5시간 꽂아 둬요.', cols: 'c3',
      cases: [
        { k: 'dye', btn: '🌷 꽂기', q: '몇 시간 뒤 <em>꽃</em>은?', picks: ['붉게 물들어요', '그대로 하얘요'], whys: ['물이 위까지 올라가서', '꽃은 멀어서'], go: '⏱️ 기다리기', ms: 6000, play: p => stem('dye', p), name: '백합', what: '위까지 물듦', note: '물이 올라갔어요' },
        { k: 'cross', btn: '⭕ 가로 자르기', q: '줄기를 <em>가로</em>로 자르면 붉은색은?', picks: ['여러 점으로 보여요', '전체가 고루 붉어요'], whys: ['통로가 따로 있을 것 같아서', '물에 담갔으니까'], go: '🔪 자르기', ms: 4500, play: p => stem('cross', p), name: '가로 단면', what: '붉은 점', note: '통로의 자른 면' },
        { k: 'long', btn: '📏 세로 자르기', q: '줄기를 <em>세로</em>로 자르면?', picks: ['긴 선으로 이어져요', '점점이 끊겨요'], whys: ['아래에서 위로 이어진 길이라서', '점이 보였으니까'], go: '🔪 자르기', ms: 5000, play: p => stem('long', p), name: '세로 단면', what: '붉은 선', note: '위아래로 이어져요' },
      ],
      after: '줄기 속에는 물이 이동하는 통로가 있어요. 뿌리에서 흡수한 물은 이 통로를 따라 줄기를 지나 잎과 꽃으로 가요.',
    },
    concept: {
      cards: ['줄기 속에 <em>물이 지나는 통로</em>가 있어요.', '가로 단면은 <em>점</em>, 세로 단면은 <em>선</em>', '물은 <em>뿌리 → 줄기 → 잎</em>으로 가요.', '줄기는 <em>수도관</em>과 비슷해요.'],
      art: [() => stem('dye', 1), () => stem('cross', 1), () => stem('long', 1), () => pipe()],
    },
    myth: { say: ['“줄기 속은 텅 비어서', '물이 아무 데로나 가.”'], q: '친구의 말은 맞을까요?', right: false, hint: '단면에서 붉은색은 어떻게 보였나요?', why: '맞아요! <em>정해진 통로</em>를 따라가요.' },
    prac: [
      { q: '줄기의 <em>붉게 물든 부분</em>은 무엇일까?', opts: ['물이 이동한 통로', '줄기가 다친 곳', '양분이 썩은 곳'], hint: '색소 물이 지나갔어요.', why: '맞아요!', art: s => stem('long', s ? 1 : 0) },
      { q: '줄기와 <em>비슷한 일</em>을 하는 것은?', opts: ['수도관', '거울', '우산'], hint: '물을 나르는 것은?', why: '맞아요!', art: () => pipe() },
      { q: '물이 이동하는 <em>순서</em>로 옳은 것은?', opts: ['뿌리 → 줄기 → 잎', '잎 → 줄기 → 뿌리', '꽃 → 뿌리 → 잎'], hint: '어디에서 처음 빨아들이나요?', why: '맞아요!' },
    ],
    names: ['붉은 부분', '비슷한 것', '물의 순서'],
    explain: { q: '흰 꽃이 <em>물든 까닭</em>을 줄기 속 통로를 넣어 말해 봐요.', wonders: ['반씩 다른 색 꽃을 만들 수 있을까?', '셀러리로도 될까?', '큰 나무는 꼭대기까지 어떻게?'] },
    done: '줄기가 하는 일을 알았어요!',
    talk: ['셀러리를 색깔 물에 꽂고 함께 잘라 볼까?', '“잎까지 색이 갔을까?”'],
    limits: ['백합 줄기의 통로는 흩어져 있어요. 식물마다 배열이 달라요.', '칼은 어른이 사용해요.'],
  });

  /* ---------- s6134 잎과 양분 ---------- */
  const bigLeaf = (x, y, s, col, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${RJ}><path d="M0 110 C-90 90 -124 0 -84 -60 C-52 -104 -14 -110 0 -130 C14 -110 52 -104 84 -60 C124 0 90 90 0 110Z" fill="${col}" stroke="#2b8a3e" stroke-width="6"/><path d="M0 150 V-100 M0 60 L-60 14 M0 60 L60 14 M0 10 L-56 -38 M0 10 L56 -38" fill="none" stroke="#2b8a3e" stroke-width="5" opacity=".6"/>${extra}</g>`;
  const FOIL = '<path d="M-92 -52 C-56 -106 -14 -112 0 -130 C14 -110 52 -104 84 -60 C96 -40 104 -20 104 0 H-106 C-108 -20 -102 -36 -92 -52Z" fill="#ced4da" stroke="#868e96" stroke-width="5"/><path d="M-70 -48 l26 22 M-20 -80 l18 40 M30 -60 l30 26" stroke="#fff" stroke-width="5"/>';
  function starch(k, p) {
    const lit = k === 'light', end = p >= .85;
    const s1 = p < .3, s2 = p >= .3 && p < .6, s3 = p >= .6;
    let body, stage;
    if (s1) { stage = lit ? '1~2일 동안 빛 받기' : '1~2일 동안 포일로 감싸기'; body = `${lit ? '<circle cx="180" cy="180" r="46" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>' : ''}${bigLeaf(400, 290, 1.1, '#40c057', lit ? '' : '<g transform="translate(0 0)">' + FOIL + FOIL.replace('<path d="M-92', '<path transform="scale(1 -1)" d="M-92') + '</g>')}`; }
    else if (s2) { stage = '에탄올에 넣고 뜨거운 물로 중탕'; body = `${liquid(400, 440, 300, 110, '#ffc9c9')}${liquid(400, 420, 130, 150, '#d8f5a2')}${glass(400, 420, 130, 220)}${bigLeaf(400, 340, .55, '#c0eb75')}${glass(400, 440, 300, 140)}`; }
    else { stage = '아이오딘–아이오딘화 칼륨 용액'; const t = seg(p, .65, .82); body = `<ellipse cx="400" cy="340" rx="220" ry="90" fill="#fff" stroke="#adb5bd" stroke-width="8"/>${bigLeaf(400, 300, .9, t > .5 ? (lit ? '#364fc7' : '#e8a33d') : '#f1f3d5')}`; }
    return svg(`${bg()}${body}${chip(400, 54, stage, 32)}${chip(400, 108, lit ? '빛을 받은 잎' : '빛을 가린 잎', 30, '#1864ab')}${end ? good(lit ? '청람색으로 변해요 → 녹말 있음' : '청람색이 안 돼요 → 녹말 없음', 30, 400, 482) : ''}`, (lit ? '빛을 받은 잎' : '빛을 가린 잎') + '의 녹말 확인');
  }
  const leafParts = () => svg(`${bg('#fff9db')}${bigLeaf(360, 250, 1.3, '#51cf66')}<path d="M520 200 L430 210 M520 430 L372 420 M520 300 L388 300" stroke="#495057" stroke-width="4"/>${chip(590, 202, '잎몸', 36)}${chip(590, 312, '잎맥', 36)}${chip(600, 442, '잎자루', 36)}`, '잎몸, 잎맥, 잎자루');
  room({
    id: 's6134',
    hookArt: () => svg(`${bg('#e7f5ff')}<circle cx="140" cy="140" r="50" fill="#ffd43b" stroke="#f08c00" stroke-width="6"/>${plant(400, 400, 1.6, false)}<path d="M0 400 H800 V500 H0Z" fill="#c9a27e"/>${chip(400, 58, '밥을 먹지 않는 식물은 어떻게 자랄까?', 32)}`, '햇빛을 받는 식물'),
    hook: ['식물은 우리처럼 밥을 먹지 않는데도 <em>쑥쑥 자라요</em>. 양분은 어디에서 올까요?', '빛을 받은 잎과 가린 잎을 견줘요.'],
    first: { q: '식물은 <em>양분</em>을 어떻게 얻을까?', opts: ['흙에서 밥을 빨아먹어요', '잎에서 빛을 이용해 만들어요', '꽃에서 만들어요'] },
    trials: {
      head: '한 잎은 그대로, 한 잎은 <em>알루미늄 포일</em>로 감싸요.',
      cases: [
        { k: 'light', btn: '☀️ 빛 받은 잎', q: '빛을 받은 잎에 <em>아이오딘 용액</em>을 떨어뜨리면?', picks: ['청람색으로 변해요', '색이 안 변해요'], whys: ['양분(녹말)이 있을 것 같아서', '잎은 초록색이라서'], go: '🧪 확인하기', ms: 7500, play: p => starch('light', p), name: '빛 받음', what: '청람색', note: '녹말이 있어요' },
        { k: 'dark', btn: '🌑 가린 잎', q: '포일로 <em>빛을 가린</em> 잎은?', picks: ['청람색이 안 돼요', '똑같이 청람색이 돼요'], whys: ['빛이 없으면 못 만들 것 같아서', '같은 식물이라서'], go: '🧪 확인하기', ms: 7500, play: p => starch('dark', p), name: '빛 가림', what: '청람색 아님', note: '녹말이 없어요' },
      ],
      after: '잎은 빛을 이용해 양분(녹말)을 만들어요. 이것을 광합성이라고 해요. 아이오딘–아이오딘화 칼륨 용액은 녹말을 만나면 청람색으로 변해요.',
    },
    concept: {
      cards: ['잎은 <em>잎몸, 잎맥, 잎자루</em>로 이루어져요.', '잎은 <em>빛</em>을 이용해 양분을 만들어요.', '양분(녹말)은 <em>아이오딘 용액</em>으로 확인해요.', '에탄올은 잎의 <em>초록색</em>을 빼 줘요.'],
      art: [() => leafParts(), () => starch('light', 1), () => starch('light', 1), () => list('실험 순서', ['① 한 잎을 포일로 1~2일', '② 에탄올(뜨거운 물 중탕)', '③ 헹군 뒤 아이오딘 용액'])],
    },
    myth: { say: ['“식물은 필요한 양분을', '모두 흙에서 가져와.”'], q: '친구의 말은 맞을까요?', right: false, hint: '빛을 가린 잎은 어땠나요?', why: '맞아요! 녹말 같은 양분은 <em>잎</em>에서 빛을 이용해 만들어요.' },
    prac: [
      { q: '<em>녹말</em>을 확인하는 용액은?', opts: ['아이오딘–아이오딘화 칼륨 용액', '아세트산 카민 용액', '페놀프탈레인 용액'], hint: '청람색을 만든 용액이에요.', why: '맞아요!' },
      { q: '잎을 <em>에탄올</em>에 넣는 까닭은?', opts: ['초록색을 빼서 색 변화를 잘 보려고', '녹말을 만들려고', '잎을 얼리려고'], hint: '잎 색이 어떻게 됐나요?', why: '맞아요!' },
      { q: '청람색이 <em>나타나지 않은</em> 잎은?', opts: ['빛을 가린 잎', '빛을 받은 잎', '둘 다'], hint: '녹말이 없는 쪽은?', why: '맞아요!', art: s => starch('dark', s ? 1 : 0) },
    ],
    names: ['녹말 확인', '에탄올', '가린 잎'],
    explain: { q: '<em>잎이 하는 일</em>을 두 잎의 결과를 들어 말해 봐요.', wonders: ['빨간 잎도 광합성할까?', '밤에는 식물이 뭘 할까?', '만든 양분은 어디로 갈까?'] },
    done: '잎이 양분을 만드는 것을 알았어요!',
    talk: ['창가와 어두운 곳의 화분을 며칠 견줘 볼까?', '“우리가 먹는 밥의 녹말은 어디서 왔을까?”'],
    limits: ['에탄올은 불에 잘 타요. 직접 가열하지 않고 뜨거운 물로 중탕하며, 선생님과 해요.'],
  });

  /* ---------- s6135 증산 ---------- */
  function sweat(k, p) {
    const end = p >= .85, d = seg(p, .15, .8);
    let body, title, res;
    if (k === 'paper') { title = '잎 뒷면에 푸른 염화 코발트 종이'; res = '푸른색 종이가 붉게 변해요'; const col = `rgb(${Math.round(lerp(76, 240, d))},${Math.round(lerp(110, 80, d))},${Math.round(lerp(245, 130, d))})`; body = `${bigLeaf(400, 270, 1.4, '#69db7c')}<path d="M350 210 h100 v110 h-100Z" fill="${col}" stroke="#343a40" stroke-width="5"/><path d="M300 150 h200 v230 h-200Z" fill="#d0ebff" fill-opacity=".3" stroke="#4a8cb8" stroke-width="5" stroke-dasharray="14 10"/>`; }
    else { const on = k === 'leaves'; title = on ? '잎이 있는 가지에 비닐봉지' : '잎을 뗀 가지에 비닐봉지'; res = on ? '봉지 안에 물방울이 맺혀요' : '물방울이 거의 없어요'; body = `${desk(440)}${liquid(400, 438, 130, 90, '#a5d8ff')}<path d="M400 420 C396 330 406 260 400 170" fill="none" stroke="#2f9e44" stroke-width="12"/>${on ? leaf(400, 290, -18, .9) + leaf(400, 250, -162, .9) + leaf(400, 210, -34, .8) + leaf(400, 180, -146, .7) : '<path d="M400 290 l30 -12 M400 250 l-30 -12 M400 210 l26 -14" stroke="#2f9e44" stroke-width="8"/>'}${glass(400, 440, 130, 120)}<path d="M386 318 C280 310 250 220 270 150 C290 90 510 90 530 150 C550 220 520 310 414 318Z" fill="#d0ebff" fill-opacity=".25" stroke="#4a8cb8" stroke-width="6"/>${on ? Array.from({ length: Math.round(d * 34) }, (_, i) => `<circle cx="${f(i % 2 ? 278 + rnd(i, 46) : 478 + rnd(i, 44))}" cy="${f(150 + rnd(i + 9, 130))}" r="${f(4 + rnd(i + 3, 6))}" fill="#a5d8ff" stroke="#1971c2" stroke-width="2"/>`).join('') : ''}`; }
    return svg(`${bg()}${body}${chip(400, 50, title, 32)}${chip(130, 130, `${p > 0 ? Math.round(d * 2) : 0}일`, 46, '#1864ab')}${end ? good(res, 30, 400, 486) : ''}`, title);
  }
  const path3 = () => svg(`${bg('#e7f5ff')}<path d="M0 340 H800 V500 H0Z" fill="#c9a27e"/>${plant(400, 350, 1.7)}<path d="M400 420 V150" stroke="#1c7ed6" stroke-width="8" stroke-dasharray="16 14"/>${arrow(400, 470, 400, 410, '#1c7ed6', 10)}${arrow(520, 190, 570, 130, '#1c7ed6', 10)}${arrow(270, 170, 220, 110, '#1c7ed6', 10)}${chip(600, 430, '뿌리: 흡수', 34)}${chip(610, 300, '줄기: 이동', 34)}${chip(660, 100, '잎: 증산', 34)}`, '물이 뿌리에서 잎을 거쳐 밖으로');
  room({
    id: 's6135',
    hookArt: () => svg(`${bg('#fff9db')}<circle cx="660" cy="120" r="56" fill="#ffd43b" stroke="#f08c00" stroke-width="6"/><path d="M0 420 H800 V500 H0Z" fill="#c9a27e"/>${tree2(330, 430)}${chip(200, 70, '화분에 준 물은 어디로?', 34)}`, '여름날의 나무'),
    hook: ['식물은 뿌리로 물을 계속 빨아들여요. 그 많은 물은 <em>몸속에 다 쌓일까요?</em>', '잎에서 일어나는 일을 확인해요.'],
    first: { q: '잎에 도착한 물은 <em>어떻게</em> 될까?', opts: ['모두 잎에 쌓여요', '일부가 밖으로 빠져나가요', '다시 뿌리로만 가요'] },
    trials: {
      head: '잎과 비닐봉지로 <em>눈에 안 보이는 물</em>을 잡아요.', cols: 'c3',
      cases: [
        { k: 'leaves', btn: '🌿 잎 있음', q: '잎이 있는 가지를 봉지로 감싸면?', picks: ['봉지에 물방울이 맺혀요', '아무것도 없어요'], whys: ['잎에서 물이 나올 것 같아서', '물은 컵에 있어서'], go: '📅 지켜보기', ms: 6000, play: p => sweat('leaves', p), name: '잎 있음', what: '물방울', note: '잎에서 물이 나와요' },
        { k: 'none', btn: '🥢 잎 뗌', q: '잎을 <em>모두 뗀</em> 가지는?', picks: ['물방울이 거의 없어요', '더 많이 맺혀요'], whys: ['나오는 곳(잎)이 없어서', '상처에서 나올 것 같아서'], go: '📅 지켜보기', ms: 6000, play: p => sweat('none', p), name: '잎 없음', what: '거의 없음', note: '견주어 보는 실험' },
        { k: 'paper', btn: '🟦 코발트 종이', q: '푸른 <em>염화 코발트 종이</em>는?', picks: ['붉게 변해요', '그대로 푸른색'], whys: ['물이 닿으면 색이 변해서', '종이는 마른 것이라서'], go: '📅 지켜보기', ms: 6000, play: p => sweat('paper', p), name: '코발트 종이', what: '푸른색 → 붉은색', note: '물을 확인' },
      ],
      after: '잎에 도달한 물이 식물 밖으로 빠져나가는 것을 증산이라고 해요. 증산은 뿌리에서 물을 끌어 올리는 데 도움을 주고, 식물의 온도를 조절해요.',
    },
    concept: {
      cards: ['<em>증산</em>: 잎의 물이 밖으로 빠져나가는 것', '물의 길: <em>뿌리 → 줄기 → 잎 → 밖</em>', '물을 <em>끌어 올리는</em> 데 도움을 줘요.', '식물의 <em>온도 조절</em>에도 도움이 돼요.'],
      art: [() => sweat('leaves', 1), () => path3(), () => path3(), () => sweat('paper', 1)],
    },
    myth: { say: ['“봉지 속 물방울은', '비가 새어 들어온 거야.”'], q: '친구의 말은 어떨까요?', right: false, hint: '잎을 뗀 가지와 견줘요.', why: '맞아요! <em>잎에서 나온 물</em>이 맺힌 거예요.' },
    prac: [
      { q: '<em>증산</em>이 주로 일어나는 곳은?', opts: ['잎', '뿌리', '씨'], hint: '어느 것을 뗐을 때 달랐나요?', why: '맞아요!', art: s => sweat('leaves', s ? 1 : 0) },
      { q: '푸른 염화 코발트 종이가 붉어진 것은 <em>무엇</em>을 뜻할까?', opts: ['물이 닿았어요', '빛을 받았어요', '녹말이 있어요'], hint: '이 종이는 무엇을 확인하나요?', why: '맞아요!', art: s => sweat('paper', s ? 1 : 0) },
      { q: '증산이 하는 <em>일이 아닌</em> 것은?', opts: ['양분을 만들어요', '물을 끌어 올리는 데 도움', '온도 조절'], hint: '양분은 어떻게 만들었나요?', why: '맞아요! 양분은 <em>광합성</em>으로 만들어요.' },
    ],
    names: ['증산하는 곳', '코발트 종이', '아닌 것'],
    explain: { q: '뿌리에서 들어온 물이 <em>어디를 거쳐 어디로</em> 가는지 말해 봐요.', wonders: ['여름에 증산이 더 많을까?', '숲속이 시원한 까닭은?', '선인장은?'] },
    done: '증산을 알았어요!',
    talk: ['화분 잎에 투명 봉지를 씌우고 몇 시간 뒤 볼까?', '“숲에 가면 왜 촉촉할까?”'],
    limits: ['햇빛, 온도, 바람에 따라 증산의 양이 달라져요.'],
  });
  function tree2(x, y) { return `<g transform="translate(${x} ${y})" ${RJ}><path d="M-26 0 C-14 -70 -18 -130 -6 -190 h24 C28 -130 16 -70 30 0Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="5"/><path d="M-130 -200 C-180 -280 -80 -370 0 -330 C80 -390 200 -300 130 -226 C170 -160 50 -140 0 -180 C-60 -130 -180 -140 -130 -200Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="7"/></g>`; }

  /* ---------- s6136 꽃 ---------- */
  const petals = (on) => [0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a} 400 270)" d="M400 262 C340 220 340 130 400 108 C460 130 460 220 400 262Z" fill="#fff" stroke="${on ? '#e8590c' : '#868e96'}" stroke-width="${on ? 10 : 4}" ${RJ}/>`).join('');
  const sepals = (on) => [36, 108, 180, 252, 324].map(a => `<path transform="rotate(${a} 400 270)" d="M400 264 C376 214 390 150 400 96 C410 150 424 214 400 264Z" fill="#69db7c" stroke="${on ? '#e8590c' : '#2b8a3e'}" stroke-width="${on ? 10 : 4}" ${RJ}/>`).join('');
  const stamens = (on, pollen = 0) => [20, 92, 164, 236, 308].map((a, i) => `<g transform="rotate(${a} 400 270)" ${RJ}><path d="M400 262 Q406 224 400 190" fill="none" stroke="#fab005" stroke-width="7"/><ellipse cx="400" cy="184" rx="12" ry="18" fill="#ffd43b" stroke="${on ? '#e8590c' : '#c77700'}" stroke-width="${on ? 8 : 4}"/></g>`).join('');
  const pistil = (on) => `<g ${RJ}><ellipse cx="400" cy="288" rx="24" ry="30" fill="#c0eb75" stroke="${on ? '#e8590c' : '#5c940d'}" stroke-width="${on ? 10 : 5}"/><path d="M400 262 v-44" stroke="${on ? '#e8590c' : '#82c91e'}" stroke-width="12"/><circle cx="400" cy="212" r="17" fill="#a9e34b" stroke="${on ? '#e8590c' : '#5c940d'}" stroke-width="${on ? 8 : 5}"/></g>`;
  function flower(k, p) {
    const on = p > .2, end = p >= .85;
    const NAME = { pistil: ['암술', '꽃가루받이를 하면 씨가 만들어져요'], stamen: ['수술', '꽃가루를 만들어요'], petal: ['꽃잎', '암술과 수술을 보호해요'], sepal: ['꽃받침', '꽃잎을 받치고 보호해요'] }[k];
    return svg(`${bg('#fff9db')}${sepals(on && k === 'sepal')}${petals(on && k === 'petal')}${stamens(on && k === 'stamen')}${pistil(on && k === 'pistil')}${end ? `${chip(400, 52, NAME[0], 48, '#c2255c')}${good(NAME[1], 30, 400, 486)}` : chip(400, 52, '고추꽃 들여다보기', 34)}`, '고추꽃의 구조');
  }
  function pollinate(p) {
    const t = seg(p, .15, .75), end = p >= .85, bx = t < .4 ? lerp(620, 420, t / .4) : lerp(420, 405, (t - .4) / .6), by = t < .4 ? lerp(90, 160, t / .4) : lerp(160, 186, (t - .4) / .6);
    const bee = `<g transform="translate(${f(bx + 34)} ${f(by - 14)})" ${RJ}><ellipse cx="-6" cy="-22" rx="16" ry="22" fill="#e7f5ff" stroke="#4a8cb8" stroke-width="3"/><ellipse cx="14" cy="-20" rx="14" ry="19" fill="#e7f5ff" stroke="#4a8cb8" stroke-width="3"/><ellipse cx="0" cy="0" rx="36" ry="22" fill="#fcc419" stroke="#343a40" stroke-width="4"/><path d="M-10 -21 v42 M10 -21 v42" stroke="#343a40" stroke-width="9"/><circle cx="-32" cy="-4" r="13" fill="#343a40"/></g>`;
    return svg(`${bg('#fff9db')}${sepals()}${petals()}${stamens()}${pistil()}${p > .15 ? bee : ''}${t > .5 ? Array.from({ length: 9 }, (_, i) => `<circle cx="${f(388 + rnd(i, 26))}" cy="${f(202 + rnd(i + 4, 18))}" r="5" fill="#ffd43b" stroke="#c77700" stroke-width="2"/>`).join('') : ''}${chip(400, 52, '곤충이 꽃가루를 옮겨요', 34)}${end ? good('꽃가루받이: 꽃가루가 암술에 붙는 것', 30, 400, 486) : ''}`, '벌이 꽃가루를 암술로 옮기기');
  }
  const fc = (k, btn, q, ans, other, name, note) => ({ k, btn, q, picks: [ans, other], whys: ['생김새를 보고 짐작해서', '가운데·바깥 위치를 보고'], go: '🔍 살펴보기', ms: 3500, play: p => flower(k, p), name, what: ans, note });
  room({
    id: 's6136',
    hookArt: () => svg(`${bg('#e7f5ff')}<g transform="translate(400 270) scale(.9) translate(-400 -270)">${sepals()}${petals()}${stamens()}${pistil()}</g>${chip(400, 476, '꽃은 왜 필까?', 40)}`, '하얀 고추꽃'),
    hook: ['고추는 <em>꽃이 진 자리</em>에 열려요. 작은 꽃 속에서 무슨 일이 일어날까요?', '꽃의 네 부분을 살펴봐요.'],
    first: { q: '꽃이 하는 <em>가장 중요한 일</em>은?', opts: ['예쁘게 보이기', '씨를 만드는 일', '물 흡수하기'] },
    trials: {
      head: '고추꽃의 <em>네 부분</em>이 하는 일이에요.',
      cases: [
        fc('pistil', '🟢 가운데 기둥', '꽃 <em>한가운데</em> 기둥(암술)이 하는 일은?', '씨를 만드는 곳', '꽃가루를 만드는 곳', '암술', '꽃가루받이 뒤 씨'),
        fc('stamen', '🟡 노란 알갱이', '<em>노란 알갱이</em>가 달린 것(수술)은?', '꽃가루를 만들어요', '물을 빨아들여요', '수술', '꽃가루'),
        fc('petal', '🤍 흰 잎', '<em>꽃잎</em>이 하는 일은?', '암술·수술 보호', '양분 흡수', '꽃잎', '곤충 눈에도 잘 띄어요'),
        fc('sepal', '🌿 초록 받침', '바깥의 <em>초록 부분</em>은?', '꽃잎을 받치고 보호', '씨를 날려 보내기', '꽃받침', '바깥에서 감싸요'),
        { k: 'bee', btn: '🐝 벌', q: '벌이 오면 <em>꽃가루</em>는?', picks: ['암술로 옮겨져요', '모두 사라져요'], whys: ['몸에 묻어 옮겨질 것 같아서', '먹어 버릴 것 같아서'], go: '🐝 날아오기', ms: 5500, play: pollinate, name: '꽃가루받이', what: '꽃가루 → 암술', note: '곤충, 바람, 새, 물' },
      ],
      after: '꽃은 암술, 수술, 꽃잎, 꽃받침으로 이루어져요. 수술에서 만든 꽃가루가 암술에 붙는 것을 꽃가루받이라고 하며, 이를 통해 씨가 만들어져요.',
    },
    concept: {
      cards: ['<em>암술</em>: 꽃가루받이 뒤 씨를 만들어요.', '<em>수술</em>: 꽃가루를 만들어요.', '<em>꽃잎·꽃받침</em>: 보호해요.', '네 부분이 <em>다 없는</em> 꽃도 있어요.'],
      art: [() => flower('pistil', 1), () => flower('stamen', 1), () => flower('petal', 1), () => list('모두 갖추지 않은 꽃', ['호박: 암꽃과 수꽃이 따로', '소나무: 꽃잎이 없어요', '씨를 만드는 일은 같아요'])],
    },
    myth: { say: ['“모든 꽃에는', '꽃잎이 있어.”'], q: '친구의 말은 맞을까요?', right: false, hint: '소나무 꽃을 떠올려요.', why: '맞아요! <em>꽃잎이 없는</em> 꽃도 있어요.' },
    prac: [
      { q: '<em>꽃가루</em>를 만드는 곳은?', opts: ['수술', '암술', '꽃받침'], hint: '노란 알갱이가 달렸어요.', why: '맞아요!', art: s => flower('stamen', s ? 1 : 0) },
      { q: '<em>꽃가루받이</em>의 뜻은?', opts: ['꽃가루가 암술에 붙는 것', '꽃잎이 떨어지는 것', '뿌리가 물을 마시는 것'], hint: '벌이 옮긴 것은?', why: '맞아요!', art: s => pollinate(s ? 1 : 0) },
      { q: '꽃잎과 꽃받침의 <em>공통된 일</em>은?', opts: ['보호', '꽃가루 만들기', '양분 저장'], hint: '바깥에서 감싸요.', why: '맞아요!' },
    ],
    names: ['꽃가루', '꽃가루받이', '보호'],
    explain: { q: '꽃이 <em>씨를 만드는 과정</em>을 내 말로 설명해 봐요.', wonders: ['벌이 없으면 어떻게 될까?', '바람이 옮기는 꽃은?', '호박 암꽃은 어떻게 생겼을까?'] },
    done: '꽃의 구조를 알았어요!',
    talk: ['길가의 꽃에서 암술과 수술을 찾아 볼까? (꺾지 않고)', '“벌이 사라지면 우리 식탁은?”'],
    limits: ['꽃마다 모양과 개수가 달라요. 그림은 고추꽃을 단순하게 나타냈어요.', '꽃가루 알레르기가 있으면 가까이 냄새 맡지 않아요.'],
  });

  /* ---------- s6137 함께 일하기 ---------- */
  function team(k, p) {
    const end = p >= .85, d = seg(p, .1, .8);
    const base = `<path d="M0 330 H800 V500 H0Z" fill="#c9a27e"/>${plant(400, 340, 1.45)}`;
    let extra = '', title, res;
    if (k === 'water') { title = '물의 길'; res = '뿌리 → 줄기 → 잎 → 밖으로'; extra = `<path d="M400 440 V140" stroke="#1c7ed6" stroke-width="10" stroke-dasharray="${f(330 * d)} 999"/>${d > .9 ? arrow(540, 170, 590, 110, '#1c7ed6', 11) : ''}`; }
    else if (k === 'food') { title = '양분의 길'; res = '잎에서 만든 양분이 온몸으로'; extra = `<circle cx="110" cy="130" r="46" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>${p > .1 ? [[480, 206], [320, 184]].map(([x, y]) => `<path d="M${x} ${y} Q430 220 408 ${f(lerp(220, 420, d))}" fill="none" stroke="#e8590c" stroke-width="10" stroke-dasharray="18 12"/>`).join('') : ''}`; }
    else { const gone = p > .3; title = '한 곳이 상하면?'; res = '물과 양분이 가지 못해 시들어요'; return svg(`${bg('#e7f5ff')}<path d="M0 330 H800 V500 H0Z" fill="#c9a27e"/>${gone ? `<g ${RJ}><path d="M400 340 C396 310 404 286 400 270" fill="none" stroke="#2f9e44" stroke-width="18"/><path d="M400 266 q44 -40 100 -6 q30 30 40 70" fill="none" stroke="#a9a03c" stroke-width="16"/>${leaf(490, 270, 60, 1, '#c5b358')}${leaf(530, 310, 100, .9, '#c5b358')}</g>${roots(400, 336, '#fff4e6')}` : plant(400, 340, 1.45)}${chip(400, 56, title, 36)}${p > .25 && p < .6 ? '<path d="M340 250 l120 40 M340 290 l120 -40" stroke="#e03131" stroke-width="10" stroke-linecap="round"/>' : ''}${end ? good(res, 32, 400, 486) : ''}`, '줄기가 꺾인 식물'); }
    return svg(`${bg('#e7f5ff')}${base}${extra}${chip(400, 56, title, 36)}${end ? good(res, 32, 400, 486) : ''}`, title);
  }
  room({
    id: 's6137',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 360 H800 V500 H0Z" fill="#c9a27e"/>${plant(400, 370, 1.8)}${chip(160, 80, '뿌리? 줄기? 잎?', 34)}`, '식물 전체'),
    hook: ['뿌리, 줄기, 잎, 꽃은 저마다 일이 있어요. <em>따로따로</em> 일할까요?', '물과 양분의 길을 따라가요.'],
    first: { q: '식물의 기관들은 <em>어떤 사이</em>일까?', opts: ['서로 상관없어요', '서로 이어져 함께 일해요', '하나만 중요해요'] },
    trials: {
      head: '<em>두 가지 길</em>과 끊어진 경우를 봐요.', cols: 'c3',
      cases: [
        { k: 'water', btn: '💧 물의 길', q: '물은 <em>어디에서 어디로</em>?', picks: ['뿌리에서 잎 쪽으로', '잎에서 뿌리 쪽으로'], whys: ['뿌리가 빨아들여서', '비가 잎에 먼저 닿아서'], go: '▶️ 따라가기', ms: 5500, play: p => team('water', p), name: '물', what: '뿌리 → 줄기 → 잎', note: '증산으로 밖으로' },
        { k: 'food', btn: '🍚 양분의 길', q: '양분은 <em>어디에서</em> 만들어 갈까?', picks: ['잎에서 온몸으로', '뿌리에서 만들어 위로만'], whys: ['잎이 빛을 받아서', '흙에 닿아 있어서'], go: '▶️ 따라가기', ms: 5500, play: p => team('food', p), name: '양분', what: '잎 → 온몸', note: '광합성' },
        { k: 'cut', btn: '🩹 끊어지면', q: '<em>줄기가 꺾이면</em> 위쪽 잎은?', picks: ['물을 못 받아 시들어요', '더 싱싱해져요'], whys: ['길이 끊겨서', '가벼워져서'], go: '▶️ 보기', ms: 4500, play: p => team('cut', p), name: '줄기 꺾임', what: '시듦', note: '이어져야 살아요' },
      ],
      after: '뿌리가 흡수한 물은 줄기를 지나 잎으로 가고, 잎에서 만든 양분은 식물의 여러 곳으로 가요. 식물의 기관은 서로 이어져 함께 일해요.',
    },
    concept: {
      cards: ['<em>뿌리</em>: 흡수, 지지, 저장', '<em>줄기</em>: 물과 양분이 지나는 길', '<em>잎</em>: 양분 만들기, 증산', '<em>꽃</em>: 씨 만들기'],
      art: [() => team('water', 1), () => team('water', 1), () => team('food', 1), () => flower('pistil', 1)],
    },
    myth: { say: ['“꽃만 튼튼하면', '식물은 잘 자라.”'], q: '친구의 말은 어떨까요?', right: false, hint: '줄기가 꺾였을 때를 떠올려요.', why: '맞아요! <em>모든 기관</em>이 함께 일해야 해요.' },
    prac: [
      { q: '잎에서 <em>만든 것</em>은?', opts: ['양분', '흙', '뿌리털'], hint: '빛을 이용해 만들었어요.', why: '맞아요!' },
      { q: '물이 지나는 <em>길 역할</em>을 주로 하는 것은?', opts: ['줄기', '꽃잎', '꽃받침'], hint: '뿌리와 잎 사이에 있어요.', why: '맞아요!' },
      { q: '뿌리를 모두 자르면 식물은?', opts: ['물을 잘 흡수하지 못해 시들어요', '더 잘 자라요', '아무 변화 없어요'], hint: '뿌리의 일은?', why: '맞아요!' },
    ],
    names: ['잎이 만든 것', '물의 길', '뿌리'],
    explain: { q: '좋아하는 식물 하나를 골라 <em>뿌리·줄기·잎·꽃이 어떻게 함께</em> 일하는지 소개해 봐요.', wonders: ['겨울나무는 어떻게 살까?', '벌레를 먹는 식물은?', '씨에서 어떻게 다시 시작할까?'] },
    done: '식물의 기관이 함께 일하는 것을 알았어요!',
    talk: ['식물 소개 카드를 함께 만들어 볼까?', '“사람 몸에도 함께 일하는 곳이 있을까?”'],
    limits: ['그림은 물과 양분의 큰 흐름만 나타냈어요.'],
  });
})();
