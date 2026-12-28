/* =========================================================
   과학 탑 공통 도구 (5~6학년 방) — jaeverse 과학 박재국
   SROOM 위에 방 하나를 짧게 적을 수 있게 감싼 것.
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
  const rnd = (i, m) => (((Math.sin(i * 127.1 + 31.7) * 43758.5453) % 1 + 1) % 1) * m;
  let uid = 0;
  const nid = () => 'kt' + (++uid);
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label) => { const id = nid(); return `<svg class="srm-svg " viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const bg = (c = '#eef7ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  const desk = (y = 440) => `<path d="M0 ${y} H800 V500 H0Z" fill="#d8b98f"/><path d="M0 ${y} H800" stroke="#a9855a" stroke-width="5"/>`;
  const chip = (x, y, t, fs = 34, col = '#1d3b57') => `<text x="${f(x)}" y="${f(y)}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const good = (t, fs = 34, x = 400, y = 482) => chip(x, y, t, fs, '#047857');
  const bubble = (a, b) => svg(`${bg()}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="44" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="44" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const list = (title, lines) => svg(`${bg('#fff7e0')}${chip(400, 110, title, 50, '#c2255c')}${lines.map((t, i) => chip(400, 220 + i * 90, t, 40)).join('')}`, title);
  const arrow = (x1, y1, x2, y2, col = '#e8590c', w = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.4; return `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} M${f(x2 - h * Math.cos(a - .6))} ${f(y2 - h * Math.sin(a - .6))} L${f(x2)} ${f(y2)} L${f(x2 - h * Math.cos(a + .6))} ${f(y2 - h * Math.sin(a + .6))}" fill="none" stroke="${col}" stroke-width="${w}" ${RJ}/>`; };
  const liquid = (cx, by, w, h, col = '#cfeaff', op = .9) => h <= 2 ? '' : `<path d="M${cx - w / 2 + 3} ${f(by - h)} H${cx + w / 2 - 3} V${by - 14} Q${cx + w / 2 - 3} ${by - 3} ${cx + w / 2 - 16} ${by - 3} H${cx - w / 2 + 16} Q${cx - w / 2 + 3} ${by - 3} ${cx - w / 2 + 3} ${by - 14}Z" fill="${col}" fill-opacity="${op}"/>`;
  const glass = (cx, by, w, h) => `<g fill="none" ${RJ}><path d="M${cx - w / 2 - 12} ${by - h} Q${cx - w / 2} ${by - h + 2} ${cx - w / 2} ${by - h + 16} V${by - 16} Q${cx - w / 2} ${by} ${cx - w / 2 + 16} ${by} H${cx + w / 2 - 16} Q${cx + w / 2} ${by} ${cx + w / 2} ${by - 16} V${by - h}" stroke="#4a8cb8" stroke-width="6"/><path d="M${cx - w / 2 + 14} ${by - h + 26} V${by - 40}" stroke="#fff" stroke-width="6" opacity=".7"/></g>`;
  // 손: (x,y)는 손바닥 가운데, 손가락이 아래를 향함
  const hand = (x, y, s = 1, flip = 1, rot = 0, sleeve = '#4dabf7') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(s * flip)} ${f(s)})" ${RJ}><path d="M-34 -176 H36 L33 -128 H-32Z" fill="${sleeve}" stroke="#1d3b57" stroke-width="4"/><path d="M-30 -130 C-30 -104 -32 -90 -36 -78 C-48 -62 -68 -42 -73 -12 C-77 6 -58 14 -51 -1 C-47 -16 -42 -28 -35 -34 C-37 -10 -40 30 -39 52 C-38 68 -20 70 -19 54 L-17 16 L-16 70 C-15 88 5 88 5 70 L6 15 L8 64 C9 82 28 81 27 63 L26 12 L30 46 C32 62 48 58 46 42 C46 8 46 -30 42 -48 C38 -74 32 -96 32 -130Z" fill="#f5c7a1" stroke="#a86b4c" stroke-width="4"/><path d="M-32 44 q6 -4 11 0 M-11 58 q6 -4 11 0 M13 53 q6 -4 10 0 M32 37 q5 -4 9 0 M-67 -9 q5 -3 9 1" fill="none" stroke="#fde8d8" stroke-width="7"/><path d="M-28 4 q8 -5 14 0 M-6 8 q8 -5 14 0 M17 4 q8 -5 13 0" fill="none" stroke="#c98d6b" stroke-width="3"/></g>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M0 -52 C22 -26 24 -8 14 4 C8 12 -8 12 -14 4 C-24 -8 -18 -26 0 -52Z" fill="#ffa94d" stroke="#e8590c" stroke-width="3" ${RJ}/><path d="M0 -26 C10 -14 10 0 0 4 C-10 0 -10 -14 0 -26Z" fill="#ffe066"/></g>`;
  const candle = (x, by, h = 70, lit = 1) => `<rect x="${f(x - 18)}" y="${f(by - h)}" width="36" height="${f(h)}" rx="8" fill="#fff3bf" stroke="#c9a227" stroke-width="4"/><path d="M${f(x)} ${f(by - h)} v-12" stroke="#495057" stroke-width="4" ${RJ}/>${lit ? flame(x, by - h - 14, .8) : ''}`;
  // 온도계 (알코올). level 0..1
  const thermo = (x, by, h, level, col = '#e03131') => `<g ${RJ}><rect x="${x - 15}" y="${by - h}" width="30" height="${h}" rx="15" fill="#fff" stroke="#495057" stroke-width="5"/><circle cx="${x}" cy="${by}" r="27" fill="#fff" stroke="#495057" stroke-width="5"/><circle cx="${x}" cy="${by}" r="18" fill="${col}"/><rect x="${x - 6}" y="${f(by - 14 - (h - 36) * level)}" width="12" height="${f((h - 36) * level + 6)}" fill="${col}"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${x + 20} ${f(by - 30 - i * (h - 50) / 9)} h${i % 2 ? 10 : 18}" stroke="#495057" stroke-width="4"/>`).join('')}</g>`;
  const list_ = a => a.filter(Boolean);
  const thumbOf = s => s.replace('srm-svg ', 'srm-svg thumb ');
  const has = id => SCI_UNITS.some(u => u.id === id);
  const DK = '아직 잘 모르겠어요';
  const G = '그냥 그럴 것 같아서';
  const conclude = t => done => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); done(); };

  /* o = { id, hookArt, hook:[말, 작은 말], first:{q, opts}, trials:{head, cols, base:()=>그림, cases:[{k,btn,q,picks,ans,whys,go,ms,play,name,what,note}], after},
          concept:{head, cards, art:[fn]}, myth:{say:[a,b], q, right:true|false, hint, why}, prac:[{q, opts:[정답, 오답…], hint, why, art:solved=>그림}],
          explain:{q, wonders}, names:[문제 이름], talk, limits, done } */
  function room(o) {
    if (!has(o.id)) return;
    const hookArt = o.hookArt;
    const FIRST = o.first.opts.concat(DK);
    const T = o.trials;
    const CASES = T.cases.map(c => ({ k: c.k, btn: c.btn, q: c.q, picks: c.picks.map((t, i) => [String.fromCharCode(65 + i), t]), whys: (c.whys || []).concat(G), go: c.go, ans: [String.fromCharCode(65 + (c.ans || 0))], ms: c.ms || 4200, play: c.play, result: { name: c.name, what: c.what, note: c.note } }));
    const yn = ['⭕ 맞아요', '❌ 아니에요'];
    const M = o.myth ? [{ q: o.myth.q, opts: yn, ans: yn[o.myth.right ? 0 : 1], keepOrder: true, cls: 'c2', hints: [o.myth.hint], why: o.myth.why, art: s => s ? hookArt() : bubble(o.myth.say[0], o.myth.say[1]) }] : null;
    const P = o.prac.map(x => ({ q: x.q, opts: x.opts.slice(), ans: x.opts[0], hints: [x.hint], why: x.why, art: x.art || (() => list('생각해 보아요', ['지금까지 알아본 것을', '떠올려 봐요'])) }));
    const qNames = {};
    if (M) qNames.m0 = '친구의 말';
    (o.names || []).forEach((n, i) => { qNames['p' + i] = n; });
    window.SROOM.add({
      id: o.id, labStep: 2, reviewLabel: '🔍 실험 다시 보기',
      steps: list_([
        S_.hook({ art: hookArt, text: () => `${S.name}, ${o.hook[0]}`, sub: o.hook[1] }),
        S_.first({ art: hookArt, q: o.first.q, opts: FIRST }),
        S_.trials({ key: 'see', cols: T.cols || (CASES.length === 3 ? 'c3' : 'c2'), head: T.head, art: k => k ? CASES.find(c => c.k === k).play(0) : (T.base || (() => CASES[0].play(0)))(), thumb: k => thumbOf(CASES.find(c => c.k === k).play(1)), cases: CASES, after: conclude(T.after) }),
        S_.concept({ head: o.concept.head || '정리해 볼까요? 카드를 눌러요.', cards: o.concept.cards, art: i => o.concept.art[i]() }),
        M && S_.quiz({ key: 'm', items: M, title: '🤔 생각해 보기' }),
        S_.quiz({ key: 'p', items: P, title: '✏️ 연습' }),
        S_.explain({ art: hookArt, opts: FIRST, q: o.explain.q, wonders: o.explain.wonders.concat('지금은 다 알 것 같아') }),
      ]),
      doneMsg: () => `${S.name}, ${o.done}`,
      qNames,
      preds: rec => (rec.tr.see_o || []).map(k => { const d = CASES.find(x => x.k === k), t = rec.tr.see[k]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; }),
      talk: o.talk, limits: o.limits,
    });
  }

  window.SKIT = { room, clamp, f, seg, ease, lerp, rnd, nid, RJ, svg, bg, desk, chip, good, bubble, list, arrow, liquid, glass, hand, flame, candle, thermo };
})();
