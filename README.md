# WOS – rozszerzenie

Aplikacja do nauki wiedzy o społeczeństwie w zakresie rozszerzonym, zbudowana wokół podstawy programowej (2022, ze zmianami z 2024 r. – bez treści usuniętych).

**Zawartość:** 15 działów i 128 punktów podstawy – do każdego notatka, pojęcia i pytania · 582 pojęcia (fiszki z powtórkami SM-2) · 566 pytań z wyjaśnieniami · „Kto to?” – 89 osób ze zdjęciami (Wikimedia Commons) · partie i liderzy · doktryny polityczne · 13 zestawów danych z wykresami (wybory, CBOS, GUS, budżet, Eurostat) · kalkulator D’Hondta i Sainte-Laguë z zadaniami · kworum i większości · Konstytucja (artykuły, kompetencje organów, proces ustawodawczy) · systemy polityczne · oś czasu · Błyskawica 60 s · egzamin próbny.

**Motywacja:** XP i poziomy (od Wyborcy do Prezydenta), combo ×2–×4, seria dni, cel dzienny, gwiazdki za punkty podstawy, 17 odznak.

- **Na telefonie:** otwórz stronę aplikacji i wybierz „Zainstaluj aplikację” / „Dodaj do ekranu głównego”. Działa offline.
- **Na komputerze:** plik `WOS_rozszerzenie.html`.

## Budowanie
Źródła w `src/` (treści: `src/content/s01_05.js` … `s13_15.js`, dane: `data_people.js`, `data_extra.js`). `python build.py` tworzy `WOS_rozszerzenie.html` i `docs/` (GitHub Pages: Settings → Pages → branch `main`, folder `/docs`). Metadane zdjęć: `tools/photos_people.json` (skrypt `tools/photos.py`).

## Aktualność
Dane o scenie politycznej (marszałkowie, kluby, liderzy, PE), budżet 2026, CBOS i GUS – stan na październik 2026 r. Przed maturą sprawdź aktualność. Treści mają charakter pomocniczy.
