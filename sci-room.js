/* =========================================================
   과학 탑 「새 방식」 방 공통 틀 (jaeverse 과학 박재국)
   흐름: 질문 → 처음 생각(녹음) → 아는 것으로 해 보기 → 막히는 장면 → 실험(예상+까닭→해 보기, 결과 쌓기)
        → 개념(카드 하나 = 그림 한 부분) → 오개념 점검 → 연습 → 처음/지금 생각
   방 하나 = SROOM.add({...}) 하나. 방 id 는 과학 탑의 원래 id 를 그대로 써서 별·기록이 이어짐.
   AI 없음. 기록은 papa-play-sroom-v1 (녹음은 IndexedDB papa-play-sroom)
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-sroom-v1';
  const ROOMS = {};

  /* ---------- 저장 ---------- */
  const loadAll = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return d; } catch (e) { } return {}; };
  const room = id => Object.assign({ cur: null, done: [] }, loadAll()[id]);
  const saveRoom = (id, r) => { const d = loadAll(); d[id] = r; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ v: 1, id: 'r' + Date.now(), date: today_(), step: 0, first: {}, now: {}, wonder: '', tr: {}, q: {}, f: {}, concept: 0, wrong: {}, review: 0 });

  /* ---------- 녹음 ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-sroom', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  function playRec(id) { recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); }); }

  /* ---------- 화면 ---------- */
  const css = `
  #srm{background:linear-gradient(180deg,#d9f5ef 0%,#eefaf6 45%,#fffdf7 100%);color:#1d3b57;word-break:keep-all}
  #srm button{font-family:inherit;cursor:pointer}
  #srm em{font-style:normal;color:#0b63c5}
  .srm-top{display:flex;align-items:center;gap:10px;padding:8px 14px;flex:none}
  .srm-top b{font-weight:normal;font-size:clamp(20px,2.8vmin,28px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
  .srm-top .iconbtn{flex:none}
  .srm-count{font-size:clamp(17px,2.2vmin,22px);background:#fff;border-radius:99px;padding:4px 14px;white-space:nowrap;box-shadow:0 3px 0 rgba(15,90,75,.12)}
  .srm-prog{height:10px;background:rgba(15,90,75,.12);border-radius:99px;margin:0 16px;overflow:hidden;flex:none}
  .srm-prog i{display:block;height:100%;background:linear-gradient(90deg,#34d399,#0ea5a0);border-radius:99px;transition:width .3s}
  .srm-main{flex:1;min-height:0;display:flex;gap:14px;padding:10px 14px}
  .srm-art{flex:1.3;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:26px;box-shadow:0 5px 0 rgba(15,90,75,.09);padding:8px;overflow:hidden}
  .srm-svg{width:100%;height:100%;display:block;font-family:'Jua',sans-serif}
  .srm-panel{flex:1;min-width:0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding:2px 2px 16px}
  .srm-panel>*{flex:none}
  .srm-say,.srm-why,.srm-hint{border-radius:22px;padding:14px 18px;font-size:clamp(22px,3.3vmin,34px);line-height:1.45}
  .srm-say{background:#fff;box-shadow:0 4px 0 rgba(15,90,75,.09)}
  .srm-say small{display:block;font-size:.72em;color:#51708f;margin-top:6px}
  .srm-why{background:#e7fbee;border:3px solid #7fd8a8;font-size:clamp(21px,3.1vmin,31px)}
  .srm-hint{background:#fff6e2;border:3px solid #f7c66a;font-size:clamp(20px,2.9vmin,28px)}
  .srm-opts{display:grid;grid-template-columns:1fr;gap:10px}
  .srm-opts.c2{grid-template-columns:1fr 1fr}
  .srm-opts.c3{grid-template-columns:repeat(3,1fr)}
  .srm-opt{background:#fff;border:3px solid #cdeee3;border-radius:20px;padding:12px;font-size:clamp(21px,3.1vmin,31px);color:#1d3b57;line-height:1.3;min-height:62px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 4px 0 rgba(15,90,75,.09)}
  .srm-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .srm-ani{flex:none;width:clamp(56px,9vmin,86px);height:auto}
.srm-opts.an4{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.srm-opts.an4 .srm-opt{min-width:0;flex-direction:column;gap:2px;padding:6px 2px;min-height:0;font-size:clamp(18px,2.5vmin,24px);line-height:1.15}
.srm-opts.an4 .srm-ani{width:100%;max-width:clamp(54px,8.6vmin,82px);height:auto;flex:0 1 auto}
.srm-opt.ok{border-color:#22c55e;background:#e7fbee}
  .srm-opt.no{border-color:#f59e0b;background:#fff6e2}
  .srm-opt:disabled{opacity:.55;cursor:default}
  .srm-opt.ok:disabled,.srm-opt.sel:disabled{opacity:1}
  .srm-go{border:0;border-radius:22px;padding:14px;font-size:clamp(23px,3.4vmin,33px);color:#fff;background:linear-gradient(#ffb02e,#f08c00);box-shadow:0 5px 0 #b86a00}
  .srm-go.sub{background:#fff;color:#0f6b5c;box-shadow:0 4px 0 rgba(15,90,75,.18);border:3px solid #a7dfcf;font-size:clamp(20px,2.9vmin,28px)}
  .srm-go.rec{background:linear-gradient(#ff7a8a,#e5383b);box-shadow:0 5px 0 #a4161a}
  .srm-go:disabled{opacity:.45}
  .srm-stack{display:grid;gap:8px}
  .srm-res{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:8px 12px;font-size:clamp(19px,2.8vmin,28px);line-height:1.35;box-shadow:0 3px 0 rgba(15,90,75,.08)}
  .srm-res>.srm-svg{flex:none;width:clamp(100px,16vmin,160px);height:auto;border-radius:10px}
  .srm-res>div{flex:1;min-width:0}
  .srm-res b{font-weight:normal;color:#0b63c5}
  .srm-res small{display:block;font-size:.76em;color:#6b7f95}
  .srm-bottom{display:flex;gap:10px;padding:8px 14px 12px;flex:none}
  .srm-bottom button{border:0;border-radius:20px;padding:12px;font-size:clamp(21px,3vmin,30px)}
  .srm-prev{flex:none;min-width:120px;background:#fff;color:#0f6b5c;box-shadow:0 5px 0 rgba(15,90,75,.18)}
  .srm-next{flex:1;background:linear-gradient(#4ade80,#22c55e);color:#fff;box-shadow:0 5px 0 #15803d}
  .srm-next:disabled{background:#dfe3e8;color:#7d8fa3;box-shadow:0 5px 0 #c3ccd6;cursor:default}
  .srm-card{background:#fff;border-radius:22px;border:4px solid transparent;padding:12px 16px;font-size:clamp(21px,3.1vmin,31px);line-height:1.45;opacity:.55;box-shadow:0 4px 0 rgba(15,90,75,.08);text-align:left;color:#1d3b57}
  .srm-card.on{opacity:1;border-color:#2a8fd8}
  .srm-card i{font-style:normal;display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#2a8fd8;color:#fff;margin-right:8px;font-size:.85em}
  .srm-cards{display:grid;gap:10px}
  .srm-mind{background:#fff;border-radius:22px;padding:12px 16px;font-size:clamp(21px,3vmin,30px);line-height:1.4;box-shadow:0 4px 0 rgba(15,90,75,.09)}
  .srm-mind b{font-weight:normal;display:block;color:#51708f;font-size:.82em;margin-bottom:4px}
  .srm-mind .srm-go{margin-top:8px;width:100%}
  #srm.port .srm-main{flex-direction:column;gap:8px;padding:8px 10px}
  #srm.port .srm-art{flex:none;height:34%;padding:4px}
  #srm.port .srm-panel{flex:1}
  #srm.port .srm-bottom{padding:6px 10px 10px}
  #srm.port .srm-prev{min-width:92px}
  #srm.port .srm-say,#srm.port .srm-why{font-size:20px;padding:10px 14px}
  #srm.port .srm-opt,#srm.port .srm-card,#srm.port .srm-go,#srm.port .srm-mind{font-size:19px}
  #srm.port .srm-hint,#srm.port .srm-res{font-size:18px}
  #srm.port .srm-opt{padding:8px;min-height:50px}
  #srm.port .srm-res>.srm-svg{width:96px}
  #srm.low .srm-top{padding:5px 12px}
  #srm.low .srm-top .iconbtn{width:40px;height:40px;font-size:20px}
  #srm.low .srm-main{padding:7px 12px;gap:12px}
  #srm.low .srm-bottom{padding:5px 12px 8px}
  #srm.low .srm-bottom button{padding:8px;font-size:21px}
  #srm.low .srm-panel{gap:8px}
  #srm.low .srm-say{font-size:20px;line-height:1.4;padding:10px 14px;border-radius:18px}
  #srm.low .srm-opt,#srm.low .srm-go,#srm.low .srm-mind{font-size:19px}
  #srm.low .srm-opt{min-height:48px;padding:7px 8px;border-radius:16px}
  #srm.low .srm-go{padding:10px;border-radius:18px}
  #srm.low .srm-card{font-size:19px;padding:8px 12px;line-height:1.4}
  #srm.low .srm-why{font-size:19px;line-height:1.4;padding:8px 12px}
  #srm.low .srm-hint,#srm.low .srm-res{font-size:17px;padding:7px 12px}
  #srm.low .srm-res>.srm-svg{width:94px}
  #srm.tiny .srm-say,#srm.tiny .srm-why{font-size:17px;padding:7px 10px}
  #srm.tiny .srm-opt,#srm.tiny .srm-go,#srm.tiny .srm-card,#srm.tiny .srm-mind{font-size:16px;min-height:40px;padding:6px}
  #srm.tiny .srm-top .iconbtn{width:36px;height:36px;font-size:18px}
  #srm.tiny .srm-bottom button{padding:6px;font-size:18px}
  .srm-pd .srm-pd-row{margin:10px 0;line-height:1.55;font-size:17px}
  .srm-pd audio{width:100%;max-width:360px;display:block;margin-top:6px}
  .srm-pd ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6}
  .srm-pd summary{font-size:18px;margin-top:8px}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'srm';
  $('#app').appendChild(scr);
  scr.innerHTML = `<div class="srm-top"><button class="iconbtn" data-x aria-label="나가기">✕</button><b></b><button class="iconbtn" data-reset aria-label="처음부터 다시">↺</button><button class="iconbtn" data-say aria-label="다시 듣기">🔊</button><span class="srm-count"></span></div>
    <div class="srm-prog"><i></i></div><div class="srm-main"><div class="srm-art"></div><div class="srm-panel"></div></div>
    <div class="srm-bottom"><button class="srm-prev">◀ 이전</button><button class="srm-next">다음 ▶</button></div>`;
  const art = $('.srm-art', scr), panel = $('.srm-panel', scr), btnNext = $('.srm-next', scr), btnPrev = $('.srm-prev', scr);

  function fitScr() {
    const w = scr.clientWidth, h_ = scr.clientHeight; if (!w || !h_) return;
    const port = w < h_ || w < 640;
    scr.classList.toggle('port', port);
    scr.classList.toggle('low', !port && h_ < 700);
    scr.classList.toggle('tiny', !port && h_ < 440);
  }
  addEventListener('resize', () => setTimeout(fitScr, 100));

  let R = null, st = null, my = null, spoken = '', review = null, mr = null, stream = null, recTimer = null, tokN = 0;
  const alive = () => my && my.alive && G === my && scr.classList.contains('on');
  const keep = () => { const r = room(R.id); r.cur = st; saveRoom(R.id, r); };
  const later = (fn, ms) => { const tok = panel.dataset.tok; setTimeout(() => { if (alive() && panel.dataset.tok === tok) fn(); }, ms); };
  function speak(t) { spoken = t.replace(/<[^>]+>/g, ' '); say(spoken); }
  // ms 동안 p 0→1. 화면이 바뀌면 그만둠. linear=true 면 일정한 빠르기(물리 움직임은 frame 안에서 계산)
  function anim(ms, frame, done, linear) {
    const tok = panel.dataset.tok; let t0 = null, ended = false;
    const end = () => { if (ended || panel.dataset.tok !== tok || !alive()) return; ended = true; frame(1); done && done(); };
    const step = now => { if (ended || panel.dataset.tok !== tok) return; if (t0 == null) t0 = now; const p = Math.min(1, (now - t0) / ms); if (p >= 1) return end(); frame(linear ? p : p * p * (3 - 2 * p)); requestAnimationFrame(step); };
    requestAnimationFrame(step); setTimeout(end, ms + 500);
  }
  function stopRec(discard) {
    try { if (mr && mr.state === 'recording') { if (discard) mr.onstop = null; mr.stop(); } } catch (e) { }
    if (discard) { clearTimeout(recTimer); try { stream && stream.getTracks().forEach(x => x.stop()); } catch (e) { } mr = null; }
  }
  const el = html => h(html);
  const add = html => { const n = typeof html === 'string' ? el(html) : html; panel.appendChild(n); return n; };
  const reveal = n => setTimeout(() => { try { n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }, 60);
  function next(label, on) { btnNext.textContent = label || '다음 ▶'; btnNext.disabled = !on; }
  const ready = label => next(label, true);
  const setArt = html => { art.innerHTML = html; };

  function miss(btn, key, hints) {
    st.wrong[key] = (st.wrong[key] || 0) + 1; keep();
    bad(btn, { silent: true, msg: '다시 생각해 봐요' });
    const hs = [].concat(hints), txt = hs[Math.min(st.wrong[key], hs.length) - 1];
    let h_ = $('.srm-hint', panel);
    if (!h_) h_ = add('<div class="srm-hint"></div>');
    h_.innerHTML = `💡 ${txt}`; speak(txt);
    if (R.labStep != null && st.step > R.labStep && !review && !$('[data-review]', panel)) { const b = add(`<button class="srm-go sub" data-review>${R.reviewLabel}</button>`); b.onclick = goReview; }
    reveal(h_);
  }
  // 고르는 문제: 맞히기 전에는 다음으로 못 감. o = {q, opts, ans, hints, why, cls, keepOrder}
  function ask(key, o, done) {
    add(`<div class="srm-say">${o.q}</div>`);
    const box = add(`<div class="srm-opts ${o.cls || ''}"></div>`);
    const solved = !!st.q[key];
    const finish = btn => {
      $$('.srm-opt', box).forEach(x => { x.disabled = true; x.classList.remove('no'); });
      btn.classList.add('ok'); $$('.srm-hint,[data-review]', panel).forEach(x => x.remove());
      const w = add(`<div class="srm-why">${o.why}</div>`); reveal(w);
    };
    let right = null;
    (o.keepOrder ? o.opts : shuffle(o.opts.slice())).forEach(t => {
      const b = el(`<button class="srm-opt">${t}</button>`); box.appendChild(b);
      b.onclick = () => {
        if (b.disabled) return;
        if (t !== o.ans) { $$('.srm-opt', box).forEach(x => x.classList.remove('no')); return miss(b, key, o.hints); }
        good(b, { silent: true }); st.q[key] = true; keep(); finish(b); speak(o.why); done(true);
      };
      if (t === o.ans) right = b;
    });
    if (solved) finish(right); // 보기를 다 놓은 뒤에 되살려야 모든 보기가 잠김
    if (solved) done(false); else speak(o.q);
  }
  // 예상 → 까닭 → 해 보기 단추. 단추를 누르기 전에는 결과가 안 보임
  function predict(work, o, run) {
    work.innerHTML = `<div class="srm-say">${o.q}</div><div class="srm-opts ${o.picks.length === 3 ? 'c3' : 'c2'}" data-p></div>`; speak(o.q);
    let p = null, why = null;
    const pbox = $('[data-p]', work);
    o.picks.forEach(([val, label]) => {
      const b = el(`<button class="srm-opt">${label}</button>`); pbox.appendChild(b);
      b.onclick = () => {
        p = val; SFX.pop(); $$('.srm-opt', pbox).forEach(x => x.classList.toggle('sel', x === b));
        if ($('[data-why]', work)) return;
        const at = $('[data-back]', work);
        const put = n => work.insertBefore(n, at);
        put(el('<div class="srm-say">왜 그렇게 생각해요?</div>'));
        const wb = el('<div class="srm-opts c2" data-why></div>'); put(wb);
        o.whys.forEach(w => {
          const c = el(`<button class="srm-opt">${w}</button>`); wb.appendChild(c);
          c.onclick = () => {
            why = w; SFX.pop(); $$('.srm-opt', wb).forEach(x => x.classList.toggle('sel', x === c));
            if ($('[data-go]', work)) return;
            const g = el(`<button class="srm-go" data-go>${o.go}</button>`); put(g); reveal(g);
            g.onclick = () => { const pp = p, ww = why; work.innerHTML = ''; run(pp, ww); };
          };
        });
        reveal(wb);
      };
    });
    reveal(work);
  }

  /* ---------- 녹음 칸 ---------- */
  function recBox(slot, onReady) {
    const rec = st[slot];
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const box = el(`<div class="srm-opts">${can ? `<button class="srm-go" data-r>🎙️ ${rec.rec ? '다시 녹음' : '눌러서 말하기'}</button><button class="srm-go sub" data-pl ${rec.rec ? '' : 'disabled'}>▶ 내 목소리 듣기</button>` : ''}<button class="srm-go sub" data-s>🗣️ 아빠한테 말로 할게요</button></div>`);
    if (can) {
      const rb = $('[data-r]', box), pb = $('[data-pl]', box);
      rb.onclick = async () => {
        if (mr && mr.state === 'recording') { stopRec(); return; }
        try { speechSynthesis.cancel(); } catch (e) { }
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
        if (!box.isConnected) { stream.getTracks().forEach(x => x.stop()); return; }
        const chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        const mine = st, id = R.id + '-' + st.id + '-' + slot;
        mr.onstop = () => {
          clearTimeout(recTimer); stream.getTracks().forEach(x => x.stop());
          const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
          recPut(id, blob).then(okk => {
            if (!okk) return toast('녹음을 저장하지 못했어요');
            mine[slot].rec = id; if (st === mine) keep();
            if (!box.isConnected) return;
            rb.textContent = '🎙️ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onReady();
          });
        };
        mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec');
        recTimer = setTimeout(() => stopRec(), 40000);
      };
      pb.onclick = () => st[slot].rec && playRec(st[slot].rec);
    }
    $('[data-s]', box).onclick = () => { SFX.pop(); st[slot].said = true; keep(); $('[data-s]', box).classList.add('sel'); onReady(); };
    return box;
  }
  const spokeOne = m => !!(m.rec || m.said);

  /* =========================================================
     단계 만들기 (방 정의에서 골라 씀)
     ========================================================= */
  const S_ = {};
  // 질문: {art(), text, sub}
  S_.hook = o => () => {
    setArt(o.art());
    const t = o.text();
    add(`<div class="srm-say">${t}<small>${o.sub}</small></div>`); speak(t + ' ' + o.sub);
    ready(o.btn || '궁금해! 시작하기 ▶');
  };
  // 처음 생각: {art(), q, opts}
  S_.first = o => () => {
    setArt(o.art());
    add(`<div class="srm-say">${o.q}<small>맞고 틀린 것은 없어요.</small></div>`); speak(o.q);
    const box = add('<div class="srm-opts"></div>');
    let rb = null;
    const after = () => { if (spokeOne(st.first)) ready(); };
    const showRec = () => {
      if (rb) return;
      add('<div class="srm-say">왜 그렇게 생각해요? <em>“왜냐하면…”</em> 하고 말해 봐요.</div>');
      rb = add(recBox('first', after)); reveal(rb);
    };
    o.opts.forEach(t => {
      const b = el(`<button class="srm-opt ${st.first.pick === t ? 'sel' : ''}">${t}</button>`); box.appendChild(b);
      b.onclick = () => { $$('.srm-opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); st.first.pick = t; keep(); showRec(); speak(t + '. 왜 그렇게 생각해요?'); after(); };
    });
    next(null, false);
    if (st.first.pick) { showRec(); after(); }
  };
  /* 여러 경우를 하나씩 해 보기. 결과는 아래에 쌓임.
     o = {key, head, art(k|null), thumb(k), cases:[{k, btn, q, picks, whys, go, play(p→art) ms, result:{name, what, note}, ans:[..], extra}], preset:[{thumb, html}], after(head) , readyLabel}
     o.after(done) 는 모두 해 본 뒤에 문제를 내고 done() 을 부름 */
  S_.trials = o => () => {
    const tr = st.tr[o.key] || (st.tr[o.key] = {});
    const order = st.tr[o.key + '_o'] || (st.tr[o.key + '_o'] = []);
    setArt(o.art(null));
    const head = add(`<div class="srm-say">${o.head}</div>`);
    const keys = add(`<div class="srm-opts ${o.cols || 'c2'}"></div>`);
    const work = add('<div class="srm-opts"></div>');
    const stack = add('<div class="srm-stack"></div>');
    let busy = false, asked = false;
    const card = c => {
      const t = tr[c.k], hit = t && c.ans && c.ans.includes(t.p);
      const n = el(`<div class="srm-res">${o.thumb(c.k)}<div>${c.result.name}: <b>${c.result.what}</b><small>${c.result.note}</small>${t ? `<small>내 예상: ${c.picks.find(x => x[0] === t.p)[1]} (${t.why}) · ${hit ? '🎯 예상대로!' : '😮 예상과 달라요!'}</small>` : ''}</div></div>`);
      if (c.extra) { const b = el(`<button class="srm-go sub">${c.extra.btn}</button>`); $('div', n).appendChild(b); b.onclick = () => { if (busy) return; busy = true; SFX.pop(); art.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); anim(c.extra.ms, g => setArt(c.extra.play(g)), () => { busy = false; let w = $('[data-ex]', panel); if (!w) { w = el('<div class="srm-why" data-ex></div>'); stack.appendChild(w); } w.innerHTML = c.extra.why; reveal(w); speak(c.extra.why); }, true); }; }
      return n;
    };
    const finishAll = () => {
      if (asked || o.cases.some(c => !tr[c.k])) return; asked = true;
      if (review) return;
      o.after(() => ready(o.readyLabel), head, keys);
    };
    const fold = on => { head.style.display = keys.style.display = stack.style.display = on ? 'none' : ''; };
    const run = (c, b) => {
      fold(true); panel.scrollTop = 0;
      const back = el('<button class="srm-go sub" data-back>↩️ 다른 것 고르기</button>');
      predict(work, c, (p, why) => {
        busy = true; back.remove(); fold(false);
        anim(c.ms, g => setArt(c.play(g)), () => {
          busy = false; tr[c.k] = { p, why }; order.push(c.k); keep();
          b.classList.add('ok'); b.classList.remove('sel');
          const n = card(c); stack.appendChild(n); reveal(n);
          speak(`${c.result.name}, ${c.result.what}`);
          finishAll();
        }, true);
      });
      if (o.cases.length > 1) { work.appendChild(back); back.onclick = () => { SFX.tap(); work.innerHTML = ''; b.classList.remove('sel'); fold(false); }; }
    };
    (o.preset || []).forEach(x => stack.appendChild(el(`<div class="srm-res">${x.thumb()}<div>${x.html}</div></div>`)));
    order.forEach(k => stack.appendChild(card(o.cases.find(c => c.k === k))));
    o.cases.forEach(c => {
      const b = el(`<button class="srm-opt ${tr[c.k] ? 'ok' : ''}">${c.btn}</button>`); keys.appendChild(b);
      b.onclick = () => {
        if (busy) return; SFX.pop();
        $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b)); work.innerHTML = '';
        if (tr[c.k]) { busy = true; anim(c.ms, g => setArt(c.play(g)), () => { busy = false; }, true); return; }
        setArt(c.play(0)); run(c, b);
      };
    });
    next(null, false);
    if (review) ready('◀ 하던 곳으로 돌아가기');
    finishAll();
  };
  // 개념 카드: {head, cards, art(i)}
  S_.concept = o => () => {
    const C = o.cards;
    add(`<div class="srm-say">${o.head}</div>`);
    const box = add('<div class="srm-cards"></div>');
    const show_ = i => { $$('.srm-card', box).forEach((c, j) => c.classList.toggle('on', j === i)); setArt(o.art(i)); speak(C[i]); };
    const addCard = i => { const c = el(`<button class="srm-card"><i>${i + 1}</i>${C[i]}</button>`); box.appendChild(c); c.onclick = () => { SFX.pop(); show_(i); }; return c; };
    const more = add('<button class="srm-go">다음 카드 보기 👆</button>');
    const upd = () => { if (st.concept >= C.length) { more.remove(); ready(); } };
    if (!st.concept) { st.concept = 1; keep(); }
    for (let i = 0; i < st.concept; i++) addCard(i);
    next(null, false);
    more.onclick = () => { if (st.concept >= C.length) return; SFX.pop(); const c = addCard(st.concept); st.concept++; keep(); show_(st.concept - 1); upd(); reveal(more.isConnected ? more : c); };
    show_(st.concept - 1); upd();
  };
  // 문제 여러 개를 차례로: {key, items:[{q,opts,ans,hints,why,art(solved),cls,keepOrder}], title}
  S_.quiz = o => function quiz() {
    const n = o.items.findIndex((_, i) => !st.q[o.key + i]);
    const i = st.f[o.key] != null ? Math.min(st.f[o.key], o.items.length - 1) : (n < 0 ? o.items.length - 1 : n);
    const it = o.items[i], key = o.key + i;
    st.f[o.key] = i; keep();
    setArt(it.art(!!st.q[key]));
    if (o.title) add(`<div class="srm-res">${o.title} ${i + 1} / ${o.items.length}</div>`);
    next(null, false);
    ask(key, it, fresh_ => {
      setArt(it.art(true));
      if (i < o.items.length - 1) {
        const g = add('<button class="srm-go">다음 문제 ▶</button>'); if (fresh_) reveal(g);
        g.onclick = () => { SFX.pop(); st.f[o.key] = i + 1; keep(); render(); };
      } else ready();
    });
  };
  // 처음 생각과 지금 생각: {art(), opts, q, wonders}
  S_.explain = o => () => {
    setArt(o.art());
    const n = st.now;
    const mind = add(`<div class="srm-mind"><b>🌱 처음 생각</b>${st.first.pick || '고르지 않았어요'}${st.first.rec ? '<button class="srm-go sub" data-f>▶ 처음 내 목소리</button>' : ''}</div>`);
    const f = $('[data-f]', mind); if (f) f.onclick = () => playRec(st.first.rec);
    add('<div class="srm-say"><em>🌳 지금 생각</em>은요?</div>'); speak('이제 지금 생각을 골라요.');
    const box = add('<div class="srm-opts"></div>');
    let shown = false, wshown = false;
    const after = () => { if (n.pick && spokeOne(n)) wonder(); };
    const showRec = () => {
      if (shown) return; shown = true;
      add(`<div class="srm-say">${o.q}</div>`);
      add(recBox('now', after));
      if (R.labStep != null) { const b = add(`<button class="srm-go sub">${R.reviewLabel}</button>`); b.onclick = goReview; reveal(b); }
    };
    function wonder() {
      if (wshown) return; wshown = true;
      add('<div class="srm-say">마지막! 아직 <em>궁금한 것</em>이 있나요?</div>');
      const w = add('<div class="srm-opts"></div>');
      o.wonders.forEach(t => {
        const b = el(`<button class="srm-opt ${st.wonder === t ? 'sel' : ''}">${t}</button>`); w.appendChild(b);
        b.onclick = () => { SFX.pop(); $$('.srm-opt', w).forEach(x => x.classList.toggle('sel', x === b)); st.wonder = t; keep(); ready('탐구 마치기 🎉'); };
      });
      if (st.wonder) ready('탐구 마치기 🎉');
      reveal(w);
    }
    o.opts.forEach(t => {
      const b = el(`<button class="srm-opt ${n.pick === t ? 'sel' : ''}">${t}</button>`); box.appendChild(b);
      b.onclick = () => { SFX.pop(); $$('.srm-opt', box).forEach(x => x.classList.toggle('sel', x === b)); n.pick = t; keep(); speak(t); showRec(); after(); };
    });
    next('탐구 마치기 🎉', false);
    if (n.pick) { showRec(); after(); }
  };

  /* ---------- 진행 ---------- */
  function render() {
    if (!my || !my.alive) return;
    stopRec(true); fitScr();
    panel.dataset.tok = String(++tokN);
    panel.innerHTML = ''; panel.scrollTop = 0; art.innerHTML = '';
    const i = review ? R.labStep : st.step, n = R.steps.length;
    $('.srm-count', scr).textContent = `${st.step + 1} / ${n}`;
    $('.srm-prog i', scr).style.width = Math.round((st.step + 1) / n * 100) + '%';
    btnPrev.style.display = st.step > 0 && !review ? '' : 'none';
    $('[data-reset]', scr).style.display = st.step > 0 && !review ? '' : 'none';
    R.steps[i]();
  }
  function goReview() { review = { from: st.step }; st.review++; keep(); SFX.pop(); render(); }
  function stars_() { const w = Object.values(st.wrong).reduce((a, b) => a + b, 0); return w <= 1 ? 3 : w <= 3 ? 2 : 1; }
  function finish() {
    const r = room(R.id);
    r.done = r.done.concat([Object.assign({}, st, { done: true, date: today_() })]).slice(-5); r.cur = null; saveRoom(R.id, r);
    const i = SCI_UNITS.findIndex(u => u.id === R.id), nx = SCI_UNITS[i + 1], stars = stars_();
    finishGame(0, 0, { stars, title: `🔬 ${R.name} 통과!`, msg: R.doneMsg(), againLabel: '처음부터 다시', next: nx ? { label: `▶ 다음 방: ${nx.name}`, fn: () => startGame(GAMES.find(g => g.id === nx.id)) } : null });
  }
  btnNext.onclick = () => {
    if (btnNext.disabled || !st) return; SFX.pop(); stopRec(true);
    if (review) { review = null; return render(); }
    if (st.step >= R.steps.length - 1) { btnNext.disabled = true; return finish(); }
    st.step++; keep(); render();
  };
  btnPrev.onclick = () => { if (!st || st.step <= 0) return; SFX.tap(); st.step--; keep(); render(); };
  $('[data-reset]', scr).onclick = () => {
    SFX.tap(); stopRec(true);
    modal('<h3>처음부터 다시 할까요?</h3><div class="row"><button class="bigbtn" id="srmYes">네, 처음부터</button><button class="bigbtn alt" data-close>아니요</button></div>', p => {
      $('#srmYes', p).onclick = () => { closeModal(); SFX.pop(); st = fresh(); review = null; keep(); render(); };
    });
  };
  $('[data-say]', scr).onclick = () => { SFX.tap(); say(spoken, 'ko-KR', true); };
  $('[data-x]', scr).onclick = () => {
    stopRec(true); if (G) G.alive = false; try { speechSynthesis.cancel(); } catch (e) { } closeModal(); SFX.gameOut();
    window._sciV = Object.assign(window._sciV || { v: 'tower' }, { back: true });
    startGame(GAMES.find(x => x.id === 'stower'), true);
  };

  function begin(def, ctx) {
    R = def; my = ctx; review = null;
    const c = room(R.id).cur;
    st = c && c.v === 1 && c.step < R.steps.length ? c : fresh();
    const jump = location.hash.match(new RegExp(`^#${R.id}-new:(\\d)$`)); if (jump) st.step = Math.min(+jump[1], R.steps.length - 1); // 점검용: 단계 바로 열기
    keep();
    $('.srm-top b', scr).textContent = `${R.icon} ${R.name}`;
    show('srm'); render();
  }

  /* ---------- 방 등록: 과학 탑의 같은 id 방을 새 수업으로 바꿈 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function add_(def, o = {}) {
    const u = SCI_UNITS.find(x => x.id === def.id), g = GAMES.find(x => x.id === def.id);
    if (!u || !g) return;
    def.name = def.name || u.name; def.icon = def.icon || u.icon;
    ROOMS[def.id] = def;
    const open_ = () => { SFX.gameIn(); startGame(g); };
    if (o.live !== false) { g.noChar = true; g.start = ctx => begin(def, ctx || G); }
    // 주소 뒤에 #방이름-new 를 붙이면 새 수업이 바로 열림(점검용)
    if (location.hash.split(':')[0] === `#${def.id}-new`) { g.noChar = true; g.start = ctx => begin(def, ctx || G); setTimeout(open_, 1600); } // 첫 화면(오늘의 학습)이 뜬 뒤에
  }

  /* ---------- 아빠 진도판 카드 (해 본 방만) ---------- */
  function parentCard(wrap_) {
    if (!wrap_) return;
    Object.values(ROOMS).forEach(def => {
      const r = room(def.id), cur = r.cur && r.cur.first && r.cur.first.pick ? r.cur : null, last = r.done[r.done.length - 1];
      const rec = cur && (!last || cur.id > last.id) ? cur : last; if (!rec) return;
      const mind = (t, m) => `<div class="srm-pd-row"><b>${t}</b>: ${esc(m.pick || '아직')}${m.rec ? `<audio controls data-srec="${esc(m.rec)}"></audio>` : m.said ? ' · 말로 했어요' : ''}</div>`;
      const preds = def.preds(rec).map(x => `<li>${esc(x)}</li>`).join('');
      const wr = Object.entries(rec.wrong || {}).map(([k, v]) => `${def.qNames[k] || k} ${v}번`).join(', ');
      const card = h(`<div class="pd-card srm-pd"><div class="pd-title">${def.icon} 과학 탑: ${esc(def.name)}</div>
        <div class="srm-pd-row">${esc(rec.date)} · ${rec.done ? '끝까지 했어요' : `${rec.step + 1} / ${def.steps.length} 단계까지 했어요`}</div>
        ${mind('🌱 처음 생각', rec.first)}${mind('🌳 지금 생각', rec.now)}
        ${preds ? `<ul>${preds}</ul>` : ''}
        <div class="srm-pd-row">다시 생각한 문제: ${esc(wr || '없어요')}${rec.review ? ` · 실험으로 돌아간 횟수 ${rec.review}` : ''}</div>
        <div class="srm-pd-row">아직 궁금한 것: ${esc(rec.wonder || '아직 고르지 않았어요')}</div>
        <details><summary>이렇게 물어봐 주세요</summary><ul>${def.talk.map(x => `<li>${x}</li>`).join('')}</ul></details>
        <details><summary>그림이 실제와 다른 점</summary><ul>${def.limits.map(x => `<li>${x}</li>`).join('')}</ul></details>
        <p class="pd-help">녹음과 기록은 이 기기의 이 브라우저에만 저장돼요. 가장 최근 한 번을 보여 줘요.</p></div>`);
      const two = $('.pd-two', wrap_);
      if (two) two.insertAdjacentElement('afterend', card); else wrap_.prepend(card);
      $$('audio[data-srec]', card).forEach(a => recGet(a.dataset.srec).then(b => { if (b) a.src = URL.createObjectURL(b); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요' })); }));
    });
  }

  // 방 정의의 after() 에서 쓰는 도구
  const api = { add, ask, reveal, speak, anim, setArt, ready, next, el, get review() { return !!review; }, keepState: () => keep(), get st() { return st; } };
  window.SROOM = { add: add_, steps: S_, parentCard, rooms: ROOMS, api };
})();
