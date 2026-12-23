/* =========================================================
   수학 탐구 수업 · 길이 재기: 왜 자가 필요할까? (샘플 차시, jaeverse)
   흐름: 질문(멀리 사는 생쥐에게 길이 알리기) → 처음 생각(녹음) → 아는 것(끝 맞추기)
        → 곰 손·생쥐 손으로 재기(예상·이유) → 부딪힘(깔개가 모자람) → 방법 네 가지 해 보기
        → 클립 크기가 다르면? → 개념(카드 하나 = 그림 한 부분) → 연습 4 → 처음/지금 생각
   AI 없음. 별·코인은 finishGame 을 그대로 씀. 기록은 papa-play-length-v1 (녹음은 IndexedDB papa-play-length)
   기존 수학 탑 방(1학년 비교하기, 2학년 길이 재기)은 바꾸지 않음
   ========================================================= */
(function () {
  'use strict';
  const KEY = 'papa-play-length-v1', GID = 'lenlab';

  /* ---------- 저장 ---------- */
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d === 'object') return Object.assign({ cur: null, done: [] }, d); } catch (e) { } return { cur: null, done: [] }; };
  let D = load();
  const save_ = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const today_ = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const fresh = () => ({ id: 'l' + Date.now(), date: today_(), step: 0, first: {}, rib: {}, bear: false, pred: {}, why1: false, got: false, why2: false, plans: [], why3: false, friends: [], why4: false, concept: 0, q: 0, qdone: false, now: {}, wonder: '', wrong: {}, review: 0 });

  /* ---------- 녹음 ---------- */
  function recDB() { return new Promise((res, rej) => { try { const r = indexedDB.open('papa-play-length', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }); }
  const recPut = (id, blob) => recDB().then(db => new Promise(res => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(blob, id); tx.oncomplete = () => res(true); tx.onerror = () => res(false); })).catch(() => false);
  const recGet = id => recDB().then(db => new Promise(res => { const q = db.transaction('rec').objectStore('rec').get(id); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); })).catch(() => null);
  function playRec(id) { recGet(id).then(b => { if (!b) return toast('녹음 파일이 없어요'); const a = new Audio(URL.createObjectURL(b)); a.play().catch(() => toast('소리를 재생하지 못했어요')); }); }

  /* =========================================================
     그림 (모두 SVG 벡터)
     ========================================================= */
  let uid = 0;
  const svgWrap = (inner, label, vb = '0 0 800 500', cls = '') => `<svg class="ll-svg ${cls}" viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;
  const tx = (x, y, s, size = 30, fill = '#1d3b57', anchor = 'middle', halo = true) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${halo ? ' stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round"' : ''}>${s}</text>`;

  /* ----- 손: 위에서 내려다본 '뼘'. 엄지 끝이 x=0, 새끼손가락 끝이 x=100 (재는 선은 y=0) ----- */
  const HAND = 'M34 38 C32 30 27 22 18 15 C12 11 6 8 2.6 5 C-0.8 2.8 -0.8 -2.2 2.6 -4.2 C6 -6 11 -4 16 -2 C21 -0.5 25 -4 28 -9 C28.5 -17 25.5 -27 24.5 -34 C24 -39 27 -42.5 30.5 -42 C34.5 -41.5 35.5 -37 36 -32 C37 -25 38.5 -19 40.5 -15 C42 -18 42 -28 42.5 -38 C42.8 -45 45 -49 49 -49 C53 -49 55 -45 55 -39 C54.8 -30 53.5 -23 54.5 -15 C56.5 -18 58 -26 61.5 -35 C63.5 -40 66.5 -42.5 70 -41 C73.5 -39.5 73.5 -35 71.5 -30 C69 -23 65.5 -17 65.5 -10 C70 -12 78 -10 87 -7 C91 -6 96 -5.5 98.2 -3.4 C100.6 -1 100.4 3 97 4.4 C92 5.8 83 4 76 6 C71 8 69.5 14 68 21 C66.5 28 64 33 63.5 39 Z';
  const SKIN = {
    bear: { a: '#c48a55', b: '#8f5c33', line: '#5a371c', nail: '#f3dfc2', fold: '#6d4424', cuff: '#7a4b27', cuffLine: '#4f2f17' },
    mouse: { a: '#fbd5d3', b: '#e9a6aa', line: '#a35862', nail: '#fff4f4', fold: '#c4787f', cuff: '#a9b2bf', cuffLine: '#6d7786' },
  };
  function handG(kind, x0, x1, y, o = 1) {
    const c = SKIN[kind], id = 'h' + (++uid), k = (x1 - x0) / 100, v = 'vector-effect="non-scaling-stroke"';
    const nail = (x, y_, a, rx = 2.6, ry = 3.8) => `<path d="M${x - rx} ${y_} C${x - rx} ${y_ - ry * 1.35} ${x + rx} ${y_ - ry * 1.35} ${x + rx} ${y_} C${x + rx} ${y_ + ry} ${x - rx} ${y_ + ry} ${x - rx} ${y_}Z" transform="rotate(${a} ${x} ${y_})" fill="${c.nail}" stroke="${c.line}" stroke-width="1.2" ${v}/>`;
    return `<g transform="translate(${x0} ${y}) scale(${k})" opacity="${o}">
      <defs><linearGradient id="${id}" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient></defs>
      <path d="${HAND}" fill="url(#${id})" stroke="${c.line}" stroke-width="2.6" stroke-linejoin="round" ${v}/>
      <g fill="none" stroke="${c.fold}" stroke-width="1.6" stroke-linecap="round" opacity=".75">
        <path d="M27.5 -27 q3.4 1.8 6.6 -.6 M45.5 -31.5 q3.6 2 7 0 M60.5 -23.5 q3 2.4 6.6 1.4 M80 -5.6 q2 3 .6 7 M12 1.6 q-1.6 3.4 .4 6.6" ${v}/>
        <path d="M33 -8 C36 2 39 10 43 18 M48.5 -8 C49 2 49.5 10 50 18 M60 -7 C58 2 57 10 56 18" opacity=".55" ${v}/>
      </g>
      ${nail(4.2, .2, -100, 2.4, 3.4)}${nail(30.4, -37.2, -6)}${nail(49, -44, 0)}${nail(68.4, -36.6, 24)}${nail(95.8, -.4, 94, 2.4, 3.4)}
      <path d="M32.5 34 C42 31 56 31 65 35 L66.5 47 C55 44 42 44 31 47 Z" fill="${c.cuff}" stroke="${c.cuffLine}" stroke-width="2.4" stroke-linejoin="round" ${v}/>
    </g>`;
  }

  /* ----- 곰·생쥐 얼굴 (가운데 0,0) ----- */
  const bearFace = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-46-34 C-70-40-70-74-46-74 C-32-74-24-66-22-56 C-10-61 10-61 22-56 C24-66 32-74 46-74 C70-74 70-40 46-34 C58-20 62 0 54 20 C44 46 22 56 0 56 C-22 56-44 46-54 20 C-62 0-58-20-46-34Z" fill="#a8703f" stroke="#5a371c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52-44 C-60-52-56-66-44-64 C-37-63-33-58-33-54 C-41-52-47-49-52-44Z M52-44 C60-52 56-66 44-64 C37-63 33-58 33-54 C41-52 47-49 52-44Z" fill="#e6b98c"/>
    <path d="M0 2 C20 2 32 14 30 27 C28 42 14 47 0 47 C-14 47-28 42-30 27 C-32 14-20 2 0 2Z" fill="#f0d2ac"/>
    <path d="M-10 13 C-6 8 6 8 10 13 C9 19 3 23 0 23 C-3 23-9 19-10 13Z" fill="#3a2414"/>
    <path d="M0 23 C0 30-5 34-12 32 M0 23 C0 30 5 34 12 32" fill="none" stroke="#3a2414" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-27-12 C-27-20-17-20-17-12 C-17-4-27-4-27-12Z M17-12 C17-20 27-20 27-12 C27-4 17-4 17-12Z" fill="#2b1a0e"/><path d="M-25-15 h.1 M19-15 h.1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  </g>`;
  const mouseFace = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22-28 C-30-66-76-70-72-34 C-70-14-48-6-36-8 M22-28 C30-66 76-70 72-34 C70-14 48-6 36-8" fill="#b9c1cd" stroke="#6d7786" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-30-30 C-36-52-62-54-62-34 C-61-22-48-18-40-20 M30-30 C36-52 62-54 62-34 C61-22 48-18 40-20" fill="#f6c3cb"/>
    <path d="M0-38 C28-38 46-18 42 4 C38 24 16 44 0 54 C-16 44-38 24-42 4 C-46-18-28-38 0-38Z" fill="#cbd2dc" stroke="#6d7786" stroke-width="4" stroke-linejoin="round"/>
    <path d="M0 18 C14 18 24 24 22 30 C16 40 8 48 0 54 C-8 48-16 40-22 30 C-24 24-14 18 0 18Z" fill="#eef1f5"/>
    <path d="M-7 44 C-4 40 4 40 7 44 C6 50 3 53 0 54 C-3 53-6 50-7 44Z" fill="#e3737f"/>
    <path d="M-22-6 C-22-15-12-15-12-6 C-12 3-22 3-22-6Z M12-6 C12-15 22-15 22-6 C22 3 12 3 12-6Z" fill="#1f2937"/><path d="M-20-9 h.1 M14-9 h.1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M-16 34 C-34 28-50 28-64 32 M-16 40 C-32 40-46 46-58 52 M16 34 C34 28 50 28 64 32 M16 40 C32 40 46 46 58 52" fill="none" stroke="#6d7786" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;

  /* ----- 벽, 선반, 깔개 ----- */
  const X0 = 58, U = 38, LEN = 18, X = v => X0 + v * U; // 선반 길이 = 18칸 (그림 속 18 cm)
  const wall = (vb = [0, 0, 800, 500]) => { const id = 'w' + (++uid); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf3df"/><stop offset="1" stop-color="#f8e5c4"/></linearGradient></defs><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" rx="24" fill="url(#${id})"/>`; };
  // 선반 윗면(top~top+hh)과 앞 모서리
  function shelf(top, hh = 120, brackets = false) {
    const x0 = X(0), x1 = X(LEN), y = top + hh;
    const br = x => `<path d="M${x - 9} ${y + 20} L${x + 9} ${y + 20} L${x + 9} ${y + 80} C${x + 7} ${y + 56} ${x + 1} ${y + 40} ${x - 9} ${y + 30} Z" fill="#8a5a2b" stroke="#5c3a18" stroke-width="3" stroke-linejoin="round"/>`;
    return `${brackets ? br(X(2.5)) + br(X(15.5)) : ''}
      <rect x="${x0}" y="${top}" width="${x1 - x0}" height="${hh}" rx="4" fill="#e3b778" stroke="#8a5a2b" stroke-width="3"/>
      <g fill="none" stroke="#c79455" stroke-width="3" stroke-linecap="round" opacity=".75"><path d="M${x0 + 20} ${top + hh * .24} C${x0 + 190} ${top + hh * .14} ${x0 + 300} ${top + hh * .34} ${x0 + 470} ${top + hh * .22}"/><path d="M${x0 + 240} ${top + hh * .74} C${x0 + 390} ${top + hh * .66} ${x0 + 520} ${top + hh * .86} ${x1 - 20} ${top + hh * .72}"/><path d="M${x0 + 30} ${top + hh * .6} C${x0 + 90} ${top + hh * .52} ${x0 + 150} ${top + hh * .66} ${x0 + 200} ${top + hh * .58}"/></g>
      <rect x="${x0}" y="${y}" width="${x1 - x0}" height="22" rx="4" fill="#b98446" stroke="#8a5a2b" stroke-width="3"/>`;
  }
  const ends = (y0, y1) => `<path d="M${X(0)} ${y0} V${y1} M${X(LEN)} ${y0} V${y1}" stroke="#e5484d" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>`;
  // 깔개: 왼쪽 끝을 선반 끝에 맞춰 len 칸만큼
  function cloth(len, top, hh = 120, anim = false) {
    const x0 = X(0), w = len * U, y = top + 12, ch = hh - 12 + 22, id = 'cl' + (++uid);
    let fr = ''; for (let x = 8; x < w; x += 17) fr += `M${x0 + x} ${y + ch + 20} v13`;
    const body = `M${x0} ${y} H${x0 + w} V${y + ch + 20} H${x0} Z`;
    return `<g>${anim ? `<animateTransform attributeName="transform" type="translate" values="0 -46;0 6;0 0" dur=".7s" fill="freeze"/><animate attributeName="opacity" values="0;1" dur=".25s" fill="freeze"/>` : ''}
      <clipPath id="${id}"><path d="${body}"/></clipPath>
      <path d="${fr}" stroke="#2f7d6d" stroke-width="5" stroke-linecap="round"/>
      <path d="${body}" fill="#7fd0bd" stroke="#2f7d6d" stroke-width="4" stroke-linejoin="round"/>
      <g clip-path="url(#${id})" fill="none"><path d="M${x0} ${y + 24} H${x0 + w} M${x0} ${y + ch - 10} H${x0 + w}" stroke="#fff" stroke-width="12"/><path d="M${x0} ${y + 46} H${x0 + w} M${x0} ${y + ch - 32} H${x0 + w}" stroke="#ffd166" stroke-width="7"/></g>
      <path d="M${x0 + 3} ${top + hh + 2} H${x0 + w - 3}" stroke="#4ba996" stroke-width="3"/></g>`;
  }

  /* ----- 클립 · 크레파스 · 자 ----- */
  function clip(x, y, w, col = '#2f7fe0') {
    const a = x + 3, b = x + w - 3, r = Math.max(5, Math.min(12, w * .14));
    return `<path d="M${a + r * 1.6} ${y + r * .5} H${b - r * 1.4} a${r * .55} ${r * .55} 0 0 0 0 ${-r * 1.1} H${a + r * 1.1} a${r} ${r} 0 0 0 0 ${r * 2} H${b - r * 1.2} a${r * 1.45} ${r * 1.45} 0 0 0 0 ${-r * 2.9} H${a + r * 1.8}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const clipRow = (x, y, n, w, col, gap = 0, zig = 0) => Array.from({ length: n }, (_, i) => clip(x + i * (w + gap), y + (i % 2 ? zig : -zig), w, col)).join('');
  function crayon(x0, x1, y, h_ = 40, body = '#34b27b', band = '#1f7a52') {
    const w = x1 - x0, tip = Math.min(34, w * .2);
    return `<path d="M${x0} ${y + 6} q0 -6 6 -6 H${x1 - tip} V${y + h_} H${x0 + 6} q-6 0 -6 -6 Z" fill="${body}" stroke="${band}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x1 - tip} ${y + 4} L${x1 - 4} ${y + h_ / 2 - 5} Q${x1} ${y + h_ / 2} ${x1 - 4} ${y + h_ / 2 + 5} L${x1 - tip} ${y + h_ - 4} Z" fill="${body}" stroke="${band}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x0 + 14} ${y + 2} v${h_ - 4} M${x1 - tip - 14} ${y + 2} v${h_ - 4}" stroke="${band}" stroke-width="6"/><path d="M${x0 + 24} ${y + 10} H${x1 - tip - 24}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>`;
  }
  // 자: x(v) 위치에 0..hi 눈금. 숫자 글자 크기는 size
  function ruler(x, y, unit, hi, { size = 34, h_ = 96, lo = 0, every = 1 } = {}) {
    const X_ = v => x + (v - lo) * unit;
    let t = '';
    for (let v = lo; v <= hi; v++) t += `<line x1="${X_(v)}" y1="${y}" x2="${X_(v)}" y2="${y + (v % every ? 18 : 28)}" stroke="#4a3a10" stroke-width="3"/>` + (v % every ? '' : `<text x="${X_(v)}" y="${y + 28 + size + 2}" font-size="${size}" text-anchor="middle" fill="#4a3a10">${v}</text>`);
    return `<rect x="${x - 24}" y="${y}" width="${(hi - lo) * unit + 48}" height="${h_}" rx="9" fill="#ffefa8" stroke="#c49a12" stroke-width="3.5"/>${t}`;
  }

  /* ----- 장면 ----- */
  // 1. 곰네 선반과 멀리 사는 생쥐
  function homeArt() {
    const house = `<path d="M560 210 L676 118 L792 210 Z" fill="#e2735c" stroke="#8c3b2c" stroke-width="5" stroke-linejoin="round"/><path d="M578 208 H774 V430 H578 Z" fill="#fff8ea" stroke="#b9925a" stroke-width="4" stroke-linejoin="round"/>`;
    return svgWrap(`<rect width="800" height="500" rx="24" fill="#dff2ff"/>
      <path d="M0 436 C140 414 260 452 420 434 S680 418 800 440 V476 Q800 500 776 500 H24 Q0 500 0 476 Z" fill="#b9e19a"/>
      <path d="M18 92 H372 V440 H18 Z" fill="#fdf0d8" stroke="#b9925a" stroke-width="4"/><path d="M6 96 L195 24 L384 96 Z" fill="#c98a4b" stroke="#7a4b27" stroke-width="5" stroke-linejoin="round"/>
      <rect x="60" y="178" width="270" height="22" rx="5" fill="#c8924f" stroke="#7a4b27" stroke-width="3"/>
      <path d="M92 200 h16 v44 c-2-20-7-30-16-38Z M282 200 h16 v6 c-9 8-14 18-16 38Z" fill="#8a5a2b" stroke="#5c3a18" stroke-width="2.5" stroke-linejoin="round"/>
      ${tx(195, 154, '곰네 선반', 34)}
      ${bearFace(108, 356, 1.05)}
      ${house}${mouseFace(676, 330, .92)}${tx(676, 468, '생쥐네 집', 34)}
      <path d="M180 366 C300 300 330 470 450 420 S540 330 616 352" fill="none" stroke="#56636f" stroke-width="5" stroke-dasharray="2 13" stroke-linecap="round"/>
      <g transform="translate(470 268)"><path d="M-58-18 C-62-48 62-48 58-18 C56-6 36-8 34-20 C30-30-30-30-34-20 C-36-8-56-6-58-18Z" fill="#e5484d" stroke="#94222a" stroke-width="4" stroke-linejoin="round"/></g>
      ${tx(470, 320, '전화', 30)}`, '곰네 벽에 붙은 선반과 멀리 떨어진 생쥐네 집');
  }
  // 2. 한 뼘이 무엇인지
  function spanArt() {
    return svgWrap(`${wall()}
      <rect x="90" y="250" width="620" height="150" rx="8" fill="#e3b778" stroke="#8a5a2b" stroke-width="4"/><rect x="90" y="400" width="620" height="26" rx="5" fill="#b98446" stroke="#8a5a2b" stroke-width="4"/>
      ${handG('bear', 240, 560, 270)}
      <path d="M240 270 V44 M560 270 V44" stroke="#e5484d" stroke-width="4" stroke-dasharray="9 7"/>
      <path d="M244 56 H556 M262 44 L244 56 L262 68 M538 44 L556 56 L538 68" fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      ${tx(400, 38, '1뼘', 40, '#c22a30')}
      ${tx(400, 470, '손가락을 쫙 벌린 길이', 34)}`, '곰이 손가락을 쫙 벌려 만든 한 뼘');
  }
  // 3. 끈 두 개
  function ribbonArt(aligned) {
    const band = (y, col, dk, label, x0, len) => `<g class="ll-rib" style="transform:translateX(${aligned ? 120 - x0 : 0}px)"><path d="M${x0} ${y} q22-9 44 0 H${x0 + len - 14} q18 0 14 18 q4 18-14 18 H${x0 + 44} q-22 9-44 0 q9-18 0-36Z" fill="${col}" stroke="${dk}" stroke-width="4" stroke-linejoin="round"/><path d="M${x0 + 30} ${y + 18} H${x0 + len - 30}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>${tx(x0 + len / 2, y - 22, label, 32)}</g>`;
    return svgWrap(`${wall()}${aligned ? '<path d="M120 90 V420" stroke="#1d3b57" stroke-width="5" stroke-dasharray="10 8"/>' : ''}
      ${band(160, '#f0625d', '#a82a2a', '빨간 끈', 230, 470)}${band(320, '#4a9ef0', '#1c5da8', '파란 끈', 70, 540)}`, '빨간 끈과 파란 끈');
  }
  // 4. 같은 선반을 곰 손, 생쥐 손으로
  const BEAR_N = 3, MOUSE_N = 9;
  function measureArt(bearShown, mouseShown) {
    const row = (kind, n, shown, y, label) => {
      const s = LEN / n; let o = shelf(y - 62, 104);
      o += ends(y - 80, y + 64);
      for (let i = 0; i < shown; i++) {
        const a = X(i * s), b = X((i + 1) * s), cx = a + (b - a) * .5, r = kind === 'bear' ? 26 : 18, cy = kind === 'bear' ? y + (b - a) * .1 : y - 56;
        o += handG(kind, a, b, y) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#1d3b57" stroke-width="3"/><text x="${cx}" y="${cy + r * .42}" font-size="${r * 1.25}" text-anchor="middle" fill="#1d3b57">${i + 1}</text>`;
      }
      return o + tx(400, y - 123, label, 30);
    };
    return svgWrap(`${wall([0, -30, 800, 510])}${row('bear', BEAR_N, bearShown, 126, '곰이 재는 선반')}${row('mouse', MOUSE_N, mouseShown, 392, '똑같은 선반')}`, '같은 길이의 선반 두 그림', '0 -30 800 510');
  }
  // 5·6. 선반과 깔개
  function clothArt(o = {}) {
    const top = 190, hh = 120;
    let s = wall() + shelf(top, hh, true);
    if (o.len != null) s += cloth(o.len, top, hh, o.anim);
    s += ends(150, 394);
    if (o.bubble) s += `<path d="M262 40 H552 q22 0 22 22 v34 q0 22-22 22 H330 l-44 30 10-30 h-34 q-22 0-22-22 V62 q0-22 22-22Z" fill="#fff" stroke="#1d3b57" stroke-width="4" stroke-linejoin="round"/>${tx(408, 92, o.bubble, 36, '#1d3b57', 'middle', false)}${bearFace(132, 92, .8)}`;
    if (o.helper === 'trace') s += `<g transform="translate(316 8)"><rect width="168" height="108" rx="8" fill="#fff" stroke="#8a97a8" stroke-width="4"/><g transform="translate(31 66) scale(1.06)"><path d="${HAND}" fill="#fbe9d3" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="7 5" vector-effect="non-scaling-stroke"/></g></g>` + tx(400, 144, '곰 손 본', 28);
    if (o.helper === 'clip') s += clipRow(400 - 60, 84, 1, 120, '#2f7fe0') + tx(400, 140, '곰이 보낸 클립', 28);
    if (o.marks === 'trace') for (let i = 0; i < 3; i++) s += `<g transform="translate(${X(i * 6)} 262) scale(2.28)"><path d="${HAND}" fill="#fbe9d3" fill-opacity=".5" stroke="#8a5a2b" stroke-width="3" stroke-dasharray="7 5" vector-effect="non-scaling-stroke"/></g>`;
    if (o.marks === 'clip') s += `<rect x="${X(0)}" y="236" width="${LEN * U}" height="34" fill="#fff" opacity=".85"/>` + clipRow(X(0), 253, 6, 3 * U, '#2f7fe0');
    if (o.result) s += tx(400, 458, o.result === 'ok' ? '딱 맞아요!' : '모자라요!', 46, o.result === 'ok' ? '#15803d' : '#c22a30');
    return svgWrap(s, '벽 선반에 깔개를 놓은 모습');
  }
  // 7. 친구 셋의 클립 6개
  const FRIENDS = { rabbit: { n: '토끼', e: '🐰', w: 2, col: '#e0659a' }, penguin: { n: '펭귄', e: '🐧', w: 4, col: '#7c5cd6' }, mouse: { n: '생쥐', e: '🐭', w: 3, col: '#2f7fe0' } };
  function friendsArt(shown) {
    const u = 27, x = 92, bar = (y, len, fill, line) => `<rect x="${x}" y="${y}" width="${len * u}" height="30" rx="5" fill="${fill}" stroke="${line}" stroke-width="3.5"/>`;
    let s = wall() + bar(58, LEN, '#e3b778', '#8a5a2b') + tx(x + LEN * u / 2, 44, '곰네 선반', 30);
    ['rabbit', 'penguin', 'mouse'].forEach((k, i) => {
      const f = FRIENDS[k], y = 166 + i * 112, on = shown.includes(k);
      s += `<text x="44" y="${y + 24}" font-size="48" text-anchor="middle">${f.e}</text>`;
      s += on ? clipRow(x, y - 16, 6, f.w * u, f.col) + bar(y + 10, f.w * 6, '#7fd0bd', '#2f7d6d') : `<path d="M${x} ${y + 12} H${x + LEN * u}" stroke="#c9b58e" stroke-width="4" stroke-dasharray="6 12" stroke-linecap="round"/>`;
    });
    s += `<path d="M${x} 42 V440 M${x + LEN * u} 42 V440" stroke="#e5484d" stroke-width="3" stroke-dasharray="9 8"/>`;
    return svgWrap(s, '선반 길이와 친구들이 만든 깔개를 왼쪽 끝을 맞춰 견주기');
  }
  // 8. 개념 카드 그림
  function conceptArt(n) {
    let s = wall();
    if (n === 0) {
      const u = 190;
      s += ruler(210, 250, u, 2, { size: 56, h_: 130 }) + `<rect x="210" y="250" width="${u}" height="34" fill="#ff8a3d" opacity=".65"/><path d="M210 214 H${210 + u} M210 194 V236 M${210 + u} 194 V236" stroke="#c2410c" stroke-width="8" stroke-linecap="round"/>` + tx(210 + u / 2, 170, '1 cm', 60, '#c2410c') + tx(400, 450, '자를 크게 키운 그림', 30);
    } else {
      s += shelf(96, 104, false);
      if (n === 3) s += cloth(LEN, 96, 104);
      s += ruler(X(0), 286, U, LEN, { size: 27, h_: 76 });
      if (n === 1) for (let i = 0; i < LEN; i++) s += `<rect x="${X(i)}" y="286" width="${U}" height="28" fill="${i % 2 ? '#ffb45c' : '#ff8a3d'}" opacity="0"><animate attributeName="opacity" from="0" to=".75" begin="${(i * .12).toFixed(2)}s" dur=".2s" fill="freeze"/></rect>`;
      if (n === 1) s += tx(400, 430, '1 cm가 빈틈없이 이어져요', 36, '#c2410c');
      if (n === 2) s += `<path d="M${X(0)} 96 V286 M${X(LEN)} 96 V286" stroke="#e5484d" stroke-width="5" stroke-dasharray="9 7"/><circle cx="${X(0)}" cy="333" r="22" fill="none" stroke="#e5484d" stroke-width="6"/><circle cx="${X(LEN)}" cy="333" r="24" fill="none" stroke="#e5484d" stroke-width="6"/>` + tx(X(0) + 52, 430, '여기서 시작', 32, '#c22a30') + tx(X(LEN) - 72, 430, '여기를 읽어요', 32, '#c22a30');
      if (n === 3) s += tx(400, 64, '“선반은 18 cm야!”', 38) + tx(400, 440, '딱 맞아요!', 46, '#15803d');
    }
    return svgWrap(s, '1 센티미터와 자');
  }
  // 9-1. 바르게 잰 것 찾기
  function threeArt() {
    const x = 120, w = 110;
    const rows = [['가', clipRow(x, 0, 5, w, '#2f7fe0', 27.5)], ['나', clipRow(x, 0, 6, w, '#2f7fe0')], ['다', clipRow(x, 0, 9, w, '#2f7fe0', -41.25, 9)]];
    return svgWrap(`<rect width="800" height="500" rx="24" fill="#f4f9ff"/>` + rows.map(([n, c], i) => {
      const y = 46 + i * 156;
      return `${tx(58, y + 62, n, 52)}${crayon(x, x + 660, y, 44)}<g transform="translate(0 ${y + 88})">${c}</g>`;
    }).join(''), '같은 크레파스를 클립으로 잰 세 가지 방법', '0 0 800 500');
  }
  // 9-2, 9-3. 자 문제
  function rulerArt(from, to, { lines = false, cells = [] } = {}) {
    const u = 70, x = 50, P = v => x + v * u, col = from ? '#f2a93b' : '#34b27b', dk = from ? '#a86b0a' : '#1f7a52';
    let s = `<rect width="800" height="420" rx="24" fill="#f4f9ff"/>${ruler(x, 210, u, 10, { size: 44, h_: 108 })}${crayon(P(from), P(to), 142, 66, col, dk)}`;
    cells.forEach((c, i) => { s += `<rect x="${P(c)}" y="210" width="${u}" height="28" fill="#ff8a3d" opacity=".75"/>` + tx(P(c) + u / 2, 376, i + 1, 40, '#c2410c'); });
    if (lines) s += `<path d="M${P(from)} 96 V238 M${P(to)} 96 V238" stroke="#e5484d" stroke-width="5" stroke-dasharray="9 7"/>`;
    return svgWrap(s, '자 위에 놓인 크레파스', '0 0 800 420', 'll-ruler');
  }
  // 9-4. 둥근 컵
  function cupArt(solved) {
    let s = `<rect width="800" height="500" rx="24" fill="#f4f9ff"/>
      <ellipse cx="400" cy="292" rx="130" ry="14" fill="#0a3d62" opacity=".1"/>
      <path d="M490 110 C570 100 578 210 488 220" fill="none" stroke="#3b9fd8" stroke-width="24" stroke-linecap="round"/>
      <path d="M298 62 L502 62 L486 262 C482 298 318 298 314 262 Z" fill="#6cc3ee" stroke="#2476a8" stroke-width="5" stroke-linejoin="round"/>
      <path d="M298 62 C298 34 502 34 502 62 C502 90 298 90 298 62Z" fill="#cdeeff" stroke="#2476a8" stroke-width="5"/>
      <path d="M330 100 L338 248" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".6"/>`;
    if (!solved) s += tx(400, 366, '컵 둘레 = 컵을 한 바퀴 도는 길이', 34) + `<path d="M308 166 C320 208 480 208 492 166" fill="none" stroke="#e5484d" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>`;
    else {
      s += `<path d="M308 166 C320 208 480 208 492 166" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/>` + ruler(58, 384, 22.8, 30, { size: 30, h_: 70, every: 5 });
      s += `<path fill="none" stroke="#e5484d" stroke-width="9" stroke-linecap="round" d="M58 372 C200 372 500 372 696 372"><animate attributeName="d" dur="1.6s" fill="freeze" values="M308 166 C320 208 480 208 492 166;M160 330 C300 392 500 300 600 360;M58 372 C200 372 500 372 696 372"/></path>` + tx(400, 344, '펴서 자에 대요', 34, '#c22a30');
    }
    return svgWrap(s, '둥근 컵과 끈');
  }

  /* =========================================================
     화면
     ========================================================= */
  const css = `
  #llab{background:linear-gradient(180deg,#fff0d6 0%,#fffaf0 45%,#eef9ff 100%);color:#1d3b57;word-break:keep-all}
  #llab button{font-family:inherit;cursor:pointer}
  #llab em{font-style:normal;color:#0b63c5}
  .ll-top{display:flex;align-items:center;gap:10px;padding:8px 14px;flex:none}
  .ll-top b{font-weight:normal;font-size:clamp(20px,2.8vmin,28px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
  .ll-top .iconbtn{flex:none}
  .ll-count{font-size:clamp(17px,2.2vmin,22px);background:#fff;border-radius:99px;padding:4px 14px;white-space:nowrap;box-shadow:0 3px 0 rgba(22,70,122,.12)}
  .ll-prog{height:10px;background:rgba(22,70,122,.1);border-radius:99px;margin:0 16px;overflow:hidden;flex:none}
  .ll-prog i{display:block;height:100%;background:linear-gradient(90deg,#ffb45c,#ff7a3d);border-radius:99px;transition:width .3s}
  .ll-main{flex:1;min-height:0;display:flex;gap:14px;padding:10px 14px}
  .ll-art{flex:1.2;min-width:0;min-height:0;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:26px;box-shadow:0 5px 0 rgba(22,70,122,.09);padding:8px;overflow:hidden}
  .ll-svg{width:100%;height:100%;display:block;font-family:'Jua',sans-serif}
  .ll-panel{flex:1;min-width:0;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding:2px 2px 16px}
  .ll-panel>*{flex:none}
  .ll-say{background:#fff;border-radius:22px;padding:14px 18px;font-size:clamp(22px,3.3vmin,34px);line-height:1.45;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .ll-say small{display:block;font-size:.72em;color:#51708f;margin-top:6px}
  .ll-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px}
  .ll-opts.ll-c1{grid-template-columns:1fr}
  .ll-opts.ll-c2{grid-template-columns:1fr 1fr}
  .ll-opts.ll-c3{grid-template-columns:repeat(3,1fr)}
  .ll-opt{background:#fff;border:3px solid #f2ddb8;border-radius:20px;padding:12px;font-size:clamp(20px,3vmin,30px);color:#1d3b57;line-height:1.3;min-height:60px;display:flex;align-items:center;justify-content:center;gap:10px;text-align:center;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .ll-opt.sel{border-color:#2a8fd8;background:#e3f3ff}
  .ll-opt.ok{border-color:#22c55e;background:#e7fbee}
  .ll-opt.no{border-color:#f59e0b;background:#fff6e2}
  .ll-opt:disabled{opacity:.55;cursor:default}
  .ll-opt.ok:disabled,.ll-opt.sel:disabled{opacity:1}
  .ll-go{border:0;border-radius:22px;padding:14px;font-size:clamp(22px,3.3vmin,32px);color:#fff;background:linear-gradient(#ffa94d,#f76b15);box-shadow:0 5px 0 #b34a08}
  .ll-go.sub{background:#fff;color:#1d5b8f;box-shadow:0 4px 0 rgba(22,70,122,.18);border:3px solid #9cc8ea;font-size:clamp(19px,2.8vmin,27px)}
  .ll-go.rec{background:linear-gradient(#ff7a8a,#e5383b);box-shadow:0 5px 0 #a4161a}
  .ll-go:disabled{opacity:.45}
  .ll-hint{background:#fff6e2;border:3px solid #f7c66a;border-radius:20px;padding:10px 14px;font-size:clamp(19px,2.8vmin,27px);line-height:1.4}
  .ll-why{background:#e7fbee;border:3px solid #7fd8a8;border-radius:20px;padding:10px 14px;font-size:clamp(20px,3vmin,30px);line-height:1.45}
  .ll-stack{display:grid;gap:8px}
  .ll-res{background:#fff;border-radius:18px;padding:9px 14px;font-size:clamp(19px,2.8vmin,27px);line-height:1.35;box-shadow:0 3px 0 rgba(22,70,122,.08)}
  .ll-res b{font-weight:normal;color:#15803d}
  .ll-res b.x{color:#c22a30}
  .ll-res small{display:block;font-size:.8em;color:#6b7f95}
  .ll-res svg{display:block;width:100%;height:30px;margin-top:5px}
  .ll-bottom{display:flex;gap:10px;padding:8px 14px 12px;flex:none}
  .ll-bottom button{border:0;border-radius:20px;padding:12px;font-size:clamp(21px,3vmin,30px)}
  .ll-prev{flex:none;min-width:120px;background:#fff;color:#1d5b8f;box-shadow:0 5px 0 rgba(22,70,122,.18)}
  .ll-next{flex:1;background:linear-gradient(#4ade80,#22c55e);color:#fff;box-shadow:0 5px 0 #15803d}
  .ll-next:disabled{background:#d5dee8;color:#7d8fa3;box-shadow:0 5px 0 #b7c4d2;cursor:default}
  .ll-cards{display:grid;gap:10px}
  .ll-card{background:#fff;border-radius:22px;border:4px solid transparent;padding:12px 16px;font-size:clamp(21px,3.1vmin,31px);line-height:1.45;opacity:.55;box-shadow:0 4px 0 rgba(22,70,122,.08);text-align:left;color:#1d3b57}
  .ll-card.on{opacity:1;border-color:#f76b15}
  .ll-card i{font-style:normal;display:inline-grid;place-items:center;width:1.4em;height:1.4em;border-radius:50%;background:#f76b15;color:#fff;margin-right:8px;font-size:.85em}
  .ll-mind{background:#fff;border-radius:22px;padding:12px 16px;font-size:clamp(20px,2.9vmin,29px);line-height:1.4;box-shadow:0 4px 0 rgba(22,70,122,.09)}
  .ll-mind b{font-weight:normal;display:block;color:#51708f;font-size:.85em;margin-bottom:4px}
  .ll-mind .ll-go{margin-top:8px;width:100%}
  .ll-tag{display:inline-block;background:#7c5cd6;color:#fff;border-radius:99px;padding:1px 12px;font-size:.75em;margin-right:8px;vertical-align:middle}
  .ll-rib{transition:transform .9s ease}
  .ll-cells rect{cursor:pointer}
  #llab.ll-port .ll-main{flex-direction:column;gap:8px;padding:8px 10px}
  #llab.ll-port .ll-art{flex:none;height:38%;padding:4px}
  #llab.ll-port .ll-panel{flex:1}
  #llab.ll-port .ll-bottom{padding:6px 10px 10px}
  #llab.ll-port .ll-prev{min-width:92px}
  #llab.ll-port .ll-say,#llab.ll-port .ll-why{font-size:20px;padding:10px 14px}
  #llab.ll-port .ll-opt,#llab.ll-port .ll-card,#llab.ll-port .ll-go,#llab.ll-port .ll-mind{font-size:19px}
  #llab.ll-port .ll-hint,#llab.ll-port .ll-res{font-size:18px}
  #llab.ll-port .ll-opt{padding:8px;min-height:50px}
  #llab.ll-low .ll-top{padding:5px 12px}
  #llab.ll-low .ll-top .iconbtn{width:40px;height:40px;font-size:20px}
  #llab.ll-low .ll-main{padding:7px 12px;gap:12px}
  #llab.ll-low .ll-bottom{padding:5px 12px 8px}
  #llab.ll-low .ll-bottom button{padding:8px;font-size:21px}
  #llab.ll-low .ll-panel{gap:8px}
  #llab.ll-low .ll-say{font-size:20px;line-height:1.4;padding:10px 14px;border-radius:18px}
  #llab.ll-low .ll-opt,#llab.ll-low .ll-go,#llab.ll-low .ll-mind{font-size:19px}
  #llab.ll-low .ll-opt{min-height:48px;padding:7px 8px;border-radius:16px}
  #llab.ll-low .ll-go{padding:10px;border-radius:18px}
  #llab.ll-low .ll-card{font-size:19px;padding:8px 12px;line-height:1.4}
  #llab.ll-low .ll-why{font-size:19px;line-height:1.4;padding:8px 12px}
  #llab.ll-low .ll-hint,#llab.ll-low .ll-res{font-size:17px;padding:7px 12px}
  #llab.ll-tiny .ll-say,#llab.ll-tiny .ll-why{font-size:17px;padding:7px 10px}
  #llab.ll-tiny .ll-opt,#llab.ll-tiny .ll-go,#llab.ll-tiny .ll-card,#llab.ll-tiny .ll-mind{font-size:16px;min-height:40px;padding:6px}
  #llab.ll-tiny .ll-top .iconbtn{width:36px;height:36px;font-size:18px}
  #llab.ll-tiny .ll-bottom button{padding:6px;font-size:18px}
  .ll-pd .ll-pd-row{margin:10px 0;line-height:1.55;font-size:17px}
  .ll-pd audio{width:100%;max-width:360px;display:block;margin-top:6px}
  .ll-pd ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6}
  .ll-pd summary{font-size:18px;margin-top:8px}`;
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: css }));

  const scr = document.createElement('section');
  scr.className = 'screen'; scr.id = 'llab';
  $('#app').appendChild(scr);
  scr.innerHTML = `<div class="ll-top"><button class="iconbtn" data-x aria-label="나가기">✕</button><b>📏 왜 자가 필요할까?</b><button class="iconbtn" data-reset aria-label="처음부터 다시">↺</button><button class="iconbtn" data-say aria-label="다시 듣기">🔊</button><span class="ll-count"></span></div>
    <div class="ll-prog"><i></i></div><div class="ll-main"><div class="ll-art"></div><div class="ll-panel"></div></div>
    <div class="ll-bottom"><button class="ll-prev">◀ 이전</button><button class="ll-next">다음 ▶</button></div>`;
  const art = $('.ll-art', scr), panel = $('.ll-panel', scr), btnNext = $('.ll-next', scr), btnPrev = $('.ll-prev', scr);

  function fitScr() {
    const w = scr.clientWidth, h_ = scr.clientHeight; if (!w || !h_) return;
    const port = w < h_ || w < 640;
    scr.classList.toggle('ll-port', port);
    scr.classList.toggle('ll-low', !port && h_ < 700);
    scr.classList.toggle('ll-tiny', !port && h_ < 440);
  }
  addEventListener('resize', () => setTimeout(fitScr, 100));
  let st = null, my = null, back = 'today', spoken = '', review = null, mr = null, stream = null, recTimer = null;
  const alive = () => my && my.alive && G === my && scr.classList.contains('on');
  const keep = () => { D.cur = st; save_(); };
  // 같은 화면에 머물러 있을 때만 실행
  const later = (fn, ms) => { const tok = panel.dataset.tok; setTimeout(() => { if (alive() && panel.dataset.tok === tok) fn(); }, ms); };
  function speak(t) { spoken = String(t).replace(/<[^>]+>/g, ' '); say(spoken); }
  function stopRec(discard) {
    try { if (mr && mr.state === 'recording') { if (discard) mr.onstop = null; mr.stop(); } } catch (e) { }
    if (discard) { clearTimeout(recTimer); try { stream && stream.getTracks().forEach(x => x.stop()); } catch (e) { } mr = null; }
  }
  const add = html => { const n = h(html); panel.appendChild(n); return n; };
  const reveal = n => setTimeout(() => { try { n.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { } }, 60);
  function next(label, on) { btnNext.textContent = label || '다음 ▶'; btnNext.disabled = !on; }
  const ready = label => next(label, true);
  const setArt = html => { art.innerHTML = html; };

  // 고르는 문제: 맞히기 전에는 다음으로 못 감. hints 는 틀릴 때마다 한 단계씩
  function ask(key, q, opts, answer, hints, why, done, o = {}) {
    const q_ = add(`<div class="ll-say">${q}</div>`);
    const box = add(`<div class="ll-opts ${o.cls || 'll-c1'}"></div>`);
    let tries = 0;
    const finish = btn => {
      $$('.ll-opt', box).forEach(x => { x.disabled = true; x.classList.remove('no'); });
      btn.classList.add('ok'); $$('.ll-hint,[data-help]', panel).forEach(x => x.remove());
      reveal(add(`<div class="ll-why">${why}</div>`));
    };
    (o.order ? opts : shuffle(opts)).forEach(t => {
      const b = h(`<button class="ll-opt">${t}</button>`); box.appendChild(b);
      b.onclick = () => {
        if (b.disabled) return;
        if (t !== answer) {
          $$('.ll-opt', box).forEach(x => x.classList.remove('no'));
          st.wrong[key] = (st.wrong[key] || 0) + 1; keep();
          bad(b, { silent: true, msg: '다시 생각해 봐요' });
          const n = Math.min(tries++, hints.length - 1), hint = hints[n];
          let hb = $('.ll-hint', panel); if (!hb) hb = add('<div class="ll-hint"></div>');
          hb.innerHTML = `💡 ${hint}`; speak(hint);
          if (o.help) o.help(n);
          reveal(hb);
          return;
        }
        good(null, { silent: true }); finish(b); speak(why); done(true);
      };
      if (o.solved && t === answer) finish(b);
    });
    if (o.solved) done(false); else { if (!o.quiet) speak(q); reveal(box); }
    return { q: q_, box };
  }

  /* ---------- 녹음 칸 ---------- */
  function recBox(slot, onReady) {
    const rec = st[slot];
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const box = h(`<div class="ll-opts ll-c1">${can ? `<button class="ll-go" data-r>🎙️ ${rec.rec ? '다시 녹음' : '눌러서 말하기'}</button><button class="ll-go sub" data-p ${rec.rec ? '' : 'disabled'}>▶ 내 목소리 듣기</button>` : ''}<button class="ll-go sub" data-s>🗣️ 아빠한테 말로 할게요</button></div>`);
    if (can) {
      const rb = $('[data-r]', box), pb = $('[data-p]', box);
      rb.onclick = async () => {
        if (mr && mr.state === 'recording') { stopRec(); return; }
        try { speechSynthesis.cancel(); } catch (e) { }
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { toast('🎙️ 마이크를 허용해 주세요'); return; }
        if (!box.isConnected) { stream.getTracks().forEach(x => x.stop()); return; }
        const chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        const mine = st, id = st.id + '-' + slot;
        mr.onstop = () => {
          clearTimeout(recTimer); stream.getTracks().forEach(x => x.stop());
          const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
          recPut(id, blob).then(okk => {
            if (!okk) return toast('녹음을 저장하지 못했어요');
            mine[slot].rec = id; if (st === mine) keep();
            if (!box.isConnected) return;
            rb.textContent = '🎙️ 다시 녹음'; rb.classList.remove('rec'); pb.disabled = false; SFX.ok(); onReady();
          });
        };
        mr.start(); rb.textContent = '⏹ 다 말했어요'; rb.classList.add('rec');
        recTimer = setTimeout(() => stopRec(), 40000);
      };
      pb.onclick = () => st[slot].rec && playRec(st[slot].rec);
    }
    $('[data-s]', box).onclick = () => { SFX.pop(); st[slot].said = true; keep(); $('[data-s]', box).classList.add('sel'); onReady(); };
    return box;
  }
  const spoke = m => !!(m.rec || m.said);

  /* ---------- 길이 견주는 작은 막대 (왼쪽 끝을 맞춤) ---------- */
  const bars = len => `<svg viewBox="0 0 364 30" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="1" width="360" height="11" rx="3" fill="#e3b778"/><rect x="2" y="17" width="${len * 20}" height="11" rx="3" fill="#4cbda5"/></svg>`;

  /* =========================================================
     단계
     ========================================================= */
  const FIRST = ['“아주 길어!” 하고 말해요', '“내 손으로 몇 뼘” 하고 말해요', '두 팔을 벌려 보여 줘요', '자로 재서 말해요', '잘 모르겠어요'];
  const NOW = ['“아주 길어!” 하고 말해요', '“내 손으로 3뼘” 하고 말해요', '“18 cm” 하고 말해요', '아직 잘 모르겠어요'];
  const WHY = ['생쥐 손은 작아서', '선반은 똑같아서', '생쥐는 빨라서', '그냥 그럴 것 같아서'];
  const PRED = ['곰보다 여러 번', '똑같이 3번', '곰보다 적게'];
  const PLANS = {
    shout: { btn: '📣 더 크게 “3뼘!”', len: 6, note: '생쥐는 생쥐 손으로 3뼘을 쟀어요', bubble: '3뼘!!' },
    five: { btn: '✋ “5뼘이야!” 말하기', len: 10, note: '생쥐는 생쥐 손으로 5뼘을 쟀어요', bubble: '5뼘!' },
    trace: { btn: '✏️ 곰 손을 본떠 보내기', len: 18, note: '생쥐가 곰 손 본으로 3뼘을 쟀어요', helper: 'trace', marks: 'trace' },
    clip: { btn: '🖇️ 똑같은 클립 보내기', len: 18, note: '곰도 생쥐도 같은 클립으로 6개', helper: 'clip', marks: 'clip' },
  };
  const planName = k => PLANS[k].btn.replace(/^\S+ /, '');
  const CARDS = [
    { t: '사람들이 <em>똑같이 쓰기로 약속한 길이</em>가 있어요. 이만큼이 <em>1 cm</em>예요.', say: '사람들이 똑같이 쓰기로 약속한 길이가 있어요. 이만큼이 일 센티미터예요.' },
    { t: '1 cm를 <em>빈틈없이</em> 이어 놓고 수를 쓰면 <em>자</em>가 돼요.', say: '일 센티미터를 빈틈없이 이어 놓고 수를 쓰면 자가 돼요.' },
    { t: '한쪽 끝을 <em>0</em>에 맞추고, 다른 쪽 끝의 수를 읽어요.', say: '한쪽 끝을 영에 맞추고, 다른 쪽 끝의 수를 읽어요.' },
    { t: '“<em>18 cm</em>야!” 하면 멀리 있는 친구도 <em>똑같은 길이</em>를 알아요.', say: '십팔 센티미터야! 하면 멀리 있는 친구도 똑같은 길이를 알아요.' },
  ];
  const CONCEPT_STEP = 7;

  const STEPS = [
    /* 1. 질문 */
    function hook() {
      setArt(homeArt());
      const t = `${S.name}, 곰네 벽에 <em>작은 선반</em>이 있어요. 멀리 사는 생쥐가 선반에 딱 맞는 <em>깔개</em>를 만들어 준대요!`;
      add(`<div class="ll-say">${t}<small>선반은 벽에 붙어 있어서 보낼 수 없어요.<br>전화로 길이를 어떻게 알려 줄까요?</small></div>`);
      speak(t + ' 선반은 벽에 붙어 있어서 보낼 수 없어요. 전화로 길이를 어떻게 알려 줄까요?');
      ready('궁금해! 시작하기 ▶');
    },
    /* 2. 처음 생각 */
    function first() {
      setArt(spanArt());
      const t = '내가 곰이라면, 선반 길이를 생쥐에게 <em>어떻게</em> 말할까?';
      add(`<div class="ll-say">${t}<small>맞고 틀린 것은 없어요.</small></div>`); speak(t);
      const box = add('<div class="ll-opts ll-c1"></div>');
      let rb = null;
      const after = () => { if (spoke(st.first)) ready(); };
      const showRec = () => {
        if (rb) return;
        add('<div class="ll-say">왜 그렇게 생각해요? <em>“왜냐하면…”</em> 하고 말해 봐요.</div>');
        rb = recBox('first', after); panel.appendChild(rb); reveal(rb);
      };
      FIRST.forEach(o => {
        const b = h(`<button class="ll-opt ${st.first.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { $$('.ll-opt', box).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); SFX.pop(); st.first.pick = o; keep(); showRec(); speak('왜 그렇게 생각해요?'); after(); };
      });
      next(null, false);
      if (st.first.pick) { showRec(); after(); }
    },
    /* 3. 아는 것: 끝을 맞춰 나란히 */
    function ribbon() {
      const r = st.rib;
      setArt(ribbonArt(r.aligned));
      const t = '전에 배운 것부터! <em>빨간 끈</em>과 <em>파란 끈</em> 중에 어느 것이 더 길까?';
      next(null, false);
      const far = () => ask('far', '그런데 생쥐는 <em>멀리</em> 있고, 선반은 <em>벽에 붙어</em> 있어요. 선반과 깔개를 <em>나란히</em> 놓아 볼 수 있을까?',
        ['놓아 볼 수 있어요', '놓아 볼 수 없어요'], '놓아 볼 수 없어요',
        ['선반은 벽에서 떨어지지 않고, 깔개는 아직 생쥐네 집에서 만들어야 해요.'],
        '맞아요. 나란히 놓을 수 없으니 <em>다른 방법</em>이 필요해요!',
        () => { r.far = true; keep(); ready(); }, { solved: r.far, cls: 'll-c2', order: true });
      const pickLong = () => ask('rib', '어느 끈이 더 길까?', ['빨간 끈', '파란 끈', '똑같아요'], '파란 끈',
        ['왼쪽 끝이 나란해요. 오른쪽으로 더 나간 끈을 봐요.'],
        '맞아요! <em>한쪽 끝을 맞춰 나란히</em> 놓으면 알 수 있어요.',
        fresh_ => { r.ok = true; keep(); if (fresh_) later(far, 700); else far(); }, { solved: r.ok, cls: 'll-c3', order: true, quiet: true });
      if (r.aligned) { if (!r.ok) add(`<div class="ll-say">끝을 맞췄어요.</div>`); pickLong(); return; }
      add(`<div class="ll-say">${t}<small>먼저 어떻게 하면 잘 알 수 있을까요?</small></div>`); speak(t);
      const g = add('<button class="ll-go">✋ 한쪽 끝 맞추기</button>');
      g.onclick = () => {
        g.disabled = true; SFX.pop(); r.aligned = true; keep();
        $$('.ll-rib', art).forEach((n, i) => { n.style.transform = `translateX(${120 - [230, 70][i]}px)`; });
        later(() => { setArt(ribbonArt(true)); g.remove(); pickLong(); speak('어느 끈이 더 길까?'); reveal(panel.lastElementChild); }, 1000);
      };
    },
    /* 4. 곰 손, 생쥐 손 */
    function measure() {
      const p = st.pred;
      setArt(measureArt(st.bear ? BEAR_N : 0, p.done ? MOUSE_N : 0));
      const stack = add('<div class="ll-stack"></div>');
      const bearCard = () => stack.appendChild(h(`<div class="ll-res">🐻 곰 손으로 <b>${BEAR_N}뼘</b></div>`));
      const mouseCard = () => stack.appendChild(h(`<div class="ll-res">🐭 생쥐 손으로 <b>${MOUSE_N}뼘</b><small>내 예상: ${PRED[p.p]} (${p.why}) · ${p.p === 0 ? '🎯 예상대로!' : '😮 예상과 달라요!'}</small></div>`));
      // 손을 하나씩 놓기
      const count = (kind, n, then) => {
        let i = 0;
        const step = () => {
          i++; setArt(measureArt(kind === 'bear' ? i : BEAR_N, kind === 'mouse' ? i : 0)); SFX.tap(); say(String(i));
          if (i < n) later(step, kind === 'bear' ? 800 : 520); else later(then, 700);
        };
        step();
      };
      const why1 = () => ask('why1', '<em>같은 선반</em>인데 왜 수가 다를까?', ['손 길이가 서로 달라서', '선반이 늘어나서', '생쥐가 더 빨리 재서'], '손 길이가 서로 달라서',
        ['두 선반의 길이를 견주어 봐요. 선반은 달라졌나요?', '그림에서 손 하나의 길이를 견주어 봐요.'],
        '맞아요! 선반은 그대로예요. 손이 <em>작으면 여러 번</em>, <em>크면 적게</em> 놓아요.',
        () => { st.why1 = true; keep(); ready(); }, { solved: st.why1 });
      const guess = () => {
        const work = add('<div class="ll-opts ll-c1"></div>');
        work.innerHTML = '<div class="ll-say">똑같은 선반을 <em>생쥐 손</em>으로 재면 몇 번일까?</div><div class="ll-opts ll-c1" data-p></div>';
        speak('똑같은 선반을 생쥐 손으로 재면 몇 번일까?'); reveal(work);
        let pick_ = null, why = null;
        PRED.forEach((o, i) => {
          const b = h(`<button class="ll-opt">${o}</button>`); $('[data-p]', work).appendChild(b);
          b.onclick = () => {
            pick_ = i; SFX.pop(); $$('[data-p] .ll-opt', work).forEach(x => x.classList.toggle('sel', x === b));
            if ($('[data-why]', work)) return;
            work.appendChild(h('<div class="ll-say">왜 그렇게 생각해요?</div>'));
            const wb = h('<div class="ll-opts ll-c2" data-why></div>'); work.appendChild(wb);
            WHY.forEach(w => {
              const c = h(`<button class="ll-opt">${w}</button>`); wb.appendChild(c);
              c.onclick = () => {
                why = w; SFX.pop(); $$('.ll-opt', wb).forEach(x => x.classList.toggle('sel', x === c));
                if ($('[data-go]', work)) return;
                const g = h('<button class="ll-go" data-go>🐭 생쥐 손으로 재기</button>'); work.appendChild(g); reveal(g);
                g.onclick = () => {
                  const mine = { p: pick_, why };
                  work.remove();
                  count('mouse', MOUSE_N, () => { Object.assign(p, mine, { done: true }); keep(); mouseCard(); why1(); reveal(panel.lastElementChild); });
                };
              };
            });
            reveal(wb);
          };
        });
      };
      next(null, false);
      if (st.bear) {
        bearCard();
        if (p.done) { mouseCard(); why1(); } else guess();
        return;
      }
      const t = '곰이 먼저 <em>뼘</em>으로 선반을 재 볼 거예요.';
      const s = add(`<div class="ll-say">${t}</div>`); speak(t);
      const g = add('<button class="ll-go">🐻 곰 손으로 재기</button>');
      g.onclick = () => { g.disabled = true; count('bear', BEAR_N, () => { st.bear = true; keep(); s.remove(); g.remove(); bearCard(); guess(); }); };
    },
    /* 5. 부딪힘 */
    function conflict() {
      const q = () => ask('why2', '깔개가 왜 <em>모자랄까?</em>', ['생쥐가 자기 손으로 3뼘을 쟀어요', '선반이 밤새 길어졌어요', '생쥐가 3까지 못 세요'], '생쥐가 자기 손으로 3뼘을 쟀어요',
        ['곰이 말한 것은 “3뼘”뿐이에요. 생쥐는 누구의 손으로 쟀을까요?', '아까 곰 손과 생쥐 손의 길이는 어땠나요?'],
        '맞아요! 곰의 3뼘과 생쥐의 3뼘은 <em>길이가 달라요</em>. 수만 말하면 모자랄 수 있어요.',
        () => { st.why2 = true; keep(); ready(); }, { solved: st.why2 });
      next(null, false);
      if (st.got) { setArt(clothArt({ len: 6, result: 'no' })); q(); return; }
      setArt(clothArt({ bubble: '선반은 3뼘이야!' }));
      const t = '곰이 전화로 말했어요. “선반은 <em>3뼘</em>이야!” 생쥐가 열심히 깔개를 만들어 보냈어요.';
      const s = add(`<div class="ll-say">${t}</div>`); speak(t);
      const g = add('<button class="ll-go">📦 깔개 받아 보기</button>');
      g.onclick = () => { g.disabled = true; setArt(clothArt({ len: 6, anim: true })); SFX.pop(); later(() => { st.got = true; keep(); setArt(clothArt({ len: 6, result: 'no' })); s.remove(); g.remove(); q(); reveal(panel.lastElementChild); }, 1100); };
    },
    /* 6. 방법 네 가지 */
    function plans() {
      setArt(clothArt({ len: 6 }));
      const t = '어떻게 하면 <em>딱 맞는</em> 깔개가 올까? <em>네 가지</em>를 모두 해 봐요.';
      const head = add(`<div class="ll-say">${t}</div>`);
      const box = add('<div class="ll-opts ll-c2"></div>');
      const stack = add('<div class="ll-stack"></div>');
      let busy = false, asked = false;
      const card = k => { const v = PLANS[k], fit = v.len === LEN; return `<div class="ll-res">${planName(k)} → ${fit ? '<b>✅ 딱 맞아요</b>' : '<b class="x">❌ 모자라요</b>'}<small>${v.note}</small>${bars(v.len)}</div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 위에서 아래로 견주어 봐요.';
        ask('why3', '<em>딱 맞은 두 방법</em>은 무엇이 같았을까?', ['곰과 생쥐가 똑같은 길이로 쟀어요', '생쥐가 더 열심히 만들었어요', '곰이 전화를 더 오래 했어요'], '곰과 생쥐가 똑같은 길이로 쟀어요',
          ['“딱 맞아요” 두 칸의 작은 글씨를 읽어 봐요.', '곰 손 본과 클립은 곰 것과 생쥐 것의 길이가 어땠나요?'],
          '발견했어요! <em>똑같은 길이</em>로 재면, 멀리 있어도 딱 맞아요.',
          () => { st.why3 = true; keep(); ready(); }, { solved: st.why3 });
      };
      Object.keys(PLANS).forEach(k => {
        const v = PLANS[k], done = st.plans.includes(k);
        const b = h(`<button class="ll-opt ${done ? 'sel' : ''}">${v.btn}</button>`); box.appendChild(b);
        b.onclick = () => {
          if (busy) return; busy = true; SFX.pop();
          $$('.ll-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          setArt(clothArt({ helper: v.helper, bubble: v.bubble }));
          later(() => {
            setArt(clothArt({ len: v.len, helper: v.helper, marks: v.marks, bubble: v.bubble, anim: true }));
            later(() => {
              setArt(clothArt({ len: v.len, helper: v.helper, marks: v.marks, bubble: v.bubble, result: v.len === LEN ? 'ok' : 'no' }));
              busy = false; speak(v.len === LEN ? '딱 맞아요!' : '모자라요.');
              if (!st.plans.includes(k)) { st.plans.push(k); keep(); const n = h(card(k)); stack.appendChild(n); reveal(n); later(q, 800); }
            }, 800);
          }, 900);
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      next(null, false); if (st.plans.length < 4) speak(t);
      q();
    },
    /* 7. 클립 크기가 다르면 */
    function friends() {
      setArt(friendsArt(st.friends));
      const t = '이번엔 친구 셋에게 “<em>클립 6개</em>”라고 말했어요. 그런데 친구마다 가진 <em>클립 크기</em>가 달라요!';
      add(`<div class="ll-say">${t}<small>생쥐는 곰이 보낸 클립을 갖고 있어요. 한 명씩 눌러요.</small></div>`);
      const box = add('<div class="ll-opts ll-c3"></div>');
      const stack = add('<div class="ll-stack"></div>');
      let asked = false;
      const card = k => { const f = FRIENDS[k], len = f.w * 6; return `<div class="ll-res">${f.e} ${f.n}의 깔개 → ${len === LEN ? '<b>✅ 딱 맞아요</b>' : len < LEN ? '<b class="x">❌ 모자라요</b>' : '<b class="x">❌ 남아요</b>'}</div>`; };
      const q = () => {
        if (asked || st.friends.length < 3) return; asked = true;
        ask('why4', '처음 보는 친구에게도 <em>딱 맞게</em> 알려 주려면?', ['누구나 똑같이 쓰는 길이를 정해요', '클립 수를 더 크게 말해요', '더 또박또박 말해요'], '누구나 똑같이 쓰는 길이를 정해요',
          ['“클립 6개”라고 똑같이 말했는데 왜 달랐을까요?', '아까 딱 맞았을 때는 둘의 길이가 어땠나요?'],
          '맞아요! 클립도 크기가 달라요. 그래서 <em>누구나 똑같이 쓰는 길이</em>가 필요해요.',
          () => { st.why4 = true; keep(); ready(); }, { solved: st.why4 });
      };
      Object.keys(FRIENDS).forEach(k => {
        const f = FRIENDS[k];
        const b = h(`<button class="ll-opt ${st.friends.includes(k) ? 'sel' : ''}">${f.e} ${f.n}</button>`); box.appendChild(b);
        b.onclick = () => {
          SFX.pop(); if (st.friends.includes(k)) return;
          st.friends.push(k); keep(); b.classList.add('sel'); setArt(friendsArt(st.friends));
          const n = h(card(k)); stack.appendChild(n); reveal(n); speak(`${f.n}의 깔개는 ${f.w * 6 === LEN ? '딱 맞아요' : f.w * 6 < LEN ? '모자라요' : '남아요'}.`); later(q, 900);
        };
      });
      st.friends.forEach(k => stack.appendChild(h(card(k))));
      next(null, false); if (st.friends.length < 3) speak(t);
      q();
    },
    /* 8. 개념: 카드 하나 = 그림 한 부분 */
    function concept() {
      add('<div class="ll-say">그 약속한 길이를 알아봐요. 카드를 하나씩 눌러요.</div>');
      const box = add('<div class="ll-cards"></div>');
      const show_ = i => { $$('.ll-card', box).forEach((c, j) => c.classList.toggle('on', j === i)); setArt(conceptArt(i)); speak(CARDS[i].say); };
      const addCard = i => {
        const c = h(`<button class="ll-card"><i>${i + 1}</i>${CARDS[i].t}</button>`); box.appendChild(c);
        c.onclick = () => { SFX.pop(); show_(i); };
        return c;
      };
      const more = add('<button class="ll-go">다음 카드 보기 👆</button>');
      const note = add('<div class="ll-hint">📏 화면의 1 cm는 진짜와 크기가 달라요. 집에 있는 <em>진짜 자</em>에서 1 cm를 찾아봐요!</div>');
      const upd = () => { if (st.concept >= CARDS.length) { more.remove(); ready(review ? '◀ 하던 곳으로 돌아가기' : ''); } };
      if (!st.concept) { st.concept = 1; keep(); }
      for (let i = 0; i < st.concept; i++) addCard(i);
      if (review) ready('◀ 하던 곳으로 돌아가기'); else next(null, false);
      more.onclick = () => { if (st.concept >= CARDS.length) return; SFX.pop(); const c = addCard(st.concept); st.concept++; keep(); show_(st.concept - 1); upd(); reveal(more.isConnected ? note : c); };
      show_(st.concept - 1); upd();
    },
    /* 9. 연습 4문제 */
    function practice() {
      const i = st.q, N = 4;
      const help = () => {
        if ($('[data-help]', panel)) return;
        const b = add('<button class="ll-go sub" data-help>📏 자 이야기 다시 보기</button>'); b.onclick = () => goReview();
      };
      const nextQ = () => {
        const last = i === N - 1;
        st.qdone = true; keep();
        if (last) { ready(); return; }
        const g = add('<button class="ll-go">다음 문제 ▶</button>'); reveal(g);
        g.onclick = () => { SFX.pop(); st.q++; st.qdone = false; keep(); render(); };
      };
      const solved = st.qdone;
      const head = (t, tag) => `${tag ? `<span class="ll-tag">${tag}</span>` : ''}<small>문제 ${i + 1} / ${N}</small>${t}`;
      next(null, false);
      if (i === 0) {
        setArt(threeArt());
        ask('p1', head('크레파스 길이를 <em>바르게</em> 잰 것은?'), ['가', '나', '다'], '나',
          ['클립과 클립 사이를 잘 봐요.', '빈 곳이 있으면 다 잰 걸까? 겹치면 그 부분을 두 번 센 건 아닐까?'],
          '맞아요! <em>똑같은 것</em>을 <em>빈틈없이, 겹치지 않게</em> 놓아야 해요.', nextQ, { solved, cls: 'll-c3', order: true });
      } else if (i === 1) {
        setArt(rulerArt(0, 6));
        ask('p2', head('크레파스는 몇 cm일까?'), ['5 cm', '6 cm', '7 cm'], '6 cm',
          ['왼쪽 끝이 어느 수에 있는지 먼저 봐요.', '빨간 점선을 따라 자의 수를 읽어요.'],
          '맞아요! 0에서 시작해서 6까지, <em>1 cm가 6번</em>이에요.', f => { if (f) setArt(rulerArt(0, 6, { lines: true, cells: [0, 1, 2, 3, 4, 5] })); nextQ(); },
          { solved, cls: 'll-c3', order: true, help: n => { if (n >= 1) { setArt(rulerArt(0, 6, { lines: true })); help(); } } });
        if (solved) setArt(rulerArt(0, 6, { lines: true, cells: [0, 1, 2, 3, 4, 5] }));
      } else if (i === 2) {
        const lit = [];
        // 두 번 틀리면 칸을 눌러 가며 직접 셀 수 있음
        const drawCells = () => {
          setArt(rulerArt(2, 7, { lines: true, cells: lit }));
          const svg = $('svg', art), NS = 'http://www.w3.org/2000/svg';
          const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'll-cells');
          for (let v = 0; v < 10; v++) { const r = document.createElementNS(NS, 'rect'); Object.entries({ x: 50 + v * 70 + 2, y: 208, width: 66, height: 112, fill: '#fff', 'fill-opacity': 0 }).forEach(([a, b]) => r.setAttribute(a, b)); r.onclick = () => { if (v < 2 || v > 6) return toast('크레파스 아래 칸을 눌러요'); if (lit.includes(v)) return; lit.push(v); SFX.tap(); say(String(lit.length)); drawCells(); }; g.appendChild(r); }
          svg.appendChild(g);
        };
        setArt(rulerArt(2, 7));
        ask('p3', head('이번엔 왼쪽 끝이 <em>0에 없어요!</em> 몇 cm일까?', '도전 · 2학년'), ['5 cm', '6 cm', '7 cm'], '5 cm',
          ['자는 1 cm 칸을 이어 놓은 것이었죠? 크레파스 아래에 칸이 몇 개일까?', '그림에서 크레파스 아래 칸을 하나씩 눌러 세어 봐요.'],
          '맞아요! 2에서 7까지 <em>1 cm 칸이 5개</em>예요. 길이는 칸을 세면 돼요.', f => { if (f) setArt(rulerArt(2, 7, { lines: true, cells: [2, 3, 4, 5, 6] })); nextQ(); },
          { solved, cls: 'll-c3', order: true, help: n => { if (n >= 1) { drawCells(); help(); } } });
        if (solved) setArt(rulerArt(2, 7, { lines: true, cells: [2, 3, 4, 5, 6] }));
      } else {
        setArt(cupArt(solved));
        ask('p4', head('이 컵에 딱 맞게 두를 <em>리본</em>을 생쥐에게 부탁해요. 둘레의 길이를 어떻게 알까?'),
          ['끈을 한 바퀴 두른 뒤, 펴서 자에 대요', '자를 컵 옆에 똑바로 세워요', '눈으로 보고 말해요'], '끈을 한 바퀴 두른 뒤, 펴서 자에 대요',
          ['자는 곧고, 컵은 둥글어요.', '둥글게 구부러지는 물건을 먼저 써 보면 어떨까?'],
          '맞아요! 끈을 두르고 <em>곧게 펴서</em> 자로 재면, 둥근 것의 길이도 말해 줄 수 있어요.', f => { if (f) setArt(cupArt(true)); nextQ(); }, { solved });
      }
    },
    /* 10. 처음 생각과 지금 생각 */
    function explain() {
      setArt(clothArt({ len: LEN }));
      const n = st.now;
      add(`<div class="ll-mind"><b>🌱 처음 생각</b>${st.first.pick || '고르지 않았어요'}${st.first.rec ? '<button class="ll-go sub" data-f>▶ 처음 내 목소리</button>' : ''}</div>`);
      const f = $('[data-f]', panel); if (f) f.onclick = () => playRec(st.first.rec);
      add('<div class="ll-say"><em>🌳 지금 생각</em>은요? 선반 길이를 생쥐에게 어떻게 말할까?</div>'); speak('지금 생각은요? 선반 길이를 생쥐에게 어떻게 말할까?');
      const box = add('<div class="ll-opts ll-c1"></div>');
      let shown = false, wshown = false;
      const after = () => { if (n.pick && spoke(n)) wonder(); };
      const showRec = () => {
        if (shown) return; shown = true;
        add('<div class="ll-say">왜 그렇게 말해야 할까? 동생에게 알려 주듯 <em>내 말로</em> 설명해 봐요.</div>');
        panel.appendChild(recBox('now', after));
        const hb = add('<button class="ll-go sub">📏 잘 모르겠으면 자 이야기 다시 보기</button>'); hb.onclick = () => goReview(); reveal(hb);
      };
      function wonder() {
        if (wshown) return; wshown = true;
        add('<div class="ll-say">마지막! 아직 <em>궁금한 것</em>이 있나요?</div>');
        const w = add('<div class="ll-opts ll-c1"></div>');
        ['1 cm보다 짧은 건 어떻게 재지?', '아주 긴 건 어떻게 재지?', '다른 게 궁금해 (아빠한테 말하기)', '지금은 다 알 것 같아'].forEach(o => {
          const b = h(`<button class="ll-opt ${st.wonder === o ? 'sel' : ''}">${o}</button>`); w.appendChild(b);
          b.onclick = () => { SFX.pop(); $$('.ll-opt', w).forEach(x => x.classList.toggle('sel', x === b)); st.wonder = o; keep(); ready('탐구 마치기 🎉'); };
        });
        if (st.wonder) ready('탐구 마치기 🎉');
        reveal(w);
      }
      NOW.forEach(o => {
        const b = h(`<button class="ll-opt ${n.pick === o ? 'sel' : ''}">${o}</button>`); box.appendChild(b);
        b.onclick = () => { SFX.pop(); $$('.ll-opt', box).forEach(x => x.classList.toggle('sel', x === b)); n.pick = o; keep(); speak(o); showRec(); after(); };
      });
      next('탐구 마치기 🎉', false);
      if (n.pick) { showRec(); after(); }
    },
  ];

  function render() {
    if (!my || !my.alive) return;
    stopRec(true); fitScr();
    panel.dataset.tok = String(++uid);
    panel.innerHTML = ''; panel.scrollTop = 0; art.innerHTML = '';
    const i = review ? CONCEPT_STEP : st.step;
    $('.ll-count', scr).textContent = `${st.step + 1} / ${STEPS.length}`;
    $('.ll-prog i', scr).style.width = Math.round((st.step + 1) / STEPS.length * 100) + '%';
    btnPrev.style.display = st.step > 0 && !review ? '' : 'none';
    $('[data-reset]', scr).style.display = st.step > 0 && !review ? '' : 'none';
    STEPS[i]();
  }
  function goReview() { review = true; st.review++; keep(); SFX.pop(); render(); }
  function finish() {
    const rec = Object.assign({}, st, { done: true, date: today_() });
    D.done = D.done.concat([rec]).slice(-10); D.cur = null; save_();
    my.coinsGot = my.coinsGot || 0;
    finishGame(0, 0, { stars: 3, title: '🎉 길이 탐구 끝!', msg: `${S.name}, 왜 자가 필요한지 스스로 알아냈어요! 진짜 자로도 재어 봐요!`, againLabel: '처음부터 다시' });
  }
  btnNext.onclick = () => {
    if (btnNext.disabled || !st) return; SFX.pop(); stopRec(true);
    if (review) { review = null; return render(); }
    if (st.step >= STEPS.length - 1) { next(btnNext.textContent, false); return finish(); }
    st.step++; keep(); render();
  };
  btnPrev.onclick = () => { if (!st || st.step <= 0) return; SFX.tap(); st.step--; keep(); render(); };
  $('[data-reset]', scr).onclick = () => {
    SFX.tap(); stopRec(true);
    modal('<h3>처음부터 다시 할까요?</h3><div class="row"><button class="bigbtn" id="llYes">네, 처음부터</button><button class="bigbtn alt" data-close>아니요</button></div>', p => {
      $('#llYes', p).onclick = () => { closeModal(); SFX.pop(); st = fresh(); review = null; keep(); render(); };
    });
  };
  $('[data-say]', scr).onclick = () => { SFX.tap(); say(spoken, 'ko-KR', true); };
  $('[data-x]', scr).onclick = () => {
    stopRec(true); if (G) G.alive = false; try { speechSynthesis.cancel(); } catch (e) { } closeModal(); SFX.gameOut();
    if (back === 'today' && window.openToday) window.openToday({ quiet: true }); else openIsland('num');
  };

  function begin(ctx) {
    my = ctx; D = load(); review = null;
    st = D.cur && D.cur.step != null && D.cur.plans ? D.cur : fresh();
    keep(); show('llab'); render();
  }

  /* ---------- 게임으로 등록 (별이 쌓이게 숫자섬에 숨김 등록) · 오늘의 학습에서 열기 ---------- */
  regGame({ id: GID, isl: 'num', hidden: true, name: '탐구 수업: 왜 자가 필요할까?', icon: '📏', color: '#ffe8cc', desc: '재어 보고, 견주고, 내 말로 설명해요', need: 0, noChar: true, start(ctx) { begin(ctx || G); } });
  const _start = startGame;
  startGame = function (g) { if (g && g.id === GID && window.__curScr && !['game', 'llab'].includes(window.__curScr)) back = window.__curScr; return _start.apply(this, arguments); };
  function openLesson() { const g = GAMES.find(x => x.id === GID); if (g) { SFX.gameIn(); startGame(g); } }

  /* ---------- 아빠 진도판 카드 ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function parentCard(wrap_) {
    if (!wrap_) return;
    D = load();
    const rec = D.cur && D.cur.first && D.cur.first.pick && (!D.done.length || D.cur.id > D.done[D.done.length - 1].id) ? D.cur : D.done[D.done.length - 1];
    let body = '<p class="pd-empty">아직 이 수업을 하지 않았어요. 「오늘의 학습」의 수학 칸에서 열 수 있어요.</p>';
    if (rec) {
      const mind = (t, m) => `<div class="ll-pd-row"><b>${t}</b>: ${esc(m.pick || '아직')}${m.rec ? `<audio controls data-llrec="${esc(m.rec)}"></audio>` : m.said ? ' · 말로 했어요' : ''}</div>`;
      const pred = rec.pred && rec.pred.done ? `<li>생쥐 손으로 재면: 예상 「${PRED[rec.pred.p]}」(${esc(rec.pred.why)}) → 결과 「곰보다 여러 번」</li>` : '';
      const tried = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(planName).join(' → ')}</li>` : '';
      const NAMES = { far: '나란히 놓을 수 있을까', rib: '끈 견주기', why1: '손에 따라 수가 다른 까닭', why2: '깔개가 모자란 까닭', why3: '딱 맞은 방법의 같은 점', why4: '누구에게나 알려 주기', p1: '바르게 재기', p2: '자 읽기', p3: '0이 아닌 곳에서 시작(도전)', p4: '둥근 것의 길이' };
      const wr = Object.entries(rec.wrong || {}).map(([k, v]) => `${NAMES[k] || k} ${v}번`).join(', ');
      body = `<div class="ll-pd-row">${esc(rec.date)} · ${rec.done ? '끝까지 했어요' : `${rec.step + 1} / ${STEPS.length} 단계까지 했어요`}</div>
        ${mind('🌱 처음 생각', rec.first)}${mind('🌳 지금 생각', rec.now)}
        ${pred || tried ? `<ul>${pred}${tried}</ul>` : ''}
        <div class="ll-pd-row">다시 생각한 문제: ${wr || '없어요'}${rec.review ? ` · 자 이야기로 돌아간 횟수 ${rec.review}` : ''}</div>
        <div class="ll-pd-row">아직 궁금한 것: ${esc(rec.wonder || '아직 고르지 않았어요')}</div>`;
    }
    const card = h(`<div class="pd-card ll-pd"><div class="pd-title">📏 수학 수업: 왜 자가 필요할까?</div>${body}
      <details><summary>이렇게 물어봐 주세요</summary><ul>
        <li>처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”</li>
        <li>“곰은 3뼘이라고 했는데 깔개가 왜 모자랐을까?”</li>
        <li>집에서: 같은 식탁을 아빠 뼘과 로희 뼘으로 재기 전에 누가 더 많이 나올지 먼저 말해 보기</li>
        <li>집에서: 진짜 자로 연필, 숟가락을 재고, 컵 둘레는 끈으로 재어 보기</li></ul></details>
      <details><summary>그림이 실제와 다른 점 · 교육과정</summary><ul>
        <li>화면의 1 cm는 진짜 1 cm가 아니에요. 길이 감각은 진짜 자로 익혀 주세요.</li>
        <li>손, 선반, 클립의 크기는 이야기에 맞춘 그림이에요. 진짜 곰과 생쥐의 크기가 아니에요.</li>
        <li>뼘은 엄지손가락과 다른 손가락(새끼손가락이나 가운뎃손가락)을 한껏 벌린 길이예요.</li>
        <li>실제로 재면 딱 떨어지지 않는 일이 많아요. 그럴 때는 “약 몇 cm”라고 말해요.</li>
        <li>끝 맞춰 견주기는 1학년 「비교하기」, cm와 자는 2학년 1학기 「길이 재기」 내용이에요. 마지막 자 문제(0이 아닌 곳에서 시작)는 도전으로 표시했어요. 더 연습하려면 수학 탑 2학년 「길이 재기」 방이 있어요.</li></ul></details>
      <p class="pd-help">녹음과 기록은 이 기기의 이 브라우저에만 저장돼요. 가장 최근 한 번을 보여 줘요.</p></div>`);
    const two = $('.pd-two', wrap_);
    if (two) two.insertAdjacentElement('afterend', card); else wrap_.prepend(card);
    $$('audio[data-llrec]', card).forEach(a => recGet(a.dataset.llrec).then(b => { if (b) a.src = URL.createObjectURL(b); else a.replaceWith(Object.assign(document.createElement('div'), { textContent: '녹음 파일이 없어요' })); }));
  }

  window.LLAB = {
    open: openLesson, parentCard,
    todayButton: () => `<button class="td-extra" data-llab><span class="ic">📏</span><span class="tx"><span class="nm">탐구 수업: 왜 자가 필요할까?</span><span class="ds">길이 재기 · 천천히 해도 돼요</span></span></button>`,
  };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-llab]')) openLesson(); });
  // 주소 뒤에 #lenlab 을 붙이면 이 수업이 바로 열림. #lenlab5 처럼 숫자를 붙이면 그 단계를 처음 상태로 보여 줌(점검용)
  const m = /^#lenlab(\d*)$/.exec(location.hash);
  if (m) setTimeout(() => {
    openLesson();
    const n = +m[1];
    if (n >= 1 && n <= STEPS.length) { st = fresh(); st.step = n - 1; if (n === 9) st.q = 0; render(); }
  }, 400);
})();
