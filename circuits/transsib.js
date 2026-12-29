/* Course des Dragons — grande ligne « Le Transsibérien » : de Moscou à Vladivostok (décor stylisé) */
import{makeVoyage,LAND as L,SEA as S}from'./voyage.js';
import{outils,trajet,bosse}from'./lignes.js';
const C=[[0,3500,5,L,L],[60,3060,5,L,L],[-50,2620,6,L,L],[60,2180,28,L,L],[-60,1760,46,L,L],[50,1320,16,L,L],[-50,880,10,L,L],[60,440,8,L,L],[-40,0,10,L,L],[50,-440,8,L,L],[-30,-860,4,S,-46],[50,-1300,4,S,-44],[-50,-1740,12,L,L],[50,-2180,26,L,L],[-50,-2620,8,L,L],[40,-3080,6,L,L],[0,-3560,4,-150,300]];
const{P,T}=trajet(C);const OFF=21;
export default makeVoyage({seed:9288,ctrl:C,w:70,valley:120,cross:[[T(1.7),170],[T(7),190],[T(14.3),210]],
  atmos:{zen:[.26,.48,.84],hor:[.98,.9,.86],low:[.74,.84,.94],fog:0xe4eaf2,sun:[.55,.38,-.4],sunCol:0xffe8d0,hemi:0xf0f4ff,hemiG:0x9aa6b8,fogN:190,fogF:1000},
  hill:u=>12,mount:u=>150*bosse(u,T(3),T(4),.05)+190*bosse(u,T(10),T(11.4),.05)+90*bosse(u,T(12.6),T(13.4),.05),snow:u=>u<T(2.2)?160:u<T(14.7)?-20:120,
  biome:u=>u<T(2.6)?'green':u<T(14.8)?'white':'green',
  zones:[[T(3.2),T(4.4),'snow'],[T(5.2),T(7.9),'night'],[T(12.4),T(13.2),'snow']],
  countries:[[P(0),'🇷🇺','Russie','Tu pars de Russie !']],
  places:[[P(0,0,-140),'Moscou','Il faut environ une semaine pour aller au bout de la ligne !'],[P(2,0,140),'La Volga','C’est le plus long fleuve d’Europe.'],[P(4,0,160),'L’Oural','Cette montagne sépare l’Europe de l’Asie.'],[P(5,0,-80),'La taïga','Une forêt si grande que le train y roule pendant des jours.'],[P(6,0,-60),'Une aurore boréale','Des lumières dansent dans le ciel, tout au nord.'],[P(8),'Novossibirsk','La plus grande ville de Sibérie.'],[P(10),'Le lac Baïkal','C’est le lac le plus profond du monde. L’hiver, il gèle !'],[P(14,0,60),'Le fleuve Amour','Le tigre de l’Amour vit dans ces forêts.'],[P(16,0,200),'Vladivostok','Terminus ! Plus de neuf mille kilomètres.']],
  finishSay:'Bravo ! Tu as traversé toute la Russie avec le Transsibérien !',
  partner:{ic:'🚂',txt:n=>`${Math.min(14,1+n)} wagon${n?'s':''}`,fin:n=>`Ton train arrive avec ${Math.min(14,1+n)} wagon${n?'s':''}`},
  async decor(R){const X=outils(R,C),{K,T,Q,P,B,S,Cy,Co,G,rnd,at,side,tO}=X;
    X.voie(OFF,{neige:true});X.train({off:OFF,c1:0x1f5a3c,c2:0x2f7a4a,b:0xf2c84a,chasse:true,neige:true});X.aurore(tO(5.3),tO(7.8));
    /* Moscou : Kremlin et cathédrale aux bulbes colorés */
    {const col=[0xf6e0c0,0xf2c8b0,0xffffff,0xe8d8c0];X.villes(.03,{n:56,spread:200,colors:col,h:[10,16]});X.gare(.014,1,OFF,{c:0xf2d890,toit:0x2f7a5a});const[x,z]=side(.03,-1,84),y=G(x,z)-1,M=0xc8583a;Q.push(K.box(38,9,38,0xf4ead8,x,y,z),K.box(28,10,28,M,x,y+9,z));X.bulbe(x,y+18,z,6,24,M,0xffd24a);const cc=[[0x2f8ad0,0xffffff],[0x3aa35a,0xf2d04a],[0xd8403a,0x3aa35a],[0xf2a02a,0x2f6fae],[0x8a4ac0,0xffd24a],[0x2fb0a0,0xffffff],[0xe85a8a,0xffd24a],[0x4a6ad0,0xf2d04a]];for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,r=i%2?17:14;X.bulbe(x+Math.cos(a)*r,y+9,z+Math.sin(a)*r,i%2?3.5:4.4,i%2?13:20,M,cc[i][0],cc[i][1])}
      const p0=side(.036,-1,62),p1=side(.07,-1,62);Q.push(...X.wall(p0,p1,12,4,0xb0402e));for(let k=0;k<4;k++){const f=k/3,a=p0[0]+(p1[0]-p0[0])*f,b=p0[1]+(p1[1]-p0[1])*f;Q.push(...X.tower(a,b,6,24,0xb0402e,0x2f7a4a),P(S(1.6,8,6),0xffd24a,[a,G(a,b)+38,b]))}X.foule(.004,.03,70,-14,8)}
    R.bank(.06,tO(2.4),300,'tree',[0xe2b83a,0xd89a34,0x9ab04a],[14,210]);
    /* isbas de bois et leurs fumées */
    const isba=[P(B(8,4.4,7),0x9a6238,[0,2.2,0]),P(K.prismGeo(9.4,9,4.4),0xf0f6fc,[0,4.4,0]),P(B(.3,1.8,1.6),0x3a8fd0,[4.05,2.6,-1.6]),P(B(.3,1.8,1.6),0x3a8fd0,[4.05,2.6,1.6]),P(B(1.7,1.9,.3),0x3a8fd0,[0,2.6,3.55]),P(B(1.2,3,1.2),0xb0583a,[2,8,0])];X.seme(isba,34,tO(1.1),tO(5.4),16,90,{s:[1.2,1.6]});X.seme(isba,20,tO(8.4),tO(9.6),16,90,{s:[1.2,1.6]});X.seme(isba,20,tO(12),tO(14),16,90,{s:[1.2,1.6]});
    {const[x,z]=side(tO(1.8),-1,120),y=G(x,z)-1;Q.push(K.box(16,16,16,0xffffff,x,y,z));X.bulbe(x,y+15,z,4.6,7,0xffffff,0x3a6ad0);for(const[a,b]of[[-6,-6],[6,-6],[-6,6],[6,6]])X.bulbe(x+a,y+15,z+b,2.4,4,0xffffff,0xffd24a)}
    await R.ctx.step(.6);
    X.tunnel(tO(3.9),tO(3.9)+.02,0xb4b0ae);X.sapins(560,tO(2.7),tO(5),14,210);X.sapins(620,tO(5),tO(9.4),14,190);X.sapins(300,tO(11.9),tO(14.6),14,200);
    X.seme(X.ours(),14,tO(4.6),tO(7),14,54,{s:[1.6,2.1]});X.seme(X.bete(0x8a6a4a,{L:2.6,H:1.9,W:1.1,cou:.9,tete:.5,q:0}).concat([-1,1].flatMap(s=>[K.beam([s*.3,4.2,1.5],[s*1.5,6,1.1],.1,.07,0xd8c4a0),K.beam([s*.9,5.1,1.3],[s*1.1,6.2,1.9],.08,.05,0xd8c4a0)])),44,tO(4.4),tO(8),14,80,{s:[1.4,1.9]});
    /* Novossibirsk : gare verte, théâtre à coupole */
    {const u=tO(8);X.villes(u,{n:60,spread:200,colors:[0xe8e0d0,0xf2d8b8,0xd8e0e8],h:[12,20]});X.gare(u,1,OFF,{c:0x7ac0a0,toit:0xf0f6fc});const[x,z]=side(u+.006,-1,96),y=G(x,z);Q.push(K.box(44,16,50,0xf4efe4,x,y-1,z),K.dome(20,.8,0xb8c4d0,x,y+15,z));for(let i=0;i<8;i++)Q.push(K.cyl(1.2,1.3,14,10,0xffffff,x+24,y-1,z-21+i*6))}
    /* lac Baïkal gelé : glace bleue, phoques, cabanes de pêche, patineurs */
    {const a=tO(9.72),b=tO(11.3);X.ruban(-470,860,-3.4,0x86c8e6,a,b);X.ruban(-52,20,-3.3,0xf2f8fc,a,b);const ck=[];for(let i=0;i<150;i++){const s=X.pt((a+rnd()*(b-a))*X.len),o=-50-rnd()*300,x=s.x-s.dz*o,z=s.z+s.dx*o;ck.push([x,z,rnd()*6,1+rnd()*2.4,s.y-3.2])}X.scatter([P(B(.35,.12,16),0x6fb4d4),P(B(.3,.12,8),0x6fb4d4,[2.4,0,2],[0,.8,0])],ck);
      const ph=[P(S(1,10,8),0x9aa6b4,[0,.8,0],0,[.9,.8,2]),P(S(.62,10,8),0x9aa6b4,[0,1.3,1.8]),P(S(.12,6,5),0x111111,[.26,1.45,2.3]),P(S(.12,6,5),0x111111,[-.26,1.45,2.3]),P(S(.14,6,5),0x111111,[0,1.25,2.42]),P(B(1.5,.12,.7),0x7f8c9c,[0,.5,-2]),P(B(2.6,.12,.6),0x7f8c9c,[0,.4,.7])];const sl=[];for(let i=0;i<40;i++){const s=X.pt((a+.01+rnd()*(b-a-.02))*X.len),o=-46-rnd()*60;sl.push([s.x-s.dz*o,s.y-3.2,s.z+s.dx*o,rnd()*6])}X.mv(ph,40,(i,t)=>{const q=sl[i];return[q[0],q[1]+Math.max(0,Math.sin(t*3+i*2))*.4,q[2],q[3]+Math.sin(t*.7+i)*.3,Math.sin(t*3+i*2)*.07,0,1.6]});
      const ca=[];for(let i=0;i<12;i++){const s=X.pt((a+.012+i*(b-a-.02)/12)*X.len),o=-80-(i%4)*22;ca.push([s.x-s.dz*o,s.z+s.dx*o,rnd()*6,1.5,s.y-3.3])}X.scatter([P(B(4,4,4),0xc8503a,[0,2,0]),P(K.prismGeo(4.8,4.8,2),0xf4f8ff,[0,4,0]),P(B(1.4,2.6,.2),0x5a3a20,[0,1.3,2.05])],ca);
      const cols=[0xc8323a,0x3a8fd0,0xf2b632];cols.forEach((c,j)=>X.mv(X.man(c),9,(i,t)=>{const s=X.pt((a+.02+(i*3+j)*(b-a-.04)/27)*X.len),w=t*.7+i*2+j,o=-58+Math.sin(w)*9,d=Math.cos(w)*13;return[s.x-s.dz*o+s.dx*d,s.y-3.2,s.z+s.dx*o+s.dz*d,Math.atan2(s.dx,s.dz)+w+1.57,0,-.22,1.6]}));
      R.bank(tO(9.6),tO(11.6),260,'fir',null,[14,190])}
    await R.ctx.step(.78);
    /* forêt de l'Amour : tigres ; steppe et yourtes */
    X.seme(X.yurt(0xf4ecd8,0x3a8fb0),16,tO(11.9),tO(12.8),18,100,{s:[1.4,1.8]});X.seme(X.horse(0x9a6a3c),24,tO(11.9),tO(12.9),14,90,{s:[1.5,1.8]});X.seme(X.bete(0xf08a2a,{L:3.2,H:1.3,W:1.3,cou:.1,tete:.7,ray:5}),9,tO(13.2),tO(14.9),10,34,{s:[1.7,2]});R.bank(tO(14.7),tO(15.7),240,'tree',[0x4f8a3c,0x6aa04a,0xd89a34],[14,200]);
    /* Vladivostok : port, pont à haubans, gare, phare */
    {X.villes(tO(15.6),{n:60,spread:200,colors:[0xffe6c8,0xe8f0f4,0xf2c8b0,0xd8e4d0],h:[10,17]});R.town(.99,-1,{n:60,spread:200,colors:[0xffe6c8,0xe8f0f4,0xf2c8b0],h:[10,17]});X.gare(.975,1,OFF,{c:0xf6ead8,toit:0x4a8a6a});const e=at(1),W=(d,o,y)=>[e.x+e.dx*d-e.dz*o,y,e.z+e.dz*d+e.dx*o];for(const d of[330,520]){for(const s of[-1,1]){const p=W(d,220+s*7,0);Q.push(K.box(4,96,4,0xf0f2f6,p[0],-4,p[2]))}for(let k=1;k<9;k++)for(const g of[-1,1])Q.push(K.beam(W(d,220,90-k*3),W(d+g*k*11,220,24),.3,.3,0xffffff))}Q.push(P(B(12,2,460),0x9aa4b0,W(425,220,23),[0,Math.atan2(e.dx,e.dz),0]));
      const p=W(300,-90,0);Q.push(K.cyl(3,4,26,12,0xffffff,p[0],Math.max(0,G(p[0],p[2]))-1,p[2]),K.cyl(3.6,3.6,3,12,0xc8323a,p[0],Math.max(0,G(p[0],p[2]))+24,p[2]));X.mv([X.hull(30,8,4.4,0x24425a),P(B(6,5,8),0xffffff,[0,5.4,-7]),P(Cy(1.2,1.2,5,10),0xd8a020,[0,10,-7])],5,(i,t)=>{const q=W(120+i*90,250+(i%2)*70,0);return[q[0]+Math.sin(t*.05+i)*20,.2+Math.sin(t+i)*.3,q[2],i*1.3,0,Math.sin(t*.9+i)*.03,1.6]});R.mov.push(K.flock(e.x-e.dz*140,32,e.z+e.dx*140,90,14,{scale:3,sound:'gull'}));X.bout(90,60,620,58,210,[0xffe6c8,0xe8f0f4,0xf2c8b0,0xd8e4d0],{h:[10,18]});X.foule(.955,.998,80,-14,6)}
    X.fin()}});
