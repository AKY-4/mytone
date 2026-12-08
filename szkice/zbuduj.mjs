// Składa szkice z szkice/src/*.html w pojedyncze pliki szkice/szkic-*.html.
// Czcionki i grafiki są osadzane w pliku, żeby szkic dało się otworzyć bez serwera i wysłać dalej.
// Użycie: node szkice/zbuduj.mjs
import { readFile, writeFile } from 'node:fs/promises';

const src = new URL('./src/', import.meta.url);
const types = { woff2: 'font/woff2', webp: 'image/webp', png: 'image/png' };

const embed = async (path) => {
  const type = types[path.split('.').pop()];
  if (!type) throw new Error(`Nieznany typ pliku: ${path}`);
  return `data:${type};base64,${(await readFile(new URL(path, src))).toString('base64')}`;
};

for (const name of ['a', 'b']) {
  let html = await readFile(new URL(`${name}.html`, src), 'utf8');
  const paths = new Set([...html.matchAll(/(?:url\(|src=")((?:fonts|grafiki)\/[\w.-]+)/g)].map((match) => match[1]));
  for (const path of paths) html = html.replaceAll(path, await embed(path));
  await writeFile(new URL(`./szkic-${name}.html`, import.meta.url), html);
  console.log(`szkic-${name}.html: ${Math.round(html.length / 1024)} kB`);
}
