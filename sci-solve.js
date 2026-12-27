/* =========================================================
   과학 탑 5학년 1학기 「용해와 용액」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-1 지도서(2022 개정) 3단원(248~299쪽)을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦. 용해도 수치, 포화·과포화, 밀도·부력은
   지도서의 교사용 배경지식이라 다루지 않음.
   s5131 [6과03-01] 물에 넣으면 (1~2차시)
   s5132 [6과03-01] 녹은 뒤의 무게 (3차시)
   s5133 [6과03-01] 얼마나 녹을까 (4차시)
   s5134 [6과03-01] 차가운 물, 따뜻한 물 (5차시)
   s5135 [6과03-02] 진한 용액 만들기 (6~7차시)
   s5136 [6과03-02] 메추리알의 높이 (8차시)
   s5137 [6과03-03] 생활 속 용액 (9~11차시)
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
  const nid = () => 'sv' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const desk = (y = 440) => `<path d="M0 ${y} H800 V500 H0Z" fill="#d8b98f"/><path d="M0 ${y} H800" stroke="#a9855a" stroke-width="5"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 36) => chip(400, 482, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const rnd = (i, m) => (((Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1 + 1) % 1) * m;

  /* ---------- 공통 그림 ---------- */
  // 액체: cx=가운데, by=바닥, w=너비, h=액체 높이
  const liquid = (cx, by, w, h, col = '#cfeaff', op = .9) => h <= 0 ? '' : `<path d="M${cx - w / 2 + 3} ${f(by - h)} H${cx + w / 2 - 3} V${by - 14} Q${cx + w / 2 - 3} ${by - 3} ${cx + w / 2 - 16} ${by - 3} H${cx - w / 2 + 16} Q${cx - w / 2 + 3} ${by - 3} ${cx - w / 2 + 3} ${by - 14}Z" fill="${col}" fill-opacity="${op}"/><path d="M${cx - w / 2 + 6} ${f(by - h)} H${cx + w / 2 - 6}" stroke="#7cc0ea" stroke-width="4" ${RJ}/>`;
  // 비커 유리 (액체·내용물 위에 그림)
  const glass = (cx, by, w, h) => `<g fill="none" ${RJ}><path d="M${cx - w / 2 - 12} ${by - h} Q${cx - w / 2} ${by - h + 2} ${cx - w / 2} ${by - h + 16} V${by - 16} Q${cx - w / 2} ${by} ${cx - w / 2 + 16} ${by} H${cx + w / 2 - 16} Q${cx + w / 2} ${by} ${cx + w / 2} ${by - 16} V${by - h}" stroke="#4a8cb8" stroke-width="6"/><path d="M${cx - w / 2 + 14} ${by - h + 30} V${by - 46}" stroke="#fff" stroke-width="7" opacity=".7"/>${[.3, .45, .6].map(r => `<path d="M${cx + w / 2 - 4} ${f(by - h * r)} h-22" stroke="#4a8cb8" stroke-width="3"/>`).join('')}</g>`;
  // 바닥에 쌓인 가루
  const pile = (cx, by, w, hh, col, edge, seed = 0) => hh <= 0 ? '' : `<path d="M${cx - w / 2} ${by - 4} C${cx - w / 4} ${f(by - hh * 1.5)} ${cx + w / 4} ${f(by - hh * 1.5)} ${cx + w / 2} ${by - 4}Z" fill="${col}" stroke="${edge}" stroke-width="3" ${RJ}/>${Array.from({ length: Math.round(hh * w / 260) }, (_, i) => `<circle cx="${f(cx - w * .28 + rnd(i * 2 + seed, w * .56))}" cy="${f(by - 8 - rnd(i * 2 + 1 + seed, Math.max(2, hh * .7)))}" r="3" fill="${edge}"/>`).join('')}`;
  // 내려앉는 가루
  const falling = (cx, y0, y1, p, col, n = 16, seed = 1) => p <= 0 || p >= 1 ? '' : Array.from({ length: n }, (_, i) => { const u = clamp(p * 1.6 - rnd(i + seed, .6)); return u <= 0 || u >= 1 ? '' : `<circle cx="${f(cx - 30 + rnd(i * 3 + seed, 60))}" cy="${f(lerp(y0, y1, u))}" r="${f(4 + rnd(i + seed * 2, 3))}" fill="${col}" stroke="#8c8c8c" stroke-width="1.5"/>`; }).join('');
  // 숟가락 (가루를 담음): 끝(오목한 곳) = (x,y)
  const spoon = (x, y, col, edge, a = 0, full = true) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" ${RJ}><path d="M24 0 L112 -10" stroke="#8a949e" stroke-width="12"/><ellipse cx="0" cy="0" rx="32" ry="15" fill="#c8d0d8" stroke="#6c757d" stroke-width="4"/>${full ? `<path d="M-24 -4 C-14 -30 14 -30 24 -4Z" fill="${col}" stroke="${edge}" stroke-width="3"/>` : ''}</g>`;
  const rod = (x, y, a = 0, len = 190) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 V${-len}" stroke="#74a9d0" stroke-width="10" stroke-opacity=".9" ${RJ}/><path d="M-2 -8 V${-len + 8}" stroke="#fff" stroke-width="2"/></g>`;
  const clock = (x, y, t) => `<g transform="translate(${x} ${y})"><circle r="42" fill="#fff" stroke="#495057" stroke-width="6"/>${[0, 90, 180, 270].map(a => `<path d="M0 -32 v-5" stroke="#495057" stroke-width="4" transform="rotate(${a})"/>`).join('')}<path d="M0 0 V-28" stroke="#1d3b57" stroke-width="5" ${RJ} transform="rotate(${f(t * 1080)})"/><path d="M0 0 V-18" stroke="#e8590c" stroke-width="6" ${RJ} transform="rotate(${f(t * 90)})"/></g>`;

  const SALT = ['#f8f9fa', '#adb5bd'], BSUG = ['#b9803f', '#7c5024'], SAND = ['#f06595', '#a61e4d'], SUG = ['#fff9e6', '#d6b46a'], SODA = ['#ffffff', '#9aa5b1'], BOR = ['#f1f3f5', '#8d99a6'];

  /* =========================================================
     s5131 물에 넣으면 [6과03-01]
     ========================================================= */
  if (has('s5131')) {
    const TB = { salt: { n: '소금', c: SALT }, sugar: { n: '갈색설탕', c: BSUG }, sand: { n: '색 모래', c: SAND } };
    // 티백에 담아 물에 넣기
    function bag(k, p) {
      const m = TB[k], dip = ease(seg(p, .02, .2)), t = seg(p, .25, .75), out = ease(seg(p, .78, .92)), end = p >= .92;
      const left = k === 'sand' ? 1 : 1 - ease(t);
      const col = k === 'sugar' ? `rgb(${f(lerp(207, 214, t))},${f(lerp(234, 170, t))},${f(lerp(255, 84, t))})` : '#cfeaff';
      const by = lerp(lerp(150, 330, dip), 128, out);
      const bagG = `<path d="M400 40 V${f(by - 72)}" stroke="#868e96" stroke-width="4"/><g transform="translate(400 ${f(by)})" ${RJ}><path d="M-38 -72 H38 L48 -50 V40 Q0 58 -48 40 V-50Z" fill="#fff8ec" fill-opacity=".7" stroke="#b08d57" stroke-width="4"/>${left > .03 ? `<path d="M${f(-42 * left - 2)} 36 Q0 ${f(36 - 68 * left)} ${f(42 * left + 2)} 36 Q0 ${f(36 + 14 * left)} ${f(-42 * left - 2)} 36Z" fill="${m.c[0]}" stroke="${m.c[1]}" stroke-width="3"/>` : ''}</g>`;
      const swirl = t > 0 && t < 1 && k !== 'sand' ? [0, 1, 2].map(i => `<path d="M${370 + i * 30} ${f(360 + (t * 60 + i * 13) % 50)} q10 12 0 24 q-10 12 0 22" fill="none" stroke="${k === 'sugar' ? '#c9862c' : '#9fd0ee'}" stroke-width="5" opacity=".7" ${RJ}/>`).join('') : '';
      const msg = end ? done_({ salt: '티백 속 소금이 남지 않았어요', sugar: '설탕이 남지 않고 물 색이 변했어요', sand: '색 모래는 그대로 남아 있어요' }[k], 34) : '';
      return svg(`${day()}${desk()}<path d="M250 40 H560 M560 40 V438 M520 438 H600" stroke="#868e96" stroke-width="12" ${RJ}/>${liquid(400, 438, 220, 190, col)}${swirl}${bagG}${glass(400, 438, 220, 250)}${t > 0 && !end ? clock(170, 250, t) : ''}${chip(150, 130, m.n, 40)}${msg}`, `${m.n}을 담은 티백을 물에 넣기`);
    }
    const cubes = n => Array.from({ length: n }, (_, i) => { const r = i < 4 ? 0 : i < 7 ? 1 : 2, c = i < 4 ? i : i < 7 ? i - 4 + .5 : i - 7 + 1; return `<g transform="translate(${300 + c * 66} ${350 - r * 62})" ${RJ}><path d="M-30 -20 L-16 -34 H42 L28 -20Z M28 -20 L42 -34 V22 L28 36Z" fill="#fff4d6" stroke="#caa85a" stroke-width="3"/><path d="M-30 -20 H28 V36 H-30Z" fill="#fffaeb" stroke="#caa85a" stroke-width="3"/></g>`; }).join('');
    const hookArt = () => svg(`${day('#fdf3e3')}<ellipse cx="400" cy="380" rx="260" ry="66" fill="#fff" stroke="#adb5bd" stroke-width="6"/>${cubes(9)}<g ${RJ}><path d="M560 70 L620 40 Q660 24 672 56 Q680 82 646 92 L588 112Z" fill="#e8590c" stroke="#9c3d05" stroke-width="4"/><path d="M588 112 L520 140 L512 126 L560 70Z" fill="#cfeaff" stroke="#4a8cb8" stroke-width="4"/></g><path d="M504 158 q-12 20 0 28 q14 -6 0 -28z" fill="#74c0fc"/>${chip(400, 484, '각설탕 아래에 낱말이 숨어 있어요', 34)}`, '낱말을 가린 각설탕 탑에 물방울');
    const FIRST = ['모두 물속에서 사라져요', '어떤 것은 녹고, 어떤 것은 남아요', '모두 바닥에 그대로 남아요', '아직 잘 모르겠어요'];
    const PICK = [['Y', '티백에 남아요'], ['N', '남지 않아요']];
    const PUT = [
      { k: 'salt', btn: '🧂 소금', q: '<em>소금</em>을 담은 티백을 물에 오래 넣어 두면?', picks: PICK, whys: ['짠맛이 나니까 녹아서', '알갱이가 단단해서', G], go: '💧 넣기', ans: ['N'], ms: 5200, play: p => bag('salt', p), result: { name: '소금', what: '남지 않아요', note: '물에 녹았어요' } },
      { k: 'sugar', btn: '🟤 갈색설탕', q: '<em>갈색설탕</em>을 담은 티백은?', picks: PICK, whys: ['단물이 되니까 녹아서', '갈색 알갱이라 안 녹아서', G], go: '💧 넣기', ans: ['N'], ms: 5200, play: p => bag('sugar', p), result: { name: '갈색설탕', what: '남지 않아요', note: '녹아서 물 색이 변했어요' } },
      { k: 'sand', btn: '🏖️ 색 모래', q: '<em>색 모래</em>를 담은 티백은?', picks: PICK, whys: ['모래는 녹지 않아서', '색이 있으니까 녹아서', G], go: '💧 넣기', ans: ['Y'], ms: 5200, play: p => bag('sand', p), result: { name: '색 모래', what: '티백에 남아요', note: '물에 녹지 않았어요' } },
    ];
    // 용질 + 용매 → 용액
    const terms = n => {
      const col = (x, label, sub, body) => `${body}${chip(x, 396, label, 44, '#c2255c')}${chip(x, 448, sub, 32)}`;
      const salt = `${liquid(150, 320, 1, 0)}${pile(140, 324, 160, 86, SALT[0], SALT[1])}`;
      const water = `${liquid(400, 320, 130, 110)}${glass(400, 320, 130, 160)}`;
      const sol = `${liquid(660, 320, 130, 116)}${glass(660, 320, 130, 160)}`;
      return svg(`${day('#fff7e0')}<text x="274" y="256" font-size="64" text-anchor="middle" fill="#868e96">+</text><text x="532" y="256" font-size="64" text-anchor="middle" fill="#868e96">→</text>${n === 1 ? chip(400, 90, '녹아 고르게 섞이는 것: 용해', 40, '#1864ab') : ''}${col(140, '용질', '녹는 물질', salt)}${col(400, '용매', '녹이는 물질', water)}${col(660, '용액', '소금물', sol)}`, '소금과 물이 섞여 소금물이 되는 그림');
    };
    const card = i => i === 0 ? terms(1) : i === 1 ? terms(2) : i === 2 ? bag('sugar', 1) : bag('sand', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “<em>가루</em> 물질은 모두 물에 녹아.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['티백 세 개를 떠올려요.'], why: '맞아요! <em>색 모래</em>처럼 녹지 않는 것도 있어요.', art: s => s ? bag('sand', 1) : talk('“가루는 모두', '물에 녹아.”') },
    ];
    const Q_PRAC = [
      { q: '소금이 물에 녹을 때 <em>용질</em>은 무엇일까요?', opts: ['소금', '물', '소금물'], ans: '소금', hints: ['녹는 물질을 찾아요.'], why: '맞아요! <em>녹는 물질</em>이 용질이에요.', art: s => s ? terms(2) : bag('salt', 0) },
      { q: '소금물처럼 녹는 물질이 고르게 섞여 있는 것은?', opts: ['용액', '용매', '용질'], ans: '용액', hints: ['물과 소금이 함께 있는 전체를 말해요.'], why: '맞아요! 소금물은 <em>용액</em>이에요.', art: s => s ? terms(2) : bag('salt', 0) },
      { q: '다음 중 <em>용액</em>은 어느 것일까요?', opts: ['설탕을 녹인 물', '모래를 넣은 물', '미숫가루를 탄 물'], ans: '설탕을 녹인 물', hints: ['가라앉는 것 없이 고르게 섞인 것을 찾아요.'], why: '맞아요! <em>가라앉는 것 없이 고르게</em> 섞여 있어요.', art: s => s ? bag('sugar', 1) : hookArt() },
    ];
    window.SROOM.add({
      id: 's5131', labStep: 2, reviewLabel: '🫖 티백 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>각설탕</em> 아래에 낱말을 숨겼어요. 물을 떨어뜨리면 어떻게 될까요?`, sub: '여러 가루를 물에 넣어 봐요.' }),
        S_.first({ art: hookArt, q: '가루를 <em>물</em>에 넣으면?', opts: FIRST }),
        S_.trials({ key: 'put', cols: 'c3', head: '<em>티백 세 개</em>를 물에 넣고 기다려 봐요. 맛은 보지 않아요.', art: k => bag(k || 'salt', 0), thumb: k => thumbOf(bag(k, 1)), cases: PUT, after: conclude('소금과 설탕은 물에 녹고 색 모래는 녹지 않아요. 어떤 물질이 다른 물질에 녹아 고르게 섞이는 현상을 용해라고 해요.') }),
        S_.concept({ head: '새 낱말을 알아볼까요? 카드를 하나씩 눌러요.', cards: ['물질이 다른 물질에 녹아 고르게 섞이는 현상이 <em>용해</em>예요.', '녹는 물질은 <em>용질</em>, 녹이는 물질은 <em>용매</em>, 고르게 섞인 것은 <em>용액</em>이에요.', '갈색설탕이 녹으면 <em>설탕물 전체</em>에 색이 퍼져요.', '색 모래처럼 <em>녹지 않는 물질</em>도 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '각설탕에 물을 떨어뜨리면 <em>낱말</em>이 보이는 까닭을 말해 봐요.', wonders: ['녹은 소금은 없어진 걸까?', '설탕은 얼마나 녹을까?', '따뜻한 물이면 더 잘 녹을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 용해와 용액을 알아냈어요!`,
      qNames: { m0: '모든 가루', p0: '용질', p1: '용액', p2: '용액 고르기' },
      preds: predsOf([['put', PUT]]),
      talk: ['부엌에서 물에 녹는 것과 안 녹는 것을 함께 찾아 볼까? (설탕, 소금, 후추, 미숫가루) 먹을 수 있는 것만 맛봐요.', '“설탕물에서 설탕이 용질일까, 용매일까?”'],
      limits: ['티백 속 물질이 다 녹는 데는 실제로 몇 분에서 더 오래 걸릴 수 있어요. 그림은 빠르게 보여 줘요.', '색 모래에 칠한 색이 조금 묻어 나올 수 있어요. 모래 알갱이는 녹지 않아요.'],
    });
  }

  /* =========================================================
     s5132 녹은 뒤의 무게 [6과03-01]
     ========================================================= */
  if (has('s5132')) {
    const W = { salt: '165.4', cube: '168.7', part: '172.6' };
    const INFO = { salt: '소금', cube: '각설탕', part: '소금 (많이)' };
    const scale = txt => `<g ${RJ}><rect x="150" y="352" width="380" height="16" rx="7" fill="#ced4da" stroke="#868e96" stroke-width="4"/><path d="M180 368 H500 L516 446 H164Z" fill="#e9ecef" stroke="#868e96" stroke-width="5"/><rect x="262" y="384" width="156" height="50" rx="8" fill="#213529" stroke="#495057" stroke-width="4"/></g><text x="340" y="422" font-size="36" text-anchor="middle" fill="#8ce99a">${txt}</text>`;
    function weigh(k, p) {
      const cube = k === 'cube', part = k === 'part';
      const off = seg(p, 0, .12), pour = seg(p, .14, .4), stir = seg(p, .4, .76), back = ease(seg(p, .76, .9)), end = p >= .9;
      // 무게를 재는 중이 아닐 때는 화면을 비움
      const lift = p <= 0 || end ? 0 : p < .76 ? ease(off) * 90 : (1 - back) * 90;
      const bx = 270, by = 352 - lift;
      const solid = 1 - ease(stir);
      let inside = '';
      if (p >= .4) {
        if (cube) inside = solid > .05 ? `<g transform="translate(${bx} ${by - 22}) scale(${f(.3 + .7 * solid)})"><rect x="-26" y="-20" width="52" height="40" rx="6" fill="#fffaeb" stroke="#caa85a" stroke-width="4"/></g>` : '';
        else inside = pile(bx, by, 130, part ? lerp(46, 16, ease(stir)) : 46 * solid, SALT[0], SALT[1]);
      }
      const onPaper = p < .14 ? 1 : p < .4 ? 1 - ease(pour) : 0;
      const paper = `<g transform="translate(448 ${f(352 - (p > 0 && p < .76 ? lift : 0))})" ${RJ}><path d="M-46 -2 L-30 -16 H46 L30 -2Z" fill="#fff" stroke="#adb5bd" stroke-width="3"/>${onPaper > .05 ? (cube ? `<rect x="-20" y="-44" width="44" height="34" rx="5" fill="#fffaeb" stroke="#caa85a" stroke-width="4"/>` : `<path d="M${f(-30 * onPaper)} -9 C-14 ${f(-9 - (part ? 46 : 30) * onPaper)} 14 ${f(-9 - (part ? 46 : 30) * onPaper)} ${f(30 * onPaper)} -9Z" fill="${SALT[0]}" stroke="${SALT[1]}" stroke-width="3"/>`) : ''}</g>`;
      const fly = p > .14 && p < .4 ? (cube ? `<rect x="${f(lerp(448, bx, ease(pour)) - 20)}" y="${f(lerp(220, 330 - lift, pour) - 20)}" width="40" height="32" rx="5" fill="#fffaeb" stroke="#caa85a" stroke-width="4"/>` : falling(bx, 110, by - 20, pour, '#fff', 20, 3)) : '';
      const stick = rod(p >= .4 && p < .76 ? bx + Math.sin(stir * 30) * 34 : bx + 46, by - 10, p >= .4 && p < .76 ? Math.sin(stir * 30) * 12 : 22, 200);
      const txt = p <= 0 ? `${W[k]} g` : end ? `${W[k]} g` : '- - -';
      const memo = `<rect x="566" y="130" width="206" height="150" rx="18" fill="#fff" stroke="#f59f00" stroke-width="5"/>${chip(669, 188, '녹이기 전', 34)}${chip(669, 252, `${W[k]} g`, 42, '#c2255c')}`;
      const msg = end ? done_(part ? '바닥에 남아 있어도 무게는 같아요' : '녹아서 안 보여도 무게는 같아요') : '';
      return svg(`${day()}${scale(txt)}${liquid(bx, by, 150, 120)}${inside}${paper}${glass(bx, by, 150, 170)}${stick}${fly}${memo}${chip(120, 80, INFO[k], 36)}${msg}`, `${INFO[k]}을 녹이기 전과 후에 무게 재기`);
    }
    const hookArt = () => svg(`${day()}${scale('?')}${liquid(270, 352, 150, 120)}${glass(270, 352, 150, 170)}<text x="520" y="250" font-size="110" text-anchor="middle" fill="#e8590c">?</text>${chip(560, 320, '녹은 소금은 어디에?', 34)}`, '전자저울 위의 비커');
    const FIRST = ['녹으면 없어져서 가벼워져요', '녹아도 무게는 같아요', '물이 늘어나 더 무거워져요', '아직 잘 모르겠어요'];
    const PICK = [['L', '가벼워져요'], ['S', '같아요'], ['H', '무거워져요']];
    const WHY = ['눈에 안 보이니까', '넣은 것이 그대로 들어 있으니까', G];
    const DO = [
      { k: 'salt', btn: '🧂 소금 녹이기', q: '소금을 <em>완전히</em> 녹인 뒤 무게는?', picks: PICK, whys: WHY, go: '🥄 녹이고 재기', ans: ['S'], ms: 5600, play: p => weigh('salt', p), result: { name: '소금', what: '무게가 같아요', note: '녹이기 전과 후가 같아요' } },
      { k: 'cube', btn: '⬜ 각설탕 녹이기', q: '<em>각설탕</em>을 녹인 뒤 무게는?', picks: PICK, whys: WHY, go: '🥄 녹이고 재기', ans: ['S'], ms: 5600, play: p => weigh('cube', p), result: { name: '각설탕', what: '무게가 같아요', note: '모양은 없어져도 같아요' } },
      { k: 'part', btn: '🧂 많이 넣기', q: '소금을 많이 넣어 <em>바닥에 조금 남아</em> 있으면?', picks: PICK, whys: WHY, go: '🥄 녹이고 재기', ans: ['S'], ms: 5600, play: p => weigh('part', p), result: { name: '덜 녹음', what: '무게가 같아요', note: '남은 것도 녹은 것도 안에 있어요' } },
    ];
    const card = i => i === 0 ? weigh('salt', 1) : i === 1 ? svg(`${day('#fff7e0')}${chip(400, 200, '소금물 속에는', 48)}${chip(400, 290, '눈에 안 보이는 소금이', 48)}${chip(400, 380, '고르게 섞여 있어요', 48, '#c2255c')}`, '소금물 속 소금') : i === 2 ? weigh('cube', 1) : weigh('part', 1);
    const Q_MYTH = [
      { q: '친구가 말해요. “설탕이 물에 녹으면 <em>없어지는</em> 거야.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['저울의 숫자를 떠올려요.'], why: '맞아요! 눈에 안 보여도 <em>설탕물 속에</em> 있어요.', art: s => s ? weigh('cube', 1) : talk('“녹은 설탕은', '없어진 거야.”') },
    ];
    const Q_PRAC = [
      { q: '물과 소금의 무게를 재었더니 <em>150 g</em>이었어요. 소금을 다 녹인 뒤에는?', opts: ['150 g', '150 g보다 가벼워요', '150 g보다 무거워요'], ans: '150 g', hints: ['그릇에서 빠져나간 것이 있나요?'], why: '맞아요! 녹이기 <em>전과 후의 무게는 같아요</em>.', art: () => hookArt() },
      { q: '녹은 소금이 물속에 <em>들어 있다</em>고 말할 수 있는 근거는?', opts: ['녹인 뒤에도 무게가 같아요', '소금이 눈에 안 보여요', '물을 저었어요'], ans: '녹인 뒤에도 무게가 같아요', hints: ['저울로 알게 된 것을 떠올려요.'], why: '맞아요! <em>무게</em>가 그대로라 안에 있는 거예요.', art: s => weigh('salt', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5132', labStep: 2, reviewLabel: '⚖️ 저울 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 소금을 녹였더니 <em>눈에 안 보여요</em>. 소금은 어디로 갔을까요?`, sub: '저울로 알아봐요.' }),
        S_.first({ art: hookArt, q: '물질이 물에 녹으면 <em>무게</em>는?', opts: FIRST }),
        S_.trials({ key: 'do', cols: 'c3', head: '물, 녹일 것, 유리 막대를 <em>모두 올려</em> 무게를 재요.', art: k => weigh(k || 'salt', 0), thumb: k => thumbOf(weigh(k, 1)), cases: DO, after: conclude('용해 전과 후의 무게는 같아요. 녹은 물질은 없어지지 않고 용액 속에 고르게 섞여 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['용해 <em>전</em>과 <em>후</em>의 무게는 같아요.', '녹은 물질은 <em>없어지지 않고</em> 용액 속에 있어요.', '모양이 안 보이게 되어도 <em>무게는 그대로</em>예요.', '바닥에 조금 남아 있어도 <em>전체 무게</em>는 같아요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '녹은 소금이 <em>없어지지 않았다</em>는 것을 어떻게 알았는지 말해 봐요.', wonders: ['맛을 보지 않고 또 알 방법은?', '물을 말리면 소금이 나올까?', '얼마나 많이 녹일 수 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 녹은 물질이 어디 있는지 알아냈어요!`,
      qNames: { m0: '녹으면 없어질까', p0: '용해 후 무게', p1: '무게로 알기' },
      preds: predsOf([['do', DO]]),
      talk: ['부엌 저울에 물컵과 설탕을 함께 올려 재고, 녹인 뒤 다시 재 볼까? 작은 차이는 왜 생길까?', '“소금물을 접시에 두고 며칠 지나면 무엇이 남을까?”'],
      limits: ['실제로 재면 가루가 흘리거나 물이 튀어 조금 다를 수 있어요. 왜 그랬는지 함께 찾아봐요.', '저울의 숫자는 그림으로 정한 예시예요.'],
    });
  }

  /* =========================================================
     s5133 얼마나 녹을까 (용질의 종류) [6과03-01]
     ========================================================= */
  if (has('s5133')) {
    const K = { sug: { n: '설탕', c: SUG, left: 0 }, salt: { n: '소금', c: SALT, left: 34 }, soda: { n: '제빵 소다', c: SODA, left: 74 } };
    function spoons(k, p) {
      const m = K[k], q = seg(p, .05, .85), n = Math.min(9, Math.floor(q * 9 + (p > .05 ? 1 : 0))), end = p >= .9;
      const u = (q * 9) % 1, adding = p > .05 && p < .85;
      const res = m.left * clamp(k === 'soda' ? (q * 9 - 1) / 8 : (q * 9 - 5) / 4);
      const sp = adding ? `${spoon(362, 130, m.c[0], m.c[1], -u * 50, u < .4)}${falling(350, 140, 420 - res, u, m.c[0], 12, n + 2)}` : spoon(362, 130, m.c[0], m.c[1], 0, p === 0);
      const stick = rod(adding ? 400 + Math.sin(q * 60) * 40 : 450, 418 - res, adding ? Math.sin(q * 60) * 12 : 24, 220);
      const board = `<rect x="568" y="120" width="204" height="190" rx="18" fill="#fff" stroke="#4a8cb8" stroke-width="5"/>${chip(670, 178, '넣은 숟가락', 30)}${chip(670, 272, `${n}`, 84, '#c2255c')}`;
      const msg = end ? done_({ sug: '설탕은 모두 녹았어요', salt: '소금은 일부가 남았어요', soda: '제빵 소다는 많이 남았어요' }[k]) : '';
      return svg(`${day()}${desk()}${liquid(360, 438, 210, 170)}${pile(360, 438, 190, res, m.c[0], m.c[1])}${glass(360, 438, 210, 230)}${stick}${sp}${board}${chip(130, 130, m.n, 42)}${chip(130, 190, '아홉 숟가락', 30)}${msg}`, `${m.n}을 한 숟가락씩 물에 녹이기`);
    }
    const trio = show => svg(`${day('#fff7e0')}${desk(400)}${['sug', 'salt', 'soda'].map((k, i) => { const x = 160 + i * 240; return `${liquid(x, 398, 140, 130)}${show ? pile(x, 398, 130, K[k].left * .8, K[k].c[0], K[k].c[1]) : ''}${glass(x, 398, 140, 180)}${chip(x, 464, K[k].n, 38)}`; }).join('')}${show ? '' : '<text x="400" y="150" font-size="100" text-anchor="middle" fill="#e8590c">?</text>'}`, '같은 양의 물이 든 비커 세 개');
    const hookArt = () => trio(false);
    const FIRST = ['무엇이든 똑같은 만큼 녹아요', '물질마다 녹는 양이 달라요', '아무리 넣어도 다 녹아요', '아직 잘 모르겠어요'];
    const PICK = [['A', '다 녹아요'], ['L', '남는 것이 생겨요']];
    const WHY = ['설탕이 잘 녹았으니까', '물질마다 다를 것 같아서', G];
    const TRY = [
      { k: 'sug', btn: '🍬 설탕', q: '물에 <em>설탕</em>을 아홉 숟가락 넣으면?', picks: PICK, whys: WHY, go: '🥄 넣고 젓기', ans: ['A'], ms: 6000, play: p => spoons('sug', p), result: { name: '설탕', what: '다 녹아요', note: '남은 것이 없어요' } },
      { k: 'salt', btn: '🧂 소금', q: '같은 양의 물에 <em>소금</em>을 아홉 숟가락 넣으면?', picks: PICK, whys: WHY, go: '🥄 넣고 젓기', ans: ['L'], ms: 6000, play: p => spoons('salt', p), result: { name: '소금', what: '남는 것이 생겨요', note: '일부가 바닥에 남아요' } },
      { k: 'soda', btn: '🥣 제빵 소다', q: '같은 양의 물에 <em>제빵 소다</em>를 아홉 숟가락 넣으면?', picks: PICK, whys: WHY, go: '🥄 넣고 젓기', ans: ['L'], ms: 6000, play: p => spoons('soda', p), result: { name: '제빵 소다', what: '남는 것이 생겨요', note: '많이 남아요' } },
    ];
    const card = i => i === 0 ? trio(true) : i === 1 ? svg(`${day('#e9f6ff')}${chip(400, 120, '공평한 실험', 52, '#1864ab')}${chip(400, 230, '다르게: 녹이는 물질', 44)}${chip(400, 320, '같게: 물의 양, 물의 온도', 44)}${chip(400, 410, '같게: 한 숟가락의 양', 44)}`, '실험 조건') : i === 2 ? spoons('sug', 1) : spoons('soda', 1);
    const Q_COND = [
      { q: '물질의 <em>종류</em>에 따라 녹는 양을 견주려면, <em>다르게</em> 해야 하는 것은?', opts: ['녹이는 물질', '물의 양', '물의 온도'], ans: '녹이는 물질', hints: ['무엇이 궁금한 실험인가요?'], why: '맞아요! 알고 싶은 것만 다르게 해요.', art: s => trio(s) },
      { q: '친구가 소금은 <em>많은 물</em>에, 설탕은 <em>적은 물</em>에 녹여 견줬어요. 공평할까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['물의 양도 결과를 바꿀 수 있어요.'], why: '맞아요! <em>물의 양은 같게</em> 해야 해요.', art: () => talk('“소금은 물 가득,', '설탕은 조금!”') },
    ];
    const Q_PRAC = [
      { q: '같은 양·같은 온도의 물에 <em>가장 많이</em> 녹은 것은?', opts: ['설탕', '소금', '제빵 소다'], ans: '설탕', hints: ['남은 것이 없던 비커를 떠올려요.'], why: '맞아요! 설탕, 소금, 제빵 소다 순서로 많이 녹았어요.', art: s => trio(s) },
      { q: '이 실험으로 알게 된 것은?', opts: ['물질마다 물에 녹는 양이 달라요', '모든 가루는 똑같이 녹아요', '저으면 무엇이든 다 녹아요'], ans: '물질마다 물에 녹는 양이 달라요', hints: ['세 비커의 바닥이 어땠나요?'], why: '맞아요! <em>용질의 종류</em>에 따라 달라요.', art: s => trio(s) },
    ];
    window.SROOM.add({
      id: 's5133', labStep: 2, reviewLabel: '🥄 비커 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 똑같은 물 세 컵에 <em>설탕, 소금, 제빵 소다</em>를 넣어 볼 거예요.`, sub: '누가 가장 많이 녹을까요?' }),
        S_.first({ art: hookArt, q: '물에 녹을 수 있는 <em>양</em>은?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '물의 양과 온도는 <em>같게</em>, 한 숟가락의 양도 같게 해요.', art: k => spoons(k || 'sug', 0), thumb: k => thumbOf(spoons(k, 1)), cases: TRY, after: conclude('물의 온도와 양이 같아도, 용질의 종류에 따라 물에 녹는 양이 달라요. 설탕이 가장 많이, 제빵 소다가 가장 적게 녹았어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물질에 따라 물에 <em>녹는 양이 달라요</em>.', '견줄 때는 <em>한 가지만 다르게</em>, 나머지는 같게 해요.', '설탕은 아홉 숟가락이 <em>모두</em> 녹았어요.', '제빵 소다는 <em>많이 남았어요</em>.'], art: card }),
        S_.quiz({ key: 'c', items: Q_COND, title: '🔬 실험 설계하기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '세 물질이 녹는 양을 <em>공평하게</em> 견주는 방법을 말해 봐요.', wonders: ['남은 가루를 더 녹일 방법은?', '물을 더 넣으면?', '다른 가루는 어떨까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 녹는 양이 물질마다 다른 것을 알아냈어요!`,
      qNames: { c0: '다르게 할 것', c1: '공평한 실험', p0: '가장 많이 녹은 것', p1: '알게 된 것' },
      preds: predsOf([['try', TRY]]),
      talk: ['똑같은 컵에 똑같은 양의 물을 담고, 설탕과 소금을 한 숟가락씩 넣어 가며 세어 볼까? (먹어도 되는 것으로)', '“왜 물의 양을 똑같이 해야 할까?”'],
      limits: ['숟가락 수와 남은 양은 지도서의 그림(아홉 숟가락)을 바탕으로 나타낸 예시예요. 물의 양과 숟가락 크기에 따라 달라져요.', '남는지 확인할 때는 비커 밑에 검은 종이를 대면 잘 보여요.'],
    });
  }

  /* =========================================================
     s5134 차가운 물, 따뜻한 물 [6과03-01]
     ========================================================= */
  if (has('s5134')) {
    const thermo = (x, y, hot) => `<g transform="translate(${x} ${y})" ${RJ}><rect x="-11" y="-200" width="22" height="200" rx="11" fill="#fff" stroke="#868e96" stroke-width="4"/><circle cx="0" cy="12" r="20" fill="${hot ? '#e03131' : '#1c7ed6'}" stroke="#868e96" stroke-width="4"/><rect x="-5" y="${hot ? -160 : -60}" width="10" height="${hot ? 160 : 60}" fill="${hot ? '#e03131' : '#1c7ed6'}"/></g>`;
    const steam = x => [-50, 0, 50].map(d => `<path d="M${x + d} 190 q-14 -20 0 -40 q14 -20 0 -40" fill="none" stroke="#ff8787" stroke-width="6" opacity=".7" ${RJ}/>`).join('');
    const ice = (x, y) => [[-44, 0, 12], [36, 8, -10]].map(([dx, dy, a]) => `<rect x="${x + dx - 22}" y="${y + dy - 22}" width="44" height="44" rx="10" fill="#e7f5ff" stroke="#74c0fc" stroke-width="4" transform="rotate(${a} ${x + dx} ${y + dy})"/>`).join('');
    function one(k, p) {
      const heat = k === 'heat', hot = k === 'hot', t = seg(p, .08, .8), end = p >= .9;
      const warm = hot || (heat && t > .2);
      const res = hot ? 40 * (1 - ease(t)) : heat ? 26 * (1 - ease(seg(t, .2, 1))) : lerp(40, 26, ease(t));
      const add = !heat && p > .02 && p < .2 ? falling(360, 120, 420, seg(p, .02, .2), BOR[0], 14, 5) : '';
      const show = heat || p >= .2;
      const stick = rod(t > 0 && t < 1 && !heat ? 360 + Math.sin(t * 50) * 40 : 410, 418 - (show ? res : 0), t > 0 && t < 1 && !heat ? Math.sin(t * 50) * 12 : 24, 220);
      const burner = heat ? `<g ${RJ}><rect x="236" y="430" width="248" height="18" rx="10" fill="#495057"/>${p > 0 ? [290, 330, 370, 410].map(x => `<path d="M${x} 430 q-14 -14 0 -26 q14 12 0 26z" fill="#ff922b"/>`).join('') : ''}</g>` : '';
      const by = heat ? 402 : 438;
      const msg = end ? done_({ cold: '차가운 물에서는 일부가 남았어요', hot: '따뜻한 물에서는 모두 녹았어요', heat: '데우니 남은 것도 녹았어요' }[k], 34) : '';
      return svg(`${day(warm ? '#fff0ee' : '#e9f6ff')}${heat ? '' : desk()}${burner}${liquid(360, by, 210, 170, warm ? '#ffe3e3' : '#cfeaff')}${show ? pile(360, by, 190, res, BOR[0], BOR[1]) : ''}${glass(360, by, 210, 230)}${k === 'cold' ? ice(360, 280) : ''}${warm ? steam(360) : ''}${stick}${add}${heat || p > .02 ? '' : spoon(362, 130, BOR[0], BOR[1])}${thermo(620, 390, warm)}${chip(150, 130, { cold: '차가운 물', hot: '따뜻한 물', heat: '차가운 비커 데우기' }[k], k === 'heat' ? 30 : 40)}${msg}`, '붕산을 물에 녹이기');
    }
    const pair = show => svg(`${day('#fff7e0')}${desk(400)}${[['cold', 220, '#cfeaff', 30, '차가운 물'], ['hot', 580, '#ffe3e3', 0, '따뜻한 물']].map(([k, x, col, r, n]) => `${liquid(x, 398, 170, 150, col)}${show ? pile(x, 398, 150, r, BOR[0], BOR[1]) : ''}${glass(x, 398, 170, 200)}${k === 'cold' ? ice(x, 270) : ''}${chip(x, 464, n, 40)}`).join('')}${show ? '' : '<text x="400" y="150" font-size="100" text-anchor="middle" fill="#e8590c">?</text>'}`, '차가운 물과 따뜻한 물');
    const hookArt = () => svg(`${day()}${desk()}${liquid(400, 438, 230, 170, '#fff3bf')}${pile(400, 438, 210, 36, '#ffe066', '#e8a800')}${glass(400, 438, 230, 230)}${rod(450, 400, 24, 220)}${chip(400, 90, '레몬 가루가 바닥에 남았어요', 38)}`, '녹지 않고 남은 레몬 가루');
    const FIRST = ['계속 기다리기만 하면 돼요', '물의 온도를 바꾸면 달라져요', '어떤 물이든 녹는 양은 같아요', '아직 잘 모르겠어요'];
    const PICK = [['A', '다 녹아요'], ['L', '남는 것이 있어요']];
    const TRY = [
      { k: 'cold', btn: '🧊 차가운 물', q: '<em>차가운 물</em>에 붕산 한 숟가락을 넣고 저으면?', picks: PICK, whys: ['차가우면 덜 녹을 것 같아서', '저으면 다 녹을 것 같아서', G], go: '🥄 넣고 젓기', ans: ['L'], ms: 4200, play: p => one('cold', p), result: { name: '차가운 물', what: '남는 것이 있어요', note: '일부가 바닥에 남아요' } },
      { k: 'hot', btn: '♨️ 따뜻한 물', q: '<em>따뜻한 물</em>에 같은 양을 넣고 저으면?', picks: PICK, whys: ['따뜻하면 더 녹을 것 같아서', '온도는 상관없을 것 같아서', G], go: '🥄 넣고 젓기', ans: ['A'], ms: 4200, play: p => one('hot', p), result: { name: '따뜻한 물', what: '다 녹아요', note: '남은 것이 없어요' } },
      { k: 'heat', btn: '🔥 데우기', q: '바닥에 남은 차가운 비커를 <em>데우면</em>?', picks: [['A', '남은 것이 녹아요'], ['L', '그대로 남아요']], whys: ['따뜻한 물에서 다 녹았으니까', '한 번 남으면 안 녹아서', G], go: '🔥 데우기', ans: ['A'], ms: 4200, play: p => one('heat', p), result: { name: '데우기', what: '남은 것이 녹아요', note: '온도를 높이니 녹았어요' } },
    ];
    const card = i => i === 0 ? pair(true) : i === 1 ? one('heat', 1) : i === 2 ? svg(`${day('#e9f6ff')}${chip(400, 120, '공평한 실험', 52, '#1864ab')}${chip(400, 240, '다르게: 물의 온도', 46)}${chip(400, 340, '같게: 물의 양', 46)}${chip(400, 430, '같게: 녹이는 물질', 46)}`, '실험 조건') : one('hot', 1);
    const Q_COND = [
      { q: '물의 <em>온도</em>에 따라 녹는 양을 알아볼 때, <em>다르게</em> 해야 하는 것은?', opts: ['물의 온도', '물의 양', '녹이는 물질'], ans: '물의 온도', hints: ['무엇이 궁금한 실험인가요?'], why: '맞아요! <em>온도만</em> 다르게 해요.', art: s => pair(s) },
    ];
    const Q_PRAC = [
      { q: '코코아 가루가 컵 바닥에 남았어요. 더 녹이려면?', opts: ['물을 따뜻하게 해요', '물을 차갑게 해요', '그대로 냉장고에 둬요'], ans: '물을 따뜻하게 해요', hints: ['데우기 실험을 떠올려요.'], why: '맞아요! 따뜻한 물에서 <em>더 많이</em> 녹아요.', art: () => hookArt() },
      { q: '두 비커 중 <em>바닥에 가루가 남은</em> 비커의 물은?', opts: ['차가운 물', '따뜻한 물'], ans: '차가운 물', keepOrder: true, cls: 'c2', hints: ['어느 쪽에서 덜 녹았나요?'], why: '맞아요! 같은 양이면 <em>차가운 물</em>에서 덜 녹았어요.', art: s => s ? pair(true) : svg(`${day('#fff7e0')}${desk(400)}${[[220, 30, '가'], [580, 0, '나']].map(([x, r, n]) => `${liquid(x, 398, 170, 150)}${pile(x, 398, 150, r, BOR[0], BOR[1])}${glass(x, 398, 170, 200)}${chip(x, 464, n, 44)}`).join('')}${chip(400, 100, '가의 물은?', 40)}`, '바닥에 가루가 남은 비커') },
    ];
    window.SROOM.add({
      id: 's5134', labStep: 2, reviewLabel: '🌡️ 비커 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 레몬 가루를 탔는데 <em>바닥에 남았어요</em>.`, sub: '어떻게 하면 더 녹일 수 있을까요?' }),
        S_.first({ art: hookArt, q: '남은 가루를 <em>더 녹이려면</em>?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>붕산</em>으로 알아봐요. 물의 양은 같게 해요.', art: k => one(k || 'cold', 0), thumb: k => thumbOf(one(k, 1)), cases: TRY, after: conclude('물질의 종류와 물의 양이 같아도, 물의 온도에 따라 녹는 양이 달라요. 붕산은 따뜻한 물에서 더 많이 녹았어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물의 <em>온도</em>에 따라 녹는 양이 달라요.', '남아 있던 붕산도 물의 온도를 <em>높이면</em> 녹아요.', '온도의 영향을 알아볼 때는 <em>온도만 다르게</em> 해요.', '따뜻한 물이 담긴 비커는 <em>면장갑</em>을 끼고 만져요.'], art: card }),
        S_.quiz({ key: 'c', items: Q_COND, title: '🔬 실험 설계하기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '바닥에 남은 가루를 녹이는 <em>방법</em>과 까닭을 말해 봐요.', wonders: ['다시 식히면 어떻게 될까?', '설탕도 따뜻하면 더 녹을까?', '얼음물에서는?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 온도에 따라 녹는 양이 달라지는 것을 알아냈어요!`,
      qNames: { c0: '다르게 할 것', p0: '남은 가루 녹이기', p1: '어느 물일까' },
      preds: predsOf([['try', TRY]]),
      talk: ['차가운 우유와 따뜻한 우유에 코코아를 똑같이 타 보고 바닥을 비교해 볼까? (뜨겁지 않게)', '“설탕을 빨리 녹이는 것과 많이 녹이는 것은 같은 말일까?”'],
      limits: ['붕산은 어른의 실험용 약품이에요. 집에서는 먹는 가루로 해 보고, 붕산은 만지거나 맛보지 않아요.', '물질에 따라 온도의 영향이 큰 것도, 아주 작은 것도 있어요. 소금은 온도를 높여도 녹는 양이 많이 늘지 않아요.'],
    });
  }

  /* =========================================================
     s5135 진한 용액 만들기 [6과03-02]
     ========================================================= */
  if (has('s5135')) {
    const AMBER = c => `rgb(${f(lerp(255, 196, c))},${f(lerp(240, 122, c))},${f(lerp(180, 20, c))})`;
    // 두 비커: [물 높이, 숟가락 수, 진하기(0~1), 이름]
    const PAIR = { spoon: [[120, 2, .18, '2숟가락'], [120, 10, .95, '10숟가락']], water: [[80, 5, .8, '물 조금'], [170, 5, .35, '물 많이']], both: [[120, 5, .5, '5숟가락'], [120, 8, .78, '3숟가락 더']] };
    const SUB = { spoon: '물의 양은 같아요', water: '설탕은 똑같이 5숟가락', both: '물의 양은 같아요' };
    function two(k, p) {
      const t = seg(p, .1, .8), end = p >= .9;
      const cups = PAIR[k].map(([h, n, c, name], i) => {
        const x = 230 + i * 340;
        const base = k === 'both' && i === 1 ? .5 : null;
        const colr = base !== null ? AMBER(lerp(base, c, ease(t))) : p < .15 ? (k === 'both' ? AMBER(c) : '#cfeaff') : AMBER(c * ease(t));
        const adding = p > .05 && p < .5 && (k !== 'both' || i === 1);
        const stir = p >= .5 && p < .8 && (k !== 'both' || i === 1);
        return `<rect x="${x - 110}" y="150" width="220" height="250" rx="8" fill="#fff" stroke="#dee2e6" stroke-width="3"/>${liquid(x, 398, 170, h, colr)}${glass(x, 398, 170, 200)}${rod(x + (stir ? Math.sin(p * 90) * 34 : 50), 386, stir ? Math.sin(p * 90) * 12 : 24, 210)}${adding ? `${spoon(x + 2, 158, BSUG[0], BSUG[1], -((p * 16) % 1) * 45)}${falling(x, 168, 398 - h, (p * 16) % 1, BSUG[0], 10, i + 7)}` : ''}${chip(x, 444, name, 34)}`;
      }).join('');
      const msg = end ? done_({ spoon: '설탕이 많은 쪽이 더 진해요', water: '물이 적은 쪽이 더 진해요', both: '설탕을 더 녹이니 더 진해졌어요' }[k], 34) : '';
      return svg(`${day('#f4f6fb')}${desk(400)}${cups}${chip(400, 80, SUB[k], 38)}${msg}`, '갈색설탕을 녹인 두 비커');
    }
    const juice = svg(`${day('#fff7e0')}${desk(400)}${[[230, .25, '가'], [570, .9, '나']].map(([x, c, n]) => `${liquid(x, 398, 170, 150, `rgb(255,${f(lerp(224, 140, c))},${f(lerp(140, 0, c))})`)}${glass(x, 398, 170, 200)}${chip(x, 464, n, 44)}`).join('')}${chip(400, 110, '같은 가루로 만든 주스', 38)}`, '색이 다른 주스 두 컵');
    const hookArt = () => juice;
    const FIRST = ['색으로는 알 수 없어요', '가루와 물의 양에 따라 진하기가 달라요', '어떤 컵이든 진하기는 같아요', '아직 잘 모르겠어요'];
    const PICK = [['L', '왼쪽이 더 진해요'], ['R', '오른쪽이 더 진해요'], ['S', '똑같아요']];
    const TRY = [
      { k: 'spoon', btn: '🥄 설탕 양 바꾸기', q: '같은 양의 물에 갈색설탕 <em>2숟가락</em>과 <em>10숟가락</em>. 어느 쪽이 진할까?', picks: PICK, whys: ['많이 넣은 쪽이 진할 것 같아서', '물이 같으니까', G], go: '🥄 녹이기', ans: ['R'], ms: 4600, play: p => two('spoon', p), result: { name: '설탕 양', what: '오른쪽이 더 진해요', note: '많이 녹은 쪽의 색이 진해요' } },
      { k: 'water', btn: '💧 물 양 바꾸기', q: '갈색설탕 5숟가락씩을 <em>물 조금</em>과 <em>물 많이</em>에. 어느 쪽이 진할까?', picks: PICK, whys: ['물이 적으면 진할 것 같아서', '설탕이 같으니까', G], go: '🥄 녹이기', ans: ['L'], ms: 4600, play: p => two('water', p), result: { name: '물 양', what: '왼쪽이 더 진해요', note: '물이 적은 쪽의 색이 진해요' } },
      { k: 'both', btn: '➕ 더 진하게', q: '오른쪽 비커에만 설탕을 <em>더 녹이면</em>?', picks: PICK, whys: ['더 녹이면 진해지니까', '물이 같으니까', G], go: '🥄 더 녹이기', ans: ['R'], ms: 4600, play: p => two('both', p), result: { name: '더 녹이기', what: '오른쪽이 더 진해요', note: '용질을 더 녹이면 진해져요' } },
    ];
    const card = i => i === 0 ? two('spoon', 1) : i === 1 ? two('water', 1) : i === 2 ? two('both', 1) : svg(`${day('#fff7e0')}${desk(400)}<rect x="290" y="160" width="220" height="240" rx="8" fill="#fff" stroke="#dee2e6" stroke-width="3"/>${liquid(400, 398, 170, 150, AMBER(.6))}${glass(400, 398, 170, 200)}${chip(400, 100, '비커 뒤에 흰 종이를 대요', 38)}${chip(400, 464, '색을 견주기 쉬워요', 34)}`, '흰 종이를 댄 비커');
    const Q_PRAC = [
      { q: '물의 양이 같을 때, 더 <em>진한</em> 용액은?', opts: ['녹은 설탕이 많은 용액', '녹은 설탕이 적은 용액', '비커가 큰 용액'], ans: '녹은 설탕이 많은 용액', hints: ['2숟가락과 10숟가락을 떠올려요.'], why: '맞아요! <em>용질이 많이</em> 녹을수록 진해요.', art: s => two('spoon', s ? 1 : 0) },
      { q: '같은 양의 가루를 녹였어요. 더 진한 것은?', opts: ['물이 적은 컵', '물이 많은 컵', '둘이 같아요'], ans: '물이 적은 컵', hints: ['물 조금, 물 많이 실험을 떠올려요.'], why: '맞아요! <em>용매가 적을수록</em> 진해요.', art: s => two('water', s ? 1 : 0) },
      { q: '<em>색이 더 진한</em> 주스는 어느 것일까요?', opts: ['가', '나'], ans: '나', keepOrder: true, cls: 'c2', hints: ['색을 잘 봐요.'], why: '맞아요! 색이 있는 용액은 <em>색</em>으로 진하기를 견줄 수 있어요.', art: () => juice },
    ];
    const Q_MYTH = [
      { q: '소금이 더는 녹지 않고 바닥에 남아 있어요. 친구가 “소금을 <em>더 넣으면</em> 더 진해져.”라고 해요. 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['더 넣은 소금은 녹을까요?'], why: '맞아요! 녹지 않고 <em>가라앉기만</em> 하면 진해지지 않아요.', art: s => svg(`${day()}${desk()}${liquid(400, 438, 230, 170)}${pile(400, 438, 210, s ? 70 : 34, SALT[0], SALT[1])}${glass(400, 438, 230, 230)}${s ? done_('더 넣은 소금은 바닥에 쌓여요', 34) : spoon(402, 140, SALT[0], SALT[1])}`, '바닥에 소금이 남은 비커') },
    ];
    window.SROOM.add({
      id: 's5135', labStep: 2, reviewLabel: '🎨 두 비커 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 같은 주스 가루인데 두 컵의 <em>색</em>이 달라요.`, sub: '무엇이 달랐던 걸까요?' }),
        S_.first({ art: hookArt, q: '두 컵의 <em>진하기</em>는 왜 다를까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '갈색설탕을 녹여 <em>색</em>을 견줘요.', art: k => two(k || 'spoon', 0), thumb: k => thumbOf(two(k, 1)), cases: TRY, after: conclude('용액의 진하기는 용질과 용매의 양에 따라 달라요. 용질이 많을수록, 용매가 적을수록 진해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['물의 양이 같으면 <em>설탕이 많이</em> 녹은 쪽이 진해요.', '설탕의 양이 같으면 <em>물이 적은</em> 쪽이 진해요.', '더 진하게 하려면 <em>용질을 더 녹이면</em> 돼요.', '색이 있는 용액은 <em>색</em>으로 진하기를 견줄 수 있어요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '주스를 <em>더 진하게</em> 만드는 방법 두 가지를 말해 봐요.', wonders: ['색이 없는 용액은 어떻게 견줄까?', '소금물은 어떻게 알까?', '물을 증발시키면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 용액의 진하기를 알아냈어요!`,
      qNames: { p0: '용질의 양', p1: '용매의 양', p2: '색으로 견주기', m0: '남은 용액에 더 넣기' },
      preds: predsOf([['try', TRY]]),
      talk: ['주스 가루를 물의 양이 다른 두 컵에 타고 색을 견줘 볼까? 흰 종이를 뒤에 대 봐요.', '“너무 진한 주스는 어떻게 하면 연해질까?”'],
      limits: ['색은 보기 쉽게 차이를 크게 그렸어요.', '색이 있어도 서로 다른 물질끼리는 색으로 진하기를 견줄 수 없어요.'],
    });
  }

  /* =========================================================
     s5136 메추리알의 높이 [6과03-02]
     ========================================================= */
  if (has('s5136')) {
    const egg = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><path d="M0 -32 C20 -32 30 -6 30 8 C30 26 17 34 0 34 C-17 34 -30 26 -30 8 C-30 -6 -20 -32 0 -32Z" fill="#f4e4c1" stroke="#8a6d3b" stroke-width="4"/>${[[-12, -8, 7], [10, 6, 9], [-4, 18, 5], [14, -14, 4], [-18, 12, 4], [2, -22, 3]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${f(r * .7)}" fill="#6b4a2a" opacity=".75"/>`).join('')}</g>`;
    const jar = (x, level, eggY) => `${liquid(x, 438, 190, level, '#dbeefc', .9)}${egg(x, eggY)}${glass(x, 438, 190, 270)}`;
    function drop(k, p) {
      const t = ease(seg(p, .1, .45)), end = p >= .9;
      let y, level = 180, extra = '';
      if (k === 'little') { y = lerp(110, 401, t); }
      else if (k === 'much') { const s = seg(p, .45, .8); y = t < 1 ? lerp(110, 330, t) : lerp(330, 272, ease(s)) + Math.sin(s * 12) * 6 * (1 - s); }
      else { const w = ease(seg(p, .15, .75)); level = 150 + 90 * w; y = p <= .15 ? 308 : lerp(308, 401, ease(seg(p, .3, .85))); if (p > .1 && p < .7) extra = `<g ${RJ}><path d="M250 96 L330 130 L316 170 L238 140Z" fill="#cfeaff" fill-opacity=".7" stroke="#4a8cb8" stroke-width="5"/></g><path d="M322 160 Q360 190 366 ${f(438 - level)}" fill="none" stroke="#74c0fc" stroke-width="10" ${RJ}/>`; }
      const tongs = p <= .1 && k !== 'water' ? `<path d="M352 40 Q356 70 378 100 M448 40 Q444 70 422 100" fill="none" stroke="#868e96" stroke-width="10" ${RJ}/>` : '';
      const label = { little: '각설탕 조금', much: '각설탕 많이', water: '물 더 넣기' }[k];
      const msg = end ? done_({ little: '메추리알이 가라앉았어요', much: '메추리알이 높이 떠올랐어요', water: '연해지니 메추리알이 가라앉았어요' }[k], 34) : '';
      return svg(`${day('#eef3fa')}${desk()}${jar(400, level, y)}${tongs}${extra}${chip(140, 200, label, 36)}${msg}`, '설탕물에 메추리알 넣기');
    }
    const abArt = (names, ys, q) => svg(`${day('#eef3fa')}${desk()}${jar(230, 180, ys[0])}${jar(570, 180, ys[1])}${chip(230, 484, names[0], 44)}${chip(570, 484, names[1], 44)}${q ? chip(400, 52, q, 38) : ''}`, '두 용액에 넣은 메추리알');
    const hookArt = () => abArt(['가', '나'], [110, 110], '색이 같은 두 설탕물');
    const FIRST = ['색이 같으면 진하기도 같아요', '넣은 물체가 뜨는 높이로 알 수 있어요', '냄새를 맡으면 알 수 있어요', '아직 잘 모르겠어요'];
    const PICK = [['D', '바닥에 가라앉아요'], ['U', '높이 떠올라요']];
    const TRY = [
      { k: 'little', btn: '⬜ 각설탕 조금', q: '각설탕을 <em>조금</em> 녹인 물에 메추리알을 넣으면?', picks: PICK, whys: ['알이 무거워 보여서', '설탕물이면 뜰 것 같아서', G], go: '🥚 넣기', ans: ['D'], ms: 4200, play: p => drop('little', p), result: { name: '연한 설탕물', what: '바닥에 가라앉아요', note: '각설탕을 조금 녹였어요' } },
      { k: 'much', btn: '🧊 각설탕 많이', q: '각설탕을 <em>많이</em> 녹인 물에 넣으면?', picks: PICK, whys: ['진하면 뜰 것 같아서', '같은 알이라 똑같을 것 같아서', G], go: '🥚 넣기', ans: ['U'], ms: 4600, play: p => drop('much', p), result: { name: '진한 설탕물', what: '높이 떠올라요', note: '각설탕을 많이 녹였어요' } },
      { k: 'water', btn: '💧 물 더 넣기', q: '알이 떠 있는 설탕물에 <em>물을 더</em> 넣으면?', picks: [['D', '알이 가라앉아요'], ['U', '계속 떠 있어요']], whys: ['설탕물이 연해지니까', '설탕이 그대로 있으니까', G], go: '💧 물 붓기', ans: ['D'], ms: 4600, play: p => drop('water', p), result: { name: '물 더 넣기', what: '알이 가라앉아요', note: '용액이 연해졌어요' } },
    ];
    const card = i => i === 0 ? drop('much', 1) : i === 1 ? drop('little', 1) : i === 2 ? drop('water', 1) : svg(`${day('#e9f6ff')}${chip(400, 150, '간장을 담글 때', 46)}${chip(400, 240, '소금물에 달걀을 띄워', 46)}${chip(400, 330, '소금물의 진하기를 확인해요', 46, '#c2255c')}`, '간장 담글 때 달걀 띄우기');
    const Q_PRAC = [
      { q: '<em>더 진한</em> 설탕물은 어느 것일까요?', opts: ['가', '나'], ans: '가', keepOrder: true, cls: 'c2', hints: ['메추리알이 뜬 높이를 봐요.'], why: '맞아요! 알이 <em>높이 떠오른</em> 쪽이 더 진해요.', art: s => abArt(s ? ['가: 진함', '나: 연함'] : ['가', '나'], [272, 401]) },
      { q: '소금물 바닥에 가라앉은 메추리알을 <em>띄우려면</em>?', opts: ['소금을 더 녹여요', '물을 더 부어요', '비커를 흔들어요'], ans: '소금을 더 녹여요', hints: ['어떤 용액에서 알이 떠올랐나요?'], why: '맞아요! 용액을 <em>진하게</em> 하면 떠올라요.', art: s => abArt(s ? ['전', '후'] : ['지금', '?'], [401, s ? 272 : 401]) },
    ];
    window.SROOM.add({
      id: 's5136', labStep: 2, reviewLabel: '🥚 메추리알 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 두 설탕물은 <em>색이 같아요</em>. 어느 쪽이 더 진할까요?`, sub: '맛보지 않고 알아내 봐요.' }),
        S_.first({ art: hookArt, q: '색으로 알 수 없는 <em>진하기</em>는 어떻게 견줄까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>메추리알</em>을 넣어 뜨는 높이를 봐요.', art: k => drop(k || 'little', 0), thumb: k => thumbOf(drop(k, 1)), cases: TRY, after: conclude('용액에 넣은 물체가 뜨는 정도로 상대적인 진하기를 견줄 수 있어요. 물체가 높이 떠오를수록 진한 용액이에요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: ['<em>진한</em> 용액에서는 물체가 높이 떠올라요.', '<em>연한</em> 용액에서는 가라앉을 수 있어요.', '진한 용액에 물을 더 넣으면 <em>연해져요</em>.', '생활에서도 이 방법으로 <em>진하기</em>를 확인해요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '색이 같은 두 용액의 <em>진하기</em>를 견주는 방법을 말해 봐요.', wonders: ['어떤 물체로도 될까?', '바닷물에서는 더 잘 뜰까?', '알이 중간에 뜨게 하려면?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 뜨는 높이로 진하기를 견줬어요!`,
      qNames: { p0: '더 진한 설탕물', p1: '띄우는 방법' },
      preds: predsOf([['try', TRY]]),
      talk: ['컵에 방울토마토를 넣고 설탕을 한 숟가락씩 녹여 가며 언제 떠오르는지 세어 볼까?', '“바다에서 몸이 더 잘 뜨는 까닭은 뭘까?”'],
      limits: ['메추리알이 뜨려면 설탕이 꽤 많이 녹아야 해요. 신선도에 따라 알이 뜨는 정도가 달라질 수 있어요.', '상한 알은 맹물에서도 뜨니 신선한 알로 해요.'],
    });
  }

  /* =========================================================
     s5137 생활 속 용액 [6과03-03]
     ========================================================= */
  if (has('s5137')) {
    const MIX = { salt: { n: '소금물', col: '#cfeaff', sink: 0, pc: '#fff' }, vit: { n: '식초 탄 물', col: '#f6efc4', sink: 0, pc: '#fff' }, mis: { n: '미숫가루 탄 물', col: '#d9b98a', sink: 1, pc: '#b98d55' }, mud: { n: '흙탕물', col: '#a9825c', sink: 1, pc: '#6b4a2e' } };
    function rest(k, p) {
      const m = MIX[k], stir = p > 0 && p < .3, t = ease(seg(p, .35, .85)), end = p >= .9;
      const dots = m.sink ? Array.from({ length: 70 }, (_, i) => { const x = 305 + rnd(i * 2 + 1, 190), y0 = 270 + rnd(i * 2 + 2, 155), y1 = 424 - rnd(i + 90, 26); return `<circle cx="${f(x + (stir ? Math.sin(p * 80 + i) * 14 : 0))}" cy="${f(lerp(y0, y1, t))}" r="${f(3 + rnd(i + 7, 3))}" fill="${m.pc}"/>`; }).join('') : '';
      const col = m.sink ? `rgb(${k === 'mud' ? `${f(lerp(169, 205, t))},${f(lerp(130, 190, t))},${f(lerp(92, 170, t))}` : `${f(lerp(217, 238, t))},${f(lerp(185, 224, t))},${f(lerp(138, 195, t))}`})` : m.col;
      const msg = end ? done_(m.sink ? '바닥에 가라앉는 것이 생겼어요' : '가라앉는 것 없이 그대로예요') : '';
      return svg(`${day()}${desk()}${liquid(400, 438, 220, 190, col)}${dots}${glass(400, 438, 220, 250)}${stir ? rod(400 + Math.sin(p * 80) * 44, 420, Math.sin(p * 80) * 12, 250) : ''}${p > .3 && !end ? clock(170, 250, t) : ''}${chip(400, 110, m.n, 42)}${msg}`, `${m.n}을 저은 뒤 그대로 두기`);
    }
    const bottle = (x, col, body, cap = '#495057') => `<g transform="translate(${x} 0)" ${RJ}>${body || ''}<path d="M-20 200 H20 V232 Q52 244 52 274 V404 Q52 420 36 420 H-36 Q-52 420 -52 404 V274 Q-52 244 -20 232Z" fill="${col}" stroke="#495057" stroke-width="5"/><rect x="-24" y="178" width="48" height="24" rx="6" fill="${cap}"/></g>`;
    const shelf = svg(`${day('#fdf3e3')}${desk(422)}${bottle(140, '#ffe8a3', '', '#e8590c')}${bottle(310, '#b2f2bb', '', '#2b8a3e')}${bottle(490, '#a5d8ff', '', '#1864ab')}${bottle(660, '#fcc2d7', '', '#a61e4d')}${chip(140, 476, '식초', 34)}${chip(310, 476, '물비누', 34)}${chip(490, 476, '유리 세정제', 34)}${chip(660, 476, '구강 청결제', 34)}${chip(400, 90, '집에 있는 병들', 42)}`, '식초, 물비누, 유리 세정제, 구강 청결제');
    const hookArt = () => shelf;
    const FIRST = ['섞인 것은 모두 용액이에요', '고르게 섞여 가라앉지 않는 것이 용액이에요', '용액은 과학실에만 있어요', '아직 잘 모르겠어요'];
    const PICK = [['S', '가라앉는 것이 생겨요'], ['K', '고르게 섞인 채예요']];
    const WHY = ['녹지 않는 가루가 있을 것 같아서', '다 녹았을 것 같아서', G];
    const TRY = ['salt', 'vit', 'mis', 'mud'].map(k => ({ k, btn: { salt: '🧂 소금물', vit: '🍶 식초 탄 물', mis: '🥤 미숫가루 물', mud: '🟫 흙탕물' }[k], q: `<em>${MIX[k].n}</em>을 저은 뒤 가만히 두면?`, picks: PICK, whys: WHY, go: '⏰ 저어 두기', ans: [MIX[k].sink ? 'S' : 'K'], ms: 4600, play: p => rest(k, p), result: { name: MIX[k].n, what: MIX[k].sink ? '가라앉는 것이 생겨요' : '고르게 섞인 채예요', note: MIX[k].sink ? '용액이 아니에요' : '용액이에요' } }));
    const list = (title, a, b, c) => svg(`${day('#fff7e0')}${chip(400, 120, title, 50, '#c2255c')}${chip(400, 230, a, 42)}${chip(400, 320, b, 42)}${chip(400, 410, c, 42)}`, title);
    const card = i => i === 0 ? list('먹고 마실 때', '식초를 넣어 음식 만들기', '발포 바이타민 물', '운동 뒤 스포츠 음료') : i === 1 ? list('씻고 닦을 때', '물비누로 손 씻기', '유리 세정제로 창 닦기', '구강 청결제로 입 헹구기') : i === 2 ? list('치료하고 기를 때', '병원에서 맞는 수액', '약이 든 주사액', '식물 영양제') : list('용액이라 좋은 점', '고르게 섞여 있어요', '진하기를 알맞게 맞춰요', '쓰기 편해요');
    const Q_PRAC = [
      { q: '환자에게 놓는 <em>수액</em>이 용액이라 좋은 점은?', opts: ['필요한 것을 알맞은 진하기로 넣어요', '바닥에 가라앉아 오래 남아요', '색이 예뻐서 기분이 좋아요'], ans: '필요한 것을 알맞은 진하기로 넣어요', hints: ['용액은 진하기를 맞출 수 있어요.'], why: '맞아요! 약과 영양을 <em>알맞은 진하기</em>로 넣어요.', art: () => list('수액', '병원에서 천천히', '몸에 넣어 주는', '용액이에요') },
      { q: '청소용 소독제 원액은 피부에 자극을 줘요. 어떻게 쓰면 좋을까요?', opts: ['물에 타서 알맞은 진하기로 써요', '원액을 손에 바로 발라요', '다른 세제와 마구 섞어요'], ans: '물에 타서 알맞은 진하기로 써요', hints: ['용매를 더하면 어떻게 될까요?'], why: '맞아요! 어른이 <em>설명서대로</em> 묽혀서 써요.', art: () => svg(`${day('#e9f6ff')}${desk(422)}${bottle(400, '#a5d8ff', '', '#1864ab')}${chip(400, 100, '소독제 원액', 42)}`, '소독제 병') },
      { q: '다음 중 <em>용액이 아닌</em> 것은?', opts: ['미숫가루를 탄 물', '설탕물', '유리 세정제'], ans: '미숫가루를 탄 물', hints: ['가만히 두면 가라앉는 것은?'], why: '맞아요! 가라앉는 것이 생기면 <em>용액이 아니에요</em>.', art: s => rest('mis', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5137', labStep: 2, reviewLabel: '⏰ 비커 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 우리 집에도 <em>여러 가지 액체</em>가 있어요.`, sub: '어떤 것이 용액일까요?' }),
        S_.first({ art: hookArt, q: '<em>용액</em>은 어떤 것일까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c2', head: '저은 뒤 <em>가만히 두고</em> 지켜봐요.', art: k => rest(k || 'salt', 0), thumb: k => thumbOf(rest(k, 1)), cases: TRY, after: conclude('용액은 용질이 고르게 섞여 있어 가만히 두어도 가라앉지 않아요. 음식, 청소, 치료처럼 생활 여러 곳에서 용액을 써요.') }),
        S_.concept({ head: '생활 속 용액을 찾아봐요. 카드를 눌러요.', cards: ['<em>먹고 마실 때</em> 용액을 써요.', '<em>씻고 닦을 때</em>도 용액을 써요.', '<em>치료</em>하거나 <em>식물을 기를 때</em>도 써요.', '용액은 <em>진하기를 맞춰</em> 쓸 수 있어 편리해요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>용액이 필요한 까닭</em>을 알리는 한 문장을 만들어 말해 봐요.', wonders: ['우리 집 용액은 몇 가지일까?', '수액은 어떻게 만들까?', '친환경 세제는 뭐가 다를까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 생활 속 용액을 찾았어요!`,
      qNames: { p0: '수액', p1: '소독제 묽히기', p2: '용액이 아닌 것' },
      preds: predsOf([['try', TRY]]),
      talk: ['집에서 용액을 함께 찾고 “왜 액체에 녹여 놓았을까?” 이야기해 볼까? 용액의 필요성을 알리는 그림 포스터도 만들어 봐요.', '세제와 소독제는 어른만 만지고, 아이는 눈으로만 봐요.'],
      limits: ['식초와 세제도 여러 물질이 물에 고르게 섞인 용액이에요. 우유처럼 겉보기에는 고른데 용액이 아닌 것도 있어요.', '미숫가루와 흙이 다 가라앉는 데는 실제로 더 오래 걸려요.'],
    });
  }
})();
