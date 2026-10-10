/* ============================================================
   MINI-JĘZYK TREŚCI
   SEC(id, tytuł)            – dział podstawy programowej
   R(id, wymaganie, notatka) – punkt podstawy + notatka (mini-markdown)
   T(pojęcie, definicja)     – pojęcie przypisane do bieżącego punktu
   Q(pytanie, [odp.], nr poprawnej, wyjaśnienie) – pytanie jednokrotnego wyboru
   TF(zdanie, prawda?, wyjaśnienie)               – prawda / fałsz
   Notatka: wiersze „## ” – śródtytuł, „- ” – punkt listy, „! ” – ramka „zapamiętaj”,
   „> ” – cytat/źródło, **pogrubienie**, pusty wiersz – nowy akapit.
   ============================================================ */
var WOS = window.WOS || (window.WOS = {});
WOS.SECS = []; WOS.REQ = {}; WOS.TERMS = []; WOS.QS = [];
(function () {
  var sec, req;
  window.SEC = function (id, title) { sec = { id: id, title: title, reqs: [] }; WOS.SECS.push(sec); };
  window.R = function (id, text, notes) {
    req = { id: id, sec: sec.id, text: text, notes: notes || '' };
    WOS.REQ[id] = req; sec.reqs.push(id);
  };
  window.T = function (term, def) { WOS.TERMS.push({ id: 't' + WOS.TERMS.length, term: term, def: def, req: req.id }); };
  window.Q = function (q, opts, a, expl) { WOS.QS.push({ id: 'q' + WOS.QS.length, type: 'mc', q: q, opts: opts, a: a, expl: expl || '', req: req.id }); };
  window.TF = function (s, val, expl) { WOS.QS.push({ id: 'q' + WOS.QS.length, type: 'tf', q: s, a: val, expl: expl || '', req: req.id }); };
})();
