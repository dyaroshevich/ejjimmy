import { hasCyrillic, displayNameTh } from '@/lib/imported-content';

// The import keeps Russian editor notes inside "Thai" rows. A client-facing page must not render them.
describe('hasCyrillic', () => {
  it('detects imported Russian editor notes', () => {
    expect(hasCyrillic('Ключевой запрос')).toBe(true);
    expect(hasCyrillic('Бесплатно: 9 คำถาม')).toBe(true);
  });

  it('leaves Thai and English copy alone', () => {
    expect(hasCyrillic('โซล่าเซลล์ 5 กิโลวัตต์')).toBe(false);
    expect(hasCyrillic('9 questions to ask')).toBe(false);
  });

  it('uses the curated Thai name for imported system rows', () => {
    expect(displayNameTh('SYS-01', 'Гибрид 5 кВт')).toMatch(/[\u0E00-\u0E7F]/);
    expect(displayNameTh('OTHER', 'Original')).toBe('Original');
  });
});
