import test from 'node:test'
import assert from 'node:assert/strict'
import { plan, sizes } from '../measure.mjs'
globalThis.__MODEL__ = plan
globalThis.__SIZES__ = sizes
const { styles, fresh, rooms, catalog } = await import('../../src/studio/catalog.js')
const { space, issue, placeNear, footprint } = await import('../../src/studio/space.js')
const entry = { x: 157, z: 524 }
const portals = [
  [265, 480],
  [268, 426],
  [182, 471],
  [292, 546],
  [234, 535],
  [195, 560],
  [177, 346],
  [137, 296],
  [180, 292],
  [314, 160],
]
test('floor, wall cuts and measured footprints', () => {
  assert.deepEqual(plan.slider, [207.8, 176.5, 326.7, 181.4])
  assert.equal(plan.windows.length, 7)
  assert.equal(plan.doors.length, 10)
  for (const [l, t, r, b] of [...plan.windows, ...plan.doors, plan.slider]) {
    const x = (l + r) / 2,
      z = (t + b) / 2
    assert.ok(!plan.walls.some(([a, c, d, e]) => x > a && x < d && z > c && z < e))
  }
  assert.equal(plan.fixtures.length, 5)
  assert.deepEqual(plan.fixtures[2], [330, 348.5, 442.6, 375])
  assert.deepEqual(sizes.bed, [79, 80, 12])
  assert.equal(catalog.andes.w, 77)
  assert.equal(catalog.desk.d, 21.25)
  assert.equal(footprint({ id: 'koala', x: 0, z: 0, a: 0 })[1].w, 35.5 / 2)
})
test('collision against exterior, closed entry, windows and the tub', () => {
  const n = space([])
  for (const [x, z] of [
    [124, 522],
    [445, 244],
    [85, 355],
    [350, 360],
    [415, 429],
    [205, 215],
    [5, 20],
    [267, 179],
    [262, 127],
  ]) {
    assert.ok(!n.free(x, z), x + ',' + z)
  }
  const p = { x: 174, z: 522 }
  n.move(p, -200, 0)
  assert.ok(p.x >= 136 && p.x < 137, 'cannot tunnel through the front door')
  const q = { x: 229, z: 485 }
  n.move(q, 60, -138)
  assert.ok(n.free(q.x, q.z))
})
test('new items cannot land in walls, door swings, fixtures or other items', () => {
  const { items } = fresh(0)
  for (const [x, z] of [
    [205, 301],
    [300, 179],
    [410, 357],
    [313, 236],
    [12, 34],
  ]) {
    assert.ok(issue({ id: 'night', x, z, a: 45 }, items))
  }
  const q = placeNear({ id: 'plant', x: 245, z: 350, a: 0 }, items)
  assert.equal(issue(q, items), '')
})
for (const [i, name] of styles.entries()) {
  const { items } = fresh(i)
  test(name + ' • clear placement', () => {
    for (const [j, item] of items.entries()) assert.equal(issue(item, items, j), '', item.id)
  })
  test(name + ' • traverse all room joins and alcoves from the entry', () => {
    const n = space(items)
    for (const [x, z] of [...portals, ...rooms.map((r) => r.point)]) {
      const p = { ...entry }
      assert.ok(n.free(x, z), 'blocked destination ' + x + ',' + z)
      const path = n.path(p, { x, z })
      assert.ok(path.length, 'no path ' + x + ',' + z)
      for (const q of path) {
        assert.ok(n.clear(p, q))
        n.move(p, q.x - p.x, q.z - p.z)
        assert.ok(Math.hypot(q.x - p.x, q.z - p.z) < 0.25, JSON.stringify({ p, q }))
      }
    }
  })
}
