/* Zaker core: scheduler, import parser, stats. Pure functions, no DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZakerCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var MIN = 60000, DAY = 86400000;
  var STEPS = [1, 10]; // learning steps in minutes

  function startOfDay(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function endOfDay(t) { var d = new Date(t); d.setHours(23, 59, 59, 999); return d.getTime(); }
  function dayKey(t) {
    var d = new Date(t), m = d.getMonth() + 1, dd = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd;
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  function newCard(deck, front, back, now) {
    now = now || Date.now();
    return { id: uid(), deck: deck, front: front, back: back, created: now,
      state: 'new', step: 0, due: 0, ivl: 0, ease: 2.5, reps: 0, lapses: 0, last: 0 };
  }

  // rating: 0 again, 1 hard, 2 good, 3 easy. Returns a NEW card object.
  function grade(card, rating, now) {
    now = now || Date.now();
    var c = Object.assign({}, card);
    c.reps = (c.reps || 0) + 1;
    c.last = now;
    if (c.state === 'new' || c.state === 'learn') {
      var step = c.state === 'new' ? 0 : c.step;
      if (rating === 0) { c.state = 'learn'; c.step = 0; c.due = now + STEPS[0] * MIN; }
      else if (rating === 1) { c.state = 'learn'; c.step = step; c.due = now + Math.max(STEPS[step], 1) * MIN * (step === 0 ? 1.5 : 1); }
      else if (rating === 2) {
        if (step + 1 >= STEPS.length) graduate(c, 1, now);
        else { c.state = 'learn'; c.step = step + 1; c.due = now + STEPS[step + 1] * MIN; }
      } else graduate(c, 4, now);
      return c;
    }
    // review
    if (rating === 0) {
      c.lapses = (c.lapses || 0) + 1;
      c.ease = Math.max(1.3, c.ease - 0.2);
      c.ivl = Math.max(1, Math.round(c.ivl * 0.25));
      c.state = 'learn'; c.step = 0; c.due = now + STEPS[0] * MIN;
    } else if (rating === 1) {
      c.ease = Math.max(1.3, c.ease - 0.15);
      c.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * 1.2));
      c.due = startOfDay(now) + c.ivl * DAY;
    } else if (rating === 2) {
      c.ivl = Math.max(c.ivl + 1, Math.round(c.ivl * c.ease));
      c.due = startOfDay(now) + c.ivl * DAY;
    } else {
      c.ease = c.ease + 0.15;
      c.ivl = Math.max(c.ivl + 2, Math.round(c.ivl * c.ease * 1.3));
      c.due = startOfDay(now) + c.ivl * DAY;
    }
    return c;
  }
  function graduate(c, ivl, now) {
    c.state = 'review'; c.step = 0; c.ivl = ivl; c.due = startOfDay(now) + ivl * DAY;
  }

  // Human label for the next interval, in {n, unit} form.
  function nextInterval(card, rating, now) {
    now = now || Date.now();
    var n = grade(card, rating, now);
    if (n.state === 'learn') return { n: Math.max(1, Math.round((n.due - now) / MIN)), unit: 'm' };
    var d = n.ivl;
    if (d >= 365) return { n: Math.round(d / 36.5) / 10, unit: 'y' };
    if (d >= 30) return { n: Math.round(d / 3) / 10, unit: 'mo' };
    return { n: d, unit: 'd' };
  }

  function isDue(card, now) {
    if (card.state === 'new') return false;
    if (card.state === 'learn') return card.due <= now + 20 * MIN;
    return card.due <= endOfDay(now);
  }

  // Build a study queue for a set of cards. newLeft: how many new cards allowed.
  function buildQueue(cards, now, newLeft, maxReviews) {
    now = now || Date.now();
    var learn = cards.filter(function (c) { return c.state === 'learn' && isDue(c, now); })
      .sort(function (a, b) { return a.due - b.due; });
    var rev = cards.filter(function (c) { return c.state === 'review' && isDue(c, now); })
      .sort(function (a, b) { return a.due - b.due; }).slice(0, maxReviews || 200);
    var nw = cards.filter(function (c) { return c.state === 'new'; })
      .sort(function (a, b) { return a.created - b.created; }).slice(0, Math.max(0, newLeft));
    return learn.concat(rev, nw);
  }

  function counts(cards, now, newLeft) {
    now = now || Date.now();
    var learn = 0, due = 0, nw = 0;
    cards.forEach(function (c) {
      if (c.state === 'new') nw++;
      else if (c.state === 'learn') { if (isDue(c, now)) learn++; }
      else if (isDue(c, now)) due++;
    });
    return { learn: learn, due: due, fresh: Math.min(nw, Math.max(0, newLeft)), newTotal: nw, total: cards.length };
  }

  // ---------- Import parser ----------
  var DELIMS = ['\t', ' :: ', '::', ' | ', '|', ';', '؛', ' - ', ' – ', ' — ', ',', '،'];

  function splitCsvLine(line, d) {
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"' && cur === '') q = true;
      else if (line.substr(i, d.length) === d) { out.push(cur); cur = ''; i += d.length - 1; if (out.length === 1) { cur = line.slice(i + 1); break; } }
      else cur += ch;
    }
    out.push(cur);
    return out;
  }

  function detectDelimiter(lines) {
    if (!lines.length) return '\t';
    for (var i = 0; i < DELIMS.length; i++) {
      var d = DELIMS[i], hit = 0;
      for (var j = 0; j < lines.length; j++) if (lines[j].indexOf(d) > 0) hit++;
      if (hit / lines.length >= 0.6) return d;
    }
    return null;
  }

  function parseImport(text, opts) {
    opts = opts || {};
    var raw = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/);
    var lines = raw.map(function (l) { return l.replace(/\s+$/, ''); })
      .filter(function (l) { return l.trim() && l.trim()[0] !== '#'; });
    var delim = opts.delimiter && opts.delimiter !== 'auto' ? opts.delimiter : detectDelimiter(lines);
    var cards = [], bad = 0, dup = 0, seen = {};
    (opts.existing || []).forEach(function (f) { seen[norm(f)] = 1; });
    lines.forEach(function (line) {
      if (delim === null) { bad++; return; }
      var parts = splitCsvLine(line, delim);
      var f = (parts[0] || '').trim(), b = parts.slice(1).join(delim).trim();
      if (b.length > 1 && b[0] === '"' && b[b.length - 1] === '"') b = b.slice(1, -1).replace(/""/g, '"');
      b = b.replace(/\\n/g, '\n');
      if (!f || !b) { bad++; return; }
      var k = norm(f);
      if (seen[k]) { dup++; return; }
      seen[k] = 1;
      cards.push({ front: f, back: b });
    });
    return { cards: cards, bad: bad, dup: dup, delimiter: delim, lines: lines.length };
  }
  function norm(s) {
    return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/\s+/g, ' ').trim();
  }

  function exportText(cards) {
    return cards.map(function (c) {
      return c.front.replace(/\t|\n/g, ' ') + '\t' + c.back.replace(/\t/g, ' ').replace(/\n/g, '\\n');
    }).join('\n');
  }

  // ---------- Stats ----------
  function addLog(log, now, rating, wasNew) {
    var k = dayKey(now), e = log[k] || (log[k] = { n: 0, ok: 0, fresh: 0 });
    e.n++; if (rating > 0) e.ok++; if (wasNew) e.fresh++;
    return log;
  }
  function streak(log, now) {
    var s = 0, t = startOfDay(now);
    if (!log[dayKey(t)]) t -= DAY; // today not yet studied does not break streak
    while (log[dayKey(t)] && log[dayKey(t)].n > 0) { s++; t -= DAY; }
    return s;
  }
  function lastDays(log, now, n) {
    var out = [], t = startOfDay(now);
    for (var i = n - 1; i >= 0; i--) {
      var k = dayKey(t - i * DAY), e = log[k] || { n: 0, ok: 0 };
      out.push({ key: k, n: e.n, ok: e.ok, ts: t - i * DAY });
    }
    return out;
  }
  function maturity(cards) {
    var m = { fresh: 0, learn: 0, young: 0, mature: 0 };
    cards.forEach(function (c) {
      if (c.state === 'new') m.fresh++;
      else if (c.state === 'learn') m.learn++;
      else if (c.ivl >= 21) m.mature++; else m.young++;
    });
    return m;
  }
  function retention(log) {
    var n = 0, ok = 0;
    Object.keys(log).forEach(function (k) { n += log[k].n; ok += log[k].ok; });
    return n ? Math.round(ok / n * 100) : null;
  }
  // forecast: due counts for the next n days (review cards only)
  function forecast(cards, now, n) {
    var out = [], base = startOfDay(now);
    for (var i = 0; i < n; i++) out.push(0);
    cards.forEach(function (c) {
      if (c.state !== 'review') return;
      var d = Math.round((startOfDay(c.due) - base) / DAY);
      if (d < 0) d = 0;
      if (d < n) out[d]++;
    });
    return out;
  }

  return { MIN: MIN, DAY: DAY, STEPS: STEPS, startOfDay: startOfDay, endOfDay: endOfDay, dayKey: dayKey, uid: uid,
    newCard: newCard, grade: grade, nextInterval: nextInterval, isDue: isDue, buildQueue: buildQueue, counts: counts,
    parseImport: parseImport, detectDelimiter: detectDelimiter, exportText: exportText, norm: norm,
    addLog: addLog, streak: streak, lastDays: lastDays, maturity: maturity, retention: retention, forecast: forecast };
});
