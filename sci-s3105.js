/* =========================================================
   과학 탑 3학년 「수평잡기로 무게 비교하기」(s3105) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과01-02] 수평잡기 활동을 통해 물체의 무게를 비교할 수 있다.
   질문 → 처음 생각 → 같은 자리에 올리기(아는 것) → 가벼운 쪽이 내려감(막히는 장면)
   → 수평 잡을 자리 찾기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   막대 기울기: 양쪽이 같지 않으면 끝이 바닥에 닿을 때까지 돌아감(각도가 무게 차이에 비례하지 않음).
   양쪽 (무게 × 받침점에서의 거리)는 내부 값일 뿐, 화면에는 식을 쓰지 않음(3학년)
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'bl' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t}</text>`;

  /* ---------- 수평대 ---------- */
  const PX = 400, PY = 336, U = 76, FLOOR = 420, HALF = 335;
  const MAXA = Math.asin((FLOOR - PY - 21) / HALF) * 180 / Math.PI; // 막대 끝이 바닥에 닿는 각
  const room_ = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/><path d="M0 ${FLOOR} H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#e9c795"/><path d="M0 ${FLOOR}H800" stroke="#a67c46" stroke-width="5"/><path d="M0 460H800 M170 ${FLOOR}v40 M450 ${FLOOR}v40 M690 ${FLOOR}v40 M300 460v40 M590 460v40" stroke="#c9a46b" stroke-width="3" opacity=".7"/>`;
  // 쌓기 블록(모두 같은 블록). 바닥 가운데가 (x, 0)
  const cube = (x, y, c = '#60a5fa', d = '#1d4ed8') => `<g transform="translate(${f1(x)} ${f1(y)})"><rect x="-27" y="-52" width="54" height="52" rx="8" fill="${c}" stroke="${d}" stroke-width="4"/><rect x="-19" y="-45" width="26" height="9" rx="4" fill="#fff" opacity=".55"/><circle cx="0" cy="-22" r="9" fill="none" stroke="${d}" stroke-width="3" opacity=".5"/></g>`;
  const stack = (x, n) => Array.from({ length: n }, (_, i) => cube(x, -i * 53)).join('');
  // 선물 상자: 바닥 가운데 (x,0), 크기 w×h
  const box = (x, w, hh, c, d, rib = '#fde047') => `<g transform="translate(${f1(x)} 0)" stroke-linejoin="round"><rect x="${-w / 2}" y="${-hh}" width="${w}" height="${hh}" rx="8" fill="${c}" stroke="${d}" stroke-width="4"/><rect x="${-w * .08}" y="${-hh}" width="${w * .16}" height="${hh}" fill="${rib}"/><rect x="${-w / 2 - 3}" y="${-hh - 12}" width="${w + 6}" height="18" rx="6" fill="${c}" stroke="${d}" stroke-width="4"/><path d="M0 ${-hh - 12} c-6 -24 -34 -22 -30 -8 c3 10 20 9 30 8 c10 1 27 2 30 -8 c4 -14 -24 -16 -30 8" fill="${rib}" stroke="#b45309" stroke-width="3"/></g>`;
  const apple = x => `<g transform="translate(${f1(x)} 0)"><path d="M0 -62 C-14 -72 -44 -66 -44 -36 C-44 -12 -24 2 -12 0 C-6 -1 -3 -4 0 -4 C3 -4 6 -1 12 0 C24 2 44 -12 44 -36 C44 -66 14 -72 0 -62Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/><path d="M0 -62 q0 -12 8 -18" stroke="#713f12" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 -72 q16 -12 24 0 q-12 8 -24 0z" fill="#4ade80" stroke="#15803d" stroke-width="3"/><path d="M-30 -46 q4 -12 16 -14" stroke="#fca5a5" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  const tanger = x => `<g transform="translate(${f1(x)} 0)"><ellipse cx="0" cy="-28" rx="34" ry="28" fill="#fb923c" stroke="#c2410c" stroke-width="4"/><path d="M-4 -55 q10 -8 18 0 q-8 7 -18 0z" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="-2" cy="-52" r="4" fill="#7c2d12"/><path d="M-22 -38 q4 -10 14 -11" stroke="#fdba74" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#c2410c" opacity=".5"><circle cx="10" cy="-22" r="2"/><circle cx="-8" cy="-14" r="2"/><circle cx="18" cy="-34" r="2"/></g></g>`;
  const pear = x => `<g transform="translate(${f1(x)} 0)"><path d="M0 -76 C-14 -76 -16 -58 -20 -48 C-42 -36 -42 0 0 0 C42 0 42 -36 20 -48 C16 -58 14 -76 0 -76Z" fill="#fcd34d" stroke="#a16207" stroke-width="4"/><path d="M0 -76 q-2 -10 6 -16" stroke="#713f12" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#a16207" opacity=".45"><circle cx="-12" cy="-22" r="2.5"/><circle cx="10" cy="-30" r="2.5"/><circle cx="2" cy="-12" r="2.5"/><circle cx="16" cy="-14" r="2.5"/></g></g>`;
  const ITEMS = {
    cube1: x => stack(x, 1), cube2: x => stack(x, 2), cube3: x => stack(x, 3),
    big: x => box(x, 118, 96, '#60a5fa', '#1d4ed8'), small: x => box(x, 62, 52, '#f87171', '#b91c1c'),
    same: x => box(x, 80, 66, '#34d399', '#047857'),
    apple, tanger, pear,
  };
  // o: L={k,d} R={k,d}, tilt(도, +면 오른쪽이 내려감), props: 끝에 괸 받침, nums: 칸 숫자, labels: 물체 위 글자
  function beam(o = {}) {
    const { L, R, tilt = 0, props = false, label = '수평대', lab = [], cls = '' } = o;
    let marks = '';
    for (let i = 1; i <= 4; i++) for (const s of [-1, 1]) marks += `<path d="M${PX + s * i * U} ${PY - 9}v7" stroke="#8a5525" stroke-width="4"/><text x="${PX + s * i * U}" y="${PY + 17}" font-size="27" text-anchor="middle" fill="#4a2c10">${i}</text>`;
    const item = (it, s) => it ? `<g transform="translate(0 ${PY - 9})">${ITEMS[it.k](PX + s * it.d * U)}</g>` : '';
    const lbl = lab.map(([s, d, t, y]) => chip(PX + s * d * U, y || 96, t, 30)).join('');
    const prop = props ? [-1, 1].map(s => `<rect x="${PX + s * (HALF - 26) - 18}" y="${PY + 21}" width="36" height="${FLOOR - PY - 21}" rx="6" fill="#c4ccd8" stroke="#64748b" stroke-width="4"/>`).join('') : '';
    return svg(`${room_()}
      <path d="M${PX} ${PY + 20} L${PX + 52} ${FLOOR} H${PX - 52}Z" fill="#9aa5b8" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>
      ${prop}
      <g transform="rotate(${f1(tilt)} ${PX} ${PY})"><rect x="${PX - HALF}" y="${PY - 9}" width="${HALF * 2}" height="30" rx="7" fill="#e5b275" stroke="#8a5525" stroke-width="4"/>${marks}${item(L, -1)}${item(R, 1)}</g>
      <circle cx="${PX}" cy="${PY + 16}" r="6" fill="#334155"/>${lbl}`, label, cls);
  }
  // 받침목을 빼면: 무게 × 거리가 큰 쪽이 내려감
  const W = { cube1: 1, cube2: 2, cube3: 3, big: 1, small: 3, same: 2, apple: 3, tanger: 2, pear: 4 };
  const side = (L, R) => { const t = W[R.k] * R.d - W[L.k] * L.d; return t > 0 ? 1 : t < 0 ? -1 : 0; };
  // p 0→1: 받침목을 빼고 기울어짐(끝이 닿으면 살짝 튕기고 멈춤). 같으면 그대로 수평
  function release(L, R, p, o = {}) {
    const s = side(L, R);
    let k = 0;
    if (p > .15) { const u = clamp((p - .15) / .55); k = u * u; if (p > .7) { const v = clamp((p - .7) / .3); k = 1 - .08 * Math.abs(Math.sin(v * Math.PI * 2)) * (1 - v); } }
    const wob = s === 0 && p > .15 && p < .8 ? Math.sin((p - .15) * 22) * 1.2 * (1 - p) : 0;
    return beam(Object.assign({ L, R, tilt: s * MAXA * k + wob, props: p <= .15, label: p <= .15 ? '양 끝을 받침목으로 괸 수평대' : s ? (s > 0 ? '오른쪽이 내려간 수평대' : '왼쪽이 내려간 수평대') : '수평이 된 수평대' }, o));
  }
  const word = s => s > 0 ? '오른쪽이 내려갔어요' : s < 0 ? '왼쪽이 내려갔어요' : '수평이 되었어요';

  /* ---------- 질문 그림: 큰 상자와 작은 상자 ---------- */
  const hookArt = () => svg(`${room_()}<g transform="translate(0 ${FLOOR})">${box(245, 190, 170, '#60a5fa', '#1d4ed8')}${box(580, 104, 92, '#f87171', '#b91c1c')}</g>${chip(245, 160, 'ㄱ', 46)}${chip(580, 248, 'ㄴ', 46)}${chip(420, 80, '어느 상자가 더 무거울까?', 40)}`, '큰 파란 상자 ㄱ과 작은 빨간 상자 ㄴ');

  /* ---------- 수평 잡을 자리 찾기 ---------- */
  const PUZZLES = [
    { id: 'a', L: { k: 'cube2', d: 2 }, R: 'cube1', head: '왼쪽 <em>2칸</em>에 블록 <em>2개</em>가 있어요. 블록 <em>1개</em>를 오른쪽 <em>몇 칸</em>에 놓으면 수평이 될까요?', ans: 4 },
    { id: 'b', L: { k: 'cube3', d: 1 }, R: 'cube1', head: '이번엔 왼쪽 <em>1칸</em>에 블록 <em>3개</em>! 블록 <em>1개</em>는 오른쪽 <em>몇 칸</em>에 놓아야 할까요?', ans: 3 },
  ];
  function finder() {
    const st = api.st, T = st.tr.find || (st.tr.find = { a: [], b: [] });
    const pz = PUZZLES.find(p => !T[p.id].includes(p.ans)) || PUZZLES[PUZZLES.length - 1];
    const solvedAll = PUZZLES.every(p => T[p.id].includes(p.ans));
    const show = (p, n) => beam({ L: p.L, R: n ? { k: p.R, d: n } : null, props: true, label: '양 끝을 받침목으로 괸 수평대' });
    api.setArt(solvedAll ? release(pz.L, { k: pz.R, d: pz.ans }, 1) : show(pz));
    const head = api.add(`<div class="srm-say">${pz.head}</div>`);
    const keys = api.add('<div class="srm-opts c2"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    let busy = false;
    const card = (p, n) => {
      const s = side(p.L, { k: p.R, d: n });
      return api.el(`<div class="srm-res">${release(p.L, { k: p.R, d: n }, 1, { cls: 'thumb' })}<div>${p.id === 'a' ? '첫째' : '둘째'} · 오른쪽 ${n}칸: <b>${s === 0 ? '수평!' : word(s)}</b></div></div>`);
    };
    PUZZLES.forEach(p => T[p.id].forEach(n => out.appendChild(card(p, n))));
    const done = () => {
      keys.style.display = 'none';
      head.innerHTML = '두 번 모두 수평을 잡았어요! 아래 결과에서 <em>수평!</em>인 자리를 견주어 봐요.';
      api.ask('find', { q: '무거운 쪽과 가벼운 쪽이 <em>수평</em>이 되려면 어떻게 놓아야 했나요?', opts: ['무거운 것을 받침점에 더 가까이', '가벼운 것을 받침점에 더 가까이', '아무 데나 놓아도 돼요'], ans: '무거운 것을 받침점에 더 가까이', hints: ['블록이 많은 쪽과 적은 쪽, 어느 쪽이 가운데에 가까웠나요?', '블록 1개는 4칸이나 3칸처럼 멀리 놓았어요.'], why: '맞아요! 무게가 다를 때는 <em>무거운 것을 받침점에 가까이</em>, 가벼운 것을 멀리 놓으면 수평이 돼요. 시소에서 어른이 가운데 가까이 앉는 것과 같아요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (solvedAll) return done();
    api.next(null, false);
    [1, 2, 3, 4].forEach(n => {
      const b = api.el(`<button class="srm-opt ${T[pz.id].includes(n) ? (n === pz.ans ? 'ok' : 'no') : ''}">${n}칸에 놓기</button>`); keys.appendChild(b);
      b.onclick = () => {
        if (busy || T[pz.id].includes(n)) return; busy = true; SFX.pop();
        $$('.srm-opt', keys).forEach(x => x.classList.toggle('sel', x === b));
        const R = { k: pz.R, d: n };
        api.anim(2100, g => api.setArt(release(pz.L, R, g)), () => {
          busy = false; T[pz.id].push(n); api.keepState();
          const c = card(pz, n); out.appendChild(c); api.reveal(c); b.classList.remove('sel'); b.classList.add(n === pz.ans ? 'ok' : 'no');
          const s = side(pz.L, R), say_ = s === 0 ? '수평이 되었어요!' : s < 0 ? '아직 왼쪽이 내려가요. 다른 자리에 놓아 봐요.' : '오른쪽이 내려가요. 다른 자리에 놓아 봐요.';
          api.speak(say_);
          if (s !== 0) return;
          SFX.ok();
          if (PUZZLES.every(p => T[p.id].includes(p.ans))) return done();
          keys.style.display = 'none';
          const nx = api.add('<button class="srm-go">다음 도전 ▶</button>'); api.reveal(nx);
          nx.onclick = () => { SFX.pop(); const p = document.querySelector('#srm .srm-panel'); p.innerHTML = ''; finder(); };
        }, true);
      };
    });
    api.speak(pz.head.replace(/<[^>]+>/g, ''));
  }

  /* ---------- 개념 그림: 카드 하나 = 한 부분 ---------- */
  const arrowDown = (x, y, t) => `<path d="M${x} ${y}v56" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M${x} ${y}v46" stroke="#ea580c" stroke-width="12" stroke-linecap="round"/><path d="M${x - 18} ${y + 42}h36L${x} ${y + 68}Z" fill="#ea580c" stroke="#fff" stroke-width="4"/>${chip(x, y - 12, t, 28, '#c2410c')}`;
  function conceptArt(i) {
    if (i === 0) return beam({ tilt: 0, label: '받침대 위에서 평평한 수평대' }).replace('</g></svg>', `${chip(400, 100, '평평하면 “수평”', 40)}${chip(400, 222, '받침점', 34, '#0b63c5')}<path d="M400 244v52" stroke="#0b63c5" stroke-width="10" stroke-linecap="round"/><path d="M384 290h32L400 318Z" fill="#0b63c5"/></g></svg>`);
    if (i === 1) return release({ k: 'apple', d: 3 }, { k: 'tanger', d: 3 }, 1, { lab: [[-1, 3, '더 무거워요']], label: '같은 자리에 올린 사과와 귤' });
    if (i === 2) return release({ k: 'same', d: 3 }, { k: 'same', d: 3 }, 1, { lab: [[0, 0, '무게가 같으면 수평']], label: '같은 상자 두 개' });
    return release({ k: 'cube3', d: 1 }, { k: 'cube1', d: 3 }, 1, { lab: [[-1, 2, '무거운 쪽은 가까이'], [1, 2.6, '가벼운 쪽은 멀리']], label: '무거운 블록은 가까이, 가벼운 블록은 멀리 놓아 수평' });
  }
  void arrowDown;

  /* ---------- 오개념·연습 그림 ---------- */
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-300 -130 h600 q30 0 30 30 v180 q0 30 -30 30 h-330 l-60 70 l6 -70 h-216 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="50" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="50" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “<em>큰</em> 것은 언제나 작은 것보다 <em>무거워</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['큰 상자와 작은 상자를 같은 자리에 올렸을 때를 떠올려 봐요.', '그때 어느 상자가 내려갔나요?'], why: '맞아요! 작은 상자가 더 무거울 수도 있어요. <em>크기</em>만 보고는 몰라요. 수평대에 올려 봐야 해요.', art: s => s ? release({ k: 'big', d: 3 }, { k: 'small', d: 3 }, 1) : talk('“큰 것은 언제나', '작은 것보다 무거워.”') },
    { q: '친구가 말해요. “<em>같은 자리</em>에 올렸을 때 <em>올라간</em> 쪽이 더 무거워.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['무거운 것은 막대를 어느 쪽으로 누를까요?', '블록이 많은 쪽은 위로 갔나요, 아래로 갔나요?'], why: '맞아요! 같은 자리라면 <em>내려간</em> 쪽이 더 무거워요.', art: s => s ? release({ k: 'cube3', d: 2 }, { k: 'cube1', d: 2 }, 1) : talk('“올라간 쪽이', '더 무거워.”') },
  ];
  // ①②③ 세 가지 견주는 방법 (세로로 쌓아 크게)
  const inset = (L, R, p, x, y, w, hh, vb) => release(L, R, p, { cls: 'm' }).replace(/<svg class="srm-svg m" viewBox="0 0 800 500"/, `<svg x="${x}" y="${y}" width="${w}" height="${hh}" viewBox="${vb}"`);
  const methods = solved => {
    const lbl = (y, t, on) => `<circle cx="80" cy="${y}" r="34" fill="${on ? '#22c55e' : '#fff'}" stroke="#1d3b57" stroke-width="4"/><text x="80" y="${y + 14}" font-size="42" text-anchor="middle" fill="${on ? '#fff' : '#1d3b57'}">${t}</text>`;
    return svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>
      ${inset({ k: 'apple', d: 4 }, { k: 'pear', d: 1 }, 0, 150, 10, 620, 155, '40 232 720 195')}${inset({ k: 'apple', d: 3 }, { k: 'pear', d: 3 }, 0, 150, 172, 620, 155, '40 232 720 195')}
      <g transform="translate(150 338)"><rect width="620" height="152" rx="16" fill="#fff"/><g transform="translate(150 118)">${apple(0)}</g><g transform="translate(260 118)">${pear(0)}</g><text x="450" y="90" font-size="32" text-anchor="middle" fill="#1d3b57">눈으로 크기 보기</text></g>
      ${lbl(87, '①', false)}${lbl(250, '②', solved)}${lbl(414, '③', false)}`, '① 서로 다른 칸에 올리기 ② 같은 칸에 올리기 ③ 눈으로 보기');
  };
  const two = (p1, p2) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/>${inset(p1[0], p1[1], 1, 40, 10, 720, 235, '40 200 720 235')}<path d="M60 250H740" stroke="#b9d6ec" stroke-width="5" stroke-dasharray="14 12"/>${inset(p2[0], p2[1], 1, 40, 255, 720, 235, '40 200 720 235')}`, '수평대 두 개');
  const Q_PRAC = [
    { q: '사과와 귤을 받침점에서 <em>같은 칸</em>에 올렸더니 이렇게 되었어요. 더 무거운 것은?', opts: ['사과', '귤', '둘이 같아요'], ans: '사과', hints: ['어느 쪽 막대가 아래로 내려갔나요?', '무거운 쪽이 아래로 눌러요.'], why: '맞아요! 같은 칸에서 <em>내려간 쪽</em>인 사과가 더 무거워요.', art: () => release({ k: 'apple', d: 3 }, { k: 'tanger', d: 3 }, 1) },
    { q: '시소에 탄 것처럼 <em>블록 2개는 아빠</em>, <em>블록 1개는 로희</em>라고 해요. 로희 블록은 <em>4칸</em>에 있어요. 수평을 잡으려면 아빠 블록은?', opts: ['받침점에 더 가까이', '로희처럼 4칸에', '받침점에서 더 멀리'], ans: '받침점에 더 가까이', hints: ['블록 도전에서 블록이 많은 쪽은 어디에 놓았나요?', '무거운 것은 가운데 가까이!'], why: '맞아요! 더 무거운 아빠는 <em>받침점 가까이</em>, 가벼운 로희는 멀리 앉으면 수평이 돼요.', art: s => s ? release({ k: 'cube2', d: 2 }, { k: 'cube1', d: 4 }, 1, { lab: [[-1, 2, '아빠', 205], [1, 4, '로희', 255]] }) : beam({ R: { k: 'cube1', d: 4 }, props: true, lab: [[1, 4, '로희', 255]] }) },
    { q: '모두 같은 칸에 올렸어요. <em>가장 무거운</em> 것은?', opts: ['배', '사과', '귤'], ans: '배', hints: ['왼쪽 그림에서 배와 사과 중 무엇이 내려갔나요?', '사과는 귤보다 무겁고, 배는 사과보다 무거워요.'], why: '맞아요! 배 > 사과 > 귤 순서예요. 두 번 견주면 <em>세 개의 순서</em>도 알 수 있어요.', art: () => two([{ k: 'pear', d: 3 }, { k: 'apple', d: 3 }], [{ k: 'apple', d: 3 }, { k: 'tanger', d: 3 }]) },
    { q: '사과와 배 중 어느 것이 더 무거운지 <em>바르게 견주는</em> 방법은?', opts: ['①', '②', '③'], ans: '②', keepOrder: true, cls: 'c3', hints: ['받침점에서의 거리가 같아야 무게만 견줄 수 있어요.', '① 그림은 두 과일이 놓인 칸이 달라요.'], why: '맞아요! <em>같은 칸</em>에 올려야 무게만 견줄 수 있어요. 칸이 다르면 가벼운 것이 내려가기도 해요.', art: methods },
  ];

  /* ---------- 「전에 해 봤지?」 (1층 궁금방의 저울) ---------- */
  function floatDid() { try { const d = JSON.parse(localStorage.getItem('papa-play-float-v1')); return [d.cur].concat(d.done || []).some(r => r && r.bal1); } catch (e) { return false; } }

  /* ---------- 방 정의 ---------- */
  const FIRST = ['무거운 쪽이 늘 내려가요', '무거운 쪽이 늘 올라가요', '놓은 자리에 따라 달라요', '아직 잘 모르겠어요'];
  const PICK = [['L', '왼쪽이 내려가요'], ['E', '수평이에요'], ['R', '오른쪽이 내려가요']];
  const rel = (L, R) => p => release(L, R, p);
  const PRIOR = [
    { k: 'box', btn: '🎁 큰 상자 · 작은 상자', q: '큰 파란 상자(왼쪽)와 작은 빨간 상자(오른쪽)를 <em>3칸</em>에 올렸어요. 받침목을 빼면?', picks: PICK, whys: ['왼쪽 상자가 더 커서', '오른쪽 상자가 더 무거울 것 같아서', '둘 다 상자라서', '그냥 그럴 것 같아서'], go: '✋ 받침목 빼기', ans: ['R'], ms: 2200, play: rel({ k: 'big', d: 3 }, { k: 'small', d: 3 }), result: { name: '큰 상자 · 작은 상자', what: '작은 상자 쪽이 내려갔어요', note: '작은 상자가 더 무거웠어요' } },
    { k: 'same', btn: '🟩 똑같은 상자 두 개', q: '<em>똑같은</em> 상자 두 개를 양쪽 <em>3칸</em>에 올렸어요. 받침목을 빼면?', picks: PICK, whys: ['두 상자가 똑같아서', '왼쪽이 먼저 놓여서', '상자가 초록색이라서', '그냥 그럴 것 같아서'], go: '✋ 받침목 빼기', ans: ['E'], ms: 2200, play: rel({ k: 'same', d: 3 }, { k: 'same', d: 3 }), result: { name: '똑같은 상자', what: '수평이 되었어요', note: '무게도, 자리도 같았어요' } },
  ];
  const FAR = [
    { k: 'far', btn: '🧱 블록 2개 · 블록 1개', q: '모두 똑같은 블록이에요. 왼쪽 <em>1칸</em>에 <em>2개</em>, 오른쪽 <em>3칸</em>에 <em>1개</em>. 받침목을 빼면?', picks: PICK, whys: ['왼쪽에 블록이 더 많아서', '오른쪽 블록이 더 멀리 있어서', '블록이 똑같아서', '그냥 그럴 것 같아서'], go: '✋ 받침목 빼기', ans: ['R'], ms: 2300, play: rel({ k: 'cube2', d: 1 }, { k: 'cube1', d: 3 }), result: { name: '블록 2개(1칸) · 1개(3칸)', what: '블록 1개 쪽이 내려갔어요', note: '더 가벼운 쪽이 내려갔어요!' } },
  ];
  const THUMB = { box: () => release({ k: 'big', d: 3 }, { k: 'small', d: 3 }, 1, { cls: 'thumb' }), same: () => release({ k: 'same', d: 3 }, { k: 'same', d: 3 }, 1, { cls: 'thumb' }), far: () => release({ k: 'cube2', d: 1 }, { k: 'cube1', d: 3 }, 1, { cls: 'thumb' }) };

  window.SROOM.add({
    id: 's3105',
    labStep: 4,
    reviewLabel: '🔍 수평 잡기 다시 해 보기',
    steps: [
      S_.hook({ art: hookArt, text: () => `${S.name}, 큰 상자 ㄱ과 작은 상자 ㄴ이 있어요. <em>어느 것이 더 무거울까요?</em>`, sub: '상자 속은 안 보여요. 크기만 보고 알 수 있을까요? 무게를 <em>견주는 방법</em>을 찾아봐요!' }),
      S_.first({ art: hookArt, q: '긴 막대를 가운데에 받친 <em>수평대</em>(시소)가 있어요. 양쪽에 물건을 올리면 <em>무거운 쪽</em>은 어떻게 될까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>받침점에서 같은 칸</em>에 올려 봐요. 두 가지를 모두 해 봐요.',
        art: () => beam({ props: true }), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { const t = '같은 칸에 올렸더니 무거운 쪽이 내려갔어요. 그럼 “무거운 쪽이 늘 내려간다”고 해도 될까요? 더 해 봐요.'; const w = api.add(`<div class="srm-why">${t}</div>`); api.reveal(w); api.speak(t); done(); },
      }),
      S_.trials({
        key: 'conflict', cols: ' ', head: '그럼 <em>“무거운 쪽이 늘 내려간다”</em>가 맞을까요? 이번엔 놓는 <em>자리</em>가 달라요.',
        art: () => beam({ L: { k: 'cube2', d: 1 }, R: { k: 'cube1', d: 3 }, props: true }), thumb: k => THUMB[k](), cases: FAR, readyLabel: '수평 잡으러 가기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.ask('tq', { q: '<em>“무거운 쪽이 늘 내려간다”</em> 하나만으로 방금 일을 말할 수 있을까요?', opts: ['말할 수 있어요', '말할 수 없어요'], ans: '말할 수 없어요', keepOrder: true, cls: 'c2', hints: ['블록이 더 많은 쪽은 어디였나요? 내려간 쪽은요?', '블록 1개가 받침점에서 더 멀리 있었어요.'], why: '맞아요! 가벼운 쪽도 <em>멀리</em> 놓으면 내려갈 수 있어요. 기울기는 <em>무게</em>와 <em>받침점에서의 거리</em> 둘 다에 달려 있어요.' }, () => {
            if (floatDid()) api.add('<div class="srm-say">🛟 <em>전에 해 봤지?</em> 1층 궁금방에서 통나무와 쇠구슬을 저울에 올렸잖아. 저울의 두 접시도 받침점에서 같은 거리에 있어요!</div>');
            done();
          });
        },
      }),
      finder,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '막대가 어느 쪽으로도 기울지 않고 평평하면 <em>수평</em>이에요. 막대를 받치는 곳이 <em>받침점</em>이에요.',
          '받침점에서 <em>같은 거리</em>에 올리면, <em>내려간 쪽</em>이 더 무거워요. 이렇게 무게를 견줘요.',
          '같은 거리에 올려 <em>수평</em>이 되면, 두 물건의 <em>무게가 같아요</em>.',
          '무게가 다를 때는 <em>무거운 것을 가까이</em>, 가벼운 것을 멀리 놓으면 수평을 잡을 수 있어요.',
          '<em>무게</em>는 지구가 물체를 <em>당기는 힘의 크기</em>예요. 무거운 물체일수록 지구가 더 세게 당겨요.',
        ],
        art: i => conceptArt(i < 4 ? i : 1),
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: hookArt, opts: FIRST, q: '처음의 상자 ㄱ, ㄴ 중 어느 것이 더 무거운지 알려면 <em>어떻게</em> 해야 할까요? 왜 그렇게 해야 하는지 <em>내 말로</em> 설명해 봐요.',
        wonders: ['저울은 어떻게 무게를 수로 알려 줄까?', '긴 막대로 무거운 돌을 들 수도 있을까?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 받침점에서 같은 거리에 올려 무게를 견주는 방법을 알아냈어요!`,
    qNames: { tq: '늘 무거운 쪽이 내려갈까?', find: '수평 잡는 자리', m0: '큰 것은 무겁다?', m1: '올라간 쪽이 무겁다?', p0: '사과와 귤', p1: '아빠와 시소', p2: '가장 무거운 것', p3: '바른 견주기' },
    preds: rec => [['prior', PRIOR], ['conflict', FAR]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })).concat(rec.tr.find ? PUZZLES.filter(p => rec.tr.find[p.id].length).map(p => `수평 도전 ${p.id === 'a' ? '첫째' : '둘째'}: 놓아 본 칸 ${rec.tr.find[p.id].join('→')}칸`) : []),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“아빠랑 시소를 타면 아빠는 어디에 앉아야 할까? 왜?”', '집에서: 30 cm 자 가운데를 지우개에 받치고 동전을 올려 수평 잡기. 칸(눈금)을 세며 해 보기'],
    limits: ['그림의 상자·블록 무게는 정해 놓은 값이에요. 블록은 모두 같은 무게예요.', '실제 수평대는 조금만 달라도 끝까지 기울고, 막대 자체의 무게도 있어요. 그림은 막대가 가운데를 받쳐 스스로 수평인 것으로 그렸어요.', '받침목을 빼면 막대가 움직이는 모습은 보기 좋게 시간을 늘렸어요.'],
  });
  window.SROOM._art3105 = { hookArt, beam, release, conceptArt, methods, two };
})();
