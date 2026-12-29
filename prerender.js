// After the build: put the page HTML into dist/ and point SEO files at the live URL
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render } from './dist-ssr/entry-server.js';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (process.env.SITE_URL || (host ? `https://${host}` : 'https://ai.shamlatech.com')).replace(/\/$/, '');
const body = await render();

for (const file of ['index.html', 'robots.txt', 'sitemap.xml', 'llms.txt']) {
  let text = readFileSync(`dist/${file}`, 'utf8').replaceAll('https://ai.shamlatech.com', site);
  if (file === 'index.html') text = text.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  writeFileSync(`dist/${file}`, text);
}
rmSync('dist-ssr', { recursive: true });
console.log(`Pre-rendered for ${site}`);
