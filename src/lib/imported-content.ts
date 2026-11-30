/** Imported research rows are mostly Thai, with Russian editor notes mixed in. */
export const hasCyrillic = (value: string): boolean => /[\u0400-\u04FF]/.test(value);
