# Wspólny moduł: odczyt i zapis arkusza pytania.xlsx (pytania, pojęcia, zadania sprawdzające).
import hashlib
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation

Q_COLS = ['ID', 'Punkt', 'Typ', 'Pytanie', 'Odp. A', 'Odp. B', 'Odp. C', 'Odp. D', 'Poprawna', 'Wyjaśnienie']
T_COLS = ['ID', 'Punkt', 'Pojęcie', 'Definicja']
HEAD = PatternFill('solid', fgColor='1F2A44')
WRAP = Alignment(wrap_text=True, vertical='top')

def _hdr(ws, cols, widths):
    ws.append(cols)
    for i, c in enumerate(ws[1]):
        c.font = Font(bold=True, color='FFFFFF'); c.fill = HEAD; c.alignment = Alignment(vertical='center', wrap_text=True)
        ws.column_dimensions[c.column_letter].width = widths[i]
    ws.freeze_panes = 'C2'; ws.auto_filter.ref = ws.dimensions

def write(path, reqs, qs, terms, tasks_sheet=None):
    wb = Workbook()
    ins = wb.active; ins.title = 'Instrukcja'
    for line in [
        'Jak edytować pytania i pojęcia',
        '',
        '• Arkusz „Pytania”: jeden wiersz = jedno pytanie. Usuń wiersz, aby usunąć pytanie; dopisz wiersz, aby dodać nowe.',
        '• Kolumna „Punkt”: numer punktu podstawy, np. XI.6 (lista w arkuszu „Punkty podstawy”).',
        '• Kolumna „Typ”: „wybór” (jednokrotny wybór, 2–4 odpowiedzi A–D) albo „P/F” (prawda/fałsz – wtedy odpowiedzi A–D zostaw puste).',
        '• Kolumna „Poprawna”: dla „wybór” litera A, B, C lub D; dla „P/F” – P albo F.',
        '• Kolejność odpowiedzi nie ma znaczenia – aplikacja i tak je losuje.',
        '• Kolumna „ID”: nowe wiersze zostaw z pustym ID – nadawane jest automatycznie. Nie zmieniaj ID istniejących pojęć (od nich zależą powtórki uczniów).',
        '• Arkusz „Pojęcia”: pojęcie i definicja; trafiają do fiszek, słownika i quizów.',
        '• Po zapisaniu pliku uruchom: python build.py – aplikacja zbuduje się z tego arkusza. Błędy (np. zły numer punktu) zostaną wypisane.',
    ]:
        ins.append([line])
    ins['A1'].font = Font(bold=True, size=14); ins.column_dimensions['A'].width = 130

    ws = wb.create_sheet('Pytania')
    _hdr(ws, Q_COLS, [9, 8, 7, 60, 28, 28, 28, 28, 9, 60])
    for q in qs:
        opts = (q.get('opts') or []) + [''] * 4
        ws.append([q['id'], q['req'], 'P/F' if q['type'] == 'tf' else 'wybór', q['q'], *opts[:4],
                   ('P' if q['a'] else 'F') if q['type'] == 'tf' else 'ABCD'[q['a']], q.get('expl', '')])
    n = ws.max_row + 500
    dv = DataValidation(type='list', formula1='"wybór,P/F"', allow_blank=True); ws.add_data_validation(dv); dv.add(f'C2:C{n}')
    dv2 = DataValidation(type='list', formula1='"A,B,C,D,P,F"', allow_blank=True); ws.add_data_validation(dv2); dv2.add(f'I2:I{n}')
    dv3 = DataValidation(type='list', formula1="='Punkty podstawy'!$A$2:$A$500", allow_blank=True); ws.add_data_validation(dv3); dv3.add(f'B2:B{n}')

    wt = wb.create_sheet('Pojęcia')
    _hdr(wt, T_COLS, [9, 8, 34, 110])
    for t in terms: wt.append([t['id'], t['req'], t['term'], t['def']])
    dv4 = DataValidation(type='list', formula1="='Punkty podstawy'!$A$2:$A$500", allow_blank=True); wt.add_data_validation(dv4); dv4.add(f'B2:B{wt.max_row + 500}')

    if tasks_sheet: tasks_sheet(wb)

    wr = wb.create_sheet('Punkty podstawy')
    _hdr(wr, ['Punkt', 'Dział', 'Wymaganie'], [9, 7, 140])
    for r in reqs: wr.append([r['id'], r['sec'], r['text']])
    for s in wb.worksheets[1:]:
        for row in s.iter_rows(min_row=2):
            for c in row: c.alignment = WRAP
    wb.save(path)

def _s(v): return '' if v is None else str(v).strip()

def read(path, req_ids):
    """Zwraca (qs, terms, errors). Pytania/pojęcia w formacie aplikacji."""
    wb = load_workbook(path, data_only=True)
    errs, qs, terms, seen = [], [], [], set()
    ws = wb['Pytania']
    hdr = [_s(c.value) for c in ws[1]]; ix = {h: i for i, h in enumerate(hdr)}
    for rn, row in enumerate(ws.iter_rows(min_row=2, values_only=True), start=2):
        g = lambda k: _s(row[ix[k]]) if ix[k] < len(row) else ''
        if not g('Pytanie'): continue
        where = f'Pytania, wiersz {rn}'
        req, typ, a = g('Punkt'), g('Typ').lower(), g('Poprawna').upper()
        if req not in req_ids: errs.append(f'{where}: nieznany punkt „{req}”'); continue
        qid = g('ID') or 'x' + hashlib.sha1(g('Pytanie').encode()).hexdigest()[:8]
        if qid in seen: errs.append(f'{where}: powtórzone ID {qid}'); continue
        seen.add(qid)
        if typ in ('p/f', 'pf', 'prawda/fałsz'):
            if a not in ('P', 'F'): errs.append(f'{where}: dla P/F poprawna musi być P albo F'); continue
            qs.append({'id': qid, 'type': 'tf', 'q': g('Pytanie'), 'a': a == 'P', 'expl': g('Wyjaśnienie'), 'req': req})
        else:
            opts = [g(k) for k in ('Odp. A', 'Odp. B', 'Odp. C', 'Odp. D')]
            letters = [l for l, o in zip('ABCD', opts) if o]
            opts = [o for o in opts if o]
            if len(opts) < 2: errs.append(f'{where}: potrzebne co najmniej 2 odpowiedzi'); continue
            if a not in letters: errs.append(f'{where}: poprawna „{a}” nie wskazuje wypełnionej odpowiedzi'); continue
            qs.append({'id': qid, 'type': 'mc', 'q': g('Pytanie'), 'opts': opts, 'a': letters.index(a), 'expl': g('Wyjaśnienie'), 'req': req})
    wt = wb['Pojęcia']; tseen = set()
    for rn, row in enumerate(wt.iter_rows(min_row=2, values_only=True), start=2):
        row = list(row) + [None] * 4
        tid, req, term, d = map(_s, row[:4])
        if not term: continue
        if req not in req_ids: errs.append(f'Pojęcia, wiersz {rn}: nieznany punkt „{req}”'); continue
        if not d: errs.append(f'Pojęcia, wiersz {rn}: brak definicji'); continue
        tid = tid or 'x' + hashlib.sha1(term.encode()).hexdigest()[:8]
        if tid in tseen: errs.append(f'Pojęcia, wiersz {rn}: powtórzone ID {tid}'); continue
        tseen.add(tid)
        terms.append({'id': tid, 'term': term, 'def': d, 'req': req})
    return qs, terms, errs, wb
