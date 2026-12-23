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
    visual: mCountTap(7, `<svg viewBox="-34 -48 68 92" width="1.25em" height="1.6em" aria-label="도토리">${acorn(0, 0)}</svg>`),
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

})();
