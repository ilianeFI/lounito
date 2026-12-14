import { cp, copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';

await mkdir('dist/assets/projects', { recursive: true });
const pages = (await readdir('.')).filter(file => file.endsWith('.html'));
const images = new Set();
for (const page of pages) {
  const html = await readFile(page, 'utf8');
  for (const match of html.matchAll(/src="(assets\/[\w./-]+)"/g)) images.add(match[1]);
  await writeFile(`dist/${page}`, html.replace('href="dist/output.css"', 'href="output.css"'));
}
for (const file of [...images, 'assets/favicon.svg', 'robots.txt', 'sitemap.xml']) {
  await copyFile(file, `dist/${file}`);
}
// Remove obsolete images from earlier builds, including unused interface captures.
for (const file of await readdir('dist/assets/projects')) {
  if (!images.has(`assets/projects/${file}`)) await rm(`dist/assets/projects/${file}`);
}
await cp('js', 'dist/js', { recursive: true });
await rm('dist/js/intro.js', { force: true });
