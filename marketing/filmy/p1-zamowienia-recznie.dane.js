// Rolka sprzed startu (14.12): zamówienia przepisywane ręcznie. Zastępuje pierwszą wersję „Znowu to samo”.
globalThis.ODCINEK = {
  nazwa: 'p1-zamowienia-recznie',
  seria: 'Co robimy',
  sceny: [
    { d: 4.2, hook: true, pozaPrzed: 'hmmMaly', poza: 'nieMaly', pozaOd: 2.88, tlo: 1, rekwizyt: 'pytajnik', rekwizytOd: -0.25, rekwizytDo: 2.96, stempelOd: 2.96, podOd: 4.0, startGlosu: 0.1, oddech: 0.4, glosnosc: 1.25, rozmiar: 116, rozmiarPod: 60,
      stempel: 'DOŚĆ', tytul: 'Przepisujesz *zamówienia*?', pod: 'AI zrobi to za Ciebie.',
      glos: 'Ręcznie przepisujesz zamówienia z maili? Dość! Ej aj zrobi to za Ciebie.' },
    { d: 3.6, poza: 'tlumaczy', rekwizyt: 'przepisywanie', rekwizytOd: -0.7, oddech: 0.4, tytul: 'Mail. Tabela. *Literówka.* I\u00a0tak w kółko.', rozmiar: 92,
      glos: 'Mail, tabela, literówka. I tak w kółko.' },
    { d: 4.2, poza: 'tlumaczy', rekwizyt: 'gotowyWpis', rekwizytOd: 0.3, radoscOd: 3.9, oddech: 0.4, tytul: 'Nasze narzędzie *wpisuje samo*. Ty\u00a0tylko sprawdzasz.', rozmiar: 88,
      glos: 'Nasze narzędzie czyta maila i wpisuje samo. Ty tylko sprawdzasz.' },
    { d: 4.4, poza: 'gotowe', tlo: 1, tytul: 'Od 23 grudnia *codziennie o AI*.', pod: 'Obserwuj Mytome, żeby nie przegapić.', podOd: 4.0, rozmiar: 92, oddech: 0.6,
      glos: 'Od dwudziestego trzeciego grudnia codziennie o ej aj. Obserwuj nas, żeby nie przegapić.' },
  ],
};
