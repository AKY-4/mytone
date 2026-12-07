import { defineConfig } from 'astro/config';
import { site } from './site.config.mjs';

export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'always',
  build: {
    // Cały CSS trafia do <head>, więc nie ma blokującego żądania o arkusz.
    inlineStylesheets: 'always',
  },
  // Strona nie pokazuje kodu, a domyślne kolorowanie składni kłóci się z CSP.
  markdown: { syntaxHighlight: false },
  security: {
    // Astro dopisuje do każdej strony <meta> z CSP i skrótami własnych skryptów i stylów.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
});
