// Generates README screenshots from a seeded demo state. Usage: node tools/shots.js <baseUrl> <outDir>
const puppeteer = require('puppeteer-core');
const [base, out] = [process.argv[2], process.argv[3]];
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto(base); await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'networkidle0' });
  await p.evaluate(() => [...document.querySelectorAll('.empty .btn')][1].click()); await sleep(200);
  await p.evaluate(() => { // age half the cards and add history so stats look real
    const s = window.__zaker.state(), Z = window.ZakerCore, D = 86400000, now = Date.now();
    s.cards.forEach((c, i) => { if (i < 7) { c.state = 'review'; c.ivl = [3, 9, 25, 4, 12, 30, 6][i]; c.ease = 2.5; c.due = Z.startOfDay(now) + (i < 4 ? 0 : (i - 2) * D); c.reps = 4; } });
    [0, 1, 2, 3, 4, 6, 7, 8, 9, 11].forEach((d, k) => { s.log[Z.dayKey(now - d * D)] = { n: 8 + (k * 7) % 22, ok: 7 + (k * 5) % 18, fresh: 2 }; });
    localStorage.setItem('zaker.v1', JSON.stringify(s)); });
  await p.reload({ waitUntil: 'networkidle0' });
  const go = async h => { await p.goto(base + h); await sleep(350); };
  await go('#/'); await p.screenshot({ path: out + '/home.png' });
  await go('#/'); await p.evaluate(() => document.querySelector('.deck-card .btn').click()); await sleep(300);
  await p.screenshot({ path: out + '/study-front.png' });
  await p.keyboard.press('Space'); await sleep(250); await p.screenshot({ path: out + '/study-back.png' });
  await go('#/import'); await p.select('#impDeck', '__new'); await p.type('#impName', 'فرنسي');
  await p.type('#impText', 'bonjour - مرحباً\nmerci - شكراً\ns\'il vous plaît - من فضلك\nau revoir - إلى اللقاء'); await sleep(250); await p.screenshot({ path: out + '/import.png' });
  await go('#/stats'); await p.screenshot({ path: out + '/stats.png' });
  await go('#/settings'); await p.evaluate(() => document.querySelector('[data-action=set-lang][data-v=en]').click());
  await p.evaluate(() => document.querySelector('[data-action=set-theme][data-v=dark]').click()); await go('#/'); await p.screenshot({ path: out + '/home-en-dark.png' });
  await b.close();
})();
