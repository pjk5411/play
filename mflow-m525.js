/* 5-2 5단원 「직육면체」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: 직육면체 → 정육면체 → 겨냥도 → 직육면체의 성질 → 전개도 → 전개도 그리기). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', TOP = '#fde68a', FR = '#fdba74', SIDE = '#fb923c';

const L = (a, b, c = INK, w = 7, dash = '') => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const P = (pts, fill) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="none"/>`;
/* 상자: 앞면 왼쪽 위 (x,y), 가로 w, 높이 h, 뒤로 (d,-d*.6). hidden: 'dash' | 'solid' | 'none' */
const box = (x, y, w, h_, d, hidden = 'dash', fill = true) => {
  const e = d, f = Math.round(d * .6);
  const A = [x, y], B = [x + w, y], C = [x + w, y + h_], D = [x, y + h_], A2 = [x + e, y - f], B2 = [x + w + e, y - f], C2 = [x + w + e, y + h_ - f], D2 = [x + e, y + h_ - f];
  let s = fill ? P([A, B, C, D], FR) + P([A, A2, B2, B], TOP) + P([B, B2, C2, C], SIDE) : '';
  if (hidden !== 'none') s += [[D2, D], [D2, C2], [D2, A2]].map(([p, q]) => L(p, q, INK, hidden === 'dash' ? 5 : 7, hidden === 'dash' ? '12 12' : '')).join('');
  return s + [[A, B], [B, C], [C, D], [D, A], [A, A2], [B, B2], [C, C2], [A2, B2], [B2, C2]].map(([p, q]) => L(p, q)).join('');
};
/* 전개도: 십자 모양 여섯 면. 마주 보는 짝: 0-5, 1-3, 2-4 */
const CELLS = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
const OPP = [5, 3, 4, 1, 2, 0];
const net = (x, y, s, labels, fills = []) => CELLS.map(([c, r], i) => `<rect x="${x + c * s}" y="${y + r * s}" width="${s}" height="${s}" fill="${fills[i] || '#fff7e6'}" stroke="#8a5a2b" stroke-width="5" stroke-linejoin="round"/>${labels ? tx(x + c * s + s / 2, y + r * s + s / 2 + s * .14, labels[i], Math.round(s * .42)) : ''}`).join('');

const gift = () => cream(`${box(230, 170, 240, 200, 130, 'none')}${tx(400, 450, '선물 상자 그림', 44)}`, '선물 상자를 앞에서 비스듬히 본 그림');
const proper = note => cream(`${box(230, 170, 240, 200, 130)}${tx(400, 450, note || '안 보이는 모서리는 점선', 42, GR)}`, '보이지 않는 모서리를 점선으로 그린 상자');
const PLA = {
  seen: { btn: '👀 보이는 선만 그리기', name: '보이는 선만', ok: false, result: '9개만', note: '뒤쪽을 알 수 없어요', art: () => cream(`${box(230, 170, 240, 200, 130, 'none')}${tx(400, 450, '모서리 9개만 보여요', 42, RED)}`, '보이는 모서리만 그린 상자') },
  all: { btn: '✏️ 모두 진한 선으로', name: '모두 실선', ok: false, result: '헷갈려요', note: '앞뒤를 구별 못 해요', art: () => cream(`${box(230, 170, 240, 200, 130, 'solid', false)}${tx(400, 450, '어느 쪽이 앞일까요?', 42, RED)}`, '모든 모서리를 실선으로 그린 상자') },
  dash: { btn: '┈ 안 보이는 선은 점선', name: '점선 그리기', ok: true, result: '12개 모두', note: '실선 9개, 점선 3개', art: () => proper('실선 9개 + 점선 3개') },
  net: { btn: '📄 잘라 펼치기', name: '펼치기', ok: true, result: '6면 모두', note: '면 6개가 한눈에', art: () => cream(`${net(200, 80, 100, null)}${tx(400, 460, '여섯 면이 한눈에', 42, GR)}`, '상자를 펼친 전개도') },
};

const nq = (prompt, say, visual, answer, hints, wrong) => ({ prompt, say, visual, kind: 'num', answer, hints, wrong });
const big = e => `<div class="mbig">${e}</div>`;
const PV = g => `<svg viewBox="0 0 440 280" style="width:100%;max-width:clamp(250px,32vw,380px);display:block;margin:auto">${g}</svg>`;
const dimBox = (a, b, c) => PV(`${box(70, 90, 210, 140, 100)}${tx(175, 270, `${a} cm`, 30)}${tx(36, 170, `${b} cm`, 30)}${tx(372, 224, `${c} cm`, 30)}`);
const PART = [['면', 6], ['모서리', 12], ['꼭짓점', 8]];
const SEEN = [['보이는 면', 3], ['보이는 모서리', 9], ['보이는 꼭짓점', 7], ['보이지 않는 면', 3], ['보이지 않는 모서리', 3], ['보이지 않는 꼭짓점', 1]];
const TRUE = ['정육면체도 직육면체예요', '마주 보는 면은 평행해요', '정육면체의 면은 정사각형', '만나는 면은 수직이에요'];
const FALSE = ['직육면체는 다 정육면체', '직육면체의 면은 8개', '마주 보는 면은 수직', '안 보이는 선은 실선', '직육면체는 다 정사각형', '꼭짓점은 6개예요'];
const COL = ['#fff7e6', '#fdba74', '#93c5fd', '#86efac'];

room({
  css: '.m5net rect{cursor:pointer}',
  unit: {
    id: 'm525', g: 5, s: 2, name: '직육면체', icon: '📦',
    concept: '직육면체는 직사각형 6개로 둘러싸인 모양이에요. 마주 보는 면은 평행하고, 만나는 면은 수직이에요.',
    explore() {
      const col = [0, 0, 0, 0, 0, 0];
      const el = h(`<div style="width:100%;max-width:440px;margin:auto;text-align:center"><svg class="m5net" viewBox="0 0 440 330" style="width:100%;max-width:300px;height:auto;display:block;margin:auto">${net(20, 15, 100, ['가', '나', '다', '라', '마', '바'])}</svg><div style="font-size:clamp(17px,2.4vmin,22px)">누를 때마다 색이 바뀌어요</div></div>`);
      const rects = $$('rect', el);
      const tap = i => { col[i] = (col[i] + 1) % 4; rects[i].setAttribute('fill', COL[col[i]]); SFX.tap(); };
      rects.forEach((r, i) => r.addEventListener('click', () => tap(i)));
      $$('text', el).forEach((t, i) => { t.style.pointerEvents = 'none'; });
      const good = () => col.every((c, i) => c && col[OPP[i]] === c) && new Set(col).size === 3;
      return {
        prompt: '접었을 때 <b>마주 보는 면</b>끼리<br>같은 색을 칠해요.<br>(색 3가지)', say: '접었을 때 마주 보는 면끼리 같은 색을 칠해요. 세 가지 색을 써요.', visual: el, kind: 'check', checkLabel: '다 칠했어요 ✔', check: good,
        hints: ['붙어 있는 두 면은 접으면 만나요. 마주 볼 수 없어요.', '한 줄로 이어진 네 면에서는 한 칸 건너가 짝이에요.', '남는 위아래 두 면이 또 한 짝이에요.'],
        wrong: () => col.some(c => !c) ? '여섯 면을 모두 칠해요.' : '붙어 있는 면끼리는 마주 볼 수 없어요. 다시 봐요.',
      };
    },
    explain: { q: '전개도에서 <b>붙어 있는 두 면</b>은<br>왜 마주 볼 수 없을까?', c: [
      { t: '접으면 한 모서리에서 만나니까', ok: true, fb: '맞아요! 만나는 두 면은 서로 수직이에요.' },
      { t: '두 면의 크기가 달라서', ok: false, fb: '정육면체처럼 크기가 같아도 만나요.' },
      { t: '색을 다르게 칠해야 해서', ok: false, fb: '색은 우리가 정한 표시일 뿐이에요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const nm = pick(['직육면체', '정육면체']);
        if (rand(0, 1)) { const [p, n] = pick(PART); return nq(`<b>${nm}</b>의<br><b>${p}</b>${josa(p, '은', '는')} 모두 몇 개?`, `${nm}의 ${p}${josa(p, '은', '는')} 모두 몇 개일까요?`, big('📦'), n, ['겨냥도를 떠올려 차례로 세어요.', '안 보이는 것도 세어요.']); }
        const [p, n] = pick(SEEN); return nq(`${nm}의 겨냥도에서<br><b>${p}</b>${josa(p, '은', '는')} 몇 개?`, `${nm}의 겨냥도에서 ${p}${josa(p, '은', '는')} 몇 개일까요?`, PV(box(70, 90, 210, nm === '정육면체' ? 160 : 130, nm === '정육면체' ? 110 : 90)), n, ['점선은 보이지 않는 부분이에요.']);
      }
      if (t === 1) {
        if (rand(0, 1)) { const a = rand(3, 12); return nq(`한 모서리가 <b>${a} cm</b>인<br><b>정육면체</b>의 모든 모서리<br>길이의 합은 몇 cm?`, `한 모서리가 ${a} 센티미터인 정육면체의 모서리 길이의 합은?`, big('🎲'), a * 12, ['모서리는 12개예요.', '12개의 길이가 모두 같아요.'], v => +v === a * 6 ? '6은 면의 수예요. 모서리를 세어요.' : null); }
        const a = rand(6, 12), b = rand(3, 8), c = rand(2, 7);
        return nq('직육면체의<br>모든 모서리 <b>길이의 합</b>은<br>몇 cm?', '직육면체의 모든 모서리 길이의 합은 몇 센티미터일까요?', dimBox(a, b, c), (a + b + c) * 4, ['길이가 같은 모서리가 4개씩이에요.', '세 길이를 더해 4배 해요.'], v => +v === a + b + c ? '같은 길이가 4개씩 있어요.' : null);
      }
      if (t === 2) {
        const w = rand(0, 2);
        const [q, a, hint] = [['한 면과 <b>평행한</b> 면은<br>몇 개?', 1, '마주 보는 면이에요.'], ['한 면과 <b>수직인</b> 면은<br>몇 개?', 4, '그 면과 만나는 면을 세어요.'], ['서로 <b>평행한</b> 면은<br>모두 몇 쌍?', 3, '마주 보는 면끼리 한 쌍이에요.']][w];
        return nq(`직육면체에서<br>${q}`, `직육면체에서 ${q.replace(/<[^>]+>/g, ' ')}`, PV(box(70, 90, 210, 140, 100)), a, [hint]);
      }
      if (t === 3) {
        const a = rand(6, 12), b = rand(3, 8), c = rand(2, 7);
        return nq('겨냥도에서<br><b>보이지 않는</b> 모서리<br>길이의 합은 몇 cm?', '겨냥도에서 보이지 않는 모서리 길이의 합은 몇 센티미터일까요?', dimBox(a, b, c), a + b + c, ['점선 3개의 길이를 더해요.', '세 점선은 길이가 서로 다른 방향이에요.'], v => +v === (a + b + c) * 3 ? '그건 보이는 모서리예요.' : null);
      }
      if (t === 4) {
        const lb = shuffle(['가', '나', '다', '라', '마', '바']), k = rand(0, 5), ans = lb[OPP[k]];
        const near = lb.filter((v, j) => j !== k && j !== OPP[k]);
        return { prompt: `전개도를 접었을 때<br>면 <b>${lb[k]}</b>와 <b>평행한</b> 면은?`, say: `전개도를 접었을 때 면 ${lb[k]}와 평행한 면은 무엇일까요?`, visual: PV(net(60, 8, 80, lb, CELLS.map((c, j) => j === k ? '#fdba74' : ''))), kind: 'choice', choices: shuffle([ans, ...shuffle(near).slice(0, 3)]).map(v => `면 ${v}`), answer: `면 ${ans}`, hints: ['붙어 있는 면은 마주 볼 수 없어요.', '한 줄에서는 한 칸 건너예요.'] };
      }
      const ok = pick(TRUE);
      return { prompt: '<b>맞는 말</b>은?', say: '맞는 말을 골라요.', visual: big('🔎'), kind: 'choice', choices: shuffle([ok, ...shuffle(FALSE).slice(0, 2)]), answer: ok, hints: ['면의 모양과 만나는 방법을 생각해요.'] };
    },
  },
  title: '보이지 않는 뒤쪽은 어떻게 그릴까?',
  story: { art: gift, text: '{name}, 다람이가 선물 상자를 그렸어요. 너구리가 “<em>뒤쪽</em>은 어떻게 생겼어?” 하고 물어요.', sub: '그림만 보고 상자를 알 수 있을까요?' },
  think: { art: gift, q: '보이지 않는 <em>뒤쪽 선</em>은 어떻게 그리면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['그리지 않아요', '다른 선으로 그려요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '직사각형', 46)}<rect x="200" y="150" width="400" height="230" fill="#fff" stroke="${INK}" stroke-width="9"/>`, '직사각형'), q: '먼저 아는 것! 직사각형의 <em>변</em>은 몇 개?', choices: ['3개', '4개', '6개'], answer: '4개', hint: '둘레의 곧은 선을 세어요.', fb: '맞아요! 직사각형의 변은 <em>4개</em>예요.' },
  predict: {
    art: gift, done: () => proper('9개 + 안 보이는 3개'),
    q: '이 상자의 <em>모서리</em>(면과 면이 만나는 선)는 <em>모두</em> 몇 개?', picks: ['8개', '9개', '12개'], right: '12개',
    whys: ['보이는 선을 세었어요', '뒤에도 선이 있을 것 같아서', '상자를 만져 본 적이 있어서'], go: '👻 뒤쪽 들여다보기',
    say: '보이는 9개에 <em>안 보이는 3개</em>를 더해 모두 <em>12개</em>예요.', next: '그리는 방법 견주기 ▶', label: '모서리 수 예상',
  },
  plans: {
    art: gift,
    head: '뒤쪽까지 알 수 있게 <em>네 가지</em>로 나타내 봐요.', items: PLA, label: '상자 나타내기',
    ask: { q: '✅ 잘 나타낸 두 방법의 <em>같은 점</em>은?', choices: ['여섯 면과 모서리를 모두 알 수 있어요', '보이는 것만 그렸어요', '색을 칠하지 않았어요'], answer: '여섯 면과 모서리를 모두 알 수 있어요', hint: '뒤쪽 면까지 알 수 있는지 봐요.', fb: '발견! 점선을 쓴 그림이 <em>겨냥도</em>, 잘라 펼친 그림이 <em>전개도</em>예요.' },
  },
  explainArt: () => cream(`${net(200, 50, 100, ['가', '나', '다', '라', '마', '바'])}${tx(400, 440, '붙어 있는 면을 접으면?', 42, OR)}`, '가부터 바까지 쓴 전개도'),
  concept: i => {
    const head = t => tx(400, 62, t, 44);
    if (i === 0) return cream(`${head('직육면체: 직사각형 6개')}${box(230, 180, 260, 170, 120)}${tx(400, 420, '면 6 · 모서리 12 · 꼭짓점 8', 40, GR)}`, '직육면체');
    if (i === 1) return blue(`${head('정육면체: 정사각형 6개')}${box(270, 190, 200, 200, 100)}${tx(400, 460, '모서리 길이가 모두 같아요', 40, GR)}`, '정육면체');
    if (i === 2) return proper('겨냥도: 실선과 점선');
    if (i === 3) return cream(`${head('겨냥도에서 세어 보기')}${box(100, 190, 220, 170, 100)}${tx(590, 160, '보이는 면 3', 38, BL)}${tx(590, 220, '모서리 9', 38, BL)}${tx(590, 280, '꼭짓점 7', 38, BL)}${tx(590, 370, '안 보이는 면 3', 38, OR)}${tx(590, 430, '모서리 3 · 꼭짓점 1', 36, OR)}`, '겨냥도에서 보이는 것과 보이지 않는 것의 수');
    if (i === 4) return blue(`${head('마주 보는 면은 평행')}${net(200, 90, 100, null, ['#fdba74', '#93c5fd', '#86efac', '#93c5fd', '#86efac', '#fdba74'])}${tx(400, 450, '같은 색이 마주 봐요: 3쌍', 40, GR)}`, '마주 보는 면 세 쌍');
    if (i === 5) return cream(`${head('만나는 면은 수직')}${net(200, 90, 100, null, ['#93c5fd', '#93c5fd', '#fdba74', '#93c5fd', '', '#93c5fd'])}${tx(530, 140, '주황 면과 수직: 4개', 32, OR, 'start')}${tx(400, 450, '한 면과 수직인 면은 4개', 40, GR)}`, '한 면과 수직인 네 면');
    return blue(`${head('전개도: 잘라 펼친 그림')}${net(200, 90, 100, null)}${tx(400, 450, '접으면 다시 상자가 돼요', 40, GR)}`, '정육면체의 전개도');
  },
  cards: [
    { t: '<em>직사각형 6개</em>로 둘러싸인 도형이 <em>직육면체</em>예요. 면, 모서리, 꼭짓점이 있어요.' },
    { t: '<em>정사각형 6개</em>로 둘러싸인 도형이 <em>정육면체</em>예요. 정육면체는 직육면체라고 할 수 있어요.' },
    { t: '<em>겨냥도</em>는 보이는 모서리를 <em>실선</em>, 안 보이는 모서리를 <em>점선</em>으로 그려요.' },
    { t: '겨냥도에서 보이는 면은 <em>3개</em>, 모서리 <em>9개</em>, 꼭짓점 <em>7개</em>예요.' },
    { t: '마주 보는 두 면은 서로 <em>평행</em>해요. 모두 <em>3쌍</em>이에요.' },
    { t: '서로 만나는 두 면은 <em>수직</em>이에요. 한 면과 수직인 면은 <em>4개</em>예요.' },
    { t: '모서리를 잘라 펼친 그림이 <em>전개도</em>예요. 접는 선은 점선, 자르는 선은 실선으로 그려요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => proper(), q: '다람이에게 <em>겨냥도</em> 그리는 법을 알려 줄래?', sub: '“점선”이라는 말도 써 봐요.', picks: ['안 보이는 모서리는 점선으로 그려', '모든 모서리를 실선으로 그려', '아직 잘 모르겠어요'] },
  wonder: ['정육면체의 전개도는 몇 가지나 될까?', '둥근 상자는 어떻게 펼칠까?', '우리 집에서 직육면체가 아닌 상자는?', '지금은 없어요'],
  names: { count: '직사각형의 변 (앞에서 배운 것)', same: '잘 나타낸 두 방법의 같은 점' },
  tips: ['과자 상자를 잘라 펼쳐 전개도 보기', '상자를 보며 안 보이는 모서리 가리켜 보기', '주사위에서 마주 보는 면 찾기'],
  notes: ['선물 상자 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「직육면체」 ([6수03-03], [6수03-04]).'],
});

})();
