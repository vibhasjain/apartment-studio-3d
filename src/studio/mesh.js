import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// One indexed draw per movable object, regardless of its number of parts.
// RGB is authored in display space. The fourth channel selects the finish.
export const PAINT = 0,
  OAK = 1,
  WOOD = 2,
  CLOTH = 3,
  STONE = 4,
  METAL = 5,
  EMIT = 6,
  TILE = 7,
  VELVET = 8,
  LEAF = 9,
  GLASS = 10,
  REFLECT = 11,
  GRAIN = 12,
  SCREEN = 13,
  WEAVE = 14
export const steel = 0xb1b6b5,
  black = 0x242623,
  white = 0xf7f5ee,
  brass = 0xb68b50
export const V = (x, y, z) => new T.Vector3(x, y, z)
export const rad = (a) => (a * Math.PI) / 180
const unit = new T.BoxGeometry()
const ball = new T.SphereGeometry(0.5, 16, 12)
const cache = new Map()
function keep(key, create) {
  if (!cache.has(key)) cache.set(key, create())
  return cache.get(key)
}
export function color(hex) {
  if (typeof hex === 'string') hex = parseInt(hex.replace('#', ''), 16)
  return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]
}
export function shade(hex, a) {
  let [r, g, b] = color(hex).map((n) => Math.min(255, Math.floor(n * a)))
  return r * 65536 + g * 256 + b
}
export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const mat = (x, y, z, rx = 0, ry = 0, rz = 0) =>
  new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, 'YXZ')).setPosition(x, y, z)
export class Batch {
  constructor() {
    this.pos = []
    this.norm = []
    this.index = []
    this.tone = []
    this.uv = []
    this.frame = new T.Matrix4()
  }
  at(x, y, z, yaw, draw, rx = 0, rz = 0) {
    const old = this.frame
    this.frame = old.clone().multiply(mat(x, y, z, rx, yaw, rz))
    draw(this)
    this.frame = old
  }
  add(geo, m, c, kind = 0, warp) {
    const offset = this.pos.length / 3
    const q = this.frame.clone().multiply(m),
      nm = new T.Matrix3().getNormalMatrix(q)
    const { position: p, normal: n, uv } = geo.attributes,
      a = V(),
      b = V()
    const [r, g, blue] = color(c)
    for (let i = 0; i < p.count; i++) {
      a.fromBufferAttribute(p, i)
      b.fromBufferAttribute(n, i)
      if (warp) warp(a, b, i)
      a.applyMatrix4(q)
      b.applyNormalMatrix(nm)
      this.pos.push(a.x, a.y, a.z)
      this.norm.push(b.x, b.y, b.z)
      this.tone.push(r, g, blue, kind)
      this.uv.push(uv.getX(i), uv.getY(i))
    }
    const ix = geo.index
    for (let i = 0; i < (ix ? ix.count : p.count); i++) this.index.push(offset + (ix ? ix.getX(i) : i))
  }
  box(x, y, z, w, h, d, c, k = 0, r = 0, rot = 0, rx = 0, rz = 0, warp) {
    if (w <= 0 || h <= 0 || d <= 0) return
    const transform = mat(x, y, z, rx, rot, rz)
    if (r) {
      const key = [w, h, d, r].join(',')
      const geo = keep(key, () => new RoundedBoxGeometry(w, h, d, r > 1 ? 2 : 1, r))
      this.add(geo, transform, c, k, warp)
    } else this.add(unit, transform.scale(V(w, h, d)), c, k, warp)
  }
  rect([l, t, r, b], lo, hi, c, k = 0, radius = 0) {
    this.box((l + r) / 2, (hi + lo) / 2, (t + b) / 2, r - l, hi - lo, b - t, c, k, radius)
  }
  oval(x, y, z, w, h, d, c, k = 0, rx = 0, ry = 0, rz = 0, warp) {
    this.add(ball, mat(x, y, z, rx, ry, rz).scale(V(w, h, d)), c, k, warp)
  }
  cyl(x, y, z, r, h, c, k = 0, top = r, n = 24, rx = 0, rz = 0, depth = 1) {
    const ratio = top / r
    this.add(
      keep('c' + ratio + 'x' + n, () => new T.CylinderGeometry(ratio, 1, 1, n)),
      mat(x, y, z, rx, 0, rz).scale(V(r, h, r * depth)),
      c,
      k,
    )
  }
  rod(start, end, r, c, k = 0, r2 = r, n = 10) {
    const a = V(...start),
      b = V(...end),
      delta = b.clone().sub(a)
    const q = new T.Quaternion().setFromUnitVectors(V(0, 1, 0), delta.clone().normalize())
    const m = new T.Matrix4().compose(a.lerp(b, 0.5), q, V(r, delta.length(), r))
    this.add(
      keep('c' + r2 / r + 'x' + n, () => new T.CylinderGeometry(r2 / r, 1, 1, n)),
      m,
      c,
      k,
    )
  }
  tube(points, r, c, k = 0) {
    const path = new T.CatmullRomCurve3(points.map((p) => V(...p)))
    this.add(new T.TubeGeometry(path, points.length * 3, r, 8, false), new T.Matrix4(), c, k)
  }
  turn(x, y, z, points, c, k = 0, ratio = 1, n = 32) {
    this.add(
      new T.LatheGeometry(
        points.map(([r, h]) => new T.Vector2(r, h)),
        n,
      ),
      mat(x, y, z).scale(V(1, 1, ratio)),
      c,
      k,
    )
  }
  mesh(material) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3))
    g.setAttribute('normal', new T.Float32BufferAttribute(this.norm, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    g.setAttribute('tone', new T.Uint8BufferAttribute(this.tone, 4, false))
    g.setIndex(this.index)
    g.computeBoundingSphere()
    return new T.Mesh(g, material)
  }
}
