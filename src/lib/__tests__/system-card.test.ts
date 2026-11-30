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
