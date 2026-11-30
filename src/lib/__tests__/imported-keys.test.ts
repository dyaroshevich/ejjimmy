/** The URLs in the footer/sitemap must resolve against the slugs and keys the import actually wrote. */
import { seoPostSlug, magnetKeyForId } from '@/lib/imported-keys';

describe('imported Ejjimmy keys', () => {
  it('matches an /seo/<slug> link to the locale-prefixed slug stored in the DB', () => {
    expect(seoPostSlug('solar-5kw-krabi')).toBe('/th/solar-5kw-krabi');
  });

  it('matches a /lead-magnets/<id> link to the upper-case key stored in the DB', () => {
    expect(magnetKeyForId('lm-01')).toBe('lead_magnet_LM-01');
  });
});
