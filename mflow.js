/* =========================================================
   수학 탑 「왜?」 공통 흐름 (jaeverse)
   질문 → 처음 생각(녹음) → 아는 것 → 예상(이유) → 막히는 장면 → 방법 해 보기(결과 쌓기)
   → 직접 해 보기(기존 활동) → 설명·헷갈림 점검(기존) → 개념 카드 → 연습(기존 문제) → 지금 생각(녹음)
   방마다 다른 내용은 mflow-*.js 의 MFLOW.add(spec) 로 넣는다. 넣지 않은 방은 예전 그대로.
   방 id·별·코인·배지는 finishGame 을 그대로 쓴다. 기록은 papa-play-mflow-v1, 녹음은 IndexedDB papa-play-mflow.
   AI 없음.
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-mflow-v1';
  const SPECS = {};
  const LIVE = true;

  /* ---------- 저장 ---------- */
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object' && d.rooms) return d; } catch (e) { } return { rooms: {} }; };
  let D = load();
  const save_ = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const room = id => D.rooms[id] || (D.rooms[id] = { cur: null, last: null });
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ run: Date.now(), date: today_(), key: '', first: {}, now: {}, pred: {}, plans: [], mark: {}, wrong: {}, stat: { first: 0, total: 0, hints: 0 }, q: 0, card: 0, wonder: '', done: false });

  /* ---------- 녹음 ---------- */
  const recDB = () => new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-mflow', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  const playRec = id => recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); });

  const css = `
  #game:has(#gbody>.mw) #combo,#game:has(#gbody>.mw) #gchar,#game:has(#gbody>.mw) #bubble{display:none!important}
  #game:has(#gbody>.mw) .gtop,#game:has(#gbody>.mw) .progress{max-width:1180px}
  #gbody>.mw{flex:1 1 0;min-height:0;width:100%;max-width:1180px;display:flex;flex-direction:column;gap:8px;word-break:keep-all;color:#1d3b57}
  #gbody:has(>.mw){overflow:hidden;padding:8px 12px 10px}
  .mw em{font-style:normal;color:#0b63c5}
  .mw-main{flex:1 1 0;min-height:0;display:flex;gap:14px}
  .mw-art{flex:1.15 1 0;min-width:0;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff;border-radius:24px;box-shadow:0 5px 0 rgba(22,70,122,.09);padding:8px;overflow:hidden;container-type:size}
  .mw-art>.mw-svg{width:100%;flex:1 1 0;min-height:0;display:block;font-family:'Jua',sans-serif}
  .mw-art>.mvis{flex:0 1 auto;width:100%;min-height:0;max-height:100%;overflow:auto;margin:0;padding-bottom:7px}
  .mw-art .mlab{max-width:none;padding:2px 4px 12px}
  .mw-art .mlab-i{font-size:clamp(34px,8cqh,60px)}
  .mw-art .mlab-r button{font-size:clamp(17px,3.8cqh,24px);padding:clamp(6px,1.4cqh,11px) 14px}
  .mw-art .mlab-o{font-size:clamp(15px,3.4cqh,20px)}
  .mw-art .mct{width:min(100cqw,138cqh,620px);max-width:100%;flex:none}
  .mw-art .mct-i{font-size:clamp(28px,7cqh,48px)}
  .mw-art .mct-i b{font-size:20px;min-width:28px}
  .mw-panel{flex:1 1 0;min-width:0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:10px;padding:2px 2px 10px}
  .mw-panel>*{flex:none}
  .mw.noart .mw-art{display:none}
  .mw.noart .mw-panel{max-width:760px;margin:0 auto}
  .mw-panel .qprompt{font-size:clamp(20px,3.4vmin,32px);margin:0}
  .mw-panel .choices{margin:4px 0 0;padding:0 0 8px;max-width:none}
  .mw-panel .choices.mch .choice{font-size:clamp(20px,3.2vmin,30px);min-height:clamp(56px,8vmin,80px);padding:8px}
  .mw-panel .mhint-row{margin:4px 0}
  .mw-panel .mans .mpad{width:100%;gap:6px}
  .mw-panel .mpad-k{width:100%;max-width:400px;grid-template-columns:repeat(4,minmax(0,1fr))}
  .mw-panel .mpad-k button{min-width:0;min-height:0;height:clamp(40px,5.6vh,50px);padding:0;font-size:30px}
  .mw-panel .mpad-v{font-size:32px}
  .mw-res.tag{padding:5px 14px;font-size:clamp(16px,2.2vmin,22px);color:#51708f}
  .mw-opts.cmp{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mw-opts.cmp .mw-res{font-size:clamp(17px,2.3vmin,23px);padding:8px 10px}
  .mw-say{background:#fff;border-radius:22px;padding:14px 18px;font-size:clamp(21px,3.3vmin,33px);line-height:1.45;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .mw-say small{display:block;font-size:.74em;color:#51708f;margin-top:6px}
  .mw-opts{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
  .mw-opts.c2{grid-template-columns:repeat(2,minmax(0,1fr))}
  .mw-opt{background:#fff;border:3px solid #f2ddb8;border-radius:20px;padding:10px 12px;font-size:clamp(20px,3vmin,30px);color:#1d3b57;line-height:1.3;min-height:clamp(54px,8vmin,76px);display:flex;align-items:center;justify-content:center;gap:10px;text-align:center;box-shadow:0 4px 0 rgba(22,70,122,.12)}
  .mw-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .mw-opt.ok{border-color:#22c55e;background:#e7fbee}
  .mw-opt.no{border-color:#f59e0b;background:#fff6e2}
  .mw-opt:disabled{opacity:.55}
  .mw-opt.ok:disabled,.mw-opt.sel:disabled{opacity:1}
  .mw-go{border:0;border-radius:22px;padding:14px;font-size:clamp(21px,3.2vmin,31px);color:#fff;background:linear-gradient(#ffa94d,#f76b15);box-shadow:0 5px 0 #b34a08}
  .mw-go.sub{background:#fff;color:#1d5b8f;box-shadow:0 4px 0 rgba(22,70,122,.18);border:3px solid #9cc8ea;font-size:clamp(19px,2.8vmin,27px)}
  .mw-go.rec{background:linear-gradient(#ff7a8a,#e5383b);box-shadow:0 5px 0 #a4161a}
  .mw-go:disabled{opacity:.45}
  .mw-hint{background:#fff6e2;border:3px solid #f7c66a;border-radius:20px;padding:10px 14px;font-size:clamp(19px,2.8vmin,27px);line-height:1.4}
  .mw-why{background:#e7fbee;border:3px solid #7fd8a8;border-radius:20px;padding:10px 14px;font-size:clamp(20px,3vmin,29px);line-height:1.45}
  .mw-res{background:#fff;border-radius:18px;padding:9px 14px;font-size:clamp(19px,2.8vmin,27px);line-height:1.35;box-shadow:0 3px 0 rgba(22,70,122,.08)}
  .mw-res b{font-weight:normal;color:#15803d}
  .mw-res b.x{color:#c22a30}
  .mw-res small{display:block;font-size:.8em;color:#6b7f95}
  .mw-card{background:#fff;border-radius:22px;border:4px solid transparent;padding:10px 14px;font-size:clamp(20px,3vmin,29px);line-height:1.45;box-shadow:0 4px 0 rgba(22,70,122,.08);text-align:left;color:#1d3b57;opacity:.6}
  .mw-card.on{opacity:1;border-color:#f76b15}
  .mw-card i{font-style:normal;display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#f76b15;color:#fff;margin-right:8px;font-size:.85em}
  .mw-bottom{display:flex;gap:10px;flex:none}
  .mw-bottom button{border:0;border-radius:20px;padding:11px;font-size:clamp(20px,3vmin,29px)}
  .mw-prev{flex:none;min-width:110px;background:#fff;color:#1d5b8f;box-shadow:0 5px 0 rgba(22,70,122,.18)}
  .mw-next{flex:1;background:linear-gradient(#4ade80,#22c55e);color:#fff;box-shadow:0 5px 0 #15803d}
  .mw-next:disabled{background:#d5dee8;color:#7d8fa3;box-shadow:0 5px 0 #b7c4d2}
  @media (orientation:portrait),(max-width:640px){
    .mw-main{flex-direction:column;gap:8px}
    .mw-art{flex:none;height:38%;padding:4px}
    .mw.noart .mw-panel{max-width:none}
    .mw-say,.mw-why{font-size:clamp(17px,4.6vw,27px);padding:10px 12px}
    .mw-opt,.mw-card,.mw-go,.mw-panel .choices.mch .choice{font-size:clamp(17px,4.4vw,26px)}
    .mw-panel .qprompt{font-size:clamp(19px,5vw,30px)}
    .mw-prev{min-width:88px}
    .mw-panel .mpad-k button{height:clamp(40px,5.4vh,52px)}
  }
  @media (orientation:landscape) and (max-height:700px){
    .mw-say{font-size:20px;line-height:1.4;padding:9px 13px}
    .mw-say small{margin-top:3px}
    .mw-opt,.mw-go{font-size:19px;min-height:46px;padding:7px 8px}
    .mw-card,.mw-why{font-size:18px;line-height:1.38;padding:7px 11px}
    .mw-hint,.mw-res{font-size:17px;padding:6px 11px}
    .mw-panel{gap:7px}
    .mw-panel .qprompt{font-size:21px}
    .mw-panel .choices.mch .choice{font-size:20px;min-height:48px}
    .mw-bottom button{padding:7px;font-size:20px}
  }
  .mw-pd .mw-pd-row{margin:10px 0;line-height:1.55;font-size:17px}
  .mw-pd audio{width:100%;max-width:360px;display:block;margin-top:6px}
  .mw-pd ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6}
  .mw-pd summary{font-size:18px;margin-top:8px}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  /* =========================================================
     수업 진행
     ========================================================= */
  function run(u, spec) {
    const my = G, body = my.body;
    D = load();
    const R_ = room(u.id);
    let st = R_.cur && !R_.cur.done ? Object.assign(fresh(), R_.cur) : fresh();
    const keep = () => { room(u.id).cur = st; save_(); };
    body.innerHTML = `<div class="mw"><div class="mw-main"><div class="mw-art"></div><div class="mw-panel"></div></div><div class="mw-bottom"><button class="mw-prev">◀ 이전</button><button class="mw-next">다음 ▶</button></div></div>`;
    const wrap = $('.mw', body), art = $('.mw-art', body), panel = $('.mw-panel', body), btnNext = $('.mw-next', body), btnPrev = $('.mw-prev', body);
    const alive = () => my.alive && G === my && wrap.isConnected && $('#game').classList.contains('on');
    let tok = 0;
    const later = (fn, ms) => { const t = tok; setTimeout(() => { if (alive() && tok === t) fn(); }, ms); };

    /* ----- 녹음 ----- */
    let mr = null, stream = null, watch = null;
    function stopRec(discard) {
      try { if (mr && mr.state === 'recording') { if (discard) mr.onstop = null; mr.stop(); } } catch (e) { }
      if (discard) { try { stream && stream.getTracks().forEach(x => x.stop()); } catch (e) { } mr = null; }
      clearInterval(watch);
    }

    /* ----- 화면 도구 ----- */
    const env = {
      u, spec, get st() { return st; }, keep, later, panel, art,
      add(html) { const n = typeof html === 'string' ? h(html) : html; panel.appendChild(n); return n; },
      reveal(n) { setTimeout(() => { try { n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }, 60); return n; },
      art_(html) { wrap.classList.remove('noart'); art.innerHTML = html; },
      noArt() { art.innerHTML = ''; wrap.classList.add('noart'); },
      speak(t) { const s = String(t).replace(/<br>/g, ' ').replace(/<[^>]+>/g, ''); say(s); setRepeat(() => say(s)); },
      say(t, small) { const n = env.add(`<div class="mw-say">${t}${small ? `<small>${small}</small>` : ''}</div>`); env.speak(small ? `${t} ${small}` : t); return n; },
      opts(cls = '') { return env.add(`<div class="mw-opts ${cls}"></div>`); },
      opt(box, label) { const b = h(`<button class="mw-opt">${label}</button>`); box.appendChild(b); return b; },
      go(label, cls = '') { return env.add(`<button class="mw-go ${cls}">${label}</button>`); },
      next(label, on) { btnNext.textContent = label || '다음 ▶'; btnNext.disabled = !on; },
      ready(label) { env.next(label, true); },
      missed(key) { st.wrong[key] = (st.wrong[key] || 0) + 1; keep(); },
      // 고르는 문제: 맞혀야 넘어감. 틀릴 때마다 힌트가 한 단계씩
      ask(key, q, opts, answer, hints, why, done) {
        const q_ = env.add(`<div class="mw-say">${q}</div>`);
        const box = env.opts();
        let tries = 0;
        const finish = btn => {
          $$('.mw-opt', box).forEach(x => { x.disabled = true; x.classList.remove('no'); });
          btn.classList.add('ok'); $$('.mw-hint', panel).forEach(x => x.remove());
          env.reveal(env.add(`<div class="mw-why">${why}</div>`));
        };
        const solved = !!st.mark[key];
        shuffle(opts.slice()).forEach(t => {
          const b = env.opt(box, t);
          b.onclick = () => {
            if (b.disabled) return;
            if (t !== answer) {
              $$('.mw-opt', box).forEach(x => x.classList.remove('no'));
              env.missed(key); bad(b, { silent: true });
              const hint = hints[Math.min(tries++, hints.length - 1)];
              let hb = $('.mw-hint', panel); if (!hb) hb = env.add('<div class="mw-hint"></div>');
              hb.innerHTML = `💡 ${hint}`; env.speak(hint); env.reveal(hb);
              return;
            }
            good(null, { silent: true }); finish(b); env.speak(why); st.mark[key] = 1; keep(); done && done();
          };
          if (solved && t === answer) finish(b);
        });
        if (solved) done && done(); else env.speak(q);
        env.reveal(q_);
      },
      // 말로 하기 칸: 녹음하거나 "말로 했어요"
      recBox(slot, onReady) {
        const rec = st[slot];
        const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
        const box = env.add(`<div class="mw-opts">${can ? `<button class="mw-go" data-r>🎙️ ${rec.rec ? '다시 녹음' : '눌러서 말하기'}</button><button class="mw-go sub" data-p ${rec.rec ? '' : 'disabled'}>▶ 내 목소리 듣기</button>` : ''}<button class="mw-go sub" data-s>👨‍👧 소리 내어 말했어요</button></div>`);
        if (can) {
          const rb = $('[data-r]', box), pb = $('[data-p]', box);
          rb.onclick = async () => {
            if (mr && mr.state === 'recording') { stopRec(); return; }
            try { speechSynthesis.cancel(); } catch (e) { }
            try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
            if (!box.isConnected) { stream.getTracks().forEach(x => x.stop()); return; }
            const chunks = []; mr = new MediaRecorder(stream);
            mr.ondataavailable = e => e.data.size && chunks.push(e.data);
            const mine = st, id = `${u.id}-${st.run}-${slot}`, stm = stream;
            const began = Date.now();
            mr.onstop = () => {
              clearInterval(watch); stm.getTracks().forEach(x => x.stop());
              const blob = new Blob(chunks, { type: (mr && mr.mimeType) || 'audio/webm' });
              recPut(id, blob).then(ok => {
                if (!ok) return toast('녹음을 저장하지 못했어요');
                mine[slot].rec = id; if (st === mine) keep();
                if (!box.isConnected) return;
                rb.textContent = '🎙️ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onReady();
              });
            };
            mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec');
            clearInterval(watch); watch = setInterval(() => { if (!alive() || !box.isConnected) stopRec(true); else if (Date.now() - began > 40000) stopRec(); }, 400);
          };
          pb.onclick = () => st[slot].rec && playRec(st[slot].rec);
        }
        $('[data-s]', box).onclick = e => { SFX.pop(); st[slot].said = true; keep(); e.target.classList.add('sel'); onReady(); };
        return box;
      },
    };

    /* ----- 공통 단계 ----- */
    // 처음 생각 / 지금 생각: 고르기 + "왜냐하면" 말하기
    function mind(slot, T) {
      env.art_(T.art());
      env.say(T.q, T.sub);
      const box = env.opts();
      let rb = null;
      const spoke = () => st[slot].rec || st[slot].said;
      const after = () => { if (st[slot].pick && spoke()) env.ready(T.nextLabel); };
      const showRec = () => {
        if (rb) return;
        const q = env.add('<div class="mw-say">왜 그렇게 생각해요? <em>“왜냐하면…”</em> 하고 말해 봐요.</div>');
        rb = env.recBox(slot, after); env.reveal(q); env.reveal(rb);
      };
      T.picks.forEach(o => {
        const b = env.opt(box, o); if (st[slot].pick === o) b.classList.add('sel');
        b.onclick = () => { $$('.mw-opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); st[slot].pick = o; keep(); showRec(); env.speak('왜 그렇게 생각해요?'); after(); };
      });
      env.next(T.nextLabel, false);
      if (st[slot].pick) { showRec(); after(); }
    }

    // 기존 문제 실행기(mAsk)를 오른쪽 칸에서 돌리고, 그림은 왼쪽 칸으로
    function askOld(p, head, done) {
      panel.innerHTML = ''; art.innerHTML = ''; panel.scrollTop = 0;
      my.mtok = (my.mtok || 0) + 1; const mine = my.mtok, t = tok;
      const host = env.add('<div class="mw-opts"></div>');
      const real = my.body; my.body = host;
      try { mAsk(p, r => { if (my.mtok === mine && tok === t) done(r); }); } finally { my.body = real; }
      const vis = $('.mvis', host);
      if (vis && vis.childNodes.length) { wrap.classList.remove('noart'); art.appendChild(vis); } else wrap.classList.add('noart');
      if (head) host.prepend(h(`<div class="mw-res tag">${head}</div>`));
    }

    const STEPS = [];
    const step = (key, fn) => STEPS.push({ key, fn });

    step('story', () => { env.art_(spec.story.art()); env.say(spec.story.text.replace('{name}', S.name), spec.story.sub); env.ready(spec.story.btn || '궁금해! ▶'); });
    step('first', () => mind('first', spec.think));
    if (spec.know) step('know', () => { env.next(null, false); spec.know(env); });
    if (spec.predict) step('predict', () => { env.next(null, false); spec.predict(env); });
    if (spec.plans) step('plans', () => { env.next(null, false); spec.plans(env); });

    // 직접 해 보기: 기존 방의 조작 활동
    step('explore', () => {
      const E = (spec.explore || (x => x.explore()))(u);
      env.next(null, false);
      if (st.mark.explore) {
        env.art_(spec.concept(0)); env.say('직접 해 보기를 마쳤어요.'); env.ready(); return;
      }
      askOld(Object.assign({}, E, { manual: false }), null, () => { st.mark.explore = 1; keep(); go(idx + 1); });
    });

    // 설명하기 · 헷갈림 점검: 기존 방의 질문
    step('explain', () => {
      const X = u.explain;
      env.art_((spec.explainArt || (() => spec.concept(0)))()); env.say(X.q);
      const box = env.opts();
      env.next(null, false);
      let done = false;
      shuffle(X.c.slice()).forEach(o => {
        const b = env.opt(box, o.t);
        b.onclick = () => {
          if (done) return;
          let hb = $('.mw-why,.mw-hint', panel); if (hb) hb.remove();
          $$('.mw-opt', box).forEach(x => x.classList.remove('no'));
          if (o.ok) { done = true; SFX.ok(); b.classList.add('ok'); $$('.mw-opt', box).forEach(x => x.disabled = true); env.reveal(env.add(`<div class="mw-why">👍 ${o.fb || '좋은 생각이에요!'}</div>`)); env.speak(o.fb || '좋은 생각이에요!'); st.mark.explain = 1; keep(); env.ready(); }
          else { SFX.no(); env.missed('explain'); b.classList.add('no'); env.reveal(env.add(`<div class="mw-hint">🤔 ${o.fb}</div>`)); env.speak(o.fb); }
        };
      });
      if (st.mark.explain) env.ready();
    });

    // 개념 카드: 카드 하나 = 그림 한 부분
    step('concept', () => {
      const cards = spec.cards;
      let n = Math.min(st.card || 0, cards.length - 1);
      const head = env.add('<div class="mw-say">알아낸 것을 하나씩 볼까요?</div>');
      const list = env.add('<div class="mw-opts"></div>');
      const show = (i, quiet) => {
        env.art_(spec.concept(i));
        $$('.mw-card', list).forEach((c, k) => c.classList.toggle('on', k === i));
        const c = $$('.mw-card', list)[i]; env.reveal(c);
        if (!quiet) env.speak(cards[i].say || cards[i].t);
      };
      const addCard = i => { const b = h(`<button class="mw-card"><i>${i + 1}</i>${cards[i].t}</button>`); b.onclick = () => { SFX.tap(); show(i); }; list.appendChild(b); };
      let more = null;
      const update = () => {
        if (n >= cards.length - 1) { st.mark.concept = 1; keep(); if (more) more.remove(); env.ready('써먹어 보기 ▶'); }
      };
      if (st.mark.concept) n = cards.length - 1;
      for (let i = 0; i <= n; i++) addCard(i);
      env.next('써먹어 보기 ▶', false);
      if (n < cards.length - 1) {
        more = env.go('하나 더 보기 ▼');
        more.onclick = () => { n++; st.card = n; keep(); SFX.pop(); addCard(n); env.add(more); show(n); update(); if (more.isConnected) setTimeout(() => env.reveal(more), 400); };
      }
      show(st.mark.concept ? 0 : n); update();
      head.scrollIntoView && (panel.scrollTop = 0);
    });

    // 연습: 기존 방의 문제
    step('practice', () => {
      const list = spec.practice, N = list.length;
      env.next(null, false);
      const one = () => {
        if (!alive()) return;
        if (st.q >= N) { st.mark.practice = 1; keep(); env.art_(spec.concept(spec.cards.length - 1)); panel.innerHTML = ''; env.say('연습을 모두 마쳤어요!'); env.ready(); return; }
        const p = list[st.q](u); p.manual = false;
        askOld(p, `🎯 써먹기 ${st.q + 1} / ${N}`, r => {
          st.stat.total++; if (r.first) st.stat.first++; st.stat.hints += r.hints; st.q++; keep(); one();
        });
      };
      one();
    });

    // 지금 생각 + 아직 궁금한 것
    step('now', () => {
      mind('now', Object.assign({ nextLabel: '마치기 ⭐' }, spec.now));
      if (!spec.wonder) return;
      const showWonder = () => {
        if ($('[data-wonder]', panel)) return;
        const w = env.add('<div class="mw-opts" data-wonder><div class="mw-say">아직 궁금한 것이 있어요?</div></div>');
        spec.wonder.forEach(o => { const b = h(`<button class="mw-opt ${st.wonder === o ? 'sel' : ''}">${o}</button>`); w.appendChild(b); b.onclick = () => { st.wonder = o; keep(); SFX.pop(); $$('.mw-opt', w).forEach(x => x.classList.toggle('sel', x === b)); }; });
      };
      // 지금 생각을 말한 뒤에 궁금한 것 칸이 나옴
      const mo = new MutationObserver(() => { if (!btnNext.disabled) { showWonder(); mo.disconnect(); } });
      mo.observe(btnNext, { attributes: true, attributeFilter: ['disabled'] });
      if (!btnNext.disabled) showWonder();
    });

    function finish() {
      st.done = true;
      const r = room(u.id); r.cur = null; r.last = st; save_();
      const stat = st.stat, rate = stat.first / Math.max(1, stat.total);
      const stars = rate >= .8 && stat.hints <= 3 ? 3 : rate >= .55 ? 2 : 1;
      const all = u.list || MATH_UNITS, next = all[all.indexOf(u) + 1];
      finishGame(stat.first, stat.total, {
        stars, title: `🏰 ${u.name} 통과!`, msg: stars === 3 ? '스스로 생각해서 척척 풀었어요!' : '끝까지 생각했어요! 힌트 덕분에 더 잘하게 될 거예요.',
        next: next ? { label: `▶ 다음 방: ${next.name}`, fn: () => startGame(GAMES.find(g => g.id === next.id)) } : null,
      });
    }

    let idx = 0;
    function go(i) {
      if (!alive()) return;
      stopRec(true); tok++; my.mtok = (my.mtok || 0) + 1; try { speechSynthesis.cancel(); } catch (e) { }
      idx = Math.max(0, Math.min(STEPS.length - 1, i));
      st.key = STEPS[idx].key; keep();
      setProg(idx, STEPS.length);
      panel.innerHTML = ''; art.innerHTML = ''; wrap.classList.remove('noart'); panel.scrollTop = 0;
      btnPrev.style.visibility = idx ? '' : 'hidden';
      env.next(null, false);
      STEPS[idx].fn();
    }
    btnPrev.onclick = () => { SFX.tap(); go(idx - 1); };
    btnNext.onclick = () => { if (btnNext.disabled) return; SFX.pop(); if (idx >= STEPS.length - 1) finish(); else go(idx + 1); };
    const at = STEPS.findIndex(s => s.key === st.key);
    go(at > 0 ? at : 0);
  }

  /* ---------- 아빠 진도판 카드 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function parentCard(wrap_) {
    if (!wrap_) return;
    D = load();
    const two = $('.pd-two', wrap_);
    let after = two;
    Object.keys(SPECS).forEach(id => {
      const spec = SPECS[id], R = D.rooms[id]; if (!R) return;
      const rec = R.cur && R.cur.first && R.cur.first.pick ? R.cur : R.last; if (!rec) return;
      const mindRow = (t, m) => `<div class="mw-pd-row"><b>${t}</b>: ${esc((m && m.pick) || '아직')}${m && m.rec ? `<audio controls data-mwrec="${esc(m.rec)}"></audio>` : m && m.said ? ' · 말로 했어요' : ''}</div>`;
      const wr = Object.entries(rec.wrong || {}).map(([k, v]) => `${(spec.names && spec.names[k]) || (k === 'explain' ? '설명 고르기' : k)} ${v}번`).join(', ');
      const extra = spec.parentRows ? spec.parentRows(rec, esc) : '';
      const card = h(`<div class="pd-card mw-pd"><div class="pd-title">${spec.icon} 수학 수업: ${esc(spec.title)}</div>
        <div class="mw-pd-row">${esc(rec.date)} · ${rec.done ? `끝까지 했어요 · 처음에 바로 맞힌 문제 ${rec.stat.first} / ${rec.stat.total}` : '하는 중이에요'}</div>
        ${mindRow('🌱 처음 생각', rec.first)}${mindRow('🌳 지금 생각', rec.now)}${extra}
        <div class="mw-pd-row">다시 생각한 문제: ${wr || '없어요'}</div>
        <div class="mw-pd-row">아직 궁금한 것: ${esc(rec.wonder || '아직 고르지 않았어요')}</div>
        <details><summary>이렇게 물어봐 주세요</summary><ul>${spec.tips.map(t => `<li>${t}</li>`).join('')}</ul></details>
        ${spec.notes ? `<details><summary>그림이 실제와 다른 점 · 교육과정</summary><ul>${spec.notes.map(t => `<li>${t}</li>`).join('')}</ul></details>` : ''}
        <p class="pd-help">녹음과 기록은 이 기기의 이 브라우저에만 저장돼요. 가장 최근 한 번을 보여 줘요.</p></div>`);
      if (after) { after.insertAdjacentElement('afterend', card); after = card; } else wrap_.prepend(card);
      $$('audio[data-mwrec]', card).forEach(a => recGet(a.dataset.mwrec).then(b => { if (b) a.src = URL.createObjectURL(b); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요' })); }));
    });
  }

  // 점검용: 주소 뒤에 #mflow-m111 또는 #mflow-m111-concept 처럼 붙이면 그 방(그 단계)이 바로 열림
  const hash = /^#mflow-([a-z0-9]+)(?:-([a-z]+))?$/.exec(location.hash);
  if (hash) setTimeout(() => {
    const g = SPECS[hash[1]] && GAMES.find(x => x.id === hash[1]); if (!g) return;
    if (hash[2]) { D = load(); room(g.id).cur = Object.assign(fresh(), { key: hash[2], first: { pick: '(점검)', said: true } }); save_(); }
    startGame(g);
  }, 600);

  window.MFLOW = {
    parentCard,
    has: id => !!SPECS[id],
    add(spec) {
      const u = MATH_UNITS.find(x => x.id === spec.id), g = GAMES.find(x => x.id === spec.id);
      if (!u || !g) return;
      if (!LIVE && !location.hash.startsWith('#mflow-')) return; // LIVE=false 이면 점검 주소에서만 새 방
      SPECS[spec.id] = spec;
      g.noChar = true;
      g.start = () => run(u, spec);
    },
  };
})();
