import type { PageId } from './data';

export type Lang = 'en' | 'fr';

const SLUG: Record<PageId, string> = {
  home: '', about: 'about', machines: 'machines', services: 'services', gallery: 'gallery',
  contact: 'contact', privacy: 'privacy-policy', terms: 'terms-of-use', notfound: '404',
};
const BY_SLUG = Object.fromEntries(Object.entries(SLUG).map(([k, v]) => [v, k as PageId])) as Record<string, PageId>;

export const PAGES = Object.keys(SLUG).filter((p) => p !== 'notfound') as PageId[];

export function parsePath(pathname: string): { lang: Lang; page: PageId } {
  const parts = pathname.split('/').filter(Boolean);
  const lang: Lang = parts[0] === 'fr' ? 'fr' : 'en';
  if (parts[0] === 'fr' || parts[0] === 'en') parts.shift();
  const slug = parts[0] ?? '';
  if (parts.length > 1) return { lang, page: 'notfound' };
  return { lang, page: BY_SLUG[slug] ?? 'notfound' };
}

export function pathFor(lang: Lang, page: PageId): string {
  const slug = SLUG[page];
  return `${lang === 'fr' ? '/fr' : ''}/${slug}${slug ? '/' : ''}`.replace(/\/{2,}/g, '/') || '/';
}
