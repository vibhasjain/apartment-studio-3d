import * as T from 'three'
import { finishes } from './finish.js'
import { architecture } from './architecture.js'
import { V } from './mesh.js'
import { roomAt } from './catalog.js'

// A small depth-based contact pass adds local shadows to the moving furniture
// and mouldings. Broad indirect light is baked once, independently of layout.
const occlusion = `
uniform sampler2D source,depthMap;
uniform mat4 inv;
uniform vec2 size;
uniform float perspective;
varying vec2 uv2d;
vec3 unproject(vec2 uv){
  float z=texture2D(depthMap,uv).x;
  vec4 point=inv*vec4(uv*2.-1.,z*2.-1.,1.);
  return point.xyz/point.w;
}
void main(){
  vec3 p=unproject(uv2d);
  if(-p.z>2500.){gl_FragColor=vec4(1.);return;}
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 n=normalize(cross(dx,dy));
  float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283;
  vec2 d=vec2(cos(angle),sin(angle));
  float radius=min(90.,6.*size.y/inv[1][1]/mix(1.,-p.z,perspective));
  float occ=0.;
  for(int i=0;i<12;i++){
    float v=(float(i)+1.)/12.;
    vec2 delta=d*(1.5+radius*v*v)/size;
    vec3 b=unproject(uv2d+delta)-p;
    float dist=length(b);
    occ+=max(0.,(dot(n,b)-.065)/(dist+.001)-.08)/(1.+dist*dist*.031);
    d=mat2(-.7374,-.6755,.6755,-.7374)*d;
  }
  gl_FragColor=vec4(1.-min(.58,occ*.143),0.,0.,1.);
}`
// Filter only indirect shadow. The color pass retains full resolution and
// hardware antialiasing, including the edges of thin furniture and rails.
const composite = `
uniform sampler2D source,shade;
uniform vec2 size;
varying vec2 uv2d;
void main(){
  vec3 c=texture2D(source,uv2d).rgb;
  vec2 dx=vec2(1.33,0.)/size,dy=vec2(0.,1.33)/size;
  float center=texture2D(shade,uv2d).r;
  float a=texture2D(shade,uv2d+dx).r+texture2D(shade,uv2d-dx).r;
  float b=texture2D(shade,uv2d+dy).r+texture2D(shade,uv2d-dy).r;
  float occ=(a+b+3.*center)/7.;
  gl_FragColor=vec4(c*occ,1.);
}`

export async function rendererFor(canvas) {
  const gpu = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  })
  const f = await finishes(gpu)
  const ctx = f.shadow.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, 1024, 1024)
  const scene = new T.Scene()
  const shell = architecture(f)
  const walk = new T.PerspectiveCamera(64, 1, 0.65, 6000)
  const plan = new T.OrthographicCamera(-1, 1, 1, -1, 1, 3600)
  scene.add(shell.scene, f.sky)
  const rt = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    samples: Math.min(4, gpu.capabilities.maxSamples),
  })
  const mirrorRT = new T.WebGLRenderTarget(640, 640)
  const reflection = new T.PerspectiveCamera()
  // Bake directional occlusion only when a layout changes. An open roof lets
  // the shader apply daylight through the measured glazing without shadow acne.
  const sun = new T.OrthographicCamera(-330, 330, 300, -300, 1, 1300)
  const sm = new T.WebGLRenderTarget(1536, 1536, { depthTexture: new T.DepthTexture(1536, 1536) })
  const shadowMaterial = new T.MeshBasicMaterial({ side: T.DoubleSide })
  let updateShadow = true
  function shadow() {
    const center = V(258, 46, 340)
    sun.position.copy(center).add(V(1, 0.36, -0.3).normalize().multiplyScalar(650))
    sun.lookAt(center)
    sun.updateMatrixWorld()
    f.uniforms.shadowMatrix.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse)
    shell.view(false)
    const hidden = scene.children.filter((a) => a.userData.ignoreSun && a.visible)
    hidden.forEach((a) => (a.visible = false))
    shell.roof.visible = false
    f.sky.visible = false
    scene.overrideMaterial = shadowMaterial
    gpu.setRenderTarget(sm)
    gpu.render(scene, sun)
    scene.overrideMaterial = null
    f.uniforms.shadowDepth.value = sm.depthTexture
    f.uniforms.direct.value = 1
    shell.roof.visible = true
    hidden.forEach((a) => (a.visible = true))
    updateShadow = false
  }
  const shade = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  const post = new T.Scene(),
    combine = new T.Scene(),
    flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const uniforms = {
    source: { value: rt.texture },
    shade: { value: shade.texture },
    depthMap: { value: rt.depthTexture },
    size: { value: new T.Vector2() },
    inv: { value: new T.Matrix4() },
    perspective: { value: 1 },
  }
  post.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        vertexShader: 'varying vec2 uv2d;void main(){uv2d=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: occlusion,
        uniforms,
        depthTest: false,
        depthWrite: false,
      }),
    ),
  )
  combine.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        vertexShader: 'varying vec2 uv2d;void main(){uv2d=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: composite,
        uniforms,
        depthTest: false,
        depthWrite: false,
      }),
    ),
  )
  function resize(w, h, dpr) {
    gpu.setSize(Math.round(w * dpr), Math.round(h * dpr), false)
    gpu.getDrawingBufferSize(uniforms.size.value)
    rt.setSize(uniforms.size.value.x, uniforms.size.value.y)
    shade.setSize(rt.width, rt.height)
    walk.aspect = w / h
    walk.updateProjectionMatrix()
  }
  // One mirror reflects at a time: the bathroom ones face ±z, the primary bedroom's floor mirror faces -x and
  // the one hung right of its window faces +z (owners).
  const glasses = [
    { k: 'x', wall: 202, s: 1, at: [202, 44.5, 233.6], in: (x, z) => roomAt(x, z) === 3 },
    { k: 'z', wall: 100.95, s: -1, at: [171.6, 44.5, 100.95], in: (x, z) => roomAt(x, z) === 3 },
    { k: 'z', wall: 408.57, s: 1, at: [172, 60, 408.57], in: (x, z) => x <= 223 && z >= 300 && z <= 412 },
    { k: 'z', wall: 415.69, s: -1, at: [172, 60, 415.69], in: (x, z) => x <= 223 && z > 412 && z <= 498 },
  ]
  function mirror() {
    f.uniforms.mirrorActive.value = 0
    const p = walk.position,
      g = glasses.find(
        (g) =>
          g.in(p.x, p.z) &&
          (g.wall - p[g.k]) * g.s >= 1 &&
          walk.getWorldDirection(V()).dot(V(...g.at).sub(p).normalize()) >= 0.2,
      )
    if (!g) return
    reflection.copy(walk)
    const dir = walk.getWorldDirection(V())
    dir[g.k] *= -1
    reflection.position[g.k] = 2 * g.wall - p[g.k]
    reflection.lookAt(dir.add(reflection.position))
    // Oblique near plane clips surfaces behind the mirror, including the
    // other bathroom. Flip the projection for mirror handedness.
    reflection.updateMatrixWorld()
    const normal = V()
    normal[g.k] = -g.s
    const clip = new T.Plane(normal, g.s * g.wall).applyMatrix4(
      reflection.matrixWorldInverse,
    )
    const plane = new T.Vector4(...clip.normal, clip.constant)
    const mat = reflection.projectionMatrix,
      e = mat.elements
    const q = new T.Vector4(Math.sign(plane.x) / e[0], Math.sign(plane.y) / e[5], -1, (1 + e[10]) / e[14])
    plane.multiplyScalar(2 / plane.dot(q))
    e[2] = plane.x
    e[6] = plane.y
    e[10] = plane.z + 1
    e[14] = plane.w
    f.uniforms.mirrorMatrix.value.multiplyMatrices(mat, reflection.matrixWorldInverse)
    f.uniforms.mirror.value = null
    shell.mirrorMeshes.forEach((a) => (a.visible = false))
    gpu.setRenderTarget(mirrorRT)
    gpu.render(scene, reflection)
    shell.mirrorMeshes.forEach((a) => (a.visible = true))
    f.uniforms.mirror.value = mirrorRT.texture
    f.uniforms.mirrorPlane.value.set(+(g.k === 'x'), 0, +(g.k === 'z'), g.wall)
    f.uniforms.mirrorActive.value = 1
  }
  let full = false
  function draw(isPlan) {
    if (updateShadow) shadow()
    const cam = isPlan ? plan : walk
    shell.view(isPlan, full)
    f.uniforms.cutaway.value = isPlan && !full ? 1 : 0
    f.sky.visible = !isPlan
    f.uniforms.plan.value = isPlan ? 1 : 0
    gpu.setClearColor(isPlan ? 0xf5f4f1 : 0xd5dfea)
    if (!isPlan) mirror()
    gpu.setRenderTarget(rt)
    gpu.render(scene, cam)
    gpu.setRenderTarget(shade)
    uniforms.inv.value.copy(cam.projectionMatrixInverse)
    uniforms.perspective.value = isPlan ? 0 : 1
    gpu.render(post, flat)
    gpu.setRenderTarget(null)
    gpu.render(combine, flat)
  }
  return {
    gpu,
    scene,
    walk,
    plan,
    f,
    draw,
    resize,
    doors: shell.doors,
    setWalls(raised) {
      full = raised
    },
    relight() {
      updateShadow = true
    },
  }
}
