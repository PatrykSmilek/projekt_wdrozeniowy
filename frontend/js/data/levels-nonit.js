// Ścieżka dla personelu spoza IT: tailgating i phishing.

export const NON_IT_LEVELS = [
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
