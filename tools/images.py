"""Obrazki do pytań i zadań – rozwiązywanie zapisów z kolumny „Obraz” w pytania.xlsx.

Zapisy:
  wiki:Tytuł      – główne zdjęcie artykułu w polskiej Wikipedii
  en:Tytuł        – główne zdjęcie artykułu w angielskiej Wikipedii
  File:Nazwa.jpg  – konkretny plik z Wikimedia Commons
  unsplash:temat-N – zdjęcie z Unsplash (wpisane ręcznie do photos_images.json: thumb, page, author)

Wynik (miniatura, strona pliku, autor, licencja, wymiary) trafia do tools/photos_images.json,
więc kolejne budowania nie potrzebują internetu. Brany jest tylko plik z Commons (wolna licencja);
plik lokalny Wikipedii (np. dozwolony użytek) jest odrzucany.
Użycie samodzielne: python tools/images.py  (rozwiązuje brakujące zapisy z pytania.xlsx)
"""
import json, os, re, sys, time, html, urllib.parse, urllib.request

D = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(D, 'photos_images.json')
UA = 'WOS-app-build/1.0 (educational quiz app; python-urllib)'


def _get(url, params):
    q = url + '?' + urllib.parse.urlencode(dict(params, format='json', formatversion=2))
    req = urllib.request.Request(q, headers={'User-Agent': UA})
    for i in range(5):
        time.sleep(0.6)  # grzecznie wobec API Wikimedia (limit zapytań)
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.load(r)
        except Exception:
            if i == 4: raise
            time.sleep(4 * (i + 1))


def _plain(s):
    s = re.sub(r'<[^>]+>', '', s or '')
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()


def _lead_file(lang, title):
    j = _get(f'https://{lang}.wikipedia.org/w/api.php', {'action': 'query', 'titles': title, 'prop': 'pageimages', 'piprop': 'name', 'redirects': 1})
    pages = j.get('query', {}).get('pages', [])
    return pages[0].get('pageimage') if pages else None


def _commons(fname):
    j = _get('https://commons.wikimedia.org/w/api.php', {'action': 'query', 'titles': 'File:' + fname, 'prop': 'imageinfo',
                                                         'iiprop': 'url|size|extmetadata', 'iiurlwidth': 800})
    p = j.get('query', {}).get('pages', [{}])[0]
    if p.get('missing') or not p.get('imageinfo'): return None
    ii = p['imageinfo'][0]; m = ii.get('extmetadata', {})
    lic = _plain(m.get('LicenseShortName', {}).get('value', ''))
    if not lic or 'fair use' in lic.lower(): return None
    return {'file': fname, 'thumb': ii.get('thumburl') or ii['url'], 'page': ii['descriptionurl'],
            'author': _plain(m.get('Artist', {}).get('value', ''))[:120] or 'autor nieznany', 'license': lic,
            'w': ii.get('thumbwidth') or ii.get('width'), 'h': ii.get('thumbheight') or ii.get('height')}


def resolve(key):
    if key.startswith('unsplash:'): return None  # zdjęcia z Unsplash wpisuje się ręcznie do photos_images.json
    if key.startswith('File:'): fname = key[5:]
    elif key.startswith('wiki:'): fname = _lead_file('pl', key[5:])
    elif key.startswith('en:'): fname = _lead_file('en', key[3:])
    else: raise ValueError(f'nieznany zapis obrazka „{key}” (użyj wiki:, en: albo File:)')
    return _commons(fname.replace('_', ' ')) if fname else None


def load():
    return json.load(open(CACHE, encoding='utf-8')) if os.path.exists(CACHE) else {}


def ensure(keys, log=print):
    """Uzupełnia cache o brakujące zapisy. Zwraca słownik {zapis: dane | None}."""
    cache = load(); new = [k for k in sorted(set(keys)) if k not in cache]
    changed = False
    for k in new:
        try:
            cache[k] = resolve(k); changed = True
            if not cache[k]: log(f'  obrazek „{k}”: brak wolnego pliku na Commons – pominięty')
        except ValueError as e:
            log('  ' + str(e))
        except Exception as e:
            log(f'  obrazek „{k}”: brak połączenia ({e.__class__.__name__}) – spróbuję przy następnym budowaniu')
    if changed:
        json.dump(cache, open(CACHE, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    return {k: cache.get(k) for k in keys}


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    sys.path.insert(0, D)
    from openpyxl import load_workbook
    wb = load_workbook(os.path.join(D, '..', 'pytania.xlsx'), read_only=True)
    keys = []
    for sh in ('Pytania', 'Zadania'):
        rows = wb[sh].iter_rows(values_only=True); hdr = list(next(rows))
        if 'Obraz' not in hdr: continue
        i = hdr.index('Obraz')
        keys += [str(r[i]).split('|')[0].strip() for r in rows if i < len(r) and r[i]]
    res = ensure(keys)
    print(f'{sum(1 for v in res.values() if v)} z {len(res)} obrazków gotowych')
