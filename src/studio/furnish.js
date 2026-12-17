import * as T from 'three'
import {
  Batch,
  V,
  WOOD,
  GRAIN,
  CLOTH,
  STONE,
  METAL,
  EMIT,
  VELVET,
  WEAVE,
  LEAF,
  SCREEN,
  brass,
  steel,
  white,
  black,
  shade,
  rad,
  random,
} from './mesh.js'
import { catalog, palettes, walls } from './catalog.js'
import { drawDesk, drawPrints, screenArt, screenCount } from './prints.js'
import { footprint } from './space.js'
const tau = 2 * Math.PI
const bone = 0xefe6d7
// Wanda's fabric, a softer suede-like sage green in every palette; the Penn wears it too (owners).
const sage = 0x606a4b

function legs(m, w, d, h, c, r = 1, splay = 1, k = WOOD) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const x = w / 2 - r - 1.3,
        z = d / 2 - r - 1.3
      m.rod([(x + splay) * i, 0.1, (z + splay) * j], [x * i, h, z * j], r * 0.72, c, k, r)
    }
}
function cushion(m, x, y, z, w, h, d, c, lean = 0, a = 0, tilt = 0, pattern = false) {
  m.box(
    x,
    y,
    z,
    w,
    h,
    d,
    c,
    pattern ? WEAVE : CLOTH,
    Math.min(2.6, d * 0.44, h * 0.43),
    a,
    lean,
    tilt,
    (p, n) => {
      const side = h > d ? 'z' : 'y',
        v = side === 'z' ? p.y / h : p.z / d
      const u = p.x / w
      const puff = 1 - Math.min(1, 4 * u * u + 4 * v * v)
      p[side] += n[side] * puff * 0.94
      n.x += u * 0.14
      n[side === 'z' ? 'y' : 'z'] += v * 0.19
      p.y += Math.sin(u * 10) * 0.08
      n.normalize()
    },
  )
}
function pillow(m, x, y, z, w, c, tilt, a = 0) {
  cushion(m, x, y, z, w, w * 0.94, w * 0.39, c, -0.28, a, tilt, c === bone)
}
// Drape a woven throw over the arm. The profile rounds the upholstery at
// both corners. Edge waves, folds and a fringe are geometry, not a decal.
function throwOverArm(m, x, z, p) {
  const profile = new T.CatmullRomCurve3([
    V(-12, 19.85, 0),
    V(-7, 19.84, 0),
    V(-5.4, 21, 0),
    V(-4.8, 24.8, 0),
    V(-3.6, 25.94, 0),
    V(-0.7, 25.92, 0),
    V(0.7, 24.9, 0),
    V(0.96, 21, 0),
    V(1.3, 14, 0),
    V(1.4, 9, 0),
  ])
  function point(u, v) {
    const q = profile.getPointAt(v)
    const loose = Math.sin(16 * u + v * 3) * 0.44 + 0.26 * Math.sin(32 * u - v * 3)
    q.z = z + (u - 0.5) * 14 + Math.cos(5 * v) * 0.79
    q.x += x + 0.27 + loose * Math.min(1, 2 * v)
    q.y += 0.21 + loose * 0.61 + Math.sin(u * 7) * v * v
    return q
  }
  const cloth = new T.PlaneGeometry(1, 1, 24, 30)
  const { position, uv } = cloth.attributes
  for (let i = 0; i < position.count; i++) {
    const q = point(uv.getX(i), uv.getY(i))
    position.setXYZ(i, q.x, q.y, q.z)
  }
  const c = p === palettes[2] ? p.accent : p.base
  cloth.computeVertexNormals()
  m.add(cloth, new T.Matrix4(), c, CLOTH)
  for (let i = 0; i < 32; i++) {
    const q = point(i / 31, 1)
    m.rod(q.toArray(), [q.x + 0.04, q.y - 1.6 - Math.sin(i * 4) * 0.33, q.z + 0.14], 0.1, c, CLOTH, 0.06, 5)
  }
  for (const v of [0.878, 0.897, 0.948]) {
    const points = Array.from({ length: 19 }, (_, i) => point(i / 18, v).toArray())
    m.tube(points, 0.087, p.ink, CLOTH)
  }
}
function sofa(m, o, p) {
  const { w, d, h, id } = catalog[o.id]
  const arm = id === 'tiffany' ? 6 : 4.7,
    back = -d / 2,
    wanda = id === 'koala' || id === 'wanda',
    upholstery = wanda ? sage : p.sofa
  const depth = wanda ? 39 : d,
    center = back + depth / 2
  const n = id === 'tiffany' ? 3 : 2,
    seat = (w - 2 * arm) / n
  m.at(0, 0, center, 0, () => legs(m, w - 2, depth - 1, 6, shade(p.wood, 0.63), 1.6, 0))
  m.box(0, 9, center, w - 0.5, 8.6, depth - 0.6, shade(upholstery, 0.9), CLOTH, 1.6)
  m.box(0, 17, back + 4, w - 0.4, 23, 7.8, upholstery, CLOTH, 1.3)
  for (const s of [-1, 1]) {
    m.box(s * (w - arm) * 0.5, 15, center, arm, 20.5, depth - 0.4, upholstery, CLOTH, 1.4)
    m.box(s * (w - arm) * 0.5, 23.8, center, arm + 0.05, 2.9, depth - 0.26, upholstery, CLOTH, 1.2)
  }
  for (let j = 0; j < n; j++) {
    const chaise = id === 'koala' && j === (o.flip ? 0 : 1),
      extra = chaise ? 30 : 0
    const x = seat * (j - (n - 1) * 0.5)
    if (chaise) {
      const footX = ((o.flip ? -1 : 1) * (w - 35.5)) / 2
      m.box(footX, 8.9, back + depth + 14.7, 35.5, 8.6, 30, upholstery, CLOTH, 1.1)
      m.at(footX, 0, back + depth + 15, 0, () => legs(m, 32, 30, 5, p.ink))
      cushion(m, footX, 15.55, back + depth + extra / 2, 35.4, 5.6, extra - 0.18, upholstery)
    }
    cushion(m, x, 15.55, center + 4, seat - 0.23, 5.6, depth - 8 - 0.4, upholstery)
    cushion(m, x, 17.5 + (h - 17.5) / 2, back + 11, seat - 0.16, h - 17.4, 9, upholstery, -0.16)
  }
  // No throw over Wanda's arm (owners); cushions on the plain sofa only, the sectional turns into a bed.
  if (id !== 'tiffany' && !wanda) throwOverArm(m, w / 2, back + 29, p)
  if (id !== 'koala') throws(m, w, back, p)
}
function throws(m, w, back, p) {
  pillow(m, 14 - w / 2, 24.9, back + 19, 15, p.accent, 0.16, 0.28)
  pillow(m, w / 2 - 15, 25.2, back + 19, 16, p.second, -0.22, -0.31)
  pillow(m, w / 2 - 25, 23, back + 23, 12, bone, 0.28, -0.15)
}
// Koala Wanda's modes (owners): tap to go sofa → daybed (the seat platform slides 30 in out to meet the chaise,
// one flat 99 × 69 rectangle) → bed (queen topper, sheets, duvet and pillows laid on) → sofa.
export const wanda = { slide: 30, seat: 18.4 }
// A cloth from x = a (turned-down edge) to the foot at x = b (tucked against the arm), draped over the
// front edge at z = z1, with a soft puff on top and folds where it hangs.
function duvet(m, s, a, b, z0, z1, top, c) {
  const R = 1.4,
    fall = (o) => (o < (R * Math.PI) / 2 ? [R * Math.sin(o / R), R * (1 - Math.cos(o / R))] : [R, R + o - (R * Math.PI) / 2]),
    cloth = new T.PlaneGeometry(1, 1, 40, 30),
    { position, uv } = cloth.attributes
  for (let i = 0; i < position.count; i++) {
    const X = a + uv.getX(i) * (b - a),
      Z = z0 + 0.3 + (1 - uv.getY(i)) * (z1 + 7 - z0),
      [fx, dx] = fall(Math.max(0, X - b)),
      [fz, dz] = fall(Math.max(0, Z - z1)),
      hang = Math.min(1, Math.max(dx, dz) / 6),
      puff = Math.sin((Math.PI * Math.min(X, b) - a * Math.PI) / (b - a)) ** 0.6 * Math.sin((Math.PI * (Math.min(Z, z1) - z0)) / (z1 - z0)) ** 0.6
    position.setXYZ(
      i,
      s * (Math.min(X, b) + fx + 0.35 * Math.sin(Z * 0.7) * hang),
      top + 0.9 + 1.7 * puff + 0.12 * Math.sin(X * 0.45 + Z * 0.3) - Math.max(dx, dz),
      Math.min(Z, z1) + fz + 0.35 * Math.sin(X * 0.6) * hang,
    )
  }
  if (s < 0) cloth.index.array.reverse()
  cloth.computeVertexNormals()
  m.add(cloth, new T.Matrix4(), c, CLOTH)
}
function wandaParts(o, p) {
  const { w, d } = catalog.koala,
    up = sage,
    s = o.flip ? -1 : 1,
    back = -d / 2,
    front = back + 39,
    cx = (-s * 35.5) / 2,
    pull = new Batch(),
    topper = new Batch(),
    extra = new Batch()
  // Hidden inside the base and under the seat cushions until it slides out.
  pull.box(cx, 9, front - 15.5, 63.3, 8.6, 30, shade(up, 0.9), CLOTH, 1.1)
  cushion(pull, cx, 15.4, front - 15.5, 63.2, 5.4, 29.8, up)
  // Built from the seat top up; it settles onto the daybed in bed mode.
  const cz = (back + 15.5 + d / 2 + 0.4) / 2,
    deep = d / 2 + 0.4 - back - 15.5
  // Made up like a guest bed (owners): Koala's topper fills the whole platform between the arms, back
  // cushions to front edge, and the sand fitted sheet wraps down over it and the cushions' edges to the base,
  // so no green shows. Clay linen duvet draped over the front, sand reverse turned down; pillows at the
  // chaise end, against the wall.
  topper.box(0, (5 - 5.9) / 2, cz, 89.5, 5 + 5.9, deep, 0xc9b597, CLOTH, 1.4)
  duvet(topper, -s, -24, 44.4, cz - deep / 2, cz + deep / 2, 5, 0xb2705a)
  cushion(topper, s * 20.5, 6.75, cz + 1, 7, 1.7, deep + 0.4, 0xd8c6aa)
  for (const z of [cz - 13, cz + 13]) cushion(topper, s * 34.5, 7.6, z, 17, 5, 25, 0xd6c3a6)
  throws(extra, w, back, p)
  return [
    ['pull', pull],
    ['topper', topper, [0, wanda.seat, 0]],
    ['throws', extra],
  ]
}
// Our mid-century extension table (owners): it sits at 84 in and a tap takes it to 104 and back (the 64 in
// setting is off for now). The two halves, legs and all, pull apart evenly and a second 20 in leaf rises into
// the gap. The chairs ride with the halves and keep their place settings.
const oakTable = 0x9b6738,
  half = 32,
  leafW = 20
// One place: plate with dinner, fork on a napkin to the diner's left, knife right, water glass top right.
// The diner sits at local -z, facing +z.
function setting(m, x, z, rot, p) {
  const { h } = catalog.table
  m.at(x, h, z, rot, () => {
    m.cyl(0, 0.18, 0, 5, 0.36, white, STONE, 5, 32)
    m.cyl(0, 0.42, 0, 3.6, 0.14, 0xeee8dc, STONE, 3.6, 28)
    m.oval(-0.8, 0.7, 0.3, 3.2, 0.9, 2.4, 0xe2b04e)
    m.oval(1.4, 0.8, -0.6, 1.8, 1, 1.6, 0x5e8a3a)
    m.oval(0.6, 0.9, 1, 1.2, 0.8, 1, 0xb84a2e)
    m.box(7.4, 0.12, 0, 3.6, 0.24, 6.4, p.second, CLOTH, 0.1)
    m.box(7.4, 0.32, 0, 0.5, 0.08, 6.6, steel, METAL)
    m.box(-6.8, 0.1, 0, 0.55, 0.1, 7, steel, METAL)
    m.cyl(-6, 2.2, 5.4, 1.3, 4.4, 0xcfe0e4, 10, 1.4, 18)
  })
}
function tableParts(o, p) {
  const { d, h } = catalog.table,
    parts = []
  for (const s of [-1, 1]) {
    const b = new Batch()
    b.box((s * half) / 2, h - 0.8, 0, half - 0.06, 1.6, d, oakTable, GRAIN, 0.55)
    b.box((s * (half - 2.5)) / 2, h - 3.6, 0, half - 3, 3.6, d - 4.5, shade(oakTable, 0.92), GRAIN, 0.2)
    b.at((s * half) / 2, 0, 0, 0, () => legs(b, half - 6, d - 3, h - 1.6, oakTable, 1.25, 0.55))
    for (const v of [-11, 11]) setting(b, s * 16, v, v > 0 ? Math.PI : 0, p)
    parts.push([s < 0 ? 'halfL' : 'halfR', b])
    const place = new Batch()
    setting(place, s * (half - 10), 0, s > 0 ? -Math.PI / 2 : Math.PI / 2, p)
    parts.push([s < 0 ? 'placeL' : 'placeR', place])
    const leaf = new Batch()
    leaf.box((-s * leafW) / 2, h - 0.8, 0, leafW - 0.06, 1.6, d, shade(oakTable, 1.05), GRAIN, 0.55)
    parts.push([s < 0 ? 'leafA' : 'leafB', leaf])
  }
  for (const v of [-11, 11]) {
    const set = new Batch()
    setting(set, 0, v, v > 0 ? Math.PI : 0, p)
    parts.push([v < 0 ? 'setN' : 'setS', set])
  }
  return parts
}
// Pose the table at extension X (20 or 40 in).
const clamp01 = (x) => Math.min(1, Math.max(0, x))
function poseTable(top, X) {
  const part = (n) => top.children.find((c) => c.userData.part === n)
  part('halfL').position.x = -X / 2
  part('halfR').position.x = X / 2
  const a = part('leafA'),
    b = part('leafB')
  a.visible = X > 0.5
  a.position.set(-X / 2, -1.75 * (1 - clamp01((X - 17) / 3)), 0)
  b.visible = X > leafW + 0.5
  b.position.set(X / 2, -1.75 * (1 - clamp01((X - 37) / 3)), 0)
}
function chair(m, id, p) {
  const { w, d, h } = catalog[id]
  if (id === 'penn') {
    legs(m, w, d, 14, p.wood, 1, 1.26)
    cushion(m, 0, 14.5, 0, w, 7, d, sage)
    cushion(m, 0, 21, -10, w - 2, 18, 6, sage, -0.22)
    for (const s of [-1, 1]) {
      const x = (w / 2 - 1.35) * s
      m.rod([x, 10, 8], [x, 23, 6], 0.68, p.wood, WOOD)
      m.box(x, 23, -2, 2.1, 1.35, 23, p.wood, GRAIN, 0.62)
    }
  } else {
    // Our Canteen Utility chairs (owners' photo): one teal tube each side, a sled runner on the floor rising
    // into the front leg and, at the back, a post that kinks back at the seat and meets the top rail; bent
    // oak seat with a rolled front, curved oak back below the rail, white glides.
    const teal = 0x3a9a9a,
      oak = 0xc99a5e,
      X = w / 2 - 0.5,
      front = d / 2 - 1.2,
      back = -d / 2 + 2.4
    for (const s of [-1, 1]) {
      const x = s * X
      m.tube(
        [
          [x, 17, front - 1.2],
          [x, 9, front - 0.4],
          [x, 1.6, front],
          [x, 0.45, front - 1.6],
          [x, 0.45, back + 1.4],
          [x, 1.6, back],
          [x, 10, back + 0.2],
          [x, 17.4, back + 0.6],
          [x, 24, back - 1],
          [x, h - 1.6, back - 2],
          [x, h - 0.45, back - 2.4],
          [x * 0.86, h - 0.45, back - 2.5],
        ],
        0.42,
        teal,
      )
      m.rod([x, 17, front - 1.2], [x, 17.4, back + 0.6], 0.42, teal)
      for (const z of [front - 1.4, back + 1.2]) m.box(x, 0.2, z, 1, 0.4, 1.6, white, 0, 0.15)
      for (const y of [16.9, 17.9]) m.cyl(s * (X - 0.5), y, front - 1.4, 0.28, 0.12, brass, METAL, 0.28, 10, 0, Math.PI / 2)
    }
    m.rod([-X * 0.86, h - 0.45, back - 2.5], [X * 0.86, h - 0.45, back - 2.5], 0.42, teal)
    // Seat: dished slightly, rolling down over the front.
    const seat = [
      [back + 0.2, 18.7],
      [back + 4, 18],
      [0, 17.8],
      [front - 3, 18],
      [front - 1.2, 17.7],
      [front - 0.4, 16.3],
    ]
    for (let i = 1; i < seat.length; i++) {
      const [z0, y0] = seat[i - 1],
        [z1, y1] = seat[i]
      m.box(0, (y0 + y1) / 2, (z0 + z1) / 2, 2 * X - 0.9, 0.5, Math.hypot(z1 - z0, y1 - y0) + 0.25, oak, GRAIN, 0.12, 0, -Math.atan2(y1 - y0, z1 - z0))
    }
    // Back: an oak panel between the posts, just under the top rail, leaning with them.
    m.box(0, h - 6.6, back - 1.6, 2 * X - 1.2, 8.6, 0.45, oak, GRAIN, 0.15, 0, -0.08)
  }
}
// Eames lounge chair and ottoman: walnut shells, black leather, cast swivel base.
function eames(m, id) {
  const ply = 0x6e4128,
    hide = 0x1f1c1a,
    ottoman = id === 'ottoman',
    n = ottoman ? 4 : 5,
    reach = ottoman ? 11 : 14
  for (let j = 0; j < n; j++) {
    const t = (tau * j) / n + (ottoman ? tau / 8 : 0),
      x = reach * Math.sin(t),
      z = reach * Math.cos(t)
    m.rod([0, 5, 0], [x, 1.4, z], 1, black, METAL, 0.6)
    m.cyl(x, 0.6, z, 1, 1.2, black, METAL)
  }
  m.cyl(0, 8, 0, 1.6, 8, steel, METAL)
  if (ottoman) {
    m.box(0, 12.6, 0, 24, 1.4, 19, ply, GRAIN, 0.6)
    cushion(m, 0, 15.2, 0, 26, 4.4, 21, hide)
    return
  }
  // Walnut shell behind each leather cushion, tilted into the classic recline.
  const shell = (y, z, w, h, d, tilt) =>
    m.at(0, y, z, 0, () => {
      if (h > d) m.box(0, 0, -d / 2 - 0.5, w + 2, h + 1.5, 1.3, ply, GRAIN, 0.6)
      else m.box(0, -h / 2 - 0.5, 0, w + 2, 1.3, d + 1.5, ply, GRAIN, 0.6)
      cushion(m, 0, 0, 0, w, h, d, hide)
    }, tilt)
  // A tall back laid well back (owners): seat, back and headrest each tip further than the last.
  shell(15, 4.5, 27, 4.8, 22, -0.22)
  shell(21.9, -10.05, 27, 16, 4.8, -0.7)
  shell(31.7, -18.6, 24, 10, 4.8, -0.75)
  for (const s of [-1, 1]) {
    m.box(s * 6, 21.9, -13, 1.6, 19, 0.6, black, METAL, 0, 0, -0.7)
    m.box(s * 14.8, 20.2, 1.5, 1.4, 0.6, 17, black, METAL, 0, 0, 0.08)
    m.box(s * 14.8, 21.3, 1.5, 3.6, 1.8, 19, hide, CLOTH, 0.8, 0, 0.08)
    m.box(s * 14.2, 18.5, -7.5, 1.4, 4, 3, black, METAL)
  }
}
function reedBed(m, p) {
  const w = 75.5,
    d = 30.5
  legs(m, w, d, 10, p.wood, 1.27, 0.3)
  m.box(0, 9, 0, w, 4, d, p.wood, WOOD, 1.4)
  for (let x = -35; x <= 35; x += 2.5) m.rod([x, 11, -14], [x, 27, -14], 0.5, p.wood, WOOD, 0.52, 7)
  for (const s of [-1, 1]) {
    for (let z = -13; z < 14; z += 2.25)
      m.rod([s * 36, 11, z], [s * 36, 24 - z * 0.17, z], 0.47, p.wood, WOOD)
    m.tube(
      [
        [s * 36, 8, 14],
        [s * 36, 20, 14],
        [s * 36, 23, 8],
        [s * 36, 26, -12],
        [s * 34, 27, -14],
      ],
      1.21,
      p.wood,
      WOOD,
    )
  }
  m.rod([-35, 27, -14], [35, 27, -14], 1.3, p.wood, WOOD)
  cushion(m, 0, 13.7, 0.9, 70, 6, 27, bone)
  pillow(m, -26, 21, -4, 14, p.second, 0.14, 0.34)
  pillow(m, 25, 21, -4, 14, p.accent, -0.24, -0.33)
  // One against the arm by the side table, to lean on sideways with a book (owners).
  pillow(m, 31, 21, 6, 14, bone, -0.1, -Math.PI / 2)
}
function bed(m, id, p) {
  const { w, d, h } = catalog[id],
    king = id === 'bed',
    mw = king ? __SIZES__.mattress[0] : w - 2,
    base = king ? h : 10
  m.box(0, 5, 0, w - 7, 10, d - 6, shade(p.wood, 0.63), WOOD, 0.7)
  m.box(0, base - 2.5, 0, w, 5, d, p.wood, GRAIN, 0.55)
  if (!king) m.box(0, 19.5, -d / 2 + 2, w, 39, 4, p.sofa, CLOTH, 1.7)
  m.box(0, base + 5.5, 0, mw, 11, d, 0xf9f4eb, CLOTH, 2.6)
  const fabric = 0xede7dc
  m.box(0, base + 10.3, 9, w, 6, d - 18, fabric, CLOTH, 2.9, 0, 0, 0, (a, n) => {
    a.y += Math.cos(a.x * 0.41 + a.z * 0.21) * 0.26 + Math.cos(a.x * 0.24 - a.z * 0.43) * 0.37
    n.x += Math.cos(a.z * 0.36 + a.x * 0.48) * 0.09
    n.z += Math.cos(a.x * 0.37 - a.z * 0.29) * 0.13
  })
  cushion(m, 0, base + 13.5, -15, mw + 1, 3, 12, white)
  for (const s of [-1, 1]) {
    cushion(m, s * mw * 0.24, base + 14, -d / 2 + 11, mw * 0.46, 6, 18, white, 0.19, s * 0.04)
    cushion(m, s * mw * 0.245, base + 20, -d / 2 + 13, mw * 0.432, 7, 17, bone, 0.42, -s * 0.05)
  }
  cushion(m, 0, base + 19, -15, 26, 9, 9, p.accent, -0.16)
  m.box(0, base + 13.6, 23, w + 0.4, 2.42, 18, p.second, CLOTH, 1.11, 0, 0, 0, (a, n) => {
    a.y += 0.19 * Math.sin(a.x * 0.67)
    n.x += 0.12 * Math.cos(a.x * 0.67)
  })
  for (const s of [-1, 1]) {
    m.box(s * (w / 2 - 0.32), base + 5, 11, 1.2, 11, d - 22, fabric, CLOTH, 0.53)
    m.box(s * (w / 2 + 0.12), base + 7, 23, 1.4, 13.4, 17.9, p.second, CLOTH, 0.6)
  }
}
function books(m, x, y, z, n, p) {
  const cols = [p.accent, bone, p.second, p.ink]
  for (let i = 0; i < n; i++)
    m.box(x, y + 0.52 + i * 1.08, z, 11 - i * 0.42, 1, 7.8, cols[i % 4], 0, 0.13, 0.13 * Math.sin(i * 7))
}
function vase(m, x, y, z, s, c, p, flowers = false) {
  m.turn(
    x,
    y,
    z,
    [
      [0, 0],
      [2.52, 0],
      [3.4, 1.4],
      [3.25, 3.7],
      [1.55, 5.6],
      [1.45, 7],
      [1.1, 7],
      [0.9, 5],
    ].map((a) => a.map((v) => v * s)),
    c,
    STONE,
  )
  if (!flowers) return
  const rng = random(17)
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4,
      r = 2 + 3 * rng(),
      b = x + Math.cos(a) * r,
      d = z + Math.sin(a) * r,
      g = y + 7 * s + 3 + rng() * 5
    m.rod([x, y + 6 * s, z], [b, g, d], 0.087, 0x48623d, 0, 0.063, 5)
    const petal = [p.accent, 0xd58966, 0xe9cba3, bone][i % 4]
    m.at(
      b,
      g,
      d,
      a,
      () => {
        for (let j = 0; j < 7; j++) {
          const t = (j * tau) / 7
          m.at(0, 0, 0, t, () =>
            m.box(0, 0.36, 1, 0.94, 0.39, 1.88, shade(petal, 1 + rng() * 0.19), CLOTH, 0.19, -0.15, -0.52),
          )
        }
        m.oval(0, 0.6, 0, 1.37, 1.1, 1.37, 0xbe8c44, CLOTH)
      },
      0.57,
      Math.cos(a) * 0.32,
    )
    m.oval(0.5 * (x + b), g - 2.6, 0.5 * (z + d), 1.6, 3.84, 0.6, 0x496133, LEAF, 0.45, a, 0.51)
  }
}
function plant(m) {
  m.turn(
    0,
    0.1,
    0,
    [
      [0, 0],
      [6.6, 0],
      [7.8, 13],
      [7.9, 14.9],
      [7, 15],
      [6.5, 12],
    ],
    0xdac6ad,
    STONE,
  )
  m.cyl(0, 13.7, 0, 7, 0.66, 0x493424)
  const rng = random(3276)
  for (let i = 0; i < 16; i++) {
    const a = 2.399 * i,
      h = 22 + rng() * 20,
      lean = 0.19 + (0.55 - i / 44) * rng(),
      len = 14 + rng() * 12
    m.at(0, 13, 0, a, () => {
      const reach = Math.sin(lean) * h
      m.tube(
        [
          [0, 0, 0],
          [0, h * 0.45, reach * 0.28],
          [0, h, reach],
        ],
        0.22,
        0x617634,
        LEAF,
      )
      const geo = new T.PlaneGeometry(1, 1, 6, 12)
      const attr = geo.attributes.position
      for (let j = 0; j < attr.count; j++) {
        const u = attr.getX(j),
          v = attr.getY(j) + 0.5
        const x = u * Math.pow(Math.max(0.0001, Math.sin(v * 3.14159)), 0.63) * 9.5
        attr.setXYZ(
          j,
          x,
          h + len * v * (0.85 - lean * 0.58 - v * 0.49) - 0.45 * Math.abs(x) + Math.sin(20 * v) * x * 0.073,
          reach + v * len * 0.83,
        )
      }
      geo.computeVertexNormals()
      const c = [0x4c702d, 0x34542a, 0x36572e, 0x688043, 0x2d4c28][i % 5]
      m.add(geo, new T.Matrix4(), c, LEAF)
      const ix = geo.index.array
      for (let j = 0; j < ix.length; j += 3) {
        const v = ix[j]
        ix[j] = ix[j + 1]
        ix[j + 1] = v
      }
      geo.computeVertexNormals()
      m.add(geo, new T.Matrix4(), shade(c, 0.84), LEAF)
    })
  }
}
// The plants don't all match (owners): a columnar cactus in terracotta by the balcony door, and an olive tree
// in the window corner; the bird of paradise stays out on the balcony.
function cactus(m) {
  m.turn(0, 0.1, 0, [[0, 0], [5.6, 0], [6.8, 11], [7.5, 11.4], [7.5, 13.2], [6.7, 13.2]], 0xb4683f, STONE)
  m.cyl(0, 12.4, 0, 6.6, 0.6, 0x5a4330)
  const green = 0x46624c,
    ribs = (x, y, z, r, h) => {
      m.cyl(x, y + h / 2, z, r * 0.86, h, shade(green, 0.8), 0, r * 0.86, 16)
      for (let i = 0; i < 8; i++) {
        const a = (i * tau) / 8
        m.cyl(x + Math.cos(a) * r * 0.62, y + h / 2, z + Math.sin(a) * r * 0.62, r * 0.36, h, green, 0, r * 0.36, 8)
        m.oval(x + Math.cos(a) * r * 0.55, y + h, z + Math.sin(a) * r * 0.55, r * 0.72, r * 0.6, r * 0.72, green)
      }
    }
  ribs(0, 12.5, 0, 3.4, 44)
  ribs(3, 12.5, 2.8, 2.5, 26)
  for (const [a, y, out, up] of [[0.3, 30, 7, 12], [3.4, 37, 6, 9]]) {
    const dx = Math.cos(a),
      dz = Math.sin(a)
    m.rod([dx * 2, y, dz * 2], [dx * out, y + 2.5, dz * out], 1.8, green, 0, 1.8, 10)
    ribs(dx * out, y + 1.5, dz * out, 2, up)
  }
}
function olive(m) {
  m.turn(0, 0.1, 0, [[0, 0], [6.6, 0], [7.8, 13], [7.9, 14.9], [7, 15], [6.5, 12]], 0xe4ddd0, STONE)
  m.cyl(0, 13.7, 0, 7, 0.66, 0x493424)
  const bark = 0x6b5a45
  m.rod([0, 13, 0], [1, 36, 0.5], 1, bark, 0, 0.6)
  for (const [x, y, z] of [[-5, 52, 2], [5, 49, -3], [1, 58, 4]]) m.rod([1, 35, 0.5], [x, y, z], 0.5, bark, 0, 0.3)
  const rng = random(77)
  for (let i = 0; i < 320; i++) {
    const a = i * 2.399,
      r = 13 * Math.sqrt(rng()),
      y = 40 + rng() * 26 - r * 0.45
    m.oval(Math.cos(a) * r, y, Math.sin(a) * r, 1.1, 0.35, 4.2, [0x7b8c5f, 0x95a37c, 0x66784f][i % 3], LEAF, rng() - 0.5, a, 0)
  }
}
function lamp(m, y, r, p) {
  m.cyl(0, y + 0.6, 0, r * 0.82, 1.2, p.wood, WOOD)
  m.cyl(0, y + 2.9 * r, 0, r * 0.42, 0.29, brass, METAL)
}
// Lamps switch on and off with a tap (owners): the lit shade and the unlit one are swapped.
// The arc lamp's shade hangs 30 in out along its local -z, over the chair it reads by.
const glowAt = (o) =>
  o.id === 'arc' ? [o.x - 30 * Math.sin(rad(o.a)), o.z - 30 * Math.cos(rad(o.a))] : [o.x, o.z]
function lampParts(o) {
  const parts = []
  for (const on of [true, false]) {
    const b = new Batch(),
      c = on ? 0xfff2d3 : 0xd8d0bf,
      k = on ? EMIT : CLOTH
    if (o.id === 'lamp') b.oval(0, 57, 0, 14, 12, 14, c, k)
    else if (o.id === 'arc') b.oval(0, 63.2, -30, 12.6, 2.2, 12.6, c, k)
    else if (o.id === 'tripod') b.cyl(0, 52.5, 0, 8.6, 11, on ? 0xfff2d3 : 0xe6dccb, k, 8.6, 40)
    else if (o.id === 'column') b.cyl(0, 29, 0, 4.6, 46, on ? 0xfff6e0 : 0xebe4d6, k, 4.6, 32)
    else if (o.id === 'lantern') b.oval(0, 23, 0, 15, 27, 15, on ? 0xfff6e0 : 0xebe4d6, k)
    else if (o.id === 'grashoppa') b.cyl(0, 41.3, 5.03, 2.8, 0.3, c, k, 2.8, 32, -0.5)
    else {
      const y = catalog.night.h,
        r = 4.4
      b.cyl(0, y + r * 0.97 + 1, 0, r, r * 1.9, on ? 0xfff3cf : c, k, r * 0.86, 36)
    }
    parts.push([on ? 'glow' : 'dim', b])
  }
  return parts
}
// The bedroom TV's screen plays the film too; tap it off and on.
function bedScreen(o) {
  const { d, h } = catalog.dressertv,
    b = new Batch()
  b.box(0, h + 12 + 32.7 / 2, -d / 2 + 1.52, 56.3, 31.9, 0.06, white, 16)
  return [['bedscreen', b]]
}
function table(m, id, p) {
  const { w, h, d } = catalog[id]
  const wood = p.wood
  if (id === 'airy') {
    // A thin oak top in the wood of the sofa's feet on a slim black steel frame: light to lift (owners).
    const oak = shade(p.wood, 0.63)
    m.box(0, h - 0.5, 0, w, 1, d, oak, GRAIN, 0.3)
    m.box(0, h - 1.6, 0, w - 3, 1.2, d - 3, black, METAL, 0.1)
    for (const i of [-1, 1])
      for (const k of [-1, 1]) m.box(i * (w / 2 - 2), (h - 1) / 2, k * (d / 2 - 2), 0.8, h - 1, 0.8, black, METAL, 0.1)
    return
  }
  if (id === 'listerby') {
    // In the wood of the sofa's feet (owners).
    const r = w / 2,
      oak = shade(p.wood, 0.63)
    m.cyl(0, h - 0.5, 0, r, 1, oak, GRAIN, r, 64)
    for (let i = 0; i < 4; i++) {
      const a = (i + 0.5) * (tau / 4),
        q = r - 5
      m.rod([q * Math.cos(a), 0, q * Math.sin(a)], [q * Math.cos(a), h - 1, q * Math.sin(a)], 0.9, oak, WOOD, 1.1)
    }
    return
  }
  if (id === 'night' || id === 'round' || id === 'bistro') {
    const r = w / 2
    m.cyl(0, h - 0.88, 0, r, 1.76, id === 'night' ? wood : 0xe7d6bc, id === 'night' ? GRAIN : STONE, r, 56)
    if (id === 'round') {
      m.cyl(0, 6.67, 0, 12.6, 13.3, wood, WOOD, 12.6, 48)
      for (let i = 0; i < 60; i++)
        m.cyl(
          12.52 * Math.cos((i * tau) / 60),
          6.7,
          12.52 * Math.sin((i * tau) / 60),
          0.43,
          13,
          wood,
          WOOD,
          0.42,
          6,
        )
      vase(m, 3, h, -4, 1, p.second, p, true)
      books(m, -6, h, 4, 2, p)
    } else {
      m.turn(
        0,
        0,
        0,
        [
          [r * 0.68, 0],
          [r * 0.66, 1],
          [r * 0.34, 2.7],
          [r * 0.12, 6],
          [r * 0.12, h - 5],
          [r * 0.37, h - 1.4],
        ],
        wood,
        WOOD,
      )
      if (id === 'night') lamp(m, h, 4.4, p)
      else vase(m, 0, h, 0, 1.07, p.second, p, true)
    }
  } else {
    const coffee = id === 'coffee'
    if (coffee) liftBody(m, p)
    else if (id === 'table') {
      // Our mid-century extension table (owners' photos): honey oak, shallow apron, tapered legs.
      // The table itself is in tableParts; the centrepiece stays put in the middle: lit candles, wine,
      // bread on a board and a salad.
      for (const x of [-6, 6]) {
        m.cyl(x, h + 0.6, 0, 1.4, 1.2, brass, METAL, 0.9, 20)
        m.cyl(x, h + 4.6, 0, 0.55, 7, 0xf6f1e4, 0, 0.55, 14)
        m.oval(x, h + 8.7, 0, 0.45, 1.2, 0.45, 0xffc46b, EMIT)
      }
      m.cyl(0, h + 5, 0, 1.45, 10, 0x233d27, METAL, 1.45, 20)
      m.cyl(0, h + 11.5, 0, 0.5, 3.4, 0x233d27, METAL, 0.45, 12)
      m.box(0, h + 5, 1.42, 1.8, 2.6, 0.1, 0xefe6d2)
      m.box(-14, h + 0.35, 0, 9, 0.7, 5, 0xb8875a, GRAIN, 0.2)
      m.oval(-14, h + 1.9, 0, 3.6, 1.6, 2, 0xc98a45)
      m.cyl(14, h + 1.3, 0, 4, 2.6, white, STONE, 2.6, 28)
      for (let i = 0; i < 6; i++) m.oval(14 + 2 * Math.cos(i), h + 2.9, 2 * Math.sin(i), 1.2, 0.7, 1.2, i % 3 ? 0x6e9b3e : 0xc4452f)
    } else {
      legs(m, w - 3, d - 3, h - 1, wood, 1.12, 0.7)
      m.box(0, h - 0.91, 0, w, 1.82, d, wood, GRAIN, 0.82)
    }
    if (id === 'desk') {
      // Apple Studio Display on its tilt stand and an open MacBook Pro, both on (owners): Safari on the
      // display, a terminal with code being written on the laptop (drawDesk).
      const alu = 0xc4c6c7
      // The stand rises from the back of its foot and leans forward to the hinge behind the display.
      m.box(0, h + 0.15, -6.3, 6.8, 0.3, 7.4, alu, METAL, 0.12)
      m.box(0, h + 5.4, -7.15, 6.2, 11.2, 0.35, alu, METAL, 0.1, 0, 0.43)
      m.box(0, h + 11.9, -4.2, 24.5, 14.1, 0.6, alu, METAL, 0.3)
      m.box(0, h + 11.9, -3.88, 24.4, 14, 0.06, black, SCREEN, 0.02)
      m.box(0, h + 12.1, -3.84, 23.5, 13.2, 0.04, white, 17)
      m.box(1, h + 0.32, 4.6, 13, 0.59, 4, 0xe4e4e2, 0, 0.24)
      m.at(-13.5, h, 1.5, 0.28, () => {
        m.box(0, 0.3, 0, 12.3, 0.6, 8.7, alu, METAL, 0.25)
        m.box(0, 0.61, -0.9, 11, 0.02, 4.4, 0x2a2b2d, 0)
        m.box(0, 0.61, 2.6, 5.6, 0.02, 3.2, shade(alu, 1.04), METAL)
        m.at(0, 0.6, -4.3, 0, () => {
          m.box(0, 4.3, -0.15, 12.3, 8.7, 0.25, alu, METAL, 0.1)
          m.box(0, 4.35, 0.0, 11.9, 8.2, 0.04, black, SCREEN)
          m.box(0, 4.3, 0.03, 11.5, 7.5, 0.03, white, 18)
        }, -0.24)
      })
      vase(m, 17, h, -3, 0.72, p.accent, p, true)
    } else if (!coffee && id !== 'table') vase(m, 0, h, 0, 1.3, p.accent, p)
  }
}
// Our lift-top coffee table (owners): most of the top lifts up and toward the sofa over a storage well;
// under the fixed right end a drawer slides out toward the sofa. Both move when tapped.
// The lid rides two pairs of black parallel arms (owners' photo): each arm swings from nearly flat to upright,
// so the lid rises ~9 in and comes ~10 in toward the sofa without tilting.
const lift = { xs: 47.25 / 2 - 16.5, yb: 4.5, arm: 10, a0: 0.1, pivot: 12.4, bases: [6, 10] }
export const liftAt = (e) => {
  const { arm, a0 } = lift,
    a = a0 + e * (Math.PI / 2 - a0)
  return { a: a - Math.PI / 2, y: arm * (Math.sin(a) - Math.sin(a0)), z: arm * (Math.cos(a0) - Math.cos(a)) }
}
function liftBody(m, p) {
  const { w, d, h } = catalog.coffee,
    { xs, yb } = lift,
    top = h - 1.5,
    y = (yb + top) / 2,
    wood = p.wood
  // Two chrome sled legs at the ends: flat-bar uprights front and back on a floor runner.
  for (const x of [-w / 2 + 2.5, w / 2 - 2.5]) {
    for (const z of [-d / 2 + 2, d / 2 - 2]) m.box(x, yb / 2, z, 1.5, yb, 0.4, 0xd9dbdc, METAL, 0.1)
    m.box(x, 0.4, 0, 1.5, 0.8, d - 3.6, 0xd9dbdc, METAL, 0.1)
  }
  // Hollow well, black inside, with the arms' mounting brackets on its end walls.
  m.box(0, yb + 0.4, 0, w - 1.6, 0.8, d - 1.6, 0x262626, CLOTH)
  for (const x of [-w / 2 + 0.85, xs - 0.45]) m.box(x, (yb + 0.8 + lift.pivot) / 2, 8, 0.1, lift.pivot - yb - 0.8, 6, black, METAL, 0.2)
  m.box(0, y, -d / 2 + 0.4, w, top - yb, 0.8, wood, GRAIN)
  m.box((xs - w / 2) / 2, y, d / 2 - 0.4, xs + w / 2, top - yb, 0.8, wood, GRAIN)
  for (const x of [-w / 2 + 0.4, xs, w / 2 - 0.4]) m.box(x, y, 0, 0.8, top - yb, d - 1.6, wood, GRAIN)
  m.box((xs + w / 2) / 2, h - 0.75, 0, w / 2 - xs, 1.5, d, wood, GRAIN, 0.3)
  // Raised lip around the fixed end's outer edges (owners' photo).
  for (const z of [-d / 2 + 0.25, d / 2 - 0.25]) m.box((xs + w / 2) / 2, h + 0.3, z, w / 2 - xs, 0.6, 0.5, wood, GRAIN, 0.1)
  m.box(w / 2 - 0.25, h + 0.3, 0, 0.5, 0.6, d - 1, wood, GRAIN, 0.1)
}
function liftParts(p) {
  const { w, d, h } = catalog.coffee,
    { xs, yb } = lift,
    wood = p.wood,
    lid = new Batch(),
    drawer = new Batch(),
    lw = xs + w / 2 - 0.15,
    lx = (xs - w / 2) / 2
  lid.box(lx, h - 0.75, 0, lw, 1.5, d, wood, GRAIN, 0.3)
  const arm = new Batch()
  for (const x of [-w / 2 + 1.1, xs - 0.7]) arm.box(x, lift.arm / 2, 0, 0.35, lift.arm + 0.6, 1.6, black, METAL, 0.3)
  const x0 = xs + 0.5,
    x1 = w / 2 - 0.9,
    dx = (x0 + x1) / 2,
    dw = x1 - x0,
    lo = yb + 0.9,
    hi = h - 1.6,
    inside = shade(wood, 0.7)
  drawer.box(dx, (lo + hi) / 2, d / 2 - 0.4, dw, hi - lo, 0.8, wood, GRAIN, 0.1)
  drawer.box(dx, lo + 0.25, d / 2 - 9.8, dw - 0.4, 0.5, 18, inside, WOOD)
  for (const x of [x0 + 0.45, x1 - 0.45]) drawer.box(x, lo + 3, d / 2 - 9.8, 0.5, 6, 18, inside, WOOD)
  drawer.box(dx, lo + 3, d / 2 - 18.6, dw - 0.4, 6, 0.5, inside, WOOD)
  return [
    ['lid', lid],
    ['drawer', drawer],
    ...lift.bases.map((z) => ['arm', arm, [0, lift.pivot, z]]),
  ]
}
function storage(m, id, p) {
  const { w, d, h } = catalog[id],
    wood = id === 'shoe' || id === 'books' ? white : p.wood
  if (id === 'walltv') {
    // 85″ Frame flat on the wall (local -z), no stand, bottom at 44 in, soundbar under it (owners).
    const sw = 75,
      sh = 42.9,
      y = 44 + sh / 2
    m.box(0, y, -d / 2 + 0.55, sw, sh, 1.1, white, 0, 0.3)
    m.box(0, y, -d / 2 + 1.12, sw - 2.8, sh - 2.8, 0.12, white, 19)
    m.box(0, 39.5, -d / 2 + 2.05, 38, 2.4, 4.1, 0x1b1c1c, 0, 0.9)
    return
  }
  if (id === 'easeltv') {
    // A simple four-legged oak easel (owners' photo; local +z faces the sofa): splayed tapered legs rise to the
    // Frame's lower corners and a bar behind it; the Frame sits low (bottom at 26 in, centre ~42 in, eye level
    // from the sofa) with a soundbar hung just under it.
    const sw = 57.1,
      sh = 32.7,
      oak = 0xc99a5e,
      y = 26 + sh / 2
    for (const s of [-1, 1]) {
      m.rod([s * 25.5, 0, 6.5], [s * 22.5, 27.5, 0.2], 0.55, oak, WOOD, 0.9, 12)
      m.rod([s * 22.5, 0, -8], [s * 22, 27.5, -0.6], 0.55, oak, WOOD, 0.9, 12)
      m.box(s * 8, 24.6, 1.2, 1.2, 3, 0.4, 0x1b1c1c, METAL)
    }
    m.box(0, 28.5, -0.3, 46, 1.6, 1.2, 0x1b1c1c, METAL)
    m.box(0, 22.3, 1.6, 24, 3, 4, 0x1b1c1c, 0, 0.9)
    m.box(0, y, 0.7, 24, 16, 0.6, 0x1b1c1c, METAL, 0.2)
    m.box(0, y, 1.6, sw, sh, 1, white, 0, 0.3)
    m.box(0, y, 2.16, sw - 2.4, sh - 2.4, 0.12, white, 19)
    return
  }
  if (id === 'books') {
    const rng = random(39)
    m.box(0, h / 2, -5.25, w, h, 0.5, 0xe6ddca)
    for (const s of [-1, 1]) m.box(s * (w / 2 - 0.4), h / 2, 0, 0.8, h, d, wood)
    m.box(0, h - 0.5, 0, w, 1, d, wood)
    for (let j = 0; j < 6; j++) {
      const y = j * 12.6 + 3
      m.box(0, y, 0, w, 1, d, wood)
      if (j === 4) {
        vase(m, 4, y + 0.5, 0, 1.4, p.second, p)
        continue
      }
      for (let i = 0; i < 7 + (j % 2) * 6; i++) {
        const h = 7.4 + 3.4 * rng()
        m.box(
          -13.75 + i * 1.84,
          y + 0.5 + h / 2,
          0,
          1.75,
          h,
          8.2,
          [p.ink, p.base, p.accent, p.wood, p.second, white][Math.floor(rng() * 6)],
          0,
          0.06,
        )
      }
    }
    return
  }
  legs(m, w, d, 6, shade(wood, 0.74), 1.2, 0)
  // The Amelia credenza is three open cubbies, no doors (owners).
  const open = id === 'tv' || id === 'console',
    lo = 4.9,
    top = h - 1.32
  if (open) {
    m.box(0, lo + 0.6, 0, w, 1.2, d, wood, GRAIN)
    m.box(0, (lo + top) / 2, -d / 2 + 0.3, w - 0.2, top - lo, 0.6, shade(wood, 0.8), WOOD)
    for (const x of [-w / 2 + 0.6, -w / 6, w / 6, w / 2 - 0.6])
      m.box(x, (lo + top) / 2, 0, 1.2, top - lo, d, wood, GRAIN)
  } else m.box(0, (h + 3.58) / 2, -0.5, w, h - 6.22, d - 1, shade(wood, 0.64), WOOD, 0.32)   // stops under the top slab (no z-fighting)
  m.box(0, h - 0.66, 0, w, 1.32, d, wood, GRAIN, 0.27)
  const dresser = id === 'dresser' || id === 'dressertv',
    nx = dresser ? 2 : id === 'shoe' ? 1 : 3,
    ny = dresser ? 3 : id === 'shoe' ? 2 : 1
  const h1 = (h - 6.4) / ny
  for (let i = 0; i < (open ? 0 : nx); i++)
    for (let j = 0; j < ny; j++) {
      const x = w * ((i + 0.5) / nx - 0.5),
        y = 5.1 + h1 * (j + 0.5)
      m.box(x, y, (d - 1) / 2, w / nx - 0.33, h1 - 0.31, 0.93, wood, GRAIN, 0.11)
      if (id !== 'shoe') m.box(x, y + 1, d / 2 + 0.23, 6, 0.49, 0.67, brass, METAL, 0.1)
    }
  if (id === 'tv') {
    // Samsung The Frame 65″ (57.1 × 32.7 × 1 in) with the white bezel, in Art Mode on its feet; tap to change the art (owners).
    const sw = 57.1,
      sh = 32.7,
      y = h + 1.6 + sh / 2
    for (const x of [-22, 22]) m.box(x, h + 0.8, -2, 1.2, 1.6, 9, 0x8d8f8c, METAL, 0.3)
    m.box(0, y, -2, sw, sh, 1, white, 0, 0.3)
    m.box(0, y, -1.44, sw - 2.4, sh - 2.4, 0.12, white, 19)
    // Bose soundbar in front of it; two subwoofers in the middle cubby, plain wooden crates either side.
    m.box(0, h + 1.1, 5, 27.3, 2.2, 4.1, 0x1b1c1c, 0, 0.9)
    m.box(0, h + 1.1, 7.06, 26, 1.3, 0.1, 0x2c2e2e, CLOTH)
    for (const x of [-4.6, 4.6]) m.box(x, lo + 6.8, -1.5, 8.6, 11.2, 13, 0x1d1e1d, 0, 0.6)
    for (const x of [-19.7, 19.7]) {
      m.box(x, lo + 6.2, -1, 15.6, 10, 14, shade(wood, 0.9), GRAIN, 0.2)
      m.box(x, lo + 9.4, 6.02, 4.5, 1, 0.1, shade(wood, 0.45))
      for (const y of [4, 7]) m.box(x, lo + y, 6.02, 15.2, 0.22, 0.1, shade(wood, 0.7))
    }
  } else if (id !== 'shoe') {
    // Our black 65″ TV, wall-mounted and centred over the dresser (owners).
    if (id === 'dressertv') {
      const y = h + 12 + 32.7 / 2
      m.box(0, y, -d / 2 + 0.9, 57.1, 32.7, 1.2, black, 0, 0.52)
    }
    vase(m, -18, h, -1, 1.54, p.second, p, true)
    books(m, 15, h, -1, 3, p)
    vase(m, 5, h, 2, 1.12, p.accent, p)
  }
}
function ledge(m, w, p) {
  // A thin rounded shelf on three feet, all in the wood of Wanda's feet (owners). Local +z faces the sofa: the footprint is the gap
  // behind it; the top runs from the island's cabinets, under the counter's overhang, rests on the sofa's back
  // frame (28.5 in), 1 in thick, and stops just behind the back cushions (owners).
  const z = 2.85,
    oak = shade(p.wood, 0.63),
    r = 5.15
  m.box(0, 29.1, z, w - 2 * r, 1, 2 * r, oak, WOOD, 0.45)
  for (const s of [-1, 1]) m.cyl(s * (w / 2 - r), 29.1, z, r, 1, oak, WOOD, r, 40)
  for (const x of [-40, 0, 40]) m.rod([x, 0.1, 0], [x, 28.6, 0], 1.15, shade(p.wood, 0.63), WOOD, 1.6)
  // Things on it (owners), all under the counter's overhang, 4.9 in clear: a tray with the remote and a phone,
  // a pint of beer (5.9 in, so it meets the counter), a coffee mug, ramen with a fork and knife, and a tray of
  // little things.
  const y = 29.6,
    tray = (x, w, d) => {
      m.box(x, y + 0.15, z, w, 0.3, d, p.ink, WOOD, 0.12)
      for (const s of [-1, 1]) {
        m.box(x + (s * (w - 0.3)) / 2, y + 0.55, z, 0.3, 0.8, d, p.ink, WOOD, 0.12)
        m.box(x, y + 0.55, z + (s * (d - 0.3)) / 2, w, 0.8, 0.3, p.ink, WOOD, 0.12)
      }
    }
  tray(-34, 13, 8)
  m.box(-37.5, y + 0.7, z, 2, 0.8, 6.5, black, 0, 0.3)
  m.box(-30.5, y + 0.45, z, 2.9, 0.3, 6, black, 0, 0.25)
  m.box(-30.5, y + 0.61, z, 2.6, 0.02, 5.6, 0x22324a, 0)
  m.cyl(-20, y + 2.5, z, 1.25, 5, 0xc98a2b, STONE, 1.68, 32)
  m.cyl(-20, y + 5.45, z, 1.68, 0.9, 0xf4efe4, CLOTH, 1.75, 32)
  m.cyl(-11, y + 1.9, z, 1.6, 3.8, bone, STONE, 1.6, 32)
  m.cyl(-11, y + 3.5, z, 1.45, 0.05, 0x3a2414, 0, 1.45, 32)
  m.tube([[-9.5, y + 3, z], [-8.4, y + 2.9, z], [-8.2, y + 1.9, z], [-8.4, y + 0.9, z], [-9.5, y + 0.8, z]], 0.3, bone, STONE)
  m.turn(3, y, z, [[0, 0], [1.8, 0], [3.4, 1.2], [4, 2.8], [3.75, 2.9], [3.2, 1.6], [0, 1.2]], 0xc7563e, STONE)
  m.cyl(3, y + 2.2, z, 3.5, 0.1, 0xc99a55, 0, 3.6, 32)
  for (let i = 0; i < 14; i++)
    m.tube([[3 - 2.6 + i * 0.37, y + 2.3, z - 2.2], [3 - 2.3 + i * 0.34, y + 2.4, z], [3 - 2.6 + i * 0.37, y + 2.3, z + 2.2]], 0.09, 0xf1dca0, CLOTH)
  m.oval(4.4, y + 2.5, z - 1, 1.6, 0.8, 1.2, 0xf6f1e6, STONE)
  m.oval(4.4, y + 2.75, z - 1, 0.8, 0.4, 0.7, 0xeaa22c, STONE)
  for (let i = 0; i < 5; i++) m.cyl(1.4 + (i % 3) * 0.5, y + 2.35, z + 1 + (i >> 1) * 0.4, 0.22, 0.1, 0x5a8a3a)
  m.box(11, y + 0.05, z, 3.6, 0.1, 7.5, 0xe6dccb, CLOTH)
  m.box(10.2, y + 0.18, z + 0.6, 0.45, 0.12, 6.8, steel, METAL, 0.05)
  m.box(11.8, y + 0.18, z + 0.4, 0.5, 0.12, 7.2, steel, METAL, 0.05)
  tray(30, 14, 8)
  vase(m, 25.5, y + 0.3, z, 0.55, p.second, p)
  m.cyl(30.5, y + 1.8, z - 1, 1.3, 3, 0xf3ede0, 0, 1.3, 24)
  m.oval(34.5, y + 1.3, z + 1.5, 2.2, 1.9, 1.6, p.accent, STONE)
  m.box(34.5, y + 0.7, z - 2, 2.6, 0.6, 1.8, 0x8f7a5c, STONE, 0.2)
}
// Local +z is the open front. The bolster tube runs round the back and both sides, in the rug's faded maroon, the cushion a touch lighter (owners).
function dogBed(m, w, d, p) {
  const rose = 0x9a5a4c
  m.box(0, 2, 0, w, 4, d, p.wood, WOOD, 1.9)
  m.box(0, 4.15, 0, w - 2.4, 0.3, d - 2.4, shade(p.wood, 0.8), WOOD)
  cushion(m, 0, 5.6, 1, w - 4, 3, d - 4, shade(rose, 1.08))
  const x = w / 2 - 4,
    z = d / 2 - 4
  m.tube([[-x, 9, z], [-x - 0.4, 9, -z * 0.2], [-x + 1.2, 9, -z + 0.6], [0, 9, -z - 0.4], [x - 1.2, 9, -z + 0.6], [x + 0.4, 9, -z * 0.2], [x, 9, z]], 3.4, rose, CLOTH)
  for (const s of [-1, 1]) m.oval(s * x, 9, z, 6.8, 6.8, 6.8, rose, CLOTH)
}
// Local +z is the foot; the back rises at -z. Sofa-foot wood legs, a bolster at the head.
function chaise(m, w, d, p) {
  legs(m, w, d, 6, shade(p.wood, 0.63), 1.3, 0)
  m.box(0, 9.5, 0, w, 7, d, shade(sage, 0.9), CLOTH, 1.4)
  cushion(m, 0, 15.5, 4, w - 0.6, 5, d - 9, sage)
  cushion(m, 0, 23, -d / 2 + 5.5, w - 0.6, 19, 7, sage, -0.42)
  // Two square cushions against the back, no bolster (owners).
  pillow(m, -8.5, 25.2, -d / 2 + 13, 16, p.accent, 0.12, 0.12)
  pillow(m, 9, 24.6, -d / 2 + 13.5, 15, bone, -0.16, -0.14)
}
export function piece(o, p) {
  const m = new Batch()
  const { id } = o,
    { w, d, h, group } = catalog[id]
  if (id === 'daybed') reedBed(m, p)
  else if (id === 'ledge') ledge(m, w, p)
  else if (id === 'dogbed') dogBed(m, w, d, p)
  else if (id === 'chaise') chaise(m, w, d, p)
  else if (group === 'Sofas') sofa(m, o, p)
  else if (group === 'Tables') table(m, id, p)
  else if (group === 'Beds') bed(m, id, p)
  else if (group === 'Storage') storage(m, id, p)
  else if (group === 'Rugs') {
    // The big rug is the faded Turkish one in the prints sheet (owners); the small ones are a plain weave.
    const pattern = id === 'rug' ? 47 : WEAVE
    m.box(0, h / 2 + 0.025, 0, w, h, d, p.base, pattern)
    for (const s of [-1, 1]) m.box(s * (w / 2 - 0.34), h + 0.03, 0, 0.67, 0.07, d, p.base, CLOTH)
  } else if (id === 'plant') plant(m)
  else if (id === 'cactus') cactus(m)
  else if (id === 'olive') olive(m)
  else if (id === 'lamp') {
    m.cyl(0, 0.9, 0, 7.3, 1.8, p.ink, METAL)
    m.cyl(0, 26, 0, 0.67, 52, brass, METAL)
    m.cyl(0, 52, 0, 2.8, 1.2, brass, METAL)
  } else if (id === 'tripod') {
    // Walnut tripod, the drum shade on a brass stem (lampParts).
    for (let j = 0; j < 3; j++) {
      const a = (tau * j) / 3
      m.rod([9 * Math.cos(a), 0, 9 * Math.sin(a)], [0, 44, 0], 0.55, p.wood, WOOD, 0.4)
    }
    m.cyl(0, 45.5, 0, 0.35, 3.5, brass, METAL)
  } else if (id === 'lantern') {
    // A low paper lantern on three black wire feet (lampParts).
    for (let j = 0; j < 3; j++) {
      const a = (tau * j) / 3
      m.rod([7 * Math.cos(a), 0, 7 * Math.sin(a)], [3 * Math.cos(a), 10, 3 * Math.sin(a)], 0.2, black, METAL)
    }
  } else if (id === 'grashoppa') {
    // Warm grey tripod splaying to Ø15 in, the stem curving forward into the cone shade (lampParts lights it).
    const grey = 0x8d877c
    for (let j = 0; j < 3; j++) {
      const a = (tau * j) / 3 + Math.PI / 2
      m.rod([7.4 * Math.cos(a), 0, 7.4 * Math.sin(a)], [0, 38, 0], 0.32, grey, METAL, 0.3)
    }
    m.tube([[0, 37.5, 0], [0, 44, -0.6], [0, 48.6, 0.7]], 0.3, grey, METAL)
    m.cyl(0, 45, 3, 3, 9, grey, METAL, 1.2, 32, -0.5)
  } else if (id === 'column') {
    // Walnut plinth, a brass collar under the paper column (lampParts).
    m.cyl(0, 2, 0, 4.4, 4, p.wood, WOOD, 4.4, 32)
    m.cyl(0, 5.5, 0, 4.7, 1, brass, METAL, 4.7, 32)
    m.cyl(0, 52.4, 0, 4.7, 0.8, brass, METAL, 4.7, 32)
  } else if (id === 'arc') {
    // Arc floor lamp (owners): a marble block, a steel arc up and over, a domed steel shade.
    m.box(0, 7, 0, 11, 14, 15, 0xece8e0, STONE, 0.8)
    m.tube([[0, 14, 0], [0, 58, -1], [0, 78, -8], [0, 80, -20], [0, 72, -29], [0, 69, -30]], 0.55, 0xc4c7c8, METAL)
    m.cyl(0, 66.5, -30, 7.6, 6, 0xc4c7c8, METAL, 2.2, 40)
  } else if (id === 'bench') {
    legs(m, w, d, 16, p.wood, 1, 0.48)
    m.box(0, 14, 0, w, 6, d, p.wood, WOOD, 0.96)
    cushion(m, 0, 17.9, 0, w, 3.4, d, p.base)
  } else if (id === 'pouf') {
    m.cyl(0, 8, 0, 11, 15.6, p.second, VELVET, 11, 40)
    for (let j = 0; j < 28; j++)
      m.cyl(
        10.3 * Math.cos((tau * j) / 28),
        7.8,
        10.3 * Math.sin((tau * j) / 28),
        1.21,
        14.3,
        p.second,
        VELVET,
        1.22,
        10,
      )
    m.oval(0, 14, 0, 22.6, 4, 22.6, p.second, VELVET)
  } else if (id === 'stool') {
    // Three L-legs bent in under the seat, a footring at 10 in, a birch seat with a leather pad.
    const birch = 0xc9a477
    for (let j = 0; j < 3; j++) {
      const c = Math.cos((tau * j) / 3),
        s = Math.sin((tau * j) / 3),
        at = (r, y) => [r * c, y, r * s]
      m.tube([at(7.9, 0), at(7, 20), at(6.8, 23.6), at(5.4, 24.4), at(1.5, 24.6)], 0.7, birch, WOOD)
    }
    m.tube(Array.from({ length: 25 }, (_, i) => [7.6 * Math.cos((tau * i) / 24), 10, 7.6 * Math.sin((tau * i) / 24)]), 0.42, birch, WOOD)
    m.cyl(0, 25, 0, 7.5, 1, birch, GRAIN, 7.5, 40)
    m.cyl(0, 26, 0, 7.1, 1.2, 0x7a4325, CLOTH, 6.8, 40)
  } else if (id === 'eames' || id === 'ottoman') eames(m, id)
  else chair(m, id, p)
  return m
}
function artFrame(index, print, p) {
  const [, , , a, w, h] = walls[index],
    m = new Batch()
  m.box(0, 0, 0, w, h, 1.43, p.wood, WOOD, 0.19)
  m.box(0, 0, 0.72, w - 1, h - 1, 0.26, white)
  const border = print % 2 && w > 20 ? 4 : 1.4
  m.box(0, 0, 0.86, w - border, h - border, 0.06, white, print + 20)
  return m
}
function contactMap(f, items) {
  const g = f.shadow.getContext('2d'),
    s = f.shadow.width / 600
  g.fillStyle = 'white'
  g.fillRect(0, 0, 1024, 1024)
  for (const item of items) {
    if (item.id === 'walltv') continue
    const rug = catalog[item.id].h < 1
    for (const o of footprint(item)) {
      g.save()
      g.translate(o.x * s, o.z * s)
      g.rotate(-rad(item.a))
      // Nested, translucent rounded rects keep the penumbra identical in
      // browsers without filter support on CanvasRenderingContext2D.
      const table = catalog[item.id].group === 'Tables' || item.id === 'chair'
      for (let k = 0; k < 18; k++) {
        const t = k / 17
        const offset = rug ? 2.3 - 4 * t : 10.5 - 17 * t
        const w = (o.w + offset) * s,
          d = (o.d + offset) * s
        if (w <= 0 || d <= 0) continue
        g.fillStyle = 'rgba(21,17,14,' + (rug ? 0.013 : (table ? 0.025 : 0.039) * t) + ')'
        g.beginPath()
        g.roundRect(-w, -d, 2 * w, 2 * d, Math.min(w, d, 12))
        g.fill()
      }
      g.restore()
    }
  }
  f.uniforms.contact.value.needsUpdate = true
}
export function furnish(renderer) {
  const { f, scene } = renderer
  const group = new T.Group()
  scene.add(group)
  const selected = f.shader({}, { highlight: { value: 1 } })
  let items = []
  function update(layout) {
    items = layout.items
    const p = palettes[layout.palette]
    const cache = new Map()
    group.children.forEach((m) => m.geometry.dispose())
    group.clear()
    moving.clear()
    const lamp = layout.items.find((o) => o.id === 'lamp' || o.id === 'arc' || o.id === 'tripod')
    f.uniforms.lamp.value.set(...(lamp ? glowAt(lamp) : [-100, -100]))
    drawPrints(f)
    layout.items.forEach((o, i) => {
      const key = o.id + !!o.flip
      if (!cache.has(key)) {
        const m = piece(o, p).mesh(f.solid)
        if (o.id === 'koala') m.userData.part = 'wanda'
        if (o.id === 'table') m.userData.part = 'table'
        const parts = { coffee: (o, p) => liftParts(p), koala: wandaParts, table: tableParts, lamp: lampParts, arc: lampParts, tripod: lampParts, lantern: lampParts, grashoppa: lampParts, column: lampParts, night: lampParts, dressertv: bedScreen }[o.id]
        for (const [part, batch, at] of parts ? parts(o, p) : []) {
          const c = batch.mesh(f.solid)
          c.userData.part = part
          if (part === 'topper' || part === 'dim') c.position.set(...(at || [0, 0, 0])), (c.visible = false)
          else if (at) c.position.set(...at), (c.rotation.x = liftAt(0).a)
          m.add(c)
        }
        if (o.id === 'table') poseTable(m, 0)
        cache.set(key, m)
      }
      const m = cache.get(key).clone()
      m.position.set(o.x, 0, o.z)
      m.rotation.y = rad(o.a)
      m.traverse((c) => (c.userData.item = i))
      group.add(m)
    })
    for (const [index, id] of Object.entries(layout.art)) {
      const [, x, z, a, , , y] = walls[index]
      const m = artFrame(index, id, p).mesh(f.solid)
      m.position.set(x, y, z)
      m.rotation.y = rad(a)
      m.userData.art = +index
      group.add(m)
    }
    contactMap(f, layout.items)
    // Tables start at 84 in.
    for (const m of group.children)
      if (m.userData.part === 'table') {
        const drive = kid(m, 'halfR')
        drive.userData.t = drive.userData.target = 0.5
        seat(m)
        spread(m, leafW)
      }
    renderer.relight()
  }
  function mark(i) {
    group.traverse((o) => o.isMesh && (o.material = i >= 0 && o.userData.item === i ? selected : f.solid))
  }
  // The Frame is on when you arrive, playing a film (muted, looping); tap it for Art Mode, tap again for
  // the film (owners). Big Buck Bunny (c) Blender Foundation, CC BY 3.0, a minute from 0:40.
  const tv = f.screen.getContext('2d'),
    before = document.createElement('canvas'),
    film = Object.assign(document.createElement('video'), { src: 'tv.mp4', muted: true, loop: true, playsInline: true })
  before.width = f.screen.width
  before.height = f.screen.height
  let shown = 0,
    start = -1,
    seen = -1
  tv.drawImage(screenArt(0), 0, 0)
  // The film runs while either screen shows it; the bedroom TV starts off (owners).
  let living = true,
    bedroom = false
  const bed = f.bed.getContext('2d')
  bed.fillStyle = '#0b0d0e'
  bed.fillRect(0, 0, 640, 360)
  const run = () => (living || bedroom ? film.play().catch(() => {}) : film.pause())
  run()
  function video() {
    living = !living
    run()
    if (living) return
    tv.drawImage(screenArt(shown), 0, 0)
    f.uniforms.tvArt.value.needsUpdate = true
  }
  function bedTv() {
    bedroom = !bedroom
    run()
    bed.fillStyle = '#0b0d0e'
    if (!bedroom) bed.fillRect(0, 0, 640, 360)
    f.uniforms.bedTv.value.needsUpdate = true
  }
  // The MacBook types a line at a time while a desk is in the layout.
  let typed = 0
  drawDesk(f.desk, 0)
  function type() {
    if (!items.some((o) => o.id === 'desk')) return false
    drawDesk(f.desk, ++typed)
    f.uniforms.deskArt.value.needsUpdate = true
    return true
  }
  // In Art Mode the pieces change on their own, each fading into the next.
  function nextArt() {
    if (living) return false
    before.getContext('2d').drawImage(f.screen, 0, 0)
    shown = (shown + 1) % screenCount
    start = performance.now()
    return true
  }
  function fade(now) {
    if (start < 0) return false
    const t = Math.min(1, (now - start) / 1400)
    tv.globalAlpha = 1
    tv.drawImage(before, 0, 0)
    tv.globalAlpha = t * t * (3 - 2 * t)
    tv.drawImage(screenArt(shown), 0, 0)
    tv.globalAlpha = 1
    f.uniforms.tvArt.value.needsUpdate = true
    if (t === 1) start = -1
    return true
  }
  // Only keep redrawing for the film while a Frame is in the layout.
  function frame() {
    const a = living && items.some((o) => /^(tv|walltv|easeltv)$/.test(o.id)),
      b = bedroom && items.some((o) => o.id === 'dressertv')
    if (film.paused || !(a || b)) return false
    // Copy and upload only when the film has a new frame (24 fps), not on every display frame.
    if (film.readyState < 2 || film.currentTime === seen) return true
    seen = film.currentTime
    if (a) tv.drawImage(film, 0, 0, f.screen.width, f.screen.height)
    if (b) bed.drawImage(film, 0, 0, 640, 360)
    f.uniforms.tvArt.value.needsUpdate = a
    f.uniforms.bedTv.value.needsUpdate = b
    return true
  }
  // The coffee table's lid and drawer ease open or shut when tapped.
  const moving = new Set()
  let last = 0
  const kid = (o, part) => o.children.find((c) => c.userData.part === part)
  // Coffee tables step aside for the bed: they slide over to the TV console, centred on it with a little
  // breathing room (or hide if there's no console), and come back for the sofa. For the daybed and the bed only
  // a table the pulled-out seat would reach moves (the one in the L); the one out front stays put (owners).
  function tables(mode, sofa) {
    const tv = items.find((o) => o.id === 'tv' || o.id === 'console'),
      s = rad(sofa.a)
    return group.children.filter((m) => {
      const o = items[m.userData.item]
      if (!/^(coffee|round|listerby)$/.test(o?.id)) return false
      const ahead = (o.x - sofa.x) * Math.sin(s) + (o.z - sofa.z) * Math.cos(s),
        away = mode > 0 && ahead - catalog[o.id].d / 2 < catalog.koala.d / 2 + 2
      if (!tv) return !(m.visible = !away)
      const gap = (catalog[tv.id].d + catalog[o.id].d) / 2 + 3,
        r = rad(tv.a),
        a = rad(o.a)
      if ((o.x - tv.x) * Math.sin(r) + (o.z - tv.z) * Math.cos(r) <= gap) return false
      // Back off along the sofa's line just far enough (owners); only if that would reach the TV, go to it.
      const back = catalog.koala.d / 2 + 2 + catalog[o.id].d / 2 - ahead,
        x = o.x + Math.sin(s) * back,
        z = o.z + Math.cos(s) * back
      const tx = tv.x + Math.sin(r) * gap,
        tz = tv.z + Math.cos(r) * gap
      const q = catalog[o.id].d / 2,
        solid = [...__MODEL__.walls, ...__MODEL__.windows, __MODEL__.slider, ...__MODEL__.fixtures]
      const clear = ([px, pz]) => !solid.some(([l, t, R, b]) => px + q + 1 > l && px - q - 1 < R && pz + q + 1 > t && pz - q - 1 < b)
      let [x1, z1, a1] = (x - tv.x) * Math.sin(r) + (z - tv.z) * Math.cos(r) > gap ? [x, z, a] : [tx, tz, r + tau * Math.round((a - r) / tau)]
      // Too big to fit between the TV and the pulled-out seat: centred between the console and the seat's
      // front, slid along the console to the nearest glass or wall (owners).
      if (back > 0 && (x - tv.x) * Math.sin(r) + (z - tv.z) * Math.cos(r) <= gap &&
        (tx - sofa.x) * Math.sin(s) + (tz - sofa.z) * Math.cos(s) - q < catalog.koala.d / 2 + 2) {
        const front = (sofa.x + Math.sin(s) * catalog.koala.d / 2 - tv.x) * Math.sin(r) + (sofa.z + Math.cos(s) * catalog.koala.d / 2 - tv.z) * Math.cos(r),
          mid = (catalog[tv.id].d / 2 + front) / 2,
          l0 = (o.x - tv.x) * Math.cos(r) - (o.z - tv.z) * Math.sin(r),
          at = (l) => [tv.x + mid * Math.sin(r) + l * Math.cos(r), tv.z + mid * Math.cos(r) - l * Math.sin(r)]
        const reach = (d) => {
          let k = 0
          while (k < 120 && clear(at(l0 + d * (k + 1)))) k++
          return k
        }
        const up = reach(1),
          down = reach(-1)
        ;[x1, z1] = at(up < 120 || down < 120 ? l0 + (up <= down ? up : -down) : l0)
      }
      // For the bed it becomes a bedside table by the head (the chaise end, where the pillows are), a foot clear
      // of the bed and pushed out to the glass or wall: in One, centred on the big pane where the dog bed stood
      // (owners). Only if that clears the TV.
      if (mode === 2) {
        const hs = sofa.flip ? -1 : 1,
          f = catalog.koala.d / 2 + 14 + q
        const at = (k) => [sofa.x + hs * k * Math.cos(s) + f * Math.sin(s), sofa.z - hs * k * Math.sin(s) + f * Math.cos(s)]
        let k = catalog.koala.w / 2 - q
        while (k < catalog.koala.w / 2 + 12 && clear(at(k + 1))) k++
        const [bx, bz] = at(k)
        if ((bx - tv.x) * Math.sin(r) + (bz - tv.z) * Math.cos(r) > gap) [x1, z1, a1] = [bx, bz, a]
      }
      // Glide from wherever it stands now: the bed's spot differs from the daybed's.
      if (away) {
        m.userData.slide = [m.position.x, m.position.z, m.rotation.y, x1, z1, a1]
        m.userData.t = 0
      } else m.userData.slide = [o.x, o.z, a, m.position.x, m.position.z, m.rotation.y]
      set(m, away)
      return true
    })
  }
  const shadows = () =>
    contactMap(
      f,
      items.map((o, i) => {
        const m = group.children.find((c) => c.userData.item === i)
        return m && (m.position.x !== o.x || m.position.z !== o.z)
          ? { ...o, x: m.position.x, z: m.position.z, a: (m.rotation.y * 180) / Math.PI }
          : o
      }),
    )
  function set(o, on) {
    o.userData.target = on ? 1 : 0
    moving.add(o)
  }
  // The end nearer a wall stays put and the table grows away from it. Chairs ride with the halves; at 84 in
  // one sits at the far end. Going long, the far corner chair on one side slides up to the middle, the head
  // chair steps round the corner into its place, and the nearest other chair (the study chair) comes over to
  // the middle of the other side: six chairs, never seven (owners).
  function spread(top, X) {
    const o = items[top.userData.item],
      a = rad(o.a),
      c = Math.cos(a),
      s = Math.sin(a)
    // Open floor beyond one end of the table (dir ±1 along it) before a wall, glass or counter, up to 150 in.
    const reach = (dir) => {
      const solid = [...__MODEL__.walls, ...__MODEL__.windows, __MODEL__.slider, ...__MODEL__.fixtures]
      for (let k = 0; k < 150; k++)
        for (let v = -catalog.table.d / 2; v <= catalog.table.d / 2; v += 5) {
          const x = o.x + dir * k * c + v * s,
            z = o.z - dir * k * s + v * c
          if (solid.some(([l, t, r, b]) => x > l && x < r && z > t && z < b)) return k
        }
      return 150
    }
    // A flipped table grows the other way, toward the nearer obstacle (owners).
    const away = (top.userData.away ??= (reach(-1) <= reach(1) ? 1 : -1) * (o.flip ? -1 : 1)),
      cx = o.x + ((away * X) / 2) * c,
      cz = o.z - ((away * X) / 2) * s,
      k = clamp01((X - leafW) / leafW),
      spin = (from, to) => from + k * Math.atan2(Math.sin(to - from), Math.cos(to - from)),
      put = (m, u, v, rot) => {
        m.position.x = cx + u * c + v * s
        m.position.z = cz - u * s + v * c
        m.rotation.y = rot
      },
      { chairs, head, study } = top.userData,
      side = study?.side || 1,
      slide = head && chairs.find((c) => Math.sign(c.v) === -side && Math.sign(c.u) === Math.sign(head.u))
    poseTable(top, X)
    top.position.set(cx, 0, cz)
    for (const c of chairs) {
      const u = c.u + (Math.sign(c.u) * X) / 2
      put(c.m, c === slide ? u * (1 - k) : u, c.v, c.turn)
    }
    // The head chair backs off as the end comes out, then curves round the corner, clear of table and chairs.
    if (slide) {
      const u0 = head.u + (Math.sign(head.u) * X) / 2,
        u1 = slide.u + (Math.sign(slide.u) * X) / 2,
        cu = u0 + Math.sign(head.u) * 15
      put(
        head.m,
        (1 - k) ** 2 * u0 + 2 * k * (1 - k) * cu + k * k * u1,
        2 * k * (1 - k) * slide.v * (40 / 24) + k * k * slide.v,
        spin(head.turn, slide.turn),
      )
    } else if (head) put(head.m, head.u + (Math.sign(head.u) * X) / 2, head.v, head.turn)
    if (study) {
      // A chair from another room appears at the table rather than sliding through the walls.
      const x = cx + side * 24 * s,
        z = cz + side * 24 * c,
        t = study.d > 200 ? +(k > 0.5) : k
      study.m.position.x = study.x + (x - study.x) * t
      study.m.position.z = study.z + (z - study.z) * t
      const to = a + (side > 0 ? Math.PI : 0)
      study.m.rotation.y = study.turn + t * Math.atan2(Math.sin(to - study.turn), Math.cos(to - study.turn))
    }
    // Place settings follow the diners: one at the head at 84 in, one for each chair that comes to the middle.
    for (const [n, e] of [
      ['placeL', -1],
      ['placeR', 1],
    ]) {
      const set = kid(top, n)
      set.visible = !!head && e === away && k < 0.5
      set.position.x = (e * X) / 2
    }
    kid(top, 'setN').visible = k > 0.8 && !!((head && side > 0) || (study && side < 0))
    kid(top, 'setS').visible = k > 0.8 && !!((head && side < 0) || (study && side > 0))
  }
  // The chairs pulled up to this table, in its own frame (the one on its axis is at the head), and the nearest
  // other chair within 200 in, which joins when it goes long. Taken before it first moves.
  function seat(top) {
    if (top.userData.chairs) return
    const r = top.rotation.y,
      near = [],
      others = []
    for (const m of group.children) {
      if (items[m.userData.item]?.id !== 'chair') continue
      const dx = m.position.x - top.position.x,
        dz = m.position.z - top.position.z,
        u = dx * Math.cos(r) - dz * Math.sin(r),
        v = dx * Math.sin(r) + dz * Math.cos(r),
        one = { m, u, v, turn: m.rotation.y, x: m.position.x, z: m.position.z, d: Math.hypot(dx, dz) }
      ;(Math.abs(u) < 44 && Math.abs(v) < 44 ? near : others).push(one)
    }
    const head = near.find((c) => Math.abs(c.v) < 5),
      study = others.sort((a, b) => a.d - b.d)[0]
    top.userData.head = head
    top.userData.chairs = near.filter((c) => c !== head)
    if (study?.d < 240) top.userData.study = { ...study, side: Math.sign(study.v) || 1 }
  }
  function toggle(o) {
    if (o.userData.part === 'bedscreen') return bedTv()
    if (o.userData.part === 'glow' || o.userData.part === 'dim') {
      const on = kid(o.parent, 'dim').visible
      kid(o.parent, 'glow').visible = on
      kid(o.parent, 'dim').visible = !on
      const i = o.parent.userData.item
      if (/^(lamp|arc|tripod|lantern|column)$/.test(items[i].id)) f.uniforms.lamp.value.set(...(on ? glowAt(items[i]) : [-100, -100]))
      return
    }
    if (o.userData.part === 'arm') o = kid(o.parent, 'lid')
    const top = o.userData.part === 'table' ? o : o.parent?.userData.part === 'table' ? o.parent : null
    if (top) {
      const mode = (top.userData.mode = top.userData.mode ? 0 : 1)
      seat(top)
      const drive = kid(top, 'halfR')
      drive.userData.target = mode ? 1 : 0.5
      moving.add(drive)
      return
    }
    const sofa = o.userData.part === 'wanda' ? o : o.parent?.userData.part === 'wanda' ? o.parent : null
    if (!sofa) return set(o, !o.userData.target)
    const mode = (sofa.userData.mode = ((sofa.userData.mode || 0) + 1) % 3),
      pull = kid(sofa, 'pull'),
      topper = kid(sofa, 'topper')
    // Back to sofa: the bedding lifts off (and the table slides back) before the platform slides home.
    pull.userData.after = mode === 0 ? topper : null
    set(pull, mode > 0)
    set(topper, mode === 2)
    tables(mode, items[sofa.userData.item])
  }
  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    const busy = moving.size > 0
    for (const o of moving) {
      const u = o.userData
      if (u.after && moving.has(u.after)) continue
      const slow = u.part === 'pull' || u.part === 'topper' || u.slide ? 1.1 : u.part === 'halfR' ? 2 : 0.7
      u.t = (u.t || 0) < u.target ? Math.min(u.target, (u.t || 0) + dt / slow) : Math.max(u.target, (u.t || 0) - dt / slow)
      const e = u.t * u.t * (3 - 2 * u.t)
      if (u.part === 'lid') {
        const { a, y, z } = liftAt(e)
        o.position.set(0, y, z)
        for (const c of o.parent.children) if (c.userData.part === 'arm') c.rotation.x = a
      } else if (u.part === 'topper') {
        o.visible = u.t > 0
        o.position.y = wanda.seat + 14 * (1 - e)
        kid(o.parent, 'throws').visible = !o.visible
      } else if (u.part === 'pull') {
        o.position.z = wanda.slide * e
      } else if (u.part === 'halfR') {
        spread(o.parent, 2 * leafW * e)
        if (u.t === u.target) shadows()
      } else if (u.slide) {
        const [x0, z0, a0, x1, z1, a1] = u.slide
        o.position.set(x0 + (x1 - x0) * e, 0, z0 + (z1 - z0) * e)
        o.rotation.y = a0 + (a1 - a0) * e
        if (u.t === u.target) shadows()
      } else o.position.z = 13 * e
      if (u.t === u.target) moving.delete(o)
      renderer.relight()
    }
    return frame() || fade(now) || busy
  }
  return { group, update, mark, nextArt, video, type, toggle, step }
}
