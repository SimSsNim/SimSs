// 레벨업 데이즈 — 도트(32×32 픽셀) 캐릭터와 꾸미기 아이템. 아이템마다 해금 레벨(lv)이 있다.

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
    { id: 'twoblock', name: '투블럭', lv: 1 },
    { id: 'bald', name: '대머리', lv: 1 },
    { id: 'bob', name: '단발', lv: 1 },
    { id: 'long', name: '긴 생머리', lv: 2 },
    { id: 'buzz', name: '반삭', lv: 2 },
    { id: 'dandy', name: '댄디컷', lv: 3 },
    { id: 'spiky', name: '삐죽 머리', lv: 4 },
    { id: 'bun', name: '똥머리', lv: 7 },
    { id: 'ponytail', name: '포니테일', lv: 9 },
    { id: 'slick', name: '올백', lv: 11 },
    { id: 'twin', name: '양갈래', lv: 12 },
    { id: 'perm', name: '가르마펌', lv: 14 },
    { id: 'curly', name: '뽀글 머리', lv: 16 },
    { id: 'mohawk', name: '모히칸', lv: 19 },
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

// ---------- 도트 그리기 ----------
// 32×32 격자에 부품(x, y, 줄 목록)을 찍는다. 줄의 '.' 은 비움, 다른 글자는 팔레트의 색.
const N = 32;
const OUTLINE = '#2b2238';

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255;
  let g = (n >> 8) & 255;
  let b = n & 255;
  const f = (c) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  r = f(r);
  g = f(g);
  b = f(b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

const P = (x, y, lines) => ({ x, y, lines });

function stamp(grid, part, pal) {
  part.lines.forEach((line, dy) => {
    const y = part.y + dy;
    if (y < 0 || y >= N) return;
    for (let dx = 0; dx < line.length; dx++) {
      const ch = line[dx];
      if (ch === '.' || ch === ' ') continue;
      const x = part.x + dx;
      if (x < 0 || x >= N) continue;
      const col = typeof pal[ch] === 'function' ? pal[ch](x, y) : pal[ch];
      if (col) grid[y][x] = col;
    }
  });
}

// --- 몸(머리+몸통) ---
const HEAD = P(8, 6, [
  '..oooooooooooo..',
  '.osssssssssssso.',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'osssssssssssssso',
  'oSssssssssssssSo',
  '.oSSssssssssSSo.',
  '..oooooooooooo..',
]);
const NECK = P(14, 20, ['oSSo']);
const BODY = P(8, 21, [
  '..occcccccccco..',
  '.oCccccccccccCo.',
  'oCCccccccccccCCo',
  'oCCccccccccccCCo',
  'oCCccccccccccCCo',
  'ossccccccccccsso',
  'ossCccccccccCsso',
]);
const LEGS = P(10, 28, ['oppppppppppo', 'oppppooppppo', 'offffooffffo', '.oooo..oooo.']);

// --- 눈 ---
const EYES = {
  round: [P(11, 12, ['we', 'ee', 'ee']), P(19, 12, ['we', 'ee', 'ee'])],
  happy: [P(10, 12, ['.ee.', 'e..e']), P(18, 12, ['.ee.', 'e..e'])],
  sleepy: [P(10, 13, ['eeee']), P(18, 13, ['eeee'])],
  wink: [P(11, 12, ['we', 'ee', 'ee']), P(18, 12, ['.ee.', 'e..e'])],
  sparkle: [P(11, 12, ['wv', 'vV', 'VV']), P(19, 12, ['wv', 'vV', 'VV'])],
  heart: [P(10, 12, ['r.r', 'rrr', '.r.']), P(19, 12, ['r.r', 'rrr', '.r.'])],
  star: [P(10, 12, ['.y.', 'yyy', 'y.y']), P(19, 12, ['.y.', 'yyy', 'y.y'])],
};

// --- 머리카락: back(몸 뒤) / front(얼굴 위) ---
const SHORT = P(8, 5, [
  '...oooooooooo...',
  '.oohhhhhhhhhhoo.',
  'ohhhhhhhhhhhhhho',
  'ohhlhhhhhhhhhhho',
  'ohhhhhhhhhhhhhho',
  'ohh.hhh.hhhh.hho',
  'oh............ho',
]);
const BOB = P(7, 5, [
  '....oooooooooo....',
  '..oohhhhhhhhhhoo..',
  '.ohhhhhhlhhhhhhhho',
  'ohhhhhhhhhhhhhhhho',
  'ohhhhhhhhhhhhhhhho',
  'ohhhhhhhhhhhhhhhho',
  'ohhHhhHhhhhHhhHhho',
  'ohh............hho',
  'ohh............hho',
  'ohh............hho',
  'ohh............hho',
  'ohh............hho',
  'oHH............HHo',
  'ooo............ooo',
]);
const HAIR = {
  short: { front: [SHORT] },
  twoblock: {
    front: [
      P(8, 4, [
        '....oooooooo....',
        '...ohhhhhhhho...',
        '..ohhhhlhhhhho..',
        '.oHhhhhhhhhhhHo.',
        'oHHhhhhhhhhhhHHo',
        'oHH.hhhhhhhh.HHo',
        'oH.....hh.....Ho',
      ]),
    ],
  },
  bald: { front: [P(12, 8, ['ww', 'w.'])], bald: true },
  bob: { front: [BOB] },
  long: {
    back: [P(6, 12, [...Array(15).fill('ohh..............hho'), 'ooo..............ooo'])],
    front: [BOB],
  },
  buzz: {
    front: [P(8, 6, ['..oooooooooooo..', '.oHHHHHHHHHHHHo.', 'oHHHHHHlHHHHHHHo', 'oHHHHHHHHHHHHHHo', 'oH............Ho'])],
  },
  dandy: {
    front: [
      P(8, 5, [
        '...oooooooooo...',
        '.oohhhhhhhhhhoo.',
        'ohhhhhhlhhhhhhho',
        'ohhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhho',
        'ohHhHhHhhHhHhHho',
        'oh............ho',
      ]),
    ],
  },
  spiky: {
    front: [
      P(7, 1, [
        '...o.....o....o...',
        '..oho...oho..oho..',
        '.ohhho.ohhho.ohhho',
        '.ohhhhohhhhhohhhho',
        'ohhhhhhhhlhhhhhhho',
        'ohhhhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhhhho',
        'ohhh.hhh.hhh.hhhho',
        'oho...h......h.oho',
      ]),
    ],
  },
  bun: { front: [P(13, 0, ['.oooo.', 'ohhhho', 'ohlhho', 'ohhhho', '.oooo.']), SHORT] },
  ponytail: {
    back: [P(23, 7, ['ooo..', 'hhho.', 'hhhho', 'hhhho', 'hhhho', '.hhho', '.hhho', '.hhho', '..hho', '..hho', '..ho.', '..oo.'])],
    front: [SHORT, P(23, 7, ['RR'])],
  },
  slick: {
    front: [
      P(8, 3, [
        '.....oooooo.....',
        '...oohhhhhhoo...',
        '..ohhhhllhhhhho.',
        '.ohhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhho',
        'ohhHHhhhhhhHHhho',
        'oHH..........HHo',
        'oH............Ho',
      ]),
    ],
  },
  twin: {
    back: [
      P(3, 9, ['.ooo', 'ohhh', 'ohhh', 'ohhh', 'ohhh', 'ohhh', 'ohhh', 'ohhh', '.ohh', '.ohh', '..oh', '..oo']),
      P(25, 9, ['ooo.', 'hhho', 'hhho', 'hhho', 'hhho', 'hhho', 'hhho', 'hhho', 'hho.', 'hho.', 'ho..', 'oo..']),
    ],
    front: [BOB, P(6, 9, ['RR']), P(24, 9, ['RR'])],
  },
  perm: {
    front: [
      P(7, 3, [
        '.....oooooooo.....',
        '...oohhhhhhhhoo...',
        '..ohhlhhhohhhhhho.',
        '.ohhhhhhoohhhhhhho',
        'ohhhhhhohhhhhhhhho',
        'ohHhhhohhHhhhHhhho',
        'ohhhhohhhhhhhhhhho',
        'ohhhhhhhhhh....hho',
        'ohhhhhhh.......hho',
        'ohh............hho',
        'oh..............ho',
      ]),
    ],
  },
  curly: {
    front: [
      P(6, 2, [
        '....oo..oooo..oo....',
        '...ohhoohhhhoohho...',
        '..ohhhhhhhhhhhhhho..',
        '.ohhhlhhhhhhhhhhhho.',
        'ohhhhhhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhhhhhho',
        'ohhhhhhhhhhhhhhhhhho',
        'ohhHhhHhhhhhhHhhHhho',
        'ohhh..h..hh..h...hho',
        'ohh..............hho',
        'ohh..............hho',
        '.oo..............oo.',
      ]),
    ],
  },
  mohawk: { front: [P(8, 6, ['..oooooooooooo..', '.oHHHHHHHHHHHHo.', 'oHHHHHHHHHHHHHHo', 'oH............Ho']), P(13, 1, ['.oooo.', 'ohhhho', 'ohlhho', 'ohhhho', 'ohhhho', 'ohhhho', 'oHHHHo'])] },
};

// --- 옷: 색 + 무늬(부품) ---
const OUTFITS = {
  tee: { c: '#74c0fc', p: '#495057', f: '#343a40', parts: [P(14, 23, ['P..P', 'PPPP', '.PP.'])] },
  hoodie: { c: '#ff922b', p: '#495057', f: '#343a40', parts: [P(10, 21, ['oCCCCCCCCCCo']), P(14, 22, ['w..w', 'w..w']), P(12, 25, ['CCCCCCCC'])] },
  training: { c: '#4263eb', p: '#364fc7', f: '#f8f9fa', parts: [P(10, 22, ['w..........w', 'w..........w', 'w..........w', 'w..........w', 'w..........w']), P(15, 22, ['k', 'k', 'k', 'k', 'k'])] },
  school: { c: '#364fc7', p: '#343a40', f: '#212529', parts: [P(12, 21, ['ww.RR.ww', '.w.RR.w.'])], skirt: true },
  pajama: { c: '#ffc9de', p: '#ffc9de', f: '#f783ac', parts: [P(11, 22, ['w...w...w.', '..w...w...', 'w...w...w.', '..w...w...'])] },
  wizard: { c: '#5f3dc4', p: '#5f3dc4', f: '#343a40', parts: [P(9, 25, ['gggggggggggggg']), P(12, 22, ['g.....g']), P(17, 27, ['g'])] },
  knight: { c: '#ced4da', p: '#868e96', f: '#495057', parts: [P(10, 22, ['KkkkkkkkkkkK']), P(14, 23, ['.gg.', 'gGGg', '.gg.'])] },
  suit: { c: '#2b2d42', p: '#2b2d42', f: '#111111', parts: [P(13, 21, ['wwRRww', '.wRRw.', '..RR..'])] },
  hero: { c: '#1c7ed6', p: '#1c7ed6', f: '#e03131', back: [P(6, 21, Array(9).fill('RRRRRRRRRRRRRRRRRRRR'))], parts: [P(14, 22, ['gggg', 'gRRg', '.gg.'])] },
  idol: { c: '#f783ac', p: '#f783ac', f: '#ffffff', parts: [P(9, 27, ['wPwPwPwPwPwPwP']), P(14, 22, ['.ww.', 'wwww', '.ww.'])], skirt: true },
  king: { c: '#c92a2a', p: '#c92a2a', f: '#fcc419', back: [P(5, 21, Array(10).fill('uuuuuuuuuuuuuuuuuuuuuu'))], parts: [P(10, 21, ['wwxwwwwwxwww']), P(15, 24, ['gg', '..', 'gg'])] },
};

// --- 머리 장식 ---
const HATS = {
  headband: [P(8, 9, ['RRRRRRRRRRRRRRRR']), P(20, 7, ['R.R', 'RRR', 'R.R'])],
  ribbon: [P(19, 3, ['PP.PP', 'PPoPP', 'PP.PP'])],
  cap: [P(8, 3, ['...oooooooooo...', '..oBBBBBBBBBBo..', '.oBBBBBwwBBBBBo.', 'oBBBBBBBBBBBBBBo']), P(8, 7, ['DDDDDDDDDDDDDDDDDDD'])],
  flower: [P(20, 5, ['.P.', 'PyP', '.P.'])],
  cat: [P(8, 1, ['o....', 'oho..', 'ohPo.', 'ohPPo']), P(19, 1, ['....o', '..oho', '.oPho', 'oPPho'])],
  bunny: [P(10, 0, ['.oo.', 'owwo', 'owPo', 'owPo', 'owwo']), P(18, 0, ['.oo.', 'owwo', 'oPwo', 'oPwo', 'owwo'])],
  wizard: [P(8, 0, ['......oo........', '.....ouuo.......', '....ouuuuo......', '...ouuuguuo.....', '..ouuuuuuuuo....']), P(6, 5, ['UUUUUUUUUUUUUUUUUUUU'])],
  halo: [P(11, 0, ['.yyyyyyyy.', 'y........y', '.yyyyyyyy.'])],
  horns: [P(8, 2, ['R...', 'RR..', '.RR.']), P(20, 2, ['...R', '..RR', '.RR.'])],
  crown: [P(11, 1, ['g...gg...g', 'gg.gggg.gg', 'ggggRRgggg', 'GGGGGGGGGG'])],
};

// --- 얼굴 장식 ---
const FACES = {
  glasses: [P(10, 11, ['xxxx....xxxx', 'x..xxxxxx..x', 'x..x....x..x', 'x..x....x..x', 'xxxx....xxxx'])],
  sunglasses: [P(10, 12, ['xxxxxxxxxxxx', 'xwxx....xwxx', 'xxxx....xxxx'])],
  bandaid: [P(19, 15, ['tt.', 'ttt', '.tt'])],
  starsticker: [P(20, 15, ['.y.', 'yyy', '.y.'])],
  heartsticker: [P(9, 15, ['r.r', 'rrr', '.r.'])],
  mustache: [P(12, 15, ['.zz..zz.', 'zzzzzzzz'])],
};

// --- 손 아이템(오른손) ---
const HELD = {
  bottle: [P(24, 21, ['.xx.', 'oaao', 'oaao', 'oaao', 'oaao', 'oooo'])],
  book: [P(23, 22, ['oooooo', 'oRRRRo', 'oRwwRo', 'oRwwRo', 'oRRRRo', 'oooooo'])],
  dumbbell: [P(22, 25, ['xx....xx', 'xxkkkkxx', 'xx....xx'])],
  coffee: [P(24, 21, ['.k.k..', 'owwwwo', 'ozzzzoo', 'owwwwo.', 'owwwwo', '.oooo.'])],
  sword: [P(24, 13, ['..w.', '.wk.', '.wk.', '.wk.', '.wk.', '.wk.', '.wk.', '.wk.', '.wk.', '.wk.', 'gggg', '.zz.', '.zz.'])],
  wand: [P(24, 16, ['.y..', 'yyy.', '.y..', '.w..', '.w..', '.w..', '.w..', '.w..', '.w..', '.w..'])],
  trophy: [P(23, 20, ['oggggo', 'gggggg', 'oggggo', '.oggo.', '..gg..', '.GGGG.'])],
};

const BASE_PAL = {
  o: OUTLINE,
  e: OUTLINE,
  w: '#ffffff',
  b: '#ff8fab',
  v: '#9775fa',
  V: '#5f3dc4',
  r: '#f03e7f',
  y: '#fcc419',
  Y: '#f08c00',
  g: '#fcc419',
  G: '#e8a400',
  k: '#ced4da',
  K: '#868e96',
  x: '#212529',
  R: '#e03131',
  B: '#339af0',
  D: '#1864ab',
  P: '#ff8fb9',
  u: '#7048e8',
  U: '#4c2a9e',
  t: '#f6c99b',
  z: '#5c3d2e',
  a: '#a5d8ff',
};

const RAINBOW = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'];

function emptyGrid() {
  return Array.from({ length: N }, () => Array(N).fill(null));
}

/** 캐릭터(배경·후광 빼고)를 격자로 */
function characterGrid(L) {
  const skin = itemOf('skin', L.skin).color;
  const hc = itemOf('hairColor', L.hairColor).color;
  const rainbow = hc === 'rainbow';
  const hairAt = (lift) => (x, y) => (rainbow ? shade(RAINBOW[Math.floor(y / 3) % RAINBOW.length], lift) : shade(hc, lift));
  const outfit = OUTFITS[L.outfit] || OUTFITS.tee;
  const female = L.gender === 'female';
  const pal = {
    ...BASE_PAL,
    s: skin,
    S: shade(skin, -0.14),
    h: hairAt(0),
    H: hairAt(-0.22),
    l: hairAt(0.45),
    m: female ? '#d6336c' : '#8a4b3a',
    c: outfit.c,
    C: shade(outfit.c, -0.2),
    p: outfit.skirt && female ? outfit.c : outfit.p,
    f: outfit.f,
  };
  const g = emptyGrid();
  const hair = HAIR[L.hair] || HAIR.short;
  for (const part of outfit.back || []) stamp(g, part, pal);
  for (const part of hair.back || []) stamp(g, part, pal);
  stamp(g, LEGS, pal);
  if (outfit.skirt && female) stamp(g, P(9, 28, ['occcccccccccco', '.oCCCCCCCCCCo.']), pal); // 치마
  stamp(g, BODY, pal);
  for (const part of outfit.parts || []) stamp(g, part, pal);
  stamp(g, NECK, pal);
  stamp(g, HEAD, pal);
  for (const part of HELD[L.item] || []) stamp(g, part, pal);
  // 얼굴
  stamp(g, P(10, 15, ['bb']), pal);
  stamp(g, P(20, 15, ['bb']), pal);
  for (const part of EYES[L.eyes] || EYES.round) stamp(g, part, pal);
  if (female && ['round', 'sparkle', 'wink', 'sleepy'].includes(L.eyes)) {
    stamp(g, P(10, L.eyes === 'sleepy' ? 12 : 11, ['e']), pal);
    if (L.eyes !== 'wink') stamp(g, P(21, L.eyes === 'sleepy' ? 12 : 11, ['e']), pal);
  }
  if (!female && !hair.bald) {
    stamp(g, P(11, 11, ['HH']), pal);
    stamp(g, P(19, 11, ['HH']), pal);
  }
  if (hair.bald && !female) {
    stamp(g, P(11, 11, ['zz']), { z: shade(skin, -0.45) });
    stamp(g, P(19, 11, ['zz']), { z: shade(skin, -0.45) });
  }
  stamp(g, P(14, 16, ['m..m', '.mm.']), pal);
  for (const part of FACES[L.face] || []) stamp(g, part, pal);
  for (const part of hair.front || []) stamp(g, part, pal);
  for (const part of HATS[L.hat] || []) stamp(g, part, pal);
  return g;
}

/** 캐릭터 둘레에 빛 테두리(픽셀 거리 1, 2) */
function glowRing(g, colors) {
  const out = emptyGrid();
  const filled = (x, y) => x >= 0 && y >= 0 && x < N && y < N && g[y][x];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (g[y][x]) continue;
      let d = 9;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) if (filled(x + dx, y + dy)) d = Math.min(d, Math.max(Math.abs(dx), Math.abs(dy)));
      if (d <= colors.length) out[y][x] = colors[d - 1];
    }
  return out;
}

function auraGrid(id, charG, rankColor) {
  const a = emptyGrid();
  const pal = { ...BASE_PAL };
  const sparkles = (pts, ch = 'y') => pts.forEach(([x, y]) => stamp(a, P(x - 1, y - 1, [`.${ch}.`, `${ch}${ch}${ch}`, `.${ch}.`]), pal));
  const merge = (src) => src.forEach((row, y) => row.forEach((c, x) => c && (a[y][x] = c)));
  switch (id) {
    case 'sparkle':
      sparkles([
        [3, 6],
        [28, 9],
        [4, 21],
        [28, 23],
      ]);
      stamp(a, P(8, 2, ['w']), pal);
      stamp(a, P(25, 3, ['w']), pal);
      stamp(a, P(2, 14, ['w']), pal);
      stamp(a, P(29, 16, ['w']), pal);
      break;
    case 'soft':
      merge(glowRing(charG, ['#fff3bf', '#fff9db']));
      break;
    case 'hearts':
      merge(glowRing(charG, ['#ffdeeb']));
      [
        [2, 5],
        [26, 7],
        [1, 19],
        [27, 21],
      ].forEach(([x, y]) => stamp(a, P(x, y, ['r.r', 'rrr', '.r.']), pal));
      break;
    case 'blue':
      merge(glowRing(charG, ['#4dabf7', '#a5d8ff']));
      break;
    case 'rank':
      merge(glowRing(charG, [rankColor, shade(rankColor, 0.5)]));
      break;
    case 'flame': {
      merge(glowRing(charG, ['#ff6b6b', '#ffa94d']));
      const tips = [
        [6, 3],
        [10, 1],
        [21, 1],
        [25, 3],
        [4, 12],
        [27, 12],
      ];
      tips.forEach(([x, y]) => stamp(a, P(x, y, ['.y.', 'yYy', 'YRY']), { ...pal, R: '#ff6b6b', Y: '#ffa94d' }));
      break;
    }
    case 'lightning':
      merge(glowRing(charG, ['#a5d8ff']));
      stamp(a, P(1, 3, ['..yy', '.yy.', 'yyyy', '..y.', '.y..', 'y...']), pal);
      stamp(a, P(27, 4, ['yy..', '.yy.', 'yyyy', '.y..', '..y.', '...y']), pal);
      break;
    case 'rainbow':
      for (let y = 0; y < 18; y++)
        for (let x = 0; x < N; x++) {
          const r = Math.hypot(x - 15.5, y - 16);
          const i = Math.floor(r - 10);
          if (i >= 0 && i < RAINBOW.length) a[y][x] = RAINBOW[RAINBOW.length - 1 - i];
        }
      break;
    case 'wings': {
      const L = ['...........o', '........oowo', '......oowwwo', '....oowwwwwo', '..oowwwwwwwo', '.owwwwwwwwwo', 'owwwwwwwwwwo', '.owwwkwwwwwo', '..owwwkwwwo.', '...owwwwwo..', '....ooooo...'];
      stamp(a, P(0, 13, L), pal);
      stamp(a, P(20, 13, L.map((r) => [...r].reverse().join(''))), pal);
      break;
    }
    case 'golden':
      merge(glowRing(charG, ['#ffd43b', '#fff3bf']));
      [
        [15, 0],
        [16, 0],
        [3, 4],
        [28, 4],
        [0, 15],
        [31, 15],
        [3, 27],
        [28, 27],
      ].forEach(([x, y]) => stamp(a, P(x, y, ['g']), pal));
      sparkles([
        [5, 9],
        [26, 9],
      ], 'g');
      break;
    default:
      break;
  }
  return a;
}

const BG = {
  sky: { bands: ['#74c0fc', '#a5d8ff', '#d0ebff', '#e7f5ff'], parts: [P(2, 5, ['.ww..', 'wwwww']), P(22, 3, ['..ww.', 'wwwwww'])] },
  sunset: { bands: ['#ff922b', '#ffa94d', '#faa2c1', '#f783ac'], parts: [P(12, 23, ['..yyyy..', '.yyyyyy.', 'yyyyyyyy'])] },
  forest: { bands: ['#d3f9d8', '#b2f2bb', '#69db7c', '#2f9e44'], parts: [P(1, 18, ['..t..', '.ttt.', 'ttttt', '..z..']), P(26, 16, ['..t..', '.ttt.', 'ttttt', 'ttttt', '..z..'])], pal: { t: '#2b8a3e', z: '#5c3d2e' } },
  sakura: { bands: ['#fff0f6', '#ffdeeb', '#fcc2d7', '#faa2c1'], parts: [P(3, 4, ['P']), P(27, 7, ['P']), P(5, 15, ['P']), P(26, 18, ['P']), P(2, 26, ['P']), P(29, 28, ['P']), P(9, 2, ['w'])] },
  night: { bands: ['#1b1f4b', '#232a5c', '#2c2f6b', '#3b2f7a'], parts: [P(24, 2, ['.yy', 'yy.', 'yy.', '.yy']), P(3, 4, ['w']), P(8, 9, ['w']), P(28, 12, ['w']), P(2, 17, ['w']), P(27, 26, ['w'])] },
  flame: { bands: ['#ffd43b', '#ffa94d', '#ff6b6b', '#fa5252'], parts: [P(0, 26, ['.R...R..', 'RRR.RRR.', 'RRRRRRRR']), P(24, 26, ['..R...R.', '.RRR.RRR', 'RRRRRRRR'])] },
  galaxy: { bands: ['#0b0f1e', '#2b1d5c', '#4c2a9e', '#2b1d5c'], parts: [P(3, 3, ['w']), P(27, 5, ['.w.', 'www', '.w.']), P(6, 14, ['w']), P(25, 17, ['w']), P(2, 25, ['.w.', 'www', '.w.']), P(20, 28, ['w'])] },
  gold: { bands: ['#fff3bf', '#ffe066', '#fcc419', '#f59f00'], parts: [P(3, 4, ['.w.', 'www', '.w.']), P(27, 6, ['w']), P(2, 20, ['w']), P(27, 24, ['.w.', 'www', '.w.'])] },
};

function bgGrid(id) {
  const def = BG[id];
  const g = emptyGrid();
  if (!def) return g;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      // 모서리 2칸은 둥글게 비움
      const cx = Math.min(x, N - 1 - x);
      const cy = Math.min(y, N - 1 - y);
      if (cx + cy < 2) continue;
      g[y][x] = def.bands[Math.min(def.bands.length - 1, Math.floor((y / N) * def.bands.length))];
    }
  for (const part of def.parts) stamp(g, part, { ...BASE_PAL, ...(def.pal || {}) });
  return g;
}

/** 격자를 SVG 사각형으로(같은 색이 이어지면 하나로 합침) */
function gridToRects(g) {
  let out = '';
  for (let y = 0; y < N; y++) {
    let x = 0;
    while (x < N) {
      const c = g[y][x];
      if (!c) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < N && g[y][x + w] === c) w++;
      out += `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`;
      x += w;
    }
  }
  return out;
}

/** 도트 캐릭터 격자(배경·후광 포함) — 테스트·미리보기용 */
export function avatarGrid(look, rankColor = '#adb5bd') {
  const L = normalizeLook(look);
  const ch = characterGrid(L);
  const final = bgGrid(L.bg);
  const au = auraGrid(L.aura, ch, rankColor);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (au[y][x]) final[y][x] = au[y][x];
      if (ch[y][x]) final[y][x] = ch[y][x];
    }
  return final;
}

/**
 * 도트 캐릭터 SVG.
 * @param look 꾸미기 값(DEFAULT_LOOK 모양)
 * @param rankColor 후광 '랭크 오라'에 쓰는 색
 */
export function renderAvatar(look, { size = 96, rankColor = '#adb5bd', title = '' } = {}) {
  const g = avatarGrid(look, rankColor);
  return `<svg class="avatar pixel" width="${size}" height="${size}" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" role="img" aria-label="${title || '캐릭터'}">${gridToRects(g)}</svg>`;
}
