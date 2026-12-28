// Opens EcoSphere in a real browser and checks that it works. See README.md in this folder.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createServer } from 'http';
import { createRequire } from 'module';
const require = createRequire(import.meta.url),
  { chromium } = require('playwright');
const root = path.resolve(import.meta.dirname, '..'),
  page = path.join(root, 'index.html'),
  code = path.join(root, 'app.js'),
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ecosphere-'));
const only = process.argv[2],
  photos = process.env.PHOTOS;
let bad = 0;
const ok = (c, m) => {
  if (!c) bad++;
  console.log((c ? 'ok   ' : 'FAIL ') + m);
};
// A small web server for the app. `change` can edit the page, like a new deploy would.
const kinds = {
  html: 'text/html',
  js: 'text/javascript',
  json: 'application/json',
  webmanifest: 'application/json',
  svg: 'image/svg+xml',
  png: 'image/png',
  woff2: 'font/woff2',
};
const serve = (change = (x) => x, hang = () => false) =>
  new Promise((done) => {
    const server = createServer((req, res) => {
      if (hang()) return;
      const name = decodeURIComponent(req.url.split('?')[0]),
        file = path.join(root, name === '/' ? 'index.html' : name);
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404);
        return res.end();
      }
      const body = fs.readFileSync(file);
      res.writeHead(200, { 'content-type': kinds[path.extname(file).slice(1)] || 'text/plain', 'cache-control': 'public, max-age=0' });
      res.end(name === '/' ? change(body.toString()) : body);
    }).listen(0, () => done({ server, url: `http://localhost:${server.address().port}/` }));
  });
const main = await serve(),
  U = main.url;
const b = await chromium.launch();
// The tutorial covers the page on a first visit, so only its own test starts without this
const newContext = b.newContext.bind(b);
b.newContext = async ({ tour, ...o } = {}) => {
  const c = await newContext(o);
  if (!tour)
    await c.addInitScript(() => {
      try {
        localStorage.setItem('ecosphere.tour', 'done');
      } catch {}
    });
  return c;
};
const day = (n = 0, at = new Date()) => {
  const d = new Date(at);
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
function withHelp(p) {
  p.S = () => p.evaluate(() => JSON.parse(localStorage.getItem('ecosphere.v1')));
  p.tx = (s) => p.locator(s).innerText();
  p.go = async (name) => {
    await p.locator(`#nav a[href="#${name}"]`).click();
    await p.locator(`[data-page=${name}]:not([hidden])`).waitFor({ timeout: 3000 });
  };
  // Like a person would, open the page a button is on before pressing it
  const click = p.click.bind(p);
  p.click = async (s, opts) => {
    const page = await p
      .locator(s)
      .first()
      .evaluate((e) => e.closest('[data-page][hidden]')?.dataset.page);
    if (page) await p.go(page);
    return click(s, opts);
  };
  return p;
}
// The app with a stand-in for Firebase, so the shared leaderboard is on
async function withCloud(o = {}) {
  const c = await b.newContext({ serviceWorkers: 'block', ...o });
  await c.route(U + 'app.js', (r) =>
    r.fulfill({
      contentType: 'text/javascript',
      body: fs.readFileSync(code, 'utf8').replace('const FIREBASE_CONFIG = null', 'const FIREBASE_CONFIG = {x:1}'),
    }),
  );
  await c.route(/firebasejs/, (r) => {
    const u = r.request().url();
    const js = u.includes('app.js')
      ? 'export const initializeApp=()=>({})'
      : u.includes('auth')
        ? 'export const getAuth=()=>({});export const signInAnonymously=async()=>({user:{uid:"me"}})'
        : `export const getFirestore=()=>({}),query=(...a)=>a,collection=()=>0,orderBy=()=>0,limit=()=>0,doc=(d,...p)=>p.join('/'),serverTimestamp=()=>'TS';export const setDoc=async(d,v)=>{(window.W??=[]).push(v)};export const deleteDoc=async d=>{window.D=d};export const onSnapshot=(q,f)=>setTimeout(()=>f({docs:[{id:'a',data:()=>({name:'<img src=x>',avatar:'constructor',title:'Eco Explorer',league:'__proto__',pts:500,level:5,trees:4})},{id:'me',data:()=>({name:'dup',pts:1})}]}),50)`;
    r.fulfill({ contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' }, body: js });
  });
  return c;
}
// Answers the age question as someone born this many months ago
async function born(p, months, now = Date.now()) {
  const d = new Date(now);
  d.setDate(1);
  d.setMonth(d.getMonth() - months);
  await p.selectOption('#pMonth', String(d.getMonth() + 1));
  await p.selectOption('#pYear', String(d.getFullYear()));
}
// Makes class codes with the app's own code
function classCode() {
  const make = new Function(fs.readFileSync(code, 'utf8').match(/const B32[\s\S]*?(?=function readCode)/)[0] + 'return makeCode')();
  const now = Math.round((new Date(day() + 'T00:00') - new Date(2026, 0, 1)) / 864e5);
  return (x) => make({ day: now, pts: 100, habits: 10, trees: 3, streak: 2, id: 7, ...x });
}
async function pg(state, o = {}) {
  const c = await b.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: o.sw ? 'allow' : 'block', acceptDownloads: true, ...o.ctx });
  const p = await c.newPage();
  p.setDefaultTimeout(20000);
  p.on('pageerror', (e) => {
    bad++;
    console.log('FAIL pageerror', e.message);
  });
  if (o.time) await p.clock.install({ time: o.time });
  if (state)
    await p.addInitScript((s) => {
      if (!sessionStorage.x) {
        localStorage.setItem('ecosphere.v1', s);
        sessionStorage.x = 1;
      }
    }, JSON.stringify(state));
  await p.goto(U);
  return withHelp(p);
}
const T = {
  async habits() {
    const p = await pg();
    ok(await p.isVisible('#stageHint'), 'first-run hint');
    const h = p.locator('[data-h="1"]');
    await h.click();
    let s = await p.S();
    ok(s.points === 15 && s.streak === 1 && s.badges.includes('first') && s.coins === 5, 'log pays 15, badge 5 coins');
    ok(!(await p.isVisible('#stageHint')), 'hint gone');
    await p.getByRole('button', { name: 'Undo' }).click();
    s = await p.S();
    ok(
      s.points === 0 &&
        s.streak === 0 &&
        s.lifetime === 0 &&
        s.coins === 0 &&
        !s.badges.length &&
        !Object.values(s.log).some((l) => l.pts || Object.keys(l.h).length),
      'undo restores all',
    );
    for (let i = 0; i < 4; i++) await h.click({ force: true });
    s = await p.S();
    ok(s.points === 45, '4th tap does not count ' + s.points);
    ok((await h.innerText()).includes('Done') && (await h.getAttribute('aria-disabled')) === 'true', 'shows Done');
    ok((await p.tx('#weekDay')).includes('Walked or biked ×3'), 'week line');
    ok((await p.tx('#weekSum')).startsWith('45 points'), 'week sum');
  },
  async own() {
    const p = await pg({ lifetime: 100, coins: 0, badges: ['first'], log: { [day(2)]: { pts: 10, h: { recycle: 1 } } } });
    const add = async (name, kind) => {
      await p.click('.habit.add');
      await p.fill('#oName', name);
      await p.click(`.kinds label.k-${kind}`);
      await p.keyboard.press('Enter');
    };
    await p.click('.habit.add');
    await p.click('#oSave');
    ok(/Give your habit a name/.test(await p.tx('#oErr')), 'an own habit needs a name');
    await p.fill('#oName', 'recycled');
    await p.click('#oSave');
    ok(/already on your list/.test(await p.tx('#oErr')), 'and one that is not listed yet');
    await p.click('#dOwn [data-close]');
    await add('<b>Fed birds</b>', 'grow');
    ok((await p.tx('.habit >> nth=0')).includes('<b>Fed birds</b>') && (await p.locator('.habit.k-grow >> nth=0').count()), 'it goes first, as plain text');
    await p.click('.habit >> nth=0');
    let s = await p.S();
    const { id } = s.own[0];
    ok(s.points === 5 && s.log[day()].h[id] === 1 && s.stats.habits[id] === 1, 'logging it pays 5 points');
    ok((await p.locator('#weekDay').textContent()).includes('<b>Fed birds</b>'), 'the week names it');
    await p.click('#goalBtn');
    await p.selectOption('#gHabit', id);
    await p.click('#gSave');
    ok((await p.tx('#goalBtn')).includes('<b>fed birds</b>') && !(await p.locator('#goalBtn b b').count()), 'it can be the weekly goal');
    for (const n of ['Two', 'Three', 'Four']) await add(n, 'water');
    ok(!(await p.locator('.habit.add').count()), '4 at most');
    await p.reload();
    await p.click('#editBtn');
    await p.click(`[data-h="${id}"]`);
    await p.click('#oOff');
    s = await p.S();
    ok(s.own[0].off && s.goal.off && !(await p.locator(`[data-h="${id}"]`).count()), 'removing it also ends its goal');
    ok((await p.locator('#weekDay').textContent()).includes('Fed birds'), 'and keeps the day it was logged');
    await p.click('#editBtn');
    await add('<B>fed birds</B>', 'move');
    s = await p.S();
    ok(s.own.length === 4 && s.own[0].id === id && !s.own[0].off, 'adding it again picks up its history');
  },
  async ownmany() {
    // Only 24 are remembered, and one still in use is never the one that goes
    const own = Array.from({ length: 24 }, (_, i) => ({ id: 'own-x' + i, name: 'Habit ' + i, kind: 'waste', off: i > 0 }));
    const p = await pg({ lifetime: 100, badges: ['first'], own, goal: { h: 'own-x0', n: 3, from: day() }, stats: { habits: Object.fromEntries(own.map((o) => [o.id, 1])) } });
    await p.click('.habit.add');
    await p.fill('#oName', 'Fed birds');
    await p.click('#oSave');
    const s = await p.S();
    ok(s.own.length <= 24 && s.own.some((o) => o.id === 'own-x0') && !s.own.some((o) => o.id === 'own-x1') && s.own.at(-1).name === 'Fed birds', 'the oldest removed one makes room');
    ok(/habit 0 on 3 days/.test(await p.tx('#goalBtn')), 'and the goal still works');
  },
  async favorites() {
    const p = await pg({ lifetime: 100, badges: ['first'], log: { [day(2)]: { pts: 10, h: { recycle: 1 } } } });
    const shown = () => p.locator('#habits .habit:visible').count();
    ok((await shown()) === 16 && !(await p.isVisible('#moreBtn')), 'all habits show at first');
    await p.click('#editBtn');
    for (const k of [14, 12, 3]) await p.click(`[data-h="${k}"]`);
    ok((await p.getAttribute('[data-h="14"]', 'aria-pressed')) === 'true' && (await p.S()).points === 0, 'tapping while editing picks a favorite and logs nothing');
    ok((await p.getAttribute('.habit >> nth=0', 'data-h')) === '0', 'nothing moves while editing');
    await p.click('#editBtn');
    ok((await shown()) === 3 && (await p.tx('.habit >> nth=0')).includes('Reusable bag'), '3 favorites, the rest folded away');
    await p.click('#moreBtn');
    ok((await shown()) === 16, 'the button shows the rest');
    await p.click('[data-h="0"]');
    await p.click('#moreBtn');
    ok((await shown()) === 4, 'one logged today stays in view');
    await p.reload();
    ok((await shown()) === 4 && (await p.S()).pins.length === 3, 'favorites are saved');
    // Someone who never picked favorites gets an offer once there's a habit to go on
    const log = Object.fromEntries([1, 2, 3].map((n) => [day(n), { pts: 60, h: { bike: 1, recycle: 1, droplet: 1, unplug: n === 1 ? 1 : 0, gone: 3 } }]));
    const q = await pg({ lifetime: 600, level: 7, badges: ['first', 'level'], log });
    ok(/Show just the 3 I log most/.test(await q.tx('#moreBtn')), await q.tx('#moreBtn'));
    await q.click('#moreBtn');
    ok((await q.locator('#habits .habit:visible').count()) === 3 && (await q.S()).pins.length === 3 && /Show the other 12/.test(await q.tx('#moreBtn')), 'the usual ones become favorites');
    await q.click('.toast button');
    ok((await q.locator('#habits .habit:visible').count()) === 16 && !(await q.S()).pins.length, 'undo brings the list back');
  },
  async late() {
    const at = { time: new Date('2026-07-11T12:00:00-04:00'), ctx: { timezoneId: 'America/New_York' } };
    const q = await pg(null, at);
    await q.click('[data-h="0"]');
    ok(!(await q.isVisible('#lateBtn')), 'nothing to add to yesterday on the first day');
    // 5 days, then nothing on the 10th
    const st = { lifetime: 500, coins: 0, streak: 5, lastAction: '2026-07-09', badges: ['first'], log: { '2026-07-09': { pts: 10, h: { recycle: 1 } } } };
    let p = await pg(st, at);
    await p.click('#lateBtn');
    ok(/yesterday/.test(await p.tx('#hH')) && /Friday/.test(await p.tx('#hSub')), 'says which day it is');
    await p.click('[data-h="1"]');
    let s = await p.S();
    ok(s.streak === 6 && s.lastAction === '2026-07-10' && s.log['2026-07-10'].h.bike === 1 && !s.log['2026-07-11'], 'yesterday counts, and keeps the streak');
    await p.click('#lateBtn');
    await p.click('[data-h="0"]');
    s = await p.S();
    ok(s.streak === 7 && s.lifetime === 500 + 15 + 10 + 50 && s.log['2026-07-11'].h.recycle === 1, 'then today makes 7, with the bonus');
    // today first, which starts over at 1, then yesterday
    p = await pg(st, at);
    await p.click('[data-h="0"]');
    ok((await p.S()).streak === 1, 'a missed day starts over');
    await p.click('#lateBtn');
    await p.click('[data-h="1"]');
    s = await p.S();
    ok(s.streak === 7 && s.lifetime === 500 + 10 + 15 + 50, 'adding yesterday afterwards repairs it, with the bonus');
    await p.click('[data-h="2"]');
    ok((await p.S()).streak === 7 && (await p.S()).lifetime === 500 + 10 + 15 + 50 + 10, 'and only once');
    await p.click('.toast button');
    await p.waitForTimeout(50);
    ok((await p.S()).log['2026-07-10'].h.droplet === undefined, 'undo works for yesterday too');
    await p.go('games');
    await p.go('today');
    ok(/today/.test(await p.tx('#hH')), 'leaving the page goes back to today');
    // a forgiven day is given back when it turns out it wasn't missed
    p = await pg({ ...st, streak: 20 }, at);
    await p.click('[data-h="0"]');
    ok((await p.S()).streak === 21 && (await p.S()).rest === '2026-07-10', 'from 7 days on a missed day is forgiven');
    const paid = (await p.S()).lifetime;
    await p.click('#lateBtn');
    await p.click('[data-h="0"]');
    s = await p.S();
    ok(s.streak === 22 && s.rest === null && s.lifetime === paid + 10, 'logging it later counts it, frees the rest day and pays the same bonus only once');
  },
  async level() {
    const p = await pg({
      points: 95,
      lifetime: 95,
      level: 4,
      coins: 0,
      trees: ['oak'],
      activeTree: 'birch',
      streak: 2,
      lastAction: day(1),
      badges: ['first'],
    });
    await p.locator('[data-h="1"]').click();
    let s = await p.S();
    ok(s.level === 5 && s.points === 10 && s.trees.at(-1) === 'birch' && s.streak === 3, 'level saved instantly');
    ok((await p.tx('#stageName')).includes('Full birch'), 'full tree on show');
    await p.getByRole('button', { name: 'Undo' }).click();
    s = await p.S();
    ok(s.level === 4 && s.points === 95 && s.trees.length === 1 && s.streak === 2, 'undo a level-up');
    await p.waitForTimeout(3000);
    ok(!(await p.isVisible('#dMile')), 'no milestone after undo');
    await p.locator('[data-h="1"]').click();
    await p.waitForTimeout(3200);
    ok((await p.isVisible('#dMile')) && (await p.tx('#mT')).includes('Solar Champion'), 'milestone');
    await p.click('#dMile [data-close]');
    await p.reload();
    s = await p.S();
    ok(s.level === 5 && s.points === 10, 'survives reload');
  },
  async backout() {
    const p = await pg({ lifetime: 10, badges: ['first'] });
    await p.go('forest');
    await p.click('#shopBtn');
    await p.goBack();
    await p.waitForTimeout(150);
    ok((await p.isHidden('#dShop')) && (await p.isVisible('#habits')), 'the back button closes an open window');
  },
  async title() {
    const p = await pg({ lifetime: 390, level: 4, points: 95, trees: ['oak', 'oak', 'oak'], badges: ['first'] });
    await p.click('[data-h="0"]');
    await p.click('#shopBtn');
    await p.waitForTimeout(3300);
    ok(await p.isHidden('#dMile'), 'a new title waits while the shop is open');
    await p.keyboard.press('Escape');
    await p.waitForSelector('#dMile[open]', { timeout: 3000 });
    ok(/New title/.test(await p.tx('#mT')), 'and shows after it');
  },
  async old() {
    const p = await pg({
      points: 30,
      lifetime: 530,
      level: 6,
      coins: 9,
      trees: ['oak', 'constructor'],
      pets: ['bee'],
      streak: 6,
      lastAction: day(1),
      league: 'Lincoln High Green Team',
      avatar: 'constructor',
      name: '<b>x</b>',
      id: 'eco-abc',
    });
    let s = await p.S();
    ok(s.lifetime === 530 && s.trees.length === 1 && s.league === '' && s.id === 'eco-abc', 'old save loads');
    ok((await p.tx('#meName')) === '<b>x</b>', 'name escaped');
    await p.locator('[data-h="0"]').click();
    s = await p.S();
    ok(s.streak === 7 && s.lifetime === 590 && s.coins === 9 + 5 + 10, '7-day bonus + badges ' + s.coins);
    const q = await pg({ points: 0, lifetime: 10, streak: 9, lastAction: day(4) });
    ok((await q.tx('#streak')).startsWith('0-day'), 'broken streak shows 0');
    await q.locator('[data-h="0"]').click();
    ok((await q.S()).streak === 1, 'restarts at 1');
  },
  async midnight() {
    const p = await pg(
      { points: 0, lifetime: 10, streak: 3, lastAction: '2026-07-10', log: {} },
      { time: new Date('2026-07-11T23:58:00-04:00'), ctx: { timezoneId: 'America/New_York' } },
    );
    const a = await p.tx('#chTitle');
    for (let i = 0; i < 3; i++) await p.locator('[data-h="0"]').click();
    ok((await p.tx('#streak')) === '4-day streak', 'streak 4');
    await p.clock.runFor(5 * 60 * 1000);
    const c = await p.tx('#chTitle');
    ok(a !== c, 'challenge rolls over: ' + a + ' > ' + c);
    ok(!(await p.locator('[data-h="0"]').innerText()).includes('Done'), 'limits reset');
    await p.locator('[data-h="0"]').click();
    ok((await p.tx('#streak')) === '5-day streak', 'streak 5');
    await p.click('#quizBtn');
    ok((await p.locator('#quizQs .q').count()) === 5, '5 questions');
  },
  async goal() {
    const bike = { pts: 15, h: { bike: 1 }, g: {}, x: [] };
    const p = await pg(
      { lifetime: 100, coins: 0, log: { '2026-07-10': bike, '2026-07-11': bike } },
      { time: new Date('2026-07-11T12:00:00-04:00'), ctx: { timezoneId: 'America/New_York', viewport: { width: 390, height: 844 } } },
    );
    const set = async (h, n) => {
      await p.click('#goalBtn');
      await p.selectOption('#gHabit', h);
      await p.selectOption('#gDays', n);
      await p.click('#gSave');
    };
    const day = () => p.clock.fastForward(24 * 3600 * 1000);
    const coins = async () => (await p.S()).coins;
    await set('bike', '2');
    ok(/1 of 2/.test(await p.tx('#goalBtn')), 'only days since the goal was set count');
    await p.click('[data-h="1"]');
    ok(/1 of 2/.test(await p.tx('#goalBtn')), 'twice in one day is still one day');
    await day();
    const before = await coins();
    await p.click('[data-h="1"]');
    ok((await coins()) - before >= 5 && /Goal reached/.test(await p.tx('#goalBtn')), 'reaching it pays 5 coins');
    await p.click('.toast button');
    ok((await coins()) === before && /1 of 2/.test(await p.tx('#goalBtn')), 'undo takes it back');
    await p.click('[data-h="1"]');
    await set('recycle', '2');
    await p.click('[data-h="0"]');
    await day();
    const again = await coins();
    await p.click('[data-h="0"]');
    ok(/Goal reached/.test(await p.tx('#goalBtn')) && (await coins()) === again, 'a second goal in the same week pays nothing');
    for (let i = 0; i < 5; i++) await day();
    ok(/0 of 2/.test(await p.tx('#goalBtn')), 'a new week starts by itself');
    await p.locator('.habit').last().scrollIntoViewIfNeeded();
    await p.locator('#follow.on').waitFor({ timeout: 5000 });
    ok(true, 'progress follows along by the habits');
    await p.evaluate(() => scrollTo(0, 0));
    await p.locator('#follow:not(.on)').waitFor({ state: 'attached', timeout: 5000 });
    ok(true, 'and hides next to the tree');
    await p.click('#goalBtn');
    await p.click('#gOff');
    ok(/Set a goal/.test(await p.tx('#goalBtn')), 'the goal can be removed');
  },
  async nav() {
    for (const [w, h] of [
      [320, 640],
      [390, 844],
      [844, 390],
      [768, 1024],
      [820, 1180],
      [1024, 768],
      [1180, 820],
      [1440, 900],
    ]) {
      const p = await pg(null, { ctx: { viewport: { width: w, height: h }, reducedMotion: 'reduce' } });
      const now = () => p.locator('#nav [aria-current]').innerText();
      ok((await now()) === 'Today', `${w}: starts on Today`);
      for (const [name, id] of [
        ['Forest', 'fH'],
        ['Games', 'aH'],
        ['Progress', 'weekT'],
        ['Today', 'stageName'],
      ]) {
        await p.go(name.toLowerCase());
        const seen = await p.evaluate((id) => {
          const r = document.getElementById(id).getBoundingClientRect(),
            nav = document.getElementById('nav').getBoundingClientRect(),
            low = nav.width === innerWidth;
          return r.width > 0 && r.top >= 0 && r.bottom <= (low ? nav.top : innerHeight) && document.querySelectorAll('[data-page]:not([hidden])').length === 1;
        }, id);
        ok(seen && (await now()) === name, `${w}: ${name} opens alone, from its top`);
        const small = await p.evaluate(() =>
          [...document.querySelectorAll('.top button, .top a, main button')]
            .filter((e) => e.getClientRects().length && e.closest('.week') === null)
            .map((e) => [e.textContent.trim().slice(0, 20), e.getBoundingClientRect()])
            .filter(([t, r]) => r.height < 43.9 || r.width < (/^\d+$/.test(t) ? 30 : 43.9)) // seven days have to fit across a phone
            .map(([t]) => t),
        );
        ok(!small.length, `${w}: ${name} buttons are at least 44 px ${small}`);
        const end = await p.evaluate(() => {
          scrollTo(0, 1e6);
          const nav = document.getElementById('nav').getBoundingClientRect(),
            foot = document.querySelector('footer').getBoundingClientRect();
          return nav.width === innerWidth ? foot.bottom <= nav.top + 1 : foot.left >= nav.right;
        });
        ok(end, `${w}: the bar never covers the end of ${name}`);
      }
      const rail = await p.evaluate(() => {
        const all = [...document.querySelectorAll('.brand, #nav a, .chip')].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
        return all.every((r) => r.top >= 0 && r.bottom <= innerHeight + 1) && all.every((r, i) => all.every((q, j) => i >= j || r.right <= q.left + 1 || q.right <= r.left + 1 || r.bottom <= q.top + 1 || q.bottom <= r.top + 1));
      });
      ok(w === 844 || rail, `${w}: nothing in the bar is cut off or overlaps`);
      if (w >= 768 && h >= 600) {
        await p.locator('.habit').last().scrollIntoViewIfNeeded();
        ok(await p.locator('#xp').evaluate((e) => e.getBoundingClientRect().top > 0 && e.getBoundingClientRect().bottom <= innerHeight), `${w}: the tree and its points stay in view by the last habit`);
      }
      if (w === 390) {
        await p.click('[data-h="0"]');
        const gap = await p.evaluate(() => document.getElementById('nav').getBoundingClientRect().top - document.querySelector('.toast').getBoundingClientRect().bottom);
        ok(gap >= 0, 'messages sit above the bar');
      }
      await p.context().close();
    }
    const p = await pg();
    await p.keyboard.press('Tab');
    ok((await p.evaluate(() => document.activeElement.className)) === 'skip', 'the first Tab offers to skip the links');
    await p.keyboard.press('Enter');
    ok((await p.evaluate(() => document.activeElement.id)) === 'main', 'and it does');
    await p.go('forest');
    await p.go('games');
    await p.goBack();
    ok((await p.isVisible('#fH')) && (await p.title()) === 'Forest · EcoSphere', 'the back button goes to the page before');
    await p.reload();
    ok(await p.isVisible('#fH'), 'a reload stays on the same page');
    const q = await pg({ points: 95, lifetime: 95, coins: 0, trees: ['oak'], badges: ['first'] });
    await q.click('[data-h="1"]');
    await q.getByRole('button', { name: 'See forest' }).click();
    await q.locator('[data-page=forest]:not([hidden])').waitFor();
    ok((await q.isVisible('#fH')) && (await q.locator('#forestTrees > div').count()) === 2, 'a finished tree links to the forest');
  },
  async back() {
    const log = { pts: 30, h: { recycle: 2, bike: 1 }, g: {}, x: [] };
    const at = (st) => pg(st, { time: new Date('2026-07-20T12:00:00-04:00'), ctx: { timezoneId: 'America/New_York' } });
    const base = { lifetime: 900, points: 10, level: 9, name: 'Maya', stats: { best: 45 } };
    let p = await at({ ...base, streak: 45, lastAction: '2026-07-18' });
    ok(/keep your 45-day streak/.test(await p.tx('#pipSays')), 'one missed day: the streak can be kept');
    const top = () => p.locator('#habits').evaluate((x) => x.getBoundingClientRect().top + scrollY);
    const y = await top();
    await p.click('[data-h="0"]');
    ok((await p.tx('#streak')) === '46-day streak' && (await p.S()).rest === '2026-07-19', 'and it goes on');
    ok((await top()) === y, "the habits don't move after a tap");
    await p.click('.toast button');
    ok((await p.S()).rest === null && (await p.S()).streak === 45, 'undo gives the rest day back');
    for (const [why, st] of [
      ['a second miss in the same week', { streak: 45, lastAction: '2026-07-18', rest: '2026-07-15' }],
      ['two missed days', { streak: 45, lastAction: '2026-07-17' }],
      ['a short streak', { streak: 6, lastAction: '2026-07-18' }],
    ]) {
      p = await at({ ...base, ...st });
      ok((await p.tx('#streak')) === '0-day streak', why + ' ends the streak');
    }
    p = await at({ ...base, streak: 6, lastAction: '2026-07-06', log: { '2026-07-06': log, '2026-07-01': log } });
    ok(/Welcome back, Maya.*wakes me up/.test(await p.tx('#pipSays')), 'welcome back after two weeks');
    await p.click('#spanBtn');
    ok((await p.locator('#week button').count()) === 8 && /60 points from the last 8 weeks, 6 habits/.test(await p.tx('#weekSum')), 'last 8 weeks');
    await p.click('#week [data-d="5"]');
    ok(
      /6\/30 to 7\/6: 6 habits. Most often: Recycled ×4, Walked or biked ×2/.test(await p.tx('#weekDay')),
      'a week in words: ' + (await p.tx('#weekDay')),
    );
    await p.click('#spanBtn');
    ok((await p.locator('#week button').count()) === 7, 'and back to 7 days');
    p = await at(base);
    ok(await p.isHidden('#spanBtn'), 'no weeks button without older days');
  },
  async pip() {
    const zone = { timezoneId: 'America/New_York' };
    const at = async (st, hour = 12, ctx = {}) => {
      const p = await pg(st, { time: new Date(`2026-07-20T${hour}:00:00-04:00`), ctx: { ...zone, ...ctx } });
      p.mood = () => p.locator('#tree .pip').getAttribute('data-mood');
      return p;
    };
    const base = { lifetime: 900, points: 60, level: 9, badges: ['first', 'week'], stats: { best: 9 }, trees: ['oak'], streak: 9 };
    for (const [why, st, hour, mood, says] of [
      ['a first visit', null, 12, 'hello', /I'm Pip/],
      ['a new day', { ...base, lastAction: '2026-07-19' }, 12, 'hope', /Ready for day 10/],
      ['a streak at risk in the evening', { ...base, lastAction: '2026-07-19' }, 19, 'worried', /9-day streak ends at midnight/],
      ['a forgiven day', { ...base, lastAction: '2026-07-18' }, 12, 'worried', /that's okay/],
      ['a missed day', { ...base, streak: 3, lastAction: '2026-07-18' }, 12, 'sad', /missed you/],
      ['a long break', { ...base, lastAction: '2026-07-01' }, 12, 'asleep', /Welcome back/],
      ['a day with a habit', { ...base, lastAction: '2026-07-20', log: { '2026-07-20': { pts: 10, h: { bike: 1 }, g: {}, x: [] } } }, 19, 'happy', /15 more points/],
      ['a busy day', { ...base, lastAction: '2026-07-20', log: { '2026-07-20': { pts: 30, h: { bike: 2, recycle: 1 }, g: {}, x: [] } } }, 12, 'proud', /3 habits today/],
      ['a save without a last day', { lifetime: 50, points: 50 }, 12, 'hope', /start a streak/],
    ]) {
      const p = await at(st, hour);
      ok((await p.mood()) === mood && says.test(await p.tx('#pipSays')), `Pip is ${mood} on ${why}: ` + (await p.tx('#pipSays')));
      if (mood !== 'asleep') continue;
      await p.click('[data-h="0"]');
      ok((await p.mood()) === 'cheer' && /awake/.test(await p.tx('#pipSays')), 'a habit wakes Pip up');
      await p.clock.runFor(4000);
      ok((await p.mood()) === 'happy', 'and Pip stays happy after the cheer');
      await p.click('[data-h="0"]');
      await p.getByRole('button', { name: 'Undo' }).click();
      ok((await p.mood()) === 'oops', 'undo surprises Pip');
      await p.click('[data-h="0"]');
      await p.click('[data-h="0"]');
      await p.locator('[data-h="0"]').click({ force: true });
      ok((await p.mood()) === 'wink', 'a fourth tap gets a wink');
    }
    // The evening comes while the page is open
    let p = await at({ ...base, lastAction: '2026-07-19' }, 17);
    await p.clock.fastForward('01:01:00');
    ok((await p.mood()) === 'worried', 'Pip starts to worry at 6 PM');
    // Celebrations
    p = await at({ ...base, points: 95, streak: 6, lastAction: '2026-07-19' });
    await p.click('[data-h="0"]');
    ok((await p.tx('.yay b')) === 'Full oak tree!' && (await p.mood()) === 'party', 'a full tree gets a big celebration');
    await p.clock.runFor(2700);
    ok((await p.tx('.yay b')) === '7-day streak!', 'then the streak gets its own');
    const life = (await p.S()).lifetime;
    await p.mouse.click(590, 410);
    ok((await p.locator('.yay').count()) === 0 && (await p.S()).lifetime === life, 'a tap ends it without logging anything');
    p = await at({ ...base, points: 95, lastAction: '2026-07-20' });
    await p.click('[data-h="0"]');
    await p.getByRole('button', { name: 'Undo' }).click();
    ok((await p.locator('.yay').count()) === 0, 'undo ends the celebration');
    // Long names stay on the screen, also without motion
    for (const width of [320, 390, 768, 1180]) {
      p = await at({ ...base, points: 95, activeTree: 'sakura', lastAction: '2026-07-20' }, 12, { viewport: { width, height: 740 }, reducedMotion: 'reduce' });
      await p.click('[data-h="0"]');
      const r = await p.locator('.yay b').boundingBox();
      ok(r.x >= 0 && r.x + r.width <= width, `${width}: the longest celebration fits`);
    }
  },
  async quiz() {
    const p = await pg();
    const r = await p
      .evaluate(() => {
        let seen = [],
          pos = [0, 0, 0];
        const per = [];
        for (let n = 20000; n < 20040; n++) {
          const q = dailyQuizT(n);
          per.push(q.map((x) => x.q));
          q.forEach((x) => pos[x.a]++);
        }
        return { per, pos };
      })
      .catch(() => null);
    await p.click('#quizBtn');
    await p.click('#quizDone');
    ok(await p.evaluate(() => document.querySelector('#dQuiz').contains(document.querySelector('.toast'))), 'toast sits inside dialog');
    for (let i = 0; i < 5; i++) await p.locator('.q').nth(i).locator('button').first().click();
    await p.click('#quizDone');
    let s = await p.S();
    ok(s.quizScore >= 0 && s.quizDate === day(), 'quiz scored ' + s.quizScore);
    ok((await p.locator('.q .right').count()) === 5, 'answers marked');
  },
  async quizwin() {
    const src = fs.readFileSync(code, 'utf8');
    const pool = eval(src.match(/const quizPool = (\[[\s\S]*?\n\]);/)[1]);
    ok(pool.length === 45 && pool.every((x) => x.o.length === 3 && new Set(x.o).size === 3), '45 questions');
    const p = await pg();
    await p.click('#quizBtn');
    for (let i = 0; i < 5; i++) {
      const t = (await p.locator('.q p').nth(i).innerText()).replace(/^\d\. /, '');
      await p
        .locator('.q')
        .nth(i)
        .getByRole('button', { name: pool.find((x) => x.q === t).o[0] })
        .click();
    }
    await p.click('#quizDone');
    const s = await p.S();
    ok(s.quizScore === 5 && s.coins === 1 && s.stats.quiz === 1, 'perfect quiz pays');
    const fn = new Function(
      src.match(/const shuffle = .*/)[0] +
        src.match(/const seeded = .*/)[0] +
        'const quizPool=' +
        JSON.stringify(pool) +
        ';' +
        src.match(/function dailyQuiz[\s\S]*?\n}/)[0].replace('n = dayNum()', 'n') +
        'return dailyQuiz',
    )();
    let g = true,
      pos = [0, 0, 0];
    for (let n = 19998; n < 20403; n += 9) {
      const a = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((k) => fn(n + k));
      if (new Set(a.map((x) => x.q)).size !== 45) g = false;
      a.forEach((x) => {
        pos[x.a]++;
        if (pool.find((y) => y.q === x.q).o[0] !== x.o[x.a]) g = false;
      });
    }
    ok(g, 'no repeats in 9 days, answers right');
    console.log('     answer spread', pos.join('/'));
  },
  async focus() {
    const p = await pg();
    await p.focus('#quizBtn');
    await p.keyboard.press('Enter');
    ok((await p.evaluate(() => document.activeElement.id)) === 'qT', 'window title gets focus');
    await p.keyboard.press('Escape');
    ok((await p.evaluate(() => document.activeElement.id)) === 'quizBtn', 'focus returns to the button');
    await p.click('#quizBtn');
    await p.click('#quizJump');
    await p.waitForTimeout(700);
    ok(
      await p.evaluate(() => {
        const r = document.querySelector('#quizQs').getBoundingClientRect(),
          d = document.querySelector('#dQuiz .db').getBoundingClientRect();
        return Math.abs(r.top - d.top) < 40;
      }),
      'skip to questions',
    );
  },
  // Every game from start to finish without a mouse or touch
  async keyboard() {
    const p = await pg();
    const at = () =>
      p.evaluate(() => document.activeElement.id || Object.entries(document.activeElement.dataset).join() || document.activeElement.tagName);
    const start = async (g) => {
      await p.focus(`[data-game=${g}]`);
      await p.keyboard.press('Enter');
    };
    const tabTo = async (sel) => {
      for (let i = 0; i < 40; i++) {
        if (await p.evaluate((s) => document.activeElement.matches(s), sel)) return;
        await p.keyboard.press('Tab');
      }
      throw new Error('cannot reach ' + sel);
    };
    await tabTo('#nav a[href="#games"]');
    await p.keyboard.press('Enter');
    await p.locator('[data-page=games]:not([hidden])').waitFor();
    await start('recycle');
    await tabTo('[data-bin="recycle"]');
    for (let i = 0; i < 40 && (await p.isHidden('#rrEnd')); i++) {
      await p.keyboard.press('Enter');
      await p.waitForTimeout(320);
    }
    ok((await at()) === 'rrAgain', 'Recycle rush ends on Play again');
    await p.keyboard.press('Enter');
    ok((await at()) === 'bin,recycle', 'and starts again on the bins');
    await p.keyboard.press('Escape');
    await start('solar');
    await tabTo('#spCatch');
    for (let i = 0; i < 400 && (await p.isHidden('#spEnd')); i++) {
      const [sun, panel] = await p.evaluate(() =>
        ['#spSun', '#spPanels'].map((s) => [...document.querySelector(s).children].findIndex((x) => x.querySelector('.sunb,.panel'))),
      );
      await p.keyboard.press(sun === panel ? 'Enter' : sun < panel ? 'ArrowLeft' : 'ArrowRight');
      if (i === 0)
        ok(/sun/i.test(await p.locator('#spSay').textContent()), 'the sun and panel are described: ' + (await p.locator('#spSay').textContent()));
      await p.waitForTimeout(30);
    }
    ok((await at()) === 'spAgain', 'Solar align ends on Charge another');
    await p.keyboard.press('Escape');
    await start('pipe');
    await tabTo('#lpGrid button');
    const before = await p.evaluate(() => document.activeElement.ariaLabel);
    await p.keyboard.press('Enter');
    const after = await p.evaluate(() => document.activeElement.ariaLabel);
    ok(before !== after && /opens (up|right|down|left) and/.test(after), 'a pipe says how it is turned: ' + after);
    await p.keyboard.press('Escape');
    await start('vampire');
    await tabTo('#vpStart');
    await p.keyboard.press('Enter');
    ok((await at()).startsWith('c,0'), 'Vampire power starts on the grid');
    await p.waitForFunction(() => !document.querySelector('#vpStart').disabled, null, { timeout: 40000, polling: 250 });
    ok((await at()) === 'vpStart', 'and ends on Play again');
    await p.keyboard.press('Escape');
    await p.click('#shopBtn');
    const names = await p.locator('[data-buy]').evaluateAll((l) => l.map((b) => b.ariaLabel));
    ok(new Set(names).size === 12, 'every Buy button has its own name: ' + names[0]);
  },
  async shop() {
    const p = await pg({ coins: 30, lifetime: 200, level: 2, trees: ['oak'], badges: ['first'] });
    await p.click('#shopBtn');
    await p.click('[data-buy="birch"]');
    let s = await p.S();
    ok(s.activeTree === 'birch' && s.trees.length === 2, 'buy');
    const c = s.coins;
    await p.focus('[data-grow="oak"]');
    await p.keyboard.press('Enter');
    ok(
      await p.evaluate(() => document.activeElement !== document.body && document.querySelector('#dShop').contains(document.activeElement)),
      'keyboard keeps its place in the shop',
    );
    s = await p.S();
    ok(s.activeTree === 'oak' && s.coins === c, 'grow owned kind free');
    await p.click('[data-shop="pets"]');
    await p.click('[data-buy="bee"]');
    ok((await p.S()).pets.length === 1, 'pet');
    await p.keyboard.press('Escape');
    await p.locator('[data-shop]').count();
    await p.locator('#biomeTabs button').first().focus();
    await p.keyboard.press('ArrowRight');
    ok((await p.locator('.toast').last().innerText()).includes('opens at level 10'), 'arrow key on tabs');
  },
  async backup() {
    const p = await pg({ coins: 3, lifetime: 300, level: 3, name: 'Maya', trees: ['oak', 'birch'], points: 20 });
    await p.click('#meBtn');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#bkSave')]);
    const f = tmp + '/bk.json';
    await d.saveAs(f);
    const q = await pg({ lifetime: 5, name: 'Other' });
    await q.click('#meBtn');
    await q.setInputFiles('#bkFile', f);
    await q.waitForSelector('#bkAsk:not([hidden])');
    ok((await q.S())?.name !== 'Maya', 'asks first');
    await q.click('#bkYes');
    const s = await q.S();
    ok(s.name === 'Maya' && s.lifetime === 300 && s.trees.length === 2, 'restored');
    fs.writeFileSync(tmp + '/no.json', '{"a":1}');
    await q.click('#meBtn');
    await q.setInputFiles('#bkFile', tmp + '/no.json');
    await q.waitForTimeout(200);
    ok((await q.S()).name === 'Maya' && !(await q.isVisible('#bkAsk')), 'bad file refused');
    await q.fill('#pName', 'Neo');
    await q.fill('#pBio', 'Bike <i>daily</i>');
    await q.click('#pSave');
    ok((await q.tx('#pledge')).includes('Bike <i>daily</i>'), 'pledge shown, escaped');
  },
  // Ways to lose saved progress, and what stops them
  async keepsafe() {
    const at = { time: new Date(2026, 6, 20, 16) },
      log = Object.fromEntries([15, 16, 17, 18, 19, 20].map((d) => [`2026-07-${d}`, { pts: 20, h: { recycle: 2 }, g: {}, x: [] }])),
      st = { lifetime: 640, level: 7, points: 40, coins: 9, streak: 6, lastAction: '2026-07-20', log, badges: ['first'], stats: { habits: { recycle: 30 }, best: 6 } };
    const p = await pg(st, at),
      raw = () => p.evaluate(() => localStorage['ecosphere.v1']);
    // A second tab saves while this one is paused and hears nothing about it
    const newer = JSON.stringify({ ...(await p.S()), lifetime: 700, points: 0, level: 8 });
    await p.evaluate((x) => (localStorage['ecosphere.v1'] = x), newer);
    await Promise.all([p.waitForEvent('load'), p.click('[data-h="0"]')]);
    ok((await p.S()).lifetime === 700, "an old tab doesn't save over a newer one");
    await p.click('[data-h="1"]');
    ok((await p.S()).lifetime === 715, 'and carries on from it');
    await p.evaluate((x) => (localStorage['ecosphere.v1'] = x), newer);
    await Promise.all([p.waitForEvent('load'), p.evaluate(() => document.dispatchEvent(new Event('visibilitychange', { bubbles: true })))]);
    ok((await p.tx('#life')) === '700', 'coming back to an old tab catches it up');
    // A damaged save falls back to the copy from the last time the app was opened
    for (const broken of ['{"lifetime":7', '[]', '7']) {
      await p.evaluate((x) => (localStorage['ecosphere.v1'] = x), broken);
      await p.reload();
      ok((await p.S()).lifetime === 700 && /was damaged/.test(await p.tx('#toasts')), 'a damaged save comes back: ' + broken);
    }
    // Full storage: the spare copies go before the save does
    await p.evaluate(() => {
      const real = Storage.prototype.setItem;
      window.room = 1;
      Storage.prototype.setItem = function (k, v) {
        if (Object.keys(localStorage).filter((x) => /copy|damaged|before/.test(x)).length > window.room) throw new DOMException('full', 'QuotaExceededError');
        real.call(this, k, v);
      };
    });
    await p.click('[data-h="2"]');
    ok((await p.S()).lifetime === 710 && (await p.evaluate(() => !localStorage['ecosphere.v1.damaged'] && !!localStorage['ecosphere.v1.copy'])), 'full storage drops a spare copy first');
    await p.evaluate(() => (window.room = -1));
    await p.click('[data-h="2"]');
    ok(/Download a backup/.test(await p.tx('#toasts')) && (await p.isVisible('#unsaved')) && (await p.S()).lifetime === 710, 'when nothing helps it says so, and the last save stays');
    // The reminder: once a month, only when there's something to lose
    await p.reload();
    ok(await p.isVisible('#keep'), 'offers a backup after 5 days');
    await p.click('#keepNo');
    await p.reload();
    ok(await p.isHidden('#keep'), '"Not now" is remembered');
    await p.clock.setSystemTime(new Date(2026, 7, 18, 16));
    await p.reload();
    ok(await p.isHidden('#keep'), 'quiet for a month');
    await p.clock.setSystemTime(new Date(2026, 7, 20, 16));
    await p.reload();
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#keepGo')]);
    ok((await p.isHidden('#keep')) && JSON.parse(fs.readFileSync(await d.path(), 'utf8')).data.lifetime === 710, 'then once more, and it downloads the backup');
    const q = await pg({ ...st, log: { '2026-07-20': log['2026-07-20'] } }, at);
    ok(await q.isHidden('#keep'), 'not in the first days');
    // The wrong backup
    await q.click('#meBtn');
    ok(await q.isHidden('#bkUndo'), 'nothing to undo yet');
    fs.writeFileSync(tmp + '/old.json', JSON.stringify({ app: 'ecosphere', saved: '2026-06-01T12:00:00Z', data: { lifetime: 50, points: 50, name: 'Old' } }));
    await q.setInputFiles('#bkFile', tmp + '/old.json');
    await q.waitForSelector('#bkAsk:not([hidden])');
    ok(/^You have more points now than in this backup\. Backup from June 1, 2026: level 1/.test(await q.tx('#bkAskD')), await q.tx('#bkAskD'));
    await q.click('#bkYes');
    ok((await q.S()).lifetime === 50, 'restored anyway');
    await q.reload();
    await q.click('#meBtn');
    ok((await q.tx('#bkUndo')) === 'Undo the restore: back to level 7, 640 pts', await q.tx('#bkUndo'));
    await q.click('#bkUndo');
    ok((await q.S()).lifetime === 640 && (await q.S()).streak === 6, 'the wrong backup can be undone, even later');
    await q.clock.setSystemTime(new Date(2026, 7, 20, 16));
    await q.reload();
    await q.click('#meBtn');
    ok(await q.isHidden('#bkUndo'), 'for a month');
    // Nothing to fall back on
    await q.evaluate(() => (localStorage.removeItem('ecosphere.v1.copy'), (localStorage['ecosphere.v1'] = '{"lifeti')));
    await q.reload();
    ok(/couldn't be read/.test(await q.tx('#toasts')) && (await q.evaluate(() => localStorage['ecosphere.v1.damaged'] === '{"lifeti')), 'a damaged save without a copy says so, and is kept');
  },
  async whatsnext() {
    const at = (n) => ({ time: new Date(2026, 9, n, 16) }),
      day = (d) => `2026-10-${d}`,
      log = Object.fromEntries([14, 15, 16, 17, 18, 19].map((d) => [day(d), { pts: 20, h: { recycle: 2 }, g: {}, x: [] }])),
      st = { lifetime: 640, level: 7, points: 10, streak: 6, lastAction: day(19), log, badges: ['first'], stats: { best: 6 } };
    const line = (p) => p.tx('#hSub'),
      top = (p) => p.evaluate(() => document.getElementById('habits').getBoundingClientRect().top + scrollY);
    const p = await pg(st, at(20)),
      y = await top(p);
    ok((await line(p)) === 'One habit brings your streak to day 7 and pays 50 points and 5 coins.', await line(p));
    await p.click('[data-h="0"]');
    ok((await line(p)) === 'Your streak is at day 7. Day 14 pays 50 points and 5 coins.' && (await top(p)) === y, 'after a habit it looks ahead, and nothing moves');
    await p.click('.toast button');
    ok(/^One habit brings your streak to day 7/.test(await line(p)), 'undo takes it back');
    const q = await pg({ ...st, streak: 5 }, at(20));
    await q.click('[data-h="0"]');
    ok((await line(q)) === 'Your streak is at day 6. Tomorrow pays 50 points and 5 coins.', await line(q));
    const e = await pg({ ...st, streak: 2, lastAction: '2026-12-03' }, { time: new Date(2026, 11, 4, 16) }); // December 5 is World Soil Day
    await e.click('[data-h="0"]');
    ok((await line(e)) === 'Your streak is at day 3. Tomorrow is an eco day: 3 extra coins.', await line(e));
    const r = await pg({ ...st, streak: 2, lastAction: day(19) }, at(28));
    ok((await line(r)) === 'One habit starts a new streak. Day 7 pays 50 points and 5 coins.', await line(r));
    const n = await pg();
    await n.click('[data-h="0"]');
    ok(/^Tap up to 3 times each\. One a day keeps your streak/.test(await line(n)), 'the first day explains the basics');
  },
  async pipes() {
    const p = await pg();
    await p.click('[data-game="pipe"]');
    // Finds a route by trying every pipe in every direction, then taps it into place
    const solve = () =>
      p.evaluate(() => {
        const cells = [...document.querySelectorAll('#lpGrid .cell')],
          n = Math.sqrt(cells.length);
        const turned = (b) => Math.round(parseFloat(b.firstElementChild.style.transform.slice(7)) / 90) % 4;
        const walk = (i, from, seen) => {
          if (seen.has(i)) return null;
          for (let r = 0; r < 4; r++) {
            if (cells[i].disabled && r !== turned(cells[i])) continue;
            const ends = (cells[i].querySelector('path') ? [0, 1] : [0, 2]).map((s) => (s + r) % 4);
            if (!ends.includes(from)) continue;
            const out = ends[0] === from ? ends[1] : ends[0],
              row = Math.floor(i / n),
              col = i % n;
            if (i === n * n - 1 && out === 2) return [[i, r]];
            const next = [row ? i - n : -1, col < n - 1 ? i + 1 : -1, row < n - 1 ? i + n : -1, col ? i - 1 : -1][out];
            const rest = next < 0 ? null : walk(next, (out + 2) % 4, new Set([...seen, i]));
            if (rest) return [[i, r], ...rest];
          }
          return null;
        };
        const route = walk(0, 0, new Set());
        for (const [i, r] of route) while (!/Water's/.test(document.querySelector('#lpMsg').textContent) && turned(cells[i]) !== r) cells[i].click();
        return [n, !!route];
      });
    for (let i = 0; i < 40 && (await p.locator('#lpGrid .leak').count()); i++) await p.locator('#lpGrid .leak').first().click();
    ok(/Water's/.test(await p.tx('#lpMsg')), 'turning every yellow pipe solves the first puzzle');
    await p.reload();
    await p.evaluate(() => localStorage.clear());
    await p.reload();
    await p.click('[data-game="pipe"]');
    for (let g = 0; g < 4; g++) {
      const [n] = await solve(),
        m = await p.tx('#lpMsg');
      ok(n === (g ? 4 : 3), `puzzle ${g + 1} is ${n}x${n}`);
      ok(g < 3 ? /\+15 pts/.test(m) : /Practice/.test(m), `pipe ${g + 1}: ${m} ${await p.tx('#lpMoves')}`);
      if (g) ok((await p.evaluate(() => document.querySelectorAll('#lpGrid .fixed').length)) >= 7, 'water shows in the pipes');
      await p.click('#lpNew');
    }
    ok((await p.S()).lifetime === 45, '3 paid rounds');
    // The puzzle maker never hands out a solved or impossible puzzle
    let bad = 0;
    for (let k = 0; k < 40; k++) {
      if (/Water's/.test(await p.tx('#lpMsg'))) bad++;
      if (!(await solve())[1]) bad++;
      await p.click('#lpNew');
    }
    ok(!bad, '40 more puzzles can all be solved');
    await p.keyboard.press('Escape');
    ok((await p.locator('[data-game="pipe"] .pay').innerText()) === 'Practice only', 'card says practice');
  },
  async ecodays() {
    const at = (m, d, save = {}, y = 2027) => pg({ lifetime: 40, coins: 10, badges: ['first'], ...save }, { time: new Date(y, m - 1, d, 12) });
    let p = await at(3, 22);
    ok(/Today is World Water Day/.test(await p.tx('#ecoDay')) && /Saved water or Shorter shower/.test(await p.tx('#ecoDay')), 'named on the day');
    await p.click('[data-h="0"]');
    ok((await p.S()).coins === 10, 'another habit pays nothing extra');
    await p.click('[data-h="2"]');
    let s = await p.S();
    ok(s.coins === 13 && s.eco === '2027-03-22' && /You did your part/.test(await p.tx('#ecoDay')), '3 coins for a matching habit');
    await p.click('[data-h="2"]');
    ok((await p.S()).coins === 13, 'only once');
    await p.go('progress');
    ok((await p.locator('#calDays .eco').count()) === 4 && /Zero Waste, March 30/.test(await p.tx('#calEco')), 'marked on the calendar');
    p = await at(3, 22);
    await p.click('[data-h="2"]');
    await p.click('.toast button');
    s = await p.S();
    ok(s.coins === 10 && !s.eco, 'undo takes the coins back');
    p = await at(4, 30);
    ok(/Arbor Day/.test(await p.tx('#ecoDay')), 'last Friday in April 2027');
    p = await at(4, 24, {}, 2026);
    ok(/Arbor Day/.test(await p.tx('#ecoDay')), 'last Friday in April 2026');
    p = await at(4, 22);
    await p.click('[data-h="12"]');
    ok((await p.S()).coins === 13, 'any habit counts on Earth Day');
    p = await at(3, 23, { log: { '2027-03-20': { pts: 10, h: { recycle: 1 }, g: {}, x: [] } } });
    ok(await p.isHidden('#ecoDay'), 'gone the day after');
    await p.click('#lateBtn');
    await p.click('[data-h="2"]');
    ok((await p.S()).coins === 10, 'logging yesterday pays no eco day coins');
    p = await at(12, 31);
    await p.go('progress');
    ok(/Clean Energy, January 26/.test(await p.tx('#calEco')), 'next one is in the new year');
  },
  async calm() {
    const p = await pg({}, { time: new Date(2026, 6, 10, 16) });
    ok((await p.isHidden('#goalBtn')) && (await p.isVisible('#findBtn')) && (await p.isHidden('#also')), 'one suggestion on the first visit');
    await p.go('progress');
    ok((await p.isHidden('#codeBtn')) && (await p.isHidden('#printBtn')), 'nothing to share yet');
    await p.go('forest');
    ok(await p.isHidden('#nativeBtn'), 'no filter for an empty forest');
    await p.go('today');
    const top = () => p.evaluate(() => document.querySelector('[data-h="0"]').getBoundingClientRect().top + scrollY);
    const was = await top();
    await p.click('[data-h="0"]');
    ok((await p.isVisible('#goalBtn')) && (await p.isHidden('#findBtn')) && (await top()) === was, 'the list stays put after the first tap');
    await p.go('games');
    await p.go('today');
    ok(/Daily quiz\s.*\+1 coin.*Photo\s.*\+\d+ pts/s.test(await p.tx('#also')), 'the rest shows up after one habit');
    await p.click('#alsoPhoto');
    ok(await p.evaluate(() => document.activeElement.id === 'chBtn'), 'the photo shortcut goes to its card');
    await p.click('#alsoQuiz');
    ok(await p.isVisible('#dQuiz'), 'the quiz shortcut opens the quiz');
    const q = await pg({ lifetime: 600, points: 0, level: 7, quizDate: '2026-07-10', quizScore: 5 }, { time: new Date(2026, 6, 10, 16) });
    ok(/Quiz done/.test(await q.tx('#also')), 'a finished one is checked off');
    const r = await pg({ lifetime: 600, level: 7, quizDate: '2026-07-10', quizScore: 5, challengeDate: '2026-07-10' }, { time: new Date(2026, 6, 10, 16) });
    ok(await r.isHidden('#also'), 'gone when both are done');
  },
  async notice() {
    const at = { time: new Date(2026, 6, 15, 16) }; // a Wednesday
    const log = {};
    for (let i = 0; i < 30; i++) {
      const d = new Date(2026, 6, 15 - i);
      log[day(i, new Date(2026, 6, 15))] = { pts: 20, h: { recycle: 1, ...(i && i < 8 ? { bike: 1 } : {}), ...(i > 16 ? { sprout: 1 } : {}), ...(d.getDay() === 6 ? { droplet: 3 } : {}) }, g: {}, x: [] };
    }
    const st = { lifetime: 600, streak: 30, lastAction: '2026-07-15', log, badges: ['first'], stats: { habits: { recycle: 30, bike: 7, sprout: 13, droplet: 12 }, best: 30 } };
    let p = await pg(st, at);
    await p.go('progress');
    const said = await p.locator('#noticeList li').allTextContents();
    ok(said.join('|') === '7 habits more than the week before.|Walked or biked went up the most: 7 times, from 0.|Saturday is your busiest day.', said.join(' | '));
    for (const k in log) log[k].h = { recycle: 1, ...(k < '2026-06-29' ? { sprout: 1 } : {}) };
    p = await pg(st, at);
    await p.go('progress');
    ok(/The same number.*You used to log "Composted" often/s.test(await p.tx('#noticeList')), await p.tx('#noticeList'));
    p = await pg({ ...st, log: Object.fromEntries(Object.entries(log).slice(0, 9)) }, at);
    await p.go('progress');
    ok(await p.isHidden('#notice'), 'nothing to say before two weeks');
  },
  async homeprojects() {
    const p = await pg({ lifetime: 40, points: 40, coins: 0, badges: ['first'], projects: { leaks: { s: [0, 0, 9, 'x', 1], n: 5, d: '2999-01-01' }, nope: { s: [] } } }, { time: new Date(2026, 6, 10, 16) });
    ok(/Leak hunt: 2 of 5/.test(await p.tx('#projBtn')), 'picks up where it was, without the broken parts');
    await p.click('#projBtn');
    await p.click('[data-proj=trash]');
    await p.click('#pjDone');
    ok((await p.S()).coins === 0, 'needs every step');
    for (let i = 0; i < 5; i++) await p.check(`[data-step="${i}"]`);
    ok(/write what you found/.test(await p.tx('#pjSays')), 'then asks what turned up');
    await p.click('#pjDone');
    ok((await p.S()).coins === 0 && (await p.evaluate(() => document.activeElement.id)) === 'pjNote', 'and needs an answer');
    await p.fill('#pjNote', '<b>Snack</b> bags');
    await p.uncheck('[data-step="4"]');
    await p.check('[data-step="4"]');
    await p.click('#pjDone');
    let s = await p.S();
    ok(s.coins === 10 && s.points === 70 && s.projects.trash.d === '2026-07-10', '30 points and 10 coins');
    ok((await p.isHidden('#pjDone')) && (await p.isDisabled('[data-step="0"]')), 'pays once');
    await p.click('#pjBack');
    ok(/Finished July 10/.test(await p.tx('[data-proj=trash]')), 'shows as finished');
    await p.reload();
    await p.evaluate(() => (window.print = () => {}));
    await p.click('#printBtn');
    const r = await p.evaluate(() => document.getElementById('report').innerHTML);
    ok(r.includes('Trash count') && r.includes('&lt;b&gt;Snack&lt;/b&gt; bags') && r.includes('home project'), 'goes on the report as plain text');
    ok(!('nope' in (await p.S()).projects), 'unknown projects are dropped');
  },
  async finder() {
    const p = await pg({}, { time: new Date(2026, 6, 10, 16) });
    const answer = async list => {
      for (const a of list) await p.click(`#fiQ [data-a="${a}"]`);
    };
    const picks = () => p.locator('#fiList b').allTextContents();
    await p.click('#findBtn');
    await answer([2, 1]);
    await p.click('#fiBack');
    ok((await p.locator('#fiQ [aria-pressed=true]').textContent()) === 'At some meals', 'back shows the last answer');
    await answer([2, 0, 2, 1, 2, 0]);
    ok((await picks()).join() === 'Shorter shower,Lights off,Composted', 'most room first: ' + (await picks()));
    await p.click('#fiAgain');
    await answer([2, 2, 2, 2, 2, 2, 2]);
    ok(/already do all seven/.test(await p.tx('#fiSays')) && (await picks()).join() === 'Planted flowers,Picked up litter,Reused packaging', 'something new to try');
    await p.click('#fiAgain');
    await answer([0, 2, 0, 2, 2, 2, 2]);
    ok(/already do most/.test(await p.tx('#fiSays')) && (await picks()).join() === 'Walked or biked,Shorter shower,Planted flowers', 'fills up to 3');
    await p.click('#fiUse');
    let s = await p.S();
    ok(s.pins.join() === 'bike,shower-head,flower-2' && s.goal.h === 'bike' && s.goal.n === 3 && s.goal.from === '2026-07-10', 'sets favorites and a goal');
    ok((await p.locator('#habits [data-h]:visible').count()) === 3 && (await p.isHidden('#findBtn')), 'the rest fold away');
    await p.click('[data-h="1"]');
    await p.click('#editBtn');
    await p.click('#findBtn');
    await answer([0, 0, 0, 0, 0, 0, 0]);
    ok(await p.isHidden('#fiGoalL'), 'keeps the goal that is running');
    await p.click('#fiUse');
    s = await p.S();
    ok(s.goal.h === 'bike' && s.pins.join() === 'bike,carrot,shower-head', 'new favorites only');
  },
  async month() {
    const d = (day, h, pts, n) => [`2026-0${day}`, { pts, h, g: {}, x: [], ...(n ? { n } : {}) }];
    const log = Object.fromEntries([d('6-03', { bike: 2 }, 30), d('7-01', { recycle: 1 }, 10), d('7-08', { bike: 1, droplet: 2 }, 95, 'secret note')]);
    const p = await pg({ lifetime: 135, log, badges: ['first'] }, { time: new Date(2026, 6, 10, 16) });
    await p.evaluate(() => {
      window.said = [];
      const real = CanvasRenderingContext2D.prototype.fillText;
      CanvasRenderingContext2D.prototype.fillText = function (t, ...a) {
        window.said.push(String(t));
        return real.call(this, t, ...a);
      };
    });
    const get = async (btn = '#calPic') => {
      await p.evaluate(() => { window.said = []; });
      const [file] = await Promise.all([p.waitForEvent('download'), p.click(btn)]);
      return [file.suggestedFilename(), await p.evaluate(() => window.said)];
    };
    let [name, said] = await get();
    ok(name === 'my-month-2026-07.png' && said[0] === 'July 2026', name);
    ok(said.includes('2') && said.includes('4') && said.includes('105'), 'totals');
    ok(said.some(t => t.startsWith('Saved water ×2')) && said.some(t => /^8 gal water saved  ·  0\.9 lbs CO₂ avoided$/.test(t)), said.slice(-6).join(' | '));
    ok(!said.some(t => /secret/.test(t)), 'notes stay out');
    await p.click('#calPrev');
    [name, said] = await get();
    ok(name === 'my-month-2026-06.png' && said[0] === 'June 2026' && said.includes('Walked or biked ×2'), 'the month before');
    [name, said] = await get('#calYear');
    ok(name === 'my-year-2026.png' && said[0] === 'My 2026' && said.includes('December') && said.includes('135') && said.includes('July, 105 points') && said.includes('3'), 'the whole year ' + said.slice(-9).join(' | '));
    ok(!said.some(t => /secret/.test(t)), 'notes stay out of the year too');
    const q = await pg({}, { time: new Date(2026, 6, 10, 16) });
    await q.go('progress');
    ok(await q.isHidden('#calPic') && (await q.isHidden('#calYear')), 'no picture of an empty month or year');
  },
  async shower() {
    const p = await pg({ lifetime: 10, badges: ['first'], shower: 4 }, { time: new Date(2026, 6, 10, 16) });
    await p.evaluate(() => {
      window.notes = 0;
      const real = AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator = function () {
        window.notes++;
        return real.call(this);
      };
    });
    const notes = () => p.evaluate(() => window.notes);
    await p.click('#showerBtn');
    ok((await p.tx('#shTime')) === '4:00' && /about 10 gallons/.test(await p.tx('#shSays')), 'starts from the saved goal');
    await p.click('[data-min="3"]');
    ok((await p.S()).shower === 3 && (await p.tx('#shTime')) === '3:00' && /7\.5 gallons/.test(await p.tx('#shSays')), 'a new goal is saved');
    await p.click('#shGo');
    const n0 = await notes();
    await p.clock.runFor(125000);
    ok(/One minute left/.test(await p.tx('#shSays')) && (await notes()) > n0, 'chimes with a minute left');
    await p.clock.runFor(25000);
    await p.click('#shGo');
    ok(/^2:3\d and about 6(\.5)? gallons\. That's 0:[23]\d under your goal/.test(await p.tx('#shSays')), await p.tx('#shSays'));
    await p.click('#shGo');
    let s = await p.S();
    ok(s.points === 10 && s.stats.habits['shower-head'] === 1 && (await p.isHidden('#dShower')), 'logs the habit');
    await p.click('.toast button');
    ok((await p.S()).points === 0, 'which can be undone');
    await p.click('#showerBtn');
    await p.click('#shGo');
    const n1 = await notes();
    await p.clock.runFor(200000);
    ok((await p.tx('#shTime')) === '+0:20' && /turn the water off/.test(await p.tx('#shSays')) && (await notes()) > n1, 'counts past the goal');
    await p.click('#shGo');
    ok(/over your goal/.test(await p.tx('#shSays')) && (await p.tx('#shGo')) === 'Close', 'over the goal has nothing to log');
    await p.click('#shAgain');
    await p.click('#shGo');
    await p.clock.runFor(5000);
    await p.click('#shGo');
    ok(/under a minute/.test(await p.tx('#shSays')) && (await p.tx('#shGo')) === 'Close', '5 seconds is not a shower');
    await p.click('#shAgain');
    await p.click('#shGo');
    await p.keyboard.press('Escape');
    const n2 = await notes();
    await p.clock.runFor(300000);
    ok((await notes()) === n2, 'closing stops the timer');
  },
  async extras() {
    const p = await pg({ lifetime: 400, level: 4, coins: 50, trees: ['oak', 'birch', 'oak', 'oak'], badges: ['first'], extras: { pond: 'yes', nothing: true, bench: false } });
    await p.click('#shopBtn');
    await p.click('[data-shop=extras]');
    ok((await p.locator('#shopGrid .item').count()) === 8 && (await p.isDisabled('[data-buy=windmill]')), '8 extras');
    await p.click('[data-buy=pond]');
    let s = await p.S();
    ok(s.coins === 5 && s.extras.pond === true && s.extras.bench === false && !('nothing' in s.extras) && s.trees.length === 4, 'bought ' + JSON.stringify(s.extras));
    ok((await p.tx('#rate')) === '5' && (await p.locator('.extra').count()) === 1, 'shows in the forest and pay stays the same');
    await p.click('[data-show=pond]');
    ok((await p.locator('.extra').count()) === 0 && (await p.S()).coins === 5, 'put away');
    await p.click('[data-show=bench]');
    ok((await p.locator('.extra').getAttribute('title')) === 'Park bench', 'put back');
    await p.reload();
    ok((await p.locator('.extra').count()) === 1, 'kept');
  },
  async sounds() {
    const p = await pg({ lifetime: 10, badges: ['first'] });
    await p.evaluate(() => {
      window.notes = 0;
      const real = AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator = function () {
        window.notes++;
        return real.call(this);
      };
    });
    await p.click('[data-h="0"]');
    ok((await p.evaluate(() => window.notes)) === 0, 'silent until turned on');
    await p.click('#meBtn');
    await p.check('#pSound');
    await p.click('#pSave');
    const n = await p.evaluate(() => window.notes);
    await p.click('[data-h="0"]');
    ok(n > 0 && (await p.evaluate(() => window.notes)) > n && (await p.S()).sound === true, 'then habits play a sound');
  },
  async classes() {
    const p = await pg({ lifetime: 400, level: 4, trees: ['oak', 'birch', 'oak'], streak: 3, lastAction: day(), badges: ['first'], log: { [day()]: { pts: 25, h: { recycle: 1, bike: 1 }, n: 'secret note' }, [day(6)]: { pts: 10, h: { recycle: 1 } }, [day(7)]: { pts: 90, h: { bike: 3 } } } });
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await p.click('#codeBtn');
    ok((await p.isDisabled('#cdCopy')) && (await p.tx('#cdCode')) === '', 'no code without a name');
    await p.fill('#cdName', '<b>Zoë</b> K');
    const mine = await p.tx('#cdCode');
    ok(/^ECO(-[0-9A-HJKMNP-TV-Z]{4}){4} bZoëb K$/.test(mine), 'code ' + mine);
    ok(/3 habits and 35 points in the last 7 days, a 3-day streak and 3 trees/.test(await p.tx('#cdSays')), 'says what is in it');
    await p.click('#cdCopy');
    ok((await p.evaluate(() => navigator.clipboard.readText())) === mine, 'copied');
    await p.keyboard.press('Escape');
    const mk = classCode();
    await p.click('#aboutBtn');
    await p.click('#classBtn');
    await p.click('#clAdd');
    ok(/starts with ECO/.test(await p.tx('#clMsg')), 'nothing pasted');
    const ana = mk({ id: 1, habits: 12, pts: 140, trees: 4 });
    const typo = ana.replace(/.$/, (c) => (c === '7' ? '8' : '7'));
    // as they might arrive: lower case, curly dashes, spaces, O for 0, two on one line, a typo
    await p.fill('#clIn', `Hi! ${mine}\n${ana.toLowerCase().replace(/-/g, '–')} Ana\n${mk({ id: 2 }).replace(/0/g, 'O')}  Ben ${mk({ id: 3, habits: 1, pts: 5, trees: 0 })} Ben\n${mk({ id: 9, day: 1, habits: 500 })} Old\n${typo} Cy`);
    await p.click('#clAdd');
    const msg = await p.tx('#clMsg');
    ok(/^Added 5\./.test(msg) && msg.includes('typo') && msg.includes('Cy'), msg);
    ok((await p.inputValue('#clIn')).includes(typo), 'the one with a typo stays in the box');
    ok((await p.tx('#clTot')).replace(/\s+/g, ' ') === 'students 4 habits this week 26 points this week 280 trees in all 10', 'totals: ' + (await p.tx('#clTot')).replace(/\s+/g, ' '));
    ok((await p.locator('#clRows tr').count()) === 5 && /not counted/.test(await p.tx('#clRows .old')), 'two Bens are two students, last winter is not counted');
    // a name that starts like a code, a whole message around one, and only a message
    await p.fill('#clIn', `Dear teacher,\nhere is my code\n${mk({ id: 7, habits: 0, pts: 0, trees: 0 })} Eco-Ana\nThanks!`);
    await p.click('#clAdd');
    ok((await p.tx('#clMsg')) === 'Added 1.' && (await p.inputValue('#clIn')) === '' && /Eco-Ana/.test(await p.tx('#clRows')), 'finds the code in a message: ' + (await p.tx('#clMsg')));
    await p.click('#clRows [aria-label="Remove Eco-Ana"]');
    await p.fill('#clGoal', '52');
    ok((await p.tx('#clSays')) === '26 of 52 habits. 26 to go.', 'goal');
    await p.fill('#clIn', `${mk({ id: 1, habits: 40, pts: 400, trees: 5 })} Ana`);
    await p.click('#clAdd');
    ok(/Updated 1/.test(await p.tx('#clMsg')) && (await p.tx('#clSays')) === 'Goal reached: 54 of 52 habits.', 'a new code replaces the old one');
    await p.click('#clRows [aria-label="Remove Old"]');
    ok((await p.locator('#clRows tr').count()) === 4, 'removed one');
    await p.evaluate(() => (window.print = () => (window.printed = document.querySelector('#report').innerText)));
    await p.click('#clPrint');
    ok(/4 students, 54 habits/.test(await p.evaluate(() => window.printed)), 'prints');
    await p.reload();
    await p.click('#aboutBtn');
    await p.click('#classBtn');
    ok((await p.locator('#clRows tr').count()) === 4 && (await p.inputValue('#clGoal')) === '52', 'the board is kept');
    ok(!/secret|recycle/i.test(await p.evaluate(() => localStorage.getItem('ecosphere.class'))), 'no notes or habits on the board');
    await p.click('#clClear');
    ok((await p.locator('#clRows tr').count()) === 4 && (await p.tx('#clClear')) === 'Remove all 4?', 'asks first');
    await p.click('#clClear');
    ok(await p.isHidden('#clOut'), 'empty again');
    // whatever is in there, the board opens
    await p.keyboard.press('Escape');
    for (const odd of ['zz', '5', '{"list":[null,{"name":"<img src=x onerror=alert(1)>","pts":"9e99","day":-4}],"goal":"x"}', '{"list":{"a":1}}']) {
      await p.evaluate((v) => localStorage.setItem('ecosphere.class', v), odd);
      await p.click('#aboutBtn');
      await p.click('#classBtn');
      ok((await p.isVisible('#clT')) && !(await p.locator('#dClass img').count()), 'opens with ' + odd.slice(0, 20));
      await p.keyboard.press('Escape');
    }
    // every number comes back out of a code as it went in
    const src = fs.readFileSync(code, 'utf8'), read = new Function(src.match(/const B32[\s\S]*?(?=const codeDay)/)[0] + 'return readCode')();
    let same = true, caught = 0;
    for (let i = 0; i < 3000; i++) {
      const x = { day: (i * 37) % 4096, pts: (i * 101) % 8192, habits: (i * 13) % 1024, trees: (i * 7) % 1024, streak: i % 512, id: (i * 911) % 65536 },
        c = mk(x).slice(4).replace(/-/g, ''), k = i % 16;
      if (JSON.stringify(Object.entries(read(c)).sort()) !== JSON.stringify(Object.entries(x).sort())) same = false;
      if (!read(c.slice(0, k) + (c[k] === 'Z' ? 'Y' : 'Z') + c.slice(k + 1))) caught++;
    }
    ok(same, '3,000 codes read back the same');
    ok(caught > 2980, `catches ${caught} of 3,000 single typos`);
  },
  async guide() {
    const src = fs.readFileSync(code, 'utf8'),
      guide = eval('(' + src.match(/const guide = (\{[\s\S]*?\n\});/)[1] + ')');
    const p = await pg({ lifetime: 400, level: 4, coins: 60, trees: ['oak', 'birch'], pets: ['bee'], badges: ['first'] });
    await p.go('forest');
    ok((await p.tx('#guideBtn')) === 'Field guide 4/42', 'two trees, a bee and the butterfly: ' + (await p.tx('#guideBtn')));
    await p.click('#guideBtn');
    const ids = await p.locator('#gdList [data-sp]').evaluateAll((l) => l.map((b) => b.dataset.sp));
    ok(ids.length === 42 && ids.every((id) => guide[id]) && Object.keys(guide).length === 42, 'every species has an entry');
    ok(Object.values(guide).every(([f, u, n]) => f.endsWith('.') && u.startsWith('https://') && n), 'every entry has a source');
    for (const id of ids) {
      await p.click(`#gdList [data-sp="${id}"]`);
      const t = await p.tx('#gdOne'),
        found = ['oak', 'birch', 'bee', 'butterfly'].includes(id);
      if (found !== t.includes(guide[id][0].slice(0, -1)) || found === /Not in your forest yet/.test(t)) ok(false, id + ': ' + t);
      await p.click('#gdBack');
    }
    ok((await p.evaluate(() => document.activeElement.dataset.sp)) === ids[41], 'going back keeps your place');
    await p.keyboard.press('Escape');
    await p.click('#webMap [data-web=owl]');
    ok(/Owl\s+Moves in at 20 trees\. You have 2\./.test(await p.tx('#webOne')), 'an animal still to come says how to get it');
    await p.click('#forestPets [data-sp=bee]');
    ok(/4,000 native kinds/.test(await p.tx('#gdOne')), 'tapping a pet in the forest opens its page');
    await p.keyboard.press('Escape');
    await p.click('#shopBtn');
    await p.click('[data-shop=trees]');
    await p.click('[data-buy=spruce]');
    await p.keyboard.press('Escape');
    ok((await p.tx('#guideBtn')) === 'Field guide 5/42', 'planting a new kind adds it');
  },
  // Questions come back after 1, 3, 7... days, misses right away
  async practice() {
    const at = (n) => new Date(2026, 6, 10 + n, 16);
    const p = await pg({ lifetime: 10, badges: ['first'], cards: { 'led.1': [0, '2026-07-10'], 'tree.1': [1, '2026-07-09'], 'food.1': [1, '2026-07-10'], 'zzz.1': [3, '2026-07-01'], 'pizza.1': 'x', 'cans.1': [99, '2999-01-01'] } }, { time: at(0) });
    ok((await p.tx('#pracBtn')) === 'Practice (2 due)', 'practice button ' + (await p.tx('#pracBtn')));
    await p.click('#pracBtn');
    ok((await p.tx('#pcKnown')) === '0 of 45 learned' && (await p.tx('#pcNum')) === 'Question 1 of 10', 'starts at question 1 of 10');
    ok(/LED/.test(await p.tx('#pcAsk')), 'a missed question comes first');
    await p.click('#pcQ [data-a="1"]');
    ok(/^Not quite\. It's up to/i.test(await p.tx('#pcWhy')) && (await p.locator('#pcWhy a').count()) > 0, 'a miss shows the fact and its source');
    await p.click('#pcNext');
    ok(/mature tree/.test(await p.tx('#pcAsk')), 'then one that is due');
    for (let i = 0; i < 9; i++) {
      await p.click('#pcQ [data-a="0"]');
      await p.click('#pcNext');
    }
    ok((await p.tx('#pcNum')) === 'One you missed' && /LED/.test(await p.tx('#pcAsk')), 'the miss comes back at the end');
    await p.click('#pcQ [data-a="0"]');
    await p.click('#pcNext');
    ok(/^9 of 10 right the first time/.test(await p.tx('#pcEnd')) && (await p.tx('#pcNext')) === 'Practice more', 'end of a round');
    let s = await p.S();
    ok(s.cards['led.1'].join() === '1,2026-07-10' && s.cards['tree.1'].join() === '2,2026-07-10' && s.cards['food.1'].join() === '1,2026-07-10', 'boxes ' + JSON.stringify(s.cards));
    ok(!s.cards['zzz.1'] && Object.values(s.cards).every((c) => Array.isArray(c) && c[0] <= 2 && c[1] === '2026-07-10') && s.points === 0, 'odd cards are dropped, practice pays no points');
    for (let i = 0; i < 150 && (await p.tx('#pcNext')) !== 'Close'; i++) {
      if (await p.locator('#pcQ [data-a="0"]:enabled').isVisible()) await p.click('#pcQ [data-a="0"]');
      else await p.click('#pcNext');
    }
    await p.clock.runFor(1000);
    ok(/comes back tomorrow/.test(await p.tx('#pcEnd')), 'says when the next one is due: ' + (await p.tx('#pcEnd')));
    await p.click('#pcNext');
    ok((await p.tx('#pracBtn')) === 'Practice' && (await p.isHidden('#dPrac')), 'nothing due');
    await p.clock.setFixedTime(at(1));
    await p.reload();
    ok((await p.tx('#pracBtn')) === 'Practice (44 due)', 'due again the next day: ' + (await p.tx('#pracBtn')));
    await p.click('#pracBtn');
    for (let i = 0; i < 99 && Object.values((s = await p.S()).cards).filter((c) => c[0] > 1).length < 20; i++) {
      if (await p.locator('#pcQ [data-a="0"]:enabled').isVisible()) await p.click('#pcQ [data-a="0"]');
      else await p.click('#pcNext');
    }
    ok(s.badges.includes('learn') && !s.badges.includes('learnall'), 'badge for 20 learned');
    // the daily quiz counts too
    await p.keyboard.press('Escape');
    const before = JSON.stringify(s.cards);
    await p.click('#quizBtn');
    for (let i = 0; i < 5; i++) await p.locator('#quizQs .q').nth(i).locator('button').first().click();
    await p.click('#quizDone');
    s = await p.S();
    ok(JSON.stringify(s.cards) !== before, 'the daily quiz moves questions too');
    ok((await p.locator('#quizQs .why').count()) === 5 - s.quizScore, 'missed quiz questions show why');
  },
  async face() {
    const src = fs.readFileSync(code, 'utf8');
    const val = Object.fromEntries([...eval(src.match(/const eats = (\[[\s\S]*?\]\])/)[1]), ...eval(src.match(/const rides = (\[[\s\S]*?\]\])/)[1])].map((x) => [x[1], x[2]]));
    const p = await pg();
    await p.click('[data-game="face"]');
    const play = async (right) => {
      const gaps = [],
        pairs = [];
      for (let i = 0; i < 8; i++) {
        const names = await p.locator('#ffDuel b').allInnerTexts(),
          [a, b] = names.map((n) => val[n]);
        gaps.push(Math.max(a, b) / Math.min(a, b));
        pairs.push([...names].sort().join('/'));
        await p.click(`[data-ff="${a > b === right(i) ? 0 : 1}"]`);
        ok((await p.tx('#ffFb')).startsWith(right(i) ? 'Right.' : 'Not quite') && !/undefined|NaN/.test(await p.tx('.game-panel[data-panel=face]')), `${names.join(' or ')}: ${await p.tx('#ffFb')}`);
        ok((await p.evaluate(() => document.activeElement.id)) === 'ffNext', 'focus moves to Next');
        await p.click('#ffNext');
      }
      return { gaps, pairs };
    };
    const { gaps, pairs } = await play((i) => i !== 7);
    ok(gaps.slice(0, 3).every((g) => g >= 5) && gaps.slice(6).every((g) => g < 2) && new Set(pairs).size === 8, 'gets harder, no pair twice ' + gaps.map((g) => g.toFixed(1)));
    const end = await p.tx('#ffEnd');
    ok(/You got 7 of 8\. New best: 7 of 8\. \+14 pts and 1 coin/.test(end), 'face-off ' + end);
    await p.click('#ffAgain');
    await play(() => false);
    ok(/You got 0 of 8\. Your best is 7 of 8\. No points this time/.test(await p.tx('#ffEnd')), 'a miss of everything ' + (await p.tx('#ffEnd')));
    const s = await p.S();
    ok(s.stats.tops.face === 7 && s.stats.games.face === 1 && s.points === 14, 'saved');
  },
  async glide() {
    const p = await pg();
    await p.click('[data-game="glide"]');
    const top = () => p.evaluate(() => document.querySelector('#sgSky').getBoundingClientRect().top);
    await p.waitForTimeout(400); // the window has slid in
    const at = await top();
    // Without a tap Pip comes down under the tree. That's too short a flight to use up a paid round.
    await p.click('#sgGo');
    await p.locator('#sgGo', { hasText: 'Fly again' }).waitFor();
    ok(/under the big tree.*No points this time/.test(await p.tx('#sgMsg')), 'no taps: ' + (await p.tx('#sgMsg')));
    await p.waitForTimeout(750);
    // Taps the sky like a player: around the smog, and down on good soil once it's far enough
    const flyTo = (goal, smash) =>
      p.evaluate(
        ([goal, smash]) =>
          new Promise((done) => {
            const g = (e) => e.getAttribute('transform').match(/-?[\d.]+/g).map(Number),
              $ = (s) => document.querySelector(s);
            let tapped = 0,
              least = 3;
            const t = setInterval(() => {
              if ($('#sgGo').textContent === 'Fly again') {
                clearInterval(t);
                return done([$('#sgMsg').textContent, least]);
              }
              least = Math.min(least, +$('#sgLeft').textContent);
              const x = -g($('#sgWorld'))[0],
                y = g($('#sgFly'))[1];
              const smog = [...document.querySelectorAll('[data-smog]')].map(g).filter((s) => s[0] > x + 50 && s[0] < x + 230).sort((a, b) => a[0] - b[0]);
              const soil = [...document.querySelectorAll('[data-land=soil]')].map((e) => [g(e)[0], +e.firstElementChild.getAttribute('width')]).find((s) => s[0] + s[1] > x + 90);
              let want = 110;
              if (smog.length) {
                const same = smog.filter((s) => s[0] === smog[0][0]),
                  s = smog[0][1];
                want = smash ? s : same.length > 1 ? (s + same[1][1]) / 2 : s > 105 ? s - 52 : s + 52;
              }
              const ahead = ((194 - y) / 80) * (70 + x / 60);
              if (!smash && x / 14 >= goal && soil && soil[0] - x - 90 < ahead - 15 && soil[0] + soil[1] - x - 90 > ahead + 15) want = 400;
              if (y > want + 6 && performance.now() - tapped > 220) {
                tapped = performance.now();
                $('#sgSky').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
              }
            }, 16);
          }),
        [goal, smash],
      );
    await p.click('#sgGo');
    ok((await top()) === at, 'the scene stays put when a flight starts');
    let [end, least] = await flyTo(100, false);
    const far = parseInt(end);
    ok(far >= 100 && end.includes(`good soil and is growing. New best: ${far} m. +20 pts and 1 coin. 2 paid rounds left`), `${end} (fluff ${least})`);
    await p.click('#sgGo', { delay: 0 });
    ok((await p.tx('#sgGo')) === 'Fly again', "a late tap doesn't start a new flight");
    await p.waitForTimeout(750);
    await p.click('#sgGo');
    [end, least] = await flyTo(0, true);
    ok(least === 0 && !/coin/.test(end.replace('paid', '')) === !/good soil/.test(end), `flying into smog: ${end}`);
    await p.waitForTimeout(750);
    await p.click('#sgGo');
    await p.click('[data-tab="recycle"]');
    const s = await p.S();
    await p.waitForTimeout(2500);
    ok((await p.S()).lifetime === s.lifetime, 'leaving a flight ends it');
    ok(s.stats.tops.glide >= far && s.stats.games.glide >= 1, 'saved');
    await p.keyboard.press('Escape');
    ok(/Best: \d+ m/.test(await p.tx('[data-game="glide"]')), 'best on the card');
  },
  async bee() {
    const p = await pg();
    await p.click('[data-game="bee"]');
    const label = (c) => p.locator(`[data-plot="${c}"]`).getAttribute('aria-label');
    // Works out a route on its own from what the squares say, by trying every way that fits the energy
    const route = () =>
      p.evaluate(() => {
        const say = [...document.querySelectorAll('[data-plot]')].map((b) => b.ariaLabel.split(',')[0]),
          want = document.querySelector('#poMsg').textContent.match(/carries (\w+)/)[1],
          full = +document.querySelector('#poLeft').textContent.split(' ').pop();
        const cost = (c) => (['Grass', 'Hive', want].includes(say[c]) ? 1 : 2);
        let least = 99,
          best = null;
        const walk = (path, left, used) => {
          const c = path[path.length - 1];
          if (!left && used < least) [least, best] = [used, [...path]];
          if (!left || used + left >= Math.min(least, full + 1)) return;
          for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const x = (c % 5) + dx,
              y = Math.floor(c / 5) + dy,
              n = y * 5 + x;
            if (x < 0 || x > 4 || y < 0 || y > 4 || path.includes(n)) continue;
            walk([...path, n], left - (say[n] === want), used + cost(n));
          }
        };
        walk([say.indexOf('Hive')], say.filter((s) => s === want).length, 0);
        return { path: best, least, full, want, count: say.filter((s) => s === want).length };
      });
    const mid = async (c) => {
      const r = await p.locator('#poGrid').boundingBox();
      return [r.x + (((c % 5) + 0.5) * r.width) / 5, r.y + ((Math.floor(c / 5) + 0.5) * r.height) / 5];
    };
    const drag = async (path) => {
      await p.mouse.move(...(await mid(path[0])));
      await p.mouse.down();
      for (const c of path.slice(1)) await p.mouse.move(...(await mid(c)), { steps: 2 });
      await p.mouse.up();
    };
    const done = (word) => p.locator('#poNext', { hasText: word }).waitFor();
    await p.waitForTimeout(400); // the window has slid in
    const box = JSON.stringify(await p.locator('#poGrid').boundingBox());
    for (let k = 0; k < 3; k++) {
      const r = await route();
      ok(r.path && r.count === 3 + k && r.full - r.least === 2 - k, `patch ${k + 1}: ${r.count} ${r.want}s, shortest ${r.least}, energy ${r.full}`);
      if (k === 0) {
        await drag(r.path.slice(0, 3));
        ok(/^Energy [\d]+ of/.test(await p.tx('#poLeft')) && !(await p.tx('#poLeft')).startsWith(`Energy ${r.full} `), 'drawing uses energy: ' + (await p.tx('#poLeft')));
        await p.locator(`[data-plot="${r.path[0]}"]`).click();
        ok((await p.tx('#poLeft')) === `Energy ${r.full} of ${r.full}`, 'the hive starts over');
      }
      if (k === 1) {
        // Back and forth along the bottom until the energy is gone
        await p.locator(`[data-plot="${r.path[0]}"]`).focus();
        const h = r.path[0];
        for (let i = 0; i < 30 && !/Not enough/.test(await p.tx('#poMsg')); i++) {
          const n = await p.evaluate(() => {
            const all = [...document.querySelectorAll('[data-plot]')], c = all.findIndex((b) => b.tabIndex === 0), want = document.querySelector('.got')?.ariaLabel;
            const free = [['ArrowUp', -5], ['ArrowRight', 1], ['ArrowDown', 5], ['ArrowLeft', -1]].find(([, d]) => all[c + d] && !(d === 1 && c % 5 === 4) && !(d === -1 && c % 5 === 0) && !/on the route/.test(all[c + d].ariaLabel));
            return free?.[0];
          });
          if (!n) break;
          await p.keyboard.press(n);
        }
        ok(JSON.stringify(await p.locator('#poGrid').boundingBox()) === box, "the patch doesn't move when the message changes: " + (await p.tx('#poMsg')));
        if ((await p.tx('#poNext')) === 'Show a route') {
          await p.locator(`[data-plot="${h}"]`).click();
          await drag(r.path);
        }
      } else await drag(r.path);
      await done(k < 2 ? 'Next patch' : 'Finish');
      ok(/can make seeds/.test(await p.tx('#poMsg')), await p.tx('#poMsg'));
      await p.click('#poNext');
    }
    ok(/You found 3 of 3 routes\. New best: [\d.]+ s\. \+18 pts and 1 coin/.test(await p.tx('#poEnd')), await p.tx('#poEnd'));
    // Shown routes don't pay, and arrow keys can do everything
    await p.keyboard.press('Enter');
    ok(/Hive.*bee is here/.test(await p.evaluate(() => document.activeElement.ariaLabel)), 'a new round puts the keyboard on the hive');
    await p.click('#poNext');
    await done('Next patch');
    ok(/only pays when you find/.test(await p.tx('#poMsg')), 'a shown route says so');
    await p.click('#poNext');
    const r = await route();
    for (let i = 1; i < r.path.length; i++) await p.keyboard.press({ '-5': 'ArrowUp', 5: 'ArrowDown', '-1': 'ArrowLeft', 1: 'ArrowRight' }[r.path[i] - r.path[i - 1]]);
    await done('Next patch');
    ok((await p.evaluate(() => document.activeElement.id)) === 'poNext', 'then on to the button');
    await p.keyboard.press('Enter');
    await p.click('#poNext');
    await done('Finish');
    await p.click('#poNext');
    ok(/You found 1 of 3 routes\. Find all 3 to set a time\. \+6 pts\. 1 paid round left/.test(await p.tx('#poEnd')), await p.tx('#poEnd'));
    const s = await p.S();
    ok(s.lifetime === 24 && s.coins === 1 && s.stats.tops.bee > 0 && s.log[day()].g.bee === 2, 'saved');
  },
  async recycle() {
    const items = eval(fs.readFileSync(code, 'utf8').match(/const sortItems = (\[[\s\S]*?\n\]);/)[1]);
    ok(items.every((x) => x[3]) && items.filter((x) => x[4]).length >= 4, 'every item says why');
    ok(['recycle', 'compost', 'trash', 'drop'].every((b) => items.filter((x) => x[2] === b).length >= 4), 'enough items for each bin');
    const p = await pg();
    await p.click('[data-game="recycle"]');
    const play = async (right) => {
      const n = await p.tx('#rrName'),
        item = items.find((x) => x[1] === n);
      await p.click(`[data-bin="${right ? item[2] : item[2] === 'trash' ? 'compost' : 'trash'}"]`);
      ok((await p.tx('#rrFb')).includes(item[3]), `${n}: ${await p.tx('#rrFb')}`);
      await p.waitForTimeout(350);
      return item;
    };
    await play(true);
    await p.click('[data-tab="pipe"]');
    await p.click('[data-tab="recycle"]');
    await p.waitForTimeout(2200);
    ok((await p.tx('#rrNum')) === 'Item 1 of 8', 'no stale timer');
    const hard = [];
    for (let k = 0; k < 8; k++) {
      hard.push((await play(k !== 7))[4] || 0);
      await p.click('#rrCard'); // a tap skips the explanation
    }
    ok(hard.join('') === '00001111', 'clear items first, tricky ones last');
    const end = await p.tx('#rrEnd');
    ok(end.includes('+14 pts and 1 coin') && end.includes('To remember: '), 'recycle ' + end);
  },
  async vampire() {
    const p = await pg();
    await p.click('[data-game="vampire"]');
    await p.click('#vpStart');
    const t = Date.now();
    while (Date.now() - t < 15500) {
      const v = p.locator('#vpGrid .vamp');
      if (await v.count())
        await v
          .first()
          .click({ timeout: 300 })
          .catch(() => {});
      else await p.waitForTimeout(30);
    }
    await p.waitForTimeout(300);
    ok(/\+25 pts and 1 coin/.test(await p.tx('#vpMsg')), await p.tx('#vpMsg'));
    ok(!(await p.locator('#vpGrid .vamp').count()), 'nothing left to tap');
    await p.evaluate(() => { Math.random = () => 0.3; }); // always one green, so the test doesn't wait on luck
    await p.click('#vpStart');
    await p.locator('#vpGrid .keep').first().click({ timeout: 9000 });
    ok(/has to stay on/.test(await p.tx('#vpMsg')), await p.tx('#vpMsg'));
  },
  async solar() {
    const p = await pg();
    await p.click('[data-game="solar"]');
    for (let i = 0; i < 5; i++) {
      for (let k = 0; k < 20; k++) {
        const [s, q] = await p.evaluate(() => [
          [...document.querySelectorAll('#spSun .s')].findIndex((x) => x.classList.contains('on')),
          [...document.querySelectorAll('#spPanels .panelw')].findIndex((x) => x.children.length),
        ]);
        if (s === q) {
          await p.click('#spCatch');
          break;
        }
        if (i % 2)
          await p.locator('#spSun .s').nth(s).click(); // tap the sky
        else await p.keyboard.press(s < q ? 'ArrowLeft' : 'ArrowRight');
      }
      await p.waitForTimeout(550);
    }
    ok(/\+15 pts and 1 coin/.test(await p.tx('#spEnd')), await p.tx('#spEnd'));
  },
  async photo() {
    const t = async (n, title) => {
      const p = await pg(null, { time: undefined });
      await p.evaluate(() => 0);
      return p;
    };
    // one day per challenge
    const cases = {};
    for (let k = 0; k < 12; k++) {
      const at = new Date(Date.UTC(2026, 11, 22 + k, 17));
      const p = await pg(null, { ctx: {} });
      await p.context().clock.install({ time: at });
      await p.reload();
      cases[await p.tx('#chTitle')] = p;
    }
    const dir = photos + '/';
    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.JPEG'))
      .sort();
    const plan = {
      'Zero single-use plastic': [
        [898, 1],
        [50, 0],
        [504, 1],
        [737, 0],
      ],
      'Meatless meal': [
        [937, 1],
        [294, 0],
        [933, 0],
      ],
      '5-minute shower': [
        [794, 1],
        [344, 0],
      ],
      'Unplug vampire power': [
        [673, 1],
        [277, 0],
      ],
      'Compost food scraps': [
        [954, 1],
        [386, 0],
      ],
      'Walk, bike or ride': [
        [671, 1],
        [954, 0],
      ],
      'Fix or reuse it': [
        [784, 1],
        [294, 0],
      ],
      'Save paper': [
        [917, 1],
        [294, 0],
      ],
      'Notice nature': [
        [323, 1],
        [508, 0],
      ],
      'Wash cold, air-dry': [
        [608, 1],
        [954, 0],
      ],
      'Pick up litter': [
        [412, 1],
        [294, 0],
      ],
      'Use daylight': [
        [846, 1],
        [954, 0],
      ],
    };
    // Four at a time, because the image model is heavy
    const todo = Object.entries(plan);
    const one = async ([ti, l]) => {
      const p = cases[ti];
      if (!p) return ok(false, 'no day for ' + ti);
      await p.clock.resume();
      await p.click('#chBtn');
      let warned = 0;
      for (const [i, w] of l.sort((a, b) => a[1] - b[1])) {
        await p.setInputFiles('#prFile', dir + files[i]);
        await p.waitForFunction(() => !/Checking/.test(document.querySelector('#prResult').innerText), null, { timeout: 60000 });
        const r = (await p.tx('#prResult')).replace(/\n/g, ' ');
        const good = await p.evaluate(() => document.querySelector('#prResult').classList.contains('ok'));
        ok(good === !!w && !/detail check/.test(r), `${ti} / ${files[i].slice(10)}: ${r}`);
        if (!w) {
          warned++;
          ok((await p.isVisible('#prHonor')) === warned > 1, 'honor button after ' + warned);
        }
      }
      await p.click('#prClaim');
      const s = await p.S();
      ok(s.stats.proofs === 1 && s.proofThumb.length > 500 && (await p.tx('#chBtn')) === 'Done today', 'claimed: ' + s.proofLabel);
    };
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        while (todo.length) await one(todo.shift());
      }),
    );
  },
  // A right photo with the item small and off to one side: a tap on it gets it accepted
  async phototap() {
    const p = await pg(null, { time: new Date('2026-12-22T17:00:00Z') });
    await p.clock.resume();
    for (let i = 0; i < 12 && (await p.tx('#chTitle')) !== 'Compost food scraps'; i++) {
      await p.clock.setFixedTime(new Date(Date.UTC(2026, 11, 23 + i, 17)));
      await p.reload();
    }
    await p.click('#chBtn');
    const file = fs.readdirSync(photos).find((f) => /broccoli/i.test(f));
    const make = (w, h, size, x, y) =>
      p.evaluate(
        async ([src, w, h, size, x, y]) => {
          const img = new Image();
          img.src = src;
          await img.decode();
          const c = document.createElement('canvas'),
            g = c.getContext('2d');
          c.width = w;
          c.height = h;
          const s = g.createLinearGradient(0, 0, w, h);
          s.addColorStop(0, '#d8c9b0');
          s.addColorStop(1, '#6b5a45');
          g.fillStyle = s;
          g.fillRect(0, 0, w, h);
          for (let i = 0; i < 1500; i++) {
            g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '40,30,20'},.25)`;
            g.fillRect((i * 397) % w, (i * 211) % h, 22, 5);
          }
          g.drawImage(img, x, y, size, (size * img.naturalHeight) / img.naturalWidth);
          return c.toDataURL('image/png').split(',')[1];
        },
        ['data:image/jpeg;base64,' + fs.readFileSync(path.join(photos, file)).toString('base64'), w, h, size, x, y],
      );
    const pick = async (data) => {
      await p.setInputFiles('#prFile', { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from(data, 'base64') });
      await p.waitForFunction(() => !/Checking|Waiting/.test(document.querySelector('#prResult').innerText), null, { timeout: 60000 });
    };
    await pick(await make(1600, 900, 170, 1000, 640));
    ok(/tap it/.test(await p.tx('#prResult')), 'a tiny item is missed, and it says what to do: ' + (await p.tx('#prResult')).split('\n')[0]);
    const r = await p.locator('#prImg').boundingBox(),
      k = Math.min(r.width / 1600, r.height / 900);
    await p.mouse.click(r.x + (r.width - 1600 * k) / 2 + 1085 * k, r.y + (r.height - 900 * k) / 2 + 700 * k);
    await p.waitForTimeout(100);
    await p.screenshot({ path: path.join(os.tmpdir(), 'eco-tap.png') });
    await p.waitForFunction(() => !/Looking/.test(document.querySelector('#prResult').innerText), null, { timeout: 60000 });
    ok(/Looks right/.test(await p.tx('#prResult')), 'after a tap: ' + (await p.tx('#prResult')).replace(/\n/g, ' '));
    await pick(await make(1600, 900, 620, 960, 200));
    ok(await p.evaluate(() => document.querySelector('#prResult').classList.contains('ok')), 'an item on the right side is found without a tap');
  },
  async wild() {
    const p = await pg({
      points: 95,
      lifetime: 900,
      level: 3,
      trees: ['oak', 'oak', 'oak', 'birch', 'sakura'],
      activeTree: 'azalea',
      badges: ['first'],
    });
    ok((await p.tx('#webSum')) === '1 of 10 animals live in the meadow', await p.tx('#webSum'));
    await p.locator('[data-h="0"]').click();
    ok(
      (await p.locator('.toast').allInnerTexts()).some((x) => x.includes('wild robin moved in')),
      'robin arrives with 4th kind',
    );
    ok((await p.locator('#forestWild > div').count()) === 2, '2 animals shown');
    await p.keyboard.press('Control+z');
    ok((await p.S()).trees.length === 5 && (await p.locator('#forestWild > div').count()) === 1, 'Ctrl+Z undoes it, robin leaves');
  },
  async foodweb() {
    const at = (d, y = 2026) => ({ time: new Date(y, 6, d, 16) }),
      st = { lifetime: 900, level: 3, points: 10, coins: 0, trees: ['oak', 'oak', 'oak', 'birch', 'birch'], badges: ['first'], lastAction: '2026-07-09', streak: 2, log: { '2026-07-08': { pts: 10, h: { recycle: 1 } }, '2026-07-09': { pts: 10, h: { recycle: 1 } } } },
      news = (p) => p.tx('#webNews'),
      toasts = async (p) => (await p.waitForTimeout(650), (await p.locator('.toast').allInnerTexts()).join(' | '));
    let p = await pg(st, at(10)),
      s;
    await p.go('forest');
    ok((await news(p)) === 'Log a habit today and a luna moth comes to visit.', await news(p));
    ok((await p.getAttribute('[data-web=moth]', 'aria-pressed')) === 'true' && /2 birches, for leaves for its caterpillars/.test(await p.tx('#webOne')), 'starts on the next visitor');
    await p.go('today');
    await p.click('[data-h="0"]');
    s = await p.S();
    ok(s.web.moth === 1 && s.guest.id === 'moth' && /A luna moth visited your forest/.test(await toasts(p)), 'the first habit of the day brings a visitor');
    await p.keyboard.press('Control+z');
    s = await p.S();
    ok(!s.web.moth && s.guest === null, 'undo sends it away');
    await p.click('[data-h="0"]');
    await p.click('[data-h="1"]');
    await p.click('[data-h="2"]');
    s = await p.S();
    ok(s.web.moth === 1 && Object.keys(s.web).length === 1, 'one visit a day');
    await p.click('.toast button:has-text("See it")').catch(() => {});
    await p.go('forest');
    ok((await p.locator('#forestGuests .guest').getAttribute('title')) === 'Luna moth, visiting today' && (await news(p)) === 'A luna moth visited today. 2 more visits and it stays.', await news(p));
    ok((await p.tx('#guideBtn')) === 'Field guide 4/42', 'a visit opens its field guide page');
    for (const d of [11, 12]) {
      await p.clock.setSystemTime(new Date(2026, 6, d, 16));
      await p.reload();
      if (d === 12) ok(await p.locator('#forestGuests > div').count() === 0, 'a visitor leaves overnight');
      await p.go('today');
      if (d === 11) {
        await p.click('#lateBtn');
        await p.click('[data-h="3"]');
        await p.click('#lateBtn');
        ok((await p.S()).web.moth === 1, "yesterday's log brings nobody");
      }
      await p.click('[data-h="0"]');
    }
    s = await p.S();
    ok(s.web.moth === 3 && /The luna moth moved in: \+5 coins/.test(await toasts(p)) && s.badges.includes('host'), 'moves in on the third visit');
    ok(s.coins === 5 + 5 * (s.badges.length - 1), 'coins ' + s.coins + ' ' + s.badges);
    await p.go('forest');
    ok((await p.tx('#webSum')) === '2 of 10 animals live in the meadow' && /It lives here now[\s\S]*Chesapeake Bay Program/.test(await p.tx('#webOne').then(async (x) => (/Luna moth/.test(x) ? x : (await p.click('[data-web=moth]'), p.tx('#webOne'))))), 'lives here, with its fact and source');
    await p.clock.setSystemTime(new Date(2026, 6, 13, 16));
    await p.reload();
    ok((await p.locator('#forestGuests [data-sp=moth]').count()) === 1 && (await news(p)) === 'Log a habit today and a blue jay comes to visit.', 'stays, and the next one is on its way');

    // Hunters wait for their prey, and biomes for their level
    const hunt = { ...st, trees: Array(16).fill('oak').concat('spruce', 'spruce', 'spruce', 'spruce'), web: { jay: 3 } };
    p = await pg(hunt, at(10));
    await p.go('forest');
    ok(/a red-tailed hawk comes/.test(await news(p)), 'the hawk comes once the rabbit lives here: ' + (await news(p)));
    p = await pg({ ...hunt, trees: Array(9).fill('oak') }, at(10));
    await p.go('forest');
    await p.click('[data-web=hawk]');
    ok(/Nobody new/.test(await news(p)) && /A rabbit, for food/.test(await p.tx('#webOne')) && /15 trees, for a tall one to nest in\. You have 9\./.test(await p.tx('#webOne')), 'not before');
    ok((await p.locator('#webMap .tied').evaluateAll((l) => l.map((b) => b.dataset.web))).join() === 'rabbit,any' && (await p.locator('.web-lines path.off').count()) === 2, 'lines to what it needs, dashed until there is enough');
    await p.click('[data-web=jay]');
    ok((await p.locator('.web-lines path:not(.off)').count()) === 1, 'and solid once there is');
    p = await pg({ ...hunt, level: 12, biome: 'taiga', web: { jay: 3, hawk: 5 } }, at(10));
    await p.go('forest');
    ok(/a red crossbill comes/.test(await news(p)), 'the taiga is open at level 12');
    await p.click('[data-web=lynx]');
    ok(/A snowshoe hare, for food/.test(await p.tx('#webOne')) && !/lynx comes/.test(await news(p)), 'the lynx waits for the hare');
    await p.click('[data-web=hare]');
    ok(/Canada lynx: hunts it/.test(await p.tx('#webOne')), 'and the hare says who hunts it');
    // One about to stay goes first
    p = await pg({ ...hunt, level: 12, biome: 'taiga', web: { jay: 3, hawk: 5, crossbill: 1, hare: 2 }, streak: 2 }, at(10));
    await p.click('[data-h="0"]');
    ok((await p.S()).web.hare === 3, 'the one closest to staying comes first');
    ok(/^Your streak is at day 3\. Day 7/.test(await p.tx('#hSub')), 'nothing more tomorrow');
    p = await pg({ ...hunt, level: 12, biome: 'taiga', web: { jay: 3, hawk: 5, crossbill: 1 }, streak: 2 }, at(10));
    await p.click('[data-h="0"]');
    ok((await p.tx('#hSub')) === 'Your streak is at day 3. Tomorrow a red crossbill can move in.', await p.tx('#hSub'));

    // Growing toward one
    p = await pg({ ...st, activeTree: 'oak', trees: ['oak', 'birch'] }, at(10));
    await p.go('forest');
    await p.click('[data-web=moth]');
    await p.click('[data-webgrow=birch]');
    ok((await p.S()).activeTree === 'birch' && !(await p.locator('[data-webgrow]').count()), 'one tap grows what it needs');
    await p.click('[data-web=bluebird]');
    await p.click('[data-webshop]');
    ok((await p.isVisible('#dShop')) && /Helps bring: eastern bluebird/.test(await p.tx('#shopGrid')), 'the shop says what a birdhouse is for');

    // A tree, a badge and a visitor at once: Undo stays on screen
    p = await pg({ ...st, points: 95, lifetime: 995, level: 10, trees: Array(9).fill('birch') }, at(10));
    await p.click('[data-h="0"]');
    const crowd = await toasts(p);
    ok(/Undo/.test(crowd) && /fully grown/.test(crowd) && !/visited/.test(crowd), 'the visitor waits while a lot happens at once: ' + crowd);
    await p.waitForTimeout(3600);
    ok(/visited your forest/.test(await toasts(p)), 'and is announced after that');

    // Odd saves
    p = await pg({ ...st, web: { moth: 99, jay: -1, nope: 3, hawk: 'x', hare: null }, guest: { d: 'soon', id: 'jay' } }, at(10));
    s = await p.S();
    ok(JSON.stringify(s.web) === '{"moth":3}' && s.guest === null, 'odd values are dropped');
    for (const web of [[], 'x', 5, null]) {
      p = await pg({ ...st, web, guest: web }, at(10));
      await p.click('[data-h="0"]');
      ok((await p.S()).web.moth === 1, 'works with ' + JSON.stringify(web));
    }
    // Every animal, in every biome and size, stays inside the picture and shows up
    const all = { moth: 3, jay: 3, bluebird: 4, hawk: 5, crossbill: 3, hare: 3, moose: 4, lynx: 5, ant: 3, toucan: 3, sloth: 4, harpy: 5, crab: 3, reeffish: 3, spoonbill: 4, osprey: 5 },
      kinds = ['oak', 'birch', 'jungle', 'spruce', 'mangrove', 'acacia', 'sakura', 'ancient_oak'];
    for (const n of [0, 1, 6, 60])
      for (const w of [320, 820, 1366]) {
        p = await pg({ ...st, level: 40, web: all, extras: { birdhouse: n % 2 === 0, pond: true }, trees: Array.from({ length: n }, (_, i) => kinds[i % 8]), pets: ['bee', 'fox'] }, { ...at(10), ctx: { viewport: { width: w, height: 800 } } });
        await p.go('forest');
        for (const b of ['meadow', 'taiga', 'jungle', 'coast']) {
          await p.click(`[data-biome=${b}]`);
          const r = await p.evaluate(() => {
            const box = document.querySelector('#scene').getBoundingClientRect();
            return [...document.querySelectorAll('#forestGuests > div')].map((e) => e.getBoundingClientRect()).filter((q) => q.width > 15 && q.left >= box.left - 1 && q.right <= box.right + 1 && q.top >= box.top - 1 && q.bottom <= box.bottom + 6).length;
          });
          if (r !== 4) ok(false, `${b}, ${n} trees at ${w}: ${r} of 4 in the picture`);
        }
      }
    ok((await p.S()).badges.includes('web'), 'all 4 hunters earn a badge');
  },
  async overlap() {
    const kinds = ['oak', 'birch', 'sakura', 'spruce', 'azalea', 'dark_oak', 'pale_oak'],
      trees = Array.from({ length: 42 }, (_, i) => kinds[i % 7]);
    for (const pets of [
      ['bee', 'fox'],
      ['fox', 'wolf', 'turtle'],
      ['bee', 'fox', 'bee', 'fox', 'fox'],
    ])
      for (const w of [320, 390, 820, 1180]) {
        const p = await pg({ points: 5, lifetime: 9000, level: 43, trees, pets, activeTree: 'oak', badges: [] });
        await p.setViewportSize({ width: w, height: 800 });
        await p.reload();
        await p.waitForTimeout(150);
        const r = await p.evaluate(() => {
          const q = (s) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect()),
            W = q('#forestWild > div'),
            P = q('#forestPets > div'),
            box = document.querySelector('#scene').getBoundingClientRect();
          const hit = (a, b) =>
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 6 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 6;
          let n = 0;
          W.forEach((a, i) => {
            P.forEach((b) => (n += hit(a, b)));
            W.slice(i + 1).forEach((b) => (n += hit(a, b)));
          });
          return [W.length, P.length, n, W.every((a) => a.left >= box.left - 4 && a.right <= box.right + 4)];
        });
        ok(r[0] === 6 && r[2] <= (w === 320 && pets[0] === 'fox' ? 2 : 0) && r[3], `no overlap w${w} ${r}`);
        await p.close();
      }
  },
  async edges() {
    const p = await pg(null, { time: new Date('2026-07-11T23:59:00-04:00'), ctx: { timezoneId: 'America/New_York' } });
    await p.click('#quizBtn');
    const q0 = await p.tx('.q >> nth=0');
    for (let i = 0; i < 5; i++) await p.locator('.q').nth(i).locator('button').first().click();
    await p.clock.runFor(120000);
    await p.click('#quizDone');
    ok((await p.S()).quizDate === '2026-07-11', 'late quiz counts for the day it started');
    await p.click('#quizDone');
    await p.waitForTimeout(100);
    await p.click('#quizBtn');
    ok((await p.isEnabled('.q button >> nth=0')) && (await p.tx('.q >> nth=0')) !== q0, 'new quiz after midnight');
    fs.writeFileSync(
      tmp + '/evil.json',
      JSON.stringify({
        app: 'ecosphere',
        data: {
          points: 1e12,
          lifetime: '9e99',
          level: -4,
          coins: 'x',
          trees: ['__proto__', 'oak'],
          pets: {},
          log: { '2026-01-01': null, x: 1, [day()]: { pts: 5, x: ['<img src=x onerror=window.pwn=1>'] } },
          stats: 7,
          badges: 'no',
          name: '<img src=x onerror=window.pwn=1>',
          bio: '<img src=x onerror=window.pwn=1>',
          league: '<img src=x onerror=window.pwn=1>',
          proofThumb: 'javascript:1',
          activeTree: 'toString',
        },
      }),
    );
    const r = await pg();
    await r.click('#meBtn');
    await r.setInputFiles('#bkFile', tmp + '/evil.json');
    await r.waitForSelector('#bkAsk:not([hidden])');
    await r.click('#bkYes');
    await r.waitForTimeout(300);
    const s = await r.S();
    ok(
      s.points < 100 && s.level < 20 && s.trees.length < 12 && s.activeTree === 'oak' && s.coins < 200,
      'tampered backup is cleaned: level ' + s.level,
    );
    await r.click('#dMile[open] [data-close]'); // the points in it reach a new title
    await r.click('#allRanksBtn');
    await r.click('#dRanks [data-lb="leagues"]');
    await r.keyboard.press('Escape');
    await r.evaluate(() => (window.print = () => {}));
    await r.click('#printBtn');
    await r.waitForTimeout(200);
    ok(!(await r.evaluate(() => window.pwn)), 'no code runs from a backup');
  },
  async update() {
    let extra = '',
      stuck = false;
    const { server, url } = await serve(
      (x) => x.replace('</body>', extra + '</body>'),
      () => stuck,
    );
    const c = await b.newContext({ serviceWorkers: 'allow' });
    const p = await c.newPage();
    await p.goto(url);
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.reload();
    extra = '<i id="v2"></i>';
    await p.reload();
    ok((await p.locator('#v2').count()) === 1, 'new deploy shows on next visit');
    await p.goto(url + 'photo-check/labels.json');
    stuck = true;
    const t0 = Date.now();
    await p.goto(url);
    ok(
      (await p.locator('#habits').count()) === 1 && Date.now() - t0 < 8000,
      'Wi-Fi that never answers: saved app opens after ' + (Date.now() - t0) + ' ms',
    );
    server.closeAllConnections();
    server.close();
    await p.goto(url);
    ok((await p.locator('#habits').count()) === 1 && (await p.locator('#v2').count()) === 1, 'server down: newest saved app opens, not another file');
  },
  // Saves that are damaged or make no sense still open, and logging still works
  async oddsaves() {
    const odd = [
      '{"points":50,',
      'null',
      '"x"',
      '[1,2]',
      '{"points":"abc","trees":"oak","pets":5,"level":-3,"streak":null,"lastAction":12345,"log":[],"stats":null}',
      '{"lastAction":"2099-01-01","streak":9,"points":40}',
      `{"quizDate":"${day()}","quizPicks":"zz","quizScore":"9"}`,
      '{"name":{"a":1},"avatar":[],"league":{"x":2},"title":7}',
      '{"trees":["oak",null,5,{}],"pets":[null],"badges":{"a":1},"log":{"2026-12-21":5}}',
    ];
    for (const raw of odd) {
      const p = await pg();
      await p.evaluate((x) => localStorage.setItem('ecosphere.v1', x), raw);
      await p.reload();
      await p.click('[data-h="1"]');
      await p.click('#quizBtn');
      await p.keyboard.press('Escape');
      const s = await p.S(),
        text = await p.tx('body');
      ok(s.lifetime >= 15 && s.streak >= 1 && !/NaN|undefined|\[object/.test(text), 'opens and logs with ' + raw.slice(0, 40));
      if (raw === odd[0]) ok((await p.evaluate(() => localStorage.getItem('ecosphere.v1.damaged'))) === raw, 'keeps a copy of a damaged save');
      await p.context().close();
    }
  },
  async zones() {
    const go = async (timezoneId, time, lastAction) => {
      const p = await pg({ streak: 5, lastAction, lifetime: 500, points: 10, level: 5 }, { time: new Date(time), ctx: { timezoneId } });
      const chip = await p.tx('#streak');
      await p.click('[data-h="1"]');
      return chip + ' > ' + (await p.S()).streak;
    };
    const is = (got, want, what) => ok(got === want, what + ': ' + got);
    is(await go('America/New_York', '2026-12-22T23:00:00Z', '2026-12-23'), '5-day streak > 5', 'flying west keeps the streak');
    is(await go('Asia/Tokyo', '2026-12-22T20:00:00Z', '2026-12-22'), '5-day streak > 6', 'flying east counts the new day');
    is(await go('America/New_York', '2026-11-01T12:00:00Z', '2026-10-31'), '5-day streak > 6', 'clock change keeps the streak');
    is(await go('America/New_York', '2026-12-22T23:00:00Z', '2026-12-20'), '0-day streak > 1', 'a missed day ends it');
  },
  // A device clock that's wrong for a while must not cost any saved days, the streak or the goal
  async wrongclock() {
    const at = (n) => new Date(2026, 6, 20 + n, 16),
      log = {};
    for (let i = 0; i < 12; i++) log[day(i, at(0))] = { pts: 15, h: { recycle: 1 }, g: {}, x: [], ...(i === 3 ? { n: 'Rain' } : {}) };
    const st = { lifetime: 2000, level: 21, points: 0, coins: 9, streak: 12, lastAction: '2026-07-20', log, badges: ['first', 'week', 'start'], stats: { habits: { recycle: 30 }, best: 12 }, goal: { h: 'recycle', n: 3, from: '2026-07-18', paid: true }, cards: { 'led.1': [3, '2026-07-20'] } };
    const p = await pg(st, { time: at(0) });
    const go = async (when) => {
      await p.clock.setSystemTime(when);
      await p.reload();
      return p.S();
    };
    for (const [when, what] of [
      [new Date(2001, 0, 1, 8), 'a clock that lost its date'],
      [at(-6), 'a clock a week behind'],
      [at(900), 'a clock years ahead'],
    ]) {
      const wrong = await go(when);
      ok(Object.keys(wrong.log).length === 12 && wrong.log['2026-07-17'].n === 'Rain', what + ' keeps every day');
      const s = await go(at(0));
      ok((await p.tx('#streak')) === '12-day streak' && s.coins === 9 && s.stats.best === 12 && s.lastAction === '2026-07-20', 'and the streak is back: ' + (await p.tx('#streak')));
      ok(s.goal.from === '2026-07-18' && s.goal.paid && /Goal reached/.test(await p.tx('#goalBtn')) && s.cards['led.1'][0] === 3, 'and so is the goal, already paid');
    }
    await go(at(40));
    await p.click('[data-h="1"]');
    ok((await p.tx('#streak')) === '1-day streak', 'logging with the clock ahead starts over');
    await go(at(1));
    await p.click('[data-h="1"]');
    const s = await p.S();
    ok(s.streak === 13 && s.lastAction === '2026-07-21', 'the right date picks the streak up again: ' + s.streak);
    ok((await p.tx('#goalBtn')).includes('Goal reached') && s.coins < 25, 'without paying the goal twice');
    // The clock is fixed while the app is open
    await go(at(-3));
    await p.clock.setSystemTime(at(2));
    await p.clock.runFor(31000);
    ok((await p.tx('#streak')) === '13-day streak', 'a clock fixed while the app is open: ' + (await p.tx('#streak')));
    // Midnight passes while logging for yesterday
    await p.clock.setSystemTime(new Date(2026, 6, 22, 23, 59, 58));
    await p.click('#lateBtn');
    await p.clock.setSystemTime(new Date(2026, 6, 23, 0, 0, 3));
    const was = JSON.stringify((await p.S()).log);
    await p.click('[data-h="1"]');
    ok(JSON.stringify((await p.S()).log) === was, 'a tap for "yesterday" just after midnight is not put on another day');
  },
  async rapid() {
    const p = await pg();
    await p.evaluate(() => {
      for (let k = 0; k < 30; k++) for (const h of document.querySelectorAll('[data-h]')) h.click();
    });
    let s = await p.S();
    ok(s.lifetime === 435 && Object.values(s.stats.habits).every((n) => n === 3), '450 taps at once: 3 of each');
    await p.click('#dMile[open] [data-close]'); // that many points reach a new title
    await p.click('[data-game="recycle"]');
    await p.evaluate(() => {
      for (let k = 0; k < 60; k++) document.querySelector('[data-bin="trash"]').click();
    });
    ok((await p.tx('#rrNum')).startsWith('Item 1 '), '60 bin taps answer one item');
  },
  async midgame() {
    const p = await pg(
      { lifetime: 10, streak: 3, lastAction: '2026-07-10' },
      { time: new Date('2026-07-11T23:59:50-04:00'), ctx: { timezoneId: 'America/New_York' } },
    );
    await p.click('[data-game="vampire"]');
    await p.click('#vpStart');
    await p.evaluate(() => document.querySelector('#vpGrid .vamp').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
    await p.clock.runFor(16000);
    let s = await p.S();
    ok(s.log['2026-07-12']?.g.vampire === 1 && s.lastAction === '2026-07-12', 'a round that ends after midnight pays on the new day');
    await p.keyboard.press('Escape');
    await p.click('[data-h="0"]');
    ok((await p.S()).log['2026-07-12'].h.recycle === 1, 'and habits go on from there');
  },
  async badges() {
    const p = await pg({ lifetime: 900, level: 10, trees: Array(9).fill('oak'), badges: ['first'], stats: { habits: { recycle: 24 } } });
    ok((await p.locator('.badges li').count()) === 6, 'shows 6 badges');
    ok(
      /First seed/.test(await p.tx('.badges li >> nth=0')) && /Good start|Grove/.test(await p.tx('.badges li >> nth=1')),
      'earned first, then the closest',
    );
    const q = await pg({});
    await q.go('progress');
    ok((await q.tx('.badges li >> nth=0')).startsWith('First seed'), 'the first badge to aim for is the easiest');
    await q.go('forest');
    ok(await q.isHidden('#picBtn'), 'no picture of an empty forest');
    await p.click('#allBadgesBtn');
    ok((await p.locator('.badges li').count()) === 26 && (await p.getAttribute('#allBadgesBtn', 'aria-expanded')) === 'true', 'Show all lists 26');
  },
  async blocked() {
    const c = await b.newContext({ serviceWorkers: 'block' });
    const outside = [];
    await c.route(
      (u) => u.origin !== new URL(U).origin,
      (r) => {
        outside.push(r.request().url());
        return r.abort();
      },
    );
    const p = await c.newPage();
    await p.goto(U);
    await p.evaluate(() => document.fonts.ready);
    ok(!outside.length, 'needs no other site ' + outside);
    ok((await p.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').length)) >= 2, 'own fonts load');
  },
  async example() {
    const p = await pg();
    await p.click('[data-h="1"]');
    const before = await p.evaluate(() => localStorage['ecosphere.v1']);
    await p.goto(U + '?example');
    ok((await p.isVisible('#exampleBar')) && (await p.locator('#forestTrees > div').count()) > 40, 'example shows a grown forest');
    await p.click('[data-h="0"]');
    await p.click('#shopBtn');
    await p.locator('#shopGrid [data-buy]:not(:disabled)').first().click();
    ok((await p.evaluate(() => localStorage['ecosphere.v1'])) === before, 'the example never changes the real save');
    await p.goto(U);
    ok((await p.tx('#xpPts')) === '15 / 100 pts' && !(await p.isVisible('#exampleBar')), 'own progress is back');
  },
  async report() {
    const p = await pg({
      points: 5,
      lifetime: 305,
      level: 4,
      name: '<img src=x>',
      trees: ['oak'],
      badges: ['first'],
      log: { [day(1)]: { pts: 25, h: { recycle: 1, bike: 1 }, g: {}, x: ['quiz'] } },
      stats: { habits: { bike: 3 } },
    });
    await p.evaluate(() => (window.print = () => (window.printed = true)));
    await p.click('#printBtn');
    await p.emulateMedia({ media: 'print' });
    const text = await p.tx('#report');
    ok(
      (await p.evaluate(() => window.printed)) && text.includes('Recycled, Walked or biked, quiz') && text.includes('<img src=x>'),
      'report lists the week',
    );
    ok(!(await p.isVisible('main')) && !(await p.locator('#report img').count()), 'only the report prints, with the name as plain text');
    await p.emulateMedia({ media: 'screen' });
    ok(!(await p.isVisible('#report')), 'report stays hidden on screen');
  },
  async calendar() {
    const p = await pg(
      {
        lifetime: 900,
        badges: ['first'],
        log: {
          '2026-07-11': { pts: 90, h: { recycle: 3 } },
          '2026-07-10': { pts: 15, h: { bike: 1 }, n: '<b>Rode to school</b>' },
          '2026-01-30': { pts: 45, h: { bike: 3 } },
          '2001-01-01': { pts: 45, h: { bike: 3 } },
        },
      },
      { time: new Date('2026-07-11T12:00:00-04:00'), ctx: { timezoneId: 'America/New_York' } },
    );
    await p.go('progress');
    ok((await p.tx('#calT')) === 'July 2026' && (await p.locator('#calDays button').count()) === 31 && (await p.locator('#calDays > *').count()) === 34, 'July starts on a Wednesday');
    ok((await p.locator('#calDays .s3').count()) === 1 && (await p.locator('#calDays .s1.noted').count()) === 1 && /2 active days/.test(await p.tx('#calSum')), 'more points, stronger green');
    ok(await p.isDisabled('[data-day="2026-07-12"]'), 'days to come are off');
    await p.click('[data-day="2026-07-10"]');
    ok(/Friday, Jul 10/.test(await p.tx('#dayT')) && (await p.tx('#dayPts')) === '15 points' && (await p.inputValue('#dayNote')) === '<b>Rode to school</b>', 'a tap shows the day and its note');
    await p.click('[data-day="2026-07-09"]');
    await p.fill('#dayNote', '  Rained all day  ');
    await p.click('[data-day="2026-07-11"]');
    let s = await p.S();
    ok(s.log['2026-07-09'].n === 'Rained all day' && s.lifetime === 900 && (await p.inputValue('#dayNote')) === '', 'a note saves on leaving the box, on the right day');
    await p.click('[data-day="2026-07-09"]');
    await p.fill('#dayNote', '');
    await p.locator('#dayNote').blur();
    ok(!('n' in (await p.S()).log['2026-07-09']), 'an empty note is removed');
    await p.evaluate(() => (window.print = () => {}));
    await p.click('#printBtn');
    ok((await p.locator('#report').textContent()).includes('<b>Rode to school</b>'), 'notes go on the weekly report, as plain text');
    ok(await p.isDisabled('#calNext'), 'no next month yet');
    for (let i = 0; i < 6; i++) await p.click('#calPrev');
    ok((await p.tx('#calT')) === 'January 2026' && (await p.isDisabled('#calPrev')), 'goes back to the first day logged');
    ok(!(await p.S()).log['2001-01-01'], 'a day from before the app is dropped');
  },
  async reminder() {
    const p = await pg(null, { time: new Date('2026-07-11T17:00:00-04:00'), ctx: { timezoneId: 'America/New_York' } });
    await p.click('#remBtn');
    ok((await p.getAttribute('#remGoogle', 'href')).includes('20260712T160000'), '4 PM has passed, so it starts tomorrow');
    await p.fill('#remTime', '19:58');
    ok(/20260711T195800%2F20260711T195900&recur=RRULE%3AFREQ%3DDAILY/.test(await p.getAttribute('#remGoogle', 'href')), 'Google Calendar gets the time');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#remFile')]),
      ics = fs.readFileSync(await d.path(), 'utf8');
    ok(d.suggestedFilename() === 'ecosphere-reminder.ics' && /DTSTART:20260711T195800\r\n/.test(ics) && /RRULE:FREQ=DAILY/.test(ics) && /BEGIN:VALARM/.test(ics), 'the file repeats daily with an alert');
  },
  async picture() {
    for (const [name, st] of [
      ['full', { lifetime: 900, level: 20, trees: Array.from({ length: 40 }, (_, i) => ['oak', 'birch', 'sakura', 'mangrove'][i % 4]), pets: ['bee', 'frog'] }],
      ['small', { lifetime: 100, level: 2, trees: ['oak'], badges: ['first'] }],
    ]) {
      const p = await pg(st);
      const [d] = await Promise.all([p.waitForEvent('download'), p.click('#picBtn')]);
      const head = fs.readFileSync(await d.path());
      ok(head.subarray(1, 4).toString() === 'PNG' && head.readUInt32BE(16) === 1600 && head.length > 20000, `${name} forest: a ${head.readUInt32BE(16)} px picture, ${Math.round(head.length / 1000)} KB`);
    }
  },
  async impact() {
    const p = await pg({
      points: 5,
      lifetime: 305,
      level: 4,
      trees: ['oak'],
      badges: ['first'],
      stats: { habits: { droplet: 2, 'shower-head': 1, bike: 3 } },
    });
    const text = (await p.tx('#impactList')).replace(/\s+/g, ' ');
    ok(text.includes('11 gal') && text.includes('2.7 lbs'), `impact adds up: ${text}`);
    const q = await pg();
    ok(!(await q.isVisible('#impact')), 'no impact box before the first habit');
  },
  async leaderboard() {
    const c = await withCloud();
    const p = withHelp(await c.newPage());
    await p.goto(U);
    await p.waitForFunction(() => document.querySelector('#rank').innerText.includes('Rank #'));
    ok(
      (await p.innerText('#ranksTop')).includes('<img src=x>') && !(await p.locator('#ranksTop img').count()),
      "other players' names are shown as plain text",
    );
    await p.click('[data-h="1"]');
    await p.waitForTimeout(1800);
    ok(!(await p.evaluate(() => window.W)), 'nothing is sent before joining');
    await p.click('#allRanksBtn');
    await p.click('#leagueEdit');
    await p.click('#pJoinBtn');
    await born(p, 240);
    await p.click('#pAgeGo');
    const nick = await p.innerText('#pNick');
    ok(await p.isChecked('#pShare'), 'the box is ticked after the age question');
    await p.click('#pSave');
    await p.waitForFunction(() => window.W?.at(-1)?.pts === 15);
    ok(/^\w+ \w+ \d\d$/.test(nick) && (await p.evaluate(() => window.W.at(-1).name)) === nick, 'joining sends points under a nickname: ' + nick);
    await p.click('#meBtn');
    await p.uncheck('#pShare');
    await p.click('#pSave');
    await p.waitForFunction(() => window.D === 'players/me');
    ok(true, 'leaving deletes the entry');
    // An entry can go up between a habit and its undo, or before an older backup is restored
    const file = (data) => ({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'ecosphere', v: 1, data })) });
    const restore = async (data) => {
      await p.click('#meBtn');
      await p.setInputFiles('#bkFile', file(data));
      await p.click('#bkYes');
    };
    await restore({ share: true, listed: true });
    ok(!(await p.evaluate(() => JSON.parse(localStorage['ecosphere.v1']).share)), "a backup doesn't join the leaderboard");
    await p.click('#meBtn');
    await p.check('#pShare');
    await p.click('#pSave');
    await p.evaluate(() => (window.D = window.W = null));
    await p.click('[data-h="1"]');
    await p.waitForFunction(() => window.W);
    await p.click('.toast button');
    await p.waitForFunction(() => window.D === 'players/me');
    ok(true, 'undoing the only habit takes the entry down');
    await p.evaluate(() => (window.D = window.W = null));
    await p.click('[data-h="1"]');
    await p.waitForFunction(() => window.W);
    await restore({ lifetime: 50 });
    await p.click('#meBtn');
    await p.uncheck('#pShare');
    await p.click('#pSave');
    await p.waitForFunction(() => window.D === 'players/me');
    ok(true, 'leaving still works after restoring an older backup');
    ok(await p.evaluate(() => ({}).pts === undefined), 'an odd league name is harmless');
    await c.close();
  },
  async agecheck() {
    const june = new Date(2026, 5, 15);
    const fresh = async (state) => {
      const c = await withCloud({ viewport: { width: 390, height: 844 } });
      await c.clock.setFixedTime(june);
      await c.addInitScript((s) => (localStorage['ecosphere.v1'] ??= s), JSON.stringify({ lifetime: 50, points: 50, ...state }));
      const p = withHelp(await c.newPage());
      await p.goto(U);
      await p.waitForFunction(() => /Live/.test(document.querySelector('#lbNote').textContent));
      await p.click('#meBtn');
      return p;
    };
    const sent = (p) => p.evaluate(() => window.W);
    let p = await fresh();
    ok((await p.isVisible('#pJoinBtn')) && !(await p.isVisible('#pShare')) && !(await p.isVisible('#pAge')), 'the age question waits until someone wants to join');
    await p.click('#pJoinBtn');
    ok(!/13|thirteen|older/i.test(await p.innerText('#pAge > b, #pAge > p >> nth=0')) && !/13|older/.test(await p.innerText('#pShareInfo')), "it doesn't give away the age needed");
    await p.click('#pAgeGo');
    ok(/both/.test(await p.innerText('#pAgeErr')) && !(await p.S()).age, 'an empty answer is asked again');
    await born(p, -1, june);
    await p.click('#pAgeGo');
    ok(/hasn't happened/.test(await p.innerText('#pAgeErr')), 'a birth month in the future is asked again');
    await born(p, 13 * 12, june);
    await p.click('#pAgeGo');
    ok((await p.isVisible('#pYoung')) && !(await p.isVisible('#pShareOk')) && !(await p.isVisible('#pAge')), 'turning 13 this month: not yet, because the day is unknown');
    await p.click('#pSave');
    await p.waitForTimeout(1800);
    ok(!(await sent(p)) && !(await p.S()).share, 'nothing is sent for someone too young');
    await p.reload();
    await p.waitForFunction(() => /Live/.test(document.querySelector('#lbNote').textContent));
    ok(!/until you join/.test(await p.evaluate(() => document.querySelector('#lbNote').textContent)), "the standings don't invite them to join");
    await p.click('#meBtn');
    ok((await p.isVisible('#pYoung')) && !(await p.isVisible('#pJoinBtn')), "a reload doesn't bring the question back");
    await p.setInputFiles('#bkFile', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'ecosphere', v: 1, data: { age: 'ok', share: true, lifetime: 70 } })) });
    await p.click('#bkYes');
    await p.waitForTimeout(1800);
    ok(!(await sent(p)) && !(await p.S()).share && (await p.S()).age !== 'ok', "a backup can't get around it");
    await p.click('#meBtn');
    const [file] = await Promise.all([p.waitForEvent('download'), p.click('#bkSave')]);
    ok(!('age' in JSON.parse(fs.readFileSync(await file.path(), 'utf8')).data), 'the answer is left out of backups');
    p = await fresh();
    await p.click('#pJoinBtn');
    await born(p, 13 * 12 + 1, june);
    await p.click('#pSave');
    await p.waitForFunction(() => window.W);
    ok(Object.keys((await sent(p))[0]).sort().join() === 'avatar,league,level,name,pts,title,trees,updated', '13 since last month: joins with Save alone, and the age is not sent');
    p = await fresh({ share: true, listed: true });
    await p.waitForFunction(() => window.D === 'players/me');
    ok(!(await sent(p)), 'an entry with no age answer is taken down');
    p = await fresh({ age: '2020-01' });
    ok((await p.isVisible('#pShare')) && !(await p.isChecked('#pShare')), 'once old enough, the box to join appears');
    p = await fresh({ age: '<b>' });
    ok(await p.isVisible('#pJoinBtn'), 'an odd saved answer is asked again');
  },
  async security() {
    const p = await pg(null);
    const blocked = [];
    await p.exposeFunction('note', (x) => blocked.push(x));
    await p.evaluate(() => {
      document.addEventListener('securitypolicyviolation', (e) => window.note(e.effectiveDirective));
      const i = document.createElement('div');
      i.innerHTML = '<img src="x" onerror="window.HACKED=1"><a id="jsl" href="javascript:window.HACKED=2">x</a>';
      const s = document.createElement('script');
      s.textContent = 'window.HACKED=3';
      const far = document.createElement('script');
      far.src = 'https://example.com/x.js';
      document.body.append(i, s, far);
      i.querySelector('#jsl').click();
      return fetch('https://example.com/steal').catch(() => 0);
    });
    await p.waitForTimeout(500);
    ok(!(await p.evaluate(() => window.HACKED)), 'code slipped into the page does not run');
    ok(blocked.some((x) => x.startsWith('script-src')) && blocked.includes('connect-src'), 'other scripts and sites are blocked: ' + [...new Set(blocked)]);
    ok(!/<script>|\son\w+="/.test(fs.readFileSync(page, 'utf8').replace(/<!--[^]*?-->/g, '')), 'no code written straight into the page');

    // A backup made to attack the page
    const evil = '"><img src=x onerror=window.HACKED=1>',
      q = await pg(null);
    const data = {
      name: evil, bio: evil, league: evil, title: evil, avatar: evil, id: evil, nick: evil, proofLabel: evil, proofMeta: evil, activeTree: evil, biome: evil,
      proofThumb: 'data:image/jpeg;base64,' + evil, challengeDate: day(), quizDate: day(), quizScore: evil, quizPicks: [evil, {}, 99], quizSet: evil,
      lifetime: 'x', level: 9e99, coins: -5, points: 1e9, trees: ['oak', evil, ['oak'], ...Array(20000).fill('birch')], pets: [['bee'], 'bee', '__proto__'],
      badges: ['first', 'first', evil], log: { [day()]: { pts: 5, h: { [evil]: 2, recycle: 1 }, x: [evil] }, [evil]: { pts: 1 } }, goal: { h: evil, n: 3, from: day() }, stats: { habits: { [evil]: 1 } },
    };
    await q.click('#meBtn');
    await q.setInputFiles('#bkFile', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'ecosphere', v: 1, data })) });
    await q.click('#bkYes');
    await q.evaluate(() => (window.print = () => 0));
    for (const n of ['forest', 'games', 'progress', 'today']) await q.go(n);
    await q.evaluate(() => document.querySelector('#printBtn').click()); // hidden, because the odd lifetime total became 0
    await q.click('#quizBtn');
    const s = await q.S();
    ok(!(await q.locator('img[src="x"]').count()) && !(await q.evaluate(() => window.HACKED)), 'a booby-trapped backup is shown as plain text');
    ok(
      s.proofThumb === '' && s.trees.every((t) => ['oak', 'birch'].includes(t)) && s.trees.length <= 10000 + s.level && s.pets.join() === 'bee' && s.quizPicks.join() === '0,0,2' && s.badges.filter((x) => x === 'first').length === 1,
      'and its odd values are dropped',
    );
  },
  async tooold() {
    const old = await b.newContext({ serviceWorkers: 'block' });
    await old.addInitScript(() => delete HTMLDialogElement.prototype.showModal);
    for (const [c, why] of [
      [old, 'without dialogs'],
      [await b.newContext({ javaScriptEnabled: false }), 'without JavaScript'],
    ]) {
      const p = await c.newPage();
      await p.goto(U);
      ok((await p.isVisible('.too-old')) && (await p.isHidden('main')) && (await p.isHidden('dialog >> nth=0')), `${why}, a message says what to do`);
      await c.close();
    }
  },
  async access() {
    // light-dark() and friends drop every color on iPads before iPadOS 17.5
    ok(!/light-dark\([#r]|color-mix\(|oklch\(/.test(fs.readFileSync(page, 'utf8') + fs.readFileSync(code, 'utf8')), 'colors work in older browsers');
    const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
    await Promise.all(
      ['light', 'dark'].map(async (cs) => {
        const p = await pg(
          { points: 40, lifetime: 400, level: 4, coins: 12, trees: ['oak', 'birch'], pets: ['bee'], stats: { habits: { bike: 3 } } },
          { ctx: { colorScheme: cs, reducedMotion: 'reduce' } },
        );
        await p.evaluate(axe);
        const run = async (n) => {
          const v = await p.evaluate(() =>
            axe.run(document.querySelector('dialog[open]') || document).then((r) => r.violations.map((v) => v.id + ' ' + v.nodes[0].target)),
          );
          ok(!v.length, `${cs} ${n}: no accessibility problems ${v}`);
        };
        for (const page of ['today', 'forest', 'games', 'progress']) {
          await p.go(page);
          await run(page);
        }
        for (const s of [
          '#meBtn',
          '#goalBtn',
          '.habit.add',
          '#remBtn',
          '#codeBtn',
          '#showerBtn',
          '#findBtn',
          '#projBtn',
          '#aboutBtn',
          '#tourBtn',
          '#shopBtn',
          '#guideBtn',
          '#allRanksBtn',
          '#quizBtn',
          '#pracBtn',
          '#chBtn',
          '[data-game=glide]',
          '[data-game=bee]',
          '[data-game=recycle]',
          '[data-game=vampire]',
          '[data-game=pipe]',
          '[data-game=solar]',
          '[data-game=face]',
        ]) {
          if (s === '#findBtn') await p.click('#editBtn');
          await p.click(s);
          await p.waitForTimeout(50);
          await run(s);
          await p.keyboard.press('Escape');
          if (s === '#findBtn') await p.click('#editBtn');
        }
        await p.click('#pracBtn');
        await p.locator('#pcQ button').first().click();
        await run('practice answer');
        await p.keyboard.press('Escape');
        await p.click('[data-game=face]');
        await p.locator('#ffDuel button').first().click();
        await run('face-off answer');
        await p.keyboard.press('Escape');
        await p.click('#aboutBtn');
        await p.click('#classBtn');
        await run('empty class board');
        const mk = classCode();
        await p.fill('#clIn', [mk({ id: 1 }) + ' Ana', mk({ id: 2, day: 5 }) + ' Ben'].join('\n'));
        await p.click('#clAdd');
        await run('class board');
        await p.keyboard.press('Escape');
        await p.click('#shopBtn');
        await p.click('[data-shop=extras]');
        await run('extras in the shop');
        await p.keyboard.press('Escape');
        await p.click('#guideBtn');
        await run('field guide page');
        await p.keyboard.press('Escape');
        await p.click('#editBtn');
        await run('editing favorites');
      }),
    );
  },
  async offline() {
    const p = await pg(null, { sw: 1 });
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.reload();
    await p.locator('[data-h="0"]').click();
    await p.click('#chBtn');
    await p.waitForFunction(() => /^The photo is checked/.test(document.querySelector('#prEngine').textContent), null, { timeout: 60000 });
    await p.context().setOffline(true);
    await p.reload();
    ok((await p.tx('#xpPts')).startsWith('10 '), 'opens offline with progress');
    await p.click('#chBtn');
    await p.waitForTimeout(500);
    await p.waitForFunction(() => !/Loading/.test(document.querySelector('#prEngine').textContent), null, { timeout: 40000 });
    ok((await p.tx('#prEngine')).startsWith('The photo is checked'), 'photo model works offline');
  },
  async tour() {
    const shown = (p) => p.locator('#dTour').evaluate((d) => d.open);
    for (const [w, h] of [
      [320, 568],
      [375, 667],
      [390, 844],
      [844, 390],
      [834, 1194],
      [1180, 820],
      [1440, 900],
    ]) {
      const p = await pg(null, { ctx: { tour: true, viewport: { width: w, height: h }, reducedMotion: 'reduce' } });
      const wrong = [];
      for (const [i, at] of ['.soil', '#habits>:first-child', '#nav a[href="#forest"]', '#nav a[href="#progress"]'].entries()) {
        const bad = await p.evaluate((at) => {
          const box = (s) => document.querySelector(s).getBoundingClientRect(),
            [e, s, c] = [box(at), box('#tSpot'), box('#tCard')];
          if (c.left < 0 || c.top < 0 || c.right > innerWidth || c.bottom > innerHeight) return 'card off screen';
          if (c.left < s.right && c.right > s.left && c.top < s.bottom && c.bottom > s.top) return 'card covers the lit part';
          if (e.top < 0 || e.bottom > innerHeight + 1) return 'target off screen';
          return s.left <= e.left + 4 && s.top <= e.top && s.right >= e.right - 4 && s.bottom >= e.bottom - 4 ? '' : 'lights up the wrong place';
        }, at);
        if (bad) wrong.push(`step ${i + 1}: ${bad}`);
        await p.click('#tNext');
      }
      ok(!wrong.length && !(await shown(p)), `tutorial fits and finishes at ${w}x${h} ${wrong}`);
      await p.context().close();
    }
    const p = await pg(null, { ctx: { tour: true } });
    ok(await shown(p), 'tutorial opens on the first visit');
    await p.click('#tNext');
    await p.click('#tBack');
    ok((await p.tx('#tNum')) === 'Step 1 of 4' && (await p.isHidden('#tBack')), 'Back goes back a step');
    ok(await p.evaluate(() => document.activeElement.id === 'tNext'), 'the keyboard keeps its place when Back goes away');
    await p.click('#tSkip');
    ok(!(await shown(p)), 'Skip closes it');
    await p.click('[data-h="0"]');
    ok((await p.S()).points === 10, 'habits work after skipping');
    await p.evaluate(() => localStorage.removeItem('ecosphere.v1'));
    await p.reload();
    ok(!(await shown(p)), 'stays away once skipped');
    await p.go('progress');
    ok((await p.tx('#tourBtn')) === 'Replay tutorial', 'Progress has a replay button');
    await p.click('#tourBtn');
    ok((await shown(p)) && (await p.isVisible('#habits')), 'the button opens it again');
    await p.keyboard.press('Escape');
    ok(!(await shown(p)), 'Escape skips it');
    const q = await pg({ points: 10, lifetime: 10 }, { ctx: { tour: true } });
    ok(!(await shown(q)), 'not shown to someone who already has progress');
    await q.click('#tourBtn');
    for (let i = 0; i < 4; i++) await q.click('#tNext');
    ok(!(await shown(q)) && (await q.S()).points === 10, 'they can replay it, and it changes no points');
    const c = await b.newContext({ tour: true, serviceWorkers: 'block' });
    for (const to of ['?example', '#forest']) {
      const r = await c.newPage();
      await r.goto(U + to);
      ok(!(await shown(r)), `not shown at ${to}`);
    }
  },
  async layout() {
    const st = {
      points: 60,
      lifetime: 12460,
      level: 22,
      coins: 140,
      streak: 12,
      lastAction: day(),
      badges: ['first'],
      trees: Array(40).fill(['oak', 'birch', 'sakura', 'spruce', 'jungle']).flat().slice(0, 40),
      pets: ['bee', 'fox', 'parrot'],
      name: 'Maximiliana Featherstone',
      log: Object.fromEntries(
        [0, 1, 2, 3, 5, 6].map((n, i) => [day(n), { pts: [45, 120, 30, 85, 10, 60][i], h: { recycle: 2, bike: 1 }, g: { pipe: 1 } }]),
      ),
    };
    for (const w of [320, 375, 390, 768, 834, 1180, 1440]) {
      const p = await pg(st, { ctx: { viewport: { width: w, height: 900 } } });
      for (const page of ['today', 'forest', 'games', 'progress']) {
        await p.go(page);
        const o = await p.evaluate(() => {
          const W = innerWidth;
          return document.documentElement.scrollWidth > W
            ? [...document.querySelectorAll('main *')]
                .filter((e) => e.getBoundingClientRect().right > W + 1 && !e.closest('.scene'))
                .slice(0, 3)
                .map((e) => e.className || e.tagName)
            : 0;
        });
        ok(!o, `no overflow on ${page} at ` + w + ' ' + (o || ''));
      }
      await p.close();
    }
  },
};
// 6 tests at a time, each in its own browser window
const queue = Object.keys(T).filter((k) => (only ? only.split(',').includes(k) : !k.startsWith('photo') || photos));
if (!photos && !only) console.log('skip photo (set PHOTOS to a folder of sample photos)');
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let k; (k = queue.shift()); )
      await (async (k) => {
        try {
          await T[k]();
        } catch (e) {
          bad++;
          console.log('FAIL', k, e.message.split('\n').slice(0, 3).join(' | '));
        }
      })(k);
  }),
);
await b.close();
main.server.closeAllConnections();
main.server.close();
fs.rmSync(tmp, { recursive: true });
console.log(bad ? bad + ' FAILED' : 'ALL PASSED');
process.exitCode = bad ? 1 : 0;
