/* 수학 탑 2학년 · 「왜?」 방 (공통 흐름은 mflow.js, 그림 도구는 mflow-g1.js) */
(function () {
'use strict';
if (!window.MFLOW || !window.MFART) return;
const { tx, svg, acorn, squirrel } = window.MFART;
const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;

/* 10개 봉지: 왼쪽 위 x,y · 폭 58 · 높이 134 (도토리 2줄 × 5) */
const bag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M7 16 C-4 40-2 118 10 128 C20 136 38 136 48 128 C60 118 62 40 51 16Z" fill="#fff" stroke="#8a6a3f" stroke-width="3.5" stroke-linejoin="round"/>${Array.from({ length: 10 }, (_, i) => acorn(18 + (i % 2) * 22, 34 + Math.floor(i / 2) * 22, .27)).join('')}<path d="M7 16 C18 4 40 4 51 16" fill="#f3dfb8" stroke="#8a6a3f" stroke-width="3.5"/><path d="M12 14 C24 22 34 22 46 14" fill="none" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/></g>`;

/* 100개 상자: 왼쪽 위 x,y · 160×160 (도토리 10 × 10) */
const crate = (x, y, n = 100) => `<g transform="translate(${x} ${y})"><rect width="160" height="160" rx="12" fill="#fdf0d5" stroke="#8a5a2b" stroke-width="7"/>${Array.from({ length: n }, (_, i) => { const cx = 17 + (i % 10) * 14, cy = 18 + Math.floor(i / 10) * 14; return `<path d="M${cx - 5} ${cy - 1} C${cx - 5} ${cy + 5} ${cx - 2} ${cy + 7} ${cx} ${cy + 7} C${cx + 2} ${cy + 7} ${cx + 5} ${cy + 5} ${cx + 5} ${cy - 1}Z" fill="#d9913d"/><path d="M${cx - 6} ${cy} C${cx - 6} ${cy - 8} ${cx + 6} ${cy - 8} ${cx + 6} ${cy}Z" fill="#7a4a16"/>`; }).join('')}</g>`;

/* =========================================================
   2-1-1 세 자리 수: 왜 100개씩 담을까?
   ========================================================= */
{
  const single = (x, y, n) => Array.from({ length: n }, (_, i) => acorn(x + (i % 3) * 38, y + Math.floor(i / 3) * 46, .42)).join('');
  const bags = (n, x, y, cols = 5, dx = 66, dy = 146) => Array.from({ length: n }, (_, i) => bag(x + (i % cols) * dx, y + Math.floor(i / cols) * dy)).join('');
  /* 상자 3, 봉지 2, 낱개 5 */
  const goods = () => `${[0, 1, 2].map(i => crate(30 + i * 172, 190)).join('')}${bags(2, 560, 205, 2, 64)}${single(700, 250, 5)}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${squirrel(150, 440, .9, false, false)}${bags(13, 290, 196, 7, 70, 142)}${tx(490, 110, '봉지가 너무 많아!', 46, '#c22a30')}`, '10개 봉지가 잔뜩 쌓인 창고');
  const pileArt = () => svg(`${bg('#fff8e8')}${bags(13, 140, 105, 7, 78, 152)}`, '10개 봉지 여러 개');
  const knowArt = () => svg(`${bg('#eaf6ff')}${bags(3, 200, 170, 3, 80)}${single(500, 220, 4)}${tx(400, 100, '봉지 하나에 10개', 46)}`, '10개 봉지 세 개와 도토리 네 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${bags(10, 55, 120, 5)}<rect x="520" y="170" width="220" height="220" rx="16" fill="#fff" stroke="#8a5a2b" stroke-width="8" stroke-dasharray="18 12"/>${tx(630, 308, '?', 90, '#51708f')}${tx(400, 80, '10개 봉지 10개', 46)}`, '10개 봉지 열 개와 빈 큰 상자');
  const doneArt = () => svg(`${bg('#eaf6ff')}<g transform="translate(290 120) scale(1.4)">${crate(0, 0)}</g>${tx(400, 82, '10개씩 10봉지를 한 상자에', 40)}${tx(400, 430, '100 (백)', 76, '#c2410c')}`, '도토리 백 개가 든 상자');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    one: { btn: '☝️ 하나씩 세기', name: '하나씩 세기', ok: true, result: '알 수 있어요', note: '하지만 삼백 번도 넘게 세어야 해요', art: () => sheet(`${goods()}${tx(400, 110, '하나, 둘, 셋, …', 50, '#1d5b8f')}${tx(400, 440, '언제 다 세지?', 44)}`, '하나씩 세어요') },
    add: { btn: '➕ 개수끼리 더하기', name: '3 + 2 + 5 더하기', ok: false, result: '안 맞아요', note: '상자, 봉지, 낱개는 담긴 수가 달라요', art: () => sheet(`${goods()}${tx(400, 110, '3 + 2 + 5 = 10?', 50, '#c22a30')}${tx(400, 440, '상자 하나만 해도 100개인데?', 44)}`, '개수끼리 더한 그림') },
    jump: { btn: '🦘 뛰어 세기', name: '100, 10, 1씩 뛰어 세기', ok: true, result: '알 수 있어요', note: '100, 200, 300, 310, 320, 321 …', art: () => sheet(`${goods()}${tx(400, 110, '100, 200, 300, 310, 320…', 46, '#1d5b8f')}${tx(400, 440, '하나씩 뛰어 세요', 44)}`, '뛰어 세기') },
    place: { btn: '🔢 자리에 쓰기', name: '백, 십, 일의 자리에 쓰기', ok: true, result: '금방 알 수 있어요', note: '상자 3, 봉지 2, 낱개 5 → 325', art: () => sheet(`${goods()}${[['백', 3, 275], ['십', 2, 400], ['일', 5, 525]].map(([n, v, x]) => `<rect x="${x - 56}" y="26" width="112" height="134" rx="14" fill="#fff" stroke="#1d5b8f" stroke-width="5"/>${tx(x, 68, n, 36, '#51708f')}${tx(x, 142, v, 72, '#1d3b57')}`).join('')}${tx(400, 450, '325 (삼백이십오)', 56, '#c2410c')}`, '백의 자리 삼, 십의 자리 이, 일의 자리 오') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '10이 10개면 100', 48) + bags(10, 40, 130, 5) + `<path d="M386 270 h56 m-20-18 l22 18 l-22 18" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + `<g transform="translate(486 135) scale(1.6)">${crate(0, 0)}</g>` + tx(614, 462, '100', 58, '#c2410c');
    else if (i === 1) s += tx(400, 70, '자리마다 뜻이 달라요', 48) + [['3', '백의 자리', '300', 160], ['2', '십의 자리', '20', 400], ['5', '일의 자리', '5', 640]].map(([d, n, v, x]) => `${tx(x, 210, d, 120, '#1d3b57')}${tx(x, 290, n, 36, '#51708f')}${tx(x, 370, v, 64, '#c2410c')}`).join('') + tx(400, 456, '300 + 20 + 5 = 325', 50, '#1d5b8f');
    else if (i === 2) s += tx(400, 70, '0은 빈자리를 지켜요', 48) + [['305', 250], ['35', 570]].map(([n, x]) => tx(x, 220, n, 130, '#1d3b57')).join('') + tx(250, 320, '상자 3, 봉지 0, 낱개 5', 36, '#51708f') + tx(590, 320, '봉지 3, 낱개 5', 36, '#51708f') + tx(400, 440, '0이 없으면 다른 수가 돼요', 46, '#c2410c');
    else s += tx(400, 70, '큰 자리부터 견주어요', 48) + tx(250, 230, '342', 120, '#1d3b57') + tx(400, 220, '>', 100, '#c2410c') + tx(560, 230, '289', 120, '#1d3b57') + tx(400, 360, '백의 자리: 3과 2', 48, '#1d5b8f') + tx(400, 440, '뒤의 숫자가 커도 상관없어요', 40, '#51708f');
    return svg(s, '세 자리 수를 보여 주는 그림');
  }

  /* 구슬 모형이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .m211-v>div{gap:8px 10px!important;max-width:100%!important}.mw-art .m211-v svg{max-width:13cqw;height:auto}.mw-art .m211-v{width:100%}.mw-art .m211-v+.bigbtn{margin:10px 0 4px}` }));

  MFLOW.add({
    id: 'm211', icon: '💯', title: '왜 100개씩 담을까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 도토리를 <em>10개씩</em> 봉지에 담았어요. 그런데 봉지가 너무 많아졌어요!',
      sub: '몇 개인지 한눈에 알 수가 없어요.',
    },
    think: { art: pileArt, q: '봉지가 <em>아주 많을 때</em>는 어떻게 하면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 세요', '봉지를 하나씩 세요', '봉지를 또 큰 상자에 모아요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>10개</em> 봉지 3개와 낱개 4개는 몇 개일까?', ['7개', '34개', '43개'], '34개', ['10, 20, 30 하고 봉지를 먼저 세어요.'], '맞아요! <em>10이 3개</em>와 1이 4개라서 34예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>100</em>개! 10이 10개 모이면 <em>백</em>이에요.', P.pick === '100개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('더 큰 수 알아보기 ▶'); return; }
      env.art_(predArt());
      env.say('<em>10개 봉지 10개</em>를 큰 상자에 담으면 모두 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['20개', '100개', '1000개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['10, 20, 30 … 하고 세어 봤어요', '10과 10이 있어서', '아주 많아 보여서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('📦 큰 상자에 담아 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('더 큰 수 알아보기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${goods()}${tx(400, 110, '모두 몇 개?', 56)}`, '상자 세 개, 봉지 두 개, 낱개 다섯 개'));
      const head = env.say('<em>100개 상자</em> 3개, <em>10개 봉지</em> 2개, 낱개 5개! <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>백, 십, 일</em>의 자리에 나누어 쓰면 편할까?', ['자리만 보면 몇 개씩인지 알아서', '숫자가 예뻐서', '글자를 적게 써서'], '자리만 보면 몇 개씩인지 알아서',
          ['325의 3은 무엇이 3개였나요?'],
          '발견했어요! 숫자는 <em>놓인 자리</em>에 따라 뜻이 달라요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '봉지 10개를 떠올려 봐요', 46)}${bags(10, 236, 150, 5, 70, 152)}`, '10개 봉지 열 개'),
    concept,
    cards: [
      { t: '10이 10개 모이면 <em>100</em>, 백이라고 읽어요.', say: '십이 열 개 모이면 백이라고 읽어요.' },
      { t: '325는 <em>300 + 20 + 5</em>예요. 자리마다 뜻이 달라요.', say: '삼백이십오는 삼백 더하기 이십 더하기 오예요.' },
      { t: '305의 <em>0</em>은 빈자리를 지켜 줘요.', say: '삼백오의 영은 빈자리를 지켜 줘요.' },
      { t: '수를 견줄 때는 <em>백의 자리</em>부터 봐요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 2), u => u.gen(2, 3), u => u.gen(2, 4)],
    now: { art: pileArt, q: '이제 다람이에게 <em>많은 도토리를 세기 쉽게</em> 하는 방법을 알려 줄까?', sub: '그 방법이 편한 까닭도 말해 봐요.', picks: ['하나씩 다 세면 돼', '10개씩 10묶음을 100으로 모으면 돼', '눈으로 어림하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['100이 10개면 뭐라고 부를까?', '더 큰 수는 어떻게 쓸까?', '우리 집에서 100개인 것은 뭘까?', '지금은 없어요'],
    names: { count: '10개씩 세기', same: '자리에 나누어 쓰는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>10개 봉지 10개는 몇 개인지 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>상자 3, 봉지 2, 낱개 5를 알아본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 동전 100원·10원·1원으로 수 만들기',
      '“325에서 2는 얼마를 뜻해?” 하고 자리 묻기',
      '2학년 내용이라 어려워하면 100까지의 수 방을 먼저 다시 해 보기',
    ],
    notes: [
      '다람이의 봉지와 상자는 이야기예요.',
      '교육과정: 2학년 1학기 「세 자리 수」(100, 몇백, 자릿값, 뛰어 세기, 크기 비교).',
    ],
  });
}

/* =========================================================
   2-1-2 여러 가지 도형: 세모도 네모도 아니면?
   ========================================================= */
{
  const COL = ['#e5484d', '#f59e0b', '#34a853', '#3b82f6', '#8b5cf6', '#ec4899'];
  const poly = (pts, fill = '#bfdbfe', extra = '') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" stroke="#1e3a8a" stroke-width="8" stroke-linejoin="round" ${extra}/>`;
  /* 반지름 r인 고른 다각형의 점 */
  const ring = (cx, cy, r, n, a0 = -90) => Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]; });
  const dot = (p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="25" fill="#2563eb"/>${tx(p[0], p[1] + 11, k + 1, 32, '#fff', 'middle', false)}`;
  const stick = (x1, y1, x2, y2, c) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
  const WIN = [[470, 130], [640, 175], [620, 350], [430, 380], [360, 230]];

  const storyArt = () => svg(`${bg('#fff8e8')}${squirrel(180, 420, 1, false, false)}${poly(WIN, '#fde68a')}${tx(500, 462, '이 모양 이름이 뭐지?', 40, '#c22a30')}`, '다람이가 처음 보는 모양의 창문을 봐요');
  const winArt = () => svg(`${bg('#fff8e8')}<g transform="translate(-100 0)">${poly(WIN, '#fde68a')}</g>`, '처음 보는 모양');
  const knowArt = () => svg(`${bg('#eaf6ff')}${poly([[150, 130], [255, 340], [45, 340]])}<rect x="300" y="135" width="200" height="200" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="8" stroke-linejoin="round"/><circle cx="650" cy="235" r="105" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="8"/>${tx(400, 440, '아는 모양 세 가지', 46)}`, '세모, 네모, 동그라미');
  const sticksArt = () => svg(`${bg('#eaf6ff')}${[[90, 130, 230, 100], [320, 90, 420, 195], [520, 130, 660, 110], [110, 250, 190, 370], [330, 310, 475, 320], [590, 240, 690, 345]].map((s, i) => stick(...s, COL[i])).join('')}${tx(400, 450, '곧은 막대 6개', 46)}`, '흩어진 곧은 막대 여섯 개');
  const HEX = ring(400, 250, 170, 6, -120);
  const hexArt = () => svg(`${bg('#eaf6ff')}<polygon points="${HEX.map(p => p.join(',')).join(' ')}" fill="#fde68a"/>${HEX.map((p, i) => stick(...p, ...HEX[(i + 1) % 6], COL[i])).join('')}${HEX.map(dot).join('')}${tx(400, 476, '뾰족한 곳 6개', 40, '#1d4fa8')}`, '막대 여섯 개를 이어 만든 육각형, 뾰족한 곳 여섯 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const said = t => tx(400, 80, t, 44, '#1d3b57');
  const PL = {
    sharp: { btn: '📢 “뾰족한 모양”', name: '뾰족한 모양', ok: false, result: '하나로 정해지지 않아요', note: '세모도, 네모도 뾰족해요', art: () => sheet(`${said('“뾰족한 모양이야”')}${poly(ring(150, 290, 115, 3), '#fecaca')}${poly(ring(400, 270, 115, 4, -45), '#fecaca')}${poly(ring(650, 270, 115, 5), '#fecaca')}${tx(400, 450, '어느 것을 그려야 하지?', 40, '#c22a30')}`, '뾰족한 모양은 여러 가지') },
    color: { btn: '🎨 “노란 모양”', name: '노란 모양', ok: false, result: '모양을 알 수 없어요', note: '색이 같아도 모양은 다를 수 있어요', art: () => sheet(`${said('“노란 모양이야”')}${poly(ring(150, 280, 115, 3), '#fde68a')}<circle cx="400" cy="265" r="105" fill="#fde68a" stroke="#1e3a8a" stroke-width="8"/>${poly(ring(650, 270, 115, 6), '#fde68a')}${tx(400, 450, '모두 노란데?', 40, '#c22a30')}`, '노란 모양은 여러 가지') },
    house: { btn: '🏠 “집처럼 생긴 모양”', name: '집처럼 생긴 모양', ok: false, result: '사람마다 다르게 그려요', note: '집의 생김새는 저마다 달라요', art: () => sheet(`${said('“집처럼 생긴 모양이야”')}${poly([[70, 380], [70, 250], [160, 160], [250, 250], [250, 380]], '#ddd6fe')}${poly([[310, 380], [310, 220], [490, 220], [490, 380]], '#ddd6fe')}${poly([[550, 380], [640, 160], [730, 380]], '#ddd6fe')}${tx(400, 462, '어느 집?', 40, '#c22a30')}`, '집처럼 생긴 모양은 사람마다 다름') },
    five: { btn: '📏 “곧은 선 5개”', name: '곧은 선 5개로 둘러싼 모양', ok: true, result: '알 수 있어요', note: '생김새가 달라도 모두 오각형이에요', art: () => sheet(`${said('“곧은 선 5개로 둘러싼 모양”')}${poly(ring(150, 280, 115, 5), '#bbf7d0')}${poly([[310, 370], [310, 240], [400, 165], [490, 240], [490, 370]], '#bbf7d0')}${poly([[540, 210], [690, 170], [740, 280], [650, 380], [560, 350]], '#bbf7d0')}${tx(400, 455, '셋 다 오각형!', 44, '#1c6b33')}`, '생김새가 다른 오각형 세 개') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) { const t = [[400, 120], [600, 380], [200, 380]]; s += tx(400, 60, '변과 꼭짓점', 46) + poly(t, '#eff6ff') + `<path d="M400 120 L600 380" stroke="#ef4444" stroke-width="14" stroke-linecap="round"/>` + t.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="#2563eb"/>`).join('') + tx(580, 220, '변', 48, '#c22a30') + tx(270, 135, '꼭짓점', 46, '#1d4fa8') + `<path d="M335 122 H372" stroke="#1d4fa8" stroke-width="6" stroke-linecap="round"/>` + tx(400, 455, '곧은 선은 변, 만나는 점은 꼭짓점', 36, '#51708f'); }
    else if (i === 1) s += tx(400, 70, '변이 3개, 4개', 46) + poly([[60, 340], [150, 150], [180, 340]]) + poly([[230, 330], [270, 170], [360, 290]]) + poly([[430, 180], [580, 160], [560, 320], [440, 340]], '#fecaca') + poly([[630, 210], [750, 210], [720, 330], [600, 330]], '#fecaca') + tx(210, 420, '삼각형', 50, '#1d4fa8') + tx(590, 420, '사각형', 50, '#c22a30');
    else if (i === 2) s += tx(400, 70, '변이 5개, 6개', 46) + poly(ring(230, 240, 120, 5), '#bbf7d0') + poly(ring(570, 240, 125, 6, 0), '#ddd6fe') + tx(230, 440, '오각형', 50, '#1c6b33') + tx(570, 440, '육각형', 50, '#5b21b6');
    else s += tx(400, 70, '원', 56) + `<circle cx="400" cy="265" r="140" fill="#fde047" stroke="#1e3a8a" stroke-width="8"/>` + tx(400, 462, '곧은 선도 뾰족한 곳도 없어요', 40, '#51708f');
    return svg(s, '도형의 이름을 보여 주는 그림');
  }

  /* 기존 도형 실험이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mvis:has(.m212-t){container-type:inline-size}.mw-art .mvis .m212-v{margin:4px auto!important}.mw-art .mvis .m212-v svg{max-width:min(150px,22vh)!important}.mw-art .mvis .m212-t button{min-height:44px!important;padding:3px!important}.mw-art .mvis .m212-t svg{max-width:36px!important}.mw-art .mvis .m212-b{min-height:44px!important;font-size:17px!important}.mw-art .mvis .m212-o{display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:14px!important;margin-top:4px!important}.mw-art .mvis .m212-o>div{margin:0!important;padding:3px 6px!important;column-gap:7px!important}` }));

  MFLOW.add({
    id: 'm212', icon: '🔷', title: '세모도 네모도 아니면?',
    story: {
      art: storyArt,
      text: '{name}, 다람이네 새 창문은 <em>세모도 네모도 동그라미도</em> 아니에요.',
      sub: '친구에게 이 모양을 말로 알려 주고 싶대요.',
    },
    think: { art: winArt, q: '처음 보는 모양을 친구에게 <em>말로만</em> 어떻게 알려 줄까?', sub: '맞고 틀린 것은 없어요.', picks: ['비슷하게 생긴 물건을 말해요', '곧은 선이 몇 개인지 말해요', '색깔을 말해요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 아는 것! <em>뾰족한 곳이 없는</em> 모양은 어느 것일까?', ['세모', '네모', '동그라미'], '동그라미', ['손가락으로 둘레를 따라가 봐요.'], '맞아요! <em>동그라미</em>는 뾰족한 곳이 없어요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>6개</em>! 막대와 막대가 만나는 곳마다 뾰족한 곳이 하나씩 생겨요.', P.pick === '6개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(hexArt()); done_(); env.ready('말로 알려 주기 ▶'); return; }
      env.art_(sticksArt());
      env.say('<em>곧은 막대 6개</em>의 끝과 끝을 이어 모양을 만들면, <em>뾰족한 곳</em>은 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['5개', '6개', '12개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['두 막대가 만날 때마다 하나씩 생겨서', '막대마다 끝이 두 개라서', '막대 하나는 시작이라 빼야 해서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🔗 막대를 이어 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(hexArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('말로 알려 주기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(winArt());
      const head = env.say('친구가 듣고 <em>창문 모양</em>을 그리게 하려면? <em>네 가지</em> 말을 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>곧은 선의 수</em>를 말하면 잘 통할까?', ['누가 세어도 수가 같아서', '숫자가 색보다 예뻐서', '짧게 말할 수 있어서'], '누가 세어도 수가 같아서',
          ['내가 센 선의 수와 친구가 센 수는 같을까요?'],
          '발견했어요! <em>선의 수</em>로 말하면 누구나 같은 종류의 모양을 떠올려요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '네 도형을 떠올려 봐요', 46)}${poly(ring(105, 290, 90, 3))}${poly(ring(293, 270, 90, 4, -45))}${poly(ring(491, 270, 90, 5))}${poly(ring(695, 270, 90, 6, 0))}`, '삼각형 사각형 오각형 육각형'),
    concept,
    cards: [
      { t: '도형의 곧은 선은 <em>변</em>, 두 변이 만나는 점은 <em>꼭짓점</em>이에요.', say: '도형의 곧은 선은 변, 두 변이 만나는 점은 꼭짓점이에요.' },
      { t: '변이 3개면 <em>삼각형</em>, 4개면 <em>사각형</em>이에요.', say: '변이 세 개면 삼각형, 네 개면 사각형이에요.' },
      { t: '변이 5개면 <em>오각형</em>, 6개면 <em>육각형</em>이에요.', say: '변이 다섯 개면 오각형, 여섯 개면 육각형이에요.' },
      { t: '<em>원</em>은 곧은 선도 뾰족한 곳도 없이 똑같이 동그래요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 3), u => u.gen(2, 4)],
    now: { art: winArt, q: '이제 다람이에게 <em>창문 모양을 말로 알려 주는 방법</em>을 말해 줄까?', sub: '그렇게 말하면 왜 통하는지도 말해 봐요.', picks: ['색깔을 말하면 돼', '곧은 선이 몇 개인지 말하면 돼', '뾰족하다고 말하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['변이 100개면 어떤 모양일까?', '벌집은 왜 육각형일까?', '굽은 선이 섞이면 뭐라고 부를까?', '지금은 없어요'],
    names: { count: '아는 모양', same: '선의 수로 말하는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>막대 6개를 이으면 뾰족한 곳 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>창문 모양을 말해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 빨대나 면봉을 이어 삼각형·사각형·오각형 만들기',
      '말로만 설명하고 상대가 그려 보는 놀이 (선이 몇 개인지 말하기)',
      '길에서 본 표지판의 변 세어 보기',
    ],
    notes: [
      '다람이의 창문은 이야기예요. 창문과 같은 모양을 그리려면 변의 수 말고도 길이와 벌어진 정도가 더 필요해요. 변의 수는 도형의 종류를 정해요.',
      '교육과정: 2학년 1학기 「여러 가지 도형」(원, 삼각형, 사각형, 오각형, 육각형, 칠교, 쌓기나무).',
    ],
  });
}

/* =========================================================
   2-1-3 덧셈과 뺄셈: 낱개가 10개를 넘으면?
   ========================================================= */
{
  /* 낱개 n개: 세로 5개씩. 뒤에서 cross개에 X표 */
  const loose = (x, y, n, cross = 0) => Array.from({ length: n }, (_, i) => { const cx = x + Math.floor(i / 5) * 40, cy = y + (i % 5) * 34; return acorn(cx, cy, .36) + (i >= n - cross ? `<path d="M${cx - 13} ${cy - 13} l26 26 M${cx + 13} ${cy - 13} l-26 26" stroke="#e5484d" stroke-width="6" stroke-linecap="round"/>` : ''); }).join('');
  const bags = (n, x, y, cross = 0) => Array.from({ length: n }, (_, i) => bag(x + i * 64, y) + (i >= n - cross ? `<path d="M${x + i * 64 + 6} ${y + 30} l46 80 M${x + i * 64 + 52} ${y + 30} l-46 80" stroke="#e5484d" stroke-width="9" stroke-linecap="round"/>` : '')).join('');
  /* 두 무더기: 28개와 15개 */
  const two = () => `<rect x="30" y="130" width="360" height="220" rx="20" fill="#fff" stroke="#d99a3f" stroke-width="4"/><rect x="420" y="130" width="350" height="220" rx="20" fill="#fff" stroke="#6cb8ee" stroke-width="4"/>${bags(2, 60, 170)}${loose(240, 172, 8)}${bags(1, 470, 170)}${loose(610, 172, 5)}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${two()}${squirrel(660, 494, .52, true, false)}${tx(210, 100, '내가 모은 것', 36)}${tx(595, 100, '친구가 준 것', 36)}${tx(330, 440, '봉지와 낱개로 모두 몇 개?', 38, '#c22a30')}`, '10개 봉지와 낱개 도토리 두 무더기');
  const pileArt = () => svg(`${bg('#fff8e8')}${two()}`, '10개 봉지와 낱개 도토리 두 무더기');
  const knowArt = () => svg(`${bg('#eaf6ff')}${bags(2, 90, 170)}${loose(240, 172, 3)}${tx(400, 260, '+', 80)}${bags(1, 470, 170)}${loose(590, 172, 4)}${tx(400, 100, '23 + 14', 60)}`, '스물셋과 열넷');
  const doneArt = () => svg(`${bg('#eaf6ff')}${bags(3, 90, 170)}<rect x="294" y="158" width="72" height="158" rx="14" fill="#fff6d6" stroke="#f59e0b" stroke-width="5" stroke-dasharray="13 9"/>${bag(301, 170)}${loose(490, 190, 3)}${tx(228, 380, '봉지 4개', 46, '#c2410c')}${tx(510, 380, '낱개 3개', 46, '#c2410c')}${tx(400, 90, '낱개 10개는 새 봉지에!', 44)}${tx(400, 462, '28 + 15 = 43', 58, '#1d5b8f')}`, '봉지 네 개와 낱개 세 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    flip: { btn: '🙃 낱개를 거꾸로 빼기', name: '5 − 2로 거꾸로 빼기', ok: false, result: '안 맞아요', note: '23이면 9개만 뺀 셈이에요. 15개를 빼야 해요', art: () => sheet(`${tx(400, 90, '5 − 2 = 3 이라서 23?', 46, '#c22a30')}${bags(3, 150, 180)}${loose(420, 200, 2)}${tx(400, 420, '23개가 남으면 9개만 뺀 거예요', 40)}`, '거꾸로 뺀 셈') },
    one: { btn: '☝️ 하나씩 빼기', name: '하나씩 빼며 세기', ok: true, result: '알 수 있어요', note: '그런데 열다섯 번을 세어야 해요', art: () => sheet(`${tx(400, 90, '31, 30, 29, 28, …', 50, '#1d5b8f')}${bags(3, 150, 180)}${loose(420, 200, 2)}${tx(400, 420, '열다섯 번 거꾸로 세요', 44)}`, '하나씩 거꾸로 세요') },
    open: { btn: '📭 봉지 하나 뜯기', name: '봉지를 뜯어 낱개 10개로', ok: true, result: '금방 알 수 있어요', note: '낱개 12 − 5 = 7, 봉지 2 − 1 = 1 → 17', art: () => sheet(`${tx(400, 80, '봉지 1개 → 낱개 10개', 46)}${bags(2, 120, 180, 1)}<rect x="300" y="140" width="220" height="220" rx="24" fill="#fff6d6" stroke="#f59e0b" stroke-width="5" stroke-dasharray="13 9"/>${loose(330, 182, 12, 5)}${tx(400, 440, '32 − 15 = 17', 56, '#c2410c')}`, '봉지를 뜯어 낱개 열두 개에서 다섯 개를 빼요') },
    round: { btn: '🎁 20 빼고 5 돌려주기', name: '20을 빼고 5를 돌려주기', ok: true, result: '금방 알 수 있어요', note: '32 − 20 = 12, 더 뺀 5를 더해 17', art: () => sheet(`${tx(400, 90, '32 − 20 = 12', 54, '#1d5b8f')}${bags(3, 150, 180, 2)}${loose(420, 200, 2)}${tx(590, 260, '+ 5', 80, '#1c6b33')}${tx(400, 420, '12 + 5 = 17', 56, '#c2410c')}`, '스무 개를 빼고 다섯 개를 돌려줘요') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '받아올림', 52) + loose(80, 190, 13) + `<path d="M230 250 h80 m-24-22 l28 22 l-28 22" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + bag(360, 185) + loose(470, 215, 3) + tx(400, 420, '낱개 13개 = 봉지 1개와 낱개 3개', 40, '#1d5b8f');
    else if (i === 1) s += tx(400, 70, '받아내림', 52) + bag(110, 185) + loose(220, 215, 2) + `<path d="M300 250 h80 m-24-22 l28 22 l-28 22" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + loose(460, 190, 12) + tx(400, 420, '봉지 1개와 낱개 2개 = 낱개 12개', 40, '#1d5b8f');
    else if (i === 2) s += tx(400, 80, '더하기와 빼기는 거꾸로', 48) + tx(400, 220, '28 + 15 = 43', 84) + tx(400, 340, '43 − 15 = 28', 84, '#c2410c') + tx(400, 440, '더한 만큼 빼면 처음 수!', 40, '#51708f');
    else s += tx(400, 80, '모르는 수 □', 48) + tx(400, 220, '□ + 15 = 43', 90) + tx(400, 340, '□ = 43 − 15', 80, '#1d5b8f') + tx(400, 440, '거꾸로 계산하면 찾을 수 있어요', 40, '#51708f');
    return svg(s, '두 자리 수의 덧셈과 뺄셈 그림');
  }

  /* 기존 수 모형 실험이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .m213-r>div{flex-wrap:nowrap!important;gap:8px!important}.mw-art .m213-r .mb-show{min-height:0;gap:8px;flex-wrap:nowrap;padding:4px 0}.mw-art .m213-r .mb-ones{grid-template-columns:repeat(5,14px);gap:5px}.mw-art .m213-r .mb-one{width:14px}.mw-art .m213-b{margin:8px 0 4px}` }));

  MFLOW.add({
    id: 'm213', icon: '🥕', title: '낱개가 10개를 넘으면?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 도토리를 <em>28개</em> 모았는데 친구가 <em>15개</em>를 더 주었어요.',
      sub: '낱개끼리 더했더니 8 + 5 = 13. 일의 자리에 13을 쓸 수 있을까요?',
    },
    think: { art: pileArt, q: '낱개를 모았더니 <em>10개가 넘어요</em>. 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['13을 그대로 써요', '낱개 10개를 새 봉지에 담아요', '처음부터 하나씩 세요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>23 + 14</em>는 얼마일까?', ['10', '37', '73'], '37', ['봉지는 봉지끼리, 낱개는 낱개끼리!'], '맞아요! <em>봉지 3개, 낱개 7개</em>라서 37이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>4개</em>! 낱개 13개에서 10개가 새 봉지가 됐어요. 그래서 <em>43</em>.', P.pick === '4개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('이번엔 빼기 ▶'); return; }
      env.art_(pileArt());
      env.say('<em>28 + 15</em>를 모아 정리하면 <em>10개 봉지</em>는 모두 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['3개', '4개', '5개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['낱개를 모으면 10개가 넘어서', '봉지가 2개와 1개라서', '수가 커 보여서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🛍️ 낱개를 봉지에 담아 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('이번엔 빼기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 100, '32 − 15 = ?', 62)}${bags(3, 150, 180)}${loose(420, 200, 2)}${tx(400, 420, '낱개 2개에서 5개를?', 44, '#c22a30')}`, '봉지 세 개와 낱개 두 개'));
      const head = env.say('<em>32 − 15</em>. 낱개 2개에서 5개는 못 빼요! <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '낱개가 모자랄 때 <em>봉지를 뜯어도</em> 되는 까닭은?', ['봉지 1개와 낱개 10개는 같은 수라서', '뜯으면 도토리가 늘어나서', '봉지가 작아서'], '봉지 1개와 낱개 10개는 같은 수라서',
          ['뜯기 전과 뜯은 뒤의 도토리 수를 세어 봐요.'],
          '발견했어요! 모양만 바꾸고 <em>수는 그대로</em>예요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '봉지와 낱개를 떠올려 봐요', 46)}${bags(3, 180, 170)}${loose(420, 180, 13)}`, '봉지 세 개와 낱개 열세 개'),
    concept,
    cards: [
      { t: '낱개가 10개를 넘으면 <em>10개를 묶어</em> 십의 자리로 보내요. 이것이 받아올림!', say: '낱개가 열 개를 넘으면 열 개를 묶어 십의 자리로 보내요. 이것이 받아올림이에요.' },
      { t: '낱개가 모자라면 <em>10개 묶음 하나를 풀어요</em>. 이것이 받아내림!', say: '낱개가 모자라면 열 개 묶음 하나를 풀어요. 이것이 받아내림이에요.' },
      { t: '더한 만큼 다시 빼면 <em>처음 수</em>가 돼요.' },
      { t: '모르는 수 <em>□</em>는 거꾸로 계산해서 찾아요.', say: '모르는 수는 거꾸로 계산해서 찾아요.' },
    ],
    practice: [u => u.gen(2, 2), u => u.gen(2, 1), u => u.gen(2, 4), u => u.gen(2, 5)],
    now: { art: pileArt, q: '이제 다람이에게 <em>낱개가 10개를 넘을 때</em> 어떻게 하는지 알려 줄까?', sub: '왜 그렇게 해도 되는지도 말해 봐요.', picks: ['13을 그대로 쓰면 돼', '10개를 묶어 봉지로 보내면 돼', '넘는 것은 버리면 돼', '아직 잘 모르겠어요'] },
    wonder: ['봉지가 10개를 넘으면 어떻게 할까?', '세 수는 어떤 것부터 계산할까?', '더 빠른 방법이 또 있을까?', '지금은 없어요'],
    names: { count: '받아올림 없는 덧셈', same: '묶음을 풀어도 되는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>28 + 15에서 10개 봉지 수 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>32 − 15, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 10원 동전과 1원 모형(단추)으로 바꾸기 놀이',
      '“왜 봉지를 뜯어도 수가 같아?” 하고 묻기',
      '어려워하면 1학년 「덧셈과 뺄셈(3)」 방을 먼저 다시 해 보기',
    ],
    notes: [
      '다람이의 도토리와 봉지는 이야기예요.',
      '교육과정: 2학년 1학기 「덧셈과 뺄셈」(받아올림·받아내림이 있는 두 자리 수 계산, 여러 가지 방법, 덧셈과 뺄셈의 관계, □가 있는 식).',
    ],
  });
}

/* =========================================================
   2-1-4 길이 재기: 자만 대면 알 수 있을까?
   ========================================================= */
{
  const U = 72, X0 = 76, at = v => X0 + v * U;
  /* 자: 0~9 cm, 위쪽 y */
  const ruler = y => `<rect x="${X0 - 26}" y="${y}" width="${9 * U + 52}" height="96" rx="12" fill="#fde68a" stroke="#b7791f" stroke-width="5"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${at(i)} ${y + 3} v34" stroke="#5a3d0b" stroke-width="6" stroke-linecap="round"/>${tx(at(i), y + 80, i, 36, '#1d3b57', 'middle', false)}${i < 9 ? `<path d="M${at(i) + U / 2} ${y + 3} v18" stroke="#8a6a25" stroke-width="3"/>` : ''}`).join('')}`;
  /* 나뭇가지: a cm 부터 b cm 까지, 가운데 높이 y */
  const twig = (a, b, y) => { const x1 = at(a), x2 = at(b), m = (x1 + x2) / 2; return `<path d="M${x1 + 8} ${y} C${x1 + (x2 - x1) * .3} ${y - 9} ${x1 + (x2 - x1) * .7} ${y + 9} ${x2 - 8} ${y}" fill="none" stroke="#8a5a2b" stroke-width="17" stroke-linecap="round"/><path d="M${m} ${y - 2} C${m + 6} ${y - 46} ${m + 44} ${y - 54} ${m + 62} ${y - 48} C${m + 54} ${y - 20} ${m + 30} ${y - 6} ${m} ${y - 2}Z" fill="#4caf50" stroke="#1c6b33" stroke-width="4" stroke-linejoin="round"/>`; };
  const guides = (a, b, y1, y2) => [a, b].map(v => `<path d="M${at(v)} ${y1} V${y2}" stroke="#e5484d" stroke-width="4" stroke-dasharray="10 8"/>`).join('');
  const measure = (a, b) => `${twig(a, b, 190)}${guides(a, b, 190, 262)}${ruler(262)}`;
  const cellsMark = (a, b) => Array.from({ length: b - a }, (_, i) => `<rect x="${at(a + i) + 3}" y="220" width="${U - 6}" height="38" rx="8" fill="${i % 2 ? '#bfdbfe' : '#93c5fd'}"/>${tx(at(a + i) + U / 2, 250, i + 1, 32, '#1d3b57', 'middle', false)}`).join('');

  const storyArt = () => svg(`${bg('#fff8e8')}${twig(2.6, 7.4, 250)}${ruler(330)}${squirrel(118, 312, .72, false, false)}${tx(470, 110, '이 가지, 몇 cm일까?', 44, '#c22a30')}`, '다람이와 나뭇가지와 자');
  const thinkArt = () => svg(`${bg('#fff8e8')}${twig(2, 7, 150)}${ruler(300)}`, '나뭇가지와 떨어져 있는 자');
  const clip = (x, y) => `<path d="M${x + 118} ${y + 8} H${x + 22} C${x + 6} ${y + 8} ${x + 6} ${y + 40} ${x + 22} ${y + 40} H${x + 136} C${x + 156} ${y + 40} ${x + 156} ${y - 4} ${x + 136} ${y - 4} H${x + 40} C${x + 28} ${y - 4} ${x + 28} ${y + 24} ${x + 40} ${y + 24} H${x + 110}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>`;
  const knowArt = () => svg(`${bg('#eaf6ff')}<path d="M80 190 H656 V250 H80Z" fill="#f59e0b" stroke="#8a4b08" stroke-width="5" stroke-linejoin="round"/><path d="M656 190 L736 220 L656 250Z" fill="#fde7c2" stroke="#8a4b08" stroke-width="5" stroke-linejoin="round"/><path d="M712 211 L736 220 L712 229Z" fill="#1d3b57"/>${[0, 1, 2, 3].map(i => clip(80 + i * 164, 300)).join('')}${tx(400, 110, '연필을 클립으로 재었어요', 44)}`, '연필 아래에 클립 네 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 80, '나뭇가지의 길이는?', 46)}${measure(2, 7)}`, '자의 눈금 2부터 7까지 놓인 나뭇가지');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 80, '1 cm 칸이 5개', 46)}${twig(2, 7, 176)}${guides(2, 7, 176, 262)}${cellsMark(2, 7)}${ruler(262)}${tx(400, 440, '5 cm', 66, '#c2410c')}`, '눈금 2부터 7까지 칸이 다섯 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    hand: { btn: '✋ 내 뼘으로 재기', name: '내 뼘으로 재기', ok: false, result: '친구에게 그대로 안 통해요', note: '사람마다 뼘의 길이가 달라요', art: () => sheet(`${twig(3, 9, 190)}${tx(400, 90, '“내 뼘으로 반 뼘쯤이야”', 42)}${tx(400, 330, '큰 손? 작은 손?', 56, '#c22a30')}${tx(400, 420, '누구의 뼘인지에 따라 달라요', 40, '#51708f')}`, '뼘으로 말하기') },
    end: { btn: '👉 끝 눈금만 읽기', name: '오른쪽 끝 눈금만 읽기', ok: false, result: '안 맞아요', note: '0에서 시작하지 않았는데 9를 읽었어요', art: () => sheet(`${tx(400, 80, '“끝이 9니까 9 cm”?', 46, '#c22a30')}${measure(3, 9)}<circle cx="${at(9)}" cy="330" r="34" fill="none" stroke="#e5484d" stroke-width="7"/>${tx(400, 430, '0 ~ 3 에는 가지가 없어요', 40)}`, '끝 눈금만 읽기') },
    zero: { btn: '0️⃣ 0에 맞추고 읽기', name: '한쪽 끝을 0에 맞추고 읽기', ok: true, result: '알 수 있어요', note: '끝이 0이면 반대쪽 눈금이 바로 길이', art: () => sheet(`${tx(400, 80, '가지를 0으로 옮겼어요', 46, '#1d5b8f')}${measure(0, 6)}${tx(400, 440, '6 cm', 62, '#c2410c')}`, '눈금 0에 맞춰 재기') },
    count: { btn: '🔢 칸 수 세기', name: '1 cm 칸의 수 세기', ok: true, result: '알 수 있어요', note: '3에서 9까지 1 cm 칸이 6개', art: () => sheet(`${tx(400, 80, '그대로 두고 칸을 세요', 46, '#1d5b8f')}${twig(3, 9, 176)}${guides(3, 9, 176, 262)}${cellsMark(3, 9)}${ruler(262)}${tx(400, 440, '6 cm', 62, '#c2410c')}`, '칸을 세어 재기') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '1 cm', 72, '#c2410c') + `<g transform="translate(400 250) scale(3) translate(${-at(4) - U / 2} -310)">${`<rect x="${at(4) - 14}" y="262" width="${U + 28}" height="96" rx="8" fill="#fde68a" stroke="#b7791f" stroke-width="3"/><path d="M${at(4)} 265 v34 M${at(5)} 265 v34" stroke="#5a3d0b" stroke-width="4" stroke-linecap="round"/>${tx(at(4), 342, 4, 30, '#1d3b57', 'middle', false)}${tx(at(5), 342, 5, 30, '#1d3b57', 'middle', false)}`}</g>` + tx(400, 462, '눈금 한 칸의 길이는 어디서나 1 cm', 38, '#51708f');
    else if (i === 1) s += tx(400, 80, '한쪽 끝을 0에!', 52) + measure(0, 5) + tx(400, 440, '5 cm', 62, '#c2410c');
    else if (i === 2) s += tx(400, 80, '0이 아니면 칸을 세요', 48) + twig(1, 5, 176) + guides(1, 5, 176, 262) + cellsMark(1, 5) + ruler(262) + tx(400, 440, '4 cm', 62, '#c2410c');
    else s += tx(400, 80, '딱 맞지 않으면 “약”', 50) + measure(0, 5.8) + tx(400, 440, '약 6 cm', 62, '#c2410c');
    return svg(s, '자로 길이를 재는 그림');
  }

  /* 기존 실험(세 가지 물건으로 재기)이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mvis:has(.m214-log)>div{gap:6px!important;margin:auto}.mw-art .mvis:has(.m214-log) svg{max-width:400px;margin:auto}.mw-art .mvis .m214-log{gap:4px!important}.mw-art .mvis .m214-log>div{padding:2px 0!important}.mw-art .mvis .m214-log>div>div{font-size:17px!important}.mw-art .mvis:has(.m214-log) button{min-height:44px!important;font-size:17px!important;padding:6px 10px!important}` }));

  MFLOW.add({
    id: 'm214', icon: '📏', title: '자만 대면 알 수 있을까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 <em>나뭇가지 길이</em>를 친구에게 알려 주려고 자를 가져왔어요.',
      sub: '그런데 자의 어디를 읽어야 할까요?',
    },
    think: { art: thinkArt, q: '자로 재려면 나뭇가지를 <em>어디에</em> 어떻게 놓을까?', sub: '맞고 틀린 것은 없어요.', picks: ['아무 데나 놓아도 돼요', '한쪽 끝을 0에 맞춰요', '가운데를 맞춰요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 해 본 것! 연필의 길이는 <em>클립</em>으로 몇 번일까?', ['3번', '4번', '5번'], '4번', ['클립을 하나씩 짚으며 세어 봐요.'], '맞아요! 클립 <em>4번</em>만큼이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>5 cm</em>! 가지는 눈금 2에서 7까지, 1 cm 칸이 <em>5개</em>예요.', P.pick === '5 cm' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('여러 방법 견주기 ▶'); return; }
      env.art_(predArt());
      env.say('이 <em>나뭇가지</em>의 길이는 몇 cm일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['2 cm', '5 cm', '7 cm', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['가지 끝에 있는 수를 읽었어요', '가지가 있는 칸을 세었어요', '가지가 시작하는 수를 읽었어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🔍 칸을 하나씩 세어 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('여러 방법 견주기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 80, '새 나뭇가지', 46)}${measure(3, 9)}`, '눈금 3부터 9까지 놓인 나뭇가지'));
      const head = env.say('이 가지의 길이를 친구에게 알려 주려면? <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>0에 맞춰 읽기</em>와 <em>칸 세기</em>는 왜 답이 같을까?', ['둘 다 1 cm 칸이 몇 개인지 알아서', '자가 노란색이라서', '가지가 가벼워서'], '둘 다 1 cm 칸이 몇 개인지 알아서',
          ['0에서 6까지는 칸이 몇 개일까요?'],
          '발견했어요! 길이는 <em>1 cm 칸의 수</em>예요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '재는 것의 길이를 떠올려 봐요', 44)}${clip(140, 200)}<path d="M430 200 H690 V240 H430Z" fill="#f59e0b" stroke="#8a4b08" stroke-width="5"/><path d="M690 200 L736 220 L690 240Z" fill="#fde7c2" stroke="#8a4b08" stroke-width="5"/>${ruler(320)}`, '클립과 연필과 자'),
    concept,
    cards: [
      { t: '자의 큰 눈금 한 칸은 <em>1 cm</em>, 1 센티미터예요. 누가 재어도 같아요.', say: '자의 큰 눈금 한 칸은 일 센티미터예요. 누가 재어도 같아요.' },
      { t: '잴 때는 <em>한쪽 끝을 0</em>에 맞추고 다른 쪽 끝을 읽어요.', say: '잴 때는 한쪽 끝을 영에 맞추고 다른 쪽 끝을 읽어요.' },
      { t: '0에서 시작하지 않으면 <em>1 cm 칸의 수</em>를 세요.', say: '영에서 시작하지 않으면 일 센티미터 칸의 수를 세요.' },
      { t: '눈금에 딱 맞지 않으면 가까운 쪽을 읽고 <em>“약”</em>을 붙여요.' },
    ],
    practice: [u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3), u => u.boss(0)],
    now: { art: thinkArt, q: '이제 다람이에게 <em>자로 길이를 재는 방법</em>을 알려 줄까?', sub: '왜 그렇게 해야 하는지도 말해 봐요.', picks: ['끝에 있는 수만 읽으면 돼', '0에 맞추거나 1 cm 칸을 세면 돼', '눈으로 보면 돼', '아직 잘 모르겠어요'] },
    wonder: ['자보다 긴 것은 어떻게 잴까?', '1 cm보다 작은 것은 어떻게 잴까?', '내 뼘은 약 몇 cm일까?', '지금은 없어요'],
    names: { count: '클립으로 재기', same: '칸의 수가 길이인 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>눈금 2~7에 놓인 가지 길이 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>눈금 3~9 가지, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 자를 일부러 1부터 대고 “몇 cm일까?” 묻기',
      '지우개·숟가락 길이를 먼저 어림하고 자로 확인하기',
      '“왜 뼘 대신 cm를 쓸까?” 하고 묻기',
    ],
    notes: [
      '화면 속 자와 1 cm는 그림이라 실제 크기와 달라요. 실제 1 cm는 진짜 자에서 확인해 주세요.',
      '교육과정: 2학년 1학기 「길이 재기」(여러 가지 단위, 1 cm, 자로 재기, 길이 어림).',
    ],
  });
}

/* =========================================================
   2-1-5 분류하기: 둘이 나눠도 똑같으려면?
   ========================================================= */
{
  const C = { r: ['#ef4444', '#991b1b', '빨강'], b: ['#3b82f6', '#1e3a8a', '파랑'], y: ['#facc15', '#a16207', '노랑'] };
  /* 단추: s 모양(o 동그라미, t 세모, q 네모) · c 색 · n 구멍 수 */
  const btn = (x, y, s, c, n, k = 1) => {
    const [f, e] = C[c];
    const body = s === 'o' ? `<circle r="36" fill="${f}" stroke="${e}" stroke-width="5"/>` : s === 't' ? `<path d="M0-42 L42 32 H-42Z" fill="${f}" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>` : `<rect x="-34" y="-34" width="68" height="68" rx="10" fill="${f}" stroke="${e}" stroke-width="5"/>`;
    const hy = s === 't' ? 8 : 0, holes = n === 2 ? [[-9, 0], [9, 0]] : [[-9, -9], [9, -9], [-9, 9], [9, 9]];
    return `<g transform="translate(${x} ${y}) scale(${k})">${body}${holes.map(([a, b]) => `<circle cx="${a}" cy="${b + hy}" r="5.5" fill="#fff" stroke="${e}" stroke-width="2.5"/>`).join('')}</g>`;
  };
  const SET = [['o', 'r', 2], ['t', 'b', 4], ['q', 'y', 2], ['q', 'r', 4], ['o', 'b', 2], ['t', 'r', 4], ['o', 'r', 4], ['q', 'b', 2], ['t', 'y', 2]];
  const SPOTS = [[150, 180], [270, 150], [400, 195], [530, 150], [650, 190], [210, 290], [340, 320], [470, 290], [600, 315]];
  const pile = () => SET.map((b, i) => btn(...SPOTS[i], ...b)).join('');
  /* 묶음별로 쟁반에 담아 보여 주기: groups = [[단추…]], 이름, 위쪽 y */
  const trays = (groups, names, y, label = true) => { const total = groups.reduce((a, g) => a + g.length, 0), W = 760 - (groups.length - 1) * 12; let x = 20; return groups.map((g, i) => { const w = W * g.length / total, out = `<rect x="${x}" y="${y}" width="${w}" height="104" rx="16" fill="#fff" stroke="#f59e0b" stroke-width="4"/>${g.map((b, j) => btn(x + w * (j + .5) / g.length, y + 52, ...b, Math.min(1, (w / g.length - 4) / 86))).join('')}${label ? tx(x + w / 2, y + 144, names[i] + ' ' + g.length + '개', 34, '#1d3b57') : ''}`; x += w + 12; return out; }).join(''); };
  const byColor = ['r', 'b', 'y'].map(c => SET.filter(b => b[1] === c));
  const byShape = ['o', 't', 'q'].map(s => SET.filter(b => b[0] === s));

  const storyArt = () => svg(`${bg('#fff8e8')}<g transform="translate(70 -40)">${pile()}</g>${squirrel(110, 470, .7, false, false)}${tx(450, 390, '우리 둘 정리가 왜 달라?', 44, '#c22a30')}`, '흩어진 단추와 다람이');
  const pileArt = () => svg(`${bg('#fff8e8')}${pile()}`, '여러 가지 단추');
  const knowArt = () => svg(`${bg('#eaf6ff')}${pile()}${tx(400, 440, '빨간 단추는 몇 개?', 48)}`, '여러 색 단추 아홉 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 90, '색깔로 나눌 때 · 모양으로 나눌 때', 42)}${pile()}${tx(400, 440, '상자에 담기는 수가 같을까?', 44)}`, '단추 아홉 개');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 48, '색깔로', 40, '#c2410c')}${trays(byColor, ['빨강', '파랑', '노랑'], 62)}${tx(400, 278, '모양으로', 40, '#1d5b8f')}${trays(byShape, ['동그라미', '세모', '네모'], 292)}`, '색깔로 나누면 네 개 세 개 두 개, 모양으로 나누면 세 개씩');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    glance: { btn: '👀 눈으로 휙 보기', name: '눈으로 휙 보기', ok: false, result: '헷갈려요', note: '섞여 있으면 어느 색이 많은지 알기 어려워요', art: () => sheet(`${pile()}${tx(400, 440, '빨강? 파랑? 잘 모르겠는데…', 44, '#c22a30')}`, '섞인 단추를 눈으로 봐요') },
    random: { btn: '🎲 아무거나 골라 세기', name: '아무 데서나 세기', ok: false, result: '틀리기 쉬워요', note: '센 것을 또 세거나 빠뜨릴 수 있어요', art: () => sheet(`${pile()}${[1, 3, 2].map((t, i) => tx(SPOTS[[0, 3, 5][i]][0], SPOTS[[0, 3, 5][i]][1] - 46, t, 40, '#c22a30')).join('')}${tx(400, 440, '이건 세었나? 안 세었나?', 44, '#c22a30')}`, '아무 데서나 세다가 헷갈려요') },
    gather: { btn: '🧺 색깔끼리 모아 놓기', name: '색깔끼리 모아 놓기', ok: true, result: '알 수 있어요', note: '빨강 4, 파랑 3, 노랑 2', art: () => sheet(`${tx(400, 100, '색깔끼리 모았어요', 46, '#1d5b8f')}${trays(byColor, ['빨강', '파랑', '노랑'], 180)}${tx(400, 430, '빨강이 가장 많아요', 48, '#c2410c')}`, '색깔별로 모은 단추') },
    mark: { btn: '✔️ 표시하며 세기', name: '하나씩 표시하며 세기', ok: true, result: '알 수 있어요', note: '센 것에 표시하면 두 번 세지 않아요', art: () => sheet(`${pile()}${SET.map((b, i) => b[1] === 'r' ? `<path d="M${SPOTS[i][0] + 8} ${SPOTS[i][1] - 34} l14 16 l28 -34" fill="none" stroke="#16a34a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>` : '').join('')}${tx(400, 440, '빨강 ✔ 4개', 52, '#1c6b33')}`, '빨간 단추에 표시하며 세기') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '분명한 기준', 52) + tx(220, 180, '색깔 ✅', 56, '#1c6b33') + tx(580, 180, '예쁜 것 ❌', 56, '#c22a30') + tx(220, 260, '구멍의 수 ✅', 56, '#1c6b33') + tx(580, 260, '좋은 것 ❌', 56, '#c22a30') + tx(400, 400, '누가 나누어도 결과가 같아야 해요', 44, '#51708f');
    else if (i === 1) s += tx(400, 48, '색깔로', 40, '#c2410c') + trays(byColor, ['빨강', '파랑', '노랑'], 62) + tx(400, 278, '모양으로', 40, '#1d5b8f') + trays(byShape, ['동그라미', '세모', '네모'], 292);
    else if (i === 2) s += tx(400, 80, '센 수를 표로', 50) + [['색깔', '빨강', '파랑', '노랑'], ['단추 수', '4', '3', '2']].map((r, a) => r.map((v, b) => `<rect x="${90 + b * 155}" y="${150 + a * 100}" width="155" height="100" fill="${a === 0 || b === 0 ? '#fde68a' : '#fff'}" stroke="#b7791f" stroke-width="4"/>${tx(167 + b * 155, 215 + a * 100, v, b === 0 ? 34 : 44, '#1d3b57', 'middle', false)}`).join('')).join('') + tx(400, 430, '모두 9개', 48, '#c2410c');
    else s += tx(400, 80, '분류하면 알 수 있어요', 50) + trays(byColor, ['빨강', '파랑', '노랑'], 170) + tx(400, 420, '가장 많은 색, 가장 적은 색', 46, '#1d5b8f');
    return svg(s, '단추를 분류하는 그림');
  }

  /* 기존 실험(세 가지 기준)이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mvis:has(.m215-log)>div{gap:6px!important;margin:auto}.mw-art .mvis:has(.m215-log) button[data-k]{min-height:40px!important;font-size:16px!important;padding:4px 10px!important}.mw-art .mvis .m215-log{gap:5px!important}.mw-art .mvis .m215-log>div{padding:4px 8px!important;gap:3px!important}.mw-art .mvis .m215-log b{font-size:14px!important;line-height:1.1}.mw-art .mvis:has(.m215-log)>div>div:first-child svg{width:36px!important;height:36px!important}.mw-art .mvis .m215-log svg{width:23px!important;height:23px!important}.mw-art .mvis .m215-log span{padding-top:1px!important;padding-bottom:1px!important;font-size:15px!important}.mw-art .mvis .m215-log>div>div{line-height:1}` }));

  MFLOW.add({
    id: 'm215', icon: '🧺', title: '둘이 나눠도 똑같으려면?',
    story: {
      art: storyArt,
      text: '{name}, 다람이와 동생이 단추를 <em>따로따로</em> 정리했는데 두 상자가 <em>달라졌어요</em>.',
      sub: '둘 다 열심히 했는데 왜 다를까요?',
    },
    think: { art: pileArt, q: '둘이 나눠도 <em>똑같이</em> 되려면 어떻게 정해야 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['예쁜 것끼리 모아요', '누가 봐도 같은 것으로 정해요', '좋아하는 것끼리 모아요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 세어 보기! <em>빨간 단추</em>는 몇 개일까?', ['3개', '4개', '5개'], '4개', ['모양은 달라도 색이 빨강이면 세요.'], '맞아요! 빨간 단추는 <em>4개</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>달라져요!</em> 색깔로는 4, 3, 2개, 모양으로는 3, 3, 3개예요.', P.pick === '달라질 수 있어요' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('세는 방법 견주기 ▶'); return; }
      env.art_(predArt());
      env.say('같은 단추를 <em>색깔</em>로 나눌 때와 <em>모양</em>으로 나눌 때, 상자에 담기는 수는 같을까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['똑같아요', '달라질 수 있어요', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['단추가 같은 단추라서', '모으는 기준이 달라서', '빨간색이 많아 보여서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🧺 두 가지로 나눠 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('세는 방법 견주기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(pileArt());
      const head = env.say('<em>어느 색</em> 단추가 가장 많은지 알아내려면? <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>모으거나 표시하면</em> 왜 잘 셀 수 있을까?', ['빠뜨리거나 두 번 세지 않아서', '단추가 늘어나서', '단추가 예뻐져서'], '빠뜨리거나 두 번 세지 않아서',
          ['아무 데서나 셀 때 무엇이 헷갈렸나요?'],
          '발견했어요! <em>기준을 정해 나누면</em> 빠짐없이 셀 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '두 친구를 떠올려 봐요', 46)}${pile()}`, '단추 아홉 개'),
    concept,
    cards: [
      { t: '분류할 때는 <em>누가 나누어도 같은</em> 분명한 기준을 정해요.' },
      { t: '<em>기준이 다르면</em> 나눈 결과도 달라져요.' },
      { t: '분류한 뒤 <em>세어서 표</em>로 적으면 한눈에 보여요.' },
      { t: '분류하면 <em>가장 많은 것, 적은 것</em>을 말할 수 있어요.' },
    ],
    practice: [u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3), u => u.boss(0)],
    now: { art: pileArt, q: '이제 다람이에게 <em>둘이 똑같이 나누는 방법</em>을 알려 줄까?', sub: '왜 그렇게 해야 하는지도 말해 봐요.', picks: ['예쁜 것끼리 모으면 돼', '누가 봐도 같은 기준을 정하면 돼', '아무렇게나 나누면 돼', '아직 잘 모르겠어요'] },
    wonder: ['기준을 두 가지 함께 쓸 수 있을까?', '우리 집 물건은 어떻게 나눌까?', '도서관 책은 어떻게 나눠 놓을까?', '지금은 없어요'],
    names: { count: '빨간 단추 세기', same: '모아 세면 좋은 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>색깔·모양으로 나눈 수가 같을지 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>단추 세는 방법, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 빨래를 함께 나누며 “어떤 기준으로 나눴어?” 묻기',
      '장난감을 두 번, 서로 다른 기준으로 나눠 보기',
      '“예쁜 것”처럼 사람마다 다른 기준을 함께 찾아보기',
    ],
    notes: [
      '다람이의 단추는 이야기예요.',
      '교육과정: 2학년 1학기 「분류하기」(분명한 기준 정해 분류, 분류하여 세기, 결과 말하기).',
    ],
  });
}

/* =========================================================
   2-1-6 곱셈: 하나씩 세지 않으려면?
   ========================================================= */
{
  /* 접시: 가운데 x, 바닥 y. 도토리 n개(최대 5) */
  const plate = (x, y, n, k = 1) => {
    const POS = [[], [[0, -34]], [[-20, -34], [20, -34]], [[-30, -30], [0, -46], [30, -30]], [[-22, -30], [22, -30], [-22, -66], [22, -66]], [[-34, -30], [0, -30], [34, -30], [-17, -66], [17, -66]]];
    return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-64-20 C-60 6-40 10 0 10 C40 10 60 6 64-20Z" fill="#fff" stroke="#7a8ba0" stroke-width="5" stroke-linejoin="round"/><ellipse cx="0" cy="-20" rx="64" ry="13" fill="#eef2f7" stroke="#7a8ba0" stroke-width="5"/>${POS[n].map(([a, b]) => acorn(a, b, .46)).join('')}</g>`;
  };
  const row = (count, n, y, k = 1, x0 = 400, gap = 140) => Array.from({ length: count }, (_, i) => plate(x0 + (i - (count - 1) / 2) * gap, y, n, k)).join('');
  const SC = [[90, 150], [180, 120], [265, 170], [350, 125], [440, 165], [535, 120], [625, 170], [710, 135], [130, 235], [225, 260], [320, 225], [400, 270], [485, 230], [575, 265], [665, 235], [95, 320], [180, 350], [275, 315], [365, 355], [455, 320], [540, 360], [630, 325], [715, 355], [320, 400]];
  const scatter = () => SC.map(([x, y], i) => acorn(x, y, .52, (i * 47) % 70 - 35)).join('');
  const eight = (label) => `${row(4, 3, 215, .95, 400, 160)}${row(4, 3, 345, .95, 400, 160)}${label || ''}`;

  const storyArt = () => svg(`${bg('#fff8e8')}<g transform="translate(120 20) scale(.85)">${scatter()}</g>${squirrel(105, 470, .72, false, false)}${tx(470, 455, '하나, 둘, 셋… 어디까지 셌지?', 40, '#c22a30')}`, '흩어진 도토리를 세는 다람이');
  const pileArt = () => svg(`${bg('#fff8e8')}${scatter()}`, '흩어진 도토리 스물네 개');
  const knowArt = () => svg(`${bg('#eaf6ff')}${row(3, 2, 300, 1.2, 400, 200)}${tx(400, 110, '2 + 2 + 2', 70)}`, '두 개씩 담긴 접시 세 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '4개씩 담긴 접시 5개', 48)}${row(5, 4, 300, 1.05)}`, '도토리가 네 개씩 담긴 접시 다섯 개');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 90, '4씩 뛰어 세기', 46)}${row(5, 4, 260, 1.05)}${[4, 8, 12, 16, 20].map((v, i) => tx(400 + (i - 2) * 140, 340, v, 46, '#c2410c')).join('')}${tx(400, 440, '4 + 4 + 4 + 4 + 4 = 20', 52, '#1d5b8f')}`, '네 개씩 다섯 번 더해 스무 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    one: { btn: '☝️ 하나씩 세기', name: '하나씩 세기', ok: true, result: '알 수 있어요', note: '그런데 스물네 번을 세야 해요', art: () => sheet(`${tx(400, 90, '1, 2, 3, 4, 5, 6, …', 50, '#1d5b8f')}${eight()}${tx(400, 440, '세다가 잊기 쉬워요', 44)}`, '하나씩 세기') },
    add: { btn: '➕ 3 + 8 하기', name: '3 + 8 하기', ok: false, result: '안 맞아요', note: '접시 수와 도토리 수를 더하면 안 돼요', art: () => sheet(`${tx(400, 90, '3 + 8 = 11?', 56, '#c22a30')}${eight()}${tx(400, 440, '11개보다 훨씬 많은데?', 44, '#c22a30')}`, '더하기를 잘못 한 그림') },
    jump: { btn: '🦘 3씩 뛰어 세기', name: '3씩 뛰어 세기', ok: true, result: '알 수 있어요', note: '3, 6, 9, 12, 15, 18, 21, 24', art: () => sheet(`${tx(400, 80, '3, 6, 9, 12, 15, 18, 21, 24', 44, '#1d5b8f')}${eight()}${[3, 6, 9, 12].map((v, i) => tx(400 + (i - 1.5) * 160, 262, v, 34, '#c2410c')).join('')}${[15, 18, 21, 24].map((v, i) => tx(400 + (i - 1.5) * 160, 392, v, 34, '#c2410c')).join('')}`, '세 개씩 뛰어 세기') },
    times: { btn: '✖️ 3의 8배로 쓰기', name: '3의 8배, 3 × 8로 쓰기', ok: true, result: '짧게 쓸 수 있어요', note: '3 + 3 + … + 3 (8번)을 3 × 8로!', art: () => sheet(`${tx(400, 80, '3 × 8 = 24', 66, '#c2410c')}${eight()}${tx(400, 440, '3씩 8묶음 = 3의 8배', 46, '#1d5b8f')}`, '세 개씩 여덟 접시') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 80, '똑같은 수로 묶기', 50) + row(4, 3, 290, 1.1, 400, 165) + tx(400, 420, '3씩 4묶음', 56, '#c2410c');
    else if (i === 1) s += tx(400, 80, '몇의 몇 배', 50) + plate(170, 260, 3, 1.1) + row(3, 3, 260, 1.1, 540, 150) + tx(170, 340, '3', 56) + tx(540, 340, '3의 3배', 56, '#c2410c') + tx(400, 440, '똑같은 묶음이 3개', 42, '#51708f');
    else if (i === 2) s += tx(400, 80, '곱셈식', 52) + tx(400, 220, '3 + 3 + 3 + 3', 76) + tx(400, 320, '↓', 56, '#51708f') + tx(400, 420, '3 × 4 = 12', 86, '#c2410c');
    else s += tx(400, 70, '묶는 방법이 달라도 전체는 같아요', 40) + row(4, 3, 240, .9, 400, 135) + row(3, 4, 390, .9, 400, 135) + tx(400, 462, '3 × 4 = 12, 4 × 3 = 12', 40, '#1d5b8f');
    return svg(s, '곱셈의 뜻을 보여 주는 그림');
  }

  /* 기존 실험(네 가지로 묶기)이 그림 칸에 다 들어오게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mvis:has(.m216-log)>div{gap:6px!important;margin:auto}.mw-art .mvis:has(.m216-log)>div>div:first-child{font-size:22px!important}.mw-art .mvis:has(.m216-log) button[data-a]{min-height:42px!important;font-size:17px!important;padding:4px 10px!important}.mw-art .mvis .m216-log{display:grid!important;grid-template-columns:1fr 1fr;gap:6px!important;align-items:start}.mw-art .mvis .m216-log>div{padding:4px!important}.mw-art .mvis .m216-log>div>div:first-child{font-size:16px!important;margin-bottom:2px!important}.mw-art .mvis .m216-log>div>div+div{gap:3px!important}.mw-art .mvis .m216-log span{font-size:13px!important;padding:2px 3px!important}` }));

  MFLOW.add({
    id: 'm216', icon: '✖️', title: '하나씩 세지 않으려면?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 도토리를 <em>하나씩</em> 세다가 자꾸 <em>잊어버려요</em>.',
      sub: '더 빠르고 안 헷갈리는 방법이 있을까요?',
    },
    think: { art: pileArt, q: '많은 도토리를 <em>빠르고 정확하게</em> 세려면 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 천천히 세요', '똑같은 수만큼 묶어 세요', '눈으로 어림해요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>2 + 2 + 2</em>는 얼마일까?', ['5', '6', '8'], '6', ['둘, 넷 하고 뛰어 세어 봐요.'], '맞아요! <em>2씩 3번</em>은 6이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>20개</em>! 4를 <em>5번</em> 더한 수예요.', P.pick === '20개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('더 많은 접시 세기 ▶'); return; }
      env.art_(predArt());
      env.say('<em>4개씩</em> 담긴 접시가 <em>5개</em>예요. 도토리는 모두 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['9개', '20개', '45개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['4를 5번 더했어요', '4와 5를 더했어요', '4와 5를 나란히 붙였어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🦘 접시를 짚으며 뛰어 세기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('더 많은 접시 세기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 90, '3개씩, 접시 8개', 52)}${eight()}`, '세 개씩 담긴 접시 여덟 개'));
      const head = env.say('<em>3개씩</em> 담긴 접시 <em>8개</em>! 세는 방법 <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>3 × 8</em>은 무슨 뜻일까?', ['3을 8번 더한 것', '3에 8을 한 번 더한 것', '3과 8을 나란히 쓴 것'], '3을 8번 더한 것',
          ['접시 하나에 몇 개, 접시는 몇 개였나요?'],
          '발견했어요! 똑같은 수를 여러 번 더할 때 <em>곱셈</em>으로 짧게 써요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '접시를 떠올려 봐요', 48)}${row(4, 3, 290, 1.1, 400, 165)}`, '접시 네 개'),
    concept,
    cards: [
      { t: '똑같은 수만큼 <em>묶어서</em> 세면 빠르고 덜 헷갈려요.' },
      { t: '3씩 4묶음은 <em>3의 4배</em>라고 해요.', say: '삼씩 네 묶음은 삼의 네 배라고 해요.' },
      { t: '3 + 3 + 3 + 3은 <em>3 × 4</em>라고 짧게 써요.', say: '삼 더하기 삼 더하기 삼 더하기 삼은 삼 곱하기 사라고 짧게 써요.' },
      { t: '묶는 방법이 달라도 <em>전체 수는 같아요</em>.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: pileArt, q: '이제 다람이에게 <em>빠르게 세는 방법</em>을 알려 줄까?', sub: '곱셈이 무슨 뜻인지도 말해 봐요.', picks: ['하나씩 더 천천히 세면 돼', '똑같이 묶어서 뛰어 세면 돼', '두 수를 더하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['10씩 묶으면 어떻게 될까?', '우리 집에서 똑같이 묶인 것은 뭘까?', '곱셈을 외우면 무엇이 좋을까?', '지금은 없어요'],
    names: { count: '같은 수 더하기', same: '곱셈의 뜻' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>4개씩 접시 5개의 수 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>3개씩 접시 8개, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 양말·계란판처럼 똑같이 묶인 것 뛰어 세기',
      '“3 × 4를 덧셈으로 말해 볼래?” 하고 묻기',
      '외우기 전에 그림으로 묶음을 먼저 그려 보기',
    ],
    notes: [
      '다람이의 도토리와 접시는 이야기예요. 접시에는 모두 똑같은 수를 담았어요.',
      '교육과정: 2학년 1학기 「곱셈」(묶어 세기, 몇의 몇 배, 곱셈식).',
    ],
  });
}

/* =========================================================
   2-2-1 네 자리 수: 100개 상자가 10개가 되면?
   ========================================================= */
{
  /* 1000개 수레: 100개 상자 10개(5 × 2). 왼쪽 위 x,y · 186×104 */
  const mini = (x, y) => `<rect x="${x}" y="${y}" width="32" height="32" rx="4" fill="#d9913d" stroke="#7a4a16" stroke-width="3"/><path d="M${x + 4} ${y + 11} H${x + 28} M${x + 4} ${y + 21} H${x + 28} M${x + 11} ${y + 4} V${y + 28} M${x + 21} ${y + 4} V${y + 28}" stroke="#fdf0d5" stroke-width="2.5"/>`;
  const cart = (x, y) => `<g transform="translate(${x} ${y})"><rect width="186" height="86" rx="10" fill="#fdf0d5" stroke="#8a5a2b" stroke-width="6"/>${Array.from({ length: 10 }, (_, i) => mini(9 + (i % 5) * 35, 9 + Math.floor(i / 5) * 36)).join('')}<circle cx="34" cy="96" r="13" fill="#5b6b7d" stroke="#33404e" stroke-width="4"/><circle cx="152" cy="96" r="13" fill="#5b6b7d" stroke="#33404e" stroke-width="4"/></g>`;
  const box100 = (x, y) => `<g transform="translate(${x} ${y}) scale(.62)">${crate(0, 0)}</g>`;
  const boxes = (n, y, x0 = 400, gap = 112) => Array.from({ length: n }, (_, i) => box100(x0 + (i - n / 2) * gap + 6, y)).join('');
  /* 수레 2 · 상자 3 · 낱개 5 */
  const goods = () => `${cart(20, 160)}${cart(220, 160)}${[0, 1, 2].map(i => box100(426 + i * 108, 170)).join('')}${[0, 1, 2, 3, 4].map(i => acorn(752, 176 + i * 25, .3)).join('')}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${boxes(5, 150)}${boxes(5, 265)}${squirrel(115, 470, .6, false, false)}${tx(440, 440, '100개 상자가 또 이렇게나!', 42, '#c22a30')}`, '100개씩 든 상자 열 개');
  const pileArt = () => svg(`${bg('#fff8e8')}${boxes(5, 140)}${boxes(5, 270)}`, '100개 상자 열 개');
  const knowArt = () => svg(`${bg('#eaf6ff')}${tx(400, 110, '100개 상자 3개', 50)}${boxes(3, 210, 400, 150)}`, '100개 상자 세 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 80, '100개 상자 10개', 48)}${boxes(5, 130)}${boxes(5, 245)}${tx(400, 440, '모두 몇 개?', 46)}`, '100개 상자 열 개');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 80, '상자 10개를 수레 하나에', 44)}<g transform="translate(214 130) scale(2)">${cart(0, 0)}</g>${tx(400, 440, '1000 (천)', 76, '#c2410c')}`, '100개 상자 열 개를 실은 수레 한 대');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const slots = (names, vals) => names.map((n, i) => { const x = 400 + (i - (names.length - 1) / 2) * 130; return `<rect x="${x - 56}" y="300" width="112" height="120" rx="14" fill="#fff" stroke="#1d5b8f" stroke-width="5"/>${tx(x, 340, n, 32, '#51708f')}${tx(x, 404, vals[i], 62, '#1d3b57')}`; }).join('');
  const PL = {
    add: { btn: '➕ 개수끼리 더하기', name: '2 + 3 + 5 더하기', ok: false, result: '안 맞아요', note: '수레, 상자, 낱개는 담긴 수가 달라요', art: () => sheet(`${tx(400, 90, '2 + 3 + 5 = 10?', 56, '#c22a30')}${goods()}${tx(400, 420, '수레 하나만 1000개인데?', 46, '#c22a30')}`, '개수끼리 더한 그림') },
    skip0: { btn: '✂️ 있는 것만 쓰기', name: '있는 것만 235로 쓰기', ok: false, result: '다른 수가 돼요', note: '235는 상자 2개, 봉지 3개, 낱개 5개예요', art: () => sheet(`${tx(400, 90, '235?', 66, '#c22a30')}${goods()}${tx(400, 420, '235는 이백삼십오예요', 46, '#c22a30')}`, '0을 빼고 쓴 수') },
    jump: { btn: '🦘 뛰어 세기', name: '1000, 100, 1씩 뛰어 세기', ok: true, result: '알 수 있어요', note: '1000, 2000, 2100, 2200, 2300, 2301 …', art: () => sheet(`${tx(400, 90, '1000, 2000, 2100, 2200, 2300…', 42, '#1d5b8f')}${goods()}${tx(400, 420, '2300, 2301, …, 2305', 50, '#c2410c')}`, '뛰어 세기') },
    place: { btn: '🔢 자리에 쓰기', name: '천·백·십·일 자리에 쓰기', ok: true, result: '금방 알 수 있어요', note: '십의 자리에 0을 써서 2305', art: () => sheet(`${tx(400, 90, '2305 (이천삼백오)', 58, '#c2410c')}${goods()}${slots(['천', '백', '십', '일'], [2, 3, 0, 5])}`, '천의 자리 이, 백의 자리 삼, 십의 자리 영, 일의 자리 오') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '100이 10개면 1000', 48) + `<g transform="translate(214 130) scale(2)">${cart(0, 0)}</g>` + tx(400, 440, '1000, 천', 66, '#c2410c');
    else if (i === 1) s += tx(400, 70, '자리마다 뜻이 달라요', 48) + [['3', '천의 자리', '3000', 130], ['3', '백의 자리', '300', 310], ['3', '십의 자리', '30', 490], ['3', '일의 자리', '3', 670]].map(([d, n, v, x]) => tx(x, 210, d, 120, '#1d3b57') + tx(x, 290, n, 34, '#51708f') + tx(x, 370, v, 56, '#c2410c')).join('') + tx(400, 450, '3333 = 3000 + 300 + 30 + 3', 46, '#1d5b8f');
    else if (i === 2) s += tx(400, 70, '0은 빈자리를 지켜요', 48) + tx(230, 230, '2305', 120, '#1d3b57') + tx(580, 230, '235', 120, '#1d3b57') + tx(230, 330, '이천삼백오', 44, '#51708f') + tx(580, 330, '이백삼십오', 44, '#51708f') + tx(400, 440, '0 하나로 아주 다른 수가 돼요', 46, '#c2410c');
    else s += tx(400, 70, '천의 자리부터 견주어요', 48) + tx(190, 230, '4012', 120, '#1d3b57') + tx(400, 220, '>', 100, '#c2410c') + tx(615, 230, '3998', 120, '#1d3b57') + tx(400, 360, '천의 자리: 4와 3', 50, '#1d5b8f') + tx(400, 440, '뒤의 숫자가 커도 상관없어요', 40, '#51708f');
    return svg(s, '네 자리 수를 보여 주는 그림');
  }

  MFLOW.add({
    id: 'm221', icon: '💰', title: '100이 10개가 되면?',
    story: {
      art: storyArt,
      text: '{name}, 다람이의 <em>100개 상자</em>가 자꾸 늘어서 <em>10개</em>가 됐어요.',
      sub: '백, 이백, 삼백 … 구백 다음은 뭐라고 셀까요?',
    },
    think: { art: pileArt, q: '상자가 <em>10개</em>가 되면 어떻게 하면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 다시 세요', '상자를 그대로 늘어놓아요', '10개를 더 큰 것에 모아요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>100개 상자 3개</em>는 모두 몇 개일까?', ['103', '300', '3000'], '300', ['백, 이백 하고 세어 봐요.'], '맞아요! <em>100이 3개</em>면 300이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>1000</em>개! 100이 10개 모이면 <em>천</em>이에요.', P.pick === '1000개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('더 큰 수 알아보기 ▶'); return; }
      env.art_(predArt());
      env.say('<em>100개 상자 10개</em>에는 도토리가 모두 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['110개', '900개', '1000개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['100, 200, 300 … 하고 세어 봤어요', '100에 10을 더했어요', '아주 많아 보여서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🛒 수레 하나에 모아 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('더 큰 수 알아보기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 100, '모두 몇 개?', 56)}${goods()}${tx(400, 400, '수레 2 · 상자 3 · 낱개 5', 46)}`, '수레 두 대, 상자 세 개, 낱개 다섯 개'));
      const head = env.say('<em>1000개 수레</em> 2대, <em>100개 상자</em> 3개, 낱개 5개! <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '2305에서 <em>십의 자리 0</em>은 왜 써야 할까?', ['빈자리를 지켜야 해서', '숫자가 많으면 멋져서', '0은 읽지 않으니까 빼도 돼서'], '빈자리를 지켜야 해서',
          ['0을 빼고 쓰면 어떤 수가 됐나요?'],
          '발견했어요! <em>0</em>이 있어야 다른 숫자들이 제자리에 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '네 자리를 떠올려 봐요', 48)}${tx(400, 280, '3 3 3 3', 130)}`, '숫자 삼 네 개'),
    concept,
    cards: [
      { t: '100이 10개 모이면 <em>1000</em>, 천이라고 읽어요.', say: '백이 열 개 모이면 천이라고 읽어요.' },
      { t: '3333의 3은 자리마다 <em>3000, 300, 30, 3</em>을 뜻해요.', say: '삼천삼백삼십삼의 삼은 자리마다 삼천, 삼백, 삼십, 삼을 뜻해요.' },
      { t: '비어 있는 자리에는 <em>0</em>을 써서 자리를 지켜요.', say: '비어 있는 자리에는 영을 써서 자리를 지켜요.' },
      { t: '수를 견줄 때는 <em>천의 자리</em>부터 차례로 봐요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: pileArt, q: '이제 다람이에게 <em>아주 큰 수를 세고 쓰는 방법</em>을 알려 줄까?', sub: '0은 왜 쓰는지도 말해 봐요.', picks: ['하나씩 다 세면 돼', '10개씩 모으고 자리에 나누어 쓰면 돼', '개수끼리 더하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['1000이 10개면 뭐라고 부를까?', '우리 동네에는 몇 명이 살까?', '별은 몇 개나 될까?', '지금은 없어요'],
    names: { count: '100씩 세기', same: '0을 쓰는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>100개 상자 10개의 수 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>수레 2·상자 3·낱개 5, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 영수증의 네 자리 금액을 함께 읽기',
      '“2305와 235는 뭐가 달라?” 하고 묻기',
      '어려워하면 「세 자리 수」 방을 먼저 다시 해 보기',
    ],
    notes: [
      '다람이의 상자와 수레는 이야기예요.',
      '교육과정: 2학년 2학기 「네 자리 수」(1000, 몇천, 자릿값, 뛰어 세기, 크기 비교).',
    ],
  });
}

/* =========================================================
   2-2-2 곱셈구구: 외우지 못한 곱은 어떻게 알까?
   ========================================================= */
{
  /* 경단 3개 꼬치: 왼쪽 위 x,y · 40×150 */
  const skew = (x, y) => `<path d="M${x + 20} ${y} V${y + 150}" stroke="#a9713c" stroke-width="7" stroke-linecap="round"/>${['#f7a8c4', '#fff6e6', '#a8d672'].map((c, i) => `<circle cx="${x + 20}" cy="${y + 26 + i * 40}" r="20" fill="${c}" stroke="#8a5a2b" stroke-width="3"/><path d="M${x + 9} ${y + 20 + i * 40} q5 -9 14 -9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')}`;
  const skews = (n, y, gap = 90) => Array.from({ length: n }, (_, i) => skew(400 + (i - n / 2) * gap + gap / 2 - 20, y)).join('');
  /* 점 배열: rows줄, 한 줄에 7개. color(r) 로 줄 색 */
  const dots = (cx, y, rows, cols, color, gap = 42) => Array.from({ length: rows * cols }, (_, k) => { const r = Math.floor(k / cols), c = k % cols; return `<circle cx="${cx + (c - (cols - 1) / 2) * gap}" cy="${y + r * gap}" r="15" fill="${color(r, c)}" stroke="#5b3a16" stroke-width="2.5"/>`; }).join('');
  const one = '#e39a3b', two = '#3b82c4';

  const storyArt = () => svg(`${bg('#fff8e8')}${tx(400, 76, '다람이네 경단 가게', 46)}${skews(6, 130)}${squirrel(115, 470, .6, false, false)}${tx(440, 400, '“몇 개를 팔았더라?”', 44, '#c22a30')}`, '경단 가게의 꼬치 여섯 개');
  const shopArt = () => svg(`${bg('#fff8e8')}${tx(400, 80, '꼬치 하나에 경단 3개', 46)}${skews(8, 150, 84)}`, '경단 꼬치 여러 개');
  const knowArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '경단 꼬치 2개', 52)}${skews(2, 190, 130)}`, '경단 꼬치 두 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '경단 꼬치 4개', 52)}${skews(4, 180, 120)}${tx(400, 430, '모두 몇 개?', 46)}`, '경단 꼬치 네 개');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 80, '3개씩 4꼬치', 52)}${skews(4, 140, 120)}${tx(400, 370, '3 + 3 + 3 + 3 = 12', 52, '#1d5b8f')}${tx(400, 450, '3 × 4 = 12', 68, '#c2410c')}`, '삼 곱하기 사는 십이');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    add: { btn: '➕ 6과 7 더하기', name: '6 + 7 더하기', ok: false, result: '안 맞아요', note: '7개씩 2줄만 돼도 벌써 14개예요', art: () => sheet(`${tx(400, 76, '6 + 7 = 13?', 58, '#c22a30')}${dots(400, 140, 6, 7, () => one)}${tx(400, 440, '점이 13개보다 훨씬 많아요', 42, '#c22a30')}`, '여섯과 일곱을 더한 것') },
    count: { btn: '👆 하나씩 세기', name: '하나씩 세기', ok: true, result: '알 수 있어요', note: '42개까지 세야 해서 오래 걸려요', art: () => sheet(`${tx(400, 76, '1, 2, 3, … 42', 56, '#1d5b8f')}${dots(400, 140, 6, 7, () => one)}${tx(400, 440, '맞지만 오래 걸려요', 42, '#1d5b8f')}`, '하나씩 세기') },
    five: { btn: '✂️ 5줄과 1줄', name: '5줄 먼저, 1줄 더', ok: true, result: '알 수 있어요', note: '7 × 5 = 35, 35 + 7 = 42', art: () => sheet(`${tx(400, 76, '35 + 7 = 42', 58, '#c2410c')}${dots(400, 134, 5, 7, () => one)}${dots(400, 366, 1, 7, () => two)}${tx(400, 446, '7 × 5 와 7 × 1', 42, '#1d5b8f')}`, '다섯 줄과 한 줄') },
    half: { btn: '✂️ 3줄과 3줄', name: '3줄씩 똑같이 나누기', ok: true, result: '알 수 있어요', note: '7 × 3 = 21, 21 + 21 = 42', art: () => sheet(`${tx(400, 76, '21 + 21 = 42', 58, '#c2410c')}${dots(400, 130, 3, 7, () => one)}${dots(400, 282, 3, 7, () => two)}${tx(400, 446, '7 × 3 이 두 번', 42, '#1d5b8f')}`, '세 줄과 세 줄') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '같은 수를 여러 번 더하기', 46) + skews(4, 120, 120) + tx(400, 350, '3 + 3 + 3 + 3', 56, '#1d5b8f') + tx(400, 440, '3 × 4 = 12', 68, '#c2410c');
    else if (i === 1) s += tx(400, 70, '3단은 3씩 커져요', 48) + [1, 2, 3, 4, 5, 6].map(k => { const x = 80 + (k - 1) * 128; return `<rect x="${x - 54}" y="${330 - k * 36}" width="108" height="${k * 36}" rx="10" fill="#f7c36b" stroke="#8a5a2b" stroke-width="4"/>` + tx(x, 314 - k * 36, String(k * 3), 42, '#c2410c') + tx(x, 390, '3×' + k, 36, '#1d3b57'); }).join('') + tx(400, 460, '한 번 더하면 3이 늘어요', 44, '#1d5b8f');
    else if (i === 2) s += tx(400, 70, '곱하는 순서를 바꿔도 같아요', 44) + dots(215, 160, 3, 4, () => one, 52) + dots(590, 134, 4, 3, () => two, 52) + tx(215, 370, '4 × 3 = 12', 48, '#1d3b57') + tx(590, 370, '3 × 4 = 12', 48, '#1d3b57') + tx(400, 450, '돌려 놓아도 점의 수는 같아요', 42, '#c2410c');
    else {
      const plate = (x, fill) => `<ellipse cx="${x}" cy="190" rx="62" ry="22" fill="#fff" stroke="#5b6b7d" stroke-width="5"/>${fill ? `<circle cx="${x}" cy="166" r="24" fill="#f7a8c4" stroke="#8a5a2b" stroke-width="3"/>` : ''}`;
      s += tx(400, 70, '1과 0의 곱', 48) + [145, 315, 485, 655].map(x => plate(x, true)).join('') + tx(400, 262, '1 × 4 = 4', 48, '#1d3b57') + `<g transform="translate(0 150)">${[145, 315, 485, 655].map(x => plate(x, false)).join('')}</g>` + tx(400, 432, '0 × 4 = 0', 48, '#c2410c');
    }
    return svg(s, '곱셈구구를 보여 주는 그림');
  }

  const css = document.createElement('style');
  css.textContent = '.mw-art .mvis:has(.m222-s){gap:10px}.mw-art .m222-s{font-size:40px!important}.mw-art .m222-l{font-size:24px}';
  document.head.appendChild(css);

  MFLOW.add({
    id: 'm222', icon: '✖️', title: '못 외운 곱은 어떻게?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 <em>경단 가게</em>를 열었어요. 꼬치 하나에 경단이 <em>3개</em>!',
      sub: '손님이 꼬치를 잔뜩 사 갔어요. 하나씩 세다가는 밤이 되겠어요.',
    },
    think: { art: shopArt, q: '똑같이 <em>3개씩</em> 있는 것을 <em>빨리</em> 알려면?', sub: '맞고 틀린 것은 없어요.', picks: ['하나씩 다 세요', '3씩 뛰어 세요', '앞에서 센 수를 다시 써요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>꼬치 2개</em>에는 경단이 모두 몇 개?', ['5개', '6개', '32개'], '6개', ['3개와 3개를 모아 봐요.'], '맞아요! 3 + 3 = <em>6</em>이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>12개</em>! 3씩 4번이라 <em>3 × 4 = 12</em>예요.', P.pick === '12개' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('어려운 곱에 도전 ▶'); return; }
      env.art_(predArt());
      env.say('<em>꼬치 4개</em>에는 경단이 모두 몇 개일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['7개', '12개', '34개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['3씩 4번 더해 봤어요', '3과 4를 더했어요', '하나씩 세어 봤어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🍡 3씩 더해 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('어려운 곱에 도전 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 76, '7개씩 6줄', 56)}${dots(400, 140, 6, 7, () => one)}${tx(400, 440, '7 × 6 = ?', 56, '#c2410c')}`, '일곱 개씩 여섯 줄'));
      const head = env.say('이번엔 <em>7개씩 6줄</em>! 아직 못 외운 곱이에요. <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>빠르게</em> 알아낸 두 방법의 <em>비슷한 점</em>은?', ['아는 곱으로 나누어 더했어요', '두 수를 그냥 더했어요', '점을 하나씩 다 셌어요'], '아는 곱으로 나누어 더했어요',
          ['5줄과 1줄, 3줄과 3줄에서 무엇을 했나요?'],
          '발견했어요! <em>아는 곱</em>을 모아서 새 곱을 만들 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 76, '하나를 알면 다음도?', 48)}${skews(7, 150, 92)}${tx(400, 390, '3 × 6 = 18', 58, '#1d5b8f')}${tx(400, 468, '3 × 7 = ?', 58, '#c2410c')}`, '경단 꼬치 일곱 개'),
    concept,
    cards: [
      { t: '<em>3 × 4</em>는 3을 4번 더한 수예요.', say: '삼 곱하기 사는 삼을 네 번 더한 수예요.' },
      { t: '3단은 곱하는 수가 하나 커지면 <em>3씩</em> 커져요.', say: '삼단은 곱하는 수가 하나 커지면 삼씩 커져요.' },
      { t: '<em>4 × 3</em>과 <em>3 × 4</em>는 답이 같아요.', say: '사 곱하기 삼과 삼 곱하기 사는 답이 같아요.' },
      { t: '1에 어떤 수를 곱하면 <em>그 수</em>, 0에 곱하면 <em>0</em>이에요.', say: '일에 어떤 수를 곱하면 그 수가 되고, 영에 곱하면 영이에요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 3), u => u.gen(2, 4), u => u.boss(1)],
    now: { art: shopArt, q: '못 외운 곱이 나오면 다람이에게 <em>어떻게 하라고</em> 알려 줄까?', sub: '아는 곱을 어떻게 쓰는지 말해 봐요.', picks: ['두 수를 더하면 돼', '아는 곱에서 더해 만들면 돼', '하나씩 세는 수밖에 없어', '아직 잘 모르겠어요'] },
    wonder: ['10단은 어떻게 커질까?', '우리 집에서 똑같이 묶인 것은?', '9단에는 어떤 비밀이 있을까?', '지금은 없어요'],
    names: { count: '3씩 더하기', same: '아는 곱 이용하기' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>꼬치 4개의 경단 수 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>7 × 6을 알아본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 달걀판·창문처럼 줄지어 있는 것을 “몇 개씩 몇 줄?” 하고 세기',
      '못 외운 곱은 답을 알려 주기보다 “아는 곱 중에 가까운 게 뭐야?”',
      '구구단은 한 번에 다 외우지 않고 2단, 5단부터 조금씩',
    ],
    notes: [
      '다람이의 가게는 이야기예요.',
      '교육과정: 2학년 2학기 「곱셈구구」(2~9단, 1단, 0의 곱, 곱셈표).',
    ],
  });
}

/* =========================================================
   2-2-3 길이 재기: 긴 길이는 어떻게 말할까?
   ========================================================= */
{
  const K = 2.5, X0 = 112; /* 1 cm = 2.5px */
  /* 줄: x,y 에서 길이 cm */
  const rope = (x, y, cm) => `<path d="M${x} ${y} q${cm * K / 4} -14 ${cm * K / 2} 0 t${cm * K / 2} 0" fill="none" stroke="#a9713c" stroke-width="13" stroke-linecap="round"/><path d="M${x} ${y} q${cm * K / 4} -14 ${cm * K / 2} 0 t${cm * K / 2} 0" fill="none" stroke="#e3b778" stroke-width="4" stroke-dasharray="10 12"/><circle cx="${x}" cy="${y}" r="9" fill="#7a4a16"/><circle cx="${x + cm * K}" cy="${y}" r="9" fill="#7a4a16"/>`;
  const ends = (y1, y2) => `<path d="M${X0} ${y1} V${y2} M${X0 + 230 * K} ${y1} V${y2}" stroke="#c22a30" stroke-width="4" stroke-dasharray="9 8"/>`;
  /* 막대: cm 길이, 10cm 마다 눈금 */
  const stick = (x, y, cm, color) => `<rect x="${x}" y="${y}" width="${cm * K}" height="44" rx="5" fill="${color}" stroke="#5b3a16" stroke-width="4"/>${Array.from({ length: cm / 10 - 1 }, (_, i) => `<path d="M${x + (i + 1) * 25} ${y} v${(i + 1) % 5 ? 13 : 21}" stroke="#5b3a16" stroke-width="3"/>`).join('')}`;
  const sticks = y => stick(X0, y, 100, '#ffd45c') + stick(X0 + 250, y, 100, '#ffd45c') + stick(X0 + 500, y, 30, '#7dc4ee');

  const storyArt = () => svg(`${bg('#fff8e8')}${tx(400, 80, '줄넘기 줄이 얼마나 길까?', 46)}${rope(X0, 210, 230)}${stick(X0, 300, 30, '#7dc4ee')}${tx(X0 + 37, 390, '30 cm 자', 34, '#1d5b8f')}${squirrel(720, 470, .56, false, true)}${tx(330, 455, '“몇 번을 옮겨야 해?”', 42, '#c22a30')}`, '긴 줄넘기 줄과 짧은 자');
  const thinkArt = () => svg(`${bg('#fff8e8')}${tx(400, 90, '긴 줄, 짧은 자', 48)}${rope(X0, 230, 230)}${stick(X0, 320, 30, '#7dc4ee')}`, '긴 줄과 짧은 자');
  const knowArt = () => svg(`${bg('#eaf6ff')}${tx(400, 90, '30 cm 자를 2번 이으면?', 46)}<g transform="translate(400 250) scale(2.2) translate(-400 -250)">${stick(400 - 30 * K, 228, 30, '#7dc4ee')}${stick(400, 228, 30, '#ffd45c')}</g>${tx(318, 180, '한 번', 40, '#1d5b8f')}${tx(482, 180, '두 번', 40, '#a5660f')}`, '자 두 개');
  /* 두 팔을 벌린 아이: 가운데 x. 손끝 x±132 */
  const half = `<path d="M20 236 C48 242 76 248 101 250 L101 265 C76 267 46 264 20 258 Z" fill="#f8cba6" stroke="#b9774c" stroke-width="3"/><path d="M16 232 C32 236 46 241 56 245 L52 266 C40 263 28 261 18 260 Z" fill="#4f8fd0" stroke="#2c5f93" stroke-width="4" stroke-linejoin="round"/><path d="M99 250 C105 247 108 243 111 238 C114 234 119 237 117 242 L114 248 C120 247 127 247 130 249 C134 251 132 256 127 255 L118 255 C125 256 131 258 130 262 C129 265 123 264 116 262 C121 265 124 269 120 271 C116 272 110 268 106 266 C103 267 101 266 99 265 Z" fill="#f8cba6" stroke="#b9774c" stroke-width="3" stroke-linejoin="round"/><path d="M8 405 C8 410 8 415 9 420 C18 424 36 425 40 419 C41 413 32 410 26 405 Z" fill="#c0392b" stroke="#7e2319" stroke-width="3"/>`;
  const kid = (x) => `<g transform="translate(${x} 0)">${half}<g transform="scale(-1 1)">${half}</g><path d="M-26 330 C-27 358 -25 384 -26 407 H-9 C-7 384 -4 362 -2 344 Q0 340 2 344 C4 362 7 384 9 407 H26 C25 384 27 358 26 330 Z" fill="#3d4f68" stroke="#27344a" stroke-width="3"/><path d="M-11 218 C-11 228 -12 234 -14 238 H14 C12 234 11 228 11 218 Z" fill="#f8cba6"/><path d="M-27 233 C-30 270 -31 308 -28 334 C-10 340 10 340 28 334 C31 308 30 270 27 233 C18 228 12 227 9 228 C5 235 -5 235 -9 228 C-12 227 -18 228 -27 233 Z" fill="#4f8fd0" stroke="#2c5f93" stroke-width="4" stroke-linejoin="round"/><path d="M-43 178 C-55 174 -54 198 -41 198 M43 178 C55 174 54 198 41 198" fill="#f8cba6" stroke="#b9774c" stroke-width="3"/><path d="M-43 180 C-45 150 -24 139 0 139 C26 139 45 153 43 182 C42 210 22 226 0 226 C-21 226 -42 209 -43 180 Z" fill="#f8cba6" stroke="#b9774c" stroke-width="3"/><path d="M-45 182 C-52 126 50 122 45 182 C38 172 36 164 33 160 C20 168 4 166 -8 150 C-18 164 -30 166 -36 164 C-40 170 -43 176 -45 182 Z" fill="#4a2f1d"/><path d="M-23 180 q8 -5 15 -1 M8 179 q8 -4 15 1" fill="none" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/><ellipse cx="-15" cy="191" rx="4.5" ry="6" fill="#2b1b10"/><ellipse cx="15" cy="191" rx="4.5" ry="6" fill="#2b1b10"/><path d="M-13 207 C-6 217 6 217 13 207" fill="none" stroke="#8a3b22" stroke-width="4" stroke-linecap="round"/></g>`;
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 66, '100 cm를 1 m라고 해요', 44)}${tx(400, 118, '1 m(미터)는 어느 것과 비슷할까?', 36, '#51708f')}${kid(400)}`, '두 팔을 벌린 어린이');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 76, '1 m = 100 cm', 56, '#c2410c')}${kid(400)}<path d="M268 448 H532 M268 434 V462 M532 434 V462" stroke="#c2410c" stroke-width="6"/>${tx(400, 488, '두 팔을 벌리면 1 m쯤', 34, '#1d5b8f')}`, '두 팔을 벌린 길이는 약 일 미터');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const base = () => `${rope(X0, 150, 230)}${ends(170, 330)}${sticks(240)}`;
  const PL = {
    add: { btn: '➕ 2와 30 더하기', name: '2 + 30 = 32 cm', ok: false, result: '안 맞아요', note: '1 m 막대 2번은 2 cm가 아니라 200 cm예요', art: () => sheet(`${tx(400, 76, '32 cm?', 58, '#c22a30')}${base()}${tx(400, 400, '32 cm는 30 cm 자와 비슷한 길이예요', 40, '#c22a30')}`, '숫자만 더한 것') },
    bit: { btn: '🤏 두 번이랑 조금', name: '“막대 두 번이랑 조금”', ok: false, result: '정확하지 않아요', note: '“조금”이 얼마인지 듣는 사람은 몰라요', art: () => sheet(`${tx(400, 76, '“두 번이랑 조금”', 54, '#c22a30')}${base()}${tx(400, 400, '조금이 10 cm? 50 cm?', 44, '#c22a30')}`, '두 번이랑 조금') },
    cm: { btn: '📏 cm로만 말하기', name: '100 + 100 + 30 = 230 cm', ok: true, result: '알 수 있어요', note: '줄의 길이는 230 cm', art: () => sheet(`${tx(400, 76, '230 cm', 62, '#c2410c')}${base()}${tx(400, 400, '100 + 100 + 30', 50, '#1d5b8f')}`, '센티미터로 말하기') },
    mcm: { btn: '🧩 m와 cm로 말하기', name: '1 m 2번, 30 cm → 2 m 30 cm', ok: true, result: '알 수 있어요', note: '줄의 길이는 2 m 30 cm', art: () => sheet(`${tx(400, 76, '2 m 30 cm', 62, '#c2410c')}${base()}${tx(237, 340, '1 m', 46, '#1d3b57')}${tx(487, 340, '1 m', 46, '#1d3b57')}${tx(650, 340, '30 cm', 40, '#1d5b8f')}${tx(400, 430, '이 미터 삼십 센티미터', 40, '#51708f')}`, '미터와 센티미터로 말하기') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    const bar = (x, y, cm, c, n) => `<rect x="${x}" y="${y}" width="${cm * 3}" height="54" rx="7" fill="${c}" stroke="#5b3a16" stroke-width="4"/>${n ? Array.from({ length: n - 1 }, (_, i) => `<path d="M${x + (i + 1) * cm * 3 / n} ${y} v54" stroke="#5b3a16" stroke-width="3"/>`).join('') : ''}`;
    if (i === 0) s += tx(400, 90, '100 cm = 1 m', 66, '#c2410c') + bar(250, 190, 100, '#ffd45c', 10) + tx(400, 310, '10 cm씩 10칸', 44, '#1d3b57') + tx(400, 420, 'm는 “미터”라고 읽어요', 42, '#51708f');
    else if (i === 1) s += tx(400, 90, '230 cm = 2 m 30 cm', 58, '#c2410c') + bar(55, 190, 100, '#ffd45c', 0) + bar(355, 190, 100, '#ffd45c', 0) + bar(655, 190, 30, '#7dc4ee', 0) + tx(205, 310, '1 m', 52, '#1d3b57') + tx(505, 310, '1 m', 52, '#1d3b57') + tx(700, 310, '30 cm', 40, '#1d5b8f') + tx(400, 420, '200 cm와 30 cm', 44, '#51708f');
    else if (i === 2) s += tx(400, 80, 'm는 m끼리, cm는 cm끼리', 46) + tx(400, 200, '1 m 20 cm', 62, '#1d3b57') + tx(400, 290, '+ 2 m 30 cm', 62, '#1d3b57') + `<path d="M210 320 H590" stroke="#1d3b57" stroke-width="6"/>` + tx(400, 405, '3 m 50 cm', 66, '#c2410c');
    else s += tx(400, 80, '어림해 보기', 50) + kid(235) + `<rect x="500" y="130" width="140" height="290" rx="8" fill="#c99460" stroke="#7a4a16" stroke-width="6"/><circle cx="615" cy="285" r="10" fill="#ffd45c" stroke="#7a4a16" stroke-width="3"/>` + tx(235, 476, '두 팔: 약 1 m', 40, '#c2410c') + tx(570, 476, '방문 높이: 약 2 m', 40, '#c2410c');
    return svg(s, '미터와 센티미터를 보여 주는 그림');
  }

  const css = document.createElement('style');
  css.textContent = '.mw-art .mvis:has(.m223-g){gap:8px}.mw-art .m223-l{font-size:19px}';
  document.head.appendChild(css);

  MFLOW.add({
    id: 'm223', icon: '📏', title: '긴 것은 어떻게 말할까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 <em>긴 줄넘기 줄</em>의 길이를 친구에게 알려 주려고 해요.',
      sub: '가진 것은 짧은 자뿐! 옮기고, 또 옮기고…',
    },
    think: { art: thinkArt, q: '<em>긴 것</em>의 길이를 <em>편하게</em> 알려면?', sub: '맞고 틀린 것은 없어요.', picks: ['짧은 자를 여러 번 옮겨요', '더 긴 자를 만들어요', '손으로 벌려서 보여 줘요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>30 cm 자</em>로 <em>2번</em>이면 몇 cm일까?', ['32 cm', '60 cm', '302 cm'], '60 cm', ['30 cm와 30 cm를 더해요.'], '맞아요! 30 + 30 = <em>60 cm</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>두 팔을 벌린 길이</em>가 <em>1 m</em>쯤이에요.', P.pick === '두 팔 벌린 길이' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('긴 줄 재러 가기 ▶'); return; }
      env.art_(predArt());
      env.say('<em>100 cm</em>를 <em>1 m</em>라고 해요. 1 m는 어느 것과 비슷할까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['손가락 너비', '한 뼘', '두 팔 벌린 길이', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['100은 큰 수니까 길 것 같아요', '1이니까 아주 짧을 것 같아요', '자의 눈금을 떠올려 봤어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🙆 팔 벌려 견주기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('긴 줄 재러 가기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 76, '줄의 길이를 어떻게 말할까?', 46)}${base()}${tx(400, 400, '1 m 막대 2번, 그리고 30 cm', 44)}`, '일 미터 막대 두 개와 삼십 센티미터'));
      const head = env.say('<em>1 m 막대 2번</em>, 그리고 <em>30 cm</em>! <em>네 가지</em>로 말해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>230 cm</em>와 <em>2 m 30 cm</em>는 어떤 사이일까?', ['2 m 30 cm가 더 길어요', '230 cm가 더 길어요', '같은 길이예요'], '같은 길이예요',
          ['그림에서 두 말이 가리키는 줄은 몇 개였나요?'],
          '발견했어요! <em>같은 길이</em>를 두 가지로 말할 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '교실의 긴 쪽', 50)}<rect x="90" y="140" width="620" height="260" rx="10" fill="#fdf0d5" stroke="#8a5a2b" stroke-width="7"/><rect x="130" y="175" width="300" height="110" rx="8" fill="#3f7d5a" stroke="#7a4a16" stroke-width="8"/>${[150, 290, 430, 570].map(x => `<rect x="${x}" y="325" width="90" height="34" rx="6" fill="#d9a15f" stroke="#7a4a16" stroke-width="4"/>`).join('')}<path d="M90 440 H710 M90 424 V456 M710 424 V456" stroke="#c2410c" stroke-width="6"/>`, '교실의 긴 쪽 길이'),
    concept,
    cards: [
      { t: '<em>100 cm</em>는 <em>1 m</em>예요. m는 “미터”라고 읽어요.', say: '백 센티미터는 일 미터예요.' },
      { t: '230 cm는 <em>2 m 30 cm</em>라고도 말해요.', say: '이백삼십 센티미터는 이 미터 삼십 센티미터라고도 말해요.' },
      { t: '길이를 더할 때는 <em>m는 m끼리, cm는 cm끼리</em> 더해요.', say: '길이를 더할 때는 미터는 미터끼리, 센티미터는 센티미터끼리 더해요.' },
      { t: '두 팔을 벌리면 <em>1 m</em>쯤이라 긴 길이를 어림할 수 있어요.', say: '두 팔을 벌리면 일 미터쯤이라 긴 길이를 어림할 수 있어요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 3), u => u.gen(2, 5)],
    now: { art: thinkArt, q: '긴 줄의 길이를 친구에게 <em>어떻게 알려 주면</em> 좋을지 말해 줄래?', sub: 'm와 cm를 써서 말해 봐요.', picks: ['“조금 길어” 하면 돼', '1 m가 몇 번이고 남은 게 몇 cm인지 말해', '숫자만 더하면 돼', '아직 잘 모르겠어요'] },
    wonder: ['아빠 키는 몇 m 몇 cm일까?', 'm보다 더 긴 단위도 있을까?', '우리 집에서 2 m쯤 되는 것은?', '지금은 없어요'],
    names: { count: '자 이어 재기', same: '같은 길이, 두 가지 말' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>1 m와 비슷한 것 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>긴 줄 길이 말해 보기, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 줄자로 키와 두 팔 벌린 길이를 재어 “몇 m 몇 cm”로 말하기',
      '1 m 끈을 하나 만들어 “이것보다 길까, 짧을까?” 놀이',
      '어려워하면 2학년 1학기 「길이 재기」 방을 먼저 다시 해 보기',
    ],
    notes: [
      '다람이 이야기예요. 두 팔을 벌린 길이는 사람마다 달라서 “약 1 m”는 어림이에요.',
      '교육과정: 2학년 2학기 「길이 재기」(1 m, m와 cm, 길이의 합과 차, 어림).',
    ],
  });
}

/* =========================================================
   2-2-4 시각과 시간: 시계만 보고 다 알 수 있을까?
   ========================================================= */
{
  /* 시계: 중심 cx,cy, 반지름 r. 긴바늘은 숫자에 닿지 않게 짧게 */
  const pt = (cx, cy, a, d) => [(cx + Math.sin(a * Math.PI / 180) * d).toFixed(1), (cy - Math.cos(a * Math.PI / 180) * d).toFixed(1)];
  const clk = (cx, cy, r, hh, mm, o = {}) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#5b63c9" stroke-width="${r * .08}"/>`;
    for (let k = 0; k < 60; k++) { const a = pt(cx, cy, k * 6, r * (k % 5 ? .9 : .86)), b = pt(cx, cy, k * 6, r * .95); const hi = o.hi && k >= 1 && k <= o.hi; s += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${hi ? '#e8590c' : k % 5 ? '#94a3b8' : '#334155'}" stroke-width="${r * (hi ? .04 : k % 5 ? .012 : .026)}" stroke-linecap="round"/>`; }
    const hand = (a, len, w, c) => { const t = pt(cx, cy, a, r * len), b = pt(cx, cy, a + 180, r * .1); return `<path d="M${b[0]} ${b[1]} L${t[0]} ${t[1]}" stroke="${c}" stroke-width="${r * w}" stroke-linecap="round"/>`; };
    s += hand((hh % 12) * 30 + mm / 2, .4, .09, '#d9363e') + hand(mm * 6, .6, .055, '#2563eb') + `<circle cx="${cx}" cy="${cy}" r="${r * .065}" fill="#334155"/>`;
    for (let k = 1; k <= 12; k++) { const p = pt(cx, cy, k * 30, r * .735); s += tx(p[0], +p[1] + r * .062, String(k), Math.round(r * .17), '#334155'); }
    return s;
  };
  const sun = (x, y, r) => `${Array.from({ length: 8 }, (_, k) => { const a = pt(x, y, k * 45, r * 1.3), b = pt(x, y, k * 45, r * 1.75); return `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#f59f00" stroke-width="${r * .2}" stroke-linecap="round"/>`; }).join('')}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd43b" stroke="#f59f00" stroke-width="${r * .12}"/>`;
  const moon = (x, y, r) => `<path d="M${x + r * .35} ${y - r * 1.2} C${x - r * 1.5} ${y - r} ${x - r * 1.5} ${y + r} ${x + r * .35} ${y + r * 1.2} C${x - r * .4} ${y + r * .5} ${x - r * .4} ${y - r * .5} ${x + r * .35} ${y - r * 1.2} Z" fill="#ffe066" stroke="#b08900" stroke-width="${r * .12}" stroke-linejoin="round"/>`;

  const storyArt = () => svg(`${bg('#fff8e8')}${tx(400, 72, '“7시에 도토리 쿠키 먹자!”', 46, '#c22a30')}${clk(400, 260, 140, 7, 0)}${squirrel(120, 470, .58, false, true)}${tx(470, 462, '친구는 언제 올까?', 42)}`, '일곱 시를 가리키는 시계');
  const thinkArt = () => svg(`${bg('#fff8e8')}${tx(400, 76, '약속 시간을 정해요', 46)}${clk(400, 280, 160, 7, 0)}`, '시계');
  const knowArt = () => svg(`${bg('#eaf6ff')}${clk(400, 250, 200, 3, 0)}`, '짧은바늘은 3, 긴바늘은 12를 가리키는 시계');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 66, '긴바늘이 한 바퀴 돌면?', 46)}${clk(400, 275, 170, 3, 0)}`, '세 시를 가리키는 시계');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 66, '긴바늘 한 바퀴 = 1시간', 50, '#c2410c')}${clk(195, 260, 135, 3, 0)}<path d="M350 260 H440 M416 236 L446 260 L416 284" fill="none" stroke="#c2410c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${clk(605, 260, 135, 4, 0)}${tx(195, 450, '3시', 48)}${tx(605, 450, '4시', 48)}`, '세 시에서 긴바늘이 한 바퀴 돌아 네 시');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    seven: { btn: '🗣️ “7시에 만나”', name: '“7시에 만나”', ok: false, result: '언제인지 헷갈려요', note: '아침에도 저녁에도 7시가 있어요', art: () => sheet(`${tx(400, 66, '“7시에 만나”', 50, '#c22a30')}${sun(110, 250, 40)}${clk(400, 260, 140, 7, 0)}${moon(690, 250, 48)}${tx(400, 460, '아침 7시? 저녁 7시?', 46, '#c22a30')}`, '아침인지 저녁인지 모르는 일곱 시') },
    hands: { btn: '🕖 바늘 모양 알려 주기', name: '“짧은바늘 7, 긴바늘 12”', ok: false, result: '그래도 헷갈려요', note: '하루에 똑같은 바늘 모양이 또 나와요', art: () => sheet(`${tx(400, 66, '바늘 모양이 똑같아요', 48, '#c22a30')}${sun(195, 140, 24)}${moon(605, 140, 30)}${clk(195, 310, 120, 7, 0)}${clk(605, 310, 120, 7, 0)}`, '아침과 저녁의 똑같은 시계') },
    am: { btn: '🌅 “아침 7시에”', name: '“아침 7시에”', ok: true, result: '알 수 있어요', note: '아침 7시는 오전 7시라고 해요', art: () => sheet(`${tx(400, 66, '오전 7시', 60, '#c2410c')}${sun(160, 260, 62)}${clk(520, 260, 150, 7, 0)}${tx(400, 466, '잠에서 깨는 아침', 44, '#1d5b8f')}`, '오전 일곱 시') },
    pm: { btn: '🌙 “저녁 7시에”', name: '“저녁 7시에”', ok: true, result: '알 수 있어요', note: '저녁 7시는 오후 7시라고 해요', art: () => sheet(`${tx(400, 66, '오후 7시', 60, '#c2410c')}${moon(160, 260, 72)}${clk(520, 260, 150, 7, 0)}${tx(400, 466, '낮이 지난 저녁', 44, '#1d5b8f')}`, '오후 일곱 시') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += clk(225, 260, 190, 3, 5, { hi: 5 }) + tx(610, 160, '작은 눈금 1칸', 44) + tx(610, 230, '= 1분', 60, '#c2410c') + tx(610, 340, '숫자 1칸', 44) + tx(610, 410, '= 5분', 60, '#c2410c');
    else if (i === 1) s += tx(400, 70, '60분 = 1시간', 64, '#c2410c') + clk(400, 290, 160, 3, 0) + `<path d="M${pt(400, 290, 25, 190).join(' ')} A190 190 0 1 1 ${pt(400, 290, 335, 190).join(' ')}" fill="none" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/><path d="M${pt(400, 290, 348, 190).join(' ')} L${pt(400, 290, 332, 207).join(' ')} L${pt(400, 290, 332, 173).join(' ')} Z" fill="#2563eb"/>`;
    else if (i === 2) {
      const row = (y, c) => Array.from({ length: 12 }, (_, k) => `<rect x="${64 + k * 56}" y="${y}" width="56" height="70" fill="${c}" stroke="#475569" stroke-width="3"/>`).join('');
      s += tx(400, 70, '하루 = 24시간', 62, '#c2410c') + tx(400, 145, '오전 12시간', 46) + tx(400, 188, '밤 12시부터 낮 12시까지', 34, '#51708f') + row(205, '#ffe8a3') + tx(400, 335, '오후 12시간', 46) + tx(400, 378, '낮 12시부터 밤 12시까지', 34, '#51708f') + row(395, '#c5d4f7');
    } else {
      s += tx(400, 80, '1주일 = 7일', 58, '#c2410c') + ['일', '월', '화', '수', '목', '금', '토'].map((d, k) => `<rect x="${106 + k * 84}" y="115" width="84" height="84" fill="#fff" stroke="#475569" stroke-width="3"/>` + tx(148 + k * 84, 174, d, 44, k === 0 ? '#c22a30' : '#1d3b57')).join('')
        + tx(400, 280, '1년 = 12개월', 58, '#c2410c') + Array.from({ length: 12 }, (_, k) => { const x = 106 + (k % 6) * 98, y = 310 + Math.floor(k / 6) * 80; return `<rect x="${x}" y="${y}" width="98" height="80" fill="#fff" stroke="#475569" stroke-width="3"/>` + tx(x + 49, y + 54, (k + 1) + '월', 36); }).join('');
    }
    return svg(s, '시각과 시간을 보여 주는 그림');
  }

  const css = document.createElement('style');
  css.textContent = '.mw-art .mvis:has(.m224m)>div{gap:5px!important;margin:auto}.mw-art .mvis:has(.m224m) .m224c{max-width:170px!important}.mw-art .mvis .m224o{gap:2px!important}.mw-art .mvis .m224o>div{padding:2px 8px!important;margin:0!important;line-height:1.35!important}.mw-art .mvis:has(.m224m) button{min-height:0!important;padding-top:8px!important;padding-bottom:8px!important}';
  document.head.appendChild(css);

  MFLOW.add({
    id: 'm224', icon: '⏰', title: '7시에 만나, 언제일까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 친구에게 <em>“7시에 도토리 쿠키 먹자!”</em> 하고 말했어요.',
      sub: '그런데 친구가 고개를 갸우뚱했어요. 왜 그랬을까?',
    },
    think: { art: thinkArt, q: '친구와 <em>약속</em>할 때 무엇을 알려 주어야 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['몇 시인지 알려 줘요', '아침인지 저녁인지 알려 줘요', '어디서 만날지 알려 줘요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! 이 시계는 <em>몇 시</em>일까?', ['12시', '3시', '15시'], '3시', ['긴바늘이 12에 있으면, 짧은바늘이 가리키는 숫자가 “시”예요.'], '맞아요! <em>3시</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('긴바늘이 <em>한 바퀴</em> 도는 동안 짧은바늘은 <em>숫자 한 칸</em>을 가요. 이것이 <em>1시간</em>이에요.', P.pick === '숫자 한 칸 가요' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('약속 시간 정하기 ▶'); return; }
      env.art_(predArt());
      env.say('긴바늘이 <em>한 바퀴</em> 돌면 짧은바늘은 어떻게 될까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['그대로 있어요', '숫자 한 칸 가요', '같이 한 바퀴 돌아요', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['시계를 본 적이 있어요', '짧은바늘은 느리게 가요', '두 바늘은 똑같이 갈 것 같아요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🕒 한 바퀴 돌려 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('약속 시간 정하기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 66, '친구에게 어떻게 말할까?', 46)}${clk(400, 275, 165, 7, 0)}`, '일곱 시를 가리키는 시계'));
      const head = env.say('<em>저녁</em>에 같이 쿠키를 먹으려고 해요. <em>네 가지</em>로 말해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '시계가 <em>7시 모양</em>이 되는 것은 <em>하루에 몇 번</em>일까?', ['1번', '2번', '7번'], '2번',
          ['아침과 저녁의 시계를 떠올려 봐요.'],
          '발견했어요! 하루에 <em>두 번</em>이라서 <em>오전</em>과 <em>오후</em>를 붙여요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explore: u => Object.assign(u.explore(), { prompt: '버튼을 다 눌러 봐요.<br>긴바늘이 <b>숫자 4</b>면 몇 분?' }),
    explainArt: () => svg(`${bg('#fff8e8')}${clk(400, 250, 215, 3, 5)}`, '긴바늘이 숫자 1을 가리키는 시계'),
    concept,
    cards: [
      { t: '작은 눈금 한 칸은 <em>1분</em>, 숫자 한 칸은 <em>5분</em>이에요.', say: '작은 눈금 한 칸은 일 분, 숫자 한 칸은 오 분이에요.' },
      { t: '긴바늘이 한 바퀴 돌면 <em>60분</em>, 곧 <em>1시간</em>이에요.', say: '긴바늘이 한 바퀴 돌면 육십 분, 곧 한 시간이에요.' },
      { t: '하루는 <em>24시간</em>. 밤 12시부터 낮 12시까지는 오전, 그 뒤는 오후예요.', say: '하루는 이십사 시간이에요. 밤 열두 시부터 낮 열두 시까지는 오전, 그 뒤는 오후예요.' },
      { t: '1주일은 <em>7일</em>, 1년은 <em>12개월</em>이에요.', say: '일 주일은 칠 일, 일 년은 십이 개월이에요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 2), u => u.gen(2, 4), u => u.gen(2, 5)],
    now: { art: thinkArt, q: '이제 다람이에게 <em>약속 시간을 어떻게 말하면</em> 좋을지 알려 줄래?', sub: '헷갈리지 않는 말로 해 봐요.', picks: ['“7시”라고만 하면 돼', '오전인지 오후인지 붙여서 말해', '바늘 모양만 알려 주면 돼', '아직 잘 모르겠어요'] },
    wonder: ['시계가 없던 때에는 어떻게 알았을까?', '하루는 왜 낮과 밤이 있을까?', '1분 동안 무엇을 할 수 있을까?', '지금은 없어요'],
    names: { count: '몇 시 읽기', same: '하루에 두 번' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>긴바늘이 한 바퀴 돌 때 짧은바늘 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>약속 시간 말해 보기, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 바늘 시계를 보며 “지금 몇 시 몇 분일까?”',
      '“숙제 시작한 때부터 몇 분 지났지?” 하고 함께 세어 보기',
      '달력에서 “1주일 뒤는 며칠?” 짚어 보기',
    ],
    notes: [
      '다람이의 약속은 이야기예요.',
      '교육과정: 2학년 2학기 「시각과 시간」(몇 시 몇 분, 1시간 = 60분, 오전·오후, 하루 24시간, 1주일, 1년).',
    ],
  });
}

/* =========================================================
   2-2-5 표와 그래프: 뒤죽박죽을 어떻게 알려 줄까?
   ========================================================= */
{
  const apple = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -18 C8 -28 30 -24 30 -2 C30 20 16 32 7 29 C3 27 -3 27 -7 29 C-16 32 -30 20 -30 -2 C-30 -24 -8 -28 0 -18 Z" fill="#e03131" stroke="#8f1d1d" stroke-width="3" stroke-linejoin="round"/><path d="M0 -18 C0 -26 2 -30 6 -34" fill="none" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/><path d="M5 -28 C12 -38 24 -36 26 -31 C19 -24 10 -24 5 -28 Z" fill="#37b24d"/><path d="M-20 -8 C-19 -15 -13 -19 -8 -18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  const banana = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -18 C-22 8 6 20 32 4 C34 10 30 20 20 26 C-4 40 -34 20 -38 -14 Z" fill="#ffd43b" stroke="#a8780a" stroke-width="3" stroke-linejoin="round"/><path d="M-32 -6 C-22 18 4 28 26 14" fill="none" stroke="#a8780a" stroke-width="2"/><path d="M-30 -18 L-36 -27 L-42 -24 L-38 -14 Z" fill="#7a5a12"/></g>`;
  const grape = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -18 C0 -28 4 -32 10 -34" fill="none" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/>${[[-18, -10], [0, -10], [18, -10], [-9, 6], [9, 6], [0, 22]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="11" fill="#7048e8" stroke="#46279e" stroke-width="2.5"/><circle cx="${a - 4}" cy="${b - 4}" r="2.6" fill="#d0bfff"/>`).join('')}</g>`;
  const F = [apple, banana, grape], NM = ['사과', '바나나', '포도'];
  /* 뒤죽박죽 붙임판: seq = 0,1,2 */
  const board = (seq, y0 = 140, ring = -1) => `<rect x="80" y="${y0 - 50}" width="640" height="300" rx="22" fill="#e8c99a" stroke="#8a5a2b" stroke-width="7"/>${seq.map((k, i) => { const c = i % 5, r = Math.floor(i / 5), x = 160 + c * 120 + (r % 2 ? 24 : -8), y = y0 + r * 92 + ((i * 37) % 17) - 8; return (k === ring ? `<circle cx="${x}" cy="${y}" r="45" fill="none" stroke="#1d5b8f" stroke-width="7"/>` : '') + F[k](x, y); }).join('')}`;
  const PRED = [0, 2, 1, 2, 0, 1, 0, 2, 0, 1, 2, 0, 1, 2, 0];          /* 사과 6 · 바나나 4 · 포도 5 */
  const PLAN = [2, 0, 1, 0, 2, 2, 1, 0, 2, 1, 2, 0, 2, 1];             /* 사과 4 · 바나나 4 · 포도 6 */
  const table = (n, y) => [...NM, '모두'].map((t, k) => { const x = 160 + k * 160; return `<rect x="${x - 80}" y="${y}" width="160" height="80" fill="#dbeafe" stroke="#475569" stroke-width="3"/><rect x="${x - 80}" y="${y + 80}" width="160" height="100" fill="#fff" stroke="#475569" stroke-width="3"/>` + tx(x, y + 55, t, 40, '#1d3b57') + tx(x, y + 152, String(k < 3 ? n[k] : n[0] + n[1] + n[2]), 62, k < 3 ? '#1d3b57' : '#c2410c'); }).join('');
  const graph = (n, max = 6, label = true) => {
    const B = 400, H = 44; let s = `<path d="M170 ${B - max * H - 12} V${B} H690" fill="none" stroke="#475569" stroke-width="5" stroke-linecap="round"/>`;
    for (let r = 1; r <= max; r++) s += `<path d="M170 ${B - r * H} H690" stroke="#cbd5e1" stroke-width="2"/>` + tx(140, B - r * H + 34, String(r), 30, '#51708f');
    n.forEach((v, c) => { const x = 260 + c * 170; for (let r = 0; r < v; r++) s += `<circle cx="${x}" cy="${B - r * H - H / 2}" r="17" fill="none" stroke="#4c6ef5" stroke-width="6"/>`; s += F[c](x, B + 44, .85); });
    return s;
  };

  const storyArt = () => svg(`${bg('#fff8e8')}${tx(400, 56, '“할머니, 이 과일로 사 주세요!”', 42, '#c22a30')}${board(PLAN, 140)}${squirrel(92, 488, .44, false, false)}${tx(440, 452, '뭘 얼마나 사야 하지?', 40)}`, '친구들이 먹고 싶은 과일을 뒤죽박죽 붙인 판');
  const thinkArt = () => svg(`${bg('#fff8e8')}${tx(400, 60, '붙임판', 44)}${board(PLAN, 160)}`, '뒤죽박죽 붙인 과일');
  const knowArt = () => svg(`${bg('#eaf6ff')}${apple(200, 180, 1.6)}${banana(400, 180, 1.6)}${apple(600, 180, 1.6)}${banana(300, 340, 1.6)}${apple(500, 340, 1.6)}`, '과일 다섯 개');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 60, '어느 과일이 가장 많을까?', 44)}${board(PRED, 160)}`, '여러 과일이 섞인 판');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 60, '사과 6 · 바나나 4 · 포도 5', 48, '#c2410c')}${board(PRED, 160, 0)}${tx(400, 462, '사과에 표시하며 세었어요', 38, '#1d5b8f')}`, '사과에 동그라미를 친 판');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    eye: { btn: '👀 눈으로 대충 보기', name: '눈으로 대충 보기', ok: false, result: '헷갈려요', note: '섞여 있으면 몇 개씩인지 알기 어려워요', art: () => sheet(`${tx(400, 60, '포도가 많은가…?', 50, '#c22a30')}${board(PLAN, 160)}`, '눈으로 대충 보기') },
    raw: { btn: '📌 붙임판 그대로 드리기', name: '붙임판 그대로 드리기', ok: false, result: '할머니가 다시 세야 해요', note: '얼마나 살지 바로 알 수 없어요', art: () => sheet(`${tx(400, 60, '“다 세어 봐야겠구나…”', 46, '#c22a30')}${board(PLAN, 160)}`, '붙임판 그대로') },
    table: { btn: '📋 표로 만들기', name: '표로 만들기', ok: true, result: '몇 개씩인지 알 수 있어요', note: '사과 4, 바나나 4, 포도 6, 모두 14', art: () => sheet(`${tx(400, 100, '표', 60, '#c2410c')}${table([4, 4, 6], 150)}${tx(400, 420, '종류별 수와 모두의 수', 42, '#1d5b8f')}`, '과일 수를 정리한 표') },
    graph: { btn: '📊 ○ 그래프로 그리기', name: '○ 그래프로 그리기', ok: true, result: '가장 많은 것이 보여요', note: '○의 높이를 견주면 바로 알 수 있어요', art: () => sheet(`${tx(400, 60, '○ 그래프', 48, '#c2410c')}${graph([4, 4, 6])}`, '과일 수를 나타낸 그래프') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '같은 것끼리 모아 세요', 48) + [[0, 4], [1, 4], [2, 6]].map(([k, v], c) => { const x = 160 + c * 240; return `<rect x="${x - 100}" y="110" width="200" height="300" rx="20" fill="#fff" stroke="#8a5a2b" stroke-width="5"/>` + Array.from({ length: v }, (_, i) => F[k](x - 46 + (i % 2) * 92, 165 + Math.floor(i / 2) * 92)).join('') + tx(x, 462, NM[k] + ' ' + v, 42); }).join('');
    else if (i === 1) s += tx(400, 100, '표: 수를 바로 알아요', 50) + table([4, 4, 6], 160) + tx(400, 430, '4 + 4 + 6 = 14', 52, '#1d5b8f');
    else if (i === 2) s += tx(400, 60, '그래프: 한눈에 견주어요', 46) + graph([4, 4, 6]);
    else s += tx(400, 66, '표시하면서 세면 빠뜨리지 않아요', 42) + board(PRED, 160, 2) + tx(400, 462, '센 것에 ○ 표시!', 42, '#1d5b8f');
    return svg(s, '표와 그래프를 보여 주는 그림');
  }

  const css = document.createElement('style');
  css.textContent = '.mw-art .mvis:has(.m225g){gap:6px}.mw-art .mvis:has(.m225g)>div{gap:5px!important;margin:auto}.mw-art .mvis .m225d button{width:42px!important;height:42px!important;min-height:0!important;font-size:25px!important;padding:0!important}.mw-art .mvis .m225g svg{max-width:200px!important}';
  document.head.appendChild(css);

  MFLOW.add({
    id: 'm225', icon: '📊', title: '뒤죽박죽을 어떻게 알려 줄까?',
    story: {
      art: storyArt,
      text: '{name}, 친구들이 <em>먹고 싶은 과일</em>을 판에 하나씩 붙였어요.',
      sub: '뒤죽박죽! 할머니께 무엇을 몇 개 사 달라고 할까요?',
    },
    think: { art: thinkArt, q: '무엇이 <em>몇 개</em>인지 <em>잘 알려 주려면</em> 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['눈으로 보고 말해요', '같은 것끼리 모아 세요', '판을 통째로 드려요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>사과</em>는 모두 몇 개일까?', ['2개', '3개', '5개'], '3개', ['빨간 사과만 골라 세어요.'], '맞아요! 사과는 <em>3개</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('세어 보니 <em>사과</em>가 <em>6개</em>로 가장 많아요.', P.pick === '사과' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '비슷한 수는 눈으로만 보면 헷갈려요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('할머니께 알려 드리기 ▶'); return; }
      env.art_(predArt());
      env.say('이 판에서 <em>가장 많은</em> 과일은 무엇일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['사과', '바나나', '포도', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['눈에 많이 띄어서', '하나씩 세어 봤어요', '제일 좋아하는 과일이라', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('👉 표시하며 세어 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('할머니께 알려 드리기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(thinkArt());
      const head = env.say('할머니께 어떻게 알려 드릴까요? <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>표</em>와 <em>그래프</em>를 만들기 전에 먼저 무엇을 했을까?', ['같은 것끼리 나누어 세었어요', '과일을 색칠했어요', '좋아하는 것만 골랐어요'], '같은 것끼리 나누어 세었어요',
          ['표의 사과 칸에는 무엇을 적었나요?'],
          '발견했어요! <em>나누어 세면</em> 표와 그래프를 만들 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explainArt: () => sheet(`${tx(400, 60, '○ 그래프', 48)}${graph([4, 4, 6])}`, '○ 그래프'),
    concept,
    cards: [
      { t: '<em>같은 것끼리</em> 나누어 세면 자료가 정리돼요.' },
      { t: '<em>표</em>는 종류마다 몇인지, 모두 몇인지 알기 쉬워요.' },
      { t: '<em>○ 그래프</em>는 가장 많고 적은 것이 한눈에 보여요.', say: '동그라미 그래프는 가장 많고 적은 것이 한눈에 보여요.' },
      { t: '센 것에 <em>표시</em>하면 빠뜨리거나 두 번 세지 않아요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 3), u => u.gen(2, 4), u => u.gen(2, 5)],
    now: { art: thinkArt, q: '뒤죽박죽 붙임판을 <em>어떻게 정리하면</em> 좋을지 다람이에게 알려 줄래?', sub: '표나 그래프라는 말을 써 봐도 좋아요.', picks: ['눈으로 보면 충분해', '같은 것끼리 세어 표나 그래프로 나타내', '좋아하는 것만 적어', '아직 잘 모르겠어요'] },
    wonder: ['우리 반이 좋아하는 놀이는?', '우리 집 신발은 어떤 색이 많을까?', '날씨도 그래프로 그릴 수 있을까?', '지금은 없어요'],
    names: { count: '골라 세기', same: '나누어 세기' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>섞인 판에서 가장 많은 과일 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>알려 드리는 방법, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 가족이 좋아하는 음식을 물어 표와 ○ 그래프 만들기',
      '“가장 많은 건 뭐야? 몇 명 더 많아?” 하고 묻기',
      '어려워하면 2학년 1학기 「분류하기」 방을 먼저 다시 해 보기',
    ],
    notes: [
      '다람이의 붙임판은 이야기예요.',
      '교육과정: 2학년 2학기 「표와 그래프」(자료를 분류해 표로 나타내기, ○·×·/ 그래프).',
    ],
  });
}

/* =========================================================
   2-2-6 규칙 찾기: 다음에는 무엇이 올까?
   ========================================================= */
{
  const RED = ['#e8494f', '#9c1f24'], BLUE = ['#4a7dea', '#22479c'];
  const bead = (x, y, c, r = 30) => c ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}" stroke="${c[1]}" stroke-width="4"/><path d="M${x - r * .55} ${y - r * .1} C${x - r * .5} ${y - r * .5} ${x - r * .2} ${y - r * .65} ${x + r * .05} ${y - r * .62}" fill="none" stroke="#fff" stroke-width="${r * .17}" stroke-linecap="round"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#64748b" stroke-width="4" stroke-dasharray="10 7"/>${tx(x, y + 14, '?', 40, '#475569')}`;
  const str = y => `<path d="M60 ${y} C200 ${y + 12} 300 ${y - 12} 400 ${y} S600 ${y + 12} 740 ${y}" fill="none" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>`;
  const C3 = k => k % 3 === 0 ? RED : BLUE;
  /* n개의 구슬 줄: 마지막이 물음표면 q=true */
  const line = (y, n, col, q = false, r = 33) => { const total = n + (q ? 1 : 0), gap = Math.min(82, 660 / (total - 1)); return str(y) + Array.from({ length: total }, (_, k) => bead(400 + (k - (total - 1) / 2) * gap, y, k < n ? col(k) : null, r)).join(''); };
  const groups = y => [0, 1].map(g => { const x = 400 + (g * 3 + 1 - 3.5) * 82; return `<rect x="${x - 122}" y="${y - 52}" width="244" height="104" rx="26" fill="none" stroke="#e8890c" stroke-width="6"/>`; }).join('');

  const storyArt = () => svg(`${bg('#fff8e8')}${tx(400, 76, '다람이의 구슬 목걸이', 46)}${line(220, 7, C3, true)}${squirrel(115, 470, .58, false, false)}${tx(450, 400, '“다음엔 뭘 끼우지?”', 46, '#c22a30')}`, '빨강 파랑 파랑이 섞인 구슬 줄');
  const thinkArt = () => svg(`${bg('#fff8e8')}${tx(400, 100, '다음 구슬은?', 52)}${line(260, 7, C3, true)}`, '구슬 줄');
  const knowArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '다음에 올 색은?', 52)}${line(260, 5, k => k % 2 ? BLUE : RED, true, 40)}`, '빨강 파랑이 번갈아 있는 구슬 줄');
  const predArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '8번째 구슬은?', 52)}${line(260, 7, C3, true)}`, '일곱 개의 구슬과 빈자리');
  const doneArt = () => svg(`${bg('#eaf6ff')}${tx(400, 100, '빨강 · 파랑 · 파랑', 52, '#c2410c')}${groups(260)}${line(260, 8, C3)}${tx(400, 420, '세 개가 계속 되풀이돼요', 44, '#1d5b8f')}`, '세 개씩 묶은 구슬 줄');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  /* 20개를 5개씩 네 줄. col(k), mark: 묶음 테두리 */
  const many = (col, groupsOf = 0) => {
    const pos = k => [160 + (k % 10) * 53 + (Math.floor((k % 10) / 5)) * 10, 160 + Math.floor(k / 10) * 110];
    let s = '';
    for (let k = 0; k < 20; k++) { const [x, y] = pos(k); s += bead(x, y, col(k), 22) + tx(x, y + 52, String(k + 1), 24, k === 19 ? '#c2410c' : '#51708f'); }
    if (groupsOf) for (let g = 0; g < 20 / groupsOf; g++) { const a = pos(g * groupsOf), b = pos(Math.min(19, g * groupsOf + groupsOf - 1)); if (a[1] !== b[1]) continue; s += `<path d="M${a[0] - 20} ${a[1] - 34} H${b[0] + 20}" stroke="#e8890c" stroke-width="7" stroke-linecap="round"/>`; }
    return s;
  };
  const upto = k => k < 7 ? C3(k) : null;
  const PL = {
    same: { btn: '👉 끝 구슬 색 따라가기', name: '끝 구슬과 같은 색', ok: false, result: '안 맞아요', note: '빨강 뒤에는 늘 파랑이 왔어요', art: () => sheet(`${tx(400, 76, '20번째도 빨강?', 52, '#c22a30')}${line(240, 7, C3, true)}${tx(400, 380, '앞을 보면 빨강 뒤에는 파랑이에요', 40, '#c22a30')}`, '끝 색 따라가기') },
    even: { btn: '✌️ 짝수는 파랑', name: '짝수 번째는 다 파랑', ok: false, result: '안 맞아요', note: '4번째 구슬은 빨강이에요', art: () => sheet(`${tx(400, 76, '짝수는 늘 파랑?', 52, '#c22a30')}${line(240, 7, C3)}${tx(400 + (3 - 3) * 82, 320, '4번째', 40, '#c22a30')}${tx(400, 420, '4번째는 빨강이에요', 42, '#c22a30')}`, '네 번째 구슬은 빨강') },
    all: { btn: '📿 끝까지 늘어놓기', name: '20번째까지 늘어놓기', ok: true, result: '알 수 있어요', note: '20번째는 파랑. 하지만 오래 걸려요', art: () => sheet(`${tx(400, 76, '하나씩 20번째까지', 46, '#1d5b8f')}${many(C3)}${tx(400, 420, '20번째는 파랑', 52, '#c2410c')}`, '스무 개를 모두 늘어놓기') },
    group: { btn: '📦 3개씩 묶어 세기', name: '빨·파·파 3개씩 묶기', ok: true, result: '빨리 알 수 있어요', note: '18까지 여섯 묶음, 19는 빨강, 20은 파랑', art: () => sheet(`${tx(400, 66, '3, 6, 9, 12, 15, 18 …', 44, '#1d5b8f')}${tx(400, 200, '빨·파·파  여섯 묶음 = 18개', 46)}${bead(280, 300, RED, 36)}${tx(280, 380, '19번째', 36)}${bead(520, 300, BLUE, 36)}${tx(520, 380, '20번째', 36, '#c2410c')}${tx(400, 450, '묶음이 다시 시작돼요', 40, '#51708f')}`, '세 개씩 묶어 세기') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 100, '되풀이되는 묶음 찾기', 50) + groups(250) + line(250, 8, C3) + tx(400, 400, '빨 파 파 │ 빨 파 파 │ …', 46, '#c2410c');
    else if (i === 1) {
      const cube = (x, y) => `<path d="M${x} ${y} l10 -10 h40 l-10 10 Z" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/><path d="M${x + 40} ${y} l10 -10 v40 l-10 10 Z" fill="#d97706" stroke="#78350f" stroke-width="2.5"/><rect x="${x}" y="${y}" width="40" height="40" fill="#fbbf24" stroke="#78350f" stroke-width="2.5"/>`;
      s += tx(400, 76, '늘어나는 수에도 규칙', 48) + [[1, 70], [2, 190], [3, 350], [4, 550]].map(([n, x0]) => { let g = ''; for (let c = 0; c < n; c++) for (let r = 0; r < n - c; r++) g += cube(x0 + c * 40, 310 - r * 40); return g + tx(x0 + n * 20, 400, String(n * (n + 1) / 2), 46, '#1d3b57'); }).join('') + tx(400, 462, '+2, +3, +4', 46, '#c2410c');
    } else if (i === 2) {
      s += tx(400, 70, '표에도 규칙이 있어요', 48) + [['1+1', 0], ['곱', 1]].map(([, m]) => { const x0 = 90 + m * 370; let g = tx(x0 + 125, 140, m ? '곱셈표' : '덧셈표', 40, '#1d5b8f'); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) g += `<rect x="${x0 + c * 50}" y="${170 + r * 60}" width="50" height="60" fill="${r === 1 ? '#fde047' : '#fff'}" stroke="#475569" stroke-width="2.5"/>` + tx(x0 + 25 + c * 50, 212 + r * 60, String(m ? (r + 1) * (c + 1) : r + c + 2), 30, '#1d3b57'); return g + tx(x0 + 125, 400, m ? '2씩 커져요' : '1씩 커져요', 44, '#c2410c'); }).join('') + tx(400, 462, '노란 줄을 옆으로 읽어 봐요', 36, '#51708f');
    } else {
      s += tx(400, 70, '달력의 규칙', 50) + ['일', '월', '화', '수', '목', '금', '토'].map((d, c) => tx(127 + c * 91, 138, d, 38, c === 0 ? '#c22a30' : '#1d3b57')).join('') + Array.from({ length: 21 }, (_, k) => { const c = k % 7, r = Math.floor(k / 7), x = 82 + c * 91, y = 156 + r * 76; return `<rect x="${x}" y="${y}" width="91" height="76" fill="${c === 2 ? '#fde047' : '#fff'}" stroke="#475569" stroke-width="2.5"/>` + tx(x + 45, y + 52, String(k + 1), 38, '#1d3b57'); }).join('') + tx(400, 440, '아래로 한 칸: 7씩 커져요', 46, '#c2410c');
    }
    return svg(s, '여러 가지 규칙을 보여 주는 그림');
  }

  const css = document.createElement('style');
  css.textContent = '.mw-art .mvis:has(.m226o){gap:5px}.mw-art .mvis:has(.m226o)>div{gap:5px!important;margin:auto}.mw-art .mvis .m226o{gap:4px!important}.mw-art .mvis .m226o>div{padding:2px 10px!important}.mw-art .mvis .m226o svg{width:auto!important;max-width:120px!important;max-height:74px!important}';
  document.head.appendChild(css);

  MFLOW.add({
    id: 'm226', icon: '🧩', title: '다음에는 무엇이 올까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 <em>구슬 목걸이</em>를 만들다가 멈췄어요.',
      sub: '다음에 끼울 구슬은 어떻게 알 수 있을까?',
    },
    think: { art: thinkArt, q: '<em>다음에 올 것</em>을 알려면 <em>무엇을</em> 살펴봐야 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['맨 끝의 것만 봐요', '앞에서부터 되풀이되는 것을 찾아요', '좋아하는 색을 골라요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! 빨강, 파랑, 빨강, 파랑, 빨강. <em>다음</em>은?', ['빨강', '파랑', '노랑'], '파랑', ['빨강 다음에 어떤 색이 왔는지 봐요.'], '맞아요! <em>파랑</em>이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>빨강·파랑·파랑</em>이 되풀이돼서 8번째는 <em>파랑</em>이에요.', P.pick === '파랑' ? '예상이 맞았어요. 까닭도 견주어 봐요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('더 먼 구슬에 도전 ▶'); return; }
      env.art_(predArt());
      env.say('<em>8번째</em> 구슬은 무슨 색일까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['빨강', '파랑', '노랑', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['되풀이되는 묶음을 찾았어요', '끝 구슬만 봤어요', '좋아하는 색이라서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🔎 묶어서 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('더 먼 구슬에 도전 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(sheet(`${tx(400, 100, '20번째 구슬은?', 52)}${line(260, 7, C3)}${tx(400, 400, '아직 7개만 끼웠어요', 42, '#51708f')}`, '일곱 개만 끼운 구슬 줄'));
      const head = env.say('이번엔 <em>20번째</em> 구슬! <em>네 가지</em> 방법을 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>빨리</em> 알아낸 방법은 먼저 <em>무엇을</em> 찾았을까?', ['되풀이되는 묶음', '가장 좋아하는 색', '구슬의 크기'], '되풀이되는 묶음',
          ['3개씩 묶을 때 무엇이 똑같았나요?'],
          '발견했어요! <em>규칙</em>을 찾으면 멀리 있는 것도 알 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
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
    explore: u => Object.assign(u.explore(), { prompt: '3층까지 쌓아 봐요.<br><b>4층</b>은 블록이 몇 개일까?' }),
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '계단을 떠올려 봐요', 48)}${[[1, 130], [2, 270], [3, 470]].map(([n, x0]) => { let g = ''; for (let c = 0; c < n; c++) for (let r = 0; r < n - c; r++) g += `<rect x="${x0 + c * 50}" y="${330 - r * 50}" width="50" height="50" fill="#fbbf24" stroke="#78350f" stroke-width="3"/>`; return g + tx(x0 + n * 25, 440, n + '층', 42, '#1d3b57'); }).join('')}`, '일 층, 이 층, 삼 층 계단'),
    concept,
    cards: [
      { t: '<em>되풀이되는 묶음</em>을 찾으면 다음을 알 수 있어요.' },
      { t: '계단 블록은 <em>+2, +3, +4</em>처럼 늘어나요.', say: '계단 블록은 이, 삼, 사씩 늘어나요.' },
      { t: '<em>덧셈표</em>와 <em>곱셈표</em>에는 똑같이 커지는 줄이 있어요.' },
      { t: '달력은 아래로 한 칸 갈 때마다 <em>7</em>씩 커져요.', say: '달력은 아래로 한 칸 갈 때마다 칠씩 커져요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: thinkArt, q: '다람이에게 <em>다음에 올 것을 알아내는 방법</em>을 알려 줄래?', sub: '무엇을 찾으면 되는지 말해 봐요.', picks: ['맨 끝만 보면 돼', '되풀이되거나 커지는 규칙을 찾아', '아무거나 고르면 돼', '아직 잘 모르겠어요'] },
    wonder: ['우리 집에는 어떤 무늬가 있을까?', '요일은 왜 되풀이될까?', '9단에는 어떤 규칙이 있을까?', '지금은 없어요'],
    names: { count: '번갈아 무늬', same: '묶음 찾기' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>8번째 구슬 색 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>20번째 구슬 알아보기, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 벽지·옷의 무늬에서 되풀이되는 묶음 찾기',
      '달력에서 같은 요일의 날짜를 읽으며 “몇씩 커져?” 묻기',
      '블록으로 규칙을 만들고 서로 다음을 맞혀 보기',
    ],
    notes: [
      '다람이의 목걸이는 이야기예요.',
      '교육과정: 2학년 2학기 「규칙 찾기」(무늬, 쌓은 모양, 덧셈표, 곱셈표, 생활 속 규칙).',
    ],
  });
}

})();
