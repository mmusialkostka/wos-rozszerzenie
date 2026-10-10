/* Działy I–V: człowiek, dobro wspólne, wspólnoty, socjalizacja, różnice społeczne */

SEC('I', 'Człowiek – koncepcje i aspekty');

R('I.1', 'przedstawia główne filozoficzne koncepcje człowieka', `
Filozofia od starożytności pyta, **kim jest człowiek** i z czego się składa. Najważniejsze odpowiedzi:

## Dualizm i monizm
- **Dualizm (Platon)** – człowiek to nieśmiertelna dusza „uwięziona” w ciele; ciało jest gorsze, dusza pochodzi ze świata idei.
- **Dualizm Kartezjusza (XVII w.)** – dwie substancje: myśląca (*res cogitans*) i rozciągła (*res extensa*); „Myślę, więc jestem”.
- **Hylemorfizm (Arystoteles, Tomasz z Akwinu)** – dusza jest **formą** ciała, człowiek to psychofizyczna jedność. Arystoteles: człowiek to *zoon politikon* (istota społeczna) i *animal rationale* (istota rozumna).
- **Materializm** – istnieje tylko materia; człowiek to złożony organizm lub „maszyna” (La Mettrie). U Marksa człowiek to „zespół stosunków społecznych”.
- **Spirytualizm** – istota człowieka jest duchowa, ciało jest wtórne.

## Inne ważne koncepcje
- **Chrześcijańska** – człowiek stworzony na obraz i podobieństwo Boga (*imago Dei*), ma godność i wolną wolę; jedność duszy i ciała.
- **Hobbes** – człowiek z natury egoistyczny, kieruje się strachem i interesem: *homo homini lupus* (człowiek człowiekowi wilkiem).
- **Rousseau** – człowiek z natury dobry, psuje go cywilizacja i własność.
- **Egzystencjalizm (Sartre)** – „egzystencja poprzedza esencję”: człowiek nie ma z góry danej natury, sam siebie tworzy wyborami.
- **Personalizm (Mounier, Maritain, K. Wojtyła)** – człowiek jest **osobą**: niepowtarzalną, rozumną, wolną, otwartą na innych.
- **Psychoanaliza (Freud)** – psychika to id, ego i superego; człowieka kierują też nieświadome popędy.
- **Naturalizm/ewolucjonizm** – człowiek jest częścią przyrody, efektem ewolucji (Darwin).

! Na maturze łącz filozofa z koncepcją: Platon – dualizm, Arystoteles – zoon politikon, Hobbes – egoizm i strach, Rousseau – dobra natura, Sartre – egzystencja przed esencją.`);
T('Dualizm antropologiczny', 'Pogląd, że człowiek składa się z dwóch odrębnych substancji: duszy (umysłu) i ciała (Platon, Kartezjusz).');
T('Monizm antropologiczny', 'Pogląd, że człowiek jest jednolity – zbudowany z jednej substancji (materialnej albo duchowej).');
T('Hylemorfizm', 'Koncepcja Arystotelesa i Tomasza z Akwinu: dusza jest formą ciała, a człowiek psychofizyczną jednością.');
T('Zoon politikon', 'Określenie Arystotelesa: człowiek jest z natury istotą społeczną (polityczną), żyjącą we wspólnocie.');
T('Materializm', 'Stanowisko, że istnieje tylko materia, a zjawiska psychiczne są wytworem procesów materialnych.');
T('Egzystencjalizm', 'Kierunek filozoficzny (m.in. Sartre), według którego człowiek nie ma z góry danej natury – tworzy siebie przez wolne wybory; „egzystencja poprzedza esencję”.');
T('Personalizm', 'Kierunek stawiający w centrum osobę – wolną, rozumną i niepowtarzalną istotę o niezbywalnej godności (Mounier, Maritain, Wojtyła).');
T('Homo homini lupus', '„Człowiek człowiekowi wilkiem” – formuła wyrażająca pesymistyczną wizję natury ludzkiej u Hobbesa.');
Q('Która koncepcja ujmuje duszę jako formę ciała, a człowieka jako psychofizyczną jedność?', ['dualizm Platona', 'hylemorfizm Arystotelesa', 'materializm La Mettriego', 'egzystencjalizm Sartre’a'], 1, 'Hylemorfizm (gr. hyle – materia, morphe – forma) to pogląd Arystotelesa, rozwinięty przez Tomasza z Akwinu.');
Q('„Egzystencja poprzedza esencję” – to teza charakterystyczna dla:', ['personalizmu', 'egzystencjalizmu', 'marksizmu', 'stoicyzmu'], 1, 'Sartre twierdził, że człowiek najpierw istnieje, a dopiero potem swoimi wyborami określa, kim jest.');
Q('Który myśliciel uważał, że człowiek jest z natury dobry, a psuje go cywilizacja?', ['Thomas Hobbes', 'Jean-Jacques Rousseau', 'Niccolò Machiavelli', 'Karol Marks'], 1, 'Rousseau przeciwstawiał „dobrego dzikusa” zepsutemu społeczeństwu opartemu na własności.');
Q('Kartezjusz wyróżnił w człowieku substancję myślącą i rozciągłą. Jego stanowisko to:', ['monizm', 'dualizm', 'hylemorfizm', 'materializm'], 1, 'Res cogitans i res extensa to dwie odrębne substancje – klasyczny dualizm.');
TF('Według Hobbesa ludzie w stanie natury żyją w harmonii i wzajemnej życzliwości.', false, 'Hobbes opisywał stan natury jako „wojnę wszystkich ze wszystkimi” – stąd potrzeba silnego państwa (Lewiatana).');
TF('Personalizm podkreśla niepowtarzalność i godność każdej osoby.', true, 'Osoba jest w personalizmie wartością samą w sobie, a nie środkiem do celu.');

R('I.2', 'odróżnia podstawowe obszary filozoficznej refleksji o człowieku', `
Refleksja nad człowiekiem dotyczy kilku głównych obszarów:

- **Natura ludzka** – czy istnieje stała natura człowieka (dobra, zła, neutralna)?
- **Rozum i zmysły (poznanie)** – skąd czerpiemy wiedzę? **Racjonalizm** (Kartezjusz): przede wszystkim z rozumu. **Empiryzm** (Locke, Hume): z doświadczenia zmysłowego; umysł to na początku „czysta tablica” (*tabula rasa*).
- **Wolność woli** – czy nasze decyzje są wolne? **Determinizm**: wszystko jest uwarunkowane przyczynami (biologią, środowiskiem, losem). **Indeterminizm**: człowiek może wybierać naprawdę wolnie.
- **Uczucia i emocje** – jaka jest ich rola wobec rozumu? Stoicy: należy je opanować; romantycy i współczesna psychologia: emocje są ważnym źródłem poznania i motywacji.
- **Decydowanie i działanie** – odpowiedzialność moralna, sumienie, wybór wartości.
- **Jednostka a wspólnota** – czy człowiek jest przede wszystkim samodzielną jednostką, czy częścią wspólnoty?
- **Sens życia i śmiertelność** – pytania egzystencjalne.

! Determinizm vs indeterminizm i racjonalizm vs empiryzm to pary pojęć, które warto umieć krótko wyjaśnić.`);
T('Racjonalizm (epistemologiczny)', 'Pogląd, że głównym źródłem pewnej wiedzy jest rozum, a nie zmysły (np. Kartezjusz).');
T('Empiryzm', 'Pogląd, że wiedza pochodzi z doświadczenia zmysłowego; umysł początkowo jest „czystą tablicą” (Locke).');
T('Tabula rasa', '„Czysta tablica” – metafora Locke’a: człowiek rodzi się bez wrodzonych idei, wiedzę zdobywa przez doświadczenie.');
T('Determinizm', 'Pogląd, że wszystkie zdarzenia, także ludzkie decyzje, są wyznaczone przez wcześniejsze przyczyny.');
T('Indeterminizm', 'Pogląd, że nie wszystko jest z góry zdeterminowane – człowiek ma wolną wolę i rzeczywisty wybór.');
Q('Twierdzenie, że umysł noworodka jest „czystą tablicą”, wiąże się z:', ['racjonalizmem', 'empiryzmem', 'determinizmem', 'personalizmem'], 1, 'Tabula rasa to metafora Johna Locke’a – czołowego empirysty.');
Q('Spór o to, czy człowiek naprawdę wybiera, czy jego decyzje są z góry uwarunkowane, dotyczy obszaru:', ['wolności woli', 'teorii poznania', 'estetyki', 'logiki'], 0, 'To spór determinizmu z indeterminizmem.');
TF('Racjonaliści uważają zmysły za najpewniejsze źródło wiedzy.', false, 'To pogląd empirystów; racjonaliści stawiają na pierwszym miejscu rozum.');

R('I.3', 'charakteryzuje, na czym polega pojęcie społecznej natury człowieka obecne w kulturze europejskiej od grecko-rzymskiej starożytności', `
**Społeczna natura człowieka** oznacza, że człowiek nie może w pełni rozwinąć się w samotności – potrzebuje wspólnoty (rodziny, grupy, państwa).

- **Arystoteles**: człowiek to *zoon politikon*. Kto żyje poza wspólnotą, jest „albo bestią, albo bogiem”. Wspólnoty rosną naturalnie: rodzina → wieś → *polis* (państwo-miasto), w której człowiek osiąga dobre życie.
- **Platon**: państwo jest potrzebne, bo ludzie nie są samowystarczalni i muszą dzielić się pracą.
- **Stoicy i Cyceron**: wszyscy ludzie należą do jednej wspólnoty rozumnych istot; obowiązki wobec rodziny, ojczyzny i ludzkości; prawo naturalne.
- **Chrześcijaństwo**: człowiek stworzony do relacji z Bogiem i innymi; Kościół jako wspólnota; miłość bliźniego.
- **Współczesność**: socjologia (socjalizacja, grupy pierwotne), psychologia (potrzeba przynależności w piramidzie Maslowa), komunitaryzm.

Kontrast: teorie **umowy społecznej** (Hobbes, Locke) zakładają hipotetyczny „stan natury” przed społeczeństwem – wspólnota powstaje z decyzji jednostek, a nie z ich natury.

! Arystotelesowska tradycja: wspólnota jest naturalna. Tradycja umowy społecznej: wspólnota jest sztucznym wytworem woli jednostek.`);
T('Społeczna natura człowieka', 'Przekonanie, że człowiek z natury potrzebuje wspólnoty i tylko w niej może w pełni się rozwinąć.');
T('Polis', 'Starożytne greckie państwo-miasto; dla Arystotelesa najdoskonalsza forma wspólnoty, w której człowiek osiąga dobre życie.');
T('Prawo natury (naturalne)', 'Normy wynikające z natury człowieka lub porządku świata, uznawane za wyższe od prawa stanowionego (stoicy, Cyceron, Tomasz z Akwinu).');
Q('Według Arystotelesa człowiek żyjący poza wspólnotą jest:', ['obywatelem świata', 'albo bestią, albo bogiem', 'w stanie natury', 'wolną jednostką'], 1, 'To słynne zdanie z „Polityki” – pełne człowieczeństwo wymaga wspólnoty.');
Q('Która koncepcja zakłada, że społeczeństwo powstało w wyniku decyzji wcześniej żyjących osobno jednostek?', ['koncepcja Arystotelesa', 'teoria umowy społecznej', 'koncepcja organicystyczna', 'teoria teistyczna'], 1, 'Umowa społeczna (Hobbes, Locke, Rousseau) wychodzi od hipotetycznego stanu natury.');
TF('Arystoteles uważał, że wspólnota polityczna jest dla człowieka czymś naturalnym.', true, 'Polis jest według niego naturalnym zwieńczeniem rozwoju wspólnot.');

R('I.4', 'definiuje pojęcie osoby i wskazuje na jego kulturowe, filozoficzne, psychologiczne i religijne tło (wpływ chrześcijaństwa)', `
**Osoba** to istota rozumna, wolna i świadoma siebie, posiadająca **godność** – wartość, której nie można jej odebrać.

## Tło pojęcia
- **Kulturowe**: łac. *persona* – maska aktora w teatrze, potem rola społeczna, a wreszcie sam człowiek.
- **Religijne (wpływ chrześcijaństwa)**: pojęcie osoby zostało dopracowane w sporach teologicznych o Trójcę Świętą (jeden Bóg w trzech Osobach) i naturę Chrystusa. Każdy człowiek stworzony na obraz Boga ma równą godność.
- **Filozoficzne**: **Boecjusz** (VI w.): osoba to „indywidualna substancja natury rozumnej”. **Kant**: człowiek zawsze ma być celem, nigdy tylko środkiem. **Personalizm** (Mounier, Maritain, Karol Wojtyła): osoba realizuje się w relacjach i w czynie.
- **Psychologiczne**: osobowość, tożsamość, samoświadomość, poczucie ciągłości „ja”.

## Znaczenie dla prawa
Godność osoby jest źródłem praw człowieka. Konstytucja RP, **art. 30**: „Przyrodzona i niezbywalna godność człowieka stanowi źródło wolności i praw człowieka i obywatela. Jest ona nienaruszalna, a jej poszanowanie i ochrona jest obowiązkiem władz publicznych”.

! Osoba ≠ jednostka: „jednostka” to element zbioru, „osoba” podkreśla godność, wolność i relacje z innymi.`);
T('Osoba', 'Istota rozumna, wolna i samoświadoma, posiadająca przyrodzoną godność; w tradycji chrześcijańskiej i personalistycznej podmiot praw i relacji.');
T('Persona', 'Łacińskie słowo oznaczające maskę aktora; źródłosłów pojęcia „osoba”.');
T('Godność człowieka', 'Przyrodzona, niezbywalna i nienaruszalna wartość każdego człowieka; według art. 30 Konstytucji RP źródło wolności i praw.');
Q('Definicja osoby jako „indywidualnej substancji natury rozumnej” pochodzi od:', ['Boecjusza', 'Kanta', 'Sartre’a', 'Hobbesa'], 0, 'Boecjusz (ok. 480–524) sformułował klasyczną definicję osoby.');
Q('Który artykuł Konstytucji RP mówi o przyrodzonej i niezbywalnej godności człowieka?', ['art. 1', 'art. 2', 'art. 30', 'art. 32'], 2, 'Art. 30 otwiera rozdział o wolnościach, prawach i obowiązkach – godność jest ich źródłem.');
TF('Pojęcie osoby rozwinęło się m.in. w chrześcijańskich sporach o Trójcę Świętą.', true, 'Teologia mówiła o jednym Bogu w trzech Osobach – to wymusiło precyzyjne zdefiniowanie osoby.');
TF('Zgodnie z Konstytucją RP godność człowieka nadaje państwo.', false, 'Godność jest przyrodzona – państwo jej nie nadaje, lecz ma obowiązek ją chronić.');

SEC('II', 'Dobro wspólne');

R('II.1', 'przedstawia ogólne określenie dobra wspólnego (bonum commune) jako podstawy życia wspólnego oraz przykłady dobra wspólnego właściwego różnym wspólnotom ludzkim', `
**Dobro wspólne** (*bonum commune*) to całość warunków życia społecznego, które pozwalają zarówno wspólnocie, jak i każdemu jej członkowi rozwijać się i osiągać swoje cele.

> Sobór Watykański II (Gaudium et spes 26): dobro wspólne to „suma warunków życia społecznego, pozwalających tak zrzeszeniom, jak i poszczególnym członkom łatwiej i pełniej osiągnąć własną doskonałość”.

Tradycja: Arystoteles (celem polis jest dobre życie wszystkich), Tomasz z Akwinu, katolicka nauka społeczna.

**Konstytucja RP, art. 1**: „Rzeczpospolita Polska jest dobrem wspólnym wszystkich obywateli”.

## Przykłady dla różnych wspólnot
- **Rodzina** – dom, wzajemna opieka, wychowanie dzieci, tradycje rodzinne.
- **Wspólnota lokalna (gmina)** – drogi, szkoły, park, bezpieczeństwo, czyste powietrze.
- **Naród** – język, kultura, pamięć historyczna, dziedzictwo.
- **Państwo** – niepodległość, porządek prawny, bezpieczeństwo, obronność, system ochrony zdrowia.
- **Wspólnota międzynarodowa / ludzkość** – pokój, klimat, oceany, wiedza naukowa.

! Dobro wspólne to nie suma dóbr prywatnych ani interes większości – ma służyć wszystkim, także mniejszościom.`);
T('Dobro wspólne (bonum commune)', 'Całość warunków życia społecznego umożliwiających rozwój zarówno wspólnocie, jak i każdemu z jej członków.');
T('Katolicka nauka społeczna', 'Zbiór zasad Kościoła dotyczących życia społecznego (godność osoby, dobro wspólne, solidarność, pomocniczość), rozwijany od encykliki Rerum novarum (1891).');
Q('Który artykuł Konstytucji RP stwierdza, że Rzeczpospolita jest dobrem wspólnym wszystkich obywateli?', ['art. 1', 'art. 4', 'art. 10', 'art. 82'], 0, 'To pierwsze zdanie części normatywnej Konstytucji.');
Q('Który przykład najlepiej ilustruje dobro wspólne wspólnoty lokalnej?', ['prywatny samochód mieszkańca', 'gminny park i plac zabaw', 'zysk lokalnej firmy', 'oszczędności rodziny'], 1, 'Park służy wszystkim mieszkańcom i nie jest niczyją własnością prywatną.');
TF('Dobro wspólne to po prostu interes większości obywateli.', false, 'Dobro wspólne obejmuje warunki rozwoju wszystkich członków wspólnoty, także mniejszości.');

R('II.2', 'charakteryzuje wynikający z zasady dobra wspólnego aspekt obowiązków jednostki względem wspólnoty', `
Skoro wspólnota zapewnia warunki rozwoju, jednostka ma też **obowiązki** wobec niej. Prawa i obowiązki są dwiema stronami tego samego medalu.

## Obowiązki w Konstytucji RP (art. 82–86)
- **art. 82** – wierność Rzeczypospolitej i troska o dobro wspólne,
- **art. 83** – przestrzeganie prawa RP (dotyczy każdego, nie tylko obywateli),
- **art. 84** – ponoszenie ciężarów i świadczeń publicznych, w tym podatków,
- **art. 85** – obrona Ojczyzny (obywatele),
- **art. 86** – dbałość o stan środowiska i odpowiedzialność za jego pogorszenie.

## Inne formy troski o dobro wspólne
- udział w wyborach i referendach, działalność w samorządzie i organizacjach,
- wolontariat, pomoc sąsiedzka, uczciwość (np. niezaśmiecanie, niełamanie prawa),
- zasada **solidarności** (wzajemna odpowiedzialność) i **pomocniczości** (subsydiarności – co może zrobić mniejsza wspólnota, nie powinno być przejmowane przez większą).

! Obowiązki z art. 82 i 85 dotyczą obywateli polskich, a z art. 83, 84 i 86 – każdego, kto przebywa w Polsce.`);
T('Zasada pomocniczości (subsydiarności)', 'Zasada, według której większa wspólnota (np. państwo) nie powinna przejmować zadań, które może wykonać mniejsza (rodzina, gmina), ale powinna ją wspierać. Wymieniona w preambule Konstytucji RP.');
T('Zasada solidarności', 'Zasada wzajemnej odpowiedzialności członków wspólnoty za siebie nawzajem i za dobro wspólne.');
T('Obowiązki konstytucyjne', 'Wymienione w art. 82–86 Konstytucji RP: wierność RP i troska o dobro wspólne, przestrzeganie prawa, płacenie podatków, obrona Ojczyzny, dbałość o środowisko.');
Q('Obowiązek obrony Ojczyzny wynika z artykułu Konstytucji RP:', ['82', '84', '85', '86'], 2, 'Art. 85 ust. 1: „Obowiązkiem obywatela polskiego jest obrona Ojczyzny”.');
Q('Który obowiązek konstytucyjny dotyczy KAŻDEGO, a nie tylko obywatela polskiego?', ['wierność Rzeczypospolitej', 'obrona Ojczyzny', 'przestrzeganie prawa RP', 'troska o dobro wspólne'], 2, 'Art. 83: „Każdy ma obowiązek przestrzegania prawa Rzeczypospolitej Polskiej”.');
Q('Zasada, zgodnie z którą państwo nie wyręcza rodziny ani gminy w tym, co same mogą zrobić, to zasada:', ['solidarności', 'pomocniczości', 'legalizmu', 'proporcjonalności'], 1, 'Pomocniczość (subsydiarność) wspomina preambuła Konstytucji RP.');
TF('Obowiązek ponoszenia ciężarów i świadczeń publicznych, w tym podatków, wynika z art. 84 Konstytucji RP.', true, '');

R('II.3', 'przedstawia sprawiedliwość społeczną jako zasadę udziału członków wspólnoty w dobru wspólnym', `
**Sprawiedliwość społeczna** określa, jak sprawiedliwie rozdzielać korzyści i ciężary życia wspólnego (dochody, dostęp do edukacji, zdrowia, podatki).

**Konstytucja RP, art. 2**: RP jest demokratycznym państwem prawnym, „urzeczywistniającym zasady sprawiedliwości społecznej”. **Art. 20**: społeczna gospodarka rynkowa oparta na wolności działalności gospodarczej, własności prywatnej oraz **solidarności, dialogu i współpracy partnerów społecznych**.

## Rodzaje sprawiedliwości (od Arystotelesa)
- **wymienna (wyrównawcza)** – równowartość w umowach i wymianie,
- **rozdzielcza (dystrybutywna)** – rozdział dóbr według zasług, potrzeb lub równo.

## Główne koncepcje
- **egalitarna** – każdemu po równo (równość wyników),
- **merytokratyczna** – każdemu według zasług i pracy,
- **według potrzeb** – każdemu według jego potrzeb (tradycja socjalistyczna),
- **J. Rawls** – sprawiedliwość jako bezstronność; nierówności są dopuszczalne, jeśli przynoszą największą korzyść najsłabszym (zasada różnicy),
- **liberalna/libertariańska (Hayek, Nozick)** – sprawiedliwe są zasady (np. dobrowolna wymiana), a nie wynik; „sprawiedliwość społeczna” bywa krytykowana jako pretekst do redystrybucji.

Narzędzia: progresywne podatki, świadczenia społeczne, bezpłatna edukacja, ochrona zdrowia, płaca minimalna.`);
T('Sprawiedliwość społeczna', 'Zasada sprawiedliwego udziału członków wspólnoty w dobrach i ciężarach życia społecznego; konstytucyjna zasada RP (art. 2).');
T('Sprawiedliwość rozdzielcza (dystrybutywna)', 'Rodzaj sprawiedliwości dotyczący podziału dóbr i ciężarów w społeczeństwie, np. według zasług lub potrzeb.');
T('Sprawiedliwość wymienna (wyrównawcza)', 'Rodzaj sprawiedliwości wymagający równowartości świadczeń w wymianie i umowach między stronami.');
T('Społeczna gospodarka rynkowa', 'Model ustrojowy (art. 20 Konstytucji RP) łączący wolny rynek i własność prywatną z solidarnością, dialogiem i współpracą partnerów społecznych.');
T('Redystrybucja', 'Przesuwanie części dochodów (np. przez podatki i świadczenia) od zamożniejszych do uboższych członków społeczeństwa.');
Q('Konstytucyjna zasada sprawiedliwości społecznej zapisana jest w artykule:', ['1', '2', '20', '32'], 1, 'Art. 2: demokratyczne państwo prawne urzeczywistniające zasady sprawiedliwości społecznej.');
Q('Zasada „nierówności są dopuszczalne, jeśli służą najmniej uprzywilejowanym” pochodzi od:', ['Johna Rawlsa', 'Friedricha Hayeka', 'Karola Marksa', 'Arystotelesa'], 0, 'To tzw. zasada różnicy z „Teorii sprawiedliwości” Rawlsa (1971).');
Q('Podział „każdemu według jego zasług” to koncepcja:', ['egalitarna', 'merytokratyczna', 'według potrzeb', 'wymienna'], 1, 'Merytokracja nagradza osiągnięcia i pracę.');
TF('Społeczna gospodarka rynkowa jest według Konstytucji RP podstawą ustroju gospodarczego Polski.', true, 'Art. 20 Konstytucji.');

R('II.5', 'analizuje cechy indywidualizmu i kolektywizmu w aspekcie psychospołecznym i instytucjonalnym; wykazuje zróżnicowanie kulturowe świata w tych aspektach', `
## Indywidualizm
- **psychospołecznie**: myślenie w kategoriach „ja”, niezależność, samorealizacja, osobiste osiągnięcia, bezpośrednia komunikacja, luźniejsze więzi z dalszą rodziną;
- **instytucjonalnie**: ochrona praw jednostki, własność prywatna, wolny rynek, odpowiedzialność indywidualna, demokracja liberalna.

## Kolektywizm
- **psychospołecznie**: myślenie w kategoriach „my”, lojalność wobec rodziny, klanu, firmy, dbałość o harmonię i „twarz”, komunikacja pośrednia, silne więzi;
- **instytucjonalnie**: priorytet interesu grupy, rozbudowane obowiązki wobec rodziny i wspólnoty, często silna rola państwa lub tradycji.

## Zróżnicowanie świata
Badania **Geerta Hofstede** (wymiary kultury) pokazują, że najbardziej indywidualistyczne są kraje anglosaskie (USA, Australia, Wielka Brytania) i Europa Zachodnia, a kolektywistyczne – państwa Azji Wschodniej (Chiny, Korea Płd.), Ameryki Łacińskiej, Afryki i Bliskiego Wschodu. Polska plasuje się pośrodku, z przewagą indywidualizmu.

! Kolektywizm w kulturze ≠ kolektywizacja (przymusowe uspołecznienie rolnictwa w ZSRS i PRL).`);
T('Indywidualizm', 'Postawa i system wartości stawiające na pierwszym miejscu jednostkę – jej autonomię, prawa i osiągnięcia.');
T('Kolektywizm', 'Postawa i system wartości stawiające na pierwszym miejscu grupę (rodzinę, klan, naród) i lojalność wobec niej.');
T('Wymiary kultury Hofstede', 'Model porównywania kultur narodowych (m.in. indywidualizm–kolektywizm, dystans władzy, unikanie niepewności) autorstwa Geerta Hofstede.');
Q('Który kraj zwykle podaje się jako przykład kultury silnie indywidualistycznej?', ['Chiny', 'Gwatemala', 'Stany Zjednoczone', 'Korea Południowa'], 2, 'USA mają jeden z najwyższych wyników indywidualizmu w badaniach Hofstede.');
Q('Dbałość o harmonię w grupie i „zachowanie twarzy” to cechy kultury:', ['indywidualistycznej', 'kolektywistycznej', 'liberalnej', 'anarchistycznej'], 1, 'Typowe dla kultur Azji Wschodniej.');
TF('W kulturach kolektywistycznych tożsamość człowieka silnie wiąże się z grupą, do której należy.', true, '');

SEC('III', 'Społeczności i wspólnoty');

R('III.1', 'wyjaśnia kluczową rolę rodziny jako miejsca budowania najważniejszych relacji społecznych', `
**Rodzina** to podstawowa **grupa pierwotna** (Ch. H. Cooley): mała, oparta na bliskich, emocjonalnych relacjach twarzą w twarz. To w niej zachodzi **socjalizacja pierwotna** – uczymy się języka, norm, wartości i ról.

## Funkcje rodziny
- **prokreacyjna** (biologiczna) – przedłużenie rodu,
- **socjalizacyjna i wychowawcza** – przekaz norm, wartości, kultury,
- **opiekuńcza** – troska o dzieci, chorych, starszych,
- **emocjonalna** (psychiczna) – poczucie bezpieczeństwa, miłość, wsparcie,
- **ekonomiczna** (materialna) – zaspokajanie potrzeb, wspólne gospodarstwo,
- **kulturowa** – przekaz tradycji i dziedzictwa,
- **kontrolna** – nadzór nad przestrzeganiem norm,
- **stratyfikacyjna** – przekazywanie pozycji społecznej.

## Typy rodzin
nuklearna (dwupokoleniowa), wielopokoleniowa (rozszerzona), niepełna (jeden rodzic), zrekonstruowana (patchworkowa), bezdzietna.

## Konstytucja RP
- **art. 18** – małżeństwo jako związek kobiety i mężczyzny, rodzina, macierzyństwo i rodzicielstwo znajdują się pod ochroną i opieką RP,
- **art. 48** – prawo rodziców do wychowania dzieci zgodnie z własnymi przekonaniami,
- **art. 71** – polityka państwa uwzględniająca dobro rodziny.`);
T('Rodzina', 'Podstawowa grupa społeczna oparta na więzach małżeństwa, pokrewieństwa lub przysposobienia; główne środowisko socjalizacji pierwotnej.');
T('Grupa pierwotna', 'Mała grupa oparta na bliskich, emocjonalnych więziach i kontaktach twarzą w twarz (np. rodzina, krąg przyjaciół) – pojęcie Ch. H. Cooleya.');
T('Rodzina nuklearna', 'Rodzina dwupokoleniowa: rodzice i ich dzieci.');
T('Rodzina zrekonstruowana', 'Rodzina, w której co najmniej jeden z partnerów wnosi dzieci z poprzedniego związku (tzw. patchworkowa).');
Q('Przekazywanie dziecku języka, norm i wartości to funkcja rodziny:', ['ekonomiczna', 'socjalizacyjna', 'prokreacyjna', 'stratyfikacyjna'], 1, 'Socjalizacja pierwotna dokonuje się przede wszystkim w rodzinie.');
Q('Który artykuł Konstytucji RP stanowi, że małżeństwo jako związek kobiety i mężczyzny oraz rodzina są pod ochroną RP?', ['art. 18', 'art. 30', 'art. 48', 'art. 72'], 0, 'Art. 18 znajduje się w rozdziale I „Rzeczpospolita”.');
Q('Rodzina złożona z dziadków, rodziców i dzieci mieszkających razem to rodzina:', ['nuklearna', 'wielopokoleniowa', 'niepełna', 'zrekonstruowana'], 1, '');
TF('Rodzina jest przykładem grupy wtórnej.', false, 'Rodzina to klasyczna grupa pierwotna – oparta na bliskich więziach emocjonalnych.');

R('III.2', 'charakteryzuje religię jako rzeczywistość społeczną; analizuje religijność we współczesnym społeczeństwie polskim i porównuje ją z religijnością w innym społeczeństwie', `
## Religia jako zjawisko społeczne
- **Émile Durkheim**: religia to system wierzeń i praktyk dotyczących **sacrum** (rzeczy świętych), oddzielonych od **profanum**; jednoczy wiernych we wspólnotę moralną (funkcja integracyjna).
- **Max Weber**: religia wpływa na gospodarkę i postawy – „Etyka protestancka a duch kapitalizmu”.
- **Funkcje religii**: światopoglądowa (nadaje sens), integracyjna, normatywna (moralność), kulturotwórcza, tożsamościowa, terapeutyczna (pociecha).
- **Wymiary religijności**: wierzenia, praktyki (msze, modlitwa), doświadczenie, wiedza religijna, konsekwencje moralne.

## Religijność w Polsce
- Spis powszechny 2021: ok. **71% mieszkańców** zadeklarowało przynależność do Kościoła katolickiego (w 2011 r. – ok. 88%); ok. 7% – brak przynależności, ok. 21% nie odpowiedziało.
- Uczestnictwo w niedzielnej mszy (*dominicantes*, ISKK) spadło z ok. 47% (1990) do ok. 30% (lata 2022–2023).
- Trendy: **sekularyzacja** (zwłaszcza wśród młodych i w dużych miastach), **prywatyzacja religii** („wierzę po swojemu”), religijność selektywna, ale wciąż silna obecność religii w obrzędach (chrzty, śluby, pogrzeby) i kulturze.

## Porównanie
- **Czechy** – jedno z najbardziej zsekularyzowanych społeczeństw Europy: większość mieszkańców nie deklaruje przynależności do żadnego Kościoła.
- **USA** – wysoka religijność i pluralizm wyznań przy rozdziale Kościoła od państwa.
- **Iran, Arabia Saudyjska** – religia (islam) jest podstawą prawa i władzy (teokracja/państwo wyznaniowe).`);
T('Sacrum i profanum', 'Podział Durkheima: sacrum – sfera świętości, otoczona szacunkiem i zakazami; profanum – sfera codzienna, świecka.');
T('Sekularyzacja', 'Proces zmniejszania się wpływu religii i instytucji religijnych na życie społeczne, politykę i postawy jednostek.');
T('Prywatyzacja religii', 'Traktowanie religii jako sprawy prywatnej i wybiórczej – „wierzę po swojemu”, bez pełnej akceptacji nauczania Kościoła.');
T('Dominicantes', 'Wskaźnik ISKK: odsetek katolików zobowiązanych, którzy uczestniczą w niedzielnej mszy świętej.');
T('Państwo wyznaniowe', 'Państwo, w którym jedna religia ma status oficjalny i wpływa na prawo oraz władzę (np. Iran, Arabia Saudyjska).');
Q('Podział rzeczywistości na sacrum i profanum pochodzi od:', ['Maxa Webera', 'Émile’a Durkheima', 'Karola Marksa', 'Augusta Comte’a'], 1, 'Durkheim, „Elementarne formy życia religijnego” (1912).');
Q('Który proces opisuje spadek wpływu religii na życie społeczne?', ['sekularyzacja', 'socjalizacja', 'akulturacja', 'urbanizacja'], 0, '');
Q('Według spisu 2021 do Kościoła katolickiego należy w Polsce około:', ['50% mieszkańców', '71% mieszkańców', '88% mieszkańców', '95% mieszkańców'], 1, 'W 2011 r. było to ok. 88%; spadek wynika m.in. z sekularyzacji i z dużej liczby osób, które nie odpowiedziały na pytanie.');
TF('Weber wiązał rozwój kapitalizmu z etyką protestancką.', true, '');
TF('Czechy należą do najbardziej religijnych społeczeństw Europy.', false, 'Przeciwnie – to jedno z najbardziej zsekularyzowanych społeczeństw.');

R('III.3', 'charakteryzuje władzę jako rzeczywistość społeczną i rozróżnia rodzaje władzy; wskazuje specyficzne cechy władzy politycznej; charakteryzuje zjawisko legitymizacji władzy państwowej', `
**Władza** (wg Maxa Webera) to możliwość przeprowadzenia swojej woli, nawet wbrew oporowi innych. Opiera się na **sile** (przymusie), **autorytecie** lub **wpływie** (perswazji, manipulacji).

## Rodzaje władzy
- **polityczna** (państwowa, samorządowa),
- **ekonomiczna** (kontrola zasobów, pracy, kapitału),
- **ideologiczna / duchowa** (Kościoły, media – wpływ na poglądy),
- **rodzicielska, szkolna, w organizacji** itd.

## Cechy władzy politycznej
- dotyczy całego społeczeństwa (**powszechność**),
- jest **zwierzchnia** wobec innych władz na danym terytorium,
- ma **monopol na legalny przymus** (policja, wojsko, sądy),
- działa przez **prawo** i instytucje (formalizacja).

## Legitymizacja
**Legitymizacja** to uznanie władzy za prawowitą przez rządzonych. Nie myl z **legalnością** – zgodnością władzy z prawem. Typy panowania wg Webera:
- **tradycyjna** – oparta na zwyczaju i dziedziczeniu (monarchie),
- **charyzmatyczna** – oparta na niezwykłych cechach przywódcy,
- **legalna (racjonalna)** – oparta na prawie i procedurach (wybory) – typowa dla demokracji.

! Władza może być legalna, ale tracić legitymizację (np. przy masowych protestach), i odwrotnie – rewolucyjna władza bywa legitymizowana, choć niezgodna z dawnym prawem.`);
T('Władza', 'Możliwość narzucenia swojej woli innym i wpływania na ich zachowania, także wbrew ich oporowi (M. Weber).');
T('Legitymizacja władzy', 'Uznanie władzy za prawowitą i akceptacja jej przez rządzonych.');
T('Legalność władzy', 'Zgodność sposobu powstania i działania władzy z obowiązującym prawem.');
T('Legitymizacja charyzmatyczna', 'Typ panowania (Weber) oparty na wierze w nadzwyczajne cechy przywódcy.');
T('Legitymizacja tradycyjna', 'Typ panowania (Weber) oparty na zwyczaju, tradycji i dziedziczeniu władzy.');
T('Legitymizacja legalna (racjonalna)', 'Typ panowania (Weber) oparty na przekonaniu o prawomocności przepisów i procedur, np. wyborów.');
Q('Władza oparta na wierze w nadzwyczajne cechy przywódcy to – według Webera – legitymizacja:', ['tradycyjna', 'charyzmatyczna', 'legalna', 'ideologiczna'], 1, '');
Q('Uznanie władzy przez rządzonych za prawowitą to:', ['legalność', 'legitymizacja', 'suwerenność', 'kooptacja'], 1, 'Legalność to zgodność z prawem; legitymizacja – społeczna akceptacja.');
Q('Która cecha jest specyficzna dla władzy politycznej (państwowej)?', ['opiera się na więziach emocjonalnych', 'dysponuje monopolem na legalny przymus', 'obejmuje tylko członków jednej organizacji', 'nie korzysta z prawa'], 1, '');
TF('Władza wyłoniona w demokratycznych wyborach odwołuje się do legitymizacji legalnej.', true, '');
TF('Każda władza legalna jest zawsze legitymizowana.', false, 'Władza może być zgodna z prawem, ale stracić społeczne poparcie.');

R('III.4', 'charakteryzuje atrybuty państwa jako organizacji politycznej (terytorialność, przymusowość, suwerenność zewnętrzna i wewnętrzna); przedstawia cechy władzy państwowej', `
**Państwo** to organizacja polityczna obejmująca **ludność** zamieszkującą określone **terytorium**, podporządkowaną **suwerennej władzy** (trzy elementy wg G. Jellinka).

## Atrybuty (cechy) państwa
- **Terytorialność** – władza państwa obejmuje wyznaczony granicami obszar (ląd, wody, przestrzeń powietrzną i podziemną) i wszystkie znajdujące się na nim osoby.
- **Przymusowość** – przynależność do państwa jest niezależna od woli (nabywamy obywatelstwo zwykle przez urodzenie); państwo może egzekwować swoje decyzje przymusem.
- **Suwerenność** – niezależność władzy:
  - **wewnętrzna** – władza państwowa jest najwyższa na swoim terytorium, ma wyłączność stanowienia prawa,
  - **zewnętrzna** – państwo jest niezależne od innych państw i samo decyduje o swojej polityce (z zastrzeżeniem umów, które dobrowolnie zawarło).
- **Uniwersalność** (powszechność) – obejmuje wszystkich na danym terytorium.

## Cechy władzy państwowej
zwierzchnia, powszechna, suwerenna, wyposażona w aparat przymusu (monopol na legalne użycie siły – Weber), sformalizowana (działa na podstawie prawa), stała w czasie.

## Funkcje państwa
- **wewnętrzne**: prawodawcza, porządkowa, administracyjna, gospodarcza, socjalna, kulturalna,
- **zewnętrzne**: obrona, dyplomacja, współpraca międzynarodowa.`);
T('Państwo', 'Organizacja polityczna obejmująca ludność na określonym terytorium, podporządkowaną suwerennej władzy dysponującej aparatem przymusu.');
T('Suwerenność wewnętrzna', 'Zwierzchność władzy państwowej na własnym terytorium – nikt w państwie nie stoi ponad nią w stanowieniu prawa.');
T('Suwerenność zewnętrzna', 'Niezależność państwa od innych państw i podmiotów międzynarodowych w prowadzeniu własnej polityki.');
T('Terytorialność państwa', 'Cecha państwa polegająca na tym, że jego władza obejmuje obszar wyznaczony granicami i wszystkie znajdujące się tam osoby.');
T('Przymusowość państwa', 'Cecha państwa: przynależność do niego nie zależy od woli jednostki, a państwo może egzekwować swoje decyzje przymusem.');
Q('Niezależność państwa od innych państw w prowadzeniu polityki to:', ['suwerenność wewnętrzna', 'suwerenność zewnętrzna', 'terytorialność', 'przymusowość'], 1, '');
Q('Fakt, że obywatelstwo nabywamy zwykle przez urodzenie, a nie z wyboru, ilustruje atrybut:', ['terytorialności', 'przymusowości', 'suwerenności', 'legitymizacji'], 1, '');
Q('Trzy elementy państwa według G. Jellinka to:', ['terytorium, ludność, władza', 'naród, religia, język', 'parlament, rząd, sądy', 'konstytucja, armia, waluta'], 0, '');
TF('Monopol na legalne użycie siły jest jedną z cech władzy państwowej.', true, 'To słynna definicja państwa Maxa Webera.');

R('III.5', 'przedstawia najważniejsze teorie genezy państwa (Arystotelesa, teistyczna, umowy społecznej, podboju, marksistowska)', `
## Teoria Arystotelesa (naturalistyczna)
Państwo powstaje **naturalnie**, bo człowiek jest istotą społeczną: rodzina → wieś (gmina) → **polis**. Państwo jest celem rozwoju wspólnot.

## Teoria teistyczna (teokratyczna)
Państwo i władza pochodzą od **Boga**: „Nie ma władzy, która by nie pochodziła od Boga” (św. Paweł, *Rz 13*). Rozwijali ją św. Augustyn i Tomasz z Akwinu; w nowożytności posłużyła do uzasadnienia monarchii absolutnej (władza „z łaski Bożej”).

## Teoria umowy społecznej
Ludzie w **stanie natury** zawierają umowę i tworzą państwo:
- **Thomas Hobbes** („Lewiatan”, 1651) – stan natury to „wojna wszystkich ze wszystkimi”; ludzie oddają władzę suwerenowi w zamian za bezpieczeństwo,
- **John Locke** („Dwa traktaty o rządzie”) – państwo ma chronić prawa naturalne: **życie, wolność i własność**; gdy władza je łamie, lud może ją odwołać (prawo oporu),
- **J.-J. Rousseau** („Umowa społeczna”, 1762) – suwerenem jest lud, którego wyrazem jest **wola powszechna**.

## Teoria podboju (przemocy)
Państwo powstało, gdy jedna grupa (plemię, lud) podbiła inną i podporządkowała ją sobie – **L. Gumplowicz**, **F. Oppenheimer**.

## Teoria marksistowska (klasowa)
**Fryderyk Engels** („Pochodzenie rodziny, własności prywatnej i państwa”), **Karol Marks**: państwo powstało wraz z **własnością prywatną** i podziałem na **klasy**; jest narzędziem panowania klasy posiadającej. W społeczeństwie bezklasowym (komunizm) państwo ma **obumrzeć**.

! Matura często podaje fragment – szukaj słów-kluczy: „stan natury”, „umowa” → umowa społeczna; „klasy”, „własność prywatna” → marksizm; „łaska Boża” → teistyczna; „podbój plemion” → podboju.`);
T('Teoria umowy społecznej', 'Koncepcja, według której państwo powstało w wyniku umowy ludzi żyjących wcześniej w stanie natury (Hobbes, Locke, Rousseau).');
T('Stan natury', 'Hipotetyczny stan życia ludzi przed powstaniem państwa i prawa stanowionego; punkt wyjścia teorii umowy społecznej.');
T('Wola powszechna (volonté générale)', 'Pojęcie Rousseau: zbiorowa wola ludu nakierowana na dobro wspólne, będąca źródłem prawa.');
T('Teoria teistyczna genezy państwa', 'Pogląd, że państwo i władza mają boskie pochodzenie (św. Augustyn, Tomasz z Akwinu).');
T('Teoria podboju', 'Pogląd, że państwo powstało w wyniku podporządkowania jednej grupy przez drugą (L. Gumplowicz, F. Oppenheimer).');
T('Marksistowska teoria państwa', 'Pogląd Marksa i Engelsa, że państwo powstało wraz z własnością prywatną i podziałem klasowym jako narzędzie panowania klasy posiadającej.');
T('Lewiatan', 'Tytuł dzieła Hobbesa (1651) i metafora potężnego państwa, któremu ludzie oddają władzę w zamian za bezpieczeństwo.');
Q('„Pochodzenie rodziny, własności prywatnej i państwa” to dzieło:', ['Engelsa', 'Locke’a', 'Hobbesa', 'Gumplowicza'], 0, 'Fryderyk Engels, 1884 – klasyczny wykład marksistowskiej teorii państwa.');
Q('Według Locke’a państwo powinno przede wszystkim chronić:', ['wolę powszechną', 'życie, wolność i własność', 'wiarę i Kościół', 'interes klasy robotniczej'], 1, '');
Q('Który myśliciel opisał stan natury jako „wojnę wszystkich ze wszystkimi”?', ['Rousseau', 'Locke', 'Hobbes', 'Arystoteles'], 2, '');
Q('Ludwik Gumplowicz jest przedstawicielem teorii:', ['umowy społecznej', 'podboju', 'teistycznej', 'naturalistycznej'], 1, '');
Q('Według teorii marksistowskiej w społeczeństwie komunistycznym państwo:', ['się wzmocni', 'obumrze', 'stanie się teokracją', 'przyjmie formę monarchii'], 1, 'Gdy znikną klasy, państwo jako narzędzie panowania klasowego przestanie być potrzebne.');
TF('Według Arystotelesa państwo powstaje w sposób naturalny z rodzin i wsi.', true, '');
TF('Teoria umowy społecznej zakłada boskie pochodzenie władzy.', false, 'To cecha teorii teistycznej; umowa społeczna wywodzi władzę z woli ludzi.');

R('III.6', 'charakteryzuje przepisy prawa będące podstawą nadawania obywatelstwa polskiego', `
**Obywatelstwo** to stały węzeł prawny łączący osobę z państwem, z którego wynikają prawa i obowiązki.

## Podstawy prawne
- **Konstytucja RP, art. 34**: obywatelstwo polskie nabywa się przez **urodzenie z rodziców będących obywatelami polskimi**; inne sposoby określa ustawa. Obywatel **nie może utracić** obywatelstwa, chyba że sam się go **zrzeknie** (za zgodą Prezydenta).
- **Art. 137 Konstytucji**: Prezydent nadaje obywatelstwo i wyraża zgodę na zrzeczenie się go.
- **Ustawa z 2 kwietnia 2009 r. o obywatelstwie polskim**.

## Sposoby nabycia
1. **Z mocy prawa**:
   - urodzenie, gdy **co najmniej jeden rodzic** jest obywatelem polskim (**prawo krwi, *ius sanguinis***) – zasada główna,
   - urodzenie lub znalezienie dziecka na terytorium Polski, gdy rodzice są nieznani lub bez obywatelstwa (**prawo ziemi, *ius soli*** – pomocniczo),
   - przysposobienie (adopcja pełna) małoletniego przez obywatela polskiego.
2. **Nadanie przez Prezydenta RP** – na wniosek cudzoziemca, bez ustawowych warunków (swobodne uznanie).
3. **Uznanie za obywatela** (decyzja **wojewody**) – po spełnieniu warunków, m.in. co najmniej **3 lata pobytu stałego** i znajomość języka polskiego (min. B1); krócej np. dla małżonków obywateli i osób polskiego pochodzenia; 10 lat nieprzerwanego legalnego pobytu przy stabilnym źródle utrzymania.
4. **Przywrócenie** obywatelstwa (osobom, które je utraciły przed 1999 r.).
5. **Repatriacja** (ustawa o repatriacji).

! Polska stosuje przede wszystkim **ius sanguinis**; **ius soli** dominuje np. w USA i Kanadzie. Stan prawny: 2026 r. (zgłaszano projekty wydłużenia okresu pobytu – śledź zmiany).`);
T('Obywatelstwo', 'Stały węzeł prawny łączący osobę z państwem, z którego wynikają wzajemne prawa i obowiązki.');
T('Ius sanguinis (prawo krwi)', 'Zasada nabycia obywatelstwa przez urodzenie z rodziców będących obywatelami danego państwa – podstawowa zasada w Polsce.');
T('Ius soli (prawo ziemi)', 'Zasada nabycia obywatelstwa przez urodzenie na terytorium danego państwa (np. USA); w Polsce stosowana pomocniczo.');
T('Uznanie za obywatela polskiego', 'Sposób nabycia obywatelstwa decyzją wojewody po spełnieniu warunków ustawowych (m.in. okres pobytu, znajomość języka polskiego).');
T('Nadanie obywatelstwa', 'Prerogatywa Prezydenta RP (art. 137 Konstytucji) – nadanie obywatelstwa polskiego cudzoziemcowi bez ustawowych warunków.');
Q('Kto nadaje obywatelstwo polskie?', ['Prezes Rady Ministrów', 'Prezydent RP', 'Sejm', 'Minister spraw zagranicznych'], 1, 'Art. 137 Konstytucji – to prerogatywa (nie wymaga kontrasygnaty).');
Q('Kto wydaje decyzję o uznaniu cudzoziemca za obywatela polskiego?', ['wojewoda', 'Prezydent RP', 'starosta', 'Rzecznik Praw Obywatelskich'], 0, '');
Q('Nabycie obywatelstwa przez urodzenie z rodziców-obywateli to zasada:', ['ius soli', 'ius sanguinis', 'ius gentium', 'ius commune'], 1, '');
Q('Obywatel polski może utracić obywatelstwo:', ['wyrokiem sądu karnego', 'decyzją wojewody za długi pobyt za granicą', 'tylko gdy sam się go zrzeknie (za zgodą Prezydenta)', 'automatycznie po przyjęciu innego obywatelstwa'], 2, 'Art. 34 ust. 2 Konstytucji.');
TF('Przyjęcie obywatelstwa innego państwa powoduje automatyczną utratę obywatelstwa polskiego.', false, 'Polskie prawo dopuszcza wielokrotne obywatelstwo; wobec RP osoba jest traktowana wyłącznie jako obywatel polski.');
TF('Zasada ius soli jest w Polsce stosowana pomocniczo, np. wobec dzieci znalezionych na terytorium RP.', true, '');

R('III.7', 'przedstawia różne koncepcje narodu (polityczną i etniczno-kulturową); charakteryzuje czynniki narodotwórcze i sprzyjające zachowaniu tożsamości narodowej', `
**Naród** to wspólnota ludzi świadomych swojej odrębności, połączonych wspólną historią, kulturą, często językiem i terytorium.

## Dwie koncepcje narodu
- **Polityczna (obywatelska, „francuska”)** – naród to wspólnota **obywateli państwa**, niezależnie od pochodzenia; łączy ich wspólne państwo, prawo i wola wspólnego życia. E. Renan: naród to „codzienny plebiscyt”.
- **Etniczno-kulturowa („niemiecka”)** – naród to wspólnota **pochodzenia, języka, kultury, tradycji i historii**, która może istnieć bez własnego państwa (np. Polacy w okresie zaborów). J. G. Herder – duch narodu wyrażany w języku.

## Czynniki narodotwórcze
wspólna historia i pamięć zbiorowa, język, kultura (literatura, sztuka, obyczaje), religia, terytorium (ojczyzna), wspólne symbole, państwowość, poczucie odrębności i więzi, wspólne cele i interesy.

## Co sprzyja zachowaniu tożsamości narodowej?
edukacja i nauczanie języka ojczystego, kultywowanie tradycji i świąt, instytucje kultury, Kościoły, organizacje i media narodowe, pamięć o historii (pomniki, muzea), w diasporze – organizacje polonijne i szkoły sobotnie.

Konstytucja RP w preambule mówi o „Narodzie Polskim – wszystkich obywatelach Rzeczypospolitej” – to ujęcie **polityczne**, ale preambuła odwołuje się też do kultury i dziedzictwa.`);
T('Naród', 'Wspólnota ludzi świadomych swojej odrębności, połączonych wspólną historią, kulturą, zwykle językiem i więzią z terytorium.');
T('Polityczna koncepcja narodu', 'Ujęcie narodu jako wspólnoty obywateli państwa, niezależnie od ich pochodzenia etnicznego (tzw. model francuski).');
T('Etniczno-kulturowa koncepcja narodu', 'Ujęcie narodu jako wspólnoty pochodzenia, języka, kultury i tradycji, mogącej istnieć bez państwa (tzw. model niemiecki).');
T('Czynniki narodotwórcze', 'Elementy budujące naród: wspólna historia, język, kultura, religia, terytorium, symbole, świadomość narodowa.');
T('Tożsamość narodowa', 'Poczucie przynależności do narodu i identyfikacji z jego kulturą, historią i wartościami.');
Q('Ujęcie narodu jako wspólnoty wszystkich obywateli państwa, niezależnie od pochodzenia, to koncepcja:', ['etniczno-kulturowa', 'polityczna', 'plemienna', 'rasowa'], 1, '');
Q('Określenie narodu jako „codziennego plebiscytu” pochodzi od:', ['Ernesta Renana', 'J. G. Herdera', 'Romana Dmowskiego', 'Maxa Webera'], 0, 'Renan, wykład „Czym jest naród?” (1882).');
TF('W etniczno-kulturowej koncepcji naród może istnieć bez własnego państwa.', true, 'Przykład: Polacy w czasie zaborów.');

R('III.8', 'charakteryzuje zmiany w strukturze narodowościowej Polski po 1939 roku oraz ich kulturowe, polityczne i społeczne konsekwencje', `
## II Rzeczpospolita
Według spisu z 1931 r. ok. **1/3 mieszkańców** należała do mniejszości: Ukraińcy (ok. 14%), Żydzi (ok. 9–10%), Białorusini, Niemcy i inni.

## Przyczyny zmian po 1939 r.
- **Holokaust** – zagłada ok. 3 mln polskich Żydów,
- zbrodnie i deportacje okupantów (niemieckiego i sowieckiego), straty ludności polskiej,
- **zmiana granic** (Jałta, Poczdam 1945) – utrata Kresów Wschodnich, uzyskanie ziem zachodnich i północnych,
- **przesiedlenia**: wysiedlenie Niemców (kilka mln), „repatriacja” Polaków z ZSRS, wymiana ludności z Ukraińską i Białoruską SRR,
- **akcja „Wisła”** (1947) – przymusowe przesiedlenie Ukraińców i Łemków na ziemie zachodnie i północne,
- emigracja Żydów po 1968 r.

## Konsekwencje
- Polska stała się państwem niemal **jednolitym narodowo** (wg spisów ok. 97–98% Polaków),
- **kulturowe**: utrata wielokulturowości, zniknięcie świata sztetli, zmiana krajobrazu kulturowego miast (Wrocław, Gdańsk, Szczecin), integracja przesiedleńców na „Ziemiach Odzyskanych”,
- **polityczne**: brak silnych konfliktów narodowościowych, ale polityka asymilacji i ograniczania praw mniejszości w PRL; po 1989 r. – uznanie i ochrona mniejszości,
- **społeczne**: wykorzenienie i budowa nowych wspólnot lokalnych, trauma przesiedleń.

Po 2014, a zwłaszcza po 2022 r. – duża imigracja z Ukrainy i Białorusi znów zwiększa różnorodność społeczną (choć nie zmienia struktury mniejszości narodowych w rozumieniu ustawy).`);
T('Akcja „Wisła”', 'Przymusowe przesiedlenie w 1947 r. ludności ukraińskiej i łemkowskiej z południowo-wschodniej Polski na ziemie zachodnie i północne.');
T('Holokaust (Szoa)', 'Zaplanowana przez III Rzeszę zagłada Żydów europejskich w czasie II wojny światowej; zginęło ok. 6 mln Żydów, w tym ok. 3 mln obywateli polskich.');
T('Ziemie Odzyskane', 'Propagandowa nazwa ziem zachodnich i północnych przyłączonych do Polski w 1945 r., zasiedlanych przez przesiedleńców.');
Q('Akcja „Wisła” w 1947 r. dotyczyła przesiedlenia:', ['Niemców', 'Ukraińców i Łemków', 'Żydów', 'Litwinów'], 1, '');
Q('Jaki odsetek ludności II RP stanowiły mniejszości narodowe?', ['ok. 5%', 'ok. 15%', 'ok. 1/3', 'ok. 2/3'], 2, 'Spis 1931: ok. 31% ludności deklarowało język ojczysty inny niż polski.');
TF('Po II wojnie światowej Polska stała się państwem niemal jednolitym narodowo.', true, '');

R('III.9', 'wymienia największe mniejszości narodowe w Rzeczypospolitej Polskiej w rozumieniu ustawy z dnia 6 stycznia 2005 r. o mniejszościach narodowych i etnicznych oraz o języku regionalnym', `
## Definicje z ustawy (2005)
- **Mniejszość narodowa** – grupa obywateli polskich, która jest mniej liczna od reszty ludności, różni się językiem, kulturą lub tradycją, dąży do ich zachowania, ma świadomość historycznej wspólnoty narodowej, zamieszkuje Polskę co najmniej **100 lat** i **utożsamia się z narodem zorganizowanym we własnym państwie**.
- **Mniejszość etniczna** – spełnia te same warunki, ale **nie utożsamia się z narodem posiadającym własne państwo**.

## Lista ustawowa
- **9 mniejszości narodowych**: białoruska, czeska, litewska, niemiecka, ormiańska, rosyjska, słowacka, ukraińska, żydowska,
- **4 mniejszości etniczne**: karaimska, łemkowska, romska, tatarska,
- **język regionalny**: **kaszubski**.

## Największe (Narodowy Spis Powszechny 2021, deklaracje)
- **niemiecka** – ok. 144 tys. (głównie Opolszczyzna i Śląsk),
- **ukraińska** – ok. 82 tys. (rozproszona: Warmia i Mazury, Pomorze, Podkarpacie),
- **białoruska** – ok. 57 tys. (Podlasie, zwł. pow. hajnowski),
- dalej m.in. romska, łemkowska, rosyjska, litewska (Sejneńszczyzna).

! Śląsk: ok. 586 tys. osób zadeklarowało w 2021 r. narodowość śląską, ale Ślązacy **nie są** uznani za mniejszość w rozumieniu ustawy, a język śląski nie ma statusu języka regionalnego.`);
T('Mniejszość narodowa (wg ustawy z 2005 r.)', 'Grupa obywateli polskich mniej liczna od reszty ludności, różniąca się językiem, kulturą lub tradycją, zamieszkująca Polskę od co najmniej 100 lat i utożsamiająca się z narodem zorganizowanym we własnym państwie.');
T('Mniejszość etniczna (wg ustawy z 2005 r.)', 'Grupa spełniająca warunki mniejszości narodowej, ale nieutożsamiająca się z narodem posiadającym własne państwo (np. Romowie, Łemkowie, Tatarzy, Karaimi).');
T('Język regionalny', 'Język tradycyjnie używany na danym obszarze przez część obywateli, niebędący dialektem języka urzędowego ani językiem migrantów; w Polsce – kaszubski.');
Q('Która mniejszość jest w Polsce najliczniejsza według spisu 2021?', ['ukraińska', 'białoruska', 'niemiecka', 'romska'], 2, 'Ok. 144 tys. deklaracji.');
Q('Który z wymienionych języków ma w Polsce status języka regionalnego?', ['śląski', 'kaszubski', 'łemkowski', 'góralski'], 1, 'Jedynym językiem regionalnym w ustawie jest kaszubski.');
Q('Która z grup jest w Polsce mniejszością ETNICZNĄ?', ['Litwini', 'Łemkowie', 'Słowacy', 'Ormianie'], 1, 'Mniejszości etniczne: karaimska, łemkowska, romska, tatarska.');
Q('Ile mniejszości narodowych wymienia ustawa z 2005 r.?', ['4', '9', '13', '15'], 1, '9 narodowych i 4 etniczne – razem 13.');
TF('Ślązacy są mniejszością etniczną w rozumieniu ustawy z 2005 r.', false, 'Mimo licznych deklaracji narodowości śląskiej ustawa ich nie wymienia.');
TF('Mniejszość narodowa musi zamieszkiwać obecne terytorium Polski od co najmniej 100 lat.', true, '');

R('III.10', 'charakteryzuje obecną politykę państwa polskiego wobec mniejszości narodowych i etnicznych oraz społeczności posługującej się językiem regionalnym, wychodząc od postanowień Konstytucji RP z 1997 r.', `
## Konstytucja RP
- **art. 35** – RP zapewnia obywatelom należącym do mniejszości narodowych i etnicznych **wolność zachowania i rozwoju własnego języka, obyczajów, tradycji i kultury**; prawo do tworzenia własnych instytucji edukacyjnych, kulturalnych i religijnych oraz do uczestnictwa w sprawach dotyczących ich tożsamości,
- **art. 27** – językiem urzędowym jest **polski**, co nie narusza praw mniejszości wynikających z umów międzynarodowych,
- **art. 32** – zakaz dyskryminacji.

## Rozwiązania ustawowe i praktyka
- **język pomocniczy** w gminach, gdzie mniejszość stanowi min. **20%** mieszkańców (wpisanych do rejestru) – można w nim załatwiać sprawy w urzędzie,
- **dwujęzyczne nazwy** miejscowości i obiektów (np. na Opolszczyźnie, Podlasiu, Kaszubach),
- **nauczanie języka mniejszości** w szkołach (subwencja oświatowa),
- **dotacje na kulturę** (wydawnictwa, festiwale, media),
- **Komisja Wspólna Rządu i Mniejszości Narodowych i Etnicznych**,
- **ordynacja wyborcza** – komitety mniejszości narodowych są zwolnione z 5% progu w wyborach do Sejmu (z tego korzystała Mniejszość Niemiecka),
- prawo do używania imion i nazwisk w brzmieniu języka mniejszości.

Polska ratyfikowała **Konwencję ramową Rady Europy o ochronie mniejszości narodowych** i **Europejską kartę języków regionalnych lub mniejszościowych**.`);
T('Język pomocniczy', 'Język mniejszości lub regionalny, który może być używany w urzędzie gminy obok polskiego, gdy mniejszość stanowi co najmniej 20% mieszkańców gminy.');
T('Zwolnienie z progu wyborczego', 'Przywilej komitetów wyborczych mniejszości narodowych, które nie muszą przekroczyć 5% progu w wyborach do Sejmu.');
Q('Wolność zachowania języka, obyczajów i kultury mniejszości gwarantuje artykuł Konstytucji:', ['27', '32', '35', '53'], 2, '');
Q('Język mniejszości może być językiem pomocniczym w gminie, jeśli mniejszość stanowi co najmniej:', ['5% mieszkańców', '10% mieszkańców', '20% mieszkańców', '50% mieszkańców'], 2, '');
TF('Komitety wyborcze mniejszości narodowych mogą być zwolnione z 5% progu w wyborach do Sejmu.', true, '');

R('III.11', 'wymienia najważniejsze postaci z kręgu mniejszości narodowych, etnicznych oraz społeczności posługującej się językiem regionalnym o wybitnym zaangażowaniu we wzbogacanie także polskiej kultury', `
Przykładowe postaci (warto znać kilka i umieć podać, czym się zasłużyły):

- **Kaszubi**: **Florian Ceynowa** (XIX w., budziciel tożsamości kaszubskiej, twórca pisowni), **Aleksander Majkowski** („Życie i przygody Remusa” – kaszubska epopeja narodowa), **Józef Wybicki** (autor słów hymnu, pochodzenia kaszubskiego).
- **Łemkowie**: **Nikifor Krynicki** (Epifaniusz Drowniak) – malarz prymitywista z Krynicy; **Bohdan Ihor Antonycz** – poeta.
- **Romowie**: **Bronisława Wajs „Papusza”** – poetka romska, odkryta przez Jerzego Ficowskiego.
- **Żydzi (pochodzenia żydowskiego)**: **Julian Tuwim**, **Bruno Schulz**, **Bolesław Leśmian**, **Janusz Korczak**, **Isaac Bashevis Singer** (noblista piszący w jidysz), **Marek Edelman**.
- **Tatarzy**: rody tatarskie w wojsku polskim; m.in. **Maciej Musa Konopacki** – tłumacz Koranu na polski.
- **Ormianie**: kupcy i mecenasi Lwowa; abp **Józef Teodorowicz**.
- **Niemcy**: m.in. **Samuel Bogumił Linde** (autor „Słownika języka polskiego”), **Oskar Kolberg** (etnograf), rody przemysłowców łódzkich (**Scheiblerowie**, **Geyerowie**).
- **Białorusini, Litwini, Ukraińcy**: wielu twórców związanych z dawną Rzeczpospolitą; współcześnie np. ukraińska społeczność w Przemyślu, białoruskie festiwale na Podlasiu.

! Wymieniaj postać + grupę + dokonanie: „Nikifor – Łemko – malarz prymitywista”.`);
T('Papusza', 'Bronisława Wajs (1908/1910–1987), romska poetka piszącą w języku romani; jej wiersze tłumaczył Jerzy Ficowski.');
T('Nikifor Krynicki', 'Epifaniusz Drowniak (1895–1968), Łemko, jeden z najbardziej znanych malarzy prymitywistów w Polsce.');
Q('Nikifor Krynicki – wybitny malarz prymitywista – wywodził się z mniejszości:', ['tatarskiej', 'łemkowskiej', 'karaimskiej', 'niemieckiej'], 1, '');
Q('„Życie i przygody Remusa” to dzieło związane z kulturą:', ['kaszubską', 'romską', 'łemkowską', 'ormiańską'], 0, 'Autor: Aleksander Majkowski.');
Q('Bronisława Wajs „Papusza” to poetka:', ['żydowska', 'romska', 'białoruska', 'litewska'], 1, '');

R('III.12', 'wyjaśnia kwestię akulturacji i asymilacji grup mniejszościowych, w tym migranckich; wykazuje, że rodzaj stosowanej polityki państwa w różnym stopniu i kierunku wpływa na te zjawiska', `
- **Akulturacja** – przejmowanie elementów innej kultury (języka, zwyczajów) w wyniku kontaktu, **przy zachowaniu** własnej tożsamości.
- **Asymilacja** – stopniowe **wtopienie się** w społeczeństwo większościowe i utrata dawnej tożsamości (może być dobrowolna lub wymuszona).
- **Integracja** – uczestnictwo w życiu społeczeństwa przyjmującego przy zachowaniu własnej kultury.
- **Separacja / marginalizacja** – życie obok społeczeństwa większościowego (getta etniczne) albo wypadnięcie z obu kultur.

(Model strategii akulturacyjnych J. W. Berry’ego: integracja, asymilacja, separacja, marginalizacja.)

## Polityka państwa
- **asymilacyjna** („tygiel”, *melting pot*) – oczekuje przyjęcia kultury większości; np. Francja (model republikański), dawniej USA; w skrajnej formie – **przymusowa asymilacja** (np. rusyfikacja i germanizacja w zaborach),
- **wielokulturowa** (*multikulturalizm*, „sałatka”) – wspiera zachowanie odrębności grup; np. Kanada, Australia, dawniej Wielka Brytania i Szwecja,
- **integracyjna** – kursy języka, edukacja obywatelska, rynek pracy przy poszanowaniu odrębności (dziś dominuje w UE),
- **segregacyjna / wykluczająca** – ograniczanie praw, gastarbeiterzy bez perspektywy obywatelstwa (np. dawniej RFN).

Skutki: zbyt silny nacisk na asymilację budzi opór i konflikty, brak polityki integracyjnej sprzyja powstawaniu gett i napięć.`);
T('Akulturacja', 'Przejmowanie elementów innej kultury w wyniku kontaktu z nią, przy zachowaniu własnej tożsamości.');
T('Asymilacja', 'Proces wtapiania się jednostki lub grupy w społeczeństwo większościowe, prowadzący do utraty pierwotnej tożsamości kulturowej.');
T('Integracja (migrantów)', 'Uczestnictwo w życiu społeczeństwa przyjmującego przy jednoczesnym zachowaniu własnej kultury.');
T('Multikulturalizm', 'Polityka i ideologia uznająca i wspierająca współistnienie wielu kultur w jednym państwie.');
T('Melting pot (tygiel)', 'Model, w którym różne grupy imigrantów stapiają się we wspólną kulturę narodu przyjmującego (klasycznie USA).');
Q('Grupa migrantów uczy się języka i zwyczajów kraju przyjmującego, ale zachowuje własną kulturę. To przykład:', ['asymilacji', 'integracji/akulturacji', 'separacji', 'marginalizacji'], 1, '');
Q('Model wielokulturowości jest kojarzony przede wszystkim z polityką:', ['Kanady', 'Francji', 'Korei Północnej', 'Japonii'], 0, 'Kanada jako pierwsza oficjalnie przyjęła politykę multikulturalizmu (1971).');
TF('Asymilacja oznacza zachowanie przez mniejszość pełnej odrębności kulturowej.', false, 'Asymilacja to wtopienie się w kulturę większości.');

SEC('IV', 'Społeczeństwa i socjalizacja');

R('IV.1', 'charakteryzuje społeczeństwa zbieracko-łowieckie, nomadyczne i rolnicze; charakteryzuje wybraną współczesną społeczność tego typu', `
## Społeczeństwa zbieracko-łowieckie
małe (kilkadziesiąt osób) grupy, **koczowniczy** tryb życia, zdobywanie pożywienia przez zbieractwo, łowiectwo i rybołówstwo, brak nadwyżek i własności, **niewielkie nierówności**, podział pracy według płci i wieku, władza nieformalna (starszyzna). Dziś np. **San (Buszmeni)** na pustyni Kalahari, **Hadza** w Tanzanii, ludy Amazonii, Aborygeni (część).

## Społeczeństwa nomadyczne (pasterskie)
**wędrowne pasterstwo** – przemieszczanie się ze stadami za paszą, większe grupy (plemiona, klany), posiadanie zwierząt jako bogactwo → **nierówności**, silna rola wodzów i więzi rodowych, wojowniczość. Dziś: **Beduini** (Bliski Wschód), **Masajowie** (Kenia, Tanzania), **Tuaregowie** (Sahara), pasterze mongolscy, **Saamowie** (renifery, Skandynawia).

## Społeczeństwa rolnicze (agrarne)
**osiadły** tryb życia, uprawa ziemi i hodowla, **nadwyżki** żywności → rozwój rzemiosła, handlu, miast i państwa; wyraźne **hierarchie** (np. stany: szlachta, duchowieństwo, chłopi), znaczenie własności ziemi, tradycji i religii. Dziś: wiejskie społeczności m.in. w Afryce Subsaharyjskiej, Azji Południowej.`);
T('Społeczeństwo zbieracko-łowieckie', 'Mała, koczownicza wspólnota zdobywająca pożywienie przez zbieractwo i łowiectwo, o niewielkich nierównościach.');
T('Społeczeństwo nomadyczne (pasterskie)', 'Społeczność utrzymująca się z wędrownego pasterstwa, przemieszczająca się ze stadami; np. Beduini, Masajowie.');
T('Społeczeństwo rolnicze (agrarne)', 'Osiadłe społeczeństwo utrzymujące się z uprawy ziemi i hodowli, wytwarzające nadwyżki, zhierarchizowane.');
Q('Masajowie z Kenii i Tanzanii to przykład społeczności:', ['zbieracko-łowieckiej', 'nomadycznej (pasterskiej)', 'przemysłowej', 'postindustrialnej'], 1, '');
Q('Które społeczeństwa charakteryzują się najmniejszymi nierównościami majątkowymi?', ['rolnicze', 'zbieracko-łowieckie', 'przemysłowe', 'feudalne'], 1, 'Brak nadwyżek i własności ogranicza nierówności.');
TF('Pojawienie się nadwyżek żywności w społeczeństwach rolniczych sprzyjało powstawaniu miast i państw.', true, '');

R('IV.2', 'charakteryzuje wiejską społeczność tradycyjną; wskazuje na różnice między społeczeństwem przemysłowym i poprzemysłowym', `
## Wiejska społeczność tradycyjna
mała, wszyscy się znają (kontakty osobiste), silne więzi sąsiedzkie i rodzinne (rodzina wielopokoleniowa), praca na roli jako podstawa utrzymania, **silna kontrola społeczna**, przywiązanie do **tradycji, religii i obrzędów**, niska ruchliwość społeczna, autorytet starszyzny i proboszcza. F. Tönnies nazywał taki typ **wspólnotą** (*Gemeinschaft*), w przeciwieństwie do **zrzeszenia** (*Gesellschaft*) – społeczeństwa nowoczesnego.

## Przemysłowe vs poprzemysłowe
| | **Przemysłowe** | **Poprzemysłowe (postindustrialne)** |
|---|---|---|
| Dominujący sektor | przemysł (fabryki) | **usługi**, wiedza, informacja |
| Kluczowy zasób | kapitał, maszyny, surowce | **wiedza, informacja, innowacje** |
| Praca | masowa, taśmowa (fordyzm) | elastyczna, zdalna, specjalistyczna |
| Klasy | robotnicy i kapitaliści | klasa średnia, profesjonaliści, prekariat |
| Produkcja | masowa, standaryzowana | zindywidualizowana, cyfrowa |
| Miejsce | urbanizacja, miasta przemysłowe | społeczeństwo sieci, globalizacja |

Autorzy: **Daniel Bell** („Nadejście społeczeństwa postindustrialnego”), **Alvin Toffler** („Trzecia fala”), **Manuel Castells** (społeczeństwo sieci).`);
T('Gemeinschaft i Gesellschaft', 'Typologia F. Tönniesa: wspólnota (oparta na więziach naturalnych, tradycji) i zrzeszenie (oparte na interesie, umowie, formalnych relacjach).');
T('Społeczeństwo przemysłowe', 'Społeczeństwo, w którym dominuje produkcja przemysłowa, praca w fabrykach, urbanizacja i masowa produkcja.');
T('Społeczeństwo poprzemysłowe (postindustrialne)', 'Społeczeństwo, w którym dominują usługi, a kluczowym zasobem są wiedza i informacja (D. Bell).');
T('Społeczeństwo informacyjne', 'Społeczeństwo, w którym wytwarzanie, przetwarzanie i przekazywanie informacji jest główną podstawą gospodarki i życia społecznego.');
Q('Głównym zasobem w społeczeństwie poprzemysłowym jest:', ['ziemia', 'surowce mineralne', 'wiedza i informacja', 'siła mięśni'], 2, '');
Q('Silna kontrola społeczna, kontakty osobiste i przywiązanie do tradycji to cechy:', ['metropolii', 'wiejskiej społeczności tradycyjnej', 'społeczeństwa sieci', 'korporacji'], 1, '');
TF('W społeczeństwie poprzemysłowym większość pracujących zatrudniona jest w usługach.', true, '');

R('IV.3', 'porównuje modele socjalizacji charakterystyczne dla własnej grupy wiekowej i pokolenia rodziców; wyjaśnia zjawisko socjalizacji odwróconej', `
**Socjalizacja** to proces uczenia się norm, wartości, ról i wzorów zachowań, dzięki któremu człowiek staje się członkiem społeczeństwa.
- **pierwotna** – w dzieciństwie, głównie w rodzinie,
- **wtórna** – w szkole, grupie rówieśniczej, pracy, przez media.

## Porównanie pokoleń
| | Pokolenie rodziców (X/Y) | Pokolenie Z / Alfa |
|---|---|---|
| Główne agendy | rodzina, szkoła, Kościół, podwórko | rodzina, rówieśnicy, **internet i media społecznościowe** |
| Autorytety | rodzice, nauczyciele | również influencerzy, twórcy internetowi |
| Komunikacja | twarzą w twarz, telefon stacjonarny | komunikatory, smartfon, stała łączność |
| Wartości | stabilność, praca na etacie | elastyczność, samorealizacja, work-life balance |

## Socjalizacja odwrócona
Sytuacja, w której to **młodsze pokolenie uczy starsze** – np. dzieci uczą rodziców obsługi smartfona, aplikacji, nowych zwyczajów i języka. Występuje w czasach szybkich zmian technologicznych i kulturowych. **Margaret Mead** nazwała kulturę, w której starsi uczą się od młodszych, **kulturą prefiguratywną** (wobec postfiguratywnej – młodzi uczą się od starszych, i kofiguratywnej – od rówieśników).`);
T('Socjalizacja', 'Proces, w którym jednostka uczy się norm, wartości, ról i wzorów zachowań, stając się członkiem społeczeństwa.');
T('Socjalizacja pierwotna', 'Socjalizacja w dzieciństwie, dokonująca się głównie w rodzinie; kształtuje podstawy osobowości.');
T('Socjalizacja wtórna', 'Socjalizacja w późniejszych etapach życia – w szkole, grupach rówieśniczych, pracy, przez media.');
T('Socjalizacja odwrócona', 'Proces, w którym młodsze pokolenie przekazuje starszemu wiedzę i umiejętności (np. cyfrowe).');
T('Kultura prefiguratywna', 'Pojęcie M. Mead: typ kultury, w której starsi uczą się od młodszych (w odróżnieniu od post- i kofiguratywnej).');
T('Agendy socjalizacji', 'Instytucje i grupy prowadzące socjalizację: rodzina, szkoła, grupa rówieśnicza, media, Kościół, miejsce pracy.');
Q('Wnuczka uczy babcię obsługi bankowości mobilnej. To przykład:', ['socjalizacji pierwotnej', 'socjalizacji odwróconej', 'resocjalizacji', 'akulturacji'], 1, '');
Q('Pojęcie kultury prefiguratywnej wprowadziła:', ['Hannah Arendt', 'Margaret Mead', 'Maria Ossowska', 'Simone de Beauvoir'], 1, '');
TF('Socjalizacja pierwotna dokonuje się głównie w grupie rówieśniczej i w pracy.', false, 'Socjalizacja pierwotna to przede wszystkim rodzina.');

R('IV.4', 'wyjaśnia pojęcie kapitału społecznego i charakteryzuje jego znaczenie dla rozwoju państwa i społeczeństwa', `
**Kapitał społeczny** to zasoby tkwiące w **sieciach relacji** między ludźmi: **zaufanie**, wspólne normy, gotowość do współpracy, zaangażowanie w życie wspólnoty.

- **Robert Putnam** („Samotna gra w kręgle”) – kapitał społeczny to cechy organizacji społecznej (sieci, normy, zaufanie) ułatwiające współpracę dla wspólnej korzyści. Rozróżnia kapitał **pomostowy** (*bridging* – łączy różne grupy) i **wiążący** (*bonding* – zamyka się w obrębie grupy, np. rodziny, klanu).
- **Pierre Bourdieu** – kapitał społeczny jako zasób jednostki (znajomości), obok kapitału ekonomicznego i kulturowego.
- **James Coleman**, **Francis Fukuyama** („Zaufanie”).

## Znaczenie
- wysoki kapitał społeczny → sprawniejsza demokracja, aktywność obywatelska, niższe koszty transakcji w gospodarce, mniejsza korupcja, szybszy rozwój (np. kraje skandynawskie),
- niski → nieufność, „familizm amoralny” (lojalność tylko wobec rodziny), słabe instytucje.

## Polska
Kapitał społeczny w Polsce jest stosunkowo niski: według CBOS (luty 2026) tylko **ok. 1/4 Polaków** uważa, że większości ludzi można ufać, a ok. **3/4**, że trzeba być ostrożnym. Przeważa kapitał **wiążący** (rodzina, znajomi) nad **pomostowym**.`);
T('Kapitał społeczny', 'Zasoby wynikające z sieci relacji społecznych – zaufanie, wspólne normy i gotowość do współpracy – ułatwiające wspólne działanie.');
T('Kapitał pomostowy (bridging)', 'Kapitał społeczny łączący ludzi z różnych grup i środowisk; sprzyja otwartości i współpracy.');
T('Kapitał wiążący (bonding)', 'Kapitał społeczny oparty na silnych więziach w obrębie zamkniętej grupy (rodzina, klan).');
T('Zaufanie społeczne', 'Przekonanie, że inni ludzie i instytucje działają uczciwie i można na nich polegać.');
Q('Autorem książki „Samotna gra w kręgle”, poświęconej kapitałowi społecznemu, jest:', ['Robert Putnam', 'Pierre Bourdieu', 'Max Weber', 'Anthony Giddens'], 0, '');
Q('Kapitał społeczny łączący ludzi z różnych środowisk to kapitał:', ['wiążący', 'pomostowy', 'ekonomiczny', 'kulturowy'], 1, '');
TF('Wysoki poziom zaufania społecznego sprzyja rozwojowi gospodarczemu i demokracji.', true, '');

SEC('V', 'Różnice społeczne');

R('V.1', 'podaje przykłady i wyjaśnia uwarunkowania pionowej i poziomej ruchliwości społecznej', `
**Ruchliwość (mobilność) społeczna** to zmiana pozycji jednostki lub grupy w strukturze społecznej (P. Sorokin).

## Rodzaje
- **pionowa** – zmiana pozycji na wyższą (**awans**) lub niższą (**degradacja**): np. syn robotnika zostaje lekarzem; przedsiębiorca bankrutuje,
- **pozioma** – zmiana pozycji na równorzędną: np. nauczyciel zmienia szkołę, lekarz przenosi się z Krakowa do Gdańska, zmiana wyznania,
- **międzypokoleniowa** – porównanie pozycji dzieci i rodziców,
- **wewnątrzpokoleniowa** – zmiana w ciągu życia jednej osoby,
- **indywidualna** i **grupowa** (np. awans całej grupy zawodowej).

## Uwarunkowania
**wykształcenie** (najważniejszy „kanał” awansu), pochodzenie społeczne i kapitał kulturowy rodziny, zamożność, miejsce zamieszkania (wieś – miasto), płeć, kontakty (kapitał społeczny), zdolności i pracowitość, sytuacja gospodarcza (rozwój, kryzysy), zmiany ustrojowe (np. 1945, 1989), migracje, polityka państwa (stypendia, bezpłatne studia).

Społeczeństwa **otwarte** (duża ruchliwość, merytokracja) vs **zamknięte** (np. kastowe, stanowe).`);
T('Ruchliwość społeczna', 'Zmiana pozycji jednostki lub grupy w strukturze społecznej.');
T('Ruchliwość pionowa', 'Przejście na wyższą (awans) lub niższą (degradacja) pozycję społeczną.');
T('Ruchliwość pozioma', 'Zmiana pozycji społecznej na inną, ale równorzędną (np. zmiana miejsca pracy na podobne stanowisko).');
T('Ruchliwość międzypokoleniowa', 'Różnica między pozycją społeczną dzieci a pozycją ich rodziców.');
T('Społeczeństwo otwarte (w socjologii)', 'Społeczeństwo o dużej ruchliwości społecznej, w którym pozycję zdobywa się głównie dzięki osiągnięciom.');
Q('Nauczyciel przeprowadza się i podejmuje pracę w szkole w innym mieście na takim samym stanowisku. To ruchliwość:', ['pionowa', 'pozioma', 'międzypokoleniowa', 'grupowa'], 1, '');
Q('Córka rolnika zostaje profesorem uniwersytetu. To przykład ruchliwości:', ['poziomej', 'pionowej międzypokoleniowej', 'pionowej w dół', 'terytorialnej'], 1, '');
Q('Który czynnik uznaje się za najważniejszy kanał awansu społecznego we współczesnych społeczeństwach?', ['wykształcenie', 'wyznanie', 'kolor oczu', 'kolejność urodzenia'], 0, '');
TF('Społeczeństwo kastowe jest przykładem społeczeństwa otwartego.', false, 'Kasty to przykład społeczeństwa zamkniętego, z bardzo małą ruchliwością.');

R('V.2', 'analizuje sposoby adaptacji klas społecznych do zmian społeczno-gospodarczych w RP; wskazuje na przyczyny degradacji i awansu społecznego przedstawicieli klas społecznych', `
Transformacja ustrojowa po **1989 r.** (przejście do gospodarki rynkowej) zmieniła położenie wielu grup.

## Wygrani transformacji (awans)
- **przedsiębiorcy** i nowa **klasa średnia** (menedżerowie, specjaliści, wolne zawody, IT, finanse),
- osoby **wykształcone**, młodsze, z dużych miast, znające języki,
- część dawnej nomenklatury, która przekształciła wpływy w kapitał (zob. dział XIII).

## Przegrani transformacji (degradacja)
- **robotnicy wielkich zakładów przemysłowych** (górnictwo, hutnictwo, przemysł stoczniowy, włókienniczy) – zwolnienia, upadłość zakładów,
- pracownicy **PGR-ów** (Państwowych Gospodarstw Rolnych) – likwidacja, bezrobocie strukturalne, „wykluczenie” całych wsi,
- mieszkańcy **małych miast** monoprzemysłowych, osoby starsze i słabiej wykształcone.

## Strategie adaptacji
przekwalifikowanie, edukacja (boom na studia w latach 90.), **samozatrudnienie** i drobny handel, **emigracja zarobkowa** (zwłaszcza po 2004 r.), wcześniejsze emerytury i renty, praca w szarej strefie, praca w nowych sektorach (usługi, logistyka).

Rolnicy po 2004 r. często zyskali dzięki **dopłatom UE**. Pojawiło się zjawisko **prekariatu** (niepewne zatrudnienie, umowy śmieciowe).`);
T('Transformacja ustrojowa', 'Przejście Polski po 1989 r. od systemu komunistycznego i gospodarki centralnie planowanej do demokracji i gospodarki rynkowej.');
T('Bezrobocie strukturalne', 'Bezrobocie wynikające z niedopasowania kwalifikacji pracowników do potrzeb gospodarki lub z upadku całych branż i regionów.');
T('Prekariat', 'Grupa osób o niepewnym, krótkoterminowym zatrudnieniu, bez stabilności i pełnych zabezpieczeń socjalnych (G. Standing).');
T('PGR', 'Państwowe Gospodarstwo Rolne – w PRL państwowe przedsiębiorstwo rolne; ich likwidacja po 1989 r. doprowadziła do bezrobocia na wsi.');
Q('Która grupa najbardziej ucierpiała w wyniku transformacji gospodarczej po 1989 r.?', ['specjaliści IT', 'pracownicy PGR i wielkich zakładów przemysłowych', 'przedsiębiorcy', 'pracownicy korporacji'], 1, '');
Q('Grupa osób zatrudnionych na krótkoterminowych umowach, bez stabilności, to:', ['nomenklatura', 'prekariat', 'burżuazja', 'inteligencja'], 1, '');
TF('Emigracja zarobkowa była jedną ze strategii adaptacji do zmian po 1989 r., szczególnie po 2004 r.', true, '');

R('V.3', 'przedstawia strukturę warstwową współczesnego społeczeństwa polskiego', `
**Stratyfikacja społeczna** to podział społeczeństwa na hierarchicznie uporządkowane **warstwy**, różniące się dostępem do dóbr: **dochodu, władzy, prestiżu i wykształcenia** (wielowymiarowość – Max Weber).

## Przykładowy model (współczesna Polska)
1. **elity** – polityczne, gospodarcze (właściciele dużych firm, top-menedżerowie), kulturalne,
2. **klasa średnia wyższa** – specjaliści, kadra kierownicza, lekarze, prawnicy, informatycy,
3. **klasa średnia niższa** – pracownicy biurowi, nauczyciele, technicy, drobni przedsiębiorcy,
4. **robotnicy wykwalifikowani i pracownicy usług**,
5. **robotnicy niewykwalifikowani**, pracownicy prostych usług,
6. **rolnicy** (bardzo zróżnicowani – od dużych gospodarstw towarowych po małe),
7. **underclass** – osoby trwale wykluczone, długotrwale bezrobotne, bezdomne.

## Pojęcia
- **stratyfikacja** (warstwy, gradacja) vs **klasy** (Marks: stosunek do środków produkcji),
- **status społeczny** – pozycja w hierarchii; **przypisany** (płeć, pochodzenie) i **osiągany** (wykształcenie, zawód),
- **prestiż zawodów** (CBOS): najwyżej m.in. strażak, lekarz, profesor, pielęgniarka, nauczyciel; najniżej m.in. poseł, działacz partyjny.`);
T('Stratyfikacja społeczna', 'Hierarchiczny podział społeczeństwa na warstwy różniące się dostępem do dochodu, władzy, prestiżu i wykształcenia.');
T('Klasa społeczna', 'Duża grupa wyróżniona ze względu na pozycję ekonomiczną; u Marksa – według stosunku do środków produkcji.');
T('Status społeczny', 'Pozycja jednostki w strukturze społecznej; może być przypisany (np. pochodzenie) lub osiągany (np. wykształcenie).');
T('Klasa średnia', 'Szeroka warstwa pomiędzy elitą a klasą niższą: specjaliści, kadra kierownicza, urzędnicy, drobni przedsiębiorcy; uważana za filar stabilnej demokracji.');
T('Underclass', 'Warstwa społeczna osób trwale wykluczonych z rynku pracy i głównego nurtu życia społecznego.');
Q('Wielowymiarowe ujęcie stratyfikacji (majątek, władza, prestiż) zaproponował:', ['Karol Marks', 'Max Weber', 'Auguste Comte', 'Florian Znaniecki'], 1, '');
Q('Status wynikający z wykształcenia i wykonywanego zawodu to status:', ['przypisany', 'osiągany', 'dziedziczny', 'formalny'], 1, '');
TF('Według Marksa o przynależności klasowej decyduje stosunek do środków produkcji.', true, '');

R('V.4', 'porównuje skalę nierówności społecznych w RP i wybranym państwie, wyjaśniając związek między nierównościami społecznymi a nierównością szans życiowych', `
## Mierniki nierówności
- **współczynnik Giniego** – od 0 (pełna równość) do 1 (lub 100 – jedna osoba ma wszystko),
- **wskaźnik zróżnicowania kwintylowego (S80/S20)** – ile razy dochody najbogatszych 20% przewyższają dochody najbiedniejszych 20%,
- **zasięg ubóstwa** (skrajnego, relatywnego), **HDI**.

## Porównanie (Eurostat, dochody 2024)
- **Polska – Gini ok. 26,0** (spadek z ok. 30,6 w 2015 r.; jedna z niższych wartości w UE),
- **średnia UE – 29,4**,
- **Bułgaria – 38,4** (najwyższe nierówności w UE), **Słowacja – 21,7** (najniższe),
- poza UE: **USA** ok. 39–41, **RPA** ok. 63 (jedne z najwyższych na świecie, Bank Światowy).

## Nierówności a szanse życiowe
Nierówności dochodów przekładają się na **nierówność szans**: dostęp do dobrej edukacji (korepetycje, szkoły w dużych miastach), zdrowia (prywatna opieka, długość życia), kultury, mieszkania, kontaktów. Ubóstwo bywa **dziedziczone** (pułapka biedy). Wyrównywanie szans: bezpłatna edukacja, stypendia, świadczenia (np. 800+), progresja podatkowa, polityka regionalna.`);
T('Współczynnik Giniego', 'Miara nierówności rozkładu dochodów – od 0 (pełna równość) do 1 lub 100 (pełna nierówność).');
T('Nierówności społeczne', 'Zróżnicowany dostęp członków społeczeństwa do cenionych dóbr: dochodu, majątku, władzy, prestiżu, wykształcenia.');
T('Nierówność szans życiowych', 'Różne możliwości osiągnięcia wykształcenia, zdrowia, dochodu i pozycji społecznej, zależne od pochodzenia i warunków startu.');
T('Wskaźnik S80/S20', 'Relacja dochodów 20% najbogatszych do dochodów 20% najbiedniejszych – miara nierówności.');
Q('Współczynnik Giniego równy 0 oznacza:', ['całkowitą nierówność', 'całkowitą równość dochodów', 'brak danych', 'średnią UE'], 1, '');
Q('Które państwo UE miało w 2024 r. największe nierówności dochodowe (najwyższy Gini)?', ['Słowacja', 'Polska', 'Bułgaria', 'Czechy'], 2, 'Bułgaria – ok. 38,4 (Eurostat).');
Q('Jak współczynnik Giniego w Polsce (2024) ma się do średniej UE?', ['jest znacznie wyższy', 'jest niższy', 'jest identyczny', 'Polska nie jest badana'], 1, 'Polska ok. 26,0, UE 29,4.');
TF('Nierówności dochodowe mogą prowadzić do nierówności w dostępie do edukacji i ochrony zdrowia.', true, '');

R('V.5', 'charakteryzuje wybrany problem życia społecznego w RP; rozważa różne możliwości jego rozwiązania', `
Na maturze możesz wybrać dowolny problem – ważne, by podać **diagnozę (skalę, przyczyny), skutki i kilka możliwych rozwiązań** (z różnych perspektyw: państwo, samorząd, NGO, jednostka). Przykłady:

## Kryzys demograficzny
dzietność ok. **1,07** (2025, GUS), starzenie się społeczeństwa → presja na system emerytalny i ochronę zdrowia. Rozwiązania: świadczenia (800+), żłobki, dostępne mieszkania, elastyczny czas pracy, polityka migracyjna, aktywizacja zawodowa seniorów.

## Dostępność mieszkań
wysokie ceny, mała podaż mieszkań na wynajem. Rozwiązania: budownictwo społeczne (TBS/SIM), dopłaty do kredytów (krytykowane za wzrost cen), uproszczenie procedur budowlanych, podatek od pustostanów.

## Uzależnienia i zdrowie psychiczne młodzieży
wzrost depresji i prób samobójczych, uzależnienie od internetu. Rozwiązania: psycholodzy w szkołach, reforma psychiatrii dziecięcej (ośrodki środowiskowe), profilaktyka, ograniczenie smartfonów w szkołach.

## Inne
ubóstwo i wykluczenie, przemoc domowa, bezdomność, wykluczenie komunikacyjne, smog, niska frekwencja wyborcza, hejt w internecie.

! Struktura odpowiedzi: problem → dane → przyczyny → skutki → 2–3 rozwiązania + ich wady.`);
T('Problem społeczny', 'Zjawisko uznawane przez znaczną część społeczeństwa za niepożądane i wymagające zbiorowego działania (np. ubóstwo, uzależnienia).');
T('Wykluczenie społeczne', 'Brak możliwości pełnego uczestnictwa w życiu społecznym, gospodarczym i kulturalnym, np. z powodu ubóstwa, niepełnosprawności, miejsca zamieszkania.');
T('Wykluczenie komunikacyjne', 'Brak dostępu do publicznego transportu, utrudniający dojazd do pracy, szkoły i usług (szczególnie na wsi).');
Q('Współczynnik dzietności w Polsce w 2025 r. wyniósł według GUS około:', ['0,7', '1,07', '1,6', '2,1'], 1, 'Do zastępowalności pokoleń potrzeba ok. 2,1.');
TF('Do zastępowalności pokoleń potrzebny jest współczynnik dzietności na poziomie ok. 2,1.', true, '');

R('V.6', 'charakteryzuje zjawisko nierówności społecznych jako problem globalny oraz potrafi wskazać na jego przyczyny i skutki', `
## Skala
- podział na **globalną Północ** (bogate państwa) i **globalne Południe** (biedniejsze),
- według Banku Światowego **kilkaset milionów ludzi** (rząd wielkości: 0,7–0,8 mld) żyje w **skrajnym ubóstwie** (granica od 2025 r.: 3 USD dziennie; wcześniej 2,15 USD), głównie w **Afryce Subsaharyjskiej**,
- najbogatsze 10% ludzi posiada ok. 3/4 światowego majątku (World Inequality Report).

## Przyczyny
dziedzictwo **kolonializmu**, konflikty zbrojne i niestabilność polityczna, **korupcja** i słabe instytucje, zadłużenie, niekorzystne warunki handlu (eksport surowców), braki w edukacji i ochronie zdrowia, szybki przyrost naturalny, zmiany klimatu (susze), globalizacja (zyskują wysoko wykwalifikowani i kapitał).

## Skutki
głód i niedożywienie, choroby, niska długość życia, migracje (także klimatyczne), konflikty, radykalizacja i terroryzm, praca dzieci, handel ludźmi.

## Przeciwdziałanie
**Cele Zrównoważonego Rozwoju ONZ (Agenda 2030)** – cel 1: koniec ubóstwa, cel 10: mniej nierówności; pomoc rozwojowa (ODA), oddłużenie, sprawiedliwy handel (*fair trade*), mikrokredyty (M. Yunus), organizacje (UNICEF, WFP, PAH).

**Wskaźnik HDI** (Human Development Index) łączy długość życia, wykształcenie i dochód.`);
T('Globalna Północ i Południe', 'Podział świata na państwa wysoko rozwinięte (głównie półkula północna) i rozwijające się (głównie Afryka, Azja Płd., Ameryka Łacińska).');
T('Skrajne ubóstwo', 'Sytuacja, w której dochód nie wystarcza na zaspokojenie podstawowych potrzeb biologicznych; Bank Światowy wyznacza granicę dochodu dziennego (od 2025 r. 3 USD).');
T('HDI (wskaźnik rozwoju społecznego)', 'Wskaźnik ONZ łączący oczekiwaną długość życia, poziom wykształcenia i dochód na mieszkańca.');
T('Cele Zrównoważonego Rozwoju (Agenda 2030)', 'Przyjęte przez ONZ w 2015 r. 17 celów, m.in. likwidacja ubóstwa i głodu, zmniejszenie nierówności, ochrona klimatu.');
T('Fair trade (sprawiedliwy handel)', 'Ruch i system certyfikacji zapewniający producentom z krajów rozwijających się uczciwe ceny i warunki pracy.');
Q('Region świata z największym odsetkiem ludzi w skrajnym ubóstwie to:', ['Ameryka Południowa', 'Afryka Subsaharyjska', 'Europa Wschodnia', 'Azja Wschodnia'], 1, '');
Q('Który wskaźnik łączy oczekiwaną długość życia, wykształcenie i dochód?', ['PKB', 'HDI', 'Gini', 'CPI'], 1, '');
TF('Zmiany klimatu mogą pogłębiać nierówności globalne.', true, 'Najbardziej dotykają państw biednych, zależnych od rolnictwa.');

R('V.7', 'przedstawia przyczyny i skutki konfliktu społeczno-ekonomicznego w wybranym państwie', `
Do wyboru jest dowolny konflikt – warto znać jeden dobrze. Przykład:

## Francja – ruch „żółtych kamizelek” (2018–2019)
- **przyczyny**: podwyżka akcyzy na paliwa (podatek ekologiczny), spadek siły nabywczej, poczucie lekceważenia mieszkańców prowincji i małych miast przez elity z Paryża, nierówności regionalne, likwidacja podatku od wielkich majątków,
- **przebieg**: blokady rond i dróg, cotygodniowe manifestacje, zamieszki, starcia z policją,
- **skutki**: wycofanie podwyżki, podniesienie płacy minimalnej (dodatek), „wielka debata narodowa”, spadek zaufania do władz, wzrost poparcia dla populistów.

## Inne przykłady
- **Chile (2019)** – protesty po podwyżce cen biletów metra, przyczyną nierówności i system emerytalny; skutek – proces pisania nowej konstytucji (projekty odrzucone w referendach 2022 i 2023),
- **Grecja (2010–2015)** – kryzys zadłużenia, programy oszczędnościowe narzucone przez „trojkę”, strajki, wzrost bezrobocia, dojście do władzy SYRIZY,
- **Sri Lanka (2022)** – kryzys gospodarczy, braki paliwa i żywności, protesty i ucieczka prezydenta,
- **Polska – protesty rolników (2024)** – import zboża z Ukrainy i Zielony Ład.

! Schemat: tło → przyczyny (ekonomiczne i społeczne) → strony konfliktu → przebieg → skutki → próby rozwiązania.`);
T('Konflikt społeczno-ekonomiczny', 'Spór między grupami społecznymi lub między społeczeństwem a władzą, którego źródłem są kwestie gospodarcze (płace, ceny, podatki, nierówności).');
T('Polityka oszczędnościowa (austerity)', 'Polityka ograniczania wydatków publicznych i podnoszenia podatków w celu zmniejszenia deficytu i długu.');
Q('Bezpośrednią przyczyną protestów „żółtych kamizelek” we Francji była:', ['reforma emerytalna', 'podwyżka podatku na paliwa', 'zamknięcie kopalń', 'wybory prezydenckie'], 1, '');
Q('Protesty w Chile w 2019 r. zapoczątkowała podwyżka cen:', ['chleba', 'biletów metra', 'paliwa', 'energii'], 1, '');
TF('Kryzys zadłużenia w Grecji doprowadził do programów oszczędnościowych i masowych protestów.', true, '');
