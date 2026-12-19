"""Strona do przeglądania i poprawiania bazy pytań (tylko na własny komputer, nie trafia do aplikacji).

  python tools/przeglad.py        → tworzy przeglad.html w katalogu aplikacji (otwórz w przeglądarce)

Na stronie: filtrowanie, wyszukiwanie, przy każdej pozycji „Usuń”, „Popraw” (formularz) i „Uwaga”.
Zmiany zapisują się w przeglądarce; przycisk „Pobierz zmiany” zapisuje plik zmiany.json,
który wprowadza do Excela:  python tools/zastosuj_zmiany.py ścieżka/do/zmiany.json
"""
import json, os, subprocess, sys
try: sys.stdout.reconfigure(encoding='utf-8')
except Exception: pass
from openpyxl import load_workbook

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = os.path.join(D, 'src')
CONTENT = ['dsl.js', 'content/s01_05.js', 'content/s06_10.js', 'content/s11_12.js', 'content/s13_15.js', 'content/x_poszerzenie.js']


def reqs():
    js = "global.window=global;const fs=require('fs');" + ''.join("eval(fs.readFileSync(%s,'utf8'));" % json.dumps(os.path.join(S, f)) for f in CONTENT) + \
         "process.stdout.write(JSON.stringify({req:Object.keys(WOS.REQ).map(k=>[k,WOS.REQ[k].text]),sec:(WOS.SECS||[]).map(s=>[s.id,s.title])}))"
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True, encoding='utf-8', check=True).stdout
    return json.loads(out)


def sheet(wb, name):
    ws = wb[name]; rows = ws.iter_rows(values_only=True); hdr = [h for h in next(rows)]
    out = []
    for r in rows:
        d = {h: ('' if v is None else str(v)) for h, v in zip(hdr, r) if h}
        if any(d.values()): out.append(d)
    return out


def main():
    wb = load_workbook(os.path.join(D, 'pytania.xlsx'), read_only=True, data_only=True)
    data = {'q': sheet(wb, 'Pytania'), 't': sheet(wb, 'Pojęcia'), 'z': sheet(wb, 'Zadania')}
    meta = reqs()
    imgs = json.load(open(os.path.join(D, 'tools', 'photos_images.json'), encoding='utf-8'))
    thumbs = {k: v['thumb'] for k, v in imgs.items() if v}
    html = TEMPLATE.replace('/*DATA*/', 'var DATA=' + json.dumps(data, ensure_ascii=False) + ';var REQ=' + json.dumps(meta['req'], ensure_ascii=False) +
                            ';var SECS=' + json.dumps(meta['sec'], ensure_ascii=False) + ';var THUMBS=' + json.dumps(thumbs, ensure_ascii=False) + ';')
    p = os.path.join(D, 'przeglad.html')
    open(p, 'w', encoding='utf-8').write(html)
    print(f'OK {p}: {len(data["q"])} pytań, {len(data["t"])} pojęć, {len({z["Zadanie"] for z in data["z"]})} zadań')


TEMPLATE = r'''<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><title>Przegląd pytań WOS</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
body{font:15px/1.45 system-ui,Segoe UI,sans-serif;margin:0;background:#f4f5f7;color:#1c2230}
header{position:sticky;top:0;background:#1f2a44;color:#fff;padding:10px 16px;z-index:5;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
header input,header select{font:inherit;padding:5px 8px;border-radius:6px;border:0}
header input[type=search]{width:240px}
header button{font:inherit;padding:5px 10px;border-radius:6px;border:0;cursor:pointer;background:#e8ecf5}
header .tabs button.on{background:#ffcf5c}
#stat{margin-left:auto;font-size:13px;opacity:.9}
main{max-width:1000px;margin:0 auto;padding:12px 16px 80px}
h2{font-size:17px;margin:26px 0 8px;color:#1f2a44;border-bottom:2px solid #1f2a44;padding-bottom:3px}
h3{font-size:14px;margin:18px 0 6px;color:#4a5570;font-weight:600}
.it{background:#fff;border:1px solid #dde1ea;border-radius:8px;padding:10px 12px;margin:8px 0;display:grid;grid-template-columns:1fr auto;gap:4px 12px}
.it.del{opacity:.45;background:#fdeaea}.it.del .body{text-decoration:line-through}
.it.ed{border-left:5px solid #2f7de1}.it.nt{border-left:5px solid #e8a317}
.id{font:600 13px ui-monospace,Consolas,monospace;color:#1f2a44;background:#e8ecf5;padding:1px 6px;border-radius:4px;margin-right:6px;user-select:all}
.ty{font-size:12px;color:#6b7590;margin-right:6px}
.q{font-weight:600}
ol.o{margin:4px 0 2px 0;padding-left:22px}ol.o li{list-style:upper-alpha}
.ok{color:#127a3a;font-weight:600}.ok::after{content:"  ✔"}
.ex{font-size:13px;color:#4a5570;margin-top:3px}
.img{font-size:12px;color:#6b7590;margin-top:3px}
.th{width:120px;height:80px;object-fit:cover;border-radius:6px;grid-row:span 3}
.btns{display:flex;gap:4px;align-items:flex-start;grid-column:2}
.btns button{font-size:12px;padding:3px 8px;border:1px solid #c8cfdc;background:#fff;border-radius:5px;cursor:pointer}
.note{grid-column:1/-1;background:#fff6dd;padding:5px 8px;border-radius:5px;font-size:13px}
form.f{grid-column:1/-1;display:grid;grid-template-columns:110px 1fr;gap:4px 8px;background:#eef3fc;padding:8px;border-radius:6px}
form.f label{font-size:12px;color:#4a5570;padding-top:5px}
form.f input,form.f textarea{font:inherit;font-size:14px;padding:4px 6px;border:1px solid #c8cfdc;border-radius:4px;width:100%;box-sizing:border-box}
form.f textarea{min-height:54px}
form.f .act{grid-column:1/-1;display:flex;gap:6px;justify-content:flex-end}
.zt{background:#fff;border:1px solid #dde1ea;border-radius:8px;padding:10px 12px;margin:14px 0}
.zt .src{white-space:pre-wrap;font-size:13px;background:#f7f8fb;padding:6px 8px;border-radius:5px;margin:6px 0}
.zt .it{margin:6px 0}
pre.d{white-space:pre-wrap;margin:3px 0;font:13px/1.4 inherit;background:#f7f8fb;padding:4px 6px;border-radius:4px}
.hide{display:none!important}
#out{position:fixed;inset:10% 10%;background:#fff;border:2px solid #1f2a44;border-radius:10px;padding:14px;z-index:9;display:none;flex-direction:column;gap:8px}
#out textarea{flex:1;font:13px ui-monospace,Consolas,monospace}
</style></head><body>
<header>
 <b>Przegląd bazy</b>
 <span class="tabs"><button data-t="q" class="on">Pytania</button> <button data-t="t">Pojęcia</button> <button data-t="z">Zadania</button></span>
 <select id="sec"><option value="">wszystkie działy</option></select>
 <input type="search" id="s" placeholder="szukaj (treść, ID, punkt)…">
 <select id="flt"><option value="">wszystkie</option><option value="ch">tylko zmienione</option><option value="img">z obrazkiem</option><option value="noimg">bez obrazka</option></select>
 <button id="exp">Pobierz zmiany (zmiany.json)</button> <button id="txt">Lista zmian jako tekst</button> <button id="clr">Wyczyść zmiany</button>
 <span id="stat"></span>
</header>
<main id="m"></main>
<div id="out"><b>Lista zmian – możesz ją skopiować i wkleić Claude’owi</b><textarea id="outt" readonly></textarea><div><button onclick="navigator.clipboard.writeText(outt.value);this.textContent='Skopiowano'">Kopiuj</button> <button onclick="out.style.display='none'">Zamknij</button></div></div>
<script>
/*DATA*/
var KEY='wos-przeglad-zmiany', CH=JSON.parse(localStorage.getItem(KEY)||'{}'), TAB='q';
var RQ={}; REQ.forEach(function(r){RQ[r[0]]=r[1];});
var SECN={}; SECS.forEach(function(s){SECN[s[0]]=s[1];});
function sec(req){return (req||'').split('.')[0];}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function save(){localStorage.setItem(KEY,JSON.stringify(CH));stat();}
function stat(){var n={del:0,edit:0,note:0};Object.keys(CH).forEach(function(k){var c=CH[k];if(c.del)n.del++;if(c.edit)n.edit++;if(c.note)n.note++;});document.getElementById('stat').textContent='Zmiany: usunięte '+n.del+' · poprawione '+n.edit+' · uwagi '+n.note;}
var FIELDS={q:['Punkt','Typ','Pytanie','Odp. A','Odp. B','Odp. C','Odp. D','Poprawna','Wyjaśnienie','Obraz'],t:['Punkt','Pojęcie','Definicja'],z:['Typ','Polecenie','Dane','Odpowiedź','Pkt','Wyjaśnienie'],zh:['Punkt','Tytuł','Materiał','Obraz']};
var LONG={'Pytanie':1,'Wyjaśnienie':1,'Definicja':1,'Polecenie':1,'Dane':1,'Materiał':1};
function key(kind,r){return kind==='q'?r.ID:kind==='t'?r.ID:kind==='zh'?r.Zadanie:r.Zadanie+'#'+r.Nr;}
function cur(kind,r){var c=CH[key(kind,r)];return c&&c.edit?Object.assign({},r,c.edit):r;}
function cls(k){var c=CH[k]||{};return 'it'+(c.del?' del':'')+(c.edit?' ed':'')+(c.note?' nt':'');}
function btns(k){return '<div class="btns"><button data-a="edit" data-k="'+esc(k)+'">Popraw</button><button data-a="note" data-k="'+esc(k)+'">Uwaga</button><button data-a="del" data-k="'+esc(k)+'">'+((CH[k]||{}).del?'Przywróć':'Usuń')+'</button></div>';}
function noteH(k){var c=CH[k];return c&&c.note?'<div class="note">Uwaga: '+esc(c.note)+'</div>':'';}
function imgH(o){var k=(o.Obraz||'').split('|')[0].trim();if(!k)return '';var t=THUMBS[k];return (t?'<img class="th" loading="lazy" src="'+esc(t)+'">':'')+'<div class="img">Obraz: '+esc(o.Obraz)+(t?'':' (brak w bazie – uruchom build)')+'</div>';}
function qH(r){var o=cur('q',r),k=key('q',r),tf=/p\/f|prawda/i.test(o.Typ),opts='';
 if(tf)opts='<div>Odpowiedź: <span class="ok">'+(o.Poprawna==='P'?'Prawda':'Fałsz')+'</span></div>';
 else opts='<ol class="o">'+['A','B','C','D'].filter(function(l){return o['Odp. '+l];}).map(function(l){return '<li'+(o.Poprawna===l?' class="ok"':'')+'>'+esc(o['Odp. '+l])+'</li>';}).join('')+'</ol>';
 return '<div class="'+cls(k)+'" data-k="'+esc(k)+'" data-kind="q"><div class="body"><span class="id">'+esc(k)+'</span><span class="ty">'+esc(o.Punkt)+' · '+esc(o.Typ)+'</span><div class="q">'+esc(o.Pytanie)+'</div>'+opts+(o['Wyjaśnienie']?'<div class="ex">'+esc(o['Wyjaśnienie'])+'</div>':'')+imgH(o)+'</div>'+btns(k)+noteH(k)+'</div>';}
function tH(r){var o=cur('t',r),k=key('t',r);return '<div class="'+cls(k)+'" data-k="'+esc(k)+'" data-kind="t"><div class="body"><span class="id">'+esc(k)+'</span><span class="ty">'+esc(o.Punkt)+'</span><b>'+esc(o['Pojęcie'])+'</b> – '+esc(o.Definicja)+'</div>'+btns(k)+noteH(k)+'</div>';}
function zH(rows){var h=rows[0],hk=key('zh',h),ho=cur('zh',h);
 return '<div class="zt"><div class="'+cls(hk)+'" data-k="'+esc(hk)+'" data-kind="zh"><div class="body"><span class="id">'+esc(hk)+'</span><span class="ty">'+esc(ho.Punkt)+'</span><b>'+esc(ho['Tytuł'])+'</b><div class="src">'+esc(ho['Materiał'])+'</div>'+imgH(ho)+'</div>'+btns(hk)+noteH(hk)+'</div>'+
 rows.map(function(r){var o=cur('z',r),k=key('z',r);return '<div class="'+cls(k)+'" data-k="'+esc(k)+'" data-kind="z"><div class="body"><span class="id">'+esc(k)+'</span><span class="ty">'+esc(o.Typ)+' · '+esc(o.Pkt)+' pkt</span><div class="q">'+esc(o.Polecenie)+'</div>'+(o.Dane?'<pre class="d">'+esc(o.Dane)+'</pre>':'')+'<div>Odpowiedź: <span class="ok">'+esc(o['Odpowiedź']||'(kolejność jak w danych)')+'</span></div>'+(o['Wyjaśnienie']?'<div class="ex">'+esc(o['Wyjaśnienie'])+'</div>':'')+'</div>'+btns(k)+noteH(k)+'</div>';}).join('')+'</div>';}
function match(o,k,s,f){if(f==='ch'&&!CH[k])return false;var txt=JSON.stringify(o).toLowerCase();if(f==='img'&&!o.Obraz)return false;if(f==='noimg'&&o.Obraz)return false;return !s||txt.indexOf(s)>=0||k.toLowerCase()===s;}
function render(){var s=document.getElementById('s').value.trim().toLowerCase(),sc=document.getElementById('sec').value,f=document.getElementById('flt').value,h='',n=0;
 var order=REQ.map(function(r){return r[0];});
 if(TAB==='z'){var g={},ids=[];DATA.z.forEach(function(r){if(!g[r.Zadanie]){g[r.Zadanie]=[];ids.push(r.Zadanie);}g[r.Zadanie].push(r);});
  ids.forEach(function(id){var rows=g[id],o=rows[0];if(sc&&sec(o.Punkt)!==sc)return;var ok=rows.some(function(r){return match(Object.assign({},o,r),key('z',r),s,f);})||match(o,id,s,f);if(!ok)return;n++;h+=zH(rows);});}
 else{var list=DATA[TAB].slice().sort(function(a,b){return order.indexOf(a.Punkt)-order.indexOf(b.Punkt);}),last='',lastS='';
  list.forEach(function(r){var k=key(TAB,r),o=cur(TAB,r);if(sc&&sec(o.Punkt)!==sc)return;if(!match(o,k,s,f))return;n++;
   if(sec(o.Punkt)!==lastS){lastS=sec(o.Punkt);h+='<h2>Dział '+esc(lastS)+(SECN[lastS]?' – '+esc(SECN[lastS]):'')+'</h2>';}
   if(o.Punkt!==last){last=o.Punkt;h+='<h3>'+esc(last)+' '+esc(RQ[last]||'')+'</h3>';}
   h+=TAB==='q'?qH(r):tH(r);});}
 document.getElementById('m').innerHTML=(n?'':'<p>Brak wyników.</p>')+h;stat();}
function row(kind,k){if(kind==='q'||kind==='t')return DATA[kind].filter(function(r){return r.ID===k;})[0];if(kind==='zh')return DATA.z.filter(function(r){return r.Zadanie===k;})[0];return DATA.z.filter(function(r){return r.Zadanie+'#'+r.Nr===k;})[0];}
document.getElementById('m').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var it=b.closest('.it'),k=it.getAttribute('data-k'),kind=it.getAttribute('data-kind'),c=CH[k]||{};
 var a=b.getAttribute('data-a');
 if(a==='del'){c.del=!c.del;if(!c.del)delete c.del;}
 else if(a==='note'){var t=prompt('Uwaga do '+k+' (pusta = usuń uwagę):',c.note||'');if(t===null)return;if(t.trim())c.note=t.trim();else delete c.note;}
 else if(a==='edit'){if(it.querySelector('form'))return;var o=cur(kind,row(kind,k)),fs=FIELDS[kind];
  var f=document.createElement('form');f.className='f';f.innerHTML=fs.map(function(x){var v=esc(o[x]||'');return '<label>'+esc(x)+'</label>'+((LONG[x]||(o[x]||'').length>70)?'<textarea name="'+esc(x)+'">'+v+'</textarea>':'<input name="'+esc(x)+'" value="'+v+'">');}).join('')+'<div class="act"><button type="button" data-a="cancel">Anuluj</button><button type="submit">Zapisz poprawkę</button></div>';
  it.appendChild(f);f.querySelector('textarea,input').focus();
  f.onsubmit=function(ev){ev.preventDefault();var orig=row(kind,k),ed={};fs.forEach(function(x){var v=f.elements[x].value;if(v!==(orig[x]||''))ed[x]=v;});var cc=CH[k]||{};if(Object.keys(ed).length)cc.edit=ed;else delete cc.edit;if(Object.keys(cc).length)CH[k]=cc;else delete CH[k];save();render();};
  f.querySelector('[data-a=cancel]').onclick=function(){f.remove();};return;}
 else return;
 if(Object.keys(c).length)CH[k]=c;else delete CH[k];save();render();});
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){TAB=b.getAttribute('data-t');document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b);});render();};});
SECS.forEach(function(s){var o=document.createElement('option');o.value=s[0];o.textContent=s[0]+' – '+s[1];document.getElementById('sec').appendChild(o);});
var tm;document.getElementById('s').oninput=function(){clearTimeout(tm);tm=setTimeout(render,200);};
document.getElementById('sec').onchange=render;document.getElementById('flt').onchange=render;
document.getElementById('exp').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(CH,null,1)],{type:'application/json'}));a.download='zmiany.json';a.click();};
document.getElementById('txt').onclick=function(){var t=Object.keys(CH).map(function(k){var c=CH[k],p=[];if(c.del)p.push('USUŃ');if(c.edit)p.push('POPRAW: '+Object.keys(c.edit).map(function(x){return x+' → „'+c.edit[x]+'”';}).join('; '));if(c.note)p.push('UWAGA: '+c.note);return k+': '+p.join(' | ');}).join('\n');document.getElementById('outt').value=t||'(brak zmian)';document.getElementById('out').style.display='flex';};
document.getElementById('clr').onclick=function(){if(confirm('Wyczyścić wszystkie zaznaczone zmiany? (Excel nie zostanie zmieniony)')){CH={};save();render();}};
render();
</script></body></html>'''

if __name__ == '__main__':
    main()
