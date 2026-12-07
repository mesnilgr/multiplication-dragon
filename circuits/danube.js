/* Course des Dragons — piste « Le Danube » : de la Forêt-Noire jusqu'à la mer Noire (aller simple, décor stylisé) */
import{makeRiver,ctrlT}from'./fleuve.js';
const C=[[-3200,-100,14,90],[-2800,-200,22,82],[-2300,-100,30,72],[-1800,50,36,62],[-1300,0,40,54],[-1000,80,42,50],[-700,250,44,46],[-600,600,46,42],[-500,1100,50,36],
  [-200,1300,55,30],[200,1200,52,26],[600,1350,60,18],[1100,1300,62,12],[1600,1250,65,8],[2000,1000,70,5],[2200,700,80,3],[2500,600,100,1.5]];
const TC=ctrlT(C);const t=i=>TC[i];const sm=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
const def=makeRiver({seed:1862,ctrl:C,
  mount:u=>u<t(2)?50:u>t(9)&&u<t(11)?40:4,
  hill:u=>u>t(14)?2:14,
  canyon:u=>u>t(10)-.012&&u<t(11)?85*sm(t(10)-.012,t(10)-.002,u)*(1-sm(t(11)-.012,t(11),u)):0,
  tight:[[t(10)-.002,220]],
  trackY:(u,s)=>Math.abs(u-t(7))<.008?22:18,
  col:(c,h,x,z,u,s)=>{if(h<s.y+1.6)c.setHex(0xcbbf9a);else if(u>t(14))c.setHSL(.22,.38,.46);else if(h>s.y+40)c.setHex(0x8a8f86);else c.setHSL(.26,.42,.38+Math.sin(x*.013)*Math.cos(z*.017)*.05)},
  countries:[[[C[0][0],C[0][1]],'🇩🇪','Allemagne','Tu pars d’Allemagne !'],[[C[3][0]+80,C[3][1]],'🇦🇹','Autriche','Tu entres en Autriche !'],[[C[5][0]-60,C[5][1]],'🇸🇰','Slovaquie','Tu entres en Slovaquie !'],
    [[C[6][0],C[6][1]],'🇭🇺','Hongrie','Tu entres en Hongrie !'],[[C[8][0],C[8][1]],'🇭🇷','Croatie','Tu longes la Croatie !'],[[C[9][0]-80,C[9][1]],'🇷🇸','Serbie','Tu entres en Serbie !'],
    [[C[12][0],C[12][1]],'🇧🇬','Bulgarie','Sur une rive la Bulgarie, sur l’autre la Roumanie !'],[[C[14][0],C[14][1]],'🇷🇴','Roumanie','Tu entres en Roumanie !']],
  places:[[[C[0][0]+150,C[0][1]-30],'La source du Danube','Le Danube naît dans la Forêt-Noire, en Allemagne.'],[[C[1][0],C[1][1]],'Ulm','Son église a le plus haut clocher du monde !'],
    [[C[4][0],C[4][1]],'Vienne','La ville de la musique, avec sa grande roue.'],[[(C[5][0]+C[6][0])/2,(C[5][1]+C[6][1])/2],'Bratislava','Un château blanc avec quatre tours.'],
    [[C[7][0],C[7][1]],'Budapest','Le Parlement et le pont aux chaînes.'],[[C[9][0],C[9][1]],'Belgrade','Une grande forteresse, là où deux rivières se rencontrent.'],
    [[C[10][0]-60,C[10][1]+20],'Les Portes de Fer','Le Danube passe dans des gorges très profondes.'],[[C[13][0],C[13][1]],'Le Danube traverse 10 pays','C’est le fleuve qui traverse le plus de pays au monde !'],
    [[C[15][0],C[15][1]],'Le delta du Danube','Un paradis pour les pélicans et les oiseaux.']],
  finishSay:'Bravo ! Tu as suivi le Danube, de la Forêt-Noire jusqu’à la mer Noire !',
  async decor(R){const{K,T,side,at,ctx}=R;const P=[];const tO=i=>R.tOf(C[i][0],C[i][1]);const G=(x,z)=>R.ground(x,z);
    /* Forêt-Noire et source */
    R.bank(0,tO(3),340,'fir');{const[x,z]=side(tO(0)+.01,1,26),y=G(x,z);P.push(K.cyl(10,10,1.6,24,0xd8d0c0,x,y,z),K.cyl(1.6,2,6,10,0xe9e2d4,x,y,z),K.part(new T.SphereGeometry(2.2,12,8),0xe9e2d4,[x,y+7,z]))}
    /* Ulm : le plus haut clocher */
    R.town(tO(1),-1,{n:60,spread:220});{const[x,z]=side(tO(1),-1,90),y=G(x,z),S0=0xd9d2c4;P.push(K.box(60,24,22,S0,x+25,y,z),K.prism(60,22,12,0x7a6a5a,x+25,y+24,z),K.box(18,56,18,S0,x-10,y,z),K.part(new T.ConeGeometry(9,60,8),S0,[x-10,y+86,z]))}
    /* Vienne : grande roue, cathédrale au toit coloré, palais jaune */
    R.town(tO(4),-1,{n:80,spread:260});R.town(tO(4),1,{n:50,spread:200});
    {const[x,z]=side(tO(4),-1,130),y=G(x,z);P.push(K.box(56,22,20,0xd8cfc0,x,y,z),K.box(14,60,14,0xd8cfc0,x+30,y,z),K.part(new T.ConeGeometry(7,30,8),0xd8cfc0,[x+30,y+75,z]));const cols=[0x2f8a5a,0xf0c43a,0xc8473a,0x2b3a55];for(let k=0;k<6;k++)P.push(K.prism(9.4,22,12,cols[k%4],x-23+k*9.2,y+22,z))}
    {const[x,z]=side(tO(4)+.008,1,110),y=G(x,z);P.push(K.box(80,16,22,0xf2c84b,x,y,z),K.box(84,2,26,0xe8e0d0,x,y+16,z))}
    {const[cx,cz]=side(tO(4)+.004,1,70),gy=G(cx,cz),Rw=22,H=gy+28,s=at(tO(4)),ry=Math.atan2(s.dx,s.dz);P.push(K.beam([cx-6,gy,cz],[cx,H,cz],.7,.5,0x8a2a2a),K.beam([cx+6,gy,cz],[cx,H,cz],.7,.5,0x8a2a2a));
      const wh=new T.Group();wh.position.set(cx,H,cz);wh.rotation.y=ry;const wm=new T.MeshStandardMaterial({color:0x9a3030,roughness:.5});wh.add(new T.Mesh(new T.TorusGeometry(Rw,.5,6,40),wm));for(let k=0;k<10;k++){const sp=new T.Mesh(new T.BoxGeometry(.3,Rw*2,.3),wm);sp.rotation.z=k/10*Math.PI;wh.add(sp)}K.add(wh);
      const gm=K.movers([K.part(new T.BoxGeometry(3.4,2.6,2.4),0xc8302a,[0,-2,0]),K.part(new T.BoxGeometry(3.8,.4,2.8),0x333333,[0,-.5,0])],10,(i,tt)=>{const a=i/10*6.28+tt*.1;const lx=Math.cos(a)*Rw,ly=Math.sin(a)*Rw;return[cx+Math.cos(ry)*lx,H+ly,cz-Math.sin(ry)*lx,ry]});R.mov.push({update:(tt,l)=>{wh.rotation.z=tt*.1;gm.update(tt,l)}})}
    /* Bratislava : château blanc aux quatre tours */
    R.town(tO(5),1,{n:40,spread:180});{const[x,z]=side(tO(5),-1,80),y=G(x,z);P.push(K.box(40,6,40,0x9a8a70,x,y-2,z),K.box(30,18,22,0xfaf8f2,x,y+4,z));for(const[dx,dz]of[[-15,-11],[15,-11],[-15,11],[15,11]]){P.push(K.box(6,24,6,0xfaf8f2,x+dx,y+4,z+dz));const c=new T.ConeGeometry(4.6,6,4);c.rotateY(Math.PI/4);P.push(K.part(c,0xc8473a,[x+dx,y+31,z+dz]))}}
    /* Budapest : Parlement et pont aux chaînes */
    R.town(tO(7),-1,{n:70,spread:240});R.town(tO(7),1,{n:70,spread:240});
    {const s=at(tO(7)-.006),ry=Math.atan2(s.dx,s.dz);const[x,z]=side(tO(7)-.006,-1,30),y=G(x,z),Wt=0xf4efe6;const ca=Math.cos(ry),sa=Math.sin(ry);const L=(d)=>[x+sa*d,z+ca*d];
      P.push(K.part(new T.BoxGeometry(14,16,110),Wt,[x,y+8,z],[0,ry,0]));const c0=L(0);P.push(K.cyl(10,11,8,16,Wt,c0[0],y+16,c0[1]),K.dome(10,1.5,0xc8473a,c0[0],y+24,c0[1],16),K.part(new T.ConeGeometry(1.5,10,8),0xc8473a,[c0[0],y+44,c0[1]]));
      for(let k=-5;k<=5;k++){if(!k)continue;const q=L(k*10);P.push(K.part(new T.ConeGeometry(1.4,9,6),Wt,[q[0],y+20,q[1]]))}}
    {const s=at(tO(7)+.006),ry=Math.atan2(s.dx,s.dz)+Math.PI/2,w=s.w;P.push(K.part(new T.BoxGeometry(w+60,1.6,9),0x6a7a6a,[s.x,s.y+6,s.z],[0,ry,0]));for(const sd of[-1,1]){const[x,z]=side(tO(7)+.006,sd,6);P.push(K.part(new T.BoxGeometry(14,30,7),0xd8cfb8,[x,s.y+15,z],[0,ry,0]))}}
    /* Belgrade : forteresse */
    R.town(tO(9),1,{n:70,spread:240,colors:[0xf2e8d8,0xe8d8c0,0xffffff]});{const[x,z]=side(tO(9),-1,70),y=G(x,z),Wl=0x9a8a74;for(let k=0;k<8;k++){const a=k/8*6.28;P.push(K.box(26,10,5,Wl,x+Math.cos(a)*30,y,z+Math.sin(a)*30,-a+Math.PI/2),K.cyl(5,5.6,14,8,Wl,x+Math.cos(a+.39)*32,y,z+Math.sin(a+.39)*32))}}
    /* plaines, villages, delta (roseaux et pélicans) */
    R.bank(tO(3),tO(14),420,'tree');R.town(tO(12),-1,{n:40,spread:200});R.town(tO(12),1,{n:40,spread:200,colors:[0xfff6ea,0xf2e2c4,0xffffff]});
    {const reeds=[];for(let i=0;i<500;i++){const u=tO(14)+(1-tO(14))*K.rnd(),sd=K.rnd()<.5?-1:1;const[x,z]=side(u,sd,K.rnd()*160),y=G(x,z);if(y<.3||ctx.distToTrack2D(x,z,y+4)<8)continue;reeds.push([x,z,1+K.rnd(),y])}
      R.trees(reeds,'tree',[0x9ab84a,0x7aa03a,0xb8c86a])}
    {const[x,z]=side(tO(15),1,80);R.mov.push(K.flock(x,30,z,70,20,{col:0xffffff,scale:3.6,sound:'gull'}))}
    R.boats(tO(1),1,16,R.barge(0x8a3a3a),{speed:.0014,scale:1.4});
    K.addMerged(P)}});
export default def;
