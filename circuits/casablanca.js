/* Course des Dragons — circuit « Casablanca » (décor stylisé et original, au coucher du soleil)
   Départ au ras des vagues, virage autour du minaret de la mosquée Hassan II, Corniche d'Aïn Diab et phare d'El Hank,
   ancienne médina, stade Mohammed V (piscines olympiques, terrains d'entraînement), centre-ville Art déco et place Mohammed V, port. */
import{makeKit}from'./kit.js';
const MIN=[235,-215],HALL=[305,-185],HANK=[-20,-205],MED={x0:-450,x1:-215,z0:45,z1:175},STAD=[-40,332],POOL=[-40,450],PLACE=[290,215],WIL=[262,262],PORT={x0:450,x1:760,z0:-120,z1:40};
const PITCHES=[[-215,420,0],[-215,490,0],[125,445,0],[-140,560,Math.PI/2]];
/* côte : la terre est au sud (z plus grand) ; plate-forme de la mosquée et pointe d'El Hank avancent dans l'océan */
function coastZ(x){let z=-130+Math.sin(x*.011)*8;
  if(x>140&&x<360)z=Math.min(z,-262);
  const dh=Math.abs(x-HANK[0]);if(dh<60)z=Math.min(z,-130-85*(1-(dh/60)**2));
  if(x>450)z=Math.max(z,-60);return z}
function landH(x,z){const e=z-coastZ(x);if(x>470&&x<740&&z>-60&&z<-8)return -8;/* bassin du port */
  if(e<-20)return -8;if(e<10)return -8+10*(e+20)/30;return 2}
const def={
  laps:2,ocean:true,oceanY:0,
  atmos:{zen:[.3,.34,.7],hor:[1,.6,.4],low:[.9,.62,.52],fog:0xf0b896,sun:[-.62,.13,-.77],sunCol:0xffb26e,sunI:2.5,hemi:0xffd6c0,hemiG:0x6e5a58},
  cp:[[620,9,-250],[500,8,-312],[380,9,-322],[292,13,-302],[230,16,-292],[168,19,-258],[140,20,-190],[70,20,-148],[-40,17,-140],[-180,14,-160],[-340,12,-172],[-480,14,-160],
      [-590,20,-110],[-620,26,-10],[-565,28,72],[-455,24,100],[-335,20,112],[-225,24,122],[-185,34,215],[-170,38,292],[-112,34,330],[-40,22,333],[40,30,330],[118,40,300],
      [205,40,250],[290,36,212],[380,32,150],[478,26,62],[565,20,-18],[635,13,-128]],
  tight:[],
  tick(t,dt,live){if(this._crowds&&live)for(const c of this._crowds)c&&c.update(t,live);if(this._mov)for(const m of this._mov)m.update(t,live);
    if(this._laser)this._laser.material.opacity=.35+.2*Math.sin(t*3);
    if(live&&live.racing&&live.player){const p=live.player.mesh.position;if(Math.hypot(p.x-PLACE[0],p.z-PLACE[1])<260){const T=p.constructor;for(let k=0;k<3;k++){const a=Math.random()*6.28;live.emit(new T(PLACE[0],6,PLACE[1]),new T(Math.cos(a)*3,16+Math.random()*6,Math.sin(a)*3),1.3,1.4,Math.random()<.5?0xcff4ff:0xffffff,.6)}}}
    let mn=0;if(live&&live.racing&&live.player){const p=live.player.mesh.position;mn=Math.hypot(p.x-MIN[0],p.z-MIN[1])<160?1:0;if(mn&&!this._mnT){this._mnT=1;live.toast('✨ Le minaret s’illumine à ton passage !')}if(!mn&&Math.hypot(p.x-MIN[0],p.z-MIN[1])>300)this._mnT=0;
      const ds=Math.hypot(p.x-STAD[0],p.z-STAD[1]);if(ds<110&&!this._olaT){this._olaT=1;live.toast('🏟️ Le stade fait la ola pour toi !')}if(ds>300)this._olaT=0}
    const G=this._glow;if(G){const a=G.A.alpha;a[G.k0]=.45+.55*Math.max(0,Math.sin(t*2.2));a[G.k0+1]=mn?.75+.25*Math.sin(t*9):.6+.4*Math.sin(t*1.3);if(G.A.size)G.A.size[G.k0+1]=mn?44:22,G.geometry.attributes.iSize.needsUpdate=true;G.geometry.attributes.iAlpha.needsUpdate=true}
    const B=this._boats;if(B){for(let i=0;i<B.list.length;i++){const b=B.list[i];B.d.position.set(b[0],-.2+Math.sin(t*1.6+i)*.35,b[1]);B.d.rotation.set(Math.sin(t*1.3+i*2)*.06,b[2],Math.sin(t*1.1+i)*.05);B.d.scale.setScalar(b[3]);B.d.updateMatrix();B.mesh.setMatrixAt(i,B.d.matrix)}B.mesh.instanceMatrix.needsUpdate=true}},
  async build(W,ctx){const K=makeKit(ctx,1907),T=K.T;
    const WHITE=0xf6f1e7,CREAM=0xf0e2c8,SAND=0xe9d3a6,GREEN=0x2f9a73,ZEL=0x3aa58a,OCHRE=0xd9a46a;
    /* ---- terre, plages, côte ---- */
    K.terrain(2400,140,landH,(c,h,x,z)=>{const e=z-coastZ(x);if(h<1.6)c.setHex(e<-6?0xc9a878:0xead2a0);else if(e<26&&x<120&&x>-640)c.setHex(0xefd9a8);else c.setHSL(.09,.16,.74+((x*13+z*7)%9)*.004)},0,140);
    await ctx.step(.4);
    const P=[];
    /* ---- Mosquée Hassan II : esplanade, salle de prière, minaret ---- */
    {K.flat(270,-200,240,120,0xf3ead8,2.15);K.flat(270,-200,236,116,0xe9dcc2,2.17);
      const[x,z]=HALL;P.push(K.box(110,24,70,CREAM,x,2,z),K.box(114,2,74,0xd8c6a2,x,26,z));
      for(const sz of[-1,1])K.row(P,14,1.2,18,0xf7efe0,x-52,z+sz*36,x+52,z+sz*36,2);
      {const r=new T.CylinderGeometry(30,52,16,4,1);r.rotateY(Math.PI/4);r.scale(1.25,1,.78);P.push(K.part(r,GREEN,[x,36,z]))}
      for(const dx of[-38,38]){const r=new T.CylinderGeometry(5,14,9,4,1);r.rotateY(Math.PI/4);P.push(K.part(r,GREEN,[x+dx,32.5,z]))}
      for(let i=0;i<5;i++)P.push(K.box(4,26,2,0xe2d3b4,x-44+i*22,2,z-36.5));
      /* minaret carré : corps sable, panneaux de zellige verts, lanterne, petit dôme, trois boules dorées */
      const[mx,mz]=MIN;P.push(K.box(20,6,20,0xd9c7a4,mx,2,mz),K.box(16,128,16,0xe8d6b2,mx,8,mz));
      for(const y of[30,62,94]){P.push(K.box(16.6,20,10,ZEL,mx,y,mz),K.box(10,20,16.6,ZEL,mx,y,mz));P.push(K.box(16.8,1.2,16.8,0xc9a35a,mx,y-1,mz),K.box(16.8,1.2,16.8,0xc9a35a,mx,y+20,mz))}
      P.push(K.box(18,3,18,0xd9c7a4,mx,136,mz));
      for(const s of[-1,1])for(let k=0;k<4;k++)P.push(K.box(2.2,2.6,1,ZEL,mx-7.5+k*5,139,mz+s*8.5),K.box(1,2.6,2.2,ZEL,mx+s*8.5,139,mz-7.5+k*5));
      P.push(K.box(8,20,8,0xe8d6b2,mx,139,mz),K.box(8.4,7,8.4,ZEL,mx,149,mz));const dm=new T.CylinderGeometry(.2,5.6,6,4);dm.rotateY(Math.PI/4);P.push(K.part(dm,GREEN,[mx,162,mz]));
      P.push(K.cyl(.3,.3,10,6,0xd8b04a,mx,164,mz));for(const[y,r]of[[167,1.3],[170,1.05],[172.6,.8]])P.push(K.part(new T.SphereGeometry(r,10,8),0xf2c84b,[mx,y,mz]));
      /* digue de la plate-forme */
      P.push(K.box(220,4,6,0xcabba0,250,-2,-262))}
    /* ---- Phare d'El Hank ---- */
    {const[x,z]=HANK;P.push(K.cyl(12,14,4,16,0x9f8f78,x,1,z),K.cyl(4.2,6,46,8,0xfbfbf8,x,5,z),K.cyl(6.4,6.4,1.4,12,0x404a50,x,51,z),K.cyl(3.2,3.2,5,10,0xfff1b8,x,52.4,z),K.dome(3.6,1,0xc23b30,x,57.4,z,12));
      for(let i=0;i<10;i++){const a=i*2.3;P.push(K.part(new T.DodecahedronGeometry(3+K.rnd()*4,0),0x8f8270,[x+Math.cos(a)*(16+K.rnd()*10),-1,z+Math.sin(a)*(16+K.rnd()*10)]))}}
    /* ---- Corniche d'Aïn Diab : parasols, clubs de plage, promenade ---- */
    {const cols=[0xff5a5a,0xffd24a,0x4ab8ff,0xff8fd0,0xffffff,0x4fd17a];
      for(let i=0;i<60;i++){const x=-620+K.rnd()*560;if(Math.abs(x-HANK[0])<70)continue;const z=coastZ(x)+18+K.rnd()*16;P.push(K.cyl(.12,.12,3.2,5,0xffffff,x,2,z));const c=new T.ConeGeometry(2.4,1.1,8);P.push(K.part(c,cols[i%cols.length],[x,5.6,z]))}
      for(let i=0;i<7;i++){const x=-600+i*80,z=coastZ(x)+48;P.push(K.box(26,6,14,WHITE,x,2,z),K.box(12,.3,7,0x3ec6e8,x+20,2.1,z+6),K.box(28,1,16,0xd9cdb6,x,8,z))}
      K.flat(-260,-82,760,8,0xd8c9ae,2.2)}
    K.addMerged(P);P.length=0;
    await ctx.step(.55);
    /* palmiers instanciés (corniche, esplanade, avenues) */
    {const pal=[];for(let x=-640;x<140;x+=18){if(Math.abs(x-HANK[0])<60)continue;pal.push([x,coastZ(x)+42+K.rnd()*3,1+K.rnd()*.3])}
      for(let x=160;x<380;x+=22)pal.push([x,-132,1.1]);for(let z=-120;z<300;z+=24){pal.push([400+(z>140?-30:0),z,1]);}
      for(const[a,b]of[[PLACE[0]-45,PLACE[1]],[PLACE[0]+45,PLACE[1]]])for(let k=-2;k<=2;k++)pal.push([a,b+k*14,1.05]);
      const tr=[];for(const p of pal)if(ctx.distToTrack2D(p[0],p[1],14)>6)tr.push(p);
      const g=[];g.push(K.part(new T.CylinderGeometry(.28,.45,10,6),0x8a6a45,[0,5,0]));
      for(let i=0;i<8;i++){const a=i/8*Math.PI*2,f=new T.BoxGeometry(.5,.12,5.2);f.translate(0,0,2.5);g.push(K.part(f,i%2?0x3f8f3a:0x4fa043,[0,10,0],[.5,a,0]))}
      const geo=K.merge(g),im=new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true}),tr.length),dm=ctx.dummy;
      tr.forEach((p,i)=>{dm.position.set(p[0],2,p[1]);dm.rotation.set(0,K.rnd()*6,0);dm.scale.setScalar(p[2]);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});W.add(im)}
    /* ---- Ancienne médina : remparts, portes, ruelles blanches, tour de l'horloge ---- */
    {const{x0,x1,z0,z1}=MED,RW=0xd8b48a;
      for(const[a,b,c,d]of[[x0,z0,x1,z0],[x0,z1,x1,z1],[x0,z0,x0,z1],[x1,z0,x1,z1]]){const len=Math.hypot(c-a,d-b),hor=b===d;
        P.push(K.box(hor?len:5,11,hor?5:len,RW,(a+c)/2,2,(b+d)/2));for(let k=0;k<len;k+=6){P.push(K.box(hor?2.6:5.4,2.4,hor?5.4:2.6,RW,hor?a+k+3:a,13,hor?b:b+k+3))}}
      for(const[x,z]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1],[(x0+x1)/2,z0],[x0,(z0+z1)/2]])P.push(K.box(11,16,11,0xcfa77c,x,2,z));
      {const gx=(x0+x1)/2+40;P.push(K.box(16,18,8,0xcfa77c,gx,2,z1),K.box(9,10,8.4,0x5b3b26,gx,2,z1))}
      {const cx=x1+18,cz=z0+20;P.push(K.box(8,30,8,0xe9d8bd,cx,2,cz),K.box(9,2,9,0xc9a35a,cx,32,cz),K.box(6,6,6,0xe9d8bd,cx,34,cz));const pr=new T.ConeGeometry(4.6,6,4);pr.rotateY(Math.PI/4);P.push(K.part(pr,GREEN,[cx,43,cz]));for(const s of[-1,1]){P.push(K.cyl(2.2,2.2,.3,16,0x2c3440,cx,26,cz+s*4.1),K.cyl(2.2,2.2,.3,16,0x2c3440,cx+s*4.1,26,cz))}}
      const blocked=(x,z,r)=>x<x0+6+r*.3||x>x1-6-r*.3||z<z0+6+r*.3||z>z1-6-r*.3;
      K.blocks(K.grid({x0,x1,z0,z1,step:11,w:[7,10],d:[7,10],h:[5,9],blocked,colors:[WHITE,0xfbf7ee,0xf2ebdd,0xf7efe2,0xe9e2d4],clear:9}),{type:'house',roof:'flat'})}
    /* ---- Stade Mohammed V : tribunes rouges et vertes, pelouse, projecteurs ---- */
    {const[x,z]=STAD,A=88,B=66;
      const st=new T.CylinderGeometry(1,.72,24,56,4,true);const pc=st.attributes.position;const col=[];const cc=new T.Color();
      for(let i=0;i<pc.count;i++){const a=Math.atan2(pc.getZ(i),pc.getX(i));const band=Math.floor((a+Math.PI)/(Math.PI/6))%2;cc.setHex(band?0xc8333a:0x2e8a4e);col.push(cc.r,cc.g,cc.b)}
      st.setAttribute('color',new T.Float32BufferAttribute(col,3));st.scale(A,1,B);st.translate(x,14,z);const sm=new T.Mesh(st,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));W.add(sm);
      const ow=new T.CylinderGeometry(1,1,26,56,1,true);ow.scale(A+1,1,B+1);ow.translate(x,15,z);W.add(new T.Mesh(ow,new T.MeshLambertMaterial({color:0xece6dc,side:T.DoubleSide})));
      {const rr=new T.TorusGeometry(1,.012,4,64);rr.rotateX(Math.PI/2);rr.scale(A+1,1,B+1);rr.translate(x,28,z);W.add(new T.Mesh(rr,new T.MeshLambertMaterial({color:0xffffff})))}
      const pg=new T.CircleGeometry(1,48);pg.rotateX(-Math.PI/2);pg.scale(A*.71,1,B*.71);pg.translate(x,2.2,z);W.add(new T.Mesh(pg,new T.MeshLambertMaterial({color:0x4aa04a})));
      K.flat(x,z,84,54,0x5cb856,2.3);for(let i=0;i<7;i++)K.flat(x-36+i*12,z,6,54,0x52ad4e,2.32);
      for(const[w,d,dx]of[[84,.6,0],[.6,54,0],[.6,54,-41.7],[.6,54,41.7]])K.flat(x+dx,z,w,d,0xffffff,2.36);K.flat(x,z-26.7,84,.6,0xffffff,2.36);K.flat(x,z+26.7,84,.6,0xffffff,2.36);
      for(const s of[-1,1])P.push(K.box(.4,2.4,7,0xffffff,x+s*42,2.3,z));
      for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const lx=x+sx*(A+6)*.78,lz=z+sz*(B+6)*.78;P.push(K.cyl(.8,1.1,44,8,0xb9bec4,lx,2,lz),K.box(9,5,1.4,0x8d939a,lx,44,lz))}}
    /* ---- Piscines olympiques + terrains d'entraînement ---- */
    {const[x,z]=POOL;K.flat(x,z,150,70,0xf2efe9,2.2);for(const dx of[-38,38]){K.flat(x+dx,z,52,26,0x2fb6e3,2.3);for(let l=1;l<8;l++)K.flat(x+dx,z-13+l*3.25,50,.25,0xffffff,2.34)}
      P.push(K.box(4,10,4,0xe6e6e6,x,2,z-28),K.box(8,.6,3,0x2a7fd8,x+2,12,z-28),K.box(30,8,10,WHITE,x,2,z+32));
      for(const[px,pz,ry]of PITCHES){K.flat(px,pz,64,42,0x55b04f,2.2,ry);K.flat(px,pz,60,.5,0xffffff,2.26,ry);const ca=Math.cos(ry),sa=Math.sin(ry);
        for(const[dx,dz,w,d]of[[0,-19,60,.5],[0,19,60,.5],[-30,0,.5,38],[30,0,.5,38],[0,0,.5,38]])K.flat(px+dx*ca+dz*sa,pz-dx*sa+dz*ca,w,d,0xffffff,2.27,ry);
        for(const s of[-1,1])P.push(K.box(ry?6:.4,2.2,ry?.4:6,0xffffff,px+(ry?0:s*31),2.2,pz+(ry?s*31:0)))}}
    K.addMerged(P);P.length=0;
    await ctx.step(.7);
    /* ---- Centre-ville Art déco : place Mohammed V, fontaine, tour de l'horloge de la Wilaya ---- */
    {const[x,z]=PLACE;K.flat(x,z,120,90,0xeee4d2,2.2);K.disk(x,z,16,'water',2.35);P.push(K.cyl(17,17.5,1.2,32,0xd8c8aa,x,2,z),K.cyl(2,3,4,12,0xe9dcc4,x,2,z));
      const[wx,wz]=WIL;P.push(K.box(44,16,22,WHITE,wx-30,2,wz),K.box(10,58,10,WHITE,wx,2,wz),K.box(11.6,2,11.6,CREAM,wx,46,wz),K.box(7,10,7,WHITE,wx,60,wz));const pr=new T.ConeGeometry(5.5,8,4);pr.rotateY(Math.PI/4);P.push(K.part(pr,GREEN,[wx,74,wz]));
      P.push(K.box(.6,6.2,6.2,0x2b3340,wx+5.2,47,wz),K.box(.6,6.2,6.2,0x2b3340,wx-5.2,47,wz),K.box(6.2,6.2,.6,0x2b3340,wx,47,wz+5.2),K.box(6.2,6.2,.6,0x2b3340,wx,47,wz-5.2));
      P.push(K.box(56,18,24,CREAM,x+70,2,z+40),K.box(60,2,28,OCHRE,x+70,20,z+40));K.row(P,9,.9,12,0xf7f0e2,x+46,z+27,x+94,z+27,2);
      P.push(K.box(50,20,22,WHITE,x-74,2,z-12),K.box(20,8,12,GREEN,x-74,22,z-12))}
    {const ok=(x,z,r)=>{if(Math.hypot(x-PLACE[0],z-PLACE[1])<75+r)return true;if(Math.hypot(x-WIL[0],z-WIL[1])<40+r)return true;if(Math.hypot((x-STAD[0])/1.2,z-STAD[1])<100+r)return true;if(x>-120&&x<55&&z>405&&z<500)return true;
        for(const[px,pz]of PITCHES)if(Math.abs(x-px)<45+r&&Math.abs(z-pz)<38+r)return true;if(x>MED.x0-20&&x<MED.x1+30&&z>MED.z0-20&&z<MED.z1+20)return true;if(x>PORT.x0-30&&z<PORT.z1+20)return true;
        if(z-coastZ(x)<70+r)return true;if(x>130&&x<380&&z<-90)return true;return false};
      K.blocks(K.grid({x0:120,x1:470,z0:80,z1:420,step:34,w:[22,30],d:[18,26],h:[16,30],blocked:ok,colors:[WHITE,CREAM,0xf6ead6,0xfaf6ee],clear:16}),{type:'office',roof:'flat'});
      K.blocks(K.grid({x0:-700,x1:700,z0:-60,z1:760,step:30,w:[16,22],d:[14,20],h:[8,16],blocked:ok,colors:[WHITE,0xfbf8f1,0xf1e9da,0xf5efe4,0xe8e0d0],clear:14,keep:(x,z)=>!(x>120&&x<470&&z>80&&z<420)&&Math.hypot(x,z-200)<820}),{type:'house',roof:'flat'})}
    /* ---- Port : quais, grues, conteneurs, cargos, digue et barques bleues ---- */
    {const{x0,x1,z0,z1}=PORT;P.push(K.box(290,4,14,0xa59d92,615,-2,-64),K.box(14,4,60,0xa59d92,470,-2,-36));
      P.push(K.box(16,4,330,0x8f8a80,775,-3,-180),K.cyl(3.2,4,22,10,0xffffff,775,1,-345),K.cyl(3.6,3.6,1,10,0x404a50,775,23,-345),K.dome(2.6,1,0x2f9a73,775,24,-345,10));
      for(let i=0;i<4;i++){const gx=520+i*58,gz=-2;const C=[0xd8463a,0x2f74c0,0xd8463a,0xf0b400][i];
        for(const dx of[-6,6])for(const dz of[-6,6])P.push(K.box(1.4,30,1.4,C,gx+dx,2,gz+dz));P.push(K.box(14,3,14,C,gx,32,gz),K.box(3,2.4,52,C,gx,34,gz-14),K.box(5,4,5,0x333a44,gx,30,gz-34))}
      const cc=[0xd8463a,0x2f74c0,0x3aa35a,0xf0b400,0xe07a2e,0x8a5bd0,0xdedede];const ct=[];
      for(let i=0;i<120;i++){const cx=500+(i%15)*16,cz=12+Math.floor(i/15)%4*7,lv=Math.floor(i/60);ct.push([cx,2+lv*3,cz+(lv?3:0),13,3,6,cc[Math.floor(K.rnd()*cc.length)]])}
      K.blocks(ct.filter(b=>ctx.distToTrack2D(b[0],b[2],12)>14),{type:'plain',roof:'flat'});
      for(const[sx,sz,ry,col]of[[560,-38,0,0x24364d],[680,-36,0,0x7a2430],[840,-140,1.2,0x2c4a3a]]){const ca=Math.cos(ry),sa=Math.sin(ry);P.push(K.box(80,8,14,col,sx,-3,sz,ry),K.box(14,10,12,WHITE,sx-28*ca,5,sz+28*sa,ry),K.box(6,6,3,0xd8463a,sx-28*ca,15,sz+28*sa,ry));
        for(let k=0;k<5;k++)P.push(K.box(9,4,10,cc[k],sx+(-8+k*10)*ca,5,sz-(-8+k*10)*sa,ry))}
      const bl=[];for(let i=0;i<18;i++)bl.push([480+K.rnd()*60,-30-K.rnd()*24,K.rnd()*6,1+K.rnd()*.25]);
      const bg=K.merge([K.part(new T.BoxGeometry(7,1.6,2.6),0x1f6fd0,[0,.4,0]),K.part(new T.BoxGeometry(7.2,.4,2.8),0xffffff,[0,1.3,0]),K.part(new T.BoxGeometry(1.8,1.4,1.6),0xf2c84b,[-1,2,0])]);
      const bm=new T.InstancedMesh(bg,new T.MeshLambertMaterial({vertexColors:true}),bl.length);W.add(bm);def._boats={mesh:bm,d:new T.Object3D(),list:bl}}
    K.addMerged(P);P.length=0;
    await ctx.step(.88);
    K.clouds(K.puffRing(46,320,950,150,260).map(p=>(p[4]=.98,p)),.75);
    const extra=[[HANK[0],54.9,HANK[1],20,0xfff0a0,.9],[MIN[0],176,MIN[1],22,0x6cffb0,.9],[775,25,-345,10,0x9cffc8,.8],[WIL[0],50,WIL[1],5,0xfff2c0,.7]];
    for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]])extra.push([STAD[0]+sx*94*.78,47,STAD[1]+sz*72*.78,9,0xfffbe0,.8]);
    const gm=ctx.trackGlows(W,extra);gm.k0=gm.A.alpha.length-extra.length;def._glow=gm;
    def._obs=[[MIN[0],MIN[1],12,176],[HALL[0],HALL[1],60,44],[HANK[0],HANK[1],8,60],[WIL[0],WIL[1],9,78],[STAD[0],STAD[1],0,0]];
    {const cr=[];const st=[];const[x,z]=STAD,A=88,B=66;for(let row=0;row<6;row++){const r=.76+row*.04,y=2+24*(r-.72)/.28;for(let k=0;k<64;k++){const a=k/64*Math.PI*2+row*.05;st.push([x+Math.cos(a)*A*r,y,z+Math.sin(a)*B*r,-a+Math.PI/2])}}
      cr.push(K.crowd(st,{R:95,scale:1.6,ola:[x,z]}));const be=[];for(let i=0;i<120;i++){const bx=-600+K.rnd()*520;if(Math.abs(bx-HANK[0])<70)continue;be.push([bx,2,coastZ(bx)+20+K.rnd()*12])}cr.push(K.crowd(be));
      const pl=[];for(let i=0;i<60;i++){const a=K.rnd()*6.28,r=20+K.rnd()*16;pl.push([PLACE[0]+Math.cos(a)*r,2.2,PLACE[1]+Math.sin(a)*r])}cr.push(K.crowd(pl));def._crowds=cr;
      const M=[],T=K.T;
      /* rayon laser vert du minaret, vers l'est */
      {const len=900,g=new T.CylinderGeometry(.6,.6,len,6,1,true);g.rotateZ(Math.PI/2+.06);g.translate(MIN[0]+len/2,174+len/2*Math.sin(.06),MIN[1]);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0x6cffb0,transparent:true,opacity:.45,blending:T.AdditiveBlending,depthWrite:false,fog:false}));K.add(m);def._laser=m}
      /* tramway sur le boulevard de la Corniche */
      {const x0=-620,x1=100,zr=-82;const car=[K.part(new T.BoxGeometry(14,4.6,4.4),0xffffff,[0,3,0]),K.part(new T.BoxGeometry(14.2,1,4.6),0xe0682a,[0,1.4,0]),K.part(new T.BoxGeometry(13.6,1.6,4.5),0x4a6a8a,[0,3.8,0]),K.part(new T.BoxGeometry(14.2,.5,4.6),0xe0682a,[0,5.2,0])];
        K.addMerged([K.box(740,.3,1.2,0x7a7a7a,(x0+x1)/2,2.2,zr-1.4),K.box(740,.3,1.2,0x7a7a7a,(x0+x1)/2,2.2,zr+1.4)]);let told=-99;
        M.push(K.movers(car,3,(i,t,live)=>{const L=x1-x0,u=(t*14)%(2*L),s=u<L?u:2*L-u,dir=u<L?1:-1;const x=x0+s-dir*i*14.5;if(i===0&&live&&live.player&&live.racing){const p=live.player.mesh.position;if(Math.hypot(p.x-x,p.z-zr)<90&&t-told>5){told=t;live.sfx('bell');if(!def._tramT){def._tramT=1;live.toast('🚋 Le tramway te dit bonjour !')}}}return[Math.max(x0,Math.min(x1,x)),2.3,zr,0]}))}
      /* surfeurs sur les vagues de la Corniche */
      {const S=[];for(let i=0;i<8;i++)S.push([-600+K.rnd()*500,K.rnd()*6,.6+K.rnd()*.5]);
        M.push(K.movers([K.part(new T.BoxGeometry(.9,.2,3.6),0xffffff,[0,0,0]),K.part(new T.CylinderGeometry(.3,.35,1.6,6),0xff5a5a,[0,1,0]),K.part(new T.SphereGeometry(.3,8,6),0x8a5a3a,[0,2.1,0])],S.length,(i,t)=>{const s=S[i];const x=s[0]+Math.sin(t*.2*s[2]+s[1])*60;const z=coastZ(x)-14-Math.abs(Math.sin(t*.5+s[1]))*16;return[x,.4+Math.sin(t*2+s[1])*.4,z,Math.PI/2*Math.sign(Math.cos(t*.2*s[2]+s[1])),0,Math.sin(t*1.7+i)*.15,1.6]}))}
      M.push(K.flock(MIN[0],120,MIN[1],50,16,{sound:'gull'}),K.flock(620,40,-40,60,18),K.flock(-300,30,-150,60,14));
      def._mov=M}
    await ctx.step(.98)}
};
export default def;
