/* Course des Dragons — piste « Le Nil » : du lac Victoria jusqu'à la Méditerranée (aller simple, décor stylisé) */
import{makeRiver,ctrlT}from'./fleuve.js';
const C=[[0,3100,30,70],[-150,2700,32,64],[-100,2200,40,55],[50,1700,45,48],[0,1200,50,42],[150,800,50,38],[450,500,50,34],[500,100,55,30],[200,-100,55,22],[100,-500,60,21],
  [150,-1000,60,21],[100,-1500,60,12],[0,-2000,60,8],[-50,-2500,70,5],[0,-2900,90,2]];
const TC=ctrlT(C);const t=i=>TC[i];
const DES=t(5);/* au nord de Khartoum : désert */
const def=makeRiver({monture:'felouque',seed:3311,ctrl:C,
  lakes:[[0,3350,320,70],[170,-330,140,21],[120,-640,150,21],[140,-880,130,21]],
  atmos:{zen:[.3,.56,.88],hor:[1,.88,.7],low:[.94,.78,.56],fog:0xf2dcb0,sun:[.5,.8,.2],sunCol:0xfff0d0,hemi:0xfff0dc,hemiG:0x8a7458},
  mount:u=>u<t(1)?18:4,
  hill:u=>u<t(4)?10:u<t(12)?16:2,
  col:(c,h,x,z,u,s)=>{const d=Math.hypot(x-s.x,z-s.z)-s.w/2;if(h<s.y+1.4)c.setHex(0xd8c89a);
    else if(u<t(4))c.setHSL(.2,.45,.42+Math.sin(x*.01)*.04);
    else if(u<DES)c.setHSL(.13,.42,.55);
    else if(d<70||(u>t(12)&&d<260))c.setHSL(.24,.5,.36+Math.sin(x*.03)*.04);
    else c.setHSL(.1,.55,.66+Math.sin(x*.007+z*.005)*.04)},
  countries:[[[C[0][0],C[0][1]],'🇺🇬','Ouganda','Tu pars d’Ouganda !'],[[C[2][0],C[2][1]],'🇸🇸','Soudan du Sud','Tu entres au Soudan du Sud !'],
    [[C[4][0],C[4][1]],'🇸🇩','Soudan','Tu entres au Soudan !'],[[C[8][0]+40,C[8][1]+40],'🇪🇬','Égypte','Tu entres en Égypte !']],
  places:[[[C[0][0],C[0][1]-120],'Le lac Victoria','Le Nil commence dans ce lac immense.'],[[C[3][0],C[3][1]],'La savane','Regarde les girafes et les hippopotames !'],
    [[C[5][0],C[5][1]],'Khartoum','Ici, le Nil Blanc et le Nil Bleu se rejoignent.'],[[C[7][0],C[7][1]],'Méroé','Des pyramides au Soudan !'],
    [[C[8][0],C[8][1]-100],'Abou Simbel','Quatre statues géantes taillées dans la montagne.'],[[C[10][0],C[10][1]],'Le barrage d’Assouan','Un mur géant qui retient le lac Nasser.'],
    [[C[11][0],C[11][1]],'Louxor','Des temples avec des colonnes et des obélisques.'],[[C[13][0],C[13][1]],'Le Caire','La plus grande ville d’Afrique, près des pyramides.'],
    [[(C[13][0]+C[14][0])/2,(C[13][1]+C[14][1])/2+60],'Le delta du Nil','Le Nil fait plus de 6000 kilomètres !']],
  finishSay:'Bravo ! Tu as suivi le Nil, du lac Victoria jusqu’à la Méditerranée !',
  async decor(R){const{K,T,side,at,ctx}=R;const P=[];const tO=i=>R.tOf(C[i][0],C[i][1]);const G=(x,z)=>R.ground(x,z);const SD=0xe2c48a;
    const pyr=(x,z,s,col=SD,ry=.2)=>{const g=new T.ConeGeometry(s*.72,s,4);g.rotateY(Math.PI/4+ry);P.push(K.part(g,col,[x,G(x,z)+s/2-1,z]))};
    /* Ouganda : forêt verte et savane */
    R.bank(0,tO(3),360,'tree',[0x3f8a3a,0x5aa040,0x2f7a34]);R.bank(tO(2),DES,260,'acacia');
    R.town(tO(0)+.01,1,{n:30,spread:160,style:'mud'});
    /* girafes et hippopotames */
    {const gir=[K.part(new T.BoxGeometry(2.2,2,4),0xe8b84a,[0,4,0]),K.part(new T.BoxGeometry(.8,5,.8),0xe8b84a,[0,7,1.6],[-.35,0,0]),K.part(new T.BoxGeometry(1,1,2),0xd8a03a,[0,9.6,2.6])];for(const[x,z]of[[-.6,-1.6],[.6,-1.6],[-.6,1.6],[.6,1.6]])gir.push(K.part(new T.BoxGeometry(.5,3,.5),0xd8a03a,[x,1.5,z]));
      const gp=[];for(let i=0;i<10;i++){const u=tO(2)+(tO(4)-tO(2))*K.rnd(),sd=K.rnd()<.5?-1:1;const[x,z]=side(u,sd,40+K.rnd()*100);gp.push([x,G(x,z),z,K.rnd()*6.28])}
      R.mov.push(K.movers(gir,gp.length,(i,tt)=>{const g=gp[i],a=g[3]+Math.sin(tt*.1+i)*.6;return[g[0]+Math.sin(tt*.1+i)*8,g[1],g[2]+Math.cos(tt*.13+i)*8,a,0,0,1.4]}));
      const hip=[K.part(new T.SphereGeometry(2.4,10,8),0x7a6a78,[0,0,0],0,[1,.7,1.5]),K.part(new T.BoxGeometry(2.4,1.6,1.8),0x8a7a88,[0,.4,3.2])];
      const hp=[];for(let i=0;i<8;i++){const u=tO(2)+(tO(4)-tO(2))*(i+.5)/8,s=at(u);const[x,z]=side(u,i%2?1:-1,-s.w*.32);hp.push([x,s.y,z])}
      R.mov.push(K.movers(hip,hp.length,(i,tt)=>{const h=hp[i];return[h[0],h[1]-.6+Math.max(0,Math.sin(tt*.6+i*1.7))*1.2,h[2],i,0,0,1.1]}))}
    /* Khartoum : le Nil Bleu arrive */
    R.town(tO(5),1,{n:60,spread:220,style:'white'});R.town(tO(5),-1,{n:40,spread:180,style:'mud'});
    {const s=at(tO(5)),g=new T.PlaneGeometry(900,40);g.rotateX(-Math.PI/2);const m=K.part(g,0x2a6ab8,[s.x+470,s.y+.4,s.z+10],[0,.15,0]);P.push(m)}
    /* Méroé : petites pyramides pointues noires */
    for(let k=0;k<9;k++){const[x,z]=side(tO(7),-1,90+(k%3)*22);pyr(x+(k/3|0)*24-24,z,14+K.rnd()*4,0x7a4a3a)}
    /* Abou Simbel : quatre statues dans la falaise */
    {const u=tO(8)-.004,s=at(u),ry=Math.atan2(s.dx,s.dz)+Math.PI/2;const[x,z]=side(u,-1,30),y=G(x,z);P.push(K.part(new T.BoxGeometry(80,36,16),0xd8aa70,[x,y+18,z],[0,ry,0]));
      const ca=Math.cos(ry),sa=Math.sin(ry);for(let k=0;k<4;k++){const d=-27+k*18,bx=x+ca*d+sa*-10,bz=z-sa*d+ca*-10;P.push(K.part(new T.BoxGeometry(9,14,8),0xe2b880,[bx,y+7,bz],[0,ry,0]),K.part(new T.BoxGeometry(6,10,6),0xe2b880,[bx,y+19,bz],[0,ry,0]),K.part(new T.BoxGeometry(8,7,3),0x3a6ab0,[bx,y+21,bz+0],[0,ry,0]))}}
    /* barrage d'Assouan */
    {const u=tO(10),s=at(u),ry=Math.atan2(s.dx,s.dz);const L=(s.w+160)/2-24;for(const k of[-1,1]){const pose=(w,h,d,c,o,y)=>P.push(K.part(new T.BoxGeometry(w,h,d),c,[s.x-s.dz*k*o,s.y+y,s.z+s.dx*k*o],[0,ry,0]));pose(L,18,14,0xb8b0a0,24+L/2,2);pose(7,30,18,0xd8cfbc,26,8);pose(8.4,2,19.4,0xe0a040,26,23.5)}}
    /* palmiers et villages le long du fleuve en Égypte */
    R.bank(DES,1,700,'palm');R.town(tO(9),1,{n:30,spread:160,style:'mud'});R.town(tO(12),1,{n:40,spread:200,style:'mud'});
    /* Louxor : colonnes et obélisques */
    {const[x,z]=side(tO(11),1,110),y=G(x,z),St=0xe0c088;for(let i=0;i<5;i++)for(let j=0;j<3;j++)P.push(K.cyl(2.6,3,20,10,St,x+i*9-18,y,z+j*9-9),K.cyl(3.6,2.6,2,10,St,x+i*9-18,y+20,z+j*9-9));
      for(const d of[-34,34]){P.push(K.part(new T.CylinderGeometry(.9,2,28,4),0xd8b070,[x+d,y+14,z+20]),K.part(new T.ConeGeometry(1.3,3,4),0xffd24a,[x+d,y+29.5,z+20]))}
      P.push(K.box(22,22,8,St,x,y,z+26),K.box(22,22,8,St,x,y,z-26))}
    /* Le Caire et les pyramides de Gizeh */
    R.town(tO(13),1,{n:120,spread:300,style:'white',colors:[0xe8d8b8,0xd8c8a8,0xf2e6d0]});
    {const[x,z]=side(tO(13),-1,150);pyr(x,z,70);pyr(x+70,z+60,64);pyr(x+120,z+110,40);const[sx,sz]=side(tO(13),-1,80),sy=G(sx,sz);P.push(K.box(6,6,16,0xd8b878,sx,sy,sz),K.box(5,7,5,0xd8b878,sx,sy+4,sz+7))}
    {const[x,z]=side(tO(13)+.005,1,60),y=G(x,z);P.push(K.cyl(2.4,3,48,12,0xe8e0d0,x,y,z),K.part(new T.SphereGeometry(5,12,8),0xe8e0d0,[x,y+50,z],0,[1,.6,1]))}
    /* phare d'Alexandrie (stylisé) à l'embouchure */
    {const[x,z]=side(.985,-1,140),y=Math.max(0,G(x,z));P.push(K.box(18,26,18,0xf2ead8,x,y,z),K.box(12,18,12,0xf2ead8,x,y+26,z),K.cyl(4,5,12,8,0xf2ead8,x,y+44,z),K.part(new T.SphereGeometry(3,10,8),0xffd24a,[x,y+58,z]))}
    /* felouques sur le fleuve, oiseaux et caravane de chameaux */
    R.boats(t(3),1,22,R.sail(0xffffff,0x6a4a2a),{speed:.0012,scale:1.2});
    {const cam=[K.part(new T.BoxGeometry(2,2.2,4.4),0xc89858,[0,3.6,0]),K.part(new T.SphereGeometry(1.1,8,6),0xb88848,[0,5,0]),K.part(new T.BoxGeometry(.8,3,.8),0xc89858,[0,4.6,2.6],[.5,0,0]),K.part(new T.BoxGeometry(1,1,1.8),0xc89858,[0,6,3.4])];
      for(const[x,z]of[[-.6,-1.6],[.6,-1.6],[-.6,1.6],[.6,1.6]])cam.push(K.part(new T.BoxGeometry(.5,2.6,.5),0xb88848,[x,1.3,z]));
      const c0=side(tO(12),-1,180);R.mov.push(K.movers(cam,7,(i,tt)=>{const k=((tt*6+i*10)%400)-200,x=c0[0]+k*.2,z=c0[1]+k;return[x,G(x,z),z,0,0,0,1.3]}))}
    {const[x,z]=side(tO(13)+.02,1,90);R.mov.push(K.flock(x,40,z,80,16,{col:0xffffff,scale:3,sound:'gull'}))}
    K.addMerged(P)}});
def.monture='felouque';
export default def;
