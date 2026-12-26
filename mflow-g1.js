/* 수학 탑 1학년 · 「왜?」 방 (공통 흐름은 mflow.js) */
(function () {
'use strict';
if (!window.MFLOW) return;

/* ---------- 9까지의 수: 그림 (SVG 벡터) ---------- */
let uid = 0;
const tx = (x, y, s, size = 30, fill = '#1d3b57', anchor = 'middle', halo = true) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${halo ? ' stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round"' : ''}>${s}</text>`;
const svg = (inner, label, vb = '0 0 800 500') => `<svg class="mw-svg" viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

// 도토리: 가운데 0,0 · 높이 약 80
const acorn = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-26-8 C-28 16-16 33-4 38 C-2 41 2 41 4 38 C16 33 28 16 26-8 C12-13-12-13-26-8Z" fill="#d9913d" stroke="#7a4a16" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-17 0 C-18 14-12 25-5 30" fill="none" stroke="#f6c681" stroke-width="5" stroke-linecap="round"/>
  <path d="M-30-7 C-32-25-17-34 0-34 C17-34 32-25 30-7 C24-1 16-6 8-3 C3-1-3-1-8-3 C-16-6-24-1-30-7Z" fill="#8a5a2b" stroke="#573716" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-21-22 q7 6 14 0 q7 6 14 0 q7 6 14 0 M-25-12 q7 6 14 0 q7 6 14 0 q7 6 14 0 q5 4 8 0" fill="none" stroke="#b98550" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M0-34 C-1-40 2-44 8-45" fill="none" stroke="#573716" stroke-width="5" stroke-linecap="round"/></g>`;

// 조약돌
const pebble = (x, y, s = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-28 4 C-30-12-14-22 4-21 C22-20 31-9 28 5 C26 17 10 22-6 21 C-20 20-27 15-28 4Z" fill="#b7c0cb" stroke="#687482" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M-17-7 C-11-14 0-15 7-14" fill="none" stroke="#e8edf2" stroke-width="5" stroke-linecap="round"/></g>`;

/* 다람쥐: 옆모습, 발끝 바닥이 y=0, 키 약 230, 가운데 x=0. 오른쪽을 봄 */
const squirrel = (x, y, s = 1, flip = false, holding = true) => {
  const id = 'sq' + (++uid);
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2904a"/><stop offset="1" stop-color="#b5652a"/></linearGradient></defs>
  <path d="M-34-28 C-92-14-142-54-136-116 C-132-160-112-176-110-204 C-108-238-66-256-36-236 C-12-219-16-188-42-186 C-38-200-48-212-62-208 C-80-202-78-178-66-160 C-50-136-38-108-40-80 C-42-58-38-42-28-38Z" fill="url(#${id})" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M-108-118 C-112-146-94-166-94-192 C-92-214-74-226-54-224 M-112-90 C-104-70-88-56-66-50 M-86-128 C-82-112-72-92-64-82" fill="none" stroke="#f3b477" stroke-width="6" stroke-linecap="round"/>
  <path d="M-40-90 C-52-50-42-14-14-6 L30-4 C40-30 52-52 50-84 C48-112 30-128 8-130 C-14-130-34-116-40-90Z" fill="url(#${id})" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M42-106 C52-80 46-44 26-18 C14-16 6-24 6-38 C8-66 20-96 42-106Z" fill="#fbe3c2"/>
  <path d="M-34-52 C-30-80 2-86 14-62 C24-42 16-22-2-16 L30-12 C42-10 44 0 34 1 L-14 2 C-26 2-30-8-26-14 C-36-24-38-38-34-52Z" fill="#c9762f" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M26 0 l0-7 M35 0 l1-6" stroke="#6b3410" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M-4-168 C-10-196 2-214 16-222 C20-212 22-206 21-200 C26-196 30-190 31-184Z" fill="#b5652a" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M6-182 C4-196 9-204 15-209 C16-200 20-194 22-188Z" fill="#f6c3a0"/>
  <path d="M-10-154 C-10-182 14-198 38-193 C58-189 68-174 74-166 C86-162 94-154 92-145 C89-133 72-132 64-128 C56-116 40-112 26-114 C4-117-10-132-10-154Z" fill="url(#${id})" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M84-146 C74-148 58-144 48-134 C40-126 42-116 52-119 C62-123 66-130 74-133 C82-135 88-139 84-146Z" fill="#fbe3c2"/>
  <path d="M40-166 C40-176 54-176 54-166 C54-154 40-154 40-166Z" fill="#2a1a0e"/><circle cx="50" cy="-168" r="2.8" fill="#fff"/>
  <path d="M84-157 C90-160 96-157 95-151 C94-146 88-146 85-149Z" fill="#4a2a12"/>
  <path d="M76-138 C72-134 66-134 63-137" fill="none" stroke="#6b3410" stroke-width="3" stroke-linecap="round"/>
  <path d="M70-148 l26-4 M70-143 l25 4" stroke="#6b3410" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
  <path d="M38-182 C36-206 46-222 62-228 C62-216 62-208 59-200 C62-196 64-189 63-181Z" fill="#c9762f" stroke="#6b3410" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M46-190 C45-204 51-213 57-217 C56-208 55-200 52-193Z" fill="#f6c3a0"/>
  ${holding ? acorn(66, -82, .78, 14) : ''}
  <path d="M18-106 C26-90 40-80 56-80 C62-80 66-84 72-84 C77-84 78-77 72-75 C76-73 76-67 70-66 C72-62 68-58 62-60 C44-58 20-68 10-88 C6-98 10-106 18-106Z" fill="#c9762f" stroke="#6b3410" stroke-width="4" stroke-linejoin="round"/>
  </g>`;
};

/* 창고(땅속 둥지): 가운데 (cx,cy) · 폭 2*170, 높이 2*120 (s=1) */
const den = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})">
  <path d="M-176-40 C-172-104-84-128 4-124 C96-120 172-96 178-34 C186 46 118 122 8 124 C-108 126-182 52-176-40Z" fill="#b98552" stroke="#6f4a26" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-150-32 C-146-84-72-102 4-100 C84-98 146-78 152-28 C158 40 100 100 6 102 C-94 104-154 42-150-32Z" fill="#7a5130"/>
  <path d="M-128 46 C-80 84 70 90 130 40" fill="none" stroke="#c99a68" stroke-width="9" stroke-linecap="round" opacity=".55"/></g>`;
/* 창고 속 도토리 자리 (den 기준) */
const NIGHT = [[-92, -30, -14], [-18, -54, 8], [66, -34, 18], [-56, 30, 10], [26, 8, -10], [96, 34, -18], [-4, 62, 6]];
const MORN = [[-80, -40, 12], [10, -46, -12], [88, -16, 10], [-88, 36, -8], [-6, 22, 16], [68, 46, -6]];
const inDen = (cx, cy, s, spots) => den(cx, cy, s) + spots.map(([x, y, r]) => acorn(cx + x * s, cy + y * s, s, r)).join('');
const leaf = (x, y, s, rot, c = '#5faa4f') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-90 0 C-60-54 30-66 100 0 C30 66-60 54-90 0Z" fill="${c}" stroke="#2f6b2b" stroke-width="5" stroke-linejoin="round"/><path d="M-84 0 C-30-6 30-6 92 0 M-40-3 L-12-28 M2-4 L32-28 M-40-1 L-14 24 M4-2 L34 25" fill="none" stroke="#2f6b2b" stroke-width="3.5" stroke-linecap="round"/></g>`;
const lid = (cx, cy, s = 1) => den(cx, cy, s) + leaf(cx - 56 * s, cy - 34 * s, 1.15 * s, 18) + leaf(cx + 62 * s, cy - 28 * s, 1.1 * s, 162, '#72bd5c') + leaf(cx - 20 * s, cy + 42 * s, 1.2 * s, -12, '#86c968') + leaf(cx + 58 * s, cy + 46 * s, .95 * s, 196);
const ground = (sky = '#dff2ff', soil = '#f3dfc0', yy = 130) => `<rect width="800" height="500" rx="24" fill="${sky}"/><path d="M0 ${yy} C160 ${yy - 18} 300 ${yy + 14} 440 ${yy} S680 ${yy - 16} 800 ${yy + 4} V476 Q800 500 776 500 H24 Q0 500 0 476Z" fill="${soil}"/><path d="M0 ${yy} C160 ${yy - 18} 300 ${yy + 14} 440 ${yy} S680 ${yy - 16} 800 ${yy + 4}" fill="none" stroke="#8fc46a" stroke-width="16" stroke-linecap="round"/>`;
const moon = (x, y) => `<path d="M${x} ${y - 34} C${x + 46} ${y - 20} ${x + 42} ${y + 38} ${x - 6} ${y + 36} C${x + 22} ${y + 22} ${x + 24} ${y - 14} ${x} ${y - 34}Z" fill="#ffd95e" stroke="#c99a12" stroke-width="3"/>`;
const bubble = (x, y, w, h_, s, size = 44, fill = '#1d3b57') => `<rect x="${x - w / 2}" y="${y - h_ / 2}" width="${w}" height="${h_}" rx="${h_ / 2.4}" fill="#fff" stroke="#1d3b57" stroke-width="4"/>${tx(x, y + size * .35, s, size, fill, 'middle', false)}`;

/* 1. 질문 */
const storyArt = () => svg(`${ground('#dff2ff', '#f3dfc0', 150)}${inDen(510, 320, 1.2, NIGHT)}${squirrel(150, 444, 1.15)}${tx(510, 132, '다람이의 도토리 창고', 36)}`, '다람쥐 다람이와 도토리를 모아 둔 땅속 창고');
/* 2. 생각 */
const thinkArt = () => svg(`${ground('#d9e6fb', '#efdcc0', 170)}${moon(700, 70)}${lid(520, 330, 1.1)}${squirrel(150, 448, 1.15, false, false)}
  <circle cx="214" cy="196" r="9" fill="#fff" stroke="#1d3b57" stroke-width="3"/><circle cx="240" cy="164" r="14" fill="#fff" stroke="#1d3b57" stroke-width="3"/>
  ${bubble(400, 88, 340, 104, '그대로일까?', 46)}`, '밤에 나뭇잎으로 덮은 창고를 보며 걱정하는 다람이');

/* 3. 아는 것: 하나씩 짝짓기 */
const chestnut = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-36 C6-28 34-18 36 6 C38 28 18 34 0 34 C-18 34-38 28-36 6 C-34-18-6-28 0-36Z" fill="#8b3f24" stroke="#4f1f0e" stroke-width="3.5" stroke-linejoin="round"/><path d="M-33 12 C-16 20 16 20 33 12 C30 28 16 34 0 34 C-16 34-30 28-33 12Z" fill="#dcb184" stroke="#4f1f0e" stroke-width="3" stroke-linejoin="round"/><path d="M-22-6 C-18-14-10-18-4-20" fill="none" stroke="#d98a66" stroke-width="5" stroke-linecap="round"/></g>`;
const AX = [96, 204, 312, 420, 528, 636], CX = [150, 290, 430, 570, 700];
function pairArt(mode) {
  const an = mode === 'anim', done = mode === 'done';
  const fade = '<animate attributeName="opacity" from="0" to="1" begin="indefinite" dur=".25s" fill="freeze"/>';
  let s = `<rect width="800" height="500" rx="24" fill="#fff8e8"/>`;
  if (an || done || mode === 'found') CX.forEach((x, i) => { s += `<path d="M${AX[i]} 178 L${x} 326" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" opacity="${an ? 0 : 1}">${an ? fade : ''}</path>`; });
  s += tx(400, 62, '도토리', 46) + AX.map(x => acorn(x, 138, 1.05)).join('') + CX.map(x => chestnut(x, 366, 1.1)).join('') + tx(400, 462, '밤', 46);
  if (mode === 'found') s += `<circle cx="${AX[5]}" cy="136" r="58" fill="none" stroke="#e5484d" stroke-width="7" stroke-dasharray="12 9"  />`;
  return svg(s, '도토리와 밤을 하나씩 선으로 짝짓기');
}

/* 4. 예상: 덮은 창고 / 어젯밤 / 아침 */
const peekArt = what => what === 'night' ? svg(`${ground('#26365f', '#cbb493', 120)}${moon(720, 58)}${inDen(400, 310, 1.35, NIGHT)}${tx(400, 72, '어젯밤', 48)}`, '어젯밤 창고 속 도토리')
  : what === 'morn' ? svg(`${ground('#dff2ff', '#f3dfc0', 120)}${inDen(400, 310, 1.35, MORN)}${tx(400, 72, '아침', 48)}`, '아침 창고 속 도토리')
    : svg(`${ground('#d9e6fb', '#efdcc0', 120)}${moon(720, 58)}${lid(400, 310, 1.35)}`, '나뭇잎으로 덮은 창고');

/* 5. 방법 네 가지: 왼쪽 어젯밤, 오른쪽 아침 */
const two = (left, right, label) => svg(`<path d="M24 0 H396 V500 H24 Q0 500 0 476 V24 Q0 0 24 0Z" fill="#dbe4f7"/><path d="M404 0 H776 Q800 0 800 24 V476 Q800 500 776 500 H404Z" fill="#fdf1d8"/>${tx(198, 58, '어젯밤', 42)}${tx(602, 58, '아침', 42)}${left}${right}`, label);
const row = (items, y, x0, gap, fn) => items.map((_, i) => fn(x0 + i * gap, y, i)).join('');
const seq = n => Array.from({ length: n });
const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#1d3b57" stroke-width="3"/><text x="${x}" y="${y + 8}" font-size="23" text-anchor="middle" fill="#1d3b57">${n}</text>`;
const PLANS = {
  look: { btn: '👀 눈으로 잘 봐 두기', name: '눈으로 봐 두기', ok: false, result: '알 수 없어요', note: '아침이 되니 어젯밤 모습이 흐릿해요', art: () => two(`<path d="M70 250 C50 190 110 150 150 172 C170 132 250 138 262 176 C316 168 348 224 320 260 C352 300 306 352 260 332 C244 372 172 376 150 340 C108 360 56 324 80 290 C56 280 58 260 70 250Z" fill="#fff" stroke="#8a97a8" stroke-width="4" stroke-dasharray="10 8"/><g opacity=".3">${[[140, 230], [204, 214], [268, 236], [160, 292], [236, 288], [200, 254]].map(([x, y]) => acorn(x, y, .8)).join('')}</g>${tx(198, 430, '“많았던 것 같은데…”', 30)}`, inDen(602, 262, .9, MORN), '어젯밤 기억은 흐릿하고 아침 창고에는 도토리') },
  many: { btn: '📣 “많다!” 외워 두기', name: '“많다!” 외우기', ok: false, result: '알 수 없어요', note: '어젯밤도 “많다!”, 아침도 “많다!”', art: () => two(`${inDen(198, 292, .9, NIGHT)}${bubble(198, 118, 210, 78, '많다!')}`, `${inDen(602, 292, .9, MORN)}${bubble(602, 118, 210, 78, '많다!')}`, '두 창고 모두 많다고 말하기') },
  pebble: { btn: '🪨 돌멩이 하나씩 놓기', name: '돌멩이 하나씩', ok: true, result: '하나가 없어졌어요', note: '도토리 하나에 돌멩이 하나 → 돌멩이가 하나 남아요', art: () => svg(`<rect width="800" height="500" rx="24" fill="#fff8e8"/>${tx(400, 54, '어젯밤에 놓아 둔 돌멩이', 36)}${row(seq(7), 132, 82, 106, (x, y) => pebble(x, y, 1.35))}${seq(6).map((_, i) => `<path d="M${82 + i * 106} 172 V292" stroke="#2a8fd8" stroke-width="7" stroke-linecap="round"/>`).join('')}${row(seq(6), 344, 82, 106, (x, y) => acorn(x, y, 1.1))}<circle cx="718" cy="132" r="54" fill="none" stroke="#e5484d" stroke-width="7" stroke-dasharray="12 9"/>${tx(400, 456, '아침의 도토리와 하나씩 짝짓기', 36)}`, '돌멩이 일곱 개와 도토리 여섯 개를 짝짓기') },
  count: { btn: '🔢 하나씩 세어 두기', name: '하나씩 세기', ok: true, result: '하나가 없어졌어요', note: '어젯밤 “일곱”, 아침 “여섯”', art: () => two(`${inDen(198, 262, .9, NIGHT)}${NIGHT.map(([x, y], i) => num(198 + x * .9 + 24, 262 + y * .9 - 24, i + 1)).join('')}${bubble(198, 438, 200, 72, '일곱!')}`, `${inDen(602, 262, .9, MORN)}${MORN.map(([x, y], i) => num(602 + x * .9 + 24, 262 + y * .9 - 24, i + 1)).join('')}${bubble(602, 438, 200, 72, '여섯!')}`, '두 창고의 도토리를 하나씩 세기') },
};

/* 8. 개념 카드 그림 (카드 하나 = 그림 한 부분) */
const WORDS = ['하나', '둘', '셋', '넷', '다섯', '여섯', '일곱'];
const bg = `<rect width="800" height="500" rx="24" fill="#fff8e8"/>`;
function conceptArt(i) {
  let s = bg;
  if (i === 0 || i === 1) {
    s += WORDS.map((w, k) => { const x = 82 + k * 106, last = i === 1 && k === 6; return `${last ? `<circle cx="${x}" cy="180" r="60" fill="#ffe1b8" stroke="#f76b15" stroke-width="6"/>` : ''}${acorn(x, 182, 1.1)}<path d="M${x} 236 V280" stroke="#2a8fd8" stroke-width="6" stroke-linecap="round"/><rect x="${x - 46}" y="284" width="92" height="56" rx="16" fill="${last ? '#f76b15' : '#fff'}" stroke="${last ? '#b34a08' : '#2a8fd8'}" stroke-width="4"/>${tx(x, 323, w, 32, last ? '#fff' : '#1d3b57', 'middle', false)}`; }).join('');
    if (i === 1) s += tx(400, 442, '7  ·  일곱  ·  칠', 60, '#c2410c');
    else s += tx(400, 98, '하나에 말 하나씩', 42) + tx(400, 442, '말의 순서는 늘 같아요', 34, '#51708f');
  } else if (i === 2) {
    s += row(seq(7), 120, 130, 90, (x, y) => acorn(x, y, .95)) + tx(400, 58, '줄 세워도 7', 40) + `<path d="M40 212 H760" stroke="#e6d3ac" stroke-width="5" stroke-dasharray="14 10"/>`
      + inDen(400, 350, .86, NIGHT) + tx(120, 360, '흩어도', 38) + tx(680, 360, '7', 72, '#c2410c');
  } else if (i === 3) {
    const group = (cx, n, big) => { const sp = [[-52, -68], [0, -68], [52, -68], [-52, -8], [0, -8], [52, -8], [-52, 52], [0, 52], [52, 52]]; return `<rect x="${cx - 100}" y="88" width="200" height="220" rx="26" fill="#fff" stroke="${big ? '#f76b15' : '#e6d3ac'}" stroke-width="${big ? 7 : 4}"/>${sp.slice(0, n).map(([x, y]) => acorn(cx + x, 204 + y, .68)).join('')}${tx(cx, 390, String(n), 76, big ? '#c2410c' : '#1d3b57')}`; };
    const arrow = (x1, x2) => `<path d="M${x1} 198 H${x2} M${x2 - (x2 > x1 ? 16 : -16)} 184 L${x2} 198 L${x2 - (x2 > x1 ? 16 : -16)} 212" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += group(140, 6) + group(400, 7, true) + group(660, 8) + arrow(294, 246) + arrow(506, 554) + tx(234, 452, '하나 빼면', 36, '#51708f') + tx(566, 452, '하나 더 넣으면', 36, '#51708f') + tx(400, 52, '수는 차례로 이어져요', 36);
  } else if (i === 4) {
    s += den(400, 232, 1.25) + tx(400, 66, '하나도 없어요', 44) + tx(400, 456, '0  ·  영', 76, '#c2410c');
  } else {
    const X = [96, 246, 396, 546, 696];
    s += `<path d="M20 372 H780" stroke="#8fc46a" stroke-width="14" stroke-linecap="round"/><rect x="${X[2] - 74}" y="128" width="148" height="258" rx="26" fill="#ffe1b8" stroke="#f76b15" stroke-width="6"/>` + X.map(x => squirrel(x + 12, 366, .6, false, false)).join('')
      + ['다섯째', '넷째', '셋째', '둘째', '첫째'].map((w, k) => tx(X[k], 430, w, 34, k === 2 ? '#c2410c' : '#1d3b57')).join('') + tx(400, 66, '맨 앞에서부터 차례', 42) + `<path d="M420 100 H732 M712 84 L732 100 L712 116" fill="none" stroke="#2a8fd8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` + tx(740, 148, '앞', 36);
  }
  return svg(s, '수의 뜻을 보여 주는 그림');
}

/* ---------- 수업 ---------- */
MFLOW.add({
  id: 'm111', icon: '🌰', title: '왜 수가 필요할까?',
  story: {
    art: storyArt,
    text: '{name}, 다람쥐 <em>다람이</em>가 겨울에 먹을 도토리를 창고에 모았어요. 그런데 밤에 누가 몰래 가져갈까 봐 걱정이래요!',
    sub: '아침에 창고를 열고 <em>그대로인지</em> 알고 싶대요.',
  },
  think: {
    art: thinkArt, q: '내가 다람이라면, 도토리가 그대로인지 <em>어떻게</em> 알아볼까?', sub: '맞고 틀린 것은 없어요.',
    picks: ['눈으로 잘 봐 둬요', '“많다!” 하고 외워요', '하나씩 세어 둬요', '잘 모르겠어요'],
  },
  know(env) {
    const st = env.st;
    const q = () => env.ask('pair', '어느 것이 더 많을까?', ['도토리', '밤', '똑같아요'], '도토리',
      ['선으로 이어지지 않고 <em>남은 것</em>을 찾아봐요.'], '맞아요! 하나씩 짝을 지으면, <em>남는 쪽</em>이 더 많아요.', () => { env.art_(pairArt('found')); env.ready(); });
    if (st.mark.paired) { env.art_(pairArt('done')); q(); return; }
    env.art_(pairArt(false));
    const s = env.say('이미 할 줄 아는 것부터! <em>도토리</em>와 <em>밤</em>을 하나씩 짝지어 봐요.');
    const g = env.go('🤝 하나씩 짝짓기');
    g.onclick = () => {
      g.disabled = true; env.art_(pairArt('anim'));
      const anim = $$('.mw-svg animate', env.art);
      anim.forEach((a, i) => env.later(() => { try { a.beginElement(); } catch (e) { a.parentNode.setAttribute('opacity', 1); } SFX.tap(); }, 250 + i * 450));
      env.later(() => { st.mark.paired = 1; env.keep(); s.remove(); g.remove(); q(); }, 500 + anim.length * 450);
    };
  },
  predict(env) {
    const st = env.st, P = st.pred;
    const after = () => { env.say('한 번 본 것만으로는 <em>아리송</em>해요. 확실히 아는 방법을 찾아볼까요?'); env.ready('방법 찾아보기 ▶'); };
    env.art_(peekArt());
    if (P.guess) { after(); return; }
    env.say('다람이는 창고를 나뭇잎으로 덮고 잠들었어요. 아침에 <em>눈으로 한 번</em> 보면, 그대로인지 알 수 있을까?', '먼저 예상해 봐요.');
    const box = env.opts('c2');
    let whyBox = null, go_ = null;
    ['알 수 있어요', '알기 어려워요'].forEach(o => {
      const b = env.opt(box, o);
      b.onclick = () => {
        P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
        if (whyBox) return;
        const q = env.add('<div class="mw-say">왜 그렇게 생각해요?</div>');
        whyBox = env.opts();
        ['눈으로 보면 바로 보여서', '흩어져 있으면 헷갈려서', '그냥 그럴 것 같아서'].forEach(w => {
          const c = env.opt(whyBox, w);
          c.onclick = () => {
            P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', whyBox).forEach(x => x.classList.toggle('sel', x === c));
            if (go_) return;
            go_ = env.go('🌙 어젯밤 창고 보기'); env.reveal(go_);
            go_.onclick = () => {
              panel_(); env.art_(peekArt('night')); env.speak('어젯밤 창고예요. 잘 봐요!');
              env.later(() => {
                env.art_(peekArt());
                const g2 = env.go('☀️ 아침 창고 보기');
                g2.onclick = () => {
                  g2.remove(); env.art_(peekArt('morn'));
                  env.later(() => {
                    env.art_(peekArt());
                    const gq = env.add('<div class="mw-say">그대로였을까요?</div>'); env.speak('그대로였을까요?');
                    const gb = env.opts();
                    ['그대로인 것 같아요', '달라진 것 같아요', '잘 모르겠어요'].forEach(a => {
                      const d = env.opt(gb, a);
                      d.onclick = () => { P.guess = a; env.keep(); SFX.pop(); env.panel.innerHTML = ''; after(); };
                    });
                  }, 2200);
                };
              }, 2200);
            };
          };
        });
        env.reveal(q); env.reveal(whyBox);
      };
    });
    function panel_() { env.panel.innerHTML = ''; env.add('<div class="mw-say">잘 봐요! 👀</div>'); }
  },
  plans(env) {
    const st = env.st;
    const covered = () => env.art_(peekArt());
    covered();
    const head = env.say('어젯밤으로 다시 돌아가요. 어떻게 해야 <em>확실히</em> 알까? <em>네 가지</em>를 모두 해 봐요.');
    const box = env.opts('c2'), stack = env.opts('cmp');
    let asked = false;
    const card = k => { const v = PLANS[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
    const q = () => {
      if (asked || st.plans.length < 4) return; asked = true;
      head.innerHTML = '네 가지를 모두 해 봤어요. 위아래로 견주어 봐요.';
      env.ask('same', '<em>알 수 있었던 두 방법</em>은 무엇이 같았을까?', ['도토리 하나에 하나씩 짝을 지었어요', '돌멩이를 사용했어요', '큰 소리로 말했어요'], '도토리 하나에 하나씩 짝을 지었어요',
        ['셀 때, 도토리 하나를 짚을 때마다 말을 몇 개 했나요?', '돌멩이는 도토리 하나에 몇 개씩 놓았나요?'],
        '발견했어요! <em>하나에 하나씩</em>! 돌멩이를 들고 다니지 않아도, <em>“하나, 둘, 셋”</em> 말을 하나씩 붙이면 돼요.',
        () => env.ready());
    };
    Object.keys(PLANS).forEach(k => {
      const v = PLANS[k], b = env.opt(box, v.btn);
      if (st.plans.includes(k)) { b.classList.add('sel'); }
      b.onclick = () => {
        SFX.pop(); env.art_(v.art());
        if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
      };
    });
    st.plans.forEach(k => stack.appendChild(h(card(k))));
    q();
  },
  explore: u => Object.assign(u.explore(), {
    prompt: '도토리를 하나씩 톡톡 눌러 세어 봐요. 모두 몇 개일까?',
    visual: mCountTap(7, `<svg viewBox="-34 -48 68 92" width="1.6em" height="2.1em" aria-label="도토리">${acorn(0, 0)}</svg>`),
  }),
  concept: conceptArt,
  cards: [
    { t: '세는 말은 <em>하나, 둘, 셋…</em> 순서가 늘 같아요. 도토리 <em>하나에 말 하나</em>씩 붙여요.' },
    { t: '<em>마지막에 붙인 말</em>이 모두의 수예요. 일곱 개! 숫자로 <em>7</em>, “칠”이라고도 읽어요.', say: '마지막에 붙인 말이 모두의 수예요. 일곱 개! 숫자로 칠, 칠이라고도 읽어요.' },
    { t: '줄을 세워도, 흩어 놓아도 <em>수는 그대로</em>예요.' },
    { t: '하나를 <em>더 넣으면</em> 다음 수, 하나를 <em>빼면</em> 앞의 수예요.' },
    { t: '하나도 없으면 <em>0(영)</em>이라고 해요.', say: '하나도 없으면 영이라고 해요.' },
    { t: '수로 <em>차례</em>도 말해요. 맨 앞에서부터 <em>첫째, 둘째, 셋째</em>…' },
  ],
  practice: [u => u.gen(2, 0), u => u.gen(2, 4), u => u.gen(2, 1), u => u.boss(0)],
  now: {
    art: thinkArt, q: '이제 다람이에게 알려 줘요. 도토리가 그대로인지 <em>어떻게</em> 알 수 있을까?', sub: '그 방법이 좋은 까닭도 말해 봐요.',
    picks: ['눈으로 잘 봐 둬요', '“많다!” 하고 외워요', '하나씩 세어 수를 기억해요', '아직 잘 모르겠어요'],
  },
  wonder: ['아홉보다 많으면 어떻게 셀까?', '아주 아주 많으면 어떻게 셀까?', '숫자 모양은 누가 만들었을까?', '지금은 없어요'],
  names: { pair: '짝지어 견주기', same: '알 수 있었던 방법의 같은 점' },
  parentRows(rec, esc) {
    const P = rec.pred || {};
    const a = P.guess ? `<li>눈으로 한 번 보고 알까: 예상 「${esc(P.pick)}」(${esc(P.why)}) → 본 뒤 「${esc(P.guess)}」</li>` : '';
    const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PLANS[k] ? PLANS[k].name : k).join(' → ')}</li>` : '';
    return a || b ? `<ul>${a}${b}</ul>` : '';
  },
  tips: [
    '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
    '“눈으로만 보면 왜 헷갈렸어?”',
    '집에서: 블록 몇 개를 보여 주고 덮은 뒤, 하나를 몰래 빼고 알아맞히게 하기 (로희가 먼저 방법을 정하게)',
    '집에서: 식구 수만큼 숟가락 놓기 — 하나에 하나씩',
  ],
  notes: [
    '다람쥐가 수를 센다는 것은 이야기예요. 실제 다람쥐가 이렇게 센다는 뜻이 아니에요.',
    '사람이 돌멩이나 금을 하나씩 짝지어 세었다는 이야기는 여러 곳에 있지만, 이 화면은 실제 역사가 아니라 이해를 돕는 상황이에요.',
    '교육과정: 1학년 「9까지의 수」(수 세기·읽기·쓰기, 순서, 0, 크기 비교). 숫자 쓰기는 공책에 직접 해 주세요.',
  ],
});


/* 2학년 방(mflow-g2.js)도 같은 그림 도구를 써요 */
window.MFART = { tx, svg, acorn, pebble, squirrel };

/* =========================================================
   1-1-2 여러 가지 모양: 왜 모양에 이름이 필요할까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const floor = `<path d="M0 424 H800 V476 Q800 500 776 500 H24 Q0 500 0 476Z" fill="#e8c99a"/><path d="M0 424 H800" stroke="#b98d55" stroke-width="6"/>`;
  const shade = { red: ['#f4706b', '#d94a46', '#ffa39d', '#8f2523'], blue: ['#5aa7ee', '#3683cf', '#9ccbfa', '#1d5187'], green: ['#63c48a', '#3f9e66', '#a2e3bb', '#23613d'], yellow: ['#ffd25e', '#e5ad2c', '#ffe6a3', '#8d6710'] };
  // 상자 모양: 바닥 가운데 (x, y), 앞면 w×h, 깊이 d
  const box = (x, y, w, h_, c = 'blue', d = w * .26) => {
    const [f, s, t, l] = shade[c], x0 = x - w / 2, x1 = x + w / 2, a = `stroke="${l}" stroke-width="4" stroke-linejoin="round"`;
    return `<path d="M${x0} ${y - h_} L${x0 + d} ${y - h_ - d * .7} H${x1 + d} L${x1} ${y - h_}Z" fill="${t}" ${a}/><path d="M${x1} ${y - h_} L${x1 + d} ${y - h_ - d * .7} V${y - d * .7} L${x1} ${y}Z" fill="${s}" ${a}/><path d="M${x0} ${y - h_} H${x1} V${y} H${x0}Z" fill="${f}" ${a}/>`;
  };
  // 둥근기둥: 세운 것
  const cyl = (x, y, w, h_, c = 'green') => {
    const [f, , t, l] = shade[c], r = w / 2, e = r * .34, a = `stroke="${l}" stroke-width="4" stroke-linejoin="round"`;
    return `<path d="M${x - r} ${y - h_} V${y - e} C${x - r} ${y - e + e * 1.33} ${x + r} ${y - e + e * 1.33} ${x + r} ${y - e} V${y - h_}" fill="${f}" ${a}/><ellipse cx="${x}" cy="${y - h_}" rx="${r}" ry="${e}" fill="${t}" ${a}/><path d="M${x - r * .62} ${y - h_ + e + 12} V${y - e - 8}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/>`;
  };
  // 둥근기둥: 눕힌 것
  const cylLie = (x, y, len, w, c = 'green') => {
    const [f, , t, l] = shade[c], r = w / 2, e = r * .36, x0 = x - len / 2, x1 = x + len / 2, a = `stroke="${l}" stroke-width="4" stroke-linejoin="round"`;
    return `<path d="M${x0} ${y - w} H${x1} C${x1 + e * 1.33} ${y - w} ${x1 + e * 1.33} ${y} ${x1} ${y} H${x0}" fill="${f}" ${a}/><ellipse cx="${x0}" cy="${y - r}" rx="${e}" ry="${r}" fill="${t}" ${a}/><path d="M${x0 + e + 16} ${y - w * .74} H${x1 - 12}" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".45"/>`;
  };
  // 공: 가운데 (x, y - r)
  const ball = (x, y, r, c = 'red') => {
    const [f, s, t, l] = shade[c], id = 'bl' + (++uid);
    return `<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${t}"/><stop offset=".55" stop-color="${f}"/><stop offset="1" stop-color="${s}"/></radialGradient></defs><circle cx="${x}" cy="${y - r}" r="${r}" fill="url(#${id})" stroke="${l}" stroke-width="4"/><path d="M${x - r * .55} ${y - r * 1.3} C${x - r * .4} ${y - r * 1.62} ${x - r * .1} ${y - r * 1.74} ${x + r * .15} ${y - r * 1.7}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
  };
  const bear = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-46-34 C-70-40-70-74-46-74 C-32-74-24-66-22-56 C-10-61 10-61 22-56 C24-66 32-74 46-74 C70-74 70-40 46-34 C58-20 62 0 54 20 C44 46 22 56 0 56 C-22 56-44 46-54 20 C-62 0-58-20-46-34Z" fill="#a8703f" stroke="#5a371c" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-52-44 C-60-52-56-66-44-64 C-37-63-33-58-33-54 C-41-52-47-49-52-44Z M52-44 C60-52 56-66 44-64 C37-63 33-58 33-54 C41-52 47-49 52-44Z" fill="#e6b98c"/>
    <path d="M0 2 C20 2 32 14 30 27 C28 42 14 47 0 47 C-14 47-28 42-30 27 C-32 14-20 2 0 2Z" fill="#f0d2ac"/>
    <path d="M-10 13 C-6 8 6 8 10 13 C9 19 3 23 0 23 C-3 23-9 19-10 13Z" fill="#3a2414"/>
    <path d="M0 23 C0 30-5 34-12 32 M0 23 C0 30 5 34 12 32" fill="none" stroke="#3a2414" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-27-12 C-27-20-17-20-17-12 C-17-4-27-4-27-12Z M17-12 C17-20 27-20 27-12 C27-4 17-4 17-12Z" fill="#2b1a0e"/><path d="M-25-15 h.1 M19-15 h.1" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  // 움직임: dx,dy 만큼 옮기고 돌리기
  const move = (inner, values, dur = '1.1s', begin = '.4s') => `<g><animateTransform attributeName="transform" type="translate" values="${values}" dur="${dur}" begin="indefinite" fill="freeze"/>${inner}</g>`;

  const storyArt = () => svg(`${bg('#eaf6ff')}${floor}${bear(150, 340, 1.5)}
    ${box(420, 424, 110, 90, 'yellow')}${ball(430, 310, 52, 'red')}
    <g transform="rotate(34 560 250)">${box(560, 300, 100, 80, 'blue')}</g><g transform="rotate(-22 660 360)">${cyl(660, 420, 84, 108, 'green')}</g>
    <path d="M490 150 q28-20 56-8 M500 190 q34-8 58 14" fill="none" stroke="#7b8794" stroke-width="7" stroke-linecap="round"/>${tx(400, 70, '우르르! 탑이 또 무너졌어요', 40)}`, '곰이 쌓던 블록 탑이 무너지는 모습');
  const thinkArt = () => svg(`${bg('#fff8e8')}${floor}${bear(130, 340, 1.4)}
    ${box(330, 420, 110, 100, 'blue')}${ball(490, 420, 62, 'red')}${cyl(620, 420, 90, 130, 'green')}${ball(730, 420, 36, 'yellow')}
    ${tx(470, 110, '맨 아래에 무엇을 놓지?', 44)}`, '여러 가지 블록 앞에서 고민하는 곰');
  const rollArt = () => svg(`${bg('#fff8e8')}${floor}${move(ball(150, 424, 62, 'red'), '0 0;480 0', '1.6s')}<path d="M90 180 H470 M448 166 L470 180 L448 194" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${tx(280, 140, '살짝 밀면?', 44)}`, '공을 살짝 밀기');

  /* 예상: 공 위에 쌓기 / 상자 위에 쌓기 */
  const twoTowers = run => svg(`${bg('#eaf6ff')}${floor}
    ${run ? move(`${box(230, 260, 110, 80, 'yellow')}`, '0 0;0 0;-150 164', '1.3s') : box(230, 260, 110, 80, 'yellow')}
    ${run ? move(ball(230, 424, 82, 'red'), '0 0;0 0;130 0', '1.3s') : ball(230, 424, 82, 'red')}
    ${box(580, 424, 130, 90, 'blue')}${box(580, 334, 110, 80, 'yellow')}
    ${tx(230, 80, '가', 56)}${tx(590, 80, '나', 56)}`, '빨간 공 위에 쌓은 탑과 파란 상자 위에 쌓은 탑');
  const beforeTowers = () => svg(`${bg('#eaf6ff')}${floor}${ball(230, 424, 82, 'red')}${box(580, 424, 130, 90, 'blue')}
    <path d="M170 110 h120 M230 110 v90 M206 176 L230 200 L254 176 M520 110 h120 M580 110 v90 M556 176 L580 200 L604 176" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    ${tx(230, 80, '가', 56)}${tx(590, 80, '나', 56)}`, '빨간 공과 파란 상자 위에 블록 올리기 전');

  /* 방법 네 가지 */
  const stage = (inner, title, label) => svg(`${bg('#fff8e8')}${floor}${tx(400, 66, title, 40)}${inner}`, label);
  const PL = {
    color: { btn: '🎨 색깔 보고 고르기', name: '빨간색 고르기', ok: false, result: '무너졌어요', note: '빨간 공을 골랐더니 데굴데굴', art: () => stage(`${move(box(400, 290, 110, 80, 'yellow'), '0 0;0 0;-190 134', '1.3s')}${move(ball(400, 424, 66, 'red'), '0 0;0 0;220 0', '1.3s')}`, '빨간색을 골랐어요', '빨간 공 위에 놓은 블록이 떨어짐') },
    big: { btn: '📏 큰 것 고르기', name: '큰 것 고르기', ok: false, result: '무너졌어요', note: '아주 큰 공도 데굴데굴', art: () => stage(`${move(box(400, 214, 110, 80, 'yellow'), '0 0;0 0;-220 210', '1.3s')}${move(ball(400, 424, 104, 'blue'), '0 0;0 0;180 0', '1.3s')}`, '가장 큰 것을 골랐어요', '큰 공 위에 놓은 블록이 떨어짐') },
    can: { btn: '🥫 평평한 곳이 위아래로', name: '둥근기둥 세우기', ok: true, result: '잘 쌓였어요', note: '빨갛지도 크지도 않은데 안 무너져요', art: () => stage(`${cyl(400, 424, 130, 130, 'green')}${move(box(400, 294, 120, 80, 'yellow'), '0 -90;0 0', '.5s', '0s')}`, '평평한 곳이 위아래로 오게', '세운 둥근기둥 위에 블록이 잘 놓임') },
    box: { btn: '📦 평평한 곳이 많은 것', name: '상자 모양 놓기', ok: true, result: '잘 쌓였어요', note: '어느 평평한 곳을 아래로 해도 안 굴러요', art: () => stage(`${box(390, 424, 180, 110, 'blue')}${move(box(400, 314, 120, 80, 'yellow'), '0 -90;0 0', '.5s', '0s')}`, '상자 모양을 골랐어요', '상자 위에 블록이 잘 놓임') },
  };

  /* 개념 카드 */
  const mark = (x, y, s) => `<g><rect x="${x - 110}" y="${y - 30}" width="220" height="56" rx="18" fill="#fff" stroke="#f76b15" stroke-width="4"/>${tx(x, y + 9, s, 30, '#1d3b57', 'middle', false)}</g>`;
  function concept(i) {
    let s = bg('#fff8e8') + floor;
    if (i === 0) s += box(380, 390, 220, 170, 'blue') + tx(400, 70, '상자 모양', 52, '#c2410c') + mark(130, 250, '평평한 곳') + mark(670, 180, '뾰족한 곳') + `<path d="M240 250 H320 M560 190 L528 196" stroke="#f76b15" stroke-width="7" stroke-linecap="round"/><circle cx="518" cy="200" r="22" fill="none" stroke="#e5484d" stroke-width="7"/>`;
    else if (i === 1) s += cyl(240, 420, 180, 200, 'green') + cylLie(590, 420, 220, 130, 'green') + tx(400, 70, '둥근기둥 모양', 52, '#c2410c') + tx(240, 466, '세우면 쌓여요', 32) + tx(590, 466, '눕히면 굴러요', 32) + `<path d="M500 250 H680 M658 236 L680 250 L658 264" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (i === 2) s += ball(400, 420, 130, 'red') + tx(400, 70, '공 모양', 52, '#c2410c') + tx(400, 466, '온통 둥글어요 · 어디로든 굴러요', 32) + `<path d="M230 290 H130 M152 276 L130 290 L152 304 M570 290 H670 M648 276 L670 290 L648 304" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
    else s += box(130, 390, 90, 70, 'yellow') + box(290, 390, 80, 150, 'red') + box(470, 390, 150, 50, 'green') + box(660, 390, 110, 110, 'blue') + tx(400, 90, '색과 크기가 달라도', 40) + tx(400, 160, '모두 상자 모양', 52, '#c2410c');
    return svg(s, '모양의 특징을 보여 주는 그림');
  }

  const startMoves = env => $$('.mw-svg animateTransform', env.art).forEach(a => { try { a.beginElement(); } catch (e) { } });

  MFLOW.add({
    id: 'm112', icon: '📦', title: '왜 모양에 이름이 필요할까?',
    story: {
      art: storyArt,
      text: '{name}, <em>곰돌이</em>가 블록으로 높은 탑을 쌓고 있어요. 그런데 쌓기만 하면 <em>우르르</em> 무너져요!',
      sub: '맨 아래에 무엇을 놓아야 할까요?',
    },
    think: { art: thinkArt, q: '내가 곰돌이라면 맨 아래 블록을 <em>무엇을 보고</em> 고를까?', sub: '맞고 틀린 것은 없어요.', picks: ['색깔을 보고', '크기를 보고', '생긴 모양을 보고', '잘 모르겠어요'] },
    know(env) {
      env.art_(rollArt());
      const go_ = () => env.ask('roll', '바닥에 둔 <em>공</em>을 살짝 밀면 어떻게 될까?', ['데굴데굴 굴러가요', '그 자리에 딱 서 있어요'], '데굴데굴 굴러가요',
        ['공놀이할 때 공이 어떻게 움직였는지 떠올려 봐요.'], '맞아요! 공은 <em>데굴데굴</em> 잘 굴러가요.', () => { startMoves(env); env.ready(); });
      go_();
    },
    predict(env) {
      const st = env.st, P = st.pred;
      if (P.done) { env.art_(twoTowers(true)); startMoves(env); env.say('<em>가</em>는 굴러서 무너지고, <em>나</em>는 그대로예요.'); env.ready('방법 찾아보기 ▶'); return; }
      env.art_(beforeTowers());
      env.say('노란 블록을 <em>빨간 공(가)</em>과 <em>파란 상자(나)</em> 위에 올릴 거예요. 어느 탑이 안 무너질까?', '먼저 예상해 봐요.');
      const box_ = env.opts('c2'); let why = null, go_ = null;
      ['가 (빨간 공)', '나 (파란 상자)'].forEach(o => {
        const b = env.opt(box_, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box_).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 생각해요?</div>');
          why = env.opts();
          ['평평해서', '색이 예뻐서', '둥글어서', '그냥 그럴 것 같아서'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🧱 올려 보기'); env.reveal(go_);
              go_.onclick = () => {
                P.done = 1; env.keep(); env.panel.innerHTML = ''; env.art_(twoTowers(true)); startMoves(env); SFX.tap();
                env.later(() => { env.say('<em>가</em>는 공이 굴러서 무너졌어요. <em>나</em>는 그대로예요!', P.pick === '나 (파란 상자)' ? '예상이 맞았어요. 왜 그랬을까요?' : '예상과 달랐네요! 왜 그랬을까요?'); env.ready('방법 찾아보기 ▶'); }, 1600);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(thinkArt());
      const head = env.say('곰돌이에게 고르는 법을 알려 줘요. <em>네 가지</em>를 모두 해 봐요.');
      const box_ = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>잘 쌓인 두 방법</em>은 무엇이 같았을까?', ['맨 아래 블록의 위아래가 평평했어요', '맨 아래 블록이 빨간색이었어요', '맨 아래 블록이 가장 컸어요'], '맨 아래 블록의 위아래가 평평했어요',
          ['색깔과 크기는 서로 달랐어요. 바닥에 닿는 곳을 봐요.'],
          '발견했어요! 색깔도 크기도 아니고 <em>생긴 모양</em>이 중요해요. 모양에 <em>이름</em>을 붙이면 “상자 모양 주세요!” 하고 말할 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box_, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art()); startMoves(env);
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explainArt: () => svg(`${bg('#eaf6ff')}${floor}${box(390, 424, 180, 110, 'blue')}${box(400, 314, 120, 80, 'yellow')}`, '상자 위에 쌓은 블록'),
    concept,
    cards: [
      { t: '<em>상자 모양</em>은 평평한 곳과 뾰족한 곳이 있어요. 잘 쌓이고 잘 안 굴러가요.' },
      { t: '<em>둥근기둥 모양</em>은 평평한 곳과 둥근 곳이 있어요. 세우면 쌓이고, 눕히면 굴러가요.' },
      { t: '<em>공 모양</em>은 온통 둥글어요. 어느 쪽으로든 잘 굴러가요.' },
      { t: '색깔이나 크기가 달라도 <em>생긴 모양</em>이 같으면 같은 이름으로 불러요.' },
    ],
    practice: [u => u.gen(1, 0), u => u.gen(1, 1), u => u.gen(2, 2), u => u.boss(1)],
    now: { art: thinkArt, q: '이제 곰돌이에게 알려 줘요. 맨 아래 블록은 <em>무엇을 보고</em> 골라야 할까?', sub: '그 까닭도 말해 봐요.', picks: ['색깔을 보고', '크기를 보고', '평평한 곳이 있는 모양을 보고', '아직 잘 모르겠어요'] },
    wonder: ['공 위에 쌓을 수 있는 방법은 없을까?', '바퀴는 왜 둥글까?', '모양이 또 있을까?', '지금은 없어요'],
    names: { roll: '공 굴리기', same: '잘 쌓인 방법의 같은 점' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>어느 탑이 안 무너질까: 예상 「${esc(P.pick)}」(${esc(P.why)}) → 결과 「나 (파란 상자)」</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 눈을 감고 물건을 만져서 상자·둥근기둥·공 모양 맞히기',
      '집에서: 부엌에서 둥근기둥 모양 세 개 찾기, 세워 보고 눕혀 굴려 보기',
      '“바퀴가 상자 모양이면 어떻게 될까?”',
    ],
    notes: [
      '무너지는 움직임은 이해를 돕는 그림이에요. 실제로는 놓는 자리와 무게에 따라 다르게 움직일 수 있어요.',
      '교육과정: 1학년 「여러 가지 모양」(상자·둥근기둥·공 모양 찾기, 쌓고 굴리며 특징 알기). 면·모서리·꼭짓점 같은 말은 나중 학년에서 배워요.',
    ],
  });
}


/* =========================================================
   1-1-3 덧셈과 뺄셈: 왜 식이 필요할까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const pond = `${bg('#eaf6ff')}<path d="M30 268 C60 176 250 150 420 168 C620 150 778 200 772 300 C790 420 640 482 410 468 C190 486 20 420 30 268Z" fill="#9ed8f0" stroke="#4aa8cf" stroke-width="6"/><path d="M110 250 q30-12 60 0 M620 430 q30-12 60 0 M560 210 q26-10 52 0" fill="none" stroke="#e8f8ff" stroke-width="7" stroke-linecap="round"/>`;
  const pad = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10-4 L76-14 C80 14 44 30 0 30 C-48 30-82 14-80-4 C-78-24-44-32 0-32 C30-32 54-28 66-22Z" fill="#6cbb55" stroke="#3b7d30" stroke-width="4" stroke-linejoin="round"/><path d="M8-3 L-60-10 M8-3 L-46 16 M8-3 L4-28 M8-3 L40 20" stroke="#3b7d30" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>`;
  /* 개구리: 발바닥 y=0, 가운데 x=0, 키 약 100 */
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-30-30 C-62-36-66-8-44-4 L-58 2 C-62 6-58 10-52 8 L-44 6 L-46 12 C-44 17-39 15-36 10 L-30 4 C-22-4-20-20-30-30Z M30-30 C62-36 66-8 44-4 L58 2 C62 6 58 10 52 8 L44 6 L46 12 C44 17 39 15 36 10 L30 4 C22-4 20-20 30-30Z" fill="#4f9f3a" stroke="#2c611f" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M-34-52 C-52-60-52-90-30-92 C-16-94-8-84-8-78 C-2-80 2-80 8-78 C8-84 16-94 30-92 C52-90 52-60 34-52 C44-40 42-14 28-4 C14 4-14 4-28-4 C-42-14-44-40-34-52Z" fill="#6cc24a" stroke="#2c611f" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-22-36 C-12-46 12-46 22-36 C26-20 16-6 0-5 C-16-6-26-20-22-36Z" fill="#d9f2a8"/>
    <path d="M-16-22 C-18-12-18-4-24 2 L-30 6 C-32 10-28 12-24 10 L-18 7 L-19 12 C-17 16-13 14-12 10 L-9 3 C-7-8-9-16-16-22Z M16-22 C18-12 18-4 24 2 L30 6 C32 10 28 12 24 10 L18 7 L19 12 C17 16 13 14 12 10 L9 3 C7-8 9-16 16-22Z" fill="#6cc24a" stroke="#2c611f" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M-38-76 C-38-90-18-90-18-76 C-18-64-38-64-38-76Z M18-76 C18-90 38-90 38-76 C38-64 18-64 18-76Z" fill="#fff" stroke="#2c611f" stroke-width="3"/>
    <path d="M-32-75 C-32-83-23-83-23-75 C-23-68-32-68-32-75Z M23-75 C23-83 32-83 32-75 C32-68 23-68 23-75Z" fill="#14240f"/>
    <path d="M-24-52 C-12-42 12-42 24-52" fill="none" stroke="#2c611f" stroke-width="4" stroke-linecap="round"/>
    <path d="M-38-55 C-38-60-28-60-28-55 C-28-50-38-50-38-55Z M28-55 C28-60 38-60 38-55 C38-50 28-50 28-55Z" fill="#ff9d8a" opacity=".75"/></g>`;
  const SEAT = [[150, 300], [330, 262], [520, 296], [250, 410], [440, 404], [640, 392], [670, 252]];
  const frogsAt = (from, to, sc = 1) => SEAT.slice(from, to).map(([x, y]) => pad(x, y, sc) + frog(x, y - 4, sc)).join('');
  const jumpIn = (from, to) => SEAT.slice(from, to).map(([x, y], i) => `<g transform="translate(330 -300)"><animateTransform attributeName="transform" type="translate" values="330 -300;90 -110;0 0" dur="${.8 + i * .35}s" begin="indefinite" fill="freeze"/>${frog(x, y - 4)}</g>`).join('');
  const startMoves = env => $$('.mw-svg animateTransform', env.art).forEach(a => { try { a.beginElement(); } catch (e) { } });
  const count = (n, x, y, fill = '#1d3b57') => `<rect x="${x - 60}" y="${y - 40}" width="120" height="58" rx="18" fill="#fff" stroke="${fill}" stroke-width="4"/>${tx(x, y + 4, n, 36, fill, 'middle', false)}`;

  const storyArt = () => svg(`${pond}${frogsAt(0, 3)}${SEAT.slice(3, 5).map(([x, y]) => pad(x, y)).join('')}${tx(560, 110, '퐁! 퐁!', 52, '#0b63c5')}<path d="M520 130 C480 160 460 200 452 250 M640 130 C650 180 640 230 620 270" fill="none" stroke="#2a8fd8" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`, '연잎 위의 개구리 세 마리와 무언가 뛰어드는 소리');
  const thinkArt = () => svg(`${pond}${frogsAt(0, 5)}${tx(400, 84, '무슨 일이 있었지?', 44)}`, '연잎 위의 개구리들');
  const knowArt = () => svg(`${pond}${frogsAt(0, 3)}`, '연잎 위의 개구리');
  const beforeArt = () => svg(`${pond}${frogsAt(0, 3)}${SEAT.slice(3, 5).map(([x, y]) => pad(x, y)).join('')}${tx(400, 80, '2마리가 더 온대요', 44)}`, '개구리 세 마리와 빈 연잎 두 장');
  const jumpArt = () => svg(`${pond}${frogsAt(0, 3)}${SEAT.slice(3, 5).map(([x, y]) => pad(x, y)).join('')}${jumpIn(3, 5)}`, '개구리 두 마리가 더 뛰어들어요');

  /* 방법 네 가지 */
  const sheet = (inner, label) => svg(`${bg('#fff8e8')}${inner}`, label);
  const mini = (cx, n, cross = 0) => { const sp = [[-52, 0], [0, -6], [52, 0], [-28, 76], [28, 76]]; return `<rect x="${cx - 108}" y="130" width="216" height="230" rx="22" fill="#eaf6ff" stroke="#4aa8cf" stroke-width="4"/>${sp.slice(0, n).map(([x, y], i) => frog(cx + x, 240 + y, .5) + (i >= n - cross ? `<path d="M${cx + x + 8} ${240 + y - 66} l30 -26 M${cx + x + 16} ${240 + y - 94} l24 0 l-2 24" fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : '')).join('')}`; };
  const PL = {
    now: { btn: '📣 “지금 5마리!”', name: '“5마리!”만 말하기', ok: false, result: '무슨 일인지 몰라요', note: '더 왔는지 갔는지 알 수 없어요', art: () => sheet(`${frog(190, 360, 1.5)}${bubble(470, 190, 300, 110, '지금 5마리!')}${tx(560, 370, '할머니: 늘었니? 줄었니?', 34)}`, '지금 마릿수만 말하기') },
    pic: { btn: '🖼️ 지금 모습 그림 한 장', name: '그림 한 장', ok: false, result: '무슨 일인지 몰라요', note: '처음에 몇 마리였는지 없어요', art: () => sheet(`${mini(400, 5)}${tx(400, 90, '지금 모습 한 장', 40)}${tx(400, 430, '처음엔 몇 마리였지?', 36)}`, '지금 모습만 그린 그림') },
    three: { btn: '🎬 그림 세 장 그리기', name: '그림 세 장', ok: true, result: '알 수 있어요', note: '처음 · 무슨 일 · 지금. 그런데 오래 걸려요', art: () => sheet(`${mini(146, 3)}${mini(400, 2)}${mini(654, 5)}${tx(146, 100, '처음', 40)}${tx(400, 100, '더 온 개구리', 36)}${tx(654, 100, '지금', 40)}${tx(400, 440, '다 알 수 있지만 오래 걸려요', 34)}`, '처음, 온 개구리, 지금을 그린 세 장') },
    sign: { btn: '✏️ 3 + 2 = 5 쓰기', name: '3 + 2 = 5', ok: true, result: '알 수 있어요', note: '처음 · 무슨 일 · 지금이 한 줄에', art: () => sheet(`${tx(400, 250, '3 + 2 = 5', 130, '#c2410c')}${tx(172, 360, '처음', 36)}${tx(336, 360, '2마리 더', 36)}${tx(628, 360, '지금', 36)}<path d="M172 320 V288 M336 320 V288 M628 320 V288" stroke="#2a8fd8" stroke-width="6" stroke-linecap="round"/>`, '삼 더하기 이는 오') },
  };

  /* 개념 카드 */
  const big = (y, s) => tx(400, y, s, 84, '#c2410c');
  function concept(i) {
    let s = bg('#fff8e8');
    const row = (n, y, fade = 0, plus = 0) => Array.from({ length: n }, (_, k) => { const x = 400 - (n - 1) * 55 + k * 110, g = plus && k >= n - plus; return `${g ? `<rect x="${x - 50}" y="${y - 104}" width="100" height="124" rx="18" fill="#ffe1b8" stroke="#f76b15" stroke-width="5"/>` : ''}<g opacity="${fade && k >= n - fade ? .35 : 1}">${frog(x, y, .9)}</g>${fade && k >= n - fade ? `<path d="M${x - 34} ${y - 84} l68 68 M${x + 34} ${y - 84} l-68 68" stroke="#e5484d" stroke-width="9" stroke-linecap="round"/>` : ''}`; }).join('');
    if (i === 0) s += tx(400, 70, '더 오면: 더하기 +', 44) + row(5, 240, 0, 2) + big(370, '3 + 2 = 5') + tx(400, 450, '3 더하기 2는 5', 38, '#51708f');
    else if (i === 1) s += tx(400, 70, '가 버리면: 빼기 −', 44) + row(5, 240, 2) + big(370, '5 − 2 = 3') + tx(400, 450, '5 빼기 2는 3', 38, '#51708f');
    else if (i === 2) s += tx(400, 70, '= 양쪽의 수가 같다', 44) + [75, 131, 187, 257, 313].map(x => frog(x, 270, .52)).join('') + tx(400, 278, '=', 90, '#c2410c') + [487, 543, 599, 655, 711].map(x => frog(x, 270, .52)).join('') + big(400, '3 + 2 = 5');
    else if (i === 3) s += tx(400, 70, '가르고 모으기', 44) + row(5, 190) + `<path d="M330 220 L240 300 M470 220 L560 300" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round"/>` + [0, 1, 2].map(k => frog(150 + k * 80, 400, .7)).join('') + [0, 1].map(k => frog(540 + k * 80, 400, .7)).join('') + tx(230, 462, '3', 52, '#c2410c') + tx(580, 462, '2', 52, '#c2410c');
    else s += tx(400, 80, '아무도 안 오고 안 가면', 40) + row(3, 250) + big(380, '3 + 0 = 3') + tx(400, 460, '3 − 0 = 3', 52, '#c2410c');
    return svg(s, '더하기와 빼기를 보여 주는 그림');
  }

  MFLOW.add({
    id: 'm113', icon: '➕', title: '왜 식이 필요할까?',
    story: {
      art: storyArt,
      text: '{name}, 연못에 <em>개구리들</em>이 있었어요. 그런데 “퐁! 퐁!” 소리가 나더니 개구리가 달라졌대요.',
      sub: '멀리 사는 할머니 개구리가 무슨 일인지 궁금해해요.',
    },
    think: { art: storyArt, q: '할머니에게 연못에서 <em>무슨 일</em>이 있었는지 어떻게 알려 줄까?', sub: '맞고 틀린 것은 없어요.', picks: ['“지금 이만큼!” 하고 말해요', '“몇 마리가 더 왔어!” 하고 말해요', '그림을 그려 보내요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>처음</em> 연잎 위에 있던 개구리는 몇 마리일까?', ['2마리', '3마리', '4마리'], '3마리', ['하나씩 짚으며 세어 봐요.'], '맞아요! 처음 개구리는 <em>3마리</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      if (P.done) { env.art_(thinkArt()); env.say('2마리가 더 와서 <em>5마리</em>가 되었어요.'); env.ready('알려 주는 방법 찾기 ▶'); return; }
      env.art_(beforeArt());
      env.say('<em>2마리</em>가 더 뛰어올 거예요. 그러면 모두 몇 마리가 될까?', '먼저 예상해 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['4마리', '5마리', '6마리', '잘 모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">어떻게 알았어요?</div>'); why = env.opts();
          ['3에서 이어 셌어요: 넷, 다섯', '처음부터 다 셌어요', '손가락으로 해 봤어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🐸 뛰어오는 것 보기'); env.reveal(go_);
              go_.onclick = () => {
                env.panel.innerHTML = ''; env.art_(jumpArt()); startMoves(env); SFX.pop();
                env.later(() => { P.done = 1; env.keep(); env.say('하나씩 세어 보면 <em>5마리</em>예요!', P.pick === '5마리' ? '예상이 맞았어요.' : '예상이랑 견주어 봐요.'); env.ready('알려 주는 방법 찾기 ▶'); }, 1500);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(thinkArt());
      const head = env.say('할머니에게 알려 주는 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>할머니가 알 수 있었던 두 방법</em>은 무엇을 알려 주었을까?', ['처음 수, 무슨 일, 지금 수', '지금 수 하나만', '개구리의 색깔'], '처음 수, 무슨 일, 지금 수',
          ['그림 세 장에는 무엇무엇이 있었나요?'],
          '발견했어요! <em>3 + 2 = 5</em> 같은 <em>식</em>은 “3마리였는데 2마리가 더 와서 5마리” 이야기를 <em>짧게 쓴 것</em>이에요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explainArt: () => thinkArt(),
    concept,
    cards: [
      { t: '더 오거나 모으면 <em>더하기 +</em> 를 써요. 3 + 2 = 5', say: '더 오거나 모으면 더하기를 써요. 삼 더하기 이는 오.' },
      { t: '가거나 덜어 내면 <em>빼기 −</em> 를 써요. 5 − 2 = 3', say: '가거나 덜어 내면 빼기를 써요. 오 빼기 이는 삼.' },
      { t: '<em>=</em> 는 양쪽의 수가 <em>같다</em>는 표시예요.', say: '이 표시는 양쪽의 수가 같다는 뜻이에요.' },
      { t: '5는 3과 2로 <em>가를</em> 수 있고, 3과 2를 <em>모으면</em> 5가 돼요.' },
      { t: '<em>0</em>을 더하거나 빼면 수가 그대로예요.', say: '영을 더하거나 빼면 수가 그대로예요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: thinkArt, q: '이제 할머니에게 “3마리였는데 2마리가 더 왔다”를 <em>어떻게</em> 알려 줄까?', sub: '그 방법이 좋은 까닭도 말해 봐요.', picks: ['“지금 5마리!” 하고 말해요', '3 + 2 = 5 하고 써서 알려요', '그림을 그려 보내요', '아직 잘 모르겠어요'] },
    wonder: ['아주 큰 수도 더할 수 있을까?', '+ 와 − 모양은 누가 정했을까?', '더하고 빼는 일이 또 어디에 있을까?', '지금은 없어요'],
    names: { count: '처음 개구리 세기', same: '식이 알려 주는 것' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>3마리에 2마리가 더 오면: 예상 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“2 + 3 = 5 로 연못 이야기 말고 다른 이야기를 만들어 볼래?”',
      '집에서: 귤을 놓고 먹거나 더하면서 로희가 식을 쓰기',
      '“5 − 2 = 3 은 무슨 일이 있었던 걸까?”',
    ],
    notes: [
      '개구리 수와 소리는 이야기예요.',
      '+, −, = 를 누가 처음 썼는지는 이 화면에서 다루지 않아요.',
      '교육과정: 1학년 1학기 「덧셈과 뺄셈」(9까지 모으기·가르기, 0, 덧셈식·뺄셈식). “= 는 같습니다” 읽기를 함께 연습해 주세요.',
    ],
  });
}


/* =========================================================
   1-1-4 비교하기: 눈으로만 봐도 알까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const table = `${bg('#fff8e8')}<path d="M0 392 H800 V476 C800 490 790 500 776 500 H24 C10 500 0 490 0 476Z" fill="#e8c48f"/><path d="M0 392 H800" stroke="#c79a5c" stroke-width="7"/><path d="M60 440 q90-10 180 0 M420 466 q100-10 210 0" fill="none" stroke="#d6ab70" stroke-width="5" stroke-linecap="round"/>`;
  /* 연필: 왼쪽 끝(지우개) x, 가운데 y, 길이 len (뾰족한 끝은 x+len) */
  const pencil = (x, y, len, c = '#ffcf4a', d = '#d99a12') => `<g transform="translate(${x} ${y})">
    <path d="M14-23 H34 V23 H14 C4 23 0 14 0 0 C0-14 4-23 14-23Z" fill="#ff9fb0" stroke="#a24257" stroke-width="4" stroke-linejoin="round"/>
    <path d="M34-24 H62 V24 H34Z" fill="#cdd6df" stroke="#66747f" stroke-width="4" stroke-linejoin="round"/><path d="M44-24 V24 M53-24 V24" stroke="#8d9aa6" stroke-width="3"/>
    <path d="M62-23 H${len - 52} V23 H62Z" fill="${c}" stroke="${d}" stroke-width="4" stroke-linejoin="round"/><path d="M62-8 H${len - 52} M62 8 H${len - 52}" stroke="${d}" stroke-width="2.5" opacity=".7"/>
    <path d="M${len - 52}-23 L${len} 0 L${len - 52} 23 C${len - 46} 15 ${len - 46} 8 ${len - 52} 8 C${len - 46} 2 ${len - 46}-2 ${len - 52}-8 C${len - 46}-10 ${len - 46}-16 ${len - 52}-23Z" fill="#f4d3a3" stroke="#a8773d" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M${len - 18}-8 L${len} 0 L${len - 18} 8Z" fill="#39434d"/></g>`;
  const red = ['#ff8a7a', '#c84536'], blue = ['#7cc4f5', '#2b78b5'], green = ['#8fd673', '#3e8b2c'];
  const tag = (x, y, s, fill = '#1d3b57') => `<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="${fill}" stroke-width="5"/>${tx(x, y + 13, s, 36, fill, 'middle', false)}`;
  const startLine = (x, y1, y2) => `<path d="M${x} ${y1} V${y2}" stroke="#e5484d" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>`;

  /* 베개: 가운데 x, 바닥 y, 너비 260 · 높이 150 */
  const pillow = (x, y) => `<g transform="translate(${x} ${y})">
    <path d="M-128-138 C-96-150-60-130 0-134 C60-130 96-150 128-138 C138-132 114-108 116-75 C114-42 138-18 128-10 C96 4 60-12 0-8 C-60-12-96 4-128-10 C-138-18-114-42-116-75 C-114-108-138-132-128-138Z" fill="#cfe6ff" stroke="#4d7fb3" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-66-128 C-74-92-74-52-66-16 M0-131 C-6-92-6-52 0-12 M66-128 C74-92 74-52 66-16" fill="none" stroke="#9cc6f0" stroke-width="9" stroke-linecap="round"/>
    <path d="M-104-124 C-90-126-78-122-70-120" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;
  /* 수박: 가운데 x, 바닥 y, 지름 130 */
  const melon = (x, y) => `<g transform="translate(${x} ${y - 65})">
    <path d="M0-65 C40-65 68-36 68 0 C68 38 38 65 0 65 C-38 65-68 38-68 0 C-68-36-40-65 0-65Z" fill="#4fae46" stroke="#1f5f22" stroke-width="5"/>
    <path d="M0-62 C-10-40 8-20-4 0 C8 22-10 42 0 62 M-30-55 C-48-36-32-18-46 0 C-32 20-48 38-30 55 M30-55 C48-36 32-18 46 0 C32 20 48 38 30 55" fill="none" stroke="#216b27" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-40-38 C-32-48-22-53-14-55" fill="none" stroke="#c9f0b8" stroke-width="7" stroke-linecap="round"/>
    <path d="M0-65 C0-76 8-80 16-78" fill="none" stroke="#5a7a2a" stroke-width="7" stroke-linecap="round"/></g>`;
  const floor = (y = 420) => `<path d="M24 ${y} H776" stroke="#c79a5c" stroke-width="8" stroke-linecap="round"/>`;
  const two = () => `${floor()}${pillow(250, 416)}${melon(570, 416)}`;
  /* 시소: 받침점에서 두 물건까지 거리가 같다. 오른쪽(수박)이 내려간다 */
  const seesaw = () => `<path d="M24 470 H776" stroke="#5aa84f" stroke-width="10" stroke-linecap="round"/><path d="M356 466 L400 372 L444 466Z" fill="#6b7280" stroke="#4b5563" stroke-width="5" stroke-linejoin="round"/>
    <g transform="rotate(10 400 362)"><path d="M62 352 H738 C748 352 748 372 738 372 H62 C52 372 52 352 62 352Z" fill="#b45309" stroke="#7c3a05" stroke-width="4"/>${pillow(195, 361)}${melon(605, 351)}</g><circle cx="400" cy="362" r="10" fill="#374151"/>`;

  const storyArt = () => svg(`${bg('#fff8e8')}<g transform="rotate(-14 240 120)">${pencil(50, 120, 380, ...red)}</g><g transform="rotate(16 560 190)">${pencil(360, 190, 390, ...blue)}</g>${floor(478)}${squirrel(190, 478, .92, false, false)}${squirrel(610, 478, .8, true, false)}${tx(400, 300, '내 거!', 40, '#c22a30')}`, '다람이와 동생이 삐뚤게 놓인 연필을 서로 더 길다고 해요');
  const knowArt = () => svg(`${table}${startLine(100, 90, 370)}${pencil(100, 160, 500, ...red)}${pencil(100, 300, 320, ...blue)}${tag(52, 160, '가')}${tag(52, 300, '나')}`, '왼쪽 끝을 맞춘 연필 두 자루');
  /* 예상: 오른쪽 끝은 나가 더 나가 있지만 길이는 가가 길다 */
  const looseArt = (move = '') => svg(`${table}${pencil(80, 160, 500, ...red)}<g transform="translate(${move === 'done' ? -170 : 0} 0)">${move === 'anim' ? '<animateTransform attributeName="transform" type="translate" values="0 0;-170 0" dur="1.1s" begin="indefinite" fill="freeze"/>' : ''}${pencil(250, 300, 420, ...blue)}${tag(212, 300, '나', '#2b78b5')}</g>${tag(42, 160, '가', '#c84536')}${move ? startLine(80, 90, 370) : ''}`, move ? '왼쪽 끝을 맞춘 연필 두 자루' : '끝이 맞지 않게 놓인 연필 두 자루');
  const startMoves = env => $$('.mw-svg animateTransform', env.art).forEach(a => { try { a.beginElement(); } catch (e) { } });

  const weighArt = () => svg(`${bg('#eaf6ff')}${two()}`, '커다란 베개와 수박');
  const scene = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    eye: { btn: '👀 크기 보기', name: '눈으로 크기 보기', ok: false, result: '잘못 알 수 있어요', note: '커 보여도 가벼울 수 있어요', art: () => scene(`${two()}${tx(400, 90, '베개가 더 커 보여요', 42)}${tx(400, 160, '그럼 더 무거울까?', 38, '#51708f')}`, '눈으로 크기를 보면 베개가 더 커요') },
    tall: { btn: '📏 높이 재기', name: '높이 재어 보기', ok: false, result: '무게는 몰라요', note: '높이는 크기를 알려 줄 뿐이에요', art: () => scene(`${two()}<path d="M84 272 H446 M476 286 H664" stroke="#2a8fd8" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>${tx(400, 100, '베개가 조금 더 높아요', 42)}${tx(400, 170, '무게도 알 수 있을까?', 38, '#51708f')}`, '베개와 수박의 높이를 재어요') },
    band: { btn: '🪢 고무줄에 매달기', name: '고무줄에 매달기', ok: true, result: '알 수 있어요', note: '더 많이 늘어난 쪽이 더 무거워요', art: () => scene(`<path d="M60 46 H740" stroke="#8a5a2b" stroke-width="22" stroke-linecap="round"/><path d="M236 52 C224 80 248 96 236 124 M264 52 C276 80 252 96 264 124" fill="none" stroke="#e5678a" stroke-width="9" stroke-linecap="round"/><path d="M556 52 C548 120 566 170 556 240 M584 52 C592 120 574 170 584 240" fill="none" stroke="#e5678a" stroke-width="6" stroke-linecap="round"/><path d="M250 122 L140 168 M250 122 L360 168 M570 238 L522 300 M570 238 L618 300" stroke="#8d7a5c" stroke-width="6" stroke-linecap="round"/>${pillow(250, 304)}${melon(570, 416)}${tx(250, 380, '조금 늘어남', 34)}${tx(570, 468, '많이 늘어남', 34, '#c2410c')}`, '똑같은 고무줄에 매달면 수박 쪽이 더 많이 늘어나요') },
    seesaw: { btn: '⚖️ 시소에 올리기', name: '시소에 올리기', ok: true, result: '알 수 있어요', note: '내려간 쪽이 더 무거워요', art: () => scene(`${seesaw()}${tx(400, 80, '수박 쪽이 내려갔어요!', 44, '#c2410c')}`, '시소에 올리면 수박 쪽이 내려가요') },
  };

  /* 개념 카드 */
  const water = (x, y, w, h_, level) => `<path d="M${x} ${y - h_ * level} H${x + w} V${y - 12} C${x + w} ${y - 4} ${x + w - 4} ${y} ${x + w - 12} ${y} H${x + 12} C${x + 4} ${y} ${x} ${y - 4} ${x} ${y - 12}Z" fill="#6cb8ee"/><path d="M${x} ${y - h_} V${y - 12} C${x} ${y - 4} ${x + 4} ${y} ${x + 12} ${y} H${x + w - 12} C${x + w - 4} ${y} ${x + w} ${y - 4} ${x + w} ${y - 12} V${y - h_}" fill="none" stroke="#5a7a94" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 60, '길이: 한쪽 끝을 맞춰요', 44) + startLine(100, 100, 390) + pencil(100, 180, 520, ...red) + pencil(100, 310, 330, ...blue) + tx(690, 140, '더 길다', 38, '#c2410c') + tx(520, 366, '더 짧다', 38, '#2b78b5');
    else if (i === 1) s += seesaw() + tx(400, 56, '무게: 올리거나 매달아 봐요', 42) + tx(165, 150, '더 가볍다', 38, '#2b78b5') + tx(668, 214, '더 무겁다', 38, '#c2410c');
    else if (i === 2) s += tx(400, 60, '넓이: 겹쳐 봐요', 44) + `<rect x="220" y="110" width="360" height="270" rx="12" fill="#ffd3e2" stroke="#c4487a" stroke-width="6"/><rect x="220" y="110" width="230" height="180" rx="12" fill="#bfe3ff" stroke="#2b78b5" stroke-width="6"/>` + tx(335, 212, '더 좁다', 36, '#2b78b5') + tx(400, 344, '남는 곳이 있다: 더 넓다', 34, '#a3245a') + tx(400, 450, '끝을 맞춰 겹쳐요', 36, '#51708f');
    else if (i === 3) s += tx(400, 60, '담는 양: 옮겨 담아 봐요', 44) + water(80, 390, 110, 190, .04) + water(560, 390, 170, 230, .5) + `<path d="M140 160 C240 80 500 76 610 140" fill="none" stroke="#2a8fd8" stroke-width="9" stroke-linecap="round"/><path d="M588 108 L616 144 L570 150" fill="none" stroke="#2a8fd8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` + tag(135, 446, '가') + tag(645, 446, '나') + tx(375, 228, '가의 물을 다 부어도', 30, '#51708f') + tx(375, 276, '나에 자리가 남으면', 30, '#51708f') + tx(375, 334, '나가 더 많이 담아요', 32, '#c2410c');
    else s += tx(400, 60, '셋을 견줄 때: 가장', 44) + startLine(90, 100, 420) + pencil(90, 160, 540, ...red) + pencil(90, 265, 400, ...green) + pencil(90, 370, 260, ...blue) + tx(706, 130, '가장', 34, '#c2410c') + tx(706, 176, '길다', 34, '#c2410c') + tx(450, 384, '가장 짧다', 36, '#2b78b5');
    return svg(s, '여러 가지를 견주는 방법 그림');
  }

  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mw-seew{gap:10px;padding-bottom:6px}.mw-art .mw-seew .ssw{width:min(100cqw,108cqh,640px)}.mw-art .mw-seew .sci-seesaw{width:100%}.mw-art .mw-seew .mpair{margin-top:4px}.mw-art .mw-seew .mpair{flex-wrap:nowrap;gap:5px}.mw-art .mw-seew .mpair button{font-size:clamp(14px,2.8cqw,19px);padding:6px 8px;white-space:nowrap}.mw-art .mw-seew .mpair button svg{max-width:8cqw;height:auto}.mw-res.mw-seeline{font-size:clamp(17px,2.4vmin,21px);padding:8px 10px}.mw-art .mw-seew .mw-pick{aspect-ratio:360/230;display:grid;place-items:center;text-align:center;background:#eaf6ff;border-radius:18px;font-size:clamp(18px,4.6cqh,28px);padding:12px}` }));

  /* 직접 해 보기: 세 짝을 시소에 올리고, 결과를 아래에 쌓아 견준다 */
  function explore() {
    const pairs = [['elephant', 'mouse'], ['watermelon', 'cherry'], ['stone', 'feather']], done = new Set(); let tk = 0;
    const el = h(`<div class="sci-seewrap mw-seew"><div class="ssw"><div class="mw-pick">아래에서 짝을 하나 골라<br>시소에 올려요</div></div><div class="mpair"></div></div>`);
    const anim = (L, R) => { const tg = seeTilt(L, R), t0 = performance.now(), my = ++tk, box = $('.ssw', el); box.innerHTML = seesawSVG(L, R, 0); const f = now => { if (my !== tk) return; const k = Math.max(0, Math.min(1, (now - t0 - 350) / 800)), e = 1 - Math.pow(1 - k, 3); box.innerHTML = seesawSVG(L, R, tg * e); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const stack = h('<div class="mw-opts"></div>');
    const show = () => {
      $('.mpair', el).innerHTML = pairs.map((p, i) => `<button data-i="${i}" class="${done.has(i) ? 'done' : ''}">${icoSVG(p[0], 24)} 와 ${icoSVG(p[1], 24)}</button>`).join('');
      $$('.mpair button', el).forEach(b => b.onclick = () => {
        const i = +b.dataset.i, p = pairs[i], first = !done.has(i); anim(p[0], p[1]); SFX.pop(); done.add(i); show();
        const panel = $('#gbody .mw-panel');
        if (panel && !stack.isConnected) panel.appendChild(stack);
        if (first) setTimeout(() => { const line = h(`<div class="mw-res mw-seeline">${OB_NAME[p[0]]} ⬇️ <b>더 무겁다</b> · ${OB_NAME[p[1]]} ⬆️ 더 가볍다</div>`); stack.appendChild(line); try { line.scrollIntoView({ block: 'nearest' }); } catch (e) { } }, 1200);
      });
    };
    show();
    return { prompt: '짝을 골라 시소에 올려 봐요! 세 짝 모두 해 보고 확인을 눌러요.', visual: el, kind: 'check', checkLabel: '다 해 봤어요 ✔', check: () => done.size >= 3, hints: ['아래 버튼 3개를 모두 눌러 봐요.', '내려가는 쪽은 어느 쪽일까요?'], wrong: () => '아직 안 올려 본 짝이 있어요!' };
  }

  MFLOW.add({
    id: 'm114', icon: '⚖️', title: '눈으로만 봐도 알까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이와 동생이 다퉈요. 둘 다 <em>“내 연필이 더 길어!”</em> 해요.',
      sub: '누구 말이 맞는지 알려 주고 싶어요.',
    },
    think: { art: storyArt, q: '누구 연필이 더 긴지 <em>어떻게</em> 알 수 있을까?', sub: '맞고 틀린 것은 없어요.', picks: ['눈으로 보면 알아요', '나란히 놓아 봐요', '어른에게 물어봐요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 쉬운 것부터! <em>더 긴</em> 연필은 어느 것일까?', ['가', '나', '똑같아요'], '가', ['어느 연필이 더 멀리까지 갔는지 봐요.'], '맞아요! <em>가</em>가 더 길어요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('끝을 맞추니 <em>가</em>가 더 길어요!', P.pick === '가' ? '예상이 맞았어요.' : '예상이랑 견주어 봐요. 오른쪽 끝만 보면 속을 수 있어요.');
      if (P.done) { env.art_(looseArt('done')); done_(); env.ready('무게도 견줘 보기 ▶'); return; }
      env.art_(looseArt());
      env.say('이번에는 이렇게 놓았어요. <em>더 긴</em> 연필은 어느 것일까?', '먼저 예상해 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['가', '나', '똑같아요', '아직 몰라요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 생각해요?</div>'); why = env.opts();
          ['오른쪽 끝이 더 나가 있어서', '몸이 더 길어 보여서', '시작하는 곳이 달라서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('✋ 끝을 맞춰 보기'); env.reveal(go_);
              go_.onclick = () => {
                env.panel.innerHTML = ''; env.art_(looseArt('anim')); startMoves(env); SFX.pop();
                env.later(() => { P.done = 1; env.keep(); done_(); env.ready('무게도 견줘 보기 ▶'); }, 1300);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(weighArt());
      const head = env.say('베개랑 수박, 어느 것이 <em>더 무거울까?</em> 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '<em>무게를 알려 준 두 방법</em>은 무엇이 같았을까?', ['크기를 눈으로 봤어요', '둘을 매달거나 올려 봤어요', '색깔을 봤어요'], '둘을 매달거나 올려 봤어요',
          ['고무줄과 시소에서는 두 물건을 어떻게 했나요?'],
          '발견했어요! 눈으로만 보면 속을 수 있어요. <em>견주는 것에 맞는 방법</em>이 필요해요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explore,
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 110, '시소에 올렸던 것을', 46)}${tx(400, 180, '떠올려 봐요', 46)}<path d="M350 400 L400 296 L450 400Z" fill="#6b7280" stroke="#4b5563" stroke-width="5" stroke-linejoin="round"/><path d="M110 278 H690 C700 278 700 298 690 298 H110 C100 298 100 278 110 278Z" fill="#b45309" stroke="#7c3a05" stroke-width="4"/>${floor(404)}`, '아무것도 올리지 않은 시소'),
    concept,
    cards: [
      { t: '<em>길이</em>는 한쪽 끝을 맞추고 견줘요. 더 길다, 더 짧다.' },
      { t: '<em>무게</em>는 올리거나 매달아 봐요. 더 무겁다, 더 가볍다.' },
      { t: '<em>넓이</em>는 겹쳐 봐요. 남는 쪽이 더 넓다, 다른 쪽은 더 좁다.' },
      { t: '<em>담을 수 있는 양</em>은 옮겨 담아 봐요. 더 많다, 더 적다.' },
      { t: '셋을 견줄 때는 <em>가장</em> 길다, <em>가장</em> 짧다라고 해요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 4)],
    now: { art: storyArt, q: '이제 다람이에게 누구 연필이 더 긴지 <em>어떻게</em> 알아보라고 할까?', sub: '그 방법이 좋은 까닭도 말해 봐요.', picks: ['눈으로 보고 말해요', '한쪽 끝을 맞춰 놓고 견줘요', '어른에게 물어봐요', '아직 잘 모르겠어요'] },
    wonder: ['아주 멀리 있는 것은 어떻게 견줄까?', '아주 무거운 코끼리는 어떻게 견줄까?', '울퉁불퉁한 것의 길이는 어떻게 견줄까?', '지금은 없어요'],
    names: { count: '끝을 맞춘 연필 견주기', same: '무게를 알려 준 방법' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>끝이 안 맞는 연필(답: 가): 예상 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“숟가락 두 개 중에 어느 게 더 긴지 어떻게 알아볼래?”',
      '집에서: 컵 두 개에 물을 옮겨 담아 어느 컵이 더 많이 담는지 알아보기',
      '“커다란데 가벼운 것을 집에서 찾아볼까?”',
    ],
    notes: [
      '베개와 수박, 고무줄, 시소 그림은 견주는 방법을 보여 주는 모형이에요. 늘어난 길이와 기운 각도는 실제 수치가 아니에요.',
      '시소 그림은 받침에서 두 물건까지 거리가 같을 때예요. 거리가 다르면 내려간 쪽이 꼭 더 무겁지는 않아요.',
      '교육과정: 1학년 1학기 「비교하기」(길이·무게·넓이·담을 수 있는 양). cm, kg 같은 단위는 나중 학년에서 배워요.',
    ],
  });
}

/* =========================================================
   1-1-5 50까지의 수: 왜 10개씩 묶을까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const floor = y => `<path d="M24 ${y} H776" stroke="#c79a5c" stroke-width="8" stroke-linecap="round"/>`;
  /* 도토리 23개를 흩어 놓는 자리 (고정) */
  const SPOT = Array.from({ length: 23 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6), j = [0, 22, -16, 12, -24, 18, -8][(i * 3) % 7], k = [8, -18, 20, -6, 14, -22, 0, 12][(i * 5) % 8]; return [104 + c * 118 + j + (r % 2) * 26 - 10, 108 + r * 98 + k, [-22, 14, 38, -34, 8, -12, 27][i % 7]]; });
  const scattered = () => SPOT.map(([x, y, a]) => acorn(x, y, .72, a)).join('');
  /* 10개 봉지: 왼쪽 위 x,y · 너비 290 · 높이 176 */
  const bag = (x, y) => `<g transform="translate(${x} ${y})"><path d="M14 34 C60 20 120 30 145 14 C170 30 230 20 276 34 C292 70 292 140 268 166 C200 182 90 182 22 166 C-2 140-2 70 14 34Z" fill="#fde7b0" stroke="#b9842c" stroke-width="5" stroke-linejoin="round"/><path d="M126 14 C134 26 156 26 164 14 M145 22 L126 2 M145 22 L166 2" fill="none" stroke="#e5484d" stroke-width="7" stroke-linecap="round"/>${Array.from({ length: 10 }, (_, i) => acorn(41 + (i % 5) * 52, 72 + Math.floor(i / 5) * 62, .62)).join('')}</g>`;
  const loose = (n, x, y, gap = 62) => Array.from({ length: n }, (_, i) => acorn(x + i * gap, y, .72)).join('');
  const chip = (x, y, s, fill = '#c2410c', w = 150) => `<rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="62" rx="20" fill="#fff" stroke="${fill}" stroke-width="4"/>${tx(x, y + 2, s, 36, fill, 'middle', false)}`;

  const storyArt = () => svg(`${bg('#fff8e8')}<g transform="translate(300 62) scale(.6)">${scattered()}</g>${floor(468)}${squirrel(150, 468, .95, false, false)}${tx(190, 120, '몇 개지?', 46, '#c22a30')}`, '흩어진 도토리를 보며 고개를 갸웃하는 다람이');
  const pileArt = () => svg(`${bg('#fff8e8')}${scattered()}`, '흩어진 도토리 무더기');
  const coverArt = () => svg(`${bg('#fff8e8')}<path d="M60 80 C200 50 300 96 400 70 C500 96 600 50 740 80 C760 200 730 320 752 430 C640 462 520 420 400 450 C280 420 160 462 48 430 C70 320 40 200 60 80Z" fill="#9fd0ef" stroke="#4d8fb8" stroke-width="6" stroke-linejoin="round"/><path d="M220 90 C206 200 232 320 214 424 M400 82 C388 200 414 320 400 438 M580 90 C566 200 594 320 584 424" fill="none" stroke="#c6e5f8" stroke-width="12" stroke-linecap="round"/>${tx(400, 270, '가렸어요!', 60, '#1d5b8f')}`, '보자기로 가린 도토리');
  const knowArt = () => svg(`${bg('#fff8e8')}${Array.from({ length: 10 }, (_, i) => { const x = 90 + (i % 5) * 100, y = 160 + Math.floor(i / 5) * 140; return `<rect x="${x - 46}" y="${y - 60}" width="92" height="120" rx="18" fill="#fff" stroke="#e6c992" stroke-width="5"${i === 9 ? ' stroke-dasharray="14 10"' : ''}/>${i < 9 ? acorn(x, y, .9) : ''}`; }).join('')}${acorn(670, 300, 1, 18)}<path d="M662 236 C640 190 590 190 556 240" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round"/><path d="M548 214 L554 244 L584 236" fill="none" stroke="#2a8fd8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>${tx(400, 456, '하나를 더 놓으면?', 40)}`, '도토리 아홉 개와 하나 더');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    one: { btn: '☝️ 하나씩 세기', name: '하나씩 세기', ok: false, result: '헷갈리기 쉬워요', note: '세다가 놓치면 처음부터 다시 해요', art: () => sheet(`${SPOT.map(([x, y, a], i) => `${acorn(x, y, .72, a)}${i < 14 ? `<circle cx="${x + 20}" cy="${y - 30}" r="19" fill="#fff" stroke="#2a8fd8" stroke-width="3"/>${tx(x + 20, y - 21, i + 1, 25, '#1d5b8f', 'middle', false)}` : ''}`).join('')}${tx(400, 486, '어? 이건 셌던가?', 36, '#c22a30')}`, '도토리를 하나씩 세다가 헷갈려요') },
    guess: { btn: '👀 눈으로 어림하기', name: '눈으로 어림하기', ok: false, result: '정확히 몰라요', note: '비슷하게는 말해도 딱 몇 개인지는 몰라요', art: () => sheet(`<g transform="translate(120 40) scale(.7)">${scattered()}</g>${tx(400, 430, '스무 개? 서른 개?', 46, '#c2410c')}`, '눈으로만 보고 어림해요') },
    five: { btn: '✋ 5개씩 모으기', name: '5개씩 모으기', ok: true, result: '알 수 있어요', note: '그런데 묶음이 많아지면 또 세야 해요', art: () => sheet(`${[0, 1, 2, 3].map(g => { const x = 60 + (g % 2) * 360, y = 70 + Math.floor(g / 2) * 130; return `<rect x="${x}" y="${y}" width="320" height="106" rx="52" fill="#fff" stroke="#22a06b" stroke-width="5"/>${loose(5, x + 36, y + 54)}`; }).join('')}${loose(3, 338, 392)}${tx(400, 476, '5개 묶음 4개와 3개', 36)}`, '다섯 개씩 네 묶음과 세 개') },
    ten: { btn: '📦 10개씩 묶기', name: '10개씩 묶기', ok: true, result: '금방 알 수 있어요', note: '10개 묶음 2개와 낱개 3개', art: () => sheet(`${bag(30, 90)}${bag(350, 90)}${[0, 1, 2].map(i => acorn(710, 116 + i * 70, .72)).join('')}${tx(175, 312, '10', 56, '#c2410c')}${tx(495, 312, '10', 56, '#c2410c')}${tx(710, 330, '3', 56, '#c2410c')}${chip(400, 430, '23', '#c2410c', 180)}`, '열 개씩 두 봉지와 낱개 세 개') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 70, '9 다음 수는 10', 46) + bag(255, 120) + chip(400, 390, '10') + tx(400, 462, '십, 열', 44, '#51708f');
    else if (i === 1) s += tx(400, 70, '10개 묶음 1개와 낱개 3개', 40) + bag(110, 130) + loose(3, 480, 218, 78) + chip(400, 390, '13') + tx(400, 462, '십삼, 열셋', 44, '#51708f');
    else if (i === 2) s += tx(400, 56, '10개 묶음 2개와 낱개 3개', 40) + bag(30, 100) + bag(350, 100) + [0, 1, 2].map(k => acorn(710, 126 + k * 70, .72)).join('') + tx(335, 360, '2', 90, '#c2410c') + tx(465, 360, '3', 90, '#2b78b5') + tx(190, 350, '묶음', 34, '#c2410c') + tx(610, 350, '낱개', 34, '#2b78b5') + tx(400, 456, '23: 이십삼, 스물셋', 42, '#51708f');
    else if (i === 3) s += tx(400, 80, '수의 순서', 46) + [22, 23, 24].map((n, k) => `<rect x="${110 + k * 210}" y="190" width="160" height="130" rx="26" fill="#fff" stroke="${k === 1 ? '#f76b15' : '#9cc8ea'}" stroke-width="7"/>${tx(190 + k * 210, 280, n, 72, k === 1 ? '#c2410c' : '#1d3b57', 'middle', false)}`).join('') + tx(190, 384, '1 작은 수', 34, '#2b78b5') + tx(610, 384, '1 큰 수', 34, '#c2410c');
    else s += tx(400, 56, '묶음이 많은 쪽이 커요', 42) + [0, 1, 2].map(k => `<g transform="translate(${60 + k * 180} 96) scale(.56)">${bag(0, 0)}</g>`).join('') + loose(1, 640, 150) + chip(400, 262, '31') + [0, 1].map(k => `<g transform="translate(${60 + k * 180} 290) scale(.56)">${bag(0, 0)}</g>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => acorn(450 + (k % 5) * 58, 318 + Math.floor(k / 5) * 58, .62)).join('') + chip(400, 462, '29', '#2b78b5');
    return svg(s, '수를 묶어서 나타내는 그림');
  }

  /* 직접 해 보기: 다른 수(31)를 10개씩 묶어 센다 */
  function explore() {
    const b = mBlocks({ tens: 0, ones: 19, bundle: true, color: '#f472b6' }); let extra = 12;
    const el = h('<div></div>'); el.appendChild(b.el);
    const more = h(`<button class="bigbtn alt" style="font-size:18px">🍬 남은 사탕도 붓기</button>`);
    more.onclick = () => { if (!extra) return; b.set(b.tens, b.ones + extra); extra = 0; more.remove(); SFX.pop(); }; el.appendChild(more);
    return { prompt: '사탕을 10개씩 묶어요. 모두 몇 개일까?', visual: el, kind: 'num', check: v => v === 31 && b.tens === 3, hints: ['먼저 남은 사탕도 부어요. 그리고 📦 버튼을 눌러 10개씩 묶어요.', '봉지 1개는 사탕 10개예요. 봉지가 몇 개, 낱개가 몇 개일까?', '봉지를 열, 스물, 서른 하고 세고 낱개를 이어 세요.'], wrong: () => b.tens < 3 ? '10개씩 다 묶었는지 봐요. 남은 사탕도 부었나요?' : null };
  }

  MFLOW.add({
    id: 'm115', icon: '🍬', title: '왜 10개씩 묶을까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 겨울에 먹을 도토리를 <em>아주 많이</em> 모았어요. 그런데 세다가 자꾸 헷갈려요.',
      sub: '몇 개인지 정확히 알고 싶어 해요.',
    },
    think: { art: pileArt, q: '많은 도토리를 <em>헷갈리지 않게</em> 세려면 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['천천히 하나씩 세요', '몇 개씩 모아서 세요', '눈으로 대충 봐요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! 도토리 <em>아홉 개</em>에 하나를 더 놓으면 몇 개일까?', ['8개', '10개', '11개'], '10개', ['9 바로 다음 수는 무엇일까요?', '빈칸까지 차면 몇 개일까요?'], '맞아요! 9 다음 수는 <em>10</em>, 십 또는 열이라고 읽어요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      if (P.done) { env.art_(coverArt()); env.say('예상했어요. 정말 몇 개인지 <em>확실하게</em> 세어 봐요.'); env.ready('세는 방법 찾기 ▶'); return; }
      env.art_(coverArt());
      env.say('도토리를 <em>아주 잠깐</em> 보여 줄게요. 몇 개인지 예상해 봐요.');
      const see = env.go('👀 잠깐 보기'); let shown = false;
      see.onclick = () => {
        if (shown) return; shown = true; see.remove(); SFX.pop(); env.art_(pileArt());
        env.later(() => {
          env.art_(coverArt());
          env.say('몇 개였을 것 같아요?');
          const box = env.opts('c2'); let why = null, ready_ = false;
          ['13개쯤', '23개쯤', '33개쯤', '모르겠어요'].forEach(o => {
            const b = env.opt(box, o);
            b.onclick = () => {
              P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
              if (why) return;
              const q = env.add('<div class="mw-say">어떻게 알았어요?</div>'); why = env.opts();
              ['빨리 하나씩 셌어요', '눈으로 어림했어요', '그냥 그럴 것 같아요', '너무 많아서 셀 수 없었어요'].forEach(w => {
                const c = env.opt(why, w);
                c.onclick = () => {
                  P.why = w; P.done = 1; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
                  if (!ready_) { ready_ = true; env.ready('세는 방법 찾기 ▶'); }
                };
              });
              env.reveal(q); env.reveal(why);
            };
          });
        }, 2500);
      };
    },
    plans(env) {
      const st = env.st;
      env.art_(pileArt());
      const head = env.say('도토리를 세는 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '10개씩 묶었더니 <em>23</em>이었어요. 앞의 <em>2</em>는 무엇을 알려 줄까?', ['도토리 2개', '10개 묶음이 2개', '남은 낱개가 2개'], '10개 묶음이 2개',
          ['10개씩 묶은 그림에서 봉지가 몇 개였나요?'],
          '발견했어요! <em>10개씩 묶으면</em> 묶음의 수와 낱개의 수가 <em>그대로 숫자</em>가 돼요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explore,
    explainArt: () => pileArt(),
    concept,
    cards: [
      { t: '9 다음 수는 <em>10</em>이에요. 십, 열이라고 읽어요.', say: '구 다음 수는 십이에요. 십, 열이라고 읽어요.' },
      { t: '10개 묶음 1개와 낱개 3개는 <em>13</em>. 십삼, 열셋.' },
      { t: '10개 묶음 2개와 낱개 3개는 <em>23</em>. 앞은 묶음, 뒤는 낱개예요.' },
      { t: '수를 순서대로 세면 1씩 커져요. 23보다 1 큰 수는 <em>24</em>.' },
      { t: '두 수는 <em>10개 묶음</em>부터 견줘요. 31은 29보다 커요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: pileArt, q: '이제 다람이에게 도토리를 <em>어떻게</em> 세라고 알려 줄까?', sub: '그 방법이 좋은 까닭도 말해 봐요.', picks: ['하나씩 끝까지 세요', '10개씩 묶고 남은 것을 세요', '눈으로 대충 봐요', '아직 잘 모르겠어요'] },
    wonder: ['100개, 1000개는 어떻게 셀까?', '10개씩 말고 다르게 묶으면 어떻게 될까?', '우리 집에서 10개씩 묶인 것은 무엇이 있을까?', '지금은 없어요'],
    names: { count: '9 다음 수', same: '23의 2가 뜻하는 것' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>잠깐 보고 도토리 수 예상(답: 23): 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“23은 10개 묶음이 몇 개, 낱개가 몇 개야?”',
      '집에서: 바둑알이나 블록 30개쯤을 10개씩 묶어 함께 세기',
      '“31이랑 29 중에 어느 게 더 커? 왜?”',
    ],
    notes: [
      '다람이의 도토리는 이야기예요.',
      '교육과정: 1학년 1학기 「50까지의 수」(10, 십몇, 10개씩 묶어 세기, 수의 순서, 크기 비교). 두 가지 읽기(이십삼·스물셋)를 함께 연습해 주세요.',
    ],
  });
}

/* =========================================================
   1-2-1 100까지의 수: 99 다음은 무엇일까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const floor = y => `<path d="M24 ${y} H776" stroke="#c79a5c" stroke-width="8" stroke-linecap="round"/>`;
  /* 10개 봉지: 왼쪽 위 x,y · 원래 너비 290 */
  const bag = (x, y, s = .5) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M14 34 C60 20 120 30 145 14 C170 30 230 20 276 34 C292 70 292 140 268 166 C200 182 90 182 22 166 C-2 140-2 70 14 34Z" fill="#fde7b0" stroke="#b9842c" stroke-width="6" stroke-linejoin="round"/><path d="M126 14 C134 26 156 26 164 14 M145 22 L126 2 M145 22 L166 2" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: 10 }, (_, i) => acorn(41 + (i % 5) * 52, 72 + Math.floor(i / 5) * 62, .62)).join('')}</g>`;
  const bags = (n, x, y, s, per, dx, dy) => Array.from({ length: n }, (_, i) => bag(x + (i % per) * dx, y + Math.floor(i / per) * dy, s)).join('');
  const loose = (n, x, y, per = 10, dx = 66, dy = 62, s = .7) => Array.from({ length: n }, (_, i) => acorn(x + (i % per) * dx, y + Math.floor(i / per) * dy, s)).join('');
  const chip = (x, y, s, fill = '#c2410c', w = 150) => `<rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="62" rx="20" fill="#fff" stroke="${fill}" stroke-width="4"/>${tx(x, y + 2, s, 36, fill, 'middle', false)}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${bags(6, 250, 80, .5, 3, 170, 118)}${loose(3, 320, 360, 10, 80)}${floor(468)}${squirrel(120, 468, .88, false, false)}${tx(410, 440, '몇 개라고 읽지?', 40, '#c22a30')}`, '10개씩 담은 도토리 봉지가 많아진 다람이 창고');
  const heapArt = () => svg(`${bg('#fff8e8')}${bags(6, 150, 90, .55, 3, 180, 130)}${loose(3, 320, 410, 10, 80)}`, '도토리 봉지와 낱개');
  const knowArt = () => svg(`${bg('#fff8e8')}${bags(5, 70, 110, .72, 3, 225, 160)}${tx(400, 462, '10개씩 담은 봉지', 40, '#1d3b57')}`, '10개 봉지 다섯 개');
  const nine = () => `${bags(9, 24, 60, .5, 5, 152, 108)}`;
  const predArt = () => svg(`${bg('#fff8e8')}${nine()}${loose(9, 120, 330, 10, 66)}${tx(400, 450, '99개', 56, '#1d5b8f')}`, '10개 봉지 아홉 개와 낱개 아홉 개');
  const addArt = () => svg(`${bg('#fff8e8')}${nine()}${loose(10, 100, 330, 10, 66)}<rect x="62" y="290" width="670" height="84" rx="40" fill="none" stroke="#f76b15" stroke-width="6" stroke-dasharray="16 12"/>${tx(400, 450, '낱개가 10개!', 46, '#c2410c')}`, '낱개가 열 개가 되었어요');
  const hundredArt = () => svg(`${bg('#fff8e8')}${bags(10, 24, 80, .5, 5, 152, 120)}${chip(400, 390, '100', '#c2410c', 220)}${tx(400, 462, '백', 46, '#51708f')}`, '10개 봉지 열 개');

  /* 68과 72 견주기 */
  const side = (nb, nl, ox) => `${bags(nb, ox, 96, .34, 3, 108, 74)}${loose(nl, ox + 34, 340, 4, 60, 52, .55)}`;
  const two = () => `${side(6, 8, 36)}<path d="M400 60 V470" stroke="#d8c49a" stroke-width="6" stroke-linecap="round"/>${side(7, 2, 436)}${tx(196, 72, '68', 56, '#c2410c')}${tx(600, 72, '72', 56, '#2b78b5')}`;
  const cmpArt = () => svg(`${bg('#eaf6ff')}${two()}`, '도토리 68개와 72개');
  const mark = (x, y, w, h_) => `<rect x="${x}" y="${y}" width="${w}" height="${h_}" rx="22" fill="none" stroke="#f76b15" stroke-width="7"/>`;
  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    guess: { btn: '👀 눈으로 어림', name: '눈으로 어림하기', ok: false, result: '헷갈려요', note: '비슷해 보여서 확실하지 않아요', art: () => sheet(`${two()}${tx(400, 486, '비슷해 보이는데…', 34, '#51708f')}`, '눈으로만 견주어요') },
    one: { btn: '🌰 낱개부터 보기', name: '낱개부터 견주기', ok: false, result: '속을 수 있어요', note: '낱개가 많아도 더 큰 수가 아닐 수 있어요', art: () => sheet(`${two()}${mark(40, 306, 280, 130)}${mark(440, 306, 160, 82)}${tx(400, 486, '낱개는 8개와 2개', 34, '#c22a30')}`, '낱개만 견주어요') },
    count: { btn: '☝️ 하나씩 세기', name: '하나씩 세기', ok: true, result: '알 수 있어요', note: '그런데 아주 오래 걸려요', art: () => sheet(`${two()}${tx(400, 486, '하나, 둘, 셋, …', 36, '#1d5b8f')}`, '하나씩 세어요') },
    ten: { btn: '📦 봉지부터 보기', name: '봉지부터 견주기', ok: true, result: '금방 알 수 있어요', note: '봉지 7개가 6개보다 많아서 72가 더 커요', art: () => sheet(`${two()}${mark(26, 84, 340, 164)}${mark(426, 84, 340, 228)}${tx(400, 486, '봉지 6개와 7개: 72가 더 커요', 34, '#c2410c')}`, '봉지 수를 먼저 견주어요') },
  };

  const pairs = (n, y) => { let s = ''; const gs = Math.floor(n / 2), w = 130, x0 = 400 - (Math.ceil(n / 2) - 1) * w / 2; for (let g = 0; g < Math.ceil(n / 2); g++) { const x = x0 + g * w; if (g < gs) s += `<rect x="${x - 44}" y="${y - 50}" width="88" height="170" rx="42" fill="#fff" stroke="#22a06b" stroke-width="5"/>${acorn(x, y, .72)}${acorn(x, y + 72, .72)}`; else s += `<rect x="${x - 44}" y="${y - 50}" width="88" height="170" rx="42" fill="#fff" stroke="#e5484d" stroke-width="5" stroke-dasharray="12 10"/>${acorn(x, y, .72)}`; } return s; };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 60, '10개 봉지가 6개, 7개, 8개, 9개', 40) + bags(6, 30, 110, .4, 3, 122, 90) + [['60', '육십 · 예순'], ['70', '칠십 · 일흔'], ['80', '팔십 · 여든'], ['90', '구십 · 아흔']].map(([n, k], r) => `<rect x="430" y="${100 + r * 92}" width="340" height="76" rx="22" fill="#fff" stroke="${r === 0 ? '#f76b15' : '#9cc8ea'}" stroke-width="5"/>${tx(492, 152 + r * 92, n, 46, '#c2410c', 'middle', false)}${tx(645, 150 + r * 92, k, 34, '#1d3b57', 'middle', false)}`).join('') + tx(204, 340, '봉지 6개 = 60', 36, '#c2410c');
    else if (i === 1) s += tx(400, 50, '99보다 1 큰 수는 100', 42) + bags(10, 24, 90, .5, 5, 152, 120) + chip(400, 396, '100', '#c2410c', 220) + tx(400, 466, '10개 묶음이 10개: 백', 38, '#51708f');
    else if (i === 2) s = bg('#eaf6ff') + two() + mark(26, 84, 340, 164) + mark(426, 84, 340, 228) + tx(400, 486, '봉지부터 견줘요: 72가 68보다 커요', 34, '#c2410c');
    else s += tx(400, 70, '둘씩 짝지어 봐요', 44) + pairs(6, 200) + tx(400, 376, '6: 남는 것 없이 짝! 짝수', 40, '#15803d') + tx(400, 446, '7처럼 하나 남으면 홀수', 40, '#c22a30');
    return svg(s, '100까지의 수를 설명하는 그림');
  }

  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mw-pairlab{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;padding-bottom:6px}.mw-art .mw-pairlab svg{width:min(100cqw,128cqh,640px);height:auto;display:block}.mw-art .mw-pairlab button{font-size:22px}` }));

  /* 직접 해 보기: 도토리 7개를 둘씩 짝짓는다 (짝이 없는 것이 남는지) */
  function explore() {
    let left = 7, made = 0;
    const el = h('<div class="mw-pairlab"><div></div><button class="bigbtn alt">둘씩 짝짓기</button></div>');
    const draw = () => {
      const cap = Array.from({ length: made }, (_, g) => { const x = 100 + g * 140; return `<rect x="${x - 46}" y="20" width="92" height="180" rx="44" fill="#fff" stroke="#22a06b" stroke-width="6"/>${acorn(x, 70, .9)}${acorn(x, 150, .9)}`; }).join('');
      const rest = Array.from({ length: left }, (_, i) => acorn(320 + (i - (left - 1) / 2) * 82, 292, .9, [-14, 10, -6, 16, -10, 8, -4][i])).join('');
      el.firstChild.innerHTML = `<svg viewBox="0 0 640 350" role="img" aria-label="도토리를 둘씩 짝지어요">${cap}${rest}</svg>`;
    };
    $('button', el).onclick = () => { if (left >= 2) { left -= 2; made++; SFX.pop(); draw(); } else { SFX.no(); toast(left ? '1개뿐이라 짝을 지을 수 없어요!' : '다 짝지었어요!'); } };
    draw();
    return { prompt: '도토리를 둘씩 짝지어요. 짝이 없는 도토리는 몇 개?', visual: el, kind: 'num', check: v => made === 3 && v === 1, hints: ['짝짓기 버튼을 계속 눌러 봐요.', '더 짝을 지을 수 없을 때까지 눌러요.', '짝 없이 남은 도토리를 세어요.'], wrong: () => made < 3 ? '아직 짝지을 수 있어요! 버튼을 더 눌러 봐요.' : null };
  }

  MFLOW.add({
    id: 'm121', icon: '💯', title: '99 다음은 무엇일까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 도토리를 <em>10개씩</em> 봉지에 담았어요. 봉지가 자꾸 늘어나요!',
      sub: '이렇게 큰 수는 어떻게 읽을까요?',
    },
    think: { art: heapArt, q: '50보다 많은 도토리는 <em>어떻게</em> 세면 좋을까?', sub: '맞고 틀린 것은 없어요.', picks: ['봉지를 열, 스물 하고 세요', '처음부터 하나씩 세요', '어른에게 물어봐요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>10개 봉지가 5개</em>면 도토리는 몇 개일까?', ['5개', '15개', '50개'], '50개', ['봉지 하나에 10개예요. 열, 스물 하고 세어 봐요.'], '맞아요! <em>50</em>, 오십 또는 쉰이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('낱개 10개가 <em>새 봉지</em>가 되어 봉지가 10개! <em>100</em>, 백이에요.', P.pick === '100개' ? '예상이 맞았어요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(hundredArt()); done_(); env.ready('큰 수 견주기 ▶'); return; }
      env.art_(predArt());
      env.say('도토리가 <em>99개</em>예요. 하나를 더 모으면 몇 개가 될까?', '먼저 예상해 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['90개', '100개', '910개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 생각해요?</div>'); why = env.opts();
          ['9 다음이 10이라서', '봉지가 하나 더 생길 것 같아서', '90 다음 수 같아서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🌰 하나 더 모으기'); env.reveal(go_);
              go_.onclick = () => {
                env.panel.innerHTML = ''; env.art_(addArt()); SFX.pop();
                env.later(() => { env.art_(hundredArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('큰 수 견주기 ▶'); }, 1800);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(cmpArt());
      const head = env.say('<em>68</em>과 <em>72</em>, 어느 쪽이 더 클까? 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '두 수를 견줄 때 왜 <em>봉지(10개 묶음)부터</em> 볼까?', ['봉지 하나가 10개라서', '봉지가 더 예뻐서', '낱개는 세지 않아서'], '봉지 하나가 10개라서',
          ['봉지 하나가 더 있으면 도토리가 몇 개 더 있나요?'],
          '발견했어요! 앞의 수는 <em>10개 묶음</em>이라서 <em>앞의 수부터</em> 견줘요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explore,
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '짝짓던 것을 떠올려 봐요', 42)}${pairs(7, 230)}`, '둘씩 짝지은 도토리와 혼자 남은 도토리'),
    concept,
    cards: [
      { t: '60은 <em>예순</em>, 70은 <em>일흔</em>, 80은 <em>여든</em>, 90은 <em>아흔</em>.', say: '육십은 예순, 칠십은 일흔, 팔십은 여든, 구십은 아흔이에요.' },
      { t: '99보다 1 큰 수는 <em>100</em>, 백이에요.' },
      { t: '두 수는 <em>10개 묶음</em>의 수부터 견줘요.' },
      { t: '둘씩 짝지어 남는 게 없으면 <em>짝수</em>, 하나 남으면 <em>홀수</em>예요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 4)],
    now: { art: heapArt, q: '이제 다람이에게 <em>99에서 하나 더</em>하면 왜 100인지 알려 줄까?', sub: '자기 말로 말해 봐요.', picks: ['10개 묶음이 10개가 돼서 100이야', '9 뒤에 10이 붙어서 910이야', '그냥 100이라고 외워', '아직 잘 모르겠어요'] },
    wonder: ['100 다음 수는 뭘까?', '100이 10개면 뭐라고 할까?', '짝수와 홀수는 어디에 쓰일까?', '지금은 없어요'],
    names: { count: '10개 묶음 5개', same: '묶음부터 견주는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>99에서 하나 더(답: 100): 예상 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>68과 72 견주기, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“73은 10개 묶음이 몇 개, 낱개가 몇 개야?”',
      '집에서: 달력이나 엘리베이터에서 큰 수를 함께 읽기(예순, 일흔…)',
      '“우리 집 양말은 짝수야, 홀수야?”',
    ],
    notes: [
      '다람이의 도토리는 이야기예요.',
      '교육과정: 1학년 2학기 「100까지의 수」(60~90 읽기, 100, 수의 순서와 크기 비교, 짝수와 홀수).',
    ],
  });
}

/* =========================================================
   1-2-2 덧셈과 뺄셈(1): 왜 같은 자리끼리 더할까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  /* 10개 봉지: 왼쪽 위 x,y · 너비 290 × s. pink = 동생이 준 것 */
  const bag = (x, y, s = .6, pink = false) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M14 34 C60 20 120 30 145 14 C170 30 230 20 276 34 C292 70 292 140 268 166 C200 182 90 182 22 166 C-2 140-2 70 14 34Z" fill="${pink ? '#ffdbe7' : '#fde7b0'}" stroke="${pink ? '#c4487a' : '#b9842c'}" stroke-width="6" stroke-linejoin="round"/><path d="M126 14 C134 26 156 26 164 14 M145 22 L126 2 M145 22 L166 2" fill="none" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: 10 }, (_, i) => acorn(41 + (i % 5) * 52, 72 + Math.floor(i / 5) * 62, .62)).join('')}</g>`;
  const chip = (x, y, s, fill = '#c2410c', w = 150) => `<rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="62" rx="20" fill="#fff" stroke="${fill}" stroke-width="4"/>${tx(x, y + 2, s, 36, fill, 'middle', false)}`;
  /* 한 사람 몫: 봉지는 세로로, 낱개는 그 오른쪽 */
  const group = (nb, nl, ox, pink) => `${Array.from({ length: nb }, (_, i) => bag(ox, 140 + i * 122, .6, pink)).join('')}${Array.from({ length: nl }, (_, i) => acorn(ox + 222, 168 + i * 66, .72)).join('')}`;
  const two = () => `${group(2, 3, 40, false)}${group(1, 4, 440, true)}${tx(170, 92, '다람이 23개', 40, '#c2410c')}${tx(580, 92, '동생 14개', 40, '#a3245a')}<path d="M400 110 V460" stroke="#d8c49a" stroke-width="6" stroke-linecap="round"/>`;
  const merged = () => `${[0, 1].map(i => bag(80, 76 + i * 122, .6)).join('')}${bag(80, 320, .6, true)}${[0, 1, 2, 3, 4, 5, 6].map(i => acorn(360 + (i % 4) * 66, 190 + Math.floor(i / 4) * 76, .72)).join('')}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${two()}`, '다람이의 도토리 스물세 개와 동생의 도토리 열네 개');
  const knowArt = () => svg(`${bg('#fff8e8')}${bag(70, 120, .72)}${bag(70, 290, .72)}<path d="M470 280 C420 230 350 230 308 262" fill="none" stroke="#2a8fd8" stroke-width="9" stroke-linecap="round"/><path d="M300 232 L304 266 L338 262" fill="none" stroke="#2a8fd8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>${bag(500, 215, .72, true)}${tx(400, 76, '10개 봉지 2개에 1개를 더!', 40)}`, '열 개 봉지 두 개에 한 개를 더 놓아요');
  const beforeArt = () => svg(`${bg('#eaf6ff')}${two()}`, '두 사람의 도토리');
  const movingArt = () => svg(`${bg('#eaf6ff')}${group(2, 3, 40, false)}${group(1, 4, 440, true)}<path d="M520 60 C440 20 320 20 250 60" fill="none" stroke="#f76b15" stroke-width="11" stroke-linecap="round"/><path d="M284 26 L246 62 L298 74" fill="none" stroke="#f76b15" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>${tx(400, 490, '한곳에 모으는 중', 36, '#c2410c')}`, '동생 도토리를 한곳에 모아요');
  const sumArt = () => svg(`${bg('#eaf6ff')}${merged()}${tx(150, 52, '봉지 3개', 36, '#c2410c')}${tx(460, 130, '낱개 7개', 36, '#2b78b5')}${chip(660, 380, '37')}`, '봉지 세 개와 낱개 일곱 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    one: { btn: '☝️ 하나씩 세기', name: '하나씩 다 세기', ok: true, result: '알 수 있어요', note: '그런데 오래 걸리고 놓치기 쉬워요', art: () => sheet(`${two()}${tx(400, 486, '하나, 둘, 셋, …', 36, '#1d5b8f')}`, '하나씩 세어요') },
    digit: { btn: '🔢 숫자 다 더하기', name: '숫자를 모두 더하기', ok: false, result: '틀려요', note: '23의 2는 2개가 아니라 20개예요', art: () => sheet(`${tx(400, 170, '23 + 14', 80, '#1d3b57')}${tx(400, 290, '2 + 3 + 1 + 4 = 10', 60, '#c22a30')}${tx(400, 410, '23개보다 적어졌네?', 40, '#51708f')}`, '숫자를 모두 더하면 십') },
    mix: { btn: '🔀 섞어 더하기', name: '봉지 수와 낱개 수 섞어 더하기', ok: false, result: '틀려요', note: '10개짜리와 1개짜리는 섞으면 안 돼요', art: () => sheet(`${bag(90, 90, .6)}${bag(300, 90, .6)}${tx(560, 172, '+', 70, '#c22a30')}${[0, 1, 2, 3].map(i => acorn(610 + i * 52, 150, .66)).join('')}${tx(400, 310, '2 + 4 = 6 (무엇이 6개?)', 46, '#c22a30')}${tx(400, 420, '봉지와 낱개는 크기가 달라요', 40, '#51708f')}`, '봉지 두 개와 낱개 네 개를 섞어 세어요') },
    same: { btn: '📦 끼리끼리 더하기', name: '봉지끼리, 낱개끼리', ok: true, result: '금방 알 수 있어요', note: '봉지 3개와 낱개 7개라서 37', art: () => sumArt() },
  };

  /* 자리 표: 10개 묶음 | 낱개 */
  const table = () => { const cell = (x, y, s, c) => tx(x, y, s, 62, c, 'middle', false); return `<rect x="190" y="90" width="420" height="340" rx="26" fill="#fff" stroke="#9cc8ea" stroke-width="6"/><path d="M400 90 V430 M190 172 H610 M190 340 H610" stroke="#9cc8ea" stroke-width="5"/>${tx(295, 144, '10개 묶음', 32, '#c2410c', 'middle', false)}${tx(505, 144, '낱개', 32, '#2b78b5', 'middle', false)}${cell(295, 242, '2', '#c2410c')}${cell(505, 242, '3', '#2b78b5')}${cell(235, 314, '+', '#1d3b57')}${cell(295, 314, '1', '#c2410c')}${cell(505, 314, '4', '#2b78b5')}${cell(295, 408, '3', '#c2410c')}${cell(505, 408, '7', '#2b78b5')}`; };
  const cross = (x, y, w, h_) => `<path d="M${x} ${y} L${x + w} ${y + h_} M${x + w} ${y} L${x} ${y + h_}" stroke="#e5484d" stroke-width="10" stroke-linecap="round"/>`;
  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += merged() + tx(520, 70, '23 + 14 = 37', 54, '#c2410c') + tx(530, 420, '끼리끼리 모아요', 38, '#1d5b8f');
    else if (i === 1) s += tx(400, 58, '자리를 맞추어 더해요', 42) + table() + tx(400, 476, '23 + 14 = 37', 42, '#1d5b8f');
    else if (i === 2) s += tx(520, 70, '37 − 14 = 23', 54, '#2b78b5') + merged() + cross(96, 342, 140, 84) + [3, 4, 5, 6].map(k => cross(360 + (k % 4) * 66 - 24, 190 + Math.floor(k / 4) * 76 - 24, 48, 48)).join('') + tx(540, 420, '빼기도 끼리끼리', 38, '#1d5b8f');
    else s += tx(400, 64, '더한 것을 다시 빼면?', 44) + chip(180, 270, '23', '#c2410c', 180) + chip(620, 270, '37', '#2b78b5', 180) + `<path d="M230 196 C310 130 490 130 570 196 M570 310 C490 378 310 378 230 310" fill="none" stroke="#f76b15" stroke-width="9" stroke-linecap="round"/><path d="M536 196 L572 198 L566 162 M264 310 L228 308 L234 344" fill="none" stroke="#f76b15" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` + tx(400, 130, '+ 14', 44, '#c2410c') + tx(400, 424, '− 14', 44, '#2b78b5');
    return svg(s, '같은 자리끼리 더하고 빼는 그림');
  }

  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .madd{gap:12px;padding:4px 0 6px}.mw-art .madd .madd-r{flex-wrap:nowrap;gap:14px}.mw-art .madd .mb-show{flex-wrap:nowrap;gap:8px;min-height:0}.mw-art .madd .mb-bar{width:13px;height:min(130px,26cqh)}.mw-art .madd .mb-ones{grid-template-columns:repeat(5,13px)}.mw-art .madd .mb-one{width:13px}.mw-art .madd .mbig{font-size:28px}.mw-art .madd button{font-size:19px}` }));

  /* 직접 해 보기: 다른 수(42 + 15)를 수 모형으로 합친다 */
  function explore() {
    const el = h(`<div class="madd"><div class="madd-r"></div><button class="bigbtn alt" style="font-size:18px">🤝 같은 모형끼리 합치기</button></div>`);
    const a = mBlocks({ tens: 4, ones: 2 }), b = mBlocks({ tens: 1, ones: 5, color: '#f472b6' }); const r = $('.madd-r', el); r.append(a.el, h('<span class="mbig">➕</span>'), b.el); let joined = false;
    $('button', el).onclick = () => { if (joined) return; joined = true; r.innerHTML = ''; r.appendChild(mBlocks({ tens: 5, ones: 7 }).el); SFX.unlock(); };
    return { prompt: '수 모형을 합쳐 봐요. 42 + 15는 얼마일까?', visual: el, kind: 'num', answer: 57, hints: ['합치기 버튼을 눌러 봐요.', '긴 막대가 몇 개, 낱개가 몇 개일까?', '긴 막대 하나는 10이에요.'], wrong: v => v === 12 ? '긴 막대 하나는 1이 아니라 10이에요!' : null };
  }

  MFLOW.add({
    id: 'm122', icon: '🧮', title: '왜 같은 자리끼리 더할까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이는 도토리가 <em>23개</em> 있어요. 동생이 <em>14개</em>를 더 가져왔어요.',
      sub: '처음부터 다 세어야 할까요?',
    },
    think: { art: storyArt, q: '모두 몇 개인지 <em>빨리</em> 알려면 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['처음부터 하나씩 다 세요', '봉지는 봉지끼리 모아요', '어른에게 물어봐요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>20개</em>에 <em>10개</em>를 더하면 몇 개일까?', ['21개', '30개', '3개'], '30개', ['그림의 봉지를 열, 스물 하고 세어 봐요.'], '맞아요! 봉지 3개는 <em>30개</em>예요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('봉지 3개, 낱개 7개! 모두 <em>37개</em>예요.', P.pick === '37개' ? '예상이 맞았어요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(sumArt()); done_(); env.ready('더하는 방법 견주기 ▶'); return; }
      env.art_(beforeArt());
      env.say('<em>23 + 14</em>는 몇 개일까?', '먼저 예상해 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['10개', '37개', '64개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">어떻게 생각했어요?</div>'); why = env.opts();
          ['봉지끼리, 낱개끼리 더했어요', '숫자를 모두 더했어요', '하나씩 이어 셌어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🤝 한곳에 모아 보기'); env.reveal(go_);
              go_.onclick = () => {
                env.panel.innerHTML = ''; env.art_(movingArt()); SFX.pop();
                env.later(() => { env.art_(sumArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('더하는 방법 견주기 ▶'); }, 1800);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(beforeArt());
      const head = env.say('<em>23 + 14</em>를 하는 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>봉지는 봉지끼리, 낱개는 낱개끼리</em> 더할까?', ['10개짜리와 1개짜리라서', '색깔이 달라서', '그냥 정해진 거라서'], '10개짜리와 1개짜리라서',
          ['봉지 하나와 낱개 하나는 도토리 수가 같나요?'],
          '발견했어요! <em>크기가 같은 묶음끼리</em> 더해야 해요. 그래서 <em>같은 자리끼리</em> 더해요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explore,
    explainArt: () => svg(`${bg('#fff8e8')}${two()}`, '두 사람의 도토리'),
    concept,
    cards: [
      { t: '<em>10개 묶음끼리, 낱개끼리</em> 더해요. 23 + 14 = 37', say: '열 개 묶음끼리, 낱개끼리 더해요. 이십삼 더하기 십사는 삼십칠.' },
      { t: '식으로 쓸 때는 <em>같은 자리</em>를 위아래로 맞춰요.' },
      { t: '뺄 때도 <em>같은 자리끼리</em>. 37 − 14 = 23', say: '뺄 때도 같은 자리끼리 빼요. 삼십칠 빼기 십사는 이십삼.' },
      { t: '23 + 14 = 37이면 <em>37 − 14 = 23</em>이에요.', say: '이십삼 더하기 십사가 삼십칠이면, 삼십칠 빼기 십사는 이십삼이에요.' },
    ],
    practice: [u => u.gen(3, 0), u => u.gen(3, 1), u => u.gen(3, 2), u => u.gen(3, 3)],
    now: { art: storyArt, q: '이제 다람이에게 <em>23과 14를 더하는 방법</em>을 알려 줄까?', sub: '그렇게 하는 까닭도 말해 봐요.', picks: ['봉지끼리, 낱개끼리 더해', '숫자를 모두 더해', '처음부터 하나씩 세', '아직 잘 모르겠어요'] },
    wonder: ['낱개를 더해서 10이 넘으면 어떻게 될까?', '세 수도 한 번에 더할 수 있을까?', '마트에서는 언제 더하기를 쓸까?', '지금은 없어요'],
    names: { count: '20개에 10개 더하기', same: '끼리끼리 더하는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>23 + 14 (답: 37): 예상 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“23의 2는 도토리 몇 개를 말해?”',
      '집에서: 10개씩 묶은 블록 두 무더기를 합치며 식 쓰기',
      '“37에서 14를 빼면? 더하기로 확인해 볼래?”',
    ],
    notes: [
      '다람이의 도토리는 이야기예요.',
      '교육과정: 1학년 2학기 「덧셈과 뺄셈(1)」(받아올림·받아내림이 없는 두 자리 수의 덧셈과 뺄셈, 덧셈과 뺄셈의 관계).',
    ],
  });
}

/* =========================================================
   1-2-3 모양과 시각: 어디서, 언제 만날까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const SH = {
    tri: (x, y, r, fill = '#f472b6') => `<path d="M${x} ${y - r} L${x + r * .98} ${y + r * .72} H${x - r * .98}Z" fill="${fill}" stroke="#7a2f58" stroke-width="5" stroke-linejoin="round"/>`,
    sq: (x, y, r, fill = '#60a5fa') => `<path d="M${x - r * .8} ${y - r * .8} H${x + r * .8} V${y + r * .8} H${x - r * .8}Z" fill="${fill}" stroke="#1f4f86" stroke-width="5" stroke-linejoin="round"/>`,
    ci: (x, y, r, fill = '#facc15') => `<circle cx="${x}" cy="${y}" r="${r * .86}" fill="${fill}" stroke="#8a6a08" stroke-width="5"/>`,
  };
  /* 집: 가운데 x, 바닥 y. 창문 모양으로 구별 */
  const house = (x, y, k, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-92 0 V-150 H92 V0Z" fill="#f6dcb0" stroke="#9a6a32" stroke-width="5" stroke-linejoin="round"/><path d="M-116-142 C-70-196-30-222 0-228 C30-222 70-196 116-142 C70-156-70-156-116-142Z" fill="#d9734e" stroke="#8c3c22" stroke-width="5" stroke-linejoin="round"/>${SH[k](0, -92, 38)}<path d="M-22 0 V-34 C-22-50 22-50 22-34 V0Z" fill="#8a5a2b" stroke="#573716" stroke-width="4" stroke-linejoin="round"/></g>`;
  const houses = (y, s = .9) => `${house(160, y, 'sq', s)}${house(400, y, 'tri', s)}${house(640, y, 'ci', s)}`;
  const floor = y => `<path d="M24 ${y} H776" stroke="#8fc46a" stroke-width="12" stroke-linecap="round"/>`;
  /* 시계: h·m 을 주면 바늘을 그린다. 짧은바늘은 분만큼 더 돌아간다 */
  const clock = (cx, cy, r, h_ = null, m = 0) => {
    const k = r / 100;
    const nums = Array.from({ length: 12 }, (_, i) => { const a = (i + 1) / 12 * Math.PI * 2; return `<text x="${Math.sin(a) * 76}" y="${-Math.cos(a) * 76 + 7}" text-anchor="middle" font-size="20" fill="#334">${i + 1}</text>`; }).join('');
    const ticks = Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2, r1 = i % 5 ? 94 : 90; return `<path d="M${Math.sin(a) * r1} ${-Math.cos(a) * r1} L${Math.sin(a) * 97} ${-Math.cos(a) * 97}" stroke="#94a3b8" stroke-width="${i % 5 ? 1 : 2.4}"/>`; }).join('');
    const hands = h_ == null ? '' : `<path d="M0 0 V-46" transform="rotate(${((h_ % 12) + m / 60) * 30})" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/><path d="M0 0 V-61" transform="rotate(${m * 6})" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round"/>`;
    return `<g transform="translate(${cx} ${cy}) scale(${k})"><circle r="100" fill="#fff" stroke="#3b82f6" stroke-width="8"/>${ticks}${nums}${hands}<circle r="7" fill="#1e3a8a"/></g>`;
  };

  const storyArt = () => svg(`${bg('#e6f5ff')}${houses(300)}${floor(470)}${squirrel(150, 470, .66, false, false)}${squirrel(650, 470, .56, true, false)}${bubble(340, 380, 270, 76, '그 집에서 만나!', 32)}`, '모양이 다른 창문이 있는 집 세 채와 다람이, 동생');
  const waitArt = () => svg(`${bg('#fde9d2')}${houses(330)}${floor(470)}${squirrel(230, 470, .58, false, false)}${tx(520, 420, '어느 집? 언제?', 40, '#c22a30')}`, '어느 집인지 몰라 혼자 기다리는 동생');
  const shapeArt = () => svg(`${bg('#fff8e8')}${SH.sq(170, 250, 110)}${SH.tri(410, 260, 120)}${SH.ci(640, 250, 115)}`, '네모, 세모, 동그라미 모양');
  const faceArt = () => svg(`${bg('#eaf6ff')}${clock(400, 250, 215)}`, '바늘이 없는 시계');
  const threeArt = () => svg(`${bg('#eaf6ff')}${clock(290, 250, 215, 3, 0)}${tx(650, 180, '3시', 76, '#c2410c')}${tx(650, 290, '짧은바늘 3', 34, '#c22a30')}${tx(650, 350, '긴바늘 12', 34, '#1e3a8a')}`, '세 시를 가리키는 시계');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    later: { btn: '💬 “이따가”', name: '“이따가”라고 말하기', ok: false, result: '못 만나요', note: '사람마다 다르게 생각해요', art: () => sheet(`${squirrel(190, 450, .8, false, false)}${squirrel(610, 450, .7, true, false)}${bubble(220, 120, 320, 90, '지금 곧 갈게', 36)}${bubble(580, 210, 320, 90, '밥 먹고 가야지', 36)}`, '다람이와 동생이 이따가를 다르게 생각해요') },
    sun: { btn: '☀️ “해가 기울면”', name: '해를 보고 말하기', ok: false, result: '어긋나요', note: '딱 언제인지 알기 어려워요', art: () => sheet(`<circle cx="560" cy="170" r="66" fill="#ffd95e" stroke="#c99a12" stroke-width="5"/><path d="M560 76 V46 M654 170 H688 M626 104 L650 80 M494 104 L470 80" stroke="#c99a12" stroke-width="8" stroke-linecap="round"/><path d="M190 420 V270" stroke="#8a5a2b" stroke-width="30" stroke-linecap="round"/><path d="M190 90 C280 80 320 170 270 210 C320 260 250 310 190 290 C130 310 60 260 110 210 C60 170 100 80 190 90Z" fill="#6cbb55" stroke="#3b7d30" stroke-width="5" stroke-linejoin="round"/>${tx(540, 330, '지금인가? 아직인가?', 38, '#c22a30')}`, '해가 얼마나 기울어야 하는지 헷갈려요') },
    clap: { btn: '👏 “손뼉 100번 뒤”', name: '손뼉 세기', ok: false, result: '어긋나요', note: '치는 빠르기가 사람마다 달라요', art: () => sheet(`${squirrel(190, 450, .8, false, false)}${squirrel(610, 450, .7, true, false)}${bubble(220, 120, 320, 90, '짝짝짝짝! 다 셌다', 32)}${bubble(580, 210, 320, 90, '짝…… 짝……', 36)}`, '손뼉을 치는 빠르기가 달라요') },
    time: { btn: '🕒 “3시에”', name: '시계의 시각 말하기', ok: true, result: '만나요', note: '시계를 보면 누구나 같은 때를 알아요', art: () => sheet(`${clock(400, 170, 140, 3, 0)}${squirrel(190, 470, .62, false, false)}${squirrel(610, 470, .54, true, false)}${bubble(400, 400, 200, 80, '3시!', 40, '#c2410c')}`, '세 시에 둘이 만나요') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    const dots = pts => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#c2410c" stroke-width="7"/>`).join('');
    if (i === 0) s += tx(400, 62, '네모: 뾰족한 곳 4개', 44) + SH.sq(400, 280, 190) + dots([[248, 128], [552, 128], [248, 432], [552, 432]]);
    else if (i === 1) s += tx(400, 62, '세모: 뾰족한 곳 3개', 44) + SH.tri(400, 300, 190) + dots([[400, 110], [586, 437], [214, 437]]);
    else if (i === 2) s += tx(400, 62, '동그라미: 뾰족한 곳이 없어요', 44) + SH.ci(400, 280, 200);
    else if (i === 3) s += clock(280, 250, 205, 8, 0) + tx(630, 170, '8시', 74, '#c2410c') + tx(630, 280, '긴바늘이 12', 34, '#1e3a8a') + tx(630, 340, '짧은바늘이 8', 34, '#c22a30');
    else s += clock(280, 250, 205, 8, 30) + tx(630, 150, '8시 30분', 56, '#c2410c') + tx(630, 250, '긴바늘이 6', 34, '#1e3a8a') + tx(630, 320, '짧은바늘은', 32, '#c22a30') + tx(630, 368, '8과 9 사이', 32, '#c22a30');
    return svg(s, '모양과 시각을 설명하는 그림');
  }

  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mclk{gap:8px;padding-bottom:6px}.mw-art .mclk svg{width:min(100cqw,62cqh,380px)}` }));

  /* 기존 시계의 긴바늘이 숫자 12를 가리지 않게 조금 줄인다 */
  const trim = p => { const hand = p && p.visual && p.visual.querySelector && p.visual.querySelector('.mh'); if (hand) hand.setAttribute('y2', '-63'); return p; };

  MFLOW.add({
    id: 'm123', icon: '🕐', title: '어디서, 언제 만날까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 동생에게 <em>“이따가 그 집에서 만나!”</em> 했어요. 동생은 고개를 갸웃했어요.',
      sub: '어느 집인지, 언제인지 알 수 없었거든요.',
    },
    think: { art: waitArt, q: '어느 집에서 언제 만날지 <em>똑같이</em> 알려면 어떻게 말할까?', sub: '맞고 틀린 것은 없어요.', picks: ['“그 집, 이따가”라고 해요', '집의 모양과 시각을 말해요', '손으로 가리켜요', '잘 모르겠어요'] },
    know(env) {
      env.art_(shapeArt());
      env.ask('count', '먼저 <em>어느 집</em>! 뾰족한 곳이 <em>3개</em>인 모양은 이름이 뭘까?', ['네모', '세모', '동그라미'], '세모', ['손가락으로 뾰족한 곳을 짚으며 세어 봐요.'], '맞아요! <em>세모</em> 창문 집이라고 말하면 알 수 있어요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>3시</em>에는 긴바늘이 <em>12</em>, 짧은바늘이 <em>3</em>을 가리켜요.', P.pick === '12' ? '예상이 맞았어요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(threeArt()); done_(); env.ready('만날 때 알려 주기 ▶'); return; }
      env.art_(faceArt());
      env.say('이번엔 <em>언제</em>! 3시에 만나요. 3시에 <em>긴바늘</em>은 어디를 가리킬까?', '먼저 예상해 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['12', '3', '6', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 생각해요?</div>'); why = env.opts();
          ['집 시계에서 봤어요', '3시니까 3인 것 같아서', '긴바늘은 다른 일을 할 것 같아서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🕒 3시 시계 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(threeArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('만날 때 알려 주기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(waitArt());
      const head = env.say('<em>언제</em> 만날지 알려 주는 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>시계의 시각</em>으로 말하니 만날 수 있었을까?', ['누가 봐도 같은 때라서', '시계가 예뻐서', '손뼉보다 조용해서'], '누가 봐도 같은 때라서',
          ['다람이와 동생이 시계를 보면 서로 다른 때를 생각할까요?'],
          '발견했어요! <em>모두가 똑같이 알 수 있는 약속</em>이 필요해요. 모양 이름도, 시각도 그런 약속이에요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explore: u => trim(u.explore()),
    explainArt: () => svg(`${bg('#eaf6ff')}${clock(400, 250, 215, 8, 0)}`, '바늘이 두 개인 시계'),
    concept,
    cards: [
      { t: '<em>네모</em>는 뾰족한 곳이 4개예요.' },
      { t: '<em>세모</em>는 뾰족한 곳이 3개예요.' },
      { t: '<em>동그라미</em>는 뾰족한 곳이 없어요.' },
      { t: '긴바늘이 <em>12</em>면 “몇 시”. 짧은바늘이 가리키는 수를 읽어요.', say: '긴바늘이 십이를 가리키면 몇 시라고 읽어요.' },
      { t: '긴바늘이 <em>6</em>이면 “몇 시 30분”. 짧은바늘은 두 수 사이에 있어요.', say: '긴바늘이 육을 가리키면 몇 시 삼십 분이에요.' },
    ],
    practice: [u => trim(u.gen(2, 0)), u => trim(u.gen(2, 1)), u => u.gen(2, 2), u => u.boss(1)],
    now: { art: waitArt, q: '이제 다람이에게 동생과 <em>꼭 만나려면</em> 어떻게 말하라고 할까?', sub: '그 까닭도 말해 봐요.', picks: ['“이따가 그 집”이라고 해', '“세모 창문 집에서 3시에”라고 해', '손뼉 100번 뒤라고 해', '아직 잘 모르겠어요'] },
    wonder: ['시계가 없던 옛날에는 어떻게 만났을까?', '긴바늘이 다른 수에 있으면 몇 분일까?', '우리 집에는 어떤 모양이 많을까?', '지금은 없어요'],
    names: { count: '뾰족한 곳 3개인 모양', same: '시각으로 말하는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>3시의 긴바늘(답: 12): 예상 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“우리 집에서 네모, 세모, 동그라미를 하나씩 찾아볼까?”',
      '집에서: 밥 먹는 때, 자는 때를 시계로 함께 읽기(몇 시, 몇 시 30분)',
      '“8시 30분에 짧은바늘은 왜 8과 9 사이에 있을까?”',
    ],
    notes: [
      '다람이 이야기와 집 그림은 지어낸 것이에요.',
      '교육과정: 1학년 2학기 「모양과 시각」(네모·세모·동그라미 모양, 몇 시, 몇 시 30분).',
    ],
  });
}

/* =========================================================
   1-2-4 덧셈과 뺄셈(2): 왜 10을 먼저 만들까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  /* 바구니: 가운데 x, 바닥 y. 도토리 n개(최대 10) */
  const basket = (x, y, n, s = 1) => {
    const pos = Array.from({ length: n }, (_, i) => { const row = Math.floor(i / 4), inRow = Math.min(4, n - row * 4); return [(i % 4 - (inRow - 1) / 2) * 44, -119 - row * 44]; });
    return `<g transform="translate(${x} ${y}) scale(${s})">${pos.map(([a, b]) => acorn(a, b, .55)).join('')}<path d="M-112-90 H112 L88-8 C86-2 82 0 76 0 H-76 C-82 0-86-2-88-8Z" fill="#d9a35f" stroke="#8a5a2b" stroke-width="5" stroke-linejoin="round"/><path d="M-104-62 C-40-48 40-48 104-62 M-96-34 C-36-20 36-20 96-34 M-56-90 L-48-4 M0-90 V-4 M56-90 L48-4" fill="none" stroke="#a9743a" stroke-width="5" stroke-linecap="round"/><path d="M-118-90 H118" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/></g>`;
  };
  const three = (a, b, c) => `${basket(140, 400, a)}${basket(400, 400, b)}${basket(660, 400, c)}${tx(140, 462, a + '개', 40, '#c2410c')}${tx(400, 462, b + '개', 40, '#c2410c')}${tx(660, 462, c + '개', 40, '#c2410c')}`;
  /* 10칸 틀: 왼쪽 위 x,y · 칸 size. fill = 칸마다 색 번호(0 빈칸, 1 주황, 2 파랑) */
  const frame = (x, y, fill, size = 100, crossFrom = 99) => Array.from({ length: 10 }, (_, i) => { const cx = x + (i % 5) * size, cy = y + Math.floor(i / 5) * size; return `<rect x="${cx}" y="${cy}" width="${size}" height="${size}" fill="${fill[i] === 2 ? '#dcefff' : '#fff'}" stroke="#d99a3f" stroke-width="5"/>${fill[i] ? acorn(cx + size / 2, cy + size / 2 + 4, size / 112) : ''}${i >= crossFrom ? `<path d="M${cx + 20} ${cy + 20} l${size - 40} ${size - 40} M${cx + size - 20} ${cy + 20} l${40 - size} ${size - 40}" stroke="#e5484d" stroke-width="9" stroke-linecap="round"/>` : ''}`; }).join('');
  const cells = (a, b = 0) => Array.from({ length: 10 }, (_, i) => i < a ? 1 : i < a + b ? 2 : 0);

  const storyArt = () => svg(`${bg('#fff8e8')}${three(3, 7, 5)}${squirrel(400, 176, .6, false, false)}${tx(590, 100, '모두 몇 개지?', 38, '#c22a30')}`, '도토리가 담긴 바구니 세 개');
  const basketsArt = () => svg(`${bg('#fff8e8')}${three(3, 7, 5)}`, '도토리 세 바구니');
  const knowArt = () => svg(`${bg('#eaf6ff')}${frame(150, 130, cells(8))}${tx(400, 80, '10칸 상자', 46)}`, '열 칸 상자에 도토리 여덟 개');
  const stepArt = () => svg(`${bg('#eaf6ff')}${frame(150, 130, cells(3, 7))}${tx(400, 80, '3개와 7개를 한 상자에', 40)}${tx(400, 420, '꽉 찼다!', 46, '#c2410c')}`, '세 개와 일곱 개로 열 칸이 꽉 참');
  const doneArt = () => svg(`${bg('#eaf6ff')}${frame(40, 130, cells(3, 7), 92)}${[0, 1, 2, 3, 4].map(i => acorn(562 + (i % 3) * 76, 176 + Math.floor(i / 3) * 92, .85)).join('')}${tx(270, 390, '10개', 52, '#c2410c')}${tx(636, 390, '5개', 52, '#c2410c')}${tx(400, 466, '10 + 5 = 15', 56, '#1d5b8f')}`, '열 개 한 상자와 다섯 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    one: { btn: '☝️ 하나씩 세기', name: '하나씩 세기', ok: true, result: '알 수 있어요', note: '그런데 오래 걸리고 놓치기 쉬워요', art: () => sheet(`${three(4, 9, 6)}${tx(400, 90, '하나, 둘, 셋, …', 46, '#1d5b8f')}`, '하나씩 세어요') },
    guess: { btn: '👀 눈으로 어림', name: '눈으로 어림하기', ok: false, result: '정확히 몰라요', note: '스무 개쯤인지, 딱 몇 개인지는 몰라요', art: () => sheet(`${three(4, 9, 6)}${tx(400, 90, '스무 개쯤?', 46, '#c22a30')}`, '눈으로 어림해요') },
    front: { btn: '➡️ 앞에서부터', name: '앞에서부터 더하기', ok: true, result: '알 수 있어요', note: '4와 9를 먼저 더하면 13에 6을 더 세야 해요', art: () => sheet(`${three(4, 9, 6)}${tx(400, 70, '4 + 9 = 13', 52, '#1d3b57')}${tx(400, 140, '13에서 여섯 번 더 세기', 38, '#51708f')}`, '앞에서부터 차례로 더해요') },
    ten: { btn: '🔟 10 먼저 만들기', name: '10이 되는 두 수 먼저', ok: true, result: '금방 알 수 있어요', note: '4와 6이 10, 거기에 9라서 19', art: () => sheet(`${frame(40, 120, cells(4, 6), 92)}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => acorn(554 + (i % 3) * 80, 140 + Math.floor(i / 3) * 80, .8)).join('')}${tx(270, 372, '10개', 50, '#c2410c')}${tx(634, 390, '9개', 50, '#c2410c')}${tx(400, 466, '10 + 9 = 19', 54, '#1d5b8f')}`, '네 개와 여섯 개로 상자를 채우고 아홉 개를 더해요') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 56, '10이 되는 짝꿍', 44) + [[1, 9], [2, 8], [3, 7], [4, 6], [5, 5]].map(([a, b], r) => { const y = 120 + r * 80; return Array.from({ length: 10 }, (_, k) => `<circle cx="${90 + k * 46 + (k >= a ? 14 : 0)}" cy="${y}" r="19" fill="${k < a ? '#f79a45' : '#6cb8ee'}" stroke="#5a4a35" stroke-width="3"/>`).join('') + tx(690, y + 14, `${a} + ${b}`, 40, '#1d3b57'); }).join('');
    else if (i === 1) s += tx(400, 70, '10에서 빼기', 44) + frame(150, 120, cells(10), 100, 7) + tx(400, 420, '10 − 3 = 7', 66, '#c2410c');
    else if (i === 2) s += tx(400, 80, '세 수는 10을 먼저', 44) + tx(400, 220, '3 + 7 + 5', 96, '#1d3b57') + `<path d="M238 250 C268 316 372 316 402 250" fill="none" stroke="#f76b15" stroke-width="9" stroke-linecap="round"/>` + tx(320, 366, '10', 56, '#c2410c') + tx(400, 450, '10 + 5 = 15', 60, '#1d5b8f');
    else s += tx(400, 90, '순서를 바꿔 더해도 같아요', 44) + tx(400, 220, '4 + 9 + 6 = 19', 78, '#1d3b57') + tx(400, 340, '4 + 6 + 9 = 19', 78, '#c2410c') + tx(400, 440, '그래서 10이 되는 짝부터!', 40, '#51708f');
    return svg(s, '10을 만들어 더하고 빼는 그림');
  }

  MFLOW.add({
    id: 'm124', icon: '🔟', title: '왜 10을 먼저 만들까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이가 바구니 <em>세 개</em>에 도토리를 주워 왔어요. 모두 몇 개인지 궁금해요.',
      sub: '바구니가 셋이면 어떻게 더하면 좋을까요?',
    },
    think: { art: basketsArt, q: '바구니 세 개의 도토리를 <em>쉽게</em> 더하려면 어떻게 할까?', sub: '맞고 틀린 것은 없어요.', picks: ['처음부터 하나씩 세요', '앞에서부터 차례로 더해요', '10개가 되게 먼저 모아요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>10칸</em>을 꽉 채우려면 도토리가 몇 개 더 필요할까?', ['1개', '2개', '3개'], '2개', ['빈칸을 하나씩 세어 봐요.'], '맞아요! <em>8과 2</em>를 모으면 10이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('3과 7이 <em>10</em>, 거기에 5를 더해 <em>15</em>!', P.pick === '3개와 7개' ? '예상한 두 바구니로 10이 됐어요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('다른 방법과 견주기 ▶'); return; }
      env.art_(basketsArt());
      env.say('<em>3 + 7 + 5</em>. 어느 <em>두 바구니</em>를 먼저 모으면 가장 쉬울까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['3개와 7개', '7개와 5개', '3개와 5개', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그 두 바구니예요?</div>'); why = env.opts();
          ['10칸 상자가 딱 찰 것 같아서', '수가 커서', '작은 수끼리라서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('📦 3과 7을 상자에 담아 보기'); env.reveal(go_);
              go_.onclick = () => {
                env.panel.innerHTML = ''; env.art_(stepArt()); SFX.pop();
                env.later(() => { env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('다른 방법과 견주기 ▶'); }, 2000);
              };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(svg(`${bg('#eaf6ff')}${three(4, 9, 6)}`, '도토리 세 바구니'));
      const head = env.say('이번에는 <em>4 + 9 + 6</em>. 방법 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>4와 6</em>을 먼저 더하면 쉬울까?', ['10이 되면 “10과 몇”으로 바로 알아서', '4와 6이 작은 수라서', '순서를 바꾸면 답이 커져서'], '10이 되면 “10과 몇”으로 바로 알아서',
          ['10에 9를 더하면 어떻게 읽나요?'],
          '발견했어요! <em>10을 먼저 만들면</em> “10과 몇”이라서 바로 알 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 90, '10칸 상자를 떠올려 봐요', 42)}${frame(150, 150, cells(0))}`, '빈 열 칸 상자'),
    concept,
    cards: [
      { t: '더해서 <em>10</em>이 되는 짝: 1과 9, 2와 8, 3과 7, 4와 6, 5와 5.', say: '더해서 십이 되는 짝은 일과 구, 이와 팔, 삼과 칠, 사와 육, 오와 오예요.' },
      { t: '10에서 3을 빼면 <em>7</em>. 10의 짝을 알면 빼기도 쉬워요.' },
      { t: '세 수를 더할 때 <em>10이 되는 두 수</em>를 먼저 더해요.' },
      { t: '더하는 <em>순서를 바꿔도</em> 모두의 수는 같아요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.gen(2, 3)],
    now: { art: basketsArt, q: '이제 다람이에게 <em>세 바구니를 쉽게 더하는 방법</em>을 알려 줄까?', sub: '그 방법이 쉬운 까닭도 말해 봐요.', picks: ['처음부터 하나씩 세', '10이 되는 두 수를 먼저 더해', '눈으로 어림해', '아직 잘 모르겠어요'] },
    wonder: ['10이 되는 짝이 없으면 어떻게 할까?', '100이 되는 짝도 있을까?', '네 바구니면 어떻게 할까?', '지금은 없어요'],
    names: { count: '10의 짝 (8과 2)', same: '10을 먼저 만드는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>3 + 7 + 5에서 먼저 모을 두 수: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>4 + 9 + 6, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“7의 10 짝꿍은?” 하고 번갈아 묻고 답하기',
      '집에서: 달걀판이나 10칸 종이에 블록을 채우며 빈칸 세기',
      '“8 + 5 + 2는 어느 두 수부터 더할까? 왜?”',
    ],
    notes: [
      '다람이의 바구니는 이야기예요.',
      '교육과정: 1학년 2학기 「덧셈과 뺄셈(2)」(10이 되는 더하기, 10에서 빼기, 세 수의 덧셈).',
    ],
  });
}

/* =========================================================
   1-2-5 규칙 찾기: 다음 구슬은 어떻게 알까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  const COL = { R: ['#e5484d', '#9f1d22'], B: ['#3b82f6', '#1d4fa8'], Y: ['#fbbf24', '#b45309'], G: ['#34a853', '#1c6b33'] };
  const bead = (x, y, c, r = 34) => {
    if (c === '?') return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#7a8ba0" stroke-width="5" stroke-dasharray="11 9"/>${tx(x, y + r * .42, '?', r * 1.25, '#51708f')}`;
    const [f, e] = COL[c];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${e}" stroke-width="5"/><path d="M${x - r * .62} ${y - r * .12} C${x - r * .56} ${y - r * .52} ${x - r * .24} ${y - r * .66} ${x + r * .02} ${y - r * .66}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${r * .18}" stroke-linecap="round"/>`;
  };
  /* 실에 꿴 구슬 한 줄: 가운데 높이 y, 가운데가 sag만큼 처짐 */
  const string = (seq, y, sag = 30, r = 34) => {
    const step = r * 2 + 8, x0 = 400 - (seq.length - 1) * step / 2;
    const py = x => y + sag * (1 - ((x - 400) / 360) ** 2);
    const line = Array.from({ length: 37 }, (_, i) => 40 + i * 20).map(x => `${x},${py(x).toFixed(1)}`).join(' ');
    return `<polyline points="${line}" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>${[...seq].map((c, i) => bead(x0 + i * step, py(x0 + i * step), c, r)).join('')}`;
  };
  /* 묶음 테두리: seq를 n개씩 점선 상자로 */
  const groups = (seq, n, y, r = 34) => {
    const step = r * 2 + 8, x0 = 400 - (seq.length - 1) * step / 2;
    let s = `<path d="M40 ${y} H760" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i < seq.length; i += n) s += `<rect x="${x0 + i * step - r - 3}" y="${y - r - 16}" width="${(Math.min(n, seq.length - i) - 1) * step + r * 2 + 6}" height="${r * 2 + 32}" rx="22" fill="#fff6d6" fill-opacity=".8" stroke="#f59e0b" stroke-width="5" stroke-dasharray="13 9"/>`;
    return s + [...seq].map((c, i) => bead(x0 + i * step, y, c, r)).join('');
  };
  const fallen = list => list.map(([x, y, c]) => `<ellipse cx="${x}" cy="${y + 27}" rx="30" ry="8" fill="#000" opacity=".1"/>${bead(x, y, c, 28)}`).join('');

  const storyArt = () => svg(`${bg('#fff8e8')}${squirrel(400, 190, .62, false, false)}${string('RBRBR', 270, 26, 32)}${fallen([[150, 420, 'B'], [290, 440, 'R'], [520, 432, 'B'], [660, 415, 'R']])}${tx(590, 100, '툭! 끊어졌네', 38, '#c22a30')}`, '끊어진 구슬 목걸이');
  const brokenArt = () => svg(`${bg('#fff8e8')}${string('RBRBR', 220, 30, 34)}${fallen([[180, 400, 'B'], [320, 425, 'R'], [500, 418, 'B'], [640, 398, 'R']])}`, '끊어진 구슬 목걸이');
  const knowArt = () => svg(`${bg('#eaf6ff')}${string('RBRBR?', 220, 30, 36)}${tx(400, 420, '다음 구슬은?', 48)}`, '빨강 파랑이 번갈아 꿰인 목걸이');
  const predArt = () => svg(`${bg('#eaf6ff')}${string('YYGYYGY?', 230, 28, 36)}${tx(400, 100, '새 목걸이', 46)}`, '노랑과 초록 구슬 목걸이');
  const doneArt = () => svg(`${bg('#eaf6ff')}${groups('YYGYYGYY', 3, 230, 36)}${tx(400, 100, '노랑 노랑 초록', 52, '#b45309')}${tx(400, 390, '묶음이 되풀이돼요', 44)}`, '노랑 노랑 초록이 되풀이됨');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const Q = 'RBBRBBRB?';
  const PL = {
    last: { btn: '👉 끝 구슬만 보기', name: '끝 구슬 하나만 보기', ok: false, result: '정할 수 없어요', note: '파랑 뒤에는 파랑도, 빨강도 온 적이 있어요', art: () => sheet(`${string(Q, 250, 28, 34)}<circle cx="${400 + 3 * 76}" cy="273" r="50" fill="none" stroke="#c22a30" stroke-width="8"/>${tx(400, 110, '파랑 다음은…?', 46, '#c22a30')}`, '마지막 구슬만 봐요') },
    swap: { btn: '🔁 번갈아 바꾸기', name: '번갈아 바뀐다고 생각하기', ok: false, result: '안 맞아요', note: '파랑이 두 번 붙어 있는 곳이 있어요', art: () => sheet(`${string(Q, 250, 28, 34)}${tx(400, 110, '빨강, 파랑, 빨강, 파랑?', 42, '#c22a30')}${tx(400, 420, '파랑 파랑이 붙어 있는데?', 40)}`, '번갈아 바뀌는지 견줘요') },
    most: { btn: '🔵 많은 색 고르기', name: '가장 많은 색 고르기', ok: false, result: '언제나 맞진 않아요', note: '빨강이 올 차례를 알 수 없어요', art: () => sheet(`${string(Q, 250, 28, 34)}${tx(400, 110, '파랑이 더 많으니까?', 44, '#c22a30')}${tx(400, 420, '그럼 빨강은 언제 오지?', 40)}`, '많은 색을 골라요') },
    unit: { btn: '📦 묶음 찾기', name: '되풀이되는 묶음 찾기', ok: true, result: '알 수 있어요', note: '빨강 파랑 파랑이 되풀이 → 다음은 파랑', art: () => sheet(`${groups('RBBRBBRBB', 3, 250, 34)}${tx(400, 110, '빨강 파랑 파랑', 52, '#1d4fa8')}${tx(400, 420, '다음은 파랑!', 46, '#c2410c')}`, '빨강 파랑 파랑 묶음이 되풀이됨') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    if (i === 0) s += tx(400, 80, '되풀이되는 묶음', 48) + groups('RBRBRB', 2, 260, 40) + tx(400, 420, '빨강 파랑 / 빨강 파랑 / 빨강 파랑', 36, '#51708f');
    else if (i === 1) s += tx(400, 80, '묶음은 세 개일 수도 있어요', 44) + groups('YYGYYGYYG', 3, 260, 34) + tx(400, 420, '노랑 노랑 초록', 44, '#b45309');
    else if (i === 2) s += tx(400, 80, '수에도 규칙이 있어요', 44) + [2, 4, 6, 8, 10].map((n, k) => `<circle cx="${100 + k * 150}" cy="300" r="55" fill="#fff" stroke="#1d5b8f" stroke-width="6"/>${tx(100 + k * 150, 318, n, 52, '#1d3b57')}${k < 4 ? `<path d="M${112 + k * 150} 232 C${140 + k * 150} 180 ${210 + k * 150} 180 ${238 + k * 150} 232" fill="none" stroke="#f76b15" stroke-width="7" stroke-linecap="round"/>${tx(175 + k * 150, 172, '+2', 36, '#c2410c')}` : ''}`).join('') + tx(400, 440, '2씩 커져요', 48, '#c2410c');
    else s += tx(400, 70, '수 배열표의 규칙', 44) + Array.from({ length: 20 }, (_, k) => { const x = 100 + (k % 10) * 60, y = 140 + Math.floor(k / 10) * 80, on = (k + 1) % 5 === 0; return `<rect x="${x}" y="${y}" width="60" height="80" fill="${on ? '#fde68a' : '#fff'}" stroke="#7a8ba0" stroke-width="3"/>${tx(x + 30, y + 52, k + 1, 30, '#1d3b57', 'middle', false)}`; }).join('') + tx(400, 400, '5, 10, 15, 20', 56, '#1d5b8f') + tx(400, 466, '5씩 커져요', 40, '#c2410c');
    return svg(s, '규칙을 보여 주는 그림');
  }

  /* 구슬 줄이 그림 칸보다 길어 양옆이 잘리지 않게 */
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: `.mw-art .mbead{width:100%;padding-bottom:6px}.mw-art .mbead .mb-s{width:100%;box-sizing:border-box;white-space:nowrap;text-align:center;letter-spacing:0;padding:8px 4px;font-size:min(6.6cqw,36px)}` }));

  /* 내가 정한 규칙으로 배열하기: 2~4개 묶음이 되풀이되면 통과 */
  const myRule = () => {
    const C = [['빨강', '#ef4444'], ['노랑', '#facc15'], ['파랑', '#3b82f6']], seq = [];
    const el = h(`<div style="width:100%;max-width:420px;margin:auto;display:flex;flex-direction:column;gap:14px">
      <div class="mr-s" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;justify-items:center"></div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${C.map((c, k) => `<button class="bigbtn alt" data-k="${k}" aria-label="${c[0]} 구슬" style="margin:0;min-width:0;padding:10px 0"><span style="display:block;width:40px;height:40px;margin:auto;border-radius:50%;background:${c[1]}"></span></button>`).join('')}<button class="bigbtn alt" data-k="back" style="margin:0;min-width:0;padding:10px 0;font-size:22px">하나 빼기</button></div></div>`);
    const draw = () => $('.mr-s', el).innerHTML = Array.from({ length: 8 }, (_, n) => `<span style="width:52px;height:52px;border-radius:50%;border:4px ${seq[n] == null ? 'dashed #94a3b8' : 'solid #334155'};background:${seq[n] == null ? '#fff' : C[seq[n]][1]}"></span>`).join('');
    draw();
    $$('button', el).forEach(b => b.onclick = () => {
      if (b.dataset.k === 'back') seq.pop(); else if (seq.length < 8) seq.push(+b.dataset.k);
      SFX.pop(); draw();
    });
    return {
      prompt: '<b>나만의 규칙</b>을 정해 구슬 8개를 꿰어 봐요!', visual: el, kind: 'check',
      check: () => seq.length === 8 && new Set(seq).size > 1 && [2, 3, 4].some(p => seq.every((v, n) => v === seq[n % p])),
      hints: ['되풀이할 묶음을 먼저 정해요.', '구슬 2개나 3개를 한 묶음으로 정하고 똑같이 되풀이해요.', '처음부터 색 이름을 소리 내어 읽으며 같은 묶음이 이어지는지 봐요.'],
    };
  };

  MFLOW.add({
    id: 'm125', icon: '🔁', title: '다음은 어떻게 알까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이의 구슬 목걸이가 <em>툭</em> 끊어졌어요! 원래 무늬대로 다시 꿰고 싶대요.',
      sub: '다음에 올 구슬을 어떻게 알 수 있을까요?',
    },
    think: { art: brokenArt, q: '원래 무늬대로 <em>다시 꿰려면</em> 무엇을 보면 될까?', sub: '맞고 틀린 것은 없어요.', picks: ['맨 끝 구슬을 봐요', '되풀이되는 곳을 찾아요', '좋아하는 색부터 꿰어요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! 빨강, 파랑, 빨강, 파랑, 빨강 <em>다음</em>은?', ['빨강', '파랑', '초록'], '파랑', ['두 색이 어떻게 놓였는지 봐요.'], '맞아요! 여기서는 <em>번갈아</em> 놓였어요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>노랑</em>! 번갈아가 아니라 <em>노랑 노랑 초록</em>이 되풀이돼요.', P.pick === '노랑' ? '예상한 색이 왔어요. 까닭도 견주어 봐요.' : '번갈아 놓는 생각만으로는 알 수 없었어요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('다른 목걸이도 보기 ▶'); return; }
      env.art_(predArt());
      env.say('이 목걸이의 <em>빈자리</em>에는 무슨 색이 올까?', '먼저 골라 봐요.');
      const box = env.opts('c2'); let why = null, go_ = null;
      ['노랑', '초록', '모르겠어요'].forEach(o => {
        const b = env.opt(box, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['앞과 다른 색으로 번갈아 올 것 같아서', '되풀이되는 묶음이 보여서', '그 색이 더 많아서', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('🧵 빈자리에 꿰어 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('다른 목걸이도 보기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(svg(`${bg('#eaf6ff')}${string(Q, 250, 28, 34)}`, '빨강과 파랑 구슬 목걸이'));
      const head = env.say('또 다른 목걸이! 다음 색을 알아내는 <em>네 가지</em>를 모두 해 봐요.');
      const box = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>묶음</em>을 찾으면 다음을 알 수 있을까?', ['같은 묶음이 똑같이 되풀이돼서', '파랑이 예뻐서', '구슬이 동그래서'], '같은 묶음이 똑같이 되풀이돼서',
          ['상자 안의 색들을 견주어 봐요.'],
          '발견했어요! <em>되풀이되는 묶음</em>을 알면 그다음도 알 수 있어요.',
          () => env.ready());
      };
      Object.keys(PL).forEach(k => {
        const v = PL[k], b = env.opt(box, v.btn);
        if (st.plans.includes(k)) b.classList.add('sel');
        b.onclick = () => {
          SFX.pop(); env.art_(v.art());
          if (!st.plans.includes(k)) { st.plans.push(k); env.keep(); b.classList.add('sel'); env.reveal(stack.appendChild(h(card(k)))); env.speak(`${v.result}. ${v.note}`); q(); }
        };
      });
      st.plans.forEach(k => stack.appendChild(h(card(k))));
      q();
    },
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '목걸이를 떠올려 봐요', 44)}${string('RBBRBBRB?', 260, 28, 34)}`, '구슬 목걸이'),
    concept,
    cards: [
      { t: '똑같이 <em>되풀이되는 묶음</em>을 찾으면 다음을 알 수 있어요.' },
      { t: '묶음은 두 개일 수도, <em>세 개</em>일 수도 있어요.' },
      { t: '수에도 규칙이 있어요. <em>2씩</em> 커지는 수처럼요.', say: '수에도 규칙이 있어요. 이씩 커지는 수처럼요.' },
      { t: '수 배열표에서 색칠한 수를 읽으면 <em>규칙</em>이 보여요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.gen(2, 2), u => u.boss(0), myRule],
    now: { art: brokenArt, q: '이제 다람이에게 <em>목걸이를 다시 꿰는 방법</em>을 알려 줄까?', sub: '그 방법이 통하는 까닭도 말해 봐요.', picks: ['맨 끝 구슬만 보면 돼', '되풀이되는 묶음을 찾으면 돼', '좋아하는 색을 꿰면 돼', '아직 잘 모르겠어요'] },
    wonder: ['되풀이가 없는 것도 있을까?', '노래나 춤에도 규칙이 있을까?', '나만의 무늬를 만들 수 있을까?', '지금은 없어요'],
    names: { count: '번갈아 놓인 규칙', same: '묶음을 찾는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>노랑 노랑 초록 목걸이의 빈자리 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>해 본 방법 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '집에서: 숟가락·포크를 늘어놓고 “다음은 뭘까? 왜?”',
      '“손뼉 - 손뼉 - 발 구르기”처럼 몸으로 규칙 만들기',
      '로희가 만든 규칙을 아빠가 맞혀 보기',
    ],
    notes: [
      '다람이의 목걸이는 이야기예요. 규칙 문제는 “정해진 묶음이 계속 되풀이된다”고 약속하고 풀어요.',
      '교육과정: 1학년 2학기 「규칙 찾기」(물체·무늬·수의 규칙, 수 배열표).',
    ],
  });
}

/* =========================================================
   1-2-6 덧셈과 뺄셈(3): 10을 넘으면 어떻게 할까?
   ========================================================= */
{
  const bg = c => `<rect width="800" height="500" rx="24" fill="${c}"/>`;
  /* 10칸 상자: 왼쪽 위 x,y · 채운 수 n(앞에서부터) · 색 바뀌는 곳 from · X표 칸 목록 */
  const box = (x, y, n, { size = 66, from = 99, cross = [] } = {}) => Array.from({ length: 10 }, (_, i) => { const cx = x + (i % 5) * size, cy = y + Math.floor(i / 5) * size; return `<rect x="${cx}" y="${cy}" width="${size}" height="${size}" fill="${i < n && i >= from ? '#dcefff' : '#fff'}" stroke="#d99a3f" stroke-width="5"/>${i < n ? acorn(cx + size / 2, cy + size / 2 + 3, size / 112) : ''}${cross.includes(i) ? `<path d="M${cx + 13} ${cy + 13} l${size - 26} ${size - 26} M${cx + size - 13} ${cy + 13} l${26 - size} ${size - 26}" stroke="#e5484d" stroke-width="8" stroke-linecap="round"/>` : ''}`; }).join('');
  const loose = (x, y, n, cols = 3) => Array.from({ length: n }, (_, i) => acorn(x + (i % cols) * 66, y + Math.floor(i / cols) * 72, .66)).join('');
  const two = (a, b, o = {}) => `${box(50, 170, a, o.a || {})}${box(420, 170, b, o.b || {})}`;

  const storyArt = () => svg(`${bg('#fff8e8')}${box(70, 270, 8, { size: 72 })}${loose(560, 300, 5)}${squirrel(330, 172, .58, false, false)}${tx(560, 100, '다 들어갈까?', 40, '#c22a30')}`, '열 칸 상자에 도토리 여덟 개, 밖에 다섯 개');
  const basketArt = () => svg(`${bg('#fff8e8')}${box(70, 180, 8, { size: 72 })}${loose(560, 210, 5)}`, '도토리 상자와 새 도토리');
  const knowArt = () => svg(`${bg('#eaf6ff')}${box(120, 170, 10, { size: 72 })}${loose(570, 240, 3)}${tx(400, 100, '꽉 찬 상자와 낱개', 44)}`, '꽉 찬 상자 하나와 도토리 세 개');
  const doneArt = () => svg(`${bg('#eaf6ff')}${two(10, 3, { a: { from: 8 } })}${tx(215, 372, '10개', 50, '#c2410c')}${tx(585, 372, '3개', 50, '#c2410c')}${tx(400, 90, '2개를 채우고, 남은 3개', 40)}${tx(400, 460, '8 + 5 = 13', 58, '#1d5b8f')}`, '열 개 상자와 세 개');

  const sheet = (inner, label) => svg(`${bg('#eaf6ff')}${inner}`, label);
  const PL = {
    flip: { btn: '🙃 거꾸로 빼기', name: '낱개를 거꾸로 빼기 (5 − 3)', ok: false, result: '안 맞아요', note: '12라면 1개만 없어진 거예요. 5개를 빼야 해요', art: () => sheet(`${two(10, 3, { b: { cross: [2] } })}${tx(400, 90, '5 − 3 = 2 라서 12?', 44, '#c22a30')}${tx(400, 430, '1개만 지워졌어요', 44)}`, '한 개만 지운 그림') },
    one: { btn: '☝️ 하나씩 지우기', name: '하나씩 지우며 세기', ok: true, result: '알 수 있어요', note: '그런데 오래 걸리고 놓치기 쉬워요', art: () => sheet(`${two(10, 3, { a: { cross: [8, 9] }, b: { cross: [0, 1, 2] } })}${tx(400, 90, '12, 11, 10, 9, 8', 48, '#1d5b8f')}${tx(400, 430, '8개 남아요', 46, '#c2410c')}`, '다섯 개를 하나씩 지워요') },
    ten: { btn: '🔟 10에서 빼기', name: '10에서 5를 빼고 3 더하기', ok: true, result: '금방 알 수 있어요', note: '10 − 5 = 5, 거기에 3이라서 8', art: () => sheet(`${two(10, 3, { a: { cross: [5, 6, 7, 8, 9] } })}${tx(400, 90, '10 − 5 = 5', 50, '#1d5b8f')}${tx(400, 430, '5 + 3 = 8', 52, '#c2410c')}`, '꽉 찬 상자에서 다섯 개를 빼요') },
    split: { btn: '✂️ 3 빼고 2 빼기', name: '낱개 3개 먼저, 그다음 2개', ok: true, result: '금방 알 수 있어요', note: '13 − 3 = 10, 10 − 2 = 8', art: () => sheet(`${two(10, 3, { a: { cross: [8, 9] }, b: { cross: [0, 1, 2] } })}${tx(400, 90, '13 − 3 = 10', 50, '#1d5b8f')}${tx(400, 430, '10 − 2 = 8', 52, '#c2410c')}`, '낱개 세 개를 빼고 두 개를 더 빼요') },
  };

  function concept(i) {
    let s = bg('#fff8e8');
    const num = (x, y, v, c = '#1d3b57', size = 84) => tx(x, y, v, size, c);
    const fork = (x, y, l, r) => `<path d="M${x} ${y} L${x - 55} ${y + 62} M${x} ${y} L${x + 55} ${y + 62}" stroke="#f76b15" stroke-width="7" stroke-linecap="round"/>${num(x - 62, y + 130, l, '#c2410c', 62)}${num(x + 62, y + 130, r, '#c2410c', 62)}`;
    if (i === 0) s += tx(400, 70, '갈라서 10을 만들어요', 44) + num(400, 180, '8 + 5') + fork(478, 205, 2, 3) + tx(400, 440, '8 + 2 = 10,  10 + 3 = 13', 50, '#1d5b8f');
    else if (i === 1) s += tx(400, 70, '10에서 빼요', 44) + num(400, 180, '13 − 5') + fork(346, 205, 10, 3) + tx(400, 440, '10 − 5 = 5,  5 + 3 = 8', 50, '#1d5b8f');
    else if (i === 2) s += tx(400, 70, '낱개부터 빼도 돼요', 44) + num(400, 180, '13 − 5') + fork(478, 205, 3, 2) + tx(400, 440, '13 − 3 = 10,  10 − 2 = 8', 50, '#1d5b8f');
    else s += tx(400, 80, '앞 수가 1 커지면 합도 1 커져요', 42) + ['7 + 5 = 12', '8 + 5 = 13', '9 + 5 = 14'].map((v, k) => num(400, 200 + k * 100, v, k === 1 ? '#c2410c' : '#1d3b57', 70)).join('');
    return svg(s, '10을 이용해 더하고 빼는 방법');
  }

  MFLOW.add({
    id: 'm126', icon: '🐿️', title: '10을 넘으면 어떻게 할까?',
    story: {
      art: storyArt,
      text: '{name}, 다람이 도토리 상자는 <em>10칸</em>이에요. 8개가 있는데 5개를 더 주워 왔어요.',
      sub: '손가락으로 세려니 열 개로는 모자라요!',
    },
    think: { art: basketArt, q: '8개와 5개, <em>10이 넘는 수</em>는 어떻게 알아낼까?', sub: '맞고 틀린 것은 없어요.', picks: ['처음부터 하나씩 세요', '8 다음부터 이어 세요', '상자를 먼저 꽉 채워요', '잘 모르겠어요'] },
    know(env) {
      env.art_(knowArt());
      env.ask('count', '먼저 할 줄 아는 것! <em>10개</em> 상자와 낱개 <em>3개</em>는 모두 몇 개?', ['4개', '13개', '31개'], '13개', ['10개에 3개를 이어 세어 봐요.'], '맞아요! <em>10과 3</em>은 13이에요.', () => env.ready());
    },
    predict(env) {
      const st = env.st, P = st.pred;
      const done_ = () => env.say('<em>3개</em>가 남아요. 그래서 10과 3, <em>13</em>!', P.pick === '3개' ? '예상한 만큼 남았어요.' : '예상이랑 견주어 봐요.');
      if (P.done) { env.art_(doneArt()); done_(); env.ready('빼기도 해 보기 ▶'); return; }
      env.art_(basketArt());
      env.say('새 도토리 <em>5개</em>로 상자를 꽉 채우면, 밖에 몇 개가 <em>남을까</em>?', '먼저 골라 봐요.');
      const box1 = env.opts('c2'); let why = null, go_ = null;
      ['2개', '3개', '5개', '모르겠어요'].forEach(o => {
        const b = env.opt(box1, o);
        b.onclick = () => {
          P.pick = o; env.keep(); SFX.pop(); $$('.mw-opt', box1).forEach(x => x.classList.toggle('sel', x === b));
          if (why) return;
          const q = env.add('<div class="mw-say">왜 그렇게 골랐어요?</div>'); why = env.opts();
          ['상자의 빈칸을 세어 봤어요', '5개를 더 주워 와서', '8과 5를 견주어 봤어요', '그냥 그럴 것 같아요'].forEach(w => {
            const c = env.opt(why, w);
            c.onclick = () => {
              P.why = w; env.keep(); SFX.pop(); $$('.mw-opt', why).forEach(x => x.classList.toggle('sel', x === c));
              if (go_) return;
              go_ = env.go('📦 상자에 담아 보기'); env.reveal(go_);
              go_.onclick = () => { env.panel.innerHTML = ''; env.art_(doneArt()); P.done = 1; env.keep(); done_(); SFX.unlock(); env.ready('빼기도 해 보기 ▶'); };
            };
          });
          env.reveal(q); env.reveal(why);
        };
      });
    },
    plans(env) {
      const st = env.st;
      env.art_(svg(`${bg('#eaf6ff')}${two(10, 3)}${tx(400, 90, '13 − 5 = ?', 56)}`, '도토리 열세 개'));
      const head = env.say('이번엔 <em>13 − 5</em>. 낱개 3개에서 5개는 못 빼요! <em>네 가지</em>를 모두 해 봐요.');
      const list = env.opts('c2'), stack = env.opts('cmp');
      let asked = false;
      const card = k => { const v = PL[k]; return `<div class="mw-res">${v.name} → <b class="${v.ok ? '' : 'x'}">${v.ok ? '✅' : '❌'} ${v.result}</b><small>${v.note}</small></div>`; };
      const q = () => {
        if (asked || st.plans.length < 4) return; asked = true;
        head.innerHTML = '네 가지를 모두 해 봤어요. 견주어 봐요.';
        env.ask('same', '왜 <em>10</em>을 이용하면 빨리 알 수 있을까?', ['10의 짝을 알고 있어서', '10이 가장 큰 수라서', '상자가 네모라서'], '10의 짝을 알고 있어서',
          ['10에서 5를 빼면 몇인지 바로 알았나요?'],
          '발견했어요! <em>10의 짝</em>을 알면 10을 넘는 셈도 금방 해요.',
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
    explainArt: () => svg(`${bg('#fff8e8')}${tx(400, 100, '상자 두 개를 떠올려 봐요', 42)}${two(0, 0)}`, '빈 열 칸 상자 두 개'),
    concept,
    cards: [
      { t: '8 + 5는 5를 <em>2와 3</em>으로 갈라, 8과 2로 10을 만들어요.', say: '팔 더하기 오는 오를 이와 삼으로 갈라, 팔과 이로 십을 만들어요.' },
      { t: '13 − 5는 <em>10에서 5</em>를 빼고, 남은 3을 더해요.', say: '십삼 빼기 오는 십에서 오를 빼고, 남은 삼을 더해요.' },
      { t: '13 − 5는 <em>3을 먼저</em> 빼고, 2를 더 빼도 돼요.', say: '십삼 빼기 오는 삼을 먼저 빼고, 이를 더 빼도 돼요.' },
      { t: '더해지는 수가 <em>1 커지면</em> 합도 1 커져요.', say: '더해지는 수가 일 커지면 합도 일 커져요.' },
    ],
    practice: [u => u.gen(2, 0), u => u.gen(2, 1), u => u.boss(0), u => u.gen(3, 1)],
    now: { art: basketArt, q: '이제 다람이에게 <em>10이 넘는 수를 세는 방법</em>을 알려 줄까?', sub: '그 방법이 빠른 까닭도 말해 봐요.', picks: ['처음부터 하나씩 세', '10을 만들고 남은 수를 더해', '두 수를 나란히 붙여', '아직 잘 모르겠어요'] },
    wonder: ['100을 넘으면 어떻게 할까?', '세 수도 10을 만들어 더할까?', '손가락 없이도 빨리 할 수 있을까?', '지금은 없어요'],
    names: { count: '10과 몇', same: '10을 이용하는 까닭' },
    parentRows(rec, esc) {
      const P = rec.pred || {};
      const a = P.done ? `<li>8 + 5에서 상자 밖에 남는 수 예상: 「${esc(P.pick)}」(${esc(P.why)})</li>` : '';
      const b = (rec.plans || []).length ? `<li>13 − 5, 해 본 순서: ${rec.plans.map(k => PL[k] ? PL[k].name : k).join(' → ')}</li>` : '';
      return a || b ? `<ul>${a}${b}</ul>` : '';
    },
    tips: [
      '처음 녹음과 지금 녹음을 같이 듣고 “뭐가 달라졌어?”',
      '“7이랑 5를 더하면? 어떻게 알았어?” 하고 방법 물어보기',
      '집에서: 달걀판 두 개에 작은 물건을 담아 10 만들기',
      '틀려도 방법을 말하면 먼저 칭찬하기',
    ],
    notes: [
      '다람이의 도토리 상자는 이야기예요.',
      '교육과정: 1학년 2학기 「덧셈과 뺄셈(3)」(받아올림이 있는 덧셈, 받아내림이 있는 뺄셈, 10을 이용한 계산).',
    ],
  });
}
})();
