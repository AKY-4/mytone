// Generuje grafiki 1080×1080 do postów z marketing/posty.json.
// Użycie: node marketing/grafiki.mjs [plik.json]   (bez argumentu: marketing/posty.json)
// Wymaga zainstalowanego Google Chrome (zrzut robi Chrome w trybie bez okna).
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const out = join(here, 'grafiki');
const fonts = pathToFileURL(join(root, 'public', 'fonts')).href;
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const zrodlo = process.argv[2] ? resolve(process.argv[2]) : join(here, 'posty.json');
const { posty } = JSON.parse(readFileSync(zrodlo, 'utf8'));

const LATIN_EXT = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF';
const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';

const face = (family, file, range) =>
  `@font-face{font-family:"${family}";src:url("${fonts}/${file}") format("woff2");font-weight:200 1000;font-display:block;unicode-range:${range}}`;

const css = `
${face('Oxanium', 'oxanium-latin-wght-normal.woff2', LATIN)}
${face('Oxanium', 'oxanium-latin-ext-wght-normal.woff2', LATIN_EXT)}
${face('Nunito', 'nunito-latin-wght-normal.woff2', LATIN)}
${face('Nunito', 'nunito-latin-ext-wght-normal.woff2', LATIN_EXT)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1080px;overflow:hidden}
body{font-family:Nunito,sans-serif;background:var(--tlo);color:var(--tekst);position:relative}
.kreda{--tlo:#f7f6f3;--tekst:#2e3742;--akcent:#0e8f86;--drugi:#56616d;--znak:#2e3742;--kropka:#0e8f86;--luk:#e6e4de;--pole:#ffffff;--ramka:#d9d6ce}
.grafit{--tlo:#2e3742;--tekst:#f7f6f3;--akcent:#4fd1c5;--drugi:#c9ced4;--znak:#f7f6f3;--kropka:#4fd1c5;--luk:#3a4552;--pole:#3a4552;--ramka:#4a5663}
.morska{--tlo:#0b7a72;--tekst:#ffffff;--akcent:#ffffff;--drugi:#e3f5f3;--znak:#ffffff;--kropka:#4fd1c5;--luk:#0e8f86;--pole:#0e8f86;--ramka:#4fd1c5}
.luk{position:absolute;right:-250px;bottom:-250px;width:760px;height:760px;border-radius:50%;border:96px solid var(--luk)}
.tlo{position:absolute;left:0;top:0}
.z-tlem .stopka{font-size:26px}
.z-tlem .punkt{display:none}
.stempel.mieta{background:#4fd1c5;color:#2e3742}
.punkt{position:absolute;right:112px;top:104px;width:44px;height:44px;border-radius:50%;background:var(--kropka)}
.ramka{position:relative;height:100%;padding:96px 96px 88px;display:flex;flex-direction:column}
.logo{display:flex;align-items:center;gap:18px;font:700 46px/1 Oxanium,sans-serif;letter-spacing:.01em}
.logo svg{width:64px;height:64px}
.logo b{color:var(--akcent);font-weight:700}
.srodek{flex:1;display:flex;flex-direction:column;justify-content:center;gap:36px;padding:32px 0 24px}
.etykieta{font:800 28px/1 Nunito,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--akcent)}
h1{font:700 var(--h,92px)/1.08 Oxanium,sans-serif;letter-spacing:-.01em;max-width:860px;text-wrap:balance}
h1 em{font-style:normal;color:var(--akcent)}
.stempel{align-self:flex-start;background:#ff5d52;color:#fff;font:800 92px/1 Oxanium,sans-serif;letter-spacing:.01em;padding:24px 40px 16px;border-radius:22px;transform:rotate(-4deg);margin:2px 0 10px 6px;box-shadow:0 16px 40px rgba(0,0,0,.2)}
.podpis{font:600 40px/1.35 Nunito,sans-serif;color:var(--drugi);max-width:800px;text-wrap:pretty}
ol{list-style:none;display:flex;flex-direction:column;gap:22px;counter-reset:n}
ol.gesta{gap:16px}
ol.gesta li{font-size:38px}
ol.gesta li::before{width:56px;height:56px;font-size:28px}
li{counter-increment:n;display:flex;align-items:center;gap:26px;font:700 42px/1.2 Nunito,sans-serif}
li::before{content:counter(n);flex:none;width:64px;height:64px;border-radius:50%;border:4px solid var(--akcent);color:var(--akcent);display:grid;place-items:center;font:700 32px/1 Oxanium,sans-serif}
.pasek{display:flex;align-items:center;gap:22px;background:var(--pole);border:3px solid var(--ramka);border-radius:999px;padding:18px 18px 18px 36px;font:600 30px/1.2 Nunito,sans-serif;white-space:nowrap;color:var(--drugi);box-shadow:0 14px 40px rgba(46,55,66,.10)}
.pasek span{flex:1}
.pasek .lupa{width:40px;height:40px;flex:none}
.pasek .dalej{flex:none;width:76px;height:76px;border-radius:50%;background:#4fd1c5;display:grid;place-items:center}
.stopka{font:700 30px/1 Oxanium,sans-serif;color:var(--drugi);letter-spacing:.02em}
`;

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// W nagłówku dopuszczamy tylko <em> jako wyróżnienie.
const naglowek = (text) => esc(text).replace(/&lt;(\/?)em&gt;/g, '<$1em>');

// tlo: ilustracja pod tekstem (ścieżka względem pliku JSON), np. wygenerowana w Higgsfield; zastępuje łuk w rogu.
// tloRozmiar (px, domyślnie 1080) ustawia wielkość ilustracji, tloPrzesun (px) odsuwa ją w prawo od tekstu, podpisMax (px) zwęża podpis, żeby nie wchodził na ilustrację.
// naglowekRozmiar i podpisRozmiar (px) zmieniają wielkość tekstu. stempelKolor: 'mieta' daje stempel w Mięcie z Grafitem (paleta z brandbooka) zamiast czerwonego.
// Ilustracja mniejsza niż kadr trzyma się prawego dolnego rogu, a jej lewa i górna krawędź wtapiają się w tło; większa jest wyśrodkowana.
// Rysuje ją canvas, bo Chrome bez okna nie maluje obrazków poniżej swojego faktycznego okna (ok. 993 px), a kadr ma 1080.
const strona = ({ motyw, etykieta, naglowek: h, stempel, podpis, lista, pasek, tlo, tloRozmiar = 1080, tloPrzesun = 0, naglowekRozmiar, podpisMax, podpisRozmiar, stempelKolor }) => {
  const dlugosc = h.replace(/<[^>]+>/g, '').length;
  const rozmiar = naglowekRozmiar ?? (lista ? (lista.length > 3 ? 62 : 72) : dlugosc > 34 ? 84 : 100);
  const zanik = 1080 - tloRozmiar;
  const maska = (kierunek) => `linear-gradient(to ${kierunek},transparent ${zanik}px,#000 ${zanik + 140}px)`;
  const przesuniecie = zanik > 0 ? zanik : zanik / 2;
  const warstwaTla = tlo && `<canvas class="tlo" width="1080" height="1080"${zanik > 0 ? ` style="mask-image:${maska('right')},${maska('bottom')};mask-composite:intersect"` : ''}></canvas>
<script>{const obraz = new Image(); obraz.onload = () => document.querySelector('.tlo').getContext('2d').drawImage(obraz, ${przesuniecie + tloPrzesun}, ${przesuniecie}, ${tloRozmiar}, ${tloRozmiar}); obraz.src = '${pathToFileURL(resolve(dirname(zrodlo), tlo)).href}';}</script>`;
  return `<!doctype html><html lang="pl"><meta charset="utf-8"><style>${css}</style>
<body class="${motyw}${tlo ? ' z-tlem' : ''}">
${tlo ? warstwaTla : '<div class="luk"></div>'}<div class="punkt"></div>
<div class="ramka">
  <div class="logo">
    <svg viewBox="0 0 64 64"><circle cx="44" cy="15" r="7" fill="var(--kropka)"/><path d="M8 56 V40 A12 12 0 0 1 32 40 V56 M32 40 A12 12 0 0 1 56 40 V56" fill="none" stroke="var(--znak)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 45 H28" stroke="var(--kropka)" stroke-width="8"/></svg>
    <span><b>my</b>tome</span>
  </div>
  <div class="srodek">
    <p class="etykieta">${esc(etykieta)}</p>
    <h1 style="--h:${rozmiar}px">${naglowek(h)}</h1>
    ${stempel ? `<p class="stempel${stempelKolor === 'mieta' ? ' mieta' : ''}">${esc(stempel)}</p>` : ''}
    ${podpis ? `<p class="podpis" style="${podpisMax ? `max-width:${podpisMax}px;` : ''}${podpisRozmiar ? `font-size:${podpisRozmiar}px` : ''}">${esc(podpis)}</p>` : ''}
    ${lista ? `<ol${lista.length > 3 ? ' class="gesta"' : ''}>${lista.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>` : ''}
    ${pasek ? `<div class="pasek"><svg class="lupa" viewBox="0 0 24 24" fill="none" stroke="#0e8f86" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg><span>${esc(pasek)}</span><div class="dalej"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2e3742" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div></div>` : ''}
  </div>
  <p class="stopka">Sztuczna inteligencja po ludzku</p>
</div>
</body></html>`;
};

mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'mytome-grafiki-'));

for (const post of posty) {
  const html = join(tmp, `${post.nr}.html`);
  const png = join(out, post.grafika.plik);
  writeFileSync(html, strona(post.grafika));
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1080,1080', '--virtual-time-budget=2000', '--allow-file-access-from-files',
    `--screenshot=${png}`, pathToFileURL(html).href,
  ], { stdio: 'ignore' });
  console.log('✓', post.grafika.plik);
}
