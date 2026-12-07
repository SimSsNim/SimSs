import { describe, expect, it } from 'vitest';
import * as Av from '../public/levelup/avatar.js';
import * as Core from '../public/levelup/core.js';
import * as Chara from '../public/levelup/chara2d.js';

// 브라우저용 순수 JS 모듈이라 테스트에서는 느슨한 타입으로 쓴다
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const A: any = Av;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const C: any = Core;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const V: any = Chara;

describe('levelup 꾸미기', () => {
  it('슬롯마다 레벨 1 아이템이 있고 기본값은 레벨 1', () => {
    for (const s of A.SLOTS) {
      expect(A.ITEMS[s.id].some((it: { lv: number }) => it.lv === 1)).toBe(true);
      expect(A.itemOf(s.id, A.DEFAULT_LOOK[s.id]).lv).toBe(1);
    }
  });

  it('모든 아이템이 2D 만화 그림(SVG)으로 그려지고 id 가 겹치지 않는다', () => {
    for (const s of A.SLOTS) {
      const ids = A.ITEMS[s.id].map((it: { id: string }) => it.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) {
        const svg: string = Chara.renderSVG({ ...A.DEFAULT_LOOK, [s.id]: id });
        expect(svg.startsWith('<svg')).toBe(true);
        expect(svg).not.toMatch(/undefined|NaN/);
      }
    }
  });

  it('작은 캐릭터 그림은 같은 모습이면 같은 그림을 쓴다', () => {
    const a = V.avatarImg(A.DEFAULT_LOOK, { size: 48 });
    expect(a).toContain('data:image/svg+xml');
    expect(V.avatarImg(A.DEFAULT_LOOK, { size: 48 })).toBe(a);
    expect(V.soft('#ff0000')).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('모르는 값·빠진 값은 기본값으로', () => {
    expect(A.normalizeLook(undefined)).toEqual(A.DEFAULT_LOOK);
    expect(A.normalizeLook({ hair: 'nope', hat: 'crown' })).toEqual({ ...A.DEFAULT_LOOK, hat: 'crown' });
    // 예전 기본 배경(빛나는 원 'aura')은 없음으로
    expect(A.normalizeLook({ bg: 'aura' }).bg).toBe('none');
  });

  it('성별: 기본 모습과 바꿀 때 머리', () => {
    expect(A.defaultLook('female')).toMatchObject({ gender: 'female', hair: 'ponytail', hairColor: 'orange', aura: 'none', bg: 'none' });
    expect(A.withGender(A.defaultLook('male'), 'female').hair).toBe('ponytail');
    expect(A.withGender({ ...A.defaultLook('male'), hair: 'spiky' }, 'female').hair).toBe('spiky');
  });

  it('레벨업 구간에서 새로 열린 아이템과 다음 해금', () => {
    const got = A.unlockedBetween(8, 9).map((x: { item: { id: string } }) => x.item.id);
    expect(got).toEqual(expect.arrayContaining(['dumbbell']));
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

describe('캐릭터 선택', () => {
  it('사람 1명과 동물·천사·악마 같은 사람이 아닌 캐릭터들이 있고, 처음부터 고를 수 있는 캐릭터가 있다', () => {
    const ids = A.CHARACTERS.map((c: { id: string }) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe('human');
    for (const id of ['cat', 'puppy', 'angel', 'devil', 'dragon', 'chef', 'pirate', 'ninja', 'elder', 'vampire']) expect(ids).toContain(id);
    expect(ids.length).toBeGreaterThanOrEqual(10);
    for (const c of A.CHARACTERS) {
      expect(A.matchCharacter(A.characterLook(c)).id).toBe(c.id);
      const svg = Chara.renderSVG({ ...A.DEFAULT_LOOK, species: c.id, hat: 'crown', face: 'glasses', item: 'swordshield', aura: 'sparkle' });
      expect(svg.startsWith('<svg')).toBe(true);
      expect(svg).not.toMatch(/undefined|NaN/);
    }
    expect(A.CHARACTERS.filter((c: unknown) => A.characterLevel(c) === 1).length).toBeGreaterThanOrEqual(2);
  });

  it('레벨업 창에 보여 줄 새 캐릭터·다음 캐릭터를 찾는다', () => {
    const ids = (a: number, b: number) => A.charactersBetween(a, b).map((c: { id: string }) => c.id);
    expect(ids(4, 5)).toEqual(['bear']);
    expect(ids(1, 1)).toEqual([]);
    expect(ids(9, 10)).toContain('ninja');
    expect(A.nextCharacter(1).lv).toBe(2);
    expect(A.nextCharacter(99)).toBe(null);
  });

  it('모든 캐릭터가 머리·옷을 바꿀 수 있고(동물은 피부 칸 없음), 옷 입은 동물도 그려진다', () => {
    const ids = (look: object) => A.slotsFor(look).map((s: { id: string }) => s.id);
    for (const c of A.CHARACTERS) {
      expect(ids({ species: c.id })).toContain('hair');
      expect(ids({ species: c.id })).toContain('outfit');
      expect(ids({ species: c.id })).toContain('hat');
      const svg = Chara.renderSVG({ ...A.characterLook(c, 'female'), outfit: 'pirate', hair: 'twin', hairColor: 'rainbow', hat: 'tricorn' });
      expect(svg).not.toMatch(/undefined|NaN/);
    }
    expect(ids({ species: 'cat' })).not.toContain('skin');
    expect(ids({ species: 'pirate' })).toContain('skin');
    expect(A.characterLook(A.CHARACTERS.find((c: { id: string }) => c.id === 'cat')).outfit).toBe('none'); // 처음엔 털 그대로
    // 캐릭터에서 '없음'을 고르면 그 캐릭터의 기본 꾸미기가 나온다(요리사 → 요리사 모자)
    const chef = A.characterLook(A.CHARACTERS.find((c: { id: string }) => c.id === 'chef'));
    expect(chef.hat).toBe('none');
    expect(A.effectiveLook(chef).hat).toBe('toque');
    expect(A.effectiveLook(chef).outfit).toBe('chef');
    expect(A.effectiveLook({ ...chef, hat: 'crown' }).hat).toBe('crown');
    expect(Chara.renderSVG(chef)).toBe(Chara.renderSVG({ ...chef, hat: 'toque', outfit: 'chef', hair: 'short' }));
    expect(A.effectiveLook({ species: 'cat', outfit: 'none' }).outfit).toBe('none'); // 동물은 털 그대로
    expect(A.normalizeLook({ species: 'nope' }).species).toBe('human');
    expect(Chara.lookKey({ species: 'cat' })).not.toBe(Chara.lookKey({ species: 'puppy' }));
  });

  it('캐릭터마다 꾸민 모습을 따로 기억하고, 예전 기록은 사람 모습을 따로 옮긴다', () => {
    const find = (id: string) => A.CHARACTERS.find((c: { id: string }) => c.id === id);
    let st = { look: A.normalizeLook({ species: 'human', hair: 'curly', outfit: 'hoodie' }), looks: undefined as any };
    st = A.switchCharacter(st.look, st.looks, find('cat'));
    expect(st.look.species).toBe('cat');
    expect(st.look.outfit).toBe('none');
    st.look = { ...st.look, outfit: 'sailor' };
    st = A.switchCharacter(st.look, st.looks, find('human'));
    expect(st.look.hair).toBe('curly');
    expect(st.look.outfit).toBe('hoodie');
    st = A.switchCharacter(st.look, st.looks, find('cat'));
    expect(st.look.outfit).toBe('sailor');

    const m = A.migrateLooks({ species: 'cat', hair: 'long', outfit: 'adventurer', hat: 'ribbon' }, undefined);
    expect(m.looks.human.hair).toBe('long');
    expect(m.look.outfit).toBe('none');
    expect(m.look.hat).toBe('ribbon');
  });

  it('참고 그림 스타일 아이템: 모험가 조끼, 성기사 갑옷, 기사 투구, 검과 방패', () => {
    expect(A.itemOf('outfit', 'adventurer').lv).toBe(1);
    for (const [slot, id] of [['outfit', 'paladin'], ['hat', 'helmet'], ['item', 'swordshield'], ['item', 'shield']]) expect(A.itemOf(slot, id).id).toBe(id);
  });
});
