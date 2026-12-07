import { describe, expect, it } from 'vitest';
import * as Core from '../public/levelup/core.js';

// core.js 는 브라우저에서 바로 도는 순수 JS 라서 테스트에서는 느슨한 타입으로 쓴다
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const C: any = Core;

function fresh(mode: 'normal' | 'hard' = 'normal') {
  return C.createState({
    name: '테스터',
    mode,
    areas: ['body'],
    quests: [
      { title: 'A', stat: 'str', difficulty: 'easy' },
      { title: 'B', stat: 'wis', difficulty: 'normal' },
      { title: 'C', stat: 'foc', difficulty: 'hard' },
      { title: 'D', stat: 'dis', difficulty: 'normal' },
      { title: 'E', stat: 'cha', difficulty: 'normal' },
    ],
    today: '2026-12-01',
  });
}

describe('levelup core', () => {
  it('레벨 곡선: 75 XP면 레벨 2', () => {
    expect(C.levelInfo(0)).toEqual({ level: 1, current: 0, next: 75 });
    expect(C.levelInfo(75).level).toBe(2);
    expect(C.levelInfo(74).level).toBe(1);
    expect(C.rankFor(1).id).toBe('E');
    expect(C.rankFor(10).id).toBe('C');
    expect(C.rankFor(60).id).toBe('S');
  });

  it('퀘스트 완료 → XP·능력치, 취소하면 되돌림', () => {
    const s = fresh();
    const [a] = s.quests;
    const r = C.toggleQuest(s, a.id, '2026-12-01');
    expect(r.gained).toBe(10 + C.comboBonus(1)); // 완료 보너스 +3
    expect(r.achXp).toBe(C.achXp('first_quest'));
    expect(s.xp).toBe(10 + C.comboBonus(1) + C.achXp('first_quest')); // 퀘스트 + 첫 퀘스트 업적 보상
    expect(s.stats.str).toBe(1);
    expect(r.unlocked.map((x: { id: string }) => x.id)).toContain('first_quest');
    C.toggleQuest(s, a.id, '2026-12-01');
    expect(s.xp).toBe(C.achXp('first_quest')); // 업적 보상은 그대로
    expect(s.stats.str).toBe(0);
  });

  it('모두 완료하면 완벽한 하루 보너스, 하나 취소하면 보너스도 회수', () => {
    const s = fresh();
    let last;
    for (const q of s.quests) last = C.toggleQuest(s, q.id, '2026-12-01');
    expect(last.perfect).toBe(true);
    const ach = () => Object.keys(s.achievements).reduce((n: number, id: string) => n + C.achXp(id), 0);
    expect(s.xp).toBe(10 + 25 + 50 + 25 + 25 + 5 * C.comboBonus(1) + C.PERFECT_BONUS + ach());
    C.toggleQuest(s, s.quests[0].id, '2026-12-01');
    expect(s.xp).toBe(25 + 50 + 25 + 25 + 4 * C.comboBonus(1) + ach());
  });

  it('일반 모드: 80% 이상이면 클리어, 미만이면 연속 끊김', () => {
    const s = fresh();
    s.quests.slice(0, 4).forEach((q: { id: string }) => C.toggleQuest(s, q.id, '2026-12-01')); // 4/5
    C.toggleQuest(s, s.quests[0].id, '2026-12-02'); // 1/5
    const res = C.evaluateUntil(s, '2026-12-03');
    expect(res.map((r: { result: string }) => r.result)).toEqual(['clear', 'fail']);
    expect(s.streak).toEqual({ current: 0, best: 1 });
    expect(s.log['2026-12-02'].penaltyXp).toBeUndefined();
    // 두 번 정산해도 같은 날을 다시 세지 않음
    expect(C.evaluateUntil(s, '2026-12-03')).toHaveLength(0);
  });

  it('하드 모드: 실패하면 못 한 퀘스트 XP 절반 차감 + 다음 날 패널티 퀘스트', () => {
    const s = fresh('hard');
    s.quests.slice(0, 4).forEach((q: { id: string }) => C.toggleQuest(s, q.id, '2026-12-01')); // E(25) 못 함
    const xpBefore = s.xp;
    const [r] = C.evaluateUntil(s, '2026-12-02');
    expect(r.result).toBe('fail');
    expect(r.penaltyXp).toBe(13);
    expect(s.xp).toBe(xpBefore - 13);
    const todays = C.questsFor(s, '2026-12-02');
    expect(todays.some((q: { penalty: boolean }) => q.penalty)).toBe(true);
    expect(C.questsFor(s, '2026-12-03').some((q: { penalty: boolean }) => q.penalty)).toBe(false);
  });

  it('7일 연속 클리어마다 보너스, 퀘스트 없는 날은 휴식일', () => {
    const s = fresh();
    for (let i = 0; i < 7; i++) {
      const d = C.addDays('2026-12-01', i);
      s.quests.forEach((q: { id: string }) => C.toggleQuest(s, q.id, d));
    }
    const res = C.evaluateUntil(s, '2026-12-08');
    expect(res.at(-1).streakBonus).toBe(C.STREAK_BONUS);
    expect(s.streak.current).toBe(7);
    expect(s.achievements.streak_7).toBeTruthy();
  });

  it('퀘스트 완료 보너스: 같은 퀘스트를 연속으로 할수록 더 많이(10일째부터 +30), 하루 쉬면 처음부터', () => {
    const s = fresh();
    const q = s.quests[1]; // 보통 25
    const got = [];
    for (let i = 0; i < 12; i++) got.push(C.toggleQuest(s, q.id, C.addDays('2026-12-01', i)));
    expect(got.map((r: { combo: number }) => r.combo).slice(0, 4)).toEqual([1, 2, 3, 4]);
    expect(got[0].gained).toBe(25 + 3);
    expect(got[2].gained).toBe(25 + 9);
    expect(got[11].comboXp).toBe(30); // 최대
    // 하루 건너뛰면 다시 1일째
    expect(C.toggleQuest(s, q.id, '2026-12-14').combo).toBe(1);
    // 취소하면 받은 만큼 정확히 되돌림
    const xp = s.xp;
    const r = C.toggleQuest(s, q.id, '2026-12-14');
    expect(r.gained).toBe(-(25 + 3));
    expect(s.xp).toBe(xp - 28);
  });

  it('요일 반복 퀘스트는 그 요일끼리 이어서 센다', () => {
    const s = fresh();
    s.quests = [C.makeQuest({ title: '월수금', repeat: 'weekly', days: [1, 3, 5], createdDate: '2026-11-30' })];
    const q = s.quests[0];
    C.toggleQuest(s, q.id, '2026-11-30'); // 월
    C.toggleQuest(s, q.id, '2026-12-02'); // 수
    expect(C.toggleQuest(s, q.id, '2026-12-04').combo).toBe(3); // 금: 3번째 연속
  });

  it('빼먹은 지난 날 체크: 그날을 다시 정산해서 실패 → 클리어, 끊긴 연속 기록이 이어진다', () => {
    const s = fresh();
    const all = (d: string) => s.quests.forEach((q: { id: string }) => C.toggleQuest(s, q.id, d));
    all('2026-12-01');
    C.toggleQuest(s, s.quests[0].id, '2026-12-02'); // 1/5 → 실패
    all('2026-12-03');
    C.evaluateUntil(s, '2026-12-04');
    expect(s.streak.current).toBe(1);
    expect(s.log['2026-12-02'].result).toBe('fail');
    // 12월 2일에 빼먹은 체크를 한다
    s.quests.slice(1, 4).forEach((q: { id: string }) => C.toggleQuest(s, q.id, '2026-12-02', null));
    const re = C.resettleDay(s, '2026-12-02', '2026-12-04');
    expect(re.before).toBe('fail');
    expect(re.after).toBe('clear');
    expect(s.streak).toEqual({ current: 3, best: 3 });
    // 다시 빼면 실패로 돌아간다
    s.quests.slice(1, 4).forEach((q: { id: string }) => C.toggleQuest(s, q.id, '2026-12-02', null));
    expect(C.resettleDay(s, '2026-12-02', '2026-12-04').after).toBe('fail');
    expect(s.streak.current).toBe(1);
    expect(s.streak.best).toBe(3);
    // 오늘·정산 전 날은 다시 정산하지 않는다
    expect(C.resettleDay(s, '2026-12-04', '2026-12-04')).toBe(null);
  });

  it('빼먹은 체크로 7일 연속이 되면 보너스, 하드 모드 패널티는 돌려받는다', () => {
    const s = fresh('hard');
    const all = (d: string) => s.quests.forEach((q: { id: string }) => C.toggleQuest(s, q.id, d));
    for (let i = 0; i < 7; i++) if (i !== 3) all(C.addDays('2026-12-01', i));
    C.evaluateUntil(s, '2026-12-08');
    const pen = s.log['2026-12-04'].penaltyXp;
    expect(pen).toBeGreaterThan(0);
    expect(s.quests.some((q: { penalty: boolean; date: string }) => q.penalty && q.date === '2026-12-05')).toBe(true);
    const xp = s.xp;
    s.quests.filter((q: { penalty: boolean }) => !q.penalty).forEach((q: { id: string }) => C.toggleQuest(s, q.id, '2026-12-04', null));
    const gained = s.xp - xp;
    const re = C.resettleDay(s, '2026-12-04', '2026-12-08');
    expect(re.after).toBe('clear');
    expect(re.penaltyBack).toBeGreaterThanOrEqual(pen); // 다음 날(패널티 퀘스트가 없어져 클리어가 된 날) 패널티도 돌려받음
    expect(re.bonus).toBe(C.STREAK_BONUS);
    expect(s.streak.current).toBe(7);
    expect(s.xp - xp - gained).toBeGreaterThanOrEqual(re.penaltyBack + C.STREAK_BONUS);
    expect(s.quests.some((q: { penalty: boolean; date: string }) => q.penalty && q.date === '2026-12-05')).toBe(false); // 안 한 패널티 퀘스트는 없앰
  });

  it('지난 날 체크는 최근 30일, 처음 쓴 날부터', () => {
    const s = fresh();
    expect(C.backfillMin(s, '2026-12-05')).toBe('2026-12-01');
    expect(C.backfillMin(s, '2027-03-01')).toBe(C.addDays('2027-03-01', -C.BACKFILL_DAYS));
  });

  it('요일 반복·하루짜리·보관된 퀘스트', () => {
    const s = fresh();
    s.quests = [];
    s.quests.push(C.makeQuest({ title: '월수금', repeat: 'weekly', days: [1, 3, 5], createdDate: '2026-12-01' }));
    s.quests.push(C.makeQuest({ title: '하루', repeat: 'once', date: '2026-12-04', createdDate: '2026-12-01' }));
    // 2026-12-02 수요일, 12-03 목요일, 12-04 금요일
    expect(C.questsFor(s, '2026-12-02').map((q: { title: string }) => q.title)).toEqual(['월수금']);
    expect(C.questsFor(s, '2026-12-03')).toEqual([]);
    expect(C.questsFor(s, '2026-12-04').length).toBe(2);
    s.quests[0].archived = '2026-12-04';
    expect(C.questsFor(s, '2026-12-02').length).toBe(1); // 지난 날은 그대로
    expect(C.questsFor(s, '2026-12-04').map((q: { title: string }) => q.title)).toEqual(['하루']);
  });

  it('회고는 처음 저장할 때만 XP', () => {
    const s = fresh();
    expect(C.saveJournal(s, '2026-12-01', '좋은 하루').gained).toBe(C.JOURNAL_XP);
    expect(C.saveJournal(s, '2026-12-01', '수정').gained).toBe(0);
    expect(s.xp).toBe(C.JOURNAL_XP + C.achXp('journal'));
  });

  it('60일 격자와 진행 일차', () => {
    const s = fresh();
    expect(C.planDay(s, '2026-12-01')).toBe(1);
    expect(C.planDay(s, '2026-12-10')).toBe(10);
    const g = C.planGrid(s, '2026-12-03');
    expect(g).toHaveLength(60);
    expect(g[2].status).toBe('today');
    expect(g[3].status).toBe('future');
  });
});

describe('업적 (확장)', () => {
  it('업적 id 가 겹치지 않고 분류가 모두 있다', () => {
    const ids = C.ACHIEVEMENTS.map((a: { id: string }) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThanOrEqual(60);
    for (const a of C.ACHIEVEMENTS) expect(C.ACH_CATS.some((c: { id: string }) => c.id === a.cat)).toBe(true);
  });

  it('아침·밤 완료, 어려움 퀘스트, 패널티 완수', () => {
    const s = fresh();
    const hard = s.quests.find((q: { difficulty: string }) => q.difficulty === 'hard');
    const early = C.toggleQuest(s, hard.id, '2026-12-01', 6);
    expect(early.unlocked.map((a: { id: string }) => a.id)).toContain('early_bird');
    const late = C.toggleQuest(s, s.quests[0].id, '2026-12-01', 23);
    expect(late.unlocked.map((a: { id: string }) => a.id)).toContain('night_owl');
    expect(s.achievements.hard_10).toBeUndefined();
    for (let i = 1; i < 10; i++) C.toggleQuest(s, hard.id, C.addDays('2026-12-01', i), 12);
    expect(s.achievements.hard_10).toBeTruthy();
    const pq = C.makeQuest({ title: '[패널티] 푸시업', repeat: 'once', date: '2026-12-20', createdDate: '2026-12-20', penalty: true, difficulty: 'hard' });
    s.quests.push(pq);
    expect(C.toggleQuest(s, pq.id, '2026-12-20', 12).unlocked.map((a: { id: string }) => a.id)).toContain('penalty_clear');
  });

  it('주말에 완벽한 하루, 하루 200 XP', () => {
    const s = fresh();
    let last;
    // 2026-12-05 는 토요일. 퀘스트 합 135 + 보너스 30 = 165
    for (const q of s.quests) last = C.toggleQuest(s, q.id, '2026-12-05', 12);
    const ids = last.unlocked.map((a: { id: string }) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['perfect_day', 'weekend_warrior']));
    expect(s.achievements.xp_day_200).toBeUndefined();
    s.quests.push(C.makeQuest({ title: 'X', difficulty: 'hard', repeat: 'once', date: '2026-12-05', createdDate: '2026-12-05' }));
    C.toggleQuest(s, s.quests.at(-1).id, '2026-12-05', 12);
    expect(s.achievements.xp_day_200).toBeTruthy();
  });

  it('실패 다음 날 클리어하면 재기, 하드 7일 연속', () => {
    const s = fresh('hard');
    // 12-01 실패, 12-02 ~ 12-08 모두 완료(패널티 퀘스트 포함). 앱처럼 날마다 정산한다
    const ids: string[] = [];
    for (let i = 1; i <= 7; i++) {
      const d = C.addDays('2026-12-01', i);
      ids.push(...C.evaluateUntil(s, d).unlocked.map((a: { id: string }) => a.id));
      for (const q of C.questsFor(s, d)) C.toggleQuest(s, q.id, d, 12);
    }
    ids.push(...C.evaluateUntil(s, '2026-12-09').unlocked.map((a: { id: string }) => a.id));
    expect(ids).toEqual(expect.arrayContaining(['comeback', 'hard_mode', 'hard_7', 'streak_7']));
  });

  it('꾸미기 업적', () => {
    const s = fresh();
    const look = { hat: 'cap', face: 'glasses', item: 'book', aura: 'soft', bg: 'sky' };
    const got = C.lookChanged(s, '2026-12-01', look, 6).map((a: { id: string }) => a.id);
    expect(got).toEqual(expect.arrayContaining(['dress_up', 'full_set']));
    expect(C.lookChanged(s, '2026-12-01', { ...look, hat: 'none' }, 30).map((a: { id: string }) => a.id)).toEqual(['rare_item']);
  });
});

describe('업적 보상 XP', () => {
  it('모든 업적에 보상 XP 가 있고, 달성하면 XP 와 그날 기록에 더해진다', () => {
    for (const a of C.ACHIEVEMENTS) expect(a.xp).toBeGreaterThan(0);
    const s = fresh();
    expect(C.unlock(s, 'streak_7', '2026-12-01')).toBe(true);
    expect(s.xp).toBe(C.achXp('streak_7'));
    expect(s.log['2026-12-01'].achXp).toBe(C.achXp('streak_7'));
    expect(C.unlock(s, 'streak_7', '2026-12-01')).toBe(false); // 두 번은 안 준다
    expect(s.xp).toBe(C.achXp('streak_7'));
  });

  it('예전 기록: 66일 업적은 60일로, 이미 딴 업적은 한 번만 보상', () => {
    const s = fresh();
    delete s.achXpGranted;
    s.achievements = { first_quest: '2026-11-01', streak_66: '2026-11-20' };
    const m = C.migrateState(s);
    expect(s.achievements.streak_60).toBe('2026-11-20');
    expect(s.achievements.streak_66).toBeUndefined();
    expect(m.achXp).toBe(C.achXp('first_quest') + C.achXp('streak_60'));
    expect(C.migrateState(s).achXp).toBe(0);
    expect(C.migrateState(fresh()).achXp).toBe(0); // 새 기록은 처음부터 규칙 적용
  });

  it('업적 보상은 하루 200 XP 업적에 세지 않는다', () => {
    const s = fresh();
    C.unlock(s, 'streak_100', '2026-12-01');
    C.checkAchievements(s, '2026-12-01', {});
    expect(s.achievements.xp_day_200).toBeUndefined();
  });
});

describe('주간 계획', () => {
  it('일주일 안에서만 계획, 미리 계획한 일은 보너스 XP', () => {
    const s = fresh();
    expect(C.addPlan(s, '2026-12-01', '2026-12-09', { title: '너무 먼 날' })).toBeNull();
    expect(C.addPlan(s, '2026-12-01', '2026-11-30', { title: '지난 날' })).toBeNull();
    const r = C.addPlan(s, '2026-12-01', '2026-12-02', { title: '장보기', difficulty: 'normal' });
    expect(r.quest.planned).toBe(true);
    expect(r.unlocked.map((a: { id: string }) => a.id)).toContain('plan_first');
    expect(C.plansFor(s, '2026-12-02').map((q: { title: string }) => q.title)).toEqual(['장보기']);
    expect(C.questsFor(s, '2026-12-02').some((q: { id: string }) => q.id === r.quest.id)).toBe(true);
    expect(C.toggleQuest(s, r.quest.id, '2026-12-02').gained).toBe(25 + C.PLAN_BONUS + C.comboBonus(1));
    // 오늘 적은 오늘 일은 보너스 없음
    expect(C.addPlan(s, '2026-12-01', '2026-12-01', { title: '오늘 일' }).quest.planned).toBe(false);
  });

  it('앞으로 7일 모두 채우면 일주일 설계자', () => {
    const s = fresh();
    let got: string[] = [];
    for (let i = 1; i <= C.PLAN_AHEAD; i++) got = got.concat(C.addPlan(s, '2026-12-01', C.addDays('2026-12-01', i), { title: `할 일 ${i}` }).unlocked.map((a: { id: string }) => a.id));
    expect(C.plannedDaysAhead(s, '2026-12-01')).toBe(C.PLAN_AHEAD);
    expect(got).toEqual(expect.arrayContaining(['plan_first', 'plan_3', 'plan_week']));
  });
});
