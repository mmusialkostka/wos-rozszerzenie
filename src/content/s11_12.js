/* Działy XI–XII: ustrój III RP, formy ustroju współczesnych państw */

SEC('XI', 'Ustrój i system polityczny III RP');

R('XI.1', 'wyjaśnia, na czym polega demokratyczne państwo prawne', `
**Art. 2 Konstytucji RP**: „Rzeczpospolita Polska jest **demokratycznym państwem prawnym**, urzeczywistniającym zasady sprawiedliwości społecznej”.

- **demokratyczne** – władza pochodzi od Narodu, wolne wybory, pluralizm, prawa mniejszości,
- **prawne** – władza działa **na podstawie i w granicach prawa** (art. 7), a prawo spełnia standardy (nie jest dowolne).

## Elementy państwa prawnego (orzecznictwo TK i doktryna)
- **legalizm** (art. 7) i nadrzędność Konstytucji (art. 8),
- **zasada zaufania obywatela do państwa** (lojalności) – państwo nie zastawia „pułapek” prawnych,
- **lex retro non agit** – zakaz wstecznego działania prawa (szczególnie w prawie karnym – art. 42),
- **odpowiednia *vacatio legis*** – czas między ogłoszeniem a wejściem w życie,
- **ochrona praw nabytych**, **określoność przepisów** (jasność prawa),
- **prawo do sądu** (art. 45), **niezależność sądów i niezawisłość sędziów** (art. 173, 178),
- **trójpodział władzy** (art. 10), **ochrona praw i wolności**, sądowa kontrola administracji, **kontrola konstytucyjności prawa** (TK),
- **nullum crimen sine lege** – nie ma przestępstwa bez ustawy, **domniemanie niewinności**.`);
T('Demokratyczne państwo prawne', 'Państwo, w którym władza pochodzi od narodu i działa na podstawie i w granicach prawa, przestrzegającego standardów (art. 2 Konstytucji RP).');
T('Vacatio legis', 'Okres między ogłoszeniem aktu prawnego a jego wejściem w życie, pozwalający adresatom przygotować się do zmian (zwykle 14 dni).');
T('Zasada zaufania obywatela do państwa', 'Element państwa prawnego: prawo powinno być stabilne i przewidywalne, a państwo lojalne wobec obywateli.');
T('Nullum crimen sine lege', 'Zasada: nie ma przestępstwa bez ustawy – nie można karać za czyn, który w chwili popełnienia nie był zabroniony.');
T('Domniemanie niewinności', 'Zasada (art. 42 ust. 3 Konstytucji), że każdego uważa się za niewinnego, dopóki jego wina nie zostanie stwierdzona prawomocnym wyrokiem sądu.');
Q('Zasada demokratycznego państwa prawnego zapisana jest w artykule Konstytucji RP:', ['1', '2', '7', '10'], 1, '');
Q('Które zdanie najlepiej oddaje zasadę lex retro non agit?', ['prawo nie działa wstecz', 'nie ma kary bez winy', 'wyższy akt uchyla niższy', 'nikt nie jest sędzią we własnej sprawie'], 0, '');
Q('Okres między ogłoszeniem ustawy a jej wejściem w życie to:', ['kworum', 'vacatio legis', 'kontrasygnata', 'derogacja'], 1, '');
TF('Zasada legalizmu wynika z art. 7 Konstytucji RP.', true, '');

R('XI.2', 'charakteryzuje polskie tradycje konstytucyjne', `
| Rok | Akt | Najważniejsze cechy |
|---|---|---|
| **1791** | **Konstytucja 3 maja** (Ustawa Rządowa) | pierwsza w Europie, druga na świecie (po USA); **trójpodział władzy**, monarchia dziedziczna, zniesienie liberum veto i wolnej elekcji, mieszczanie zyskali prawa, chłopi „pod opieką prawa” |
| 1807 | Konstytucja Księstwa Warszawskiego | nadana przez **Napoleona**; równość wobec prawa, zniesienie poddaństwa osobistego, Kodeks Napoleona |
| 1815 | Konstytucja Królestwa Polskiego | nadana przez **Aleksandra I**; jedna z najbardziej liberalnych w Europie, łamana przez cara |
| 1919 | **Mała Konstytucja** | tymczasowa – Sejm Ustawodawczy suwerenem, J. Piłsudski Naczelnikiem Państwa |
| **1921** | **Konstytucja marcowa** (17 III) | demokratyczna, **system parlamentarno-gabinetowy**, silny Sejm, słaby prezydent; bogaty katalog praw |
| 1926 | nowela sierpniowa | wzmocnienie prezydenta (rozwiązywanie Sejmu, rozporządzenia z mocą ustawy) |
| **1935** | **Konstytucja kwietniowa** (23 IV) | **autorytarna** – prezydent „odpowiedzialny przed Bogiem i historią”, nadrzędny wobec innych organów |
| 1947 | Mała Konstytucja | tymczasowa po sfałszowanych wyborach, Rada Państwa |
| **1952** | **Konstytucja PRL** (22 VII) | wzorowana na stalinowskiej; fasadowy katalog praw; 1976 – wpisanie **kierowniczej roli PZPR** i przyjaźni z ZSRS |
| 1989 | nowela kwietniowa i grudniowa | po Okrągłym Stole: **Senat**, urząd **prezydenta**; w grudniu – nazwa **Rzeczpospolita Polska**, korona orła, demokratyczne państwo prawne |
| 1992 | **Mała Konstytucja** (17 X) | ustawa konstytucyjna o stosunkach między władzą ustawodawczą a wykonawczą |
| **1997** | **Konstytucja RP** (2 IV) | obowiązująca |`);
T('Konstytucja 3 maja', 'Ustawa Rządowa z 3 maja 1791 r. – pierwsza nowoczesna konstytucja w Europie; wprowadziła trójpodział władzy i zniosła liberum veto.');
T('Konstytucja marcowa', 'Konstytucja II RP z 17 marca 1921 r.; demokratyczna, ustanawiała system parlamentarno-gabinetowy z silnym Sejmem.');
T('Konstytucja kwietniowa', 'Konstytucja II RP z 23 kwietnia 1935 r.; autorytarna, z nadrzędną pozycją prezydenta „odpowiedzialnego przed Bogiem i historią”.');
T('Mała Konstytucja', 'Tymczasowa ustawa konstytucyjna regulująca podstawy ustroju; w Polsce z 1919, 1947 i 1992 r.');
Q('Która konstytucja wprowadziła w II RP silną pozycję prezydenta „odpowiedzialnego przed Bogiem i historią”?', ['marcowa (1921)', 'kwietniowa (1935)', 'Mała Konstytucja (1919)', 'Konstytucja PRL (1952)'], 1, '');
Q('Konstytucję Księstwa Warszawskiego nadał:', ['Aleksander I', 'Napoleon Bonaparte', 'Fryderyk Wilhelm III', 'Stanisław August Poniatowski'], 1, '');
Q('Kierowniczą rolę PZPR wpisano do Konstytucji PRL w roku:', ['1952', '1956', '1976', '1989'], 2, '');
Q('Mała Konstytucja z 1992 r. regulowała przede wszystkim:', ['prawa i wolności obywateli', 'stosunki między władzą ustawodawczą a wykonawczą', 'samorząd terytorialny', 'prawo wyborcze'], 1, '');
TF('Konstytucja marcowa z 1921 r. ustanowiła system parlamentarno-gabinetowy z silnym Sejmem.', true, '');

R('XI.4', 'charakteryzuje tło polityczne towarzyszące uchwaleniu Konstytucji RP z dnia 2 kwietnia 1997 r.', `
- Po 1989 r. obowiązywała **znowelizowana Konstytucja PRL** i **Mała Konstytucja (1992)** – potrzebna była nowa, pełna ustawa zasadnicza.
- **Ustawa konstytucyjna z 23 kwietnia 1992 r.** określiła tryb: projekt przygotowuje **Komisja Konstytucyjna Zgromadzenia Narodowego**, konstytucję uchwala **Zgromadzenie Narodowe**, a zatwierdza Naród w **referendum**.
- Po wyborach **1993 r.** większość w parlamencie miały **SLD i PSL**; wiele ugrupowań prawicowych było poza Sejmem (rozdrobnienie). Przewodniczącymi Komisji Konstytucyjnej byli kolejno **Aleksander Kwaśniewski**, Włodzimierz Cimoszewicz i Marek Mazurkiewicz.
- Do Komisji wpłynęło 7 projektów, w tym **obywatelski projekt „Solidarności”** (poparty przez ok. 900 tys. podpisów).
- **Spory**: preambuła i **invocatio Dei** (kompromisowa formuła zaproponowana przez **Tadeusza Mazowieckiego**), relacje państwa i Kościoła, ochrona życia, pozycja prezydenta, prawa socjalne, suwerenność wobec integracji europejskiej.
- **2 kwietnia 1997 r.** Zgromadzenie Narodowe uchwaliło Konstytucję (461 za, 31 przeciw, 5 wstrzymujących się).
- **Referendum konstytucyjne 25 maja 1997 r.**: **52,7% za**, frekwencja **42,9%** (w referendum konstytucyjnym nie obowiązywał wymóg 50% frekwencji). Prawica i „Solidarność” agitowały przeciw.
- Prezydent **Aleksander Kwaśniewski** podpisał konstytucję 16 lipca 1997 r.; weszła w życie **17 października 1997 r.**`);
T('Zgromadzenie Narodowe', 'Wspólne obrady Sejmu i Senatu pod przewodnictwem Marszałka Sejmu, np. przy zaprzysiężeniu prezydenta lub (w 1997 r.) uchwaleniu Konstytucji.');
T('Invocatio Dei', 'Wezwanie imienia Boga w tekście aktu prawnego; w preambule Konstytucji RP w formie otwartej – dla wierzących i niewierzących.');
T('Referendum konstytucyjne 1997', 'Referendum z 25 maja 1997 r., w którym 52,7% głosujących (przy frekwencji 42,9%) zatwierdziło nową Konstytucję RP.');
Q('Konstytucję RP uchwaliło 2 kwietnia 1997 r.:', ['Sejm', 'Senat', 'Zgromadzenie Narodowe', 'Naród w referendum'], 2, '');
Q('Konstytucja RP weszła w życie:', ['2 kwietnia 1997 r.', '25 maja 1997 r.', '16 lipca 1997 r.', '17 października 1997 r.'], 3, '');
Q('Kompromisową formułę preambuły (dla wierzących i niewierzących) zaproponował:', ['Tadeusz Mazowiecki', 'Aleksander Kwaśniewski', 'Lech Wałęsa', 'Jarosław Kaczyński'], 0, '');
Q('Jaki był wynik referendum konstytucyjnego 1997 r.?', ['ok. 52,7% za przy frekwencji ok. 43%', 'ok. 77% za przy frekwencji 59%', 'ok. 90% za przy frekwencji 70%', 'konstytucja została odrzucona'], 0, '77% za i 59% frekwencji to referendum akcesyjne z 2003 r.');
TF('Obywatelski projekt konstytucji złożyła NSZZ „Solidarność”.', true, '');

R('XI.5', 'charakteryzuje treść preambuły do Konstytucji RP z dnia 2 kwietnia 1997 r.', `
**Preambuła** to uroczysty wstęp do konstytucji – sama nie zawiera norm, ale jest **wskazówką interpretacyjną**. Najważniejsze elementy:

- **podmiot**: „**My, Naród Polski – wszyscy obywatele Rzeczypospolitej**” – ujęcie obywatelskie (polityczne) narodu,
- **invocatio Dei w formule otwartej**: obywatele „**zarówno wierzący w Boga** będącego źródłem prawdy, sprawiedliwości, dobra i piękna, **jak i nie podzielający tej wiary**, a te uniwersalne wartości wywodzący z innych źródeł”,
- **odwołanie do historii**: wdzięczność przodkom za ich pracę i **walkę o niepodległość**, nawiązanie do „najlepszych tradycji **Pierwszej i Drugiej Rzeczypospolitej**”, pamięć o „gorzkich doświadczeniach z czasów, gdy podstawowe wolności i prawa człowieka były w naszej Ojczyźnie łamane”,
- **kultura i wartości**: kultura zakorzeniona w **chrześcijańskim dziedzictwie Narodu** i **ogólnoludzkich wartościach**,
- **więź z Polakami za granicą** („z naszymi rodakami rozsianymi po świecie”),
- **współpraca z innymi krajami** dla dobra Rodziny Ludzkiej,
- **zasady ustroju**: poszanowanie **wolności i sprawiedliwości**, **współdziałanie władz**, **dialog społeczny**, **zasada pomocniczości** umacniająca uprawnienia obywateli i ich wspólnot,
- **odpowiedzialność „przed Bogiem lub przed własnym sumieniem”**,
- wezwanie, by stosujący konstytucję czynili to, dbając o zachowanie **przyrodzonej godności człowieka**.`);
T('Preambuła', 'Uroczysty wstęp do aktu prawnego (np. konstytucji) wyrażający jego cele i wartości; ma znaczenie interpretacyjne.');
Q('W preambule Konstytucji RP podmiotem jest:', ['Naród Polski rozumiany jako wspólnota etniczna', 'Naród Polski – wszyscy obywatele Rzeczypospolitej', 'Sejm i Senat', 'Prezydent RP'], 1, '');
Q('Która zasada ustrojowa jest wprost wymieniona w preambule?', ['zasada pomocniczości', 'zasada kadencyjności', 'zasada legalizmu', 'zasada incompatibilitas'], 0, '');
Q('Preambuła nawiązuje do tradycji:', ['tylko I Rzeczypospolitej', 'Pierwszej i Drugiej Rzeczypospolitej', 'PRL', 'Księstwa Warszawskiego'], 1, '');
TF('Preambuła odwołuje się do odpowiedzialności „przed Bogiem lub przed własnym sumieniem”.', true, '');

R('XI.6', 'wymienia najważniejsze organy władzy w RP, charakteryzuje relacje między nimi w świetle Konstytucji RP', `
## Organy władzy (art. 10)
- **ustawodawcza**: **Sejm** (460 posłów, kadencja 4 lata) i **Senat** (100 senatorów, 4 lata),
- **wykonawcza**: **Prezydent RP** (5 lat, max dwie kadencje) i **Rada Ministrów** (Prezes RM, wiceprezesi, ministrowie),
- **sądownicza**: **sądy** (Sąd Najwyższy, sądy powszechne, administracyjne z NSA, wojskowe) i **trybunały** (Trybunał Konstytucyjny, Trybunał Stanu).

## Relacje (równowaga władz)
**Sejm ↔ Rada Ministrów**
- powołanie rządu: **wotum zaufania** (bezwzględna większość głosów przy obecności co najmniej połowy posłów) – tzw. trzy kroki (art. 154–155),
- **konstruktywne wotum nieufności** (art. 158): wniosek min. **46 posłów** ze wskazaniem nowego premiera; uchwalane **większością ustawowej liczby posłów (231)**,
- wotum nieufności wobec ministra (art. 159: wniosek 69 posłów, większość ustawowa),
- kontrola: interpelacje, zapytania, komisje śledcze, **absolutorium**.

**Prezydent ↔ parlament**
- **weto** ustawodawcze – Sejm może je odrzucić **3/5 głosów** przy obecności połowy posłów,
- **wniosek do TK** o zbadanie ustawy przed podpisaniem,
- **skrócenie kadencji Sejmu** (art. 98 ust. 4 – gdy nie uda się powołać rządu; art. 225 – gdy budżet nie trafi do podpisu w ciągu 4 miesięcy),
- **orędzie** do Sejmu, Senatu lub ZN; zarządzanie wyborów,
- odpowiedzialność konstytucyjna prezydenta przed **Trybunałem Stanu** (oskarżenie uchwala **ZN 2/3 głosów** ustawowej liczby członków).

**Prezydent ↔ rząd**
- desygnowanie premiera, powołanie rządu, przyjmowanie dymisji,
- **kontrasygnata** (art. 144) – akty urzędowe prezydenta wymagają podpisu premiera (z wyjątkiem **prerogatyw**),
- **Rada Gabinetowa** (prezydent + Rada Ministrów; nie ma kompetencji rządu).

**Sądy i trybunały ↔ inne władze**
- niezależność i **niezawisłość** sędziów, sędziów powołuje prezydent na wniosek **KRS**,
- TK kontroluje zgodność ustaw z Konstytucją.`);
T('Konstruktywne wotum nieufności', 'Wyrażenie przez Sejm nieufności Radzie Ministrów z jednoczesnym wyborem nowego premiera; wymaga większości ustawowej liczby posłów (231) – art. 158.');
T('Wotum zaufania', 'Uchwała Sejmu potwierdzająca poparcie dla Rady Ministrów (przy powołaniu lub na wniosek premiera).');
T('Kontrasygnata', 'Podpis Prezesa Rady Ministrów pod aktem urzędowym prezydenta, oznaczający przejęcie za niego odpowiedzialności przed Sejmem (art. 144).');
T('Prerogatywy prezydenta', 'Uprawnienia prezydenta niewymagające kontrasygnaty premiera (art. 144 ust. 3), np. prawo łaski, weto, nadawanie obywatelstwa.');
T('Weto ustawodawcze', 'Odmowa podpisania ustawy przez prezydenta i przekazanie jej Sejmowi do ponownego rozpatrzenia; Sejm może je odrzucić większością 3/5.');
T('Absolutorium', 'Uchwała Sejmu (lub rady JST) zatwierdzająca wykonanie budżetu przez rząd (organ wykonawczy).');
T('Trybunał Stanu', 'Organ sądowy orzekający o odpowiedzialności konstytucyjnej najwyższych urzędników państwowych (art. 198–201).');
T('Rada Gabinetowa', 'Rada Ministrów obradująca pod przewodnictwem prezydenta w sprawach szczególnej wagi; nie ma kompetencji rządu (art. 141).');
Q('Konstruktywne wotum nieufności wymaga:', ['zwykłej większości głosów', 'większości ustawowej liczby posłów (231)', '2/3 głosów', '3/5 głosów'], 1, '');
Q('Ile głosów potrzeba w Sejmie, by odrzucić weto prezydenta?', ['bezwzględna większość', '3/5 głosów przy obecności co najmniej połowy posłów', '2/3 ustawowej liczby posłów', 'zwykła większość'], 1, '');
Q('Podpis premiera pod aktem urzędowym prezydenta to:', ['kontrasygnata', 'prerogatywa', 'ratyfikacja', 'promulgacja'], 0, '');
Q('Postawienie prezydenta w stan oskarżenia przed Trybunałem Stanu uchwala:', ['Sejm bezwzględną większością', 'Zgromadzenie Narodowe 2/3 głosów ustawowej liczby członków', 'Senat 3/5 głosów', 'Trybunał Konstytucyjny'], 1, '');
Q('Kadencja prezydenta RP trwa:', ['4 lata', '5 lat', '6 lat', '7 lat'], 1, '');
TF('Sędziów sądów powszechnych powołuje Prezydent RP na wniosek Krajowej Rady Sądownictwa.', true, '');
TF('Rada Gabinetowa ma kompetencje Rady Ministrów.', false, 'Art. 141 ust. 2 – Rada Gabinetowa nie ma kompetencji Rady Ministrów.');

R('XI.7', 'przedstawia proces legislacyjny opisany w Konstytucji RP', `
## 1. Inicjatywa ustawodawcza (art. 118)
przysługuje: **posłom** (grupa **15 posłów** lub **komisja** sejmowa), **Senatowi**, **Prezydentowi**, **Radzie Ministrów** oraz grupie **100 000 obywateli** (obywatelska inicjatywa). Projekt **ustawy budżetowej** może złożyć **tylko Rada Ministrów**.

## 2. Sejm – trzy czytania
**I czytanie** → prace w komisji → **II czytanie** (poprawki) → **III czytanie** (głosowanie). Sejm uchwala ustawy **zwykłą większością głosów** w obecności co najmniej **połowy** ustawowej liczby posłów.

## 3. Senat – **30 dni** (budżet: 20 dni, projekt pilny: 14 dni)
może: przyjąć bez zmian, **wprowadzić poprawki** albo **odrzucić** ustawę. Jeśli nic nie zrobi w terminie – ustawa uznana za przyjętą. Sejm może **odrzucić** uchwałę Senatu **bezwzględną większością** głosów przy obecności połowy posłów.

## 4. Prezydent – **21 dni** (budżet i projekt pilny: 7 dni)
- **podpisuje** i zarządza ogłoszenie w **Dzienniku Ustaw**,
- albo kieruje do **TK** (jeśli TK uzna ustawę za zgodną – prezydent musi podpisać),
- albo stosuje **weto** (Sejm może je odrzucić 3/5 głosów). Wobec **budżetu** prezydent nie ma weta – może tylko skierować go do TK.

## 5. Ogłoszenie i wejście w życie
publikacja w Dzienniku Ustaw, upływ **vacatio legis** (zwykle 14 dni).

**Projekt pilny** (art. 123) – może go wnieść Rada Ministrów; nie dotyczy podatków, wyborów, ustroju i kompetencji organów oraz kodeksów.`);
T('Inicjatywa ustawodawcza', 'Prawo wniesienia projektu ustawy do Sejmu; mają je: 15 posłów, komisja sejmowa, Senat, Prezydent, Rada Ministrów i 100 tys. obywateli.');
T('Obywatelska inicjatywa ustawodawcza', 'Prawo grupy co najmniej 100 tys. obywateli mających prawo wybierania posłów do wniesienia projektu ustawy (art. 118 ust. 2).');
T('Projekt pilny', 'Projekt ustawy Rady Ministrów rozpatrywany w skróconym trybie (art. 123); nie mogą nim być m.in. ustawy podatkowe, wyborcze i kodeksy.');
T('Dziennik Ustaw', 'Urzędowy publikator, w którym ogłasza się ustawy, rozporządzenia i ratyfikowane umowy międzynarodowe.');
Q('Projekt ustawy budżetowej może wnieść:', ['każdy podmiot z inicjatywą ustawodawczą', 'tylko Rada Ministrów', 'Prezydent', 'Senat'], 1, 'Art. 221 Konstytucji.');
Q('Ile czasu ma Senat na rozpatrzenie zwykłej ustawy?', ['14 dni', '20 dni', '30 dni', '60 dni'], 2, '');
Q('Ile czasu ma prezydent na podpisanie zwykłej ustawy?', ['7 dni', '14 dni', '21 dni', '30 dni'], 2, '');
Q('Ilu obywateli musi poprzeć obywatelski projekt ustawy?', ['10 tys.', '50 tys.', '100 tys.', '500 tys.'], 2, '');
Q('Sejm odrzuca poprawki Senatu:', ['zwykłą większością', 'bezwzględną większością głosów przy obecności połowy posłów', '3/5 głosów', '2/3 głosów'], 1, '');
TF('Prezydent może zawetować ustawę budżetową.', false, 'Wobec budżetu prezydent może jedynie wystąpić do TK – nie ma prawa weta.');
TF('Jeśli TK uzna ustawę za zgodną z Konstytucją, prezydent nie może odmówić jej podpisania.', true, '');

R('XI.8', 'omawia najważniejsze organy kontroli państwowej oraz sądownictwa konstytucyjnego', `
## Organy kontroli państwowej i ochrony prawa (rozdział IX)
- **Najwyższa Izba Kontroli (NIK)** (art. 202–207) – naczelny organ kontroli państwowej, **podlega Sejmowi**; kontroluje administrację rządową, NBP, państwowe osoby prawne (obowiązkowo), a samorząd i inne podmioty – w zakresie środków publicznych. Kryteria: **legalność, gospodarność, celowość, rzetelność**. **Prezesa NIK** powołuje Sejm za zgodą Senatu na **6 lat**. Przedstawia Sejmowi analizę wykonania budżetu.
- **Rzecznik Praw Obywatelskich (RPO)** (art. 208–212) – stoi na straży wolności i praw człowieka i obywatela; każdy może się do niego zwrócić (art. 80); może m.in. kierować wnioski do TK, przystępować do postępowań, wnosić skargi nadzwyczajne. Powołuje Sejm za zgodą Senatu na **5 lat**.
- **Krajowa Rada Radiofonii i Telewizji** (art. 213–215).
- Inne: **Rzecznik Praw Dziecka**, Prezes Urzędu Ochrony Danych Osobowych.

## Sądownictwo konstytucyjne
- **Trybunał Konstytucyjny** (art. 188–197) – **15 sędziów** wybieranych indywidualnie przez **Sejm** na **9 lat**. Orzeka o: zgodności **ustaw i umów międzynarodowych z Konstytucją**, zgodności przepisów wydawanych przez organy centralne z Konstytucją i ustawami, **skargach konstytucyjnych**, sporach kompetencyjnych między centralnymi organami, zgodności z Konstytucją celów i działalności **partii**; stwierdza przeszkodę w sprawowaniu urzędu przez prezydenta. Orzeczenia są **ostateczne i powszechnie obowiązujące**. (Od 2015 r. trwa ostry spór polityczno-prawny o skład i status TK.)
- **Trybunał Stanu** (art. 198–201) – orzeka o **odpowiedzialności konstytucyjnej** (naruszenie Konstytucji lub ustawy) m.in. prezydenta, premiera i ministrów, prezesa NBP, prezesa NIK, członków KRRiT, Naczelnego Dowódcy Sił Zbrojnych, posłów i senatorów (w zakresie art. 107). Przewodniczy **Pierwszy Prezes Sądu Najwyższego**, członków wybiera Sejm na czas swojej kadencji.`);
T('Najwyższa Izba Kontroli (NIK)', 'Naczelny organ kontroli państwowej podległy Sejmowi; bada działalność administracji pod kątem legalności, gospodarności, celowości i rzetelności.');
T('Rzecznik Praw Obywatelskich', 'Konstytucyjny organ stojący na straży praw i wolności człowieka i obywatela; powoływany przez Sejm za zgodą Senatu na 5 lat.');
T('Trybunał Konstytucyjny', 'Organ sądowy (15 sędziów wybieranych przez Sejm na 9 lat) badający zgodność aktów prawnych z Konstytucją; jego orzeczenia są ostateczne.');
T('Skarga konstytucyjna', 'Środek ochrony praw: każdy, czyje konstytucyjne wolności lub prawa zostały naruszone, może po wyczerpaniu drogi prawnej wnieść skargę do TK na przepis, na podstawie którego orzeczono o jego sprawach (art. 79).');
T('Odpowiedzialność konstytucyjna', 'Odpowiedzialność najwyższych urzędników przed Trybunałem Stanu za naruszenie Konstytucji lub ustawy w związku z zajmowanym stanowiskiem.');
Q('Ilu sędziów liczy Trybunał Konstytucyjny i na jaką kadencję są wybierani?', ['9 sędziów na 6 lat', '15 sędziów na 9 lat', '15 sędziów dożywotnio', '12 sędziów na 4 lata'], 1, '');
Q('Najwyższa Izba Kontroli podlega:', ['Prezydentowi', 'Radzie Ministrów', 'Sejmowi', 'Senatowi'], 2, '');
Q('Kryteria kontroli NIK to:', ['legalność, gospodarność, celowość, rzetelność', 'skuteczność, szybkość, tanio', 'zgodność z Konstytucją i umowami', 'tylko legalność'], 0, '');
Q('Przewodniczącym Trybunału Stanu jest:', ['Prezes TK', 'Pierwszy Prezes Sądu Najwyższego', 'Marszałek Sejmu', 'Prokurator Generalny'], 1, '');
Q('Instrument, za pomocą którego obywatel może zaskarżyć przepis do TK po wyczerpaniu drogi prawnej, to:', ['petycja', 'skarga konstytucyjna', 'interpelacja', 'kasacja'], 1, '');
TF('RPO jest powoływany przez Sejm za zgodą Senatu na 5 lat.', true, '');

R('XI.9', 'charakteryzuje zakres praw człowieka i praw obywatelskich w Konstytucji RP, zaczynając od gwarancji prawnej ochrony życia każdego człowieka', `
Rozdział II Konstytucji: **„Wolności, prawa i obowiązki człowieka i obywatela”** (art. 30–86).

## Zasady ogólne (art. 30–37)
godność (30), wolność (31), **równość wobec prawa i zakaz dyskryminacji** (32), równouprawnienie kobiet i mężczyzn (33), obywatelstwo (34), prawa mniejszości (35), opieka konsularna (36), prawa cudzoziemców (37).

## Wolności i prawa osobiste (art. 38–56)
- **art. 38: „Rzeczpospolita Polska zapewnia każdemu człowiekowi prawną ochronę życia”** – punkt wyjścia całego katalogu,
- zakaz eksperymentów bez zgody, **tortur** i kar cielesnych (39–40), nietykalność i wolność osobista (41), odpowiedzialność karna tylko za czyny zabronione ustawą, **prawo do obrony, domniemanie niewinności** (42), **prawo do sądu** (45),
- **prywatność**, życie rodzinne, dobre imię (47), wychowanie dzieci (48), **tajemnica komunikowania** (49), nienaruszalność mieszkania (50), ochrona danych (51), **wolność poruszania się** (52), **wolność sumienia i religii** (53), **wolność wyrażania poglądów** (54), zakaz ekstradycji obywatela (z wyjątkami – 55), prawo azylu (56).

## Wolności i prawa polityczne (art. 57–63)
**zgromadzeń** (57), **zrzeszania się** (58), wolność związkowa (59), dostęp do służby publicznej (60), **dostęp do informacji publicznej** (61), **prawa wyborcze** (62), **petycje, wnioski, skargi** (63).

## Prawa ekonomiczne, socjalne i kulturalne (art. 64–76)
**własność i dziedziczenie** (64), wolność wyboru zawodu, minimalne wynagrodzenie (65), bezpieczne warunki pracy (66), **zabezpieczenie społeczne** (67), **ochrona zdrowia** (68), **nauka** – obowiązkowa do 18 lat, bezpłatna w szkołach publicznych (70), dobro rodziny (71), **prawa dziecka** (72), wolność twórczości i badań (73), ochrona środowiska (74), polityka mieszkaniowa (75), ochrona konsumentów (76).

## Środki ochrony (art. 77–81)
prawo do **odszkodowania** za szkodę wyrządzoną przez władzę (77), zaskarżanie orzeczeń (78), **skarga konstytucyjna** (79), wniosek do **RPO** (80); art. 81 – niektórych praw socjalnych można dochodzić tylko **w granicach ustawy**.

## Obowiązki (art. 82–86)`);
T('Prawna ochrona życia (art. 38)', 'Konstytucyjna gwarancja: „Rzeczpospolita Polska zapewnia każdemu człowiekowi prawną ochronę życia”.');
T('Zakaz dyskryminacji', 'Zasada (art. 32 ust. 2): nikt nie może być dyskryminowany w życiu politycznym, społecznym lub gospodarczym z jakiejkolwiek przyczyny.');
T('Prawo do informacji publicznej', 'Prawo obywatela do uzyskiwania informacji o działalności organów władzy publicznej i osób pełniących funkcje publiczne (art. 61).');
T('Petycja', 'Pismo obywatela (grupy) do organu władzy z żądaniem lub prośbą w sprawie interesu publicznego lub własnego (art. 63).');
Q('Od którego artykułu Konstytucji – zgodnie z podstawą programową – rozpoczyna się omawianie praw osobistych (ochrona życia)?', ['art. 30', 'art. 38', 'art. 45', 'art. 54'], 1, '');
Q('Prawo do sądu gwarantuje artykuł:', ['42', '45', '47', '61'], 1, '');
Q('Do której kategorii należy prawo do ochrony zdrowia?', ['wolności osobiste', 'prawa polityczne', 'prawa ekonomiczne, socjalne i kulturalne', 'środki ochrony'], 2, '');
Q('Dostęp do informacji publicznej to prawo:', ['osobiste', 'polityczne', 'socjalne', 'kulturalne'], 1, 'Art. 61 znajduje się wśród wolności i praw politycznych.');
Q('Nauka w Polsce jest obowiązkowa do:', ['15. roku życia', '16. roku życia', '18. roku życia', 'ukończenia szkoły podstawowej'], 2, 'Art. 70 ust. 1.');
TF('Wolność sumienia i religii należy do wolności i praw osobistych.', true, '');
TF('Wszystkie prawa socjalne można dochodzić bezpośrednio na podstawie Konstytucji, bez ograniczeń ustawowych.', false, 'Art. 81 – część z nich tylko w granicach ustawy.');

R('XI.10', 'charakteryzuje główne zasady obowiązującego w RP prawa wyborczego (wybory pięcioprzymiotnikowe, próg wyborczy)', `
## Wybory do Sejmu – pięcioprzymiotnikowe (art. 96)
- **powszechne** – prawo głosu ma każdy obywatel, który ukończył **18 lat** (nie dotyczy osób ubezwłasnowolnionych i pozbawionych praw publicznych lub wyborczych prawomocnym wyrokiem),
- **równe** – każdy głos ma taką samą wagę (formalnie: jeden wyborca – jeden głos; materialnie: podobna liczba wyborców na mandat),
- **bezpośrednie** – wyborcy sami wybierają posłów, bez pośredników,
- **proporcjonalne** – mandaty dzielone proporcjonalnie do liczby głosów (metoda **D’Hondta**, **41 okręgów**, 7–20 mandatów),
- **tajne** – nikt nie może poznać, jak głosował wyborca.

## Senat (art. 97) – powszechne, bezpośrednie, tajne
system **większościowy** w **100 jednomandatowych okręgach** (od 2011 r.) – wygrywa kandydat z największą liczbą głosów.

## Prezydent (art. 127) – powszechne, równe, bezpośrednie, tajne
wymagana **bezwzględna większość** (ponad 50%) – w razie potrzeby **druga tura** po 14 dniach.

## Próg wyborczy (Sejm)
- **5%** – komitety partii i komitety wyborców,
- **8%** – komitety koalicyjne,
- **zwolnienie** – komitety mniejszości narodowych.

## Bierne prawo wyborcze (wiek)
- **Sejm – 21 lat**, **Senat – 30 lat**, **Prezydent – 35 lat** (+ 100 tys. podpisów), radny – 18 lat, wójt/burmistrz – 25 lat, **Parlament Europejski – 21 lat**.

Wybory przeprowadza **Państwowa Komisja Wyborcza** (PKW) i Krajowe Biuro Wyborcze; podstawą jest **Kodeks wyborczy** (2011). Ważność wyborów stwierdza Sąd Najwyższy.`);
T('Wybory pięcioprzymiotnikowe', 'Wybory powszechne, równe, bezpośrednie, proporcjonalne i tajne – takie są w Polsce wybory do Sejmu (art. 96).');
T('Zasada powszechności wyborów', 'Prawo głosu przysługuje wszystkim pełnoletnim obywatelom, z wyjątkiem osób wyłączonych przez prawo (np. ubezwłasnowolnionych).');
T('Zasada równości wyborów', 'Każdy wyborca ma taką samą liczbę głosów (równość formalna), a głosy mają podobną wagę (równość materialna).');
T('Zasada proporcjonalności wyborów', 'Podział mandatów proporcjonalnie do liczby głosów oddanych na listy (w Polsce metodą D’Hondta).');
T('Próg wyborczy', 'Minimalny odsetek głosów, który musi zdobyć komitet, by uczestniczyć w podziale mandatów (Sejm: 5% – partie, 8% – koalicje).');
T('Metoda D’Hondta', 'Metoda przeliczania głosów na mandaty: liczby głosów dzieli się przez kolejne liczby naturalne (1, 2, 3…), a mandaty przypadają największym ilorazom; sprzyja dużym ugrupowaniom.');
T('Czynne prawo wyborcze', 'Prawo do głosowania w wyborach (w Polsce od 18 lat).');
T('Bierne prawo wyborcze', 'Prawo do kandydowania w wyborach (np. do Sejmu od 21 lat, do Senatu od 30, na prezydenta od 35).');
T('Państwowa Komisja Wyborcza', 'Stały, najwyższy organ wyborczy właściwy w sprawach przeprowadzania wyborów i referendów.');
Q('Który przymiotnik NIE dotyczy wyborów do Senatu?', ['powszechne', 'bezpośrednie', 'proporcjonalne', 'tajne'], 2, 'Senat wybierany jest większościowo w 100 okręgach jednomandatowych.');
Q('Jaki jest próg wyborczy dla komitetu koalicyjnego w wyborach do Sejmu?', ['3%', '5%', '8%', '10%'], 2, '');
Q('Od ilu lat można kandydować do Senatu?', ['18', '21', '30', '35'], 2, '');
Q('Metodą przeliczania głosów na mandaty w wyborach do Sejmu jest metoda:', ['Sainte-Laguë', 'D’Hondta', 'Hare’a-Niemeyera', 'większości względnej'], 1, '');
Q('Ile okręgów wyborczych jest w wyborach do Sejmu?', ['16', '41', '100', '460'], 1, '');
Q('Zasada, zgodnie z którą każdy wyborca ma jeden głos, to zasada:', ['powszechności', 'równości', 'bezpośredniości', 'tajności'], 1, '');
TF('Kandydat na prezydenta musi zebrać co najmniej 100 tys. podpisów poparcia.', true, '');
TF('Komitety mniejszości narodowych mogą być zwolnione z progu wyborczego.', true, '');

R('XI.11', 'wymienia główne organy Sejmu i Senatu RP', `
## Sejm
- **Marszałek Sejmu** – przewodniczy obradom, strzeże praw Sejmu, reprezentuje go na zewnątrz; przewodniczy też **Zgromadzeniu Narodowemu**; w razie opróżnienia urzędu prezydenta tymczasowo wykonuje jego obowiązki,
- **Prezydium Sejmu** – marszałek i wicemarszałkowie (organizacja prac),
- **Konwent Seniorów** – prezydium oraz przewodniczący klubów i przedstawiciele kół (zapewnia współdziałanie klubów, uzgadnia harmonogram),
- **komisje sejmowe** – stałe, nadzwyczajne, **śledcze**,
- pomocniczo: **Kancelaria Sejmu** (szef Kancelarii), Straż Marszałkowska.

**Kluby** (min. 15 posłów) i **koła** (min. 3 posłów) to zrzeszenia posłów, a nie organy Sejmu.

## Senat
- **Marszałek Senatu**, **Prezydium Senatu**, **Konwent Seniorów**, **komisje senackie**, Kancelaria Senatu.

## Zgromadzenie Narodowe
Sejm i Senat obradujące wspólnie (przewodniczy Marszałek Sejmu, a w zastępstwie Marszałek Senatu) – m.in. zaprzysiężenie prezydenta, postawienie prezydenta w stan oskarżenia, uznanie trwałej niezdolności prezydenta, wysłuchanie orędzia.`);
T('Marszałek Sejmu', 'Organ Sejmu przewodniczący jego obradom i reprezentujący go; przewodniczy też Zgromadzeniu Narodowemu i w razie potrzeby zastępuje prezydenta.');
T('Prezydium Sejmu', 'Organ Sejmu złożony z marszałka i wicemarszałków, organizujący prace izby.');
T('Konwent Seniorów', 'Organ Sejmu (i Senatu) złożony z prezydium oraz przewodniczących klubów i przedstawicieli kół; zapewnia współdziałanie klubów.');
T('Klub poselski', 'Zrzeszenie co najmniej 15 posłów (zwykle z jednej partii lub koalicji); klub parlamentarny może też obejmować senatorów.');
T('Koło poselskie', 'Zrzeszenie co najmniej 3 posłów.');
Q('Który organ Sejmu składa się z marszałka i wicemarszałków?', ['Konwent Seniorów', 'Prezydium Sejmu', 'Kancelaria Sejmu', 'Komisja Regulaminowa'], 1, '');
Q('Ilu posłów potrzeba do utworzenia klubu poselskiego?', ['3', '7', '15', '46'], 2, '');
Q('Zgromadzeniu Narodowemu przewodniczy:', ['Marszałek Senatu', 'Marszałek Sejmu', 'Prezydent', 'najstarszy poseł'], 1, '');
TF('Kluby i koła poselskie są organami Sejmu.', false, 'To zrzeszenia posłów; organami są m.in. marszałek, prezydium, Konwent Seniorów i komisje.');

R('XI.12', 'wymienia aktualnych marszałków obu izb polskiego parlamentu', `
**Stan na październik 2026 r.** (sprawdź aktualność przed egzaminem):

- **Marszałek Sejmu: Włodzimierz Czarzasty** (Nowa Lewica) – od **18 listopada 2025 r.**; zastąpił **Szymona Hołownię** (Polska 2050), który był marszałkiem od 13 listopada 2023 r. Zmiana wynikała z **umowy koalicyjnej** o rotacji na stanowisku marszałka.
- **Marszałek Senatu: Małgorzata Kidawa-Błońska** (Koalicja Obywatelska) – od **13 listopada 2023 r.** (wcześniej, w latach 2015, była marszałkiem Sejmu).

Wicemarszałkowie Sejmu X kadencji (2026): Szymon Hołownia, Krzysztof Bosak, Dorota Niedziela, Monika Wielichowska, Piotr Zgorzelski, Marcin Horała.

## Marszałkowie Sejmu III RP – wybrane postaci (dla kontekstu)
Mikołaj Kozakiewicz (1989–1991), Wiesław Chrzanowski, Józef Oleksy, Józef Zych, Maciej Płażyński, Marek Borowski, Marek Jurek, Bronisław Komorowski, Grzegorz Schetyna, Ewa Kopacz, Radosław Sikorski, Marek Kuchciński, Elżbieta Witek, Szymon Hołownia, Włodzimierz Czarzasty.`);
T('Rotacja marszałków (X kadencja)', 'Zapisana w umowie koalicyjnej z 2023 r. zmiana na stanowisku Marszałka Sejmu: Szymon Hołownia (2023–2025), następnie Włodzimierz Czarzasty (od XI 2025).');
Q('Kto jest Marszałkiem Sejmu (stan na październik 2026 r.)?', ['Szymon Hołownia', 'Włodzimierz Czarzasty', 'Elżbieta Witek', 'Małgorzata Kidawa-Błońska'], 1, 'Od 18 listopada 2025 r.');
Q('Kto jest Marszałkiem Senatu (stan na październik 2026 r.)?', ['Tomasz Grodzki', 'Małgorzata Kidawa-Błońska', 'Stanisław Karczewski', 'Włodzimierz Czarzasty'], 1, 'Od 13 listopada 2023 r.');
Q('Z jakiej partii wywodzi się obecny Marszałek Sejmu?', ['Koalicja Obywatelska', 'Nowa Lewica', 'Polska 2050', 'PSL'], 1, '');
TF('Szymon Hołownia był Marszałkiem Sejmu od listopada 2023 r. do listopada 2025 r.', true, '');

R('XI.13', 'podaje znaczenie pojęciowe pierwszego, drugiego i trzeciego czytania ustaw w Sejmie', `
## I czytanie
- **przedstawienie uzasadnienia projektu** przez wnioskodawcę, pytania i **debata nad ogólnymi zasadami** projektu,
- odbywa się **na posiedzeniu plenarnym Sejmu** (obowiązkowo m.in. dla: zmian Konstytucji, budżetu, podatków, prawa wyborczego, ustroju i kompetencji organów, kodeksów) lub **w komisji**,
- możliwy wniosek o **odrzucenie projektu w całości**,
- projekt kierowany jest do **komisji**, która go rozpatruje i przygotowuje **sprawozdanie**.

## II czytanie
- na posiedzeniu Sejmu: **sprawozdanie komisji**, debata,
- **zgłaszanie poprawek i wniosków** (przez wnioskodawców, kluby, grupy 15 posłów),
- jeśli zgłoszono poprawki – projekt **wraca do komisji**, która je opiniuje.

## III czytanie
- przedstawienie **dodatkowego sprawozdania komisji** (o poprawkach),
- **głosowania**: najpierw nad wnioskiem o odrzucenie projektu, potem nad **poprawkami**, na końcu **nad całością** projektu.`);
T('Pierwsze czytanie', 'Etap prac Sejmu: uzasadnienie projektu przez wnioskodawcę, pytania i debata nad jego zasadami, skierowanie do komisji.');
T('Drugie czytanie', 'Etap prac Sejmu: sprawozdanie komisji, debata i zgłaszanie poprawek do projektu.');
T('Trzecie czytanie', 'Etap prac Sejmu: dodatkowe sprawozdanie komisji i głosowania nad poprawkami oraz nad całością projektu.');
Q('Na którym etapie zgłasza się poprawki do projektu ustawy na posiedzeniu Sejmu?', ['I czytanie', 'II czytanie', 'III czytanie', 'w Senacie'], 1, '');
Q('Głosowanie nad całością projektu ustawy odbywa się w:', ['I czytaniu', 'II czytaniu', 'III czytaniu', 'komisji'], 2, '');
Q('Uzasadnienie projektu przez wnioskodawcę i debata nad jego zasadami to:', ['I czytanie', 'II czytanie', 'III czytanie', 'wysłuchanie publiczne'], 0, '');
TF('Pierwsze czytanie projektu zmiany Konstytucji musi odbyć się na posiedzeniu plenarnym Sejmu.', true, '');

R('XI.14', 'charakteryzuje rolę komisji sejmowych (senackich) w procesie legislacyjnym', `
**Komisje** to organy wewnętrzne izb złożone z posłów (senatorów), w których odbywa się **najważniejsza, szczegółowa praca nad projektami**.

## Rodzaje komisji sejmowych
- **stałe** (ok. 30), np. Ustawodawcza, Finansów Publicznych, Spraw Zagranicznych, Obrony Narodowej, Edukacji i Nauki, Zdrowia, **Łączności z Polakami za Granicą**, do Spraw Służb Specjalnych, Regulaminowa,
- **nadzwyczajne** – powoływane do konkretnego zadania (np. do rozpatrzenia projektu kodeksu),
- **śledcze** (art. 111) – do zbadania określonej sprawy.

## Rola w procesie legislacyjnym
- przeprowadzanie **I czytania** (gdy nie ma wymogu posiedzenia plenarnego),
- **szczegółowe rozpatrywanie projektu** – artykuł po artykule, poprawki, opinie ekspertów, Biura Legislacyjnego, rządu, organizacji społecznych (**wysłuchanie publiczne**),
- przygotowanie **sprawozdania** dla Sejmu (rekomendacja przyjęcia lub odrzucenia),
- **opiniowanie poprawek** zgłoszonych w II czytaniu i poprawek Senatu,
- komisje mogą też mieć **inicjatywę ustawodawczą**.

## Inne zadania
kontrola rządu (informacje ministrów), **dezyderaty** (postulaty do rządu) i **opinie**, rozpatrywanie sprawozdań i petycji (Komisja do Spraw Petycji).

**Komisje senackie** analizują ustawy uchwalone przez Sejm i proponują Senatowi poprawki lub odrzucenie; ważna jest **Komisja Spraw Emigracji i Łączności z Polakami za Granicą**.`);
T('Komisja sejmowa', 'Organ wewnętrzny Sejmu złożony z posłów, rozpatrujący szczegółowo projekty ustaw i sprawujący kontrolę w swojej dziedzinie.');
T('Komisja śledcza', 'Komisja powoływana przez Sejm do zbadania określonej sprawy (art. 111); może wzywać świadków i żądać dokumentów.');
T('Dezyderat', 'Postulat komisji sejmowej skierowany do Rady Ministrów lub jej członków w określonej sprawie.');
T('Wysłuchanie publiczne', 'Procedura, w której zainteresowane podmioty (obywatele, organizacje) mogą przedstawić komisji swoje stanowisko wobec projektu ustawy.');
Q('Który typ komisji powołuje się do zbadania konkretnej sprawy (np. afery)?', ['stała', 'nadzwyczajna', 'śledcza', 'regulaminowa'], 2, '');
Q('Postulat komisji skierowany do rządu to:', ['interpelacja', 'dezyderat', 'petycja', 'inicjatywa'], 1, '');
TF('Komisje sejmowe przygotowują sprawozdania o projektach ustaw dla Sejmu.', true, '');

R('XI.15', 'wyjaśnia pojęcie kworum w parlamencie', `
**Kworum** to **minimalna liczba członków** organu kolegialnego, których obecność jest wymagana, by podjęte uchwały były **ważne**.

- **Sejm**: co najmniej **połowa ustawowej liczby posłów** – czyli **230**,
- **Senat**: połowa ustawowej liczby senatorów – **50**,
- **Zgromadzenie Narodowe**: połowa ustawowej liczby członków (560 → 280).

## Rodzaje większości (często pytanie na maturze!)
- **zwykła** – więcej głosów „za” niż „przeciw” (wstrzymujące się nie liczą się) – np. **uchwalanie ustaw**,
- **bezwzględna** – więcej „za” niż łącznie „przeciw” i „wstrzymujących się” (ponad połowa głosujących) – np. **wotum zaufania**, odrzucenie poprawek Senatu, zarządzenie referendum przez Sejm,
- **kwalifikowana** – np. **3/5** (odrzucenie weta), **2/3** (zmiana Konstytucji w Sejmie, skrócenie kadencji Sejmu – 2/3 ustawowej liczby posłów),
- **ustawowa** – liczona od **ustawowej** liczby członków, a nie od obecnych: **większość ustawowej liczby posłów = 231** (konstruktywne wotum nieufności, wotum nieufności wobec ministra).

**Przykład**: na sali jest 400 posłów: 190 za, 150 przeciw, 60 wstrzymało się → większość zwykła **jest** (190 > 150), bezwzględnej **nie ma** (190 < 210).`);
T('Kworum', 'Minimalna liczba członków organu kolegialnego, których obecność jest wymagana do ważnego podjęcia uchwały (w Sejmie – 230 posłów).');
T('Większość zwykła', 'Więcej głosów „za” niż „przeciw”; głosy wstrzymujące się nie są brane pod uwagę.');
T('Większość bezwzględna', 'Więcej głosów „za” niż suma głosów „przeciw” i „wstrzymujących się” (ponad połowa ważnie głosujących).');
T('Większość kwalifikowana', 'Większość wyższa niż bezwzględna, np. 3/5 lub 2/3 głosów.');
T('Większość ustawowa', 'Większość liczona od ustawowej liczby członków organu (w Sejmie 231 z 460), a nie od liczby obecnych.');
Q('Jakie jest kworum w Sejmie?', ['115 posłów', '230 posłów', '231 posłów', '307 posłów'], 1, '');
Q('W głosowaniu: 200 za, 150 przeciw, 70 wstrzymało się. Czy uzyskano większość bezwzględną?', ['tak', 'nie', 'tylko w Senacie', 'nie da się ustalić'], 1, 'Bezwzględna wymaga, by „za” > „przeciw” + „wstrzymujący się”: 200 < 220.');
Q('Konstruktywne wotum nieufności wymaga większości:', ['zwykłej', 'bezwzględnej', 'ustawowej (231)', '2/3'], 2, '');
Q('Zmiana Konstytucji wymaga w Sejmie:', ['3/5 głosów', '2/3 głosów przy obecności co najmniej połowy posłów', 'większości ustawowej', 'zwykłej większości'], 1, 'Art. 235 ust. 4.');
TF('Ustawy zwykłe Sejm uchwala zwykłą większością głosów przy obecności co najmniej połowy posłów.', true, '');

R('XI.16', 'charakteryzuje pozaustawodawcze znaczenie parlamentu (np. umacnianie więzi z Polonią, rola obu izb w polskiej dyplomacji publicznej)', `
Poza stanowieniem prawa parlament pełni wiele innych ról:

## Funkcja kontrolna (głównie Sejm)
interpelacje, zapytania poselskie, **pytania w sprawach bieżących**, informacje bieżące, komisje śledcze, **absolutorium**, wotum nieufności, rozpatrywanie sprawozdań NIK, RPO, KRRiT.

## Funkcja kreacyjna
wybór i powoływanie organów (np. sędziów TK, Prezesa NIK, RPO, członków RPP i KRRiT).

## Umacnianie więzi z Polonią
- tradycyjnie **Senat** sprawuje szczególną **opiekę nad Polonią i Polakami za granicą** (od 1990 r.) – m.in. wspieranie organizacji polonijnych, szkół i mediów polskich za granicą,
- **senacka Komisja Spraw Emigracji i Łączności z Polakami za Granicą**, sejmowa **Komisja Łączności z Polakami za Granicą**,
- **Zjazdy Polonii i Polaków z Zagranicy** organizowane przez Senat, ustanowienie **Dnia Polonii i Polaków za Granicą** (2 maja).

## Dyplomacja parlamentarna i publiczna
- **grupy bilateralne** (polsko-ukraińska, polsko-litewska itd.), wizyty delegacji, przyjmowanie przywódców,
- udział w **zgromadzeniach parlamentarnych**: NATO, Rady Europy, OBWE, Unii dla Śródziemnomorza; **Zgromadzenie Parlamentarne Polska–Litwa–Ukraina**, współpraca parlamentów państw V4 i Trójmorza,
- **uchwały okolicznościowe** (np. upamiętniające rocznice, ofiary zbrodni – np. uchwała o ludobójstwie na Wołyniu z 2016 r., uchwały w sprawie Ukrainy),
- **Zgromadzenie Narodowe** zwoływane z okazji uroczystości (np. 1050. rocznica chrztu Polski).`);
T('Interpelacja', 'Pisemne wystąpienie posła do premiera lub ministra w sprawie o zasadniczym charakterze, wymagające odpowiedzi w ciągu 21 dni.');
T('Zapytanie poselskie', 'Wystąpienie posła do członka rządu w sprawie jednostkowej.');
T('Pytania w sprawach bieżących', 'Ustne pytania posłów do członków rządu zadawane na posiedzeniu Sejmu z bieżącą odpowiedzią.');
T('Dyplomacja parlamentarna', 'Działania parlamentu i parlamentarzystów w stosunkach międzynarodowych: wizyty, grupy bilateralne, udział w zgromadzeniach parlamentarnych.');
Q('Która izba tradycyjnie sprawuje szczególną opiekę nad Polonią?', ['Sejm', 'Senat', 'Zgromadzenie Narodowe', 'żadna'], 1, '');
Q('Dzień Polonii i Polaków za Granicą obchodzimy:', ['3 maja', '2 maja', '11 listopada', '15 sierpnia'], 1, '');
Q('Wystąpienie posła do ministra w sprawie o zasadniczym charakterze to:', ['interpelacja', 'petycja', 'dezyderat', 'votum separatum'], 0, '');
TF('Udział w Zgromadzeniu Parlamentarnym NATO to przykład dyplomacji parlamentarnej.', true, '');

R('XI.17', 'wskazuje na elementy demokracji bezpośredniej obecne w Konstytucji RP', `
Konstytucja (art. 4): Naród sprawuje władzę **przez przedstawicieli lub bezpośrednio**.

## Instytucje demokracji bezpośredniej
- **referendum ogólnokrajowe** (art. 125) – w sprawach o szczególnym znaczeniu dla państwa; zarządza je **Sejm** (bezwzględną większością przy obecności połowy posłów) lub **Prezydent za zgodą Senatu**; wynik jest **wiążący**, gdy wzięła udział **ponad połowa** uprawnionych,
- **referendum zatwierdzające zmianę Konstytucji** (art. 235 ust. 6) – przy zmianie rozdziałów I, II lub XII, na żądanie Prezydenta, 1/5 posłów lub Senatu; **bez progu frekwencji**,
- **referendum w sprawie ratyfikacji umowy przekazującej kompetencje** organizacji międzynarodowej (art. 90 ust. 3) – np. **akcesja do UE (2003)**,
- **referendum lokalne** (art. 170) – m.in. w sprawie **odwołania organów** JST (ważne przy frekwencji ≥ 3/5 udziału w wyborach tego organu),
- **obywatelska inicjatywa ustawodawcza** (art. 118 ust. 2) – 100 tys. obywateli,
- (szerzej: **wybory**, petycje, budżet obywatelski, konsultacje).

## Referenda ogólnokrajowe w III RP
| Rok | Temat | Frekwencja | Ważne? |
|---|---|---|---|
| 1996 | uwłaszczenie i prywatyzacja | ok. 32% | nie |
| **1997** | **Konstytucja** | 42,9% | tak (brak progu) – 52,7% za |
| **2003** | **wejście do UE** | **58,85%** | tak – **77,45% za** |
| 2015 | JOW, finansowanie partii, podatki | 7,8% | nie |
| 2023 | 4 pytania (m.in. migracja, wiek emerytalny) | ok. 41% | nie |`);
T('Referendum', 'Głosowanie powszechne, w którym obywatele bezpośrednio rozstrzygają o sprawie o szczególnym znaczeniu.');
T('Demokracja bezpośrednia', 'Forma sprawowania władzy, w której obywatele sami podejmują decyzje (np. w referendum), bez pośrednictwa przedstawicieli.');
T('Referendum lokalne', 'Referendum przeprowadzane przez mieszkańców jednostki samorządu terytorialnego, np. w sprawie odwołania wójta lub rady.');
Q('Referendum ogólnokrajowe zarządza Sejm albo:', ['Prezes Rady Ministrów', 'Prezydent za zgodą Senatu', 'PKW', 'Trybunał Konstytucyjny'], 1, '');
Q('Wynik referendum ogólnokrajowego jest wiążący, jeśli wzięło w nim udział:', ['ponad 30% uprawnionych', 'ponad połowa uprawnionych', 'ponad 2/3 uprawnionych', 'dowolna liczba uprawnionych'], 1, '');
Q('W którym referendum frekwencja przekroczyła 50%?', ['1996', '2003', '2015', '2023'], 1, '58,85% w referendum akcesyjnym.');
Q('Który element NIE jest formą demokracji bezpośredniej?', ['referendum', 'obywatelska inicjatywa ustawodawcza', 'interpelacja poselska', 'referendum lokalne'], 2, 'Interpelacja to narzędzie posła – przedstawiciela.');
TF('Referendum zatwierdzające zmianę Konstytucji nie wymaga minimalnej frekwencji.', true, '');

R('XI.18', 'omawia postanowienia Konstytucji RP dotyczące rodziny i małżeństwa', `
- **art. 18** – „**Małżeństwo jako związek kobiety i mężczyzny, rodzina, macierzyństwo i rodzicielstwo** znajdują się pod ochroną i opieką Rzeczypospolitej Polskiej” (rozdział I – zasady ustroju),
- **art. 33** – **równouprawnienie** kobiet i mężczyzn w życiu rodzinnym, politycznym, społecznym i gospodarczym,
- **art. 47** – prawo do ochrony **życia prywatnego, rodzinnego**, czci i dobrego imienia oraz decydowania o swoim życiu osobistym,
- **art. 48** – **rodzice mają prawo do wychowania dzieci zgodnie z własnymi przekonaniami** (uwzględniając stopień dojrzałości dziecka, wolność jego sumienia i wyznania); ograniczenie lub pozbawienie władzy rodzicielskiej – **tylko na podstawie prawomocnego orzeczenia sądu**,
- **art. 53 ust. 3** – rodzice mają prawo zapewnić dzieciom **wychowanie i nauczanie moralne i religijne** zgodnie ze swoimi przekonaniami,
- **art. 71** – państwo w polityce społecznej i gospodarczej **uwzględnia dobro rodziny**; rodziny w trudnej sytuacji (szczególnie **wielodzietne i niepełne**) mają prawo do szczególnej pomocy; **matka przed i po urodzeniu dziecka** ma prawo do szczególnej pomocy władz,
- **art. 72** – ochrona **praw dziecka**, prawo dziecka do opieki i pomocy, wysłuchanie dziecka; **Rzecznik Praw Dziecka**,
- **art. 65 ust. 3** – zakaz stałego zatrudniania dzieci do lat 16.`);
T('Ochrona rodziny w Konstytucji', 'Zasada (art. 18), zgodnie z którą małżeństwo jako związek kobiety i mężczyzny, rodzina, macierzyństwo i rodzicielstwo są pod ochroną i opieką RP.');
T('Rzecznik Praw Dziecka', 'Organ stojący na straży praw dziecka (art. 72 ust. 4), powoływany przez Sejm za zgodą Senatu na 5 lat.');
Q('Który artykuł Konstytucji określa małżeństwo jako związek kobiety i mężczyzny?', ['art. 18', 'art. 33', 'art. 48', 'art. 71'], 0, '');
Q('Ograniczenie lub pozbawienie praw rodzicielskich może nastąpić:', ['decyzją wójta', 'tylko na podstawie prawomocnego orzeczenia sądu', 'decyzją dyrektora szkoły', 'na wniosek RPD bez sądu'], 1, 'Art. 48 ust. 2.');
Q('Szczególną pomoc władz dla rodzin wielodzietnych i niepełnych przewiduje artykuł:', ['48', '53', '71', '72'], 2, '');
TF('Konstytucja gwarantuje rodzicom prawo do wychowania dzieci zgodnie z własnymi przekonaniami.', true, '');

R('XI.19', 'wyjaśnia pojęcie samorządu terytorialnego; charakteryzuje polskie tradycje w tym zakresie', `
**Samorząd terytorialny** to **wspólnota mieszkańców** danego terytorium (z mocy prawa) wraz z jej **organami**, która **samodzielnie** wykonuje część zadań publicznych **w imieniu własnym i na własną odpowiedzialność**.

## Konstytucja
- **art. 15** – ustrój terytorialny zapewnia **decentralizację** władzy publicznej,
- **art. 16** – ogół mieszkańców jednostek zasadniczego podziału terytorialnego stanowi z mocy prawa **wspólnotę samorządową**; samorząd uczestniczy w sprawowaniu władzy, wykonuje istotną część zadań publicznych,
- **art. 163–172** – rozdział VII: **domniemanie kompetencji gminy** (art. 163–164: gmina jako podstawowa jednostka), osobowość prawna i **sądowa ochrona samodzielności** (art. 165), nadzór tylko z punktu widzenia **legalności** (art. 171), prawo do zrzeszania się.

Zasady: **decentralizacji**, **pomocniczości**, samodzielności, wspólnoty.

## Polskie tradycje
- **średniowiecze**: samorząd miast lokowanych na **prawie magdeburskim** (rada miejska, wójt, ława), samorząd wiejski,
- **I RP**: **sejmiki ziemskie** szlachty (samorząd szlachecki),
- **zabory**: najszerszy samorząd w **Galicji** (autonomia: Sejm Krajowy, rady gminne i powiatowe), w zaborze pruskim samorząd gmin i powiatów; ustawa Napoleona w Księstwie Warszawskim,
- **II RP**: samorząd gminny, powiatowy i wojewódzki (zróżnicowany regionalnie; **ustawa scaleniowa 1933**), **autonomia Śląska** (Sejm Śląski),
- **PRL**: likwidacja samorządu w **1950 r.** – **rady narodowe** jako jednolite organy władzy państwowej,
- **III RP**: odrodzenie samorządu gminnego – **ustawa z 8 marca 1990 r.**, pierwsze wolne wybory **27 maja 1990 r.**; od **1 stycznia 1999 r.** – **trójstopniowy** podział: gmina, powiat, województwo (reforma rządu J. Buzka).`);
T('Samorząd terytorialny', 'Wspólnota mieszkańców danego terytorium wraz z jej organami, samodzielnie wykonująca część zadań publicznych w imieniu własnym i na własną odpowiedzialność.');
T('Decentralizacja', 'Przekazanie części zadań i kompetencji władzy publicznej z centrum (rządu) na niższe szczeble, zwłaszcza samorządy (art. 15 Konstytucji).');
T('Domniemanie kompetencji gminy', 'Zasada (art. 163–164): gmina wykonuje wszystkie zadania samorządu niezastrzeżone dla innych jednostek.');
T('Rady narodowe', 'W PRL organy władzy państwowej w terenie, które zastąpiły zlikwidowany w 1950 r. samorząd terytorialny.');
Q('Kiedy odbyły się pierwsze wolne wybory samorządowe w III RP?', ['4 czerwca 1989 r.', '27 maja 1990 r.', '1 stycznia 1999 r.', '25 maja 1997 r.'], 1, '');
Q('Od kiedy w Polsce obowiązuje trójstopniowy podział terytorialny?', ['1990', '1997', '1999', '2004'], 2, '');
Q('Najszerszy samorząd w okresie zaborów istniał w:', ['zaborze rosyjskim', 'Galicji', 'Królestwie Polskim', 'Prusach Wschodnich'], 1, '');
Q('Nadzór nad działalnością samorządu sprawuje się z punktu widzenia:', ['celowości', 'legalności', 'gospodarności', 'opłacalności'], 1, 'Art. 171 ust. 1.');
TF('W PRL od 1950 r. samorząd terytorialny zastąpiono radami narodowymi.', true, '');

R('XI.21', 'charakteryzuje funkcjonowanie organów gminy, powiatu i województwa', `
| | **Gmina** (ok. 2,5 tys.) | **Powiat** (314 + 66 miast na prawach powiatu) | **Województwo** (16) |
|---|---|---|---|
| Organ **stanowiący i kontrolny** | **rada gminy** (rada miejska) | **rada powiatu** | **sejmik województwa** |
| Organ **wykonawczy** | **wójt** (gmina wiejska), **burmistrz** (gmina miejska / miejsko-wiejska), **prezydent miasta** (miasta > 100 tys. i niektóre inne) – **jednoosobowy**, wybierany **bezpośrednio** | **zarząd powiatu** z **starostą** – kolegialny, wybierany przez **radę powiatu** | **zarząd województwa** z **marszałkiem województwa** – kolegialny, wybierany przez **sejmik** |
| Przykładowe zadania | szkoły podstawowe i przedszkola, wodociągi, kanalizacja, odpady, drogi gminne, pomoc społeczna, transport lokalny, kultura | szkoły ponadpodstawowe, szpitale powiatowe, drogi powiatowe, PCPR, wydawanie praw jazdy i rejestracja pojazdów, nadzór budowlany | rozwój regionalny, **fundusze UE** (programy regionalne), drogi wojewódzkie, kolej regionalna, szpitale specjalistyczne, uczelnie i instytucje kultury |

- **kadencja**: **5 lat** (od 2018 r.); radni od 18 lat, wójt/burmistrz od 25 lat,
- **limit dwóch kadencji** dla wójtów, burmistrzów i prezydentów miast (od 2018 r.; w Sejmie trwają prace nad projektem jego zniesienia),
- **miasto na prawach powiatu** (np. Kraków, Gdynia) – gmina wykonująca zadania powiatu, organem wykonawczym jest **prezydent miasta**,
- **wojewoda** – przedstawiciel **rządu** w województwie (nie organ samorządu!), sprawuje **nadzór nad legalnością** uchwał samorządu; nadzór finansowy – **Regionalne Izby Obrachunkowe**.`);
T('Rada gminy', 'Organ stanowiący i kontrolny gminy, wybierany przez mieszkańców na 5 lat; uchwala m.in. budżet i akty prawa miejscowego.');
T('Wójt / burmistrz / prezydent miasta', 'Jednoosobowy organ wykonawczy gminy, wybierany przez mieszkańców w wyborach bezpośrednich na 5 lat.');
T('Starosta', 'Przewodniczący zarządu powiatu, wybierany przez radę powiatu.');
T('Marszałek województwa', 'Przewodniczący zarządu województwa, wybierany przez sejmik województwa.');
T('Sejmik województwa', 'Organ stanowiący i kontrolny samorządu województwa.');
T('Wojewoda', 'Przedstawiciel Rady Ministrów w województwie, zwierzchnik zespolonej administracji rządowej, organ nadzoru nad legalnością działań samorządu.');
T('Miasto na prawach powiatu', 'Gmina miejska wykonująca również zadania powiatu (np. Kraków, Katowice); organem wykonawczym jest prezydent miasta.');
T('Regionalna Izba Obrachunkowa', 'Organ nadzoru i kontroli gospodarki finansowej jednostek samorządu terytorialnego.');
Q('Organem wykonawczym powiatu jest:', ['rada powiatu', 'zarząd powiatu ze starostą', 'wojewoda', 'burmistrz'], 1, '');
Q('Kto jest przedstawicielem rządu w województwie?', ['marszałek województwa', 'wojewoda', 'przewodniczący sejmiku', 'starosta'], 1, '');
Q('Którego organu NIE wybierają mieszkańcy w wyborach bezpośrednich?', ['rady gminy', 'wójta', 'marszałka województwa', 'sejmiku województwa'], 2, 'Marszałka wybiera sejmik.');
Q('Za szkoły ponadpodstawowe i rejestrację pojazdów odpowiada:', ['gmina', 'powiat', 'województwo', 'wojewoda'], 1, '');
Q('Kadencja organów samorządu terytorialnego trwa obecnie:', ['4 lata', '5 lat', '6 lat', '3 lata'], 1, '');
TF('Wojewoda jest organem samorządu województwa.', false, 'To przedstawiciel rządu; organami samorządu województwa są sejmik i zarząd z marszałkiem.');

R('XI.22', 'wyjaśnia pojęcie finansów publicznych; przedstawia modele polityki gospodarczej państwa; wyjaśnia pojęcie i przedstawia rodzaje polityk publicznych', `
## Finanse publiczne
To **procesy gromadzenia i wydatkowania środków publicznych** (budżet państwa, budżety samorządów, fundusze celowe, ZUS, NFZ) przez **sektor finansów publicznych**. Zasady budżetowe: **jedności, zupełności, jawności, roczności, równowagi, szczegółowości, uprzedniości**. Konstytucja (art. 216 ust. 5): **dług publiczny nie może przekroczyć 3/5 PKB**.

## Modele polityki gospodarczej
- **liberalny** (leseferyzm – *laissez faire*; A. Smith; w XX w. **monetaryzm** M. Friedmana i ekonomia podażowa – „reaganomika”, „thatcheryzm”): minimalna ingerencja państwa, niskie podatki, deregulacja, prywatyzacja, stabilny pieniądz,
- **interwencjonistyczny (keynesizm)** – J. M. Keynes: państwo aktywnie **pobudza popyt** (wydatki publiczne, roboty publiczne) w czasie kryzysu, walka z bezrobociem (np. *New Deal*),
- **społeczna gospodarka rynkowa** (model niemiecki, art. 20 Konstytucji RP) – wolny rynek + solidarność i dialog społeczny,
- **centralnie planowany (nakazowo-rozdzielczy)** – gospodarka socjalistyczna, państwowa własność i plan (PRL, ZSRS).

Narzędzia: **polityka fiskalna** (podatki, wydatki – rząd i parlament) i **pieniężna (monetarna)** (stopy procentowe, podaż pieniądza – **NBP**, **Rada Polityki Pieniężnej**).

## Polityki publiczne
**Polityka publiczna** (*public policy*) to celowe, zaplanowane działania władz publicznych rozwiązujące problemy społeczne w danej dziedzinie (diagnoza → cele → instrumenty → wdrożenie → ewaluacja). Rodzaje: **społeczna**, **rodzinna**, **zdrowotna**, **edukacyjna**, **mieszkaniowa**, **zatrudnienia**, **regionalna**, **rolna**, **energetyczna i klimatyczna**, **transportowa**, **migracyjna**, **bezpieczeństwa**, **kulturalna**, **cyfryzacji**.`);
T('Finanse publiczne', 'Procesy gromadzenia i wydatkowania środków publicznych przez państwo, samorządy i inne podmioty sektora publicznego.');
T('Keynesizm', 'Teoria J. M. Keynesa zakładająca aktywną interwencję państwa (wydatki publiczne) w celu pobudzenia popytu i walki z bezrobociem.');
T('Monetaryzm', 'Teoria M. Friedmana: kluczowa jest stabilna polityka pieniężna i ograniczona rola państwa w gospodarce.');
T('Leseferyzm (laissez faire)', 'Liberalna zasada niewtrącania się państwa w gospodarkę.');
T('Polityka fiskalna', 'Polityka państwa w zakresie podatków i wydatków publicznych.');
T('Polityka pieniężna (monetarna)', 'Polityka banku centralnego dotycząca podaży pieniądza i stóp procentowych; w Polsce prowadzi ją NBP (Rada Polityki Pieniężnej).');
T('Zasady budżetowe', 'Reguły tworzenia budżetu: jedności, zupełności, jawności, roczności, równowagi, szczegółowości, uprzedniości.');
T('Gospodarka centralnie planowana', 'System gospodarczy, w którym państwo jest właścicielem środków produkcji i decyduje o produkcji i cenach w planie (np. PRL).');
Q('Pobudzanie popytu przez wydatki publiczne w czasie kryzysu to recepta:', ['monetaryzmu', 'keynesizmu', 'leseferyzmu', 'merkantylizmu'], 1, '');
Q('Politykę pieniężną w Polsce prowadzi:', ['Ministerstwo Finansów', 'NBP (Rada Polityki Pieniężnej)', 'NIK', 'Sejm'], 1, '');
Q('Według Konstytucji dług publiczny nie może przekroczyć:', ['3% PKB', '1/2 PKB', '3/5 PKB', '2/3 PKB'], 2, 'Art. 216 ust. 5.');
Q('Zasada, że budżet uchwala się na rok, to zasada:', ['jawności', 'roczności', 'jedności', 'zupełności'], 1, '');
TF('Polityka rodzinna i polityka zdrowotna to przykłady polityk publicznych.', true, '');

R('XI.23', 'przedstawia źródła dochodów budżetu państwa i kierunki wydatków budżetowych w RP', `
## Budżet państwa na **2026 r.** (ustawa budżetowa)
- **dochody: 647,2 mld zł**,
- **wydatki: 918,9 mld zł**,
- **deficyt: ok. 271,7 mld zł** (dług publiczny ok. 54% PKB wg metodologii krajowej).

## Źródła dochodów
- **podatki pośrednie**: **VAT** (ok. **341,5 mld zł** – największe źródło), **akcyza** (ok. 103,3 mld – paliwa, alkohol, wyroby tytoniowe, energia),
- **podatki bezpośrednie**: **CIT** (ok. 80,4 mld), **PIT** (ok. 32 mld – mało, bo duża część PIT trafia do samorządów),
- podatek od gier, podatek od niektórych instytucji finansowych, cło (przekazywane do UE),
- **dochody niepodatkowe**: dywidendy spółek Skarbu Państwa, wpłata z zysku **NBP**, opłaty, mandaty,
- **środki z UE**.

## Główne kierunki wydatków
- **obrona narodowa** – rekordowe, ponad **200 mld zł** łącznie z funduszami (ok. **4,8% PKB**),
- **ochrona zdrowia** (łącznie ok. 248 mld zł środków publicznych, w tym dotacja do NFZ),
- **ubezpieczenia społeczne** – dotacje do FUS (emerytury i renty), KRUS,
- **rodzina** – świadczenia (m.in. **800+**),
- **subwencja ogólna dla samorządów** (w tym na oświatę),
- **obsługa długu publicznego** (odsetki), szkolnictwo wyższe i nauka, transport, bezpieczeństwo publiczne, administracja.

## Procedura
projekt przygotowuje **Rada Ministrów** (minister finansów) → Sejm (do 30 września rząd przedkłada projekt) → Senat (20 dni) → Prezydent (7 dni; **bez prawa weta**, może skierować do TK). Jeśli w ciągu 4 miesięcy od przedłożenia projektu ustawa nie trafi do podpisu, prezydent **może skrócić kadencję Sejmu** (art. 225). Wykonanie budżetu: **absolutorium** udzielane przez Sejm.`);
T('Budżet państwa', 'Roczny plan dochodów i wydatków państwa uchwalany w formie ustawy budżetowej.');
T('Deficyt budżetowy', 'Nadwyżka wydatków budżetu nad dochodami w danym roku.');
T('Dług publiczny', 'Suma zobowiązań sektora finansów publicznych, powstała głównie z kolejnych deficytów.');
T('VAT', 'Podatek od towarów i usług (pośredni) – największe źródło dochodów budżetu państwa.');
T('Akcyza', 'Podatek pośredni nakładany na wybrane towary, np. paliwa, alkohol, wyroby tytoniowe.');
T('Podatek pośredni i bezpośredni', 'Pośredni – wliczony w cenę towaru (VAT, akcyza); bezpośredni – płacony od dochodu lub majątku (PIT, CIT).');
Q('Największym źródłem dochodów budżetu państwa jest:', ['PIT', 'CIT', 'VAT', 'akcyza'], 2, 'W 2026 r. ok. 341,5 mld zł.');
Q('Deficyt budżetu państwa na 2026 r. zaplanowano na około:', ['27 mld zł', '120 mld zł', '272 mld zł', '647 mld zł'], 2, '');
Q('Prezydent wobec ustawy budżetowej może:', ['zastosować weto', 'tylko podpisać ją albo skierować do TK', 'odrzucić ją w całości', 'zmienić jej treść'], 1, '');
Q('Wydatki na obronność w 2026 r. wynoszą około:', ['1% PKB', '2% PKB', '4,8% PKB', '10% PKB'], 2, '');
TF('PIT przynosi budżetowi państwa mniej niż CIT, bo duża część PIT trafia do samorządów.', true, 'W 2026 r.: PIT ok. 32 mld, CIT ok. 80 mld zł.');

R('XI.24', 'wyjaśnia, jakie są w RP źródła dochodów samorządu terytorialnego (dochody własne, dotacje, subwencje) i kierunki ich wydatków', `
## Źródła dochodów (art. 167 Konstytucji: JST mają zapewniony udział w dochodach publicznych odpowiednio do zadań)
1. **Dochody własne**:
   - **udziały w podatkach** państwowych: **PIT** i **CIT** (największa pozycja; od 2025 r. nowy system oparty na ustawie o dochodach JST z 2024 r.),
   - **podatki i opłaty lokalne** (głównie gminne): **od nieruchomości**, **rolny**, **leśny**, **od środków transportowych**, opłata targowa, miejscowa, uzdrowiskowa, od posiadania psów (fakultatywna),
   - **opłaty** (np. za gospodarowanie odpadami, parkingi), dochody z **majątku** (najem, sprzedaż), odsetki, mandaty, spadki i darowizny.
2. **Subwencja ogólna** – środki z budżetu państwa przekazywane **bez określonego przeznaczenia** (samorząd sam decyduje, na co je wyda); wyrównuje różnice w zamożności (np. część **oświatowa**, wyrównawcza, równoważąca).
3. **Dotacje celowe** – środki z budżetu państwa lub funduszy **na konkretny cel**, np. na **zadania zlecone z zakresu administracji rządowej** (np. wydawanie dowodów osobistych, USC), na inwestycje; **środki z UE**.
4. **Przychody zwrotne** – kredyty, pożyczki, obligacje komunalne.

## Kierunki wydatków (gmina – typowo)
**oświata i wychowanie** (często największa pozycja – szkoły, przedszkola), **transport i drogi**, **pomoc społeczna i rodzina**, **gospodarka komunalna i ochrona środowiska** (odpady, oświetlenie), **administracja**, kultura, sport, bezpieczeństwo (OSP). Powiat – szkoły ponadpodstawowe, drogi powiatowe, szpitale; województwo – drogi wojewódzkie, kolej regionalna, rozwój regionalny.`);
T('Dochody własne JST', 'Dochody samorządu z podatków i opłat lokalnych, udziałów w PIT i CIT oraz z majątku.');
T('Subwencja ogólna', 'Środki z budżetu państwa przekazywane samorządom bez określonego przeznaczenia.');
T('Dotacja celowa', 'Środki przekazywane samorządowi na określony cel (np. zadania zlecone z administracji rządowej), które trzeba rozliczyć.');
T('Zadania zlecone', 'Zadania z zakresu administracji rządowej wykonywane przez samorząd i finansowane dotacją celową (np. prowadzenie USC).');
T('Podatek od nieruchomości', 'Podatek lokalny pobierany przez gminę od właścicieli gruntów, budynków i budowli – ważne źródło dochodów własnych.');
Q('Środki z budżetu państwa przekazywane samorządowi bez określonego przeznaczenia to:', ['dotacja celowa', 'subwencja ogólna', 'dochód własny', 'kredyt'], 1, '');
Q('Który podatek jest podatkiem lokalnym (gminnym)?', ['VAT', 'akcyza', 'podatek od nieruchomości', 'CIT'], 2, '');
Q('Wydawanie dowodów osobistych przez gminę to zadanie:', ['własne', 'zlecone (finansowane dotacją)', 'powiatowe', 'prywatne'], 1, '');
Q('Najczęściej największą pozycją wydatków gminy jest:', ['obrona narodowa', 'oświata i wychowanie', 'obsługa długu publicznego', 'dyplomacja'], 1, '');
TF('Udziały w podatkach PIT i CIT należą do dochodów własnych samorządów.', true, '');

R('XI.25', 'znajduje i analizuje informacje na temat dochodów i wydatków własnych gminy oraz powiatu', `
## Gdzie szukać danych?
- **Biuletyn Informacji Publicznej (BIP)** gminy/powiatu – **uchwała budżetowa**, zmiany budżetu, **sprawozdania z wykonania budżetu**, wieloletnia prognoza finansowa,
- strona **Regionalnej Izby Obrachunkowej** (opinie o budżecie i zadłużeniu),
- Ministerstwo Finansów – sprawozdania budżetowe JST, wskaźniki (dochody i wydatki **na mieszkańca**),
- **Bank Danych Lokalnych GUS**, portale analityczne o finansach samorządów,
- sesje rady gminy (transmisje), budżet obywatelski.

## Jak analizować? (schemat odpowiedzi)
1. ustal **wielkość budżetu** (dochody, wydatki, wynik – nadwyżka/deficyt),
2. określ **strukturę dochodów** – jaki % to dochody własne, subwencje, dotacje (duży udział dochodów własnych = większa samodzielność finansowa),
3. określ **strukturę wydatków** – bieżące vs **majątkowe (inwestycje)**; największe działy (oświata, transport, pomoc społeczna),
4. porównaj **na mieszkańca** z innymi gminami (np. sąsiednią lub średnią krajową),
5. sprawdź **zadłużenie** i **inwestycje** (np. ze środków UE),
6. sformułuj **wnioski** (np. zależność od transferów z budżetu państwa).

! W ćwiczeniu „Dane i wykresy” znajdziesz **modelową** strukturę budżetu gminy do analizy (dane przykładowe, nie konkretnej gminy).`);
T('Uchwała budżetowa', 'Akt rady gminy (powiatu, sejmiku) określający budżet jednostki samorządu na dany rok.');
T('Biuletyn Informacji Publicznej (BIP)', 'Urzędowy publikator internetowy, w którym instytucje publiczne udostępniają informacje publiczne (np. budżety, uchwały).');
T('Wydatki majątkowe', 'Wydatki na inwestycje i zakupy inwestycyjne (np. budowa drogi, szkoły), w odróżnieniu od wydatków bieżących.');
Q('Gdzie najłatwiej znaleźć uchwałę budżetową gminy?', ['w Dzienniku Ustaw', 'w Biuletynie Informacji Publicznej gminy', 'w Monitorze Polskim', 'w Kodeksie wyborczym'], 1, '');
Q('Wysoki udział dochodów własnych w budżecie gminy świadczy o:', ['dużej samodzielności finansowej', 'dużej zależności od budżetu państwa', 'wysokim zadłużeniu', 'braku inwestycji'], 0, '');
TF('Porównywanie budżetów gmin warto przeprowadzać w przeliczeniu na mieszkańca.', true, '');

SEC('XII', 'Formy ustroju współczesnych państw');

R('XII.1', 'analizuje sposób wyboru i charakteryzuje formę (jednoosobowa lub kolegialna) głowy państwa we współczesnych republikach; odróżnia prerogatywy Prezydenta RP od innych jego uprawnień', `
## Forma głowy państwa w republikach
- **jednoosobowa** – prezydent (zdecydowana większość republik),
- **kolegialna** – **Szwajcaria** (Rada Federalna – 7 członków; prezydent Konfederacji rotacyjnie na rok, jako pierwszy wśród równych), **Bośnia i Hercegowina** (3-osobowe Prezydium – Boszniak, Serb, Chorwat), **San Marino** (dwóch kapitanów regentów na 6 miesięcy).

## Sposób wyboru prezydenta
- **bezpośrednio przez obywateli** – Polska, Francja, Austria, Finlandia, Portugalia, Czechy (od 2013 r.), Litwa, Rumunia,
- **przez parlament** lub specjalne zgromadzenie – **Niemcy** (Zgromadzenie Federalne: Bundestag + delegaci krajów), **Włochy** (parlament + delegaci regionów), Węgry, Łotwa, Grecja, Izrael,
- **przez kolegium elektorów** – **USA** (formalnie wybory pośrednie: obywatele wybierają elektorów).

## Prezydent RP – prerogatywy a inne uprawnienia
**Prerogatywy** (art. 144 ust. 3) – **nie wymagają kontrasygnaty** premiera (prezydent działa samodzielnie i sam za nie odpowiada). Przykłady: **zarządzanie wyborów** do Sejmu i Senatu, **skracanie kadencji Sejmu**, **inicjatywa ustawodawcza**, **weto**, **wniosek do TK**, **podpisywanie** ustaw i zarządzanie ich ogłoszenia, **desygnowanie i powoływanie premiera**, przyjmowanie dymisji rządu, **prawo łaski**, **nadawanie obywatelstwa**, **powoływanie sędziów** (na wniosek KRS), powoływanie I Prezesa SN, Prezesa i Wiceprezesa TK, Prezesa NSA, **zarządzanie referendum** (za zgodą Senatu), orędzie, zwoływanie Rady Gabinetowej, powoływanie członków Rady Bezpieczeństwa Narodowego i Rady Polityki Pieniężnej, nadawanie statutu Kancelarii.

**Uprawnienia wymagające kontrasygnaty** – np. **ratyfikacja umów międzynarodowych**, **mianowanie ambasadorów**, **nadawanie orderów i odznaczeń**, **mianowanie generałów**, zarządzanie powszechnej mobilizacji, wprowadzanie (na wniosek RM) stanu wojennego i wyjątkowego.`);
T('Głowa państwa kolegialna', 'Forma, w której funkcję głowy państwa pełni organ wieloosobowy (np. Rada Federalna w Szwajcarii).');
T('Kolegium elektorów', 'Organ wybierający prezydenta USA; elektorów wybierają obywatele poszczególnych stanów (538 elektorów).');
T('Prawo łaski', 'Prerogatywa prezydenta polegająca na darowaniu lub złagodzeniu kary orzeczonej prawomocnym wyrokiem.');
T('Ratyfikacja', 'Zatwierdzenie umowy międzynarodowej przez głowę państwa; w Polsce wymaga kontrasygnaty premiera.');
Q('Które uprawnienie Prezydenta RP wymaga kontrasygnaty premiera?', ['prawo łaski', 'weto ustawodawcze', 'ratyfikacja umowy międzynarodowej', 'nadawanie obywatelstwa'], 2, '');
Q('W którym państwie głowa państwa ma charakter kolegialny?', ['Austria', 'Szwajcaria', 'Francja', 'Polska'], 1, '');
Q('Prezydenta Niemiec wybiera:', ['naród w wyborach bezpośrednich', 'Zgromadzenie Federalne', 'Bundesrat', 'kanclerz'], 1, '');
Q('Prerogatywą Prezydenta RP jest:', ['mianowanie ambasadorów', 'nadawanie orderów', 'skrócenie kadencji Sejmu (w przypadkach konstytucyjnych)', 'mianowanie generałów'], 2, '');
TF('Prezydent Czech od 2013 r. jest wybierany w wyborach powszechnych.', true, '');

R('XII.2', 'przedstawia, odwołując się do współczesnych przykładów, typologie współczesnych monarchii ze względu na pozycję głowy państwa (absolutna, konstytucyjna, parlamentarna)', `
## Monarchia absolutna
monarcha skupia **pełnię władzy** (ustawodawczej, wykonawczej, często sądowniczej), nie jest ograniczony konstytucją ani parlamentem (ewentualnie organy doradcze). Przykłady: **Arabia Saudyjska**, **Oman**, **Brunei**, **Eswatini (Suazi)**, **Watykan** (monarchia elekcyjna, teokratyczna).

## Monarchia konstytucyjna (dualistyczna)
władza monarchy **ograniczona konstytucją**, ale monarcha zachowuje **realną władzę wykonawczą** (powołuje i odwołuje rząd odpowiedzialny przed nim, ma weto), obok parlamentu. Przykłady: **Maroko**, **Jordania**, **Kuwejt**, **Bahrajn**, **Liechtenstein**, **Monako**, Tonga.

## Monarchia parlamentarna
monarcha „**panuje, ale nie rządzi**” – pełni funkcje **reprezentacyjne i symboliczne**, a rzeczywistą władzę wykonawczą sprawuje **rząd odpowiedzialny przed parlamentem**; akty monarchy wymagają kontrasygnaty. Przykłady: **Wielka Brytania** (Karol III), **Hiszpania** (Filip VI), **Szwecja**, **Norwegia**, **Dania**, **Holandia**, **Belgia**, **Luksemburg**, **Japonia** (cesarz jako „symbol państwa”).

(Szczególny przypadek – **monarchia elekcyjna**: Watykan, Malezja – król wybierany co 5 lat spośród władców stanów, Zjednoczone Emiraty Arabskie.)`);
T('Monarchia absolutna', 'Monarchia, w której władca skupia pełnię władzy i nie jest ograniczony konstytucją ani parlamentem (np. Arabia Saudyjska).');
T('Monarchia konstytucyjna (dualistyczna)', 'Monarchia, w której władza monarchy jest ograniczona konstytucją, ale zachowuje on realną władzę wykonawczą (np. Maroko, Jordania).');
T('Monarchia parlamentarna', 'Monarchia, w której monarcha pełni głównie funkcje reprezentacyjne, a władzę wykonawczą sprawuje rząd odpowiedzialny przed parlamentem (np. Wielka Brytania).');
T('Monarchia elekcyjna', 'Monarchia, w której władcę się wybiera, a nie dziedziczy tron (np. Watykan, Malezja).');
Q('Arabia Saudyjska jest przykładem monarchii:', ['parlamentarnej', 'konstytucyjnej', 'absolutnej', 'elekcyjnej demokratycznej'], 2, '');
Q('„Monarcha panuje, ale nie rządzi” – to cecha monarchii:', ['absolutnej', 'parlamentarnej', 'dualistycznej', 'teokratycznej'], 1, '');
Q('Które państwo jest monarchią konstytucyjną z realną władzą monarchy?', ['Szwecja', 'Maroko', 'Japonia', 'Holandia'], 1, '');
TF('Hiszpania jest monarchią parlamentarną.', true, '');

R('XII.3', 'charakteryzuje systemy polityczne oparte na współpracy legislatywy i egzekutywy – parlamentarno-gabinetowy (na przykładzie Wielkiej Brytanii) i kanclerski (na przykładzie RFN); wykazuje, że elementy tych systemów obowiązują w RP', `
## System parlamentarno-gabinetowy – Wielka Brytania
- **monarcha** (Karol III) – funkcje reprezentacyjne,
- **parlament**: **Izba Gmin** (650 posłów wybieranych w **okręgach jednomandatowych** systemem większości względnej – *first past the post*, kadencja max 5 lat) i **Izba Lordów** (niewybieralna: lordowie dożywotni, część dziedzicznych, biskupi),
- **rząd (gabinet)** z **premierem** – liderem partii mającej większość w Izbie Gmin (od 2024 r. **Keir Starmer**, Partia Pracy); ministrowie są zwykle członkami parlamentu (**unia personalna**),
- **odpowiedzialność rządu przed Izbą Gmin** (wotum nieufności), premier może doprowadzić do przedterminowych wyborów,
- **dominacja gabinetu** nad parlamentem dzięki zdyscyplinowanej większości („dyktatura gabinetowa”),
- tradycyjnie **system dwupartyjny** (konserwatyści – laburzyści; dziś rośnie rola innych partii), **gabinet cieni** opozycji,
- **niepisana konstytucja** (Magna Charta, Bill of Rights, ustawy, konwenanse, precedensy).

## System kanclerski – RFN
- **prezydent federalny** – wybierany przez **Zgromadzenie Federalne** na 5 lat, funkcje głównie reprezentacyjne,
- **Bundestag** (wybierany w systemie **mieszanym**) i **Bundesrat** (przedstawiciele rządów krajów związkowych),
- **kanclerz** (od 2025 r. **Friedrich Merz**, CDU) – wybierany przez **Bundestag** na wniosek prezydenta; **wyznacza główne kierunki polityki** (*Richtlinienkompetenz*), dobiera ministrów, którzy odpowiadają przed nim,
- **konstruktywne wotum nieufności** – Bundestag może odwołać kanclerza **tylko wybierając jednocześnie nowego** (skutecznie raz – w 1982 r. H. Kohl zastąpił H. Schmidta),
- **Federalny Trybunał Konstytucyjny** (Karlsruhe), **federalizm**.

## Elementy w Polsce
- rząd **odpowiedzialny politycznie przed Sejmem** (wotum zaufania, wotum nieufności) – jak w systemie parlamentarno-gabinetowym,
- **konstruktywne wotum nieufności** (art. 158) – przejęte z RFN,
- **pozycja premiera** jako kierującego pracami rządu i odpowiadającego za politykę (podobnie jak kanclerz), zasada kierownictwa premiera,
- możliwość łączenia mandatu posła z funkcją ministra, **kontrasygnata**,
- dominacja rządu i większości sejmowej w procesie ustawodawczym.`);
T('System parlamentarno-gabinetowy', 'System rządów oparty na współpracy parlamentu i rządu; rząd wyłaniany przez większość parlamentarną i przed nią odpowiedzialny (np. Wielka Brytania).');
T('System kanclerski', 'Odmiana systemu parlamentarnego (RFN) z silną pozycją kanclerza, wyznaczającego kierunki polityki i chronionego konstruktywnym wotum nieufności.');
T('Gabinet cieni', 'W Wielkiej Brytanii zespół polityków opozycji przygotowanych do objęcia poszczególnych resortów.');
T('First past the post', 'Brytyjski system wyborczy: okręgi jednomandatowe, mandat zdobywa kandydat z największą liczbą głosów (większość względna).');
T('Richtlinienkompetenz', 'Kompetencja kanclerza RFN do wyznaczania głównych kierunków polityki rządu.');
T('Bundesrat', 'Rada Federalna RFN – organ reprezentujący rządy krajów związkowych w procesie ustawodawczym.');
Q('Konstruktywne wotum nieufności Polska przejęła z systemu:', ['brytyjskiego', 'niemieckiego', 'amerykańskiego', 'francuskiego'], 1, '');
Q('Izba Gmin jest wybierana w:', ['okręgach jednomandatowych systemem większości względnej', 'jednym okręgu krajowym proporcjonalnie', 'systemie mieszanym', 'wyborach pośrednich'], 0, '');
Q('Kanclerza RFN wybiera:', ['naród', 'Bundestag na wniosek prezydenta', 'Bundesrat', 'Zgromadzenie Federalne'], 1, '');
Q('Ministrowie w Wielkiej Brytanii są zazwyczaj:', ['niezależnymi ekspertami spoza parlamentu', 'członkami parlamentu', 'mianowani przez monarchę bez udziału premiera', 'wybierani w wyborach powszechnych'], 1, '');
TF('Elementem systemu parlamentarno-gabinetowego w Polsce jest odpowiedzialność Rady Ministrów przed Sejmem.', true, '');
TF('Prezydent federalny RFN jest wybierany w wyborach powszechnych.', false, 'Wybiera go Zgromadzenie Federalne.');

R('XII.4', 'charakteryzuje systemy ze szczególną rolą prezydenta – klasyczny prezydencki (USA) i parlamentarno-prezydencki (Francja); wykazuje, że elementy drugiego z tych systemów obowiązują w RP', `
## System prezydencki – USA
- **sztywny podział władzy** i system **hamulców i równowagi** (*checks and balances*),
- **prezydent** (od 2025 r. **Donald Trump**, 47. prezydent) = **głowa państwa i szef rządu** (egzekutywa **monokratyczna**), wybierany przez **kolegium elektorów** (538, do zwycięstwa potrzeba 270) na **4 lata**, maksymalnie **dwie kadencje** (22. poprawka),
- **sekretarze** (ministrowie) odpowiadają **tylko przed prezydentem**; brak odpowiedzialności politycznej rządu przed Kongresem (tylko **impeachment** – odpowiedzialność konstytucyjna),
- prezydent **nie może rozwiązać Kongresu**, Kongres nie może odwołać prezydenta z powodów politycznych,
- **weto zawieszające** – Kongres może je odrzucić **2/3 głosów w obu izbach**,
- **Kongres**: **Izba Reprezentantów** (435 członków, kadencja **2 lata**) i **Senat** (100 – po 2 z każdego stanu, kadencja **6 lat**, co 2 lata wymiana 1/3),
- **Sąd Najwyższy** (9 sędziów dożywotnio) – **kontrola konstytucyjności** (*judicial review*, sprawa Marbury v. Madison 1803).

## System parlamentarno-prezydencki (półprezydencki) – Francja (V Republika, 1958, gen. de Gaulle)
- **dualizm egzekutywy**: **silny prezydent** + **rząd z premierem** odpowiedzialny przed parlamentem,
- **prezydent** (od 2017 r. **Emmanuel Macron**) wybierany **bezpośrednio** na **5 lat** (od 2002 r.), max dwie kadencje z rzędu; **przewodniczy Radzie Ministrów**, mianuje premiera, może **rozwiązać Zgromadzenie Narodowe**, zarządza **referendum**, ma **nadzwyczajne uprawnienia** (art. 16), jest zwierzchnikiem sił zbrojnych i kieruje polityką zagraniczną,
- **Zgromadzenie Narodowe** (577 posłów, okręgi jednomandatowe, **dwie tury**) może obalić rząd – gdy większość jest przeciwna prezydentowi, dochodzi do **kohabitacji** (np. Mitterrand–Chirac 1986),
- **Senat** (wybory pośrednie), **Rada Konstytucyjna**.

## Elementy systemu półprezydenckiego w Polsce
- prezydent **wybierany w wyborach powszechnych** (silny mandat społeczny),
- **dualizm władzy wykonawczej** (Prezydent i Rada Ministrów),
- prezydent ma **samodzielne uprawnienia (prerogatywy)**: **weto**, skrócenie kadencji Sejmu (w określonych przypadkach), desygnowanie premiera, inicjatywa ustawodawcza, wniosek do TK, zwierzchnictwo nad siłami zbrojnymi, współdziałanie w polityce zagranicznej,
- rząd odpowiedzialny przed Sejmem → możliwa **kohabitacja** (np. L. Kaczyński – D. Tusk 2007–2010, A. Duda – D. Tusk 2023–2025, **K. Nawrocki – D. Tusk od 2025 r.**).`);
T('System prezydencki', 'System rządów z rygorystycznym podziałem władzy, w którym prezydent jest głową państwa i szefem rządu, a rząd nie odpowiada przed parlamentem (np. USA).');
T('System parlamentarno-prezydencki (półprezydencki)', 'System łączący silnego, bezpośrednio wybieranego prezydenta z rządem odpowiedzialnym przed parlamentem (np. Francja).');
T('Checks and balances', 'System hamulców i równowagi – wzajemna kontrola i równoważenie się władz (USA).');
T('Impeachment', 'Procedura postawienia w stan oskarżenia i usunięcia z urzędu wysokiego urzędnika (np. prezydenta USA) za naruszenie prawa.');
T('Kohabitacja', 'Współrządzenie prezydenta i premiera wywodzących się z przeciwnych obozów politycznych.');
T('Dualizm egzekutywy', 'Podział władzy wykonawczej między prezydenta i rząd (Radę Ministrów).');
T('Weto zawieszające', 'Weto, które parlament może odrzucić (np. w USA 2/3 głosów w obu izbach Kongresu).');
Q('W którym systemie prezydent jest jednocześnie głową państwa i szefem rządu?', ['parlamentarno-gabinetowym', 'kanclerskim', 'prezydenckim (USA)', 'komitetowym'], 2, '');
Q('Kadencja członka Izby Reprezentantów USA trwa:', ['2 lata', '4 lata', '6 lat', 'dożywotnio'], 0, '');
Q('Współrządzenie prezydenta i premiera z przeciwnych obozów to:', ['impeachment', 'kohabitacja', 'kontrasygnata', 'filibuster'], 1, '');
Q('Prezydent Francji jest wybierany:', ['przez parlament na 7 lat', 'bezpośrednio na 5 lat', 'przez kolegium elektorów', 'przez Senat'], 1, '');
Q('Który element systemu politycznego Polski jest zaczerpnięty z modelu półprezydenckiego?', ['konstruktywne wotum nieufności', 'wybór prezydenta w wyborach powszechnych', 'Izba Lordów', 'kolegium elektorów'], 1, '');
TF('Prezydent USA może rozwiązać Kongres.', false, 'W systemie prezydenckim nie ma takiej możliwości.');
TF('W USA sekretarze (ministrowie) odpowiadają tylko przed prezydentem.', true, '');

R('XII.5', 'charakteryzuje systemy polityczne z zachwianym podziałem władzy – parlamentarno-komitetowy (Szwajcaria) i superprezydencki (Federacja Rosyjska); przedstawia instytucjonalne warunki funkcjonowania demokracji w takich systemach', `
## System parlamentarno-komitetowy (dyrektorialny) – Szwajcaria
- przewaga **parlamentu**: **Zgromadzenie Federalne** (Rada Narodowa – 200 i Rada Kantonów – 46) **wybiera Radę Federalną** (7 członków, kadencja 4 lata) – rząd będący **„komitetem wykonawczym” parlamentu**,
- Rada Federalna jest **kolegialną** głową państwa i rządem; **nie można jej odwołać** w trakcie kadencji (brak wotum nieufności), a ona nie może rozwiązać parlamentu,
- **prezydent Konfederacji** – rotacyjnie na **rok**, „pierwszy wśród równych”,
- **„magiczna formuła”** – rząd koalicyjny największych partii, **kultura konsensusu**,
- rozbudowana **demokracja bezpośrednia**: **referendum obligatoryjne** (zmiany konstytucji), **fakultatywne** (50 tys. podpisów przeciw ustawie), **inicjatywa ludowa** (100 tys. podpisów – zmiana konstytucji), **Landsgemeinde** (zgromadzenia ludowe) w niektórych kantonach,
- silny **federalizm** (26 kantonów).

## System superprezydencki – Federacja Rosyjska
- konstytucja z **1993 r.** (zmiany **2020 r.** – „wyzerowanie” kadencji W. Putina, możliwość rządzenia do 2036 r.),
- **prezydent** – kadencja **6 lat**, bardzo szerokie uprawnienia: wyznacza kierunki polityki wewnętrznej i zagranicznej, mianuje premiera (za zgodą Dumy; po trzykrotnym odrzuceniu kandydata może **rozwiązać Dumę**), **dymisjonuje rząd**, wydaje **dekrety**, kieruje **Radą Bezpieczeństwa**, mianuje sędziów, zwierzchnik sił zbrojnych,
- **Zgromadzenie Federalne**: **Duma Państwowa** (450) i **Rada Federacji** – słabe wobec prezydenta,
- **w praktyce autorytaryzm**: niewolne wybory, kontrola mediów, represje wobec opozycji (śmierć **A. Nawalnego** w łagrze w 2024 r.), brak niezależnych sądów, „partia władzy” Jedna Rosja.

## Instytucjonalne warunki demokracji w takich systemach
- **Szwajcaria** – demokracja działa dzięki: **demokracji bezpośredniej** (lud kontroluje parlament i rząd), **kolegialności** rządu i kulturze konsensusu, **federalizmowi**, niezależnym sądom, wolnym mediom, wysokiemu kapitałowi społecznemu,
- **system superprezydencki** – demokracja wymagałaby: **wolnych i uczciwych wyborów**, **niezależnych sądów i trybunału konstytucyjnego**, realnej **kontroli parlamentu** (budżet, komisje), **wolnych mediów** i społeczeństwa obywatelskiego, **pluralizmu partyjnego**, **limitu kadencji** – w Rosji tych warunków brak.`);
T('System parlamentarno-komitetowy', 'System z przewagą parlamentu, który wybiera rząd będący jego komitetem wykonawczym, nieodwoływalnym w trakcie kadencji (Szwajcaria).');
T('System superprezydencki', 'System z dominującą pozycją prezydenta, znacznie przewyższającą parlament i sądy (np. Rosja); zwykle w praktyce autorytarny.');
T('Rada Federalna (Szwajcaria)', 'Siedmioosobowy rząd Szwajcarii, będący zarazem kolegialną głową państwa, wybierany przez Zgromadzenie Federalne na 4 lata.');
T('Magiczna formuła', 'Szwajcarska zasada podziału miejsc w Radzie Federalnej między największe partie – wyraz kultury konsensusu.');
T('Inicjatywa ludowa (Szwajcaria)', 'Prawo 100 tys. obywateli do zaproponowania zmiany konstytucji, poddawanej pod głosowanie.');
T('Landsgemeinde', 'Zgromadzenie ludowe obywateli kantonu podejmujące decyzje przez głosowanie na otwartym powietrzu (np. Glarus, Appenzell Innerrhoden).');
T('Duma Państwowa', 'Niższa izba parlamentu Rosji (450 deputowanych).');
Q('W Szwajcarii rząd (Radę Federalną) wybiera:', ['naród w wyborach bezpośrednich', 'Zgromadzenie Federalne', 'prezydent Konfederacji', 'kantony'], 1, '');
Q('Kadencja prezydenta Rosji trwa obecnie:', ['4 lata', '5 lat', '6 lat', '7 lat'], 2, '');
Q('Która cecha jest typowa dla szwajcarskiego systemu politycznego?', ['silny, bezpośrednio wybierany prezydent', 'rozbudowana demokracja bezpośrednia', 'system dwupartyjny', 'monarchia parlamentarna'], 1, '');
Q('Prezydent Rosji może rozwiązać Dumę, gdy ta:', ['uchwali budżet', 'trzykrotnie odrzuci kandydata na premiera', 'zmieni regulamin', 'wybierze nowego przewodniczącego'], 1, '');
TF('Rady Federalnej w Szwajcarii nie można odwołać w trakcie kadencji przez wotum nieufności.', true, '');
TF('Nowelizacja konstytucji Rosji z 2020 r. „wyzerowała” kadencje Władimira Putina.', true, '');

R('XII.6', 'charakteryzuje funkcje legislatywy: ustrojodawczą, ustawodawczą, kontrolną i kreacyjną; wskazuje kompetencje parlamentu w RP w ramach poszczególnych funkcji', `
## Funkcja ustrojodawcza
uchwalanie i **zmiana Konstytucji** (art. 235): projekt mogą wnieść **1/5 posłów (92)**, **Senat**, **Prezydent**; Sejm uchwala **2/3 głosów** przy obecności co najmniej połowy posłów, Senat – **bezwzględną większością** w ciągu 60 dni; zmiany rozdziałów I, II, XII – możliwe referendum zatwierdzające.

## Funkcja ustawodawcza
**uchwalanie ustaw** (w tym **ustawy budżetowej**), wyrażanie **zgody na ratyfikację** umów międzynarodowych (art. 89, 90), udział Senatu (poprawki, odrzucenie).

## Funkcja kontrolna (sprawuje **Sejm**, art. 95 ust. 2)
**wotum zaufania i nieufności** (konstruktywne – wobec rządu, wobec ministra), **interpelacje**, **zapytania**, pytania w sprawach bieżących, **komisje śledcze**, **absolutorium** dla rządu, rozpatrywanie sprawozdań (NIK, RPO, KRRiT), kontrola przez komisje (informacje ministrów, dezyderaty). Senat nie kontroluje politycznie rządu.

## Funkcja kreacyjna (tworzenie innych organów)
- **Sejm**: wybór premiera i rządu przez wotum zaufania, **sędziów TK**, członków **Trybunału Stanu**, **Prezesa NIK** (za zgodą Senatu), **RPO** i **RPD** (za zgodą Senatu), **Prezesa NBP** (na wniosek Prezydenta), członków **RPP** (3), **KRRiT** (2), **posłów do KRS** (4), Prezesa IPN (za zgodą Senatu),
- **Senat**: zgoda na powołanie Prezesa NIK, RPO, RPD; wybór członków RPP (3), KRRiT (1), **senatorów do KRS** (2); zgoda na zarządzenie referendum przez Prezydenta.`);
T('Funkcja ustrojodawcza', 'Kompetencja parlamentu do uchwalania i zmiany konstytucji.');
T('Funkcja ustawodawcza', 'Kompetencja parlamentu do stanowienia ustaw, w tym ustawy budżetowej.');
T('Funkcja kontrolna parlamentu', 'Kontrolowanie przez parlament (w Polsce Sejm) działalności rządu, m.in. przez wotum nieufności, interpelacje, komisje śledcze, absolutorium.');
T('Funkcja kreacyjna parlamentu', 'Kompetencja parlamentu do powoływania i wybierania innych organów państwa (np. sędziów TK, Prezesa NIK, RPO).');
Q('Wybór sędziów Trybunału Konstytucyjnego przez Sejm to przykład funkcji:', ['ustawodawczej', 'kontrolnej', 'kreacyjnej', 'ustrojodawczej'], 2, '');
Q('Udzielenie rządowi absolutorium to funkcja:', ['kontrolna', 'kreacyjna', 'ustrojodawcza', 'ustawodawcza'], 0, '');
Q('Projekt zmiany Konstytucji może wnieść grupa co najmniej:', ['15 posłów', '46 posłów', '1/5 ustawowej liczby posłów (92)', '100 tys. obywateli'], 2, 'Obywatele nie mają inicjatywy zmiany Konstytucji.');
Q('Prezesa NBP powołuje:', ['Senat', 'Sejm na wniosek Prezydenta', 'Prezydent samodzielnie', 'Rada Polityki Pieniężnej'], 1, '');
TF('Senat sprawuje polityczną kontrolę nad Radą Ministrów.', false, 'Funkcję kontrolną wobec rządu sprawuje Sejm.');
