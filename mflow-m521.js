/* 5-2 1단원 「수의 범위와 어림하기」
   기준: 2022 개정 미래엔 수학 지도서 5-2 (차시: 이상·이하 → 초과·미만 → 범위 활용 → 올림 → 버림 → 반올림 → 활용). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx, squirrel } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30';

const last = n => String(n).slice(-1);
const eul = n => `${n}${'013678'.includes(last(n)) ? '을' : '를'}`;
const eun = n => `${n}${'013678'.includes(last(n)) ? '은' : '는'}`;

/* 수직선: lo/hi 는 범위의 끝, li/hinc 는 그 수를 넣는지 */
const line = (y, from, to, step, R = null, label = true) => {
  const px = v => 80 + (v - from) / (to - from) * 640;
  let s = `<path d="M50 ${y}H750" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  for (let v = from; v <= to; v += step) s += `<path d="M${px(v)} ${y - 12}V${y + 12}" stroke="${INK}" stroke-width="4"/>${label ? tx(px(v), y + 52, String(v), 34) : ''}`;
  if (R) {
    const a = R.lo == null ? 50 : px(R.lo), b = R.hi == null ? 750 : px(R.hi);
    s += `<path d="M${a} ${y}H${b}" stroke="#f76b15" stroke-width="12" stroke-linecap="round"/>`;
    if (R.lo == null) s += `<path d="M72 ${y - 18}L44 ${y}L72 ${y + 18}" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (R.hi == null) s += `<path d="M728 ${y - 18}L756 ${y}L728 ${y + 18}" fill="none" stroke="#f76b15" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    const dot = (v, inc) => `<circle cx="${px(v)}" cy="${y}" r="17" fill="${inc ? '#f76b15' : '#fff'}" stroke="#c2410c" stroke-width="7"/>`;
    if (R.lo != null) s += dot(R.lo, R.li);
    if (R.hi != null) s += dot(R.hi, R.hinc);
  }
  return s;
};

/* 놀이 기차 안내판 앞의 세 동물 (키 115·120·125) */
const sign = text => `<rect x="210" y="14" width="380" height="84" rx="20" fill="#fff" stroke="#a9713c" stroke-width="8"/>${tx(400, 72, text, 44, INK, 'middle', false)}`;
const KIDS = [[170, 115, .5, '하람'], [400, 120, .57, '다람'], [630, 125, .64, '밤톨']];
const kids = (y, R) => KIDS.map(([x, cm, s, nm]) => {
  const inR = R && (R.lo == null || (R.li ? cm >= R.lo : cm > R.lo)) && (R.hi == null || (R.hinc ? cm <= R.hi : cm < R.hi));
  return `${squirrel(x, y, s, false, false)}${tx(x, y + 40, `${nm} ${cm} cm`, 34)}${R ? tx(x + 82, y - 70, inR ? '✅' : '❌', 46) : ''}`;
}).join('');
const park = () => cream(`${sign('키 120 cm 이상')}${kids(390, null)}${tx(400, 484, '누가 탈 수 있을까?', 40, OR)}`, '놀이 기차 안내판과 키가 다른 다람쥐 셋');
const board = (word, R) => cream(`${sign(`키 120 cm ${word}`)}${kids(300, R)}${line(410, 110, 130, 5, R)}`, `120 ${word}인 키의 범위`);

const PLA = {
  ge: { btn: '① 120 cm 이상', name: '120 이상', ok: true, result: '120도 들어가요', note: '120과 같거나 큰 키', art: () => board('이상', { lo: 120, li: true }) },
  gt: { btn: '② 120 cm 초과', name: '120 초과', ok: false, result: '120은 빠져요', note: '120보다 큰 키', art: () => board('초과', { lo: 120, li: false }) },
  le: { btn: '③ 120 cm 이하', name: '120 이하', ok: true, result: '120도 들어가요', note: '120과 같거나 작은 키', art: () => board('이하', { hi: 120, hinc: true }) },
  lt: { btn: '④ 120 cm 미만', name: '120 미만', ok: false, result: '120은 빠져요', note: '120보다 작은 키', art: () => board('미만', { hi: 120, hinc: false }) },
};

/* 사과 상자 */
const box = (x, y, n, w = 96) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="8" fill="#e9b872" stroke="#8a5a2b" stroke-width="4"/>${Array.from({ length: n }, (_, i) => `<circle cx="${x + 14 + (i % 5) * 17}" cy="${y + 17 + Math.floor(i / 5) * 20}" r="7.5" fill="#e5484d" stroke="#9f1f24" stroke-width="2"/>`).join('')}`;
const boxes = () => cream(`${tx(400, 62, '사과 243개를 10개씩', 46)}${Array.from({ length: 25 }, (_, i) => box(64 + (i % 6) * 114, 92 + Math.floor(i / 6) * 66, i < 24 ? 10 : 3)).join('')}${tx(520, 396, '← 남은 3개도 한 상자', 36, OR)}${tx(400, 466, '상자 24개로는 모자라요', 44, RED)}`, '사과를 담은 상자 스물다섯 개, 마지막 상자에는 사과 세 개');

const nq = (prompt, say, visual, answer, hints, wrong, digits) => ({ prompt, say, visual, kind: 'num', answer, hints, wrong, digits });
const PV = g => `<svg viewBox="0 0 800 120" style="width:100%;max-width:520px;display:block;margin:auto">${g}</svg>`;
const big = e => `<div class="mbig">${e}</div>`;
const PLACE = { 10: '십의 자리', 100: '백의 자리', 1000: '천의 자리' };

room({
  css: '.m5bx button{min-height:54px;border:3px solid #9cc8ea;border-radius:14px;background:#fff;font-size:clamp(18px,2.6vmin,24px);font-family:inherit;color:#1d4f91;padding:2px 14px;margin:3px}',
  unit: {
    id: 'm521', g: 5, s: 2, name: '수의 범위와 어림', icon: '🎢',
    concept: '이상·이하는 그 수를 넣고, 초과·미만은 넣지 않아요. 어림할 때는 상황에 따라 올림, 버림, 반올림을 골라요.',
    explore() {
      let n = 0;
      const el = h(`<div class="m5bx" style="width:100%;max-width:460px;margin:auto;text-align:center"><svg viewBox="0 0 440 150" style="width:100%;height:auto;display:block"></svg><div class="m5st" style="font-size:clamp(20px,3vmin,28px);min-height:1.6em;line-height:1.6"></div><button data-d="10">+10상자</button><button data-d="1">+1상자</button><button data-d="-1">−1상자</button></div>`);
      const sv = $('svg', el), st = $('.m5st', el);
      const draw = () => {
        sv.innerHTML = Array.from({ length: Math.min(n, 30) }, (_, i) => { const x = 8 + (i % 10) * 43, y = 6 + Math.floor(i / 10) * 48, full = 10 * (i + 1) <= 243, some = !full && 10 * i < 243; return `<rect x="${x}" y="${y}" width="38" height="40" rx="6" fill="${full || some ? '#e9b872' : '#fff'}" stroke="#8a5a2b" stroke-width="3"/>${full || some ? `<text x="${x + 19}" y="${y + 27}" font-size="18" text-anchor="middle" fill="#1d3b57">${full ? 10 : 243 - 10 * i}</text>` : ''}`; }).join('');
        st.textContent = n ? `상자 ${n}개 · ${10 * n < 243 ? `남은 사과 ${243 - 10 * n}개` : '사과를 모두 담았어요'}` : '상자를 눌러 담아 봐요';
      };
      $$('button', el).forEach(b => b.onclick = () => { n = Math.max(0, Math.min(30, n + +b.dataset.d)); SFX.tap(); draw(); });
      draw();
      return {
        prompt: '사과 <b>243개</b>를<br>한 상자에 <b>10개씩</b><br><b>모두</b> 담아요.<br>꼭 필요한 만큼만!', say: '사과 이백사십삼 개를 한 상자에 열 개씩 모두 담아요. 꼭 필요한 만큼만 써요.', visual: el, kind: 'check', checkLabel: '다 담았어요 ✔', check: () => n === 25,
        hints: ['남은 사과가 있는지 봐요.', '남은 사과가 10개보다 적어도 담을 상자가 필요해요.', '빈 상자는 빼요.'],
        wrong: () => 10 * n < 243 ? '아직 담지 못한 사과가 있어요.' : '빈 상자가 있어요. 필요한 만큼만 써요.',
      };
    },
    explain: { q: '10개가 안 되는 사과가 남았는데<br>왜 <b>상자 하나</b>가 더 필요할까?', c: [
      { t: '남은 것도 모두 담아야 해서', ok: true, fb: '맞아요! 모두 담을 때는 남는 수를 올려서 생각해요.' },
      { t: '3이 5보다 작아서', ok: false, fb: '남은 것이 1개여도 담을 상자는 필요해요.' },
      { t: '상자는 늘 홀수 개여야 해서', ok: false, fb: '상자 수의 홀짝은 상관없어요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const W = ['이상', '이하', '초과', '미만'], w = rand(0, 3), n = rand(8, 60);
        const up = w === 0 || w === 2, inc = w < 2;
        if (rand(0, 1)) {
          const R = up ? { lo: n, li: inc } : { hi: n, hinc: inc };
          return { prompt: '수직선이 나타내는<br><b>수의 범위</b>는?', say: '수직선이 나타내는 수의 범위는 무엇일까요?', visual: PV(line(40, n - 3, n + 3, 1, R)), kind: 'choice', choices: W.map(x => `${n} ${x}`), answer: `${n} ${W[w]}`, hints: ['●은 그 수를 넣고, ○은 넣지 않아요.', '색칠한 선이 어느 쪽으로 가는지 봐요.'] };
        }
        const d = up ? 1 : -1, ok = inc ? n : n + d * rand(1, 4), bad = shuffle([inc ? n - d : n, n - d * 2, n - d * rand(3, 7)]);
        return { prompt: `<b>${n} ${W[w]}</b>인 수는?`, say: `${n} ${W[w]}인 수를 골라요.`, visual: big('🎯'), kind: 'choice', choices: shuffle([ok, ...bad]), answer: ok, hints: ['이상·이하는 그 수도 들어가요.', '초과·미만은 그 수가 빠져요.'] };
      }
      if (t === 1) {
        const a = rand(5, 40), k = rand(3, 9), b = a + k, li = rand(0, 1) === 1, hi = rand(0, 1) === 1;
        const ans = k - 1 + (li ? 1 : 0) + (hi ? 1 : 0);
        return nq(`<b>${a} ${li ? '이상' : '초과'} ${b} ${hi ? '이하' : '미만'}</b>인<br>자연수는 몇 개?`, `${a} ${li ? '이상' : '초과'} ${b} ${hi ? '이하' : '미만'}인 자연수는 몇 개일까요?`, big('🔢'), ans, ['양 끝의 수가 들어가는지 먼저 정해요.', '들어가는 수를 차례로 써 봐요.'], v => Math.abs(+v - ans) === 1 ? '끝의 수가 들어가는지 다시 봐요.' : null);
      }
      if (t === 2) {
        const p = pick([10, 100, 1000]), N = rand(0, 4) === 0 ? rand(12, 90) * p : rand(1201, 9899), ans = Math.ceil(N / p) * p, fl = Math.floor(N / p) * p;
        return nq(`<b>${eul(N)}</b> <b>올림</b>하여<br><b>${PLACE[p]}</b>까지<br>나타내면?`, `${eul(N)} 올림하여 ${PLACE[p]}까지 나타내면 얼마일까요?`, big('⬆️'), ans, [`${PLACE[p]} 아래의 수를 봐요.`, '아래에 남는 수가 있으면 올리고, 모두 0이면 그대로예요.'], v => +v === fl && fl !== ans ? '그건 버림이에요.' : +v === ans + p ? '아래가 모두 0인지 다시 봐요.' : null, 6);
      }
      if (t === 3) {
        const p = pick([10, 100, 1000]), N = rand(1201, 9899), ans = Math.floor(N / p) * p;
        return nq(`<b>${eul(N)}</b> <b>버림</b>하여<br><b>${PLACE[p]}</b>까지<br>나타내면?`, `${eul(N)} 버림하여 ${PLACE[p]}까지 나타내면 얼마일까요?`, big('⬇️'), ans, [`${PLACE[p]} 아래의 수는 모두 0으로 써요.`], v => +v === Math.ceil(N / p) * p && +v !== ans ? '그건 올림이에요.' : null, 6);
      }
      if (t === 4) {
        if (rand(0, 2) === 0) {
          let v; do { v = rand(1001, 8999); } while (v % 10 === 0);
          const one = rand(0, 1) === 1, unit = one ? 100 : 10, dp = one ? 1 : 2, f = k => (k / 10 ** dp).toFixed(dp), x = (v / 1000).toFixed(3), r = Math.floor((v + unit / 2) / unit);
          const ans = f(r), opts = [...new Set([ans, f(r + 1), f(r - 1), f(r + 2)])];
          return { prompt: `<b>${eul(x)}</b> <b>반올림</b>하여<br><b>소수 ${one ? '첫째' : '둘째'} 자리</b>까지<br>나타내면?`, say: `${eul(x)} 반올림하여 소수 ${one ? '첫째' : '둘째'} 자리까지 나타내면 얼마일까요?`, visual: big('🎈'), kind: 'choice', choices: shuffle(opts), answer: ans, hints: [`소수 ${one ? '둘째' : '셋째'} 자리 숫자를 봐요.`, '0~4면 버리고, 5~9면 올려요.'] };
        }
        const p = pick([10, 100, 1000]), N = rand(1201, 9899), ans = Math.round(N / p) * p;
        return nq(`<b>${eul(N)}</b> <b>반올림</b>하여<br><b>${PLACE[p]}</b>까지<br>나타내면?`, `${eul(N)} 반올림하여 ${PLACE[p]}까지 나타내면 얼마일까요?`, big('⚖️'), ans, [`${PLACE[p]} 바로 아래 자리의 숫자를 봐요.`, '0~4면 버리고, 5~9면 올려요.'], v => +v !== ans && (+v === Math.floor(N / p) * p || +v === Math.ceil(N / p) * p) ? '바로 아래 자리가 5 이상인지 봐요.' : null, 6);
      }
      if (rand(0, 1)) { const p = pick([10, 100]), N0 = rand(12, 96) * (p / 10) * 3 + rand(1, p - 1), N = N0 % p ? N0 : N0 + 3, ans = Math.ceil(N / p); return nq(`구슬 <b>${N}개</b>를 <b>${p}개</b>씩<br><b>모두</b> 담으려면<br>상자는 몇 개?`, `구슬 ${N}개를 한 상자에 ${p}개씩 모두 담으려면 상자는 최소 몇 개일까요?`, big('📦'), ans, ['남는 구슬도 담아야 해요.'], v => +v === Math.floor(N / p) ? '남은 구슬을 담을 상자가 없어요.' : null); }
      const N = rand(3, 9) * 100 + rand(5, 95), ans = Math.floor(N / 100);
      return nq(`리본 <b>${N} cm</b>로 하나에<br><b>100 cm</b>가 드는 꽃을<br>최대 몇 개 만들까?`, `리본 ${N} 센티미터로 하나에 100 센티미터가 드는 꽃 장식을 최대 몇 개 만들 수 있을까요?`, big('🎀'), ans, ['100 cm가 안 되는 리본으로는 못 만들어요.'], v => +v === ans + 1 ? '남은 리본이 모자라요.' : null);
    },
  },
  title: '딱 120 cm면 놀이 기차를 탈 수 있을까?',
  story: {
    art: park,
    text: '{name}, 다람이가 친구들과 놀이 기차를 타러 갔어요. 안내판에 <em>키 120 cm 이상</em>이라고 쓰여 있어요.',
    sub: '다람이 키는 딱 120 cm예요.',
  },
  think: { art: park, q: '안내판의 수와 <em>똑같은 키</em>도 탈 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['탈 수 있어요', '탈 수 없어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 130, '수직선', 46)}${line(260, 110, 130, 5)}`, '110부터 130까지의 수직선'), q: '먼저 아는 것! <em>115, 120, 125</em> 중에서 120보다 <em>큰</em> 수는?', choices: ['115', '120', '125'], answer: '125', hint: '수직선에서 120보다 오른쪽에 있는 수예요.', fb: '맞아요! <em>125</em>는 120보다 커요. 120은 120과 <em>같은</em> 수예요.' },
  predict: {
    art: park,
    done: () => board('이상', { lo: 120, li: true }),
    q: '「키 120 cm <em>이상</em>」이면 딱 120 cm인 다람이는?', picks: ['탈 수 있어요', '탈 수 없어요'], right: '탈 수 있어요',
    whys: ['딱 맞는 키도 들어갈 것 같아서', '120보다 커야 할 것 같아서', '전에 안내판에서 본 것 같아서'], go: '📏 안내판의 뜻 살펴보기',
    say: '<em>이상</em>은 그 수와 <em>같거나 큰</em> 수예요. 그래서 120 cm도 탈 수 있어요.', next: '말을 바꿔 견주기 ▶', label: '딱 120 cm가 탈 수 있는지 예상',
  },
  plans: {
    art: park,
    head: '안내판의 말을 <em>네 가지</em>로 바꿔 가며 누가 타는지 봐요.', items: PLA, label: '안내판의 말 바꿔 보기',
    ask: { q: '✅ 딱 <em>120 cm</em>도 타는 안내판의 <em>같은 점</em>은?', choices: ['「이상」이나 「이하」라고 쓰여 있어요', '「초과」나 「미만」이라고 쓰여 있어요', '큰 키만 탈 수 있어요'], answer: '「이상」이나 「이하」라고 쓰여 있어요', hint: '✅가 나온 두 가지의 말을 견줘 봐요.', fb: '발견! <em>이상·이하</em>는 그 수를 <em>넣고</em>, <em>초과·미만</em>은 <em>넣지 않아요</em>.' },
  },
  explainArt: boxes,
  concept: i => {
    const head = t => tx(400, 66, t, 46);
    if (i === 0) return blue(`${head('120 이상 · 120 이하')}${line(180, 110, 130, 5, { lo: 120, li: true })}${tx(400, 286, '120 이상: 120, 121, 122, …', 36, OR)}${line(360, 110, 130, 5, { hi: 120, hinc: true })}${tx(400, 466, '120 이하: …, 118, 119, 120', 36, OR)}`, '120 이상과 120 이하');
    if (i === 1) return cream(`${head('120 초과 · 120 미만')}${line(180, 110, 130, 5, { lo: 120, li: false })}${tx(400, 286, '120 초과: 120보다 큰 수', 36, OR)}${line(360, 110, 130, 5, { hi: 120, hinc: false })}${tx(400, 466, '120 미만: 120보다 작은 수', 36, OR)}`, '120 초과와 120 미만');
    if (i === 2) return blue(`${head('115 이상 125 미만')}${line(250, 110, 130, 5, { lo: 115, li: true, hi: 125, hinc: false })}${tx(400, 380, '●은 넣고, ○은 넣지 않아요', 40, GR)}`, '115 이상 125 미만인 수의 범위');
    if (i === 3) return cream(`${head('243을 올림하면')}${tx(400, 180, '십의 자리까지: 243 → 250', 46, OR)}${tx(400, 270, '백의 자리까지: 243 → 300', 46, BL)}${tx(400, 390, '200은 백의 자리까지 올림해도', 36)}${tx(400, 440, '그대로 200', 40, GR)}`, '올림');
    if (i === 4) return blue(`${head('243을 버림하면')}${tx(400, 200, '십의 자리까지: 243 → 240', 46, OR)}${tx(400, 300, '백의 자리까지: 243 → 200', 46, BL)}${tx(400, 420, '아래 수를 모두 0으로', 40, GR)}`, '버림');
    if (i === 5) return cream(`${head('반올림: 더 가까운 쪽으로')}${line(230, 240, 250, 1, null, false)}<circle cx="272" cy="230" r="15" fill="#1d4f91"/><circle cx="592" cy="230" r="15" fill="#c2410c"/>${tx(80, 290, '240', 36)}${tx(400, 290, '245', 36)}${tx(720, 290, '250', 36)}${tx(272, 188, '243', 40, BL)}${tx(592, 188, '248', 40, OR)}${tx(400, 370, '243 → 240', 44, BL)}${tx(400, 440, '248 → 250', 44, OR)}`, '반올림');
    return blue(`${head('어느 어림이 필요할까?')}${tx(400, 170, '📦 모두 담기 → 올림', 44, OR)}${tx(400, 280, '🎀 꽉 채운 것만 → 버림', 44, BL)}${tx(400, 390, '👥 가까운 수로 말하기 → 반올림', 44, GR)}`, '상황에 따라 고르는 어림');
  },
  cards: [
    { t: '<em>이상</em>은 그 수와 같거나 큰 수, <em>이하</em>는 그 수와 같거나 작은 수예요.' },
    { t: '<em>초과</em>는 그 수보다 큰 수, <em>미만</em>은 그 수보다 작은 수예요.' },
    { t: '수직선에서 <em>●</em>은 넣는 수, <em>○</em>은 넣지 않는 수예요.', say: '수직선에서 색칠한 동그라미는 넣는 수, 빈 동그라미는 넣지 않는 수예요.' },
    { t: '<em>올림</em>은 구하려는 자리 아래에 남는 수가 있으면 올려서 나타내요.' },
    { t: '<em>버림</em>은 구하려는 자리 아래 수를 버려서 나타내요.' },
    { t: '<em>반올림</em>은 바로 아래 자리가 <em>0~4</em>면 버리고, <em>5~9</em>면 올려요.', say: '반올림은 바로 아래 자리가 영에서 사면 버리고, 오에서 구면 올려요.' },
    { t: '모두 담아야 하면 <em>올림</em>, 꽉 찬 것만 세면 <em>버림</em>, 가까운 수로 말할 땐 <em>반올림</em>이에요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: () => cream(line(250, 110, 130, 5, { lo: 120, li: true }), '120에 색칠한 동그라미가 있는 수직선'), q: '다람이에게 <em>이상</em>과 <em>초과</em>가 어떻게 다른지 알려 줄래?', sub: '“그 수”라는 말도 써 봐요.', picks: ['이상은 그 수를 넣고, 초과는 안 넣어', '둘은 같은 말이야', '아직 잘 모르겠어요'] },
  wonder: ['엘리베이터의 무게 안내에는 어떤 말이 쓰일까?', '뉴스의 “약 5만 명”은 어떻게 어림한 걸까?', '물건값은 올림해서 챙길까, 버림해서 챙길까?', '지금은 없어요'],
  names: { count: '120보다 큰 수 (앞에서 배운 것)', same: '딱 120 cm도 타는 안내판의 같은 점' },
  tips: ['주차장·놀이기구 안내판에서 이상·이하 찾아보기', '장 볼 때 “모자라지 않게 얼마를 낼까?” 어림해 보기', '우리 동네 인구를 반올림해 말해 보기'],
  notes: ['놀이 기차와 사과 이야기는 지어낸 예시예요.', '교육과정: 5학년 2학기 「수의 범위와 어림하기」 ([6수01-02], [6수01-03]).'],
});

})();
