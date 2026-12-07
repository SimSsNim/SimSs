import { describe, expect, it } from 'vitest';
import * as Av from '../public/levelup/avatar.js';
import * as Core from '../public/levelup/core.js';

// 브라우저용 순수 JS 모듈이라 테스트에서는 느슨한 타입으로 쓴다
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const A: any = Av;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const C: any = Core;

describe('levelup 꾸미기', () => {
  it('슬롯마다 레벨 1 아이템이 있고 기본값은 레벨 1', () => {
    for (const s of A.SLOTS) {
      expect(A.ITEMS[s.id].some((it: { lv: number }) => it.lv === 1)).toBe(true);
      expect(A.itemOf(s.id, A.DEFAULT_LOOK[s.id]).lv).toBe(1);
    }
  });

  it('모든 아이템이 그려지고 id 가 겹치지 않는다', () => {
    for (const s of A.SLOTS) {
      const ids = A.ITEMS[s.id].map((it: { id: string }) => it.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) {
        const svg = A.renderAvatar({ ...A.DEFAULT_LOOK, [s.id]: id }, { size: 40 });
        expect(svg.startsWith('<svg')).toBe(true);
        expect(svg).not.toContain('undefined');
        expect(svg).not.toContain('NaN');
      }
    }
  });

  it('모르는 값·빠진 값은 기본값으로', () => {
    expect(A.normalizeLook(undefined)).toEqual(A.DEFAULT_LOOK);
    expect(A.normalizeLook({ hair: 'nope', hat: 'crown' })).toEqual({ ...A.DEFAULT_LOOK, hat: 'crown' });
    // 예전 기본 배경(빛나는 원 'aura')은 없음으로
    expect(A.normalizeLook({ bg: 'aura' }).bg).toBe('none');
  });

  it('성별: 기본 모습과 바꿀 때 머리', () => {
    expect(A.defaultLook('female')).toMatchObject({ gender: 'female', hair: 'long', aura: 'none', bg: 'none' });
    expect(A.withGender(A.defaultLook('male'), 'female').hair).toBe('long');
    expect(A.withGender({ ...A.defaultLook('male'), hair: 'spiky' }, 'female').hair).toBe('spiky');
    expect(A.renderAvatar(A.defaultLook('female'))).toContain('#d6336c');
  });

  it('레벨업 구간에서 새로 열린 아이템과 다음 해금', () => {
    const got = A.unlockedBetween(8, 9).map((x: { item: { id: string } }) => x.item.id);
    expect(got).toEqual(expect.arrayContaining(['ponytail', 'dumbbell']));
    expect(A.unlockedBetween(49, 50).map((x: { item: { id: string } }) => x.item.id)).toEqual(expect.arrayContaining(['golden', 'crown']));
    expect(A.unlockedBetween(9, 9)).toEqual([]);
    expect(A.nextUnlock(9).item.lv).toBe(10);
    expect(A.nextUnlock(50)).toBeNull();
    expect(A.isUnlocked('hat', 'crown', 49)).toBe(false);
    expect(A.isUnlocked('hat', 'crown', 50)).toBe(true);
  });

  it('추천 퀘스트: 제목이 겹치지 않고 영역·능력치가 올바르다', () => {
    const titles = C.TEMPLATES.map((t: { title: string }) => t.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(titles.length).toBeGreaterThanOrEqual(90);
    for (const t of C.TEMPLATES) {
      expect(C.AREAS.some((a: { id: string }) => a.id === t.area)).toBe(true);
      expect(C.STATS.some((s: { id: string }) => s.id === t.stat)).toBe(true);
      expect(C.DIFFICULTY[t.difficulty]).toBeTruthy();
    }
  });
});

describe('도트 캐릭터', () => {
  it('남성 헤어와 대머리가 있고 32x32 격자로 그린다', () => {
    const hair = A.ITEMS.hair.map((h: { id: string }) => h.id);
    expect(hair).toEqual(expect.arrayContaining(['bald', 'twoblock', 'buzz', 'dandy', 'spiky', 'slick', 'perm', 'mohawk']));
    const svg = A.renderAvatar({ ...A.defaultLook('male'), hair: 'bald' });
    expect(svg).toContain('viewBox="0 0 32 32"');
    expect(svg).toContain('crispEdges');
  });
});
