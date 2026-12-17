"""Original material tiles and distant city. No image or location inputs."""
from pathlib import Path
import numpy as np
from scipy.ndimage import zoom, map_coordinates
from PIL import Image, ImageDraw
import random, math
out=Path(__file__).resolve().parents[1]/'public'
rng=np.random.default_rng(1249)
random.seed(121)
def noise(h,w,a,b):
    return zoom(rng.standard_normal((a,b)),(h/a,w/b),mode='grid-wrap',grid_mode=True)
def image(a):
    return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def boards():
    # Individual 7" oak strips. Warp fine longitudinal grain around growth rings.
    n=1024
    board=np.zeros((n,n,3))
    for j in range(16):
        h,w=64,1024
        y,x=np.mgrid[:h,:w]
        warp=y+noise(h,w,3,7)*1.4+.5*noise(h,w,12,10)
        long=noise(h,w,72,7)
        finer=noise(h,w,79,22)
        centers=random.uniform(-80,175)
        phase=np.hypot(warp-centers,(x-random.randint(0,w))*.05)*1.45
        figure=np.sin(phase)**6
        grain=map_coordinates(long+finer*.56,[warp,x],mode='wrap')
        v=noise(h,w,6,8)*4+noise(h,w,33,6)*3+grain*5-figure*7+rng.normal(0,3,(h,w))
        for i in range(random.choice([0,0,1,2])):
            s=np.hypot(y-random.uniform(0,h),(x-random.uniform(0,w))*.38)
            v+=np.exp(-s*.22)*(np.sin(s*3)*32-32)
        a=random.randrange(280,625)
        v[:,:a]+=random.uniform(-17,17)
        v[:,a:]+=random.uniform(-17,17)
        v[:,0]-=22
        v[:,a]-=19
        v[0]-=26
        v[1]+=5
        board[j*h:(j+1)*h]=np.roll(v,random.randrange(w),1)[:,:,None]+[161,144,126]+rng.normal(0,2,(1,1,3))
    image(board).save(out/'oak.webp',quality=90,method=6)
    n=512
    y,x=np.mgrid[:n,:n]
    # RGB channels for end grain, cotton weave and stone.
    v=noise(n,n,4,72)*7+noise(n,n,11,250)*7+noise(n,n,5,17)*8+noise(n,n,12,470)*6
    v+=np.sin(x*.52+noise(n,n,6,39)*1.1)*4
    linen=7*np.sin(x*2.09)*np.cos(y*2.09)+rng.normal(0,12,(n,n))+noise(n,n,31,35)*3
    s=noise(n,n,6,6)+noise(n,n,13,13)*.33+noise(n,n,33,33)*.18+noise(n,n,100,100)*.08
    stone=-np.exp(-abs(s-.9)*7)*22+s*3+rng.normal(0,3,(n,n))
    image(np.stack([v,linen,stone],axis=2)+128).save(out/'grain.png',optimize=True)

def city():
    foliage=random.Random(82549)
    # Cylindrical skyline. Independent seed, no real address, map or photography.
    W,H=4096,1536
    k=W/(2*math.pi)
    y,x=np.mgrid[:H,:W]
    h=660
    sky=np.clip((h-y)/510,0,1)[:,:,None]*[-96,-51,-19]+[247,246,242]
    clouds=sum(noise(720,W,a,a*3)*(18/a)**.7 for a in [13,26,52,104,208,416])
    sky[:720]+=np.clip(clouds-.05,0,1.8)[:,:,None]*[23,13,4]
    del clouds
    bg=image(sky)
    d=ImageDraw.Draw(bg)
    hills=sum(noise(1,W,1,a).flatten()*(35/a)**.94 for a in [18,34,68,136,272,544])
    for i in range(W):
        peak=int(h-22+math.sin(i*.009)*7+hills[i]*7)
        d.line((i,peak,i,h+6),(186,202,213))
        d.line((i,peak*.68+h*.32+4,i,h+8),(170,187,191))
        d.line((i,h,i,H),(159,181,191))
    del x,y,sky
    # Distant low-rise neighbourhood, with gaps for water.
    for i in range(W):
        c=int(foliage.uniform(-5,6))
        d.line((i,h+1+int(14*math.sin(i/231)),i,h+187),(178+c,192+c,196+c))
    for j in range(95000):
        u=random.randrange(W)
        v=random.uniform(.01,.27)
        if v*k< 12+9*math.sin(u/110): continue
        t=random.uniform(-32,30)*(v+.45)
        w=random.uniform(.7,4.2)
        d.rectangle((u,h+v*k,u+w,h+v*k+random.uniform(1,4)),tuple(int(c+t) for c in (171,177,172)))
    # Project a street grid and layer buildings back to front.
    def project(x,z,y):
        return (k*math.atan2(x,z)+W/2,h-k*math.atan2(y-100,math.hypot(x,z)))
    def tint(col,light=1):
        return tuple(max(0,min(255,int(c*light*(1-haze)+a*haze))) for c,a in zip(col,(204,216,226)))
    def polygon(pts,col):
        coords=[project(*pt) for pt in pts]
        if max(x for x,y in coords)-min(x for x,y in coords)>W/2:
            d.polygon([(x-W if x>W/2 else x,y) for x,y in coords],col)
            coords=[(x+W if x<W/2 else x,y) for x,y in coords]
        d.polygon(coords,col)
    def roof(x,z,y,w,l,col):
        polygon([(x,z,y),(x+w,z,y),(x+w,z+l,y),(x,z+l,y)],col)
    def building(x,z,w,l,height,col,small=False):
        glass=random.random()<.19
        if glass: col=(113,142,155)
        for is_x in (True,False):
            x1=x if is_x or x>0 else x+w
            z1=z if not is_x or z>0 else z+l
            length=w if is_x else l
            def face(a,b,low,high,c):
                def pt(t,y): return (x1+t,z1,y) if is_x else (x1,z1+t,y)
                polygon([pt(a,low),pt(b,low),pt(b,high),pt(a,high)],c)
            lum=.74 if is_x else 1.02
            face(0,length,0,height,tint(col,lum))
            if small: continue
            floors=int(height/3.25)
            nw=max(2,int(length/random.uniform(2.7,5)))
            step=length/nw
            windows=[tint((62,77,88) if not glass else (86,120,143),lum*s) for s in [.84,1,1.2,1.55,2.0]]
            for j in range(floors):
                y=height-3.25*(j+1)
                if glass or j%4==0: face(0,length,y,y+.28,tint(col,lum*1.2))
                if distance>510:
                    face(.4,length-.4,y+.82,y+2.6,tint(col,lum*.72))
                else:
                    for i in range(nw):
                        face((i+.07)*step,(i+(.95 if glass else .7))*step,y+.65,y+2.7,random.choice(windows))
        roof(x,z,height,w,l,tint((203,201,191),random.uniform(.75,1.21)))
        if not small and distance<630:
            for _ in range(6):
                u=x+random.uniform(.1,.7)*w
                v=z+random.uniform(.15,.7)*l
                width=random.uniform(2,5)
                roof(u-.6,v-.4,height+.3,width+.4,4,tint((88,91,82)))
                roof(u,v,height+.5,width,3,tint((208,211,213)))
            roof(x,z,height,.45,l,tint((240,235,232)))
            roof(x,z,height,w,.45,tint((240,235,232)))
    grid=[(i*96+12,j*96-43) for i in range(-11,11) for j in range(-11,11)]
    grid.sort(key=lambda p:-math.hypot(p[0]+38,p[1]+38))
    for x,z in grid:
        distance=math.hypot(x+38,z+38)
        haze=min(.86,distance/1150+.08)
        if distance>980:continue
        roof(x-12,z-12,0,96,96,tint((96,100,103)))
        roof(x-4,z-4,0,84,84,tint((192,188,174)))
        for i in range(0,76,11):
            roof(x+i,z-10,0,5,.32,tint((246,228,195)))
            roof(x-10,z+i,0,.32,5,tint((246,228,195)))
            if distance<520:
                auto=foliage.choice([(86,94,96),(221,213,199),(157,85,72),(97,119,143)])
                if foliage.random()<.6:roof(x+i,z-7,1.2,4,1.75,tint(auto))
                if foliage.random()<.66:roof(x-7,z+i,1.2,1.77,4,tint(auto))
        if distance<95:continue
        lots=[(x+i*39,z+j*39) for i in range(2) for j in range(2)]
        for a,b in sorted(lots,key=lambda p:-math.hypot(p[0]+18,p[1]+18)):
            height=random.choices([random.uniform(6,24),random.uniform(32,65),random.uniform(74,118)],[83,13,4])[0]
            if distance<145:height*=.46
            if distance>670:height*=.55
            building(a,b,random.uniform(25,38),random.uniform(24,38),height,random.choice([(178,138,113),(220,208,183),(202,202,196),(178,166,148),(132,119,115)]))
            for _ in range(7):
                u,v=project(a+random.uniform(0,36),b+38,random.uniform(3,9))
                r=1600/distance
                luma=random.uniform(.78,1.19)
                for branch in range(29 if distance<500 else 7):
                    angle=foliage.random()*6.283
                    radius=r*foliage.uniform(0,.85)
                    X,Y=u+radius*math.sin(angle),v+radius*math.cos(angle)
                    size=r*foliage.uniform(.19,.55)
                    col=tint((78,98,55),luma*foliage.uniform(.73,1.29)*(1+(v-Y)/r*.38))
                    d.ellipse((X-size,Y-size,X+size,Y+size),col)
    pixels=np.asarray(bg,dtype=float)+rng.normal(0,2,(H,W,1))
    image(pixels).resize((3072,1152),Image.Resampling.LANCZOS).save(out/'horizon.webp',quality=87,method=6)
boards()
city()
