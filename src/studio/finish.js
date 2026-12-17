import * as T from 'three'
export async function finishes(renderer) {
  const loader = new T.TextureLoader()
  const [light, wood, detail, city] = await Promise.all(
    ['light.webp', 'oak.webp', 'grain.png', 'horizon.webp'].map((file) => loader.loadAsync(file)),
  )
  for (const map of [wood, detail, city]) {
    map.wrapS = T.RepeatWrapping
    if (map !== city) map.wrapT = T.RepeatWrapping
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
  }
  light.flipY = false
  light.generateMipmaps = false
  light.minFilter = T.LinearFilter
  const shadow = document.createElement('canvas')
  shadow.width = shadow.height = 1024
  const contact = new T.CanvasTexture(shadow)
  contact.flipY = false
  const art = document.createElement('canvas')
  art.width = 2048
  art.height = 3584
  const prints = new T.CanvasTexture(art)
  prints.anisotropy = 4
  // The Frame TV's full-screen art (16:9), redrawn while it fades between pieces.
  const screen = document.createElement('canvas')
  screen.width = 1280
  screen.height = 720
  const tv = new T.CanvasTexture(screen)
  tv.anisotropy = 4
  // The desk's Studio Display (top half) and MacBook (bottom half), lit from within.
  const desk = document.createElement('canvas')
  desk.width = 1024
  desk.height = 1280
  const deskTex = new T.CanvasTexture(desk)
  deskTex.anisotropy = 4
  // The bedroom TV: the film, or black when it's off.
  const bed = document.createElement('canvas')
  bed.width = 640
  bed.height = 360
  const bedTex = new T.CanvasTexture(bed)
  const uniforms = {
    lightMap3: { value: light },
    oak: { value: wood },
    grain: { value: detail },
    horizon: { value: city },
    contact: { value: contact },
    prints: { value: prints },
    tvArt: { value: tv },
    deskArt: { value: deskTex },
    bedTv: { value: bedTex },
    daylight: { value: 1 },
    cutaway: { value: 0 },
    plan: { value: 0 },
    highlight: { value: 0 },
    actor: { value: new T.Vector2(-100, -100) },
    lamp: { value: new T.Vector2(-100, -100) },
    shadowDepth: { value: null },
    shadowMatrix: { value: new T.Matrix4() },
    direct: { value: 0 },
    mirror: { value: null },
    mirrorMatrix: { value: new T.Matrix4() },
    mirrorActive: { value: 0 },
    mirrorPlane: { value: new T.Vector4() },
  }
  function shader(settings = {}, vars = {}) {
    return new T.ShaderMaterial({
      uniforms: { ...uniforms, ...vars },
      vertexShader,
      fragmentShader,
      ...settings,
    })
  }
  const solid = shader()
  const glass = shader({ transparent: true, depthWrite: false, side: T.DoubleSide })
  const sky = new T.Mesh(
    new T.SphereGeometry(4500, 32, 16),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `varying vec3 world;void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D horizon;uniform float daylight;varying vec3 world;
    void main(){
      vec3 dir=normalize(world-cameraPosition);
      vec2 uv=vec2(.5+atan(dir.x,-dir.z)/6.283185,.57031+asin(dir.y)*.4244);
      vec3 c=texture2D(horizon,uv).rgb;
      vec3 eve=mix(c*vec3(.68,.61,.74),vec3(1.,.69,.42),.49*exp(-abs(dir.y)*6.));
      eve+=.45*vec3(1.,.76,.49)*pow(max(0.,dot(dir,normalize(vec3(.8,.08,-.55)))),28.);
      gl_FragColor=vec4(mix(eve,c*1.034+.015,daylight),1.);
    }`,
    }),
  )
  sky.renderOrder = -5
  return { uniforms, solid, glass, sky, art, screen, desk, bed, shadow, shader }
}

const vertexShader = `
attribute vec4 tone;
uniform float cutaway;
varying vec3 P,N,L,localNormal;
varying vec3 paint;
varying vec2 st;
flat varying int finish;
void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  if(cutaway>.5&&modelMatrix[3].x==0.0)P.y=min(P.y,36.+P.y*.002);
  N=mat3(modelMatrix)*normal;
  localNormal=normal;L=position;
  st=uv;
  finish=int(tone.a+.1);
  paint=tone.rgb/255.;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`
const fragmentShader = `
uniform sampler2D lightMap3,oak,grain,contact,prints,horizon,mirror,tvArt,deskArt,bedTv;
uniform float plan,daylight,highlight,mirrorActive;
uniform vec4 mirrorPlane;
uniform vec2 actor,lamp;
uniform mat4 mirrorMatrix,shadowMatrix;
uniform sampler2D shadowDepth;
uniform float direct;
varying vec3 P,N,L,localNormal;
varying vec2 st;
varying vec3 paint;
flat varying int finish;

float visibility(vec3 pos,vec3 n){
  if(direct<.5)return 1.;
  vec3 q=(shadowMatrix*vec4(pos+n*.45,1.)).xyz*.5+.5;
  float lit=0.;
  vec2 d=vec2(.0012,0.);
  for(int j=0;j<13;j++){
    float z=texture2D(shadowDepth,q.xy+d*sqrt(float(j))).r;
    lit+=smoothstep(q.z-.001,q.z-.00015,z);
    d=mat2(-.737,-.675,.675,-.737)*d;
  }
  return lit/13.;
}
vec3 probe(float i,vec2 p){
  vec2 corner=vec2(mod(i,7.),floor(i/7.));
  return texture2D(lightMap3,(corner+p)/vec2(7.,4.)).rgb;
}
vec3 bounce(vec3 p){
  vec2 uv=clamp((p.xz-vec2(58.,86.))/vec2(400.,512.),.005,.995);
  float y=clamp((p.y-.2)/3.98,0.,26.999);
  return mix(probe(floor(y),uv),probe(floor(y)+1.,uv),fract(y));
}
float range(float a,float b,float x,float blur){
  return smoothstep(a-blur,a+blur,x)*(1.-smoothstep(b-blur,b+blur,x));
}
// East-facing and return glazing seen directly or reflected in a horizontal surface.
float east(vec3 p,vec3 ray,float blur){
  if(ray.x<=0.001||p.x<207.)return 0.;
  vec3 hit=p+ray*((444.-p.x)/ray.x);
  float z=hit.z;
  if(p.z>449.)return range(480.,526.,z,blur)*range(2.,101.,hit.y,blur);
  if(p.z<179.&&p.x<330.)return 0.;
  float frame=range(106.,135.,z,blur)+range(137.,192.,z,blur)+range(229.,251.,z,blur)+range(253.,298.,z,blur)+range(377.,422.,z,blur);
  return frame*range(2.,101.,hit.y,blur);
}
float northGlass(vec3 p,vec3 ray,float blur){
  if(ray.z>=-.001||p.z>325.)return 0.;
  vec3 hit=p+ray*((p.x<205.?98.:179.)-p.z)/ray.z;
  if(p.x<205.)return range(94.,139.,hit.x,blur)*range(2.,100.,hit.y,blur);
  return range(209.,325.,hit.x,blur)*range(1.,99.,hit.y,blur);
}
float pool(vec3 point,vec3 n){
  vec3 d=point-P;
  return max(0.,dot(normalize(d),n))*1900./(1350.+dot(d,d));
}
void main(){
  vec3 n=normalize(N),eye=normalize(cameraPosition-P);
  if(!gl_FrontFacing)n=-n;
  vec3 reflected=reflect(-eye,n);
  float edge=pow(1.-max(0.,dot(n,eye)),3.);
  vec3 color=paint;
  float spec=0.,alpha=1.;
  vec3 axis=abs(localNormal);
  vec2 uv=axis.y>max(axis.x,axis.z)?L.xz:vec2(axis.x>axis.z?L.z:L.x,L.y);
  vec3 tex=texture2D(grain,uv/42.).rgb-.502;
  if(finish==1){
    color=texture2D(oak,P.xz/112.).rgb;
    color=mix(color,vec3(dot(color,vec3(.25,.6,.15))),.30);
    color*=vec3(.87,.89,.94);spec=.56;
  }else if(finish==2||finish==12){
    float wood=finish==12?texture2D(grain,uv.yx/40.).r-.502:tex.r;
    color*=1.+wood*.68;spec=.26;
  }else if(finish==3||finish==8||finish==14){
    float weave=texture2D(grain,uv/25.).g-.502;
    color*=1.+weave*1.48;
    color*=.993+.009*sin(uv.x*5.4);
    if(finish==14){
      vec2 pattern=abs(fract(uv*vec2(.38,.56))-.5);
      float motif=smoothstep(.08,.12,abs(pattern.x+pattern.y-.45));
      color=mix(color,vec3(.28,.257,.21),.82*(1.-motif));
    }
    color+=edge*(finish==8?.115:.045);
  }else if(finish==4){
    color+=tex.b*.7;spec=.79;
  }else if(finish==5){
    float f=reflected.y;
    float bands=.52+.24*smoothstep(-.18,.08,f)+.33*range(-.3,-.23,f,.032)+.25*range(.2,.48,f,.03);
    color*=bands+.21*sin(reflected.x*13.+reflected.z*8.)+.25*edge;
    spec=1.5;
  }else if(finish==6){
    gl_FragColor=vec4(color,1.);return;
  }else if(finish==7){
    vec2 g=fract(uv/vec2(12.,24.));
    float grout=min(min(g.x,1.-g.x),min(g.y,1.-g.y)*2.);
    color+=tex.b*.38;
    color*=.73+.27*smoothstep(.001,.009,grout);
    spec=.44;
  }else if(finish==9){
    color*=.81+.23*smoothstep(.02,.12,abs(st.x-.5))+.18*st.y+tex.g;
  }else if(finish==10){
    color+=.18*edge;alpha=.13+.4*edge;spec=1.8;
  }else if(finish==11){
    vec4 screen=mirrorMatrix*vec4(P,1.);
    // Only the mirror being reflected samples the texture; any other in view keeps the plain silver.
    if(mirrorActive>.5&&plan<.5&&abs(dot(mirrorPlane.xyz,P)-mirrorPlane.w)<.3){
      gl_FragColor=vec4(texture2D(mirror,screen.xy/screen.w*.5+.5).rgb*.95+.03,1.);return;
    }
    color=vec3(.72,.76,.75)+.1*reflected.y;spec=1.;
  }else if(finish==13){
    color*=.68+.38*reflected.y;spec=.42;
    vec2 view=vec2(.5+atan(reflected.x,-reflected.z)/6.283185,.57031+asin(clamp(reflected.y,-1.,1.))*.4244);
    color+=texture2D(horizon,view,2.).rgb*.1*east(P,reflected,2.);
  }else if(finish==16){
    gl_FragColor=vec4(texture2D(bedTv,clamp(st,.002,.998)).rgb*.9+.012,1.);return;
  }else if(finish==17||finish==18){
    gl_FragColor=vec4(texture2D(deskArt,vec2(st.x,(clamp(st.y,.002,.998)+(finish==17?1.:0.))*.5)).rgb*.94,1.);return;
  }else if(finish==19){
    color=texture2D(tvArt,clamp(st,.002,.998)).rgb;
  }else if(finish>=20){
    float i=float(finish-20);
    color=texture2D(prints,(clamp(st,.002,.998)+vec2(mod(i,4.),6.-floor(i/4.)))/vec2(4.,7.)).rgb;
    color*=1.+tex.g*.5;
  }
  vec3 sh=bounce(P+n*3.);
  vec2 dir=(sh.gb-.502)*.49;
  float sky=sh.r*.69;
  float illumination=sqrt(max(.001,sky*sky+1.3*dot(n.xz,dir)));
  float up=n.y;
  float lamps=0.;
  if(P.x<205. && P.z>326. && P.z<495.){
    lamps=pool(vec3(162.,82.,P.z<412.?383.:441.),n)+pool(vec3(118.,94.,P.z<412.?360.:465.),n);
  }else if(P.z>367.&&P.x<301.){
    lamps=pool(vec3(155.,94.,526.),n)+pool(vec3(231.,94.,478.),n)+pool(vec3(231.,94.,391.),n);
  }else if(P.z>330.&&P.z<447.){
    lamps=pool(vec3(346.,94.,392.),n)+pool(vec3(419.,94.,392.),n);
  }else if(P.x<203.&&P.z>256.) lamps=pool(vec3(117.,94.,291.),n);
  else if(P.x<205.)lamps=pool(vec3(138.,106.,184.),n)*.6;
  else if(P.z>450.)lamps=pool(vec3(376.,106.,527.),n)*.6;
  vec3 ambient=vec3(.677,.659,.636)+up*.106;
  ambient+=lamps*vec3(.41,.35,.28)*(1.18-daylight*.43);
  ambient+=vec3(.69,.785,.901)*min(.64,illumination)*(.26+.74*daylight);
  ambient+=vec3(.045,.047,.053)*daylight;
  if(distance(P.xz,lamp)<105.){
    ambient+=vec3(.55,.34,.13)*pool(vec3(lamp.x,58.,lamp.y),n)*(1.-daylight)*(1.-smoothstep(20.,105.,distance(lamp,P.xz)));
  }
  ambient=mix(ambient,vec3(.905+up*.1064)+vec3(.04,.05,.06)*sky,.49*plan);
  vec3 ray=normalize(vec3(1.,.36,-.30));
  float sun=east(P,ray,2.+max(0.,444.-P.x)*.022);
  if(P.x<208. && P.z<255.){
    ray=normalize(vec3(.35,.66,-1.));
    sun=northGlass(P,ray,3.);
  }
  float shade=texture2D(contact,P.xz/600.).r;
  if(P.y<5.)shade*=1.-.57*(1.-smoothstep(2.,14.,length(actor-P.xz)));
  shade=mix(shade,1.,smoothstep(.65,7.,P.y));
  float sunVis=1.;
  if(sun>0.&&P.x>=205.)sunVis=visibility(P,n);
  float exposure=daylight*(1.-plan*.76);
  ambient+=sun*max(0.,dot(n,ray))*vec3(1.075,.9,.67)*exposure*sunVis;
  ambient*=1.-sun*(1.-sunVis)*.09*exposure;
  ambient*=1.+exposure*(.082*n.x-.07*n.z-.058);
  if(finish==3||finish==8||finish==14)ambient*=1.+.068*n.y;
  color*=ambient*shade;
  if(spec>0.){
    float glint=east(P,reflected,9.)+northGlass(P,reflected,9.);
    float fresnel=.12+.36*edge;
    color+=spec*(.012+glint*fresnel*(.32+.68*daylight))*(1.-plan*.88)*shade*(.5+.5*sunVis);
    if(finish==5) color+=.13*max(0.,reflected.y);
  }
  color+=highlight*vec3(.05,.215,.18);
  // Smooth highlight rolloff, preserving deep trim and bright window light.
  vec3 high=max(color-.84,0.);
  color=min(color,vec3(.84))+high/(1.+high*4.8);
  gl_FragColor=vec4(color,alpha);
}
`
