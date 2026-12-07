// 레벨업 데이즈 — 귀여운 캐릭터(SVG)와 꾸미기 아이템. 아이템마다 해금 레벨(lv)이 있다.

export const SLOTS = [
  { id: 'gender', name: '성별', icon: '🚻' },
  { id: 'skin', name: '피부', icon: '🧑' },
  { id: 'hair', name: '헤어', icon: '💇' },
  { id: 'hairColor', name: '머리색', icon: '🎨' },
  { id: 'eyes', name: '눈', icon: '👀' },
  { id: 'outfit', name: '옷', icon: '👕' },
  { id: 'hat', name: '머리 장식', icon: '🎀' },
  { id: 'face', name: '얼굴 장식', icon: '👓' },
  { id: 'item', name: '손 아이템', icon: '🗡️' },
  { id: 'aura', name: '후광', icon: '💫' },
  { id: 'bg', name: '배경', icon: '🌅' },
];

export const ITEMS = {
  gender: [
    { id: 'male', name: '남자', lv: 1 },
    { id: 'female', name: '여자', lv: 1 },
  ],
  skin: [
    { id: 'peach', name: '복숭아', lv: 1, color: '#ffe3d1' },
    { id: 'light', name: '밝은', lv: 1, color: '#f8d0b0' },
    { id: 'tan', name: '구릿빛', lv: 1, color: '#e2ab82' },
    { id: 'brown', name: '갈색', lv: 1, color: '#b9805a' },
    { id: 'deep', name: '진한', lv: 1, color: '#8a5a3c' },
    { id: 'fairy', name: '요정빛', lv: 30, color: '#d6ecff' },
    { id: 'elf', name: '엘프빛', lv: 45, color: '#dff7d6' },
  ],
  hairColor: [
    { id: 'brown', name: '갈색', lv: 1, color: '#7a4a2a' },
    { id: 'black', name: '흑발', lv: 1, color: '#2d2b3d' },
    { id: 'blonde', name: '금발', lv: 3, color: '#f4cd5a' },
    { id: 'pink', name: '핑크', lv: 6, color: '#ff8fb9' },
    { id: 'sky', name: '하늘', lv: 10, color: '#74c0fc' },
    { id: 'mint', name: '민트', lv: 15, color: '#63e6be' },
    { id: 'purple', name: '보라', lv: 20, color: '#9775fa' },
    { id: 'red', name: '빨강', lv: 25, color: '#ff6b6b' },
    { id: 'silver', name: '은발', lv: 30, color: '#e3e8f2' },
    { id: 'rainbow', name: '무지개', lv: 45, color: 'rainbow' },
  ],
  hair: [
    { id: 'short', name: '짧은 머리', lv: 1 },
    { id: 'bob', name: '단발', lv: 1 },
    { id: 'long', name: '긴 생머리', lv: 2 },
    { id: 'spiky', name: '삐죽 머리', lv: 4 },
    { id: 'bun', name: '똥머리', lv: 7 },
    { id: 'ponytail', name: '포니테일', lv: 9 },
    { id: 'twin', name: '양갈래', lv: 12 },
    { id: 'curly', name: '뽀글 머리', lv: 16 },
  ],
  eyes: [
    { id: 'round', name: '동글눈', lv: 1 },
    { id: 'happy', name: '웃는 눈', lv: 1 },
    { id: 'sleepy', name: '졸린 눈', lv: 3 },
    { id: 'wink', name: '윙크', lv: 5 },
    { id: 'sparkle', name: '반짝눈', lv: 8 },
    { id: 'heart', name: '하트눈', lv: 18 },
    { id: 'star', name: '별눈', lv: 28 },
  ],
  outfit: [
    { id: 'tee', name: '티셔츠', lv: 1 },
    { id: 'hoodie', name: '후드티', lv: 2 },
    { id: 'training', name: '트레이닝복', lv: 5 },
    { id: 'school', name: '교복', lv: 8 },
    { id: 'pajama', name: '잠옷', lv: 11 },
    { id: 'wizard', name: '마법사 로브', lv: 14 },
    { id: 'knight', name: '기사 갑옷', lv: 20 },
    { id: 'suit', name: '정장', lv: 24 },
    { id: 'hero', name: '히어로 망토', lv: 30 },
    { id: 'idol', name: '아이돌 의상', lv: 35 },
    { id: 'king', name: '왕의 로브', lv: 50 },
  ],
  hat: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'headband', name: '머리띠', lv: 2 },
    { id: 'ribbon', name: '리본', lv: 4 },
    { id: 'cap', name: '야구모자', lv: 6 },
    { id: 'flower', name: '꽃핀', lv: 10 },
    { id: 'cat', name: '고양이 귀', lv: 13 },
    { id: 'bunny', name: '토끼 귀', lv: 17 },
    { id: 'wizard', name: '마법사 모자', lv: 22 },
    { id: 'halo', name: '천사 링', lv: 33 },
    { id: 'horns', name: '악마 뿔', lv: 40 },
    { id: 'crown', name: '왕관', lv: 50 },
  ],
  face: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'glasses', name: '동그란 안경', lv: 3 },
    { id: 'bandaid', name: '반창고', lv: 7 },
    { id: 'starsticker', name: '별 스티커', lv: 12 },
    { id: 'mustache', name: '콧수염', lv: 15 },
    { id: 'sunglasses', name: '선글라스', lv: 19 },
    { id: 'heartsticker', name: '하트 스티커', lv: 26 },
  ],
  item: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'bottle', name: '물병', lv: 2 },
    { id: 'book', name: '책', lv: 5 },
    { id: 'dumbbell', name: '아령', lv: 9 },
    { id: 'coffee', name: '커피', lv: 11 },
    { id: 'sword', name: '검', lv: 20 },
    { id: 'wand', name: '요술봉', lv: 27 },
    { id: 'trophy', name: '트로피', lv: 42 },
  ],
  bg: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'sky', name: '맑은 하늘', lv: 3 },
    { id: 'sunset', name: '노을', lv: 6 },
    { id: 'forest', name: '숲', lv: 10 },
    { id: 'sakura', name: '벚꽃', lv: 16 },
    { id: 'night', name: '별밤', lv: 21 },
    { id: 'flame', name: '불꽃', lv: 29 },
    { id: 'galaxy', name: '은하수', lv: 37 },
    { id: 'gold', name: '황금빛', lv: 48 },
  ],
  aura: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'sparkle', name: '반짝반짝', lv: 3 },
    { id: 'soft', name: '은은한 빛', lv: 5 },
    { id: 'hearts', name: '하트 뿅뿅', lv: 8 },
    { id: 'blue', name: '푸른 오라', lv: 12 },
    { id: 'rank', name: '랭크 오라', lv: 15 },
    { id: 'flame', name: '불꽃 오라', lv: 22 },
    { id: 'lightning', name: '번개', lv: 28 },
    { id: 'rainbow', name: '무지개 후광', lv: 34 },
    { id: 'wings', name: '천사 날개', lv: 40 },
    { id: 'golden', name: '황금 후광', lv: 50 },
  ],
};

export const DEFAULT_LOOK = { gender: 'male', skin: 'peach', hair: 'short', hairColor: 'brown', eyes: 'round', outfit: 'tee', hat: 'none', face: 'none', item: 'none', aura: 'none', bg: 'none' };

/** 성별에 맞춘 처음 모습 */
export function defaultLook(gender) {
  return gender === 'female' ? { ...DEFAULT_LOOK, gender: 'female', hair: 'long' } : { ...DEFAULT_LOOK };
}

export function itemOf(slot, id) {
  return ITEMS[slot].find((x) => x.id === id) || ITEMS[slot].find((x) => x.id === DEFAULT_LOOK[slot]);
}

export function isUnlocked(slot, id, level) {
  return itemOf(slot, id).lv <= level;
}

/** 성별을 바꿀 때: 머리가 다른 성별의 기본 머리면 새 성별의 기본 머리로 */
export function withGender(look, gender) {
  const other = gender === 'female' ? 'male' : 'female';
  const hair = look.hair === defaultLook(other).hair ? defaultLook(gender).hair : look.hair;
  return { ...look, gender, hair };
}

/** 저장된 꾸미기 값을 정리(모르는 값은 기본값) */
export function normalizeLook(look) {
  const out = { ...DEFAULT_LOOK };
  if (look && look.bg === 'aura') look = { ...look, bg: 'none' }; // 예전 기본 배경(빛나는 원)은 없앰
  for (const s of SLOTS) if (look && ITEMS[s.id].some((x) => x.id === look[s.id])) out[s.id] = look[s.id];
  return out;
}

/** oldLevel 초과 ~ newLevel 이하에서 새로 열린 아이템 */
export function unlockedBetween(oldLevel, newLevel) {
  const out = [];
  for (const s of SLOTS) for (const it of ITEMS[s.id]) if (it.lv > oldLevel && it.lv <= newLevel) out.push({ slot: s, item: it });
  return out;
}

export function nextUnlock(level) {
  let best = null;
  for (const s of SLOTS)
    for (const it of ITEMS[s.id]) if (it.lv > level && (!best || it.lv < best.item.lv)) best = { slot: s, item: it };
  return best;
}

// ---------- 그리기 ----------
let uid = 0;
const star = (cx, cy, r, fill, extra = '') => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
};
const heart = (cx, cy, s, fill) =>
  `<path d="M${cx} ${cy + s * 0.9} C${cx - s * 1.6} ${cy - s * 0.1} ${cx - s * 0.7} ${cy - s * 1.3} ${cx} ${cy - s * 0.4} C${cx + s * 0.7} ${cy - s * 1.3} ${cx + s * 1.6} ${cy - s * 0.1} ${cx} ${cy + s * 0.9}Z" fill="${fill}"/>`;

const CAP = 'M29 56 C25 8 95 8 91 56 L88 47 Q81 39 73 47 Q65 37 57 46 Q49 38 41 47 Q35 42 29 56Z';

function bgLayer(id, rankColor, p) {
  const circle = (fill) => `<circle cx="60" cy="62" r="57" fill="${fill}"/>`;
  const lin = (a, b) => `<linearGradient id="${p}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  switch (id) {
    case 'sky':
      return `<defs>${lin('#8fd0ff', '#e7f5ff')}</defs>${circle(`url(#${p}bg)`)}<g fill="#fff" opacity=".9"><ellipse cx="26" cy="38" rx="11" ry="6"/><ellipse cx="34" cy="34" rx="8" ry="6"/><ellipse cx="94" cy="28" rx="10" ry="5"/></g>`;
    case 'sunset':
      return `<defs>${lin('#ff922b', '#f783ac')}</defs>${circle(`url(#${p}bg)`)}<circle cx="60" cy="92" r="20" fill="#ffd43b" opacity=".55"/>`;
    case 'forest':
      return `<defs>${lin('#b2f2bb', '#2f9e44')}</defs>${circle(`url(#${p}bg)`)}<g fill="#2b8a3e"><path d="M14 88 L24 62 L34 88Z"/><path d="M86 86 L97 58 L108 86Z"/><path d="M4 80 L12 64 L20 80Z" opacity=".7"/></g>`;
    case 'sakura':
      return `<defs>${lin('#fff0f6', '#fcc2d7')}</defs>${circle(`url(#${p}bg)`)}<g fill="#f783ac" opacity=".75">${[
        [20, 30],
        [98, 40],
        [16, 80],
        [102, 84],
        [36, 14],
        [86, 14],
      ]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" transform="rotate(35 ${x} ${y})"/>`)
        .join('')}</g>`;
    case 'night':
      return `<defs>${lin('#1b1f4b', '#3b2f7a')}</defs>${circle(`url(#${p}bg)`)}<circle cx="94" cy="26" r="9" fill="#fff3bf"/><circle cx="98" cy="23" r="8" fill="#29285e"/>${[
        [22, 30],
        [34, 16],
        [16, 60],
        [104, 60],
        [80, 12],
      ]
        .map(([x, y]) => star(x, y, 3, '#fff3bf'))
        .join('')}`;
    case 'flame':
      return `<defs>${lin('#ffd43b', '#fa5252')}</defs>${circle(`url(#${p}bg)`)}<path d="M8 100 Q14 70 26 80 Q24 56 40 50 Q36 76 50 70 L60 118 L8 118Z M112 100 Q106 70 94 80 Q96 56 80 50 Q84 76 70 70 L60 118 L112 118Z" fill="#ff922b" opacity=".6"/>`;
    case 'galaxy':
      return `<defs><radialGradient id="${p}bg"><stop offset="0" stop-color="#9775fa"/><stop offset=".6" stop-color="#4c2a9e"/><stop offset="1" stop-color="#0b0f1e"/></radialGradient></defs>${circle(`url(#${p}bg)`)}<ellipse cx="60" cy="62" rx="56" ry="12" fill="#e5dbff" opacity=".18" transform="rotate(-20 60 62)"/>${[
        [20, 40],
        [100, 34],
        [28, 92],
        [96, 92],
        [60, 10],
      ]
        .map(([x, y]) => star(x, y, 3.2, '#fff'))
        .join('')}`;
    case 'gold':
      return `<defs><radialGradient id="${p}bg"><stop offset="0" stop-color="#fff3bf"/><stop offset="1" stop-color="#f59f00"/></radialGradient></defs>${circle(`url(#${p}bg)`)}${[
        [20, 34],
        [100, 30],
        [16, 86],
        [104, 88],
      ]
        .map(([x, y]) => star(x, y, 5, '#fff'))
        .join('')}`;
    default:
      return '';
  }
}

// 후광: 캐릭터 뒤에서 빛나는 효과
function auraLayer(id, rankColor, p) {
  const glow = (c, op = 0.9, r = 56) =>
    `<defs><radialGradient id="${p}au"><stop offset=".35" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="62" r="${r}" fill="url(#${p}au)"/>`;
  const ring = [
    [16, 40],
    [104, 36],
    [10, 74],
    [110, 78],
    [28, 14],
    [92, 12],
    [22, 100],
    [100, 104],
  ];
  switch (id) {
    case 'sparkle':
      return ring.map(([x, y], i) => star(x, y, i % 2 ? 3 : 4.5, i % 3 ? '#fff3bf' : '#a5d8ff')).join('');
    case 'soft':
      return glow('#fff9db', 0.75);
    case 'hearts':
      return glow('#ffdeeb', 0.5) + ring.map(([x, y], i) => heart(x, y, i % 2 ? 3 : 4.2, i % 2 ? '#ff8fab' : '#f06595')).join('');
    case 'blue':
      return glow('#4dabf7', 0.85);
    case 'rank':
      return glow(rankColor, 0.9);
    case 'flame':
      return `${glow('#ff922b', 0.6)}<path d="M18 112 Q8 84 22 66 Q22 80 30 82 Q24 58 38 40 Q38 60 46 64 L46 112Z M102 112 Q112 84 98 66 Q98 80 90 82 Q96 58 82 40 Q82 60 74 64 L74 112Z" fill="#ff6b6b" opacity=".8"/><path d="M24 112 Q18 92 28 80 Q30 92 36 94 Q34 78 42 66 L44 112Z M96 112 Q102 92 92 80 Q90 92 84 94 Q86 78 78 66 L76 112Z" fill="#ffd43b" opacity=".9"/>`;
    case 'lightning':
      return `${glow('#74c0fc', 0.55)}<path d="M20 20 L30 44 L22 46 L34 74 L18 50 L26 48Z M100 22 L90 46 L98 48 L86 76 L102 52 L94 50Z" fill="#ffe066" stroke="#fab005" stroke-width="1"/>`;
    case 'rainbow':
      return ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa']
        .map((c, i) => `<path d="M${8 + i * 5} 70 A${52 - i * 5} ${52 - i * 5} 0 0 1 ${112 - i * 5} 70" stroke="${c}" stroke-width="4.5" fill="none" opacity=".85"/>`)
        .join('');
    case 'wings':
      return `<g fill="#fff" stroke="#d0ebff" stroke-width="1.2"><path d="M40 92 Q10 96 4 70 Q14 74 18 70 Q6 60 8 44 Q20 56 26 54 Q22 40 30 30 Q36 54 46 82Z"/><path d="M80 92 Q110 96 116 70 Q106 74 102 70 Q114 60 112 44 Q100 56 94 54 Q98 40 90 30 Q84 54 74 82Z"/></g>`;
    case 'golden':
      return `${glow('#ffd43b', 0.8, 58)}${Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI) / 8;
        const x1 = (60 + Math.cos(a) * 36).toFixed(1);
        const y1 = (56 + Math.sin(a) * 36).toFixed(1);
        const x2 = (60 + Math.cos(a) * (i % 2 ? 50 : 58)).toFixed(1);
        const y2 = (56 + Math.sin(a) * (i % 2 ? 50 : 58)).toFixed(1);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fcc419" stroke-width="2.5" stroke-linecap="round"/>`;
      }).join('')}<circle cx="60" cy="56" r="38" fill="none" stroke="#ffe066" stroke-width="2.5"/>`;
    default:
      return '';
  }
}

function hairBack(style, c) {
  switch (style) {
    case 'bob':
      return `<path d="M26 52 Q23 88 38 88 L82 88 Q97 88 94 52Z" fill="${c}"/>`;
    case 'long':
      return `<path d="M28 50 Q18 108 36 112 L84 112 Q102 108 92 50Z" fill="${c}"/>`;
    case 'bun':
      return `<circle cx="60" cy="17" r="12" fill="${c}"/>`;
    case 'ponytail':
      return `<path d="M84 30 Q114 34 108 80 Q102 58 86 50Z" fill="${c}"/>`;
    case 'twin':
      return `<ellipse cx="23" cy="66" rx="9" ry="19" fill="${c}"/><ellipse cx="97" cy="66" rx="9" ry="19" fill="${c}"/>`;
    case 'curly':
      return [
        [30, 66],
        [90, 66],
        [27, 50],
        [93, 50],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}"/>`)
        .join('');
    default:
      return '';
  }
}

function hairFront(style, c) {
  switch (style) {
    case 'bob':
      return `<path d="M28 58 C23 6 97 6 92 58 L89 46 L31 46Z" fill="${c}"/>`;
    case 'spiky':
      return `<path d="M29 56 L22 38 L33 34 L28 18 L44 24 L48 8 L60 20 L72 8 L76 24 L92 18 L87 34 L98 38 L91 56 L87 46 L79 40 L71 47 L63 38 L55 47 L47 40 L39 47Z" fill="${c}"/>`;
    case 'curly':
      return `${[
        [36, 34],
        [48, 24],
        [60, 21],
        [72, 24],
        [84, 34],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`)
        .join('')}<path d="M30 52 Q32 36 46 38 Q52 46 60 40 Q68 46 74 38 Q88 36 90 52 Q84 42 60 44 Q36 42 30 52Z" fill="${c}"/>`;
    case 'twin':
      return `<path d="${CAP}" fill="${c}"/><circle cx="29" cy="48" r="4" fill="#ff8fb9"/><circle cx="91" cy="48" r="4" fill="#ff8fb9"/>`;
    case 'ponytail':
      return `<path d="${CAP}" fill="${c}"/><circle cx="88" cy="36" r="4" fill="#ff8fb9"/>`;
    default:
      return `<path d="${CAP}" fill="${c}"/>`;
  }
}

const EYE_L = [48, 60];
const EYE_R = [72, 60];
function eyes(style, gender) {
  const ink = '#2d2b3d';
  const round = ([x, y], rx = 4.2, ry = 5.2, iris = ink) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${iris}"/><circle cx="${x - 1.3}" cy="${y - 2}" r="1.7" fill="#fff"/><circle cx="${x + 1.4}" cy="${y + 1.6}" r=".8" fill="#fff"/>`;
  const arc = ([x, y], up = true) => `<path d="M${x - 4.5} ${y + (up ? 1 : -1)} Q${x} ${y + (up ? -5 : 4)} ${x + 4.5} ${y + (up ? 1 : -1)}" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  // 여자: 속눈썹 + 가는 눈썹, 남자: 굵은 눈썹
  const lash = ([x, y]) => (x < 60 ? `<path d="M${x - 4} ${y - 4} L${x - 7} ${y - 6.5} M${x - 2} ${y - 5.2} L${x - 3.6} ${y - 8.5}" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>` : `<path d="M${x + 4} ${y - 4} L${x + 7} ${y - 6.5} M${x + 2} ${y - 5.2} L${x + 3.6} ${y - 8.5}" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`);
  const female = gender === 'female';
  const brows = female
    ? `<path d="M43 49.5 Q48 47.5 52.5 49.5 M67.5 49.5 Q72 47.5 77 49.5" stroke="#7a4a2a" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>`
    : `<path d="M42.5 50 Q48 46.5 53.5 49.5 M66.5 49.5 Q72 46.5 77.5 50" stroke="#4a3328" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const lashes = female && ['round', 'sparkle', 'wink', 'sleepy'].includes(style) ? (style === 'wink' ? lash(EYE_L) : lash(EYE_L) + lash(EYE_R)) : '';
  return brows + lashes + eyeShapes(style, round, arc, ink);
}

function eyeShapes(style, round, arc, ink) {
  switch (style) {
    case 'happy':
      return arc(EYE_L) + arc(EYE_R);
    case 'sleepy':
      return arc(EYE_L, false) + arc(EYE_R, false);
    case 'wink':
      return round(EYE_L) + arc(EYE_R);
    case 'sparkle':
      return [EYE_L, EYE_R]
        .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="6.2" fill="#5f3dc4"/><ellipse cx="${x}" cy="${y + 2}" rx="3.4" ry="3" fill="#9775fa"/><circle cx="${x - 1.6}" cy="${y - 2.4}" r="2.1" fill="#fff"/><circle cx="${x + 2}" cy="${y + 2.2}" r="1" fill="#fff"/>`)
        .join('');
    case 'heart':
      return heart(EYE_L[0], EYE_L[1], 4.4, '#f03e7f') + heart(EYE_R[0], EYE_R[1], 4.4, '#f03e7f');
    case 'star':
      return star(EYE_L[0], EYE_L[1], 6, '#fcc419', 'stroke="#f08c00" stroke-width=".8"') + star(EYE_R[0], EYE_R[1], 6, '#fcc419', 'stroke="#f08c00" stroke-width=".8"');
    default:
      return round(EYE_L) + round(EYE_R);
  }
}

const BODY = 'M37 122 Q37 86 60 84 Q83 86 83 122Z';
function outfitBack(id) {
  if (id === 'hero') return `<path d="M36 90 L22 122 H98 L84 90Z" fill="#e03131"/>`;
  if (id === 'king') return `<path d="M36 90 L20 122 H100 L84 90Z" fill="#7048e8"/>`;
  if (id === 'wizard') return '';
  return '';
}
function outfit(id) {
  const b = (fill) => `<path d="${BODY}" fill="${fill}"/>`;
  switch (id) {
    case 'hoodie':
      return `${b('#ff922b')}<path d="M45 88 Q60 98 75 88" stroke="#e8590c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M56 93 V103 M64 93 V103" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><rect x="50" y="108" width="20" height="9" rx="3" fill="#e8590c"/>`;
    case 'training':
      return `${b('#4263eb')}<path d="M60 86 V122" stroke="#dbe4ff" stroke-width="1.5"/><path d="M44 92 V122 M76 92 V122" stroke="#fff" stroke-width="3"/><path d="M53 85 L60 92 L67 85" stroke="#fff" stroke-width="2" fill="none"/>`;
    case 'school':
      return `${b('#364fc7')}<path d="M48 85 L60 99 L72 85 L66 84 L60 92 L54 84Z" fill="#fff"/>${bow(60, 98, '#fa5252', 5)}`;
    case 'pajama':
      return `${b('#ffc9de')}${[
        [48, 96],
        [70, 94],
        [58, 108],
        [44, 112],
        [76, 110],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`)
        .join('')}<circle cx="60" cy="88" r="2" fill="#f783ac"/>`;
    case 'wizard':
      return `${b('#5f3dc4')}<rect x="38" y="104" width="44" height="5" fill="#fcc419"/>${star(48, 94, 3.5, '#fcc419')}${star(72, 115, 3, '#fcc419')}<path d="M52 85 L60 96 L68 85" fill="#4c2a9e"/>`;
    case 'knight':
      return `${b('#ced4da')}<path d="M44 90 Q60 84 76 90 L74 112 Q60 120 46 112Z" fill="#adb5bd" stroke="#868e96" stroke-width="1.2"/><circle cx="60" cy="100" r="5" fill="#fcc419" stroke="#f08c00"/>`;
    case 'suit':
      return `${b('#2b2d42')}<path d="M53 85 L60 102 L67 85Z" fill="#fff"/><path d="M58.5 88 L61.5 88 L63 100 L60 104 L57 100Z" fill="#e03131"/>`;
    case 'hero':
      return `${b('#1c7ed6')}<path d="M48 98 L60 92 L72 98 L60 112Z" fill="#fcc419"/>${star(60, 101, 4, '#e03131')}`;
    case 'idol':
      return `${b('#f783ac')}<path d="M38 112 Q42 118 46 112 Q50 118 54 112 Q58 118 62 112 Q66 118 70 112 Q74 118 78 112 Q82 118 83 114 V122 H37 V114Z" fill="#fff"/>${star(60, 97, 5, '#fff')}${bow(60, 87, '#fff', 4)}`;
    case 'king':
      return `${b('#c92a2a')}<path d="M40 92 Q60 82 80 92 Q78 98 60 96 Q42 98 40 92Z" fill="#fff"/>${[
        [48, 92],
        [56, 90],
        [64, 90],
        [72, 92],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#212529"/>`)
        .join('')}<circle cx="60" cy="104" r="2" fill="#fcc419"/><circle cx="60" cy="113" r="2" fill="#fcc419"/>`;
    default:
      return `${b('#74c0fc')}<path d="M52 85 Q60 93 68 85" stroke="#fff" stroke-width="2" fill="none"/>${heart(68, 104, 3.2, '#fff')}`;
  }
}
function bow(x, y, c, s) {
  return `<path d="M${x} ${y} L${x - s * 1.6} ${y - s} L${x - s * 1.6} ${y + s}Z M${x} ${y} L${x + s * 1.6} ${y - s} L${x + s * 1.6} ${y + s}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="${s * 0.45}" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width=".6"/>`;
}

function hat(id, hairC) {
  switch (id) {
    case 'headband':
      return `<path d="M30 46 Q60 22 90 46" stroke="#ff6b6b" stroke-width="5" fill="none" stroke-linecap="round"/>${bow(84, 36, '#ff6b6b', 4)}`;
    case 'ribbon':
      return bow(84, 26, '#ff8fb9', 8);
    case 'cap':
      return `<path d="M30 40 Q30 12 60 12 Q90 12 90 40Z" fill="#4dabf7"/><path d="M58 38 Q92 32 106 42 Q88 48 58 42Z" fill="#1c7ed6"/><circle cx="60" cy="13" r="3" fill="#1c7ed6"/>`;
    case 'flower':
      return `<g transform="translate(86 32)">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(Math.cos((a * Math.PI) / 180) * 5).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * 5).toFixed(1)}" r="4.4" fill="#fff0f6" stroke="#f783ac" stroke-width=".8"/>`).join('')}<circle r="3.2" fill="#fcc419"/></g>`;
    case 'cat':
      return `<path d="M31 36 L33 10 L52 24Z" fill="${hairC}"/><path d="M89 36 L87 10 L68 24Z" fill="${hairC}"/><path d="M35 30 L36 17 L46 25Z M85 30 L84 17 L74 25Z" fill="#ffb3c6"/>`;
    case 'bunny':
      return `<ellipse cx="47" cy="12" rx="6.5" ry="15" fill="#fff" transform="rotate(-12 47 12)"/><ellipse cx="73" cy="12" rx="6.5" ry="15" fill="#fff" transform="rotate(12 73 12)"/><ellipse cx="47" cy="13" rx="3" ry="10" fill="#ffc9de" transform="rotate(-12 47 13)"/><ellipse cx="73" cy="13" rx="3" ry="10" fill="#ffc9de" transform="rotate(12 73 13)"/>`;
    case 'wizard':
      return `<path d="M36 30 L66 -2 L84 30Z" fill="#5f3dc4"/><ellipse cx="60" cy="30" rx="32" ry="6" fill="#4c2a9e"/>${star(64, 16, 4, '#fcc419')}`;
    case 'halo':
      return `<ellipse cx="60" cy="9" rx="20" ry="5" fill="none" stroke="#ffd43b" stroke-width="3.5" style="filter:drop-shadow(0 0 3px #fff3bf)"/>`;
    case 'horns':
      return `<path d="M36 30 Q26 14 32 6 Q36 20 46 24Z M84 30 Q94 14 88 6 Q84 20 74 24Z" fill="#c92a2a"/>`;
    case 'crown':
      return `<path d="M40 28 L42 8 L51 18 L60 2 L69 18 L78 8 L80 28Z" fill="#fcc419" stroke="#f08c00" stroke-width="1.2"/><circle cx="60" cy="20" r="2.6" fill="#e03131"/><circle cx="48" cy="22" r="2" fill="#4dabf7"/><circle cx="72" cy="22" r="2" fill="#4dabf7"/>`;
    default:
      return '';
  }
}

function face(id) {
  switch (id) {
    case 'glasses':
      return `<g stroke="#495057" stroke-width="1.8" fill="rgba(255,255,255,.18)"><circle cx="${EYE_L[0]}" cy="${EYE_L[1]}" r="7.5"/><circle cx="${EYE_R[0]}" cy="${EYE_R[1]}" r="7.5"/></g><path d="M55.5 59 Q60 56 64.5 59" stroke="#495057" stroke-width="1.8" fill="none"/>`;
    case 'sunglasses':
      return `<path d="M39 54 H57 Q57 66 48 66 Q39 66 39 54Z M63 54 H81 Q81 66 72 66 Q63 66 63 54Z" fill="#212529"/><path d="M57 56 H63" stroke="#212529" stroke-width="2.4"/><path d="M42 57 L46 57" stroke="#fff" stroke-width="1.4" opacity=".7"/>`;
    case 'bandaid':
      return `<g transform="rotate(-25 79 68)"><rect x="72" y="65" width="14" height="6" rx="3" fill="#f6c99b"/><rect x="77" y="65" width="4" height="6" fill="#eab07c"/></g>`;
    case 'starsticker':
      return star(80, 68, 4, '#fcc419');
    case 'heartsticker':
      return heart(40, 68, 3.4, '#f06595');
    case 'mustache':
      return `<path d="M60 67 Q54 63 50 67 Q47 70 44 67 Q47 74 54 70 Q58 69 60 68 Q62 69 66 70 Q73 74 76 67 Q73 70 70 67 Q66 63 60 67Z" fill="#5c3d2e"/>`;
    default:
      return '';
  }
}

function item(id) {
  switch (id) {
    case 'bottle':
      return `<rect x="85" y="88" width="10" height="22" rx="3.5" fill="#a5d8ff" stroke="#4dabf7" stroke-width="1.2"/><rect x="86.5" y="84" width="7" height="5" rx="1.5" fill="#1c7ed6"/>`;
    case 'book':
      return `<g transform="rotate(-10 92 100)"><rect x="83" y="89" width="18" height="22" rx="2" fill="#e03131"/><rect x="85" y="91" width="14" height="18" fill="#fff4e6"/><path d="M88 96 H96 M88 100 H96 M88 104 H94" stroke="#ced4da" stroke-width="1.2"/></g>`;
    case 'dumbbell':
      return `<rect x="80" y="102" width="22" height="3.5" rx="1.5" fill="#868e96"/><rect x="78" y="96" width="6" height="16" rx="2" fill="#495057"/><rect x="98" y="96" width="6" height="16" rx="2" fill="#495057"/>`;
    case 'coffee':
      return `<path d="M84 94 H98 L96 112 H86Z" fill="#fff"/><rect x="84" y="99" width="14" height="6" fill="#a47148"/><path d="M98 98 Q104 100 98 106" stroke="#fff" stroke-width="2" fill="none"/><path d="M88 90 Q86 86 89 83 M93 90 Q91 86 94 83" stroke="#dee2e6" stroke-width="1.3" fill="none"/>`;
    case 'sword':
      return `<path d="M88 56 L94 56 L94 98 L91 102 L88 98Z" fill="#e9ecef" stroke="#adb5bd" stroke-width="1"/><rect x="83" y="98" width="16" height="4" rx="2" fill="#fcc419"/><rect x="89" y="102" width="4" height="10" fill="#7a4a2a"/>`;
    case 'wand':
      return `<path d="M88 112 L96 78" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${star(97, 74, 8, '#fcc419', 'stroke="#f08c00" stroke-width="1"')}<circle cx="106" cy="66" r="1.6" fill="#fff"/><circle cx="104" cy="84" r="1.2" fill="#fff"/>`;
    case 'trophy':
      return `<path d="M82 84 H102 Q102 100 92 102 Q82 100 82 84Z" fill="#fcc419" stroke="#f08c00"/><path d="M82 87 Q76 88 80 95 M102 87 Q108 88 104 95" stroke="#f08c00" stroke-width="2" fill="none"/><rect x="89" y="102" width="6" height="6" fill="#f08c00"/><rect x="84" y="108" width="16" height="5" rx="1.5" fill="#7a4a2a"/>`;
    default:
      return '';
  }
}

/**
 * 캐릭터 SVG.
 * @param look 꾸미기 값(DEFAULT_LOOK 모양)
 * @param rankColor 배경 '랭크 오라'에 쓰는 색
 */
export function renderAvatar(look, { size = 96, rankColor = '#adb5bd', title = '' } = {}) {
  const L = normalizeLook(look);
  const p = `av${++uid}`;
  const skin = itemOf('skin', L.skin).color;
  const hc = itemOf('hairColor', L.hairColor).color;
  let defs = '';
  let hairC = hc;
  if (hc === 'rainbow') {
    defs = `<defs><linearGradient id="${p}rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".3" stop-color="#fcc419"/><stop offset=".55" stop-color="#51cf66"/><stop offset=".8" stop-color="#4dabf7"/><stop offset="1" stop-color="#9775fa"/></linearGradient></defs>`;
    hairC = `url(#${p}rb)`;
  }
  const solidHair = hc === 'rainbow' ? '#9775fa' : hc;
  return `<svg class="avatar" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${title || '캐릭터'}">${defs}
    ${bgLayer(L.bg, rankColor, p)}
    ${auraLayer(L.aura, rankColor, p)}
    ${outfitBack(L.outfit)}
    ${hairBack(L.hair, hairC)}
    ${outfit(L.outfit)}
    ${item(L.item)}
    <circle cx="40" cy="108" r="5.5" fill="${skin}"/><circle cx="86" cy="104" r="5.5" fill="${skin}"/>
    <circle cx="60" cy="56" r="30" fill="${skin}"/>
    <ellipse cx="39" cy="68" rx="5.5" ry="3.4" fill="#ff8fab" opacity=".55"/><ellipse cx="81" cy="68" rx="5.5" ry="3.4" fill="#ff8fab" opacity=".55"/>
    ${eyes(L.eyes, L.gender)}
    <path d="M55.5 69 Q57.8 72 60 69.4 Q62.2 72 64.5 69" stroke="${L.gender === 'female' ? '#d6336c' : '#8a4b3a'}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${face(L.face)}
    ${hairFront(L.hair, hairC)}
    ${hat(L.hat, solidHair === '#e3e8f2' ? '#ced4da' : solidHair)}
  </svg>`;
}
