/* Course des Dragons — boîte à outils des « Grands voyages » : un aller simple qui enchaîne terre, mer et montagne.
   Le trajet est une liste de points [x, z, altitude du sol, côte gauche, côte droite].
   « côte gauche / droite » = distance entre le trajet et le début de la terre de ce côté :
   négatif = on survole la terre, 900 = pleine mer, 80 = la côte est à 80 m. */
import{makeRiver}from'./fleuve.js';
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
export const LAND=-400,SEA=900;
export const inZone=(t,a,b,f=.03)=>sm((t-a)/f+1)*sm((b-t)/f+1);
/* teintes du sol : [teinte, saturation, clarté] */
const BIO={med:[.17,.36,.52],green:[.27,.42,.4],alp:[.28,.3,.38],desert:[.1,.52,.64],steppe:[.16,.36,.5],savane:[.13,.44,.5],tropic:[.3,.5,.34],rock:[.09,.14,.5],white:[.6,.12,.9],lune:[.1,.03,.52]};
/* mélange de deux ambiances */
const mix1=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a>4096||b>4096?[16,8,0].reduce((n,s)=>n|Math.round((a>>s&255)+((b>>s&255)-(a>>s&255))*k)<<s,0):a+(b-a)*k;
export function makeVoyage(cfg){const HW=(cfg.w||70)/2;const C=cfg.ctrl;let ct=null,V=null;
  /* position de chaque point du trajet, de 0 à 1 */
  const init=v=>{V=v;let from=0;const N=v.S.length;ct=C.map(c=>{let b=from,bd=1e18;for(let i=from;i<N;i++){const d=(v.S[i].x-c[0])**2+(v.S[i].z-c[1])**2;if(d<bd){bd=d;b=i}}from=b;return b/(N-1)})};
  const mixAt=(t,k)=>{let i=0;while(i<ct.length-2&&t>ct[i+1])i++;const u=sm((t-ct[i])/((ct[i+1]-ct[i])||1));return C[i][k]+(C[i+1][k]-C[i][k])*u};
  let off=null;const offs=v=>{init(v);off=v.S.map(s=>[mixAt(s.t,3),mixAt(s.t,4)])};
  const H=(x,z,v)=>{if(!off)offs(v);const[i]=v.near(x,z),s=v.S[i];const lat=-(x-s.x)*s.dz+(z-s.z)*s.dx,a=Math.abs(lat),o=off[i],wob=(v.nz(x*1.3,z*1.3)-.5)*70;
    const e=Math.max(-lat-o[0],lat-o[1])+(Math.min(o[0],o[1])>0?wob:0);let h;
    if(e<=0)h=cfg.abime&&cfg.abime(s.t)?-2600:Math.max(-14,-1+e*.14);
    else{const out=Math.max(0,a-HW),k=sm(e/160)*sm(out/200);h=(s.y+1.4+Math.min(out*.05,6))*sm(e/45);
      const n=v.nz(x,z);h+=(cfg.hill?cfg.hill(s.t):10)*n*k;const du=cfg.dune?cfg.dune(s.t):0;if(du>0){const w=x*.021+z*.013+Math.sin(z*.012)*1.6,q=w/Math.PI-Math.floor(w/Math.PI);h+=du*(q<.7?sm(q/.7):sm((1-q)/.3))*sm(out/90)*(.4+n)}const m=cfg.mount?cfg.mount(s.t):0;
      if(m>0){const r=1-Math.abs(v.nz(x*1.9+300,z*1.9-200)*2-1);h+=m*(Math.pow(v.nz(x*1.3-90,z*1.3+170),1.3)*.75+r*r*.45)*sm(e/160)*sm(out/(cfg.valley||170))}}
    if(e>0&&cfg.relief){const d=cfg.relief(x,z,s.t,a);if(d)h=Math.max(e>50?.4:-1,h+d)}
    for(const q of cfg.isles||[]){const d=q[2]*(1+(v.nz(x*2+q[0],z*2)-.5)*.35)-Math.hypot(x-q[0],z-q[1]);if(d>-60){const hi=d<0?-1+d*.14:Math.min(d*.25,3)+q[3]*sm(d/q[2])*(.65+.5*v.nz(x*2.3,z*2.3));h=Math.max(h,hi)}}
    for(const[t,w]of cfg.cross||[]){const c=v.at(t),u=Math.abs((x-c.x)*c.dx+(z-c.z)*c.dz+Math.sin(((z-c.z)*c.dx-(x-c.x)*c.dz)*.006)*60);if(u<w/2+60&&Math.hypot(x-c.x,z-c.z)<1300)h=Math.min(h,u<w/2?-5:-5+(h+5)*sm((u-w/2)/60))}
    return h};
  const biome=cfg.biome||(()=>'green');
  const col=(c,h,x,z,t,s)=>{if(!V)return;const b=biome(t,x,z),q=BIO[b]||BIO.green,n=V.nz(x*1.7,z*1.7),r=h-s.y;
    const snow=cfg.snow?cfg.snow(t):1e9;
    if(h<2.4&&b!=='alp'&&b!=='white'&&b!=='lune')c.setHSL(.12,.42,.74);
    else if(h>snow+n*26)c.setHSL(.58,.25,.9+n*.06);
    else if(r>70+n*40&&b!=='desert')c.setHSL(.08,.12,.4+n*.14);
    else c.setHSL(q[0]+(n-.5)*.03,q[1],q[2]+(n-.5)*.14)};
  const tick=cfg.tick;
  const def=makeRiver({w:70,...cfg,dry:true,H,col:cfg.col||col,ctrl:C.map(c=>[c[0],c[1],HW*2,c[2]]),finY:C[C.length-1][2]+(cfg.monture&&!cfg.enVol?5:17),archY:C[C.length-1][2],
    /* temps qu'il fait : neige, sable, pluie, autour du joueur */
    tick(t,dt,live){if(live.player&&live.state!=='menu'&&V){const p=live.player.mesh.position,u=V.near(p.x,p.z)[0]/(V.S.length-1);let best=0,kind=null;
        for(const z of cfg.zones||[]){const k=inZone(u,z[0],z[1],.025);if(k>best){best=k;kind=z[2]}}
        /* ciel par étapes : [position, ambiance] */
        if(cfg.ciel){let i=0;const C=cfg.ciel;while(i<C.length-2&&u>C[i+1][0])i++;const k=Math.round(sm((u-C[i][0])/(C[i+1][0]-C[i][0]))*24)/24;if(this._ck!==i+k||live.state!==this._cs){this._ck=i+k;this._cs=live.state;const A=C[i][1],B=C[i+1][1],o={};for(const q in A)o[q]=mix1(A[q],B[q],k);live.mood(o,1)}}
        else{if(kind&&kind!==this._zk){this._zk=kind}live.mood(this._zk?MOODS[this._zk]:null,best);if(best>.05)weather(kind,best,live,p,V,dt)}}
      if(tick)tick.call(this,t,dt,live)}});
  def.voyage=true;def.partner=cfg.partner;def.speed=cfg.speed||1;def.monture=cfg.monture;return def}
/* ambiances : mélangées avec celle du voyage */
const MOODS={
  haut:{zen:[.02,.05,.24],hor:[.62,.82,1],low:[.8,.88,.98],fog:0xc8dcf4,fogN:320,fogF:1250,sunI:2.6,sunCol:0xffffff,hemi:0xe8f2ff},
  snow:{zen:[.55,.66,.82],hor:[.88,.92,.98],low:[.85,.9,.96],fog:0xdfe8f2,fogN:90,fogF:620,sunI:1.9,hemi:0xf0f6ff},
  storm:{zen:[.12,.16,.26],hor:[.38,.43,.52],low:[.2,.27,.36],fog:0x59657a,fogN:70,fogF:560,sunI:.8,sunCol:0xcdd8ee,hemi:0xa8b8d0},
  sand:{zen:[.78,.58,.34],hor:[.92,.74,.48],low:[.85,.66,.4],fog:0xddb37a,fogN:40,fogF:420,sunI:1.6,hemi:0xffe2b0},
  dusk:{zen:[.2,.26,.55],hor:[1,.66,.42],low:[.8,.55,.45],fog:0xe0a884,fogN:180,fogF:950,sunI:2.4,sunCol:0xffb878,hemi:0xf0c8c0},
  night:{zen:[.05,.07,.2],hor:[.25,.24,.45],low:[.1,.13,.3],fog:0x303a63,fogN:120,fogF:800,sunI:.9,sunCol:0xbfd0ff,hemi:0x8a9bd8}};
let flash=0;
function weather(kind,k,live,p,V,dt){if(dt<=0||kind==='night'||kind==='dusk'||kind==='haut')return;const T=p.constructor,r=Math.random,n=kind==='storm'?3:4;
  for(let i=0;i<n;i++){if(r()>k)continue;const f=live.player.speed||30,s=V.S[V.near(p.x,p.z)[0]];
    const pos=new T(p.x+s.dx*(15+r()*55)+(r()-.5)*60,p.y+(r()-.2)*30,p.z+s.dz*(15+r()*55)+(r()-.5)*60);
    if(kind==='snow')live.emit(pos,new T((r()-.5)*8,-7-r()*5,(r()-.5)*8),1.6,.7+r()*.7,0xffffff,.1);
    else if(kind==='sand')live.emit(pos,new T(-s.dz*34,(r()-.5)*5,s.dx*34),1.2,1+r()*1.4,0xc98f4a,.1);
    else live.emit(pos,new T(4,-60,4),.6,.5,0x9fc4e8,.05)}
  if(kind==='storm'){flash-=dt;if(flash<0){flash=3+r()*5;if(k>.6){live.flash();live.sfx('boom')}}}}
/* accessoires communs */
export function props(R){const{K,T,ctx}=R;const P=K.part,B=(w,h,d)=>new T.BoxGeometry(w,h,d),S=(r,a=10,b=8)=>new T.SphereGeometry(r,a,b),Cy=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n);
  const cloth=(w,h,bulge=1.2)=>{const g=new T.PlaneGeometry(w,h,8,6),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)/w*2,v=a.getY(i)/h*2;a.setZ(i,bulge*(1-u*u)*(1-v*v*.6))}g.computeVertexNormals();const q=g.clone();q.index.array.reverse();q.computeVertexNormals();return[g,q]};
  const O={
    elephant(carpet=0xc8323a){const G=0x8d8a92,D=0x7a7780,a=[P(S(1.7,9,7),G,[0,3.4,0],0,[1,1,1.45]),P(S(1.15,9,7),G,[0,4.3,2.7]),P(B(.35,1.8,1.7),D,[1.25,4.4,2.3],[0,.5,-.15]),P(B(.35,1.8,1.7),D,[-1.25,4.4,2.3],[0,-.5,.15]),
      P(Cy(.42,.32,1.7),G,[0,3.4,3.75],[-.35,0,0]),P(Cy(.32,.22,1.5),G,[0,2.1,4.1],[-.1,0,0]),P(Cy(.22,.16,.8),G,[0,1.3,4.4],[-.9,0,0]),
      P(new T.ConeGeometry(.15,1.5,6),0xfff6e0,[.55,3.4,4],[1.9,0,0]),P(new T.ConeGeometry(.15,1.5,6),0xfff6e0,[-.55,3.4,4],[1.9,0,0]),P(B(2.7,.2,2.1),carpet,[0,5.05,0]),P(B(3.5,1.3,1.9),carpet,[0,4.3,0]),P(B(3.55,.25,2),0xffd24a,[0,3.75,0]),
      P(Cy(.08,.05,1.4,5),D,[0,3.4,-2.6],[.4,0,0])];
      for(const[x,z]of[[-.85,-1.4],[.85,-1.4],[-.85,1.4],[.85,1.4]])a.push(P(Cy(.5,.55,2.4),D,[x,1.2,z]));
      for(const s of[-1,1])a.push(P(S(.13,6,5),0x111111,[s*.62,4.65,3.6]));return a},
    man(c=0xc8323a){return[P(Cy(.32,.42,1.3,7),c,[0,.95,0]),P(S(.3,8,6),0xe0b088,[0,1.95,0]),P(S(.34,8,6),0xc9a227,[0,2.05,0],0,[1,.8,1]),P(Cy(.05,.05,3,4),0x7a5230,[.5,1.6,0])]},
    camel(c=0xa8443a){const a=[P(B(1.7,1.7,3.6),0xc89858,[0,3.5,0]),P(S(1,8,6),0xb88848,[0,4.6,-.7]),P(S(1,8,6),0xb88848,[0,4.6,.9]),P(B(.6,2.7,.7),0xc89858,[0,4.6,2.4],[.45,0,0]),P(B(.8,.8,1.5),0xc89858,[0,6,3.1]),P(B(2.6,1.2,1.2),c,[0,3.9,.1])];
      for(const[x,z]of[[-.5,-1.4],[.5,-1.4],[-.5,1.4],[.5,1.4]])a.push(P(B(.4,2.7,.4),0xb88848,[x,1.35,z]));return a},
    horse(c=0xffffff){const a=[P(B(1.2,1.3,2.8),c,[0,2.3,0]),P(B(.6,1.6,.7),c,[0,3.4,1.5],[.4,0,0]),P(B(.6,.7,1.4),c,[0,4,2.1]),P(B(.2,1.2,.5),0xe8dccb,[0,3.7,1.15],[.4,0,0]),P(B(.25,1.4,.3),0xe8dccb,[0,2.2,-1.6],[-.3,0,0])];
      for(const[x,z]of[[-.4,-1.1],[.4,-1.1],[-.4,1.1],[.4,1.1]])a.push(P(B(.3,1.8,.3),c,[x,.9,z]));return a},
    dog(c=0x5a6070,w=0xf4f4f0){const a=[P(S(.75,8,6),c,[0,1.5,0],0,[.9,.95,1.6]),P(S(.55,8,6),c,[0,2.1,1.35]),P(B(.4,.36,.7),w,[0,1.95,1.85]),P(S(.12,6,5),0x111111,[0,2.05,2.25]),P(Cy(.1,.22,1,5),w,[0,2.2,-1.2],[-.7,0,0]),P(B(.95,.25,.3),0xc8323a,[0,1.7,.75])];
      for(const s of[-1,1])a.push(P(new T.ConeGeometry(.18,.5,4),c,[s*.3,2.65,1.3]));for(const[x,z]of[[-.4,-.8],[.4,-.8],[-.4,.7],[.4,.7]])a.push(P(B(.22,1.1,.24),w,[x,.55,z]));return a},
    penguin(){return[P(S(.7,8,7),0x1d2433,[0,1,0],0,[1,1.35,.9]),P(S(.6,8,7),0xffffff,[0,.95,.2],0,[.9,1.2,.85]),P(S(.42,8,6),0x1d2433,[0,2.1,0]),P(new T.ConeGeometry(.12,.45,5),0xffa51f,[0,2.05,.5],[Math.PI/2,0,0]),P(B(.9,.12,.6),0xffa51f,[0,.08,.2])]},
    /* coque arrondie de navire : longueur l, largeur w */
    hull(l,w,h,c){const g=new T.CylinderGeometry(1,.62,h,16,1);g.scale(w/2,1,l/2);const a=g.attributes.position;for(let i=0;i<a.count;i++){const z=a.getZ(i)/(l/2);a.setY(i,a.getY(i)+z*z*h*.7);a.setX(i,a.getX(i)*(1-.35*z*z))}g.computeVertexNormals();return P(g,c,[0,h*.3,0])},
    trireme(sail=0xf6ead0,band=0xc8323a){const a=[O.hull(17,3.6,2.4,0x5a3620),P(B(2.6,.2,13),0xa87a48,[0,2,0]),P(Cy(.14,.18,9,6),0x6a4a2a,[0,6,0]),P(Cy(.1,.1,8,5),0x6a4a2a,[0,9.6,.1],[0,0,Math.PI/2]),P(new T.TorusGeometry(1.4,.22,6,12,4),0x5a3620,[0,5,-8.2],[0,Math.PI/2,0]),P(new T.ConeGeometry(.4,2.6,6),0xc9a227,[0,.4,9.2],[Math.PI/2,0,0])];
      for(const g of cloth(7.4,5.2))a.push(P(g,sail,[0,6.8,.3]));for(const g of cloth(7.4,1.1,.5))a.push(P(g,band,[0,6.8,1.25]));
      for(const s of[-1,1]){for(let i=0;i<8;i++)a.push(P(B(3.4,.1,.2),0xc49a63,[s*2.9,.9,-4.6+i*1.3],[0,0,s*-.42]));a.push(P(S(.42,8,6),0xffffff,[s*1.05,2.1,6.9],0,[.4,1,1]),P(S(.2,6,5),0x16335a,[s*1.22,2.1,7],0,[.5,1,1]))}return a},
    caravel(sail=0xfff8ea,cross=0xc8323a){const a=[O.hull(18,5.4,3.4,0x6b4326),P(B(4,.3,12),0xa87a48,[0,2.9,0]),P(B(4.2,2.6,4.4),0x7d5230,[0,4.2,-6.4]),P(B(3.6,1.4,3),0x7d5230,[0,3.8,6.4]),P(Cy(.1,.14,5,5),0x5a3a20,[0,4.8,9.6],[1.1,0,0])];
      for(const[z,h,w]of[[4.4,11,6.4],[-.6,14,8],[-6,9.5,4.8]]){a.push(P(Cy(.16,.22,h,6),0x5a3a20,[0,2.8+h/2,z]),P(Cy(.1,.1,w+.6,5),0x5a3a20,[0,2.8+h*.86,z+.1],[0,0,Math.PI/2]));const sh=h*.56;for(const g of cloth(w,sh,1.6))a.push(P(g,sail,[0,2.8+h*.56,z+.3]));
        a.push(P(B(w*.12,sh*.66,.12),cross,[0,2.8+h*.56,z+1.95]),P(B(w*.5,sh*.14,.12),cross,[0,2.8+h*.6,z+1.9]),P(B(.1,.7,1.5),cross,[0,3.1+h,z-.7]))}return a},
    tent(c=0xf2e4c4,d=0xc8323a){return[P(new T.ConeGeometry(3.6,4.4,8),c,[0,2.2,0]),P(new T.ConeGeometry(1.2,1.5,8),d,[0,3.75,0]),P(B(1.4,2,.3),0x4a3322,[0,1,2.9],[-.25,0,0])]},
    yurt(c=0xfaf4e6,d=0xc8323a){return[P(Cy(3.4,3.4,2.6,14),c,[0,1.3,0]),P(new T.ConeGeometry(3.7,1.9,14),c,[0,3.5,0]),P(Cy(3.46,3.46,.45,14),d,[0,2.3,0]),P(B(1.4,2,.3),0x2f6fae,[0,1,3.35]),P(Cy(.7,.7,.4,8),d,[0,4.4,0])]},
    /* mur crénelé entre deux points */
    wall(a,b,h,th,c,y0){const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),ry=-Math.atan2(dz,dx),out=[];const n=Math.max(1,Math.round(l/14));
      for(let i=0;i<n;i++){const u=(i+.5)/n,x=a[0]+dx*u,z=a[1]+dz*u,y=y0??Math.max(0,R.ground(x,z));out.push(P(B(l/n+.6,h+4,th),c,[x,y+h/2-2,z],[0,ry,0]));for(let k=0;k<3;k++){const v=(i+(k+.5)/3)/n;out.push(P(B(l/n/5,1.6,th),c,[a[0]+dx*v,y+h+.7,a[1]+dz*v],[0,ry,0]))}}return out},
    tower(x,z,r,h,c,cap,y0){const y=y0??Math.max(0,R.ground(x,z)),o=[P(Cy(r,r*1.12,h+4,12),c,[x,y+h/2-2,z]),P(Cy(r*1.18,r*1.1,1.6,12),c,[x,y+h+.6,z])];if(cap)o.push(P(new T.ConeGeometry(r*1.3,r*1.7,12),cap,[x,y+h+1.4+r*.85,z]));return o},
    /* place un groupe de pièces (décor fixe) : liste [x, z, rotation, échelle, y?] */
    scatter(parts,list,mat){if(!list.length)return;const im=new T.InstancedMesh(K.merge(parts),mat||new T.MeshLambertMaterial({vertexColors:true}),list.length),dm=ctx.dummy;list.forEach((q,i)=>{dm.position.set(q[0],q[4]??R.ground(q[0],q[1]),q[1]);dm.rotation.set(0,q[2]||0,0);dm.scale.setScalar(q[3]||1);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});im.computeBoundingSphere();return K.add(im)},
    /* file de marcheurs qui avance le long du trajet */
    march(parts,n,t0,t1,{off=0,gap=9,speed=4,scale=1.5,bob=.25,y=null}={}){const sp=R.S,N=sp.length,L=(t1-t0)*R.len;R.mov.push(K.movers(parts,n,(i,t)=>{const u=t0+(((t*speed+i*gap)%L)/L)*(t1-t0),s=R.at(u),x=s.x-s.dz*off,z=s.z+s.dx*off,f=u*(N-1)%1,q=sp[Math.min(N-1,Math.floor(u*(N-1))+1)],s0=sp[Math.floor(u*(N-1))],xx=s0.x+(q.x-s0.x)*f-s.dz*off,zz=s0.z+(q.z-s0.z)*f+s.dx*off;return[xx,(y??R.ground(xx,zz))+Math.abs(Math.sin(t*3+i))*bob,zz,Math.atan2(s.dx,s.dz),0,Math.sin(t*3+i)*.03,scale]}))},
    /* navires qui suivent le trajet en mer */
    fleet(parts,n,t0,t1,{spread=140,min=26,speed=.004,scale=1.5}={}){const B2=[];for(let i=0;i<n;i++)B2.push([K.rnd(),(i%2?1:-1)*(min+K.rnd()*spread),K.rnd()*6]);R.mov.push(K.movers(parts,n,(i,t)=>{const b=B2[i],u=t0+((b[0]+t*speed)%1)*(t1-t0),s=R.at(u),o=b[1],N=R.S.length,k=u*(N-1),a=R.S[Math.floor(k)],c=R.S[Math.min(N-1,Math.floor(k)+1)],f=k%1;const x=a.x+(c.x-a.x)*f-s.dz*o,z=a.z+(c.z-a.z)*f+s.dx*o;const e=sm(Math.min((u-t0),(t1-u))/(t1-t0)/.05);return[x,Math.sin(t*1.3+b[2])*.35-.2,z,Math.atan2(s.dx,s.dz),Math.sin(t*1.1+b[2])*.05,Math.sin(t+b[2])*.05,scale*Math.max(.01,e)]}))}};
  return O}
