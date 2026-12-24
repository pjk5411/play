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
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><button class="bigbtn alt" data-k="1">낱개 10개 → 십 1개</button><button class="bigbtn alt" data-k="10">십 10개 → 백 1개</button></div>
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

})();
