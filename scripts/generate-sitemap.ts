import fs from 'node:fs';
import path from 'node:path';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../src/data/toolsCatalog';
import { GUIDES_CATALOG } from '../src/data/guides';

const SITE_URL = 'https://www.rajlanguagebox.online';
const TODAY = new Date().toISOString().split('T')[0];

function normalizeUrl(route: string): string {
  const cleaned = route === '/' ? '/' : route.endsWith('/') ? route : `${route}/`;
  return `${SITE_URL}${cleaned}`;
}

interface UrlEntry {
  loc: string;
  priority: string;
  changefreq: string;
}

const entries: UrlEntry[] = [
  { loc: normalizeUrl('/'), priority: '1.0', changefreq: 'weekly' },
  { loc: normalizeUrl('/tools'), priority: '0.95', changefreq: 'weekly' },
  { loc: normalizeUrl('/categories'), priority: '0.9', changefreq: 'weekly' },
  { loc: normalizeUrl('/guides'), priority: '0.9', changefreq: 'weekly' },
  { loc: normalizeUrl('/about'), priority: '0.7', changefreq: 'monthly' },
  { loc: normalizeUrl('/about-founder'), priority: '0.75', changefreq: 'monthly' },
  { loc: normalizeUrl('/saved'), priority: '0.5', changefreq: 'monthly' },
  { loc: normalizeUrl('/contact'), priority: '0.6', changefreq: 'monthly' },
  { loc: normalizeUrl('/privacy-policy'), priority: '0.4', changefreq: 'yearly' },
  { loc: normalizeUrl('/disclaimer'), priority: '0.4', changefreq: 'yearly' },
  { loc: normalizeUrl('/terms'), priority: '0.4', changefreq: 'yearly' },
];

for (const category of TOOL_CATEGORIES) {
  entries.push({
    loc: normalizeUrl(`/category/${category.slug}`),
    priority: '0.85',
    changefreq: 'weekly',
  });
}

for (const tool of TOOLS_CATALOG) {
  entries.push({
    loc: normalizeUrl(tool.path),
    priority: tool.featured || tool.popular ? '0.9' : '0.8',
    changefreq: 'monthly',
  });
}

for (const guide of GUIDES_CATALOG) {
  entries.push({
    loc: normalizeUrl(`/guides/${guide.slug}`),
    priority: '0.8',
    changefreq: 'monthly',
  });
}

// Deduplicate while preserving order
const seen = new Set<string>();
const uniqueEntries = entries.filter((item) => {
  if (seen.has(item.loc)) return false;
  seen.add(item.loc);
  return true;
});

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueEntries.map(
    (u) =>
      `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
];

const robotsTxt = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  '',
].join('\n');

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xmlLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Generated public/sitemap.xml (${uniqueEntries.length} URLs: ${TOOL_CATEGORIES.length} categories, ${TOOLS_CATALOG.length} tools, ${GUIDES_CATALOG.length} guides) and public/robots.txt`
);
