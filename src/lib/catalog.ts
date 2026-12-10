import { categoryOfRow } from '@/lib/domain.config';
import { PRODUCT_IMAGES } from '@/lib/product-images';

// The Ejjimmy import carries `kind`/`category` as Russian labels and a `spec` string where the template's
// card expects `type`/`image_url`. These are the rules the storefront must apply before a card is drawn,
// otherwise the pills filter by "Панель"/"BOS" and every photo is missing.
export interface ImportedRow {
  id: string;
  name: string;
  brand?: string | null;
  model?: string | null;
  type?: string | null;
  kind?: string | null;
  category?: string | null;
  power_kw?: number | null;
  price_thb?: number | null;
  price_thb_median?: number | null;
  spec?: string | null;
  specifications?: Record<string, unknown> | null;
  images?: string[] | null;
  image_url?: string | null;
  description?: string | null;
  is_active?: boolean | null;
}

/** The imported row's own type, whichever column carries it. */
export const rowType = (row: ImportedRow) => row.kind ?? row.type ?? 'part';

/**
 * A package price, not a per-kWh tariff. `SYS-14` is a PPA service row whose `price_thb` is
 * 2.5 ฿/kWh, and it used to headline the shelf as "starting from ฿3".
 */
export const packagePrice = (type: string | null | undefined, price: number | null | undefined): number | null => {
  const value = price ?? null;
  return type === 'system' && value != null && value < 1000 ? null : value;
};

/** The imported row's own price, whichever column carries it. */
export const rowPrice = (row: ImportedRow) => packagePrice(rowType(row), row.price_thb ?? row.price_thb_median ?? null);

/**
 * The row's category, by the landing's own rule — `kind`/`type` decides system vs part, the kW band
 * decides home vs business, and a hybrid is a system whose name or spec says so.
 */
export function categoryFromRow(row: ImportedRow) {
  return categoryOfRow({
    type: rowType(row),
    power_kw: row.power_kw,
    brand: row.brand,
    typeText: `${row.spec ?? ''} ${row.name ?? ''}`,
  });
}

export function filterByCategory(rows: ImportedRow[], category: 'all' | 'home' | 'business' | 'hybrid' | 'parts') {
  return category === 'all' ? rows : rows.filter((r) => categoryFromRow(r) === category);
}

/** The row's own photo, or the bundled one, or null when neither exists. */
export function productImage(row: ImportedRow): string | null {
  return row.images?.find(Boolean) ?? row.image_url ?? PRODUCT_IMAGES[row.id]?.src ?? null;
}

/** The photo a card shows: the row's own, the bundled file, then the shared placeholder. */
export function firstImage(row: ImportedRow): string {
  return productImage(row) ?? '/assets/placeholder-solar.svg';
}

const priceOf = (row: ImportedRow) => rowPrice(row) ?? 0;

/** Systems first by kW, then the parts shelf by price — the order the landing's grid paints. */
export function groupRows(rows: ImportedRow[]): ImportedRow[] {
  const isSystem = (r: ImportedRow) => rowType(r) === 'system';
  // Inside the systems group the ones with a real photo go first, so the top of the shelf is not
  // a wall of placeholders.
  const shot = (r: ImportedRow) => (productImage(r) ? 0 : 1);
  return [...rows].sort(
    (a, b) =>
      Number(isSystem(b)) - Number(isSystem(a)) ||
      (isSystem(a)
        ? shot(a) - shot(b) || (a.power_kw ?? 0) - (b.power_kw ?? 0) || priceOf(a) - priceOf(b)
        : priceOf(a) - priceOf(b)),
  );
}
