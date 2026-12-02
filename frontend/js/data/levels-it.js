// Ścieżka dla personelu IT: Shadow IT, dostępy, CI/CD, reakcja na incydenty.

const IT_LEVEL_02 = {
  id: 2,
  label: 'POZIOM 02 : ACCESS SHADOWING',
  footerName: 'Poziom 02: Access Shadowing',
  endText: 'KONIEC POZIOMU 02',
  iconClass: 'level-icon',
  iconHTML: '&#9881;',
  questions: [
    {
      scenarioText: `Dostajesz wiadomość z helpdesku: „Pilne — potrzebujemy hasła do konta<br>
        administratora, żeby przywrócić dostęp do repo i naprawić awarię.”`,
      btnA: 'Nie podajesz danych i weryfikujesz prośbę przez oficjalny kanał',
      btnB: 'Podajesz hasło, żeby pomóc i zdążyć z naprawą',
      correctBtn: 'A',
      goodDesc: `Dobrze! Dział IT nie prosi o hasło w wiadomościach i komunikatorach.<br>
        Weryfikacja przez oficjalny kanał chroni konto i cały system.`,
      badEventDesc: `Atakujący przejęli dostęp do klucza administracyjnego!<br>
        Fałszywa prośba wykorzystała presję czasu i zaufanie do helpdesku.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: HASŁA I DOSTĘPY',
      knowledgeText: `Administrator nie prosi o hasła ani dane logowania przez komunikator lub e-mail.<br>
        Wystarczy prosty test: <strong>zweryfikuj prośbę przez oficjalny kanał</strong> i nigdy nie udostępniaj poświadczeń.`
    },
    {
      scenarioText: `W repozytorium pojawia się nieoczekiwane zaproszenie do nowego projektu.<br>
        Link prowadzi do strony logowania wyglądającej jak GitHub, ale adres URL jest lekko inny.`,
      btnA: 'Weryfikujesz adres i logujesz się tylko po sprawdzeniu oficjalnej strony',
      btnB: 'Klikasz link i podajesz dane, bo to wygląda wiarygodnie',
      correctBtn: 'A',
      goodDesc: `Świetnie! Mała różnica w adresie URL może oznaczać phishing.<br>
        Zawsze sprawdzaj dokładną domenę i loguj się ręcznie.`,
      badEventDesc: `Dane do repozytorium zostały przechwycone!<br>
        Fałszywa strona odebrała login i hasło, zanim użytkownik zorientował się w zagrożeniu.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PHISHING W GIT/CI',
      knowledgeText: `Phishing nie dotyczy tylko e-maili — działa też w repozytoriach, pull requestach i linkach do aplikacji.<br>
        <strong>Nie klikaj podejrzanych linków</strong>, sprawdź adres domeny i użyj zakładki lub oficjalnej strony.`
    },
    {
      scenarioText: `Na serwerze zbudował się nowy publiczny bucket z backupami.<br>
        Widzisz wrażliwe dane oraz pliki z konfiguracją produkcji dostępne bez uwierzytelniania.`,
      btnA: 'Zgłaszasz problem administratorowi i zamykasz dostęp',
      btnB: 'Pobierasz backup, bo „to tylko bezpieczeństwo” i szybko sprawdzisz',
      correctBtn: 'A',
      goodDesc: `Dobrze! Publiczny dostęp do danych produkcyjnych to krytyczny incydent.<br>
        Natychmiastowe zgłoszenie i usunięcie uprawnień minimalizuje szkody.`,
      badEventDesc: `Dane wrażliwe wyciekły do otwartego zasobu!<br>
        Brak kontroli dostępu spowodował dostęp do plików z konfiguracją i backupami.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CHMURA I UPRAWNIENIA',
      knowledgeText: `Każdy zasób w chmurze musi mieć ograniczone, zrozumiałe uprawnienia.<br>
        Publiczny dostęp do backupów i konfiguracji to poważny błąd, który należy zgłosić w trybie natychmiastowym.`
    },
    {
      scenarioText: `W środowisku developerskim ktoś podłącza port 22 oraz otwiera dostęp do serwera<br>
        „dla szybkiego testu” bez dokumentacji i weryfikacji.`,
      btnA: 'Zgłaszasz to do zespołu bezpieczeństwa i zamykasz port',
      btnB: 'Zostawiasz konfigurację, bo „to tylko test i nie szkodzi”',
      correctBtn: 'A',
      goodDesc: `Dobrze! Otwarty port i brak dokumentacji to świetny materiał dla atakujących.<br>
        Zabezpieczenia muszą być weryfikowane i utrzymane na bieżąco.`,
      badEventDesc: `Środowisko developerskie stało się punktem wejścia dla atakującego!<br>
        Niezabezpieczony port i słabe kontroli dostępu zwiększyły powierzchnię ataku.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: BEZPIECZEŃSTWO ŚRODOWISK',
      knowledgeText: `Każde otwarte porty, nieautoryzowane usługi lub brak dokumentacji to potencjalna luka.<br>
        To nie „mały test” — to bezpośrednie ryzyko dla środowiska produkcyjnego.`
    },
    {
      scenarioText: `Przychodzi prośba o dostęp do environment produkcyjnego z konta osoby, która<br>
        jest pod presją czasu i mówi: „To tylko chwilowo, żeby naprawić awarię”.`,
      btnA: 'Weryfikujesz tożsamość i wymagasz formalnego procesu dostępu',
      btnB: 'Udzielasz natychmiast dostępu, bo pilna awaria jest ważniejsza',
      correctBtn: 'A',
      goodDesc: `Dobrze! Dostęp do środowiska produkcyjnego musi przejść formalną weryfikację.<br>
        Presja czasu nie zwalnia z procedur bezpieczeństwa.`,
      badEventDesc: `Nieautoryzowany dostęp do produkcji został przyznany!<br>
        Manipulacja i brak procedur zwiększyły ryzyko nieuprawnionych zmian.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: SOCIAL ENGINEERING W IT',
      knowledgeText: `Atakujący często używają presji czasu i autorytetu, aby uzyskać dostęp do krytycznych zasobów.<br>
        <strong>Weryfikacja tożsamości i oficjalne procedury</strong> są niezbędne nawet w sytuacjach „pilnych”.`
    }
  ]
};

const IT_LEVEL_03 = {
  id: 3,
  label: 'POZIOM 03 : PIPELINE',
  footerName: 'Poziom 03: Pipeline',
  endText: 'KONIEC POZIOMU 03',
  iconClass: 'level-icon',
  iconHTML: '&#9881;',
  questions: [
    {
      scenarioText: `Podczas przeglądu pull requestu zauważasz w kodzie klucz API<br>
        zapisany bezpośrednio w pliku konfiguracyjnym.`,
      btnA: 'Blokujesz merge, zgłaszasz sekret i prosisz o jego unieważnienie',
      btnB: 'Akceptujesz zmianę — repozytorium jest prywatne',
      correctBtn: 'A',
      goodDesc: `Dobrze! Prywatne repozytorium nie jest bezpiecznym miejscem na sekrety.<br>
        Klucz należy unieważnić i przenieść do zatwierdzonego magazynu sekretów.`,
      badEventDesc: `Sekret został zapisany w historii repozytorium!<br>
        Usunięcie go z ostatniej zmiany nie unieważnia ujawnionego klucza.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: SEKRETY W KODZIE',
      knowledgeText: `Nie umieszczaj kluczy API, haseł ani tokenów w kodzie lub repozytorium.<br>
        Ujawniony sekret należy <strong>unieważnić i wymienić</strong>, a następnie przechowywać w zatwierdzonym magazynie sekretów.`
    },
    {
      scenarioText: `W pipeline pojawia się nowa, nieznana akcja zewnętrzna.<br>
        Jej autor i wersja nie zostały zweryfikowane.`,
      btnA: 'Dodajesz ją od razu, żeby szybciej zakończyć build',
      btnB: 'Weryfikujesz źródło i wersję zgodnie z procedurą zespołu',
      correctBtn: 'B',
      goodDesc: `Dobrze! Zależności i akcje CI powinny pochodzić ze sprawdzonych źródeł.<br>
        Weryfikacja ogranicza ryzyko uruchomienia niepożądanego kodu.`,
      badEventDesc: `Pipeline uruchamia niezweryfikowany kod zewnętrzny!<br>
        Taka zmiana może narazić proces budowania i dostępne mu uprawnienia.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ZALEŻNOŚCI CI',
      knowledgeText: `Przed dodaniem zależności lub akcji CI sprawdź jej źródło, wersję i wymagane uprawnienia.<br>
        Stosuj zatwierdzone wersje i przegląd zmian zgodnie z praktykami zespołu.`
    },
    {
      scenarioText: `W logach zadania CI widzisz fragment wartości tokenu dostępowego.<br>
        Logi są dostępne dla zespołu.`,
      btnA: 'Zgłaszasz ujawnienie, unieważniasz token i zabezpieczasz logi',
      btnB: 'Zostawiasz logi — token jest widoczny tylko częściowo',
      correctBtn: 'A',
      goodDesc: `Dobrze! Ujawniony token należy traktować jako skompromitowany.<br>
        Szybkie unieważnienie i ograniczenie dostępu zmniejsza ryzyko.`,
      badEventDesc: `Token pozostał aktywny w dostępnych logach!<br>
        Nawet częściowo ujawnione poświadczenia wymagają reakcji i weryfikacji.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: LOGI I TOKENY',
      knowledgeText: `Logi nie powinny zawierać sekretów. Po wykryciu ujawnienia zgłoś incydent,<br>
        <strong>unieważnij token</strong> i usuń lub ogranicz dostęp do wrażliwych logów zgodnie z procedurą.`
    },
    {
      scenarioText: `Otrzymujesz prośbę o wdrożenie zmiany na produkcję z pominięciem<br>
        wymaganych zatwierdzeń, bo „poprawka jest pilna”.`,
      btnA: 'Wdrażasz zmianę, żeby nie opóźniać naprawy',
      btnB: 'Korzystasz z zatwierdzonej ścieżki awaryjnej i wymaganych kontroli',
      correctBtn: 'B',
      goodDesc: `Dobrze! Pilna zmiana nadal wymaga kontrolowanego i udokumentowanego procesu.<br>
        Procedura awaryjna pozwala działać szybko bez pomijania zabezpieczeń.`,
      badEventDesc: `Zmiana trafiła na produkcję bez wymaganych kontroli!<br>
        Brak przeglądu i śladu zatwierdzeń zwiększa ryzyko awarii i nieautoryzowanych zmian.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: WDROŻENIA PRODUKCYJNE',
      knowledgeText: `Nie omijaj zatwierdzeń ani przeglądu zmian. W sytuacji awaryjnej użyj<br>
        <strong>udokumentowanej procedury awaryjnej</strong>, która zachowuje wymagane kontrole.`
    },
    {
      scenarioText: `Skaner zależności zgłasza krytyczną podatność w bibliotece używanej<br>
        przez usługę produkcyjną.`,
      btnA: 'Oceniasz wpływ, zgłaszasz problem i wdrażasz poprawkę zatwierdzonym procesem',
      btnB: 'Ignorujesz alert — aplikacja działa poprawnie',
      correctBtn: 'A',
      goodDesc: `Dobrze! Alert trzeba ocenić i obsłużyć w kontrolowany sposób.<br>
        Weryfikacja poprawki i wdrożenie zgodnie z procesem ograniczają ryzyko.`,
      badEventDesc: `Krytyczny alert pozostał bez obsługi!<br>
        Poprawne działanie aplikacji nie oznacza, że podatność jest nieszkodliwa.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PODATNE ZALEŻNOŚCI',
      knowledgeText: `Oceniaj podatne zależności pod kątem użycia i wpływu na usługę.<br>
        Zgłaszaj krytyczne ryzyko, aktualizuj zgodnie z procedurą i sprawdź wynik po wdrożeniu.`
    }
  ]
};

const IT_LEVEL_04 = {
  id: 4,
  label: 'POZIOM 04 : INCIDENT RESPONSE',
  footerName: 'Poziom 04: Incident Response',
  endText: 'KONIEC POZIOMU 04',
  iconClass: 'level-icon',
  iconHTML: '&#9881;',
  questions: [
    {
      scenarioText: `Otrzymujesz kilka nieoczekiwanych powiadomień MFA,<br>
        choć nie próbujesz logować się do żadnego systemu.`,
      btnA: 'Zatwierdzasz jedno z nich, żeby powiadomienia przestały przychodzić',
      btnB: 'Odrzucasz prośby i zgłaszasz je zespołowi bezpieczeństwa',
      correctBtn: 'B',
      goodDesc: `Dobrze! Nie zatwierdzaj nieoczekiwanych próśb MFA.<br>
        Mogą oznaczać, że ktoś próbuje użyć Twoich danych logowania.`,
      badEventDesc: `Nieoczekiwane logowanie zostało zatwierdzone!<br>
        Akceptacja prośby MFA, której samodzielnie nie rozpoczęto, może dać dostęp do konta.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: NIEOCZEKIWANE MFA',
      knowledgeText: `Zatwierdzaj MFA wyłącznie dla logowania, które samodzielnie rozpocząłeś.<br>
        Odrzuć nieoczekiwane prośby, zgłoś je i postępuj zgodnie z procedurą ochrony konta.`
    },
    {
      scenarioText: `Monitoring wskazuje nietypowe logowanie uprzywilejowanego konta<br>
        z lokalizacji i urządzenia, których nie rozpoznajesz.`,
      btnA: 'Weryfikujesz alert i zgłaszasz go zgodnie z procedurą reagowania',
      btnB: 'Zamykasz alert — konto należy do administratora',
      correctBtn: 'A',
      goodDesc: `Dobrze! Alert dotyczący konta uprzywilejowanego wymaga weryfikacji.<br>
        Użyj zatwierdzonego kanału i zachowaj szczegóły zdarzenia.`,
      badEventDesc: `Podejrzane logowanie pozostało bez weryfikacji!<br>
        Sam fakt, że konto jest znane, nie potwierdza, że używa go jego właściciel.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ALERTY LOGOWANIA',
      knowledgeText: `Weryfikuj nietypowe logowania, zwłaszcza do kont uprzywilejowanych.<br>
        Zgłaszaj alert właściwym osobom i zachowuj informacje potrzebne do analizy zdarzenia.`
    },
    {
      scenarioText: `Współpracownik informuje, że jego laptop nagle zaczął działać nietypowo<br>
        i pojawił się komunikat żądający okupu za pliki.`,
      btnA: 'Odłączasz urządzenie od sieci zgodnie z procedurą i pilnie zgłaszasz incydent',
      btnB: 'Uruchamiasz ponownie komputer i próbujesz samodzielnie usunąć komunikat',
      correctBtn: 'A',
      goodDesc: `Dobrze! Podejrzenie ransomware wymaga szybkiego zgłoszenia i ograniczenia łączności<br>
        zgodnie z procedurą organizacji.`,
      badEventDesc: `Podejrzane urządzenie pozostało podłączone do sieci!<br>
        Samodzielne działania mogą utrudnić reakcję i zwiększyć skutki incydentu.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PODEJRZENIE RANSOMWARE',
      knowledgeText: `Postępuj według firmowej procedury reagowania. Zgłoś incydent niezwłocznie<br>
        i nie podejmuj działań, które mogą zatrzeć ślady lub rozszerzyć skutki zdarzenia.`
    },
    {
      scenarioText: `Podczas analizy zgłoszenia zauważasz, że istotne logi z systemu<br>
        zaczynają znikać lub są nadpisywane.`,
      btnA: 'Zapisujesz istotne szczegóły i eskalujesz problem zespołowi reagowania',
      btnB: 'Czyścisz pozostałe logi, aby zrobić miejsce na nowe',
      correctBtn: 'A',
      goodDesc: `Dobrze! Logi mogą być ważnym materiałem do ustalenia przebiegu zdarzenia.<br>
        Eskaluj problem i zabezpiecz informacje zgodnie z procedurą.`,
      badEventDesc: `Dane potrzebne do analizy incydentu zostały utracone!<br>
        Usuwanie logów może uniemożliwić odtworzenie zdarzeń i ocenę ich wpływu.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ZABEZPIECZANIE LOGÓW',
      knowledgeText: `Nie usuwaj ani nie modyfikuj logów związanych z incydentem.<br>
        Zabezpieczaj je i przekazuj uprawnionemu zespołowi zgodnie z procedurą organizacji.`
    },
    {
      title: 'INCYDENT: PODEJRZANA ZMIANA NA PRODUKCJI',
      scenarioText: `Po wdrożeniu aplikacji monitoring zgłasza nietypowe błędy.<br>
        Nie wiadomo jeszcze, czy przyczyną jest zmiana, czy inne zdarzenie.`,
      steps: [
        {
          scenarioText: `Pierwsze logi wskazują, że błędy zaczęły się tuż po wdrożeniu.<br>
            Jaki jest Twój pierwszy krok?`,
          btnA: 'Zachowujesz informacje o wdrożeniu i zgłaszasz incydent właściwemu zespołowi',
          btnB: 'Usuwasz logi błędów, żeby ograniczyć szum w monitoringu',
          correctBtn: 'A',
          goodDesc: `Dobrze! Zgłoszenie i zachowanie kontekstu pomagają zespołowi ocenić sytuację.`,
          badEventDesc: `Ważny kontekst diagnostyczny mógł zostać utracony.`,
          clue: `Sprawdź, co warto zachować, aby inni mogli odtworzyć przebieg zdarzeń.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZACHOWAJ KONTEKST',
          knowledgeText: `Nie usuwaj logów. Zapisz czas, zakres obserwowanych objawów i powiązane wdrożenie.`
        },
        {
          scenarioText: `Zespół potwierdza, że trwa analiza.<br>
            Pojawia się sugestia, aby samodzielnie zmienić konfigurację produkcji.`,
          btnA: 'Wprowadzasz zmianę bez uzgodnienia, żeby szybko sprawdzić hipotezę',
          btnB: 'Koordynujesz dalsze działania z zespołem i stosujesz zatwierdzoną procedurę',
          correctBtn: 'B',
          goodDesc: `Dobrze! Zmiany w trakcie incydentu powinny być skoordynowane i udokumentowane.`,
          badEventDesc: `Nieuzgodniona zmiana mogłaby utrudnić analizę lub zwiększyć wpływ zdarzenia.`,
          clue: `Pomyśl, jak uniknąć dodatkowych zmian, które zaciemnią obraz sytuacji.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: KOORDYNUJ DZIAŁANIA',
          knowledgeText: `Podczas incydentu działaj przez uzgodniony kanał i nie omijaj procedur zmian.`
        },
        {
          scenarioText: `Po przywróceniu stabilności usługi trzeba zamknąć zgłoszenie.<br>
            Zespół nie opisał jeszcze przyczyny ani wykonanych działań.`,
          btnA: 'Zamykasz zgłoszenie, bo usługa już działa',
          btnB: 'Dokumentujesz ustalenia i przekazujesz je do formalnego przeglądu',
          correctBtn: 'B',
          goodDesc: `Dobrze! Przywrócenie usługi to nie koniec obsługi incydentu.`,
          badEventDesc: `Zamknięcie bez podsumowania utrudniłoby wyciągnięcie wniosków i zapobieganie powtórkom.`,
          clue: `Przywrócenie usługi i zakończenie analizy to dwa różne etapy.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZAMKNIJ Z PEŁNYM OBRAZEM',
          knowledgeText: `Udokumentuj wpływ, działania i ustalenia. Zamknij sprawę zgodnie z kryteriami organizacji.`
        }
      ],
      summary: {
        intro: `Dobra obsługa incydentu to uporządkowane działania, nie pochopne zmiany.`,
        points: [
          'Zachowaj logi i informacje potrzebne do odtworzenia zdarzeń.',
          'Koordynuj działania oraz stosuj zatwierdzone procedury.',
          'Udokumentuj ustalenia przed formalnym zamknięciem zgłoszenia.'
        ],
        takeaway: `Najpierw zachowaj kontekst, działaj wspólnie z zespołem, a potem udokumentuj wnioski.`
      }
    },
    {
      scenarioText: `Po incydencie zespół proponuje natychmiast zamknąć zgłoszenie,<br>
        choć nie ustalono jeszcze przyczyny ani zakresu zdarzenia.`,
      btnA: 'Zamykasz zgłoszenie — usługa znów działa',
      btnB: 'Dokumentujesz ustalenia i czekasz na ocenę oraz formalne zamknięcie',
      correctBtn: 'B',
      goodDesc: `Dobrze! Przywrócenie działania usługi nie zastępuje analizy incydentu.<br>
        Udokumentowane ustalenia pomagają ograniczyć ryzyko powtórki.`,
      badEventDesc: `Incydent zamknięto bez ustalenia przyczyny i zakresu!<br>
        Nierozpoznany problem może pozostać aktywny lub powrócić.`,
      knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ZAMYKANIE INCYDENTU',
      knowledgeText: `Zamknięcie incydentu powinno opierać się na udokumentowanej analizie,<br>
        ocenie skutków i spełnieniu kryteriów organizacji — nie tylko na przywróceniu usługi.`
    }
  ]
};

const IT_LEVEL_01 = {
  id: 1,
  label: 'POZIOM 01 : SHADOW IT',
  footerName: 'Poziom 01: Shadow IT',
  endText: 'KONIEC POZIOMU 01',
  iconClass: 'level-icon',
  iconHTML: '&#9881;',
  questions: [
    {
      title: 'SPRAWA 1: DOSTĘP, KTÓRY NIE WYGASŁ',
      scenarioText: `Po zakończeniu projektu przegląd wykazuje nadal aktywne konto<br>
        z uprawnieniami administratora. Wpis nie ma aktualnego właściciela.`,
      steps: [
        {
          scenarioText: `Nie ma potwierdzenia, czy konto jest jeszcze potrzebne.<br>
            Co robisz najpierw?`,
          btnA: 'Ustalasz właściciela systemu i weryfikujesz cel oraz zakres dostępu',
          btnB: 'Usuwasz konto od razu, bez sprawdzenia zależności',
          correctBtn: 'A',
          goodDesc: `Dobrze! Najpierw ustal kontekst i właściciela, aby reakcja była bezpieczna.`,
          badEventDesc: `Niezweryfikowane usunięcie dostępu mogłoby przerwać zależną usługę lub utrudnić reakcję.`,
          clue: `Brak właściciela w rejestrze to sygnał do wyjaśnienia, nie pełna wiedza o użyciu konta.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZWERYFIKUJ WŁAŚCICIELA',
          knowledgeText: `Potwierdź właściciela zasobu, uzasadnienie dostępu i ewentualne zależności zatwierdzonym kanałem.`
        },
        {
          scenarioText: `Właściciel potwierdza, że dostęp przyznano na czas projektu,<br>
            ale nie ma pewności, czy później był używany.`,
          btnA: 'Pozostawiasz uprawnienia bez zmian, żeby uniknąć ryzyka przerwy',
          btnB: 'Zlecasz przegląd uprawnień i dostępnych zapisów aktywności',
          correctBtn: 'B',
          goodDesc: `Dobrze! Przegląd pomaga potwierdzić, czy dostęp ma nadal uzasadnienie.`,
          badEventDesc: `Nieaktualne uprawnienia pozostałyby aktywne bez właściciela ani oceny potrzeby.`,
          clue: `Czasowe uprawnienia powinny mieć potwierdzony cel i termin przeglądu.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: SPRAWDŹ POTRZEBĘ',
          knowledgeText: `Skorzystaj z zatwierdzonych zapisów i procesu przeglądu dostępu; nie udostępniaj poświadczeń.`
        },
        {
          scenarioText: `Przegląd potwierdza, że projekt się zakończył i konto nie jest już potrzebne.`,
          btnA: 'Koordynujesz odebranie dostępu, wymianę poświadczeń według procedury i dokumentujesz wynik',
          btnB: 'Usuwasz tylko wpis z rejestru, pozostawiając dostęp na wypadek przyszłych prac',
          correctBtn: 'A',
          goodDesc: `Dobrze! Niepotrzebny dostęp należy odebrać w kontrolowany i udokumentowany sposób.`,
          badEventDesc: `Usunięcie samego wpisu ukryłoby problem, ale nie odebrałoby aktywnego dostępu.`,
          clue: `Zamknięcie sprawy powinno obejmować rzeczywistą zmianę dostępu i pozostawić ślad.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZAMKNIJ DOSTĘP',
          knowledgeText: `Odbierz zbędne uprawnienia zatwierdzonym procesem, obsłuż powiązane poświadczenia i zachowaj dokumentację.`
        }
      ],
      summary: {
        intro: `Dostęp tymczasowy wymaga właściciela, uzasadnienia i faktycznego terminu wygaśnięcia.`,
        points: [
          'Ustal właściciela i zależności przed zmianą uprawnień.',
          'Zweryfikuj, czy dostęp jest nadal potrzebny.',
          'Odbierz zbędny dostęp i udokumentuj wykonane działania.'
        ],
        takeaway: `Nie zostawiaj dostępu „na wszelki wypadek” — przeglądaj go i zamykaj zgodnie z procedurą.`
      }
    },
    {
      title: 'SPRAWA 2: TESTOWA MASZYNA W CHMURZE',
      scenarioText: `W zestawieniu zasobów pojawia się nowe środowisko testowe.<br>
        Nie ma przypisanego właściciela ani zgłoszenia do zespołu IT.`,
      steps: [
        {
          scenarioText: `Nie wiesz jeszcze, kto uruchomił maszynę ani do czego służy.<br>
            Jaki jest właściwy pierwszy krok?`,
          btnA: 'Zapisujesz znalezisko i kontaktujesz się z zespołem, który może być właścicielem',
          btnB: 'Zakładasz, że to atak i wyłączasz wszystkie podobne zasoby',
          correctBtn: 'A',
          goodDesc: `Dobrze! Najpierw potwierdź właściciela i przeznaczenie — sama nieznana pozycja nie przesądza o incydencie.`,
          badEventDesc: `Pochopne wyłączenie mogłoby przerwać pracę lub utrudnić ustalenie kontekstu.`,
          clue: `Traktuj brak informacji jako lukę do wyjaśnienia, a nie dowód złośliwego działania.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZBIERZ KONTEKST',
          knowledgeText: `Udokumentuj zasób i poproś o potwierdzenie właściciela oraz celu właściwym kanałem.`
        },
        {
          scenarioText: `Zespół potwierdza, że utworzył środowisko, bo zatwierdzenie oficjalnego<br>
            środowiska trwało zbyt długo. W maszynie mogą być dane firmowe.`,
          btnA: 'Kopiujesz tam dodatkowe dane produkcyjne, by łatwiej odtworzyć test',
          btnB: 'Ustalasz, jakie dane i kontrole są obecnie używane, i zgłaszasz potrzebę zespołowi IT',
          correctBtn: 'B',
          goodDesc: `Dobrze! Rozpoznaj rzeczywistą potrzebę i zakres danych, zanim zaplanujesz bezpieczne przeniesienie.`,
          badEventDesc: `Dodanie kolejnych danych do niezweryfikowanego środowiska zwiększyłoby ryzyko ich utraty lub ujawnienia.`,
          clue: `Masz już informację o powodzie uruchomienia. Sprawdź teraz zakres danych i brakujące zabezpieczenia.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: OCEŃ DANE I POTRZEBĘ',
          knowledgeText: `Nie przenoś danych do niezarządzanego zasobu. Ustal ich wrażliwość i zaangażuj właściciela oraz IT.`
        },
        {
          scenarioText: `Zespół potrzebuje nadal środowiska do testów, ale nie wymaga<br>
            tej konkretnej maszyny ani jej ustawień.`,
          btnA: 'Pomagasz przenieść pracę do zatwierdzonego środowiska, a zasób zamykacie po sprawdzeniu zależności',
          btnB: 'Zostawiasz maszynę włączoną, bo ktoś może jeszcze jej potrzebować',
          correctBtn: 'A',
          goodDesc: `Dobrze! Rozwiązujesz potrzebę zespołu, jednocześnie ograniczając liczbę niezarządzanych zasobów.`,
          badEventDesc: `Pozostawiony bez właściciela zasób mógłby zostać zapomniany i nieobjęty przeglądem.`,
          clue: `Dobre rozwiązanie usuwa przyczynę obejścia procesu, nie tylko samą maszynę.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZASTĄP I POSPRZĄTAJ',
          knowledgeText: `Przenieś pracę do wspieranego środowiska i usuń niepotrzebny zasób po zatwierdzonej weryfikacji.`
        }
      ],
      summary: {
        intro: `Nieznany zasób wymaga rozpoznania i uporządkowania, a nie automatycznego obwiniania zespołu.`,
        points: [
          'Potwierdź właściciela, przeznaczenie i używane dane.',
          'Zgłoś potrzebę, która doprowadziła do uruchomienia obejścia.',
          'Przenieś pracę do zarządzanego środowiska i zamknij zbędny zasób.'
        ],
        takeaway: `Widoczność i współpraca pomagają ograniczyć ryzyko bez blokowania uzasadnionej pracy.`
      }
    },
    {
      title: 'SPRAWA 3: DZIWNE PRZERWY W DZIAŁANIU',
      scenarioText: `Monitoring pokazuje krótkie przerwy i spowolnienia.<br>
        Zespół nie zna jeszcze ich przyczyny.`,
      steps: [
        {
          scenarioText: `Pojawiły się dwa krótkie alerty, ale nie ma potwierdzenia<br>
            awarii ani związku z nieznaną usługą.`,
          btnA: 'Zapisujesz czas i zakres objawów, traktując je jako sygnał do sprawdzenia',
          btnB: 'Ogłaszasz, że przyczyną jest nieautoryzowany system',
          correctBtn: 'A',
          goodDesc: `Dobrze! Objaw jest wskazówką do zbadania, ale sam nie dowodzi przyczyny.`,
          badEventDesc: `Przedwczesne przypisanie przyczyny może skierować zespół na błędny trop.`,
          clue: `Oddziel to, co monitoring faktycznie pokazał, od tego, co dopiero podejrzewasz.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: FAKT CZY HIPOTEZA?',
          knowledgeText: `Zapisz obserwowane objawy i czas ich wystąpienia. Nie wyciągaj wniosków bez dodatkowych danych.`
        },
        {
          scenarioText: `W okolicy czasu alertów pojawia się w inwentarzu nieopisany<br>
            zasób, ale nie ma jeszcze potwierdzenia, że jest z nimi powiązany.`,
          btnA: 'Zamykasz alert, bo nie ma dowodu na związek',
          btnB: 'Porównujesz dostępne informacje i prosisz właścicieli o weryfikację zasobu',
          correctBtn: 'B',
          goodDesc: `Dobrze! Weryfikacja pozwala sprawdzić możliwy związek bez mylenia korelacji z przyczyną.`,
          badEventDesc: `Zamknięcie alertu bez sprawdzenia pozostawiłoby niewyjaśniony sygnał i zasób.`,
          clue: `Zbieżność czasowa uzasadnia sprawdzenie, ale nie przesądza o przyczynie.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: SPRAWDŹ, NIE ZAKŁADAJ',
          knowledgeText: `Porównaj inwentarz, zgłoszone zmiany i informacje od właścicieli. Zapisz, co jest potwierdzone.`
        },
        {
          scenarioText: `Właściciel potwierdza, że zasób uruchomiono bez zgłoszenia,<br>
            aby ominąć opóźnienie w uzyskaniu narzędzia.`,
          btnA: 'Zgłaszasz sytuację, ustalasz wpływ z IT i pomagasz znaleźć zatwierdzoną alternatywę',
          btnB: 'Blokujesz pracownikowi dostęp do wszystkich narzędzi bez rozmowy z zespołem',
          correctBtn: 'A',
          goodDesc: `Dobrze! Reakcja powinna wyjaśnić ryzyko i rozwiązać potrzebę, która doprowadziła do obejścia.`,
          badEventDesc: `Sama kara lub blokada nie wyjaśnia problemu i może zachęcić do ukrywania podobnych obejść.`,
          clue: `Celem jest zarówno ustalenie wpływu zasobu, jak i zmniejszenie szansy na powtórzenie sytuacji.`,
          knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: REAGUJ BEZ OBWINIANIA',
          knowledgeText: `Zgłoś i oceń zasób zgodnie z procedurą. Porozmawiaj o potrzebie i pomóż znaleźć wspierane rozwiązanie.`
        }
      ],
      summary: {
        intro: `Krótkie przerwy są sygnałem do sprawdzenia, nie samodzielnym dowodem na Shadow IT.`,
        points: [
          'Zapisz fakty i oddziel je od hipotez.',
          'Sprawdź inwentarz oraz możliwe powiązania z innymi zdarzeniami.',
          'Współpracuj z właścicielem i IT, by ocenić zasób oraz rozwiązać przyczynę obejścia.'
        ],
        takeaway: `Najpierw weryfikuj dowody; potem reaguj proporcjonalnie i usuwaj źródło problemu.`
      }
    }
  ]
};

export const IT_LEVELS = [IT_LEVEL_01, IT_LEVEL_02, IT_LEVEL_03, IT_LEVEL_04];
