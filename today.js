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
    { k: 'again', n: '다시 만나기', ic: '🔁', c: '#e0653a', t: '#fff1ea', min: '10분' },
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
  /* ---------- 오늘 할 일: 요일별 과목, 정해진 분량, 순서대로 이어서 ----------
     월·수·금: 수학·영어·과학·한자 / 화·목: 수학·영어·국어
     토: 수학 복습·영어 다시 읽기·토론 / 일: 수학 복습·영어 복습·한자 복습
     오늘 것을 끝까지 하지 않으면 내일도 같은 곳부터 이어서 해요. */
  const PLAN_V = 2;
  if (!T.clear) T.clear = {};
  if (typeof T.hjNext !== 'number') T.hjNext = 0;
  const cleared = gid => !!(T.clear[gid] || (S.best && S.best[gid]));
  const MATH_SEQ = () => {
    const g1 = MATH_UNITS.filter(u => u.g === 1).map(u => u.id), g2 = MATH_UNITS.filter(u => u.g === 2).map(u => u.id);
    const i = g1.indexOf('m114'); if (game('lenlab')) g1.splice(i >= 0 ? i + 1 : g1.length, 0, 'lenlab');
    return g1.concat(g2, ...[3, 4, 5, 6].map(g => MATH_UNITS.filter(u => u.g === g).map(u => u.id))).filter(id => game(id));
  };
  const ENG_SEQ = () => ['ort1', 'ort2', 'ph1', 'ort3', 'ort4', 'ph2', 'ort5', 'ort6', 'ph3', 'ort7', 'ort8', 'ort9', 'ort10'].filter(id => game(id));
  const SCI_SEQ = () => {
    const base = ['floatlab', 'shadowlab'].concat(window.SCI12_IDS || [], ['ssound', 'smag', 'slife', 'swx', 'ssun']);
    const tower = (typeof SCI_UNITS !== 'undefined' ? SCI_UNITS : []).slice().sort((x, y) => (x.g || 0) - (y.g || 0)).map(u => u.id);
    return base.concat(tower).filter((id, k, arr) => game(id) && arr.indexOf(id) === k);
  };
  const KOR_SEQ = () => ['hblock', 'hread', 'hbatchim', 'hmimic', 'hspell', 'hchain'].filter(id => game(id));
  /* 아빠가 고른 시작 위치: 그 앞은 배운 것으로 치고, 고른 곳부터는 고른 뒤에 끝낸 것만 「했음」 */
  const SEQ = { math: () => MATH_SEQ(), eng: () => ENG_SEQ(), sci: () => SCI_SEQ(), kor: () => KOR_SEQ() };
  if (!T.from) T.from = {};
  if (!T.last) T.last = {};
  const fromIdx = (k, seq) => (T.from[k] ? seq.indexOf(T.from[k].id) : -1);
  function seqDone(k, seq, id) {
    const i = fromIdx(k, seq);
    if (i < 0) return cleared(id);
    return seq.indexOf(id) < i || (T.last[id] || 0) >= T.from[k].at;
  }
  const beforeStart = id => Object.keys(T.from).some(k => { const seq = SEQ[k] ? SEQ[k]() : [], i = fromIdx(k, seq), j = seq.indexOf(id); return j >= 0 && j < i; });
  const nextOf = (k, n) => { const seq = SEQ[k](); return seq.find(id => !seqDone(k, seq, id)) || seq[n % seq.length]; };
  // 복습: 이미 한 것 가운데 별이 가장 적은 것
  const reviewOf = (seq, n) => { const done = seq.filter(cleared); if (!done.length) return null; return done.slice().sort((x, y) => ((S.best[x] || 0) - (S.best[y] || 0)) || (seq.indexOf(y) - seq.indexOf(x)))[0]; };
  const lastDone = seq => { const d = seq.filter(cleared); return d.length ? d[d.length - 1] : null; };
  // 한자 급수(8급 → 7급Ⅱ → 7급) 이름표 (hanja-levels.js가 있을 때)
  const lvOf = c => (c && window.HJLEVEL ? HJLEVEL.of(c) + ' · ' : '');
  // 아빠 진도판의 급수별(층별) 막대
  window.tdHanjaFloors = () => (typeof HJ === 'undefined' || !window.HJLEVEL) ? [] : HJLEVEL.list.map((L, i) => ({ label: `${L.f}층 ${L.n}`, n: HJ.filter((x, j) => HJLEVEL.ofStage(x.st) === i && j < (T.hjNext || 0)).length, tot: HJLEVEL.chars(i).length }));
  // 한자 2글자: 오늘 할 일에 정해진 두 글자 (hanja-day.js가 씀)
  window.tdHanjaChars = () => { const { day } = today(), p = day.plan.find(x => x.gid === 'hjday'); if (p && p.chars) return p.chars; const f = (T.hjNext || 0) % HJ.length; return [HJ[f].c, HJ[(f + 1) % HJ.length].c]; };
  function makePlan(d) {
    const n = dayNo(d), w = d.getDay(), plan = [];
    const add = (slot, gid, extra) => { if (gid && game(gid)) plan.push(Object.assign({ slot, gid }, extra || {})); };
    const ms = MATH_SEQ(), es = ENG_SEQ();
    const hanja = () => {
      if (game('hjday') && typeof HJ !== 'undefined' && HJ.length) {
        const from = T.hjNext % HJ.length;
        add('hanja1', 'hjday', { from, chars: [HJ[from].c, HJ[(from + 1) % HJ.length].c] });
      } else add('hanja1', 'hjcard');
    };
    if (w === 6) { // 토: 복습 + 토론
      add('math1', reviewOf(ms, n) || nextOf('math', n), { rev: !!reviewOf(ms, n) });
      add('eng1', lastDone(es) || nextOf('eng', n), { rev: !!lastDone(es) });
      add('think1', 'think', { topic: topicFor(d).id });
    } else if (w === 0) { // 일: 복습
      add('math1', reviewOf(ms, n + 1) || nextOf('math', n), { rev: !!reviewOf(ms, n + 1) });
      add('eng1', reviewOf(es, n) || nextOf('eng', n), { rev: !!reviewOf(es, n) });
      add('hanja1', 'hjmatch', { rev: true });
    } else {
      add('math1', nextOf('math', n));
      add('eng1', nextOf('eng', n));
      if (w === 1 || w === 3 || w === 5) { add('sci1', nextOf('sci', n)); hanja(); }
      else add('kor1', nextOf('kor', n));
    }
    // 평일에는 「다시 만나기」 한 칸(again.js): 만날 날이 된 방 가운데 가장 오래 기다린 것
    if (w >= 1 && w <= 5 && window.AGAIN) add('again1', AGAIN.pick(keyOf(d), plan.map(p => p.gid)), { rev: true, again: true });
    return plan;
  }
  function today() {
    const d = new Date(), k = keyOf(d);
    const old = T.days[k];
    if (!old || !old.plan || !old.plan.length || old.pv !== PLAN_V) {
      const plan = makePlan(d), done = {};
      if (old && old.done) plan.forEach(p => { const o = (old.plan || []).find(x => x.gid === p.gid && old.done[x.slot]); if (o) done[p.slot] = old.done[o.slot]; });
      T.days[k] = { pv: PLAN_V, plan, done, stamp: !!(old && old.stamp), stampShown: !!(old && old.stampShown) };
      if (plan.length && plan.every(p => done[p.slot])) T.days[k].stamp = true;
      tdSave();
    }
    return { k, day: T.days[k] };
  }
  function labelOf(p) {
    const g = game(p.gid) || {}, u = MATH_UNITS.find(x => x.id === p.gid), oi = /^ort(\d+)$/.exec(p.gid);
    if (p.again) return [u ? u.name : g.name || '', '배웠던 방을 한 번 더 만나요'];
    if (p.gid === 'hjday') return [`한자 2글자: ${(p.chars || []).join(' ')}`, lvOf((p.chars || [])[0]) + '글자가 생긴 까닭부터 · 뜻 · 소리 · 쓰기'];
    if (u) return [u.name, p.rev ? '복습 · 지난 방 다시' : '수학 · 오늘 나갈 방'];
    if (oi) { const b = ORT[+oi[1] - 1]; return [b.t, p.rev ? `영어 책 다시 읽기 · ${b.k}` : `영어 책 읽기 · ${b.k}`]; }
    if (p.rev) return [g.name || '', '복습 · 한 번 더'];
    if (oi) { const b = ORT[+oi[1] - 1]; return [b.t, `영어 책 읽기 · ${b.k}`]; }
    if (p.gid === 'farm') return [g.name, '마리 수 세기 연습'];
    if (p.gid === 'clock') return [g.name, '시계 읽기 연습'];
    if (p.gid === 'think') return ['오늘의 생각', ((p.topic && THINK.find(x => x.id === p.topic)) || topicFor(new Date())).title];
    return [g.name || '', g.desc || ''];
  }
  const doneCount = day => day.plan.filter(p => day.done[p.slot]).length;
  /* ---------- 아빠 진도판에 넘겨 줄 것: 날짜별 할 일과 과목별 진도 ---------- */
  const subjOfSlot = slot => SUBJ.find(x => slot.startsWith(x.k)) || SUBJ[0];
  window.tdPlanLog = (days = 14) => {
    today();
    const out = [], d = new Date();
    for (let i = 0; i < days; i++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - i), k = keyOf(x), day = T.days[k];
      if (!day || !day.plan || !day.plan.length) continue;
      out.push({ k, w: WEEK[x.getDay()], stamp: !!day.stamp, items: day.plan.map(p => { const s = subjOfSlot(p.slot), l = labelOf(p); return { subj: s.n, ic: s.ic, c: s.c, name: l[0], sub: l[1], gid: p.gid, done: !!day.done[p.slot], rev: !!p.rev }; }) });
    }
    return out;
  };
  window.tdProgress = () => {
    const nm = id => { const g = game(id), u = MATH_UNITS.find(x => x.id === id), oi = /^ort(\d+)$/.exec(id); return u ? u.name : oi ? ORT[+oi[1] - 1].t : g ? g.name : id; };
    const row = (k, n, c) => { const seq = SEQ[k](), done = seq.filter(id => seqDone(k, seq, id)).length, nx = seq.find(id => !seqDone(k, seq, id)); return { n, c, done, tot: seq.length, next: nx ? nm(nx) : '다 했어요 · 이제 복습' }; };
    const rows = [row('math', '수학', '#3a86ff'), row('eng', '영어', '#f2559a'), row('sci', '과학', '#14a88f'), row('kor', '국어', '#f08419')];
    if (typeof HJ !== 'undefined' && HJ.length) { const f = (T.hjNext || 0) % HJ.length; rows.push({ n: '한자', c: '#a8743c', done: Math.min(T.hjNext || 0, HJ.length), tot: HJ.length, next: `${lvOf(HJ[f].c)}${HJ[f].c} ${HJ[(f + 1) % HJ.length].c} (두 글자)` }); }
    return rows;
  };

  /* ---------- 아빠 모드 「시작 위치 바꾸기」(start.js)가 씀 ---------- */
  function fullName(id) {
    const u = MATH_UNITS.find(x => x.id === id), s = typeof SCI_UNITS !== 'undefined' && SCI_UNITS.find(x => x.id === id), o = /^ort(\d+)$/.exec(id), g = game(id);
    if (u) return `${u.g}학년 ${u.name}`;
    if (s) return `${s.g}학년 ${s.unit} · ${s.name}`;
    if (o && ORT[+o[1] - 1]) return `영어 책 ${o[1]} · ${ORT[+o[1] - 1].t}`;
    return g ? g.name : id;
  }
  window.tdName = fullName;
  // 오늘 할 일을 새 위치로 다시 정함(이미 한 칸은 그대로)
  const replan = () => { const d = T.days[keyOf(new Date())]; if (d) d.pv = 0; };
  window.tdStart = {
    subjects: [['math', '수학'], ['eng', '영어'], ['sci', '과학'], ['kor', '국어'], ['hanja', '한자']],
    items(k) {
      if (k === 'hanja') return HJ.map((x, i) => i).filter(i => i % 2 === 0).map(i => ({ id: i, n: `${lvOf(HJ[i].c)}${HJ[i].c} ${HJ[(i + 1) % HJ.length].c} (${i / 2 + 1}번째)`, done: i < T.hjNext }));
      const seq = SEQ[k](); return seq.map(id => ({ id, n: fullName(id), done: seqDone(k, seq, id) }));
    },
    cur(k) {
      if (k === 'hanja') return (T.hjNext || 0) % HJ.length;
      const seq = SEQ[k](); return seq.find(id => !seqDone(k, seq, id)) || seq[0];
    },
    isSet: k => !!T.from[k],
    set(k, v) {
      if (k === 'hanja') T.hjNext = +v;
      else T.from[k] = { id: v, at: Date.now() };
      replan(); tdSave();
    },
    reset(k) { delete T.from[k]; replan(); tdSave(); }
  };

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
    const msg = n === 0 ? `${S.name}, 오늘 할 일을 시작해 볼까?` : n < tot ? `${tot}개 중 <b style="color:#2a8fd8">${n}개</b> 했어요!` : '오늘 할 일을 다 했어요!';
    const sub = n === 0 ? '위에서부터 차례로 해요. 다 하면 도장을 받아요.' : n < tot ? `${tot - n}개 남았어요. 쉬었다 해도 괜찮아요.` : '도장을 받았어요. 이제 섬에서 자유롭게 놀아요!';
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
        <div class="td-foot-note">오늘 할 일만 끝내면 도장! 놀이는 놀이섬에서 마음껏 해요</div>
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
    if (window.pdOnToday) window.pdOnToday(); // 아빠가 보낸 칭찬 도장
  }
  function showStamp() {
    SFX.fanfare(); confetti(); vibrate([30, 40, 60]);
    modal(`<h3>🎉 오늘의 학습 끝!</h3><div class="td-stampbig">${stampSVG(true)}</div>
      <p style="text-align:center;font-size:22px;margin:8px 0">${S.name}, 오늘 할 일을 모두 했어요!<br>도장을 하나 받았어요. 지금까지 <b>${stampTotal()}개</b></p>
      <div class="row"><button class="bigbtn" data-close>좋아요! 👍</button></div>`);
    say(`${S.name}, 오늘의 학습을 모두 끝냈어요! 도장 쾅! 정말 멋져요!`);
  }

  /* ---------- 오늘 배운 생각 (활동이 끝난 뒤에만 보여 줌) ---------- */
  const HJ_C = '한자는 그림에서 시작된 글자가 많아요. 山(메 산)은 뾰족한 산봉우리 모양에서 왔어요.';
  const CONCEPT = {
    m111: '물건을 하나씩 짚으며 세면, 마지막에 센 수가 모두의 개수예요. 0은 하나도 없을 때 쓰는 수예요.',
    m112: '상자 모양은 평평한 면이 있어 잘 쌓이고, 공 모양은 둥글어서 잘 굴러요. 둥근기둥 모양은 눕히면 구르고 세우면 쌓을 수 있어요.',
    m113: '모으면 더하기(+), 덜어 내면 빼기(−)예요. 3과 2를 모으면 5, 5에서 2를 덜어 내면 3이에요.',
    m114: '길이나 높이를 견줄 때는 한쪽 끝을 똑같이 맞추고 봐요. 「더 길다」「더 무겁다」처럼 말해요.',
    m115: '10개씩 묶음이 몇 개, 낱개가 몇 개인지 보면 큰 수도 쉽게 세요. 10개씩 묶음 3개와 낱개 4개는 34예요.',
    m121: '10개씩 묶음이 10개면 100이에요. 99 바로 다음 수가 100이에요.',
    m122: '두 자리 수를 더하거나 뺄 때는 10개씩 묶음은 묶음끼리, 낱개는 낱개끼리 계산해요.',
    m123: '□, △, ○ 모양을 주변에서 찾아봐요. 시계의 짧은바늘은 「몇 시」, 긴바늘은 「몇 분」을 알려 줘요.',
    m124: '10을 먼저 만들면 계산이 쉬워요. 8 + 5는 8에 2를 더해 10을 만들고, 3을 더 더해서 13이에요.',
    m125: '모양이나 색, 수가 되풀이되는 부분을 찾으면 다음에 올 것을 알 수 있어요.',
    m126: '10을 거쳐서 빼면 쉬워요. 13 − 5는 13에서 3을 빼서 10, 다시 2를 빼서 8이에요.',
    farm: '여러 마리를 셀 때는 하나씩 짚거나 묶어서 세요. 닭은 다리가 2개, 소는 4개예요.',
    clock: '짧은바늘은 몇 시, 긴바늘은 몇 분을 알려 줘요. 긴바늘이 12를 가리키면 「정각」, 6을 가리키면 「30분」이에요.',
    ort: '책을 소리 내어 읽으면 단어의 소리와 뜻을 함께 기억해요. 그림을 보고 무슨 일이 생길지 먼저 생각해 보면 더 재미있어요.',
    ph1: '영어 단어는 소리 블록을 하나씩 이어서 읽어요. c, a, t 소리를 이으면 cat!',
    ph2: '단어 끝에 소리 나지 않는 e가 붙으면 앞의 모음이 자기 이름 소리를 내요. cap에 e가 붙으면 cape!',
    ph3: '두 글자가 짝이 되어 한 소리를 내기도 해요. see의 ee, moon의 oo처럼요.',
    sight: '책에 자주 나오는 단어를 보자마자 읽을 수 있으면 책 읽기가 훨씬 쉬워져요.',
    aneng: '그림과 소리를 함께 기억하면 영어 단어가 오래 남아요.',
    balloon: '소리를 듣고 알맞은 단어를 찾으면 듣기와 읽기를 함께 연습해요.',
    picword: '그림을 보고 단어를 떠올린 뒤 철자를 하나씩 맞춰 보면 쓰기도 잘하게 돼요.',
    bingo: '불러 주는 단어를 찾으려면 소리를 끝까지 잘 들어야 해요.',
    simon: 'Stand up, Sit down처럼 몸으로 따라 하면 영어 문장이 쉽게 익숙해져요.',
    convo: '영어로 물으면 영어로 대답해 봐요. 짧게 대답해도 괜찮아요.',
    sfloat: '물에 뜨는지는 크기만 보고 알 수 없어요. 같은 크기의 물보다 가벼우면 뜨고, 무거우면 가라앉아요. 쇠로 만든 배는 속이 비어 있어서 떠요.',
    smag: '자석은 철로 만든 물건을 끌어당겨요. 금속이라고 모두 붙지는 않아요. 같은 극끼리는 밀어내고, 다른 극끼리는 끌어당겨요.',
    ssun: '그림자는 해의 반대쪽에 생겨요. 해가 낮게 뜬 아침과 저녁에는 그림자가 길고, 해가 높이 뜬 한낮에는 짧아요.',
    slife: '동물은 자라면서 모습이 바뀌기도 해요. 나비는 알 → 애벌레 → 번데기 → 어른벌레로 자라요.',
    ssound: '소리는 물체가 떨릴 때 나요. 세게 쳐서 크게 떨리면 소리가 크고, 떨림을 막으면 소리도 멈춰요.',
    swx: '날씨에 따라 알맞은 옷과 물건이 달라요. 비가 오면 우산을, 햇볕이 뜨거우면 모자와 물을 챙겨요.',
    hread: '글자를 하나씩 소리 내어 읽고 문장 전체의 뜻을 생각하면, 머릿속에 그림이 떠올라요.',
    hblock: '자음과 모음이 만나 글자가 돼요. ㄱ과 ㅏ가 만나면 「가」예요.',
    hchain: '끝말잇기는 앞말의 끝 글자로 시작하는 말을 찾는 놀이예요. 아는 낱말이 많을수록 기차가 길어져요.',
    hmimic: '「멍멍」, 「깡충깡충」처럼 소리나 모양을 흉내 내는 말을 쓰면 말과 글이 생생해져요.',
    hbatchim: '받침은 쓰는 글자와 나는 소리가 다를 때가 있어요. 「꽃」은 [꼳]으로 소리 나요.',
    hspell: '소리가 같아도 뜻에 따라 글자가 달라요. 「같다」와 「갔다」처럼 낱말의 뜻을 생각하며 써요.',
    hjcard: HJ_C, hjmatch: HJ_C, hjbingo: HJ_C,
    hjday: '한자는 그림이나 표시에서 시작된 글자가 많아요. 소리만 빌려 쓴 글자도 있어요. 글자가 생긴 까닭을 알면 뜻이 오래 기억나요.',
    hjtrace: '한자는 정해진 순서(획순)대로 쓰면 바르게 쓸 수 있어요. 보통 위에서 아래로, 왼쪽에서 오른쪽으로 써요.',
    think: '생각은 사람마다 달라도 괜찮아요. 까닭을 말하고 다른 사람의 생각을 들으면 내 생각이 더 넓어져요.',
  };
  const conceptOf = gid => CONCEPT[gid] || (window.MORE_CONCEPT || {})[gid] || (window.SCI12_CONCEPT || {})[gid] || (/^ort\d+$/.test(gid) ? CONCEPT.ort : null);
  /* ---------- 게임이 끝나면 그 칸에 「했어요」 ---------- */
  const _finish = finishGame;
  finishGame = function (right, total, opt) {
    const g = typeof G !== 'undefined' && G ? G.game : null, c = cur;
    const now = today().day; // 끝냄 표시 전에 오늘 할 일을 먼저 정해 둠
    _finish.apply(this, arguments);
    const cc = g && conceptOf(g.id), pp = $('#ovp'), sb = pp && $('.starbig', pp);
    if (cc && sb) sb.insertAdjacentHTML('afterend', `<div class="td-concept"><b>🧠 오늘 배운 생각</b>${cc}</div>`);
    if (!g) return;
    T.clear[g.id] = T.clear[g.id] || Date.now();
    T.last[g.id] = Date.now();
    // 섬에서 했든 「오늘의 학습」에서 했든, 오늘 할 일에 있으면 ✅
    const mark = (day, p) => {
      if (day.done[p.slot]) return;
      day.done[p.slot] = Date.now();
      if (p.gid === 'hjday' && typeof p.from === 'number') T.hjNext = Math.max(T.hjNext || 0, p.from + 2);
    };
    let day = null;
    if (c && g.id === c.gid && T.days[c.k]) { day = T.days[c.k]; day.plan.filter(x => x.slot === c.slot).forEach(p => mark(day, p)); }
    else if (now.plan.some(p => p.gid === g.id)) { day = now; now.plan.filter(p => p.gid === g.id).forEach(p => mark(now, p)); }
    hideLockedNext(g);
    if (!day) { tdSave(); return; }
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
  openIsland = function () { cur = null; const r = _openIsland.apply(this, arguments); islandDecor(); return r; };
  const _openMap = openMap;
  openMap = function () { cur = null; const r = _openMap.apply(this, arguments); addMapBtn(); return r; };
  // 게임 안에서는 🏝️ 대신 📅 모양으로 보여 주기
  const _start = startGame;
  startGame = function (g) {
    // 새 수업은 「오늘의 학습」에서만 (주소 뒤 #방이름 점검 주소는 그대로 열림)
    if (g && isLesson(g.id) && !lessonOpen(g.id) && !(cur && cur.gid === g.id) && !location.hash.includes(g.id)) { lockedMsg(); return; }
    const r = _start.apply(this, arguments); backBtn.textContent = cur ? '📅' : '🏝️'; return r;
  };

  /* ---------- 새 수업은 「오늘의 학습」에서만, 섬에서는 배운 것 다시 하기 ---------- */
  const isLesson = id => /^ort\d+$/.test(id) || id === 'lenlab' || id === 'floatlab' || id === 'shadowlab' || (window.SWONDER_IDS || []).includes(id)
    || MATH_UNITS.some(u => u.id === id) || (typeof SCI_UNITS !== 'undefined' && SCI_UNITS.some(u => u.id === id));
  const lessonOpen = id => !!(S.set.unlockAll || cleared(id) || beforeStart(id));
  function lockedMsg() { SFX.locked(); toast('🔒 「오늘의 학습」에서 만나요', 2200); say('오늘의 학습에서 만나요!'); }
  window.lessonOpen = lessonOpen;
  window.tdIsLesson = isLesson;
  window.lessonLocked = lockedMsg;
  window.tdClearedAt = id => T.clear[id] || 0;
  // 끝낸 창의 「다음 방」은 아직 안 배운 방이면 감춤
  function hideLockedNext(g) {
    const b = $('#ovp #nextLv'); if (!b || !b.textContent.includes('다음 방')) return;
    const list = MATH_UNITS.some(u => u.id === g.id) ? MATH_UNITS : (typeof SCI_UNITS !== 'undefined' ? SCI_UNITS : []);
    const i = list.findIndex(u => u.id === g.id), nx = list[i + 1];
    if (i >= 0 && nx && !lessonOpen(nx.id)) { b.closest('.row').hidden = true; b.closest('.row').style.display = 'none'; const a = $('#ovp #again'); if (a) a.classList.remove('alt'); }
  }
  // 한자 섬: 「오늘의 학습」에서 다 배운 묶음만 열림(아는 한자 복습은 늘 열림)
  const hjStageDone = st => { let last = -1; HJ.forEach((x, i) => { if (x.st === st) last = i; }); return last < (T.hjNext || 0); };
  if (typeof levelPick === 'function') {
    const _lp = levelPick;
    levelPick = function (title, levels) {
      const r = _lp.apply(this, arguments);
      if (typeof G !== 'undefined' && G && G.game && G.game.isl === 'hanja' && !S.set.unlockAll && levels.length === HJ_STAGES.length) {
        $$('.lvlrow .lvl', G.body).forEach((b, i) => {
          if (i === 0 || hjStageDone(i)) return;
          b.classList.add('lk-lvl'); b.insertAdjacentHTML('afterbegin', '🔒 '); b.onclick = lockedMsg;
        });
      }
      return r;
    };
  }

  /* ---------- 지도 위 버튼 ---------- */
  function addMapBtn() {
    const hud = $('#map .hud'); if (!hud) return;
    let b = $('#btnToday', hud);
    if (!b) { b = h(`<button class="today-btn" id="btnToday">📅 <span class="lb">오늘의 학습</span> <b></b></button>`); hud.insertBefore(b, $('.spacer', hud)); b.onclick = () => { SFX.warpIn(); openToday(); }; }
    const { day } = today(); $('b', b).textContent = `${doneCount(day)}/${day.plan.length}`;
  }

  /* ---------- 섬 안 화면: 오늘의 학습 버튼, 옆으로 더 있다는 표시 ---------- */
  function islandDecor() {
    const top = $('#island .top'); if (!top) return;
    let b = $('.td-isl-today', top);
    if (!b) { b = h(`<button class="td-isl-today">📅 <span class="lb">오늘의 학습</span> <b></b></button>`); top.appendChild(b); b.onclick = () => { SFX.warpIn(); openToday(); }; }
    const { day } = today(); $('b', b).textContent = `${doneCount(day)}/${day.plan.length}`;
    const scr = $('#island'), sp = $('#islStage'); if (!sp) return;
    let cl = $('.spath-cue.l', scr), cr = $('.spath-cue.r', scr);
    if (!cr) { cl = h('<div class="spath-cue l" aria-hidden="true">◀</div>'); cr = h('<div class="spath-cue r" aria-hidden="true">▶</div>'); scr.appendChild(cl); scr.appendChild(cr); sp.addEventListener('scroll', cue, { passive: true }); addEventListener('resize', () => setTimeout(cue, 250)); }
    cue();
  }
  function cue() {
    const sp = $('#islStage'), scr = $('#island'); if (!sp || !scr) return;
    const cl = $('.spath-cue.l', scr), cr = $('.spath-cue.r', scr); if (!cl) return;
    const horiz = !!(sp._st && sp._st.horiz) && sp.scrollWidth > sp.clientWidth + 8;
    cl.classList.toggle('off', !horiz || sp.scrollLeft < 20);
    cr.classList.toggle('off', !horiz || sp.scrollLeft + sp.clientWidth > sp.scrollWidth - 20);
  }
  /* ---------- 처음 고른 뒤에도 오늘의 학습으로 ---------- */
  const _cs = openCharSelect;
  openCharSelect = function () {
    const r = _cs.apply(this, arguments); const ok = $('#charok'), f = ok.onclick;
    ok.onclick = function (e) { f.call(this, e); openToday({ quiet: true }); };
    return r;
  };

  /* ---------- 녹음 저장 (IndexedDB) ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-think', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  function recPut(id, blob) { return recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false); }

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
  /* 토론 주제: 날마다 하나씩 돌아가며 (정답 없음) */
  const K3 = ['👧', '🧒', '👦'];
  const more = (id, title, story, opts, voices, talk, scene) => THINK.push({ id, title, story, opts: opts.map(([i, t], k) => ({ id: 'o' + k, i, t })).concat([{ id: 'other', i: '💡', t: '다른 방법이 있어요' }]), voices: voices.map(([n, s], k) => ({ who: K3[k], n, s })), talk, scene });
  more('cookie', '마지막 쿠키 하나, 누가 먹을까요?', '접시에 쿠키가 <b>딱 하나</b> 남았어요. 나도 먹고 싶고 동생도 먹고 싶대요. 어떻게 하면 좋을까요?',
    [['✂️', '반으로 나눠 먹어요'], ['🎁', '동생에게 양보해요'], ['✊', '가위바위보로 정해요']],
    [['지우', '반으로 나누면 둘 다 먹을 수 있어서 좋아. 그런데 반쪽이 크기가 다르면 다툴 수도 있어.'], ['하준', '동생에게 주면 동생이 정말 기뻐할 거야. 그런데 나도 먹고 싶은 마음은 어떡하지?'], ['서아', '가위바위보는 공평하게 정할 수 있어. 그런데 진 사람은 하나도 못 먹어.']],
    ['왜 그 방법이 좋다고 생각했어?', '동생은 어떤 마음일까?', '둘 다 기분 좋은 방법이 또 있을까?'],
    { bg: ['#fff3d6', '#ffe1b0'], items: [['🍽️', 280, 190, 120], ['🍪', 280, 168, 54], ['🧒', 110, 250, 70], ['👶', 450, 250, 70]], labels: [['나도 먹고 싶어!', 110, 150], ['나도!', 450, 150]] });
  more('pet', '우리 반에서 무엇을 키울까요?', '선생님이 우리 반에서 <b>하나</b>를 함께 키워 보자고 하셨어요. 무엇을 키우면 좋을까요?',
    [['🐠', '물고기를 키워요'], ['🐹', '햄스터를 키워요'], ['🌱', '강낭콩을 심어 키워요']],
    [['도윤', '물고기는 조용하고 보기만 해도 재미있어. 그런데 물을 자주 갈아 줘야 해.'], ['하은', '햄스터는 귀엽고 만질 수 있어. 그런데 주말에는 누가 밥을 줘?'], ['민준', '강낭콩은 쑥쑥 자라는 걸 볼 수 있어. 그런데 움직이지 않아서 심심할 수도 있어.']],
    ['그걸 고른 까닭은 뭐야?', '키우는 동물이나 식물은 무엇이 필요할까?', '주말이나 방학에는 어떻게 돌보면 좋을까?'],
    { bg: ['#e3f6ff', '#c8ecd0'], items: [['🐠', 130, 140, 80], ['🐹', 280, 140, 80], ['🌱', 430, 140, 80]], labels: [['물고기', 130, 222], ['햄스터', 280, 222], ['강낭콩', 430, 222]] });
  more('video', '가족이 함께 볼 영상, 어떻게 고를까요?', '저녁에 가족이 함께 영상을 <b>하나</b> 보기로 했어요. 그런데 모두 보고 싶은 게 달라요. 어떻게 정할까요?',
    [['🔄', '날마다 돌아가며 골라요'], ['✋', '손을 들어 많은 쪽으로 해요'], ['🧩', '영상 대신 다 같이 놀이를 해요']],
    [['서준', '돌아가며 고르면 모두 한 번씩 고를 수 있어. 그런데 내 차례까지 기다려야 해.'], ['지우', '손을 들어 정하면 빨리 정할 수 있어. 그런데 적은 쪽 사람은 계속 못 볼 수도 있어.'], ['하준', '다 같이 놀이를 하면 싸우지 않아. 그런데 영상을 보고 싶은 사람은 아쉬워.']],
    ['왜 그 방법이 공평하다고 생각했어?', '내 뜻대로 안 될 때 어떤 마음이 들어?', '우리 가족에게 가장 맞는 방법은 뭘까?'],
    { bg: ['#ece6ff', '#d9d0ff'], items: [['📺', 280, 120, 110], ['👨', 120, 240, 60], ['👩', 210, 246, 60], ['🧒', 350, 246, 60], ['👶', 440, 244, 56]], labels: [] });
  more('snack', '소풍 간식, 무엇을 싸 갈까요?', '내일은 즐거운 소풍날이에요. 간식을 <b>한 가지</b>만 싸 갈 수 있대요. 무엇을 싸 갈까요?',
    [['🍎', '과일을 싸 가요'], ['🍫', '좋아하는 과자를 싸 가요'], ['🍙', '배부른 주먹밥을 싸 가요']],
    [['하은', '과일은 몸에 좋고 시원해. 그런데 들고 다니다가 물러질 수도 있어.'], ['민준', '과자는 정말 맛있고 친구랑 나눠 먹기 좋아. 그런데 많이 먹으면 이가 썩을 수도 있어.'], ['서아', '주먹밥은 배가 든든해. 그런데 간식이라는 느낌이 덜 들 수도 있어.']],
    ['그 간식을 고른 까닭은 뭐야?', '몸에 좋은 것과 먹고 싶은 것이 다를 때는 어떻게 할까?', '친구와 나눠 먹는다면 무엇이 좋을까?'],
    { bg: ['#e9f9e3', '#cdeebf'], items: [['🧺', 280, 200, 110], ['🍎', 120, 180, 66], ['🍫', 440, 180, 66], ['🍙', 280, 120, 56]], labels: [] });
  more('run', '쉬는 시간, 교실에서 뛰어도 될까요?', '비가 와서 쉬는 시간에 밖에 못 나가요. 친구들이 교실에서 <b>술래잡기</b>를 하고 싶대요. 어떻게 생각해요?',
    [['🙅', '교실에서는 뛰면 안 돼요'], ['🐢', '천천히 걸으면서 해요'], ['📍', '정한 곳에서만 해요']],
    [['도윤', '교실에서 뛰면 책상에 부딪혀 다칠 수 있어. 그런데 쉬는 시간이 너무 심심해.'], ['지우', '천천히 걸으면서 하면 덜 위험해. 그런데 신이 나면 어느새 뛰게 될지도 몰라.'], ['하준', '교실 뒤쪽 넓은 곳에서만 하면 괜찮을 것 같아. 그런데 거기 있는 친구는 불편할 수도 있어.']],
    ['그렇게 생각한 까닭은 뭐야?', '규칙은 왜 있는 걸까?', '비 오는 날 교실에서 할 수 있는 재미있는 놀이는 뭐가 있을까?'],
    { bg: ['#e4efff', '#cddff7'], items: [['🌧️', 120, 110, 70], ['🏫', 280, 175, 120], ['🏃', 450, 240, 66], ['🪑', 360, 258, 46]], labels: [] });
  more('gift', '친구 생일 선물, 무엇이 좋을까요?', '다음 주는 단짝 친구 생일이에요. 선물을 준비하고 싶어요. 어떤 선물이 좋을까요?',
    [['✏️', '직접 만든 카드를 줘요'], ['🧸', '가게에서 산 장난감을 줘요'], ['🎵', '생일 노래를 불러 줘요']],
    [['서준', '직접 만든 카드는 내 마음이 담겨 있어. 그런데 만드는 데 시간이 오래 걸려.'], ['하은', '장난감은 친구가 바로 갖고 놀 수 있어. 그런데 친구가 이미 갖고 있으면 어떡하지?'], ['민준', '노래는 돈이 들지 않고 모두 즐거워. 그런데 부끄러울 수도 있어.']],
    ['그 선물을 고른 까닭은 뭐야?', '선물을 받을 때 가장 기쁜 건 뭘까?', '친구가 좋아하는 것을 어떻게 알 수 있을까?'],
    { bg: ['#ffe9f1', '#ffd3e3'], items: [['🎂', 280, 190, 110], ['🎁', 120, 220, 70], ['💌', 440, 215, 66], ['🎈', 450, 110, 56], ['🎈', 110, 110, 50]], labels: [] });
  more('zoo', '동물원은 꼭 있어야 할까요?', '동물원에 가면 여러 동물을 가까이서 볼 수 있어요. 그런데 동물들은 원래 넓은 곳에서 살아요. 동물원은 꼭 있어야 할까요?',
    [['🦁', '있어야 해요'], ['🌳', '없어도 돼요'], ['🏞️', '아주 넓고 좋은 곳이면 괜찮아요']],
    [['지우', '동물원이 있으면 동물을 직접 보고 배울 수 있어. 다친 동물을 돌봐 주기도 해. 그런데 우리 안이 좁으면 동물이 답답할 거야.'], ['도윤', '동물은 숲이나 바다처럼 넓은 곳에서 살아야 행복할 것 같아. 그런데 그러면 동물을 볼 수 없잖아.'], ['서아', '넓고 자연이랑 비슷하게 만들면 괜찮을 것 같아. 그런데 그런 곳을 만들려면 돈과 땅이 많이 들어.']],
    ['왜 그렇게 생각했어?', '동물이 행복하려면 무엇이 필요할까?', '동물원에 가지 않고 동물을 알아볼 방법도 있을까?'],
    { bg: ['#fff6d8', '#e5f3c6'], items: [['🦁', 140, 180, 80], ['🐘', 300, 175, 90], ['🦒', 450, 165, 90], ['🌳', 70, 250, 50], ['🌳', 500, 255, 50]], labels: [] });
  more('trash', '공원 쓰레기통, 많을까 없을까?', '우리 동네 공원에 쓰레기가 많아요. 쓰레기통을 <b>더 많이</b> 놓자는 사람도 있고, 아예 <b>없애고</b> 각자 집에 가져가자는 사람도 있어요.',
    [['🗑️', '쓰레기통을 더 많이 놓아요'], ['🎒', '없애고 각자 가져가요'], ['📍', '입구에만 몇 개 놓아요']],
    [['하준', '쓰레기통이 많으면 바로 버릴 수 있어서 편해. 그런데 쓰레기통이 넘치면 더 지저분해질 수도 있어.'], ['하은', '각자 가져가면 쓰레기를 덜 만들게 될 거야. 그런데 가방에 넣기 싫은 사람도 있어.'], ['민준', '입구에만 놓으면 나갈 때 버리면 돼. 그런데 공원 안에서는 들고 다녀야 해.']],
    ['그 방법을 고른 까닭은 뭐야?', '쓰레기를 처음부터 줄이려면 어떻게 할까?', '공원을 깨끗하게 쓰려면 우리는 무엇을 할 수 있을까?'],
    { bg: ['#e2f7ea', '#bfe8c8'], items: [['🌳', 110, 170, 90], ['🗑️', 280, 210, 80], ['🌳', 450, 170, 90], ['🍂', 200, 262, 34], ['🧃', 360, 262, 34]], labels: [] });
  more('phone', '어린이도 휴대폰이 있어야 할까요?', '친구 중에 휴대폰이 있는 친구도 있고, 없는 친구도 있어요. 1학년 어린이도 휴대폰이 있어야 할까요?',
    [['📱', '있어야 해요'], ['🙅', '아직 없어도 돼요'], ['⏰', '필요할 때만 잠깐 써요']],
    [['서아', '휴대폰이 있으면 엄마 아빠랑 바로 연락할 수 있어서 안심돼. 그런데 게임만 하게 될까 봐 걱정이야.'], ['서준', '휴대폰이 없으면 친구랑 더 많이 뛰어놀 수 있어. 그런데 급할 때 연락하기 어려워.'], ['지우', '필요할 때만 쓰면 좋을 것 같아. 그런데 언제가 필요할 때인지 정하기가 어려워.']],
    ['왜 그렇게 생각했어?', '휴대폰이 있으면 좋은 점과 걱정되는 점은 뭘까?', '우리 집 휴대폰 약속을 정한다면 무엇을 넣을까?'],
    { bg: ['#eef2ff', '#dbe3ff'], items: [['📱', 280, 175, 120], ['❓', 140, 150, 60], ['❓', 420, 150, 60], ['🧒', 280, 262, 44]], labels: [] });
  more('robot', '집안일 로봇이 생긴다면?', '무엇이든 해 주는 <b>집안일 로봇</b>이 우리 집에 왔어요. 방 정리도, 설거지도 다 할 수 있대요. 어떻게 하면 좋을까요?',
    [['🤖', '다 로봇에게 맡겨요'], ['🙋', '내 일은 내가 해요'], ['🤝', '어려운 일만 맡겨요']],
    [['민준', '로봇이 다 해 주면 놀 시간이 많아져. 그런데 나 혼자서는 아무것도 못 하게 될까 봐 걱정이야.'], ['하은', '내 방은 내가 정리하면 뿌듯해. 그런데 로봇이 있는데 힘들게 할 필요가 있을까?'], ['도윤', '무거운 것이나 위험한 일만 맡기면 좋겠어. 그런데 어디까지가 어려운 일인지 헷갈려.']],
    ['그렇게 고른 까닭은 뭐야?', '스스로 할 때 좋은 점은 뭘까?', '로봇이 있어도 꼭 내가 하고 싶은 일은 뭐야?'],
    { bg: ['#e8f7ff', '#d2eefc'], items: [['🤖', 280, 175, 120], ['🧹', 130, 220, 66], ['🍽️', 430, 220, 66], ['🧸', 140, 120, 44]], labels: [] });
  more('tag', '술래잡기, 동생은 봐줘야 할까요?', '친구들과 술래잡기를 하는데 <b>어린 동생</b>도 같이 하고 싶대요. 동생은 아직 빨리 못 달려요. 어떻게 할까요?',
    [['🤗', '동생은 조금 봐줘요'], ['⚖️', '모두 똑같은 규칙으로 해요'], ['🧩', '동생에게만 쉬운 규칙을 정해요']],
    [['서준', '봐주면 동생도 즐겁게 놀 수 있어. 그런데 너무 봐주면 동생이 재미없어할 수도 있어.'], ['서아', '똑같이 해야 공평해. 그런데 동생은 계속 술래만 할 수도 있어.'], ['하준', '동생은 잡히면 한 번 더 기회를 주면 어때? 그런데 다른 친구들이 불공평하다고 할 수도 있어.']],
    ['그 방법을 고른 까닭은 뭐야?', '공평하다는 건 무엇일까?', '나이가 다른 친구랑 모두 즐겁게 노는 방법은 뭘까?'],
    { bg: ['#fff1e0', '#ffe0bf'], items: [['🏃', 150, 220, 80], ['🧒', 300, 225, 72], ['👶', 440, 240, 60], ['💨', 220, 220, 40]], labels: [['잡아라!', 150, 140]] });
  function sceneSVG(tp) {
    if (!tp.scene) return swingScene();
    const sc = tp.scene, gid = 'thbg' + tp.id;
    return `<svg class="th-scene" viewBox="0 0 560 300" aria-label="${tp.title}" style="background:none">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc.bg[0]}"/><stop offset="1" stop-color="${sc.bg[1]}"/></linearGradient></defs>
      <rect x="0" y="0" width="560" height="300" rx="22" fill="url(#${gid})"/>
      <ellipse cx="280" cy="282" rx="250" ry="14" fill="#000" opacity=".05"/>
      ${sc.items.map(([e, x, y, s]) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central">${e}</text>`).join('')}
      <g font-family="Jua,sans-serif" font-size="18" fill="#5b4a8a" text-anchor="middle">${(sc.labels || []).map(([t, x, y]) => `<text x="${x}" y="${y}">${t}</text>`).join('')}</g>
    </svg>`;
  }
  window.tdTopic = id => THINK.find(x => x.id === id); // 아빠 진도판이 씀
  function topicFor(d) { return THINK[Math.floor((dayNo(d) + 3) / 7) % THINK.length]; }
  function todayTopic() { const { day } = today(), p = day.plan.find(x => x.slot === 'think1'); return (p && THINK.find(x => x.id === p.topic)) || topicFor(new Date()); }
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
    start() { runThink(todayTopic()); },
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
      body.innerHTML = `<div class="th-wrap">${sceneSVG(tp)}<div class="th-story">${tp.story}</div><div class="row"><button class="bigbtn" id="thGo" style="font-size:24px">내 생각은? 🤔</button></div></div>`;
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

  /* =========================================================
     과학: 소리 탐정 — 소리가 날 때 물체는 떨려요 (1학년)
     예상 → 세 가지로 쳐 보기(누른 뒤에만 결과, 결과는 아래에 쌓임) → 비교 → 생활에 적용
     ========================================================= */
  const SND = [
    { k: 'soft', n: '살살 치기', i: '🤏', amp: 1, vol: .12, dur: .5, res: '쌀알이 조금 튀어요', snd: '소리가 작아요' },
    { k: 'hard', n: '세게 치기', i: '💪', amp: 3, vol: .45, dur: .7, res: '쌀알이 높이 튀어요', snd: '소리가 커요' },
    { k: 'hold', n: '손으로 누르고 치기', i: '✋', amp: .15, vol: .1, dur: .07, res: '쌀알이 거의 안 움직여요', snd: '소리가 금방 멈춰요' },
  ];
  function drumSVG(mini) {
    const grains = [[-46, -2], [-28, 3], [-10, -4], [8, 2], [26, -3], [44, 1], [-18, 8], [18, 9], [36, -8], [-36, -8]];
    return `<svg class="snd-drum ${mini ? 'mini' : ''}" viewBox="0 0 240 200" aria-hidden="true">
      <ellipse cx="120" cy="182" rx="86" ry="10" fill="#000" opacity=".07"/>
      <path d="M38 78 L38 150 Q120 192 202 150 L202 78 Z" fill="#e85d4a"/>
      <path d="M38 150 Q120 192 202 150 L202 160 Q120 202 38 160 Z" fill="#c9442f"/>
      <g stroke="#ffd36e" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M44 86 L76 160 L108 92 L140 166 L172 92 L198 152"/></g>
      <path d="M34 78 Q120 116 206 78 L206 88 Q120 126 34 88 Z" fill="#8a5a2b"/>
      <g class="snd-skin"><ellipse cx="120" cy="78" rx="86" ry="22" fill="#fbf3e2" stroke="#8a5a2b" stroke-width="5"/>
        ${grains.map(([x, y], i) => `<ellipse class="snd-g" style="--d:${(i % 4) * .04}s" cx="${120 + x}" cy="${76 + y * .6}" rx="4.2" ry="2.6" fill="#fff" stroke="#c9b89a" stroke-width="1.2"/>`).join('')}</g>
    </svg>`;
  }
  regGame({
    id: 'ssound', isl: 'sci', name: '소리 탐정', icon: '🥁', color: '#ffe8e0', desc: '소리가 날 때 북은 어떻게 될까?', need: 4,
    start() { runSound(); },
  });
  window.SSOUND_ART = () => drumSVG();
  function runSound() {
    const my = G, body = my.body; let right = 0, total = 0;
    const alive = () => my.alive && G === my;
    const s1 = () => {
      setProg(0, 4);
      body.innerHTML = `<div class="th-wrap"><div class="snd-stage">${drumSVG()}</div><div class="th-story">북을 치면 「둥!」 소리가 나요.<br>소리가 날 때 <b>북의 가죽</b>은 어떻게 되고 있을까요?</div>
        <div class="th-opts" id="sPred"><button class="th-opt" data-v="still"><i>🧱</i><span>가만히 있어요</span></button><button class="th-opt" data-v="shake"><i>〰️</i><span>바르르 떨려요</span></button><button class="th-opt" data-v="idk"><i>🤔</i><span>잘 모르겠어요</span></button></div>
        <div class="th-note">정답이 아니어도 괜찮아요. 내 생각을 골라요!</div></div>`;
      const tx = '북을 치면 둥 소리가 나요. 소리가 날 때 북의 가죽은 어떻게 되고 있을까요?'; say(tx); setRepeat(() => say(tx));
      $$('#sPred .th-opt', body).forEach(b => b.onclick = () => { SFX.pop(); b.classList.add('sel'); setTimeout(() => alive() && s2(), 500); });
    };
    // 2) 실험: 세 가지로 쳐 보고 결과를 아래에 쌓기
    const s2 = () => {
      setProg(1, 4);
      const w = h(`<div class="th-wrap"><div class="qprompt">북 위에 쌀알을 올려 두었어요. 세 가지로 쳐 봐요!</div>
        <div class="snd-stage" id="sStage">${drumSVG()}</div>
        <div class="snd-btns">${SND.map(x => `<button class="bigbtn alt" data-k="${x.k}" style="font-size:20px">${x.i} ${x.n}</button>`).join('')}</div>
        <div class="snd-res" id="sRes"><div class="snd-empty">버튼을 누르면 결과가 여기에 쌓여요</div></div></div>`);
      const done = new Set(), nb = h(`<div class="row"><button class="bigbtn" disabled style="font-size:24px">결과 비교하기 ▶</button></div>`); w.appendChild(nb);
      const stage = $('#sStage', w), res = $('#sRes', w);
      $$('.snd-btns button', w).forEach(b => b.onclick = () => {
        const x = SND.find(s => s.k === b.dataset.k), svg = $('svg', stage);
        svg.style.setProperty('--amp', x.amp); svg.classList.remove('hit'); void svg.getBoundingClientRect(); svg.classList.add('hit');
        tone(98, x.dur, 'triangle', x.vol); tone(147, x.dur * .8, 'sine', x.vol * .5); noise(Math.min(.12, x.dur), x.vol * .6, 400, 0, .8, 'lowpass'); vibrate(x.k === 'hard' ? 60 : 15);
        if (!done.has(x.k)) {
          done.add(x.k); $('.snd-empty', res) && $('.snd-empty', res).remove();
          res.appendChild(h(`<div class="snd-card"><b>${x.i} ${x.n}</b><span>${x.res}</span><span>${x.snd}</span></div>`));
          say(`${x.n}! ${x.res}. ${x.snd}.`);
        }
        if (done.size === SND.length) $('button', nb).disabled = false;
      });
      $('button', nb).onclick = () => { if ($('button', nb).disabled) return; SFX.pop(); s3(); };
      body.innerHTML = ''; body.appendChild(w);
      say('북 위에 쌀알을 올려 두었어요. 세 가지로 쳐 봐요!'); setRepeat(() => say('세 가지로 쳐 봐요!'));
    };
    // 3) 비교 질문 (결과를 보면서)
    const ask = (q, opts, ans, hint, why, next) => {
      const w = h(`<div class="th-wrap"><div class="qprompt">${q}</div><div class="snd-res">${SND.map(x => `<div class="snd-card"><b>${x.i} ${x.n}</b><span>${x.res}</span><span>${x.snd}</span></div>`).join('')}</div>
        <div class="th-opts">${opts.map(o => `<button class="th-opt" data-v="${o}"><span>${o}</span></button>`).join('')}</div><div class="mhint-area"></div></div>`);
      let first = true; total++;
      $$('.th-opt', w).forEach(b => b.onclick = () => {
        if (b.dataset.v === ans) {
          if (first) right++; b.classList.add('sel'); SFX.ok(); $$('.th-opt', w).forEach(x => x.onclick = null);
          $('.mhint-area', w).innerHTML = `<div class="mhint">🔬 ${why}</div>`; say(why);
          const nb = h(`<div class="row"><button class="bigbtn" style="font-size:24px">다음 ▶</button></div>`); w.appendChild(nb); $('button', nb).onclick = () => { SFX.pop(); next(); };
        } else { first = false; SFX.no(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 600); $('.mhint-area', w).innerHTML = `<div class="mhint mis">🤔 ${hint}</div>`; say(hint); }
      });
      body.innerHTML = ''; body.appendChild(w); const tq = q.replace(/<[^>]+>/g, ''); say(tq); setRepeat(() => say(tq));
    };
    const s3 = () => { setProg(2, 4); ask('세게 칠수록 쌀알은 어떻게 됐나요?', ['더 높이 튀었어요', '덜 튀었어요', '똑같았어요'], '더 높이 튀었어요', '살살 칠 때와 세게 칠 때 쌀알을 비교해 봐요.', '세게 치면 북이 더 크게 떨려서 쌀알이 높이 튀고, 소리도 커져요.', s3b); };
    const s3b = () => ask('손으로 눌러서 떨리지 못하게 하면 소리는 어떻게 됐나요?', ['금방 멈췄어요', '더 커졌어요', '그대로였어요'], '금방 멈췄어요', '손으로 누르고 칠 때 결과를 다시 봐요.', '떨림을 막으면 소리도 멈춰요. 소리는 물체가 떨릴 때 나요.', s4);
    // 4) 새 상황에 적용
    const s4 = () => { setProg(3, 4); ask('목에 손을 살짝 대고 「아~」 소리를 내면 손에 무엇이 느껴질까요?', ['바르르 떨림', '아무것도 없어요', '차가운 바람'], '바르르 떨림', '북이 소리를 낼 때 어땠는지 떠올려 봐요.', '목 안에서도 떨림이 생겨서 목소리가 나요. 지금 직접 손을 대고 「아~」 해 봐요!', () => { setProg(4, 4); finishGame(right, total, { title: '🥁 소리 탐정 성공!' }); }); };
    s1();
  }
  /* =========================================================
     국어: 문장 읽기 탐정 — 문장을 스스로 읽고 알맞은 그림 고르기 (1학년)
     문장은 읽어 주지 않음. 틀리면 그때 들려줘요(비계).
     ========================================================= */
  const HREAD = [
    ['빨간 사과가 두 개 있어요.', '🍎🍎', ['🍎🍎🍎', '🍏🍏']],
    ['강아지가 공을 가지고 놀아요.', '🐶⚽', ['🐱⚽', '🐶🦴']],
    ['노란 별이 세 개 반짝여요.', '⭐⭐⭐', ['⭐⭐', '🌙🌙🌙']],
    ['고양이가 물고기를 먹어요.', '🐱🐟', ['🐶🐟', '🐱🥛']],
    ['비가 와서 우산을 써요.', '🌧️☂️', ['☀️☂️', '🌧️🧢']],
    ['토끼가 당근을 먹어요.', '🐰🥕', ['🐰🍎', '🐻🥕']],
    ['나비가 꽃에 앉아 있어요.', '🦋🌸', ['🐝🌸', '🦋🍃']],
    ['눈이 와서 눈사람을 만들어요.', '❄️⛄', ['☀️🏖️', '🌧️☂️']],
    ['아기가 우유를 마셔요.', '👶🍼', ['👶🍰', '🐱🍼']],
    ['자동차가 두 대 있어요.', '🚗🚗', ['🚗', '🚌🚌']],
    ['곰이 꿀을 먹어요.', '🐻🍯', ['🐼🍯', '🐻🍌']],
    ['기차가 칙칙폭폭 달려요.', '🚂', ['✈️', '🚢']],
    ['공 세 개가 있어요.', '⚽⚽⚽', ['⚽⚽', '🏀🏀🏀']],
    ['닭이 알을 낳았어요.', '🐔🥚', ['🐔🌽', '🦆🥚']],
    ['밤하늘에 달이 떴어요.', '🌙', ['☀️', '🌈']],
    ['원숭이가 바나나를 먹어요.', '🐵🍌', ['🐵🍎', '🐘🍌']],
  ];
  regGame({
    id: 'hread', isl: 'han', name: '문장 읽기 탐정', icon: '📖', color: '#e7f3ff', desc: '문장을 읽고 알맞은 그림 찾기', need: 0,
    start() {
      const pool = shuffle(HREAD.slice());
      engIntro('📖', '이번에는 <b>내가 읽는</b> 차례예요! 문장을 소리 내어 읽고, 문장과 꼭 맞는 그림을 찾아봐요. 어려우면 틀려도 괜찮아요. 그때 들려줄게요.', '읽어 볼게요! 📖', () => {
        runQuiz({
          n: 8, gen(i) {
            const [t, a, d] = pool[i];
            return {
              prompt: '문장을 읽고 알맞은 그림을 골라요',
              visual: `<div class="hr-sent">${t}</div>`,
              choices: shuffle([a, ...d]), answer: a,
              label: o => `<span class="hr-pic">${o}</span>`,
              onWrong: () => setTimeout(() => say(`잘 들어 봐요. ${t}`), 700),
              wait: 1300,
            };
          },
        });
      });
    },
  });
  /* ---------- 시작: 캐릭터가 있으면 오늘의 학습부터 ---------- */
  window.openToday = openToday;
  if (S.char) openToday({ quiet: true }); else addMapBtn();
})();
