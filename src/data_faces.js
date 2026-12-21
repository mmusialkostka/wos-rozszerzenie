/* ============================================================
   ROZPOZNAJ POLITYKA – pytania, w których każda odpowiedź A–D to zdjęcie.
   F(imię i nazwisko, płeć k/m, kręgi, opis po odpowiedzi, [zapis zdjęcia], [punkt podstawy])
   Kręgi decydują o błędnych odpowiedziach: najpierw osoby z tego samego kręgu i tej samej płci,
   potem z kręgów pokrewnych (FACE_NEAR). Zdjęcia: główne zdjęcie artykułu w pl.wikipedii
   (albo podany zapis: wiki:/en:/File:) – pobiera je build.py, autor i licencja pod zdjęciem.
   Stan na grudzień 2026 r.
   ============================================================ */
var WOS = window.WOS || (window.WOS = {});
WOS.FACES = [];
WOS.FACE_CIRCLES = {
  prem: 'Premierzy III RP', prez: 'Prezydenci RP po 1989 r.', ko: 'Koalicja Obywatelska', lew: 'Lewica',
  trz: 'PSL, Polska 2050 i Centrum', pis: 'Prawica (PiS i Rozwój Plus)', pal: 'Otoczenie prezydenta', konf: 'Konfederacja',
  praw: 'Wymiar sprawiedliwości', usa: 'Prezydenci USA w XXI w.', eur: 'Przywódcy państw Europy', krol: 'Monarchowie',
  pap: 'Papieże', int: 'UE, ONZ i NATO'
};
WOS.FACE_NEAR = {
  prem: ['prez', 'ko', 'pis', 'trz'], prez: ['prem', 'pal'], ko: ['trz', 'lew', 'prem'], lew: ['ko', 'trz'], trz: ['ko', 'lew'],
  pis: ['pal', 'konf', 'prem'], pal: ['pis', 'prez'], konf: ['pis'], praw: ['pis', 'ko'],
  usa: ['eur'], eur: ['usa', 'krol', 'int'], krol: ['eur'], pap: ['eur'], int: ['eur', 'usa']
};
(function () {
  function F(name, sex, circles, desc, img, req) { WOS.FACES.push({ name: name, sex: sex, c: circles.split(' '), desc: desc, img: img || 'wiki:' + name, req: req || '' }); }

  // ---------- premierzy III RP ----------
  F('Tadeusz Mazowiecki', 'm', 'prem', 'Pierwszy niekomunistyczny premier po 1989 r. (1989–1991); jego rząd rozpoczął przemiany ustrojowe i plan Balcerowicza.', '', 'XIII.2');
  F('Jan Krzysztof Bielecki', 'm', 'prem', 'Premier w 1991 r. (Kongres Liberalno-Demokratyczny); kontynuował reformy rynkowe.', '', 'XIII.2');
  F('Jan Olszewski', 'm', 'prem', 'Premier 1991–1992; jego rząd odwołano w nocy 4 czerwca 1992 r. po próbie lustracji („noc teczek”).', '', 'XIII.2');
  F('Hanna Suchocka', 'k', 'prem', 'Pierwsza kobieta premier Polski (1992–1993, Unia Demokratyczna); później minister sprawiedliwości i ambasador przy Stolicy Apostolskiej.', '', 'XIII.2');
  F('Waldemar Pawlak', 'm', 'prem trz', 'Premier w 1992 r. i 1993–1995, wieloletni prezes PSL; najmłodszy premier III RP.', '', 'XIII.2');
  F('Józef Oleksy', 'm', 'prem', 'Premier 1995–1996 (SLD), wcześniej marszałek Sejmu; ustąpił w atmosferze oskarżeń o kontakty z rosyjskim wywiadem.', '', 'XIII.2');
  F('Włodzimierz Cimoszewicz', 'm', 'prem', 'Premier 1996–1997 (SLD); później minister spraw zagranicznych i marszałek Sejmu.', '', 'XIII.2');
  F('Jerzy Buzek', 'm', 'prem', 'Premier 1997–2001 (AWS) – cztery wielkie reformy (administracyjna, emerytalna, edukacji, zdrowia); przewodniczący Parlamentu Europejskiego 2009–2012.', '', 'XIII.11');
  F('Leszek Miller', 'm', 'prem', 'Premier 2001–2004 (SLD); jego rząd dokończył negocjacje i wprowadził Polskę do Unii Europejskiej.', '', 'XIII.11');
  F('Marek Belka', 'm', 'prem', 'Premier 2004–2005 (bezpartyjny, z poparciem SLD); później prezes Narodowego Banku Polskiego.', '', 'XIII.11');
  F('Kazimierz Marcinkiewicz', 'm', 'prem', 'Premier 2005–2006 – pierwszy szef rządu z PiS.', '', 'XIII.11');
  F('Jarosław Kaczyński', 'm', 'prem pis', 'Prezes Prawa i Sprawiedliwości od 2003 r.; premier 2006–2007 i wicepremier 2020–2023.', '', 'XIII.6');
  F('Donald Tusk', 'm', 'prem ko', 'Premier (2007–2014 i od grudnia 2023 r.), przewodniczący Koalicji Obywatelskiej; w latach 2014–2019 przewodniczący Rady Europejskiej.', '', 'XI.13');
  F('Ewa Kopacz', 'k', 'prem ko', 'Premier 2014–2015 (PO), wcześniej marszałek Sejmu i minister zdrowia; obecnie eurodeputowana.', '', 'XIII.11');
  F('Beata Szydło', 'k', 'prem pis', 'Premier 2015–2017 (PiS) – za jej rządów wprowadzono program 500+; następnie wicepremier i eurodeputowana.', '', 'XIII.11');
  F('Mateusz Morawiecki', 'm', 'prem pis', 'Premier 2017–2023 (PiS); w 2026 r. utworzył w Sejmie klub Rozwój Plus.', '', 'XIII.6');

  // ---------- prezydenci po 1989 r. ----------
  F('Wojciech Jaruzelski', 'm', 'prez', 'Prezydent 1989–1990, wybrany przez Zgromadzenie Narodowe; wcześniej I sekretarz PZPR, wprowadził stan wojenny.', '', 'XIII.2');
  F('Lech Wałęsa', 'm', 'prez', 'Przywódca „Solidarności”, pokojowy Nobel 1983; prezydent 1990–1995 – pierwszy wybrany w wyborach powszechnych.', '', 'XIII.2');
  F('Aleksander Kwaśniewski', 'm', 'prez', 'Prezydent 1995–2005 (wywodził się z SLD); podpisał Konstytucję z 1997 r., za jego kadencji Polska weszła do NATO i UE.', '', 'XI.6');
  F('Lech Kaczyński', 'm', 'prez', 'Prezydent 2005–2010, wcześniej prezydent Warszawy; zginął w katastrofie smoleńskiej 10 kwietnia 2010 r.', '', 'XI.6');
  F('Bronisław Komorowski', 'm', 'prez', 'Prezydent 2010–2015 (z PO), wcześniej marszałek Sejmu i minister obrony.', '', 'XI.6');
  F('Andrzej Duda', 'm', 'prez pal', 'Prezydent 2015–2025 (dwie kadencje), wybrany z poparciem PiS.', '', 'XI.6');
  F('Karol Nawrocki', 'm', 'prez pal', 'Prezydent RP od 6 sierpnia 2025 r.; wcześniej prezes Instytutu Pamięci Narodowej.', '', 'XI.6');

  // ---------- Koalicja Obywatelska i rząd ----------
  F('Rafał Trzaskowski', 'm', 'ko', 'Prezydent Warszawy od 2018 r., wiceprzewodniczący PO; kandydat w wyborach prezydenckich 2020 i 2025.', '', 'XIII.6');
  F('Małgorzata Kidawa-Błońska', 'k', 'ko', 'Marszałek Senatu od listopada 2023 r. (KO); wcześniej wicemarszałek Sejmu.', '', 'XI.12');
  F('Radosław Sikorski', 'm', 'ko', 'Wicepremier i minister spraw zagranicznych (KO); wcześniej m.in. minister obrony, marszałek Sejmu i eurodeputowany.', '', 'XI.13');
  F('Marcin Kierwiński', 'm', 'ko', 'Minister spraw wewnętrznych i administracji (KO) – odpowiada m.in. za policję i Straż Graniczną.', '', 'XI.13');
  F('Andrzej Domański', 'm', 'ko', 'Minister finansów (od 2025 r. – finansów i gospodarki) w rządzie Donalda Tuska; odpowiada m.in. za budżet państwa.', '', 'XI.13');
  F('Tomasz Siemoniak', 'm', 'ko', 'Minister – członek Rady Ministrów, koordynator służb specjalnych (KO); wcześniej minister obrony i spraw wewnętrznych.', '', 'XI.13');
  F('Barbara Nowacka', 'k', 'ko', 'Minister edukacji od grudnia 2023 r. (KO); przeprowadza reformę szkół „Kompas Jutra”.', '', 'XI.13');
  F('Katarzyna Lubnauer', 'k', 'ko', 'Wiceminister edukacji (sekretarz stanu w MEN), posłanka KO; w latach 2017–2019 przewodnicząca Nowoczesnej.', '', 'XI.13');

  // ---------- Lewica ----------
  F('Adrian Zandberg', 'm', 'lew', 'Współprzewodniczący partii Razem; kandydat w wyborach prezydenckich 2025 r.', '', 'XIII.6');
  F('Włodzimierz Czarzasty', 'm', 'lew', 'Marszałek Sejmu od 18 listopada 2025 r., przewodniczący Nowej Lewicy.', '', 'XI.12');
  F('Krzysztof Gawkowski', 'm', 'lew', 'Wicepremier i minister cyfryzacji (Nowa Lewica); odpowiada m.in. za cyberbezpieczeństwo.', '', 'XI.13');
  F('Robert Biedroń', 'm', 'lew', 'Polityk Nowej Lewicy, eurodeputowany; wcześniej prezydent Słupska i założyciel Wiosny.', '', 'XIII.6');
  F('Agnieszka Dziemianowicz-Bąk', 'k', 'lew', 'Minister rodziny, pracy i polityki społecznej (Nowa Lewica) od grudnia 2023 r.', '', 'XI.13');
  F('Magdalena Biejat', 'k', 'lew', 'Wicemarszałek Senatu (Lewica); kandydatka w wyborach prezydenckich 2025 r.', '', 'XIII.6');
  F('Joanna Scheuring-Wielgus', 'k', 'lew', 'Eurodeputowana Lewicy (od 2024 r.), wcześniej posłanka; znana z działań na rzecz praw kobiet.', '', 'XIII.6');
  F('Anna Maria Żukowska', 'k', 'lew', 'Posłanka Nowej Lewicy, w tej kadencji przewodnicząca klubu Lewicy w Sejmie.', '', 'XIII.6');

  // ---------- PSL, Polska 2050, Centrum ----------
  F('Władysław Kosiniak-Kamysz', 'm', 'trz', 'Prezes PSL, wicepremier i minister obrony narodowej od grudnia 2023 r.', '', 'XI.13');
  F('Szymon Hołownia', 'm', 'trz', 'Założyciel Polski 2050; marszałek Sejmu 2023–2025, następnie wicemarszałek Sejmu.', '', 'XI.12');
  F('Katarzyna Pełczyńska-Nałęcz', 'k', 'trz', 'Minister funduszy i polityki regionalnej w rządzie Tuska (od 2023 r.); w 2026 r. przewodnicząca Polski 2050.', '', 'XIII.6');
  F('Paulina Hennig-Kloska', 'k', 'trz', 'Minister klimatu i środowiska od 2023 r.; w lutym 2026 r. wyprowadziła część posłów z Polski 2050 i założyła klub Centrum.', '', 'XIII.6');
  F('Ryszard Petru', 'm', 'trz', 'Ekonomista, założyciel Nowoczesnej (2015); w obecnej kadencji poseł Polski 2050, a od 2026 r. klubu Centrum.', '', 'XIII.6');
  F('Marta Cienkowska', 'k', 'trz', 'Minister kultury i dziedzictwa narodowego od lipca 2025 r. (Polska 2050).', '', 'XI.13');
  F('Piotr Zgorzelski', 'm', 'trz', 'Wicemarszałek Sejmu z PSL (także w poprzedniej kadencji).', '', 'XI.12');
  F('Dariusz Klimczak', 'm', 'trz', 'Minister infrastruktury (PSL) od grudnia 2023 r. – odpowiada m.in. za kolej i drogi.', '', 'XI.13');

  // ---------- prawica ----------
  F('Przemysław Czarnek', 'm', 'pis', 'Polityk PiS, minister edukacji i nauki 2020–2023; w 2026 r. ogłoszony kandydatem PiS na premiera.', '', 'XIII.6');
  F('Marcin Horała', 'm', 'pis', 'Wicemarszałek Sejmu od września 2026 r.; w 2026 r. przeszedł z PiS do klubu Rozwój Plus Mateusza Morawieckiego.', '', 'XI.12');
  F('Zbigniew Ziobro', 'm', 'pis praw', 'Minister sprawiedliwości i prokurator generalny 2015–2023, lider Suwerennej Polski; objęty zarzutami prokuratury (m.in. w sprawie Funduszu Sprawiedliwości), przebywa za granicą.', '', 'XI.18');
  F('Mariusz Błaszczak', 'm', 'pis', 'Przewodniczący klubu PiS w Sejmie; w latach 2018–2023 minister obrony narodowej.', '', 'XIII.6');

  // ---------- otoczenie prezydenta ----------
  F('Zbigniew Bogucki', 'm', 'pal', 'Szef Kancelarii Prezydenta Karola Nawrockiego od 2025 r.; wcześniej wojewoda zachodniopomorski i poseł PiS.', 'en:Zbigniew Bogucki', 'XI.6');
  F('Rafał Leśkiewicz', 'm', 'pal', 'Rzecznik prasowy Prezydenta RP od 2025 r.; wcześniej rzecznik IPN.', '', 'XI.6');
  F('Marcin Przydacz', 'm', 'pal', 'Szef Biura Polityki Międzynarodowej Prezydenta Nawrockiego; wcześniej wiceminister spraw zagranicznych.', '', 'XI.6');
  F('Paweł Szefernaker', 'm', 'pal', 'Szef Gabinetu Prezydenta Nawrockiego, szef jego kampanii wyborczej w 2025 r.', '', 'XI.6');

  // ---------- Konfederacja ----------
  F('Krzysztof Bosak', 'm', 'konf', 'Wicemarszałek Sejmu, lider Ruchu Narodowego i współprzewodniczący Konfederacji.', '', 'XIII.6');
  F('Sławomir Mentzen', 'm', 'konf', 'Lider Nowej Nadziei i współprzewodniczący Konfederacji; w wyborach prezydenckich 2025 r. zajął 3. miejsce.', '', 'XIII.6');
  F('Grzegorz Braun', 'm', 'konf', 'Lider Konfederacji Korony Polskiej, eurodeputowany; w wyborach prezydenckich 2025 r. zajął 4. miejsce.', '', 'XIII.6');
  F('Przemysław Wipler', 'm', 'konf', 'Poseł Konfederacji (Nowa Nadzieja), prawnik i publicysta.', '', 'XIII.6');

  // ---------- wymiar sprawiedliwości ----------
  F('Waldemar Żurek', 'm', 'praw ko', 'Minister sprawiedliwości i prokurator generalny od lipca 2025 r.; sędzia, wcześniej rzecznik Krajowej Rady Sądownictwa.', '', 'XI.18');
  F('Bogdan Święczkowski', 'm', 'praw pis', 'Prezes Trybunału Konstytucyjnego od 2024 r., wcześniej prokurator krajowy; od października 2026 r. trwa spór o to, kto kieruje TK.', '', 'XI.17');
  F('Adam Bodnar', 'm', 'praw ko', 'Minister sprawiedliwości 2023–2025, wcześniej Rzecznik Praw Obywatelskich (2015–2021); obecnie senator.', '', 'XI.18');
  F('Anna Korwin-Piotrowska', 'k', 'praw', 'Sędzia, prezes stowarzyszenia sędziów „Themis”; wybrana przez Sejm do TK w 2026 r. (prezydent nie odebrał ślubowania); od października 2026 r. kieruje Trybunałem – legalność tego kroku jest sporna.', '', 'XI.17');
  F('Małgorzata Manowska', 'k', 'praw', 'Pierwsza prezes Sądu Najwyższego w latach 2020–2026; jej następcą został Zbigniew Kapiński.', '', 'XI.18');
  F('Julia Przyłębska', 'k', 'praw', 'Prezes Trybunału Konstytucyjnego w latach 2016–2024.', '', 'XI.17');
  F('Krystyna Pawłowicz', 'k', 'praw', 'Sędzia Trybunału Konstytucyjnego od 2019 r., wcześniej posłanka PiS.', '', 'XI.17');

  // ---------- prezydenci USA w XXI w. ----------
  F('George W. Bush', 'm', 'usa', '43. prezydent USA (2001–2009, republikanin); po zamachach 11 września rozpoczął wojny w Afganistanie i Iraku.', '', 'XII.4');
  F('Barack Obama', 'm', 'usa', '44. prezydent USA (2009–2017, demokrata) – pierwszy Afroamerykanin na tym urzędzie; pokojowy Nobel 2009.', '', 'XII.4');
  F('Donald Trump', 'm', 'usa', '45. i 47. prezydent USA (2017–2021 i od 2025 r., republikanin).', '', 'XII.4');
  F('Joe Biden', 'm', 'usa', '46. prezydent USA (2021–2025, demokrata); wcześniej wiceprezydent Baracka Obamy.', '', 'XII.4');

  // ---------- przywódcy państw Europy ----------
  F('Friedrich Merz', 'm', 'eur', 'Kanclerz Niemiec od maja 2025 r. (CDU) – szef rządu federalnego, faktycznie najważniejszy polityk w Niemczech.', '', 'XII.3');
  F('Frank-Walter Steinmeier', 'm', 'eur', 'Prezydent federalny Niemiec od 2017 r. – głowa państwa o funkcjach głównie reprezentacyjnych; wcześniej minister spraw zagranicznych.', '', 'XII.3');
  F('Władimir Putin', 'm', 'eur', 'Prezydent Rosji (2000–2008 i od 2012 r., w latach 2008–2012 premier); rządzi autorytarnie, w 2022 r. rozpoczął pełnoskalową inwazję na Ukrainę.', '', 'XII.5');
  F('Emmanuel Macron', 'm', 'eur', 'Prezydent Francji od 2017 r. (druga kadencja od 2022 r.); założyciel ugrupowania En Marche / Renaissance.', '', 'XII.4');
  F('Petr Pavel', 'm', 'eur', 'Prezydent Czech od 2023 r.; generał, wcześniej przewodniczący Komitetu Wojskowego NATO.', '', 'XII.4');
  F('Andrej Babiš', 'm', 'eur', 'Premier Czech (2017–2021 i ponownie od grudnia 2025 r.), lider ruchu ANO, przedsiębiorca.', '', 'XII.3');
  F('Robert Fico', 'm', 'eur', 'Premier Słowacji (po raz czwarty od 2023 r.), lider partii Smer; w 2024 r. przeżył zamach na swoje życie.', '', 'XII.3');
  F('Péter Magyar', 'm', 'eur', 'Premier Węgier od maja 2026 r., lider partii Tisza; jego zwycięstwo wyborcze zakończyło 16-letnie rządy Viktora Orbána.', '', 'XII.3');
  F('Viktor Orbán', 'm', 'eur', 'Premier Węgier 1998–2002 i 2010–2026 (Fidesz); symbol „demokracji nieliberalnej”.', 'wiki:Viktor Orbán', 'VIII.7');

  // ---------- monarchowie ----------
  F('Karol III', 'm', 'krol', 'Król Wielkiej Brytanii od 8 września 2022 r. (koronowany w 2023 r.), syn Elżbiety II; „panuje, ale nie rządzi”.', 'wiki:Karol III (król Wielkiej Brytanii)', 'XII.3');
  F('Wilhelm Aleksander', 'm', 'krol', 'Król Niderlandów od 2013 r., gdy abdykowała jego matka, królowa Beatrycze.', 'wiki:Wilhelm Aleksander', 'XII.3');
  F('Filip', 'm', 'krol', 'Król Belgów od 2013 r., po abdykacji ojca, Alberta II.', 'en:Philippe of Belgium', 'XII.3');
  F('Haakon VIII', 'm', 'krol', 'Król Norwegii od 28 sierpnia 2026 r., po śmierci ojca, Haralda V (panującego od 1991 r.).', 'en:Haakon VIII', 'XII.3');
  F('Filip VI', 'm', 'krol', 'Król Hiszpanii od 2014 r., po abdykacji ojca, Jana Karola I.', 'wiki:Filip VI Burbon', 'XII.3');

  // ---------- papieże ----------
  F('Franciszek', 'm', 'pap', 'Papież 2013–2025 (Jorge Mario Bergoglio z Argentyny) – pierwszy papież z Ameryki Łacińskiej; zmarł 21 kwietnia 2025 r.', 'wiki:Franciszek (papież)', 'III.2');
  F('Leon XIV', 'm', 'pap', 'Papież od 8 maja 2025 r. (Robert Francis Prevost) – pierwszy papież z USA.', '', 'III.2');
  F('Benedykt XVI', 'm', 'pap', 'Papież 2005–2013 (Joseph Ratzinger z Niemiec); w 2013 r. zrezygnował z urzędu.', '', 'III.2');
  F('Jan Paweł II', 'm', 'pap', 'Papież 1978–2005 (Karol Wojtyła) – pierwszy papież Polak, święty Kościoła katolickiego.', '', 'III.2');

  // ---------- UE, ONZ, NATO ----------
  F('Roberta Metsola', 'k', 'int', 'Przewodnicząca Parlamentu Europejskiego od 2022 r. (Malta, Europejska Partia Ludowa).', '', 'XV.11');
  F('Ursula von der Leyen', 'k', 'int', 'Przewodnicząca Komisji Europejskiej od 2019 r. (druga kadencja od grudnia 2024 r.); wcześniej minister obrony Niemiec.', '', 'XV.11');
  F('Kaja Kallas', 'k', 'int', 'Wysoka przedstawiciel UE do spraw zagranicznych i polityki bezpieczeństwa od grudnia 2024 r.; wcześniej premier Estonii.', '', 'XV.11');
  F('Christine Lagarde', 'k', 'int', 'Prezes Europejskiego Banku Centralnego od 2019 r.; wcześniej dyrektor Międzynarodowego Funduszu Walutowego.', '', 'XV.11');
  F('António Costa', 'm', 'int', 'Przewodniczący Rady Europejskiej od grudnia 2024 r.; wcześniej premier Portugalii.', '', 'XV.11');
  F('António Guterres', 'm', 'int', 'Sekretarz generalny ONZ od 2017 r. (kadencja kończy się 31 grudnia 2026 r.); wcześniej premier Portugalii.', '', 'XIV.5');
  F('Mark Rutte', 'm', 'int', 'Sekretarz generalny NATO od października 2024 r.; wcześniej przez 14 lat premier Holandii.', '', 'XIV.6');
  F('Jens Stoltenberg', 'm', 'int', 'Sekretarz generalny NATO 2014–2024, wcześniej premier Norwegii.', '', 'XIV.6');
})();
