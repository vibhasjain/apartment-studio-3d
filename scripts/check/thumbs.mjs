// Render all previews locally from the actual geometry. No source photography.
import { chromium } from 'playwright'
import { writeFile } from 'node:fs/promises'
import { build } from 'esbuild'
import { plan, sizes } from '../measure.mjs'
const root = new URL('../../public/', import.meta.url)
const src = `
import {rendererFor} from './src/studio/render.js'
import {furnish} from './src/studio/furnish.js'
import {fresh,catalog} from './src/studio/catalog.js'
const canvas=document.querySelector('canvas')
const r=await rendererFor(canvas)
const world=furnish(r)
window.ids=Object.keys(catalog)
window.preview=(id)=>{
  const moods=typeof id==='number'
  r.resize(480,moods?280:346,1)
  r.scene.children[0].visible=moods
  if(moods){
    const shots=[[245,55,345,331,31,212],[228,52,311,348,39,218],[233,52,342,322,31,214],[401,57,273,386,39,149],[246,61,360,356,43,190],[262,56,330,386,36,190],[228,58,330,400,28,225],[228,58,330,400,28,225]]
    const [x,y,z,a,b,c]=shots[id]
    world.update(fresh(id))
    r.walk.position.set(x,y,z);r.walk.lookAt(a,b,c)
    r.draw(false)
  }else{
    world.update({palette:0,items:[{id,x:335,z:232,a:0}],art:{}})
    const o=world.group.children[0],cam=r.plan
    const {center,radius}=o.geometry.boundingSphere
    const target=center.clone().add(o.position)
    cam.position.set(target.x+71,target.y+85,target.z+157)
    cam.lookAt(target)
    cam.left=-radius*1.46;cam.right=-cam.left;cam.top=radius*1.055;cam.bottom=-cam.top
    cam.updateProjectionMatrix()
    r.draw(true)
  }
  const small=document.createElement('canvas')
  small.width=220;small.height=moods?128:158
  const ctx=small.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(canvas,0,0,small.width,small.height)
  return small.toDataURL('image/webp',.9).split(',')[1]
}`
const bundle = await build({
  stdin: { contents: src, resolveDir: process.cwd() },
  write: false,
  bundle: true,
  format: 'esm',
  define: {
    __MODEL__: JSON.stringify(plan),
    __SIZES__: JSON.stringify(sizes),
  },
})
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--enable-gpu'] })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.route('**/*', async (route) => {
    const file = new URL(route.request().url()).pathname.slice(1)
    if (!file)
      return route.fulfill({
        contentType: 'text/html',
        body: '<canvas></canvas><script type="module">' + bundle.outputFiles[0].text + '</script>',
      })
    if (!['light.webp', 'grain.png', 'horizon.webp', 'oak.webp', 'tv.mp4', 'prints.jpg', 'tv-art.jpg'].includes(file)) return route.abort()
    return route.fulfill({ path: new URL(file, root).pathname })
  })
  await page.goto('http://127.0.0.1/')
  await page.waitForFunction(() => !!window.preview)
  const ids = await page.evaluate(() => window.ids)
  for (const id of [0, 1, 2, 3, 4, 5, 6, 7, ...ids]) {
    const data = await page.evaluate((id) => window.preview(id), id)
    if (errors.length || data.length < 500) throw Error(errors.join('\n') || 'No image')
    const file = (typeof id === 'number' ? 'mood-' : 'icon-') + id + '.webp'
    await writeFile(new URL('thumb/' + file, root), Buffer.from(data, 'base64'))
  }
} finally {
  await browser.close()
}
