# AGENTS.md: turning this studio into someone's home

You are working on a walkable three.js apartment. The one in the repo is an example, a real two-bedroom flat modelled at true size. Your job is usually to **replace it with the user's own place**, keeping the engine, the look and the quality bar. Read this whole file before you change anything.

## What the user gives you, and what to ask for

Work from whatever they have, best first:

1. **A floor plan with dimensions** (an agent's or landlord's PDF, a Measure Square / magicplan / RoomPlan export, a photo of a sketch with measurements). This sets the walls, doors and windows. Without real dimensions everything else is guesswork, so ask for at least the overall size of each room.
2. **A walkthrough video**, which shows finishes, cabinet layout, door swings, window divisions, ceiling drops and where the light comes from.
3. **Photos**: one per room from the doorway, plus close-ups of the kitchen, bathrooms and windows.
4. **Their furniture**: a list with width × depth × height and a photo or product link for each piece. Product pages give exact sizes; use those.
5. **Ceiling height, door height, window sill height**, if known. Otherwise estimate from the video and say which numbers are estimates.

Ask once for whatever is missing and blocking, then build. Don't wait for perfect inputs: say in your notes which numbers you measured and which you guessed.

## How the code is laid out

Everything is in **inches**. X runs right across the plan, Z runs down the plan (south), Y is up. Origin is the plan's top-left.

| File | What it holds | Changes for a new home? |
|---|---|---|
| `data/plan.json` | The measured plan: `walls` (8-point outlines whose bounding box is the wall), `windows` and `openings` (rectangles cut through walls), `doors` (swing arcs), `fixtures` (tubs etc.), `rooms` (labels and nominal sizes for the 2D plan), `bounds` | **Yes, replaced entirely** |
| `data/furniture.json` | Real product sizes (w, d, h) for the owned pieces | Yes |
| `scripts/measure.mjs` | Reads the two JSON files at build time, unions the walls, cuts openings, builds the floor outline. The `floors` rectangles and the `inventory` name map are hand-written for this flat | Yes: new floor rectangles, new inventory map |
| `src/studio/structure.js` | Ceiling height `H`, door height, bathrooms, balcony, ceiling drops (`soffits`), vanities, toilets, built-in storage, and `solids()`, the fixed obstacles shared by camera collision, navigation and lighting | **Yes, rewritten for the new layout** |
| `src/studio/architecture.js` | The built-in fittings as geometry: kitchen cabinets and appliances, window frames and sliders, bathrooms, closets, mirrors, mouldings, all at this flat's coordinates | **Yes, the biggest job.** Keep the helpers, move or replace the fittings |
| `src/studio/catalog.js` | `palettes` (material colour sets), the furniture `catalog` (`add(id, label, group, [w, d, h])`), `rooms` (name plus a camera point `[x, z, lookX, lookZ]`), `roomAt(x, z)` (which room a point is in), the layouts (`arrangements`: lists of `[id, x, z, angle]`), art anchors | Yes |
| `src/studio/furnish.js` | How each catalog piece is built (sofas, beds, tables, lamps, TV, plants…) and its tap behaviours | Mostly reuse; add builders for new kinds of furniture |
| `src/studio/space.js` | Footprints, overlap checks, `placeNear`, and the walkable-space grid | No |
| `src/studio/tour.js`, `visitor.js`, `render.js`, `finish.js`, `mesh.js` | Camera and walking, the avatar, renderer and contact shadows, materials and textures, the batched mesh builder | No, unless you're changing the engine |
| `src/studio/prints.js` | Wall art atlas and the desk screens | Optional |
| `src/main.js` | UI wiring: layout picker, Redesign drawer, room menu, saving layouts in `localStorage` | Rarely; the page title and loading text are in `public/index.html` |
| `scripts/surfaces.py` | Generates wood grain, flooring and the distant skyline (Pillow, NumPy, SciPy) | Re-run if you change floors or the view |
| `scripts/bake.sh` + `probes.cpp` + `lighting.mjs` | Bakes indirect light from the fixed structure into `public/light.webp` (clang++, ImageMagick) | **Re-run after any change to walls, windows or `solids()`** |
| `scripts/check/thumbs.mjs` | Renders the catalog and layout thumbnails in `public/thumb/` | Re-run after changing furniture or layouts |

## The order to build a new home

1. **Plan in.** Redraw the user's plan into `data/plan.json`, same shape as now. Walls are rectangles of real thickness; every door and window is a rectangle that overlaps the wall it cuts. Check against the source: overall width and depth, each room's inside size, every opening's position. Add `rooms` labels.
2. **Floors.** Rewrite the `floors` rectangles in `scripts/measure.mjs` so they cover every room, closet and alcove, with no gaps and nothing outside the walls.
3. **Structure.** Rewrite `structure.js`: ceiling height, bathrooms, ceiling drops, built-ins, and `solids()`.
4. **Fittings.** Rework `architecture.js` room by room, starting with the kitchen. Reuse its helpers (cabinet runs, interiors, mirrors, window frames). Match the video for finishes, handles, splits and door swings.
5. **Rooms.** Update `rooms` and `roomAt()` in `catalog.js` so every point in the home maps to the right room name, and every room has a camera point that stands in open floor.
6. **Furniture.** Put the user's pieces in `data/furniture.json` and the `inventory` map in `measure.mjs`, add catalog entries at true size, and write builders in `furnish.js` for any new kind of piece.
7. **Layouts.** Write one to four arrangements in `catalog.js`. Keep one empty (unfurnished) as the reference. Leave at least 30 in walkways (36 in is better) and a clear swing for every door.
8. **Bake and regenerate**: `sh scripts/bake.sh`, `npm run thumbs`, and `python3 scripts/surfaces.py` if you changed floors or the view.
9. **Build and check** (below), then look at the screenshots yourself.

Do one step at a time and look at it in the browser before going on. A wrong wall found after the furniture is in costs much more.

## Quality bar (the point of this repo)

These are what make it feel like a place rather than a demo. Hold every change to them:

- **True size.** Every wall, opening and piece of furniture is at its measured or product size. Never scale a model to fit; move it instead.
- **No broken surfaces.** No gaps where walls meet floors or ceilings, no z-fighting (two faces in the same plane flickering), no faces missing from the inside, no furniture sinking into walls, floors or other pieces. Anything you can walk around is closed on all sides you can see.
- **Nothing floats and nothing clips.** Feet on the floor, art on solid wall (never over glass, cabinets or a door swing), rugs under furniture, lamps on surfaces.
- **Walkable.** From the entry you can reach every room, closet and alcove in first person, and the camera never passes through a wall or ends up inside furniture. `npm test` checks placement and reachability for every layout.
- **Lit like a home.** Re-bake light after structural changes, or the shadows will be in the wrong places.
- **Phone first-class.** It must run smoothly and read well at 390 × 844. The renderer lowers resolution on slow frames, never walking speed.
- **Pictures are never distorted.** Art and textures keep their aspect ratio; crop, never stretch.
- **One look.** New furniture and fittings use the existing palettes and materials (`catalog.js` palettes, `mesh.js` finishes), not one-off colours.

## Checks before you call it done

```sh
npm run build
npm test                                # placement and reachability, every layout
SHOTS=.tmp npm run test:browser         # Chromium + WebKit, desktop + phone, every layout
```

Then **open the screenshots in `.tmp/` and look at them**: wrong proportions, floating or clipped pieces, flicker, black faces and missing walls don't show up in tests. Also walk the home yourself in a real browser (`npx serve public`): every room, both bathrooms, into the closets, out onto the balcony.

If `npm test` fails after you change the plan, update the test's expectations in `scripts/check/studio.test.mjs` only when the new home really is different there, never to silence a real overlap or an unreachable room.

## Shipping

`public/` is the whole site. Any static host works. To change the tab title, icon or loading text, edit `public/index.html`. If it's going online, add Open Graph tags (`og:title`, `og:description`, `og:image` at 1200 × 630 with an absolute URL) and a favicon of the user's own.
