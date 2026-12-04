# C06 · Latarnia | brief

**Zbudujcie przygodową grę tekstową działającą w terminalu.** Gracz zwiedza port, przyjmuje dwa zlecenia latarnika, zdobywa wyposażenie, walczy z krabem i przywraca światło na szczycie latarni. Może przerwać grę, wrócić do tej samej przygody i odebrać nagrody u zleceniodawcy.

## 1. Co budujecie

1. **Port i podróż.** Nabrzeże jest punktem startowym. Gracz widzi opis miejsca i numerowaną listę dostępnych działań. Wybiera numer. Może wrócić z każdej odwiedzonej lokacji.
2. **Rozmowa i dziennik.** Latarnik zleca pokonanie kraba i zapalenie lampy. Dziennik wyjaśnia cel i wskazuje, kiedy można wrócić po nagrodę.
3. **Przedmioty i walka.** Skrzynia daje rękawice zwiększające atak. W magazynie gracz może walczyć albo uciec. Po zwycięstwie może osobno zabrać kryształ z półki. Po zabraniu rękawic lub kryształu odpowiednia opcja znika. Pokonanie kraba daje 5 PD, poziom 2 i dodatkowy punkt ataku.
4. **Latarnia i zakończenie.** Gracz idzie przez podnóże na szczyt. Tam używa kryształu. Wraca na nabrzeże, rozmawia z latarnikiem i odbiera każdą nagrodę raz.
5. **Powrót do gry.** Dostępne są ekwipunek, dziennik, zapis, wczytanie i wyjście. Błędne wejście daje zrozumiały komunikat. Uszkodzony zapis nie niszczy bieżącej sesji.

## 2. Kiedy gra jest gotowa

- Na jednym komputerze można od początku przejść cały [scenariusz](scenariusz.md). Możecie też zastąpić „Latarnię” własną przygodą o takim samym zakresie mechanik. Koniecznie pokażcie rozbudowę świata w samych danych: dodajcie Pomost połączony z portem oraz NPC z rozmową na Pomoście. Kod TypeScript pozostaje taki sam. Dalsze rozszerzenia dobieracie sami.
- Gra działa w Node 24, używa TypeScriptu i przechodzi kontrolę `tsc --noEmit` w trybie `strict`. Czyta polecenia z terminala i zapisuje stan w lokalnym pliku.
- Testy obejmują reguły gry oraz uruchomienie jej z perspektywy gracza. Sprawdzacie także ucieczkę, ponowny odbiór i nieudane wczytanie.
- Każdy zespół samodzielnie demonstruje swoją grę. Podział prac wybieracie sami. W parze jedna osoba może zacząć od ruchu i przedmiotów, druga od terminala i zapisu. W trójce trzecia może zacząć od walki i zleceń. Po pierwszym połączeniu zamieńcie się fragmentami.

## 3. Materiały

[Scenariusz z kolejnością zdarzeń](scenariusz.md) · [Technika](tech.md) · [Prowadzenie krok po kroku](walk.md)

[Widok gry 1](obrazy/01.png) · [Widok gry 2](obrazy/02.png) · [Widok gry 3](obrazy/03.png)  
[Node i TypeScript](https://nodejs.org/docs/latest-v24.x/api/typescript.html) · [Wiersze terminala](https://nodejs.org/docs/latest-v24.x/api/readline.html) · [Pliki lokalne](https://nodejs.org/docs/latest-v24.x/api/fs.html)
