/* Course des Dragons — grand voyage « Amundsen » : la première équipe au pôle Sud, 1911 (décor stylisé) */
import{makeVoyage,LAND as L,SEA as S}from'./voyage.js';
import{outils,trajet,bosse}from'./lignes.js';
const C=[[0,3500,5,-72,S],[50,3100,5,-70,S],[-50,2700,7,L,L],[50,2300,8,L,L],[-50,1900,9,L,L],[50,1500,10,L,L],[-40,1100,12,L,L],[50,700,14,L,L],[-50,300,20,L,L],[60,-100,64,L,L],[-60,-500,120,L,L],[60,-900,176,L,L],[-40,-1300,194,L,L],[50,-1700,196,L,L],[-50,-2100,198,L,L],[40,-2500,200,L,L],[-30,-2900,200,L,L],[0,-3300,200,L,L]];
const{P,T}=trajet(C);
export default makeVoyage({speed:.75,monture:'traineau',seed:1911,ctrl:C,w:70,valley:100,
  atmos:{zen:[.24,.52,.92],hor:[.98,.95,.94],low:[.78,.88,.96],fog:0xe4eef6,sun:[.4,.42,-.5],sunCol:0xfff2dc,hemi:0xf0f6ff,hemiG:0xb8c8da,fogN:220,fogF:1160},
  hill:u=>u<T(8)?5:u<T(11)?14:7,mount:u=>350*bosse(u,T(8.4),T(10.9),.05),snow:u=>-60,biome:u=>'white',
  zones:[[T(1.9),T(3.2),'night'],[T(6),T(7),'snow'],[T(13),T(14),'snow'],[T(16.3),1,'dusk']],
  countries:[[P(0),'🇳🇴','Norvège','L’équipe vient de Norvège, et arrive en Antarctique !']],
  places:[[P(0,0,-140),'La baie des Baleines','Le navire Fram s’arrête au bord de la glace.'],[P(2,0,-40),'Framheim','L’hiver, il fait nuit tout le temps. L’équipe prépare les traîneaux au chaud.'],[P(4),'Le grand départ','Cinq hommes, quatre traîneaux et cinquante-deux chiens !'],[P(5,0,-160),'Les drapeaux','Une ligne de drapeaux aide à retrouver les provisions.'],[P(9,0,60),'Le glacier Axel Heiberg','Il faut grimper entre les montagnes, sur la glace.'],[P(12,0,60),'Le plateau','Tout est blanc, tout est plat, et il fait très froid.'],[P(16,0,60),'Tout près du pôle','Les vêtements chauds sont copiés sur ceux des Inuits.']],
  finishSay:'Bravo ! Le quatorze décembre dix-neuf cent onze, Amundsen arrive au pôle Sud, et toi aussi !',
  partner:{ic:'🐕',txt:n=>`${Math.min(13,2+n)} chiens`,fin:n=>`${Math.min(13,2+n)} chiens ont tiré ton traîneau`},
  async decor(R){const X=outils(R,C),{K,T,Q,P,B,S,Cy,Co,G,rnd,at,side,tO}=X;X.aurore(tO(1.8),tO(3.4));
    /* baie des Baleines : icebergs, navire Fram, manchots et phoques */
    X.icebergs(90,.0,tO(1.9),110,420);X.baleines(.012,tO(1.6),7,130);
    {const f=[X.hull(24,8,4.6,0x2a2f3c),P(B(5,.4,19),0xc89a5c,[0,4,0]),P(B(4.6,2.4,5),0xf2ead8,[0,5.2,-7]),P(Cy(.8,.8,4,10),0xd8a020,[0,7,-2.6]),P(B(8.2,.5,22),0xf2ead8,[0,3.2,0],0,[.95,1,.9])];for(const[z,h]of[[7,17],[-1,20],[-8.4,14]]){f.push(P(Cy(.16,.26,h,6),0x7a5230,[0,4+h/2,z]));for(let k=0;k<2;k++)f.push(P(B(7-k*2,h*.3,.2),0xfff6e4,[0,4+h*(.42+k*.33),z+.5]),P(B(7.6-k*2,.22,.22),0x7a5230,[0,4+h*(.58+k*.33),z+.4]))}f.push(...X.norvege(0,8.5,-12.6,1.6));X.mv(f,1,(i,t)=>{const s=at(.034),o=112;return[s.x-s.dz*o,.2+Math.sin(t)*.3,s.z+s.dx*o,Math.atan2(s.dx,s.dz)+.35,0,Math.sin(t*.8)*.03,2.6]})}
    const pl=[];for(let i=0;i<260&&pl.length<150;i++){const[x,z]=side(rnd()*tO(1.7),1,26+rnd()*42),y=G(x,z);if(y>1)pl.push([x,y,z,rnd()*6])}for(let i=0;i<60;i++){const[x,z]=side(rnd()*tO(1.7),-1,14+rnd()*50),y=G(x,z);if(y>1)pl.push([x,y,z,rnd()*6])}X.mv(X.penguin(),pl.length,(i,t)=>{const q=pl[i],w=t*.5+i;return[q[0]+Math.sin(w)*3,q[1]+Math.abs(Math.sin(t*4+i))*.4,q[2]+Math.cos(w)*3,w+1.57,0,Math.sin(t*4+i)*.14,1.9]});
    /* petits manchots gris */X.seme([P(S(.55,8,7),0xb8bec8,[0,.75,0],0,[1,1.2,.95]),P(S(.36,8,6),0x2a3040,[0,1.55,0]),P(S(.26,8,6),0xffffff,[0,1.5,.16]),P(Co(.08,.25,5),0x222833,[0,1.5,.44],[Math.PI/2,0,0])],50,0,tO(1.7),14,60,{s:[1.7,2.1]});
    X.seme(X.phoque(),40,0,tO(1.8),18,64,{s:[2,2.8]});X.seme(X.explorateur(),16,.004,.06,14,40,{s:[2,2.1]});
    await R.ctx.step(.6);
    /* Framheim : cabane aux fenêtres allumées, tentes, chiens */
    {const u=tO(2)+.006,[x,z]=side(u,-1,40),y=G(x,z);Q.push(K.box(26,9,14,0x8a5a38,x,y-1,z),P(K.prismGeo(30,17,8),0xf4f9ff,[x,y+8,z]),K.box(1.8,7,1.8,0x5a4a44,x+7,y+13,z));const bm=new T.MeshBasicMaterial({color:0xffd27a});for(const[a,b]of[[-8,7.1],[0,7.1],[8,7.1],[-8,-7.1],[8,-7.1]]){const m=new T.Mesh(new T.BoxGeometry(3.4,3.2,.3),bm);m.position.set(x+a,y+4,z+b);K.add(m)}for(const b of[-3.5,3.5]){const m=new T.Mesh(new T.BoxGeometry(.3,3.2,3),bm);m.position.set(x+13.1,y+4,z+b);K.add(m);const m2=m.clone();m2.position.x=x-13.1;K.add(m2)}
      const V=T.Vector3;R.mov.push({update(t,live){if(live&&live.player&&Math.random()<.3&&Math.hypot(live.player.mesh.position.x-x,live.player.mesh.position.z-z)<500)live.emit(new V(x+7,y+21,z),new V(1,6,0),2,4,0xd8dce8,1)}});
      X.seme(X.tent(0xf2e2c0,0xc8a060),16,tO(1.8),tO(2.9),20,80,{s:[1.5,1.9]});X.seme(X.dog(),46,tO(1.8),tO(3),12,60,{s:[1.6,1.8]});X.seme(X.dog(0x8a5f3c,0xf2e2c8),40,tO(1.8),tO(3),12,60,{s:[1.6,1.8]});X.seme(X.explorateur(),14,tO(1.9),tO(2.8),14,40,{s:[2,2.1]});const L=[];for(let i=0;i<9;i++)L.push(side(tO(1.9)+i*.007,i%2?1:-1,26+(i%3)*6));X.feux(L)}
    /* les trois autres traîneaux */
    const at2=X.attelage();X.march(at2,3,tO(3.2),tO(8),{off:-30,gap:70,speed:7,scale:1.5});X.march(at2,3,tO(11.4),tO(16),{off:-30,gap:70,speed:7,scale:1.5});
    /* dépôts : tours de neige et ligne de drapeaux */
    for(const u of[4.6,5.4,6.4,7.4,12.5,14.6]){const[x,z]=side(tO(u),-1,38),y=G(x,z);for(let i=0;i<5;i++)Q.push(P(B(8-i*1.3,3,8-i*1.3),i%2?0xf6fbff:0xcfe2f2,[x,y+1.4+i*3,z],[0,i*.14,0]));Q.push(K.cyl(.2,.2,10,6,0x7a5230,x,y+14,z),K.box(.2,3.4,5,0x20242e,x,y+20,z+2.6),K.box(5,3,4,0x9a6a3c,x+8,y-.5,z),K.box(4,2.4,4,0xb0804a,x+8,y+2.4,z+.4))}
    {const L=[];for(const u of[4.6,5.4,6.4,7.4])for(let i=-10;i<=10;i++)if(Math.abs(i)>1){const q=side(tO(u)+.004,i<0?-1:1,Math.abs(i)*13);L.push([q[0],q[1],0,1.6])}X.scatter([P(Cy(.09,.09,5,5),0x7a5230,[0,2.5,0]),P(B(.08,1.2,1.8),0xe8432e,[0,4.3,.9])],L)}
    /* blocs de glace, montagnes et crevasses bleues */
    X.seme([P(new T.DodecahedronGeometry(1,0),0xd4ecfa,[0,.5,0],[.4,.2,0]),P(new T.DodecahedronGeometry(.7,0),0xa8d8f2,[.8,.3,.4],[.2,.8,0])],150,tO(8),tO(11.2),16,90,{s:[1.6,6]});X.seme([P(new T.DodecahedronGeometry(1,0),0x6a6e7c,[0,.4,0],[.4,.2,0]),P(new T.DodecahedronGeometry(.9,0),0xf4f9ff,[0,.9,0],0,[1,.5,1])],110,tO(7.6),tO(11.2),34,120,{s:[2,6]});
    {const L=[];for(let i=0;i<44;i++){const s=at(tO(8.3)+rnd()*(tO(11)-tO(8.3))),o=(rnd()<.5?-1:1)*(15+rnd()*50),x=s.x-s.dz*o,z=s.z+s.dx*o;L.push([x,z,rnd()*.8-.4,1+rnd()*1.2,G(x,z)+.25])}X.scatter([P(B(15,.2,1.5),0x2f8ed0),P(B(9,.24,.8),0x14588f)],L)}
    await R.ctx.step(.78);
    /* vagues de neige gelées par le vent */
    X.seme([P(S(1,8,5),0xffffff,[0,-.2,0],0,[3.4,.6,1]),P(S(1,8,5),0xd2e4f4,[.4,-.25,.5],0,[3,.5,.8])],260,tO(3.4),tO(8),12,120,{s:[1.2,2.6]});X.seme([P(S(1,8,5),0xffffff,[0,-.2,0],0,[3.4,.6,1]),P(S(1,8,5),0xd2e4f4,[.4,-.25,.5],0,[3,.5,.8])],260,tO(11.2),1,12,120,{s:[1.2,2.6]});
    /* le pôle : tente Polheim, grand drapeau, cinq hommes et les chiens */
    {const e=at(1),W=(d,w)=>[e.x+e.dx*d-e.dz*w,e.z+e.dz*d+e.dx*w],flag=(d,w,h,s)=>{const q=W(d,w),y=G(q[0],q[1]);Q.push(K.cyl(.12*s,.16*s,h,7,0x7a5230,q[0],y,q[1]));const ry=Math.atan2(e.dx,e.dz)+Math.PI/2;for(const g of X.norvege(0,0,1.15*s,s)){g.rotateY(ry);g.translate(q[0],y+h-1*s,q[1]);Q.push(g)}};
      const q=W(270,-34),y=G(q[0],q[1]);Q.push(P(Co(17,24,4),0xc8b48a,[q[0],y+11.5,q[1]],[0,.6,0]),P(Co(4.4,6.2,4),0x9a8458,[q[0],y+21,q[1]],[0,.6,0]),P(B(5,8,.4),0x5a4630,[W(256,-34)[0],y+3.6,W(256,-34)[1]],[-.5,Math.atan2(e.dx,e.dz)+Math.PI,0]));flag(270,-34,46,6);flag(230,46,30,5);for(let i=0;i<10;i++)for(const s of[-1,1])flag(-190+i*42,s*30,11,2.4);
      const men=[];for(let i=0;i<5;i++){const p=W(262,16+i*7);men.push([p[0],p[1],Math.atan2(-e.dx,-e.dz),3.4])}X.scatter(X.explorateur(),men);const d=[];for(let i=0;i<24;i++){const p=W(90+rnd()*180,(i%2?1:-1)*(24+rnd()*44));d.push([p[0],p[1],rnd()*6,2])}X.scatter(X.dog(),d.slice(0,12));X.scatter(X.dog(0x8a5f3c,0xf2e2c8),d.slice(12));X.scatter(at2,[[...W(180,52),2,1.7],[...W(200,-66),1,1.7],[...W(330,30),.4,1.7]])}
    X.fin()}});
