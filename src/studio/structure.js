// All dimensions and coordinates are inches. X = plan right, Z = plan down.
// Heights and cabinet internals are inferred from the tour. No new wall cuts.
export const H = 108,
  DOOR = 94
export const baths = [
  [73, 330.3, 202.8, 409.7],
  [86.1, 414.6, 202.8, 492],
]
export const balcony = [207.8, 126.7, 329.1, 176.5]
export const soffits = [
  [299, 337, 442.6, 446.7, 96],
  [207.8, 353, 299, 403.2, 96],
  [207.8, 403.2, 253.7, 497, 96],
  [127, 497, 253.7, 585.4, 96],
  [73, 330.3, 202.8, 409.7, 96],
  [86.1, 414.6, 202.8, 492, 96],
  [159.3, 253.7, 202.8, 325.3, 96],
  [73, 258.7, 154.3, 325.3, 96],
  [312.9, 556, 442.6, 585.4, 96],
]
export const vanities = [
  [143, 387.7, 201.5, 409.7],
  [144, 414.6, 202, 436.6],
]
export const toilets = [
  [111, 382, 128, 409.7],
  [119, 414.6, 136, 442.6],
]
export const storage = [
  [73, 258.7, 154.3, 271],
  [73, 271, 85, 313.3],
  [73, 313.3, 154.3, 325.3],
  [258.7, 513, 270.7, 585.4],
  [270.7, 573.4, 307.9, 585.4],
  [177.8, 573.4, 212.4, 585.4],
  [221, 553, 250, 585.4],
  [281.5, 408.2, 294, 446.7],
]
// Fixed obstacles and their heights, shared by camera, navigation and lighting.
export function solids(p) {
  const [shower, tub, island, a, b] = p.fixtures
  return [
    ...p.walls.map((r) => [...r, H]),
    // Window 4 is the balcony door from the window nook; the long slider run is fixed glass.
    ...p.windows.filter((_, i) => i !== 4).map((r) => [...r, H]),
    [...p.slider, H],
    [207.8, 124, 329.1, 127, 44],
    [122, 506.1, 127, 541.8, DOOR],
    [207.8, 126.7, 209.5, 176.5, H],
    // The cabinets, not the counter: a sofa back tucks under its 9 in overhang (owners).
    [island[0], 357.5, island[2], island[3], 36],
    [...a, 36],
    [...b, 36],
    [299, 421, 359.2, 446.7, 96],
    [395, 423, 418.1, 446.7, 36],
    // The shoe wardrobe on its plinth, behind the entry bench.
    [127, 570.65, 172.8, 585.4, 96],
    [...shower, 78],
    [...tub, 77],
    ...vanities.map((r) => [...r, 34]),
    ...toilets.map((r) => [...r, 30]),
    ...storage.map((r) => [...r, 85]),
  ]
}
