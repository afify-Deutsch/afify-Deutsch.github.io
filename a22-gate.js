/* A2.2 — Kapitel-Gate: exam-based unlocking (Ahmed, 29 Dec 2026).
   K7–K8 open. Pass the (7+8) test to open K9–K10. Pass the (9+10) test to open K11–K12. */
(function () {
  var m = location.pathname.match(/kapitel-(\d+)(-t2)?\.html/);
  if (!m) return;
  var n = parseInt(m[1], 10);
  var need = null, exam = null, examTitle = '';
  if (n >= 11) { need = 'p910'; exam = 'a22-pruefung-910.html'; examTitle = 'Test 2: Kapitel 9–10'; }
  else if (n >= 9) { need = 'p78'; exam = 'a22-pruefung-78.html'; examTitle = 'Test 1: Kapitel 7–8'; }
  if (!need) return;
  var pass = {};
  try { pass = JSON.parse(localStorage.getItem('a22pass') || '{}'); } catch (e) { }
  if (pass[need] != null) return;
  var app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = '<div class="hero-box"><h1>Dieses Kapitel ist noch gesperrt 🔒</h1>' +
    '<p>الفصل ده بيفتح بعد ما تنجح في <b>' + examTitle + '</b>. الامتحان بيقيس اللي اتعلمته في الفصلين اللي قبله، ولو نجحت بيتفتح لك الفصل ده على طول.</p>' +
    '<div class="chips"><span class="chip">Test 1: 7+8</span><span class="chip">Test 2: 9+10</span></div>' +
    '<p><a class="btn" href="' + exam + '">Mach den Test →</a></p>' +
    '<p class="note">لو خلصت الامتحان قبل كده ونجحت، افتحه تاني من نفس الجهاز — النتيجة محفوظة باسمك.</p></div>';
})();
