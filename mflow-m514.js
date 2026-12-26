/* 5-1 4단원 「대응 관계」
   기준: 2022 개정 미래엔 수학 지도서 5-1 (차시: 두 양 사이의 관계 → 대응 관계를 □, △ 식으로 → 생활 속에서 찾아 식으로). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', WOOD = '#c58b4c';

/* 기둥 하나 (바닥 y) */
const post = (x, y, c = WOOD, s = 1) => `<path d="M${x - 10 * s} ${y} V${y - 78 * s} L${x} ${y - 94 * s} L${x + 10 * s} ${y - 78 * s} V${y}Z" fill="${c}" stroke="#5b3a16" stroke-width="4" stroke-linejoin="round"/>`;
const rails = (a, b, y, s = 1) => `<path d="M${a} ${y - 58 * s}H${b}M${a} ${y - 26 * s}H${b}" stroke="#a97742" stroke-width="${11 * s}"/>`;
/* n칸 울타리: 가운데 cx, 한 칸 w */
const fence = (n, cx, y, w, o = {}) => {
  const x0 = cx - n * w / 2, s = o.s || 1; let out = rails(x0, x0 + n * w, y, s);
  for (let i = 0; i <= n; i++) {
    const miss = o.miss && i === n;
    out += miss ? `<rect x="${x0 + i * w - 12}" y="${y - 96}" width="24" height="98" fill="#fee2e2" stroke="#dc2626" stroke-width="4" stroke-dasharray="9 7"/>` : post(x0 + i * w, y, o.last && i === n ? '#f97316' : o.last ? '#60a5fa' : WOOD, s);
    if (o.num) out += tx(x0 + i * w, y + 46, String(i + 1), 34, miss ? '#dc2626' : OR);
  }
  return out;
};
const grow = (title = '') => cream(`${title ? tx(400, 60, title, 46) : ''}${fence(1, 140, 250, 110)}${tx(140, 310, '1칸', 40)}${fence(2, 410, 250, 110)}${tx(410, 310, '2칸', 40)}${fence(3, 400, 440, 110)}${tx(400, 492, '3칸', 40)}`, '1칸, 2칸, 3칸 울타리');
const ten = (o, a, b) => cream(`${tx(400, 100, a, 52)}${fence(10, 400, 290, 68, { num: true, ...o })}${tx(400, 440, b, 46, OR)}`, a);
/* 두 줄 표 */
const table = (r1, r2, n1 = '칸 수', n2 = '기둥 수', y = 130) => {
  const w = 96, x0 = 250; let s = '';
  [[n1, r1, '#fde68a'], [n2, r2, '#bfdbfe']].forEach(([n, vals, c], k) => {
    const yy = y + k * 100;
    s += `<rect x="40" y="${yy}" width="210" height="100" fill="${c}" stroke="${INK}" stroke-width="4"/>${tx(145, yy + 66, n, 42, INK, 'middle', false)}`;
    s += vals.map((v, i) => `<rect x="${x0 + i * w}" y="${yy}" width="${w}" height="100" fill="#fff" stroke="${INK}" stroke-width="4"/>${tx(x0 + i * w + w / 2, yy + 68, String(v), 50, INK, 'middle', false)}`).join('');
  });
  return s;
};

const PLA = {
  count: { btn: '☝️ 기둥을 하나씩 세기', name: '하나씩 세기', ok: true, result: '11개', note: '칸이 많으면 오래 걸려요', art: () => ten({}, '하나씩 세면', '모두 11개') },
  dbl: { btn: '✖️ 칸 수에 2 곱하기', name: '2 곱하기', ok: false, result: '20개', note: '붙은 기둥을 두 번 셌어요', art: () => cream(`${tx(400, 100, '칸마다 2개라고 하면', 48)}${Array.from({ length: 5 }, (_, i) => fence(1, 90 + i * 155, 260, 90)).join('')}${Array.from({ length: 5 }, (_, i) => fence(1, 90 + i * 155, 410, 90)).join('')}${tx(400, 476, '떨어진 10칸에는 기둥 20개', 42, OR)}`, '떨어진 열 칸') },
  same: { btn: '🟰 칸 수와 똑같이', name: '칸 수만큼', ok: false, result: '10개', note: '끝 기둥이 빠져요', art: () => ten({ miss: true }, '10개만 세우면', '마지막 칸이 열려 있어요') },
  one: { btn: '➕ 칸 수에 1 더하기', name: '1 더하기', ok: true, result: '11개', note: '칸마다 1개, 끝에 1개', art: () => ten({ last: true }, '칸마다 하나, 끝에 하나', '10 + 1 = 11') },
};

const tb = (xs, ys) => `<table class="m5tb"><tr><th>□</th>${xs.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>△</th>${ys.map(v => `<td>${v}</td>`).join('')}</tr></table>`;
const wrap = s => `<span class="m5ex">${s}</span>`;
const ch = (prompt, say, answer, others, hints, visual = '<div class="mbig">🔗</div>') => ({ prompt, say, visual, kind: 'choice', choices: [answer, ...others], answer, hints, label: wrap });

room({
  css: '.m5tb{border-collapse:collapse;margin:0 auto;background:#fff}.m5tb th,.m5tb td{border:3px solid #7aa7cc;padding:4px 0;min-width:52px;font-size:clamp(22px,3vmin,30px);font-weight:400;text-align:center}.m5tb th{background:#fde68a}.mw-panel .choices.mch:has(.m5ex){grid-template-columns:minmax(0,1fr)}.mw-panel .choices.mch .choice:has(.m5ex){min-height:52px;font-size:clamp(20px,2.8vmin,30px)}',
  unit: {
    id: 'm514', g: 5, s: 1, name: '대응 관계', icon: '🔗',
    concept: '한 양이 변할 때 다른 양도 일정한 규칙으로 변하면 대응 관계예요. □, △ 같은 기호로 식을 만들어 나타내요.',
    explore() {
      let n = 0;
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg viewBox="0 0 440 112" style="width:100%;height:auto;display:block"></svg><button class="bigbtn alt" style="font-size:20px;min-height:48px">🪵 한 칸 더 세우기</button><div class="m5rows" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;font-size:clamp(18px,2.6vmin,26px)"></div></div>`);
      const sv = $('svg', el), b = $('button', el), rows = $('.m5rows', el);
      b.onclick = () => {
        if (n >= 4) return; n++; SFX.pop(); sv.innerHTML = fence(n, 220, 108, 100);
        rows.appendChild(h(`<div style="background:#fff;border-radius:10px;padding:2px">${n}칸 → 기둥 <b>${n + 1}</b>개</div>`));
        if (n === 4) { b.disabled = true; b.style.opacity = .5; }
      };
      return {
        prompt: '4칸까지 세워 보고,<br><b>7칸</b>이면 기둥이<br>몇 개일지 써 봐요.', say: '네 칸까지 세워 보고, 일곱 칸이면 기둥이 몇 개일지 써 봐요.', visual: el, kind: 'num', check: v => n === 4 && +v === 8,
        hints: ['버튼을 눌러 4칸까지 세워요.', '칸 수와 기둥 수를 위아래로 견줘 봐요.', '기둥은 칸보다 몇 개 많았나요?'],
        wrong: v => n < 4 ? '먼저 4칸까지 세워 봐요.' : +v === 14 ? '붙은 기둥은 한 번만 세요.' : null,
      };
    },
    explain: { q: '기둥은 왜 칸보다 <b>1개</b> 많을까?', c: [
      { t: '칸마다 하나씩이고 맨 끝에 하나가 더 있어서', ok: true, fb: '맞아요! 이어진 기둥은 함께 쓰고, 끝을 막는 기둥 하나가 더 있어요.' },
      { t: '칸마다 기둥이 2개씩 따로 있어서', ok: false, fb: '그러면 4칸에 8개여야 해요.' },
      { t: '우연히 그렇게 된 거라서', ok: false, fb: '1칸, 2칸, 3칸, 4칸 모두 1개씩 많았어요.' }] },
    gen(lv, i) {
      const t = i % 6, X = [1, 2, 3, 4];
      if (t === 0) {
        const m = rand(2, 6), k = rand(7, 12);
        return { prompt: `표를 보고<br><b>□가 ${k}</b>일 때 <b>△</b>는?`, say: `네모가 ${k}일 때 세모는 얼마일까요?`, visual: tb(X, X.map(v => v * m)), kind: 'num', answer: k * m, hints: ['위아래 두 수를 견줘 봐요.', '△는 □의 몇 배일까요?'], wrong: v => +v === k + m - 1 ? '더해지는지, 곱해지는지 모든 칸에서 확인해요.' : null };
      }
      if (t === 1) {
        const c = rand(2, 9), k = rand(11, 30);
        return { prompt: `표를 보고<br><b>□가 ${k}</b>일 때 <b>△</b>는?`, say: `네모가 ${k}일 때 세모는 얼마일까요?`, visual: tb(X, X.map(v => v + c)), kind: 'num', answer: k + c, hints: ['위아래 두 수를 견줘 봐요.', '△는 □보다 얼마나 클까요?'] };
      }
      if (t === 2) {
        const c = rand(2, 6), mul = rand(0, 1) === 1;
        const ys = X.map(v => mul ? v * c : v + c);
        return ch('표에 알맞은 식은?', '표에 알맞은 식을 골라요.', mul ? `△ = □ × ${c}` : `△ = □ + ${c}`, mul ? [`△ = □ + ${c}`, `□ = △ × ${c}`] : [`△ = □ × ${c}`, `□ = △ + ${c}`], ['첫 번째 칸만 보지 말고 모든 칸에 넣어 봐요.'], tb(X, ys));
      }
      if (t === 3) {
        const [who, what, c] = pick([['세발자전거', '바퀴', 3], ['도넛 상자', '도넛', 6], ['네잎 클로버', '잎', 4], ['손', '손가락', 5]]);
        const unit = who === '도넛 상자' ? `한 상자에 ${c}개씩 든 도넛,<br>상자 수 □와 도넛 수 △` : `${who} 수 □와<br>${what} 수 △`;
        return ch(`<b>${unit}</b><br>알맞은 식은?`, '알맞은 식을 골라요.', `△ = □ × ${c}`, [`□ = △ × ${c}`, `△ = □ + ${c}`], ['□가 1일 때 △는 얼마일까요?', '□가 2일 때도 맞는지 확인해요.']);
      }
      if (t === 4) {
        const c = rand(3, 8), k = rand(4, 12);
        return { prompt: `<b>△ = □ × ${c}</b><br>△가 <b>${k * c}</b>일 때<br><b>□</b>는?`, say: `세모가 ${k * c}일 때 네모는 얼마일까요?`, visual: '<div class="mbig">🔎</div>', kind: 'num', answer: k, hints: ['□에 몇을 넣으면 △가 될까요?', '거꾸로 나눗셈을 해요.'] };
      }
      const d = rand(2, 5), a = rand(6, 12), big = rand(0, 1) === 1;
      return { prompt: big ? `언니는 동생보다 <b>${d}살</b> 많아요.<br>동생이 <b>${a}살</b>이면<br>언니는 몇 살?` : `언니는 동생보다 <b>${d}살</b> 많아요.<br>언니가 <b>${a + d}살</b>이면<br>동생은 몇 살?`, visual: '<div class="mbig">👧</div>', kind: 'num', answer: big ? a + d : a, hints: ['(언니 나이) = (동생 나이) + 차이', '누구의 나이를 구하는지 먼저 봐요.'] };
    },
  },
  title: '칸이 늘면 기둥은 몇 개?',
  story: {
    art: () => grow(),
    text: '{name}, 다람이가 밭에 <em>10칸</em> 울타리를 치려고 해요.',
    sub: '기둥을 몇 개 준비해야 할까요?',
  },
  think: { art: () => grow(), q: '칸 수를 알면 기둥 수를 <em>세지 않고도</em> 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 세어야만 해요', '규칙을 찾으면 알 수 있어요', '알 수 없어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 280, '3, 6, 9, 12, ?', 96)}`, '삼씩 커지는 수'), q: '먼저 아는 것! <em>3, 6, 9, 12</em> 다음 수는?', choices: ['13', '15', '18'], answer: '15', hint: '몇씩 커지고 있나요?', fb: '맞아요! 3씩 커지니까 <em>15</em>예요.' },
  predict: {
    art: () => grow(),
    done: () => ten({}, '10칸 울타리', '기둥은 11개'),
    q: '<em>10칸</em> 울타리에는 기둥이 몇 개 필요할까?', picks: ['10개', '11개', '20개'], right: '11개',
    whys: ['칸마다 하나씩이라서', '끝에 하나가 더 있어서', '칸마다 두 개씩이라서'], go: '🪵 10칸 세워 보기',
    say: '10칸을 세워 보니 기둥은 <em>11개</em>예요.', next: '구하는 방법 견주기 ▶', label: '기둥 수 예상',
  },
  plans: {
    art: () => grow(),
    head: '<em>10칸</em>의 기둥 수를 <em>네 가지</em>로 구해 봐요.', items: PLA, label: '10칸 기둥 수 구하기',
    ask: { q: '✅ 맞게 나온 방법을 보면, 칸 수와 기둥 수는 <em>어떤 사이</em>일까?', choices: ['기둥은 칸보다 1개 많아요', '기둥은 칸의 2배예요', '기둥과 칸은 수가 같아요'], answer: '기둥은 칸보다 1개 많아요', hint: '10칸에 몇 개였나요?', fb: '발견! <em>(기둥 수) = (칸 수) + 1</em>. 칸 수를 □, 기둥 수를 △라 하면 <em>△ = □ + 1</em>이에요.' },
  },
  explainArt: () => cream(`${fence(4, 400, 210, 140, { last: true, num: true })}${table([1, 2, 3, 4], [2, 3, 4, 5], '칸 수', '기둥 수', 290)}`, '4칸 울타리와 표'),
  concept: i => {
    if (i === 0) return blue(`${tx(400, 76, '함께 변하는 두 양', 50)}${table([1, 2, 3, 4, 5], [2, 3, 4, 5, 6])}${tx(400, 430, '칸이 1 늘면 기둥도 1 늘어요', 44, OR)}`, '칸 수와 기둥 수 표');
    if (i === 1) return cream(`${table([1, 2, 3, 4, 5], [2, 3, 4, 5, 6], '칸 수', '기둥 수', 90)}${[0, 1, 2, 3, 4].map(k => `<path d="M${298 + k * 96} 305v40m-12 -14l12 14l12 -14" fill="none" stroke="#f76b15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${tx(298 + k * 96, 396, '+1', 38, OR)}`).join('')}${tx(400, 470, '위아래를 견줘요', 46)}`, '위아래 두 수 견주기');
    if (i === 2) return blue(`${tx(400, 100, '□ : 칸 수,  △ : 기둥 수', 46)}<rect x="170" y="180" width="460" height="130" rx="30" fill="#fff" stroke="${INK}" stroke-width="6"/>${tx(400, 272, '△ = □ + 1', 80)}${tx(400, 420, '□가 10이면 △는 11', 50, OR)}`, '대응 관계를 식으로');
    if (i === 3) return cream(`${tx(400, 80, '자동차와 바퀴', 50)}${table([1, 2, 3, 4, 5], [4, 8, 12, 16, 20], '자동차', '바퀴')}${tx(400, 430, '△ = □ × 4', 72, OR)}`, '자동차 수와 바퀴 수');
    if (i === 4) return blue(`${tx(400, 100, '같은 관계, 두 가지 식', 50)}${tx(400, 230, '△ = □ × 4', 76, BL)}${tx(400, 340, '□ = △ ÷ 4', 76, OR)}${tx(400, 450, '바퀴 수로 자동차 수도 알아요', 42)}`, '두 가지 식');
    if (i === 5) return cream(`${tx(400, 80, '생활 속 대응 관계', 50)}${table([7, 8, 9, 10], [10, 11, 12, 13], '동생', '언니')}${tx(400, 430, '(언니 나이) = (동생 나이) + 3', 44, GR)}`, '동생과 언니의 나이');
    return blue(`${tx(400, 100, '100칸이라면?', 56)}${tx(400, 230, '△ = 100 + 1', 72, BL)}${tx(400, 340, '기둥 101개', 72, OR)}${tx(400, 450, '세지 않아도 알 수 있어요', 44)}`, '식으로 큰 수 구하기');
  },
  cards: [
    { t: '한 양이 변할 때 다른 양도 <em>일정한 규칙</em>으로 변하면 <em>대응 관계</em>예요.' },
    { t: '표에서 <em>위아래 두 수</em>를 견주면 규칙이 보여요.' },
    { t: '<em>□, △</em> 같은 기호로 대응 관계를 식으로 나타낼 수 있어요.', say: '네모, 세모 같은 기호로 대응 관계를 식으로 나타낼 수 있어요.' },
    { t: '기호가 <em>무엇을 뜻하는지</em> 먼저 정하고 써요. (□는 자동차 수, △는 바퀴 수)', say: '기호가 무엇을 뜻하는지 먼저 정하고 써요.' },
    { t: '같은 관계도 <em>두 가지 식</em>으로 쓸 수 있어요.' },
    { t: '나이, 바퀴, 울타리처럼 <em>생활 속</em>에도 대응 관계가 많아요.' },
    { t: '식이 있으면 <em>큰 수</em>도 세지 않고 구할 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => cream(`${fence(3, 400, 210, 160)}${table([1, 2, 3, 4], [2, 3, 4, 5], '칸 수', '기둥 수', 270)}`, '울타리와 표'), q: '다람이에게 <em>기둥 수</em>를 세지 않고 구하는 방법을 알려 줄래?', sub: '“칸 수”라는 말도 써 봐요.', picks: ['칸 수에 1을 더하면 돼', '칸 수에 2를 곱하면 돼', '칸 수와 똑같아', '아직 잘 모르겠어요'] },
  wonder: ['울타리를 둥글게 이으면 기둥은 몇 개일까?', '식탁을 이어 붙이면 의자 수는 어떻게 될까?', '나이 차이는 왜 늘 같을까?', '지금은 없어요'],
  names: { count: '3씩 커지는 수 (앞에서 배운 것)', same: '맞게 나온 방법의 관계' },
  tips: ['집 안에서 함께 늘어나는 두 가지 찾아보기 (의자와 다리, 양말 켤레와 짝)', '표를 먼저 만들고 식은 나중에 쓰게 하기', '“□는 무엇이야?”를 꼭 물어보기'],
  notes: ['울타리 이야기는 지어낸 예시예요.', '교육과정: 5학년 1학기 「대응 관계」 ([6수02-01]).'],
});

})();
