/* La petite carte des voyages : pays d'aujourd'hui, mers, trajet et position.
   Les données viennent de circuits/cartes/<id>.js, fabriquées par outils/cartes.cjs. */
const AVEC=['alexandre','troie','vasco','magellan','aero','orient','transsib','battuta','marco','hannibal','cigogne','concorde','cargo','nil','rhin','danube','tour80','amundsen'];
const COUL=['#f3e3b8','#d9e8b4','#f6d3b6','#cfe6c8','#efdcc9','#e6e0a8','#dcd8ee','#f2cfcf'],MER='#a6def6',PF='Fredoka,Andika,sans-serif';
export async function chargerCarte(id){if(!AVEC.includes(id))return null;try{return new Carte((await import('./cartes/'+id+'.js')).default)}catch(e){console.warn('carte',id,e);return null}}
const pt0=q=>q.o.iso==='IL'||q.o.iso==='PS';
class Carte{
  constructor(d){this.d=d;this.k=.5;/* pixels par unité : la fenêtre de 800 unités tient dans 400 pixels */
    this.pays=d.pays.map(([iso,nom,pts,ch,c])=>({iso,nom,pts,p:new Path2D(ch),c:iso?COUL[(+c||0)%8]:'#eef6fb',vu:0}));this.lacs=d.lacs.map(([nom,pts,ch])=>({nom,pts,p:new Path2D(ch)}));this.mers=d.mers.map(([nom,pts])=>({nom,pts}));
    this.rouge=d.rouge?new Path2D(d.rouge):null;this.cv=document.createElement('canvas');this.cv.width=this.cv.height=720;this.g=this.cv.getContext('2d');this.w=new Map();this.o=null;this.cur=null;this.tC=0}
  /* sC : avancée (0 à 1) de chaque point du trajet ; annonces : [[avancée, code du pays]] pour les fleuves-frontières */
  caler(sC,annonces){const f=i=>{const a=Math.min(sC.length-1,Math.floor(i)),b=Math.min(sC.length-1,a+1);return sC[a]+(sC[b]-sC[a])*(i-a)};this.t=this.d.t.map(q=>[f(q[0]),q[1],q[2]]);this.t[this.t.length-1][0]=1;
    /* trajet arrondi (un fleuve l'est déjà) */
    if(!this.d.riv)for(let n=0;n<3;n++){const o=[this.t[0]],m=(a,b,k)=>a.map((v,j)=>v+(b[j]-v)*k);for(let i=1;i<this.t.length;i++){const a=this.t[i-1],b=this.t[i];if(i>1)o.push(m(a,b,n?.25:.16));if(i<this.t.length-1)o.push(m(a,b,n?.75:.84))}o.push(this.t[this.t.length-1]);this.t=o}
    for(let i=1;i<this.t.length;i++)this.t[i][0]=Math.max(this.t[i][0],this.t[i-1][0]);this.ann=annonces;this.vus=[];for(const a of annonces){const p=this.pays.find(q=>q.iso===a[1]);if(p&&!p.vu){p.vu=1;this.vus.push(p)}}
    const z=this.d.zone;if(z&&z[3]-z[1]>50)for(const p of this.pays)if(p.iso==='IL'||p.iso==='PS')p.vu=1;
    for(let u=0;u<=1;u+=.0025){const p=this.sous(u);if(p&&!p.vu){p.vu=1;this.vus.push(p)}}
    this.ch=new Path2D();this.t.forEach((q,i)=>i?this.ch.lineTo(q[1],q[2]):this.ch.moveTo(q[1],q[2]));this.o=null}
  pos(u){const t=this.t;if(u<=0)return[t[0][1],t[0][2]];let a=0,b=t.length-1;while(b-a>1){const m=(a+b)>>1;t[m][0]<=u?a=m:b=m}const p=t[a],q=t[b],k=q[0]>p[0]?Math.min(1,Math.max(0,(u-p[0])/(q[0]-p[0]))):1;return[p[1]+(q[1]-p[1])*k,p[2]+(q[2]-p[2])*k]}
  sous(u){if(this.d.fl){let c=null;for(const a of this.ann)if(u>=a[0]-1e-4)c=a[1];return this.pays.find(p=>p.iso===c)||null}const[x,y]=this.pos(u);this.g.setTransform(1,0,0,1,0,0);for(const p of this.pays)if(p.nom&&this.g.isPointInPath(p.p,x,y,'evenodd'))return p;
    /* en mer, tout près de la côte du pays annoncé */let c=null;for(const a of this.ann)if(u>=a[0]-1e-4)c=a[1];const p=this.pays.find(q=>q.iso===c);if(p){this.g.lineWidth=150;if(this.g.isPointInStroke(p.p,x,y))return p}return null}
  fond(g,k,x0,y0,w,h){g.setTransform(1,0,0,1,0,0);g.fillStyle=MER;g.fillRect(0,0,w,h);g.setTransform(k,0,0,k,-x0*k,-y0*k);g.lineJoin='round';
    g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=9/k;for(const p of this.pays)g.stroke(p.p);
    for(const p of this.pays){g.fillStyle=p===this.cur?'#ffd93b':p.c;g.fill(p.p,'evenodd')}g.strokeStyle='#8f7bb0';g.lineWidth=1.6/k;for(const p of this.pays)if(p.iso&&p.iso!=='-')g.stroke(p.p);
    g.fillStyle=MER;g.strokeStyle='#5fb0d6';g.lineWidth=1/k;for(const l of this.lacs){g.fill(l.p,'evenodd');g.stroke(l.p)}
    if(this.cur){g.strokeStyle='#c46a00';g.lineWidth=3.4/k;g.stroke(this.cur.p)}
    }
  /* frontières disputées, par-dessus le trajet */
  disputes(g,k,x0,y0,e){g.setTransform(k,0,0,k,-x0*k,-y0*k);if(this.rouge){g.lineJoin=g.lineCap='round';g.lineCap='round';g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=5*e/k;g.stroke(this.rouge);g.strokeStyle='#e0001b';g.lineWidth=2.6*e/k;g.stroke(this.rouge)}}
  trajet(g,k,x0,y0,u,e){g.setTransform(k,0,0,k,-x0*k,-y0*k);g.lineJoin=g.lineCap='round';if(this.d.riv){g.strokeStyle='#3b9fd8';g.lineWidth=7*e/k;g.stroke(this.ch)}else{g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=6*e/k;g.stroke(this.ch);g.setLineDash([.1,8*e/k]);g.strokeStyle='#5b3f8c';g.lineWidth=4.4*e/k;g.stroke(this.ch);g.setLineDash([])}
    g.beginPath();const p=this.pos(u);g.moveTo(this.t[0][1],this.t[0][2]);for(const q of this.t){if(q[0]>=u)break;g.lineTo(q[1],q[2])}g.lineTo(...p);g.strokeStyle='#7b2ff7';g.lineWidth=5.4*e/k;g.stroke();g.setTransform(1,0,0,1,0,0);
    const n=this.t.length-1,[a,b]=[(this.t[n][1]-x0)*k,(this.t[n][2]-y0)*k],s=7*e;g.lineWidth=2.4*e;g.strokeStyle='#2b2350';g.beginPath();g.moveTo(a,b);g.lineTo(a,b-s*2.7);g.stroke();for(let i=0;i<6;i++){g.fillStyle=(i%3+(i/3|0))%2?'#2b2350':'#fff';g.fillRect(a+(i%3)*s*.8,b-s*2.7+(i/3|0)*s*.8,s*.8,s*.8)}}
  larg(g,f,t){const c=f+t;let w=this.w.get(c);if(!w){g.font=f;w=g.measureText(t).width;this.w.set(c,w)}return w}
  /* les noms : d'abord le pays où l'on est, puis ceux du voyage et les mers, puis les voisins, sans jamais se chevaucher */
  noms(g,k,x0,y0,w,h,fs,occ,tout){const L=[];const add=(o,pri,mer)=>{(o.pts.length?o.pts:[]).forEach(q=>{L.push({n:o.nom,x:(q[0]-x0)*k,y:(q[1]-y0)*k,r:q[2]*k,pri,mer,o})})};
    for(const p of this.pays)if(p.nom)add(p,p===this.cur?0:p.vu?1:3,0);for(const m of this.mers)add(m,2,1);for(const l of this.lacs)if(l.nom)add(l,2.5,1);
    L.sort((a,b)=>a.pri-b.pri||b.r-a.r);const z=this.d.zone,pr=occ.slice(),deja=new Set();g.setTransform(1,0,0,1,0,0);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
    if(z)pr.push([(z[0]-x0)*k-3,(z[1]-y0)*k-3,(z[2]-x0)*k+3,(z[3]-y0)*k+3]);/* on laisse voir la frontière entre Israël et la Palestine */
    for(const q of L){const cur=q.pri===0;if(deja.has(q.o)&&(cur||tout||q.mer))continue;const s=cur?fs*1.22:q.mer?fs*.94:fs,f=(q.mer?'italic 600 ':cur?'700 ':'600 ')+s.toFixed(1)+'px '+PF;
      let li=[q.n];if(q.n.length>11&&q.n.includes(' ')){const m=q.n.split(' ');let b=1,bd=99;for(let i=1;i<m.length;i++){const d=Math.abs(m.slice(0,i).join(' ').length-m.slice(i).join(' ').length);if(d<bd){bd=d;b=i}}li=[m.slice(0,b).join(' '),m.slice(b).join(' ')]}
      const W=Math.max(...li.map(t=>this.larg(g,f,t)))+4,H=s*1.05*li.length;if(q.pri===3&&q.r*3.4<W)continue;if(q.mer&&q.r*4.6<W)continue;
      let x=q.x,y=q.y;if(cur||q.pri===1&&!tout){if(x<-w*.35||x>w*1.35||y<-h*.35||y>h*1.35)continue}else if(x-W/2<2||x+W/2>w-2||y-H/2<2||y+H/2>h-2){if(x<0||x>w||y<0||y>h)continue}
      x=Math.max(W/2+5,Math.min(w-W/2-5,x));y=Math.max(H/2+5,Math.min(h-H/2-5,y));if(!cur&&Math.hypot(x-q.x,y-q.y)>(q.mer?s*.7:Math.max(q.r*1.1,s*1.4)))continue;
      const libre=(a,b)=>!pr.some(z=>a-W/2<z[2]&&a+W/2>z[0]&&b-H/2<z[3]&&b+H/2>z[1]);if(!libre(x,y)){let ok=0;const pt=q.o.iso;for(const[a,b]of pt==='IL'?[[-1,0],[-1,.7],[-1,-.7],[-1,1.4],[0,1.8]]:pt==='PS'?[[1,0],[1,.7],[1,1.4],[1,-.7]]:[[0,-1],[0,1],[1,0],[-1,0],[0,-1.8],[0,1.8]]){const X=x+a*(W*.5+fs*.75),Y=y+b*(H*.5+18);if((cur||q.pri===1)&&X-W/2>2&&X+W/2<w-2&&Y-H/2>2&&Y+H/2<h-2&&libre(X,Y)){x=X;y=Y;ok=1;break}}if(!ok)continue}
      {/* un trait relie le nom à son pays quand il est écrit à côté */const a=Math.max(x-W/2,Math.min(x+W/2,q.x)),b=Math.max(y-H/2,Math.min(y+H/2,q.y));if(pt0(q)&&Math.hypot(a-q.x,b-q.y)>fs*.3){g.beginPath();g.moveTo(a,b);g.lineTo(q.x,q.y);g.lineWidth=fs*.1;g.strokeStyle='#3a2f63';g.stroke()}}
      pr.push([x-W/2,y-H/2,x+W/2,y+H/2]);deja.add(q.o);g.font=f;g.lineWidth=s*.26;g.strokeStyle=q.mer?'rgba(214,243,255,.85)':'rgba(255,252,240,.95)';g.fillStyle=q.mer?'#1d6a9c':cur?'#a03c00':'#3a2f63';li.forEach((t,i)=>{const Y=y+(i-(li.length-1)/2)*s*1.05;g.strokeText(t,x,Y);g.fillText(t,x,Y)})}}
  point(g,x,y,r,c,moi){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();g.lineWidth=moi?r*.42:r*.3;g.strokeStyle=moi?'#fff':'#2b2350';g.stroke();if(moi){g.beginPath();g.arc(x,y,r*1.26,0,7);g.lineWidth=r*.16;g.strokeStyle='#2b2350';g.stroke()}}
  /* petite carte, centrée sur le joueur ; autres : [[avancée, couleur]] */
  mini(g,css,u,coul,autres,now){const S=400,k=this.k,e=S/Math.max(90,css);const[x,y]=this.pos(u);if(now-this.tC>400||!this.o){this.tC=now;const c=this.sous(u);if(c!==this.cur){this.cur=c;this.o=null}}
    const b=this.d.box,hw=S/2/k,lim=(v,a,z)=>z-a<2*hw?(a+z)/2:Math.max(a+hw,Math.min(z-hw,v)),cx=lim(x,b[0],b[2]),cy=lim(y,b[1],b[3]);
    if(!this.o||Math.abs(cx-this.o[0])>155||Math.abs(cy-this.o[1])>155){this.o=[cx,cy];this.fond(this.g,k,cx-720,cy-720,720,720)}
    g.setTransform(1,0,0,1,0,0);const dx=(cx-this.o[0])*k,dy=(cy-this.o[1])*k;g.drawImage(this.cv,160+dx,160+dy,S,S,0,0,S,S);const x0=cx-hw,y0=cy-hw;this.trajet(g,k,x0,y0,u,e*.62);this.disputes(g,k,x0,y0,e*.62);
    const P=q=>{const[a,c]=this.pos(q);return[(a-x0)*k,(c-y0)*k]},m=P(u),r=7.5*e;this.noms(g,k,x0,y0,S,S,12.5*e,[[m[0]-r*1.5,m[1]-r*1.5,m[0]+r*1.5,m[1]+r*1.5]],false);
    for(const[q,c]of autres){const p=P(q);this.point(g,p[0],p[1],4.6*e,c,false)}this.point(g,m[0],m[1],r,coul,true)}
  /* grande carte du voyage entier, pour la pause */
  grande(cv,maxW,maxH,u,coul){this.cur=this.sous(u);const X=this.t.map(q=>q[1]),Y=this.t.map(q=>q[2]),b=this.d.box,m=260;let x0=Math.min(...X)-m,x1=Math.max(...X)+m,y0=Math.min(...Y)-m,y1=Math.max(...Y)+m;
    const k0=Math.min(maxW/(x1-x0),maxH/(y1-y0)),gr=(a,z,L,n,o)=>{const f=(L/k0-(z-a))/2;if(f>0){a-=f;z+=f}return[Math.max(n,a),Math.min(o,z)]};[x0,x1]=gr(x0,x1,maxW,b[0],b[2]);[y0,y1]=gr(y0,y1,maxH,b[1],b[3]);
    const D=2,k=Math.min(maxW/(x1-x0),maxH/(y1-y0))*D,w=Math.round((x1-x0)*k),h=Math.round((y1-y0)*k);cv.width=w;cv.height=h;cv.style.width=w/D+'px';cv.style.height=h/D+'px';const g=cv.getContext('2d');this.fond(g,k,x0,y0,w,h);this.trajet(g,k,x0,y0,u,D*.85);this.disputes(g,k,x0,y0,D*.7);
    const p=this.pos(u),a=(p[0]-x0)*k,c=(p[1]-y0)*k,r=8*D;this.noms(g,k,x0,y0,w,h,13.5*D,[[a-r*1.5,c-r*1.5,a+r*1.5,c+r*1.5]],true);this.point(g,a,c,r,coul,true);this.o=null}
}
