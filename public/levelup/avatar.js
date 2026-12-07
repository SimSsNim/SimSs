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

export const DEFAULT_LOOK = { gender: 'male', skin: 'peach', hair: 'short', hairColor: 'brown', eyes: 'round', outfit: 'adventurer', hat: 'none', face: 'none', item: 'none', aura: 'none', bg: 'none' };

/**
 * 고를 수 있는 캐릭터(완성된 모습 묶음). 입은 아이템 중 가장 높은 해금 레벨이 그 캐릭터의 해금 레벨.
 * 고른 뒤에도 꾸미기에서 하나씩 바꿀 수 있다.
 */
export const CHARACTERS = [
  { id: 'rina', name: '리나', role: '모험가', look: { gender: 'female', hair: 'ponytail', hairColor: 'orange', outfit: 'adventurer' } },
  { id: 'kai', name: '카이', role: '모험가', look: { gender: 'male', hair: 'short', hairColor: 'brown', outfit: 'adventurer' } },
  { id: 'haru', name: '하루', role: '새내기', look: { gender: 'male', hair: 'twoblock', hairColor: 'black', eyes: 'happy', outfit: 'hoodie', item: 'bottle' } },
  { id: 'sora', name: '소라', role: '산책러', look: { gender: 'female', hair: 'bob', hairColor: 'black', skin: 'light', outfit: 'tee', eyes: 'happy' } },
  { id: 'leo', name: '레오', role: '운동광', look: { gender: 'male', hair: 'spiky', hairColor: 'blonde', skin: 'tan', outfit: 'training', hat: 'headband', item: 'dumbbell' } },
  { id: 'yuki', name: '유키', role: '모범생', look: { gender: 'female', hair: 'long', hairColor: 'black', outfit: 'school', hat: 'ribbon', item: 'book', eyes: 'sparkle' } },
  { id: 'mio', name: '미오', role: '꿈나라', look: { gender: 'female', hair: 'twin', hairColor: 'pink', outfit: 'pajama', hat: 'cat', eyes: 'sleepy', aura: 'hearts' } },
  { id: 'sera', name: '세라', role: '마법사', look: { gender: 'female', hair: 'long', hairColor: 'purple', outfit: 'wizard', hat: 'wizard', item: 'wand', aura: 'sparkle', bg: 'night' } },
  { id: 'arthur', name: '아서', role: '성기사', look: { gender: 'male', hair: 'short', hairColor: 'blonde', outfit: 'paladin', hat: 'helmet', item: 'swordshield', aura: 'blue' } },
  { id: 'jeanne', name: '잔느', role: '성기사', look: { gender: 'female', hair: 'long', hairColor: 'blonde', outfit: 'paladin', hat: 'helmet', item: 'swordshield', bg: 'sky' } },
  { id: 'ren', name: '렌', role: '사장님', look: { gender: 'male', hair: 'slick', hairColor: 'black', outfit: 'suit', face: 'sunglasses', item: 'coffee', bg: 'night' } },
  { id: 'ash', name: '애쉬', role: '히어로', look: { gender: 'male', hair: 'spiky', hairColor: 'red', outfit: 'hero', item: 'sword', aura: 'flame', bg: 'flame' } },
  { id: 'luna', name: '루나', role: '아이돌', look: { gender: 'female', hair: 'twin', hairColor: 'sky', outfit: 'idol', hat: 'halo', eyes: 'star', aura: 'rainbow', bg: 'sakura' } },
  { id: 'nana', name: '나나', role: '동네 대장', look: { gender: 'female', hair: 'bob', hairColor: 'mint', outfit: 'knitvest', eyes: 'happy', item: 'balloon' } },
  { id: 'hana', name: '하나', role: '산책러', look: { gender: 'female', hair: 'short', hairColor: 'black', outfit: 'windbreaker', hat: 'cap' } },
  { id: 'mina', name: '미나', role: '소풍러', look: { gender: 'female', hair: 'twin', hairColor: 'black', outfit: 'pinkhood', hat: 'beanie' } },
  { id: 'toto', name: '토토', role: '꼬마', look: { gender: 'male', hair: 'short', hairColor: 'brown', outfit: 'duffle', eyes: 'sparkle', item: 'bear' } },
  { id: 'momo', name: '모모', role: '비 오는 날', look: { gender: 'female', hair: 'bob', hairColor: 'brown', outfit: 'raincoat', hat: 'hairpin', item: 'umbrella', eyes: 'happy' } },
  { id: 'jun', name: '준', role: '여름방학', look: { gender: 'male', hair: 'short', hairColor: 'black', skin: 'tan', outfit: 'overalls', hat: 'strawhat', face: 'freckles', item: 'icecream' } },
  { id: 'rin', name: '린', role: '화가', look: { gender: 'female', hair: 'long', hairColor: 'brown', outfit: 'cardigan', hat: 'beret', item: 'bouquet', eyes: 'sparkle' } },
  { id: 'king', name: '레온 왕', role: '국왕', look: { gender: 'male', hair: 'perm', hairColor: 'silver', outfit: 'king', hat: 'crown', item: 'trophy', aura: 'golden', bg: 'gold' } },
];

/** 캐릭터의 완성된 모습(빈 칸은 기본값) */
export function characterLook(c) {
  return normalizeLook({ ...DEFAULT_LOOK, ...c.look });
}
/** 캐릭터를 쓸 수 있는 레벨 */
export function characterLevel(c) {
  const L = characterLook(c);
  return Math.max(...SLOTS.map((sl) => itemOf(sl.id, L[sl.id]).lv));
}
/** 지금 모습과 똑같은 캐릭터(없으면 null) */
export function matchCharacter(look) {
  const L = normalizeLook(look);
  return CHARACTERS.find((c) => {
    const C = characterLook(c);
    return SLOTS.every((sl) => C[sl.id] === L[sl.id]);
  }) || null;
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

