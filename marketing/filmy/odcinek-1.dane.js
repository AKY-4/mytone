// Scenariusz odcinka 1. Ten sam plik czyta strona z animacją i skrypt eksportu.
// d      – najkrótsza długość sceny w sekundach (wydłuża się sama, jeśli lektor mówi dłużej)
// tytul  – napis na ekranie, *gwiazdki* = wyróżnienie kolorem
// hook   – scena otwierająca: duży napis od pierwszej klatki, robot wskakuje od dołu, mocne uderzenie w dźwięku
// glos   – tekst dla lektora; „ej aj” to fonetyczny zapis „AI”, żeby syntezator przeczytał to poprawnie
globalThis.ODCINEK = {
  nazwa: 'odcinek-1',
  seria: 'AI po ludzku · odc. 1',
  sceny: [
    // Scena 1 to „hook”: pytanie jest na ekranie od pierwszej klatki, lektor zaczyna od razu.
    // stempelOd – chwila, w której lektor mówi „Błąd!” (stempel uderza w ekran); podOd – początek zdania „Zobacz…”.
    // Czasy zmierzone w nagraniu 1.wlasne.wav; po nagraniu tej kwestii od nowa trzeba je zmierzyć jeszcze raz.
    { d: 3.6, hook: true, pozaPrzed: 'hmmMaly', poza: 'nieMaly', pozaOd: 2.2, tlo: 1, rekwizyt: 'pytajnik', rekwizytOd: -0.25, rekwizytDo: 2.28,
      stempel: 'BŁĄD', stempelOd: 2.28, podOd: 3.1, startGlosu: 0.1, oddech: 0.4,
      tytul: 'Myślisz, że AI *myśli*?', pod: 'Zobacz, co robi naprawdę.', rozmiar: 136, rozmiarPod: 60,
      glos: 'Myślisz, że ej aj myśli? Błąd! Zobacz, co robi naprawdę.' },
    { d: 5.0, poza: 'czesc', tytul: 'AI to program, który *uczy się na przykładach*.', rozmiar: 92,
      glos: 'Ej aj, czyli sztuczna inteligencja, to program, który uczy się na przykładach.' },
    { d: 5.4, poza: 'tlumaczy', rekwizyt: 'kroki', tytul: 'Zwykły program robi tylko to, co ktoś mu *wpisał krok po kroku*.', rozmiar: 82,
      glos: 'Zwykły program robi tylko to, co ktoś mu wpisał, krok po kroku.' },
    { d: 5.6, poza: 'tlumaczy', rekwizyt: 'przyklady', radoscOd: 3.5, tytul: 'AI dostaje *przykłady* i samo znajduje regułę.', rozmiar: 88,
      glos: 'Ej aj dostaje przykłady i samo znajduje regułę.' },
    { d: 5.8, poza: 'tlumaczy', rekwizyt: 'faktura', tytul: 'Pokazujesz mu faktury. W kolejnej samo znajdzie *kwotę* i *termin*.', rozmiar: 82,
      glos: 'Pokazujesz mu faktury. W kolejnej samo znajdzie kwotę i termin.' },
    { d: 5.0, poza: 'gotowe', tlo: 1, etykieta: 'Zapamiętaj', tytul: 'AI *nie myśli* jak człowiek. *Rozpoznaje wzorce*.', rozmiar: 88,
      glos: 'Zapamiętaj. Ej aj nie myśli jak człowiek. Rozpoznaje wzorce.' },
    { d: 4.4, poza: 'czesc', tlo: 1, etykieta: 'W następnym odcinku', tytul: 'Czym AI różni się od *zwykłego programu*?', pod: 'Obserwuj Mytome.', rozmiar: 80,
      glos: 'W następnym odcinku: czym ej aj różni się od zwykłego programu? Obserwuj nas, żeby go nie przegapić.' },
  ],
};
