// Public-domain prints from Wikimedia Commons (owners: detailed, illustrative, not generic), each cropped to
// its frame's shape and packed 4 × 7 in prints.jpg: John Bauer's Tuvstarr (1913), Hiroshige's Sudden Shower
// over Shin-Ōhashi (1857), Haeckel's Discomedusae (1904), Hokusai's Kajikazawa (c. 1831), Dürer's
// Rhinoceros (1515), Kuniyoshi's Takiyasha the Witch and the Skeleton Spectre (c. 1844), Kandinsky's Squares
// with Concentric Circles (1913), Van Gogh's Almond Blossom (1890), three generated lucha libre prints, Monet's
// Impression, Sunrise (1872), Hilma af Klint's The Ten Largest No. 7 (1907), Klimt's Birch Forest (1903),
// Rousseau's Surprised! (1891), Ohara Koson's Crow and Blossom, an Anna Atkins cyanotype, Vermeer's Girl with a
// Pearl Earring, Lautrec's La Goulue, Sorolla's Strolling along the Seashore, Malevich's Supremus 55, Seurat's
// La Grande Jatte, Audubon's American Flamingo, Klee's Castle and Sun (1928), and last the living-room rug (a generated faded Oushak, finish 47).
const sheet = Object.assign(new Image(), { src: 'prints.jpg' })
export function drawPrints(f) {
  const draw = () => {
    f.art.getContext('2d').drawImage(sheet, 0, 0, f.art.width, f.art.height)
    f.uniforms.prints.value.needsUpdate = true
  }
  if (sheet.complete && sheet.naturalWidth) draw()
  else sheet.addEventListener('load', draw, { once: true })
}

// The Frame TV's Art Mode (16:9, stacked in tv-art.jpg): Hokusai's Great Wave and Red Fuji, and Kuniyoshi's
// Miyamoto Musashi and the giant whale (owners).
const screens = Object.assign(new Image(), { src: 'tv-art.jpg' })
export const screenCount = 3
const painted = []
export function screenArt(i) {
  if (painted[i]) return painted[i]
  const canvas = document.createElement('canvas')
  canvas.width = 1280
  canvas.height = 720
  const ctx = canvas.getContext('2d')
  if (!screens.complete || !screens.naturalWidth) {
    ctx.fillStyle = '#1b1d1e'
    ctx.fillRect(0, 0, 1280, 720)
    return canvas
  }
  const h = screens.naturalHeight / screenCount
  ctx.drawImage(screens, 0, i * h, screens.naturalWidth, h, 0, 0, 1280, 720)
  return (painted[i] = canvas)
}

// The desk's screens (owners): Safari on the Studio Display (top half), a terminal with code being written
// on the MacBook (bottom half). Call again with a higher step to type the next line.
const code = [
  ['$ ', '#7fd88f', 'claude'],
  ['> ', '#d7a86e', 'make the Wanda a proper guest bed'],
  ['  ', '#8a8f98', 'Reading src/studio/furnish.js'],
  ['  ', '#8a8f98', 'Editing wandaParts()'],
  ['', '#c4c8cf', 'function wandaParts(o, p) {'],
  ['', '#c4c8cf', '  const { w, d } = catalog.koala,'],
  ['', '#c4c8cf', '    back = -d / 2,'],
  ['', '#7fb4e8', '    topper = new Batch()'],
  ['', '#c4c8cf', '  topper.box(0, -0.45, cz, 89.5, 10.9, deep,'],
  ['', '#e6c07b', '    0xc9b597, CLOTH, 1.4)'],
  ['', '#c4c8cf', '  duvet(topper, -s, -24, 44.4, z0, z1, 5)'],
  ['', '#c4c8cf', '  for (const z of [cz - 13, cz + 13])'],
  ['', '#c4c8cf', '    cushion(topper, s * 34.5, 7.6, z, 17)'],
  ['', '#c4c8cf', '}'],
  ['$ ', '#7fd88f', 'npm run build && npm test'],
  ['  ', '#7fd88f', '# pass 15'],
  ['  ', '#7fd88f', '# fail 0'],
  ['$ ', '#7fd88f', 'git push origin main'],
  ['  ', '#8a8f98', 'main -> main'],
  ['$ ', '#7fd88f', 'sh build/deploy.sh'],
  ['  ', '#8a8f98', 'Deploy is live'],
]
export function drawDesk(canvas, step) {
  const ctx = canvas.getContext('2d')
  if (!step) {
    // Studio Display: wallpaper, menu bar, a Safari window on a listings page.
    const sky = ctx.createLinearGradient(0, 0, 1024, 640)
    sky.addColorStop(0, '#2b4a6f')
    sky.addColorStop(0.55, '#c0708a')
    sky.addColorStop(1, '#f0b37c')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, 1024, 640)
    ctx.fillStyle = '#ffffffcc'
    ctx.fillRect(0, 0, 1024, 20)
    ctx.fillStyle = '#222'
    ctx.font = '600 13px -apple-system, Helvetica, sans-serif'
    ctx.fillText('  Safari   File   Edit   View   History   Bookmarks   Window   Help', 16, 15)
    ctx.fillText('Wed 11:24 PM', 920, 15)
    ctx.fillStyle = '#f2f2f4'
    ctx.fillRect(70, 44, 884, 560)
    ctx.fillStyle = '#e3e3e6'
    ctx.fillRect(70, 44, 884, 44)
    ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(92 + i * 18, 66, 6, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#fff'
    ctx.fillRect(330, 54, 360, 24)
    ctx.fillStyle = '#555'
    ctx.font = '13px -apple-system, Helvetica, sans-serif'
    ctx.fillText('example.com/homes', 432, 71)
    ctx.fillStyle = '#fff'
    ctx.fillRect(70, 88, 884, 516)
    ctx.fillStyle = '#1f2a24'
    ctx.font = '700 26px Georgia, serif'
    ctx.fillText('Homes', 110, 136)
    const tones = ['#c9a27a', '#8fa79a', '#b87d62', '#a3b4c8', '#d6c29a', '#7e8f73']
    for (let i = 0; i < 6; i++) {
      const x = 110 + (i % 3) * 272,
        y = 160 + Math.floor(i / 3) * 214
      ctx.fillStyle = tones[i]
      ctx.fillRect(x, y, 250, 130)
      ctx.fillStyle = '#ffffff55'
      ctx.fillRect(x + 30, y + 50, 90, 80)
      ctx.fillStyle = '#26302b'
      ctx.font = '600 15px -apple-system, Helvetica, sans-serif'
      ctx.fillText(['Garden 2BR', 'Corner flat', 'Park view', 'Old mill loft', 'Lakeside', 'Top floor'][i], x, y + 156)
      ctx.fillStyle = '#7a807c'
      ctx.font = '13px -apple-system, Helvetica, sans-serif'
      ctx.fillText('$' + (3200 + i * 175).toLocaleString() + ' / mo · 2 bd · 1 ba', x, y + 178)
    }
  }
  // MacBook: a dark terminal, one more line per step, scrolling when full.
  const y0 = 640
  ctx.fillStyle = '#16181d'
  ctx.fillRect(0, y0, 1024, 640)
  ctx.fillStyle = '#2a2d34'
  ctx.fillRect(0, y0, 1024, 34)
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(22 + i * 20, y0 + 17, 7, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = '#9aa0a8'
  ctx.font = '15px Menlo, monospace'
  ctx.fillText('studio — zsh', 430, y0 + 22)
  const n = step % (code.length + 6),
    shown = code.slice(0, Math.min(n, code.length)).slice(-20)
  ctx.font = '21px Menlo, Consolas, monospace'
  shown.forEach(([lead, c, text], i) => {
    ctx.fillStyle = '#7fd88f'
    ctx.fillText(lead, 24, y0 + 72 + i * 28)
    ctx.fillStyle = c
    ctx.fillText(text, 24 + ctx.measureText(lead).width, y0 + 72 + i * 28)
  })
  ctx.fillStyle = '#e8e8e8'
  ctx.fillRect(24, y0 + 56 + shown.length * 28, 12, 22)
}
