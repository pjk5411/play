/* =========================================================
   과학 탑 4학년 1학기 「물의 상태 변화」 (jaeverse 과학 박재국)
   차시 순서·실험은 미래엔 과학 4-1 지도서(2022 개정) 2단원(176~239쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 무게 숫자는 보기로 정한 값.
   s4121 [4과10-01] 물의 세 가지 상태와 상태 변화의 예 (2·3차시)
   s4122 [4과10-02] 물이 얼 때·얼음이 녹을 때의 무게와 부피 (4~5차시)
   s4123 [4과10-02] 증발과 끓음 (6차시)
   s4124 [4과10-02] 응결 (7차시)
   s4125 [4과10-03] 물의 중요성, 물 모으는 장치 (8~11차시)
   수증기는 눈에 보이지 않음 → 그림의 점선 화살표는 수증기가 가는 방향만 나타냄.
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
  const svg = (body, label) => { const id = 'wt' + (++uid); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const sky = (c = '#eaf6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const table = (y = 410) => `<path d="M0 ${y} H800 V500 H0Z" fill="#e9c795"/><path d="M0 ${y} H800" stroke="#a67c46" stroke-width="6"/>`;
  const talk = (a, b) => svg(`${sky()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const note = (lines, label) => svg(`${sky()}<rect x="60" y="60" width="680" height="380" rx="24" fill="#fff" stroke="#b9d6ec" stroke-width="4"/>${lines.map((t, i) => chip(400, 265 - (lines.length - 1) * 38 + i * 76, t, 44)).join('')}`, label || lines.join(' '));
  // 보이지 않는 수증기가 가는 방향(점선)
  const rise = (x, y1, y2, o = 1) => `<g opacity="${f(o)}" fill="none" stroke="#5b8bb5" stroke-width="7" ${RJ}><path d="M${x} ${y1} C${x - 22} ${f(lerp(y1, y2, .33))} ${x + 22} ${f(lerp(y1, y2, .66))} ${x} ${y2}" stroke-dasharray="3 18"/><path d="M${x - 15} ${y2 + 16} L${x} ${y2} L${x + 15} ${y2 + 16}"/></g>`;
  const drop = (x, y, r) => r <= .5 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${f(r / 10)})"><path d="M0 -13 C5 -6 10 -1 10 3 A10 10 0 0 1 -10 3 C-10 -1 -5 -6 0 -13Z" fill="#8fd0ff" stroke="#2779c4" stroke-width="1.6"/><ellipse cx="-4" cy="3" rx="2.4" ry="3.6" fill="#fff" opacity=".85"/></g>`;
  const ice = (x, y, s = 1, rot = 0) => s <= .02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})" ${RJ}><path d="M-34 -22 Q-36 -34 -24 -34 L22 -36 Q35 -36 35 -24 L36 22 Q36 34 24 34 L-22 36 Q-35 36 -35 24Z" fill="#d8f1ff" fill-opacity=".92" stroke="#6bb2de" stroke-width="3.5"/><path d="M-24 -22 q22 -6 40 -2 M-24 -18 q-4 20 0 38" fill="none" stroke="#fff" stroke-width="6"/><path d="M4 8 l14 14" stroke="#b5ddf4" stroke-width="4"/></g>`;
  const scale = (cx, y, read) => `<g transform="translate(${cx} ${y})" ${RJ}><rect x="-104" y="0" width="208" height="12" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/><path d="M-92 12 H92 L112 66 Q114 74 104 74 H-104 Q-114 74 -112 66Z" fill="#f8fafc" stroke="#64748b" stroke-width="4"/><rect x="-62" y="24" width="124" height="38" rx="7" fill="#1f3b2f"/><text y="53" font-size="30" text-anchor="middle" fill="#9ff0c0">${read}</text></g>`;
  const beaker = (x, y, w, hh, liquid, o = {}) => {
    const L = x - w / 2, lv = o.level == null ? 0 : o.level, top = y - hh, wl = y - lv * hh;
    return `<g ${RJ}>${lv > 0 ? `<path d="M${L + 5} ${f(wl)} H${L + w - 5} V${y - 14} Q${L + w - 5} ${y - 5} ${L + w - 16} ${y - 5} H${L + 16} Q${L + 5} ${y - 5} ${L + 5} ${y - 14}Z" fill="${liquid}" opacity=".78"/><path d="M${L + 5} ${f(wl)} H${L + w - 5}" stroke="#fff" stroke-width="3" opacity=".8"/>` : ''}<path d="M${L - 10} ${top} Q${L} ${top} ${L} ${top + 12} V${y - 16} Q${L} ${y} ${L + 18} ${y} H${L + w - 18} Q${L + w} ${y} ${L + w} ${y - 16} V${top + 4}" fill="none" stroke="#5b93bd" stroke-width="6"/><path d="M${L + 16} ${top + 30} V${y - 30}" stroke="#fff" stroke-width="9" opacity=".65"/>${[.25, .4, .55, .7].map(k => `<path d="M${L + w - 34} ${f(y - hh * k)} h26" stroke="#5b93bd" stroke-width="3"/>`).join('')}</g>`;
  };

  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];

  /* =========================================================
     s4121 물의 세 가지 상태, 상태 변화 [4과10-01]
     ========================================================= */
  if (has('s4121')) {
    const clock = (x, y, t) => `<g transform="translate(${x} ${y})" ${RJ}><circle r="54" fill="#fff" stroke="#475569" stroke-width="7"/>${[0, 90, 180, 270].map(a => `<path d="M0 -44 v8" transform="rotate(${a})" stroke="#94a3b8" stroke-width="4"/>`).join('')}<path d="M0 0 V-34" transform="rotate(${f(t * 720)})" stroke="#1f2937" stroke-width="6"/><path d="M0 0 V-22" transform="rotate(${f(60 + t * 120)})" stroke="#dc2626" stroke-width="7"/><circle r="6" fill="#1f2937"/></g>`;
    const dish = (x, y, body) => `<g transform="translate(${x} ${y})" ${RJ}><ellipse cy="26" rx="230" ry="60" fill="#e6f4ff" stroke="#7fb2d6" stroke-width="5"/><ellipse cy="14" rx="212" ry="50" fill="#f6fbff" stroke="#b4d6ee" stroke-width="3"/>${body}<path d="M-230 26 Q-224 84 0 92 Q224 84 230 26" fill="none" stroke="#7fb2d6" stroke-width="5"/><path d="M-196 54 q40 20 96 26" fill="none" stroke="#fff" stroke-width="7"/></g>`;
    // 접시의 얼음이 시간이 지나 물이 되기
    function melt(p) {
      const t = ease(seg(p, 0, .85)), s = 1 - t;
      const water = `<ellipse cy="18" rx="${f(40 + 150 * t)}" ry="${f(10 + 30 * t)}" fill="#9bd5ff" opacity="${f(.35 + .45 * t)}"/>`;
      return svg(`${sky()}${table()}${dish(400, 320, `${water}${ice(-86, -18 + 30 * t, s, -8)}${ice(6, -34 + 46 * t, s * 1.08, 6)}${ice(92, -12 + 24 * t, s * .95, 14)}`)}${clock(690, 110, p)}${p >= 1 ? chip(400, 80, '얼음이 녹아 물이 되었어요', 38, '#047857') : chip(360, 80, '얼음 접시', 38)}`, '접시 위의 얼음이 시간이 지나며 변함');
    }
    // 색종이에 물 묻히기 / 두었다가 다시 보기
    const paper = (wet, cx = 400) => `<g transform="translate(${cx} 250)" ${RJ}><path d="M-190 -96 L186 -108 L196 98 L-182 108Z" fill="#fb923c" stroke="#c2410c" stroke-width="5"/>${wet > 0 ? `<path d="M40 -103 L186 -108 L196 98 L52 102 q-20 -30 -4 -62 q20 -36 -4 -72 q-18 -36 -4 -71z" fill="#9a3412" opacity="${f(.85 * wet)}"/>` : ''}<path d="M-160 -72 L20 -78" stroke="#fed7aa" stroke-width="10"/></g>`;
    function wetting(p) {
      const d = ease(seg(p, 0, .4)), up = ease(seg(p, .55, 1)), y = 60 + d * 130 - up * 150;
      const soak = seg(p, .3, .6);
      return svg(`${sky()}${paper(soak)}<g transform="translate(540 ${f(y)}) rotate(22)" ${RJ}><rect x="-13" y="-120" width="26" height="90" rx="13" fill="#f472b6" stroke="#be185d" stroke-width="4"/><path d="M-9 -30 H9 L4 40 H-4Z" fill="#e0f2fe" stroke="#64748b" stroke-width="4"/></g>${p > .15 && p < .55 ? drop(522, y + 66, 13) : ''}${p >= 1 ? chip(400, 440, '물 묻은 쪽이 진해졌어요', 38, '#047857') : chip(400, 440, '주황 색종이', 36)}`, '색종이 한쪽에 물을 묻히기');
    }
    function drying(p) {
      const t = ease(seg(p, .08, .9)), a = Math.sin(Math.PI * seg(p, .08, .95));
      return svg(`${sky()}${paper(1 - t)}${[470, 540, 610].map(x => rise(x, 160, 60, a)).join('')}${clock(96, 100, p)}${p >= 1 ? chip(400, 440, '색이 다시 연해졌어요', 38, '#047857') : chip(400, 440, '젖은 색종이', 36)}`, '젖은 색종이를 그대로 두기');
    }
    // 주변의 예: 겨울 호수 / 빙수 / 비 온 뒤 길
    function lake(p) {
      const t = ease(seg(p, .1, .9));
      return svg(`${sky(t > .5 ? '#dbe7f5' : '#eaf6ff')}<path d="M0 270 Q200 200 400 262 T800 250 V500 H0Z" fill="#a7c98a"/><ellipse cx="400" cy="362" rx="300" ry="92" fill="#4aa8e8" stroke="#8b7a55" stroke-width="9"/><g opacity="${f(t)}"><ellipse cx="400" cy="362" rx="295" ry="88" fill="#dff3ff"/><path d="M200 350 l90 -18 M360 396 l80 -30 l60 12 M520 330 l70 26" stroke="#fff" stroke-width="7" fill="none" ${RJ}/></g><g opacity="${f(1 - t)}" stroke="#cdeaff" stroke-width="7" fill="none" ${RJ}><path d="M240 350 q30 -14 60 0 t60 0 M420 390 q30 -14 60 0 t60 0"/></g><g transform="translate(660 92)">${t < .5 ? `<circle r="42" fill="#fcd34d"/>` : `<path d="M14 -40 A42 42 0 1 0 40 14 A34 34 0 0 1 14 -40Z" fill="#fde68a"/>`}</g>${p >= 1 ? chip(400, 462, '호수의 물이 얼었어요', 38, '#047857') : chip(360, 80, '추운 밤의 호수', 38)}`, '추운 밤이 지난 호수');
    }
    function bingsu(p) {
      const t = ease(seg(p, .1, .9)), top = lerp(150, 270, t);
      return svg(`${sky('#fff4ec')}${table()}<g ${RJ}><path d="M260 ${f(top + 20)} Q262 ${f(top - 26)} 306 ${f(top - 22)} Q330 ${f(top - 74 * (1 - t))} 390 ${f(top - 70 * (1 - t))} Q450 ${f(top - 92 * (1 - t))} 486 ${f(top - 32 * (1 - t))} Q540 ${f(top - 30)} 540 ${f(top + 20)} L540 300 H260Z" fill="#f4fbff" stroke="#8fc3e6" stroke-width="5" opacity="${f(1 - t * .75)}"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${292 + (i * 67) % 220}" cy="${f(top - 56 * (1 - t) + (i * 23) % 70)}" r="${3 + i % 3}" fill="#b9dcf4" opacity="${f(1 - t)}"/>`).join('')}<g transform="translate(398 ${f(lerp(top - 66, 352, t))})"><path d="M-46 6 Q-40 -26 -4 -28 Q36 -30 46 4 Q20 16 0 12 Q-24 18 -46 6Z" fill="#8c3b3b" stroke="#5f2424" stroke-width="3"/><circle cx="-18" cy="-8" r="7" fill="#a85050"/><circle cx="6" cy="-14" r="7" fill="#a85050"/><circle cx="22" cy="-2" r="7" fill="#a85050"/><path d="M-6 -30 q4 -20 24 -20 q0 20 -24 20z" fill="#4ade80" stroke="#15803d" stroke-width="3"/></g><path d="M236 278 H564 Q548 372 440 386 L446 398 H354 L360 386 Q252 372 236 278Z" fill="#fdfefe" fill-opacity=".55" stroke="#5b93bd" stroke-width="6"/><path d="M248 ${f(lerp(372, 298, t))} H552 Q530 372 434 381 H366 Q270 372 248 ${f(lerp(372, 298, t))}Z" fill="#9bd5ff" opacity="${f(t * .85)}"/></g>${clock(680, 110, p)}${p >= 1 ? chip(400, 462, '빙수의 얼음이 녹아 물이 됐어요', 36, '#047857') : chip(340, 80, '탁자 위의 빙수', 38)}`, '탁자 위에 둔 빙수');
    }
    function road(p) {
      const t = ease(seg(p, .1, .85)), a = Math.sin(Math.PI * seg(p, .1, .95)), k = 1 - t;
      const puddle = (x, y, rx, ry) => k < .03 ? '' : `<ellipse cx="${x}" cy="${y}" rx="${f(rx * k)}" ry="${f(ry * k)}" fill="#7cc4f5" stroke="#3b8bc9" stroke-width="4"/>`;
      return svg(`${sky()}<g transform="translate(670 92)"><circle r="46" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -62 v-20" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="8" ${RJ}/>`).join('')}</g><path d="M0 250 H800 V500 H0Z" fill="#b6b9c0"/><path d="M0 250 H800" stroke="#8b8f98" stroke-width="7"/><path d="M40 372 H760" stroke="#fff7c2" stroke-width="10" stroke-dasharray="50 42"/>${puddle(230, 320, 140, 34)}${puddle(560, 424, 170, 40)}${rise(230, 280, 160, a)}${rise(530, 390, 210, a)}${rise(610, 390, 210, a)}${p >= 1 ? chip(400, 476, '길의 물이 말랐어요', 38, '#047857') : chip(300, 80, '비 온 뒤의 길', 38)}`, '비가 온 뒤 물웅덩이가 있는 길');
    }
    const three = hi => svg(`${sky()}<g ${RJ}>${[[140, '얼음', '고체'], [400, '물', '액체'], [660, '수증기', '기체']].map(([x, n, s], i) => `<rect x="${x - 112}" y="92" width="224" height="300" rx="22" fill="${hi === i || hi === 3 ? '#fff' : '#f1f5f9'}" stroke="${hi === i || hi === 3 ? '#2a8fd8' : '#cbd5e1'}" stroke-width="${hi === i || hi === 3 ? 8 : 4}"/>${chip(x, 150, n, 42)}${chip(x, 366, s, 34, '#0b63c5')}`).join('')}${ice(140, 250, 1.5, -6)}<path d="M350 214 L362 298 H438 L450 214" fill="none" stroke="#5b93bd" stroke-width="5"/><path d="M355 248 H445 L438 298 H362Z" fill="#7cc4f5"/><g fill="#94b8d8">${[[620, 220], [668, 205], [704, 244], [634, 268], [686, 294], [618, 300], [662, 246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" opacity=".55"/>`).join('')}</g></g>${chip(400, 456, '점은 눈에 안 보이는 수증기를 나타내요', 28, '#51708f')}`, '얼음, 물, 수증기의 세 가지 상태');
    const hookArt = () => svg(`${sky()}${table()}${dish(400, 320, `${ice(-86, -18, 1, -8)}${ice(6, -34, 1.08, 6)}${ice(92, -12, .95, 14)}`)}${chip(400, 80, '얼음을 오래 두면?', 42)}`, '접시에 담긴 얼음 조각');
    const FIRST = ['녹아서 물이 되고 계속 물로 있어요', '물이 됐다가 물도 점점 없어져 보여요', '녹지 않고 그대로 사라져요', '아직 잘 모르겠어요'];
    const KNOW = [
      { k: 'melt', btn: '🧊 얼음 두기', q: '접시의 <em>얼음</em>을 그냥 두면?', picks: [['W', '물이 돼요'], ['I', '얼음 그대로예요']], whys: ['교실은 따뜻해서', '얼음은 단단해서', '냉동실에서 본 적 있어서', '그냥 그럴 것 같아서'], go: '⏱ 기다려 보기', ans: ['W'], ms: 3400, play: melt, result: { name: '얼음 두기', what: '얼음이 물로 변했어요', note: '얼음 → 물' } },
      { k: 'wet', btn: '💧 색종이에 묻히기', q: '녹은 물을 <em>색종이</em>에 묻히면 색은?', picks: [['D', '진해져요'], ['S', '그대로예요']], whys: ['젖으면 색이 달라져서', '물은 색이 없어서', '종이는 안 젖어서', '그냥 그럴 것 같아서'], go: '💧 묻혀 보기', ans: ['D'], ms: 2800, play: wetting, result: { name: '물 묻히기', what: '묻힌 곳의 색이 진해졌어요', note: '물이 종이에 있어요' } },
    ];
    const HARD = [
      { k: 'dry', btn: '⏱ 젖은 색종이 두기', q: '젖은 색종이를 <em>오래</em> 두면?', picks: [['S', '계속 진해요'], ['L', '다시 연해져요']], whys: ['물이 종이 속에 남아서', '물이 공기 중으로 가서', '색이 빠져서', '그냥 그럴 것 같아서'], go: '⏱ 기다려 보기', ans: ['L'], ms: 3600, play: drying, result: { name: '젖은 색종이 두기', what: '색이 다시 연해졌어요', note: '물 → 수증기 (눈에 안 보여요)' } },
    ];
    const EP = [['F', '물 → 얼음'], ['M', '얼음 → 물'], ['V', '물 → 수증기']];
    const EX = [['lake', '🌙 겨울 호수', lake, '추운 밤이 지나면 <em>호수의 물</em>은?', 'F', ['추워서', '더워서', '바람이 불어서'], '호수의 물이 얼었어요'], ['bing', '🍧 빙수', bingsu, '탁자 위에 둔 <em>빙수의 얼음</em>은?', 'M', ['따뜻해서', '추워서', '그릇이 커서'], '얼음이 녹아 물이 됐어요'], ['road', '☀️ 비 온 뒤 길', road, '해가 난 뒤 <em>길 위의 물</em>은?', 'V', ['햇볕을 받아서', '땅이 다 마셔서', '바퀴에 다 묻어서'], '물이 수증기가 됐어요']]
      .map(([k, btn, play, q, a, whys, what]) => ({ k, btn, q, picks: EP, whys: whys.concat('그냥 그럴 것 같아서'), go: '👀 지켜보기', ans: [a], ms: 3400, play, result: { name: btn.replace(/^\S+ /, ''), what, note: EP.find(x => x[0] === a)[1] } }));
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>수증기</em>는 하얗게 눈에 보여.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['색종이의 물이 공기 중으로 갈 때 무언가 보였나요?'], why: '맞아요! <em>수증기는 눈에 보이지 않아요.</em> 주전자에서 보이는 하얀 김은 아주 작은 물방울이에요.', art: s => s ? three(2) : talk('“수증기는', '하얗게 보여.”') },
      { q: '친구가 말해요. “얼음은 물이 되지만, <em>물은 얼음이 될 수 없어</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['겨울 호수는 어땠나요?'], why: '맞아요! 물은 <em>얼음</em>으로도, <em>수증기</em>로도 변할 수 있어요.', art: s => s ? lake(1) : talk('“물은 얼음이', '될 수 없어.”') },
    ];
    const Q_PRAC = [
      { q: '<em>고체</em> 상태의 물은 어느 것일까요?', opts: ['얼음', '물', '수증기'], ans: '얼음', hints: ['모양이 있고 단단한 것은?'], why: '맞아요! <em>얼음</em>은 고체, 물은 액체, 수증기는 기체예요.', art: s => s ? three(0) : note(['얼음 · 물 · 수증기', '모두 물이에요']) },
      { q: '<em>젖은 빨래</em>가 마를 때 일어나는 상태 변화는?', opts: ['물 → 수증기', '물 → 얼음', '얼음 → 물'], ans: '물 → 수증기', hints: ['젖은 색종이를 두었을 때를 떠올려요.'], why: '맞아요! 빨래의 <em>물</em>이 <em>수증기</em>가 되어 공기 중으로 갔어요.', art: s => s ? drying(1) : note(['젖은 빨래를', '널어 두었어요']) },
      { q: '<em>주스를 얼려</em> 얼음과자를 만들 때, 주스 속 물은?', opts: ['물 → 얼음', '물 → 수증기', '얼음 → 물'], ans: '물 → 얼음', hints: ['액체가 단단해졌어요.'], why: '맞아요! 액체인 물이 고체인 <em>얼음</em>으로 변해요.', art: s => s ? three(0) : note(['주스를 냉동실에', '넣었어요']) },
    ];
    window.SROOM.add({
      id: 's4121', labStep: 3, reviewLabel: '🔍 색종이 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 접시에 <em>얼음</em>을 담아 두고 놀다 왔더니 얼음이 안 보여요. 어디로 갔을까?`, sub: '얼음이 변해 가는 길을 따라가 봐요!' }),
        S_.first({ art: hookArt, q: '접시의 얼음은 <em>시간이 지나면</em> 어떻게 될까요?', opts: FIRST }),
        S_.trials({ key: 'know', head: '먼저 <em>얼음</em>을 두고, 녹은 것을 색종이에 묻혀 봐요.', art: k => k === 'wet' ? wetting(0) : k ? melt(0) : hookArt(), thumb: k => thumbOf(k === 'wet' ? wetting(1) : melt(1)), cases: KNOW, after: conclude('얼음은 녹아 물이 되고, 물이 묻은 종이는 색이 진해졌어요.') }),
        S_.trials({ key: 'hard', head: '그런데 <em>젖은 색종이</em>를 그대로 두면 어떻게 될까요?', art: () => drying(0), thumb: () => thumbOf(drying(1)), cases: HARD, after: conclude('색종이의 물이 눈에 보이지 않는 수증기가 되어 공기 중으로 갔어요.') }),
        S_.trials({ key: 'ex', cols: 'c3', head: '우리 <em>주변</em>에서도 물이 변해요. 하나씩 지켜봐요.', art: k => k ? EX.find(c => c.k === k).play(0) : note(['겨울 호수, 빙수,', '비 온 뒤 길']), thumb: k => thumbOf(EX.find(c => c.k === k).play(1)), cases: EX, after: conclude('물은 얼음이 되기도, 수증기가 되기도 하고, 얼음은 다시 물이 돼요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>얼음</em>은 고체예요. 모양이 있고 단단해요.', '<em>물</em>은 액체예요. 담는 그릇에 따라 모양이 달라져요.', '<em>수증기</em>는 기체예요. 눈에 보이지 않지만 공기 중에 있어요.', '물은 얼음·물·수증기로 서로 변해요. 이것을 <em>물의 상태 변화</em>라고 해요.'], art: i => three(i) }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '동생에게 <em>사라진 얼음이 어디로 갔는지</em> 말해 봐요.', wonders: ['수증기는 어디까지 갈까?', '공기 중의 수증기를 다시 물로 만들 수 있을까?', '바닷물도 얼까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물의 세 가지 상태를 알아냈어요!`,
      qNames: { m0: '수증기는 보일까', m1: '물도 얼음이 되나', p0: '고체 상태', p1: '빨래 마르기', p2: '주스 얼리기' },
      preds: predsOf([['know', KNOW], ['hard', HARD], ['ex', EX]]),
      talk: ['얼음 한 조각을 접시에 두고 30분 뒤에 어떻게 될지 먼저 맞혀 볼까?', '“우리 집에서 물이 얼거나 녹는 곳은 어디야?”'],
      limits: ['수증기는 눈에 보이지 않아요. 그림의 점과 점선은 수증기가 있는 곳과 가는 방향을 알려 주려고 그렸어요.', '마른 길의 물은 일부가 땅이나 하수구로 스며들기도 해요.', '그림의 시계는 시간이 흘렀다는 표시일 뿐, 정확한 시간이 아니에요.'],
    });
  }

  /* =========================================================
     s4122 물이 얼 때와 얼음이 녹을 때 [4과10-02]
     ========================================================= */
  if (has('s4122')) {
    const BASE = 392, H0 = 112, H1 = 126; // 시험관 안 물 높이 → 얼음 높이(보이기 좋게 조금 크게)
    // 시험관: (x, by)는 바닥 가운데. hh 내용물 높이, froz 0~1
    const tube = (x, by, hh, froz, marks = []) => {
      const top = by - 236;
      const fill = `M${x - 27} ${f(by - hh)} H${x + 27} V${by - 30} Q${x + 27} ${by - 4} ${x} ${by - 4} Q${x - 27} ${by - 4} ${x - 27} ${by - 30}Z`;
      return `<g ${RJ}><path d="${fill}" fill="#57b6f2"/><path d="${fill}" fill="#e9f7ff" stroke="#8fc3e6" stroke-width="3" opacity="${f(froz)}"/>${froz > .6 ? `<path d="M${x - 14} ${f(by - hh + 16)} l18 20 M${x + 12} ${by - 62} l-20 26" stroke="#b8dcf2" stroke-width="4" fill="none" opacity="${f(froz)}"/>` : ''}<path d="M${x - 31} ${top} V${by - 30} Q${x - 31} ${by} ${x} ${by} Q${x + 31} ${by} ${x + 31} ${by - 30} V${top}" fill="none" stroke="#4d86b3" stroke-width="5"/><rect x="${x - 36}" y="${top - 20}" width="72" height="22" rx="7" fill="#94a3b8" stroke="#475569" stroke-width="4"/><path d="M${x - 19} ${top + 18} V${by - 40}" stroke="#fff" stroke-width="7" opacity=".7"/>${marks.map(([h2, c]) => `<path d="M${x - 31} ${f(by - h2)} h62" stroke="${c}" stroke-width="6"/>`).join('')}</g>`;
    };
    // 소금 섞은 얼음(k='salt') 또는 따뜻한 물(k='warm')이 든 비커
    const bath = k => `${beaker(600, 432, 190, 180, '#ffb4a2', { level: k === 'warm' ? .72 : 0 })}${k === 'salt' ? Array.from({ length: 22 }, (_, i) => ice(530 + (i % 5) * 35, 418 - Math.floor(i / 5) * 30, .42, (i * 47) % 40 - 20)).join('') + Array.from({ length: 16 }, (_, i) => `<circle cx="${524 + (i * 41) % 152}" cy="${300 + (i * 29) % 124}" r="3.5" fill="#fff" stroke="#94a3b8"/>`).join('') : ''}`;
    // 무게 재기: melt=false 얼리기, true 녹이기
    function weigh(melt, p) {
      const toBath = ease(seg(p, .22, .4)), back = ease(seg(p, .72, .9)), ch = ease(seg(p, .42, .68));
      const onScale = ease(seg(p, 0, .12));
      const at = toBath - back, froz = melt ? 1 - ch : ch, hh = melt ? lerp(H1, H0, ch) : lerp(H0, H1, ch);
      const x = lerp(230, 600, at), by = lerp(lerp(BASE - 40, BASE - 6, onScale), 418, at) - Math.sin(Math.PI * at) * 60;
      const read = (p >= .12 && p <= .22) || p >= .9 ? '23.6 g' : '0.0 g';
      const msg = melt ? '녹이기 전과 뒤: 23.6 g 그대로' : '얼기 전과 뒤: 23.6 g 그대로';
      return svg(`${sky()}${table(440)}${scale(230, BASE - 6, read)}${bath(melt ? 'warm' : 'salt')}${tube(x, by, hh, froz)}${chip(600, 470, melt ? '따뜻한 물' : '소금 섞은 얼음', 28)}${p >= .12 && p <= .3 ? chip(230, 80, melt ? '녹이기 전 23.6 g' : '얼기 전 23.6 g', 36, '#0b63c5') : ''}${p >= 1 ? chip(400, 60, msg, 36, '#047857') : ''}`, melt ? '얼음이 든 시험관의 무게를 재고 녹인 뒤 다시 재기' : '물이 든 시험관의 무게를 재고 얼린 뒤 다시 재기');
    }
    // 높이(부피) 보기
    function level(melt, p) {
      const t = ease(seg(p, .15, .85)), froz = melt ? 1 - t : t, hh = melt ? lerp(H1, H0, t) : lerp(H0, H1, t);
      const k = 1.45, H = v => v * k;
      const big = (x, by) => `<g transform="translate(${x} ${by}) scale(${k}) translate(${-x} ${-by})">${tube(x, by, hh, froz)}</g>`;
      const line = (v, c, label, ly) => `<path d="M330 ${f(426 - H(v))} H510" stroke="${c}" stroke-width="5" stroke-dasharray="14 9"/>${chip(628, ly, label, 30, c)}`;
      const first = melt ? line(H1, '#dc2626', '처음 얼음 높이', f(426 - H(H1) + 2)) : line(H0, '#111827', '처음 물 높이', f(426 - H(H0) + 18));
      const last = p >= 1 ? (melt ? line(H0, '#1d4ed8', '녹은 물 높이', f(426 - H(H0) + 30)) : line(H1, '#dc2626', '얼음 높이', f(426 - H(H1) - 10))) : '';
      return svg(`${sky()}${table(440)}${big(400, 426)}${first}${last}${chip(150, 240, melt ? (p >= 1 ? '물' : p > .1 ? '녹는 중' : '얼음') : (p >= 1 ? '얼음' : p > .1 ? '어는 중' : '물'), 36)}${p >= 1 ? chip(400, 484, melt ? '높이가 낮아졌어요' : '높이가 높아졌어요', 36, '#047857') : ''}`, melt ? '얼음이 녹을 때 시험관 안의 높이' : '물이 얼 때 시험관 안의 높이');
    }
    // 병: full 물을 가득 채운 병. p=1 이면 빵빵하게
    const bottle = (x, froz, label) => {
      const b = 26 * froz;
      const d = `M${x - 34} 96 H${x + 34} V130 Q${x + 92} 160 ${x + 90} 210 C${f(x + 90 + b)} 270 ${f(x + 90 + b)} 340 ${x + 88} 392 Q${x + 86} 420 ${x + 52} 420 H${x - 52} Q${x - 86} 420 ${x - 88} 392 C${f(x - 90 - b)} 340 ${f(x - 90 - b)} 270 ${x - 90} 210 Q${x - 92} 160 ${x - 34} 130Z`;
      return `<g ${RJ}><path d="${d}" fill="#8fd0ff"/><path d="${d}" fill="#eef9ff" opacity="${f(froz)}"/><path d="${d}" fill="none" stroke="#4d86b3" stroke-width="7"/><rect x="${x - 40}" y="68" width="80" height="34" rx="9" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/><path d="M${x - 62} 200 Q${x - 70} 300 ${x - 60} 385" stroke="#fff" stroke-width="12" fill="none" opacity=".75"/>${froz > .5 ? `<path d="M${x - 20} 230 l34 30 l-18 34 M${x + 30} 320 l-30 34" stroke="#b8dcf2" stroke-width="5" fill="none"/>` : ''}</g>${label ? chip(x, 462, label, 34) : ''}`;
    };
    const bulge = () => svg(`${sky()}${bottle(230, 0, '넣기 전')}${bottle(570, 1, '얼린 뒤')}`, '물을 가득 넣은 병을 얼리기 전과 뒤');
    const pipe = s => svg(`${sky('#dbe7f5')}<g ${RJ}><rect x="40" y="200" width="720" height="110" rx="20" fill="#cbd5e1" stroke="#64748b" stroke-width="7"/><rect x="70" y="228" width="660" height="54" rx="12" fill="${s ? '#eef9ff' : '#8fd0ff'}"/><path d="M60 214 H740" stroke="#fff" stroke-width="9" opacity=".7"/>${s ? `<path d="M372 196 l20 32 l-16 22 l26 30 l-10 34" fill="none" stroke="#334155" stroke-width="9"/>${[[180, 90], [620, 80], [500, 420], [260, 420]].map(([x, y]) => `<path d="M${x - 24} ${y} h48 M${x} ${y - 24} v48 M${x - 17} ${y - 17} l34 34 M${x + 17} ${y - 17} l-34 34" stroke="#7fb2d6" stroke-width="6"/>`).join('')}` : ''}</g>${chip(400, 462, s ? '물이 얼며 부피가 늘어나 금이 가요' : '겨울밤의 수도관', 36)}`, s ? '얼어서 금이 간 수도관' : '물이 든 수도관');
    const hookArt = () => svg(`${sky()}${bottle(400, 0, '')}${chip(160, 150, '물을 가득', 34)}${chip(650, 300, '냉동실에 쏙', 34)}`, '물을 가득 채운 병');
    const FIRST = ['무게도 부피도 늘어나요', '무게는 그대로이고 부피만 늘어나요', '무게도 부피도 그대로예요', '아직 잘 모르겠어요'];
    const WP = [['U', '늘어나요'], ['S', '그대로예요'], ['D', '줄어들어요']];
    const WW = ['얼음은 단단해서', '물의 양은 그대로라서', '차가워져서', '그냥 그럴 것 같아서'];
    const HW = ['얼음이 자리를 더 차지해서', '물의 양은 그대로라서', '차가우면 줄어서', '그냥 그럴 것 같아서'];
    const FREEZE = [
      { k: 'w', btn: '⚖️ 무게', q: '물이 <em>얼면 무게</em>는?', picks: WP, whys: WW, go: '❄️ 재고 얼리기', ans: ['S'], ms: 7000, play: p => weigh(false, p), result: { name: '얼 때 무게', what: '변하지 않았어요', note: '23.6 g → 23.6 g' } },
      { k: 'v', btn: '📏 부피', q: '물이 <em>얼면 시험관 속 높이</em>는?', picks: WP, whys: HW, go: '❄️ 얼려 보기', ans: ['U'], ms: 3600, play: p => level(false, p), result: { name: '얼 때 부피', what: '늘어났어요', note: '높이가 올라갔어요' } },
    ];
    const MELT = [
      { k: 'w', btn: '⚖️ 무게', q: '얼음이 <em>녹으면 무게</em>는?', picks: WP, whys: ['녹으면 가벼워져서', '물의 양은 그대로라서', '녹으면 무거워져서', '그냥 그럴 것 같아서'], go: '♨️ 재고 녹이기', ans: ['S'], ms: 7000, play: p => weigh(true, p), result: { name: '녹을 때 무게', what: '변하지 않았어요', note: '23.6 g → 23.6 g' } },
      { k: 'v', btn: '📏 부피', q: '얼음이 <em>녹으면 시험관 속 높이</em>는?', picks: WP, whys: ['늘었던 부피가 돌아와서', '물은 퍼져서', '물의 양은 그대로라서', '그냥 그럴 것 같아서'], go: '♨️ 녹여 보기', ans: ['D'], ms: 3600, play: p => level(true, p), result: { name: '녹을 때 부피', what: '줄어들었어요', note: '처음 물 높이로 돌아왔어요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “얼음은 부피가 커졌으니까 <em>더 무거워졌어</em>.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['저울의 숫자는 어땠나요?'], why: '맞아요! 물의 양은 그대로라서 <em>무게는 변하지 않아요</em>. 자리(부피)만 더 차지해요.', art: s => s ? weigh(false, 1) : talk('“커졌으니까', '더 무거워.”') },
    ];
    const Q_PRAC = [
      { q: '무게가 <em>20 g</em>인 물이 든 통을 얼렸어요. 얼린 뒤 무게는?', opts: ['20 g', '20 g보다 무거워요', '20 g보다 가벼워요'], ans: '20 g', hints: ['시험관 실험에서 저울 숫자는?'], why: '맞아요! 물이 얼 때 <em>무게는 그대로</em>예요. (겉에 새로 묻는 물이 없을 때)', art: () => note(['물 20 g', '→ 냉동실 →', '얼음 ? g']) },
      { q: '추운 겨울에 <em>수도관이 터지는</em> 까닭은?', opts: ['물이 얼 때 부피가 늘어나서', '물이 얼 때 무거워져서', '얼음이 물을 밀어내서'], ans: '물이 얼 때 부피가 늘어나서', hints: ['얼린 시험관의 높이는 어떻게 됐나요?'], why: '맞아요! 관 속 물이 얼며 <em>부피가 늘어나</em> 관을 밀어서 금이 가요.', art: s => pipe(s) },
      { q: '얼린 병을 녹이기 전에 <em>겉의 물기를 닦고</em> 무게를 재는 까닭은?', opts: ['겉에 묻은 물까지 재지 않으려고', '병이 미끄러워지라고', '얼음이 빨리 녹으라고'], ans: '겉에 묻은 물까지 재지 않으려고', hints: ['저울은 겉에 묻은 것도 함께 재요.'], why: '맞아요! 겉에 묻은 물이 있으면 그만큼 <em>더 무겁게</em> 나와요.', art: s => weigh(true, s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's4122', labStep: 2, reviewLabel: '🔍 얼리기 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 물을 <em>가득</em> 채운 병을 냉동실에 넣었더니 다음 날 병이 빵빵해졌어요. 무슨 일일까?`, sub: '물이 얼 때 무게와 크기를 재 봐요!' }),
        S_.first({ art: hookArt, q: '물이 <em>얼면</em> 무게와 부피는 어떻게 될까요?', opts: FIRST }),
        S_.trials({ key: 'freeze', head: '시험관의 물을 <em>얼리며</em> 무게와 높이를 살펴봐요.', art: k => k === 'v' ? level(false, 0) : weigh(false, 0), thumb: k => thumbOf(k === 'v' ? level(false, 1) : weigh(false, 1)), cases: FREEZE, after: conclude('물이 얼 때 무게는 그대로이고, 부피는 늘어났어요.') }),
        S_.trials({ key: 'melt', head: '이번에는 그 <em>얼음을 녹여</em> 봐요.', art: k => k === 'v' ? level(true, 0) : weigh(true, 0), thumb: k => thumbOf(k === 'v' ? level(true, 1) : weigh(true, 1)), cases: MELT, after: conclude('얼음이 녹을 때 무게는 그대로이고, 부피는 다시 줄었어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물이 <em>얼 때 부피</em>는 늘어나요.', '물이 얼거나 얼음이 녹아도 <em>무게</em>는 변하지 않아요.', '얼음이 <em>녹을 때 부피</em>는 줄어서, 처음 물만큼 돼요.', '그래서 가득 채워 얼린 병은 <em>빵빵해지고</em>, 겨울에 수도관이 터지기도 해요.'], art: i => [level(false, 1), weigh(false, 1), level(true, 1), bulge()][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: bulge, opts: FIRST, q: '<em>빵빵해진 병의 비밀</em>을 동생에게 설명해 봐요.', wonders: ['뚜껑을 열고 얼리면 어떻게 될까?', '얼음은 왜 물에 뜰까?', '다른 액체도 얼면 커질까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 얼면 커지는 물의 비밀을 풀었어요!`,
      qNames: { m0: '커지면 무거울까', p0: '얼린 뒤 무게', p1: '수도관', p2: '물기를 닦는 까닭' },
      preds: predsOf([['freeze', FREEZE], ['melt', MELT]]),
      talk: ['페트병에 물을 조금 남기고 높이를 표시한 뒤 얼려서 함께 비교해 볼까?', '“얼렸을 때 달라진 것과 그대로인 것은 뭐였어?”'],
      limits: ['23.6 g은 보기로 정한 무게예요. 시험관 안 높이 변화는 잘 보이게 그렸어요.', '집에서 해 볼 때는 유리병을 얼리지 않게 해 주세요. 깨질 수 있어요.', '소금을 섞은 얼음은 아주 차가우니 맨손으로 만지지 않아요.'],
    });
  }

  /* =========================================================
     s4123 증발과 끓음 [4과10-02]
     ========================================================= */
  if (has('s4123')) {
    const petri = body => `<g ${RJ}><rect x="120" y="250" width="560" height="190" rx="18" fill="#3f4b5e"/><ellipse cx="400" cy="350" rx="210" ry="66" fill="#fff" fill-opacity=".12" stroke="#cfe8fa" stroke-width="6"/>${body}<path d="M190 366 Q200 414 400 420 Q600 414 610 366" fill="none" stroke="#cfe8fa" stroke-width="5"/></g>`;
    function evap(p) {
      const t = ease(seg(p, .1, .9)), k = 1 - t, a = Math.sin(Math.PI * seg(p, .08, .95));
      const trace = `<ellipse cx="400" cy="350" rx="92" ry="26" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="7 9" opacity="${f(t)}"/>`;
      const water = k < .03 ? '' : `<ellipse cx="400" cy="${f(350 - 10 * k)}" rx="${f(92 * Math.sqrt(k))}" ry="${f(28 * Math.sqrt(k))}" fill="#7cc4f5" stroke="#cfeaff" stroke-width="4"/><ellipse cx="${f(400 - 32 * Math.sqrt(k))}" cy="${f(344 - 12 * k)}" rx="${f(22 * k)}" ry="${f(7 * k)}" fill="#fff" opacity=".85"/>`;
      return svg(`${sky()}${petri(trace + water)}${[350, 400, 450].map((x, i) => rise(x, 310, 110 + (i % 2) * 24, a)).join('')}<g transform="translate(690 100)" ${RJ}><circle r="54" fill="#fff" stroke="#475569" stroke-width="7"/><path d="M0 0 V-34" transform="rotate(${f(p * 720)})" stroke="#1f2937" stroke-width="6"/><path d="M0 0 V-22" transform="rotate(${f(60 + p * 120)})" stroke="#dc2626" stroke-width="7"/></g>${p >= 1 ? chip(400, 476, '물이 거의 남지 않았어요', 36, '#047857') : chip(400, 80, '접시 위 물 한 방울', 38)}`, '페트리접시에 떨어뜨린 물 한 방울');
    }
    const burner = on => `<g ${RJ}><ellipse cx="400" cy="408" rx="180" ry="20" fill="#475569" stroke="#1f2937" stroke-width="5"/><ellipse cx="400" cy="405" rx="138" ry="10" fill="${on ? '#f97316' : '#64748b'}"/><path d="M220 408 V446 Q222 462 244 462 H556 Q578 462 580 446 V408" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><circle cx="520" cy="440" r="13" fill="${on ? '#ef4444' : '#64748b'}"/></g>`;
    // mode 'where': 기포 위치, 'level': 높이 변화
    function boil(mode, p) {
      const heat = seg(p, 0, .15), bub = seg(p, .15, .35), end = p >= 1;
      const lost = ease(seg(p, .3, .95)), top = lerp(214, 270, lost), wob = !end && p > .35 ? 7 : 0;
      const phase = p * 9;
      const water = `M286 ${f(top)} q28 ${-wob} 56 0 t58 0 t57 0 t57 0 V386 Q514 400 498 400 H302 Q286 400 286 386Z`;
      const bubbles = bub > 0 && !end ? Array.from({ length: 18 }, (_, i) => { const u = (phase + i * .137) % 1, x = 306 + (i * 53) % 188 + Math.sin(u * 9 + i) * 7, y = lerp(392, top + 8, u), r = (3 + u * 13) * bub * (i % 3 ? 1 : .6); return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#f4fbff" fill-opacity=".85" stroke="#2779c4" stroke-width="2.5"/>`; }).join('') : '';
      const steam = bub > 0 && !end ? [330, 400, 470].map((x, i) => { const dy = ((phase * .5 + i * .33) % 1) * 50; return `<path d="M${x} ${f(130 - dy)} c-26 -14 -4 -34 8 -26 c6 -20 36 -10 28 8 c18 4 12 28 -8 24 c-6 14 -26 10 -28 -6Z" fill="#fff" opacity="${f(.85 * bub * (1 - dy / 70))}"/>`; }).join('') : '';
      const mark = `<path d="M270 214 H530" stroke="#111827" stroke-width="5" stroke-dasharray="12 8"/>${chip(160, 222, '처음 높이', 30)}`;
      const pebbles = [[350, 392], [392, 396], [430, 391], [468, 395]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#c08457" stroke="#7c4a1e" stroke-width="2"/>`).join('');
      const msg = mode === 'where' ? '물속에서도 큰 기포가 올라왔어요' : '처음보다 낮아졌어요';
      return svg(`${sky()}${burner(heat > 0 && !end)}<path d="${water}" fill="#7cc4f5" opacity=".72"/>${pebbles}${bubbles}<g ${RJ}><path d="M270 140 Q282 140 282 154 V386 Q282 404 304 404 H496 Q518 404 518 386 V142" fill="none" stroke="#4d86b3" stroke-width="7"/><path d="M298 170 V372" stroke="#fff" stroke-width="10" opacity=".6"/></g>${steam}${end && mode === 'where' ? [[340, 330, 13], [420, 300, 17], [462, 356, 12], [386, 258, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4fbff" fill-opacity=".85" stroke="#2779c4" stroke-width="3"/>`).join('') : ''}${mark}${end ? chip(400, 60, msg, 36, '#047857') : p > 0 ? chip(670, 250, '가열 중', 32, '#b91c1c') : chip(670, 250, '끓임쪽', 32)}`, '가열 장치 위 비커의 물을 끓이기');
    }
    const cloth = dry => `<g ${RJ}><path d="M292 140 Q330 168 368 140 L374 134 Q400 148 426 134 L432 140 Q470 168 508 140 L596 186 L560 262 L512 242 L516 402 Q400 420 284 402 L288 242 L240 262 L204 186Z" transform="translate(0 0)" fill="${dry ? '#fbbf24' : '#b45309'}" stroke="#92400e" stroke-width="6"/><path d="M368 140 Q400 184 432 140" fill="none" stroke="#92400e" stroke-width="6"/><path d="M322 280 Q318 340 324 384" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/></g>`;
    const line_ = () => `<path d="M60 118 Q400 156 740 118" fill="none" stroke="#64748b" stroke-width="7"/>${[300, 500].map(x => `<rect x="${x - 9}" y="116" width="18" height="48" rx="6" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>`).join('')}`;
    const laundry = dry => svg(`${sky()}${cloth(dry)}${line_()}${dry ? '' : [252, 372, 440, 548].map((x, i) => drop(x, 424 + (i % 2) * 10, 11)).join('')}${chip(400, 486, dry ? '뽀송뽀송' : '흠뻑 젖은 옷', 34)}`, dry ? '마른 옷' : '빨랫줄의 젖은 옷');
    const hookArt = () => laundry(false);
    const FIRST = ['옷 속 깊이 숨었어요', '수증기가 되어 공기 중으로 갔어요', '그냥 없어졌어요', '아직 잘 모르겠어요'];
    const EVAP = [
      { k: 'drop', btn: '💧 물 한 방울 두기', q: '접시의 <em>물 한 방울</em>을 그냥 두면? (불은 없어요)', picks: [['S', '그대로 있어요'], ['G', '점점 줄어들어요']], whys: ['불이 없으면 안 변해서', '공기 중으로 조금씩 가서', '접시가 마셔서', '그냥 그럴 것 같아서'], go: '⏱ 기다려 보기', ans: ['G'], ms: 3800, play: evap, result: { name: '물 한 방울', what: '점점 줄어 거의 남지 않았어요', note: '물 → 수증기 (표면에서 천천히)' } },
    ];
    const BOIL = [
      { k: 'where', btn: '🫧 기포 살피기', q: '비커의 물을 <em>끓이면</em> 어디에서 변화가 생길까?', picks: [['T', '물 표면에서만'], ['A', '물속에서도']], whys: ['공기랑 닿는 곳이라서', '아래에서 뜨거워져서', '컵 속 공기 때문에', '그냥 그럴 것 같아서'], go: '🔥 끓여 보기', ans: ['A'], ms: 5200, play: p => boil('where', p), result: { name: '끓을 때 기포', what: '물속에 기포가 생겨 위에서 터졌어요', note: '큰 기포 속은 수증기' } },
      { k: 'level', btn: '📏 높이 보기', q: '한참 끓인 뒤 <em>물의 높이</em>는?', picks: [['S', '처음과 같아요'], ['D', '낮아져요'], ['U', '높아져요']], whys: ['물이 수증기로 가서', '끓으면 부풀어서', '비커가 막아 줘서', '그냥 그럴 것 같아서'], go: '🔥 끓여 보기', ans: ['D'], ms: 5200, play: p => boil('level', p), result: { name: '끓인 뒤 높이', what: '처음보다 낮아졌어요', note: '물 → 수증기' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “물은 <em>끓여야만</em> 수증기가 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['접시의 물 한 방울은 끓였나요?'], why: '맞아요! 끓이지 않아도 물 표면에서 수증기가 돼요. 이것이 <em>증발</em>이에요.', art: s => s ? evap(1) : talk('“끓여야만', '수증기가 돼.”') },
      { q: '친구가 말해요. “끓을 때 올라오는 큰 기포는 <em>비커에 있던 공기</em>야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['기포가 계속 나오는 동안 물의 높이는 어떻게 됐나요?'], why: '맞아요! 큰 기포는 물속에서 물이 <em>수증기</em>로 변한 거예요. 그래서 물이 줄어요.', art: s => s ? boil('where', 1) : talk('“큰 기포는', '공기야.”') },
    ];
    const Q_PRAC = [
      { q: '다음 중 <em>증발</em>의 예는?', opts: ['젖은 머리카락이 말라요', '주전자 물이 펄펄 끓어요', '냉동실 물이 얼어요'], ans: '젖은 머리카락이 말라요', hints: ['불 없이 표면에서 천천히 변하는 것은?'], why: '맞아요! 머리카락 표면의 물이 천천히 <em>수증기</em>가 돼요.', art: () => note(['증발 · 끓음 · 얼기', '어느 것일까?']) },
      { q: '<em>증발과 끓음</em>의 같은 점은?', opts: ['물이 수증기로 변해요', '물속에서 기포가 올라와요', '물이 얼음으로 변해요'], ans: '물이 수증기로 변해요', hints: ['두 실험 모두 물이 줄었어요. 어디로 갔을까요?'], why: '맞아요! 둘 다 <em>물 → 수증기</em>예요. 끓음은 물속에서도 일어나서 훨씬 빨리 줄어요.', art: s => s ? boil('level', 1) : note(['증발  ·  끓음', '같은 점은?']) },
      { q: '물을 담은 접시를 저울에 올려 <em>며칠</em> 두었어요. 물이 다 없어지면 저울의 숫자는?', opts: ['줄어들어요', '그대로예요', '늘어나요'], ans: '줄어들어요', hints: ['수증기가 된 물은 접시에 남아 있나요?'], why: '맞아요! 물이 수증기가 되어 <em>접시를 떠났으니</em> 그만큼 가벼워져요.', art: s => s ? evap(1) : evap(0) },
    ];
    window.SROOM.add({
      id: 's4123', labStep: 3, reviewLabel: '🔍 끓이기 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 흠뻑 젖은 옷을 널어 두었더니 <em>뽀송뽀송</em>해졌어요. 그 많던 물은 어디로 갔을까?`, sub: '그냥 둘 때와 끓일 때를 견주어 봐요!' }),
        S_.first({ art: hookArt, q: '젖은 옷의 <em>물</em>은 어디로 갔을까요?', opts: FIRST }),
        S_.trials({ key: 'evap', head: '먼저 물 한 방울을 <em>그냥 두어</em> 봐요.', art: () => evap(0), thumb: () => thumbOf(evap(1)), cases: EVAP, after: conclude('불을 켜지 않아도 물은 조금씩 수증기가 되었어요. 이것을 증발이라고 해요.') }),
        S_.trials({ key: 'boil', head: '이번에는 물을 <em>가열</em>해 봐요. 가열 장치는 꼭 어른과 함께 써요.', art: k => boil(k || 'where', 0), thumb: k => thumbOf(boil(k, 1)), cases: BOIL, after: conclude('끓을 때는 물 표면과 물속에서 물이 수증기로 변해, 물이 빨리 줄어요. 이것을 끓음이라고 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>증발</em>은 물 표면에서 물이 수증기로 변하는 거예요.', '<em>끓음</em>은 물 표면뿐 아니라 <em>물속에서도</em> 수증기로 변하는 거예요.', '둘 다 <em>물 → 수증기</em>예요.', '끓을 때는 증발할 때보다 물이 <em>훨씬 빨리</em> 줄어요.'], art: i => [evap(.5), boil('where', 1), laundry(true), boil('level', 1)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => laundry(true), opts: FIRST, q: '<em>젖은 옷이 마른 까닭</em>을 동생에게 설명해 봐요.', wonders: ['빨래는 언제 더 빨리 마를까?', '바닷물을 말리면 무엇이 남을까?', '끓는 물은 왜 뜨거울까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 증발과 끓음을 가려냈어요!`,
      qNames: { m0: '끓여야만?', m1: '기포의 정체', p0: '증발의 예', p1: '같은 점', p2: '저울 숫자' },
      preds: predsOf([['evap', EVAP], ['boil', BOIL]]),
      talk: ['젖은 손수건을 햇볕과 그늘에 널고 어느 쪽이 먼저 마를지 맞혀 볼까?', '“증발과 끓음은 뭐가 같고 뭐가 달랐어?”'],
      limits: ['수증기는 눈에 보이지 않아요. 끓는 물 위의 하얀 김은 아주 작은 물방울이에요.', '처음 데울 때 생기는 작은 기포에는 물에 녹아 있던 공기가 많아요. 펄펄 끓을 때의 큰 기포가 수증기예요.', '끓는 물과 가열 장치는 아주 뜨거워요. 어른과 함께해야 해요.'],
    });
  }

  /* =========================================================
     s4124 응결 [4과10-02]
     ========================================================= */
  if (has('s4124')) {
    // 컵: cx 가운데. iceOn 얼음, fill 물 색, dew 0~1 겉의 물방울
    const DEW = [[-86, 205], [-68, 262], [-92, 318], [-62, 352], [-90, 248], [-74, 300], [84, 214], [66, 276], [92, 332], [70, 362], [88, 258], [74, 196], [-52, 224], [54, 236], [-40, 372], [44, 330], [-78, 182], [96, 296]];
    const cup = (cx, o) => `<g ${RJ}><ellipse cx="${cx}" cy="400" rx="150" ry="22" fill="#e6f4ff" stroke="#7fb2d6" stroke-width="4"/><path d="M${cx - 96} 170 H${cx + 96} L${cx + 84} 378 Q${cx + 82} 392 ${cx + 66} 392 H${cx - 66} Q${cx - 82} 392 ${cx - 84} 378Z" fill="${o.fill}" opacity=".72"/>${o.ice ? [[-44, 198, -12], [12, 190, 9], [48, 222, -6], [-14, 238, 14], [-52, 268, 4], [34, 276, -14]].map(([dx, y, r]) => ice(cx + dx, y, .72, r)).join('') : ''}<path d="M${cx - 102} 130 L${cx - 86} 382 Q${cx - 84} 398 ${cx - 66} 398 H${cx + 66} Q${cx + 84} 398 ${cx + 86} 382 L${cx + 102} 130" fill="none" stroke="#4d86b3" stroke-width="7"/><path d="M${cx - 74} 160 L${cx - 62} 362" stroke="#fff" stroke-width="12" opacity=".55"/>${o.dew > 0 ? DEW.map(([dx, y], i) => { if (o.wiped && dx < -50 && y > 225 && y < 345) return ''; const g = seg(o.dew, (i % 6) * .09, (i % 6) * .09 + .5); const run = i % 7 === 2 ? seg(o.dew, .75, 1) * 46 : 0; return drop(cx + dx, y + run, g * (7 + (i % 3) * 2.5)); }).join('') : ''}${o.dew > .85 ? `<ellipse cx="${cx - 98}" cy="399" rx="${f(34 * seg(o.dew, .85, 1))}" ry="6" fill="#8fd0ff"/><ellipse cx="${cx + 100}" cy="401" rx="${f(26 * seg(o.dew, .85, 1))}" ry="5" fill="#8fd0ff"/>` : ''}</g>`;
    const GREEN = '#22c55e';
    const tissue = (x, y, wet) => `<g transform="translate(${f(x)} ${f(y)}) rotate(-8) scale(1.35)" ${RJ}><path d="M-60 -52 L56 -60 L66 44 L-52 58Z" fill="#fff" stroke="#94a3b8" stroke-width="4"/><path d="M-40 -28 L40 -34" stroke="#e2e8f0" stroke-width="4"/>${wet ? '<ellipse cx="-12" cy="8" rx="30" ry="24" fill="#b6c2d1" opacity=".75"/>' : ''}</g>`;
    // 초록 물 + 얼음 컵에 물방울 → 휴지로 닦기
    function dye(p) {
      const dew = seg(p, .05, .6), wipe = ease(seg(p, .62, .85)), show_ = seg(p, .85, 1);
      const tx = p < .85 ? lerp(120, 300, wipe) : lerp(276, 630, ease(show_));
      return svg(`${sky()}${table()}${cup(360, { fill: GREEN, ice: true, dew, wiped: wipe > .9 })}${p > .6 ? tissue(tx, p < .85 ? 290 : lerp(290, 220, show_), wipe > .7) : ''}${p >= 1 ? chip(620, 130, '휴지에 색이 없어요', 34, '#047857') : chip(400, 80, '초록 물 + 얼음', 38)}`, '초록색 얼음물 컵의 바깥면을 휴지로 닦기');
    }
    function temp(k, p) {
      const cold = k === 'cold';
      return svg(`${sky()}${table()}${cup(360, { fill: '#7cc4f5', ice: cold, dew: cold ? seg(p, .05, .9) : 0 })}<g transform="translate(650 250)" ${RJ}><circle r="54" fill="#fff" stroke="#475569" stroke-width="7"/><path d="M0 0 V-34" transform="rotate(${f(p * 720)})" stroke="#1f2937" stroke-width="6"/><path d="M0 0 V-22" transform="rotate(${f(60 + p * 120)})" stroke="#dc2626" stroke-width="7"/></g>${p >= 1 ? chip(400, 466, cold ? '바깥면에 물방울이 맺혔어요' : '바깥면이 그대로예요', 36, cold ? '#047857' : '#b45309') : chip(400, 80, cold ? '얼음을 넣은 컵' : '얼음 없는 미지근한 컵', 36)}`, cold ? '얼음이 든 컵을 두기' : '얼음이 없는 컵을 두기');
    }
    const how = s => svg(`${sky()}${table()}${cup(440, { fill: '#7cc4f5', ice: true, dew: s })}<g fill="#94b8d8">${[[96, 160], [150, 226], [108, 300], [196, 170], [220, 290], [678, 176], [720, 250], [660, 320], [610, 130], [170, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" opacity=".6"/>`).join('')}</g><g fill="none" stroke="#5b8bb5" stroke-width="6" ${RJ}>${[[212, 232, 316, 240], [668, 250, 568, 250]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke-dasharray="3 16"/><path d="M${x2 + (x1 < x2 ? -16 : 16)} ${y2 - 13} L${x2} ${y2} L${x2 + (x1 < x2 ? -16 : 16)} ${y2 + 13}"/>`).join('')}</g>${chip(146, 380, '공기 중 수증기', 30, '#51708f')}${chip(440, 82, '차가운 컵에 닿으면?', 36)}`, '공기 중의 수증기가 차가운 컵에 닿음');
    const glasses = fog => svg(`${sky('#fff4ec')}<g ${RJ}><path d="M150 200 Q150 170 190 170 H330 Q372 170 370 214 Q362 320 262 320 Q158 320 150 200Z M430 214 Q428 170 470 170 H610 Q650 170 650 200 Q642 320 538 320 Q438 320 430 214Z" fill="${fog ? '#e8eef5' : '#dbeeff'}" stroke="#334155" stroke-width="14"/><path d="M370 206 Q400 180 430 206 M150 196 L84 160 M650 196 L716 160" fill="none" stroke="#334155" stroke-width="12"/>${fog ? Array.from({ length: 34 }, (_, i) => `<circle cx="${(i % 2 ? 190 : 470) + (i * 37) % 140}" cy="${196 + (i * 29) % 96}" r="${3 + (i % 3) * 1.6}" fill="#fff" stroke="#8fa9c2" stroke-width="1.5"/>`).join('') : '<path d="M190 200 l60 80 M480 200 l60 80" stroke="#fff" stroke-width="14"/>'}</g>${chip(400, 430, fog ? '뿌옇게 서린 것은 작은 물방울' : '안경', 36)}`, fog ? '김이 서린 안경' : '맑은 안경');
    const hookArt = () => svg(`${sky('#fff4ec')}${table()}${cup(360, { fill: GREEN, ice: true, dew: 1 })}${chip(650, 180, '더운 여름날', 34)}${chip(400, 66, '컵 겉의 물방울은 어디서?', 38)}`, '바깥면에 물방울이 맺힌 초록색 얼음 음료 컵');
    const FIRST = ['컵 속 물이 새어 나왔어요', '공기 중의 수증기가 물이 됐어요', '컵이 땀을 흘린 거예요', '아직 잘 모르겠어요'];
    const DYE = [
      { k: 'wipe', btn: '🧻 휴지로 닦기', q: '<em>초록 물</em>이 든 차가운 컵의 겉을 휴지로 닦으면, 휴지는?', picks: [['G', '초록색이 묻어요'], ['C', '색 없는 물이 묻어요']], whys: ['컵 속 물이 나온 거라서', '컵 속 물이 아니라서', '휴지가 물들어서', '그냥 그럴 것 같아서'], go: '🧻 닦아 보기', ans: ['C'], ms: 6000, play: dye, result: { name: '휴지로 닦기', what: '색이 없는 물이었어요', note: '컵 속에서 샌 것이 아니에요' } },
    ];
    const DP = [['Y', '물방울이 생겨요'], ['N', '안 생겨요']];
    const TEMP = [
      { k: 'cold', btn: '🧊 차가운 컵', q: '<em>얼음을 넣은 컵</em>을 두면 겉은?', picks: DP, whys: ['차가워서', '물이 새서', '공기에 수증기가 있어서', '그냥 그럴 것 같아서'], go: '⏱ 두어 보기', ans: ['Y'], ms: 3600, play: p => temp('cold', p), result: { name: '차가운 컵', what: '물방울이 맺혔어요', note: '수증기 → 물' } },
      { k: 'room', btn: '🥛 미지근한 컵', q: '<em>얼음 없이 미지근한 물</em>만 담은 컵의 겉은?', picks: DP, whys: ['차갑지 않아서', '물이 들어 있어서', '공기에 수증기가 있어서', '그냥 그럴 것 같아서'], go: '⏱ 두어 보기', ans: ['N'], ms: 3600, play: p => temp('room', p), result: { name: '미지근한 컵', what: '물방울이 안 생겼어요', note: '차갑지 않으면 안 맺혀요' } },
    ];
    const Q_MYTH = [
      { q: '친구가 말해요. “컵 겉의 물방울은 <em>컵을 뚫고</em> 새어 나온 거야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['초록 물 컵을 닦은 휴지는 무슨 색이었나요?'], why: '맞아요! <em>공기 중의 수증기</em>가 차가운 컵에 닿아 물로 변한 거예요.', art: s => s ? dye(1) : talk('“컵에서 물이', '새어 나왔어.”') },
    ];
    const Q_PRAC = [
      { q: '수증기가 차가운 물체에 닿아 <em>물로 변하는 것</em>을 무엇이라고 할까요?', opts: ['응결', '증발', '끓음'], ans: '응결', hints: ['증발은 물이 수증기가 되는 것이었어요.'], why: '맞아요! 수증기가 물이 되는 것을 <em>응결</em>이라고 해요.', art: s => how(s ? 1 : 0) },
      { q: '다음 중 <em>응결</em>의 예는?', opts: ['따뜻한 국 뚜껑 안쪽에 물방울이 맺혀요', '널어 둔 빨래가 말라요', '고드름이 녹아요'], ans: '따뜻한 국 뚜껑 안쪽에 물방울이 맺혀요', hints: ['수증기가 물이 된 것을 찾아요.'], why: '맞아요! 국에서 나온 <em>수증기</em>가 덜 뜨거운 뚜껑에 닿아 물이 돼요.', art: () => note(['물 ↔ 수증기', '어느 쪽으로 변할까?']) },
      { q: '추운 곳에서 따뜻한 방에 들어오니 <em>안경이 뿌옇게</em> 됐어요. 왜 그럴까요?', opts: ['방 안의 수증기가 차가운 안경에 닿아서', '안경에서 물이 나와서', '안경이 얼어서 부풀어서'], ans: '방 안의 수증기가 차가운 안경에 닿아서', hints: ['밖에 있던 안경은 어떤 상태일까요?'], why: '맞아요! 차가운 안경에 닿은 수증기가 <em>작은 물방울</em>로 응결해요.', art: s => glasses(s) },
    ];
    window.SROOM.add({
      id: 's4124', labStep: 2, reviewLabel: '🔍 휴지 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 얼음 음료 컵 겉에 <em>물방울</em>이 송골송골! 컵이 새는 걸까?`, sub: '초록 물로 증거를 찾아봐요!' }),
        S_.first({ art: hookArt, q: '컵 겉의 물방울은 <em>어디에서</em> 왔을까요?', opts: FIRST }),
        S_.trials({ key: 'dye', head: '컵 속 물에 <em>초록색</em>을 탔어요. 겉의 물방울을 닦아 봐요.', art: () => dye(0), thumb: () => thumbOf(dye(1)), cases: DYE, after: conclude('겉의 물방울은 색이 없었어요. 컵 속의 초록 물이 샌 것이 아니에요.') }),
        S_.trials({ key: 'temp', head: '그럼 <em>차가운 것</em>이 중요할까요? 두 컵을 견주어 봐요.', art: k => temp(k || 'cold', 0), thumb: k => thumbOf(temp(k, 1)), cases: TEMP, after: conclude('공기 중의 수증기가 차가운 컵에 닿아 물로 변했어요. 이것을 응결이라고 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['공기 중에는 눈에 보이지 않는 <em>수증기</em>가 있어요.', '수증기가 차가운 것에 닿으면 <em>물</em>로 변해요. 이것이 <em>응결</em>이에요.', '컵 겉의 물방울은 <em>컵 속 물이 아니에요</em>.', '김 서린 안경, 풀잎의 <em>이슬</em>도 응결이에요.'], art: i => [how(0), how(1), dye(1), glasses(true)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>컵이 새지 않았다</em>는 것을 증거를 들어 말해 봐요.', wonders: ['이슬은 왜 아침에 많을까?', '구름도 응결일까?', '응결한 물을 모아 쓸 수 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물방울이 온 곳을 밝혀냈어요!`,
      qNames: { m0: '컵이 샐까', p0: '응결이라는 말', p1: '응결의 예', p2: '김 서린 안경' },
      preds: predsOf([['dye', DYE], ['temp', TEMP]]),
      talk: ['냉장고에서 꺼낸 물병을 식탁에 두고 겉이 어떻게 될지 먼저 맞혀 볼까?', '“물방울이 컵 속에서 온 게 아니라는 증거는 뭐였어?”'],
      limits: ['그림의 점은 눈에 보이지 않는 수증기를 나타내요.', '공기 중에 수증기가 적은 날에는 물방울이 잘 보이지 않을 수 있어요.', '색소를 탄 물은 마시지 않아요.'],
    });
  }

  /* =========================================================
     s4125 물의 중요성, 물 모으는 장치 [4과10-03]
     ========================================================= */
  if (has('s4125')) {
    // 두 페트병을 마주 이은 장치: 아래(왼쪽)는 흙탕물, 위(오른쪽)는 빈 병. 기울임
    // 병 안 좌표: 이은 곳이 x=0, 왼쪽이 아래
    const half = (dir, extra) => `<g transform="scale(${dir} 1)"><path d="M18 -20 H42 Q62 -62 100 -62 H268 Q288 -62 288 -40 V40 Q288 62 268 62 H100 Q62 62 42 20 H18Z" fill="${extra || '#eef8ff'}" fill-opacity="${extra ? 1 : .55}" stroke="#4d86b3" stroke-width="6" ${RJ}/></g>`;
    function still(k, p) {
      const sun = k !== 'shade', black = k === 'black';
      const t = seg(p, .15, 1), amt = sun ? (black ? 1 : .62) : .1, got = t * amt;
      const flow = p > .1 && p < 1 ? (sun ? 1 : .25) : 0;
      const dirty = `<path d="M-280 ${f(14 + got * 14)} L-92 ${f(14 + got * 14)} Q-60 34 -52 30 L-100 57 H-266 Q-282 57 -282 40Z" fill="#a16b3c" opacity=".92"/>${[[-240, 46], [-200, 40], [-160, 50], [-128, 42]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#5b3a1e"/>`).join('')}`;
      // 위쪽 병에서 모인 깨끗한 물: 이은 곳 가까이 아래쪽에 고임
      const clean = got > .02 ? `<path d="M44 14 Q60 34 ${f(62 + got * 40)} ${f(58 - got * 34)} L${f(62 + got * 40)} 56 H96 Q70 52 44 18Z" fill="#60b8f5"/><path d="M50 ${f(58 - got * 34)} L${f(66 + got * 44)} ${f(58 - got * 34)} L${f(96 + got * 60)} 58 H86 Q64 46 50 ${f(58 - got * 34)}Z" fill="#60b8f5"/>` : '';
      const dews = Array.from({ length: 16 }, (_, i) => { const g = seg(got, (i % 8) * .06, (i % 8) * .06 + .25); return drop(96 + (i * 47) % 180, -44 + (i * 31) % 78, g * (8 + (i % 3) * 2)); }).join('');
      const straw = `<rect x="-52" y="-9" width="110" height="18" rx="7" fill="#fbbf24" stroke="#b45309" stroke-width="4"/><rect x="-22" y="-27" width="22" height="54" rx="6" fill="#22c55e" stroke="#15803d" stroke-width="4"/><rect x="0" y="-27" width="22" height="54" rx="6" fill="#22c55e" stroke="#15803d" stroke-width="4"/>`;
      const vap = flow ? `<g fill="none" stroke="#5b8bb5" stroke-width="6" opacity="${flow}" ${RJ}><path d="M-200 4 C-150 -40 -90 0 -40 0 L40 0 C80 0 110 -36 170 -22" stroke-dasharray="3 17"/><path d="M152 -40 L172 -22 L148 -12"/></g>` : '';
      const back = sun ? `<g transform="translate(120 100)"><circle r="46" fill="#fcd34d"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -60 v-20" transform="rotate(${i * 45})" stroke="#f59e0b" stroke-width="8" ${RJ}/>`).join('')}</g>` : `<g fill="#aebdcc"><ellipse cx="130" cy="104" rx="92" ry="46"/><ellipse cx="196" cy="118" rx="74" ry="38"/><ellipse cx="80" cy="124" rx="64" ry="34"/></g>`;
      const wrap = black ? `<path d="M-268 62 H-100 Q-76 62 -62 50 L-70 34 Q-90 48 -108 48 H-270Z" fill="#1f2937"/><rect x="-268" y="52" width="180" height="20" rx="6" fill="#1f2937"/>` : '';
      return svg(`${sky(sun ? '#eaf6ff' : '#dde5ee')}${table(440)}${back}<g transform="translate(400 268) rotate(-18)">${half(-1)}${dirty}${half(1)}${clean}${dews}${straw}${vap}${wrap}</g>${chip(186, 424, '흙탕물', 30, '#7c4a1e')}${chip(600, 334, '빈 병', 30)}${p >= 1 ? chip(400, 484, sun ? (black ? '깨끗한 물이 가장 많이 모였어요' : '위쪽 병에 깨끗한 물이 모였어요') : '물이 거의 모이지 않았어요', 34, sun ? '#047857' : '#b45309') : chip(600, 66, black ? '햇볕 + 검은 종이' : sun ? '햇볕에' : '그늘에', 36)}`, `${black ? '검은 종이를 붙여 햇볕에' : sun ? '햇볕에' : '그늘에'} 둔 페트병 물 모으기 장치`);
    }
    const ICON = [
      '<path d="M-28 -34 H28 L20 30 Q18 36 10 36 H-10 Q-18 36 -20 30Z" fill="#fff" stroke="#4d86b3" stroke-width="5"/><path d="M-22 -8 H22 L18 28 Q16 32 9 32 H-9 Q-16 32 -18 28Z" fill="#60b8f5"/>',
      '<path d="M-44 -30 H6 Q28 -30 28 -8 V0 H8 V-8 Q8 -12 2 -12 H-44Z" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><path d="M-26 -30 v-12 m-14 0 h28" stroke="#64748b" stroke-width="7" fill="none"/><path d="M13 10 v10 M23 8 v22 M17 28 v10" stroke="#2a8fd8" stroke-width="6" fill="none"/>',
      '<path d="M-40 -10 H40 L34 28 Q32 36 22 36 H-22 Q-32 36 -34 28Z" fill="#f87171" stroke="#b91c1c" stroke-width="5"/><path d="M-52 -4 h12 M40 -4 h12 M-42 -16 Q0 -34 42 -16" stroke="#b91c1c" stroke-width="6" fill="none"/><path d="M-12 -34 q-8 -10 0 -20 M14 -34 q-8 -10 0 -20" stroke="#94a3b8" stroke-width="5" fill="none"/>',
      '<path d="M-26 8 H26 L18 38 H-18Z" fill="#d9a066" stroke="#8a5a2b" stroke-width="5"/><path d="M0 8 V-22" stroke="#15803d" stroke-width="6"/><path d="M0 -12 Q-34 -12 -34 -38 Q-4 -40 0 -12Z M0 -22 Q34 -22 34 -48 Q4 -50 0 -22Z" fill="#4ade80" stroke="#15803d" stroke-width="4"/>',
      '<path d="M-42 0 Q-12 -34 24 -8 L46 -24 Q40 0 46 24 L24 8 Q-12 34 -42 0Z" fill="#fb923c" stroke="#c2410c" stroke-width="5"/><circle cx="-22" cy="-5" r="5" fill="#1f2937"/><path d="M-4 -12 q10 12 0 24" stroke="#c2410c" stroke-width="4" fill="none"/>',
      '<path d="M-44 36 L-20 -30 H6 L20 36Z" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><path d="M14 2 q14 8 28 0 M18 20 q14 8 28 0" stroke="#2a8fd8" stroke-width="6" fill="none"/><path d="M34 -48 L18 -20 H30 L22 0 L48 -30 H34 L44 -48Z" fill="#fcd34d" stroke="#d97706" stroke-width="3"/>'];
    const uses = () => svg(`${sky()}<g ${RJ}>${[[140, 150, '마시기'], [400, 150, '씻기'], [660, 150, '요리'], [140, 350, '식물'], [400, 350, '동물'], [660, 350, '전기 만들기']].map(([x, y, n], i) => `<rect x="${x - 112}" y="${y - 82}" width="224" height="164" rx="22" fill="#fff" stroke="#b9d6ec" stroke-width="4"/><g transform="translate(${x} ${y - 20})">${ICON[i]}</g>${chip(x, y + 62, n, 34)}`).join('')}</g>`, '물을 쓰는 여러 가지 모습');
    const globe = s => svg(`${sky()}<g ${RJ}><circle cx="290" cy="250" r="180" fill="#4aa8e8" stroke="#1d4ed8" stroke-width="6"/><path d="M200 130 q40 -40 80 -16 q50 -6 44 30 q-40 24 -30 56 q-10 30 -46 20 q-10 30 -44 16 q-30 -50 -12 -70 z M340 270 q50 -10 74 24 q-6 50 -46 76 q-30 -6 -26 -40 q-26 -26 -2 -60 z M150 300 q30 8 34 34 q-6 22 -30 18 q-20 -24 -4 -52z" fill="#7cc36a" stroke="#3f8f3a" stroke-width="3"/>${s ? drop(620, 230, 52) + chip(620, 340, '마실 수 있는 물은', 32) + chip(620, 384, '아주 조금', 36, '#b45309') : chip(620, 260, '바닷물은 짜요', 34)}</g>`, '바다가 많은 지구');
    const hookArt = () => svg(`${sky('#fdf1dd')}<circle cx="660" cy="96" r="52" fill="#fcd34d"/><path d="M0 330 Q220 280 420 326 T800 316 V500 H0Z" fill="#e3b776"/><g ${RJ} stroke="#b98a4a" stroke-width="4" fill="none"><path d="M90 420 l60 -20 l30 34 l58 -10 M560 390 l40 38 l64 -14 M330 456 l50 -28 l44 22"/></g><g transform="translate(400 350)" ${RJ}><path d="M-92 -76 H92 L70 66 Q66 80 48 80 H-48 Q-66 80 -70 66Z" fill="#cbd5e1" stroke="#64748b" stroke-width="7"/><ellipse cy="-70" rx="86" ry="18" fill="#a16b3c" stroke="#64748b" stroke-width="5"/><path d="M-92 -76 Q0 -176 92 -76" fill="none" stroke="#64748b" stroke-width="7"/></g>${chip(330, 80, '남은 물은 흙탕물 한 통', 40)}`, '메마른 땅에 놓인 흙탕물 한 통');
    const FIRST = ['흙탕물을 오래 두면 마실 수 있어요', '증발과 응결로 깨끗한 물을 모을 수 있어요', '방법이 없어요', '아직 잘 모르겠어요'];
    const SP = [['Y', '많이 모여요'], ['N', '거의 안 모여요']];
    const SW = ['햇볕에 물이 증발해서', '흙탕물이 흘러 올라가서', '검은색은 더 따뜻해져서', '그냥 그럴 것 같아서'];
    const STILL = [['sun', '☀️ 햇볕에', 'Y', '위쪽 병에 물이 모였어요', '증발 → 응결', '이 장치를 <em>햇볕</em>에 두면 빈 병에는?'], ['shade', '☁️ 그늘에', 'N', '거의 모이지 않았어요', '증발이 아주 느려요', '이번에는 <em>그늘</em>에 두면?'], ['black', '⬛ 검은 종이', 'Y', '햇볕에만 둘 때보다 많이 모였어요', '검은 종이가 햇볕을 잘 받아 따뜻해져요', '흙탕물 병에 <em>검은 종이</em>를 붙여 햇볕에 두면?']]
      .map(([k, btn, a, what, note_, q]) => ({ k, btn, q, picks: SP, whys: SW, go: '⏱ 두어 보기', ans: [a], ms: 5200, play: p => still(k, p), result: { name: btn.replace(/^\S+ /, ''), what, note: note_ } }));
    const Q_MYTH = [
      { q: '친구가 말해요. “지구에는 <em>바다가 넓으니까</em> 물은 아껴 쓰지 않아도 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['바닷물을 그대로 마실 수 있나요?'], why: '맞아요! 바닷물은 짜서 그대로 마실 수 없어요. 우리가 쓸 수 있는 물은 <em>아주 적어서</em> 아껴 써야 해요.', art: s => globe(s) },
      { q: '친구가 말해요. “이 장치로 모은 물은 <em>바로 마셔도</em> 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['병과 빨대는 얼마나 깨끗할까요?'], why: '맞아요! 흙은 빠졌어도 병이나 빨대에 <em>세균</em>이 있을 수 있어요. 마시지 않아요.', art: s => s ? note(['실험으로 모은 물은', '마시지 않아요']) : talk('“모은 물은', '바로 마셔.”') },
    ];
    const Q_PRAC = [
      { q: '장치에서 <em>흙은 남고 깨끗한 물</em>만 옮겨 간 까닭은?', opts: ['물만 수증기가 되어 넘어가서', '빨대가 흙을 씹어 먹어서', '흙이 햇볕에 녹아서'], ans: '물만 수증기가 되어 넘어가서', hints: ['아래 병에서 위 병으로 간 것은 무엇이었나요?'], why: '맞아요! <em>물은 증발</em>해 넘어가고, 흙은 수증기가 되지 않아 남아요. 넘어간 수증기는 <em>응결</em>해 물이 돼요.', art: s => still('sun', s ? 1 : 0) },
      { q: '장치의 <em>위쪽 병 안쪽</em>에 물방울이 생기는 것은?', opts: ['응결', '증발', '끓음'], ans: '응결', hints: ['수증기가 물로 변했어요.'], why: '맞아요! 아래에서는 <em>증발</em>, 위에서는 <em>응결</em>이 일어나요.', art: s => still('sun', s ? 1 : .5) },
      { q: '물을 <em>아껴 쓰는</em> 방법은?', opts: ['양치할 때 컵에 물을 받아 써요', '씻는 동안 물을 계속 틀어 둬요', '그릇을 흐르는 물에 오래 담가 둬요'], ans: '양치할 때 컵에 물을 받아 써요', hints: ['흘려 버리는 물이 가장 적은 것은?'], why: '맞아요! <em>필요한 만큼만</em> 받아 쓰면 많은 물을 아낄 수 있어요.', art: () => uses() },
    ];
    window.SROOM.add({
      id: 's4125', labStep: 2, reviewLabel: '🔍 물 모으기 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 비가 오랫동안 안 온 마을이에요. 남은 건 <em>흙탕물</em>뿐! 깨끗한 물을 얻을 수 있을까?`, sub: '배운 상태 변화로 방법을 만들어 봐요!' }),
        S_.first({ art: hookArt, q: '흙탕물에서 <em>깨끗한 물</em>을 어떻게 얻을까요?', opts: FIRST }),
        S_.trials({ key: 'still', cols: 'c3', head: '흙탕물 병과 빈 병을 빨대로 이어 <em>비스듬히</em> 놓았어요. 어디에 둘까요?', art: k => still(k || 'sun', 0), thumb: k => thumbOf(still(k, 1)), cases: STILL, after: conclude('흙탕물이 증발하고, 위쪽 병에서 응결해 깨끗한 물이 모였어요. 햇볕이 잘 들수록 많이 모였어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물은 우리와 동물·식물이 <em>살아가는 데</em> 꼭 필요해요.', '쓸 수 있는 물이 모자란 것을 <em>물 부족</em>이라고 해요.', '<em>증발</em>과 <em>응결</em>을 이용하면 흙탕물에서 깨끗한 물을 모을 수 있어요.', '쓸 수 있는 물은 많지 않으니 <em>아껴 써요</em>.'], art: i => [uses(), hookArt(), still('black', 1), globe(true)][i] }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: () => still('sun', 1), opts: FIRST, q: '마을 사람들에게 <em>내 물 모으기 장치</em>가 어떻게 물을 모으는지 설명해 봐요.', wonders: ['더 많이 모으려면 어떻게 바꿀까?', '바닷물로도 될까?', '안개에서 물을 얻는 그물은 어떻게 생겼을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물 모으기 장치를 완성했어요!`,
      qNames: { m0: '물은 넉넉할까', m1: '모은 물 마시기', p0: '흙이 남는 까닭', p1: '위 병의 물방울', p2: '물 아끼기' },
      preds: predsOf([['still', STILL]]),
      talk: ['우리 집에서 하루 동안 물을 쓰는 곳을 함께 세어 볼까?', '“내가 장치를 다시 만든다면 무엇을 바꾸고 싶어?”'],
      limits: ['실제 장치는 물이 모이는 데 몇 시간이 걸리고, 그림보다 훨씬 적게 모여요.', '점선 화살표는 눈에 보이지 않는 수증기가 가는 방향이에요.', '빨대를 꽂을 때에는 날카로운 곳에 다치지 않게 어른과 함께해요. 모은 물은 마시지 않아요.'],
    });
  }
})();
