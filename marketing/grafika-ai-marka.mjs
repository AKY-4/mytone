// Dopasowuje grafikę wygenerowaną przez AI (np. w Higgsfield) do marki Mytome:
// przesuwa kolory na paletę (Grafit, Mięta, czerwień stempla) i podmienia logo w lewym górnym rogu na właściwe.
// Użycie: node marketing/grafika-ai-marka.mjs <wejście.png> <wyjście.png> [--bez-napisow] [--tlo=grafit|kreda|morska]
// Logo podmienia tylko na Graficie; na innych tłach poprawia same kolory.
// Paleta i logo wg brandbooka 1.0 (s. 9 i 12): Grafit #2E3742, Mięta #4FD1C5, logo w wariancie „negatyw”.
// Wymaga zainstalowanego Google Chrome (obraz przelicza i zapisuje Chrome w trybie bez okna).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const fonts = pathToFileURL(join(here, '..', 'public', 'fonts')).href;
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
// --bez-napisow: zostawia samą ilustrację (napisy, stempel i logo z generacji znikają), do użycia jako „tlo” w grafiki.mjs,
// gdzie tekst i logo są już w fontach marki.
const bezNapisow = process.argv.includes('--bez-napisow');
// --tlo=grafit|kreda|morska: kolor tła, na którym stoi ilustracja (domyślnie grafit).
const TLA = { grafit: [46, 55, 66], kreda: [247, 246, 243], morska: [11, 122, 114] };
const motyw = process.argv.find((p) => p.startsWith('--tlo='))?.slice(6) ?? 'grafit';
if (!TLA[motyw]) throw new Error(`Nieznane tło „${motyw}”. Dostępne: ${Object.keys(TLA).join(', ')}`);
const [wejscie, wyjscie] = process.argv.slice(2).filter((p) => !p.startsWith('--')).map((p) => resolve(p));
if (!wejscie || !wyjscie) throw new Error('Użycie: node marketing/grafika-ai-marka.mjs <wejście.png> <wyjście.png> [--bez-napisow]');

// Kod uruchamiany w przeglądarce.
const wStronie = () => {
  const CEL = KOLOR_TLA, MIETA_H = 174.5;
  const krok = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const naHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m;
    if (!d) return [0, 0, l];
    let h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
    return [h, d / (1 - Math.abs(2 * l - 1)), l];
  };
  const zHsl = (h, s, l) => {
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
  };

  const obraz = document.querySelector('img'), N = obraz.naturalWidth;
  const duzy = Object.assign(document.createElement('canvas'), { width: N, height: N }), c = duzy.getContext('2d', { willReadFrequently: true });
  c.drawImage(obraz, 0, 0);
  const dane = c.getImageData(0, 0, N, N), d = dane.data;

  // Tło grafiki: mediana z lewego marginesu. Z niej wynika poprawka do Grafitu.
  const proba = [[], [], []];
  for (let y = 0.2 * N; y < 0.9 * N; y += 37) for (let x = 0.01 * N; x < 0.04 * N; x += 7) { const i = ((y | 0) * N + (x | 0)) * 4; proba.forEach((p, k) => p.push(d[i + k])); }
  const tlo = proba.map((p) => p.sort((a, b) => a - b)[p.length >> 1]);
  const doGrafitu = CEL.map((v, k) => v - tlo[k]);

  // Logo z generacji: wszystko, co odstaje od tła w lewym górnym rogu. Liczone przed zmianą kolorów.
  let x0 = N, y0 = N, x1 = 0, y1 = 0;
  for (let y = (0.03 * N) | 0; y < 0.16 * N; y++) for (let x = (0.02 * N) | 0; x < 0.5 * N; x++) {
    const i = (y * N + x) * 4;
    if (Math.abs(d[i] - tlo[0]) + Math.abs(d[i + 1] - tlo[1]) + Math.abs(d[i + 2] - tlo[2]) > 90) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }

  // Sama ilustracja: największy spójny obszar odstający od tła. Reszta (napisy, stempel, logo) idzie do zamalowania.
  let usun = null, chron = null;
  if (BEZ_NAPISOW) {
    const P = N * N, etykiety = new Int32Array(P), stos = new Int32Array(P);
    const odstaje = (p) => Math.abs(d[p * 4] - tlo[0]) + Math.abs(d[p * 4 + 1] - tlo[1]) + Math.abs(d[p * 4 + 2] - tlo[2]) > 36;
    let ile = 0, najwiekszy = 0, rozmiarNajwiekszego = 0;
    for (let start = 0; start < P; start++) {
      if (etykiety[start] || !odstaje(start)) continue;
      let g = 0, rozmiar = 0;
      etykiety[start] = ++ile; stos[g++] = start;
      while (g) {
        const p = stos[--g], x = p % N; rozmiar++;
        for (const q of [x > 0 ? p - 1 : -1, x < N - 1 ? p + 1 : -1, p - N, p + N]) if (q >= 0 && q < P && !etykiety[q] && odstaje(q)) { etykiety[q] = ile; stos[g++] = q; }
      }
      if (rozmiar > rozmiarNajwiekszego) { rozmiarNajwiekszego = rozmiar; najwiekszy = ile; }
    }
    const rozszerz = (czy, r) => {
      const a = new Uint8Array(P), b = new Uint8Array(P);
      for (let y = 0; y < N; y++) {
        let o = -1e9; for (let x = 0; x < N; x++) { if (czy(y * N + x)) o = x; if (x - o <= r) a[y * N + x] = 1; }
        o = 1e9; for (let x = N - 1; x >= 0; x--) { if (czy(y * N + x)) o = x; if (o - x <= r) a[y * N + x] = 1; }
      }
      for (let x = 0; x < N; x++) {
        let o = -1e9; for (let y = 0; y < N; y++) { if (a[y * N + x]) o = y; if (y - o <= r) b[y * N + x] = 1; }
        o = 1e9; for (let y = N - 1; y >= 0; y--) { if (a[y * N + x]) o = y; if (o - y <= r) b[y * N + x] = 1; }
      }
      return b;
    };
    // Obszary tuż przy ilustracji (np. środek kursora odcięty obrysem) też do niej należą.
    const R = Math.round(0.012 * N), blisko = rozszerz((p) => etykiety[p] === najwiekszy, R), zostaje = new Uint8Array(ile + 1);
    for (let p = 0; p < P; p++) if (etykiety[p] && blisko[p]) zostaje[etykiety[p]] = 1;
    usun = rozszerz((p) => etykiety[p] && !zostaje[etykiety[p]], R);
    chron = rozszerz((p) => zostaje[etykiety[p]], 3);
  }

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2], M = Math.max(r, g, b), barwnosc = (M - Math.min(r, g, b)) / 255;
    let [h, s, l] = naHsl(r, g, b);
    // Zielonkawa mięta z generacji → Mięta marki (#4fd1c5); jasne odcienie zostają jasne.
    const mieta = krok(135, 145, h) * (1 - krok(188, 198, h)) * krok(0.04, 0.12, barwnosc);
    // Czerwień stempla → #ff5d52.
    const czerwien = (h > 350 || h < 18 ? 1 : 0) * krok(0.25, 0.4, barwnosc);
    // Ciemne, prawie szare piksele → Grafit (#2e3742).
    const ciemne = NA_GRAFICIE ? (1 - krok(80, 120, M)) * (1 - krok(0.08, 0.16, barwnosc)) : 0;
    let wynik = [r, g, b];
    if (mieta > 0) {
      const l2 = l < 0.22 ? l : l < 0.72 ? 0.22 + ((l - 0.22) / 0.5) * 0.345 : 0.565 + ((l - 0.72) / 0.28) * 0.435;
      // Na jasnym i morskim tle poprawiamy tylko odcień: Mięta i Morska mięta mają tam zostać tak jasne, jak wyszły.
      const m = NA_GRAFICIE ? zHsl(MIETA_H, Math.min(1, s * 0.96), l2) : zHsl(MIETA_H, s, l);
      wynik = wynik.map((v, k) => v + (m[k] - v) * mieta);
    } else if (czerwien > 0) {
      const m = zHsl(4.5, Math.min(1, s * 1.08), l * 0.97);
      wynik = wynik.map((v, k) => v + (m[k] - v) * czerwien);
    } else if (ciemne > 0) wynik = wynik.map((v, k) => v + doGrafitu[k] * ciemne);
    // Samo tło wyrównane do czystego Grafitu, żeby zamalowane miejsca nie odcinały się od reszty.
    const plaskie = 1 - krok(10, 34, Math.abs(r - tlo[0]) + Math.abs(g - tlo[1]) + Math.abs(b - tlo[2]));
    if (plaskie > 0) wynik = wynik.map((v, k) => v + (CEL[k] - v) * plaskie);
    d[i] = wynik[0]; d[i + 1] = wynik[1]; d[i + 2] = wynik[2];
  }
  if (usun) { for (let p = 0; p < usun.length; p++) if (usun[p] && !chron[p]) { d[p * 4] = CEL[0]; d[p * 4 + 1] = CEL[1]; d[p * 4 + 2] = CEL[2]; } x1 = 0; }
  c.putImageData(dane, 0, 0);

  // Zamalowanie logo z generacji kolorem tła, z miękką krawędzią.
  if (x1 > x0 && NA_GRAFICIE) {
    const m = 0.018 * N;
    c.filter = `blur(${0.006 * N}px)`; c.fillStyle = `rgb(${CEL})`;
    c.fillRect(x0 - m, y0 - m, x1 - x0 + 2 * m, y1 - y0 + 2 * m);
    c.filter = 'none';
  }

  const maly = document.querySelector('canvas'), k = maly.getContext('2d');
  k.imageSmoothingQuality = 'high';
  k.drawImage(duzy, 0, 0, 1080, 1080);
  // Właściwe logo: lewa krawędź i środek wysokości jak w logo z generacji.
  const logo = document.querySelector('.logo'), skala = 1080 / N;
  if (x1 > x0 && NA_GRAFICIE) { logo.style.left = `${x0 * skala}px`; logo.style.top = `${((y0 + y1) / 2) * skala}px`; logo.style.visibility = 'visible'; }
  obraz.remove();
};

const LATIN_EXT = 'U+0100-02BA, U+1E00-1E9F, U+2C60-2C7F, U+A720-A7FF';
const html = `<!doctype html><html lang="pl"><meta charset="utf-8"><style>
@font-face{font-family:"Oxanium";src:url("${fonts}/oxanium-latin-wght-normal.woff2") format("woff2");font-weight:200 1000;font-display:block}
@font-face{font-family:"Oxanium";src:url("${fonts}/oxanium-latin-ext-wght-normal.woff2") format("woff2");font-weight:200 1000;font-display:block;unicode-range:${LATIN_EXT}}
*{margin:0;padding:0}html,body{width:1080px;height:1080px;overflow:hidden;background:rgb(${TLA[motyw]});position:relative}
canvas{display:block}
.logo{position:absolute;transform:translateY(-50%);visibility:hidden;display:flex;align-items:center;gap:20px;font:700 53px/1 Oxanium,sans-serif;letter-spacing:.01em;color:#f7f6f3}
.logo svg{width:74px;height:74px}.logo b{color:#4fd1c5;font-weight:700}
</style><body>
<canvas width="1080" height="1080"></canvas>
<div class="logo"><svg viewBox="0 0 64 64"><circle cx="44" cy="15" r="7" fill="#4fd1c5"/><path d="M8 56 V40 A12 12 0 0 1 32 40 V56 M32 40 A12 12 0 0 1 56 40 V56" fill="none" stroke="#f7f6f3" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 45 H28" stroke="#4fd1c5" stroke-width="8"/></svg><span><b>my</b>tome</span></div>
<script>const BEZ_NAPISOW = ${bezNapisow}, KOLOR_TLA = [${TLA[motyw]}], NA_GRAFICIE = ${motyw === 'grafit'}; const wStronie =${wStronie.toString()};
const img = new Image(); img.style.cssText = 'position:absolute;left:-9999px'; img.onload = () => { document.body.append(img); try { wStronie(); } catch (e) { document.title = 'BLAD ' + e.message; } };
img.src = 'data:image/png;base64,${readFileSync(wejscie).toString('base64')}';</script>
</body></html>`;

const strona = join(mkdtempSync(join(tmpdir(), 'mytome-grafika-ai-')), 'strona.html');
writeFileSync(strona, html);
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1080,1080', '--virtual-time-budget=15000', '--allow-file-access-from-files',
  `--screenshot=${wyjscie}`, pathToFileURL(strona).href,
], { stdio: 'ignore' });
console.log('✓', wyjscie);
