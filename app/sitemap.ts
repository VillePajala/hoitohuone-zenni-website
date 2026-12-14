import type { MetadataRoute } from 'next';

const BASE = 'https://hoitohuonezenni.com';

// Only pages visible in the menu. Add hidden pages here when they get content.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/bodymind', '/ajanvaraus', '/yhteystiedot'].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));
}
