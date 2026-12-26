/* 3학년 수학 방 — 한 방 = 단원(실험·문제) + 새 「왜?」 흐름.
   2022 개정 교육과정 3~4학년군 성취기준 가운데 3학년 교과서 단원만 담아요. */
(() => {
if (!window.MFLOW || !window.MFART) return;
const { tx, svg, acorn, squirrel } = window.MFART;
const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
const blue = (inner, label) => svg(bg('#eaf6ff') + inner, label);
const cream = (inner, label) => svg(bg('#fff8e8') + inner, label);
const style = css => document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

/* 방 등록: 탑(3층)에 올리고, 새 흐름을 붙여요 */
function room(R) {
  const ui = MATH_UNITS.length;
  const u = Object.assign({ g: 3, boss(k) { return this.gen(2, 2 + k); } }, R.unit);
  addUnit(u);
  regGame({ id: u.id, isl: 'num', hidden: true, name: `${u.g}-${u.s} ${u.name}`, icon: u.icon, color: '#e0e7ff', desc: u.name, need: 0, parent: 'mtower', start() { mRunUnit(u, ui); } });
  window.MORE_CONCEPT = Object.assign(window.MORE_CONCEPT || {}, { [u.id]: u.concept });
  if (R.css) style(R.css);
  const Q = R.predict, PL = R.plans.items, keys = Object.keys(PL);
  MFLOW.add({
    id: u.id, icon: u.icon, title: R.title, story: R.story, think: R.think,
    know(env) {
      const K = R.know;
      env.art_(K.art());
      env.ask('count', K.q, K.choices, K.answer, [K.hint], K.fb, () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say(Q.say, P.pick === Q.right ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(Q.done()); done_(); env.ready(Q.next); return; }
      env.art_(Q.art());
      env.say(Q.q, '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      Q.picks.concat('모르겠어요').forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          Q.whys.concat('그냥 그럴 것 같아요').forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go(Q.go); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(Q.done()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready(Q.next); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st, A = R.plans.ask;
      env.art_(R.plans.art());
      const head = env.say(R.plans.head);
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < keys.length) return; asked = true;
        head.innerHTML = '모두 해 봤어요. 견주어 봐요.';
        env.ask('same', A.q, A.choices, A.answer, [A.hint], A.fb, () => env.ready());
      };
      keys.forEach(k => {
        const v = PL[k], b = env.opt(list, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explainArt: R.explainArt, concept: R.concept, cards: R.cards,
    practice: R.practice.map(i => x => x.gen(2, i)),
    now: R.now, wonder: R.wonder, names: R.names,
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>${Q.label}: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>${R.plans.label}, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: R.tips, notes: R.notes,
  });
}

/* =========================================================
   3-1-1 덧셈과 뺄셈: 세 자리 수
   ========================================================= */
{
  /* 수 모형 한 칸 그림: kind 100 | 10 | 1, n개 */
  const pile = (kind, n) => {
    let s = '';
    for (let k = 0; k < n; k++) {
      if (kind === 100) { const x = 4 + (k % 3) * 32, y = 4 + Math.floor(k / 3) * 32; s += `<rect x="${x}" y="${y}" width="28" height="28" fill="#fb923c" stroke="#9a4a10" stroke-width="1.5"/><path d="${[1, 2, 3].map(j => `M${x + j * 7} ${y}v28M${x} ${y + j * 7}h28`).join('')}" stroke="#fdd3ac" stroke-width="1"/>`; }
      else if (kind === 10) { const x = 6 + (k % 6) * 16, y = 4 + Math.floor(k / 6) * 48; s += `<rect x="${x}" y="${y}" width="9" height="42" fill="#60a5fa" stroke="#1d4f91" stroke-width="1.5"/>`; }
      else { const x = 8 + (k % 5) * 19, y = 6 + Math.floor(k / 5) * 19; s += `<rect x="${x}" y="${y}" width="13" height="13" fill="#facc15" stroke="#8a6d00" stroke-width="1.5"/>`; }
    }
    return `<svg viewBox="0 0 102 100" style="width:100%;height:auto;display:block">${s}</svg>`;
  };
  const house = (x, n, c) => `<g transform="translate(${x} 0)"><path d="M-120 210 L0 130 L120 210 Z" fill="${c}" stroke="#7a4a16" stroke-width="6" stroke-linejoin="round"/><rect x="-100" y="210" width="200" height="150" fill="#fdf0d5" stroke="#7a4a16" stroke-width="6"/><rect x="-34" y="268" width="68" height="92" rx="8" fill="#a9713c" stroke="#7a4a16" stroke-width="5"/>${acorn(-66, 250, .5)}${acorn(66, 250, .5)}${tx(0, 420, n + '개', 56, '#1d3b57')}</g>`;
  const houses = (a, b) => `${house(210, a, '#e8890c')}${house(590, b, '#4a7dea')}`;
  const col = (rows, sign, sum, x = 400) => rows.map((r, i) => tx(x + 90, 170 + i * 80, r, 76, '#1d3b57', 'end')).join('') + tx(x - 130, 250, sign, 76, '#1d3b57') + `<path d="M${x - 160} 285 H${x + 110}" stroke="#1d3b57" stroke-width="7"/>` + tx(x + 90, 368, sum, 80, '#c2410c', 'end');

  const PLA = {
    top: { btn: '💯 백의 숫자만 더하기', name: '200 + 100 = 300', ok: false, result: '많이 모자라요', note: '48개와 75개를 빠뜨렸어요', art: () => blue(`${tx(400, 140, '248 + 175', 90)}${tx(400, 300, '200 + 100 = 300 ?', 70, '#c22a30')}${tx(400, 420, '48과 75는 어디에?', 46, '#c22a30')}`, '백의 숫자만 더한 것') },
    glue: { btn: '🧷 더한 수를 나란히 쓰기', name: '3, 11, 13 → 31113', ok: false, result: '터무니없이 커요', note: '두 수 모두 300보다 작은데 3만이 넘어요', art: () => blue(`${tx(400, 140, '248 + 175', 90)}${tx(400, 300, '31113 ?', 90, '#c22a30')}${tx(400, 420, '1000도 안 되는 수끼리인데…', 42, '#c22a30')}`, '숫자를 나란히 쓴 것') },
    parts: { btn: '🧩 백·십·일 따로 더해 모으기', name: '300 + 110 + 13 = 423', ok: true, result: '알 수 있어요', note: '200+100, 40+70, 8+5', art: () => blue(`${tx(400, 110, '200 + 100 = 300', 60, '#a5520a')}${tx(400, 200, '40 + 70 = 110', 60, '#1d4f91')}${tx(400, 290, '8 + 5 = 13', 60, '#7a6000')}${tx(400, 420, '300 + 110 + 13 = 423', 64, '#c2410c')}`, '자리별로 더해 모으기') },
    carry: { btn: '⬆️ 일의 자리부터 올려 가며', name: '받아올림 → 423', ok: true, result: '알 수 있어요', note: '10이 되면 윗자리에 1을 올려요', art: () => blue(`${tx(421, 100, '1', 40, '#c2410c')}${tx(375, 100, '1', 40, '#c2410c')}${col(['248', '175'], '+', '423')}`, '세로로 받아올려 더하기') },
  };

  room({
    unit: {
      id: 'm311', s: 1, name: '덧셈과 뺄셈', icon: '➕',
      concept: '세 자리 수는 같은 자리끼리 더하고 빼요. 10이 되면 윗자리로 받아올리고, 모자라면 윗자리의 1을 10으로 바꿔 와요.',
      explore() {
        const c = { 100: 5, 10: 12, 1: 14 };
        const el = h(`<div class="m311-x" style="width:100%;max-width:440px;display:flex;flex-direction:column;gap:6px;align-items:stretch;margin:auto">
          <div class="m311-c" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="1" style="font-size:20px;padding:10px 2px;white-space:nowrap;min-width:0">낱개 10개<br>→ 십 1개</button><button class="bigbtn alt" data-k="10" style="font-size:20px;padding:10px 2px;white-space:nowrap;min-width:0">십 10개<br>→ 백 1개</button></div>
          <div class="m311-l" style="display:flex;flex-direction:column;gap:3px;font-size:18px;text-align:center"></div></div>`);
        const draw = () => $('.m311-c', el).innerHTML = [100, 10, 1].map(k => `<div style="background:#fff;border:3px solid #cbd5e1;border-radius:14px;padding:4px;text-align:center;font-size:18px">${k === 100 ? '백' : k === 10 ? '십' : '낱개'} ${c[k]}개${pile(k, c[k])}</div>`).join('');
        draw();
        $$('button', el).forEach(b => b.onclick = () => {
          const k = +b.dataset.k;
          if (c[k] < 10) { SFX.no(); toast('10개가 안 돼서 바꿀 수 없어요'); return; }
          c[k] -= 10; c[k * 10]++; SFX.unlock(); draw(); b.disabled = true; b.style.opacity = .45;
          $('.m311-l', el).appendChild(h(`<div>${k === 1 ? '낱개 10개가 십 1개로' : '십 10개가 백 1개로'} → 백 ${c[100]}, 십 ${c[10]}, 낱개 ${c[1]}</div>`));
        });
        return {
          prompt: '10개씩 바꿔 정리해요.<br><b>356 + 278</b>은?', visual: el, kind: 'num', check: v => c[1] < 10 && c[10] < 10 && v === 634,
          hints: ['낱개가 10개를 넘어요. 버튼을 눌러 바꿔 봐요.', '낱개와 십을 모두 바꿨나요?', '백의 수, 십의 수, 낱개의 수를 차례로 써 봐요.'],
          wrong: v => (c[1] >= 10 || c[10] >= 10) ? '아직 10개씩 바꿀 것이 남았어요!' : +v === 524 ? '받아올린 것을 잊었어요!' : null,
        };
      },
      explain: { q: '낱개 10개를 왜 십 1개로 바꿀 수 있을까?', c: [
        { t: '10개가 모이면 바로 윗자리의 1과 같아서', ok: true, fb: '맞아요! 모양만 달라지고 수는 그대로예요.' },
        { t: '낱개는 버려도 되니까', ok: false, fb: '버리면 도토리 수가 줄어들어요.' },
        { t: '십이 더 예뻐서', ok: false, fb: '바꾼 뒤에도 수가 같아야 해요.' }] },
      gen(lv, i) {
        const t = i % 4;
        if (t === 0) {
          const h1 = rand(1, 4), t1 = rand(3, 9), o1 = rand(4, 9), a = h1 * 100 + t1 * 10 + o1, b = rand(1, 8 - h1) * 100 + rand(10 - t1, 9) * 10 + rand(10 - o1, 9), s = a + b;
          return { prompt: `${a} + ${b} = ?`, visual: '<div class="mbig">🌰 ＋ 🌰</div>', kind: 'num', answer: s, hints: ['같은 자리끼리 줄을 맞춰요.', '일의 자리부터 더해요. 10이 넘으면 어떻게 할까?', '받아올린 1을 윗자리에 더했나요?'], wrong: v => (+v === s - 10 || +v === s - 100 || +v === s - 110) ? '받아올림을 빠뜨렸어요!' : null };
        }
        if (t === 1) {
          const h1 = rand(5, 9), t1 = rand(0, 4), o1 = rand(0, 4), a = h1 * 100 + t1 * 10 + o1, b = rand(1, h1 - 2) * 100 + rand(t1 + 1, 9) * 10 + rand(o1 + 1, 9), d = a - b;
          return { prompt: `${a} − ${b} = ?`, visual: '<div class="mbig">🌰 − 🌰</div>', kind: 'num', answer: d, hints: ['일의 자리에서 뺄 수 없으면 십의 자리에서 10을 가져와요.', '가져온 만큼 윗자리는 1 작아져요.', '뺀 답에 빼는 수를 더하면 처음 수가 되나요?'], wrong: v => +v === d + 10 || +v === d + 100 || +v === d + 110 ? '윗자리에서 1 가져온 것을 잊었어요!' : null };
        }
        if (t === 2) {
          const x = rand(2, 4), y = rand(2, 4), a = x * 100 + pick([-3, -2, 2, 4]), b = y * 100 + pick([-4, -1, 3, 5]), s = (x + y) * 100;
          return { prompt: `${a} + ${b}를 어림하면 얼마쯤일까?`, visual: '<div class="mbig">🔍</div>', kind: 'choice', choices: [s - 200, s - 100, s, s + 100].map(n => `약 ${n}`), answer: `약 ${s}`, hints: ['각 수가 몇백에 가까운지 봐요.', `${a}는 몇백에 가까울까?`, '가까운 몇백끼리 더해요.'] };
        }
        const a = rand(6, 9) * 100 + rand(0, 4) * 10 + rand(0, 4), b = rand(2, 4) * 100 + rand(5, 9) * 10 + rand(5, 9), d = a - b;
        return { prompt: `도서관 책 <b>${a}권</b> 중 <b>${b}권</b>을 빌려 갔어요. 남은 책은?`, visual: '<div class="mbig">📚</div>', kind: 'num', answer: d, hints: ['빌려 가면 늘어날까, 줄어들까?', '큰 수에서 작은 수를 빼요.', '모자라는 자리는 윗자리에서 10을 가져와요.'], wrong: v => +v === a + b ? '빌려 가면 줄어들어요!' : null };
      },
    },
    title: '큰 수는 어떻게 더할까?',
    story: {
      art: () => cream(`${tx(400, 72, '다람이의 도토리 창고 두 곳', 46)}${houses(356, 278)}${tx(400, 476, '모두 몇 개일까?', 42, '#c22a30')}`, '도토리 창고 두 곳'),
      text: '{name}, 다람이가 두 창고의 도토리를 세었어요. <em>356개</em>와 <em>278개</em>!',
      sub: '겨울 동안 먹을 도토리는 모두 몇 개일까요?',
    },
    think: { art: () => cream(`${houses(356, 278)}`, '두 창고'), q: '이렇게 <em>큰 수</em>를 <em>더하려면</em> 어떻게 해야 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 세요', '백·십·낱개끼리 따로 더해요', '앞의 숫자만 더해요', '잘 모르겠어요'] },
    know: { art: () => blue(`${tx(400, 250, '30 + 40 = ?', 110)}`, '삼십 더하기 사십'), q: '먼저 할 줄 아는 것! <em>30 + 40</em>은?', choices: ['7', '70', '34'], answer: '70', hint: '10이 3개와 4개예요.', fb: '맞아요! 10이 7개라서 70이에요.' },
    predict: {
      art: () => blue(`${tx(400, 80, '356 + 278', 66)}${houses(356, 278)}`, '삼백오십육 더하기 이백칠십팔'),
      done: () => blue(`${tx(400, 90, '300 + 200 = 500', 62, '#1d5b8f')}${tx(400, 210, '56 + 78 → 100보다 커요', 54, '#1d3b57')}${tx(400, 360, '그래서 600보다 많아요', 60, '#c2410c')}`, '어림하기'),
      q: '356 + 278은 <em>600</em>보다 많을까, 적을까?', picks: ['600보다 적어요', '딱 600이에요', '600보다 많아요'], right: '600보다 많아요',
      whys: ['300+200에 남은 수도 생각했어요', '앞 숫자만 봤어요', '큰 수라서 많을 것 같아요'], go: '🔍 어림해 보기',
      say: '300 + 200 = 500인데 남은 56과 78을 더하면 <em>100보다 커요</em>. 그래서 600보다 많아요.', next: '정확히 구하는 법 찾기 ▶', label: '356 + 278이 600보다 많은지 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 200, '248 + 175', 100)}${tx(400, 360, '어떻게 더할까?', 54, '#1d5b8f')}`, '이백사십팔 더하기 백칠십오'),
      head: '<em>248 + 175</em>를 <em>네 가지</em>로 해 봐요.', items: PLA, label: '248 + 175 해 보기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['같은 자리끼리 더했어요', '앞 숫자만 더했어요', '숫자를 나란히 붙였어요'], answer: '같은 자리끼리 더했어요', hint: '백은 어떤 수와 더했나요?', fb: '발견! <em>같은 자리끼리</em> 더하고, 10이 되면 윗자리로 올려요.' },
    },
    explainArt: () => cream(`${tx(400, 80, '낱개 14개', 54)}${Array.from({ length: 14 }, (_, k) => `<rect x="${250 + (k % 5) * 64}" y="${140 + Math.floor(k / 5) * 72}" width="46" height="46" rx="6" fill="#facc15" stroke="#8a6d00" stroke-width="4"/>`).join('')}`, '낱개 열네 개'),
    concept: i => {
      if (i === 0) return cream(`${tx(400, 70, '같은 자리끼리 줄 맞추기', 46)}${col(['356', '278'], '+', '634')}${tx(400, 462, '일 → 십 → 백', 44, '#1d5b8f')}`, '세로셈');
      if (i === 1) return cream(`${tx(400, 70, '10이 되면 받아올림', 48)}${tx(170, 250, '낱개 14', 56)}<path d="M290 232 H360 M338 210 L364 232 L338 254" fill="none" stroke="#c2410c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><rect x="440" y="150" width="30" height="170" fill="#60a5fa" stroke="#1d4f91" stroke-width="5"/>${[0, 1, 2, 3].map(k => `<rect x="${540 + (k % 2) * 62}" y="${180 + Math.floor(k / 2) * 62}" width="44" height="44" rx="6" fill="#facc15" stroke="#8a6d00" stroke-width="4"/>`).join('')}${tx(455, 390, '십 1', 52, '#1d4f91')}${tx(595, 390, '낱개 4', 52, '#7a6000')}`, '낱개 열네 개는 십 하나와 낱개 넷');
      if (i === 2) return cream(`${tx(400, 70, '모자라면 받아내림', 48)}${col(['532', '178'], '−', '354')}${tx(400, 462, '윗자리 1을 아래 10으로 바꿔요', 40, '#1d5b8f')}`, '받아내림 뺄셈');
      return cream(`${tx(400, 100, '어림으로 확인하기', 52)}${tx(400, 230, '398 + 205', 90)}${tx(400, 340, '400 + 200 = 600쯤', 62, '#1d5b8f')}${tx(400, 440, '답이 603이면 알맞아요', 46, '#c2410c')}`, '어림하기');
    },
    cards: [
      { t: '<em>같은 자리끼리</em> 줄을 맞춰 일의 자리부터 계산해요.' },
      { t: '10이 되면 윗자리로 <em>받아올려요</em>.', say: '십이 되면 윗자리로 받아올려요.' },
      { t: '모자라면 윗자리의 1을 10으로 바꾸는 <em>받아내림</em>을 해요.', say: '모자라면 윗자리의 일을 십으로 바꾸는 받아내림을 해요.' },
      { t: '<em>어림</em>해 보면 답이 알맞은지 알 수 있어요.' },
    ],
    practice: [0, 1, 2, 3],
    now: { art: () => cream(`${houses(356, 278)}`, '두 창고'), q: '다람이에게 <em>큰 수를 더하는 방법</em>을 알려 줄래?', sub: '10이 되면 어떻게 하는지도 말해 봐요.', picks: ['앞 숫자만 더하면 돼', '같은 자리끼리 더하고 10이 되면 올려', '숫자를 나란히 붙이면 돼', '아직 잘 모르겠어요'] },
    wonder: ['네 자리 수도 똑같이 할까?', '1000은 100이 몇 개일까?', '우리 집 계단은 모두 몇 칸일까?', '지금은 없어요'],
    names: { count: '몇십 더하기', same: '같은 자리끼리' },
    tips: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '집에서: 가격표 두 개를 먼저 어림한 뒤 정확히 더하기', '틀리면 답을 말하기보다 “어느 자리에서 10이 넘었어?”', '어려워하면 2학년 「덧셈과 뺄셈」 방을 먼저 다시 해 보기'],
    notes: ['다람이의 창고는 이야기예요.', '교육과정: 3학년 1학기 「덧셈과 뺄셈」(세 자리 수의 덧셈과 뺄셈, [4수01-03]).'],
  });
}

/* =========================================================
   3-1-2 평면도형: 선분·반직선·직선, 각·직각, 직각삼각형·직사각형·정사각형
   ========================================================= */
{
  const INK = '#1d3b57';
  const poly = (pts, fill = '#bfe0ff', sw = 7) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const unit = (a, b) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return [x / l, y / l]; };
  /* 꼭짓점 v에 직각 자(삼각자 모서리)를 댄 그림: 한 변은 v→p 에 맞추고, 도형 안쪽(q 쪽)으로 직각 */
  const tool = (v, p, q, len = 62) => {
    const u = unit(v, p), w = unit(v, q); let n = [-u[1], u[0]];
    if (n[0] * w[0] + n[1] * w[1] < 0) n = [-n[0], -n[1]];
    const at = (a, b) => [v[0] + u[0] * a + n[0] * b, v[1] + u[1] * a + n[1] * b].map(x => x.toFixed(1)).join(',');
    return `<path d="M${at(0, 0)} L${at(len, 0)} L${at(0, len)} Z" fill="#fdba74" fill-opacity=".75" stroke="#c2410c" stroke-width="4" stroke-linejoin="round"/><path d="M${at(16, 0)} L${at(16, 16)} L${at(0, 16)}" fill="none" stroke="#c2410c" stroke-width="4"/>`;
  };
  const mark = (v, p, q, len = 24, c = '#15803d') => {
    const u = unit(v, p), w = unit(v, q), at = (a, b) => [v[0] + u[0] * a + w[0] * b, v[1] + u[1] * a + w[1] * b].map(x => x.toFixed(1)).join(',');
    return `<path d="M${at(len, 0)} L${at(len, len)} L${at(0, len)}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`;
  };
  const marks = pts => pts.map((v, k) => mark(v, pts[(k + 1) % pts.length], pts[(k + pts.length - 1) % pts.length])).join('');

  /* 창틀 두 개: 가 = 기울어진 네모, 나 = 직사각형 */
  const GA = [[90, 150], [310, 150], [350, 380], [130, 380]], NA = [[480, 150], [710, 150], [710, 380], [480, 380]];
  const frames = extra => `${poly(GA, '#fdf0d5', 14)}${poly(NA, '#fdf0d5', 14)}${tx(220, 450, '가', 46)}${tx(595, 450, '나', 46)}${extra || ''}`;

  /* 연습용 작은 그림 */
  const pic = inner => `<svg viewBox="0 0 400 300" style="width:100%;max-width:400px;max-height:34vh;height:auto;display:block;margin:auto">${inner}</svg>`;
  const turn = (pts, deg, cx = 200, cy = 150) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return pts.map(([x, y]) => [Math.round(cx + (x - cx) * c - (y - cy) * s), Math.round(cy + (x - cx) * s + (y - cy) * c)]); };
  const SH = {
    rect: [[90, 85], [310, 85], [310, 215], [90, 215]],
    square: [[125, 75], [275, 75], [275, 225], [125, 225]],
    rtri: [[120, 70], [120, 230], [300, 230]],
    house: [[120, 250], [280, 250], [280, 140], [200, 60], [120, 140]],
    trap: [[110, 80], [230, 80], [310, 220], [110, 220]],
    etri: [[200, 65], [295, 230], [105, 230]],
    slant: [[130, 85], [330, 85], [270, 215], [70, 215]],
    diamond: [[105, 80], [245, 80], [305, 217], [165, 217]],
  };
  const RIGHTS = { rect: 4, square: 4, rtri: 1, house: 3, trap: 2, etri: 0 };

  /* 곧은 선 셋 */
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#c2410c"/>`;
  const head = (x, y, dir) => `<path d="M${x - dir * 22} ${y - 16} L${x} ${y} L${x - dir * 22} ${y + 16}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (kind, y, x1, x2) => {
    const a = kind === '직선' ? x1 - 60 : x1, b = kind === '선분' ? x2 : x2 + 60;
    return `<path d="M${a} ${y}H${b}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${dot(x1, y)}${dot(x2, y)}${b > x2 ? head(b, y, 1) : ''}${a < x1 ? head(a, y, -1) : ''}`;
  };

  const HP = SH.house.map(([x, y]) => [x, y]); // 실험용 집 모양
  const NAMES = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'], RIGHT = [true, true, false, true, false];

  const corner = (kind) => { // 가·나의 왼쪽 위 모서리를 크게
    const off = kind === 'off';
    return off ? [[300, 150], [600, 150], [245, 462]] : [[300, 150], [600, 150], [300, 450]];
  };
  const big = c => `<path d="M${c[1].join(' ')} L${c[0].join(' ')} L${c[2].join(' ')}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
  const PLA = {
    eye: { btn: '👀 눈으로만 보기', name: '눈으로만 보기', ok: false, result: '헷갈려요', note: '조금 기운 각은 눈만으로 알기 어려워요', art: () => blue(`${big([[300, 180], [600, 180], [282, 440]])}${tx(400, 100, '반듯할까, 아닐까?', 48, '#c22a30')}`, '조금 기운 각') },
    sides: { btn: '🔢 변의 수 세기', name: '변의 수 세기', ok: false, result: '둘 다 4개', note: '변의 수가 같아도 모양은 달라요', art: () => blue(`${frames(`${tx(220, 90, '변 4개', 46, '#c22a30')}${tx(595, 90, '변 4개', 46, '#c22a30')}`)}`, '둘 다 변이 네 개') },
    paper: { btn: '📄 종이를 두 번 접어 대기', name: '접은 종이 모서리 대기', ok: true, result: '알 수 있어요', note: '딱 맞으면 반듯한 각이에요', art: () => { const c = corner('off'); return blue(`<path d="M300 150 H450 V300 H300 Z" fill="#fde68a" stroke="#a16207" stroke-width="5"/><path d="M300 225 H450 M375 150 V300" stroke="#a16207" stroke-width="3" stroke-dasharray="10 9"/>${big(c)}${tx(600, 330, '틈이 생겨요', 48, '#c22a30')}${tx(400, 80, '접은 종이를 모서리에 대요', 44)}`, '접은 종이 모서리를 대 보면 틈이 생김'); } },
    ruler: { btn: '📐 삼각자의 직각 대기', name: '삼각자 직각 대기', ok: true, result: '알 수 있어요', note: '딱 맞으면 반듯한 각이에요', art: () => { const c = corner('on'); return blue(`${tool(c[0], c[1], c[2], 190)}${big(c)}${tx(590, 330, '딱 맞아요', 48, '#15803d')}${tx(400, 80, '삼각자를 모서리에 대요', 44)}`, '삼각자 모서리가 딱 맞음'); } },
  };

  room({
    unit: {
      id: 'm312', s: 1, name: '평면도형', icon: '📐',
      concept: '선분·반직선·직선, 그리고 각과 직각. 네 각이 모두 직각이면 직사각형, 네 변의 길이까지 같으면 정사각형이에요.',
      explore() {
        const seen = [];
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:8px">
          <svg viewBox="50 0 300 300" style="width:100%;max-width:380px;max-height:36vh;margin:auto;display:block;overflow:visible"></svg>
          <div class="m312-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;font-size:19px;min-height:30px"></div></div>`);
        const box = $('svg', el);
        const draw = () => {
          box.innerHTML = poly(HP, '#fdf0d5', 6) + seen.map(k => {
            const v = HP[k], p = HP[(k + 1) % 5], q = HP[(k + 4) % 5];
            return tool(v, p, q, 82);
          }).join('') + HP.map(([x, y], k) => `<g data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="23" fill="${seen.includes(k) ? (RIGHT[k] ? '#15803d' : '#b91c1c') : '#2563eb'}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y + 9}" font-size="26" fill="#fff" text-anchor="middle">${NAMES[k]}</text></g>`).join('');
          $$('[data-k]', box).forEach(g => g.onclick = () => {
            const k = +g.dataset.k; if (seen.includes(k)) return;
            seen.push(k); SFX.pop(); draw();
            $('.m312-l', el).appendChild(h(`<span style="padding:2px 10px;border-radius:12px;background:${RIGHT[k] ? '#dcfce7' : '#fee2e2'}">${NAMES[k]} ${RIGHT[k] ? '딱 맞아요' : '틈이 있어요'}</span>`));
          });
        };
        draw();
        return {
          prompt: '동그라미를 눌러 자를 대 봐요.<br><b>직각</b>은 몇 개?', visual: el, kind: 'num', check: v => seen.length === 5 && v === 3,
          hints: ['다섯 곳에 모두 대 봤나요?', '자가 두 변에 딱 맞으면 직각이에요.', '지붕 꼭대기처럼 비스듬해도 딱 맞으면 직각이에요.'],
          wrong: v => seen.length < 5 ? '아직 자를 안 대 본 곳이 있어요!' : +v === 2 ? '비스듬히 놓인 곳도 다시 봐요!' : null,
        };
      },
      explain: { q: '어떤 각이 직각인지 어떻게 알 수 있을까?', c: [
        { t: '직각 자를 대서 두 변에 딱 맞으면 직각', ok: true, fb: '맞아요! 돌려 놓아도 딱 맞으면 직각이에요.' },
        { t: '똑바로 선 ㄴ 모양만 직각', ok: false, fb: '비스듬히 돌려 놓은 직각도 있었어요.' },
        { t: '뾰족하게 생기면 직각', ok: false, fb: '지붕 옆 모서리에는 틈이 있었어요.' }] },
      gen(lv, i) {
        const t = i % 6, deg = () => pick([0, -18, 24, 160, 90]);
        if (t === 4) {
          const L = ['가', '나', '다'], all = shuffle(['line', 'curve', 'bend']);
          const draw = { line: 'M15 70 L105 20', curve: 'M15 75 Q60 -10 105 75', bend: 'M15 75 L60 20 L105 75' };
          return { prompt: '<b>곧은 선</b>은 어느 것?', visual: pic(all.map((k, j) => `<g transform="translate(${j * 133 + 7} 90)"><path d="${draw[k]}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${tx(60, 140, L[j], 34)}</g>`).join('')), kind: 'choice', choices: L, answer: L[all.indexOf('line')], hints: ['자를 대고 그을 수 있는 선이에요.', '휘어지거나 꺾이지 않았는지 봐요.', '한 방향으로 반듯하게 간 선을 골라요.'] };
        }
        if (t === 5) {
          const [a, b, c] = pick([['ㄱ', 'ㄴ', 'ㄷ'], ['ㄹ', 'ㅁ', 'ㅂ'], ['ㅅ', 'ㅇ', 'ㅈ']]);
          const fig = pic(`<path d="M330 70 L90 230 L340 230" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="90" cy="230" r="9" fill="${INK}"/><circle cx="270" cy="110" r="9" fill="${INK}"/><circle cx="270" cy="230" r="9" fill="${INK}"/>${tx(270, 75, a, 40)}${tx(60, 265, b, 40)}${tx(270, 280, c, 40)}`);
          if (rand(0, 1)) return { prompt: '이 각의 <b>꼭짓점</b>은?', visual: fig, kind: 'choice', choices: [`점 ${a}`, `점 ${b}`, `점 ${c}`], answer: `점 ${b}`, hints: ['각은 한 점에서 그은 두 반직선이에요.', '두 반직선이 시작하는 점을 찾아요.', '두 선이 만나는 점이에요.'] };
          return { prompt: '이 각을 바르게 읽은 것은?', visual: fig, kind: 'choice', choices: shuffle([`각 ${a}${b}${c}`, `각 ${b}${a}${c}`, `각 ${a}${c}${b}`]), answer: `각 ${a}${b}${c}`, hints: ['꼭짓점이 어느 점인지 먼저 찾아요.', '각을 읽을 때는 꼭짓점을 가운데에 읽어요.', `꼭짓점 ${b}이 가운데에 와요.`] };
        }
        if (t === 0) {
          const k = pick(['선분', '반직선', '직선']);
          return { prompt: '이 곧은 선의 이름은?', visual: pic(line(k, 150, 120, 280)), kind: 'choice', choices: ['선분', '반직선', '직선'], answer: k, hints: ['화살표가 있는 쪽은 끝없이 뻗어요.', '끝없이 뻗는 쪽이 몇 군데인가요?', '없으면 선분, 한쪽이면 반직선, 양쪽이면 직선이에요.'] };
        }
        if (t === 1) {
          const k = pick(Object.keys(RIGHTS));
          return { prompt: '이 도형에 <b>직각</b>은 몇 개?', visual: pic(poly(turn(SH[k], deg()))), kind: 'num', answer: RIGHTS[k], hints: ['종이를 접어 만든 자를 대 본다고 생각해요.', '비스듬히 놓여 있어도 직각일 수 있어요.', '한 꼭짓점씩 차례로 확인해요.'] };
        }
        if (t === 2) {
          const [q, want, others] = pick([
            ['직각삼각형은 어느 것?', 'rtri', ['etri', 'slant']],
            ['직사각형이 <b>아닌</b> 것은?', 'slant', ['rect', 'square']],
            ['정사각형은 어느 것?', 'square', ['rect', 'diamond']],
          ]);
          const all = shuffle([want, ...others]), L = ['가', '나', '다'];
          const small = (k, j) => `<g transform="translate(${j * 133 + 67} 130) scale(.52) translate(-200 -150)">${poly(SH[k], '#bfe0ff', 12)}</g>${tx(j * 133 + 67, 265, L[j], 34)}`;
          return { prompt: q, visual: pic(all.map(small).join('')), kind: 'choice', choices: L, answer: L[all.indexOf(want)], hints: ['각을 먼저 봐요.', '직각이 몇 개인지 세어 봐요.', '정사각형은 각과 변을 모두 살펴봐요.'] };
        }
        const a = rand(6, 9), b = rand(2, 5), long = rand(0, 1);
        return { prompt: '직사각형이에요. <b>?</b>는 몇 cm?', visual: pic(`${poly([[80, 80], [320, 80], [320, 220], [80, 220]])}${marks([[80, 80], [320, 80], [320, 220], [80, 220]])}${tx(200, 60, a + ' cm', 34)}${tx(36, 162, b + ' cm', 30)}${long ? tx(200, 268, '?', 46, '#c2410c') : tx(358, 162, '?', 46, '#c2410c')}`), kind: 'num', answer: long ? a : b, hints: ['직사각형의 마주 보는 변을 봐요.', '?와 마주 보는 변은 어느 것일까?', '마주 보는 두 변은 길이가 같아요.'] };
      },
    },
    title: '네모면 다 똑같을까?',
    story: {
      art: () => cream(`${tx(400, 76, '다람이가 새 창틀을 만들었어요', 44)}${frames()}`, '창틀 두 개'),
      text: '{name}, 다람이가 창틀을 두 개 만들었어요. 둘 다 <em>네모</em>예요.',
      sub: '그런데 반듯한 창문은 하나에만 딱 맞는대요.',
    },
    think: { art: () => cream(frames(), '창틀 두 개'), q: '<em>반듯한 네모</em>인지 어떻게 <em>알아볼</em>까?', sub: '맞고 틀린 것은 없어요.', picks: ['눈으로 보면 알아요', '모서리에 반듯한 것을 대 봐요', '변이 몇 개인지 세요', '잘 모르겠어요'] },
    know: { art: () => blue(poly([[400, 90], [600, 410], [200, 410]], '#bfe0ff', 10), '세모'), q: '먼저 아는 것! <em>삼각형</em>은 변이 몇 개?', choices: ['2개', '3개', '4개'], answer: '3개', hint: '곧은 선을 하나씩 세어 봐요.', fb: '맞아요! 삼각형은 변이 3개, 꼭짓점도 3개예요.' },
    predict: {
      art: () => cream(`${tx(400, 76, '반듯한 창문을 끼워요', 46)}${frames()}`, '창틀 가와 나'),
      done: () => cream(`${frames(marks(NA))}${tx(220, 90, '모서리가 기울었어요', 36, '#c22a30')}${tx(595, 90, '모서리가 반듯해요', 36, '#15803d')}`, '나의 모서리만 반듯함'),
      q: '<em>반듯한 창문</em>이 딱 맞는 창틀은 어느 것일까?', picks: ['가', '나', '둘 다 맞아요'], right: '나',
      whys: ['모서리가 반듯해 보여서', '네모면 다 맞으니까', '더 커 보여서'], go: '🪟 창문 끼워 보기',
      say: '<em>나</em>에는 딱 맞고, 가에는 틈이 생겨요. 다른 점은 <em>모서리</em>예요.', next: '모서리 알아보기 ▶', label: '반듯한 창문이 맞는 창틀 예상',
    },
    plans: {
      art: () => blue(`${big([[300, 170], [600, 170], [282, 440]])}${tx(400, 90, '이 모서리는 반듯할까?', 48)}`, '어떤 각'),
      head: '모서리를 <em>네 가지</em>로 알아봐요.', items: PLA, label: '모서리 알아보기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['반듯한 모서리를 대 봤어요', '변의 수를 세었어요', '눈으로만 봤어요'], answer: '반듯한 모서리를 대 봤어요', hint: '종이와 삼각자를 어디에 댔나요?', fb: '발견! 종이를 두 번 접은 모서리 같은 각을 <em>직각</em>이라고 해요.' },
    },
    explainArt: () => cream(`${poly([[290, 410], [510, 410], [510, 260], [400, 150], [290, 260]], '#fdf0d5', 9)}${tx(400, 90, '직각은 어디에?', 46)}`, '집 모양'),
    concept: i => {
      if (i === 0) return cream(`${['선분', '반직선', '직선'].map((k, j) => `${tx(130, 122 + j * 140, k, 46)}${line(k, 106 + j * 140, 340, 600)}`).join('')}`, '선분 반직선 직선');
      if (i === 1) { const v = [200, 400], a = [640, 400], b = [200, 110]; return cream(`${tx(400, 68, '각과 직각', 48)}<path d="M${a.join(' ')} L${v.join(' ')} L${b.join(' ')}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>${mark(v, a, b, 46)}${dot(v[0], v[1])}${tx(160, 450, '꼭짓점', 38)}${tx(460, 455, '변', 38)}${tx(150, 250, '변', 38)}${tx(340, 320, '직각', 44, '#15803d')}`, '직각'); }
      if (i === 2) return cream(`${tx(400, 72, '직각삼각형', 50)}${poly([[250, 130], [250, 420], [580, 420]], '#bfe0ff', 9)}${mark([250, 420], [580, 420], [250, 130], 46)}`, '직각삼각형');
      const R1 = [[60, 160], [420, 160], [420, 380], [60, 380]], S1 = [[500, 160], [720, 160], [720, 380], [500, 380]];
      return cream(`${poly(R1, '#bfe0ff', 8)}${marks(R1)}${poly(S1, '#bbf7d0', 8)}${marks(S1)}${tx(240, 110, '직사각형', 46)}${tx(610, 110, '정사각형', 46)}${tx(240, 440, '마주 보는 변이 같아요', 34)}${tx(610, 440, '네 변이 같아요', 34)}`, '직사각형과 정사각형');
    },
    cards: [
      { t: '<em>선분</em>은 두 점까지, <em>반직선</em>은 한쪽으로, <em>직선</em>은 양쪽으로 끝없이 가요.' },
      { t: '한 점에서 그은 두 반직선이 <em>각</em>이에요. 종이를 두 번 접은 모서리 같은 각이 <em>직각</em>!' },
      { t: '<em>직각삼각형</em>은 한 각이 직각인 삼각형이에요.' },
      { t: '네 각이 모두 직각이면 <em>직사각형</em>, 네 변의 길이까지 같으면 <em>정사각형</em>!' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => cream(frames(), '창틀 두 개'), q: '다람이에게 <em>반듯한 창틀</em> 고르는 법을 알려 줄래?', sub: '‘직각’이라는 말도 써 봐요.', picks: ['네모면 다 돼', '네 각이 직각인지 대 보면 돼', '큰 것을 고르면 돼', '아직 잘 모르겠어요'] },
    wonder: ['직각보다 넓은 각도 있을까?', '동그라미에도 각이 있을까?', '우리 집에는 직각이 몇 개나 있을까?', '지금은 없어요'],
    names: { count: '삼각형의 변', same: '모서리에 대 보기' },
    tips: ['집에서: 종이를 두 번 접어 직각 자를 만들고 직각 찾기', '책·창문·타일 가운데 정사각형 찾아보기', '“왜 직사각형이야?” 하고 물어 각과 변을 말하게 하기'],
    notes: ['교육과정: 3학년 1학기 「평면도형」([4수03-01], [4수03-02], [4수03-09], [4수03-10]).', '직각보다 작거나 큰 각의 이름은 4학년 내용이라 쓰지 않았어요.'],
  });
}

/* =========================================================
   3-1-3 나눗셈: 똑같이 나누기, 묶어 덜어내기, 곱셈과의 관계
   ========================================================= */
{
  const nuts = (n, cx, y, per, gap = 36, sc = .4) => Array.from({ length: n }, (_, k) => {
    const r = Math.floor(k / per), inRow = Math.min(per, n - r * per);
    return acorn(cx + (k % per - (inRow - 1) / 2) * gap, y + r * gap * 1.05, sc);
  }).join('');
  const plate = (x, y, w, c = '#e2e8f0') => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 5}" fill="${c}" stroke="#64748b" stroke-width="5"/>`;
  /* n명의 접시에 도토리 q개씩 */
  const plates = (n, q, y = 280, label = true) => Array.from({ length: n }, (_, k) => {
    const x = (800 / n) * (k + .5), w = 700 / n;
    return `${plate(x, y + 60, w)}${q ? nuts(q, x, y + 30, 3, 38) : ''}${label ? tx(x, y + 150, (k + 1) + '번', 32) : ''}`;
  }).join('');
  const friends = () => Array.from({ length: 4 }, (_, k) => squirrel(100 + k * 200, 470, .6, k > 1, false)).join('');

  const PLA = {
    much: { btn: '🙋 한 명씩 6개 주기', name: '6개씩 주기', ok: false, result: '모자라요', note: '뒤의 친구는 2개, 마지막 친구는 0개', art: () => blue(`${[6, 6, 6, 2, 0].map((q, k) => `${plate(80 + k * 160, 340, 140)}${nuts(q, 80 + k * 160, 278, 2, 40)}${tx(80 + k * 160, 430, q + '개', 40, q === 6 ? '#1d3b57' : '#c22a30')}`).join('')}${tx(400, 90, '20개를 5명에게 6개씩?', 46)}`, '여섯 개씩 주면 모자람') },
    once: { btn: '➖ 20에서 5를 한 번 빼기', name: '20 − 5', ok: false, result: '15개가 남아요', note: '한 번 빼면 1개씩만 준 거예요', art: () => blue(`${tx(400, 150, '20 − 5 = 15', 90)}${tx(400, 290, '한 명에 1개씩 주고', 48)}${tx(400, 380, '15개가 아직 남았어요', 52, '#c22a30')}`, '한 번만 뺀 것') },
    turns: { btn: '🔁 하나씩 돌아가며 주기', name: '돌아가며 주기', ok: true, result: '4개씩', note: '4바퀴 돌면 20개가 모두 없어져요', art: () => blue(`${plates(5, 4, 250, false)}${tx(400, 90, '4바퀴 → 4개씩', 56, '#15803d')}${tx(400, 455, '20개를 모두 나눴어요', 40)}`, '다섯 접시에 네 개씩') },
    times: { btn: '✖️ 곱셈으로 생각하기', name: '5 × □ = 20', ok: true, result: '□ = 4', note: '5명이 4개씩이면 20개', art: () => blue(`${tx(400, 130, '5 × □ = 20', 90)}${tx(400, 270, '5 × 3 = 15  모자라요', 48, '#64748b')}${tx(400, 380, '5 × 4 = 20  딱 맞아요', 56, '#15803d')}`, '곱셈구구로 찾기') },
  };

  room({
    unit: {
      id: 'm313', s: 1, name: '나눗셈', icon: '➗',
      concept: '똑같이 나누거나 같은 수씩 묶는 것을 나눗셈이라고 해요. 나눗셈의 몫은 곱셈구구로 찾을 수 있어요.',
      explore() {
        let left = 18, round = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:8px;text-align:center">
          <div class="m313-s" style="font-size:22px"></div>
          <svg viewBox="0 90 420 94" style="width:100%;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:22px">🔁 한 바퀴 돌리기</button>
          <div class="m313-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;font-size:17px"></div></div>`);
        const draw = () => {
          $('.m313-s', el).textContent = `남은 도토리 ${left}개`;
          $('svg', el).innerHTML = [0, 1, 2].map(k => `${plate(70 + k * 140, 150, 130)}${nuts(round, 70 + k * 140, 118, 3, 36, .38)}`).join('');
        };
        draw();
        const btn = $('button', el);
        btn.onclick = () => {
          if (!left) return;
          left -= 3; round++; SFX.pop(); draw();
          $('.m313-l', el).appendChild(h(`<span style="padding:2px 8px;border-radius:10px;background:#e0f2fe">${round}바퀴 → 남은 ${left}</span>`));
          if (!left) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: '세 접시에 똑같이 나눠요.<br><b>18 ÷ 3</b>은?', visual: el, kind: 'num', check: v => left === 0 && v === 6,
          hints: ['남은 도토리가 0이 될 때까지 돌려요.', '접시 하나에 몇 개가 놓였나요?', '3 × □ = 18을 떠올려요.'],
          wrong: v => left ? '아직 나눠 줄 도토리가 남았어요!' : +v === 3 ? '3은 접시 수예요. 한 접시에는 몇 개?' : null,
        };
      },
      explain: { q: '18 ÷ 3 = 6이 맞는지 어떻게 확인할까?', c: [
        { t: '6개씩 3접시면 3 × 6 = 18', ok: true, fb: '맞아요! 곱셈으로 되돌아가 보면 알 수 있어요.' },
        { t: '18 − 3 = 15니까', ok: false, fb: '한 번만 빼면 아직 많이 남아 있어요.' },
        { t: '18 + 3 = 21이니까', ok: false, fb: '더하면 처음보다 많아져요.' }] },
      gen(lv, i) {
        const t = i % 4, b = rand(2, 9), c = pick([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== b)), a = b * c;
        if (t === 0) return { prompt: `사탕 <b>${a}개</b>를 <b>${b}명</b>이 똑같이 나눠요. 한 명은 몇 개?`, visual: '<div class="mbig">🍬</div>', kind: 'num', answer: c, hints: ['하나씩 돌아가며 준다고 생각해요.', `${b} × □ = ${a}`, `${b}단에서 ${a}를 찾아요.`], wrong: v => +v === a - b ? '한 번만 빼면 남는 것이 있어요!' : null };
        if (t === 1) return { prompt: `귤 <b>${a}개</b>를 <b>${b}개씩</b> 담아요. 몇 봉지?`, visual: '<div class="mbig">🍊</div>', kind: 'num', answer: c, hints: [`${a}에서 ${b}개씩 덜어내 봐요.`, `몇 번 덜어내면 0이 될까?`, `${b} × □ = ${a}`] };
        if (t === 2) return { prompt: `<b>${b} × ${c} = ${a}</b>를 나눗셈식으로 바르게 바꾼 것은?`, visual: '<div class="mbig">✖️ ↔ ➗</div>', kind: 'choice', choices: shuffle([`${a} ÷ ${b} = ${c}`, `${b} ÷ ${c} = ${a}`, `${c} ÷ ${b} = ${a}`, `${a} − ${b} = ${c}`]), answer: `${a} ÷ ${b} = ${c}`, hints: ['나눗셈은 가장 큰 수에서 시작해요.', '모두 몇 개를 몇 묶음으로 나눌까?', '÷ 앞에는 전체 수를 써요.'] };
        return { prompt: `${a} ÷ ${b} = ?`, visual: '<div class="mbig">➗</div>', kind: 'num', answer: c, hints: [`${b}단 곱셈구구를 떠올려요.`, `${b} × □ = ${a}`, `${b}씩 몇 번 뛰면 ${a}가 될까?`] };
      },
    },
    title: '똑같이 나눠 줄 수 있을까?',
    story: {
      art: () => cream(`${tx(400, 60, '도토리 24개, 친구 4명', 46)}${nuts(24, 400, 110, 12, 46, .48)}${friends()}`, '도토리 스물네 개와 친구 네 명'),
      text: '{name}, 다람이에게 도토리 <em>24개</em>가 있어요. 친구 <em>4명</em>에게 나눠 줄 거예요.',
      sub: '누구도 서운하지 않게 주려면?',
    },
    think: { art: () => cream(`${nuts(24, 400, 110, 12, 46, .48)}${friends()}`, '도토리와 친구들'), q: '모두 <em>똑같이</em> 주려면 <em>어떻게</em> 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 돌아가며 줘요', '먼저 온 친구에게 많이 줘요', '곱셈을 거꾸로 생각해요', '잘 모르겠어요'] },
    know: { art: () => blue(tx(400, 280, '3 × 5 = ?', 120), '삼 곱하기 오'), q: '먼저 아는 것! <em>3 × 5</em>는?', choices: ['8', '15', '35'], answer: '15', hint: '3개씩 5묶음이에요.', fb: '맞아요! 3개씩 5묶음은 15개예요.' },
    predict: {
      art: () => cream(`${tx(400, 60, '24개를 4명이 똑같이', 46)}${nuts(24, 400, 110, 12, 46, .48)}${friends()}`, '도토리 스물네 개와 친구 네 명'),
      done: () => cream(`${plates(4, 6)}${tx(400, 100, '한 명에게 6개씩', 60, '#15803d')}`, '네 접시에 여섯 개씩'),
      q: '한 친구는 도토리를 <em>몇 개</em> 받을까?', picks: ['4개', '6개', '8개'], right: '6개',
      whys: ['하나씩 나눠 주는 걸 생각했어요', '곱셈을 떠올렸어요', '4명이라서 4와 관계있어요'], go: '🌰 나눠 주기',
      say: '4명에게 하나씩 돌아가며 주면 <em>6개씩</em>이에요. 4 × 6 = 24!', next: '나누는 방법 알아보기 ▶', label: '24개를 4명이 나누면 몇 개씩인지 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 100, '20개를 5명에게', 60)}${nuts(20, 400, 180, 10, 56, .55)}${plates(5, 0, 310, false)}`, '도토리 스무 개와 접시 다섯'),
      head: '<em>20개를 5명</em>에게 <em>네 가지</em>로 해 봐요.', items: PLA, label: '20개를 5명에게 나누기',
      ask: { q: '✅ 두 방법의 <em>똑같은 점</em>은?', choices: ['모두 똑같은 수를 가졌어요', '한 명이 많이 가졌어요', '5를 한 번만 뺐어요'], answer: '모두 똑같은 수를 가졌어요', hint: '접시마다 몇 개였나요?', fb: '발견! 똑같이 나누는 것을 <em>나눗셈</em> 20 ÷ 5 = 4로 써요.' },
    },
    explainArt: () => cream(`${plates(3, 6)}${tx(400, 100, '18 ÷ 3 = 6', 70)}`, '세 접시에 여섯 개씩'),
    concept: i => {
      if (i === 0) return cream(`${tx(400, 90, '18 ÷ 3 = 6', 80)}${plates(3, 6, 240, false)}${tx(400, 460, '6이 몫이에요', 46, '#c2410c')}`, '똑같이 나누기');
      if (i === 1) return cream(`${tx(400, 80, '3개씩 묶어 덜어내기', 48)}${Array.from({ length: 6 }, (_, k) => { const x = 160 + (k % 3) * 240, y = 190 + Math.floor(k / 3) * 140; return `<ellipse cx="${x}" cy="${y}" rx="100" ry="50" fill="#e0f2fe" stroke="#1d4f91" stroke-width="5"/>${nuts(3, x, y, 3, 48, .55)}`; }).join('')}${tx(400, 450, '18 ÷ 3 = 6묶음', 52, '#c2410c')}`, '세 개씩 여섯 묶음');
      if (i === 2) return cream(`${tx(400, 110, '곱셈과 나눗셈은 짝', 52)}${tx(400, 240, '3 × 6 = 18', 76, '#1d5b8f')}${tx(400, 340, '18 ÷ 3 = 6', 76, '#c2410c')}${tx(400, 430, '18 ÷ 6 = 3', 76, '#c2410c')}`, '곱셈식과 나눗셈식');
      return cream(`${tx(400, 110, '56 ÷ 7 = □', 80)}${tx(400, 250, '7단에서 56을 찾아요', 52)}${tx(400, 380, '7 × 8 = 56  →  □ = 8', 58, '#15803d')}`, '곱셈구구로 몫 찾기');
    },
    cards: [
      { t: '똑같이 나누는 것을 <em>나눗셈</em>이라고 해요. 18 ÷ 3 = 6에서 6은 <em>몫</em>이에요.', say: '똑같이 나누는 것을 나눗셈이라고 해요. 십팔 나누기 삼은 육, 육은 몫이에요.' },
      { t: '3개씩 <em>묶어 덜어내기</em>도 나눗셈이에요.', say: '세 개씩 묶어 덜어내기도 나눗셈이에요.' },
      { t: '<em>곱셈</em>과 <em>나눗셈</em>은 서로 짝이에요.' },
      { t: '몫은 <em>곱셈구구</em>로 찾을 수 있어요.' },
    ],
    practice: [0, 1, 2, 3],
    now: { art: () => cream(`${plates(4, 6)}${tx(400, 100, '24 ÷ 4', 66)}`, '네 접시에 여섯 개씩'), q: '다람이에게 <em>똑같이 나누는 법</em>을 알려 줄래?', sub: '곱셈 이야기도 해 봐요.', picks: ['먼저 온 친구에게 많이 줘', '하나씩 돌아가며 주거나 곱셈으로 찾아', '4를 한 번만 빼면 돼', '아직 잘 모르겠어요'] },
    wonder: ['딱 나누어지지 않으면 어떻게 할까?', '0개를 나누면 어떻게 될까?', '친구가 100명이면 어떻게 나눌까?', '지금은 없어요'],
    names: { count: '곱셈구구', same: '똑같이 나눠 갖기' },
    tips: ['집에서: 간식을 가족 수대로 똑같이 나눠 보고 나눗셈식 말하기', '같은 상황을 곱셈식과 나눗셈식 둘 다로 말해 보기', '어려워하면 2학년 「곱셈구구」 방을 먼저 다시 해 보기'],
    notes: ['교육과정: 3학년 1학기 「나눗셈」([4수01-05]).', '나머지가 있는 나눗셈은 3학년 2학기에서 배워요.'],
  });
}

/* =========================================================
   3-1-4 곱셈: 몇십몇 × 몇
   ========================================================= */
{
  /* 십 막대 t개와 낱개 o개를 한 줄로 */
  const row = (t, o, y, x0 = 120, dim) => {
    let s = '';
    for (let k = 0; k < t; k++) s += `<rect x="${x0 + k * 130}" y="${y}" width="120" height="30" rx="4" fill="#60a5fa" stroke="#1d4f91" stroke-width="3" opacity="${dim === 't' ? .25 : 1}"/><path d="${Array.from({ length: 9 }, (_, j) => `M${x0 + k * 130 + (j + 1) * 12} ${y}v30`).join('')}" stroke="#1d4f91" stroke-width="2" opacity="${dim === 't' ? .25 : 1}"/>`;
    for (let k = 0; k < o; k++) s += `<rect x="${x0 + t * 130 + 14 + k * 38}" y="${y}" width="30" height="30" rx="5" fill="#facc15" stroke="#8a6d00" stroke-width="3" opacity="${dim === 'o' ? .25 : 1}"/>`;
    return s;
  };
  const rows = (n, t, o, y0, gap, x0, dim) => Array.from({ length: n }, (_, k) => row(t, o, y0 + k * gap, x0, dim)).join('');
  const box = (x, n) => `<g transform="translate(${x} 0)"><path d="M-105 215 L-80 185 H80 L105 215 Z" fill="#e2b97a" stroke="#7a4a16" stroke-width="5" stroke-linejoin="round"/><rect x="-105" y="215" width="210" height="140" fill="#f3d3a0" stroke="#7a4a16" stroke-width="5"/>${acorn(-55, 268, .7)}${acorn(0, 268, .7)}${acorn(55, 268, .7)}${tx(0, 340, n + '개', 44)}</g>`;
  const boxes = () => `${box(160, 23)}${box(400, 23)}${box(640, 23)}`;

  const PLA = {
    add: { btn: '➕ 26과 3 더하기', name: '26 + 3 = 29', ok: false, result: '너무 적어요', note: '한 봉지만 26개이고 거기에 3개를 더한 거예요', art: () => blue(`${tx(400, 130, '26 × 3', 90)}${tx(400, 280, '26 + 3 = 29 ?', 80, '#c22a30')}${tx(400, 400, '26개씩 3묶음이어야 해요', 46)}`, '더하기로 잘못 계산') },
    glue: { btn: '🧷 6×3, 2×3을 나란히 쓰기', name: '6, 18 → 618', ok: false, result: '너무 커요', note: '26이 3번이면 100도 안 돼요', art: () => blue(`${tx(400, 130, '26 × 3', 90)}${tx(400, 280, '618 ?', 100, '#c22a30')}${tx(400, 400, '30 × 3 = 90보다 작아야 해요', 46)}`, '숫자를 나란히 쓴 것') },
    thrice: { btn: '🔁 26을 3번 더하기', name: '26+26+26 = 78', ok: true, result: '알 수 있어요', note: '26개씩 3묶음이에요', art: () => blue(`${tx(400, 110, '26 + 26 + 26 = 78', 66)}${rows(3, 2, 6, 180, 70, 130)}`, '스물여섯 세 줄') },
    split: { btn: '✂️ 20×3과 6×3으로 나누기', name: '60 + 18 = 78', ok: true, result: '알 수 있어요', note: '십과 낱개를 따로 곱해 더해요', art: () => blue(`${tx(400, 130, '20 × 3 = 60', 72, '#1d4f91')}${tx(400, 250, '6 × 3 = 18', 72, '#7a6000')}${tx(400, 380, '60 + 18 = 78', 84, '#c2410c')}`, '십과 낱개를 따로 곱하기') },
  };

  room({
    unit: {
      id: 'm314', s: 1, name: '곱셈', icon: '✖️',
      concept: '몇십몇 × 몇은 낱개와 몇십을 따로 곱해 더해요. 낱개의 곱이 10을 넘으면 십의 자리로, 몇십의 곱이 100을 넘으면 백의 자리로 올려요.',
      explore() {
        const done = {};
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 440 170" style="width:100%;display:block"></svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="t" style="margin:0;font-size:20px;padding:10px 2px">🟦 십만 세기</button><button class="bigbtn alt" data-k="o" style="margin:0;font-size:20px;padding:10px 2px">🟨 낱개만 세기</button></div>
          <div class="m314-l" style="display:flex;flex-direction:column;gap:3px;font-size:21px"></div></div>`);
        const draw = dim => $('svg', el).innerHTML = [0, 1, 2].map(k => {
          const y = 12 + k * 54;
          return `<g opacity="${dim === 't' ? .22 : 1}">${[0, 1].map(j => `<rect x="${40 + j * 118}" y="${y}" width="110" height="34" rx="4" fill="#60a5fa" stroke="#1d4f91" stroke-width="3"/><path d="${Array.from({ length: 9 }, (_, i) => `M${40 + j * 118 + (i + 1) * 11} ${y}v34`).join('')}" stroke="#1d4f91" stroke-width="2"/>`).join('')}</g><g opacity="${dim === 'o' ? .22 : 1}">${[0, 1, 2, 3].map(j => `<rect x="${288 + j * 36}" y="${y}" width="30" height="34" rx="5" fill="#facc15" stroke="#8a6d00" stroke-width="3"/>`).join('')}</g>`;
        }).join('');
        draw();
        $$('button', el).forEach(b => b.onclick = () => {
          const k = b.dataset.k; SFX.pop(); draw(k === 't' ? 'o' : 't');
          if (done[k]) return; done[k] = 1;
          $('.m314-l', el).appendChild(h(k === 't' ? '<div style="color:#1d4f91">십 막대: 20 × 3 = 60</div>' : '<div style="color:#7a6000">낱개: 4 × 3 = 12</div>'));
        });
        return {
          prompt: '한 줄에 24개씩 3줄이에요.<br><b>24 × 3</b>은?', visual: el, kind: 'num', check: v => done.t && done.o && v === 72,
          hints: ['두 버튼을 모두 눌러 봤나요?', '60과 12를 어떻게 할까요?', '낱개 12개 안에는 십이 1개 있어요.'],
          wrong: v => !(done.t && done.o) ? '십과 낱개를 모두 세어 봐요!' : +v === 62 ? '낱개에서 생긴 십 1개를 잊었어요!' : +v === 612 ? '60과 12는 나란히 쓰지 말고 더해요!' : null,
        };
      },
      explain: { q: '4 × 3 = 12에서 생긴 십 1개는 어떻게 할까?', c: [
        { t: '십의 자리로 올려서 6과 더해요', ok: true, fb: '맞아요! 십 6개와 1개를 합하면 7개, 그래서 72예요.' },
        { t: '낱개가 아니니까 버려요', ok: false, fb: '버리면 도토리가 10개 줄어들어요.' },
        { t: '낱개 자리에 12를 다 써요', ok: false, fb: '그러면 612가 돼서 너무 커져요.' }] },
      gen(lv, i) {
        const t = i % 6;
        if (t === 4) {
          const b = rand(2, 4), o = rand(1, Math.floor(9 / b)), tn = rand(Math.floor(9 / b) + 1, 9), a = tn * 10 + o;
          return { prompt: `${a} × ${b} = ?`, visual: '<div class="mbig">✖️ 💯</div>', kind: 'num', answer: a * b, hints: ['낱개부터 곱해요.', `${o} × ${b}, 그리고 ${tn * 10} × ${b}`, '몇십의 곱이 100을 넘으면 백의 자리로 올려요.'] };
        }
        if (t === 5) {
          let a = 47, b = 3;
          for (let k = 0; k < 60; k++) { const bb = rand(3, 9), o = rand(2, 9), tn = rand(2, 9); if (o * bb >= 10 && tn * bb + Math.floor(o * bb / 10) >= 10 && (tn * bb) % 10 + Math.floor(o * bb / 10) < 10) { a = tn * 10 + o; b = bb; break; } }
          const o = a % 10, x = a - o;
          return { prompt: `${a} × ${b} = ?`, visual: '<div class="mbig">✖️ ⬆️ ⬆️</div>', kind: 'num', answer: a * b, hints: ['낱개의 곱부터 구해요.', `${o} × ${b} = ${o * b}, ${x} × ${b} = ?`, '두 곱을 더해요.'], wrong: v => +v === x * b ? '낱개의 곱도 더해야 해요!' : null };
        }
        if (t === 0) { const a = rand(2, 9), b = rand(2, 9); return { prompt: `${a * 10} × ${b} = ?`, visual: '<div class="mbig">🟦 ✖️</div>', kind: 'num', answer: a * 10 * b, hints: [`${a * 10}은 십이 ${a}개예요.`, `십이 ${a} × ${b}개가 돼요.`, `${a} × ${b}를 구하고 0을 붙여요.`], wrong: v => +v === a * b ? '십의 개수예요. 몇십으로 바꿔요!' : null }; }
        if (t === 1) { const b = rand(2, 4), o = rand(1, Math.floor(9 / b)), tn = rand(1, Math.floor(9 / b)), a = tn * 10 + o; return { prompt: `${a} × ${b} = ?`, visual: '<div class="mbig">✖️</div>', kind: 'num', answer: a * b, hints: ['낱개부터 곱해요.', `${o} × ${b}를 일의 자리에 써요.`, `${tn * 10} × ${b}와 더해요.`] }; }
        const b = rand(2, 4), o = rand(Math.floor(9 / b) + 1, 9), tn = rand(1, Math.floor(9 / b)), a = tn * 10 + o, p = a * b, drop = p - Math.floor(o * b / 10) * 10;
        if (t === 2) return { prompt: `${a} × ${b} = ?`, visual: '<div class="mbig">✖️ ⬆️</div>', kind: 'num', answer: p, hints: [`${o} × ${b} = ${o * b}, 십은 올려요.`, `${tn * 10} × ${b} = ${tn * 10 * b}`, `${tn * 10 * b}와 ${o * b}를 더해요.`], wrong: v => +v === drop ? '올림한 십을 잊었어요!' : null };
        return { prompt: `한 상자에 사과 <b>${a}개</b>씩 <b>${b}상자</b>. 모두 몇 개?`, visual: '<div class="mbig">🍎📦</div>', kind: 'num', answer: p, hints: [`${a}개씩 ${b}묶음이에요.`, `${a} × ${b}`, '낱개와 몇십을 따로 곱해 더해요.'], wrong: v => +v === a + b ? '상자 수를 더하지 말고 곱해요!' : null };
      },
    },
    title: '상자째 많으면 어떻게 셀까?',
    story: {
      art: () => cream(`${tx(400, 90, '한 상자에 23개씩, 3상자', 48)}${boxes()}${tx(400, 440, '모두 몇 개일까?', 44, '#c22a30')}`, '도토리 상자 세 개'),
      text: '{name}, 다람이가 도토리를 상자에 담았어요. 한 상자에 <em>23개</em>씩 <em>3상자</em>예요.',
      sub: '곱셈구구에는 23단이 없는데 어떻게 할까요?',
    },
    think: { art: () => cream(boxes(), '상자 세 개'), q: '<em>23개씩 3상자</em>는 <em>어떻게</em> 셀까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 세요', '23을 3번 더해요', '20과 3으로 나눠서 곱해요', '잘 모르겠어요'] },
    know: { art: () => blue(tx(400, 280, '20 × 3 = ?', 120), '이십 곱하기 삼'), q: '먼저 아는 것! <em>20 × 3</em>은?', choices: ['23', '60', '6'], answer: '60', hint: '20을 3번 더해 봐요.', fb: '맞아요! 십이 6개라서 60이에요.' },
    predict: {
      art: () => cream(`${tx(400, 90, '23 × 3', 70)}${boxes()}`, '도토리 상자 세 개'),
      done: () => blue(`${tx(400, 120, '20 × 3 = 60', 70, '#1d4f91')}${tx(400, 240, '3 × 3 = 9', 70, '#7a6000')}${tx(400, 370, '60 + 9 = 69', 80, '#c2410c')}`, '십과 낱개를 따로 곱하기'),
      q: '<em>23 × 3</em>은 얼마일까?', picks: ['63', '69', '26'], right: '69',
      whys: ['20과 3을 따로 곱했어요', '2만 3번 생각했어요', '두 수를 더했어요'], go: '📦 상자 열어 보기',
      say: '20개씩 3상자는 60개, 3개씩 3상자는 9개. 모두 <em>69개</em>예요.', next: '더 큰 낱개도 해 보기 ▶', label: '23 × 3 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 100, '26 × 3 = ?', 80)}${rows(3, 2, 6, 180, 80, 130)}`, '스물여섯 개씩 세 줄'),
      head: '<em>26 × 3</em>을 <em>네 가지</em>로 해 봐요.', items: PLA, label: '26 × 3 해 보기',
      ask: { q: '✅ 두 방법의 <em>같은 점</em>은?', choices: ['26을 3묶음 모두 셌어요', '3을 한 번만 더했어요', '숫자를 붙여 썼어요'], answer: '26을 3묶음 모두 셌어요', hint: '6 세 개와 20 세 개를 다 셌나요?', fb: '발견! 26이 3번이면 <em>26 × 3</em>. 십과 낱개를 따로 곱해 더하면 빨라요.' },
    },
    explainArt: () => cream(`${tx(400, 80, '24 × 3', 66)}${rows(3, 2, 4, 150, 90, 160)}`, '스물네 개씩 세 줄'),
    concept: i => {
      if (i === 0) return cream(`${tx(400, 80, '낱개 먼저 곱하기', 50)}${rows(3, 2, 4, 150, 80, 160, 't')}${tx(400, 450, '4 × 3 = 12', 58, '#7a6000')}`, '낱개만 곱하기');
      if (i === 1) return cream(`${tx(400, 80, '몇십 곱하기', 50)}${rows(3, 2, 4, 150, 80, 160, 'o')}${tx(400, 450, '20 × 3 = 60', 58, '#1d4f91')}`, '몇십 곱하기');
      if (i === 2) return cream(`${tx(440, 90, '1', 46, '#c2410c')}${tx(520, 180, '24', 90, '#1d3b57', 'end')}${tx(520, 290, '3', 90, '#1d3b57', 'end')}${tx(270, 290, '×', 80)}<path d="M240 325 H550" stroke="#1d3b57" stroke-width="7"/>${tx(520, 420, '72', 96, '#c2410c', 'end')}`, '세로로 곱하기');
      return cream(`${tx(400, 110, '어림으로 확인', 52)}${tx(400, 240, '29 × 3', 90)}${tx(400, 350, '30 × 3 = 90쯤', 60, '#1d5b8f')}${tx(400, 450, '답은 90보다 조금 작아요', 42, '#c2410c')}`, '어림하기');
    },
    cards: [
      { t: '<em>낱개</em>부터 곱해요. 4 × 3 = 12' },
      { t: '<em>몇십</em>을 곱해요. 20 × 3 = 60' },
      { t: '낱개에서 생긴 십은 <em>올림</em>해서 더해요. 24 × 3 = 72', say: '낱개에서 생긴 십은 올림해서 더해요. 이십사 곱하기 삼은 칠십이예요.' },
      { t: '<em>어림</em>해 보면 답이 알맞은지 알 수 있어요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => cream(boxes(), '상자 세 개'), q: '다람이에게 <em>큰 수를 곱하는 법</em>을 알려 줄래?', sub: '십과 낱개 이야기를 해 봐요.', picks: ['두 수를 더하면 돼', '십과 낱개를 따로 곱해 더하면 돼', '숫자를 나란히 쓰면 돼', '아직 잘 모르겠어요'] },
    wonder: ['백이 넘는 수도 곱할 수 있을까?', '두 자리 수끼리도 곱할 수 있을까?', '곱셈은 누가 처음 썼을까?', '지금은 없어요'],
    names: { count: '몇십 곱하기', same: '묶음 모두 세기' },
    tips: ['집에서: 달걀판·과자 상자처럼 같은 묶음을 찾아 곱셈으로 말하기', '“십은 몇 번, 낱개는 몇 번?” 하고 물어보기', '어려워하면 2학년 「곱셈구구」 방을 먼저 다시 해 보기'],
    notes: ['교육과정: 3학년 1학기 「곱셈」([4수01-04], 두 자리 수 × 한 자리 수).'],
  });
}

/* =========================================================
   3-1-5 길이와 시간: mm, km, 초
   ========================================================= */
{
  const INK = '#1d3b57';
  /* 시계: 초바늘(빨강)이 sec 초를 가리켜요 */
  /* sec가 null이면 시침·분침만 있는 시계 */
  const clock = (cx, cy, r, sec = 0, nums = true) => {
    const at = (deg, len) => [cx + Math.sin(deg * Math.PI / 180) * len, cy - Math.cos(deg * Math.PI / 180) * len].map(v => v.toFixed(1));
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="${r / 16}"/>`;
    for (let k = 0; k < 60; k++) { const a = at(k * 6, r * .9), b = at(k * 6, r * (k % 5 ? .84 : .78)); s += `<path d="M${a}L${b}" stroke="${INK}" stroke-width="${k % 5 ? 1.5 : 4}"/>`; }
    if (nums) for (let k = 1; k <= 12; k++) { const a = at(k * 30, r * .62); s += `<text x="${a[0]}" y="${+a[1] + r * .06}" font-size="${r * .17}" text-anchor="middle" fill="${INK}">${k}</text>`; }
    if (sec === null) return s + `<path d="M${cx} ${cy}L${at(90, r * .42)}" stroke="${INK}" stroke-width="${r / 12}" stroke-linecap="round"/><path d="M${cx} ${cy}L${at(0, r * .68)}" stroke="${INK}" stroke-width="${r / 20}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r / 14}" fill="${INK}"/>`;
    const tip = at(sec * 6, r * .8), tail = at(sec * 6 + 180, r * .16);
    return s + `<path d="M${tail}L${tip}" stroke="#dc2626" stroke-width="${r / 22}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r / 14}" fill="#dc2626"/>`;
  };
  /* 자: 1mm = 20px, 0은 x=100. fine=false면 cm 눈금만 */
  const ruler = (y, fine = true) => {
    let s = `<rect x="70" y="${y}" width="660" height="110" rx="10" fill="#fde68a" stroke="#a16207" stroke-width="5"/>`;
    for (let k = 0; k <= 30; k++) { if (!fine && k % 10) continue; const x = 100 + k * 20; s += `<path d="M${x} ${y}v${k % 10 ? (k % 5 ? 22 : 34) : 50}" stroke="#713f12" stroke-width="${k % 10 ? 3 : 5}"/>`; if (k % 10 === 0) s += tx(x, y + 92, k / 10, 38, '#713f12', 'middle', false); }
    return s;
  };
  /* 애벌레: 꼬리 끝 x=100, 머리 끝 x=100+L */
  const bug = (y, L = 520) => {
    const x = 100, head = x + L - 96, n = 8, step = (head + 14 - (x + 26)) / n;
    let top = `M${x} ${y}C${x} ${y - 24} ${x + 10} ${y - 36} ${x + 26} ${y - 34}`, bottom = '', folds = '', legs = '';
    for (let k = 0; k < n; k++) {
      const a = x + 26 + k * step;
      top += `C${a + step * .1} ${y - 66} ${a + step * .9} ${y - 66} ${a + step} ${y - 36}`;
      bottom = `C${a + step * .85} ${y + 52} ${a + step * .15} ${y + 52} ${a} ${y + 36}` + bottom;
      if (k) folds += `M${a} ${y - 34}q-10 34 0 68`;
      if (k % 2 === 0 || k > 4) legs += `M${a + step * .32} ${y + 42}q0 20 -11 25q13 9 24 -1q3 -13 0 -24`;
    }
    const e = x + L;
    return `<path d="${legs}" fill="#65a30d" stroke="#365314" stroke-width="4" stroke-linejoin="round"/>
      <path d="${top}L${head + 14} ${y + 36}${bottom}C${x + 10} ${y + 36} ${x} ${y + 22} ${x} ${y}Z" fill="#a3e635" stroke="#3f6212" stroke-width="5" stroke-linejoin="round"/>
      <path d="${folds}" fill="none" stroke="#4d7c0f" stroke-width="4" stroke-linecap="round"/>
      <path d="M${x + 30} ${y - 22}C${x + 150} ${y - 34} ${head - 130} ${y - 34} ${head - 20} ${y - 24}" fill="none" stroke="#ecfccb" stroke-width="8" stroke-linecap="round" stroke-dasharray="26 ${(step - 26).toFixed(1)}"/>
      <path d="M${e - 58} ${y - 40}c-4 -26 8 -40 22 -44M${e - 36} ${y - 38}c6 -22 18 -30 30 -30" fill="none" stroke="#365314" stroke-width="6" stroke-linecap="round"/>
      <path d="M${head} ${y}C${head - 2} ${y - 58} ${e} ${y - 56} ${e} ${y}C${e} ${y + 50} ${head + 2} ${y + 52} ${head} ${y}Z" fill="#84cc16" stroke="#3f6212" stroke-width="5"/>
      <path d="M${e - 46} ${y - 14}c0 -11 16 -11 16 0c0 11 -16 11 -16 0zM${e - 20} ${y - 12}c0 -9 13 -9 13 0c0 9 -13 9 -13 0z" fill="#1f2937"/>
      <path d="M${e - 41} ${y - 18}h5M${e - 16} ${y - 16}h4" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path d="M${e - 44} ${y + 14}q14 14 30 0" fill="none" stroke="#365314" stroke-width="5" stroke-linecap="round"/>`;
  };
  const guide = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#2563eb" stroke-width="4" stroke-dasharray="10 8"/>`;
  const bugArt = (fine, extra = '') => cream(`${bug(170)}${guide(620, 110, 300)}${ruler(290, fine)}${extra}`, '자 위의 애벌레');

  const PLA = {
    cm: { btn: '🔢 큰 눈금만 읽기', name: '큰 눈금만 읽기', ok: false, result: '2 cm', note: '2보다 더 긴데 남는 만큼은 말할 수 없어요', art: () => bugArt(false, tx(400, 470, '2 cm보다 긴데?', 48, '#c22a30')) },
    guess: { btn: '👀 눈대중하기', name: '눈대중', ok: false, result: '3 cm쯤', note: '사람마다 다르게 말해요', art: () => cream(`${bug(230)}${tx(400, 90, '3 cm쯤? 2 cm쯤?', 54, '#c22a30')}`, '애벌레') },
    tick: { btn: '🔍 작은 눈금까지 읽기', name: '작은 눈금까지 읽기', ok: true, result: '2 cm 6 mm', note: '1 cm를 10칸으로 나눈 한 칸이 1 mm예요', art: () => bugArt(true, tx(400, 470, '2 cm 하고 6칸', 50, '#15803d')) },
    mm: { btn: '🐛 작은 칸만 모두 세기', name: '작은 칸 모두 세기', ok: true, result: '26 mm', note: '10칸, 20칸, 그리고 6칸 더', art: () => bugArt(true, tx(400, 470, '10 + 10 + 6 = 26칸', 50, '#15803d')) },
  };

  room({
    unit: {
      id: 'm315', s: 1, name: '길이와 시간', icon: '⏱️',
      concept: '1 cm는 10 mm, 1 km는 1000 m, 1분은 60초예요. 길이는 이미 아는 길이(손가락 너비 약 1 cm)에 견주어 어림해요.',
      explore() {
        let t = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 300 300" style="width:100%;max-width:200px;margin:auto;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:22px;padding:10px">⏩ 10초 가기</button>
          <div class="m315-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;font-size:18px"></div></div>`);
        const draw = () => $('svg', el).innerHTML = clock(150, 150, 144, t % 60);
        draw();
        const btn = $('button', el), name = s => s < 60 ? `${s}초` : `1분${s % 60 ? ' ' + s % 60 + '초' : ''}`;
        btn.onclick = () => {
          if (t >= 70) return;
          t += 10; SFX.pop(); draw();
          $('.m315-l', el).appendChild(h(`<span style="padding:2px 8px;border-radius:10px;background:${t >= 60 ? '#fde68a' : '#e0f2fe'}">${name(t)}</span>`));
          if (t >= 70) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: '<b>1분 10초</b>까지 눌러 봐요.<br>모두 <b>몇 초</b>?', visual: el, kind: 'num', check: v => t >= 70 && v === 70,
          hints: ['1분 10초가 될 때까지 눌러요.', '초바늘이 한 바퀴 돌면 60초예요.', '60초에 10초를 더해요.'],
          wrong: v => t < 70 ? '1분 10초까지 눌러 봐요!' : +v === 110 ? '1분은 100초가 아니라 60초예요!' : null,
        };
      },
      explain: { q: '1분 10초는 왜 70초일까?', c: [
        { t: '1분이 60초라서 60 + 10', ok: true, fb: '맞아요! 초바늘 한 바퀴가 60초예요.' },
        { t: '1분이 100초라서 100 + 10', ok: false, fb: '시계의 작은 눈금은 한 바퀴에 60칸이에요.' },
        { t: '1과 10을 붙여 쓰면 되니까', ok: false, fb: '단위가 다르니 1분을 먼저 초로 바꿔요.' }] },
      gen(lv, i) {
        const t = i % 6;
        if (t === 4) {
          const a = rand(4, 6), b = rand(1, 2), x = rand(1, 5) * 5, y = rand(7, 11) * 5, m = a - b - 1, sec = x + 60 - y, f = (p, q) => `${p}분 ${q}초`;
          return { prompt: `${f(a, x)} − ${f(b, y)} = ?`, visual: '<div class="mbig">⏱️ ➖</div>', kind: 'choice', choices: shuffle([f(m, sec), f(m + 1, sec), f(m + 2, sec), f(m, sec + 10)]), answer: f(m, sec), hints: ['초끼리 뺄 수 있는지 먼저 봐요.', '모자라면 1분을 60초로 바꿔 와요.', '바꿔 온 만큼 분은 1 작아져요.'] };
        }
        if (t === 5) {
          const [what, ic, ans] = pick([['개미 한 마리의 길이', '🐜', 'mm'], ['새 연필의 길이', '✏️', 'cm'], ['교실 긴 쪽의 길이', '🏫', 'm'], ['서울에서 부산까지의 거리', '🚄', 'km']]);
          return { prompt: `<b>${what}</b>를 어림할 때 알맞은 단위는?`, visual: `<div class="mbig">${ic}</div>`, kind: 'choice', choices: ['mm', 'cm', 'm', 'km'], answer: ans, hints: ['손가락 너비가 약 1 cm예요.', '1 cm보다 훨씬 짧을까, 길까?', '100 cm가 1 m, 1000 m가 1 km예요.'] };
        }
        if (t === 0) { const c = rand(2, 9), m = rand(1, 9); return { prompt: `<b>${c} cm ${m} mm</b>는 몇 mm?`, visual: '<div class="mbig">📏</div>', kind: 'num', answer: c * 10 + m, hints: ['1 cm는 10 mm예요.', `${c} cm는 몇 mm?`, `${c * 10}에 ${m}을 더해요.`], wrong: v => +v === c * 100 + m ? '1 cm는 100 mm가 아니라 10 mm예요!' : null }; }
        if (t === 1) { const k = rand(1, 5), m = rand(1, 9) * 100; return { prompt: `<b>${k} km ${m} m</b>는 몇 m?`, visual: '<div class="mbig">🛣️</div>', kind: 'num', digits: 4, answer: k * 1000 + m, hints: ['1 km는 1000 m예요.', `${k} km는 몇 m?`, `${k * 1000}에 ${m}을 더해요.`], wrong: v => +v === k * 100 + m ? '1 km는 1000 m예요!' : null }; }
        if (t === 2) { const m = rand(1, 3), sec = rand(1, 11) * 5; return { prompt: `<b>${m}분 ${sec}초</b>는 몇 초?`, visual: '<div class="mbig">⏱️</div>', kind: 'num', answer: m * 60 + sec, hints: ['1분은 60초예요.', `${m}분은 몇 초?`, `${m * 60}에 ${sec}를 더해요.`], wrong: v => +v === m * 100 + sec ? '1분은 100초가 아니라 60초예요!' : null }; }
        const a = rand(1, 3), x = rand(7, 11) * 5, b = rand(1, 3), y = rand(7, 11) * 5, m = a + b + 1, sec = x + y - 60;
        const f = (p, q) => `${p}분 ${q}초`;
        return { prompt: `${f(a, x)} + ${f(b, y)} = ?`, visual: '<div class="mbig">⏱️ ➕</div>', kind: 'choice', choices: shuffle([f(m, sec), f(m - 1, sec), f(m + 1, sec), f(m, sec + 10)]), answer: f(m, sec), hints: ['초끼리, 분끼리 더해요.', '초의 합이 60을 넘으면 1분이 돼요.', `${x} + ${y} = ${x + y}초는 1분 몇 초?`] };
      },
    },
    title: '더 짧은 것은 어떻게 잴까?',
    story: {
      art: () => cream(`${tx(400, 70, '작은 눈금이 없는 자', 44)}${bug(170)}${guide(620, 110, 300)}${ruler(290, false)}${tx(400, 462, '몇 cm라고 해야 할까?', 42, '#c22a30')}`, '2cm와 3cm 사이의 애벌레'),
      text: '{name}, 다람이가 애벌레의 길이를 재요. <em>2 cm</em>보다 길고 <em>3 cm</em>보다 짧아요.',
      sub: '남는 부분은 뭐라고 말할까요?',
    },
    think: { art: () => bugArt(false), q: '<em>2 cm보다 조금 긴</em> 길이는 <em>어떻게</em> 말할까?', sub: '맞고 틀린 것은 없어요.', picks: ['그냥 2 cm라고 해요', '눈대중으로 말해요', '더 작은 눈금을 만들어요', '잘 모르겠어요'] },
    know: { art: () => blue(clock(400, 250, 220, null), '시계'), q: '먼저 아는 것! <em>1시간</em>은 몇 분?', choices: ['10분', '60분', '100분'], answer: '60분', hint: '긴바늘이 한 바퀴 도는 시간이에요.', fb: '맞아요! 1시간은 60분이에요.' },
    predict: {
      art: () => blue(`${clock(400, 280, 190, 0)}${tx(400, 60, '빨간 바늘이 한 바퀴!', 44, '#c22a30')}`, '빨간 초바늘이 있는 시계'),
      done: () => blue(`${clock(250, 250, 190, 0)}${tx(620, 180, '작은 눈금', 46)}${tx(620, 260, '60칸', 70, '#c2410c')}${tx(620, 350, '60초 = 1분', 50, '#15803d')}`, '초바늘 한 바퀴는 60초'),
      q: '<em>빨간 바늘</em>이 한 바퀴 돌면 시간이 <em>얼마나</em> 지날까?', picks: ['1초', '1분', '1시간'], right: '1분',
      whys: ['작은 눈금이 60칸이라서', '한 바퀴는 늘 1시간이라서', '빨라서 아주 짧을 것 같아서'], go: '⏱️ 바늘 돌려 보기',
      say: '빨간 <em>초바늘</em>은 한 칸에 1초, 한 바퀴 60칸이에요. 그래서 <em>1분</em>!', next: '짧은 길이도 재 보기 ▶', label: '초바늘 한 바퀴의 시간 예상',
    },
    plans: {
      art: () => bugArt(false),
      head: '애벌레를 <em>네 가지</em>로 재 봐요.', items: PLA, label: '애벌레 길이 재기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['더 작은 눈금까지 읽었어요', '눈으로 짐작했어요', '큰 눈금만 읽었어요'], answer: '더 작은 눈금까지 읽었어요', hint: '작은 칸은 1 cm를 몇 칸으로 나눴나요?', fb: '발견! 1 cm를 10칸으로 나눈 한 칸이 <em>1 mm</em>예요.' },
    },
    explainArt: () => blue(`${clock(400, 250, 220, 10)}`, '초바늘이 열 칸 간 시계'),
    concept: i => {
      if (i === 0) return cream(`${tx(400, 80, '1 cm = 10 mm', 68)}${bug(170)}${guide(620, 110, 300)}${ruler(290)}${tx(400, 470, '2 cm 6 mm = 26 mm', 48, '#c2410c')}`, '밀리미터');
      if (i === 1) return cream(`${tx(400, 90, '1 km = 1000 m', 68)}<path d="M80 320 H720" stroke="#64748b" stroke-width="70" stroke-linecap="round"/><path d="M90 320 H710" stroke="#fff" stroke-width="6" stroke-dasharray="30 24"/>${Array.from({ length: 11 }, (_, k) => `<path d="M${80 + k * 64} 250v24" stroke="#1d3b57" stroke-width="5"/>`).join('')}${tx(80, 230, '0', 36)}${tx(720, 230, '1 km', 36)}${tx(400, 440, '100 m씩 10번', 52, '#c2410c')}`, '킬로미터');
      if (i === 2) return cream(`${clock(250, 250, 190, 15)}${tx(620, 200, '1분', 70)}${tx(620, 290, '= 60초', 70, '#c2410c')}`, '초');
      return cream(`${tx(400, 90, '시간의 덧셈', 54)}${tx(580, 210, '2분 40초', 66, '#1d3b57', 'end')}${tx(580, 300, '1분 30초', 66, '#1d3b57', 'end')}${tx(210, 300, '+', 70)}<path d="M180 330 H600" stroke="#1d3b57" stroke-width="7"/>${tx(580, 410, '4분 10초', 70, '#c2410c', 'end')}${tx(400, 475, '60초가 되면 1분으로 올려요', 36, '#1d5b8f')}`, '시간의 덧셈');
    },
    cards: [
      { t: '1 cm를 10칸으로 나눈 한 칸이 <em>1 mm</em>예요.', say: '일 센티미터를 열 칸으로 나눈 한 칸이 일 밀리미터예요.' },
      { t: '1000 m를 <em>1 km</em>라고 해요.', say: '천 미터를 일 킬로미터라고 해요.' },
      { t: '초바늘이 작은 눈금 한 칸 가면 <em>1초</em>, 60초는 <em>1분</em>이에요.' },
      { t: '시간을 더할 때 60초가 되면 <em>1분</em>으로 올리고, 뺄 때 모자라면 1분을 60초로 바꿔요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => bugArt(true), q: '다람이에게 <em>짧은 길이와 시간</em>을 재는 법을 알려 줄래?', sub: 'mm와 초 이야기를 해 봐요.', picks: ['큰 눈금만 읽으면 돼', '더 작은 단위로 나눠서 재면 돼', '눈대중이면 충분해', '아직 잘 모르겠어요'] },
    wonder: ['1 mm보다 작은 것은 어떻게 잴까?', '1초보다 짧은 시간도 있을까?', '우리 집에서 학교까지 몇 km일까?', '지금은 없어요'],
    names: { count: '1시간은 60분', same: '작은 눈금 읽기' },
    tips: ['집에서: 자로 작은 물건을 cm와 mm로 재 보기', '손 씻기 30초, 1분 동안 할 수 있는 일 어림해 보기', '지도 앱에서 집 근처 1 km 찾아보기'],
    notes: ['애벌레 크기는 잘 보이게 크게 그렸고, 자의 눈금도 확대한 그림이에요.', '교육과정: 3학년 1학기 「길이와 시간」([4수03-13]~[4수03-16]).'],
  });
}

/* =========================================================
   3-1-6 분수와 소수: 똑같이 나누기, 분수의 크기, 소수 한 자리
   ========================================================= */
{
  const INK = '#1d3b57';
  /* 막대 떡: ws = 조각 너비 비율, fill = 색칠한 조각 수 */
  const bar = (x, y, w, h_, ws, fill = 0, c = '#f9a8d4') => {
    const sum = ws.reduce((a, b) => a + b, 0); let at = x, s = '';
    ws.forEach((v, k) => { const pw = w * v / sum; s += `<rect x="${at.toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${h_}" fill="${k < fill ? c : '#fff'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`; at += pw; });
    return s;
  };
  const eq = n => Array(n).fill(1);
  /* 세로로 쓴 분수 */
  const fr = (x, y, n, d, size = 60, c = INK) => `${tx(x, y - size * .18, n, size, c)}<path d="M${x - size * .5} ${y}h${size}" stroke="${c}" stroke-width="${size / 11}" stroke-linecap="round"/>${tx(x, y + size * .95, d, size, c)}`;
  const cut = (x, kind) => { // 네모 케이크를 넷으로
    const a = 130, b = 390, m = x + 130;
    const box_ = `<rect x="${x}" y="${a}" width="260" height="260" fill="#fde68a" stroke="${INK}" stroke-width="7"/>`;
    const d = { equal: `M${m} ${a}V${b}M${x} 260h260`, tri: `M${x} ${a}l260 260M${x + 260} ${a}l-260 260`, uneven: `M${x + 60} ${a}V${b}M${x + 100} ${a}V${b}M${x + 210} ${a}V${b}` }[kind];
    return box_ + `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  };
  const two = (q) => `${tx(400, 70, q, 46)}${tx(105, 195, '가', 46)}${bar(170, 140, 540, 90, eq(3))}${tx(105, 345, '나', 46)}${bar(170, 290, 540, 90, eq(4))}`;

  const PLA = {
    any: { btn: '🔪 아무렇게나 4조각', name: '아무렇게나 4조각', ok: false, result: '몫이 달라요', note: '4조각이어도 크기가 제각각이에요', art: () => blue(`${cut(270, 'uneven')}${tx(400, 460, '누구 것이 가장 클까?', 44, '#c22a30')}`, '크기가 다른 네 조각') },
    count: { btn: '🔢 “1조각 먹었어” 말하기', name: '조각 수만 말하기', ok: false, result: '크기를 몰라요', note: '같은 1조각도 큰 것과 작은 것이 있어요', art: () => blue(`${tx(400, 90, '둘 다 1조각', 50, '#c22a30')}${bar(120, 160, 560, 90, eq(2), 1)}${bar(120, 320, 560, 90, eq(8), 1)}`, '크기가 다른 한 조각') },
    equal: { btn: '➕ 똑같이 네모 4조각', name: '똑같이 4로 나누기', ok: true, result: '4개 중 1개', note: '어느 조각을 먹어도 크기가 같아요', art: () => blue(`${cut(270, 'equal')}${tx(400, 460, '4조각의 크기가 같아요', 44, '#15803d')}`, '똑같은 네 조각') },
    tri: { btn: '✖️ 똑같이 세모 4조각', name: '세모 모양으로 똑같이', ok: true, result: '4개 중 1개', note: '모양이 달라도 똑같이 넷이면 돼요', art: () => blue(`${cut(270, 'tri')}${tx(400, 460, '4조각의 크기가 같아요', 44, '#15803d')}`, '세모 모양 똑같은 네 조각') },
  };

  const F = (n, d) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;line-height:1.05;font-size:.85em;margin:0 2px"><span style="border-bottom:2px solid currentColor;padding:0 4px">${n}</span><span>${d}</span></span>`;
  const pic = inner => `<svg viewBox="0 0 400 130" style="width:100%;max-width:420px;height:auto;display:block;margin:auto">${inner}</svg>`;
  const word = (n, d) => `${d}분의 ${n}`;

  room({
    unit: {
      id: 'm316', s: 1, name: '분수와 소수', icon: '🍰',
      concept: '전체를 똑같이 나눈 것 중 몇인지를 분수로 나타내요. 10으로 나눈 하나는 0.1이라고도 써요.',
      explore() {
        let k = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:8px;text-align:center">
          <svg viewBox="0 0 420 90" style="width:100%;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:22px;padding:10px">🖍️ 한 칸 색칠</button>
          <div class="m316-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;font-size:22px"></div></div>`);
        const draw = () => $('svg', el).innerHTML = bar(10, 10, 400, 70, eq(10), k);
        draw();
        const btn = $('button', el);
        btn.onclick = () => {
          if (k >= 6) return;
          k++; SFX.pop(); draw();
          $('.m316-l', el).appendChild(h(`<span style="padding:3px 9px;border-radius:12px;background:#fce7f3">${F(k, 10)}${k === 1 ? ' = 0.1' : ''}</span>`));
          if (k >= 6) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: `여섯 칸을 색칠해 봐요.<br>${F(6, 10)}을 <b>소수</b>로 쓰면?`, visual: el, kind: 'choice', choices: ['6', '0.4', '0.6', '1.6'], answer: '0.6',
          hints: ['첫 칸은 어떻게 썼나요?', '0.1이 몇 개인지 세어 봐요.', '0.1이 6개예요.'],
          wrong: v => k < 6 ? '여섯 칸을 모두 색칠해 봐요!' : String(v) === '6' ? '6은 막대 6개만큼이에요. 6칸은 1보다 작아요!' : null,
        };
      },
      explain: { q: '같은 떡인데 왜 4분의 1이 3분의 1보다 작을까?', c: [
        { t: '더 많이 나누면 한 조각이 작아져서', ok: true, fb: '맞아요! 같은 것을 넷이 나누면 셋이 나눌 때보다 조금씩 가져요.' },
        { t: '4는 3보다 크니까 4분의 1이 더 커요', ok: false, fb: '막대 두 개를 다시 떠올려 봐요. 어느 조각이 길었나요?' },
        { t: '조각 모양이 달라서', ok: false, fb: '모양이 아니라 몇으로 나눴는지가 중요해요.' }] },
      gen(lv, i) {
        const t = i % 5;
        if (t === 4) {
          let x, y;
          if (rand(0, 1)) { x = rand(1, 9); do { y = rand(1, 9); } while (y === x); } else { const one = () => rand(1, 5) * 10 + rand(1, 9); x = one(); do { y = one(); } while (y === x); }
          const f = n => (n / 10).toFixed(1), big = f(Math.max(x, y));
          return { prompt: '더 <b>큰</b> 소수는?', visual: '<div class="mbig">📏 ⚖️</div>', kind: 'choice', choices: shuffle([f(x), f(y)]), answer: big, hints: ['점 앞의 수부터 견줘요.', '점 앞이 같으면 점 뒤의 수를 견줘요.', '0.1이 몇 개인지 세어 봐요.'] };
        }
        if (t === 0) {
          const d = rand(3, 8), n = rand(1, d - 1), a = word(n, d);
          return { prompt: '색칠한 부분은 전체의 몇?', visual: pic(bar(10, 25, 380, 80, eq(d), n)), kind: 'choice', choices: shuffle([...new Set([a, word(d - n, d), word(n, d + 1), word(d, n)])]), answer: a, hints: ['전체를 똑같이 몇으로 나눴나요?', '그중 몇 칸이 색칠됐나요?', '“○분의 △”에서 ○는 전체 칸 수예요.'] };
        }
        if (t === 1) {
          const same = rand(0, 1), d = rand(4, 9), a = rand(1, d - 2), b = rand(a + 1, d - 1), p = rand(2, 5), q = rand(p + 1, 9);
          const big = same ? word(b, d) : word(1, p), small = same ? word(a, d) : word(1, q);
          return { prompt: '더 <b>큰</b> 분수는?', visual: '<div class="mbig">🍰 ⚖️</div>', kind: 'choice', choices: shuffle([big, small]), answer: big, hints: same ? ['나눈 수가 같아요.', '몇 칸을 가졌는지 견주어요.', '칸이 많을수록 커요.'] : ['둘 다 한 조각이에요.', '더 적게 나눈 조각이 커요.', '같은 떡을 떠올려 봐요.'] };
        }
        if (t === 2) {
          const n = rand(2, 9), a = '0.' + n;
          return { prompt: `<b>0.1</b>이 <b>${n}개</b>면?`, visual: '<div class="mbig">📏</div>', kind: 'choice', choices: shuffle([a, String(n), '1.' + n, n + '.1']), answer: a, hints: ['0.1은 1을 10으로 나눈 하나예요.', `${n}칸을 색칠했다고 생각해요.`, '10개가 안 되면 1보다 작아요.'] };
        }
        const w = rand(1, 7), n = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== w)), a = `${w}.${n}`;
        return { prompt: `떡 <b>${w}개</b>와 한 개의 ${F(n, 10)}은 모두 몇 개?`, visual: '<div class="mbig">🍡</div>', kind: 'choice', choices: shuffle([a, `${n}.${w}`, String(w + n), `0.${w}`]), answer: a, hints: [`${F(n, 10)}은 0.${n}이에요.`, `${w}과 0.${n}을 합쳐요.`, '점 앞에는 통째로 있는 수를 써요.'] };
      },
    },
    title: '조각은 어떻게 말할까?',
    story: {
      art: () => cream(`${tx(400, 80, '똑같은 떡 두 개', 46)}${bar(130, 150, 540, 90, [1], 1)}${bar(130, 300, 540, 90, [1], 1)}${tx(400, 462, '나눠 먹으면 뭐라고 말하지?', 42, '#c22a30')}`, '똑같은 떡 두 개'),
      text: '{name}, 다람이네는 떡 하나를 <em>3명</em>이, 토끼네는 똑같은 떡 하나를 <em>4명</em>이 똑같이 나눠 먹어요.',
      sub: '한 사람 몫은 1개도 안 되는데, 뭐라고 말할까요?',
    },
    think: { art: () => cream(two('가: 3명, 나: 4명'), '세 조각 떡과 네 조각 떡'), q: '<em>1개보다 작은 몫</em>은 <em>어떻게</em> 말할까?', sub: '맞고 틀린 것은 없어요.', picks: ['조금이라고 해요', '1조각이라고만 해요', '몇 중의 몇인지 말해요', '잘 모르겠어요'] },
    know: { art: () => blue(`${tx(105, 195, '가', 46)}${bar(170, 140, 540, 90, [1, 1])}${tx(105, 345, '나', 46)}${bar(170, 290, 540, 90, [1, 2.4])}`, '두 가지로 나눈 떡'), q: '먼저 살펴봐요! <em>똑같이</em> 둘로 나눈 것은?', choices: ['가', '나', '둘 다'], answer: '가', hint: '두 조각의 길이를 견주어요.', fb: '맞아요! 가는 두 조각의 크기가 같아요.' },
    predict: {
      art: () => cream(two('똑같은 떡을 한 조각씩'), '세 조각 떡과 네 조각 떡'),
      done: () => cream(`${tx(400, 70, '3조각 중 하나가 더 커요', 46, '#15803d')}${tx(105, 195, '가', 46)}${bar(170, 140, 540, 90, eq(3), 1)}${tx(105, 345, '나', 46)}${bar(170, 290, 540, 90, eq(4), 1)}<path d="M350 130V400" stroke="#2563eb" stroke-width="5" stroke-dasharray="12 10"/>`, '세 조각 중 하나가 네 조각 중 하나보다 큼'),
      q: '<em>한 조각</em>은 어느 쪽이 <em>클까</em>?', picks: ['가(3명)의 조각', '나(4명)의 조각', '똑같아요'], right: '가(3명)의 조각',
      whys: ['적게 나눌수록 조각이 커요', '4가 3보다 커서', '같은 떡이라서'], go: '🍡 조각 견주기',
      say: '같은 떡을 <em>3명</em>이 나누면 <em>4명</em>이 나눌 때보다 한 조각이 커요.', next: '몫을 말하는 법 찾기 ▶', label: '3명 몫과 4명 몫의 크기 예상',
    },
    plans: {
      art: () => blue(`<rect x="270" y="130" width="260" height="260" fill="#fde68a" stroke="${INK}" stroke-width="7"/>${tx(400, 80, '케이크를 4명이', 48)}`, '네모 케이크'),
      head: '<em>4명</em>이 나눠 먹을 방법을 <em>네 가지</em>로 해 봐요.', items: PLA, label: '케이크를 4명이 나누기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['크기가 같은 4조각을 냈어요', '4조각이면 아무래도 됐어요', '큰 조각을 골랐어요'], answer: '크기가 같은 4조각을 냈어요', hint: '조각끼리 겹쳐 보면 어땠을까요?', fb: '발견! 똑같이 4로 나눈 것 중 1을 <em>4분의 1</em>이라고 해요.' },
    },
    explainArt: () => cream(`${tx(105, 195, '3', 46)}${bar(170, 140, 540, 90, eq(3), 1)}${tx(105, 345, '4', 46)}${bar(170, 290, 540, 90, eq(4), 1)}${tx(400, 70, '3으로 나누기와 4로 나누기', 42)}`, '삼분의 일과 사분의 일'),
    concept: i => {
      if (i === 0) return cream(`${bar(80, 150, 440, 120, eq(4), 1)}${fr(660, 210, '1', '4', 100)}${tx(300, 360, '똑같이 4로 나눈 것 중 1', 38)}${tx(300, 430, '4분의 1', 50, '#c2410c')}`, '사분의 일');
      if (i === 1) return cream(`${[2, 3, 4].map((d, j) => `${bar(200, 60 + j * 140, 520, 90, eq(d), 1)}${fr(100, 105 + j * 140, '1', d, 46)}`).join('')}`, '단위분수의 크기');
      if (i === 2) return cream(`${tx(400, 70, '나눈 수가 같으면', 46)}${bar(200, 130, 520, 90, eq(5), 2)}${fr(100, 175, '2', '5', 46)}${bar(200, 290, 520, 90, eq(5), 4)}${fr(100, 335, '4', '5', 46)}${tx(460, 460, '칸이 많을수록 커요', 42, '#c2410c')}`, '분모가 같은 분수');
      return cream(`${tx(400, 80, '10으로 나눈 하나 = 0.1', 46)}${bar(100, 140, 600, 90, eq(10), 7)}${fr(230, 330, '7', '10', 56)}${tx(400, 345, '=', 70)}${tx(560, 350, '0.7', 80, '#c2410c')}${tx(400, 465, '“영 점 칠”이라고 읽어요', 36, '#1d5b8f')}`, '소수 영 점 칠');
    },
    cards: [
      { t: '전체를 <em>똑같이</em> 4로 나눈 것 중 1은 <em>4분의 1</em>이에요. 아래 수는 <em>분모</em>, 위 수는 <em>분자</em>!', say: '전체를 똑같이 사로 나눈 것 중 일은 사분의 일이에요. 아래 수는 분모, 위 수는 분자예요.' },
      { t: '분자가 1이면 <em>분모가 작을수록</em> 커요.' },
      { t: '분모가 같으면 <em>분자가 클수록</em> 커요.' },
      { t: '10분의 1은 <em>0.1</em>이라고도 써요. 이런 수를 <em>소수</em>라고 해요.', say: '십분의 일은 영 점 일이라고도 써요. 이런 수를 소수라고 해요.' },
    ],
    practice: [0, 1, 2, 3, 4],
    now: { art: () => cream(two('가와 나'), '세 조각 떡과 네 조각 떡'), q: '다람이에게 <em>조각의 크기</em>를 말하는 법을 알려 줄래?', sub: '“몇분의 몇”으로 말해 봐요.', picks: ['조각 수만 말하면 돼', '똑같이 나눈 것 중 몇인지 말하면 돼', '수가 큰 쪽이 늘 커', '아직 잘 모르겠어요'] },
    wonder: ['1보다 큰 분수도 있을까?', '0.1보다 작은 수도 있을까?', '분수끼리 더할 수도 있을까?', '지금은 없어요'],
    names: { count: '똑같이 나누기', same: '크기가 같은 조각' },
    tips: ['집에서: 색종이를 똑같이 접고 “몇 중의 몇” 말하기', '피자·과일을 나눌 때 “똑같이 나눴니?” 물어보기', '키나 몸무게에서 소수 찾아 읽기'],
    notes: ['교육과정: 3학년 1학기 「분수와 소수」([4수01-09]~[4수01-12]).'],
  });
}

/* =========================================================
   3-2-1 곱셈: 세 자리 × 한 자리, 두 자리 × 두 자리
   ========================================================= */
{
  const INK = '#1d3b57', C = ['#93c5fd', '#fcd34d', '#86efac', '#f9a8d4'];
  /* 의자를 w칸 × h줄 놓은 모눈. parts = [[x0,y0,x1,y1,색]] */
  const grid = (w, h_, cell, x, y, parts = []) => {
    let s = `<rect x="${x}" y="${y}" width="${w * cell}" height="${h_ * cell}" fill="#fff"/>`;
    parts.forEach(([a, b, c, d, col]) => { s += `<rect x="${x + a * cell}" y="${y + b * cell}" width="${(c - a) * cell}" height="${(d - b) * cell}" fill="${col}"/>`; });
    for (let i = 0; i <= w; i++) s += `<path d="M${x + i * cell} ${y}v${h_ * cell}" stroke="${INK}" stroke-width="${i % 10 ? 1.5 : 3}"/>`;
    for (let j = 0; j <= h_; j++) s += `<path d="M${x} ${y + j * cell}h${w * cell}" stroke="${INK}" stroke-width="${j % 10 ? 1.5 : 3}"/>`;
    return s;
  };
  const chairs = () => grid(14, 12, 26, 218, 110);
  const G = (parts, extra) => blue(`${grid(13, 12, 28, 218, 70, parts)}${extra}`, '13칸씩 12줄 모눈');

  const PLA = {
    corner: { btn: '🟦 10×10과 3×2만 더하기', name: '100 + 6 = 106', ok: false, result: '빈 곳이 있어요', note: '색칠 안 된 두 곳을 빠뜨렸어요', art: () => G([[0, 0, 10, 10, C[0]], [10, 10, 13, 12, C[1]]], tx(400, 460, '100 + 6 = 106 ?', 50, '#c22a30')) },
    plus: { btn: '➕ 13과 12 더하기', name: '13 + 12 = 25', ok: false, result: '너무 적어요', note: '한 줄과 몇 칸밖에 안 돼요', art: () => G([[0, 0, 13, 1, C[0]], [0, 1, 12, 2, C[0]]], tx(400, 460, '13 + 12 = 25 ?', 50, '#c22a30')) },
    two: { btn: '✂️ 10줄과 2줄로 나누기', name: '130 + 26 = 156', ok: true, result: '알 수 있어요', note: '13×10과 13×2', art: () => G([[0, 0, 13, 10, C[0]], [0, 10, 13, 12, C[1]]], tx(400, 460, '130 + 26 = 156', 56, '#15803d')) },
    four: { btn: '🔲 네 칸으로 나누기', name: '100+30+20+6 = 156', ok: true, result: '알 수 있어요', note: '십과 낱개를 빠짐없이 곱해요', art: () => G([[0, 0, 10, 10, C[0]], [10, 0, 13, 10, C[1]], [0, 10, 10, 12, C[2]], [10, 10, 13, 12, C[3]]], tx(400, 460, '100 + 30 + 20 + 6 = 156', 48, '#15803d')) },
  };

  room({
    unit: {
      id: 'm321', s: 2, name: '곱셈', icon: '🔲',
      concept: '큰 수의 곱셈은 몇백·몇십·낱개로 나누어 빠짐없이 곱한 뒤 더해요.',
      explore() {
        const done = {};
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 364 312" style="width:100%;max-width:300px;margin:auto;display:block"></svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="a" style="margin:0;font-size:20px;padding:8px 2px">🟦 위 10줄</button><button class="bigbtn alt" data-k="b" style="margin:0;font-size:20px;padding:8px 2px">🟨 아래 2줄</button></div>
          <div class="m321-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;font-size:20px"></div></div>`);
        const draw = () => $('svg', el).innerHTML = grid(14, 12, 26, 0, 0, [done.a ? [0, 0, 14, 10, C[0]] : null, done.b ? [0, 10, 14, 12, C[1]] : null].filter(Boolean));
        draw();
        $$('button', el).forEach(b => b.onclick = () => {
          const k = b.dataset.k; if (done[k]) return; done[k] = 1; SFX.pop(); draw(); b.disabled = true; b.style.opacity = .45;
          $('.m321-l', el).appendChild(h(`<span style="padding:2px 10px;border-radius:12px;background:${k === 'a' ? '#dbeafe' : '#fef3c7'}">${k === 'a' ? '14 × 10 = 140' : '14 × 2 = 28'}</span>`));
        });
        return {
          prompt: '14칸씩 12줄이에요.<br><b>14 × 12</b>는?', visual: el, kind: 'num', check: v => done.a && done.b && v === 168,
          hints: ['두 버튼을 모두 눌러 봤나요?', '12줄은 10줄과 2줄이에요.', '140과 28을 더해요.'],
          wrong: v => !(done.a && done.b) ? '두 부분을 모두 칠해 봐요!' : +v === 142 ? '아래 2줄에도 14칸씩 있어요!' : null,
        };
      },
      explain: { q: '14 × 12를 왜 14 × 10과 14 × 2의 합으로 구할까?', c: [
        { t: '12줄은 10줄과 2줄을 합한 것이라서', ok: true, fb: '맞아요! 나눠 세고 합치면 빠지는 칸이 없어요.' },
        { t: '12에서 2는 작으니까 그냥 더해도 돼서', ok: false, fb: '아래 2줄에도 14칸씩 있었어요.' },
        { t: '10을 곱하면 언제나 답이라서', ok: false, fb: '10줄만 세면 2줄이 남아요.' }] },
      gen(lv, i) {
        const t = i % 5, num = (prompt, visual, answer, hints, wrong) => ({ prompt, visual, kind: 'num', digits: 4, answer, hints, wrong });
        if (t === 4) { const a = rand(3, 9), o = rand(2, 9), tn = rand(1, 6), b = tn * 10 + o; return num(`${a} × ${b} = ?`, '<div class="mbig">✖️ 🔁</div>', a * b, [`${b}를 ${tn * 10}과 ${o}로 나눠요.`, `${a} × ${tn * 10} = ${a * tn * 10}, ${a} × ${o} = ?`, `${b} × ${a}와 답이 같아요.`], v => +v === a * o + a * tn ? `${tn}은 ${tn * 10}이에요!` : null); }
        if (t === 0) { const a = rand(112, 489), b = rand(2, 6), o = a % 10, tn = Math.floor(a / 10) % 10, hd = Math.floor(a / 100); return num(`${a} × ${b} = ?`, '<div class="mbig">✖️</div>', a * b, ['일의 자리부터 곱해요.', `${hd * 100} × ${b}, ${tn * 10} × ${b}, ${o} × ${b}`, '세 곱을 더해요.']); }
        if (t === 1) { const a = rand(2, 9), b = rand(2, 9); return num(`${a * 10} × ${b * 10} = ?`, '<div class="mbig">🔟 ✖️ 🔟</div>', a * b * 100, [`${a} × ${b}를 먼저 구해요.`, '십 × 십은 백이에요.', `${a * b} 뒤에 0을 두 개 붙여요.`], v => +v === a * b * 10 ? '0이 하나 더 있어야 해요!' : null); }
        const a = rand(12, 49), b = rand(12, 29), x = Math.floor(a / 10) * 10, y = a % 10, p = Math.floor(b / 10) * 10, q = b % 10 || 1, bb = p + q;
        if (t === 2) return num(`${a} × ${bb} = ?`, '<div class="mbig">🔲</div>', a * bb, [`${bb}를 ${p}과 ${q}로 나눠요.`, `${a} × ${p} = ${a * p}, ${a} × ${q} = ?`, '두 곱을 더해요.'], v => y && +v === x * p + y * q ? '빠진 칸이 있어요! 십과 낱개를 모두 곱해요.' : null);
        return num(`한 줄에 의자 <b>${a}개</b>씩 <b>${bb}줄</b>. 모두 몇 개?`, '<div class="mbig">🪑</div>', a * bb, [`${a}개씩 ${bb}묶음이에요.`, `${a} × ${bb}`, `${a} × ${p}과 ${a} × ${q}를 더해요.`], v => +v === a + bb ? '줄 수를 더하지 말고 곱해요!' : null);
      },
    },
    title: '12줄이나 되는 의자는 어떻게 셀까?',
    story: {
      art: () => cream(`${tx(400, 60, '한 줄에 14개씩, 12줄', 46)}${chairs()}${tx(400, 470, '의자는 모두 몇 개?', 40, '#c22a30')}`, '14칸씩 12줄 모눈'),
      text: '{name}, 다람이가 음악회 자리를 놓았어요. 한 줄에 <em>14개</em>씩 <em>12줄</em>이에요.',
      sub: '하나씩 세지 않고 알 수 있을까요?',
    },
    think: { art: () => cream(chairs(), '14칸씩 12줄 모눈'), q: '<em>14개씩 12줄</em>은 <em>어떻게</em> 셀까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 세요', '14를 12번 더해요', '10줄과 2줄로 나눠요', '잘 모르겠어요'] },
    know: { art: () => blue(tx(400, 280, '14 × 10 = ?', 120), '십사 곱하기 십'), q: '먼저 아는 것! <em>14 × 10</em>은?', choices: ['24', '140', '1400'], answer: '140', hint: '14개씩 10줄이에요.', fb: '맞아요! 14의 10배는 140이에요.' },
    predict: {
      art: () => cream(`${tx(400, 60, '14 × 12', 60)}${chairs()}`, '14칸씩 12줄 모눈'),
      done: () => blue(`${grid(14, 12, 26, 218, 110, [[0, 0, 14, 10, C[0]], [0, 10, 14, 12, C[1]]])}${tx(400, 72, '140 + 28 = 168', 60, '#c2410c')}`, '10줄과 2줄로 나눈 모눈'),
      q: '의자는 모두 <em>몇 개</em>일까?', picks: ['108개', '142개', '168개'], right: '168개',
      whys: ['10줄에 2줄을 더 생각했어요', '10줄에 2개만 더 있어요', '10×10과 4×2를 더했어요'], go: '🪑 두 부분으로 보기',
      say: '10줄은 140개, 남은 2줄은 14개씩이라 28개. 모두 <em>168개</em>예요.', next: '빠짐없이 곱하는 법 찾기 ▶', label: '14 × 12 예상',
    },
    plans: {
      art: () => G([], tx(400, 460, '13 × 12 = ?', 60)),
      head: '<em>13 × 12</em>를 <em>네 가지</em>로 해 봐요.', items: PLA, label: '13 × 12 해 보기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['빠지는 칸 없이 모두 셌어요', '낱개끼리만 곱했어요', '두 수를 더했어요'], answer: '빠지는 칸 없이 모두 셌어요', hint: '색칠 안 된 칸이 있었나요?', fb: '발견! 나눠서 곱할 때는 <em>모든 칸</em>이 한 번씩 들어가야 해요.' },
    },
    explainArt: () => blue(grid(14, 12, 26, 218, 90, [[0, 0, 14, 10, C[0]], [0, 10, 14, 12, C[1]]]), '10줄과 2줄로 나눈 모눈'),
    concept: i => {
      if (i === 0) return cream(`${tx(400, 90, '243 × 3', 90)}${tx(400, 210, '200 × 3 = 600', 56, '#1d4f91')}${tx(400, 290, '40 × 3 = 120', 56, '#15803d')}${tx(400, 370, '3 × 3 = 9', 56, '#7a6000')}${tx(400, 462, '600 + 120 + 9 = 729', 58, '#c2410c')}`, '세 자리 수 곱하기 한 자리 수');
      if (i === 1) return cream(`${tx(400, 100, '몇십 × 몇십', 54)}${tx(400, 240, '20 × 30 = 600', 90)}${tx(400, 360, '2 × 3 = 6', 62, '#1d5b8f')}${tx(400, 450, '뒤에 0을 두 개!', 50, '#c2410c')}`, '몇십 곱하기 몇십');
      if (i === 2) return blue(`${grid(14, 12, 26, 70, 110, [[0, 0, 14, 10, C[0]], [0, 10, 14, 12, C[1]]])}${tx(620, 240, '14 × 10', 52, '#1d4f91')}${tx(620, 320, '= 140', 52, '#1d4f91')}${tx(620, 400, '+ 28', 52, '#a5520a')}${tx(400, 72, '14 × 12', 60)}`, '열 줄과 두 줄');
      return cream(`${tx(520, 120, '14', 84, '#1d3b57', 'end')}${tx(520, 205, '12', 84, '#1d3b57', 'end')}${tx(290, 205, '×', 72)}<path d="M260 232 H550" stroke="#1d3b57" stroke-width="6"/>${tx(520, 310, '28', 76, '#a5520a', 'end')}${tx(520, 390, '140', 76, '#1d4f91', 'end')}<path d="M260 414 H550" stroke="#1d3b57" stroke-width="6"/>${tx(520, 486, '168', 76, '#c2410c', 'end')}`, '세로로 곱하기');
    },
    cards: [
      { t: '세 자리 수는 <em>몇백·몇십·낱개</em>로 나눠 곱해 더해요.' },
      { t: '<em>몇십 × 몇십</em>은 몇 × 몇에 0을 두 개 붙여요.' },
      { t: '14 × 12는 <em>14 × 10</em>과 <em>14 × 2</em>를 더해요.', say: '십사 곱하기 십이는 십사 곱하기 십과 십사 곱하기 이를 더해요.' },
      { t: '세로로 쓸 때도 <em>두 줄</em>을 구해 더해요.' },
    ],
    practice: [0, 1, 2, 3, 4],
    now: { art: () => cream(chairs(), '14칸씩 12줄 모눈'), q: '다람이에게 <em>큰 곱셈</em> 하는 법을 알려 줄래?', sub: '“빠짐없이”라는 말도 써 봐요.', picks: ['낱개끼리만 곱하면 돼', '나눠서 모두 곱하고 더하면 돼', '두 수를 더하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['세 자리 수끼리도 곱할 수 있을까?', '계산기는 어떻게 곱할까?', '넓은 운동장 의자도 이렇게 셀까?', '지금은 없어요'],
    names: { count: '10배 하기', same: '빠짐없이 곱하기' },
    tips: ['집에서: 모눈종이에 네모를 그리고 둘로 나눠 곱해 보기', '“어느 칸이 빠졌을까?” 하고 함께 찾기', '어려워하면 3학년 1학기 「곱셈」 방을 먼저 다시 해 보기'],
    notes: ['교육과정: 3학년 2학기 「곱셈」([4수01-04]).'],
  });
}

/* =========================================================
   3-2-2 원: 중심, 반지름, 지름, 컴퍼스
   ========================================================= */
{
  const INK = '#1d3b57', RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d';
  const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)].map(v => +v.toFixed(1));
  const ring = (cx, cy, r, fill = '#fff') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="7"/>`;
  const seg = (a, b, c, w = 9) => `<path d="M${a.join(' ')}L${b.join(' ')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${INK}"/>`;
  /* 중심에서 off만큼 떨어지고 dir 방향을 보는 현 */
  const chord = (cx, cy, r, dir, off) => { const half = Math.acos(off / r) * 180 / Math.PI; return [pt(cx, cy, r, dir + half), pt(cx, cy, r, dir - half)]; };
  const CH = (cx, cy, r) => ({ 가: chord(cx, cy, r, 90, r * .72), 나: [pt(cx, cy, r, 25), pt(cx, cy, r, 205)], 다: chord(cx, cy, r, 250, r * .5) });
  const chords = (cx, cy, r, color = {}) => Object.entries(CH(cx, cy, r)).map(([k, [a, b]]) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = color[k] || BLUE, off = k === '나' ? [-30, -18] : k === '가' ? [0, 44] : [14, -20];
    return `${seg(a, b, c)}${tx(m[0] + off[0], m[1] + off[1], k, 42, c)}`;
  }).join('');
  /* 컴퍼스: 침 끝 (x1,y), 연필 끝 (x2,y) */
  const compass = (x1, x2, y) => { const m = (x1 + x2) / 2, top = y - 230; return `<path d="M${m - 14} ${top + 8}L${x1} ${y}L${m + 6} ${top + 30}Z" fill="#94a3b8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${m + 14} ${top + 8}L${x2 + 10} ${y - 34}L${x2 - 12} ${y - 30}L${m - 6} ${top + 30}Z" fill="#94a3b8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${x2 - 14} ${y - 36}L${x2} ${y}L${x2 + 12} ${y - 40}Z" fill="#fbbf24" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/><circle cx="${m}" cy="${top + 14}" r="22" fill="#cbd5e1" stroke="${INK}" stroke-width="5"/><path d="M${m} ${top - 8}v-30" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`; };

  const wob = `M400 120C470 108 560 150 556 230C590 300 520 330 516 390C470 440 400 420 340 436C300 400 230 390 244 320C210 250 270 220 270 170C320 150 350 110 400 120Z`;
  const PLA = {
    free: { btn: '✍️ 손으로 그냥 그리기', name: '손으로 그리기', ok: false, result: '찌그러져요', note: '어떤 곳은 멀고 어떤 곳은 가까워요', art: () => blue(`<path d="${wob}" fill="#fff" stroke="${INK}" stroke-width="7"/>${dot(400, 280)}${seg([400, 280], [556, 230], RED, 6)}${seg([400, 280], [400, 420], RED, 6)}`, '찌그러진 동그라미') },
    round: { btn: '⬜ 네모 모서리를 둥글리기', name: '네모 모서리 둥글리기', ok: false, result: '원이 아니에요', note: '모서리 쪽이 더 멀어요', art: () => blue(`<rect x="240" y="120" width="320" height="320" rx="90" fill="#fff" stroke="${INK}" stroke-width="7"/>${dot(400, 280)}${seg([400, 280], [400, 120], RED, 6)}${seg([400, 280], [534, 146], RED, 6)}`, '모서리가 둥근 네모') },
    string: { btn: '🧵 핀에 실을 묶고 돌리기', name: '실과 핀', ok: true, result: '동그란 원', note: '실 길이만큼 늘 똑같이 떨어져요', art: () => blue(`${ring(400, 280, 170)}${[30, 150, 270].map(a => seg([400, 280], pt(400, 280, 170, a), GREEN, 6)).join('')}${dot(400, 280)}`, '실로 그린 원') },
    comp: { btn: '📐 컴퍼스로 돌리기', name: '컴퍼스', ok: true, result: '동그란 원', note: '벌린 만큼 늘 똑같이 떨어져요', art: () => blue(`${ring(330, 280, 160)}${compass(330, 490, 280)}${dot(330, 280)}`, '컴퍼스로 그린 원') },
  };
  const picks3 = () => { // 연습: 지름 찾기
    const names = shuffle(['ㄱ', 'ㄴ', 'ㄷ']), d = rand(0, 179);
    const lines = [[pt(200, 150, 125, d), pt(200, 150, 125, d + 180)], chord(200, 150, 125, d + 80, 55), chord(200, 150, 125, d - 85, 82)];
    const svg_ = `<svg viewBox="0 0 400 300" style="width:100%;max-width:400px;max-height:34vh;height:auto;display:block;margin:auto">${ring(200, 150, 125)}${lines.map(([a, b], k) => `${seg(a, b, ['#2563eb', '#c2410c', '#15803d'][k], 7)}${tx(a[0] + (a[0] > 200 ? 20 : -20), a[1] + 10, names[k], 34, ['#2563eb', '#c2410c', '#15803d'][k])}`).join('')}${dot(200, 150)}</svg>`;
    return { prompt: '점은 원의 중심이에요. <b>지름</b>은?', visual: svg_, kind: 'choice', choices: ['ㄱ', 'ㄴ', 'ㄷ'], answer: names[0], hints: ['지름은 어디를 지나나요?', '가운데 점을 지나는 선분을 찾아요.', '지름은 가장 긴 선분이에요.'] };
  };

  room({
    unit: {
      id: 'm323', s: 2, name: '원', icon: '⭕',
      concept: '원의 한가운데가 중심, 중심에서 원까지가 반지름이에요. 지름은 중심을 지나며 반지름의 두 배예요.',
      explore() {
        let n = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 300 300" style="width:100%;max-width:230px;margin:auto;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:22px;padding:10px">📏 반지름 긋기</button>
          <div class="m323-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;font-size:18px"></div></div>`);
        const A = [20, 110, 250, 325];
        const draw = () => $('svg', el).innerHTML = `${ring(150, 150, 140)}${A.slice(0, n).map((a, k) => `${seg([150, 150], pt(150, 150, 140, a), ['#dc2626', '#2563eb', '#15803d', '#a21caf'][k], 7)}${tx(...pt(150, 150, 92, a + 13), '5 cm', 22, INK)}`).join('')}${dot(150, 150)}`;
        draw();
        const btn = $('button', el);
        btn.onclick = () => {
          if (n >= 4) return;
          n++; SFX.pop(); draw();
          $('.m323-l', el).appendChild(h(`<span style="padding:2px 9px;border-radius:12px;background:#e0f2fe">${n}번째 반지름 5 cm</span>`));
          if (n >= 4) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: '반지름을 세 번 그어 봐요.<br>끝에서 끝까지, <b>지름</b>은?', visual: el, kind: 'num', check: v => n >= 3 && v === 10,
          hints: ['반지름의 길이가 늘 같은지 봐요.', '지름은 중심을 지나 원 끝에서 끝까지예요.', '반지름 두 개를 이은 것과 같아요.'],
          wrong: v => n < 3 ? '반지름을 세 번 그어 봐요!' : +v === 5 ? '5 cm는 중심까지만이에요. 끝에서 끝까지는?' : null,
        };
      },
      explain: { q: '지름은 왜 반지름의 2배일까?', c: [
        { t: '중심에서 양쪽으로 반지름이 하나씩 있어서', ok: true, fb: '맞아요! 반지름 두 개가 곧게 이어진 것이 지름이에요.' },
        { t: '선을 두 번 그으면 늘 2배라서', ok: false, fb: '아무 선이나 두 번 긋는 것과는 달라요. 중심을 봐요.' },
        { t: '원이 동그라미 두 개라서', ok: false, fb: '원은 하나예요. 중심에서 양쪽을 봐요.' }] },
      gen(lv, i) {
        const t = i % 4, circle = `<div class="mbig">⭕</div>`;
        if (t === 0) { const r = rand(3, 15); return { prompt: `반지름이 <b>${r} cm</b>인 원의 지름은 몇 cm?`, visual: circle, kind: 'num', answer: r * 2, hints: ['지름은 반지름 몇 개일까?', `${r} + ${r}`, `${r} × 2`], wrong: v => +v === r ? '그건 반지름이에요!' : null }; }
        if (t === 1) return picks3();
        if (t === 2) { const r = rand(3, 15); return { prompt: `지름이 <b>${r * 2} cm</b>인 원의 반지름은 몇 cm?`, visual: circle, kind: 'num', answer: r, hints: ['지름을 반으로 나눠요.', '□ + □ = 지름', `□ × 2 = ${r * 2}`], wrong: v => +v === r * 4 ? '반지름은 지름보다 짧아요!' : null }; }
        const r = rand(3, 9); return { prompt: `지름이 <b>${r * 2} cm</b>인 원을 그려요. 컴퍼스는 몇 cm 벌릴까?`, visual: `<svg viewBox="0 0 400 300" style="width:100%;max-width:300px;max-height:30vh;height:auto;display:block;margin:auto">${compass(140, 260, 280)}</svg>`, kind: 'num', answer: r, hints: ['컴퍼스를 벌린 만큼이 무엇이 될까?', '벌린 길이는 반지름이에요.', `${r * 2} cm의 반이에요.`], wrong: v => +v === r * 2 ? '그만큼 벌리면 지름이 두 배인 원이 돼요!' : null };
      },
    },
    title: '원 안에서 가장 긴 선은?',
    story: {
      art: () => cream(`${tx(400, 60, '동그란 꽃밭을 가로지르는 길', 44)}${ring(400, 280, 180, '#dcfce7')}${[[330, 200], [480, 220], [350, 350], [460, 360], [400, 180]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-13" rx="8" ry="13" transform="rotate(${a})" fill="#f9a8d4" stroke="#be185d" stroke-width="2"/>`).join('')}<circle r="7" fill="#fde047"/></g>`).join('')}`, '동그란 꽃밭'),
      text: '{name}, 다람이가 <em>동그란 꽃밭</em>에 곧은 길을 놓으려고 해요.',
      sub: '가장 긴 길을 놓으려면 어디를 지나야 할까요?',
    },
    think: { art: () => cream(ring(400, 260, 190, '#dcfce7'), '동그란 꽃밭'), q: '<em>가장 긴 길</em>은 <em>어떻게</em> 놓을까?', sub: '맞고 틀린 것은 없어요.', picks: ['가장자리를 따라 놓아요', '한가운데를 지나게 놓아요', '아무 데나 놓아도 같아요', '잘 모르겠어요'] },
    know: { art: () => blue(ring(400, 260, 190), '동그라미'), q: '먼저 아는 것! 이 도형의 이름은?', choices: ['삼각형', '원', '사각형'], answer: '원', hint: '곧은 선과 뾰족한 곳이 없어요.', fb: '맞아요! 동그란 모양의 도형, 원이에요.' },
    predict: {
      art: () => cream(`${ring(400, 270, 190, '#fff')}${chords(400, 270, 190)}`, '원 안의 선분 가 나 다'),
      done: () => cream(`${ring(230, 270, 190)}${chords(230, 270, 190, { 나: RED })}${dot(230, 270)}${[['가', .694 * 2], ['나', 2], ['다', .866 * 2]].map(([k, l], j) => `${tx(470, 172 + j * 100, k, 40, k === '나' ? RED : BLUE)}<path d="M505 ${160 + j * 100}h${(l * 135).toFixed(0)}" stroke="${k === '나' ? RED : BLUE}" stroke-width="14" stroke-linecap="round"/>`).join('')}`, '선분 길이 견주기'),
      q: '가장 <em>긴 선</em>은 어느 것일까?', picks: ['가', '나', '다'], right: '나',
      whys: ['한가운데를 지나가서', '옆으로 눕거나 서 있어서', '아래쪽이 넓어 보여서'], go: '📏 길이 견주기',
      say: '곧게 펴서 견주면 <em>나</em>가 가장 길어요. 한가운데를 지나요. 이런 선분이 <em>지름</em>이에요.', next: '원 그리는 법 찾기 ▶', label: '원 안에서 가장 긴 선분 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 90, '동그란 원을 어떻게 그릴까?', 48)}${dot(400, 290)}`, '점 하나'),
      head: '원을 <em>네 가지</em>로 그려 봐요.', items: PLA, label: '원 그려 보기',
      ask: { q: '✅ 두 방법에서 <em>똑같이</em> 한 일은?', choices: ['한 점에서 똑같이 떨어지게 그렸어요', '빨리 그렸어요', '네모부터 그렸어요'], answer: '한 점에서 똑같이 떨어지게 그렸어요', hint: '핀과 컴퍼스 침은 움직였나요?', fb: '발견! 가운데 점이 <em>중심</em>, 중심에서 원까지가 <em>반지름</em>이에요.' },
    },
    explainArt: () => blue(`${ring(400, 260, 190)}${seg([210, 260], [400, 260], RED)}${seg([400, 260], [590, 260], BLUE)}${dot(400, 260)}${tx(305, 235, '반지름', 38, RED)}${tx(495, 235, '반지름', 38, BLUE)}`, '반지름 두 개'),
    concept: i => {
      if (i === 0) return blue(`${ring(400, 270, 190)}${seg([400, 270], pt(400, 270, 190, 35), RED)}${dot(400, 270)}${tx(360, 320, '중심', 44)}${tx(470, 190, '반지름', 44, RED)}`, '중심과 반지름');
      if (i === 1) return blue(`${tx(400, 52, '지름: 원에서 가장 긴 선분', 40)}${ring(400, 280, 190)}${seg([210, 280], [590, 280], RED)}${dot(400, 280)}${tx(400, 250, '지름', 46, RED)}`, '지름');
      if (i === 2) return blue(`${ring(400, 200, 150)}${seg([250, 200], [400, 200], RED)}${seg([400, 200], [550, 200], BLUE)}${dot(400, 200)}${tx(325, 175, '3 cm', 34, RED)}${tx(475, 175, '3 cm', 34, BLUE)}${tx(400, 420, '지름 = 3 + 3 = 6 cm', 56, '#c2410c')}`, '지름은 반지름의 두 배');
      return cream(`${tx(400, 52, '① 벌리기  ② 침 꽂기  ③ 돌리기', 36)}${ring(360, 355, 120, 'none')}${compass(360, 480, 355)}${dot(360, 355)}${tx(420, 395, '반지름', 36, RED)}${seg([360, 355], [480, 355], RED, 5)}`, '컴퍼스로 원 그리기');
    },
    cards: [
      { t: '한가운데 점이 <em>중심</em>, 중심에서 원까지의 선분이 <em>반지름</em>이에요.' },
      { t: '중심을 지나는 선분 <em>지름</em>은 원 안에서 가장 길어요.' },
      { t: '한 원에서 지름은 <em>반지름의 2배</em>예요.', say: '한 원에서 지름은 반지름의 두 배예요.' },
      { t: '컴퍼스를 <em>반지름만큼</em> 벌려 침을 중심에 꽂고 돌려요.' },
    ],
    practice: [0, 1, 2, 3],
    now: { art: () => blue(`${ring(400, 260, 190)}${seg([210, 260], [590, 260], RED)}${dot(400, 260)}`, '지름을 그은 원'), q: '다람이에게 <em>가장 긴 길</em> 놓는 법을 알려 줄래?', sub: '“중심”이라는 말도 써 봐요.', picks: ['가장자리를 따라 놓아', '중심을 지나게 놓으면 가장 길어', '아무 데나 놓아도 같아', '아직 잘 모르겠어요'] },
    wonder: ['바퀴는 왜 동그랄까?', '원의 둘레는 어떻게 잴까?', '원 안에 반지름은 몇 개나 있을까?', '지금은 없어요'],
    names: { count: '원 알아보기', same: '한 점에서 똑같이' },
    tips: ['집에서: 실과 연필로 원 그려 보기 (핀은 어른이)', '접시를 본뜬 뒤 반으로 접어 지름 찾기', '컴퍼스 침은 뾰족해서 함께 써 주세요'],
    notes: ['그림의 길이는 화면에 맞춰 키웠어요. 5 cm는 문제 속 길이예요.', '교육과정: 3학년 2학기 「원」([4수03-06], [4수03-07]).'],
  });
}

/* =========================================================
   3-2-3 나눗셈: 두 자리·세 자리 ÷ 한 자리, 몫과 나머지
   ========================================================= */
{
  const candy = (x, y, r = 16) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fb7185" stroke="#9f1239" stroke-width="3"/><path d="M${x - r * .5} ${y - r * .2}a${r * .6} ${r * .6} 0 0 1 ${r * .6} ${-r * .4}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const candies = (n, cx, y, per, gap = 42, r = 16) => Array.from({ length: n }, (_, k) => {
    const row = Math.floor(k / per), inRow = Math.min(per, n - row * per);
    return candy(cx + (k % per - (inRow - 1) / 2) * gap, y + row * gap, r);
  }).join('');
  const plate = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="${w / 4.6}" fill="#e2e8f0" stroke="#64748b" stroke-width="5"/>`;
  const plates = (counts, y = 300) => counts.map((q, k) => {
    const x = (800 / counts.length) * (k + .5);
    return `${plate(x, y + 30, 720 / counts.length)}${candies(q, x, y, 3, 34, 14)}`;
  }).join('');
  const rest = (n, y = 440) => `${tx(230, y + 12, '남은 사탕', 34)}${candies(n, 440, y, 8, 40, 15)}`;

  const PLA = {
    unfair: { btn: '🙋 남은 것은 한 명에게 몰아주기', name: '한 명에게 몰아주기', ok: false, result: '똑같지 않아요', note: '한 명만 8개, 나머지는 5개', art: () => blue(`${tx(400, 80, '23개를 4명에게', 48)}${plates([8, 5, 5, 5], 200)}${tx(400, 430, '8개, 5개, 5개, 5개?', 46, '#c22a30')}`, '한 명이 더 많이 가짐') },
    six: { btn: '6️⃣ 6개씩 주기', name: '6개씩 주기', ok: false, result: '1개가 모자라요', note: '4명이 6개씩이면 24개가 필요해요', art: () => blue(`${tx(400, 80, '6개씩이면 24개', 48)}${plates([6, 6, 6, 5], 200)}${tx(400, 430, '마지막 접시가 하나 모자라요', 44, '#c22a30')}`, '한 개가 모자람') },
    five: { btn: '5️⃣ 5개씩 주고 남기기', name: '5개씩 주고 남기기', ok: true, result: '3개 남음', note: '4명 모두 5개씩, 남은 3개는 따로', art: () => blue(`${tx(400, 80, '5개씩 주면', 48)}${plates([5, 5, 5, 5], 200)}${rest(3, 430)}`, '다섯 개씩 주고 세 개 남음') },
    times: { btn: '✖️ 곱셈으로 찾기', name: '곱셈으로 찾기', ok: true, result: '몫 5, 나머지 3', note: '4 × 5 = 20, 4 × 6 = 24는 넘어요', art: () => blue(`${tx(400, 140, '4 × 5 = 20', 80, '#15803d')}${tx(400, 260, '4 × 6 = 24  넘어요', 56, '#c22a30')}${tx(400, 390, '23 − 20 = 3 남아요', 62, '#c2410c')}`, '곱셈구구로 찾기') },
  };

  room({
    unit: {
      id: 'm322', s: 2, name: '나눗셈', icon: '🍬',
      concept: '똑같이 나누고 남는 것을 나머지라고 해요. 나머지는 나누는 수보다 작아야 해요. 세 자리 수는 백의 자리부터 차례로 나눠요.',
      explore() {
        let step = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 420 210" style="width:100%;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:21px;padding:10px 4px"></button>
          <div class="m322-l" style="display:flex;flex-direction:column;gap:3px;font-size:19px"></div></div>`);
        const ten = (x, y) => `<rect x="${x}" y="${y}" width="12" height="70" rx="2" fill="#60a5fa" stroke="#1d4f91" stroke-width="2"/><path d="${Array.from({ length: 9 }, (_, i) => `M${x} ${y + (i + 1) * 7}h12`).join('')}" stroke="#1d4f91" stroke-width="1"/>`;
        const one = (x, y) => `<rect x="${x}" y="${y}" width="13" height="13" rx="2" fill="#facc15" stroke="#8a6d00" stroke-width="2"/>`;
        const ones = (n, x, y, per) => Array.from({ length: n }, (_, i) => one(x + (i % per) * 16, y + Math.floor(i / per) * 16)).join('');
        const draw = () => {
          const loose = step === 0 ? [4, 8] : step === 1 ? [1, 8] : step === 2 ? [0, 18] : [0, 0];
          let s = `<text x="4" y="16" font-size="15" fill="#475569">나눌 것</text>${Array.from({ length: loose[0] }, (_, i) => ten(80 + i * 18, 2)).join('')}${ones(loose[1], 170, 14, 14)}`;
          [0, 1, 2].forEach(k => {
            const x = 70 + k * 140;
            s += `<ellipse cx="${x}" cy="160" rx="66" ry="44" fill="#e2e8f0" stroke="#64748b" stroke-width="3"/>`;
            if (step >= 1) s += ten(x - 45, 124);
            if (step >= 3) s += ones(6, x - 20, 142, 3);
          });
          $('svg', el).innerHTML = s;
        };
        const btn = $('button', el), L = ['① 십 막대부터 나누기', '② 남은 십을 낱개로 바꾸기', '③ 낱개 나누기'];
        const logs = ['십 막대 1개씩 → 십 1개 남음', '남은 십 → 낱개 10개, 모두 18개', '낱개를 6개씩 → 남는 것 없음'];
        btn.textContent = L[0]; draw();
        btn.onclick = () => {
          if (step >= 3) return;
          $('.m322-l', el).appendChild(h(`<div>${logs[step]}</div>`));
          step++; SFX.pop(); draw();
          btn.textContent = L[Math.min(step, 2)]; if (step >= 3) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: '세 접시에 똑같이 나눠요.<br><b>48 ÷ 3</b>은?', visual: el, kind: 'num', check: v => step >= 3 && v === 16,
          hints: ['버튼을 ③까지 눌러 봐요.', '접시 하나에 십 막대 몇 개, 낱개 몇 개?', '십 1개와 낱개 6개예요.'],
          wrong: v => step < 3 ? '끝까지 나눠 봐요!' : +v === 7 ? '막대 1개는 낱개 10개예요!' : null,
        };
      },
      explain: { q: '23 ÷ 4에서 나머지가 4가 될 수 있을까?', c: [
        { t: '안 돼요. 4개가 남으면 한 개씩 더 줄 수 있어요', ok: true, fb: '맞아요! 그래서 나머지는 나누는 수보다 작아요.' },
        { t: '돼요. 남는 것은 몇 개든 괜찮아요', ok: false, fb: '4명인데 4개가 남으면 어떻게 할까요?' },
        { t: '안 돼요. 4는 나쁜 수라서요', ok: false, fb: '수의 생김새가 아니라 나눠 줄 수 있는지가 중요해요.' }] },
      gen(lv, i) {
        const t = i % 6;
        if (t === 4) { const d = rand(2, 7), q = rand(Math.ceil(100 / d) + 10, Math.floor(999 / d)), a = d * q; return { prompt: `${a} ÷ ${d} = ?`, visual: '<div class="mbig">💯 ➗</div>', kind: 'num', answer: q, hints: ['백의 자리부터 나눠요.', '남은 백은 십으로, 남은 십은 낱개로 바꿔 나눠요.', `${d} × 몫 = ${a}인지 확인해요.`] }; }
        if (t === 5) { const d = rand(3, 8), q = rand(Math.ceil(100 / d) + 10, Math.floor(980 / d)), r = rand(1, d - 1), a = d * q + r, f = (x, y) => `몫 ${x}, 나머지 ${y}`, ans = f(q, r); return { prompt: `${a} ÷ ${d} = ?`, visual: '<div class="mbig">💯 ➗ ❓</div>', kind: 'choice', choices: shuffle([...new Set([ans, f(q - 1, r + d), f(q + 10, r), f(q, r === 1 ? r + 1 : r - 1)])]), answer: ans, hints: ['높은 자리부터 차례로 나눠요.', '나머지는 나누는 수보다 작아야 해요.', `나누는 수 × 몫 + 나머지 = ${a}인지 확인해요.`] }; }
        if (t === 0) { const d = rand(2, 7), q = rand(11, Math.floor(98 / d)), a = d * q; return { prompt: `${a} ÷ ${d} = ?`, visual: '<div class="mbig">➗</div>', kind: 'num', answer: q, hints: ['십의 자리부터 나눠요.', '남은 십은 낱개로 바꿔요.', `${d} × □ = ${a}`], wrong: null }; }
        const d = rand(3, 8), q = rand(3, 9), r = rand(1, d - 1), a = d * q + r;
        if (t === 1) { const f = (x, y) => `몫 ${x}, 나머지 ${y}`, ans = f(q, r); return { prompt: `${a} ÷ ${d} = ?`, visual: '<div class="mbig">🍬 ➗</div>', kind: 'choice', choices: shuffle([...new Set([ans, f(q - 1, r + d), f(q + 1, r), f(q, r === 1 ? r + 1 : r - 1)])]), answer: ans, hints: [`${d}단에서 ${a}를 넘지 않는 가장 큰 곱을 찾아요.`, `${d} × ${q} = ${d * q}`, '나머지는 나누는 수보다 작아야 해요.'] }; }
        if (t === 2) return { prompt: `어떤 수를 <b>${d}</b>로 나누었더니 몫이 <b>${q}</b>, 나머지가 <b>${r}</b>예요. 어떤 수는?`, visual: '<div class="mbig">❓ ➗</div>', kind: 'num', answer: a, hints: [`${d}개씩 ${q}묶음과 ${r}개가 남았어요.`, `${d} × ${q}를 먼저 구해요.`, `${d * q}에 ${r}을 더해요.`], wrong: v => +v === d * q ? '남은 것도 더해요!' : null };
        return { prompt: `연필 <b>${a}자루</b>를 <b>${d}명</b>이 똑같이 나눠요. <b>남는</b> 연필은?`, visual: '<div class="mbig">✏️</div>', kind: 'num', answer: r, hints: [`${d}명이 몇 자루씩 가질 수 있을까?`, `${d} × ${q} = ${d * q}`, '전체에서 나눠 준 것을 빼요.'], wrong: v => +v === q ? '그건 한 명이 가지는 수예요. 남는 것은?' : null };
      },
    },
    title: '딱 나누어지지 않으면?',
    story: {
      art: () => cream(`${tx(400, 80, '사탕 23개, 친구 4명', 48)}${candies(23, 400, 170, 12, 52, 20)}${tx(400, 440, '똑같이 나눌 수 있을까?', 44, '#c22a30')}`, '사탕 스물세 개'),
      text: '{name}, 다람이에게 사탕 <em>23개</em>가 있어요. 친구 <em>4명</em>이 똑같이 나눠 가질 거예요.',
      sub: '곱셈구구 4단에는 23이 없는데 어떻게 할까요?',
    },
    think: { art: () => cream(`${candies(23, 400, 180, 12, 52, 20)}${plates([0, 0, 0, 0], 330)}`, '사탕과 접시 네 개'), q: '<em>딱 떨어지지 않으면</em> <em>어떻게</em> 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['남는 것은 따로 둬요', '한 친구에게 다 줘요', '나눌 수 없다고 해요', '잘 모르겠어요'] },
    know: { art: () => blue(tx(400, 280, '4 × 5 = ?', 120), '사 곱하기 오'), q: '먼저 아는 것! <em>4 × 5</em>는?', choices: ['9', '20', '45'], answer: '20', hint: '4개씩 5묶음이에요.', fb: '맞아요! 4개씩 5묶음은 20개예요.' },
    predict: {
      art: () => cream(`${tx(400, 80, '23개를 4명이 똑같이', 46)}${candies(23, 400, 180, 12, 52, 20)}${plates([0, 0, 0, 0], 330)}`, '사탕과 접시 네 개'),
      done: () => blue(`${tx(400, 80, '5개씩 주고 3개 남아요', 48, '#15803d')}${plates([5, 5, 5, 5], 190)}${rest(3, 420)}`, '다섯 개씩 주고 세 개 남음'),
      q: '4명에게 <em>똑같이</em> 주면 어떻게 될까?', picks: ['남는 것 없이 다 나눠요', '몇 개가 남아요', '하나도 못 나눠요'], right: '몇 개가 남아요',
      whys: ['4단에 23이 없어서', '짝수가 아니라서 못 나눠요', '하나씩 주면 다 없어져서'], go: '🍬 나눠 주기',
      say: '5개씩 주면 20개를 써요. <em>3개</em>가 남는데 4명에게는 하나씩 줄 수 없어요.', next: '남는 것 다루기 ▶', label: '23개를 4명이 나누면 남는지 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 80, '23개를 4명에게', 48)}${candies(23, 400, 160, 12, 52, 20)}${plates([0, 0, 0, 0], 330)}`, '사탕과 접시 네 개'),
      head: '<em>23개를 4명</em>에게 <em>네 가지</em>로 해 봐요.', items: PLA, label: '23개를 4명에게 나누기',
      ask: { q: '✅ 두 방법에서 <em>똑같은 점</em>은?', choices: ['똑같이 5개씩 주고 3개가 남았어요', '한 명이 더 가졌어요', '6개씩 주었어요'], answer: '똑같이 5개씩 주고 3개가 남았어요', hint: '접시마다 몇 개였나요?', fb: '발견! 23 ÷ 4의 <em>몫</em>은 5, <em>나머지</em>는 3이에요.' },
    },
    explainArt: () => blue(`${tx(400, 80, '23 ÷ 4 = 5 ··· 3', 70)}${plates([5, 5, 5, 5], 190)}${rest(3, 420)}`, '몫 오 나머지 삼'),
    concept: i => {
      if (i === 0) return blue(`${tx(400, 80, '23 ÷ 4 = 5 ··· 3', 76)}${plates([5, 5, 5, 5], 190)}${rest(3, 420)}`, '몫과 나머지');
      if (i === 1) return cream(`${tx(400, 110, '나머지 < 나누는 수', 66)}${tx(400, 250, '4로 나누면', 48)}${tx(400, 350, '나머지는 0, 1, 2, 3', 64, '#c2410c')}${tx(400, 450, '4가 남으면 한 개씩 더!', 46, '#1d5b8f')}`, '나머지는 나누는 수보다 작음');
      if (i === 2) return cream(`${tx(400, 110, '맞게 했는지 확인', 52)}${tx(400, 250, '4 × 5 = 20', 80, '#1d5b8f')}${tx(400, 370, '20 + 3 = 23', 80, '#c2410c')}${tx(400, 460, '처음 수가 되면 맞아요', 42)}`, '검산');
      return cream(`${tx(400, 90, '48 ÷ 3', 80)}${tx(400, 210, '40 ÷ 3 → 10씩, 10 남음', 50, '#1d4f91')}${tx(400, 310, '18 ÷ 3 = 6', 64, '#7a6000')}${tx(400, 430, '10 + 6 = 16', 80, '#c2410c')}`, '사십팔 나누기 삼');
    },
    cards: [
      { t: '23 ÷ 4 = 5 ··· 3에서 5는 <em>몫</em>, 3은 <em>나머지</em>예요.', say: '이십삼 나누기 사는 몫이 오, 나머지가 삼이에요.' },
      { t: '나머지는 <em>나누는 수보다 작아요</em>.' },
      { t: '<em>나누는 수 × 몫 + 나머지</em>가 처음 수면 맞아요.', say: '나누는 수 곱하기 몫 더하기 나머지가 처음 수면 맞아요.' },
      { t: '큰 수는 <em>높은 자리부터</em> 나누고, 남은 것은 아랫자리로 바꿔요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => blue(`${plates([5, 5, 5, 5], 190)}${rest(3, 420)}${tx(400, 80, '23 ÷ 4', 60)}`, '몫과 나머지'), q: '다람이에게 <em>남는 것이 있는 나눗셈</em>을 알려 줄래?', sub: '“몫”과 “나머지”를 써 봐요.', picks: ['남으면 틀린 거야', '똑같이 나누고 남는 것이 나머지야', '남는 것은 아무나 가지면 돼', '아직 잘 모르겠어요'] },
    wonder: ['남은 사탕도 쪼개서 나눌 수 있을까?', '백이 넘는 수도 나눌 수 있을까?', '나머지가 늘 0인 수도 있을까?', '지금은 없어요'],
    names: { count: '곱셈구구', same: '똑같이 주고 남기기' },
    tips: ['집에서: 간식을 나누고 “몇 개씩, 몇 개 남았어?” 묻기', '곱셈으로 다시 확인해 보기', '어려워하면 3학년 1학기 「나눗셈」 방을 먼저 다시 해 보기'],
    notes: ['교육과정: 3학년 2학기 「나눗셈」([4수01-06]).'],
  });
}

/* =========================================================
   3-2-4 무게와 들이: L·mL, g·kg·t
   ========================================================= */
{
  const INK = '#1d3b57', WATER = '#7dd3fc';
  /* 원통 그릇: 가운데 cx, 바닥 y, 너비 w, 높이 ht, 물 높이 비율 lv */
  const jar = (cx, y, w, ht, lv = 1) => {
    const x = cx - w / 2, ry = w * .14, wy = y - ht * lv;
    const water = lv ? `<path d="M${x} ${wy}V${y}a${w / 2} ${ry} 0 0 0 ${w} 0V${wy}Z" fill="${WATER}"/><ellipse cx="${cx}" cy="${wy}" rx="${w / 2}" ry="${ry}" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/>` : '';
    return `${water}
      <path d="M${x} ${y - ht}V${y}a${w / 2} ${ry} 0 0 0 ${w} 0V${y - ht}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="${cx}" cy="${y - ht}" rx="${w / 2}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  };
  const cup = (cx, y, s = 1) => `<path d="M${cx - 26 * s} ${y - 52 * s}L${cx - 19 * s} ${y}H${cx + 19 * s}L${cx + 26 * s} ${y - 52 * s}Z" fill="${WATER}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const pair = (lv = 1) => `${jar(250, 380, 120, 260, lv)}${jar(540, 380, 180, 180, lv)}${tx(250, 460, '가', 48)}${tx(540, 460, '나', 48)}`;
  const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -20C14 -36 40 -28 38 0C36 24 20 38 8 32C3 30 -3 30 -8 32C-20 38 -36 24 -38 0C-40 -28 -14 -36 0 -20Z" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><path d="M0 -20q1 -12 9 -18" fill="none" stroke="#713f12" stroke-width="5" stroke-linecap="round"/><path d="M9 -30q14 -12 24 -4q-12 12 -24 4Z" fill="#65a30d"/><path d="M-24 -10q4 -12 14 -12" fill="none" stroke="#fecaca" stroke-width="5" stroke-linecap="round"/></g>`;
  /* 저울: 눈금판 0~2 kg */
  const dial = (cx, cy, r, g) => {
    const at = (v, len) => { const a = v / 2000 * 2 * Math.PI; return [cx + Math.sin(a) * len, cy - Math.cos(a) * len].map(n => n.toFixed(1)); };
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    for (let v = 0; v < 2000; v += 100) s += `<path d="M${at(v, r * .92)}L${at(v, r * (v % 500 ? .82 : .74))}" stroke="${INK}" stroke-width="${v % 500 ? 2 : 4}"/>`;
    s += `<path d="M${cx} ${cy}L${at(g, r * .7)}" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#dc2626"/>`;
    return s + [[0, '0'], [500, '500'], [1000, '1 kg'], [1500, '1500']].map(([v, t]) => { const p = at(v, r * .52); return `<text x="${p[0]}" y="${+p[1] + 6}" font-size="${r * .17}" text-anchor="middle" fill="${INK}" stroke="#fff" stroke-width="6" paint-order="stroke">${t}</text>`; }).join('');
  };
  const q4 = (prompt, visual, answer, hints, wrong) => ({ prompt, visual, kind: 'num', digits: 4, answer, hints, wrong });

  const PLA = {
    height: { btn: '📏 물 높이만 보기', name: '높이만 보기', ok: false, result: '알 수 없어요', note: '가는 높지만 좁아요', art: () => blue(`${pair()}<path d="M150 120H700" stroke="#c22a30" stroke-width="4" stroke-dasharray="12 10"/>${tx(400, 60, '가가 더 높으니 더 많을까?', 42, '#c22a30')}`, '높이 견주기') },
    mixed: { btn: '🥤 서로 다른 컵으로 세기', name: '다른 컵으로 세기', ok: false, result: '견줄 수 없어요', note: '컵 크기가 다르면 컵 수도 달라져요', art: () => blue(`${tx(400, 80, '가: 큰 컵 3개   나: 작은 컵 7개', 40, '#c22a30')}${[0, 1, 2].map(k => cup(130 + k * 110, 330, 1.7)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(k => cup(480 + (k % 4) * 70, 260 + Math.floor(k / 4) * 90, 1)).join('')}`, '크기가 다른 컵') },
    same: { btn: '🥛 똑같은 컵으로 세기', name: '똑같은 컵으로 세기', ok: true, result: '가 5컵, 나 7컵', note: '나에 더 많이 들어가요', art: () => blue(`${tx(200, 110, '가: 5컵', 50)}${tx(590, 110, '나: 7컵', 50)}${[0, 1, 2, 3, 4].map(k => cup(70 + (k % 3) * 100, 250 + Math.floor(k / 3) * 100, 1.3)).join('')}${[0, 1, 2, 3, 4, 5, 6].map(k => cup(450 + (k % 4) * 95, 250 + Math.floor(k / 4) * 100, 1.3)).join('')}`, '똑같은 컵 다섯 개와 일곱 개') },
    ml: { btn: '🧪 눈금 있는 컵으로 재기', name: '눈금 있는 컵', ok: true, result: '500 mL, 700 mL', note: '누가 재도 같은 수로 말해요', art: () => blue(`${jar(250, 420, 130, 320, 500 / 800)}${jar(540, 420, 130, 320, 700 / 800)}${[1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M186 ${420 - k * 40}h30M476 ${420 - k * 40}h30" stroke="${INK}" stroke-width="3"/>`).join('')}${tx(250, 70, '500 mL', 50)}${tx(540, 70, '700 mL', 50)}${tx(250, 490, '가', 40)}${tx(540, 490, '나', 40)}`, '눈금 있는 컵') },
  };

  room({
    unit: {
      id: 'm325', s: 2, name: '무게와 들이', icon: '⚖️',
      concept: '들이는 L와 mL, 무게는 kg과 g으로 재요. 1 L는 1000 mL, 1 kg은 1000 g, 1 t은 1000 kg이에요.',
      explore() {
        let n = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 420 230" style="width:100%;max-width:340px;margin:auto;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:21px;padding:9px">🍎 200 g 사과 올리기</button>
          <div class="m325-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;font-size:18px"></div></div>`);
        const draw = () => $('svg', el).innerHTML = `<path d="M110 82H310L336 226H84Z" fill="#cbd5e1" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="86" y="68" width="248" height="16" rx="8" fill="#94a3b8" stroke="${INK}" stroke-width="4"/>${Array.from({ length: n }, (_, k) => apple(108 + k * 41, 51, .52)).join('')}${dial(210, 154, 66, n * 200)}`;
        draw();
        const btn = $('button', el), name = g => g < 1000 ? `${g} g` : `1 kg${g % 1000 ? ' ' + g % 1000 + ' g' : ''}`;
        btn.onclick = () => {
          if (n >= 6) return;
          n++; SFX.pop(); draw();
          $('.m325-l', el).appendChild(h(`<span style="padding:2px 8px;border-radius:10px;background:${n >= 5 ? '#fde68a' : '#fee2e2'}">${name(n * 200)}</span>`));
          if (n >= 6) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: '<b>1 kg 200 g</b>까지 올려요.<br>모두 <b>몇 g</b>일까?', visual: el, kind: 'num', digits: 4, check: v => n >= 6 && v === 1200,
          hints: ['1 kg 200 g이 될 때까지 올려요.', '바늘이 1 kg을 가리킬 때는 몇 g이었나요?', '1000 g에 200 g을 더해요.'],
          wrong: v => n < 6 ? '1 kg 200 g까지 올려 봐요!' : +v === 300 ? '1 kg은 100 g이 아니라 1000 g이에요!' : null,
        };
      },
      explain: { q: 'L나 kg 같은 단위는 왜 필요할까?', c: [
        { t: '누가 재도 똑같이 말하려고', ok: true, fb: '맞아요! 컵이나 손이 달라도 같은 수가 나와요.' },
        { t: '숫자를 크게 만들려고', ok: false, fb: '컵 크기가 서로 달랐을 때를 떠올려 봐요.' },
        { t: '물은 셀 수 없어서 그냥 정한 이름', ok: false, fb: '단위로 재면 물도 수로 말할 수 있어요.' }] },
      gen(lv, i) {
        const t = i % 6;
        if (t === 4) {
          const [U, u, ic] = pick([['L', 'mL', '🧃'], ['kg', 'g', '⚖️']]), a = rand(3, 5), b = rand(1, 2), x = rand(1, 4) * 100, y = rand(5, 9) * 100, L = a - b - 1, m = x + 1000 - y, f = (p, q) => p ? (q ? `${p} ${U} ${q} ${u}` : `${p} ${U}`) : `${q} ${u}`;
          return { prompt: `${f(a, x)} − ${f(b, y)} = ?`, visual: `<div class="mbig">${ic} ➖</div>`, kind: 'choice', choices: shuffle([f(L, m), f(L + 1, m), f(L + 2, m), f(L, m - 100)]), answer: f(L, m), hints: [`${u}끼리 뺄 수 있는지 먼저 봐요.`, `모자라면 1 ${U}를 1000 ${u}로 바꿔 와요.`, `바꿔 온 만큼 ${U}는 1 작아져요.`] };
        }
        if (t === 5) {
          const k = rand(1, 3), g = rand(1, 9) * 10, other = k * 1000 + pick([g * 10, g / 10]), mine = k * 1000 + g, A = `${k} kg ${g} g`, B = `${other} g`;
          return { prompt: '더 <b>무거운</b> 것은?', visual: '<div class="mbig">🍉 ⚖️ 🎃</div>', kind: 'choice', choices: shuffle([A, B]), answer: other > mine ? B : A, hints: ['같은 단위로 바꾸어 견줘요.', `${k} kg ${g} g은 몇 g일까?`, `1 kg은 1000 g이에요.`] };
        }
        if (t === 0) { const l = rand(1, 5), m = rand(1, 9) * 100; return q4(`<b>${l} L ${m} mL</b>는 몇 mL?`, '<div class="mbig">🧃</div>', l * 1000 + m, ['1 L는 1000 mL예요.', `${l} L는 몇 mL?`, `${l * 1000}에 ${m}을 더해요.`], v => +v === l * 100 + m ? '1 L는 1000 mL예요!' : null); }
        if (t === 1) { const k = rand(1, 5), g = rand(1, 19) * 50; return q4(`<b>${k} kg ${g} g</b>은 몇 g?`, '<div class="mbig">⚖️</div>', k * 1000 + g, ['1 kg은 1000 g이에요.', `${k} kg은 몇 g?`, `${k * 1000}에 ${g}을 더해요.`], v => g < 100 && +v === k * 100 + g ? '1 kg은 1000 g이에요!' : null); }
        if (t === 2) {
          const [what, ic, ans, others] = pick([['우유 한 컵의 들이', '🥛', 'mL', ['L', 'kg', 't']], ['욕조에 담는 물의 들이', '🛁', 'L', ['mL', 'g', 't']], ['지우개 한 개의 무게', '🧽', 'g', ['kg', 't', 'L']], ['수박 한 통의 무게', '🍉', 'kg', ['g', 't', 'mL']], ['큰 트럭의 무게', '🚚', 't', ['g', 'mL', 'L']]]);
          return { prompt: `<b>${what}</b>를 말할 때 알맞은 단위는?`, visual: `<div class="mbig">${ic}</div>`, kind: 'choice', choices: shuffle([ans, ...others]), answer: ans, hints: ['들이인지 무게인지 먼저 봐요.', '아주 작은가요, 아주 큰가요?', '들이는 mL·L, 무게는 g·kg·t예요.'] };
        }
        const [U, u, ic] = pick([['L', 'mL', '🧃'], ['kg', 'g', '⚖️']]), a = rand(1, 3), x = rand(6, 9) * 100, b = rand(1, 3), y = rand(5, 9) * 100, L = a + b + 1, m = x + y - 1000, f = (p, q) => q ? `${p} ${U} ${q} ${u}` : `${p} ${U}`;
        return { prompt: `${f(a, x)} + ${f(b, y)} = ?`, visual: `<div class="mbig">${ic} ➕</div>`, kind: 'choice', choices: shuffle([f(L, m), f(L - 1, m), f(L + 1, m), f(L, m + 100)]), answer: f(L, m), hints: ['같은 단위끼리 더해요.', `${u}의 합이 1000이 넘으면 1 ${U}로 올려요.`, `${x} + ${y} = ${x + y}이니까 1 ${U}로 올리고 남는 ${u}는?`] };
      },
    },
    title: '어느 그릇에 물이 더 많이 들어갈까?',
    story: {
      art: () => cream(`${tx(400, 60, '키 큰 그릇과 넓은 그릇', 46)}${pair(0)}`, '빈 그릇 두 개'),
      text: '{name}, 다람이는 <em>키가 큰</em> 그릇에, 토끼는 <em>넓은</em> 그릇에 주스를 담으려고 해요.',
      sub: '어느 쪽에 더 많이 들어갈까요?',
    },
    think: { art: () => cream(pair(0), '빈 그릇 두 개'), q: '어느 그릇에 <em>더 많이</em> 들어가는지 <em>어떻게</em> 알까?', sub: '맞고 틀린 것은 없어요.', picks: ['키가 큰 쪽이 많아요', '똑같은 컵으로 부어 세요', '눈으로 보면 알아요', '잘 모르겠어요'] },
    know: { art: () => blue(`${jar(250, 380, 160, 220, .85)}${jar(540, 380, 160, 220, .4)}${tx(250, 460, '가', 48)}${tx(540, 460, '나', 48)}`, '똑같은 그릇 두 개'), q: '똑같은 그릇이에요. 물이 <em>더 많은</em> 쪽은?', choices: ['가', '나', '똑같아요'], answer: '가', hint: '그릇이 같으니 물 높이를 봐요.', fb: '맞아요! 그릇이 똑같으면 높은 쪽이 많아요.' },
    predict: {
      art: () => cream(`${tx(400, 60, '어느 쪽이 더 많이?', 48)}${pair(0)}`, '빈 그릇 두 개'),
      done: () => blue(`${tx(200, 90, '가: 5컵', 50)}${tx(590, 90, '나: 7컵', 50, '#15803d')}${pair()}`, '가 다섯 컵 나 일곱 컵'),
      q: '주스가 <em>더 많이</em> 들어가는 그릇은?', picks: ['가', '나', '똑같아요'], right: '나',
      whys: ['넓어서 많이 들어갈 것 같아요', '키가 크니까요', '둘 다 커 보여서'], go: '🥛 같은 컵으로 붓기',
      say: '똑같은 컵으로 부으니 가는 5컵, <em>나는 7컵</em>. 키가 크다고 더 많은 건 아니에요.', next: '재는 법 찾기 ▶', label: '어느 그릇에 더 들어갈지 예상',
    },
    plans: {
      art: () => blue(pair(), '물이 가득한 두 그릇'),
      head: '두 그릇을 <em>네 가지</em>로 견줘 봐요.', items: PLA, label: '두 그릇의 들이 견주기',
      ask: { q: '✅ 두 방법에서 <em>똑같은 점</em>은?', choices: ['똑같은 단위로 쟀어요', '물 높이만 봤어요', '서로 다른 컵을 썼어요'], answer: '똑같은 단위로 쟀어요', hint: '컵의 크기가 같았나요?', fb: '발견! 누구나 같게 정한 들이의 단위가 <em>L</em>와 <em>mL</em>예요.' },
    },
    explainArt: () => blue(`${jar(250, 400, 130, 320, 700 / 800)}${[1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M186 ${400 - k * 40}h30" stroke="${INK}" stroke-width="3"/>`).join('')}${dial(560, 260, 160, 700)}`, '눈금 컵과 저울'),
    concept: i => {
      if (i === 0) return blue(`${jar(220, 420, 200, 280, 1)}${tx(560, 200, '1 L', 90)}${tx(560, 320, '= 1000 mL', 66, '#c2410c')}${tx(560, 420, '들이의 단위', 40, '#1d5b8f')}`, '일 리터는 천 밀리리터');
      if (i === 1) return cream(`${dial(220, 270, 170, 1000)}${tx(590, 200, '1 kg', 90)}${tx(590, 320, '= 1000 g', 66, '#c2410c')}${tx(590, 420, '무게의 단위', 40, '#1d5b8f')}`, '일 킬로그램은 천 그램');
      if (i === 2) return cream(`${tx(400, 140, '1 t = 1000 kg', 84)}<g transform="translate(150 230)"><path d="M0 0H300V150H0Z" fill="#93c5fd" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M300 40H390L440 100V150H300Z" fill="#fca5a5" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M330 58H380L410 98H330Z" fill="#e0f2fe" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="80" cy="160" r="42" fill="#334155" stroke="#fff" stroke-width="12"/><circle cx="360" cy="160" r="42" fill="#334155" stroke="#fff" stroke-width="12"/></g>`, '일 톤은 천 킬로그램');
      return cream(`${tx(400, 80, '들이의 덧셈', 52)}${tx(590, 200, '1 L 600 mL', 64, '#1d3b57', 'end')}${tx(590, 290, '2 L 700 mL', 64, '#1d3b57', 'end')}${tx(170, 290, '+', 70)}<path d="M140 320 H610" stroke="#1d3b57" stroke-width="7"/>${tx(590, 400, '4 L 300 mL', 68, '#c2410c', 'end')}${tx(400, 475, '1000 mL가 되면 1 L로 올려요', 36, '#1d5b8f')}`, '들이의 덧셈');
    },
    cards: [
      { t: '들이의 단위: <em>1 L = 1000 mL</em>', say: '일 리터는 천 밀리리터예요.' },
      { t: '무게의 단위: <em>1 kg = 1000 g</em>', say: '일 킬로그램은 천 그램이에요.' },
      { t: '아주 무거운 것은 <em>t(톤)</em>으로 재요. 1 t = 1000 kg', say: '아주 무거운 것은 톤으로 재요. 일 톤은 천 킬로그램이에요.' },
      { t: '더하거나 뺄 때는 <em>같은 단위끼리</em>, 1000이 되면 올려요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => cream(pair(), '그릇 두 개'), q: '다람이에게 <em>어느 쪽이 많은지</em> 알아보는 법을 알려 줄래?', sub: '“똑같은 컵”이나 “mL”를 말해 봐요.', picks: ['키가 큰 쪽을 고르면 돼', '똑같은 단위로 재서 견주면 돼', '눈으로 보면 알아', '아직 잘 모르겠어요'] },
    wonder: ['1 mL는 얼마나 될까?', '코끼리는 몇 t일까?', '달에 가면 무게가 달라질까?', '지금은 없어요'],
    names: { count: '물 높이 견주기', same: '똑같은 단위' },
    tips: ['집에서: 우유갑과 음료수 병의 mL 표시 찾아 읽기', '과일을 들어 보고 무게를 어림한 뒤 저울로 재기', '키 큰 컵과 넓은 컵에 같은 물을 옮겨 담아 보기'],
    notes: ['과학에서는 g·kg을 「질량」의 단위라고 해요. 초등 수학 교과서는 「무게」라고 불러서 그대로 썼어요.', '그릇은 둥근 통이라 넓은 쪽은 앞에서 보이는 것보다 더 많이 들어가요.', '교육과정: 3학년 2학기 「무게와 들이」([4수03-17]~[4수03-23]).'],
  });
}

/* =========================================================
   3-2-5 분수: 수의 분수만큼, 진분수·가분수·대분수
   ========================================================= */
{
  const INK = '#1d3b57';
  const F = (n, d) => `<span style="display:inline-flex;flex-direction:column;vertical-align:middle;line-height:1.05;font-size:.85em;margin:0 2px"><span style="border-bottom:2px solid currentColor;padding:0 4px">${n}</span><span>${d}</span></span>`;
  const word = (n, d) => `${d}분의 ${n}`, mixed = (w, n, d) => `${w}과 ${d}분의 ${n}`;
  const pic4 = (total, m) => `<svg viewBox="0 0 420 ${Math.ceil(total / m / 2) * 70 + 10}" style="width:100%;max-width:420px;max-height:30vh;height:auto;display:block;margin:auto">${Array.from({ length: total / m }, (_, g) => `<g transform="translate(${(g % 2) * 210 + 8} ${Math.floor(g / 2) * 70 + 8})"><rect width="194" height="56" rx="28" fill="#fef3c7" stroke="#b45309" stroke-width="3" stroke-dasharray="9 6"/>${Array.from({ length: m }, (_, k) => `<circle cx="${34 + k * 42}" cy="28" r="17" fill="#f59e0b" stroke="#8a4b08" stroke-width="3"/>`).join('')}</g>`).join('')}</svg>`;
  const fr = (x, y, n, d, size = 56, c = INK) => `${tx(x, y - size * .18, n, size, c)}<path d="M${x - size * .5} ${y}h${size}" stroke="${c}" stroke-width="${size / 11}" stroke-linecap="round"/>${tx(x, y + size * .95, d, size, c)}`;
  /* 도토리 n개를 g묶음으로. pick 묶음은 색 바탕 */
  const groups = (n, g, pick_ = 0, y = 250) => {
    const per = n / g, w = 720 / g;
    return Array.from({ length: g }, (_, k) => {
      const x = 40 + w * (k + .5);
      return `<rect x="${x - w / 2 + 12}" y="${y - 50}" width="${w - 24}" height="${per > 2 ? 160 : 100}" rx="30" fill="${k < pick_ ? '#fde68a' : '#fff'}" stroke="#64748b" stroke-width="4"/>${Array.from({ length: per }, (_, i) => acorn(x + (i % 2 ? 1 : -1) * 34, y - 6 + Math.floor(i / 2) * 70, .7)).join('')}`;
    }).join('');
  };
  const loose = (n, y = 200) => Array.from({ length: n }, (_, k) => acorn(150 + (k % 6) * 100, y + Math.floor(k / 6) * 90, .8)).join('');
  /* 피자: d조각 중 fill조각 */
  const pizza = (cx, cy, r, d, fill) => Array.from({ length: d }, (_, k) => {
    const p = a => [cx + r * Math.sin(a), cy - r * Math.cos(a)].map(v => v.toFixed(1)).join(' ');
    const a = k * 2 * Math.PI / d, b = (k + 1) * 2 * Math.PI / d;
    return `<path d="M${cx} ${cy}L${p(a)}A${r} ${r} 0 0 1 ${p(b)}Z" fill="${k < fill ? '#fdba74' : '#fff'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  }).join('');

  const PLA = {
    two: { btn: '✌️ 2개만 고르기', name: '2개 고르기', ok: false, result: '2개', note: '3분의 2의 2는 묶음의 수예요', art: () => cream(`${loose(12)}<rect x="100" y="150" width="200" height="100" rx="24" fill="none" stroke="#c22a30" stroke-width="7"/>${tx(400, 430, '2개면 3분의 2일까?', 46, '#c22a30')}`, '두 개만 고름') },
    four: { btn: '🔢 3개씩 2묶음', name: '3개씩 2묶음', ok: false, result: '6개', note: '3개씩이면 4묶음이라 4로 나눈 거예요', art: () => cream(`${tx(400, 100, '3개씩 묶으면 4묶음', 44, '#c22a30')}${Array.from({ length: 4 }, (_, k) => `<rect x="${60 + k * 175}" y="160" width="155" height="260" rx="28" fill="${k < 2 ? '#fde68a' : '#fff'}" stroke="#64748b" stroke-width="4"/>${[0, 1, 2].map(i => acorn(137 + k * 175, 215 + i * 75, .65)).join('')}`).join('')}`, '세 개씩 네 묶음') },
    split: { btn: '🧺 3묶음으로 나누고 2묶음', name: '3묶음 중 2묶음', ok: true, result: '8개', note: '똑같이 3묶음, 그중 2묶음', art: () => cream(`${tx(400, 100, '3묶음 중 2묶음', 48)}${groups(12, 3, 2, 210)}${tx(400, 450, '4 + 4 = 8', 56, '#15803d')}`, '세 묶음 중 두 묶음') },
    twice: { btn: '✖️ 3분의 1을 두 번', name: '3분의 1을 두 번', ok: true, result: '8개', note: '3분의 1이 4개, 그 2배', art: () => cream(`${groups(12, 3, 2, 210)}${tx(400, 100, '3분의 1 = 4개', 48)}${tx(400, 450, '4 × 2 = 8', 56, '#15803d')}`, '네 개의 두 배') },
  };

  room({
    unit: {
      id: 'm324', s: 2, name: '분수', icon: '🍕',
      concept: '전체를 똑같이 나눈 묶음으로 분수만큼을 알아요. 1과 같거나 큰 분수는 가분수, 자연수와 진분수를 합친 것은 대분수예요.',
      explore() {
        let k = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 420 200" style="width:100%;display:block"></svg>
          <button class="bigbtn alt" style="margin:0;font-size:21px;padding:9px">🍕 4분의 1 조각 올리기</button>
          <div class="m324-l" style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;font-size:18px"></div></div>`);
        const draw = () => $('svg', el).innerHTML = pizza(105, 100, 94, 4, Math.min(k, 4)) + pizza(315, 100, 94, 4, Math.max(0, k - 4));
        draw();
        const btn = $('button', el);
        btn.onclick = () => {
          if (k >= 7) return;
          k++; SFX.pop(); draw();
          $('.m324-l', el).appendChild(h(`<span style="padding:2px 7px;border-radius:10px;background:${k >= 4 ? '#fde68a' : '#ffedd5'}">${F(k, 4)}${k === 4 ? ' = 1' : ''}</span>`));
          if (k >= 7) { btn.disabled = true; btn.style.opacity = .45; }
        };
        return {
          prompt: `일곱 조각을 올려 봐요.<br>${F(7, 4)}을 <b>대분수</b>로?`, visual: el, kind: 'choice', choices: ['1과 4분의 1', '1과 4분의 3', '7과 4분의 1', '4분의 3'], answer: '1과 4분의 3',
          hints: ['꽉 찬 판은 몇 판인가요?', '한 판은 4분의 4예요.', '한 판과 남은 조각을 말해요.'],
          wrong: v => k < 7 ? '일곱 조각을 모두 올려 봐요!' : String(v) === '4분의 3' ? '꽉 찬 한 판도 있어요!' : null,
        };
      },
      explain: { q: '4분의 5를 왜 “1과 4분의 1”이라고도 할까?', c: [
        { t: '4조각이 한 판(1)이 되고 1조각이 남아서', ok: true, fb: '맞아요! 같은 양을 두 가지로 말하는 거예요.' },
        { t: '5에서 4를 빼면 분수가 없어져서', ok: false, fb: '남은 1조각도 있어요. 없어지지 않아요.' },
        { t: '5와 4를 붙여 쓰면 되니까', ok: false, fb: '판이 몇 개이고 조각이 몇 개인지 봐요.' }] },
      gen(lv, i) {
        const t = i % 6, d = rand(3, 7);
        if (t === 4) {
          const bd = rand(3, 5), m = rand(2, 4), k = rand(1, bd - 1), total = bd * m;
          return { prompt: `${total}개를 <b>${m}개씩</b> 묶으면, ${k * m}개는 ${total}개의 얼마일까?`, visual: pic4(total, m), kind: 'choice', choices: shuffle([...new Set([word(k, bd), word(bd - k, bd), word(k * m, bd), word(k, m + bd)])]), answer: word(k, bd), hints: [`${m}개씩 묶으면 몇 묶음일까?`, `${k * m}개는 그중 몇 묶음일까?`, '전체 묶음 수가 분모, 고른 묶음 수가 분자예요.'] };
        }
        if (t === 5) {
          const w = rand(1, 3), n = rand(1, d - 1), imp = w * d + n;
          return { prompt: `${mixed(w, n, d)}을 <b>가분수</b>로 바꾸면?`, visual: '<div class="mbig">🔁 🍕</div>', kind: 'choice', choices: shuffle([...new Set([word(imp, d), word(w + n, d), word(imp + d, d), word(imp + 1, d)])]), answer: word(imp, d), hints: [`1은 ${d}분의 ${d}예요.`, `${w}은 ${d}분의 1이 몇 개일까?`, '거기에 남은 조각을 더해요.'] };
        }
        if (t === 0) { const m = rand(2, 6), n = rand(1, d - 1), total = d * m; return { prompt: `${total}의 ${F(n, d)}은 얼마일까?`, visual: '<div class="mbig">🌰</div>', kind: 'num', answer: m * n, hints: [`${total}을 똑같이 ${d}묶음으로 나눠요.`, `한 묶음은 ${m}개예요.`, `${m}개가 ${n}묶음`], wrong: v => +v === m && n > 1 ? `그건 1묶음이에요. ${n}묶음은?` : null }; }
        if (t === 1) {
          const kind = pick(['진분수', '가분수', '대분수']), a = rand(1, d - 1);
          const text = kind === '진분수' ? F(a, d) : kind === '가분수' ? F(d + rand(0, 4), d) : `${rand(1, 4)}과 ${F(a, d)}`;
          return { prompt: `${text}은 어떤 분수일까?`, visual: '<div class="mbig">🍕</div>', kind: 'choice', choices: ['진분수', '가분수', '대분수'], answer: kind, hints: ['분자와 분모의 크기를 견주어요.', '자연수가 함께 있는지 봐요.', '진분수는 분자가 분모보다 작아요.'] };
        }
        const w = rand(1, 3), n = rand(1, d - 1), imp = w * d + n;
        if (t === 2) { const a = mixed(w, n, d); return { prompt: `${F(imp, d)}을 <b>대분수</b>로 바꾸면?`, visual: '<div class="mbig">🔁</div>', kind: 'choice', choices: shuffle([a, mixed(w + 1, n, d), mixed(w, (n % (d - 1)) + 1, d), word(n, d)]), answer: a, hints: [`${d}조각이 모이면 1이에요.`, `${imp} 안에 ${d}가 몇 번 들어갈까?`, '남은 조각은 분수로 써요.'] }; }
        const other = imp + pick([-2, -1, 1, 2]), big = other > imp ? word(other, d) : mixed(w, n, d), small = other > imp ? mixed(w, n, d) : word(other, d);
        return { prompt: '더 <b>큰</b> 분수는?', visual: '<div class="mbig">🍕 ⚖️</div>', kind: 'choice', choices: shuffle([big, small]), answer: big, hints: ['둘 다 가분수로 바꿔 봐요.', `1은 ${d}분의 ${d}예요.`, '분모가 같으면 분자를 견주어요.'] };
      },
    },
    title: '12개의 3분의 1은 몇 개일까?',
    story: {
      art: () => cream(`${tx(400, 90, '도토리 12개', 50)}${loose(12)}${tx(400, 430, '3분의 1만큼 나눠 줄래요', 44, '#c22a30')}`, '도토리 열두 개'),
      text: '{name}, 다람이가 도토리 <em>12개</em>의 <em>3분의 1</em>을 친구에게 주겠대요.',
      sub: '떡 한 개가 아니라 여러 개의 3분의 1은 몇 개일까요?',
    },
    think: { art: () => cream(loose(12), '도토리 열두 개'), q: '<em>여러 개</em>의 <em>몇 분의 몇</em>은 어떻게 구할까?', sub: '맞고 틀린 것은 없어요.', picks: ['3개를 골라요', '똑같이 3묶음으로 나눠요', '반으로 나눠요', '잘 모르겠어요'] },
    know: { art: () => blue(pizza(400, 250, 200, 4, 1), '넷으로 나눈 피자'), q: '먼저 아는 것! 색칠한 부분은?', choices: ['3분의 1', '4분의 1', '4분의 3'], answer: '4분의 1', hint: '똑같이 몇 조각으로 나눴나요?', fb: '맞아요! 4조각 중 1조각은 4분의 1이에요.' },
    predict: {
      art: () => cream(`${tx(400, 90, '12개의 3분의 1은?', 50)}${loose(12)}`, '도토리 열두 개'),
      done: () => cream(`${tx(400, 100, '3묶음 중 1묶음 = 4개', 50, '#15803d')}${groups(12, 3, 1, 230)}`, '세 묶음 중 한 묶음'),
      q: '도토리 12개의 <em>3분의 1</em>은 몇 개일까?', picks: ['3개', '4개', '6개'], right: '4개',
      whys: ['3묶음으로 똑같이 나눠 생각했어요', '3분의 1이니까 3이에요', '반보다 조금 작을 것 같아요'], go: '🧺 묶어 보기',
      say: '12개를 똑같이 <em>3묶음</em>으로 나누면 한 묶음이 4개예요.', next: '두 묶음도 구해 보기 ▶', label: '12의 3분의 1 예상',
    },
    plans: {
      art: () => cream(`${tx(400, 90, '12개의 3분의 2는?', 50)}${loose(12)}`, '도토리 열두 개'),
      head: '<em>12개의 3분의 2</em>를 <em>네 가지</em>로 해 봐요.', items: PLA, label: '12의 3분의 2 해 보기',
      ask: { q: '✅ 두 방법에서 <em>먼저</em> 한 일은?', choices: ['똑같이 3묶음으로 나눴어요', '2개를 골랐어요', '3개씩 묶었어요'], answer: '똑같이 3묶음으로 나눴어요', hint: '분모 3은 무엇을 말했나요?', fb: '발견! <em>분모</em>만큼 똑같이 나누고, <em>분자</em>만큼 골라요.' },
    },
    explainArt: () => blue(`${pizza(230, 260, 150, 4, 4)}${pizza(570, 260, 150, 4, 1)}`, '피자 한 판과 한 조각'),
    concept: i => {
      if (i === 0) return cream(`${groups(12, 3, 2, 190)}${tx(400, 100, '12의 3분의 2 = 8', 52)}${tx(400, 440, '묶음을 먼저, 그다음 개수', 40, '#c2410c')}`, '수의 분수만큼');
      if (i === 1) return cream(`${pizza(160, 230, 105, 4, 3)}${fr(160, 420, '3', '4', 44)}${pizza(400, 230, 105, 4, 4)}${fr(400, 420, '4', '4', 44)}${pizza(640, 230, 105, 4, 4)}${tx(640, 430, '= 1', 46)}${tx(160, 80, '진분수', 46, '#15803d')}${tx(400, 80, '가분수', 46, '#c2410c')}`, '진분수와 가분수');
      if (i === 2) return cream(`${pizza(240, 230, 130, 4, 4)}${pizza(560, 230, 130, 4, 1)}${tx(400, 440, '4분의 5 = 1과 4분의 1', 48, '#c2410c')}${tx(400, 60, '대분수', 46)}`, '대분수');
      return cream(`${tx(400, 100, '어느 것이 더 클까?', 50)}${tx(400, 220, '1과 4분의 3  ○  4분의 6', 52)}${tx(400, 330, '4분의 7  >  4분의 6', 60, '#c2410c')}${tx(400, 440, '같은 꼴로 바꾸어 견주어요', 40, '#1d5b8f')}`, '분수의 크기');
    },
    cards: [
      { t: '<em>분모</em>만큼 똑같이 나누고 <em>분자</em>만큼 골라요. 묶어 세면 부분이 전체의 얼마인지도 알 수 있어요.' },
      { t: '분자가 분모보다 작으면 <em>진분수</em>, 같거나 크면 <em>가분수</em>예요.' },
      { t: '자연수와 진분수를 합친 수가 <em>대분수</em>예요.' },
      { t: '가분수와 대분수는 <em>같은 꼴</em>로 바꾸어 크기를 견주어요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => cream(`${groups(12, 3, 2, 190)}`, '세 묶음 중 두 묶음'), q: '다람이에게 <em>도토리의 3분의 2</em>를 구하는 법을 알려 줄래?', sub: '“묶음”이라는 말도 써 봐요.', picks: ['2개만 고르면 돼', '똑같이 3묶음으로 나누고 2묶음을 골라', '3개씩 묶으면 돼', '아직 잘 모르겠어요'] },
    wonder: ['분수끼리 더할 수도 있을까?', '분모가 다른 분수는 어떻게 견줄까?', '나누어떨어지지 않으면 어떻게 할까?', '지금은 없어요'],
    names: { count: '분수 알아보기', same: '똑같이 묶기' },
    tips: ['집에서: 귤이나 과자 12개로 “3분의 1 주세요” 놀이', '피자·케이크를 보며 “한 판하고 몇 조각?” 말하기', '어려워하면 3학년 1학기 「분수와 소수」 방을 먼저 다시 해 보기'],
    notes: ['교육과정: 3학년 2학기 「분수」([4수01-09]~[4수01-11]).'],
  });
}

/* =========================================================
   3-2-6 그림그래프: 큰 그림과 작은 그림
   ========================================================= */
{
  const INK = '#1d3b57';
  const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -20C14 -36 40 -28 38 0C36 24 20 38 8 32C3 30 -3 30 -8 32C-20 38 -36 24 -38 0C-40 -28 -14 -36 0 -20Z" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><path d="M0 -20q1 -12 9 -18" fill="none" stroke="#713f12" stroke-width="5" stroke-linecap="round"/><path d="M9 -30q14 -12 24 -4q-12 12 -24 4Z" fill="#65a30d"/><path d="M-24 -10q4 -12 14 -12" fill="none" stroke="#fecaca" stroke-width="5" stroke-linecap="round"/></g>`;
  /* 한 줄의 그림: 큰 사과 = 10, 작은 사과 = 1 */
  const icons = (n, x, y) => {
    const b = Math.floor(n / 10), o = n % 10;
    return Array.from({ length: b }, (_, k) => apple(x + 34 + k * 68, y, .8)).join('') + Array.from({ length: o }, (_, k) => apple(x + b * 68 + 18 + k * 33, y + 8, .38)).join('');
  };
  const legend = (y = 470) => `${apple(270, y - 6, .66)}${tx(345, y + 6, '10개', 34)}${apple(470, y, .36)}${tx(528, y + 6, '1개', 34)}`;
  /* rows = [[이름, 수]] */
  const graph = (rows, y0 = 110, gap = 90) => `<path d="M170 ${y0 - gap / 2}V${y0 + gap * (rows.length - .5)}" stroke="${INK}" stroke-width="4"/>` + rows.map(([name, n], k) => `${tx(90, y0 + k * gap + 14, name, 40)}${icons(n, 185, y0 + k * gap)}${k < rows.length - 1 ? `<path d="M30 ${y0 + k * gap + gap / 2}H770" stroke="#cbd5e1" stroke-width="3"/>` : ''}`).join('');
  const table = (rows, y = 180) => rows.map(([name, n], k) => { const x = 130 + k * (540 / rows.length), w = 540 / rows.length; return `<rect x="${x}" y="${y}" width="${w}" height="80" fill="#e0f2fe" stroke="${INK}" stroke-width="4"/><rect x="${x}" y="${y + 80}" width="${w}" height="90" fill="#fff" stroke="${INK}" stroke-width="4"/>${tx(x + w / 2, y + 54, name, 38, INK, 'middle', false)}${tx(x + w / 2, y + 140, n, 46, INK, 'middle', false)}`; }).join('');
  const TWO = [['해', 32], ['달', 27]], FOUR = [['해', 32], ['달', 27], ['별', 41], ['숲', 18]];
  const pic = rows => `<svg viewBox="0 0 800 ${rows.length * 90 + 110}" style="width:100%;max-width:440px;max-height:36vh;height:auto;display:block;margin:auto">${graph(rows, 60)}${legend(rows.length * 90 + 70)}</svg>`;

  const PLA = {
    talk: { btn: '📝 글로 길게 쓰기', name: '글로 쓰기', ok: false, result: '한눈에 안 보여요', note: '다 읽어야 견줄 수 있어요', art: () => blue(`${['해 마을은 사과를 서른두 개 땄고,', '달 마을은 스물일곱 개를 땄고,', '별 마을은 마흔한 개, 그리고', '숲 마을은 열여덟 개를 땄답니다.'].map((t, k) => tx(400, 150 + k * 80, t, 40)).join('')}`, '긴 글') },
    all: { btn: '🍎 사과를 하나하나 모두 그리기', name: '모두 그리기', ok: false, result: '세기 힘들어요', note: '118개를 그려야 해요', art: () => blue(`${Array.from({ length: 118 }, (_, k) => apple(70 + (k % 17) * 41, 90 + Math.floor(k / 17) * 52, .4)).join('')}${tx(400, 470, '어느 마을 것이 몇 개지?', 40, '#c22a30')}`, '아주 많은 사과') },
    table: { btn: '📋 표로 정리하기', name: '표', ok: true, result: '수가 바로 보여요', note: '마을 이름과 수를 칸에 써요', art: () => blue(`${tx(400, 110, '마을별 딴 사과 (개)', 46)}${table(FOUR, 170)}`, '표') },
    graph: { btn: '🖼️ 큰 그림과 작은 그림으로', name: '그림그래프', ok: true, result: '많고 적음이 보여요', note: '큰 그림은 10개, 작은 그림은 1개', art: () => blue(`${graph(FOUR, 70, 100)}${legend(470)}`, '그림그래프') },
  };

  room({
    unit: {
      id: 'm326', s: 2, name: '그림그래프', icon: '📊',
      concept: '그림그래프는 큰 그림과 작은 그림으로 수를 나타내어 많고 적음을 한눈에 견주게 해요.',
      explore() {
        let b = 0, o = 0;
        const el = h(`<div style="width:100%;max-width:440px;margin:auto;display:flex;flex-direction:column;gap:6px;text-align:center">
          <svg viewBox="0 0 420 130" style="width:100%;display:block"></svg>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="b" style="margin:0;font-size:19px;padding:8px 2px">큰 사과 (10개)</button><button class="bigbtn alt" data-k="o" style="margin:0;font-size:19px;padding:8px 2px">작은 사과 (1개)</button></div>
          <button class="bigbtn alt" data-k="x" style="margin:0;font-size:17px;padding:5px">🧽 다시 놓기</button>
          <div class="m326-l" style="font-size:22px;min-height:30px"></div></div>`);
        const draw = () => {
          $('svg', el).innerHTML = Array.from({ length: b }, (_, k) => apple(36 + k * 68, 42, .8)).join('') + Array.from({ length: o }, (_, k) => apple(22 + k * 36, 100, .38)).join('');
          $('.m326-l', el).textContent = `지금 나타낸 수: ${b * 10 + o}개`;
        };
        draw();
        $$('button', el).forEach(x => x.onclick = () => {
          const k = x.dataset.k;
          if (k === 'x') { b = 0; o = 0; } else if (k === 'b') { if (b >= 5) return; b++; } else { if (o >= 9) return; o++; }
          SFX.pop(); draw();
        });
        return {
          prompt: '<b>34개</b>를 그림으로 놓아 봐요.<br>그림은 모두 <b>몇 개</b>?', visual: el, kind: 'num', check: v => b === 3 && o === 4 && v === 7,
          hints: ['34는 10이 몇 번, 1이 몇 번일까?', '큰 사과 3개로 30개가 돼요.', '큰 그림과 작은 그림을 모두 세요.'],
          wrong: v => b * 10 + o !== 34 || b !== 3 ? '큰 그림을 먼저 써서 34개를 맞춰 봐요!' : +v === 34 ? '34는 사과 수예요. 그림은 몇 개?' : null,
        };
      },
      explain: { q: '왜 큰 그림과 작은 그림을 나눠 쓸까?', c: [
        { t: '많은 수도 적은 그림으로 빨리 보여 주려고', ok: true, fb: '맞아요! 34개를 그림 7개로 나타냈어요.' },
        { t: '예쁘게 꾸미려고', ok: false, fb: '사과를 하나하나 모두 그렸을 때를 떠올려 봐요.' },
        { t: '작은 그림이 더 큰 수라서', ok: false, fb: '작은 그림은 1개, 큰 그림은 10개예요.' }] },
      gen(lv, i) {
        const t = i % 4, names = shuffle(['해', '달', '별', '숲']).slice(0, 3);
        const nums = []; while (nums.length < 3) { const n = rand(1, 4) * 10 + rand(1, 8); if (!nums.includes(n)) nums.push(n); }
        const rows = names.map((n, k) => [n, nums[k]]);
        if (t === 0) { const k = rand(0, 2), n = nums[k]; return { prompt: `<b>${names[k]}</b> 마을이 딴 사과는 몇 개?`, visual: pic(rows), kind: 'num', answer: n, hints: ['큰 그림은 10개, 작은 그림은 1개예요.', `큰 그림이 ${Math.floor(n / 10)}개면?`, '작은 그림 수를 더해요.'], wrong: v => +v === Math.floor(n / 10) + n % 10 ? '그림 수가 아니라 사과 수예요!' : null }; }
        if (t === 1) return { prompt: '사과를 <b>가장 많이</b> 딴 마을은?', visual: pic(rows), kind: 'choice', choices: names.map(n => n + ' 마을'), answer: names[nums.indexOf(Math.max(...nums))] + ' 마을', hints: ['큰 그림부터 견주어요.', '큰 그림이 같으면 작은 그림을 봐요.', '그림의 개수가 아니라 나타내는 수를 봐요.'] };
        if (t === 2) { const hi = Math.max(...nums), lo = Math.min(...nums); return { prompt: `<b>${names[nums.indexOf(hi)]}</b> 마을은 <b>${names[nums.indexOf(lo)]}</b> 마을보다 몇 개 더 많을까?`, visual: pic(rows), kind: 'num', answer: hi - lo, hints: ['두 마을의 수를 먼저 읽어요.', `${hi}개와 ${lo}개예요.`, '큰 수에서 작은 수를 빼요.'] }; }
        const b = rand(2, 5), o = rand(1, 9), n = b * 10 + o, askBig = rand(0, 1);
        return { prompt: `<b>${n}개</b>를 나타내려면 <b>${askBig ? '큰' : '작은'} 그림</b>은 몇 개?`, visual: '<div class="mbig">🍎</div>', kind: 'num', answer: askBig ? b : o, hints: ['큰 그림은 10개를 나타내요.', `${n}은 10이 몇 번, 1이 몇 번?`, askBig ? '십의 자리를 봐요.' : '일의 자리를 봐요.'] };
      },
    },
    title: '누가 가장 많이 땄을까?',
    story: {
      art: () => cream(`${tx(400, 80, '마을마다 사과를 땄어요', 46)}${[['해', 32], ['달', 27], ['별', 41], ['숲', 18]].map(([n, v], k) => `${tx(120 + k * 190, 200, n + ' 마을', 40)}${apple(120 + k * 190, 290, 1.3)}${tx(120 + k * 190, 400, v + '개', 46)}`).join('')}`, '네 마을의 사과 수'),
      text: '{name}, 네 마을이 사과를 땄어요. 다람이가 <em>한눈에</em> 견줄 수 있게 알리고 싶대요.',
      sub: '어떻게 보여 주면 좋을까요?',
    },
    think: { art: () => cream(`${[0, 1, 2, 3].map(k => apple(160 + k * 160, 260, 1.5)).join('')}`, '사과 네 개'), q: '여러 마을의 수를 <em>한눈에</em> 견주려면 <em>어떻게</em> 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['말로 차례차례 알려 줘요', '표나 그림으로 정리해요', '사과를 모두 그려요', '잘 모르겠어요'] },
    know: { art: () => blue(tx(400, 280, '10이 3개, 1이 2개', 70), '십 세 개와 일 두 개'), q: '먼저 아는 것! 10이 3개, 1이 2개면?', choices: ['5', '23', '32'], answer: '32', hint: '10이 3개면 30이에요.', fb: '맞아요! 30과 2를 합하면 32예요.' },
    predict: {
      art: () => cream(`${tx(400, 60, '어느 마을이 더 많이?', 46)}${graph(TWO, 190, 130)}${legend(460)}`, '두 마을의 그림그래프'),
      done: () => cream(`${tx(400, 60, '해 32개, 달 27개', 50, '#15803d')}${graph(TWO, 190, 130)}${legend(460)}`, '해 마을이 더 많음'),
      q: '사과를 <em>더 많이</em> 딴 마을은?', picks: ['해', '달', '똑같아요'], right: '해',
      whys: ['큰 그림은 10개라서', '그림이 더 많은 쪽이라서', '윗줄에 있어서'], go: '🔍 수로 바꿔 읽기',
      say: '그림 수는 달 마을이 많지만, 해 마을은 <em>32개</em>, 달 마을은 <em>27개</em>예요. 큰 그림이 중요해요.', next: '한눈에 보여 주는 법 찾기 ▶', label: '어느 마을이 더 많은지 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 110, '네 마을의 사과 수', 50)}${[0, 1, 2, 3].map(k => apple(160 + k * 160, 290, 1.5)).join('')}`, '사과 네 개'),
      head: '네 마을의 수를 <em>네 가지</em>로 알려 봐요.', items: PLA, label: '마을별 사과 수 알리기',
      ask: { q: '✅ 두 방법의 <em>좋은 점</em>은?', choices: ['정리해서 견주기 쉬워요', '글자가 아주 많아요', '그리는 데 오래 걸려요'], answer: '정리해서 견주기 쉬워요', hint: '어느 마을이 많은지 바로 보였나요?', fb: '발견! 수를 칸에 정리하면 <em>표</em>, 그림으로 나타내면 <em>그림그래프</em>예요.' },
    },
    explainArt: () => blue(`${graph([['별', 34]], 240)}${legend(420)}`, '서른네 개를 그림으로'),
    concept: i => {
      if (i === 0) return blue(`${tx(400, 70, '표', 50)}${table(FOUR, 130)}${tx(400, 390, '정확한 수를 알기 좋아요', 42, '#c2410c')}`, '표');
      if (i === 1) return cream(`${apple(250, 220, 1.8)}${tx(250, 370, '10개', 60)}${apple(560, 250, .8)}${tx(560, 370, '1개', 60)}${tx(400, 80, '큰 그림, 작은 그림', 50)}`, '큰 그림과 작은 그림');
      if (i === 2) return cream(`${tx(400, 50, '그림그래프', 46)}${graph(FOUR, 130, 90)}${legend(480)}`, '그림그래프');
      return cream(`${tx(400, 110, '① 큰 그림부터 견주고', 52)}${tx(400, 230, '② 같으면 작은 그림', 52)}${tx(400, 370, '별 > 해 > 달 > 숲', 66, '#c2410c')}${tx(400, 450, '41 > 32 > 27 > 18', 46, '#1d5b8f')}`, '견주는 차례');
    },
    cards: [
      { t: '수를 칸에 정리한 것이 <em>표</em>예요.' },
      { t: '<em>그림그래프</em>는 큰 그림(10)과 작은 그림(1)으로 수를 나타내요.', say: '그림그래프는 큰 그림 십과 작은 그림 일로 수를 나타내요.' },
      { t: '많고 적음이 <em>한눈에</em> 보여요.' },
      { t: '견줄 때는 <em>큰 그림부터</em> 봐요.' },
    ],
    practice: [0, 1, 2, 3],
    now: { art: () => cream(`${graph(FOUR, 80, 95)}${legend(470)}`, '그림그래프'), q: '다람이에게 <em>그림그래프 읽는 법</em>을 알려 줄래?', sub: '“큰 그림”이라는 말도 써 봐요.', picks: ['그림이 많은 쪽이 무조건 많아', '큰 그림은 10, 작은 그림은 1로 세면 돼', '윗줄이 항상 많아', '아직 잘 모르겠어요'] },
    wonder: ['100개를 나타내는 그림도 만들 수 있을까?', '막대로 나타낼 수도 있을까?', '우리 반 친구들도 그래프로 만들 수 있을까?', '지금은 없어요'],
    names: { count: '십과 일 세기', same: '정리해서 보여 주기' },
    tips: ['집에서: 일주일 동안 먹은 과일을 세어 표와 그림으로 만들기', '신문이나 안내판의 그림그래프 함께 읽기', '“큰 그림 하나는 몇이야?”를 먼저 물어보기'],
    notes: ['마을과 사과 수는 지어낸 예시예요.', '교육과정: 3학년 2학기 「그림그래프」([4수04-01]).'],
  });
}

})();
