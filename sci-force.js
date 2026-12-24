/* =========================================================
   과학 탑 「힘 심화(교육과정 밖)」 세 방이 함께 쓰는 그림 (jaeverse 과학 박재국)
   window.SROOM.force = { svg, chip, sky, arrow, box, talk, myth, room }
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;
  const RJ = 'stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, label, cls = '') => { const id = 'fc' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const sky = (c = '#eef6ff') => `<rect width="800" height="500" rx="28" fill="${c}"/>`;
  /* 힘 화살표: (x1,y1) → (x2,y2) */
  function arrow(x1, y1, x2, y2, col = '#e5484d', w = 12) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.4, bx = x2 - Math.cos(a) * h, by = y2 - Math.sin(a) * h, px = -Math.sin(a) * w * 1.5, py = Math.cos(a) * w * 1.5;
    return `<path d="M${f(x1)} ${f(y1)} L ${f(bx)} ${f(by)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="M${f(x2)} ${f(y2)} L ${f(bx + px)} ${f(by + py)} L ${f(bx - px)} ${f(by - py)}Z" fill="${col}"/>`;
  }
  const box = (x, y, s = 1) => `<g transform="translate(${f(x)} ${y}) scale(${s})" ${RJ}><path d="M-46 -74 H 46 V 0 H -46Z" fill="#c98f55" stroke="#7c4a22" stroke-width="5"/><path d="M-46 -74 L -30 -90 H 62 L 46 -74 M 62 -90 V -16 L 46 0" fill="#e2ac6e" stroke="#7c4a22" stroke-width="5"/><path d="M-12 -74 V -44 H 12 V -74" fill="#f2c94c" stroke="#9c6a09" stroke-width="3"/></g>`;
  const talk = (a, b) => svg(`${sky('#eaf6ff')}<g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="46" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="46" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const myth = (say1, say2, q, hints, why_, art) => ({ q, opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints, why: why_, art: s => s ? art() : talk(say1, say2) });
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  function room(d) {
    const THUMB = {}; [d.prior, d.hard, d.lab].forEach(list => list.cases.forEach(c => { THUMB[c.k] = () => c.play(1, { cls: 'thumb' }); }));
    const ALL = [['prior', d.prior.cases], ['conflict', d.hard.cases], ['lab', d.lab.cases]];
    const trial = (key, x, label) => S_.trials({ key, cols: x.cases.length === 1 ? ' ' : undefined, head: x.head, art: () => x.cases[0].play(0), thumb: k => THUMB[k](), cases: x.cases, readyLabel: label, after: (done, head, keys) => { if (x.ask) { keys.style.display = 'none'; api.ask(x.ask.key, x.ask, done); } else { why(x.why); done(); } } });
    window.SROOM.add({
      id: d.id, labStep: 4, reviewLabel: d.review,
      steps: [
        S_.hook({ art: d.hookArt, text: () => `${S.name}, ${d.hook}`, sub: d.sub }),
        S_.first({ art: d.hookArt, q: d.firstQ, opts: d.first }),
        trial('prior', d.prior), trial('conflict', d.hard, d.hard.label), trial('lab', d.lab, d.lab.label),
        S_.concept({ head: '정리해 볼까요? 카드를 하나씩 눌러요.', cards: d.cards, art: i => d.cardArt(i) }),
        S_.quiz({ key: 'm', items: d.myths, title: '🤔 친구 말 따져 보기' }),
        S_.quiz({ key: 'p', items: d.practice, title: '✏️ 연습' }),
        S_.explain({ art: d.hookArt, opts: d.first, q: d.explainQ, wonders: d.wonders }),
      ],
      doneMsg: () => `${S.name}, ${d.done}`,
      qNames: d.qNames,
      preds: rec => ALL.flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const x = cases.find(y => y.k === c), t = rec.tr[k][c]; return `${x.result.name}: 예상 「${x.picks.find(y => y[0] === t.p)[1]}」(${t.why}) → 결과 「${x.result.what}」`; })),
      talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', ...d.talkTips],
      limits: d.limits,
    });
  }
  window.SROOM.force = { svg, chip, sky, arrow, box, talk, myth, room };
})();
