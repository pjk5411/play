/* 4학년 수학 방 — 한 방 = 단원(실험·문제) + 새 「왜?」 흐름.
   기준: 2022 개정 미래엔 수학 지도서 4-1·4-2의 단원·차시. 글과 그림은 새로 만든 것이에요. */
/* 숫자·낱말 뒤 조사: 받침이 있으면 a, 없으면 b */
window.josa = (x, a, b) => { const t = String(x), ch = t.slice(-1), c = ch.charCodeAt(0); return (c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 > 0 : '013678'.includes(ch)) ? a : b; };
(() => {
if (!window.MFLOW || !window.MFART) return;
const { tx, svg, squirrel } = window.MFART;
const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
const blue = (inner, label) => svg(bg('#eaf6ff') + inner, label);
const cream = (inner, label) => svg(bg('#fff8e8') + inner, label);
const style = css => document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

style('h3{word-break:keep-all}');

/* 방 등록: 탑(4층)에 올리고, 새 흐름을 붙여요 */
function room(R) {
  const ui = MATH_UNITS.length;
  const u = Object.assign({ g: 4, boss(k) { return this.gen(2, 2 + k); } }, R.unit);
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

/* 다른 단원 파일(mflow-m4*.js)이 함께 써요 */
window.MFG4 = { room, blue, cream, style };

/* =========================================================
   4-1-1 큰 수  (지도서 4-1 1단원: 만 → 다섯 자리 → 천만 → 억 → 조 → 뛰어 세기 → 크기 비교)
   ========================================================= */
{
  const INK = '#1d3b57';
  /* 우리말로 읽기: 뒤에서 네 자리씩 만·억·조 */
  const four = v => String(v).padStart(4, '0').split('').map((c, i) => { const d = +c, u = ['천', '백', '십', ''][i]; if (!d) return ''; return (d === 1 && u ? '' : ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'][d]) + u; }).join('');
  const koNum = n => { const out = []; for (let k = 3; k >= 0; k--) { const g = Math.floor(n / 10000 ** k) % 10000; if (!g) continue; let s = four(g); if (k === 1 && s === '일') s = ''; out.push(s + ['', '만', '억', '조'][k]); } return out.join(' ') || '영'; };

  /* 지폐·동전 */
  const bill = (cx, cy, w, h_, label, fs, c = '#bbf7d0', line = '#15803d') => `<rect x="${cx - w / 2}" y="${cy - h_ / 2}" width="${w}" height="${h_}" rx="10" fill="${c}" stroke="${line}" stroke-width="4"/><rect x="${cx - w / 2 + 8}" y="${cy - h_ / 2 + 8}" width="${w - 16}" height="${h_ - 16}" rx="6" fill="none" stroke="${line}" stroke-width="2" opacity=".5"/>${tx(cx, cy + fs * .36, label, fs, '#14532d', 'middle', false)}`;
  const coin = (cx, cy, r, label, fs) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fcd34d" stroke="#92600a" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="#b7821a" stroke-width="2"/>${tx(cx, cy + fs * .36, label, fs, '#5c3b00', 'middle', false)}`;

  /* 읽기표 (여덟 자리): 앞 네 칸 = 만, 뒤 네 칸 = 일 */
  const readTable = (digits, y = 150, hi = true) => {
    const head = ['천', '백', '십', '일'];
    let s = `<rect x="80" y="${y}" width="320" height="58" fill="#fed7aa" stroke="${INK}" stroke-width="4"/><rect x="400" y="${y}" width="320" height="58" fill="#bfdbfe" stroke="${INK}" stroke-width="4"/>${tx(240, y + 42, '만', 38, INK, 'middle', false)}${tx(560, y + 42, '일', 38, INK, 'middle', false)}`;
    for (let i = 0; i < 8; i++) {
      const x = 80 + i * 80, warm = i < 4;
      s += `<rect x="${x}" y="${y + 58}" width="80" height="56" fill="${warm ? '#fff1e0' : '#e8f2ff'}" stroke="${INK}" stroke-width="3"/>${tx(x + 40, y + 99, head[i % 4], 32, INK, 'middle', false)}<rect x="${x}" y="${y + 114}" width="80" height="84" fill="#fff" stroke="${INK}" stroke-width="3"/>${tx(x + 40, y + 176, digits[i], 56, hi ? (warm ? '#c2410c' : '#1d4f91') : INK, 'middle', false)}`;
    }
    return s + `<path d="M400 ${y - 8}V${y + 206}" stroke="#f76b15" stroke-width="7"/>`;
  };

  /* 두 섬 */
  const sea = () => `<path d="M0 235 Q100 222 200 235 T400 235 T600 235 T800 235 V500 H0Z" fill="#7cc4ef"/><path d="M40 300 q30 -12 60 0 M660 330 q30 -12 60 0 M330 290 q30 -12 60 0" fill="none" stroke="#e0f2fe" stroke-width="6" stroke-linecap="round"/><path d="M0 430 Q200 390 400 430 T800 420 V476 Q800 500 776 500 H24 Q0 500 0 476Z" fill="#f4d9a0"/>`;
  const boat = `<g transform="translate(400 385)"><path d="M-70 0 H70 L46 34 H-46Z" fill="#a9713c" stroke="#5b3a16" stroke-width="5" stroke-linejoin="round"/><path d="M0 0V-84" stroke="#5b3a16" stroke-width="6"/><path d="M4 -82 Q52 -48 56 -12 L4 -12Z" fill="#fff" stroke="#5b3a16" stroke-width="4" stroke-linejoin="round"/></g>`;
  const rockIsle = x => `<g transform="translate(${x} 262)"><ellipse rx="105" ry="24" fill="#e9c98a" stroke="#8a6a2e" stroke-width="4"/><path d="M-78 4 L-48 -52 L-24 -34 L2 -76 L34 -38 L52 -48 L80 4Z" fill="#a8b0ba" stroke="#4b5563" stroke-width="4" stroke-linejoin="round"/><path d="M-48 -52 L-40 -20 M2 -76 L12 -30" stroke="#d1d5db" stroke-width="5" stroke-linecap="round"/></g>`;
  const treeIsle = x => `<g transform="translate(${x} 262)"><ellipse rx="105" ry="24" fill="#e9c98a" stroke="#8a6a2e" stroke-width="4"/>${[-46, 4, 50].map((dx, i) => `<path d="M${dx} 4 q-4 -26 0 -44" fill="none" stroke="#7a4a16" stroke-width="9" stroke-linecap="round"/><path d="M${dx} ${-84 - (i === 1 ? 12 : 0)} c-30 4 -40 40 -20 48 c6 16 36 16 42 0 c20 -8 8 -44 -22 -48Z" fill="#4ade80" stroke="#166534" stroke-width="4" stroke-linejoin="round"/>`).join('')}</g>`;
  const isles = () => cream(`${sea()}${rockIsle(200)}${treeIsle(600)}${boat}${tx(200, 74, '바위섬까지', 40)}${tx(200, 140, '96000 m', 56, '#c2410c')}${tx(600, 74, '나무섬까지', 40)}${tx(600, 140, '132000 m', 56, '#c2410c')}`, '바닷가에서 본 바위섬과 나무섬');
  const isleTable = () => {
    const head = ['십만', '만', '천', '백', '십', '일'], rows = [['바위섬', ['', '9', '6', '0', '0', '0']], ['나무섬', ['1', '3', '2', '0', '0', '0']]];
    let s = head.map((t, i) => `<rect x="${220 + i * 90}" y="120" width="90" height="62" fill="#e0f2fe" stroke="${INK}" stroke-width="4"/>${tx(265 + i * 90, 163, t, 34, INK, 'middle', false)}`).join('');
    rows.forEach(([n, d], k) => { const y = 182 + k * 90; s += `${tx(120, y + 60, n, 42)}` + d.map((v, i) => `<rect x="${220 + i * 90}" y="${y}" width="90" height="90" fill="${i === 0 && v ? '#fde68a' : '#fff'}" stroke="${INK}" stroke-width="4"/>${tx(265 + i * 90, y + 64, v, 54, INK, 'middle', false)}`).join(''); });
    return cream(`${tx(400, 70, '자리를 맞춰 놓으면', 46)}${s}${tx(400, 440, '여섯 자리 > 다섯 자리', 52, '#c2410c')}`, '두 거리를 자리표에 놓기');
  };

  const PLA = {
    one: { btn: '🔢 숫자를 하나씩 읽기', name: '하나씩 읽기', ok: false, result: '크기가 안 떠올라요', note: '「사 칠 이 오 공 공 공 공」', art: () => blue(`${tx(400, 100, '숫자를 하나씩 읽으면', 46)}${['4', '7', '2', '5', '0', '0', '0', '0'].map((d, i) => `<rect x="${84 + i * 80}" y="160" width="72" height="100" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>${tx(120 + i * 80, 232, d, 60, INK, 'middle', false)}${tx(120 + i * 80, 340, ['사', '칠', '이', '오', '공', '공', '공', '공'][i], 46)}`).join('')}${tx(400, 440, '그래서 얼마인 수일까?', 44, '#c22a30')}`, '숫자를 하나씩 읽은 것') },
    three: { btn: '✂️ 뒤에서 세 자리씩 끊기', name: '세 자리씩', ok: false, result: '우리말과 어긋나요', note: '돈 액수에 흔히 쓰는 쉼표예요. 우리말 이름은 네 자리마다 바뀌어요', art: () => blue(`${tx(400, 100, '세 자리씩 끊으면', 46)}${tx(400, 240, '47 , 250 , 000', 100)}${tx(400, 350, '사십칠? 이백오십?', 50, '#c22a30')}${tx(400, 440, '자리 이름과 끊은 곳이 안 맞아요', 40)}`, '세 자리씩 끊은 것') },
    table: { btn: '📋 읽기표에 한 자리씩 놓기', name: '읽기표', ok: true, result: '자리가 보여요', note: '천만 4, 백만 7, 십만 2, 만 5', art: () => blue(`${tx(400, 90, '읽기표에 놓으면', 46)}${readTable('47250000')}${tx(400, 440, '사천칠백이십오만', 52, '#c2410c')}`, '읽기표에 놓은 것') },
    four: { btn: '✂️ 뒤에서 네 자리씩 끊기', name: '네 자리씩', ok: true, result: '4725만', note: '사천칠백이십오만', art: () => blue(`${tx(400, 90, '네 자리씩 끊으면', 46)}${tx(240, 250, '4725', 120, '#c2410c')}<path d="M400 140V330" stroke="#f76b15" stroke-width="10" stroke-linecap="round"/>${tx(560, 250, '0000', 120, '#1d4f91')}${tx(240, 340, '만', 70, '#c2410c')}${tx(400, 440, '4725만 = 사천칠백이십오만', 48)}`, '네 자리씩 끊은 것') },
  };

  room({
    // 긴 우리말 보기는 한 줄에 하나씩 (잘리지 않게)
    css: '.mw-panel .choices.mch:has(.m4long){grid-template-columns:minmax(0,1fr)}.mw-panel .choices.mch .choice:has(.m4long){min-height:52px;font-size:clamp(18px,2.6vmin,28px)}',
    unit: {
      id: 'm411', s: 1, name: '큰 수', icon: '🔢',
      concept: '1000이 10개면 만이에요. 큰 수는 뒤에서 네 자리씩 끊어 만, 억, 조를 붙여 읽고, 크기는 자리 수를 먼저 견줘요.',
      explore() {
        const d = [0, 0, 0, 0, 0, 0, 0, 0], val = () => +d.join('');
        const cell = i => `<div style="display:flex;flex-direction:column;background:${i < 4 ? '#fff1e0' : '#e8f2ff'};${i === 4 ? 'border-left:5px solid #f76b15;' : ''}padding:2px 1px;text-align:center;min-width:0">
          <span style="font-size:18px">${['천', '백', '십', '일'][i % 4]}</span>
          <button data-i="${i}" data-d="1" aria-label="${i + 1}번째 칸 올리기" style="border:2px solid #9cc8ea;background:#fff;border-radius:8px;font-size:18px;padding:7px 0;min-width:0;color:#1d5b8f">▲</button>
          <b data-v="${i}" style="font-size:32px;font-weight:normal;line-height:1.4">0</b>
          <button data-i="${i}" data-d="-1" aria-label="${i + 1}번째 칸 내리기" style="border:2px solid #9cc8ea;background:#fff;border-radius:8px;font-size:18px;padding:7px 0;min-width:0;color:#1d5b8f">▼</button></div>`;
        const el = h(`<div style="width:100%;max-width:460px;margin:auto;text-align:center">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;font-size:22px"><div style="background:#fed7aa;border-radius:12px 0 0 0;padding:3px">만</div><div style="background:#bfdbfe;border-radius:0 12px 0 0;padding:3px">일</div></div>
          <div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:2px">${d.map((_, i) => cell(i)).join('')}</div></div>`);
        $$('button', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; d[i] = (d[i] + +b.dataset.d + 10) % 10; $(`[data-v="${i}"]`, el).textContent = d[i]; SFX.tap(); });
        return {
          prompt: '다람이가 부르는 수를 <b>읽기표</b>에 놓아요.<br><b>삼천이백오만</b>', visual: el, kind: 'check', checkLabel: '다 놓았어요 ✔', check: () => val() === 32050000,
          hints: ['「만」 앞의 말은 왼쪽 네 칸(만)에 놓아요.', '삼천은 3, 이백은 2예요. 「십」은 말하지 않았어요. 그 칸은?', '말하지 않은 자리에는 0을 그대로 둬요.'],
          wrong: () => val() === 3205 ? '「만」이 붙은 수는 왼쪽 네 칸에 놓아요!' : val() === 32500000 ? '「오만」의 5는 만 묶음의 어느 자리일까요?' : null,
        };
      },
      explain: { q: '큰 수는 왜 뒤에서 <b>네 자리씩</b> 끊어 읽을까?', c: [
        { t: '네 자리마다 만, 억, 조로 이름이 바뀌어서', ok: true, fb: '맞아요! 그 안에서는 일·십·백·천이 되풀이돼요.' },
        { t: '네 자리보다 긴 수는 없어서', ok: false, fb: '다람이 장부의 수도 여덟 자리였어요.' },
        { t: '뒤의 네 자리는 읽지 않아도 되니까', ok: false, fb: '뒤의 네 자리에 0이 아닌 숫자가 있으면 꼭 읽어야 해요.' }] },
      gen(lv, i) {
        const t = i % 6;
        if (t === 0) {
          const a = rand(2, 9) * 1000 + rand(1, 9) * 100 + pick([0, rand(2, 9)]) * 10 + rand(2, 9), n = a * 10000;
          const ch = [...new Set([n, a, a * 1000, a * 100000, (a + (a % 10 === 9 ? -1 : 1)) * 10000].map(koNum))].slice(0, 4);
          return { prompt: `<b>${n}</b>은 어떻게 읽을까?`, visual: '<div class="mbig">📖</div>', kind: 'choice', choices: ch, answer: koNum(n), label: o => `<span class="m4long">${o}</span>`, hints: ['뒤에서 네 자리를 끊어 봐요.', '끊은 앞부분 뒤에는 무엇을 붙일까?', '앞부분은 네 자리 수처럼 읽어요.'] };
        }
        if (t === 1) {
          const a = rand(2, 9) * 1000 + pick([rand(1, 9) * 10, rand(1, 9), rand(1, 9) * 100]), n = a * 10000;
          return { prompt: `<b>${koNum(n)}</b>을 수로 써 봐요.`, visual: '<div class="mbig">✏️</div>', kind: 'num', digits: 8, answer: n, hints: ['「만」 앞을 먼저 네 자리로 써요.', '말하지 않은 자리에는 0을 써요.', '만 묶음 뒤에는 네 자리가 더 있어요.'], wrong: v => +v === a ? '「만」을 빠뜨렸어요! 뒤의 네 자리도 써요.' : null };
        }
        if (t === 2) {
          const ds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 8), p = rand(2, 6), d = ds[7 - p], val = d * 10 ** p;
          return { prompt: `<b>${ds.join('')}</b>에서 <b>숫자 ${d}</b>의 값은?`, visual: '<div class="mbig">🔍</div>', kind: 'choice', choices: [val, val / 10, val * 10, d], answer: val, hints: ['뒤에서부터 일, 십, 백, 천 차례로 세요.', `숫자 ${d}${josa(d, '은', '는')} 뒤에서 ${p + 1}번째예요.`, '그 자리의 1은 얼마인지 생각해요.'] };
        }
        if (t === 3) {
          const k = rand(12, 98), m = rand(12, 98) * 100 + rand(1, 9) * 10;
          return pick([
            () => ({ prompt: '<b>1000만</b>이 <b>10개</b>인 수는?', visual: '<div class="mbig">💰</div>', kind: 'choice', choices: ['1억', '100만', '1조', '1000억'], answer: '1억', hints: ['1000만이 2개면 2000만이에요.', '천만 다음 자리의 이름을 떠올려요.'] }),
            () => ({ prompt: '<b>1000억</b>이 <b>10개</b>인 수는?', visual: '<div class="mbig">💰</div>', kind: 'choice', choices: ['1조', '1억', '100억', '1000만'], answer: '1조', hints: ['1000억이 2개면 2000억이에요.', '천억 다음 자리의 이름을 떠올려요.'] }),
            () => ({ prompt: `<b>1억이 ${k}개</b>, <b>1만이 ${m}개</b>인 수는?`, visual: '<div class="mbig">🧮</div>', kind: 'choice', choices: [`${k}억 ${m}만`, `${k}만 ${m}`, `${m}억 ${k}만`, `${k}조 ${m}억`], answer: `${k}억 ${m}만`, hints: ['1억이 몇 개인지가 억 앞에 와요.', '1만이 몇 개인지가 만 앞에 와요.'] }),
          ])();
        }
        if (t === 4) {
          if (rand(0, 2) === 0) return { prompt: '7000억 → 8000억 → 9000억 → <b>?</b>', visual: '<div class="mbig">🐾</div>', kind: 'choice', choices: ['1조', '1000억', '10000조', '9100억'], answer: '1조', hints: ['몇씩 커지고 있을까?', '1000억이 10개면?'] };
          const s = pick([1, 10, 100]), a = rand(1, 4) * 1000 + rand(1, 5) * 100 + rand(1, 5) * 10 + rand(1, 5), seq = [0, 1, 2].map(k => a + k * s), nx = a + 3 * s;
          return { prompt: `${seq.map(v => v + '만').join(' → ')} → <b>?</b>`, visual: '<div class="mbig">🐾</div>', kind: 'choice', choices: [nx, seq[2] + s * 10, nx + s, seq[2] + (s === 1 ? 100 : s / 10)].map(v => v + '만'), answer: nx + '만', hints: ['어느 자리의 숫자가 바뀌는지 봐요.', `${s === 1 ? '1만' : s + '만'}씩 커지고 있어요.`] };
        }
        let a, b;
        if (rand(0, 1)) { a = rand(61, 99) * 1000 + rand(1, 9) * 100; b = rand(101, 190) * 1000 + rand(1, 9) * 100; }
        else { const head = rand(121, 798), m = rand(2, 8); a = head * 100000 + m * 10000 + rand(1000, 4999); b = head * 100000 + (m + 1) * 10000 + rand(100, 999) * 1; }
        return { prompt: '<b>더 큰 수</b>는 어느 것일까?', visual: '<div class="mbig">⚖️</div>', kind: 'choice', choices: [a, b], answer: Math.max(a, b), hints: ['먼저 두 수의 자리 수를 세어 봐요.', '자리 수가 같으면 가장 높은 자리부터 견줘요.', '처음으로 다른 자리를 찾아요.'] };
      },
    },
    title: '0이 많은 수는 어떻게 읽을까?',
    story: {
      art: () => cream(`${tx(400, 66, '다람이 마을 장부', 46)}<rect x="90" y="100" width="620" height="240" rx="20" fill="#fff" stroke="#a9713c" stroke-width="7"/>${tx(400, 174, '나무 심기 모금', 42)}<path d="M140 204H660" stroke="#e7cfa4" stroke-width="5"/>${tx(400, 296, '47250000 원', 86, '#c2410c')}${squirrel(690, 482, .48, true, false)}${tx(320, 430, '0이 몇 개였더라…?', 42, '#c22a30')}`, '마을 장부에 적힌 큰 수'),
      text: '{name}, 다람이 마을이 나무를 심으려고 돈을 모았어요. 장부에는 <em>47250000원</em>!',
      sub: '다람이는 0을 세다가 자꾸 헷갈려요. 한 번에 읽을 수 있을까요?',
    },
    think: { art: () => cream(`${tx(400, 260, '47250000', 130)}${tx(400, 390, '몇이라고 읽을까?', 46, '#c22a30')}`, '여덟 자리 수'), q: '0이 많은 <em>큰 수</em>를 헷갈리지 않고 읽으려면 <em>어떻게</em> 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['0을 하나하나 세요', '몇 자리씩 묶어서 읽어요', '앞의 숫자만 읽어요', '잘 모르겠어요'] },
    know: { art: () => blue(`${[0, 1, 2].map(k => bill(250 + k * 150, 90, 132, 76, '1000', 40)).join('')}${[0, 1, 2, 3].map(k => coin(265 + k * 90, 210, 38, '100', 30)).join('')}${[0, 1, 2, 3, 4].map(k => coin(240 + k * 80, 320, 32, '10', 30)).join('')}${[0, 1, 2, 3, 4, 5].map(k => coin(250 + k * 60, 420, 25, '1', 30)).join('')}`, '천 원짜리와 동전'), q: '먼저 아는 것! 1000이 3개, 100이 4개, 10이 5개, 1이 6개면?', choices: ['18', '3456', '6543'], answer: '3456', hint: '천의 자리부터 차례로 써 봐요.', fb: '맞아요! 네 자리 수 <em>3456</em>이에요. 이제 더 큰 수를 만나요.' },
    predict: {
      art: isles,
      done: isleTable,
      q: '배를 타고 갈 때 <em>더 먼</em> 섬은 어디일까?', picks: ['바위섬', '나무섬', '똑같아요'], right: '나무섬',
      whys: ['맨 앞 숫자가 더 커서', '숫자가 더 여러 개라서', '섬 모양을 보니 그래서'], go: '🔍 자리 맞춰 보기',
      say: '바위섬은 <em>9만 6000 m</em>(다섯 자리), 나무섬은 <em>13만 2000 m</em>(여섯 자리)예요. 나무섬이 더 멀어요.', next: '큰 수 읽는 법 찾기 ▶', label: '어느 섬이 더 먼지 예상',
    },
    plans: {
      art: () => blue(`${tx(400, 290, '47250000', 130)}`, '장부의 수'),
      head: '장부의 수 <em>47250000</em>을 <em>네 가지</em>로 읽어 봐요.', items: PLA, label: '여덟 자리 수 읽기',
      ask: { q: '✅ 잘 읽힌 두 방법은 <em>무엇</em>이 같을까?', choices: ['네 자리를 지나면 「만」이 붙어요', '0을 모두 지워요', '앞 숫자만 읽어요'], answer: '네 자리를 지나면 「만」이 붙어요', hint: '읽기표의 두 색과 끊은 자리를 견줘 봐요.', fb: '발견! 뒤에서 <em>네 자리</em>를 지나면 <em>만</em>이 붙어요.' },
    },
    explainArt: () => blue(`${tx(400, 90, '네 자리, 그리고 네 자리', 46)}${readTable('47250000')}`, '읽기표'),
    concept: i => {
      if (i === 0) return cream(`${Array.from({ length: 10 }, (_, k) => bill(190 + (k % 5) * 105, 70 + Math.floor(k / 5) * 72, 94, 56, '1000', 28)).join('')}<path d="M400 190v60m-22 -24l22 26l22 -26" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${bill(400, 322, 300, 112, '10000', 68, '#fde68a', '#b45309')}${tx(400, 452, '1000이 10개 = 만', 52, '#c2410c')}`, '천 원 열 장은 만 원');
      if (i === 1) return blue(`${tx(400, 60, '만을 여러 개 모으면', 42)}${[['만 10개', '100000', '십만'], ['만 100개', '1000000', '백만'], ['만 1000개', '10000000', '천만']].map(([a, n, w], k) => `${tx(160, 170 + k * 130, a, 46)}${tx(300, 170 + k * 130, '→', 46, '#f76b15')}${tx(485, 170 + k * 130, n, 52, '#c2410c')}${tx(690, 170 + k * 130, w, 46)}`).join('')}`, '십만 백만 천만');
      if (i === 2) return cream(`${tx(400, 110, '1000만이 10개', 56)}${tx(400, 200, '1억 = 100000000', 60, '#c2410c')}<path d="M100 250H700" stroke="#e7cfa4" stroke-width="6"/>${tx(400, 340, '1000억이 10개', 56)}${tx(400, 430, '1조 = 1000000000000', 56, '#c2410c')}`, '억과 조');
      if (i === 3) return blue(`${tx(400, 80, '네 자리마다 새 이름', 46)}${[[100, '23', '조', '#7e22ce'], [265, '4567', '억', '#15803d'], [465, '8900', '만', '#c2410c'], [665, '0000', '일', '#1d4f91']].map(([x, n, u, c]) => `${tx(x, 230, n, 74, c)}${tx(x, 330, u, 56, c)}`).join('')}<path d="M165 160V350M365 160V350M565 160V350" stroke="#f76b15" stroke-width="6" stroke-linecap="round"/>${tx(400, 440, '이십삼조 사천오백육십칠억 팔천구백만', 38)}`, '조 억 만 일');
      if (i === 4) return cream(`${tx(400, 80, '10만씩 뛰어 세기', 46)}${[45, 55, 65, 75].map((v, k) => `<rect x="${40 + k * 190}" y="230" width="150" height="110" rx="20" fill="#fff" stroke="#a9713c" stroke-width="6"/>${tx(115 + k * 190, 303, v + '만', 54, INK, 'middle', false)}`).join('')}${[0, 1, 2].map(k => `<path d="M${120 + k * 190} 215q90 -80 180 0m-24 -6l24 6l-2 -26" fill="none" stroke="#f76b15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${tx(210 + k * 190, 148, '+10만', 34, '#c2410c')}`).join('')}${tx(400, 430, '십만의 자리가 1씩 커져요', 46)}`, '뛰어 세기');
      return blue(`${tx(400, 76, '① 자리 수가 많으면 더 커요', 44)}${tx(400, 162, '96000 < 132000', 64, '#c2410c')}<path d="M100 215H700" stroke="#9cc8ea" stroke-width="6"/>${tx(400, 290, '② 같으면 높은 자리부터', 44)}${tx(400, 380, '12193400 > 12189700', 60, '#c2410c')}${tx(400, 455, '십만까지 같고, 만의 자리 9 > 8', 38)}`, '크기 견주기');
    },
    cards: [
      { t: '1000이 10개인 수는 <em>만(10000)</em>이에요.', say: '천이 열 개인 수는 만이에요.' },
      { t: '만이 10개, 100개, 1000개면 <em>십만, 백만, 천만</em>이에요.', say: '만이 열 개, 백 개, 천 개면 십만, 백만, 천만이에요.' },
      { t: '천만이 10개면 <em>1억</em>, 천억이 10개면 <em>1조</em>예요.', say: '천만이 열 개면 일억, 천억이 열 개면 일조예요.' },
      { t: '읽을 때는 뒤에서 <em>네 자리씩</em> 끊어 만, 억, 조를 붙여요.' },
      { t: '뛰어 셀 때는 <em>바뀌는 자리</em>를 보면 얼마씩인지 알아요.' },
      { t: '크기는 <em>자리 수</em>를 먼저, 같으면 <em>높은 자리부터</em> 견줘요.' },
    ],
    practice: [0, 1, 2, 3, 4, 5],
    now: { art: () => blue(`${tx(400, 90, '다람이 마을 장부', 46)}${readTable('47250000')}`, '장부의 수를 읽기표에 놓은 것'), q: '다람이에게 <em>큰 수 읽는 법</em>을 알려 줄래?', sub: '“몇 자리씩”이라는 말도 써 봐요.', picks: ['0을 하나씩 세면 돼', '네 자리씩 끊고 만·억·조를 붙이면 돼', '앞의 숫자만 읽으면 돼', '아직 잘 모르겠어요'] },
    wonder: ['조보다 더 큰 수도 있을까?', '우리나라 사람은 모두 몇 명일까?', '달까지는 몇 m일까?', '지금은 없어요'],
    names: { count: '네 자리 수 (앞에서 배운 것)', same: '읽는 방법 견주기' },
    tips: ['마트 영수증이나 집 안내문의 큰 수를 함께 읽어 보기', '“몇 자리 수야?”를 먼저 물어보기', '읽지 않은 자리에 0을 쓰는지 살펴보기 (예: 삼천이백오만)'],
    notes: ['마을 장부와 섬까지의 거리는 지어낸 예시이고, 그림 속 섬의 위치는 실제 거리대로가 아니에요.', '교육과정: 4학년 1학기 「큰 수」 ([4수01-01], [4수01-02]).'],
  });
}

})();
