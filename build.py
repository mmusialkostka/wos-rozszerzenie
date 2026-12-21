# Składa aplikację:
#  1) WOS_rozszerzenie.html – jeden plik do otwierania na komputerze,
#  2) docs/ – wersja PWA (instalowana na telefonie) do opublikowania na GitHub Pages.
import os, sys, json, hashlib, shutil, subprocess
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
D = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(D, 'src')
r = lambda f: open(os.path.join(S, f), encoding='utf-8').read()

JS = ['dsl.js', 'content/s01_05.js', 'content/s06_10.js', 'content/s11_12.js', 'content/s13_15.js', 'content/x_poszerzenie.js', '__XLSX__',
      'data_people.js', 'data_extra.js', 'data_faces.js', '__PHOTOS__', 'core.js', 'app.js']

# Pytania i pojęcia (a od wersji 2 także zadania sprawdzające) są w pytania.xlsx – edytowalne w Excelu.
sys.path.insert(0, os.path.join(D, 'tools'))
import xlsx_io
def req_ids():
    js = "global.window=global;const fs=require('fs');" + ''.join("eval(fs.readFileSync(%s,'utf8'));" % json.dumps(os.path.join(S, f)) for f in JS[:6]) + "process.stdout.write(JSON.stringify(Object.keys(WOS.REQ)))"
    return set(json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, encoding='utf-8', check=True).stdout))
RIDS = req_ids()
QS, TERMS, ERRS, WB = xlsx_io.read(os.path.join(D, 'pytania.xlsx'), RIDS)
TASKS, TERRS = xlsx_io.read_tasks(WB, RIDS); ERRS += TERRS
if ERRS:
    print('UWAGA – pominięte wiersze w pytania.xlsx:'); [print('  ' + e) for e in ERRS]
print('Z arkusza:', len(QS), 'pytań,', len(TERMS), 'pojęć,', len(TASKS), 'zadań sprawdzających')
# obrazki z kolumny „Obraz” (Wikimedia Commons; dane w tools/photos_images.json)
import images
IMG_KEYS = [x['img'] for x in QS + TASKS if x.get('img')]
# zdjęcia działów (kafel na mapie podstawy i pas na stronie działu)
SEC_IMG = {'I': 'en:The Thinker', 'II': 'en:Constitution of Poland', 'III': 'wiki:Cerkiew św. Paraskewy w Kwiatoniu', 'IV': 'en:Nuclear family',
           'V': 'en:Pyramid of Capitalist System', 'VI': 'en:Volunteering', 'VII': 'en:Human migration', 'VIII': 'wiki:Pnyks', 'IX': 'en:Newspaper',
           'X': 'en:Lady Justice', 'XI': 'File:2024-09 Sejm RP Sala Posiedzeń (4).jpg', 'XII': 'en:Palace of Westminster', 'XIII': 'wiki:Okrągły Stół (Polska)',
           'XIV': 'wiki:Ministerstwo Spraw Zagranicznych (Polska)', 'XV': 'en:Fall of the Berlin Wall'}
IMG_KEYS += list(SEC_IMG.values())
IMG_KEYS += ['File:2024-09 Sejm RP Sala Posiedzeń (4).jpg', 'File:Gmach Sejmu od strony ulicy Piotra Maszyńskiego.jpg']  # zdjęcia na stronie startowej
# zdjęcia do „Rozpoznaj polityka” (src/data_faces.js)
FACE_KEYS = json.loads(subprocess.run(['node', '-e', "global.window=global;eval(require('fs').readFileSync(%s,'utf8'));process.stdout.write(JSON.stringify(WOS.FACES.map(f=>[f.name,f.img])))" % json.dumps(os.path.join(S, 'data_faces.js'))], capture_output=True, text=True, encoding='utf-8', check=True).stdout)
IMG_KEYS += [k for _, k in FACE_KEYS]
IMAGES = {k: v for k, v in images.ensure(IMG_KEYS).items() if v}
for x in QS + TASKS:
    if x.get('img') and x['img'] not in IMAGES: x.pop('img'); x.pop('cap', None)
miss = [n for n, k in FACE_KEYS if k not in IMAGES]
if miss: print('Rozpoznaj polityka – brak zdjęcia (osoba pominięta):', ', '.join(miss))
print('Obrazki:', len(IMAGES), 'plików,', sum(1 for x in QS if x.get('img')), 'pytań i', sum(1 for x in TASKS if x.get('img')), 'zadań z ilustracją')
def xlsx_js():
    return 'WOS.QS = ' + json.dumps(QS, ensure_ascii=False) + ';\nWOS.TERMS = ' + json.dumps(TERMS, ensure_ascii=False) + ';\nWOS.TASKS = ' + json.dumps(TASKS, ensure_ascii=False) + ';'

def photos_js():
    p = json.load(open(os.path.join(D, 'tools', 'photos_people.json'), encoding='utf-8'))
    keep = {k: {'thumb': v['thumb'], 'page': v['page'], 'author': v['author'], 'license': v['license']} for k, v in p.items() if v}
    imgs = {k: {f: v[f] for f in ('thumb', 'page', 'author', 'license', 'w', 'h', 'src') if f in v} for k, v in IMAGES.items()}
    return 'WOS.PHOTOS = ' + json.dumps(keep, ensure_ascii=False) + ';\nWOS.IMAGES = ' + json.dumps(imgs, ensure_ascii=False) + ';\nWOS.SEC_IMG = ' + json.dumps({k: v for k, v in SEC_IMG.items() if v in IMAGES}, ensure_ascii=False) + ';'

def bundle(pwa):
    html = r('index.html')
    html = html.replace('<!--CSS-->', '<style>\n' + r('style.css') + '\n</style>')
    parts = [photos_js() if f == '__PHOTOS__' else xlsx_js() if f == '__XLSX__' else r(f) for f in JS]
    html = html.replace('<!--JS-->', '\n'.join('<script>\n' + p.replace('</script', '<\\/script') + '\n</script>' for p in parts))
    if pwa:
        html = html.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">')
        html = html.replace('</body>', "<script>if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js');</script>\n</body>")
    else:
        html = html.replace('<!--PWA-->', '')
    return html

single = bundle(False)
open(os.path.join(D, 'WOS_rozszerzenie.html'), 'w', encoding='utf-8').write(single)
print('OK WOS_rozszerzenie.html', round(len(single.encode('utf-8')) / 1024), 'KB')

docs = os.path.join(D, 'docs')
os.makedirs(docs, exist_ok=True)
html = bundle(True)
open(os.path.join(docs, 'index.html'), 'w', encoding='utf-8').write(html)
ver = hashlib.sha1(html.encode('utf-8')).hexdigest()[:10]
open(os.path.join(docs, 'sw.js'), 'w', encoding='utf-8').write(r('sw.js').replace('__VERSION__', ver))
manifest = {
    'name': 'WOS – rozszerzenie', 'short_name': 'WOS', 'lang': 'pl',
    'description': 'Nauka WOS w zakresie rozszerzonym: podstawa programowa, fiszki, quizy, wykresy.',
    'start_url': './', 'scope': './', 'display': 'standalone', 'orientation': 'portrait',
    'background_color': '#f5f5f3', 'theme_color': '#16233f',
    'icons': [
        {'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
        {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png'},
        {'src': 'icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}
    ]
}
open(os.path.join(docs, 'manifest.webmanifest'), 'w', encoding='utf-8').write(json.dumps(manifest, ensure_ascii=False, indent=1))
open(os.path.join(docs, '.nojekyll'), 'w').write('')
for f in ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']:
    src = os.path.join(S, 'icons', f)
    if os.path.exists(src): shutil.copy(src, os.path.join(docs, f))
print('OK docs/ (PWA), wersja', ver)
