/* Course des Dragons — piste « Le Rhin » : des Alpes suisses jusqu'à la mer du Nord (aller simple, décor stylisé) */
import{makeRiver,ctrlT}from'./fleuve.js';
const C=[[200,3100,10,160],[60,2850,14,145],[-100,2500,20,120],[-60,2200,24,98],[0,2000,26,82],[150,1750,30,80],[300,1550,30,80],[150,1450,30,77],[-120,1440,32,76],[-190,1440,32,62],
  [-500,1380,36,57],[-560,1000,40,50],[-500,700,42,44],[-450,300,44,38],[-350,-100,46,32],[-400,-500,38,27],[-500,-900,48,22],[-450,-1400,52,16],[-550,-1900,56,11],[-500,-2400,60,7],[-650,-2800,70,4],[-700,-3150,90,1.5]];
const TC=ctrlT(C);const t=i=>TC[i];const sm=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
const def=makeRiver({monture:'peniche',seed:1291,ctrl:C,
  lakes:[[200,3170,60,160],[150,1700,250,80]],
  atmos:{hor:[1,.9,.86],zen:[.25,.52,.92],low:[.6,.78,.92]},
  mount:u=>u<t(4)?170*(1-sm(t(2),t(4),u)*.7):u<t(10)?50:u<t(17)&&u>t(13)?40:8,
  hill:u=>u>t(18)?3:16,
  canyon:u=>u>t(14)+.005&&u<t(16)-.005?70*sm(t(14),t(14)+.02,u)*(1-sm(t(16)-.02,t(16),u)):0,
  tight:[[(TC[14]+TC[16])/2,260]],
  col:(c,h,x,z,u,s)=>{if(h<s.y+1.6)c.setHex(0xcbbf9a);else if(h>s.y+70&&u<t(5))c.setHex(0xf6f8fc);else if(h>s.y+45&&u<t(5))c.setHex(0x9aa3a8);else if(u>t(19))c.setHSL(.24,.5,.5);else c.setHSL(.27,.42,.4+Math.sin(x*.02)*Math.cos(z*.02)*.04)},
  countries:[[[C[0][0],C[0][1]],'🇨🇭','Suisse','Tu entres en Suisse !'],[[C[2][0],C[2][1]],'🇱🇮','Liechtenstein','Tu entres au Liechtenstein !'],[[C[4][0],C[4][1]],'🇦🇹','Autriche','Tu entres en Autriche !'],
    [[C[7][0],C[7][1]],'🇨🇭','Suisse','Tu reviens en Suisse !'],[[C[11][0],C[11][1]],'🇫🇷','France','Tu entres en France !'],[[C[14][0],C[14][1]],'🇩🇪','Allemagne','Tu entres en Allemagne !'],[[C[19][0],C[19][1]],'🇳🇱','Pays-Bas','Tu entres aux Pays-Bas !']],
  places:[[[C[1][0],C[1][1]],'La source du Rhin','Le Rhin naît ici, dans les montagnes des Alpes.'],[[C[3][0],C[3][1]],'Vaduz','Un tout petit pays, avec un château sur la montagne.'],
    [[C[5][0],C[5][1]],'Le lac de Constance','Ce grand lac est partagé par trois pays.'],[[C[8][0],C[8][1]],'Les chutes du Rhin','Les plus grandes chutes d’eau d’Europe !'],
    [[C[10][0],C[10][1]],'Bâle','Ici se touchent la Suisse, la France et l’Allemagne.'],[[C[12][0],C[12][1]],'Strasbourg','Sa cathédrale rose n’a qu’une seule flèche. Regarde les cigognes !'],
    [[C[15][0],C[15][1]],'La Loreley','Une falaise célèbre, entourée de châteaux et de vignes.'],[[C[17][0],C[17][1]],'Cologne','Sa cathédrale a deux immenses flèches.'],
    [[C[20][0],C[20][1]],'Rotterdam','Le plus grand port d’Europe, au pays des moulins et des tulipes.']],
  finishSay:'Bravo ! Tu as suivi le Rhin, des Alpes jusqu’à la mer du Nord !',
  tick(tt,dt,live){if(live&&live.racing&&live.player&&this._fall){const p=live.player.mesh.position,f=this._fall;if(Math.hypot(p.x-f[0],p.z-f[2])<260){const T=p.constructor;for(let k=0;k<4;k++)live.emit(new T(f[0]+(Math.random()-.5)*30,f[1]+Math.random()*4,f[2]+(Math.random()-.5)*30),new T((Math.random()-.5)*6,6+Math.random()*8,(Math.random()-.5)*6),1.2,2.4,0xffffff,1.2)}}},
  async decor(R){const{K,T,side,at,H,ctx}=R;const P=[];const tO=i=>R.tOf(C[i][0],C[i][1]);const G=(x,z)=>R.ground(x,z);
    /* Alpes : glacier et chalets */
    R.bank(0,tO(4),260,'fir');R.town(tO(1)+.01,1,{n:14,spread:120,style:'euro'});
    /* Vaduz : château sur la colline */
    {const[x,z]=side(tO(3),-1,90),y=G(x,z);P.push(K.box(26,14,18,0xf2ece0,x,y,z),K.box(9,26,9,0xf2ece0,x+12,y,z-6),K.prism(28,20,8,0x9c3b2c,x,y+14,z),K.cyl(5,5,22,10,0xf2ece0,x-12,y,z+6),K.part(new T.ConeGeometry(5.6,8,10),0x9c3b2c,[x-12,y+26,z+6]))}
    /* lac de Constance : voiliers et île aux fleurs */
    {const L=[150,1700,250,80];const boats=[];for(let i=0;i<10;i++){const r=60+K.rnd()*150,a=K.rnd()*6;boats.push([r,a,K.rnd()<.5?1:-1])}
      R.mov.push(K.movers(R.sail(0xffffff,0xffffff),boats.length,(i,tt)=>{const b=boats[i],a=b[1]+tt*.05*b[2];const x=L[0]+Math.cos(a)*b[0],z=L[1]+Math.sin(a)*b[0];if(ctx.distToTrack2D(x,z,120)<20)return[x,-50,z];return[x,L[3]+.5,z,-a+(b[2]>0?0:Math.PI),0,Math.sin(tt+i)*.06,1.8]}));
      const fl=[];for(let i=0;i<60;i++){const a=K.rnd()*6.28,r=K.rnd()*30;fl.push([L[0]-150+Math.cos(a)*r,L[1]+60+Math.sin(a)*r,1.2+K.rnd(),L[3]])}if(ctx.distToTrack2D(L[0]-150,L[1]+60,120)>50){P.push(K.cyl(40,44,4,24,0x6fb84a,L[0]-150,L[3]-2,L[1]+60));R.trees(fl,'tree',[0xff7ac0,0xffd24a,0xffffff,0xff5a5a])}
      R.town(tO(6)+.004,1,{n:30,spread:160})}
    /* chutes du Rhin : rocher et château */
    {const s=at(tO(8)+.006);R.def&&0;const[x,z]=side(tO(9),1,40),y=G(x,z);P.push(K.part(new T.DodecahedronGeometry(14,0),0x7d7a70,[s.x-s.dz*31,s.y-2,s.z+s.dx*31],0,[1,1.4,1]),K.box(20,12,14,0xe9e2d4,x,y,z),K.cyl(4,4,22,10,0xe9e2d4,x+8,y,z),K.part(new T.ConeGeometry(4.8,8,10),0xa8473a,[x+8,y+26,z]));R.fall=[s.x,s.y-6,s.z]}
    /* Bâle */
    R.town(tO(10),-1,{n:70,spread:240});R.town(tO(10),1,{n:50,spread:200});
    {const[x,z]=side(tO(10),-1,30),y=G(x,z);P.push(K.cyl(.6,3,30,8,0xd8dde2,x,y,z),K.part(new T.ConeGeometry(2,6,8),0xd8dde2,[x,y+33,z]))}
    /* Alsace : vignes, maisons à colombages, Strasbourg et sa cathédrale */
    R.town(tO(12),-1,{n:80,spread:260,colors:[0xffd3a0,0xf7a8a0,0xbfe3f0,0xfff2b0,0xd8f0c0]});
    {const[x,z]=side(tO(12),-1,110),y=G(x,z),R0=0xd99a8a;P.push(K.box(60,26,22,R0,x,y,z),K.prism(60,22,12,0x8a5a50,x,y+26,z),K.box(22,40,24,R0,x+38,y,z),K.box(8,26,8,R0,x+43,y+40,z-6),K.part(new T.ConeGeometry(5,40,8),R0,[x+43,y+86,z-6]),K.part(new T.CylinderGeometry(6,6,1,24),0xc8473a,[x+31,y+30,z+12.2],[Math.PI/2,0,0]))}
    R.mov.push(K.flock(...(()=>{const[x,z]=side(tO(12),-1,90);return[x,70,z]})(),50,14,{col:0xffffff,sound:'gull'}));
    R.bank(tO(10),tO(14),220,'tree');
    /* Loreley : châteaux sur les falaises, vignes */
    for(const[k,sd,o]of[[.3,1,30],[.65,-1,34],[.85,1,28]]){const u=tO(14)+(tO(16)-tO(14))*k;const[x,z]=side(u,sd,o),y=G(x,z);P.push(K.box(16,10,12,0xd8cfc0,x,y,z),K.cyl(3.4,3.4,18,10,0xd8cfc0,x+6,y,z),K.part(new T.ConeGeometry(4,7,10),0x5a4a6a,[x+6,y+21.5,z]),K.prism(16,12,5,0x5a4a6a,x,y+10,z))}
    {const vines=[];for(let i=0;i<240;i++){const u=tO(13)+(tO(17)-tO(13))*K.rnd(),sd=K.rnd()<.5?-1:1;const[x,z]=side(u,sd,20+K.rnd()*90),y=G(x,z);if(ctx.distToTrack2D(x,z,y+6)<10)continue;vines.push([x,z,.9,y])}R.trees(vines,'tree',[0x5a8f2a,0x6aa03a])}
    /* Cologne : la cathédrale aux deux flèches et le pont */
    R.town(tO(17),-1,{n:90,spread:280,colors:[0xe8e0d0,0xd8cfc0,0xf0e8dc]});R.town(tO(17),1,{n:60,spread:240});
    {const[x,z]=side(tO(17),-1,100),y=G(x,z),D=0x6a6460;P.push(K.box(70,30,26,D,x-10,y,z),K.prism(70,26,14,0x4a4440,x-10,y+30,z));for(const dz of[-8,8]){P.push(K.box(14,58,14,D,x+30,y,z+dz),K.part(new T.ConeGeometry(7.4,46,8),D,[x+30,y+81,z+dz]))}}
    {const s=at(tO(17)+.01),w=Math.max(s.w+30,126);for(let k=-1;k<=1;k++){const ox=-s.dz*k*w/3,oz=s.dx*k*w/3;P.push(K.part(new T.TorusGeometry(w/6,1.6,6,16,Math.PI),0x4f6b5a,[s.x+ox,s.y+1,s.z+oz],[0,Math.atan2(s.dx,s.dz),0]))}P.push(K.part(new T.BoxGeometry(w+20,1.6,10),0x4f6b5a,[s.x,s.y+w/6,s.z],[0,Math.atan2(s.dx,s.dz),0]))}
    /* Pays-Bas : moulins, champs de tulipes, port de Rotterdam */
    {const tc=[0xff4a6a,0xffd24a,0xff8a3c,0xffffff,0xb46cff];for(let i=0;i<14;i++){const u=tO(19)+(tO(21)-tO(19))*K.rnd()*.9,sd=K.rnd()<.5?-1:1;const[x,z]=side(u,sd,60+K.rnd()*160),y=G(x,z);for(let k=0;k<5;k++)K.flat(x+k*9,z,8,60,tc[(i+k)%5],y+.3)}
      const mills=[];for(let i=0;i<9;i++){const u=tO(18)+(tO(21)-tO(18))*(i+.5)/9,sd=i%2?1:-1;const[x,z]=side(u,sd,45+K.rnd()*40),y=G(x,z);if(ctx.distToTrack2D(x,z,y+30)<20)continue;P.push(K.cyl(3,4.4,16,8,0x8a5a3a,x,y,z),K.part(new T.ConeGeometry(3.6,5,8),0x5a3a2a,[x,y+18.5,z]));mills.push([x,y+15,z+4.2])}
      R.mov.push(K.movers([K.part(new T.BoxGeometry(1.2,22,.2),0xf4efe4,[0,0,0]),K.part(new T.BoxGeometry(22,1.2,.2),0xf4efe4,[0,0,0])],mills.length,(i,tt)=>{const m=mills[i];return[m[0],m[1],m[2],0,0,tt*.9+i]}));
      R.town(tO(20),-1,{n:90,spread:260,style:'brick'});
      for(let i=0;i<5;i++){const[x,z]=side(tO(20)+.012+i*.004,1,40),y=G(x,z);P.push(K.box(1.4,26,1.4,0xd8463a,x-5,y,z),K.box(1.4,26,1.4,0xd8463a,x+5,y,z),K.box(14,2,4,0xd8463a,x,y+26,z),K.box(3,2,30,0xd8463a,x,y+28,z-10))}
      {const s=at(tO(20)+.004),ry=Math.atan2(s.dx,s.dz);const[px,pz]=side(tO(20)+.004,1,6);P.push(K.part(new T.BoxGeometry(s.w+40,1.6,8),0x9fb3c0,[s.x,s.y+10,s.z],[0,ry,0]),K.beam([px,s.y,pz],[px+s.dx*8,s.y+56,pz+s.dz*8],1.4,1,0xe8eef2));for(let k=1;k<6;k++){const[qx,qz]=side(tO(20)+.004,-1,-k*8-6);P.push(K.beam([px+s.dx*8,s.y+56,pz+s.dz*8],[qx,s.y+10,qz],.15,.15,0xffffff,3))}}}
    R.bank(tO(14),tO(21),260,'tree');
    R.boats(tO(5)+.03,tO(21),14,R.barge(0x2f4f6f),{speed:.0016,scale:1.4});
    K.addMerged(P);this_fall=R.fall},
  glows:R=>R.fall?[[R.fall[0],R.fall[1]+6,R.fall[2],30,0xffffff,.5]]:[]});
let this_fall=null;const _b=def.build;def.build=async function(W,ctx){await _b.call(def,W,ctx);def._fall=this_fall};
def.monture='peniche';
export default def;
