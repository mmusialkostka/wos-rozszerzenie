# Składa aplikację:
#  1) WOS_rozszerzenie.html – jeden plik do otwierania na komputerze,
#  2) docs/ – wersja PWA (instalowana na telefonie) do opublikowania na GitHub Pages.
import os, json, hashlib, shutil
D = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(D, 'src')
r = lambda f: open(os.path.join(S, f), encoding='utf-8').read()

JS = ['dsl.js', 'content/s01_05.js', 'content/s06_10.js', 'content/s11_12.js', 'content/s13_15.js',
      'data_people.js', 'data_extra.js', '__PHOTOS__', 'core.js', 'app.js']

def photos_js():
    p = json.load(open(os.path.join(D, 'tools', 'photos_people.json'), encoding='utf-8'))
    keep = {k: {'thumb': v['thumb'], 'page': v['page'], 'author': v['author'], 'license': v['license']} for k, v in p.items() if v}
    return 'WOS.PHOTOS = ' + json.dumps(keep, ensure_ascii=False) + ';'

def bundle(pwa):
    html = r('index.html')
    html = html.replace('<!--CSS-->', '<style>\n' + r('style.css') + '\n</style>')
    parts = [photos_js() if f == '__PHOTOS__' else r(f) for f in JS]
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
    'background_color': '#f5f6fb', 'theme_color': '#3b5bdb',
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
