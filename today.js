/* =========================================================
   오늘의 학습 — 놀이섬 첫 화면
   · 수학·영어·과학 2개씩, 국어·한자·토론 1개씩 (약 40분)
   · 기존 섬 게임을 그대로 불러 쓰고, 게임이 끝나면(finishGame) 그 칸을 「했어요」로 표시
   · 9개를 다 하면 그날 도장 하나. 나눠 해도 그날 기록이 이어지고, 빠진 날이 있어도 모은 도장은 그대로
   · 기록은 따로 저장(papa-play-today-v1). 기존 별·코인·쿠폰·배지(papa-play-island-v1)는 건드리지 않음
   ========================================================= */
(function () {
  'use strict';
  const TD_KEY = 'papa-play-today-v1';
  const SUBJ = [
    { k: 'math', n: '수학', ic: '🔢', c: '#3a86ff', t: '#eef4ff', min: '10분' },
    { k: 'eng', n: '영어', ic: '🔤', c: '#f2559a', t: '#fff0f6', min: '10분' },
    { k: 'sci', n: '과학', ic: '🔬', c: '#14a88f', t: '#e9fbf6', min: '10분' },
    { k: 'kor', n: '국어', ic: '가', c: '#f08419', t: '#fff4e8', min: '5분' },
    { k: 'hanja', n: '한자', ic: '漢', c: '#a8743c', t: '#f9f1e4', min: '3분' },
    { k: 'think', n: '토론', ic: '💭', c: '#8b5cf6', t: '#f4efff', min: '5분' },
  ];
  const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

  /* ---------- 저장 (별도 키) ---------- */
  let T = { v: 1, days: {}, think: [] };
  try { const r = localStorage.getItem(TD_KEY); if (r) T = Object.assign(T, JSON.parse(r)); } catch (e) { }
  const tdSave = () => { try { localStorage.setItem(TD_KEY, JSON.stringify(T)); } catch (e) { } };
  const keyOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dayNo = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const game = id => GAMES.find(g => g.id === id);

  /* ---------- 오늘 할 일 고르기 (하루 한 번 정해서 저장) ---------- */
  function makePlan(d) {
    const n = dayNo(d), plan = [];
    const has = id => !!game(id);
    const add = (slot, gid) => { if (has(gid)) plan.push({ slot, gid }); };
    // 수학: 수학 탑 1학년 다음 방 + 복습·연습
    const g1 = MATH_UNITS.filter(u => u.g === 1);
    const next = g1.find(u => !S.best[u.id]) || g1.slice().sort((a, b) => (S.best[a.id] || 0) - (S.best[b.id] || 0))[0];
    add('math1', next.id);
    const cleared = g1.filter(u => S.best[u.id] && u.id !== next.id).sort((a, b) => (S.best[a.id] || 0) - (S.best[b.id] || 0));
    const m2 = ['review', 'farm', 'clock'][n % 3];
    add('math2', m2 === 'review' && cleared.length ? cleared[0].id : m2 === 'clock' ? 'clock' : 'farm');
    // 영어: 책 읽기 또는 소리 탐험 + 단어 놀이
    if (n % 2 === 0) {
      const bi = ORT.findIndex((b, i) => !S.best['ort' + (i + 1)]), k = bi >= 0 ? bi : n % ORT.length;
      add('eng1', 'ort' + (k + 1));
    } else {
      const ph = ['ph1', 'ph2', 'ph3'].find(id => (S.best[id] || 0) < 3) || 'ph1';
      add('eng1', ph);
    }
    const ew = ['sight', 'aneng', 'balloon', 'picword', 'bingo', 'simon', 'convo'][n % 7];
    add('eng2', ew);
    // 과학: 1학년에게 맞는 탐구 5개 중 2개씩 번갈아
    const sp = ['sfloat', 'smag', 'ssun', 'slife', 'swx'];
    [sp[(2 * n) % 5], sp[(2 * n + 1) % 5]].forEach((id, i) => add('sci' + (i + 1), id));
    // 국어·한자·토론
    const kr = ['hblock', 'hchain', 'hmimic', 'hbatchim', 'hspell'][n % 5];
    add('kor1', kr);
    const hj = ['hjcard', 'hjmatch', 'hjtrace', 'hjbingo'][n % 4];
    add('hanja1', hj);
    add('think1', 'think');
    return plan;
  }
  function today() {
    const d = new Date(), k = keyOf(d);
    if (!T.days[k] || !T.days[k].plan || !T.days[k].plan.length) { T.days[k] = { plan: makePlan(d), done: {}, stamp: false }; tdSave(); }
    return { k, day: T.days[k] };
  }
  function labelOf(p) {
    const g = game(p.gid) || {}, u = MATH_UNITS.find(x => x.id === p.gid), oi = /^ort(\d+)$/.exec(p.gid);
    if (u) return [u.name, p.slot === 'math1' ? (S.best[u.id] ? '수학 탑 · 별을 더 모아 봐요' : '수학 탑 · 새 방 도전!') : '수학 탑 · 지난 방 복습'];
    if (oi) { const b = ORT[+oi[1] - 1]; return [b.t, `영어 책 읽기 · ${b.k}`]; }
    if (p.gid === 'farm') return [g.name, '마리 수 세기 연습'];
    if (p.gid === 'clock') return [g.name, '시계 읽기 연습'];
    if (p.gid === 'think') return ['오늘의 생각', THINK[0].title];
    return [g.name || '', g.desc || ''];
  }
  const doneCount = day => day.plan.filter(p => day.done[p.slot]).length;
  const stampTotal = () => Object.values(T.days).filter(x => x.stamp).length;

  /* ---------- 그림 ---------- */
  function stampSVG(big) {
    const id = 'tp' + Math.random().toString(36).slice(2, 7);
    return `<svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="${id}" d="M 60 60 m -38 0 a 38 38 0 1 1 76 0 a 38 38 0 1 1 -76 0"/></defs>
      <circle cx="60" cy="60" r="55" fill="#fff5f5"/>
      <circle cx="60" cy="60" r="53" fill="none" stroke="#e5383b" stroke-width="5"/>
      <circle cx="60" cy="60" r="${big ? 30 : 41}" fill="none" stroke="#e5383b" stroke-width="2.5"/>
      <path d="M60 ${big ? 37 : 25} l${big ? '6.6 13.4 14.8 2.2 -10.7 10.4 2.5 14.7 -13.2 -6.9 -13.2 6.9 2.5 -14.7 -10.7 -10.4 14.8 -2.2' : '10.6 21.4 23.6 3.4 -17.1 16.7 4 23.5 -21.1 -11.1 -21.1 11.1 4 -23.5 -17.1 -16.7 23.6 -3.4'} z" fill="#e5383b"/>
      ${big ? `<text font-family="Jua,sans-serif" font-size="15" fill="#e5383b" letter-spacing="2"><textPath href="#${id}" startOffset="3%">참 잘했어요 · 오늘의 학습 끝 ·</textPath></text>` : ''}
    </svg>`;
  }
  function ringSVG(done, total) {
    const C = 2 * Math.PI * 44, off = C * (1 - (total ? done / total : 0));
    return `<svg viewBox="0 0 100 100"><defs><linearGradient id="tdGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4cc9f0"/><stop offset="1" stop-color="#3ddc97"/></linearGradient></defs>
      <circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg>`;
  }

  /* ---------- 화면 ---------- */
  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'today';
  $('#app').appendChild(scr);
  let cur = null; // 오늘의 학습에서 시작한 게임 { slot, gid, k }

  function openToday(opts = {}) {
    cur = null;
    if (typeof G !== 'undefined' && G) G.alive = false;
    try { stopTimer(); bgmStop(); closeSheet && closeSheet(true); } catch (e) { }
    show('today');
    const { k, day } = today(), n = doneCount(day), tot = day.plan.length;
    const d = new Date();
    // 지난 7일 도장
    const days = [];
    for (let i = 6; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i), kk = keyOf(x); days.push({ kk, w: WEEK[x.getDay()], on: T.days[kk] && T.days[kk].stamp, me: i === 0 }); }
    const msg = n === 0 ? `${S.name}, 오늘의 학습을 시작해 볼까?` : n < tot ? `${tot}개 중 <b style="color:#2a8fd8">${n}개</b> 했어요!` : '오늘 할 일을 다 했어요!';
    const sub = n === 0 ? '하나씩 골라서 해요. 나눠서 해도 기록이 이어져요.' : n < tot ? `${tot - n}개 남았어요. 쉬었다 해도 괜찮아요.` : '도장을 받았어요. 이제 섬에서 자유롭게 놀아요!';
    scr.innerHTML = `
      <div class="td-top">
        <button class="avatar-btn" id="tdAvatar" aria-label="꾸미기">${avatarHTML(36)}</button>
        <div class="td-title"><b>오늘의 학습</b><small>${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일</small></div>
        <div class="spacer"></div>
        <div class="pill">⭐ <b>${totalStars()}</b></div>
        <div class="pill">🪙 <b>${S.coins}</b></div>
        <button class="iconbtn" id="tdSet" aria-label="설정">⚙️</button>
      </div>
      <div class="td-main">
        <div class="td-hero">
          <div class="td-ring">${ringSVG(n, tot)}<div class="num"><div><b>${n}</b><small>/ ${tot}</small></div></div></div>
          <div class="td-hero-txt">
            <div class="td-msg">${msg}</div>
            <div class="td-sub-msg">${sub}</div>
            <div class="td-stamps">${days.map(x => `<div class="td-day ${x.on ? 'on' : ''} ${x.me ? 'today' : ''}"><i>${x.on ? stampSVG(false) : ''}</i>${x.me ? '오늘' : x.w}</div>`).join('')}
              <div class="td-total">도장 ${stampTotal()}개</div></div>
          </div>
        </div>
        <div class="td-grid">${SUBJ.map(s => {
          const acts = day.plan.filter(p => p.slot.startsWith(s.k));
          if (!acts.length) return '';
          const all = acts.every(p => day.done[p.slot]);
          return `<div class="td-sub ${all ? 'done' : ''}" style="--c:${s.c};--t:${s.t}">
            <div class="td-sh"><span class="td-badge">${s.ic}</span><b>${s.n}</b><small>${all ? '✔ 다 했어요' : `약 ${s.min}`}</small></div>
            ${acts.map(p => { const g = game(p.gid), ok = !!day.done[p.slot]; return `<button class="td-act ${ok ? 'ok' : ''}" data-slot="${p.slot}">
              <span class="ic">${g ? g.icon : '❓'}</span><span class="tx"><span class="nm">${labelOf(p)[0]}</span><span class="ds">${labelOf(p)[1]}</span></span>
              <span class="go" aria-label="${ok ? '했어요' : '시작'}">${ok ? '✔' : '▶'}</span></button>`; }).join('')}
          </div>`;
        }).join('')}</div>
        <div class="td-foot-note">다 한 활동도 다시 할 수 있어요 · 별과 코인은 섬에서처럼 쌓여요</div>
      </div>
      <div class="td-bottom"><button class="td-big map" id="tdMap">🗺️ 놀이섬 지도</button></div>`;
    $('#tdAvatar', scr).onclick = () => { SFX.pop(); openShop(); };
    $('#tdSet', scr).onclick = () => { SFX.pop(); openSettings(); };
    $('#tdMap', scr).onclick = () => { SFX.warpOut(); openMap(); };
    $$('.td-act', scr).forEach(b => b.onclick = () => {
      const p = day.plan.find(x => x.slot === b.dataset.slot), g = p && game(p.gid);
      if (!g) return;
      SFX.gameIn(); vibrate(15);
      cur = { slot: p.slot, gid: p.gid, k };
      startGame(g);
    });
    if (day.stamp && !day.stampShown) { day.stampShown = true; tdSave(); setTimeout(showStamp, 450); }
    else if (!opts.quiet) say(n === 0 ? `${S.name}, 오늘의 학습이에요! 하나씩 골라서 시작해요.` : n < tot ? `${tot}개 중 ${n}개 했어요! ${tot - n}개 남았어요.` : '오늘 할 일을 다 했어요! 이제 자유롭게 놀아요!');
  }
  function showStamp() {
    SFX.fanfare(); confetti(); vibrate([30, 40, 60]);
    modal(`<h3>🎉 오늘의 학습 끝!</h3><div class="td-stampbig">${stampSVG(true)}</div>
      <p style="text-align:center;font-size:22px;margin:8px 0">${S.name}, 오늘 할 일 9개를 모두 했어요!<br>도장을 하나 받았어요. 지금까지 <b>${stampTotal()}개</b></p>
      <div class="row"><button class="bigbtn" data-close>좋아요! 👍</button></div>`);
    say(`${S.name}, 오늘의 학습을 모두 끝냈어요! 도장 쾅! 정말 멋져요!`);
  }

  /* ---------- 게임이 끝나면 그 칸에 「했어요」 ---------- */
  const _finish = finishGame;
  finishGame = function (right, total, opt) {
    const g = typeof G !== 'undefined' && G ? G.game : null, c = cur;
    _finish.apply(this, arguments);
    if (!c || !g || g.id !== c.gid) return;
    const day = T.days[c.k]; if (!day) return;
    day.done[c.slot] = day.done[c.slot] || Date.now();
    const n = doneCount(day), tot = day.plan.length;
    if (n >= tot && !day.stamp) day.stamp = true;
    tdSave();
    const p = $('#ovp'), row = p && $('.row', p);
    if (row) {
      const b = h(`<div class="row"><button class="bigbtn td-back" id="tdBack">📅 오늘의 학습으로 (${n}/${tot})</button></div>`);
      row.parentNode.insertBefore(b, row);
      $('#tdBack', p).onclick = () => { closeModal(); SFX.gameOut(); openToday(); };
    }
  };
  // 게임에서 나가기(🏝️)를 누르면, 오늘의 학습에서 시작한 게임은 오늘의 학습으로
  const backBtn = $('#gBack');
  const _back = backBtn.onclick;
  backBtn.onclick = function (e) {
    if (cur) { if (G) G.alive = false; try { stopTimer(); bgmStop(); speechSynthesis.cancel(); Speech.abort(); } catch (er) { } closeModal(); SFX.gameOut(); openToday({ quiet: true }); return; }
    return _back.call(this, e);
  };
  backBtn.textContent = '🏝️';
  const _openIsland = openIsland;
  openIsland = function () { cur = null; return _openIsland.apply(this, arguments); };
  const _openMap = openMap;
  openMap = function () { cur = null; const r = _openMap.apply(this, arguments); addMapBtn(); return r; };
  // 게임 안에서는 🏝️ 대신 📅 모양으로 보여 주기
  const _start = startGame;
  startGame = function (g) { const r = _start.apply(this, arguments); backBtn.textContent = cur ? '📅' : '🏝️'; return r; };

  /* ---------- 지도 위 버튼 ---------- */
  function addMapBtn() {
    const hud = $('#map .hud'); if (!hud) return;
    let b = $('#btnToday', hud);
    if (!b) { b = h(`<button class="today-btn" id="btnToday">📅 <span class="lb">오늘의 학습</span> <b></b></button>`); hud.insertBefore(b, $('.spacer', hud)); b.onclick = () => { SFX.warpIn(); openToday(); }; }
    const { day } = today(); $('b', b).textContent = `${doneCount(day)}/${day.plan.length}`;
  }

  /* ---------- 처음 고른 뒤에도 오늘의 학습으로 ---------- */
  const _cs = openCharSelect;
  openCharSelect = function () {
    const r = _cs.apply(this, arguments); const ok = $('#charok'), f = ok.onclick;
    ok.onclick = function (e) { f.call(this, e); openToday({ quiet: true }); };
    return r;
  };

  /* ---------- 아빠 모드: 학습 기록 ---------- */
  const _dad = openDad;
  openDad = function () {
    _dad.apply(this, arguments);
    const box = $('#dadBox'); if (!box) return;
    const b = h(`<div class="row" style="margin:0 0 10px"><button class="bigbtn" id="tdDad" style="font-size:20px">📅 오늘의 학습 기록 · 💭 생각 녹음</button></div>`);
    box.parentNode.insertBefore(b, box);
    $('#tdDad').onclick = () => { SFX.pop(); openTdDad(); };
  };
  function openTdDad() {
    const keys = Object.keys(T.days).sort().reverse().slice(0, 21);
    const rows = keys.map(k => { const d = T.days[k], n = doneCount(d); const subj = SUBJ.map(s => { const a = d.plan.filter(p => p.slot.startsWith(s.k)); return a.length && a.every(p => d.done[p.slot]) ? s.ic : '·'; }).join(' '); return `<tr><td>${k.slice(5).replace('-', '/')}</td><td>${n}/${d.plan.length}</td><td style="letter-spacing:1px">${subj}</td><td>${d.stamp ? '🔴' : ''}</td></tr>`; }).join('');
    const recs = T.think.slice().reverse().slice(0, 10);
    modal(`<h3>📅 ${S.name}의 오늘의 학습</h3><div class="td-dad">
      <p style="font-size:16px;color:#7d93ad;margin:0 0 6px">모은 도장 ${stampTotal()}개 · 과목 칸은 그날 다 한 과목(${SUBJ.map(s => s.ic + s.n).join(' ')})</p>
      <table><tr><th>날짜</th><th>한 일</th><th>다 한 과목</th><th>도장</th></tr>${rows || '<tr><td colspan="4">아직 기록이 없어요</td></tr>'}</table>
      <h4 style="font-weight:normal;font-size:21px;margin:18px 0 4px">💭 오늘의 생각 — 녹음 듣고 이야기 나누기</h4>
      ${recs.length ? recs.map((r, i) => { const tp = THINK.find(x => x.id === r.topic) || THINK[0]; const o = id => (tp.opts.find(x => x.id === id) || {}).t || '-'; return `<div class="th-rec-card">
        <b>${r.date}</b> · ${tp.title}<br>처음 생각: <b>${o(r.first)}</b>${r.changed ? ` → 바뀐 생각: <b>${o(r.second)}</b>` : ' (다른 생각을 듣고도 그대로)'}
        ${r.recs && r.recs.length ? r.recs.map(id => `<audio controls data-rec="${id}"></audio>`).join('') : '<div style="color:#999">녹음 없음 (말로 했어요)</div>'}
        <ul>${tp.talk.map(q => `<li>${q}</li>`).join('')}</ul></div>`; }).join('') : '<p style="color:#999">아직 기록이 없어요.</p>'}
      <p style="font-size:14px;color:#999;margin-top:12px">기록과 녹음은 이 기기의 이 브라우저에만 저장돼요. 정답을 정해 주기보다 아이 생각의 이유를 물어봐 주세요.</p></div>`, p => {
      $$('audio[data-rec]', p).forEach(a => recGet(a.dataset.rec).then(blob => { if (blob) a.src = URL.createObjectURL(blob); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요', style: 'color:#999' })); }));
    });
  }

  /* ---------- 녹음 저장 (IndexedDB) ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-think', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  function recPut(id, blob) { return recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false); }
  function recGet(id) { return recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null); }

  /* =========================================================
     오늘의 생각 (토론) — 정답 없음, AI 없음
     상황 → 내 생각(고르기 + 왜냐하면 녹음) → 다른 생각 듣기 → 다시 생각 → 아빠와 이야기
     ========================================================= */
  const THINK = [{
    id: 'swing', title: '그네 하나를 셋이 타고 싶어요',
    story: '놀이터에 그네가 <b>딱 하나</b> 있어요. 하은이, 도윤이, 서준이가 거의 같이 도착했는데 셋 다 <b>지금</b> 타고 싶대요. 어떻게 하면 좋을까요?',
    opts: [
      { id: 'first', i: '⏱️', t: '먼저 온 친구부터 타요' },
      { id: 'rps', i: '✊', t: '가위바위보로 순서를 정해요' },
      { id: 'count', i: '🔟', t: '열까지 세고 번갈아 타요' },
      { id: 'other', i: '💡', t: '다른 방법이 있어요' },
    ],
    voices: [
      { who: '👧', n: '하은', s: '조금이라도 먼저 온 친구가 먼저 타는 게 좋겠어. 줄을 서는 것처럼 말이야. 그런데 누가 먼저 왔는지 헷갈릴 수도 있어.' },
      { who: '🧒', n: '도윤', s: '가위바위보로 정하면 금방 끝나서 좋아. 그런데 내가 계속 지면 속상할 것 같아.' },
      { who: '👦', n: '서준', s: '열까지 세고 바꿔 타면 셋 다 탈 수 있어. 그런데 열은 너무 짧아서 아쉬울 수도 있어.' },
    ],
    talk: ['왜 그 방법이 좋다고 생각했어?', '그네를 기다리는 친구는 어떤 마음일까?', '세 친구가 모두 기분 좋게 탈 방법이 또 있을까?'],
  }];
  function swingScene() {
    return `<svg class="th-scene" viewBox="0 0 560 300" aria-label="그네 하나와 세 친구">
      <ellipse cx="280" cy="266" rx="236" ry="18" fill="#a8d982"/>
      <g stroke-linecap="round">
        <path d="M150 258 L196 46 L242 258" fill="none" stroke="#2f80c9" stroke-width="12"/>
        <path d="M318 258 L364 46 L410 258" fill="none" stroke="#2f80c9" stroke-width="12"/>
        <path d="M184 52 L376 52" stroke="#ef476f" stroke-width="14"/>
        <path d="M172 168 L220 168 M340 168 L388 168" stroke="#2f80c9" stroke-width="7"/>
        <circle cx="186" cy="52" r="9" fill="#d63a5e"/><circle cx="374" cy="52" r="9" fill="#d63a5e"/>
      </g>
      <g stroke="#7d8597" stroke-width="3.5" stroke-dasharray="7 4"><path d="M258 58 L258 148"/><path d="M302 58 L302 148"/></g>
      <rect x="244" y="146" width="72" height="13" rx="5" fill="#f4a261" stroke="#c97a3a" stroke-width="2"/>
      <text x="82" y="250" font-size="64" text-anchor="middle">👧</text>
      <text x="280" y="250" font-size="60" text-anchor="middle">🧒</text>
      <text x="478" y="250" font-size="64" text-anchor="middle">👦</text>
      <g font-family="Jua,sans-serif" font-size="18" fill="#5b4a8a" text-anchor="middle">
        <text x="82" y="168">나 탈래!</text><text x="478" y="168">나도!</text><text x="280" y="290">나도 지금!</text></g>
    </svg>`;
  }
  regGame({
    id: 'think', isl: 'han', hidden: true, name: '오늘의 생각', icon: '💭', color: '#f4efff', desc: '정답 없이 내 생각 말하기', need: 0,
    start() { runThink(THINK[0]); },
  });
  function runThink(tp) {
    const my = G, body = my.body, rec = { date: keyOf(new Date()), topic: tp.id, first: null, second: null, changed: false, recs: [] };
    const alive = () => my.alive && G === my;
    const opt = id => tp.opts.find(o => o.id === id);
    let mr = null, stream = null;
    const stopRec = () => { try { if (mr && mr.state === 'recording') mr.stop(); } catch (e) { } };
    // 녹음 칸: 녹음했거나 「말로 했어요」를 누르면 onReady
    function recBox(label, onReady) {
      const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
      const box = h(`<div><div class="th-note">${label}</div><div class="th-rec">${can ? '<button class="bigbtn pink" data-r>⏺ 말해서 녹음하기</button><button class="bigbtn alt" data-p disabled>▶ 들어보기</button>' : ''}<button class="bigbtn alt" data-s style="font-size:19px">🗣️ 아빠한테 말로 할게요</button></div></div>`);
      let url = null, t = null;
      if (can) {
        const rb = $('[data-r]', box), pb = $('[data-p]', box);
        rb.onclick = async () => {
          if (mr && mr.state === 'recording') { stopRec(); return; }
          try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
          const chunks = []; mr = new MediaRecorder(stream);
          mr.ondataavailable = e => e.data.size && chunks.push(e.data);
          mr.onstop = () => {
            clearTimeout(t); stream.getTracks().forEach(x => x.stop());
            const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' }), id = 'th' + Date.now();
            url && URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
            recPut(id, blob).then(ok => { if (ok) rec.recs.push(id); });
            rb.textContent = '⏺ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onReady();
          };
          mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec'); SFX.tap();
          t = setTimeout(stopRec, 40000);
        };
        pb.onclick = () => { if (url) new Audio(url).play(); };
      }
      $('[data-s]', box).onclick = () => { SFX.pop(); onReady(); };
      return box;
    }
    const nextBtn = (label, fn) => { const b = h(`<div class="row"><button class="bigbtn" disabled style="font-size:24px">${label}</button></div>`); const bt = $('button', b); bt.onclick = () => { if (bt.disabled) return; stopRec(); SFX.pop(); fn(); }; return { el: b, on: () => { bt.disabled = false; } }; };
    const optGrid = (onPick, sel) => { const g = h(`<div class="th-opts"></div>`); tp.opts.forEach(o => { const b = h(`<button class="th-opt ${sel === o.id ? 'sel' : ''}"><i>${o.i}</i><span>${o.t}</span></button>`); b.onclick = () => { $$('.th-opt', g).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); say(o.t); onPick(o.id); }; g.appendChild(b); }); return g; };

    // 1) 상황
    const s1 = () => {
      setProg(0, 4);
      body.innerHTML = `<div class="th-wrap">${swingScene()}<div class="th-story">${tp.story}</div><div class="row"><button class="bigbtn" id="thGo" style="font-size:24px">내 생각은? 🤔</button></div></div>`;
      const tx = tp.story.replace(/<[^>]+>/g, ''); say(tx); setRepeat(() => say(tx));
      $('#thGo', body).onclick = () => { SFX.pop(); s2(); };
    };
    // 2) 내 생각 + 왜냐하면
    const s2 = () => {
      setProg(1, 4);
      const w = h(`<div class="th-wrap"><div class="qprompt">내 생각에 가장 가까운 것을 골라요</div><div class="th-note">정답은 없어요. 내 생각이면 돼요 🙂</div></div>`);
      let picked = false, why = false;
      const nb = nextBtn('친구들 생각 듣기 ▶', s3);
      const chk = () => picked && why && nb.on();
      w.appendChild(optGrid(id => { rec.first = id; picked = true; chk(); if (!$('.th-rec', w)) w.insertBefore(recBox('그렇게 생각한 까닭을 「왜냐하면~」으로 말해 봐요', () => { why = true; chk(); }), nb.el); }, rec.first));
      w.appendChild(nb.el);
      body.innerHTML = ''; body.appendChild(w);
      say('내 생각에 가장 가까운 것을 골라요. 정답은 없어요.'); setRepeat(() => say('내 생각에 가장 가까운 것을 골라요.'));
    };
    // 3) 다른 생각 듣기 (하나씩 눌러서 들어요)
    const s3 = () => {
      setProg(2, 4);
      const w = h(`<div class="th-wrap"><div class="qprompt">친구들은 어떻게 생각할까? 한 명씩 눌러서 들어 봐요</div><div class="th-voices"></div></div>`);
      const heard = new Set(), nb = nextBtn('다시 생각해 보기 ▶', s4);
      tp.voices.forEach((v, i) => {
        const b = h(`<button class="th-voice"><span class="who">${v.who}</span><span class="say"><b>${v.n}의 생각</b><span class="hide">눌러서 들어 봐요 🔊</span></span></button>`);
        b.onclick = () => { $('.say span', b).textContent = v.s; $('.say span', b).classList.remove('hide'); b.classList.add('heard'); heard.add(i); SFX.pop(); say(`${v.n}의 생각. ${v.s}`); if (heard.size === tp.voices.length) nb.on(); };
        $('.th-voices', w).appendChild(b);
      });
      w.appendChild(nb.el); body.innerHTML = ''; body.appendChild(w);
      say('친구들은 어떻게 생각할까요? 한 명씩 눌러서 들어 봐요.'); setRepeat(() => say('한 명씩 눌러서 들어 봐요.'));
    };
    // 4) 다시 생각
    const s4 = () => {
      setProg(3, 4);
      const f = opt(rec.first);
      const w = h(`<div class="th-wrap"><div class="qprompt">친구들 생각을 듣고 나니, 내 생각은?</div><div class="th-mine">처음 내 생각: ${f.i} ${f.t}</div>
        <div class="th-opts"><button class="th-opt" data-k="same"><i>👍</i><span>그대로예요</span></button><button class="th-opt" data-k="chg"><i>🔄</i><span>바뀌었어요</span></button></div></div>`);
      const nb = nextBtn('다 했어요 ✔', s5);
      let area = null;
      $$('[data-k]', w).forEach(b => b.onclick = () => {
        $$('[data-k]', w).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop();
        area && area.remove(); area = h('<div style="display:flex;flex-direction:column;gap:10px"></div>'); w.insertBefore(area, nb.el);
        rec.changed = b.dataset.k === 'chg'; rec.second = rec.changed ? null : rec.first;
        if (!rec.changed) { area.appendChild(recBox('그래도 그 생각이 좋은 까닭을 말해 봐요', nb.on)); say('그대로예요! 그래도 그 생각이 좋은 까닭을 말해 봐요.'); }
        else {
          say('어떤 생각으로 바뀌었어요?');
          area.appendChild(h('<div class="th-note">어떤 생각으로 바뀌었어요?</div>'));
          area.appendChild(optGrid(id => { rec.second = id; if (!$('.th-rec', area)) area.appendChild(recBox('왜 바뀌었는지 말해 봐요', nb.on)); }));
        }
      });
      w.appendChild(nb.el); body.innerHTML = ''; body.appendChild(w);
      say('친구들 생각을 듣고 나니, 내 생각은 어때요?'); setRepeat(() => say('내 생각은 그대로예요, 바뀌었어요?'));
    };
    // 5) 끝 — 아빠와 이야기
    const s5 = () => {
      setProg(4, 4);
      T.think.push(rec); if (T.think.length > 60) T.think.shift(); tdSave();
      if (!alive()) return;
      const a = opt(rec.first), b = opt(rec.second || rec.first);
      finishGame(0, 0, { stars: 3, title: '💭 생각 나누기 끝!', msg: '내 생각을 까닭과 함께 말했어요! 오늘 저녁에 아빠랑 이야기해 봐요.' });
      const p = $('#ovp'); const sb = p && $('.starbig', p);
      if (sb) sb.insertAdjacentHTML('afterend', `<div class="th-mine" style="margin:6px 0">처음: ${a.i} ${a.t}${rec.changed ? `<br>지금: ${b.i} ${b.t}` : '<br>지금도 같은 생각'}<br><small style="color:#7d6aa8">정답은 없어요. 아빠랑 이야기해 봐요!</small></div>`);
    };
    s1();
  }

  /* ---------- 시작: 캐릭터가 있으면 오늘의 학습부터 ---------- */
  window.openToday = openToday;
  if (S.char) openToday({ quiet: true }); else addMapBtn();
})();
