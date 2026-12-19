# Wspólny moduł: odczyt i zapis arkusza pytania.xlsx (pytania, pojęcia, zadania sprawdzające).
import hashlib
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation

Q_COLS = ['ID', 'Punkt', 'Typ', 'Pytanie', 'Odp. A', 'Odp. B', 'Odp. C', 'Odp. D', 'Poprawna', 'Wyjaśnienie', 'Obraz']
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
    _hdr(ws, Q_COLS, [9, 8, 7, 60, 28, 28, 28, 28, 9, 60, 34])
    for q in qs:
        opts = (q.get('opts') or []) + [''] * 4
        ws.append([q['id'], q['req'], 'P/F' if q['type'] == 'tf' else 'wybór', q['q'], *opts[:4],
                   ('P' if q['a'] else 'F') if q['type'] == 'tf' else 'ABCD'[q['a']], q.get('expl', ''),
                   (q['img'] + (' | ' + q['cap'] if q.get('cap') else '')) if q.get('img') else ''])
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
def _img(v):
    """Kolumna „Obraz”: wiki:Artykuł (zdjęcie z artykułu w polskiej Wikipedii), en:Artykuł (angielska)
    albo File:Nazwa.jpg (plik z Wikimedia Commons); po znaku | opcjonalny podpis pod obrazkiem."""
    if not v: return {}
    key, _, cap = v.partition('|')
    return {'img': key.strip(), 'cap': cap.strip()} if key.strip() else {}

def read(path, req_ids):
    """Zwraca (qs, terms, errors). Pytania/pojęcia w formacie aplikacji."""
    wb = load_workbook(path, data_only=True)
    errs, qs, terms, seen = [], [], [], set()
    ws = wb['Pytania']
    hdr = [_s(c.value) for c in ws[1]]; ix = {h: i for i, h in enumerate(hdr)}
    for rn, row in enumerate(ws.iter_rows(min_row=2, values_only=True), start=2):
        g = lambda k: _s(row[ix[k]]) if k in ix and ix[k] < len(row) else ''
        if not g('Pytanie'): continue
        img = _img(g('Obraz'))
        where = f'Pytania, wiersz {rn}'
        req, typ, a = g('Punkt'), g('Typ').lower(), g('Poprawna').upper()
        if req not in req_ids: errs.append(f'{where}: nieznany punkt „{req}”'); continue
        qid = g('ID') or 'x' + hashlib.sha1(g('Pytanie').encode()).hexdigest()[:8]
        if qid in seen: errs.append(f'{where}: powtórzone ID {qid}'); continue
        seen.add(qid)
        if typ in ('p/f', 'pf', 'prawda/fałsz'):
            if a not in ('P', 'F'): errs.append(f'{where}: dla P/F poprawna musi być P albo F'); continue
            qs.append({'id': qid, 'type': 'tf', 'q': g('Pytanie'), 'a': a == 'P', 'expl': g('Wyjaśnienie'), 'req': req, **img})
        else:
            opts = [g(k) for k in ('Odp. A', 'Odp. B', 'Odp. C', 'Odp. D')]
            letters = [l for l, o in zip('ABCD', opts) if o]
            opts = [o for o in opts if o]
            if len(opts) < 2: errs.append(f'{where}: potrzebne co najmniej 2 odpowiedzi'); continue
            if a not in letters: errs.append(f'{where}: poprawna „{a}” nie wskazuje wypełnionej odpowiedzi'); continue
            qs.append({'id': qid, 'type': 'mc', 'q': g('Pytanie'), 'opts': opts, 'a': letters.index(a), 'expl': g('Wyjaśnienie'), 'req': req, **img})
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

# ---------------- Zadania sprawdzające ----------------
Z_COLS = ['Zadanie', 'Punkt', 'Tytuł', 'Materiał', 'Nr', 'Typ', 'Polecenie', 'Dane', 'Odpowiedź', 'Pkt', 'Wyjaśnienie', 'Obraz']
Z_TYPES = ['wybór', 'wielokrotny', 'P/F', 'dopasuj', 'kolejność', 'luki', 'krótka']
Z_HELP = [
    'Zadania sprawdzające – arkusz „Zadania”',
    '',
    '• Jedno zadanie = kilka wierszy z tym samym ID w kolumnie „Zadanie” (każdy wiersz to jeden podpunkt). Tytuł i Materiał wpisz tylko w pierwszym wierszu zadania.',
    '• Materiał: tekst źródłowy, dane, opis sytuacji. Można używać: **pogrubienie**, wiersz „> ” – cytat, tabela: wiersze zaczynające się od | (np. | Partia | % |).',
    '• Typy podpunktów (kolumna „Typ”) i jak wypełnić „Dane” oraz „Odpowiedź” (każda pozycja w „Dane” w osobnej linii – Alt+Enter w komórce):',
    '   wybór – Dane: odpowiedzi; Odpowiedź: litera poprawnej (A, B, C…).',
    '   wielokrotny – Dane: odpowiedzi; Odpowiedź: litery poprawnych, np. A, C.',
    '   P/F – Dane: zdania; Odpowiedź: P lub F dla każdego zdania po kolei, np. P, F, P.',
    '   dopasuj – Dane: elementy do przyporządkowania, potem linia ---, potem możliwości (A, B, C… – mogą być nadmiarowe); Odpowiedź: np. 1-B, 2-A, 3-D.',
    '   kolejność – Dane: elementy W POPRAWNEJ kolejności (aplikacja je przetasuje); Odpowiedź: puste.',
    '   luki – Polecenie zawiera luki [1], [2]…; Dane: wyrazy do wyboru; Odpowiedź: np. 1-C, 2-A.',
    '   krótka – uczeń wpisuje odpowiedź; Odpowiedź: akceptowane warianty oddzielone średnikiem, np. Trybunał Konstytucyjny; TK. Wielkość liter i polskie znaki nie mają znaczenia, drobne literówki są tolerowane.',
    '• Obraz (opcjonalnie, w pierwszym wierszu zadania): ilustracja do materiału – zapis jak w arkuszu Pytania.',
    '• Pkt: 1 albo 2. Przy 2 pkt: komplet poprawnych = 2, jeden błąd = 1, więcej błędów = 0 (jak w zasadach oceniania).',
]

def write_tasks(wb, tasks):
    ws = wb.create_sheet('Zadania', 3)
    _hdr(ws, Z_COLS, [9, 8, 26, 60, 5, 11, 48, 42, 16, 5, 48, 34])
    for t in tasks:
        for i, it in enumerate(t['rows']):
            ws.append([t['id'], t['req'] if i == 0 else t['req'], t['title'] if i == 0 else '', t['src'] if i == 0 else '', i + 1, it['typ'], it['q'], it.get('dane', ''), it.get('odp', ''), it.get('pkt', 1), it.get('expl', ''), (t.get('img', '') + (' | ' + t['cap'] if t.get('cap') else '')) if i == 0 and t.get('img') else ''])
    n = ws.max_row + 1000
    dv = DataValidation(type='list', formula1='"' + ','.join(Z_TYPES) + '"', allow_blank=True); ws.add_data_validation(dv); dv.add(f'F2:F{n}')
    dv2 = DataValidation(type='list', formula1='"1,2"', allow_blank=True); ws.add_data_validation(dv2); dv2.add(f'J2:J{n}')
    dv3 = DataValidation(type='list', formula1="='Punkty podstawy'!$A$2:$A$500", allow_blank=True); ws.add_data_validation(dv3); dv3.add(f'B2:B{n}')
    for row in ws.iter_rows(min_row=2):
        for c in row: c.alignment = WRAP
    ins = wb['Instrukcja']; ins.append(['']); 
    for l in Z_HELP: ins.append([l])
    ins.cell(ins.max_row - len(Z_HELP) + 1, 1).font = Font(bold=True, size=14)

def _lines(s): return [x.strip() for x in str(s or '').replace('\r', '').split('\n') if x.strip()]
def _letters(s): return [x.strip().upper() for x in str(s or '').replace(';', ',').split(',') if x.strip()]
def _pairs(s):
    out = {}
    for p in _letters(s):
        if '-' not in p: raise ValueError(f'„{p}” – oczekiwano np. 1-B')
        a, b = p.split('-', 1); out[int(a.strip())] = b.strip()
    return out
L = 'ABCDEFGHIJKLMNOP'

def read_tasks(wb, req_ids):
    if 'Zadania' not in wb.sheetnames: return [], []
    ws = wb['Zadania']; errs, tasks, byid = [], [], {}
    hdr = [_s(c.value) for c in ws[1]]; ix = {h: i for i, h in enumerate(hdr)}
    for rn, row in enumerate(ws.iter_rows(min_row=2, values_only=True), start=2):
        g = lambda k: _s(row[ix[k]]) if k in ix and ix[k] < len(row) else ''
        zid = g('Zadanie')
        if not zid: continue
        where = f'Zadania, wiersz {rn} ({zid})'
        if zid not in byid:
            req = g('Punkt')
            if req not in req_ids: errs.append(f'{where}: nieznany punkt „{req}”'); byid[zid] = None; continue
            byid[zid] = {'id': zid, 'req': req, 'title': g('Tytuł') or zid, 'src': str(row[ix['Materiał']] or '').strip(), 'items': [], **_img(g('Obraz'))}
            tasks.append(byid[zid])
        t = byid[zid]
        if t is None: continue
        typ, q, dane, odp = g('Typ').lower(), g('Polecenie'), row[ix['Dane']], g('Odpowiedź')
        try: pts = int(float(g('Pkt') or 1))
        except ValueError: pts = 1
        it = {'q': q, 'pts': 2 if pts >= 2 else 1, 'expl': g('Wyjaśnienie')}
        try:
            if typ == 'wybór':
                o = _lines(dane); a = _letters(odp)
                if len(o) < 2 or len(a) != 1 or L.index(a[0]) >= len(o): raise ValueError('potrzebne ≥2 odpowiedzi i jedna litera poprawnej')
                it.update(t='mc', opts=o, a=L.index(a[0]))
            elif typ == 'wielokrotny':
                o = _lines(dane); a = _letters(odp)
                if len(o) < 3 or not a or any(L.index(x) >= len(o) for x in a): raise ValueError('potrzebne ≥3 odpowiedzi i litery poprawnych')
                it.update(t='multi', opts=o, a=sorted(L.index(x) for x in a))
            elif typ in ('p/f', 'pf'):
                o = _lines(dane); a = _letters(odp)
                if len(o) != len(a) or any(x not in ('P', 'F') for x in a): raise ValueError('liczba P/F musi równać się liczbie zdań')
                it.update(t='pf', stmts=o, a=[x == 'P' for x in a])
            elif typ == 'dopasuj':
                o = _lines(dane)
                if '---' not in o: raise ValueError('w Dane brak linii ---')
                k = o.index('---'); left, right = o[:k], o[k + 1:]; p = _pairs(odp)
                if sorted(p) != list(range(1, len(left) + 1)) or any(L.index(v) >= len(right) for v in p.values()): raise ValueError('odpowiedź musi wskazać literę dla każdego elementu 1…n')
                it.update(t='match', left=left, right=right, a=[L.index(p[i + 1]) for i in range(len(left))])
            elif typ == 'kolejność':
                o = _lines(dane)
                if len(o) < 3: raise ValueError('potrzebne ≥3 elementy')
                it.update(t='order', items=o)
            elif typ == 'luki':
                o = _lines(dane); p = _pairs(odp)
                import re
                gaps = sorted(int(x) for x in re.findall(r'\[(\d+)\]', q))
                if not gaps or sorted(p) != gaps or any(L.index(v) >= len(o) for v in p.values()): raise ValueError('luki [1]… w poleceniu muszą odpowiadać parom w odpowiedzi')
                it.update(t='gaps', opts=o, a={str(k): L.index(v) for k, v in p.items()})
            elif typ == 'krótka':
                acc = [x.strip() for x in odp.split(';') if x.strip()]
                if not acc: raise ValueError('brak akceptowanych odpowiedzi')
                it.update(t='short', acc=acc)
            else: raise ValueError(f'nieznany typ „{typ}”')
            if not q and typ != 'luki': raise ValueError('brak polecenia')
        except ValueError as e:
            errs.append(f'{where}: {e}'); continue
        t['items'].append(it)
    tasks = [t for t in tasks if t['items']]
    return tasks, errs
