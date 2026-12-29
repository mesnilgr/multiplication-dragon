/* Course des Dragons — grand voyage « Les Grecs vers Troie » : d'Aulis à Troie, d'après la légende (décor stylisé) */
import{makeVoyage,props,LAND,SEA}from'./voyage.js';
const L=LAND;
const C=[[0,3100,0,80,95],[60,2750,0,130,170],[0,2350,0,500,600],[-120,1900,0,SEA,SEA],[60,1400,0,SEA,SEA],[180,900,0,SEA,SEA],[60,400,0,SEA,SEA],[-140,-100,0,SEA,SEA],[-60,-600,0,SEA,SEA],[140,-1050,0,SEA,SEA],[80,-1450,0,SEA,SEA],
  [0,-1800,0,340,340],[-40,-2060,4,-260,-260],[0,-2400,9,L,L],[30,-2800,22,L,L],[0,-3150,26,L,L]];
const P=(i,dx=0,dz=0)=>[C[i][0]+dx,C[i][1]+dz];
export default makeVoyage({monture:'galere',seed:1184,ctrl:C,w:70,
  isles:[[-330,2150,120,40],[300,1850,150,60],[-420,1500,170,90],[330,1330,110,35],[-160,1130,60,20],[470,900,190,80],[-240,640,130,46],[330,330,120,50],[-470,60,250,190],[230,-260,90,30],[-330,-560,120,36],[430,-1060,230,60],[-190,-1010,70,22],[-460,-1350,150,40]],
  atmos:{zen:[.12,.45,.9],hor:[.95,.93,.9],low:[.6,.8,.94],fog:0xd9e8f2,sun:[.45,.62,-.5],sunCol:0xfff4dc,hemi:0xeaf4ff,hemiG:0x9a8a66,fogN:220,fogF:1100},
  hill:u=>u>.8?10:26,biome:u=>u>.8?'steppe':'med',zones:[[.86,1.05,'dusk']],
  countries:[[P(0),'🇬🇷','Grèce','Tu pars de Grèce !'],[P(11),'🇹🇷','Turquie','Aujourd’hui, Troie est en Turquie !']],
  places:[[P(0,0,-140),'Aulis','La légende raconte que plus de mille bateaux sont partis d’ici.'],[P(4),'La mer Égée','Les Grecs naviguent d’île en île.'],[P(7,0,120),'L’île de Lemnos','La légende dit que le dieu forgeron y avait son atelier.'],
    [P(9,0,120),'L’île de Ténédos','Les bateaux se cachent ici, pour faire croire au départ !'],[P(12,0,100),'La plage de Troie','Dans la légende, le siège dure dix ans.'],[P(14,0,60),'Troie','Des soldats sont cachés dans le cheval de bois !']],
  finishSay:'Bravo ! Tu es entré dans Troie, comme dans la légende du cheval de bois !',
  async decor(R){const{K,T,side,at,ctx}=R;R.len=6400;const O=props(R),G=(x,z)=>R.ground(x,z),Q=[],B=(w,h,d)=>new T.BoxGeometry(w,h,d);const tO=i=>R.tOf(C[i][0],C[i][1]);
    const temple=(x,z,s=1,ry=0,rf=0xc0583a)=>{const y=G(x,z),p=[];p.push(K.part(B(30,2,18),0xeee6d4,[0,1,0]),K.part(B(28,1.6,16),0xf6f0e0,[0,2.8,0]));for(let i=0;i<6;i++)for(const q of[-1,1])p.push(K.part(new T.CylinderGeometry(.8,.95,9,10),0xfffaf0,[-12.5+i*5,8,q*6.6]));for(const q of[-1,1])p.push(K.part(new T.CylinderGeometry(.8,.95,9,10),0xfffaf0,[q*12.5,8,0]));p.push(K.part(B(20,8.6,9),0xe8dcc4,[0,8,0]),K.part(B(29,1.8,16.4),0xf6f0e0,[0,13.4,0]),K.part(K.prismGeo(30,17.5,4.6),rf,[0,14.3,0]));
      for(const g of p){g.scale(s,s,s);g.rotateY(ry);g.translate(x,y-1,z);Q.push(g)}};
    /* Aulis : port, village blanc, temple et flotte */
    {const a=tO(0);R.town(a+.005,-1,{n:46,spread:180,style:'white'});R.town(a+.012,1,{n:40,spread:170,style:'white'});let q=side(a+.028,1,140);temple(q[0],q[1],1.5,.5);q=side(a+.05,-1,170);temple(q[0],q[1],1.2,-.4,0x3f78b8);
      const Li=[];for(let i=0;i<16;i++){const s=at(.002+i*.0065),sd=i%2?1:-1,o=26+(i%4)*10;Li.push([s.x-s.dz*sd*o,s.z+s.dx*sd*o,Math.atan2(s.dx,s.dz),1.5,-.2])}O.scatter(O.trireme(),Li);
      const cr=[];for(let i=0;i<90;i++){const[x,z]=side(a+K.rnd()*.03,i%2?1:-1,52+K.rnd()*16);const y=G(x,z);if(y>1)cr.push([x,y,z])}R.crowds.push(K.crowd(cr))}
    /* la flotte en route : voiles rouges, bleues, dorées */
    O.fleet(O.trireme(0xf6ead0,0xc8323a),16,tO(1),tO(11),{speed:.0035,scale:1.7,min:24,spread:120});O.fleet(O.trireme(0xe9eef6,0x2f5fae),13,tO(1),tO(11),{speed:.003,scale:1.7,min:40,spread:150});O.fleet(O.trireme(0xfbe6b0,0x5b2a86),9,tO(1),tO(11),{speed:.004,scale:1.9,min:30,spread:170});
    await ctx.step(.6);
    /* îles : villages blancs, temples, pins */
    const isl=(x,z,r,n,st=true)=>{const Li=[];for(let i=0;i<n;i++){const a=K.rnd()*6.28,d=r*(.25+K.rnd()*.5),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,y=G(px,pz);if(y<2)continue;Li.push([px,y-1,pz,8+K.rnd()*4,6+K.rnd()*4,8+K.rnd()*4,0xffffff,K.rnd()*6])}K.blocks(Li,{type:'house',roof:st?'flat':'gable',roofColor:0x3f78c8});
      const tr=[];for(let i=0;i<n*2;i++){const a=K.rnd()*6.28,d=r*Math.sqrt(K.rnd())*.9,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,y=G(px,pz);if(y>2.5)tr.push([px,pz,2.4+K.rnd()*1.6,y])}R.trees(tr,'tree',[0x6f8f4a,0x8aa05a,0x5a8040])};
    isl(-330,2150,120,16);isl(300,1850,150,20);isl(-420,1500,170,22);isl(330,1330,110,14);isl(470,900,190,24);isl(-240,640,130,16);isl(330,330,120,14);isl(-330,-560,120,14);isl(430,-1060,230,30,false);
    temple(300,1850,1.7,.8);temple(-240,640,1.6,-.6);temple(330,330,1.4,2);
    /* Lemnos : le volcan fume, avec un cratère rouge */
    {const x=-470,z=60,y=G(x,z);Q.push(K.part(new T.ConeGeometry(120,150,18,3,true),0x6a5548,[x,y+20,z]),K.part(new T.ConeGeometry(64,82,16,1,true),0x4d3d38,[x,y+55,z]));const lava=new T.Mesh(new T.SphereGeometry(17,14,10),new T.MeshBasicMaterial({color:0xff6a1f}));lava.position.set(x,y+86,z);K.add(lava);
      this._v=[x,y+98,z];R.mov.push({update(t,live){lava.scale.setScalar(1+Math.sin(t*3)*.08);if(live&&live.player&&Math.random()<.35){const p=live.player.mesh.position;if(Math.hypot(p.x-x,p.z-z)<900){const V=T.Vector3;live.emit(new V(x+(Math.random()-.5)*14,y+95,z+(Math.random()-.5)*14),new V((Math.random()-.5)*8,20+Math.random()*12,(Math.random()-.5)*8),3.2,16+Math.random()*12,Math.random()<.3?0xff8a3a:0x5c5560,.2)}}}});isl(x,z+0,250,26)}
    /* Ténédos : la flotte cachée derrière l'île */
    {const Li=[];for(let i=0;i<14;i++)Li.push([150+(i%7)*24,-1190-Math.floor(i/7)*36,Math.PI/2,1.3,-.2]);O.scatter(O.trireme(0x9a8a70,0x5a4a3a),Li)}
    /* dauphins qui sautent devant le joueur */
    {const d=[K.part(new T.SphereGeometry(1,10,8),0x5d8fb8,[0,0,0],0,[.8,.8,2.6]),K.part(new T.SphereGeometry(.9,8,6),0xe6eff6,[0,-.25,.2],0,[.7,.65,2.3]),K.part(new T.ConeGeometry(.45,1.3,4),0x4c7ba3,[0,1,-.2],[-.5,0,0],[.3,1,1]),K.part(B(2.2,.15,.8),0x4c7ba3,[0,0,-2.7]),K.part(new T.ConeGeometry(.3,1,8),0x5d8fb8,[0,-.1,2.9],[Math.PI/2,0,0])];
      R.mov.push(K.movers(d,12,(i,t)=>{const u=tO(2)+(tO(10)-tO(2))*((i+.5)/12),s=at(u),sd=i%2?1:-1,ph=(t*.55+i*.37)%1,o=16+(i%3)*9,k=(ph-.5)*46;return[s.x-s.dz*sd*o+s.dx*k,Math.sin(ph*Math.PI)*13-3.5,s.z+s.dx*sd*o+s.dz*k,Math.atan2(s.dx,s.dz),-(.5-ph)*-2.2,0,1.9]}))}
    {const s=at(tO(5));R.mov.push(K.flock(s.x+40,30,s.z,90,14,{scale:3,sound:'gull'}));const q=at(tO(10));R.mov.push(K.flock(q.x-50,34,q.z,90,12,{scale:3,sound:'gull'}))}
    await ctx.step(.75);
    /* la plage : navires tirés au sec, tentes, feux, soldats */
    {const Li=[],Te=[],Me=[];for(let i=0;i<22;i++){const sd=i%2?1:-1,o=34+Math.floor(i/2)*20,s=at(tO(12)-.004),x=s.x-s.dz*sd*o,z=s.z+s.dx*sd*o+ (i%3)*8;Li.push([x,z,Math.atan2(s.dx,s.dz)+Math.PI,1.6,Math.max(.6,G(x,z))+1])}O.scatter(O.trireme(0xf0e2c0,0xc8323a),Li);
      for(let i=0;i<60;i++){const[x,z]=side(tO(12)+.012+K.rnd()*.04,K.rnd()<.5?-1:1,2+K.rnd()*150);Te.push([x,z,K.rnd()*6,1.7+K.rnd()])}O.scatter(O.tent(0xf2e4c4,0xc8323a),Te);for(let i=0;i<120;i++){const[x,z]=side(tO(12)+.005+K.rnd()*.07,K.rnd()<.5?-1:1,-16+K.rnd()*120);Me.push([x,z,K.rnd()*6,1.8])}O.scatter(O.man(0x2f5fae),Me);
      const fires=Te.slice(0,14).map(q=>[q[0]+7,G(q[0]+7,q[1])+1,q[1]]);R.mov.push({update(t,live){if(!live||!live.player||Math.random()<.4)return;const p=live.player.mesh.position,V=T.Vector3;for(const f of fires)if(Math.random()<.2&&Math.hypot(p.x-f[0],p.z-f[2])<350)live.emit(new V(...f),new V((Math.random()-.5)*3,8,(Math.random()-.5)*3),1,3.4,[0xffb03a,0xff6a1f][Math.random()*2|0],.6)}})}
    R.bank(tO(13)-.02,1,150,'tree',[0x7f9a4a,0x94a85a],[10,220]);
    /* Troie : double rempart, tours, maisons, palais en haut */
    {const s=at(.999),ex=s.x+s.dx*190,ez=s.z+s.dz*190,W1=0xd9b884,W2=0xe8cc9a,RF=0xb5482e;const ring=(r,h,n,c,gap)=>{for(let i=0;i<n;i++){const a0=i/n*6.283,a1=(i+1)/n*6.283,p=[ex+Math.cos(a0)*r,ez+Math.sin(a0)*r],q=[ex+Math.cos(a1)*r,ez+Math.sin(a1)*r],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2;const lat=Math.abs(-(mx-s.x)*s.dz+(mz-s.z)*s.dx);if(lat<gap&&(mx-ex)*s.dx+(mz-ez)*s.dz<0)continue;Q.push(...O.wall(p,q,h,7,c));if(i%2===0)Q.push(...O.tower(p[0],p[1],8.5,h+9,W2,RF))}};ring(270,24,26,W1,34);
      /* la porte ouverte */
      for(const sd of[-1,1]){const x=ex-s.dx*268-s.dz*sd*36,z=ez-s.dz*268+s.dx*sd*36;Q.push(...O.tower(x,z,12,44,W2,RF));const y=G(x,z);Q.push(K.part(B(1.4,32,20),0x7a4a26,[x+s.dz*sd*13+s.dx*12,y+16,z-s.dx*sd*13+s.dz*12],[0,Math.atan2(s.dx,s.dz)+sd*.35,0]))}
      const Li=[];for(let i=0;i<420&&Li.length<150;i++){const a=K.rnd()*6.28,d=60+K.rnd()*190,x=ex+Math.cos(a)*d,z=ez+Math.sin(a)*d,lat=Math.abs(-(x-s.x)*s.dz+(z-s.z)*s.dx);if(lat<44)continue;Li.push([x,G(x,z)-1,z,11+K.rnd()*6,9+K.rnd()*8,10+K.rnd()*5,[0xf2e2c4,0xe9d2a8,0xf8eedb,0xe2bf92][K.rnd()*4|0],K.rnd()*6.28])}K.blocks(Li,{type:'house',roof:'gable',roofColor:RF,roofH:[3,5]});
      const px=ex+s.dx*175,pz=ez+s.dz*175,py=G(px,pz);Q.push(K.box(110,22,60,W1,px,py-2,pz),K.box(76,22,44,W2,px,py+20,pz),K.prism(80,48,12,RF,px,py+42,pz));for(let i=0;i<9;i++)Q.push(K.cyl(2,2.4,20,10,0xc8323a,px-34+i*8.5,py+20,pz+27));for(const k of[-1,1])Q.push(...O.tower(px+k*58,pz+10,10,52,W2,RF,py));
      /* le cheval de bois géant, à côté de l'arrivée */
      const h=[],w1=0xa86f3c,w2=0x8a5628,w3=0xc99258;const A=(g,c,p,r,q)=>h.push(K.part(g,c,p,r,q));for(let i=0;i<7;i++)A(new T.CylinderGeometry(5.4-(i===0||i===6?1.2:0),5.4-(i===0||i===6?1.2:0),3,10),i%2?w1:w3,[0,19,-9+i*3],[Math.PI/2,0,0]);
      for(const[x,z]of[[-3.6,-8],[3.6,-8],[-3.6,8],[3.6,8]]){A(B(2.8,15,2.8),w2,[x,9,z]);A(new T.CylinderGeometry(3,3,1.6,14),0x6b4020,[x*1.7,3,z],[0,0,Math.PI/2]);A(new T.CylinderGeometry(1,1,1.9,8),0xffd24a,[x*1.72,3,z],[0,0,Math.PI/2])}
      A(B(13,1.6,24),0x6b4020,[0,3.6,0]);A(B(4.6,16,6),w1,[0,29,11],[.45,0,0]);A(B(5,6,12),w3,[0,37,17],[.2,0,0]);A(B(5.2,2.4,5),w2,[0,35.4,22.5],[.2,0,0]);for(const k of[-1,1]){A(new T.ConeGeometry(1,3.6,4),w2,[k*1.7,42,12.6]);A(new T.SphereGeometry(1,8,6),0xffffff,[k*2.6,38.6,17]);A(new T.SphereGeometry(.55,8,6),0x1a1208,[k*3.3,38.6,17.3])}
      for(let i=0;i<7;i++)A(B(1.6,3.4,2.4),0x5a3418,[0,41-i*2.9,10.2-i*1.35],[.45,0,0]);A(B(2,13,2),0x5a3418,[0,15,-13.4],[-.25,0,0]);A(B(4,4.6,.6),0x3a2412,[5.5,19,0],[0,Math.PI/2,0]);
      const hx=s.x+s.dx*272-s.dz*30,hz=s.z+s.dz*272+s.dx*30,hy=G(hx,hz);for(const g of h){g.scale(1.6,1.6,1.6);g.rotateY(Math.atan2(-s.dx,-s.dz)+.5);g.translate(hx,hy,hz);Q.push(g)}
      const cr=[];for(let i=0;i<130;i++){const u=K.rnd()*230-20,o=(20+K.rnd()*16)*(i%2?1:-1),x=s.x+s.dx*u-s.dz*o,z=s.z+s.dz*u+s.dx*o;cr.push([x,G(x,z),z])}R.crowds.push(K.crowd(cr,{scale:2.4}))}
    K.addMerged(Q)}});
