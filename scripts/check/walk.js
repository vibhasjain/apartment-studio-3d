const page = await browser.getPage("apt3d");
const wait = ms => new Promise(r => setTimeout(r, ms));
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:8765/"); await page.evaluate(() => localStorage.clear()); await page.reload();
await page.waitForFunction(() => document.querySelector('#boot')?.classList.contains('gone'), { timeout: 20000 });
await page.keyboard.press('2'); await wait(300);
const pos = () => page.evaluate(() => ({ x: +(__apt.walker.pos.x / 0.0254).toFixed(1), y: +(__apt.walker.pos.z / 0.0254).toFixed(1), yaw: +__apt.walker.yaw.toFixed(2) }));
const out = { start: await pos() };
// face +x (east windows at x≈442) and walk for 6 s: must stop inside the glass
await page.evaluate(() => { __apt.walker.yaw = -Math.PI / 2; __apt.walker.pos.z = 260 * 0.0254; });
await page.keyboard.down('ArrowUp'); await wait(6000); await page.keyboard.up('ArrowUp');
out.east = await pos();
await page.shot({ name: 'walk-wall.jpg' });
// face -x toward the hall wall (x≈258) and walk: must stop before it
await page.evaluate(() => { __apt.walker.yaw = Math.PI / 2; });
await page.keyboard.down('w'); await wait(6000); await page.keyboard.up('w');
out.west = await pos();
// click the floor ahead to walk there
await page.evaluate(() => { __apt.walker.yaw = 0; __apt.walker.pitch = -0.5; }); await wait(100);
const p0 = await pos();
await page.mouse.click(720, 700); await wait(2500);
out.clickWalk = { from: p0, to: await pos() };
console.log(JSON.stringify(out));
