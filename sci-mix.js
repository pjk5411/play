/* =========================================================
   과학 탑 5학년 2학기 「혼합물의 분리」 (jaeverse 과학 박재국)
   차시 순서·활동은 미래엔 과학 5-2 지도서(2022 개정) 1단원을 보고 맞춤.
   글·그림은 옮기지 않고 새로 만듦.
   s5211 [6과05-01] 혼합물이란 (1~2차시)
   s5212 [6과05-01] 분리하는 까닭 (3차시)
   s5213 [6과05-01] 모래와 자갈 (4차시)
   s5214 [6과05-01] 물과 기름 (5차시)
   s5215 [6과05-02] 소금과 모래 (6~7차시)
   s5216 [6과05-03] 분리를 이용한 장치 (8~12차시)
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
  const nid = () => 'mx' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const day = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const desk = (y = 440) => `<path d="M0 ${y} H800 V500 H0Z" fill="#d8b98f"/><path d="M0 ${y} H800" stroke="#a9855a" stroke-width="5"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const done_ = (t, fs = 34, x = 400, y = 482) => chip(x, y, t, fs, '#047857');
  const talk = (a, b) => svg(`${day()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="44" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="44" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const list = (title, lines) => svg(`${day('#fff7e0')}${chip(400, 110, title, 50, '#c2255c')}${lines.map((t, i) => chip(400, 220 + i * 90, t, 40)).join('')}`, title);
  const predsOf = ALL => rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }));
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const yesNo = ['⭕ 맞아요', '❌ 아니에요'];
  const G = '그냥 그럴 것 같아서';
  const DK = '아직 잘 모르겠어요';
  const rnd = (i, m) => (((Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1 + 1) % 1) * m;

  /* ---------- 공통 그림 ---------- */
  // 자갈 하나 (울퉁불퉁)
  const stone = (x, y, r, i) => { const cols = ['#adb5bd', '#c9a27e', '#b0705a', '#e9ecef', '#8d99a6']; const n = 7; const pts = Array.from({ length: n }, (_, k) => { const a = k / n * Math.PI * 2 + i, rr = r * (.78 + rnd(i * 9 + k, .34)); return `${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr * .82)}`; }); return `<path d="M${pts.join(' L')}Z" fill="${cols[i % cols.length]}" stroke="#5c5550" stroke-width="3" ${RJ}/>`; };
  const grain = (x, y, r = 4, col = '#e3b95f') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${col}" stroke="#a9813c" stroke-width="1"/>`;
  const sandHeap = (cx, by, w, hh, col = '#eccb7a', seed = 0) => hh <= 1 ? '' : `<path d="M${cx - w / 2} ${by} C${cx - w / 4} ${f(by - hh * 1.4)} ${cx + w / 4} ${f(by - hh * 1.4)} ${cx + w / 2} ${by}Z" fill="${col}" stroke="#a9813c" stroke-width="3" ${RJ}/>${Array.from({ length: Math.round(w * hh / 220) }, (_, i) => grain(cx - w * .3 + rnd(i + seed, w * .6), by - 4 - rnd(i * 3 + seed, hh * .7), 3, '#d9a441')).join('')}`;
  const magnifier = (x, y, r = 70) => `<g ${RJ}><path d="M${f(x + r * .7)} ${f(y + r * .7)} l${f(r * .8)} ${f(r * .8)}" stroke="#6b4a2e" stroke-width="22"/><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#d0ebff" fill-opacity=".25" stroke="#495057" stroke-width="10"/></g>`;
  const bowl = (cx, cy, w, inner) => `<g ${RJ}><path d="M${cx - w / 2} ${cy} Q${cx - w / 2 + 16} ${cy + w * .42} ${cx} ${cy + w * .42} Q${cx + w / 2 - 16} ${cy + w * .42} ${cx + w / 2} ${cy}Z" fill="#fff" stroke="#868e96" stroke-width="6"/><ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="${w * .1}" fill="#f8f9fa" stroke="#868e96" stroke-width="6"/>${inner}</g>`;
  const drop = (x, y, r, col = '#a5d8ff', edge = '#1c7ed6') => `<path d="M${f(x)} ${f(y - r * 1.5)} C${f(x + r)} ${f(y - r * .4)} ${f(x + r)} ${f(y + r)} ${f(x)} ${f(y + r)} C${f(x - r)} ${f(y + r)} ${f(x - r)} ${f(y - r * .4)} ${f(x)} ${f(y - r * 1.5)}Z" fill="${col}" stroke="${edge}" stroke-width="2"/>`;
  const liquid = (cx, by, w, h, col = '#cfeaff', op = .9) => h <= 2 ? '' : `<path d="M${cx - w / 2 + 3} ${f(by - h)} H${cx + w / 2 - 3} V${by - 14} Q${cx + w / 2 - 3} ${by - 3} ${cx + w / 2 - 16} ${by - 3} H${cx - w / 2 + 16} Q${cx - w / 2 + 3} ${by - 3} ${cx - w / 2 + 3} ${by - 14}Z" fill="${col}" fill-opacity="${op}"/>`;
  const glass = (cx, by, w, h) => `<g fill="none" ${RJ}><path d="M${cx - w / 2 - 12} ${by - h} Q${cx - w / 2} ${by - h + 2} ${cx - w / 2} ${by - h + 16} V${by - 16} Q${cx - w / 2} ${by} ${cx - w / 2 + 16} ${by} H${cx + w / 2 - 16} Q${cx + w / 2} ${by} ${cx + w / 2} ${by - 16} V${by - h}" stroke="#4a8cb8" stroke-width="6"/><path d="M${cx - w / 2 + 14} ${by - h + 26} V${by - 40}" stroke="#fff" stroke-width="6" opacity=".7"/></g>`;
  const rod = (x, y, a = 0, len = 190) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})"><path d="M0 0 V${-len}" stroke="#74a9d0" stroke-width="10" stroke-opacity=".9" ${RJ}/></g>`;

  /* =========================================================
     s5211 혼합물이란 [6과05-01]
     ========================================================= */
  if (has('s5211')) {
    const grains = (cx, cy) => Array.from({ length: 46 }, (_, i) => { const x = cx - 130 + rnd(i * 2, 260), y = cy - 8 + rnd(i * 2 + 1, 56) - Math.abs(x - cx) * .08; return i % 3 === 0 ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="15" ry="11" fill="#f6e3a1" stroke="#a9813c" stroke-width="3"/>` : i % 3 === 1 ? `<ellipse cx="${f(x)}" cy="${f(y)}" rx="11" ry="9" fill="#9b2c3a" stroke="#5c1621" stroke-width="3"/>` : grain(x, y, 6, '#ffd43b'); }).join('');
    const conglomerate = (cx, cy) => `<path d="M${cx - 130} ${cy + 80} C${cx - 160} ${cy - 20} ${cx - 90} ${cy - 90} ${cx - 10} ${cy - 76} C${cx + 90} ${cy - 96} ${cx + 160} ${cy - 10} ${cx + 126} ${cy + 66} C${cx + 90} ${cy + 108} ${cx - 90} ${cy + 108} ${cx - 130} ${cy + 80}Z" fill="#b89b72" stroke="#6b5637" stroke-width="6" ${RJ}/>${Array.from({ length: 90 }, (_, i) => grain(cx - 110 + rnd(i, 220), cy - 56 + rnd(i + 300, 140), 3, '#d9bd7d')).join('')}${[[-70, -20, 34], [20, -40, 26], [78, 6, 32], [-20, 34, 40], [58, 58, 22], [-90, 46, 22]].map(([x, y, r], i) => stone(cx + x, cy + y, r, i)).join('')}`;
    const soil = (cx, cy) => `<path d="M${cx - 150} ${cy + 80} C${cx - 110} ${cy - 40} ${cx + 110} ${cy - 40} ${cx + 150} ${cy + 80}Z" fill="#8b5e3c" stroke="#5c3a1e" stroke-width="5" ${RJ}/>${Array.from({ length: 60 }, (_, i) => grain(cx - 90 + rnd(i, 180), cy + rnd(i + 50, 70), 4, i % 2 ? '#c99a6b' : '#6b4a2e')).join('')}${[[-50, 40, 20], [42, 20, 16], [70, 58, 14]].map(([x, y, r], i) => stone(cx + x, cy + y, r, i)).join('')}<path d="M${cx - 16} ${cy - 6} q-30 30 -16 62 m16 -62 q30 26 26 64 m-30 -40 q-24 8 -36 24" fill="none" stroke="#e9d8b0" stroke-width="6" ${RJ}/><path d="M${cx + 30} ${cy + 66} q22 -18 44 -4 q-22 18 -44 4z" fill="#b5893f" stroke="#7c5c24" stroke-width="3"/>`;
    const dish = (cx, cy, t) => `<ellipse cx="${cx}" cy="${cy + 40}" rx="140" ry="50" fill="#e9ecef" stroke="#868e96" stroke-width="6"/>${t < 1 ? `<ellipse cx="${cx}" cy="${cy + 38}" rx="${f(110 * (1 - t * .9))}" ry="${f(34 * (1 - t * .9))}" fill="#a5d8ff"/>` : ''}${t > .5 ? Array.from({ length: Math.round((t - .5) * 60) }, (_, i) => `<rect x="${f(cx - 80 + rnd(i, 160))}" y="${f(cy + 20 + rnd(i + 70, 36))}" width="8" height="8" rx="2" fill="#fff" stroke="#8d99a6" stroke-width="1.5"/>`).join('') : ''}<g transform="translate(${cx + 130} ${cy - 90})"><circle r="30" fill="#ffd43b" stroke="#f08c00" stroke-width="4"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -40 v-14" stroke="#f08c00" stroke-width="6" ${RJ} transform="rotate(${i * 45})"/>`).join('')}</g>`;
    const OB = { grain: { n: '잡곡', parts: ['콩', '팥', '좁쌀'] }, rock: { n: '역암 (돌)', parts: ['자갈', '모래', '진흙'] }, soil: { n: '화단 흙', parts: ['흙', '작은 돌', '식물 뿌리'] }, sea: { n: '바닷물', parts: ['물', '소금'] } };
    function look(k, p) {
      const o = OB[k], t = ease(seg(p, .1, .7)), end = p >= .8, cx = 270, cy = 250;
      const obj = k === 'grain' ? bowl(cx, cy, 320, grains(cx, cy)) : k === 'rock' ? conglomerate(cx, cy) : k === 'soil' ? soil(cx, cy) : dish(cx, cy - 20, p > 0 ? ease(seg(p, .1, .8)) : 0);
      const mag = k !== 'sea' && p > 0 && !end ? magnifier(lerp(170, 360, t), 240 + Math.sin(t * 6) * 40) : '';
      const names = end ? `<rect x="540" y="110" width="230" height="${o.parts.length * 80 + 60}" rx="24" fill="#fff" stroke="#f59f00" stroke-width="6"/>${chip(655, 160, '섞인 것', 32, '#c2255c')}${o.parts.map((n, i) => chip(655, 234 + i * 76, n, 44)).join('')}` : `<text x="655" y="290" font-size="120" text-anchor="middle" fill="#e8590c">?</text>`;
      return svg(`${day()}${desk(420)}${obj}${mag}${names}${chip(270, 70, o.n, 44)}${end ? done_(k === 'sea' ? '물이 마르자 소금이 남았어요' : '여러 물질이 섞여 있어요', 34, 290, 478) : ''}`, `${o.n} 살펴보기`);
    }
    const hookArt = () => svg(`${day('#fdf3e3')}${desk(420)}${bowl(400, 270, 300, `<path d="M300 268 C340 214 390 214 400 250 C410 214 470 218 500 268Z" fill="#fff" stroke="#adb5bd" stroke-width="4"/>`)}${[[150, 150, -24, '#fff', '설탕'], [650, 150, 24, '#f1f3f5', '소금']].map(([x, y, a, c, n]) => `<g transform="translate(${x} ${y}) rotate(${a})" ${RJ}><path d="M0 14 V96" stroke="#8a949e" stroke-width="14"/><ellipse rx="44" ry="24" fill="#c8d0d8" stroke="#6c757d" stroke-width="5"/><path d="M-32 -8 C-18 -40 18 -40 32 -8Z" fill="${c}" stroke="#adb5bd" stroke-width="3"/></g>${chip(x, 320, n, 44)}`).join('')}`, '설탕과 소금을 그릇에 섞기');
    const FIRST = ['섞으면 새로운 한 가지 물질이 돼요', '섞여도 각 물질의 성질은 그대로예요', '하나만 남고 하나는 없어져요', DK];
    const WHY = ['눈으로 보니 구별될 것 같아서', '집에서 본 적이 있어서', G];
    const mk = (k, ans, wrong, what) => ({ k, btn: `${{ grain: '🌾', rock: '🪨', soil: '🌱', sea: '🌊' }[k]} ${OB[k].n.split(' ')[0]}`, q: `<em>${OB[k].n}</em>에는 무엇이 들어 있을까요?`, picks: [['A', ans], ['B', wrong], ['C', '한 가지 물질만']], whys: WHY, go: k === 'sea' ? '☀️ 말려 보기' : '🔍 살펴보기', ans: ['A'], ms: 4200, play: p => look(k, p), result: { name: OB[k].n, what: ans, note: what } });
    const SEE = [mk('grain', '콩, 팥, 좁쌀', '쌀만 가득', '모양과 색이 그대로예요'), mk('rock', '자갈, 모래, 진흙', '쇠와 나무', '하나의 돌 안에 섞여 있어요'), mk('soil', '흙, 작은 돌, 뿌리', '설탕과 소금', '골라낼 수 있어요'), mk('sea', '물과 소금', '물과 설탕', '맛보지 않고 말려서 알아요')];
    const card = i => i === 0 ? list('혼합물이란?', ['두 가지 이상의 물질이', '성질이 변하지 않은 채', '서로 섞여 있는 것']) : i === 1 ? look('grain', 1) : i === 2 ? list('우리 주변의 혼합물', ['설탕물 = 설탕 + 물', '흙탕물 = 흙 + 물', '공기 = 여러 가지 기체']) : look('rock', 1);
    const Q_MYTH = [{ q: '친구가 말해요. “설탕에 소금을 섞으면 <em>새로운 맛의 새 물질</em>이 돼.” 맞을까요?', opts: yesNo, ans: yesNo[1], keepOrder: true, cls: 'c2', hints: ['섞은 설탕과 소금은 그대로 있을까요?'], why: '맞아요! <em>단맛과 짠맛</em>이 그대로 나요.', art: s => s ? hookArt() : talk('“섞으면 전혀 다른', '새 물질이 돼.”') }];
    const Q_PRAC = [
      { q: '<em>혼합물</em>에 대한 설명으로 옳은 것은?', opts: ['섞여도 각 물질의 성질은 그대로예요', '섞이면 모두 새 물질이 돼요', '눈으로 구별되면 혼합물이 아니에요'], ans: '섞여도 각 물질의 성질은 그대로예요', hints: ['잡곡 속 팥의 색은 어땠나요?'], why: '맞아요! 그래서 <em>골라낼 수</em> 있어요.', art: () => look('grain', 0) },
      { q: '잡곡에서 콩과 팥을 <em>찾을 수 있는</em> 까닭은?', opts: ['색과 모양이 변하지 않아서', '섞이면서 색이 바뀌어서', '모두 같은 물질이라서'], ans: '색과 모양이 변하지 않아서', hints: ['성질이 변했다면 알아볼 수 있을까요?'], why: '맞아요! <em>성질이 그대로</em>예요.', art: s => look('grain', s ? 1 : 0) },
      { q: '다음 중 <em>혼합물</em>은?', opts: ['미숫가루를 탄 물', '숟가락으로 뜬 소금 알갱이 하나', '물을 얼린 얼음 한 조각'], ans: '미숫가루를 탄 물', hints: ['두 가지 이상이 섞인 것을 찾아요.'], why: '맞아요! <em>미숫가루와 물</em>이 섞여 있어요.', art: () => list('골라 보아요', ['두 가지 이상의 물질이', '섞여 있는 것은?']) },
    ];
    window.SROOM.add({
      id: 's5211', labStep: 2, reviewLabel: '🔍 살펴보기 다시',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>설탕과 소금</em>을 섞었어요. 어떤 맛이 날까요?`, sub: '맛보지 말고 먼저 생각해 봐요.' }),
        S_.first({ art: hookArt, q: '물질을 <em>섞으면</em> 어떻게 될까?', opts: FIRST }),
        S_.trials({ key: 'see', cols: 'c2', head: '여러 가지를 <em>자세히</em> 살펴봐요.', art: k => look(k || 'grain', 0), thumb: k => thumbOf(look(k, 1)), cases: SEE, after: conclude('두 가지 이상의 물질이 성질이 변하지 않은 채 서로 섞여 있는 것을 혼합물이라고 해요. 우리 주변의 많은 것이 혼합물이에요.') }),
        S_.concept({ head: '새 낱말을 알아볼까요? 카드를 눌러요.', cards: ['여러 물질이 성질이 변하지 않고 섞인 것이 <em>혼합물</em>이에요.', '섞여 있어도 <em>색과 모양</em>으로 찾을 수 있는 것이 있어요.', '<em>설탕물, 흙탕물, 공기</em>도 혼합물이에요.', '돌처럼 <em>한 덩어리</em>인 혼합물도 있어요.'], art: card }),
        S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>혼합물</em>이 무엇인지 우리 집의 예를 들어 말해 봐요.', wonders: ['우유도 혼합물일까?', '공기에는 무엇이 섞였을까?', '섞인 것을 다시 나눌 수 있을까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 혼합물을 알아냈어요!`,
      qNames: { m0: '섞으면 새 물질', p0: '혼합물의 뜻', p1: '잡곡에서 찾기', p2: '혼합물 고르기' },
      preds: predsOf([['see', SEE]]),
      talk: ['부엌에서 섞여 있는 것을 함께 찾아 볼까? (잡곡, 멸치볶음, 과일 샐러드) 무엇이 섞였는지 말해 봐요.', '“비빔밥은 혼합물일까? 왜?”'],
      limits: ['역암의 자갈과 모래는 돌에서 손으로 쉽게 떨어지지 않아요. 눈이나 돋보기로 살펴봐요.', '바닷물에는 소금 말고도 여러 물질이 조금씩 녹아 있어요.'],
    });
  }

  /* =========================================================
     s5212 분리하는 까닭 [6과05-01]
     ========================================================= */
  if (has('s5212')) {
    const arrow = (x, y) => `<path d="M${x - 30} ${y} h56 l-20 -18 m20 18 l-20 18" fill="none" stroke="#e8590c" stroke-width="11" ${RJ}/>`;
    const RAW = {
      cane: `<g ${RJ}>${[-44, 0, 44].map((x, i) => `<path d="M${x} 110 L${x + (i - 1) * 12} -90" stroke="#94d82d" stroke-width="24"/>${[-40, 20, 70].map(y => `<path d="M${x + (i - 1) * 12 * (110 - y) / 200 - 14} ${y} h28" stroke="#5c940d" stroke-width="6"/>`).join('')}<path d="M${x + (i - 1) * 12} -90 q-30 -40 -60 -20 M${x + (i - 1) * 12} -90 q24 -44 56 -26" fill="none" stroke="#37b24d" stroke-width="12"/>`).join('')}</g>`,
      sea: `<g ${RJ}><path d="M-110 -20 q28 -30 56 0 t56 0 t56 0 t52 0 V90 H-110Z" fill="#74c0fc" stroke="#1c7ed6" stroke-width="6"/><path d="M-90 30 q22 -20 44 0 t44 0 t44 0" fill="none" stroke="#fff" stroke-width="6"/></g>`,
      sesame: `<g>${Array.from({ length: 70 }, (_, i) => `<ellipse cx="${f(-80 + rnd(i, 160))}" cy="${f(10 + rnd(i + 9, 60) - 20)}" rx="10" ry="6" fill="#e9c46a" stroke="#a9813c" stroke-width="2" transform="rotate(${f(rnd(i, 180))} ${f(-80 + rnd(i, 160))} ${f(10 + rnd(i + 9, 60) - 20)})"/>`).join('')}</g>`,
      rubber: `<g ${RJ}><path d="M-46 110 C-30 40 -40 -30 -30 -100 H34 C40 -30 28 40 48 110Z" fill="#a9825c" stroke="#6b4a2e" stroke-width="6"/><path d="M-30 -40 L26 0" stroke="#fff" stroke-width="10"/><path d="M26 0 q6 20 0 30" stroke="#fff" stroke-width="8" fill="none"/><path d="M6 46 H50 L44 78 H12Z" fill="#e9ecef" stroke="#495057" stroke-width="4"/></g>`,
    };
    const OUT = {
      cane: `<path d="M-80 70 C-50 -40 50 -40 80 70Z" fill="#fff" stroke="#adb5bd" stroke-width="6" ${RJ}/>`,
      sea: `<path d="M-80 70 C-50 -20 50 -20 80 70Z" fill="#f8f9fa" stroke="#8d99a6" stroke-width="6" ${RJ}/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${-50 + i * 18}" y="${30 + (i % 3) * 8}" width="12" height="12" fill="#fff" stroke="#8d99a6" stroke-width="2"/>`).join('')}`,
      sesame: `<g ${RJ}><path d="M-30 -60 V-30 Q-56 -16 -56 12 V84 Q-56 96 -44 96 H44 Q56 96 56 84 V12 Q56 -16 30 -30 V-60Z" fill="#e8b339" stroke="#8a6116" stroke-width="6"/><rect x="-34" y="-84" width="68" height="26" rx="6" fill="#c92a2a"/></g>`,
      rubber: `<g ${RJ}><path d="M-60 74 V-10 L-74 -44 Q-78 -58 -66 -60 Q-56 -60 -50 -46 L-40 -20 V-70 Q-40 -82 -28 -82 Q-18 -82 -18 -70 V-20 V-82 Q-18 -94 -6 -94 Q6 -94 6 -82 V-20 V-74 Q6 -86 18 -86 Q30 -86 30 -74 V-16 V-54 Q30 -66 42 -66 Q54 -66 54 -52 V74Z" fill="#f783ac" stroke="#a61e4d" stroke-width="6"/></g>`,
    };
    const T = { cane: ['사탕수수', '설탕', '사탕·과자를 만들어요'], sea: ['바닷물', '소금', '요리할 때 써요'], sesame: ['참깨', '참기름', '음식에 넣어요'], rubber: ['고무나무', '고무 수액', '고무장갑을 만들어요'] };
    function get(k, p) {
      const [raw, out, use] = T[k], go = ease(seg(p, .15, .7)), end = p >= .8;
      return svg(`${day(end ? '#e9f9ee' : '#eef7ff')}<g transform="translate(190 240)">${RAW[k]}</g>${arrow(400, 240)}${p > .2 ? `<g transform="translate(600 ${f(lerp(290, 240, go))}) scale(${f(.4 + .6 * go)})" opacity="${f(go)}">${OUT[k]}</g>` : `<text x="600" y="290" font-size="140" text-anchor="middle" fill="#e8590c">?</text>`}${chip(190, 400, raw, 44)}${end ? `${chip(600, 400, out, 44, '#c2255c')}${done_(use, 34)}` : ''}`, `${raw}에서 필요한 물질을 분리하기`);
    }
    const pan = gold => `${day('#e7f5ff')}<path d="M0 300 q100 -30 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#74c0fc"/><path d="M0 420 q200 -50 400 0 t400 0 V500 H0Z" fill="#e3b95f"/><g ${RJ}><path d="M230 250 H570 L510 350 H290Z" fill="#8d99a6" stroke="#495057" stroke-width="7"/><ellipse cx="400" cy="250" rx="170" ry="44" fill="#d9bd7d" stroke="#495057" stroke-width="7"/></g>${Array.from({ length: 110 }, (_, i) => grain(260 + rnd(i, 280), 232 + rnd(i + 200, 36), 4, '#c9a55a')).join('')}${gold ? [[322, 246], [380, 262], [430, 236], [478, 256], [356, 232], [450, 268]].map(([x, y]) => `<path d="M${x} ${y - 9} l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="#ffd43b" stroke="#b8860b" stroke-width="2"/>`).join('') : ''}`;
    const hookArt = () => svg(`${pan(true)}${chip(400, 110, '강바닥 모래 속에 반짝이는 것', 40)}`, '강바닥 모래 속에 섞인 사금');
    const FIRST = ['필요한 물질을 얻어서 쓰려고', '섞여 있으면 보기 싫으니까', '섞인 것은 쓸 수 없는 것뿐이니까', DK];
    const WHY = ['집에서 본 적이 있어서', '이름을 보니', G];
    const mk = (k, wrong) => ({ k, btn: `${{ cane: '🎋', sea: '🌊', sesame: '🌰', rubber: '🌳' }[k]} ${T[k][0]}`, q: `<em>${T[k][0]}</em>에서 분리해 쓰는 것은?`, picks: [['A', T[k][1]], ['B', wrong[0]], ['C', wrong[1]]], whys: WHY, go: '⚙️ 분리하기', ans: ['A'], ms: 3800, play: p => get(k, p), result: { name: T[k][0], what: T[k][1], note: T[k][2] } });
    const SEE = [mk('cane', ['소금', '기름']), mk('sea', ['설탕', '고무']), mk('sesame', ['설탕', '소금']), mk('rubber', ['설탕', '참기름'])];
    const chaff = () => svg(`${day('#fdf3e3')}${desk(430)}<g ${RJ}><path d="M250 250 L400 220 L380 300Z" fill="#d9a35b" stroke="#8a5a33" stroke-width="6"/></g>${Array.from({ length: 24 }, (_, i) => `<ellipse cx="${f(400 + rnd(i, 70))}" cy="${f(300 + rnd(i + 40, 110))}" rx="10" ry="6" fill="#e3a72f" stroke="#8a6116" stroke-width="2"/>`).join('')}${Array.from({ length: 20 }, (_, i) => `<path d="M${f(500 + rnd(i, 220))} ${f(150 + rnd(i + 7, 120))} q12 -10 24 0 q-12 10 -24 0z" fill="#f1e3bd" stroke="#b9a36a" stroke-width="2"/>`).join('')}<g fill="none" stroke="#74c0fc" stroke-width="9" ${RJ}><path d="M60 150 q90 -30 180 0 M60 210 q90 -20 160 6"/></g>${chip(440, 90, '곡식을 바람에 날리기', 40)}${chip(620, 340, '가벼운 쭉정이', 32)}${chip(440, 470, '무거운 알곡', 32)}`, '바람에 곡식을 날려 쭉정이 골라내기');
    const card = i => i === 0 ? list('왜 분리할까?', ['혼합물을 분리하면', '필요한 물질을', '얻을 수 있어요']) : i === 1 ? get('sea', 1) : i === 2 ? svg(`${pan(true)}${chip(400, 110, '사금을 모으면 금반지!', 40)}`, '사금 분리') : chaff();
    const Q_PRAC = [
      { q: '혼합물을 <em>분리해 쓰는 예</em>가 <em>아닌</em> 것은?', opts: ['상추를 길러 반찬 만들기', '바닷물에서 소금 얻기', '모래에서 사금 골라내기'], ans: '상추를 길러 반찬 만들기', hints: ['섞인 것에서 골라낸 것이 아닌 것은?'], why: '맞아요! 기르는 것은 <em>분리</em>가 아니에요.', art: () => list('찾아보아요', ['섞인 것에서', '골라내는 일이 아닌 것은?']) },
      { q: '수확한 곡식을 <em>바람에 날리는</em> 까닭은?', opts: ['가벼운 쭉정이를 날려 보내려고', '곡식을 더 무겁게 하려고', '곡식 색을 바꾸려고'], ans: '가벼운 쭉정이를 날려 보내려고', hints: ['바람에 잘 날리는 것은?'], why: '맞아요! <em>알곡만</em> 남아요.', art: () => chaff() },
      { q: '혼합물을 분리하면 좋은 점은?', opts: ['필요한 물질을 얻어 쓸 수 있어요', '물질이 모두 사라져요', '무게가 늘어나요'], ans: '필요한 물질을 얻어 쓸 수 있어요', hints: ['사탕수수에서 무엇을 얻었나요?'], why: '맞아요! <em>필요한 곳</em>에 써요.', art: s => get('cane', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5212', labStep: 2, reviewLabel: '⚙️ 분리하기 다시',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 모래 속에 <em>금</em>이 섞여 있어요. 금반지를 만들려면 먼저 무엇을 할까요?`, sub: '섞인 것을 나누는 까닭을 알아봐요.' }),
        S_.first({ art: hookArt, q: '혼합물을 <em>분리하는 까닭</em>은?', opts: FIRST }),
        S_.trials({ key: 'see', cols: 'c2', head: '무엇에서 <em>무엇을</em> 분리해 쓸까요?', art: k => get(k || 'cane', 0), thumb: k => thumbOf(get(k, 1)), cases: SEE, after: conclude('혼합물을 분리하면 필요한 물질을 얻을 수 있어요. 분리한 물질은 그대로 쓰기도 하고 다른 것과 섞어 새 물건을 만들기도 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 눌러요.', cards: ['분리하면 <em>필요한 물질</em>을 얻어요.', '바닷물에서 <em>소금</em>을 얻어 요리에 써요.', '강바닥에서 <em>사금</em>을 골라내요.', '바람으로 <em>쭉정이</em>를 골라내기도 해요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '우리 생활에서 <em>분리해 쓰는 것</em> 하나를 까닭과 함께 말해 봐요.', wonders: ['종이는 무엇에서 분리할까?', '우유에서 치즈는 어떻게?', '재활용도 분리일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 분리하는 까닭을 알아냈어요!`,
      qNames: { p0: '분리가 아닌 것', p1: '곡식 날리기', p2: '분리하면 좋은 점' },
      preds: predsOf([['see', SEE]]),
      talk: ['분리배출을 함께 하며 “왜 종류별로 나눌까?” 이야기해 볼까?', '참기름, 설탕, 소금 봉지를 보며 무엇에서 얻었는지 찾아봐요.'],
      limits: ['실제로 분리하는 과정은 여러 단계를 거쳐요. 여기서는 처음과 끝만 보여 줘요.'],
    });
  }

  /* =========================================================
     s5213 모래와 자갈 [6과05-01]
     ========================================================= */
  if (has('s5213')) {
    const MESH = { small: { n: '눈이 아주 작은 체', step: 6 }, mid: { n: '중간 눈의 체', step: 34 }, big: { n: '눈이 아주 큰 체', step: 92 } };
    function sieve(k, p) {
      const m = MESH[k], shake = p > .12 && p < .82 ? Math.sin(p * 90) * 14 : 0, t = seg(p, .15, .8), end = p >= .9;
      const sandThrough = k === 'small' ? 0 : ease(t), stoneThrough = k === 'big' ? ease(t) : 0;
      const stones = Array.from({ length: 9 }, (_, i) => { const x = 290 + (i % 5) * 52 + (i > 4 ? 26 : 0) + rnd(i, 10), y0 = i > 4 ? 172 : 198, u = clamp(stoneThrough * 1.5 - i * .05); return stone(u > 0 ? x : x + shake, lerp(y0, 412 - (i % 3) * 14, ease(u)), 23, i); }).join('');
      const sands = Array.from({ length: 120 }, (_, i) => { const x = 270 + rnd(i, 260), y0 = 190 + rnd(i + 500, 30), u = k === 'small' ? 0 : clamp(sandThrough * 1.7 - rnd(i + 900, .7)); return grain(u > 0 && u < 1 ? x : u >= 1 ? 300 + rnd(i + 3, 200) : x + shake, lerp(y0, 420 - rnd(i + 70, 22) * (1 - Math.abs(x - 400) / 220), u), 4.5); }).join('');
      const mesh = `<g transform="translate(${f(shake)} 0)" ${RJ}><path d="M236 150 V216 Q236 236 256 236 H544 Q564 236 564 216 V150" fill="none" stroke="#8a5a33" stroke-width="14"/><path d="M244 232 H556" stroke="#495057" stroke-width="7" stroke-dasharray="${k === 'small' ? '5 3' : k === 'mid' ? '14 12' : '10 66'}"/></g>`;
      const tray = `<path d="M210 396 L236 438 H564 L590 396" fill="none" stroke="#868e96" stroke-width="9" ${RJ}/>`;
      const msg = end ? done_({ small: '모래도 자갈도 체에 남았어요', mid: '모래는 빠지고 자갈은 남았어요', big: '모래도 자갈도 다 빠졌어요' }[k], 34) : '';
      return svg(`${day()}${desk(446)}${tray}${sands}${mesh}${stones}${chip(400, 80, m.n, 42)}${msg}`, `${m.n}로 모래와 자갈 거르기`);
    }
    const hookArt = () => svg(`${day('#fdf3e3')}${desk(420)}${sandHeap(400, 420, 440, 150)}${[[300, 370], [360, 330], [430, 320], [500, 376], [420, 386], [260, 402], [540, 404], [390, 280]].map(([x, y], i) => stone(x, y, 27, i)).join('')}${chip(400, 130, '섞여 있는 모래와 자갈', 42)}`, '모래와 자갈이 섞인 더미');
    const FIRST = ['손으로 하나하나 골라야만 해요', '알갱이 크기 차이를 이용해 걸러요', '물에 녹여서 나눠요', DK];
    const PK = [['N', '둘 다 체에 남아요'], ['S', '모래만 빠지고 자갈은 남아요'], ['A', '둘 다 빠져요']];
    const WHY = ['체의 구멍 크기를 보니', '흔들면 다 빠질 것 같아서', G];
    const mk = (k, ans, name, note) => ({ k, btn: `${{ small: '▦', mid: '▤', big: '◫' }[k]} ${name}`, q: `<em>${MESH[k].n}</em>에 붓고 흔들면?`, picks: PK, whys: WHY, go: '🫨 흔들기', ans: [ans], ms: 5200, play: p => sieve(k, p), result: { name: MESH[k].n, what: PK.find(x => x[0] === ans)[1], note } });
    const TRY = [mk('small', 'N', '작은 눈', '나뉘지 않아요'), mk('mid', 'S', '중간 눈', '두 가지로 나뉘었어요'), mk('big', 'A', '큰 눈', '나뉘지 않아요')];
    const two = () => list('큰 돌까지 섞였다면?', ['① 눈이 큰 체로 큰 돌 거르기', '② 중간 눈 체로 자갈 거르기', '→ 큰 돌, 자갈, 모래']);
    const card = i => i === 0 ? sieve('mid', 1) : i === 1 ? list('알맞은 체는?', ['눈의 크기가', '모래보다 크고', '자갈보다 작은 것']) : i === 2 ? list('생활에서 체로 거르기', ['갯벌에서 조개 골라내기', '흙에서 자갈 걸러 내기', '잡곡에서 팥 골라내기']) : two();
    const Q_PRAC = [
      { q: '중간 눈의 체로 걸렀을 때 <em>체에 남는 것</em>은?', opts: ['자갈', '모래', '아무것도 없음'], ans: '자갈', hints: ['알갱이가 큰 것은?'], why: '맞아요! <em>큰 알갱이</em>는 체에 남아요.', art: s => sieve('mid', s ? 1 : 0) },
      { q: '모래와 자갈을 나누는 체의 <em>눈 크기</em>는?', opts: ['모래보다 크고 자갈보다 작게', '모래보다 작게', '자갈보다 크게'], ans: '모래보다 크고 자갈보다 작게', hints: ['어느 체에서 둘이 나뉘었나요?'], why: '맞아요! 그래야 <em>모래만</em> 빠져요.', art: () => hookArt() },
      { q: '이것도 <em>알갱이 크기 차이</em>로 나눌 수 있는 것은?', opts: ['콩과 좁쌀', '물과 식용유', '설탕이 녹은 물'], ans: '콩과 좁쌀', hints: ['크기가 다른 알갱이를 찾아요.'], why: '맞아요! <em>체</em>로 거를 수 있어요.', art: () => list('같은 방법', ['크기가 다른 알갱이가', '섞여 있는 것은?']) },
    ];
    window.SROOM.add({
      id: 's5213', labStep: 2, reviewLabel: '🫨 체 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 공사장에서 <em>모래만</em> 쓰고 싶어요. 어떻게 골라낼까요?`, sub: '여러 가지 체로 해 봐요.' }),
        S_.first({ art: hookArt, q: '모래와 자갈은 <em>어떻게</em> 나눌까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>눈 크기</em>가 다른 체 세 개를 써 봐요.', art: k => sieve(k || 'mid', 0), thumb: k => thumbOf(sieve(k, 1)), cases: TRY, after: conclude('알갱이의 크기가 다른 고체 혼합물은 크기 차이를 이용해 체로 분리해요. 체의 눈 크기를 알맞게 골라야 해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 눌러요.', cards: ['<em>알갱이 크기 차이</em>를 이용해 체로 나눠요.', '체의 <em>눈 크기</em>를 잘 골라야 해요.', '생활에서도 <em>체</em>를 많이 써요.', '세 가지가 섞이면 <em>체를 두 번</em> 써요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>체의 눈 크기</em>를 어떻게 골라야 하는지 까닭과 함께 말해 봐요.', wonders: ['우리 집의 체는 어디에 쓸까?', '크기가 같으면 어떻게 나눌까?', '거름망도 체일까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 체로 나누는 방법을 알아냈어요!`,
      qNames: { p0: '체에 남는 것', p1: '체의 눈 크기', p2: '같은 방법' },
      preds: predsOf([['try', TRY]]),
      talk: ['쌀과 콩을 섞어 구멍 뚫린 채반으로 함께 걸러 볼까?', '“체가 없으면 무엇으로 대신할 수 있을까?”'],
      limits: ['실제로는 체를 천천히 좌우로 흔들어야 잘 나뉘어요. 모래가 눈에 들어가지 않게 조심해요.'],
    });
  }

  /* =========================================================
     s5214 물과 기름 [6과05-01]
     ========================================================= */
  if (has('s5214')) {
    const WATER = '#a5d8ff', OIL = '#ffe066';
    const tubeShape = 'M350 60 V390 Q350 440 400 440 Q450 440 450 390 V60';
    const testTube = (inner) => { const id = nid(); return `<clipPath id="${id}"><path d="${tubeShape}Z"/></clipPath><g clip-path="url(#${id})">${inner}</g><path d="${tubeShape}" fill="none" stroke="#4a8cb8" stroke-width="7" ${RJ}/><path d="M340 60 H360 M440 60 H460" stroke="#4a8cb8" stroke-width="8" ${RJ}/><path d="M364 90 V380" stroke="#fff" stroke-width="7" opacity=".65" ${RJ}/><g ${RJ}><path d="M300 270 H346 M454 270 H500" stroke="#a9855a" stroke-width="20"/><path d="M310 270 V460 M490 270 V460 M280 462 H520" stroke="#a9855a" stroke-width="16"/></g>`; };
    const layers = (wTop, oTop) => `<rect x="340" y="${wTop}" width="120" height="${445 - wTop}" fill="${WATER}"/>${oTop < wTop ? `<rect x="340" y="${oTop}" width="120" height="${wTop - oTop}" fill="${OIL}"/>` : ''}`;
    const names = (wy, oy) => `${chip(620, oy, '식용유', 40, '#b08900')}${chip(620, wy, '물', 40, '#1864ab')}<path d="M560 ${oy - 14} H470 M580 ${wy - 14} H470" stroke="#495057" stroke-width="4" ${RJ}/>`;
    function tube(k, p) {
      const end = p >= .9;
      if (k === 'shake') {
        const shake = p > .05 && p < .4 ? Math.sin(p * 120) * 18 : 0, settle = ease(seg(p, .45, .85));
        const mixed = p > .05 && p < .85;
        const blobs = mixed ? Array.from({ length: 26 }, (_, i) => { const x = 362 + rnd(i, 76), y0 = 170 + rnd(i + 40, 250), y = lerp(y0, 170 + rnd(i + 80, 60), settle); return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(6 + rnd(i + 3, 9))}" fill="${OIL}" stroke="#d9a404" stroke-width="2"/>`; }).join('') : '';
        const inner = p <= .05 || p >= .85 ? layers(240, 160) : `<rect x="340" y="160" width="120" height="285" fill="#c9e3c4"/>${blobs}`;
        return svg(`${day()}<g transform="rotate(${f(shake / 2)} 400 244)"><g transform="translate(0 -26)">${testTube(inner)}</g></g>${end ? names(324, 179) : ''}${chip(160, 90, '흔든 뒤 두기', 40)}${end ? done_('식용유가 물 위에 나뉘어 떴어요') : ''}`, '물과 식용유를 넣고 흔든 뒤 두기');
      }
      if (k === 'order') {
        const pourO = ease(seg(p, .08, .35)), pourW = ease(seg(p, .45, .75));
        const wTop = 445 - pourW * 200, oTop = p < .45 ? 445 - pourO * 90 : wTop - 90;
        const inner = `${pourW > 0 ? `<rect x="340" y="${f(wTop)}" width="120" height="${f(445 - wTop)}" fill="${WATER}"/>` : ''}${pourO > 0 ? `<rect x="340" y="${f(oTop)}" width="120" height="${f(pourW > 0 ? 90 : 445 - oTop)}" fill="${OIL}"/>` : ''}`;
        const pourer = (p > .08 && p < .35) ? drop(400, 110 + ((p * 900) % 60), 14, OIL, '#d9a404') : (p > .45 && p < .75) ? drop(400, 110 + ((p * 900) % 60), 14, WATER) : '';
        return svg(`${day()}<g transform="translate(0 -26)">${testTube(inner)}${pourer}</g>${end ? names(344, 184) : ''}${chip(160, 90, '기름 먼저, 물 나중', 34)}${end ? done_('나중에 넣은 물이 아래로 갔어요') : ''}`, '식용유를 먼저 넣고 물을 넣기');
      }
      const down = ease(seg(p, .08, .3)), suck = ease(seg(p, .35, .68)), up = ease(seg(p, .72, .88));
      const oTop = lerp(160, 236, suck), dy = up > 0 ? lerp(218, 40, up) : lerp(40, 218, down);
      const pipette = `<g transform="translate(400 ${f(dy)})" ${RJ}><path d="M-13 -130 H13 V0 L5 30 H-5 L-13 0Z" fill="#fff" fill-opacity=".7" stroke="#4a8cb8" stroke-width="5"/>${suck > 0 ? `<path d="M-9 ${f(2 - 100 * suck)} H9 V0 L3 26 H-3 L-9 0Z" fill="${OIL}"/>` : ''}<ellipse cy="-150" rx="${f(26 - (p > .3 && p < .38 ? 10 : 0))}" ry="26" fill="#e8590c" stroke="#9c3d05" stroke-width="5"/></g>`;
      const beaker = `${liquid(660, 440, 110, 70 * up, OIL)}${glass(660, 440, 110, 130)}`;
      return svg(`${day()}<g transform="translate(0 -26)">${testTube(layers(240, oTop))}${pipette}</g>${beaker}${chip(160, 90, '스포이트로 빨기', 40)}${end ? done_('위층의 식용유만 옮겨졌어요') : ''}`, '스포이트로 위층의 식용유 분리하기');
    }
    const hookArt = () => svg(`${day('#fdf3e3')}${desk(420)}${bowl(360, 280, 280, `<ellipse cx="360" cy="280" rx="116" ry="20" fill="#5c3a1e"/>`)}<g transform="translate(520 130) rotate(-52)" ${RJ}><path d="M-26 -90 H26 V-60 Q46 -44 46 -18 V70 Q46 82 34 82 H-34 Q-46 82 -46 70 V-18 Q-46 -44 -26 -60Z" fill="#c9862c" stroke="#7c5024" stroke-width="6"/><rect x="-22" y="-116" width="44" height="26" rx="6" fill="#495057"/></g>${drop(424, 232, 13, OIL, '#d9a404')}${chip(180, 200, '간장', 44)}${chip(660, 280, '참기름', 44)}`, '간장 그릇에 참기름 넣기');
    const FIRST = ['골고루 섞여 한 가지 색이 돼요', '섞이지 않고 위아래로 나뉘어요', '기름이 바닥에 가라앉아요', DK];
    const WHY = ['국 위에 기름이 뜨는 것을 봐서', '흔들면 섞일 것 같아서', G];
    const TRY = [
      { k: 'shake', btn: '🫨 흔든 뒤 두기', q: '물과 식용유를 넣고 <em>흔든 뒤</em> 가만히 두면?', picks: [['U', '식용유가 물 위에 떠요'], ['D', '식용유가 가라앉아요'], ['M', '골고루 섞인 채예요']], whys: WHY, go: '🫨 흔들기', ans: ['U'], ms: 5600, play: p => tube('shake', p), result: { name: '흔든 뒤 두기', what: '식용유가 물 위에 떠요', note: '서로 섞이지 않아요' } },
      { k: 'order', btn: '🔁 순서 바꾸기', q: '<em>식용유를 먼저</em> 넣고 물을 넣으면 위에 있는 것은?', picks: [['O', '식용유'], ['W', '물'], ['M', '섞여서 알 수 없어요']], whys: ['기름은 늘 뜨니까', '나중에 넣은 것이 위니까', G], go: '💧 넣기', ans: ['O'], ms: 5200, play: p => tube('order', p), result: { name: '순서 바꾸기', what: '식용유', note: '넣는 순서와 상관없이 떠요' } },
      { k: 'pipette', btn: '💉 스포이트', q: '스포이트 끝을 <em>위층</em>에만 넣고 빨면?', picks: [['O', '식용유가 옮겨져요'], ['W', '물만 옮겨져요'], ['M', '둘이 섞여 나와요']], whys: ['끝이 닿은 곳을 빨아들이니까', '아래 것이 먼저 올라올 것 같아서', G], go: '💉 빨기', ans: ['O'], ms: 5200, play: p => tube('pipette', p), result: { name: '스포이트', what: '식용유가 옮겨져요', note: '물은 시험관에 남아요' } },
    ];
    const spill = () => svg(`${day('#e7f5ff')}<path d="M0 260 q100 -24 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#74c0fc"/><path d="M300 340 C330 300 470 296 510 334 C560 356 500 398 420 390 C340 402 260 376 300 340Z" fill="#5c4a1e" opacity=".85"/><path d="M230 350 C250 270 560 270 590 350 C570 440 250 440 230 350Z" fill="none" stroke="#f76707" stroke-width="18" stroke-dasharray="44 8" ${RJ}/><rect x="380" y="330" width="80" height="44" rx="8" fill="#fff" stroke="#adb5bd" stroke-width="4" transform="rotate(-12 420 352)"/>${chip(400, 90, '바다에 쏟아진 기름', 44)}${chip(170, 220, '기름막이', 36)}${chip(640, 220, '흡착포', 36)}<path d="M180 232 L250 320 M620 232 L462 330" stroke="#495057" stroke-width="4"/>`, '기름막이를 두르고 흡착포로 기름 걷어 내기');
    const card = i => i === 0 ? tube('shake', 1) : i === 1 ? tube('pipette', 1) : i === 2 ? spill() : list('생활에서 기름 나누기', ['국 위의 기름 → 숟가락', '얇게 뜬 기름 → 흡착포', '바다의 기름 → 기름막이·흡착포']);
    const Q_PRAC = [
      { q: '시험관에서 <em>위층</em>에 있는 것은?', opts: ['식용유', '물', '둘이 섞인 것'], ans: '식용유', hints: ['노란 층은 무엇이었나요?'], why: '맞아요! 식용유가 <em>물 위에 떠요</em>.', art: s => tube('shake', s ? 1 : 0) },
      { q: '물과 기름을 나눌 때 이용하는 <em>성질</em>은?', opts: ['서로 섞이지 않고 기름이 위에 뜨는 성질', '알갱이의 크기가 다른 성질', '물에 녹는 성질'], ans: '서로 섞이지 않고 기름이 위에 뜨는 성질', hints: ['층이 생겼어요.'], why: '맞아요! 그래서 <em>스포이트</em>로 떠낼 수 있어요.', art: () => tube('order', 1) },
      { q: '실험에 쓴 <em>식용유</em>는 어떻게 버릴까요?', opts: ['알맞은 폐수 통에 모아요', '하수구에 쏟아요', '화단에 뿌려요'], ans: '알맞은 폐수 통에 모아요', hints: ['물을 더럽히지 않아야 해요.'], why: '맞아요! <em>하수구에 버리지 않아요</em>.', art: () => list('실험 뒤 정리', ['기름은 환경을', '더럽힐 수 있어요']) },
    ];
    window.SROOM.add({
      id: 's5214', labStep: 2, reviewLabel: '🧪 시험관 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>간장에 참기름</em>을 넣으면 어떻게 될까요?`, sub: '시험관에서 알아봐요.' }),
        S_.first({ art: hookArt, q: '물과 <em>기름</em>을 섞으면?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c3', head: '<em>시험관</em>에 물과 식용유를 넣어 봐요.', art: k => tube(k || 'shake', 0), thumb: k => thumbOf(tube(k, 1)), cases: TRY, after: conclude('물과 기름은 서로 섞이지 않고 기름이 물 위에 떠요. 이 성질을 이용해 스포이트 같은 도구로 분리할 수 있어요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 눌러요.', cards: ['물과 기름은 <em>골고루 섞이지 않아요</em>.', '<em>스포이트</em>로 위층의 기름을 옮겨요.', '바다에서는 <em>기름막이와 흡착포</em>를 써요.', '생활 속 <em>기름 분리</em> 방법이에요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '<em>물과 기름을 나누는 방법</em>을 까닭과 함께 말해 봐요.', wonders: ['왜 기름은 뜰까?', '비누를 넣으면 섞일까?', '바다의 새는 어떻게 될까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 물과 기름을 나눴어요!`,
      qNames: { p0: '위층', p1: '이용한 성질', p2: '기름 버리기' },
      preds: predsOf([['try', TRY]]),
      talk: ['투명한 컵에 물과 식용유를 넣고 함께 지켜볼까? 먹지 않고, 다 쓴 기름은 휴지에 흡수시켜 버려요.', '“국에 뜬 기름은 어떻게 걷어 낼까?”'],
      limits: ['흔든 뒤 층이 다시 생기는 데는 실제로 조금 더 걸려요.', '스포이트로는 기름을 조금씩 여러 번 옮겨야 해요. 그림은 한 번에 보여 줘요.'],
    });
  }

  /* =========================================================
     s5215 소금과 모래 [6과05-02]
     ========================================================= */
  if (has('s5215')) {
    const salt = (x, y, s = 9) => `<rect x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${s}" height="${s}" fill="#fff" stroke="#8d99a6" stroke-width="1.5"/>`;
    const mixBits = (cx, by, w, h, seed = 0) => Array.from({ length: 90 }, (_, i) => { const x = cx - w / 2 + rnd(i + seed, w), top = h * (1 - Math.pow(Math.abs(x - cx) / (w / 2), 2) * .8), y = by - rnd(i + 200 + seed, top); return i % 2 ? grain(x, y, 4.5) : salt(x, y); }).join('');
    function step(k, p) {
      const end = p >= .9;
      if (k === 'sieve') {
        const shake = p > .1 && p < .8 ? Math.sin(p * 90) * 14 : 0, t = ease(seg(p, .15, .8));
        const bits = Array.from({ length: 150 }, (_, i) => { const x = 280 + rnd(i, 240), u = i % 3 ? clamp(t * 1.6 - rnd(i + 9, .6)) : 0, y = lerp(190 + rnd(i + 500, 30), 420 - rnd(i + 70, 18), u), X = u > 0 ? x : x + shake; return i % 2 ? grain(X, y, 4.5) : salt(X, y); }).join('');
        return svg(`${day()}${desk(446)}<path d="M210 396 L236 438 H564 L590 396" fill="none" stroke="#868e96" stroke-width="9" ${RJ}/>${bits}<g transform="translate(${f(shake)} 0)" ${RJ}><path d="M236 150 V216 Q236 236 256 236 H544 Q564 236 564 216 V150" fill="none" stroke="#8a5a33" stroke-width="14"/><path d="M244 232 H556" stroke="#495057" stroke-width="7" stroke-dasharray="14 8"/></g>${chip(400, 90, '① 체로 치기', 42)}${end ? done_('위에도 아래에도 둘이 섞여 있어요') : ''}`, '소금과 모래를 체로 치기');
      }
      if (k === 'water') {
        const pour = ease(seg(p, .05, .3)), stir = p > .3 && p < .75, t = seg(p, .3, .75);
        const sandNow = stir ? Array.from({ length: 40 }, (_, i) => grain(400 + Math.cos(p * 40 + i) * rnd(i, 100), 420 - rnd(i + 3, 90), 4.5)).join('') : pour >= 1 ? sandHeap(400, 432, 190, 34) : '';
        const saltNow = pour >= 1 && t < 1 ? Array.from({ length: Math.round(34 * (1 - t)) }, (_, i) => salt(400 + (stir ? Math.cos(p * 34 + i * 2) * rnd(i + 7, 90) : -80 + rnd(i + 7, 160)), 424 - rnd(i + 11, stir ? 90 : 26))).join('') : '';
        const falling = pour > 0 && pour < 1 ? mixBits(400, lerp(110, 420, pour), 60, 50, 3) : '';
        return svg(`${day()}${desk(440)}${liquid(400, 438, 240, 190)}${sandNow}${saltNow}${glass(400, 438, 240, 260)}${falling}${stir ? rod(400 + Math.sin(p * 60) * 50, 410, Math.sin(p * 60) * 12, 260) : ''}${chip(400, 90, '② 물에 넣어 젓기', 42)}${end ? done_('소금은 녹고 모래는 가라앉았어요') : ''}`, '소금과 모래를 물에 넣고 젓기');
      }
      if (k === 'filter') {
        const t = seg(p, .08, .85), tilt = p > .05 && p < .85 ? 1 : 0;
        const funnel = `<g ${RJ}><path d="M300 170 L392 300 V400 L408 386 V300 L500 170" fill="#fff" fill-opacity=".55" stroke="#4a8cb8" stroke-width="6"/><path d="M314 176 L400 292 L486 176" fill="#f8f9fa" stroke="#adb5bd" stroke-width="5"/></g>`;
        const onPaper = t > .1 ? sandHeap(400, 262, 90, 26 * clamp(t * 1.5), '#eccb7a', 5) : '';
        const stream = tilt && t > 0 && t < .95 ? `<path d="M250 130 Q330 130 366 214" fill="none" stroke="#cfeaff" stroke-width="12" ${RJ}/><path d="M400 396 V460" stroke="#cfeaff" stroke-width="8" stroke-dasharray="14 14" ${RJ}/>` : '';
        const mixIn = t < .08 ? Array.from({ length: 16 }, (_, i) => grain(-34 + rnd(i, 68), 54 - rnd(i + 4, 16), 4)).join('') : '';
        const source = `<g transform="translate(${tilt ? 190 : 150} ${tilt ? 130 : 414}) rotate(${tilt ? 68 : 0})">${t < .95 ? liquid(0, 60, 100, 70 * (1 - t), '#cfeaff') : ''}${mixIn}${glass(0, 60, 100, 120)}</g>${tilt ? rod(392, 244, -46, 190) : ''}`;
        return svg(`${day()}${desk(476)}<path d="M600 140 V474 M600 232 H466 M560 474 H650" stroke="#868e96" stroke-width="11" ${RJ}/>${liquid(452, 474, 120, 70 * t)}${glass(452, 474, 120, 110)}${funnel}${onPaper}${source}${stream}${chip(640, 90, '③ 거름 장치', 40)}${end ? `${chip(668, 300, '거름종이: 모래', 30, '#c2255c')}${chip(668, 420, '비커: 소금물', 30, '#1864ab')}` : ''}`, '거름 장치로 모래 거르기');
      }
      const heat = p > .08 && p < .86, t = ease(seg(p, .12, .82));
      const steam = heat ? [330, 400, 470].map((x, i) => `<path d="M${x} ${f(250 - ((p * 500 + i * 30) % 70))} q-18 -24 0 -46 q18 -20 0 -42" fill="none" stroke="#adb5bd" stroke-width="8" ${RJ} opacity=".8"/>`).join('') : '';
      const crystals = t > .45 ? Array.from({ length: Math.round((t - .45) * 130) }, (_, i) => salt(318 + rnd(i, 164), 306 + rnd(i + 30, 24), 10)).join('') : '';
      return svg(`${day('#fff4ea')}${desk(440)}<g ${RJ}><rect x="240" y="360" width="320" height="78" rx="16" fill="#495057" stroke="#212529" stroke-width="5"/><rect x="262" y="346" width="276" height="18" rx="8" fill="${heat ? '#ff6b6b' : '#adb5bd'}" stroke="#495057" stroke-width="4"/><circle cx="500" cy="400" r="18" fill="#adb5bd"/><path d="M270 290 Q290 346 400 346 Q510 346 530 290Z" fill="#fff" stroke="#868e96" stroke-width="6"/></g>${t < .98 ? `<ellipse cx="400" cy="${f(304 + t * 22)}" rx="${f(112 - t * 40)}" ry="${f(16 - t * 9)}" fill="#a5d8ff"/>` : ''}${crystals}${steam}${chip(400, 80, '④ 거른 액체 가열하기', 42)}${end ? done_('물은 날아가고 소금이 남았어요') : ''}`, '증발 접시에 담은 소금물 가열하기');
    }
    const hookArt = () => svg(`${day('#fdf3e3')}${desk(420)}${bowl(400, 280, 340, `<g>${mixBits(400, 276, 260, 66, 0)}</g>`)}${chip(400, 110, '소금에 모래가 섞였어요', 44)}`, '소금과 모래가 섞인 그릇');
    const FIRST = ['체로 치면 바로 나뉘어요', '물에 녹여 거른 뒤 물을 증발시켜요', '손으로 골라낼 수밖에 없어요', DK];
    const WHY = ['알갱이 크기를 보니', '소금은 물에 녹으니까', G];
    const TRY = [
      { k: 'sieve', btn: '① 체로 치기', q: '<em>체</em>로 치면 소금과 모래가 나뉠까요?', picks: [['Y', '잘 나뉘어요'], ['N', '잘 나뉘지 않아요'], ['S', '모래만 빠져요']], whys: WHY, go: '🫨 흔들기', ans: ['N'], ms: 4800, play: p => step('sieve', p), result: { name: '① 체', what: '잘 나뉘지 않아요', note: '둘 다 알갱이가 작아요' } },
      { k: 'water', btn: '② 물에 녹이기', q: '<em>물에 넣고 저으면</em> 어떻게 될까요?', picks: [['D', '둘 다 녹아요'], ['S', '소금만 녹아요'], ['N', '둘 다 안 녹아요']], whys: WHY, go: '🥄 젓기', ans: ['S'], ms: 5200, play: p => step('water', p), result: { name: '② 물', what: '소금만 녹아요', note: '녹는 성질이 달라요' } },
      { k: 'filter', btn: '③ 거르기', q: '<em>거름종이</em>에 부으면 종이에 남는 것은?', picks: [['M', '모래'], ['S', '소금'], ['B', '둘 다']], whys: ['녹은 것은 물과 함께 빠지니까', '소금이 더 하야니까', G], go: '💧 붓기', ans: ['M'], ms: 5600, play: p => step('filter', p), result: { name: '③ 거름', what: '모래', note: '소금물은 빠져나가요' } },
      { k: 'heat', btn: '④ 가열하기', q: '거른 액체를 <em>가열하면</em> 접시에 남는 것은?', picks: [['S', '소금'], ['N', '아무것도 안 남아요'], ['M', '모래']], whys: ['물은 날아가니까', '다 끓어 없어지니까', G], go: '🔥 가열하기', ans: ['S'], ms: 5600, play: p => step('heat', p), result: { name: '④ 증발', what: '소금', note: '물만 수증기가 돼요' } },
    ];
    const flow = () => svg(`${day('#fff7e0')}${chip(400, 80, '나누는 순서', 46, '#c2255c')}${['물에 녹이기', '거름 장치로 거르기', '물 증발시키기'].map((t, i) => chip(400, 180 + i * 116, t, 44)).join('')}${[1, 2].map(i => `<path d="M400 ${100 + i * 116} v34 m-16 -16 l16 16 l16 -16" fill="none" stroke="#e8590c" stroke-width="8" ${RJ}/>`).join('')}`, '녹이고, 거르고, 증발시키는 순서');
    const card = i => i === 0 ? step('water', 1) : i === 1 ? step('filter', 1) : i === 2 ? step('heat', 1) : list('생활 속에서', ['찻잎 걸러 차 마시기', '염전에서 소금 얻기', '한지 뜨고 말리기']);
    const Q_PRAC = [
      { q: '거름 장치로 거를 때 <em>거름종이에 남는</em> 것은?', opts: ['모래', '소금', '물'], ans: '모래', hints: ['물에 녹지 않는 것은?'], why: '맞아요! <em>녹지 않는</em> 모래가 남아요.', art: s => step('filter', s ? 1 : 0) },
      { q: '소금물에서 <em>소금</em>을 얻는 방법은?', opts: ['물을 증발시켜요', '체로 걸러요', '거름종이로 한 번 더 걸러요'], ans: '물을 증발시켜요', hints: ['녹은 것은 거름종이를 빠져나가요.'], why: '맞아요! <em>증발</em>시키면 소금이 남아요.', art: s => step('heat', s ? 1 : 0) },
      { q: '따뜻한 물에 찻잎을 우려 <em>망으로 거르면</em> 망에 남는 것은?', opts: ['녹지 않는 찻잎 찌꺼기', '찻물', '아무것도 없음'], ans: '녹지 않는 찻잎 찌꺼기', hints: ['거름종이와 같은 일을 해요.'], why: '맞아요! 녹아 나온 성분은 <em>빠져나가요</em>.', art: () => list('차 거르기', ['따뜻한 물에 우려낸 뒤', '망에 부어요']) },
    ];
    window.SROOM.add({
      id: 's5215', labStep: 2, reviewLabel: '🧪 실험 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, <em>소금</em>에 모래가 섞였어요. 소금만 다시 얻을 수 있을까요?`, sub: '네 가지 방법을 차례로 해 봐요.' }),
        S_.first({ art: hookArt, q: '소금과 모래는 <em>어떻게</em> 나눌까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c2', head: '<em>①부터 차례로</em> 해 봐요. 소금물은 맛보지 않아요.', art: k => step(k || 'sieve', 0), thumb: k => thumbOf(step(k, 1)), cases: TRY, after: conclude('물에 녹는 성질이 다른 혼합물은 물에 녹인 뒤 거름 장치로 걸러 녹지 않는 것을 분리하고, 물을 증발시켜 녹은 것을 분리해요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 눌러요.', cards: ['① <em>물에 녹여요</em>. 소금만 녹아요.', '② <em>거르면</em> 모래가 종이에 남아요.', '③ <em>증발</em>시키면 소금이 남아요.', '생활에서도 <em>거름과 증발</em>을 써요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: flow, opts: FIRST, q: '<em>소금과 모래를 나누는 순서</em>를 까닭과 함께 말해 봐요.', wonders: ['증발한 물은 어디로 갈까?', '바닷물로 소금을 만들 수 있을까?', '설탕과 모래도 될까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 소금을 되찾았어요!`,
      qNames: { p0: '거름종이에 남는 것', p1: '소금 얻기', p2: '차 거르기' },
      preds: predsOf([['try', TRY]]),
      talk: ['커피 거름종이에 흙탕물을 함께 걸러 볼까? 거른 물은 마시지 않아요.', '소금물을 접시에 담아 햇볕에 두고 며칠 뒤 함께 살펴봐요. 가열 실험은 어른만 해요.'],
      limits: ['실제 가열은 약한 불로 하고, 물이 거의 없어지면 불을 꺼요. 소금이 튈 수 있어 보안경을 써요.', '거름은 조금씩 여러 번 부어야 해서 시간이 걸려요.'],
    });
  }

  /* =========================================================
     s5216 분리를 이용한 장치 [6과05-03]
     ========================================================= */
  if (has('s5216')) {
    const trash = (x, y, i) => i % 3 === 0 ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${i * 37})" ${RJ}><rect x="-11" y="-24" width="22" height="46" rx="7" fill="#c5f6fa" stroke="#0c8599" stroke-width="4"/><rect x="-6" y="-34" width="12" height="10" fill="#228be6"/></g>` : i % 3 === 1 ? `<g transform="translate(${f(x)} ${f(y)}) rotate(${i * 21})"><path d="M-22 -10 q14 -20 26 -4 q22 -6 18 16 q-6 22 -30 14 q-22 0 -14 -26z" fill="#f8f9fa" stroke="#868e96" stroke-width="4" ${RJ}/></g>` : `<g transform="translate(${f(x)} ${f(y)}) rotate(${i * 53})"><rect x="-16" y="-24" width="32" height="48" rx="6" fill="#ff8787" stroke="#c92a2a" stroke-width="4"/></g>`;
    function dev(k, p) {
      const t = ease(seg(p, .12, .8)), end = p >= .9;
      let body = '';
      if (k === 'beach') {
        const lift = t;
        const sand = Array.from({ length: 90 }, (_, i) => { const x = 260 + rnd(i, 260), u = clamp(lift * 1.8 - rnd(i + 5, .8)); return grain(x, lerp(230 + rnd(i + 30, 30), 420 - rnd(i + 60, 16), u), 4.5); }).join('');
        body = `<path d="M0 400 q200 -26 400 0 t400 0 V500 H0Z" fill="#eccb7a"/>${sand}${[0, 1, 2, 3, 4].map(i => trash(290 + i * 50, 226 + (i % 2) * 10 - Math.sin(p * 40 + i) * (p > .1 && p < .8 ? 8 : 0), i)).join('')}<path d="M230 222 L250 268 H530 L550 222" fill="none" stroke="#495057" stroke-width="10" ${RJ}/><path d="M250 268 H530" stroke="#495057" stroke-width="8" stroke-dasharray="20 14"/><g ${RJ}><rect x="560" y="150" width="190" height="120" rx="18" fill="#fab005" stroke="#a37200" stroke-width="6"/><rect x="630" y="100" width="96" height="60" rx="12" fill="#a5d8ff" stroke="#a37200" stroke-width="6"/><circle cx="600" cy="290" r="40" fill="#343a40"/><circle cx="716" cy="290" r="40" fill="#343a40"/><path d="M560 230 L530 250" stroke="#495057" stroke-width="12"/></g>`;
      } else if (k === 'bin') {
        const flow = p > .1 && p < .85;
        body = `<path d="M0 230 q100 -22 200 0 t200 0 t200 0 t200 0 V500 H0Z" fill="#74c0fc"/>${[0, 1, 2, 3, 4].map(i => { const u = clamp(t * 1.6 - i * .12), x0 = [80, 720, 160, 660, 60][i], x1 = 340 + i * 30; return trash(lerp(x0, x1, ease(u)), lerp(226, 330 + (i % 2) * 34, ease(u)), i); }).join('')}<g ${RJ}><path d="M300 214 L318 410 H482 L500 214" fill="#fff" fill-opacity=".25" stroke="#495057" stroke-width="7"/><path d="M304 260 L320 408 H480 L496 260 M340 240 L350 408 M400 240 V408 M460 240 L450 408 M312 320 H488 M316 368 H484" fill="none" stroke="#868e96" stroke-width="3"/><rect x="286" y="196" width="228" height="26" rx="10" fill="#228be6" stroke="#1864ab" stroke-width="5"/></g>${flow ? [360, 440].map((x, i) => `<path d="M${x} ${f(430 + ((p * 400 + i * 20) % 34))} v26 m-10 -10 l10 10 l10 -10" fill="none" stroke="#fff" stroke-width="7" ${RJ}/>`).join('') : ''}`;
      } else if (k === 'sun') {
        const drops = p > .2 ? Array.from({ length: 9 }, (_, i) => { const u = (p * 2 + i / 9) % 1; return p < .85 ? drop(300 + rnd(i, 200), lerp(330, 150, u), 7) : ''; }).join('') : '';
        body = `<g transform="translate(680 110)"><circle r="44" fill="#ffd43b" stroke="#f08c00" stroke-width="6"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 -58 v-18" stroke="#f08c00" stroke-width="8" ${RJ} transform="rotate(${i * 45})"/>`).join('')}</g><g ${RJ}><path d="M250 430 Q200 250 320 150 Q360 116 400 116 Q440 116 480 150 Q600 250 550 430Z" fill="#fff" fill-opacity=".45" stroke="#4a8cb8" stroke-width="7"/><path d="M290 400 Q400 370 510 400 L500 424 Q400 440 300 424Z" fill="#74c0fc" stroke="#495057" stroke-width="5"/><path d="M252 396 L268 440 H532 L548 396" fill="none" stroke="#a37200" stroke-width="10"/></g>${drops}${Array.from({ length: Math.round(10 * t) }, (_, i) => drop(i % 2 ? 262 + i * 3 : 538 - i * 3, 250 + i * 14, 8)).join('')}<rect x="262" y="440" width="276" height="26" fill="#d0ebff" opacity="${f(t)}" stroke="#4a8cb8" stroke-width="4"/>`;
      } else {
        const lvl = 200 - 90 * t;
        body = `<g ${RJ}><path d="M270 110 H530 L470 290 Q400 330 330 290Z" fill="#c9825c" stroke="#8a4a2a" stroke-width="8"/><path d="M290 ${f(124 + (200 - lvl) * .9)} H510 L464 282 Q400 316 336 282Z" fill="#b08d57"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${f(330 + rnd(i, 140))}" cy="${f(268 + rnd(i + 3, 24))}" r="3" fill="#5c4326"/>`).join('')}<path d="M280 340 V450 H520 V340" fill="none" stroke="#4a8cb8" stroke-width="7"/></g>${p > .15 && p < .85 ? [350, 400, 450].map((x, i) => drop(x, 310 + ((p * 600 + i * 30) % 90), 8)).join('') : ''}<rect x="284" y="${f(446 - 70 * t)}" width="232" height="${f(70 * t)}" fill="#a5d8ff"/><path d="M280 340 V450 H520 V340" fill="none" stroke="#4a8cb8" stroke-width="7"/>`;
      }
      const T = { beach: ['해변 쓰레기 수거차', '모래는 빠지고 쓰레기만 남았어요'], bin: ['해양 쓰레기통', '물은 빠지고 쓰레기만 남았어요'], sun: ['담수화 항아리', '증발한 물만 다시 모였어요'], pot: ['도자기 정수기', '작은 구멍이 더러운 것을 걸렀어요'] }[k];
      return svg(`${day()}${k === 'sun' ? `<g transform="translate(0 -26)">${body}</g>` : body}${chip(k === 'beach' || k === 'sun' ? 250 : 400, 60, T[0], 40)}${end ? done_(T[1], 32, 400, 486) : ''}`, T[0]);
    }
    const hookArt = () => svg(`${day('#e7f5ff')}<path d="M0 260 q100 -20 200 0 t200 0 t200 0 t200 0 V330 H0Z" fill="#74c0fc"/><path d="M0 320 q200 -20 400 0 t400 0 V500 H0Z" fill="#eccb7a"/>${Array.from({ length: 80 }, (_, i) => grain(rnd(i, 800), 340 + rnd(i + 8, 140), 4, '#d9a441')).join('')}${[0, 1, 2, 3, 4, 5, 6].map(i => trash(90 + i * 104, 372 + (i % 3) * 30, i)).join('')}${chip(400, 120, '모래밭에 쓰레기가 가득', 44)}`, '쓰레기가 흩어진 해변의 모래밭');
    const FIRST = ['분리하는 방법을 장치에 써서 쉽게 할 수 있어요', '장치로는 섞인 것을 나눌 수 없어요', '손으로 줍는 방법밖에 없어요', DK];
    const PK = [['S', '알갱이 크기 차이'], ['F', '거름 (작은 구멍으로 거르기)'], ['E', '증발']];
    const WHY = ['앞에서 해 본 방법이 떠올라서', '생김새를 보니', G];
    const mk = (k, ans, btn, name, what) => ({ k, btn, q: `<em>${name}</em>는 어떤 분리 방법을 쓸까요?`, picks: PK, whys: WHY, go: '▶️ 작동하기', ans: [ans], ms: 5000, play: p => dev(k, p), result: { name, what: PK.find(x => x[0] === ans)[1], note: what } });
    const TRY = [mk('beach', 'S', '🚜 해변 수거차', '해변 쓰레기 수거차', '모래만 구멍으로 빠져요'), mk('bin', 'F', '🗑️ 해양 쓰레기통', '해양 쓰레기통', '물은 빠지고 쓰레기는 남아요'), mk('sun', 'E', '☀️ 담수화 항아리', '담수화 항아리', '바닷물에서 물만 모아요'), mk('pot', 'F', '🏺 도자기 정수기', '도자기 정수기', '흙그릇의 작은 구멍이 걸러요')];
    const card = i => i === 0 ? list('지속가능한 삶을 위해', ['버려지는 물을 다시 쓰고', '쓰레기를 잘 치워', '환경을 지켜요']) : i === 1 ? dev('pot', 1) : i === 2 ? list('또 다른 장치', ['정수 빨대 → 거름', '워터콘 → 증발', '기름 뜰채 → 기름 걷기']) : list('마스크도 걸러요', ['아주 작은 틈으로', '먼지를 걸러 내요']);
    const Q_PRAC = [
      { q: '<em>해양 쓰레기통</em>이 쓰레기를 모으는 방법은?', opts: ['거름 장치처럼 물만 빠져나가게 해요', '바닷물을 증발시켜요', '쓰레기를 물에 녹여요'], ans: '거름 장치처럼 물만 빠져나가게 해요', hints: ['통 안의 그물망을 떠올려요.'], why: '맞아요! <em>거름</em>의 원리예요.', art: s => dev('bin', s ? 1 : 0) },
      { q: '바닷물에서 <em>증발</em>을 이용해 깨끗한 물을 얻는 장치는?', opts: ['담수화 항아리', '해변 쓰레기 수거차', '해양 쓰레기통'], ans: '담수화 항아리', hints: ['햇빛의 열을 써요.'], why: '맞아요! 증발한 물이 <em>다시 모여요</em>.', art: s => s ? dev('sun', 1) : list('햇빛으로', ['바닷물에서', '깨끗한 물 얻기']) },
      { q: '<em>해변 쓰레기 수거차</em>가 이용하는 것은?', opts: ['모래와 쓰레기의 크기 차이', '쓰레기의 색깔', '쓰레기의 냄새'], ans: '모래와 쓰레기의 크기 차이', hints: ['체와 같은 일을 해요.'], why: '맞아요! <em>체</em>와 같은 원리예요.', art: s => dev('beach', s ? 1 : 0) },
    ];
    window.SROOM.add({
      id: 's5216', labStep: 2, reviewLabel: '▶️ 장치 다시 보기',
      steps: [
        S_.hook({ art: hookArt, text: () => `${S.name}, 모래밭에 <em>쓰레기</em>가 가득해요. 빠르게 치우는 방법이 있을까요?`, sub: '여러 가지 장치를 살펴봐요.' }),
        S_.first({ art: hookArt, q: '분리 방법은 <em>장치</em>에도 쓸 수 있을까?', opts: FIRST }),
        S_.trials({ key: 'try', cols: 'c2', head: '장치마다 <em>어떤 방법</em>을 쓰는지 알아봐요.', art: k => dev(k || 'beach', 0), thumb: k => thumbOf(dev(k, 1)), cases: TRY, after: conclude('크기 차이, 거름, 증발 같은 분리 방법은 여러 장치에 쓰여요. 이런 장치는 물을 다시 쓰고 쓰레기를 치워 지속가능한 삶을 도와요.') }),
        S_.concept({ head: '정리해 볼까요? 카드를 눌러요.', cards: ['분리 장치는 <em>환경</em>을 지키는 데 써요.', '<em>도자기 정수기</em>는 적은 비용으로 물을 걸러요.', '다른 장치에도 <em>분리 방법</em>이 들어 있어요.', '<em>마스크</em>도 걸러 내는 장치예요.'], art: card }),
        S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: '내가 만들고 싶은 <em>분리 장치</em>를 소개해 봐요. 무엇을, 어떤 방법으로?', wonders: ['바다 쓰레기는 어디서 올까?', '정수기 속에는 무엇이 있을까?', '공기 청정기도 거를까?', '지금은 다 알 것 같아'] }),
      ],
      doneMsg: () => `${S.name}, 분리 장치를 알아냈어요!`,
      qNames: { p0: '해양 쓰레기통', p1: '증발 장치', p2: '수거차' },
      preds: predsOf([['try', TRY]]),
      talk: ['분리 장치를 하나 골라 포스터를 함께 그려 볼까? 이름, 작동 과정, 좋은 점을 써 봐요.', '“우리 집에서 물을 아끼려면 무엇을 할 수 있을까?”'],
      limits: ['장치의 모습은 원리가 보이도록 단순하게 그렸어요.', '걸러 낸 물이라고 모두 바로 마실 수 있는 것은 아니에요.'],
    });
  }
})();
