// Składa dist/index.html w jeden plik mytome-strona.html do podglądu i wysyłania mailem.
// Czcionki i favicon są osadzone, a wysyłka formularzy jest tylko udawana (plik nie ma serwera).
// Podstrony /wpisy/ są dołączone jako nakładki otwierane linkami.
// Użycie: npm run build && npm run standalone
import { readFile, readdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
let html = await readFile(new URL('dist/index.html', root), 'utf8');

const fonts = new Map();
for (const [, name] of html.matchAll(/url\(\/fonts\/([\w.-]+\.woff2)\)/g)) {
  if (!fonts.has(name)) fonts.set(name, (await readFile(new URL(`public/fonts/${name}`, root))).toString('base64'));
}
if (fonts.size < 3) throw new Error(`Znaleziono tylko ${fonts.size} czcionek w dist/index.html.`);
html = html.replace(/url\(\/fonts\/([\w.-]+\.woff2)\)/g, (_, name) => `url(data:font/woff2;base64,${fonts.get(name)})`);

// Rzeczy, które w pojedynczym pliku nie mają sensu albo by go zepsuły.
html = html
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(/<meta http-equiv="content-security-policy"[^>]*>/gi, '')
  .replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>/g, '')
  .replace(/<link rel="icon"[^>]*\.png"[^>]*>/g, '');

const favicon = (await readFile(new URL('public/favicon.svg', root))).toString('base64');
html = html.replace('href="/favicon.svg"', `href="data:image/svg+xml;base64,${favicon}"`);

// Podstrony /wpisy/ to osobne pliki, więc w podglądzie trafiają do tego samego pliku jako nakładki:
// link „Czytaj artykuł” otwiera nakładkę, a „Wróć” ją zamyka. Robi to skrypt na końcu pliku, bo podgląd
// w aplikacji działa w ramce, w której zwykłe linki z „#” nie przewijają ani nie otwierają niczego.
const subpages = [];
const main = (page) => page.match(/<main id="tresc">([\s\S]*)<\/main>/)?.[1];
const listPage = await readFile(new URL('dist/wpisy/index.html', root), 'utf8').catch(() => null);
if (listPage) subpages.push(['wpis-lista', main(listPage)]);
for (const entry of await readdir(new URL('dist/wpisy/', root), { withFileTypes: true }).catch(() => [])) {
  if (!entry.isDirectory()) continue;
  subpages.push([`wpis-${entry.name}`, main(await readFile(new URL(`dist/wpisy/${entry.name}/index.html`, root), 'utf8'))]);
}
const overlays = subpages
  .filter(([, content]) => content)
  .map(
    ([id, content]) =>
      `<div class="sub" id="${id}"><p class="sub__bar"><a href="#wpisy">← Wróć na stronę główną</a></p>${content.replace(/\sid="(cta-h|wiecej-h)"/g, '').replace(/\saria-labelledby="(cta-h|wiecej-h)"/g, '')}</div>`,
  )
  .join('');
const overlayCss = `<style>.sub{display:none}.sub:target,.sub.is-open{display:block;position:fixed;inset:0;z-index:50;overflow:auto;background:var(--kreda)}.sub__bar{position:sticky;top:0;z-index:1;margin:0;padding:.75rem 1.25rem;background:var(--grafit);color:var(--kreda);font-weight:600}</style>`;
if (!html.includes('</body>')) throw new Error('Brak </body> w dist/index.html.');
html = html
  .replace('</body>', `${overlays}</body>`)
  .replace('</head>', `${overlayCss}</head>`)
  .replace(/href="\/wpisy\/([\w-]+)\/"/g, 'href="#wpis-$1"')
  .replace(/href="\/wpisy\/"/g, 'href="#wpis-lista"')
  .replace(/href="\/#kontakt"/g, 'href="#kontakt"')
  .replace(/href="\/"/g, 'href="#"');

// Grafiki wpisów: jedna średnia wersja każdej, osadzona w pliku (bez srcset).
const pictures = new Map();
for (const [tag] of html.matchAll(/<img\b[^>]*\bsrc="\/_astro\/[^"]+"[^>]*>/g)) {
  const src = tag.match(/\bsrc="([^"]+)"/)[1];
  const medium = tag.match(/\bsrcset="[^"]*?(\/_astro\/[^\s"]+) 540w/)?.[1] ?? src;
  const type = medium.endsWith('.webp') ? 'image/webp' : medium.endsWith('.png') ? 'image/png' : 'image/jpeg';
  const data = (await readFile(new URL(`dist${medium}`, root))).toString('base64');
  pictures.set(
    tag,
    tag
      .replace(/\ssrcset="[^"]*"/, '')
      .replace(/\ssizes="[^"]*"/, '')
      .replace(`src="${src}"`, `src="data:${type};base64,${data}"`),
  );
}
for (const [from, to] of pictures) html = html.split(from).join(to);

// Podgląd nie ma serwera, więc zgłoszenie z formularza kończy się udawanym sukcesem.
const shim = `<script>(()=>{const real=window.fetch;window.fetch=(url,options)=>String(url).includes('/api/kontakt')?new Promise((done)=>setTimeout(()=>done(new Response('{"ok":true}',{status:200,headers:{'content-type':'application/json'}})),500)):real(url,options);})();</script>`;
// Linki wewnątrz pliku (#kontakt, #wpis-…) obsługuje skrypt: otwiera nakładkę artykułu albo przewija stronę.
const links = `<script>document.addEventListener('click',(event)=>{const link=event.target instanceof Element&&event.target.closest('a[href^="#"]');if(!link)return;event.preventDefault();const id=decodeURIComponent(link.getAttribute('href').slice(1));const target=id?document.getElementById(id):null;const sub=target&&target.closest('.sub');for(const open of document.querySelectorAll('.sub.is-open'))if(open!==sub)open.classList.remove('is-open');if(sub){sub.classList.add('is-open');if(target===sub)sub.scrollTop=0;else target.scrollIntoView();}else if(target){target.scrollIntoView();}else{window.scrollTo(0,0);}});</script>`;
if (!html.includes('</head>')) throw new Error('Brak </head> w dist/index.html.');
html = html.replace('</head>', `${shim}</head>`).replace('</body>', `${links}</body>`);

await writeFile(new URL('mytome-strona.html', root), html);
console.log(`mytome-strona.html: ${Math.round(html.length / 1024)} kB`);
