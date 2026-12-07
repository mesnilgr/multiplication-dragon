/* Course des Dragons — circuit « Le Caire » (décor stylisé et original)
   Départ au-dessus du Nil, l'île et sa tour en forme de lotus, boucle autour de la citadelle et de sa mosquée,
   traversée du désert jusqu'au plateau de Gizeh : le Sphinx, slalom entre les trois grandes pyramides, retour au Nil. */
import{makeKit}from'./kit.js';
const NILEX=z=>300+Math.sin(z*.004)*22,TOWER=[338,-70],ISLE=[328,-40],CIT=[545,-400],SPHX=[-285,-130];
const PYR=[[-400,20,140],[-565,215,128],[-705,395,84]];/* x, z, hauteur */
const SMALL=[[-310,260,30],[-280,300,26],[-250,340,22],[-640,120,34]];
function landH(x,z){const dn=Math.abs(x-NILEX(z));if(dn<60)return -8;let h=dn<85?-8+10*(dn-60)/25:2;
  const di=Math.hypot((x-ISLE[0])*2.2,z-ISLE[1]);if(di<150)h=Math.max(h,2-(di/150)**2*2);
  const dc=Math.hypot(x-CIT[0],z-CIT[1]);if(dc<200){const k=dc<110?1:1-(dc-110)/90;h+=30*k*k*(3-2*k)}
  if(x<-120){const k=Math.min(1,(-120-x)/120);h+=k*(5+Math.sin(x*.021+z*.008)*4+Math.sin(z*.017-x*.006)*3)}
  return h}
const def={
  laps:2,ocean:true,oceanY:0,
  atmos:{zen:[.32,.55,.86],hor:[1,.87,.68],low:[.95,.8,.6],fog:0xf0d8ac,sun:[.55,.55,-.45],sunCol:0xffe6bc,sunI:2.4,hemi:0xfff0d8,hemiG:0x8a6a48},
  cp:[[300,12,520],[306,12,330],[296,15,130],[252,24,-50],[292,20,-240],[440,36,-232],[650,50,-300],[650,56,-520],[460,46,-640],[240,34,-660],[10,28,-620],[-180,22,-470],
      [-230,15,-290],[-215,13,-140],[-250,22,40],[-425,30,195],[-470,36,320],[-620,44,525],[-480,56,690],[-240,50,730],[10,36,710],[205,22,650]],
  tight:[],
  tick(t,dt,live){if(this._crowds&&live)for(const c of this._crowds)c&&c.update(t,live);if(this._mov)for(const m of this._mov)m.update(t,live);
    if(live&&live.racing&&live.player){const p=live.player.mesh.position,T=p.constructor;
      const dp=Math.hypot(p.x-PYR[0][0],p.z-PYR[0][1]);if(dp<230){if(!this._pyT){this._pyT=1;live.toast('🔺 Les pyramides brillent à ton passage !')}
        for(let k=0;k<2;k++){const P=PYR[k],a=Math.random()*6.28;live.emit(new T(P[0],P[2]+2,P[1]),new T(Math.cos(a)*6,8+Math.random()*8,Math.sin(a)*6),1.6,1.3,Math.random()<.5?0xffd24a:0xfff2b0,.6)}}else if(dp>420)this._pyT=0;
      const ds=Math.hypot(p.x-SPHX[0],p.z-SPHX[1]);if(ds<90&&!this._sxT){this._sxT=1;live.toast('🦁 Le Sphinx te fait un clin d’œil !');live.sfx('roar')}if(ds>300)this._sxT=0;
      const dt2=Math.hypot(p.x-TOWER[0],p.z-TOWER[1]);if(dt2<120&&!this._twT){this._twT=1;live.toast('🪷 La tour Lotus s’illumine !')}if(dt2>300)this._twT=0}
    const G=this._glow;if(G){const a=G.A.alpha;for(let k=0;k<G.n;k++)a[G.k0+k]=.5+.5*Math.max(0,Math.sin(t*2.4+k*.9));G.geometry.attributes.iAlpha.needsUpdate=true}},
  async build(W,ctx){const K=makeKit(ctx,3070),T=K.T,rnd=K.rnd;const P=[];
    const SAND=0xe6c890,STONE=0xdcbf8a,WHITE=0xf4ecdc,CREAM=0xeadcc0;
    K.terrain(2400,150,landH,(c,h,x,z)=>{const dn=Math.abs(x-NILEX(z));if(h<.8)c.setHex(0xcdb98a);else if(dn<130||Math.hypot((x-ISLE[0])*2.2,z-ISLE[1])<140)c.setHSL(.25,.45,.38+Math.sin(x*.05)*.04);
      else if(x<-120)c.setHSL(.1,.55,.68+Math.sin(x*.02+z*.01)*.04);else if(Math.hypot(x-CIT[0],z-CIT[1])<200)c.setHSL(.09,.3,.6);else c.setHSL(.1,.28,.7)},0,0);
    await ctx.step(.45);
    /* pyramides de Gizeh */
    const pyr=(x,z,h,col=STONE)=>{const g=new T.ConeGeometry(h*.72,h,4);g.rotateY(Math.PI/4);const y=landH(x,z)-1;P.push(K.part(g,col,[x,y+h/2,z]));return y};
    for(const[x,z,h]of PYR){const y=pyr(x,z,h);const c=new T.ConeGeometry(h*.072,h*.1,4);c.rotateY(Math.PI/4);P.push(K.part(c,0xffd24a,[x,y+h*.95,z]))}
    for(const[x,z,h]of SMALL)pyr(x,z,h,0xd2b27a);
    /* le Sphinx, tourné vers le soleil levant (est) */
    {const[x,z]=SPHX,y=landH(x,z)-.5;P.push(K.box(12,8,30,0xd9b77c,x-6,y,z),K.box(5,3,12,0xd9b77c,x+12,y,z-4),K.box(5,3,12,0xd9b77c,x+12,y,z+4),K.box(10,9,9,0xd9b77c,x+6,y+7,z),
      K.box(4,9,12,0x3a6ab0,x+5,y+10,z),K.box(8,8,8,0xe2c088,x+8,y+12,z),K.box(1,1,6,0x3a2a1a,x+12.1,y+16,z),K.box(14,2,40,0xc8a870,x-4,y-1.5,z))}
    /* tour Lotus sur l'île */
    {const[x,z]=TOWER,y=landH(x,z);P.push(K.cyl(4.6,6,74,16,0xe9e2d4,x,y,z),K.cyl(9,4.6,10,16,0xd8cfbe,x,y+74,z),K.cyl(7,9,4,16,0x5a7a8a,x,y+84,z),K.cyl(1,1.2,12,8,0xd8cfbe,x,y+88,z));
      for(let k=0;k<12;k++){const a=k/12*6.28;P.push(K.part(new T.BoxGeometry(.5,74,.5),0xc8bca8,[x+Math.cos(a)*5.4,y+37,z+Math.sin(a)*5.4],[Math.sin(a)*.03,0,-Math.cos(a)*.03]))}
      const tr=[];for(let i=0;i<40;i++){const a=rnd()*6.28,r=20+rnd()*50;const px=ISLE[0]+Math.cos(a)*r*.45,pz=ISLE[1]+Math.sin(a)*r;if(Math.hypot(px-x,pz-z)>12&&ctx.distToTrack2D(px,pz,14)>12)tr.push([px,pz,1.2+rnd()*.6,landH(px,pz)])}K.trees(tr,[0x4f9a45,0x5aa84c])}
    /* citadelle et grande mosquée à deux minarets */
    {const[x,z]=CIT,y=landH(x,z);const Wl=0xcdb48a;for(let k=0;k<10;k++){const a=k/10*6.28;P.push(K.box(48,10,5,Wl,x+Math.cos(a)*78,y,z+Math.sin(a)*78,-a+Math.PI/2),K.cyl(5.4,6,15,8,Wl,x+Math.cos(a+.31)*80,y,z+Math.sin(a+.31)*80))}
      const M=0xe8e0d0;P.push(K.box(56,20,56,M,x,y,z),K.cyl(18,18,8,20,M,x,y+20,z),K.dome(18,1.05,0x9aa4ae,x,y+28,z,24),K.cyl(1,1,6,6,0xd8b860,x,y+46,z));
      for(const[dx,dz]of[[-20,-20],[20,-20],[-20,20],[20,20]])P.push(K.cyl(8,8,4,14,M,x+dx,y+20,z+dz),K.dome(8,1,0x9aa4ae,x+dx,y+24,z+dz,16));
      P.push(K.box(40,12,40,M,x-50,y,z));for(const dz of[-26,26]){P.push(K.cyl(1.8,2.2,62,10,M,x-28,y,z+dz),K.cyl(3,3,2,10,M,x-28,y+44,z+dz),K.part(new T.ConeGeometry(2.2,12,10),0x9aa4ae,[x-28,y+68,z+dz]))}}
    /* la ville : maisons couleur sable, minarets, palmiers le long du Nil */
    const nearTower=(x,z)=>Math.hypot(x-TOWER[0],z-TOWER[1])<40;
    const blocked=(x,z,r)=>Math.abs(x-NILEX(z))<90+r||Math.hypot(x-CIT[0],z-CIT[1])<120+r||nearTower(x,z);
    K.blocks(K.grid({x0:400,x1:1050,z0:-900,z1:900,step:30,w:[16,24],d:[16,24],h:[8,22],blocked,baseY:(x,z)=>landH(x,z)-.5,colors:[CREAM,0xe8d4b0,WHITE,0xdcc8a4,0xf0e2c8],clear:14}),{type:'house',roof:'flat'});
    K.blocks(K.grid({x0:-80,x1:200,z0:-900,z1:900,step:30,w:[14,20],d:[14,20],h:[7,14],blocked,baseY:(x,z)=>landH(x,z)-.5,colors:[CREAM,0xe8d4b0,WHITE],clear:14}),{type:'house',roof:'flat'});
    for(const[x,z]of[[480,120],[700,380],[860,-120],[120,300],[60,-300],[760,640]]){if(ctx.distToTrack2D(x,z,80)<20)continue;const y=landH(x,z);P.push(K.cyl(1.6,2,40,8,WHITE,x,y,z),K.cyl(2.6,2.6,1.6,8,WHITE,x,y+30,z),K.part(new T.ConeGeometry(1.8,8,8),0x5aa07a,[x,y+44,z]),K.box(16,10,16,WHITE,x+10,y,z),K.dome(6,1,0x5aa07a,x+10,y+10,z,14))}
    {const pg=[K.part(new T.CylinderGeometry(.08,.14,3.4,5),0x8a6a45,[0,1.7,0])];for(let i=0;i<7;i++){const f=new T.BoxGeometry(.18,.05,1.8);f.translate(0,0,.9);pg.push(K.part(f,i%2?0x3f8f3a:0x56a447,[0,3.4,0],[.55,i*.9,0]))}
      const geo=K.merge(pg),L=[];for(let i=0;i<420;i++){const z=-1000+rnd()*2000,sd=rnd()<.5?-1:1,x=NILEX(z)+sd*(66+rnd()*50),y=landH(x,z);if(y<.5||ctx.distToTrack2D(x,z,y+10)<10)continue;L.push([x,z,y])}
      for(let i=0;i<70;i++){const x=-260+rnd()*-360,z=-300+rnd()*240,y=landH(x,z);if(ctx.distToTrack2D(x,z,y+10)<10)continue;L.push([x,z,y])}
      const im=new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true}),L.length),dm=ctx.dummy;L.forEach((q,i)=>{dm.position.set(q[0],q[2],q[1]);dm.rotation.set(0,rnd()*6,0);dm.scale.setScalar(2.4+rnd()*1.2);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});K.add(im)}
    /* ponts sur le Nil */
    for(const z of[260,-420]){const x=NILEX(z);P.push(K.box(220,2,12,0xb8ae9a,x,3,z),K.box(220,1.2,.6,0x7a7060,x,5,z-6),K.box(220,1.2,.6,0x7a7060,x,5,z+6));for(const d of[-60,0,60])P.push(K.box(6,4,8,0xa89e8a,x+d,-1,z))}
    K.addMerged(P);P.length=0;await ctx.step(.75);
    /* lumières dorées au sommet des pyramides et de la tour */
    const extra=[...PYR.map(([x,z,h])=>[x,landH(x,z)+h+2,z,26,0xffd24a,.6]),[TOWER[0],landH(...TOWER)+92,TOWER[1],18,0xff8fd8,.6]];
    const gm=ctx.trackGlows(W,extra);gm.k0=gm.A.alpha.length-extra.length;gm.n=extra.length;def._glow=gm;
    K.clouds(K.puffRing(26,700,1300,170,240));
    /* animaux et animations */
    const M=[];
    {const sp=[K.part(new T.BoxGeometry(3,1.2,9),0x6a4a2a,[0,.4,0]),K.part(new T.CylinderGeometry(.12,.12,11,4),0x5a4030,[0,6,0]),K.part(K.prismGeo(.12,7,10),0xffffff,[0,1.6,.6],[0,Math.PI/2,0])];
      const L=[];for(let i=0;i<14;i++)L.push([-900+rnd()*1800,rnd(),rnd()<.5?1:-1]);
      M.push(K.movers(sp,L.length,(i,t)=>{const l=L[i];let z=((l[0]+t*5*l[2])%1800+1800)%1800-900;const x=NILEX(z)+(l[1]-.5)*70;return[x,.3+Math.sin(t*1.4+i)*.2,z,l[2]>0?0:Math.PI,Math.sin(t*1.1+i)*.05,Math.sin(t*.9+i)*.07,1.3]}))}
    {const cam=[K.part(new T.BoxGeometry(2,2.2,4.4),0xc89858,[0,3.6,0]),K.part(new T.SphereGeometry(1.1,8,6),0xb88848,[0,5,0]),K.part(new T.BoxGeometry(.8,3,.8),0xc89858,[0,4.6,2.6],[.5,0,0]),K.part(new T.BoxGeometry(1,1,1.8),0xc89858,[0,6,3.4]),K.part(new T.BoxGeometry(2.3,.5,2.4),0xc8302a,[0,4.8,-.6])];
      for(const[x,z]of[[-.6,-1.6],[.6,-1.6],[-.6,1.6],[.6,1.6]])cam.push(K.part(new T.BoxGeometry(.5,2.6,.5),0xb88848,[x,1.3,z]));
      M.push(K.movers(cam,9,(i,t)=>{const a=t*.025-i*.035,x=-560+Math.cos(a)*300,z=420+Math.sin(a)*250*.6-60;return[x,landH(x,z),z,-a,0,Math.sin(t*3+i)*.04,1.4]}))}
    {const pal=[[0xff5a5a,0xffd24a],[0x4ab8ff,0xffffff],[0x8a5bd0,0xffd24a],[0x4fd17a,0xff8fd0]];for(let k=0;k<4;k++){const c=pal[k],cx=-500+rnd()*260,cz=100+rnd()*300,y=170+rnd()*50,ph=rnd()*6;M.push(K.movers(K.balloonParts(c[0],c[1]),1,(i,t)=>[cx+Math.cos(t*.02+ph)*140,y+Math.sin(t*.3+ph)*5,cz+Math.sin(t*.02+ph)*140,t*.05]))}}
    M.push(K.flock(TOWER[0],60,TOWER[1],60,14,{sound:'gull'}),K.flock(CIT[0],90,CIT[1],60,12));
    def._mov=M;
    /* foules : devant le Sphinx et sur la corniche du départ */
    const cr=[];{const L=[];for(let i=0;i<60;i++){const a=rnd()*3.14-1.57,r=40+rnd()*20;L.push([SPHX[0]+30+Math.cos(a)*r*.5,landH(SPHX[0]+30,SPHX[1]),SPHX[1]+Math.sin(a)*r])}cr.push(K.crowd(L,{scale:1.8,R:110,ola:[SPHX[0],SPHX[1]]}))}
    {const L=[];for(let i=0;i<80;i++){const z=380+rnd()*240,x=NILEX(z)+95+rnd()*14;L.push([x,landH(x,z),z,-Math.PI/2])}cr.push(K.crowd(L,{scale:1.8,R:90}))}
    def._crowds=cr;
    await ctx.step(.98)}
};
export default def;
