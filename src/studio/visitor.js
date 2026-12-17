import * as T from 'three'
import { Batch, CLOTH, VELVET, METAL, brass } from './mesh.js'

// The rig faces local -Z. Dimensions, stride and camera all use plan inches.
export function visitor(f) {
  const coat = 0xbc5834,
    rib = 0x994828,
    skin = 0xa7684a,
    denim = 0x283a45,
    hair = 0x312420
  const root = new T.Group(),
    body = new T.Group()
  root.add(body)
  function joint(parent, x, y, z, make) {
    const m = new Batch()
    make(m)
    const part = m.mesh(f.solid)
    parent.add(part)
    part.position.set(x, y, z)
    return part
  }
  const torso = joint(body, 0, 35, 0, (m) => {
    m.oval(0, -0.2, 0.05, 13.6, 9, 9, denim, CLOTH)
    m.turn(
      0,
      0,
      0,
      [
        [0, 0.25],
        [6.6, 0.25],
        [6.95, 1.4],
        [7.42, 2.4],
        [7.4, 3.1],
        [6.7, 6],
        [6.4, 9],
        [7.25, 14],
        [7.51, 16.5],
        [7, 18.1],
        [5.7, 18.75],
        [3, 19.5],
        [2, 19.7],
      ],
      coat,
      CLOTH,
      0.63,
    )
    m.turn(
      0,
      0,
      0,
      [
        [6.85, 0.08],
        [7, 1.9],
        [7.25, 2.1],
      ],
      rib,
      CLOTH,
      0.64,
    )
    m.cyl(0, 20.8, -0.16, 2.19, 4.4, skin, 0, 2.16)
    m.cyl(0, 19.65, 0, 3.19, 1.8, rib, CLOTH, 2.95, 28, 0, 0, 0.93)
  })
  const head = joint(torso, 0, 21, 0, (m) => {
    m.oval(0, 4.5, -0.38, 7.3, 9.4, 8.1, skin)
    m.oval(0, 5.74, 0.62, 8.24, 8.65, 8.19, hair, VELVET)
    m.oval(0, 5.4, 3.72, 5.59, 5, 3.16, 0x271b17, VELVET)
    m.oval(0, 8.6, 4.44, 5.58, 5.3, 5.61, hair, CLOTH)
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.91,
        z = Math.sqrt(1 - (x * x) / 14)
      m.tube(
        [
          [x, 8.68, -1.4],
          [x * 1.17, 9.03 * z, -0.26],
          [x * 1.3, 7.86 * z, 3 * z],
          [x * 0.47, 7.1, 4.23],
        ],
        0.34,
        0x3a2a21,
        CLOTH,
      )
    }
    for (const s of [-1, 1]) {
      m.oval(s * 3.46, 3.87, -0.1, 1.1, 2.2, 1.45, skin)
      m.oval(s * 3.66, 3.11, -0.32, 0.46, 0.51, 0.46, brass, METAL)
      m.oval(s * 1.56, 4.07, -4, 0.67, 0.35, 0.28, hair)
    }
    m.oval(0, 3.24, -4.22, 0.86, 1.21, 0.83, skin)
  })
  const limbs = [-1, 1].map((s) => {
    const arm = joint(torso, s * 7.14, 16.53, 0, (m) => {
      m.oval(0, -0.19, 0, 4.67, 4.95, 5.08, coat, CLOTH)
      m.turn(
        0,
        0,
        0,
        [
          [1.8, -12.8],
          [2.03, -12.2],
          [2.14, -11.1],
          [1.89, -10.4],
          [2.29, -9.1],
          [2.4, -2],
          [2.25, 0.41],
        ],
        coat,
        CLOTH,
      )
    })
    arm.rotation.z = s * 0.107
    const elbow = joint(arm, 0, -11.65, 0, (m) => {
      m.oval(0, 0, 0, 4.08, 4, 4, coat, CLOTH)
      m.turn(
        0,
        0,
        0,
        [
          [1.41, -9.5],
          [1.86, -8.65],
          [2.17, -7.9],
          [2.01, -7.42],
          [2.22, -6.68],
          [2.08, -3.4],
          [1.89, 0],
        ],
        coat,
        CLOTH,
      )
      m.cyl(0, -9.53, 0, 1.46, 1.7, rib, CLOTH, 1.66)
      m.oval(0, -12.39, 0, 2.1, 5.5, 3.01, skin)
      m.oval(-s * 0.65, -12.19, -1.19, 1.17, 2.52, 1.4, skin)
    })
    const hip = joint(body, s * 3.32, 34.55, 0, (m) => {
      m.turn(
        0,
        0,
        0,
        [
          [2.04, -16.8],
          [2.45, -15.41],
          [2.75, -11.9],
          [3.53, -6.4],
          [3.61, -1],
          [3.16, 1.8],
        ],
        denim,
        CLOTH,
        1.11,
      )
    })
    hip.rotation.z = s * 0.031
    const knee = joint(hip, 0, -15.8, 0, (m) => {
      m.oval(0, 0, 0, 4.85, 5, 5.23, denim, CLOTH)
      m.turn(
        0,
        0,
        0,
        [
          [1.94, -15.44],
          [2.09, -14.72],
          [1.83, -13.6],
          [1.93, -10.4],
          [2.4, -6.4],
          [2.49, -4.2],
          [2.36, 0],
        ],
        denim,
        CLOTH,
        1.09,
      )
      m.cyl(0, -14.76, 0, 2.05, 1.42, 0x435059, CLOTH)
    })
    const foot = joint(knee, 0, -15.5, 0, (m) => {
      m.box(0, -2.34, -1.96, 4.45, 1.47, 9.4, 0xece3d3, 0, 0.7)
      m.box(0, -1.16, -2.19, 4.34, 2.38, 8.8, 0xc6b396, CLOTH, 1.11)
      m.oval(0, -0.21, -0.3, 4.26, 4.67, 5.95, 0xb79f7f, CLOTH)
      m.box(0, 0, 2.24, 2, 1.14, 0.4, rib)
      for (let j = 0; j < 3; j++) m.box(0, -0.16 + j * 0.28, -4 + j * 0.69, 2.41, 0.38, 0.42, 0xece5d8)
    })
    return { arm, elbow, hip, knee, foot, s }
  })
  let phase = 0,
    weight = 0
  function pose(distance, dt, yaw, time) {
    weight += (Math.min(1, distance / (dt * 37 + 0.001)) - weight) * (1 - Math.exp(-dt * 13))
    phase += (distance * Math.PI) / 23
    root.rotation.y = -yaw
    torso.rotation.y = Math.cos(phase) * 0.105 * weight
    torso.rotation.x = -0.038 - 0.059 * weight
    body.position.y = 0.08 + 0.11 * Math.sin(time * 2.35) + (Math.abs(Math.cos(phase)) * 0.8 - 0.57) * weight
    head.rotation.y = -torso.rotation.y * 0.66
    head.rotation.x = 0.036 + 0.028 * Math.sin(phase * 2) * weight
    for (const { s, arm, elbow, hip, knee, foot } of limbs) {
      const v = Math.sin(phase) * s,
        forward = Math.max(0, Math.cos(phase) * s)
      hip.rotation.x = 0.043 + (v * 0.36 + forward * 0.28) * weight
      knee.rotation.x = -0.09 - (0.08 + 0.62 * forward) * weight
      foot.rotation.x = -hip.rotation.x - knee.rotation.x - 0.23 * forward * weight
      arm.rotation.x = -0.14 - v * 0.4 * weight
      elbow.rotation.x = 0.25 + weight * (0.11 - v * 0.08)
    }
    return weight > 0.002
  }
  return { root, pose }
}
