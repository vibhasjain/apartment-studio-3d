// Diffuse sky, integrated into first-order directional light probes. Inch units.
// Compile with clang++ -std=c++20 -O3 -pthread. No assets or external libraries.
#include <algorithm>
#include <atomic>
#include <cmath>
#include <iostream>
#include <thread>
#include <vector>
using namespace std;
using V=float __attribute__((ext_vector_type(3)));
struct Box{V lo,hi; float rho;};
vector<Box> boxes;
struct Node{Box b; int l=-1,r=-1;};
vector<Node> tree;
int split(int a,int b){
  Box bounds=boxes[a];
  for(int i=a+1;i<b;i++)for(int j=0;j<3;j++){
    bounds.lo[j]=min(bounds.lo[j],boxes[i].lo[j]);
    bounds.hi[j]=max(bounds.hi[j],boxes[i].hi[j]);
  }
  int id=tree.size();
  tree.push_back({bounds});
  if(b==a+1) return id;
  V span=bounds.hi-bounds.lo;
  int k=span.x>span.z?0:2;if(span.y>span[k])k=1;
  int m=(a+b)/2;
  nth_element(boxes.begin()+a,boxes.begin()+m,boxes.begin()+b,[k](Box p,Box q){return p.lo[k]+p.hi[k]<q.lo[k]+q.hi[k];});
  tree[id].l=split(a,m);tree[id].r=split(m,b);
  return id;
}
thread_local unsigned seed;
float randomFloat(){
  seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;
  return (seed>>8)*(1.f/16777216.f);
}
V sphere(float y,float a){
  float r=sqrtf(max(0.f,1-y*y));
  return V{r*cosf(a),y,r*sinf(a)};
}
float bounce(V p,V d){
  float light=1;
  for(int depth=0;depth<5;depth++){
    V inv=1.f/d;
    int stack[32]={0}, top=1;
    float distance=1e5;
    V n={0,1,0};
    float rho=1;
    while(top){
      const auto &node=tree[stack[--top]];
      V a=(node.b.lo-p)*inv,b=(node.b.hi-p)*inv;
      V near=__builtin_elementwise_min(a,b),far=__builtin_elementwise_max(a,b);
      float t=max(near.x,max(near.y,near.z));
      if(t>=distance || min(far.x,min(far.y,far.z))<max(.0001f,t))continue;
      if(node.l!=-1){stack[top++]=node.l;stack[top++]=node.r;continue;}
      if(t<0)return 0;
      int k=t==near.x?0:t==near.y?1:2;
      n=V{0,0,0};n[k]=d[k]>0?-1:1;
      distance=t;rho=node.b.rho;
    }
    if(distance>1e4) return light*(.53f+.47f*d.y);
    light*=rho;
    p+=d*distance+n*.005f;
    d=n+sphere(2*randomFloat()-1,6.283185f*randomFloat());
    d*=1.f/sqrtf(d.x*d.x+d.y*d.y+d.z*d.z+1e-12f);
  }
  return .012f*light;
}
constexpr int W=100,D=128,H=28, pointCount=W*D*H;
V data3[pointCount];bool solid[pointCount];
atomic<int> nextPoint=0;
void compute(int samples){
  for(int i;(i=nextPoint++)<pointCount;){
    seed=i+122405;
    V p={60.f+4*(i%W),.2f+3.98f*(i/(W*D)),88.f+4*(i/W%D)};
    for(const auto &b:boxes)if(__builtin_reduce_and((p>=b.lo)&(p<=b.hi))){solid[i]=true;break;}
    if(solid[i])continue;
    V sum={0,0,0};float a=randomFloat()*6.283185f;
    for(int s=0;s<samples;s++){
      V d=sphere(2*(s+.5f)/samples-1,a+2.399963f*s);
      sum+=V{1,d.x,d.z}*bounce(p,d);
    }
    data3[i]=sum/float(samples);
  }
}
int main(int argc,char **argv){
  Box b;
  float x,y,z,u,v,w;
  while(cin>>x>>y>>z>>u>>v>>w>>b.rho){
    b.lo=V{x,y,z};b.hi=V{u,v,w};boxes.push_back(b);
  }
  split(0,boxes.size());
  vector<thread> workers;
  for(int i=0;i<10;i++)workers.emplace_back(compute,argc>1?atoi(argv[1]):384);
  for(auto &t:workers)t.join();
  // Fill solid probes from their neighbours, then smooth sampling noise.
  for(int pass=0;pass<5;pass++){
    vector<V> tmp(pointCount);
    for(int i=0;i<pointCount;i++){
      int weight=solid[i]?0:9;
      V sum=data3[i]*float(weight);
      for(int d:{-1,1,-W,W,-W*D,W*D})if(i+d>=0&&i+d<pointCount&&!solid[i+d]){
        sum+=data3[i+d];weight++;
      }
      tmp[i]=weight?sum/float(weight):data3[i];
    }
    for(int i=0;i<pointCount;i++)if(solid[i]||pass>=3){
      data3[i]=tmp[i];if(data3[i].x>0)solid[i]=false;
    }
  }
  cout<<"P6\n"<<W*7<<" "<<D*4<<"\n255\n";
  for(int y=0;y<D*4;y++)for(int x=0;x<W*7;x++){
    V v=data3[x%W+(y%D)*W+(x/W+7*(y/D))*W*D];
    V rgb={sqrtf(v.x)*370,128+v.y*525,128+v.z*525};
    for(int c=0;c<3;c++)cout.put((char)clamp(roundf(rgb[c]),0.f,255.f));
  }
}
