# Dopisuje nowe pytania, pojęcia i zadania sprawdzające do pytania.xlsx (pomija już istniejące ID / treści).
# Użycie: python tools/append_xlsx.py plik.json  – JSON: {"questions": [...], "terms": [...], "tasks": [...]}
#  question: {"req","type":"wybór"|"P/F","q","opts":[...],"a":"B"|"P","expl"}
#  term:     {"req","term","def"}
#  task:     {"id","req","title","src","rows":[{"typ","q","dane","odp","pkt","expl"}]}
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xlsx_io
from openpyxl import load_workbook
from openpyxl.styles import Alignment
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pytania.xlsx')

def main(data):
    wb = load_workbook(P)
    ws = wb['Pytania']; have_q = {str(r[3]).strip() for r in ws.iter_rows(min_row=2, values_only=True) if r[3]}
    ids = [str(r[0]) for r in ws.iter_rows(min_row=2, values_only=True) if r[0]]
    nq = max([int(i[1:]) for i in ids if i[:1] == 'p' and i[1:].isdigit()] + [0])
    addq = 0
    for q in data.get('questions', []):
        if q['q'].strip() in have_q: continue
        nq += 1; opts = (q.get('opts') or []) + [''] * 4
        ws.append(['p%04d' % nq, q['req'], q['type'], q['q'], *opts[:4], q['a'], q.get('expl', '')]); have_q.add(q['q'].strip()); addq += 1
    wt = wb['Pojęcia']; have_t = {(str(r[1]), str(r[2]).strip().lower()) for r in wt.iter_rows(min_row=2, values_only=True) if r[2]}
    tids = [str(r[0]) for r in wt.iter_rows(min_row=2, values_only=True) if r[0]]
    nt = max([int(i[1:]) for i in tids if i[:1] == 't' and i[1:].isdigit()] + [0])
    addt = 0
    for t in data.get('terms', []):
        if (t['req'], t['term'].strip().lower()) in have_t: continue
        nt += 1; wt.append(['t%d' % nt, t['req'], t['term'], t['def']]); have_t.add((t['req'], t['term'].strip().lower())); addt += 1
    if 'Zadania' not in wb.sheetnames: xlsx_io.write_tasks(wb, [])
    wz = wb['Zadania']; have_z = {str(r[0]) for r in wz.iter_rows(min_row=2, values_only=True) if r[0]}
    addz = 0
    for z in data.get('tasks', []):
        if z['id'] in have_z: continue
        for i, it in enumerate(z['rows']):
            wz.append([z['id'], z['req'], z['title'] if i == 0 else '', z.get('src', '') if i == 0 else '', i + 1, it['typ'], it.get('q', ''), it.get('dane', ''), it.get('odp', ''), it.get('pkt', 1), it.get('expl', '')])
        have_z.add(z['id']); addz += 1
    for s in (ws, wt, wz):
        for row in s.iter_rows(min_row=2):
            for c in row: c.alignment = xlsx_io.WRAP
    wb.save(P)
    print(f'dodano: {addq} pytań, {addt} pojęć, {addz} zadań')

if __name__ == '__main__':
    main(json.load(open(sys.argv[1], encoding='utf-8')))
