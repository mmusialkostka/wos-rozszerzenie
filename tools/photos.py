# Pobiera z pl.wikipedii główne zdjęcie artykułu + autora i licencję z Commons.
import json, sys, time, urllib.request, urllib.parse, re, html
UA = {'User-Agent': 'WOS-edu-app/1.0 (school project; m.musial@kostka.edu.pl)'}
def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return json.load(r)
        except Exception as e:
            time.sleep(3 + i * 4)
    raise RuntimeError(url)
def clean(s):
    s = re.sub(r'<[^>]+>', '', s or ''); return html.unescape(s).strip()
titles = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
out = {}
for t in titles:
    q = urllib.parse.urlencode({'action': 'query', 'titles': t, 'prop': 'pageimages', 'piprop': 'name', 'format': 'json', 'redirects': 1})
    d = get('https://pl.wikipedia.org/w/api.php?' + q)
    page = list(d['query']['pages'].values())[0]
    f = page.get('pageimage')
    if not f: out[t] = None; print('NOIMG', t); time.sleep(1); continue
    q = urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + f, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 500, 'format': 'json'})
    d = get('https://commons.wikimedia.org/w/api.php?' + q)
    p = list(d['query']['pages'].values())[0]
    if 'imageinfo' not in p: out[t] = None; print('NOCOMMONS', t, f); time.sleep(1); continue
    ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
    out[t] = {'file': f, 'thumb': ii.get('thumburl'), 'page': ii.get('descriptionurl'),
              'author': clean(m.get('Artist', {}).get('value'))[:120], 'license': clean(m.get('LicenseShortName', {}).get('value'))}
    print('OK', t, '|', out[t]['license'], '|', out[t]['author'][:40])
    time.sleep(1.2)
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
