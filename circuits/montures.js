/* Course des Dragons — montures : on monte un éléphant, ou on conduit un traîneau à chiens, au ras du sol.
   Un voyage choisit sa monture avec `monture:'elephant'` ou `monture:'traineau'` (voir voyage.js).
   Le dragon choisi reste le héros : il est assis dessus. */
const cache={};
export const MONTURES={
  elephant:{h:3.6,nom:'ton éléphant',le:'l’éléphant',ic:'🐘',cam:[7.4,15],vise:[17,2.2],quiz:[13,9,1.6],k:.56,poudre:0x6a5a3a,flotte:1.5},
  traineau:{h:3.6,nom:'ton traîneau',le:'le traîneau',ic:'🛷',cam:[5,12],vise:[18,-.4],quiz:[13,4,2],k:.6,poudre:0xffffff,flotte:.4}};
/* C : outils du jeu (THREE, part, merge, scene) ; css : couleur du dragon */
export function monture(kind,C,main,acc){const T=C.THREE,P=C.part,M=C.merge;
  const S=(r,a=16,b=12)=>new T.SphereGeometry(r,a,b),Cy=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n),B=(w,h,d)=>new T.BoxGeometry(w,h,d),Co=(r,h,n=8)=>new T.ConeGeometry(r,h,n);
  const mat=cache.mat||(cache.mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.85})),g=new T.Group(),w=new T.Group();g.rotation.order='YXZ';
  const once=(k,f)=>cache[k]||(cache[k]=M(f())),mesh=(geo,p,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);p.add(m);return m};
  if(kind==='elephant'){const G=0x9a97a4,D=0x85828f,L=0xb0acb8,K='e'+main+acc;
    /* corps, tête et tapis de selle aux couleurs du dragon */
    const c=mesh(cache[K]||(cache[K]=M([P(S(1.9),G,[0,3.6,-.2],0,[.98,.98,1.42]),P(S(1.45),G,[0,3.9,1.5],0,[1,1,1]),P(S(1.5),D,[0,3.5,-1.8],0,[1,1,.9]),
      P(S(2,18,10),main,[0,3.72,-.2],0,[1,.99,.72]),P(S(2.02,18,10),acc,[0,3.7,-.2],0,[1,.985,.6]),P(S(2.05,18,10),main,[0,3.7,-.2],0,[1,.985,.5]),
      ...[-1,1].flatMap(s=>[-1,-.35,.35,1].map(z=>P(S(.17,8,6),0xffd24a,[s*1.9,3.1-Math.abs(z)*.05,-.2+z*.9]))),P(Cy(1.05,1.25,.55,16),0xffd24a,[0,5.55,-.1]),P(Cy(1,1.05,.3,16),acc,[0,5.86,-.1])])),g);
    const head=new T.Group();head.position.set(0,4.7,2.5);g.add(head);
    mesh(cache['h'+K]||(cache['h'+K]=M([P(S(1.32),G,[0,.1,.35],0,[1,1.08,1]),P(S(.75),G,[0,.95,.2],0,[1.1,.7,.9]),P(S(.8,14,8),main,[0,1.02,.45],[.35,0,0],[1.05,.62,.95]),P(new T.OctahedronGeometry(.24),0xffd24a,[0,.95,1.28]),
      ...[-1,1].flatMap(s=>[P(S(.2,10,8),0xffffff,[s*.78,.32,1.28]),P(S(.13,10,8),0x1a1210,[s*.82,.32,1.42]),P(S(.05,6,5),0xffffff,[s*.84,.39,1.54]),P(Cy(.17,.21,.7,8),0xfff6e0,[s*.55,-.75,1.35],[.95,0,s*.12]),P(Co(.17,1.1,8),0xfff6e0,[s*.62,-1.02,2.1],[1.75,0,-s*.05])])])),head);
    const ear=once('ear',()=>[P(S(1,14,10),D,[1.05,-.15,0],[0,0,-.1],[1.05,1.25,.14]),P(S(.8,12,8),0xd8a8b0,[1.05,-.15,.06],[0,0,-.1],[1,1.18,.14])]);
    const ears=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*1.05,.35,.05);p.scale.x=s;p.scale.multiplyScalar(1.05);p.scale.x=s*1.05;mesh(ear,p);head.add(p);return p});
    /* trompe en quatre morceaux souples */
    const tr=[];let par=head;for(let i=0;i<4;i++){const a=.5-i*.09,b=a-.09,l=.92,p=new T.Group();p.position.set(0,i?-l*.9:-.35,i?0:1.45);par.add(p);mesh(once('tr'+i,()=>[P(Cy(a,b,l,12),G,[0,-l/2,0]),P(S(a,12,8),G,[0,0,0]),...(i===3?[P(S(b*1.15,10,8),L,[0,-l,0])]:[])]),p);tr.push(p);par=p}
    const leg=once('leg',()=>[P(Cy(.72,.58,1.5,12),G,[0,-.6,0]),P(Cy(.58,.66,1.3,12),D,[0,-1.95,0]),...[-1,0,1].map(k=>P(S(.17,8,6),0xf0e8dc,[k*.3,-2.42,.56-Math.abs(k)*.1],0,[1,.8,.6]))]);
    const legs=[[-1,1.35,0],[1,1.35,Math.PI],[-1,-1.55,Math.PI*1.35],[1,-1.55,Math.PI*.35]].map(([s,z,f])=>{const m=mesh(leg,g,s*.98,2.6,z);m.userData.f=f;return m});
    const tail=mesh(once('tail',()=>[P(Cy(.1,.06,1.7,6),D,[0,-.85,0]),P(S(.2,8,6),0x4a4652,[0,-1.75,0],0,[.8,1.5,.8])]),g,0,3.9,-3.05);
    /* radeau couvert de terre et d'herbe pour passer le fleuve */
    const raft=mesh(once('raft',()=>[...[0,1,2,3,4,5].map(i=>P(Cy(.62,.62,9.6,10),i%2?0x8a5a30:0x9c6a3a,[-3.1+i*1.24,-.75,0],[Math.PI/2,0,0])),P(B(7.4,.3,9),0x7a5230,[0,-.3,0]),P(B(7,.3,8.6),0x6fae4a,[0,-.1,0]),...[-1,1].map(z=>P(B(7.6,.3,.5),0xd8b27a,[0,-.1,z*4.2]))]),g);raft.visible=false;
    return{g,w,selle:[0,6.35,-.15],
      anim(o){const f=o.pas*.62,on=o.flotte?0:Math.min(1,o.v/6),e=o.t;legs.forEach(m=>m.rotation.x=Math.sin(f+m.userData.f)*.5*on);c.position.y=Math.abs(Math.sin(f))*.16*on;c.rotation.z=Math.sin(f)*.03*on;head.position.y=4.7+Math.sin(f*2)*.09*on+Math.sin(e*1.6)*.04;head.rotation.x=Math.sin(f*2+1)*.05*on;
        const flap=Math.sin(e*(o.turbo?9:2.6))*(o.turbo?.45:.22);ears.forEach((p,i)=>p.rotation.y=(i?-1:1)*(-.55+flap));const up=o.turbo?1:0;this.up=(this.up||0)+(up-(this.up||0))*.1;const u=this.up;tr.forEach((p,i)=>{p.rotation.x=(i?-.16-u*.62:-.12-u*.75)+Math.sin(e*2-i*.7)*.08;p.rotation.z=Math.sin(e*1.7-i*.6)*.09*(1-u)});tail.rotation.set(.25+Math.sin(f*2)*.12,0,Math.sin(e*3.1)*.35);raft.visible=!!o.flotte;return c.position.y}}}
  /* ---- traîneau à chiens ---- */
  const b=0xc89a5c,K='s'+main+acc;mesh(cache[K]||(cache[K]=M([...[-1,1].flatMap(s=>[P(B(.24,.18,7.4),b,[s*1.15,.12,0]),P(B(.24,.18,1.5),b,[s*1.15,.55,4.1],[-.7,0,0]),P(B(.16,2.3,.16),b,[s*1.05,1.35,-3.3],[-.22,0,0]),P(B(.12,.6,5),b,[s*1.2,1.15,.1])]),...[-2.6,-.9,.9,2.6].flatMap(z=>[P(B(2.4,.16,.24),b,[0,.62,z]),...[-1,1].map(s=>P(B(.14,.5,.18),b,[s*1.1,.36,z]))]),P(B(2.2,.16,6.4),0xd8b27a,[0,.76,.1]),P(B(2.4,.18,.18),b,[0,2.45,-3.55]),
    P(S(1.1,14,8),0xf4ede2,[0,.95,-.9],0,[1,.35,1.7]),P(S(1,14,8),main,[0,1.05,-1],0,[1,.34,1.45]),P(B(1.9,1,1.3),0x8a5a3a,[0,1.35,2.2]),P(B(1.95,.16,1.35),acc,[0,1.5,2.2]),P(Cy(.42,.42,2.1,10),0x4a7a9a,[0,2.15,2.2],[0,0,Math.PI/2]),P(Cy(.05,.05,4,6),0x7a5230,[1,3.6,-3.4]),P(B(.06,1.1,1.7),main,[1,5,-4.3]),P(B(.07,.3,1.7),0xffffff,[1,5,-4.3])])),g);
  const chien=(c,n)=>{const W=0xffffff;return[once('dc'+n,()=>[P(S(.72,12,9),c,[0,1.5,0],0,[.88,.9,1.7]),P(S(.6,12,8),W,[0,1.3,.35],0,[.86,.8,1.5]),P(S(.55,12,9),c,[0,2.15,1.35]),P(S(.42,10,8),W,[0,2.02,1.55],0,[1,.85,.95]),P(B(.34,.28,.6),W,[0,1.95,1.98]),P(S(.13,8,6),0x15151a,[0,2.05,2.3]),...[-1,1].flatMap(s=>[P(Co(.2,.55,4),c,[s*.3,2.78,1.3]),P(S(.09,8,6),0x3a8ad8,[s*.22,2.28,1.83])]),P(Cy(.13,.26,.8,8),c,[0,2.05,-1.25],[-.55,0,0]),P(S(.27,8,6),W,[0,2.4,-1.15]),P(new T.TorusGeometry(.56,.1,6,16),acc0,[0,1.65,.78],[.25,0,0])]),
    once('df'+n,()=>[-1,1].map(s=>P(B(.24,1.2,.28),s<0?W:c,[s*.38,-.55,0])))]};const acc0=0xe0342e;
  const inst=(geo,n)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.count=0;w.add(m);return m};const col=[[0x5a6070,0],[0x9a6a40,1]].map(([c,n])=>{const[a,l]=chien(c,n);return{a:inst(a,7),l:inst(l,14)}});const corde=inst(once('corde',()=>[P(B(.09,.09,1),0x5a3a22,[0,0,0])]),9);
  const o3=new T.Object3D(),q3=new T.Object3D();o3.rotation.order='YXZ';o3.add(q3);
  return{g,w,selle:[0,1.75,-1.1],
    /* place(d,k) : point du sol à d mètres devant ; n chiens */
    chiens(o,n,place){for(const c of col)c.a.count=c.l.count=0;corde.count=0;const on=Math.min(1,o.v/5),rg=Math.ceil(n/2);let pr=place(3.6,0);
      for(let r=0;r<rg;r++){const p=place(8+r*3.7,0),dx=p.x-pr.x,dy=p.y-pr.y,dz=p.z-pr.z,l=Math.hypot(dx,dy,dz)||1;o3.position.set((p.x+pr.x)/2,(p.y+pr.y)/2+1.1,(p.z+pr.z)/2);o3.rotation.set(-Math.asin(dy/l),Math.atan2(dx,dz),0);o3.scale.set(1,1,l);o3.updateMatrix();corde.setMatrixAt(corde.count++,o3.matrix);pr=p;
        for(let j=0;j<2;j++){const k=r*2+j;if(k>=n)break;const seul=k===n-1&&n%2,q=place(8+r*3.7,seul?0:j?1.45:-1.45),f=o.pas*.95+k*1.9,s=1.18*(o.neuf!=null&&k===n-1?Math.min(1,o.neuf*1.5+.05):1),c=col[(k+r)%2];
          o3.position.set(q.x,q.y+Math.abs(Math.sin(f))*.42*on,q.z);o3.rotation.set(-q.p+Math.sin(f)*.13*on,q.yaw,0);o3.scale.setScalar(s);o3.updateMatrix();c.a.setMatrixAt(c.a.count++,o3.matrix);
          for(const[z,a]of[[.75,Math.sin(f)],[-.8,Math.sin(f+2.4)]]){q3.position.set(0,1.15,z);q3.rotation.set(a*.75*on,0,0);q3.updateMatrix();q3.matrix.premultiply(o3.matrix);c.l.setMatrixAt(c.l.count++,q3.matrix)}}}
      for(const c of col)c.a.instanceMatrix.needsUpdate=c.l.instanceMatrix.needsUpdate=true;corde.instanceMatrix.needsUpdate=true},
    anim(o){return Math.sin(o.pas*.9)*.05}}}
