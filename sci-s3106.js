/* =========================================================
   과학 탑 3학년 「저울로 무게 재기」(s3106) · 새 방식 (jaeverse 과학 박재국)
   성취기준 [4과01-03] 저울로 물체의 무게를 재기 (힘과 우리 생활)
   질문(멀리 있는 친구와 견주기) → 처음 생각 → 수평으로 견주기(아는 것)
   → 서로 다른 물건의 개수로는 안 풀림(막히는 장면) → 추(g)로 재기 → 개념 → 오개념 → 연습 4 → 처음/지금 생각
   양팔저울: 두 접시가 받침점에서 같은 거리. 무게가 다르면 무거운 접시가 내려가 받침에 닿을 때까지 기움.
   초등 관례대로 무게를 g·kg 으로 나타냄
   ========================================================= */
(function () {
  'use strict';
  if (!window.SROOM) return;
  const S_ = window.SROOM.steps, api = window.SROOM.api;
  const f1 = n => (Math.round(n * 10) / 10).toString();
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let uid = 0;
  const svg = (body, label, cls = '') => { const id = 'sc' + (++uid); return `<svg class="srm-svg ${cls}" viewBox="0 0 800 500" role="img" aria-label="${label}"><clipPath id="${id}"><rect width="800" height="500" rx="28"/></clipPath><g clip-path="url(#${id})">${body}</g></svg>`; };
  const chip = (x, y, t, fs = 30, col = '#1d3b57') => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${col}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
  const FLOOR = 440;
  const room_ = () => `<rect width="800" height="500" rx="28" fill="#eaf6ff"/><path d="M0 ${FLOOR} H800 V472 Q800 500 772 500 H28 Q0 500 0 472Z" fill="#e9c795"/><path d="M0 ${FLOOR}H800" stroke="#a67c46" stroke-width="5"/><path d="M170 ${FLOOR}v60 M450 ${FLOOR}v60 M690 ${FLOOR}v60" stroke="#c9a46b" stroke-width="3" opacity=".6"/>`;

  /* ---------- 물건 (바닥 가운데가 0,0) ---------- */
  const at = (x, y, body) => `<g transform="translate(${f1(x)} ${f1(y)})">${body}</g>`;
  const apple = () => `<path d="M0 -70 C-16 -82 -50 -74 -50 -40 C-50 -13 -27 2 -14 0 C-7 -1 -3 -5 0 -5 C3 -5 7 -1 14 0 C27 2 50 -13 50 -40 C50 -74 16 -82 0 -70Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/><path d="M0 -70 q0 -13 9 -20" stroke="#713f12" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M7 -82 q18 -13 27 0 q-13 9 -27 0z" fill="#4ade80" stroke="#15803d" stroke-width="3"/><path d="M-34 -52 q5 -13 18 -16" stroke="#fca5a5" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const tanger = () => `<ellipse cx="0" cy="-30" rx="37" ry="30" fill="#fb923c" stroke="#c2410c" stroke-width="4"/><path d="M-4 -59 q11 -9 20 0 q-9 8 -20 0z" fill="#4ade80" stroke="#15803d" stroke-width="3"/><circle cx="-2" cy="-56" r="4" fill="#7c2d12"/><path d="M-24 -41 q4 -11 15 -12" stroke="#fdba74" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#c2410c" opacity=".5"><circle cx="11" cy="-24" r="2"/><circle cx="-9" cy="-15" r="2"/><circle cx="20" cy="-37" r="2"/></g>`;
  const potato = () => `<path d="M-58 -30 C-60 -62 -22 -72 8 -66 C40 -70 66 -52 60 -28 C58 -6 30 2 2 0 C-32 3 -56 -8 -58 -30Z" fill="#d9a866" stroke="#8a5a24" stroke-width="4"/><g fill="#8a5a24" opacity=".55"><ellipse cx="-30" cy="-40" rx="5" ry="3"/><ellipse cx="14" cy="-52" rx="4" ry="3"/><ellipse cx="30" cy="-22" rx="5" ry="3"/><ellipse cx="-12" cy="-16" rx="4" ry="2.5"/></g><path d="M-40 -48 q14 -14 34 -13" stroke="#f0cb93" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const egg = () => `<path d="M0 -76 C24 -76 38 -46 38 -28 C38 -9 22 0 0 0 C-22 0 -38 -9 -38 -28 C-38 -46 -24 -76 0 -76Z" fill="#fdf0da" stroke="#b08a55" stroke-width="4"/><path d="M-22 -38 q3 -20 16 -27" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const stone1 = (x, y) => `<ellipse cx="${x}" cy="${y - 9}" rx="13" ry="9" fill="#374151" stroke="#111827" stroke-width="2.5"/><path d="M${x - 7} ${y - 12} q4 -4 10 -3" stroke="#9ca3af" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const marble1 = (x, y) => `<circle cx="${x}" cy="${y - 15}" r="15" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><path d="M${x - 8} ${y - 12} q10 -14 17 -5 q-7 9 -17 5z" fill="#fde047" opacity=".9"/><circle cx="${x - 6}" cy="${y - 21}" r="4" fill="#fff"/>`;
  const pile = (rows, fn, dx, dy) => rows.map((n, r) => Array.from({ length: n }, (_, i) => fn((i - (n - 1) / 2) * dx, -r * dy)).join('')).join('');
  const stones = n => n === 24 ? pile([7, 6, 5, 4, 2], stone1, 25, 14) : pile([n], stone1, 30, 0);
  const marbles = n => n === 10 ? pile([4, 3, 2, 1], marble1, 31, 26) : pile([n], marble1, 34, 0);
  // 추: 놋쇠 원기둥, 몸통에 무게
  const WT = { 10: [52, 40], 20: [58, 50], 50: [68, 62], 100: [78, 74] };
  const weight = g => { const [w, h] = WT[g]; return `<rect x="-9" y="${-h - 14}" width="18" height="16" rx="6" fill="#f5c451" stroke="#8a6112" stroke-width="3"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="7" fill="#f5c451" stroke="#8a6112" stroke-width="3.5"/><path d="M${-w / 2 + 7} ${-h + 6}v${h - 14}" stroke="#fde9ae" stroke-width="5" stroke-linecap="round"/><text x="2" y="${-h / 2 + 7}" font-size="${g < 100 ? 24 : 26}" text-anchor="middle" fill="#4a3208">${g}g</text>`; };
  const weights = list => { if (!list.length) return ''; const s = list.slice().sort((a, b) => b - a); const total = s.reduce((t, g) => t + WT[g][0] + 5, -5), sc = Math.min(1, 258 / total); let x = -total / 2; return `<g transform="scale(${f1(sc * 100) / 100})">` + s.map(g => { const cx = x + WT[g][0] / 2; x += WT[g][0] + 5; return at(cx, 0, weight(g)); }).join('') + '</g>'; };
  const sum = l => l.reduce((a, b) => a + b, 0);
  // 접시에 올리는 것 → {w: 무게, draw}
  const IT = {
    apple: { w: 120, d: apple }, apple2: { w: 150, d: apple }, tanger: { w: 80, d: tanger }, potato: { w: 160, d: potato }, egg: { w: 60, d: egg },
    st1: { w: 5, d: () => stones(1) }, st3: { w: 15, d: () => stones(3) }, st24: { w: 120, d: () => stones(24) }, mb1: { w: 15, d: () => marbles(1) },
  };
  const item = it => !it ? { w: 0, d: () => '' } : Array.isArray(it) ? { w: sum(it), d: () => weights(it) } : IT[it];

  /* ---------- 양팔저울 ---------- */
  const PX = 400, PY = 108, ARM = 252, DROP = 214, TILT = 12;
  // tilt>0 오른쪽이 내려감
  function scale(o = {}) {
    const { L, R, tilt = 0, props = false, label = '양팔저울', tags = [], cls = '' } = o;
    const rad = tilt * Math.PI / 180;
    const end = s => [PX + s * ARM * Math.cos(rad), PY + s * ARM * Math.sin(rad)];
    const pan = (s, it) => { const [ex, ey] = end(s), y = ey + DROP; return `<path d="M${f1(ex - 122)} ${f1(y)} L${f1(ex)} ${f1(ey)} L${f1(ex + 122)} ${f1(y)}" stroke="#64748b" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M${f1(ex - 132)} ${f1(y)} H${f1(ex + 132)} Q${f1(ex + 108)} ${f1(y + 30)} ${f1(ex)} ${f1(y + 30)} Q${f1(ex - 108)} ${f1(y + 30)} ${f1(ex - 132)} ${f1(y)}Z" fill="#d5dde8" stroke="#475569" stroke-width="4.5" stroke-linejoin="round"/>${at(ex, y + 2, item(it).d())}<circle cx="${f1(ex)}" cy="${f1(ey)}" r="8" fill="#334155"/>`; };
    const blocks = props ? [-1, 1].map(s => `<rect x="${PX + s * ARM - 34}" y="${PY + DROP + 30}" width="68" height="${FLOOR - PY - DROP - 30}" rx="8" fill="#c4ccd8" stroke="#64748b" stroke-width="4"/>`).join('') : '';
    const [lx, ly] = end(-1), [rx, ry] = end(1);
    return svg(`${room_()}
      <path d="M${PX - 74} ${FLOOR} Q${PX - 70} ${FLOOR - 30} ${PX - 30} ${FLOOR - 32} H${PX + 30} Q${PX + 70} ${FLOOR - 30} ${PX + 74} ${FLOOR}Z" fill="#8a96ab" stroke="#475569" stroke-width="5" stroke-linejoin="round"/>
      <rect x="${PX - 11}" y="${PY - 8}" width="22" height="${FLOOR - PY - 22}" rx="8" fill="#9aa5b8" stroke="#475569" stroke-width="4"/>
      ${blocks}
      <path d="M${f1(lx)} ${f1(ly)} L${f1(rx)} ${f1(ry)}" stroke="#8a5525" stroke-width="20" stroke-linecap="round"/><path d="M${f1(lx)} ${f1(ly)} L${f1(rx)} ${f1(ry)}" stroke="#e5b275" stroke-width="12" stroke-linecap="round"/>
      <circle cx="${PX}" cy="${PY}" r="14" fill="#334155"/><circle cx="${PX}" cy="${PY}" r="5" fill="#fff"/>
      ${pan(-1, L)}${pan(1, R)}
      ${tags.map(([s, t, y]) => chip(PX + s * ARM, y || 56, t, 34)).join('')}`, label, cls);
  }
  const side = (L, R) => { const d = item(R).w - item(L).w; return d > 0 ? 1 : d < 0 ? -1 : 0; };
  // p 0→1: 받침을 빼고 기울어짐
  function release(L, R, p, o = {}) {
    const s = side(L, R);
    let k = 0;
    if (p > .15) { const u = clamp((p - .15) / .55); k = u * u; if (p > .7) { const v = clamp((p - .7) / .3); k = 1 - .08 * Math.abs(Math.sin(v * Math.PI * 2)) * (1 - v); } }
    const wob = s === 0 && p > .15 && p < .8 ? Math.sin((p - .15) * 22) * 1.2 * (1 - p) : 0;
    return scale(Object.assign({ L, R, tilt: s * TILT * k + wob, props: p <= .15, label: p <= .15 ? '접시를 받침으로 괸 양팔저울' : s ? (s > 0 ? '오른쪽이 내려간 양팔저울' : '왼쪽이 내려간 양팔저울') : '수평이 된 양팔저울' }, o));
  }
  const word = s => s > 0 ? '오른쪽이 내려갔어요' : s < 0 ? '왼쪽이 내려갔어요' : '수평이 되었어요';

  /* ---------- 질문 그림: 멀리 있는 친구 ---------- */
  const house = (x, t, c) => `${at(x, 118, `<path d="M-46 0 L0 -40 L46 0Z" fill="${c}" stroke="#475569" stroke-width="4" stroke-linejoin="round"/><rect x="-34" y="0" width="68" height="44" rx="4" fill="#fff" stroke="#475569" stroke-width="4"/><rect x="-10" y="14" width="20" height="30" rx="3" fill="#c4935a"/>`)}${chip(x, 204, t, 36)}`;
  const table_ = x => `<rect x="${x - 130}" y="352" width="260" height="20" rx="8" fill="#c4935a" stroke="#8a5525" stroke-width="4"/><path d="M${x - 108} 372v68M${x + 108} 372v68" stroke="#8a5525" stroke-width="14" stroke-linecap="round"/>`;
  const hookArt = (tags) => svg(`${room_()}${house(200, '로희네', '#f87171')}${house(600, '지우네', '#60a5fa')}${table_(200)}${table_(600)}${at(200, 352, `<g transform="scale(1.35)">${apple()}</g>`)}${at(600, 352, `<g transform="scale(1.35)">${apple()}</g>`)}<path d="M400 40V420" stroke="#9cc4e4" stroke-width="6" stroke-dasharray="18 16"/>${at(400, 292, `<rect x="-30" y="-50" width="60" height="96" rx="12" fill="#1d3b57"/><rect x="-22" y="-40" width="44" height="68" rx="5" fill="#bae6fd"/><circle cx="0" cy="37" r="5" fill="#fff"/><path d="M-44 -30q-16 26 0 52M44 -30q16 26 0 52" stroke="#2a8fd8" stroke-width="6" fill="none" stroke-linecap="round"/>`)}${tags ? chip(200, 422, tags[0], 46, '#c2410c') + chip(600, 422, tags[1], 46, '#c2410c') : ''}`, '로희네 사과와 지우네 사과, 그리고 전화기');

  /* ---------- 전자저울 ---------- */
  const berry = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 C-16 -6 -26 -24 -18 -34 C-10 -42 -3 -36 0 -34 C3 -36 10 -42 18 -34 C26 -24 16 -6 0 0Z" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/><path d="M-13 -36 l13 4 l13 -4 l-8 -7 l-5 5 l-5 -5z" fill="#4ade80" stroke="#15803d" stroke-width="2"/><g fill="#fde047"><circle cx="-8" cy="-22" r="1.8"/><circle cx="7" cy="-24" r="1.8"/><circle cx="0" cy="-12" r="1.8"/></g></g>`;
  const bowl = full => `${full ? berry(-54, -46) + berry(-18, -52) + berry(20, -50) + berry(54, -44) + berry(0, -76) + berry(34, -70) + berry(-36, -72) : ''}<path d="M-96 -54 H96 Q88 0 46 0 H-46 Q-88 0 -96 -54Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="4" stroke-linejoin="round"/>`;
  const escale = (x, num, top, sc = 1) => at(x, FLOOR, `<g transform="scale(${sc})"><rect x="-150" y="-92" width="300" height="92" rx="18" fill="#e2e8f0" stroke="#475569" stroke-width="5"/><rect x="-78" y="-72" width="156" height="50" rx="8" fill="#14532d"/><text x="0" y="-35" font-size="38" text-anchor="middle" fill="#bbf7d0">${num}</text><rect x="-124" y="-108" width="248" height="16" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>${at(0, -108, top || '')}</g>`);
  const bowlArt = (num, full, t) => svg(`${room_()}${escale(400, num, bowl(full), 1.25)}${t ? chip(400, 90, t, 38) : ''}`, '전자저울 위의 그릇');

  /* ---------- 추로 재기 ---------- */
  const OBJ = [{ id: 'a', k: 'apple', n: '로희 사과' }, { id: 'b', k: 'apple2', n: '지우 사과' }];
  const G = [10, 20, 50, 100];
  function weigh() {
    const st = api.st, T = st.tr.weigh || (st.tr.weigh = { a: { on: [], tries: [] }, b: { on: [], tries: [] } });
    const found = o => T[o.id].tries.some(t => sum(t) === IT[o.k].w);
    const ob = OBJ.find(o => !found(o)) || OBJ[1];
    const all = OBJ.every(found);
    const cur = () => T[ob.id].on;
    const show = () => api.setArt(scale({ L: ob.k, R: cur(), props: true, label: '접시를 받침으로 괸 양팔저울' }));
    const head = api.add('<div class="srm-say"></div>');
    const keys = api.add('<div class="srm-opts c2"></div>');
    const out = api.add('<div class="srm-stack"></div>');
    const card = (o, list) => { const s = side(o.k, list); return api.el(`<div class="srm-res">${release(o.k, list, 1, { cls: 'thumb' })}<div>${o.n} · 추 ${list.join(' + ')} g: <b>${s === 0 ? '수평!' : s < 0 ? '추가 더 가벼워요' : '추가 더 무거워요'}</b>${s === 0 ? `<small>${o.n} = ${sum(list)} g</small>` : ''}</div></div>`); };
    OBJ.forEach(o => T[o.id].tries.forEach(l => out.appendChild(card(o, l))));
    const done = () => {
      keys.style.display = 'none';
      head.innerHTML = '두 사과의 무게를 <em>g(그램)</em>으로 알아냈어요! 아래 결과를 견주어 봐요.';
      api.ask('gap', { q: '지우 사과는 로희 사과보다 <em>얼마나</em> 더 무거울까요?', opts: ['30 g', '150 g', '알 수 없어요'], ans: '30 g', hints: ['로희 사과는 120 g, 지우 사과는 150 g이에요.', '150에서 120을 빼 봐요.'], why: '맞아요! 150 g − 120 g = <em>30 g</em>. 똑같은 <em>g</em>으로 재면, 멀리 있어도 얼마나 더 무거운지 알 수 있어요.' }, () => api.ready(api.review ? '◀ 하던 곳으로 돌아가기' : undefined));
    };
    if (all) { api.setArt(release(ob.k, T[ob.id].tries[T[ob.id].tries.length - 1], 1)); return done(); }
    let busy = false;
    head.innerHTML = `${ob.n}의 무게를 재요. 추를 올리고 <em>받침을 빼서</em> 수평인지 확인해요.`;
    api.next(null, false);
    G.forEach(g => {
      const b = api.el(`<button class="srm-opt">＋ ${g} g 추</button>`); keys.appendChild(b);
      b.onclick = () => { if (busy) return; if (cur().length >= 5) { toast('추는 5개까지 올려요'); return; } SFX.pop(); cur().push(g); api.keepState(); show(); };
    });
    const clr = api.el('<button class="srm-opt">↺ 추 비우기</button>'); keys.appendChild(clr);
    clr.onclick = () => { if (busy) return; SFX.pop(); T[ob.id].on = []; api.keepState(); show(); };
    const go = api.el('<button class="srm-go">✋ 받침 빼기</button>'); keys.appendChild(go);
    go.onclick = () => {
      if (busy) return;
      if (!cur().length) { toast('먼저 추를 올려 봐요'); return; }
      busy = true; SFX.pop(); const list = cur().slice();
      document.querySelector('#srm .srm-art').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      api.anim(2100, p => api.setArt(release(ob.k, list, p)), () => {
        busy = false; T[ob.id].tries.push(list); api.keepState();
        const c = card(ob, list); out.appendChild(c); api.reveal(c);
        const s = side(ob.k, list);
        api.speak(s === 0 ? `수평! ${ob.n}는 ${sum(list)} 그램이에요.` : s < 0 ? '아직 사과 쪽이 내려가요. 추를 더 올려 봐요.' : '추 쪽이 내려가요. 추를 비우고 다시 올려 봐요.');
        if (s !== 0) return;
        SFX.ok();
        if (OBJ.every(found)) return done();
        keys.style.display = 'none';
        head.innerHTML = `${ob.n}는 <em>${sum(list)} g</em>! 이제 전화로 부탁받은 지우 사과도 재 봐요.`;
        const nx = api.add('<button class="srm-go">지우 사과 재기 ▶</button>'); api.reveal(nx);
        nx.onclick = () => { SFX.pop(); document.querySelector('#srm .srm-panel').innerHTML = ''; weigh(); };
      }, true);
    };
    show();
    api.speak(head.textContent);
  }

  /* ---------- 개념 그림 ---------- */
  function conceptArt(i) {
    if (i === 0) return release('apple', [100, 20], 1, { tags: [[1, '120 g']], label: '사과와 추가 수평인 양팔저울' });
    if (i === 1) return svg(`${room_()}${chip(400, 90, '1 kg = 1000 g', 62, '#0b63c5')}${at(190, FLOOR, `<rect x="-22" y="-214" width="44" height="34" rx="12" fill="#f5c451" stroke="#8a6112" stroke-width="5"/><rect x="-88" y="-186" width="176" height="186" rx="18" fill="#f5c451" stroke="#8a6112" stroke-width="6"/><text x="0" y="-72" font-size="56" text-anchor="middle" fill="#4a3208">1 kg</text>`)}<text x="340" y="370" font-size="72" text-anchor="middle" fill="#1d3b57">=</text>${Array.from({ length: 10 }, (_, k) => at(418 + (k % 5) * 82, FLOOR - Math.floor(k / 5) * 100, weight(100))).join('')}`, '1 kg 추 하나와 100 g 추 열 개');
    if (i === 2) return hookArt(['120 g', '150 g']);
    return svg(`${room_()}<g transform="translate(0 0)">${at(150, FLOOR, `<path d="M0 -190V-20M-100 -190H100" stroke="#8a5525" stroke-width="12" stroke-linecap="round"/><path d="M-134 -100L-100 -190L-66 -100M66 -100L100 -190L134 -100" stroke="#64748b" stroke-width="3" fill="none"/><path d="M-138 -100H-62Q-70 -84 -100 -84Q-130 -84 -138 -100ZM62 -100H138Q130 -84 100 -84Q70 -84 62 -100Z" fill="#d5dde8" stroke="#475569" stroke-width="4"/><path d="M-44 0Q-40 -24 0 -24Q40 -24 44 0Z" fill="#8a96ab" stroke="#475569" stroke-width="4"/>`)}${chip(150, 190, '양팔저울', 34)}${escale(420, '0', '', .72)}${chip(420, 300, '전자저울', 34)}${at(660, FLOOR, `<rect x="-96" y="-44" width="192" height="44" rx="16" fill="#e2e8f0" stroke="#475569" stroke-width="5"/><rect x="-34" y="-36" width="68" height="28" rx="6" fill="#14532d"/><text x="0" y="-15" font-size="24" text-anchor="middle" fill="#bbf7d0">0</text><g fill="#9aa5b8" stroke="#475569" stroke-width="3"><ellipse cx="-62" cy="-22" rx="17" ry="11"/><ellipse cx="62" cy="-22" rx="17" ry="11"/></g>`)}${chip(660, 350, '체중계', 34)}</g>`, '양팔저울, 전자저울, 체중계');
  }

  /* ---------- 오개념·연습 그림 ---------- */
  const talk = (a, b) => svg(`<rect width="800" height="500" rx="28" fill="#eaf6ff"/><g transform="translate(400 230)"><path d="M-340 -130 h680 q30 0 30 30 v180 q0 30 -30 30 h-370 l-60 70 l6 -70 h-256 q-30 0 -30 -30 v-180 q0 -30 30 -30z" fill="#fff" stroke="#2a8fd8" stroke-width="7" stroke-linejoin="round"/><text y="-36" font-size="48" text-anchor="middle" fill="#1d3b57">${a}</text><text y="40" font-size="48" text-anchor="middle" fill="#1d3b57">${b}</text></g>`, '친구의 말풍선');
  const Q_MYTH = [
    { q: '친구가 말해요. “추를 <em>더 많이</em> 올린 쪽이 언제나 더 <em>무거워</em>.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['추마다 쓰여 있는 무게가 달랐어요.', '50 g 1개와 10 g 4개를 떠올려 봐요. 더하면 각각 몇 g일까요?'], why: '맞아요! 추의 <em>개수</em>가 아니라 추에 쓰인 <em>무게를 더해야</em> 해요. 50 g 하나가 10 g 네 개(40 g)보다 무거워요.', art: s => s ? release([50], [10, 10, 10, 10], 1) : talk('“추를 더 많이 올린 쪽이', '언제나 더 무거워.”') },
    { q: '친구가 말해요. “딸기를 <em>그릇째</em> 올렸더니 200 g이야. 그러니까 <em>딸기가 200 g</em>이야.” 맞을까요?', opts: ['⭕ 맞아요', '❌ 아니에요'], ans: '❌ 아니에요', keepOrder: true, cls: 'c2', hints: ['저울은 접시 위에 있는 것을 모두 재요.', '딸기 말고 또 무엇이 올라가 있나요?'], why: '맞아요! 200 g에는 <em>그릇 무게</em>도 들어 있어요. 빈 그릇이 50 g이면 딸기는 150 g이에요. 그래서 빈 그릇을 올리고 <em>0</em>을 맞춘 뒤 재요.', art: s => s ? bowlArt('50 g', false, '빈 그릇만 올리면 50 g') : bowlArt('200 g', true) },
  ];
  const Q_PRAC = [
    { q: '저울이 <em>수평</em>이에요. 감자의 무게는 몇 g일까요?', opts: ['160 g', '100 g', '3 g'], ans: '160 g', hints: ['오른쪽 추에 쓰인 무게를 모두 더해요.', '100 + 50 + 10'], why: '맞아요! 수평이면 양쪽 무게가 같아요. 100 + 50 + 10 = <em>160 g</em>이에요.', art: () => release('potato', [100, 50, 10], 1) },
    { q: '저울이 이렇게 되었어요. 달걀의 무게는?', opts: ['100 g보다 가벼워요', '100 g이에요', '100 g보다 무거워요'], ans: '100 g보다 가벼워요', keepOrder: true, hints: ['어느 접시가 내려갔나요?', '추가 있는 쪽이 내려갔어요. 추가 더 무거워요.'], why: '맞아요! 100 g 추 쪽이 내려갔으니 달걀은 <em>100 g보다 가벼워요</em>.', art: () => release('egg', [100], 1) },
    { q: '빈 그릇을 올리고 저울을 <em>0</em>으로 맞췄어요. 그다음 딸기를 담았더니 이렇게 나왔어요. 딸기는 몇 g일까요?', opts: ['150 g', '200 g', '50 g'], ans: '150 g', hints: ['0으로 맞추면 그릇 무게는 빼고 보여 줘요.', '지금 보이는 수는 무엇의 무게일까요?'], why: '맞아요! 그릇을 올리고 0을 맞췄으니, 보이는 <em>150 g</em>은 딸기만의 무게예요.', art: () => bowlArt('150 g', true) },
    { q: '멀리 사는 할머니께 감자가 <em>얼마나 무거운지</em> 알려 드리려면?', opts: ['“160 g이에요”', '“내 주먹만 해요”', '“바둑돌 32개만큼이에요”'], ans: '“160 g이에요”', hints: ['할머니 댁의 바둑돌은 무게가 다를 수도 있어요.', '누구에게나 똑같은 것은 무엇이었나요?'], why: '맞아요! <em>g</em>은 누가 어디에서 재도 똑같아서, 멀리 있는 사람에게도 정확히 알려 줄 수 있어요.', art: () => svg(`${room_()}${at(400, 330, `<g transform="scale(1.7)">${potato()}</g>`)}${table_(400)}`, '책상 위의 감자') },
  ];

  /* ---------- 방 정의 ---------- */
  const FIRST = ['손에 든 느낌을 말해요', '사과의 크기를 말해요', '무언가로 재서 수로 말해요', '아직 잘 모르겠어요'];
  const PICK = [['L', '왼쪽이 내려가요'], ['E', '수평이에요'], ['R', '오른쪽이 내려가요']];
  const rel = (L, R) => p => release(L, R, p);
  const PRIOR = [
    { k: 'tg', btn: '🍎 사과 · 귤', q: '왼쪽에 <em>로희 사과</em>, 오른쪽에 <em>귤</em>을 올렸어요. 받침을 빼면?', picks: PICK, whys: ['사과가 더 커 보여서', '귤 속에 물이 많아서', '둘 다 과일이라서', '그냥 그럴 것 같아서'], go: '✋ 받침 빼기', ans: ['L'], ms: 2200, play: rel('apple', 'tanger'), result: { name: '사과 · 귤', what: '사과 쪽이 내려갔어요', note: '사과가 귤보다 무거워요' } },
    { k: 'st', btn: '⚫ 사과 · 바둑돌 24개', q: '이번엔 <em>로희 사과</em>와 <em>바둑돌 24개</em>예요. 받침을 빼면?', picks: PICK, whys: ['바둑돌이 아주 많아서', '사과가 바둑돌보다 커서', '무게가 비슷할 것 같아서', '그냥 그럴 것 같아서'], go: '✋ 받침 빼기', ans: ['E'], ms: 2200, play: rel('apple', 'st24'), result: { name: '사과 · 바둑돌 24개', what: '수평이 되었어요', note: '로희 사과는 바둑돌 24개만큼!' } },
  ];
  const FAR = [
    { k: 'one', btn: '🔵 구슬 1개 · 바둑돌 1개', q: '지우 것과 똑같은 <em>구슬 1개</em>를 왼쪽에, <em>바둑돌 1개</em>를 오른쪽에 올렸어요. 받침을 빼면?', picks: PICK, whys: ['구슬이 더 커 보여서', '둘 다 1개라서', '바둑돌이 납작해서', '그냥 그럴 것 같아서'], go: '✋ 받침 빼기', ans: ['L'], ms: 2200, play: rel('mb1', 'st1'), result: { name: '구슬 1개 · 바둑돌 1개', what: '구슬 쪽이 내려갔어요', note: '1개끼리도 무게가 달라요!' } },
    { k: 'three', btn: '🔵 구슬 1개 · 바둑돌 3개', q: '왼쪽에 <em>구슬 1개</em>, 오른쪽에 <em>바둑돌 3개</em>. 받침을 빼면?', picks: PICK, whys: ['바둑돌이 3개라 더 많아서', '구슬 1개가 꽤 무거워서', '1개와 3개라서', '그냥 그럴 것 같아서'], go: '✋ 받침 빼기', ans: ['E'], ms: 2200, play: rel('mb1', 'st3'), result: { name: '구슬 1개 · 바둑돌 3개', what: '수평이 되었어요', note: '구슬 1개 = 바둑돌 3개' } },
  ];
  const THUMB = { tg: () => release('apple', 'tanger', 1, { cls: 'thumb' }), st: () => release('apple', 'st24', 1, { cls: 'thumb' }), one: () => release('mb1', 'st1', 1, { cls: 'thumb' }), three: () => release('mb1', 'st3', 1, { cls: 'thumb' }) };
  // 지우가 전화로 알려 준 것: 지우 사과와 구슬 10개가 수평
  IT.mb10 = { w: 150, d: () => marbles(10) };
  const phoneArt = () => release('apple2', 'mb10', 1, { tags: [[-1, '지우 사과'], [1, '구슬 10개']], label: '지우 사과와 구슬 10개가 수평' });
  const did3105 = () => { try { return S.best.s3105 > 0; } catch (e) { return false; } };

  window.SROOM.add({
    id: 's3106',
    labStep: 4,
    reviewLabel: '🔍 추로 다시 재 보기',
    steps: [
      S_.hook({ art: () => hookArt(), text: () => `${S.name}, 친구 지우가 전화했어요. “우리 사과 엄청 무거워!” <em>로희 사과와 누가 더 무거울까요?</em>`, sub: '지우네 사과는 멀리 있어요. 같은 저울에 함께 올릴 수 없어요. 어떻게 견줄까요?' }),
      S_.first({ art: () => hookArt(), q: '<em>멀리 있는</em> 친구와 사과 무게를 견주려면 어떻게 말해야 할까요?', opts: FIRST }),
      S_.trials({
        key: 'prior', head: '먼저 <em>내 앞에 있는 것</em>끼리 견줘 봐요. 양팔저울의 두 접시는 받침점에서 <em>같은 거리</em>에 있어요.',
        art: () => scale({ props: true }), thumb: k => THUMB[k](), cases: PRIOR,
        after: done => { if (did3105()) { const t = '전에 해 봤지? 받침점에서 같은 거리에 올리면 내려간 쪽이 더 무겁고, 수평이면 무게가 같았어요.'; api.reveal(api.add(`<div class="srm-why">🛟 ${t}</div>`)); api.speak(t); } done(); },
      }),
      S_.trials({
        key: 'conflict', cols: 'c2', head: '지우가 말해요. “우리 사과는 <em>구슬 10개</em>랑 수평이야!” 로희 사과는 <em>바둑돌 24개</em>. 24가 10보다 크니까 로희 사과가 더 무거울까요? 구슬과 바둑돌부터 견줘 봐요.',
        art: () => phoneArt(), thumb: k => THUMB[k](), cases: FAR, readyLabel: '똑같은 것으로 재러 가기 ▶',
        after: (done, head, keys) => {
          keys.style.display = 'none';
          api.setArt(phoneArt());
          api.ask('tq', { q: '로희 사과는 <em>바둑돌 24개</em>, 지우 사과는 <em>구슬 10개</em>. 더 무거운 사과는?', opts: ['로희 사과', '지우 사과', '둘이 같아요'], ans: '지우 사과', keepOrder: true, hints: ['구슬 1개는 바둑돌 몇 개와 수평이었나요?', '구슬 10개는 바둑돌 3개씩 10묶음, 곧 30개와 같아요. 24개와 견줘 봐요.'], why: '맞아요! 구슬 10개는 바둑돌 30개만큼이라 <em>지우 사과</em>가 더 무거워요. 서로 <em>다른 것</em>으로 재면 개수만 듣고는 헷갈려요. 모두가 <em>똑같은 것</em>으로 재면 어떨까요?' }, done);
        },
      }),
      weigh,
      S_.concept({
        head: '정리해 볼까요? 카드를 하나씩 눌러요.',
        cards: [
          '저울로 재면 무게를 <em>수</em>로 정확하게 알 수 있어요. 손에 든 느낌은 사람마다 달라요.',
          '무게는 <em>g(그램)</em>이나 <em>kg(킬로그램)</em>으로 나타내요. 1 kg은 1000 g이에요.',
          '누구나 <em>같은 단위</em>를 쓰니까, 멀리 있는 친구와도 무게를 견줄 수 있어요.',
          '저울에는 <em>양팔저울, 전자저울, 체중계</em> 같은 것이 있어요. 재기 전에 <em>0</em>(또는 수평)을 확인해요.',
        ],
        art: conceptArt,
      }),
      S_.quiz({ key: 'm', items: Q_MYTH, title: '🤔 친구 말 따져 보기' }),
      S_.quiz({ key: 'p', items: Q_PRAC, title: '✏️ 연습' }),
      S_.explain({
        art: () => hookArt(), opts: FIRST, q: '처음에 지우처럼 <em>멀리 있는 친구</em>와 무게를 견주려면 어떻게 해야 할까요? 바둑돌이나 구슬 <em>개수</em>로는 왜 헷갈렸는지도 <em>내 말로</em> 설명해 봐요.',
        wonders: ['저울 없이도 무게를 알 수 있을까?', '체중계 속에는 무엇이 들어 있을까?', '긴 막대로 무거운 돌을 들 수도 있을까?', '지금은 다 알 것 같아'],
      }),
    ],
    doneMsg: () => `${S.name}, 멀리 있는 친구와도 무게를 견줄 수 있게 되었어요!`,
    qNames: { tq: '개수로 견주기', gap: '몇 g 더 무거울까', m0: '추 개수가 무게다?', m1: '그릇째 재기', p0: '감자 무게', p1: '기운 저울', p2: '0 맞추기', p3: '멀리 알려 주기' },
    preds: rec => [['prior', PRIOR], ['conflict', FAR]].flatMap(([k, cases]) => (rec.tr[k + '_o'] || []).map(c => { const d = cases.find(x => x.k === c), t = rec.tr[k][c]; return `${d.result.name}: 예상 「${d.picks.find(x => x[0] === t.p)[1]}」(${t.why}) → 결과 「${d.result.what}」`; })).concat(rec.tr.weigh ? OBJ.filter(o => rec.tr.weigh[o.id].tries.length).map(o => `${o.n} 재기: ${rec.tr.weigh[o.id].tries.map(l => sum(l) + ' g').join(' → ')}`) : []),
    talk: ['처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”', '“바둑돌 개수랑 구슬 개수로는 왜 헷갈렸을까?”', '집에서: 주방저울에 그릇을 올려 0을 맞춘 뒤 과일 재기. 먼저 어림해 말하고 잰 값과 견주기'],
    limits: ['그림의 사과·바둑돌·구슬 무게는 정해 놓은 값이에요. 실제 바둑돌과 구슬은 무게가 조금씩 달라요.', '양팔저울이 기우는 정도는 무게 차이를 나타내지 않아요. 무거운 쪽이 내려가는 것만 보여 줘요.', '초등에서는 무게를 g·kg으로 나타내요. 중학교에서 무게(N)와 질량(g·kg)을 나누어 배워요.'],
  }, { live: false });
  window.SROOM._art3106 = { hookArt, scale, release, conceptArt, bowlArt, phoneArt, Q_PRAC };
})();
