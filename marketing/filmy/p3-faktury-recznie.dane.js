// Rolka sprzed startu (18.12): faktury wklepywane ręcznie.
globalThis.ODCINEK = {
  nazwa: 'p3-faktury-recznie',
  seria: 'Co robimy',
  sceny: [
    { d: 4.2, hook: true, pozaPrzed: 'hmmMaly', poza: 'nieMaly', pozaOd: 2.62, tlo: 1, rekwizyt: 'pytajnik', rekwizytOd: -0.25, rekwizytDo: 2.7, stempelOd: 2.7, podOd: 3.58, startGlosu: 0.1, oddech: 0.4, glosnosc: 1.25, rozmiar: 124, rozmiarPod: 60,
      stempel: 'PO CO?', tytul: 'Faktury *ręcznie*?', pod: 'Jest na to sposób.',
      glos: 'Nadal wklepujesz faktury ręcznie? Po co? Jest na to sposób.' },
    { d: 3.8, poza: 'hmm', rekwizyt: 'zegar', oddech: 0.5, tytul: 'Kwota. Termin. Numer. *Znak po znaku.*', rozmiar: 92,
      glos: 'Kwota, termin, numer. Znak po znaku.' },
    { d: 4.6, poza: 'tlumaczy', rekwizyt: 'faktura', rekwizytOd: -0.5, radoscOd: 3.0, oddech: 0.5, tytul: 'AI *znajduje je sama*. Ty tylko sprawdzasz.', rozmiar: 88,
      glos: 'Ej aj znajduje je sama. Ty tylko sprawdzasz.' },
    { d: 4.4, poza: 'gotowe', tlo: 1, tytul: 'Od 23 grudnia *codziennie o AI*.', pod: 'Obserwuj Mytome, żeby nie przegapić.', podOd: 4.0, rozmiar: 92, oddech: 0.6,
      glos: 'Od dwudziestego trzeciego grudnia codziennie o ej aj. Obserwuj nas, żeby nie przegapić.' },
  ],
};
