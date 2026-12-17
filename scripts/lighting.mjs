// Feed an offline diffuse-light bake. Glazing is open to the sky, diffusing
// screens and light trim are omitted. Each line describes a box and its albedo.
import { plan as p } from './measure.mjs'
import { solids, soffits, H, DOOR, balcony } from '../src/studio/structure.js'
function box([l, t, r, b], base, top, albedo) {
  console.log(l, base, t, r, top, b, albedo)
}
for (const r of p.walls) box(r, 0, H, 0.8)
for (const r of p.doors) box(r, DOOR, H, 0.8)
for (const r of p.windows) box(r, 101, H, 0.8)
for (const r of [...p.floors, balcony]) {
  box(r, -6, 0, 0.38)
  box(r, H, H + 5, 0.82)
}
for (const r of soffits) box(r, r[4], H, 0.8)
for (const r of solids(p).slice(p.walls.length + p.windows.length + 3)) {
  box(r, 0, r[4] === 77 ? 18 : r[4] === 78 ? 2 : r[4], r[4] === 36 ? 0.23 : 0.65)
}
box([299, 431, 442.6, 446.7], 64, 96, 0.65)
box([207.8, 126.7, 209, 176.5], 0, 108, 0.7)
