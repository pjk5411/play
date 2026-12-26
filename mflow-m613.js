/* 6-1 3단원 「소수의 나눗셈」
   기준: 2022 개정 미래엔 수학 지도서 6-1 (차시: (소수)÷(자연수) — 자연수의 나눗셈 이용, 각 자리에서 나누기, 몫이 1보다 작음, 0을 내려 계산, 몫에 0 → (자연수)÷(자연수)의 몫을 소수로). 글과 그림은 새로 만든 것. */
(() => {
if (!window.MFG4) return;
const { room, blue, cream } = window.MFG4;
const { tx } = window.MFART;
const INK = '#1d3b57', OR = '#c2410c', BL = '#1d4f91', GR = '#166534', RED = '#c22a30', ONE = '#fbbf24', TEN = '#38bdf8';

/* n / 10^p 를 소수 글자로 */
const dec = (n, p) => (n / 10 ** p).toFixed(p).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
/* 1 모형(10줄)과 0.1 모형 */
const one = (x, y, s = 90) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${ONE}" stroke="#92600a" stroke-width="4"/>` + Array.from({ length: 9 }, (_, i) => `<line x1="${x + (i + 1) * s / 10}" y1="${y}" x2="${x + (i + 1) * s / 10}" y2="${y + s}" stroke="#b45309" stroke-width="1.5"/>`).join('');
const tenth = (x, y, s = 90) => `<rect x="${x}" y="${y}" width="${s / 10 + 2}" height="${s}" fill="${TEN}" stroke="#075985" stroke-width="3"/>`;
const ones = (n, x, y, s = 90, gap = 14) => Array.from({ length: n }, (_, i) => one(x + i * (s + gap), y, s)).join('');
const tens = (n, x, y, s = 90, gap = 8) => Array.from({ length: n }, (_, i) => tenth(x + i * (s / 10 + 2 + gap), y, s)).join('');

const five = () => cream(`${tx(400, 66, '꿀 5.2 L', 52)}${ones(5, 80, 140, 100, 16)}${tens(2, 690, 140, 100, 12)}${tx(400, 320, '노란 판 1장 = 1 L, 파란 막대 1개 = 0.1 L', 32)}${[0, 1, 2, 3].map(k => `<path d="M${130 + k * 180} 370h90l-10 80h-70Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`).join('')}`, '꿀 5.2리터와 빈 병 네 개');
const shared = () => cream(`${tx(400, 56, '한 병에 1과 0.3', 48)}${[0, 1, 2, 3].map(k => { const x = 90 + (k % 2) * 380, y = 90 + Math.floor(k / 2) * 150; return one(x, y, 110) + tens(3, x + 130, y, 110, 14); }).join('')}${tx(400, 468, '5.2 ÷ 4 = 1.3', 52, OR)}`, '네 병마다 일 하나와 영점일 세 개');

const calc = (top, l1, l2, note, c) => blue(`${tx(400, 80, top, 46)}${tx(400, 200, l1, 58)}${tx(400, 300, l2, 58, c)}${tx(400, 420, note, 40, c)}`, top);
const PLA = {
  frac: { btn: '🍰 분수로 바꿔 나누기', name: '분수', ok: true, result: '1.3', note: '10분의 13', art: () => calc('분수로 바꾸면', '10분의 52 ÷ 4', '= 10분의 13 = 1.3', '분자 52를 4로 나눠요', GR) },
  nat: { btn: '🔟 52 ÷ 4를 이용하기', name: '자연수 이용', ok: true, result: '1.3', note: '13의 10분의 1', art: () => calc('10분의 1 배', '52 ÷ 4 = 13', '5.2 ÷ 4 = 1.3', '몫도 13의 10분의 1이에요', GR) },
  est: { btn: '🔎 어림해서 확인하기', name: '어림', ok: true, result: '1.3', note: '1보다 조금 커요', art: () => calc('어림하면', '5.2는 5쯤', '5 ÷ 4 = 1과 조금', '그래서 1.3이 알맞아요', GR) },
  drop: { btn: '🙈 소수점을 지우기', name: '소수점 지우기', ok: false, result: '13', note: '13×4=52, 너무 커요', art: () => calc('소수점을 지우면', '52 ÷ 4 = 13', '13 × 4 = 52', '5.2가 아니라 52가 돼요', RED) },
};

const big = e => `<div class="mbig">${e}</div>`;
/* 값이 서로 다른 보기 4개 */
const dq = (prompt, say, q, p, cands, hints, emoji = '➗') => {
  const ans = dec(q, p), seen = new Set([+ans]), ch = [ans];
  cands.concat([[q + 1, p], [q + 10, p], [q, p + 2], [q + 2, p]]).forEach(([n, pp]) => { const s = dec(n, pp); if (ch.length < 4 && n > 0 && !seen.has(+s)) { seen.add(+s); ch.push(s); } });
  return { prompt, say, visual: big(emoji), kind: 'choice', choices: ch, answer: ans, hints };
};
const pickQ = (lo, hi, ok) => { let q; do { q = rand(lo, hi); } while (!ok(q)); return q; };

room({
  css: '.m613{width:100%;max-width:440px;margin:auto;text-align:center}.m613 svg{width:100%;display:block}.m613 .m613b{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;margin-top:4px}.m613 .m613b button{min-height:52px;border:3px solid #92600a;border-radius:14px;background:#fff8e1;font:inherit;font-size:clamp(14px,2vmin,17px);line-height:1.15;color:#1d3b57;padding:3px}',
  unit: {
    id: 'm613', g: 6, s: 1, name: '소수의 나눗셈', icon: '🍯',
    concept: '소수를 자연수로 나눌 때도 자리마다 똑같이 나눠요. 남으면 아래 자리로 바꾸고, 몫의 소수점은 나누어지는 수의 소수점에 맞춰요.',
    explore() {
      let W = 5, T = 2, gw = 0, gt = 0;
      const el = h(`<div class="m613"><svg viewBox="0 0 400 200"></svg><div class="m613b"><button data-k="w">1을 한 개씩<br>나눠 주기</button><button data-k="c">1 하나를<br>0.1로 바꾸기</button><button data-k="t">0.1을 한 개씩<br>나눠 주기</button></div></div>`);
      const sv = $('svg', el);
      const draw = () => {
        let s = `<text x="6" y="20" font-size="17" fill="${INK}">남은 것</text>`;
        s += Array.from({ length: W }, (_, i) => one(6 + i * 46, 28, 40)).join('') + Array.from({ length: T }, (_, i) => tenth(244 + (i % 12) * 12, 28 + Math.floor(i / 12) * 0, 40)).join('');
        for (let k = 0; k < 4; k++) {
          const x = 6 + k * 99;
          s += `<rect x="${x}" y="90" width="90" height="104" rx="10" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
          s += Array.from({ length: gw }, (_, i) => one(x + 8 + i * 40, 98, 36)).join('') + Array.from({ length: gt }, (_, i) => tenth(x + 8 + i * 12, 146, 40)).join('');
        }
        sv.innerHTML = s;
      };
      $$('button', el).forEach(b => b.onclick = () => {
        const k = b.dataset.k;
        if (k === 'w') { if (W < 4) { SFX.no(); toast('1짜리가 4개보다 적어요'); return; } W -= 4; gw++; }
        else if (k === 'c') { if (!W) { SFX.no(); toast('바꿀 1짜리가 없어요'); return; } if (T + 10 > 12) { SFX.no(); toast('0.1을 먼저 나눠 줘요'); return; } W--; T += 10; }
        else { if (T < 4) { SFX.no(); toast('0.1짜리가 4개보다 적어요'); return; } T -= 4; gt++; }
        SFX.tap(); draw();
      });
      draw();
      return {
        prompt: '<b>5.2</b>를 네 병에<br>똑같이<br>나눠 봐요.', say: '꿀 오 점 이 리터를 네 병에 똑같이 나눠 봐요.', visual: el, kind: 'check', checkLabel: '다 나눴어요 ✔', check: () => !W && !T,
        hints: ['1짜리부터 하나씩 나눠 줘요.', '남은 1짜리는 0.1 열 개로 바꿀 수 있어요.'],
        wrong: () => W ? '1짜리가 아직 남았어요.' : '0.1짜리가 아직 남았어요.',
      };
    },
    explain: { q: '몫의 <b>소수점</b>은 왜<br>나누어지는 수의 소수점에<br>맞춰 찍을까?', c: [
      { t: '1은 1끼리, 0.1은 0.1끼리 나눈 몫이라서', ok: true, fb: '맞아요! 자리마다 나눈 몫이 그 자리에 놓여요.' },
      { t: '소수점은 아무 데나 찍어도 돼서', ok: false, fb: '1.3과 13은 크기가 아주 달라요.' },
      { t: '나누는 수가 늘 소수라서', ok: false, fb: '지금 나누는 수 4는 자연수예요.' }] },
    gen(lv, i) {
      const t = i % 6;
      if (t === 0) {
        const k = rand(2, 4), q = pickQ(112, 244, v => v % 10), p = rand(1, 2), n = q * k;
        return dq(`<b>${n} ÷ ${k} = ${q}</b><br><b>${dec(n, p)} ÷ ${k}</b>${josa(k, '은', '는')}?`, `${n} 나누기 ${k}${josa(k, '은', '는')} ${q}예요. ${dec(n, p)} 나누기 ${k}${josa(k, '은', '는')}?`, q, p, [[q, p + 1], [q, 0], [q, p === 1 ? 2 : 1]], ['나누어지는 수가 몇 분의 1이 되었나요?', '몫도 같은 만큼 작아져요.']);
      }
      if (t === 1) {
        const k = rand(3, 8), q = pickQ(13, 89, v => v % 10 && (v * k) % 10), n = q * k;
        return dq(`<b>${dec(n, 1)} ÷ ${k}</b>`, '소수를 자연수로 나눠요.', q, 1, [[q, 2], [q, 0], [q + 1, 1]], [`${n} ÷ ${k}를 이용해 봐요.`, '몫의 소수점 위치를 맞춰요.']);
      }
      if (t === 2) {
        const k = rand(3, 9), q = pickQ(13, 98, v => v % 10), n = q * k;
        return dq(`<b>${dec(n, 2)} ÷ ${k}</b>`, '몫이 1보다 작은 나눗셈이에요.', q, 2, [[q, 1], [q, 3], [q, 0]], ['일의 자리에서는 나눌 수 없어요.', '몫의 일의 자리에 0을 써요.']);
      }
      if (t === 3) {
        const k = pick([2, 4, 5]); let n; do { n = rand(21, 99); } while (n % k === 0 || (n * 10) % k !== 0);
        const q = n * 10 / k;
        return dq(`<b>${dec(n, 1)} ÷ ${k}</b>`, '0을 내려 계산해요.', q, 2, [[q, 1], [Math.floor(n / k), 1], [q, 3]], ['나머지가 있으면 0을 내려요.', `${dec(n, 1)} = ${dec(n, 1)}0이에요.`]);
      }
      if (t === 4) {
        const k = rand(2, 8), w = rand(1, 4), d = rand(2, 9), q = w * 100 + d, n = q * k;
        return dq(`<b>${dec(n, 2)} ÷ ${k}</b>`, '소수를 자연수로 나눠요.', q, 2, [[w * 10 + d, 1], [q, 3], [q, 1]], ['나눌 수 없는 자리에는 몫에 0을 써요.', '어림해서 크기를 확인해요.']);
      }
      const b = pick([2, 4, 5, 20, 25]); let a; do { a = rand(3, 49); } while (a % b === 0);
      const q = a * 100 / b;
      if (rand(0, 1)) return dq(`리본 <b>${a} m</b>를<br><b>${b}</b>명이 나누면<br>한 명은 몇 m?`, '한 사람이 받는 리본은 몇 미터일까요?', q, 2, [[q, 1], [q, 3], [Math.floor(a / b), 0]], ['똑같이 나누니 나눗셈이에요.', '남으면 0.1 단위로 바꿔 나눠요.'], '🎀');
      return dq(`<b>${a} ÷ ${b}</b><br>몫을 소수로 나타내면?`, '자연수의 나눗셈 몫을 소수로 나타내요.', q, 2, [[q, 1], [q, 3], [Math.floor(a / b), 0]], ['일의 자리에서 남은 수 뒤에 0을 내려요.', '소수점을 찍고 계속 나눠요.']);
    },
  },
  title: '하나를 더 잘게 바꿔 나눌 수 있을까?',
  story: {
    art: five,
    text: `{name}, 다람이가 <em>꿀 5.2 L</em>를 모았어요.`,
    sub: '병 네 개에 똑같이 나누어 담으려고 해요.',
  },
  think: { art: five, q: '<em>5.2 ÷ 4</em>처럼 소수도 <em>똑같이 나눌 수 있을까?</em>', sub: '맞고 틀린 것은 없어요.', picks: ['나눌 수 있어요', '자연수만 나눌 수 있어요', '잘 모르겠어요'] },
  know: { art: () => blue(`${tx(400, 90, '84 ÷ 4', 80)}${tx(400, 220, '십의 자리 8, 일의 자리 4', 44)}`, '팔십사 나누기 사'), q: '먼저 아는 것! <em>84 ÷ 4</em>의 몫은?', choices: ['12', '21', '24'], answer: '21', hint: '80과 4를 따로 4로 나눠요.', fb: '맞아요! <em>80 ÷ 4 = 20</em>, <em>4 ÷ 4 = 1</em>이에요.' },
  predict: {
    art: five,
    done: shared,
    q: '병 하나에는 꿀이 <em>몇 L</em> 담길까?', picks: ['13 L', '1.3 L', '0.13 L'], right: '1.3 L',
    whys: ['52를 4로 나누면 되니까', '5를 4로 나누면 1과 남으니까', '소수라서 작을 것 같아서'], go: '🫙 병에 나눠 담기',
    say: '1씩 담고, 남은 1은 <em>0.1 열 개</em>로 바꿔요. 한 병에 <em>1.3 L</em>!', next: '다른 방법으로도 확인하기 ▶', label: '한 병의 양 예상',
  },
  plans: {
    art: () => cream(`${tx(400, 130, '한 병에 얼마?', 56)}${tx(400, 300, '5.2 ÷ 4', 100)}`, '5.2 나누기 4'),
    head: '<em>5.2 ÷ 4</em>를 <em>네 가지</em>로 살펴봐요.', items: PLA, label: '소수 나누기 방법',
    ask: { q: '✅ 몫이 알맞은 방법들의 <em>같은 점</em>은?', choices: ['5.2의 크기를 그대로 지켜 나눴어요', '소수점을 없앴어요', '나누는 수를 바꿨어요'], answer: '5.2의 크기를 그대로 지켜 나눴어요', hint: '13이 나온 방법은 무엇이 달랐나요?', fb: '발견! <em>0.1이 52개</em>를 4로 나누면 0.1이 13개, <em>1.3</em>이에요.' },
  },
  explainArt: shared,
  concept: i => {
    const head = t => tx(400, 60, t, 44);
    if (i === 0) return blue(`${head('자연수의 나눗셈 이용')}${tx(400, 170, '246 ÷ 2 = 123', 56)}${tx(400, 280, '24.6 ÷ 2 = 12.3', 56, BL)}${tx(400, 390, '2.46 ÷ 2 = 1.23', 56, OR)}`, '자연수의 나눗셈을 이용');
    if (i === 1) return shared();
    if (i === 2) return cream(`${head('몫이 1보다 작을 때')}${tx(400, 180, '2.45 ÷ 5 = 0.49', 60)}${tx(400, 300, '2를 5로 못 나눠요', 40)}${tx(400, 390, '몫의 일의 자리에 0', 44, OR)}`, '2.45 나누기 5');
    if (i === 3) return blue(`${head('0을 내려 계산')}${tx(400, 180, '8.6 ÷ 4', 60)}${tx(400, 290, '= 8.60 ÷ 4', 56, BL)}${tx(400, 400, '= 2.15', 60, OR)}`, '8.6 나누기 4');
    if (i === 4) return cream(`${head('몫에 0이 들어갈 때')}${tx(400, 180, '6.15 ÷ 3 = 2.05', 60)}${tx(400, 300, '0.1자리: 1을 3으로 못 나눠요', 36)}${tx(400, 390, '0을 쓰고 다음 자리까지', 44, OR)}`, '6.15 나누기 3');
    if (i === 5) return blue(`${head('자연수 ÷ 자연수')}${tx(400, 180, '7 ÷ 4', 60)}${tx(400, 290, '= 7.00 ÷ 4', 56, BL)}${tx(400, 400, '= 1.75', 60, OR)}`, '7 나누기 4는 1.75');
    return cream(`${head('어림으로 확인')}${tx(400, 190, '19.6 ÷ 4', 60)}${tx(400, 300, '20 ÷ 4 = 5 쯤', 52)}${tx(400, 400, '→ 4.9', 60, OR)}`, '어림하여 소수점 위치 확인');
  },
  cards: [
    { t: '나누어지는 수가 <em>10분의 1</em>이 되면 몫도 <em>10분의 1</em>이 돼요.' },
    { t: '높은 자리부터 나누고, 남으면 <em>아래 자리로 바꿔</em> 나눠요. 소수점은 나누어지는 수에 맞춰 찍어요.' },
    { t: '자연수 부분을 나눌 수 없으면 몫의 일의 자리에 <em>0</em>을 써요.' },
    { t: '나누어떨어지지 않으면 <em>0을 내려</em> 계속 나눠요.' },
    { t: '어떤 자리에서 나눌 수 없으면 몫의 그 자리에 <em>0</em>을 쓰고 다음 자리를 내려요.' },
    { t: '<em>자연수 ÷ 자연수</em>의 몫도 소수점을 찍고 0을 내려 <em>소수</em>로 나타낼 수 있어요.' },
    { t: '<em>어림</em>해 보면 몫의 소수점 위치가 맞는지 확인할 수 있어요.' },
  ],
  practice: [0, 1, 2, 3, 4, 5],
  now: { art: shared, q: '다람이에게 <em>5.2 ÷ 4</em>를 알려 줄래?', sub: '“0.1”이라는 말도 써 봐요.', picks: ['남은 1을 0.1 열 개로 바꿔 나눠', '소수점을 지우면 돼', '아직 잘 모르겠어요'] },
  wonder: ['끝없이 나누어지는 수도 있을까?', '소수를 소수로도 나눌 수 있을까?', '돈을 나눌 때도 소수가 나올까?', '지금은 없어요'],
  names: { count: '84 ÷ 4 (앞에서 배운 것)', same: '몫이 알맞은 방법들의 같은 점' },
  tips: ['키를 잰 수를 똑같이 반으로 나눠 말해 보기', '계산 전에 “몇쯤일까?” 먼저 묻기', '물 1 L를 10칸으로 나눠 0.1 L 만져 보기'],
  notes: ['꿀 이야기는 지어낸 예시예요.', '교육과정: 6학년 1학기 「소수의 나눗셈」.'],
});

})();
