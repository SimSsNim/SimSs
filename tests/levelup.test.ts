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
    expect(r.gained).toBe(10);
    expect(s.xp).toBe(10);
    expect(s.stats.str).toBe(1);
    expect(r.unlocked.map((x: { id: string }) => x.id)).toContain('first_quest');
    C.toggleQuest(s, a.id, '2026-12-01');
    expect(s.xp).toBe(0);
    expect(s.stats.str).toBe(0);
  });

  it('모두 완료하면 완벽한 하루 보너스, 하나 취소하면 보너스도 회수', () => {
    const s = fresh();
    let last;
    for (const q of s.quests) last = C.toggleQuest(s, q.id, '2026-12-01');
    expect(last.perfect).toBe(true);
    expect(s.xp).toBe(10 + 25 + 50 + 25 + 25 + C.PERFECT_BONUS);
    C.toggleQuest(s, s.quests[0].id, '2026-12-01');
    expect(s.xp).toBe(25 + 50 + 25 + 25);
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
    expect(C.evaluateUntil(s, '2026-12-03')).toEqual([]);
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
    expect(s.xp).toBe(C.JOURNAL_XP);
  });

  it('66일 격자와 진행 일차', () => {
    const s = fresh();
    expect(C.planDay(s, '2026-12-01')).toBe(1);
    expect(C.planDay(s, '2026-12-10')).toBe(10);
    const g = C.planGrid(s, '2026-12-03');
    expect(g).toHaveLength(66);
    expect(g[2].status).toBe('today');
    expect(g[3].status).toBe('future');
  });
});
