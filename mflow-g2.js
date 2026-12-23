/* 수학 탑 2학년 · 「왜?」 방 (공통 흐름은 mflow.js, 그림 도구는 mflow-g1.js) */
(function () {
'use strict';
if (!window.MFLOW || !window.MFART) return;
const { tx, svg, acorn, squirrel } = window.MFART;
const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;

/* =========================================================
   2-1-1 세 자리 수: 왜 100개씩 담을까?
   ========================================================= */
{
  /* 10개 봉지: 왼쪽 위 x,y · 폭 58 · 높이 134 (도토리 2줄 × 5) */
  const bag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M7 16 C-4 40-2 118 10 128 C20 136 38 136 48 128 C60 118 62 40 51 16Z" fill="#fff" stroke="#8a6a3f" stroke-width="3.5" stroke-linejoin="round"/>${Array.from({ length: 10 }, (_, i) => acorn(18 + (i % 2) * 22, 34 + Math.floor(i / 2) * 22, .27)).join('')}<path d="M7 16 C18 4 40 4 51 16" fill="#f3dfb8" stroke="#8a6a3f" stroke-width="3.5"/><path d="M12 14 C24 22 34 22 46 14" fill="none" stroke="#c2410c" stroke-width="5" stroke-linecap="round"/></g>`;
  /* 100개 상자: 왼쪽 위 x,y · 160×160 (도토리 10 × 10) */
  const crate = (x, y, n = 100) => `<g transform="translate(${x} ${y})"><rect width="160" height="160" rx="12" fill="#fdf0d5" stroke="#8a5a2b" stroke-width="7"/>${Array.from({ length: n }, (_, i) => { const cx = 17 + (i % 10) * 14, cy = 18 + Math.floor(i / 10) * 14; return `<path d="M${cx - 5} ${cy - 1} C${cx - 5} ${cy + 5} ${cx - 2} ${cy + 7} ${cx} ${cy + 7} C${cx + 2} ${cy + 7} ${cx + 5} ${cy + 5} ${cx + 5} ${cy - 1}Z" fill="#d9913d"/><path d="M${cx - 6} ${cy} C${cx - 6} ${cy - 8} ${cx + 6} ${cy - 8} ${cx + 6} ${cy}Z" fill="#7a4a16"/>`; }).join('')}</g>`;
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

})();
