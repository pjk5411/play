/* =========================================================
   한자 오늘 2글자 (hjday) — 오늘 할 일에서 하루 2글자씩, 순서대로
   흐름(글자마다): ① 이야기 도입(hanja-story.js, 영상처럼 한 장면씩)
                   ② 뜻 맞히기 ③ 획순 따라 쓰기   마지막: 두 글자 다시 찾기
   유래는 갑골문·옛 글자 모양 기준으로 아이 말로 짧게.
   소리만 빌려 쓴 글자(四·東·南·萬 등)는 「소리를 빌려 썼다」고 바르게 알려 줌.
   ========================================================= */
(function () {
  'use strict';
  if (typeof HJ === 'undefined' || typeof regGame !== 'function') return;

  const ORIGIN = {
    '一': '셈을 할 때 쓰던 막대를 가로로 하나 놓은 모양이에요.',
    '二': '셈 막대를 가로로 두 개 놓은 모양이에요.',
    '三': '셈 막대를 가로로 세 개 놓은 모양이에요.',
    '四': '맨 처음에는 막대 네 개(亖)로 썼어요. 줄이 많아 헷갈리니까, 소리가 같은 다른 글자 모양을 빌려 지금처럼 쓰게 됐어요.',
    '五': '위아래 두 줄 사이에 X를 그려서 「다섯」을 나타낸 표시예요.',
    '六': '원래는 지붕이 있는 작은 집 모양이었어요. 소리가 같아서 「여섯」을 쓸 때 빌려 썼어요.',
    '七': '옛날에는 十 모양이 「일곱」이었어요. 「열」과 헷갈려서 꼬리를 구부려 쓰게 됐어요.',
    '八': '하나가 양쪽으로 갈라지는 모양이에요. 「나누다」라는 뜻 글자를 빌려 「여덟」으로 썼어요.',
    '九': '구부린 팔 모양이에요. 소리가 같아서 「아홉」으로 빌려 썼어요.',
    '十': '옛날에는 세로 막대 하나에 가운데 점을 찍어 「열」을 나타냈어요. 그 점이 자라서 가로줄이 됐어요.',
    '日': '둥근 해 안에 점 하나를 찍은 모양이에요. 붓으로 쓰다 보니 동그라미가 네모가 됐어요.',
    '月': '하늘에 뜬 초승달 모양이에요.',
    '火': '활활 타오르는 불꽃 모양이에요.',
    '水': '가운데는 흐르는 물줄기, 양옆은 튀는 물방울 모양이에요.',
    '木': '위로 뻗은 가지, 곧은 줄기, 땅속 뿌리가 있는 나무 모양이에요.',
    '金': '흙(土) 속에 반짝이는 쇠 알갱이(점 두 개)가 묻혀 있는 모양이에요. 윗부분은 소리를 알려 줘요.',
    '土': '땅 위에 흙덩이가 불룩 솟은 모양이에요.',
    '人': '옆에서 본, 팔을 내리고 서 있는 사람 모양이에요.',
    '山': '봉우리가 셋 솟은 산 모양이에요.',
    '女': '무릎을 꿇고 두 손을 모으고 앉은 여자 모양이에요.',
    '母': '여자(女) 모양에 점 두 개를 찍었어요. 아기에게 젖을 먹이는 엄마를 나타내요.',
    '父': '손에 돌도끼를 들고 일하는 모습이에요. 집안을 이끄는 아빠를 나타내요.',
    '兄': '입(口)을 크게 벌린 사람(儿) 모양이에요. 동생들 앞에서 먼저 말하는 형이라고 기억해요.',
    '弟': '막대에 끈을 차례차례 감은 모양이에요. 「차례」에서 차례가 뒤인 동생이 됐어요.',
    '王': '옛날 임금이 힘을 보이려고 든 큰 도끼의 날 모양이에요.',
    '東': '양쪽 끝을 묶은 자루 모양이에요. 소리가 같아서 「동쪽」을 나타낼 때 빌려 썼어요.',
    '西': '새 둥지 모양이에요. 해가 지는 저녁에 새가 둥지로 돌아가서 「서쪽」이 되었어요.',
    '南': '매달아 놓고 치는 옛 악기 모양이에요. 소리가 같아서 「남쪽」으로 빌려 썼어요.',
    '北': '두 사람이 등을 맞대고 선 모양이에요. 등지고 있는 쪽, 「북쪽」이 되었어요.',
    '中': '깃발을 단 깃대를 한가운데에 꽂은 모양이에요.',
    '外': '저녁(夕)과 점치기(卜)를 합쳤어요. 보통은 아침에 치던 점을 저녁에 치면 규칙 밖이라 「바깥」이 되었어요.',
    '大': '두 팔과 두 다리를 쫙 벌리고 선 사람 모양이에요.',
    '小': '작은 모래알 세 개를 찍은 모양이에요.',
    '長': '머리카락이 길게 늘어진 사람 모양이에요.',
    '靑': '위는 새싹(生), 아래는 물감을 캐던 우물 모양이에요. 새싹처럼 푸른 빛깔을 나타내요.',
    '白': '하얀 쌀알이나 엄지손톱 모양에서 왔다고 해요. 밝고 하얀 빛을 나타내요.',
    '年': '사람이 다 익은 벼를 지고 가는 모양이에요. 벼를 한 번 거두면 한 해가 지나요.',
    '寸': '손(又) 아래에 점을 찍어, 손목에서 맥을 짚는 자리까지의 「한 마디」를 나타내요.',
    '萬': '전갈 모양이에요. 소리가 같아서 아주 큰 수 「만」으로 빌려 썼어요.',
    '學': '지붕 아래에서 아이(子)가 두 손으로 셈 막대를 놓으며 배우는 모양이에요.',
    '校': '나무(木)를 엇갈려(交) 세운 울타리가 있는 곳, 배우는 집이에요.',
    '敎': '셈 막대(爻)와 아이(子), 막대를 든 손(攵)이에요. 아이에게 셈을 가르치는 모습이에요.',
    '先': '발(止)이 사람(儿)보다 앞에 있는 모양이에요. 남보다 「먼저」 가요.',
    '生': '땅 위로 새싹이 쏙 올라오는 모양이에요.',
    '門': '두 쪽 문짝이 마주 서 있는 모양이에요.',
    '室': '지붕(宀) 아래에 사람이 와서(至) 머무는 곳, 「방」이에요.',
    '國': '울타리(囗) 안에서 창(戈)을 들고 땅을 지키는 모양이에요. 그렇게 지키는 곳이 「나라」예요.',
    '韓': '해가 돋는 모양과 울타리 모양을 합친 글자예요. 지금은 우리나라 이름 「한국」에 써요.',
    '軍': '수레(車)를 빙 둘러싼 모양이에요. 수레를 지키며 다니는 「군사」예요.',
    '民': '옛 글자는 눈 하나를 그린 모양이었어요. 나라에 사는 많은 사람들, 「백성」을 나타내요.',
  };
  // 다른 한자 놀이의 「기억 이야기」도 바른 유래로
  HJ.forEach(x => { if (ORIGIN[x.c]) x.mn = ORIGIN[x.c]; });

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const sayKo = t => { try { say(t, 'ko-KR'); } catch (e) { } };

  function originTask(x) {
    return done => {
      const my = G;
      my.body.innerHTML = `<div class="qprompt">🔍 이 글자는 옛날에 무엇을 보고 만들었을까?</div>
        <div class="hjd-card"><div class="hjd-big hj">${x.c}</div><div class="hjd-why" hidden>${x.e ? `<div class="hjd-e">${x.e}</div>` : ''}<p>${esc(ORIGIN[x.c] || x.mn)}</p><button class="speak wide" data-again>🔊 다시 듣기</button></div></div>
        <div class="hjd-think">글자 모양을 그림처럼 바라보고, 무엇을 닮았는지 먼저 생각해 봐요.</div>
        <div class="row hjd-bottom"><button class="bigbtn" data-show>🤔 생각했어요! 까닭 보기</button></div>`;
      sayKo('이 글자는 옛날에 무엇을 보고 만들었을까요? 먼저 생각해 봐요.');
      const why = $('.hjd-why', my.body), btn = $('[data-show]', my.body), tell = () => sayKo(ORIGIN[x.c] || x.mn);
      $('[data-again]', my.body).onclick = tell;
      btn.onclick = () => {
        if (why.hidden) {
          why.hidden = false; $('.hjd-think', my.body).remove(); SFX.pop(); tell();
          btn.textContent = '뜻과 소리 알아보기 ▶';
          try { why.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { }
          return;
        }
        if (!my.alive) return; SFX.tap(); done({ skip: true });
      };
    };
  }
  function meaningTask(x) {
    return done => {
      const opts = shuffle([x, ...hjDis(x, 3, Math.max(1, x.st))]);
      mAsk({
        prompt: '🧠 까닭을 떠올려 봐요. 이 글자의 뜻은?', say: '방금 본 까닭을 떠올려 봐요. 이 글자의 뜻은 무엇일까요?',
        visual: `<div class="hj-card"><div class="hj-big">${x.c}</div></div>`,
        kind: 'choice', choices: opts.map(o => o.hun), answer: x.hun, label: o => `<span class="ko-big">${o}</span>`,
        hints: [ORIGIN[x.c] || x.mn, `소리는 「${x.eum}」이에요.`],
        wrong: v => `<b>${v}</b>도 생각해 볼 만해요. 글자가 생긴 까닭을 다시 떠올려 봐요.`,
        onRight: () => { hjSay(x); $('.mvis', G.body).insertAdjacentHTML('beforeend', `<div class="hj-ok">${x.c} = <b>${hjLabel(x)}</b>${x.easy ? ` <small>(${x.easy})</small>` : ''}</div>`); },
      }, done);
    };
  }
  function findTask(x, pair) {
    return done => {
      const opts = shuffle(pair.concat(hjDis(x, 2, Math.max(1, x.st)).filter(o => !pair.includes(o))).slice(0, 4));
      mAsk({
        prompt: `🔎 「${hjLabel(x)}」 한자를 찾아요!`, say: `${x.hun} ${x.eum}. 이 한자를 찾아요.`,
        visual: `<button class="speak wide" data-ko="${x.hun} ${x.eum}">🔊 듣기</button>`,
        kind: 'choice', choices: opts.map(o => o.c), answer: x.c, label: o => `<span class="hj hj-opt">${o}</span>`,
        hints: [ORIGIN[x.c] || x.mn],
        onRight: () => hjSay(x),
      }, done);
      try { koBtns(G.body); } catch (e) { }
    };
  }

  regGame({
    id: 'hjday', isl: 'hanja', hidden: true, name: '한자 2글자', icon: '📜', color: '#fdeccb', desc: '글자가 생긴 까닭 → 뜻·소리 → 쓰기', need: 0,
    start() {
      const cs = (window.tdHanjaChars && window.tdHanjaChars()) || [HJ[0].c, HJ[1].c];
      const xs = cs.map(c => HJ_MAP[c]).filter(Boolean);
      const tasks = [];
      // 글자마다: 이야기 도입(없으면 까닭 카드) → 뜻 맞히기 → 따라 쓰기
      const intro = x => (window.HJStory && window.HJStory.has(x.c) ? window.HJStory.task(x, { nextLabel: '뜻 맞히기 ▶' }) : originTask(x));
      xs.forEach(x => { tasks.push(intro(x)); tasks.push(meaningTask(x)); if (typeof HJS !== 'undefined' && HJS[x.c]) tasks.push(hjTraceTask(x)); });
      shuffle(xs.slice()).forEach(x => tasks.push(findTask(x, xs)));
      engIntro('📜', `오늘은 한자 <b>${xs.map(x => x.c).join(', ')}</b> 두 글자를 배워요.<br>먼저 <b>왜 이런 모양이 되었는지</b> 옛날이야기를 보고, 뜻과 소리를 익힌 다음 직접 써 봐요.`, '시작해요! 🖌️', () => {
        engSeq(tasks, { title: `📜 오늘의 한자 ${xs.map(x => x.c).join(' ')} 끝!` });
      }, '🦉');
    }
  });
})();
