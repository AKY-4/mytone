import type { APIRoute } from 'astro';
import { site as config } from '../../site.config.mjs';
import { visibleArticles } from '../lib/wpisy';

export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;
  // Artykuły pojawiają się tu w dniu swojej publikacji, tak samo jak na stronie.
  const articleList =
    visibleArticles.length > 0
      ? `\n## Artykuły\n\n${visibleArticles.map((article) => `- [${article.title}](${link(article.href)}): ${article.description}`).join('\n')}\n`
      : '';

  const body = `# Mytome

> Mytome wdraża proste rozwiązania sztucznej inteligencji (SI, AI) dla małych i średnich firm w Polsce. Claim: „${config.claim}”.

Mytome pracuje z firmami spoza branży IT (model B2B, rynek polski). Zaczyna od audytu, a potem wdraża usprawnienia, które zwalniają pracowników z nudnych, powtarzalnych zadań. Sztuczna inteligencja wyręcza pracowników, nie zastępuje ich.

## W czym pomaga

Mytome buduje narzędzia AI indywidualnie, pod jedną firmę i jej sposób pracy. Nie sprzedaje gotowych programów. Narzędzia przejmują między innymi:

- zamówienia i zapytania z maila,
- faktury i dokumenty,
- oferty i wyceny,
- powtarzające się pytania klientów,
- raporty.

AI może działać w chmurze albo lokalnie, na serwerze w firmie klienta. O tym, dokąd trafiają dane, decyduje klient.

## Jak działa

- Klient wie, co chce zmienić: Mytome to wdraża.
- Klient nie ma pomysłu: Mytome robi audyt, znajduje i wdraża rozwiązanie.

## Dlaczego Mytome

- Indywidualne podejście: praca zaczyna się od rozmowy z osobami, które daną pracę wykonują.
- Lokalne wsparcie: firma działa z Grodziska Mazowieckiego.
- Polskie rozwiązania dla polskich firm: narzędzie, umowa i wsparcie po polsku.
- Wsparcie po wdrożeniu: poprawki i dostrajanie narzędzia w trakcie używania.

## Strony

- [Strona główna](${link('/')}): oferta i formularz kontaktowy
- [Kontakt](${link('/#kontakt')}): formularz kontaktowy
- [Polityka prywatności](${link('/polityka-prywatnosci/')}): przetwarzanie danych z formularza
${articleList}`;

  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
