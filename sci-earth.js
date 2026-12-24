/* =========================================================
   과학 탑 「지구와 바다」 방들이 함께 쓰는 틀 (jaeverse 과학 박재국)
   그림 조각(es*)은 index.html 의 것을 다시 써요. window.SROOM.earth = { svg, chip, talk, room }
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  let uid = 0;
  /* 360×200 그림 */
  const svg = (body, label, cls = '') => { const id = 'ea' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 360 200" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="360" height="200" rx="12"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 16, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="700" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const talk = (a, b) => svg(`<rect width="360" height="200" fill="#eaf6ff"/><path d="M26 34 h308 q14 0 14 14 v82 q0 14 -14 14 h-168 l-28 32 l3 -32 h-115 q-14 0 -14 -14 v-82 q0 -14 14 -14z" fill="#fff" stroke="#2a8fd8" stroke-width="3" stroke-linejoin="round"/><text x="180" y="82" font-size="21" font-weight="700" text-anchor="middle" fill="#1d3b57">${a}</text><text x="180" y="116" font-size="21" font-weight="700" text-anchor="middle" fill="#1d3b57">${b}</text>`, '친구의 말풍선');
  const why = t => { api.reveal(api.add(`<div class="srm-why">${t}</div>`)); api.speak(t); };
  /* 방 하나를 같은 순서로 만들기 */
  function room(d) {
    const THUMB = {}; [d.prior, d.hard, d.lab].forEach(list => list.cases.forEach(c => { THUMB[c.k] = () => c.play(1, { cls: 'thumb' }); }));
    const ALL = [['prior', d.prior.cases], ['conflict', d.hard.cases], ['lab', d.lab.cases]];
    const askAfter = x => (done, head, keys) => { if (x.ask) { keys.style.display = 'none'; api.ask(x.ask.key, x.ask, done); } else { why(x.why); done(); } };
    const trial = (key, x, label) => S_.trials({ key, cols: x.cases.length === 1 ? ' ' : undefined, head: x.head, art: () => x.cases[0].play(0), thumb: k => THUMB[k](), cases: x.cases, readyLabel: label, after: askAfter(x) });
    window.SROOM.add({
      id: d.id,
      labStep: 4,
      reviewLabel: d.review,
      steps: [
        S_.hook({ art: d.hookArt, text: () => `${S.name}, ${d.hook}`, sub: d.sub }),
        S_.first({ art: d.hookArt, q: d.firstQ, opts: d.first }),
        trial('prior', d.prior),
        trial('conflict', d.hard, d.hard.label),
        trial('lab', d.lab, d.lab.label),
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
  const myth = (say1, say2, q, hints, why_, art) => ({ q, opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints, why: why_, art: s => s ? art() : talk(say1, say2) });
  window.SROOM.earth = { svg, chip, talk, room, myth };
})();
