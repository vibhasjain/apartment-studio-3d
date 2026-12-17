// Smoke test of the built page (public/) as shipped: desktop and phone, Chromium and WebKit.
// It loads, makes no request outside its own origin, logs no errors (WebGL included), and
// renders every layout. Set SHOTS=<dir> to save a screenshot of each layout for a visual check.
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, webkit } from 'playwright'

const root = resolve(fileURLToPath(new URL('../../', import.meta.url)), 'public')
const output = process.env.SHOTS
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
}
const server = createServer(async (req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html'
  try {
    if (!/^(thumb\/)?[a-z0-9-]+\.[a-z0-9]+$/.test(name)) throw 0
    const body = await readFile(resolve(root, name))
    res.writeHead(200, { 'Content-Type': types[extname(name)] || 'application/octet-stream' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
if (output) await mkdir(output, { recursive: true })
const url = 'http://127.0.0.1:' + server.address().port + '/'

async function run(engine, mobile) {
  const browser = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME, args: ['--enable-gpu'] } : {},
  )
  try {
    const page = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    })
    page.setDefaultTimeout(15000)
    const errors = []
    page.on('console', (m) => {
      if (m.type() === 'error' || /INVALID_OPERATION/.test(m.text())) errors.push(m.text().slice(0, 320))
    })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('response', (r) => !r.ok() && r.status() !== 304 && errors.push(r.url()))
    page.on('request', (r) => {
      if (!r.url().startsWith(url) && !r.url().startsWith('data:') && !r.url().startsWith('blob:'))
        errors.push('unexpected origin ' + r.url())
    })
    const name = engine.name() + (mobile ? '-phone' : '-desktop')
    const settle = () =>
      page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))))
    const shot = async (label) => {
      await settle()
      if (output) await page.screenshot({ path: resolve(output, name + '-' + label + '.jpg'), quality: 90 })
    }
    await page.goto(url)
    await page.waitForSelector('#loading', { state: 'hidden' })
    await shot('first')
    const layouts = await page.locator('#looks [data-style]').evaluateAll((bs) => bs.map((b) => b.dataset.style))
    assert.ok(layouts.length > 0, 'no layouts shown')
    for (const i of layouts) {
      // On phones the layout picker is a collapsed menu: open it first when the button is hidden.
      const b = page.locator(`#looks [data-style="${i}"]`)
      if (!(await b.isVisible())) await page.locator('#looks [aria-expanded]').first().click()
      await b.click()
      await page.waitForFunction((i) => document.querySelector(`[data-style="${i}"]`).getAttribute('aria-pressed') === 'true', i)
      await shot('layout-' + i)
    }
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0))
    assert.deepEqual(errors, [])
    console.log(name, 'passed:', layouts.length, 'layouts')
  } finally {
    await browser.close()
  }
}
try {
  for (const engine of [chromium, webkit]) for (const mobile of [false, true]) await run(engine, mobile)
} finally {
  server.close()
}
