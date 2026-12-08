// Robi z odcinka gotowy film MP4 z dźwiękiem. Bez ffmpeg: wszystko, czego używa, jest w macOS i Chrome.
// Użycie: node marketing/filmy/eksport.mjs odcinek-1
//  1. lektor: systemowy głos czyta pole „glos” każdej sceny (pliki WAV w glos/<odcinek>/)
//  2. Chrome liczy muzykę i efekty, a obraz oddaje klatka po klatce
//  3. skladanie.swift łączy klatki i dźwięk w MP4 (H.264 + AAC, 30 klatek/s)
import { execFileSync, spawn } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const nazwa = (process.argv[2] ?? 'odcinek-1').replace(/[^a-z0-9-]/gi, '');
// --dzwiek: sama ścieżka dźwiękowa (szybko, bez obrazu); --sciezka=muzyka|glos: jedna warstwa do sprawdzenia
const sciezka = /^--sciezka=(muzyka|glos)$/.exec(process.argv.find((a) => a.startsWith('--sciezka=')) ?? '')?.[1];
const tylkoDzwiek = Boolean(sciezka) || process.argv.includes('--dzwiek');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const LEKTOR = process.env.LEKTOR ?? 'Zosia';
const TYPY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.woff2': 'font/woff2', '.wav': 'audio/wav' };

// ── 1. Lektor ──
await import(pathToFileURL(join(here, `${nazwa}.dane.js`)).href);
const { sceny } = globalThis.ODCINEK;
const folderGlosu = join(here, 'glos', nazwa);
mkdirSync(folderGlosu, { recursive: true });
const nagrania = sceny.map((scena, i) => {
  if (!scena.glos) return null;
  const plik = `${i + 1}.wav`, sciezka = join(folderGlosu, plik);
  // Własne nagranie (np. Wasz głos) można położyć jako <numer>.wlasne.wav – wtedy syntezator jest pomijany.
  const wlasne = join(folderGlosu, `${i + 1}.wlasne.wav`);
  if (existsSync(wlasne)) return { plik: `${i + 1}.wlasne.wav`, czas: dlugosc(wlasne) };
  execFileSync('say', ['-v', LEKTOR, '--data-format=LEI16@44100', '-o', sciezka, scena.glos]);
  return { plik, czas: dlugosc(sciezka) };
});
writeFileSync(join(folderGlosu, 'glos.json'), JSON.stringify(nagrania, null, 2));
const wlasnych = nagrania.filter((n) => n?.plik.includes('.wlasne.')).length;
console.log(`✓ lektor (${wlasnych ? `własne nagrania: ${wlasnych}` : LEKTOR}): ${nagrania.filter(Boolean).length} nagrań, razem ${nagrania.reduce((s, n) => s + (n?.czas ?? 0), 0).toFixed(1)} s`);

function dlugosc(sciezka) {
  const info = execFileSync('afinfo', [sciezka], { encoding: 'utf8' });
  return Number(/estimated duration: ([\d.]+)/.exec(info)[1]);
}

// ── 2. Obraz i dźwięk z Chrome ──
const roboczy = mkdtempSync(join(tmpdir(), 'mytome-film-'));
const klatki = join(roboczy, 'klatki');
mkdirSync(klatki);
let przegladarka, odebrane = 0;
const cialo = (req) => new Promise((resolve) => { const k = []; req.on('data', (c) => k.push(c)); req.on('end', () => resolve(Buffer.concat(k))); });

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'POST') {
    const dane = await cialo(req);
    if (url.pathname === '/dzwiek') { writeFileSync(join(roboczy, 'dzwiek.wav'), dane); console.log(`✓ dźwięk (${(dane.length / 1e6).toFixed(1)} MB)`); }
    if (url.pathname === '/klatka') { writeFileSync(join(klatki, `${String(url.searchParams.get('i')).padStart(6, '0')}.png`), dane); odebrane++; }
    res.end('ok');
    if (url.pathname === '/koniec') zloz(Number(url.searchParams.get('fps')), Number(url.searchParams.get('klatki')));
    return;
  }
  const plik = normalize(join(root, decodeURIComponent(url.pathname)));
  if (!plik.startsWith(root) || !existsSync(plik) || !statSync(plik).isFile()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': TYPY[extname(plik)] ?? 'application/octet-stream' });
  createReadStream(plik).pipe(res);
});

// ── 3. Składanie ──
function zloz(fps, ile) {
  przegladarka?.kill();
  server.close();
  if (odebrane !== ile) { console.log(`✗ Dotarło ${odebrane} z ${ile} klatek.`); process.exit(1); }
  if (tylkoDzwiek) {
    const plik = join(here, `${nazwa}${sciezka ? `.${sciezka}` : ''}.wav`);
    writeFileSync(plik, readFileSync(join(roboczy, 'dzwiek.wav')));
    rmSync(roboczy, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); // Chrome potrafi jeszcze chwilę pisać do swojego katalogu
    console.log(`✓ ${plik}`);
    process.exit(0);
  }
  console.log(`✓ obraz (${ile} klatek)`);
  const wynik = join(here, `${nazwa}.mp4`);
  // Kopia ścieżki dźwiękowej zostaje obok filmu, żeby dało się ją sprawdzić albo podmienić.
  writeFileSync(join(here, `${nazwa}.wav`), readFileSync(join(roboczy, 'dzwiek.wav')));
  console.log(execFileSync('swift', [join(here, 'skladanie.swift'), klatki, join(roboczy, 'dzwiek.wav'), wynik, String(fps)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim());
  rmSync(roboczy, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); // Chrome potrafi jeszcze chwilę pisać do swojego katalogu
  // Zapis MP4 zostawia obok pliki tymczasowe „.sb-…” – sprzątamy je.
  for (const plik of readdirSync(here)) if (plik.startsWith(`${nazwa}.mp4.sb-`)) rmSync(join(here, plik));
  console.log(`✓ ${wynik} (${(statSync(wynik).size / 1e6).toFixed(1)} MB)`);
  process.exit(0);
}

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address();
  przegladarka = spawn(chrome, [
    '--headless=new', '--no-first-run', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1080,1920',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required',
    `--user-data-dir=${join(roboczy, 'chrome')}`,
    `http://127.0.0.1:${port}/marketing/filmy/${nazwa}.html?eksport=${tylkoDzwiek ? 'dzwiek' : '1'}${sciezka ? `&sciezka=${sciezka}` : ''}`,
  ], { stdio: 'ignore' });
  setTimeout(() => { console.log(`✗ Eksport nie skończył się w 8 minut (dotarło ${odebrane} klatek).`); przegladarka?.kill(); process.exit(1); }, 480_000);
});
