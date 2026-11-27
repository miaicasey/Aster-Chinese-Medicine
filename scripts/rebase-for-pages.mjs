// Prefixes root-relative URLs in the built site with a base path, so the site works
// when served from a subfolder (GitHub Pages project sites: /<repo>/).
// Usage: PAGES_BASE=/Aster-Chinese-Medicine node scripts/rebase-for-pages.mjs [dist]
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const base = (process.env.PAGES_BASE || '').replace(/\/+$/, '');
const root = process.argv[2] || 'dist';
if (!base) { console.log('PAGES_BASE not set; nothing to do.'); process.exit(0); }

const prefix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(base + '/') ? base + url : url);

function rewriteHtml(html) {
  html = html.replace(/\b(href|src|action|poster|data-src)=("|')(\/[^"']*)\2/g, (_, a, q, u) => `${a}=${q}${prefix(u)}${q}`);
  html = html.replace(/\bsrcset=("|')([^"']*)\1/g, (_, q, v) =>
    `srcset=${q}${v.split(',').map((part) => part.replace(/^(\s*)(\S+)/, (m, s, u) => s + prefix(u))).join(',')}${q}`);
  html = html.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (_, q, u) => `url(${q}${prefix(u)}${q})`);
  return html;
}
const rewriteCss = (css) => css.replace(/url\((["']?)(\/[^)"']*)\1\)/g, (_, q, u) => `url(${q}${prefix(u)}${q})`);

let count = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    const ext = extname(p);
    if (ext === '.html') { writeFileSync(p, rewriteHtml(readFileSync(p, 'utf8'))); count++; }
    else if (ext === '.css') { writeFileSync(p, rewriteCss(readFileSync(p, 'utf8'))); count++; }
  }
})(root);
console.log(`Rebased ${count} files under ${root} to ${base}/`);
