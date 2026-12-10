/**
 * Local product photos, keyed by catalog id. The DB `images` array wins; this map is the
 * fallback for rows the import left empty. `credit` records where the file came from, because
 * the set mixes vendor press-kits with local legacy assets and nobody will remember later.
 */
export const PRODUCT_IMAGES: Record<string, { src: string; credit: string }> = {
  'INV-DEYE-5': { src: '/content/products/inv-deye-5/main.webp', credit: 'press-kit: deyeinverter.com' },
  'INV-DEYE-16': { src: '/content/products/inv-deye-16/main.webp', credit: 'press-kit: deyeinverter.com' },
  'INV-HW-50M3': { src: '/content/products/inv-hw-50m3/main.webp', credit: 'press-kit: solar.huawei.com' },
  'INV-SUNG-10': { src: '/content/products/inv-sung-10/main.webp', credit: 'press-kit: sungrowpower.com' },
  'EV-HW-22': { src: '/content/products/ev-hw-22/main.webp', credit: 'press-kit: solar.huawei.com' },
  'EV-WB-22': { src: '/content/products/ev-wb-22/main.webp', credit: 'press-kit: wallbox.com' },
  'CAB-CRIMP': { src: '/content/products/cab-crimp/main.webp', credit: 'manufacturer: interlink.co.th' },
  'MNT-LUG': { src: '/content/products/mnt-lug/main.webp', credit: 'distributor: doublen-solar.com' },
  'INV-GW-5ES': { src: '/content/products/goodwe-5kw-inverter/main.webp', credit: 'legacy catalog' },
  'BAT-SIG-10': { src: '/content/products/sigen-battery-stack-10kwh/main.webp', credit: 'legacy catalog' },
  'BOS-METER-GM3K': { src: '/content/products/smart-meter-goodwe-3ph/main.webp', credit: 'legacy catalog' },
  'CAB-MC4': { src: '/content/products/mc4-connector-set/main.webp', credit: 'legacy catalog' },
  'MNT-CPAC': { src: '/content/products/mounting-cpac/main.webp', credit: 'legacy catalog' },
  // Systems have no product shots — these are real Ejjimmy installations of the same class.
  'SYS-01': { src: '/images/crew/roof-1103.jpg', credit: 'installation photo: Ejjimmy crew' },
  'SYS-02': { src: '/images/crew/roof-1904.jpg', credit: 'installation photo: Ejjimmy crew' },
  'SYS-03': { src: '/images/crew/crew-inverter.jpg', credit: 'installation photo: Ejjimmy crew' },
  'SYS-07': { src: '/images/crew/batt-0584.jpg', credit: 'installation photo: Ejjimmy crew' },
  'SYS-11': { src: '/images/crew/sigen-batt.webp', credit: 'installation photo: Ejjimmy crew' },
  'SYS-12': { src: '/content/products/ev-wb-22/main.webp', credit: 'press-kit: wallbox.com' },
};
