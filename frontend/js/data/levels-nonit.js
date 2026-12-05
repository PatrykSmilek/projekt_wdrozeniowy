export const NON_IT_LEVELS = [
  {
    id: 1,
    label: 'POZIOM 01 : BRAMA',
    footerName: 'Poziom 01: Brama',
    endText: 'KONIEC POZIOMU 01',
    iconClass: 'door-icon',
    iconHTML: '<div class="door-shape"></div>',
    questions: [
      {
        scenarioText: `Stoisz przed wejściem do biura.
          Uśmiechnięta osoba z dwiema kawami prosi Cię
          o przytrzymanie drzwi i wpuszczenie bez odbijania karty.`,
        btnA: 'Wpuść osobę bez karty',
        btnB: 'Odmów i poproś o kartę',
        correctBtn: 'B',
        goodDesc: `Poprosiłeś/aś osobę o samodzielne odbicie karty.
          Twoja czujność chroni strefę przed nieautoryzowanym dostępem.`,
        badEventDesc: `Intruz wszedł do biura!
          Nieznana osoba uzyskała nieautoryzowany dostęp do strefy chronionej.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING - DRZWI WEJŚCIOWE',
        knowledgeText: `Tailgating to atak, w którym nieuprawniona osoba wchodzi do chronionej strefy za
          autoryzowanym pracownikiem. Każdy pracownik <strong>MUSI</strong> samodzielnie odbić kartę
          dostępu - uprzejmość bywa pułapką!`
      },
      {
        scenarioText: `Wychodzisz z serwerowni.
          Mężczyzna w roboczym kombinezonie mówi:
          „Hej, poczekaj - właśnie mi padła karta, muszę coś sprawdzić."`,
        btnA: 'Zamknij drzwi i skieruj go do ochrony',
        btnB: 'Przytrzymaj drzwi i wpuść go',
        correctBtn: 'A',
        goodDesc: `Dobrze! Bez ważnej karty nikt nie wchodzi do serwerowni.
          Ochrona zweryfikuje tożsamość i uprawnienia tej osoby.`,
        badEventDesc: `Nieuprawniona osoba dostała się do serwerowni!
          Fizyczny dostęp do serwerów to krytyczne zagrożenie dla całej infrastruktury IT firmy.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING - SERWEROWNIA',
        knowledgeText: `Serwerownia to jeden z najcenniejszych zasobów firmy. Nawet jeśli ktoś
          wygląda jak technik - bez ważnej karty nie ma wstępu.
          <strong>Skieruj każdą nieautoryzowaną osobę do ochrony.</strong>`
      },
      {
        scenarioText: `Przejeżdżasz kartą przez szlaban parkingu firmowego.
          Gdy brama się unosi, samochód za Tobą przyspiesza
          i wjeżdża na teren firmy, nie używając własnej karty.`,
        btnA: 'Nie reagujesz - pewnie to pracownik',
        btnB: 'Zatrzymujesz się i zgłaszasz incydent ochronie',
        correctBtn: 'B',
        goodDesc: `Świetna reakcja! Każdy pojazd musi samodzielnie autoryzować wjazd.
          Zgłoszenie incydentu ochronie to właściwe działanie.`,
        badEventDesc: `Nieznany pojazd swobodnie porusza się po terenie firmy!
          Nieuprawniony wjazd to poważne naruszenie bezpieczeństwa fizycznego obiektu.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING - PARKING',
        knowledgeText: `Tailgating nie dotyczy tylko drzwi - obejmuje też bramy i szlabany.
          Każdy pojazd <strong>MUSI</strong> samodzielnie autoryzować wjazd.
          Reaguj i zgłaszaj ochronie, nawet jeśli wydaje Ci się to błahe.`
      },
      {
        scenarioText: `Jesteś w windzie jadącej na piętro z ograniczonym dostępem.
          Tuż przed zamknięciem drzwi wpada nieznajoma osoba:
          „Przyłóż kartę do czytnika? Moja nie działa od rana, spieszę się."`,
        btnA: 'Odmawiasz i sugerujesz kontakt z recepcją',
        btnB: 'Przykładasz kartę - brzmi pilnie',
        correctBtn: 'A',
        goodDesc: `Dobrze! Karta dostępu jest przypisana tylko do Ciebie.
          Recepcja lub ochrona rozwiążą problem tej osoby właściwą drogą.`,
        badEventDesc: `Twoja karta wprowadziła nieuprawnioną osobę na chronione piętro!
          Użyczenie karty dostępu narusza politykę bezpieczeństwa firmy.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING - WINDA',
        knowledgeText: `Karta dostępu jest przypisana do konkretnej osoby -
          <strong>nigdy jej nie użyczaj</strong>, nawet jeśli prośba brzmi wiarygodnie.
          Pilność i presja czasu to klasyczne techniki manipulacji socjotechnicznej.`
      },
      {
        scenarioText: `Kończysz dzień i wychodzisz ze strefy biurowej.
          Koleżanka z innego działu prosi:
          „Przyłóż kartę za mnie przy wyjściu - moja utknęła w szafce na górze."`,
        btnA: 'Przykładasz kartę - przecież ją znasz',
        btnB: 'Odmawiasz - każdy sam rejestruje swoje wyjście',
        correctBtn: 'B',
        goodDesc: `Właśnie tak! Każde odbicie karty rejestruje Twoją tożsamość.
          Nie bierz odpowiedzialności za działania innych osób w systemie.`,
        badEventDesc: `Twoja karta zarejestrowała nieautoryzowane wyjście!
          System nie wie, kto faktycznie opuścił strefę - utrudni to śledzenie incydentów.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: TAILGATING - KARTA DOSTĘPU',
        knowledgeText: `Każde odbicie karty przypisuje zdarzenie do Twojej tożsamości.
          Użyczenie karty zaburza logi bezpieczeństwa i naraża Cię na odpowiedzialność
          za działania innej osoby. <strong>Znać z widzenia ≠ mieć autoryzację.</strong>`
      }
    ]
  },

  {
    id: 2,
    label: 'POZIOM 02 : PULPIT',
    footerName: 'Poziom 02: Pulpit',
    endText: 'KONIEC POZIOMU 02',
    iconClass: 'level-icon',
    iconHTML: '&#9993;',
    questions: [
      {
        scenarioText: `Dostajesz e-mail z adresu łudząco podobnego do e-maila Twojego prezesa.
          Treść: „Pilne - przelej zaliczkę 8 000 zł na nowe konto klienta.
          Jestem na spotkaniu i nie odbieram telefonów. Szczegóły w załączniku."`,
        btnA: 'Realizujesz przelew - prezes kazał, sprawa pilna',
        btnB: 'Weryfikujesz prośbę, dzwoniąc bezpośrednio do prezesa',
        correctBtn: 'B',
        goodDesc: `Świetnie! Weryfikacja przez inny kanał to jedyna bezpieczna droga.
          Atakujący liczą właśnie na pośpiech i autorytet "szefa".`,
        badEventDesc: `Firma straciła pieniądze na konto przestępców!
          To klasyczny atak CEO Fraud - przelew trafił do atakującego, nie do klienta.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CEO FRAUD / BEC',
        knowledgeText: `Business Email Compromise (BEC) to atak, w którym przestępca podszywa się pod
          przełożonego i nakłania do pilnego przelewu. Zawsze weryfikuj takie prośby
          <strong>przez inny kanał</strong> (telefon, spotkanie) - nigdy przez odpowiedź na tego samego e-maila.`
      },
      {
        scenarioText: `Na firmowym Slacku pojawia się wiadomość od konta „Dyrektor IT":
          „Pilne - mamy poważną awarię systemu. Potrzebuję Twojego hasła
          do sieci, żeby szybko przywrócić dostęp. Proszę o natychmiastową odpowiedź."`,
        btnA: 'Odmawiasz - IT nigdy nie pyta o hasła',
        btnB: 'Podajesz hasło - przecież to dyrektor IT',
        correctBtn: 'A',
        goodDesc: `Dokładnie tak! Dział IT <strong>nigdy</strong> nie potrzebuje Twojego hasła.
          Zgłoś podejrzane konto administratorowi systemu.`,
        badEventDesc: `Atakujący przejął dostęp do Twojego konta!
          Fałszywe konto na Slacku wyłudziło Twoje hasło metodą phishingu wewnętrznego.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PHISHING WEWNĘTRZNY',
        knowledgeText: `Dział IT <strong>nigdy nie pyta o hasła</strong> - ani przez e-mail, ani przez komunikator.
          Jeśli ktoś tego wymaga, to jest to atak. Zgłoś incydent do IT
          i zmień hasło przez oficjalny portal firmowy.`
      },
      {
        scenarioText: `Dostajesz e-mail od „Zespołu HR": „Nowy system urlopowy jest już dostępny!
          Zaloguj się tutaj, aby sprawdzić swój urlop." Link prowadzi do strony
          identycznej z firmowym portalem, ale adres URL jest nieco inny niż zwykle.`,
        btnA: 'Logujesz się - HR musiało wdrożyć nowy system',
        btnB: 'Zamykasz stronę i zgłaszasz e-mail do działu IT',
        correctBtn: 'B',
        goodDesc: `Dobrze! Zawsze sprawdzaj adres URL przed podaniem danych logowania.
          Nawet jedna zmieniona litera w adresie to pułapka.`,
        badEventDesc: `Twoje dane logowania zostały skradzione!
          Strona-pułapka przechwytuje login i hasło, zanim cokolwiek wyśle do prawdziwego systemu.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CREDENTIAL HARVESTING',
        knowledgeText: `Atakujący tworzą strony bliźniaczo podobne do prawdziwych portali firmowych.
          Zawsze <strong>sprawdzaj dokładny adres URL</strong> przed zalogowaniem.
          W razie wątpliwości wpisz adres ręcznie lub użyj zakładki - nie klikaj w linki z e-maili.`
      },
      {
        scenarioText: `Przychodzi e-mail od nieznanego adresu: „Faktura FV/2024/1147 - pilna zapłata."
          Plik w załączniku nosi nazwę „Faktura.pdf.exe".
          Twój kolega z księgowości nie wie nic o tej fakturze.`,
        btnA: 'Nie otwierasz i zgłaszasz e-mail do działu IT',
        btnB: 'Otwierasz plik - może to błąd, trzeba sprawdzić',
        correctBtn: 'A',
        goodDesc: `Brawo! Plik .exe ukryty za rozszerzeniem .pdf to klasyczna technika złośliwego oprogramowania.
          Nigdy nie otwieraj podejrzanych załączników bez weryfikacji.`,
        badEventDesc: `Twój komputer został zainfekowany złośliwym oprogramowaniem!
          Plik .exe zainstalował ransomware - pliki firmy mogą być teraz zaszyfrowane.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: ZŁOŚLIWY ZAŁĄCZNIK',
        knowledgeText: `„Faktura.pdf.exe" to plik wykonywalny (program), nie PDF.
          Windows może ukrywać prawdziwe rozszerzenie pliku. Jeśli plik pochodzi od nieznanego nadawcy
          lub jest nieoczekiwany - <strong>nie otwieraj go</strong>. Zgłoś e-mail do IT.`
      },
      {
        scenarioText: `Dzwoni osoba przedstawiająca się jako pracownik banku, w którym firma ma konto.
          Informuje o podejrzanej transakcji i prosi o podanie kodu SMS
          „w celu weryfikacji i natychmiastowego zablokowania transakcji".`,
        btnA: 'Podajesz kod - lepiej od razu zablokować transakcję',
        btnB: 'Rozłączasz się i dzwonisz na oficjalny numer banku',
        correctBtn: 'B',
        goodDesc: `Dobrze! Kod SMS to autoryzacja - podając go, sam/a zatwierdzasz operację.
          Prawdziwy bank nigdy nie prosi o kody SMS przez telefon.`,
        badEventDesc: `Przestępca autoryzował transakcję Twoim kodem SMS!
          Pieniądze zostały przelane - kod, który podałeś/aś, zatwierdził operację bankową.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: VISHING',
        knowledgeText: `Vishing to phishing głosowy - atakujący dzwoni i wywiera presję czasu.
          Kod SMS to jednorazowy kod autoryzacyjny, który <strong>zatwierdza, nie blokuje</strong> transakcje.
          Nigdy go nie podawaj przez telefon. Rozłącz się i zadzwoń na numer z tyłu karty lub oficjalnej strony banku.`
      }
    ]
  },

  {
    id: 3,
    label: 'POZIOM 03 : BIURO I DANE',
    footerName: 'Poziom 03: Biuro i Dane',
    endText: 'KONIEC POZIOMU 03',
    iconClass: 'level-icon',
    iconHTML: '&#10064;',
    questions: [
      {
        scenarioText: `Musisz szybko przygotować podsumowanie umowy z kluczowym klientem.
          Dokument zawiera dane osobowe, stawki oraz warunki poufności.
          Kusi Cię wklejenie całej treści do darmowego czatu AI w przeglądarce.`,
        btnA: 'Wklejasz umowę do publicznego AI - nikt poza Tobą nie widzi czatu',
        btnB: 'Korzystasz wyłącznie z narzędzi zatwierdzonych przez firmę i zasad ochrony danych',
        correctBtn: 'B',
        goodDesc: `Świetna decyzja! Dane klientów i tajemnice handlowe nie mogą trafiać do publicznych usług.
          Zatwierdzone narzędzia firmowe gwarantują kontrolę nad tym, co dzieje się z treścią.`,
        badEventDesc: `Poufna umowa i dane osobowe trafiły na zewnętrzne serwery!
          W darmowych narzędziach AI wpisywane treści mogą służyć do trenowania modeli i podlegać przeglądowi.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: SHADOW AI I DANE POUFNE',
        knowledgeText: `Nigdy nie wklejaj danych osobowych (RODO), umów, list płac ani informacji poufnych
          do niezatwierdzonych czatów AI czy darmowych translatorów online.
          <strong>Korzystaj tylko z narzędzi dopuszczonych przez organizację.</strong>`
      },
      {
        scenarioText: `Wychodzisz od biurka „tylko na pięć minut” po kawę do kuchni.
          Na ekranie masz otwarty system CRM, a na blacie leżą wydrukowane CV kandydatów.
          Po piętrze przechodzą dziś goście zaproszeni na spotkania rekrutacyjne.`,
        btnA: 'Blokujesz ekran skrótem klawiszowym i chowasz dokumenty przed odejściem',
        btnB: 'Zostawiasz stanowisko bez zmian - zaraz wracasz, a w pobliżu siedzi zespół',
        correctBtn: 'A',
        goodDesc: `Wzorowo! Blokada ekranu zajmuje sekundę, a chroni konto i dane przed ciekawskim wzrokiem.
          Schowane dokumenty nie wpadną w niepowołane ręce.`,
        badEventDesc: `Osoba postronna mogła sfotografować dane osobowe i skorzystać z Twojej sesji!
          Chwila nieuwagi wystarczy, by naruszyć ochronę danych lub wysłać wiadomość z Twojego konta.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: CZYSTE BIURKO I CZYSTY EKRAN',
        knowledgeText: `Zawsze blokuj komputer (np. <strong>Win + L</strong> lub <strong>Ctrl + Cmd + Q</strong>), gdy odchodzisz od stanowiska -
          nawet na chwilę. Dokumenty z danymi osobowymi i poufnymi przechowuj w zamknięciu, nie na widoku.`
      },
      {
        scenarioText: `Po spotkaniu z zewnętrznym kontrahentem sprzątasz salę konferencyjną.
          Na stole leży nieopisany pendrive z intrygującą naklejką „Premie_Zarząd_2026”.`,
        btnA: 'Podłączasz go do służbowego laptopa, żeby sprawdzić czyj to plik i oddać zgubę',
        btnB: 'Nie podłączasz nośnika i przekazujesz znalezisko bezpośrednio do działu IT',
        correctBtn: 'B',
        goodDesc: `Brawo! Nieznany nośnik USB może uruchomić złośliwe działanie natychmiast po wpięciu.
          Dział IT sprawdzi go w bezpiecznym, odizolowanym środowisku.`,
        badEventDesc: `Złośliwy nośnik zainfekował służbowego laptopa!
          Specjalnie spreparowany pendrive potrafi udawać klawiaturę i wykonać polecenia w kilka sekund.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: USB DROP / NIEZNANE NOŚNIKI',
        knowledgeText: `Porzucenie pendrive'a z chwytliwą nazwą (np. „Płace”, „Premie”, „Poufne”) to znana technika ataku.
          <strong>Nigdy nie podłączaj znalezionych nośników ani kabli</strong> do firmowego sprzętu - oddaj je do IT lub ochrony.`
      },
      {
        scenarioText: `Przed pilną prezentacją chcesz wysłać współpracownikowi duży arkusz z bazą klientów.
          Załącznik przekracza limit rozmiaru w poczcie służbowej.`,
        btnA: 'Udostępniasz plik przez oficjalny dysk firmowy z kontrolą uprawnień',
        btnB: 'Wrzucasz arkusz na prywatnego maila lub darmowy serwis do szybkiego wysyłania plików',
        correctBtn: 'A',
        goodDesc: `Doskonale! Firmowy dysk zachowuje szyfrowanie, logi dostępu i możliwość cofnięcia uprawnień.
          Wygoda nigdy nie powinna prowadzić do wynoszenia baz danych poza kontrolę firmy.`,
        badEventDesc: `Baza klientów opuściła chronione środowisko firmy!
          Plik na darmowym serwisie lub prywatnej skrzynce wymyka się spod nadzoru i może wyciec przez publiczny link.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: BEZPIECZNA WYMIANA PLIKÓW',
        knowledgeText: `Przesyłanie służbowych baz na prywatne konta lub przypadkowe serwisy w sieci narusza politykę bezpieczeństwa i RODO.
          Korzystaj wyłącznie z <strong>zatwierdzonych repozytoriów firmowych</strong> i nadawaj dostęp tylko konkretnym osobom.`
      },
      {
        scenarioText: `Drukujesz na korytarzowej drukarce zestawienie umów z adresami i numerami PESEL.
          Pierwszy wydruk wyszedł z błędem formatowania, więc puszczasz dokument jeszcze raz.`,
        btnA: 'Wyrzucasz nieudany wydruk do zwykłego kosza na papier obok drukarki',
        btnB: 'Zabierasz obie kopie od razu z podajnika, a błędny wydruk niszczysz w niszczarce',
        correctBtn: 'B',
        goodDesc: `Świetnie! Papierowe dokumenty zawierają równie wrażliwe dane co pliki cyfrowe.
          Niszczarka lub zamykany pojemnik na wydruki poufne eliminuje ryzyko wycieku.`,
        badEventDesc: `Pełne dane osobowe wylądowały w otwartym koszu na śmieci!
          Niezniszczone wydruki to jedna z najczęstszych przyczyn fizycznych naruszeń ochrony danych (RODO).`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: DRUKARKI I NISZCZENIE DOKUMENTÓW',
        knowledgeText: `Nie zostawiaj dokumentów w podajniku wspólnej drukarki i <strong>nigdy nie wyrzucaj wydruków z danymi
          osobowymi lub finansowymi do zwykłego kosza</strong>. Używaj niszczarki lub zamykanego pojemnika bezpiecznego.`
      },
      {
        title: 'SPRAWA: ZMIANA NUMERU KONTA DOSTAWCY',
        scenarioText: `Do działu rozliczeń trafia e-mail od stałego dostawcy usług biurowych
          z prośbą o pilną zmianę numeru rachunku bankowego przed dzisiejszym przelewem.`,
        steps: [
          {
            scenarioText: `Wiadomość ma logo dostawcy, a w jej stopce widnieje nowy numer telefonu
              „bezpośrednio do działu księgowości”. Jaki jest Twój pierwszy krok?`,
            btnA: 'Wstrzymujesz zmianę konta i sprawdzasz numer kontaktowy dostawcy w dotychczasowej bazie umów',
            btnB: 'Dzwonisz pod numer podany w stopce tego e-maila, żeby szybko potwierdzić rachunek',
            correctBtn: 'A',
            goodDesc: `Dobrze! Numer podany w podejrzanym e-mailu może należeć bezpośrednio do oszusta.`,
            badEventDesc: `Telefon pod numer z fałszywej wiadomości połączyłby Cię z samym atakującym!`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: NIEZALEŻNY KANAŁ KONTAKTU',
            knowledgeText: `Zmianę numeru konta weryfikuj wyłącznie pod numerem zapisanym wcześniej w oficjalnej umowie lub systemie firmy.`
          },
          {
            scenarioText: `Dzwonisz na oficjalny numer z umowy. Opiekun po stronie dostawcy jest zaskoczony -
              potwierdza, że firma nie zmieniała rachunku, ale rano mieli problem z pocztą.`,
            btnA: 'Po prostu opłacasz fakturę na stare konto i kasujesz podejrzanego e-maila',
            btnB: 'Nie zmieniasz konta, zabezpieczasz wiadomość i zgłaszasz próbę oszustwa do IT oraz przełożonego',
            correctBtn: 'B',
            goodDesc: `Dobrze! Zgłoszenie pozwala zablokować nadawcę i ostrzec zarówno Twoją firmę, jak i kontrahenta.`,
            badEventDesc: `Brak zgłoszenia sprawia, że atakujący może dalej podszywać się pod kontrahenta wobec innych działów.`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZGŁOŚ PRÓBĘ WYŁUDZENIA',
            knowledgeText: `Każdą próbę podmiany rachunku na fakturze (Invoice Fraud) zgłoś do IT/bezpieczeństwa i zachowaj oryginalną wiadomość.`
          },
          {
            scenarioText: `Chwilę później koleżanka z zespołu pisze na komunikatorze, że dostała ponaglenie
              od tego samego „dostawcy” i pyta, czy może już podmienić numer konta w karcie kontrahenta.`,
            btnA: 'Od razu ostrzegasz ją o potwierdzonej próbie oszustwa i dodajesz ostrzeżenie zgodnie z procedurą',
            btnB: 'Odpisujesz tylko „wstrzymaj się na razie”, nie wyjaśniając, że to oszustwo',
            correctBtn: 'A',
            goodDesc: `Świetnie! Jasna komunikacja w zespole zatrzymuje atak, zanim ktokolwiek inny zdąży popełnić błąd.`,
            badEventDesc: `Niejasna informacja mogłaby sprawić, że pod presją kolejnego ponaglenia zmiana zostanie jednak wprowadzona.`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: CHROŃ CAŁY ZESPÓŁ',
            knowledgeText: `Gdy wykryjesz próbę wyłudzenia płatności, jasno poinformuj współpracowników z działu i oznacz zgłoszenie według procedury.`
          }
        ],
        summary: {
          intro: `Podmiana numeru konta na fakturze (Invoice Fraud) to jeden z najkosztowniejszych ataków wymierzonych w działy biznesowe.`,
          points: [
            'Nigdy nie potwierdzaj zmiany rachunku pod numerem telefonu wziętym z podejrzanego e-maila.',
            'Zawsze korzystaj z wcześniej zweryfikowanych danych kontaktowych z umowy lub rejestru kontrahentów.',
            'Zgłoś próbę oszustwa do IT i ostrzeż swój dział, by nikt inny nie zrealizował fałszywej dyspozycji.'
          ],
          takeaway: `Jeden telefon pod zaufany numer z umowy potrafi uchronić firmę przed utratą dziesiątek tysięcy złotych.`
        }
      }
    ]
  },

  {
    id: 4,
    label: 'POZIOM 04 : POZA BIUREM I REAKCJA',
    footerName: 'Poziom 04: Poza Biurem i Reakcja',
    endText: 'KONIEC POZIOMU 04',
    iconClass: 'level-icon',
    iconHTML: '&#9888;',
    questions: [
      {
        scenarioText: `Jedziesz pociągiem na spotkanie z klientem i chcesz przejrzeć poufną kalkulację cenową.
          W wagonie jest tłoczno, a laptop wykrywa otwartą sieć Wi-Fi bez hasła.`,
        btnA: 'Używasz własnego hotspotu z telefonu z firmowym VPN i osłaniasz ekran przed wzrokiem pasażerów',
        btnB: 'Łączysz się z darmowym Wi-Fi i omawiasz stawki przez telefon, żeby zdążyć przed stacją',
        correctBtn: 'A',
        goodDesc: `Świetnie! Własny hotspot z VPN chroni ruch sieciowy, a czujność w podróży zapobiega podglądaniu ekranu.
          Poufne rozmowy handlowe najlepiej odłożyć do bezpiecznego miejsca.`,
        badEventDesc: `Dane i szczegóły kontraktu były narażone na podsłuch oraz podglądanie przez ramię!
          Otwarte sieci Wi-Fi i głośne rozmowy w transporcie publicznym to częste źródło wycieku informacji.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: PRACA W PODRÓŻY (SHOULDER SURFING I WI-FI)',
        knowledgeText: `W pociągu, hotelu czy kawiarni unikaj otwartych sieci Wi-Fi - korzystaj z <strong>hotspotu i służbowego VPN</strong>.
          Stosuj filtr prywatyzujący na ekran i nie omawiaj poufnych spraw przy osobach postronnych.`
      },
      {
        scenarioText: `Na klatce schodowej biurowca i w ulotce na recepcji pojawia się ogłoszenie z kodem QR:
          „Zeskanuj telefonem i zaloguj się kontem firmowym, aby odebrać nowy pakiet benefitów”.`,
        btnA: 'Skanujesz kod prywatnym telefonem i wpisujesz służbowy login - to zajmie chwilę',
        btnB: 'Nie logujesz się przez stronę z kodu QR, sprawdzasz informację w intranecie i zgłaszasz plakat do IT/HR',
        correctBtn: 'B',
        goodDesc: `Doskonała czujność! Kody QR potrafią ukryć fałszywy adres i przenieść atak na prywatny telefon.
          Oficjalne benefity są komunikowane sprawdzonymi kanałami wewnętrznymi.`,
        badEventDesc: `Kod QR przekierował Cię na fałszywy panel logowania poza ochroną firmowego laptopa!
          Atakujący wykorzystują kody QR (quishing), aby ominąć filtry antyspamowe poczty.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: QUISHING (FAŁSZYWE KODY QR)',
        knowledgeText: `Kod QR to po prostu ukryty link. <strong>Nigdy nie wpisuj służbowych danych logowania</strong> na stronach otwartych
          z przypadkowych kodów QR na plakatach, przesyłkach czy w niezweryfikowanych wiadomościach.`
      },
      {
        scenarioText: `Jest wieczór po godzinach pracy. Nie korzystasz z komputera, ale na telefonie
          wyskakują pod rząd trzy powiadomienia z aplikacji uwierzytelniającej: „Zatwierdź logowanie”.`,
        btnA: 'Odrzucasz prośby i pilnie zgłaszasz podejrzenie przejęcia hasła do IT/bezpieczeństwa',
        btnB: 'Klikasz „Zatwierdź”, żeby uciążliwe powiadomienia przestały przychodzić',
        correctBtn: 'A',
        goodDesc: `Brawo! Nieoczekiwana prośba MFA oznacza, że ktoś najprawdopodobniej zna już Twoje hasło.
          Odrzucenie powiadomienia i szybki kontakt z IT blokuje włamanie na ostatniej prostej.`,
        badEventDesc: `Jednym kliknięciem wpuściłeś/aś atakującego na swoje konto firmowe!
          Zasypywanie powiadomieniami (MFA Fatigue) ma skłonić zmęczonego pracownika do machinalnej zgody.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: MFA FATIGUE',
        knowledgeText: `Zatwierdzaj powiadomienia dwuskładnikowe (MFA) <strong>wyłącznie wtedy, gdy sam/a właśnie się logujesz</strong>.
          Nieoczekiwany komunikat to sygnał alarmowy - odrzuć go i natychmiast zmień hasło oraz powiadom IT.`
      },
      {
        scenarioText: `Wysyłasz e-mailem raport z danymi osobowymi pracowników.
          Gdy wpisujesz w polu „Do:” imię koleżanki, program pocztowy automatycznie podpowiada adres.`,
        btnA: 'Klikasz pierwszą podpowiedź i od razu wysyłasz - spieszysz się na kolejne spotkanie',
        btnB: 'Sprawdzasz pełny adres i domenę odbiorcy oraz upewniasz się, że plik jest właściwie zabezpieczony',
        correctBtn: 'B',
        goodDesc: `Dokładnie tak! Sekunda na sprawdzenie pełnego adresu chroni przed wysłaniem danych poza firmę.
          Błędny adresat z autouzupełniania to jedna z najczęstszych przyczyn incydentów RODO.`,
        badEventDesc: `Raport z danymi osobowymi trafił do osoby o tym samym imieniu w zupełnie innej firmie!
          Taka pomyłka oznacza realne naruszenie ochrony danych osobowych wymagające formalnej obsługi.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: AUTOUZUPEŁNIANIE ADRESATA',
        knowledgeText: `Przed kliknięciem „Wyślij” zawsze <strong>sprawdź pełny adres e-mail (szczególnie domenę po znaku @)</strong>
          oraz załączony plik. Wrażliwe zestawienia udostępniaj przez bezpieczne linki z uprawnieniami zamiast zwykłych załączników.`
      },
      {
        scenarioText: `Pracujesz zdalnie z domu. Domownik prosi o pożyczenie Twojego służbowego laptopa
          „tylko na pół godziny”, żeby pobrać darmowy program i wydrukować prywatny plik.`,
        btnA: 'Odmawiasz - sprzęt służbowy służy wyłącznie Tobie i nie wolno instalować na nim obcych programów',
        btnB: 'Pożyczasz laptopa - to bliska osoba, więc na pewno nic złego nie kliknie',
        correctBtn: 'A',
        goodDesc: `Właśnie tak! Nawet najbardziej zaufany domownik może przypadkiem pobrać zainfekowany plik lub podejrzeć dane.
          Rozdzielenie sprzętu prywatnego od służbowego to podstawa bezpiecznego Home Office.`,
        badEventDesc: `Na służbowym komputerze uruchomiono niezaufany instalator przy otwartych sesjach firmowych!
          Wiele infekcji sprzętu pracowniczego w domu zaczyna się od chwilowego użyczenia laptopa bliskim.`,
        knowledgeTitle: '&#128218; &nbsp;PIGUŁKA WIEDZY: SPRZĘT SŁUŻBOWY NA HOME OFFICE',
        knowledgeText: `Komputer służbowy ma dostęp do wewnętrznych zasobów organizacji i jest przypisany wyłącznie do pracownika.
          <strong>Nie udostępniaj go domownikom ani osobom trzecim</strong> i zawsze blokuj ekran, gdy kończysz pracę.`
      },
      {
        title: 'INCYDENT: KLIKNIĘTY LINK I WPISANE HASŁO',
        scenarioText: `W pośpiechu między spotkaniami klikasz w wiadomość o „niedopłacie do przesyłki biurowej”
          i wpisujesz służbowy login oraz hasło. Po chwili orientujesz się, że adres strony był fałszywy.`,
        steps: [
          {
            scenarioText: `Minęło zaledwie kilkadziesiąt sekund od podania hasła. Czujesz stres i obawę,
              że spotkają Cię nieprzyjemności. Co robisz w pierwszej kolejności?`,
            btnA: 'Zamykasz kartę przeglądarki i liczysz, że nic się nie stało - wolisz się nie przyznawać',
            btnB: 'Natychmiast zgłaszasz incydent do działu IT/bezpieczeństwa najszybszym oficjalnym kanałem',
            correctBtn: 'B',
            goodDesc: `Brawo! Szybkie i szczere zgłoszenie daje zespołowi bezpieczeństwa szansę zablokować atak w zarodku.`,
            badEventDesc: `Przemilczenie wpadki daje atakującemu cenny czas na przejęcie skrzynki i dostępów firmowych!`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZGŁOŚ NATYCHMIAST BEZ OBAW',
            knowledgeText: `Każdemu może zdarzyć się kliknięcie w pułapkę. Najgroźniejsze nie jest samo kliknięcie, lecz ukrycie incydentu przed IT.`
          },
          {
            scenarioText: `Zgłoszenie jest już w drodze do IT. Fałszywa wiadomość nadal widnieje w Twojej skrzynce,
              a na telefon przychodzi powiadomienie MFA z prośbą o zatwierdzenie logowania.`,
            btnA: 'Odrzucasz prośbę MFA, zmieniasz hasło przez oficjalny portal firmowy i zostawiasz wiadomość do analizy IT',
            btnB: 'Kasujesz podejrzanego e-maila z kosza, żeby posprzątać skrzynkę, i wyłączasz telefon',
            correctBtn: 'A',
            goodDesc: `Świetnie! Odrzucenie MFA i zmiana hasła odcina napastnika, a zachowany e-mail pomoże zablokować kampanię.`,
            badEventDesc: `Usunięcie wiadomości utrudni IT sprawdzenie złośliwego adresu i ochronę pozostałych pracowników.`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: ZABEZPIECZ KONTO I ZACHOWAJ ŚLADY',
            knowledgeText: `Odrzuć obce powiadomienia MFA, zmień hasło wyłącznie na oficjalnej stronie firmy (także tam, gdzie użyto podobnego) i nie kasuj wiadomości phishingowej.`
          },
          {
            scenarioText: `Okazuje się, że identyczną wiadomość o „przesyłce” dostało jeszcze kilka osób
              w Twoim dziale administracji i sprzedaży.`,
            btnA: 'Nie poruszasz tematu na forum zespołu - IT pewnie samo kiedyś wyśle komunikat',
            btnB: 'Przekazujesz tę informację do IT i zgodnie z ich wskazówką ostrzegasz swój zespół na kanale służbowym',
            correctBtn: 'B',
            goodDesc: `Doskonale! Krótkie ostrzeżenie sprawia, że współpracownicy nie wpadną w tę samą pułapkę.`,
            badEventDesc: `Zanim filtr zablokuje kampanię, kolejna osoba z działu mogłaby kliknąć w ten sam link.`,
            knowledgeTitle: '&#128218; &nbsp;WSKAZÓWKA: OSTRZEŻ WSPÓŁPRACOWNIKÓW',
            knowledgeText: `Współpracuj z zespołem bezpieczeństwa i uprzedź współpracowników, aby nie otwierali podejrzanej wiadomości.`
          }
        ],
        summary: {
          intro: `Gdy zdarzy się kliknąć w podejrzany link lub podać hasło, najważniejsza jest natychmiastowa, otwarta reakcja.`,
          points: [
            'Nie ukrywaj pomyłki - zgłoś incydent do IT/bezpieczeństwa w pierwszych minutach.',
            'Odrzuć nieoczekiwane prośby MFA, zmień hasło oficjalnym kanałem i zachowaj wiadomość dla IT.',
            'Pomóż ochronić resztę zespołu, informując o trwającej kampanii phishingowej.'
          ],
          takeaway: `Szybkie przyznanie się do błędu to nie porażka - to skuteczna obrona firmy przed skutkami ataku.`
        }
      }
    ]
  }
];
