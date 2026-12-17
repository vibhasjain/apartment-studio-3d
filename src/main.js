import { rendererFor } from './studio/render.js'
import { furnish } from './studio/furnish.js'
import { tour } from './studio/tour.js'
import { catalog, styles, rooms, walls, prints, palettes, roomAt, fresh } from './studio/catalog.js'
import { issue, placeNear } from './studio/space.js'
import { icon } from './studio/icons.js'
import { rad } from './studio/mesh.js'

const $ = (s) => document.querySelector(s)
const thumb = (id) => `<img src="thumb/icon-${id}.webp" alt="">`
const css = (c) => '#' + c.toString(16).padStart(6, '0')
// v2 (Dec 2026): v1 copies were saved on every layout switch, freezing old defaults; only edits save now.
const storageKey = 'studio.layouts.v1'
const copy = (obj) => JSON.parse(JSON.stringify(obj))
const drawer = $('#drawer'),
  panel = $('#panel'),
  tabs = $('#tabs'),
  looks = $('#looks'),
  menu = $('#rooms')
let timer
function notify(message) {
  const toast = $('#toast')
  toast.textContent = message
  toast.hidden = false
  clearTimeout(timer)
  timer = setTimeout(() => (toast.hidden = true), 1950)
}
function option(i, label, selected) {
  return `<option value="${i}" ${i === selected ? 'selected' : ''}>${label}</option>`
}
function valid(data) {
  const { items, art, palette } = data || {}
  return (
    Number.isInteger(palette) &&
    palettes[palette] &&
    Array.isArray(items) &&
    items.length <= 90 &&
    items.every((o) => Object.hasOwn(catalog, o.id) && [o.x, o.z, o.a].every(Number.isFinite)) &&
    art &&
    Object.entries(art).every(
      ([key, val]) => String(Number(key)) === key && walls[key] && Number.isInteger(val) && prints[val],
    )
  )
}

async function start() {
  for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon)
  const renderer = await rendererFor($('#stage'))
  const decor = furnish(renderer)
  const designs = styles.map((_, i) => fresh(i))
  const history = styles.map(() => ({ past: [], future: [] }))
  let style = 5,
    tab = 'items',
    selected = -1,
    zone = 0,
    anchor = 0,
    dragged = null
  let persistent = true
  try {
    const data = JSON.parse(localStorage.getItem(storageKey))
    if (data?.designs?.length <= styles.length && data.designs.every(valid)) {
      designs.splice(0, data.designs.length, ...data.designs)
    }
  } catch {
    persistent = false
  }
  const current = () => designs[style]
  const editing = () => !drawer.hidden
  const app = tour(renderer, decor, { notify, editing, select, deselect, drag, dragEnd })
  const artThumbs = []
  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ designs, style }))
      persistent = true
    } catch {
      persistent = false
    }
    if (!persistent) $('#save').textContent = 'Session only'
  }
  function sync() {
    decor.update(current())
    if (!artThumbs.length) {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 160
      const g = canvas.getContext('2d')
      for (let i = 0; i < prints.length; i++) {
        g.drawImage(renderer.f.art, (i % 4) * 512, Math.floor(i / 4) * 512, 512, 512, 0, 0, 160, 160)
        artThumbs.push(canvas.toDataURL('image/jpeg', 0.87))
      }
    }
    app.load(current())
    decor.mark(selected)
    for (const b of looks.children) b.setAttribute('aria-pressed', +b.dataset.style === style)
    if (editing()) redraw()
  }
  function change(next) {
    const { past, future } = history[style]
    past.push(current())
    if (past.length > 45) past.shift()
    future.length = 0
    designs[style] = next
    sync()
    persist()
  }
  function undo(back = true) {
    const { past, future } = history[style]
    const [from, to] = back ? [past, future] : [future, past]
    if (!from.length) return
    to.push(current())
    designs[style] = from.pop()
    selected = -1
    sync()
    persist()
    notify(back ? 'Undone' : 'Redone')
  }
  function preset(i) {
    if (i === style) return
    selected = -1
    style = i
    sync()
  }
  function update(index, item) {
    const next = copy(current())
    if (item) next.items[index] = item
    else {
      next.items.splice(index, 1)
      selected = -1
    }
    change(next)
  }
  function remove() {
    if (selected < 0) return
    update(selected, null)
    notify('Piece removed')
  }
  function adjust(angle, flip = false) {
    if (selected < 0) return
    const old = current().items[selected],
      o = { ...old, a: (old.a + angle + 360) % 360 }
    if (flip) o.flip = !old.flip
    const q = placeNear(o, current().items, selected, 27, zone)
    if (!q) {
      notify('No clearance to turn here')
      return
    }
    update(selected, q)
  }
  function move() {
    if (selected < 0) return
    app.setMode(2)
    app.focus(current().items[selected], 1.72, true)
  }
  function add(id) {
    const items = current().items,
      replace = tab === 'items' && selected >= 0
    if (!replace && items.length >= 90) {
      notify('Remove a piece before adding more')
      return
    }
    const [x, z] = rooms[zone].point
    const start = replace ? items[selected] : { x, z, a: 0 }
    const q = placeNear({ ...start, id }, items, replace ? selected : -1, replace ? 48 : 108, zone)
    if (!q) {
      notify('No clear space here for this piece')
      return
    }
    selected = replace ? selected : items.length
    zone = roomAt(q.x, q.z)
    tab = 'items'
    update(selected, q)
    if (!replace) move()
    notify(replace ? 'Piece swapped' : 'Drag the piece to position it')
  }
  function select(hit) {
    if (!editing()) return
    if (hit.item != null) {
      selected = hit.item
      tab = 'items'
      const o = current().items[selected]
      zone = roomAt(o.x, o.z)
    } else if (hit.art != null) {
      selected = -1
      tab = 'art'
      anchor = hit.art
    }
    redraw()
  }
  function deselect() {
    if (selected === -1) return
    selected = -1
    redraw()
  }
  function drag(index, x, z) {
    const o = current().items[index]
    if (!o) return
    if (!dragged) {
      select({ item: index })
      dragged = { index }
    }
    const changed = { ...o, x: Math.round(x * 2) / 2, z: Math.round(z * 2) / 2 }
    const error = issue(changed, current().items, index)
    dragged.error = error
    if (!error) {
      dragged.next = changed
      decor.group.children[index].position.set(changed.x, 0, changed.z)
    }
    const point = $('#dragInfo')
    if (point) point.textContent = error ? 'Blocked · ' + error : 'Release to place'
    app.invalidate()
  }
  function dragEnd(cancel = false) {
    if (!dragged) return
    const { index, next, error } = dragged
    dragged = null
    if (cancel || !next) {
      const old = current().items[index]
      decor.group.children[index].position.set(old.x, 0, old.z)
      redraw()
      if (!cancel && error) notify(error)
    } else {
      zone = roomAt(next.x, next.z)
      update(index, next)
      if (error) notify('Placed at the last clear spot')
    }
  }
  function hang(print) {
    const next = copy(current())
    if (print == null) delete next.art[anchor]
    else next.art[anchor] = print
    change(next)
    wallView()
    notify(print == null ? 'Art removed' : 'Art updated')
  }
  function wallView() {
    const [, x, z, a, , , y] = walls[anchor]
    const angle = rad(a),
      distance = anchor === 5 ? 34 : 72
    app.face(x, z, y, angle, distance)
  }
  const tools = [
    ['items', 'In room', 'list'],
    ['add', 'Furniture', 'sofa'],
    ['art', 'Art', 'art'],
    ['colors', 'Colors', 'palette'],
  ]
  const zonePick = () =>
    `<select id="zone" aria-label="Room">${rooms.map(({ name }, i) => option(i, name, zone)).join('')}${tab === 'items' ? option(-1, 'All rooms', zone) : ''}</select>`
  const grid = (ids) =>
    `<div class="grid">${ids.map((id) => `<button data-add="${id}">${thumb(id)}${catalog[id].name}</button>`).join('')}</div>`
  function inventory() {
    const all = current()
      .items.map((o, i) => ({ ...o, i }))
      .filter((o) => zone === -1 || roomAt(o.x, o.z) === zone)
    if (selected < 0) {
      return (
        zonePick() +
        `<h3>${all.length ? (all.length === 1 ? '1 piece' : all.length + ' pieces') : 'No furniture here'}</h3>` +
        all
          .map((o) => {
            const { name, w, d } = catalog[o.id]
            return `<button class="row" data-select="${o.i}">${thumb(o.id)}<span>${name}<small>${w} × ${d} in</small></span><i>${icon('right')}</i></button>`
          })
          .join('') +
        '<div class="commands"><button data-tab="add">' +
        icon('plus') +
        ' Add furniture</button></div>'
      )
    }
    const o = current().items[selected],
      c = catalog[o.id]
    const swaps = Object.values(catalog).filter((k) => k.id !== o.id && k.group === c.group)
    return `<button data-do="deselect">${icon('back')}${rooms[zone].name}</button>
      <h3 class="selected">${c.name}</h3>
      <p>${c.w} × ${c.d} in &nbsp; · &nbsp; ${o.a}°${c.measured ? ' &nbsp; · &nbsp; From inventory' : ''}</p>
      <div class="commands">
        <button class="primary" data-do="move">${icon('move')} Move</button>
        <button data-do="turn">${icon('rotate')} Rotate</button>
        ${o.id === 'koala' ? '<button data-do="flip">Flip</button>' : ''}
        <button class="remove" data-do="remove" aria-label="Remove piece">${icon('trash')}</button>
      </div>
      <p id="dragInfo">Drag in the floor plan to reposition.</p>
      ${swaps.length ? '<h3>Swap with</h3>' + grid(swaps.map((k) => k.id)) : ''}`
  }
  function art() {
    const hanging = current().art[anchor]
    return `<select id="anchor" aria-label="Art wall">${walls.map(([name], i) => option(i, name, anchor)).join('')}</select>
      <div class="commands"><button data-do="wallView">${icon('eye')} View wall</button>
      ${hanging != null ? '<button data-do="unhang">' + icon('trash') + ' Remove art</button>' : ''}</div>
      <h3>${hanging == null ? 'Hang a print' : 'Change print'}</h3>
      <div class="grid art">${prints.map((name, i) => `<button data-print="${i}" aria-pressed="${i === hanging}"><img src="${artThumbs[i]}" alt="">${name}</button>`).join('')}</div>`
  }
  function redraw() {
    const { past, future } = history[style]
    $('[data-do=undo]').disabled = !past.length
    $('[data-do=redo]').disabled = !future.length
    tabs.innerHTML = tools
      .map(
        ([key, title, image]) =>
          `<button data-tab="${key}" aria-pressed="${tab === key}">${icon(image)}${title}</button>`,
      )
      .join('')
    if (tab === 'items') panel.innerHTML = inventory()
    if (tab === 'add') {
      const entries = Object.values(catalog)
      panel.innerHTML =
        zonePick() +
        [...new Set(entries.map((e) => e.group))]
          .map(
            (group) => `<h3>${group}</h3>` + grid(entries.filter((e) => e.group === group).map((e) => e.id)),
          )
          .join('')
    }
    if (tab === 'art') panel.innerHTML = art()
    if (tab === 'colors') {
      panel.innerHTML =
        '<h3>Materials & textiles</h3><p>Change the upholstery, rugs and wood finishes in this layout.</p>' +
        palettes
          .map(
            (p, i) =>
              `<button class="palette" data-color="${i}" aria-pressed="${current().palette === i}">${p.name}<span>${[p.base, p.accent, p.wood, p.second, p.sofa].map((c) => `<i style="background:${css(c)}"></i>`).join('')}</span></button>`,
          )
          .join('')
    }
    panel.scrollTop = 0
    decor.mark(selected)
    app.invalidate()
  }
  function show(next) {
    menu.hidden = true
    $('#location').setAttribute('aria-expanded', false)
    if (!editing()) zone = Math.max(0, app.room)
    if (zone === -1 && next === 'add') zone = Math.max(0, app.room)
    if (next === 'art' && tab !== 'art') {
      const preferred = walls.findIndex(([, x, z]) => roomAt(x, z) === zone)
      anchor = preferred < 0 ? 0 : preferred
    }
    selected = -1
    tab = next
    app.resetMotion()
    drawer.hidden = false
    document.body.classList.add('editing')
    $('#edit').setAttribute('aria-expanded', true)
    redraw()
  }
  function close() {
    selected = -1
    decor.mark(-1)
    drawer.hidden = true
    document.body.classList.remove('editing')
    $('#edit').setAttribute('aria-expanded', false)
    app.invalidate()
  }
  const commands = {
    close,
    undo,
    redo: () => undo(false),
    move,
    remove,
    turn: () => adjust(90),
    flip: () => adjust(0, true),
    reset: () => {
      selected = -1
      change(fresh(style))
      notify('Layout restored · Undo available')
    },
    deselect,
    wallView,
    unhang: () => hang(null),
  }
  drawer.onclick = (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const d = b.dataset
    if (d.do) commands[d.do]()
    if (d.tab) show(d.tab)
    if (d.select) select({ item: +d.select })
    if (d.add) add(d.add)
    if (d.print) hang(+d.print)
    if (d.color) change({ ...current(), palette: +d.color })
  }
  panel.onchange = (e) => {
    if (e.target.id === 'zone') {
      zone = +e.target.value
      if (zone !== -1) app.go(zone, true)
      redraw()
    }
    if (e.target.id === 'anchor') {
      anchor = +e.target.value
      wallView()
      redraw()
    }
  }
  // One opens first, then Two, Three and Four; the other layouts are hidden for now (owners). Indices
  // stay stable for saved designs.
  const shown = [5, 0, 6, 7]
  looks.innerHTML = shown
    .map(
      (i) =>
        `<button data-style="${i}"><img src="thumb/mood-${i}.webp" alt=""><i>${icon('check')}</i><span>${styles[i]}</span></button>`,
    )
    .join('')
  // Both layouts show as words now, phones included; a tap picks one straight away (owners).
  const tray = $('#bottom'),
    phone = matchMedia('(max-width: 660px) and (min-height: 541px), (max-height: 540px)')
  function fold(open) {
    tray.classList.toggle('open', open)
    if (phone.matches) for (const x of looks.children) x.setAttribute('aria-expanded', open)
  }
  looks.onclick = (e) => {
    const b = e.target.closest('[data-style]')
    if (!b) return
    preset(+b.dataset.style)
    fold(false)
  }
  document.addEventListener('pointerdown', (e) => e.target.closest('#bottom') || fold(false))
  $('#swatches').onclick = () => show('colors')
  $('#edit').onclick = () => (editing() ? close() : show('items'))
  function hideRooms() {
    menu.hidden = true
    $('#location').setAttribute('aria-expanded', false)
  }
  $('#location').onclick = () => {
    menu.hidden = !menu.hidden
    $('#location').setAttribute('aria-expanded', !menu.hidden)
    menu.innerHTML =
      rooms
        .map(
          ({ name }, i) =>
            `<button data-room="${i}" aria-pressed="${app.room === i}">${name}${icon(i === app.room ? 'check' : 'right')}</button>`,
        )
        .join('')
  }
  menu.onclick = (e) => {
    const b = e.target.closest('[data-room]')
    if (b) {
      zone = +b.dataset.room
      app.go(zone)
      hideRooms()
      if (editing()) {
        selected = -1
        redraw()
      }
    }
  }
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('#rooms,#location')) hideRooms()
  })
  $('#help').onclick = () => {
    app.resetMotion()
    $('#guide').showModal()
  }
  window.addEventListener('keydown', (e) => {
    if ($('#guide').open || e.composedPath()[0]?.closest?.('input,textarea,select,[contenteditable]')) return
    if (dragged) {
      if (e.key === 'Escape') app.clearDrag()
      return
    }
    if (e.key === 'Escape') {
      if (!menu.hidden) hideRooms()
      else if (selected >= 0) deselect()
      else if (editing()) close()
      else if (app.mode === 2) app.setMode(0)
      else app.resetMotion()
    }
    if (e.metaKey || e.ctrlKey) {
      if (e.code === 'KeyZ') {
        e.preventDefault()
        undo(!e.shiftKey)
      }
      return
    }
    if (e.altKey || e.repeat) return
    if (e.code === 'KeyR' && selected >= 0) {
      e.preventDefault()
      adjust(e.shiftKey ? -90 : 90)
    }
    if (['Backspace', 'Delete'].includes(e.key) && selected >= 0) {
      e.preventDefault()
      remove()
    }
    if (e.key === '?') $('#help').click()
    if (e.code === 'KeyX') preset(shown[(shown.indexOf(style) + 1) % shown.length])
  })
  $('#stage').addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    notify('Graphics interrupted. Waiting to reconnect…')
  })
  $('#stage').addEventListener('webglcontextrestored', () => location.reload())
  sync()
  app.go(0)
  if (__TEST__) window.studioTest = { renderer, app, decor, current, preset }
  requestAnimationFrame(() => {
    $('#loading').hidden = true
  })
}

start().catch((error) => {
  console.error(error)
  $('#loading span').textContent = 'Could not load the studio. Check WebGL and reload.'
})
