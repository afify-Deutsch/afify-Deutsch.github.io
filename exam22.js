/* A2.2 tests — interactive exam renderer. Runs on a22-pruefung-*.html (data-page="exam").
   Data: window.PRUEFUNG = {meta:{...}, teile:[...]} in a22-p78.js / a22-p910.js / a22-p712.js.
   Types: 'mix' (multiple choice), 'gapbox' (word box), 'gap' (one gap per item), 'write' (free text). */
(function () {
  var P = window.PRUEFUNG;
  if (!P) return;
  var root = document.getElementById('app');
  var host = document.createElement('div');
  root.appendChild(host);
  var M = P.meta;
  var KEY = 'ex22-' + M.id;

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function de(s) { return '<span class="de">' + esc(s) + '</span>'; }
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/[.,!?;:„“"'’()\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function eq(u, list) { var n = norm(u); if (!n) return false; for (var i = 0; i < list.length; i++) { if (norm(list[i]) === n) return true; } return false; }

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

  /* ---------- theme toggle + back link ---------- */
  var bar = el('div', 'topbar');
  var back = el('a', 'btn backbtn', '← كل الفصول'); back.href = 'platform.html'; bar.appendChild(back);
  var xpe = el('span', 'pill xp', '⚡ XP ' + (localStorage.getItem('xp') || 0)); bar.appendChild(xpe);
  var tb = el('button', 'pill', '🌙 ليلي'); tb.type = 'button';
  tb.onclick = function () {
    var d = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', d);
    try { localStorage.setItem('theme', d); } catch (e) { }
    tb.textContent = d === 'dark' ? '🌙 ليلي' : '☀️ نهاري';
  };
  bar.appendChild(tb);
  host.appendChild(bar);

  /* ---------- hero ---------- */
  var hero = el('div', 'hero-box',
    '<h1>' + esc(M.level) + ' · ' + esc(M.title) + '</h1>' +
    '<p dir="ltr">' + esc(M.subtitle) + ' · ' + M.total + ' Punkte · ' + M.minutes + ' Minuten</p>' +
    '<p>' + esc(M.ar) + '</p>' +
    '<div class="chips"><span class="chip" dir="ltr">' + M.total + ' Punkte</span><span class="chip" dir="ltr">' + M.minutes + ' Minuten</span><span class="chip" dir="ltr">Bestehen ab ' + M.pass + '</span></div>');
  host.appendChild(hero);

  if (!ST.started || ST.submitted) ST.started = ST.started || Date.now();
  var clock = el('p', 'note');
  host.appendChild(clock);
  function tick() {
    if (ST.submitted) { clock.innerHTML = '<b>Zeit: ' + Math.max(1, Math.round(((ST.finished || Date.now()) - ST.started) / 60000)) + ' Minuten</b>'; return; }
    var m = Math.floor((Date.now() - ST.started) / 60000);
    clock.innerHTML = '<b>Zeit: ' + m + ' / ' + M.minutes + ' Minuten</b>';
    if (m >= M.minutes) submit(true);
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

  function itemPoints(teil, a) {
    var good = 0, tot = a.items.length;
    a.items.forEach(function (it, i) {
      var key = teil.key + ':' + a.n + ':' + i;
      if (a.type === 'mix') { if (String(A(key)) === String(it.correct)) good++; }
      else { if (eq(A(key), it.g)) good++; }
    });
    return Math.round(a.pts * good / tot);
  }

  function drawAufgabe(teil, a) {
    var c = el('section', 'card');
    c.appendChild(el('p', 'label', 'Aufgabe ' + a.n + ' · ' + esc(teil.name) + ' · ' + a.pts + ' Punkte'));
    c.appendChild(el('h2', '', esc(a.title)));
    if (a.de) c.appendChild(el('p', 'de-line', de(a.de)));
    if (a.ar) c.appendChild(el('p', 'note', esc(a.ar)));
    if (a.type === 'gapbox' && a.box) {
      var box = el('div', 'ex-box');
      a.box.forEach(function (w) { box.appendChild(el('span', 'ex-chip', de(w))); });
      c.appendChild(box);
    }
    var list = el('div', 'ex-list');
    a.items.forEach(function (it, i) {
      var key = teil.key + ':' + a.n + ':' + i;
      var row = el('div', 'ex-item');
      row.appendChild(el('p', 'ex-q', '<b>' + (i + 1) + '.</b> ' + (a.type === 'mix' ? de(it.q) : de(it.t).replace('___', '<i class="gapmark">___</i>'))));
      if (a.type === 'mix') {
        var opts = el('div', 'ex-opts');
        it.options.forEach(function (o, k) {
          var b = el('button', 'opt' + (String(A(key)) === String(k) ? ' sel' : ''), de(o));
          b.type = 'button';
          b.onclick = function () {
            if (ST.submitted) return;
            setA(key, k); refresh();
          };
          opts.appendChild(b);
        });
        row.appendChild(opts);
      } else {
        var inp = el('input', 'ex-in'); inp.type = 'text'; inp.dir = 'ltr'; inp.value = A(key);
        inp.placeholder = '…';
        inp.oninput = function () { setA(key, inp.value); };
        if (ST.submitted) { inp.disabled = true; inp.className = 'ex-in ' + (eq(A(key), it.g) ? 'ok' : 'no'); }
        row.appendChild(inp);
      }
      list.appendChild(row);
    });
    c.appendChild(list);
    if (ST.submitted) c.appendChild(el('p', 'ex-ptsline', 'النقاط: <b>' + itemPoints(teil, a) + ' / ' + a.pts + '</b>'));
    return c;
  }

  function drawWrite(teil, a) {
    var c = el('section', 'card');
    c.appendChild(el('p', 'label', 'Aufgabe ' + a.n + ' · ' + esc(teil.name) + ' · ' + a.pts + ' Punkte'));
    c.appendChild(el('h2', '', esc(a.title)));
    c.appendChild(el('p', 'de-line', de(a.de)));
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
      c.appendChild(el('p', 'ex-ptsline', 'النقاط: <b>' + writePoints(a) + ' / ' + a.pts + '</b>'));
      c.appendChild(el('div', 'ex-model', '<p class="label">Musterlösung</p><p dir="ltr">' + esc(a.model) + '</p>'));
    }
    return c;
  }
  function writePoints(a) {
    var txt = String(A(a._teil + ':write') || '');
    var w = (txt.trim().match(/\S+/g) || []).length;
    if (w < a.min) return Math.round(a.pts * Math.min(1, w / a.min) * 0.6);
    var hits = 0; (a.hits || []).forEach(function (h) { if (norm(txt).indexOf(norm(h)) > -1) hits++; });
    var need = (a.hits || []).length || 1;
    return Math.round(a.pts * Math.min(1, 0.7 + 0.3 * hits / need));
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
    r.appendChild(el('h2', '', (ok ? '✅ ' : '❌ ') + ST.score + ' / ' + M.total + ' Punkte'));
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
      msg.appendChild(el('p', 'good', '<b>' + esc(M.msgPass) + '</b>'));
      msg.appendChild(el('p', '', 'Dein nächstes Ziel: ' + esc(focus) + '. ' + esc(M.msgPassTip || '')));
      if (M.unlock) {
        var nxt = el('a', 'btn nextbtn', 'Weiter zu Kapitel ' + M.unlock + ' →'); nxt.href = 'kapitel-' + M.unlock + '.html';
        msg.appendChild(nxt);
      } else {
        var back2 = el('a', 'btn nextbtn', 'Zurück zur Plattform →'); back2.href = 'platform.html';
        msg.appendChild(back2);
      }
    } else {
      msg.appendChild(el('p', 'bad-t', '<b>' + esc(M.msgFail) + '</b>'));
      msg.appendChild(el('p', '', 'Schau dir noch einmal ' + esc(focus) + ' an und versuch es dann noch einmal. Du schaffst das!'));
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
    ST.score = 0; ST.parts = {};
    P.teile.forEach(function (t) {
      var pts = 0;
      t.aufgaben.forEach(function (a) {
        a._teil = t.key;
        pts += (a.type === 'write') ? writePoints(a) : itemPoints(t, a);
      });
      ST.parts[t.key] = pts; ST.score += pts;
    });
    if (ST.score >= M.pass) { setPass(M.id, ST.score); xp(40, 'ex22-' + M.id); }
    save(); clearInterval(timer); tick(); refresh();
    foot.scrollIntoView({ behavior: 'smooth' });
  }

  drawTabs(); drawViews(); drawFooter(); tick();
  if (ST.submitted) { clearInterval(timer); refresh(); }
})();
