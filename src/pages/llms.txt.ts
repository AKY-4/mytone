import type { APIRoute } from 'astro';
import { site as config } from '../../site.config.mjs';

export const GET: APIRoute = ({ site }) => {
  const link = (path: string) => new URL(path, site).href;

  const body = `# Mytome

> Mytome wdraża proste rozwiązania sztucznej inteligencji (SI, AI) dla małych i średnich firm w Polsce. Claim: „${config.claim}”.

Mytome pracuje z firmami spoza branży IT (model B2B, rynek polski). Zaczyna od audytu, a potem wdraża usprawnienia, które zwalniają pracowników z nudnych, powtarzalnych zadań. Sztuczna inteligencja wyręcza pracowników, nie zastępuje ich.

## W czym pomaga

- Wpisywanie danych: dokumenty i zamówienia same trafiają tam, gdzie trzeba.
- Research: zebranie potrzebnych informacji.
- Pozyskiwanie leadów: lista nowych kontaktów.
- Podstawowe rozmowy z klientami: odpowiedzi na proste pytania.

## Jak działa

- Klient wie, co chce zmienić: Mytome to wdraża.
- Klient nie ma pomysłu: Mytome robi audyt, znajduje i wdraża rozwiązanie.

## Dlaczego Mytome

- Indywidualne podejście
- Lokalne wsparcie
- Polskie rozwiązania dla polskich firm
- Wsparcie po wdrożeniu

## Strony

- [Strona główna](${link('/')}): oferta i formularz kontaktowy
- [Kontakt](${link('/#kontakt')}): formularz kontaktowy
- [Polityka prywatności](${link('/polityka-prywatnosci/')}): przetwarzanie danych z formularza
`;

  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
