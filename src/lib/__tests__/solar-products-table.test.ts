import { getSolarProducts } from '@/lib/solar/db';

// The branded landing used to read the flagship's `solar_products` table, which the tenant filter
// emptied for every visitor. The imported rows live in the brand's own prefixed table.
describe('getSolarProducts on the branded storefront', () => {
  it('reads the site-scoped table when the caller is the branded storefront', async () => {
    const builder: any = { select: jest.fn().mockReturnThis(), limit: jest.fn().mockResolvedValue({ data: [], error: null, count: 0 }) };
    const from = jest.fn().mockReturnValue(builder);
    const client = { from } as any;

    await getSolarProducts({ limit: 100, siteId: 'ejjimmy', supabase: client });

    expect(from).toHaveBeenCalledWith('ejjimmy_solar_products');
  });

  it('keeps the legacy table for the flagship', async () => {
    const builder: any = { select: jest.fn().mockReturnThis(), limit: jest.fn().mockResolvedValue({ data: [], error: null, count: 0 }) };
    const from = jest.fn().mockReturnValue(builder);
    const client = { from } as any;

    await getSolarProducts({ limit: 100, siteId: 'tawan', supabase: client });

    expect(from).toHaveBeenCalledWith('solar_products');
  });
});
