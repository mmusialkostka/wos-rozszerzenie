/* Działy VI–X: społeczeństwo obywatelskie, migracje i demografia, polityka, komunikowanie, prawo */

SEC('VI', 'Społeczeństwo obywatelskie');

R('VI.1', 'wyjaśnia, czym jest społeczeństwo obywatelskie; charakteryzuje polskie tradycje w tym zakresie (dziedzictwo I Rzeczypospolitej i ruchu organicznikowskiego w XIX wieku)', `
**Społeczeństwo obywatelskie** to obywatele, którzy **dobrowolnie i oddolnie** organizują się i działają na rzecz wspólnych spraw – **niezależnie od państwa** i poza rynkiem (sfera między rodziną, państwem a biznesem). Opiera się na aktywności, zaufaniu, odpowiedzialności i samorządności. Konstytucja RP, **art. 12**: RP zapewnia wolność tworzenia i działania związków zawodowych, stowarzyszeń, ruchów obywatelskich, fundacji i innych dobrowolnych zrzeszeń.

Cechy: aktywność obywateli, liczne organizacje pozarządowe, samorządność, wysoki kapitał społeczny, wolne media, kontrola władzy, poczucie odpowiedzialności za dobro wspólne.

## Tradycje I Rzeczypospolitej
- **demokracja szlachecka** – szlachta (ok. 8–10% ludności) współdecydowała o państwie: **sejmiki ziemskie**, Sejm walny, **wolna elekcja**, prawo do **konfederacji** (zbrojnego związku w obronie praw),
- **samorząd miast** (prawo magdeburskie), cechy rzemieślnicze, bractwa religijne i kupieckie,
- **konfederacja warszawska (1573)** – tolerancja religijna,
- przywileje: *neminem captivabimus* (nietykalność osobista), *nihil novi*.

## Praca organiczna (XIX w.)
Po klęskach powstań – działania gospodarcze, oświatowe i społeczne zamiast walki zbrojnej („praca u podstaw”):
- **Wielkopolska**: **Karol Marcinkowski** (Bazar Poznański, Towarzystwo Naukowej Pomocy), **Hipolit Cegielski** (zakłady przemysłowe), **Dezydery Chłapowski** (nowoczesne rolnictwo), ks. **Piotr Wawrzyniak** (spółdzielczość, banki ludowe), **kółka rolnicze**,
- organizacje: Towarzystwo Gimnastyczne **„Sokół”**, **Macierz Szkolna**, **Uniwersytet Latający**, Kasa im. Mianowskiego, czytelnie ludowe, spółdzielnie i banki ludowe.

## XX w.
spółdzielczość i samorządy II RP, Polskie Państwo Podziemne, **„Solidarność” (1980)** – największy ruch społeczny bloku wschodniego (ok. 10 mln członków).`);
T('Społeczeństwo obywatelskie', 'Ogół obywateli dobrowolnie i oddolnie organizujących się w celu działania na rzecz wspólnych spraw, niezależnie od państwa i rynku.');
T('Praca organiczna', 'XIX-wieczny program (głównie w Wielkopolsce) wzmacniania polskiego społeczeństwa przez rozwój gospodarki, oświaty i organizacji zamiast walki zbrojnej.');
T('Demokracja szlachecka', 'Ustrój I Rzeczypospolitej, w którym szlachta współrządziła państwem przez sejmiki, sejm i wolną elekcję.');
T('Konfederacja (w I RP)', 'Związek szlachty (często zbrojny) zawiązywany w obronie swoich praw lub w określonym celu politycznym.');
T('Organizacja pozarządowa (NGO)', 'Niezależna od państwa organizacja non-profit działająca na rzecz społeczeństwa, np. stowarzyszenie lub fundacja.');
Q('Twórcą Bazaru Poznańskiego i Towarzystwa Naukowej Pomocy był:', ['Hipolit Cegielski', 'Karol Marcinkowski', 'Piotr Wawrzyniak', 'Dezydery Chłapowski'], 1, '');
Q('Wolność tworzenia stowarzyszeń, fundacji i ruchów obywatelskich zapewnia artykuł Konstytucji RP:', ['art. 10', 'art. 12', 'art. 15', 'art. 20'], 1, '');
Q('Ruch pracy organicznej rozwijał się najsilniej w:', ['zaborze rosyjskim', 'Wielkopolsce (zabór pruski)', 'Galicji Wschodniej', 'na Śląsku Cieszyńskim'], 1, '');
TF('Społeczeństwo obywatelskie działa niezależnie od państwa i organizuje się oddolnie.', true, '');
TF('Społeczeństwo obywatelskie rozwija się najlepiej w państwach totalitarnych.', false, 'Totalitaryzm niszczy niezależne organizacje – wszystko podporządkowuje państwu.');

R('VI.2', 'podaje współczesne przykłady funkcjonowania społeczeństwa obywatelskiego w Polsce', `
- **Wielka Orkiestra Świątecznej Pomocy** (Jerzy Owsiak) – coroczny Finał, zakup sprzętu medycznego dla szpitali,
- **Szlachetna Paczka** i **Akademia Przyszłości** (Stowarzyszenie WIOSNA),
- **pomoc uchodźcom z Ukrainy (2022)** – oddolna mobilizacja milionów Polaków, przyjmowanie uchodźców w domach,
- **pomoc powodzianom (wrzesień 2024)** – zbiórki, wolontariusze,
- **Ochotnicze Straże Pożarne**, **koła gospodyń wiejskich**,
- **budżety obywatelskie (partycypacyjne)** – mieszkańcy zgłaszają i wybierają projekty finansowane przez gminę,
- **ruchy miejskie** i inicjatywy lokalne (np. w obronie parków, za ścieżkami rowerowymi),
- **obywatelskie inicjatywy ustawodawcze** (100 tys. podpisów),
- organizacje strażnicze (*watchdog*): Helsińska Fundacja Praw Człowieka, Fundacja Batorego, Sieć Obywatelska Watchdog Polska,
- akcje charytatywne Kościołów (Caritas), zbiórki crowdfundingowe, wolontariat szkolny.`);
T('Budżet obywatelski (partycypacyjny)', 'Część budżetu samorządu, o której przeznaczeniu decydują mieszkańcy, zgłaszając projekty i głosując na nie.');
T('Wolontariat', 'Dobrowolna, nieodpłatna praca na rzecz innych osób lub organizacji.');
T('Organizacja strażnicza (watchdog)', 'Organizacja pozarządowa monitorująca działania władz i instytucji publicznych pod kątem przejrzystości i przestrzegania prawa.');
Q('Coroczny Finał z zbiórką na sprzęt medyczny organizuje:', ['Caritas Polska', 'Wielka Orkiestra Świątecznej Pomocy', 'Polska Akcja Humanitarna', 'Szlachetna Paczka'], 1, '');
Q('Mieszkańcy zgłaszają projekty i głosują, na co gmina wyda część pieniędzy. To:', ['referendum lokalne', 'budżet obywatelski', 'konsultacje społeczne', 'inicjatywa uchwałodawcza'], 1, '');
TF('Oddolna pomoc uchodźcom z Ukrainy w 2022 r. jest przykładem aktywności społeczeństwa obywatelskiego.', true, '');

R('VI.3', 'charakteryzuje główne kierunki i formy aktywności organizacji pozarządowych w RP', `
W Polsce działa ok. **100 tys. aktywnych organizacji non-profit** (GUS). Najczęstsze formy prawne: **stowarzyszenia** (w tym kluby sportowe, OSP), **fundacje**, a także koła gospodyń wiejskich, samorządy gospodarcze i zawodowe, organizacje kościelne.

## Najczęstsze obszary działania
1. **sport, turystyka, rekreacja** (ok. 1/3 organizacji),
2. **kultura i sztuka**,
3. **edukacja i wychowanie**,
4. **pomoc społeczna**, ochrona zdrowia, rehabilitacja,
5. **rozwój lokalny**, ratownictwo (OSP), ochrona środowiska, prawa człowieka, pomoc humanitarna.

## Formy aktywności
organizowanie wydarzeń, zbiórki publiczne, prowadzenie placówek (szkół, hospicjów, schronisk), **rzecznictwo** (*advocacy* – wpływanie na prawo), monitoring władz, kampanie społeczne, wolontariat, realizacja zadań publicznych zleconych przez samorząd (granty).

## Finansowanie
składki, darowizny, **1,5% podatku PIT** (dla organizacji pożytku publicznego), dotacje publiczne i unijne, działalność gospodarcza, zbiórki. Problemy: niestabilność finansowania, zależność od grantów, mała liczba członków, koncentracja w dużych miastach.`);
T('Rzecznictwo (advocacy)', 'Działania organizacji pozarządowych mające wpłynąć na decyzje władz i treść prawa w interesie określonej grupy lub sprawy.');
T('Zbiórka publiczna', 'Zbieranie ofiar w gotówce lub w naturze w miejscu publicznym na cel pożytku publicznego (wymaga zgłoszenia na portalu zbiórek).');
Q('Najwięcej organizacji pozarządowych w Polsce działa w obszarze:', ['praw człowieka', 'sportu, turystyki i rekreacji', 'pomocy humanitarnej za granicą', 'ochrony środowiska'], 1, '');
Q('Jaki odsetek podatku PIT można przekazać organizacji pożytku publicznego?', ['0,5%', '1%', '1,5%', '5%'], 2, 'Od rozliczeń za 2022 r. (w 2023 r.) – 1,5%, wcześniej 1%.');
TF('Organizacje pozarządowe mogą realizować zadania publiczne zlecone i finansowane przez samorząd.', true, '');

R('VI.4', 'porównuje status prawny stowarzyszeń, fundacji i organizacji pożytku publicznego w RP; przedstawia tryb rejestracji tych organizacji', `
| | **Stowarzyszenie** | **Fundacja** |
|---|---|---|
| Podstawa | ustawa Prawo o stowarzyszeniach (1989) | ustawa o fundacjach (1984) |
| Istota | dobrowolne, samorządne, trwałe **zrzeszenie osób** o celach niezarobkowych | **majątek** przeznaczony przez fundatora na cel społecznie lub gospodarczo użyteczny |
| Członkowie | tak – decydują o organizacji | **brak członków** |
| Założyciele | stowarzyszenie rejestrowe: min. **7 osób**; zwykłe: min. **3 osoby** | **fundator** (osoba fizyczna lub prawna, także cudzoziemiec) |
| Organy | walne zebranie członków, zarząd, organ kontroli wewnętrznej | zarząd (obowiązkowo), często rada fundacji |
| Rejestr | **KRS** (rejestrowe – osobowość prawna); zwykłe – ewidencja **starosty** | **KRS** |
| Nadzór | starosta (organ nadzorujący) | właściwy minister / starosta |

**Stowarzyszenie zwykłe** – uproszczona forma, bez osobowości prawnej, nie może prowadzić działalności gospodarczej ani mieć członków-osób prawnych.

## Organizacja pożytku publicznego (OPP)
To **status**, nie forma prawna – może go uzyskać stowarzyszenie lub fundacja prowadząca działalność pożytku publicznego (ustawa o działalności pożytku publicznego i o wolontariacie, **2003**). Status nadaje **sąd rejestrowy (wpis w KRS)**. Wymogi: działalność na rzecz ogółu, przejrzystość (publiczne sprawozdania), organ kontroli niezależny od zarządu, ograniczenia w wynagrodzeniach i korzystaniu z majątku, zwykle co najmniej 2 lata działalności. Korzyści: **1,5% PIT**, zwolnienia podatkowe, bezpłatny czas w mediach publicznych.

## Tryb rejestracji (stowarzyszenie rejestrowe)
1. zebranie założycielskie min. 7 osób – uchwalenie **statutu**, wybór komitetu założycielskiego lub władz,
2. wniosek do **sądu rejestrowego (KRS)** – elektronicznie przez Portal Rejestrów Sądowych,
3. wpis do KRS → stowarzyszenie uzyskuje **osobowość prawną**.

Fundacja: oświadczenie woli fundatora w formie **aktu notarialnego** (albo w testamencie), statut nadany przez fundatora, wpis do KRS.`);
T('Stowarzyszenie', 'Dobrowolne, samorządne, trwałe zrzeszenie osób o celach niezarobkowych; stowarzyszenie rejestrowe zakłada min. 7 osób i wpisuje się do KRS.');
T('Stowarzyszenie zwykłe', 'Uproszczona forma stowarzyszenia (min. 3 osoby), bez osobowości prawnej, wpisywana do ewidencji prowadzonej przez starostę.');
T('Fundacja', 'Organizacja oparta na majątku przekazanym przez fundatora na cel społecznie lub gospodarczo użyteczny; nie ma członków.');
T('Organizacja pożytku publicznego (OPP)', 'Status nadawany przez sąd rejestrowy stowarzyszeniu lub fundacji prowadzącej działalność na rzecz ogółu; uprawnia m.in. do otrzymywania 1,5% PIT.');
T('KRS (Krajowy Rejestr Sądowy)', 'Prowadzony przez sądy rejestr przedsiębiorców, stowarzyszeń, fundacji i innych organizacji.');
T('Statut', 'Podstawowy akt wewnętrzny organizacji określający jej nazwę, cele, sposoby działania, władze, prawa i obowiązki członków.');
Q('Ile osób jest potrzebnych do założenia stowarzyszenia rejestrowego?', ['3', '7', '10', '15'], 1, 'Od 2016 r. – 7 osób (wcześniej 15). Stowarzyszenie zwykłe – 3 osoby.');
Q('Która organizacja nie ma członków?', ['stowarzyszenie rejestrowe', 'stowarzyszenie zwykłe', 'fundacja', 'związek zawodowy'], 2, 'Fundację tworzy majątek i fundator, a kieruje nią zarząd.');
Q('Status organizacji pożytku publicznego nadaje:', ['prezydent miasta', 'sąd rejestrowy (wpis w KRS)', 'minister finansów', 'Sejm'], 1, '');
Q('Stowarzyszenie zwykłe jest wpisywane do ewidencji prowadzonej przez:', ['wojewodę', 'starostę', 'marszałka województwa', 'sąd okręgowy'], 1, '');
TF('Organizacja pożytku publicznego to odrębna forma prawna, taka jak fundacja.', false, 'OPP to status, który może uzyskać np. stowarzyszenie lub fundacja.');
TF('Stowarzyszenie rejestrowe uzyskuje osobowość prawną z chwilą wpisu do KRS.', true, '');

R('VI.5', 'przygotowuje według wzoru projekt statutu stowarzyszenia lub fundacji; opracowuje projekt działań społecznych na rzecz wspólnoty lokalnej', `
## Elementy statutu stowarzyszenia
1. **nazwa** (odróżniająca od innych),
2. **teren działania i siedziba**,
3. **cele** i **sposoby ich realizacji**,
4. sposób **nabywania i utraty członkostwa**, przyczyny utraty,
5. **prawa i obowiązki członków**,
6. **władze** (walne zebranie, zarząd, organ kontroli), tryb wyboru, uzupełniania składu, kompetencje,
7. sposób **reprezentowania** i zaciągania zobowiązań,
8. sposób uzyskiwania środków finansowych i składki członkowskie,
9. zasady dokonywania **zmian statutu**,
10. sposób **rozwiązania** stowarzyszenia.

(Statut fundacji: nazwa, siedziba, majątek, cele, zasady i formy działalności, skład i organizacja zarządu.)

## Projekt działań społecznych – schemat
1. **diagnoza** problemu lokalnego (ankieta, obserwacja, dane),
2. **cel główny i cele szczegółowe** – najlepiej wg metody **SMART** (konkretny, mierzalny, osiągalny, istotny, określony w czasie),
3. **adresaci** projektu,
4. **działania** i **harmonogram**,
5. **zasoby i budżet** (źródła: grant gminy, sponsorzy, zbiórka),
6. **partnerzy** (szkoła, gmina, NGO, firmy),
7. **promocja** (media społecznościowe, plakaty),
8. **ewaluacja** – wskaźniki rezultatu (np. liczba uczestników),
9. **trwałość** – co zostanie po projekcie.`);
T('Cel SMART', 'Cel sformułowany tak, by był konkretny (Specific), mierzalny (Measurable), osiągalny (Achievable), istotny (Relevant) i określony w czasie (Time-bound).');
T('Ewaluacja projektu', 'Ocena realizacji projektu – czy osiągnięto cele i jakie przyniósł efekty.');
T('Walne zebranie członków', 'Najwyższa władza stowarzyszenia, złożona ze wszystkich członków; m.in. uchwala statut i wybiera zarząd.');
Q('Który element NIE jest obowiązkowym elementem statutu stowarzyszenia?', ['nazwa', 'cele i sposoby ich realizacji', 'lista sponsorów', 'sposób rozwiązania stowarzyszenia'], 2, '');
Q('Etap projektu polegający na zbadaniu potrzeb i problemu wspólnoty to:', ['ewaluacja', 'diagnoza', 'promocja', 'harmonogram'], 1, '');
TF('Cel „zorganizować w maju 3 sprzątania parku z udziałem 60 wolontariuszy” jest celem mierzalnym i określonym w czasie.', true, '');

R('VI.6', 'charakteryzuje specyfikę spółdzielczości i rodzaje spółdzielni funkcjonujących współcześnie w RP', `
**Spółdzielnia** (ustawa Prawo spółdzielcze, 1982) to **dobrowolne zrzeszenie nieograniczonej liczby osób**, o **zmiennym składzie osobowym i zmiennym funduszu udziałowym**, prowadzące we wspólnym interesie członków **działalność gospodarczą**. Może prowadzić też działalność społeczną i oświatowo-kulturalną. Założyciele: min. **10 osób fizycznych** (lub 3 osoby prawne).

## Zasady spółdzielcze (od pionierów z **Rochdale**, 1844)
dobrowolne i otwarte członkostwo, **demokratyczna kontrola – „jeden członek, jeden głos”** (niezależnie od liczby udziałów), ekonomiczne uczestnictwo członków, samorządność i niezależność, edukacja, współpraca między spółdzielniami, troska o społeczność lokalną.

## Organy
walne zgromadzenie, rada nadzorcza, zarząd.

## Rodzaje spółdzielni w Polsce
- **mieszkaniowe** (najbardziej znane),
- **spożywców** (np. „Społem”),
- **rolnicze** (produkcyjne, mleczarskie, kółka rolnicze, SKR),
- **pracy** i **inwalidów i niewidomych**,
- **banki spółdzielcze** i **SKOK-i** (spółdzielcze kasy oszczędnościowo-kredytowe),
- **socjalne** (ustawa z 2006 r.; min. 5 osób, m.in. bezrobotni, niepełnosprawni – reintegracja zawodowa i społeczna),
- **uczniowskie**, rzemieślnicze, energetyczne (rozwijające się).

Tradycja: XIX-wieczne spółdzielnie i banki ludowe (ks. P. Wawrzyniak, Stefczyk – kasy Stefczyka), w PRL spółdzielczość została upaństwowiona i straciła samorządność.`);
T('Spółdzielnia', 'Dobrowolne zrzeszenie nieograniczonej liczby osób o zmiennym składzie i funduszu udziałowym, prowadzące działalność gospodarczą we wspólnym interesie członków.');
T('Spółdzielnia socjalna', 'Spółdzielnia tworzona m.in. przez osoby bezrobotne lub niepełnosprawne w celu reintegracji zawodowej i społecznej (ustawa z 2006 r.).');
T('Zasada „jeden członek – jeden głos”', 'Spółdzielcza zasada demokratycznej kontroli: każdy członek ma jeden głos niezależnie od liczby posiadanych udziałów.');
T('Pionierzy z Rochdale', 'Założyciele pierwszej nowoczesnej spółdzielni spożywców (Anglia, 1844), którzy sformułowali zasady spółdzielcze.');
Q('W spółdzielni o sile głosu członka decyduje:', ['liczba udziałów', 'staż pracy', 'zasada „jeden członek – jeden głos”', 'decyzja prezesa'], 2, 'To różni spółdzielnię od spółki akcyjnej.');
Q('Spółdzielnia tworzona m.in. przez osoby bezrobotne w celu ich reintegracji to spółdzielnia:', ['mieszkaniowa', 'socjalna', 'spożywców', 'kredytowa'], 1, '');
TF('SKOK-i i banki spółdzielcze są przykładami spółdzielczości finansowej.', true, '');

R('VI.7', 'charakteryzuje cele i działania związków zawodowych oraz innych organizacji reprezentujących interesy różnych kategorii społeczno-zawodowych; przedstawia związki zawodowe funkcjonujące współcześnie w RP', `
**Związek zawodowy** (ustawa o związkach zawodowych, **1991**) to dobrowolna i samorządna organizacja ludzi pracy, powołana do **reprezentowania i obrony ich praw oraz interesów zawodowych i socjalnych**. Do założenia zakładowego związku potrzeba **10 osób**. Związki są niezależne od pracodawców, administracji i partii.

## Działania związków
- negocjowanie **układów zbiorowych pracy** i porozumień płacowych,
- **spory zbiorowe**: rokowania → mediacje → arbitraż lub **strajk** (ustawa o rozwiązywaniu sporów zbiorowych, 1991); legalny strajk wymaga referendum (zgoda większości głosujących przy udziale min. 50% pracowników),
- opiniowanie aktów prawnych, kontrola przestrzegania prawa pracy, ochrona działaczy przed zwolnieniem, pomoc socjalna i prawna.

## Największe centrale związkowe (reprezentatywne w Radzie Dialogu Społecznego)
- **NSZZ „Solidarność”** (powstała 1980),
- **OPZZ** – Ogólnopolskie Porozumienie Związków Zawodowych (1984; w nim m.in. **ZNP** – Związek Nauczycielstwa Polskiego),
- **Forum Związków Zawodowych** (2002).

## Organizacje pracodawców (w RDS)
Konfederacja **Lewiatan**, **Pracodawcy RP**, **Business Centre Club**, **Związek Rzemiosła Polskiego**, **Związek Przedsiębiorców i Pracodawców**, **Federacja Przedsiębiorców Polskich**.

## Inne organizacje
- **samorządy zawodowe** zawodów zaufania publicznego (art. 17 Konstytucji): izby lekarskie, adwokackie, radców prawnych, notarialne, pielęgniarek,
- **izby rolnicze**, **izby gospodarcze**, cechy rzemieślnicze, organizacje rolnicze (np. kółka rolnicze, „Solidarność” RI).

**Rada Dialogu Społecznego** (2015) – forum trójstronnego dialogu: rząd – związki zawodowe – organizacje pracodawców (np. negocjacje płacy minimalnej).`);
T('Związek zawodowy', 'Dobrowolna, samorządna organizacja pracowników powołana do reprezentowania i obrony ich praw i interesów zawodowych i socjalnych.');
T('Układ zbiorowy pracy', 'Porozumienie między związkami zawodowymi a pracodawcą (organizacją pracodawców) określające warunki pracy i płacy.');
T('Strajk', 'Zbiorowe powstrzymanie się pracowników od pracy w celu rozwiązania sporu zbiorowego; ostateczny środek w sporze.');
T('Rada Dialogu Społecznego', 'Utworzone w 2015 r. forum dialogu trójstronnego: rząd, reprezentatywne związki zawodowe i organizacje pracodawców.');
T('Samorząd zawodowy', 'Organizacja zrzeszająca obowiązkowo osoby wykonujące zawód zaufania publicznego (np. lekarzy, adwokatów), sprawująca pieczę nad jego wykonywaniem (art. 17 Konstytucji).');
Q('Która centrala związkowa NIE należy do reprezentatywnych w Radzie Dialogu Społecznego?', ['NSZZ „Solidarność”', 'OPZZ', 'Forum Związków Zawodowych', 'Konfederacja Lewiatan'], 3, 'Lewiatan to organizacja pracodawców.');
Q('Ilu osób potrzeba do założenia zakładowego związku zawodowego?', ['3', '7', '10', '15'], 2, '');
Q('Izba lekarska to przykład:', ['związku zawodowego', 'samorządu zawodowego', 'organizacji pracodawców', 'spółdzielni'], 1, '');
Q('Związek Nauczycielstwa Polskiego należy do centrali:', ['NSZZ „Solidarność”', 'OPZZ', 'FZZ', 'BCC'], 1, '');
TF('Strajk jest pierwszym etapem sporu zbiorowego.', false, 'Najpierw są rokowania i mediacje; strajk to ostateczność.');

SEC('VII', 'Migracje i kwestia demograficzna');

R('VII.1', 'wyjaśnia, czym są: migracja, imigracja, emigracja, repatriacja', `
- **Migracja** – przemieszczanie się ludności związane ze zmianą miejsca zamieszkania (stałą lub czasową). Może być **wewnętrzna** (w granicach kraju, np. ze wsi do miasta) lub **zewnętrzna (międzynarodowa)**; **dobrowolna** lub **przymusowa**; **zarobkowa, polityczna, edukacyjna, rodzinna, klimatyczna**.
- **Emigracja** – **wyjazd** z kraju w celu osiedlenia się za granicą (z perspektywy kraju opuszczanego).
- **Imigracja** – **przyjazd** do kraju w celu osiedlenia się (z perspektywy kraju przyjmującego).
- **Reemigracja** – powrót emigrantów do kraju pochodzenia.
- **Repatriacja** – **powrót** do ojczyzny (swojej lub przodków) osób, które znalazły się poza nią, zwykle wbrew swojej woli (np. jeńców, deportowanych i ich potomków) – często z pomocą państwa.
- **Saldo migracji** – różnica między liczbą imigrantów i emigrantów.

Inne ważne pojęcia: **uchodźca** (osoba prześladowana, chroniona przez Konwencję genewską z 1951 r.), **azyl**, **ochrona czasowa**, **migrant ekonomiczny**, **diaspora**.`);
T('Migracja', 'Przemieszczanie się ludności połączone ze zmianą miejsca stałego lub czasowego pobytu.');
T('Emigracja', 'Wyjazd z kraju ojczystego w celu osiedlenia się za granicą.');
T('Imigracja', 'Przyjazd cudzoziemców do kraju w celu osiedlenia się.');
T('Repatriacja', 'Powrót do ojczyzny (własnej lub przodków) osób, które znalazły się poza nią, często wbrew swojej woli; zwykle wspierany przez państwo.');
T('Reemigracja', 'Powrót emigrantów do kraju pochodzenia.');
T('Saldo migracji', 'Różnica między liczbą osób napływających (imigrantów) a odpływających (emigrantów) na danym obszarze.');
T('Uchodźca', 'Osoba, która opuściła swój kraj z powodu uzasadnionej obawy przed prześladowaniem (Konwencja genewska z 1951 r.).');
Q('Z perspektywy Polski przyjazd obywatela Indii do pracy i zamieszkania w Polsce to:', ['emigracja', 'imigracja', 'repatriacja', 'reemigracja'], 1, '');
Q('Powrót do Polski potomków Polaków deportowanych do Kazachstanu to przykład:', ['emigracji', 'repatriacji', 'deportacji', 'ekspatriacji'], 1, '');
Q('Saldo migracji jest dodatnie, gdy:', ['więcej osób wyjeżdża niż przyjeżdża', 'więcej osób przyjeżdża niż wyjeżdża', 'liczba urodzeń przewyższa zgony', 'nikt nie migruje'], 1, '');
TF('Migracja ze wsi do miasta w obrębie Polski to migracja wewnętrzna.', true, '');

R('VII.2', 'charakteryzuje zasięg i skalę przemieszczeń ludnościowych na ziemiach polskich w XX i XXI wieku', `
## Przed 1939
- emigracja zarobkowa „**za chlebem**” (przełom XIX/XX w.): do **USA** (ok. 2–3 mln z ziem polskich do 1914 r.), Brazylii, Niemiec (górnictwo w Westfalii – „Westfalczycy”), sezonowo do Prus i Danii; w międzywojniu – do **Francji** (górnictwo), Belgii, Argentyny,
- reemigracja po 1918 r. do odrodzonej Polski.

## II wojna światowa
- **deportacje sowieckie** w głąb ZSRS (1940–1941; setki tysięcy osób – szacunki od ok. 320 tys. do ponad 1 mln),
- wywózki na **roboty przymusowe** do III Rzeszy (ok. 2–3 mln),
- wysiedlenia z ziem wcielonych do Rzeszy, Zamojszczyzna, Holokaust.

## Po 1945
- **wysiedlenie Niemców** z ziem przyznanych Polsce (kilka milionów),
- przesiedlenie ok. **1,5 mln Polaków z Kresów** w ramach tzw. **repatriacji** (1944–1948),
- wymiana ludności z Ukraińską i Białoruską SRR, **akcja „Wisła”** (1947, ok. 140 tys. osób),
- migracje ze wsi do miast (industrializacja PRL),
- fale emigracji: II „repatriacja” z ZSRS (1955–1959), **1968** (wyjazd ok. 13–15 tys. osób pochodzenia żydowskiego), **lata 80.** (stan wojenny, emigracja „solidarnościowa” i ekonomiczna – ok. 1 mln).

## Po 1989 i w XXI w.
- po wejściu do UE w **2004 r.** – masowa emigracja do **Wielkiej Brytanii, Irlandii, Niemiec**, Holandii; szczyt w 2017 r. – ok. **2,5 mln** Polaków przebywających czasowo za granicą (GUS),
- część wróciła (Brexit, pandemia, wzrost płac w Polsce),
- Polska stała się krajem **imigracji**: pracownicy z **Ukrainy**, Białorusi, Gruzji, a ostatnio z Azji (Indie, Filipiny, Bangladesz) i Ameryki Łacińskiej,
- **2022** – napływ uchodźców wojennych z Ukrainy (miliony przekroczeń granicy; ok. 1 mln osób pod ochroną czasową w Polsce).`);
T('Emigracja zarobkowa', 'Wyjazd za granicę w celu podjęcia pracy i poprawy sytuacji materialnej.');
T('Deportacja', 'Przymusowe przesiedlenie osoby lub grupy przez władze, często w głąb kraju lub poza jego granice (np. deportacje sowieckie 1940–1941).');
T('Ochrona czasowa', 'Forma ochrony udzielana w UE masowo osobom uciekającym przed wojną (np. z Ukrainy po 2022 r.), bez indywidualnej procedury azylowej.');
Q('Po wejściu Polski do UE w 2004 r. głównym celem emigracji zarobkowej Polaków była:', ['Rosja', 'Wielka Brytania i Irlandia', 'Japonia', 'Brazylia'], 1, '');
Q('Przesiedlenie Polaków z Kresów Wschodnich w latach 1944–1948 nazywano oficjalnie:', ['akcją „Wisła”', 'repatriacją', 'emigracją solidarnościową', 'ekspatriacją'], 1, 'Było to w istocie przymusowe opuszczenie ziem przyłączonych do ZSRS.');
TF('Po 2014 r. Polska stała się krajem dużej imigracji zarobkowej, głównie z Ukrainy.', true, '');

R('VII.3', 'przedstawia proces repatriacji Polaków w XX i XXI wieku; wskazuje różnice między „repatriacją” a „wysiedleniem”', `
## Etapy
1. **1944–1948** – tzw. pierwsza repatriacja: przesiedlenie ok. 1,5 mln Polaków z ziem włączonych do ZSRS (Wilno, Lwów, Grodno) – formalnie dobrowolne, faktycznie wymuszone zmianą granic; trafiali głównie na ziemie zachodnie.
2. **1955–1959** – druga repatriacja: powrót ok. 250 tys. osób z ZSRS po odwilży (m.in. dawnych więźniów łagrów).
3. **Po 1989** – repatriacja Polaków z **azjatyckiej części byłego ZSRS**, głównie z **Kazachstanu** (potomkowie deportowanych w 1936 r. z Ukrainy Sowieckiej i w latach 1940–1941).
   - **ustawa o repatriacji z 2000 r.**: repatriant otrzymuje wizę repatriacyjną i z chwilą przekroczenia granicy nabywa **obywatelstwo polskie z mocy prawa**; pomoc finansowa na zagospodarowanie, kurs języka, mieszkanie (często przez gminy),
   - nowelizacja z 2017 r. przyspieszyła proces (Rządowy program, pomoc państwa w znalezieniu mieszkania).

## Repatriacja a wysiedlenie
- **Repatriacja** – **powrót do ojczyzny** (własnej lub przodków), zasadniczo **dobrowolny**, z prawem do obywatelstwa i wsparciem państwa.
- **Wysiedlenie** – **przymusowe usunięcie** ludności z miejsca zamieszkania przez władze, bez jej zgody (np. wysiedlenie Niemców po 1945 r., akcja „Wisła”, wysiedlenia z Zamojszczyzny przez Niemców w 1942–1943).

! Powojenna „repatriacja” z Kresów to przykład, jak oficjalna nazwa może ukrywać przymus – część historyków używa określenia **ekspatriacja** (wygnanie z ojczyzny), bo ludzie opuszczali swoje rodzinne strony.`);
T('Wysiedlenie', 'Przymusowe usunięcie ludności z miejsca zamieszkania przez władze, wbrew jej woli.');
T('Ekspatriacja', 'Opuszczenie (często wymuszone) własnej ojczyzny; określenie używane m.in. wobec przesiedleń Polaków z Kresów po 1944 r.');
T('Wiza repatriacyjna', 'Wiza wydawana przez konsula osobie polskiego pochodzenia; po wjeździe do Polski na jej podstawie repatriant nabywa obywatelstwo z mocy prawa.');
Q('Repatriacja Polaków po 1989 r. dotyczy przede wszystkim osób z:', ['Brazylii', 'Kazachstanu i azjatyckiej części byłego ZSRS', 'Wielkiej Brytanii', 'Niemiec'], 1, '');
Q('Repatriant przyjeżdżający na podstawie wizy repatriacyjnej:', ['musi czekać 10 lat na obywatelstwo', 'nabywa obywatelstwo polskie z mocy prawa', 'otrzymuje tylko Kartę Polaka', 'nie może pracować'], 1, '');
TF('Wysiedlenie ma charakter przymusowy, a repatriacja zasadniczo dobrowolny.', true, '');

R('VII.4', 'wskazuje największe skupiska Polaków na świecie w XXI wieku', `
Szacuje się, że **poza Polską żyje ok. 18–20 mln** Polaków i osób polskiego pochodzenia (**Polonia** i **Polacy za granicą**). Największe skupiska (szacunki):

1. **USA** – ok. 9–10 mln osób polskiego pochodzenia (Chicago, Nowy Jork, Detroit, Pensylwania),
2. **Niemcy** – ok. 2 mln (Zagłębie Ruhry, Berlin),
3. **Brazylia** – ok. 1,5–2 mln (stan Parana, Kurytyba),
4. **Kanada** – ok. 1 mln (Toronto, Ontario),
5. **Francja** – kilkaset tys. do 1 mln (Nord-Pas-de-Calais, Paryż),
6. **Wielka Brytania** – ok. 0,7–0,9 mln (Londyn; głównie emigracja po 2004 r.),
7. **Białoruś, Litwa, Ukraina** – autochtoniczni Polacy (Grodzieńszczyzna, Wileńszczyzna, Żytomierszczyzna),
8. **Argentyna, Australia, Irlandia, Holandia, Norwegia**.

## Pojęcia
- **Polonia** – Polacy i osoby polskiego pochodzenia na stałe mieszkające za granicą, zwłaszcza w państwach zachodnich,
- **Polacy na Wschodzie** – ludność polska, która znalazła się poza granicami po zmianach granic (nie wyemigrowała – „to granice przesunęły się nad nimi”).`);
T('Polonia', 'Polacy i osoby polskiego pochodzenia mieszkające na stałe poza granicami Polski.');
T('Diaspora', 'Rozproszona poza krajem pochodzenia społeczność zachowująca więź z kulturą i narodem macierzystym.');
Q('W którym państwie żyje najwięcej osób polskiego pochodzenia?', ['w Niemczech', 'w USA', 'w Brazylii', 'w Wielkiej Brytanii'], 1, '');
Q('Kurytyba i stan Parana to ośrodki Polonii w:', ['Argentynie', 'Brazylii', 'Kanadzie', 'Meksyku'], 1, '');
TF('Polacy na Wileńszczyźnie to przede wszystkim potomkowie emigrantów zarobkowych z XX w.', false, 'To ludność autochtoniczna – po II wojnie granice „przesunęły się nad nimi”.');

R('VII.5', 'charakteryzuje wkład emigracji polskiej w polskie życie narodowe w XX i XXI wieku', `
## Polityka i walka o niepodległość
- **Ignacy Jan Paderewski** – działalność w USA w czasie I wojny, wpływ na 13. punkt Wilsona,
- **Komitet Narodowy Polski** (Dmowski, Paryż), armia **Hallera** (ochotnicy z Polonii amerykańskiej),
- **Rząd RP na uchodźstwie** (Paryż, Angers, od 1940 – **Londyn**; działał do **1990 r.**, gdy ostatni prezydent na uchodźstwie **Ryszard Kaczorowski** przekazał insygnia Lechowi Wałęsie),
- **Polskie Siły Zbrojne na Zachodzie** (Monte Cassino, bitwa o Anglię).

## Kultura i myśl polityczna
- **Instytut Literacki i paryska „Kultura”** – **Jerzy Giedroyc**, Juliusz Mieroszewski (koncepcja **ULB** – pojednania z Ukrainą, Litwą i Białorusią; podstawa polityki wschodniej III RP), wydawanie zakazanej w PRL literatury,
- **Radio Wolna Europa** (Monachium) – Jan Nowak-Jeziorański,
- pisarze: **Czesław Miłosz** (Nobel 1980), **Witold Gombrowicz**, **Gustaw Herling-Grudziński**, Sławomir Mrożek, Marek Hłasko,
- naukowcy: Maria Skłodowska-Curie, Zbigniew Brzeziński (doradca prezydenta USA).

## Po 1980
- wsparcie Polonii dla **„Solidarności”** (pomoc materialna, lobbing),
- **Kongres Polonii Amerykańskiej** – lobbing na rzecz **przyjęcia Polski do NATO** (1999),
- po 2004 r. – **transfery pieniężne** emigrantów zarobkowych do rodzin w Polsce, zdobyte doświadczenie i kapitał.`);
T('Rząd RP na uchodźstwie', 'Legalne władze Polski działające za granicą od 1939 r. (od 1940 r. w Londynie) do 1990 r., gdy insygnia przekazano prezydentowi Wałęsie.');
T('Paryska „Kultura”', 'Miesięcznik Instytutu Literackiego (Jerzy Giedroyc), najważniejszy ośrodek myśli emigracyjnej w PRL; propagował koncepcję ULB.');
T('Koncepcja ULB', 'Idea J. Giedroycia i J. Mieroszewskiego: Polska powinna uznać powojenne granice i dążyć do niepodległości oraz pojednania z Ukrainą, Litwą i Białorusią.');
Q('Twórcą paryskiej „Kultury” był:', ['Jan Nowak-Jeziorański', 'Jerzy Giedroyc', 'Czesław Miłosz', 'Ryszard Kaczorowski'], 1, '');
Q('Ostatnim prezydentem RP na uchodźstwie, który przekazał insygnia Lechowi Wałęsie, był:', ['Edward Raczyński', 'Ryszard Kaczorowski', 'Kazimierz Sabbat', 'Władysław Raczkiewicz'], 1, '');
Q('Kongres Polonii Amerykańskiej odegrał ważną rolę w lobbingu na rzecz:', ['wejścia Polski do NATO', 'przyjęcia euro', 'budowy Trójmorza', 'członkostwa w OPEC'], 0, '');
TF('Rozgłośnia Polska Radia Wolna Europa działała w Monachium.', true, '');

R('VII.6', 'wyjaśnia, czym jest „Karta Polaka”, i wskazuje przykłady jej praktycznego zastosowania', `
**Karta Polaka** (ustawa z **7 września 2007 r.**) to dokument potwierdzający **przynależność do Narodu Polskiego** osoby, która **nie ma obywatelstwa polskiego** (ani zezwolenia na pobyt stały w Polsce). **Nie jest** dokumentem tożsamości, nie daje obywatelstwa ani prawa przekraczania granicy bez wizy.

## Warunki
- wykazanie **związku z polskością** (co najmniej podstawowa znajomość języka polskiego, znajomość i kultywowanie tradycji),
- pisemna **deklaracja przynależności** do Narodu Polskiego,
- wykazanie, że rodzic lub dziadek albo dwoje pradziadków było narodowości polskiej (lub posiadało obywatelstwo polskie), **albo** zaświadczenie organizacji polonijnej o aktywnej działalności na rzecz polskości przez co najmniej 3 lata.

Początkowo dla mieszkańców państw byłego ZSRS; od **2019 r.** – dla osób z całego świata. Wydaje **konsul** (a dla osób przebywających w Polsce – wojewoda).

## Uprawnienia (przykłady zastosowania)
- **bezpłatna wiza krajowa** w celu wjazdu do Polski,
- **praca bez zezwolenia** i prowadzenie działalności gospodarczej na zasadach jak obywatele,
- **bezpłatna nauka i studia** w Polsce, możliwość stypendiów,
- ochrona zdrowia w nagłych wypadkach,
- **37% zniżki** na przejazdy koleją, bezpłatny wstęp do muzeów państwowych,
- ułatwienia w uzyskaniu **pobytu stałego** (bezpłatnie) i świadczenia na zagospodarowanie, a potem w uzyskaniu obywatelstwa (uznanie za obywatela już po roku pobytu stałego).`);
T('Karta Polaka', 'Dokument (ustawa z 2007 r.) potwierdzający przynależność do Narodu Polskiego osoby bez obywatelstwa polskiego; daje m.in. prawo do pracy i nauki w Polsce na preferencyjnych zasadach.');
Q('Karta Polaka:', ['jest równoznaczna z obywatelstwem polskim', 'potwierdza przynależność do Narodu Polskiego osoby bez obywatelstwa polskiego', 'zastępuje paszport', 'przysługuje tylko obywatelom Polski'], 1, '');
Q('Kto wydaje Kartę Polaka osobie mieszkającej za granicą?', ['Prezydent RP', 'konsul RP', 'Senat', 'starosta'], 1, '');
TF('Posiadacz Karty Polaka może pracować w Polsce bez zezwolenia na pracę.', true, '');
TF('Od 2019 r. o Kartę Polaka mogą się ubiegać osoby z całego świata, a nie tylko z państw byłego ZSRS.', true, '');

R('VII.7', 'opisuje przyczyny i kierunki ruchów migracyjnych we współczesnym świecie, ze szczególnym uwzględnieniem zmieniającej się sytuacji w Europie (od fal migracyjnych z Europy do fal migracyjnych do Europy), także w obliczu kryzysu klimatycznego', `
## Przyczyny migracji (czynniki „wypychające” i „przyciągające”)
- **ekonomiczne**: bezrobocie, bieda ↔ wyższe płace, praca,
- **polityczne**: wojny, prześladowania, reżimy ↔ bezpieczeństwo, demokracja,
- **demograficzne**: przeludnienie, młoda populacja ↔ starzejące się społeczeństwa potrzebujące rąk do pracy,
- **społeczne**: łączenie rodzin, edukacja,
- **klimatyczne i środowiskowe**: susze, pustynnienie (Sahel), powodzie, podnoszenie się poziomu mórz (Bangladesz, wyspy Pacyfiku).

## Od emigracji z Europy do imigracji do Europy
- **XIX – pocz. XX w.**: Europa wysyłała emigrantów – ok. 50–60 mln osób wyjechało do obu Ameryk i Australii,
- **po II wojnie światowej**: Europa Zachodnia przyciąga pracowników – **Gastarbeiterzy** (Turcy w RFN), imigranci z byłych kolonii (Algierczycy we Francji, Hindusi i Pakistańczycy w Wlk. Brytanii),
- **XXI w.**: **kryzys migracyjny 2015** (ok. 1,3 mln wniosków azylowych w UE, wojna w Syrii), szlaki: **śródziemnomorski centralny** (Libia → Włochy), **wschodni** (Turcja → Grecja), **bałkański**, zachodni (Maroko → Hiszpania),
- **2021** – kryzys na granicy **polsko-białoruskiej** – sztuczny szlak migracyjny organizowany przez reżim Łukaszenki (atak hybrydowy),
- **2022** – największa fala uchodźców w Europie od II wojny: **z Ukrainy** (ponad 4 mln pod ochroną czasową w UE),
- **Pakt UE o migracji i azylu** (przyjęty 2024, stosowany od 2026) – wspólne procedury na granicach, mechanizm solidarności.

## Inne kierunki na świecie
Ameryka Łacińska → **USA**; Azja Południowa i Afryka → **państwa Zatoki Perskiej** (pracownicy kontraktowi); migracje wewnątrz Afryki; ze wsi do miast (urbanizacja) w Azji i Afryce.`);
T('Czynniki wypychające i przyciągające', 'Model migracji: czynniki wypychające (push) skłaniają do opuszczenia kraju, a przyciągające (pull) zachęcają do osiedlenia się w kraju docelowym.');
T('Migracja klimatyczna', 'Przemieszczanie się ludności spowodowane skutkami zmian klimatu: suszami, powodziami, podnoszeniem się poziomu mórz, pustynnieniem.');
T('Kryzys migracyjny 2015', 'Gwałtowny napływ migrantów i uchodźców (głównie z Syrii, Afganistanu, Iraku i Afryki) do UE w 2015 r.');
T('Gastarbeiter', 'Pracownik cudzoziemski zatrudniony czasowo (zwłaszcza w RFN w latach 50.–70. XX w., np. z Turcji).');
Q('Kryzys na granicy polsko-białoruskiej w 2021 r. był przykładem:', ['migracji klimatycznej', 'działań hybrydowych reżimu Łukaszenki', 'repatriacji', 'migracji wewnętrznej'], 1, '');
Q('Szlak migracyjny prowadzący z Libii do Włoch to szlak:', ['bałkański', 'śródziemnomorski centralny', 'wschodni', 'arktyczny'], 1, '');
Q('W XIX i na początku XX w. Europa była przede wszystkim:', ['celem imigracji z Afryki', 'źródłem emigracji do Ameryk', 'kontynentem bez migracji', 'celem migracji z Azji'], 1, '');
TF('Pustynnienie Sahelu jest przykładem czynnika migracji klimatycznej.', true, '');

R('VII.8', 'wyjaśnia pojęcia niżu i wyżu demograficznego', `
- **Wyż demograficzny** – okres wyraźnie **zwiększonej liczby urodzeń** w porównaniu z latami poprzednimi i następnymi.
- **Niż demograficzny** – okres wyraźnie **zmniejszonej liczby urodzeń**.
- **Echo wyżu (niżu)** – gdy liczne (nieliczne) roczniki wchodzą w wiek rodzicielski, pojawia się kolejny wyż (niż) po ok. 25–30 latach.

## Polska
- **wyż powojenny (kompensacyjny)** – lata 1946–1960 (ponad **790 tys. urodzeń** rocznie w latach 50.),
- **echo wyżu** – koniec lat 70. i początek 80. (ok. 700 tys. urodzeń; 1983 r. – ok. 720 tys.),
- **niż** – od lat 90.; dno w 2003 r. (ok. 350 tys.), krótkie odbicie (ok. 2008–2009, „echo echa”),
- obecnie **pogłębiający się niż**: ok. **238 tys. urodzeń w 2025 r.** (najmniej od II wojny), współczynnik dzietności **1,068** (GUS).

## Skutki
wyż → przepełnione szkoły, potem presja na rynek pracy i mieszkań; niż → zamykanie szkół, mniej studentów, brak pracowników, starzenie się społeczeństwa, problemy systemu emerytalnego.

Pojęcia pomocnicze: **przyrost naturalny** (urodzenia – zgony; w Polsce ujemny od 2013 r., w 2025 r. ok. –168 tys.), **współczynnik dzietności** (TFR).`);
T('Wyż demograficzny', 'Okres znacznie zwiększonej liczby urodzeń w porównaniu z okresami sąsiednimi.');
T('Niż demograficzny', 'Okres znacznie zmniejszonej liczby urodzeń w porównaniu z okresami sąsiednimi.');
T('Echo wyżu demograficznego', 'Ponowny wzrost liczby urodzeń, gdy roczniki wyżowe osiągają wiek rodzicielski (ok. 25–30 lat później).');
T('Przyrost naturalny', 'Różnica między liczbą urodzeń żywych a liczbą zgonów w danym okresie.');
T('Współczynnik dzietności (TFR)', 'Przeciętna liczba dzieci urodzonych przez kobietę w ciągu jej życia; zastępowalność pokoleń wymaga ok. 2,1.');
Q('Okres 1946–1960 w Polsce to:', ['niż demograficzny', 'wyż powojenny (kompensacyjny)', 'echo niżu', 'stagnacja'], 1, '');
Q('Ile dzieci urodziło się w Polsce w 2025 r. (GUS, w przybliżeniu)?', ['ok. 238 tys.', 'ok. 350 tys.', 'ok. 500 tys.', 'ok. 720 tys.'], 0, 'To najmniej od zakończenia II wojny światowej.');
Q('Przyrost naturalny w Polsce w 2025 r. był:', ['dodatni', 'zerowy', 'ujemny', 'nieobliczany'], 2, 'Zgonów (ok. 406 tys.) było znacznie więcej niż urodzeń.');
TF('Echo wyżu powojennego pojawiło się w Polsce na przełomie lat 70. i 80. XX w.', true, '');

R('VII.9', 'charakteryzuje rolę wzrostu demograficznego dla perspektyw rozwojowych kraju, zestawia to z obecną sytuacją Polski w tym zakresie', `
## Znaczenie wzrostu ludności
- **dywidenda demograficzna** – duży udział osób w wieku produkcyjnym przyspiesza wzrost gospodarczy (np. „azjatyckie tygrysy”),
- liczna młoda populacja = **siła robocza**, **innowacyjność**, większy **rynek wewnętrzny**, wpływy podatkowe i składkowe, potencjał obronny,
- ale zbyt szybki wzrost przy słabej gospodarce = bezrobocie, bieda, presja na zasoby (Afryka Subsaharyjska).

## Polska
- ludność maleje od **2012 r.**; koniec 2025 r. – ok. **37,33 mln** (spadek o ok. 157 tys. w ciągu roku),
- **dzietność ok. 1,07** – jedna z najniższych w UE,
- **starzenie się społeczeństwa**: mediana wieku ok. 44 lata, rośnie udział osób 65+,
- prognozy GUS: dalszy spadek liczby ludności do ok. 30–31 mln w 2060 r.,
- skutki: rosnący **współczynnik obciążenia demograficznego**, presja na **system emerytalny** (ZUS), ochronę zdrowia i opiekę senioralną, braki kadrowe, wyludnianie się małych miast i wsi,
- częściowe łagodzenie: **imigracja** (Ukraina i inne kraje), aktywizacja zawodowa (wiek emerytalny, kobiety, seniorzy), automatyzacja, polityka prorodzinna (800+, żłobki).`);
T('Dywidenda demograficzna', 'Korzyść gospodarcza wynikająca z dużego udziału osób w wieku produkcyjnym w populacji.');
T('Starzenie się społeczeństwa', 'Wzrost udziału osób starszych (np. 65+) w populacji wskutek spadku dzietności i wydłużenia życia.');
T('Współczynnik obciążenia demograficznego', 'Liczba osób w wieku nieprodukcyjnym (dzieci i seniorów) przypadająca na 100 osób w wieku produkcyjnym.');
Q('Liczba ludności Polski spada nieprzerwanie od około:', ['1989 r.', '2004 r.', '2012 r.', '2022 r.'], 2, '');
Q('Korzyść gospodarcza z dużego udziału osób w wieku produkcyjnym to:', ['dywidenda demograficzna', 'echo niżu', 'deficyt demograficzny', 'depopulacja'], 0, '');
TF('Starzenie się społeczeństwa zwiększa obciążenie systemu emerytalnego.', true, '');

R('VII.10', 'charakteryzuje w ogólnym zarysie globalne tendencje demograficzne, wskazując, które kontynenty odnotowują w ciągu ostatnich 30 lat wzrost, a które – stagnację demograficzną', `
- Ludność świata przekroczyła **8 mld** w listopadzie 2022 r. (ONZ), obecnie ok. **8,2 mld** (1995 r. – ok. 5,7 mld).
- **Najszybszy wzrost: Afryka** – liczba ludności ok. **podwoiła się** w ciągu 30 lat (ok. 1,5 mld), wysoka dzietność (np. Niger, Czad, Somalia), bardzo młoda populacja; Nigeria wkrótce będzie jednym z najludniejszych państw świata.
- **Azja** – wzrost, ale zwalniający; **Indie** w 2023 r. wyprzedziły **Chiny** jako najludniejsze państwo; populacja Chin spada od 2022 r. (skutki polityki jednego dziecka), Japonia i Korea Płd. – depopulacja i rekordowo niska dzietność (Korea Płd. < 0,8).
- **Ameryka Łacińska** – wzrost wolniejszy, spadająca dzietność.
- **Ameryka Północna** i **Australia z Oceanią** – umiarkowany wzrost, głównie dzięki **imigracji**.
- **Europa – stagnacja**, a w części (Europa Środkowo-Wschodnia, Południowa) **spadek** ludności; utrzymanie liczby ludności Europy Zachodniej zależy od imigracji.

**Teoria przejścia demograficznego**: od wysokiej rozrodczości i umieralności, przez fazę szybkiego wzrostu (spadek umieralności), do niskiej rozrodczości i umieralności (stagnacja/spadek) – Europa jest w ostatniej fazie, Afryka w fazie szybkiego wzrostu.`);
T('Przejście demograficzne', 'Model zmian ludnościowych: od wysokiej rozrodczości i umieralności, przez szybki wzrost liczby ludności, do niskiej rozrodczości i umieralności.');
T('Depopulacja', 'Spadek liczby ludności danego obszaru.');
Q('Który kontynent odnotował w ostatnich 30 latach najszybszy wzrost liczby ludności?', ['Europa', 'Afryka', 'Ameryka Północna', 'Australia'], 1, '');
Q('Które państwo jest od 2023 r. najludniejsze na świecie?', ['Chiny', 'Indie', 'USA', 'Nigeria'], 1, '');
Q('Stagnacja, a nawet spadek liczby ludności, dotyczy przede wszystkim:', ['Afryki', 'Europy', 'Azji Południowej', 'Bliskiego Wschodu'], 1, '');
TF('Liczba ludności świata przekroczyła 8 mld w 2022 r.', true, '');

SEC('VIII', 'Polityka i kultura polityczna');

R('VIII.1', 'wyjaśnia, czym jest kultura polityczna', `
**Kultura polityczna** to ogół **wiedzy, wartości, postaw i zachowań** obywateli wobec polityki, państwa i władzy (np. zaufanie do instytucji, udział w wyborach, sposób prowadzenia sporu).

## Typologia G. Almonda i S. Verby („Kultura obywatelska”, 1963)
- **zaściankowa (parafialna)** – brak wiedzy i zainteresowania polityką, ludzie nie czują związku z państwem,
- **poddańcza** – obywatele znają decyzje władzy i się im podporządkowują, ale sami nie uczestniczą,
- **uczestnicząca** – obywatele są aktywni, znają swoje prawa, wpływają na decyzje.

**Kultura obywatelska** – mieszanka: przewaga postaw uczestniczących z elementami poddańczych i zaściankowych; sprzyja stabilnej demokracji.

## Elementy wysokiej kultury politycznej
wiedza o systemie politycznym, udział w wyborach, szacunek dla przeciwnika, rzeczowa debata, przestrzeganie reguł, tolerancja, kompromis, zaufanie do instytucji.`);
T('Kultura polityczna', 'Ogół wiedzy, wartości, postaw i zachowań obywateli wobec polityki, państwa i władzy.');
T('Kultura polityczna zaściankowa (parafialna)', 'Typ kultury politycznej (Almond, Verba): brak wiedzy o polityce i zainteresowania nią, brak poczucia związku z państwem.');
T('Kultura polityczna poddańcza', 'Typ kultury politycznej: obywatele znają decyzje władzy i podporządkowują się im, ale nie uczestniczą w polityce.');
T('Kultura polityczna uczestnicząca', 'Typ kultury politycznej: obywatele aktywnie uczestniczą w życiu politycznym i wpływają na decyzje.');
Q('Autorami typologii kultury politycznej (zaściankowa, poddańcza, uczestnicząca) są:', ['Almond i Verba', 'Friedrich i Brzeziński', 'Marks i Engels', 'Lipset i Rokkan'], 0, '');
Q('Obywatel zna decyzje władz i wykonuje je, ale nie głosuje i nie angażuje się. To kultura polityczna:', ['zaściankowa', 'poddańcza', 'uczestnicząca', 'obywatelska'], 1, '');
TF('Kultura obywatelska według Almonda i Verby to połączenie elementów różnych typów kultury politycznej z przewagą postaw uczestniczących.', true, '');

R('VIII.2', 'wyjaśnia, czym jest polityka i myśl polityczna', `
## Polityka – wybrane definicje
- **Arystoteles** – sztuka rządzenia państwem (polis) dla **dobra wspólnego**,
- **Max Weber** – dążenie do udziału we władzy lub wpływu na jej podział,
- **Harold Lasswell** – „kto, co, kiedy i jak dostaje”,
- **David Easton** – autorytatywny (wiążący) podział wartości w społeczeństwie,
- **Carl Schmitt** – sfera rozróżnienia „przyjaciel – wróg”.

Wymiary (z angielskiego): **polity** (ramy, instytucje), **politics** (walka o władzę), **policy** (polityki publiczne – konkretne działania, np. polityka zdrowotna).

## Myśl polityczna
**Myśl polityczna** to ogół poglądów i refleksji dotyczących władzy, państwa, prawa i stosunków społecznych.
- **doktryna polityczna** – spójny, uporządkowany system poglądów na państwo i władzę wraz z programem działania (np. liberalizm),
- **ideologia** – system idei i wartości grupy, uzasadniający jej dążenia i mobilizujący do działania,
- **program polityczny** – konkretne cele i sposoby ich realizacji przedstawiane przez partię.`);
T('Polityka', 'Działalność związana ze zdobywaniem, sprawowaniem i utrzymaniem władzy oraz podejmowaniem decyzji dotyczących całego społeczeństwa.');
T('Myśl polityczna', 'Ogół poglądów i refleksji dotyczących władzy, państwa, prawa i stosunków społecznych.');
T('Doktryna polityczna', 'Uporządkowany zespół poglądów na państwo, władzę i społeczeństwo wraz z wynikającym z nich programem działania.');
T('Ideologia', 'System idei i wartości charakterystyczny dla grupy społecznej, uzasadniający jej cele i działania.');
T('Polityka publiczna (policy)', 'Celowe działania władz publicznych w określonej dziedzinie, np. polityka zdrowotna, mieszkaniowa, klimatyczna.');
Q('Definicja polityki jako „kto, co, kiedy i jak dostaje” pochodzi od:', ['Maxa Webera', 'Harolda Lasswella', 'Carla Schmitta', 'Davida Eastona'], 1, '');
Q('Uporządkowany zespół poglądów na państwo i władzę wraz z programem działania to:', ['doktryna polityczna', 'socjotechnika', 'kultura polityczna', 'opinia publiczna'], 0, '');
TF('Według Arystotelesa celem polityki jest dobro wspólne.', true, '');

R('VIII.3', 'charakteryzuje główne współczesne kierunki myśli politycznej (konserwatyzm, liberalizm, nacjonalizm, socjalizm, chrześcijańską demokrację); wskazuje ich polski kontekst (najważniejsi twórcy, programy, oddziaływanie)', `
## Konserwatyzm
- **twórca**: **Edmund Burke** – „Rozważania o rewolucji we Francji” (1790), krytyka rewolucji,
- **idee**: szacunek dla **tradycji**, religii i **rodziny**, ewolucyjne (nie rewolucyjne) zmiany, hierarchia i autorytet, własność prywatna, prawo naturalne, sceptycyzm wobec abstrakcyjnych projektów,
- **polski kontekst**: **Stańczycy** (krakowscy konserwatyści: J. Szujski, S. Tarnowski, M. Bobrzyński), konserwatyści wileńscy (S. Cat-Mackiewicz), po 1989: m.in. Prawo i Sprawiedliwość (konserwatyzm narodowy), środowiska konserwatywno-liberalne.

## Liberalizm
- **twórcy**: **John Locke**, **Monteskiusz** (trójpodział władzy), **Adam Smith** („niewidzialna ręka rynku”), **John Stuart Mill** („O wolności”), w XX w. **F. Hayek**, **M. Friedman** (neoliberalizm), **J. Rawls** (socjalliberalizm),
- **idee**: **wolność jednostki**, prawa naturalne, równość wobec prawa, **wolny rynek**, własność prywatna, **państwo minimalne** („nocny stróż”), podział władzy, tolerancja, rozdział Kościoła od państwa,
- **polski kontekst**: pozytywiści (A. Świętochowski), po 1989: **Kongres Liberalno-Demokratyczny** (D. Tusk, J. K. Bielecki), **Unia Wolności** (T. Mazowiecki, B. Geremek, L. Balcerowicz – reforma gospodarcza), Platforma Obywatelska (pierwotnie), Nowoczesna; nurt **libertariański** – J. Korwin-Mikke, Nowa Nadzieja (S. Mentzen).

## Nacjonalizm
- **idee**: **naród jako najwyższa wartość**, interes narodowy ponad interesami jednostek i grup, jedność narodowa, „egoizm narodowy”, suwerenność, często niechęć do wpływów obcych,
- **polski kontekst**: **Roman Dmowski** – „**Myśli nowoczesnego Polaka**” (1903), **Narodowa Demokracja (endecja)**, Stronnictwo Narodowe, ONR; po 1989: Ruch Narodowy (K. Bosak), Konfederacja.

## Socjalizm
- **twórcy**: **Karol Marks i Fryderyk Engels** („Manifest komunistyczny”, 1848 – walka klas, rewolucja), **Eduard Bernstein** (rewizjonizm → **socjaldemokracja**: reformy w ramach demokracji),
- **idee**: **równość**, sprawiedliwość społeczna, interes pracowników, **państwo opiekuńcze**, uspołecznienie (lub kontrola) środków produkcji, prawa pracownicze, laickość,
- **polski kontekst**: **PPS** (1892; **B. Limanowski**, **I. Daszyński**, młody **J. Piłsudski**), SDKPiL (Róża Luksemburg); po 1989: SdRP i **SLD** (A. Kwaśniewski, L. Miller), **Nowa Lewica** (W. Czarzasty), **Razem** (A. Zandberg).

## Chrześcijańska demokracja
- **źródła**: **katolicka nauka społeczna** – encykliki **„Rerum novarum”** (Leon XIII, 1891), „Quadragesimo anno” (1931), personalizm,
- **idee**: **godność osoby**, **dobro wspólne**, **pomocniczość** i **solidarność**, rodzina, **społeczna gospodarka rynkowa** (K. Adenauer, L. Erhard – CDU), integracja europejska (R. Schuman, A. De Gasperi),
- **polski kontekst**: **Wojciech Korfanty** i Chrześcijańska Demokracja w II RP, **Stronnictwo Pracy** (1937), po 1989: ZChN, Porozumienie Centrum, wpływy w PiS i PSL; w Parlamencie Europejskim – **EPL** (Europejska Partia Ludowa).`);
T('Konserwatyzm', 'Doktryna ceniąca tradycję, religię, rodzinę, autorytet i ewolucyjne zmiany; jej twórcą jest Edmund Burke.');
T('Liberalizm', 'Doktryna stawiająca w centrum wolność jednostki, prawa naturalne, wolny rynek, własność prywatną i ograniczoną władzę państwa.');
T('Nacjonalizm', 'Doktryna uznająca naród za najwyższą wartość, a interes narodowy za nadrzędny cel polityki.');
T('Socjalizm', 'Doktryna dążąca do równości i sprawiedliwości społecznej, ochrony interesów pracowników i kontroli nad środkami produkcji.');
T('Socjaldemokracja', 'Umiarkowany nurt socjalizmu dążący do sprawiedliwości społecznej przez reformy w ramach demokracji i gospodarki rynkowej (E. Bernstein).');
T('Chrześcijańska demokracja (chadecja)', 'Kierunek polityczny oparty na katolickiej nauce społecznej: godność osoby, dobro wspólne, pomocniczość, solidarność, społeczna gospodarka rynkowa.');
T('Libertarianizm', 'Radykalny nurt liberalizmu postulujący maksymalne ograniczenie roli państwa (np. tylko obrona, sądy, policja) i pełną wolność gospodarczą.');
T('Państwo „nocny stróż”', 'Liberalna koncepcja państwa minimalnego, które ogranicza się do zapewnienia bezpieczeństwa, porządku i ochrony własności.');
T('Neoliberalizm', 'Nurt liberalizmu gospodarczego XX w. (Hayek, Friedman) postulujący deregulację, prywatyzację i ograniczenie interwencji państwa.');
T('Rerum novarum', 'Encyklika Leona XIII (1891) o kwestii robotniczej – początek katolickiej nauki społecznej i inspiracja chadecji.');
Q('„Myśli nowoczesnego Polaka” to dzieło:', ['Józefa Piłsudskiego', 'Romana Dmowskiego', 'Wojciecha Korfantego', 'Bolesława Limanowskiego'], 1, 'Dmowski – ideolog polskiego nacjonalizmu (endecji).');
Q('Twórcą konserwatyzmu jest:', ['John Locke', 'Edmund Burke', 'Adam Smith', 'Alexis de Tocqueville'], 1, '');
Q('Zasady pomocniczości i solidarności, społeczna gospodarka rynkowa i inspiracja encykliką „Rerum novarum” to cechy:', ['liberalizmu', 'chrześcijańskiej demokracji', 'nacjonalizmu', 'anarchizmu'], 1, '');
Q('Postulat państwa minimalnego („nocnego stróża”) jest typowy dla:', ['socjalizmu', 'liberalizmu', 'chadecji', 'nacjonalizmu'], 1, '');
Q('Polską Partię Socjalistyczną założono w:', ['1892 r.', '1918 r.', '1944 r.', '1990 r.'], 0, 'Zjazd paryski 1892 r.; Limanowski był jednym z twórców.');
Q('Krakowscy konserwatyści w Galicji to:', ['Stańczycy', 'endecy', 'piłsudczycy', 'ludowcy'], 0, '');
Q('Który polityk to symbol polskiej chadecji w II RP?', ['Wojciech Korfanty', 'Ignacy Daszyński', 'Wincenty Witos', 'Roman Dmowski'], 0, '');
TF('Socjaldemokracja dąży do zmian przez rewolucję i dyktaturę proletariatu.', false, 'To cecha komunizmu; socjaldemokracja wybiera reformy i demokrację.');
TF('Konserwatyści preferują zmiany ewolucyjne zamiast rewolucyjnych.', true, '');

R('VIII.4', 'wyjaśnia, na czym polega totalitaryzm i jakie są jego historyczne źródła; wskazuje różnice między totalitaryzmem a autorytaryzmem', `
**Totalitaryzm** to system, w którym państwo (partia, wódz) dąży do **całkowitej kontroli nad wszystkimi sferami życia** – polityką, gospodarką, kulturą, a nawet myślami i życiem prywatnym obywateli. Pojęcie pojawiło się we Włoszech w latach 20. (Mussolini: „państwo totalne”).

## Cechy (C. Friedrich i Z. Brzeziński – „syndrom totalitarny”)
1. **oficjalna ideologia** obejmująca wszystkie dziedziny życia,
2. **jedna masowa partia** z **wodzem** na czele,
3. **terror** policji politycznej,
4. **monopol na środki masowego przekazu** (propaganda, cenzura),
5. **monopol na siły zbrojne**,
6. **centralnie kierowana gospodarka**.

**Hannah Arendt** („Korzenie totalitaryzmu”, 1951) – istotą totalitaryzmu jest **terror** i **ideologia**, atomizacja społeczeństwa, obozy koncentracyjne.

## Historyczne źródła
skutki **I wojny światowej** (brutalizacja, kryzys wartości), rewolucja bolszewicka, **wielki kryzys gospodarczy** (1929), słabość młodych demokracji, **społeczeństwo masowe**, rozwój mediów masowych (radio, film), ideologie: marksizm-leninizm, nacjonalizm, rasizm i antysemityzm, darwinizm społeczny.

## Totalitaryzm a autorytaryzm (J. Linz)
| | **Totalitaryzm** | **Autorytaryzm** |
|---|---|---|
| Ideologia | rozbudowana, obowiązkowa | brak lub ogólna „mentalność” |
| Pluralizm | brak | **ograniczony** (np. Kościół, część organizacji) |
| Kontrola życia prywatnego | totalna | ograniczona – władza żąda posłuszeństwa, nie entuzjazmu |
| Mobilizacja | masowa (wiece, organizacje młodzieżowe) | niska – bierność społeczeństwa wystarcza |
| Terror | masowy | selektywny, wobec opozycji |
| Przykłady | ZSRS (Stalin), III Rzesza, Korea Płn. | Polska sanacyjna po 1926, Hiszpania Franco, Portugalia Salazara, Białoruś, Rosja |`);
T('Totalitaryzm', 'System władzy dążący do całkowitej kontroli państwa (partii, wodza) nad wszystkimi sferami życia społecznego i prywatnego, z użyciem ideologii, terroru i propagandy.');
T('Autorytaryzm', 'System niedemokratyczny z władzą skupioną w rękach wodza lub wąskiej elity, ograniczonym pluralizmem, bez rozbudowanej ideologii i totalnej kontroli życia prywatnego.');
T('Syndrom totalitarny', 'Zestaw sześciu cech totalitaryzmu wg C. Friedricha i Z. Brzezińskiego (ideologia, partia z wodzem, terror, monopol mediów, monopol sił zbrojnych, gospodarka centralnie kierowana).');
T('Kult jednostki', 'Propagandowe gloryfikowanie wodza jako nieomylnego i wszechwiedzącego (np. Stalin, Kim Ir Sen).');
Q('Autorami koncepcji „syndromu totalitarnego” są:', ['H. Arendt i K. Popper', 'C. Friedrich i Z. Brzeziński', 'J. Linz i A. Stepan', 'G. Almond i S. Verba'], 1, '');
Q('Ograniczony pluralizm i brak rozbudowanej ideologii to cechy:', ['totalitaryzmu', 'autorytaryzmu', 'demokracji liberalnej', 'teokracji'], 1, '');
Q('Dzieło „Korzenie totalitaryzmu” napisała:', ['Hannah Arendt', 'Simone Weil', 'Maria Ossowska', 'Ayn Rand'], 0, '');
TF('Polska po przewrocie majowym 1926 r. była państwem totalitarnym.', false, 'Rządy sanacji miały charakter autorytarny (zachowano m.in. partie opozycyjne i wolne wybory w ograniczonym zakresie).');
TF('Monopol na środki masowego przekazu jest cechą systemu totalitarnego.', true, '');

R('VIII.5', 'charakteryzuje system rządów totalitarnych, porównując najważniejsze cechy ustrojowe Związku Sowieckiego oraz III Rzeszy Niemieckiej', `
| Cecha | **ZSRS (stalinizm)** | **III Rzesza (nazizm)** |
|---|---|---|
| Ideologia | **marksizm-leninizm**: walka klas, dyktatura proletariatu, komunizm, internacjonalizm (formalnie) | **narodowy socjalizm**: rasizm, **antysemityzm**, „przestrzeń życiowa” (*Lebensraum*), wspólnota narodowa (*Volksgemeinschaft*) |
| Wróg | „wrogowie klasowi”: burżuazja, kułacy, „szkodnicy” | „rasy niższe”, Żydzi, komuniści, „aspołeczni” |
| Partia | WKP(b)/KPZR – partia „przewodnia” | **NSDAP** – jedyna partia (od 1933 r.) |
| Wódz | **Józef Stalin** – kult jednostki | **Adolf Hitler** – *Führer*, zasada wodzostwa (*Führerprinzip*) |
| Terror | **NKWD**, wielki terror 1937–1938, **Gułag** (system łagrów), wielki głód na Ukrainie (1932–1933) | **Gestapo**, **SS**, obozy koncentracyjne i zagłady, Holokaust, ustawy norymberskie (1935) |
| Gospodarka | pełna **nacjonalizacja**, **kolektywizacja** rolnictwa, **plany pięcioletnie** | własność prywatna zachowana, ale podporządkowana państwu; plan czteroletni, gospodarka zbrojeniowa |
| Fasada ustrojowa | konstytucja stalinowska (1936), Rada Najwyższa, formalna federacja republik | ustawa o pełnomocnictwach (1933) – Reichstag bez znaczenia, likwidacja landów |
| Propaganda | agitprop, socrealizm, Pionierzy, Komsomoł | J. Goebbels, Hitlerjugend, filmy L. Riefenstahl |

**Podobieństwa**: jedna partia i wódz, terror, obozy, propaganda, cenzura, militaryzacja, indoktrynacja młodzieży, podporządkowanie gospodarki państwu, pakt Ribbentrop–Mołotow (1939) i agresja na Polskę.`);
T('Gułag', 'System obozów pracy przymusowej w ZSRS, do których zsyłano miliony więźniów politycznych i kryminalnych.');
T('Kolektywizacja', 'Przymusowe łączenie gospodarstw chłopskich w kołchozy i sowchozy (ZSRS, lata 1929–1933).');
T('Führerprinzip (zasada wodzostwa)', 'Zasada nazistowska, według której wódz (Führer) ma nieograniczoną władzę i ponosi wyłączną odpowiedzialność.');
T('Ustawy norymberskie', 'Ustawy III Rzeszy z 1935 r. pozbawiające Żydów obywatelstwa Rzeszy i zakazujące małżeństw „mieszanych”.');
T('Wielki terror', 'Masowe represje w ZSRS w latach 1937–1938 (czystki), w których rozstrzelano ok. 700 tys. osób.');
Q('Która cecha była charakterystyczna dla III Rzeszy, a nie dla ZSRS?', ['kult wodza', 'rasizm i antysemityzm jako podstawa ideologii', 'jedna partia', 'terror policji politycznej'], 1, '');
Q('Pełna nacjonalizacja i kolektywizacja rolnictwa to cechy gospodarki:', ['III Rzeszy', 'ZSRS', 'obu w tym samym stopniu', 'żadnego z nich'], 1, 'W III Rzeszy zachowano własność prywatną, choć podporządkowaną państwu.');
Q('Policją polityczną w ZSRS w czasach Stalina było:', ['Gestapo', 'NKWD', 'Stasi', 'SA'], 1, '');
TF('Zarówno ZSRS, jak i III Rzesza stosowały system obozów koncentracyjnych.', true, '');

R('VIII.6', 'wyjaśnia pojęcie faszyzmu i charakteryzuje jego różne konteksty znaczeniowe', `
Nazwa od łac. *fasces* – **rózgi liktorskie** z toporem, symbol władzy w starożytnym Rzymie.

## 1. Znaczenie wąskie (historyczne)
Ruch i system rządów **Benito Mussoliniego we Włoszech (1922–1943/45)**: Narodowa Partia Faszystowska, „marsz na Rzym” (1922), **„czarne koszule”**, kult wodza (**Duce**), **korporacjonizm** (zastąpienie walki klas korporacjami pracodawców i pracowników), skrajny **etatyzm** – „Wszystko w państwie, nic poza państwem, nic przeciwko państwu”, imperializm (agresja na Etiopię), nacjonalizm, przemoc jako metoda polityki, antykomunizm, antyliberalizm.

## 2. Znaczenie szerokie (rodzajowe)
Rodzina skrajnie prawicowych ruchów autorytarnych i totalitarnych w Europie międzywojennej: **nazizm** (III Rzesza), Falanga (Hiszpania), Żelazna Gwardia (Rumunia), ustasze (Chorwacja), strzałokrzyżowcy (Węgry), Akcja Francuska. Wspólne: nacjonalizm, kult wodza, antydemokratyzm, antykomunizm, mobilizacja mas, militaryzm.

## 3. Znaczenie propagandowe / potoczne
- w **propagandzie komunistycznej** „faszystami” nazywano wszystkich przeciwników (także socjaldemokratów, AK – „faszystowskie bandy”); NRD nazywała mur berliński „antyfaszystowskim wałem ochronnym”,
- dziś – **inwektywa** polityczna wobec przeciwników (nadużywana, co rozmywa znaczenie),
- **neofaszyzm** – współczesne ruchy odwołujące się do faszyzmu.

Propagowanie faszystowskiego lub innego totalitarnego ustroju jest w Polsce **przestępstwem** (art. 256 Kodeksu karnego); Konstytucja (art. 13) zakazuje partii odwołujących się do totalitarnych metod nazizmu, faszyzmu i komunizmu.`);
T('Faszyzm', 'W znaczeniu wąskim: ruch i system rządów Mussoliniego we Włoszech (1922–1943); szerzej: skrajnie prawicowe, nacjonalistyczne ruchy autorytarne i totalitarne XX w.');
T('Korporacjonizm', 'Koncepcja (faszyzm włoski) organizowania gospodarki w korporacje zrzeszające pracodawców i pracowników danej branży pod kontrolą państwa, zamiast walki klas.');
T('Etatyzm', 'Postawa i polityka przyznająca państwu dominującą rolę w życiu społecznym i gospodarczym.');
T('Fasces', 'Rózgi liktorskie z toporem – symbol władzy w starożytnym Rzymie, od którego pochodzi nazwa faszyzmu.');
Q('Słowo „faszyzm” pochodzi od łacińskiego słowa oznaczającego:', ['wodza', 'rózgi liktorskie', 'naród', 'czarną koszulę'], 1, '');
Q('„Wszystko w państwie, nic poza państwem, nic przeciwko państwu” – to hasło:', ['Hitlera', 'Mussoliniego', 'Stalina', 'Franco'], 1, '');
Q('Który artykuł Konstytucji RP zakazuje istnienia partii odwołujących się do totalitarnych metod nazizmu, faszyzmu i komunizmu?', ['art. 11', 'art. 13', 'art. 31', 'art. 58'], 1, '');
TF('W propagandzie PRL określenie „faszyści” stosowano także wobec żołnierzy podziemia niepodległościowego.', true, '');

R('VIII.7', 'analizuje zjawisko populizmu obecne we współczesnej polityce i jego konsekwencje', `
**Populizm** (wg C. Muddego) to „cienka” ideologia, która dzieli społeczeństwo na dwie przeciwstawne grupy: **„czysty lud”** i **„skorumpowane elity”**, a politykę uznaje za wyraz **woli ludu**.

## Cechy
- **antyelitaryzm** i antysystemowość („my, zwykli ludzie – oni, establishment”),
- **antypluralizm** – tylko populista reprezentuje „prawdziwy lud”,
- **proste odpowiedzi** na złożone problemy, obietnice bez pokrycia finansowego,
- odwoływanie się do **emocji** (strach, gniew), język konfrontacji, teorie spiskowe,
- **charyzmatyczny lider** i bezpośredni kontakt z wyborcami (media społecznościowe),
- niechęć do instytucji ograniczających władzę większości (sądy konstytucyjne, niezależne media, NGO).

## Odmiany
- **prawicowy** – lud definiowany narodowo/kulturowo, sprzeciw wobec imigracji, „elit liberalnych” (np. Fidesz na Węgrzech, Zjednoczenie Narodowe we Francji, AfD w Niemczech),
- **lewicowy** – lud jako biedni wobec bogatych, krytyka korporacji (np. SYRIZA w Grecji, Podemos w Hiszpanii, chavizm w Wenezueli).

## Konsekwencje
- **negatywne**: polaryzacja, spadek jakości debaty, osłabianie trójpodziału władzy i niezależnych instytucji, rozrost wydatków i długu, dezinformacja,
- **możliwe pozytywne**: zwrócenie uwagi na zaniedbane problemy i grupy, mobilizacja wyborców, presja na odnowę elit.`);
T('Populizm', 'Strategia lub „cienka” ideologia przeciwstawiająca „czysty lud” „skorumpowanym elitom” i odwołująca się do prostych rozwiązań i emocji.');
T('Polaryzacja polityczna', 'Narastanie podziałów i wrogości między przeciwnymi obozami politycznymi, przy zanikaniu centrum i kompromisu.');
T('Antyelitaryzm', 'Postawa niechęci i nieufności wobec elit politycznych, gospodarczych i intelektualnych.');
Q('Przeciwstawienie „czystego ludu” „skorumpowanym elitom” to istota:', ['technokracji', 'populizmu', 'liberalizmu', 'monarchizmu'], 1, '');
Q('Która cecha NIE jest typowa dla populizmu?', ['antyelitaryzm', 'proste rozwiązania złożonych problemów', 'akceptacja niezależnych instytucji kontrolnych', 'odwoływanie się do emocji'], 2, '');
TF('Populizm może mieć zarówno prawicową, jak i lewicową odmianę.', true, '');

R('VIII.8', 'przedstawia cechy charakterystyczne państwa demokratycznego na przykładzie III RP i umieszcza je na tle polskiego dziedzictwa kultury politycznej', `
## Cechy państwa demokratycznego w Konstytucji RP
- **zasada suwerenności narodu** – władza zwierzchnia należy do Narodu (**art. 4**), sprawowana przez przedstawicieli lub bezpośrednio,
- **demokratyczne państwo prawne** i sprawiedliwość społeczna (**art. 2**), **legalizm** – organy władzy działają na podstawie i w granicach prawa (**art. 7**),
- **trójpodział i równowaga władz** (**art. 10**): ustawodawcza (Sejm i Senat), wykonawcza (Prezydent i Rada Ministrów), sądownicza (sądy i trybunały),
- **pluralizm polityczny** (**art. 11**) i wolność zrzeszania się (**art. 12**),
- **wolne wybory** – pięcioprzymiotnikowe do Sejmu,
- **ochrona praw i wolności** (rozdział II), godność człowieka,
- **decentralizacja** i **samorząd terytorialny** (**art. 15–16**),
- **wolność mediów** (art. 14), **cywilna kontrola nad armią** i jej neutralność polityczna (art. 26),
- **rządy większości z poszanowaniem praw mniejszości**.

## Polskie dziedzictwo kultury politycznej
- **pozytywne**: **demokracja szlachecka** (sejmy, sejmiki, wolna elekcja), **neminem captivabimus** (1430/1433), **nihil novi** (1505), **konfederacja warszawska** (1573 – tolerancja religijna), **artykuły henrykowskie** (1573), **Konstytucja 3 maja** (1791 – pierwsza w Europie, trójpodział władzy), tradycja walk o wolność, **konstytucja marcowa** (1921), Polskie Państwo Podziemne, **„Solidarność”** i pokojowa zmiana ustroju (**Okrągły Stół** 1989),
- **negatywne**: **liberum veto** i anarchia szlachecka, prywata magnatów, autorytaryzm sanacji, doświadczenie PRL (nieufność wobec państwa).`);
T('Zasada suwerenności narodu', 'Zasada, że władza zwierzchnia w państwie należy do Narodu (art. 4 Konstytucji RP).');
T('Trójpodział władzy', 'Zasada podziału władzy na ustawodawczą, wykonawczą i sądowniczą, które się równoważą i kontrolują (Monteskiusz; art. 10 Konstytucji RP).');
T('Pluralizm polityczny', 'Swoboda tworzenia i działania partii politycznych oraz rywalizacji różnych programów i poglądów (art. 11 Konstytucji RP).');
T('Zasada legalizmu', 'Organy władzy publicznej działają na podstawie i w granicach prawa (art. 7 Konstytucji RP).');
T('Liberum veto', 'Zasada w sejmie I RP pozwalająca jednemu posłowi zerwać sejm i unieważnić jego uchwały; symbol anarchii szlacheckiej.');
T('Nihil novi', 'Konstytucja sejmu radomskiego z 1505 r.: nic nowego o nas bez nas – król nie mógł stanowić praw bez zgody senatu i izby poselskiej.');
T('Neminem captivabimus', 'Przywilej (1430/1433) gwarantujący szlachcie nietykalność osobistą bez wyroku sądu.');
Q('Zasada trójpodziału władzy zapisana jest w artykule Konstytucji RP:', ['art. 4', 'art. 7', 'art. 10', 'art. 11'], 2, '');
Q('Zasada „władza zwierzchnia należy do Narodu” to:', ['zasada legalizmu', 'zasada suwerenności narodu', 'zasada pluralizmu', 'zasada pomocniczości'], 1, 'Art. 4 Konstytucji RP.');
Q('Konfederacja warszawska z 1573 r. dotyczyła:', ['tolerancji religijnej', 'wolnej elekcji', 'nietykalności osobistej', 'zniesienia pańszczyzny'], 0, '');
Q('Który element dziedzictwa I RP jest zwykle oceniany negatywnie?', ['nihil novi', 'Konstytucja 3 maja', 'liberum veto', 'konfederacja warszawska'], 2, '');
TF('Zasada legalizmu oznacza, że organy władzy działają na podstawie i w granicach prawa.', true, 'Art. 7 Konstytucji RP.');

R('VIII.9', 'charakteryzuje rolę kultury jako spoiwa wspólnoty politycznej; wymienia i charakteryzuje wybranych polskich autorów teorii dotyczących zależności kultury, życia społecznego i polityki', `
Kultura (język, literatura, symbole, pamięć historyczna, obyczaje, religia) **łączy członków wspólnoty politycznej**, nadaje jej tożsamość i ciągłość. W Polsce szczególnie ważna w okresie **zaborów** (kultura zastępowała państwo – „Pan Tadeusz”, Matejko, Chopin) i w **PRL** (kultura niezależna, drugi obieg).

## Polscy autorzy
- **Ludwik Krzywicki** (1859–1941) – socjolog i ekonomista związany z marksizmem; badał ustroje społeczno-gospodarcze ludów pierwotnych („**Ustroje społeczno-gospodarcze w okresie dzikości i barbarzyństwa**”) i wpływ warunków materialnych na kulturę; badania nad wsią i robotnikami, współtwórca Uniwersytetu Latającego.
- **Feliks Koneczny** (1862–1949) – historyk, twórca **teorii cywilizacji** („**O wielości cywilizacji**”, 1935): cywilizacja to metoda ustroju życia zbiorowego; wyróżnił m.in. cywilizację **łacińską** (personalizm, prawo oparte na etyce), **bizantyńską**, **turańską**, żydowską, bramińską, chińską, arabską; tezy: „**nie można być cywilizowanym na dwa sposoby**”, mieszanie cywilizacji prowadzi do kryzysu.
- **Florian Znaniecki** (1882–1958) – twórca polskiej socjologii, założyciel Instytutu Socjologicznego w Poznaniu; z W. I. Thomasem napisał „**Chłop polski w Europie i Ameryce**” (1918–1920) – badanie emigrantów z użyciem listów i pamiętników; **współczynnik humanistyczny** – zjawiska społeczne trzeba badać z perspektywy uczestników.
- **Stanisław Ossowski** (1897–1963) – socjolog; „**Struktura klasowa w społecznej świadomości**” (1957), „**O ojczyźnie i narodzie**” – rozróżnienie **ojczyzny prywatnej** (miejsce urodzenia, bliskie otoczenie) i **ojczyzny ideologicznej** (wyobrażona wspólnota narodu).
- **Maria Ossowska** (1896–1974) – etyk i socjolog moralności; „**Ethos rycerski i jego odmiany**”, „**Moralność mieszczańska**”, „Normy moralne”.
- **Józef Chałasiński** (1904–1979) – uczeń Znanieckiego; „**Młode pokolenie chłopów**” – badania na podstawie pamiętników, **awans społeczny chłopów** i rola inteligencji, kultura ludowa a narodowa.`);
T('Teoria cywilizacji Konecznego', 'Koncepcja F. Konecznego: cywilizacja to metoda ustroju życia zbiorowego; istnieje wiele cywilizacji (łacińska, bizantyńska, turańska i inne), których nie można łączyć bez szkody.');
T('Współczynnik humanistyczny', 'Postulat F. Znanieckiego: zjawiska społeczne należy badać z uwzględnieniem znaczeń, jakie nadają im uczestnicy.');
T('Ojczyzna prywatna i ideologiczna', 'Rozróżnienie S. Ossowskiego: ojczyzna prywatna – bliskie miejsce życia; ideologiczna – wyobrażona ojczyzna całego narodu.');
Q('„O wielości cywilizacji” to dzieło:', ['Floriana Znanieckiego', 'Feliksa Konecznego', 'Ludwika Krzywickiego', 'Józefa Chałasińskiego'], 1, '');
Q('Współautorem „Chłopa polskiego w Europie i Ameryce” był:', ['Florian Znaniecki', 'Stanisław Ossowski', 'Józef Chałasiński', 'Maria Ossowska'], 0, 'Napisał go z W. I. Thomasem.');
Q('Rozróżnienie ojczyzny prywatnej i ideologicznej wprowadził:', ['Stanisław Ossowski', 'Feliks Koneczny', 'Ludwik Krzywicki', 'Roman Dmowski'], 0, '');
Q('„Ethos rycerski i jego odmiany” napisała:', ['Maria Ossowska', 'Hannah Arendt', 'Maria Dąbrowska', 'Barbara Szacka'], 0, '');
Q('Badania pamiętników młodych chłopów („Młode pokolenie chłopów”) prowadził:', ['Józef Chałasiński', 'Ludwik Krzywicki', 'Feliks Koneczny', 'Stanisław Ossowski'], 0, '');
TF('Według Konecznego można bez szkody łączyć różne cywilizacje w jednym państwie.', false, 'Koneczny twierdził: „nie można być cywilizowanym na dwa sposoby”.');

R('VIII.10', 'analizuje – z wykorzystaniem wyników badań opinii publicznej – postawy społeczeństwa polskiego wobec instytucji publicznych i polityków', `
## Jak czytać sondaż?
Zwróć uwagę na: **ośrodek** (CBOS, IBRiS, Opinia24, United Surveys, OGB), **termin**, **liczebność i dobór próby** (losowa, reprezentatywna), **metodę** (CAPI – wywiad osobisty, CATI – telefoniczny, CAWI – internetowy), **dokładne brzmienie pytania**, **błąd statystyczny** (przy ok. 1000 osób ±3 pkt proc.).

## Zaufanie do instytucji – CBOS, luty 2026 (ufa / nie ufa, %)
- **wojsko 83 / 10**, **policja 71 / 21**, **NATO 70 / 17**, **władze lokalne 69 / 22**,
- urzędnicy 60 / 30, **Rzecznik Praw Obywatelskich 58 / 16**, **Unia Europejska 48 / 43**,
- **prezydent 46 / 47**, sądy 37 / 51, **Sejm i Senat 32 / 59**, **rząd 32 / 61**, media 27 / 59,
- **Trybunał Konstytucyjny 21 / 61**, **partie polityczne 19 / 70**.

**Wnioski**: najwyżej oceniane są instytucje bezpieczeństwa i samorząd (bliskie obywatelom), najniżej – instytucje „polityczne” (partie, parlament, rząd, TK). W porównaniu z 2024 r. zaufanie spadło do większości instytucji (rząd i NATO –11 pkt, Sejm i Senat –9), wzrosło do prezydenta (+6).

## Inne wskaźniki (CBOS 2026)
- oceny działalności (wrzesień 2026): **Sejm** – 30% dobrze / 57% źle, **Senat** 34% / 42%,
- ranking zaufania do polityków (wrzesień 2026): na czele **prezydent Karol Nawrocki** (ok. 53% zaufania),
- **zaufanie społeczne**: ok. 3/4 Polaków uważa, że wobec innych trzeba być ostrożnym.

Typowe zjawiska: **nieufność wobec polityków**, niski prestiż zawodu posła, polaryzacja – oceny instytucji silnie zależą od sympatii partyjnych.`);
T('Sondaż (badanie opinii publicznej)', 'Badanie poglądów reprezentatywnej próby społeczeństwa za pomocą ankiety lub wywiadu.');
T('Próba reprezentatywna', 'Grupa badanych dobrana tak, by odzwierciedlała strukturę całej populacji (wiek, płeć, miejsce zamieszkania itd.).');
T('Błąd statystyczny (sondażu)', 'Możliwa różnica między wynikiem uzyskanym w próbie a rzeczywistym rozkładem opinii w populacji (przy ok. 1000 badanych ok. ±3 pkt proc.).');
T('CBOS', 'Centrum Badania Opinii Społecznej – jeden z najstarszych ośrodków badań opinii publicznej w Polsce (od 1982 r.).');
Q('Która instytucja cieszyła się w badaniu CBOS (luty 2026) największym zaufaniem Polaków?', ['Sejm i Senat', 'wojsko', 'Trybunał Konstytucyjny', 'partie polityczne'], 1, 'Wojsko – 83% zaufania.');
Q('Najmniejszym zaufaniem (CBOS, luty 2026) cieszyły się:', ['władze lokalne', 'partie polityczne', 'policja', 'Rzecznik Praw Obywatelskich'], 1, 'Partie – 19% zaufania, 70% nieufności.');
Q('Sondaż przeprowadzany przez telefon to metoda:', ['CAPI', 'CATI', 'CAWI', 'PAPI'], 1, 'CATI – Computer Assisted Telephone Interview.');
TF('Według CBOS (luty 2026) więcej Polaków ufa władzom lokalnym niż rządowi.', true, '69% wobec 32%.');
TF('Wyniki sondażu nie zależą od sposobu sformułowania pytania.', false, 'Brzmienie pytania może istotnie wpłynąć na odpowiedzi.');

SEC('IX', 'Komunikowanie społeczne');

R('IX.1', 'wyjaśnia, na czym polega komunikacja społeczna', `
**Komunikacja społeczna** to proces **przekazywania informacji, znaczeń i emocji** między ludźmi (jednostkami, grupami, instytucjami), który pozwala im współdziałać i tworzyć wspólnotę.

## Elementy procesu
**nadawca → komunikat (zakodowany) → kanał → odbiorca (dekoduje) → sprzężenie zwrotne**, w określonym **kontekście**; zakłócenia to **szumy**.

**Model H. Lasswella**: *Kto mówi? Co? Jakim kanałem? Do kogo? Z jakim skutkiem?*

## Rodzaje
- **werbalna** (słowa) i **niewerbalna** (mowa ciała, mimika, gesty, ton głosu, wygląd, dystans),
- **interpersonalna** (dwie osoby), **grupowa**, **publiczna** (np. przemówienie), **masowa** (media: jeden nadawca – wielu anonimowych odbiorców), **zapośredniczona** (przez technologię).

Funkcje: informacyjna, perswazyjna, ekspresyjna, integracyjna, kontrolna.`);
T('Komunikacja społeczna', 'Proces przekazywania informacji, znaczeń i emocji między ludźmi i grupami, umożliwiający współdziałanie.');
T('Komunikacja niewerbalna', 'Przekazywanie informacji bez słów – za pomocą mimiki, gestów, postawy ciała, tonu głosu, dystansu.');
T('Komunikowanie masowe', 'Przekaz kierowany przez instytucję medialną do licznej, zróżnicowanej i anonimowej publiczności.');
T('Sprzężenie zwrotne (feedback)', 'Reakcja odbiorcy na komunikat, która trafia z powrotem do nadawcy.');
Q('Model „Kto mówi? Co? Jakim kanałem? Do kogo? Z jakim skutkiem?” stworzył:', ['Harold Lasswell', 'Marshall McLuhan', 'Joseph Nye', 'Max Weber'], 0, '');
Q('Ton głosu i gestykulacja to elementy komunikacji:', ['werbalnej', 'niewerbalnej', 'masowej', 'pisemnej'], 1, '');
TF('Sprzężenie zwrotne to reakcja odbiorcy, która wraca do nadawcy.', true, '');

R('IX.2', 'charakteryzuje rolę mediów i zmiany zachodzące we współczesnym krajobrazie medialnym (rola internetu oraz cyfryzacji)', `
## Funkcje mediów
informacyjna, **kontrolna** (*watchdog* – „**czwarta władza**”, patrzenie władzy na ręce), opiniotwórcza, edukacyjna, rozrywkowa, integracyjna, reklamowa (komercyjna), kulturotwórcza, mobilizacyjna.

## Zmiany w erze internetu i cyfryzacji
- **media społecznościowe** (Facebook, X, Instagram, TikTok, YouTube) jako główne źródło informacji dla młodych,
- każdy może być nadawcą – **dziennikarstwo obywatelskie**, influencerzy,
- **algorytmy** dobierają treści → **bańki informacyjne** (*filter bubble*, E. Pariser) i **komory echa**,
- szybkość, skrótowość, **clickbait**, spadek nakładów prasy drukowanej, kryzys modelu biznesowego mediów,
- **dezinformacja i fake newsy**, **deepfake**, treści generowane przez **sztuczną inteligencję**, trolle i boty (operacje wpływu),
- **konwergencja mediów** (łączenie telewizji, radia, prasy w internecie), streaming, podcasty,
- **cyfrowe wykluczenie** i uzależnienie od internetu,
- regulacje: unijny **Akt o usługach cyfrowych (DSA)**, ochrona danych (**RODO**).

## Media w Polsce
**KRRiT** (Krajowa Rada Radiofonii i Telewizji – art. 213–215 Konstytucji) stoi na straży wolności słowa, prawa do informacji i interesu publicznego w radiofonii i telewizji. Media publiczne (TVP, Polskie Radio) i komercyjne.`);
T('Czwarta władza', 'Określenie mediów jako siły kontrolującej trzy władze (ustawodawczą, wykonawczą, sądowniczą) i wpływającej na opinię publiczną.');
T('Bańka informacyjna (filter bubble)', 'Sytuacja, w której algorytmy podsuwają użytkownikowi tylko treści zgodne z jego poglądami i zainteresowaniami (E. Pariser).');
T('Komora echa', 'Zamknięte środowisko, w którym ludzie słyszą tylko opinie potwierdzające ich przekonania, co wzmacnia te przekonania.');
T('Fake news', 'Fałszywa lub zmanipulowana informacja podawana jako prawdziwa wiadomość, często w celu wprowadzenia w błąd.');
T('Deepfake', 'Realistyczne, fałszywe nagranie wideo lub audio wygenerowane za pomocą sztucznej inteligencji.');
T('Dezinformacja', 'Celowe rozpowszechnianie fałszywych lub wprowadzających w błąd informacji w celu osiągnięcia korzyści (politycznych, finansowych).');
T('KRRiT', 'Krajowa Rada Radiofonii i Telewizji – konstytucyjny organ stojący na straży wolności słowa i interesu publicznego w radiu i telewizji (art. 213–215).');
T('Akt o usługach cyfrowych (DSA)', 'Rozporządzenie UE nakładające na platformy internetowe obowiązki m.in. w zakresie usuwania nielegalnych treści i przejrzystości algorytmów.');
Q('Kontrolowanie władzy przez media to funkcja:', ['rozrywkowa', 'kontrolna (watchdog)', 'reklamowa', 'integracyjna'], 1, '');
Q('Zjawisko, w którym algorytm pokazuje nam tylko treści zgodne z naszymi poglądami, to:', ['konwergencja', 'bańka informacyjna', 'agenda setting', 'clickbait'], 1, '');
Q('Konstytucyjnym organem stojącym na straży wolności słowa w radiu i telewizji jest:', ['RPO', 'KRRiT', 'NIK', 'UKE'], 1, '');
TF('Deepfake to realistyczne fałszywe nagranie stworzone przez sztuczną inteligencję.', true, '');

R('IX.3', 'wyjaśnia pojęcia socjotechniki, propagandy i marketingu politycznego; wskazuje różnice między tymi pojęciami', `
## Socjotechnika (inżynieria społeczna)
**Zbiór metod i technik wpływania na postawy i zachowania** ludzi i grup. Może służyć dobrym celom (kampanie społeczne, np. zapinanie pasów) lub manipulacji. Przykładowe techniki (R. Cialdini – reguły wpływu: **wzajemność, zaangażowanie i konsekwencja, społeczny dowód słuszności, lubienie, autorytet, niedostępność**):
- **„stopa w drzwiach”** – najpierw mała prośba, potem duża,
- **„drzwiami w twarz”** – najpierw wygórowana prośba, potem właściwa, mniejsza,
- **„niska piłka”** – ujawnienie dodatkowych kosztów po podjęciu decyzji.

## Propaganda
**Celowe, systematyczne oddziaływanie na poglądy i zachowania** w interesie nadawcy, zwykle **jednostronne**, odwołujące się do emocji, często z użyciem manipulacji i nieprawdy. W systemach totalitarnych – **monopol** propagandy. Techniki: **etykietowanie (przezwiska)**, **błyszczące ogólniki**, **przeniesienie** (symbole), **świadectwo** (autorytet), **zwykli ludzie**, **układanie kart** (selekcja faktów), **efekt modowy** (*bandwagon* – „wszyscy już są z nami”), **kozioł ofiarny**, **powtarzanie**.

## Marketing polityczny
**Zastosowanie metod marketingu** do zdobywania poparcia: badanie elektoratu i **segmentacja**, kreowanie **wizerunku** kandydata, spoty, debaty, **mikrotargetowanie** w mediach społecznościowych, spin doctorzy. Działa **jawnie** w warunkach **konkurencji** (pluralizm), zgodnie z prawem (np. finansowanie kampanii).

## Różnice
- **socjotechnika** – najszersze pojęcie: same **narzędzia** wpływu, neutralne aksjologicznie,
- **propaganda** – jednostronny przekaz ideologiczny, często manipulacyjny, mogący opierać się na monopolu informacyjnym,
- **marketing polityczny** – profesjonalna kampania w demokratycznej rywalizacji, w której odbiorca ma wybór.`);
T('Socjotechnika', 'Zbiór metod i technik celowego wpływania na postawy i zachowania ludzi i grup społecznych.');
T('Propaganda', 'Celowe, systematyczne i zwykle jednostronne oddziaływanie na poglądy i zachowania ludzi w interesie nadawcy, często z użyciem manipulacji.');
T('Marketing polityczny', 'Wykorzystanie metod marketingu (badania, segmentacja, kreowanie wizerunku, reklama) w rywalizacji o poparcie polityczne.');
T('Technika „stopa w drzwiach”', 'Technika wpływu: spełnienie małej prośby zwiększa szansę na spełnienie późniejszej, większej prośby.');
T('Technika „drzwiami w twarz”', 'Technika wpływu: po odrzuceniu wygórowanej prośby ludzie chętniej spełniają mniejszą (właściwą) prośbę.');
T('Efekt modowy (bandwagon)', 'Technika propagandowa: przekonywanie, że „wszyscy” już popierają daną opcję, więc warto do nich dołączyć.');
T('Mikrotargetowanie', 'Kierowanie spersonalizowanych przekazów politycznych do wąskich grup wyborców na podstawie danych o nich (np. w mediach społecznościowych).');
T('Spin doctor', 'Specjalista od wizerunku i komunikacji politycznej, który nadaje wydarzeniom korzystną dla polityka interpretację.');
Q('Akwizytor prosi najpierw o podpis pod petycją, a tydzień później o datek. Zastosował technikę:', ['drzwiami w twarz', 'stopa w drzwiach', 'niska piłka', 'kozioł ofiarny'], 1, '');
Q('Hasło „Już milion Polaków jest z nami – dołącz!” to technika:', ['efektu modowego (bandwagon)', 'etykietowania', 'przeniesienia', 'układania kart'], 0, '');
Q('Co najbardziej odróżnia marketing polityczny od propagandy totalitarnej?', ['użycie mediów', 'działanie w warunkach pluralizmu i konkurencji', 'odwoływanie się do emocji', 'obecność lidera'], 1, '');
Q('Przedstawianie wyłącznie faktów korzystnych dla swojej strony to technika:', ['układania kart', 'świadectwa', 'zwykłych ludzi', 'powtarzania'], 0, '');
TF('Socjotechnika zawsze służy manipulacji.', false, 'Może służyć także pozytywnym celom, np. kampaniom społecznym.');

R('IX.4', 'wyjaśnia pojęcie dyfamacji; podaje przykład oddziaływania propagandowego o charakterze zniesławiającym; charakteryzuje sposoby walki z dyfamacją', `
**Dyfamacja** (zniesławienie) to rozpowszechnianie nieprawdziwych lub krzywdzących informacji o osobie, grupie, instytucji lub **państwie i narodzie**, które mogą je **poniżyć w opinii publicznej** lub narazić na utratę zaufania.

W polskim prawie: **zniesławienie – art. 212 Kodeksu karnego** (pomówienie o postępowanie lub właściwości mogące poniżyć w opinii publicznej; surowiej za pomocą środków masowego komunikowania), **znieważenie – art. 216 k.k.** Ochrona cywilna – **dobra osobiste** (art. 23–24 Kodeksu cywilnego: cześć, dobre imię).

## Przykłady propagandy zniesławiającej
- określenie **„polskie obozy śmierci”** (o niemieckich obozach w okupowanej Polsce) – przypisywanie Polsce odpowiedzialności za zbrodnie III Rzeszy,
- **rosyjska dezinformacja** obwiniająca Polskę o wybuch II wojny światowej (wypowiedzi W. Putina z 2019 r.) czy przedstawiająca Polskę jako agresora,
- kampanie dezinformacyjne wobec Polski podczas kryzysu na granicy z Białorusią (2021) i po 2022 r.

## Sposoby walki z dyfamacją
- **sprostowanie** w mediach (prawo prasowe), **powództwo cywilne** o ochronę dóbr osobistych (przeprosiny, zadośćuczynienie), **prywatny akt oskarżenia** z art. 212 k.k.,
- działania **dyplomatyczne** (interwencje ambasad, noty protestacyjne),
- **dyplomacja historyczna i edukacja** – IPN, Instytut Pileckiego, publikacje, wystawy,
- **fact-checking** (np. Demagog, Konkret24), monitorowanie dezinformacji (NASK),
- współpraca z platformami internetowymi (usuwanie fałszywych treści, DSA),
- w mediach – zasady etyki dziennikarskiej, Rada Etyki Mediów.`);
T('Dyfamacja (zniesławienie)', 'Rozpowszechnianie nieprawdziwych lub krzywdzących informacji o osobie, grupie, instytucji lub państwie, mogących je poniżyć w opinii publicznej.');
T('Zniesławienie (art. 212 k.k.)', 'Przestępstwo polegające na pomówieniu innej osoby, grupy lub instytucji o postępowanie lub właściwości mogące poniżyć ją w opinii publicznej.');
T('Sprostowanie prasowe', 'Rzeczowa odpowiedź dotycząca nieprawdziwej lub nieścisłej informacji, którą redakcja ma obowiązek opublikować.');
T('Fact-checking', 'Weryfikowanie prawdziwości informacji i wypowiedzi publicznych przez dziennikarzy lub organizacje.');
Q('Zniesławienie jest przestępstwem z artykułu Kodeksu karnego:', ['148', '212', '256', '286'], 1, '');
Q('Określenie „polskie obozy śmierci” jest przykładem:', ['soft power', 'dyfamacji wobec Polski', 'marketingu politycznego', 'cenzury'], 1, 'Obozy były niemieckie, założone przez III Rzeszę w okupowanej Polsce.');
Q('Który sposób walki z dyfamacją ma charakter prawnocywilny?', ['nota dyplomatyczna', 'pozew o ochronę dóbr osobistych', 'kampania edukacyjna', 'fact-checking'], 1, '');
TF('Dyfamacja może dotyczyć nie tylko osób, ale także państw i narodów.', true, '');

R('IX.5', 'wyjaśnia pojęcie soft power i charakteryzuje znaczenie wizerunku państwa w polityce międzynarodowej', `
**Soft power** („miękka siła”) – pojęcie **Josepha Nye’a** (1990): zdolność państwa do osiągania celów dzięki **atrakcyjności**, a nie przymusowi czy zapłacie. Źródła soft power:
1. **kultura** (film, muzyka, literatura, sport, kuchnia),
2. **wartości polityczne** (demokracja, prawa człowieka – gdy państwo je realizuje),
3. **polityka zagraniczna** postrzegana jako uprawniona i moralna.

- **Hard power** („twarda siła”) – siła militarna i gospodarcza (groźba, sankcje, nagrody).
- **Smart power** – umiejętne łączenie obu.

## Znaczenie wizerunku państwa
Pozytywny wizerunek (*nation branding*) ułatwia: **sojusze i poparcie** w organizacjach międzynarodowych, przyciąganie **inwestycji, turystów, studentów**, eksport produktów („made in”), wpływ na normy międzynarodowe. Negatywny – izolację, sankcje, utratę zaufania.

Narzędzia: **dyplomacja publiczna** (budowanie wizerunku wśród zagranicznej opinii publicznej), dyplomacja kulturalna, sportowa (organizacja igrzysk, mistrzostw), naukowa (stypendia), pomoc rozwojowa. Rankingi: *Global Soft Power Index* (Brand Finance) – czołówka: USA, Chiny, Wielka Brytania, Japonia, Niemcy.`);
T('Soft power (miękka siła)', 'Zdolność państwa do wpływania na innych dzięki atrakcyjności swojej kultury, wartości i polityki, a nie przymusowi (J. Nye).');
T('Hard power (twarda siła)', 'Zdolność wpływania na innych za pomocą siły militarnej i gospodarczej – gróźb, sankcji lub nagród.');
T('Smart power', 'Umiejętne łączenie narzędzi soft power i hard power w polityce zagranicznej.');
T('Dyplomacja publiczna', 'Działania państwa skierowane do zagranicznej opinii publicznej w celu budowania pozytywnego wizerunku i zrozumienia dla jego polityki.');
T('Nation branding', 'Celowe kształtowanie marki (wizerunku) państwa za granicą.');
Q('Twórcą pojęcia soft power jest:', ['Samuel Huntington', 'Joseph Nye', 'Zbigniew Brzeziński', 'Henry Kissinger'], 1, '');
Q('Nałożenie sankcji gospodarczych na inne państwo to przykład:', ['soft power', 'hard power', 'dyplomacji kulturalnej', 'nation brandingu'], 1, '');
Q('Popularność koreańskiego K-popu i seriali na świecie to przykład:', ['hard power', 'soft power', 'propagandy wojennej', 'cyberwojny'], 1, '');
TF('Pozytywny wizerunek państwa może przyciągać inwestycje i turystów.', true, '');

R('IX.6', 'wymienia przykłady zaangażowania różnych państw na rzecz upowszechniania za granicą korzystnego wizerunku własnej kultury', `
| Państwo | Instytucje i narzędzia |
|---|---|
| **Wielka Brytania** | **British Council**, BBC World Service, Premier League, rodzina królewska |
| **Niemcy** | **Goethe-Institut**, Deutsche Welle, DAAD (stypendia) |
| **Francja** | **Alliance Française**, **Institut français**, France 24, frankofonia |
| **Hiszpania** | **Instituto Cervantes** |
| **Chiny** | **Instytuty Konfucjusza** (krytykowane za wpływy polityczne), CGTN, „dyplomacja pand” |
| **Japonia** | Japan Foundation, strategia **„Cool Japan”** (anime, manga, gry) |
| **Korea Płd.** | **„Hallyu” – koreańska fala** (K-pop, K-dramy, kino), Instytuty Króla Sejonga |
| **USA** | Hollywood, uniwersytety, program **Fulbrighta**, Głos Ameryki |
| **Rosja** | fundacja **Russkij Mir**, RT (Russia Today) – narzędzia propagandy, w UE ograniczone |
| **Katar, Arabia Saudyjska** | wielkie imprezy sportowe (MŚ w piłce nożnej 2022), kluby piłkarskie („sportswashing”) |

## Polska
**Instytut Adama Mickiewicza** (promocja kultury, m.in. sezony kulturalne), **Instytuty Polskie** przy ambasadach, **Narodowa Agencja Wymiany Akademickiej (NAWA)**, **Instytut Pileckiego**, **Konkurs Chopinowski**, **Polska Organizacja Turystyczna**; popkultura: gry (**„Wiedźmin”**, Cyberpunk), kino (Oscary dla „Idy”), Polska Fundacja Narodowa (krytykowana).`);
T('Instytut Adama Mickiewicza', 'Państwowa instytucja kultury promująca polską kulturę za granicą.');
T('Hallyu (koreańska fala)', 'Globalna popularność kultury Korei Południowej (K-pop, seriale, filmy), wspierana przez państwo jako narzędzie soft power.');
T('Sportswashing', 'Wykorzystywanie wielkich imprez i klubów sportowych do poprawy wizerunku państwa, często krytykowanego za łamanie praw człowieka.');
Q('Goethe-Institut promuje kulturę:', ['Austrii', 'Niemiec', 'Szwajcarii', 'Holandii'], 1, '');
Q('Instytuty Konfucjusza to narzędzie soft power:', ['Japonii', 'Chin', 'Korei Płd.', 'Tajwanu'], 1, '');
Q('Polska instytucja promująca polską kulturę za granicą to:', ['Instytut Adama Mickiewicza', 'Instituto Cervantes', 'British Council', 'Instytut Pamięci Narodowej'], 0, '');
TF('Organizacja mistrzostw świata w piłce nożnej może być elementem budowania wizerunku państwa.', true, '');

R('IX.7', 'podaje współczesne przykłady cenzury (np. w mediach społecznościowych)', `
**Cenzura** to kontrola treści przekazywanych publicznie, połączona z możliwością ich zablokowania lub usunięcia.
- **prewencyjna** – przed publikacją (w Polsce **zakazana** przez **art. 54 ust. 2 Konstytucji**, podobnie jak koncesjonowanie prasy),
- **represyjna** – po publikacji (kary, usunięcie treści),
- **autocenzura** – rezygnacja z wypowiedzi ze strachu przed konsekwencjami.

## Przykłady państwowe
- **Chiny** – „**Wielki Firewall**”: blokada Google, Facebooka, YouTube, Wikipedii; cenzura tematu Tiananmen 1989, Tybetu, Ujgurów; system zaufania społecznego,
- **Rosja** – po 2022 r. kary więzienia za „fejki” o armii (nazywanie wojny wojną), blokada niezależnych mediów i portali, status „agenta zagranicznego”,
- **Iran** – blokady internetu podczas protestów (2019, 2022), **Korea Płn.** – zamknięty intranet,
- **Białoruś** – uznawanie niezależnych mediów za „ekstremistyczne”.

## Media społecznościowe
- **moderacja treści** przez platformy (usuwanie mowy nienawiści, dezinformacji, przemocy) – czy to ochrona, czy cenzura?
- **zablokowanie kont Donalda Trumpa** po ataku na Kapitol (styczeń 2021) – spór o władzę prywatnych firm nad debatą publiczną,
- **shadowbanning** (ograniczanie zasięgów bez informowania), algorytmiczne „wyciszanie” treści,
- usuwanie treści na żądanie rządów (np. Indie, Turcja),
- regulacje: unijny **DSA** – platformy muszą uzasadniać decyzje i dawać możliwość odwołania.`);
T('Cenzura', 'Kontrola treści przekazywanych publicznie, połączona z możliwością ich zablokowania, zmiany lub usunięcia.');
T('Cenzura prewencyjna', 'Kontrola treści przed ich publikacją; w Polsce zakazana wobec środków społecznego przekazu (art. 54 ust. 2 Konstytucji).');
T('Autocenzura', 'Rezygnacja z wyrażenia poglądów lub publikacji treści z obawy przed negatywnymi konsekwencjami.');
T('Moderacja treści', 'Kontrolowanie i usuwanie przez platformy internetowe treści naruszających prawo lub regulamin.');
T('Shadowbanning', 'Ograniczanie zasięgu treści lub konta przez platformę bez informowania o tym użytkownika.');
Q('System blokowania zagranicznych serwisów internetowych w Chinach nazywany jest:', ['Żelazną Kurtyną', 'Wielkim Firewallem', 'Murem Cyfrowym', 'Złotą Tarczą Europy'], 1, '');
Q('Cenzura prewencyjna środków społecznego przekazu w Polsce jest:', ['dozwolona w czasie kampanii', 'zakazana przez Konstytucję', 'stosowana przez KRRiT', 'wymagana przez ustawę'], 1, 'Art. 54 ust. 2 Konstytucji.');
TF('Zablokowanie kont Donalda Trumpa w 2021 r. wywołało debatę o władzy platform nad wolnością słowa.', true, '');

R('IX.8', 'wyjaśnia związek między wolnością słowa a odpowiedzialnością za słowo', `
**Wolność słowa** to wolność wyrażania poglądów oraz pozyskiwania i rozpowszechniania informacji – **art. 54 Konstytucji RP**, art. 10 **Europejskiej Konwencji Praw Człowieka**, art. 19 Powszechnej Deklaracji Praw Człowieka. Jest fundamentem demokracji: umożliwia krytykę władzy, debatę i dostęp do informacji.

## Granice wolności słowa
Wolność słowa **nie jest absolutna**. Ograniczenia mogą być wprowadzone **tylko w ustawie** i tylko wtedy, gdy są **konieczne w demokratycznym państwie** dla bezpieczeństwa, porządku publicznego, ochrony środowiska, zdrowia, moralności publicznej albo wolności i praw innych osób – i nie mogą naruszać **istoty** wolności (**art. 31 ust. 3** – zasada proporcjonalności).

## Odpowiedzialność za słowo
- **karna**: zniesławienie (art. 212 k.k.), znieważenie (art. 216), **propagowanie ustrojów totalitarnych i nawoływanie do nienawiści** na tle narodowościowym, etnicznym, rasowym, wyznaniowym (**art. 256**), znieważenie grupy (art. 257), groźby karalne,
- **cywilna**: naruszenie dóbr osobistych (przeprosiny, zadośćuczynienie),
- **zawodowa i etyczna**: dziennikarze – rzetelność, sprawdzanie informacji, Karta Etyczna Mediów,
- **społeczna**: skutki **hejtu** i **mowy nienawiści** – krzywda ofiar, radykalizacja, przemoc.

! Formuła: moja wolność słowa kończy się tam, gdzie zaczynają się prawa innych (dobre imię, bezpieczeństwo, godność).`);
T('Wolność słowa', 'Wolność wyrażania poglądów oraz pozyskiwania i rozpowszechniania informacji (art. 54 Konstytucji RP).');
T('Mowa nienawiści', 'Wypowiedzi znieważające lub nawołujące do nienawiści wobec osób lub grup z powodu ich narodowości, rasy, wyznania itp.; częściowo penalizowane (art. 256–257 k.k.).');
T('Hejt', 'Agresywne, obraźliwe komentarze i ataki w internecie wymierzone w osoby lub grupy.');
T('Zasada proporcjonalności', 'Ograniczenia praw i wolności są dopuszczalne tylko w ustawie i tylko gdy są konieczne w demokratycznym państwie, bez naruszania istoty wolności (art. 31 ust. 3 Konstytucji).');
Q('Warunki ograniczania konstytucyjnych wolności i praw określa:', ['art. 30', 'art. 31 ust. 3', 'art. 54 ust. 2', 'art. 81'], 1, '');
Q('Nawoływanie do nienawiści na tle narodowościowym jest przestępstwem z art. Kodeksu karnego:', ['212', '216', '256', '148'], 2, '');
TF('Wolność słowa w Polsce jest wolnością absolutną i nie może być ograniczona.', false, 'Może być ograniczona na warunkach z art. 31 ust. 3 Konstytucji.');

SEC('X', 'Prawo');

R('X.1', 'rozróżnia źródła, z których wywodzą się normy w różnych systemach prawnych (prawo: zwyczajowe, precedensowe, religijne, pozytywne) oraz ich inspiracje pochodzące z kulturowego dziedzictwa Europy (prawo rzymskie, prawo kanoniczne)', `
## Źródła norm prawnych
- **prawo zwyczajowe** – normy powstałe z **długotrwałej praktyki** uznanej za wiążącą (dawne prawa plemienne, dziś np. w prawie międzynarodowym, częściowo w Afryce),
- **prawo precedensowe** (*common law*) – normy tworzone przez **sędziów** w wyrokach; wcześniejsze rozstrzygnięcia wiążą sądy w podobnych sprawach (zasada ***stare decisis***) – **Anglia, USA, Kanada, Australia**,
- **prawo religijne** – normy wywodzone z **objawienia** i świętych ksiąg: **szariat** (islam; np. Iran, Arabia Saudyjska), **halacha** (judaizm), **prawo kanoniczne** (Kościół katolicki – dotyczy jego wiernych i organizacji),
- **prawo pozytywne (stanowione)** – akty prawne **ustanowione przez państwo** (konstytucje, ustawy, kodeksy) – **system kontynentalny** (Francja – Kodeks Napoleona 1804, Niemcy, Polska).

## Inspiracje europejskie
- **Prawo rzymskie** – podstawa prawa cywilnego Europy; kodyfikacja **Justyniana** (*Corpus iuris civilis*, VI w.); pojęcia: własność, posiadanie, umowa, spadek, osoba prawna; paremie: ***pacta sunt servanda*** (umów należy dotrzymywać), ***lex retro non agit*** (prawo nie działa wstecz), ***audiatur et altera pars*** (należy wysłuchać drugiej strony), ***in dubio pro reo*** (wątpliwości na korzyść oskarżonego), ***nemo iudex in causa sua*** (nikt nie jest sędzią we własnej sprawie).
- **Prawo kanoniczne** – prawo Kościoła (Dekret Gracjana XII w., Kodeks Prawa Kanonicznego 1917 i **1983**); wpływ na: prawo małżeńskie i rodzinne, procedurę sądową (proces pisemny, apelacja), pojęcie osoby prawnej, testamenty, zasady dobrej wiary, ochronę słabszych.`);
T('Prawo zwyczajowe', 'Normy powstałe w wyniku długotrwałej praktyki społecznej, uznanej za prawnie wiążącą.');
T('Prawo precedensowe (common law)', 'System, w którym prawo tworzą sędziowie w wyrokach, a wcześniejsze rozstrzygnięcia wiążą w podobnych sprawach (Anglia, USA).');
T('Stare decisis', 'Zasada common law: sądy są związane wcześniejszymi rozstrzygnięciami (precedensami) w podobnych sprawach.');
T('Prawo stanowione (pozytywne)', 'Prawo ustanowione przez kompetentne organy państwa w formie aktów normatywnych (system kontynentalny).');
T('Szariat', 'Prawo islamskie wywodzone z Koranu i sunny, regulujące zarówno życie religijne, jak i świeckie.');
T('Prawo kanoniczne', 'Prawo Kościoła katolickiego, obecnie skodyfikowane w Kodeksie Prawa Kanonicznego z 1983 r.');
T('Corpus iuris civilis', 'Kodyfikacja prawa rzymskiego dokonana z polecenia cesarza Justyniana w VI w.; podstawa europejskiej tradycji prawnej.');
T('Pacta sunt servanda', 'Rzymska zasada: umów należy dotrzymywać.');
T('Lex retro non agit', 'Zasada: prawo nie działa wstecz.');
Q('W którym państwie dominuje prawo precedensowe?', ['Francja', 'Polska', 'Wielka Brytania', 'Niemcy'], 2, '');
Q('Kodyfikacja prawa rzymskiego z VI w. to:', ['Kodeks Napoleona', 'Corpus iuris civilis', 'Dekret Gracjana', 'Magna Charta'], 1, '');
Q('Zasada „umów należy dotrzymywać” to:', ['lex retro non agit', 'pacta sunt servanda', 'in dubio pro reo', 'stare decisis'], 1, '');
Q('Szariat to przykład prawa:', ['precedensowego', 'religijnego', 'zwyczajowego plemiennego', 'międzynarodowego'], 1, '');
TF('Polska należy do kontynentalnego systemu prawa stanowionego.', true, '');
TF('Prawo kanoniczne wpłynęło na europejskie prawo małżeńskie i procedurę sądową.', true, '');

R('X.2', 'wyjaśnia zasady hierarchiczności, spójności i zupełności w systemie prawnym oraz pojęcie luki prawnej; rozpoznaje rodzaje prawa', `
## Zasady systemu prawa
- **Hierarchiczność** – akty prawne są uporządkowane od najwyższego do najniższego; akt niższy musi być **zgodny z wyższym**. W Polsce (art. 87–92 Konstytucji): **Konstytucja → ratyfikowane umowy międzynarodowe (za zgodą wyrażoną w ustawie) → ustawy (i rozporządzenia z mocą ustawy) → rozporządzenia → akty prawa miejscowego** (obowiązują na obszarze działania organu). Prawo UE ma pierwszeństwo przed ustawami w razie kolizji (art. 91 ust. 3).
- **Spójność (niesprzeczność)** – normy nie powinny sobie przeczyć. **Reguły kolizyjne**:
  - ***lex superior derogat legi inferiori*** – akt wyższy uchyla niższy,
  - ***lex posterior derogat legi priori*** – akt późniejszy uchyla wcześniejszy,
  - ***lex specialis derogat legi generali*** – przepis szczególny uchyla ogólny.
- **Zupełność** – system powinien regulować wszystkie istotne sprawy. **Luka prawna** – brak regulacji sprawy, która powinna być uregulowana; wypełnia się ją m.in. **analogią** (z ustawy lub z prawa) – ale w prawie karnym analogia na niekorzyść oskarżonego jest zakazana (*nullum crimen sine lege*).

## Rodzaje prawa
- **międzynarodowe** (między państwami) – **krajowe** (wewnętrzne) – **miejscowe** (akty organów samorządu i administracji terenowej, np. uchwała rady gminy),
- **prywatne** (równorzędne strony: cywilne, rodzinne, handlowe) – **publiczne** (władztwo państwa: konstytucyjne, administracyjne, karne, finansowe),
- **materialne** (prawa i obowiązki, np. kodeks karny) – **formalne/procesowe** (procedury ich dochodzenia, np. kodeks postępowania karnego),
- **cywilne** (stosunki majątkowe i niemajątkowe osób) – **karne** (czyny zabronione i kary) – **administracyjne** (organizacja i działanie administracji publicznej),
- **pisane** (stanowione) – **niepisane** (zwyczajowe).`);
T('Zasada hierarchiczności', 'Zasada, że akty prawne są uporządkowane według mocy, a akt niższego rzędu musi być zgodny z aktem wyższego rzędu.');
T('Zasada spójności (niesprzeczności)', 'Zasada, że normy systemu prawa nie powinny być ze sobą sprzeczne; kolizje rozstrzyga się regułami kolizyjnymi.');
T('Zasada zupełności', 'Postulat, by system prawa regulował wszystkie istotne sprawy, bez luk.');
T('Luka prawna', 'Brak w systemie prawa regulacji sprawy, która według ocen powinna być uregulowana.');
T('Lex superior derogat legi inferiori', 'Reguła kolizyjna: akt wyższego rzędu uchyla sprzeczny z nim akt niższego rzędu.');
T('Lex posterior derogat legi priori', 'Reguła kolizyjna: akt późniejszy uchyla wcześniejszy akt tej samej rangi.');
T('Lex specialis derogat legi generali', 'Reguła kolizyjna: przepis szczególny ma pierwszeństwo przed przepisem ogólnym.');
T('Prawo materialne', 'Normy określające prawa i obowiązki podmiotów (np. kodeks cywilny, kodeks karny).');
T('Prawo formalne (procesowe)', 'Normy określające procedury dochodzenia praw i stosowania prawa materialnego (np. kodeks postępowania cywilnego).');
T('Prawo publiczne', 'Dziedziny prawa regulujące stosunki z udziałem państwa jako podmiotu władczego (konstytucyjne, administracyjne, karne).');
T('Prawo prywatne', 'Dziedziny prawa regulujące stosunki między równorzędnymi podmiotami (cywilne, rodzinne, handlowe).');
T('Akt prawa miejscowego', 'Akt normatywny organu samorządu lub terenowej administracji rządowej obowiązujący na obszarze jego działania (np. uchwała rady gminy).');
Q('Kodeks postępowania karnego to przykład prawa:', ['materialnego', 'formalnego (procesowego)', 'prywatnego', 'zwyczajowego'], 1, '');
Q('Ustawa uchwalona w 2024 r. jest sprzeczna z ustawą z 2010 r. Zastosujemy regułę:', ['lex superior', 'lex posterior', 'lex specialis', 'in dubio pro reo'], 1, '');
Q('Które źródło prawa ma w Polsce najwyższą moc?', ['ustawa', 'rozporządzenie', 'Konstytucja', 'ratyfikowana umowa międzynarodowa'], 2, 'Art. 8 – Konstytucja jest najwyższym prawem RP.');
Q('Uchwała rady gminy o zasadach utrzymania czystości to:', ['ustawa', 'akt prawa miejscowego', 'rozporządzenie', 'umowa międzynarodowa'], 1, '');
Q('Prawo rodzinne należy do prawa:', ['publicznego', 'prywatnego', 'karnego', 'międzynarodowego'], 1, '');
TF('Luka prawna oznacza sprzeczność dwóch norm.', false, 'Luka to brak regulacji; sprzeczność to kolizja norm.');
TF('Ratyfikowana umowa międzynarodowa za zgodą wyrażoną w ustawie ma pierwszeństwo przed ustawą, jeśli ustawy nie da się z nią pogodzić.', true, 'Art. 91 ust. 2 Konstytucji.');

R('X.3', 'wyjaśnia pojęcie praw człowieka oraz ich związek z dziedzictwem cywilizacji zachodniej', `
**Prawa człowieka** to prawa przysługujące **każdemu** człowiekowi **z racji bycia człowiekiem**, wynikające z jego **godności**. Państwo ich nie nadaje, lecz **uznaje i chroni**.

## Cechy praw człowieka
- **przyrodzone** (naturalne) – przysługują od urodzenia,
- **powszechne (uniwersalne)** – przysługują wszystkim, bez względu na płeć, rasę, wyznanie, obywatelstwo,
- **niezbywalne** – nie można się ich zrzec ani ich przekazać,
- **nienaruszalne** – władza nie może ich odebrać,
- **niepodzielne** – tworzą całość.

## Dziedzictwo cywilizacji zachodniej
- **filozofia grecka** (stoicy – równość ludzi jako istot rozumnych) i **prawo rzymskie** (pojęcie praw jednostki, prawo naturalne – Cyceron),
- **chrześcijaństwo** – godność każdego człowieka stworzonego na obraz Boga, równość wobec Boga,
- dokumenty: **Magna Charta Libertatum** (Anglia, 1215), polskie **neminem captivabimus** (1430/1433), **Habeas Corpus Act** (1679), **Bill of Rights** (1689),
- **Oświecenie** – Locke (prawa naturalne: życie, wolność, własność), Monteskiusz, Rousseau,
- **Deklaracja Niepodległości USA** (1776) i **Karta Praw** (1791), francuska **Deklaracja Praw Człowieka i Obywatela** (1789),
- po II wojnie światowej – reakcja na zbrodnie totalitaryzmów: **Powszechna Deklaracja Praw Człowieka** (ONZ, 1948).`);
T('Prawa człowieka', 'Przyrodzone, powszechne, niezbywalne i nienaruszalne prawa przysługujące każdemu człowiekowi z racji jego godności.');
T('Powszechność praw człowieka', 'Cecha praw człowieka: przysługują każdemu bez względu na płeć, rasę, wyznanie, narodowość czy obywatelstwo.');
T('Niezbywalność praw człowieka', 'Cecha praw człowieka: nie można się ich zrzec ani przekazać innej osobie.');
T('Magna Charta Libertatum', 'Angielski dokument z 1215 r. ograniczający władzę króla i gwarantujący wolnym ludziom m.in. ochronę przed bezprawnym uwięzieniem.');
T('Habeas Corpus Act', 'Angielska ustawa z 1679 r. chroniąca przed bezprawnym aresztowaniem – zatrzymany musi być szybko postawiony przed sądem.');
Q('Cecha praw człowieka oznaczająca, że nie można się ich zrzec, to:', ['powszechność', 'niezbywalność', 'przyrodzoność', 'niepodzielność'], 1, '');
Q('Francuska Deklaracja Praw Człowieka i Obywatela pochodzi z roku:', ['1689', '1776', '1789', '1948'], 2, '');
Q('Który dokument z 1679 r. chronił przed bezprawnym uwięzieniem?', ['Magna Charta', 'Habeas Corpus Act', 'Bill of Rights', 'Deklaracja Niepodległości'], 1, '');
TF('Prawa człowieka są nadawane przez państwo obywatelom.', false, 'Państwo je uznaje i chroni – są przyrodzone.');

R('X.4', 'rozróżnia generacje praw człowieka, stosując pojęcia praw negatywnych i pozytywnych oraz wskazując na inny stopień ich ochrony; wymienia główne dokumenty dotyczące praw człowieka (z uwzględnieniem prawa krajowego i międzynarodowego, w tym tworzonego w ramach ONZ)', `
## Generacje praw człowieka (K. Vasak, 1977)
| Generacja | Przykłady | Charakter | Stopień ochrony |
|---|---|---|---|
| **I – osobiste i polityczne** (wolność) | prawo do życia, wolność osobista, sumienia, słowa, zgromadzeń, prawo do sądu, prawa wyborcze | **negatywne** – państwo ma się **powstrzymać** od ingerencji | **najsilniejszy** – bezpośrednio stosowane, dochodzone przed sądami (także ETPCz), skarga konstytucyjna |
| **II – ekonomiczne, socjalne i kulturalne** (równość) | prawo do pracy, nauki, ochrony zdrowia, zabezpieczenia społecznego, mieszkania | **pozytywne** – państwo musi **działać** i zapewnić świadczenia | **słabszy** – zależy od możliwości finansowych; część można dochodzić tylko **w granicach ustawy** (art. 81 Konstytucji RP) |
| **III – solidarnościowe (kolektywne)** (braterstwo) | prawo do pokoju, rozwoju, czystego środowiska, samostanowienia narodów, dziedzictwa ludzkości | dotyczą grup i całej ludzkości | **najsłabszy** – głównie deklaracje |

(Czasem wyróżnia się IV generację – prawa związane z bioetyką i technologiami cyfrowymi.)

## Najważniejsze dokumenty
**ONZ (system uniwersalny)**:
- **Karta Narodów Zjednoczonych** (1945),
- **Powszechna Deklaracja Praw Człowieka** (10 grudnia 1948) – **niewiążąca prawnie** rezolucja Zgromadzenia Ogólnego, ale fundament systemu,
- **Międzynarodowe Pakty Praw Człowieka** (1966, w mocy od 1976): **Pakt Praw Obywatelskich i Politycznych** oraz **Pakt Praw Gospodarczych, Socjalnych i Kulturalnych**,
- konwencje: o zapobieganiu i karaniu zbrodni **ludobójstwa** (1948), o statusie **uchodźców** (1951), o likwidacji dyskryminacji kobiet (1979), **przeciwko torturom** (1984), **o prawach dziecka** (1989 – z inicjatywy Polski), o prawach osób niepełnosprawnych (2006).

**Rada Europy (system europejski)**: **Europejska Konwencja Praw Człowieka** (1950) z **Europejskim Trybunałem Praw Człowieka** w Strasburgu (skarga indywidualna), Europejska Karta Społeczna (1961).

**Unia Europejska**: **Karta Praw Podstawowych UE** (2000; wiążąca od wejścia w życie traktatu lizbońskiego w 2009 r.; Polska przyjęła protokół nr 30 – tzw. brytyjsko-polski).

**OBWE**: Akt końcowy KBWE (**Helsinki 1975**).

**Prawo krajowe**: **Konstytucja RP – rozdział II** „Wolności, prawa i obowiązki człowieka i obywatela” (art. 30–86), ustawy (np. o Rzeczniku Praw Obywatelskich, o Rzeczniku Praw Dziecka).`);
T('Prawa I generacji', 'Prawa osobiste i polityczne (np. prawo do życia, wolność słowa, prawa wyborcze); prawa negatywne, najsilniej chronione.');
T('Prawa II generacji', 'Prawa ekonomiczne, socjalne i kulturalne (np. prawo do pracy, nauki, ochrony zdrowia); prawa pozytywne, zależne od możliwości państwa.');
T('Prawa III generacji', 'Prawa solidarnościowe (kolektywne), np. prawo do pokoju, rozwoju, czystego środowiska; najsłabiej chronione.');
T('Prawa negatywne', 'Prawa wymagające od państwa powstrzymania się od ingerencji w sferę wolności jednostki (np. wolność słowa).');
T('Prawa pozytywne', 'Prawa wymagające od państwa aktywnego działania i zapewnienia świadczeń (np. prawo do ochrony zdrowia).');
T('Powszechna Deklaracja Praw Człowieka', 'Dokument ONZ z 10 grudnia 1948 r.; niewiążący prawnie, ale stanowiący fundament międzynarodowego systemu ochrony praw człowieka.');
T('Międzynarodowe Pakty Praw Człowieka', 'Dwa traktaty ONZ z 1966 r.: Pakt Praw Obywatelskich i Politycznych oraz Pakt Praw Gospodarczych, Socjalnych i Kulturalnych.');
T('Europejska Konwencja Praw Człowieka', 'Konwencja Rady Europy z 1950 r.; jej przestrzegania pilnuje Europejski Trybunał Praw Człowieka w Strasburgu.');
T('Karta Praw Podstawowych UE', 'Katalog praw obywateli UE (2000), wiążący od wejścia w życie traktatu lizbońskiego (2009).');
T('Konwencja o prawach dziecka', 'Konwencja ONZ z 1989 r., przygotowana z inicjatywy Polski, gwarantująca prawa dzieci.');
Q('Prawo do czystego środowiska należy do praw:', ['I generacji', 'II generacji', 'III generacji', 'politycznych'], 2, '');
Q('Prawo do nauki i ochrony zdrowia to prawa:', ['negatywne I generacji', 'pozytywne II generacji', 'solidarnościowe', 'polityczne'], 1, '');
Q('Europejski Trybunał Praw Człowieka działa na podstawie:', ['Karty Narodów Zjednoczonych', 'Europejskiej Konwencji Praw Człowieka', 'Karty Praw Podstawowych UE', 'Aktu końcowego KBWE'], 1, 'ETPCz to organ Rady Europy, nie UE.');
Q('Który dokument NIE jest prawnie wiążący?', ['Pakt Praw Obywatelskich i Politycznych', 'Powszechna Deklaracja Praw Człowieka', 'Europejska Konwencja Praw Człowieka', 'Konwencja o prawach dziecka'], 1, 'PDPC to rezolucja Zgromadzenia Ogólnego ONZ.');
Q('Z inicjatywy Polski przyjęto w ONZ:', ['Konwencję o prawach dziecka', 'Konwencję przeciwko torturom', 'Konwencję o statusie uchodźców', 'Kartę NZ'], 0, '');
Q('Gdzie siedzibę ma Europejski Trybunał Praw Człowieka?', ['w Luksemburgu', 'w Hadze', 'w Strasburgu', 'w Brukseli'], 2, 'Nie myl z TSUE (Luksemburg) i MTS (Haga).');
TF('Prawa I generacji są najsilniej chronione i można ich dochodzić bezpośrednio przed sądem.', true, '');
TF('Karta Praw Podstawowych UE jest dokumentem Rady Europy.', false, 'To dokument Unii Europejskiej; Rada Europy to odrębna organizacja (EKPCz).');

R('X.5', 'przedstawia kwestie urzeczywistnienia wybranej wolności człowieka i stopnia jej ograniczenia związanego z prawami innych osób lub porządkiem publicznym', `
## Podstawa: art. 31 ust. 3 Konstytucji (zasada proporcjonalności)
Ograniczenia **tylko w ustawie**, tylko gdy są **konieczne w demokratycznym państwie** dla: bezpieczeństwa, porządku publicznego, ochrony środowiska, zdrowia i moralności publicznej, wolności i praw innych osób; **nie mogą naruszać istoty** wolności.

## Przykład 1: wolność zgromadzeń (art. 57)
- urzeczywistnienie: każdy może organizować **pokojowe** zgromadzenia i w nich uczestniczyć; zgłoszenie do gminy (nie zezwolenie!), zgromadzenia spontaniczne,
- ograniczenia: zakaz/rozwiązanie zgromadzenia zagrażającego życiu, zdrowiu lub mieniu, zakaz noszenia broni, mowy nienawiści; spory: **zgromadzenia cykliczne** (2017) mające pierwszeństwo, **pandemia COVID-19** (2020–2021) – zakazy wprowadzone rozporządzeniami (krytykowane, bo nie ogłoszono stanu nadzwyczajnego).

## Przykład 2: wolność poruszania się (art. 52)
- ograniczenia: **stan wyjątkowy przy granicy z Białorusią** (2021 – zakaz przebywania, także dla dziennikarzy), **strefa buforowa** (2024), kwarantanna w pandemii.

## Przykład 3: wolność słowa (art. 54)
- granice: zniesławienie, mowa nienawiści, ochrona prywatności, tajemnica państwowa.

## Przykład 4: prawo do prywatności (art. 47, 49, 51)
- ograniczenia: monitoring, kontrola operacyjna służb (spór o **Pegasusa**), retencja danych telekomunikacyjnych.

**Stany nadzwyczajne** (art. 228–234): stan **wojenny**, **wyjątkowy**, **klęski żywiołowej** – pozwalają na szersze ograniczenia, ale niektórych praw nie wolno ograniczyć nigdy (np. godności, życia, zakazu tortur).`);
T('Wolność zgromadzeń', 'Wolność organizowania pokojowych zgromadzeń i uczestniczenia w nich (art. 57 Konstytucji RP).');
T('Stany nadzwyczajne', 'Stan wojenny, wyjątkowy i klęski żywiołowej (art. 228–234 Konstytucji RP), umożliwiające szersze ograniczenie praw i wolności.');
T('Stan wyjątkowy', 'Stan nadzwyczajny wprowadzany przez Prezydenta na wniosek Rady Ministrów (na max. 90 dni) przy zagrożeniu ustroju, bezpieczeństwa obywateli lub porządku publicznego.');
Q('Organizacja zgromadzenia publicznego w Polsce wymaga zasadniczo:', ['zezwolenia wojewody', 'zgłoszenia do organu gminy', 'zgody Sejmu', 'opłaty skarbowej'], 1, '');
Q('Ograniczenie wolności musi być wprowadzone w:', ['rozporządzeniu ministra', 'ustawie', 'uchwale rady gminy', 'zarządzeniu wojewody'], 1, 'Art. 31 ust. 3 – „tylko w ustawie”.');
Q('Stan wyjątkowy wprowadza:', ['Sejm', 'Prezydent na wniosek Rady Ministrów', 'Prezes Rady Ministrów samodzielnie', 'wojewoda'], 1, 'Art. 230 Konstytucji; Sejm może uchylić rozporządzenie prezydenta.');
TF('Nawet w stanie nadzwyczajnym nie można ograniczyć godności człowieka ani zakazu tortur.', true, '');
