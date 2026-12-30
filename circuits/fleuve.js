/* Course des Dragons — boîte à outils des pistes « fleuves » : un aller simple de la source jusqu'à la mer.
   Le fleuve est décrit par des points [x, z, largeur, altitude de l'eau] de la source à l'embouchure. */
import{makeKit}from'./kit.js';
/* Catmull-Rom 2D/3D puis rééchantillonnage régulier */
function sampleRiver(ctrl,n=700){const P=ctrl;const raw=[];const seg=P.length-1;
  for(let i=0;i<seg;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
    for(let k=0;k<20;k++){const t=k/20,t2=t*t,t3=t2*t;const f=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);
      raw.push([f(p0[0],p1[0],p2[0],p3[0]),f(p0[1],p1[1],p2[1],p3[1]),p1[2]+(p2[2]-p1[2])*t,p1[3]+(p2[3]-p1[3])*(t*t*(3-2*t))])}}
  raw.push([...P[P.length-1]]);const acc=[0];for(let i=1;i<raw.length;i++)acc.push(acc[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]));
  const len=acc[acc.length-1],S=[];let j=0;for(let k=0;k<=n;k++){const d=k/n*len;while(j<acc.length-2&&acc[j+1]<d)j++;const u=(d-acc[j])/((acc[j+1]-acc[j])||1),a=raw[j],b=raw[j+1];
    S.push({x:a[0]+(b[0]-a[0])*u,z:a[1]+(b[1]-a[1])*u,w:a[2]+(b[2]-a[2])*u,y:a[3]+(b[3]-a[3])*u,t:k/n})}
  for(let k=0;k<S.length;k++){const a=S[Math.max(0,k-1)],b=S[Math.min(S.length-1,k+1)],l=Math.hypot(b.x-a.x,b.z-a.z)||1;S[k].dx=(b.x-a.x)/l;S[k].dz=(b.z-a.z)/l}
  return{S,len}}
const nz=(x,z)=>(Math.sin(x*.0123+Math.sin(z*.0071)*2.1)*Math.cos(z*.0109+Math.sin(x*.0053)*1.7)+Math.sin((x+z)*.031)*.35+1.35)/2.7;
export function ctrlT(ctrl){const d=[0];for(let i=1;i<ctrl.length;i++)d.push(d[i-1]+Math.hypot(ctrl[i][0]-ctrl[i-1][0],ctrl[i][1]-ctrl[i-1][1]));return d.map(v=>v/d[d.length-1])}
export function makeRiver(cfg){
  /* monture au ras du sol ou de l'eau : chemin plus droit, fleuve assez large */
  const ras=!!cfg.monture&&!cfg.enVol;if(ras&&!cfg.dry)cfg={...cfg,ctrl:cfg.ctrl.map(c=>[c[0],c[1],Math.max(c[2],50),c[3]])};
  const{S,len}=sampleRiver(cfg.ctrl,cfg.samples||700);const N=S.length;
  const at=t=>S[Math.max(0,Math.min(N-1,Math.round(t*(N-1))))];
  const side=(t,sd,off)=>{const s=at(t);return[s.x-s.dz*sd*(s.w/2+off),s.z+s.dx*sd*(s.w/2+off)]};
  const end=S[N-1],dirE=[end.dx,end.dz];
  /* recherche du point de fleuve le plus proche (grille grossière pour aller vite) */
  const CELL=200,grid=new Map();S.forEach((s,i)=>{const k=Math.floor(s.x/CELL)+','+Math.floor(s.z/CELL);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i)});
  const near=(x,z)=>{const cx=Math.floor(x/CELL),cz=Math.floor(z/CELL);let best=-1,bd=1e18;for(let r=0;r<6&&(best<0||r<2);r++){for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const L=grid.get((cx+a)+','+(cz+b));if(L)for(const i of L){const d=(S[i].x-x)**2+(S[i].z-z)**2;if(d<bd){bd=d;best=i}}}}
    if(best<0){for(let i=0;i<N;i+=4){const d=(S[i].x-x)**2+(S[i].z-z)**2;if(d<bd){bd=d;best=i}}}return[best,Math.sqrt(bd)]};
  const lakes=cfg.lakes||[];const V={near,S,nz,at,side,end,dirE,len};/* outils passés aux pistes « voyages » (relief sur mesure) */
  const H=cfg.H?(x,z)=>cfg.H(x,z,V):(x,z)=>{const pe=(x-end.x)*dirE[0]+(z-end.z)*dirE[1];if(pe>-10){const lat=Math.abs(-(x-end.x)*dirE[1]+(z-end.z)*dirE[0]);if(pe>40||lat>end.w/2+30)return -14+Math.min(0,-(pe-40)*.02)}
    const[i,d]=near(x,z),s=S[i],half=s.w/2;let h;
    if(d<half+16)h=s.y-4;else{const e=d-half-16;h=s.y+1.2+Math.min(e*.18,5);const k=Math.min(1,e/180);h+=(cfg.hill?cfg.hill(s.t):12)*nz(x,z)*k*k;
      const m=cfg.mount?cfg.mount(s.t):0;if(m>0){const k2=Math.min(1,e/260);h+=m*Math.pow(nz(x*1.7+300,z*1.7-200),1.6)*k2*k2}
      const cy=cfg.canyon?cfg.canyon(s.t):0;if(cy>0){const k3=Math.min(1,Math.max(0,(e-4)/40));h+=cy*k3*k3*(3-2*k3)}}
    if(pe>-80){const lat=Math.abs(-(x-end.x)*dirE[1]+(z-end.z)*dirE[0]);if(lat>end.w/2+30)h=Math.min(h,-14+(-pe)*.2)}
    for(const L of lakes){const dl=Math.hypot(x-L[0],z-L[1]);if(dl<L[2]+40){const k=Math.max(0,Math.min(1,(dl-L[2])/40));h=Math.min(h,L[3]-4+k*(h-L[3]+4))}}
    return h};
  /* piste : au-dessus du fleuve, puis embouchure, puis retour très haut (jamais parcouru) */
  const cp=[];const step=cfg.cpStep||200;const nC=Math.max(8,Math.round(len/step));
  for(let k=0;k<=nC;k++){const t=k/nC,s=at(t);const wig=ras?0:Math.sin(k*1.7)*Math.min(8,s.w*.15);cp.push([s.x-s.dz*wig,s.y+(cfg.trackY?cfg.trackY(t,s):ras?5:18),s.z+s.dx*wig])}
  const finIdx=cp.length;cp.push([end.x+dirE[0]*230,cfg.finY??14,end.z+dirE[1]*230]);
  const lat=[-dirE[1],dirE[0]];const s0=S[0],dir0=[S[0].dx,S[0].dz];
  cp.push([end.x+dirE[0]*700+lat[0]*400,160,end.z+dirE[1]*700+lat[1]*400]);
  for(let k=8;k>=1;k--){const s=at(k/9);cp.push([s.x+(-s.dz)*2600,520,s.z+s.dx*2600])}
  cp.push([s0.x-dir0[0]*1600+lat[0]*600,cp[0][1]+40,s0.z-dir0[1]*1600+lat[1]*600]);cp.push([s0.x-dir0[0]*700,cp[0][1],s0.z-dir0[1]*700]);cp.push([s0.x-dir0[0]*300,cp[0][1],s0.z-dir0[1]*300]);
  const P=(t)=>{const s=at(t);return[s.x,s.z]};const TT=v=>Array.isArray(v)?near(v[0],v[1])[0]/(N-1):v;
  const def={ctrl:cfg.ctrl,laps:1,ocean:true,oceanY:0,atmos:cfg.atmos,cp,finIdx,tight:(cfg.tight||[]).map(([t,r])=>{const s=at(t);return{p:[s.x,s.y+18,s.z],r}}),
    countries:(cfg.countries||[]).map(([t,...r])=>[...P(TT(t)),...r]),places:(cfg.places||[]).map(([t,...r])=>[...P(TT(t)),...r]),finishSay:cfg.finishSay,
    tick(t,dt,live){if(this._crowds&&live)for(const c of this._crowds)c&&c.update(t,live);if(this._mov)for(const m of this._mov)m.update(t,live);if(cfg.tick)cfg.tick.call(this,t,dt,live)},
    async build(W,ctx){const K=makeKit(ctx,cfg.seed||7),T=K.T;
      /* ce qui bouge s'écarte du chemin des coureurs */
      if(ras){const mv=K.movers;K.movers=(parts,n,fn,mat)=>{let r=0,haut=0;for(const p of parts){p.computeBoundingBox();const b=p.boundingBox;r=Math.max(r,b.max.x,-b.min.x);haut=Math.max(haut,b.max.y)}
        return mv(parts,n,(i,t,live)=>{const q=fn(i,t,live);if(!q||q[1]<-60)return q;const e=q[6]??1,lim=15+Math.min(16,r*e),[k,d]=near(q[0],q[2]);if(d>=lim||(cfg.des&&k/(N-1)<cfg.des))return q;const s=S[k];if(q[1]>s.y+13||q[1]+haut*e<s.y-1)return q;const lat=-(q[0]-s.x)*s.dz+(q[2]-s.z)*s.dx,m=(lat<0?-lim:lim)-lat;q[0]-=s.dz*m;q[2]+=s.dx*m;return q},mat)}}
      /* bornes du terrain */
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;S.forEach(s=>{x0=Math.min(x0,s.x);x1=Math.max(x1,s.x);z0=Math.min(z0,s.z);z1=Math.max(z1,s.z)});
      const cx=(x0+x1)/2,cz=(z0+z1)/2,size=Math.max(x1-x0,z1-z0)+1800;
      const col=cfg.col||((c,h,x,z,t,s)=>{if(h<s.y+1.5)c.setHex(0xd9c9a0);else if(h>s.y+90)c.setHex(0xf4f6fa);else c.setHSL(.27,.4,.42+nz(x,z)*.12)});
      K.terrain(size,cfg.seg||300,H,(c,h,x,z)=>{if(h<0){c.setHex(cfg.fond??0xd9c79a);return}const[i]=near(x,z);col(c,h,x,z,S[i].t,S[i])},cx,cz);
      await ctx.step(.3);
      /* eau du fleuve : bande qui suit la pente */
      if(!cfg.dry){const pos=[];for(let i=0;i<N-1;i++){const a=S[i],b=S[i+1],wa=a.w/2+6,wb=b.w/2+6;const A=[a.x-a.dz*wa,a.y+.4,a.z+a.dx*wa],B=[a.x+a.dz*wa,a.y+.4,a.z-a.dx*wa],C=[b.x-b.dz*wb,b.y+.4,b.z+b.dx*wb],D=[b.x+b.dz*wb,b.y+.4,b.z-b.dx*wb];pos.push(...A,...B,...C,...C,...B,...D)}
        const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();ctx.oceanMat.side=T.DoubleSide;W.add(new T.Mesh(g,ctx.oceanMat))}
      for(const L of lakes){const m=new T.Mesh(new T.CircleGeometry(L[2]+30,48).rotateX(-Math.PI/2),ctx.oceanMat);m.position.set(L[0],L[3]+.4,L[1]);W.add(m)}
      await ctx.step(.4);
      /* arche d'arrivée à l'embouchure */
      {const ex=end.x+dirE[0]*230,ez=end.z+dirE[1]*230,ry=Math.atan2(dirE[0],dirE[1]);const g=new T.Group();g.position.set(ex,cfg.archY||0,ez);g.rotation.y=ry;
        const Pp=[];for(const sx of[-18,18])Pp.push(K.cyl(2.4,2.8,34,12,0xfff4e0,sx,-6,0),K.part(new T.ConeGeometry(3.4,7,12),0xff6f9f,[sx,31.5,0]));const m=new T.Mesh(K.merge(Pp),K.stone);g.add(m);
        const cv=document.createElement('canvas');cv.width=512;cv.height=64;const x=cv.getContext('2d');for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#2b2350':'#fff';x.fillRect(i*16,j*16,16,16)}x.fillStyle='#ff6f9f';x.fillRect(140,8,232,48);x.fillStyle='#fff';x.font='bold 36px sans-serif';x.textAlign='center';x.fillText('ARRIVÉE',256,45);
        const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;const ban=new T.Mesh(new T.BoxGeometry(38,4.6,.6),[K.lam,K.lam,K.lam,K.lam,new T.MeshBasicMaterial({map:tex}),new T.MeshBasicMaterial({map:tex})]);ban.position.y=24;g.add(ban);K.add(g)}
      const R={S,at,side,H,near,K,T,ctx,W,mov:[],crowds:[],tOf:(x,z)=>near(x,z)[0]/(N-1),
        ground:(x,z)=>Math.max(H(x,z),-2),
        /* rives boisées : kind tree|fir|palm|acacia */
        bank(t0,t1,n,kind='tree',pal,off=[8,90]){const L=[];for(let i=0;i<n;i++){const t=t0+(t1-t0)*K.rnd(),sd=K.rnd()<.5?-1:1,o=off[0]+K.rnd()*(off[1]-off[0]);const[x,z]=side(t,sd,o);const y=H(x,z);if(y<(cfg.H?1:at(t).y+.5))continue;if(ctx.distToTrack2D(x,z,y+16)<8)continue;L.push([x,z,2.4+K.rnd()*1.4,y])}R.trees(L,kind,pal)},
        trees(L,kind='tree',pal){if(!L.length)return;let geo;
          if(kind==='fir')geo=K.merge([K.part(new T.CylinderGeometry(.15,.2,1,5),0x5a3d26,[0,.5,0]),K.part(new T.ConeGeometry(1,2.4,7),0x2f6b3a,[0,1.9,0]),K.part(new T.ConeGeometry(.75,1.8,7),0x3a7d44,[0,2.9,0])]);
          else if(kind==='palm'){const g=[K.part(new T.CylinderGeometry(.08,.14,3.4,5),0x8a6a45,[0,1.7,0])];for(let i=0;i<7;i++){const f=new T.BoxGeometry(.18,.05,1.8);f.translate(0,0,.9);g.push(K.part(f,i%2?0x3f8f3a:0x56a447,[0,3.4,0],[.55,i*.9,0]))}geo=K.merge(g)}
          else if(kind==='acacia')geo=K.merge([K.part(new T.CylinderGeometry(.08,.14,2.2,5),0x6b4a2f,[0,1.1,0]),K.part(new T.CylinderGeometry(1.6,1.3,.45,9),0x6a8f3a,[0,2.4,0])]);
          else{K.trees(L.map(q=>[q[0],q[1],q[2],q[3]]),pal);return}
          const im=new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true}),L.length),dm=ctx.dummy;L.forEach((q,i)=>{dm.position.set(q[0],q[3]||0,q[1]);dm.rotation.set(0,K.rnd()*6,0);dm.scale.setScalar(q[2]*1.6);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});K.add(im)},
        /* petite ville le long du fleuve */
        town(t,sd,{n=60,spread=200,style='euro',colors,h=[6,10]}={}){const[cx,cz]=side(t,sd,60+spread*.3);const L=[];const pal=colors||({euro:[0xf4ede0,0xf2e2c4,0xe9d8c0,0xfff6ea],mud:[0xd9b98a,0xe2c89a,0xcfae7c],brick:[0xb5574a,0xa8513f,0xc06a52],white:[0xffffff,0xf4f1ea]}[style])||[0xffffff];
          for(let i=0;i<n*3&&L.length<n;i++){const x=cx+(K.rnd()-.5)*spread,z=cz+(K.rnd()-.5)*spread;const[j,d]=near(x,z);if(d<S[j].w/2+18)continue;const y=H(x,z);if(y<0)continue;const w=7+K.rnd()*6,dd=7+K.rnd()*5,hh=h[0]+K.rnd()*(h[1]-h[0]);if(ctx.distToTrack2D(x,z,y+hh+14)<w+8)continue;
            L.push([x,y-1,z,w,hh+1,dd,pal[Math.floor(K.rnd()*pal.length)],K.rnd()*6.28])}
          K.blocks(L,{type:style==='mud'?'plain':style==='brick'?'brick':'house',roof:style==='mud'||style==='white'?'flat':'gable',roofColor:style==='brick'?0x4a3a38:0xb6503a,roofH:[2.5,4]});return[cx,cz]},
        /* bateaux qui descendent ou remontent le fleuve */
        boats(t0,t1,n,parts,{speed=.004,scale=1.6}={}){const B=[];for(let i=0;i<n;i++)B.push({u:K.rnd(),dir:K.rnd()<.5?1:-1,off:(K.rnd()-.5)*.5});
          R.mov.push(K.movers(parts,n,(i,t)=>{const b=B[i];let u=((b.u+t*speed*b.dir)%1+1)%1;const tt=t0+(t1-t0)*u,s=at(tt);const o=b.off*s.w;return[s.x-s.dz*o,s.y+.5+Math.sin(t*1.5+i)*.15,s.z+s.dx*o,Math.atan2(s.dx,s.dz)+(b.dir>0?0:Math.PI),0,Math.sin(t+i)*.04,scale]}))},
        sail(c=0xffffff,hull=0x8a5a2b){return[K.part(new T.BoxGeometry(2.4,1,7),hull,[0,.3,0]),K.part(new T.CylinderGeometry(.1,.1,9,4),0x5a4030,[0,5,0]),K.part(K.prismGeo(.1,5.5,8),c,[0,1.2,.5],[0,Math.PI/2,0])]},
        barge(c=0x2f4f6f){return[K.part(new T.BoxGeometry(4,1.6,16),c,[0,.6,0]),K.part(new T.BoxGeometry(3.6,2.4,3.2),0xffffff,[0,2.4,-5.6]),K.part(new T.BoxGeometry(3.4,1,9),0x8a6a45,[0,1.8,1.5])]}};
      if(cfg.dry)ctx.oceanMat.side=T.DoubleSide;await cfg.decor(R);
      await ctx.step(.92);
      if(cfg.nuages!==false)K.clouds(K.puffRing(60,300,1400,180,280,cx,cz));
      ctx.trackGlows(W,cfg.glows?cfg.glows(R):[]);
      def._mov=R.mov;def._crowds=R.crowds;
      await ctx.step(.98)}};
  /* hauteur du sol tel qu'il est dessiné (mêmes triangles que le terrain), pour marcher dessus */
  /* avancée (0 à 1) et hauteur du trajet au point le plus proche */
  const proj=(x,z)=>{const i=near(x,z)[0],s=S[i],d=(x-s.x)*s.dx+(z-s.z)*s.dz,q=S[Math.max(0,Math.min(N-1,i+(d>0?1:-1)))],l=Math.hypot(q.x-s.x,q.z-s.z)||1,k=q===s?0:Math.min(1,Math.abs(d)/l);return[(i+Math.sign(d)*k)/(N-1),s.y+(q.y-s.y)*k]};
  def.ou=(x,z)=>proj(x,z)[0];def.rail=(x,z)=>proj(x,z)[1]+2.75;
  {let g=null;const sg=cfg.seg||300,memo=new Map();const terre=(x,z)=>{if(!g){let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;S.forEach(s=>{x0=Math.min(x0,s.x);x1=Math.max(x1,s.x);z0=Math.min(z0,s.z);z1=Math.max(z1,s.z)});const z=Math.max(x1-x0,z1-z0)+1800;g={x:(x0+x1)/2-z/2,z:(z0+z1)/2-z/2,d:z/sg}}
    const u=(x-g.x)/g.d,v=(z-g.z)/g.d,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,h=(i,j)=>{const k=i*4096+j;let y=memo.get(k);if(y===undefined)memo.set(k,y=H(g.x+i*g.d,g.z+j*g.d));return y};
    return a+b<1?h(i,j)+(h(i+1,j)-h(i,j))*a+(h(i,j+1)-h(i,j))*b:h(i+1,j+1)+(h(i,j+1)-h(i+1,j+1))*(1-a)+(h(i+1,j)-h(i+1,j+1))*(1-b)};
    def.sol=cfg.dry?terre:(x,z)=>Math.max(terre(x,z),proj(x,z)[1]+.4)}
  def.R={S,at,side,H};return def}
