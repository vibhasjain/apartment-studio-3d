import { solids, balcony } from './structure.js'
import { catalog, roomAt } from './catalog.js'

const rad = Math.PI / 180
export const RADIUS = 9.3
export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
function box(x, z, w, d, h, a = 0) {
  const c = Math.cos(a * rad),
    s = Math.sin(a * rad)
  return {
    x,
    z,
    w: w / 2,
    d: d / 2,
    h,
    c,
    s,
    spanX: (Math.abs(c * w) + Math.abs(s * d)) / 2,
    spanZ: (Math.abs(s * w) + Math.abs(c * d)) / 2,
  }
}
const rect = ([l, t, r, b, h]) => box((l + r) / 2, (t + b) / 2, r - l, b - t, h)
const fixed = solids(__MODEL__).map(rect)
const decks = [...__MODEL__.floors, balcony]
const doorways = [...__MODEL__.doors, __MODEL__.windows[4]].map(([l, t, r, b]) =>
  b - t > r - l ? rect([l - 13, t, r + 13, b, 90]) : rect([l, t - 13, r, b + 13, 90]),
)
export function footprint(item) {
  const { id, x, z, a } = item
  const { w, d, h } = catalog[id]
  if (id === 'koala') {
    const c = Math.cos(a * rad),
      s = Math.sin(a * rad)
    const lateral = ((item.flip ? -1 : 1) * (w - 35.5)) / 2
    return [
      box(x - s * 15, z - c * 15, w, 39, h, a),
      box(x + c * lateral + s * 19.5, z - s * lateral + c * 19.5, 35.5, 30, h, a),
    ]
  }
  return [box(x, z, w, d, id === 'bed' ? 23 : id === 'tv' ? 56 : h, a)]
}
export function corners(b) {
  return [
    [1, 1],
    [1, -1],
    [-1, -1],
    [-1, 1],
  ].map(([a, k]) => ({ x: b.x + a * b.w * b.c + k * b.d * b.s, z: b.z - a * b.w * b.s + k * b.d * b.c }))
}
function separated(a, b, x, z) {
  return (
    Math.abs(x * a.c - z * a.s) >=
    a.w + Math.abs(a.c * b.c + a.s * b.s) * b.w + Math.abs(a.c * b.s - a.s * b.c) * b.d - 0.001
  )
}
function intersect(a, b) {
  const x = b.x - a.x,
    z = b.z - a.z
  const axis = (u, v) =>
    Math.abs(x * u.s + z * u.c) >=
    u.d + Math.abs(u.c * v.s - u.s * v.c) * v.w + Math.abs(u.c * v.c + u.s * v.s) * v.d - 0.001
  return !separated(a, b, x, z) && !separated(b, a, x, z) && !axis(a, b) && !axis(b, a)
}
const onDeck = (x, z) => decks.some(([l, t, r, b]) => x >= l && x <= r && z >= t && z <= b)
export function issue(item, items, skip = -1) {
  for (const b of footprint(item)) {
    if (!corners(b).every((p) => onDeck(p.x, p.z)) || fixed.some((o) => intersect(b, o)))
      return 'Wall or fixture'
    if (b.h > 1 && doorways.some((o) => intersect(b, o))) return 'Keep the doorway clear'
    for (let i = 0; i < items.length; i++) {
      if (i === skip) continue
      const other = items[i]
      if (catalog[other.id].h < 1 !== b.h < 1) continue
      // A chair tucks under a table.
      const pair = [item.id, other.id]
      if (pair.includes('chair') && pair.some((id) => catalog[id].group === 'Tables')) continue
      if (footprint(other).some((o) => intersect(b, o))) return catalog[other.id].name
    }
  }
  return ''
}
export function placeNear(item, items, skip = -1, limit = 108, zone = null) {
  for (let r = 0; r <= limit; r += 3) {
    const samples = Math.ceil(Math.max(1, r * 1.65))
    for (let n = 0; n < samples; n++) {
      const a = (n * Math.PI * 2) / samples
      const test = {
        ...item,
        x: Math.round(item.x + Math.cos(a) * r),
        z: Math.round(item.z + Math.sin(a) * r),
      }
      if ((zone == null || zone === roomAt(test.x, test.z)) && !issue(test, items, skip)) return test
    }
  }
}
function collision(o, x, z, r, resolve) {
  const a = x - o.x,
    b = z - o.z
  if (Math.abs(a) >= o.spanX + r || Math.abs(b) >= o.spanZ + r) return false
  const u = a * o.c - b * o.s,
    v = a * o.s + b * o.c
  const dx = u - clamp(u, -o.w, o.w),
    dz = v - clamp(v, -o.d, o.d)
  const d2 = dx * dx + dz * dz
  if (d2 >= r * r - 0.00001) return false
  if (resolve && d2 > 0.000001) {
    const f = r / Math.sqrt(d2) - 1
    resolve.x += (dx * o.c + dz * o.s) * f
    resolve.z += (dz * o.c - dx * o.s) * f
  }
  return true
}
export function space(items, shut = []) {
  const pieces = items.flatMap(footprint).filter((b) => b.h > 1)
  const all = [...fixed, ...shut.map((r) => rect([...r, 92])), ...pieces]
  // Broad phase buckets keep movement, route finding and swept cameras cheap.
  const bins = new Map()
  const key = (x, z) => (x >> 5) * 64 + (z >> 5)
  for (const o of all) {
    for (let i = (o.x - o.spanX - 12) >> 5; i <= (o.x + o.spanX + 12) >> 5; i++)
      for (let j = (o.z - o.spanZ - 12) >> 5; j <= (o.z + o.spanZ + 12) >> 5; j++) {
        const k = i * 64 + j
        if (!bins.has(k)) bins.set(k, [])
        bins.get(k).push(o)
      }
  }
  function free(x, z, r = RADIUS, y = 0) {
    if (!onDeck(x, z)) return false
    for (const o of bins.get(key(x, z)) || []) if (o.h >= y && collision(o, x, z, r)) return false
    return true
  }
  function nearest(x, z, r = RADIUS) {
    if (free(x, z, r)) return { x, z }
    for (let i = 1; i < 170; i += 1.5)
      for (let j = 0; j < i * 3; j++) {
        const a = (j * 2 * Math.PI) / (i * 3),
          u = x + i * Math.cos(a),
          v = z + i * Math.sin(a)
        if (free(u, v, r)) return { x: u, z: v }
      }
    return { x: 231, z: 474 }
  }
  function move(p, dx, dz) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 3))
    for (let i = 0; i < n; i++) {
      const q = { x: p.x + dx / n, z: p.z + dz / n }
      for (let j = 0; j < 3; j++) {
        let hit = false
        for (const o of bins.get(key(q.x, q.z)) || []) if (collision(o, q.x, q.z, RADIUS, q)) hit = true
        if (!hit) break
      }
      if (free(q.x, q.z, RADIUS - 0.001)) {
        p.x = q.x
        p.z = q.z
      }
    }
  }
  function clear(a, b) {
    const n = Math.ceil(dist(a, b) / 1.7)
    for (let j = 1; j < n; j++)
      if (!free(a.x + ((b.x - a.x) * j) / n, a.z + ((b.z - a.z) * j) / n)) return false
    return true
  }
  // Breadth-first search of the measured floor, then remove bends with a
  // continuous clearance check. The eye and follow views share this exact path.
  const W = 160,
    step = 3,
    index = (x, z) => Math.round(x / step) + W * Math.round(z / step)
  const point = (i) => ({ x: (i % W) * step, z: Math.floor(i / W) * step })
  let walkable
  function path(a, b) {
    if (!free(b.x, b.z)) return []
    if (clear(a, b)) return [b]
    if (!walkable) {
      walkable = new Uint8Array(W * 202)
      for (let i = 0; i < walkable.length; i++) {
        const p = point(i)
        walkable[i] = +free(p.x, p.z)
      }
    }
    const prev = new Int32Array(walkable.length),
      queue = new Int32Array(walkable.length)
    let end = 0,
      goal = 0
    const start = index(a.x, a.z)
    for (let i = -2; i <= 2; i++)
      for (let j = -2; j <= 2; j++) {
        const next = start + i + j * W
        if (walkable[next] && clear(a, point(next))) {
          queue[end++] = next
          prev[next] = -1
        }
      }
    for (let k = 0; k < end; k++) {
      const q = queue[k]
      if (dist(point(q), b) < 6 && clear(point(q), b)) {
        goal = q
        break
      }
      for (const off of [-1, 1, W, -W]) {
        const next = q + off
        if (walkable[next] && !prev[next]) {
          queue[end++] = next
          prev[next] = q
        }
      }
    }
    if (!goal) return []
    const route = [b]
    for (let i = goal; i > 0; i = prev[i]) route.push(point(i))
    let from = a
    const result = []
    for (let i = route.length - 1; i >= 0; ) {
      let j = 0
      while (j < i && !clear(from, route[j])) j++
      result.push(route[j])
      from = route[j]
      i = j - 1
    }
    return result
  }
  return { free, nearest, move, path, clear }
}
