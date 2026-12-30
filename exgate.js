/* A1.1 / A1.2 / A2.1 — Kapitel-Gate: exam-based unlocking (Ahmed, 29 Dec 2026).
   K1–K2 open. Pass Test 1 (Kapitel 1+2) to open K3–K4. Pass Test 2 (Kapitel 3+4) to open K5–K6. */
(function () {
  function run() {
  var path = location.pathname;
  var pref = null, lvl = '', n = 0, m;
  if ((m = path.match(/a1-kapitel-(\d+)\.html/))) { if (+m[1] > 6) return; pref = 'a11'; lvl = 'A1.1'; n = +m[1]; }
  else if ((m = path.match(/a12-kapitel-(\d+)\.html/))) { pref = 'a12'; lvl = 'A1.2'; n = +m[1]; }
  else if ((m = path.match(/kapitel-(\d+)(-t2)?\.html/))) {
    n = +m[1];
    if (n > 6) return;               /* A2.2 chapters use a22-gate.js */
    pref = 'a21'; lvl = 'A2.1';
  }
  if (!pref || !n) return;
  /* TEMP (31 Dec 2026): A1.1 Kapitel 3 und 4 sind vorübergehend offen, bis der
     Prüfungs-Fix live ist und Ahmed Test 1 bestanden hat. Danach diesen Block löschen. */
  if (pref === 'a11' && (n === 3 || n === 4)) return;
  var need = null, exam = null, examTitle = '';
  if (n >= 5) { need = pref + '-p34'; exam = pref + '-pruefung-34.html'; examTitle = 'Test 2: Kapitel 3–4'; }
  else if (n >= 3) { need = pref + '-p12'; exam = pref + '-pruefung-12.html'; examTitle = 'Test 1: Kapitel 1–2'; }
  if (!need) return;
  var pass = {};
  try { pass = JSON.parse(localStorage.getItem('a22pass') || '{}'); } catch (e) { }
  if (pass[need] != null) return;
  var app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = '<div class="hero-box"><h1>Dieses Kapitel ist noch gesperrt 🔒</h1>' +
    '<p>الفصل ده بيفتح بعد ما تنجح في <b>' + examTitle + '</b> (' + lvl + '). الامتحان بيقيس اللي اتعلمته في الفصلين اللي قبله، ولو نجحت بيتفتح لك الفصل ده على طول.</p>' +
    '<div class="chips"><span class="chip">Test 1: 1+2</span><span class="chip">Test 2: 3+4</span><span class="chip">Abschlusstest: 1–6</span></div>' +
    '<p><a class="btn" href="' + exam + '">Mach den Test →</a></p>' +
    '<p class="note">لو خلصت الامتحان قبل كده ونجحت، افتحه تاني من نفس الجهاز — النتيجة محفوظة باسمك.</p></div>';
  }
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run);
})();
