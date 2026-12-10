import { toSystemCard } from '@/components/landing/system/systemCard';
import type { SolarProduct } from '@/lib/solar/products';

// The imported Ejjimmy rows carry the house brand name, but there is no house logo file in
// public/content/brands. The card used to request a missing image and showed a broken icon.
describe('toSystemCard brand mark', () => {
  const product = (brand: string): SolarProduct => ({
    id: 'x',
    name: 'x',
    brand,
    model: '',
    type: 'system',
    specifications: {},
    created_at: '',
    updated_at: '',
  });

  it('uses the real logo when the brand has one', () => {
    expect(toSystemCard(product('Huawei')).brandMark).toBe('/content/brands/huawei.webp');
  });

  it('falls back to the shared placeholder for a house brand without a logo file', () => {
    expect(toSystemCard(product('Ejjimmy Solar')).brandMark).toBe('/assets/placeholder-solar.svg');
  });
});

// Nine of the fifteen systems had no photo at all, so the card drew an empty white panel.
describe('toSystemCard photo', () => {
  const product = (id: string): SolarProduct => ({
    id,
    name: 'x',
    brand: 'Ejjimmy Solar',
    model: '',
    type: 'system',
    specifications: {},
    created_at: '',
    updated_at: '',
  });

  it('uses the bundled installation shot when one exists', () => {
    expect(toSystemCard(product('SYS-01')).photo).toBe('/images/crew/roof-1103.jpg');
  });

  it('falls back to the placeholder, never to null', () => {
    expect(toSystemCard(product('SYS-08')).photo).toBe('/assets/placeholder-solar.svg');
  });
});
