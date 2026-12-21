"""Wprowadza do pytania.xlsx zmiany zaznaczone na stronie przeglad.html (plik zmiany.json).

  python tools/zastosuj_zmiany.py zmiany.json          → pokazuje, co zostanie zmienione (nic nie zapisuje)
  python tools/zastosuj_zmiany.py zmiany.json --zapisz → zapisuje (wcześniej robi kopię pytania_kopia_RRRRMMDD-GGMM.xlsx)

Klucze: p0123 (pytanie), t045 (pojęcie), Z-XI-01 (całe zadanie: nagłówek lub usunięcie), Z-XI-01#2 (podpunkt zadania).
Uwagi („note”) nie zmieniają Excela – są tylko wypisywane, żeby można je było przekazać dalej.
Excel musi być zamknięty.
"""
import json, os, shutil, sys, time
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
from openpyxl import load_workbook

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
X = os.path.join(D, 'pytania.xlsx')


def main(path, write):
    ch = json.load(open(path, encoding='utf-8'))
    if write and os.path.exists(os.path.join(D, '~$pytania.xlsx')):
        sys.exit('Excel ma otwarty pytania.xlsx – zamknij go i uruchom ponownie (inaczej Excel nadpisze zmiany).')
    wb = load_workbook(X)
    sheets = {'Pytania': wb['Pytania'], 'Pojęcia': wb['Pojęcia'], 'Zadania': wb['Zadania']}
    col = {n: {c.value: i + 1 for i, c in enumerate(ws[1]) if c.value} for n, ws in sheets.items()}
    done, notes, missing, to_delete = [], [], [], {n: set() for n in sheets}

    def rows_for(k):
        if '#' in k:
            z, nr = k.split('#', 1); ws = sheets['Zadania']
            return 'Zadania', [r for r in range(2, ws.max_row + 1) if str(ws.cell(r, 1).value) == z and str(ws.cell(r, col['Zadania']['Nr']).value) == nr]
        if k.startswith('Z-'):
            ws = sheets['Zadania']; return 'Zadania', [r for r in range(2, ws.max_row + 1) if str(ws.cell(r, 1).value) == k]
        n = 'Pytania' if k.startswith('p') else 'Pojęcia'; ws = sheets[n]
        return n, [r for r in range(2, ws.max_row + 1) if str(ws.cell(r, 1).value) == k]

    for k, c in ch.items():
        n, rows = rows_for(k)
        if not rows: missing.append(k); continue
        if c.get('note'): notes.append(f'{k}: {c["note"]}')
        if c.get('del'):
            to_delete[n].update(rows); done.append(f'USUŃ {k} ({len(rows)} wiersz/y)'); continue
        if c.get('edit'):
            target = rows[:1]  # nagłówek zadania = pierwszy wiersz; pytanie/pojęcie/podpunkt = jeden wiersz
            for f, v in c['edit'].items():
                if f not in col[n]: missing.append(f'{k}: brak kolumny {f}'); continue
                old = sheets[n].cell(target[0], col[n][f]).value
                sheets[n].cell(target[0], col[n][f]).value = v if v != '' else None
                done.append(f'POPRAW {k} · {f}: „{old or ""}” → „{v}”')

    for n, rows in to_delete.items():
        for r in sorted(rows, reverse=True): sheets[n].delete_rows(r)

    print('\n'.join(done) or '(brak zmian w Excelu)')
    if notes: print('\nUWAGI (nie zmieniają Excela – przekaż je Claude’owi):\n' + '\n'.join(notes))
    if missing: print('\nNIE ZNALEZIONO:\n' + '\n'.join(missing))
    if write and done:
        kopia = os.path.join(D, time.strftime('pytania_kopia_%Y%m%d-%H%M.xlsx'))
        shutil.copy2(X, kopia); wb.save(X)
        print(f'\nZapisano pytania.xlsx (kopia: {os.path.basename(kopia)}). Teraz: python build.py')
    elif done:
        print('\nTo był podgląd. Aby zapisać, dodaj --zapisz.')


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1], '--zapisz' in sys.argv)
