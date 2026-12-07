// 레벨업 데이즈 — 캐릭터 꾸미기 아이템(해금 레벨 lv)과 꾸미기 규칙. 그리기는 chara2d.js(2D 만화 그림)에서 한다.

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
    { id: 'orange', name: '주황', lv: 1, color: '#f07a2c' },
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
    { id: 'long', name: '긴 생머리', lv: 1 },
    { id: 'buzz', name: '반삭', lv: 2 },
    { id: 'dandy', name: '댄디컷', lv: 3 },
    { id: 'spiky', name: '삐죽 머리', lv: 4 },
    { id: 'bun', name: '똥머리', lv: 7 },
    { id: 'ponytail', name: '높은 포니테일', lv: 1 },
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
    { id: 'adventurer', name: '모험가 조끼', lv: 1 },
    { id: 'knitvest', name: '니트 조끼', lv: 1 },
    { id: 'windbreaker', name: '바람막이', lv: 1 },
    { id: 'pinkhood', name: '분홍 후드', lv: 2 },
    { id: 'duffle', name: '더플 코트', lv: 4 },
    { id: 'overalls', name: '멜빵바지', lv: 3 },
    { id: 'dress', name: '동그란 깃 원피스', lv: 4 },
    { id: 'raincoat', name: '노란 우비', lv: 5 },
    { id: 'stripesweater', name: '줄무늬 니트', lv: 6 },
    { id: 'sailor', name: '세일러복', lv: 7 },
    { id: 'cardigan', name: '가디건', lv: 9 },
    { id: 'puffer', name: '누빔 패딩', lv: 10 },
    { id: 'yukata', name: '꽃무늬 유카타', lv: 13 },
    { id: 'tee', name: '티셔츠', lv: 1 },
    { id: 'hoodie', name: '후드티', lv: 2 },
    { id: 'training', name: '트레이닝복', lv: 5 },
    { id: 'school', name: '교복', lv: 8 },
    { id: 'pajama', name: '잠옷', lv: 11 },
    { id: 'wizard', name: '마법사 로브', lv: 14 },
    { id: 'knight', name: '기사 갑옷', lv: 20 },
    { id: 'suit', name: '정장', lv: 24 },
    { id: 'paladin', name: '성기사 갑옷', lv: 26 },
    { id: 'hero', name: '히어로 망토', lv: 30 },
    { id: 'idol', name: '아이돌 의상', lv: 35 },
    { id: 'king', name: '왕의 로브', lv: 50 },
  ],
  hat: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'beanie', name: '니트 비니', lv: 1 },
    { id: 'hairpin', name: '똑딱 머리핀', lv: 1 },
    { id: 'sprout', name: '새싹', lv: 2 },
    { id: 'headband', name: '머리띠', lv: 2 },
    { id: 'bowband', name: '리본 머리띠', lv: 5 },
    { id: 'bucket', name: '벙거지', lv: 6 },
    { id: 'strawhat', name: '밀짚모자', lv: 8 },
    { id: 'beret', name: '베레모', lv: 9 },
    { id: 'earmuffs', name: '털 귀마개', lv: 11 },
    { id: 'tiara', name: '티아라', lv: 24 },
    { id: 'ribbon', name: '리본', lv: 4 },
    { id: 'cap', name: '야구모자', lv: 6 },
    { id: 'flower', name: '꽃핀', lv: 10 },
    { id: 'cat', name: '고양이 귀', lv: 13 },
    { id: 'bunny', name: '토끼 귀', lv: 17 },
    { id: 'wizard', name: '마법사 모자', lv: 22 },
    { id: 'helmet', name: '기사 투구', lv: 26 },
    { id: 'halo', name: '천사 링', lv: 33 },
    { id: 'horns', name: '악마 뿔', lv: 40 },
    { id: 'crown', name: '왕관', lv: 50 },
  ],
  face: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'freckles', name: '주근깨', lv: 2 },
    { id: 'glasses', name: '동그란 안경', lv: 3 },
    { id: 'whiskers', name: '고양이 수염', lv: 9 },
    { id: 'bandaid', name: '반창고', lv: 7 },
    { id: 'starsticker', name: '별 스티커', lv: 12 },
    { id: 'mustache', name: '콧수염', lv: 15 },
    { id: 'sunglasses', name: '선글라스', lv: 19 },
    { id: 'heartsticker', name: '하트 스티커', lv: 26 },
  ],
  item: [
    { id: 'none', name: '없음', lv: 1 },
    { id: 'balloon', name: '풍선', lv: 1 },
    { id: 'bottle', name: '물병', lv: 2 },
    { id: 'bear', name: '곰 인형', lv: 3 },
    { id: 'icecream', name: '아이스크림', lv: 4 },
    { id: 'bouquet', name: '꽃다발', lv: 6 },
    { id: 'umbrella', name: '우산', lv: 8 },
    { id: 'book', name: '책', lv: 5 },
    { id: 'dumbbell', name: '아령', lv: 9 },
    { id: 'coffee', name: '커피', lv: 11 },
    { id: 'shield', name: '방패', lv: 16 },
    { id: 'sword', name: '기사의 검', lv: 20 },
    { id: 'swordshield', name: '검과 방패', lv: 31 },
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

export const DEFAULT_LOOK = { species: 'human', gender: 'male', skin: 'peach', hair: 'short', hairColor: 'brown', eyes: 'round', outfit: 'adventurer', hat: 'none', face: 'none', item: 'none', aura: 'none', bg: 'none' };

/**
 * 고를 수 있는 캐릭터(종족). '사람'은 머리·옷·피부를 직접 꾸미고,
 * 동물·천사·악마 같은 캐릭터는 생김새가 정해져 있어서 눈·머리 장식·얼굴 장식·손 아이템·후광·배경만 바꾼다.
 * lv: 고를 수 있는 레벨, slots: 이 캐릭터에서 바꿀 수 있는 꾸미기 칸
 */
const ACCESSORY = ['eyes', 'hat', 'face', 'item', 'aura', 'bg'];
const PERSON = ['gender', 'skin', ...ACCESSORY];
const PERSON_NO_HAT = PERSON.filter((s) => s !== 'hat');
export const CHARACTERS = [
  { id: 'human', name: '사람', role: '직접 꾸미기', lv: 1, slots: null },
  // 개성 있는 사람들: 정해진 머리·옷·특징이 있고 피부·눈·장식은 바꿀 수 있다
  { id: 'chef', name: '쿠키', role: '요리사', lv: 2, slots: PERSON_NO_HAT },
  { id: 'detective', name: '탐탐', role: '탐정', lv: 6, slots: PERSON_NO_HAT },
  { id: 'ninja', name: '그림자', role: '닌자', lv: 10, slots: PERSON_NO_HAT },
  { id: 'pirate', name: '파도', role: '해적 선장', lv: 14, slots: PERSON_NO_HAT },
  { id: 'elder', name: '느티', role: '할아버지·할머니', lv: 18, slots: PERSON },
  { id: 'astronaut', name: '별이', role: '우주비행사', lv: 22, slots: PERSON_NO_HAT },
  { id: 'vampire', name: '달밤', role: '뱀파이어', lv: 34, slots: PERSON },
  { id: 'cat', name: '냥냥이', role: '고양이', lv: 1, slots: ACCESSORY },
  { id: 'puppy', name: '멍멍이', role: '강아지', lv: 1, slots: ACCESSORY },
  { id: 'bunny', name: '깡총이', role: '토끼', lv: 3, slots: ACCESSORY },
  { id: 'bear', name: '곰돌이', role: '곰', lv: 5, slots: ACCESSORY },
  { id: 'slime', name: '말랑이', role: '슬라임', lv: 7, slots: ACCESSORY },
  { id: 'fox', name: '여울이', role: '여우', lv: 9, slots: ACCESSORY },
  { id: 'penguin', name: '뒤뚱이', role: '펭귄', lv: 11, slots: ACCESSORY },
  { id: 'frog', name: '개굴이', role: '개구리', lv: 13, slots: ACCESSORY },
  { id: 'ghost', name: '부우', role: '꼬마 유령', lv: 16, slots: ACCESSORY },
  { id: 'robot', name: '삐삐', role: '로봇', lv: 20, slots: ACCESSORY },
  { id: 'angel', name: '루미', role: '천사', lv: 25, slots: ['gender', ...ACCESSORY] },
  { id: 'devil', name: '데비', role: '악마', lv: 30, slots: ['gender', ...ACCESSORY] },
  { id: 'dragon', name: '용용이', role: '아기 용', lv: 38, slots: ACCESSORY },
];

/** 캐릭터 미리보기 모습(장식 없이 그 캐릭터만) */
export function characterLook(c) {
  return normalizeLook({ ...DEFAULT_LOOK, species: c.id });
}
/** 캐릭터를 고를 수 있는 레벨 */
export function characterLevel(c) {
  return c.lv;
}
/** 지금 모습의 캐릭터 */
export function matchCharacter(look) {
  const sp = normalizeLook(look).species;
  return CHARACTERS.find((c) => c.id === sp) || CHARACTERS[0];
}
/** 지금 캐릭터에서 바꿀 수 있는 꾸미기 칸 */
export function slotsFor(look) {
  const c = matchCharacter(look);
  return c.slots ? SLOTS.filter((s) => c.slots.includes(s.id)) : SLOTS;
}

/** 성별에 맞춘 처음 모습 */
export function defaultLook(gender) {
  return gender === 'female' ? { ...DEFAULT_LOOK, gender: 'female', hair: 'ponytail', hairColor: 'orange' } : { ...DEFAULT_LOOK };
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
  if (look && CHARACTERS.some((c) => c.id === look.species)) out.species = look.species;
  return out;
}

/** oldLevel 초과 ~ newLevel 이하에서 새로 열린 아이템 */
export function unlockedBetween(oldLevel, newLevel) {
  const out = [];
  for (const s of SLOTS) for (const it of ITEMS[s.id]) if (it.lv > oldLevel && it.lv <= newLevel) out.push({ slot: s, item: it });
  return out;
}

/** 두 레벨 사이에 새로 열리는 캐릭터 */
export function charactersBetween(oldLevel, newLevel) {
  return CHARACTERS.filter((c) => c.lv > oldLevel && c.lv <= newLevel);
}

/** 다음에 열릴 캐릭터 */
export function nextCharacter(level) {
  return CHARACTERS.filter((c) => c.lv > level).sort((a, b) => a.lv - b.lv)[0] || null;
}

export function nextUnlock(level) {
  let best = null;
  for (const s of SLOTS)
    for (const it of ITEMS[s.id]) if (it.lv > level && (!best || it.lv < best.item.lv)) best = { slot: s, item: it };
  return best;
}

