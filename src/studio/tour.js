import * as T from 'three'
import { rooms, roomAt, catalog } from './catalog.js'
import { balcony } from './structure.js'
import { space, dist, corners, footprint } from './space.js'
import { visitor } from './visitor.js'
import { rad, V } from './mesh.js'
import { icon } from './icons.js'

const $ = (s) => document.querySelector(s)
const clamp = (x, l, h) => Math.max(l, Math.min(x, h))
const ease = (a, b, t) => a + (b - a) * (1 - Math.exp(-t))
const turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
const floor = new T.Plane(V(0, 1, 0), 0)
const center = { x: 258, z: 344 }
const pad = $('#pad'),
  stick = pad.firstElementChild
const mini = $('#mini canvas').getContext('2d')
function map(items, player) {
  const ctx = mini,
    p = __MODEL__
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, 220, 278)
  ctx.setTransform(0.53, 0, 0, 0.53, -27, -42)
  const fill = (r, c) => {
    ctx.fillStyle = c
    ctx.fillRect(r[0], r[1], r[2] - r[0], r[3] - r[1])
  }
  for (const r of p.floors) fill(r, '#eeeae0')
  fill(balcony, '#ddd9d0')
  for (const r of p.fixtures) fill(r, '#ccc6b8')
  for (const item of items)
    for (const b of footprint(item)) {
      ctx.beginPath()
      for (const a of corners(b)) ctx.lineTo(a.x, a.z)
      ctx.closePath()
      ctx.fillStyle = b.h < 1 ? '#a1967e27' : '#bfb5a5'
      ctx.fill()
    }
  for (const r of p.walls) fill(r, '#555b51')
  for (const r of [...p.windows, p.slider]) fill(r, '#9ebcb8')
  ctx.translate(player.x, player.z)
  ctx.rotate(player.yaw)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.arc(0, 0, 74, -2.27, -0.87)
  ctx.fillStyle = '#23776230'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, 0, 23, 0, Math.PI * 2)
  ctx.fillStyle = '#fff'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(0, 0, 19, 0, Math.PI * 2)
  ctx.fillStyle = '#135344'
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(0, -13)
  ctx.lineTo(10, 9)
  ctx.lineTo(0, 5)
  ctx.lineTo(-10, 9)
  ctx.fillStyle = 'white'
  ctx.fill()
}
export function tour(renderer, decor, ui) {
  const { walk, plan, f, scene, draw, gpu } = renderer
  const stage = gpu.domElement
  const person = visitor(f)
  person.root.userData.ignoreSun = true
  scene.add(person.root)
  const body = person.root
  const player = { x: 243, z: 352, yaw: 0.55, pitch: -0.154 }
  const orbit = { ...center, angle: -0.55, tilt: 1.02, zoom: 1, top: false, raised: true }
  let mode = 0,
    previous = 0,
    layout,
    nav,
    route = [],
    vx = 0,
    vz = 0,
    boom = 80,
    pull = 91,
    fov = 63,
    // Eye height in inches; [ and ] lower and raise it in both walking views (owners).
    eye = 63,
    angle = 0
  let dirty = true,
    last = 0,
    anim = 0,
    room = -1,
    width = 0,
    height = 0,
    dpr = 1
  let quality = 1.75,
    slow = 0
  // Use room centers for the labels and clear eye points for entering.
  const links = $('#roomLinks')
  const labels = [
    [280, 261, 'Living'],
    [369, 393, 'Kitchen'],
    [391, 158, 'Windows'],
    [137, 178, 'Primary'],
    [113, 291, 'Walk-in'],
    [141, 370, 'En suite'],
    [365, 521, 'Second bed'],
    [146, 454, 'Hall bath'],
    [186, 542, 'Entry'],
    [231, 453, 'Hall'],
    [267, 151, 'Balcony'],
  ].map(([x, z, small], i) => {
    const button = document.createElement('button')
    button.dataset.enterRoom = i
    button.setAttribute('aria-label', 'Enter ' + rooms[i].name)
    button.onclick = () => go(i)
    links.append(button)
    return { point: V(x, 1, z), small, name: rooms[i].name, button }
  })
  const keys = new Set(),
    pointers = new Map()
  const pointer = new T.Vector2(),
    ray = new T.Raycaster()
  let drag = null,
    pinch = null,
    thumb = null,
    joyX = 0,
    joyY = 0,
    lastTap = 0,
    markerTimer
  const resetMotion = () => {
    keys.clear()
    route = []
    vx = vz = 0
    joyX = joyY = 0
    thumb = null
    stick.style.transform = ''
  }
  function clearDrag() {
    pointers.clear()
    pinch = null
    if (drag?.item != null) ui.dragEnd(true)
    drag = null
  }
  function invalidate() {
    dirty = true
    if (!anim) anim = requestAnimationFrame(frame)
  }
  // Art Mode shows a new piece every 20 seconds.
  setInterval(() => decor.nextArt() && invalidate(), 20000)
  setInterval(() => decor.type() && invalidate(), 1100)
  function resize() {
    const rect = stage.getBoundingClientRect()
    width = rect.width
    height = rect.height
    if (width === 0 || height === 0) return
    dpr = Math.min(quality, devicePixelRatio, Math.sqrt(2300000 / (width * height)))
    renderer.resize(width, height, dpr)
    invalidate()
  }
  new ResizeObserver(resize).observe(stage)
  resize()
  function load(next) {
    layout = next
    nav = space(layout.items, renderer.doors.shut())
    const was = nav.nearest(player.x, player.z)
    Object.assign(player, was)
    resetMotion()
    invalidate()
  }
  function setMode(index) {
    clearDrag()
    resetMotion()
    if (mode < 2) previous = mode
    mode = index
    document.body.classList.toggle('plan', mode === 2)
    links.hidden = true
    $('#mini').hidden = mode === 2
    $('#overhead').hidden = mode !== 2
    $('#walls').hidden = mode !== 2
    $('#enter').hidden = mode !== 2 || ui.editing()
    $('#hint').innerHTML =
      mode === 2
        ? 'Drag to orbit · Scroll to zoom'
        : '<kbd>W A S D</kbd> &nbsp;Move &nbsp; · &nbsp; Drag to look &nbsp; · &nbsp; Tap a door to swing it'
    for (const b of document.querySelectorAll('[data-mode]'))
      b.setAttribute('aria-pressed', +b.dataset.mode === mode)
    if (mode === 1) {
      boom = pull
      angle = player.yaw
      player.pitch = clamp(player.pitch, -0.65, 0.37)
    }
    if (mode === 2) fit()
    invalidate()
  }
  function go(index, keepPlan = false) {
    const [x, z, tx, tz] = rooms[index].point
    const q = nav.nearest(x, z)
    resetMotion()
    Object.assign(player, q, {
      yaw: Math.atan2(tx - q.x, q.z - tz),
      pitch: index === 0 ? -0.203 : index === 5 || index === 7 ? -0.18 : -0.139,
    })
    boom = pull
    angle = player.yaw
    if (mode === 2 && !keepPlan) setMode(previous)
    if (keepPlan && mode === 2) focus(q, 1.5)
    invalidate()
  }
  function face(x, z, y, a, d) {
    if (mode !== 0) setMode(0)
    resetMotion()
    const s = Math.sin(a),
      c = Math.cos(a)
    let q,
      score = Infinity
    // Find a viewing position on this side of the wall. Sight lines can
    // cross a bed or low table, but never a partition or high cabinet.
    for (let v = 24; v <= 100; v += 3)
      for (let u = -48; u <= 48; u += 3) {
        const cost = Math.abs(v - d) + Math.abs(u) * 0.76
        if (cost >= score) continue
        const dx = s * v + c * u,
          dz = c * v - s * u
        if (!nav.free(x + dx, z + dz)) continue
        let clear = true
        for (let n = 2; n < v; n += 2)
          if (!nav.free(x + (dx * n) / v, z + (dz * n) / v, 1, 63)) {
            clear = false
            break
          }
        if (clear) {
          q = { x: x + dx, z: z + dz }
          score = cost
        }
      }
    if (!q) {
      ui.notify('No clear view of this wall')
      return
    }
    Object.assign(player, q, {
      yaw: Math.atan2(x - q.x, q.z - z),
      pitch: Math.atan2(y - eye, dist(q, { x, z })),
    })
    invalidate()
  }
  function fit() {
    if (mode === 2) {
      Object.assign(orbit, center, {
        zoom: 1,
        angle: orbit.top ? 0 : width < 570 ? -0.21 : -0.55,
        tilt: orbit.top ? Math.PI / 2 - 0.0001 : 1.02,
      })
      $('#overhead').textContent = orbit.top ? '3D' : '2D'
      $('#hint').textContent = orbit.top ? 'Tap a room · Drag to pan' : 'Drag to orbit · Scroll to zoom'
    } else {
      go(room < 0 ? 0 : room)
      fov = 63
      pull = 91
    }
    invalidate()
  }
  function focus(pos, zoom = 1.75, top = false) {
    if (top && !orbit.top) {
      orbit.top = true
      fit()
    }
    Object.assign(orbit, { x: pos.x, z: pos.z, zoom })
    invalidate()
  }
  function zoom(ratio) {
    if (mode === 0) fov = clamp(fov / ratio, 39, 82)
    if (mode === 1) pull = clamp(pull * ratio ** -1, 44, 116)
    if (mode === 2) orbit.zoom = clamp(orbit.zoom * ratio, 0.58, 5.5)
    invalidate()
  }
  function setPlan() {
    const { x, z, angle: a, tilt: t, zoom } = orbit
    // Fit to projected corners, reserving clear space for the mode and style bars.
    const c = Math.abs(Math.cos(a)),
      s = Math.abs(Math.sin(a))
    const w = 393 * c + 505 * s,
      h = (505 * c + 393 * s) * Math.sin(t) + 80 * Math.cos(t)
    const full = orbit.raised && !orbit.top
    renderer.setWalls(full)
    $('#walls').setAttribute('aria-pressed', full)
    $('#walls').hidden = orbit.top
    for (const m of decor.group.children) if (m.userData.art != null) m.visible = full
    const tray = $('#bottom')
    const lift = tray.offsetHeight ? Math.max(0, height - tray.offsetTop - tray.offsetHeight - 18) : 0
    const footer = tray.offsetHeight + lift + (width < 660 ? 53 : 0)
    const usable = Math.max(height * 0.45, height - 90 - footer)
    const unit = Math.max(w / (width * 0.93), (h + (full ? 23 : 0)) / usable) / zoom
    const v = (unit * height) / 2,
      u = (unit * width) / 2
    const shift = ((footer + 16 - 72) * unit) / 2
    plan.left = -u
    plan.right = u
    plan.top = v - shift
    plan.bottom = -v - shift
    const target = V(x, full ? 46 : 19, z)
    plan.position
      .copy(target)
      .add(V(Math.sin(a) * Math.cos(t), Math.sin(t), Math.cos(a) * Math.cos(t)).multiplyScalar(1300))
    plan.lookAt(target)
    plan.updateProjectionMatrix()
    plan.updateMatrixWorld()
    const marker = V(player.x, 1, player.z).project(plan),
      pin = $('#enter')
    pin.hidden = ui.editing() || Math.abs(marker.x) > 0.965 || Math.abs(marker.y) > 0.97
    pin.style.left = (marker.x * 0.5 + 0.5) * width + 'px'
    pin.style.top = (0.5 - marker.y * 0.5) * height + 'px'
    pin.style.setProperty('--yaw', player.yaw + orbit.angle + 'rad')
    links.hidden = !orbit.top || ui.editing() || unit > 1.68
    if (!links.hidden) {
      const compact = unit > 0.9
      links.classList.toggle('compact', compact)
      for (const { point, button, small, name } of labels) {
        const q = point.clone().project(plan)
        const x = (q.x + 1) * width * 0.5
        const y = (1 - q.y) * height * 0.5
        const label = compact ? small : name
        const half = (compact ? 8 : 10) + label.length * (compact ? 3 : 3.5)
        const nearPin =
          Math.abs(q.x - marker.x) * width * 0.5 < half + 20 && Math.abs(q.y - marker.y) * height < 70
        button.hidden =
          nearPin ||
          x < half ||
          x > width - half ||
          y < 92 ||
          y > height - footer - 40 ||
          (width > 660 && x > width - 78 - half && Math.abs(y - height / 2) < 130)
        if (button.hidden) continue
        if (button.textContent !== label) button.textContent = label
        button.style.left = x + 'px'
        button.style.top = y + 'px'
      }
    }
  }
  function pan(dx, dy) {
    const scale = (plan.right - plan.left) / width,
      c = Math.cos(orbit.angle),
      s = Math.sin(orbit.angle)
    dy /= Math.sin(orbit.tilt)
    orbit.x = clamp(orbit.x - (dx * c + dy * s) * scale, 20, 500)
    orbit.z = clamp(orbit.z - (dy * c - dx * s) * scale, 50, 630)
  }
  let facing = 0
  function move(dt) {
    const p = player,
      x = p.x,
      z = p.z
    const key = (k) => (keys.has(k) ? 1 : 0)
    const turnKey = key('ArrowRight') - key('ArrowLeft')
    let fw = key('KeyW') - key('KeyS') + key('ArrowUp') - key('ArrowDown') - joyY
    let side = key('KeyD') - key('KeyA') + joyX
    if (fw || side || turnKey) route = []
    p.yaw += turnKey * dt * 1.86
    if (route.length) {
      const to = route[0],
        d = dist(p, to)
      const step = Math.min(d, 63 * dt)
      if (d > 0) {
        p.yaw += turn(p.yaw, Math.atan2(to.x - x, z - to.z)) * (1 - Math.exp(-dt * 7))
        nav.move(p, ((to.x - x) * step) / d, ((to.z - z) * step) / d)
      }
      if (d < 0.12 || step >= d) route.shift()
      else if (dist(p, { x, z }) < 0.001) route = []
    } else {
      const v = (key('ShiftLeft') || key('ShiftRight') ? 86 : 55) / Math.max(1, Math.hypot(fw, side))
      const s = Math.sin(p.yaw),
        c = Math.cos(p.yaw)
      vx = ease(vx, (fw * s + side * c) * v, dt * 17)
      vz = ease(vz, (side * s - fw * c) * v, dt * 17)
      if (Math.hypot(vx, vz) < 0.1) vx = vz = 0
      nav.move(p, vx * dt, vz * dt)
    }
    const length = Math.hypot(p.x - x, p.z - z)
    facing = length > 0.05 ? Math.atan2(p.x - x, z - p.z) : p.yaw
    return length
  }
  function setWalk(dt, distance, time) {
    const { x, z, pitch, yaw } = player,
      s = Math.sin(yaw),
      c = Math.cos(yaw)
    const mobile = width < height
    walk.fov = mode === 1 ? (mobile ? 76 : 65) : fov + (mobile ? 13 : 0)
    walk.updateProjectionMatrix()
    if (mode === 0) {
      walk.position.set(x, eye, z)
      walk.rotation.set(pitch, -yaw, 0, 'YXZ')
      body.visible = false
      f.uniforms.actor.value.set(-100, -100)
      return false
    }
    const target = clamp(78 - pitch * 40, 53, 87)
    // Sweep the boom from the player's shoulders, stopping before the nearest
    // wall, glass, high cabinet or tall furnishing. Retract immediately, ease out.
    let max = pull
    for (let d = 2; d <= pull; d += 1.5) {
      if (!nav.free(x - s * d, z + c * d, 3.5, 54 + ((target - 54) * d) / pull)) {
        max = Math.max(0, d - 2)
        break
      }
    }
    boom = Math.min(max, ease(boom, max, dt * 7))
    const close = clamp(1 - boom / 44, 0, 1)
    const y = Math.min(92, target + (87 - target) * close + eye - 63)
    walk.position.set(x - s * boom, y, z + c * boom)
    const tilt = -0.415 + (pitch + 0.15) * 0.68
    const highAngle = -Math.atan2(y - 65, boom) - 0.045 + 0.39 * close
    walk.rotation.set(tilt + (highAngle - tilt) * close, -yaw, 0, 'YXZ')
    angle += turn(angle, facing) * (1 - Math.exp(-dt * 10))
    body.position.set(x, 0, z)
    body.visible = true
    f.uniforms.actor.value.set(x, z)
    const moving = person.pose(distance, dt, angle, time)
    return moving || Math.abs(max - boom) > 0.02 || Math.abs(turn(angle, facing)) > 0.002
  }
  // Hints (owners): a faint dot and word over each thing you can tap while it's in view, until you tap it;
  // the tap presses the hint away and the piece glints once.
  const hintEls = new Map(),
    hintBox = new T.Box3(),
    glint = f.shader({}, { highlight: { value: 0.35 } }),
    words = { tv: 'Art', walltv: 'Art', easeltv: 'Art', coffee: 'Lift', koala: 'Bed', table: 'Extend', lamp: 'Light', arc: 'Light', tripod: 'Light', lantern: 'Light', grashoppa: 'Light', column: 'Light', night: 'Light', dressertv: 'TV' }
  let seen,
    switches,
    nearSwitch = null,
    hintsAt = 0,
    hintWait = 0
  try {
    seen = new Set(JSON.parse(localStorage.getItem('studio.hints')) || [])
  } catch {
    seen = new Set()
  }
  function hints(now) {
    const box = $('#hints')
    box.hidden = mode === 2 || ui.editing()
    if (box.hidden) return
    // Positions follow every frame; whether something's in the way is checked a few times a second.
    const check = now - hintsAt > 150,
      r = stage.getBoundingClientRect(),
      eye = walk.getWorldPosition(V()),
      live = new Set()
    if (check) hintsAt = now
    // One more pass after the view settles, so a hint is never left showing (or hidden) on a stale check.
    else hintWait ||= setTimeout(() => {
      hintWait = 0
      anim ||= requestAnimationFrame(frame)
    }, 160)
    // Learned per kind of thing (tap one lamp and the lamps stop hinting), drawn per piece.
    const place = (key, word, obj, top, mine, learn = key) => {
      if (seen.has(learn)) return
      hintBox.setFromObject(obj)
      const at = hintBox.getCenter(V())
      if (top) at.y = top === true ? hintBox.max.y + 3 : top
      const d = at.distanceTo(eye),
        p = at.clone().project(walk)
      let el = hintEls.get(key)
      if (!el) {
        el = document.createElement('span')
        el.className = 'hint off'
        el.textContent = word
        box.append(el)
        hintEls.set(key, el)
      }
      live.add(key)
      const inView = d < 330 && p.z < 1 && Math.abs(p.x) < 0.95 && Math.abs(p.y) < 0.95
      if (!inView) el.classList.add('off')
      else if (check) {
        ray.set(eye, at.clone().sub(eye).normalize())
        const h = visibleHit()
        el.classList.toggle('off', !!h && h.distance < d - 8 && !mine(h.object))
      }
      el.style.transform = `translate(${r.left + ((p.x + 1) / 2) * width}px, ${r.top + ((1 - p.y) / 2) * height}px)`
    }
    for (const m of decor.group.children) {
      const i = m.userData.item,
        word = words[layout.items[i]?.id]
      // The table's candles would lift its hint off into the air.
      if (word)
        place(layout.items[i].id + i, word, m, word === 'Extend' ? catalog.table.h + 3 : true, (o) => o.userData.item === i, words[layout.items[i].id])
    }
    // Every switch does the same thing, so only the nearest one in view gets a hint.
    switches ||= renderer.doors.leaves.flatMap((leaf, i) =>
      renderer.doors.light(i) ? [{ leaf, i, at: hintBox.setFromObject(leaf).getCenter(V()) }] : [],
    )
    if (check) {
      nearSwitch = null
      const ahead = switches
        .filter((w) => {
          const p = w.at.clone().project(walk)
          return p.z < 1 && Math.abs(p.x) < 0.95 && Math.abs(p.y) < 0.95 && w.at.distanceTo(eye) < 330
        })
        .sort((a, b) => a.at.distanceTo(eye) - b.at.distanceTo(eye))
      for (const w of ahead) {
        ray.set(eye, w.at.clone().sub(eye).normalize())
        const h = visibleHit()
        if (!h || h.object === w.leaf || h.distance > w.at.distanceTo(eye) - 8) {
          nearSwitch = w
          break
        }
      }
    }
    const near = nearSwitch
    if (near) place('switch', 'Light', near.leaf, false, (o) => o === near.leaf)
    for (const [key, el] of hintEls) if (!live.has(key)) el.classList.add('off')
  }
  function pressHint(key, learn, meshes) {
    const el = hintEls.get(key)
    if (el) {
      el.classList.add('pressed')
      setTimeout(() => el.remove(), 400)
      hintEls.delete(key)
    }
    if (!seen.has(learn)) {
      seen.add(learn)
      try {
        localStorage.setItem('studio.hints', JSON.stringify([...seen]))
      } catch {}
    }
    const lit = meshes.filter((o) => o.isMesh && o.material === f.solid)
    for (const o of lit) o.material = glint
    setTimeout(() => {
      for (const o of lit) if (o.material === glint) o.material = f.solid
      invalidate()
    }, 180)
  }
  const itemMeshes = (i) => {
    const out = []
    decor.group.traverse((o) => o.userData.item === i && out.push(o))
    return out
  }
  function frame(now) {
    anim = 0
    if (!layout || !width || !height) return
    const elapsed = (now - last) / 1000
    const dt = clamp(elapsed, 0.001, 0.045)
    last = now
    // Sustained missed frames on mobile reduce resolution, never walk speed.
    if (elapsed > 0.027 && elapsed < 0.18) slow++
    else slow = Math.max(0, slow - 2)
    if (slow > 17 && dpr > 0.9) {
      slow = 0
      quality = Math.max(0.9, dpr * 0.78)
      resize()
    }
    let active = decor.step(now)
    if (mode === 2) {
      setPlan()
      body.visible = false
      f.uniforms.actor.value.set(-100, -100)
    } else {
      for (const m of decor.group.children) m.visible = true
      const distance = move(dt)
      active = setWalk(dt, distance, now / 1000) || route.length || keys.size || thumb !== null || vx || vz || active
      if (renderer.doors.step(dt)) {
        renderer.relight()
        active = true
      }
      map(layout.items, player)
    }
    const next = roomAt(player.x, player.z)
    if (next !== room || dirty) {
      room = next
      const short = [
        'Living',
        'Kitchen',
        'Windows',
        'Primary',
        'Walk-in',
        'En suite',
        'Second',
        'Bath',
        'Entry',
        'Hall',
        'Balcony',
      ]
      const name =
        width < 380
          ? short[room]
          : width < 560
            ? [
                'Living room',
                'Kitchen',
                'Windows',
                'Primary',
                'Walk-in',
                'En suite',
                'Second',
                'Hall bath',
                'Entry',
                'Hall',
                'Balcony',
              ][room]
            : rooms[room].name
      if ($('#room').textContent !== name) $('#room').textContent = name
    }
    hints(now)
    if (active || dirty) draw(mode === 2)
    dirty = false
    if (active) invalidate()
  }
  function cast(x, y) {
    const r = stage.getBoundingClientRect()
    pointer.set(((x - r.left) / width) * 2 - 1, 1 - (2 * (y - r.top)) / height)
    ray.setFromCamera(pointer, mode === 2 ? plan : walk)
    return ray.ray.intersectPlane(floor, V())
  }
  function visibleHit() {
    const objects = mode === 2 ? decor.group.children : scene.children
    const hits = ray.intersectObjects(objects, true)
    for (const h of hits) {
      if (!h.object.visible || h.object === f.sky) continue
      let a = h.object.parent
      while (a && a.visible) a = a.parent
      if (a) continue
      return h
    }
    return null
  }
  // The Frame TV's panel (above its stand) changes the art when tapped.
  const onScreen = (h) => {
    const id = layout.items[h?.object.userData.item]?.id
    return id === 'walltv' ? h.point.y > 44 : id === 'easeltv' ? h.point.y > 26 : id === 'tv' && h.point.y > catalog.tv.h + 1.6
  }
  function pick() {
    const data = visibleHit()?.object.userData
    return data && (data.item != null || data.art != null) ? data : null
  }
  function walkTo(pos) {
    const q = nav.nearest(pos.x, pos.z)
    if (dist(q, pos) > 31) return false
    const path = nav.path(player, q)
    if (!path.length) return false
    resetMotion()
    route = path
    invalidate()
    return true
  }
  function tap(e) {
    const pos = cast(e.clientX, e.clientY)
    if (ui.editing()) {
      const selected = pick()
      if (selected) {
        ui.select(selected)
        return
      }
      ui.deselect()
      return
    }
    const hit = mode === 2 ? null : visibleHit()
    const item = hit?.object.userData.item
    if (item != null && (hit.object.userData.part || onScreen(hit)))
      pressHint(layout.items[item].id + item, words[layout.items[item].id], itemMeshes(item))
    if (hit?.object.userData.part) {
      decor.toggle(hit.object)
      invalidate()
      return
    }
    if (onScreen(hit)) {
      decor.video()
      invalidate()
      return
    }
    const door = hit?.object.userData.door
    if (door != null) {
      if (renderer.doors.light(door)) pressHint('switch', 'switch', [hit.object])
      // Light switches flip the flat between daylight and lamp-lit evening.
      if (renderer.doors.toggle(door) === 'light') $('#light').click()
      nav = space(layout.items, renderer.doors.shut())
      Object.assign(player, nav.nearest(player.x, player.z))
      route = []
      invalidate()
      return
    }
    if (!pos) return
    if (mode === 2) {
      if (!nav.free(pos.x, pos.z)) return
      Object.assign(player, { x: pos.x, z: pos.z })
      if (performance.now() - lastTap < 410) setMode(previous)
      lastTap = performance.now()
    } else if ((visibleHit()?.point.y ?? Infinity) > 1.1 || !walkTo(pos)) return
    const marker = $('#point')
    marker.style.left = e.clientX + 'px'
    marker.style.top = e.clientY + 'px'
    marker.hidden = false
    clearTimeout(markerTimer)
    markerTimer = setTimeout(() => (marker.hidden = true), 550)
    invalidate()
  }
  function gesture() {
    const [a, b] = pointers.values()
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }
  }
  stage.onpointerdown = (e) => {
    if (e.button > 2) return
    stage.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.size > 1) {
      if (drag?.item != null) ui.dragEnd(true)
      drag = null
      pinch = gesture()
      return
    }
    const { clientX: x, clientY: y } = e
    drag = { x, y, x0: x, y0: y, pan: e.shiftKey || e.button !== 0 }
    if (mode === 2 && ui.editing() && !drag.pan) {
      const pos = cast(x, y),
        hit = pick()
      if (hit?.item != null && pos) {
        const o = layout.items[hit.item]
        Object.assign(drag, { item: hit.item, offsetX: o.x - pos.x, offsetZ: o.z - pos.z })
      }
    }
  }
  let hoverDoor = null
  function hover(e) {
    let door = null
    // Only leaves are tested per move; the full scene is cast just to confirm one isn't hidden behind a wall.
    if (e && mode !== 2 && !ui.editing()) {
      cast(e.clientX, e.clientY)
      const live = decor.group.children.filter((m) => /^(tv|walltv|easeltv|coffee|koala|table|lamp|arc|tripod|lantern|grashoppa|column|night|dressertv)$/.test(layout.items[m.userData.item]?.id))
      if (ray.intersectObjects([...renderer.doors.leaves, ...live]).length) {
        const hit = visibleHit()
        door = hit?.object.userData.door ?? (onScreen(hit) || hit?.object.userData.part ? -1 : null)
      }
    }
    if (door === hoverDoor) return
    hoverDoor = door
    renderer.doors.hover(door === -1 ? null : door)
    stage.style.cursor = door == null ? '' : 'pointer'
    invalidate()
  }
  stage.onpointerleave = () => hover(null)
  stage.onpointermove = (e) => {
    if (!pointers.size && e.pointerType === 'mouse') hover(e)
    if (!pointers.has(e.pointerId)) return
    const x = e.clientX,
      y = e.clientY
    pointers.set(e.pointerId, { x, y })
    if (pinch && pointers.size >= 2) {
      const next = gesture()
      if (pinch.d > 1 && next.d > 1) zoom(next.d / pinch.d)
      if (mode === 2) pan(next.x - pinch.x, next.y - pinch.y)
      pinch = next
      invalidate()
      return
    }
    if (!drag) return
    if (!drag.moved && Math.hypot(x - drag.x0, y - drag.y0) < 4) return
    drag.moved = true
    const dx = x - drag.x,
      dy = y - drag.y
    if (mode === 2) {
      if (drag.item != null) {
        const pos = cast(x, y)
        if (pos) ui.drag(drag.item, pos.x + drag.offsetX, pos.z + drag.offsetZ)
      } else if (drag.pan || orbit.top) pan(dx, dy)
      else {
        orbit.angle -= dx * 0.0065
        orbit.tilt = clamp(orbit.tilt + dy * 0.004, 0.38, 1.544)
      }
    } else {
      route = []
      player.yaw -= dx * (e.pointerType === 'touch' ? 0.006 : 0.0042)
      player.pitch = clamp(player.pitch + dy * 0.0038, mode === 1 ? -0.78 : -1.32, mode === 1 ? 0.49 : 1.18)
    }
    drag.x = x
    drag.y = y
    invalidate()
  }
  function release(e, cancel = false) {
    if (!pointers.has(e.pointerId)) return
    pointers.delete(e.pointerId)
    const old = drag
    pinch = null
    drag = null
    if (old?.moved && old.item != null) ui.dragEnd(cancel)
    else if (old && !cancel && !old.moved && !old.pan) tap(e)
  }
  stage.onpointerup = (e) => release(e)
  stage.onpointercancel = stage.onlostpointercapture = (e) => release(e, true)
  stage.oncontextmenu = (e) => e.preventDefault()
  stage.onwheel = (e) => {
    e.preventDefault()
    zoom(Math.exp(clamp(-e.deltaY * 0.0017, -0.26, 0.26)))
  }
  function joystick(e) {
    if (e.pointerId !== thumb) return
    const r = pad.getBoundingClientRect(),
      x = (e.clientX - r.left - r.width / 2) / 35,
      y = (e.clientY - r.top - r.height / 2) / 35
    const s = Math.max(1, Math.hypot(x, y))
    joyX = x / s
    joyY = y / s
    stick.style.transform = 'translate(' + joyX * 32 + 'px,' + joyY * 32 + 'px)'
    invalidate()
  }
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId)
    thumb = e.pointerId
    joystick(e)
  }
  pad.onpointermove = joystick
  pad.onpointerup =
    pad.onpointercancel =
    pad.onlostpointercapture =
      (e) => {
        if (thumb !== e.pointerId) return
        joyX = joyY = 0
        thumb = null
        stick.style.transform = ''
        invalidate()
      }
  function keydown(e) {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.composedPath()[0]?.closest?.('input,select,textarea,[contenteditable]') ||
      $('#guide').open
    )
      return
    const k = e.code
    if (mode !== 2 && (k === 'BracketLeft' || k === 'BracketRight')) {
      e.preventDefault()
      eye = clamp(eye + (k === 'BracketRight' ? 6 : -6), 15, 93)
      ui.notify(`Eye height ${Math.floor(eye / 12)}′${eye % 12}″`)
      invalidate()
      return
    }
    if (mode !== 2 && /^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(k)) {
      e.preventDefault()
      keys.add(k)
      invalidate()
    }
  }
  window.addEventListener('keydown', keydown)
  window.addEventListener('keyup', (e) => {
    keys.delete(e.code)
    invalidate()
  })
  window.addEventListener('blur', () => {
    resetMotion()
    clearDrag()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetMotion()
    else invalidate()
  })
  $('#light').onclick = (e) => {
    const day = f.uniforms.daylight
    day.value = 1 - day.value
    e.currentTarget.innerHTML = icon(day.value ? 'sun' : 'moon')
    ui.notify(day.value ? 'Daylight' : 'Golden hour')
    invalidate()
  }
  $('#plus').onclick = () => zoom(1.16)
  $('#minus').onclick = () => zoom(1 / 1.16)
  $('#fit').onclick = fit
  $('#enter').onclick = () => setMode(previous)
  $('#walls').onclick = () => {
    orbit.raised = !orbit.raised
    invalidate()
  }
  $('#overhead').onclick = () => {
    orbit.top = !orbit.top
    fit()
  }
  $('#mini').onclick = () => setMode(2)
  $('#modes').onclick = (e) => {
    const b = e.target.closest('[data-mode]')
    if (b) setMode(+b.dataset.mode)
  }
  $('#shot').onclick = () => {
    draw(mode === 2)
    stage.toBlob((blob) => {
      if (!blob) {
        ui.notify('Could not save this view')
        return
      }
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = 'Apartment.png'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 3000)
    })
  }
  setMode(0)
  return {
    get mode() {
      return mode
    },
    get room() {
      return room
    },
    player,
    load,
    go,
    face,
    fit,
    focus,
    setMode,
    resetMotion,
    clearDrag,
    invalidate,
    walkTo,
  }
}
