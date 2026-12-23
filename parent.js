/* =========================================================
   아빠 진도판 — 아빠 모드에서 여는 화면
   · 이번 주 공부한 날·도장 / 살펴볼 곳 / 교과별 진도
   · 기존 기록(papa-play-island-v1, papa-play-today-v1)은 읽기만 함
   · 틀린 횟수와 끝낸 날짜만 새 키(papa-play-parent-v1)에 남김
   ========================================================= */
(function () {
  'use strict';
  const PK = 'papa-play-parent-v1', TK = 'papa-play-today-v1';
  const WEEK = ['월', '화', '수', '목', '금', '토', '일'];
  const KEEP_DAYS = 120;
  const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const md = k => `${+k.slice(5, 7)}월 ${+k.slice(8, 10)}일`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const readJSON = (k, d) => { try { const r = localStorage.getItem(k); if (r) return Object.assign(d, JSON.parse(r)); } catch (e) { } return d; };
  const readP = () => readJSON(PK, { v: 1, since: keyOf(new Date()), days: {}, games: {} });
  const writeP = p => {
    const cut = keyOf(new Date(Date.now() - KEEP_DAYS * 864e5));
    for (const k of Object.keys(p.days)) if (k < cut) delete p.days[k];
    try { localStorage.setItem(PK, JSON.stringify(p)); } catch (e) { }
  };
  if (!localStorage.getItem(PK)) writeP(readP()); // 기록을 시작한 날짜 남기기

  /* ---------- 새 기록: 틀린 횟수 · 끝낸 활동 ---------- */
  function note(fn) {
    try {
      if (typeof G === 'undefined' || !G || !G.game || G.game.shelf) return;
      const p = readP(), k = keyOf(new Date()), id = G.game.id;
      const day = p.days[k] || (p.days[k] = {});
      const d = day[id] || (day[id] = { w: 0, d: 0 });
      const info = p.games[id] || (p.games[id] = {});
      info.last = k;
      fn(d, info);
      writeP(p);
    } catch (e) { }
  }
  function onWrong() {
    if (typeof G === 'undefined' || !G || !G.alive || !$('#game').classList.contains('on') || $('#dadAns')) return;
    G.pdWrong = (G.pdWrong || 0) + 1;
    note((d, info) => { d.w++; info.wrong = G.pdWrong; info.stars = null; info.done = false; });
  }
  ['no', 'wrong'].forEach(n => { const f = SFX[n]; if (f) SFX[n] = function () { onWrong(); return f.apply(this, arguments); }; });
  const _finish = finishGame;
  finishGame = function (right, total, opt) {
    if (typeof G !== 'undefined' && G && G.game) {
      const ratio = total ? right / total : 1;
      const st = (opt && opt.stars != null) ? opt.stars : (ratio >= .9 ? 3 : ratio >= .6 ? 2 : 1);
      const w = G.pdWrong || 0;
      note((d, info) => { d.d++; info.wrong = w; info.stars = st; info.done = true; });
      G.pdWrong = 0;
    }
    return _finish.apply(this, arguments);
  };

  /* ---------- 교과 ---------- */
  const inIsl = isl => GAMES.filter(g => g.isl === isl && !g.shelf && !g.hidden && !g.mode);
  const unit = u => ({ id: u.id, name: u.name });
  // 탑 단원은 학년별로 묶음(새 학년이 더해지면 저절로 나옴). 낮은 학년 먼저, extra는 첫 학년 뒤에
  function byGrade(units, title, label, extra) {
    const gs = [...new Set(units.map(u => u.g))].sort((a, b) => a - b).map(g => ({ t: title(g), label: label(g), items: units.filter(u => u.g === g).map(unit) }));
    return gs.slice(0, 1).concat(extra, gs.slice(1));
  }
  function subjects() {
    const eng = inIsl('eng');
    return [
      { k: 'kor', n: '국어', ic: '가', c: '#f08419', groups: [{ t: '국어 활동', label: '활동', items: inIsl('han') }] },
      { k: 'math', n: '수학', ic: '🔢', c: '#3a86ff', groups: byGrade(MATH_UNITS, g => `수학 탑 ${g}학년`, g => `${g}학년 단원`, [{ t: '수학 놀이', label: '놀이', items: inIsl('num') }]) },
      {
        k: 'eng', n: '영어', ic: '🔤', c: '#f2559a', groups: [
          { t: '영어 책', label: '영어 책', items: ORT.map((b, i) => ({ id: 'ort' + (i + 1), name: b.t })) },
          { t: '소리 탐험', label: '소리 탐험', items: eng.filter(g => /^ph\d/.test(g.id)) },
          { t: '단어·말하기 놀이', label: '단어·말하기', items: eng.filter(g => !/^ph\d/.test(g.id)) },
        ]
      },
      { k: 'sci', n: '과학', ic: '🔬', c: '#14a88f', groups: [{ t: '탐구 놀이', label: '탐구 놀이', items: inIsl('sci') }, { t: '과학 탑 1·2층 궁금방', label: '1·2층 궁금방', items: GAMES.filter(g => g.id === 'floatlab' || g.id === 'shadowlab').map(unit) }, ...byGrade(SCI_UNITS, g => `과학 탑 ${g}학년`, g => `과학 탑 ${g}학년`, [])] },
      { k: 'think', n: '토론', ic: '💭', c: '#8b5cf6', groups: [] },
      { k: 'hanja', n: '한자', ic: '漢', c: '#a8743c', groups: [{ t: '한자 활동', label: '활동', items: inIsl('hanja') }] },
    ].sort((a, b) => ['kor', 'math', 'eng', 'sci', 'think', 'hanja'].indexOf(a.k) - ['kor', 'math', 'eng', 'sci', 'think', 'hanja'].indexOf(b.k));
  }
  function subjectOf(id) {
    if (/^ort\d+$/.test(id)) return 'eng';
    if (id === 'think') return 'think';
    const g = GAMES.find(x => x.id === id);
    return g ? ({ num: 'math', eng: 'eng', sci: 'sci', han: 'kor', hanja: 'hanja' })[g.isl] || null : null;
  }
  const best = id => S.best[id] || 0;
  const starStr = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  /* ---------- 날짜별 ---------- */
  function dayInfo(k, T, P) {
    const t = T.days[k], done = t ? t.plan.filter(x => t.done[x.slot]) : [];
    const subs = new Set(), ids = new Set();
    done.forEach(x => { ids.add(x.gid); });
    Object.entries(P.days[k] || {}).forEach(([id, v]) => { if (v.d) ids.add(id); });
    ids.forEach(id => { const s = subjectOf(id); if (s) subs.add(s); });
    return { stamp: !!(t && t.stamp), n: done.length, tot: t ? t.plan.length : 0, studied: ids.size > 0, subs };
  }
  function weekKeys(off) {
    const d = new Date(), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7) + off * 7);
    return WEEK.map((w, i) => { const x = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i); return { w, k: keyOf(x), d: x.getDate() }; });
  }

  /* ---------- 살펴볼 곳 ---------- */
  function findHard(subs, P) {
    const hard = [], quit = [], seen = new Set();
    subs.forEach(s => s.groups.forEach(gr => gr.items.forEach(it => {
      if (seen.has(it.id)) return; seen.add(it.id);
      const i = P.games[it.id] || {}, b = best(it.id), why = [];
      if (i.wrong >= 3) why.push(`마지막으로 할 때 ${i.wrong}번 틀렸어요`);
      if (i.done === false && i.wrong >= 2) why.push('틀리다가 중간에 나왔어요');
      if (i.done && i.stars === 1) why.push('마지막 결과가 별 1개예요');
      else if (b === 1 && !(i.done && i.stars > 1)) why.push('아직 별 1개예요');
      const row = { id: it.id, name: it.name, s, why, last: i.last || '', score: (i.wrong || 0) + (b === 1 ? 5 : 0) };
      if (why.length) hard.push(row);
      else if (!b && S.plays[it.id]) quit.push(row);
    })));
    hard.sort((a, b) => b.score - a.score || (b.last > a.last ? 1 : -1));
    return { hard, quit };
  }

  /* ---------- 화면 ---------- */
  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'pdash';
  $('#app').appendChild(scr);
  let back = 'today', off = 0;

  const STAMP = '<svg viewBox="0 0 60 60" aria-label="도장"><circle cx="30" cy="30" r="27" fill="#fff5f5" stroke="#e5383b" stroke-width="4"/><path d="M30 11l5.6 11.4 12.5 1.8-9 8.8 2.1 12.5L30 39.6l-11.2 5.9 2.1-12.5-9-8.8 12.5-1.8z" fill="#e5383b"/></svg>';

  function weekCard(T, P) {
    const days = weekKeys(off), today = keyOf(new Date());
    const info = days.map(x => Object.assign({}, x, dayInfo(x.k, T, P)));
    const studied = info.filter(x => x.studied).length, stamps = info.filter(x => x.stamp).length;
    const total = Object.values(T.days).filter(x => x.stamp).length;
    const title = off === 0 ? '이번 주' : off === -1 ? '지난주' : `${-off}주 전`;
    return `<div class="pd-card pd-week">
      <div class="pd-h"><button class="pd-nav" data-off="-1" aria-label="지난주 보기" ${off <= -12 ? 'disabled' : ''}>◀</button>
        <div><b>${title}</b><small>${md(days[0].k)} ~ ${md(days[6].k)}</small></div>
        <button class="pd-nav" data-off="1" aria-label="다음 주 보기" ${off >= 0 ? 'disabled' : ''}>▶</button></div>
      <div class="pd-days">${info.map(x => `<div class="pd-day ${x.k === today ? 'now' : ''} ${x.k > today ? 'future' : ''}">
        <span class="w">${x.w}</span><span class="dn">${x.d}</span>
        <i class="${x.stamp ? 'stamp' : x.studied ? 'some' : ''}">${x.stamp ? STAMP : x.studied ? '✓' : ''}</i>
        <span class="c">${x.n ? `${x.n}/${x.tot}` : ''}</span></div>`).join('')}</div>
      <div class="pd-sum"><span>공부한 날 <b>${studied}일</b></span><span>도장 <b>${stamps}개</b></span><span>모은 도장 전체 <b>${total}개</b></span></div>
      <p class="pd-help">도장은 「오늘의 학습」을 다 한 날, ✓는 활동을 하나라도 끝낸 날이에요. 숫자는 「오늘의 학습」에서 한 칸 수예요.</p>
    </div>`;
  }

  function hardCard(subs, P) {
    const { hard, quit } = findHard(subs, P);
    const li = r => `<li style="--c:${r.s.c}"><span class="tag">${r.s.n}</span><div><b>${esc(r.name)}</b><small>${r.why.join(' · ')}${r.last ? ` · ${md(r.last)}` : ''}</small></div></li>`;
    return `<div class="pd-card pd-hard">
      <div class="pd-title">🤔 같이 살펴볼 곳</div>
      ${hard.length ? `<ul>${hard.slice(0, 5).map(li).join('')}</ul>${hard.length > 5 ? `<details><summary>${hard.length - 5}개 더 보기</summary><ul>${hard.slice(5).map(li).join('')}</ul></details>` : ''}`
        : '<p class="pd-empty">지금은 눈에 띄게 헷갈려 한 곳이 없어요.</p>'}
      ${quit.length ? `<details><summary>열어 봤지만 끝까지 안 한 활동 ${quit.length}개</summary><div class="pd-chips">${quit.map(r => `<span class="pd-chip" style="--c:${r.s.c}">${esc(r.s.n)} · ${esc(r.name)}</span>`).join('')}</div></details>` : ''}
      <p class="pd-help">3번 넘게 틀렸거나 별이 1개인 활동을 보여 줘요. 틀린 횟수는 ${md(P.since)}부터 세었어요.</p>
    </div>`;
  }

  const TOPIC = { swing: '그네 하나를 셋이', cookie: '마지막 쿠키', pet: '우리 반에서 키울 것', video: '함께 볼 영상', snack: '소풍 간식', run: '교실에서 뛰기', gift: '친구 생일 선물', zoo: '동물원', trash: '공원 쓰레기통', phone: '어린이 휴대폰', robot: '집안일 로봇', tag: '동생과 술래잡기' };

  function bar(label, n, tot) {
    return `<div class="pd-bar"><div class="t"><span>${label}</span><b>${n} / ${tot}</b></div><div class="b"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></div></div>`;
  }
  function subjectCard(s, T, P) {
    const wk = weekKeys(0).filter(x => dayInfo(x.k, T, P).subs.has(s.k)).length;
    let last = '';
    [...Object.keys(T.days), ...Object.keys(P.days)].forEach(k => { if (k > last && dayInfo(k, T, P).subs.has(s.k)) last = k; });
    let body = '', detail = '';
    if (s.k === 'think') {
      const recs = T.think || [], n = new Set(recs.map(r => r.topic)).size, tot = Math.max(Object.keys(TOPIC).length, n);
      body = bar('나눈 주제', n, tot);
      detail = recs.length ? `<ul class="pd-list">${recs.slice(-5).reverse().map(r => `<li><span>${esc(TOPIC[r.topic] || '생각 나누기')}</span><em>${r.date ? md(r.date) : ''}${r.changed ? ' · 생각이 바뀜' : ''}</em></li>`).join('')}</ul>
        <button class="pd-btn" data-think>🎧 녹음 듣고 이야기 나누기</button>` : '<p class="pd-empty">아직 나눈 생각이 없어요.</p>';
    } else {
      const groups = s.groups.filter(g => g.items.length);
      body = groups.filter((g, i) => i === 0 || s.k === 'eng' || g.items.some(x => best(x.id)))
        .map(g => bar(g.label, g.items.filter(x => best(x.id)).length, g.items.length)).join('');
      detail = groups.map(g => `<div class="pd-gt">${g.t}</div><ul class="pd-list">${g.items.map(x => {
        const b = best(x.id);
        return `<li class="${b ? '' : 'no'}"><span>${esc(x.name)}</span><em class="${b ? 'st' : ''}">${b ? starStr(b) : S.plays[x.id] ? '하는 중' : '아직'}</em></li>`;
      }).join('')}</ul>`).join('');
    }
    return `<div class="pd-card pd-subj" style="--c:${s.c}">
      <div class="pd-sh"><span class="ic">${s.ic}</span><b>${s.n}</b><small>이번 주 ${wk}일</small></div>
      ${body}
      <div class="pd-last">${last ? `마지막으로 한 날 ${md(last)}` : (s.groups.some(g => g.items.some(x => best(x.id))) ? '언제 했는지는 ' + md(P.since) + ' 기록부터 보여요' : '아직 끝낸 기록이 없어요')}</div>
      <details data-key="${s.k}"><summary>자세히 보기</summary>${detail}</details>
    </div>`;
  }

  // 오늘 할 일: 과목별로 어디까지 했는지, 날짜별로 무엇을 했는지 (today.js가 알려 줌)
  function planCard() {
    if (!window.tdPlanLog || !window.tdProgress) return '';
    const pr = window.tdProgress(), log = window.tdPlanLog(14);
    return `<div class="pd-card pd-plan">
      <div class="pd-h1">📅 오늘 할 일 진도</div>
      <div class="pdp-prog">${pr.map(r => `<div class="pdp-row" style="--c:${r.c}"><span class="tag">${r.n}</span><div class="pdp-bar"><i style="width:${r.tot ? Math.round(100 * r.done / r.tot) : 0}%"></i></div><span class="pdp-num">${r.done}/${r.tot}</span><small>다음: ${esc(r.next)}</small></div>`).join('')}</div>
      <div class="pd-h1" style="margin-top:14px">날짜별로 한 것</div>
      ${log.length ? `<ul class="pdp-days">${log.map(d => `<li><div class="pdp-date">${md(d.k)} (${d.w})${d.stamp ? ' <span class="pdp-st">도장</span>' : ''}</div>
        <div class="pdp-items">${d.items.map(it => `<span class="pdp-it ${it.done ? 'ok' : 'no'}" style="--c:${it.c}"><b>${it.done ? '✔' : '·'} ${it.subj}</b> ${esc(it.name)}${it.rev ? ' (복습)' : ''}</span>`).join('')}</div></li>`).join('')}</ul>` : '<p class="pd-help">아직 기록이 없어요.</p>'}
      <p class="pd-help">✔는 끝까지 한 것, ·는 그날 하지 못한 것이에요. 못 한 것은 다음 날 같은 곳부터 이어서 나와요.</p>
    </div>`;
  }
  function render() {
    const T = readJSON(TK, { days: {}, think: [] }), P = readP(), subs = subjects();
    const open = $$('details[data-key]', scr).filter(d => d.open).map(d => d.dataset.key);
    const main = $('.pd-main', scr), y = main ? main.scrollTop : 0;
    scr.innerHTML = `
      <div class="pd-top"><button class="pd-back" id="pdBack">← 돌아가기</button><div class="pd-ttl">📊 ${esc(S.name)} 진도판</div></div>
      <div class="pd-main"><div class="pd-wrap">
        <div class="pd-two">${weekCard(T, P)}${hardCard(subs, P)}</div>
        ${planCard()}
        <div class="pd-sec">교과별 진도</div>
        <div class="pd-grid">${subs.map(s => subjectCard(s, T, P)).join('')}</div>
        <p class="pd-foot">이 기기의 이 브라우저에서 한 기록만 보여요. ${esc(S.name)}가 태블릿으로 공부하면 태블릿에서 열어 주세요.</p>
      </div></div>`;
    if (window.SHLAB) window.SHLAB.parentCard($('.pd-wrap', scr));
    if (window.FLAB) window.FLAB.parentCard($('.pd-wrap', scr)); // 과학 수업 기록·녹음
    if (window.LLAB) window.LLAB.parentCard($('.pd-wrap', scr)); // 수학 수업 기록·녹음
    if (window.MFLOW) window.MFLOW.parentCard($('.pd-wrap', scr)); // 수학 탑 「왜?」 방
    if (window.SROOM) window.SROOM.parentCard($('.pd-wrap', scr)); // 과학 탑 새 방식 방 기록·녹음
    open.forEach(k => { const d = $(`details[data-key="${k}"]`, scr); if (d) d.open = true; });
    $('.pd-main', scr).scrollTop = y;
    $('#pdBack', scr).onclick = () => { SFX.tap(); show(back); };
    $$('.pd-nav', scr).forEach(b => b.onclick = () => { off = Math.max(-12, Math.min(0, off + +b.dataset.off)); SFX.tap(); render(); });
    const th = $('[data-think]', scr);
    if (th) th.onclick = () => { SFX.pop(); openDad(); const b = $('#tdDad'); if (b) b.click(); };
  }

  function openParentBoard() {
    const cur = $$('.screen.on')[0];
    if (cur && cur.id !== 'pdash') back = cur.id;
    off = 0; scr.innerHTML = '';
    closeModal(); render(); show('pdash');
  }

  /* 노트북·PC(화면 확대 중)에서 긴 팝업 창의 위쪽과 ✕ 버튼이 화면 밖으로 잘리지 않게 */
  const _modal = modal;
  modal = function () {
    const p = _modal.apply(this, arguments);
    if (p) p.style.maxHeight = window.__fz ? `calc(92vh / ${window.__fz})` : '';
    return p;
  };

  /* ---------- 아빠 모드에 들어가는 버튼 ---------- */
  const _dad = openDad;
  openDad = function () {
    _dad.apply(this, arguments);
    const box = $('#dadBox'); if (!box) return;
    const b = h('<div class="row" style="margin:0 0 10px"><button class="bigbtn blue" id="pdOpen" style="font-size:22px">📊 아빠 진도판</button></div>');
    const title = $('#ovp h3');
    if (title) title.insertAdjacentElement('afterend', b); else box.parentNode.insertBefore(b, box);
    $('#ovp').scrollTop = 0;
    $('#pdOpen').onclick = () => { SFX.pop(); openParentBoard(); };
  };
})();
