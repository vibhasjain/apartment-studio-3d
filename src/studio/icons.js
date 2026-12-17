const paths = {
  walls: 'M3 20V4l9 4 9-4v16l-9 2-9-2ZM12 8v14',
  pin: 'M12 3l8 17-8-4-8 4Z',
  eye: 'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  walk: 'M16 4a2 2 0 1 1-4 0a2 2 0 1 1 4 0M6 21l4-5 2-8 4 5 4 1M4 13l3-4 5-1m-1 6 4 3 1 5',
  box: 'M12 2 21 7v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7 5l9 5v4',
  camera:
    'M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
  sofa: 'M5 10V7q0-3 3-3h8q3 0 3 3v3M6 14v-2a2 2 0 1 0-4 0v4q0 2 2 2h16q2 0 2-2v-4a2 2 0 0 0-4 0v2zM5 18v2m14-2v2',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  sun: 'M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  plus: 'M12 4v16M4 12h16',
  minus: 'M5 12h14',
  fit: 'M12 2v4m0 12v4M2 12h4m12 0h4M19 12a7 7 0 1 1-14 0a7 7 0 1 1 14 0M13 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0',
  expand: 'M4 10V4h6M4 4l6 6m4 4 6 6m-6 0h6v-6',
  palette:
    'M21 12C21 5 12 0 6 5S1 18 8 21c3 1 6 0 5-3s1-4 4-3q4 1 4-3M7 12v.5M10 8v.5M15 8v.5M17 11v.5M8 16v.5',
  undo: 'M9 5 4 10l5 5m-4-5h10q6 0 6 6v2',
  redo: 'M15 5l5 5-5 5m4-5H9q-6 0-6 6v2',
  x: 'M6 6l12 12M18 6 6 18',
  check: 'M4 12l5 5 11-11',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
  art: 'M3 3h18v18H3zM3 17l6-6 4 4 3-3 5 5M16 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0',
  rotate: 'M5 11a8 8 0 1 1 2 7M5 4v7h7',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  move: 'M12 2v20M2 12h20M8 6l4-4 4 4m-8 12 4 4 4-4M6 8l-4 4 4 4m12-8 4 4-4 4',
}
export function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
}
