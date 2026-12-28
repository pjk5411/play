/* =========================================================
   과학 탑 6학년 2학기 「계절의 변화」 (jaeverse 과학 박재국)
   차시 순서·활동·자료 값은 미래엔 과학 6-2 지도서(2022 개정) 1단원을 보고 맞춤. 글·그림은 새로 만듦.
   s6211 태양 고도 (2~3) · s6212 하루 변화 (4~5) · s6213 낮의 길이 (6) · s6214 태양 에너지 (7) · s6215 계절의 까닭 (8~)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SKIT) return;
  const { room, clamp, f, seg, ease, lerp, rnd, RJ, svg, bg, desk, chip, good, list, arrow, thermo } = window.SKIT;

  const sunD = (x, y, r = 32) => `<g ${RJ}><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#ffd43b" stroke="#f08c00" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${f(x)} ${f(y - r - 8)} v-12" stroke="#f08c00" stroke-width="6" transform="rotate(${i * 45} ${f(x)} ${f(y)})"/>`).join('')}</g>`;
  // 막대(높이 H)와 태양 고도 alt: 태양은 왼쪽 위, 그림자는 오른쪽
  const stick = (bx, by, H, alt, showSun = true, showAngle = true) => {
    const a = alt * Math.PI / 180, L = H / Math.tan(a), R = alt > 60 ? 330 : 380;
    const sx = bx + L - Math.cos(a) * R, sy = by - Math.sin(a) * R;
    return `${showSun ? `<path d="M${f(sx)} ${f(sy)} L${f(bx + L)} ${f(by)}" stroke="#fab005" stroke-width="5" stroke-dasharray="14 10"/>${sunD(sx, sy, 26)}` : ''}<path d="M${f(bx)} ${f(by)} h${f(L)}" stroke="#495057" stroke-width="14" opacity=".55" ${RJ}/><path d="M${bx} ${by} v-${H}" stroke="#a9713c" stroke-width="14" ${RJ}/>${showAngle ? `<path d="M${f(bx + L - 52)} ${f(by)} A52 52 0 0 1 ${f(bx + L - 52 * Math.cos(a))} ${f(by - 52 * Math.sin(a))}" fill="none" stroke="#e8590c" stroke-width="7"/>` : ''}`;
  };

  /* ---------- s6211 태양 고도 ---------- */
  function meas(k, p) {
    const alt = { low: 30, mid: 51, high: 70 }[k], shown = p > .2, q = seg(p, .35, .7), end = p >= .85, H = 140, L = H / Math.tan(alt * Math.PI / 180);
    return svg(`${bg('#e7f5ff')}<path d="M0 420 H800 V500 H0Z" fill="#e9d8a6"/>${shown ? stick(330, 420, H, alt, true, q > .5) : stick(330, 420, H, alt, false, false)}${q > 0 ? `<path d="M330 ${420 - H} L${f(330 + L * clamp(q * 1.6))} ${f(420 - H + H * clamp(q * 1.6))}" stroke="#e03131" stroke-width="4"/>` : ''}${chip(400, 48, '막대, 그림자, 실로 재기', 32)}${end ? `${chip(660, 120, `고도 ${alt}°`, 48, '#e8590c')}${chip(660, 180, `그림자 ${alt === 30 ? '21' : alt === 51 ? '10' : '4.5'}cm`, 32)}` : ''}${end ? good('실과 그림자가 이루는 각 = 태양 고도', 28, 400, 478) : ''}`, `태양 고도 ${alt}도일 때 막대의 그림자`);
  }
  const altPic = () => svg(`${bg('#e7f5ff')}<path d="M0 400 H800 V500 H0Z" fill="#e9d8a6"/>${sunD(160, 130, 34)}<path d="M160 130 L480 400" stroke="#fab005" stroke-width="7" stroke-dasharray="16 12"/><path d="M380 400 A100 100 0 0 1 403 335" fill="none" stroke="#e8590c" stroke-width="10"/><path d="M480 400 H160" stroke="#495057" stroke-width="8"/>${chip(280, 368, '태양 고도', 38, '#e8590c')}${chip(560, 250, '지표면과 햇빛이', 34)}${chip(560, 300, '이루는 각', 34)}`, '태양 고도: 태양이 지표면과 이루는 각');
  const mc = (k, btn, q, picks, what) => ({ k, btn, q, picks, whys: ['해가 높이 뜨면 그림자가 짧았던 것 같아서', '해가 낮으면 빛이 약할 것 같아서'], go: '📐 재기', ms: 5000, play: p => meas(k, p), name: btn.replace(/^\S+ /, ''), what, note: '' });
  room({
    id: 's6211',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M0 420 H800 V500 H0Z" fill="#e9d8a6"/>${sunD(150, 160)}${stick(420, 420, 120, 40, false, false)}${chip(400, 70, '해가 “얼마나 높이” 떴는지 어떻게 말할까?', 32)}`, '해와 막대'),
    hook: ['“해가 <em>높이</em> 떴네.” 얼마나 높은지 숫자로 말할 수 있을까요? 해까지 자를 댈 수는 없어요.', '막대의 그림자를 이용해요. 태양은 맨눈으로 보지 않아요.'],
    first: { q: '태양의 높이는 <em>무엇으로</em> 나타낼까?', opts: ['태양까지의 거리(m)', '지표면과 햇빛이 이루는 각', '태양의 크기'] },
    trials: {
      head: '같은 막대를 세우고 <em>그림자 끝</em>에 실을 연결해요.', cols: 'c3',
      cases: [
        mc('low', '🌅 낮은 해', '해가 <em>낮게</em> 떠 있으면 그림자는?', ['길어요', '짧아요'], '고도 30°, 그림자 김'),
        mc('mid', '🌤️ 중간', '해가 더 올라가면 <em>각</em>은?', ['커져요', '작아져요'], '고도 51°, 그림자 10cm'),
        mc('high', '☀️ 높은 해', '해가 <em>높이</em> 떠 있으면?', ['각이 크고 그림자가 짧아요', '각이 작고 그림자가 길어요'], '고도 70°, 그림자 짧음'),
      ],
      after: '태양이 지표면과 이루는 각을 태양 고도라고 해요. 수직으로 세운 막대의 그림자 끝에서, 그림자와 실이 이루는 각을 재면 알 수 있어요. 고도가 높을수록 그림자는 짧아요.',
    },
    concept: {
      cards: ['<em>태양 고도</em>: 태양이 지표면과 이루는 각', '막대의 <em>그림자 끝</em>에서 각을 재요.', '고도가 <em>높으면</em> 그림자가 짧아요.', '<em>남중</em>: 태양이 정남쪽, 하루 중 가장 높을 때'],
      art: [() => altPic(), () => meas('mid', 1), () => meas('high', 1), () => svg(`${bg('#d0ebff')}<path d="M0 400 H800 V500 H0Z" fill="#69db7c"/><path d="M100 400 Q400 -60 700 400" fill="none" stroke="#868e96" stroke-width="4" stroke-dasharray="10 12"/>${sunD(400, 172)}${chip(90, 450, '동', 36)}${chip(400, 450, '남', 36, '#c92a2a')}${chip(710, 450, '서', 36)}${chip(400, 100, '남중 고도', 40, '#e8590c')}`, '태양이 정남쪽에서 가장 높이 뜬 모습')],
    },
    myth: { say: ['“태양 고도는 태양까지의', '거리를 말해.”'], q: '친구의 말은 맞을까요?', right: false, hint: '무엇을 재었나요?', why: '맞아요! 고도는 <em>각도</em>예요.' },
    prac: [
      { q: '<em>태양 고도</em>의 뜻은?', opts: ['태양이 지표면과 이루는 각', '태양까지의 거리', '태양의 밝기'], hint: '단위가 °(도)예요.', why: '맞아요!', art: () => altPic() },
      { q: '그림자가 가장 <em>짧을</em> 때는 태양 고도가?', opts: ['가장 높을 때', '가장 낮을 때', '상관없어요'], hint: '세 그림을 견줘요.', why: '맞아요!' },
      { q: '태양이 정남쪽에서 가장 높을 때의 고도를?', opts: ['남중 고도', '지면 고도', '최저 고도'], hint: '남(南)쪽 가운데(中)예요.', why: '맞아요!' },
    ],
    names: ['고도의 뜻', '그림자', '남중 고도'],
    explain: { q: '<em>태양 고도</em>를 재는 방법을 친구에게 설명해 봐요.', wonders: ['밤의 태양 고도는?', '적도에서는?', '해시계는 어떻게 시각을 알까?'] },
    done: '태양 고도를 알았어요!',
    talk: ['낮에 막대(연필)를 세우고 그림자를 함께 표시해 볼까?', '“아침과 점심의 내 그림자는 왜 다를까?”'],
    limits: ['태양을 직접 보지 않아요. 그림자로만 재요.', '지면이 평평하고 막대가 수직이어야 정확해요.'],
  });

  /* ---------- s6212 하루 동안 ---------- */
  const T = ['9:30', '10:30', '11:30', '12:30', '13:30', '14:30', '15:30'], ALT = [35, 44, 51, 53, 50, 43, 34], SHA = [17.6, 12.7, 10.0, 9.3, 10.3, 13.2, 18.2], TMP = [23.1, 24.4, 24.8, 26.0, 26.8, 27.5, 27.2];
  const SERIES = { alt: ['태양 고도 (°)', ALT, 25, 60, '#e8590c', 3, '12:30에 가장 높아요'], sha: ['그림자 길이 (cm)', SHA, 5, 21, '#495057', 3, '12:30에 가장 짧아요'], tmp: ['기온 (℃)', TMP, 22, 29, '#1971c2', 5, '14:30에 가장 높아요'] };
  function graph(k, p) {
    const [title, D, lo, hi, col, peak, say] = SERIES[k], n = Math.round(seg(p, .1, .8) * 7), end = p >= .88;
    const X = i => 110 + i * 96, Y = v => 380 - (v - lo) / (hi - lo) * 250;
    const pts = D.slice(0, n).map((v, i) => `${X(i)} ${f(Y(v))}`);
    return svg(`${bg()}<path d="M70 110 V390 H750" fill="none" stroke="#495057" stroke-width="5" ${RJ}/>${T.map((t, i) => `<text x="${X(i)}" y="426" font-size="26" text-anchor="middle" fill="#495057">${t}</text>`).join('')}${pts.length > 1 ? `<path d="M${pts.join(' L')}" fill="none" stroke="${col}" stroke-width="7" ${RJ}/>` : ''}${D.slice(0, n).map((v, i) => `<circle cx="${X(i)}" cy="${f(Y(v))}" r="9" fill="${col}"/><text x="${X(i)}" y="${f(Y(v) - 18)}" font-size="26" text-anchor="middle" fill="${end && i === peak ? '#c92a2a' : '#1d3b57'}">${v}</text>`).join('')}${chip(400, 52, title, 36)}${end ? `<circle cx="${X(peak)}" cy="${f(Y(D[peak]))}" r="18" fill="none" stroke="#c92a2a" stroke-width="7"/>${good(say, 32, 400, 480)}` : ''}`, `하루 동안 ${title} 그래프`);
  }
  const three = () => svg(`${bg('#fff9db')}${chip(400, 60, '하루 동안 가장 큰(짧은) 때', 36)}${list_row(160, '태양 고도', '12:30 가장 높음', '#e8590c')}${list_row(270, '그림자', '12:30 가장 짧음', '#495057')}${list_row(380, '기온', '14:30 가장 높음', '#1971c2')}`, '고도, 그림자, 기온이 가장 큰 때');
  function list_row(y, a, b, c) { return `${chip(220, y, a, 38, c)}${chip(540, y, b, 38)}`; }
  const gc = (k, btn, q, picks, what) => ({ k, btn, q, picks, whys: ['점심 무렵이 가장 셀 것 같아서', '땅이 데워지는 데 시간이 걸려서'], go: '📈 그리기', ms: 6000, play: p => graph(k, p), name: btn.replace(/^\S+ /, ''), what, note: '' });
  room({
    id: 's6212',
    hookArt: () => svg(`${bg('#d0ebff')}<path d="M0 420 H800 V500 H0Z" fill="#69db7c"/>${sunD(400, 150, 46)}${thermo(640, 390, 200, .7)}${chip(330, 320, '해가 가장 높을 때 가장 더울까?', 32)}`, '해와 온도계'),
    hook: ['해가 가장 <em>높이</em> 떴을 때가 가장 <em>더울까요</em>?', '9시 30분부터 1시간마다 잰 자료를 그려 확인해요.'],
    first: { q: '하루 중 <em>기온</em>이 가장 높은 때는?', opts: ['태양이 가장 높은 바로 그때', '태양이 가장 높은 때보다 뒤', '아침'] },
    trials: {
      head: '같은 곳에서 <em>고도, 그림자, 기온</em>을 재요. 기온은 그늘 1.5m에서.', cols: 'c3',
      cases: [
        gc('alt', '📐 태양 고도', '태양 고도가 <em>가장 높은</em> 때는?', ['12시 30분 무렵', '9시 30분'], '12:30에 53°'),
        gc('sha', '📏 그림자', '그림자가 <em>가장 짧은</em> 때는?', ['12시 30분 무렵', '15시 30분'], '12:30에 9.3cm'),
        gc('tmp', '🌡️ 기온', '<em>기온</em>이 가장 높은 때는?', ['14시 30분 무렵', '12시 30분'], '14:30에 27.5℃'),
      ],
      after: '태양 고도가 높아지면 그림자는 짧아지고 기온은 대체로 높아져요. 그런데 기온이 가장 높은 때는 태양 고도가 가장 높은 때보다 늦어요. 지표면이 데워져 공기를 데우는 데 시간이 걸리기 때문이에요.',
    },
    concept: {
      cards: ['고도가 <em>높아지면</em> 그림자는 <em>짧아져요</em>.', '고도가 높아지면 기온은 <em>대체로</em> 높아져요.', '고도는 <em>12:30 무렵</em>, 기온은 <em>14:30 무렵</em> 최고', '지면이 데워지는 데 <em>시간</em>이 걸려요.'],
      art: [() => graph('sha', 1), () => graph('tmp', 1), () => three(), () => graph('alt', 1)],
    },
    myth: { say: ['“태양이 가장 높을 때', '기온도 바로 가장 높아.”'], q: '친구의 말은 맞을까요?', right: false, hint: '두 그래프의 꼭대기를 견줘요.', why: '맞아요! 기온은 <em>약 2시간 늦게</em> 가장 높았어요.' },
    prac: [
      { q: '태양 고도와 <em>그림자 길이</em>의 관계는?', opts: ['고도가 높을수록 짧아요', '고도가 높을수록 길어요', '관계가 없어요'], hint: '12:30을 봐요.', why: '맞아요!', art: s => graph('sha', s ? 1 : 0) },
      { q: '이 자료에서 <em>기온이 가장 높은</em> 시각은?', opts: ['14:30', '12:30', '9:30'], hint: '파란 그래프의 꼭대기예요.', why: '맞아요!', art: s => graph('tmp', s ? 1 : 0) },
      { q: '기온이 가장 높은 때가 <em>늦는</em> 까닭은?', opts: ['지면이 데워져 공기를 데우는 데 시간이 걸려서', '태양이 오후에 더 커져서', '그림자가 길어져서'], hint: '데워지려면 무엇이 필요할까요?', why: '맞아요!' },
    ],
    names: ['그림자', '기온 최고', '늦는 까닭'],
    explain: { q: '하루 동안 <em>태양 고도, 그림자, 기온</em>이 어떻게 변하는지 말해 봐요.', wonders: ['흐린 날은 어떨까?', '밤에는 기온이 왜 내려갈까?', '그늘은 왜 시원할까?'] },
    done: '하루의 규칙을 찾았어요!',
    talk: ['주말에 두 시간마다 그림자 길이를 함께 재 볼까?', '“가장 더운 때는 언제였니?”'],
    limits: ['맑은 날 한 곳에서 잰 예시 자료예요.'],
  });

  /* ---------- s6213 낮의 길이 ---------- */
  const MON = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '1', '2'], NOON = [50, 62, 71, 75, 73, 66, 55, 43, 33, 29, 31, 39];
  const DAY = [12 + 8 / 60, 13 + 19 / 60, 14 + 19 / 60, 14 + 45 / 60, 14 + 19 / 60, 13 + 21 / 60, 12 + 9 / 60, 10 + 56 / 60, 9 + 59 / 60, 9 + 33 / 60, 9 + 57 / 60, 10 + 54 / 60];
  function bars(k, p) {
    const noon = k === 'noon', D = noon ? NOON : DAY, q = seg(p, .1, .8), n = Math.round(q * 12), end = p >= .88, hi = 3, lo = 9;
    return svg(`${bg()}<path d="M56 390 H760" stroke="#495057" stroke-width="5"/>${D.map((v, i) => { if (i >= n) return ''; const h = noon ? v * 3.3 : (v - 7) * 32, x = 66 + i * 58; const col = end && i === hi ? '#e03131' : end && i === lo ? '#1c7ed6' : noon ? '#ffc078' : '#a5d8ff'; return `<path d="M${x} 390 v-${f(h)} h42 v${f(h)}Z" fill="${col}" stroke="#495057" stroke-width="3"/>${noon ? `<text x="${x + 21}" y="${f(380 - h)}" font-size="22" text-anchor="middle" fill="#1d3b57">${v}</text>` : `<text x="${x + 21}" y="${f(358 - h)}" font-size="20" text-anchor="middle" fill="#1d3b57">${Math.floor(Math.round(v * 60) / 60)}시간</text><text x="${x + 21}" y="${f(380 - h)}" font-size="20" text-anchor="middle" fill="#1d3b57">${Math.round(v * 60) % 60}분</text>`}`; }).join('')}${MON.map((m, i) => `<text x="${87 + i * 58}" y="424" font-size="26" text-anchor="middle" fill="#495057">${m}월</text>`).join('')}${chip(400, 52, noon ? '달마다 남중 고도 (°, 15일)' : '달마다 낮의 길이 (15일)', 34)}${end ? good(noon ? '6월에 가장 높고 12월에 가장 낮아요' : '6월이 가장 길고 12월이 가장 짧아요', 30, 400, 478) : ''}`, noon ? '월별 남중 고도 그래프' : '월별 낮의 길이 그래프');
  }
  const skyArcs = () => svg(`${bg('#d0ebff')}<path d="M0 420 H800 V500 H0Z" fill="#69db7c"/><path d="M60 420 Q400 -90 740 420" fill="none" stroke="#e8590c" stroke-width="7"/><path d="M200 420 Q400 160 600 420" fill="none" stroke="#1c7ed6" stroke-width="7"/>${sunD(400, 165, 26)}${sunD(400, 290, 22)}${chip(400, 80, '여름: 높고 길게', 34, '#e8590c')}${chip(400, 356, '겨울: 낮고 짧게', 34, '#1c7ed6')}${chip(100, 460, '동', 30)}${chip(700, 460, '서', 30)}`, '여름과 겨울의 태양이 지나는 길');
  room({
    id: 's6213',
    hookArt: () => svg(`<path d="M0 0 H400 V500 H0Z" fill="#a5d8ff"/><path d="M400 0 H800 V500 H400Z" fill="#364fc7"/>${sunD(200, 150, 46)}${chip(200, 330, '여름 저녁 7시', 34)}${chip(600, 330, '겨울 저녁 7시', 34)}<path d="M660 140 a46 46 0 1 0 30 78 a36 36 0 1 1 -30 -78Z" fill="#fff9db"/>`, '여름 저녁은 밝고 겨울 저녁은 어두운 하늘'),
    hook: ['여름에는 저녁 7시에도 <em>환한데</em>, 겨울에는 <em>깜깜해요</em>. 왜 다를까요?', '1년 동안의 남중 고도와 낮의 길이를 견줘요.'],
    first: { q: '남중 고도가 높은 계절에는 낮의 길이가?', opts: ['길어요', '짧아요', '늘 12시간이에요'] },
    trials: {
      head: '달마다 <em>낮 12시 30분의 고도</em>와 <em>낮의 길이</em>예요.',
      cases: [
        { k: 'noon', btn: '📐 남중 고도', q: '남중 고도가 가장 <em>높은</em> 달은?', picks: ['6월', '12월'], whys: ['여름 햇빛이 머리 위에서 와서', '겨울 해가 눈부셔서'], go: '📊 그리기', ms: 6500, play: p => bars('noon', p), name: '남중 고도', what: '6월 75°, 12월 29°', note: '' },
        { k: 'day', btn: '⏰ 낮의 길이', q: '낮이 가장 <em>긴</em> 달은?', picks: ['6월', '12월'], whys: ['여름 저녁이 환해서', '겨울방학이 길어서'], go: '📊 그리기', ms: 6500, play: p => bars('day', p), name: '낮의 길이', what: '6월 14시간 45분, 12월 9시간 33분', note: '' },
      ],
      after: '남중 고도는 여름에 높고 겨울에 낮아요. 남중 고도가 높아지면 낮의 길이도 길어지고, 낮아지면 짧아져요.',
    },
    concept: {
      cards: ['<em>여름</em>: 남중 고도 높고 낮이 길어요.', '<em>겨울</em>: 남중 고도 낮고 낮이 짧아요.', '<em>봄·가을</em>: 여름과 겨울의 중간', '두 그래프의 모양이 <em>비슷해요</em>.'],
      art: [() => skyArcs(), () => skyArcs(), () => bars('noon', 1), () => bars('day', 1)],
    },
    myth: { say: ['“낮의 길이는', '일 년 내내 12시간이야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '6월과 12월을 견줘요.', why: '맞아요! 계절에 따라 <em>5시간쯤</em> 차이 나요.' },
    prac: [
      { q: '그래프에서 낮이 가장 <em>짧은</em> 달은?', opts: ['12월', '6월', '9월'], hint: '가장 낮은 막대예요.', why: '맞아요!', art: s => bars('day', s ? 1 : 0) },
      { q: '남중 고도와 낮의 길이의 관계는?', opts: ['남중 고도가 높을수록 낮이 길어요', '남중 고도가 높을수록 낮이 짧아요', '관계가 없어요'], hint: '두 그래프를 겹쳐 생각해요.', why: '맞아요!' },
      { q: '태양이 <em>낮게</em> 지나가는 계절은?', opts: ['겨울', '여름', '둘 다'], hint: '남중 고도가 가장 낮은 때예요.', why: '맞아요!', art: () => skyArcs() },
    ],
    names: ['짧은 달', '관계', '낮은 태양'],
    explain: { q: '여름과 겨울의 <em>태양이 지나는 길</em>과 낮의 길이를 견줘 말해 봐요.', wonders: ['밤이 가장 긴 날은?', '백야는 무엇일까?', '절기와 관계있을까?'] },
    done: '계절에 따른 낮의 길이를 알았어요!',
    talk: ['저녁 6시의 하늘을 계절마다 사진으로 남겨 볼까?', '“낮이 긴 날에는 무엇을 하고 싶니?”'],
    limits: ['값은 우리나라의 한 지역에서 매달 15일 무렵의 예시예요.'],
  });

  /* ---------- s6214 태양 에너지 ---------- */
  function energy(k, p) {
    const big = k === 'big', d = seg(p, .15, .8), end = p >= .9, temp = Math.round(lerp(23, big ? 42 : 37, d)), ang = (big ? 75 : 30) * Math.PI / 180, cx = 330, cy = 390;
    const lx = cx - Math.cos(ang) * 215, ly = cy - Math.sin(ang) * 215, w = big ? 90 : 190;
    return svg(`${bg('#fff9db')}${desk(400)}${p > .1 ? `<path d="M${f(lx - 14)} ${f(ly + 8)} L${cx - w / 2} 390 H${cx + w / 2} L${f(lx + 22)} ${f(ly - 8)}Z" fill="#ffe066" opacity=".6"/>` : ''}<path d="M${cx - 130} 390 h260 v14 h-260Z" fill="#495057"/>${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => `<path d="M${cx + i * 26} 390 v14" stroke="#adb5bd" stroke-width="2"/>`).join('')}<g transform="translate(${f(lx)} ${f(ly)}) rotate(${big ? 75 - 90 : 30 - 90})" ${RJ}><path d="M-30 -40 h60 l8 40 h-76Z" fill="#868e96" stroke="#495057" stroke-width="5"/><ellipse cy="4" rx="34" ry="10" fill="#ffd43b"/></g>${thermo(650, 370, 230, (temp - 15) / 35)}${chip(650, 430, `${temp}℃`, 44, '#c92a2a')}${chip(330, 456, big ? '전등과 판이 이루는 각: 큼' : '전등과 판이 이루는 각: 작음', 30)}${chip(400, 44, '같은 전등, 같은 거리, 2분', 32)}${end ? good(big ? '좁은 곳에 모여 42℃' : '넓게 퍼져 37℃', 30, 400, 96) : ''}`, big ? '각이 클 때 빛이 좁은 곳에 모이는 모습' : '각이 작을 때 빛이 넓게 퍼지는 모습');
  }
  room({
    id: 's6214',
    hookArt: () => svg(`${bg('#fff9db')}${desk(420)}<g ${RJ}><path d="M200 420 L250 340 H360 L310 420Z M450 420 L500 340 H610 L560 420Z" fill="#495057"/></g>${sunD(400, 170, 44)}${chip(400, 80, '같은 해인데 여름에는 왜 더 뜨거울까?', 34)}`, '해와 두 개의 검은 판'),
    hook: ['태양은 같은데 여름 햇볕은 <em>따갑고</em> 겨울 햇볕은 <em>약해요</em>. 무엇이 다를까요?', '전등과 모눈판으로 확인해요.'],
    first: { q: '햇빛이 <em>더 곧게(높이에서)</em> 비치면 같은 넓이가 받는 에너지는?', opts: ['더 많아져요', '더 적어져요', '똑같아요'] },
    trials: {
      head: '전등은 <em>태양</em>, 전등과 판의 각은 <em>남중 고도</em>예요.',
      cases: [
        { k: 'big', btn: '📐 각이 클 때', q: '각이 <em>클</em> 때 판의 온도는?', picks: ['더 많이 올라가요', '덜 올라가요'], whys: ['빛이 좁은 곳에 모여서', '전등이 멀어져서'], go: '💡 2분 켜기', ms: 6500, play: p => energy('big', p), name: '각 큼', what: '23℃ → 42℃', note: '여름과 비슷' },
        { k: 'small', btn: '📏 각이 작을 때', q: '각이 <em>작으면</em> 빛은?', picks: ['넓게 퍼져 덜 뜨거워져요', '더 좁게 모여요'], whys: ['비스듬하면 빛이 늘어나서', '가까이 닿아서'], go: '💡 2분 켜기', ms: 6500, play: p => energy('small', p), name: '각 작음', what: '23℃ → 37℃', note: '겨울과 비슷' },
      ],
      after: '태양의 남중 고도가 높을수록 같은 넓이의 지표면이 받는 태양 에너지가 많아요. 그래서 지면이 더 많이 데워지고 기온이 높아져요.',
    },
    concept: {
      cards: ['각이 <em>크면</em> 빛이 좁은 곳에 모여요.', '같은 넓이가 받는 에너지가 <em>많아져요</em>.', '<em>남중 고도가 높은</em> 여름이 더워요.', '낮이 <em>긴 것</em>도 여름이 더운 데 한몫해요.'],
      art: [() => energy('big', 1), () => energy('big', 1), () => energy('small', 1), () => list('여름이 더운 까닭', ['남중 고도가 높아 에너지가 많아요', '낮이 길어 오래 받아요'])],
    },
    myth: { say: ['“여름에는 태양이', '더 뜨거워지는 거야.”'], q: '친구의 말은 맞을까요?', right: false, hint: '두 실험의 전등은 어땠나요?', why: '맞아요! 전등은 같았어요. 달라진 것은 <em>빛이 닿는 각</em>이에요.' },
    prac: [
      { q: '모형에서 <em>전등과 판이 이루는 각</em>은 무엇을 뜻할까?', opts: ['태양의 남중 고도', '태양의 크기', '계절의 이름'], hint: '햇빛과 지표면의 각이에요.', why: '맞아요!' },
      { q: '실험에서 <em>다르게</em> 한 것은?', opts: ['빛이 비치는 각', '전등의 밝기', '켜 둔 시간'], hint: '하나만 바꿨어요.', why: '맞아요!' },
      { q: '남중 고도가 <em>낮은</em> 겨울에는?', opts: ['같은 넓이가 받는 에너지가 적어요', '에너지가 더 많아요', '햇빛이 오지 않아요'], hint: '빛이 넓게 퍼졌어요.', why: '맞아요!', art: s => energy('small', s ? 1 : 0) },
    ],
    names: ['각의 뜻', '다르게 한 것', '겨울'],
    explain: { q: '<em>남중 고도</em>와 태양 에너지의 관계를 말해 봐요.', wonders: ['태양 전지판은 왜 기울일까?', '지붕의 눈은 어느 쪽이 먼저 녹을까?', '적도는 왜 더울까?'] },
    done: '고도와 에너지의 관계를 알았어요!',
    talk: ['손전등을 곧게, 비스듬히 비추며 빛의 넓이를 견줘 볼까?', '“어느 쪽이 더 밝니?”'],
    limits: ['모형의 온도는 예시예요.', '켜 둔 전등은 뜨거우니 만지지 않아요.'],
  });

  /* ---------- s6215 계절이 변하는 까닭 ---------- */
  const globe = (x, y, tilt, night) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="56" fill="#339af0" stroke="#fff" stroke-width="3"/><path d="M0 -56 a56 56 0 0 ${night > 0 ? 1 : 0} 0 112Z" fill="#0b1f3a" opacity=".7"/><g transform="rotate(${tilt})"><path d="M0 -84 V84" stroke="#ffa8a8" stroke-width="6" ${RJ}/><path d="M-56 0 H56" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/></g><circle cx="${f(Math.cos((-90 + tilt - night * 52) * Math.PI / 180) * 34)}" cy="${f(Math.sin((-90 + tilt - night * 52) * Math.PI / 180) * 34)}" r="9" fill="#ff6b6b" stroke="#fff" stroke-width="3"/></g>`;
  function cause(k, p) {
    const tilted = k === 'tilt', t = tilted ? 23 : 0, q = seg(p, .1, .8), end = p >= .88, a = tilted ? ['약 76°', '약 29°'] : ['약 52°', '약 52°'];
    return svg(`${bg('#14213d')}${Array.from({ length: 30 }, (_, i) => `<circle cx="${f(rnd(i, 780) + 10)}" cy="${f(rnd(i + 40, 480) + 10)}" r="1.8" fill="#adb5bd"/>`).join('')}<ellipse cx="400" cy="270" rx="260" ry="70" fill="none" stroke="#748ffc" stroke-width="3" stroke-dasharray="10 12"/>${sunD(400, 270, 44)}${globe(140, 270, t, -1)}${q > .4 ? globe(660, 270, t, 1) : ''}${chip(140, 160, '6월', 34)}${q > .4 ? chip(660, 160, '12월', 34) : ''}${chip(400, 48, tilted ? '자전축이 기울어진 채 공전' : '자전축이 곧은 채 공전', 32)}${q > .2 ? chip(140, 388, `남중 고도 ${a[0]}`, 30, '#e8590c') : ''}${q > .6 ? chip(660, 388, `남중 고도 ${a[1]}`, 30, '#1c7ed6') : ''}${chip(400, 388, '● 우리나라', 26, '#c92a2a')}${end ? good(tilted ? '남중 고도가 달라져 계절이 생겨요' : '남중 고도가 같아 계절이 안 바뀌어요', 30, 400, 478) : ''}`, tilted ? '자전축이 기울어진 지구의 공전' : '자전축이 곧은 지구의 공전');
  }
  const chain = () => list('계절이 생기는 차례', ['자전축이 기울어진 채 공전', '→ 남중 고도가 달라져요', '→ 받는 에너지와 낮 길이가 달라져요', '→ 기온이 달라져 계절이 생겨요']);
  room({
    id: 's6215',
    hookArt: () => svg(`${bg('#e7f5ff')}<path d="M400 0 V500" stroke="#495057" stroke-width="5" stroke-dasharray="16 12"/>${sunD(200, 130, 40)}<path d="M0 400 H400 V500 H0Z" fill="#69db7c"/><path d="M400 400 H800 V500 H400Z" fill="#f8f9fa"/>${sunD(600, 250, 30)}${chip(200, 300, '여름', 50)}${chip(600, 340, '겨울', 50)}${chip(400, 48, '왜 계절이 바뀔까?', 40)}`, '여름과 겨울 풍경'),
    hook: ['지구는 해마다 여름과 겨울을 되풀이해요. 남중 고도가 <em>달마다 달라지는 까닭</em>은 무엇일까요?', '지구본의 축을 기울였을 때와 곧게 했을 때를 견줘요.'],
    first: { q: '계절이 변하는 <em>가장 큰 까닭</em>은?', opts: ['지구와 태양 사이가 멀어지고 가까워져서', '자전축이 기울어진 채 태양 둘레를 돌아서', '태양이 커졌다 작아져서'] },
    trials: {
      head: '전등 둘레로 지구본을 돌리며 <em>우리나라의 남중 고도</em>를 재요.',
      cases: [
        { k: 'up', btn: '⬆️ 곧은 축', q: '자전축이 <em>곧으면</em> 남중 고도는?', picks: ['위치가 달라도 같아요', '크게 달라져요'], whys: ['빛을 받는 모습이 같아서', '자리가 바뀌니까'], go: '🌍 공전', ms: 5500, play: p => cause('up', p), name: '곧은 축', what: '늘 약 52°', note: '계절 변화 없음' },
        { k: 'tilt', btn: '↗️ 기운 축', q: '자전축이 <em>기울어지면</em>?', picks: ['위치에 따라 달라져요', '늘 같아요'], whys: ['태양 쪽으로 기울 때와 반대일 때가 있어서', '축은 상관없어서'], go: '🌍 공전', ms: 5500, play: p => cause('tilt', p), name: '기운 축', what: '6월 약 76°, 12월 약 29°', note: '계절이 생겨요' },
      ],
      after: '지구의 자전축이 기울어진 채 태양 둘레를 공전하기 때문에 태양의 남중 고도가 달라져요. 그에 따라 같은 넓이가 받는 태양 에너지와 낮의 길이가 달라져 계절이 변해요.',
    },
    concept: {
      cards: ['자전축은 <em>기울어져</em> 있어요.', '기울어진 <em>방향을 지킨 채</em> 공전해요.', '그래서 <em>남중 고도</em>가 달라져요.', '에너지와 낮 길이가 달라져 <em>계절</em>이 생겨요.'],
      art: [() => cause('tilt', 1), () => cause('tilt', 1), () => cause('tilt', .5), () => chain()],
    },
    myth: { say: ['“여름은 지구가 태양에', '가까워져서 생겨.”'], q: '친구의 말은 맞을까요?', right: false, hint: '곧은 축으로 돌았을 때를 떠올려요.', why: '맞아요! 중요한 것은 <em>기울어진 자전축</em>이에요. 거리는 조금밖에 안 변해요.' },
    prac: [
      { q: '계절이 변하는 까닭을 바르게 말한 것은?', opts: ['자전축이 기울어진 채 공전해서', '지구가 자전만 해서', '태양이 움직여서'], hint: '두 가지가 함께 있어야 해요.', why: '맞아요!' },
      { q: '자전축이 <em>곧은</em> 지구라면?', opts: ['계절의 변화가 거의 없어요', '계절이 더 뚜렷해요', '낮과 밤이 없어요'], hint: '남중 고도가 어땠나요?', why: '맞아요!', art: s => cause('up', s ? 1 : 0) },
      { q: '우리나라가 <em>여름</em>일 때 태양의 남중 고도는?', opts: ['일 년 중 높은 편이에요', '일 년 중 가장 낮아요', '늘 같아요'], hint: '6월의 값을 떠올려요.', why: '맞아요!', art: s => cause('tilt', s ? 1 : 0) },
    ],
    names: ['까닭', '곧은 축', '여름의 고도'],
    explain: { q: '계절이 변하는 까닭을 <em>자전축, 남중 고도, 에너지</em>를 넣어 설명해 봐요.', wonders: ['남반구의 12월은?', '자전축이 더 기울면?', '다른 행성에도 계절이 있을까?'] },
    done: '계절이 변하는 까닭을 알았어요!',
    talk: ['귤에 젓가락을 비스듬히 꽂아 전등 둘레를 돌며 이야기해 볼까?', '“우리가 여름일 때 호주는 어떨까?”'],
    limits: ['그림은 옆에서 비스듬히 본 모형이에요. 크기와 거리는 실제 비율이 아니에요.', '지구와 태양의 거리는 1년 동안 조금 달라지지만, 우리나라가 여름일 때 오히려 조금 더 멀어요.'],
  });
})();
