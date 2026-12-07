// Generuje favicony PNG z sygnetu oraz obrazek OG 1200×630.
// Uruchom: npm run assets
// Obrazek OG powstaje ze scripts/og.html przez zrzut w Chrome (ścieżkę można podać w zmiennej CHROME).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = (name) => resolve(root, 'public', name);

const KREDA = '#F7F6F3';
const mark = `
  <circle cx="44" cy="15" r="7" fill="#0E8F86"/>
  <path d="M8 56 V40 A12 12 0 0 1 32 40 V56 M32 40 A12 12 0 0 1 56 40 V56" fill="none" stroke="#2E3742" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M12 45 H28" stroke="#0E8F86" stroke-width="8"/>`;

/** Sygnet w kwadracie: scale = jaką część boku zajmuje, background = kolor tła lub brak. */
const icon = (size, scale, background) => {
  const offset = (64 - 64 * scale) / 2;
  const bg = background ? `<rect width="64" height="64" fill="${background}"/>` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${bg}<g transform="translate(${offset} ${offset}) scale(${scale})">${mark}</g></svg>`;
  return sharp(Buffer.from(svg)).png();
};

await icon(32, 1, null).toFile(out('favicon-32.png'));
await icon(180, 0.66, KREDA).toFile(out('apple-touch-icon.png'));
await icon(512, 0.62, KREDA).toFile(out('icon-512.png'));
console.log('Favicony: favicon-32.png, apple-touch-icon.png, icon-512.png');

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (existsSync(chrome)) {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=3000',
      `--screenshot=${out('og.png')}`,
      pathToFileURL(resolve(root, 'scripts/og.html')).href,
    ],
    { stdio: 'ignore' },
  );
  await sharp(out('og.png')).png({ compressionLevel: 9, palette: true }).toFile(out('og.tmp.png'));
  execFileSync('mv', [out('og.tmp.png'), out('og.png')]);
  console.log('Obrazek OG: og.png');
} else {
  console.warn('Nie znaleziono Chrome. Pomijam og.png (podaj ścieżkę w zmiennej CHROME).');
}
