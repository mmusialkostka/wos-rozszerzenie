/* ============================================================
   INTERFEJS: router, ekrany, silnik quizów
   ============================================================ */
(function () {
  'use strict';
  var U = WOS.U, G = WOS.G, S = G.S, SRS = WOS.SRS;
  var esc = U.esc, shuffle = U.shuffle, pick = U.pick;
  var main = document.getElementById('main');
  function $(s, r) { return (r || main).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || main).querySelectorAll(s)); }

  /* ---------- Ikony (obrys 24×24, w stylu Lucide) ---------- */
  var IC = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    map: '<path d="M14.1 6.3 9.9 4.2a2 2 0 0 0-1.8 0L3.6 6.5A1 1 0 0 0 3 7.4v12.2a1 1 0 0 0 1.4.9l3.7-1.9a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.3a1 1 0 0 0 .6-.9V5.4a1 1 0 0 0-1.4-.9l-3.7 1.9a2 2 0 0 1-1.8 0z"/><path d="M15 6v15"/><path d="M9 3v15"/>',
    cards: '<rect x="2" y="6" width="14" height="16" rx="2"/><path d="M8 2h12a2 2 0 0 1 2 2v14"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    stairs: '<path d="M3 21h4v-4h4v-4h4V9h4V5h2"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    landmark: '<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 8 5H4z"/>',
    mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    scale: '<path d="m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1Z"/><path d="m2 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    parl: '<path d="M2 20h20"/><path d="M4 20V10a8 8 0 0 1 16 0v10"/><path d="M8 20v-6"/><path d="M12 20v-6"/><path d="M16 20v-6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    earth: '<path d="M21.5 12H16c-.7 2-2 3-4 3s-3.3-1-4-3H2.5"/><path d="M5.5 5.1 2 12v6c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-6l-3.4-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.8 1.1z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.4.3 1.5 1.5 2.9 2.5 2.9"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.5-2 2-2 3.8"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.5 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.8-1.6l9.9-10.2a.5.5 0 0 1 .9.5l-1.9 6A1 1 0 0 0 13 10h7a1 1 0 0 1 .8 1.6l-9.9 10.2a.5.5 0 0 1-.9-.5l1.9-6A1 1 0 0 0 11 14z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M16 14v4"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    vote: '<path d="m9 12 2 2 4-4"/><path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/><path d="M22 19H2"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    back: '<path d="m15 18-6-6 6-6"/>', next: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    order: '<path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M11 4h10"/><path d="M11 8h7"/><path d="M11 12h4"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    play: '<path d="m6 3 14 9-14 9z"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    redo: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/>',
    task: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };
  function ic(n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
  var SEC_IC = { I: 'user', II: 'heart', III: 'users', IV: 'sprout', V: 'stairs', VI: 'hand', VII: 'plane', VIII: 'landmark', IX: 'mega', X: 'scale', XI: 'parl', XII: 'globe', XIII: 'unlock', XIV: 'flag', XV: 'earth' };
  var SEC_HUE = { I: 250, II: 340, III: 200, IV: 140, V: 30, VI: 170, VII: 210, VIII: 265, IX: 15, X: 45, XI: 225, XII: 190, XIII: 0, XIV: 120, XV: 280 };
  function secOf(id) { return WOS.SECS.filter(function (s) { return s.id === id; })[0]; }
  function reqLabel(id) { return id.replace(/b$/, '′'); }

  function head(title, sub, back) {
    return '<header class="phead">' + (back ? '<a class="backl" href="' + back + '">' + ic('back') + '<span>Wróć</span></a>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="lead">' + sub + '</p>' : '') + '</header>';
  }
  function bar(v, max, cls) { return '<div class="bar ' + (cls || '') + '" role="progressbar" aria-valuenow="' + Math.round(100 * Math.min(1, max ? v / max : 0)) + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + Math.round(100 * Math.min(1, max ? v / max : 0)) + '%"></i></div>'; }
  function starHTML(n) { var h = '<span class="stars" aria-label="' + n + ' z 3 gwiazdek">'; for (var i = 0; i < 3; i++) h += ic('star', i < n ? 'on' : ''); return h + '</span>'; }
  function days(n) { return n <= 0 ? 'dziś' : n < 30 ? n + ' d' : n < 365 ? (Math.round(n / 3) / 10).toString().replace('.', ',') + ' mies.' : Math.round(n / 365) + ' l.'; }
  function photo(name) { return (WOS.PHOTOS || {})[name] || null; }
  function image(key) { return key ? (WOS.IMAGES || {})[key] || null : null; }
  /* ilustracja pytania/zadania: obrazek z Commons + opcjonalny podpis + źródło */
  function figHTML(img, cap, alt, cls) {
    var wide = img.w && img.h && img.w > img.h * 1.05;
    return '<figure class="' + cls + (wide ? ' wide' : '') + '"><img src="' + esc(img.thumb) + '" alt="' + esc(alt) + '" loading="eager"><figcaption>' + (cap ? '<b>' + esc(cap) + '</b>' : '') + '<a href="' + esc(img.page) + '" target="_blank" rel="noopener">' + credit(img) + '</a></figcaption></figure>';
  }
  function credit(p) { if (!p) return ''; var a = (p.author || '').replace(/^(\s*unknown(\s*author)?\s*)+$/i, 'autor nieznany').replace(/Unknown author(Unknown author)?/i, 'autor nieznany').replace(/^\s*$/, 'autor nieznany'); return 'Fot. ' + esc(a) + ', ' + esc(p.license || '') + ' – ' + esc(p.src || 'Wikimedia Commons'); }

  /* ---------- Nawigacja ---------- */
  var NAV = [
    ['start', 'Start', 'home', 1], ['podstawa', 'Podstawa', 'map', 1], ['fiszki', 'Fiszki', 'cards', 1], ['cwicz', 'Ćwicz', 'target', 1],
    ['osoby', 'Kto to?', 'user'], ['partie', 'Partie', 'vote'], ['doktryny', 'Doktryny', 'book'], ['dane', 'Dane i wykresy', 'chart'],
    ['mandaty', 'Mandaty (D’Hondt)', 'calc'], ['konstytucja', 'Konstytucja', 'scale'], ['egzamin', 'Egzamin próbny', 'grad'],
    ['zadania', 'Zadania sprawdzające', 'task'], ['bledy', 'Moje błędy', 'redo'], ['slownik', 'Słownik pojęć', 'list'], ['szukaj', 'Szukaj', 'search'], ['rzutnik', 'Tryb rzutnika', 'screen'], ['profil', 'Profil', 'trophy', 1]
  ];
  function renderNav(cur) {
    document.getElementById('nav').innerHTML = NAV.map(function (n) { return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? 'on' : '') + '">' + ic(n[2]) + '<span>' + n[1] + '</span></a>'; }).join('');
    document.getElementById('bnav').innerHTML = NAV.filter(function (n) { return n[3]; }).map(function (n) { return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? 'on' : '') + '">' + ic(n[2]) + '<span>' + n[1] + '</span></a>'; }).join('');
  }
  function renderStatus() {
    var L = G.level(), x = G.xpToday(), goal = S.settings.goal, st = G.streak();
    document.getElementById('status').innerHTML =
      '<a href="#/profil" class="lv"><span class="lvdot">' + (L.i + 1) + '</span><span class="lvtxt"><b>' + esc(L.name) + '</b>' + bar(S.xp - L.from, L.to - L.from, 'thin') + '</span></a>' +
      '<a class="pill srch" href="#/szukaj" title="Szukaj" aria-label="Szukaj">' + ic('search') + '</a>' +
      '<span class="pill ' + (st ? 'hot' : '') + '" title="Seria dni nauki">' + ic('flame') + st + '</span>' +
      '<span class="pill goal ' + (x >= goal ? 'done' : '') + '" title="Cel dzienny">' + ring(Math.min(1, x / goal)) + Math.min(x, goal) + '/' + goal + '</span>';
  }
  function ring(p) { var r = 8, c = 2 * Math.PI * r; return '<svg class="ring" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="' + r + '"/><circle class="fg" cx="10" cy="10" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - p)) + '"/></svg>'; }
  G.onChange(renderStatus);

  /* ---------- Router ---------- */
  var V = {}, cleanup = null;
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    var h = (location.hash || '#/start').slice(2).split('?')[0].split('/');
    var name = h[0] || 'start'; if (!V[name]) name = 'start';
    var navMap = { rzutnik: 'rzutnik', druk: 'podstawa', dzial: 'podstawa', pkt: 'podstawa', quiz: 'cwicz', blyskawica: 'cwicz', wykres: 'dane', systemy: 'cwicz', os: 'cwicz', wiekszosci: 'cwicz' };
    renderNav(navMap[name] || name); renderStatus();
    main.innerHTML = '';
    V[name].apply(null, h.slice(1).map(decodeURIComponent));
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  function go(h) { if (location.hash === h) route(); else location.hash = h; }

  /* ============================================================
     START
     ============================================================ */
  /* zdjęcie w nagłówku strony startowej (zmienia się co dzień; Wikimedia Commons) */
  var HERO = ['File:2024-09 Sejm RP Sala Posiedzeń (4).jpg', 'File:Gmach Sejmu od strony ulicy Piotra Maszyńskiego.jpg'];
  function heroPhoto() {
    var ok = HERO.filter(function (k) { return image(k); }); if (!ok.length) return '';
    var im = image(ok[Math.floor(Date.now() / 864e5) % ok.length]);
    return '<figure class="hero-photo"><img src="' + esc(im.thumb) + '" alt="" loading="eager"><figcaption><a href="' + esc(im.page) + '" target="_blank" rel="noopener">' + credit(im) + '</a></figcaption></figure>';
  }
  V.start = function () {
    var L = G.level(), hr = new Date().getHours(), hello = hr < 11 ? 'Dzień dobry' : hr < 18 ? 'Cześć' : 'Dobry wieczór';
    var due = SRS.due().length, nl = Math.min(SRS.newLeft(), SRS.fresh().length), reqs = Object.keys(WOS.REQ);
    var read = G.countRead(), s3 = G.countStars(3), s2 = G.countStars(2), nm = mistakeKeys().length;
    var hp = heroPhoto(), h = '<section class="hero' + (hp ? ' withphoto' : '') + '">' + hp + '<div class="hero-l"><p class="kicker">WOS · zakres rozszerzony</p><h1>' + hello + '!</h1><p>' +
      (due ? 'Masz <b>' + due + '</b> pojęć do powtórki i ' + nl + ' nowych na dziś.' : nl ? 'Powtórki zrobione. Na dziś czeka <b>' + nl + '</b> nowych pojęć.' : 'Wszystkie powtórki i nowe pojęcia na dziś zrobione. Pora na ćwiczenia!') + '</p>' +
      '<div class="hero-btns"><a class="btn light" href="#/fiszki">' + ic('cards') + 'Fiszki' + (due + nl ? ' <span class="badge-n">' + (due + nl) + '</span>' : '') + '</a>' + (nm ? '<a class="btn ghostw" href="#/bledy">' + ic('redo') + 'Moje błędy <span class="badge-n">' + nm + '</span></a>' : '<a class="btn ghostw" href="#/blyskawica">' + ic('zap') + 'Błyskawica 60 s</a>') + '</div></div>' +
      '<div class="hero-r"><div class="bigring">' + bigRing(L.pct) + '<div><b>' + (L.i + 1) + '</b><small>poziom</small></div></div><p><b>' + esc(L.name) + '</b><br><small>' + S.xp + ' XP' + (L.next ? ' · do awansu: ' + (L.to - S.xp) : '') + '</small></p></div></section>';
    h += maturaCard() + weekStrip();
    if (!S.seenIntro) h += '<section class="card intro"><h2>' + ic('info') + ' Jak korzystać</h2><p>Aplikacja jest zbudowana wokół <b>podstawy programowej WOS (zakres rozszerzony)</b>. Każdy punkt ma notatkę, pojęcia i pytania. Za punkt zdobywasz gwiazdki: ★ – przeczytana notatka, ★★ – min. 60% poprawnych odpowiedzi (5+ pytań), ★★★ – min. 80% (10+ pytań).</p><p>Za poprawne odpowiedzi rośnie <b>combo</b> (×2, ×3, ×4), a z nim XP. Codziennie zrób kilka fiszek – powtórki pojawiają się wtedy, kiedy zaczynasz zapominać.</p><div class="row"><a class="btn primary" href="#/podstawa">Otwórz mapę podstawy</a><button class="btn ghost" id="hideIntro">Rozumiem</button></div></section>';
    h += '<section class="kpis"><div class="kpi">' + ic('book') + '<b>' + read + '<small>/' + reqs.length + '</small></b><span>przeczytane notatki</span></div><div class="kpi">' + ic('star') + '<b>' + s2 + '</b><span>punkty na ★★</span></div><div class="kpi">' + ic('trophy') + '<b>' + s3 + '</b><span>punkty na ★★★</span></div><div class="kpi">' + ic('cards') + '<b>' + SRS.mastery().learning + '</b><span>pojęć w powtórkach</span></div></section>';
    h += '<h2 class="sec">Ćwiczenia</h2><section class="tiles">' + EX.slice(0, 8).map(tile).join('') + '</section><p class="center"><a href="#/cwicz" class="btn ghost">Wszystkie ćwiczenia ' + ic('next') + '</a></p>';
    h += '<h2 class="sec">Twoja mapa podstawy</h2><section class="secgrid">' + WOS.SECS.map(secTile).join('') + '</section>';
    h += '<section class="card note"><h2>' + ic('calendar') + ' Aktualne dane: ' + esc(WOS.ASOF) + '</h2><p>Marszałkowie izb, kluby w Sejmie i ich liderzy, grupy w Parlamencie Europejskim, budżet 2026, dane GUS i CBOS sprawdzono na dzień przygotowania aplikacji. Scena polityczna szybko się zmienia – przed maturą sprawdź aktualność (sejm.gov.pl, senat.gov.pl).</p></section>';
    main.innerHTML = h;
    var hi = $('#hideIntro'); if (hi) hi.onclick = function () { S.seenIntro = true; G.save(); route(); };
  };
  function weekStrip() {
    var t = U.today(), dow = (new Date().getDay() + 6) % 7, names = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'], h = '';
    for (var i = 0; i < 7; i++) {
      var d = t - dow + i, date = new Date((d * 86400000) + new Date().getTimezoneOffset() * 60000);
      var act = S.days.indexOf(d) >= 0 && (S.xpLog[d] || 0) > 0, goal = S.goalDays.indexOf(d) >= 0;
      h += '<div class="day' + (d === t ? ' today' : '') + (act ? ' act' : '') + (goal ? ' goal' : '') + '" title="' + (goal ? 'cel dzienny osiągnięty' : act ? 'dzień nauki' : '') + '">' + names[i] + '<b>' + date.getDate() + '</b><i></i></div>';
    }
    var st = G.streak();
    return '<section class="card" style="padding:0"><div class="weekhead"><h2>Twój tydzień</h2><span class="tag ' + (st ? 'mid' : 'info') + '">' + ic('flame') + (st ? 'seria: ' + st + ' ' + (st === 1 ? 'dzień' : 'dni') : 'zacznij serię dziś') + '</span></div><div class="week">' + h + '</div></section>';
  }
  function bigRing(p) { var r = 44, c = 2 * Math.PI * r; return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + r + '" class="bg"/><circle cx="50" cy="50" r="' + r + '" class="fg" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - p)) + '"/></svg>'; }
  function secImg(id) { var k = (WOS.SEC_IMG || {})[id]; return k ? image(k) : null; }
  function secTile(s) {
    var tot = s.reqs.length * 3, got = s.reqs.reduce(function (a, r) { return a + G.stars(r); }, 0);
    return '<a class="sectile" href="#/dzial/' + s.id + '" style="--h:' + SEC_HUE[s.id] + '">' + (secImg(s.id) ? '<span class="sthumb"><img src="' + esc(secImg(s.id).thumb) + '" alt="" loading="lazy"></span>' : '<span class="sic">' + ic(SEC_IC[s.id]) + '</span>') + '<span class="sbody"><span class="snum">Dział ' + s.id + '</span><b>' + esc(s.title) + '</b><span class="sbar">' + bar(got, tot, 'thin') + '<small>' + got + '/' + tot + ' ★</small></span></span></a>';
  }

  /* ============================================================
     PODSTAWA PROGRAMOWA
     ============================================================ */
  V.podstawa = function () {
    var h = head('Podstawa programowa', 'WOS, zakres rozszerzony – podstawa z 2022 r. ze zmianami z 2024 r. (bez treści usuniętych). Wybierz dział.');
    h += '<div class="row"><a class="btn ghost" href="#/druk/all">' + ic('print') + 'Drukuj / PDF – cała podstawa</a></div><section class="secgrid big">' + WOS.SECS.map(secTile).join('') + '</section>';
    main.innerHTML = h;
  };
  V.dzial = function (id) {
    var s = secOf(id); if (!s) return go('#/podstawa');
    var h = head('<span class="secbadge" style="--h:' + SEC_HUE[id] + '">' + ic(SEC_IC[id]) + id + '</span> ' + esc(s.title), s.reqs.length + ' punktów · ' + WOS.QS.filter(function (q) { return WOS.REQ[q.req].sec === id; }).length + ' pytań · ' + WOS.TERMS.filter(function (t) { return WOS.REQ[t.req].sec === id; }).length + ' pojęć', '#/podstawa');
    var si = secImg(id); if (si) h = h.replace('<h1>', '<figure class="secphoto"><img src="' + esc(si.thumb) + '" alt=""><figcaption><a href="' + esc(si.page) + '" target="_blank" rel="noopener">' + credit(si) + '</a></figcaption></figure><h1>');
    h += '<div class="row"><a class="btn primary" href="#/quiz/' + id + '">' + ic('target') + 'Quiz z działu</a><a class="btn" href="#/fiszki/' + id + '">' + ic('cards') + 'Fiszki z działu</a><a class="btn ghost" href="#/druk/' + id + '">' + ic('print') + 'Drukuj notatki</a></div>';
    h += '<section class="reqlist">' + s.reqs.map(function (r) {
      var q = WOS.QS.filter(function (x) { return x.req === r; }).length, st = G.reqStat(r);
      return '<a class="reqrow" href="#/pkt/' + r + '"><span class="rid">' + reqLabel(r) + '</span><span class="rtxt">' + esc(WOS.REQ[r].text) + '<small>' + reqTag(r) + q + ' pytań' + (st.n ? ' · ' + Math.round(100 * st.ok / st.n) + '% poprawnych' : '') + (st.r ? ' · notatka ' + ic('check') : '') + '</small></span>' + starHTML(G.stars(r)) + '</a>';
    }).join('') + '</section>';
    main.innerHTML = h;
  };
  function reqTag(r) {
    var st = G.reqStat(r), s = G.stars(r);
    if (s === 3) return '<span class="tag ok">opanowane</span>';
    if (st.n >= 4 && st.ok / st.n < 0.6) return '<span class="tag bad">do powtórki</span>';
    if (st.n || st.r) return '<span class="tag info">w trakcie</span>';
    return '';
  }
  V.pkt = function (id, tab) {
    var r = WOS.REQ[id]; if (!r) return go('#/podstawa');
    var s = secOf(r.sec), idx = s.reqs.indexOf(id), all = Object.keys(WOS.REQ), gi = all.indexOf(id);
    var prev = all[gi - 1], next = all[gi + 1];
    tab = tab || 'notatka';
    var terms = WOS.TERMS.filter(function (t) { return t.req === id; }), qs = WOS.QS.filter(function (q) { return q.req === id; }), st = G.reqStat(id), zs = (WOS.TASKS || []).filter(function (z) { return z.req === id; });
    var h = head('<span class="secbadge" style="--h:' + SEC_HUE[r.sec] + '">' + ic(SEC_IC[r.sec]) + reqLabel(id) + '</span>', '', '#/dzial/' + r.sec);
    h += '<section class="card reqhead" style="--h:' + SEC_HUE[r.sec] + '"><p class="kicker">Uczeń…</p><p class="reqtext">' + esc(r.text) + '</p><div class="reqmeta">' + starHTML(G.stars(id)) + reqTag(id) + '<span>' + (st.n ? st.ok + '/' + st.n + ' poprawnych' : 'jeszcze bez odpowiedzi') + '</span></div></section>';
    h += '<div class="tabs" role="tablist">' + [['notatka', 'Notatka', 'book'], ['pojecia', 'Pojęcia (' + terms.length + ')', 'cards'], ['cwicz', 'Ćwicz (' + qs.length + ')', 'target']].concat(zs.length ? [['zadania', 'Zadania (' + zs.length + ')', 'task']] : []).map(function (t) {
      return '<a role="tab" aria-selected="' + (t[0] === tab) + '" class="tab ' + (t[0] === tab ? 'on' : '') + '" href="#/pkt/' + id + '/' + t[0] + '">' + ic(t[2]) + t[1] + '</a>';
    }).join('') + '</div>';
    if (tab === 'notatka') {
      h += '<article class="card notes">' + U.md(r.notes) + '</article>';
      h += st.r ? '<p class="center muted">' + ic('check') + ' Notatka przeczytana</p>' : '<div class="actions"><button class="btn primary block" id="markRead">' + ic('check') + 'Przeczytane (+10 XP)</button></div>';
    } else if (tab === 'pojecia') {
      h += terms.length ? '<section class="termlist">' + terms.map(function (t) { var c = SRS.card(t.id); return '<div class="term"><b>' + esc(t.term) + '</b><p>' + esc(t.def) + '</p>' + (c ? '<small class="muted">w powtórkach · następna za ' + days(c.d - U.today()) + '</small>' : '') + '</div>'; }).join('') + '</section><div class="actions"><a class="btn primary block" href="#/fiszki/' + id + '">' + ic('cards') + 'Ucz się tych pojęć</a></div>' : '<p class="muted">Brak pojęć.</p>';
    } else if (tab === 'zadania') {
      h += '<section class="reqlist">' + zs.map(taskRow).join('') + '</section>';
    } else {
      h += '<section class="card"><h2>Ćwicz ten punkt</h2><p>' + qs.length + ' pytań z banku + pytania o pojęcia. Odpowiedzi liczą się do gwiazdek tego punktu.</p><button class="btn primary block" id="startReq">' + ic('play') + 'Start</button></section>';
    }
    h += '<nav class="pager">' + (prev ? '<a class="btn ghost" href="#/pkt/' + prev + '">' + ic('back') + reqLabel(prev) + '</a>' : '<span></span>') + (next ? '<a class="btn ghost" href="#/pkt/' + next + '">' + reqLabel(next) + ic('next') + '</a>' : '') + '</nav>';
    main.innerHTML = h;
    var mr = $('#markRead'); if (mr) mr.onclick = function (e) { st.r = 1; G.save(); var b = mr.getBoundingClientRect(); G.addXP(10, b.left + b.width / 2, b.top); G.checkBadges(); route(); };
    var sr = $('#startReq'); if (sr) sr.onclick = function () { runQuiz({ title: 'Punkt ' + reqLabel(id), back: '#/pkt/' + id + '/cwicz', items: buildQuiz([id], Math.min(12, qs.length + terms.length)) }); };
    void idx;
  };

  /* ============================================================
     GENERATORY PYTAŃ
     ============================================================ */
  function fromBank(q) {
    var im = image(q.img);
    if (q.type === 'tf') return { key: 'q:' + q.id, q: q.q, opts: ['Prawda', 'Fałsz'], a: q.a ? 0 : 1, expl: q.expl, req: q.req, kind: 'tf', img: im, cap: q.cap, bank: true };
    var order = shuffle(q.opts.map(function (_, i) { return i; }));
    return { key: 'q:' + q.id, q: q.q, opts: order.map(function (i) { return q.opts[i]; }), a: order.indexOf(q.a), expl: q.expl, req: q.req, img: im, cap: q.cap, bank: true };
  }
  function termQ(t, reverse) {
    var sec = WOS.REQ[t.req].sec;
    var pool = WOS.TERMS.filter(function (x) { return x !== t && WOS.REQ[x.req].sec === sec; });
    if (pool.length < 3) pool = WOS.TERMS.filter(function (x) { return x !== t; });
    var opts = shuffle([t].concat(shuffle(pool).slice(0, 3)));
    if (reverse) return { key: 't:' + t.id, q: 'Co oznacza pojęcie: <b>' + esc(t.term) + '</b>?', html: true, opts: opts.map(function (x) { return x.def; }), a: opts.indexOf(t), expl: '', req: t.req, small: true };
    return { key: 't:' + t.id, q: 'Które pojęcie pasuje do definicji?<span class="defq">' + esc(t.def) + '</span>', html: true, opts: opts.map(function (x) { return x.term; }), a: opts.indexOf(t), expl: '', req: t.req };
  }
  function buildQuiz(reqs, n) {
    var set = {}; reqs.forEach(function (r) { set[r] = 1; });
    var bank = shuffle(WOS.QS.filter(function (q) { return set[q.req]; })).map(fromBank);
    var terms = shuffle(WOS.TERMS.filter(function (t) { return set[t.req]; })).map(function (t) { return termQ(t, Math.random() < .3); });
    var nb = Math.min(bank.length, Math.round(n * .7)), items = bank.slice(0, nb).concat(terms.slice(0, n - nb));
    if (items.length < n) items = items.concat(bank.slice(nb, nb + n - items.length));
    return shuffle(items).slice(0, n);
  }
  function personQ(p, pool) {
    var same = pool.filter(function (x) { return x !== p && x.cat === p.cat; });
    if (same.length < 3) same = pool.filter(function (x) { return x !== p; });
    var opts = shuffle([p].concat(shuffle(same).slice(0, 3))), ph = photo(p.name);
    return { key: 'p:' + p.name, q: ph ? 'Kto to jest?' : 'Kto to? <span class="defq">' + esc(p.desc) + '</span>', html: true, img: ph, opts: opts.map(function (x) { return x.short; }), a: opts.indexOf(p), expl: '<b>' + esc(p.short) + '</b> – ' + esc(p.desc), req: p.req, counter: 'faces' };
  }

  /* pytanie „Kto z nich to …?” – cztery zdjęcia; błędne odpowiedzi z tego samego kręgu i tej samej płci */
  function faceImg(f) { return image(f.img) || photo(f.name); }
  function faceOK(f) { return !!faceImg(f); }
  function faceQ(p) {
    var pool = WOS.FACES.filter(function (f) { return f !== p && f.sex === p.sex && faceOK(f); });
    var circ = p.c[Math.floor(Math.random() * p.c.length)], picked = [];
    [circ].concat(p.c.filter(function (x) { return x !== circ; }), WOS.FACE_NEAR[circ] || []).forEach(function (c) {
      var cand = shuffle(pool.filter(function (f) { return f.c.indexOf(c) >= 0 && picked.indexOf(f) < 0; }));
      while (picked.length < 3 && cand.length) picked.push(cand.pop());
    });
    if (picked.length < 3) { var rest = shuffle(pool.filter(function (f) { return picked.indexOf(f) < 0; })); while (picked.length < 3 && rest.length) picked.push(rest.pop()); }
    var opts = shuffle([p].concat(picked));
    return { key: 'f:' + p.name, q: 'Kto z nich to <b>' + esc(p.name) + '</b>?', html: true, faces: opts.map(faceImg), opts: opts.map(function (f) { return f.name; }), a: opts.indexOf(p), expl: '<b>' + esc(p.name) + '</b> – ' + esc(p.desc), req: p.req, counter: 'faces' };
  }

  /* ============================================================
     SILNIK QUIZU (combo, XP, wyjaśnienia)
     opts: {title, back, items, mode: 'normal'|'exam'|'blitz', time, onEnd, counter}
     ============================================================ */
  function runQuiz(o) {
    var items = o.items.filter(Boolean), k = 0, good = 0, combo = 0, bestCombo = 0, xp = 0, wrong = [], answers = [], ended = false;
    var mode = o.mode || 'normal', t0 = Date.now(), timer = null;
    if (!items.length) { main.innerHTML = head(esc(o.title), '', o.back) + '<section class="card empty"><p>Brak pytań.</p></section>'; return; }
    main.innerHTML = head(esc(o.title), '', o.back) + '<div class="qbar"><div class="qprog">' + bar(0, 1) + '<span id="qn"></span></div><div class="combo" id="combo" aria-live="polite"></div>' + (o.time ? '<div class="timer" id="timer"></div>' : '') + '</div><div id="stage"></div>';
    if (o.time) {
      timer = setInterval(function () {
        var left = Math.max(0, o.time - Math.floor((Date.now() - t0) / 1000));
        var tm = $('#timer'); if (tm) { tm.innerHTML = ic('clock') + Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); tm.classList.toggle('low', left <= 10); }
        if (left <= 0) finish();
      }, 250);
    }
    cleanup = function () { clearInterval(timer); document.removeEventListener('keydown', onKey); };
    function mult() { return 1 + Math.min(3, Math.floor(combo / 3)); }
    function updBar() {
      $('.qprog').innerHTML = bar(k, mode === 'blitz' ? Math.max(k + 1, 1) : items.length) + '<span id="qn">' + (mode === 'blitz' ? good + ' pkt' : Math.min(k + 1, items.length) + '/' + items.length) + '</span>';
      var c = $('#combo');
      c.innerHTML = combo >= 2 ? ic('flame') + '<b>' + combo + '</b><span>×' + mult() + '</span>' : '';
      c.className = 'combo' + (combo >= 3 ? ' hot' : '') + (combo >= 9 ? ' max' : '');
    }
    function show() {
      if (k >= items.length) { if (mode === 'blitz') { items = items.concat(o.more ? o.more() : []); } if (k >= items.length) return finish(); }
      updBar();
      var it = items[k], keys = ['1', '2', '3', '4', '5'];
      var h = '<div class="card qcard' + (it.img ? ' withimg' : '') + '">' + (it.req && WOS.REQ[it.req] ? '<a class="qreq" href="#/pkt/' + it.req + '" title="' + esc(WOS.REQ[it.req].text) + '">' + reqLabel(it.req) + '</a>' : '') +
        (it.img ? figHTML(it.img, it.cap, it.cap || (it.bank ? 'Ilustracja do pytania' : 'Zdjęcie osoby do rozpoznania'), 'qimg' + (it.bank ? '' : ' face')) : '') +
        (it.chart ? '<div class="qchart">' + it.chart + '</div>' : '') +
        '<p class="qtext">' + (it.html ? it.q : esc(it.q)) + '</p></div>' +
        '<div class="opts' + (it.kind === 'tf' ? ' two' : '') + (it.small ? ' small' : '') + (it.faces ? ' faces' : '') + '">' + it.opts.map(function (op, i) { return it.faces ? '<button class="opt" data-i="' + i + '"><kbd>' + keys[i] + '</kbd><img src="' + esc(it.faces[i].thumb) + '" alt="Zdjęcie ' + 'ABCD'[i] + '" loading="eager"><span class="fname">' + esc(op) + '</span><small class="fcred">' + credit(it.faces[i]) + '</small></button>' : '<button class="opt" data-i="' + i + '"><kbd>' + keys[i] + '</kbd><span>' + esc(op) + '</span></button>'; }).join('') + '</div><div id="fb" aria-live="polite"></div>';
      $('#stage').innerHTML = h;
      $$('.opt').forEach(function (b) { b.onclick = function () { answer(+b.getAttribute('data-i'), b); }; });
    }
    function answer(i, btn) {
      if (ended) return;
      var it = items[k]; if (it.done) return; it.done = true;
      var ok = i === it.a;
      answers.push({ it: it, given: i, ok: ok });
      G.recordAnswer(it.req, ok);
      if (mode !== 'blitz') G.recordMistake(it.key, ok);
      if (o.counter || it.counter) { if (ok) { S.cnt[o.counter || it.counter] = (S.cnt[o.counter || it.counter] || 0) + 1; G.save(); } }
      var r = btn.getBoundingClientRect();
      if (ok) {
        good++; combo++; bestCombo = Math.max(bestCombo, combo);
        if (combo > S.cnt.comboBest) { S.cnt.comboBest = combo; G.save(); }
        var gain = (mode === 'blitz' ? 4 : mode === 'exam' ? 6 : 8) * mult(); xp += gain;
        if (mode !== 'exam') G.addXP(gain, r.left + r.width / 2, r.top);
        G.sfx('ok', combo);
      } else { combo = 0; wrong.push(it); G.sfx('bad'); }
      if (mode === 'exam') { btn.classList.add('picked'); $$('.opt').forEach(function (x) { x.disabled = true; }); setTimeout(function () { k++; show(); }, 220); return; }
      $$('.opt').forEach(function (x) { x.disabled = true; var j = +x.getAttribute('data-i'); if (j === it.a) x.classList.add('right'); });
      if (!ok) btn.classList.add('wrong'); else btn.classList.add('pop');
      if (it.faces) $('.opts').classList.add('revealed');
      updBar();
      if (mode === 'blitz') { setTimeout(function () { k++; show(); }, ok ? 260 : 700); return; }
      var praise = pick(['Świetnie!', 'Dokładnie tak!', 'Brawo!', 'Celnie!', 'Tak jest!', 'Znakomicie!']);
      $('#fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? praise + (combo >= 3 ? ' Combo ×' + mult() + '!' : '') : 'Niestety.') + '</b>' + (it.expl ? '<p>' + (it.expl.indexOf('<b>') >= 0 ? it.expl : esc(it.expl)) + '</p>' : '') + (!ok && it.req && WOS.REQ[it.req] ? '<a href="#/pkt/' + it.req + '" class="small">Zobacz notatkę: ' + reqLabel(it.req) + '</a>' : '') + '</div><button class="btn primary block" id="nx">Dalej <kbd>Enter</kbd></button>';
      $('#nx').onclick = function () { k++; show(); };
      $('#nx').focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.target.tagName === 'INPUT') return;
      var n = +e.key; if (n >= 1 && n <= 5) { var b = $$('.opt')[n - 1]; if (b && !b.disabled) b.click(); }
      if (e.key === 'Enter') { var nx = $('#nx'); if (nx) { e.preventDefault(); nx.click(); } }
    }
    document.addEventListener('keydown', onKey);
    function finish() {
      if (ended) return; ended = true; clearInterval(timer); document.removeEventListener('keydown', onKey);
      var n = mode === 'blitz' ? answers.length : items.length, pct = n ? Math.round(100 * good / n) : 0;
      if (mode === 'exam') { G.addXP(xp); if (pct > S.cnt.examBest) { S.cnt.examBest = pct; } }
      if (mode === 'blitz' && good > S.cnt.blitzBest) { S.cnt.blitzBest = good; G.toast('Nowy rekord Błyskawicy!', good + ' pkt'); }
      var perfect = mode !== 'blitz' && n >= 10 && good === n;
      if (perfect) { S.cnt.perfect++; G.addXP(50); G.confetti(); }
      G.save(); G.checkBadges();
      var h = '<section class="card result"><div class="resring">' + bigRing(n ? good / n : 0) + '<div><b>' + (mode === 'blitz' ? good : pct + '%') + '</b><small>' + (mode === 'blitz' ? 'punktów' : good + '/' + n) + '</small></div></div>' +
        '<h2>' + (perfect ? 'Perfekcyjnie! +50 XP' : pct >= 80 ? 'Świetny wynik!' : pct >= 50 ? 'Dobra robota' : 'Warto powtórzyć') + '</h2>' +
        '<p class="muted">+' + (xp + (perfect ? 50 : 0)) + ' XP · najlepsze combo: ' + bestCombo + (mode === 'blitz' ? ' · rekord: ' + S.cnt.blitzBest : '') + '</p>';
      if (mode === 'exam') {
        var bySec = {}; answers.forEach(function (a) { var s = a.it.req && WOS.REQ[a.it.req] ? WOS.REQ[a.it.req].sec : '–'; bySec[s] = bySec[s] || [0, 0]; bySec[s][1]++; if (a.ok) bySec[s][0]++; });
        var un = items.length - answers.length;
        h += '<div class="secres">' + Object.keys(bySec).map(function (s) { return '<div><span>' + s + '</span>' + bar(bySec[s][0], bySec[s][1]) + '<small>' + bySec[s][0] + '/' + bySec[s][1] + '</small></div>'; }).join('') + '</div>' + (un ? '<p class="muted">Bez odpowiedzi (koniec czasu): ' + un + '</p>' : '');
      }
      h += '<div class="row center"><button class="btn primary" id="again">' + ic('swap') + 'Jeszcze raz</button><a class="btn" href="' + (o.back || '#/cwicz') + '">Wróć</a></div></section>';
      var errs = answers.filter(function (a) { return !a.ok; });
      if (errs.length) h += '<h2 class="sec">Do powtórki (' + errs.length + ')</h2><section class="reviewlist">' + errs.map(function (a) {
        return '<div class="card rev"><p>' + (a.it.html ? a.it.q : esc(a.it.q)) + '</p><p class="badc">' + ic('x') + esc(a.it.opts[a.given]) + '</p><p class="okc">' + ic('check') + esc(a.it.opts[a.it.a]) + '</p>' + (a.it.expl ? '<p class="muted small">' + (a.it.expl.indexOf('<b>') >= 0 ? a.it.expl : esc(a.it.expl)) + '</p>' : '') + (a.it.req && WOS.REQ[a.it.req] ? '<a class="small" href="#/pkt/' + a.it.req + '">Notatka ' + reqLabel(a.it.req) + '</a>' : '') + '</div>';
      }).join('') + '</section>';
      $('#stage').innerHTML = h; $('.qbar').style.display = 'none';
      $('#again').onclick = function () { if (o.rebuild) { o.items = o.rebuild(); } o.items.forEach(function (x) { delete x.done; }); runQuiz(o); };
      if (o.onEnd) o.onEnd(good, n);
    }
    show();
  }

  /* ============================================================
     ĆWICZENIA – centrum
     ============================================================ */
  var EX = [
    ['#/quiz', 'target', 'Quiz z działów', 'wybierz działy, 15 pytań z combo', 250],
    ['#/zadania', 'task', 'Zadania sprawdzające', 'materiał źródłowy, punktacja', 140],
    ['#/blyskawica', 'zap', 'Błyskawica 60 s', 'ile zdążysz w minutę?', 45],
    ['#/osoby', 'user', 'Kto to?', 'politycy, myśliciele, postaci', 210],
    ['#/partie', 'vote', 'Partie i liderzy', 'scena polityczna ' + WOS.ASOF, 15],
    ['#/doktryny', 'book', 'Doktryny polityczne', 'rozpoznaj po postulacie', 265],
    ['#/dane', 'chart', 'Dane i wykresy', 'wybory, CBOS, GUS, budżet', 190],
    ['#/mandaty', 'calc', 'Mandaty: D’Hondt', 'kalkulator i zadania', 160],
    ['#/konstytucja', 'scale', 'Konstytucja', 'artykuły, organy, proces', 225],
    ['#/wiekszosci', 'parl', 'Kworum i większości', 'czy uchwała przeszła?', 30],
    ['#/systemy', 'globe', 'Systemy polityczne', 'UK, RFN, USA, Francja…', 190],
    ['#/os', 'order', 'Oś czasu', 'ułóż wydarzenia', 110],
    ['#/egzamin', 'grad', 'Egzamin próbny', '30 pytań, 30 minut', 0],
    ['#/bledy', 'redo', 'Moje błędy', 'popraw to, co sprawiło trudność', 345],
    ['#/rzutnik', 'screen', 'Tryb rzutnika', 'powtórka z klasą na dużym ekranie', 210]
  ];
  function tile(t) { return '<a class="tile" href="' + t[0] + '" style="--h:' + t[4] + '"><span class="tic">' + ic(t[1]) + '</span><span class="tt"><b>' + t[2] + '</b><small>' + t[3] + '</small></span></a>'; }
  V.cwicz = function () {
    main.innerHTML = head('Ćwiczenia', 'Każda poprawna odpowiedź to XP, a seria poprawnych – combo ×2, ×3, ×4.') + '<section class="tiles">' + EX.map(tile).join('') + '</section>';
  };

  V.quiz = function (secs) {
    var chosen = secs ? secs.split(',') : null;
    if (chosen && chosen.length) {
      var reqs = []; WOS.SECS.forEach(function (s) { if (chosen.indexOf(s.id) >= 0) reqs = reqs.concat(s.reqs); });
      var o = { title: 'Quiz: ' + chosen.join(', '), back: chosen.length === 1 ? '#/dzial/' + chosen[0] : '#/quiz', items: buildQuiz(reqs, 15) };
      o.rebuild = function () { return buildQuiz(reqs, 15); };
      return runQuiz(o);
    }
    var h = head('Quiz z działów', 'Zaznacz działy, z których chcesz pytania (domyślnie wszystkie).', '#/cwicz');
    h += '<section class="chips">' + WOS.SECS.map(function (s) { return '<label class="chip"><input type="checkbox" value="' + s.id + '" checked><span>' + s.id + '. ' + esc(s.title) + '</span></label>'; }).join('') + '</section>';
    h += '<div class="row"><button class="btn ghost" id="none">Odznacz wszystkie</button></div><div class="actions"><button class="btn primary block" id="go">' + ic('play') + 'Start – 15 pytań</button></div>';
    main.innerHTML = h;
    $('#none').onclick = function () { var all = $$('.chips input'); var any = all.some(function (x) { return x.checked; }); all.forEach(function (x) { x.checked = !any; }); this.textContent = any ? 'Zaznacz wszystkie' : 'Odznacz wszystkie'; };
    $('#go').onclick = function () { var v = $$('.chips input').filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); if (!v.length) return G.toast('Zaznacz co najmniej jeden dział'); go('#/quiz/' + v.join(',')); };
  };

  V.blyskawica = function () {
    var h = head('Błyskawica 60 s', 'Odpowiadaj jak najszybciej – prawda/fałsz i pojęcia. Błędna odpowiedź zeruje combo. Rekord: <b>' + S.cnt.blitzBest + '</b> pkt.', '#/cwicz');
    h += '<section class="card empty"><span class="bigic">' + ic('zap') + '</span><p>Masz 60 sekund. Gotowy?</p><button class="btn primary" id="go">' + ic('play') + 'Start</button></section>';
    main.innerHTML = h;
    function more() {
      var tf = shuffle(WOS.QS.filter(function (q) { return q.type === 'tf'; })).slice(0, 12).map(fromBank);
      var tq = shuffle(WOS.TERMS).slice(0, 8).map(function (t) { return termQ(t); });
      return shuffle(tf.concat(tq));
    }
    $('#go').onclick = function () { runQuiz({ title: 'Błyskawica', back: '#/blyskawica', mode: 'blitz', time: 60, items: more(), more: more, rebuild: more }); };
  };

  V.egzamin = function () {
    var h = head('Egzamin próbny', '30 pytań z całej podstawy (proporcjonalnie do działów), 30 minut. Wynik i wyjaśnienia zobaczysz na końcu. Najlepszy wynik: <b>' + S.cnt.examBest + '%</b>.', '#/cwicz');
    h += '<section class="card"><ul class="checks"><li>pytania z banku, pojęcia, osoby i wykresy</li><li>bez podpowiedzi w trakcie – jak na maturze</li><li>wynik z podziałem na działy</li></ul><button class="btn primary block" id="go">' + ic('play') + 'Rozpocznij egzamin</button></section>';
    main.innerHTML = h;
    function build() {
      var items = [];
      WOS.SECS.forEach(function (s) { items = items.concat(buildQuiz(s.reqs, 2)); });
      var ppl = shuffle(WOS.PEOPLE.filter(function (p) { return photo(p.name) && p.cat !== 'swiat'; })).slice(0, 2).map(function (p) { return personQ(p, WOS.PEOPLE); });
      items = shuffle(items).slice(0, 24).concat(ppl);
      shuffle(WOS.CHARTS).slice(0, 4).forEach(function (c) { var q = pick(c.qs); items.push(chartQ(c, q)); });
      return shuffle(items);
    }
    $('#go').onclick = function () { runQuiz({ title: 'Egzamin próbny', back: '#/egzamin', mode: 'exam', time: 30 * 60, items: build(), rebuild: build }); };
  };

  /* ============================================================
     FISZKI (SM-2)
     ============================================================ */
  V.fiszki = function (scope, mode) {
    var filter = null, label = 'wszystkie działy';
    if (scope && scope !== 'all') {
      if (WOS.REQ[scope]) { filter = function (t) { return t.req === scope; }; label = 'punkt ' + reqLabel(scope); }
      else { filter = function (t) { return WOS.REQ[t.req].sec === scope; }; label = 'dział ' + scope; }
    }
    if (mode === 'sesja' || mode === 'rev') return flashSession(filter, label, scope || 'all', mode === 'rev');
    var due = SRS.due(filter).length, fresh = SRS.fresh(filter).length, nl = Math.min(SRS.newLeft(), fresh), m = SRS.mastery();
    var h = head('Fiszki – pojęcia', 'Powtórki rozłożone w czasie (algorytm SM-2): trudne pojęcia wracają częściej, opanowane – rzadziej.');
    h += '<section class="card flashhub"><div class="nums"><div><b>' + due + '</b><small>do powtórki</small></div><div><b>' + nl + '</b><small>nowe dziś</small></div><div><b>' + m.known + '</b><small>opanowane</small></div></div>' + bar(m.learning, m.total) + '<small class="muted">' + m.learning + ' z ' + m.total + ' pojęć w nauce · zakres: ' + esc(label) + '</small>' +
      '<div class="row"><a class="btn primary" href="#/fiszki/' + (scope || 'all') + '/sesja">' + ic('play') + (due + nl ? 'Ucz się (' + (due + nl) + ')' : 'Brak kart na dziś') + '</a><a class="btn" href="#/fiszki/' + (scope || 'all') + '/rev">' + ic('swap') + 'Odwrotnie: definicja → pojęcie</a></div></section>';
    h += '<h2 class="sec">Zakres</h2><section class="chips">' + '<a class="chip ' + (!scope || scope === 'all' ? 'on' : '') + '" href="#/fiszki/all">Wszystkie</a>' + WOS.SECS.map(function (s) { var n = SRS.due(function (t) { return WOS.REQ[t.req].sec === s.id; }).length; return '<a class="chip ' + (scope === s.id ? 'on' : '') + '" href="#/fiszki/' + s.id + '">' + s.id + (n ? ' <span class="badge-n">' + n + '</span>' : '') + '</a>'; }).join('') + '</section>';
    main.innerHTML = h;
  };
  function flashSession(filter, label, scope, reverse) {
    var due = shuffle(SRS.due(filter)).slice(0, 60), fresh = SRS.fresh(filter).slice(0, SRS.newLeft());
    var queue = [], i = 0, j = 0; while (i < due.length || j < fresh.length) { if (i < due.length) queue.push(due[i++]); if (i < due.length) queue.push(due[i++]); if (j < fresh.length) queue.push(fresh[j++]); }
    var pos = 0, done = 0, okc = 0, retries = {};
    var back = '#/fiszki/' + scope;
    if (!queue.length) { main.innerHTML = head('Fiszki', '', back) + '<section class="card empty"><span class="bigic">' + ic('check') + '</span><h2>Na dziś wszystko!</h2><p>Brak powtórek w zakresie: ' + esc(label) + '. Wróć jutro albo zwiększ limit nowych pojęć w profilu.</p><div class="row center"><a class="btn primary" href="#/cwicz">Ćwiczenia</a></div></section>'; return; }
    main.innerHTML = head('Fiszki: ' + esc(label), '', back) + '<div class="qbar"><div class="qprog"></div></div><div id="stage"></div>';
    var keyH = null;
    function onKey(e) { if (keyH) keyH(e); }
    document.addEventListener('keydown', onKey);
    cleanup = function () { document.removeEventListener('keydown', onKey); };
    function show() {
      if (pos >= queue.length) return end();
      $('.qprog').innerHTML = bar(pos, queue.length) + '<span>' + (pos + 1) + '/' + queue.length + '</span>';
      var t = queue[pos], isNew = !SRS.card(t.id), sec = WOS.REQ[t.req].sec;
      var front = reverse ? '<p class="fdef">' + esc(t.def) + '</p>' : '<p class="fterm">' + esc(t.term) + '</p>';
      var backH = reverse ? '<p class="fterm">' + esc(t.term) + '</p>' : '<p class="fdef">' + esc(t.def) + '</p>';
      $('#stage').innerHTML = '<div class="flip" id="flip" tabindex="0" role="button" aria-label="Odwróć kartę"><div class="face front card" style="--h:' + SEC_HUE[sec] + '">' + (isNew ? '<span class="newtag">nowe</span>' : '') + '<a class="qreq" href="#/pkt/' + t.req + '">' + reqLabel(t.req) + '</a>' + front + '<small class="muted">dotknij, aby odwrócić</small></div><div class="face back card" style="--h:' + SEC_HUE[sec] + '">' + backH + '<small class="muted">' + esc(WOS.REQ[t.req].text.slice(0, 90)) + '…</small></div></div><div class="actions" id="act"><button class="btn primary block" id="show">Pokaż odpowiedź <kbd>spacja</kbd></button></div>';
      function reveal() {
        $('#flip').classList.add('flipped');
        $('#act').innerHTML = '<div class="grades">' + [[1, 'Nie wiem', 'jeszcze raz'], [3, 'Trudne', null], [4, 'Dobrze', null], [5, 'Łatwe', null]].map(function (g, n) { return '<button class="btn g' + g[0] + '" data-q="' + g[0] + '"><b>' + g[1] + '</b><small>' + (g[2] || days(SRS.preview(t.id, g[0]))) + '</small><kbd>' + (n + 1) + '</kbd></button>'; }).join('') + '</div>';
        $$('.grades [data-q]').forEach(function (b) { b.onclick = function () { rate(t, +b.getAttribute('data-q'), b); }; });
        keyH = function (e) { var m = { '1': 1, '2': 3, '3': 4, '4': 5 }[e.key]; if (m) { var b = $('.grades [data-q="' + m + '"]'); rate(t, m, b); } };
      }
      $('#show').onclick = reveal; $('#flip').onclick = function () { if (!$('#flip').classList.contains('flipped')) reveal(); };
      keyH = function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reveal(); } };
    }
    function rate(t, q, b) {
      SRS.grade(t.id, q); done++;
      if (q >= 3) { okc++; var r = b.getBoundingClientRect(); G.addXP(q === 3 ? 3 : 5, r.left + r.width / 2, r.top); G.sfx('ok'); }
      else { retries[t.id] = (retries[t.id] || 0) + 1; if (retries[t.id] <= 2) queue.splice(Math.min(queue.length, pos + 4), 0, t); G.sfx('bad'); }
      pos++; show();
    }
    function end() {
      document.removeEventListener('keydown', onKey);
      var pct = done ? Math.round(100 * okc / done) : 0;
      $('.qbar').style.display = 'none';
      $('#stage').innerHTML = '<section class="card result"><div class="resring">' + bigRing(pct / 100) + '<div><b>' + pct + '%</b><small>' + okc + '/' + done + '</small></div></div><h2>Sesja zakończona</h2><p class="muted">Kolejne powtórki pojawią się automatycznie.</p><div class="row center"><a class="btn primary" href="#/cwicz">Ćwiczenia</a><a class="btn" href="' + back + '">Fiszki</a></div></section>';
      if (pct >= 80 && done >= 8) G.confetti();
      G.checkBadges();
    }
    show();
  }

  /* ============================================================
     KTO TO? – osoby
     ============================================================ */
  V.osoby = function (cat) {
    var cats = WOS.PEOPLE_CATS, FC = WOS.FACE_CIRCLES, faces = WOS.FACES.filter(faceOK);
    if (cat === 'twarze') {
      var circ = arguments[1], fpool = faces.filter(function (f) { return !circ || f.c.indexOf(circ) >= 0; });
      var fbuild = function () { return shuffle(fpool).slice(0, circ ? 12 : 15).map(faceQ); };
      return runQuiz({ title: 'Rozpoznaj polityka' + (circ && FC[circ] ? ' – ' + FC[circ] : ''), back: '#/osoby', items: fbuild(), rebuild: fbuild });
    }
    if (cat && cats[cat]) {
      var pool = WOS.PEOPLE.filter(function (p) { return p.cat === cat; });
      var build = function () { return shuffle(pool).slice(0, 10).map(function (p) { return personQ(p, WOS.PEOPLE); }); };
      return runQuiz({ title: 'Kto to? – ' + cats[cat], back: '#/osoby', items: build(), rebuild: build });
    }
    var h = head('Kto to?', 'Rozpoznawanie polityków, myślicieli i postaci z podstawy programowej. Zdjęcia: Wikimedia Commons (autorzy i licencje pod zdjęciami).', '#/cwicz');
    h += '<h2 class="sec">Rozpoznaj polityka – cztery zdjęcia</h2><p class="muted">Wskaż właściwe zdjęcie; po odpowiedzi zobaczysz nazwiska i krótki opis funkcji. Stan na ' + esc(WOS.ASOF || 'XII 2026') + '.</p>';
    h += '<section class="tiles">' + tile(['#/osoby/twarze', 'user', 'Wszyscy razem', faces.length + ' osób · losowo 15', 330]) + Object.keys(FC).map(function (c) { var n = faces.filter(function (f) { return f.c.indexOf(c) >= 0; }).length; return n >= 4 ? tile(['#/osoby/twarze/' + c, c === 'usa' || c === 'eur' || c === 'int' || c === 'krol' ? 'globe' : 'user', FC[c], n + ' osób', 330]) : ''; }).join('') + '</section>';
    h += '<h2 class="sec">Kto to? – zdjęcie i nazwiska</h2>';
    h += '<section class="tiles">' + Object.keys(cats).map(function (c) { var n = WOS.PEOPLE.filter(function (p) { return p.cat === c; }).length; return tile(['#/osoby/' + c, c === 'mysl' ? 'book' : c === 'swiat' ? 'globe' : 'user', cats[c], n + ' osób · quiz', { scena: 15, prez: 0, prem: 225, mysl: 265, mniej: 140, swiat: 190 }[c]]); }).join('') + '</section>';
    h += '<h2 class="sec">Galeria</h2><div class="chips">' + Object.keys(cats).map(function (c, i) { return '<button class="chip ' + (i === 0 ? 'on' : '') + '" data-c="' + c + '">' + cats[c] + '</button>'; }).join('') + '</div><section class="gallery" id="gal"></section>';
    main.innerHTML = h;
    function gal(c) {
      $('#gal').innerHTML = WOS.PEOPLE.filter(function (p) { return p.cat === c; }).map(function (p) {
        var ph = photo(p.name);
        return '<figure class="person card">' + (ph ? '<img src="' + esc(ph.thumb) + '" alt="' + esc(p.short) + '" loading="lazy">' : '<div class="noimg">' + ic('user') + '</div>') + '<figcaption><b>' + esc(p.short) + '</b><span>' + esc(p.desc) + '</span>' + (ph ? '<small><a href="' + esc(ph.page) + '" target="_blank" rel="noopener">' + credit(ph) + '</a></small>' : '') + '</figcaption></figure>';
      }).join('');
    }
    $$('.chips .chip').forEach(function (b) { b.onclick = function () { $$('.chips .chip').forEach(function (x) { x.classList.toggle('on', x === b); }); gal(b.getAttribute('data-c')); }; });
    gal('scena');
  };

  /* ============================================================
     PARTIE
     ============================================================ */
  V.partie = function (mode) {
    if (mode === 'quiz') {
      var build = function () {
        var items = [];
        shuffle(WOS.PARTIES).forEach(function (p) {
          var others = shuffle(WOS.PARTIES.filter(function (x) { return x !== p; }));
          var o1 = shuffle([p].concat(others.slice(0, 3)));
          items.push({ q: 'Kto stoi na czele ugrupowania: <b>' + esc(p.name) + '</b>?', html: true, opts: o1.map(function (x) { return x.leader; }), a: o1.indexOf(p), expl: esc(p.note), req: 'XIII.6' });
          var o2 = shuffle([p].concat(others.slice(3, 6)));
          items.push({ q: 'Liderem którego ugrupowania jest: <b>' + esc(p.leader) + '</b>?', html: true, opts: o2.map(function (x) { return x.name; }), a: o2.indexOf(p), expl: esc(p.note), req: 'XIII.6' });
        });
        var withEp = WOS.PARTIES.filter(function (p) { return /^(EPL|EKR|S&D|Renew)$/.test(p.ep); });
        shuffle(withEp).slice(0, 3).forEach(function (p) { var o = ['EPL', 'S&D', 'EKR', 'Renew']; items.push({ q: 'Do której grupy w Parlamencie Europejskim należą eurodeputowani: <b>' + esc(p.name) + '</b>?', html: true, opts: o, a: o.indexOf(p.ep), expl: '', req: 'XV.13' }); });
        return shuffle(items).slice(0, 12);
      };
      return runQuiz({ title: 'Partie i liderzy', back: '#/partie', items: build(), rebuild: build });
    }
    var tot = WOS.PARTIES.reduce(function (a, p) { return a + p.seats; }, 0) + 15;
    var oth = Object.keys(WOS.SEJM_OTHER).reduce(function (a, k) { return a + WOS.SEJM_OTHER[k]; }, 0);
    var h = head('Partie i liderzy', 'Ugrupowania reprezentowane w Sejmie X kadencji – stan na ' + esc(WOS.ASOF) + '. Liczby posłów wg api.sejm.gov.pl.', '#/cwicz');
    h += '<div class="row"><a class="btn primary" href="#/partie/quiz">' + ic('target') + 'Quiz: partie i liderzy</a><a class="btn" href="#/pkt/XIII.6">Notatka XIII.6</a></div>';
    h += '<section class="card"><h2>Sejm – 460 posłów</h2><div class="seatbar" role="img" aria-label="Podział miejsc w Sejmie">' + WOS.PARTIES.map(function (p) { return '<i style="flex:' + p.seats + ';background:' + p.color + '" title="' + esc(p.short) + ': ' + p.seats + '"></i>'; }).join('') + '<i style="flex:' + oth + ';background:var(--line2)" title="pozostali: ' + oth + '"></i></div><p class="muted small">Większość ustawowa: 231. Pozostali: ' + Object.keys(WOS.SEJM_OTHER).map(function (k) { return esc(k) + ' – ' + WOS.SEJM_OTHER[k]; }).join(', ') + '.</p></section>';
    h += '<section class="parties">' + WOS.PARTIES.map(function (p) {
      return '<div class="card party"><div class="phead2"><span class="plogo" style="background:' + p.color + '">' + esc(p.short) + '</span><div><b>' + esc(p.name) + '</b><small>' + p.seats + ' posłów</small></div></div><dl><dt>Lider</dt><dd>' + esc(p.leader) + '</dd><dt>Profil</dt><dd>' + esc(p.ideo) + '</dd><dt>Grupa w PE</dt><dd>' + esc(p.ep) + '</dd></dl><p class="muted small">' + esc(p.note) + '</p></div>';
    }).join('') + '</section>';
    main.innerHTML = h; void tot;
  };

  /* ============================================================
     DOKTRYNY
     ============================================================ */
  V.doktryny = function (mode) {
    if (mode === 'quiz') {
      var build = function () {
        // cztery odpowiedzi: właściwa + trzy losowe z pozostałych kierunków
        var four = function (d) { var o = shuffle([d].concat(shuffle(WOS.DOCTRINES.filter(function (x) { return x !== d; })).slice(0, 3))); return { opts: o, a: o.indexOf(d) }; };
        var items = shuffle(WOS.POSTULATES).slice(0, 10).map(function (p) { var f = four(p[1]); return { q: 'Który kierunek myśli politycznej wyraża ten postulat?<span class="defq">„' + esc(p[0]) + '”</span>', html: true, opts: f.opts, a: f.a, expl: '<b>' + p[1] + '</b>: ' + esc(WOS.DOCTRINE_DESC[p[1]]), req: WOS.DOCTRINE_REQ[p[1]], counter: 'doctrines' }; });
        var thinkers = [['Edmund Burke', 'konserwatyzm'], ['John Locke', 'liberalizm'], ['Adam Smith', 'liberalizm'], ['Roman Dmowski', 'nacjonalizm'], ['Karol Marks', 'komunizm'], ['Włodzimierz Lenin', 'komunizm'], ['Eduard Bernstein', 'socjaldemokracja'], ['Willy Brandt', 'socjaldemokracja'], ['Ignacy Daszyński', 'socjaldemokracja'], ['Michaił Bakunin', 'anarchizm'], ['Piotr Kropotkin', 'anarchizm'], ['Edward Abramowski', 'anarchizm'], ['Benito Mussolini', 'faszyzm'], ['Giovanni Gentile', 'faszyzm'], ['Adolf Hitler', 'nazizm'], ['Alfred Rosenberg', 'nazizm'], ['Wojciech Korfanty', 'chadecja'], ['Konrad Adenauer', 'chadecja'], ['John Stuart Mill', 'liberalizm'], ['Stańczycy krakowscy', 'konserwatyzm']];
        shuffle(thinkers).slice(0, 4).forEach(function (t) { var f = four(t[1]); items.push({ q: 'Z którym kierunkiem myśli politycznej łączysz: <b>' + esc(t[0]) + '</b>?', html: true, opts: f.opts, a: f.a, expl: '<b>' + t[1] + '</b>: ' + esc(WOS.DOCTRINE_DESC[t[1]]), req: WOS.DOCTRINE_REQ[t[1]], counter: 'doctrines' }); });
        return shuffle(items);
      };
      return runQuiz({ title: 'Doktryny polityczne', back: '#/doktryny', items: build(), rebuild: build });
    }
    var h = head('Doktryny polityczne', 'Kierunki myśli politycznej z podstawy (VIII.3) oraz ideologie totalitarne i radykalne (VIII.4–VIII.6). Na maturze rozpoznajesz je po postulatach, twórcach i kontekście historycznym.', '#/cwicz');
    h += '<div class="row"><a class="btn primary" href="#/doktryny/quiz">' + ic('target') + 'Quiz: rozpoznaj doktrynę</a><a class="btn" href="#/pkt/VIII.3">Pełna notatka VIII.3</a></div>';
    h += '<section class="doctrines">' + WOS.DOCTRINES.map(function (d) {
      return '<div class="card doct"><h2>' + d + '</h2><p>' + esc(WOS.DOCTRINE_DESC[d]) + '</p><ul>' + WOS.POSTULATES.filter(function (p) { return p[1] === d; }).slice(0, 3).map(function (p) { return '<li>„' + esc(p[0]) + '”</li>'; }).join('') + '</ul></div>';
    }).join('') + '</section>';
    main.innerHTML = h;
  };

  /* ============================================================
     DANE I WYKRESY
     ============================================================ */
  function chartHTML(c, compact) {
    var h = '<div class="chart ' + c.type + (compact ? ' compact' : '') + '" role="img" aria-label="' + esc(c.title) + '">';
    if (c.type === 'hbar') {
      var max = Math.max.apply(null, c.data.map(function (d) { return d[1]; }));
      h += c.data.map(function (d) { return '<div class="hrow" title="' + esc(d[0] + ': ' + U.fmt(d[1]) + ' ' + c.unit + (d[2] ? ' (' + d[2] + ')' : '')) + '"><span class="hl">' + esc(d[0]) + '</span><span class="ht"><i style="width:' + (100 * d[1] / max) + '%"></i></span><span class="hv">' + U.fmt(d[1]) + (c.unit === '%' ? '%' : '') + (d[2] && !compact ? '<small>' + esc(d[2]) + '</small>' : '') + '</span></div>'; }).join('');
    } else if (c.type === 'vbar') {
      var mx = Math.max.apply(null, c.data.map(function (d) { return d[1]; }));
      h += '<div class="vwrap">' + c.data.map(function (d) { return '<div class="vcol" title="' + esc(d[0] + ': ' + U.fmt(d[1]) + ' ' + c.unit) + '"><span class="vv">' + U.fmt(d[1], 0) + '</span><span class="vt"><i style="height:' + (100 * d[1] / mx) + '%"></i></span><span class="vl">' + esc(d[0]) + '</span></div>'; }).join('') + '</div>';
    } else if (c.type === 'stack') {
      h += '<div class="legend"><span><i class="s1"></i>ufa</span><span><i class="s2"></i>nie ufa</span><span><i class="s3"></i>trudno powiedzieć</span></div>' + c.data.map(function (d) { var tp = 100 - d[1] - d[2]; return '<div class="hrow" title="' + esc(d[0] + ': ufa ' + d[1] + '%, nie ufa ' + d[2] + '%, trudno powiedzieć ' + tp + '%') + '"><span class="hl">' + esc(d[0]) + '</span><span class="st"><i class="s1" style="width:' + d[1] + '%">' + d[1] + '</i><i class="s3" style="width:' + tp + '%"></i><i class="s2" style="width:' + d[2] + '%">' + d[2] + '</i></span></div>'; }).join('');
    } else if (c.type === 'pair') {
      var m2 = Math.max.apply(null, c.data.map(function (d) { return Math.max(d[1], d[2]); }));
      h += '<div class="legend"><span><i class="s4"></i>' + esc(c.labels[0]) + '</span><span><i class="s1"></i>' + esc(c.labels[1]) + '</span></div>' + c.data.map(function (d) { return '<div class="hrow pair" title="' + esc(d[0] + ': ' + c.labels[0] + ' ' + U.fmt(d[1]) + ', ' + c.labels[1] + ' ' + U.fmt(d[2]) + ' ' + c.unit) + '"><span class="hl">' + esc(d[0]) + '</span><span class="ht2"><span class="ht"><i class="s4" style="width:' + (100 * d[1] / m2) + '%"></i></span><span class="ht"><i style="width:' + (100 * d[2] / m2) + '%"></i></span></span><span class="hv">' + U.fmt(d[1], 0) + '<br>' + U.fmt(d[2], 0) + '</span></div>'; }).join('');
    }
    return h + '</div>';
  }
  function tableHTML(c) {
    var hdr = c.type === 'stack' ? ['', 'ufa', 'nie ufa'] : c.type === 'pair' ? [''].concat(c.labels) : ['', c.unit || 'wartość'];
    return '<div class="tblwrap"><table class="tbl"><thead><tr>' + hdr.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + c.data.map(function (d) { return '<tr>' + d.map(function (x) { return '<td>' + esc(typeof x === 'number' ? U.fmt(x) : x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function chartQ(c, q) {
    var order = shuffle(q[1].map(function (_, i) { return i; }));
    return { key: 'c:' + c.id + ':' + c.qs.indexOf(q), q: q[0], opts: order.map(function (i) { return q[1][i]; }), a: order.indexOf(q[2]), expl: q[3] ? esc(q[3]) + ' <i>Źródło: ' + esc(c.src) + '</i>' : '<i>Źródło: ' + esc(c.src) + '</i>', req: c.req, chart: '<p class="chtitle">' + esc(c.title) + '</p>' + chartHTML(c, true), counter: 'charts' };
  }
  V.dane = function () {
    var h = head('Dane i wykresy', 'Na maturze analizujesz dane: wyniki wyborów, sondaże, statystyki GUS. Do każdego wykresu są pytania.', '#/cwicz');
    h += '<div class="row"><button class="btn primary" id="mix">' + ic('target') + 'Mieszany quiz z wykresów</button></div>';
    h += '<section class="chartlist">' + WOS.CHARTS.map(function (c) { return '<a class="card chartcard" href="#/wykres/' + c.id + '"><b>' + esc(c.title) + '</b><small>' + esc(c.src) + ' · ' + c.qs.length + ' pytań</small>' + chartHTML({ type: c.type, data: c.data.slice(0, 4), unit: c.unit, labels: c.labels, title: c.title }, true) + '</a>'; }).join('') + '</section>';
    main.innerHTML = h;
    $('#mix').onclick = function () { var b = function () { var it = []; WOS.CHARTS.forEach(function (c) { it.push(chartQ(c, pick(c.qs))); }); return shuffle(it).slice(0, 10); }; runQuiz({ title: 'Quiz z wykresów', back: '#/dane', items: b(), rebuild: b }); };
  };
  V.wykres = function (id) {
    var c = WOS.CHARTS.filter(function (x) { return x.id === id; })[0]; if (!c) return go('#/dane');
    var h = head(esc(c.title), 'Źródło: ' + esc(c.src) + ' · punkt podstawy <a href="#/pkt/' + c.req + '">' + reqLabel(c.req) + '</a>', '#/dane');
    h += '<section class="card"><div class="row"><button class="btn ghost" id="tog">' + ic('list') + 'Pokaż tabelę</button></div><div id="cv">' + chartHTML(c) + '</div>' + (c.note ? '<p class="muted small">' + esc(c.note) + '</p>' : '') + '</section>';
    h += '<div class="actions"><button class="btn primary block" id="qs">' + ic('target') + 'Odpowiedz na pytania (' + c.qs.length + ')</button></div>';
    main.innerHTML = h;
    var tbl = false;
    $('#tog').onclick = function () { tbl = !tbl; $('#cv').innerHTML = tbl ? tableHTML(c) : chartHTML(c); this.innerHTML = ic(tbl ? 'chart' : 'list') + (tbl ? 'Pokaż wykres' : 'Pokaż tabelę'); };
    $('#qs').onclick = function () { var b = function () { return shuffle(c.qs).map(function (q) { return chartQ(c, q); }); }; runQuiz({ title: c.title, back: '#/wykres/' + id, items: b(), rebuild: b }); };
  };

  /* ============================================================
     MANDATY – D'Hondt i Sainte-Laguë
     ============================================================ */
  function allocate(parties, seats, method, threshold) {
    var total = parties.reduce(function (a, p) { return a + (+p.v || 0); }, 0);
    var q = [];
    parties.forEach(function (p, i) {
      p.pass = total > 0 && (+p.v || 0) / total * 100 >= threshold;
      p.q = []; p.s = 0;
      for (var k = 0; k < seats; k++) { var d = method === 'sl' ? 2 * k + 1 : k + 1; var val = (+p.v || 0) / d; p.q.push(val); if (p.pass) q.push({ i: i, k: k, v: val }); }
    });
    q.sort(function (a, b) { return b.v - a.v || a.i - b.i; });
    var win = {}; q.slice(0, seats).forEach(function (x) { parties[x.i].s++; win[x.i + ':' + x.k] = 1; });
    return { total: total, win: win, cut: q[seats - 1] ? q[seats - 1].v : 0, tie: q[seats] && q[seats - 1] && q[seats].v === q[seats - 1].v };
  }
  V.mandaty = function () {
    var st = { seats: 8, thr: 5, method: 'dh', parties: [{ n: 'Komitet A', v: 42000 }, { n: 'Komitet B', v: 31000 }, { n: 'Komitet C', v: 15000 }, { n: 'Komitet D', v: 8000 }, { n: 'Komitet E', v: 4000 }] };
    var h = head('Mandaty: metoda D’Hondta', 'Wpisz głosy i liczbę mandatów w okręgu. Głosy dzielimy przez kolejne dzielniki – mandaty dostają największe ilorazy. Komitety poniżej progu nie biorą udziału w podziale.', '#/cwicz');
    h += '<section class="card calc"><div class="calcset"><label>Mandaty w okręgu <input type="number" id="seats" min="1" max="20" value="8"></label><label>Próg (%) <input type="number" id="thr" min="0" max="20" step="0.5" value="5"></label><label>Metoda <select id="meth"><option value="dh">D’Hondta (1, 2, 3…)</option><option value="sl">Sainte-Laguë (1, 3, 5…)</option></select></label></div><div id="rows"></div><div class="row"><button class="btn ghost" id="add">' + ic('plus') + 'Dodaj komitet</button></div><div id="out"></div></section>';
    h += '<section class="card"><h2>' + ic('target') + ' Zadanie</h2><p>Policz samodzielnie podział mandatów w losowym okręgu. Za poprawne rozwiązanie: +30 XP.</p><div id="task"></div><button class="btn primary" id="newTask">' + ic('swap') + 'Nowe zadanie</button></section>';
    h += '<section class="card note"><h2>Dlaczego to ważne?</h2><p>W wyborach do Sejmu mandaty w każdym z <b>41 okręgów</b> dzieli się metodą <b>D’Hondta</b>, która <b>premiuje duże komitety</b>. Metoda <b>Sainte-Laguë</b> jest bardziej proporcjonalna (sprzyja mniejszym). Próg: <b>5%</b> dla partii i <b>8%</b> dla koalicji – liczony w skali kraju.</p></section>';
    main.innerHTML = h;
    function rows() {
      $('#rows').innerHTML = '<div class="prow head"><span>Komitet</span><span>Głosy</span><span></span></div>' + st.parties.map(function (p, i) { return '<div class="prow"><input aria-label="Nazwa komitetu" data-i="' + i + '" data-f="n" value="' + esc(p.n) + '"><input aria-label="Liczba głosów" type="number" min="0" data-i="' + i + '" data-f="v" value="' + p.v + '"><button class="iconbtn" data-del="' + i + '" aria-label="Usuń komitet">' + ic('minus') + '</button></div>'; }).join('');
      $$('#rows input').forEach(function (inp) { inp.oninput = function () { st.parties[+inp.getAttribute('data-i')][inp.getAttribute('data-f')] = inp.getAttribute('data-f') === 'v' ? +inp.value : inp.value; calc(); }; });
      $$('#rows [data-del]').forEach(function (b) { b.onclick = function () { if (st.parties.length > 2) { st.parties.splice(+b.getAttribute('data-del'), 1); rows(); calc(); } }; });
    }
    function calc() {
      var P = st.parties.map(function (p) { return { n: p.n, v: p.v }; }), r = allocate(P, st.seats, st.method, st.thr), cols = Math.min(st.seats, 8);
      var dv = []; for (var k = 0; k < cols; k++) dv.push(st.method === 'sl' ? 2 * k + 1 : k + 1);
      var h = '<div class="tblwrap"><table class="tbl dh"><thead><tr><th>Komitet</th><th>%</th>' + dv.map(function (d) { return '<th>÷' + d + '</th>'; }).join('') + '<th>Mandaty</th></tr></thead><tbody>' + P.map(function (p, i) {
        return '<tr class="' + (p.pass ? '' : 'out') + '"><td>' + esc(p.n) + (p.pass ? '' : ' <small>(pod progiem)</small>') + '</td><td>' + (r.total ? U.fmt(100 * p.v / r.total, 1) : 0) + '</td>' + p.q.slice(0, cols).map(function (v, k) { return '<td class="' + (r.win[i + ':' + k] ? 'win' : '') + '">' + U.fmt(v, 0) + '</td>'; }).join('') + '<td><b>' + p.s + '</b></td></tr>';
      }).join('') + '</tbody></table></div>';
      h += '<div class="seatbar big">' + P.filter(function (p) { return p.s; }).map(function (p, i) { return '<i style="flex:' + p.s + '" class="c' + (i % 6) + '" title="' + esc(p.n) + ': ' + p.s + '">' + esc(p.n.split(' ').pop()) + ' ' + p.s + '</i>'; }).join('') + '</div>' + (r.tie ? '<p class="mid small">Uwaga: remis ilorazów na granicy – w praktyce rozstrzyga większa liczba głosów (a dalej losowanie).</p>' : '') + '<p class="muted small">Najmniejszy zwycięski iloraz: ' + U.fmt(r.cut, 0) + '. Zielone pola – ilorazy, które dały mandat.</p>';
      $('#out').innerHTML = h;
    }
    $('#seats').oninput = function () { st.seats = Math.max(1, Math.min(20, +this.value || 1)); calc(); };
    $('#thr').oninput = function () { st.thr = +this.value || 0; calc(); };
    $('#meth').onchange = function () { st.method = this.value; calc(); };
    $('#add').onclick = function () { if (st.parties.length < 8) { st.parties.push({ n: 'Komitet ' + 'ABCDEFGH'[st.parties.length], v: 5000 }); rows(); calc(); } };
    rows(); calc();
    function newTask() {
      var seats = 5 + Math.floor(Math.random() * 4), P = ['A', 'B', 'C', 'D'].map(function (n) { return { n: 'Komitet ' + n, v: (2 + Math.floor(Math.random() * 40)) * 1000 }; });
      P[0].v += 20000;
      var r = allocate(P.map(function (p) { return { n: p.n, v: p.v }; }), seats, 'dh', 0), sol = P.map(function (p) { return { n: p.n, v: p.v }; }); allocate(sol, seats, 'dh', 0);
      if (r.tie) return newTask();
      $('#task').innerHTML = '<p>Okręg: <b>' + seats + ' mandatów</b>, metoda D’Hondta, bez progu.</p><div class="tasktbl">' + P.map(function (p, i) { return '<label><span>' + esc(p.n) + ' – ' + U.fmt(p.v) + ' głosów</span><input type="number" min="0" max="' + seats + '" data-i="' + i + '" aria-label="Mandaty dla ' + esc(p.n) + '"></label>'; }).join('') + '</div><button class="btn primary" id="chk">Sprawdź</button><div id="tres"></div>';
      $('#chk').onclick = function () {
        var ok = true; $$('#task input').forEach(function (inp) { var i = +inp.getAttribute('data-i'), good = sol[i].s === +inp.value; inp.classList.toggle('good', good); inp.classList.toggle('badi', !good); if (!good) ok = false; });
        if (ok) { S.cnt.dhondt++; G.save(); var r2 = this.getBoundingClientRect(); G.addXP(30, r2.left + r2.width / 2, r2.top); G.sfx('ok'); G.checkBadges(); $('#tres').innerHTML = '<div class="fb ok"><b>Bezbłędnie!</b></div>'; this.disabled = true; }
        else { G.sfx('bad'); $('#tres').innerHTML = '<div class="fb bad"><b>Jeszcze nie.</b><p>Poprawnie: ' + sol.map(function (p) { return esc(p.n) + ' – ' + p.s; }).join(', ') + '. Wpisz te dane do kalkulatora powyżej, by zobaczyć ilorazy.</p></div>'; }
      };
    }
    $('#newTask').onclick = newTask; newTask();
  };

  /* ============================================================
     KWORUM I WIĘKSZOŚCI
     ============================================================ */
  V.wiekszosci = function () {
    var SCEN = [
      { what: 'uchwalenie ustawy przez Sejm', need: 'zwykła', quorum: 230, size: 460 },
      { what: 'wotum zaufania dla nowego rządu', need: 'bezwzględna', quorum: 230, size: 460 },
      { what: 'odrzucenie weta prezydenta', need: '3/5', quorum: 230, size: 460 },
      { what: 'uchwalenie zmiany Konstytucji przez Sejm', need: '2/3', quorum: 230, size: 460 },
      { what: 'konstruktywne wotum nieufności', need: 'ustawowa', quorum: 0, size: 460 },
      { what: 'odrzucenie poprawek Senatu', need: 'bezwzględna', quorum: 230, size: 460 },
      { what: 'skrócenie kadencji Sejmu przez Sejm (2/3 ustawowej liczby posłów)', need: '2/3u', quorum: 0, size: 460 }
    ];
    var k = 0, good = 0, N = 8, cur;
    var h = head('Kworum i większości', 'Policz, czy uchwała przeszła. Pamiętaj o kworum (Sejm: 230) i rodzaju większości.', '#/cwicz');
    h += '<section class="card note"><ul class="checks"><li><b>zwykła</b> – za &gt; przeciw</li><li><b>bezwzględna</b> – za &gt; przeciw + wstrzymujący się</li><li><b>3/5, 2/3</b> – liczone od głosujących</li><li><b>ustawowa</b> – co najmniej 231 głosów za (od 460)</li></ul></section><div class="qbar"><div class="qprog"></div></div><div id="stage"></div>';
    main.innerHTML = h;
    function show() {
      if (k >= N) { $('#stage').innerHTML = '<section class="card result"><h2>' + good + '/' + N + '</h2><div class="row center"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/cwicz">Ćwiczenia</a></div></section>'; $('#again').onclick = V.wiekszosci; if (good >= 7) G.confetti(); return; }
      $('.qprog').innerHTML = bar(k, N) + '<span>' + (k + 1) + '/' + N + '</span>';
      var sc = pick(SCEN), present = 200 + Math.floor(Math.random() * 261), za = Math.floor(present * (0.35 + Math.random() * 0.45)), rest = present - za, przeciw = Math.floor(rest * Math.random()), wstrz = rest - przeciw;
      if (Math.random() < .12) { present = 180 + Math.floor(Math.random() * 49); za = Math.floor(present * .6); przeciw = Math.floor((present - za) * .7); wstrz = present - za - przeciw; }
      var quorumOk = present >= sc.quorum, pass, why;
      if (sc.need === 'zwykła') { pass = za > przeciw; why = za + ' za ' + (pass ? '>' : '≤') + ' ' + przeciw + ' przeciw'; }
      else if (sc.need === 'bezwzględna') { pass = za > przeciw + wstrz; why = za + ' za ' + (pass ? '>' : '≤') + ' ' + (przeciw + wstrz) + ' (przeciw + wstrzymujący się)'; }
      else if (sc.need === '3/5') { pass = za >= Math.ceil(3 / 5 * present); why = 'potrzeba co najmniej 3/5 z ' + present + ' głosujących = ' + Math.ceil(3 / 5 * present) + '; za: ' + za; }
      else if (sc.need === '2/3') { pass = za >= Math.ceil(2 / 3 * present); why = 'potrzeba co najmniej 2/3 z ' + present + ' głosujących = ' + Math.ceil(2 / 3 * present) + '; za: ' + za; }
      else if (sc.need === '2/3u') { pass = za >= 307; why = 'potrzeba co najmniej 307 głosów (2/3 z 460); za: ' + za; }
      else { pass = za >= 231; why = 'potrzeba co najmniej 231 głosów za; za: ' + za; }
      if (!quorumOk) { pass = false; why = 'brak kworum: obecnych ' + present + ' < 230'; }
      cur = { pass: pass, why: why };
      $('#stage').innerHTML = '<div class="card qcard"><p class="kicker">' + esc(sc.what) + '</p><div class="votes"><div><b>' + present + '</b><small>głosujących</small></div><div class="za"><b>' + za + '</b><small>za</small></div><div class="pr"><b>' + przeciw + '</b><small>przeciw</small></div><div><b>' + wstrz + '</b><small>wstrzymało się</small></div></div><p class="qtext">Czy uchwała została przyjęta?</p></div><div class="opts two"><button class="opt" data-v="1"><kbd>1</kbd><span>Tak</span></button><button class="opt" data-v="0"><kbd>2</kbd><span>Nie</span></button></div><div id="fb"></div>';
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          var ans = b.getAttribute('data-v') === '1', ok = ans === cur.pass;
          $$('.opt').forEach(function (x) { x.disabled = true; if ((x.getAttribute('data-v') === '1') === cur.pass) x.classList.add('right'); });
          if (ok) { good++; S.cnt.majority++; G.save(); var r = b.getBoundingClientRect(); G.addXP(8, r.left + r.width / 2, r.top); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          G.recordAnswer('XI.15', ok);
          $('#fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><b>' + (cur.pass ? 'Przyjęta' : 'Nieprzyjęta') + '</b><p>' + esc(cur.why) + '</p></div><button class="btn primary block" id="nx">Dalej</button>';
          $('#nx').onclick = function () { k++; show(); };
        };
      });
    }
    show();
  };

  /* ============================================================
     KONSTYTUCJA
     ============================================================ */
  V.konstytucja = function (mode) {
    if (mode === 'artykuly') {
      var bA = function () { return shuffle(WOS.ARTICLES).slice(0, 10).map(function (a) { var opts = shuffle([a[0]].concat(shuffle(WOS.ARTICLES.filter(function (x) { return x !== a; })).slice(0, 3).map(function (x) { return x[0]; }))); return { q: 'Który artykuł Konstytucji RP?<span class="defq">' + esc(a[1]) + '</span>', html: true, opts: opts.map(function (n) { return 'art. ' + n; }), a: opts.indexOf(a[0]), expl: '', req: 'XI.9', counter: 'constitution' }; }); };
      return runQuiz({ title: 'Artykuły Konstytucji', back: '#/konstytucja', items: bA(), rebuild: bA });
    }
    if (mode === 'organy') {
      var bO = function () { return shuffle(WOS.COMPETENCES).slice(0, 12).map(function (c) { var opts = shuffle([c[1]].concat(shuffle(WOS.ORGANS.filter(function (x) { return x !== c[1]; })).slice(0, 3))); return { q: 'Który organ…<span class="defq">' + esc(c[0]) + '?</span>', html: true, opts: opts, a: opts.indexOf(c[1]), expl: '', req: 'XI.6', counter: 'constitution' }; }); };
      return runQuiz({ title: 'Kto ma tę kompetencję?', back: '#/konstytucja', items: bO(), rebuild: bO });
    }
    if (mode === 'proces') return orderGame({ title: 'Proces ustawodawczy', back: '#/konstytucja', items: WOS.LEGIS.map(function (s, i) { return { t: s, k: i }; }), hint: 'Ułóż etapy w kolejności (dotykaj od pierwszego).', req: 'XI.7', counter: 'constitution' });
    var h = head('Konstytucja RP', 'Ćwiczenia z ustawy zasadniczej z 2 kwietnia 1997 r.', '#/cwicz');
    h += '<section class="tiles">' + [['#/konstytucja/artykuly', 'book', 'Który artykuł?', WOS.ARTICLES.length + ' kluczowych artykułów', 225], ['#/konstytucja/organy', 'parl', 'Kto ma tę kompetencję?', 'Prezydent, Sejm, Senat, RM, TK…', 265], ['#/konstytucja/proces', 'order', 'Proces ustawodawczy', 'ułóż etapy', 160], ['#/wiekszosci', 'vote', 'Kworum i większości', 'czy uchwała przeszła?', 30]].map(tile).join('') + '</section>';
    h += '<h2 class="sec">Ściąga: najważniejsze artykuły</h2><section class="card"><div class="tblwrap"><table class="tbl"><tbody>' + WOS.ARTICLES.map(function (a) { return '<tr><td><b>art. ' + a[0] + '</b></td><td>' + esc(a[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    main.innerHTML = h;
  };

  /* gra w układanie kolejności (proces, oś czasu) */
  function orderGame(o) {
    var items = o.items, picked = [], start = Date.now();
    var h = head(esc(o.title), o.hint, o.back) + '<section class="card"><ol class="orderdone" id="done"></ol><div class="orderpool" id="pool"></div><div id="fb"></div></section>';
    main.innerHTML = h;
    var pool = shuffle(items);
    function draw() {
      $('#done').innerHTML = picked.map(function (p, i) { return '<li class="' + (p.ok ? 'okb' : 'badb') + '"><span>' + (i + 1) + '</span>' + esc(p.t) + (p.y ? ' <small>(' + p.y + ')</small>' : '') + '</li>'; }).join('');
      $('#pool').innerHTML = pool.map(function (p, i) { return '<button class="obtn" data-i="' + i + '">' + esc(p.t) + '</button>'; }).join('');
      $$('#pool .obtn').forEach(function (b) {
        b.onclick = function () {
          var p = pool[+b.getAttribute('data-i')];
          var expected = items.filter(function (x) { return picked.every(function (q) { return q.src !== x; }); }).sort(function (a, c) { return a.k - c.k; })[0];
          var ok = p.k === expected.k;
          if (!ok) { b.classList.add('shake'); G.sfx('bad'); setTimeout(function () { b.classList.remove('shake'); }, 400); picked.errs = (picked.errs || 0) + 1; return; }
          picked.push({ t: p.t, y: o.showYear ? p.y : null, ok: true, src: p });
          pool.splice(+b.getAttribute('data-i'), 1); G.sfx('ok', picked.length);
          draw();
          if (!pool.length) {
            var errs = picked.errs || 0, xp = Math.max(5, 30 - errs * 5);
            G.recordAnswer(o.req, errs === 0);
            if (errs === 0 && o.counter) { S.cnt[o.counter] = (S.cnt[o.counter] || 0) + items.length; G.save(); }
            G.addXP(xp); if (!errs) G.confetti(); G.checkBadges();
            $('#fb').innerHTML = '<div class="fb ' + (errs ? 'bad' : 'ok') + '"><b>' + (errs ? 'Ułożone – pomyłek: ' + errs : 'Bezbłędnie!') + '</b><p>+' + xp + ' XP · czas: ' + Math.round((Date.now() - start) / 1000) + ' s</p></div><div class="row"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="' + o.back + '">Wróć</a></div>';
            $('#again').onclick = function () { if (o.rebuild) o.items = o.rebuild(); orderGame(o); };
          }
        };
      });
    }
    draw();
  }
  V.os = function () {
    var build = function () { var ev = shuffle(WOS.TIMELINE), sel = [], years = {}; ev.forEach(function (e) { if (sel.length < 6 && !years[e[0]]) { years[e[0]] = 1; sel.push(e); } }); return sel.map(function (e) { return { t: e[1], y: e[0], k: e[0] }; }); };
    var o = { title: 'Oś czasu', back: '#/cwicz', hint: 'Dotykaj wydarzeń od najwcześniejszego do najpóźniejszego.', items: build(), rebuild: build, showYear: true, req: 'XV.10', counter: 'timeline' };
    orderGame(o);
  };

  /* ============================================================
     SYSTEMY POLITYCZNE
     ============================================================ */
  V.systemy = function (mode) {
    if (mode === 'quiz') {
      var b = function () { return shuffle(WOS.SYSTEM_TRAITS).slice(0, 12).map(function (t) { var opts = shuffle([t[1]].concat(shuffle(WOS.SYSTEMS.filter(function (x) { return x !== t[1]; })).slice(0, 3))); return { q: 'Do którego państwa (systemu) pasuje cecha?<span class="defq">' + esc(t[0]) + '</span>', html: true, opts: opts, a: opts.indexOf(t[1]), expl: '', req: ({ 'Wielka Brytania': 'XII.3', RFN: 'XII.3', USA: 'XII.4', Francja: 'XII.4', Szwajcaria: 'XII.5', Rosja: 'XII.5' })[t[1]], counter: 'systems' }; }); };
      return runQuiz({ title: 'Systemy polityczne', back: '#/systemy', items: b(), rebuild: b });
    }
    var rows = [
      ['System', 'parlamentarno-gabinetowy', 'kanclerski', 'prezydencki', 'półprezydencki', 'parlamentarno-komitetowy', 'superprezydencki'],
      ['Głowa państwa', 'monarcha', 'prezydent federalny (Zgromadzenie Federalne)', 'prezydent (kolegium elektorów, 4 lata)', 'prezydent (wybory powszechne, 5 lat)', 'Rada Federalna (7 osób)', 'prezydent (wybory, 6 lat)'],
      ['Szef rządu', 'premier – lider większości', 'kanclerz (Bundestag)', 'prezydent', 'premier (mianowany przez prezydenta)', 'Rada Federalna', 'premier zależny od prezydenta'],
      ['Odpowiedzialność rządu', 'przed Izbą Gmin', 'konstruktywne wotum nieufności', 'brak (tylko impeachment)', 'przed Zgromadzeniem Narodowym', 'brak w trakcie kadencji', 'praktycznie przed prezydentem'],
      ['Rozwiązanie parlamentu', 'tak (wniosek premiera)', 'ograniczone', 'nie', 'tak (prezydent)', 'nie', 'tak (Duma)'],
      ['Przykład', 'Wielka Brytania', 'RFN', 'USA', 'Francja', 'Szwajcaria', 'Rosja']
    ];
    var h = head('Systemy polityczne', 'Porównanie systemów z działu XII. Elementy systemu kanclerskiego, gabinetowego i półprezydenckiego występują w Polsce.', '#/cwicz');
    h += '<div class="row"><a class="btn primary" href="#/systemy/quiz">' + ic('target') + 'Quiz: dopasuj cechę</a><a class="btn" href="#/dzial/XII">Notatki XII</a></div>';
    h += '<section class="card"><div class="tblwrap"><table class="tbl cmp"><tbody>' + rows.map(function (r, i) { return '<tr>' + r.map(function (c, j) { return (j === 0 || i === 0 ? '<th>' : '<td>') + esc(c) + (j === 0 || i === 0 ? '</th>' : '</td>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div></section>';
    main.innerHTML = h;
  };

  /* ============================================================
     MOJE BŁĘDY
     ============================================================ */
  function mistakeItem(key) {
    var p = key.split(':'), x;
    if (p[0] === 'q') { x = WOS.QS.filter(function (q) { return q.id === p[1]; })[0]; return x && fromBank(x); }
    if (p[0] === 't') { x = WOS.TERMS.filter(function (t) { return t.id === p[1]; })[0]; return x && termQ(x, Math.random() < .3); }
    if (p[0] === 'c') { x = WOS.CHARTS.filter(function (c) { return c.id === p[1]; })[0]; return x && x.qs[+p[2]] && chartQ(x, x.qs[+p[2]]); }
    if (p[0] === 'p') { x = WOS.PEOPLE.filter(function (q) { return q.name === p.slice(1).join(':'); })[0]; return x && personQ(x, WOS.PEOPLE); }
    if (p[0] === 'z') return null;
    return null;
  }
  function mistakeKeys() {
    return Object.keys(S.mist).filter(function (k) {
      if (k.indexOf('z:') === 0) return false;
      if (mistakeItem(k)) return true;
      delete S.mist[k]; return false;
    });
  }
  V.bledy = function (go_) {
    var keys = mistakeKeys(); G.save();
    var build = function () { return shuffle(mistakeKeys()).slice(0, 15).map(mistakeItem).filter(Boolean); };
    if (go_ === 'start' && keys.length) return runQuiz({ title: 'Moje błędy', back: '#/bledy', items: build(), rebuild: build });
    var h = head('Moje błędy', 'Pytania, na które odpowiedziałeś źle, wracają tutaj. Pytanie znika z listy po <b>dwóch poprawnych odpowiedziach z rzędu</b>.', '#/cwicz');
    var zk = Object.keys(S.mist).filter(function (k) { return k.indexOf('z:') === 0 && (WOS.TASKS || []).some(function (z) { return 'z:' + z.id === k; }); });
    if (zk.length) h += '<h2 class="sec">Zadania sprawdzające do poprawy (' + zk.length + ')</h2><section class="reqlist" style="margin-bottom:20px">' + zk.map(function (k) { return taskRow(WOS.TASKS.filter(function (z) { return 'z:' + z.id === k; })[0]); }).join('') + '</section>';
    if (!keys.length) {
      h += '<section class="card empty"><span class="bigic">' + ic('check') + '</span><h2>Brak błędów do poprawienia</h2><p class="muted">Gdy pomylisz się w quizie, pytanie trafi tutaj.</p><div class="row center"><a class="btn primary" href="#/quiz">Quiz z działów</a></div></section>';
      main.innerHTML = h; return;
    }
    var bySec = {}; keys.forEach(function (k) { var it = mistakeItem(k), s = it && it.req && WOS.REQ[it.req] ? WOS.REQ[it.req].sec : '–'; bySec[s] = (bySec[s] || 0) + 1; });
    h += '<section class="card flashhub"><div class="nums"><div><b>' + keys.length + '</b><small>do poprawienia</small></div><div><b>' + keys.filter(function (k) { return S.mist[k].s === 1; }).length + '</b><small>już raz dobrze</small></div><div><b>' + (S.cnt.fixed || 0) + '</b><small>poprawione</small></div></div>' +
      '<div class="row center"><a class="btn primary" href="#/bledy/start">' + ic('play') + 'Popraw błędy (' + Math.min(15, keys.length) + ')</a></div></section>';
    h += '<h2 class="sec">Według działów</h2><section class="chips">' + WOS.SECS.filter(function (s) { return bySec[s.id]; }).map(function (s) { return '<a class="chip" href="#/dzial/' + s.id + '">' + s.id + '. ' + esc(s.title) + ' <span class="badge-n">' + bySec[s.id] + '</span></a>'; }).join('') + '</section>';
    main.innerHTML = h;
  };

  /* ============================================================
     WYSZUKIWARKA
     ============================================================ */
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l'); }
  function plain(s) { return String(s).replace(/^\s*(## |! |> |- |\d+\. |\|)/gm, '').replace(/\*+/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim(); }
  var IDX = null;
  function buildIdx() {
    IDX = [];
    Object.keys(WOS.REQ).forEach(function (k) { var r = WOS.REQ[k]; IDX.push({ k: 'Notatka', t: reqLabel(k) + ' – ' + r.text, b: plain(r.notes), h: '#/pkt/' + k, ic: 'book' }); });
    WOS.TERMS.forEach(function (t) { IDX.push({ k: 'Pojęcie', t: t.term, b: t.def, h: '#/pkt/' + t.req + '/pojecia', ic: 'cards' }); });
    WOS.PEOPLE.forEach(function (p) { IDX.push({ k: 'Osoba', t: p.short, b: p.desc, h: p.req ? '#/pkt/' + p.req : '#/osoby', ic: 'user' }); });
    WOS.ARTICLES.forEach(function (a) { IDX.push({ k: 'Konstytucja', t: 'art. ' + a[0], b: a[1], h: '#/konstytucja', ic: 'scale' }); });
    WOS.PARTIES.forEach(function (p) { IDX.push({ k: 'Partia', t: p.name, b: 'lider: ' + p.leader + '; ' + p.ideo + '; ' + p.note, h: '#/partie', ic: 'vote' }); });
    WOS.CHARTS.forEach(function (c) { IDX.push({ k: 'Wykres', t: c.title, b: c.src + (c.note ? '; ' + c.note : ''), h: '#/wykres/' + c.id, ic: 'chart' }); });
    (WOS.TASKS || []).forEach(function (z) { IDX.push({ k: 'Zadanie', t: z.title, b: plain(z.src || ''), h: '#/zadania/' + z.id, ic: 'list' }); });
    IDX.forEach(function (x) { x.nt = norm(x.t); x.nb = norm(x.b); });
  }
  function snippet(text, ntext, q) {
    var i = ntext.indexOf(q); if (i < 0) return esc(text.slice(0, 140)) + (text.length > 140 ? '…' : '');
    var a = Math.max(0, i - 60), b = Math.min(text.length, i + q.length + 80);
    return (a ? '…' : '') + esc(text.slice(a, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length, b)) + (b < text.length ? '…' : '');
  }
  V.szukaj = function (q0) {
    if (!IDX) buildIdx();
    var h = head('Szukaj', 'Notatki, pojęcia, osoby, artykuły Konstytucji, partie i wykresy – w jednym miejscu. Polskie znaki są opcjonalne.');
    h += '<div class="filters one"><input type="search" id="q" placeholder="np. wotum nieufności, Locke, art. 10…" aria-label="Szukaj" value="' + esc(q0 || '') + '" autocomplete="off"></div><div class="chips" id="kinds"></div><section class="results" id="res"></section>';
    main.innerHTML = h;
    var kind = '';
    function draw() {
      var raw = $('#q').value.trim(), q = norm(raw);
      if (q.length < 2) { $('#res').innerHTML = '<p class="muted">Wpisz co najmniej 2 znaki.</p>'; $('#kinds').innerHTML = ''; return; }
      var words = q.split(/\s+/);
      var hits = IDX.filter(function (x) { return words.every(function (w) { return x.nt.indexOf(w) >= 0 || x.nb.indexOf(w) >= 0; }); });
      hits.forEach(function (x) { x.sc = (x.nt.indexOf(q) === 0 ? 0 : x.nt.indexOf(q) > 0 ? 1 : x.nt.indexOf(words[0]) >= 0 ? 2 : 3) + (x.k === 'Pojęcie' ? -.5 : 0); });
      hits.sort(function (a, b) { return a.sc - b.sc; });
      var counts = {}; hits.forEach(function (x) { counts[x.k] = (counts[x.k] || 0) + 1; });
      $('#kinds').innerHTML = '<button class="chip' + (!kind ? ' on' : '') + '" data-k="">Wszystko <span class="badge-n">' + hits.length + '</span></button>' + Object.keys(counts).map(function (k) { return '<button class="chip' + (kind === k ? ' on' : '') + '" data-k="' + k + '">' + k + ' <span class="badge-n">' + counts[k] + '</span></button>'; }).join('');
      $$('#kinds .chip').forEach(function (b) { b.onclick = function () { kind = b.getAttribute('data-k'); draw(); }; });
      var list = hits.filter(function (x) { return !kind || x.k === kind; }).slice(0, 80);
      $('#res').innerHTML = list.map(function (x) {
        return '<a class="reqrow" href="' + x.h + '"><span class="pic" style="--h:' + ({ Notatka: 225, 'Pojęcie': 265, Osoba: 15, Konstytucja: 45, Partia: 340, Wykres: 190, Zadanie: 140 }[x.k]) + '">' + ic(x.ic) + '</span><span class="rtxt"><b>' + snippet(x.t, x.nt, words[0]) + '</b><small><span class="tag info">' + x.k + '</span>' + snippet(x.b, x.nb, words[0]) + '</small></span></a>';
      }).join('') || '<p class="muted">Brak wyników.</p>';
    }
    var t; $('#q').oninput = function () { clearTimeout(t); t = setTimeout(draw, 120); };
    draw(); $('#q').focus();
  };

  /* ============================================================
     WYDRUK NOTATEK Z DZIAŁU
     ============================================================ */
  V.druk = function (id) {
    var secs = id === 'all' ? WOS.SECS : WOS.SECS.filter(function (s) { return s.id === id; });
    if (!secs.length) return go('#/podstawa');
    var h = '<div class="noprint">' + head('Wydruk notatek', 'Podgląd wydruku: ' + (id === 'all' ? 'cała podstawa (' + Object.keys(WOS.REQ).length + ' punktów – ok. 100 stron)' : 'dział ' + id) + '. W oknie drukowania możesz wybrać „Zapisz jako PDF”.', id === 'all' ? '#/podstawa' : '#/dzial/' + id) +
      '<div class="row"><button class="btn primary" id="pr">' + ic('print') + 'Drukuj / zapisz PDF</button><label class="sw"><input type="checkbox" id="wt" checked> z pojęciami</label></div></div>';
    h += '<div class="printdoc">' + secs.map(function (s) {
      return '<section class="psec"><h1>' + s.id + '. ' + esc(s.title) + '</h1>' + s.reqs.map(function (r) {
        var R = WOS.REQ[r], terms = WOS.TERMS.filter(function (t) { return t.req === r; });
        return '<article class="preq"><h2><span class="rid">' + reqLabel(r) + '</span> ' + esc(R.text) + '</h2><div class="notes">' + U.md(R.notes) + '</div>' + (terms.length ? '<div class="pterms"><h3>Pojęcia</h3><dl>' + terms.map(function (t) { return '<dt>' + esc(t.term) + '</dt><dd>' + esc(t.def) + '</dd>'; }).join('') + '</dl></div>' : '') + '</article>';
      }).join('') + '</section>';
    }).join('') + '<p class="pfoot">WOS – rozszerzenie · notatki pomocnicze · dane: ' + esc(WOS.ASOF) + '</p></div>';
    main.innerHTML = h;
    $('#pr').onclick = function () { window.print(); };
    $('#wt').onchange = function () { document.body.classList.toggle('noterms', !this.checked); };
    cleanup = function () { document.body.classList.remove('noterms'); };
  };

  /* ============================================================
     LICZNIK DO MATURY
     ============================================================ */
  function maturaCard() {
    var d = new Date(WOS.MATURA), now = new Date(), left = Math.ceil((d - now) / 86400000);
    if (!(left > 0)) return '';
    var reqs = Object.keys(WOS.REQ), none = reqs.filter(function (r) { return !G.stars(r); }).length, low = reqs.filter(function (r) { return G.stars(r) < 2; }).length;
    var weeks = Math.max(1, Math.floor(left / 7)), per = Math.ceil(low / weeks);
    return '<section class="card matura"><div class="mleft"><b>' + left + '</b><span>' + (left === 1 ? 'dzień' : 'dni') + '<br>do matury</span></div><div class="mright"><p class="kicker">WOS rozszerzony · ' + d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }) + ', godz. ' + d.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }) + '</p>' +
      '<p>' + (low ? 'Do opanowania (★★) zostało <b>' + low + '</b> z ' + reqs.length + ' punktów podstawy' + (none ? ', w tym <b>' + none + '</b> jeszcze nieruszonych' : '') + '. Plan: <b>' + per + ' ' + (per === 1 ? 'punkt' : per < 5 ? 'punkty' : 'punktów') + ' tygodniowo</b>.' : 'Wszystkie punkty podstawy mają co najmniej ★★ – teraz powtórki i zadania sprawdzające!') + '</p>' +
      bar(reqs.length - low, reqs.length) + '</div></section>';
  }

  /* ============================================================
     TRYB RZUTNIKA (praca z klasą)
     ============================================================ */
  V.rzutnik = function () {
    var h = head('Tryb rzutnika', 'Pytania na duży ekran do powtórki z klasą: duża czcionka, odpowiedź odsłaniasz kliknięciem. Wyniki nie są zapisywane.', '#/cwicz');
    h += '<section class="card"><h2>Działy</h2><section class="chips">' + WOS.SECS.map(function (s) { return '<label class="chip"><input type="checkbox" value="' + s.id + '"><span>' + s.id + '. ' + esc(s.title) + '</span></label>'; }).join('') + '</section>' +
      '<div class="form"><label>Liczba pytań <select id="pn"><option>10</option><option selected>15</option><option>20</option><option>30</option></select></label><label>Rodzaj <select id="pk"><option value="mix">pytania i pojęcia</option><option value="q">tylko pytania</option><option value="t">tylko pojęcia</option>' + ((WOS.TASKS || []).length ? '' : '') + '</select></label></div>' +
      '<div class="actions" style="margin-top:16px"><button class="btn primary block" id="go">' + ic('play') + 'Start na pełnym ekranie</button></div><p class="muted small">Sterowanie: <kbd>spacja</kbd> – pokaż odpowiedź, <kbd>→</kbd> / <kbd>←</kbd> – następne / poprzednie, <kbd>Esc</kbd> – koniec.</p></section>';
    main.innerHTML = h;
    $('#go').onclick = function () {
      var secs = $$('.chips input').filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
      if (!secs.length) secs = WOS.SECS.map(function (s) { return s.id; });
      var set = {}; WOS.SECS.forEach(function (s) { if (secs.indexOf(s.id) >= 0) s.reqs.forEach(function (r) { set[r] = 1; }); });
      var n = +$('#pn').value, kind = $('#pk').value;
      var qs = kind === 't' ? [] : shuffle(WOS.QS.filter(function (q) { return set[q.req]; })).map(fromBank);
      var ts = kind === 'q' ? [] : shuffle(WOS.TERMS.filter(function (t) { return set[t.req]; })).map(function (t) { return termQ(t, false); });
      var items = kind === 'mix' ? shuffle(qs.slice(0, Math.ceil(n * .7)).concat(ts.slice(0, n))).slice(0, n) : qs.concat(ts).slice(0, n);
      projector(items, secs);
    };
  };
  function projector(items, secs) {
    var k = 0, shown = false;
    document.body.classList.add('proj');
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { });
    function draw() {
      var it = items[k];
      main.innerHTML = '<div class="projbar"><span>' + (k + 1) + ' / ' + items.length + (it.req ? ' · ' + reqLabel(it.req) : '') + '</span><span class="row" style="margin:0"><button class="btn ghost" id="pf" title="Pełny ekran">' + ic('expand') + '</button><button class="btn ghost" id="px">' + ic('x') + 'Zakończ</button></span></div>' +
        '<div class="projq"><p class="qtext">' + (it.html ? it.q : esc(it.q)) + '</p><div class="projopts">' + it.opts.map(function (o, i) { return '<div class="popt' + (shown && i === it.a ? ' right' : shown ? ' dim' : '') + '"><span>' + 'ABCD'[i] + '</span>' + esc(o) + '</div>'; }).join('') + '</div>' +
        (shown && it.expl ? '<div class="fb ok projexpl">' + (it.expl.indexOf('<b>') >= 0 ? it.expl : esc(it.expl)) + '</div>' : '') + '</div>' +
        '<div class="projnav"><button class="btn" id="pp"' + (k ? '' : ' disabled') + '>' + ic('back') + 'Poprzednie</button>' + (shown ? '<button class="btn primary" id="pn2">' + (k + 1 < items.length ? 'Następne' + ic('next') : 'Koniec') + '</button>' : '<button class="btn primary" id="ps">' + ic('eye') + 'Pokaż odpowiedź</button>') + '</div>';
      $('#px').onclick = stop; $('#pf').onclick = function () { if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); else if (document.exitFullscreen) document.exitFullscreen(); };
      $('#pp').onclick = prev; if ($('#ps')) $('#ps').onclick = show; if ($('#pn2')) $('#pn2').onclick = next;
    }
    function show() { shown = true; draw(); }
    function next() { if (!shown) return show(); if (k + 1 >= items.length) return stop(); k++; shown = false; draw(); }
    function prev() { if (k) { k--; shown = false; draw(); } }
    function stop() { route(); }
    function onKey(e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); shown ? next() : show(); } else if (e.key === 'ArrowRight') next(); else if (e.key === 'ArrowLeft') prev(); else if (e.key === 'Escape') stop(); }
    document.addEventListener('keydown', onKey);
    cleanup = function () { document.removeEventListener('keydown', onKey); document.body.classList.remove('proj'); if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () { }); };
    draw(); void secs;
  }

  /* ============================================================
     ZADANIA SPRAWDZAJĄCE (materiał źródłowy + podpunkty, punktacja)
     ============================================================ */
  var LT = 'ABCDEFGHIJKLMNOP';
  function anorm(s) { return norm(s).replace(/[^a-z0-9ąćęłńóśźż ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 1; j <= n; j++) d[0][j] = j; for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
  function shortOk(given, acc) { var g = anorm(given); if (!g) return false; return acc.some(function (a) { var x = anorm(a); return g === x || lev(g, x) <= (x.length >= 12 ? 2 : x.length >= 6 ? 1 : 0); }); }
  function taskPts(z) { return z.items.reduce(function (a, it) { return a + it.pts; }, 0); }
  function itemHTML(it, zi, ii) {
    var id = 'z' + zi + '_' + ii, h = '';
    if (it.t === 'mc' || it.t === 'multi') h = '<div class="zopts" data-multi="' + (it.t === 'multi' ? 1 : 0) + '">' + it.opts.map(function (o, i) { return '<button type="button" class="zopt" data-i="' + i + '"><span>' + LT[i] + '</span>' + U.inline(o) + '</button>'; }).join('') + '</div>';
    else if (it.t === 'pf') h = '<div class="zpf">' + it.stmts.map(function (s, i) { return '<div class="zpfrow" data-i="' + i + '"><p>' + (i + 1) + '. ' + U.inline(s) + '</p><span class="seg"><button type="button" data-v="1">P</button><button type="button" data-v="0">F</button></span></div>'; }).join('') + '</div>';
    else if (it.t === 'match') h = '<div class="zmatch">' + it.left.map(function (l, i) { return '<label class="zmrow"><span>' + (i + 1) + '. ' + U.inline(l) + '</span><select data-i="' + i + '"><option value="">– wybierz –</option>' + it.right.map(function (r, j) { return '<option value="' + j + '">' + LT[j] + '. ' + esc(r.length > 70 ? r.slice(0, 68) + '…' : r) + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div><ol class="zright" type="A">' + it.right.map(function (r) { return '<li>' + U.inline(r) + '</li>'; }).join('') + '</ol>';
    else if (it.t === 'order') { var ord = shuffle(it.items.map(function (_, i) { return i; })); if (ord.every(function (v, i) { return v === i; })) ord.reverse(); h = '<ol class="zorder">' + ord.map(function (k) { return '<li data-k="' + k + '"><span class="ztxt">' + U.inline(it.items[k]) + '</span><span class="zud"><button type="button" class="iconbtn" data-d="-1" aria-label="W górę">' + ic('back') + '</button><button type="button" class="iconbtn" data-d="1" aria-label="W dół">' + ic('next') + '</button></span></li>'; }).join('') + '</ol>'; }
    else if (it.t === 'gaps') h = '<p class="zgaps">' + esc(it.q).replace(/\[(\d+)\]/g, function (_, n) { return '<select data-g="' + n + '" aria-label="Luka ' + n + '"><option value="">(' + n + ')</option>' + it.opts.map(function (o, j) { return '<option value="' + j + '">' + esc(o) + '</option>'; }).join('') + '</select>'; }) + '</p>';
    else if (it.t === 'short') h = '<input type="text" class="zshort" autocomplete="off" placeholder="Twoja odpowiedź" aria-label="Odpowiedź">';
    return '<div class="zitem" id="' + id + '"><div class="zq"><b>' + (zi + 1) + '.' + (ii + 1) + '.</b> ' + (it.t === 'gaps' ? 'Uzupełnij luki, wybierając właściwe wyrazy.' : U.inline(it.q)) + ' <span class="zpts">(0–' + it.pts + ' pkt)</span></div>' + h + '<div class="zfb"></div></div>';
  }
  function bindItem(el, it) {
    $$('.zopt', el).forEach(function (b) { b.onclick = function () { if (el.classList.contains('done')) return; var multi = b.parentNode.getAttribute('data-multi') === '1'; if (!multi) $$('.zopt', el).forEach(function (x) { x.classList.remove('sel'); }); b.classList.toggle('sel', multi ? !b.classList.contains('sel') : true); }; });
    $$('.zpfrow', el).forEach(function (r) { $$('button', r).forEach(function (b) { b.onclick = function () { if (el.classList.contains('done')) return; $$('button', r).forEach(function (x) { x.classList.toggle('sel', x === b); }); }; }); });
    $$('.zorder [data-d]', el).forEach(function (b) { b.onclick = function () { if (el.classList.contains('done')) return; var li = b.closest('li'), d = +b.getAttribute('data-d'); if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling); else if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li); }; });
  }
  function gradeItem(el, it) {
    var errs = 0, fb = '', given;
    if (it.t === 'mc') { given = $$('.zopt', el).map(function (b) { return b.classList.contains('sel'); }); errs = given[it.a] && given.filter(Boolean).length === 1 ? 0 : 1; $$('.zopt', el).forEach(function (b, i) { b.classList.toggle('right', i === it.a); b.classList.toggle('wrong', given[i] && i !== it.a); }); fb = 'Poprawna odpowiedź: <b>' + LT[it.a] + '</b>.'; }
    else if (it.t === 'multi') { $$('.zopt', el).forEach(function (b, i) { var s = b.classList.contains('sel'), r = it.a.indexOf(i) >= 0; if (s !== r) errs++; b.classList.toggle('right', r); b.classList.toggle('wrong', s && !r); }); fb = 'Poprawne odpowiedzi: <b>' + it.a.map(function (i) { return LT[i]; }).join(', ') + '</b>.'; }
    else if (it.t === 'pf') { $$('.zpfrow', el).forEach(function (r, i) { var s = r.querySelector('.sel'), v = s ? s.getAttribute('data-v') === '1' : null; if (v !== it.a[i]) errs++; r.classList.add(v === it.a[i] ? 'okr' : 'badr'); $$('button', r).forEach(function (b) { b.classList.toggle('right', (b.getAttribute('data-v') === '1') === it.a[i]); }); }); fb = 'Poprawnie: <b>' + it.a.map(function (v, i) { return (i + 1) + ' – ' + (v ? 'P' : 'F'); }).join(', ') + '</b>.'; }
    else if (it.t === 'match') { $$('.zmatch select', el).forEach(function (s, i) { var ok = s.value !== '' && +s.value === it.a[i]; if (!ok) errs++; s.classList.add(ok ? 'good' : 'badi'); }); fb = 'Poprawnie: <b>' + it.a.map(function (v, i) { return (i + 1) + ' – ' + LT[v]; }).join(', ') + '</b>.'; }
    else if (it.t === 'order') { $$('.zorder li', el).forEach(function (li, i) { var ok = +li.getAttribute('data-k') === i; if (!ok) errs++; li.classList.add(ok ? 'okr' : 'badr'); }); fb = 'Poprawna kolejność: <ol class="zsol">' + it.items.map(function (x) { return '<li>' + U.inline(x) + '</li>'; }).join('') + '</ol>'; }
    else if (it.t === 'gaps') { $$('.zgaps select', el).forEach(function (s) { var g = s.getAttribute('data-g'), ok = s.value !== '' && +s.value === it.a[g]; if (!ok) errs++; s.classList.add(ok ? 'good' : 'badi'); }); fb = 'Poprawnie: <b>' + Object.keys(it.a).sort(function (a, b) { return a - b; }).map(function (g) { return '(' + g + ') ' + esc(it.opts[it.a[g]]); }).join(', ') + '</b>.'; }
    else if (it.t === 'short') { var inp = $('.zshort', el), ok = shortOk(inp.value, it.acc); if (!ok) errs = 1; inp.classList.add(ok ? 'good' : 'badi'); inp.disabled = true; fb = 'Akceptowana odpowiedź: <b>' + esc(it.acc[0]) + '</b>' + (it.acc.length > 1 ? ' (także: ' + it.acc.slice(1).map(esc).join(', ') + ')' : '') + '.'; }
    var sc = errs === 0 ? it.pts : it.pts === 2 && errs === 1 ? 1 : 0;
    el.classList.add('done', sc === it.pts ? 'full' : sc ? 'part' : 'zero');
    $$('select', el).forEach(function (s) { s.disabled = true; });
    $('.zfb', el).innerHTML = '<div class="fb ' + (sc === it.pts ? 'ok' : sc ? 'mid' : 'bad') + '"><b>' + sc + '/' + it.pts + ' pkt</b>' + (sc === it.pts ? '' : ' · ' + fb) + (it.expl ? '<p>' + U.inline(it.expl) + '</p>' : '') + '</div>';
    return sc;
  }
  function runTasks(list, o) {
    var t0 = Date.now(), timer = null, done = false, max = list.reduce(function (a, z) { return a + taskPts(z); }, 0);
    var h = head(esc(o.title), o.lead || '', o.back);
    if (o.time) h += '<div class="qbar"><div class="qprog"><span>' + list.length + ' zad. · ' + max + ' pkt</span></div><div class="timer" id="timer"></div></div>';
    h += list.map(function (z, zi) {
      return '<section class="card ztask"><div class="zhead"><span class="pic" style="--h:' + SEC_HUE[WOS.REQ[z.req].sec] + '">' + ic('task') + '</span><div><p class="kicker">Zadanie ' + (zi + 1) + ' · ' + taskPts(z) + ' pkt · <a href="#/pkt/' + z.req + '">' + reqLabel(z.req) + '</a></p><h2>' + esc(z.title) + '</h2></div></div>' +
        (z.src ? '<div class="zsrc notes">' + U.md(z.src) + '</div>' : '') + (image(z.img) ? figHTML(image(z.img), z.cap, z.cap || 'Ilustracja do zadania', 'qimg zimg') : '') + z.items.map(function (it, ii) { return itemHTML(it, zi, ii); }).join('') + '</section>';
    }).join('');
    h += '<div class="actions" id="zact"><button class="btn primary block" id="zchk">' + ic('check') + 'Sprawdź' + (list.length > 1 ? ' wszystkie zadania' : '') + '</button></div><div id="zres"></div>';
    main.innerHTML = h;
    list.forEach(function (z, zi) { z.items.forEach(function (it, ii) { bindItem($('#z' + zi + '_' + ii), it); }); });
    function check() {
      if (done) return; done = true; clearInterval(timer);
      var got = 0;
      list.forEach(function (z, zi) {
        var zg = 0;
        z.items.forEach(function (it, ii) { var sc = gradeItem($('#z' + zi + '_' + ii), it); zg += sc; G.recordAnswer(z.req, sc === it.pts); });
        got += zg; var p = Math.round(100 * zg / taskPts(z));
        S.tasks = S.tasks || {}; var r = S.tasks[z.id] || { best: 0, n: 0 }; r.n++; r.last = p; r.best = Math.max(r.best, p); S.tasks[z.id] = r;
        if (p < 100) S.mist['z:' + z.id] = { s: 0, d: U.today() }; else if (S.mist['z:' + z.id]) { delete S.mist['z:' + z.id]; S.cnt.fixed = (S.cnt.fixed || 0) + 1; }
      });
      S.cnt.taskPts = (S.cnt.taskPts || 0) + got; G.save();
      var b = $('#zchk').getBoundingClientRect(); G.addXP(got * 5, b.left + b.width / 2, b.top); G.sfx(got === max ? 'badge' : got ? 'ok' : 'bad');
      if (got === max && max >= 4) G.confetti();
      var pct = Math.round(100 * got / max);
      $('#zact').innerHTML = '';
      $('#zres').innerHTML = '<section class="card result"><div class="resring">' + bigRing(got / max) + '<div><b>' + got + '/' + max + '</b><small>pkt · ' + pct + '%</small></div></div><h2>' + (pct === 100 ? 'Komplet punktów!' : pct >= 70 ? 'Bardzo dobrze' : pct >= 40 ? 'Nieźle – popraw błędy' : 'Warto wrócić do notatek') + '</h2><p class="muted">+' + got * 5 + ' XP' + (pct < 100 ? ' · zadania z błędami trafiły do „Moich błędów”' : '') + '</p><div class="row center"><button class="btn primary" id="again">' + ic('swap') + 'Jeszcze raz</button><a class="btn" href="' + o.back + '">Wróć</a></div></section>';
      $('#again').onclick = function () { runTasks(o.rebuild ? o.rebuild() : list, o); window.scrollTo(0, 0); };
      G.checkBadges();
    }
    $('#zchk').onclick = check;
    if (o.time) {
      timer = setInterval(function () { var left = Math.max(0, o.time - Math.floor((Date.now() - t0) / 1000)), tm = $('#timer'); if (tm) { tm.innerHTML = ic('clock') + Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); tm.classList.toggle('low', left <= 60); } if (left <= 0) { G.toast('Koniec czasu', 'Zadania zostały sprawdzone'); check(); } }, 500);
      cleanup = function () { clearInterval(timer); };
    }
  }
  function taskRow(z) {
    var r = (S.tasks || {})[z.id];
    return '<a class="reqrow" href="#/zadania/' + encodeURIComponent(z.id) + '"><span class="pic" style="--h:' + SEC_HUE[WOS.REQ[z.req].sec] + '">' + ic('task') + '</span><span class="rtxt"><b>' + esc(z.title) + '</b><small><span class="rid">' + reqLabel(z.req) + '</span>' + z.items.length + ' podp. · ' + taskPts(z) + ' pkt' + (r ? ' · <span class="tag ' + (r.best === 100 ? 'ok' : r.best >= 50 ? 'mid' : 'bad') + '">najlepiej ' + r.best + '%</span>' : '') + '</small></span>' + ic('next') + '</a>';
  }
  V.zadania = function (id) {
    var T = WOS.TASKS || [];
    if (id === 'zestaw' || id === 'zestaw-czas') {
      var build = function () { var by = {}; shuffle(T).forEach(function (z) { var s = WOS.REQ[z.req].sec; if (!by[s]) by[s] = z; }); var l = shuffle(Object.keys(by).map(function (k) { return by[k]; })).slice(0, 6); return l.length < 6 ? shuffle(T).slice(0, 6) : l; };
      var l = build(), pts = l.reduce(function (a, z) { return a + taskPts(z); }, 0);
      return runTasks(l, { title: 'Zestaw zadań sprawdzających', lead: l.length + ' zadań z różnych działów, ' + pts + ' pkt.' + (id === 'zestaw-czas' ? ' Czas: ' + Math.round(pts * 1.5) + ' min.' : ''), back: '#/zadania', time: id === 'zestaw-czas' ? Math.round(pts * 1.5) * 60 : 0, rebuild: build });
    }
    if (id) { var z = T.filter(function (x) { return x.id === id; })[0]; if (!z) return go('#/zadania'); return runTasks([z], { title: 'Zadanie sprawdzające', lead: 'Przeczytaj materiał i rozwiąż wszystkie polecenia. Na końcu kliknij „Sprawdź”.', back: '#/zadania' }); }
    var sec = (location.hash.split('?')[1] || '').replace('d=', '');
    var h = head('Zadania sprawdzające', 'Zadania na materiale źródłowym – tekstach, danych, przepisach – z punktacją 0–1 lub 0–2 pkt za polecenie. Sprawdzane automatycznie.', '#/cwicz');
    if (!T.length) { main.innerHTML = h + '<section class="card empty"><p>Brak zadań.</p></section>'; return; }
    var done = T.filter(function (z) { return (S.tasks || {})[z.id]; }).length;
    h += '<section class="card flashhub"><div class="nums"><div><b>' + T.length + '</b><small>zadań</small></div><div><b>' + done + '</b><small>rozwiązanych</small></div><div><b>' + (S.cnt.taskPts || 0) + '</b><small>zdobytych pkt</small></div></div><div class="row center"><a class="btn primary" href="#/zadania/zestaw">' + ic('play') + 'Losowy zestaw (6 zadań)</a><a class="btn" href="#/zadania/zestaw-czas">' + ic('clock') + 'Zestaw na czas</a></div></section>';
    h += '<section class="chips"><a class="chip' + (!sec ? ' on' : '') + '" href="#/zadania">Wszystkie</a>' + WOS.SECS.filter(function (s) { return T.some(function (z) { return WOS.REQ[z.req].sec === s.id; }); }).map(function (s) { return '<a class="chip' + (sec === s.id ? ' on' : '') + '" href="#/zadania?d=' + s.id + '">' + s.id + '</a>'; }).join('') + '</section>';
    h += '<section class="reqlist">' + T.filter(function (z) { return !sec || WOS.REQ[z.req].sec === sec; }).map(taskRow).join('') + '</section>';
    main.innerHTML = h;
  };

  /* ============================================================
     SŁOWNIK
     ============================================================ */
  V.slownik = function () {
    var h = head('Słownik pojęć', WOS.TERMS.length + ' pojęć z całej podstawy. Szukaj po nazwie lub treści definicji.');
    h += '<div class="filters"><input type="search" id="q" placeholder="Szukaj pojęcia…" aria-label="Szukaj pojęcia"><select id="sec" aria-label="Dział"><option value="">Wszystkie działy</option>' + WOS.SECS.map(function (s) { return '<option value="' + s.id + '">' + s.id + '. ' + esc(s.title) + '</option>'; }).join('') + '</select></div><section class="termlist" id="list"></section>';
    main.innerHTML = h;
    function draw() {
      var q = $('#q').value.toLowerCase().trim(), sec = $('#sec').value;
      var list = WOS.TERMS.filter(function (t) { return (!sec || WOS.REQ[t.req].sec === sec) && (!q || t.term.toLowerCase().indexOf(q) >= 0 || t.def.toLowerCase().indexOf(q) >= 0); });
      list.sort(function (a, b) { return a.term.localeCompare(b.term, 'pl'); });
      $('#list').innerHTML = list.slice(0, 300).map(function (t) { return '<div class="term"><b>' + esc(t.term) + '</b><p>' + esc(t.def) + '</p><a class="small" href="#/pkt/' + t.req + '">' + reqLabel(t.req) + '</a></div>'; }).join('') || '<p class="muted">Brak wyników.</p>';
    }
    $('#q').oninput = draw; $('#sec').onchange = draw; draw();
  };

  /* ============================================================
     PROFIL
     ============================================================ */
  V.profil = function () {
    var L = G.level(), s = S.settings, acc = S.cnt.answers ? Math.round(100 * S.cnt.correct / S.cnt.answers) : 0;
    var h = head('Profil');
    h += '<section class="card profile"><div class="bigring">' + bigRing(L.pct) + '<div><b>' + (L.i + 1) + '</b><small>poziom</small></div></div><div><h2>' + esc(L.name) + '</h2><p class="muted">' + S.xp + ' XP' + (L.next ? ' · następny stopień: ' + esc(L.next) + ' (' + (L.to - S.xp) + ' XP)' : '') + '</p><div class="ladder">' + G.LEVELS.map(function (l, i) { return '<span class="' + (i <= L.i ? 'on' : '') + '" title="' + l[0] + ' XP">' + esc(l[1]) + '</span>'; }).join('') + '</div></div></section>';
    h += '<section class="kpis"><div class="kpi">' + ic('flame') + '<b>' + G.streak() + '</b><span>dni z rzędu</span></div><div class="kpi">' + ic('target') + '<b>' + acc + '%</b><span>skuteczność (' + S.cnt.answers + ' odp.)</span></div><div class="kpi">' + ic('zap') + '<b>' + S.cnt.comboBest + '</b><span>najdłuższe combo</span></div><div class="kpi">' + ic('grad') + '<b>' + S.cnt.examBest + '%</b><span>najlepszy egzamin</span></div></section>';
 h += '<h2 class="sec">Postęp w działach</h2><section class="card"><div class="secbars">' + WOS.SECS.map(function (s) {
      var tot = s.reqs.length * 3, got = s.reqs.reduce(function (a, r) { return a + G.stars(r); }, 0);
      return '<a href="#/dzial/' + s.id + '" title="' + esc(s.id + '. ' + s.title + ': ' + got + '/' + tot + ' gwiazdek') + '"><span class="bt" style="--h:' + SEC_HUE[s.id] + '"><i style="height:' + Math.round(100 * got / tot) + '%"></i></span>' + s.id + '</a>';
    }).join('') + '</div><p class="muted small" style="margin:10px 0 0">Wysokość słupka = odsetek zdobytych gwiazdek w dziale.</p></section>';
    h += '<h2 class="sec">Odznaki (' + Object.keys(S.badges).length + '/' + G.BADGES.length + ')</h2><section class="badges">' + G.BADGES.map(function (b) { return '<div class="bdg ' + (S.badges[b[0]] ? 'got' : '') + '"><span class="bic">' + ic(b[3]) + '</span><b>' + esc(b[1]) + '</b><small>' + esc(b[2]) + '</small></div>'; }).join('') + '</section>';
    h += '<h2 class="sec">Ustawienia</h2><section class="card form"><label>Cel dzienny (XP) <input type="number" id="goal" min="20" max="500" step="10" value="' + s.goal + '"></label><label>Nowe pojęcia dziennie <input type="number" id="npd" min="0" max="60" value="' + s.newPerDay + '"></label><label class="sw"><input type="checkbox" id="snd"' + (s.sound ? ' checked' : '') + '> Dźwięki</label><label>Motyw <select id="th"><option value="">jasny</option><option value="dark"' + (s.theme === 'dark' ? ' selected' : '') + '>ciemny</option><option value="system"' + (s.theme === 'system' ? ' selected' : '') + '>jak w systemie</option></select></label></section>';
    h += '<section class="card"><h2>Kopia postępu</h2><p class="muted">Postęp jest zapisany w tej przeglądarce. Eksportuj go, by przenieść na inne urządzenie.</p><div class="row"><button class="btn" id="exp">Eksportuj</button><label class="btn">Importuj<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn danger" id="rst">Wyzeruj</button></div></section>';
    h += '<section class="card note"><h2>O aplikacji</h2><p>Treści oparte na podstawie programowej WOS (zakres rozszerzony) z 2022 r. ze zmianami z 2024 r. – bez treści usuniętych. Dane aktualne: <b>' + esc(WOS.ASOF) + '</b> (Sejm, Senat, partie, CBOS, GUS, budżet). Notatki i pytania mają charakter pomocniczy – w razie wątpliwości sprawdź podręcznik i aktualne źródła.</p><details><summary>Źródła zdjęć (Wikimedia Commons, Unsplash)</summary><ul class="credits">' + WOS.PEOPLE.filter(function (p) { return photo(p.name); }).map(function (p) { var ph = photo(p.name); return '<li><a href="' + esc(ph.page) + '" target="_blank" rel="noopener">' + esc(p.short) + '</a> – ' + credit(ph) + '</li>'; }).join('') + Object.keys(WOS.IMAGES || {}).sort().map(function (k) { var im = WOS.IMAGES[k]; return '<li><a href="' + esc(im.page) + '" target="_blank" rel="noopener">' + esc(k.replace(/^(wiki|en|File):/, '')) + '</a> – ' + credit(im) + '</li>'; }).join('') + '</ul></details></section>';
    main.innerHTML = h;
    $('#goal').onchange = function () { s.goal = Math.max(20, +this.value || 60); G.save(); renderStatus(); };
    $('#npd').onchange = function () { s.newPerDay = Math.max(0, Math.min(60, +this.value || 0)); G.save(); };
    $('#snd').onchange = function () { s.sound = this.checked; G.save(); };
    $('#th').onchange = function () { s.theme = this.value; G.save(); applyTheme(); };
    $('#exp').onclick = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'wos-postep-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); };
    $('#imp').onchange = function () { var f = this.files[0]; if (!f) return; f.text().then(function (t) { var o = JSON.parse(t); if (!o.req || !o.srs) throw 0; localStorage.setItem(G.KEY, t); location.reload(); }).catch(function () { G.toast('Nieprawidłowy plik', 'To nie jest kopia postępu z tej aplikacji'); }); };
    $('#rst').onclick = function () { if (confirm('Usunąć cały postęp? Tego nie da się cofnąć.')) { localStorage.removeItem(G.KEY); location.reload(); } };
  };

  function applyTheme() { var t = S.settings.theme === 'light' ? '' : S.settings.theme; if (t === 'system') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t || 'light'); }
  applyTheme();
  G.checkBadges();
  route();

  /* jednorazowy komunikat przy pierwszym wejściu – strona rozmyta, dalej dopiero po „Rozumiem” */
  if (!S.seenNotice) {
    var nb = document.createElement('div'); nb.className = 'notice-back';
    nb.innerHTML = '<div class="notice" role="alertdialog" aria-modal="true" aria-labelledby="ntitle" aria-describedby="ntext"><p class="kicker">Zanim zaczniesz</p><h2 id="ntitle">Ważna informacja</h2>' +
      '<p id="ntext">Aplikacja jest tylko metodą powtórki i utrwalania materiału. Nie może stanowić jedynego sposobu nauki, lecz będzie dopełniać rzeczy robione poza nią – karty powtórzeniowe, robienie zadań maturalnych, przeglądanie i czytanie podręczników czy prezentacji. Wszystko jest dostępne na wspólnym dysku Google, nie można ograniczać się tylko do aplikacji.</p>' +
      '<button class="btn primary block" id="nok">Rozumiem</button></div>';
    document.body.appendChild(nb); document.body.classList.add('noscroll');
    var nok = nb.querySelector('#nok'); nok.focus();
    nok.onclick = function () { S.seenNotice = Date.now(); G.save(); document.body.classList.remove('noscroll'); nb.remove(); };
    nb.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); nok.focus(); } });
  }
})();
