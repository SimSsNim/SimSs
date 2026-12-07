// 레벨업 데이즈 — 순수 로직(화면과 무관). 날짜는 모두 기기 현지 날짜 'YYYY-MM-DD'.

export const PLAN_DAYS = 60;

export const STATS = [
  { id: 'str', name: '체력', icon: '💪', color: '#ff6b6b' },
  { id: 'wis', name: '지혜', icon: '📘', color: '#4dabf7' },
  { id: 'foc', name: '집중', icon: '🎯', color: '#ffd43b' },
  { id: 'dis', name: '절제', icon: '🛡️', color: '#69db7c' },
  { id: 'cha', name: '자신감', icon: '✨', color: '#da77f2' },
];

export const DIFFICULTY = {
  easy: { name: '쉬움', xp: 10, stat: 1 },
  normal: { name: '보통', xp: 25, stat: 2 },
  hard: { name: '어려움', xp: 50, stat: 3 },
};

export const PERFECT_BONUS = 30; // 오늘 퀘스트를 모두 끝냈을 때
export const JOURNAL_XP = 10; // 오늘의 회고를 남겼을 때
export const PLAN_BONUS = 5; // 미리 계획해 둔 일을 그날 해냈을 때 더 주는 XP
export const PLAN_AHEAD = 6; // 오늘부터 며칠 뒤까지 미리 계획할 수 있나(일주일)
export const STREAK_BONUS = 100; // 7일 연속마다
export const COMBO_STEP = 3; // 퀘스트 완료 보너스: 같은 퀘스트를 연속으로 할수록 +3씩(첫날 +3)
export const COMBO_MAX_DAYS = 10; // 10일 연속부터는 +30 으로 고정
export const NORMAL_CLEAR_RATIO = 0.8; // 일반 모드: 80% 이상이면 하루 클리어
export const PENALTY_QUESTS = ['푸시업 30개', '스쿼트 50개', '플랭크 2분', '버피 20개', '계단 10층 오르기'];

export const RANKS = [
  { id: 'E', min: 1, title: '각성 전의 자', color: '#adb5bd' },
  { id: 'D', min: 5, title: '견습 모험가', color: '#69db7c' },
  { id: 'C', min: 10, title: '단련하는 자', color: '#4dabf7' },
  { id: 'B', min: 20, title: '숙련된 전사', color: '#9775fa' },
  { id: 'A', min: 35, title: '정예 헌터', color: '#ff922b' },
  { id: 'S', min: 50, title: '살아있는 전설', color: '#ffd43b' },
];

export const AREAS = [
  { id: 'body', name: '운동·건강', icon: '🏃' },
  { id: 'mind', name: '마음·멘탈', icon: '🧘' },
  { id: 'study', name: '공부·성장', icon: '📚' },
  { id: 'discipline', name: '절제·습관', icon: '⛓️' },
  { id: 'work', name: '생산성', icon: '⚡' },
  { id: 'social', name: '자신감·관계', icon: '🤝' },
  { id: 'life', name: '생활·집안일', icon: '🏠' },
  { id: 'money', name: '돈·커리어', icon: '💰' },
  { id: 'hobby', name: '취미·창작', icon: '🎨' },
];

export const TEMPLATES = [
  { area: 'body', title: '물 2L 마시기', stat: 'str', difficulty: 'easy' },
  { area: 'body', title: '푸시업 30개', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '30분 걷기', stat: 'str', difficulty: 'easy' },
  { area: 'body', title: '운동 1시간', stat: 'str', difficulty: 'hard' },
  { area: 'body', title: '스트레칭 10분', stat: 'str', difficulty: 'easy' },
  { area: 'body', title: '만 보 걷기', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '스쿼트 50개', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '플랭크 1분 3세트', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '러닝 5km', stat: 'str', difficulty: 'hard' },
  { area: 'body', title: '계단 이용하기', stat: 'str', difficulty: 'easy' },
  { area: 'body', title: '채소·과일 챙겨 먹기', stat: 'str', difficulty: 'easy' },
  { area: 'body', title: '7시간 이상 자기', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '홈트 20분', stat: 'str', difficulty: 'normal' },
  { area: 'body', title: '영양제 챙겨 먹기', stat: 'str', difficulty: 'easy' },
  { area: 'mind', title: '명상 10분', stat: 'foc', difficulty: 'normal' },
  { area: 'mind', title: '감사일기 3줄', stat: 'cha', difficulty: 'easy' },
  { area: 'mind', title: '햇빛 받으며 산책', stat: 'foc', difficulty: 'easy' },
  { area: 'mind', title: '심호흡 5분', stat: 'foc', difficulty: 'easy' },
  { area: 'mind', title: '오늘 기분 기록하기', stat: 'wis', difficulty: 'easy' },
  { area: 'mind', title: '자기 전 휴대폰 30분 멀리하기', stat: 'dis', difficulty: 'normal' },
  { area: 'mind', title: '나를 칭찬하는 한 마디 쓰기', stat: 'cha', difficulty: 'easy' },
  { area: 'mind', title: '좋아하는 음악 듣고 쉬기', stat: 'foc', difficulty: 'easy' },
  { area: 'mind', title: '걱정 목록 적고 비우기', stat: 'wis', difficulty: 'easy' },
  { area: 'mind', title: '디지털 디톡스 2시간', stat: 'dis', difficulty: 'hard' },
  { area: 'study', title: '독서 30분', stat: 'wis', difficulty: 'normal' },
  { area: 'study', title: '외국어 단어 10개', stat: 'wis', difficulty: 'easy' },
  { area: 'study', title: '강의 1개 듣기', stat: 'wis', difficulty: 'normal' },
  { area: 'study', title: '영어 필사 1편', stat: 'wis', difficulty: 'normal' },
  { area: 'study', title: '신문·뉴스 기사 1개 읽기', stat: 'wis', difficulty: 'easy' },
  { area: 'study', title: '공부 2시간', stat: 'wis', difficulty: 'hard' },
  { area: 'study', title: '배운 내용 3줄 요약', stat: 'wis', difficulty: 'easy' },
  { area: 'study', title: '자격증 문제 20개 풀기', stat: 'wis', difficulty: 'normal' },
  { area: 'study', title: '코딩 1시간', stat: 'wis', difficulty: 'hard' },
  { area: 'study', title: '오디오북·팟캐스트 듣기', stat: 'wis', difficulty: 'easy' },
  { area: 'study', title: '책 한 챕터 끝내기', stat: 'wis', difficulty: 'normal' },
  { area: 'discipline', title: 'SNS 1시간 이하', stat: 'dis', difficulty: 'hard' },
  { area: 'discipline', title: '군것질 안 하기', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '밤 12시 전 취침', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '찬물 샤워', stat: 'cha', difficulty: 'hard' },
  { area: 'discipline', title: '아침 7시 전 기상', stat: 'dis', difficulty: 'hard' },
  { area: 'discipline', title: '야식 안 먹기', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '술 마시지 않기', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '유튜브 쇼츠 안 보기', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '배달음식 안 시키기', stat: 'dis', difficulty: 'normal' },
  { area: 'discipline', title: '설탕 음료 안 마시기', stat: 'dis', difficulty: 'easy' },
  { area: 'discipline', title: '알람 한 번에 일어나기', stat: 'dis', difficulty: 'easy' },
  { area: 'discipline', title: '게임 1시간 이하', stat: 'dis', difficulty: 'normal' },
  { area: 'work', title: '일어나서 이불 정리', stat: 'dis', difficulty: 'easy' },
  { area: 'work', title: '오늘 할 일 3개 계획', stat: 'foc', difficulty: 'easy' },
  { area: 'work', title: '딥워크 2시간', stat: 'foc', difficulty: 'hard' },
  { area: 'work', title: '방 정리 15분', stat: 'dis', difficulty: 'easy' },
  { area: 'work', title: '뽀모도로 4회', stat: 'foc', difficulty: 'normal' },
  { area: 'work', title: '미루던 일 1개 처리', stat: 'foc', difficulty: 'normal' },
  { area: 'work', title: '받은 메일·메시지 정리', stat: 'foc', difficulty: 'easy' },
  { area: 'work', title: '내일 계획 세우기', stat: 'foc', difficulty: 'easy' },
  { area: 'work', title: '가장 어려운 일 먼저 하기', stat: 'foc', difficulty: 'hard' },
  { area: 'work', title: '책상 정리하기', stat: 'dis', difficulty: 'easy' },
  { area: 'social', title: '가족·친구에게 연락하기', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '거울 보고 자기 확언', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '새로운 사람과 대화', stat: 'cha', difficulty: 'hard' },
  { area: 'social', title: '고마운 사람에게 감사 표현', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '누군가를 칭찬하기', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '먼저 인사하기', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '모임·약속 나가기', stat: 'cha', difficulty: 'normal' },
  { area: 'social', title: '발표·말하기 연습 10분', stat: 'cha', difficulty: 'normal' },
  { area: 'social', title: '부모님께 안부 전화', stat: 'cha', difficulty: 'easy' },
  { area: 'social', title: '작은 친절 베풀기', stat: 'cha', difficulty: 'easy' },
  { area: 'life', title: '설거지 바로 하기', stat: 'dis', difficulty: 'easy' },
  { area: 'life', title: '빨래하기', stat: 'dis', difficulty: 'easy' },
  { area: 'life', title: '청소기 돌리기', stat: 'dis', difficulty: 'normal' },
  { area: 'life', title: '분리수거 하기', stat: 'dis', difficulty: 'easy' },
  { area: 'life', title: '직접 요리해 먹기', stat: 'str', difficulty: 'normal' },
  { area: 'life', title: '화장실 청소', stat: 'dis', difficulty: 'normal' },
  { area: 'life', title: '냉장고 정리', stat: 'dis', difficulty: 'normal' },
  { area: 'life', title: '물건 5개 버리기', stat: 'dis', difficulty: 'easy' },
  { area: 'life', title: '식물 물 주기', stat: 'foc', difficulty: 'easy' },
  { area: 'life', title: '장보기 목록 만들기', stat: 'foc', difficulty: 'easy' },
  { area: 'money', title: '가계부 쓰기', stat: 'wis', difficulty: 'easy' },
  { area: 'money', title: '무지출 데이', stat: 'dis', difficulty: 'hard' },
  { area: 'money', title: '커피 사 먹지 않기', stat: 'dis', difficulty: 'easy' },
  { area: 'money', title: '경제 기사 1개 읽기', stat: 'wis', difficulty: 'easy' },
  { area: 'money', title: '적금·투자 확인하기', stat: 'wis', difficulty: 'easy' },
  { area: 'money', title: '구독 서비스 점검', stat: 'wis', difficulty: 'easy' },
  { area: 'money', title: '이력서·포트폴리오 업데이트', stat: 'foc', difficulty: 'normal' },
  { area: 'money', title: '업무 관련 공부 30분', stat: 'wis', difficulty: 'normal' },
  { area: 'money', title: '부업·사이드 프로젝트 1시간', stat: 'foc', difficulty: 'hard' },
  { area: 'money', title: '충동구매 24시간 미루기', stat: 'dis', difficulty: 'normal' },
  { area: 'hobby', title: '그림 그리기 20분', stat: 'foc', difficulty: 'normal' },
  { area: 'hobby', title: '악기 연습 30분', stat: 'foc', difficulty: 'normal' },
  { area: 'hobby', title: '일기·글쓰기 15분', stat: 'wis', difficulty: 'easy' },
  { area: 'hobby', title: '사진 한 장 찍기', stat: 'foc', difficulty: 'easy' },
  { area: 'hobby', title: '새로운 레시피 도전', stat: 'cha', difficulty: 'normal' },
  { area: 'hobby', title: '블로그 글 1개 쓰기', stat: 'wis', difficulty: 'hard' },
  { area: 'hobby', title: '뜨개질·만들기 30분', stat: 'foc', difficulty: 'normal' },
  { area: 'hobby', title: '새로운 장소 가 보기', stat: 'cha', difficulty: 'normal' },
];

export const ACH_CATS = [
  { id: 'quest', name: '퀘스트' },
  { id: 'day', name: '하루' },
  { id: 'streak', name: '연속' },
  { id: 'level', name: '레벨' },
  { id: 'stat', name: '능력치' },
  { id: 'style', name: '꾸미기' },
  { id: 'plan', name: '계획' },
  { id: 'workout', name: '운동' },
  { id: 'special', name: '특별' },
];

const STAT_TITLES = {
  str: ['💪', '튼튼한 몸', '강철 체력'],
  wis: ['📘', '책벌레', '현자'],
  foc: ['🎯', '몰입러', '집중의 달인'],
  dis: ['🛡️', '자제력', '철벽 의지'],
  cha: ['✨', '당당함', '카리스마'],
};

export const ACHIEVEMENTS = [
  // 퀘스트
  { cat: 'quest', id: 'first_quest', icon: '🗡️', name: '첫 번째 퀘스트', desc: '퀘스트를 처음 완료' },
  { cat: 'quest', id: 'quests_10', icon: '🔟', name: '퀘스트 10', desc: '퀘스트 누적 10회 완료' },
  { cat: 'quest', id: 'quests_50', icon: '⚔️', name: '퀘스트 50', desc: '퀘스트 누적 50회 완료' },
  { cat: 'quest', id: 'quests_100', icon: '💯', name: '퀘스트 100', desc: '퀘스트 누적 100회 완료' },
  { cat: 'quest', id: 'quests_200', icon: '🏹', name: '퀘스트 200', desc: '퀘스트 누적 200회 완료' },
  { cat: 'quest', id: 'quests_500', icon: '🐉', name: '퀘스트 500', desc: '퀘스트 누적 500회 완료' },
  { cat: 'quest', id: 'quests_1000', icon: '🌌', name: '퀘스트 1000', desc: '퀘스트 누적 1000회 완료' },
  { cat: 'quest', id: 'hard_10', icon: '🧗', name: '도전자', desc: '어려움 퀘스트 10회 완료' },
  { cat: 'quest', id: 'hard_50', icon: '🏔️', name: '한계 돌파', desc: '어려움 퀘스트 50회 완료' },
  { cat: 'quest', id: 'penalty_clear', icon: '⛓️', name: '속죄', desc: '패널티 퀘스트를 완수' },
  { cat: 'quest', id: 'planner', icon: '🗂️', name: '계획가', desc: '퀘스트를 10개 이상 만들기' },
  { cat: 'quest', id: 'early_bird', icon: '🌅', name: '아침형 인간', desc: '오전 7시 전에 퀘스트 완료' },
  { cat: 'quest', id: 'night_owl', icon: '🦉', name: '올빼미', desc: '밤 11시 이후에 퀘스트 완료' },
  // 하루
  { cat: 'day', id: 'perfect_day', icon: '🌟', name: '완벽한 하루', desc: '하루 퀘스트를 모두 완료' },
  { cat: 'day', id: 'perfect_7', icon: '🌠', name: '완벽주의자', desc: '완벽한 하루 7번' },
  { cat: 'day', id: 'perfect_30', icon: '💫', name: '완벽의 화신', desc: '완벽한 하루 30번' },
  { cat: 'day', id: 'weekend_warrior', icon: '🏖️', name: '주말 전사', desc: '주말에 완벽한 하루' },
  { cat: 'day', id: 'xp_day_200', icon: '⚡', name: '폭주 모드', desc: '하루에 200 XP 이상 획득' },
  { cat: 'day', id: 'journal', icon: '📝', name: '기록하는 자', desc: '오늘의 회고를 처음 작성' },
  { cat: 'day', id: 'journal_7', icon: '📓', name: '회고 습관', desc: '회고 7일 작성' },
  { cat: 'day', id: 'journal_30', icon: '📚', name: '나의 연대기', desc: '회고 30일 작성' },
  { cat: 'day', id: 'comeback', icon: '🔄', name: '재기', desc: '실패한 다음 날 다시 클리어' },
  // 연속
  { cat: 'streak', id: 'streak_3', icon: '🔥', name: '불씨', desc: '3일 연속 클리어' },
  { cat: 'streak', id: 'streak_7', icon: '🔥', name: '일주일의 불꽃', desc: '7일 연속 클리어' },
  { cat: 'streak', id: 'streak_14', icon: '🕯️', name: '2주의 의지', desc: '14일 연속 클리어' },
  { cat: 'streak', id: 'streak_21', icon: '☄️', name: '습관의 시작', desc: '21일 연속 클리어' },
  { cat: 'streak', id: 'streak_30', icon: '🌙', name: '한 달의 기적', desc: '30일 연속 클리어' },
  { cat: 'streak', id: 'streak_60', icon: '👑', name: '리셋 완료', desc: '60일 연속 클리어' },
  { cat: 'streak', id: 'streak_100', icon: '💎', name: '백일의 전설', desc: '100일 연속 클리어' },
  { cat: 'streak', id: 'hard_mode', icon: '💀', name: '하드코어', desc: '하드 모드로 하루 클리어' },
  { cat: 'streak', id: 'hard_7', icon: '☠️', name: '지옥의 일주일', desc: '하드 모드로 7일 연속 클리어' },
  // 레벨
  { cat: 'level', id: 'level_3', icon: '🌱', name: '새싹 플레이어', desc: '레벨 3 달성' },
  { cat: 'level', id: 'level_5', icon: '🥉', name: 'D랭크 승급', desc: '레벨 5 달성' },
  { cat: 'level', id: 'level_10', icon: '🥈', name: 'C랭크 승급', desc: '레벨 10 달성' },
  { cat: 'level', id: 'level_15', icon: '🎗️', name: '레벨 15', desc: '레벨 15 달성' },
  { cat: 'level', id: 'level_20', icon: '🥇', name: 'B랭크 승급', desc: '레벨 20 달성' },
  { cat: 'level', id: 'level_25', icon: '🏅', name: '레벨 25', desc: '레벨 25 달성' },
  { cat: 'level', id: 'level_30', icon: '🎖️', name: '레벨 30', desc: '레벨 30 달성' },
  { cat: 'level', id: 'level_35', icon: '💠', name: 'A랭크 승급', desc: '레벨 35 달성' },
  { cat: 'level', id: 'level_40', icon: '🔱', name: '레벨 40', desc: '레벨 40 달성' },
  { cat: 'level', id: 'level_50', icon: '🏆', name: 'S랭크 승급', desc: '레벨 50 달성' },
  { cat: 'level', id: 'level_75', icon: '🌋', name: '레벨 75', desc: '레벨 75 달성' },
  { cat: 'level', id: 'level_100', icon: '🪐', name: '레벨 100', desc: '레벨 100 달성' },
  { cat: 'level', id: 'xp_10000', icon: '💰', name: '만 XP', desc: '누적 10,000 XP' },
  // 능력치
  ...Object.entries(STAT_TITLES).flatMap(([id, [icon, a, b]]) => {
    const name = STATS.find((x) => x.id === id).name;
    return [
      { cat: 'stat', id: `stat_${id}_30`, icon, name: a, desc: `${name} 30 달성` },
      { cat: 'stat', id: `stat_${id}_100`, icon, name: b, desc: `${name} 100 달성` },
    ];
  }),
  { cat: 'stat', id: 'all_20', icon: '🌈', name: '만능 플레이어', desc: '모든 능력치 20 이상' },
  { cat: 'stat', id: 'all_50', icon: '🦄', name: '완전체', desc: '모든 능력치 50 이상' },
  // 꾸미기
  { cat: 'style', id: 'dress_up', icon: '👗', name: '첫 단장', desc: '캐릭터를 처음 꾸미기' },
  { cat: 'style', id: 'fashion_20', icon: '🛍️', name: '패셔니스타', desc: '꾸미기 20번 바꾸기' },
  { cat: 'style', id: 'rare_item', icon: '💍', name: '레어템', desc: '레벨 30 이상 아이템 착용' },
  { cat: 'style', id: 'full_set', icon: '🎭', name: '풀세트', desc: '머리·얼굴 장식, 손 아이템, 후광, 배경 모두 착용' },
  // 계획
  { cat: 'plan', id: 'plan_first', icon: '📅', name: '내일의 나에게', desc: '내일 이후 할 일을 처음 계획' },
  { cat: 'plan', id: 'plan_3', icon: '🗓️', name: '사흘 앞을 보다', desc: '앞으로 3일 모두 계획 세우기' },
  { cat: 'plan', id: 'plan_week', icon: '📆', name: '일주일 설계자', desc: '앞으로 7일 모두 계획 세우기' },
  { cat: 'plan', id: 'plan_done_10', icon: '✅', name: '계획 실천가', desc: '미리 계획한 일 10개 완료' },
  { cat: 'plan', id: 'plan_done_50', icon: '🧭', name: '계획의 달인', desc: '미리 계획한 일 50개 완료' },
  // 운동
  { cat: 'workout', id: 'workout_first', icon: '🏃', name: '첫 운동 루틴', desc: '오늘의 운동 루틴을 처음 완료' },
  { cat: 'workout', id: 'workout_7', icon: '🏋️', name: '운동 7일', desc: '운동 루틴 7일 완료' },
  { cat: 'workout', id: 'workout_30', icon: '🥇', name: '운동 30일', desc: '운동 루틴 30일 완료' },
  // 특별
  { cat: 'special', id: 'plan_done', icon: '🎖️', name: '60일 완주', desc: '60일 여정을 끝까지 진행' },
  { cat: 'special', id: 'season_2', icon: '🔁', name: '두 번째 시즌', desc: '새 60일 시즌 시작' },
];

// 업적 보상 XP: 어려운 업적일수록 많이
const ACH_XP = {
  first_quest: 20, quests_10: 30, quests_50: 50, quests_100: 80, quests_200: 120, quests_500: 200, quests_1000: 300,
  hard_10: 50, hard_50: 120, penalty_clear: 30, planner: 30, early_bird: 30, night_owl: 30,
  perfect_day: 30, perfect_7: 80, perfect_30: 200, weekend_warrior: 50, xp_day_200: 50,
  journal: 20, journal_7: 50, journal_30: 150, comeback: 40,
  streak_3: 30, streak_7: 60, streak_14: 100, streak_21: 150, streak_30: 200, streak_60: 400, streak_100: 600, hard_mode: 40, hard_7: 150,
  xp_10000: 300, all_20: 100, all_50: 250,
  dress_up: 10, fashion_20: 40, rare_item: 60, full_set: 60,
  plan_first: 20, plan_3: 40, plan_week: 80, plan_done_10: 60, plan_done_50: 150,
  workout_first: 20, workout_7: 70, workout_30: 200,
  plan_done: 500, season_2: 100,
};
for (const a of ACHIEVEMENTS) {
  const lv = /^level_(\d+)$/.exec(a.id);
  const st = /^stat_\w+_(\d+)$/.exec(a.id);
  a.xp = ACH_XP[a.id] ?? (lv ? Number(lv[1]) * 5 : st ? (Number(st[1]) >= 100 ? 150 : 50) : 30);
}
/** 업적 하나의 보상 XP */
export const achXp = (id) => ACHIEVEMENTS.find((a) => a.id === id)?.xp || 0;

// ---------- 날짜 ----------
export function toDateStr(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
export function parseDate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function addDays(s, n) {
  const d = parseDate(s);
  d.setDate(d.getDate() + n);
  return toDateStr(d);
}
export function daysBetween(a, b) {
  // b - a (일)
  return Math.round((parseDate(b) - parseDate(a)) / 86400000);
}
export function weekday(s) {
  return parseDate(s).getDay();
}

// ---------- 레벨 ----------
export function xpForNext(level) {
  return 50 + 25 * level;
}
export function levelInfo(totalXp) {
  let level = 1;
  let rest = Math.max(0, Math.floor(totalXp));
  while (rest >= xpForNext(level)) {
    rest -= xpForNext(level);
    level++;
  }
  return { level, current: rest, next: xpForNext(level) };
}
export function rankFor(level) {
  let r = RANKS[0];
  for (const rank of RANKS) if (level >= rank.min) r = rank;
  return r;
}

// ---------- 상태 ----------
let idCounter = 0;
export function newId() {
  idCounter++;
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + idCounter;
}

export function createState({ name, mode, areas, quests, today }) {
  return {
    version: 1,
    profile: { name: name || '플레이어', mode: mode === 'hard' ? 'hard' : 'normal', areas: areas || [], startDate: today, season: 1 },
    settings: { sound: true },
    xp: 0,
    stats: Object.fromEntries(STATS.map((s) => [s.id, 0])),
    quests: (quests || []).map((q) => makeQuest({ ...q, createdDate: today })),
    log: {},
    streak: { current: 0, best: 0 },
    lastEvaluated: addDays(today, -1),
    achievements: {},
    achXpGranted: true, // 업적 보상 XP 규칙이 처음부터 적용된 기록
    totalCompleted: 0,
    messages: [],
  };
}

export function makeQuest({ title, stat = 'str', difficulty = 'normal', repeat = 'daily', days = [], date = null, createdDate, penalty = false, kind = null }) {
  return {
    id: newId(),
    title: String(title).trim().slice(0, 60),
    stat: STATS.some((s) => s.id === stat) ? stat : 'str',
    difficulty: DIFFICULTY[difficulty] ? difficulty : 'normal',
    repeat, // 'daily' | 'weekly'(days) | 'once'(date)
    days,
    date,
    createdDate,
    archived: null, // 보관(삭제)된 날짜: 그날부터 안 보임
    penalty,
    // 미리 계획한 하루짜리 일(만든 날보다 뒤의 날짜) → 해내면 계획 보너스
    planned: repeat === 'once' && !!date && !!createdDate && date > createdDate && !penalty,
    kind, // 'workout': 오늘의 운동 루틴
  };
}

export function questXp(q) {
  return DIFFICULTY[q.difficulty].xp + (q.planned ? PLAN_BONUS : 0);
}

/** 연속 n일째 완료할 때 더 주는 XP (1일째 +3, 2일째 +6 … 10일째부터 +30) */
export function comboBonus(days) {
  return Math.min(Math.max(days, 1), COMBO_MAX_DAYS) * COMBO_STEP;
}

/**
 * 이 퀘스트를 date 에 하면 연속 며칠째인지: 그 퀘스트가 있던 앞선 날(요일 반복이면 그 요일들)을
 * 거꾸로 보면서 이어서 한 날을 센다. 하루짜리 퀘스트는 늘 1일째.
 */
export function questRun(state, q, date) {
  if (q.repeat === 'once') return 1;
  let n = 1;
  let d = addDays(date, -1);
  for (let i = 0; i < 400 && d >= q.createdDate; i++, d = addDays(d, -1)) {
    if (!questsFor(state, d).some((x) => x.id === q.id)) continue; // 그 퀘스트가 없던 날(다른 요일)은 건너뜀
    if (state.log[d]?.done[q.id] == null) break;
    n++;
  }
  return n;
}

/** 그날만 하는(하루짜리) 일 — 주간 계획에 보이는 것 */
export function plansFor(state, date) {
  return state.quests.filter((q) => q.repeat === 'once' && q.date === date && !q.penalty && !(q.archived && q.archived <= date));
}

/** 오늘(today) 기준으로 date 에 할 일을 미리 적는다. 오늘~일주일 뒤까지 */
export function addPlan(state, today, date, { title, stat = 'foc', difficulty = 'normal' }) {
  const ahead = daysBetween(today, date);
  if (ahead < 0 || ahead > PLAN_AHEAD || !String(title || '').trim()) return null;
  const quest = makeQuest({ title, stat, difficulty, repeat: 'once', date, createdDate: today });
  state.quests.push(quest);
  return { quest, unlocked: planAchievements(state, today) };
}

/** 앞으로 며칠이 계획으로 채워져 있나(내일부터 이어서) */
export function plannedDaysAhead(state, today) {
  let n = 0;
  for (let i = 1; i <= PLAN_AHEAD + 1; i++) {
    if (plansFor(state, addDays(today, i)).length) n++;
    else break;
  }
  return n;
}

function planAchievements(state, today) {
  const got = [];
  const t = (id, cond) => {
    if (cond && unlock(state, id, today)) got.push(ACHIEVEMENTS.find((a) => a.id === id));
  };
  const ahead = plannedDaysAhead(state, today);
  t('plan_first', state.quests.some((q) => q.planned));
  t('plan_3', ahead >= 3);
  // 일주일: 오늘을 포함해 7일(오늘 + 6일 뒤까지) 모두 할 일이 있어야 한다
  t('plan_week', ahead >= PLAN_AHEAD && plansFor(state, today).length + questsFor(state, today).length > 0);
  return got;
}

export function questsFor(state, date) {
  return state.quests.filter((q) => {
    if (q.archived && q.archived <= date) return false;
    if (q.repeat === 'once') return q.date === date;
    if (q.createdDate > date) return false;
    if (q.repeat === 'weekly') return q.days.includes(weekday(date));
    return true;
  });
}

export function dayLog(state, date) {
  if (!state.log[date]) state.log[date] = { done: {}, bonus: 0, journal: '', journalXp: 0 };
  return state.log[date];
}

function addXp(state, amount) {
  state.xp = Math.max(0, state.xp + amount);
}

/** 오늘 퀘스트 완료/취소. 돌려주는 값: { gained, levelUp, perfect, unlocked } */
export function toggleQuest(state, questId, date, hour = null) {
  const q = state.quests.find((x) => x.id === questId);
  if (!q) return null;
  const log = dayLog(state, date);
  const before = levelInfo(state.xp).level;
  let gained = 0;
  let perfect = false;
  let combo = 0;
  if (log.done[questId] != null) {
    gained -= log.done[questId];
    state.stats[q.stat] = Math.max(0, state.stats[q.stat] - DIFFICULTY[q.difficulty].stat);
    delete log.done[questId];
    state.totalCompleted = Math.max(0, state.totalCompleted - 1);
    if (log.bonus) {
      gained -= log.bonus;
      log.bonus = 0;
    }
  } else {
    combo = questRun(state, q, date);
    const xp = questXp(q) + comboBonus(combo); // 완료 보너스 + 연속할수록 더
    log.done[questId] = xp;
    gained += xp;
    state.stats[q.stat] += DIFFICULTY[q.difficulty].stat;
    state.totalCompleted++;
    const list = questsFor(state, date);
    if (list.length > 0 && list.every((x) => log.done[x.id] != null) && !log.bonus) {
      log.bonus = PERFECT_BONUS;
      gained += PERFECT_BONUS;
      perfect = true;
    }
  }
  addXp(state, gained);
  const done = log.done[questId] != null;
  const unlocked = checkAchievements(state, date, { perfect, completedHour: done ? hour : null, penaltyDone: done && q.penalty });
  const after = levelInfo(state.xp).level;
  return { gained, achXp: unlocked.reduce((n, a) => n + a.xp, 0), levelUp: after > before ? after : 0, perfect, unlocked, combo, comboXp: combo ? comboBonus(combo) : 0 };
}

export function saveJournal(state, date, text) {
  const log = dayLog(state, date);
  log.journal = String(text).slice(0, 2000);
  let gained = 0;
  if (log.journal.trim() && !log.journalXp) {
    log.journalXp = JOURNAL_XP;
    gained = JOURNAL_XP;
    state.stats.wis += 1;
    addXp(state, gained);
  }
  const unlocked = checkAchievements(state, date, { journal: !!log.journal.trim() });
  return { gained, unlocked };
}

export function dayProgress(state, date) {
  const list = questsFor(state, date);
  const log = state.log[date];
  const done = log ? list.filter((q) => log.done[q.id] != null).length : 0;
  return { total: list.length, done, ratio: list.length ? done / list.length : 0 };
}

function isCleared(state, ratio) {
  return state.profile.mode === 'hard' ? ratio >= 1 : ratio >= NORMAL_CLEAR_RATIO - 1e-9;
}

/**
 * 지난 날들을 정산한다(앱을 열 때·날짜가 바뀔 때). today 전날까지.
 * 클리어 → 연속 +1, 실패 → 연속 0. 하드 모드 실패 → 못 한 퀘스트 XP 절반 차감 + 오늘 패널티 퀘스트.
 * 퀘스트가 하나도 없는 날은 휴식일(연속 유지).
 */
export function evaluateUntil(state, today) {
  const results = [];
  let d = addDays(state.lastEvaluated, 1);
  // 오래 안 열었으면 너무 많이 돌지 않게(최대 400일)
  if (daysBetween(d, today) > 400) d = addDays(today, -400);
  const before = new Set(Object.keys(state.achievements));
  let lastResult = state.log[addDays(d, -1)]?.result || null;
  while (d < today) {
    const { total, done, ratio } = dayProgress(state, d);
    const log = dayLog(state, d);
    if (total === 0) {
      log.result = 'rest';
    } else if (isCleared(state, ratio)) {
      log.result = 'clear';
      state.streak.current++;
      state.streak.best = Math.max(state.streak.best, state.streak.current);
      if (state.streak.current % 7 === 0) {
        log.streakBonus = STREAK_BONUS;
        addXp(state, STREAK_BONUS);
      }
      if (state.profile.mode === 'hard') {
        state.hardStreak = (state.hardStreak || 0) + 1;
        unlock(state, 'hard_mode', d);
        if (state.hardStreak >= 7) unlock(state, 'hard_7', d);
      } else state.hardStreak = 0;
      if (lastResult === 'fail') unlock(state, 'comeback', d);
      lastResult = 'clear';
      results.push({ date: d, result: 'clear', done, total, streak: state.streak.current, streakBonus: log.streakBonus || 0 });
    } else {
      log.result = 'fail';
      lastResult = 'fail';
      state.hardStreak = 0;
      const lost = state.streak.current;
      state.streak.current = 0;
      let penaltyXp = 0;
      let penaltyQuest = null;
      if (state.profile.mode === 'hard') {
        const missed = questsFor(state, d).filter((q) => log.done[q.id] == null);
        penaltyXp = Math.round(missed.reduce((s, q) => s + questXp(q), 0) / 2);
        addXp(state, -penaltyXp);
        log.penaltyXp = penaltyXp;
        const next = addDays(d, 1);
        if (next <= today) {
          const title = PENALTY_QUESTS[Math.abs(hash(d)) % PENALTY_QUESTS.length];
          const pq = makeQuest({ title: `[패널티] ${title}`, stat: 'str', difficulty: 'hard', repeat: 'once', date: next, createdDate: next, penalty: true });
          state.quests.push(pq);
          penaltyQuest = pq.title;
        }
      }
      results.push({ date: d, result: 'fail', done, total, lostStreak: lost, penaltyXp, penaltyQuest });
    }
    d = addDays(d, 1);
  }
  if (state.lastEvaluated < addDays(today, -1)) state.lastEvaluated = addDays(today, -1);
  checkAchievements(state, today, {});
  results.unlocked = ACHIEVEMENTS.filter((a) => state.achievements[a.id] && !before.has(a.id));
  return results;
}

export const BACKFILL_DAYS = 30; // 지난 날 체크는 최근 30일까지

/** 지난 날 체크로 고를 수 있는 가장 이른 날: 최근 30일 안에서, 기록·퀘스트가 생긴 날부터 */
export function backfillMin(state, today) {
  let first = state.profile.startDate;
  for (const d of Object.keys(state.log)) if (d < first) first = d;
  for (const q of state.quests) if (q.createdDate && q.createdDate < first) first = q.createdDate;
  const limit = addDays(today, -BACKFILL_DAYS);
  return first < limit ? limit : first;
}

/** 정산한 날 하나의 결과를 다시 정하고 하드 모드 패널티를 맞춘다 */
function settleResult(state, d) {
  const log = dayLog(state, d);
  const before = log.result || 'rest';
  const { total, ratio } = dayProgress(state, d);
  const after = total === 0 ? 'rest' : isCleared(state, ratio) ? 'clear' : 'fail';
  log.result = after;
  let penaltyBack = 0;
  if (after !== 'fail' && log.penaltyXp) {
    // 하드 모드 패널티 되돌리기(다음 날 패널티 퀘스트도 안 했으면 없앤다)
    penaltyBack = log.penaltyXp;
    addXp(state, log.penaltyXp);
    delete log.penaltyXp;
    const next = addDays(d, 1);
    state.quests = state.quests.filter((q) => !(q.penalty && q.date === next && state.log[next]?.done[q.id] == null));
  } else if (after === 'fail' && before !== 'fail' && state.profile.mode === 'hard') {
    const missed = questsFor(state, d).filter((q) => log.done[q.id] == null);
    log.penaltyXp = Math.round(missed.reduce((n, q) => n + questXp(q), 0) / 2);
    addXp(state, -log.penaltyXp);
    penaltyBack = -log.penaltyXp;
  }
  return { before, after, penaltyBack };
}

/**
 * 이미 정산한 지난 날의 체크를 바꾼 뒤 다시 정산한다.
 * 그날 결과(클리어/실패/휴식)를 다시 정하고, 하드 모드 패널티를 되돌리거나 매기고,
 * 그날부터 어제까지 연속 기록과 7일 연속 보너스를 다시 센다.
 * 돌려주는 값: { date, before, after, streak, bonus, penaltyBack, unlocked } (정산 전 날이면 null)
 */
export function resettleDay(state, date, today) {
  if (date >= today || date > state.lastEvaluated) return null;
  // 그날부터 어제까지 결과를 다시 정한다(패널티 퀘스트가 없어지면 다음 날 결과도 바뀔 수 있어서)
  let first = null;
  let penaltyBack = 0;
  for (let d = date; d <= state.lastEvaluated; d = addDays(d, 1)) {
    const r = settleResult(state, d);
    if (!first) first = r;
    penaltyBack += r.penaltyBack;
  }
  const { before, after } = first;
  // 그 전날까지 이어진 연속 기록
  let run = 0;
  for (let d = addDays(date, -1); state.log[d]?.result; d = addDays(d, -1)) {
    const r = state.log[d].result;
    if (r === 'fail') break;
    if (r === 'clear') run++;
  }
  // 그날부터 어제까지 다시 세기(7일마다 보너스, 이제 7일째가 아닌 날의 보너스는 되돌림)
  let best = state.streak.best;
  let bonus = 0;
  for (let d = date; d <= state.lastEvaluated; d = addDays(d, 1)) {
    const l = state.log[d];
    const r = l?.result || 'rest';
    if (r === 'fail') run = 0;
    else if (r === 'clear') run++;
    const should = r === 'clear' && run % 7 === 0;
    if (should && !l.streakBonus) {
      l.streakBonus = STREAK_BONUS;
      addXp(state, STREAK_BONUS);
      bonus += STREAK_BONUS;
    } else if (!should && l?.streakBonus) {
      addXp(state, -l.streakBonus);
      bonus -= l.streakBonus;
      delete l.streakBonus;
    }
    best = Math.max(best, run);
  }
  state.streak.current = run;
  state.streak.best = best;
  if (after === 'clear' && state.profile.mode === 'hard') unlock(state, 'hard_mode', date);
  const unlocked = checkAchievements(state, today, {});
  return { date, before, after, streak: run, bonus, penaltyBack, unlocked };
}

function hash(s) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return h;
}

export function planDay(state, today) {
  return Math.min(PLAN_DAYS, Math.max(1, daysBetween(state.profile.startDate, today) + 1));
}

/** 60일 격자: 각 칸 상태 'clear' | 'fail' | 'rest' | 'today' | 'future' */
export function planGrid(state, today) {
  const cells = [];
  for (let i = 0; i < PLAN_DAYS; i++) {
    const d = addDays(state.profile.startDate, i);
    let s = 'future';
    if (d === today) s = 'today';
    else if (d < today) s = state.log[d]?.result || 'rest';
    cells.push({ date: d, day: i + 1, status: s });
  }
  return cells;
}

/** 업적 달성: 날짜를 적고 보상 XP 를 준다(그날 기록에도 남김) */
export function unlock(state, id, date) {
  if (state.achievements[id]) return false;
  state.achievements[id] = date;
  const xp = achXp(id);
  if (xp) {
    addXp(state, xp);
    const log = dayLog(state, date);
    log.achXp = (log.achXp || 0) + xp;
  }
  return true;
}

/**
 * 예전 기록을 지금 규칙에 맞춘다. 돌려주는 값: { achXp } (예전에 딴 업적에 이번에 준 보상 XP)
 * - 66일 → 60일 여정: streak_66 업적은 streak_60 으로
 * - 업적 보상 XP 가 생기기 전에 딴 업적은 한 번에 보상
 */
export function migrateState(state) {
  const a = state.achievements || (state.achievements = {});
  if (a.streak_66 && !a.streak_60) a.streak_60 = a.streak_66;
  delete a.streak_66;
  let given = 0;
  if (!state.achXpGranted) {
    for (const id of Object.keys(a)) given += achXp(id);
    addXp(state, given);
    state.achXpGranted = true;
  }
  return { achXp: given };
}

/** 기록에서 세는 값들(업적용) */
export function achievementCounts(state) {
  let perfectDays = 0;
  let journalDays = 0;
  let hardDone = 0;
  let plannedDone = 0;
  let workoutDays = 0;
  const byId = new Map(state.quests.map((q) => [q.id, q]));
  for (const l of Object.values(state.log)) {
    if (l.bonus) perfectDays++;
    if (l.journal && l.journal.trim()) journalDays++;
    let workout = false;
    for (const id of Object.keys(l.done || {})) {
      const q = byId.get(id);
      if (q?.difficulty === 'hard') hardDone++;
      if (q?.planned) plannedDone++;
      if (q?.kind === 'workout') workout = true;
    }
    if (workout) workoutDays++;
  }
  return { perfectDays, journalDays, hardDone, plannedDone, workoutDays };
}

export function dayXp(state, date) {
  const l = state.log[date];
  if (!l) return 0;
  return Object.values(l.done).reduce((a, b) => a + b, 0) + (l.bonus || 0) + (l.journalXp || 0) + (l.streakBonus || 0) + (l.achXp || 0);
}

export function checkAchievements(state, date, opts = {}) {
  // 업적 XP 로 레벨이 오르면 레벨 업적이 또 열릴 수 있어서, 새 업적이 없을 때까지 다시 본다
  const got = [];
  for (let i = 0; i < 5; i++) {
    const more = checkOnce(state, date, opts);
    got.push(...more);
    if (!more.length) break;
  }
  return got;
}

function checkOnce(state, date, { perfect, journal, completedHour = null, penaltyDone = false } = {}) {
  const got = [];
  const t = (id, cond) => {
    if (cond && unlock(state, id, date)) got.push(ACHIEVEMENTS.find((a) => a.id === id));
  };
  const n = state.totalCompleted;
  for (const k of [1, 10, 50, 100, 200, 500, 1000]) t(k === 1 ? 'first_quest' : `quests_${k}`, n >= k);
  const c = achievementCounts(state);
  t('hard_10', c.hardDone >= 10);
  t('hard_50', c.hardDone >= 50);
  t('penalty_clear', penaltyDone);
  t('plan_done_10', c.plannedDone >= 10);
  t('plan_done_50', c.plannedDone >= 50);
  t('workout_first', c.workoutDays >= 1);
  t('workout_7', c.workoutDays >= 7);
  t('workout_30', c.workoutDays >= 30);
  t('planner', state.quests.filter((q) => !q.penalty).length >= 10);
  t('early_bird', completedHour != null && completedHour < 7);
  t('night_owl', completedHour != null && completedHour >= 23);
  t('perfect_day', perfect || c.perfectDays >= 1);
  t('perfect_7', c.perfectDays >= 7);
  t('perfect_30', c.perfectDays >= 30);
  t('weekend_warrior', perfect && [0, 6].includes(weekday(date)));
  t('xp_day_200', dayXp(state, date) - (state.log[date]?.achXp || 0) >= 200); // 업적 보상은 빼고
  t('journal', journal || c.journalDays >= 1);
  t('journal_7', c.journalDays >= 7);
  t('journal_30', c.journalDays >= 30);
  const s = state.streak.best;
  for (const k of [3, 7, 14, 21, 30, 60, 100]) t(`streak_${k}`, s >= k);
  const lv = levelInfo(state.xp).level;
  for (const k of [3, 5, 10, 15, 20, 25, 30, 35, 40, 50, 75, 100]) t(`level_${k}`, lv >= k);
  t('xp_10000', state.xp >= 10000);
  for (const st of STATS) {
    t(`stat_${st.id}_30`, state.stats[st.id] >= 30);
    t(`stat_${st.id}_100`, state.stats[st.id] >= 100);
  }
  t('all_20', STATS.every((st) => state.stats[st.id] >= 20));
  t('all_50', STATS.every((st) => state.stats[st.id] >= 50));
  t('plan_done', daysBetween(state.profile.startDate, date) >= PLAN_DAYS);
  t('season_2', (state.profile.season || 1) >= 2);
  return got;
}

/** 꾸미기를 바꿨을 때 (look: 새 모습, itemLevel: 입은 아이템의 해금 레벨) */
export function lookChanged(state, date, look, itemLevel) {
  state.lookChanges = (state.lookChanges || 0) + 1;
  const got = [];
  const t = (id, cond) => {
    if (cond && unlock(state, id, date)) got.push(ACHIEVEMENTS.find((a) => a.id === id));
  };
  t('dress_up', true);
  t('fashion_20', state.lookChanges >= 20);
  t('rare_item', itemLevel >= 30);
  t('full_set', ['hat', 'face', 'item', 'aura', 'bg'].every((k) => look[k] && look[k] !== 'none'));
  return got;
}

/** 최근 n일 XP(퀘스트+보너스+회고+업적, 패널티 차감) */
export function xpHistory(state, today, n = 7) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = addDays(today, -i);
    const l = state.log[d];
    let xp = 0;
    if (l) {
      xp = Object.values(l.done || {}).reduce((a, b) => a + b, 0) + (l.bonus || 0) + (l.journalXp || 0) + (l.streakBonus || 0) + (l.achXp || 0);
    }
    out.push({ date: d, xp, penalty: l?.penaltyXp || 0 });
  }
  return out;
}

export function newSeason(state, today) {
  state.profile.season = (state.profile.season || 1) + 1;
  state.profile.startDate = today;
}

export function validateState(s) {
  return !!(s && typeof s === 'object' && s.profile && Array.isArray(s.quests) && s.log && typeof s.xp === 'number' && s.stats);
}
