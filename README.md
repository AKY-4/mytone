# Mytome – strona one page

Statyczna strona w Astro. Jedyny JavaScript to skrypt formularza kontaktowego.

## Uruchomienie

```bash
npm install
npm run dev          # podgląd przy pracy (bez wysyłki formularza)
npm run build        # gotowa strona w dist/
npm run preview:cf   # dist/ + działający formularz, http://localhost:8788
```

Żeby formularz działał lokalnie, skopiuj `.dev.vars.example` jako `.dev.vars`.
W trybie testowym e-mail nie wychodzi, a zgłoszenie pojawia się w terminalu.

## Do uzupełnienia przed publikacją

Wszystko w jednym pliku: `site.config.mjs`.

- `url` – [domena]
- `email` – [e-mail]
- `company`, `address`, `phone` – [dane firmy]

Poza tym:

- `src/pages/polityka-prywatnosci.astro` – placeholdery w nawiasach kwadratowych. To szablon, daj go do sprawdzenia prawnikowi.
- `public/og.png` i favicony – po zmianie logo lub hasła wygeneruj ponownie: `npm run assets`.

## Wdrożenie na Cloudflare Pages

1. Podłącz repozytorium. Polecenie budowania: `npm run build`, katalog: `dist`.
2. W ustawieniach projektu dodaj zmienne:
   - `RESEND_API_KEY` (sekret) – klucz z resend.com,
   - `MAIL_TO` – adres, na który mają trafiać zgłoszenia,
   - `MAIL_FROM` – nadawca ze zweryfikowanej w Resend domeny, np. `Mytome <formularz@twojadomena.pl>`.
3. Zalecane: utwórz przestrzeń KV i podepnij ją jako `RATE_LIMIT` (instrukcja w `wrangler.toml`). Bez niej limit wysyłek działa tylko w pamięci pojedynczej instancji.

Sama strona (katalog `dist/`) działa też na Netlify i Vercel. Formularz wymaga wtedy przeniesienia funkcji `functions/api/kontakt.ts` na funkcje danego hostingu. Plik `public/_headers` czytają Cloudflare Pages i Netlify; na Vercel nagłówki ustawia się w `vercel.json`.

## Formularz

- Bez JS: zwykły formularz na jednej stronie, po wysłaniu przekierowanie na `/dziekujemy/`.
- Z JS: trzy kroki, walidacja przy każdym kroku, ekran „Dziękujemy” bez przeładowania.
- Ochrona przed spamem: ukryte pole-pułapka, odrzucanie zgłoszeń wysłanych szybciej niż w 2 sekundy, limit 5 zgłoszeń na 10 minut z jednego adresu IP, kontrola źródła żądania.

## Struktura

```
site.config.mjs            dane firmy, domena, title i description
src/pages/index.astro      strona główna (treści sekcji)
src/components/            logo, ikony, formularz
src/styles/global.css      kolory, typografia, układ
functions/api/kontakt.ts   odbiór zgłoszeń (Cloudflare Pages Function)
scripts/                   generowanie faviconów i obrazka OG
```
