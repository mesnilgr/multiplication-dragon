/* Course des Dragons — circuit « Le Récif » (monde sous-marin, décor original)
   Jardin de coraux, forêt d'algues géantes, épave et coffre au trésor, arche de roche, fosse aux méduses lumineuses.
   Le fond marin réagit : les bancs de poissons s'écartent, le coffre s'ouvre, les méduses brillent plus fort. */
import{makeKit}from'./kit.js';
const SHIP=[205,232],ARCH=[-90,240],CHEST=[150,262],TRENCH=[[-300,100],[-262,-205]];
const segD=(px,pz,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz;let t=((px-a[0])*dx+(pz-a[1])*dz)/l2;t=Math.max(0,Math.min(1,t));return Math.hypot(px-a[0]-dx*t,pz-a[1]-dz*t)};
function floorH(x,z){let h=2.2*Math.sin(x*.021+1)*Math.cos(z*.017)+1.4*Math.sin((x+z)*.045);
  const d=segD(x,z,TRENCH[0],TRENCH[1]);if(d<120){const k=1-d/120;h-=64*k*k*(3-2*k)}
  return h}
const def={monture:'tortue',
  laps:2,ocean:false,
  atmos:{zen:[.12,.55,.72],hor:[.05,.36,.5],low:[.01,.1,.2],fog:0x15607a,fogN:30,fogF:520,sun:[.15,1,.1],sunCol:0xc8f4ff,sunI:2.1,hemi:0x9fe8ff,hemiG:0x17465a},
  cp:[[0,22,-320],[150,20,-335],[290,24,-285],[375,32,-175],[405,40,-50],[385,30,75],[300,22,170],[205,30,236],[110,24,262],[0,18,255],[-90,14,240],[-200,16,200],[-285,8,105],
      [-320,-12,5],[-300,-28,-95],[-225,-2,-195],[-125,18,-280]],
  tight:[{p:[-90,14,240],r:50}],
  tick(t,dt,live){if(this._mov)for(const m of this._mov)m.update(t,live);const pp=live&&live.player&&live.racing?live.player.mesh.position:null;
    /* algues qui ondulent */
    const K=this._kelp;if(K){for(let i=0;i<K.list.length;i++){const k=K.list[i];K.d.position.set(k[0],k[1],k[2]);K.d.rotation.set(Math.sin(t*.9+k[4])*.12,k[4],Math.cos(t*.7+k[4])*.12);K.d.scale.set(1,k[3],1);K.d.updateMatrix();K.mesh.setMatrixAt(i,K.d.matrix)}K.mesh.instanceMatrix.needsUpdate=true}
    /* bancs de poissons : ils tournent, et s'écartent quand un dragon passe */
    const S=this._fish;if(S){let n=0;for(const sc of S.schools){let tgt=1;if(pp){const d=Math.hypot(pp.x-sc.c[0],pp.y-sc.c[1],pp.z-sc.c[2]);if(d<sc.r+30){tgt=2.6;if(!sc.told&&live){sc.told=1;if(!this._fishT){this._fishT=1;live.toast('🐠 Les poissons s’écartent sur ton passage !')}}}else if(d>sc.r+120)sc.told=0}
        sc.k+=(tgt-sc.k)*Math.min(1,(dt||.016)*3);sc.a+=(dt||.016)*(.5+sc.k*.5)*sc.dir;
        for(let i=0;i<sc.n;i++,n++){const f=sc.f[i],a=sc.a+f.a,rr=sc.r*f.r*sc.k;const x=sc.c[0]+Math.cos(a)*rr,z=sc.c[2]+Math.sin(a)*rr,y=sc.c[1]+f.y*sc.k+Math.sin(t*2+f.a*3)*1.2;
          S.d.position.set(x,y,z);S.d.rotation.set(0,-a+(sc.dir>0?0:Math.PI),Math.sin(t*9+i)*.15);S.d.scale.setScalar(f.s);S.d.updateMatrix();S.mesh.setMatrixAt(n,S.d.matrix)}}S.mesh.instanceMatrix.needsUpdate=true}
    /* méduses qui pulsent et montent doucement */
    const J=this._jelly;if(J){let near=0;for(let i=0;i<J.list.length;i++){const j=J.list[i];const y=j[1]+Math.sin(t*.8+j[3])*4;const ps=1+Math.sin(t*3+j[3])*.12;J.d.position.set(j[0],y,j[2]);J.d.rotation.set(0,t*.2+j[3],0);J.d.scale.set(j[4]*ps,j[4]/ps,j[4]*ps);J.d.updateMatrix();J.mesh.setMatrixAt(i,J.d.matrix);
        if(pp&&Math.hypot(pp.x-j[0],pp.y-y,pp.z-j[2])<45)near=1}J.mesh.instanceMatrix.needsUpdate=true;J.mat.emissiveIntensity+=((near?2.2:.9)-J.mat.emissiveIntensity)*.08;
      if(near&&!this._jT&&live){this._jT=1;live.toast('✨ Les méduses s’illuminent !')}if(!near&&pp&&Math.hypot(pp.x+290,pp.z+50)>320)this._jT=0}
    /* bulles */
    const B=this._bub;if(B){const p=B.A.pos;for(let i=0;i<B.n;i++){p[i*3+1]+=(dt||.016)*(5+(i%7));p[i*3]+=Math.sin(t*2+i)*.03;if(p[i*3+1]>B.top[i])p[i*3+1]=B.base[i]}B.geometry.attributes.iPos.needsUpdate=true}
    /* coffre au trésor : s'ouvre au passage */
    const C=this._chest;if(C){let open=0;if(pp)open=Math.hypot(pp.x-CHEST[0],pp.z-CHEST[1])<70?1:0;C.o+=(open-C.o)*Math.min(1,(dt||.016)*3);C.lid.rotation.x=-C.o*1.1;
      if(open&&live){if(!C.told){C.told=1;live.toast('💰 Le coffre au trésor s’ouvre !');live.sfx('unlock')}if(Math.random()<.5){const T=pp.constructor;live.emit(new T(CHEST[0],floorH(CHEST[0],CHEST[1])+5,CHEST[1]),new T((Math.random()-.5)*6,10+Math.random()*8,(Math.random()-.5)*6),1.4,1.6,[0xffd23d,0xfff3b0,0xffb21f][Math.floor(Math.random()*3)],1.2)}}else if(!open&&C.o<.05)C.told=0}
    /* baleine au loin */
    const W=this._whale;if(W){const a=t*.035;W.position.set(Math.cos(a)*560,95+Math.sin(t*.3)*6,Math.sin(a)*560);W.rotation.set(0,-a,0);W.userData.tail.rotation.x=Math.sin(t*1.4)*.35}
    const R=this._rays;if(R)R.material.opacity=.07+.025*Math.sin(t*.7)},
  async build(W,ctx){const K=makeKit(ctx,4242),T=K.T;
    /* ---- fond de sable, surface vue d'en dessous ---- */
    K.terrain(2400,150,floorH,(c,h,x,z)=>{if(h<-30)c.setHex(0x2c4a66);else if(h<-8)c.setHex(0x557a8a);else c.setHSL(.12,.32,.66+Math.sin(x*.08)*Math.cos(z*.07)*.04)},0,0);
    {const g=new T.PlaneGeometry(3000,3000,1,1).rotateX(Math.PI/2);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0x8fe6ff,transparent:true,opacity:.55,side:T.DoubleSide,fog:false}));m.position.y=150;W.add(m)}
    {const rays=[];for(let i=0;i<26;i++){const x=(K.rnd()-.5)*900,z=(K.rnd()-.5)*900;const g=new T.CylinderGeometry(6+K.rnd()*8,22+K.rnd()*16,160,10,1,true);g.translate(0,-80,0);g.rotateZ(.18);g.translate(x,150,z);rays.push(g)}
      const m=new T.Mesh(K.merge(rays.map(g=>K.part(g,0xffffff))),new T.MeshBasicMaterial({color:0xd8fbff,transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));W.add(m);def._rays=m}
    await ctx.step(.35);
    const P=[];
    /* ---- coraux : branches, cerveaux, éventails, anémones ---- */
    {const cols=[0xff6f91,0xffa94d,0xffd84d,0xb46cff,0x5ce0d0,0xff5c5c,0x7cf28a,0xff8fd8];
      for(let i=0;i<520;i++){const x=(K.rnd()-.5)*1100,z=(K.rnd()-.5)*1000;const y=floorH(x,z);if(y<-12)continue;const kind=Math.floor(K.rnd()*4),col=cols[Math.floor(K.rnd()*cols.length)],s=1+K.rnd()*1.6,top=y+9*s;
        if(ctx.distToTrack2D(x,z,top+8)<9+4*s)continue;
        if(kind===0){P.push(K.cyl(.4*s,.6*s,4*s,6,col,x,y,z));for(let b=0;b<4;b++){const a=b*1.6+K.rnd(),l=3*s;P.push(K.beam([x,y+2.5*s,z],[x+Math.cos(a)*l,y+5.5*s+K.rnd()*2*s,z+Math.sin(a)*l],.35*s,.2*s,col,6))}}
        else if(kind===1){const g=new T.SphereGeometry(2.2*s,12,8);g.scale(1,.7,1);P.push(K.part(g,col,[x,y+.8*s,z]))}
        else if(kind===2){const g=new T.CircleGeometry(3.4*s,14,0,Math.PI);P.push(K.part(g,col,[x,y,z],[0,K.rnd()*6.28,0]));const g2=new T.CircleGeometry(3.4*s,14,0,Math.PI);P.push(K.part(g2,col,[x,y,z],[0,K.rnd()*6.28+Math.PI,0]))}
        else{for(let b=0;b<6;b++){const a=b/6*6.28;P.push(K.part(new T.ConeGeometry(.35*s,2.6*s,5),col,[x+Math.cos(a)*.8*s,y+1.2*s,z+Math.sin(a)*.8*s],[Math.sin(a)*.3,0,-Math.cos(a)*.3]))}P.push(K.cyl(1.1*s,1.3*s,1.2*s,8,0xfff1d0,x,y,z))}}
      for(let i=0;i<160;i++){const x=(K.rnd()-.5)*1300,z=(K.rnd()-.5)*1200,y=floorH(x,z),s=2+K.rnd()*5;if(ctx.distToTrack2D(x,z,y+s*1.6+8)<s*1.6+8)continue;P.push(K.part(new T.DodecahedronGeometry(s,0),[0x6d7f8a,0x58707c,0x7b8a90][i%3],[x,y,z],[K.rnd(),K.rnd(),K.rnd()],[1,.7,1]))}}
    await ctx.step(.5);
    /* ---- arche de roche ---- */
    {const g=new T.TorusGeometry(36,10,8,22,Math.PI);g.rotateY(Math.PI/2+.2);P.push(K.part(g,0x6a7c88,[ARCH[0],-4,ARCH[1]]));for(let i=0;i<12;i++){const a=i/11*Math.PI;P.push(K.part(new T.DodecahedronGeometry(3+K.rnd()*2,0),[0xff6f91,0x5ce0d0,0xffd84d][i%3],[ARCH[0]+Math.sin(.2)*Math.cos(a)*36,-4+Math.sin(a)*36+8,ARCH[1]+Math.cos(.2)*Math.cos(a)*36]))}}
    /* ---- épave ---- */
    {const[x,z]=SHIP,y=floorH(x,z),H=0x6b4a32,D=0x7d5a3c;const tilt=.22;
      P.push(K.part(new T.BoxGeometry(90,14,22),H,[x,y+4,z],[0,0,tilt]),K.part(K.prismGeo(22,22,14),H,[x+52,y+4+52*Math.sin(tilt)*.0-7,z],[0,0,Math.PI/2+tilt]));
      P.push(K.part(new T.BoxGeometry(20,8,16),D,[x-30,y+14,z],[0,0,tilt]));for(let i=0;i<7;i++)P.push(K.part(new T.CylinderGeometry(1,1,.6,10),0x2a3a44,[x-35+i*11,y+4+(-35+i*11)*Math.sin(tilt),z+11.2],[Math.PI/2,0,0]));
      P.push(K.beam([x+10,y+10,z],[x+18,y+28,z+30],.9,.7,D,6));P.push(K.part(new T.BoxGeometry(.4,14,12),0xe9e2cf,[x+14,y+20,z+16],[.9,0,0]))}
    /* ---- coffre au trésor (couvercle animé) ---- */
    {const[x,z]=CHEST,y=floorH(x,z);P.push(K.box(9,5,6,0x8a5a2b,x,y,z),K.box(9.4,.8,6.4,0xd8a93a,x,y+2,z));for(let i=0;i<22;i++)P.push(K.part(new T.CylinderGeometry(.8,.8,.3,10),0xffd23d,[x+(K.rnd()-.5)*14,y+.2,z+(K.rnd()-.5)*12],[K.rnd()*.4,0,K.rnd()*.4]));
      const lid=new T.Group();lid.position.set(x,y+5,z-3);const lm=new T.Mesh(new T.BoxGeometry(9.2,2,6.2),new T.MeshStandardMaterial({color:0x8a5a2b,roughness:.7}));lm.position.set(0,1,3);const band=new T.Mesh(new T.BoxGeometry(9.6,.5,1),new T.MeshStandardMaterial({color:0xd8a93a,metalness:.6,roughness:.3}));band.position.set(0,1,5.8);lid.add(lm,band);W.add(lid);def._chest={lid,o:0}}
    K.addMerged(P);P.length=0;
    await ctx.step(.62);
    /* ---- forêt d'algues géantes (ondulent) ---- */
    {const kl=[];const zone=(cx,cz,r,n)=>{for(let i=0;i<n;i++){const a=K.rnd()*6.28,d=Math.sqrt(K.rnd())*r,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,y=floorH(x,z),h=.7+K.rnd()*.8;if(ctx.distToTrack2D(x,z,y+40*h+6)<9)continue;kl.push([x,y,z,h,K.rnd()*6.28])}};
      zone(420,-90,150,260);zone(-30,-200,120,90);zone(60,120,110,80);
      const segs=[];segs.push(K.part(new T.CylinderGeometry(.35,.5,40,5,1),0x3f8f3a,[0,20,0]));for(let k=0;k<9;k++){const g=new T.BoxGeometry(3.2,.15,1.4);g.translate(1.6,0,0);segs.push(K.part(g,k%2?0x5fb04a:0x4a9a3e,[0,5+k*4,0],[0,k*2.1,-.5]))}
      const mesh=new T.InstancedMesh(K.merge(segs),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),kl.length);mesh.frustumCulled=false;W.add(mesh);def._kelp={mesh,d:new T.Object3D(),list:kl}}
    /* ---- bancs de poissons ---- */
    {const fg=K.merge([K.part(new T.SphereGeometry(.6,8,6),0xffffff,[0,0,0],0,[.5,.7,1.3]),K.part(new T.ConeGeometry(.5,.8,4),0xffffff,[0,0,-1.1],[-Math.PI/2,0,0],[.2,1,1])]);
      const schools=[[300,26,-300,22,40,0xffa94d],[395,40,-120,20,36,0x5ce0ff],[110,22,262,26,40,0xffd84d],[-210,18,190,22,36,0xff6f91],[-310,-14,-40,24,40,0xb46cff],[-60,18,-310,22,36,0x7cf28a]];
      let total=0;schools.forEach(s=>total+=s[4]);const mesh=new T.InstancedMesh(fg,new T.MeshStandardMaterial({roughness:.4,metalness:.3}),total);mesh.frustumCulled=false;const col=new T.Color();let n=0;
      const S=schools.map(([x,y,z,r,cnt,c])=>{const sc={c:[x,y,z],r,n:cnt,k:1,a:K.rnd()*6,dir:K.rnd()<.5?1:-1,f:[]};for(let i=0;i<cnt;i++){sc.f.push({a:K.rnd()*6.28,r:.55+K.rnd()*.5,y:(K.rnd()-.5)*10,s:1.2+K.rnd()*.9});mesh.setColorAt(n++,col.setHex(c).offsetHSL((K.rnd()-.5)*.06,0,(K.rnd()-.5)*.15))}return sc});
      W.add(mesh);def._fish={mesh,d:new T.Object3D(),schools:S}}
    /* ---- méduses lumineuses dans la fosse ---- */
    {const jl=[];for(let i=0;i<46;i++){const t=K.rnd(),a=TRENCH[0],b=TRENCH[1];const x=a[0]+(b[0]-a[0])*t+(K.rnd()-.5)*140,z=a[1]+(b[1]-a[1])*t+(K.rnd()-.5)*100;const y=floorH(x,z)+10+K.rnd()*40;
        if(ctx.distToTrack2D(x,z,y+12)<14)continue;jl.push([x,y,z,K.rnd()*6.28,1.3+K.rnd()*1.4])}
      const parts=[K.part(new T.SphereGeometry(2,14,8,0,Math.PI*2,0,Math.PI/2),0xffffff)];for(let k=0;k<8;k++){const a=k/8*6.28;parts.push(K.part(new T.CylinderGeometry(.08,.04,5,4),0xffffff,[Math.cos(a)*1.3,-2.5,Math.sin(a)*1.3]))}
      const mat=new T.MeshStandardMaterial({vertexColors:true,color:0xffffff,emissive:0xff6fd8,emissiveIntensity:.9,transparent:true,opacity:.78,roughness:.3});
      const mesh=new T.InstancedMesh(K.merge(parts),mat,jl.length);mesh.frustumCulled=false;const col=new T.Color();jl.forEach((j,i)=>mesh.setColorAt(i,col.setHex([0xffb3ec,0xb3e8ff,0xd8b3ff][i%3])));W.add(mesh);def._jelly={mesh,mat,d:new T.Object3D(),list:jl}}
    /* ---- baleine au loin ---- */
    {const g=new T.Group();const M=new T.MeshStandardMaterial({color:0x35506e,roughness:.6}),Wm=new T.MeshStandardMaterial({color:0xcfdce6,roughness:.6});
      const b=new T.Mesh(new T.SphereGeometry(10,18,12),M);b.scale.set(1,.8,3.4);g.add(b);const be=new T.Mesh(new T.SphereGeometry(9.5,16,10),Wm);be.scale.set(.9,.55,3.1);be.position.y=-2.5;g.add(be);
      for(const s of[-1,1]){const f=new T.Mesh(new T.BoxGeometry(14,1,5),M);f.position.set(s*11,-3,8);f.rotation.z=s*-.4;g.add(f);const e=new T.Mesh(new T.SphereGeometry(.9,8,6),new T.MeshStandardMaterial({color:0x111111}));e.position.set(s*8,1,22);g.add(e)}
      const tail=new T.Group();tail.position.set(0,0,-32);const tf=new T.Mesh(new T.BoxGeometry(22,1.2,7),M);tf.position.z=-3;tail.add(tf);g.add(tail);g.userData.tail=tail;W.add(g);def._whale=g}
    await ctx.step(.85);
    /* ---- bulles et lueurs ---- */
    {const n=260,bb=ctx.makeBB(n,ctx.BBglow,{add:true,order:2});bb.n=n;bb.base=new Float32Array(n);bb.top=new Float32Array(n);
      for(let i=0;i<n;i++){const x=(K.rnd()-.5)*900,z=(K.rnd()-.5)*900,y=floorH(x,z);bb.A.pos.set([x,y+K.rnd()*140,z],i*3);bb.A.size[i]=.8+K.rnd()*1.6;bb.A.col.set([.8,.95,1],i*3);bb.A.alpha[i]=.55;bb.base[i]=y;bb.top[i]=148}
      bb.dirty();W.add(bb);def._bub=bb}
    {const M=[];
      /* tortues de mer */
      {const tp=[K.part(new T.SphereGeometry(2,14,8),0x4f8a3a,[0,.3,0],0,[1.2,.5,1.5]),K.part(new T.SphereGeometry(1.9,14,6),0xd9c27a,[0,0,0],0,[1.15,.25,1.45]),K.part(new T.SphereGeometry(.8,10,8),0x9fcf7a,[0,.3,3.4]),K.part(new T.BoxGeometry(5.6,.2,1.2),0x9fcf7a,[0,0,1.2],[0,.25,0]),K.part(new T.BoxGeometry(3,.2,.8),0x9fcf7a,[0,0,-1.8])];
        const TT=[[60,60,-150,90],[250,45,40,80],[-180,40,60,70],[-60,70,120,100]];
        M.push(K.movers(tp,TT.length,(i,t)=>{const q=TT[i],a=t*.12+i*1.7;return[q[0]+Math.cos(a)*q[3],q[1]+Math.sin(t*.5+i)*5,q[2]+Math.sin(a)*q[3],-a,0,Math.sin(t*1.8+i)*.12,1.4]}))}
      /* petit sous-marin jaune avec son phare */
      {const sp=[K.part(new T.CapsuleGeometry(4,12,6,12),0xffd23d,[0,0,0],[Math.PI/2,0,0]),K.part(new T.CylinderGeometry(2,2.4,4,10),0xffd23d,[0,4.5,1]),K.part(new T.CylinderGeometry(.4,.4,4,6),0x8a8a8a,[0,8,1]),K.part(new T.SphereGeometry(1.2,10,8),0xfff8c0,[0,0,10.2]),K.part(new T.BoxGeometry(6,.4,2),0xff9a3c,[0,0,-9]),K.part(new T.BoxGeometry(.4,5,2),0xff9a3c,[0,0,-9])];
        for(let k=0;k<3;k++)sp.push(K.part(new T.CylinderGeometry(1,1,.4,12),0x5ec8ff,[4.05,.5,-3+k*3.4],[0,0,Math.PI/2]));
        M.push(K.movers(sp,1,(i,t)=>{const a=t*.05;return[Math.cos(a)*300,82+Math.sin(t*.4)*5,Math.sin(a)*240,-a,0,Math.sin(t*.6)*.06]}))}
      /* crabes qui courent sur le sable près du coffre */
      {const C=[];for(let i=0;i<10;i++)C.push([CHEST[0]+(K.rnd()-.5)*60,CHEST[1]+(K.rnd()-.5)*50,K.rnd()*6]);
        const cp=[K.part(new T.SphereGeometry(1,10,6),0xe8473a,[0,.5,0],0,[1.3,.5,1]),K.part(new T.BoxGeometry(3.6,.2,.2),0xe8473a,[0,.4,0]),K.part(new T.SphereGeometry(.45,8,6),0xe8473a,[1.6,.7,.8]),K.part(new T.SphereGeometry(.45,8,6),0xe8473a,[-1.6,.7,.8]),K.part(new T.SphereGeometry(.15,6,4),0x111111,[.3,1.1,.6]),K.part(new T.SphereGeometry(.15,6,4),0x111111,[-.3,1.1,.6])];
        M.push(K.movers(cp,C.length,(i,t)=>{const c=C[i],x=c[0]+Math.sin(t*.6+c[2])*10;return[x,floorH(x,c[1])+.2,c[1],0,0,Math.sin(t*12+i)*.08,1.2]}))}
      def._mov=M}
    /* étoiles de mer et coquillages */
    {const S=[];for(let i=0;i<120;i++){const x=(K.rnd()-.5)*900,z=(K.rnd()-.5)*800,y=floorH(x,z);if(y<-10)continue;const c=[0xff7a3c,0xff4a6a,0xffd24a,0xb46cff][i%4];
        if(i%3){const g=new T.CylinderGeometry(1.4,1.4,.4,5);S.push(K.part(g,c,[x,y+.2,z],[0,K.rnd()*6,0],[1,1,1]));for(let k=0;k<5;k++){const a=k/5*Math.PI*2;S.push(K.part(new T.ConeGeometry(.6,2.4,4),c,[x+Math.cos(a)*1.6,y+.2,z+Math.sin(a)*1.6],[Math.PI/2,0,-a+Math.PI/2]))}}
        else S.push(K.part(new T.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2),0xfff1e0,[x,y,z],0,[1,.5,1.2]))}K.addMerged(S)}
    ctx.trackGlows(W,[[CHEST[0],floorH(CHEST[0],CHEST[1])+4,CHEST[1],16,0xffd23d,.8]]);
    await ctx.step(.98)}
};
export default def;
