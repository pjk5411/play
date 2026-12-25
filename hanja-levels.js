/* =========================================================
   한자 급수 (8급 → 7급Ⅱ → 7급 → 6급Ⅱ → 6급) — 과학·수학의 학년 층처럼
   글자 순서 = 배우는 순서라서, 앞 급을 다 배워야 다음 급이 나와요.
   급수별 글자: 한국어문회 배정한자 (8급 50 · 7급Ⅱ +50 · 7급 +50 · 6급Ⅱ +75 · 6급 +75)
   새 급의 글자·이야기는 hanja-72.js, hanja-7.js, hanja-62.js, hanja-6.js 가 HJADD 로 넣어요.
   ========================================================= */
(function () {
  'use strict';
  if (typeof HJ === 'undefined' || window.HJADD) return;
  if (window.HJS_MORE) Object.entries(window.HJS_MORE).forEach(([c, d]) => { if (!HJS[c]) HJS[c] = d; });

  const LEVELS = [{ n: '8급', f: 1 }, { n: '7급Ⅱ', f: 2 }, { n: '7급', f: 3 }, { n: '6급Ⅱ', f: 4 }, { n: '6급', f: 5 }];
  const STAGE_LV = HJ_STAGES.map(() => 0); // 단계 번호 → 급
  window.HJLEVEL = {
    list: LEVELS,
    of: c => LEVELS[STAGE_LV[(HJ_MAP[c] || {}).st] || 0].n,
    ofStage: st => STAGE_LV[st] || 0,
    chars: i => HJ.filter(x => (STAGE_LV[x.st] || 0) === i),
  };
  // 새 단계(묶음) 만들기: 급 번호(1=7급Ⅱ, 2=7급, 3=6급Ⅱ, 4=6급)
  window.HJSTAGE = (lv, name) => { HJ_STAGES.push(name); STAGE_LV.push(lv); return HJ_STAGES.length - 1; };
  // 새 글자 넣기
  window.HJADD = (st, c, hun, eum, story, easy = '', e = '') => {
    if (HJ_MAP[c]) return;
    const x = { c, hun, eum, easy, e, st, mn: story.mn || story.ac, he: `${hun} ${eum}` };
    HJ.push(x); HJ_MAP[c] = x;
    (window.HJSTORY = window.HJSTORY || {})[c] = story;
  };

  /* ---------- 한자섬 놀이: 묶음 고르기를 급수 층으로 ---------- */
  if (typeof levelPick === 'function') {
    const _lp = levelPick;
    levelPick = function (title, levels) {
      const r = _lp.apply(this, arguments);
      if (typeof G !== 'undefined' && G && G.game && G.game.isl === 'hanja' && levels.length === HJ_STAGES.length && STAGE_LV.some(Boolean)) {
        const row = $('.lvlrow', G.body), btns = $$('.lvl', row);
        row.classList.add('hj-floors');
        LEVELS.forEach((L, i) => {
          const mine = btns.filter((b, st) => (STAGE_LV[st] || 0) === i);
          if (!mine.length) return;
          const box = h(`<div class="hj-floor"><div class="hj-fl-t"><b>${L.f}층</b> ${L.n} <small>${HJLEVEL.chars(i).length}자</small></div><div class="hj-fl-b"></div></div>`);
          mine.forEach(b => $('.hj-fl-b', box).appendChild(b));
          row.appendChild(box);
        });
      }
      return r;
    };
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
.lvlrow.hj-floors{display:flex;flex-direction:column;align-items:stretch;gap:14px;width:100%;max-width:900px}
.hj-floor{background:#f6ead0;border:3px solid #d9c08c;border-bottom-width:8px;border-radius:20px;padding:8px 10px 14px}
.hj-fl-t{font-size:clamp(20px,5vw,28px);color:#6b4a1f;margin:0 6px 8px}.hj-fl-t b{display:inline-block;background:#8a5a2b;color:#fff;border-radius:10px;padding:1px 10px;margin-right:4px;font-weight:400}
.hj-fl-t small{font-size:.65em;opacity:.75}
.hj-floor:not(:has(.lvl:not(.lk-lvl))) .hj-fl-t::after{content:' 🔒 아래층을 마치면 열려요';font-size:.65em}
.hj-fl-b{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
body:has(.hj-floors) #gchar,body:has(.hj-floors) .bubble{display:none!important}
</style>`);
})();
