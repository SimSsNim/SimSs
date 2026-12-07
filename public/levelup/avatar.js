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
    { id: 'none', name: '없음', lv: 1 },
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
    { id: 'none', name: '안 입음', lv: 1 },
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
    // 캐릭터와 함께 열리는 옷
    { id: 'chef', name: '요리사 옷', lv: 2 },
    { id: 'detective', name: '탐정 코트', lv: 6 },
    { id: 'ninja', name: '닌자 옷', lv: 10 },
    { id: 'pirate', name: '해적 옷', lv: 14 },
    { id: 'astro', name: '우주복', lv: 22 },
    { id: 'angelrobe', name: '천사 로브', lv: 25 },
    { id: 'devilsuit', name: '악마 옷', lv: 30 },
    { id: 'vampire', name: '뱀파이어 정장', lv: 34 },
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
    // 캐릭터와 함께 열리는 모자
    { id: 'toque', name: '요리사 모자', lv: 2 },
    { id: 'deerstalker', name: '탐정 모자', lv: 6 },
    { id: 'ninjahood', name: '닌자 두건', lv: 10 },
    { id: 'tricorn', name: '해적 모자', lv: 14 },
    { id: 'spacehelmet', name: '우주 헬멧', lv: 22 },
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
 * 고를 수 있는 캐릭터(종족). 모든 캐릭터가 머리·옷·장식을 다 바꿀 수 있고,
 * preset 은 그 캐릭터를 처음 골랐을 때의 모습(성별에 따라)이다. 캐릭터마다 꾸민 모습을 따로 기억한다.
 * 사람이 아닌 캐릭터는 처음엔 머리·옷 없이(털 그대로) 나오고, 피부 칸은 없다.
 * lv: 고를 수 있는 레벨
 */
const BARE = () => ({ hair: 'none', outfit: 'none' });
const F = (g, female, male) => (g === 'female' ? female : male);
export const CHARACTERS = [
  { id: 'human', name: '사람', role: '직접 꾸미기', lv: 1, person: true, preset: () => ({}) },
  // 개성 있는 사람들: 처음엔 자기 모자·옷을 입고, 안대·앵무새·수염 같은 특징은 늘 그대로
  { id: 'chef', name: '쿠키', role: '요리사', lv: 2, person: true, preset: (g) => ({ hair: F(g, 'bob', 'short'), outfit: 'chef', hat: 'toque' }) },
  { id: 'detective', name: '탐탐', role: '탐정', lv: 6, person: true, preset: (g) => ({ hair: F(g, 'long', 'dandy'), outfit: 'detective', hat: 'deerstalker' }) },
  { id: 'ninja', name: '그림자', role: '닌자', lv: 10, person: true, preset: (g) => ({ hair: F(g, 'ponytail', 'short'), hairColor: 'black', outfit: 'ninja', hat: 'ninjahood' }) },
  { id: 'pirate', name: '파도', role: '해적 선장', lv: 14, person: true, preset: (g) => ({ hair: F(g, 'long', 'short'), hairColor: 'black', outfit: 'pirate', hat: 'tricorn' }) },
  { id: 'elder', name: '느티', role: '할아버지·할머니', lv: 18, person: true, preset: (g) => ({ hair: F(g, 'bun', 'bald'), hairColor: 'silver', outfit: 'cardigan' }) },
  { id: 'astronaut', name: '별이', role: '우주비행사', lv: 22, person: true, preset: (g) => ({ hair: F(g, 'bob', 'short'), outfit: 'astro', hat: 'spacehelmet' }) },
  { id: 'vampire', name: '달밤', role: '뱀파이어', lv: 34, person: true, preset: (g) => ({ hair: F(g, 'long', 'slick'), hairColor: 'black', outfit: 'vampire' }) },
  { id: 'cat', name: '냥냥이', role: '고양이', lv: 1, preset: BARE },
  { id: 'puppy', name: '멍멍이', role: '강아지', lv: 1, preset: BARE },
  { id: 'bunny', name: '깡총이', role: '토끼', lv: 3, preset: BARE },
  { id: 'bear', name: '곰돌이', role: '곰', lv: 5, preset: BARE },
  { id: 'slime', name: '말랑이', role: '슬라임', lv: 7, preset: BARE },
  { id: 'fox', name: '여울이', role: '여우', lv: 9, preset: BARE },
  { id: 'penguin', name: '뒤뚱이', role: '펭귄', lv: 11, preset: BARE },
  { id: 'frog', name: '개굴이', role: '개구리', lv: 13, preset: BARE },
  { id: 'ghost', name: '부우', role: '꼬마 유령', lv: 16, preset: BARE },
  { id: 'robot', name: '삐삐', role: '로봇', lv: 20, preset: BARE },
  { id: 'angel', name: '루미', role: '천사', lv: 25, person: true, preset: (g) => ({ hair: F(g, 'long', 'short'), hairColor: 'blonde', outfit: 'angelrobe' }) },
  { id: 'devil', name: '데비', role: '악마', lv: 30, person: true, preset: (g) => ({ hair: F(g, 'twin', 'spiky'), hairColor: 'purple', outfit: 'devilsuit' }) },
  { id: 'dragon', name: '용용이', role: '아기 용', lv: 38, preset: BARE },
];

/** 캐릭터를 처음 골랐을 때의 모습 */
export function characterLook(c, gender = 'male') {
  // 헤어·옷·모자처럼 '없음'이 있는 칸은 '없음'(= 그 캐릭터의 기본)으로 두고, 머리색처럼 없는 칸은 기본값을 넣는다
  const look = { ...defaultLook(gender), species: c.id };
  for (const [k, v] of Object.entries(c.preset(gender))) look[k] = ITEMS[k].some((x) => x.id === 'none') ? 'none' : v;
  return normalizeLook(look);
}

/** 지금 캐릭터의 기본 꾸미기(요리사라면 요리사 모자·요리사 옷…) */
export function presetFor(look) {
  const L = normalizeLook(look);
  return matchCharacter(L).preset(L.gender);
}

/** 실제로 그릴 모습: '없음'을 고른 칸은 그 캐릭터의 기본 꾸미기로 채운다 */
export function effectiveLook(look) {
  const L = normalizeLook(look);
  for (const [k, v] of Object.entries(presetFor(L))) if (L[k] === 'none') L[k] = v;
  return L;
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
  return matchCharacter(look).person ? SLOTS : SLOTS.filter((s) => s.id !== 'skin');
}

/**
 * 캐릭터 바꾸기: 지금 모습은 looks[지금 캐릭터]에 넣어 두고, 고른 캐릭터의 기억된 모습(없으면 처음 모습)을 꺼낸다.
 * 돌려주는 값: { look, looks }
 */
export function switchCharacter(look, looks, c) {
  const cur = normalizeLook(look);
  const saved = { ...(looks || {}), [cur.species]: cur };
  const next = saved[c.id] ? normalizeLook({ ...saved[c.id], species: c.id }) : characterLook(c, cur.gender);
  return { look: next, looks: saved };
}

/**
 * 캐릭터마다 모습을 따로 기억하기 전의 기록: 사람이 아닌 캐릭터는 사람의 머리·옷을 그대로 갖고 있었으므로
 * 사람 모습은 looks.human 에 옮기고, 캐릭터에는 처음 모습의 머리·옷을 입힌다.
 */
export function migrateLooks(look, looks) {
  if (looks) return { look: normalizeLook(look), looks };
  const cur = normalizeLook(look);
  if (cur.species === 'human') return { look: cur, looks: {} };
  const c = matchCharacter(cur);
  const human = { ...cur, species: 'human' };
  const pre = characterLook(c, cur.gender);
  const keep = ['eyes', 'hat', 'face', 'item', 'aura', 'bg'];
  const next = { ...pre };
  for (const k of keep) if (cur[k] !== 'none' || !c.person) next[k] = cur[k];
  if (pre.hat !== 'none' && cur.hat === 'none') next.hat = pre.hat;
  return { look: normalizeLook(next), looks: { human } };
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

