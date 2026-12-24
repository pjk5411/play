/* =========================================================
   한자 이야기 도입 — 글자를 배우기 전에 「왜 이런 모양일까?」를
   영상처럼 한 장면씩 넘겨 보고, 이어서 따라 써요.
   장면: 아주 먼 옛날 → 궁금해 → 방법은 바로! → 그림 위에 글자 → 들어간 말
   글자별 내용·그림은 hanja-art*.js 의 window.HJSTORY 에 있어요.
   ========================================================= */
(function () {
  'use strict';
  if (typeof HJ === 'undefined' || !window.HJSTORY || window.HJStory) return;
  const STORY = window.HJSTORY;
  // 따라 쓰기 자료가 없는 글자 채우기 (획 자료: Make Me a Hanzi / Arphic PL)
  if (typeof HJS !== 'undefined' && window.HJS_EXTRA) Object.entries(window.HJS_EXTRA).forEach(([c, d]) => { if (!HJS[c]) HJS[c] = d; });

  const SEEN_KEY = 'hjStorySeen';
  const seenSet = () => { try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]')); } catch (e) { return new Set(); } };
  const setSeen = c => { const s = seenSet(); s.add(c); try { localStorage.setItem(SEEN_KEY, JSON.stringify([...s])); } catch (e) { } };

  /* ---------- 낱말 문장: {一|일}년 → 한자 위에 읽는 소리 ---------- */
  const ruby = t => t.replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
  const plain = t => t.replace(/\{([^|}]+)\|([^}]+)\}/g, '$2');
  const strip = t => plain(String(t)).replace(/<[^>]+>/g, '').replace(/[「」]/g, '');
  const tts = t => strip(t).replace(/([一-龥])/g, m => (HJ_MAP[m] ? HJ_MAP[m].eum : ''));

  const ga = w => { const k = w.charCodeAt(w.length - 1) - 0xAC00; return k >= 0 && k % 28 ? '이' : '가'; };
  const svg = (inner, cls = '') => `<svg class="hst-svg ${cls}" viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${window.HJART_DEFS || ''}${inner}</svg>`;

  /* ---------- 글자가 획순대로 그려지는 그림 ---------- */
  let uid = 0;
  function glyph(c, { animate = true, color = '#1b1612' } = {}) {
    const D = typeof HJS !== 'undefined' && HJS[c];
    if (!D) return `<text x="512" y="840" text-anchor="middle" font-size="900" fill="${color}" class="hj">${c}</text>`;
    const u = 'hsg' + (++uid), F = 'transform="scale(1,-1) translate(0,-900)"';
    const halo = D.s.map(d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="34" stroke-linejoin="round" opacity=".9"/>`).join('');
    if (!animate) return `<g ${F}>${halo}${D.s.map(d => `<path d="${d}" fill="${color}"/>`).join('')}</g>`;
    let t = .35;
    const body = D.s.map((d, i) => {
      const m = D.m[i]; let L = 0; for (let k = 1; k < m.length; k++) L += Math.hypot(m[k][0] - m[k - 1][0], m[k][1] - m[k - 1][1]);
      const dur = Math.max(.28, Math.min(.75, L / 1300)), at = t; t += dur + .08;
      return `<clipPath id="${u}-${i}"><path d="${d}"/></clipPath><path class="hst-ink" pathLength="1" clip-path="url(#${u}-${i})" d="M${m.map(p => p.join(' ')).join('L')}" fill="none" stroke="${color}" stroke-width="240" stroke-linecap="round" stroke-linejoin="round" style="animation-duration:${dur.toFixed(2)}s;animation-delay:${at.toFixed(2)}s"/>`;
    }).join('');
    return `<g ${F}><g class="hst-halo">${halo}</g>${body}</g>`;
  }
  const label = x => `<div class="hst-label"><span>${x.hun}</span><b>${x.eum}</b></div>`;

  /* ---------- 장면 만들기 ---------- */
  function scenes(x) {
    const S0 = STORY[x.c];
    const list = [{ t: 'title', cap: S0.ask }];
    list.push({ t: 'ask', art: S0.q, cap: S0.qc });
    list.push({ t: 'art', art: S0.a, cap: S0.ac });
    (S0.more || []).forEach(m => list.push(Object.assign({ t: 'art' }, m)));
    list.push({ t: 'glyph', art: S0.under || S0.a, cap: S0.mc });
    (S0.after || []).forEach(m => list.push(Object.assign({ t: 'art' }, m)));
    list.push({ t: 'words', cap: `「${x.eum}」${ga(x.eum)} 들어간 말을 알아볼까요?`, words: S0.words });
    return list;
  }
  const val = v => typeof v === 'function' ? v() : (v || '');
  function sceneHTML(x, s) {
    if (s.t === 'title') return `<div class="hst-title">〈 아주 먼 옛날… 〉</div>`;
    if (s.t === 'ask') {
      const me = typeof avatarHTML === 'function' ? avatarHTML(80, 'idle') : '🦉';
      return `<div class="hst-ask"><div class="hst-art">${svg(val(s.art))}</div><div class="hst-me"><div class="hst-qm"><i>?</i><i>?</i><i>?</i></div>${me}</div></div>`;
    }
    if (s.t === 'art') return `${s.tag ? `<div class="hst-tag">${s.tag}</div>` : ''}<div class="hst-art hst-in">${svg((val(s.art)) + (s.ink ? glyph(s.ink) : ''))}</div>`;
    if (s.t === 'glyph') return `<div class="hst-art">${svg(`<g class="hst-under">${val(s.art)}</g>` + glyph(x.c))}</div>${label(x)}`;
    return `<div class="hst-words"><div class="hst-gl"><div class="hst-art">${svg(glyph(x.c, { animate: false }))}</div>${label(x)}</div>
      <div class="hst-list">${s.words.map((w, i) => `<button class="hst-word" data-w="${i}" style="animation-delay:${(.15 + i * .35).toFixed(2)}s">${ruby(w)}</button>`).join('')}</div></div>`;
  }
  function sceneSpeech(x, s) {
    if (s.t === 'title') return '아주 먼 옛날. ' + tts(s.cap);
    if (s.t === 'glyph') return `${tts(s.cap)} ${x.hun} ${x.eum}.`;
    if (s.t === 'words') return `${x.eum}${ga(x.eum)} 들어간 말을 알아볼까요? ${s.words.map(tts).join(' ')}`;
    return (s.tag ? strip(s.tag) + '. ' : '') + tts(s.cap);
  }

  /* ---------- 과제 하나: 이야기 보기 ---------- */
  function task(x, opt = {}) {
    return done => {
      const my = G;
      if (!STORY[x.c]) { done({ skip: true }); return; }
      const list = scenes(x), canSkip = seenSet().has(x.c);
      let at = 0, last = 0, over = false;
      my.body.innerHTML = `<div class="hst"><div class="hst-stage"></div><div class="hst-cap"></div>
        <div class="hst-nav"><button class="bigbtn alt hst-prev">◀ 이전</button><div class="hst-dots">${list.map(() => '<i></i>').join('')}</div>${canSkip ? '<button class="bigbtn alt hst-skip">건너뛰기</button>' : ''}<button class="bigbtn hst-next"></button></div></div>`;
      const root = $('.hst', my.body), stage = $('.hst-stage', root), cap = $('.hst-cap', root), prev = $('.hst-prev', root), next = $('.hst-next', root), dots = [...root.querySelectorAll('.hst-dots i')];
      const finish = () => { if (over || !my.alive || !root.isConnected) return; over = true; try { speechSynthesis.cancel(); } catch (e) { } done({ skip: true }); };
      const draw = () => {
        const s = list[at], speech = sceneSpeech(x, s);
        stage.dataset.t = s.t; stage.innerHTML = sceneHTML(x, s); cap.innerHTML = s.cap;
        dots.forEach((d, i) => d.className = i === at ? 'on' : i < at ? 'done' : '');
        prev.disabled = at === 0;
        next.textContent = at === list.length - 1 ? (opt.nextLabel || '✍️ 써 보기 ▶') : '다음 ▶';
        $$('.hst-word', stage).forEach(b => b.onclick = e => { e.stopPropagation(); SFX.tap(); say(tts(s.words[+b.dataset.w])); });
        say(speech); setRepeat(() => say(speech));
        if (at === list.length - 1) setSeen(x.c);
      };
      const go = d => {
        const now = Date.now(); if (over || now - last < 450) return; last = now;
        if (d > 0 && at === list.length - 1) { SFX.pop(); finish(); return; }
        const to = Math.max(0, Math.min(list.length - 1, at + d)); if (to === at) return;
        at = to; SFX.pop(); draw();
      };
      next.onclick = () => go(1); prev.onclick = () => go(-1);
      stage.onclick = () => { if (at < list.length - 1) go(1); };
      const sk = $('.hst-skip', root); if (sk) sk.onclick = () => { SFX.tap(); finish(); };
      window.__hs = { c: x.c, get at() { return at; }, n: list.length };
      draw();
    };
  }
  window.HJStory = { task, has: c => !!STORY[c], seen: c => seenSet().has(c), _scenes: scenes, _html: sceneHTML, _glyph: glyph };

  /* ---------- 한자섬: 획순 따라 쓰기 = 글자마다 이야기 → 쓰기 ---------- */
  const tr = GAMES.find(g => g.id === 'hjtrace');
  if (tr) {
    tr.desc = '글자가 생긴 이야기 → 순서대로 쓱쓱';
    tr.start = function () {
      levelPick('어느 한자를 써 볼까?', HJ_STAGES.map((n, i) => ({ n, d: `${hjPool(i).filter(x => HJS[x.c]).length}자` })), st => {
        engIntro('✍️', '글자마다 <b>왜 이런 모양인지</b> 이야기를 먼저 보고, 주황색 점에서 시작해서 한 획씩 써 볼까요?', '시작해요! 🖌️', () => {
          const list = hjPick(st, 9).filter(x => HJS[x.c]).slice(0, 3);
          engSeq(list.flatMap(x => [task(x), hjTraceTask(x)]), { title: '✍️ 획순 쓰기 끝!' });
        }, '🦉');
      });
    };
  }
  /* ---------- 한자섬: 탐험 카드 = 이야기 → 쓰기 (3글자) → 다시 맞히기 ---------- */
  if (typeof hjStageTasks === 'function') {
    hjStageTasks = function (st) {
      const tasks = [], pool = hjPick(st, 3);
      pool.forEach(x => { tasks.push(task(x)); if (HJS[x.c]) tasks.push(hjTraceTask(x)); });
      const rec = shuffle(pool.slice().concat(pool.slice(0, 2)));
      rec.forEach((x, k) => tasks.push(done => {
        const my = G, opts = shuffle([x, ...hjDis(x, 3, st)]);
        if (k % 2 === 0) mAsk({
          prompt: '🧠 이 한자의 뜻과 소리는?', say: '이 한자는 무슨 뜻일까요?', visual: `<div class="hj-card"><div class="hj-big">${x.c}</div></div>`,
          kind: 'choice', choices: opts.map(o => hjLabel(o)), answer: hjLabel(x), label: o => `<span class="ko-big" style="font-size:1em">${o}</span>`,
          hints: [x.mn, `소리는 「${x.eum}」이에요.`], onRight: () => hjSay(x),
        }, done);
        else {
          mAsk({
            prompt: `🔎 「${hjLabel(x)}」 한자를 찾아요!`, say: `${x.hun} ${x.eum}. 이 한자를 찾아요.`, visual: `<button class="speak wide" data-ko="${x.hun} ${x.eum}">🔊 듣기</button>`,
            kind: 'choice', choices: opts.map(o => o.c), answer: x.c, label: o => `<span class="hj hj-opt">${o}</span>`,
            hints: [x.mn, '글자가 생긴 그림을 떠올려 봐요.'], onRight: () => hjSay(x),
          }, done);
          try { koBtns(my.body); } catch (e) { }
        }
      }));
      return tasks;
    };
  }

  /* ---------- 모양 ---------- */
  const css = `
#game:has(.hst) #gchar,#game:has(.hst) .bubble,#game:has(.hst) #combo{display:none!important}
#game #gbody:has(>.hst){padding:8px 10px 10px}
.hst{flex:1 1 0;min-height:0;width:100%;max-width:1000px;display:flex;flex-direction:column;gap:8px;word-break:keep-all}
.hst-stage{flex:1 1 0;min-height:0;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px;background:#fff;border:3px solid #eadfc6;border-radius:24px;overflow:hidden;cursor:pointer;container-type:size;color:#1b1612}
.hst-art{flex:1 1 0;min-height:0;min-width:0;width:100%;align-self:stretch;position:relative}
.hst-art>svg{position:absolute;inset:0;width:100%;height:100%}
.hst-title{font-size:clamp(34px,min(9cqw,20cqmin),104px);text-align:center;line-height:1.3;animation:hsIn .7s both}
.hst-in>svg{animation:hsIn .45s both}
.hst-under{opacity:.42}
.hst-halo{animation:hsIn .5s both}
.hst-ink{stroke-dasharray:1 2;stroke-dashoffset:1;opacity:0;animation-name:hsInk;animation-fill-mode:forwards;animation-timing-function:linear}
@keyframes hsInk{0%{stroke-dashoffset:1;opacity:0}2%{opacity:1}100%{stroke-dashoffset:0;opacity:1}}
@keyframes hsIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.hst-ask{display:flex;align-items:center;justify-content:center;gap:3cqw;width:100%;height:100%;min-height:0}
.hst-ask>.hst-art{flex:1 1 0;height:100%}
.hst-me{flex:none;display:flex;flex-direction:column;align-items:center;line-height:1}
.hst-me .avatar{font-size:clamp(56px,24cqmin,170px)!important}
.hst-qm{display:flex;gap:.35em;font-size:clamp(28px,9cqmin,70px);margin-bottom:.15em;color:#e8590c}
.hst-qm i{font-style:normal;animation:hsQ 1.4s ease-in-out infinite}.hst-qm i:nth-child(2){animation-delay:.2s;transform:translateY(-.3em)}.hst-qm i:nth-child(3){animation-delay:.4s}
@keyframes hsQ{0%,100%{translate:0 0}50%{translate:0 -.18em}}
@container (max-aspect-ratio:1/1){.hst-ask{flex-direction:column;gap:2cqh}.hst-ask>.hst-art{width:100%;height:auto}.hst-words{flex-direction:column}.hst-word{font-size:clamp(19px,6cqw,34px)}.hst-words>.hst-gl{width:100%;flex:1 1 0}.hst-words>.hst-list{width:100%;flex:none}}
.hst-label{flex:none;display:flex;align-items:center;gap:.35em;font-size:clamp(28px,9cqmin,66px);line-height:1.2;animation:hsIn .5s .9s both}
.hst-label b{display:grid;place-items:center;width:1.45em;height:1.45em;border:.08em solid #1b1612;border-radius:50%;color:#1c6fd1;font-weight:400}
.hst-tag{flex:none;background:#ffe066;border-radius:999px;padding:4px 18px;font-size:clamp(18px,5cqmin,34px)}
.hst-words{display:flex;align-items:center;justify-content:center;gap:3cqw;width:100%;height:100%;min-height:0}
.hst-gl{display:flex;flex-direction:column;align-items:center;width:34%;height:100%;min-height:0}
.hst-gl .hst-label{animation:none;font-size:clamp(26px,8cqmin,56px)}
.hst-list{flex:1;display:flex;flex-direction:column;gap:clamp(8px,2.5cqh,20px);min-width:0}
.hst-word{background:#ffb400;color:#fff;border-radius:14px;padding:.35em .6em;font-size:clamp(20px,min(4cqw,8cqmin),44px);line-height:1.6;text-align:left;text-shadow:0 1px 2px rgba(0,0,0,.35);word-break:keep-all;animation:hsIn .45s both}
.hst-word ruby{color:#0b4f9e;background:#fff;border-radius:8px;padding:0 .12em;margin:0 .06em;text-shadow:none;font-family:'Noto Serif KR','Noto Serif CJK KR','Batang',serif;font-weight:700}
.hst-word rt{font-family:'Jua',sans-serif;font-weight:400;font-size:.5em;color:#0b4f9e}
.hst-cap{flex:none;display:flex;align-items:center;justify-content:center;min-height:2.9em;padding:8px 14px;background:#17130f;color:#fff;border-radius:14px;text-align:center;line-height:1.35;font-size:clamp(18px,min(4.8vw,3.8vh),32px)}
.hst-nav{flex:none;display:flex;gap:8px;align-items:center;padding-bottom:6px}
.hst-nav .bigbtn{flex:none;font-size:clamp(17px,4.4vw,26px);padding:10px 18px;white-space:nowrap}
.hst-prev:disabled{opacity:.35}
.hst-dots{flex:1;min-width:0;display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
.hst-dots i{width:9px;height:9px;border-radius:50%;background:#d9cfba}.hst-dots i.done{background:#b9a67c}.hst-dots i.on{background:#e8590c}
@media (max-width:430px){.hst-dots{visibility:hidden}.hst-nav .bigbtn{padding:10px 14px}}
`;
  document.head.insertAdjacentHTML('beforeend', `<style id="hst-css">${css}</style>`);
})();
