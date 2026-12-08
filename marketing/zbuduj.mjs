// Z marketing/posty.json buduje: content-calendar.md, harmonogram.csv i stronę kampanii (strona/index.html).
// Użycie: node marketing/zbuduj.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dane = JSON.parse(readFileSync(join(here, 'posty.json'), 'utf8'));
const { posty, godzina } = dane;

const KANALY = [
  { id: 'instagram', nazwa: 'Instagram', skrot: 'IG' },
  { id: 'facebook', nazwa: 'Facebook', skrot: 'FB' },
  { id: 'linkedin', nazwa: 'LinkedIn', skrot: 'LI' },
];

const dzien = (iso, opcje) => new Intl.DateTimeFormat('pl-PL', { timeZone: 'UTC', ...opcje }).format(new Date(`${iso}T00:00:00Z`));
const dataDluga = (iso) => dzien(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const dataKrotka = (iso) => dzien(iso, { day: 'numeric', month: 'short' }).replace('.', '');
const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ── content-calendar.md ────────────────────────────────────────────────────
const wiersze = posty.flatMap((post) =>
  KANALY.map((kanal, i) =>
    `| ${post.data} | ${kanal.nazwa} | ${i === 0 ? 'Grafika własna (grafiki.mjs)' : `Powtórka grafiki z IG ${post.data}`} | ${post.typ} | Kwadrat 1080×1080 | ${post.temat} | draft |`,
  ),
);
const kalendarz = `# Kalendarz treści – Mytome

Home: artifact
Artifact: https://claude.ai/artifact/1MP9ZQT2zpi9yynuqTZQRw (slug 02d88639-e80d-4e61-8796-a59d7d411802)
Dane źródłowe: marketing/posty.json (treści), marketing/grafiki/ (grafiki), marketing/harmonogram.csv (import do narzędzia)
Rytm: 2 tematy w tygodniu (wtorek i czwartek, ${godzina}), każdy temat w trzech wersjach: Instagram, Facebook, LinkedIn
Zakres: ${dane.zakres}
Przerwa: 23 grudnia 2026 – 6 stycznia 2027 (Święta i Nowy Rok)
Stan na 8 grudnia 2026: wszystko w wersji roboczej, nic nie jest opublikowane ani zaplanowane w żadnym narzędziu

| Date | Channel | Path | Theme | Asset type | Angle | Status |
|---|---|---|---|---|---|---|
${wiersze.join('\n')}

## Proporcje tematów

- Przydatne: 4 z 8
- Ludzie: 2 z 8
- Jak działamy: 1 z 8
- Oferta: 1 z 8
- Dowody (opinie, wyniki, przykłady wdrożeń): 0 – dopisać, kiedy będzie pierwsze demo albo wdrożenie

## Do potwierdzenia przez właścicieli

- Profil głosu marki (zbudowany z brandbooka i tekstów strony).
- Daty i godzina publikacji.
- Sformułowania: „bez własnego sprzętu”, „Dane nie opuszczają firmy”, „Nie sprzedajemy gotowych programów”.
- Adres strony w poście 8 (teraz „[adres strony]”).
`;
writeFileSync(join(here, 'content-calendar.md'), kalendarz);

// ── harmonogram.csv ────────────────────────────────────────────────────────
const pole = (text) => `"${String(text).replace(/"/g, '""')}"`;
const csv = ['Date,Time,Channel,Caption,ImageURL,Status'];
for (const post of posty) {
  for (const kanal of KANALY) {
    csv.push([post.data, godzina, kanal.nazwa, pole(post[kanal.id]), `grafiki/${post.grafika.plik}`, 'draft'].join(','));
  }
}
writeFileSync(join(here, 'harmonogram.csv'), `﻿${csv.join('\r\n')}\r\n`);

// ── strona kampanii ────────────────────────────────────────────────────────
const tygodnie = [
  { nazwa: '7–13 grudnia', posty: [null, 1] },
  { nazwa: '14–20 grudnia', posty: [2, 3] },
  { nazwa: '21–27 grudnia', posty: [4, 'Przerwa świąteczna'] },
  { nazwa: '28 grudnia – 3 stycznia', posty: ['Przerwa świąteczna', 'Przerwa świąteczna'] },
  { nazwa: '4–10 stycznia', posty: ['Przerwa (Trzech Króli 6 stycznia)', 5] },
  { nazwa: '11–17 stycznia', posty: [6, 7] },
  { nazwa: '18–24 stycznia', posty: [8, 'Do zaplanowania'] },
];
const wgNr = Object.fromEntries(posty.map((post) => [post.nr, post]));

const komorka = (wpis) => {
  if (wpis === null) return '<div class="slot slot--pusty"></div>';
  if (typeof wpis === 'string') return `<div class="slot slot--pusty"><span>${esc(wpis)}</span></div>`;
  const post = wgNr[wpis];
  return `<a class="slot" href="#post-${post.nr}">
        <span class="slot__data">${esc(dataKrotka(post.data))} · ${esc(godzina)}</span>
        <span class="slot__temat">${esc(post.temat)}</span>
        <span class="slot__dol"><span class="typ">${esc(post.typ)}</span><span class="kanaly">IG · FB · LI</span><span class="status status--warn">Szkic</span></span>
      </a>`;
};

const karta = (post) => `
    <article class="panel post" id="post-${post.nr}">
      <div class="post__glowa">
        <img src="grafiki/${esc(post.grafika.plik)}" width="1080" height="1080" alt="Grafika do posta: ${esc(post.temat)}" loading="lazy">
        <div>
          <p class="post__nr">Post ${post.nr} z ${posty.length}</p>
          <h3>${esc(post.temat)}</h3>
          <p class="post__kiedy">${esc(dataDluga(post.data))}, ${esc(godzina)}</p>
          <p class="post__kat">${esc(post.kat)}</p>
          <p class="post__znaczki"><span class="typ">${esc(post.typ)}</span><span class="status status--warn">Szkic – czeka na akceptację</span></p>
          <p class="post__plik">Grafika: <code>${esc(post.grafika.plik)}</code></p>
          ${post.uwaga ? `<p class="post__uwaga">${esc(post.uwaga)}</p>` : ''}
        </div>
      </div>
      <div class="zakladki" data-zakladki>
        <div class="zakladki__lista">
          ${KANALY.map((kanal, i) => `<button type="button" class="zakladka" data-kanal="${kanal.id}" aria-pressed="${i === 0}">${kanal.nazwa}</button>`).join('')}
        </div>
        ${KANALY.map((kanal, i) => `<div class="copy-block" data-tresc="${kanal.id}"${i === 0 ? '' : ' data-ukryj'}>
          <div class="copy-block__glowa"><span>${kanal.nazwa} · ${[...post[kanal.id]].length} znaków</span><button type="button" class="copy-btn">Kopiuj</button></div>
          <pre>${esc(post[kanal.id])}</pre>
        </div>`).join('')}
      </div>
    </article>`;

const html = `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mytome – kampania startowa w mediach społecznościowych</title>
<meta name="claude:search" content="Mytome kampania marketingowa organiczna posty Facebook Instagram LinkedIn kalendarz treści grudzień 2026 styczeń 2027">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Oxanium:wght@600;700&family=Nunito:wght@400;600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<style>
:root {
  --ink: #2e3742; --ink-2: #56616d; --paper: #f7f6f3; --paper-raised: #ffffff; --line: #e6e4de;
  --accent: #0b7a72; --accent-soft: #e0f2f0; --amber: #96600f; --amber-soft: #f6ebda;
  --good: #2e7d4f; --good-soft: #e4f0e8; --warn: #96600f; --warn-soft: #f6ebda; --critical: #b3392c; --critical-soft: #fbeae7;
  --font-display: 'Oxanium', 'Trebuchet MS', sans-serif;
  --font-body: 'Nunito', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'IBM Plex Mono', 'SF Mono', Consolas, monospace;
  --text-xs: 0.75rem; --text-sm: 0.875rem; --text-base: 1rem; --text-lg: 1.125rem; --text-xl: 1.375rem; --text-2xl: 1.75rem; --text-3xl: 2.25rem;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --ink: #f7f6f3; --ink-2: #c9ced4; --paper: #1f262e; --paper-raised: #2e3742; --line: #434e5a;
    --accent: #4fd1c5; --accent-soft: #24403f; --amber: #e0a559; --amber-soft: #3d3220;
    --good: #6fcb94; --good-soft: #1d3226; --warn: #e0a559; --warn-soft: #3d3220; --critical: #e37b6b; --critical-soft: #3a211c;
  }
}
:root[data-theme="dark"] {
  --ink: #f7f6f3; --ink-2: #c9ced4; --paper: #1f262e; --paper-raised: #2e3742; --line: #434e5a;
  --accent: #4fd1c5; --accent-soft: #24403f; --amber: #e0a559; --amber-soft: #3d3220;
  --good: #6fcb94; --good-soft: #1d3226; --warn: #e0a559; --warn-soft: #3d3220; --critical: #e37b6b; --critical-soft: #3a211c;
}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 400 var(--text-base)/1.55 var(--font-body); }
h1, h2, h3, p, ul, ol, pre { margin: 0; }
a { color: var(--accent); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.page { display: flex; flex-direction: column; gap: 1.25rem; max-width: 880px; margin: 0 auto; padding: 2rem 1.25rem 3rem; }
.panel { background: var(--paper-raised); border: 1px solid var(--line); border-radius: 6px; padding: 1.5rem; }
.page-header { display: flex; align-items: center; gap: 1rem; }
.brand-mark { flex: none; width: 3rem; height: 3rem; border-radius: 6px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); font: 700 var(--text-lg) var(--font-display); }
h1 { font: 700 var(--text-2xl)/1.2 var(--font-display); text-wrap: balance; }
h2 { font: 700 var(--text-xl)/1.25 var(--font-display); text-wrap: balance; margin-bottom: 0.75rem; }
h3 { font: 700 var(--text-lg)/1.3 var(--font-display); }
.meta { color: var(--ink-2); font-size: var(--text-sm); }
.lead { color: var(--ink-2); max-width: 62ch; }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr)); gap: 0.75rem; margin-top: 1.1rem; }
.stat-tile { border: 1px solid var(--line); border-radius: 6px; padding: 0.9rem 1rem; }
.stat-figure { font: 500 var(--text-2xl)/1.1 var(--font-mono); font-variant-numeric: tabular-nums; }
.stat-label { font-weight: 700; font-size: var(--text-sm); margin-top: 0.3rem; }
.stat-context { color: var(--ink-2); font-size: var(--text-sm); }
.status { display: inline-block; padding: 0.15rem 0.55rem; border-radius: 3px; font: 700 var(--text-xs) var(--font-body); text-transform: uppercase; letter-spacing: 0.04em; }
.status--good { background: var(--good-soft); color: var(--good); }
.status--warn { background: var(--warn-soft); color: var(--warn); }
.typ { display: inline-block; padding: 0.15rem 0.55rem; border-radius: 3px; background: var(--accent-soft); color: var(--accent); font: 700 var(--text-xs) var(--font-body); text-transform: uppercase; letter-spacing: 0.04em; }
.kal { display: grid; gap: 0.5rem; }
.kal__naglowki, .tydzien { display: grid; grid-template-columns: 9.5rem 1fr 1fr; gap: 0.5rem; align-items: stretch; }
.kal__naglowki { font: 700 var(--text-xs) var(--font-body); text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-2); }
.tydzien__nazwa { font: 500 var(--text-sm)/1.35 var(--font-mono); color: var(--ink-2); padding-top: 0.7rem; }
.slot { display: flex; flex-direction: column; gap: 0.3rem; min-height: 5.6rem; padding: 0.7rem 0.8rem; border: 1px solid var(--line); border-radius: 6px; text-decoration: none; color: var(--ink); background: var(--paper); }
a.slot:hover { border-color: var(--accent); }
.slot--pusty { border-style: dashed; background: transparent; color: var(--ink-2); font-size: var(--text-sm); justify-content: center; }
.slot__data { font: 500 var(--text-xs) var(--font-mono); color: var(--ink-2); }
.slot__temat { font-weight: 700; line-height: 1.3; }
.slot__dol { display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; margin-top: auto; }
.kanaly { font: 500 var(--text-xs) var(--font-mono); color: var(--ink-2); }
.dzien-mobilny { display: none; }
.post__glowa { display: grid; grid-template-columns: 13rem 1fr; gap: 1.25rem; align-items: start; }
.post__glowa img { width: 100%; height: auto; border-radius: 6px; border: 1px solid var(--line); display: block; }
.post__nr { font: 500 var(--text-xs) var(--font-mono); color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.06em; }
.post__kiedy { font: 500 var(--text-sm) var(--font-mono); margin-top: 0.25rem; }
.post__kat { color: var(--ink-2); margin-top: 0.5rem; }
.post__znaczki { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.7rem; }
.post__plik { font-size: var(--text-sm); color: var(--ink-2); margin-top: 0.6rem; }
code { font: 500 0.9em var(--font-mono); overflow-wrap: anywhere; }
.post__uwaga { margin-top: 0.7rem; padding: 0.55rem 0.75rem; border-radius: 6px; background: var(--amber-soft); color: var(--amber); font-size: var(--text-sm); font-weight: 600; }
.zakladki { margin-top: 1.25rem; }
.zakladki__lista { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.6rem; }
.zakladka { font: 700 var(--text-sm) var(--font-body); padding: 0.45rem 0.9rem; border-radius: 6px; border: 1px solid var(--line); background: transparent; color: var(--ink); cursor: pointer; }
.zakladka[aria-pressed="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); }
.copy-block { border: 1px solid var(--line); border-radius: 6px; background: var(--paper); }
.copy-block[data-ukryj] { display: none; }
.copy-block__glowa { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; padding: 0.5rem 0.6rem 0.5rem 0.9rem; border-bottom: 1px solid var(--line); font: 500 var(--text-xs) var(--font-mono); color: var(--ink-2); }
.copy-btn { font: 700 var(--text-sm) var(--font-body); padding: 0.35rem 0.8rem; border-radius: 6px; border: 1px solid var(--accent); background: var(--accent); color: var(--paper-raised); cursor: pointer; }
.copy-block pre { padding: 0.9rem; font: 400 var(--text-base)/1.55 var(--font-body); white-space: pre-wrap; overflow-wrap: anywhere; }
.naglowek-sekcji { margin: 0.75rem 0 -0.25rem; }
.lista { padding-left: 1.2rem; display: grid; gap: 0.45rem; }
.lista strong { font-weight: 700; }
.kroki { counter-reset: k; list-style: none; padding: 0; display: grid; gap: 0.7rem; }
.kroki li { counter-increment: k; display: grid; grid-template-columns: 1.9rem 1fr; gap: 0.7rem; }
.kroki li::before { content: counter(k); width: 1.9rem; height: 1.9rem; border-radius: 50%; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); font: 500 var(--text-sm) var(--font-mono); }
.page-footer { color: var(--ink-2); font-size: var(--text-xs); text-align: center; }
@media (max-width: 40rem) {
  .kal__naglowki { display: none; }
  .tydzien { grid-template-columns: 1fr; }
  .tydzien__nazwa { padding-top: 0.5rem; }
  .slot--pusty:empty { display: none; }
  .post__glowa { grid-template-columns: 1fr; }
  .post__glowa img { max-width: 16rem; }
}
</style>
</head>
<body>
<main class="page">
  <header class="page-header">
    <div class="brand-mark" aria-hidden="true">MY</div>
    <div>
      <h1>Kampania startowa: Facebook, Instagram, LinkedIn</h1>
      <p class="meta">Mytome · przygotowano 8 grudnia 2026 · bez płatnej promocji</p>
    </div>
  </header>

  <section class="panel" aria-labelledby="plan-h">
    <h2 id="plan-h">Plan w skrócie</h2>
    <p class="lead">Osiem tematów, każdy w trzech wersjach. Dwa posty w tygodniu, we wtorek i czwartek o ${esc(godzina)}, z przerwą na Święta. Nic nie jest opublikowane: wszystko czeka na Waszą akceptację.</p>
    <div class="tiles">
      <div class="stat-tile"><div class="stat-figure">${posty.length}</div><div class="stat-label">tematów</div><p class="stat-context">po jednym na post</p></div>
      <div class="stat-tile"><div class="stat-figure">${posty.length * KANALY.length}</div><div class="stat-label">gotowe teksty</div><p class="stat-context">IG, FB i LinkedIn</p></div>
      <div class="stat-tile"><div class="stat-figure">${posty.length}</div><div class="stat-label">grafik</div><p class="stat-context">kwadrat 1080×1080</p></div>
      <div class="stat-tile"><div class="stat-figure">6</div><div class="stat-label">tygodni</div><p class="stat-context">10 grudnia – 19 stycznia</p></div>
    </div>
  </section>

  <section class="panel" aria-labelledby="kal-h">
    <h2 id="kal-h">Kalendarz</h2>
    <div class="kal">
      <div class="kal__naglowki"><span>Tydzień</span><span>Wtorek</span><span>Czwartek</span></div>
      ${tygodnie.map((tydzien) => `<div class="tydzien">
      <div class="tydzien__nazwa">${esc(tydzien.nazwa)}</div>
      ${tydzien.posty.map(komorka).join('\n      ')}
    </div>`).join('\n    ')}
    </div>
  </section>

  <section class="panel" aria-labelledby="potw-h">
    <h2 id="potw-h">Do potwierdzenia przed publikacją</h2>
    <ul class="lista">
      <li><strong>Język marki.</strong> Krótkie zdania, na „Ty”, bez wykrzykników, bez żargonu i bez emoji. Wzięte z brandbooka i tekstów strony.</li>
      <li><strong>Trzy stwierdzenia.</strong> „Bez własnego sprzętu” (chmura), „Dane nie opuszczają firmy” (lokalnie) i „Nie sprzedajemy gotowych programów”. Są w postach 1, 3 i 7.</li>
      <li><strong>Adres strony.</strong> W poście 8 stoi „[adres strony]”. Trzeba wstawić prawdziwy.</li>
      <li><strong>Zdjęcie do posta 1.</strong> Wspólne zdjęcie Maksa i Antka zadziała lepiej niż grafika.</li>
      <li><strong>Brak dowodów.</strong> Nie ma jeszcze postów z opinią klienta ani wynikiem wdrożenia, bo nie mamy ich skąd wziąć. Do dopisania po pierwszym demo albo wdrożeniu.</li>
    </ul>
  </section>

  <h2 id="posty-h" class="naglowek-sekcji">Posty</h2>
  ${posty.map(karta).join('\n')}

  <section class="panel" aria-labelledby="jak-h">
    <h2 id="jak-h">Jak to opublikować</h2>
    <ol class="kroki">
      <li><span>Otwórz post, wybierz kanał i kliknij <strong>Kopiuj</strong>. Tekst wklej w profilu firmy.</span></li>
      <li><span>Dodaj grafikę o tej samej nazwie pliku co w karcie posta (folder <code>marketing/grafiki</code>).</span></li>
      <li><span>Ustaw datę z kalendarza albo opublikuj od razu. Nic nie wychodzi samo: publikujecie Wy.</span></li>
      <li><span>Na LinkedIn wersję firmową warto udostępnić też z prywatnych profili Maksa i Antka.</span></li>
    </ol>
  </section>

  <footer class="page-footer">Przygotowane przez <strong>Social Content Engine</strong> – Small Business</footer>
</main>
<script>
(() => {
  for (const grupa of document.querySelectorAll('[data-zakladki]')) {
    const przyciski = grupa.querySelectorAll('.zakladka');
    const bloki = grupa.querySelectorAll('[data-tresc]');
    for (const przycisk of przyciski) {
      przycisk.addEventListener('click', () => {
        for (const inny of przyciski) inny.setAttribute('aria-pressed', String(inny === przycisk));
        for (const blok of bloki) blok.toggleAttribute('data-ukryj', blok.dataset.tresc !== przycisk.dataset.kanal);
      });
    }
  }
  const zaznacz = (przycisk, pre) => {
    const zakres = document.createRange();
    zakres.selectNodeContents(pre);
    const wybor = window.getSelection();
    wybor.removeAllRanges();
    wybor.addRange(zakres);
    przycisk.textContent = 'Zaznaczone – naciśnij Ctrl/Cmd+C';
  };
  for (const przycisk of document.querySelectorAll('.copy-btn')) {
    przycisk.addEventListener('click', () => {
      const pre = przycisk.closest('.copy-block').querySelector('pre');
      const gotowe = () => { przycisk.textContent = 'Skopiowano'; setTimeout(() => { przycisk.textContent = 'Kopiuj'; }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pre.textContent).then(gotowe).catch(() => zaznacz(przycisk, pre));
      } else {
        zaznacz(przycisk, pre);
      }
    });
  }
})();
</script>
</body>
</html>
`;
mkdirSync(join(here, 'strona'), { recursive: true });
writeFileSync(join(here, 'strona', 'index.html'), html);
console.log(`✓ content-calendar.md, harmonogram.csv (${csv.length - 1} wierszy), strona/index.html`);
