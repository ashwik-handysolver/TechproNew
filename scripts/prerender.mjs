// After `vite build`: writes one static HTML file per page/language (good for SEO and link previews on any static host),
// plus sitemap.xml and 404.html.
import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
const env = Object.fromEntries((fs.existsSync('.env.production') ? fs.readFileSync('.env.production', 'utf8') : '').split(/\r?\n/).filter((l) => l && !l.startsWith('#') && l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const SITE = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'https://tushar.handysolver.com').replace(/\/$/, '');
const SEO = JSON.parse(fs.readFileSync('src/site/seo.json', 'utf8'));
const SLUG = { home: '', about: 'about', machines: 'machines', services: 'services', gallery: 'gallery', contact: 'contact', privacy: 'privacy-policy', terms: 'terms-of-use' };
const urlFor = (lang, page) => `${lang === 'fr' ? '/fr' : ''}/${SLUG[page]}${SLUG[page] ? '/' : ''}`.replace(/\/{2,}/g, '/');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
function render(lang, page) {
  const m = SEO[lang][page];
  const url = SITE + urlFor(lang, page === 'notfound' ? 'home' : page);
  let h = tpl;
  h = h.replace(/<html lang="[^"]*"/, `<html lang="${lang === 'fr' ? 'fr-CA' : 'en-CA'}"`);
  h = h.replace(/<title>.*?<\/title>/s, `<title>${esc(m.title)}</title>`);
  h = h.replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(m.desc)}"`);
  h = h.replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(m.title)}"`);
  h = h.replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(m.desc)}"`);
  h = h.replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${lang === 'fr' ? 'fr_CA' : 'en_CA'}"`);
  const pg = page === 'notfound' ? 'home' : page;
  const links = `    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${SITE}${urlFor('en', pg)}" />
    <link rel="alternate" hreflang="fr" href="${SITE}${urlFor('fr', pg)}" />
    <link rel="alternate" hreflang="x-default" href="${SITE}${urlFor('en', pg)}" />
    <meta property="og:url" content="${url}" />
`;
  h = h.replace('</head>', links + '  </head>');
  h = h.replace(/(content=")\/og-image\.jpg"/g, `$1${SITE}/og-image.jpg"`).replace(/("image":")\/og-image\.jpg"/, `$1${SITE}/og-image.jpg"`);
  if (page === 'notfound') h = h.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />');
  return h;
}

const write = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, data); };
const entries = [];
for (const lang of ['en', 'fr']) {
  for (const page of Object.keys(SLUG)) {
    const u = urlFor(lang, page);
    write(path.join(dist, u, 'index.html'), render(lang, page));
    entries.push({ page, u });
  }
}
write(path.join(dist, '404.html'), render('en', 'notfound'));

const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
for (const lang of ['en', 'fr']) for (const page of Object.keys(SLUG)) {
  sm.push(`  <url><loc>${SITE}${urlFor(lang, page)}</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE}${urlFor('en', page)}"/><xhtml:link rel="alternate" hreflang="fr" href="${SITE}${urlFor('fr', page)}"/><changefreq>monthly</changefreq><priority>${page === 'home' ? '1.0' : '0.7'}</priority></url>`);
}
sm.push('</urlset>');
write(path.join(dist, 'sitemap.xml'), sm.join('\n'));
write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`prerendered ${entries.length} pages for ${SITE}`);
