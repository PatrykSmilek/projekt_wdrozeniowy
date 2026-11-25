const LEVELS = [
  // ── POZIOM 01: BRAMA ── Tailgating ──────────────────────
  {
    id: 1,
    label: 'POZIOM 01 : BRAMA',
    footerName: 'Poziom 01: Brama',
    endText: 'KONIEC POZIOMU 01',
    iconClass: 'door-icon',
    iconHTML: '<div class="door-shape"></div>',
    questions: [
      {
        scenarioText: `Stoisz przed wejściem do biura.<br>
          Uśmiechnięta osoba z dwiema kawami prosi Cię<br>
          o przytrzymanie drzwi i wpuszczenie bez odbijania karty.`,
        btnA: 'Wpuść osobę bez karty',
        btnB: 'Odmów i poproś o kartę',
        correctBtn: 'B',
        goodDesc: `Poprosiłeś/aś osobę o samodzielne odbicie karty.<br>
          Twoja czujność chroni strefę przed nieautoryzowanym dostępem.`,
        badEventDesc: `Intruz wszedł do biura!<br>
          Nieznana osoba uzyskała nieautoryzowany dostęp do strefy chronionej.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING – DRZWI WEJŚCIOWE',
        knowledgeText: `Tailgating to atak, w którym nieuprawniona osoba wchodzi do chronionej strefy za
          autoryzowanym pracownikiem. Każdy pracownik <strong>MUSI</strong> samodzielnie odbić kartę
          dostępu — uprzejmość bywa pułapką!`
      },
      {
        scenarioText: `Wychodzisz z serwerowni.<br>
          Mężczyzna w roboczym kombinezonie mówi:<br>
          „Hej, poczekaj — właśnie mi padła karta, muszę coś sprawdzić."`,
        btnA: 'Zamknij drzwi i skieruj go do ochrony',
        btnB: 'Przytrzymaj drzwi i wpuść go',
        correctBtn: 'A',
        goodDesc: `Dobrze! Bez ważnej karty nikt nie wchodzi do serwerowni.<br>
          Ochrona zweryfikuje tożsamość i uprawnienia tej osoby.`,
        badEventDesc: `Nieuprawniona osoba dostała się do serwerowni!<br>
          Fizyczny dostęp do serwerów to krytyczne zagrożenie dla całej infrastruktury IT firmy.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING – SERWEROWNIA',
        knowledgeText: `Serwerownia to jeden z najcenniejszych zasobów firmy. Nawet jeśli ktoś
          wygląda jak technik — bez ważnej karty nie ma wstępu.
          <strong>Skieruj każdą nieautoryzowaną osobę do ochrony.</strong>`
      },
      {
        scenarioText: `Przejeżdżasz kartą przez szlaban parkingu firmowego.<br>
          Gdy brama się unosi, samochód za Tobą przyspiesza<br>
          i wjeżdża na teren firmy, nie używając własnej karty.`,
        btnA: 'Nie reagujesz — pewnie to pracownik',
        btnB: 'Zatrzymujesz się i zgłaszasz incydent ochronie',
        correctBtn: 'B',
        goodDesc: `Świetna reakcja! Każdy pojazd musi samodzielnie autoryzować wjazd.<br>
          Zgłoszenie incydentu ochronie to właściwe działanie.`,
        badEventDesc: `Nieznany pojazd swobodnie porusza się po terenie firmy!<br>
          Nieuprawniony wjazd to poważne naruszenie bezpieczeństwa fizycznego obiektu.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING – PARKING',
        knowledgeText: `Tailgating nie dotyczy tylko drzwi — obejmuje też bramy i szlabany.
          Każdy pojazd <strong>MUSI</strong> samodzielnie autoryzować wjazd.
          Reaguj i zgłaszaj ochronie, nawet jeśli wydaje Ci się to błahe.`
      },
      {
        scenarioText: `Jesteś w windzie jadącej na piętro z ograniczonym dostępem.<br>
          Tuż przed zamknięciem drzwi wpada nieznajoma osoba:<br>
          „Przyłóż kartę do czytnika? Moja nie działa od rana, spieszę się."`,
        btnA: 'Odmawiasz i sugerujesz kontakt z recepcją',
        btnB: 'Przykładasz kartę — brzmi pilnie',
        correctBtn: 'A',
        goodDesc: `Dobrze! Karta dostępu jest przypisana tylko do Ciebie.<br>
          Recepcja lub ochrona rozwiążą problem tej osoby właściwą drogą.`,
        badEventDesc: `Twoja karta wprowadziła nieuprawnioną osobę na chronione piętro!<br>
          Użyczenie karty dostępu narusza politykę bezpieczeństwa firmy.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING – WINDA',
        knowledgeText: `Karta dostępu jest przypisana do konkretnej osoby —
          <strong>nigdy jej nie użyczaj</strong>, nawet jeśli prośba brzmi wiarygodnie.
          Pilność i presja czasu to klasyczne techniki manipulacji socjotechnicznej.`
      },
      {
        scenarioText: `Kończysz dzień i wychodzisz ze strefy biurowej.<br>
          Koleżanka z innego działu prosi:<br>
          „Przyłóż kartę za mnie przy wyjściu — moja utknęła w szafce na górze."`,
        btnA: 'Przykładasz kartę — przecież ją znasz',
        btnB: 'Odmawiasz — każdy sam rejestruje swoje wyjście',
        correctBtn: 'B',
        goodDesc: `Właśnie tak! Każde odbicie karty rejestruje Twoją tożsamość.<br>
          Nie bierz odpowiedzialności za działania innych osób w systemie.`,
        badEventDesc: `Twoja karta zarejestrowała nieautoryzowane wyjście!<br>
          System nie wie, kto faktycznie opuścił strefę — utrudni to śledzenie incydentów.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING – KARTA DOSTĘPU',
        knowledgeText: `Każde odbicie karty przypisuje zdarzenie do Twojej tożsamości.
          Użyczenie karty zaburza logi bezpieczeństwa i naraża Cię na odpowiedzialność
          za działania innej osoby. <strong>Znać z widzenia ≠ mieć autoryzację.</strong>`
      }
    ]
  },

  // ── POZIOM 02: PULPIT ── Phishing i socjotechnika ────────
  {
    id: 2,
    label: 'POZIOM 02 : PULPIT',
    footerName: 'Poziom 02: Pulpit',
    endText: 'KONIEC POZIOMU 02',
    iconClass: 'level-icon',
    iconHTML: '&#9993;',
    questions: [
      {
        scenarioText: `Dostajesz e-mail z adresu łudząco podobnego do e-maila Twojego prezesa.<br>
          Treść: „Pilne — przelej zaliczkę 8 000 zł na nowe konto klienta.<br>
          Jestem na spotkaniu i nie odbieram telefonów. Szczegóły w załączniku."`,
        btnA: 'Realizujesz przelew — prezes kazał, sprawa pilna',
        btnB: 'Weryfikujesz prośbę, dzwoniąc bezpośrednio do prezesa',
        correctBtn: 'B',
        goodDesc: `Świetnie! Weryfikacja przez inny kanał to jedyna bezpieczna droga.<br>
          Atakujący liczą właśnie na pośpiech i autorytet "szefa".`,
        badEventDesc: `Firma straciła pieniądze na konto przestępców!<br>
          To klasyczny atak CEO Fraud — przelew trafił do atakującego, nie do klienta.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CEO FRAUD / BEC',
        knowledgeText: `Business Email Compromise (BEC) to atak, w którym przestępca podszywa się pod
          przełożonego i nakłania do pilnego przelewu. Zawsze weryfikuj takie prośby
          <strong>przez inny kanał</strong> (telefon, spotkanie) — nigdy przez odpowiedź na tego samego e-maila.`
      },
      {
        scenarioText: `Na firmowym Slacku pojawia się wiadomość od konta „Dyrektor IT":<br>
          „Pilne — mamy poważną awarię systemu. Potrzebuję Twojego hasła<br>
          do sieci, żeby szybko przywrócić dostęp. Proszę o natychmiastową odpowiedź."`,
        btnA: 'Odmawiasz — IT nigdy nie pyta o hasła',
        btnB: 'Podajesz hasło — przecież to dyrektor IT',
        correctBtn: 'A',
        goodDesc: `Dokładnie tak! Dział IT <strong>nigdy</strong> nie potrzebuje Twojego hasła.<br>
          Zgłoś podejrzane konto administratorowi systemu.`,
        badEventDesc: `Atakujący przejął dostęp do Twojego konta!<br>
          Fałszywe konto na Slacku wyłudziło Twoje hasło metodą phishingu wewnętrznego.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PHISHING WEWNĘTRZNY',
        knowledgeText: `Dział IT <strong>nigdy nie pyta o hasła</strong> — ani przez e-mail, ani przez komunikator.
          Jeśli ktoś tego wymaga, to jest to atak. Zgłoś incydent do IT
          i zmień hasło przez oficjalny portal firmowy.`
      },
      {
        scenarioText: `Dostajesz e-mail od „Zespołu HR": „Nowy system urlopowy jest już dostępny!<br>
          Zaloguj się tutaj, aby sprawdzić swój urlop." Link prowadzi do strony<br>
          identycznej z firmowym portalem, ale adres URL jest nieco inny niż zwykle.`,
        btnA: 'Logujesz się — HR musiało wdrożyć nowy system',
        btnB: 'Zamykasz stronę i zgłaszasz e-mail do działu IT',
        correctBtn: 'B',
        goodDesc: `Dobrze! Zawsze sprawdzaj adres URL przed podaniem danych logowania.<br>
          Nawet jedna zmieniona litera w adresie to pułapka.`,
        badEventDesc: `Twoje dane logowania zostały skradzione!<br>
          Strona-pułapka przechwytuje login i hasło, zanim cokolwiek wyśle do prawdziwego systemu.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CREDENTIAL HARVESTING',
        knowledgeText: `Atakujący tworzą strony bliźniaczo podobne do prawdziwych portali firmowych.
          Zawsze <strong>sprawdzaj dokładny adres URL</strong> przed zalogowaniem.
          W razie wątpliwości wpisz adres ręcznie lub użyj zakładki — nie klikaj w linki z e-maili.`
      },
      {
        scenarioText: `Przychodzi e-mail od nieznanego adresu: „Faktura FV/2024/1147 — pilna zapłata."<br>
          Plik w załączniku nosi nazwę „Faktura.pdf.exe".<br>
          Twój kolega z księgowości nie wie nic o tej fakturze.`,
        btnA: 'Nie otwierasz i zgłaszasz e-mail do działu IT',
        btnB: 'Otwierasz plik — może to błąd, trzeba sprawdzić',
        correctBtn: 'A',
        goodDesc: `Brawo! Plik .exe ukryty za rozszerzeniem .pdf to klasyczna technika złośliwego oprogramowania.<br>
          Nigdy nie otwieraj podejrzanych załączników bez weryfikacji.`,
        badEventDesc: `Twój komputer został zainfekowany złośliwym oprogramowaniem!<br>
          Plik .exe zainstalował ransomware — pliki firmy mogą być teraz zaszyfrowane.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ZŁOŚLIWY ZAŁĄCZNIK',
        knowledgeText: `„Faktura.pdf.exe" to plik wykonywalny (program), nie PDF.
          Windows może ukrywać prawdziwe rozszerzenie pliku. Jeśli plik pochodzi od nieznanego nadawcy
          lub jest nieoczekiwany — <strong>nie otwieraj go</strong>. Zgłoś e-mail do IT.`
      },
      {
        scenarioText: `Dzwoni osoba przedstawiająca się jako pracownik banku, w którym firma ma konto.<br>
          Informuje o podejrzanej transakcji i prosi o podanie kodu SMS<br>
          „w celu weryfikacji i natychmiastowego zablokowania transakcji".`,
        btnA: 'Podajesz kod — lepiej od razu zablokować transakcję',
        btnB: 'Rozłączasz się i dzwonisz na oficjalny numer banku',
        correctBtn: 'B',
        goodDesc: `Dobrze! Kod SMS to autoryzacja — podając go, sam/a zatwierdzasz operację.<br>
          Prawdziwy bank nigdy nie prosi o kody SMS przez telefon.`,
        badEventDesc: `Przestępca autoryzował transakcję Twoim kodem SMS!<br>
          Pieniądze zostały przelane — kod, który podałeś/aś, zatwierdził operację bankową.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: VISHING',
        knowledgeText: `Vishing to phishing głosowy — atakujący dzwoni i wywiera presję czasu.
          Kod SMS to jednorazowy kod autoryzacyjny, który <strong>zatwierdza, nie blokuje</strong> transakcje.
          Nigdy go nie podawaj przez telefon. Rozłącz się i zadzwoń na numer z tyłu karty lub oficjalnej strony banku.`
      }
    ]
  }
];

// ═══════════════════════════════════════════════════════════
// ŚCIEŻKI GRY
// ═══════════════════════════════════════════════════════════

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

const TRACKS = {
  nonIT: { levels: LEVELS },
  it: { levels: [IT_LEVEL_01, IT_LEVEL_02, IT_LEVEL_03, IT_LEVEL_04] }
};

const PTS_PER_QUESTION = 10;

let security_score = 0;
let currentTrack = 'nonIT';
let currentLevel = 0;
let currentQuestion = 0;
let currentScenarioStep = 0;
let bgScene = null; // referencja do sceny Phaser

function getActiveTrack() {
  return TRACKS[currentTrack] || TRACKS.nonIT;
}

function getActiveLevel() {
  const track = getActiveTrack();
  return track.levels[Math.min(currentLevel, track.levels.length - 1)];
}

function getTrackMaxScore() {
  const decisionCount = getActiveTrack().levels.reduce(
    (total, level) => total + level.questions.reduce(
      (levelTotal, question) => levelTotal + (question.steps ? question.steps.length : 1),
      0
    ),
    0
  );
  return decisionCount * PTS_PER_QUESTION;
}

function chooseTrack(track) {
  currentTrack = track === 'it' ? 'it' : 'nonIT';
  currentLevel = 0;
  currentQuestion = 0;
  currentScenarioStep = 0;
  security_score = 0;
  updateScore();
  if (bgScene) bgScene.updateDungeonProgress(0, getTrackMaxScore());

  renderModuleSelection();
  document.getElementById('btn-path-home').classList.remove('hidden');
  showScreen('screen-modules');
}

function renderModuleSelection() {
  const list = document.getElementById('module-list');
  const levels = getActiveTrack().levels;
  const trackName = currentTrack === 'it' ? 'IT' : 'non-IT';

  document.getElementById('module-track-description').textContent =
    `Ścieżka ${trackName} · wybierz moduł, od którego chcesz zacząć.`;
  list.replaceChildren();

  levels.forEach((level, index) => {
    const decisionCount = level.questions.reduce(
      (total, question) => total + (question.steps ? question.steps.length : 1),
      0
    );
    const moduleButton = document.createElement('button');
    const title = document.createElement('span');
    const details = document.createElement('span');

    moduleButton.type = 'button';
    moduleButton.className = 'module-choice';
    title.className = 'module-choice-title';
    title.textContent = level.label;
    details.className = 'module-choice-details';
    details.textContent = `${level.questions.length} scenariuszy · ${decisionCount} decyzji`;
    moduleButton.append(title, details);
    moduleButton.addEventListener('click', () => startModule(index));
    list.appendChild(moduleButton);
  });
}

function startModule(levelIndex) {
  currentLevel = levelIndex;
  currentQuestion = 0;
  currentScenarioStep = 0;
  security_score = 0;
  updateScore();
  if (bgScene) bgScene.updateDungeonProgress(0, getTrackMaxScore());

  showScreen('screen-scenario');
  loadLevel(levelIndex);
}

function returnToPathSelection() {
  document.getElementById('btn-path-home').classList.add('hidden');
  showScreen('screen-path');
}

// ═══════════════════════════════════════════════════════════
// PHASER: scena tła (inicjalizowana raz, działa przez całą grę)
// ═══════════════════════════════════════════════════════════

class BackgroundScene extends Phaser.Scene {
  constructor() { super({ key: 'BackgroundScene' }); }

  create() {
    bgScene = this;
    this.drawBg();
    this.dungeonProgress = 0;
    this.dungeonHeight = this.scale.height < 600 ? 64 : 112;
    this.createDungeonPlaceholder();
    this.drawDungeon();
    this.loadDungeonAssets();
    this.scale.on('resize', () => {
      this.dungeonHeight = this.scale.height < 600 ? 64 : 112;
      this.drawBg();
      this.drawDungeon();
    });
  }

  createDungeonPlaceholder() {
    const palette = [
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 0 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 3 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: 0 },
      { body: 0x36b8aa, leg: 0x173b4a, armOffset: -3 }
    ];

    palette.forEach((colors, index) => {
      const pixels = this.make.graphics({ x: 0, y: 0, add: false });
      pixels.fillStyle(0x20283a, 1);
      pixels.fillRect(21, 48, 24, 5);
      pixels.fillStyle(0xe8b985, 1);
      pixels.fillRect(24, 8, 16, 15);
      pixels.fillStyle(0x332b39, 1);
      pixels.fillRect(22, 6, 20, 8);
      pixels.fillStyle(colors.body, 1);
      pixels.fillRect(21, 23, 22, 18);
      pixels.fillStyle(0x173b4a, 1);
      pixels.fillRect(18 + colors.armOffset, 25, 5, 16);
      pixels.fillRect(41 - colors.armOffset, 25, 5, 16);
      pixels.fillStyle(colors.leg, 1);
      pixels.fillRect(24 + (index % 2 ? 3 : 0), 41, 7, 11);
      pixels.fillRect(34 - (index % 2 ? 3 : 0), 41, 7, 11);
      pixels.generateTexture(`dungeon-player-placeholder-${index}`, 64, 64);
      pixels.destroy();
    });

    this.anims.create({
      key: 'dungeon-player-walk-placeholder',
      frames: [0, 1, 2, 3].map(index => ({
        key: `dungeon-player-placeholder-${index}`
      })),
      frameRate: 8,
      repeat: -1
    });
    this.player = this.add.sprite(48, 0, 'dungeon-player-placeholder-0')
      .setOrigin(0.5, 1)
      .setDepth(3)
      .play('dungeon-player-walk-placeholder');
  }

  async loadDungeonAssets() {
    let availability;
    try {
      const response = await fetch('/api/game-assets');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      availability = await response.json();
    } catch (error) {
      console.warn('Nie udało się sprawdzić assetów lochu; pozostają grafiki zastępcze.', error);
      return;
    }

    if (availability.dungeonBackground) {
      this.load.image('dungeon-background', 'assets/game/dungeon/background.png');
    }
    const animationSets = [
      { name: 'run', animations: availability.playerAnimations?.running },
      { name: 'idle', animations: availability.playerAnimations?.idle }
    ];
    animationSets.forEach(({ name, animations }) => {
      Object.entries(animations || {}).forEach(([direction, frames]) => {
        if (!Array.isArray(frames)) return;
        frames.forEach((framePath, index) => {
          this.load.image(`dungeon-player-${name}-${direction}-${index}`, framePath);
        });
      });
    });
    if (availability.playerWalk) {
      this.load.spritesheet('dungeon-player-walk', 'assets/game/characters/player/walk.png', {
        frameWidth: 64,
        frameHeight: 64
      });
    }
    if (this.load.list.size === 0) return;

    this.load.once('complete', () => {
      if (this.textures.exists('dungeon-background')) {
        this.drawDungeon();
      }
      let hasRunAnimation = false;
      animationSets.forEach(({ name, animations }) => {
        Object.entries(animations || {}).forEach(([direction, frames]) => {
          if (!Array.isArray(frames) || frames.length === 0) return;

          this.anims.create({
            key: `dungeon-player-${name}-${direction}`,
            frames: frames.map((_, index) => ({
              key: `dungeon-player-${name}-${direction}-${index}`
            })),
            frameRate: name === 'run' ? 10 : 6,
            repeat: -1
          });
          if (name === 'run') hasRunAnimation = true;
        });
      });
      if (!hasRunAnimation && this.textures.exists('dungeon-player-walk')) {
        this.anims.create({
          key: 'dungeon-player-walk',
          frames: this.anims.generateFrameNumbers('dungeon-player-walk'),
          frameRate: 8,
          repeat: -1
        });
      }
      this.playIdle();
      this.drawDungeon();
    });
    this.load.start();
  }

  playIdle() {
    const idleAnimation = this.anims.exists('dungeon-player-idle-south')
      ? 'dungeon-player-idle-south'
      : this.anims.exists('dungeon-player-idle-east')
        ? 'dungeon-player-idle-east'
        : this.anims.exists('dungeon-player-walk')
          ? 'dungeon-player-walk'
          : 'dungeon-player-walk-placeholder';
    this.player.play(idleAnimation, true);
  }

  drawBg() {
    const W = this.scale.width;
    const H = this.scale.height;
    if (this.bgGraphics) this.bgGraphics.destroy();
    const g = this.add.graphics();
    this.bgGraphics = g;

    g.fillStyle(0x0F1624, 1);
    g.fillRect(0, 0, W, H);

    g.lineStyle(1, 0x1E2D45, 0.38);
    for (let x = 0; x <= W; x += 40) g.lineBetween(x, 0, x, H);
    for (let y = 0; y <= H; y += 40) g.lineBetween(0, y, W, y);

    for (let i = 8; i >= 1; i--) {
      g.fillStyle(0x00A8FF, 0.008 * i);
      g.fillCircle(W / 2, -100, 320 + i * 70);
    }
  }

  drawDungeon(positionPlayer = true) {
    if (!this.player) return;
    if (this.dungeonGraphics) this.dungeonGraphics.destroy();
    if (this.dungeonBackground) this.dungeonBackground.destroy();

    const width = this.scale.width;
    const height = this.scale.height;
    const barTop = height - this.dungeonHeight;
    const graphics = this.add.graphics().setDepth(1);
    this.dungeonGraphics = graphics;
    const hasDungeonBackground = this.textures.exists('dungeon-background');

    if (hasDungeonBackground) {
      this.dungeonBackground = this.add.image(width / 2, barTop + this.dungeonHeight / 2, 'dungeon-background')
        .setDisplaySize(width, this.dungeonHeight)
        .setDepth(0);
    } else {
      graphics.fillStyle(0x090d16, 0.96);
      graphics.fillRect(0, barTop, width, this.dungeonHeight);
      graphics.fillStyle(0x202b3b, 1);
      graphics.fillRect(0, barTop, width, 5);
      graphics.fillStyle(0x34465b, 1);
      if (this.dungeonHeight < 100) {
        for (let x = 0; x < width; x += 48) {
          graphics.fillRect(x, barTop + 12, 34, 5);
          graphics.fillRect(x + 19, barTop + 17, 5, 11);
          graphics.fillRect(x + 8, barTop + 34, 34, 5);
          graphics.fillRect(x + 39, barTop + 39, 5, 11);
          graphics.fillRect(x, barTop + 55, 34, 5);
        }
      } else {
        for (let x = 0; x < width; x += 48) {
          graphics.fillRect(x, barTop + 17, 34, 5);
          graphics.fillRect(x + 19, barTop + 22, 5, 17);
          graphics.fillRect(x + 8, barTop + 43, 34, 5);
          graphics.fillRect(x + 39, barTop + 48, 5, 17);
          graphics.fillRect(x, barTop + 69, 34, 5);
        }
      }
    }
    const compact = this.dungeonHeight < 100;
    graphics.fillStyle(0x00a8ff, 0.16);
    graphics.fillRect(32, height - (compact ? 38 : 42), Math.max(0, width - 64), 3);
    graphics.fillStyle(0x00a8ff, 0.9);
    graphics.fillRect(32, height - (compact ? 38 : 42), Math.max(0, (width - 64) * this.dungeonProgress), 3);

    if (positionPlayer) {
      const playerSize = compact ? 36 : 64;
      this.player.setPosition(
        40 + Math.max(0, width - 80) * this.dungeonProgress,
        height - (compact ? 30 : 34)
      ).setDisplaySize(playerSize, playerSize);
    }
    this.player.setDepth(3);
  }

  updateDungeonProgress(score = 0, maxScore = 100) {
    const nextProgress = Phaser.Math.Clamp(score / maxScore, 0, 1);
    const startX = this.player.x;
    this.dungeonProgress = nextProgress;
    const targetX = 40 + Math.max(0, this.scale.width - 80) * this.dungeonProgress;

    if (this.tweens) this.tweens.killTweensOf(this.player);
    const movement = targetX - startX;
    if (Math.abs(movement) < 1) {
      this.playIdle();
      this.drawDungeon();
      return;
    }

    const direction = movement < 0 ? 'west' : 'east';
    const animationKey = `dungeon-player-run-${direction}`;
    const fallbackAnimation = this.textures.exists('dungeon-player-walk')
      ? 'dungeon-player-walk'
      : 'dungeon-player-walk-placeholder';
    this.player.play(this.anims.exists(animationKey) ? animationKey : fallbackAnimation);
    this.tweens.add({
      targets: this.player,
      x: targetX,
      duration: Math.max(180, Math.abs(targetX - startX) * 12),
      ease: 'Sine.easeInOut',
      onComplete: () => this.playIdle()
    });
    this.drawDungeon(false);
  }

  flashRed() { this.cameras.main.flash(350, 255, 40, 70, false); }
  flashGreen() { this.cameras.main.flash(400, 0, 190, 140, false); }
}

const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#0F1624',
  parent: 'phaser-bg',
  scene: [BackgroundScene],
  scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NONE },
  render: { antialias: false, pixelArt: true, roundPixels: true }
});

// ═══════════════════════════════════════════════════════════
// LOGIKA GRY
// ═══════════════════════════════════════════════════════════

// Progi: >140 zielony | >80 żółty | ≤80 czerwony
function updateScore() {
  const el = document.getElementById('score-value');
  const maxScore = getTrackMaxScore();
  el.textContent = security_score + ' / ' + maxScore;
  el.style.color = security_score > Math.round(0.7 * maxScore) ? 'var(--success)'
    : security_score > Math.round(0.4 * maxScore) ? 'var(--warn)'
      : 'var(--danger)';
}

function triggerFlash(type) {
  const el = document.getElementById('flash');
  el.className = '';
  void el.offsetWidth; // wymuszenie reflow
  el.className = 'flash-' + type;
}

// Ładuje metadane levelu (ikona, nagłówek, footer)
function loadLevel(lvlIndex) {
  const track = getActiveTrack();
  const lvl = track.levels[Math.min(lvlIndex, track.levels.length - 1)];
  currentLevel = Math.min(lvlIndex, track.levels.length - 1);
  const icon = document.getElementById('level-icon');

  document.getElementById('level-label').textContent = lvl.label;
  document.getElementById('footer-level').textContent =
    `SHADOW ACCESS \u00b7 ${lvl.footerName} \u00b7 Seargin`;

  icon.className = lvl.iconClass;
  icon.innerHTML = lvl.iconHTML;
  if (bgScene) bgScene.updateDungeonProgress(security_score, getTrackMaxScore());
  updateScore();

  document.getElementById('good-final-section').classList.add('hidden');
  document.getElementById('good-next-section').classList.add('hidden');
  document.getElementById('multi-step-summary-section').classList.add('hidden');
  document.getElementById('screen-good').classList.add('hidden');
  document.getElementById('screen-bad').classList.add('hidden');

  document.getElementById('progress-fill').style.width = '0%';
  document.getElementById('screen-scenario').classList.remove('hidden');
  loadQuestion(0);
}

function getActiveDecision() {
  const lvl = getActiveLevel();
  const q = lvl.questions[currentQuestion];
  return q.steps ? q.steps[currentScenarioStep] : q;
}

// Ładuje pytanie o danym indeksie
function loadQuestion(qIndex) {
  currentQuestion = qIndex;
  currentScenarioStep = 0;
  renderQuestion();
}

function renderQuestion() {
  const lvl = getActiveLevel();
  const q = lvl.questions[currentQuestion];
  const isMultiStep = Boolean(q.steps);
  const decision = getActiveDecision();
  const btnA = document.getElementById('btn-a');
  const btnB = document.getElementById('btn-b');
  const clueSection = document.getElementById('scenario-clue-section');
  const clueToggle = document.getElementById('scenario-clue-toggle');
  const clue = document.getElementById('scenario-clue');

  document.getElementById('question-counter').textContent = isMultiStep
    ? `Sprawa ${currentQuestion + 1} / ${lvl.questions.length} · Krok ${currentScenarioStep + 1} / ${q.steps.length}`
    : `Pytanie ${currentQuestion + 1} / ${lvl.questions.length}`;
  document.getElementById('scenario-text').innerHTML = isMultiStep
    ? `<strong class="multi-step-title">${q.title}</strong><span class="multi-step-context">${q.scenarioText}</span><span class="multi-step-prompt">${decision.scenarioText}</span>`
    : q.scenarioText;

  btnA.innerHTML = `A \u00a0\u2014\u00a0 ${decision.btnA}`;
  btnB.innerHTML = `B \u00a0\u2014\u00a0 ${decision.btnB}`;

  if (decision.correctBtn === 'A') {
    btnA.onclick = handleGoodChoice;
    btnB.onclick = handleBadChoice;
  } else {
    btnA.onclick = handleBadChoice;
    btnB.onclick = handleGoodChoice;
  }

  clueSection.classList.toggle('hidden', !isMultiStep);
  clue.classList.add('hidden');
  clue.textContent = isMultiStep ? decision.clue : '';
  clueToggle.setAttribute('aria-expanded', 'false');
  clueToggle.textContent = 'Pokaż wskazówkę';
  if (!isMultiStep) {
    document.getElementById('good-next-button').textContent = 'Następne pytanie →';
  }
  clueToggle.onclick = () => {
    const isExpanded = clueToggle.getAttribute('aria-expanded') === 'true';
    clueToggle.setAttribute('aria-expanded', String(!isExpanded));
    clueToggle.textContent = isExpanded ? 'Pokaż wskazówkę' : 'Ukryj wskazówkę';
    clue.classList.toggle('hidden', isExpanded);
  };
}

// Zła decyzja wyświetla wyjaśnienie i pozwala ponowić wybór bez utraty punktów.
function handleBadChoice() {
  const q = getActiveDecision();
  document.getElementById('bad-event-desc').innerHTML = q.badEventDesc;
  document.getElementById('knowledge-title').innerHTML = q.knowledgeTitle;
  document.getElementById('knowledge-text').innerHTML = q.knowledgeText;

  document.getElementById('screen-scenario').classList.add('hidden');
  document.getElementById('screen-bad').classList.remove('hidden');

  triggerFlash('red');
  if (bgScene) bgScene.flashRed();
}

function showLevelCompletion() {
  const lvl = getActiveLevel();
  const isLastL = currentLevel === getActiveTrack().levels.length - 1;

  document.getElementById('good-next-section').classList.add('hidden');
  document.getElementById('multi-step-summary-section').classList.add('hidden');
  document.getElementById('good-final-section').classList.remove('hidden');
  document.getElementById('level-end-text').textContent = lvl.endText;
  document.getElementById('score-summary').textContent =
    `Wynik po ${lvl.footerName}: ${security_score} / ${getTrackMaxScore()}  ·  ${security_score} pkt łącznie`;

  setTimeout(() => {
    const fill = document.getElementById('progress-fill');
    fill.style.width = (security_score / getTrackMaxScore() * 100) + '%';
    fill.style.background = security_score > Math.round(0.7 * getTrackMaxScore()) ? 'var(--success)'
      : security_score > Math.round(0.4 * getTrackMaxScore()) ? 'var(--warn)'
        : 'var(--danger)';
  }, 60);

  document.getElementById('btn-next-level').classList.toggle('hidden', isLastL);
  document.getElementById('btn-game-complete').classList.toggle('hidden', !isLastL);
}

// DOBRA DECYZJA – +10 pkt za pytanie
function handleGoodChoice() {
  security_score = Math.min(getTrackMaxScore(), security_score + PTS_PER_QUESTION);
  updateScore();
  if (bgScene) bgScene.updateDungeonProgress(security_score, getTrackMaxScore());

  const lvl = getActiveLevel();
  const question = lvl.questions[currentQuestion];
  const q = getActiveDecision();
  const isLastQ = currentQuestion === lvl.questions.length - 1;
  const isLastL = currentLevel === getActiveTrack().levels.length - 1;

  document.getElementById('screen-scenario').classList.add('hidden');
  document.getElementById('screen-good').classList.remove('hidden');
  document.getElementById('good-desc').innerHTML = q.goodDesc;

  if (question.steps) {
    const isLastStep = currentScenarioStep === question.steps.length - 1;
    document.getElementById('good-next-section').classList.remove('hidden');
    document.getElementById('good-final-section').classList.add('hidden');
    document.getElementById('multi-step-summary-section').classList.add('hidden');
    document.getElementById('good-progress-text').textContent =
      `Krok ${currentScenarioStep + 1} z ${question.steps.length} ukończony · +${PTS_PER_QUESTION} pkt`;
    document.getElementById('good-next-button').textContent =
      isLastStep ? 'Zobacz podsumowanie sprawy' : 'Następny krok →';
  } else if (isLastQ) {
    showLevelCompletion();
  } else {
    document.getElementById('good-next-section').classList.remove('hidden');
    document.getElementById('good-final-section').classList.add('hidden');
    document.getElementById('multi-step-summary-section').classList.add('hidden');
    document.getElementById('good-progress-text').textContent =
      `+${PTS_PER_QUESTION} pkt  ·  Pytanie ${currentQuestion + 1} z ${lvl.questions.length} zaliczone`;
    document.getElementById('good-next-button').textContent = 'Następne pytanie →';
  }

  triggerFlash('green');
  if (bgScene) bgScene.flashGreen();
}

// Przejście do kolejnego pytania
function nextQuestion() {
  const question = getActiveLevel().questions[currentQuestion];
  if (question.steps) {
    if (currentScenarioStep < question.steps.length - 1) {
      currentScenarioStep++;
      document.getElementById('screen-good').classList.add('hidden');
      document.getElementById('screen-scenario').classList.remove('hidden');
      renderQuestion();
      return;
    }

    const summary = question.summary;
    document.getElementById('good-next-section').classList.add('hidden');
    document.getElementById('multi-step-summary-intro').textContent = summary.intro;
    document.getElementById('multi-step-summary-list').innerHTML =
      summary.points.map(point => `<li>${point}</li>`).join('');
    document.getElementById('multi-step-summary-takeaway').textContent = summary.takeaway;
    document.getElementById('multi-step-summary-section').classList.remove('hidden');
    return;
  }

  document.getElementById('screen-good').classList.add('hidden');
  document.getElementById('screen-scenario').classList.remove('hidden');
  loadQuestion(currentQuestion + 1);
}

function continueAfterMultiStepScenario() {
  const isLastQuestion = currentQuestion === getActiveLevel().questions.length - 1;
  if (isLastQuestion) {
    showLevelCompletion();
    return;
  }

  document.getElementById('screen-good').classList.add('hidden');
  document.getElementById('multi-step-summary-section').classList.add('hidden');
  document.getElementById('screen-scenario').classList.remove('hidden');
  loadQuestion(currentQuestion + 1);
}

// Przejście do następnego levelu (bez reloadu strony)
function goToNextLevel() {
  currentLevel++;
  currentQuestion = 0;
  loadLevel(currentLevel);
}

// Ponów to samo pytanie (nie zmienia score)
function retryQuestion() {
  document.getElementById('screen-bad').classList.add('hidden');
  document.getElementById('screen-scenario').classList.remove('hidden');
}

// Reset całej gry od początku
function resetGame() {
  security_score = 0;
  currentTrack = 'nonIT';
  currentLevel = 0;
  currentQuestion = 0;
  currentScenarioStep = 0;
  updateScore();
  if (bgScene) bgScene.updateDungeonProgress(0, getTrackMaxScore());
  document.getElementById('btn-path-home').classList.add('hidden');
  showScreen('screen-path');
}

// ═══════════════════════════════════════════════════════════
// INICJALIZACJA
// ═══════════════════════════════════════════════════════════

updateScore();
showScreen('screen-path');
