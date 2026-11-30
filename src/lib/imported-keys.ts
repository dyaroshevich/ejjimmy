/** The import writes locale-prefixed slugs and upper-case magnet keys; public URLs use neither. */
export const seoPostSlug = (slug: string) => `/th/${slug.replace(/^\/+/, '')}`;

export const magnetKeyForId = (id: string) => `lead_magnet_${id.replace(/^\/+/, '').toUpperCase()}`;
