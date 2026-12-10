// Rolka na 22.12: zapowiedź startu serii następnego dnia.
globalThis.ODCINEK = {
  nazwa: 'p5-jutro-start',
  seria: 'Już jutro',
  sceny: [
    { d: 4.6, hook: true, pozaPrzed: 'hmmMaly', poza: 'nieMaly', pozaOd: 2.48, tlo: 1, rekwizyt: 'pytajnik', rekwizytOd: -0.25, rekwizytDo: 2.56, stempelOd: 2.56, podOd: 3.82, startGlosu: 0.1, oddech: 0.4, glosnosc: 1.25, rozmiar: 124, rozmiarPod: 60,
      stempel: 'KONIEC', tytul: 'AI to *czarna magia*?', pod: 'Od jutra tłumaczymy po ludzku.',
      glos: 'Ej aj to dla Ciebie czarna magia? Koniec z tym! Od jutra tłumaczymy po ludzku.' },
    { d: 4.0, poza: 'tlumaczy', rekwizyt: 'kartka', kartka: 23, oddech: 0.5, tytul: 'Od 23 grudnia *dwie rolki dziennie*.', rozmiar: 92,
      glos: 'Od dwudziestego trzeciego grudnia dwie rolki dziennie.' },
    { d: 4.4, poza: 'tlumaczy', rekwizyt: 'lista', listaTytul: 'Codziennie', wiersze: [['AI od zera', 'rano', 0.7], ['AI w firmie', 'wieczór', 3.3]], oddech: 0.5,
      tytul: 'Rano: *AI od zera*. Wieczorem: *AI w Twojej firmie*.', rozmiar: 88,
      glos: 'Rano: ej aj od zera. Wieczorem: ej aj w Twojej firmie.' },
    { d: 4.0, poza: 'gotowe', tlo: 1, tytul: 'Obserwuj *teraz*.', pod: 'Start już jutro.', podOd: 1.9, rozmiar: 112, rozmiarPod: 56, oddech: 0.6,
      glos: 'Obserwuj nas teraz. Start już jutro!' },
  ],
};
