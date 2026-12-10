# Plan kampanii w mediach społecznościowych – Mytome

Wersja 5, stan na 9 grudnia 2026. Pierwsze publikacje 13 grudnia, najmocniejsze uderzenie 23 grudnia – 3 stycznia: codziennie dwie rolki, jedna edukacyjna dla osób, które nigdy nie używały AI, i jedna o wdrożeniach AI w firmach.

**Stan na 9 grudnia: produkcja fazy uderzenia (23 grudnia – 3 stycznia) jest wstrzymana.** Na razie pracujemy tylko na pięciu rolkach i pięciu grafikach na 13–22 grudnia, które są gotowe. Rolki E0–E11 i R0–R11 zostają w planie jako scenariusze, ale nie nagrywamy ich ani nie montujemy, dopóki nie zapadnie decyzja. Kredyty lektora (zostało 6055) czekają na tę decyzję.

To propozycja do zatwierdzenia: nic z tego planu nie jest jeszcze wyprodukowane ani zaplanowane w żadnym narzędziu (poza ośmioma istniejącymi grafikami, pięcioma rolkami i pięcioma grafikami sprzed startu oraz plikiem odcinka 1). Dat w `posty.json` i w kalendarzu jeszcze nie zmieniałem.

Zasada planu: **od 24 grudnia każda publikacja prowadzi do artykułu na stronie**. W fazie uderzenia jeden artykuł dostaje dwa dni: cztery rolki i dwie grafiki. Publikacje sprzed 23 grudnia zbierają obserwujących, a 23 grudnia otwiera uderzenie dwiema rolkami, które jeszcze nie mają artykułu.

## Najpierw: co wymaga Twojej decyzji

1. **Dni 13–22 grudnia.** Jest gotowych pięć rolek i pięć grafik z krzykliwym hookiem, po jednej publikacji dziennie od niedzieli 13 grudnia. Czekają na Waszą akceptację, przede wszystkim na odsłuch lektora. Do wyboru zostaje rolka nagrana przez Was telefonem.
2. **Godziny.** Przyjąłem 9:00 (rolka edukacyjna), 13:00 (grafika), 19:00 (rolka „Co robimy”). W święta ludzie przeglądają telefon rano i wieczorem.
3. **Faza po 4 stycznia.** Na 12 dni uderzenia zużywamy wszystkie pięć artykułów. Żeby potem co drugi dzień wychodziła rolka powiązana z artykułem, potrzebne są nowe artykuły: proponuję cztery, po jednym na tydzień, do 31 stycznia (sekcja 5).
4. **Adres strony i codzienne budowanie.** W `site.config.mjs` wciąż jest `https://example.com`. Domena musi działać przed 23 grudnia. Artykuł pojawia się na stronie dopiero przy zbudowaniu strony w dniu publikacji, a te dni wypadają w święta (24, 26, 28, 30 grudnia, 1 stycznia). Trzeba ustawić automatyczne budowanie raz dziennie.
5. **Robot w rolkach „Co robimy”.** Wszystkie rolki sprzed startu są z robotem i stemplem. Do decyzji, czy rolki R w fazie uderzenia robimy tak samo, czy zgodnie z wcześniejszą propozycją bez robota („ekran pracy”), żeby widz odróżniał „lekcję” od „oferty”.
6. **Seria z robotem.** Do potwierdzenia: imię robota, lista dwunastu odcinków (E0–E11) i ocena głosu Oscar w rolce P1. Ocena głosu jest potrzebna najwcześniej, bo od niej zależą wszystkie kolejne nagrania.
7. **LinkedIn.** Proponuję tam jedną publikację dziennie (rolkę „Co robimy”), a pełne trzy dziennie tylko na Instagramie i Facebooku.
8. **Sformułowania.** Scenariusze używają zdań z artykułów. Nadal czekają na potwierdzenie właścicieli: „bez własnego sprzętu”, „Dane nie opuszczają firmy”, „Nie sprzedajemy gotowych programów”.

---

## 1. Kampania w skrócie

- **Nazwa:** „AI po ludzku”
- **Jednym zdaniem:** w święta, kiedy ludzie mają czas na telefon, codziennie pokazujemy, co AI potrafi w zwykłej firmie i jak Mytome to wdraża, a każda publikacja odsyła do artykułu na stronie.
- **Cel główny:** 5 zgłoszeń od firm (formularz „Jaki problem mamy rozwiązać?” albo wiadomość prywatna) do 31 stycznia 2027.
- **Cele dodatkowe:** ruch z mediów społecznościowych na artykuły, rozpoznawalność robota i serii, pierwsi obserwujący.

Liczby w celach to hipotezy na start, bo profile nie mają historii. Zgłoszeń należy się spodziewać raczej po 4 stycznia, kiedy firmy wracają do pracy, niż w same święta. Faza uderzenia buduje zasięg i rozpoznawalność, faza po 4 stycznia zbiera zgłoszenia.

## 2. Odbiorcy

**Główna grupa.** Właściciel albo osoba zarządzająca w małej lub średniej firmie (hurtownia, biuro rachunkowe, firma usługowa, mała produkcja), Grodzisk Mazowiecki i okolice. Widzi, że zespół traci godziny na przepisywanie i kopiowanie. O AI słyszał, ale nie wie, od czego zacząć i czy to dla firmy jego wielkości.

**Druga grupa.** Pracownicy biur, którzy tę powtarzalną pracę wykonują. Nie kupują, ale oglądają rolki edukacyjne i podsyłają je szefowi.

**Obawy, na które odpowiadamy:** „to dla dużych firm”, „dokąd trafią nasze dane”, „AI zastąpi moich ludzi”, „nie mam czasu się tego uczyć”.

**Założenie do potwierdzenia:** zasięg lokalny (zachodnie Mazowsze).

## 3. Przekaz

**Zdanie główne:** AI ma wyręczać ludzi z powtarzalnej pracy, a nie ich zastępować. Zaczyna się od jednego zadania.

| Przekaz | Na co odpowiada | Czym go popieramy |
|---|---|---|
| Zaczynamy od jednego procesu | „to dla dużych firm” | artykuły „5 zadań”, „Jak zacząć” |
| Narzędzie pasuje do firmy, a nie firma do narzędzia | „wystarczy gotowy program” | artykuł „3 mity” |
| Człowiek sprawdza i decyduje | „AI zastąpi moich ludzi” | artykuły „5 zadań”, „3 mity” |
| Ty decydujesz, dokąd trafiają dane | obawa o dane | artykuł „Chmura czy lokalnie” |
| Mówimy wprost, kiedy AI nie jest potrzebne | nieufność wobec sprzedawców | artykuł „Test trzech pytań” |

**Czego brakuje:** dowodów (opinii, wyników, przykładów wdrożeń). Dopóki ich nie ma, nie podajemy liczb ani obietnic oszczędności.

**Dwa typy treści:**

- **Typ 1 – „Co robimy” (główny).** Rolki i grafiki o wdrożeniach AI w firmach: co Mytome buduje i jak pracuje. Konkretny problem, konkretne narzędzie, wezwanie „Opisz jeden problem”.
- **Typ 2 – „AI po ludzku” (edukacja).** Rolki z robotem dla osób, które nigdy nie używały AI: uczą korzystania z niej od podstaw. Bez sprzedawania. Mytome pojawia się jako autor serii i w opisie z linkiem do artykułu.

**Motyw na przełom roku:** „mniej przepisywania w nowym roku”. Wraca w życzeniach (23.12), w rolce sylwestrowej (31.12) i w finale (3.01).

## 4. Kanały

| Kanał | Co publikujemy | Jak linkujemy do artykułu |
|---|---|---|
| Instagram | wszystko: 2 rolki i grafika dziennie w fazie uderzenia | link w bio + relacja z naklejką linku przy każdym nowym artykule |
| Facebook | to samo co na Instagramie | link w pierwszym komentarzu |
| LinkedIn | jedna publikacja dziennie: rolka „Co robimy” | link w pierwszym komentarzu |
| Strona (artykuły) | cel każdego posta | – |

Wszystkie publikacje z 23 grudnia – 3 stycznia trzeba ustawić z wyprzedzeniem w narzędziu do planowania (Meta Business Suite robi to bezpłatnie dla Instagrama i Facebooka, LinkedIn ma własne planowanie). Nikt nie powinien wrzucać niczego ręcznie przy wigilijnym stole.

## 5. Kalendarz

Symbole: **S** – istniejąca grafika, **N** – nowa grafika, **G** i **P** – grafiki i rolki sprzed startu, **E** – rolka edukacyjna dla początkujących (typ 2), **R** – rolka „Co robimy” o wdrożeniach AI w firmach (typ 1), **Z** – zwiastun.

### Przed startem: 13–22 grudnia (jedna publikacja dziennie, 13:00)

Cel tych dni: zebrać pierwszych obserwujących, żeby 23 grudnia rolki miały do kogo trafić. Pięć rolek i pięć grafik na zmianę, każda z krzykliwym hookiem: pytanie, czerwony stempel i jedno zdanie odpowiedzi. Artykułów jeszcze nie ma na stronie, więc te publikacje prowadzą do profilu („Obserwuj”) i, kiedy domena już działa, do strony głównej.

| Data | Publikacja | Hook | Stan |
|---|---|---|---|
| nd. 13.12 | **G1** grafika | Kopiuj. Wklej. Kopiuj. Wklej. → **STOP** | gotowa |
| pon. 14.12 | **P1** rolka „Zamówienia ręcznie?” | Ręcznie przepisujesz zamówienia z maili? → **DOŚĆ** | gotowa |
| wt. 15.12 | **G2** grafika | Nie znasz się na AI? → **I DOBRZE** | gotowa |
| śr. 16.12 | **P2** rolka „AI tylko dla korporacji?” | AI tylko dla korporacji? → **BZDURA** | gotowa |
| czw. 17.12 | **G3** grafika z pytaniem | Co kradnie czas Twojemu zespołowi? | gotowa |
| pt. 18.12 | **P3** rolka „Faktury ręcznie?” | Nadal wklepujesz faktury ręcznie? → **PO CO?** | gotowa |
| sob. 19.12 | **G4** grafika | „U nas AI nie zadziała.” → **SPRAWDŹ** | gotowa |
| nd. 20.12 | **P4** rolka „AI zabierze Ci pracę?” | AI zabierze Ci pracę? → **NIE** | gotowa |
| pon. 21.12 | **G5** grafika | 12 dni. 24 rolki o AI. → **OD 23.12** | gotowa |
| wt. 22.12 | **P5** rolka „Start jutro” | AI to dla Ciebie czarna magia? → **KONIEC** | gotowa |

Poza tą dziesiątką zostają dwie publikacje do wyboru: istniejąca grafika **S1** „Cześć, tu Mytome” jako pierwszy, przypięty post na profilu (sob. 12.12) i rolka „Kto za tym stoi”, którą nagrywacie telefonem (scenariusz niżej). Wszystkie rolki i grafiki z tabeli czekają na Waszą akceptację.

### Uderzenie: 23 grudnia – 3 stycznia (2 rolki i grafika dziennie)

| Data | 9:00 – rolka edukacyjna (typ 2) | 13:00 – grafika | 19:00 – rolka „Co robimy” (typ 1) | Artykuł |
|---|---|---|---|---|
| śr. 23.12 | **E0** Twoja pierwsza rozmowa z AI | **S4** Życzenia: mniej przepisywania w nowym roku | **R0** Co to znaczy wdrożyć AI w firmie? | – (otwarcie, artykuły od jutra) |
| czw. 24.12 | **E1** Co to właściwie jest AI? | **S2** 5 zadań (zapowiedź) | **R1** Kto u Ciebie przepisuje zamówienia? | **5 zadań** (start) |
| pt. 25.12 | **E2** Czym AI różni się od zwykłego programu? | **N1** Dziś / z narzędziem | **R2** Oferta: szkic zamiast pustej strony | 5 zadań |
| sob. 26.12 | **E3** Co się dzieje z tym, co wpisujesz w czat AI? | **S3** Chmura albo lokalnie (zapowiedź) | **R3** Dokąd trafią dane Twojej firmy? | **Chmura czy lokalnie** (start) |
| nd. 27.12 | **E4** Czego nie wklejać do czatu AI? | **N2** Zanim zbudujemy narzędzie, pytamy o dane | **R4** Jedna firma, dwa narzędzia | Chmura czy lokalnie |
| pon. 28.12 | **E5** W czym AI jest dobre, a w czym słabe? | **S5** Test trzech pytań (zapowiedź) | **R5** Test trzech pytań w 20 sekund | **Test trzech pytań** (start) |
| wt. 29.12 | **E6** Czy AI przeczyta zdjęcie dokumentu? | **N3** Trzy razy „tak”? Opisz nam to zadanie | **R6** Kiedy mówimy: tu nie potrzeba AI | Test trzech pytań |
| śr. 30.12 | **E7** Jak napisać polecenie dla AI? | **S6** Dwie drogi współpracy (zapowiedź) | **R7** Nie wiesz, od czego zacząć? | **Jak zacząć** (start) |
| czw. 31.12 | **E8** Odpowiedź nie pasuje? Popraw ją | **N4** Pierwsza rozmowa: co przygotować | **R8** Postanowienie na nowy rok | Jak zacząć |
| pt. 1.01 | **E9** Czy AI się myli? | **S7** 3 mity (zapowiedź) | **R9** „AI zastąpi moich ludzi” | **3 mity** (start) |
| sob. 2.01 | **E10** Czy AI to lepsza wyszukiwarka? | **N5** Czynności, nie stanowiska | **R10** Wystarczy gotowy program? | 3 mity |
| nd. 3.01 | **E11** Dziesięć odcinków w pół minuty | **S8** Opisz jeden problem | **R11** Jedno pole, jedno zdanie | wszystkie |

Razem w 12 dni: 24 rolki (12 edukacyjnych, 12 „Co robimy”) i 12 grafik. Od 13 grudnia do 3 stycznia: 29 rolek i 17 grafik.

### Po uderzeniu: 4–31 stycznia (na zmianę rolka i grafika, 12:00)

Rolka wypada w dni parzyste (4, 6, 8… 30 stycznia), grafika w nieparzyste (5, 7, 9… 31 stycznia). Razem 14 rolek i 14 grafik. Każdy tydzień ma jeden nowy artykuł, który rozwija jedno z zadań z tekstu „5 zadań”.

| Tydzień | Nowy artykuł (do napisania) | Rolki | Grafiki |
|---|---|---|---|
| 4–10.01 | Oferty i wyceny: szkic zamiast pustej strony | 4: dwie „Co robimy”, dwie edukacyjne (m.in. „Daj AI przykład, a napisze po Twojemu”) | 3: zapowiedź artykułu + dwie „Co robimy” |
| 11–17.01 | Faktury i dokumenty: co odczyta AI | 3: dwie „Co robimy”, jedna edukacyjna („Długi dokument w trzech zdaniach”) | 4: zapowiedź + trzy „Co robimy” |
| 18–24.01 | Te same pytania klientów, gotowe odpowiedzi | 4: dwie „Co robimy”, dwie edukacyjne (m.in. temat wybrany z komentarzy pod E11) | 3: zapowiedź + dwie „Co robimy” |
| 25–31.01 | Kiedy wystarczy uprościć proces | 3: dwie „Co robimy”, jedna edukacyjna („Kiedy nie używać AI”) | 4: zapowiedź + trzy „Co robimy” |

Scenariusze tej fazy rozpiszę tak samo dokładnie jak poniższe, kiedy powstaną artykuły. Pierwsze demo albo wdrożenie od razu zastępuje jedną z grafik „Co robimy”.

### Nowe daty istniejących wpisów

Artykuł pojawia się na stronie w dniu swojego wpisu.

| Wpis | Było | Będzie |
|---|---|---|
| 1 – Cześć, tu Mytome | 10.12 | 12.12 (do wyboru) |
| 2 – 5 zadań | 15.12 | 24.12 |
| 3 – Chmura czy lokalnie | 17.12 | 26.12 |
| 4 – Życzenia | 22.12 | 23.12 |
| 5 – Test trzech pytań | 7.01 | 28.12 |
| 6 – Dwie drogi współpracy | 12.01 | 30.12 |
| 7 – 3 mity | 14.01 | 1.01 |
| 8 – Opisz jeden problem | 19.01 | 3.01 |

### Harmonogram produkcji

Publikacje sprzed startu są gotowe i czekają na akceptację. Wszystko na 23 grudnia – 3 stycznia ma być gotowe, zaakceptowane i zaplanowane do wtorku 22 grudnia.

| Termin | Co |
|---|---|
| do 10.12 | Twoje decyzje z początku dokumentu, w tym ocena głosu Oscar |
| do 12.12 | Wasza akceptacja pięciu rolek i pięciu grafik sprzed startu, ustawienie ich w narzędziu do planowania |
| 11–15.12 | otwarcie (E0, R0), pakiet „5 zadań” i „Chmura” (E2–E4, R1–R4, N1, N2) → akceptacja 15–16.12 |
| 15–18.12 | pakiety „Test”, „Jak zacząć”, „3 mity” i finał (E5–E11, R5–R11, N3–N5) → akceptacja 18–19.12 |
| 19–22.12 | poprawki, opisy w trzech wersjach, ustawienie publikacji w narzędziu, domena, automatyczne budowanie strony |
| 22.12–3.01 | cztery nowe artykuły i scenariusze na styczeń |

## 6. Co dokładnie ma być na rolkach i grafikach

### Wspólne zasady

**Rolki (oba typy):** pion 1080×1920, 15–25 sekund, lektor Oscar i napisy na ekranie (większość osób ogląda bez dźwięku). Przy dwóch rolkach dziennie krótsze filmy działają lepiej, a limit lektora inaczej by nie wystarczył. Jedna myśl na scenę. Napisy nie wchodzą w górne 250 px ani dolne 420 px, bo tam aplikacje pokazują swoje przyciski. Kolory i kroje jak na stronie: grafit, kreda, mięta, Oxanium i Nunito. W tabelach *gwiazdki* oznaczają słowa wyróżnione kolorem.

**Rolki typu 1 – „Co robimy”:** bez robota. Na ekranie „ekran pracy”: uproszczone okno poczty, tabela, dokument, przycisk. Ciemne tło (grafit). W lewym górnym rogu etykieta „Co robimy”. Każda oprócz finałowej kończy się tą samą planszą.

**Plansza końcowa typu 1** (ok. 4 s): kredowe tło, logo Mytome, pytanie „Jaki problem mamy *rozwiązać*?”, pod nim pole wpisywania z przykładem dobranym do tematu rolki (jak na grafice 08), na dole adres artykułu. Lektor nagrany raz i używany we wszystkich rolkach: „Opisz nam jeden problem. Powiemy uczciwie, czy da się z nim coś zrobić.”

**Rolki typu 2 – „AI po ludzku”:** robot-przewodnik, ten sam silnik co w odcinku 1. Sześć scen: pytanie, trzy sceny wyjaśnienia, „Zapamiętaj”, zapowiedź następnego odcinka. Na ekranie nie ma oferty. Artykuł jest w opisie: „Więcej w artykule: [tytuł]”.

**Nowe grafiki:** kwadrat 1080×1080 z tego samego generatora co dotychczasowe. Grafiki typu 1 mają etykietę „Co robimy”, żeby odróżnić je od zapowiedzi artykułów.

**Opisy pod postami:** 2–4 zdania w głosie strony, na końcu jedno wezwanie. Typ 1: „Opisz nam jeden problem” + link do artykułu. Typ 2: pytanie do widza + link do artykułu. Pełne opisy w wersjach na Instagram, Facebook i LinkedIn napiszę przy produkcji.

---

### Przed startem

Wszystkie rolki tej fazy mają ten sam początek co rolka z rozmowy o filmach: pytanie widać od pierwszej klatki, lektor je wykrzykuje, w odpowiedź uderza czerwony stempel, robot kręci głową. Lektor Oscar, muzyka i dźwięki z silnika filmów. Dane każdej rolki są w `marketing/filmy/<nazwa>.dane.js`, grafiki w `marketing/grafiki-przed-startem.json`.

Od 10 grudnia każda z pięciu grafik ma ilustrację 3D z Higgsfield (Nano Banana Pro, bez napisów), a tekst, stempel i logo składa generator w fontach marki. Ilustracje: G1 kaskada skopiowanych arkuszy, G2 przedmioty z małej firmy, G3 zegar wciągający dokumenty, G4 lupa nad kartką ze znakiem „zrobione”, G5 kaskada kart wideo. Jak to powtórzyć:

1. Wygenerować w Higgsfield kwadratową ilustrację na jednolitym tle motywu, zajmującą prawe 35–40% kadru, i zapisać ją jako `marketing/grafiki/tla/<nazwa>-generacja.png`.
2. `node marketing/grafika-ai-marka.mjs grafiki/tla/<nazwa>-generacja.png grafiki/tla/<nazwa>-ilustracja.png --tlo=grafit|kreda|morska` wyrównuje tło i przesuwa kolory na paletę z brandbooka. Jeśli generacja ma napisy albo logo, `--bez-napisow` zostawia samą ilustrację.
3. W pliku JSON grafiki dodać pole `tlo` (ewentualnie `tloPrzesun`, `naglowekRozmiar`, `podpisMax`, `podpisRozmiar`) i uruchomić `node marketing/grafiki.mjs marketing/grafiki-przed-startem.json`.

Stempel zostaje czerwony, tak jak w rolkach, mimo że brandbook nie ma czerwieni w palecie (decyzja Antka z 10 grudnia).

**G1 (nd. 13.12)** · grafika `przed-1-kopiuj-wklej.png`, motyw grafit

- Etykieta: Znasz to?
- Nagłówek: Kopiuj. Wklej. *Kopiuj. Wklej.* · stempel: STOP
- Podpis: Od tego jest AI. Budujemy narzędzia, które robią to za zespół.

**P1 (pon. 14.12) – „Zamówienia ręcznie?”** · rolka z robotem, 23 s · `marketing/filmy/p1-zamowienia-recznie.mp4`

Druga wersja. Pierwszą („Znowu to samo”, 27 s) Antek odrzucił: była zbyt monotonna, a hook nie mówił, o co chodzi.

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot się zastanawia, stempel „DOŚĆ” | Przepisujesz *zamówienia*? AI zrobi to za Ciebie. | Ręcznie przepisujesz zamówienia z maili? Dość! AI zrobi to za Ciebie. |
| 2 | Mail z zamówieniem przepisywany do tabeli, jedna komórka z błędem | Mail. Tabela. *Literówka.* I tak w kółko. | Mail, tabela, literówka. I tak w kółko. |
| 3 | Tabela wypełnia się sama, znaczek „gotowy wpis” | Nasze narzędzie *wpisuje samo*. Ty tylko sprawdzasz. | Nasze narzędzie czyta maila i wpisuje samo. Ty tylko sprawdzasz. |
| 4 | Robot się cieszy | Od 23 grudnia *codziennie o AI*. Obserwuj Mytome, żeby nie przegapić. | Od dwudziestego trzeciego grudnia codziennie o AI. Obserwuj nas, żeby nie przegapić. |

**G2 (wt. 15.12)** · grafika `przed-2-nie-znasz-sie-na-ai.png`, motyw kreda

- Etykieta: Bez obaw
- Nagłówek: Nie znasz się *na AI*? · stempel: I DOBRZE
- Podpis: Nie musisz. Wystarczy, że znasz swoją firmę.

**P2 (śr. 16.12) – „AI tylko dla korporacji?”** · rolka z robotem, 25 s · `marketing/filmy/p2-ai-dla-korporacji.mp4`

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot się zastanawia, stempel „BZDURA” | AI tylko dla *korporacji*? Mała firma też może. | AI tylko dla korporacji? Bzdura! Mała firma też może. |
| 2 | Lista zadań, przy pierwszym wskakuje znaczek „start” | Nie zaczynasz od rewolucji. Zaczynasz od *jednego zadania*. | Nie zaczynasz od rewolucji. Zaczynasz od jednego zadania. |
| 3 | Robot z zegarem | Tego, które *najbardziej męczy* Twój zespół. | Tego, które najbardziej męczy Twój zespół. |
| 4 | Tabela wypełnia się sama, znaczek „gotowy wpis” | A my budujemy do niego *narzędzie AI*. | A my budujemy do niego narzędzie AI. |
| 5 | Robot się cieszy | Od 23 grudnia *codziennie o AI*. Obserwuj Mytome, żeby nie przegapić. | Od dwudziestego trzeciego grudnia codziennie o AI. Obserwuj nas, żeby nie przegapić. |

**G3 (czw. 17.12)** · grafika `przed-3-co-kradnie-czas.png`, motyw grafit, układ z listą

- Etykieta: Napisz numer w komentarzu
- Nagłówek: Co *kradnie czas* Twojemu zespołowi?
- Lista: 1. Przepisywanie zamówień · 2. Faktury i dokumenty · 3. Oferty i wyceny · 4. Te same pytania klientów
- Opis: prośba o numer w komentarzu. Na Instagramie to samo jako ankieta w relacji. Odpowiedzi podpowiedzą, od którego tematu zacząć styczeń.

**P3 (pt. 18.12) – „Faktury ręcznie?”** · rolka z robotem, 21 s · `marketing/filmy/p3-faktury-recznie.mp4`

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot się zastanawia, stempel „PO CO?” | Faktury *ręcznie*? Jest na to sposób. | Nadal wklepujesz faktury ręcznie? Po co? Jest na to sposób. |
| 2 | Robot z zegarem | Kwota. Termin. Numer. *Znak po znaku.* | Kwota, termin, numer. Znak po znaku. |
| 3 | Faktura, podświetlają się pola „Kwota” i „Termin” | AI *znajduje je sama*. Ty tylko sprawdzasz. | AI znajduje je sama. Ty tylko sprawdzasz. |
| 4 | Robot się cieszy | Od 23 grudnia *codziennie o AI*. Obserwuj Mytome, żeby nie przegapić. | Od dwudziestego trzeciego grudnia codziennie o AI. Obserwuj nas, żeby nie przegapić. |

**G4 (sob. 19.12)** · grafika `przed-4-u-nas-nie-zadziala.png`, motyw kreda

- Etykieta: Najczęstsza wymówka
- Nagłówek: „U nas AI *nie zadziała*.” · stempel: SPRAWDŹ
- Podpis: Opisz jeden problem. Powiemy uczciwie, czy da się z nim coś zrobić.

**P4 (nd. 20.12) – „AI zabierze Ci pracę?”** · rolka z robotem, 21 s · `marketing/filmy/p4-ai-zabierze-prace.mp4`

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot się zastanawia, stempel „NIE” | AI zabierze Ci *pracę*? Zabierze Ci nudną robotę. | AI zabierze Ci pracę? Nie! Zabierze Ci nudną robotę. |
| 2 | Lista „Nudna robota”, przy każdym wierszu wskakuje znaczek „AI” | Przepisywanie. Kopiowanie. *Te same maile.* | Przepisywanie. Kopiowanie. Te same maile. |
| 3 | Lista „Zostaje u ludzi”, znaczki „Ty” | Decyzje i klienci *zostają u ludzi*. | Decyzje i klienci zostają u ludzi. |
| 4 | Robot się cieszy | Od 23 grudnia *codziennie o AI*. Obserwuj Mytome, żeby nie przegapić. | Od dwudziestego trzeciego grudnia codziennie o AI. Obserwuj nas, żeby nie przegapić. |

**G5 (pon. 21.12)** · grafika `przed-5-start-23-grudnia.png`, motyw grafit

- Etykieta: Za 2 dni
- Nagłówek: 12 dni. *24 rolki* o AI. · stempel: OD 23.12
- Podpis: Rano AI od zera. Wieczorem AI w Twojej firmie. Obserwuj, żeby nie przegapić.

**P5 (wt. 22.12) – „Start jutro”** · rolka z robotem, 21 s · `marketing/filmy/p5-jutro-start.mp4`

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot się zastanawia, stempel „KONIEC” | AI to *czarna magia*? Od jutra tłumaczymy po ludzku. | AI to dla Ciebie czarna magia? Koniec z tym! Od jutra tłumaczymy po ludzku. |
| 2 | Kartka z kalendarza „23” | Od 23 grudnia *dwie rolki dziennie*. | Od dwudziestego trzeciego grudnia dwie rolki dziennie. |
| 3 | Lista „Codziennie”: AI od zera – rano, AI w firmie – wieczór | Rano: *AI od zera*. Wieczorem: *AI w Twojej firmie*. | Rano: AI od zera. Wieczorem: AI w Twojej firmie. |
| 4 | Robot się cieszy | Obserwuj *teraz*. Start już jutro. | Obserwuj nas teraz. Start już jutro! |

Rolka P5 mówi „od jutra”, więc musi wyjść dokładnie 22 grudnia.

**Do wyboru: „Kto za tym stoi”** · rolka nagrana telefonem przez Was, ok. 20 s, bez lektora

Pion, w jasnym miejscu, obaj w kadrze, telefon na wysokości oczu. Jedno ujęcie wystarczy: chodzi o to, żeby było widać ludzi. Antek: „Cześć, jestem Antek.” Maks: „A ja Maks. Razem prowadzimy Mytome.” Dalej jedno zdanie o tym, co budujecie, i „Od 23 grudnia codziennie pokazujemy, jak to działa”. Napisy dodaję w montażu.

---

### Dzień 0 · otwarcie (śr. 23 grudnia, jeszcze bez artykułu)

Obie rolki prowadzą do profilu i strony głównej. Od następnego dnia każda publikacja ma swój artykuł.

**E0 (23.12, 9:00) – „Twoja pierwsza rozmowa z AI”** · odcinek 0, ok. 20 s

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Nigdy nie pisałeś z AI? *Zaczniesz w minutę.* | Nigdy nie pisałeś z AI? Zaczniesz w minutę. |
| 2 | Robot tłumaczy, nowy rekwizyt: okno czatu z pustym polem | Czat AI to *zwykłe okno do pisania*. | Czat AI to zwykłe okno do pisania. |
| 3 | W polu czatu pisze się zdanie | Piszesz *jak do człowieka*: „Ułóż mi plan na jutro.” | Piszesz jak do człowieka. Na przykład: ułóż mi plan na jutro. |
| 4 | Pod zdaniem pojawia się odpowiedź w punktach | Bez komend. *Bez instalowania.* | Bez komend i bez instalowania czegokolwiek. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Z AI *się rozmawia*. Nie trzeba jej programować. | Zapamiętaj: z AI się rozmawia. Nie trzeba jej programować. |
| 6 | Robot macha, etykieta „Jutro” | Jutro: *co to właściwie jest AI?* | Jutro: co to właściwie jest AI? |

**S4 (23.12, 13:00)** – istniejąca grafika `04-mniej-przepisywania.png` (życzenia).

**R0 (23.12, 19:00) – „Co to znaczy wdrożyć AI w firmie?”** · ok. 18 s

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Sam napis na ciemnym tle | „Wdrożenie AI w firmie.” Brzmi jak *wielki projekt*? | Wdrożenie AI w firmie. Brzmi jak wielki projekt? |
| 2 | Ekran pracy: jedna tabela, obok jedno narzędzie | W małej firmie to *jedno narzędzie do jednego zadania*. | W małej firmie to jedno narzędzie do jednego zadania. |
| 3 | Trzy kroki zapalają się po kolei | Rozmowa z zespołem. Budowa pod Twój proces. *Wdrożenie.* | Rozmawiamy z zespołem, budujemy pod Twój proces i wdrażamy. |
| 4 | Kartka z kalendarza „24” | Od jutra codziennie *jeden przykład z życia firmy*. | Od jutra codziennie pokazujemy jeden przykład z życia firmy. |
| 5 | Plansza końcowa, przykład w polu: „ręcznie przepisujemy zamówienia z maili”, zamiast adresu artykułu adres strony głównej | – | (wspólny) |

---

### Dni 1–2 · artykuł „5 zadań, które AI może zdjąć z zespołu”

`/wpisy/zadania-dla-ai-w-malej-firmie/`

**E1 (24.12, 9:00) – „Co to właściwie jest AI?”** · odcinek 1 · plik `marketing/filmy/odcinek-1.mp4` istnieje, ale ten odcinek odwołałeś w rozmowie o rolkach: do decyzji, czy zostaje, czy powstaje nowy

Treść bez zmian: AI to program, który uczy się na przykładach; pokazujesz mu faktury, w kolejnej sam znajdzie kwotę i termin; AI nie myśli jak człowiek, rozpoznaje wzorce.

**S2 (24.12, 13:00)** – istniejąca grafika `02-piec-zadan.png`.

**R1 (24.12, 19:00) – „Kto u Ciebie przepisuje zamówienia?”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Okno poczty, licznik nieprzeczytanych rośnie z 12 do 37 | Kto u Ciebie *przepisuje zamówienia* z maili? | Kto u Ciebie przepisuje zamówienia z maili? |
| 2 | Mail po lewej, tabela po prawej, wiersze wypełniają się powoli. W jednym polu „10” zmienia się w „100” i miga na czerwono | Kilkadziesiąt dziennie to *czyjś cały dzień*. | Kilkadziesiąt dziennie to czyjś cały dzień. I literówki. |
| 3 | Miętowa linia przesuwa się po mailu, pozycje przeskakują do tabeli wszystkie naraz | Narzędzie AI czyta maila i *przygotowuje gotowy wpis*. | Narzędzie AI czyta maila i przygotowuje gotowy wpis. |
| 4 | Jeden wiersz podświetlony na bursztynowo: „brak indeksu – do wyjaśnienia”. Kursor klika „Zatwierdź” | Człowiek *sprawdza i zatwierdza*. | Człowiek sprawdza i zatwierdza. Gdy czegoś brakuje, narzędzie pyta, zamiast zgadywać. |
| 5 | Logo Mytome | Takie narzędzia budujemy w *Mytome*. Każde pod jedną firmę. | Takie narzędzia budujemy w Mytome. Każde pod jedną firmę. |
| 6 | Plansza końcowa. W polu: „np. ręcznie przepisujemy zamówienia z maili” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

**E2 (25.12, 9:00) – „Czym AI różni się od zwykłego programu?”** · odcinek 2

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Czym AI różni się od *zwykłego programu*? | Czym AI różni się od zwykłego programu? |
| 2 | Robot tłumaczy, rekwizyt: kroki | Zwykły program chce danych *zawsze w tym samym miejscu*. | Zwykły program chce danych zawsze w tym samym miejscu. |
| 3 | Robot się zastanawia, nowy rekwizyt: trzy różne faktury | A każdy dostawca wystawia fakturę *inaczej*. | A każdy dostawca wystawia fakturę inaczej. |
| 4 | Robot tłumaczy, rekwizyt: faktura | AI znajdzie kwotę i termin *w każdym układzie*. | AI znajdzie kwotę i termin w każdym układzie. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Program trzyma się *sztywnych kroków*. AI radzi sobie z *różnorodnością*. | Zapamiętaj. Program trzyma się sztywnych kroków. AI radzi sobie z różnorodnością. |
| 6 | Robot macha, etykieta „Jutro” | Co się dzieje z tym, co *wpisujesz w czat AI*? | Jutro: co się dzieje z tym, co wpisujesz w czat? |

**N1 (25.12, 13:00) – „Dziś / z narzędziem”** · grafika typu 1, motyw grafit, nowy układ dwóch kolumn

- Etykieta: Co robimy
- Nagłówek: Zamówienie z maila. *Gotowy wpis* zamiast przepisywania.
- Lewa kolumna „Dziś”: 1. Ktoś czyta maila · 2. Przepisuje pozycje do systemu · 3. Poprawia literówki
- Prawa kolumna „Z narzędziem” (wyróżniona miętą): 1. Narzędzie czyta maila · 2. Przygotowuje wpis · 3. Ty sprawdzasz i zatwierdzasz

**R2 (25.12, 19:00) – „Oferta: szkic zamiast pustej strony”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Plik „Oferta_stara_kopia_3” otwiera się w oknie dokumentu | Nowa oferta? *Otwierasz starą* i zmieniasz nazwę klienta. | Nowa oferta? Otwierasz starą i zmieniasz nazwę klienta. |
| 2 | W dokumencie zostaje nazwa poprzedniego klienta, podświetlona na czerwono | W pośpiechu zostaje coś *ze starej wersji*. | W pośpiechu łatwo zostawić coś ze starej wersji. |
| 3 | Trzy ikony (zapytanie, cennik, stare oferty) łączą się w jeden dokument z napisem „szkic” | Narzędzie AI przygotowuje *pierwszą wersję*. | Narzędzie AI przygotowuje pierwszą wersję. Z zapytania, cennika i Twoich wcześniejszych ofert. |
| 4 | Kursor poprawia cenę w szkicu, klika „Wyślij” | Cena i warunki *zostają Twoją decyzją*. | Cena i warunki zostają Twoją decyzją. |
| 5 | Logo Mytome | Budujemy to w *Mytome*. Pod Twój cennik i Twoje oferty. | Budujemy to w Mytome. |
| 6 | Plansza końcowa. W polu: „np. każdą ofertę piszemy od zera” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

---

### Dni 3–4 · artykuł „AI w chmurze czy lokalnie? Gdzie trafiają dane firmy”

`/wpisy/ai-w-chmurze-czy-lokalnie/`

**E3 (26.12, 9:00) – „Co się dzieje z tym, co wpisujesz w czat AI?”** · odcinek 3

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Co się dzieje z tym, co *wpisujesz w czat AI*? | Co się dzieje z tym, co wpisujesz w czat AI? |
| 2 | Robot tłumaczy, nowy rekwizyt: wiadomość leci strzałką do chmury | Twoja wiadomość trafia na *serwer dostawcy*. | Twoja wiadomość trafia na serwer dostawcy. Tam powstaje odpowiedź. |
| 3 | Robot tłumaczy, odpowiedź wraca z chmury | To normalne. Tak działa *AI w chmurze*. | To normalne. Tak działa AI w chmurze. |
| 4 | Robot się zastanawia, nowy rekwizyt: dokument z kłódką | Zanim coś wkleisz, sprawdź: *czyje to dane?* | Dlatego zanim coś wkleisz, sprawdź, czyje to dane. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Zanim wkleisz, zapytaj: *dokąd trafią te dane?* | Zapamiętaj. Zanim wkleisz, zapytaj: dokąd trafią te dane? |
| 6 | Robot macha, etykieta „Jutro” | Czego *nie wklejać* do czatu AI? | Jutro: czego nie wklejać do czatu. |

**S3 (26.12, 13:00)** – istniejąca grafika `03-chmura-czy-lokalnie.png`.

**R3 (26.12, 19:00) – „Dokąd trafią dane Twojej firmy?”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Stos firmowych dokumentów: faktura, umowa, lista pracowników. Nad nimi pojawia się pytanie | Zanim wpuścisz AI do dokumentów: *dokąd trafią nasze dane?* | Zanim wpuścisz AI do firmowych dokumentów, zapytaj: dokąd trafią nasze dane? |
| 2 | Lewa połowa ekranu: budynek firmy, strzałka do chmury i z powrotem | *W chmurze.* Szybki start. Dane trafiają do dostawcy. | Chmura to szybki start, ale dane trafiają do dostawcy. |
| 3 | Prawa połowa: budynek firmy, w środku mały serwer, strzałka zawraca wewnątrz | *Lokalnie.* Dane zostają w firmie. Potrzebny sprzęt. | Serwer w firmie: dane zostają na miejscu, ale potrzebny jest sprzęt. |
| 4 | Obie połowy obok siebie, waga w równowadze | Żadna droga nie jest *z góry lepsza*. | Żadna droga nie jest z góry lepsza. |
| 5 | Logo Mytome | W *Mytome* ustalamy to na początku. Decyzja należy do Ciebie. | W Mytome ustalamy to na początku. Decyzja należy do Ciebie. |
| 6 | Plansza końcowa. W polu: „np. nie wiemy, czy możemy wysyłać umowy do AI” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

**E4 (27.12, 9:00) – „Czego nie wklejać do czatu AI?”** · odcinek 4

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Czego *nie wklejać* do czatu AI? | Czego nie wklejać do czatu AI? Trzy rzeczy. |
| 2 | Robot tłumaczy, nowy rekwizyt: dowód osobisty z kłódką | 1. *Dane osobowe*: PESEL, adresy, telefony. | Pierwsza: dane osobowe. PESEL, adresy, numery telefonów. |
| 3 | Robot tłumaczy, rekwizyt: pole z gwiazdkami i kłódka | 2. *Hasła* i dane do logowania. | Druga: hasła i dane do logowania. |
| 4 | Robot tłumaczy, rekwizyt: dokument z kłódką | 3. *Poufne umowy* i cudze dokumenty. | Trzecia: poufne umowy i cudze dokumenty. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Nie wiesz, czy wolno? *Nie wklejaj. Najpierw zapytaj.* | Zapamiętaj. Nie wiesz, czy wolno? Nie wklejaj. Najpierw zapytaj w firmie. |
| 6 | Robot macha, etykieta „Jutro” | W czym AI jest *dobre*, a w czym *słabe*? | Jutro: w czym AI jest dobre, a w czym słabe. |

Opis dopowiada: to zasada dla publicznych czatów. W firmie da się to ułożyć inaczej, w chmurze na znanych warunkach albo lokalnie; o tym jest artykuł.

**N2 (27.12, 13:00) – „Zanim zbudujemy narzędzie, pytamy o dane”** · grafika typu 1, motyw kreda, układ z listą

- Etykieta: Co robimy
- Nagłówek: Zanim zbudujemy narzędzie, *pytamy o Twoje dane*
- Lista: 1. Na jakich danych ma pracować? · 2. Jakie zasady Cię obowiązują? · 3. Kto zadba o sprzęt? · 4. Ile pracy ma wykonać?

**R4 (27.12, 19:00) – „Jedna firma, dwa narzędzia”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Chmura i serwer po dwóch stronach ekranu, między nimi „czy” zmienia się w „i” | Chmura czy lokalnie? *Nie musisz wybierać raz dla całej firmy.* | Chmura czy lokalnie? Nie musisz wybierać raz dla całej firmy. |
| 2 | Dymek z pytaniem klienta „Do której jesteście otwarci?” leci do chmury | Pytania klientów: *w chmurze*. | Narzędzie do ogólnych pytań klientów może działać w chmurze. |
| 3 | Umowa z kłódką trafia do serwera w budynku firmy | Umowy i dane pracowników: *lokalnie*. | A to, które czyta umowy albo dane pracowników, lokalnie. |
| 4 | Dwa narzędzia obok siebie, każde ze swoją etykietą | Decyzja zapada *dla każdego narzędzia osobno*. | Decyzję podejmuje się dla każdego narzędzia osobno. |
| 5 | Logo Mytome | W *Mytome* pokazujemy, co każda droga oznacza u Ciebie. | W Mytome pokazujemy, co każda droga oznacza w Twojej firmie. |
| 6 | Plansza końcowa. W polu: „np. chcemy AI, ale umowy nie mogą wyjść z firmy” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

---

### Dni 5–6 · artykuł „Czy to zadanie nadaje się dla AI? Test trzech pytań”

`/wpisy/czy-zadanie-nadaje-sie-dla-ai/`

**E5 (28.12, 9:00) – „W czym AI jest dobre, a w czym słabe?”** · odcinek 5

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | W czym AI jest *dobre*, a w czym *słabe*? | W czym AI jest dobre, a w czym słabe? |
| 2 | Robot tłumaczy, nowy rekwizyt: długi dokument zwija się w trzy linijki | Dobre: *czytanie i porządkowanie tekstu*. | Dobre jest w czytaniu i porządkowaniu tekstu. |
| 3 | Robot tłumaczy, nowy rekwizyt: pusta kartka wypełnia się szkicem | Dobre: *pierwsza wersja* maila albo oferty. | I w pisaniu pierwszej wersji. Maila, oferty, odpowiedzi. |
| 4 | Robot się zastanawia, rekwizyt: pytajnik | Słabe: *fakty bez źródła*. Potrafi coś zmyślić. | Słabe jest w faktach bez źródła. Potrafi coś zmyślić. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | AI lubi zadania *powtarzalne*, z *jasnymi regułami*. | Zapamiętaj. AI lubi zadania powtarzalne, z jasnymi regułami. |
| 6 | Robot macha, etykieta „Jutro” | Czy AI przeczyta *zdjęcie dokumentu*? | Jutro: czy AI przeczyta zdjęcie dokumentu? |

**S5 (28.12, 13:00)** – istniejąca grafika `05-test-trzech-pytan.png`.

**R5 (28.12, 19:00) – „Test trzech pytań w 20 sekund”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Pusta karta z trzema polami wyboru | Pomyśl o zadaniu, które *męczy Twój zespół*. | Pomyśl o zadaniu, które męczy Twój zespół. Trzy pytania. |
| 2 | Pierwsze pole, obok kartki z kalendarza: pon., wt., śr. Pojawia się ptaszek | 1. Czy się *powtarza*? | Czy się powtarza? |
| 3 | Drugie pole, obok krótka instrukcja w punktach. Ptaszek | 2. Czy ma *jasne reguły*? | Czy ma jasne reguły? |
| 4 | Trzecie pole, obok ikony maila, PDF-u i arkusza. Ptaszek | 3. Czy dane są *już w komputerze*? | Czy dane są już w komputerze? |
| 5 | Trzy ptaszki zapalają się na miętowo | Trzy razy „tak”? *Dobry kandydat dla AI.* | Trzy razy tak? To dobry kandydat dla AI. |
| 6 | Plansza końcowa. W polu: „np. co tydzień składamy raport z pięciu plików” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

**E6 (29.12, 9:00) – „Czy AI przeczyta zdjęcie dokumentu?”** · odcinek 6

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Czy AI przeczyta *zdjęcie dokumentu*? | Czy AI przeczyta zdjęcie dokumentu? |
| 2 | Robot tłumaczy, nowy rekwizyt: telefon robi zdjęcie kartki | Tak. *Skan, PDF, a nawet zdjęcie* z telefonu. | Tak. Skan, PDF, a nawet zdjęcie z telefonu. |
| 3 | Robot tłumaczy, zdjęcie notatki zamienia się w tabelę | Zrób zdjęcie notatki i poproś: *„wypisz to w tabeli”*. | Zrób zdjęcie notatki i poproś: wypisz to w tabeli. |
| 4 | Robot się zastanawia, rekwizyt: nieczytelne pismo i pytajnik | Niewyraźne pismo? *Może się pomylić.* | Przy niewyraźnym piśmie może się pomylić. Sprawdź wynik. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | AI pracuje na tym, co *jest w komputerze*. | Zapamiętaj. AI pracuje na tym, co jest w komputerze. Kartka w segregatorze nie wystarczy. |
| 6 | Robot macha, etykieta „Jutro” | Jak *napisać polecenie* dla AI? | Jutro: jak napisać polecenie dla AI. |

Opis łączy z trzecim pytaniem testu: czy dane są już w formie cyfrowej; skan też się liczy.

**N3 (29.12, 13:00) – „Trzy razy »tak«? Opisz nam to zadanie”** · grafika typu 1, motyw grafit, układ z listą

- Etykieta: Co robimy
- Nagłówek: Trzy razy „tak”? *Opisz nam to zadanie.*
- Lista: 1. Kto je wykonuje · 2. Jak często · 3. Z jakich danych korzysta · 4. Co jest na końcu

**R6 (29.12, 19:00) – „Kiedy mówimy: tu nie potrzeba AI”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Sam napis na ciemnym tle | Czasem mówimy klientowi: *tu nie potrzeba AI*. | Czasem mówimy klientowi: tu nie potrzeba AI. |
| 2 | Jeden dokument kopiuje się do trzech okien | Ten sam dokument przepisywany *w trzech miejscach*. | Bo problemem bywa sposób pracy. Ten sam dokument przepisywany w trzech miejscach. |
| 3 | Kolejka dokumentów rośnie przed jedną osobą | Akceptacja, która *czeka na jedną osobę*. | Akceptacja, która czeka na jedną osobę. |
| 4 | Splątana linia przyspiesza i dalej jest splątana | Narzędzie zbudowane na bałaganie *tylko go przyspiesza*. | Narzędzie zbudowane na bałaganie tylko ten bałagan przyspiesza. |
| 5 | Linia się prostuje. Logo Mytome | Wtedy wystarczy uprościć proces. *Mówimy o tym wprost.* | Wtedy wystarczy uprościć proces. Mówimy o tym wprost. |
| 6 | Plansza końcowa. W polu: „np. ten sam dokument wpisujemy trzy razy” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

---

### Dni 7–8 · artykuł „Jak zacząć wdrożenie AI w małej firmie? Dwie drogi”

`/wpisy/jak-zaczac-wdrozenie-ai-w-firmie/`

**E7 (30.12, 9:00) – „Jak napisać polecenie dla AI?”** · odcinek 7

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Jak *napisać polecenie* dla AI? | Jak napisać polecenie dla AI? |
| 2 | Robot się zastanawia, nowy rekwizyt: dymek czatu z jednym zdaniem | „Napisz maila do klienta.” *Za mało.* | Napisz maila do klienta. To za mało. AI musi zgadywać. |
| 3 | Robot tłumaczy, w dymku dochodzi linijka | Dopisz, *kim jesteś* i do kogo piszesz. | Dopisz, kim jesteś i do kogo piszesz. |
| 4 | Robot tłumaczy, w dymku dochodzi druga linijka | Dopisz, *co ma być* w odpowiedzi i w jakiej formie. | Dopisz, co ma być w odpowiedzi i w jakiej formie. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Pisz do AI jak do *nowej osoby w zespole*. | Zapamiętaj. Pisz do AI jak do nowej osoby w zespole. |
| 6 | Robot macha, etykieta „Jutro” | Odpowiedź nie pasuje? *Nie zaczynaj od nowa.* | Jutro: co zrobić, kiedy odpowiedź nie pasuje. |

**S6 (30.12, 13:00)** – istniejąca grafika `06-dwie-drogi.png`.

**R7 (30.12, 19:00) – „Nie wiesz, od czego zacząć?”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Rozwidlenie drogi widziane z góry | Chcesz AI w firmie, ale *nie wiesz, od czego zacząć*? | Chcesz AI w firmie, ale nie wiesz, od czego zacząć? |
| 2 | Pole tekstowe z migającym kursorem | Dokończ zdanie: „*Najwięcej czasu tracimy na…*” | Dokończ zdanie: najwięcej czasu tracimy na… |
| 3 | Lewa droga, cztery punkty zapalają się po kolei: rozmowa, ustalenia, budowa, wdrożenie | Umiesz? *Budujemy narzędzie* pod ten jeden proces. | Umiesz? Budujemy narzędzie pod ten jeden proces. |
| 4 | Prawa droga, lupa przesuwa się po schemacie firmy i zatrzymuje na jednym punkcie | Nie umiesz? *Zaczynamy od audytu.* | Nie umiesz? Zaczynamy od audytu i szukamy tego miejsca razem. |
| 5 | Obie drogi łączą się w jedną. Logo Mytome | Jeden proces na początek. *Zostajemy po uruchomieniu.* | W obu drogach: jeden proces na początek. I zostajemy po uruchomieniu. |
| 6 | Plansza końcowa. W polu: „np. najwięcej czasu tracimy na…” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

**E8 (31.12, 9:00) – „Odpowiedź nie pasuje? Popraw ją”** · odcinek 8

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Odpowiedź AI *nie pasuje*? Nie zaczynaj od nowa. | Odpowiedź AI nie pasuje? Nie zaczynaj od nowa. |
| 2 | Robot tłumaczy, rekwizyt: dymek czatu, pod nim trzy krótkie dopiski | Napisz, co zmienić: *„krócej”*, *„uprzejmiej”*, *„w punktach”*. | Napisz, co zmienić. Krócej. Uprzejmiej. W punktach. |
| 3 | Robot tłumaczy, tekst w dymku skraca się na oczach widza | AI *pamięta rozmowę* i poprawia to, co już napisało. | AI pamięta rozmowę i poprawia to, co już napisało. |
| 4 | Robot tłumaczy, trzy wersje jedna pod drugą, ostatnia z ptaszkiem | Dwie, trzy poprawki i masz *swoją wersję*. | Dwie, trzy poprawki i masz swoją wersję. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | Pierwsza odpowiedź to *szkic*. Dobra powstaje w rozmowie. | Zapamiętaj. Pierwsza odpowiedź to szkic. Dobra powstaje w rozmowie. |
| 6 | Robot macha, etykieta „Jutro” | Czy AI *się myli*? | Jutro: czy AI się myli? |

Opis łączy z artykułem: z narzędziem w firmie jest tak samo, pierwsze tygodnie to poprawki i dostrajanie.

**N4 (31.12, 13:00) – „Pierwsza rozmowa: co przygotować”** · grafika typu 1, motyw kreda, układ z listą

- Etykieta: Co robimy
- Nagłówek: Pierwsza rozmowa. *Co przygotować?*
- Lista: 1. Jedno zadanie, które męczy zespół · 2. Kilka prawdziwych przykładów · 3. Osoba, która robi to na co dzień

**R8 (31.12, 19:00) – „Postanowienie na nowy rok”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Kartka z kalendarza „31” odrywa się, pod nią „1” | Postanowienie dla firmy na 2027: *jedno zadanie mniej*. | Postanowienie dla firmy na nowy rok: jedno zadanie mniej. |
| 2 | Napis „Wdrożymy AI” przekreślony, pod nim pojawia się jedno pole z ptaszkiem | Nie „wdrożymy AI”. *Jedno zadanie*, które męczy zespół. | Nie: wdrożymy AI. Jedno zadanie, które najbardziej męczy zespół. |
| 3 | Trzy ikony pojawiają się po kolei: kartka, plik dokumentów, osoba | Na start: *zadanie, kilka przykładów* i osoba, która je wykonuje. | Na pierwszą rozmowę wystarczy to zadanie, kilka przykładów i osoba, która je wykonuje. |
| 4 | Logo Mytome | Resztę robimy razem. *Mytome.* | Resztę robimy razem. |
| 5 | Plansza końcowa. W polu: „np. w 2027 nie chcemy już przepisywać zamówień” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

---

### Dni 9–10 · artykuł „3 mity o AI w małej firmie”

`/wpisy/mity-o-ai-w-malej-firmie/`

**E9 (1.01, 9:00) – „Czy AI się myli?”** · odcinek 9

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Czy AI *się myli*? | Czy AI się myli? |
| 2 | Robot się zastanawia, rekwizyt: pytajnik | Tak. I robi to *bardzo pewnym tonem*. | Tak. I robi to bardzo pewnym tonem. |
| 3 | Robot tłumaczy, rekwizyt: przykłady | AI układa *prawdopodobne zdania*. Nie sprawdza faktów. | AI układa zdania, które brzmią prawdopodobnie. Nie sprawdza faktów. |
| 4 | Robot tłumaczy, nowy rekwizyt: liczba, data i nazwisko podkreślone | Liczby, daty i nazwiska *zawsze sprawdź*. | Liczby, daty i nazwiska zawsze sprawdź. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | AI przygotowuje. *Człowiek sprawdza i decyduje.* | Zapamiętaj. AI przygotowuje. Człowiek sprawdza i decyduje. |
| 6 | Robot macha, etykieta „Jutro” | Czy AI to *lepsza wyszukiwarka*? | Jutro: czy AI to lepsza wyszukiwarka? |

**S7 (1.01, 13:00)** – istniejąca grafika `07-trzy-mity.png`.

**R9 (1.01, 19:00) – „AI zastąpi moich ludzi”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Nagłówek jak z gazety, w cudzysłowie | „AI zastąpi moich ludzi.” *Na pewno?* | AI zastąpi moich ludzi. Na pewno? |
| 2 | Słowo „stanowiska” przekreślone, obok zapala się „czynności” | W małej firmie AI przejmuje *czynności*, nie stanowiska. | W małej firmie AI przejmuje czynności, nie stanowiska. |
| 3 | Trzy słowa pojawiają się i odpływają w bok | Przepisywanie. Kopiowanie. Szukanie. | Przepisywanie. Kopiowanie. Szukanie. |
| 4 | Trzy inne słowa zostają na środku, podkreślone miętą | Decyzje, klient i odpowiedzialność *zostają u ludzi*. | Decyzje, kontakt z klientem i odpowiedzialność zostają u ludzi. |
| 5 | Logo Mytome | Dlatego zaczynamy od *rozmowy z Twoim zespołem*. | Dlatego zaczynamy od rozmowy z Twoim zespołem. |
| 6 | Plansza końcowa. W polu: „np. zespół boi się, że AI zabierze im pracę” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

**E10 (2.01, 9:00) – „Czy AI to lepsza wyszukiwarka?”** · odcinek 10

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Czy AI to *lepsza wyszukiwarka*? | Czy AI to lepsza wyszukiwarka? |
| 2 | Robot tłumaczy, nowy rekwizyt: lista wyników z adresami stron | Wyszukiwarka *pokazuje strony*. Sam wybierasz, komu wierzyć. | Wyszukiwarka pokazuje strony. Sam wybierasz, komu wierzyć. |
| 3 | Robot tłumaczy, rekwizyt: dymek czatu z gotowym akapitem | Czat AI *układa gotową odpowiedź*. Źródła nie zawsze widać. | Czat AI układa gotową odpowiedź. Źródła nie zawsze widać. |
| 4 | Robot się zastanawia, przy akapicie pojawia się znaczek odnośnika | Ważna sprawa? Poproś o *źródło* i je otwórz. | Ważna sprawa? Poproś o źródło i je otwórz. |
| 5 | Robot się cieszy, etykieta „Zapamiętaj” | AI najlepiej pracuje na tekście, który *sam mu dasz*. | Zapamiętaj. AI najlepiej pracuje na tekście, który sam mu dasz. |
| 6 | Robot macha, etykieta „Jutro” | Jutro: *dziesięć odcinków w pół minuty*. | Jutro: dziesięć odcinków w pół minuty. |

**N5 (2.01, 13:00) – „Czynności, nie stanowiska”** · grafika typu 1, motyw morska, układ z podpisem

- Etykieta: Co robimy
- Nagłówek: AI przejmuje czynności, nie stanowiska.
- Podpis: Przepisywanie, kopiowanie, szukanie. Decyzje i kontakt z klientem zostają u ludzi.

**R10 (2.01, 19:00) – „Wystarczy gotowy program?”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Półka z pudełkami programów | „Wystarczy kupić gotowy program.” *Czasem tak.* | Wystarczy kupić gotowy program? Czasem tak. I wtedy mówimy to wprost. |
| 2 | Jedno pudełko zapala się na miętowo | Maile, streszczenia spotkań? *Gotowe narzędzie wystarczy.* | Do maili i streszczeń gotowe narzędzie wystarczy. |
| 3 | Kwadratowy klocek nie pasuje do okrągłego otworu | Ale Twoja firma *pracuje po swojemu*. | Ale firma pracuje po swojemu. Ma własny układ zamówień, wyjątki i system. |
| 4 | Otwór zmienia kształt i klocek wchodzi | Narzędzie ma pasować do procesu, *a nie proces do narzędzia*. | Narzędzie ma pasować do procesu, a nie proces do narzędzia. |
| 5 | Logo Mytome | Takie budujemy w *Mytome*. | Takie budujemy w Mytome. |
| 6 | Plansza końcowa. W polu: „np. gotowy program nie zna naszych wyjątków” | Jaki problem mamy *rozwiązać*? | (nagranie wspólne) |

---

### Dzień 11 · finał

**E11 (3.01, 9:00) – „Dziesięć odcinków w pół minuty”** · odcinek 11, podsumowanie

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Robot macha | Dziesięć odcinków *w pół minuty*. | Dziesięć odcinków w pół minuty. |
| 2 | Robot tłumaczy, rekwizyt: przykłady | AI *uczy się na przykładach* i rozpoznaje wzorce. | AI uczy się na przykładach i rozpoznaje wzorce. |
| 3 | Robot tłumaczy, rekwizyt: dokument z kłódką | Zanim coś wkleisz, zapytaj: *dokąd trafią dane?* | Zanim coś wkleisz, zapytaj, dokąd trafią dane. |
| 4 | Robot tłumaczy, rekwizyt: dymek czatu | Pisz do niego jak do *nowej osoby w zespole*. | Pisz do niego jak do nowej osoby w zespole. |
| 5 | Robot się cieszy | AI przygotowuje. *Człowiek sprawdza.* | AI przygotowuje. Człowiek sprawdza. |
| 6 | Robot macha, etykieta „Twoja kolej” | O czym ma być *druga część*? | To koniec pierwszej części. O czym ma być druga? Napisz w komentarzu. |

**S8 (3.01, 13:00)** – istniejąca grafika `08-opisz-problem.png`. W opisie zbieramy całość: pięć artykułów, jedno wezwanie. Przed publikacją trzeba wstawić prawdziwy adres w miejsce „[adres strony]”.

**R11 (3.01, 19:00) – „Jedno pole, jedno zdanie”**

| # | Obraz | Napis na ekranie | Lektor |
|---|---|---|---|
| 1 | Puste pole wpisywania ze strony Mytome | Na naszej stronie jest *jedno pole*. | Na naszej stronie jest jedno pole. |
| 2 | W polu pisze się tekst: „ręcznie przepisujemy zamówienia z maili” | Wpisujesz, co *zabiera czas* Twojemu zespołowi. | Wpisujesz, co zabiera czas Twojemu zespołowi. |
| 3 | Kursor klika strzałkę obok pola | Nie trzeba specyfikacji ani *znać się na AI*. | Nie trzeba specyfikacji ani znać się na AI. |
| 4 | Trzy możliwe odpowiedzi pojawiają się jedna pod drugą | Odpisujemy uczciwie: *da się, nie da się* albo wystarczy uprościć proces. | Odpisujemy uczciwie: da się, nie da się albo wystarczy uprościć proces. |
| 5 | Logo Mytome, adres strony | *Mytome.* Sztuczna inteligencja po ludzku. | Mytome. Sztuczna inteligencja po ludzku. |

---

### Co trzeba wyprodukować do 22 grudnia

| Zasób | Ile | Uwagi |
|---|---|---|
| Rolki „Co robimy” R0–R11 | 12 | nowe sceny „ekran pracy” w silniku filmów + wspólna plansza końcowa |
| Rolki edukacyjne E0, E2–E11 | 11 | ten sam silnik co odcinek 1; kilkanaście nowych rekwizytów |
| Rolki sprzed startu P1–P5 | 5 | gotowe, do akceptacji |
| Grafiki sprzed startu G1–G5 | 5 | gotowe, do akceptacji |
| Rolka „Kto za tym stoi” | 1 | do wyboru; nagrywacie telefonem, ja dodaję napisy i montuję |
| Grafiki N1–N5 | 5 | cztery w istniejących układach, N1 wymaga nowego układu dwóch kolumn |
| Opisy: 39 nowych publikacji | 39 × Instagram i Facebook + 17 × LinkedIn | piszę przy produkcji |
| Relacje na Instagramie z linkiem do artykułu | 5 | kadr z grafiki zapowiadającej + naklejka linku |
| Wspólne zdjęcie Maksa i Antka do S1 | 1 | opcjonalnie; zadziała lepiej niż grafika |

## 7. Jak mierzymy

| Miernik | Cel do 31.01 | Skąd dane | Jak często |
|---|---|---|---|
| **Zgłoszenia od firm** (formularz + wiadomości prywatne) | 5 | skrzynka formularza, wiadomości w profilach | co tydzień |
| Wejścia na artykuły z mediów społecznościowych | 300 | statystyki strony (dziś ich nie ma) | co tydzień |
| Średni czas oglądania rolki | co najmniej połowa długości | statystyki Instagrama i Facebooka | po 3.01 dla wszystkich 24 rolek |
| Zapisy i udostępnienia rolek edukacyjnych | średnio 3 na rolkę | statystyki profili | po 3.01 |
| Obserwujący łącznie na trzech profilach | 150 | profile | 3.01 i 31.01 |

Strona nie ma dziś żadnych statystyk, więc ruchu z postów nie da się zmierzyć. Najprostsze wyjście to statystyki bez plików cookie (strona jest przygotowana pod Cloudflare, który ma takie w pakiecie) i oznaczenie linków w postach symbolem publikacji, na przykład `?utm_source=instagram&utm_campaign=ai-po-ludzku&utm_content=R1`.

Przegląd wyników 4 stycznia: które rolki ludzie oglądali do końca i które tematy zebrały komentarze. Od tego zależy dobór tematów na styczeń.

## 8. Budżet i limit lektora

Budżet nie został podany. Plan zakłada 0 zł na reklamę.

- **Lektor.** ElevenLabs liczy jeden kredyt za znak. Konto (plan darmowy) ma 10 000 kredytów miesięcznie, odnowienie nastąpi 8 stycznia. Stan na 9 grudnia: zużyte 3945, zostaje 6055. Cztery nowe rolki sprzed startu kosztowały 871 kredytów, druga wersja P1 197, a ok. 1560 kredytów zeszło poza tą rozmową. Lektor w 23 rolkach fazy uderzenia (E0, E2–E11, R0–R11) ma ok. 6340 znaków, czyli o ok. 290 więcej, niż zostało. **Limit nie wystarczy bez zmian:** trzeba skrócić scenariusze o kilka zdań, puścić część rolek tylko z napisami i dźwiękami albo przejść na płatny plan. Na poprawki i na rolki z 4 i 6 stycznia kredytów w tym układzie nie ma.
- **Gdzie pieniądze dałyby najwięcej.** Promowanie w styczniu jednej, najlepiej oglądanej rolki „Co robimy” wśród właścicieli firm w promieniu ok. 30 km od Grodziska. Sensowny test to 300–500 zł. To decyzja właścicieli, nie element tego planu.

## 9. Ryzyka

| Ryzyko | Co robimy |
|---|---|
| W Wigilię i Boże Narodzenie mało kto myśli o firmie | Rano lekka rolka edukacyjna, sprzedażowa wieczorem. Rolki żyją dłużej niż dzień, więc zbierają widzów także po świętach. Zgłoszeń spodziewamy się po 4 stycznia |
| 23 rolki i 5 grafik fazy uderzenia to dużo do akceptowania | Dwie tury akceptacji (15–16 i 18–19 grudnia), poprawki do 22 grudnia. Jeśli coś nie zdąży, w pierwszej kolejności wypadają drugie dni pakietów (R2, R4, R6, R8, R10) |
| Limit lektora nie wystarczy na całą fazę uderzenia (brakuje ok. 290 kredytów, bez zapasu na poprawki) | Decyzja przed nagraniami: skrócenie tekstów, część rolek bez lektora albo płatny plan. Do tego krótkie teksty, wspólna plansza końcowa, poprawki nagrywane po jednej scenie. W ostateczności płatny plan ElevenLabs albo część rolek tylko z napisami i dźwiękami |
| Artykuł nie pojawi się na stronie w święta | Automatyczne budowanie strony raz dziennie, ustawione i sprawdzone przed 22 grudnia |
| Trzy publikacje dziennie zmęczą obserwujących | Dwa wyraźnie różne typy i stałe godziny. LinkedIn dostaje jedną publikację dziennie |
| Brak dowodów (opinii, wdrożeń) | Nie podajemy liczb ani obietnic. Pierwsze demo wchodzi do kalendarza na styczeń |
| Głos Oscar nie przejdzie oceny | Decyzja do 10 grudnia. Zmiana głosu oznacza ponowne nagranie odcinka 1 (465 znaków) |
| Publikacje sprzed startu nie dostaną akceptacji przed 13 grudnia | Zaczynamy dzień albo dwa później i zagęszczamy: dwie publikacje jednego dnia. P5 musi zostać na 22 grudnia |

## 10. Następne kroki

1. Twoje decyzje z początku dokumentu, najpilniej: akceptacja rolek i grafik sprzed startu (w tym odsłuch lektora), limit lektora, godziny.
2. Po zgodzie przenoszę nowe daty do `posty.json`, `harmonogram.csv` i `content-calendar.md`.
3. Produkcja fazy uderzenia w dwóch turach (sekcja 5) i akceptacja 15–16 oraz 18–19 grudnia.
4. Domena, automatyczne budowanie strony i statystyki przed 22 grudnia.
5. Cztery nowe artykuły i scenariusze na styczeń w czasie, gdy trwa faza uderzenia.
