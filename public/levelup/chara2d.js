// 레벨업 데이즈 — 2D 만화 캐릭터(SVG). 꾸미기 규칙·아이템 목록은 avatar.js.
// 그림체: 가는 갈색 선 + 채도를 낮춘 수채화 톤, 동그란 얼굴, 크고 동그란 눈, 볼 터치.
import { itemOf, normalizeLook } from './avatar.js';

const INK = '#4d3c35';
const LW = 2.1;
const W = 200; // 캐릭터 그림 폭(viewBox)
const H = 300; // 캐릭터 그림 높이

// ---------- 색: 수채화 톤 ----------
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHsl([r, g, b]) {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  let h;
  if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (mx === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h / 6, s, l];
}
function hslToHex(h, s, l) {
  const f = (n) => {
    const k = (n + h * 12) % 12;
    const a = s * Math.min(l, 1 - l);
    const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(Math.max(0, Math.min(1, c)) * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}
/** 수채화 톤: 채도를 낮추고 종이색 쪽으로 살짝 밝게 */
export function soft(hex) {
  if (typeof hex !== 'string' || !hex.startsWith('#')) return hex;
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  return hslToHex(h, s * 0.7, l + (0.9 - l) * 0.14);
}
/** 밝기 조절(amt 음수면 그림자) */
export function tone(hex, amt) {
  if (typeof hex !== 'string' || !hex.startsWith('#')) return hex;
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  return hslToHex(h, Math.min(1, s * (amt < 0 ? 1.08 : 0.95)), Math.max(0, Math.min(1, l + amt)));
}

// ---------- 그리기 도구 ----------
const line = (fill, w = LW) => `fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (d, fill, w) => `<path d="${d}" ${line(fill, w)}/>`;
const Pn = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`; // 선 없이
const S = (d, color = INK, w = LW) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E = (cx, cy, rx, ry, fill, w) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${line(fill, w)}/>`;
const En = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
/** 좌우 대칭: 그림 가운데(x=100) 기준으로 뒤집은 복사본 */
const mirror = (svg) => `<g transform="translate(200 0) scale(-1 1)">${svg}</g>`;
const both = (svg) => svg + mirror(svg);

function starPath(cx, cy, r, inner = 0.45, n = 5) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + 'Z';
}
function heartPath(x, y, s) {
  return `M${x} ${y + s * 0.9}C${x - s * 1.3} ${y} ${x - s * 0.8} ${y - s} ${x} ${y - s * 0.35}C${x + s * 0.8} ${y - s} ${x + s * 1.3} ${y} ${x} ${y + s * 0.9}Z`;
}
/** 앞머리 끝: x1 → x0 로 가며 끝이 뾰족하고 옆은 둥근 머리 다발 n 개(jitter 는 다발마다 길이 차이) */
function zig(x1, x0, top, tip, n, jitter = []) {
  let d = '';
  const step = (x0 - x1) / n;
  for (let i = 0; i < n; i++) {
    const xa = x1 + step * i;
    const xb = xa + step;
    const lean = ((i + 0.5) / n - 0.5) * -step * 0.5; // 가운데로 살짝 모이게
    const xt = (xa + xb) / 2 + lean;
    const yt = tip + (jitter[i] || 0);
    d += `Q${(xa + step * 0.1).toFixed(1)} ${((top + yt) / 2 + 2).toFixed(1)} ${xt.toFixed(1)} ${yt}`;
    d += `Q${(xb - step * 0.25).toFixed(1)} ${((top + yt) / 2 - 1).toFixed(1)} ${xb.toFixed(1)} ${top + (i % 2 ? 2 : 0)}`;
  }
  return d;
}

// ---------- 몸 뼈대(정면, 어린이 만화 비율 약 3등신) ----------
const FACE = 'M57 80C57 45 77 31 100 31C123 31 143 45 143 80C143 106 125 125 100 125C75 125 57 106 57 80Z';
const SKIN_LINE = 2;
const LEG = { l: [80, 96], r: [104, 120], top: 206, bottom: 266 };
const TORSO = 'M70 137Q100 129 130 137L135 206L65 206Z';
const SLEEVE_LONG = 'M71 138Q59 142 56 162L50 198L62 200L67 166Z';
const SLEEVE_SHORT = 'M71 138Q59 142 57 160L66 164L69 152Z';
const ARM_SKIN = 'M58 158L51 198L62 200L67 162Z';
const HAND = [56, 203];

// ---------- 옷 ----------
// 색은 모두 soft() 를 거쳐 수채화 톤이 된다.
// top: 윗옷, sleeve: long|short|none, bottom: shorts|pants|skirt|long|none, legs: 다리(살색 null, 색, 또는 [줄무늬색1, 색2]),
// socks: 발목 양말/레그워머 색, shoes: 신발 색, boots: 긴 부츠, deco(c): 앞쪽 장식, back(c): 몸 뒤(망토 등)
const OUTFITS = {
  adventurer: {
    top: '#f1e6cf', bottom: 'shorts', bottomColor: '#8e5a33', legs: '#3a3440', shoes: '#7a4a2a', boots: true, sleeve: 'long', gloves: '#6b4428',
    deco: (c) =>
      P('M70 137L86 136L90 204L66 204Z', c('#2f7f86')) + P('M130 137L114 136L110 204L134 204Z', c('#2f7f86')) +
      S('M86 138L100 160L114 138', INK, 1.6) + S('M95 150L105 150M96 156L104 156', '#8e5a33', 1.4) +
      P('M65 194L135 194L135 203L65 203Z', c('#5e3a22')) + P('M95 192L105 192L105 205L95 205Z', c('#e2b04a')),
  },
  tee: {
    top: '#8fc3ea', bottom: 'pants', bottomColor: '#5d6f91', shoes: '#f3f0ea', sleeve: 'short',
    deco: (c) => P(heartPath(100, 166, 8), c('#f28fb0'), 1.6) + S('M88 137Q100 146 112 137', INK, 1.6),
  },
  hoodie: {
    top: '#f39a4a', bottom: 'pants', bottomColor: '#5f6066', shoes: '#3f3f46', sleeve: 'long',
    back: (c) => P('M72 128Q100 116 128 128L126 146Q100 138 74 146Z', c(tone('#f39a4a', -0.08))),
    deco: (c) =>
      S('M93 140L92 158M107 140L108 158', '#fff8ee', 2) + P('M78 176L122 176L126 198L74 198Z', c(tone('#f39a4a', -0.06)), 1.6) +
      S('M100 176L100 198', INK, 1.2),
  },
  training: {
    top: '#4f72c9', bottom: 'pants', bottomColor: '#4f72c9', shoes: '#f3f0ea', sleeve: 'long', stripe: '#ffffff',
    deco: () => S('M100 138L100 206', '#e9edf5', 2.2) + S('M100 140L100 150', INK, 1.2),
  },
  school: {
    top: '#3e4f8f', bottom: 'pants', femaleBottom: 'skirt', bottomColor: '#3a3c55', skirtColor: '#4b4e7a', shoes: '#3a2e2a', socks: '#f6f2ea', sleeve: 'long',
    deco: (c) =>
      P('M86 136L100 156L114 136L108 133L100 146L92 133Z', '#fbf7ef', 1.6) + P('M96 150L104 150L106 178L100 184L94 178Z', c('#d0474a'), 1.6),
  },
  pajama: {
    top: '#f6c6d6', bottom: 'pants', bottomColor: '#f6c6d6', shoes: '#ee8fb2', sleeve: 'long', dots: '#ffffff',
    deco: () => [148, 162, 176, 190].map((y) => En(100, y, 2.4, 2.4, '#fff', `stroke="${INK}" stroke-width="1"`)).join('') + S('M100 140L100 204', INK, 1.2),
  },
  wizard: {
    top: '#6a4fb3', bottom: 'long', bottomColor: '#6a4fb3', shoes: '#3b2f55', sleeve: 'long', cuff: '#e9c25a',
    deco: (c) => P(starPath(86, 176, 6), c('#f5d36b'), 1.2) + P(starPath(116, 214, 5), c('#f5d36b'), 1.2) + S('M100 140L100 262', c('#e9c25a'), 2.4),
  },
  knight: {
    top: '#c9d0da', bottom: 'pants', bottomColor: '#56608a', shoes: '#9aa3b2', boots: true, sleeve: 'long',
    deco: (c) =>
      P('M74 140Q100 134 126 140L124 196Q100 204 76 196Z', c('#dfe4ec'), 1.8) + P('M88 150L112 150L110 196L90 196Z', c('#3b5bab'), 1.6) +
      both(E(70, 140, 11, 8, c('#dfe4ec'), 1.8)),
  },
  suit: {
    top: '#2f3445', bottom: 'pants', bottomColor: '#2f3445', shoes: '#2a2220', sleeve: 'long',
    deco: (c) =>
      P('M86 136L100 170L114 136Z', '#fbf8f2', 1.6) + P('M97 142L103 142L105 168L100 174L95 168Z', c('#b33b48'), 1.4) +
      S('M86 136L94 176M114 136L106 176', INK, 1.6),
  },
  paladin: {
    top: '#eef1f6', bottom: 'pants', bottomColor: '#2d4fa8', shoes: '#dfe4ec', boots: true, sleeve: 'long',
    deco: (c) =>
      P('M74 140Q100 134 126 140L124 198Q100 206 76 198Z', c('#f4f6fa'), 1.8) + P('M90 150L110 150L110 200L90 200Z', c('#2d4fa8'), 1.6) +
      P('M100 158C96 162 96 168 100 172C104 168 104 162 100 158Z', c('#e9c25a'), 1.2) + S('M94 170L106 170', c('#e9c25a'), 2) +
      both(E(69, 141, 12, 9, c('#f4f6fa'), 1.8) + S('M60 141Q69 134 80 141', c('#e9c25a'), 2)),
  },
  hero: {
    top: '#3f63c4', bottom: 'pants', bottomColor: '#3f63c4', shoes: '#c4433f', boots: true, sleeve: 'long',
    back: (c) => P('M70 136Q100 130 130 136L156 268Q100 278 44 268Z', c('#c4433f')),
    deco: (c) => P(starPath(100, 166, 12), c('#f5d36b'), 1.6) + P('M65 194L135 194L135 202L65 202Z', c('#f5d36b'), 1.6),
  },
  idol: {
    top: '#f7a8c4', bottom: 'skirt', bottomColor: '#f7a8c4', skirtColor: '#f7a8c4', shoes: '#ffffff', socks: '#ffffff', sleeve: 'short', frill: true,
    deco: (c) => P(heartPath(100, 152, 9), c('#ffffff'), 1.4) + S('M64 236Q100 246 136 236', '#ffffff', 3),
  },
  king: {
    top: '#b8333f', bottom: 'long', bottomColor: '#b8333f', shoes: '#7a2a32', sleeve: 'long', cuff: '#fbf6ec',
    back: (c) => P('M68 134Q100 126 132 134L154 270Q100 280 46 270Z', c('#9a2633')),
    deco: (c) =>
      P('M66 136Q100 156 134 136L132 148Q100 166 68 148Z', '#fbf6ec', 1.6) + [80, 92, 108, 120].map((x) => En(x, 147, 1.6, 2.4, INK)).join('') +
      S('M100 160L100 262', c('#e9c25a'), 3),
  },
  // 사진 참고: 니트 조끼 + 큰 리본 + 체크 치마
  knitvest: {
    top: '#fbf7ef', bottom: 'shorts', femaleBottom: 'skirt', bottomColor: '#8a6448', skirtColor: '#c45b4a', plaid: '#8f3a33', shoes: '#c4523f', socks: '#fbf7ef', sleeve: 'long',
    deco: (c) =>
      P('M72 140L88 140L100 166L112 140L128 140L133 204L67 204Z', c('#d8b98a'), 1.8) +
      S('M72 196L128 196M74 200L126 200', tone(c('#d8b98a'), -0.1), 1.2) +
      P('M100 146L84 138L82 154Z', c('#c9443f'), 1.6) + P('M100 146L116 138L118 154Z', c('#c9443f'), 1.6) + E(100, 146, 4, 4, c('#c9443f'), 1.6),
  },
  // 사진 참고: 두 색 바람막이 + 반바지 + 줄무늬 타이츠 + 등산화
  windbreaker: {
    top: '#f4eee2', bottom: 'shorts', bottomColor: '#8a5a48', legs: ['#e8a0a8', '#f3d1c6'], shoes: '#8f4f63', boots: true, sleeve: 'long', sleeveColor: '#8f3f63',
    deco: (c) =>
      P('M70 137Q100 129 130 137L131 162L69 162Z', c('#8f3f63'), 1.8) + S('M100 132L100 206', c('#3fa39a'), 2.4) +
      P('M106 178L124 178L124 190L106 190Z', c('#e98ba5'), 1.4) + S('M78 132L118 200', INK, 1.4),
  },
  // 사진 참고: 분홍 후드 집업 + 여러 색 줄 치마 + 레그워머
  pinkhood: {
    top: '#f2b6c0', bottom: 'pants', femaleBottom: 'skirt', bottomColor: '#6d4a4f', skirtColor: '#efe1c8', skirtBands: ['#e9a86a', '#e7c25e', '#d9707a'], legs: '#7a3a42', socks: '#eadfd2', shoes: '#e9dcc6', boots: true, sleeve: 'long',
    back: (c) => P('M72 128Q100 116 128 128L126 146Q100 136 74 146Z', c('#c44d5e')),
    deco: (c) => S('M100 140L100 206', tone(c('#f2b6c0'), -0.18), 1.6) + S('M100 140L100 176', '#6b3b2c', 1) + E(100, 178, 3, 4, c('#9a5a3a'), 1.2),
  },
  // 사진 참고: 하늘색 더플 코트 + 단추 + 접어 올린 바지
  duffle: {
    top: '#a9d3dc', bottom: 'pants', bottomColor: '#5f7f87', cuffPants: '#7a9aa2', shoes: '#ee9aa6', sleeve: 'long',
    deco: (c) =>
      [152, 168, 184].map((y) => P(`M92 ${y}L100 ${y}`, 'none', 1.4) + E(104, y, 4, 2, c('#c97c4a'), 1.2)).join('') +
      P('M72 186L92 186L92 200L72 200Z', c('#e9a8a8'), 1.4) + S('M72 190L92 190', '#c94a4a', 1.6) +
      P('M78 134Q100 148 122 134L120 142Q100 156 80 142Z', c('#f2a9b5'), 1.6),
  },
  // 줄무늬 티 + 멜빵바지
  overalls: {
    top: '#f6f1e6', hstripe: '#e48a7a', bottom: 'pants', bottomColor: '#7d9cc6', shoes: '#e9dcc6', sleeve: 'short',
    deco: (c) =>
      P('M80 162L120 162L123 206L77 206Z', c('#7d9cc6'), 1.8) + S('M76 138L82 164M124 138L118 164', c('#7d9cc6'), 5) + S('M76 138L82 164M124 138L118 164', INK, 0.8) +
      both(E(83, 166, 2.6, 2.6, c('#e9c25a'), 1.2)) + P('M92 176L108 176L108 190L92 190Z', c(tone('#7d9cc6', -0.06)), 1.4),
  },
  // 동그란 깃 원피스
  dress: {
    top: '#f3d98a', bottom: 'skirt', bottomColor: '#f3d98a', skirtColor: '#f3d98a', shoes: '#c4523f', socks: '#fbf7ef', sleeve: 'short',
    deco: (c) => both(P('M100 140Q88 134 80 139Q84 152 100 147Z', '#fbf7ef', 1.6)) + [158, 172, 186].map((y) => E(100, y, 2.2, 2.2, c('#e48a7a'), 1)).join('') + S('M66 198L134 198', c('#e48a7a'), 3),
  },
  // 노란 우비 + 장화
  raincoat: {
    top: '#f4d35e', bottom: 'coat', bottomColor: '#f4d35e', legs: '#6f8fb0', shoes: '#e05a52', boots: true, sleeve: 'long',
    back: (c) => P('M70 128Q100 112 130 128L128 148Q100 136 72 148Z', c(tone('#f4d35e', -0.08))),
    deco: (c) => [154, 172, 190].map((y) => S(`M94 ${y}L106 ${y}`, c('#c9663a'), 3)).join('') + both(P('M72 182L88 180L88 194L72 196Z', c(tone('#f4d35e', -0.06)), 1.4)),
  },
  // 줄무늬 니트 + 청바지
  stripesweater: {
    top: '#f1e6cf', hstripe: '#8fa8d6', bottom: 'pants', bottomColor: '#6f8fb8', shoes: '#f3f0ea', sleeve: 'long',
    deco: (c) => P('M88 136Q100 144 112 136L112 141Q100 149 88 141Z', c('#8fa8d6'), 1.4),
  },
  // 세일러복
  sailor: {
    top: '#fbf8f1', bottom: 'pants', femaleBottom: 'skirt', bottomColor: '#3e4f8f', skirtColor: '#3e4f8f', pleats: true, shoes: '#3a2e2a', socks: '#fbf8f1', sleeve: 'long', cuff: '#3e4f8f',
    deco: (c) =>
      P('M70 137L86 136L100 168L114 136L130 137L126 156L106 176L94 176L74 156Z', c('#3e4f8f'), 1.8) + S('M76 152L94 172M124 152L106 172', '#fbf8f1', 1.6) +
      P('M92 166L108 166L104 174L100 192L96 174Z', c('#d0474a'), 1.6),
  },
  // 가디건 + 주름 치마
  cardigan: {
    top: '#b9cfae', bottom: 'pants', femaleBottom: 'skirt', bottomColor: '#8a7a6a', skirtColor: '#8f97b8', pleats: true, shoes: '#6b4a3a', socks: '#3f3f50', sleeve: 'long', cuff: '#a6bf9a',
    deco: (c) => P('M88 136L112 136L106 206L94 206Z', '#fbf7ef', 1.6) + [156, 172, 188].map((y) => E(91, y, 2, 2, c('#e9dcc6'), 1) + E(109, y, 2, 2, c('#e9dcc6'), 1)).join(''),
  },
  // 누빔 패딩
  puffer: {
    top: '#8fb3dd', quilt: true, bottom: 'pants', bottomColor: '#4c5470', shoes: '#e9dcc6', boots: true, sleeve: 'long',
    deco: (c) => P('M80 132Q100 126 120 132L122 144Q100 138 78 144Z', c(tone('#8fb3dd', -0.06)), 1.6) + S('M100 140L100 206', INK, 1.4),
  },
  // 유카타(꽃무늬) + 띠
  yukata: {
    top: '#e7eef8', flowers: '#f2a9b5', bottom: 'long', bottomColor: '#e7eef8', shoes: '#caa676', sleeve: 'long',
    deco: (c) => S('M86 136L108 176M114 136L104 156', INK, 1.6) + P('M66 178L134 178L135 196L65 196Z', c('#d0474a'), 1.8) + P('M112 180L128 172L126 190Z', c('#e9a8a8'), 1.4),
  },
};

function bottoms(o, female, c, sk) {
  const kind = female && o.femaleBottom ? o.femaleBottom : o.bottom;
  const col = c(o.bottomColor || '#5d6f91');
  let s = '';
  if (kind === 'shorts') s += P('M66 200L134 200L136 228L102 228L100 214L98 228L64 228Z', col);
  else if (kind === 'pants') {
    s += P('M66 200L134 200L124 266L103 266L100 218L97 266L76 266Z', col);
    if (o.cuffPants) s += both(P('M76 254L97 254L97 266L76 266Z', c(o.cuffPants), 1.6));
  } else if (kind === 'skirt') {
    const skc = c(o.skirtColor || o.bottomColor);
    s += P('M66 198L134 198L146 240Q100 250 54 240Z', skc);
    if (o.plaid) s += S('M76 202L68 240M92 200L88 246M108 200L112 246M124 202L132 240M60 222Q100 230 140 222', c(o.plaid), 1.4);
    if (o.skirtBands) o.skirtBands.forEach((b, i) => (s += S(`M${57 + i} ${226 + i * 5}Q100 ${236 + i * 5} ${143 - i} ${226 + i * 5}`, c(b), 3.2)));
    if (o.pleats) s += S('M78 202L72 242M90 200L88 246M100 200L100 247M110 200L112 246M122 202L128 242', tone(skc, -0.14), 1.3);
    if (o.frill) s += S('M56 240Q62 246 68 241Q74 247 80 242Q86 248 92 243Q98 249 104 243Q110 249 116 243Q122 248 128 242Q134 247 140 241Q146 246 146 240', '#ffffff', 2);
  } else if (kind === 'long') s += P('M66 200L134 200L146 264Q100 274 54 264Z', col);
  else if (kind === 'coat') s += P('M66 200L134 200L141 244Q100 252 59 244Z', col) + S('M100 204L100 248', tone(col, -0.16), 1.4);
  return sk ? '' : s;
}

function legs(o, c, skin) {
  let s = '';
  const legCol = Array.isArray(o.legs) ? null : o.legs ? c(o.legs) : skin;
  for (const [x0, x1] of [LEG.l, LEG.r]) {
    if (Array.isArray(o.legs)) {
      for (let y = LEG.top; y < LEG.bottom; y += 7) s += Pn(`M${x0} ${y}L${x1} ${y}L${x1} ${Math.min(LEG.bottom, y + 7)}L${x0} ${Math.min(LEG.bottom, y + 7)}Z`, c(o.legs[((y - LEG.top) / 7) % 2]));
      s += P(`M${x0} ${LEG.top}L${x1} ${LEG.top}L${x1} ${LEG.bottom}L${x0} ${LEG.bottom}Z`, 'none', SKIN_LINE);
    } else s += P(`M${x0} ${LEG.top}L${x1} ${LEG.top}L${x1} ${LEG.bottom}L${x0} ${LEG.bottom}Z`, legCol, SKIN_LINE);
    if (o.socks) s += P(`M${x0 - 1} ${o.boots ? 236 : 250}L${x1 + 1} ${o.boots ? 236 : 250}L${x1 + 1} 266L${x0 - 1} 266Z`, c(o.socks), 1.6) + (o.boots ? S(`M${x0} 244L${x1} 244M${x0} 252L${x1} 252`, tone(c(o.socks), -0.12), 1.2) : '');
  }
  return s;
}

function shoes(o, c) {
  const col = c(o.shoes || '#6b4a3a');
  const left = o.boots
    ? P('M77 246L98 246L99 280Q86 286 71 283Q70 272 77 266Z', col) + S('M78 256L98 256', tone(col, -0.15), 1.4)
    : P('M77 264L98 264L99 280Q86 286 71 283Q70 272 77 264Z', col) + S('M73 280Q86 284 99 279', tone(col, -0.18), 1.2);
  return left + mirror(left);
}

function torsoAndArms(o, c, skin, female) {
  const top = c(o.top);
  const sl = c(o.sleeveColor || o.top);
  let s = '';
  // 팔(소매)
  let arm = '';
  if (o.sleeve === 'short') arm += P(ARM_SKIN, skin, SKIN_LINE) + P(SLEEVE_SHORT, sl);
  else arm += P(SLEEVE_LONG, sl);
  if (o.stripe) arm += S('M66 142L58 196', o.stripe, 2.2);
  if (o.hstripe) arm += o.sleeve === 'short' ? S('M60 152L68 156', c(o.hstripe), 2.6) : S('M58 156L68 160M56 170L67 173M54 184L66 186', c(o.hstripe), 2.6);
  if (o.quilt) arm += S('M58 158L68 162M56 176L66 178', tone(sl, -0.14), 1.3);
  if (o.cuff) arm += P('M50 192L62 194L61 202L49 200Z', c(o.cuff), 1.6);
  if (o.frill) arm += S('M57 160Q62 166 68 162', '#ffffff', 2.4);
  s += arm + mirror(arm);
  // 몸통
  s += P(female ? 'M71 137Q100 129 129 137L132 172Q131 190 135 206L65 206Q69 190 68 172Z' : TORSO, top);
  if (o.hstripe) s += S([148, 158, 168, 178, 188, 198].map((y) => `M70 ${y}L130 ${y}`).join(''), c(o.hstripe), 3.2);
  if (o.quilt) s += S('M68 156Q100 162 132 156M67 176Q100 182 133 176M66 196Q100 202 134 196', tone(top, -0.14), 1.4);
  if (o.flowers) for (const [x, y] of [[80, 152], [118, 166], [88, 190], [124, 196], [76, 226], [116, 240], [96, 256]]) s += E(x, y, 3.4, 3.4, c(o.flowers), 1) + En(x, y, 1.2, 1.2, '#f6e7a8');
  if (o.dots) for (const [x, y] of [[78, 150], [120, 158], [90, 182], [114, 192], [76, 196]]) s += En(x, y, 2.6, 2.6, o.dots, 'opacity="0.9"');
  // 손
  const glove = o.gloves ? c(o.gloves) : skin;
  s += both(E(HAND[0], HAND[1], 6.5, 7, glove, SKIN_LINE));
  return s;
}

// ---------- 머리카락 ----------
// 머리 윗부분(돔) + 앞머리 톱니 + 얼굴 옆 머리. back 은 얼굴 뒤에, front 는 얼굴 위에 그린다.
function hairShapes(id, base) {
  const h = base;
  const dk = tone(base, -0.12);
  const strand = (d) => S(d, tone(base, -0.22), 1.3);
  const dome = (bang, side = 96) => `M53 ${side}C40 2 160 2 147 ${side}L141 72${bang}L59 72Z`;
  const std = (n, tip = 70, top = 56) => dome(zig(141, 59, top, tip, n, [0, -3, 2, -2, 3, -1]));
  const R = {
    short: () => ({ front: P(std(5)) + strand('M84 40Q90 50 88 58M112 40Q110 50 114 58') }),
    dandy: () => ({ front: P(dome('L130 70Q112 54 92 58Q74 62 59 74')) + strand('M120 36Q112 48 100 56') }),
    twoblock: () => ({
      front: P('M56 92C50 70 52 52 60 44L140 44C148 52 150 70 144 92L138 70L62 70Z', dk) + P(dome(zig(140, 60, 52, 66, 4), 70)) + strand('M88 38Q96 46 94 54'),
    }),
    bald: () => ({ front: En(116, 46, 10, 5, '#ffffff', 'opacity="0.55"') }),
    buzz: () => ({ front: P('M56 84C48 8 152 8 144 84Q140 58 100 54Q60 58 56 84Z', dk) }),
    bob: () => ({ back: P('M48 74C44 26 156 26 152 74L154 124Q100 134 46 124Z', h), front: P(std(6, 68), h) + both(P('M53 90L59 72L64 120L52 122Z', h)) }),
    long: () => ({
      back: P('M48 74C44 26 156 26 152 74L162 206Q100 218 38 206Z', h) + strand('M60 140L58 196M140 140L142 196'),
      front: P(std(6, 68), h) + both(P('M53 90L59 72L66 150L50 156Z', h)),
    }),
    spiky: () => ({
      front: P('M53 96C40 40 56 24 66 30L72 12L86 26L100 6L114 26L128 12L134 30C144 24 160 40 147 96L141 72' + zig(141, 59, 54, 72, 5, [2, -2, 3, 0, -3]) + 'L59 72Z', h),
    }),
    bun: () => ({ back: E(100, 22, 16, 14, h), front: P(std(5), h) }),
    ponytail: () => ({
      back: P('M126 34C170 30 176 96 160 150C156 168 148 178 142 182C150 150 150 100 132 66Z', h) + E(130, 38, 7, 6, '#6a3d2c', 1.8) + strand('M150 70Q160 110 152 160'),
      front: P(std(5, 70), h) + both(P('M54 92L59 72L64 104L55 108Z', h)),
    }),
    slick: () => ({ front: P('M53 92C40 2 160 2 147 92L142 64Q128 46 100 48Q72 46 58 64Z', h) + strand('M76 50Q92 36 118 38M82 58Q100 44 126 48') }),
    twin: () => ({
      back: both(P('M58 90C40 100 34 140 44 170C46 150 52 128 66 110Z', h) + E(58, 100, 6, 5, '#d0474a', 1.6)),
      front: P(std(6, 68), h),
    }),
    perm: () => ({
      front: P(dome('L141 72Q134 80 126 70Q118 80 110 66Q100 76 92 62Q82 74 74 62Q66 74 59 70', 98), h) + both(P('M50 98Q46 88 54 82Q50 72 58 72L62 108Q54 108 50 98Z', h)),
    }),
    curly: () => ({
      front:
        [[60, 64], [72, 50], [88, 40], [104, 36], [120, 40], [134, 50], [142, 64], [64, 82], [138, 82]].map(([x, y]) => E(x, y, 14, 13, h)).join('') +
        [[78, 64], [96, 60], [112, 62], [126, 68]].map(([x, y]) => E(x, y, 10, 9, h)).join(''),
    }),
    mohawk: () => ({ front: P('M56 84C48 8 152 8 144 84Q140 60 100 56Q60 60 56 84Z', dk) + P('M88 62L84 34L92 14L100 30L106 10L114 30L116 62Z', h) }),
  };
  const out = (R[id] || R.short)();
  // P(d) 처럼 색을 빼먹은 곳은 기본 머리색
  const fix = (s) => (s || '').replace(/fill="undefined"/g, `fill="${h}"`);
  return { back: fix(out.back), front: fix(out.front) };
}

// ---------- 얼굴 ----------
function irisColor(L) {
  const hc = itemOf('hairColor', L.hairColor).color;
  if (hc === 'rainbow') return '#8a6fd6';
  if (L.hairColor === 'black') return '#3e3a52';
  if (L.hairColor === 'brown' || L.hairColor === 'orange') return '#5a3a28';
  if (L.hairColor === 'silver') return '#5a6fb0';
  return tone(soft(hc), -0.3);
}
function eye(x, y, style, iris, side, female) {
  const ex = x;
  if (style === 'happy' || (style === 'wink' && side === 1)) return S(`M${ex - 8} ${y + 3}Q${ex} ${y - 8} ${ex + 8} ${y + 3}`, INK, 2.6);
  if (style === 'sleepy') return S(`M${ex - 8} ${y}Q${ex} ${y + 5} ${ex + 8} ${y}`, INK, 2.6) + S(`M${ex - 9} ${y - 5}L${ex + 9} ${y - 5}`, INK, 1.4);
  let s = '';
  if (style === 'heart') return P(heartPath(ex, y, 8), '#e8708f', 1.6) + En(ex - 3, y - 3, 1.8, 1.8, '#fff');
  if (style === 'star') return P(starPath(ex, y + 1, 9.5), '#f0c64e', 1.6) + En(ex - 2, y - 2, 1.8, 1.8, '#fff');
  // 동글눈: 진한 테두리 + 색 눈동자 + 큰 반짝이
  s += E(ex, y, 7.6, 10, '#fffdf8', 2);
  s += En(ex, y + 1.2, 6.2, 8.4, iris);
  s += En(ex, y + 4.5, 4.6, 4, tone(iris, 0.16), 'opacity="0.8"');
  s += En(ex, y + 0.5, 3.2, 4.4, tone(iris, -0.25));
  s += En(ex - 2.6, y - 3.6, 2.8, 3.1, '#ffffff');
  s += En(ex + 2.6, y + 4.4, 1.2, 1.2, '#ffffff');
  if (style === 'sparkle') s += Pn(starPath(ex + 2.5, y - 4.5, 3.4, 0.35, 4), '#ffffff');
  s += S(`M${ex - 8.5} ${y - 6}Q${ex} ${y - 13.5} ${ex + 8.5} ${y - 6}`, INK, 2.6);
  if (female) s += S(`M${ex + side * 8} ${y - 7}L${ex + side * 11.5} ${y - 9.5}`, INK, 1.8);
  return s;
}
function face(L, skin) {
  const female = L.gender === 'female';
  const iris = irisColor(L);
  const ey = 86;
  let s = '';
  // 볼 터치(수채화 번짐 + 빗금)
  s += both(En(71, 101, 9, 4.6, '#f2a19a', 'opacity="0.42"') + S('M66 101L68 98M70 102L72 99M74 102L76 99', '#e58c84', 1));
  // 눈썹(가늘게)
  s += both(S('M72 70Q79 66 86 69', tone(INK, 0.1), 1.6));
  s += `<g class="c2-eyes">${eye(79, ey, L.eyes, iris, -1, female) + eye(121, ey, L.eyes, iris, 1, female)}</g>`;
  // 코: 작은 점선
  s += S('M100 98L101 100', tone(skin, -0.28), 1.6);
  // 입
  const open = ['happy', 'sparkle', 'star', 'heart', 'wink'].includes(L.eyes);
  if (L.eyes === 'sleepy') s += E(100, 110, 2.6, 2.2, '#c96b66', 1.6);
  else if (open) s += P('M91 106Q100 108 109 106Q107 118 100 118Q93 118 91 106Z', '#cf6f69', 1.8) + Pn('M94 114Q100 111 106 114Q103 117.5 100 117.5Q97 117.5 94 114Z', '#f0a4a0');
  else s += S('M93 107Q100 112 107 107', INK, 1.8);
  return s;
}

// ---------- 모자·머리 장식 ----------
const HATS = {
  none: () => '',
  headband: (c) => P('M53 70Q100 46 147 70L147 79Q100 55 53 79Z', c('#e0524f'), 1.8),
  ribbon: (c) => P('M128 44L112 34L114 54Z', c('#ef8fb2'), 1.6) + P('M128 44L144 34L142 54Z', c('#ef8fb2'), 1.6) + E(128, 44, 4.5, 4.5, c('#e0709c'), 1.6),
  cap: (c) => P('M52 70C46 2 154 2 148 70Q100 58 52 70Z', c('#c0505a')) + P('M54 68Q100 56 148 68Q140 84 100 78Q62 76 54 68Z', c(tone('#c0505a', -0.1))) + S('M64 50Q100 36 136 50', '#f1e6cf', 3) + E(100, 26, 4, 3, c('#c0505a'), 1.4),
  // 사진 참고: 줄무늬 니트 비니
  beanie: (c) =>
    P('M52 70C44 0 156 0 148 70Z', c('#e08a4a')) + S('M58 46Q100 32 142 46M56 56Q100 44 144 56', c('#c9663a'), 3) +
    P('M50 64Q100 50 150 64L150 78Q100 64 50 78Z', c('#c9663a'), 1.8) + S('M62 64L62 74M76 60L76 70M90 58L90 68M104 58L104 68M118 59L118 69M132 61L132 71', tone(c('#c9663a'), -0.15), 1.2),
  // 똑딱 머리핀 두 개
  hairpin: (c) => `<g transform="rotate(-28 128 58)">${P('M116 55L140 55L140 60L116 60Z', c('#f5d36b'), 1.4)}${P('M118 65L140 65L140 70L118 70Z', c('#ef8fb2'), 1.4)}</g>`,
  // 머리 위 새싹
  sprout: (c) => S('M100 28L100 12', c('#6fae6a'), 2.4) + P('M100 14Q88 2 80 10Q88 20 100 14Z', c('#8fd08a'), 1.4) + P('M100 12Q112 0 120 8Q112 18 100 12Z', c('#8fd08a'), 1.4),
  // 큰 리본 머리띠
  bowband: (c) => P('M53 70Q100 44 147 70L147 76Q100 52 53 76Z', c('#e07a8a'), 1.6) + P('M122 40L102 26L104 52Z', c('#e07a8a'), 1.6) + P('M122 40L142 26L140 52Z', c('#e07a8a'), 1.6) + E(122, 40, 5, 5, c('#c9566a'), 1.6),
  // 벙거지 모자
  bucket: (c) => P('M58 60C56 10 144 10 142 60Z', c('#d9c7a0')) + P('M42 62Q100 44 158 62Q154 76 100 68Q46 76 42 62Z', c(tone('#d9c7a0', -0.06))) + S('M60 52Q100 44 140 52', c('#a98a5a'), 2.6),
  // 밀짚모자
  strawhat: (c) => E(100, 62, 66, 14, c('#ecd28c')) + P('M64 62C62 12 138 12 136 62Q100 54 64 62Z', c('#ecd28c')) + P('M64 54Q100 46 136 54L136 62Q100 54 64 62Z', c('#d0474a'), 1.6) + S('M44 60Q100 72 156 60', tone(c('#ecd28c'), -0.12), 1.2),
  // 베레모
  beret: (c) => P('M50 60Q42 22 96 18Q160 18 152 52Q144 64 100 62Q60 68 50 60Z', c('#b8424c')) + E(98, 18, 3, 3, c('#b8424c'), 1.4),
  // 털 귀마개
  earmuffs: (c) => `<path d="M58 80C52 10 148 10 142 80" fill="none" stroke="${c('#8a6fb0')}" stroke-width="6" stroke-linecap="round"/>` + both(E(56, 90, 12, 13, c('#f2e6ee'), 1.8) + S('M50 84Q56 80 62 84M50 92Q56 88 62 92', tone('#f2e6ee', -0.12), 1.2)),
  // 작은 티아라
  tiara: (c) => P('M76 46Q100 36 124 46L120 32L112 40L106 26L100 36L94 26L88 40L80 32Z', c('#f2c14e'), 1.6) + E(100, 34, 3, 3.6, c('#8fc3ea'), 1.2) + E(88, 40, 2, 2, c('#f2a9b5'), 1) + E(112, 40, 2, 2, c('#f2a9b5'), 1),
  flower: (c) => [0, 72, 144, 216, 288].map((a) => E(128 + Math.cos((a * Math.PI) / 180) * 6, 44 + Math.sin((a * Math.PI) / 180) * 6, 5, 5, c('#f6a6c1'), 1.4)).join('') + E(128, 44, 3.6, 3.6, c('#f5d36b'), 1.4),
  cat: (c, base) => both(P('M58 52L62 18L84 38Z', base) + Pn('M63 44L65 26L77 38Z', c('#f3b3c3'))),
  bunny: (c) => both(P('M74 40C64 4 70 -14 80 -12C90 -10 90 14 86 40Z', '#fbf8f2') + Pn('M77 34C72 8 76 -6 80 -5C85 -4 85 14 83 34Z', c('#f3b3c3'))),
  wizard: (c) => P('M42 64Q100 48 158 64Q150 74 100 70Q50 74 42 64Z', c('#5a3f9e')) + P('M62 62L104 -10L140 62Z', c('#6a4fb3')) + P(starPath(104, 34, 7), c('#f5d36b'), 1.2),
  helmet: (c) =>
    P('M50 92C38 -2 162 -2 150 92L140 94L138 72Q100 60 62 72L60 94Z', c('#e3e7ee')) + S('M56 72Q100 58 144 72', c('#e2b04a'), 3) +
    P('M100 22L96 8Q100 -2 104 8Z', c('#3b5bab'), 1.6) + E(100, 40, 6, 5, c('#3b5bab'), 1.4),
  halo: (c) => `<ellipse cx="100" cy="14" rx="30" ry="8" fill="none" stroke="${c('#f5d36b')}" stroke-width="5" opacity="0.9"/>` + `<ellipse cx="100" cy="14" rx="30" ry="8" fill="none" stroke="${INK}" stroke-width="1"/>`,
  horns: (c) => both(P('M66 44Q58 26 64 14Q70 30 78 38Z', c('#a33a3a'), 1.6)),
  crown: (c) => P('M68 38L68 14L80 28L92 8L100 24L108 8L120 28L132 14L132 38Z', c('#f2c14e'), 1.8) + E(100, 30, 3.5, 3.5, c('#d0474a'), 1.2) + E(82, 32, 2.6, 2.6, c('#3b8dd0'), 1.2) + E(118, 32, 2.6, 2.6, c('#3b8dd0'), 1.2),
};
const HAT_HIDES_TOP = new Set(['cap', 'beanie', 'wizard', 'helmet', 'bucket', 'strawhat', 'beret']);

// ---------- 얼굴 장식 ----------
const FACE_ITEMS = {
  none: () => '',
  glasses: () => `<circle cx="79" cy="86" r="12" fill="#ffffff" fill-opacity="0.18" stroke="${INK}" stroke-width="2"/><circle cx="121" cy="86" r="12" fill="#ffffff" fill-opacity="0.18" stroke="${INK}" stroke-width="2"/>` + S('M91 85Q100 80 109 85'),
  sunglasses: () => P('M64 78L94 78Q94 98 79 98Q64 98 64 78Z', '#2d2b3d') + P('M106 78L136 78Q136 98 121 98Q106 98 106 78Z', '#2d2b3d') + S('M94 80L106 80') + En(72, 83, 3, 2, '#fff', 'opacity="0.5"'),
  bandaid: () => `<g transform="rotate(-25 126 102)">${P('M112 97L140 97Q144 102 140 107L112 107Q108 102 112 97Z', '#f3cf9f', 1.4)}${Pn('M122 97L130 97L130 107L122 107Z', '#e6b382')}</g>`,
  starsticker: () => P(starPath(127, 101, 7), '#f5d36b', 1.4),
  heartsticker: () => P(heartPath(73, 101, 6), '#ef7fa5', 1.4),
  freckles: () => both([[66, 95], [71, 93], [76, 96], [69, 99], [74, 100]].map(([x, y]) => En(x, y, 1, 1, '#b07a5a')).join('')),
  whiskers: () => both(S('M58 96L72 99M57 102L72 102M58 108L72 105', INK, 1.4)),
  mustache: () => P('M100 104Q92 98 84 104Q90 110 100 106Q110 110 116 104Q108 98 100 104Z', '#5a3a2c', 1.4),
};

// ---------- 손 아이템 ----------
// 오른손(그림 오른쪽, 144,203) 기준. shield 는 왼손.
const R_HAND = [144, 203];
const HELD = {
  none: () => '',
  bottle: (c) => P('M138 182L150 182L151 214Q144 218 137 214Z', c('#9fd3ea'), 1.6) + P('M140 176L148 176L148 183L140 183Z', c('#4f72c9'), 1.4),
  book: (c) => P('M134 190L156 186L158 214L136 218Z', c('#d0474a'), 1.6) + S('M138 192L138 216', '#fbf7ef', 2),
  dumbbell: () => P('M126 200L162 200L162 206L126 206Z', '#6b6f7a', 1.4) + P('M124 192L132 192L132 214L124 214Z', '#4a4d57', 1.4) + P('M156 192L164 192L164 214L156 214Z', '#4a4d57', 1.4),
  coffee: (c) => P('M136 186L154 186L151 212L139 212Z', '#fbf7ef', 1.6) + P('M135 184L155 184L155 189L135 189Z', c('#6b4a3a'), 1.4) + P('M137 196L153 196L152 204L138 204Z', c('#a46a46'), 1.2),
  sword: (c) =>
    P('M141 190L141 112L145 104L149 112L149 190Z', c('#e6ebf2'), 1.6) + S('M145 112L145 188', '#b9c2d0', 1.2) +
    P('M132 190L158 190L158 196L132 196Z', c('#e2b04a'), 1.6) + P('M142 196L148 196L148 214L142 214Z', c('#3b5bab'), 1.4) + E(145, 216, 3.5, 3.5, c('#e2b04a'), 1.4),
  shield: () => '',
  swordshield: (c) => HELD.sword(c),
  wand: (c) => S('M144 206L156 160', '#fbf7ef', 3.4) + S('M144 206L156 160', INK, 1) + P(starPath(157, 154, 10), c('#f5d36b'), 1.6),
  trophy: (c) => P('M132 172L158 172Q158 194 145 196Q132 194 132 172Z', c('#f2c14e'), 1.6) + P('M141 196L149 196L150 206L140 206Z', c('#e2b04a'), 1.4) + P('M134 206L156 206L156 212L134 212Z', c('#8a5a33'), 1.4) + S('M132 176Q122 178 128 188M158 176Q168 178 162 188', INK, 1.6),
  icecream: (c) => P('M137 192L153 192L145 216Z', c('#e2b87a'), 1.6) + S('M140 196L150 206M150 196L142 206', tone(c('#e2b87a'), -0.18), 1) + E(145, 186, 9, 8, c('#f2a9b5'), 1.6) + E(145, 176, 7, 6.5, c('#b9e4cf'), 1.6) + En(142, 173, 2, 1.5, '#fff', 'opacity="0.8"'),
  bouquet: (c) =>
    [[136, 178, '#f2a9b5'], [150, 176, '#f6d06b'], [143, 168, '#e48a7a'], [154, 186, '#b49be0'], [134, 190, '#f6d06b']].map(([x, y, col]) => E(x, y, 6, 6, c(col), 1.4) + En(x, y, 2, 2, '#fff6d0')).join('') +
    P('M132 192L158 192L148 222L142 222Z', c('#efe1c8'), 1.6) + P('M140 198L150 198L148 206L142 206Z', c('#d0474a'), 1.2),
  umbrella: (c) =>
    S('M140 44L145 206', INK, 2.2) + S('M145 206Q146 214 140 214', INK, 2.2) +
    P('M76 46Q138 -14 200 46Q186 36 170 46Q154 36 138 46Q122 36 106 46Q90 36 76 46Z', c('#8fc3ea'), 1.8) + S('M138 2L138 46M106 46Q116 12 138 2M170 46Q160 12 138 2', tone(c('#8fc3ea'), -0.15), 1.2),
  // 사진 참고: 손에 쥔 풍선 다발
  balloon: (c) =>
    S('M145 200L124 70M145 200L148 60M145 200L168 80', tone(INK, 0.25), 1) +
    [['#bfe0f2', 124, 60], ['#f3c8d2', 168, 72], ['#cfe8c4', 148, 46]].map(([col, x, y]) => E(x, y, 15, 18, c(col), 1.6) + En(x - 5, y - 7, 3.5, 5, '#ffffff', 'opacity="0.7"')).join(''),
  // 사진 참고: 곰 인형
  bear: (c) =>
    E(145, 208, 11, 12, c('#e9d2b0'), 1.6) + E(145, 190, 10, 9, c('#e9d2b0'), 1.6) + E(137, 183, 3.6, 3.6, c('#e9d2b0'), 1.4) + E(153, 183, 3.6, 3.6, c('#e9d2b0'), 1.4) +
    En(141.5, 189, 1.2, 1.4, INK) + En(148.5, 189, 1.2, 1.4, INK) + E(145, 194, 2.6, 2, c('#f6ead8'), 1) + P('M138 198L145 202L152 198L150 204L140 204Z', c('#d0474a'), 1.2),
};
function shieldSvg(c) {
  return P('M38 178L74 178L74 198Q74 220 56 230Q38 220 38 198Z', c('#2d4fa8'), 1.8) + S('M41 181L71 181L71 198Q71 216 56 226Q41 216 41 198Z', c('#e9c25a'), 1.8) +
    P('M56 186C52 192 52 200 56 206C60 200 60 192 56 186Z', c('#e9c25a'), 1.2) + S('M49 202L63 202', c('#e9c25a'), 2);
}

// ---------- 후광 ----------
function aura(id, c, rankColor, uid, front) {
  const glow = (col, op = 0.55) =>
    `<radialGradient id="${uid}g"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="100" cy="150" rx="98" ry="140" fill="url(#${uid}g)"/>`;
  const sparkles = (col, pts) => pts.map(([x, y, r]) => Pn(starPath(x, y, r, 0.32, 4), col, `stroke="${INK}" stroke-width="0.8"`)).join('');
  if (front) {
    if (id === 'sparkle') return sparkles('#fff6c8', [[30, 60, 7], [172, 96, 6], [26, 170, 5], [176, 196, 7], [160, 30, 5]]);
    if (id === 'hearts') return [[30, 70, 7], [172, 110, 6], [24, 190, 5], [170, 210, 6]].map(([x, y, s]) => P(heartPath(x, y, s), c('#f48fb1'), 1.2)).join('');
    if (id === 'lightning') return both(P('M28 60L44 60L34 92L50 92L22 140L30 104L16 104Z', c('#f5d36b'), 1.4));
    if (id === 'golden') return sparkles('#ffe58a', [[28, 80, 6], [174, 70, 7], [22, 200, 6], [178, 180, 5]]);
    return '';
  }
  switch (id) {
    case 'soft': return glow('#fff4d6', 0.75);
    case 'blue': return glow('#7fb0ff', 0.6);
    case 'rank': return glow(rankColor, 0.6);
    case 'flame': return glow('#ff9a5a', 0.5) + both(P('M36 270C14 230 30 190 46 170C44 200 60 210 58 240C70 222 66 200 74 186C86 220 82 252 66 272Z', c('#f29a52'), 1.6));
    case 'rainbow': return ['#f28b82', '#f6c26b', '#f3e27a', '#9fd6a0', '#8fbfe8', '#b49be0'].map((col, i) => `<path d="M${10 + i * 7} 170A${90 - i * 7} ${110 - i * 7} 0 0 1 ${190 - i * 7} 170" fill="none" stroke="${c(col)}" stroke-width="7" opacity="0.8"/>`).join('');
    case 'wings': return both(P('M72 150C40 118 10 112 4 130C14 136 6 150 16 156C10 166 20 176 30 174C30 186 46 190 56 182C64 178 72 168 74 160Z', '#fbf8f2', 1.8) + S('M20 140Q46 146 68 156M24 160Q48 162 68 162', tone('#e9e2d4', -0.05), 1.2));
    case 'golden': return glow('#ffd76a', 0.7);
    case 'sparkle': case 'hearts': return glow('#fff1f5', 0.5);
    case 'lightning': return glow('#fff2a8', 0.55);
    default: return '';
  }
}

// ---------- 배경(수채화 톤) ----------
export const BG = {
  none: null,
  sky: ['#bfdcef', '#dcebf2', '#f4efe3'],
  sunset: ['#f3b58a', '#f2c7b4', '#f4e2d6'],
  forest: ['#cfe3c2', '#e3ecd0', '#efe7d2'],
  sakura: ['#f7dbe2', '#f8e8ea', '#f6efe6'],
  night: ['#2e3558', '#46507a', '#6a6f94'],
  flame: ['#f6d58a', '#f3a974', '#e9826f'],
  galaxy: ['#1f2140', '#3d3570', '#5b4a8c'],
  gold: ['#f7ecc4', '#f2db8e', '#e9c25a'],
};
export function bgCss(id) {
  const c = BG[id];
  return c ? `linear-gradient(180deg, ${c.join(', ')})` : '';
}
function bgSvg(id, uid, box) {
  const c = BG[id];
  if (!c) return '';
  const [x, y, w, h] = box;
  let s = `<linearGradient id="${uid}b" x1="0" y1="0" x2="0" y2="1">${c.map((col, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${col}"/>`).join('')}</linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${uid}b)"/>`;
  if (id === 'night' || id === 'galaxy') s += [[-20, 20], [30, 50], [180, 30], [220, 70], [140, 12], [-30, 120], [230, 150]].map(([sx, sy]) => Pn(starPath(sx, sy, 3, 0.4, 4), '#fff7d6')).join('');
  if (id === 'sakura') s += [[-20, 40], [40, 20], [180, 60], [220, 30], [-10, 160], [215, 180]].map(([sx, sy]) => En(sx, sy, 5, 3.4, '#f2b6c6', `transform="rotate(30 ${sx} ${sy})"`)).join('');
  if (id === 'forest') s += [-30, 20, 180, 230].map((tx) => Pn(`M${tx} 270L${tx + 22} 170L${tx + 44} 270Z`, '#a9c99a', 'opacity="0.7"')).join('');
  if (id === 'sky') s += [[-10, 50], [190, 90]].map(([cx, cy]) => En(cx, cy, 30, 10, '#ffffff', 'opacity="0.8"')).join('');
  if (y + h > 276) s += `<rect x="${x}" y="276" width="${w}" height="${y + h - 276}" fill="#000" opacity="0.04"/>`;
  return s;
}

// ---------- 전체 그림 ----------
let uidSeq = 0;
/**
 * 캐릭터 한 장(SVG 문자열).
 * opts.bg: 배경 포함 여부, opts.box: viewBox [x,y,w,h], opts.uid: 그림 안 id 앞머리(같은 화면에 여러 장일 때 겹치지 않게)
 */
export function renderSVG(look, { rankColor = '#adb5bd', bg = true, box = [-50, -4, 300, 300], uid, cls = '' } = {}) {
  const L = normalizeLook(look);
  const id = uid || `c${++uidSeq}`;
  const female = L.gender === 'female';
  const skinBase = itemOf('skin', L.skin).color;
  const skin = soft(skinBase);
  const hcRaw = itemOf('hairColor', L.hairColor).color;
  const rainbow = hcRaw === 'rainbow';
  const hairCol = rainbow ? `url(#${id}h)` : soft(hcRaw);
  const o = OUTFITS[L.outfit] || OUTFITS.tee;
  const c = (col) => soft(col);
  const hair = hairShapes(L.hair, rainbow ? '#b49be0' : hairCol);
  if (rainbow) {
    hair.back = hair.back.replace(/fill="#b49be0"/g, `fill="url(#${id}h)"`);
    hair.front = hair.front.replace(/fill="#b49be0"/g, `fill="url(#${id}h)"`);
  }
  const hatHides = HAT_HIDES_TOP.has(L.hat);

  let defs = '';
  if (rainbow) defs += `<linearGradient id="${id}h" x1="0" x2="1"><stop offset="0" stop-color="#f28b82"/><stop offset="0.3" stop-color="#f6d06b"/><stop offset="0.6" stop-color="#8fd0a8"/><stop offset="1" stop-color="#9e8fe0"/></linearGradient>`;

  const parts = [];
  if (bg) parts.push(bgSvg(L.bg, id, box));
  parts.push(aura(L.aura, c, rankColor, id, false));
  parts.push(`<ellipse cx="100" cy="284" rx="46" ry="6" fill="#3a2a22" opacity="0.13"/>`);
  if (o.back) parts.push(o.back(c));
  // 몸
  const body = [];
  body.push(hatHides && L.hair === 'bun' ? '' : hair.back);
  body.push(legs(o, c, skin));
  body.push(shoes(o, c));
  body.push(bottoms(o, female, c));
  body.push(torsoAndArms(o, c, skin, female));
  if (o.deco) body.push(o.deco(c));
  if (L.item === 'shield' || L.item === 'swordshield') body.push(shieldSvg(c));
  // 목·머리
  body.push(P('M94 118L106 118L106 136Q100 140 94 136Z', skin, SKIN_LINE));
  body.push(both(E(57, 88, 6, 8, skin, SKIN_LINE)));
  body.push(P(FACE, skin, SKIN_LINE));
  body.push(`<g class="c2-face">${face(L, skin)}</g>`);
  body.push(hair.front);
  body.push((HATS[L.hat] || HATS.none)(c, hairCol));
  body.push((FACE_ITEMS[L.face] || FACE_ITEMS.none)(c));
  body.push((HELD[L.item] || HELD.none)(c));
  parts.push(`<g class="c2-body">${body.join('')}</g>`);
  parts.push(aura(L.aura, c, rankColor, id, true));

  const [x, y, w, h] = box;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" class="${cls}" role="img" aria-label="캐릭터">${defs ? `<defs>${defs}</defs>` : ''}${parts.join('')}</svg>`;
}

export function lookKey(look, rankColor = '') {
  const L = normalizeLook(look);
  return [L.gender, L.skin, L.hair, L.hairColor, L.eyes, L.outfit, L.hat, L.face, L.item, L.aura, L.bg, L.aura === 'rank' ? rankColor : ''].join('.');
}

// ---------- 작은 그림(img) ----------
const imgCache = new Map();
export function avatarImg(look, { size = 96, rankColor = '#adb5bd', label = '캐릭터' } = {}) {
  const key = lookKey(look, rankColor);
  let src = imgCache.get(key);
  if (!src) {
    src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderSVG(look, { rankColor, uid: 'a' }));
    imgCache.set(key, src);
  }
  return `<img class="avatar chara" width="${size}" height="${size}" src="${src}" alt="${label}" draggable="false"/>`;
}
/** 예전(3D) 호환: 이제 그림이 바로 들어가므로 할 일이 없다 */
export function hydrateAvatars() {}

// ---------- 큰 캐릭터(무대) ----------
let viewer = null; // { stage, look, rankColor }
function drawStage(stage, look, rankColor, mood) {
  const L = normalizeLook(look);
  const shown = mood ? { ...L, eyes: mood } : L;
  stage.style.background = bgCss(L.bg) || '';
  stage.querySelector('.chara2d')?.remove();
  const wrap = document.createElement('div');
  wrap.className = 'chara2d';
  wrap.innerHTML = renderSVG(shown, { rankColor, bg: false, box: [-20, -16, 240, 306], uid: 'v', cls: 'c2-svg' });
  stage.prepend(wrap);
  return wrap;
}
/** 무대(.chara-stage)에 캐릭터를 그린다. 누르면 폴짝 뛰며 웃고, 좌우로 밀면 그쪽을 본다 */
export function mountViewer(root, look, { rankColor = '#adb5bd' } = {}) {
  const stage = root.querySelector('.chara-stage');
  if (!stage) return;
  viewer = { stage, look, rankColor };
  const wrap = drawStage(stage, look, rankColor);
  let x0 = null;
  let moved = false;
  const hint = stage.querySelector('.chara-hint');
  const seen = () => {
    hint?.classList.add('gone');
    try {
      localStorage.setItem('levelup-days-rotated', '1');
    } catch {
      /* 무시 */
    }
  };
  stage.onpointerdown = (e) => {
    x0 = e.clientX;
    moved = false;
  };
  stage.onpointermove = (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 24) {
      moved = true;
      stage.querySelector('.chara2d')?.classList.toggle('flip', dx < 0);
      seen();
    }
  };
  stage.onpointerup = () => {
    if (x0 !== null && !moved) {
      // 눌렀을 때: 폴짝 + 웃는 얼굴
      const cur = stage.querySelector('.chara2d');
      const flip = cur?.classList.contains('flip');
      const w = drawStage(stage, look, rankColor, 'happy');
      if (flip) w.classList.add('flip');
      w.classList.add('hop');
      clearTimeout(viewer?.t);
      if (viewer) viewer.t = setTimeout(() => {
        const back = drawStage(stage, look, rankColor);
        if (flip) back.classList.add('flip');
      }, 900);
      seen();
    }
    x0 = null;
  };
  stage.onpointercancel = () => (x0 = null);
  return wrap;
}
/** 예전 앞/옆/뒤 버튼 호환: 방향만 바꾼다(0 = 앞) */
export function spinTo(yaw) {
  viewer?.stage.querySelector('.chara2d')?.classList.toggle('flip', yaw < 0);
}
