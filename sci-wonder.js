/* =========================================================
   과학 탑 1·2층 궁금방 (jaeverse 과학 박재국)
   짧은 과학 활동을 「왜? → 처음 생각(녹음) → 해 보기(원래 활동) → 지금 생각 → 내 말 설명(녹음)」으로 감쌈.
   · 1·2층 기준: 학년 용어·수치·공식 없음, 맞고 틀림을 말하지 않음
   · 기록은 과학 탑 방과 같은 곳: papa-play-sroom-v1, 녹음 IndexedDB papa-play-sroom
     → 아빠 진도판 녹음함·설명 확인·다시 만나기·저장/불러오기·시작 위치 바꾸기에 그대로 잡힘
   · 주소 뒤 #방이름-new 로 바로 열기(점검용)
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-sroom-v1';

  /* ---------- 방 정의 ----------
     q: 처음과 끝에 똑같이 묻는 「왜?」, opts: 아이가 떠올릴 만한 생각(정답 표시 없음),
     tell: 마지막 말하기 도움말, talk: 아빠가 물어볼 말 */
  const R = [
    // 1층: 물 · 힘 · 자석
    { id: 's12ice', floor: -1, emo: '🧊', q: '얼음은 왜 어떤 곳에서는 금방 녹고, 어떤 곳에서는 오래 남을까?', opts: ['따뜻한 정도가 달라서', '밝은 정도가 달라서', '담은 컵이 달라서'],
      tell: '아까 얼음을 여기저기 두어 보니까…', talk: ['냉장고에서 꺼낸 것 가운데 금방 달라지는 건 뭘까?', '깜깜한데 따뜻한 곳에 얼음을 두면 어떨 것 같아?'] },
    { id: 's12mix', floor: -1, emo: '🥄', q: '물에 넣으면 왜 어떤 것은 안 보이고, 어떤 것은 계속 보일까?', opts: ['아주 작게 나뉘는 것이 있어서', '없어지는 것이 있어서', '색깔이 물이랑 같아서'],
      tell: '아까 하나씩 넣고 저어 보니까…', talk: ['안 보이는 설탕이 아직 있는지 어떻게 알아볼까?', '부엌에서 물에 넣으면 안 보이게 되는 걸 더 찾아볼까?'] },
    { id: 's12air', floor: -1, emo: '🥛', q: '빈 컵 속에는 정말 아무것도 없을까?', opts: ['아무것도 없어요', '공기가 있어요', '안 보이지만 뭔가 있어요'],
      tell: '아까 컵을 물속에 넣어 보니까…', talk: ['빈 페트병을 물속에 넣으면 무엇이 보일 것 같아?', '눈에 안 보이는데 있는 걸 어떻게 알 수 있을까?'] },
    { id: 's12car', floor: -1, emo: '🚗', q: '같은 자동차인데 왜 바닥마다 가는 거리가 다를까?', opts: ['바닥이 바퀴를 방해해서', '바닥 색깔이 달라서', '자동차 힘이 달라져서'],
      tell: '아까 바닥을 바꿔 가며 굴려 보니까…', talk: ['우리 집에서 장난감 차가 가장 멀리 갈 곳은 어디일까?', '바닥끼리 견주려면 무엇을 똑같이 해야 할까?'] },
    { id: 's12spring', floor: -1, emo: '🪀', q: '추를 매달면 용수철은 왜 늘어날까?', opts: ['추가 아래로 당겨서', '용수철이 스스로 자라서', '바람이 밀어서'],
      tell: '아까 추를 하나씩 더 달아 보니까…', talk: ['고무줄에 물건을 매달면 어떻게 될까?', '추를 떼면 어떻게 될 것 같아?'] },
    { id: 'smag', floor: -1, emo: '🧲', q: '자석은 왜 어떤 것은 끌어당기고, 어떤 것은 가만히 둘까?', opts: ['만든 재료가 달라서', '반짝이는 것만 끌어서', '가벼운 것만 끌려서'],
      tell: '아까 자석을 여러 물건에 대 보니까…', talk: ['냉장고 자석이 붙는 곳과 안 붙는 곳을 찾아볼까?', '반짝이는데 안 붙는 것이 있었어?'], run: () => engSeq(sciMagTasks(), { title: '🧲 자석 탐정 끝!' }) },
    // 2층: 빛 · 소리 · 날씨 · 생물
    { id: 'ssun', floor: 0, emo: '🌞', q: '내 그림자는 왜 아침과 낮에 길이가 다를까?', opts: ['해가 있는 높이가 달라져서', '내 키가 바뀌어서', '해가 더 뜨거워져서'],
      tell: '아까 해를 움직여 보니까…', talk: ['손전등으로 인형 그림자를 길게 만들어 볼까?', '저녁에는 그림자가 어떨 것 같아?'], run: () => engSeq(sciSunTasks(), { title: '🌞 그림자 탐험 끝!' }) },
    { id: 'ssound', floor: 0, emo: '🥁', q: '북을 치면 왜 소리가 날까?', opts: ['북 속에 소리가 들어 있어서', '북 가죽이 움직여서', '북채가 소리를 내서'],
      tell: '아까 쌀알을 올리고 북을 쳐 보니까…', talk: ['말할 때 목에 손을 대면 어때?', '울리는 그릇을 손으로 잡으면 소리가 어떻게 될까?'] },
    { id: 's12wind', floor: 0, emo: '🌬️', q: '부채질을 하면 바람개비가 왜 돌까?', opts: ['부채가 시원해서', '공기가 밀어서', '바람개비가 스스로 힘을 내서'],
      tell: '아까 부채질을 살살, 세게 해 보니까…', talk: ['바람이 없는 날 바람개비를 돌리는 방법이 있을까?', '바람은 안 보이는데 어떻게 있는 걸 알까?'] },
    { id: 's12dry', floor: 0, emo: '🧺', q: '젖었던 빨래의 물은 어디로 갔을까?', opts: ['바닥으로 떨어졌어요', '없어져 버렸어요', '공기 속으로 갔어요'],
      tell: '아까 수건을 여러 가지로 널어 보니까…', talk: ['빨래를 널 때 어디가 좋을지 같이 골라 볼까?', '컵에 둔 물이 며칠 뒤 줄면, 어디로 갔을까?'] },
    { id: 'swx', floor: 0, emo: '🌦️', q: '비 오는 날과 더운 날에는 왜 챙기는 것이 다를까?', opts: ['우리 몸을 지키려고', '날마다 정해져 있어서', '예쁘게 보이려고'],
      tell: '아까 날씨에 맞는 물건을 골라 보니까…', talk: ['오늘 날씨에는 무엇을 챙기면 좋을까?', '왜 그걸 챙겨야 하는지 알려 줄래?'], run: () => engSeq(sciWxTasks(), { title: '🌦️ 날씨 옷가게 끝!' }) },
    { id: 's12plant', floor: 0, emo: '🌱', q: '새싹은 밥을 안 먹는데 어떻게 자랄까?', opts: ['흙을 먹고 자라요', '물만 마시면 돼요', '햇빛도 있어야 해요'],
      tell: '아까 화분을 다르게 돌본 것을 보니까…', talk: ['우리 집 화분에는 무엇을 해 주고 있을까?', '상자 속 새싹은 왜 달랐을까?'] },
    { id: 'slife', floor: 0, emo: '🦋', q: '나비 알에서는 왜 바로 나비가 나오지 않을까?', opts: ['자라면서 모습이 바뀌어서', '알이 너무 작아서', '애벌레는 다른 동물이라서'],
      tell: '아까 자라는 모습을 차례로 보니까…', talk: ['어릴 때와 자란 뒤 모습이 많이 다른 동물이 또 있을까?', '로희는 아기 때와 무엇이 달라졌을까?'], run: () => engSeq(sciLifeTasks(), { title: '🦋 한살이 여행 끝!' }) },
  ];
  const BY = Object.fromEntries(R.map(x => [x.id, x]));
  window.SWONDER_IDS = R.map(x => x.id);

  /* ---------- 저장 · 녹음 ---------- */
  const loadAll = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return d; } catch (e) { } return {}; };
  const room = id => Object.assign({ cur: null, done: [] }, loadAll()[id]);
  const saveRoom = (id, r) => { const d = loadAll(); d[id] = r; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ v: 1, id: 'r' + Date.now(), date: today_(), step: 0, first: {}, now: {}, wrong: {} });
  const recDB = () => new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-sroom', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  const playRec = id => recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); });

  let mr = null, stopT = 0, watchT = 0;
  const stopRec = () => { clearTimeout(stopT); clearInterval(watchT); if (mr && mr.state === 'recording') { try { mr.stop(); } catch (e) { } } };

  /* ---------- 화면 ---------- */
  const css = `
  #game:has(.swd) #gchar,#game:has(.swd) #bubble{display:none}
  .swd{width:100%;max-width:1080px;margin:0 auto;display:flex;flex-direction:column;gap:14px;padding:4px 4px 26px;word-break:keep-all;color:#1d3b57}
  .swd-cols{display:flex;flex-direction:column;gap:14px}
  .swd-side,.swd-main{display:flex;flex-direction:column;gap:12px;min-width:0}
  .swd-art{background:#fff;border-radius:26px;box-shadow:0 5px 0 rgba(15,90,75,.09);display:grid;place-items:center;padding:8px;min-height:150px}
  .swd-art svg{width:100%;max-width:520px;height:auto;max-height:44vh;display:block}
  .swd-emo{font-size:clamp(90px,22vmin,190px);line-height:1.15}
  .swd-q{background:#fff;border-radius:22px;padding:16px 18px;font-size:clamp(25px,3.9vmin,38px);line-height:1.4;text-align:center;box-shadow:0 4px 0 rgba(15,90,75,.09)}
  .swd-q small{display:block;font-size:.66em;color:#51708f;margin-top:6px}
  .swd-say{font-size:clamp(22px,3.2vmin,31px);line-height:1.45;text-align:center}
  .swd-say em{font-style:normal;color:#0b63c5}
  .swd-opts{display:flex;flex-direction:column;gap:10px}
  .swd-opt{font-family:inherit;cursor:pointer;background:#fff;color:#1d3b57;border:3px solid #cdeee3;border-radius:20px;padding:14px;min-height:64px;font-size:clamp(22px,3.3vmin,32px);line-height:1.3;box-shadow:0 4px 0 rgba(15,90,75,.1)}
  .swd-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .swd-recs{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
  .swd-btn{font-family:inherit;cursor:pointer;border:0;border-radius:999px;padding:13px 24px;font-size:clamp(21px,3vmin,29px);color:#fff;background:linear-gradient(#38bdf8,#0284c7);box-shadow:0 5px 0 #075985}
  .swd-btn.alt{background:#fff;color:#075985;box-shadow:0 0 0 3px #bae6fd inset,0 4px 0 rgba(15,90,75,.12)}
  .swd-btn.alt.sel{background:#e7fbee;color:#166534;box-shadow:0 0 0 3px #22c55e inset}
  .swd-btn.rec{background:linear-gradient(#fb7185,#e11d48);box-shadow:0 5px 0 #9f1239}
  .swd-go{align-self:center;min-width:min(100%,360px);background:linear-gradient(#ffb02e,#f08c00);box-shadow:0 5px 0 #b86a00}
  .swd-btn:disabled{opacity:.4;cursor:default}
  .swd-mine{background:#f0f9ff;border-radius:20px;padding:12px 14px;font-size:clamp(20px,2.9vmin,28px);text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center}
  .swd-tried{width:100%;display:grid;grid-template-columns:1fr;gap:8px}
  .swd-tried div{background:#f7fbff;border-radius:18px;padding:4px 8px;display:flex;align-items:center;gap:10px;text-align:center;font-size:clamp(20px,2.8vmin,27px)}
  .swd-art .swd-tried svg{flex:0 0 62%;width:62%;max-width:none;height:auto;max-height:24vh;display:block}
  .swd-tried div span{flex:1;min-width:0}
  @media (orientation:landscape) and (min-width:820px){
    .swd-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);align-items:start;gap:16px}
    .swd-side{position:sticky;top:0}
    .swd{gap:8px;padding-bottom:14px}
    .swd-main{gap:9px}
    .swd-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .swd-q{font-size:clamp(23px,3.6vmin,31px);line-height:1.3;padding:10px 14px}
    .swd-opt{font-size:clamp(20px,3vmin,27px);padding:8px 10px;min-height:58px}
    .swd-say{font-size:clamp(20px,2.9vmin,26px);line-height:1.35}
    .swd-btn{padding:10px 20px;font-size:clamp(20px,2.8vmin,26px)}
    .swd-recs{gap:8px}
    .swd-recs .swd-btn{font-size:clamp(17px,2.4vmin,22px);padding:10px 14px;white-space:nowrap}
    .swd-mine{padding:8px 12px;flex-direction:row;justify-content:center;flex-wrap:wrap}
    .swd-art{min-height:min(52vh,430px)}
    .swd-emo{font-size:clamp(120px,28vmin,240px)}
  }`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const artOf = d => (window.SCI12_ART && SCI12_ART[d.id]) ? SCI12_ART[d.id](null) : d.id === 'ssound' && window.SSOUND_ART ? SSOUND_ART() : `<div class="swd-emo" aria-hidden="true">${d.emo}</div>`;
  const triedOf = d => (window.SCI12_CASES && SCI12_CASES[d.id]) ? `<div class="swd-tried">${SCI12_CASES[d.id].map(c => `<div>${SCI12_ART[d.id](c.k)}<span>${c.n}</span></div>`).join('')}</div>` : artOf(d);

  function recBox(S, slot, onSpoke) {
    const my = S.my, rec = S.st[slot];
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const box = h(`<div class="swd-recs">${can ? `<button class="swd-btn" data-r>🎙️ 말하기</button><button class="swd-btn alt" data-pl disabled>▶ 듣기</button>` : ''}<button class="swd-btn alt" data-s>🗣 말로 했어요</button></div>`);
    if (can) {
      const rb = $('[data-r]', box), pb = $('[data-pl]', box);
      rb.onclick = async () => {
        if (mr && mr.state === 'recording') { stopRec(); return; }
        try { speechSynthesis.cancel(); } catch (e) { }
        let stream;
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
        const off = () => stream.getTracks().forEach(x => x.stop());
        if (!box.isConnected || !my.alive) { off(); return; }
        const chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        const id = `${S.d.id}-${S.st.id}-${slot}`, type = mr.mimeType;
        mr.onstop = () => {
          clearTimeout(stopT); clearInterval(watchT); off();
          recPut(id, new Blob(chunks, { type: type || 'audio/webm' })).then(ok => {
            if (!ok) return toast('녹음을 저장하지 못했어요');
            rec.rec = id; S.keep();
            if (!box.isConnected) return;
            rb.textContent = '🎙️ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onSpoke();
          });
        };
        mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec');
        stopT = setTimeout(stopRec, 40000);
        watchT = setInterval(() => { if (!my.alive || !box.isConnected) stopRec(); }, 400); // 나가면 마이크를 끔
      };
      pb.onclick = () => rec.rec && playRec(rec.rec);
    }
    $('[data-s]', box).onclick = () => { SFX.pop(); rec.said = true; S.keep(); $('[data-s]', box).classList.add('sel'); onSpoke(); };
    return box;
  }

  const show_ = (S, side, main) => {
    const w = h(`<div class="swd"><div class="swd-cols"><div class="swd-side">${side}</div><div class="swd-main"></div></div></div>`);
    main.forEach(n => $('.swd-main', w).appendChild(n));
    S.my.body.innerHTML = ''; S.my.body.appendChild(w); S.my.body.scrollTop = 0;
    return $('.swd-main', w);
  };
  const reveal = n => setTimeout(() => n.isConnected && n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60);
  const speak_ = t => { say(t); setRepeat(() => say(t)); };

  /* 생각 고르기 + 말하기 → 아래 버튼이 켜짐 */
  function think(S, slot, side, head, ask, goText, go) {
    const d = S.d, rec = S.st[slot];
    const q = h(`<div class="swd-q">${d.q}<small>${head}</small></div>`);
    const opts = h('<div class="swd-opts"></div>');
    const nx = h(`<button class="swd-btn swd-go" disabled>${goText}</button>`);
    const main = show_(S, side, [q, opts, nx]);
    let shown = false;
    d.opts.concat(['다른 생각이에요']).forEach(t => {
      const b = h(`<button class="swd-opt">${t}</button>`); opts.appendChild(b);
      b.onclick = () => {
        SFX.pop(); $$('.swd-opt', opts).forEach(x => x.classList.toggle('sel', x === b)); rec.pick = t; S.keep();
        if (shown) return; shown = true;
        const s = h(`<div class="swd-say">${ask}</div>`), box = recBox(S, slot, () => { nx.disabled = false; reveal(nx); });
        main.insertBefore(s, nx); main.insertBefore(box, nx); reveal(box); speak_(s.textContent);
      };
    });
    nx.onclick = () => { if (nx.disabled) return; nx.disabled = true; stopRec(); SFX.pop(); go(); };
    speak_(`${d.q} ${head}`);
    return main;
  }

  /* 1) 왜? 와 처음 생각 → 원래 활동 */
  function begin(d, ctx, orig) {
    const S = { d, my: ctx, st: fresh(), stage: 'first' };
    S.keep = () => { const r = room(d.id); r.cur = S.st; saveRoom(d.id, r); };
    ctx.swd = S;
    setProg(0, 3);
    think(S, 'first', `<div class="swd-art">${artOf(d)}</div>`, '맞고 틀린 것은 없어요. 내 생각을 골라요.', '<em>“왜냐하면…”</em> 하고 까닭을 말해 봐요.', '해 보러 가기 ▶', () => {
      if (!ctx.alive) return;
      S.stage = 'play'; S.st.step = 1; S.keep(); ctx.body.innerHTML = ''; ctx.body.scrollTop = 0;
      if (d.run) d.run(); else orig(ctx);
    });
  }

  /* 2) 해 본 뒤: 지금 생각 + 내 말 설명 → 원래의 「끝」 화면 */
  function explain(S, done) {
    const d = S.d;
    S.stage = 'explain'; S.st.step = 2; S.keep(); setProg(2, 3);
    $('#combo').textContent = ''; const prev = $('#gPrev'); if (prev) prev.style.display = 'none';
    const main = think(S, 'now', `<div class="swd-art">${triedOf(d)}</div>`, '해 보고 나니 지금은 어떻게 생각해요?',
      `해 본 것을 넣어 동생에게 알려 주듯 말해 봐요.<br><em>“${d.tell}”</em>`, '탐구 마치기 🎉', () => {
        if (!S.my.alive) return;
        const rec = Object.assign({}, S.st, { done: true, date: today_(), wrong: { q: S.my.pdWrong || 0 } });
        const r = room(d.id); r.done = r.done.concat([rec]).slice(-5); r.cur = null; saveRoom(d.id, r);
        S.stage = 'done'; done();
      });
    const first = S.st.first;
    const mine = h(`<div class="swd-mine"><div>🌱 처음 생각: ${first.pick || '고르지 않았어요'}</div>${first.rec ? '<button class="swd-btn alt" data-f>▶ 처음 내 목소리</button>' : ''}</div>`);
    const f = $('[data-f]', mine); if (f) f.onclick = () => playRec(first.rec);
    main.insertBefore(mine, main.firstChild);
  }

  const _finish = finishGame;
  finishGame = function (right, total, opt) {
    const S = typeof G !== 'undefined' && G && G.swd;
    if (S && G.game.id === S.d.id && S.stage === 'play') {
      const self = this, args = arguments, my = G;
      stopTimer();
      explain(S, () => { if (G === my) _finish.apply(self, args); });
      return;
    }
    return _finish.apply(this, arguments);
  };

  /* ---------- 방 연결 ---------- */
  R.forEach(d => {
    const g = GAMES.find(x => x.id === d.id); if (!g) return;
    const orig = g.start.bind(g);
    d.icon = g.icon; d.name = g.name;
    g.start = ctx => begin(d, ctx || G, orig);
    // 점검용: #방이름-new 는 처음부터, #방이름-end 는 마지막 설명 화면
    const at = location.hash;
    if (at === `#${d.id}-new` || at === `#${d.id}-end`) setTimeout(() => {
      SFX.gameIn(); startGame(g);
      if (at.endsWith('-end') && G.swd) { G.swd.st.first = { pick: d.opts[0], said: true }; explain(G.swd, () => { }); }
    }, 1600);
  });

  /* ---------- 아빠 진도판 카드 (해 본 방만) ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function parentCard(wrap) {
    if (!wrap) return;
    R.forEach(d => {
      const r = room(d.id), cur = r.cur && r.cur.first && r.cur.first.pick ? r.cur : null, last = r.done[r.done.length - 1];
      const rec = cur && (!last || cur.id > last.id) ? cur : last; if (!rec) return;
      const mind = (t, m) => `<div class="srm-pd-row"><b>${t}</b>: ${esc((m && m.pick) || '아직')}${m && m.rec ? '' : m && m.said ? ' · 말로 했어요' : ''}</div>`;
      wrap.appendChild(h(`<div class="pd-card srm-pd"><div class="pd-title">${d.icon || d.emo} 궁금방: ${esc(d.name || d.id)}</div>
        <div class="srm-pd-row">${esc(rec.date)} · ${rec.done ? '끝까지 했어요' : '하는 중이에요'}</div>
        <div class="srm-pd-row">물음: ${esc(d.q)}</div>${mind('🌱 처음 생각', rec.first)}${mind('🌳 지금 생각', rec.now)}
        <details><summary>이렇게 물어봐 주세요</summary><ul>${d.talk.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details></div>`));
    });
  }

  window.SWONDER = { rooms: R, ids: window.SWONDER_IDS, floor: g => R.filter(d => d.floor === g), parentCard };
})();
