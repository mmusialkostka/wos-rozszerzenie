/* ============================================================
   OSOBY do rozpoznawania (zdjęcia z Wikimedia Commons – WOS.PHOTOS wstrzykuje build.py)
   P(nazwa w Wikipedii, kategoria, krótki opis, punkt podstawy, [wskazówka])
   Kategorie: scena – polityka dziś, prez – prezydenci III RP, prem – premierzy III RP,
   mysl – myśliciele i teoretycy, mniej – mniejszości i kultura, swiat – świat i UE
   ============================================================ */
var WOS = window.WOS || (window.WOS = {});
WOS.PEOPLE = [];
WOS.PEOPLE_CATS = { scena: 'Polska scena polityczna (2026)', prez: 'Prezydenci III RP', prem: 'Premierzy III RP', mysl: 'Myśliciele i teoretycy', mniej: 'Mniejszości i kultura', swiat: 'Świat i Unia Europejska' };
(function () {
  function P(name, cat, desc, req, short) { WOS.PEOPLE.push({ name: name, cat: cat, desc: desc, req: req, short: short || name }); }
  // scena polityczna – stan na XII 2026
  P('Karol Nawrocki', 'scena', 'Prezydent RP od 6 sierpnia 2025 r.; wcześniej prezes IPN.', 'XI.6');
  P('Donald Tusk', 'scena', 'Premier (od XII 2023 r.; wcześniej 2007–2014), lider Koalicji Obywatelskiej; przewodniczący Rady Europejskiej 2014–2019.', 'XIII.6');
  P('Włodzimierz Czarzasty', 'scena', 'Marszałek Sejmu od 18 XI 2025 r., przewodniczący Nowej Lewicy.', 'XI.12');
  P('Małgorzata Kidawa-Błońska', 'scena', 'Marszałek Senatu od 13 XI 2023 r. (Koalicja Obywatelska).', 'XI.12');
  P('Jarosław Kaczyński', 'scena', 'Prezes Prawa i Sprawiedliwości (od 2003 r.); premier 2006–2007.', 'XIII.6');
  P('Władysław Kosiniak-Kamysz', 'scena', 'Prezes PSL; wicepremier i minister obrony narodowej.', 'XIII.6');
  P('Katarzyna Pełczyńska-Nałęcz', 'scena', 'Przewodnicząca Polski 2050 (I–X 2026) i minister funduszy; w X 2026 r. odeszła z rządu i została usunięta z partii.', 'XIII.6');
  P('Paweł Śliz', 'scena', 'Przewodniczący Polski 2050 od 2 XII 2026 r.; poseł z Krakowa.', 'XIII.6');
  P('Sławomir Mentzen', 'scena', 'Lider Nowej Nadziei, współprzewodniczący Rady Liderów Konfederacji.', 'XIII.6');
  P('Krzysztof Bosak', 'scena', 'Lider Ruchu Narodowego, współprzewodniczący Rady Liderów Konfederacji; wicemarszałek Sejmu.', 'XIII.6');
  P('Grzegorz Braun', 'scena', 'Lider Konfederacji Korony Polskiej, eurodeputowany.', 'XIII.6');
  P('Adrian Zandberg', 'scena', 'Współprzewodniczący partii Razem.', 'XIII.6');
  P('Mateusz Morawiecki', 'scena', 'Lider Rozwoju Plus (klub od VII 2026 r.); premier 2017–2023.', 'XIII.6');
  P('Paulina Hennig-Kloska', 'scena', 'Liderka klubu Centrum (rozłam w Polsce 2050, II 2026 r.).', 'XIII.6');
  P('Szymon Hołownia', 'scena', 'Założyciel Polski 2050; Marszałek Sejmu 2023–2025, następnie wicemarszałek.', 'XI.12');
  P('Przemysław Czarnek', 'scena', 'Polityk PiS, kandydat tej partii na premiera (ogłoszony w III 2026 r.).', 'XIII.6');
  P('Leszek Balcerowicz', 'scena', 'Autor planu transformacji gospodarczej (1990), wicepremier i minister finansów, prezes NBP.', 'XIII.7');
  // prezydenci
  P('Wojciech Jaruzelski', 'prez', 'Prezydent PRL/RP 1989–1990, wybrany przez Zgromadzenie Narodowe; autor stanu wojennego.', 'XIII.2');
  P('Lech Wałęsa', 'prez', 'Przywódca „Solidarności”, pokojowy Nobel 1983; prezydent RP 1990–1995 (pierwszy wybrany w wyborach powszechnych).', 'XIII.2');
  P('Aleksander Kwaśniewski', 'prez', 'Prezydent RP 1995–2005 (SLD); podpisał Konstytucję z 1997 r., wprowadził Polskę do NATO i UE.', 'XI.4');
  P('Lech Kaczyński', 'prez', 'Prezydent RP 2005–2010 (PiS); zginął w katastrofie smoleńskiej.', 'XIII.11');
  P('Bronisław Komorowski', 'prez', 'Prezydent RP 2010–2015 (PO); wcześniej Marszałek Sejmu.', 'XI.6');
  P('Andrzej Duda', 'prez', 'Prezydent RP 2015–2025 (kandydat PiS).', 'XI.6');
  // premierzy
  P('Tadeusz Mazowiecki', 'prem', 'Pierwszy niekomunistyczny premier (1989–1991); „gruba linia”.', 'XIII.2');
  P('Jan Krzysztof Bielecki', 'prem', 'Premier w 1991 r. (KLD).', 'XIII.5');
  P('Jan Olszewski', 'prem', 'Premier 1991–1992; rząd upadł po ujawnieniu tzw. listy Macierewicza.', 'XIII.3');
  P('Hanna Suchocka', 'prem', 'Pierwsza kobieta premier Polski (1992–1993, Unia Demokratyczna).', 'XIII.5');
  P('Waldemar Pawlak', 'prem', 'Premier (1992 i 1993–1995), prezes PSL.', 'XIII.5');
  P('Józef Oleksy', 'prem', 'Premier 1995–1996 (SLD), Marszałek Sejmu.', 'XIII.9');
  P('Włodzimierz Cimoszewicz', 'prem', 'Premier 1996–1997 (SLD), przewodniczący Komisji Konstytucyjnej ZN.', 'XI.4');
  P('Jerzy Buzek', 'prem', 'Premier 1997–2001 (AWS) – cztery reformy; przewodniczący Parlamentu Europejskiego 2009–2012.', 'XIII.11');
  P('Leszek Miller', 'prem', 'Premier 2001–2004 (SLD), wprowadził Polskę do UE.', 'XIII.11');
  P('Marek Belka', 'prem', 'Premier 2004–2005, później prezes NBP.', 'XIII.11');
  P('Kazimierz Marcinkiewicz', 'prem', 'Premier 2005–2006 (PiS).', 'XIII.11');
  P('Ewa Kopacz', 'prem', 'Premier 2014–2015 (PO), Marszałek Sejmu 2011–2014, wiceprzewodnicząca PE.', 'XIII.11');
  P('Beata Szydło', 'prem', 'Premier 2015–2017 (PiS).', 'XIII.11');
  // myśliciele
  P('Platon', 'mysl', 'Filozof grecki; dualizm duszy i ciała, idealne państwo rządzone przez filozofów.', 'I.1');
  P('Arystoteles', 'mysl', 'Filozof grecki; człowiek jako zoon politikon, naturalna geneza państwa (polis).', 'III.5');
  P('Tomasz z Akwinu', 'mysl', 'Teolog i filozof średniowieczny; hylemorfizm, dobro wspólne, teistyczne uzasadnienie władzy.', 'II.1');
  P('Thomas Hobbes', 'mysl', 'Autor „Lewiatana” (1651); stan natury jako „wojna wszystkich ze wszystkimi”.', 'III.5');
  P('John Locke', 'mysl', 'Ojciec liberalizmu; prawa naturalne (życie, wolność, własność), tabula rasa.', 'VIII.3');
  P('Jean-Jacques Rousseau', 'mysl', 'Autor „Umowy społecznej”; wola powszechna, suwerenność ludu.', 'III.5');
  P('Monteskiusz', 'mysl', 'Autor „O duchu praw” (1748); trójpodział władzy.', 'VIII.8');
  P('Edmund Burke', 'mysl', 'Twórca konserwatyzmu – „Rozważania o rewolucji we Francji” (1790).', 'VIII.3');
  P('Alexis de Tocqueville', 'mysl', 'Autor „O demokracji w Ameryce”; znaczenie stowarzyszeń i społeczeństwa obywatelskiego.', 'VI.1');
  P('John Stuart Mill', 'mysl', 'Liberał, autor eseju „O wolności”.', 'VIII.3');
  P('Adam Smith', 'mysl', 'Ojciec ekonomii liberalnej – „Bogactwo narodów”, „niewidzialna ręka rynku”.', 'XI.22');
  P('Karol Marks', 'mysl', 'Współtwórca marksizmu i „Manifestu komunistycznego”; walka klas, klasowa teoria państwa.', 'III.5');
  P('Max Weber', 'mysl', 'Socjolog; typy legitymizacji władzy, monopol państwa na przemoc, etyka protestancka.', 'III.3');
  P('Hannah Arendt', 'mysl', 'Autorka „Korzeni totalitaryzmu” (1951).', 'VIII.4');
  P('Francis Fukuyama', 'mysl', 'Autor tezy o „końcu historii” (1989/1992).', 'XV.2');
  P('Jan Paweł II', 'mysl', 'Papież (1978–2005); „demokracja bez wartości” (Centesimus annus), personalizm.', 'XV.2');
  P('Roman Dmowski', 'mysl', 'Ideolog polskiego nacjonalizmu, „Myśli nowoczesnego Polaka”, lider endecji.', 'VIII.3');
  P('Józef Piłsudski', 'mysl', 'Naczelnik Państwa, w młodości działacz PPS; twórca obozu sanacji.', 'VIII.3');
  P('Bolesław Limanowski', 'mysl', 'Współtwórca PPS (1892), teoretyk socjalizmu niepodległościowego.', 'VIII.3');
  P('Ignacy Daszyński', 'mysl', 'Przywódca PPS, premier Tymczasowego Rządu Ludowego w Lublinie (1918).', 'VIII.3');
  P('Wincenty Witos', 'mysl', 'Przywódca ruchu ludowego (PSL „Piast”), trzykrotny premier II RP.', 'VIII.3');
  P('Ludwik Krzywicki', 'mysl', 'Socjolog marksistowski, badacz ustrojów społeczno-gospodarczych.', 'VIII.9');
  P('Feliks Koneczny', 'mysl', 'Historyk, twórca teorii cywilizacji („O wielości cywilizacji”).', 'VIII.9');
  P('Florian Znaniecki', 'mysl', 'Twórca polskiej socjologii, „Chłop polski w Europie i Ameryce”.', 'VIII.9');
  P('Maria Ossowska', 'mysl', 'Socjolog moralności – „Ethos rycerski i jego odmiany”.', 'VIII.9');
  P('Józef Chałasiński', 'mysl', 'Socjolog – „Młode pokolenie chłopów”.', 'VIII.9');
  P('Joseph Nye', 'mysl', 'Twórca pojęcia soft power.', 'IX.5');
  P('Margaret Mead', 'mysl', 'Antropolożka; kultura prefiguratywna (socjalizacja odwrócona).', 'IV.3');
  P('Benito Mussolini', 'mysl', 'Duce, twórca włoskiego faszyzmu (rządy 1922–1943).', 'VIII.6');
  P('John Maynard Keynes', 'mysl', 'Ekonomista – interwencjonizm państwowy (keynesizm).', 'XI.22');
  P('Friedrich Hayek', 'mysl', 'Ekonomista i filozof liberalny – „Droga do zniewolenia”, neoliberalizm.', 'XI.22');
  P('Milton Friedman', 'mysl', 'Ekonomista – monetaryzm, szkoła chicagowska.', 'XI.22');
  // mniejszości i kultura
  P('Nikifor Krynicki', 'mniej', 'Łemko, malarz prymitywista z Krynicy.', 'III.11', 'Nikifor');
  P('Bronisława Wajs', 'mniej', 'Papusza – romska poetka.', 'III.11', 'Papusza (Bronisława Wajs)');
  P('Aleksander Majkowski', 'mniej', 'Kaszuba, autor „Życia i przygód Remusa”.', 'III.11');
  P('Florian Ceynowa', 'mniej', 'Budziciel tożsamości kaszubskiej (XIX w.).', 'III.11');
  P('Bohdan Ihor Antonycz', 'mniej', 'Poeta pochodzenia łemkowskiego.', 'III.11');
  P('Julian Tuwim', 'mniej', 'Poeta pochodzenia żydowskiego, współtwórca „Skamandra”.', 'III.11');
  P('Bruno Schulz', 'mniej', 'Pisarz i grafik pochodzenia żydowskiego z Drohobycza („Sklepy cynamonowe”).', 'III.11');
  // świat i UE
  P('Ursula von der Leyen', 'swiat', 'Przewodnicząca Komisji Europejskiej (od 2019 r., druga kadencja od XII 2024).', 'XV.11');
  P('António Costa', 'swiat', 'Przewodniczący Rady Europejskiej od XII 2024 r.', 'XV.11');
  P('Roberta Metsola', 'swiat', 'Przewodnicząca Parlamentu Europejskiego.', 'XV.11');
  P('Robert Schuman', 'swiat', 'Ojciec integracji europejskiej – deklaracja Schumana (1950).', 'XV.10');
  P('Jean Monnet', 'swiat', 'Ojciec integracji europejskiej, twórca planu EWWiS.', 'XV.10');
  P('Konrad Adenauer', 'swiat', 'Kanclerz RFN (1949–1963), chadek, ojciec integracji europejskiej.', 'VIII.3');
  P('Alcide De Gasperi', 'swiat', 'Premier Włoch, chadek, ojciec integracji europejskiej.', 'VIII.3');
  P('Wiktor Orbán', 'swiat', 'Premier Węgier 1998–2002 i 2010–2026 (Fidesz), symbol „demokracji nieliberalnej”; w 2026 r. przegrał wybory z partią Tisza Pétera Magyara.', 'VIII.7', 'Viktor Orbán');
  P('Emmanuel Macron', 'swiat', 'Prezydent Francji (od 2017 r.).', 'XII.4');
  P('Friedrich Merz', 'swiat', 'Kanclerz Niemiec (od 2025 r., CDU).', 'XII.3');
  P('Andy Burnham', 'swiat', 'Premier Wielkiej Brytanii od lipca 2026 r. (Partia Pracy); wcześniej burmistrz Wielkiego Manchesteru.', 'XII.3');
  P('Keir Starmer', 'swiat', 'Premier Wielkiej Brytanii w latach 2024–2026 (Partia Pracy); ustąpił w lipcu 2026 r.', 'XII.3');
  P('Donald Trump', 'swiat', 'Prezydent USA (2017–2021 i od 2025 r.).', 'XII.4');
  P('Władimir Putin', 'swiat', 'Prezydent Rosji – system superprezydencki.', 'XII.5');
  P('Xi Jinping', 'swiat', 'Przewodniczący ChRL i sekretarz generalny KPCh (od 2012/2013).', 'XV.7');
  P('Wołodymyr Zełenski', 'swiat', 'Prezydent Ukrainy (od 2019 r.).', 'XIV.3');
})();
