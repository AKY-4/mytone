// Rolka sprzed startu (20.12): AI nie zabiera pracy, tylko nudną robotę.
globalThis.ODCINEK = {
  nazwa: 'p4-ai-zabierze-prace',
  seria: 'Co robimy',
  sceny: [
    { d: 4.2, hook: true, pozaPrzed: 'hmmMaly', poza: 'nieMaly', pozaOd: 1.84, tlo: 1, rekwizyt: 'pytajnik', rekwizytOd: -0.25, rekwizytDo: 1.92, stempelOd: 1.92, podOd: 2.74, startGlosu: 0.1, oddech: 0.4, glosnosc: 1.25, rozmiar: 124, rozmiarPod: 60,
      stempel: 'NIE', tytul: 'AI zabierze Ci *pracę*?', pod: 'Zabierze Ci nudną robotę.',
      glos: 'Ej aj zabierze Ci pracę? Nie! Zabierze Ci nudną robotę.' },
    { d: 4.4, poza: 'tlumaczy', rekwizyt: 'lista', listaTytul: 'Nudna robota', wiersze: [['Przepisywanie', 'AI', 0.8], ['Kopiowanie', 'AI', 2.0], ['Te same maile', 'AI', 3.3]], oddech: 0.5,
      tytul: 'Przepisywanie. Kopiowanie. *Te same maile.*', rozmiar: 88,
      glos: 'Przepisywanie. Kopiowanie. Te same maile.' },
    { d: 4.0, poza: 'tlumaczy', rekwizyt: 'lista', listaTytul: 'Zostaje u ludzi', wiersze: [['Decyzje', 'Ty', 0.9], ['Klienci', 'Ty', 1.6]], radoscOd: 2.5, oddech: 0.5,
      tytul: 'Decyzje i klienci *zostają u ludzi*.', rozmiar: 92,
      glos: 'Decyzje i klienci zostają u ludzi.' },
    { d: 4.4, poza: 'gotowe', tlo: 1, tytul: 'Od 23 grudnia *codziennie o AI*.', pod: 'Obserwuj Mytome, żeby nie przegapić.', podOd: 4.0, rozmiar: 92, oddech: 0.6,
      glos: 'Od dwudziestego trzeciego grudnia codziennie o ej aj. Obserwuj nas, żeby nie przegapić.' },
  ],
};
