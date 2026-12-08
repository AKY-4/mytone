// Jedno miejsce na dane, które trzeba uzupełnić przed publikacją.
// Wartości w nawiasach kwadratowych to placeholdery.
export const site = {
  name: 'Mytome',
  claim: 'Sztuczna inteligencja po ludzku',

  // [domena] – pełny adres strony, bez ukośnika na końcu.
  url: 'https://example.com',

  // [e-mail] – adres kontaktowy pokazywany w stopce i polityce prywatności.
  email: '[e-mail]',

  // [dane firmy] – pełna nazwa, adres, NIP.
  company: '[dane firmy]',
  address: {
    street: '[ulica i numer]',
    postalCode: '[kod pocztowy]',
    city: 'Grodzisk Mazowiecki',
  },
  phone: '[telefon]',

  title: 'Mytome – wdrożenia AI dla małych firm | SI po ludzku',
  description:
    'Sztuczna inteligencja dla MŚP po ludzku. Automatyzacja procesów w firmie: od audytu po wdrożenie. Odciążamy pracowników z powtarzalnych zadań.',

  // Adres, pod który formularz wysyła zgłoszenia (funkcja w functions/api/kontakt.ts).
  formEndpoint: '/api/kontakt',
};

/** Placeholder to wartość w nawiasach kwadratowych, np. "[e-mail]". */
export const isPlaceholder = (value) => /^\[.*\]$/.test(String(value).trim());
