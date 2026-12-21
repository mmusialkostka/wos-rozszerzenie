/* ============================================================
   DANE DO ĆWICZEŃ SPECJALNYCH
   ============================================================ */
var WOS = window.WOS || (window.WOS = {});
WOS.ASOF = 'grudzień 2026';
/* matura z WOS (poziom rozszerzony) – termin główny wg harmonogramu CKE */
WOS.MATURA = '2027-05-12T09:00:00';

/* ---------- Partie w Sejmie (stan na XII 2026, api.sejm.gov.pl) ---------- */
WOS.PARTIES = [
  { id: 'KO', name: 'Koalicja Obywatelska', short: 'KO', color: '#e8590c', leader: 'Donald Tusk', seats: 154, ideo: 'centrum, liberalizm, chadecja (centroprawica i centrolewica)', ep: 'EPL', note: 'Do 25 X 2025 r. Platforma Obywatelska; połączyła się z Nowoczesną i Inicjatywą Polską.' },
  { id: 'PiS', name: 'Prawo i Sprawiedliwość', short: 'PiS', color: '#1c3f94', leader: 'Jarosław Kaczyński', seats: 147, ideo: 'konserwatyzm narodowy, solidaryzm społeczny', ep: 'EKR', note: 'Kandydat na premiera: Przemysław Czarnek.' },
  { id: 'RP', name: 'Rozwój Plus', short: 'R+', color: '#0b7285', leader: 'Mateusz Morawiecki', seats: 41, ideo: 'konserwatyzm, prawica gospodarcza', ep: 'EKR', note: 'Klub od 30 VII 2026 r. (rozłam w PiS); przewodniczący klubu: Łukasz Schreiber.' },
  { id: 'PSL', name: 'Polskie Stronnictwo Ludowe', short: 'PSL', color: '#2b8a3e', leader: 'Władysław Kosiniak-Kamysz', seats: 32, ideo: 'agraryzm, chadecja', ep: 'EPL', note: 'Klub: PSL – Trzecia Droga.' },
  { id: 'NL', name: 'Nowa Lewica', short: 'NL', color: '#c92a2a', leader: 'Włodzimierz Czarzasty', seats: 21, ideo: 'socjaldemokracja', ep: 'S&D', note: 'Koalicyjny Klub Parlamentarny Lewicy (z PPS i Unią Pracy).' },
  { id: 'Konf', name: 'Konfederacja Wolność i Niepodległość', short: 'Konf.', color: '#212529', leader: 'Sławomir Mentzen i Krzysztof Bosak', seats: 16, ideo: 'nacjonalizm (Ruch Narodowy) i libertarianizm (Nowa Nadzieja)', ep: 'PfE / ESN', note: 'Federacja Nowej Nadziei i Ruchu Narodowego; kieruje nią Rada Liderów.' },
  { id: 'P2050', name: 'Polska 2050 Rzeczypospolitej Polskiej', short: 'PL2050', color: '#f2b705', leader: 'Paweł Śliz', seats: 15, ideo: 'centrum, chadecja, ekologia', ep: 'Renew', note: 'Założona przez Szymona Hołownię; przewodniczący od 2 XII 2026 r. (wcześniej K. Pełczyńska-Nałęcz, I–X 2026).' },
  { id: 'Centrum', name: 'Centrum (klub)', short: 'Centrum', color: '#7048e8', leader: 'Paulina Hennig-Kloska', seats: 15, ideo: 'centrum', ep: '–', note: 'Klub od II 2026 r. (rozłam w Polsce 2050); przewodniczący klubu: Mirosław Suchoń.' },
  { id: 'Razem', name: 'Razem', short: 'Razem', color: '#870000', leader: 'Adrian Zandberg i Aleksandra Owca', seats: 4, ideo: 'lewica socjaldemokratyczna', ep: '–', note: 'Koło poselskie; partia opuściła klub Lewicy w 2024 r.' },
  { id: 'KKP', name: 'Konfederacja Korony Polskiej', short: 'KKP', color: '#5c3d2e', leader: 'Grzegorz Braun', seats: 3, ideo: 'skrajna prawica, monarchizm', ep: 'niezrzeszeni', note: 'Koło poselskie.' }
];
WOS.SEJM_OTHER = { 'Demokracja Bezpośrednia (koło)': 3, 'niezrzeszeni': 9 };

/* ---------- Doktryny: rozpoznaj po postulacie ---------- */
WOS.DOCTRINES = ['konserwatyzm', 'liberalizm', 'nacjonalizm', 'socjaldemokracja', 'chadecja', 'komunizm', 'anarchizm', 'faszyzm', 'nazizm'];
// punkt podstawy, do którego odsyła wyjaśnienie
WOS.DOCTRINE_REQ = { konserwatyzm: 'VIII.3', liberalizm: 'VIII.3', nacjonalizm: 'VIII.3', socjaldemokracja: 'VIII.3', chadecja: 'VIII.3', komunizm: 'VIII.5', anarchizm: 'VIII.3', faszyzm: 'VIII.6', nazizm: 'VIII.5' };
WOS.DOCTRINE_DESC = {
  konserwatyzm: 'tradycja, religia, rodzina, autorytet, ewolucyjne zmiany (E. Burke)',
  liberalizm: 'wolność jednostki, wolny rynek, państwo minimalne, prawa naturalne (J. Locke, A. Smith)',
  nacjonalizm: 'naród jako najwyższa wartość, interes narodowy (R. Dmowski)',
  socjaldemokracja: 'reformistyczna lewica: demokracja parlamentarna i gospodarka rynkowa połączone z państwem opiekuńczym, progresywnymi podatkami i silnymi związkami zawodowymi (E. Bernstein, W. Brandt; w Polsce tradycja PPS)',
  komunizm: 'zniesienie prywatnej własności środków produkcji, walka klas, rewolucja i dyktatura proletariatu, docelowo społeczeństwo bezklasowe (K. Marks, F. Engels, W. Lenin)',
  anarchizm: 'zniesienie państwa i wszelkiej władzy opartej na przymusie, dobrowolne zrzeszenia, samorządność i wzajemna pomoc (P.-J. Proudhon, M. Bakunin, P. Kropotkin; w Polsce E. Abramowski)',
  faszyzm: 'państwo totalne ponad jednostką, kult wodza (duce), korporacjonizm, militaryzm, antyliberalizm i antykomunizm (B. Mussolini, G. Gentile)',
  nazizm: 'narodowy socjalizm: rasizm i antysemityzm, „przestrzeń życiowa” (Lebensraum), wspólnota narodowa i zasada wodzostwa (A. Hitler, „Mein Kampf”)',
  chadecja: 'godność osoby, dobro wspólne, pomocniczość, solidarność, społeczna gospodarka rynkowa'
};
WOS.POSTULATES = [
  ['Zmiany w państwie powinny następować powoli i ewolucyjnie, z szacunkiem dla tego, co sprawdziło się przez pokolenia.', 'konserwatyzm'],
  ['Rodzina, religia i tradycja są fundamentem ładu społecznego, którego nie wolno burzyć w imię abstrakcyjnych projektów.', 'konserwatyzm'],
  ['Rewolucja, która chce zbudować społeczeństwo od nowa według rozumu, niszczy dorobek pokoleń.', 'konserwatyzm'],
  ['Autorytet i hierarchia są naturalnymi elementami każdej zdrowej wspólnoty.', 'konserwatyzm'],
  ['Społeczeństwo to umowa między zmarłymi, żyjącymi i tymi, którzy dopiero się narodzą.', 'konserwatyzm'],
  ['Państwo powinno ograniczać się do ochrony bezpieczeństwa, własności i porządku – jak „nocny stróż”.', 'liberalizm'],
  ['Wolny rynek, kierowany „niewidzialną ręką”, najlepiej rozdziela zasoby.', 'liberalizm'],
  ['Każdy człowiek ma przyrodzone prawo do życia, wolności i własności, a władza istnieje, by je chronić.', 'liberalizm'],
  ['Jedynym uzasadnieniem ograniczenia wolności jednostki jest zapobieganie krzywdzie innych.', 'liberalizm'],
  ['Należy obniżać podatki, prywatyzować i deregulować gospodarkę.', 'liberalizm'],
  ['Władza musi być podzielona, by nie przerodziła się w tyranię.', 'liberalizm'],
  ['Religia jest sprawą prywatną – Kościół powinien być oddzielony od państwa.', 'liberalizm'],
  ['Interes narodu stoi ponad interesami jednostek, klas i partii.', 'nacjonalizm'],
  ['Polityka zagraniczna powinna kierować się wyłącznie egoizmem narodowym.', 'nacjonalizm'],
  ['Najważniejszym celem jest jedność i siła narodu oraz obrona jego tożsamości przed wpływami obcymi.', 'nacjonalizm'],
  ['Jestem Polakiem – więc mam obowiązki polskie (parafraza myśli R. Dmowskiego).', 'nacjonalizm'],
  ['Suwerenność narodowa jest wartością nadrzędną wobec integracji ponadnarodowej.', 'nacjonalizm'],
  ['Państwo powinno zapewnić bezpłatną opiekę zdrowotną, edukację i zabezpieczenie socjalne dla wszystkich.', 'socjaldemokracja'],
  ['Należy wprowadzić progresywne podatki dla najbogatszych, by zmniejszyć nierówności.', 'socjaldemokracja'],
  ['Pracownicy muszą mieć silne związki zawodowe i ochronę przed wyzyskiem.', 'socjaldemokracja'],
  ['Sprawiedliwość społeczną należy osiągać przez reformy i wybory, a nie przez rewolucję.', 'socjaldemokracja'],
  ['Gospodarka rynkowa jest do przyjęcia, jeśli państwo łagodzi jej skutki polityką socjalną.', 'socjaldemokracja'],
  ['Środki produkcji powinny przestać być własnością prywatną i przejść na własność społeczną.', 'komunizm'],
  ['Historia jest historią walki klas.', 'komunizm'],
  ['Każdy według zdolności, każdemu według potrzeb.', 'komunizm'],
  ['Robotnicy powinni obalić burżuazję w rewolucji i ustanowić dyktaturę proletariatu.', 'komunizm'],
  ['Partia jako awangarda klasy robotniczej powinna kierować rewolucją.', 'komunizm'],
  ['Celem jest społeczeństwo bezklasowe, w którym państwo obumrze.', 'komunizm'],
  ['Własność to kradzież (P.-J. Proudhon).', 'anarchizm'],
  ['Państwo jest źródłem przemocy i ucisku, dlatego należy je znieść.', 'anarchizm'],
  ['Ludzie powinni żyć w dobrowolnych, samorządnych wspólnotach opartych na wzajemnej pomocy.', 'anarchizm'],
  ['Żadna władza nie jest prawomocna, jeśli opiera się na przymusie.', 'anarchizm'],
  ['Wszystko w państwie, nic poza państwem, nic przeciw państwu (B. Mussolini).', 'faszyzm'],
  ['Pracodawcy i pracownicy powinni współpracować w korporacjach podporządkowanych państwu, zamiast walczyć ze sobą.', 'faszyzm'],
  ['Wódz uosabia wolę narodu, a parlamentaryzm i liberalizm są oznaką słabości.', 'faszyzm'],
  ['Wojna i ekspansja hartują naród i są miarą jego wielkości.', 'faszyzm'],
  ['Dzieje to walka ras, a „czystość krwi” jest warunkiem przetrwania narodu.', 'nazizm'],
  ['Naród potrzebuje „przestrzeni życiowej” zdobytej kosztem ludów uznanych za niższe rasowo.', 'nazizm'],
  ['Wspólnotę narodową należy „oczyścić” z Żydów i innych grup uznanych za obce rasowo.', 'nazizm'],
  ['Jedna Rzesza, jeden naród, jeden wódz – a wódz ma władzę nieograniczoną (zasada wodzostwa).', 'nazizm'],
  ['Państwo nie powinno wyręczać rodziny i wspólnot lokalnych w tym, co mogą zrobić same (zasada pomocniczości).', 'chadecja'],
  ['Gospodarka rynkowa musi być połączona z solidarnością społeczną i godnością pracy.', 'chadecja'],
  ['Polityka powinna opierać się na katolickiej nauce społecznej i godności osoby ludzkiej.', 'chadecja'],
  ['Pojednanie narodów i integracja Europy oparta na wartościach chrześcijańskich to droga do pokoju.', 'chadecja'],
  ['Praca ma pierwszeństwo przed kapitałem, ale własność prywatna jest uprawniona i ma funkcję społeczną.', 'chadecja'],
  ['Społeczna gospodarka rynkowa łączy wolność rynku z odpowiedzialnością za słabszych.', 'chadecja']
];

/* ---------- Konstytucja: artykuły ---------- */
WOS.ARTICLES = [
  [1, 'Rzeczpospolita Polska jest dobrem wspólnym wszystkich obywateli.'],
  [2, 'RP jest demokratycznym państwem prawnym, urzeczywistniającym zasady sprawiedliwości społecznej.'],
  [4, 'Władza zwierzchnia w RP należy do Narodu.'],
  [7, 'Organy władzy publicznej działają na podstawie i w granicach prawa.'],
  [8, 'Konstytucja jest najwyższym prawem Rzeczypospolitej Polskiej.'],
  [10, 'Ustrój RP opiera się na podziale i równowadze władzy ustawodawczej, wykonawczej i sądowniczej.'],
  [11, 'RP zapewnia wolność tworzenia i działania partii politycznych.'],
  [12, 'RP zapewnia wolność tworzenia i działania związków zawodowych, stowarzyszeń, fundacji i innych zrzeszeń.'],
  [13, 'Zakazane są partie odwołujące się do totalitarnych metod nazizmu, faszyzmu i komunizmu.'],
  [16, 'Ogół mieszkańców jednostek zasadniczego podziału terytorialnego stanowi z mocy prawa wspólnotę samorządową.'],
  [18, 'Małżeństwo jako związek kobiety i mężczyzny, rodzina, macierzyństwo i rodzicielstwo znajdują się pod ochroną RP.'],
  [20, 'Społeczna gospodarka rynkowa stanowi podstawę ustroju gospodarczego RP.'],
  [27, 'Językiem urzędowym w RP jest język polski.'],
  [30, 'Przyrodzona i niezbywalna godność człowieka stanowi źródło wolności i praw człowieka i obywatela.'],
  [32, 'Wszyscy są wobec prawa równi; nikt nie może być dyskryminowany.'],
  [34, 'Obywatelstwo polskie nabywa się przez urodzenie z rodziców będących obywatelami polskimi.'],
  [35, 'RP zapewnia mniejszościom narodowym i etnicznym wolność zachowania i rozwoju własnego języka i kultury.'],
  [38, 'RP zapewnia każdemu człowiekowi prawną ochronę życia.'],
  [42, 'Każdego uważa się za niewinnego, dopóki jego wina nie zostanie stwierdzona prawomocnym wyrokiem sądu.'],
  [45, 'Każdy ma prawo do sprawiedliwego i jawnego rozpatrzenia sprawy przez niezależny sąd.'],
  [54, 'Każdemu zapewnia się wolność wyrażania poglądów; zakazuje się cenzury prewencyjnej.'],
  [57, 'Każdemu zapewnia się wolność organizowania pokojowych zgromadzeń i uczestniczenia w nich.'],
  [61, 'Obywatel ma prawo do uzyskiwania informacji o działalności organów władzy publicznej.'],
  [70, 'Każdy ma prawo do nauki; nauka do 18. roku życia jest obowiązkowa.'],
  [79, 'Każdy, czyje konstytucyjne wolności lub prawa zostały naruszone, ma prawo wnieść skargę do Trybunału Konstytucyjnego.'],
  [82, 'Obowiązkiem obywatela jest wierność RP oraz troska o dobro wspólne.'],
  [85, 'Obowiązkiem obywatela polskiego jest obrona Ojczyzny.'],
  [96, 'Wybory do Sejmu są powszechne, równe, bezpośrednie i proporcjonalne oraz odbywają się w głosowaniu tajnym.'],
  [111, 'Sejm może powołać komisję śledczą do zbadania określonej sprawy.'],
  [118, 'Inicjatywa ustawodawcza przysługuje posłom, Senatowi, Prezydentowi, Radzie Ministrów i 100 tys. obywateli.'],
  [125, 'W sprawach o szczególnym znaczeniu dla państwa może być przeprowadzone referendum ogólnokrajowe.'],
  [144, 'Akty urzędowe Prezydenta wymagają dla swojej ważności podpisu Prezesa Rady Ministrów (kontrasygnata).'],
  [158, 'Sejm wyraża Radzie Ministrów wotum nieufności większością ustawowej liczby posłów, wskazując nowego premiera.'],
  [235, 'Ustawę o zmianie Konstytucji Sejm uchwala większością 2/3 głosów, a Senat bezwzględną większością.']
];

/* ---------- Konstytucja: kto ma tę kompetencję? ---------- */
WOS.ORGANS = ['Prezydent RP', 'Sejm', 'Senat', 'Rada Ministrów', 'Trybunał Konstytucyjny', 'NIK', 'RPO', 'Zgromadzenie Narodowe'];
WOS.COMPETENCES = [
  ['stosuje prawo łaski', 'Prezydent RP'], ['nadaje obywatelstwo polskie', 'Prezydent RP'], ['desygnuje Prezesa Rady Ministrów', 'Prezydent RP'],
  ['stosuje weto ustawodawcze', 'Prezydent RP'], ['ratyfikuje umowy międzynarodowe', 'Prezydent RP'], ['jest zwierzchnikiem Sił Zbrojnych RP', 'Prezydent RP'],
  ['powołuje sędziów na wniosek KRS', 'Prezydent RP'], ['zarządza wybory do Sejmu i Senatu', 'Prezydent RP'],
  ['uchwala wotum nieufności wobec rządu', 'Sejm'], ['powołuje komisje śledcze', 'Sejm'], ['wybiera sędziów Trybunału Konstytucyjnego', 'Sejm'],
  ['udziela rządowi absolutorium', 'Sejm'], ['odrzuca weto prezydenta większością 3/5', 'Sejm'], ['zarządza referendum ogólnokrajowe (bezwzględną większością)', 'Sejm'],
  ['wprowadza poprawki do ustaw uchwalonych przez Sejm', 'Senat'], ['wyraża zgodę na zarządzenie referendum przez Prezydenta', 'Senat'], ['wyraża zgodę na powołanie Prezesa NIK i RPO', 'Senat'],
  ['prowadzi politykę wewnętrzną i zagraniczną RP', 'Rada Ministrów'], ['przygotowuje projekt ustawy budżetowej', 'Rada Ministrów'], ['wydaje rozporządzenia', 'Rada Ministrów'], ['może wnieść projekt ustawy w trybie pilnym', 'Rada Ministrów'],
  ['orzeka o zgodności ustaw z Konstytucją', 'Trybunał Konstytucyjny'], ['rozpatruje skargi konstytucyjne', 'Trybunał Konstytucyjny'], ['orzeka o zgodności z Konstytucją celów partii politycznych', 'Trybunał Konstytucyjny'],
  ['kontroluje administrację pod kątem legalności, gospodarności, celowości i rzetelności', 'NIK'], ['przedstawia Sejmowi analizę wykonania budżetu', 'NIK'],
  ['stoi na straży wolności i praw człowieka i obywatela', 'RPO'], ['przyjmuje wnioski obywateli o pomoc w ochronie ich praw', 'RPO'],
  ['przyjmuje przysięgę nowo wybranego Prezydenta', 'Zgromadzenie Narodowe'], ['stawia Prezydenta w stan oskarżenia przed Trybunałem Stanu', 'Zgromadzenie Narodowe']
];

/* ---------- Proces legislacyjny – kolejność ---------- */
WOS.LEGIS = [
  'Wniesienie projektu przez podmiot z inicjatywą ustawodawczą',
  'Pierwsze czytanie (uzasadnienie i debata nad zasadami)',
  'Prace w komisji sejmowej i sprawozdanie',
  'Drugie czytanie – zgłaszanie poprawek',
  'Trzecie czytanie – głosowanie nad poprawkami i całością',
  'Senat: przyjęcie, poprawki lub odrzucenie (30 dni)',
  'Sejm rozpatruje uchwałę Senatu',
  'Prezydent: podpis, weto lub wniosek do TK (21 dni)',
  'Ogłoszenie w Dzienniku Ustaw'
];

/* ---------- Systemy polityczne: do którego pasuje cecha? ---------- */
WOS.SYSTEMS = ['Wielka Brytania', 'RFN', 'USA', 'Francja', 'Szwajcaria', 'Rosja'];
WOS.SYSTEM_TRAITS = [
  ['Izba Gmin wybierana w okręgach jednomandatowych (first past the post)', 'Wielka Brytania'], ['monarcha panuje, ale nie rządzi', 'Wielka Brytania'],
  ['gabinet cieni opozycji', 'Wielka Brytania'], ['niepisana konstytucja', 'Wielka Brytania'], ['Izba Lordów', 'Wielka Brytania'],
  ['kanclerz wyznacza główne kierunki polityki', 'RFN'], ['konstruktywne wotum nieufności zastosowane w 1982 r.', 'RFN'], ['Bundesrat reprezentuje kraje związkowe', 'RFN'], ['prezydenta wybiera Zgromadzenie Federalne', 'RFN'],
  ['prezydent wybierany przez kolegium elektorów', 'USA'], ['prezydent jest głową państwa i szefem rządu', 'USA'], ['Izba Reprezentantów wybierana co 2 lata', 'USA'], ['impeachment jako jedyna droga usunięcia prezydenta', 'USA'], ['weto Kongres odrzuca 2/3 głosów w obu izbach', 'USA'],
  ['kohabitacja prezydenta i premiera z różnych obozów', 'Francja'], ['prezydent przewodniczy Radzie Ministrów', 'Francja'], ['prezydent może rozwiązać Zgromadzenie Narodowe', 'Francja'], ['V Republika od 1958 r.', 'Francja'],
  ['siedmioosobowa Rada Federalna jako głowa państwa i rząd', 'Szwajcaria'], ['„magiczna formuła” podziału miejsc w rządzie', 'Szwajcaria'], ['inicjatywa ludowa – 100 tys. podpisów pod zmianą konstytucji', 'Szwajcaria'], ['Landsgemeinde', 'Szwajcaria'], ['rządu nie można odwołać w trakcie kadencji', 'Szwajcaria'],
  ['prezydent może rozwiązać Dumę po trzykrotnym odrzuceniu kandydata na premiera', 'Rosja'], ['„wyzerowanie” kadencji prezydenta w 2020 r.', 'Rosja'], ['kadencja prezydenta trwa 6 lat', 'Rosja'], ['Rada Federacji jako izba wyższa', 'Rosja']
];

/* ---------- Oś czasu ---------- */
WOS.TIMELINE = [
  [1989, 'Okrągły Stół i wybory 4 czerwca'], [1989, 'upadek muru berlińskiego'], [1990, 'zjednoczenie Niemiec'], [1990, 'pierwsze wolne wybory samorządowe w Polsce'],
  [1991, 'powstanie Grupy Wyszehradzkiej'], [1991, 'rozpad ZSRS'], [1992, 'podpisanie traktatu z Maastricht'], [1993, 'rozpad Czechosłowacji'],
  [1993, 'wycofanie ostatnich wojsk rosyjskich z Polski'], [1994, 'ludobójstwo w Rwandzie'], [1995, 'masakra w Srebrenicy'], [1997, 'uchwalenie Konstytucji RP'],
  [1999, 'wejście Polski do NATO'], [1999, 'reforma administracyjna – powiaty i 16 województw'], [2001, 'zamach na WTC; Chiny w WTO'], [2002, 'wprowadzenie euro w obiegu gotówkowym'],
  [2003, 'referendum akcesyjne w Polsce'], [2004, 'wejście Polski do UE'], [2007, 'Polska w strefie Schengen'], [2009, 'wejście w życie traktatu lizbońskiego'],
  [2010, 'katastrofa smoleńska'], [2014, 'aneksja Krymu przez Rosję'], [2015, 'kryzys migracyjny w Europie'], [2016, 'pierwszy szczyt Trójmorza (Dubrownik)'],
  [2019, 'Europejski Zielony Ład'], [2020, 'brexit – wyjście Wielkiej Brytanii z UE'], [2021, 'kryzys na granicy polsko-białoruskiej'], [2022, 'pełnoskalowa agresja Rosji na Ukrainę'],
  [2023, 'wybory parlamentarne – koalicja 15 października'], [2024, 'wybory do Parlamentu Europejskiego'], [2025, 'polska prezydencja w Radzie UE (I połowa roku)'], [2025, 'Karol Nawrocki prezydentem RP']
];

/* ---------- Dane i wykresy ----------
   type: hbar (słupki poziome), vbar (pionowe, szereg czasowy), stack (ufa/nie ufa), seats (miejsca w Sejmie) */
WOS.CHARTS = [
  { id: 'sejm2023', title: 'Wybory do Sejmu 2023 – wyniki komitetów', src: 'PKW, 15 X 2023', req: 'XI.10', type: 'hbar', unit: '%',
    data: [['PiS', 35.38, '194 mandaty'], ['KO', 30.70, '157 mandatów'], ['Trzecia Droga', 14.40, '65 mandatów'], ['Lewica', 8.61, '26 mandatów'], ['Konfederacja', 7.16, '18 mandatów'], ['Bezpartyjni Samorządowcy', 1.86, '0'], ['Polska Jest Jedna', 1.63, '0']],
    note: 'Frekwencja: 74,38% – najwyższa w historii III RP. Próg: 5% (partie), 8% (koalicje). Trzecia Droga startowała jako komitet koalicyjny (PSL + Polska 2050).',
    qs: [
      ['Który komitet zdobył najwięcej głosów w wyborach do Sejmu 2023?', ['KO', 'PiS', 'Trzecia Droga', 'Lewica'], 1, 'PiS – 35,38%, ale bez większości; rząd utworzyła koalicja KO, TD i Lewicy.'],
      ['Ile wynosiła frekwencja w wyborach do Sejmu 2023?', ['61,7%', '74,4%', '50,9%', '67,3%'], 1, ''],
      ['Ilu mandatów zabrakło PiS do samodzielnej większości (231)?', ['17', '37', '7', '0'], 1, '231 – 194 = 37.'],
      ['Który komitet przekroczył próg 8% dla koalicji?', ['Lewica', 'Trzecia Droga', 'Konfederacja', 'Bezpartyjni Samorządowcy'], 1, 'Trzecia Droga była komitetem koalicyjnym i uzyskała 14,4%.'],
      ['Ile łącznie mandatów zdobyły KO, Trzecia Droga i Lewica?', ['231', '248', '210', '260'], 1, '157 + 65 + 26 = 248.']
    ] },
  { id: 'prez2025a', title: 'Wybory prezydenckie 2025 – I tura', src: 'PKW, 18 V 2025', req: 'XI.10', type: 'hbar', unit: '%',
    data: [['Rafał Trzaskowski', 31.36], ['Karol Nawrocki', 29.54], ['Sławomir Mentzen', 14.81], ['Grzegorz Braun', 6.34], ['Szymon Hołownia', 4.99], ['Adrian Zandberg', 4.86], ['Magdalena Biejat', 4.23], ['Krzysztof Stanowski', 1.24], ['Joanna Senyszyn', 1.09], ['pozostali (4 kandydatów)', 1.54]],
    note: 'Frekwencja w I turze: 67,31%. Żaden kandydat nie uzyskał ponad 50% głosów → II tura.',
    qs: [
      ['Dlaczego w 2025 r. przeprowadzono II turę wyborów prezydenckich?', ['frekwencja była poniżej 50%', 'żaden kandydat nie uzyskał ponad połowy ważnych głosów', 'PKW unieważniła wybory', 'tak przewiduje każda elekcja'], 1, 'Art. 127 ust. 4 Konstytucji.'],
      ['Który kandydat zajął trzecie miejsce w I turze?', ['Grzegorz Braun', 'Sławomir Mentzen', 'Szymon Hołownia', 'Adrian Zandberg'], 1, ''],
      ['Jaką łącznie część głosów zdobyli w I turze dwaj kandydaci Konfederacji i KKP (Mentzen + Braun)?', ['ok. 11%', 'ok. 21%', 'ok. 31%', 'ok. 6%'], 1, '14,81 + 6,34 = 21,15%.']
    ] },
  { id: 'prez2025b', title: 'Wybory prezydenckie 2025 – II tura', src: 'PKW, 1 VI 2025', req: 'XI.10', type: 'hbar', unit: '%',
    data: [['Karol Nawrocki', 50.89], ['Rafał Trzaskowski', 49.11]],
    note: 'Frekwencja w II turze: 71,63% – wyższa niż w I turze (67,31%).',
    qs: [
      ['Jaka była różnica między kandydatami w II turze?', ['ok. 1,8 pkt proc.', 'ok. 5 pkt proc.', 'ok. 10 pkt proc.', 'ok. 0,2 pkt proc.'], 0, '50,89 – 49,11 = 1,78.'],
      ['Jak zmieniła się frekwencja między I a II turą?', ['spadła', 'wzrosła o ok. 4 pkt proc.', 'nie zmieniła się', 'wzrosła o 20 pkt proc.'], 1, '67,31% → 71,63%.']
    ] },
  { id: 'frekw', title: 'Frekwencja w wyborach do Sejmu 1989–2023', src: 'PKW', req: 'VIII.10', type: 'vbar', unit: '%',
    data: [['1989', 62.7], ['1991', 43.2], ['1993', 52.1], ['1997', 47.9], ['2001', 46.3], ['2005', 40.6], ['2007', 53.9], ['2011', 48.9], ['2015', 50.9], ['2019', 61.7], ['2023', 74.4]],
    note: 'Najniższa frekwencja – 2005 r. (40,6%), najwyższa – 2023 r. (74,4%). Wzrost w latach 2019–2023 łączy się z silną polaryzacją i mobilizacją wyborców.',
    qs: [
      ['W którym roku frekwencja w wyborach do Sejmu była najniższa?', ['1991', '2001', '2005', '2011'], 2, ''],
      ['Jaki trend obserwujemy w latach 2011–2023?', ['stały spadek', 'stały wzrost frekwencji', 'brak zmian', 'wahania wokół 40%'], 1, '48,9 → 50,9 → 61,7 → 74,4.'],
      ['W ilu wyborach (z pokazanych) frekwencja przekroczyła 50%?', ['3', '5', '6', '8'], 2, '1989, 1993, 2007, 2015, 2019, 2023 – sześć.']
    ] },
  { id: 'cbos2026', title: 'Zaufanie do instytucji – CBOS, luty 2026', src: 'CBOS, komunikat „Zaufanie społeczne” 2026', req: 'VIII.10', type: 'stack', unit: '%',
    data: [['Wojsko', 83, 10], ['Policja', 71, 21], ['NATO', 70, 17], ['Władze lokalne', 69, 22], ['Urzędnicy', 60, 30], ['RPO', 58, 16], ['Unia Europejska', 48, 43], ['Prezydent', 46, 47], ['Sądy', 37, 51], ['Sejm i Senat', 32, 59], ['Rząd', 32, 61], ['Media', 27, 59], ['Trybunał Konstytucyjny', 21, 61], ['Partie polityczne', 19, 70]],
    note: 'Pierwsza liczba – „ufam”, druga – „nie ufam”; reszta do 100% – „trudno powiedzieć”.',
    qs: [
      ['Której instytucji Polacy ufają najbardziej?', ['RPO', 'wojsku', 'prezydentowi', 'UE'], 1, ''],
      ['Wobec której instytucji odsetki zaufania i nieufności są niemal równe?', ['prezydent', 'NATO', 'sądy', 'partie'], 0, '46% wobec 47%.'],
      ['Dla której instytucji odsetek odpowiedzi „trudno powiedzieć” jest największy?', ['RPO', 'wojsko', 'rząd', 'Sejm i Senat'], 0, 'RPO: 100 – 58 – 16 = 26%.'],
      ['Ile instytucji (z pokazanych) cieszy się większym zaufaniem niż nieufnością?', ['5', '7', '9', '11'], 1, 'Wojsko, policja, NATO, władze lokalne, urzędnicy, RPO, UE.']
    ] },
  { id: 'urodzenia', title: 'Urodzenia żywe w Polsce (tys.)', src: 'GUS', req: 'VII.8', type: 'vbar', unit: 'tys.',
    data: [['1950', 763], ['1955', 794], ['1960', 670], ['1970', 548], ['1983', 724], ['1990', 548], ['2000', 378], ['2003', 351], ['2009', 418], ['2017', 402], ['2020', 355], ['2023', 273], ['2024', 252], ['2025', 238]],
    note: 'Wyż powojenny (lata 50.), echo wyżu (początek lat 80.), niż od lat 90.; rok 2025 – najmniej urodzeń od II wojny światowej. Dzietność 2025: 1,068.',
    qs: [
      ['Który okres na wykresie odpowiada echu wyżu powojennego?', ['1955', '1983', '2003', '2017'], 1, ''],
      ['O ile procent (w przybliżeniu) spadła liczba urodzeń między 1983 a 2025 r.?', ['o ok. 33%', 'o ok. 50%', 'o ok. 67%', 'o ok. 90%'], 2, '238/724 ≈ 0,33 – spadek o ok. 2/3.'],
      ['Krótki wzrost urodzeń około 2009 r. można wyjaśnić tym, że:', ['w wiek rodzicielski weszły roczniki wyżu z lat 80.', 'zniesiono podatki', 'Polska weszła do NATO', 'spadła długość życia'], 0, 'To „echo echa” wyżu powojennego.']
    ] },
  { id: 'budzet2026', title: 'Dochody budżetu państwa 2026 (mld zł)', src: 'ustawa budżetowa na 2026 r.', req: 'XI.23', type: 'hbar', unit: 'mld zł',
    data: [['VAT', 341.5], ['Akcyza', 103.3], ['CIT', 80.4], ['PIT', 32.0], ['Pozostałe (niepodatkowe, UE, inne)', 90.0]],
    note: 'Dochody łącznie: 647,2 mld zł; wydatki: 918,9 mld zł; deficyt: ok. 271,7 mld zł.',
    qs: [
      ['Jaki odsetek dochodów budżetu stanowi VAT (w przybliżeniu)?', ['ok. 25%', 'ok. 53%', 'ok. 75%', 'ok. 15%'], 1, '341,5 / 647,2 ≈ 53%.'],
      ['Ile wynosi deficyt jako odsetek wydatków (w przybliżeniu)?', ['ok. 10%', 'ok. 30%', 'ok. 50%', 'ok. 5%'], 1, '271,7 / 918,9 ≈ 30%.'],
      ['Który podatek jest podatkiem bezpośrednim?', ['VAT', 'akcyza', 'CIT', 'cło'], 2, '']
    ] },
  { id: 'gini', title: 'Współczynnik Giniego w wybranych państwach UE (2024)', src: 'Eurostat (EU-SILC), raport GUS „Polska na drodze zrównoważonego rozwoju”', req: 'V.4', type: 'hbar', unit: '',
    data: [['Bułgaria', 38.4], ['Litwa', 35.3], ['Łotwa', 34.2], ['UE-27', 29.4], ['Polska', 26.0], ['Słowenia', 23.8], ['Czechy', 23.7], ['Słowacja', 21.7]],
    note: 'Im wyższa wartość, tym większe nierówności dochodowe. W Polsce w 2015 r. Gini wynosił ok. 30,6.',
    qs: [
      ['Gdzie nierówności dochodowe są najmniejsze?', ['Bułgaria', 'Polska', 'Słowacja', 'Litwa'], 2, ''],
      ['Jak zmieniły się nierówności w Polsce w latach 2015–2024?', ['wzrosły', 'zmalały', 'nie zmieniły się', 'brak danych'], 1, 'Gini spadł z ok. 30,6 do 26,0.'],
      ['Polska na tle UE ma nierówności:', ['powyżej średniej', 'poniżej średniej', 'równe średniej', 'najwyższe'], 1, '']
    ] },
  { id: 'pe2024', title: 'Wybory do Parlamentu Europejskiego 2024 w Polsce', src: 'PKW, 9 VI 2024', req: 'XV.13', type: 'hbar', unit: '%',
    data: [['KO', 37.06, '21 mandatów'], ['PiS', 36.16, '20 mandatów'], ['Konfederacja', 12.08, '6 mandatów'], ['Trzecia Droga', 6.91, '3 mandaty'], ['Lewica', 6.30, '3 mandaty']],
    note: 'Frekwencja: 40,65%. Polska wybiera 53 eurodeputowanych.',
    qs: [
      ['Który komitet wygrał wybory do PE w 2024 r.?', ['PiS', 'KO', 'Konfederacja', 'Lewica'], 1, ''],
      ['Porównaj frekwencję w wyborach do PE (2024) i do Sejmu (2023):', ['była podobna', 'w wyborach do PE była o ok. 34 pkt proc. niższa', 'w wyborach do PE była wyższa', 'nie da się porównać'], 1, '40,65% wobec 74,38%.']
    ] },
  { id: 'sejm2026', title: 'Liczba posłów w klubach i kołach (XII 2026)', src: 'api.sejm.gov.pl', req: 'XIII.6', type: 'hbar', unit: 'posłów',
    data: [['KO', 154], ['PiS', 147], ['Rozwój Plus', 41], ['PSL – Trzecia Droga', 32], ['Lewica', 21], ['Konfederacja', 16], ['Polska 2050', 15], ['Centrum', 15], ['niezrzeszeni', 9], ['Razem (koło)', 4], ['Demokracja Bezpośrednia (koło)', 3], ['KKP (koło)', 3]],
    note: 'Razem 460 posłów. Klub – min. 15 posłów, koło – min. 3.',
    qs: [
      ['Ile posłów liczy łącznie KO, PSL, Lewica, Polska 2050 i Centrum?', ['222', '237', '252', '231'], 1, '154 + 32 + 21 + 15 + 15 = 237 – większość (powyżej 230).'],
      ['Które ugrupowania mają dokładnie minimalną liczbę posłów potrzebną do utworzenia klubu?', ['Konfederacja', 'Polska 2050 i Centrum', 'Lewica', 'Razem'], 1, 'Po 15 posłów.'],
      ['Gdyby PiS i Rozwój Plus znów działały razem, ile miałyby posłów?', ['168', '188', '194', '207'], 1, '147 + 41 = 188.']
    ] },
  { id: 'referenda', title: 'Frekwencja w referendach ogólnokrajowych III RP', src: 'PKW', req: 'XI.17', type: 'vbar', unit: '%',
    data: [['1996', 32.4], ['1997', 42.9], ['2003', 58.9], ['2015', 7.8], ['2023', 40.9]],
    note: 'Referendum jest wiążące, gdy frekwencja przekroczy 50% (nie dotyczy referendum konstytucyjnego).',
    qs: [
      ['Które referendum było wiążące dzięki frekwencji powyżej 50%?', ['1996', '1997', '2003', '2015'], 2, ''],
      ['Dlaczego referendum z 1997 r. było ważne mimo frekwencji 42,9%?', ['bo wygrało „tak”', 'bo referendum konstytucyjne nie wymaga progu frekwencji', 'bo tak zdecydował Sejm', 'nie było ważne'], 1, '']
    ] },
  { id: 'gmina', title: 'Struktura dochodów modelowej gminy (%) – dane przykładowe', src: 'model dydaktyczny (nie dotyczy konkretnej gminy)', req: 'XI.25', type: 'hbar', unit: '%',
    data: [['Udział w PIT', 28], ['Subwencja ogólna', 24], ['Dotacje celowe', 16], ['Podatek od nieruchomości', 14], ['Inne dochody własne', 12], ['Środki z UE', 6]],
    note: 'Dochody własne = udział w PIT + podatek od nieruchomości + inne dochody własne.',
    qs: [
      ['Jaki odsetek dochodów modelowej gminy to dochody własne?', ['28%', '42%', '54%', '70%'], 2, '28 + 14 + 12 = 54%.'],
      ['Jaki odsetek stanowią transfery z budżetu państwa (subwencja + dotacje)?', ['24%', '40%', '16%', '46%'], 1, '24 + 16 = 40%.'],
      ['Które źródło jest podatkiem lokalnym?', ['udział w PIT', 'podatek od nieruchomości', 'subwencja ogólna', 'dotacje celowe'], 1, '']
    ] },
  { id: 'swiat', title: 'Ludność kontynentów 1995 i 2025 (mln, w przybliżeniu)', src: 'ONZ, World Population Prospects (zaokrąglone)', req: 'VII.10', type: 'pair', unit: 'mln', labels: ['1995', '2025'],
    data: [['Azja', 3480, 4840], ['Afryka', 720, 1550], ['Europa', 727, 744], ['Ameryka Łacińska', 480, 665], ['Ameryka Północna', 300, 385], ['Oceania', 29, 46]],
    note: 'Ludność świata: ok. 5,7 mld (1995) → ok. 8,2 mld (2025).',
    qs: [
      ['Który kontynent w przybliżeniu podwoił liczbę ludności w ciągu 30 lat?', ['Azja', 'Afryka', 'Europa', 'Ameryka Północna'], 1, ''],
      ['Gdzie wzrost był najmniejszy (stagnacja)?', ['Europa', 'Oceania', 'Ameryka Łacińska', 'Afryka'], 0, '727 → 744 mln (ok. +2%).']
    ] }
];
