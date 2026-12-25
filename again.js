/* =========================================================
   다시 만나기 — 헷갈린 방을 날짜를 두고 다시 만남 (papa-play-again-v1)
   · 대상: 한 번에 3번 이상 다시 생각한 방, 아빠가 「🔁 한 번 더」를 누른 방
   · 때: 3일 뒤, 그다음은 1주 뒤. 「한 번 더」는 2일 뒤
   · 분량: 평일 「오늘의 학습」에 하루 1개, 밀리면 오래된 것부터 (today.js)
   · 졸업: 다시 만나서 두 번 연속 1번 이하로 틀리면 끝
   · 아이에게는 왜 다시 나왔는지 보여 주지 않음
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-again-v1';
  const LABS = { floatlab: 'papa-play-float-v1', shadowlab: 'papa-play-shadow-v1', lenlab: 'papa-play-length-v1' };
  const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayKey = () => keyOf(new Date());
  const addDays = (k, n) => keyOf(new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10) + n));
  const J = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const read = () => Object.assign({ v: 1, rooms: {}, judged: {}, gone: {} }, J(KEY) || {});
  const write = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };
  const isMath = id => typeof MATH_UNITS !== 'undefined' && MATH_UNITS.some(u => u.id === id);
  const isSci = id => typeof SCI_UNITS !== 'undefined' && SCI_UNITS.some(u => u.id === id);
  const isRoom = id => !!LABS[id] || isMath(id) || isSci(id) || (window.SWONDER_IDS || []).includes(id);
  const copy = o => (o ? JSON.parse(JSON.stringify(o)) : null);

  // 방금 끝낸 수업 기록에서 다시 생각한 횟수
  function wrongOf(id) {
    let rec = null;
    if (LABS[id]) rec = ((J(LABS[id]) || {}).done || []).slice(-1)[0];
    else if (isMath(id)) rec = (((J('papa-play-mflow-v1') || {}).rooms || {})[id] || {}).last;
    else rec = (((J('papa-play-sroom-v1') || {})[id] || {}).done || []).slice(-1)[0];
    return rec && rec.wrong ? Object.values(rec.wrong).reduce((a, b) => a + (+b || 0), 0) : null;
  }

  function finished(id, wrong) {
    const D = read(), t = todayKey(), e = D.rooms[id];
    if (!e) {
      if (wrong < 3) return;
      D.rooms[id] = { since: t, due: addDays(t, 3), good: 0, by: 'wrong', changed: t };
    } else {
      if (t < e.due || e.last === t) return; // 아직 만날 날이 아니면 일정 그대로
      const prev = copy(e); delete prev.prev;
      const good = wrong <= 1 ? (e.good || 0) + 1 : 0;
      if (good >= 2) { D.gone[id] = { at: t, prev }; delete D.rooms[id]; }
      else D.rooms[id] = { since: e.since, due: addDays(t, wrong >= 3 ? 3 : 7), good, by: e.by, last: t, changed: t, prev };
    }
    write(D);
  }

  const _finish = finishGame;
  finishGame = function () {
    try {
      const id = typeof G !== 'undefined' && G && G.game && G.game.id;
      if (id && isRoom(id)) { const w = wrongOf(id); finished(id, w == null ? (G.pdWrong || 0) : w); }
    } catch (e) { }
    return _finish.apply(this, arguments);
  };

  // 「한 번 더」를 누르기 전으로 (그 사이에 다시 만난 적이 없을 때만)
  function undoDad(D, gid) {
    const e = D.rooms[gid]; if (!e || !e.dad) return;
    if (Object.values(D.judged).some(x => x.gid === gid && x.v === 'again')) return; // 다른 녹음에도 눌러 둔 경우
    if (e.before) D.rooms[gid] = e.before; else delete D.rooms[gid];
  }

  window.AGAIN = {
    KEY, isRoom,
    // 오늘 다시 만날 방 하나 (가장 오래 기다린 것)
    pick(day, skip) {
      const list = Object.entries(read().rooms).filter(([id, e]) => e.due <= day && !skip.includes(id) && GAMES.some(g => g.id === id));
      list.sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].since < b[1].since ? -1 : 1));
      return list.length ? list[0][0] : null;
    },
    list: () => Object.entries(read().rooms).map(([id, e]) => Object.assign({ id }, e)).sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0)),
    entry: id => read().rooms[id] || null,
    verdict: gkey => (read().judged[gkey] || {}).v || null,
    // 방마다 가장 최근에 누른 판단
    status(gid) {
      const list = Object.values(read().judged).filter(x => x.gid === gid).sort((a, b) => b.at - a.at);
      return list.length ? list[0].v : null;
    },
    // v: 'ok'(설명했어요) | 'again'(한 번 더). 같은 것을 다시 누르면 취소
    judge(gkey, gid, v) {
      const D = read(), t = todayKey(), cur = D.judged[gkey];
      // 일정이 이미 빠진(졸업한) 방의 「한 번 더」는 취소가 아니라 다시 잡기
      if (cur && cur.v === v && !(v === 'again' && !D.rooms[gid])) { delete D.judged[gkey]; if (v === 'again') undoDad(D, gid); write(D); return null; }
      if (cur && cur.v === 'again') { delete D.judged[gkey]; undoDad(D, gid); }
      D.judged[gkey] = { v, gid, at: Date.now() };
      const e = D.rooms[gid];
      if (v === 'again') {
        const before = e && !e.dad ? copy(e) : e ? e.before : null;
        D.rooms[gid] = { since: e ? e.since : t, due: addDays(t, 2), good: 0, by: e ? e.by : 'dad', dad: true, before, changed: t };
      } else if (e) {
        if (e.by === 'dad') delete D.rooms[gid]; else undoDad(D, gid);
      }
      write(D);
      return v;
    },
    drop(id) {
      const D = read(); delete D.rooms[id];
      Object.keys(D.judged).forEach(k => { if (D.judged[k].gid === id && D.judged[k].v === 'again') delete D.judged[k]; });
      write(D);
    }
  };
})();
