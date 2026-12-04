# C06 · Od pustego terminala do zapalonej lampy | walk

**Zbudujecie grę, do której można wrócić po przerwie.** Osoba przy terminalu podejmie dwa zadania, zdobędzie rękawice i kryształ, zapali lampę oraz wróci po nagrody. Na początek wystarczy, że potrafi przejść z nabrzeża pod latarnię i wrócić. Ten pierwszy działający kawałek zachowacie do końca projektu.

## 1. Przygotujcie stanowisko

1. Otwórzcie katalog projektu w edytorze. Otwórzcie terminal w tym katalogu. Wpiszcie `node --version` i `npm --version`. W tym collabie używamy Node 24.
2. Jeśli terminal nie widzi Node po instalacji, uruchomcie nowe okno terminala. Jeśli PowerShell odmawia uruchomienia skryptu npm, możecie wywołać `npm.cmd` zamiast `npm`.
3. Jeśli zaczynacie z pustego katalogu, wykonajcie `npm init -y` i `npm install --save-dev typescript @types/node@24`. W istniejącym projekcie sprawdźcie najpierw manifest i wersję kompilatora używaną przez zespół. Jeśli projekt zawiera lockfile i wszystkie zależności, do odtworzenia środowiska służy `npm ci`.
4. Ustawcie w `package.json` pole `type` na `module`. Utwórzcie plik wejściowy z rozszerzeniem `.ts`. Ustalcie nazwę, np. `gra.ts`. Wpiszcie w nim jedno własne powitanie. Sprawdźcie, czy `node gra.ts` pokazuje je w terminalu.
5. Przygotujcie konfigurację kontroli typów. Możecie zacząć od poniższego pliku `tsconfig.json`. Opcje modułów pomagają kompilatorowi stosować reguły Node. Opcja `types` udostępnia definicje typów dla standardowego API Node.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "types": ["node"]
  },
  "include": ["**/*.ts"],
  "exclude": ["node_modules"]
}
```

6. W sekcji `scripts` manifestu dodajcie `start` z komendą uruchomienia i `check` z wartością `tsc --noEmit`. Uruchomcie `npm start` i `npm run check`. Pierwsza komenda powinna pokazać powitanie. Druga powinna zakończyć się bez diagnostyki kompilatora.
7. Dodajcie `node_modules/` i pliki lokalnych zapisów do `.gitignore`. Manifest, lockfile, konfigurację, kod i testy trzymajcie w repo.

**Jeśli kontrola zgłasza brak typów Node**, sprawdźcie katalog, instalację zależności oraz pisownię `@types/node`. **Jeśli po starcie gra od razu się kończy**, na razie jest to prawidłowe. Powitanie nie odczytuje żadnych danych z terminala.

## 2. Rozegrajcie przygodę na papierze

1. Otwórzcie [scenariusz](scenariusz.md). Jedna osoba czyta tekst, druga gra. Użyjcie kartki jako ekwipunku i dziennika.
2. Zapiszcie na kartce nabrzeże, magazyn, podnóże i szczyt. Połączcie miejsca drogami. Przesuwajcie pionek tylko po narysowanych połączeniach.
3. Połóżcie obok dwa żetony z zadaniami. Ustalcie, w którym momencie zadanie zostaje przyjęte, kiedy jest wykonane i kiedy można uznać je za rozliczone.
4. Najpierw spróbujcie wejść na szczyt bez kryształu. Wróćcie, pogadajcie z latarnikiem i otwórzcie skrzynię i sprawdźcie, czy ta opcja zniknęła. Zapiszcie komunikaty, które powinny pojawić się na ekranie.
5. Zdecydujcie, co kodujecie jako pierwszy wspólny fragment. Zespół ma swobodę organizacji. W parze jedna osoba może zacząć od lokacji, druga od terminala. W trójce trzecia może zacząć ekwipunek i jego testy. Każdy dostaje dane z kartki i może zacząć bez czekania na pozostałych.

**Efekt etapu:** macie mapę, listę warunków i kilka oczekiwanych odpowiedzi. [Tak wygląda przykładowy ekran](obrazy/01.png).

## 3. Uruchomcie najmniejszą wyprawę

1. Zapiszcie w programie, że gracz zaczyna na nabrzeżu. Pokażcie opis i jedną opcję przejścia pod latarnię. Dodajcie numer przy opcji.
2. Odczytajcie jeden wiersz z terminala. Najpierw wydrukujcie wprowadzoną wartość, żeby sprawdzić, czy rzeczywiście dociera do programu.
3. Po wyborze prawidłowego numeru zmieńcie lokację. W nowej lokacji pokażcie drogę powrotną. Po powrocie znów pokażcie nabrzeże.
4. Dodajcie pętlę odczytu i obsługę wyjścia. Wypróbujcie pusty wiersz, literę spoza menu i numer większy od liczby opcji. Żaden z tych wpisów nie powinien przenosić gracza.
5. Połączcie ten fragment na wspólnej gałęzi. Niech drugi członek zespołu uruchomi grę samodzielnie. Następnie zamieńcie się fragmentami.

**Jeśli po powrocie widzicie menu poprzedniej lokacji**, sprawdźcie, kiedy wyliczacie listę opcji i kiedy zapisujecie nową pozycję. **Jeśli trzeba nacisnąć Enter dwa razy**, policzcie, ile miejsc w programie próbuje czytać wejście jednocześnie.

## 4. Dodajcie rozmowę, skrzynię i dziennik

1. Po rozmowie wpiszcie dwa zadania do dziennika. Polecenie `z` ma pozwolić je sprawdzić. Porozmawiajcie jeszcze raz. Policzcie wpisy.
2. Po otwarciu skrzyni dodajcie rękawice. Przed otwarciem i po otwarciu wyświetlcie ekwipunek (`i`). Sprawdźcie siłę gracza.
3. Wróćcie do skrzyni. Sprawdźcie, czy opcja otwarcia zniknęła. Porównajcie zarówno liczbę przedmiotów, jak i siłę. Jeśli gracz wciąż otrzymuje premię, ustalcie, które zdarzenie powinno zmieniać ekwipunek tylko raz.
4. Zaprojektujcie komunikat rozmowy dla gracza, który przyjął zlecenia, ale jeszcze ich nie wykonał. Powinien wiedzieć, dokąd teraz pójść.

**Punkt kontroli:** sam widok ekwipunku lub dziennika nie wykonuje ruchu i nie daje nagrody. [Drugi widok przykładu](obrazy/02.png).

## 5. Zbudujcie starcie

1. Po wejściu do magazynu pokażcie sytuację i dwa różne wybory: walka i ucieczka. Zaimplementujcie najpierw ucieczkę. Czy można wrócić i nadal spotkać kraba?
2. Ustalcie proste liczby opisujące walkę. Na kartce odtwórzcie jedną turę gracza bez rękawic i z rękawicami. Powinna być widoczna różnica. Ustalcie, co dzieje się po wyczerpaniu zdrowia obu stron w dozwolonych sytuacjach.
3. Dodajcie jedną turę. Wyświetlcie skutek. Dopiero gdy liczby się zgadzają, doprowadźcie starcie do końca.
4. Po zwycięstwie zmieńcie stan magazynu, przyznajcie 5 PD, a po osiągnięciu poziomu 2 podnieście atak o 1. Udostępnijcie zabranie kryształu z półki i zaktualizujcie dostępność rozliczenia pierwszego zlecenia. Sprawdźcie plecak przed i po oddzielnym wyborze zabrania kryształu. Po zabraniu opcja ma zniknąć. Opuśćcie magazyn i wróćcie. Czy można zdobyć drugi kryształ od tego samego kraba?
5. Przetestujcie rozmowę po wykonaniu tylko pierwszego celu. Następnie ponówcie ją. Porównajcie stan nagród przed i po drugiej rozmowie.

**Jeśli po ostatnim ciosie krab nadal odpowiada atakiem**, sprawdźcie kolejność rozliczania zakończenia walki i kontrataku.

## 6. Przywróćcie światło

1. Dodajcie przejście z podnóża na szczyt. Zaoferujcie drogę powrotną.
2. Na nowej grze dotrzyjcie tam bez kryształu. Próba zapalenia lampy ma dać wskazówkę i zachować możliwość powrotu.
3. Zdobądźcie kryształ. Na szczycie pozwólcie go użyć. Zejdźcie i wróćcie. Czy opis odpowiada świecącej lampie?
4. Rozliczcie drugie zadanie u latarnika. Sprawdźcie finał oraz stan po powtórzeniu rozmowy. Spróbujcie również wykonać oba zadania przed odebraniem pierwszej nagrody.

**Punkt kontroli:** na jednym komputerze można zagrać od startu do końca. [Trzeci widok przykładu](obrazy/03.png).

## 7. Zachowajcie grę na dysku

1. Zatrzymajcie się po zdobyciu kryształu. Spiszcie wszystko, co powinien zobaczyć gracz po ponownym uruchomieniu. Wśród odpowiedzi uwzględnijcie lokację, plecak, zadania i stan świata.
2. Wybierzcie nazwę i położenie pliku. Dodajcie zapis do JSON (`s`). Poczekajcie na zakończenie operacji, zanim potwierdzicie powodzenie.
3. Zakończcie proces (`q`). Uruchomcie nowy, wczytajcie stan (`w`) i porównajcie widok z kartką. Kontynuujcie aż do odebrania nagród.
4. Zachowajcie kopię dobrego pliku. Uruchomcie próbę w osobnym katalogu. Spróbujcie wczytać nieistniejący plik, urwany JSON, a następnie poprawny JSON z nieznanym identyfikatorem lokacji. Po każdej odmowie wykonajcie ruch w dotychczasowej sesji.
5. Gdy możecie poprawnie wznowić grę na każdym ważnym etapie, sprawdźcie również zapis tuż po odebraniu nagrody. Po wczytaniu tej nagrody nie powinno dać się odebrać ponownie.

**Jeśli po odczycie znikają metody**, przypomnijcie sobie, że JSON odtwarza dane. Sprawdźcie [część techniczną o zapisie](tech.md).

## 8. Rozbudujcie świat bez edycji TypeScriptu

1. Zróbcie kopię JSON swojej przygody. W kopii dodajcie rekord lokacji „Pomost”. Zaznaczcie jej obszar. Wpiszcie drogę powrotną do nabrzeża oraz nową drogę z nabrzeża na Pomost.
2. Dodajcie do zbioru NPC rybaka. Wskażcie Pomost jako jego lokację i napiszcie jedno zdanie dialogu.
3. Uruchomcie kopię świata tym samym silnikiem. Przejdźcie na Pomost, porozmawiajcie i wróćcie. Uruchomcie ponownie oryginalny świat. Czy nadal działa bez nowej lokacji?
4. Jeśli rybak nie pojawia się w menu, porównajcie zapisane ID lokacji i miejsce przypisane NPC. Jeśli Pomost wymaga nowej funkcji w TypeScripcie, sprawdźcie, czy silnik buduje listę przejść z JSON.
5. Możecie podmienić całą fabułę na własną. Najpierw wypiszcie odpowiedniki wszystkich wspólnych mechanik. Sprawdźcie, czy nową przygodę da się ukończyć od początku do końca.

## 9. Próba generalna

- Wybierzcie jeden błąd odkryty przy próbach. Zapiszcie jego początkowy stan, decyzję i oczekiwany wynik. Uruchomcie test przed naprawą oraz po niej. Następnie uprośćcie fragment programu i sprawdźcie zachowanie powtórnie.
- W testach automatycznych sprawdźcie przynajmniej reguły i uruchomienie całej gry. Test procesu ma odpowiadać na pytanie „co zobaczył gracz po wpisaniu wyboru?”. Wydzielony katalog zapisu chroni Wasze osobiste rozgrywki.
- Uruchomcie kontrolę typów, testy i zwykłą grę. Niech partner przejdzie fragment napisany przez inną osobę. W repo zostawcie polecenia startu, kontroli typów i sprawdzenia testów.
- Na prezentacji możecie pokazać wejście bez kryształu, wczytać przygotowany stan po walce, zapalić lampę i odebrać nagrodę. Każdy zespół prezentuje wyłącznie swój produkt.

**Orientacyjny czas zespołu:** scenariusz, projekt stanu i środowisko 2 h; terminal i ruch 2 h; rozmowy, zadania i przedmioty 2 h; walka 2 h; latarnia i finał 1 h; zapis i walidacja 2 h; testy, naprawa i pokaz 3 h. Razem około 14 godzin zegarowych pracy zespołu. Po spotkaniu zapiszcie jeden działający przypadek i pierwszy krok na następny raz.

## Pomoc do konkretnych etapów

[Uruchamianie TypeScript w Node 24](https://nodejs.org/docs/latest-v24.x/api/typescript.html) · [Odczyt wiersza w terminalu](https://nodejs.org/docs/latest-v24.x/api/readline.html) · [Odczyt i zapis plików](https://nodejs.org/docs/latest-v24.x/api/fs.html) · [Testy Node](https://nodejs.org/docs/latest-v24.x/api/test.html)
