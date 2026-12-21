/* ============================================================
   RDZEŃ: narzędzia, mini-markdown, stan, motywacja, powtórki (SM-2)
   ============================================================ */
var WOS = window.WOS || (window.WOS = {});
(function () {
  'use strict';

  /* ---------- Narzędzia ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function inline(s) { return esc(s).replace(/\*\*\*([^*]+)\*\*\*/g, '<b><i>$1</i></b>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>'); }
  function fmt(n, d) { return Number(n).toLocaleString('pl-PL', { minimumFractionDigits: d || 0, maximumFractionDigits: d == null ? 2 : d }); }

  /* mini-markdown notatek */
  function md(src) {
    var lines = String(src).replace(/^\n+|\s+$/g, '').split('\n'), out = [], i = 0;
    function flushPara(buf) { if (buf.length) out.push('<p>' + inline(buf.join(' ')) + '</p>'); }
    var para = [];
    while (i < lines.length) {
      var l = lines[i], t = l.trim();
      if (!t) { flushPara(para); para = []; i++; continue; }
      if (/^## /.test(t)) { flushPara(para); para = []; out.push('<h3>' + inline(t.slice(3)) + '</h3>'); i++; continue; }
      if (/^! /.test(t)) { flushPara(para); para = []; out.push('<div class="key"><b>Zapamiętaj</b>' + inline(t.slice(2)) + '</div>'); i++; continue; }
      if (/^> /.test(t)) { flushPara(para); para = []; out.push('<blockquote>' + inline(t.slice(2)) + '</blockquote>'); i++; continue; }
      if (/^\|/.test(t)) {
        flushPara(para); para = [];
        var rows = []; while (i < lines.length && /^\|/.test(lines[i].trim())) { rows.push(lines[i].trim()); i++; }
        var cells = rows.filter(function (r) { return !/^\|[\s|:-]+\|$/.test(r); }).map(function (r) { return r.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); });
        var h = '<div class="tblwrap"><table class="tbl"><thead><tr>' + cells[0].map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
        cells.slice(1).forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; });
        out.push(h + '</tbody></table></div>'); continue;
      }
      if (/^(\s*)(- |\d+\. )/.test(l)) {
        flushPara(para); para = [];
        var ordered = /^\s*\d+\. /.test(l), items = [];
        while (i < lines.length && /^(\s*)(- |\d+\. )/.test(lines[i])) {
          var m = lines[i].match(/^(\s*)(- |\d+\. )(.*)$/), sub = m[1].length > 0;
          if (sub && items.length) items[items.length - 1].sub.push(m[3]); else items.push({ t: m[3], sub: [] });
          i++;
        }
        var tag = ordered ? 'ol' : 'ul';
        out.push('<' + tag + '>' + items.map(function (it) { return '<li>' + inline(it.t) + (it.sub.length ? '<ul>' + it.sub.map(function (s) { return '<li>' + inline(s) + '</li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('') + '</' + tag + '>');
        continue;
      }
      para.push(t); i++;
    }
    flushPara(para);
    return out.join('');
  }

  /* ---------- Stan ---------- */
  var KEY = 'wos_rozszerzony_v1';
  var S = {
    req: {}, srs: {}, newDay: { d: 0, n: 0 },
    settings: { theme: '', sound: true, goal: 60, newPerDay: 15 },
    days: [], xp: 0, xpLog: {}, badges: {}, goalDays: [],
    cnt: { faces: 0, dhondt: 0, charts: 0, constitution: 0, blitzBest: 0, examBest: 0, perfect: 0, comboBest: 0, majority: 0, timeline: 0, systems: 0, doctrines: 0, answers: 0, correct: 0 },
    mist: {},
    seenIntro: false
  };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var o = JSON.parse(raw); Object.keys(o).forEach(function (k) { if (k === 'settings' || k === 'cnt') Object.keys(o[k]).forEach(function (s) { S[k][s] = o[k][s]; }); else S[k] = o[k]; }); }
  } catch (e) { }
  function save() {
    var t = today(); if (S.days.indexOf(t) < 0) { S.days.push(t); S.days = S.days.slice(-600); }
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
  }
  function streak() { var t = today(), n = 0; if (S.days.indexOf(t) < 0) t--; while (S.days.indexOf(t - n) >= 0) n++; return n; }
  function xpToday() { return S.xpLog[today()] || 0; }

  /* ---------- Poziomy: kariera obywatelska ---------- */
  // Progi rosną z każdym poziomem (odstępy 300 → 11 000 XP). Poprawna odpowiedź to 8 XP (z combo do 32),
  // więc pierwszy awans przychodzi po jednym–dwóch quizach, a „Prezydent” wymaga ok. 200 quizów – całego roku pracy.
  var LEVELS = [[0, 'Wyborca'], [300, 'Sołtys'], [800, 'Radny'], [1600, 'Wójt'], [2800, 'Burmistrz'], [4500, 'Starosta'], [6800, 'Marszałek województwa'],
    [9800, 'Wojewoda'], [13500, 'Poseł'], [18000, 'Senator'], [23500, 'Wiceminister'], [30000, 'Minister'], [38000, 'Marszałek Sejmu'], [47000, 'Premier'], [58000, 'Prezydent']];
  function level(xp) {
    if (xp == null) xp = S.xp;
    var i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    var from = LEVELS[i][0], to = LEVELS[i + 1] ? LEVELS[i + 1][0] : from + 12000;
    return { i: i, name: LEVELS[i][1], from: from, to: to, pct: Math.min(1, (xp - from) / (to - from)), next: LEVELS[i + 1] ? LEVELS[i + 1][1] : null };
  }

  /* ---------- Punkty podstawy: postęp i gwiazdki ---------- */
  function reqStat(id) { return S.req[id] || (S.req[id] = { r: 0, ok: 0, n: 0 }); }
  function stars(id) {
    var s = S.req[id]; if (!s) return 0;
    var acc = s.n ? s.ok / s.n : 0, st = s.r ? 1 : 0;
    if (s.n >= 5 && acc >= 0.6) st = Math.max(st, 2);
    if (s.n >= 10 && acc >= 0.8 && s.r) st = 3;
    return st;
  }
  /* „Moje błędy”: pytanie wraca, aż uczeń odpowie dobrze 2 razy z rzędu */
  function recordMistake(key, ok) {
    if (!key) return;
    if (!ok) S.mist[key] = { s: 0, d: today() };
    else if (S.mist[key]) { S.mist[key].s++; if (S.mist[key].s >= 2) { delete S.mist[key]; S.cnt.fixed = (S.cnt.fixed || 0) + 1; } }
    save();
  }
  function recordAnswer(reqId, ok) {
    S.cnt.answers++; if (ok) S.cnt.correct++;
    if (reqId && WOS.REQ[reqId]) { var s = reqStat(reqId); s.n++; if (ok) s.ok++; }
    save();
  }

  /* ---------- Powtórki SM-2 (fiszki z pojęciami) ---------- */
  function card(id) { return S.srs[id]; }
  function preview(id, q) {
    var c = card(id) || { e: 2.5, i: 0, n: 0 };
    if (q < 3) return 0;
    var n = c.n + 1;
    if (n === 1) return q === 5 ? 3 : 1;
    if (n === 2) return q === 3 ? 3 : q === 5 ? 8 : 6;
    return Math.max(c.i + 1, Math.round(c.i * (q === 3 ? 1.2 : q === 5 ? c.e * 1.3 : c.e)));
  }
  function grade(id, q) {
    var c = S.srs[id] || { e: 2.5, i: 0, n: 0, d: 0 };
    var isNew = !S.srs[id];
    if (q < 3) { c.n = 0; c.i = 0; c.d = today(); }
    else { c.i = preview(id, q); c.n++; c.e = Math.max(1.3, c.e + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))); c.d = today() + c.i; }
    S.srs[id] = c;
    if (isNew) { var t = today(); if (S.newDay.d !== t) S.newDay = { d: t, n: 0 }; S.newDay.n++; }
    save();
  }
  function newLeft() { var t = today(); if (S.newDay.d !== t) S.newDay = { d: t, n: 0 }; return Math.max(0, S.settings.newPerDay - S.newDay.n); }
  function dueTerms(filter) { var t = today(); return WOS.TERMS.filter(function (x) { var c = S.srs[x.id]; return c && c.d <= t && (!filter || filter(x)); }); }
  function freshTerms(filter) { return WOS.TERMS.filter(function (x) { return !S.srs[x.id] && (!filter || filter(x)); }); }
  function termMastery() { var l = 0, k = 0; WOS.TERMS.forEach(function (x) { var c = S.srs[x.id]; if (c && c.n) { l++; if (c.i >= 21) k++; } }); return { learning: l, known: k, total: WOS.TERMS.length }; }

  /* ---------- Odznaki ---------- */
  var BADGES = [
    ['first', 'Pierwszy głos', 'Pierwsza poprawna odpowiedź', 'vote', function () { return S.cnt.correct >= 1; }],
    ['combo10', 'Seria 10', 'Combo 10 poprawnych odpowiedzi z rzędu', 'flame', function () { return S.cnt.comboBest >= 10; }],
    ['combo25', 'Nie do zatrzymania', 'Combo 25 poprawnych odpowiedzi z rzędu', 'flame', function () { return S.cnt.comboBest >= 25; }],
    ['perfect', 'Bez skazy', 'Runda (min. 10 pytań) bez błędu', 'star', function () { return S.cnt.perfect >= 1; }],
    ['blitz', 'Błyskawica', 'Co najmniej 20 punktów w trybie 60 sekund', 'zap', function () { return S.cnt.blitzBest >= 20; }],
    ['read30', 'Pilny czytelnik', 'Przeczytane 30 notatek', 'book', function () { return countRead() >= 30; }],
    ['readAll', 'Cała podstawa', 'Przeczytane wszystkie notatki', 'map', function () { return countRead() >= Object.keys(WOS.REQ).length; }],
    ['terms50', 'Słownik WOS', '50 pojęć w powtórkach', 'cards', function () { return termMastery().learning >= 50; }],
    ['terms250', 'Encyklopedysta', '250 pojęć w powtórkach', 'cards', function () { return termMastery().learning >= 250; }],
    ['stars10', 'Trzy gwiazdki', '10 punktów podstawy z kompletem gwiazdek', 'trophy', function () { return countStars(3) >= 10; }],
    ['faces', 'Fizjonomista', '30 trafnie rozpoznanych osób', 'user', function () { return S.cnt.faces >= 30; }],
    ['dhondt', 'Mąż zaufania', '5 poprawnie przeliczonych zadań na mandaty', 'calc', function () { return S.cnt.dhondt >= 5; }],
    ['charts', 'Analityk', '15 trafnych odpowiedzi do wykresów', 'chart', function () { return S.cnt.charts >= 15; }],
    ['const', 'Konstytucjonalista', '40 trafień w ćwiczeniach z Konstytucji', 'scale', function () { return S.cnt.constitution >= 40; }],
    ['exam', 'Maturzysta', 'Egzamin próbny zaliczony na min. 80%', 'grad', function () { return S.cnt.examBest >= 80; }],
    ['fix', 'Wyciągam wnioski', '10 pytań usuniętych z „Moich błędów”', 'check', function () { return (S.cnt.fixed || 0) >= 10; }],
    ['s7', 'Tydzień nauki', '7 dni nauki z rzędu', 'calendar', function () { return streak() >= 7; }],
    ['s30', 'Miesiąc nauki', '30 dni nauki z rzędu', 'calendar', function () { return streak() >= 30; }]
  ];
  function countRead() { return Object.keys(S.req).filter(function (k) { return S.req[k].r; }).length; }
  function countStars(n) { return Object.keys(WOS.REQ).filter(function (k) { return stars(k) >= n; }).length; }
  function checkBadges() {
    BADGES.forEach(function (b) {
      if (!S.badges[b[0]] && b[4]()) { S.badges[b[0]] = today(); save(); toast('Nowa odznaka: ' + b[1], b[2], 'badge'); sfx('badge'); confetti(); }
    });
  }

  /* ---------- XP ---------- */
  var listeners = [];
  function onChange(f) { listeners.push(f); }
  function addXP(n, x, y) {
    if (n <= 0) return;
    var before = level().i;
    S.xp += n; var t = today(); S.xpLog[t] = (S.xpLog[t] || 0) + n;
    if (S.xpLog[t] >= S.settings.goal && S.goalDays.indexOf(t) < 0) { S.goalDays.push(t); toast('Cel dzienny osiągnięty!', S.settings.goal + ' XP – tak trzymaj', 'goal'); sfx('badge'); confetti(); }
    save();
    if (x != null) floatXP('+' + n + ' XP', x, y);
    var L = level();
    if (L.i > before) levelUp(L);
    checkBadges();
    listeners.forEach(function (f) { f(); });
  }

  /* ---------- Efekty: toast, XP w locie, awans, konfetti, dźwięk ---------- */
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function toast(title, sub, kind) {
    var box = document.getElementById('toasts'); if (!box) return;
    var el = document.createElement('div'); el.className = 'toast ' + (kind || ''); el.setAttribute('role', 'status');
    el.innerHTML = '<b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '');
    box.appendChild(el);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 400); }, 3000);
  }
  function floatXP(text, x, y) {
    if (RM) return;
    var el = document.createElement('div'); el.className = 'xpfloat'; el.textContent = text;
    el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1100);
  }
  function levelUp(L) {
    sfx('level'); confetti();
    var el = document.createElement('div'); el.className = 'modal-back';
    el.innerHTML = '<div class="modal levelup" role="dialog" aria-modal="true" aria-label="Awans"><div class="lvbig">' + (L.i + 1) + '</div><p class="kicker">Awans!</p><h2>' + esc(L.name) + '</h2><p>' + (L.next ? 'Następny stopień: <b>' + esc(L.next) + '</b>' : 'Najwyższy stopień – gratulacje!') + '</p><button class="btn primary block" autofocus>Dalej</button></div>';
    document.body.appendChild(el);
    el.querySelector('button').onclick = function () { el.remove(); };
    el.onclick = function (e) { if (e.target === el) el.remove(); };
  }
  function confetti() {
    if (RM) return;
    var c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    var W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d');
    var cols = ['#1e2f5e', '#d9a21b', '#18794e', '#a9bbe3', '#c2313e'];
    var P = []; for (var i = 0; i < 110; i++) P.push({ x: W / 2 + (Math.random() - .5) * 120, y: H / 3, vx: (Math.random() - .5) * 13, vy: Math.random() * -11 - 3, r: Math.random() * 7 + 3, c: pick(cols), a: Math.random() * 6 });
    var t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += .33; p.x += p.vx; p.y += p.vy; p.a += .2; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
      if (t - t0 < 1900) requestAnimationFrame(f); else c.remove();
    })(t0);
  }
  var AC;
  function sfx(kind, combo) {
    if (!S.settings.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var base = 1 + Math.min(combo || 0, 12) * 0.04;
      var seq = { ok: [[620 * base, .07], [930 * base, .12]], bad: [[200, .2]], tick: [[880, .04]], badge: [[523, .1], [659, .1], [784, .18]], level: [[392, .1], [523, .1], [659, .1], [784, .28]] }[kind] || [[600, .1]];
      var t = AC.currentTime;
      seq.forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.11, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + n[1]);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + n[1] + .02); t += n[1] * .9;
      });
    } catch (e) { }
  }

  WOS.U = { esc: esc, shuffle: shuffle, pick: pick, today: today, md: md, inline: inline, fmt: fmt };
  WOS.G = {
    S: S, KEY: KEY, save: save, streak: streak, xpToday: xpToday, level: level, LEVELS: LEVELS, addXP: addXP, onChange: onChange,
    BADGES: BADGES, checkBadges: checkBadges, toast: toast, confetti: confetti, sfx: sfx,
    reqStat: reqStat, stars: stars, recordAnswer: recordAnswer, recordMistake: recordMistake, countRead: countRead, countStars: countStars
  };
  WOS.SRS = { card: card, grade: grade, preview: preview, newLeft: newLeft, due: dueTerms, fresh: freshTerms, mastery: termMastery };
})();
