// Puts the rendered page into dist/index.html, so the content is there before JavaScript loads.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../node_modules/.cache/ssr/prerender.js';

const page = new URL('../dist/index.html', import.meta.url);
const root = '<div id="root"></div>';
const html = await readFile(page, 'utf8');
const font = (await readdir(new URL('../dist/assets/', import.meta.url))).find((name) =>
  /^montserrat-latin-wght-normal.*\.woff2$/.test(name)
);
if (!html.includes(root) || !font) throw new Error('Prerender failed: page root or main font not found');

await writeFile(
  page,
  html
    .replace(
      '</title>',
      `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`
    )
    .replace(root, () => `<div id="root">${render()}</div>`)
);
