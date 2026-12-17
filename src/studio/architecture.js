import * as T from 'three'
import {
  Batch,
  OAK,
  WOOD,
  GRAIN,
  METAL,
  STONE,
  REFLECT,
  GLASS,
  EMIT,
  TILE,
  SCREEN,
  CLOTH,
  steel,
  black,
  white,
  shade,
  rad,
} from './mesh.js'
import { H, DOOR, balcony, baths, vanities, toilets, soffits } from './structure.js'

const frame = 0x232628,
  trim = 0xfaf9f5,
  paint = 0xeeeae2,
  cab = 0xc1bbb1,
  slate = 0x303133
const half = Math.PI / 2,
  clothes = [0x2f3b4c, 0xe8e2d6, 0x8a3b32, 0x6d7b5a, 0x1f1f22, 0xc9b18f, 0x4f6d8c, 0xb7a6c9, 0xd9d4ca]
function local(m, [l, t, r, b], fn) {
  m.at((l + r) / 2, 0, (t + b) / 2, b - t > r - l ? half : 0, () => fn(m, Math.max(r - l, b - t)))
}
function casing(m, w) {
  for (const s of [-1, 1]) {
    m.box(s * (w / 2 - 0.5), DOOR / 2, 0, 1, DOOR, 5.1, trim, 0, 0.12)
    for (const k of [-1, 1]) {
      m.box(s * (w / 2 + 0.68), DOOR / 2, k * 2.8, 3, DOOR, 0.65, trim, 0, 0.12)
      m.box(s * (w / 2 - 1.1), DOOR / 2, 0, 0.35, DOOR, 1.3, trim)
    }
    m.box(0, DOOR + 0.6, s * 2.8, w + 4.4, 3, 0.65, trim, 0, 0.1)
  }
  m.box(0, DOOR - 0.36, 0, w, 0.75, 5.12, trim)
}
function panel(m, w, c, knob = 1, louver = false) {
  m.box(0, 46.4, 0, w, 92, 1.55, c, c === trim ? 0 : WOOD, 0.12)
  for (const s of [-1, 1]) {
    if (louver) {
      m.box(0, 53, s * 0.8, w - 7, 66, 0.12, 0xbebbb0)
      // Few, deep slats: thin ones shimmered into a broken-looking surface from across the hall (owners).
      for (let i = 0; i < 20; i++)
        m.box(0, 21.6 + i * 3.25, s * 1, w - 7, 2.7, 0.6, c, 0, 0, 0, -0.32 * s)
    }
    const x = knob * (w / 2 - 3.2)
    if (c !== trim) {
      m.box(x, 41, s * 0.83, 3.75, 12, 0.25, steel, METAL, 0.12)
      m.cyl(0, 59, s * 0.9, 0.48, 0.3, steel, METAL, 0.48, 16, half)
      m.cyl(0, 59, s * 1.08, 0.26, 0.1, black, 0, 0.26, 16, half)
    }
    m.cyl(x, 38, s * 0.93, 1.35, 0.36, steel, METAL, 1.35, 24, half)
    m.box(x, 38, s * 1.84, 0.65, 0.69, 2.1, steel, METAL, 0.14)
    m.box(x - 2 * knob, 38, s * 2.8, 4.65, 0.7, 0.72, steel, METAL, 0.15)
  }
}
function glazing(m, w, slider = false, side = 1) {
  const transom = side === -2
  if (transom) side = -1
  for (const s of [-1, 1]) {
    m.box(s * (w / 2 - 0.85), 50.5, 0, 1.7, 101, 4.9, frame)
    m.box(0, 50.5 + s * 49.75, 0, w, 1.5, 5, frame)
    m.box(0, 1.05, s * 1.35, w, 0.2, 0.34, steel, METAL)
  }
  m.box(0, 100, side * 2, w + 1, 3.6, 5, frame, 0, 0.2)
  if (slider) {
    for (const x of [-w / 2 + 38, -w / 2 + 75]) m.box(x, 50, 0, 1.94, 99, 3.45, frame)
    for (const x of [-w / 2 + 35, -w / 2 + 73]) m.box(x, 50, 2, 1.65, 99, 1.4, frame)
  } else if (w > 57 || transom) {
    const col = w * 0.32
    m.box(-w / 2 + col, 50.5, 0, 2.35, 101, 3.95, frame)
    for (const y of [16, 81]) m.box((col - w) / 2, y, 0, col, 1.86, 4, frame)
    m.box(-w / 2 + col - 1.65, 44, 2 * side, 0.85, 5, 1.12, frame)
  }
}
function switchplate(m, x, z, a = 0, h = 14, toggle = false) {
  m.at(x, h, z, a, () => {
    m.box(0, 0, 0, 2.86, 4.6, 0.21, trim, 0, 0.09)
    m.box(0, 0, 0.125, 1.5, 2.8, 0.16, toggle ? 0xe2e0dd : 0xedebe7, 0, 0.06)
    if (!toggle)
      for (const k of [-1, 1]) {
        for (const i of [-1, 1]) m.box(0.28 * i, k * 0.77, 0.217, 0.09, 0.29, 0.02, 0x696763)
        m.box(0, k * 0.77 - 0.4, 0.217, 0.14, 0.12, 0.02, 0x696763)
      }
  })
}
function faucet(m, x, y, z, s) {
  m.at(x, y, z, s < 0 ? Math.PI : 0, () => {
    m.cyl(0, 0.35, 0, 1.1, 0.7, steel, METAL)
    m.tube(
      [
        [0, 0, 0],
        [0, 9.6, 0],
        [0, 12, 0.55],
        [0, 12.8, 2.3],
        [0, 12.8, 7.7],
        [0, 12, 9],
        [0, 10.8, 9],
      ],
      0.54,
      steel,
      METAL,
    )
    m.cyl(0, 10, 9, 0.74, 2, steel, METAL)
    m.rod([0, 3, 0], [1.6, 3, 0], 0.64, steel, METAL)
    m.rod([1.65, 3, 0], [1.65, 6, 0.5], 0.18, steel, METAL)
  })
}
function sink(m, x, y, z, w, d, c) {
  // Recessed basin with a rolled rim, brushed inner walls, strainer.
  m.box(x, y - 5, z, w, 0.45, d, c, c === 0xffffff ? 0 : METAL, 0.15)
  for (const s of [-1, 1]) {
    m.box(x + (s * w) / 2, y - 2.5, z, 0.22, 5.1, d, c, METAL)
    m.box(x, y - 2.5, z + (s * d) / 2, w, 5.1, 0.22, c, METAL)
    m.box(x + (s * w) / 2, y + 0.08, z, 0.39, 0.15, d + 0.38, c, METAL)
    m.box(x, y + 0.08, z + (s * d) / 2, w, 0.15, 0.39, c, METAL)
  }
  m.cyl(x, y - 4.72, z, 1.6, 0.15, 0x525254, METAL)
  m.cyl(x, y - 4.63, z, 1.17, 0.1, steel, METAL)
}
function worktop(m, [l, t, r, b], h, c, x, z, w, d) {
  for (const a of [
    [l, t, x - w / 2, b],
    [x + w / 2, t, r, b],
    [x - w / 2, t, x + w / 2, z - d / 2],
    [x - w / 2, z + d / 2, x + w / 2, b],
  ])
    m.rect(a, h - 1.48, h, c, STONE, 0.06)
  sink(m, x, h, z, w, d, c === slate ? 0x858782 : 0xffffff)
}
// A cupboard or fridge interior: liner walls round [l, r] × [y0, y1] × [z0, z1], open on the z0 side.
function cavity(m, l, r, y0, y1, z0, z1, c) {
  const x = (l + r) / 2,
    z = (z0 + z1) / 2,
    d = Math.abs(z1 - z0)
  // The back is at z1 (pass z0 > z1 for a cavity that opens toward -z).
  m.box(x, (y0 + y1) / 2, z1 + 0.5 * Math.sign(z0 - z1), r - l, y1 - y0, 1, c)
  for (const s of [l + 0.5, r - 0.5]) m.box(s, (y0 + y1) / 2, z, 1, y1 - y0, d, c)
  for (const y of [y0 + 0.5, y1 - 0.5]) m.box(x, y, z, r - l, 1, d, c)
}
// Fridge food, a shelf at a time (x from the fridge's centre).
function groceries(m, x, z) {
  const veg = [0x5f9a3a, 0xd23a2a, 0xe98a2b, 0x7bb043, 0xf2c94c]
  veg.forEach((c, i) => m.oval(x - 15 + i * 3.4, 29.6, z + (i % 2) * 3, 3, 2.6, 3, c, 0))
  for (let i = 0; i < 5; i++) m.rod([x + 4 + i * 2.2, 28, z - 4], [x + 4.6 + i * 2.2, 28.6, z + 5], 0.5, 0xe8781f)
  for (const s of [-1, 1]) m.box(x + s * 9.6, 31, z, 18.6, 8, 19, 0xdfe9e6, 0, 0.6)
  m.box(x - 14, 45.1, z, 4, 9.6, 4, 0xfafafa, 0, 0.4)
  m.cyl(x - 14, 50.3, z, 0.9, 0.8, 0x2c63b5)
  m.box(x - 8.5, 44.4, z + 2, 3.6, 8.2, 3.6, 0xf0a030, 0, 0.2)
  m.box(x - 1, 41.6, z, 11, 2.6, 4.6, 0xd8d2c4, 0, 0.3)
  for (let i = 0; i < 4; i++) m.cyl(x + 7 + i * 2.6, 41.6, z + 3, 1.1, 2.4, [0xfdfdfb, 0xf6c7d0, 0xfdfdfb, 0xe9e0f4][i])
  m.box(x + 14, 42.5, z - 2, 5, 4.5, 6, 0xe8e2d2, 0, 0.3)
  m.box(x - 12, 55, z, 7, 3.6, 5, 0xbfd8dc, 0, 0.3)
  m.box(x - 12, 55, z, 6.4, 2.6, 4.4, 0xc46a2e)
  m.box(x - 3, 54.6, z + 1, 6, 2.6, 4, 0xf3d250, 0, 0.2)
  m.box(x + 4, 54.2, z - 1, 4, 1.6, 2.4, 0xfff3c4)
  m.box(x + 12, 56, z, 8, 5, 6, 0xf7f3ea, 0, 0.3)
  for (let i = 0; i < 5; i++) m.cyl(x - 15 + i * 3, 68, z + 2, 1.3, 5.2, [0xb2342b, 0x6b4a2b, 0xe7c54a, 0x3f7a3a, 0xd9762a][i])
  m.rod([x + 2, 66.4, z + 6], [x + 14, 66.4, z - 2], 1.4, 0x284a2c)
  for (let i = 0; i < 3; i++) m.cyl(x + 6 + i * 2.8, 67.8, z - 6, 1.2, 4.6, 0xb8c6cc, 5)
}
// Meraki espresso machine (owners): three towers on one base — grinder (no hopper sticking out the top, owners), the group, the
// steam boiler — in pearl white, black portafilter, a cup on the scale. Front faces the kitchen (+z).
function meraki(m, x, y, z) {
  m.at(x, y, z, 0, () => {
    const shell = 0xe9e7e2
    m.box(0, 0.6, 0.6, 14.6, 1.2, 13.4, shell, 0, 0.5)
    m.box(0, 8.2, -3.2, 14, 14.4, 6.4, shell, 0, 1)
    for (const [i, h] of [
      [-4.8, 14],
      [0, 14.4],
      [4.8, 14],
    ])
      m.cyl(i, 1 + h / 2, 0.6, 2.5, h, shell, 0, 2.5, 32)
    m.box(0, 11, 3.2, 2.6, 1, 0.1, 0x9fd3ff, 6)
    m.cyl(0, 7.4, 3.6, 1.7, 1.8, 0x2a2a2a, 5)
    m.rod([0, 7.2, 4.4], [0, 6.6, 9.6], 0.45, 0x1b1b1b)
    m.cyl(0, 1.9, 4.2, 3.4, 0.4, 0x8d9091, 5)
    m.cyl(0, 3.6, 4.2, 1.3, 3, 0xf5f2ea, 0, 1.5)
    m.rod([4.8, 9.6, 3], [5.8, 4.6, 5.2], 0.22, 0xb1b6b5, 5)
  })
}
function kitchen(m, upper, p, io) {
  const [, , island, a, b] = p.fixtures
  // Counter keeps the measured footprint and overhangs 9 in on the living side (tour video).
  m.rect([330, 358.2, 442.6, 372.7], 0, 4, 0x787570, METAL)
  // Cabinet stops under the sink basin (its floor is at 31 in) so no wood shows inside the sink.
  m.rect([330, 357.5, 385, 373.6], 4, 34.5, cab, WOOD)
  m.rect([385, 357.5, 413, 373.6], 4, 30.5, cab, WOOD)
  m.rect([413, 357.5, 415, 373.6], 4, 34.5, cab, WOOD)
  m.rect([415, 357.5, 442.6, 373.6], 34, 34.5, cab, WOOD)
  worktop(m, island, 36, slate, 399, 364.8, 28, 16.7)
  // Tap the faucet for running water.
  const water = io.effect((g) => g.rod([399, 45.6, 363], [399, 31.2, 363], 0.26, 0xd5ecf7, GLASS), true)
  io.active([399, 36, 354], (b) => faucet(b, 0, 0, 0, 1), (e) => (water.visible = e > 0.5))
  m.box(372.65, 18.9, 373.48, 85.3, 30, 0.88, 0x58544d)
  // Island doors swing open (shelves behind); the panel-front dishwasher drops open on its racks.
  for (const [l, r, hinge] of [
    [330, 354, 330],
    [354, 383, 383],
    [383, 399, 383],
    [399, 415, 415],
  ]) {
    const s = hinge === l ? 1 : -1
    m.box((l + r) / 2, 17, 372.9, r - l - 1, 0.5, 0.2, cab)
    io.active(
      [hinge, 0, 374.5],
      (b) => {
        b.box((s * (r - l)) / 2, 19.1, -0.5, r - l - 0.14, 30.55, 1, cab, WOOD, 0.08)
        b.box((s * (r - l)) / 2, 33, 0.12, r - l - 0.26, 0.26, 0.44, steel, METAL)
      },
      (e, o) => (o.rotation.y = -s * 1.75 * e),
    )
  }
  // The dishwasher opens toward the kitchen; from the living side it's island cabinet like the rest.
  cavity(m, 415, 442.6, 4, 34, 373.6, 358, 0xb4b8b8)
  m.rect([415, 357.5, 442.6, 358], 4, 34.5, cab, WOOD)
  for (const y of [8, 22]) {
    for (let i = 0; i < 9; i++) m.box(416.5 + i * 3.2, y, 366, 0.12, 0.12, 14, 0x9a9e9e, METAL)
    m.box(428.8, y, 366, 25.5, 0.2, 14.5, 0x9a9e9e, METAL)
  }
  for (let i = 0; i < 8; i++) m.cyl(418.5 + i * 2.9, 12.8, 365, 4.6, 0.3, white, 0, 4.6, 28, 0, half)
  for (let i = 0; i < 5; i++) m.cyl(419 + i * 4.6, 25.6, 362 + (i % 2) * 6, 1.5, 3.6, i % 2 ? 0xbfd3d9 : white, i % 2 ? 10 : 0, 1.7)
  io.active(
    [428.8, 3.8, 374.5],
    (b) => {
      b.box(0, 15.3, -0.5, 27.46, 30.55, 1, cab, WOOD, 0.08)
      b.box(0, 29.2, 0.12, 27.34, 0.26, 0.44, steel, METAL)
      b.box(0, 15.3, -1.1, 26, 28, 0.2, 0xb4b8b8, METAL)
    },
    (e, o) => (o.rotation.x = 1.45 * e),
  )
  // On the island, in the corner between the faucet and the wall (owners).
  meraki(m, 431, 36, 358)
  switchplate(m, 329.95, 362, -half, 27)
  switchplate(m, 381, 357.5, Math.PI, 26)
  // Rear run. Wide panel-front fridge, paired drawers, steel range & microwave.
  m.rect([299, 425, 442.6, 446.6], 0, 4, 0x817e76, METAL)
  m.rect([299, 422, 359.2, 446.6], 4, 26, 0x595751)
  m.rect([299, 422, 359.2, 446.6], 78, 95.9, 0x595751)
  for (const [l, r] of [
    [299, 319.6],
    [319.6, 339.4],
    [339.4, 359.2],
  ]) {
    const x = (l + r) / 2
    for (const [s, t] of [
      [4, 26],
      [78, 96],
    ])
      m.box(x, (s + t) / 2, 421.76, r - l - 0.19, t - s - 0.19, 1.4, cab, WOOD, 0.12)
  }
  // Behind the panels (owners): a pantry on the left, the panel-ready fridge in French doors, full of food.
  cavity(m, 299, 319.6, 26, 78, 422, 446.6, shade(cab, 0.92))
  for (const y of [40, 53, 65]) m.box(309.3, y, 434, 19.6, 0.6, 23, cab)
  for (let i = 0; i < 4; i++) {
    m.box(302.5 + i * 4.4, 44.6, 436, 3.4, 8.6, 6, [0xd9a441, 0xb4442e, 0x3c6e9e, 0xe2d6b8][i], 0, 0.15)
    m.cyl(302.6 + i * 4.6, 55.6, 432, 1.8, 4.6, [0x9b6a3a, 0xc9a15b, 0x7a3b2a, 0xe8d8a8][i], 10)
    m.cyl(302.6 + i * 4.6, 58.1, 432, 1.9, 0.5, 0x2b2b2b)
  }
  cavity(m, 319.6, 359.2, 26, 78, 422, 446.6, 0xf3f3f0)
  for (const y of [40, 53, 65]) m.box(339.4, y, 434, 38.4, 0.35, 23, 0xd8e6e8, 0, 0.1)
  m.box(339.4, 76.6, 424, 30, 0.3, 1, 0xfff8e6, EMIT)
  groceries(m, 339.4, 433)
  for (const [l, r, s, handle] of [
    [319.6, 339.4, 1, 336.95],
    [339.4, 359.2, -1, 341.9],
  ]) {
    const hinge = s > 0 ? l : r
    io.active(
      [hinge, 0, 421.06],
      (b) => {
        b.box((s * (r - l)) / 2, 52, 0.7, r - l - 0.19, 51.81, 1.4, cab, WOOD, 0.12)
        b.box((s * (r - l)) / 2, 52, 1.7, r - l - 2, 50, 0.6, 0xf3f3f0)
        for (const y of [36, 50, 64]) {
          b.box((s * (r - l)) / 2, y, 3.2, r - l - 3, 2.6, 2.4, 0xe9eef0, 0, 0.3)
          for (let i = 0; i < 4; i++) b.cyl(s * (3 + i * 4), y + 3, 3.2, 0.9, 5, [0x3d7a46, 0xf5f5f5, 0xd8472b, 0xe8b23a][(i + y) % 4])
        }
        b.box(handle - hinge, 44, -2.12, 0.55, 17, 0.58, steel, METAL, 0.15)
        for (const h of [36, 52]) b.box(handle - hinge, h, -1.06, 0.56, 0.58, 2.3, steel, METAL)
      },
      (e, o) => (o.rotation.y = s * 1.75 * e),
    )
  }
  io.active(
    [299, 0, 421.06],
    (b) => b.box(10.3, 52, 0.7, 20.41, 51.81, 1.4, cab, WOOD, 0.12),
    (e, o) => (o.rotation.y = 1.75 * e),
  )
  m.box(339.5, 23.3, 419, 15, 0.55, 0.6, steel, METAL, 0.12)
  for (const x of [332.4, 346.6]) m.box(x, 23.3, 420, 0.5, 0.6, 2.2, steel, METAL)
  for (const [l, t, r, bottom] of [a, b]) {
    m.rect([l, t + 0.5, r, bottom], 3.8, 34.7, cab, WOOD)
    m.rect([l, t, r, bottom], 34.6, 36, slate, STONE, 0.1)
    for (const y of [14, 24, 33]) m.box((l + r) / 2, y, t + 0.54, r - l - 0.2, 0.14, 0.28, 0x6b6760)
  }
  m.box(400.9, 50, 446, 83.4, 30, 1.2, slate, STONE)
  for (const [l, r] of [
    [359.2, 377.1],
    [377.1, 395],
    [395, 418.1],
    [418.1, 442.6],
  ]) {
    upper.box((l + r) / 2, 79.7, 438.7, r - l - 0.15, 32.45, 15.5, cab, WOOD, 0.09)
  }
  m.at(406.55, 0, 423, 0, () => {
    m.box(0, 20, 11.7, 23.15, 32, 23, 0xcccac2, METAL, 0.25)
    m.box(0, 17, -0.19, 22.4, 16, 0.52, black, SCREEN, 0.45)
    m.box(0, 17, -0.5, 19.7, 12, 0.12, 0x38393b, SCREEN, 0.14)
    m.box(0, 27, -1.65, 21.5, 1.05, 1, steel, METAL, 0.34)
    for (const s of [-1, 1]) m.box(9 * s, 27, -0.8, 0.9, 0.95, 1.5, steel, METAL)
    m.cyl(0, 32, -0.55, 1.18, 1.68, steel, METAL, 1.16, 16, half)
    m.box(0, 36.3, 11, 23, 1, 22, black)
    for (let i of [-5.5, 5.5])
      for (let j of [5.6, 16.4]) {
        m.cyl(i, 37, j, 2.8, 1.15, 0x1e2021)
        for (let k = 0; k < 4; k++) m.box(i, 37.69, j, 9.5, 0.6, 0.3, 0x292927, METAL, 0, (k * Math.PI) / 4)
      }
  })
  // Four knobs light the four gas burners (blue flame rings).
  for (const [k, i, j] of [
    [-2, -5.5, 5.6],
    [-1, -5.5, 16.4],
    [1, 5.5, 16.4],
    [2, 5.5, 5.6],
  ]) {
    const flame = io.effect((g) => {
      for (let a = 0; a < 16; a++) {
        const c = Math.cos((a * Math.PI) / 8),
          s = Math.sin((a * Math.PI) / 8)
        g.cyl(406.55 + i + 2.2 * c, 38.25, 423 + j + 2.2 * s, 0.28, 0.9, a % 2 ? 0x3f6dff : 0x6f9bff, EMIT, 0.04, 6)
      }
    })
    io.active(
      [406.55 + k * 4, 32, 422.45],
      (b) => {
        b.cyl(0, 0, 0, 1.18, 1.68, steel, METAL, 1.16, 16, half)
        b.box(0, 0.6, -0.86, 0.25, 0.9, 0.1, black)
      },
      (e, o) => {
        o.rotation.z = -1.6 * e
        flame.visible = e > 0.5
      },
    )
  }
  upper.at(406.55, 0, 423, 0, () => {
    upper.box(0, 62, 13.5, 23.1, 14, 16, steel, METAL, 0.3)
    upper.box(-1.52, 62, 5.38, 19.4, 11.8, 0.5, 0x212329, SCREEN, 0.4)
    upper.box(9.46, 62, 5.3, 2.4, 11.6, 0.33, black)
    upper.box(9.46, 66, 5.11, 1.6, 0.58, 0.15, 0x7fbab9, EMIT)
  })
  for (const x of [369, 430]) switchplate(m, x, 445.28, Math.PI, 43)
}
function bathrooms(m, glass, mirrors, io) {
  for (let i = 0; i < 2; i++) {
    const dir = i ? 1 : -1
    const [l, t, r, b] = vanities[i],
      cx = (l + r) / 2,
      z = i ? 414.68 : 409.58
    m.at(cx, 0, z, i ? 0 : Math.PI, () => {
      const w = r - l
      m.box(0, 3, 10, w - 4, 6, 17, 0x655f54)
      m.box(0, 16.4, 10.25, w, 23.8, 20.5, 0x645e52)
      for (let j = 0; j < 3; j++)
        for (const [a, b] of [
          [4.5, 21],
          [22, 32],
        ]) {
          m.box(((j - 1) * w) / 3, (a + b) / 2, 20.6, w / 3 - 0.17, b - a, 0.9, cab, WOOD, 0.07)
        }
      worktop(m, [-w / 2, 0.1, w / 2, 22], 34, white, 0, 12, 18, 12)
      m.box(0, 36, 0.4, w, 4, 0.8, trim, STONE)
      for (const s of [-1, 1]) {
        m.cyl(s * 4, 35, 3, 0.7, 2.1, steel, METAL)
        m.box(s * 4, 36, 3, 2, 0.34, 0.61, steel, METAL)
      }
      // Toiletries at one end of the counter (owners): an amber pump bottle and two stoneware bottles on a
      // marble tray, and a little potted fern at the other end.
      const tx = -w / 2 + 10
      m.box(tx, 34.3, 6, 12, 0.5, 6.5, 0xeeeae3, STONE, 0.3)
      m.cyl(tx - 3.4, 37.6, 6, 1.5, 6, 0x7a4218, 0, 1.5, 24)
      m.cyl(tx - 3.4, 41.1, 6, 0.4, 1.2, black)
      m.box(tx - 2.7, 41.6, 6, 1.6, 0.4, 0.4, black)
      m.cyl(tx + 0.6, 37, 6, 1.4, 4.8, 0xd8cfc0, STONE, 1.2, 24)
      m.cyl(tx + 0.6, 40, 6, 0.6, 1.2, 0xb08a4a, METAL)
      m.cyl(tx + 3.8, 36.6, 6, 1.3, 4, 0x3f4b42, STONE, 1.3, 24)
      m.cyl(tx + 3.8, 39.1, 6, 0.55, 1, 0xb08a4a, METAL)
      m.cyl(w / 2 - 7, 36.5, 6, 2.4, 4.4, white, STONE, 2.8, 24)
      for (let k = 0; k < 7; k++)
        m.oval(w / 2 - 7 + Math.cos(k * 2.4) * 1.6, 40.5, 6 + Math.sin(k * 2.4) * 1.6, 1.2, 0.5, 5.5, 0x55753f, 0, 0.5, k * 2.4)
      m.box(0, 60, 0.45, w - 3, 40, 0.7, steel, METAL)
      m.box(0, 81, 1.4, w - 2, 4.2, 2.8, steel, METAL, 0.14)
      m.box(0, 81, 2.5, w - 5, 3.2, 1.7, 0xfff8da, EMIT, 0.4)
    })
    // Tap the vanity faucet for running water.
    const rot = i ? 0 : Math.PI,
      tap = io.effect((g) => g.at(cx, 0, z, rot, () => g.rod([0, 38.2, 8.2], [0, 29.6, 8.2], 0.2, 0xd5ecf7, GLASS)), true)
    io.active(
      [cx, 0, z, rot],
      (b) =>
        b.tube(
          [
            [0, 34, 3],
            [0, 39, 3],
            [0, 39.3, 7],
            [0, 38.5, 8],
          ],
          0.48,
          steel,
          METAL,
        ),
      (e) => (tap.visible = e > 0.5),
    )
    mirrors[i].box(cx, 60, z + dir * 0.92, r - l - 3.3, 39.6, 0.18, 0xffffff, REFLECT)
    const toilet = toilets[i]
    m.at((toilet[0] + toilet[2]) / 2, 0, z, i ? 0 : Math.PI, () => {
      m.box(0, 19, 4.7, 16, 21, 8.2, white, 0, 1.45)
      m.box(0, 29.8, 4.7, 16.3, 1.3, 8.5, trim, 0, 0.48)
      m.cyl(0, 30.61, 4.6, 1.23, 0.2, steel, METAL)
      m.box(0, 7, 10, 10, 14, 14, white, 0, 1.9)
      m.turn(
        0,
        0,
        17,
        [
          [4, 3],
          [5, 7],
          [7.4, 12],
          [7.6, 15],
          [7.2, 15.6],
          [4.9, 15.6],
          [4, 11],
        ],
        white,
        0,
        1.29,
      )
      for (const h of [16.2, 17.5]) m.cyl(0, h, 17, 7.6, 1.16, h > 17 ? trim : white, 0, 7.5, 36, 0, 0, 1.34)
    })
    const [left, top, right, bottom] = __MODEL__.fixtures[i],
      mid = (top + bottom) / 2,
      d = bottom - top
    m.box(left + 0.2, 45, mid, 0.4, 90, d, 0xdbd8d0, TILE)
    for (const end of [top + 0.26, bottom - 0.26])
      m.box((left + right) / 2, 45, end, right - left, 90, 0.5, 0xdedbd5, TILE)
    m.rect([left + 0.5, top + 0.4, right - 0.4, bottom - 0.4], 0, i ? 4 : 1, white, TILE)
    for (const y of [i ? 17 : 2, 78]) m.box(right - 0.68, y, mid, 1.5, 1.7, d, steel, METAL)
    if (i) {
      m.box(right - 1, 8.2, mid, 2, 16.4, d, trim, 0, 0.3)
      m.box(left + 1.6, 8.2, mid, 2, 16.4, d, trim, 0, 0.3)
      for (const s of [-1, 1])
        m.box((left + right) / 2, 8.2, mid + s * (d / 2 - 2), right - left - 1, 16.4, 4, white, 0, 0.6)
    }
    for (const s of [-1, 1]) {
      const low = i ? 17 : 2,
        draw = (g, z) => g.box(right - 0.8 - s * 0.39, (78 + low) / 2, z, 0.25, 78 - low, d / 2 + 1, 0xe4eeec, GLASS)
      // Clear glass; the right-hand pane (as you face it) is the door, on the outer track: tap it to slide it
      // open across the fixed one (owners).
      if (s > 0) draw(glass, mid + d / 4)
      else io.active([0, 0, mid - d / 4], (b) => draw(b, 0), (e, o) => (o.position.z = mid - d / 4 + e * (d / 2 - 3)), { clear: true })
      m.box(right - 0.8, 39, mid + s * (d / 2 - 0.6), 1.1, 78, 1.1, steel, METAL)
    }
    // A bath mat outside each shower and tub, clear of the toilet (owners).
    const mz = i ? 462 : 360
    m.box(right + 11, 0.22, mz, 21, 0.44, 34, i ? 0x9aa590 : 0xd9cfbd, CLOTH, 0.8)
    for (const e of [-1, 1]) m.box(right + 11, 0.47, mz + e * 15, 21, 0.06, 1.4, i ? 0x6f7b66 : 0xa8987c, CLOTH)
    m.box(right + 1.45, 43, mid - 12, 0.8, 0.8, 21, steel, METAL, 0.22)
    for (const loc of [mid - 2, mid - 22])
      m.rod([right - 1, 43, loc], [right + 1.45, 43, loc], 0.47, steel, METAL)
    // Tap the shower head or its valve to run the shower.
    const rain = io.effect((g) => {
      for (let k = 0; k < 9; k++) {
        const a = k * 2.4,
          q = k ? 1.6 + (k % 3) * 0.7 : 0
        g.rod([left + 14 + q * Math.cos(a) * 0.6, 78.6, bottom - 10.4 + q * Math.sin(a) * 0.6], [left + 14 + q * Math.cos(a) * 1.6, 1, bottom - 13 + q * Math.sin(a) * 1.6], 0.07, 0xdcf0f8, GLASS)
      }
    }, true)
    io.active(
      [left + 14, 0, bottom],
      (b) => {
        b.rod([0, 81, 0], [0, 81, -11], 0.39, steel, METAL)
        b.cyl(0, 80, -10, 3.7, 1.3, steel, METAL, 2.7, 20, 0.21)
        b.cyl(0, 41, -1.2, 3.7, 1.3, steel, METAL, 3.7, 20, half)
        b.box(0, 40, -2.5, 0.8, 4, 1.6, steel, METAL, 0.33)
      },
      (e) => (rain.visible = e > 0.5),
    )
    if (i) m.box(left + 14, 24, bottom - 4, 2, 2, 7, steel, METAL, 0.6)
    m.box(left + 0.38, 50, mid, 0.8, 18, 23, 0xa4a498, TILE)
    m.box(left + 0.78, 41, mid, 1.5, 0.83, 24, trim, STONE)
  }
}
// A rectangular mirror with rounded corners on a wall facing ±x (onX) or ±z: oak bezel at depth d0, glass at d1,
// centred at c along the wall, from y0 up h tall and w wide; the bezel is 2.5 in all round.
function mirror(frame, glass, d0, d1, c, y0, h, w, onX) {
  for (const [m, d, t, b, k, col] of [
    [frame, d0, 0.9, 0, WOOD, 0xa8743f],
    [glass, d1, 0.18, 2.5, REFLECT, 0xffffff],
  ]) {
    const r = 5 - b,
      u = w / 2 - b,
      v = h / 2 - b,
      y = y0 + h / 2,
      at = (u, v, z) => (onX ? [z, v, u] : [u, v, z])
    for (const [a, e] of [
      [u - r, v],
      [u, v - r],
    ])
      m.box(...at(c, y, d), onX ? t : 2 * a, 2 * e, onX ? 2 * a : t, col, k)
    for (const sx of [-1, 1])
      for (const sy of [-1, 1]) m.cyl(...at(c + sx * (u - r), y + sy * (v - r), d), r, t, col, k, r, 24, onX ? 0 : half, onX ? half : 0)
  }
}
// The shoe nook (owners): a white plinth wall to wall behind the bench, and on it a wardrobe up to the soffit,
// eight shoe-height shelves full of pairs. Its doors open 8 in above the bench cushion, so they swing clear.
function shoes(m, io) {
  const l = 127.1,
    r = 172.7,
    w = r - l,
    front = 571.4,
    back = 585.3,
    d = back - front,
    zc = (front + back) / 2,
    y0 = 28,
    y1 = 95.9,
    pitch = (y1 - y0 - 1.5) / 8
  m.box((l + r) / 2, y0 / 2, zc - 0.375, w, y0, d + 0.75, trim, 0, 0.2)
  for (const x of [l + 0.375, r - 0.375]) m.box(x, (y0 + y1) / 2, zc, 0.75, y1 - y0, d, trim)
  for (const y of [y0 + 0.375, y1 - 0.375]) m.box((l + r) / 2, y, zc, w, 0.75, d, trim)
  m.box((l + r) / 2, (y0 + y1) / 2, back - 0.2, w, y1 - y0, 0.4, shade(trim, 0.9))
  for (let k = 0; k < 8; k++) {
    const floor = y0 + 0.75 + k * pitch
    if (k) m.box((l + r) / 2, floor - 0.3, zc + 0.3, w - 1.5, 0.6, d - 0.6, trim)
    for (let i = 0; i < 5; i++) {
      // Sneakers, runners, loafers, ankle boots and flats, the pairs mixed shelf to shelf.
      const [upper, sole, h, boot] = [
        [0xf2f0ea, 0xf7f6f2, 4],
        [[0x2f3b4c, 0x8a3b32, 0x4f6d8c, 0x6d7b5a][(i + k) % 4], 0xf2f0ea, 4.2],
        [0x6b4128, 0x2a221c, 3],
        [0xa8743f, 0x3a2d22, 4, true],
        [0x1f1f22, 0x1f1f22, 2.6],
      ][(i + 2 * k) % 5]
      const cx = l + 0.75 + ((w - 1.5) * (i + 0.5)) / 5
      for (const s of [-1, 1]) {
        const x = cx + s * 2.05,
          z = front + 1.4 + 5.25
        m.box(x, floor + 0.45, z, 3.6, 0.9, 10.5, sole, 0, 0.4)
        m.box(x, floor + h / 2 + 0.5, z + 1.2, 3.4, h - 0.6, 8, upper, CLOTH, 1.2)
        m.oval(x, floor + 0.9, z - 3.6, 1.7, 1.5, 2.2, upper, CLOTH)
        if (boot) m.box(x, floor + 4.4, z + 3.2, 3.3, 3.6, 4, upper, CLOTH, 1)
      }
    }
  }
  for (const s of [1, -1]) {
    const hinge = s > 0 ? l : r
    io.active(
      [hinge, 0, front - 0.75],
      (b) => {
        b.box((s * w) / 4, (y0 + y1) / 2, 0.375, w / 2 - 0.12, y1 - y0 - 0.1, 0.75, trim, 0, 0.12)
        b.box(s * (w / 2 - 1.6), y0 + 12, -0.55, 0.5, 14, 0.5, steel, METAL, 0.15)
        for (const y of [y0 + 6, y0 + 18]) b.box(s * (w / 2 - 1.6), y, -0.15, 0.4, 0.4, 0.5, steel, METAL)
      },
      (e, o) => (o.rotation.y = s * 1.6 * e),
    )
  }
}
function utilities(m, io) {
  // Stacked front loaders and the louvered door folded open beside them.
  for (const y of [20, 59]) {
    m.box(235.5, y, 569.4, 28.6, 38.8, 31.1, trim, 0, 0.8)
    m.box(235.5, y + 15, 553.5, 28, 6, 0.84, 0xe3e1da, 0, 0.36)
    m.cyl(235.5, y + 15, 552.7, 1.96, 1.26, black, METAL, 1.9, 22, half)
    // Each round door swings open on its left hinge onto the drum: a grey gasket round a dark hollow, matte and
    // stood just proud of the front (flush, it flickered against the cabinet face).
    for (const [r, c, z] of [
      [10.5, 0x9a9c9b, 553.7],
      [9.3, 0x3c3e3f, 553.6],
      [6.4, 0x232526, 553.5],
    ])
      m.cyl(235.5, y - 1.9, z, r, 0.2, c, 0, r, 36, half)
    io.active(
      [222.9, y - 1.9, 553.5],
      (b) => {
        for (const [i, r, c] of [
          [0, 12.6, steel],
          [1, 12, black],
          [2, 10, 0x414443],
          [3, 8, 0x1a1c1d],
        ])
          b.cyl(12.6, 0, -i * 0.38, r, 0.75, c, i === 0 ? METAL : SCREEN, r, 36, half)
      },
      (e, o) => (o.rotation.y = 1.6 * e),
    )
  }
  function shelf(x, z, w, rot, slots = false) {
    m.at(x, 0, z, rot, () => {
      m.box(0, 82, 6, w, 1, 12, trim)
      if (slots) {
        // Cubbies with folded clothes.
        for (let x of [-9, 9]) m.box(x, 41, 6, 0.86, 82, 12, trim)
        for (let y = 3; y <= 80; y += 13) m.box(0, y, 6, 18, 0.82, 12, trim)
        for (let y = 3; y < 80; y += 13) m.box(0, y + 2.4, 6.5, 13, 3.8, 10, clothes[(y / 13) | 0], 3, 0.5)
        return
      }
      // Two rods, each under a shelf and held in a flange at both ends, full of hung clothes.
      m.box(0, 43, 6, w, 1, 12, trim)
      for (const [y, long] of [
        [39.5, 24],
        [78.5, 29],
      ]) {
        m.rod([-w / 2, y, 7], [w / 2, y, 7], 0.55, steel, METAL)
        for (const s of [-1, 1]) m.cyl(s * (w / 2 - 0.2), y, 7, 1.1, 0.4, steel, METAL, 1.1, 16, 0, half)
        for (let i = 0, gx = -w / 2 + 3; gx < w / 2 - 3; i++, gx += 1.9 + (i % 5 === 4 ? 1.2 : 0)) {
          m.rod([gx, y + 1.1, 7], [gx, y - 0.9, 7], 0.08, steel, METAL)
          m.rod([gx, y - 1.2, 0.8], [gx, y - 1.2, 13.2], 0.14, 0x7a5a3a)
          m.box(gx, y - 1.4 - (long - (i % 3) * 3) / 2, 7, 1.7, long - (i % 3) * 3, 14, clothes[(i * 5) % clothes.length], 3, 0.8)
        }
      }
    })
  }
  shelf(114, 259, 80, 0, true)
  shelf(114, 325, 80, Math.PI)
  shelf(73, 292, 42, half)
  shelf(259, 549, 71, half, true)
  shelf(289, 585, 37, Math.PI)
  shelf(195, 585, 34, Math.PI)
  shelf(294, 427, 38, -half, true)
}
function ceiling(m, p) {
  for (const r of p.floors) m.rect(r, H, H + 3, paint)
  for (const r of soffits) m.rect(r, r[4], H, paint)
  for (const [x, z, h, r] of [
    [148, 155, H, 7],
    [377, 512, H, 7],
    [115, 291, 96, 5],
    [157, 528, 96, 2.5],
    [231, 480, 96, 2.5],
    [231, 394, 96, 2.5],
    [123, 365, 96, 2.5],
    [129, 458, 96, 2.5],
    [353, 395, 96, 2.4],
    [410, 395, 96, 2.4],
    [358, 361, 96, 2.4],
    [409, 361, 96, 2.4],
  ]) {
    m.cyl(x, h - 0.52, z, r, 0.92, 0xc5c1b7, METAL)
    m.cyl(x, h - 1.06, z, r * 0.85, 0.32, 0xfff9df, EMIT)
  }
  for (const [x, z, h] of [
    [385, 389, 96],
    [231, 421, 96],
    [182, 367, 96],
    [161, 467, 96],
    [262, 313, H],
  ]) {
    m.box(x, h - 0.25, z, 9, 0.48, 13, trim)
    for (let i = 0; i < 14; i++) m.box(x, h - 0.52, z + i * 0.76 - 4.94, 7, 0.13, 0.44, 0x777875)
  }
  for (let x of [231, 356]) {
    const z = x === 231 ? 352.85 : 336.87
    m.box(x, 102, z, 16, 6, 0.42, trim)
    for (let i = 0; i < 8; i++) m.box(x, 100 + i * 0.56, z - 0.23, 14, 0.33, 0.14, 0x6e6c66)
  }
}
export function architecture(f) {
  const p = __MODEL__
  const base = new Batch(),
    wall = new Batch(),
    cut = new Batch(),
    top = new Batch(),
    glass = new Batch(),
    high = new Batch(),
    mirrors = [new Batch(), new Batch(), new Batch()]
  const scene = new T.Group(),
    closed = new T.Group()
  for (const r of p.floors) base.rect(r, -6, 0, 0xffffff, OAK)
  for (const r of baths) base.rect(r, 0, 0.13, 0xdad4c8, TILE)
  base.rect(balcony, -5, 0, 0xb9b7b2, STONE)
  top.rect(balcony, H - 2, H, 0x7f807b)
  wall.rect([207.8, 126.7, 209.5, 176.5], 0, H, 0xc1b6a5, WOOD)
  glass.box(268, 22, 127, 120, 44, 0.5, 0x90bbca, GLASS)
  base.box(268, 44, 127, 121, 1.3, 1.75, frame)
  base.box(268, 1, 127, 121, 2, 1.75, frame)
  for (const r of p.walls) {
    wall.rect(r, 0, H, paint)
    wall.rect([r[0] - 0.36, r[1] - 0.36, r[2] + 0.36, r[3] + 0.36], 0, 3.65, trim)
    cut.rect(r, 0, 30, paint)
    cut.rect(r, 30, 30.55, 0x99938a)
  }
  for (const [i, r] of p.doors.entries()) {
    wall.rect(r, DOOR, H, paint)
    local(wall, r, (m, w) => {
      casing(m, w)
      if (i === 9) panel(m, w - 2, 0x997e62, 1)
    })
    if (i === 9) cut.rect(r, 0, 30, 0x997e62, WOOD)
  }
  for (const [i, r] of [...p.windows, p.slider].entries()) {
    wall.rect(r, 101, H, paint)
    local(wall, r, (m, w) =>
      glazing(m, w, i === p.windows.length, i === 5 ? -2 : i === 4 || r[0] < 441 ? 1 : -1),
    )

    local(cut, r, (m, w) => {
      m.box(0, 1, 0, w, 2, 4.9, frame)
      for (const a of [-1, 1]) m.box(a * (w / 2 - 0.65), 15, 0, 1.3, 30, 4.75, frame)
      if (w > 57) m.box(-w * 0.16, 14, 0, 1.8, 28, 3, frame)
    })
  }
  ceiling(top, p)
  // Tappable fixtures: drawn about a pivot; apply(e, pivot) poses them from shut/off (0) to open/on (1).
  const extras = [],
    effects = []
  const io = {
    active([x, y, z, a = 0], draw, apply, { clear, light } = {}) {
      const b = new Batch()
      draw(b)
      const pivot = new T.Group(),
        mesh = b.mesh(clear ? f.glass : f.solid)
      pivot.position.set(x, y, z)
      pivot.rotation.y = a
      pivot.add(mesh)
      extras.push({ pivot, mesh, apply: (e) => apply(e, pivot), t: 0, target: 0, light })
    },
    effect(draw, clear) {
      const b = new Batch()
      draw(b)
      const mesh = b.mesh(clear ? f.glass : f.solid)
      mesh.visible = false
      effects.push(mesh)
      return mesh
    },
  }
  kitchen(base, high, p, io)
  bathrooms(base, glass, mirrors, io)
  // Full-height mirror in the primary bedroom, centred on the walk between the bed and the closet wall, clear of the baseboard (owners).
  // The same mirror twice, at the same height (owners): rounded corners in an oak bezel, the floor one and a
  // second right of the window.
  mirror(base, mirrors[2], 202.475, 202, 233.6, 4.5, 80, 30, 1)
  mirror(base, mirrors[2], 100.35, 100.95, 171.6, 4.5, 80, 30, 0)
  utilities(base, io)
  shoes(base, io)
  for (const [x, z, a, h, k] of [
    [207.9, 322, half, 45, true],
    [207.9, 249, half],
    [207.9, 218, half],
    [202.69, 321, -half, 45, true],
    [442.5, 211, -half],
    [442.5, 308, -half],
    [442.5, 337, -half],
    [348, 131.79, 0],
    [88, 100, 0],
    [73.1, 165, half],
    [73.1, 235, half],
    [421, 585.3, Math.PI],
    [373, 585.3, Math.PI],
    [322, 451.8, 0],
    [299, 451.8, 0, 45, true],
    [188, 497.1, 0, 45, true],
    [253.6, 457, -half, 45, true],
  ]) {
    io.active([x, h || 14, z, a], (b) => switchplate(b, 0, 0, 0, 0, k), () => {}, { light: true })
  }
  wall.box(208.33, 57, 347, 1, 5, 4.8, trim, 0, 0.4)
  wall.box(208.92, 57, 347, 0.31, 3.7, 3.6, black, SCREEN, 0.15)
  // Swinging leaves: bedrooms open, bathrooms and closets shut by default (owners); tap one in the walk views to swing it.
  // [opening, hinged at its far end, swing side along the wall normal, shut by default]
  const doors = [
    [p.doors[0], 0, 1], // second bedroom
    [p.doors[1], 1, -1, 1], // hall closet
    [p.doors[2], 1, -1, 1], // hall bath
    [p.doors[3], 1, -1, 1], // second bedroom closet
    [p.doors[4], 0, -1, 1], // laundry
    [p.doors[5], 0, -1, 1], // linen closet
    [p.doors[6], 1, 1, 1], // primary bath
    [p.doors[7], 0, -1, 1], // walk-in closet
    [p.doors[8], 1, -1], // primary bedroom: hinged at the south jamb, left as you enter (owners)
    [p.windows[4], 1, -1], // balcony door: swings out, hinged on the daybed side (owners)
  ].map(([rect, far, s, closet], i) => {
    const [l, t, r, b] = rect,
      upright = b - t > r - l,
      w = (upright ? b - t : r - l) - 2,
      [ax, az] = upright ? [0, far ? -1 : 1] : [far ? -1 : 1, 0],
      shut = Math.atan2(-az, ax),
      delta = Math.atan2(
        Math.sin(Math.atan2(upright ? 0 : -s, upright ? s : 0) - shut),
        Math.cos(Math.atan2(upright ? 0 : -s, upright ? s : 0) - shut),
      )
    const leaf = new Batch()
    leaf.at(w / 2, 0, 0, 0, () => {
      if (i < 9) return panel(leaf, w, trim, 1, i === 4)
      // Glass balcony door: frame only, like the windows, with pull bars both sides.
      for (const x of [-1, 1]) leaf.box((x * (w - 1.7)) / 2, 50, 0, 1.7, 100, 2, frame)
      for (const y of [1, 30, 99]) leaf.box(0, y, 0, w, 2, 2, frame)
      for (const z of [-1, 1]) leaf.box(w / 2 - 4, 42, z * 1.6, 0.9, 14, 1.2, frame, 0, 0.28)
    })
    const pivot = new T.Group(),
      mesh = leaf.mesh(f.solid)
    mesh.userData.door = i
    pivot.add(mesh)
    pivot.position.set(
      upright ? (l + r) / 2 : far ? r - 1 : l + 1,
      0,
      upright ? (far ? b - 1 : t + 1) : (t + b) / 2,
    )
    const open = closet ? 0 : 1
    pivot.rotation.y = shut + delta * open
    closed.add(pivot)
    return { pivot, mesh, rect, t: open, target: open, apply: (e) => (pivot.rotation.y = shut + delta * e) }
  })
  for (const d of extras) {
    d.mesh.userData.door = doors.length
    doors.push(d)
  }
  const roof = top.mesh(f.solid)
  closed.add(roof, wall.mesh(f.solid), high.mesh(f.solid))
  const low = cut.mesh(f.solid),
    mirrorMeshes = mirrors.map((m) => m.mesh(f.solid))
  const footprint = document.createElement('canvas')
  footprint.width = footprint.height = 768
  const ctx = footprint.getContext('2d')
  for (const [blur, offset, alpha] of [
    [16, 7, 0.25],
    [4, 3, 0.18],
  ]) {
    const layer = document.createElement('canvas')
    layer.width = layer.height = 768
    const c = layer.getContext('2d')
    c.fillStyle = '#382c20'
    for (const [l, t, r, b] of [...p.floors, balcony])
      c.fillRect(l + 127 + offset, t + 42 + offset, r - l + 1, b - t + 1)
    ctx.filter = 'blur(' + blur + 'px)'
    ctx.globalAlpha = alpha
    ctx.drawImage(layer, 0, 0)
  }
  const shadow = new T.Mesh(
    new T.PlaneGeometry(768, 768),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(footprint), transparent: true, depthWrite: false }),
  )
  shadow.rotation.x = -half
  shadow.position.set(257, -6.2, 342)
  scene.add(shadow)
  scene.add(base.mesh(f.solid), closed, low, glass.mesh(f.glass), ...mirrorMeshes, ...extras.map((d) => d.pivot), ...effects)
  const hovered = f.shader({}, { highlight: { value: 0.4 } })
  return {
    scene,
    roof,
    doors: {
      toggle(i) {
        if (doors[i].light) return 'light'
        doors[i].target = 1 - doors[i].target
      },
      leaves: doors.map((d) => d.mesh),
      light: (i) => !!doors[i].light,
      // Faint tint on the leaf under the mouse (null clears), so doors read as clickable.
      hover(i) {
        doors.forEach((d, j) => (d.mesh.material = j === i ? hovered : f.solid))
      },
      // Advance any swinging leaves; true while one is still moving.
      step(dt) {
        let moving = false
        for (const d of doors) {
          if (d.t === d.target) continue
          d.t = d.target ? Math.min(1, d.t + dt * 1.8) : Math.max(0, d.t - dt * 1.8)
          d.apply(d.t * d.t * (3 - 2 * d.t))
          moving = true
        }
        return moving
      },
      shut: () => doors.filter((d) => d.rect && !d.target).map((d) => d.rect),
    },
    mirrorMeshes,
    view(isPlan, full) {
      const cutaway = isPlan && !full
      low.visible = cutaway
      closed.visible = !cutaway
      roof.visible = !isPlan
      shadow.visible = isPlan
      mirrorMeshes.forEach((m) => (m.visible = !cutaway))
    },
  }
}
