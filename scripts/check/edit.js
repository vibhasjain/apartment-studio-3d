const page = await browser.getPage("apt3d");
const wait = ms => new Promise(r => setTimeout(r, ms));
const ready = () => page.waitForFunction(() => document.querySelector('#boot')?.classList.contains('gone'), { timeout: 20000 });
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:8765/"); await page.evaluate(() => localStorage.clear()); await page.reload(); await ready(); await wait(800);
const get = id => page.evaluate(id => { const f = __apt.items().find(f => f.id === id); return f && { x: f.x, y: f.y, rot: f.rot, placed: f.placed }; }, id);
const find = name => page.evaluate(n => __apt.items().find(f => f.name.startsWith(n))?.id, name);
const out = {};
// drag a dining chair
const chair = await find('Canteen Utility dining chair (1');
const a = await page.evaluate(id => __apt.screenOf(id), chair), before = await get(chair);
await page.mouse.move(a.x, a.y); await page.mouse.down(); await page.mouse.move(a.x + 40, a.y + 20, { steps: 5 }); await page.mouse.move(a.x + 90, a.y + 40, { steps: 5 }); await page.mouse.up();
out.drag = { before, after: await get(chair), selected: await page.evaluate(() => __apt.sel()) === chair };
await page.keyboard.press('r'); await page.keyboard.down('Shift'); await page.keyboard.press('R'); await page.keyboard.up('Shift');
out.rotate = (await get(chair)).rot;
await wait(300); await page.shot({ name: 'selected.jpg' });
// swap the Koala sofa
const koala = await find('Koala'); const k0 = await get(koala);
await page.evaluate(id => __apt.select(id), koala); await page.keyboard.press('x'); await wait(200);
const swappedIn = await page.evaluate(() => __apt.items().find(f => f.id === __apt.sel())?.name);
out.swap = { koala: await get(koala), swappedIn, spot: await get(await page.evaluate(() => __apt.sel())), k0 };
// add a rug from the catalog
const n0 = await page.evaluate(() => __apt.items().length);
await page.click('[data-add="0"]'); await wait(200);
out.rug = { added: (await page.evaluate(() => __apt.items().length)) - n0, sel: await page.evaluate(() => __apt.items().find(f => f.id === __apt.sel())?.name) };
// reload: layout persists
const snap = JSON.stringify(await page.evaluate(() => __apt.items()));
await page.reload(); await ready(); await wait(300);
out.persists = JSON.stringify(await page.evaluate(() => __apt.items())) === snap;
// reset, then undo
await page.click('#reset'); await wait(200);
out.reset = { chair: await get(chair), koala: await get(koala), count: await page.evaluate(() => __apt.items().length) };
await page.keyboard.down('Meta'); await page.keyboard.press('z'); await page.keyboard.up('Meta'); await wait(200);
out.undo = JSON.stringify(await page.evaluate(() => __apt.items())) === snap;
// delete sends to tray
await page.evaluate(id => __apt.select(id), chair); await page.keyboard.press('Backspace');
out.del = (await get(chair)).placed === false && (await page.$eval('#unplaced', e => e.textContent.includes('(1 of 6)')));
console.log(JSON.stringify(out, null, 1));
