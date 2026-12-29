/* Course des Dragons — grand voyage « Hannibal » : de Carthagène à la plaine du Pô, 218 av. J.-C. (décor stylisé) */
import{makeVoyage,props,LAND,SEA}from'./voyage.js';
const L=LAND;
/* [x, z, altitude, côte gauche, côte droite] */
const C=[[0,3300,3,-60,SEA],[120,2900,4,-75,SEA],[60,2450,6,-110,SEA],[-120,2000,14,-240,SEA],[-60,1600,46,-300,L],[120,1250,18,-260,SEA],[260,900,6,-190,SEA],[330,480,4,L,L],[260,60,4,L,L],
  [120,-300,20,L,L],[200,-680,58,L,L],[60,-1030,96,L,L],[-150,-1380,150,L,L],[-60,-1760,176,L,L],[160,-2080,120,L,L],[120,-2440,44,L,L],[-60,-2800,8,L,L],[-120,-3250,4,L,L]];
const TC=(()=>{const d=[0];for(let i=1;i<C.length;i++)d.push(d[i-1]+Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));return d.map(v=>v/d[d.length-1])})();
const t=i=>TC[i],bump=(u,a,b,c)=>{const k=u<b?(u-a)/(b-a):(c-u)/(c-b);const q=Math.max(0,Math.min(1,k));return q*q*(3-2*q)};
const P=(i,dx=0,dz=0)=>[C[i][0]+dx,C[i][1]+dz];
export const RHONE=t(7);
export default makeVoyage({seed:218,ctrl:C,w:64,valley:150,speed:.7,monture:'elephant',cross:[[RHONE,150]],
  atmos:{zen:[.24,.5,.9],hor:[1,.9,.78],low:[.7,.78,.8],fog:0xe2e4e0,sun:[.5,.6,.35],sunCol:0xfff0d2,hemi:0xf2f0ff,hemiG:0x7d8a5a,fogN:200,fogF:1050},
  hill:u=>14,mount:u=>90*bump(u,t(2),t(4),t(6))+300*bump(u,t(8),t(12.5|0),t(16)),
  snow:u=>u<t(8)?120:96,
  biome:u=>u<t(3)?'med':u<t(9)?'green':u<t(15)?'alp':'green',
  zones:[[t(10),t(14),'snow']],
  countries:[[P(0),'🇪🇸','Espagne','Tu pars d’Espagne !'],[P(4),'🇫🇷','France','Tu entres en France !'],[P(13),'🇮🇹','Italie','Tu entres en Italie !']],
  places:[[P(0,0,-140),'Carthagène','Hannibal part avec trente-sept éléphants !'],[P(3),'Les Pyrénées','La première montagne à franchir.'],
    [P(6,0,-160),'Le Rhône','On met de la terre sur les radeaux, et les éléphants se croient sur la rive.'],[P(9),'Les Alpes','Il a fallu une quinzaine de jours pour les traverser.'],
    [P(13,0,60),'Le col','On cherche encore par quel col Hannibal est passé !'],[P(16),'La plaine du Pô','Après la neige, les champs verts d’Italie.']],
  finishSay:'Bravo ! Tu as franchi les Alpes avec Hannibal et ses éléphants !',
  async decor(R){const{K,T,side,at,ctx}=R;R.len=6900;const O=props(R),G=(x,z)=>R.ground(x,z),Q=[];const tO=i=>R.tOf(C[i][0],C[i][1]);
    const ST=0xe6cfa0,RF=0xc0583a;
    /* Carthagène : remparts, temple, port et galères */
    {const a=tO(0)+.004;const[cx,cz]=side(a,-1,150);const pts=[[-110,-150],[70,-170],[78,170],[-110,160]].map(p=>[cx+p[0],cz+p[1]]);for(let i=0;i<4;i++){Q.push(...O.wall(pts[i],pts[(i+1)%4],11,4,ST));Q.push(...O.tower(pts[i][0],pts[i][1],7,20,ST,RF))}
      R.town(a,-1,{n:46,spread:190,style:'white',colors:[0xfff2da,0xf2dcb4,0xffffff]});
      const y=G(cx,cz)+1;Q.push(K.box(46,5,32,0xe8dcc0,cx,y,cz));for(let i=0;i<6;i++)for(const s of[-1,1])Q.push(K.cyl(1.3,1.5,14,10,0xfff6e2,cx-19+i*7.6,y+5,cz+s*13));Q.push(K.box(46,2.4,32,0xf2e4c4,cx,y+19,cz),K.prism(46,32,8,RF,cx,y+21.4,cz));
      const L2=[];for(let i=0;i<9;i++){const s=at(.004+i*.007);L2.push([s.x-s.dz*(150+(i%3)*34),s.z+s.dx*(150+(i%3)*34),i*.7,1.6,-.3])}O.scatter(O.trireme(0xf6ead0,0x5b2a86),L2)}
    /* la grande colonne : éléphants et soldats, du départ jusqu'en Italie */
    const ele=O.elephant(),man=O.man();
    O.march(ele,14,tO(0)+.01,tO(6),{off:-30,gap:R.len*(tO(6)-tO(0)-.01)/14,speed:7,scale:1.7});
    O.march(man,60,tO(0)+.01,tO(6),{off:30,gap:R.len*(tO(6)-tO(0)-.01)/60,speed:7,scale:1.7,bob:.4});
    O.march(ele,23,tO(8),tO(16),{off:30,gap:24,speed:6,scale:1.7});O.march(ele,14,tO(9),1,{off:31,gap:R.len*(1-tO(9))/14,speed:6,scale:1.7});
    O.march(man,90,tO(8),1,{off:-29,gap:R.len*(1-tO(8))/90,speed:6,scale:1.7,bob:.4});
    await ctx.step(.6);
    /* bords de mer, oliviers, pins, sapins */
    R.bank(0,tO(3),180,'tree',[0x8a9a5a,0x6f8a48,0x9aa868],[6,190]);R.bank(tO(2),tO(9),260,'tree',[0x4f8a3c,0x6aa04a],[8,220]);R.bank(tO(3),tO(5),130,'fir',null,[8,130]);R.bank(tO(8),tO(11),300,'fir',null,[8,200]);R.bank(tO(14),1,240,'tree',[0x5aa448,0x7dbb52,0x4f9240],[8,240]);R.bank(tO(14)-.02,tO(15),160,'fir',null,[8,160]);
    R.town(tO(6)-.02,-1,{n:26,spread:130,style:'mud'});R.town(tO(8)+.01,1,{n:22,spread:120,style:'mud'});R.town(tO(16),1,{n:46,spread:200,style:'euro'});R.town(tO(17)-.005,-1,{n:40,spread:190,style:'euro'});
    /* le Rhône : éléphants sur des radeaux couverts de terre et d'herbe */
    {const s=at(RHONE),raft=[];for(let i=0;i<7;i++)raft.push(K.part(new T.CylinderGeometry(.9,.9,13,8),0x8a5a30,[-5.4+i*1.8,0,0],[Math.PI/2,0,0]));raft.push(K.part(new T.BoxGeometry(12,.7,12.4),0x7a5230,[0,.9,0]),K.part(new T.BoxGeometry(11.4,.4,11.8),0x6fae4a,[0,1.4,0]));for(const g of ele){const h=g.clone();h.translate(0,.95,0);h.scale(1.7,1.7,1.7);raft.push(h)}for(const[x,z]of[[-4.6,-4.6],[4.6,-4.6],[4.4,4.6]]){for(const g of man){const h=g.clone();h.scale(1.5,1.5,1.5);h.translate(x,1.5,z);raft.push(h)}}
      const n=8,W=170;R.mov.push(K.movers(raft,n,(i,tt)=>{const u=((tt*.022+i/n)%1),k=u*W-W/2,lat=(((i*47)%4)-1.5)*36;return[s.x+s.dx*k-s.dz*lat,.4+Math.sin(tt*1.4+i)*.25,s.z+s.dz*k+s.dx*lat,Math.atan2(s.dx,s.dz),Math.sin(tt+i)*.03,Math.sin(tt*1.2+i*2)*.04,1]}))}
    /* rochers et cairn du col, feux de camp */
    {const L3=[];for(let i=0;i<120;i++){const u=tO(9)+(tO(15)-tO(9))*K.rnd(),sd=K.rnd()<.5?-1:1,[x,z]=side(u,sd,2+K.rnd()*60);L3.push([x,z,K.rnd()*6,1+K.rnd()*3.2])}const g=new T.DodecahedronGeometry(1.2,0);O.scatter([K.part(g,0x9a98a0,[0,.5,0],0,[1.2,.9,1]),K.part(new T.DodecahedronGeometry(1,0),0xf4f8ff,[0,1.05,0],0,[1.1,.5,.95])],L3,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}))}
    {const u=tO(13),s=at(u);for(const sd of[-1,1]){const[x,z]=side(u,sd,6),y=G(x,z);for(let k=0;k<6;k++)Q.push(K.part(new T.DodecahedronGeometry(5.4-k*.7,0),[0x8a8890,0xa09ea6][k%2],[x,y+2+k*5.2,z],[k,k*2,0]));Q.push(K.box(.5,16,.5,0x6a4a2a,x,y+32,z),K.part(new T.BoxGeometry(.3,5,9),0x5b2a86,[x,y+44,z+4.6]))}}
    /* campement dans la vallée */
    {const L4=[];for(let i=0;i<22;i++){const[x,z]=side(tO(9)+i*.0018,i%2?1:-1,10+K.rnd()*50);L4.push([x,z,K.rnd()*6,1.5+K.rnd()*.8])}O.scatter(O.tent(0xf2e4c4,0x5b2a86),L4)}
    /* aigles et mouettes */
    {const s=at(tO(12));R.mov.push(K.flock(s.x,s.y+50,s.z,110,7,{col:0x7a4a28,scale:4}));const[x,z]=side(tO(0)+.01,1,70);R.mov.push(K.flock(x,34,z,70,14,{scale:3,sound:'gull'}))}
    /* villageois au départ et à l'arrivée */
    {const crowd=[];for(let i=0;i<70;i++){const[x,z]=side(tO(17)-.01+K.rnd()*.012,i%2?1:-1,-4+K.rnd()*14);crowd.push([x,G(x,z),z])}R.crowds.push(K.crowd(crowd));}
    K.addMerged(Q)}});
