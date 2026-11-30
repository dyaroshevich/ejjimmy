/** Imported research rows are mostly Thai, with Russian editor notes mixed in. */
export const hasCyrillic = (value: string): boolean => /[\u0400-\u04FF]/.test(value);

/** Thai storefront names for imported system rows whose DB `name` is still Russian. */
const SYSTEM_NAMES_TH: Record<string, string> = {
  'SYS-01': 'ไฮบริด 5 กิโลวัตต์ 1 เฟส + แบตเตอรี่ 5.1 kWh (วิลล่าราคาประหยัด / โฮมสเตย์)',
  'SYS-02': 'ไฮบริด 12 กิโลวัตต์ 3 เฟส + แบตเตอรี่ 10 kWh (วิลล่าพร้อมสระว่ายน้ำ)',
  'SYS-03': 'ไฮบริด 16 กิโลวัตต์ 1 เฟส (วิลล่าใหญ่ / โฮมสเตย์ 8–12 ห้อง)',
  'SYS-04': 'ระบบเชิงพาณิชย์ 20 กิโลวัตต์ 3 เฟส แบบ one-box อินเวอร์เตอร์เดียว',
  'SYS-05': 'ชุดไมโครอินเวอร์เตอร์ 3–8 กิโลวัตต์ (หลังคาซับซ้อน / มีเงาบัง)',
  'SYS-06': 'ชุด Enphase Premium Micro 5–8 กิโลวัตต์',
  'SYS-07': 'เพิ่มแบตเตอรี่ให้ระบบ Huawei on-grid เดิม (6.9–13.8 kWh)',
  'SYS-08': 'เครื่องสูบน้ำพลังงานแสงอาทิตย์สำหรับสวนปาล์ม / ยาง / ทุเรียน',
  'SYS-09': 'หลังคาที่จอดรถพลังงานแสงอาทิตย์ (Carport)',
  'SYS-10': 'ระบบโซลาร์ลอยน้ำ (Float / Ponton)',
  'SYS-11': 'ระบบออฟกริด / สำรองไฟสำหรับเกาะ (ลันตา, พีพี, ลิเป)',
  'SYS-12': 'ชุดตู้ชาร์จรถยนต์ไฟฟ้า AC 7/22 กิโลวัตต์ (โรงแรม / วิลล่า)',
  'SYS-13': 'ระบบเชิงพาณิชย์ 100–150 กิโลวัตต์ พร้อม rapid shutdown และระบบตรวจวัด',
  'SYS-14': 'โมเดลเช่าหลังคา / PPA (ให้บริการ ไม่ได้ขายขาด)',
  'SYS-15': 'ชุด 30 กิโลวัตต์ รองรับเงินอุดหนุน PEA และหักภาษี',
};

/** Fall back to the imported name for rows without a curated Thai translation. */
export const displayNameTh = (id: string, name: string): string => SYSTEM_NAMES_TH[id] || name;
