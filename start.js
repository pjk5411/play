/* =========================================================
   아빠 모드 — 시작 위치 바꾸기 (아이 화면에는 없음)
   · 과목별로 고른 곳부터 / 어제까지로 / 어제부터 다시 / 처음부터
   · 지우기 전에 무엇이 지워지는지 보여 주고 확인, 녹음·받은 쿠폰은 따로 고름
   · 하루 첫 놀이 전 상태를 저장해 둠(papa-play-snap-v1, 사흘치)
   · 바꾸기 직전 상태도 저장해 두어 한 번 취소할 수 있음(papa-play-undo-v1, 지운 녹음은 못 살림)
   ========================================================= */
(function () {
  'use strict';
  const SNAP = 'papa-play-snap-v1', UNDO = 'papa-play-undo-v1', MSG = 'papa-play-start-msg';
  const K_S = 'papa-play-island-v1', K_T = 'papa-play-today-v1', K_P = 'papa-play-parent-v1', K_B = 'papa-play-recbox-v1';
  const ROOMS = ['papa-play-float-v1', 'papa-play-shadow-v1', 'papa-play-length-v1'], K_M = 'papa-play-mflow-v1', K_R = 'papa-play-sroom-v1';
  const K_A = 'papa-play-again-v1';
  const KEYS = [K_S, K_T, K_P, K_B, K_A, ...ROOMS, K_M, K_R, 'dexSeen', 'papa-play-stage-pos'];
  const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const md = k => `${+k.slice(5, 7)}월 ${+k.slice(8, 10)}일`;
  const dayKey = (off = 0) => { const d = new Date(); return keyOf(new Date(d.getFullYear(), d.getMonth(), d.getDate() + off)); };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const parse = (str, d) => { try { const o = str && JSON.parse(str); return o && typeof o === 'object' ? o : d; } catch (e) { return d; } };
  const read = (k, d) => parse(localStorage.getItem(k), d);
  const grab = () => Object.fromEntries(KEYS.map(k => [k, localStorage.getItem(k)]));
  const put = (k, v) => { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); };

  /* ---------- 그날 기록 보기 ---------- */
  function lessonRecs(data, from) {
    let n = 0;
    const late = r => r && r.date && r.date >= from;
    ROOMS.concat(K_R, K_M).forEach(k => {
      const d = parse(data[k], null); if (!d) return;
      const list = k === K_M ? Object.values(d.rooms || {}).flatMap(r => [r.cur, r.last]) : k === K_R ? Object.values(d).flatMap(r => [r.cur].concat(r.done || [])) : [d.cur].concat(d.done || []);
      n += list.filter(late).length;
    });
    return n;
  }
  function activeOn(data, k) {
    const T = parse(data[K_T], {}), P = parse(data[K_P], {}), S0 = parse(data[K_S], {});
    const day = (T.days || {})[k];
    return !!((day && Object.keys(day.done || {}).length) || Object.keys((P.days || {})[k] || {}).length || (S0.daily || {})[k]
      || Object.values(T.clear || {}).some(t => keyOf(new Date(t)) === k) || lessonRecs(data, k));
  }

  /* ---------- 하루 첫 놀이 전 상태 저장 ---------- */
  const readSnaps = () => read(SNAP, {});
  function writeSnaps(s) {
    const keys = Object.keys(s).sort().slice(-3);
    while (keys.length) {
      try { localStorage.setItem(SNAP, JSON.stringify(Object.fromEntries(keys.map(k => [k, s[k]])))); return; } catch (e) { keys.shift(); }
    }
    try { localStorage.removeItem(SNAP); } catch (e) { }
  }
  function takeSnap() {
    try {
      const k = dayKey(), s = readSnaps(); if (s[k]) return;
      const data = grab();
      s[k] = { at: Date.now(), clean: !activeOn(data, k), data };
      writeSnaps(s);
    } catch (e) { }
  }
  takeSnap();
  const _start = startGame;
  startGame = function () { takeSnap(); return _start.apply(this, arguments); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) takeSnap(); });

  /* ---------- 그날부터의 기록 빼기 (저장해 둔 상태가 없을 때) ---------- */
  function strip(from) {
    const now = grab(), out = Object.assign({}, now);
    const S0 = parse(now[K_S], {}), T = parse(now[K_T], { days: {} }), P = parse(now[K_P], { days: {}, games: {} });
    const late = t => keyOf(new Date(t)) >= from;
    // 그날 전에도 한 흔적이 있는 활동은 별을 남김
    const before = new Set();
    Object.entries(P.days || {}).forEach(([k, v]) => { if (k < from) Object.entries(v).forEach(([id, x]) => { if (x.d) before.add(id); }); });
    Object.entries(T.days || {}).forEach(([k, v]) => { if (k < from) (v.plan || []).forEach(p => { if ((v.done || {})[p.slot]) before.add(p.gid); }); });
    Object.entries(T.clear || {}).forEach(([id, t]) => { if (!late(t)) before.add(id); });
    const gone = new Set();
    Object.entries(T.clear || {}).forEach(([id, t]) => { if (late(t)) { delete T.clear[id]; if (!before.has(id)) gone.add(id); } });
    Object.entries(P.days || {}).forEach(([k, v]) => { if (k >= from) Object.entries(v).forEach(([id, x]) => { if (x.d && !before.has(id)) gone.add(id); }); });
    gone.forEach(id => { if (S0.best) delete S0.best[id]; if (S0.plays) delete S0.plays[id]; });
    if (T.last) Object.entries(T.last).forEach(([id, t]) => { if (late(t)) delete T.last[id]; });
    Object.keys(T.days || {}).forEach(k => {
      if (k < from) return;
      const v = T.days[k];
      (v.plan || []).forEach(p => { if (p.gid === 'hjday' && (v.done || {})[p.slot] && typeof p.from === 'number') T.hjNext = Math.min(T.hjNext || 0, p.from); });
      delete T.days[k];
    });
    T.think = (T.think || []).filter(x => !(x.date >= from));
    Object.keys(P.days || {}).forEach(k => { if (k >= from) delete P.days[k]; });
    Object.entries(P.games || {}).forEach(([id, g]) => { if (g.last >= from) delete P.games[id]; });
    Object.keys(S0.daily || {}).forEach(k => { if (k >= from) delete S0.daily[k]; });
    const old = r => (r && r.date && r.date >= from ? null : r);
    ROOMS.forEach(k => { const d = parse(now[k], null); if (!d) return; d.cur = old(d.cur); d.done = (d.done || []).filter(old); out[k] = JSON.stringify(d); });
    { const d = parse(now[K_R], null); if (d) { Object.values(d).forEach(r => { r.cur = old(r.cur); r.done = (r.done || []).filter(old); }); out[K_R] = JSON.stringify(d); } }
    { const d = parse(now[K_M], null); if (d && d.rooms) { Object.values(d.rooms).forEach(r => { r.cur = old(r.cur); r.last = old(r.last); }); out[K_M] = JSON.stringify(d); } }
    // 다시 만나기 일정: 그날부터 생긴 것은 빼고, 그날 바뀐 것은 바뀌기 전으로
    { const A = parse(now[K_A], null); if (A) {
      Object.entries(A.gone || {}).forEach(([id, x]) => { if (x.at >= from) { if (x.prev) (A.rooms = A.rooms || {})[id] = x.prev; delete A.gone[id]; } });
      Object.entries(A.rooms || {}).forEach(([id, e]) => { if (e.since >= from) delete A.rooms[id]; else if (e.changed >= from) { const prev = e.prev || e.before; if (prev) A.rooms[id] = prev; } });
      Object.entries(A.judged || {}).forEach(([g, x]) => { if (keyOf(new Date(x.at)) >= from) delete A.judged[g]; });
      out[K_A] = JSON.stringify(A);
    } }
    if (now[K_S] != null) out[K_S] = JSON.stringify(S0);
    if (now[K_T] != null) out[K_T] = JSON.stringify(T);
    if (now[K_P] != null) out[K_P] = JSON.stringify(P);
    return out;
  }

  /* ---------- 받은 쿠폰 (받은 때는 아이디 끝 숫자) ---------- */
  const cpAt = c => +((/-(\d{13})$/.exec(c.id) || [])[1] || 0);
  const cpSince = from => (S.myCoupons || []).filter(c => cpAt(c) && keyOf(new Date(cpAt(c))) >= from);
  const cpCost = list => list.reduce((a, c) => { const x = S.coupons.find(y => c.id.startsWith(y.id + '-')); return a + (x ? +x.cost || 0 : 0); }, 0);

  /* ---------- 바꿀 상태 만들기 ---------- */
  // 아빠가 고친 설정·쿠폰 목록·캐릭터는 지금 것을 그대로 둠
  const keepDad = s => Object.assign(s, { coupons: S.coupons, set: S.set, name: S.name, char: S.char });
  function buildBack(from, dropCp) {
    const snap = readSnaps()[from], exact = !!(snap && snap.clean);
    const data = exact ? Object.assign({}, snap.data) : strip(from);
    delete data[K_B]; // 들었어요·간직 표시는 지금 그대로
    const s = keepDad(parse(data[K_S], freshState()));
    const newer = cpSince(from);
    if (dropCp) { s.myCoupons = S.myCoupons.filter(c => !newer.includes(c)); s.spent = exact ? (s.spent || 0) : Math.max(0, (S.spent || 0) - cpCost(newer)); }
    else { s.myCoupons = S.myCoupons; s.spent = exact ? (s.spent || 0) + cpCost(newer) : (S.spent || 0); }
    data[K_S] = JSON.stringify(s);
    return { data, exact };
  }
  function buildZero(dropCp, dropRec) {
    const data = {};
    const s = keepDad(freshState()); s.myCoupons = dropCp ? [] : S.myCoupons;
    data[K_S] = JSON.stringify(s);
    data[K_T] = JSON.stringify({ v: 1, days: {}, think: [], clear: {}, hjNext: 0 });
    data[K_P] = JSON.stringify({ v: 1, since: dayKey(), days: {}, games: {} });
    const B = read(K_B, { v: 1, at: {}, heard: {}, praise: [], keep: {} });
    B.praise = []; if (dropRec) { B.at = {}; B.heard = {}; B.keep = {}; }
    data[K_B] = JSON.stringify(B);
    ROOMS.concat(K_M, K_R, K_A, 'dexSeen', 'papa-play-stage-pos').forEach(k => { data[k] = null; });
    return data;
  }

  /* ---------- 적용 (직전 상태를 저장해 두고 새로 열기) ---------- */
  function saveUndo(label) {
    try { localStorage.setItem(UNDO, JSON.stringify({ at: Date.now(), label, data: grab() })); return true; }
    catch (e) { try { localStorage.removeItem(UNDO); } catch (x) { } return false; }
  }
  function reload(msg) {
    try { sessionStorage.setItem(MSG, msg); history.replaceState(null, ''); } catch (e) { }
    location.reload();
  }
  function apply(data, label, snapFrom) {
    saveUndo(label);
    const old = grab();
    try { Object.entries(data).forEach(([k, v]) => put(k, v)); }
    catch (e) { Object.entries(old).forEach(([k, v]) => { try { put(k, v); } catch (x) { } }); toast('바꾸지 못했어요. 기록은 그대로예요.', 3500); return false; }
    if (snapFrom != null) { // 지난 저장은 남기고, 오늘 저장은 바뀐 상태로
      const s = readSnaps(); Object.keys(s).forEach(k => { if (k >= snapFrom) delete s[k]; });
      s[dayKey()] = { at: Date.now(), clean: true, data: grab() }; writeSnaps(s);
    }
    return true;
  }
  async function dropRecs(list) { if (list.length && window.pdDeleteRecs) await window.pdDeleteRecs(list); }
  const recsSince = async from => { try { return (await window.pdRecs()).filter(r => !from || r.date >= from); } catch (e) { return []; } };

  /* ---------- 화면 ---------- */
  const li = t => `<li>${t}</li>`;
  const check = (id, text, note) => `<label class="st-check"><input type="checkbox" id="${id}"><span>${text}${note ? `<small>${note}</small>` : ''}</span></label>`;
  const names = ids => ids.slice(0, 6).map(id => esc(window.tdName ? window.tdName(id) : id)).join(', ') + (ids.length > 6 ? ` 밖 ${ids.length - 6}개` : '');
  function backupBtn(p) {
    const b = $('#stSave', p), m = $('#stMsg', p);
    b.onclick = async () => {
      b.disabled = true; m.textContent = '파일을 만드는 중이에요…';
      try { const name = await window.pdSaveBackup(true); m.textContent = `「${name}」 내려받기를 시작했어요. 「다운로드」 폴더를 확인해 주세요.`; }
      catch (e) { m.textContent = '파일을 만들지 못했어요. 진도판의 「저장·불러오기」에서 「기록만 저장」을 눌러 주세요.'; b.disabled = false; }
    };
  }
  const saveRow = '<div class="row"><button class="bigbtn blue" id="stSave" style="font-size:18px">💾 먼저 기록 파일 저장 (권해요)</button></div><p class="pd-mtxt" id="stMsg" aria-live="polite"></p>';

  function openMenu() {
    const u = read(UNDO, null), t = dayKey(), y = dayKey(-1);
    const when = at => { const d = new Date(at); return `${d.getMonth() + 1}월 ${d.getDate()}일 ${d.getHours()}시 ${String(d.getMinutes()).padStart(2, '0')}분`; };
    const item = (id, title, sub) => `<button class="st-item" id="${id}"><b>${title}</b><small>${sub}</small></button>`;
    modal(`<h3>⏮️ 시작 위치 바꾸기</h3>
      ${item('stPick', '📍 과목별로 고른 곳부터', '별·기록은 그대로, 다음 수업 순서만 바꿔요')}
      ${item('stToday', '↩️ 어제까지 상태로', `오늘(${md(t)}) 해 본 것을 빼요`)}
      ${item('stYester', '⏪ 어제부터 다시', `어제(${md(y)})와 오늘 것을 빼요`)}
      ${item('stZero', '🔄 처음부터 다시 시작', '진도·별·수업 기록을 모두 비워요')}
      ${u ? item('stUndo', '↪️ 방금 바꾼 것 취소', `${when(u.at)}에 바꾸기 전으로`) : ''}
      <div class="row"><button class="bigbtn alt" id="stBack" style="font-size:18px">← 아빠 모드</button></div>`, p => {
      $('#stPick', p).onclick = () => { SFX.pop(); openPick(); };
      $('#stToday', p).onclick = () => { SFX.pop(); confirmBack(t); };
      $('#stYester', p).onclick = () => { SFX.pop(); confirmBack(y); };
      $('#stZero', p).onclick = () => { SFX.pop(); confirmZero(); };
      if (u) $('#stUndo', p).onclick = () => { SFX.pop(); confirmUndo(u, when(u.at)); };
      $('#stBack', p).onclick = () => { closeModal(); openDad(); };
    });
  }

  async function confirmBack(from) {
    const recs = await recsSince(from), cps = cpSince(from), now = grab();
    const plan = buildBack(from, false);
    const T0 = parse(now[K_T], { days: {} }), T1 = parse(plan.data[K_T], { days: {} });
    const marks = T => Object.values(T.days || {}).reduce((a, d) => a + Object.keys(d.done || {}).length, 0);
    const stamps = T => Object.values(T.days || {}).filter(d => d.stamp).length;
    const s0 = parse(now[K_S], {}), s1 = parse(plan.data[K_S], {});
    const lost = Object.keys(s0.best || {}).filter(id => !(s1.best || {})[id]);
    const lower = Object.keys(s0.best || {}).filter(id => (s1.best || {})[id] && s1.best[id] < s0.best[id]);
    const nm = Math.max(0, marks(T0) - marks(T1)), ns = Math.max(0, stamps(T0) - stamps(T1)), nl = lessonRecs(now, from);
    const active = activeOn(now, from) || (from < dayKey() && activeOn(now, dayKey()));
    const rows = [
      nm || ns ? li(`✅ 「오늘의 학습」 표시 ${nm}개 · 🔴 도장 ${ns}개`) : '',
      lost.length ? li(`★ 별과 했음 표시: ${names(lost)}`) : '',
      lower.length ? li(`★ 별이 줄어드는 것: ${names(lower)}`) : '',
      nl ? li(`📒 수업 기록 ${nl}개`) : '',
      active ? li(`📊 진도판의 ${md(from)}${from < dayKey() ? '부터' : ''} 기록`) : '',
      plan.exact && (s0.coins || 0) !== (s1.coins || 0) ? li(`🪙 코인 ${s0.coins || 0} → ${s1.coins || 0}`) : '',
    ].join('');
    const nothing = !rows && !recs.length && !cps.length;
    modal(`<h3>${from < dayKey() ? '⏪ 어제부터 다시 할까요?' : '↩️ 어제까지 상태로 돌릴까요?'}</h3>
      ${rows ? `<p class="pd-mtxt"><b>지워지는 것</b></p><ul class="st-list">${rows}</ul>` : `<p class="pd-mtxt">${md(from)}${from < dayKey() ? '부터' : '에'} 지울 진도 기록이 없어요.</p>`}
      <p class="pd-mtxt">${plan.exact ? `${md(from)} 첫 놀이 전에 저장해 둔 상태로 돌려요. 별·코인·배지도 그때대로예요.` : `${md(from)} 첫 놀이 전 상태가 저장돼 있지 않아 기록을 골라 빼요. <b>코인·배지, 전에 해 본 것에서 더 딴 별은 그대로 남아요.</b> 방의 수업 기록은 최근 것만 있어, 지운 방의 더 전 기록은 되살아나지 않아요.`}</p>
      ${recs.length ? check('stRec', `🎙 녹음 ${recs.length}개도 지우기`, '지운 녹음은 되살릴 수 없어요') : ''}
      ${cps.length ? check('stCp', `🎟️ 그동안 받은 쿠폰 ${cps.length}개도 지우기`, '안 고르면 쿠폰은 남아요') : ''}
      ${nothing ? '' : saveRow}
      <div class="row">${nothing ? '' : '<button class="bigbtn pink" id="stYes" style="font-size:19px">네, 되돌릴게요</button>'}<button class="bigbtn alt" id="stNo" style="font-size:19px">${nothing ? '← 돌아가기' : '아니요'}</button></div>`, p => {
      $('#stNo', p).onclick = () => openMenu();
      if (nothing) return;
      backupBtn(p);
      $('#stYes', p).onclick = async () => {
        const dropCp = !!($('#stCp', p) && $('#stCp', p).checked), dropRec = !!($('#stRec', p) && $('#stRec', p).checked);
        const b = $('#stYes', p); b.disabled = true; b.textContent = '되돌리는 중…';
        const fin = buildBack(from, dropCp);
        if (!apply(fin.data, 'back', from)) return;
        if (dropRec) await dropRecs(recs);
        reload(`↩️ ${from < dayKey() ? '어제부터 다시 할 수 있게' : '어제까지 상태로'} 되돌렸어요`);
      };
    });
  }

  async function confirmZero() {
    const recs = await recsSince(''), T = read(K_T, { days: {} }), cps = S.myCoupons || [];
    const stamps = Object.values(T.days || {}).filter(d => d.stamp).length;
    modal(`<h3>🔄 처음부터 다시 시작할까요?</h3>
      <p class="pd-mtxt"><b>지워지는 것</b></p>
      <ul class="st-list">
        ${li('📅 「오늘의 학습」 진도와 고른 시작 위치')}${li(`🔴 도장 ${stamps}개`)}
        ${li(`★ 모은 별 ${totalStars()}개 · 🪙 코인 ${S.coins || 0}개 (아빠가 선물한 별 포함)`)}
        ${li('배지·꾸미기 아이템·도감')}${li('📒 수업 기록 · 📊 진도판 기록 · 👏 보낸 칭찬')}${li('🔁 다시 만나기 일정 · 🗣 설명 표시')}
      </ul>
      <p class="pd-mtxt">캐릭터, 설정, 아빠가 만든 쿠폰 목록은 그대로예요.</p>
      ${recs.length ? check('stRec', `🎙 녹음 ${recs.length}개도 지우기`, '지운 녹음은 되살릴 수 없어요') : ''}
      ${cps.length ? check('stCp', `🎟️ 받은 쿠폰 ${cps.length}개도 지우기`, '안 고르면 쿠폰은 남아요') : ''}
      ${saveRow}
      <div class="row"><button class="bigbtn pink" id="stYes" style="font-size:19px">네, 처음부터</button><button class="bigbtn alt" id="stNo" style="font-size:19px">아니요</button></div>`, p => {
      $('#stNo', p).onclick = () => openMenu();
      backupBtn(p);
      $('#stYes', p).onclick = async () => {
        const dropCp = !!($('#stCp', p) && $('#stCp', p).checked), dropRec = !!($('#stRec', p) && $('#stRec', p).checked);
        const b = $('#stYes', p); b.disabled = true; b.textContent = '비우는 중…';
        if (!apply(buildZero(dropCp, dropRec), 'zero', '')) return;
        if (dropRec) await dropRecs(recs);
        reload('🔄 처음부터 다시 시작해요');
      };
    });
  }

  function confirmUndo(u, when) {
    modal(`<h3>↪️ 방금 바꾼 것을 취소할까요?</h3>
      <p class="pd-mtxt">${when}에 바꾸기 직전 상태로 돌아가요. <b>그 뒤에 한 것은 사라져요.</b> 지운 녹음은 돌아오지 않아요.</p>
      <div class="row"><button class="bigbtn pink" id="stYes" style="font-size:19px">네, 취소할게요</button><button class="bigbtn alt" id="stNo" style="font-size:19px">아니요</button></div>`, p => {
      $('#stNo', p).onclick = () => openMenu();
      $('#stYes', p).onclick = () => {
        $('#stYes', p).disabled = true;
        const old = grab();
        try { Object.entries(u.data).forEach(([k, v]) => { if (KEYS.includes(k)) put(k, v); }); }
        catch (e) { Object.entries(old).forEach(([k, v]) => { try { put(k, v); } catch (x) { } }); toast('바꾸지 못했어요. 기록은 그대로예요.', 3500); return; }
        try { localStorage.removeItem(UNDO); } catch (e) { }
        const s = readSnaps(); delete s[dayKey()]; writeSnaps(s);
        reload('↪️ 바꾸기 전으로 돌아왔어요');
      };
    });
  }

  function openPick() {
    const api = window.tdStart; if (!api) return;
    const rows = api.subjects.map(([k, n]) => {
      const items = api.items(k), cur = api.cur(k), set = api.isSet(k);
      return `<label class="st-pick"><span>${n}${set ? ' 📍' : ''}</span><select data-k="${k}" data-cur="${esc(cur)}">${items.map(x => `<option value="${esc(x.id)}" ${String(x.id) === String(cur) ? 'selected' : ''}>${x.done ? '✅' : '⬜'} ${esc(x.n)}</option>`).join('')}</select></label>${set ? `<button class="st-reset" data-reset="${k}">${n} 원래 순서로</button>` : ''}`;
    }).join('');
    modal(`<h3>📍 어디서부터 할까요?</h3>
      <p class="pd-mtxt">바꾸고 싶은 과목만 고르세요. 처음에 보이는 것이 지금 할 차례예요.</p>
      ${rows}
      <p class="pd-mtxt">고른 곳부터 차례대로 나오고, 그 앞의 것은 배운 것으로 쳐요(놀이섬에서 다시 하기 가능). 별·기록은 지우지 않아요. 주말에도 이어서 나가요.</p>
      <div class="row"><button class="bigbtn" id="stYes" style="font-size:19px">이 위치로 바꾸기</button><button class="bigbtn alt" id="stNo" style="font-size:19px">← 돌아가기</button></div>`, p => {
      $('#stNo', p).onclick = () => openMenu();
      $$('[data-reset]', p).forEach(b => b.onclick = () => { saveUndo('pick'); api.reset(b.dataset.reset); reload('📍 원래 순서로 돌렸어요'); });
      $('#stYes', p).onclick = () => {
        const ch = $$('select[data-k]', p).filter(s => s.value !== s.dataset.cur).map(s => [s.dataset.k, s.value]);
        if (!ch.length) { toast('바꾼 과목이 없어요', 2000); return; }
        saveUndo('pick'); ch.forEach(([k, v]) => api.set(k, v));
        reload('📍 고른 곳부터 시작해요');
      };
    });
  }

  /* ---------- 아빠 모드에 버튼 ---------- */
  const _dad = openDad;
  openDad = function () {
    _dad.apply(this, arguments);
    const at = $('#pdOpen'); if (!at) return;
    const b = h('<div class="row" style="margin:0 0 10px"><button class="bigbtn alt" id="stOpen" style="font-size:19px">⏮️ 시작 위치 바꾸기</button></div>');
    at.parentNode.insertAdjacentElement('afterend', b);
    $('#stOpen').onclick = () => { SFX.pop(); closeModal(); openMenu(); };
  };

  /* 새로 연 뒤 알려 주기 */
  try { const m = sessionStorage.getItem(MSG); if (m) { sessionStorage.removeItem(MSG); setTimeout(() => toast(m, 3500), 500); } } catch (e) { }
})();
