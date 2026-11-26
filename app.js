/* Zaker UI. Everything runs in the browser; data lives in localStorage. */
(function () {
  'use strict';
  var Z = window.ZakerCore, KEY = 'zaker.v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };

  // ---------- i18n ----------
  var T = {
    ar: {
      decks: 'المجموعات', stats: 'الإحصائيات', settings: 'الإعدادات', today: 'اليوم', due: 'مستحقة', fresh: 'جديدة', learning: 'قيد التعلم',
      cards: 'بطاقات', card: 'بطاقة', streak: 'أيام متتالية', study: 'ذاكر', studyAll: 'ذاكر كل شيء', newDeck: 'مجموعة جديدة',
      importText: 'استيراد من نص', deckName: 'اسم المجموعة', create: 'إنشاء', cancel: 'إلغاء', save: 'حفظ', del: 'حذف', edit: 'تعديل',
      rename: 'إعادة تسمية', addCard: 'إضافة بطاقة', front: 'الوجه (السؤال)', back: 'الظهر (الجواب)', search: 'ابحث في البطاقات',
      empty: 'ابدأ بأول مجموعة', emptySub: 'أنشئ مجموعة، أو استورد قائمة من ملف نصي، أو جرّب مجموعة جاهزة.', sample: 'جرّب مجموعة جاهزة',
      noCards: 'لا توجد بطاقات هنا بعد.', showAnswer: 'أظهر الجواب', again: 'مرة أخرى', hard: 'صعبة', good: 'جيدة', easy: 'سهلة',
      undo: 'تراجع', exit: 'خروج', allDone: 'أحسنت! خلصت مراجعة اليوم', allDoneSub: 'ارجع لاحقاً، البطاقات القادمة تظهر في موعدها.',
      reviewed: 'تمت مراجعتها', accuracy: 'نسبة الإجابات الصحيحة', back2: 'رجوع', nothingDue: 'لا توجد بطاقات مستحقة الآن.',
      importHint: 'سطر لكل بطاقة: الوجه ثم فاصل ثم الجواب. الفواصل المدعومة: Tab ، ; ، | ، :: ، - ، فاصلة. الأسطر التي تبدأ بـ # تُتجاهل.',
      intoDeck: 'إلى المجموعة', newDeckOpt: '+ مجموعة جديدة', delim: 'الفاصل', auto: 'تلقائي', pasteHere: 'الصق القائمة هنا...', pickFile: 'اختر ملفاً نصياً',
      preview: 'معاينة', willAdd: 'ستُضاف', dups: 'مكررة', bad: 'أسطر غير صالحة', doImport: 'استيراد', imported: 'تم استيراد', skipped: 'تم تخطي',
      detected: 'الفاصل المكتشف', tab: 'Tab', export: 'تصدير نص', backup: 'نسخة احتياطية', restore: 'استرجاع', reset: 'مسح كل البيانات',
      newPerDay: 'عدد البطاقات الجديدة يومياً', language: 'اللغة', theme: 'المظهر', light: 'فاتح', dark: 'داكن', data: 'بياناتك',
      dataNote: 'كل شيء محفوظ في متصفحك فقط، لا حسابات ولا خوادم. انسخ احتياطياً بانتظام، لأن مسح بيانات المتصفح يمسحها.',
      confirmDel: 'هل أنت متأكد؟', confirmDeck: 'سيتم حذف المجموعة وكل بطاقاتها.', confirmReset: 'سيتم مسح كل المجموعات والسجل نهائياً.',
      retention: 'نسبة التذكر', totalReviews: 'إجمالي المراجعات', last14: 'آخر ١٤ يوماً', maturity: 'مستوى البطاقات', forecast: 'المستحق خلال ٧ أيام',
      mature: 'راسخة', young: 'حديثة', total: 'المجموع', nextDue: 'التالية', newCardLbl: 'جديدة', learnLbl: 'تعلّم', reviewLbl: 'مراجعة',
      m: 'د', d: 'ي', mo: 'ش', y: 'س', saved: 'تم الحفظ', deleted: 'تم الحذف', restored: 'تم الاسترجاع', badFile: 'ملف غير صالح',
      needBoth: 'اكتب الوجه والظهر', dupCard: 'هذه البطاقة موجودة', offline: 'يعمل بدون إنترنت', sampleName: 'إنجليزي أساسي',
      exportDone: 'تم تنزيل الملف', noDeckName: 'اكتب اسماً', export2: 'تصدير', studyDeck: 'ذاكر المجموعة', cardsCount: function (n) { return num(n) + ' بطاقة'; },
      reveal: 'مسافة لإظهار الجواب', reverse: 'عكس الاتجاه (الجواب أولاً)', reverseOn: 'الاتجاه معكوس', moreIn: 'بعد', keys: 'اختصارات: مسافة، ١-٤، Z للتراجع'
    },
    en: {
      decks: 'Decks', stats: 'Stats', settings: 'Settings', today: 'Today', due: 'Due', fresh: 'New', learning: 'Learning',
      cards: 'cards', card: 'card', streak: 'day streak', study: 'Study', studyAll: 'Study everything', newDeck: 'New deck',
      importText: 'Import from text', deckName: 'Deck name', create: 'Create', cancel: 'Cancel', save: 'Save', del: 'Delete', edit: 'Edit',
      rename: 'Rename', addCard: 'Add card', front: 'Front (question)', back: 'Back (answer)', search: 'Search cards',
      empty: 'Start with your first deck', emptySub: 'Create a deck, import a list from a text file, or try a ready-made one.', sample: 'Try a sample deck',
      noCards: 'No cards here yet.', showAnswer: 'Show answer', again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy',
      undo: 'Undo', exit: 'Exit', allDone: 'Nice! Today\'s review is done', allDoneSub: 'Come back later. Upcoming cards show up when they are due.',
      reviewed: 'reviewed', accuracy: 'answered correctly', back2: 'Back', nothingDue: 'Nothing is due right now.',
      importHint: 'One card per line: front, a separator, then the answer. Supported: Tab, ; | :: - or comma. Lines starting with # are ignored.',
      intoDeck: 'Into deck', newDeckOpt: '+ New deck', delim: 'Separator', auto: 'Auto', pasteHere: 'Paste your list here...', pickFile: 'Choose a text file',
      preview: 'Preview', willAdd: 'will be added', dups: 'duplicates', bad: 'invalid lines', doImport: 'Import', imported: 'Imported', skipped: 'skipped',
      detected: 'Detected separator', tab: 'Tab', export: 'Export text', backup: 'Backup', restore: 'Restore', reset: 'Erase all data',
      newPerDay: 'New cards per day', language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', data: 'Your data',
      dataNote: 'Everything is stored in this browser only: no accounts, no servers. Back up regularly, because clearing browser data erases it.',
      confirmDel: 'Are you sure?', confirmDeck: 'The deck and all its cards will be deleted.', confirmReset: 'All decks and history will be erased for good.',
      retention: 'Retention', totalReviews: 'Total reviews', last14: 'Last 14 days', maturity: 'Card maturity', forecast: 'Due in the next 7 days',
      mature: 'Mature', young: 'Young', total: 'Total', nextDue: 'Next', newCardLbl: 'New', learnLbl: 'Learning', reviewLbl: 'Review',
      m: 'm', d: 'd', mo: 'mo', y: 'y', saved: 'Saved', deleted: 'Deleted', restored: 'Restored', badFile: 'Invalid file',
      needBoth: 'Fill in both front and back', dupCard: 'That card already exists', offline: 'Works offline', sampleName: 'Basic English',
      exportDone: 'File downloaded', noDeckName: 'Enter a name', export2: 'Export', studyDeck: 'Study deck', cardsCount: function (n) { return n + (n === 1 ? ' card' : ' cards'); },
      reveal: 'Space to reveal', reverse: 'Reverse direction (answer first)', reverseOn: 'Reversed', moreIn: 'in', keys: 'Keys: Space, 1-4, Z to undo'
    }
  };

  var SAMPLE = 'hello\tمرحباً\nthank you\tشكراً\nplease\tمن فضلك\nwater\tماء\nbook\tكتاب\nfriend\tصديق\nwhere is the station?\tأين المحطة؟\nhow much is this?\tبكم هذا؟\ngood morning\tصباح الخير\nI don\'t understand\tلا أفهم\nsee you tomorrow\tأراك غداً\nlearning never ends\tالتعلم لا ينتهي';

  // ---------- state ----------
  var S = load();
  function fresh() { return { v: 1, lang: 'ar', theme: 'auto', newPerDay: 10, decks: [], cards: [], log: {}, daily: { date: '', newDone: {} } }; }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); var f = fresh(); for (var k in f) if (!(k in o)) o[k] = f[k]; return o; }
    } catch (e) { /* fall through */ }
    return fresh();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast(S.lang === 'ar' ? 'تعذر الحفظ: المساحة ممتلئة' : 'Could not save: storage is full'); }
  }
  function rollDaily() { var k = Z.dayKey(Date.now()); if (S.daily.date !== k) S.daily = { date: k, newDone: {} }; }
  function t(k) { var v = T[S.lang][k]; return v === undefined ? k : v; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pct(n) { return num(n) + (S.lang === 'ar' ? '٪' : '%'); }
  function num(n) { return S.lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); }
  function deckCards(id) { return S.cards.filter(function (c) { return c.deck === id; }); }
  function newLeft(id) { rollDaily(); return Math.max(0, S.newPerDay - (S.daily.newDone[id] || 0)); }
  function deckCounts(id) { return Z.counts(deckCards(id), Date.now(), newLeft(id)); }
  function totals() {
    var a = { learn: 0, due: 0, fresh: 0 };
    S.decks.forEach(function (d) { var c = deckCounts(d.id); a.learn += c.learn; a.due += c.due; a.fresh += c.fresh; });
    return a;
  }
  function ivlLabel(o) { return num(o.unit === 'y' || o.unit === 'mo' ? o.n.toString().replace('.', S.lang === 'ar' ? '٫' : '.') : o.n) + (S.lang === 'ar' ? ' ' : '') + t(o.unit); }

  // ---------- chrome ----------
  function applyChrome() {
    var h = document.documentElement;
    h.lang = S.lang; h.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    var dark = S.theme === 'dark' || (S.theme === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    h.dataset.theme = dark ? 'dark' : 'light';
    $('#langBtn').textContent = S.lang === 'ar' ? 'EN' : 'عربي';
    $('#themeBtn').innerHTML = dark ? ICON.sun : ICON.moon;
    $('#themeBtn').setAttribute('aria-label', t('theme'));
    var r = route().name;
    $('#nav').innerHTML = [['', 'decks', ICON.stack], ['stats', 'stats', ICON.chart], ['settings', 'settings', ICON.gear]].map(function (x) {
      var on = (x[0] === '' && (r === 'home' || r === 'deck' || r === 'import')) || x[0] === r;
      return '<a href="#/' + x[0] + '" class="' + (on ? 'on' : '') + '" ' + (on ? 'aria-current="page"' : '') + '>' + x[2] + '<span>' + t(x[1]) + '</span></a>';
    }).join('');
    $('.shell').classList.toggle('studying', r === 'study');
  }
  var ICON = {
    stack: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="14" height="12" rx="2.5"/><path d="M8 4h8"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20V11M12 20V5M19 20v-6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>'
  };

  // ---------- routing ----------
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var n = h[0] || 'home';
    if (['home', 'deck', 'study', 'import', 'stats', 'settings'].indexOf(n) < 0) n = 'home';
    return { name: n, id: h[1] ? decodeURIComponent(h[1]) : null };
  }
  var session = null, editing = null, deckQuery = '';

  function render() {
    applyChrome();
    var r = route(), app = $('#app');
    if (r.name !== 'study') session = null;
    var html;
    if (r.name === 'home') html = viewHome();
    else if (r.name === 'deck') html = viewDeck(r.id);
    else if (r.name === 'study') html = viewStudy(r.id);
    else if (r.name === 'import') html = viewImport(r.id);
    else if (r.name === 'stats') html = viewStats();
    else html = viewSettings();
    app.innerHTML = html;
    if (r.name === 'import') updatePreview();
    if (r.name === 'deck' && deckQuery) { var q = $('#q'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  }

  // ---------- views ----------
  function pill(cls, n, label) { return '<span class="pill ' + cls + '"><b>' + num(n) + '</b> ' + label + '</span>'; }

  function viewHome() {
    var tot = totals(), st = Z.streak(S.log, Date.now()), todayLog = S.log[Z.dayKey(Date.now())] || { n: 0 };
    var h = '<section class="hero"><div class="hero-main"><p class="eyebrow">' + t('today') + '</p>' +
      '<div class="bignums">' + big(tot.due + tot.learn, t('due')) + big(tot.fresh, t('fresh')) + big(todayLog.n, t('reviewed')) + '</div></div>' +
      '<div class="hero-side"><div class="streak">' + ICON.flame + '<b>' + num(st) + '</b><span>' + t('streak') + '</span></div>' +
      '<button class="btn primary lg" data-action="study" data-id="all"' + (tot.due + tot.learn + tot.fresh ? '' : ' disabled') + '>' + t('studyAll') + '</button></div></section>';
    h += '<div class="bar-actions"><h2>' + t('decks') + '</h2><div class="row"><button class="btn" data-action="new-deck">' + ICON.plus + ' ' + t('newDeck') + '</button>' +
      '<a class="btn ghost" href="#/import">' + t('importText') + '</a></div></div>';
    if (!S.decks.length) {
      h += '<div class="empty"><div class="empty-art" aria-hidden="true"><i></i><i></i><i></i></div><h3>' + t('empty') + '</h3><p>' + t('emptySub') + '</p>' +
        '<div class="row center"><button class="btn primary" data-action="new-deck">' + t('newDeck') + '</button><button class="btn" data-action="load-sample">' + t('sample') + '</button></div></div>';
    } else {
      h += '<ul class="decks">' + S.decks.map(function (d) {
        var c = deckCounts(d.id), m = Z.maturity(deckCards(d.id)), tot2 = c.total || 1;
        return '<li class="deck-card"><a class="deck-link" href="#/deck/' + d.id + '"><h3 dir="auto">' + esc(d.name) + '</h3><p class="muted">' + t('cardsCount')(c.total) + '</p>' +
          '<div class="pills">' + pill('p-due', c.due + c.learn, t('due')) + pill('p-new', c.fresh, t('fresh')) + '</div>' +
          '<div class="meter" aria-hidden="true"><i class="m-mature" style="width:' + (m.mature / tot2 * 100) + '%"></i><i class="m-young" style="width:' + (m.young / tot2 * 100) + '%"></i><i class="m-learn" style="width:' + (m.learn / tot2 * 100) + '%"></i></div></a>' +
          '<button class="btn primary sm" data-action="study" data-id="' + d.id + '"' + (c.due + c.learn + c.fresh ? '' : ' disabled') + '>' + t('study') + '</button></li>';
      }).join('') + '</ul>';
    }
    return h;
  }
  function big(n, l) { return '<div class="big"><b>' + num(n) + '</b><span>' + l + '</span></div>'; }

  function viewDeck(id) {
    var d = S.decks.filter(function (x) { return x.id === id; })[0];
    if (!d) return '<div class="empty"><p>—</p><a class="btn" href="#/">' + t('back2') + '</a></div>';
    var all = deckCards(id), c = deckCounts(id), q = Z.norm(deckQuery);
    var list = all.filter(function (x) { return !q || Z.norm(x.front).indexOf(q) >= 0 || Z.norm(x.back).indexOf(q) >= 0; }).slice().reverse();
    var h = '<a class="back" href="#/">' + (S.lang === 'ar' ? '→' : '←') + ' ' + t('decks') + '</a>' +
      '<div class="deck-head"><div><h1 dir="auto">' + esc(d.name) + '</h1><div class="pills">' + pill('p-due', c.due + c.learn, t('due')) + pill('p-new', c.fresh, t('fresh')) + pill('p-all', c.total, t('cards')) + '</div></div>' +
      '<div class="row wrap"><button class="btn primary" data-action="study" data-id="' + id + '"' + (c.due + c.learn + c.fresh ? '' : ' disabled') + '>' + t('studyDeck') + '</button>' +
      '<a class="btn" href="#/import/' + id + '">' + t('importText') + '</a><button class="btn ghost" data-action="export-deck" data-id="' + id + '">' + t('export') + '</button>' +
      '<button class="btn ghost" data-action="rename-deck" data-id="' + id + '">' + t('rename') + '</button><button class="btn danger ghost" data-action="del-deck" data-id="' + id + '">' + t('del') + '</button></div></div>';
    h += '<label class="toggle"><input type="checkbox" data-toggle="reverse" data-id="' + id + '"' + (d.reverse ? ' checked' : '') + '> ' + t('reverse') + '</label>';
    h += '<form class="addcard" data-form="add-card" data-id="' + id + '"><div class="field"><label for="f1">' + t('front') + '</label><textarea id="f1" name="front" rows="2" dir="auto" required></textarea></div>' +
      '<div class="field"><label for="f2">' + t('back') + '</label><textarea id="f2" name="back" rows="2" dir="auto" required></textarea></div>' +
      '<button class="btn primary" type="submit">' + ICON.plus + ' ' + t('addCard') + '</button></form>';
    h += '<input id="q" class="search" type="search" placeholder="' + t('search') + '" value="' + esc(deckQuery) + '" aria-label="' + t('search') + '">';
    if (!list.length) return h + '<p class="muted center pad">' + t('noCards') + '</p>';
    h += '<ul class="cardlist">' + list.map(function (x) {
      if (editing === x.id) {
        return '<li class="citem editing"><form data-form="edit-card" data-id="' + x.id + '"><textarea name="front" rows="2" dir="auto" required>' + esc(x.front) + '</textarea><textarea name="back" rows="2" dir="auto" required>' + esc(x.back) + '</textarea>' +
          '<div class="row"><button class="btn primary sm" type="submit">' + t('save') + '</button><button class="btn ghost sm" type="button" data-action="cancel-edit">' + t('cancel') + '</button></div></form></li>';
      }
      var badge = x.state === 'new' ? ['b-new', t('newCardLbl')] : x.state === 'learn' ? ['b-learn', t('learnLbl')] : ['b-rev', t('reviewLbl') + ' · ' + ivlLabel({ n: x.ivl, unit: 'd' })];
      return '<li class="citem"><div class="ctext"><p class="cf" dir="auto">' + esc(x.front) + '</p><p class="cb" dir="auto">' + esc(x.back) + '</p></div>' +
        '<div class="cmeta"><span class="badge ' + badge[0] + '">' + badge[1] + '</span><div class="row"><button class="icon-btn" data-action="edit-card" data-id="' + x.id + '" aria-label="' + t('edit') + '">✎</button><button class="icon-btn danger" data-action="del-card" data-id="' + x.id + '" aria-label="' + t('del') + '">✕</button></div></div></li>';
    }).join('') + '</ul>';
    return h;
  }

  function viewImport(preId) {
    var opts = S.decks.map(function (d) { return '<option value="' + d.id + '"' + (d.id === preId ? ' selected' : '') + '>' + esc(d.name) + '</option>'; }).join('');
    var delims = [['auto', t('auto')], ['\t', t('tab')], [';', ';'], ['|', '|'], ['::', '::'], [' - ', '-'], [',', ',']];
    return '<a class="back" href="' + (preId ? '#/deck/' + preId : '#/') + '">' + (S.lang === 'ar' ? '→' : '←') + ' ' + t('back2') + '</a><h1>' + t('importText') + '</h1><p class="muted">' + t('importHint') + '</p>' +
      '<div class="panel"><div class="grid2"><div class="field"><label for="impDeck">' + t('intoDeck') + '</label><select id="impDeck">' + opts + '<option value="__new"' + (preId || !S.decks.length ? '' : '') + (!S.decks.length ? ' selected' : '') + '>' + t('newDeckOpt') + '</option></select></div>' +
      '<div class="field" id="newNameWrap" ' + (S.decks.length ? 'hidden' : '') + '><label for="impName">' + t('deckName') + '</label><input id="impName" dir="auto"></div>' +
      '<div class="field"><label for="impDelim">' + t('delim') + '</label><select id="impDelim">' + delims.map(function (x) { return '<option value="' + esc(x[0]) + '">' + esc(x[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="impFile">' + t('pickFile') + '</label><input id="impFile" type="file" accept=".txt,.csv,.tsv,text/plain,text/csv"></div></div>' +
      '<textarea id="impText" rows="9" dir="auto" placeholder="' + t('pasteHere') + '"></textarea>' +
      '<div id="impPreview" class="preview"></div><div class="row"><button class="btn primary" data-action="do-import" id="impGo" disabled>' + t('doImport') + '</button></div></div>';
  }
  function updatePreview() {
    var ta = $('#impText'); if (!ta) return;
    var sel = $('#impDeck').value, existing = sel === '__new' ? [] : deckCards(sel).map(function (c) { return c.front; });
    $('#newNameWrap').hidden = sel !== '__new';
    var r = Z.parseImport(ta.value, { delimiter: $('#impDelim').value, existing: existing });
    var out = '';
    if (ta.value.trim()) {
      var dn = r.delimiter === '\t' ? t('tab') : r.delimiter === null ? '?' : r.delimiter.trim() || r.delimiter;
      out = '<div class="pills">' + pill('p-new', r.cards.length, t('willAdd')) + (r.dup ? pill('p-all', r.dup, t('dups')) : '') + (r.bad ? pill('p-bad', r.bad, t('bad')) : '') + '</div>' +
        '<p class="muted small">' + t('detected') + ': <code>' + esc(dn) + '</code></p>' +
        '<ul class="pv">' + r.cards.slice(0, 5).map(function (c) { return '<li><span dir="auto">' + esc(c.front) + '</span><i>→</i><span dir="auto">' + esc(c.back) + '</span></li>'; }).join('') + '</ul>';
    }
    $('#impPreview').innerHTML = out; $('#impGo').disabled = !r.cards.length;
  }

  function viewStats() {
    var now = Date.now(), days = Z.lastDays(S.log, now, 14), mx = Math.max.apply(null, days.map(function (d) { return d.n; }).concat([1]));
    var ret = Z.retention(S.log), total = 0; Object.keys(S.log).forEach(function (k) { total += S.log[k].n; });
    var m = Z.maturity(S.cards), n = S.cards.length || 1, fc = Z.forecast(S.cards, now, 7), fmx = Math.max.apply(null, fc.concat([1]));
    var wd = new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-EG' : 'en', { weekday: 'narrow' });
    return '<h1>' + t('stats') + '</h1><div class="statgrid">' +
      '<div class="stat"><b>' + num(Z.streak(S.log, now)) + '</b><span>' + t('streak') + '</span></div>' +
      '<div class="stat"><b>' + (ret === null ? '—' : pct(ret)) + '</b><span>' + t('retention') + '</span></div>' +
      '<div class="stat"><b>' + num(total) + '</b><span>' + t('totalReviews') + '</span></div>' +
      '<div class="stat"><b>' + num(S.cards.length) + '</b><span>' + t('cards') + '</span></div></div>' +
      '<div class="panel"><h3>' + t('last14') + '</h3><div class="bars" role="img" aria-label="' + t('last14') + '">' + days.map(function (d) {
        return '<div class="bcol" title="' + d.key + ': ' + d.n + '"><i style="height:' + Math.max(d.n ? 6 : 2, d.n / mx * 100) + '%"></i><em>' + num(new Date(d.ts).getDate()) + '</em></div>';
      }).join('') + '</div></div>' +
      '<div class="panel"><h3>' + t('maturity') + '</h3><div class="meter big-meter"><i class="m-mature" style="width:' + (m.mature / n * 100) + '%"></i><i class="m-young" style="width:' + (m.young / n * 100) + '%"></i><i class="m-learn" style="width:' + (m.learn / n * 100) + '%"></i></div>' +
      '<div class="legend"><span><i class="m-mature"></i>' + t('mature') + ' ' + num(m.mature) + '</span><span><i class="m-young"></i>' + t('young') + ' ' + num(m.young) + '</span><span><i class="m-learn"></i>' + t('learning') + ' ' + num(m.learn) + '</span><span><i class="m-new"></i>' + t('fresh') + ' ' + num(m.fresh) + '</span></div></div>' +
      '<div class="panel"><h3>' + t('forecast') + '</h3><div class="bars short">' + fc.map(function (v, i) {
        return '<div class="bcol"><i style="height:' + Math.max(v ? 8 : 2, v / fmx * 100) + '%"></i><b>' + (v ? num(v) : '') + '</b><em>' + wd.format(new Date(Z.startOfDay(now) + i * Z.DAY + 43200000)) + '</em></div>';
      }).join('') + '</div></div>';
  }

  function viewSettings() {
    return '<h1>' + t('settings') + '</h1><div class="panel"><div class="grid2">' +
      '<div class="field"><label for="setNew">' + t('newPerDay') + '</label><input id="setNew" type="number" min="0" max="500" value="' + S.newPerDay + '" inputmode="numeric"></div>' +
      '<div class="field"><label>' + t('language') + '</label><div class="seg"><button data-action="set-lang" data-v="ar" class="' + (S.lang === 'ar' ? 'on' : '') + '">العربية</button><button data-action="set-lang" data-v="en" class="' + (S.lang === 'en' ? 'on' : '') + '">English</button></div></div>' +
      '<div class="field"><label>' + t('theme') + '</label><div class="seg"><button data-action="set-theme" data-v="light" class="' + (S.theme === 'light' ? 'on' : '') + '">' + t('light') + '</button><button data-action="set-theme" data-v="dark" class="' + (S.theme === 'dark' ? 'on' : '') + '">' + t('dark') + '</button></div></div></div></div>' +
      '<div class="panel"><h3>' + t('data') + '</h3><p class="muted">' + t('dataNote') + '</p><div class="row wrap"><button class="btn" data-action="backup">' + t('backup') + '</button>' +
      '<label class="btn" for="restoreFile">' + t('restore') + '</label><input id="restoreFile" type="file" accept="application/json,.json" hidden><button class="btn danger" data-action="reset">' + t('reset') + '</button></div></div>' +
      '<p class="muted center small">' + t('offline') + ' · v1.0 · MIT</p>';
  }

  // ---------- study ----------
  function startStudy(id) {
    rollDaily();
    var decks = id === 'all' ? S.decks : S.decks.filter(function (d) { return d.id === id; }), q = [];
    decks.forEach(function (d) { q = q.concat(Z.buildQueue(deckCards(d.id), Date.now(), newLeft(d.id), 200)); });
    session = { id: id, queue: q.map(function (c) { return c.id; }), shown: false, done: 0, ok: 0, undo: [] };
    location.hash = '#/study/' + id;
  }
  function cardById(id) { return S.cards.filter(function (c) { return c.id === id; })[0]; }
  function viewStudy(id) {
    if (!session || session.id !== id) { startStudy(id); if (!session) return ''; }
    if (!session.queue.length) {
      var acc = session.done ? Math.round(session.ok / session.done * 100) : 0;
      return '<div class="done"><div class="done-art" aria-hidden="true">✓</div><h2>' + (session.done ? t('allDone') : t('nothingDue')) + '</h2><p class="muted">' + t('allDoneSub') + '</p>' +
        (session.done ? '<div class="statgrid two"><div class="stat"><b>' + num(session.done) + '</b><span>' + t('reviewed') + '</span></div><div class="stat"><b>' + pct(acc) + '</b><span>' + t('accuracy') + '</span></div></div>' : '') +
        '<div class="row center"><a class="btn primary" href="#/">' + t('back2') + '</a>' + (session.undo.length ? '<button class="btn" data-action="undo">' + t('undo') + '</button>' : '') + '</div></div>';
    }
    var c = cardById(session.queue[0]);
    if (!c) { session.queue.shift(); return viewStudy(id); }
    var dk = S.decks.filter(function (x) { return x.id === c.deck; })[0], rev = !!(dk && dk.reverse), qf = rev ? c.back : c.front, qb = rev ? c.front : c.back;
    var total = session.done + session.queue.length, prog = session.done / total * 100, now = Date.now();
    var kind = c.state === 'new' ? ['b-new', t('newCardLbl')] : c.state === 'learn' ? ['b-learn', t('learnLbl')] : ['b-rev', t('reviewLbl')];
    var h = '<div class="study"><div class="study-top"><button class="icon-btn" data-action="exit" aria-label="' + t('exit') + '">✕</button><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + session.done + '"><i style="width:' + prog + '%"></i></div>' +
      '<span class="count">' + num(session.queue.length) + '</span></div>' +
      '<div class="flash ' + (session.shown ? 'flipped' : '') + '" data-action="' + (session.shown ? '' : 'reveal') + '" tabindex="0" role="button" aria-label="' + t('showAnswer') + '"><span class="badge ' + kind[0] + '">' + kind[1] + '</span>' +
      '<div class="face front"><p dir="auto" class="big-text">' + esc(qf).replace(/\n/g, '<br>') + '</p></div>' +
      (session.shown ? '<hr class="rule"><div class="face back"><p dir="auto" class="big-text ans">' + esc(qb).replace(/\n/g, '<br>') + '</p></div>' : '<p class="hint">' + t('reveal') + '</p>') + '</div>';
    if (!session.shown) h += '<button class="btn primary lg wide" data-action="reveal">' + t('showAnswer') + '</button>';
    else {
      h += '<div class="rate">' + [['again', 0], ['hard', 1], ['good', 2], ['easy', 3]].map(function (r) {
        return '<button class="rbtn r' + r[1] + '" data-action="rate" data-v="' + r[1] + '"><b>' + t(r[0]) + '</b><small>' + ivlLabel(Z.nextInterval(c, r[1], now)) + '</small><kbd>' + num(r[1] + 1) + '</kbd></button>';
      }).join('') + '</div>';
    }
    h += '<div class="study-foot"><button class="btn ghost sm" data-action="undo"' + (session.undo.length ? '' : ' disabled') + '>' + t('undo') + '</button><span class="muted small">' + t('keys') + '</span></div></div>';
    return h;
  }
  function rate(v) {
    if (!session || !session.shown || !session.queue.length) return;
    rollDaily();
    var id = session.queue[0], old = cardById(id), idx = S.cards.indexOf(old), now = Date.now();
    var wasNew = old.state === 'new';
    var snap = { card: old, idx: idx, queue: session.queue.slice(), done: session.done, ok: session.ok, logKey: Z.dayKey(now),
      logEntry: S.log[Z.dayKey(now)] ? Object.assign({}, S.log[Z.dayKey(now)]) : null, newDone: S.daily.newDone[old.deck] || 0 };
    var nc = Z.grade(old, v, now);
    S.cards[idx] = nc;
    Z.addLog(S.log, now, v, wasNew);
    if (wasNew) S.daily.newDone[old.deck] = (S.daily.newDone[old.deck] || 0) + 1;
    session.queue.shift();
    if (nc.state === 'learn') session.queue.push(id); else { session.done++; if (v > 0) session.ok++; }
    session.undo.push(snap); if (session.undo.length > 50) session.undo.shift();
    session.shown = false; save(); render();
  }
  function undo() {
    if (!session || !session.undo.length) return;
    var s = session.undo.pop();
    S.cards[s.idx] = s.card;
    if (s.logEntry) S.log[s.logKey] = s.logEntry; else delete S.log[s.logKey];
    S.daily.newDone[s.card.deck] = s.newDone;
    session.queue = s.queue; session.done = s.done; session.ok = s.ok; session.shown = false;
    save(); render();
  }

  // ---------- modal / toast ----------
  var toastTimer;
  function toast(m) { var e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { e.classList.remove('show'); }, 2200); }
  function modal(o) {
    var m = $('#modal'); m.hidden = false;
    m.innerHTML = '<div class="dialog" role="dialog" aria-modal="true" aria-label="' + esc(o.title) + '"><h3>' + esc(o.title) + '</h3>' + (o.text ? '<p class="muted">' + esc(o.text) + '</p>' : '') +
      (o.input !== undefined ? '<input id="mInput" dir="auto" value="' + esc(o.input) + '" placeholder="' + esc(o.placeholder || '') + '">' : '') +
      '<div class="row end"><button class="btn ghost" data-m="cancel">' + t('cancel') + '</button><button class="btn ' + (o.danger ? 'danger' : 'primary') + '" data-m="ok">' + esc(o.ok) + '</button></div></div>';
    var inp = $('#mInput'); if (inp) { inp.focus(); inp.select(); } else $('[data-m=ok]', m).focus();
    function close() { m.hidden = true; m.innerHTML = ''; }
    m.onclick = function (e) { var b = e.target.closest('[data-m]'); if (e.target === m) close(); if (!b) return; if (b.dataset.m === 'ok') { var v = inp ? inp.value.trim() : true; if (inp && !v) { toast(t('noDeckName')); return; } close(); o.onOk(v); } else close(); };
    m.onkeydown = function (e) { if (e.key === 'Escape') close(); if (e.key === 'Enter' && inp) { e.preventDefault(); $('[data-m=ok]', m).click(); } };
  }

  // ---------- actions ----------
  function download(name, text, type) {
    var b = new Blob([text], { type: type || 'text/plain' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); toast(t('exportDone'));
  }
  function addDeck(name) { var d = { id: Z.uid(), name: name, created: Date.now() }; S.decks.push(d); save(); return d; }
  function slug(s) { return s.replace(/[^\w\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '') || 'deck'; }

  var actions = {
    'toggle-lang': function () { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); render(); },
    'toggle-theme': function () { var dark = document.documentElement.dataset.theme === 'dark'; S.theme = dark ? 'light' : 'dark'; save(); render(); },
    'set-lang': function (el) { S.lang = el.dataset.v; save(); render(); },
    'set-theme': function (el) { S.theme = el.dataset.v; save(); render(); },
    'new-deck': function () { modal({ title: t('newDeck'), input: '', placeholder: t('deckName'), ok: t('create'), onOk: function (v) { var d = addDeck(v); location.hash = '#/deck/' + d.id; } }); },
    'load-sample': function () { var d = addDeck(t('sampleName')); Z.parseImport(SAMPLE).cards.forEach(function (c) { S.cards.push(Z.newCard(d.id, c.front, c.back)); }); save(); location.hash = '#/deck/' + d.id; },
    'rename-deck': function (el) { var d = S.decks.filter(function (x) { return x.id === el.dataset.id; })[0]; modal({ title: t('rename'), input: d.name, ok: t('save'), onOk: function (v) { d.name = v; save(); render(); } }); },
    'del-deck': function (el) { var id = el.dataset.id; modal({ title: t('confirmDel'), text: t('confirmDeck'), ok: t('del'), danger: true, onOk: function () { S.decks = S.decks.filter(function (d) { return d.id !== id; }); S.cards = S.cards.filter(function (c) { return c.deck !== id; }); save(); toast(t('deleted')); location.hash = '#/'; } }); },
    'export-deck': function (el) { var d = S.decks.filter(function (x) { return x.id === el.dataset.id; })[0]; download('zaker-' + slug(d.name) + '.txt', Z.exportText(deckCards(d.id)), 'text/plain;charset=utf-8'); },
    'edit-card': function (el) { editing = el.dataset.id; render(); },
    'cancel-edit': function () { editing = null; render(); },
    'del-card': function (el) { S.cards = S.cards.filter(function (c) { return c.id !== el.dataset.id; }); save(); toast(t('deleted')); render(); },
    'study': function (el) { startStudy(el.dataset.id); },
    'reveal': function () { if (session) { session.shown = true; render(); } },
    'rate': function (el) { rate(+el.dataset.v); },
    'undo': undo,
    'exit': function () { location.hash = '#/'; },
    'do-import': function () {
      var sel = $('#impDeck').value, deck;
      if (sel === '__new') { var nm = $('#impName').value.trim(); if (!nm) { toast(t('noDeckName')); $('#impName').focus(); return; } deck = addDeck(nm); }
      else deck = S.decks.filter(function (d) { return d.id === sel; })[0];
      var r = Z.parseImport($('#impText').value, { delimiter: $('#impDelim').value, existing: deckCards(deck.id).map(function (c) { return c.front; }) });
      var base = Date.now(); r.cards.forEach(function (c, i) { S.cards.push(Z.newCard(deck.id, c.front, c.back, base + i)); });
      save(); toast(t('imported') + ' ' + num(r.cards.length) + (r.dup + r.bad ? ' · ' + t('skipped') + ' ' + num(r.dup + r.bad) : '')); location.hash = '#/deck/' + deck.id;
    },
    'backup': function () { download('zaker-backup-' + Z.dayKey(Date.now()) + '.json', JSON.stringify(S), 'application/json'); },
    'reset': function () { modal({ title: t('confirmDel'), text: t('confirmReset'), ok: t('reset'), danger: true, onOk: function () { var l = S.lang, th = S.theme; S = fresh(); S.lang = l; S.theme = th; save(); toast(t('deleted')); location.hash = '#/'; render(); } }); }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]'); if (!el || el.disabled) return;
    var a = el.dataset.action; if (a && actions[a]) { e.preventDefault(); actions[a](el); }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
    var fr = f.front.value.trim(), bk = f.back.value.trim(), id = f.dataset.id;
    if (!fr || !bk) { toast(t('needBoth')); return; }
    if (f.dataset.form === 'add-card') {
      var dup = deckCards(id).some(function (c) { return Z.norm(c.front) === Z.norm(fr); });
      if (dup) { toast(t('dupCard')); return; }
      S.cards.push(Z.newCard(id, fr, bk)); save(); toast(t('saved')); render(); var n = $('#f1'); if (n) n.focus();
    } else { var c = cardById(id); c.front = fr; c.back = bk; editing = null; save(); toast(t('saved')); render(); }
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'q') { deckQuery = e.target.value; render(); }
    else if (e.target.id === 'impText' || e.target.id === 'impDelim' || e.target.id === 'impDeck') updatePreview();
    else if (e.target.id === 'setNew') { var v = parseInt(e.target.value, 10); if (isNaN(v) || v < 0) v = 0; S.newPerDay = Math.min(500, v); save(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.dataset && e.target.dataset.toggle === 'reverse') { var dd = S.decks.filter(function (x) { return x.id === e.target.dataset.id; })[0]; dd.reverse = e.target.checked; save(); toast(t('saved')); return; }
    var f = e.target.files && e.target.files[0];
    if (e.target.id === 'impDeck' || e.target.id === 'impDelim') updatePreview();
    if (e.target.id === 'impFile' && f) { var r = new FileReader(); r.onload = function () { $('#impText').value = String(r.result); updatePreview(); }; r.readAsText(f, 'utf-8'); }
    if (e.target.id === 'restoreFile' && f) {
      var rd = new FileReader(); rd.onload = function () {
        try { var o = JSON.parse(String(rd.result)); if (!o || !Array.isArray(o.decks) || !Array.isArray(o.cards)) throw 0; var b = fresh(); for (var k in b) if (!(k in o)) o[k] = b[k]; S = o; save(); toast(t('restored')); render(); }
        catch (x) { toast(t('badFile')); }
      }; rd.readAsText(f);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (route().name !== 'study' || !session || e.target.closest('input,textarea,select') || !$('#modal').hidden) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!session.shown) actions.reveal(); }
    else if (/^[1-4]$/.test(e.key)) rate(+e.key - 1);
    else if (/^[١-٤]$/.test(e.key)) rate('١٢٣٤'.indexOf(e.key));
    else if (e.key === 'z' || e.key === 'Z' || e.key === 'ز') undo();
    else if (e.key === 'Escape') actions.exit();
  });
  window.addEventListener('hashchange', function () { editing = null; if (route().name !== 'deck') deckQuery = ''; render(); window.scrollTo(0, 0); });
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (S.theme === 'auto') applyChrome(); });

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () {});
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  window.__zaker = { state: function () { return S; } };
  render();
})();
