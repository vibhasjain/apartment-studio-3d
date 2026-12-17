export const palettes = [
  {
    name: 'Flax & oak',
    sofa: 0xd3c5ad,
    wood: 0x936441,
    accent: 0xa35033,
    second: 0x667a62,
    base: 0xe4d5ba,
    ink: 0x4d4537,
  },
  {
    name: 'Chalk & ash',
    sofa: 0xeee9dd,
    wood: 0xc19f76,
    accent: 0x97927a,
    second: 0xbeb09c,
    base: 0xe6dfcf,
    ink: 0x76634c,
  },
  {
    name: 'Jade & spice',
    sofa: 0x14605a,
    wood: 0x884a29,
    accent: 0xbc4326,
    second: 0xe6a13c,
    base: 0xf1d7a3,
    ink: 0x203f3e,
  },
  {
    name: 'Clay & walnut',
    sofa: 0xb15e41,
    wood: 0x65402b,
    accent: 0xe8ac4e,
    second: 0x435743,
    base: 0xe0c696,
    ink: 0x53362a,
  },
  {
    name: 'Harbor blue',
    sofa: 0x385272,
    wood: 0xa97c55,
    accent: 0xb8654d,
    second: 0x9ca8aa,
    base: 0xeae0d0,
    ink: 0x303d53,
  },
]
export const catalog = {}
function add(id, name, group, dims) {
  const [w, d, h] = dims || __SIZES__[id]
  catalog[id] = { id, name, group, w, d, h, measured: !!__SIZES__[id] }
}
add('andes', 'Andes sofa', 'Sofas')
add('tiffany', 'Tiffany sofa', 'Sofas')
add('koala', 'Wanda sectional', 'Sofas')
// Wanda's sofa without the chaise (owners).
add('wanda', 'Wanda sofa', 'Sofas', [__SIZES__.koala[0], 39, __SIZES__.koala[2]])
add('daybed', 'Kaliko daybed', 'Sofas')
add('penn', 'Penn lounge chair', 'Seats')
add('eames', 'Eames lounge chair', 'Seats', [33, 33, 37])
add('ottoman', 'Eames ottoman', 'Seats', [26, 21, 17])
add('chair', 'Canteen chair', 'Seats')
add('bench', 'Bamboo bench', 'Seats')
add('pouf', 'Pleated ottoman', 'Seats', [23, 23, 16])
// Backless Aalto-style counter stool: a Ø15 in birch seat with a cognac leather pad, three bent legs and a
// footring; 26 in seat for the 36 in island (owners).
add('stool', 'Aalto counter stool', 'Seats', [17, 17, 26])
// Lulu and Georgia's Juniper chaise (39 W × 60 D × 33.5 H in, 18 in seat) in Wanda's sage, for lying down to
// watch TV (owners).
add('chaise', 'Juniper chaise', 'Seats', [39, 60, 33.5])
// A low oak frame with rounded corners, a cushion and a bolster round three sides, Thuma-style, sized for a
// 40 lb dog (owners).
add('dogbed', 'Dog bed', 'Seats', [48, 26, 12])
add('coffee', 'Coffee table', 'Tables')
add('side', 'Mae Bean table', 'Tables')
add('night', 'Round nightstand', 'Tables')
add('round', 'Travertine drum', 'Tables', [32, 32, 15])
// IKEA LISTERBY round coffee table, oak veneer: 90 cm across, 37 cm high; light, easy to move (owners).
add('listerby', 'LISTERBY round table', 'Tables', [35.4, 35.4, 14.6])
// A light rectangular coffee table (120 × 60 cm, 36 cm high): thin oak top, slim steel frame (owners).
add('airy', 'Light coffee table', 'Tables', [47.2, 23.6, 14.2])
add('table', 'Dining table', 'Tables')
add('bistro', 'Pedestal table', 'Tables', [37, 37, 29])
add('desk', 'Writing desk', 'Tables')
// Behind Wanda (owners): its feet stand in the 5 in gap to the island; the top rests on its back frame, behind the cushions (furnish.js).
add('ledge', 'Sofa-back shelf', 'Tables', [96, 4.8, 30])
add('bed', 'Sadie king + Casper', 'Beds')
add('double', 'Upholstered double', 'Beds', [57, 79, 39])
add('queen', 'Upholstered queen', 'Beds', [62, 82, 42])
add('tv', 'Amelia + 65″ Frame TV', 'Storage')
add('console', 'Amelia credenza', 'Storage', __SIZES__.tv)
// Samsung The Frame 85″ (75 × 42.9 × 1.1 in), wall-mounted with the white bezel, a soundbar under it (owners).
add('walltv', 'Frame 85″ on the wall', 'Storage', [75, 2.2, 47])
// The 65″ Frame low on a simple four-legged oak easel, a soundbar under it (owners' photo).
add('easeltv', 'Frame 65″ on an easel', 'Storage', [52, 17, 59])
add('books', 'BILLY bookcase', 'Storage')
add('dresser', 'Akina dresser', 'Storage')
add('dressertv', 'Akina + 65″ TV', 'Storage', __SIZES__.dresser)
add('shoe', 'BISSA cabinet', 'Storage')
add('plant', 'Bird of paradise', 'Objects', [17, 17, 65])
add('cactus', 'San Pedro cactus', 'Objects', [15, 15, 58])
add('olive', 'Olive tree', 'Objects', [22, 22, 68])
add('lamp', 'Opal floor lamp', 'Objects', [15, 15, 63])
add('arc', 'Arc floor lamp', 'Objects', [15, 15, 82])
add('tripod', 'Tripod floor lamp', 'Objects', [20, 20, 60])
add('lantern', 'Paper lantern', 'Objects', [16, 16, 36])
add('column', 'Paper column lamp', 'Objects', [10, 10, 56])
// GUBI Gräshoppa floor lamp (Greta Grossman): 125 cm high, Ø15 cm cone shade, a slim splayed tripod (owners).
add('grashoppa', 'Gräshoppa floor lamp', 'Objects', [15, 15, 49.2])
add('rug', 'Woven rug', 'Rugs', [102, 80, 0.36])
add('runner', 'Hall runner', 'Rugs', [29, 89, 0.32])
add('smallrug', 'Kilim', 'Rugs', [70, 50, 0.32])
// Shown as One (index 5), Two (index 0), Three (index 6) and Four (index 7), never the original working names (owners).
export const styles = ['Two', 'Minimal', 'Eclectic', 'Live & work', 'Unfurnished', 'One', 'Three', 'Four']
export const prints = ['Tuvstarr', 'Sudden shower', 'Medusae', 'Kajikazawa', 'Rhinoceros', 'Skeleton spectre', 'Concentric circles', 'Almond blossom', 'Luchador rojo', 'Luchador turquesa', 'Luchador rosa', 'Impression, sunrise', 'Adulthood', 'Birch forest', 'Surprised!', 'Crow and blossom', 'Cystoseira', 'Pearl earring', 'La Goulue', 'Strolling', 'Supremus 55', 'La Grande Jatte', 'American flamingo', 'Castle and sun']
// Anchors on solid walls only. Keep frames clear of glazing, cabinetry and doors. Every frame is centred at
// 60 in so the art lines up across the flat; only the piece over the TV sits higher (owners).
export const walls = [
  ['Living · pier', 441.65, 337.3, -90, 36, 27, 60],
  ['Living · north', 352.5, 132.7, 0, 27, 40, 60],
  ['Living · windows', 441.65, 210.8, -90, 14, 18, 60],
  ['Living · media', 208.78, 229, 90, 56, 31, 60],
  ['Hall', 208.78, 371, 90, 34, 43, 60],
  ['Entry', 162, 498, 0, 40, 32, 60],
  ['Primary · bed', 74, 175, 90, 53, 34, 60],
  ['Primary · dresser', 201.83, 171, -90, 34, 41, 60],
  ['Primary · south', 117, 252.72, 180, 41, 32, 60],
  ['Second · bed', 381, 584.37, 180, 49, 32, 60],
  ['Second · east', 441.65, 556, -90, 27, 36, 60],
  ['Second · north', 361, 452.7, 0, 39, 27, 60],
  // Centred on the hall wall between the two doors (z 314–453), 8 in apart, clear of the thermostat at 347 (owners).
  ['Hall · left', 208.78, 360.6, 90, 15, 15, 60],
  ['Hall · middle', 208.78, 383.6, 90, 15, 15, 60],
  ['Hall · right', 208.78, 406.6, 90, 15, 15, 60],
  ['Kitchen · by the fridge', 276.35, 402.25, 180, 26, 32, 60],
  ['Living · over the TV', 208.78, 229, 90, 56, 31, 76],
  ['Second · by the door', 285.8, 506.97, 180, 24, 30, 60],
  ['Shoe nook · back', 149.9, 584.37, 180, 20, 27, 60],
  // Shoe nook sides, forward of the shoe wardrobe's doors (owners).
  ['Shoe nook · left', 127.98, 559, 90, 16, 21, 60],
  ['Shoe nook · right', 171.85, 559, -90, 16, 21, 60],
  ['Entry · by the laundry', 252.67, 521, -90, 24, 30, 60],
  ['Primary bath · north', 129.65, 331.3, 0, 32, 28, 60],
  ['Primary bath · east', 201.85, 366, -90, 24, 24, 60],
  ['Hall bath · south', 158.25, 490.97, 180, 42, 28, 60],
  ['Hall bath · over the toilet', 128.4, 415.6, 0, 16, 22, 60],
  ['Primary bath · over the toilet', 119.5, 408.67, 180, 16, 20, 60],
  // The balcony's end wall over the daybed, centred on its wood panel (z 126.7–176.5) (owners).
  ['Balcony', 209.5, 151.6, 90, 24, 32, 60],
]
export const rooms = [
  { name: 'Living room', point: [246, 372, 307, 207] },
  { name: 'Kitchen', point: [315, 385, 419, 404] },
  { name: 'Window corner', point: [345, 165, 425, 133] },
  { name: 'Primary bedroom', point: [180, 246, 114, 163] },
  { name: 'Walk-in closet', point: [142, 294, 86, 282] },
  { name: 'Primary bath', point: [174, 350, 132, 403] },
  { name: 'Second bedroom', point: [289, 479, 407, 533] },
  { name: 'Hall bath', point: [180, 469, 114, 444] },
  { name: 'Entry', point: [166, 524, 239, 505] },
  { name: 'Hall', point: [231, 468, 230, 300] },
  { name: 'Balcony', point: [311, 148, 252, 224] },
]
export function roomAt(x, z) {
  if (z > 495 && x < 257) return 8
  if (x < 205) return z > 412 ? 7 : z > 328 ? 5 : z > 256 && x < 157 ? 4 : 3
  if (z > 449 && x > 256) return 6
  if (z > 402 && x < 298) return 9
  if (z > 345 && x >= 298) return 1
  if (z < 179 && x < 330) return 10
  if (z < 204 && x >= 330) return 2
  return 0
}
const sleep = [
  ['bed', 114.5, 175, 90],
  ['night', 85, 124],
  ['night', 85, 226],
  ['dressertv', 192.5, 173, -90],
  // A slim paper column in the corner beyond the dresser, clear of the mirror (owners).
  ['column', 196.5, 106],
  ['rug', 132, 175, 90],
  ['daybed', 381, 568, 180],
  ['desk', 368, 463.5],
  ['chair', 368, 486, 180],
  ['smallrug', 377, 530],
  // The bench backs onto the shoe wardrobe's plinth (architecture.js); no BISSAs (owners).
  ['bench', 149.8, 564.1, 180],
]
// Its window end stays level with Two's TV console, clear of the corner; it grows toward the kitchen, the
// head chair on that end, and the study chair makes six when it goes long (owners).
const dining = [
  ['table', 397, 243, 90, true],
  ...[-1, 1].flatMap((s) => [228, 258].map((z) => ['chair', 397 + s * 24, z, -90 * s])),
  ['chair', 397, 284, 180],
]
// The window corner in both layouts: the desk in the north window's alcove, the lamp in the corner beside it,
// the Penn by the east window with its ottoman (owners).
const corner = [
  ['desk', 402.5, 118.5],
  ['chair', 402.5, 141, 180],
  ['lamp', 434.5, 114],
  ['cactus', 366, 142],
  ['penn', 424, 190, -90],
  ['pouf', 395, 190],
]
// The same in both (owners): the daybed on the balcony looking out, slid as far left as the wall allows so the
// outswinging door clears it (its sweep reaches x ≈ 294), a plant in the corner in front of it; the guest room
// gets a queen.
const outside = [
  ['daybed', 248.5, 161, 180],
  ['plant', 218.5, 136],
  ['queen', 381, 544, 180],
  ['night', 336, 575],
  ['night', 426, 575],
]
const two = [
  ['rug', 273, 235, 90],
  ['tv', 217.6, 229, 90],
  // Wanda's chaise by the glass; the light round LISTERBY in the L, in front of the seat, not the big coffee
  // table (too cramped); it slides toward the TV for the lounger and the bed (owners).
  ['listerby', 256, 262],
  ['koala', 295, 247, -90, true],
  // Snug in the corner where the TV wall meets the glass (owners).
  ['lamp', 215.5, 189],
  ...dining,
  // No lounger or ottoman in Two's corner: the Penn's spot gets an olive tree. The corner by the island gets
  // Three's arc lamp and bird of paradise, and the counter Three's two stools (owners).
  ...corner.filter(([id]) => !['penn', 'pouf', 'cactus'].includes(id)),
  ['arc', 433, 336],
  ['plant', 415, 337],
  ['stool', 344, 348],
  ['stool', 368, 348],
  ['olive', 427, 186],
  ...outside,
  // One rug only, in the living room; none under the beds (owners).
  ...sleep.filter(([id]) => !['daybed', 'desk', 'chair', 'smallrug', 'rug'].includes(id)),
]
const minimal = [
  ['tiffany', 325, 266, 180],
  ['smallrug', 327, 225],
  ['round', 322, 222],
  ['plant', 428, 146],
  ['console', 217.6, 227, 90],
  ['bistro', 399, 301],
  ['chair', 369, 301, 90],
  ['chair', 429, 301, -90],
  ['bed', 114.5, 175, 90],
  ['side', 86, 122],
  ['double', 378, 544.5, 180],
  ['dresser', 367, 461.6],
]
const salon = [
  ['rug', 280, 234, 90],
  ['console', 217.6, 229, 90],
  ['koala', 295, 252, -90],
  ['round', 244, 235],
  ['pouf', 246, 301],
  ['lamp', 220, 191],
  ['plant', 432, 118],
  ['plant', 221, 389],
  ['penn', 395, 149, -25],
  ['smallrug', 399, 171, 90],
  ['side', 425, 176],
  ['books', 276, 397, 180],
  ['runner', 231, 441],
  ...dining,
  // Eclectic keeps its plant in the bedroom corner instead of the column lamp.
  ...sleep.filter(([id]) => id !== 'column'),
  ['plant', 188, 116],
  ['pouf', 422, 539],
]
const work = [
  ['desk', 430.6, 166, -90],
  ['chair', 405, 166, 90],
  ['plant', 389, 117],
  ['books', 364, 138],
  ['rug', 285, 244],
  ['andes', 282, 262, 180],
  ['coffee', 290, 220],
  ['lamp', 217, 193],
  ['penn', 231, 221, 60],
  ['bistro', 397, 273],
  ['chair', 367, 273, 90],
  ['chair', 427, 273, -90],
  ['books', 277, 397, 180],
  ...sleep,
]
// Wanda's back to the island, tucked 4 in under the counter's overhang (owners), chaise toward the windows, TV
// floating ahead of it, table along the long glass.
const lounge = [
  ['rug', 386, 266],
  ['koala', 386, 318, 180, true],
  // The 65″ Frame on the same low oak easel as Four, soundbar under it, not the console (owners).
  ['easeltv', 386, 218],
  // No coffee table for now; a wooden shelf behind Wanda for remotes and drinks instead (owners).
  ['ledge', 386, 355, 180],
  // One's window corner (owners): no lounge chair, the olive tree as in Two; the floor lamp back in its corner
  // by the desk (no cactus), the gap between the TV and the wall left clear.
  ...corner.filter(([id]) => !['penn', 'pouf', 'cactus'].includes(id)),
  ['olive', 427, 186],
  // A light round coffee table in the middle of the L, close enough to eat at; for the lounger and the bed it
  // backs off just far enough (owners).
  ['listerby', 368, 276],
  // End-on to the glass, centred on it, 4 in off it at 84 in; it grows toward the kitchen (owners). Two chairs
  // a side and one at the head; going long the head chair moves to a side and the study chair joins.
  ['table', 267.25, 217.4, 90],
  ...[201.4, 233.4].flatMap((z) => [
    ['chair', 243.25, z, 90],
    ['chair', 291.25, z, -90],
  ]),
  ['chair', 267.25, 258.4, 180],
  // A tripod lamp in the corner where the TV wall meets the glass, by the table; no two lamps alike (owners).
  ['tripod', 218, 191.5],
  ...outside,
  // One rug only, in the living room; none under the beds (owners).
  ...sleep.filter(([id]) => !['daybed', 'desk', 'chair', 'smallrug', 'rug'].includes(id)),
]
// Three (owners, experimental): One's dining, no console; an 85″ Frame centred on the wall behind the table
// (glass at z 181 to the bedroom door at 278), no lamp in that corner. Wanda without her chaise (not
// interactive here) faces it from the far glass, a chaise longue on her left for lying
// down. No shelf behind her, no olive.
const three = [
  ...lounge.filter(([id]) => !['rug', 'koala', 'easeltv', 'ledge', 'listerby', 'dogbed', 'tripod', 'olive'].includes(id)),
  ['walltv', 208.9, 229, 90],
  // The rug turned along the sofa, the coffee table well out in front of it (owners).
  ['rug', 375, 229, 90],
  ['wanda', 420, 229, -90],
  // A light rectangular coffee table, not the heavy lift-top or the round one (owners).
  ['airy', 362, 229, 90],
  ['chaise', 406, 300, -90],
  // The Penn off the chaise's foot, turned toward the coffee table, not squeezed beside the sofa (owners).
  ['penn', 350, 302, 155],
  // Two backless stools tucked under the island's overhang on the open counter, clear of the sink (owners).
  ['stool', 344, 348],
  ['stool', 368, 348],
  // The corner by the espresso machine: an arc lamp reaching over the chaise, a bird of paradise beside it.
  ['arc', 433, 336],
  ['plant', 415, 337],
]
// Four (owners, experimental): Three with the 65″ Frame off the wall and on a floor easel (not the console), standing
// between the dining table and Wanda, facing her, a chunk back from her (owners): about 9 ft from the sofa, not
// 16. The dining table slides 9 in toward the wall, ~30 in from its edge to the wall and to the console's back.
// The round LISTERBY, not the rectangular table (owners), with a ~24 in walk on every side so you can loop right
// round it (owners): the easel 8 in back toward the table, the LISTERBY halfway between it and Wanda. No Penn (no
// room to walk round it); the skeleton back over the table.
const four = [
  ...three
    .filter(([id]) => !['walltv', 'penn', 'rug', 'airy'].includes(id))
    .map(([id, x, ...rest]) => (['table', 'chair'].includes(id) && x < 300 ? [id, x - 9.25, ...rest] : [id, x, ...rest])),
  ['easeltv', 309, 229, 90],
  ['rug', 381, 229, 90],
  ['listerby', 359, 229],
]
const arrangements = [two, minimal, salon, work, [], lounge, three, four]
// Each print is cropped to the shape of the wall it hangs on in layouts Two and One (prints.js).
// The same art in both, bar the TV wall (owners): Two hangs the skeleton over the TV, One beside the table.
// No bookcase in the kitchen (owners): Tuvstarr hangs by the fridge in both.
// No art in the shoe nook: the wardrobe doors swing open across its side walls (owners).
const shared = [
  [27, 15],
  [15, 0],
  [11, 11],
  [10, 12],
  [17, 13],
  [5, 14],
  [21, 18],
  [22, 19],
  [23, 20],
  [24, 21],
  [25, 22],
  [26, 23],
  [0, 6],
  [1, 1],
  [2, 2],
  [12, 8],
  [13, 9],
  [14, 10],
  [6, 3],
  [8, 7],
  [9, 4],
]
const hangs = [
  [...shared, [16, 5]],
  [
    [3, 1],
    [6, 0],
    [9, 5],
  ],
  [
    [0, 4],
    [1, 5],
    [2, 3],
    [3, 2],
    [4, 0],
    [5, 5],
    [6, 1],
    [8, 2],
    [9, 0],
    [10, 3],
    [11, 2],
  ],
  [
    [0, 5],
    [2, 4],
    [4, 3],
    [6, 2],
    [9, 5],
  ],
  [],
  [...shared, [3, 5]],
  shared,
  [...shared, [3, 5]],
]
export function fresh(i) {
  return {
    palette: [0, 1, 2, 3, 0, 4, 4, 4][i],
    items: arrangements[i].map(([id, x, z, a = 0, flip]) => ({ id, x, z, a, ...(flip && { flip }) })),
    art: Object.fromEntries(hangs[i]),
  }
}
