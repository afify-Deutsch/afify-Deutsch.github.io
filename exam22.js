/* A1.1–A2.2 tests — interactive exam renderer. Runs on *-pruefung-*.html (data-page="exam").
   Data: window.PRUEFUNG = {meta:{...}, teile:[...]} in a11-p12.js etc.
   Types: 'mix' (multiple choice), 'gapbox' (word box → choose), 'gap' (word bank → choose), 'write' (free text).
   Grading core is exported as window.EX22 so it can be tested without the DOM. */
(function () {
  /* ================= pure grading core ================= */
  var ART = /^(der|die|das|den|dem|des|ein|eine|einen|einem|eines)\s+/;
  var ALIAS = [['an dem', 'am'], ['zu der', 'zur'], ['zu dem', 'zum'], ['in dem', 'im'],
    ['in das', 'ins'], ['bei dem', 'beim'], ['von dem', 'vom'], ['an das', 'ans'],
    ['auf das', 'aufs'], ['für das', 'fürs'], ['um das', 'ums']];

  function norm(s) {
    var t = String(s == null ? '' : s).toLowerCase().trim();
    t = t.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u')
      .replace(/[.,!?;:„“"'’()\[\]\-–—_\/]/g, ' ')
      .replace(/\s+/g, ' ').trim();
    ALIAS.forEach(function (p) { if (t === p[0]) t = p[1]; });
    return t;
  }
  function vars(s) {
    var n = norm(s), out = [];
    if (!n) return out;
    out.push(n);
    var b = n.replace(ART, '');
    if (b && b !== n) out.push(b);
    return out;
  }
  function eq(u, g) {
    var list = (g == null) ? [] : (typeof g === 'string' ? [g] : g.slice());
    var uv = vars(u);
    if (!uv.length) return false;
    for (var i = 0; i < list.length; i++) {
      var gv = vars(list[i]);
      for (var k = 0; k < gv.length; k++) if (uv.indexOf(gv[k]) > -1) return true;
    }
    return false;
  }
  function answersOf(it) {
    var g = it.g == null ? [] : (typeof it.g === 'string' ? [it.g] : it.g.slice());
    return g.concat(it.alt || []);
  }
  function firstAns(it) { var a = answersOf(it); return a.length ? a[0] : ''; }

  function writePts(a, txt) {
    txt = String(txt || '');
    var n = norm(txt);
    if (n && n === norm(a.model || '')) return a.pts;            /* the model answer is always full marks */
    var w = (txt.trim().match(/\S+/g) || []).length;
    if (w < a.min) return Math.round(a.pts * Math.min(1, w / a.min) * 0.6);
    var model = norm(a.model || '');
    var list = (a.hits || []).filter(function (h) { return model.indexOf(norm(h)) > -1; });
    var need = list.length || 1, hits = 0;
    list.forEach(function (h) { if (n.indexOf(norm(h)) > -1) hits++; });
    return Math.round(a.pts * Math.min(1, 0.7 + 0.3 * hits / need));
  }

  /* grade(P, answers) → {score, parts, items:[{key,ok,pts,max,ans,correct,why}], byKey} */
  function grade(P, ans) {
    ans = ans || {};
    var res = { score: 0, parts: {}, items: [], byKey: {} };
    (P.teile || []).forEach(function (t) {
      var pts = 0;
      (t.aufgaben || []).forEach(function (a) {
        if (a.type === 'write') {
          var wk = t.key + ':write', wp = writePts(a, ans[wk]);
          var wi = { key: wk, ok: wp >= Math.round(a.pts * 0.7), pts: wp, max: a.pts, ans: ans[wk] || '', correct: a.model || '', why: '' };
          res.items.push(wi); res.byKey[wk] = wi; pts += wp; return;
        }
        var good = 0, tot = (a.items || []).length;
        (a.items || []).forEach(function (it, i) {
          var key = t.key + ':' + a.n + ':' + i, ok;
          if (a.type === 'mix') {
            ok = (ans[key] !== '' && ans[key] != null && String(ans[key]) === String(it.correct));
          } else {
            ok = eq(ans[key], answersOf(it));
          }
          if (ok) good++;
          var row = {
            key: key, ok: ok, ans: ans[key] == null ? '' : ans[key],
            pts: ok ? 1 : 0, max: 1,
            correct: a.type === 'mix' ? (it.options || [])[it.correct] : firstAns(it),
            why: it.why || ''
          };
          res.items.push(row); res.byKey[key] = row;
        });
        pts += Math.round(a.pts * good / (tot || 1));
      });
      res.parts[t.key] = pts; res.score += pts;
    });
    return res;
  }

  window.EX22 = { norm: norm, eq: eq, grade: grade, writePts: writePts, answersOf: answersOf };

  /* ================= renderer ================= */
  var P = window.PRUEFUNG;
  if (!P) return;
  var root = document.getElementById('app');
  if (!root) return;
  var host = document.createElement('div');
  root.appendChild(host);
  var M = P.meta;
  var KEY = 'ex22-' + M.id;

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function de(s) { return '<span class="de">' + esc(s) + '</span>'; }
  function arDe(s) {
    return esc(s).replace(/[A-Za-zÄÖÜäöüß0-9][A-Za-zÄÖÜäöüß0-9 .,!?'’\-]*/g, function (m) { return '<bdi>' + m + '</bdi>'; });
  }

  var ST = { a: {}, started: Date.now(), submitted: false, score: 0, parts: {} };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw && raw.a) ST = raw; } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }
  function passes() { try { return JSON.parse(localStorage.getItem('a22pass') || '{}'); } catch (e) { return {}; } }
  function setPass(id, score) { var p = passes(); p[id] = Math.max(p[id] || 0, score); try { localStorage.setItem('a22pass', JSON.stringify(p)); } catch (e) { } }

  function xp(n, key) {
    var total = parseInt(localStorage.getItem('xp') || '0', 10), done = {};
    try { done = JSON.parse(localStorage.getItem('xpDone') || '{}'); } catch (e) { }
    if (done[key]) return false;
    done[key] = Date.now(); total += n;
    localStorage.setItem('xp', String(total)); localStorage.setItem('xpDone', JSON.stringify(done));
    if (window.LB && window.LB.sync) { try { window.LB.sync(total, Object.keys(done)); } catch (e) { } }
    return true;
  }

  var GR = grade(P, ST.a);   /* recomputed on submit */

  /* ---------- hero ---------- */
  var hero = el('div', 'hero-box',
    '<h1>' + esc(M.level) + ' · ' + esc(M.title) + '</h1>' +
    '<p dir="ltr">' + esc(M.subtitle) + ' · ' + M.total + ' Punkte · ' + M.minutes + ' Minuten</p>' +
    '<p>' + esc(M.ar) + '</p>' +
    '<div class="chips"><span class="chip" dir="ltr">' + M.total + ' Punkte</span><span class="chip" dir="ltr">' + M.minutes + ' Minuten</span><span class="chip" dir="ltr">Bestehen ab ' + M.pass + '</span></div>');
  host.appendChild(hero);

  if (!ST.started || ST.submitted) ST.started = ST.started || Date.now();
  /* A stale attempt (page opened long ago) must never auto-submit on load — restart the clock. */
  if (!ST.submitted && Date.now() - ST.started > M.minutes * 60000) { ST.started = Date.now(); save(); }
  var clock = el('p', 'note');
  host.appendChild(clock);
  function tick() {
    if (ST.submitted) { clock.innerHTML = '<b>Zeit: ' + Math.max(1, Math.round(((ST.finished || Date.now()) - ST.started) / 60000)) + ' Minuten</b>'; return; }
    var m = Math.floor((Date.now() - ST.started) / 60000);
    clock.innerHTML = '<b>Zeit: ' + m + ' / ' + M.minutes + ' Minuten</b>';
    /* only while the page is actually in front of the user, never from a background reload */
    if (m >= M.minutes && document.visibilityState === 'visible') submit(true);
  }
  var timer = setInterval(tick, 15000);

  /* ---------- tabs ---------- */
  var tabs = el('div', 'ex-tabs');
  host.appendChild(tabs);
  var views = el('div');
  host.appendChild(views);
  var cur = 0;
  function drawTabs() {
    tabs.innerHTML = '';
    P.teile.forEach(function (t, i) {
      var b = el('button', 'ex-tab' + (i === cur ? ' on' : ''), '<b>' + (i + 1) + '</b><span>' + esc(t.name) + '</span><small dir="ltr">' + t.pts + ' P.</small>');
      b.type = 'button';
      b.onclick = function () { cur = i; drawTabs(); drawViews(); };
      tabs.appendChild(b);
    });
  }

  /* ---------- answer store ---------- */
  function A(key) { if (ST.a[key] == null) ST.a[key] = ''; return ST.a[key]; }
  function setA(key, v) { ST.a[key] = v; save(); }

  function aufPts(teil, a) {
    var pre = teil.key + ':' + a.n + ':', w = teil.key + ':write', s = 0;
    GR.items.forEach(function (r) {
      if (r.key.indexOf(pre) === 0 || r.key === w) s += r.pts;
    });
    return s;
  }

  /* word bank for a "choose from the list" task: every answer once, in a stable scrambled order */
  function bankFor(a) {
    if (a.type === 'gapbox' && a.box && a.box.length) return a.box.slice();
    var seen = {}, out = [];
    (a.items || []).forEach(function (it) {
      answersOf(it).forEach(function (w) {
        var k = norm(w);
        if (!seen[k]) { seen[k] = 1; out.push(w); }
      });
    });
    return out.sort(function (x, y) { return hash(x) - hash(y); });
  }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }

  function drawAufgabe(teil, a) {
    var c = el('section', 'card');
    c.appendChild(el('p', 'label', 'Aufgabe ' + a.n + ' · ' + esc(teil.name) + ' · ' + a.pts + ' Punkte'));
    c.appendChild(el('h2', '', '<span dir="ltr">' + esc(a.title) + '</span>'));
    if (a.de) c.appendChild(el('p', 'de-line', '<span dir="ltr">' + esc(a.de) + '</span>'));
    if (a.ar) c.appendChild(el('p', 'note', esc(a.ar)));

    var choose = (a.type === 'gapbox' || a.type === 'gap');
    var bank = choose ? bankFor(a) : null;
    if (choose) {
      var box = el('div', 'ex-box');
      box.appendChild(el('p', 'ex-boxtitle', 'Wörter'));
      var wrap = el('div', 'ex-chips');
      bank.forEach(function (w) { wrap.appendChild(el('span', 'ex-chip', de(w))); });
      box.appendChild(wrap);
      c.appendChild(box);
    }

    var list = el('div', 'ex-list');
    a.items.forEach(function (it, i) {
      var key = teil.key + ':' + a.n + ':' + i;
      var row = el('div', 'ex-item');
      var row2 = el('div', 'ex-qrow');
      row2.appendChild(el('p', 'ex-q', '<b>' + (i + 1) + '.</b> ' + (a.type === 'mix' ? de(it.q) : de(it.t).replace('___', '<i class="gapmark">___</i>'))));
      var rec = GR.byKey[key];

      if (a.type === 'mix') {
        var opts = el('div', 'ex-opts');
        it.options.forEach(function (o, k) {
          var cls = 'opt';
          if (ST.submitted) { if (k === it.correct) cls += ' ok'; else if (String(A(key)) === String(k)) cls += ' no'; }
          else if (String(A(key)) === String(k)) cls += ' sel';
          var b = el('button', cls, de(o));
          b.type = 'button';
          b.onclick = function () {
            if (ST.submitted) return;
            setA(key, k); refresh();
          };
          opts.appendChild(b);
        });
        row2.appendChild(opts);
      } else {
        var sel = document.createElement('select');
        sel.className = 'ex-sel'; sel.dir = 'ltr';
        var o0 = document.createElement('option'); o0.value = ''; o0.textContent = '— bitte wählen —'; sel.appendChild(o0);
        var seen = {};
        bank.concat(answersOf(it)).forEach(function (w) {
          var kk = norm(w);
          if (seen[kk]) return; seen[kk] = 1;
          var o = document.createElement('option'); o.value = w; o.textContent = w; sel.appendChild(o);
        });
        sel.value = A(key) || '';
        if (ST.submitted) {
          sel.disabled = true;
          sel.className = 'ex-sel ' + (rec && rec.ok ? 'ok' : 'no');
        } else {
          sel.onchange = function () { setA(key, sel.value); };
        }
        row2.appendChild(sel);
      }
      row.appendChild(row2);

      if (ST.submitted && rec && !rec.ok) {
        row.appendChild(el('p', 'ex-ans', '<b>الإجابة الصح:</b> ' + de(rec.correct || '') +
          (rec.why ? ' — <span class="why">' + arDe(rec.why) + '</span>' : '')));
      }
      list.appendChild(row);
    });
    c.appendChild(list);
    if (ST.submitted) c.appendChild(el('p', 'ex-ptsline', 'النقاط: <b dir="ltr">' + aufPts(teil, a) + ' / ' + a.pts + '</b>'));
    return c;
  }

  function drawWrite(teil, a) {
    var c = el('section', 'card');
    c.appendChild(el('p', 'label', 'Aufgabe ' + a.n + ' · ' + esc(teil.name) + ' · ' + a.pts + ' Punkte'));
    c.appendChild(el('h2', '', '<span dir="ltr">' + esc(a.title) + '</span>'));
    c.appendChild(el('p', 'de-line', '<span dir="ltr">' + esc(a.de) + '</span>'));
    c.appendChild(el('p', 'note', esc(a.ar)));
    var t = el('textarea', 'ex-ta'); t.dir = 'ltr'; t.rows = 8;
    t.value = A(teil.key + ':write');
    t.oninput = function () { setA(teil.key + ':write', t.value); };
    if (ST.submitted) t.disabled = true;
    c.appendChild(t);
    var count = el('p', 'note', '');
    function paint() {
      var w = (t.value.trim().match(/\S+/g) || []).length;
      count.innerHTML = w + ' Wörter' + (w >= a.min ? ' ✅' : ' — mindestens ' + a.min);
    }
    t.addEventListener('input', paint); paint();
    c.appendChild(count);
    if (ST.submitted) {
      c.appendChild(el('p', 'ex-ptsline', 'النقاط: <b dir="ltr">' + aufPts(teil, a) + ' / ' + a.pts + '</b>'));
      c.appendChild(el('div', 'ex-model', '<p class="label">Musterlösung</p><p dir="ltr">' + esc(a.model) + '</p>'));
    }
    return c;
  }

  function drawViews() {
    views.innerHTML = '';
    var t = P.teile[cur];
    var head = el('div', 'hero-box small', '<h2>' + esc(t.name) + '</h2><p>' + esc(t.ar) + '</p><p class="note">' + esc(t.intro) + '</p>');
    views.appendChild(head);
    t.aufgaben.forEach(function (a) {
      a._teil = t.key;
      views.appendChild(a.type === 'write' ? drawWrite(t, a) : drawAufgabe(t, a));
    });
  }

  function refresh() { drawTabs(); drawViews(); drawFooter(); }

  /* ---------- footer: submit / result ---------- */
  var foot = el('div', 'ex-foot');
  host.appendChild(foot);
  function drawFooter() {
    foot.innerHTML = '';
    if (!ST.submitted) {
      var b = el('button', 'btn ex-submit', 'Abgeben — سلّم الامتحان');
      b.type = 'button';
      b.onclick = function () { submit(false); };
      foot.appendChild(b);
      foot.appendChild(el('p', 'note', 'النقاط بتتحسب مرة واحدة، وبتفتح الفصل اللي بعده لما تنجح.'));
      return;
    }
    var r = el('div', 'ex-result');
    var ok = ST.score >= M.pass;
    r.appendChild(el('p', 'label', 'Ergebnis'));
    r.appendChild(el('h2', '', (ok ? '✅ ' : '❌ ') + '<span dir="ltr">' + ST.score + ' / ' + M.total + ' Punkte</span>'));
    var lines = el('div', 'ex-parts');
    P.teile.forEach(function (t) {
      lines.appendChild(el('p', 'ex-partline', esc(t.name) + ': <b>' + (ST.parts[t.key] || 0) + ' / ' + t.pts + '</b>'));
    });
    r.appendChild(lines);
    var msg = el('div', 'ex-msg');
    var weakest = null;
    P.teile.forEach(function (t) {
      var pct = (ST.parts[t.key] || 0) / t.pts;
      if (!weakest || pct < weakest.pct) weakest = { t: t, pct: pct };
    });
    var focus = (M.focus && M.focus[weakest.t.key]) || weakest.t.name;
    if (ok) {
      msg.appendChild(el('p', 'good', '<b dir="ltr">' + esc(M.msgPass) + '</b>'));
      msg.appendChild(el('p', '', '<span dir="ltr">Dein nächstes Ziel: ' + esc(focus) + '. ' + esc(M.msgPassTip || '') + '</span>'));
      if (M.unlock) {
        var nxt = el('a', 'btn nextbtn', 'Weiter zu Kapitel ' + M.unlock + ' →'); nxt.href = 'kapitel-' + M.unlock + '.html';
        msg.appendChild(nxt);
      } else {
        var back2 = el('a', 'btn nextbtn', 'Zurück zur Plattform →'); back2.href = 'platform.html';
        msg.appendChild(back2);
      }
    } else {
      msg.appendChild(el('p', 'bad-t', '<b dir="ltr">' + esc(M.msgFail) + '</b>'));
      msg.appendChild(el('p', '', '<span dir="ltr">Schau dir noch einmal ' + esc(focus) + ' an und versuch es dann noch einmal. Du schaffst das!</span>'));
    }
    r.appendChild(msg);
    foot.appendChild(r);
    var again = el('button', 'btn', 'Noch einmal versuchen');
    again.type = 'button';
    again.onclick = function () { localStorage.removeItem(KEY); location.reload(); };
    foot.appendChild(again);
  }

  function submit(auto) {
    if (ST.submitted) return;
    ST.submitted = true; ST.finished = Date.now();
    GR = grade(P, ST.a);
    ST.score = GR.score; ST.parts = GR.parts;
    if (ST.score >= M.pass) { setPass(M.id, ST.score); xp(40, 'ex22-' + M.id); }
    save(); clearInterval(timer); tick(); refresh();
    foot.scrollIntoView({ behavior: 'smooth' });
  }

  drawTabs(); drawViews(); drawFooter(); tick();
  if (ST.submitted) { clearInterval(timer); refresh(); }
})();
