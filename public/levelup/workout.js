// 레벨업 데이즈 — 실내·맨몸 운동 사전과 오늘의 운동 추천

export const PARTS = [
  { id: 'chest', name: '가슴', icon: '🫁' },
  { id: 'back', name: '등', icon: '🔙' },
  { id: 'shoulder', name: '어깨·목', icon: '🤷' },
  { id: 'arm', name: '팔', icon: '💪' },
  { id: 'core', name: '복근·코어', icon: '🎯' },
  { id: 'glute', name: '엉덩이', icon: '🍑' },
  { id: 'leg', name: '하체', icon: '🦵' },
  { id: 'full', name: '전신', icon: '🔥' },
];

export const GOALS = [
  { id: 'strength', name: '근력 키우기', short: '근력', icon: '🏋️', desc: '세트 사이 30~60초 쉬며 정확한 자세로 천천히' },
  { id: 'fatburn', name: '체지방 감량', short: '다이어트', icon: '🔥', desc: '40초 운동 · 20초 휴식으로 쉬지 않고 이어서' },
  { id: 'stamina', name: '체력·지구력', short: '체력', icon: '🫀', desc: '숨이 조금 찰 정도로 꾸준한 속도 유지' },
  { id: 'flex', name: '유연성·스트레칭', short: '스트레칭', icon: '🧘', desc: '반동 없이 천천히 늘이고 호흡은 길게' },
  { id: 'posture', name: '자세 교정', short: '자세', icon: '🧍', desc: '거북목·굽은 등·허리 통증 예방 중심' },
  { id: 'relax', name: '스트레스·숙면', short: '휴식', icon: '🌙', desc: '자기 전이나 지칠 때 가볍게 몸을 풀기' },
];

export const LEVELS = [
  { id: 1, name: '초급', desc: '운동을 막 시작했어요' },
  { id: 2, name: '중급', desc: '주 2~3회 운동해요' },
  { id: 3, name: '고급', desc: '꾸준히 운동하고 있어요' },
];

// 요일별 추천 부위(일요일 = 0)
export const WEEK_PLAN = [
  { name: '회복 스트레칭', parts: ['full'], goal: 'flex' },
  { name: '하체 데이', parts: ['leg', 'glute'] },
  { name: '상체 밀기 데이', parts: ['chest', 'arm', 'shoulder'] },
  { name: '코어 데이', parts: ['core'] },
  { name: '등·자세 데이', parts: ['back', 'shoulder'] },
  { name: '전신 데이', parts: ['full', 'leg', 'core'] },
  { name: '유산소 데이', parts: ['full'], goal: 'fatburn' },
];

/*
 * dose: 한 세트의 양. reps(횟수) 또는 sec(초), side: 한쪽씩이면 true
 * role: warm(준비 운동) · main · cool(마무리 스트레칭)
 * quiet: 층간소음이 거의 없는 운동
 */
export const EXERCISES = [
  // ---- 가슴·팔·어깨 ----
  {
    id: 'pushup', name: '푸시업', icon: '🤸', parts: ['chest', 'arm', 'shoulder'], goals: ['strength', 'stamina'], level: 2, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['손을 어깨너비보다 조금 넓게 바닥에 짚고 다리를 뒤로 뻗어 머리부터 발끝까지 일직선을 만들어요.', '팔꿈치를 몸통 쪽으로 45도 정도 모으며 가슴이 바닥 가까이 갈 때까지 천천히 내려가요.', '손바닥으로 바닥을 밀어내듯 올라오며 숨을 내쉬어요.'],
    tips: ['엉덩이가 처지거나 솟지 않게 배에 힘을 주세요.', '손목이 아프면 주먹을 쥐거나 푸시업 바를 써요.'],
    easier: '무릎 푸시업이나 책상 짚고 푸시업', harder: '다이아몬드 푸시업, 발을 의자에 올리기',
  },
  {
    id: 'knee_pushup', name: '무릎 푸시업', icon: '🤸', parts: ['chest', 'arm'], goals: ['strength', 'posture'], level: 1, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['무릎을 바닥에 대고 손은 어깨너비보다 조금 넓게 짚어요.', '무릎부터 머리까지 일직선을 유지하며 가슴을 내려요.', '바닥을 밀어 올라와요.'],
    tips: ['무릎 아래에 수건을 깔면 덜 아파요.', '엉덩이만 뒤로 빠지지 않게 해요.'],
    easier: '벽 짚고 푸시업', harder: '일반 푸시업',
  },
  {
    id: 'incline_pushup', name: '책상 짚고 푸시업', icon: '🪑', parts: ['chest', 'arm'], goals: ['strength', 'posture'], level: 1, role: 'main', quiet: true,
    dose: { reps: 12 },
    steps: ['튼튼한 책상이나 싱크대 모서리를 어깨너비로 잡아요.', '발을 뒤로 빼서 몸을 비스듬히 일직선으로 만들어요.', '가슴이 모서리에 닿을 듯 내려갔다가 밀어 올라와요.'],
    tips: ['밀리지 않는 가구를 쓰세요.', '높이가 높을수록 쉬워요.'],
    easier: '벽 짚고 하기', harder: '더 낮은 의자 짚고 하기',
  },
  {
    id: 'diamond_pushup', name: '다이아몬드 푸시업', icon: '💎', parts: ['arm', 'chest'], goals: ['strength'], level: 3, role: 'main', quiet: true,
    dose: { reps: 8 },
    steps: ['양손 엄지와 검지를 맞대 다이아몬드 모양을 만들어 가슴 아래에 둬요.', '팔꿈치를 몸에 붙인 채 천천히 내려가요.', '팔 뒤쪽(삼두)에 힘을 주며 밀어 올라와요.'],
    tips: ['팔꿈치가 옆으로 벌어지지 않게 해요.'],
    easier: '무릎을 대고 하기', harder: '내려갈 때 3초 버티기',
  },
  {
    id: 'pike_pushup', name: '파이크 푸시업', icon: '🔺', parts: ['shoulder', 'arm'], goals: ['strength'], level: 3, role: 'main', quiet: true,
    dose: { reps: 8 },
    steps: ['푸시업 자세에서 엉덩이를 높이 들어 몸을 ㅅ자로 만들어요.', '정수리가 양손 사이 바닥을 향하도록 팔을 굽혀 내려가요.', '어깨로 밀어 올라와요.'],
    tips: ['목에 힘을 빼고 시선은 발 쪽을 봐요.'],
    easier: '무릎을 살짝 굽혀서 하기', harder: '발을 의자에 올리기',
  },
  {
    id: 'chair_dip', name: '의자 딥스', icon: '🪑', parts: ['arm', 'chest', 'shoulder'], goals: ['strength'], level: 2, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['고정된 의자 앞 끝을 등 뒤로 잡고 엉덩이를 의자 앞으로 빼요.', '팔꿈치가 뒤를 향하게 굽혀 몸을 내려요(팔꿈치 90도까지).', '팔을 펴서 올라와요.'],
    tips: ['바퀴 달린 의자는 쓰지 마세요.', '어깨가 아프면 깊이를 줄여요.'],
    easier: '무릎을 굽혀 발을 가까이', harder: '다리를 쭉 펴기',
  },
  {
    id: 'shoulder_tap', name: '숄더 탭 플랭크', icon: '👋', parts: ['core', 'shoulder'], goals: ['strength', 'stamina'], level: 2, role: 'main', quiet: true,
    dose: { reps: 20 },
    steps: ['팔을 편 플랭크 자세에서 발을 조금 넓게 벌려요.', '한 손으로 반대쪽 어깨를 톡 치고 내려놓아요.', '번갈아 반복하며 골반이 흔들리지 않게 버텨요.'],
    tips: ['천천히 할수록 코어에 더 효과적이에요.'],
    easier: '무릎을 대고 하기', harder: '발을 모으고 하기',
  },
  {
    id: 'arm_circle', name: '팔 돌리기', icon: '🔄', parts: ['shoulder'], goals: ['flex', 'posture', 'stamina'], level: 1, role: 'warm', quiet: true,
    dose: { sec: 40 },
    steps: ['팔을 옆으로 어깨높이까지 들어요.', '작은 원부터 큰 원까지 앞으로 20초 돌려요.', '반대 방향으로 20초 돌려요.'],
    tips: ['어깨를 귀 쪽으로 올리지 말아요.'],
    easier: '원을 작게', harder: '물병을 들고 하기',
  },
  {
    id: 'chin_tuck', name: '턱 당기기', icon: '🙂', parts: ['shoulder'], goals: ['posture', 'relax'], level: 1, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['허리를 펴고 앉거나 서서 시선은 정면을 봐요.', '턱을 수평으로 뒤로 당겨 이중턱을 만들듯 5초 버텨요.', '천천히 풀어요.'],
    tips: ['고개를 숙이는 게 아니라 뒤로 미는 동작이에요.', '거북목 예방에 좋아요.'],
    easier: '벽에 뒤통수를 대고 하기', harder: '누워서 머리를 살짝 들고 하기',
  },
  {
    id: 'ytw', name: '엎드려 Y·T·W', icon: '🦅', parts: ['back', 'shoulder'], goals: ['posture', 'strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 8 },
    steps: ['엎드려 이마를 수건 위에 두고 엄지를 위로 세워요.', '팔을 Y자로 들어 2초 버티고 내려요.', '이어서 T자, W자(팔꿈치 굽혀 등 뒤로 조이기)로 반복해요. Y·T·W가 1회예요.'],
    tips: ['허리가 아닌 날개뼈 사이 근육으로 들어 올려요.'],
    easier: '팔을 조금만 들기', harder: '물병을 들고 하기',
  },
  {
    id: 'towel_pulldown', name: '수건 랫풀다운', icon: '🧣', parts: ['back', 'shoulder'], goals: ['posture', 'strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 12 },
    steps: ['수건 양 끝을 잡고 팔을 머리 위로 쭉 뻗어요.', '수건을 양쪽으로 팽팽하게 당긴 채 가슴 앞쪽으로 팔꿈치를 내려요.', '날개뼈를 모았다가 다시 위로 뻗어요.'],
    tips: ['수건이 처지지 않게 계속 바깥으로 당겨요.'],
    easier: '천천히 범위를 줄여서', harder: '내린 자세에서 3초 버티기',
  },
  {
    id: 'superman', name: '슈퍼맨', icon: '🦸', parts: ['back', 'glute'], goals: ['posture', 'strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['엎드려 팔은 앞으로, 다리는 뒤로 쭉 뻗어요.', '팔과 다리를 동시에 바닥에서 살짝 들어 2초 버텨요.', '천천히 내려놓아요.'],
    tips: ['고개를 너무 들지 말고 시선은 바닥을 봐요.', '허리가 아프면 높이를 낮춰요.'],
    easier: '팔이나 다리 한쪽씩', harder: '들어 올린 채 5초 버티기',
  },
  {
    id: 'bird_dog', name: '버드독', icon: '🐕', parts: ['core', 'back'], goals: ['posture', 'strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 8, side: true },
    steps: ['네발 자세로 손은 어깨 아래, 무릎은 골반 아래에 둬요.', '오른팔과 왼다리를 바닥과 평행하게 뻗고 2초 버텨요.', '돌아와서 반대쪽도 해요.'],
    tips: ['등 위에 컵이 있다고 생각하고 몸통이 흔들리지 않게 해요.'],
    easier: '다리만 뻗기', harder: '팔꿈치와 무릎을 배 아래에서 맞닿게 했다가 뻗기',
  },
  {
    id: 'cat_cow', name: '고양이-소 스트레칭', icon: '🐈', parts: ['back'], goals: ['flex', 'posture', 'relax'], level: 1, role: 'warm', quiet: true,
    dose: { reps: 10 },
    steps: ['네발 자세를 만들어요.', '숨을 마시며 배를 내리고 가슴과 시선을 들어요(소).', '숨을 내쉬며 등을 둥글게 말고 배꼽을 봐요(고양이).'],
    tips: ['호흡에 맞춰 천천히 움직여요.'],
    easier: '움직이는 범위를 작게', harder: '각 자세에서 3초씩 머물기',
  },
  {
    id: 'child_pose', name: '아기 자세', icon: '🧎', parts: ['back', 'shoulder'], goals: ['flex', 'relax'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 40 },
    steps: ['무릎을 꿇고 앉아 엉덩이를 발뒤꿈치에 둬요.', '상체를 앞으로 숙여 이마를 바닥에 대고 팔은 앞으로 뻗어요.', '등이 늘어나는 느낌으로 천천히 호흡해요.'],
    tips: ['무릎이 불편하면 다리를 벌리거나 방석을 받쳐요.'],
    easier: '엉덩이 아래 베개 받치기', harder: '손을 좌우로 옮겨 옆구리까지 늘이기',
  },
  {
    id: 'chest_opener', name: '벽 가슴 스트레칭', icon: '🚪', parts: ['chest', 'shoulder'], goals: ['flex', 'posture'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 30, side: true },
    steps: ['벽 옆에 서서 팔꿈치를 90도로 굽혀 손바닥과 팔뚝을 벽에 대요.', '몸을 벽 반대쪽으로 천천히 돌려 가슴 앞이 늘어나게 해요.', '30초 유지 후 반대쪽도 해요.'],
    tips: ['굽은 어깨·라운드숄더에 좋아요.'],
    easier: '팔을 조금 낮게', harder: '팔을 머리 위로 조금 더 높게',
  },
  // ---- 코어 ----
  {
    id: 'plank', name: '플랭크', icon: '📏', parts: ['core'], goals: ['strength', 'posture', 'stamina'], level: 1, role: 'main', quiet: true,
    dose: { sec: 30 },
    steps: ['팔꿈치를 어깨 아래에 두고 엎드려요.', '발끝으로 몸을 들어 머리부터 발뒤꿈치까지 일직선을 만들어요.', '배꼽을 등 쪽으로 당기고 엉덩이에 힘을 준 채 버텨요.'],
    tips: ['숨을 참지 말고 짧게 계속 쉬어요.', '허리가 아프면 바로 멈추고 무릎을 대요.'],
    easier: '무릎 대고 플랭크', harder: '한 다리 들기, 60초 버티기',
  },
  {
    id: 'side_plank', name: '사이드 플랭크', icon: '📐', parts: ['core'], goals: ['strength', 'posture'], level: 2, role: 'main', quiet: true,
    dose: { sec: 20, side: true },
    steps: ['옆으로 누워 팔꿈치를 어깨 아래에 둬요.', '골반을 들어 머리부터 발까지 일직선으로 버텨요.', '반대쪽도 같은 시간 해요.'],
    tips: ['골반이 아래로 처지지 않게 해요.'],
    easier: '아래쪽 무릎을 굽혀 대고 하기', harder: '위쪽 다리를 들기',
  },
  {
    id: 'crunch', name: '크런치', icon: '🌀', parts: ['core'], goals: ['strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 15 },
    steps: ['누워서 무릎을 세우고 손은 가슴 위나 귀 옆에 둬요.', '숨을 내쉬며 날개뼈가 바닥에서 떨어질 만큼만 상체를 말아 올려요.', '천천히 내려와요.'],
    tips: ['손으로 목을 당기지 말아요.', '턱과 가슴 사이 주먹 하나 공간을 유지해요.'],
    easier: '범위를 작게', harder: '올라와서 2초 멈추기',
  },
  {
    id: 'bicycle', name: '바이시클 크런치', icon: '🚲', parts: ['core'], goals: ['fatburn', 'strength'], level: 2, role: 'main', quiet: true,
    dose: { reps: 20 },
    steps: ['누워서 손을 귀 옆에 두고 다리를 들어 무릎을 90도로 굽혀요.', '오른쪽 팔꿈치와 왼쪽 무릎을 가깝게 하며 오른 다리는 뻗어요.', '자전거 타듯 번갈아 반복해요.'],
    tips: ['허리를 바닥에 붙인 채로 해요.'],
    easier: '천천히, 다리를 높게', harder: '다리를 더 낮게 뻗기',
  },
  {
    id: 'leg_raise', name: '레그 레이즈', icon: '🦵', parts: ['core'], goals: ['strength'], level: 2, role: 'main', quiet: true,
    dose: { reps: 10 },
    steps: ['누워서 손을 엉덩이 옆이나 아래에 둬요.', '다리를 모아 천장 쪽으로 들어 올려요.', '허리가 뜨지 않는 높이까지만 천천히 내려요.'],
    tips: ['허리가 바닥에서 뜨면 무릎을 굽혀서 해요.'],
    easier: '무릎 굽혀서 하기', harder: '내릴 때 바닥에 닿기 직전 2초 버티기',
  },
  {
    id: 'dead_bug', name: '데드버그', icon: '🪲', parts: ['core'], goals: ['posture', 'strength'], level: 1, role: 'main', quiet: true,
    dose: { reps: 8, side: true },
    steps: ['누워서 팔은 천장으로 뻗고 무릎은 90도로 들어요.', '허리를 바닥에 붙인 채 오른팔과 왼다리를 천천히 바닥 가까이 뻗어요.', '돌아와서 반대쪽을 해요.'],
    tips: ['허리 통증이 있을 때도 비교적 안전한 코어 운동이에요.'],
    easier: '다리만 뻗기', harder: '더 천천히 4초에 걸쳐 뻗기',
  },
  {
    id: 'mountain_climber', name: '마운틴 클라이머', icon: '⛰️', parts: ['core', 'full'], goals: ['fatburn', 'stamina'], level: 2, role: 'main', quiet: false,
    dose: { sec: 30 },
    steps: ['팔을 편 플랭크 자세를 만들어요.', '한쪽 무릎을 가슴 쪽으로 당겼다가 제자리로 돌려요.', '달리듯 빠르게 번갈아 반복해요.'],
    tips: ['엉덩이가 들리지 않게 몸을 낮게 유지해요.', '층간소음이 걱정되면 천천히 걸어 올리듯 해요.'],
    easier: '천천히 한 다리씩', harder: '무릎을 반대쪽 팔꿈치로 대각선 당기기',
  },
  {
    id: 'hollow_hold', name: '할로우 홀드', icon: '🍌', parts: ['core'], goals: ['strength'], level: 3, role: 'main', quiet: true,
    dose: { sec: 20 },
    steps: ['누워서 허리를 바닥에 꾹 붙여요.', '팔은 머리 위로, 다리는 모아 뻗은 채 둘 다 바닥에서 살짝 들어요.', '바나나 모양으로 버텨요.'],
    tips: ['허리가 뜨면 팔·다리를 더 높이 들어요.'],
    easier: '무릎을 굽혀 가슴 쪽으로', harder: '30초 이상 버티기',
  },
  // ---- 하체·엉덩이 ----
  {
    id: 'squat', name: '스쿼트', icon: '🏋️', parts: ['leg', 'glute'], goals: ['strength', 'fatburn', 'stamina'], level: 1, role: 'main', quiet: true,
    dose: { reps: 15 },
    steps: ['발을 어깨너비로 벌리고 발끝은 살짝 바깥을 향해요.', '의자에 앉듯 엉덩이를 뒤로 빼며 허벅지가 바닥과 평행할 때까지 앉아요.', '발바닥 전체로 바닥을 밀며 일어나요.'],
    tips: ['무릎이 안쪽으로 모이지 않게 발끝 방향과 맞춰요.', '허리는 곧게, 가슴은 펴요.'],
    easier: '의자에 앉았다 일어나기', harder: '점프 스쿼트, 불가리안 스쿼트',
  },
  {
    id: 'sumo_squat', name: '와이드 스쿼트', icon: '🤼', parts: ['leg', 'glute'], goals: ['strength', 'fatburn'], level: 1, role: 'main', quiet: true,
    dose: { reps: 15 },
    steps: ['발을 어깨너비의 두 배로 넓게 벌리고 발끝은 45도 바깥으로 둬요.', '상체를 세운 채 무릎이 발끝 방향으로 가도록 앉아요.', '엉덩이를 조이며 일어나요.'],
    tips: ['허벅지 안쪽과 엉덩이에 효과적이에요.'],
    easier: '얕게 앉기', harder: '앉은 자세에서 3초 버티기',
  },
  {
    id: 'lunge', name: '런지', icon: '🚶', parts: ['leg', 'glute'], goals: ['strength', 'stamina'], level: 2, role: 'main', quiet: true,
    dose: { reps: 10, side: true },
    steps: ['다리를 앞뒤로 크게 벌려 서요.', '뒷무릎이 바닥에 닿기 직전까지 수직으로 내려가요.', '앞발 뒤꿈치로 밀며 올라와요. 한쪽을 마치고 반대쪽을 해요.'],
    tips: ['상체는 꼿꼿이, 앞무릎이 안쪽으로 꺾이지 않게 해요.'],
    easier: '벽이나 의자를 잡고 하기', harder: '걸으며 하는 워킹 런지',
  },
  {
    id: 'bulgarian', name: '불가리안 스플릿 스쿼트', icon: '🦿', parts: ['leg', 'glute'], goals: ['strength'], level: 3, role: 'main', quiet: true,
    dose: { reps: 8, side: true },
    steps: ['의자를 등지고 서서 한 발 등을 의자 위에 올려요.', '앞다리 무릎을 굽혀 천천히 내려가요.', '앞발로 밀어 올라와요.'],
    tips: ['균형이 어려우면 벽을 짚어요.'],
    easier: '일반 런지', harder: '물병이나 가방을 들고 하기',
  },
  {
    id: 'glute_bridge', name: '글루트 브릿지', icon: '🌉', parts: ['glute', 'core'], goals: ['strength', 'posture'], level: 1, role: 'main', quiet: true,
    dose: { reps: 15 },
    steps: ['누워서 무릎을 세우고 발은 골반너비로 둬요.', '엉덩이를 조이며 어깨부터 무릎까지 일직선이 되도록 골반을 들어요.', '2초 버틴 뒤 천천히 내려요.'],
    tips: ['허리가 아니라 엉덩이로 들어 올려요.', '오래 앉아 있는 사람에게 특히 좋아요.'],
    easier: '범위를 작게', harder: '한 다리 브릿지',
  },
  {
    id: 'single_bridge', name: '한 다리 브릿지', icon: '🌁', parts: ['glute'], goals: ['strength'], level: 2, role: 'main', quiet: true,
    dose: { reps: 10, side: true },
    steps: ['브릿지 자세에서 한쪽 다리를 쭉 펴서 들어요.', '바닥에 있는 다리로 골반을 들어 올려요.', '골반이 기울지 않게 천천히 내려요.'],
    tips: ['골반이 한쪽으로 처지지 않게 해요.'],
    easier: '두 다리 브릿지', harder: '발을 의자 위에 두고 하기',
  },
  {
    id: 'calf_raise', name: '카프 레이즈', icon: '🦶', parts: ['leg'], goals: ['strength', 'stamina'], level: 1, role: 'main', quiet: true,
    dose: { reps: 20 },
    steps: ['벽을 가볍게 짚고 발을 골반너비로 벌려 서요.', '발뒤꿈치를 최대한 높이 들어 1초 버텨요.', '천천히 내려요.'],
    tips: ['붓기 완화와 종아리 근력에 좋아요.'],
    easier: '앉아서 하기', harder: '계단 끝에서 한 발로 하기',
  },
  {
    id: 'wall_sit', name: '월 싯', icon: '🧱', parts: ['leg'], goals: ['strength', 'stamina'], level: 1, role: 'main', quiet: true,
    dose: { sec: 30 },
    steps: ['벽에 등을 대고 서서 발을 앞으로 반걸음 내밀어요.', '벽을 타고 내려가 무릎이 90도가 되게 앉아요.', '그대로 버텨요.'],
    tips: ['무릎이 발끝보다 앞으로 나가지 않게 해요.'],
    easier: '조금 덜 앉기', harder: '60초 버티기',
  },
  {
    id: 'jump_squat', name: '점프 스쿼트', icon: '🦘', parts: ['leg', 'full'], goals: ['fatburn', 'stamina'], level: 2, role: 'main', quiet: false,
    dose: { reps: 10 },
    steps: ['스쿼트 자세로 앉아요.', '바닥을 힘차게 밀며 위로 점프해요.', '무릎을 살짝 굽혀 부드럽게 착지하고 바로 다음 스쿼트로 이어가요.'],
    tips: ['착지할 때 소리가 나지 않게 사뿐히 내려요.', '층간소음이 걱정되면 까치발 스쿼트로 바꿔요.'],
    easier: '점프 대신 까치발로 일어나기', harder: '20회 연속',
  },
  {
    id: 'skater', name: '스케이터', icon: '⛸️', parts: ['leg', 'glute'], goals: ['fatburn', 'stamina'], level: 2, role: 'main', quiet: false,
    dose: { reps: 16 },
    steps: ['한 발로 서서 옆으로 크게 뛰어 반대 발로 착지해요.', '착지한 발 뒤로 다른 발을 대각선으로 보내요.', '스케이트 타듯 좌우로 반복해요.'],
    tips: ['조용히 하려면 점프 대신 크게 옆으로 걸어요.'],
    easier: '점프 없이 사이드 스텝', harder: '더 멀리, 더 빠르게',
  },
  {
    id: 'hip_flexor', name: '고관절 스트레칭', icon: '🧎', parts: ['leg', 'glute'], goals: ['flex', 'posture', 'relax'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 30, side: true },
    steps: ['한쪽 무릎을 바닥에 대고 다른 발은 앞에 두는 런지 자세를 만들어요.', '골반을 앞으로 천천히 밀어 뒷다리 허벅지 앞쪽을 늘여요.', '30초 유지 후 바꿔요.'],
    tips: ['오래 앉아 있어 뻣뻣해진 고관절과 허리에 좋아요.'],
    easier: '골반을 조금만 밀기', harder: '같은 쪽 팔을 위로 들어 옆으로 기울이기',
  },
  {
    id: 'hamstring', name: '햄스트링 스트레칭', icon: '🙇', parts: ['leg'], goals: ['flex', 'relax'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 30, side: true },
    steps: ['앉아서 한 다리는 쭉 펴고 다른 다리는 굽혀 발을 허벅지 안쪽에 대요.', '허리를 편 채 펴진 다리 쪽으로 상체를 숙여요.', '허벅지 뒤가 당기는 곳에서 멈춰 호흡해요.'],
    tips: ['반동을 주지 말고 천천히 해요.'],
    easier: '무릎을 살짝 굽히기', harder: '수건으로 발끝을 감아 당기기',
  },
  {
    id: 'figure4', name: '4자 엉덩이 스트레칭', icon: '4️⃣', parts: ['glute'], goals: ['flex', 'relax', 'posture'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 30, side: true },
    steps: ['누워서 무릎을 세우고 한쪽 발목을 반대쪽 무릎 위에 올려 4자를 만들어요.', '아래쪽 허벅지를 두 손으로 잡아 가슴 쪽으로 당겨요.', '엉덩이 바깥쪽이 늘어나게 30초 유지해요.'],
    tips: ['의자에 앉아서도 할 수 있어요.'],
    easier: '당기는 힘을 약하게', harder: '더 가까이 당기기',
  },
  // ---- 전신·유산소 ----
  {
    id: 'jumping_jack', name: '점핑잭', icon: '⭐', parts: ['full'], goals: ['fatburn', 'stamina'], level: 1, role: 'warm', quiet: false,
    dose: { sec: 40 },
    steps: ['발을 모으고 팔은 옆에 두고 서요.', '점프하며 다리를 벌리고 팔을 머리 위로 올려요.', '다시 점프하며 처음 자세로 돌아와요.'],
    tips: ['층간소음이 걱정되면 점프 대신 한 발씩 옆으로 내딛어요.'],
    easier: '스텝 잭(점프 없이)', harder: '더 빠르게 60초',
  },
  {
    id: 'step_touch', name: '사이드 스텝 터치', icon: '👣', parts: ['full'], goals: ['fatburn', 'stamina', 'relax'], level: 1, role: 'warm', quiet: true,
    dose: { sec: 60 },
    steps: ['가볍게 무릎을 굽히고 서요.', '오른발을 옆으로 내딛고 왼발을 붙이며 팔을 흔들어요.', '반대로 반복하며 리듬을 타요.'],
    tips: ['소음 없이 할 수 있는 유산소예요. 좋아하는 노래 한 곡 동안 해 보세요.'],
    easier: '천천히', harder: '스쿼트를 섞어 낮게',
  },
  {
    id: 'high_knee', name: '제자리 하이니', icon: '🏃', parts: ['full', 'leg'], goals: ['fatburn', 'stamina'], level: 2, role: 'main', quiet: false,
    dose: { sec: 30 },
    steps: ['제자리에서 달리듯 무릎을 허리 높이까지 번갈아 올려요.', '팔을 앞뒤로 힘차게 흔들어요.', '발 앞쪽으로 가볍게 착지해요.'],
    tips: ['조용히 하려면 빠르게 걷듯 무릎만 높이 올려요.'],
    easier: '제자리 걷기로 무릎 올리기', harder: '45초 전력',
  },
  {
    id: 'burpee', name: '버피', icon: '💥', parts: ['full'], goals: ['fatburn', 'stamina'], level: 3, role: 'main', quiet: false,
    dose: { reps: 8 },
    steps: ['서서 쪼그려 앉아 손을 바닥에 짚어요.', '다리를 뒤로 뛰어 플랭크 자세를 만들고 다시 발을 손 쪽으로 당겨요.', '일어나며 위로 점프해요.'],
    tips: ['허리가 처지지 않게 하고, 힘들면 점프를 빼요.'],
    easier: '점프·뛰기 없이 한 발씩 걸어서', harder: '플랭크에서 푸시업 1회 추가',
  },
  {
    id: 'inchworm', name: '인치웜', icon: '🐛', parts: ['full', 'core'], goals: ['flex', 'strength'], level: 2, role: 'warm', quiet: true,
    dose: { reps: 6 },
    steps: ['서서 허리를 숙여 손을 바닥에 짚어요(무릎은 살짝 굽혀도 돼요).', '손으로 걸어 나가 플랭크 자세를 만들어요.', '손으로 다시 걸어 돌아와 일어나요.'],
    tips: ['허벅지 뒤와 어깨가 함께 풀려요.'],
    easier: '무릎을 많이 굽혀서', harder: '플랭크에서 푸시업 1회',
  },
  {
    id: 'spinal_twist', name: '누워서 허리 비틀기', icon: '🌙', parts: ['back', 'core'], goals: ['flex', 'relax'], level: 1, role: 'cool', quiet: true,
    dose: { sec: 30, side: true },
    steps: ['누워서 두 무릎을 세워요.', '팔을 양옆으로 벌리고 무릎을 한쪽으로 천천히 넘겨요.', '어깨는 바닥에 붙인 채 고개는 반대쪽을 보며 호흡해요.'],
    tips: ['잠들기 전 하면 긴장이 풀려요.'],
    easier: '무릎을 조금만 넘기기', harder: '위쪽 다리를 쭉 펴기',
  },
  {
    id: 'breathing', name: '4-7-8 호흡', icon: '🌬️', parts: ['full'], goals: ['relax'], level: 1, role: 'cool', quiet: true,
    dose: { reps: 4 },
    steps: ['편하게 앉거나 누워 눈을 감아요.', '코로 4초 들이마시고, 7초 숨을 멈춰요.', '입으로 8초 동안 길게 내쉬어요. 이게 1회예요.'],
    tips: ['어지러우면 숨 멈추는 시간을 줄여요.'],
    easier: '4초 들숨 · 6초 날숨', harder: '6회 반복',
  },
];

export const exerciseById = (id) => EXERCISES.find((e) => e.id === id);

/** 한 세트 표시: '15회 × 3세트', '30초 × 3세트', '좌우 각 10회 × 3세트' */
export function doseText(ex, sets) {
  const one = ex.dose.reps ? `${ex.dose.reps}회` : `${ex.dose.sec}초`;
  return `${ex.dose.side ? '좌우 각 ' : ''}${one} × ${sets}세트`;
}

/** 운동 하나 걸리는 시간(초): 횟수는 1회 3초, 세트 사이 휴식 포함 */
function exSeconds(ex, sets, rest) {
  const work = (ex.dose.reps ? ex.dose.reps * 3 : ex.dose.sec) * (ex.dose.side ? 2 : 1);
  return sets * work + (sets - 1) * rest;
}

// 날짜·선택에 따라 매번 같은 결과가 나오는 난수
function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function pick(list, n, rnd, avoid = new Set()) {
  const pool = list.filter((e) => !avoid.has(e.id));
  const out = [];
  while (pool.length && out.length < n) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
}

/**
 * 오늘의 루틴.
 * @param date 'YYYY-MM-DD'
 * @param opts.goal GOALS id, opts.level 1~3, opts.part 'auto'(요일 추천) | 'all' | PARTS id, opts.quiet 소음 없는 운동만, opts.seed 다른 루틴 보기
 * @returns { title, theme, goal, items: [{ ex, sets, text, phase }], minutes }
 */
export function dailyRoutine(date, { goal = 'strength', level = 1, part = 'auto', quiet = false, seed = 0 } = {}) {
  const wd = new Date(`${date}T00:00:00`).getDay();
  const plan = WEEK_PLAN[wd];
  const useGoal = part === 'auto' && plan.goal ? plan.goal : goal;
  const parts = part === 'auto' ? plan.parts : part === 'all' ? null : [part];
  const rnd = seeded(`${date}|${useGoal}|${level}|${part}|${quiet}${seed ? `|${seed}` : ''}`);
  const ok = (e) => e.level <= level && (!quiet || e.quiet);
  const inParts = (e) => !parts || e.parts.some((p) => parts.includes(p));
  const stretchy = useGoal === 'flex' || useGoal === 'relax';

  const used = new Set();
  const warm = pick(EXERCISES.filter((e) => e.role === 'warm' && ok(e)), 1, rnd);
  warm.forEach((e) => used.add(e.id));

  // 본운동: 목적과 부위가 모두 맞는 것 → 부위만 맞는 것 → 목적만 맞는 것 순으로 채운다
  const mainCount = stretchy ? 4 : level === 1 ? 4 : 5;
  const roleOk = (e) => (stretchy ? e.role !== 'warm' : e.role === 'main');
  const tiers = [
    (e) => roleOk(e) && ok(e) && e.goals.includes(useGoal) && inParts(e),
    (e) => roleOk(e) && ok(e) && inParts(e),
    (e) => roleOk(e) && ok(e) && e.goals.includes(useGoal),
    (e) => roleOk(e) && ok(e),
  ];
  const main = [];
  for (const f of tiers) {
    if (main.length >= mainCount) break;
    const got = pick(EXERCISES.filter(f), mainCount - main.length, rnd, used);
    got.forEach((e) => used.add(e.id));
    main.push(...got);
  }
  const cool = stretchy ? [] : pick(EXERCISES.filter((e) => e.role === 'cool' && ok(e) && (!parts || inParts(e))), 1, rnd, used);
  if (!stretchy && !cool.length) cool.push(...pick(EXERCISES.filter((e) => e.role === 'cool' && ok(e)), 1, rnd, used));

  const circuit = useGoal === 'fatburn' || useGoal === 'stamina';
  const sets = stretchy ? 1 : level === 1 ? 2 : 3;
  const rest = circuit ? 20 : 40;
  const items = [
    ...warm.map((ex) => ({ ex, sets: 1, phase: 'warm' })),
    ...main.map((ex) => ({ ex, sets, phase: 'main' })),
    ...cool.map((ex) => ({ ex, sets: 1, phase: 'cool' })),
  ].map((it) => ({ ...it, text: circuit && it.phase === 'main' ? `40초 운동 · 20초 휴식 × ${sets}라운드` : doseText(it.ex, it.sets) }));
  const secs = items.reduce((n, it) => n + (circuit && it.phase === 'main' ? it.sets * 60 : exSeconds(it.ex, it.sets, rest)) + 15, 0);
  const goalObj = GOALS.find((g) => g.id === useGoal) || GOALS[0];
  const theme = part === 'auto' ? plan.name : part === 'all' ? '전신 고르게' : PARTS.find((p) => p.id === part)?.name || '';
  return { title: `${theme} · ${goalObj.short}`, theme, goal: goalObj, items, minutes: Math.max(5, Math.round(secs / 60)) };
}

/** 운동 사전 걸러 보기 */
export function filterExercises({ part = 'all', goal = 'all' } = {}) {
  return EXERCISES.filter((e) => (part === 'all' || e.parts.includes(part)) && (goal === 'all' || e.goals.includes(goal)));
}
