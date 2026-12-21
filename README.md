# WOS – rozszerzenie

Aplikacja do nauki wiedzy o społeczeństwie w zakresie rozszerzonym, zbudowana wokół podstawy programowej (2022, ze zmianami z 2024 r. – bez treści usuniętych).

**Zawartość:** 15 działów i 128 punktów podstawy – do każdego notatka, pojęcia i pytania · 582 pojęcia (fiszki z powtórkami SM-2) · 566 pytań z wyjaśnieniami · „Kto to?” – 89 osób ze zdjęciami (Wikimedia Commons) · partie i liderzy · doktryny polityczne · 13 zestawów danych z wykresami (wybory, CBOS, GUS, budżet, Eurostat) · kalkulator D’Hondta i Sainte-Laguë z zadaniami · kworum i większości · Konstytucja (artykuły, kompetencje organów, proces ustawodawczy) · systemy polityczne · oś czasu · Błyskawica 60 s · egzamin próbny.

**Motywacja:** XP i 15 poziomów (od Wyborcy do Prezydenta – progi rosną, najwyższy wymaga ok. 58 000 XP), combo ×2–×4, seria dni, cel dzienny, gwiazdki za punkty podstawy, 17 odznak.

- **Na telefonie:** otwórz stronę aplikacji i wybierz „Zainstaluj aplikację” / „Dodaj do ekranu głównego”. Działa offline.
- **Na komputerze:** plik `WOS_rozszerzenie.html`.

## Budowanie
Źródła w `src/` (treści: `src/content/s01_05.js` … `s13_15.js`, dane: `data_people.js`, `data_extra.js`). `python build.py` tworzy `WOS_rozszerzenie.html` i `docs/` (GitHub Pages: Settings → Pages → branch `main`, folder `/docs`). Metadane zdjęć: `tools/photos_people.json` (skrypt `tools/photos.py`).

## Aktualność
Dane o scenie politycznej (marszałkowie, kluby, liderzy, PE), budżet 2026, CBOS i GUS – stan na październik 2026 r. Przed maturą sprawdź aktualność. Treści mają charakter pomocniczy.

## Przegląd i poprawianie bazy pytań

```
python tools/przeglad.py                              # tworzy przeglad.html (tylko lokalnie)
python tools/zastosuj_zmiany.py zmiany.json           # podgląd zmian
python tools/zastosuj_zmiany.py zmiany.json --zapisz  # zapis do pytania.xlsx (Excel zamknięty; robi kopię)
python build.py
```

Na stronie `przeglad.html` każda pozycja ma numer (p0123, t045, Z-XI-01, Z-XI-01#2) i przyciski Popraw / Uwaga / Usuń.
Zmiany pamięta przeglądarka; „Pobierz zmiany” zapisuje `zmiany.json`, „Lista zmian jako tekst” daje listę do wklejenia.

## Obrazki

Kolumna „Obraz” w arkuszach Pytania i Zadania: `wiki:Tytuł artykułu`, `en:Title`, `File:Plik.jpg` (Wikimedia Commons)
lub `unsplash:temat-N`; po `|` opcjonalny podpis. Dane o autorze i licencji: `tools/photos_images.json` (uzupełnia `build.py`).
