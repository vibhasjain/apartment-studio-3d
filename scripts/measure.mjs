// Inch coordinates. The PDF redraw has shared walls (often described twice) and
// cutouts in polygon paths. Make a disjoint union, then cut the portals once.
import { readFileSync } from 'node:fs'
const read = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url)))
const p = read('plan.json')
const bbox = (pts) => {
  const x = pts.map((a) => a[0]),
    z = pts.map((a) => a[1])
  return [Math.min(...x), Math.min(...z), Math.max(...x), Math.max(...z)]
}
const unique = (xs) => [...new Set(xs)].sort((a, b) => a - b)
const inside = ([l, t, r, b], x, z) => x >= l && x <= r && z >= t && z <= b
export function subdivide(solids, holes) {
  const all = [...solids, ...holes]
  const xs = unique(all.flatMap((r) => [r[0], r[2]])),
    zs = unique(all.flatMap((r) => [r[1], r[3]]))
  const output = []
  for (let j = 1; j < zs.length; j++) {
    const t = zs[j - 1],
      b = zs[j],
      z = (t + b) / 2
    let start = null
    for (let i = 1; i <= xs.length; i++) {
      const l = xs[i - 1],
        r = xs[i],
        x = (l + r) / 2
      if (solids.some((a) => inside(a, x, z)) && !holes.some((a) => inside(a, x, z))) start ??= l
      else if (start != null) {
        const prev = output.find((a) => a[0] === start && a[2] === l && a[3] === t)
        if (prev) prev[3] = b
        else output.push([start, t, l, b])
        start = null
      }
    }
  }
  return output
}
// This cutout is part of the wall path, not listed a second time in windows.
const slider = bbox(p.walls[14].slice(8))
const doors = p.openings,
  windows = p.windows
const walls = subdivide(
  p.walls.map((w) => bbox(w.slice(0, 8))),
  [...doors, ...windows, slider],
)
// Exterior outline follows the outside mitres including both recesses.
const floors = subdivide(
  [
    [68.1, 95, 207.8, 414.6],
    [81.2, 409.7, 207.8, 497],
    [122.1, 492, 258.7, 590.4],
    [202.8, 176.5, 447.6, 451.7],
    [202.8, 451.7, 258.7, 497],
    [329.1, 126.7, 447.6, 181.4],
    [373.6, 100.1, 447.6, 131.7],
    [253.7, 446.7, 408.6, 590.4],
    [403.6, 467.1, 447.6, 590.4],
  ],
  [],
)
export const plan = { walls, floors, windows, doors, slider, fixtures: p.fixtures.map((f) => f.rect) }
// Only product sizes, no planner rows, IDs, statuses or initial positions in the bundle.
const list = read('furniture.json')
const inventory = {
  andes: 'Andes sofa',
  daybed: 'Kaliko rattan',
  dresser: 'Akina 6',
  bed: 'Sadie platform',
  books: 'IKEA BILLY',
  desk: 'Desk',
  tv: 'Amelia low',
  penn: 'West Elm Penn',
  chair: 'Canteen Utility',
  shoe: 'IKEA BISSA',
  bench: 'Upholstered bamboo',
  side: 'Mae Bean',
  table: 'Dining table',
  night: 'Round bedside',
  coffee: 'Coffee table',
  tiffany: 'Tiffany Extendable',
  koala: 'Koala Wanda',
  mattress: 'Casper king',
}
export const sizes = Object.fromEntries(
  Object.entries(inventory).map(([id, name]) => {
    const { w, d, h } = list.find((o) => o.name.startsWith(name))
    return [id, [w, d, h]]
  }),
)
