/* =========================================================
   아빠 진도판 — 아빠 모드에서 여는 화면
   · 탭: 오늘 / 주 / 월 / 녹음함 / 전체 진도
   · 녹음함: 수업 한 번의 녹음은 한 줄로 접음, 새 녹음 🆕, 들었어요 ✅, 간직 ⭐, 칭찬 👏
   · 오래된 녹음은 아빠가 🧹 정리를 눌러 확인한 것만 지움(자동으로 지우지 않음)
   · 💾 기록 파일 저장·불러오기
   · 기존 기록과 녹음은 읽기만 함(불러오기·정리를 눌러 확인할 때만 바꿈)
   · 틀린 횟수·끝낸 날짜는 papa-play-parent-v1, 들은 표시·칭찬은 papa-play-recbox-v1
   ========================================================= */
(function () {
  'use strict';
  const PK = 'papa-play-parent-v1', TK = 'papa-play-today-v1', RK = 'papa-play-recbox-v1';
  const WEEK = ['월', '화', '수', '목', '금', '토', '일'];
  const KEEP_DAYS = 800; // 월별 보기를 위해 2년 남짓 남김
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
      { k: 'sci', n: '과학', ic: '🔬', c: '#14a88f', groups: [{ t: '탐구 놀이', label: '탐구 놀이', items: inIsl('sci').filter(g => !['floatlab', 'shadowlab'].concat(window.SWONDER_IDS || []).includes(g.id)) }, { t: '과학 탑 1·2층 궁금방', label: '1·2층 궁금방', items: GAMES.filter(g => ['floatlab', 'shadowlab'].concat(window.SWONDER_IDS || []).includes(g.id)).map(unit) }, ...byGrade(SCI_UNITS, g => `과학 탑 ${g}학년`, g => `과학 탑 ${g}학년`, [])] },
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
  const LEGEND = [['✅', '했음'], ['⬜', '아직'], ['▶', '하는 중'], ['🔁', '다시 함·다시 만남'], ['🗣', '설명함'], ['★', '별'], ['🤔', '다시 생각'], ['🔒', '잠김'], ['🎙', '녹음'], ['🆕', '새 것'], ['⭐', '간직'], ['👏', '칭찬'], ['🔴', '도장']];
  const legend = () => `<div class="pd-legend" aria-label="기호 뜻">${LEGEND.map(([i, t]) => `<span><b>${i}</b> ${t}</span>`).join('')}</div>`;
  const mark = (i, t) => `<span class="pd-mk" role="img" aria-label="${t}" title="${t}">${i}</span>`;
  // 그날보다 앞서 이미 끝낸 적이 있으면 「다시 함」
  const isReplay = (id, k) => { const t = window.tdClearedAt ? window.tdClearedAt(id) : 0; return !!t && keyOf(new Date(t)) < k; };
  function ring(done, tot, cls) {
    const C = 2 * Math.PI * 42, part = tot ? Math.min(1, done / tot) : 0;
    return `<div class="pd-ring ${cls || ''}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="42"/>${part ? `<circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - part)).toFixed(1)}" transform="rotate(-90 50 50)"/>` : ''}</svg><div><b>${done}</b><small>/${tot}</small></div></div>`;
  }

  /* ---------- 날짜별 ---------- */
  function dayInfo(k, T, P) {
    const t = T.days[k], done = t ? t.plan.filter(x => t.done[x.slot]) : [];
    const subs = new Set(), ids = new Set();
    done.forEach(x => { ids.add(x.gid); });
    Object.entries(P.days[k] || {}).forEach(([id, v]) => { if (v.d) ids.add(id); });
    ids.forEach(id => { const s = subjectOf(id); if (s) subs.add(s); });
    return { stamp: !!(t && t.stamp), n: done.length, tot: t ? t.plan.length : 0, studied: ids.size > 0, subs };
  }
  const dateOf = k => new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10));
  const dow = k => WEEK[(dateOf(k).getDay() + 6) % 7];
  function weekKeys(off) {
    const d = new Date(), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7) + off * 7);
    return WEEK.map((w, i) => { const x = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i); return { w, k: keyOf(x), d: x.getDate() }; });
  }
  function monthKeys(off) {
    const d = new Date(), first = new Date(d.getFullYear(), d.getMonth() + off, 1), y = first.getFullYear(), m = first.getMonth();
    const n = new Date(y, m + 1, 0).getDate();
    return { y, m: m + 1, pad: (first.getDay() + 6) % 7, keys: Array.from({ length: n }, (_, i) => keyOf(new Date(y, m, i + 1))) };
  }

  /* ---------- 살펴볼 곳 ---------- */
  function findHard(subs, P) {
    const hard = [], quit = [], seen = new Set();
    subs.forEach(s => s.groups.forEach(gr => gr.items.forEach(it => {
      if (seen.has(it.id)) return; seen.add(it.id);
      const i = P.games[it.id] || {}, b = best(it.id), why = [];
      if (i.wrong >= 3) why.push(`🤔 ${i.wrong}번 다시 생각`);
      if (i.done === false && i.wrong >= 2) why.push('▶ 중간에 나옴');
      if ((i.done && i.stars === 1) || (b === 1 && !(i.done && i.stars > 1))) why.push('★☆☆');
      const row = { id: it.id, name: it.name, s, why, last: i.last || '', score: (i.wrong || 0) + (b === 1 ? 5 : 0) };
      if (why.length) hard.push(row);
      else if (!b && S.plays[it.id]) quit.push(row);
    })));
    hard.sort((a, b) => b.score - a.score || (b.last > a.last ? 1 : -1));
    return { hard, quit };
  }

  /* =========================================================
     녹음: 수업마다 따로 저장된 녹음을 한곳에 모아 보기 (원본은 그대로 둠)
     ========================================================= */
  const DBN = { think: 'papa-play-think', float: 'papa-play-float', shadow: 'papa-play-shadow', length: 'papa-play-length', mflow: 'papa-play-mflow', sroom: 'papa-play-sroom' };
  const SHORT = Object.fromEntries(Object.entries(DBN).map(([k, v]) => [v, k]));
  const readB = () => readJSON(RK, { v: 1, at: {}, heard: {}, praise: [], keep: {} });
  const writeB = b => { try { localStorage.setItem(RK, JSON.stringify(b)); } catch (e) { } };
  let importing = false;
  // 녹음이 저장되는 때를 적어 둠(다시 녹음하면 다시 「새 녹음」)
  if (window.IDBObjectStore) {
    const op = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (v, key) {
      try {
        const db = SHORT[this.transaction.db.name];
        if (db && !importing && typeof key === 'string') { const b = readB(); b.at[db + '|' + key] = Date.now(); writeB(b); }
      } catch (e) { }
      return op.apply(this, arguments);
    };
  }
  function dbRun(short, mode, fn) {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DBN[short], 1);
      r.onupgradeneeded = () => r.result.createObjectStore('rec');
      r.onerror = () => rej(r.error);
      r.onsuccess = () => {
        const db = r.result;
        try {
          const tx = db.transaction('rec', mode), q = fn(tx.objectStore('rec'));
          tx.oncomplete = () => { db.close(); res(q && q.result); };
          tx.onerror = tx.onabort = () => { db.close(); rej(tx.error); };
        } catch (e) { db.close(); rej(e); }
      };
    });
  }
  const dbKeys = s => dbRun(s, 'readonly', st => st.getAllKeys()).then(k => k || []).catch(() => []);
  const dbGet = (s, id) => dbRun(s, 'readonly', st => st.get(id)).catch(() => null);

  function gameName(id) {
    const u = MATH_UNITS.find(x => x.id === id); if (u) return u.name;
    const o = /^ort(\d+)$/.exec(id); if (o && ORT[+o[1] - 1]) return ORT[+o[1] - 1].t;
    if (id === 'think') return '오늘의 생각';
    const g = GAMES.find(x => x.id === id); return g ? g.name : id;
  }
  // 수업 기록 속에서 녹음마다 고른 생각 찾기
  function recPicks() {
    const map = {};
    const walk = o => { if (!o || typeof o !== 'object') return; if (typeof o.rec === 'string' && o.pick) map[o.rec] = o.pick; Object.values(o).forEach(walk); };
    ['float', 'shadow', 'length', 'mflow', 'sroom'].forEach(k => walk(readJSON(`papa-play-${k}-v1`, {})));
    return map;
  }
  const LABID = { float: 'floatlab', shadow: 'shadowlab', length: 'lenlab' };
  function describe(r, picks, T) {
    const id = String(r.id), slot = id.split('-').pop();
    r.slot = slot === 'first' ? '처음 생각' : slot === 'now' ? '지금 생각' : '말하기';
    r.pick = picks[id] || '';
    if (r.db === 'think') {
      const t = (T.think || []).find(x => (x.recs || []).includes(r.id)), tp = t && window.tdTopic && window.tdTopic(t.topic);
      Object.assign(r, { title: tp ? tp.title : '오늘의 생각', subj: 'think', icon: '💭', slot: '오늘의 생각' });
      if (tp) { const o = v => (tp.opts.find(x => x.id === v) || {}).t || ''; r.pick = t.changed ? `${o(t.first)} → ${o(t.second)}` : o(t.first); r.talk = tp.talk; }
    } else if (r.db === 'float') Object.assign(r, { title: '뜰까 가라앉을까', subj: 'sci', icon: '🧪' });
    else if (r.db === 'shadow') Object.assign(r, { title: '그림자 길이', subj: 'sci', icon: '🔦' });
    else if (r.db === 'length') Object.assign(r, { title: '왜 자가 필요할까?', subj: 'math', icon: '📏' });
    else {
      const gid = r.db === 'mflow' ? id.split('-')[0] : id.replace(/-r\d{13}-[^-]*$/, ''), g = GAMES.find(x => x.id === gid);
      r.gid = gid;
      Object.assign(r, { title: gameName(gid), subj: r.db === 'mflow' ? 'math' : 'sci', icon: (g && g.icon) || (r.db === 'mflow' ? '🔢' : '🔬') });
    }
    if (LABID[r.db]) r.gid = LABID[r.db];
    return r;
  }
  async function loadRecs() {
    const B = readB(), T = readT(), picks = recPicks(), out = [];
    for (const db of Object.keys(DBN)) {
      for (const id of await dbKeys(db)) {
        const key = db + '|' + id, m = String(id).match(/\d{13}/), at = B.at[key] || (m ? +m[0] : 0);
        out.push(describe({ db, id, key, at, date: at ? keyOf(new Date(at)) : '' }, picks, T));
      }
    }
    return out.sort((a, b) => b.at - a.at);
  }
  const isNew = (r, B) => !(B.heard[r.key] >= r.at);
  // 수업(방) 한 번에 남긴 녹음은 한 묶음: 아이디 끝의 -first, -now 를 뺀 것
  function groupKey(r) {
    if (r.db === 'think') { const t = (ctx.T.think || []).find(x => (x.recs || []).includes(r.id)); return 'think|' + (t ? t.recs[0] : r.id); }
    return r.db + '|' + String(r.id).replace(/-[^-]*$/, '');
  }
  function groupsOf(recs) {
    const m = new Map();
    recs.forEach(r => { const k = groupKey(r); if (!m.has(k)) m.set(k, { key: k, list: [] }); m.get(k).list.push(r); });
    return [...m.values()].map(g => {
      g.list.sort((a, b) => a.at - b.at);
      const last = g.list[g.list.length - 1];
      return Object.assign(g, { at: last.at, date: last.date, title: g.list[0].title, icon: g.list[0].icon, gid: g.list[0].gid || '' });
    }).sort((a, b) => b.at - a.at);
  }
  const groupNew = (g, B) => g.list.some(r => isNew(r, B));
  const newGroups = () => { const B = readB(); return groupsOf(ctx.recs).filter(g => groupNew(g, B)); };
  const groupByKey = k => groupsOf(ctx.recs).find(g => g.key === k);

  /* ---------- 칭찬 도장 ---------- */
  const ga = n => { const c = n.charCodeAt(n.length - 1) - 0xAC00; return n + (c >= 0 && c % 28 ? '이' : '가'); };
  const findPraise = (B, pid) => B.praise.find(p => p.pid === pid);
  function praiseLabel(p) { return !p ? '👏 칭찬 도장' : p.seen ? `👏 ${ga(esc(S.name))} 봤어요` : '👏 보냈어요 · 누르면 취소'; }
  // 먼저 녹음 하나에 보낸 칭찬이 있으면 그 묶음의 칭찬으로 침
  const praisePid = (B, g) => { const p = B.praise.find(x => x.pid === 'grp:' + g.key || g.list.some(r => x.pid === 'rec:' + r.key)); return p ? p.pid : 'grp:' + g.key; };
  function praiseBtn(pid, date, title) {
    const p = findPraise(readB(), pid);
    return `<button class="pd-act praise ${p ? 'on' : ''}" data-praise="${esc(pid)}" data-date="${esc(date)}" data-title="${esc(title)}" ${p && p.seen ? 'disabled' : ''}>${praiseLabel(p)}</button>`;
  }
  function togglePraise(pid, date, title) {
    const B = readB(), i = B.praise.findIndex(p => p.pid === pid);
    if (i >= 0) { if (!B.praise[i].seen) B.praise.splice(i, 1); }
    else B.praise.push({ pid, date, title, at: Date.now(), seen: false });
    if (B.praise.length > 300) B.praise = B.praise.slice(-300);
    writeB(B);
    return findPraise(B, pid);
  }

  /* =========================================================
     화면
     ========================================================= */
  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'pdash';
  $('#app').appendChild(scr);
  const TABS = [['today', '오늘'], ['week', '주'], ['month', '월'], ['rec', '녹음함'], ['all', '전체 진도']];
  const SUBN = { kor: ['국어', '#f08419'], math: ['수학', '#3a86ff'], eng: ['영어', '#f2559a'], sci: ['과학', '#14a88f'], think: ['토론', '#8b5cf6'], hanja: ['한자', '#a8743c'], etc: ['놀이', '#64748b'] };
  const STAMP = '<svg viewBox="0 0 60 60" aria-label="도장"><circle cx="30" cy="30" r="27" fill="#fff5f5" stroke="#e5383b" stroke-width="4"/><path d="M30 11l5.6 11.4 12.5 1.8-9 8.8 2.1 12.5L30 39.6l-11.2 5.9 2.1-12.5-9-8.8 12.5-1.8z" fill="#e5383b"/></svg>';
  const readT = () => readJSON(TK, { days: {}, think: [] });
  const todayKey = () => keyOf(new Date());
  let back = 'today', tab = 'today', wOff = 0, mOff = 0, wSel = '', mSel = '', recFilter = 'new', recOff = 0, recMore = 20;
  let ctx = { T: { days: {}, think: [] }, P: { days: {}, games: {} }, log: {}, recs: [], lessons: null, first: '' };

  function refreshData() {
    ctx.log = {};
    if (window.tdPlanLog) window.tdPlanLog(KEEP_DAYS).forEach(d => { ctx.log[d.k] = d; });
    ctx.T = readT(); ctx.P = readP();
    const ks = [...Object.keys(ctx.T.days), ...Object.keys(ctx.P.days), ...ctx.recs.map(r => r.date)].filter(Boolean).sort();
    ctx.first = ks[0] || todayKey();
  }

  // 그날 한 것 모두
  function dayData(k) {
    const t = ctx.log[k], pd = ctx.P.days[k] || {};
    const plan = t ? t.items : [];
    const planDone = new Set(plan.filter(x => x.done).map(x => x.gid));
    const planAll = new Set(plan.map(x => x.gid));
    const extra = Object.entries(pd).filter(([id, v]) => !planDone.has(id) && (v.d || (v.w && !planAll.has(id)))).map(([id, v]) => ({ id, n: v.d, w: v.w }));
    const recs = ctx.recs.filter(r => r.date === k);
    const said = (ctx.T.think || []).filter(x => x.date === k && !(x.recs || []).some(id => ctx.recs.some(r => r.id === id)));
    const ids = new Set([...planDone, ...extra.filter(x => x.n).map(x => x.id)]);
    const by = {}; ids.forEach(id => { const s = subjectOf(id) || 'etc'; by[s] = (by[s] || 0) + 1; });
    return { k, plan, extra, recs, said, done: planDone.size, stamp: !!(t && t.stamp), studied: ids.size > 0, by };
  }

  const tag = s => `<span class="tag" style="--c:${SUBN[s][1]}">${SUBN[s][0]}</span>`;
  function doneList(d) {
    const pd = ctx.P.days[d.k] || {};
    const wrong = id => pd[id] && pd[id].w ? `<span class="pd-wr">🤔${pd[id].w}</span>` : '';
    const li = (s, name, marks, no) => `<li class="${no ? 'no' : ''}">${tag(s)}<b>${esc(name)}</b><span class="pd-mks">${marks}</span></li>`;
    const rows = d.plan.map(x => {
      const s = subjectOf(x.gid) || (x.gid === 'think' ? 'think' : 'etc');
      const m = x.done ? mark('✅', '했음') + (x.rev || isReplay(x.gid, d.k) ? mark('🔁', '다시 함') : '') : pd[x.gid] ? mark('▶', '하는 중') : mark('⬜', '아직');
      return li(s, x.name, m + wrong(x.gid), !x.done);
    }).concat(d.extra.map(x => {
      const re = x.n && isReplay(x.id, d.k);
      const m = !x.n ? mark('▶', '하는 중') : re ? mark('🔁', '다시 함') + (x.n > 1 ? `<span class="pd-wr">${x.n}</span>` : '') : mark('✅', '했음') + (x.n > 1 ? `<span class="pd-wr">${x.n}번</span>` : '');
      return li(subjectOf(x.id) || 'etc', gameName(x.id), m + wrong(x.id), !x.n);
    }));
    const N = 6;
    return rows.length ? `<ul class="pd-done">${rows.slice(0, N).join('')}</ul>${rows.length > N ? `<details class="pd-more" data-key="done-${d.k}"><summary>${rows.length - N}개 더 보기</summary><ul class="pd-done">${rows.slice(N).join('')}</ul></details>` : ''}` : '<p class="pd-empty">이 날은 기록이 없어요.</p>';
  }
  function saidList(d) {
    return d.said.map(t => {
      const tp = window.tdTopic && window.tdTopic(t.topic); if (!tp) return '';
      const o = v => (tp.opts.find(x => x.id === v) || {}).t || '-';
      return `<div class="pd-said">💭 <b>${esc(tp.title)}</b><br>${esc(t.changed ? `${o(t.first)} → ${o(t.second)}` : o(t.first))} · 말로 이야기했어요</div>`;
    }).join('');
  }

  /* ----- 녹음 한 칸 ----- */
  const timeOf = at => { if (!at) return ''; const d = new Date(at), h = d.getHours(); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
  // 설명 확인: 설명했어요 / 한 번 더 (방 녹음에만)
  const canJudge = g => !!(window.AGAIN && g.gid && AGAIN.isRoom(g.gid));
  const verdictMark = g => { const v = canJudge(g) && AGAIN.verdict(g.key); return v === 'ok' ? mark('🗣', '설명함') : v === 'again' ? mark('🔁', '한 번 더') : ''; };
  function judgeBtns(g) {
    if (!canJudge(g)) return '';
    const v = AGAIN.verdict(g.key), btn = (k, t) => `<button class="pd-act judge ${k} ${v === k ? 'on' : ''}" data-judge="${k}" data-g="${esc(g.key)}" data-gid="${esc(g.gid)}" aria-pressed="${v === k}">${t}</button>`;
    return `<div class="pd-jq">들어 보니, 「왜냐하면」처럼 까닭을 자기 말로 했나요?</div><div class="pd-acts">${btn('ok', '🗣 설명했어요')}${btn('again', '🔁 한 번 더')}</div>`;
  }
  const groupMarks = (g, B) => [groupNew(g, B) ? mark('🆕', '새 것') : mark('✅', '들었음'), verdictMark(g), B.keep[g.key] ? mark('⭐', '간직') : '', findPraise(B, praisePid(B, g)) ? mark('👏', '칭찬') : ''].join('');
  function recGroup(g) {
    const B = readB(), fresh = groupNew(g, B), talk = (g.list.find(r => r.talk) || {}).talk;
    return `<details class="pd-grp ${fresh ? 'new' : ''}" data-key="g-${esc(g.key)}" data-gkey="${esc(g.key)}">
      <summary><span class="ic">${esc(g.icon)}</span><span class="tx"><b>${esc(g.title)}</b><small>${g.date ? `${md(g.date)} ${timeOf(g.at)} · ` : ''}🎙${g.list.length}</small></span><span class="pd-mks" data-gmarks>${groupMarks(g, B)}</span></summary>
      <div class="pd-gbody">
        ${g.list.map(r => `<div class="pd-take"><div class="t"><b>${r.slot}</b>${r.pick ? `<small>${esc(r.pick)}</small>` : ''}</div><div class="pd-player"><button class="pd-act play" data-play="${esc(r.key)}">▶ 듣기</button></div></div>`).join('')}
        ${judgeBtns(g)}
        <div class="pd-acts"><button class="pd-act heard ${fresh ? '' : 'on'}" data-gheard="${esc(g.key)}">${fresh ? '✅ 들었어요' : '✅ 들었음'}</button><button class="pd-act keep ${B.keep[g.key] ? 'on' : ''}" data-keep="${esc(g.key)}">${B.keep[g.key] ? '⭐ 간직함' : '⭐ 간직'}</button>${praiseBtn(praisePid(B, g), g.date, g.title)}</div>
        ${talk ? `<details data-key="talk-${esc(g.key)}"><summary>이렇게 물어봐 주세요</summary><ul class="pd-talk">${talk.map(q => `<li>${q}</li>`).join('')}</ul></details>` : ''}
      </div>
    </details>`;
  }

  /* ----- 수업 기록(처음 생각·지금 생각): 접어서 보여 줌 ----- */
  function lessons() {
    if (ctx.lessons) return ctx.lessons;
    const wrap = document.createElement('div');
    [window.SHLAB, window.FLAB, window.LLAB, window.MFLOW, window.SROOM, window.SWONDER].forEach(x => { try { if (x) x.parentCard(wrap); } catch (e) { } });
    ctx.lessons = $$('.pd-card', wrap).filter(c => !$('.pd-empty', c)).map((el, i) => ({
      el, i, date: (el.textContent.match(/\d{4}-\d{2}-\d{2}/) || [''])[0], title: ($('.pd-title', el) || el).textContent.trim(),
    })).sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : 0));
    return ctx.lessons;
  }
  const lessonSlots = list => list.map(l => `<details class="pd-lesson" data-key="ls${l.i}" data-lesson="${l.i}"><summary>${esc(l.title)}${l.date ? `<em>${md(l.date)}</em>` : ''}</summary><div class="pd-lbody"></div></details>`).join('');
  // 많으면 몇 개만 보이고 접어 둠 (아래로 끝없이 쌓이지 않게)
  const foldLessons = (list, n, key) => lessonSlots(list.slice(0, n)) + (list.length > n ? `<details class="pd-more" data-key="${key}"><summary>수업 기록 ${list.length - n}개 더 보기</summary>${lessonSlots(list.slice(n))}</details>` : '');
  function fillLesson(det) {
    const l = lessons().find(x => x.i === +det.dataset.lesson), box = $('.pd-lbody', det);
    if (l && box && !box.firstChild) box.appendChild(l.el);
  }

  /* ----- 하루 자세히 ----- */
  function dayCard(k) {
    const d = dayData(k), ls = lessons().filter(l => l.date === k), gs = groupsOf(d.recs);
    return `<div class="pd-card pd-daycard">
      <div class="pd-title">${md(k)} (${dow(k)}) 한 것 ${d.stamp ? `<span class="pd-mini">${STAMP}</span>` : ''}</div>
      ${doneList(d)}${saidList(d)}
      ${d.studied ? `<div class="pd-acts">${praiseBtn('day:' + k, k, '이 날 공부')}</div>` : ''}
      ${gs.length ? `<div class="pd-sub">🎙 이 날 녹음 ${gs.length}묶음</div>${gs.slice(0, 3).map(recGroup).join('')}${gs.length > 3 ? `<details class="pd-more" data-key="recs-${k}"><summary>녹음 ${gs.length - 3}묶음 더 보기</summary>${gs.slice(3).map(recGroup).join('')}</details>` : ''}` : ''}
      ${ls.length ? `<div class="pd-sub">📒 수업 기록 ${ls.length}개</div>${foldLessons(ls, 3, 'dls-' + k)}` : ''}
    </div>`;
  }

  function hardCard(subs, P) {
    const { hard, quit } = findHard(subs, P);
    const li = r => `<li style="--c:${r.s.c}"><span class="tag">${r.s.n}</span><div><b>${esc(r.name)}</b><small>${r.why.join(' · ')}${r.last ? ` · ${md(r.last)}` : ''}</small></div></li>`;
    return `<div class="pd-card pd-hard">
      <div class="pd-title">🤔 같이 살펴볼 곳</div>
      ${hard.length ? `<ul>${hard.slice(0, 3).map(li).join('')}</ul>${hard.length > 3 ? `<details data-key="hard"><summary>${hard.length - 3}개 더 보기</summary><ul>${hard.slice(3).map(li).join('')}</ul></details>` : ''}`
        : '<p class="pd-empty">지금은 눈에 띄게 헷갈려 한 곳이 없어요.</p>'}
      ${quit.length ? `<details data-key="quit"><summary>열어 봤지만 끝까지 안 한 활동 ${quit.length}개</summary><div class="pd-chips">${quit.map(r => `<span class="pd-chip" style="--c:${r.s.c}">${esc(r.s.n)} · ${esc(r.name)}</span>`).join('')}</div></details>` : ''}
      <p class="pd-help">🤔 3번 이상이거나 ★1개인 활동이에요. ${md(P.since)}부터 세었어요.</p>
    </div>`;
  }

  /* ----- 다시 만날 방 (again.js) ----- */
  function againInner() {
    const list = window.AGAIN ? AGAIN.list() : [], k = todayKey();
    const when = e => (e.due <= k ? '다음 평일에 나와요' : `${md(e.due)}부터`);
    const why = e => (e.dad ? '아빠가 「한 번 더」' : e.good ? '한 번 잘했어요, 한 번 더 확인' : '3번 이상 다시 생각');
    const li = e => `<li><div><b>${esc(gameName(e.id))}</b><small>${when(e)} · ${why(e)}</small></div><button class="pd-drop" data-drop="${esc(e.id)}">빼기</button></li>`;
    return `<div class="pd-title">🔁 다시 만날 방</div>
      ${list.length ? `<ul class="pd-again">${list.slice(0, 4).map(li).join('')}</ul>${list.length > 4 ? `<details data-key="again"><summary>${list.length - 4}개 더 보기</summary><ul class="pd-again">${list.slice(4).map(li).join('')}</ul></details>` : ''}` : '<p class="pd-empty">지금은 다시 만날 방이 없어요.</p>'}
      <p class="pd-help">평일 「오늘의 학습」에 하루 1개씩 나와요. 두 번 연속 1번 이하로 틀리면 끝나요.</p>`;
  }
  const againCard = () => (window.AGAIN ? `<div class="pd-card pd-againcard">${againInner()}</div>` : '');

  /* ----- 탭: 오늘 ----- */
  function viewToday() {
    const k = todayKey(), d = dayData(k), fresh = newGroups(), tot = d.plan.length, ls = lessons().filter(l => l.date === k);
    return `<div class="pd-card pd-now">
        <div class="pd-title">${md(k)} (${dow(k)})</div>
        <div class="pd-nowrow">${ring(d.done, tot, 'mid')}<div class="pd-sum"><span>${d.stamp ? '🔴 도장 받음' : '⬜ 도장 아직'}</span><span>📋 할 일 <b>${d.done} / ${tot}</b></span><span>🆕 새 녹음 <b data-newn>${fresh.length}</b></span></div></div>
        ${S.set.unlockAll ? '<p class="pd-help">🔓 「모든 게임 바로 열기」가 켜져 있어 놀이섬에서도 새 수업이 열려요. 잠그려면 설정에서 꺼 주세요.</p>' : ''}
      </div>
      <div class="pd-two">
        <div class="pd-card"><div class="pd-title">✏️ 오늘 한 것</div>${doneList(d)}${saidList(d)}
          ${d.studied ? `<div class="pd-acts">${praiseBtn('day:' + k, k, '오늘 공부')}</div>` : ''}
          ${ls.length ? `<div class="pd-sub">📒 오늘 수업 기록 ${ls.length}개</div>${foldLessons(ls, 3, 'tls')}` : ''}</div>
        <div class="pd-col">
          <div class="pd-card"><div class="pd-title">🆕 아직 안 들은 녹음</div>
            ${fresh.length ? fresh.slice(0, 3).map(recGroup).join('') : '<p class="pd-empty">아직 안 들은 녹음이 없어요.</p>'}
            <button class="pd-btn" data-go="rec">녹음함에서 모두 보기</button></div>
          ${againCard()}
          ${hardCard(subjects(), ctx.P)}
        </div>
      </div>`;
  }

  /* ----- 과목별 양 ----- */
  function amountCard(days, title) {
    const sum = {}; days.forEach(d => Object.entries(d.by).forEach(([s, n]) => { sum[s] = (sum[s] || 0) + n; }));
    const max = Math.max(1, ...Object.values(sum));
    const keys = ['math', 'eng', 'sci', 'kor', 'hanja', 'think'].concat(sum.etc ? ['etc'] : []);
    return `<div class="pd-card"><div class="pd-title">${title}</div>${keys.map(s => `<div class="pd-amt" style="--c:${SUBN[s][1]}"><span>${SUBN[s][0]}</span><div class="b"><i style="width:${Math.round(100 * (sum[s] || 0) / max)}%"></i></div><b>${sum[s] || 0}개</b></div>`).join('')}
      <p class="pd-help">하루에 끝까지 한 활동 수를 더한 것이에요.</p></div>`;
  }
  const nav = (kind, title, sub, off, canPrev) => `<div class="pd-h"><button class="pd-nav" data-${kind}="-1" aria-label="이전" ${canPrev ? '' : 'disabled'}>◀</button>
    <div><b>${title}</b><small>${sub}</small></div>
    <button class="pd-nav" data-${kind}="1" aria-label="다음" ${off >= 0 ? 'disabled' : ''}>▶</button></div>`;
  // 고른 날이 화면 밖이면: 오늘 → 기록이 있는 마지막 날 → 첫날
  function pickDay(sel, keys, days) {
    if (keys.includes(sel)) return sel;
    if (keys.includes(todayKey())) return todayKey();
    const s = days.filter(d => d.studied || d.recs.length);
    return s.length ? s[s.length - 1].k : keys[0];
  }

  /* ----- 탭: 주 ----- */
  // 그날 그 과목을 기호 하나로
  function cellMark(d, s) {
    if (d.k > todayKey()) return '';
    const subj = id => subjectOf(id) || (id === 'think' ? 'think' : 'etc');
    const pd = ctx.P.days[d.k] || {};
    const plan = d.plan.filter(x => subj(x.gid) === s), extra = d.extra.filter(x => subj(x.id) === s);
    if (plan.length) {
      if (plan.every(x => x.done)) return plan.every(x => x.rev || isReplay(x.gid, d.k)) ? mark('🔁', '다시 함') : mark('✅', '했음');
      return plan.some(x => x.done || pd[x.gid]) || extra.length ? mark('▶', '하는 중') : mark('⬜', '아직');
    }
    if (!extra.length) return '<span class="none">·</span>';
    if (!extra.some(x => x.n)) return mark('▶', '하는 중');
    return extra.filter(x => x.n).every(x => isReplay(x.id, d.k)) ? mark('🔁', '다시 함') : mark('✅', '했음');
  }
  function viewWeek() {
    const list = weekKeys(wOff), keys = list.map(x => x.k), days = keys.map(dayData), today = todayKey();
    wSel = pickDay(wSel, keys, days);
    const title = wOff === 0 ? '이번 주' : wOff === -1 ? '지난주' : `${-wOff}주 전`;
    const rows = ['math', 'eng', 'sci', 'kor', 'hanja', 'think'].concat(days.some(d => d.by.etc) ? ['etc'] : []);
    return `<div class="pd-card pd-week">
        ${nav('week', title, `${md(keys[0])} ~ ${md(keys[6])}`, wOff, keys[0] > ctx.first)}
        <div class="pd-table">
          <div class="pd-tr head"><span></span>${list.map((x, i) => { const d = days[i], n = groupsOf(d.recs).length; return `<button class="pd-day ${x.k === today ? 'now' : ''} ${x.k === wSel ? 'sel' : ''}" data-day="${x.k}" ${x.k > today ? 'disabled' : ''}>
            <span class="w">${x.w}</span><span class="dn">${x.d}</span>
            <i class="${d.stamp ? 'stamp' : ''}">${d.stamp ? STAMP : ''}</i>
            <span class="c">${n ? `🎙${n}` : ''}</span></button>`; }).join('')}</div>
          ${rows.map(s => `<div class="pd-tr" data-row="${s}"><span class="lb" style="--c:${SUBN[s][1]}">${SUBN[s][0]}</span>${days.map(d => `<span class="td ${d.k === wSel ? 'sel' : ''}">${cellMark(d, s)}</span>`).join('')}</div>`).join('')}
        </div>
        <div class="pd-sum"><span>공부한 날 <b>${days.filter(d => d.studied).length}일</b></span><span>🔴 도장 <b>${days.filter(d => d.stamp).length}</b></span><span>🎙 녹음 <b>${days.reduce((a, d) => a + groupsOf(d.recs).length, 0)}</b></span></div>
        <p class="pd-help">날짜를 누르면 그날 한 것이 아래에 나와요.</p>
      </div>
      ${dayCard(wSel)}`;
  }

  /* ----- 탭: 월 ----- */
  function viewMonth() {
    const M = monthKeys(mOff), days = M.keys.map(dayData), today = todayKey();
    mSel = pickDay(mSel, M.keys, days);
    return `<div class="pd-card pd-month">
        ${nav('month', `${M.y}년 ${M.m}월`, mOff === 0 ? '이번 달' : '지난 달 기록', mOff, M.keys[0] > ctx.first)}
        <div class="pd-cal">${WEEK.map(w => `<span class="w">${w}</span>`).join('')}${'<span></span>'.repeat(M.pad)}${days.map(d => `<button class="pd-cell ${d.k === today ? 'now' : ''} ${d.k === mSel ? 'sel' : ''}" data-day="${d.k}" ${d.k > today ? 'disabled' : ''} aria-label="${md(d.k)}">
          <span class="dn">${+d.k.slice(8)}</span><i class="${d.stamp ? 'stamp' : d.studied ? 'some' : ''}">${d.stamp ? STAMP : d.studied ? '✅' : ''}</i><span class="c">${d.recs.length ? '🎙' : ''}</span></button>`).join('')}</div>
        <div class="pd-sum"><span>공부한 날 <b>${days.filter(d => d.studied).length}일</b></span><span>🔴 도장 <b>${days.filter(d => d.stamp).length}</b></span><span>🎙 녹음 <b>${days.reduce((a, d) => a + groupsOf(d.recs).length, 0)}</b></span></div>
        <p class="pd-help">날짜를 누르면 그날 한 것이 나와요.</p>
      </div>
      <div class="pd-two">${dayCard(mSel)}${amountCard(days, '📊 이 달에 한 양')}</div>`;
  }

  /* ----- 탭: 녹음함 ----- */
  function viewRec() {
    const B = readB(), all = groupsOf(ctx.recs), fresh = all.filter(g => groupNew(g, B)), kept = all.filter(g => B.keep[g.key]);
    const M = monthKeys(recOff), ym = M.keys[0].slice(0, 7);
    const list = recFilter === 'new' ? fresh : recFilter === 'keep' ? kept : all.filter(g => !g.date || g.date.startsWith(ym));
    const shown = list.slice(0, recMore);
    let last = null;
    const items = shown.map(g => {
      const head = g.date !== last ? `<div class="pd-sub">${g.date ? `${md(g.date)} (${dow(g.date)})` : '날짜를 모르는 녹음'}</div>` : '';
      last = g.date; return head + recGroup(g);
    }).join('');
    const empty = { new: '아직 안 들은 녹음이 없어요.', keep: '⭐ 간직한 녹음이 없어요.', all: '이 달에는 녹음이 없어요.' }[recFilter];
    const seg = (k, t) => `<button class="${recFilter === k ? 'on' : ''}" data-filter="${k}">${t}</button>`;
    return `<div class="pd-seg">${seg('new', `🆕 새 것 <b data-newn>${fresh.length}</b>`)}${seg('all', '📅 달별')}${seg('keep', `⭐ 간직 <b data-keepn>${kept.length}</b>`)}</div>
      <div class="pd-card pd-recbox">
        ${recFilter === 'all' ? nav('recm', `${M.y}년 ${M.m}월`, `녹음 ${list.length}묶음`, recOff, M.keys[0] > ctx.first) : ''}
        ${items || `<p class="pd-empty">${empty}</p>`}
        ${list.length > shown.length ? `<button class="pd-btn" data-more>${list.length - shown.length}묶음 더 보기</button>` : ''}
        ${recFilter === 'new' && fresh.length > 1 ? '<button class="pd-btn quiet" data-allheard>모두 ✅ 들었어요로 표시</button>' : ''}
        ${all.length ? '<button class="pd-btn quiet" data-clean>🧹 오래된 녹음 정리</button>' : ''}
        <p class="pd-help">수업 한 번의 녹음이 한 줄이에요. 누르면 펼쳐져요. 👏 칭찬 도장은 ${esc(S.name)}의 「오늘의 학습」 첫 화면에 떠요. 녹음은 이 기기의 이 브라우저에만 있어요.</p>
      </div>`;
  }

  /* ----- 오래된 녹음 정리: 아빠가 확인한 것만 지움 ----- */
  function openClean() {
    const B = readB(), all = groupsOf(ctx.recs);
    const pick = days => all.filter(g => !B.keep[g.key] && !groupNew(g, B) && g.at && g.at < Date.now() - days * 864e5);
    const count = gs => gs.reduce((a, g) => a + g.list.length, 0);
    modal(`<h3>🧹 오래된 녹음 정리</h3>
      <p class="pd-mtxt">✅ 들었고 ⭐ 간직하지 않은 녹음만 지워요. 글로 된 기록은 남아요. 지우면 되돌릴 수 없으니, 남기고 싶으면 먼저 「💾 저장」을 해 두세요.</p>
      ${[30, 90].map(n => { const c = count(pick(n)); return `<div class="row"><button class="bigbtn alt" data-old="${n}" style="font-size:18px" ${c ? '' : 'disabled'}>${n}일 지난 녹음 ${c}개</button></div>`; }).join('')}
      <div class="row"><button class="bigbtn" data-close style="font-size:19px">그만두기</button></div>`, p => {
      $$('[data-old]', p).forEach(b => b.onclick = () => confirmClean(pick(+b.dataset.old)));
    });
  }
  function confirmClean(gs) {
    const list = gs.flatMap(g => g.list);
    modal(`<h3>녹음 ${list.length}개를 지울까요?</h3>
      <p class="pd-mtxt">${gs.slice(0, 3).map(g => `${g.date ? md(g.date) + ' ' : ''}${esc(g.title)}`).join('<br>')}${gs.length > 3 ? `<br>그 밖에 ${gs.length - 3}묶음` : ''}</p>
      <p class="pd-mtxt"><b>지우면 되돌릴 수 없어요.</b></p>
      <div class="row"><button class="bigbtn pink" id="clYes" style="font-size:20px">네, 지울게요</button><button class="bigbtn alt" data-close style="font-size:20px">아니요</button></div>`, p => {
      $('#clYes', p).onclick = async () => {
        const b = $('#clYes', p); b.disabled = true; b.textContent = '지우는 중…';
        const gone = await deleteRecs(list);
        ctx.recs = ctx.recs.filter(r => !gone.has(r.key));
        closeModal(); render();
        toast(gone.size === list.length ? `녹음 ${gone.size}개를 지웠어요` : `${gone.size}개를 지웠고 ${list.length - gone.size}개는 남았어요`, 3000);
      };
    });
  }

  /* ----- 탭: 전체 진도 ----- */
  function bar(label, n, tot) {
    return `<div class="pd-bar"><div class="t"><span>${label}</span><b>${n} / ${tot}</b></div><div class="b"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></div></div>`;
  }
  function subjectCard(s, T, P) {
    const wk = weekKeys(0).filter(x => dayInfo(x.k, T, P).subs.has(s.k)).length;
    let last = '';
    [...Object.keys(T.days), ...Object.keys(P.days)].forEach(k => { if (k > last && dayInfo(k, T, P).subs.has(s.k)) last = k; });
    let body = '', detail = '';
    if (s.k === 'think') {
      const recs = T.think || [], n = new Set(recs.map(r => r.topic)).size;
      body = bar('나눈 주제', n, Math.max(12, n));
      detail = recs.length ? `<ul class="pd-list">${recs.slice(-10).reverse().map(r => { const tp = window.tdTopic && window.tdTopic(r.topic); return `<li><span>${esc(tp ? tp.title : '생각 나누기')}</span><em>${r.date ? md(r.date) : ''}${r.changed ? ' · 생각이 바뀜' : ''}</em></li>`; }).join('')}</ul>` : '<p class="pd-empty">아직 나눈 생각이 없어요.</p>';
    } else {
      const groups = s.groups.filter(g => g.items.length);
      body = groups.filter((g, i) => i === 0 || s.k === 'eng' || g.items.some(x => best(x.id)))
        .map(g => bar(g.label, g.items.filter(x => best(x.id)).length, g.items.length)).join('');
      // 한자는 급수가 층: 「오늘의 학습」에서 배운 글자 수
      if (s.k === 'hanja' && window.tdHanjaFloors) body = window.tdHanjaFloors().map(f => bar(f.label, f.n, f.tot)).join('') + body;
      detail = groups.map(g => `<div class="pd-gt">${g.t}</div><ul class="pd-list">${g.items.map(x => {
        const b = best(x.id);
        const lock = !b && window.tdIsLesson && window.tdIsLesson(x.id) && !window.lessonOpen(x.id);
        const room = window.AGAIN && AGAIN.isRoom(x.id), said = room && AGAIN.status(x.id) === 'ok', e = room && AGAIN.entry(x.id);
        const state = said ? mark('🗣', '설명함') : b && room ? mark('✅', '해 봄') : '';
        const next = e ? `<span class="pd-wr">🔁 ${+e.due.slice(5, 7)}/${+e.due.slice(8, 10)}</span>` : '';
        return `<li class="${b || said ? '' : 'no'}"><span>${esc(x.name)}</span><em class="${b ? 'st' : ''}">${state}${b ? starStr(b) : said ? '' : S.plays[x.id] ? mark('▶', '하는 중') : lock ? mark('🔒', '잠김') : mark('⬜', '아직')}${next}</em></li>`;
      }).join('')}</ul>`).join('');
    }
    return `<div class="pd-card pd-subj" style="--c:${s.c}">
      <div class="pd-sh"><span class="ic">${s.ic}</span><b>${s.n}</b><small>이번 주 ${wk}일</small></div>
      ${body}
      <div class="pd-last">${last ? `마지막으로 한 날 ${md(last)}` : (s.groups.some(g => g.items.some(x => best(x.id))) ? '언제 했는지는 ' + md(P.since) + ' 기록부터 보여요' : '아직 끝낸 기록이 없어요')}</div>
      <details data-key="${s.k}"><summary>자세히 보기</summary>${detail}</details>
    </div>`;
  }
  function progressCard() {
    if (!window.tdProgress) return '';
    return `<div class="pd-card pd-plan"><div class="pd-title">📅 「오늘의 학습」 진도</div>
      <div class="pd-rings">${window.tdProgress().map(r => `<div class="pd-rw" style="--c:${r.c}">${ring(r.done, r.tot)}<b>${r.n}</b><small>▶ ${esc(r.next)}</small></div>`).join('')}</div></div>`;
  }
  function viewAll() {
    const subs = subjects(), ls = lessons(), stamps = Object.values(ctx.T.days).filter(x => x.stamp).length;
    return `<div class="pd-two">${progressCard()}
        <div class="pd-card"><div class="pd-title">📒 해 본 수업 기록 ${ls.length}개</div>
          ${ls.length ? foldLessons(ls, 6, 'morels') : '<p class="pd-empty">아직 해 본 수업이 없어요.</p>'}
          <p class="pd-help">방마다 가장 최근 한 번을 보여 줘요. 모은 도장은 모두 ${stamps}개예요.</p></div></div>
      <div class="pd-sec">교과별 진도</div>
      <div class="pd-grid">${subs.map(s => subjectCard(s, ctx.T, ctx.P)).join('')}</div>`;
  }

  const VIEWS = { today: viewToday, week: viewWeek, month: viewMonth, rec: viewRec, all: viewAll };
  function render(toTop) {
    const open = $$('details[data-key]', scr).filter(d => d.open).map(d => d.dataset.key);
    const main = $('.pd-main', scr), y = main && !toTop ? main.scrollTop : 0, n = newGroups().length;
    $$('audio', scr).forEach(a => a.pause());
    scr.innerHTML = `
      <div class="pd-top"><button class="pd-back" id="pdBack">← 아빠 모드</button><div class="pd-ttl">📊 ${esc(S.name)} 진도판</div><button class="pd-back" id="pdSave">💾 저장·불러오기</button></div>
      <nav class="pd-tabs">${TABS.map(([k, t]) => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${t}${k === 'rec' ? `<i class="pd-badge" ${n ? '' : 'hidden'}>${n}</i>` : ''}</button>`).join('')}</nav>
      <div class="pd-main"><div class="pd-wrap">${legend()}${VIEWS[tab]()}
        <p class="pd-foot">이 기기의 이 브라우저에서 한 기록만 보여요. ${ga(esc(S.name))} 태블릿으로 공부하면 태블릿에서 열어 주세요.</p>
      </div></div>`;
    open.forEach(k => { const d = $(`details[data-key="${k}"]`, scr); if (d) { d.open = true; if (d.dataset.lesson != null) fillLesson(d); } });
    $('.pd-main', scr).scrollTop = y;
  }

  // 「들었어요」·칭찬을 누르면 재생 중인 녹음이 끊기지 않게 그 자리만 바꿈
  function refreshMarks() {
    const B = readB(), all = groupsOf(ctx.recs), n = all.filter(g => groupNew(g, B)).length;
    $$('.pd-grp', scr).forEach(el => {
      const g = all.find(x => x.key === el.dataset.gkey); if (!g) return;
      const fresh = groupNew(g, B), heard = $('[data-gheard]', el), keep = $('[data-keep]', el), pr = $('[data-praise]', el);
      el.classList.toggle('new', fresh);
      $('[data-gmarks]', el).innerHTML = groupMarks(g, B);
      heard.classList.toggle('on', !fresh); heard.textContent = fresh ? '✅ 들었어요' : '✅ 들었음';
      keep.classList.toggle('on', !!B.keep[g.key]); keep.textContent = B.keep[g.key] ? '⭐ 간직함' : '⭐ 간직';
      pr.dataset.praise = praisePid(B, g);
      $$('[data-judge]', el).forEach(x => { const on = window.AGAIN && AGAIN.verdict(g.key) === x.dataset.judge; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    });
    $$('[data-praise]', scr).forEach(el => { const p = findPraise(B, el.dataset.praise); el.classList.toggle('on', !!p); el.disabled = !!(p && p.seen); el.innerHTML = praiseLabel(p); });
    $$('[data-newn]', scr).forEach(el => { el.textContent = n; });
    $$('[data-keepn]', scr).forEach(el => { el.textContent = all.filter(g => B.keep[g.key]).length; });
    const bg = $('.pd-badge', scr); if (bg) { bg.textContent = n; bg.hidden = !n; }
    const ac = $('.pd-againcard', scr); if (ac) ac.innerHTML = againInner();
  }
  function markHeard(keys, on) { const B = readB(); keys.forEach(k => { if (on) B.heard[k] = Date.now(); else delete B.heard[k]; }); writeB(B); }
  const groupRecKeys = k => { const g = groupByKey(k); return g ? g.list.map(r => r.key) : []; };

  scr.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !scr.contains(b) || b.closest('.pd-lbody') || b.disabled) return;
    const d = b.dataset;
    if (b.id === 'pdBack') { SFX.tap(); goBack(); }
    else if (b.id === 'pdSave') { SFX.pop(); openBackup(); }
    else if (d.tab || d.go) { SFX.tap(); tab = d.tab || d.go; recMore = 20; render(true); }
    else if (d.week) { SFX.tap(); wOff = Math.min(0, wOff + +d.week); render(); }
    else if (d.month) { SFX.tap(); mOff = Math.min(0, mOff + +d.month); render(); }
    else if (d.recm) { SFX.tap(); recOff = Math.min(0, recOff + +d.recm); recMore = 20; render(); }
    else if (d.day) { SFX.tap(); if (tab === 'week') wSel = d.day; else mSel = d.day; render(); const c = $('.pd-daycard', scr); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    else if (d.filter) { SFX.tap(); recFilter = d.filter; recOff = 0; recMore = 20; render(true); }
    else if (b.hasAttribute('data-more')) { SFX.tap(); recMore += 20; render(); }
    else if (b.hasAttribute('data-allheard')) { SFX.ok(); markHeard(newGroups().flatMap(g => g.list.map(r => r.key)), true); render(); }
    else if (b.hasAttribute('data-clean')) { SFX.pop(); openClean(); }
    else if (d.gheard) { SFX.pop(); const g = groupByKey(d.gheard); if (g) markHeard(groupRecKeys(d.gheard), groupNew(g, readB())); refreshMarks(); }
    else if (d.judge) {
      SFX.pop(); const v = AGAIN.judge(d.g, d.gid, d.judge);
      if (v) { markHeard(groupRecKeys(d.g), true); toast(v === 'again' ? '🔁 2일 뒤부터 「오늘의 학습」에 다시 나와요' : '🗣 설명함으로 표시했어요', 2400); }
      refreshMarks();
    }
    else if (d.drop) { SFX.tap(); AGAIN.drop(d.drop); refreshMarks(); }
    else if (d.keep) { SFX.pop(); const B = readB(); if (B.keep[d.keep]) delete B.keep[d.keep]; else B.keep[d.keep] = Date.now(); writeB(B); refreshMarks(); }
    else if (d.praise) {
      const p = togglePraise(d.praise, d.date, d.title), grp = b.closest('.pd-grp');
      if (p) { SFX.ok(); toast(`${S.name}에게 칭찬 도장을 보냈어요`, 2200); if (grp) markHeard(groupRecKeys(grp.dataset.gkey), true); } else SFX.tap();
      refreshMarks();
    }
    else if (d.play) play(b, d.play);
  });
  scr.addEventListener('toggle', e => { const t = e.target; if (t.dataset && t.dataset.lesson != null && t.open) fillLesson(t); }, true);

  function play(btn, key) {
    const r = ctx.recs.find(x => x.key === key); if (!r) return;
    btn.disabled = true;
    dbGet(r.db, r.id).then(blob => {
      if (!blob) { btn.textContent = '녹음 파일이 없어요'; return; }
      const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(blob);
      btn.replaceWith(a);
      const p = a.play(); if (p && p.catch) p.catch(() => { });
    });
  }

  /* =========================================================
     기록 파일 저장·불러오기
     ========================================================= */
  const OURS = k => /^(papa-play-[a-z0-9-]+|dexSeen)$/.test(k) && !/^papa-play-(snap|undo)-/.test(k);
  const toB64 = blob => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(String(f.result).split(',')[1] || ''); f.onerror = () => rej(f.error); f.readAsDataURL(blob); });
  const fromB64 = (b64, type) => { const bin = atob(b64), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return new Blob([a], { type }); };

  async function makeBackup(withRecs) {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (OURS(k)) data[k] = localStorage.getItem(k); }
    const parts = [`{"app":"papa-play","v":1,"at":${Date.now()},"data":${JSON.stringify(data)},"recs":[`];
    let n = 0, fail = 0;
    if (withRecs) for (const db of Object.keys(DBN)) for (const id of await dbKeys(db)) {
      const blob = await dbGet(db, id);
      try { if (!blob) throw 0; const rec = JSON.stringify({ db, id, type: blob.type, b64: await toB64(blob) }); parts.push((n ? ',' : '') + rec); n++; } catch (e) { fail++; }
    }
    parts.push(']}');
    return { blob: new Blob(parts, { type: 'application/json' }), n, fail };
  }
  async function saveBackup(withRecs) {
    const { blob, n, fail } = await makeBackup(withRecs);
    const a = document.createElement('a'), name = `놀이섬-기록-${todayKey()}${withRecs ? '' : '-녹음없음'}.json`;
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return { name, n, fail };
  }
  window.pdSaveBackup = withRecs => saveBackup(withRecs).then(r => r.name);
  window.pdRecs = () => loadRecs();
  async function deleteRecs(list) {
    const gone = new Set();
    for (const r of list) { try { await dbRun(r.db, 'readwrite', st => st.delete(r.id)); gone.add(r.key); } catch (e) { } }
    const B = readB(); gone.forEach(k => { delete B.at[k]; delete B.heard[k]; }); writeB(B);
    return gone;
  }
  window.pdDeleteRecs = deleteRecs;
  function parseBackup(text) {
    const j = JSON.parse(text);
    if (!j || j.app !== 'papa-play' || !j.data || typeof j.data !== 'object') throw new Error('not ours');
    const data = Object.entries(j.data).filter(([k, v]) => OURS(k) && typeof v === 'string');
    data.forEach(([k, v]) => { if (/-v\d$/.test(k)) { const o = JSON.parse(v); if (!o || typeof o !== 'object') throw new Error('broken'); } });
    if (!data.length) throw new Error('empty');
    const recs = (Array.isArray(j.recs) ? j.recs : []).filter(r => r && Object.prototype.hasOwnProperty.call(DBN, r.db) && typeof r.id === 'string' && typeof r.b64 === 'string');
    return { at: j.at, data, recs };
  }
  async function restore(bk) {
    importing = true;
    try {
      // 녹음을 먼저 넣고(더하기만 함), 모두 성공한 다음에 기록을 바꿈
      for (const r of bk.recs) { const blob = fromB64(r.b64, String(r.type || 'audio/webm')); await dbRun(r.db, 'readwrite', st => st.put(blob, r.id)); }
      const old = bk.data.map(([k]) => [k, localStorage.getItem(k)]);
      try { bk.data.forEach(([k, v]) => localStorage.setItem(k, v)); }
      catch (e) { old.forEach(([k, v]) => { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); }); throw e; }
    } finally { importing = false; }
  }
  const stampCount = str => { try { return Object.values(JSON.parse(str).days || {}).filter(x => x.stamp).length; } catch (e) { return 0; } };

  function openBackup() {
    modal(`<h3>💾 기록 저장·불러오기</h3>
      <p class="pd-mtxt">기록은 이 기기의 이 브라우저에만 있어요. 파일로 저장해 두면 지워져도 되살리거나 다른 기기로 옮길 수 있어요.</p>
      <div class="row"><button class="bigbtn blue" id="bkAll" style="font-size:20px">💾 기록 + 녹음 저장</button></div>
      <div class="row"><button class="bigbtn alt" id="bkData" style="font-size:18px">기록만 저장 (작은 파일)</button></div>
      <p class="pd-mtxt" id="bkMsg" aria-live="polite"></p>
      <div class="row"><button class="bigbtn alt" id="bkLoad" style="font-size:18px">📂 파일에서 불러오기</button></div>
      <input type="file" id="bkFile" accept=".json,application/json" hidden>
      <p class="pd-mtxt">파일에는 아이 목소리가 들어 있을 수 있으니 다른 사람에게 보내지 마세요.</p>`, p => {
      const msg = t => { $('#bkMsg', p).textContent = t; };
      const save_ = async withRecs => {
        msg('파일을 만드는 중이에요…');
        try {
          const { name, n, fail } = await saveBackup(withRecs);
          msg(`「${name}」 내려받기를 시작했어요${withRecs ? ` (녹음 ${n}개${fail ? `, 읽지 못한 녹음 ${fail}개` : ''})` : ''}. 휴대폰의 「다운로드」 폴더를 확인해 주세요.`);
        } catch (e) { msg('파일을 만들지 못했어요. 「기록만 저장」을 눌러 보세요.'); }
      };
      $('#bkAll', p).onclick = () => save_(true);
      $('#bkData', p).onclick = () => save_(false);
      $('#bkLoad', p).onclick = () => $('#bkFile', p).click();
      $('#bkFile', p).onchange = e => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        msg('파일을 읽는 중이에요…');
        const rd = new FileReader();
        rd.onload = () => { let bk; try { bk = parseBackup(String(rd.result)); } catch (er) { msg('놀이섬에서 저장한 기록 파일이 아니에요.'); return; } confirmRestore(bk); };
        rd.onerror = () => msg('파일을 읽지 못했어요.');
        rd.readAsText(f);
      };
    });
  }
  function confirmRestore(bk) {
    const inFile = (bk.data.find(([k]) => k === TK) || [])[1];
    modal(`<h3>이 파일로 바꿀까요?</h3>
      <p class="pd-mtxt">저장한 날 <b>${bk.at ? md(keyOf(new Date(bk.at))) : '모름'}</b> · 도장 ${stampCount(inFile)}개 · 녹음 ${bk.recs.length}개</p>
      <p class="pd-mtxt">지금 이 기기의 별·도장·진도 기록(도장 ${stampCount(localStorage.getItem(TK))}개)은 <b>파일 내용으로 바뀌고 되돌릴 수 없어요.</b> 녹음은 더해지기만 해요.</p>
      <div class="row"><button class="bigbtn pink" id="bkYes" style="font-size:20px">네, 바꿀게요</button><button class="bigbtn alt" data-close style="font-size:20px">아니요</button></div>`, p => {
      $('#bkYes', p).onclick = async () => {
        const b = $('#bkYes', p); b.disabled = true; b.textContent = '바꾸는 중…';
        try { await restore(bk); try { history.replaceState(null, ''); } catch (e) { } location.reload(); }
        catch (e) { closeModal(); toast('불러오지 못했어요. 기록은 그대로예요.', 3500); }
      };
    });
  }

  /* ---------- 열기·닫기 ---------- */
  function goBack() {
    if (history.state && history.state.pd) { history.back(); setTimeout(closeBoard, 350); } else closeBoard();
  }
  // 아빠 모드에서 왔으므로 문제를 다시 풀지 않고 아빠 모드로
  function closeBoard() {
    if (!scr.classList.contains('on')) return;
    $$('audio', scr).forEach(a => a.pause());
    closeModal(); show(back); openDad();
  }
  addEventListener('popstate', closeBoard); // 휴대폰의 「뒤로」 버튼도 아빠 모드로
  try { if (history.state && history.state.pd) history.replaceState(null, ''); } catch (e) { } // 새로고침 뒤에 남은 표시 지움

  function openParentBoard() {
    const cur = $$('.screen.on')[0];
    if (cur && cur.id !== 'pdash') back = cur.id;
    tab = 'today'; wOff = mOff = recOff = 0; wSel = mSel = ''; recFilter = 'new'; recMore = 20;
    ctx.recs = []; ctx.lessons = null; refreshData();
    scr.innerHTML = '<div class="pd-main"><p class="pd-foot">불러오는 중…</p></div>';
    closeModal(); show('pdash');
    try { if (!(history.state && history.state.pd)) history.pushState({ pd: 1 }, ''); } catch (e) { }
    loadRecs().catch(() => []).then(r => { ctx.recs = r; refreshData(); if (scr.classList.contains('on')) render(true); });
  }

  /* ---------- 아이 화면: 아빠가 보낸 칭찬 도장 ---------- */
  function showPraise() {
    if (!$('#today') || !$('#today').classList.contains('on') || $('#ov').classList.contains('on')) return;
    const B = readB(), list = B.praise.filter(p => !p.seen); if (!list.length) return;
    list.forEach(p => { p.seen = true; }); writeB(B);
    SFX.fanfare(); confetti();
    modal(`<h3>👏 아빠가 칭찬 도장을 보냈어요!</h3><div class="pd-praisebig">${STAMP}</div>
      <ul class="pd-praiselist">${list.slice(-5).reverse().map(p => `<li>${p.date ? md(p.date) + ' · ' : ''}${esc(p.title === '오늘 공부' || p.title === '이 날 공부' ? '공부를 열심히 했어요' : `「${p.title}」 이야기`)}</li>`).join('')}</ul>
      <div class="row"><button class="bigbtn" data-close>고마워요! 😊</button></div>`);
    say(`${S.name}, 아빠가 칭찬 도장을 보냈어요!`);
  }
  window.pdOnToday = () => setTimeout(showPraise, 900);
  window.pdOnToday();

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
    const b = h('<div class="row" style="margin:0 0 10px"><button class="bigbtn blue" id="pdOpen" style="font-size:22px">📊 아빠 진도판<span id="pdNew"></span></button></div>');
    const title = $('#ovp h3');
    if (title) title.insertAdjacentElement('afterend', b); else box.parentNode.insertBefore(b, box);
    $('#ovp').scrollTop = 0;
    $('#pdOpen').onclick = () => { SFX.pop(); openParentBoard(); };
    loadRecs().then(r => { ctx.T = readT(); const B = readB(), n = groupsOf(r).filter(g => groupNew(g, B)).length, el = $('#pdNew'); if (el && n) el.textContent = ` · 🆕 새 녹음 ${n}`; }).catch(() => { });
  };
})();
