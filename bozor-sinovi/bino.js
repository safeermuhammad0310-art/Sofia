// Marketfather: "qiyshiq multfilm" uslubidagi biznes binolari (three.js). window.Bino.show(el,{k,name,n,st,prev,color,grow,hurt})
// n = ta'mir darajasi (S.C.qv / S.C.rq). Bino hech qachon 2 qavatdan oshmaydi: keyin faqat maydon, dizayn va bezak qo'shiladi.
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const SOHA={
 ovqat:{n:'Kofexona',up:'#e9a63f',low:'#7b3f2c',aw:'#c8392c',sg:'#4a2417',door:'#3f7a6a'},
 onlayn:{n:'Onlayn do‘kon',up:'#7d9be0',low:'#2f416e',aw:'#3f62b8',sg:'#1f2e52',door:'#e0913a'},
 chakana:{n:'Supermarket',up:'#a3c86b',low:'#2f6e4c',aw:'#2f8a5c',sg:'#1c4a33',door:'#d8553a'},
 gozallik:{n:'Go‘zallik saloni',up:'#f0a3bd',low:'#86405f',aw:'#c2487a',sg:'#5a2340',door:'#f3dfc4'},
 talim:{n:'O‘quv markazi',up:'#f2cb63',low:'#34668f',aw:'#2f6fa8',sg:'#1d3f5e',door:'#b8452f'},
 tibbiyot:{n:'Klinika',up:'#d3ebe2',low:'#2a8f80',aw:'#22897a',sg:'#14564c',door:'#e9e2d2'},
 avto:{n:'Avtoservis',up:'#e26a48',low:'#484e59',aw:'#e0a62c',sg:'#23262d',door:'#c9ccd1',gar:1},
 qurilish:{n:'Qurilish mollari',up:'#dda34a',low:'#8d5c3b',aw:'#d6752a',sg:'#4a2f1a',door:'#3f6f8a'},
 xizmat:{n:'Reklama agentligi',up:'#b49be0',low:'#51417f',aw:'#7a5fb3',sg:'#33265c',door:'#efb23f'},
 turizm:{n:'Sayohat agentligi',up:'#77c6cf',low:'#22657a',aw:'#e8743a',sg:'#134553',door:'#f2d9a0'}};

/* ta'mirlar: 3-darajadan boshlab devor rangi ta'mir nomiga mos (city.js dagi PAL bilan bir tartibda) */
const TAMIR=[0,0,0,'#3f7d66','#a63a4c','#3b3b45','#6fb9dd','#1f8a72','#f3ead8','#7a4d99','#94603c'];
const tam=n=>n<3?0:TAMIR[n<=10?n:3+(n-3)%8];
/* tomdagi belgi: biznes nomiga qarab */
const BELGI=[[/robot/,'robot'],[/kofe/,'cup'],[/^non/,'non'],[/^choy/,'teapot'],[/restoran|yxona|yetkazib/,'cloche'],[/somsa/,'somsa'],[/pitsa/,'pizza'],[/osh markazi/,'osh'],[/tort|tashkilotchi/,'cake'],[/shashlik/,'six'],
[/kiyim/,'shirt'],[/kosmet|manik|kiprik|go.zallik/,'lip'],[/zargar/,'ring'],[/sport|fitnes/,'gym'],[/texnika/,'tv'],[/telefon/,'phone'],[/mebel/,'sofa'],[/qurilish/,'hat'],[/gul/,'flower'],[/kitob/,'books'],[/yinchoq|bog.cha|bolalar o/,'blocks'],[/dorixona/,'cross'],[/optika|ko.z/,'glasses'],
[/barber/,'pole'],[/yoga|massaj|sauna/,'flower'],[/tatu|interyer/,'pencil'],[/it kurs|onlayn kurs|buxgalter/,'laptop'],[/robot/,'robot'],[/haydov|shina|avtoservis/,'tire'],[/shaxmat/,'pawn'],[/tish/,'tooth'],[/veterinar/,'paw'],
[/ehtiyot/,'gear'],[/avto|taksi|detayl|mashina|ko.chish/,'car'],[/oyna|konditsioner/,'window'],[/elektrik/,'bulb'],[/santexnik|tozalash/,'drop'],[/ko.chmas|mehmon|uy ta/,'house'],[/quyosh/,'sun'],[/foto|video|kino/,'cam'],[/yuridik/,'scales'],[/oromgoh/,'palm'],[/kvest/,'key'],[/bouling/,'bowl'],[/umra/,'bag'],[/minimarket/,'basket']];
const SDEF={ovqat:'cloche',onlayn:'parcel',chakana:'basket',gozallik:'lip',talim:'books',tibbiyot:'cross',avto:'tire',qurilish:'hat',xizmat:'gear',turizm:'globe'};
const belgi=(k,nm)=>{const t=nm.toLowerCase().replace(/[‘’'`]/g,'.').replace(/\./g,"'");for(const[a,b]of BELGI)if(a.test(t))return b;return SDEF[k]||'basket'};

function makeBino(k,name,o0={}){
 const n=o0.n||0,L=o0.L??1,br=!!o0.br,hurt=!!o0.hurt&&!br,rv=o0.color,C={...(SOHA[k]||SOHA.ovqat)},S0=belgi(k,name),big=n>=3,V=THREE.Vector3,PI=Math.PI;let sd=11+k.length*37+k.charCodeAt(1);
 const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,U=(a,b)=>a+(b-a)*rn();
 const B={m:{p:[],c:[]},e:{p:[],c:[]}},cc={},kul=new THREE.Color('#8d867c'),col=h=>cc[h]||(cc[h]=new THREE.Color(h).lerp(kul,br?.42:hurt?.14:0));
 if(rv){const q=/^#b/.test(rv);Object.assign(C,q?{up:n%2?'#c94a3c':'#b8372b',low:big?'#463a38':'#4b2623',aw:'#2b2528',sg:'#24191a',door:'#d9b45a'}:{up:n%2?'#4a7cc4':'#2f62ad',low:big?'#3a404c':'#1f3357',aw:'#28303f',sg:'#151d2e',door:'#d9b45a'})}else if(big){C.up=tam(n);C.low='#e6d8bd'}
 const GAR=k==='avto'&&!/salon|qism|ijara|taksi/i.test(name);
 let bend=null; // joriy blokning egilishi
 const id=p=>p;let bf=id;
 const tri=(a,b,c,h,f=1,e=0)=>{const T=B[e?'e':'m'],q=col(h);for(const v of[a,b,c]){const w=bf(v);T.p.push(w.x,w.y,w.z);T.c.push(q.r*f,q.g*f,q.b*f)}};
 const quad=(a,b,c,d,h,f,e)=>{tri(a,b,c,h,f,e);tri(a,c,d,h,f,e)};
 const v3=(x,y,z)=>new V(x,y,z);
 // qirrasi kesilgan quti: qirralar ochroq — qo'lda bo'yalgandek
 function box(cx,cy,cz,w,h,d,c,o={}){const r=Math.min(o.r??.03,w*.35,h*.35,d*.35),f=o.f??U(.9,1.1),e=o.e||0,j=o.j??0,m=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(o.rx||0,o.ry||0,o.rz||0)).setPosition(cx,cy,cz),P={};
  for(const X of[-1,1])for(const Y of[-1,1])for(const Z of[-1,1]){const J=[U(-j,j),U(-j,j),U(-j,j)],t=Y>0?(o.t??1):1;for(let a=0;a<3;a++){const q=[X*w/2*t,Y*h/2,Z*d/2*t];[X,Y,Z].forEach((s,i)=>{if(i!==a)q[i]-=s*r});P[X+','+Y+','+Z+','+a]=v3(q[0]+J[0],q[1]+J[1],q[2]+J[2]).applyMatrix4(m)}}
  const g=(s,a)=>P[s.join()+','+a],n0=v3(0,0,0),ctr=v3(cx,cy,cz),face=(L,ff)=>{n0.copy(L[1]).sub(L[0]).cross(L[2].clone().sub(L[0]));const mid=L.reduce((s,q)=>s.add(q),v3(0,0,0)).divideScalar(L.length).sub(ctr);if(n0.dot(mid)<0)L.reverse();for(let i=1;i<L.length-1;i++)tri(L[0],L[i],L[i+1],c,ff,e)};
  for(let a=0;a<3;a++)for(const s of[-1,1]){const b=(a+1)%3,d2=(a+2)%3,L=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{const t=[0,0,0];t[a]=s;t[b]=x;t[d2]=y;return g(t,a)});if(a===1&&s<0&&!o.bot&&cy-h/2<.02)continue;face(L,f)}
  if(e)return;const hi=f*(o.hi??1.38);
  for(let a=0;a<3;a++){const b=(a+1)%3,d2=(a+2)%3;for(const x of[-1,1])for(const y of[-1,1]){const t0=[0,0,0],t1=[0,0,0];t0[a]=-1;t1[a]=1;t0[b]=t1[b]=x;t0[d2]=t1[d2]=y;face([g(t0,b),g(t1,b),g(t1,d2),g(t0,d2)],hi)}}
  for(const X of[-1,1])for(const Y of[-1,1])for(const Z of[-1,1])face([g([X,Y,Z],0),g([X,Y,Z],1),g([X,Y,Z],2)],hi)}
 function geo(G,m,c,o={}){const g=G.index?G.toNonIndexed():G,p=g.attributes.position,f=o.f??1,a=[];for(let i=0;i<p.count;i++)a.push(new V().fromBufferAttribute(p,i).applyMatrix4(m));for(let i=0;i<a.length;i+=3){let ff=f;if(o.edge){const n=a[i+1].clone().sub(a[i]).cross(a[i+2].clone().sub(a[i])).normalize(),q=Math.abs(n.dot(o.edge));if(q<.95&&q>.1)ff*=1.35}tri(a[i],a[i+1],a[i+2],c,ff*(o.v?U(1-o.v,1+o.v):1),o.e)}}
 const mt=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(v3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),typeof s==='number'?v3(s,s,s):v3(...s));
 function cyl(a,b,r0,r1,n,c,o={}){a=v3(...a);b=v3(...b);const d=b.clone().sub(a),q=new THREE.Quaternion().setFromUnitVectors(v3(0,1,0),d.clone().normalize());geo(new THREE.CylinderGeometry(r1,r0,d.length(),n,1),new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),q,v3(1,1,1)),c,o)}
 const ball=(x,y,z,r,c,o={})=>geo(new THREE.IcosahedronGeometry(r,o.d??1),mt(x,y,z,0,U(0,3),0,o.s||1),c,{f:o.f??1,e:o.e,v:o.e?0:.05});
 function ext(pts,dep,m,c,o={}){const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));if(o.hole)s.holes.push(new THREE.Path().absarc(0,0,o.hole,0,PI*2));const g=new THREE.ExtrudeGeometry(s,{depth:dep,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:1,curveSegments:10});geo(g,m,c,{...o,edge:v3(0,0,1).transformDirection(m)})}
 const WOOD='#75452a',DW='#4c2c1c',STONE='#b9afa2',CR='#f3e7cf',IR='#2b2e36',GL=br?'#59626c':'#ffc05a',GOLD='#e9b949';
 // ---- bitta bino bloki
 function block(ox,oz,hx,hz,H,fl,main){
  const top=fl>1?4.45:2.35;bf=p=>{const y=p.y,s=fl>1?(y>1.7?.93+.024*(y-1.7)**2:.93+.045*(1.7-y)**2):.95+.035*(y-1)**2,a=fl>1?.035*Math.sin(y*.9):.015*y;const x=p.x*s,z=p.z*s;return v3(ox+x*Math.cos(a)+z*Math.sin(a)+.05*Math.sin(y*1.1),y,oz-x*Math.sin(a)+z*Math.cos(a))};
  const wall=(y0,y1,c,n)=>{for(let i=0;i<n;i++){const a=y0+(y1-y0)*i/n,b=y0+(y1-y0)*(i+1)/n,q=[[-hx,hz],[hx,hz],[hx,-hz],[-hx,-hz]];for(let s=0;s<4;s++){const A=q[s],D=q[(s+1)%4],N=4;for(let u=0;u<N;u++){const L=(t,y)=>v3(A[0]+(D[0]-A[0])*t,y,A[1]+(D[1]-A[1])*t);quad(L(u/N,a),L((u+1)/N,a),L((u+1)/N,b),L(u/N,b),c,1)}}}};
  const W=(f,u,y,w,h,d,c,o={})=>{const d0=o.d0??-.05,m=(d+d0)/2,t=d-d0;f==='F'?box(u,y,hz+m,w,h,t,c,{r:.02,j:.008,...o,rz:o.a||0}):box(hx+m,y,-u,t,h,w,c,{r:.02,j:.008,...o,rx:o.a||0})};
  const at=(f,u,y,d)=>f==='F'?v3(u,y,hz+d):v3(hx+d,y,-u);
  box(0,.17,0,hx*2+.22,.36,hz*2+.22,C.low,{f:.72,r:.05,j:.015});wall(.3,fl>1?2.3:top,C[main||fl>1?'low':'up'],6);
  if(fl>1){box(0,2.42,0,hx*2+.2,.4,hz*2+.2,C.up,{f:.84,r:.05,j:.02});wall(2.6,top,C.up,7)}
  box(0,top+.05,0,hx*2+.26,.15,hz*2+.26,CR,{r:.03});box(0,top+.2,0,hx*2+.5,.19,hz*2+.5,CR,{r:.05,j:.015});if(n>1)box(0,top+.115,0,hx*2+.34,.05,hz*2+.34,GOLD,{r:.01});box(0,top+.32,0,hx*2+.36,.08,hz*2+.36,'#8a8f98',{r:.02});
  for(const f of'FS'){const hu=f==='F'?hx:hz;for(const s of[-1,1])for(const[a,b,n]of fl>1?[[.42,2.15,5],[2.72,top-.05,6]]:[[.42,top-.08,5]])for(let i=0;i<n;i++){if(rn()<.16)continue;const L=i%2?.4:.27;W(f,s*(hu+.02-L/2),a+(b-a)*(i+.5)/n,L,.25,.075+U(0,.02),STONE,{j:.018,r:.035,f:U(.85,1.12)})}}
  const taxta=(f,u,y,w)=>{for(const s of[-1,1])W(f,u,y+s*.12,w+.22,.13,.2,'#a07a50',{a:s*.38,d0:.1})};
  const win=(f,u,y,w,h,o={})=>{if(br)o={...o,off:1,fl:0};W(f,u,y,w,h,.02,o.off?'#35587c':GL,o.off?{hi:1}:{e:1,j:0});const t=.075;for(const s of[-1,1])W(f,u+s*w/2,y,t,h+t,.12,WOOD);W(f,u,y,.05,h,.09,WOOD);W(f,u,y+h*.17,w,.045,.08,WOOD);W(f,u,y+h/2+.05,w+.26,.13,.19,DW,{a:U(-.03,.03),j:.014});W(f,u,y-h/2-.06,w+.28,.1,.24,CR);
   for(const s of[-1,1])W(f,u+s*w*.38,y-h/2-.17,.09,.13,.14,CR);
   if(br&&rn()<.75||hurt&&o.t)taxta(f,u,y,w);
   if(o.sh)for(const s of[-1,1]){const x=u+s*(w/2+.17);W(f,x,y,.22,h+.04,.07,C.aw);for(let i=0;i<5;i++)W(f,x,y-h/2+.11+i*(h-.22)/4,.15,.07,.1,C.aw,{f:1.35})}
   if(o.fl){W(f,u,y-h/2+.08,w+.1,.17,.36,'#a9502f',{d0:.12});for(let i=0;i<9;i++){const q=at(f,u-w/2+w*i/8,y-h/2+.2+U(0,.07),U(.18,.33));ball(q.x,q.y,q.z,U(.075,.11),'#5c9a45',{d:0,f:U(.8,1.2)})}for(let i=0;i<6;i++){const q=at(f,u-w/2+w*(i+.5)/6,y-h/2+.3+U(0,.06),U(.2,.35));ball(q.x,q.y,q.z,.05,i%2?'#fff3e4':'#ee5a4a',{d:0})}}};
  const chip=(f,u,y,r,c)=>{const n=9,a0=rn()*6,p=[];for(let i=0;i<n;i++){const q=r*(i%2?U(.95,1.2):U(.55,.8));p.push([q*Math.cos(a0+2*PI*i/n),q*1.25*Math.sin(a0+2*PI*i/n)])}const q=at(f,u,y,-.02);ext(p,.02,mt(q.x,q.y,q.z,0,f==='F'?0:PI/2),c)};
  const brick=(f,L,c)=>L.forEach(([u,y])=>W(f,u,y,U(.23,.29),.125,U(.035,.06),c,{f:U(1.05,1.25),j:.012}));
  const lantern=(f,u,y)=>{const a=at(f,u,y+.24,0),b=at(f,u,y+.24,.24),q=at(f,u,y,.24);cyl(a.toArray(),b.toArray(),.022,.022,5,IR);cyl([q.x,y-.1,q.z],[q.x,y+.1,q.z],.06,.09,6,br?'#6a6a66':'#ffd27a',{e:!br});cyl([q.x,y+.1,q.z],[q.x,y+.24,q.z],.14,.03,6,IR);cyl([q.x,y-.14,q.z],[q.x,y-.1,q.z],.07,.07,6,IR)};
  // vitrina va eshik
  if(main){
   const du=-hx*.48;
   if(GAR){W('F',-.42,1.08,1.15,1.45,.03,C.door,{hi:1});for(let i=0;i<7;i++)W('F',-.42,.42+i*.215,1.13,.17,.07,C.door,{f:U(.92,1.05)});for(const s of[-1,1])W('F',-.42+s*.62,1.1,.1,1.55,.14,DW);W('F',-.42,1.88,1.36,.12,.18,DW);win('F',.66,1.25,.5,.7)}
   else{W('F',du,1.12,.6,1.45,.05,C.door);W('F',du,1.42,.4,.6,.07,GL,{e:1,j:0});W('F',du,1.42,.045,.6,.1,DW);W('F',du,1.42,.42,.045,.1,DW);W('F',du,.74,.4,.32,.09,C.door,{f:1.15});for(const s of[-1,1])W('F',du+s*.35,1.12,.09,1.52,.13,DW);const kq=at('F',du+.2,1.05,.11);ball(kq.x,kq.y,kq.z,.045,GOLD);W('F',du,.27,.95,.14,.42,STONE);W('F',du,.12,1.15,.2,.62,STONE);
    const u=hx*.36,w=hx*.92;W('F',u,1.25,w,1,.02,GL,{e:1,j:0});const gc=['#c8402f','#2f7d6b','#fff0d4','#e08a2c','#6a4b8a',C.aw];for(const y of[.76,1.24]){W('F',u,y,w,.045,.1,WOOD);let x=br?9:u-w/2+.07;while(x<u+w/2-.14){const q=U(.09,.15),h=U(.15,.28);W('F',x+q/2,y+.02+h/2,q,h,.085,gc[rn()*6|0],{d0:0,r:.015});x+=q+.04}}for(const s of[-1,1])W('F',u+s*w/2,1.25,.1,1.12,.15,DW);W('F',u,.7,w+.2,.13,.22,DW);W('F',u,1.25,.05,1,.12,DW);if(br){taxta('F',u-.05,1.3,w*.8);W('F',du,1.4,.42,.2,.13,'#f4ead4',{a:.12})}}
   const sn=9,p=[[0,2.24],[.35,2.1],[.66,1.92],[.68,1.79]];for(let i=0;i<sn;i++){const a=-hx*.93+i*hx*1.86/sn,b=a+hx*1.86/sn,c=i%2?C.aw:'#fbf1de',P=(u,q)=>v3(u,q[1]-.03*Math.sin(u*3+1),hz+q[0]);for(let j=0;j<3;j++)quad(P(a,p[j]),P(a,p[j+1]),P(b,p[j+1]),P(b,p[j]),c,1),quad(P(a,p[j]),P(b,p[j]),P(b,p[j+1]),P(a,p[j+1]),c,.6);tri(P(a,p[3]),v3((a+b)/2,1.71,hz+.68),P(b,p[3]),c,1)}
   win('S',.1,1.25,hz*.62,.85,{});lantern('S',-hz*.72,1.5);if(n<2){brick('S',[[hz*.6,1.85],[hz*.66,.65],[-.1,.52],[-hz*.62,.8]],C.low);chip('S',hz*.72,1.2,.13,CR)}
   if(fl>1){const bal=n>1;win('F',-hx*.49,3.55,.46,bal?.95:.8,{sh:1});win('F',hx*.49,3.55,.46,bal?.95:.8,{sh:1,fl:!bal,off:n<2&&L<2,t:1});win('S',.05,3.5,.74,.9,{fl:1});
    if(n<2||br){chip('F',.0,3.62,.16,CR);chip('S',-hz*.62,3.2,.2,CR);chip('F',.02,2.95,.1,CR);brick('F',[[0,4.2],[.16,4.05],[-hx*.7,2.8]],C.up);brick('S',[[-.75,4.1],[-.58,3.94],[.7,2.85]],C.up)}
    if(bal){W('F',0,2.75,hx*1.62,.12,.56,CR);const R=(u0,d0,u1,d1,m)=>{for(let i=0;i<=m;i++){const t=i/m,q=[u0+(u1-u0)*t,d0+(d1-d0)*t];cyl(at('F',q[0],2.8,q[1]).toArray(),at('F',q[0],3.16,q[1]).toArray(),.022,.022,5,GOLD)}cyl(at('F',u0,3.17,d0).toArray(),at('F',u1,3.17,d1).toArray(),.035,.035,6,GOLD)},w=hx*.78;R(-w,.5,w,.5,9);R(-w,0,-w,.5,2);R(w,0,w,.5,2);if(!br)for(let i=0;i<7;i++){const q=at('F',-w+.15+i*(w*2-.3)/6,2.92,.4);ball(q.x,q.y,q.z,U(.09,.13),'#5c9a45',{d:0,f:U(.85,1.2)});ball(q.x+.04,q.y+.1,q.z+.05,.05,i%2?'#fff3e4':'#ee5a4a',{d:0})}}
    if(n>=3)for(const s of[-1,1]){const u=s*(hx+.02);const A=at('F',u,.3,.28),Bq=at('F',u,2.2,.28);cyl(A.toArray(),Bq.toArray(),.13,.11,12,'#fbf4e4');box(A.x,.36,A.z,.36,.16,.36,GOLD,{r:.03});box(Bq.x,2.17,Bq.z,.34,.12,.34,GOLD,{r:.03})}}
   else if(L<1||br){chip('F',hx*.75,.75,.1,CR);chip('S',-hz*.2,2.0,.15,CR)}
   if(br||hurt)for(const[f,u,y]of fl>1?[['F',.05,4.1],['S',-.5,3.9],['S',.55,2.3]]:[['S',.6,1.9],['F',hx*.7,2.0]]){let x=u,z=y;for(let i=0;i<(br?6:4);i++){const a=-PI/2+(i%2?.6:-.55)+U(-.2,.2),l=U(.14,.22),nx=x+Math.cos(a)*l,nz=z+Math.sin(a)*l;W(f,(x+nx)/2,(z+nz)/2,l+.02,.03,.012,'#3a3029',{a:f==='F'?a:-a,d0:0,r:.004,j:0});x=nx;z=nz}}
   const sy=fl>1?2.45:2.5,sw=Math.min(hx*1.72,2.3);W('F',0,sy,sw,.5,.26,DW,{a:-.03,r:.04});W('F',0,sy,sw-.15,.37,.29,C.sg,{a:-.03});sign(at('F',0,sy,.315),sw-.22,.33);
   // suv quvuri
   const pu=hz*.9;let l=null;for(const y of fl>1?[.3,1.2,2.1,2.3,2.7,2.85,3.7,4.4]:[.3,1.2,2.25]){const q=at('S',pu,y,y>2.2&&y<2.8&&fl>1?.2:.12);if(l)cyl(l.toArray(),q.toArray(),.05,.05,7,'#9aa1a9');l=q}
  }else{if(fl>1)for(const u of[-hx*.48,hx*.48])win('F',u,3.5,.5,.9,{sh:1,fl:1});if(fl>1){W('F',0,2.42,hx*1.2,.1,.2,GOLD)}for(const u of hx>1.1?[-hx*.47,hx*.47]:[0]){W('F',u,1.2,.85,1.15,.02,GL,{e:1,j:0});for(const s of[-1,0,1])W('F',u+s*.43,1.2,.07,1.2,.12,WOOD);W('F',u,1.8,1.08,.13,.18,DW);W('F',u,.6,1.08,.12,.22,CR);W('F',u,1.42,.85,.045,.09,WOOD)}lantern('F',0,1.45);win('S',0,1.25,.7,.85)}
  // panjara
  const ry=top+.36,rh=.42,rx=hx+.1,rz=hz+.1,Q=[[-rx,rz],[rx,rz],[rx,-rz],[-rx,-rz]];for(let s=0;s<4;s++){const a=Q[s],b=Q[(s+1)%4],P=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t],rc=n>1?GOLD:IR;cyl(P(0,ry+rh),P(1,ry+rh),.032,.032,5,rc);const m=Math.round((s%2?rz:rx)*4);for(let i=0;i<m;i++)cyl(P(i/m,ry),P(i/m,ry+rh),i?.017:.04,i?.017:.04,5,IR)}
  return ry}
 // ---- yozuv
 const G=new THREE.Group();
 function sign(q,w,h){const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const x=c.getContext('2d');let f=c.height*.82;const F=()=>x.font=`900 ${f}px "Arial Black",Inter,Arial,sans-serif`;F();const t=(o0.nm||name).toUpperCase(),W1=q=>x.measureText(q).width;let T=[t];if(W1(t)>1150&&t.includes(' ')){const ws=t.split(' ');let best=1e9;for(let i=1;i<ws.length;i++){const p=[ws.slice(0,i).join(' '),ws.slice(i).join(' ')],m=Math.max(W1(p[0]),W1(p[1]));if(m<best)best=m,T=p}f=c.height*.5;F()}while(Math.max(...T.map(W1))>730)f-=2,F();x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';T.forEach((l,i)=>x.fillText(l,384,c.height*(T.length>1?.28+.49*i:.53)));const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,transparent:true,toneMapped:false})),p=bf(q),r=bf(q.clone().add(v3(.5,0,0))).sub(p);m.position.copy(p);m.rotation.set(0,-Math.atan2(r.z,r.x),-.03,'YXZ');G.add(m)}
 // mashina: oldi +x tomonda (ry bilan buriladi)
 function mashina(x,y,z,s,c,ry){const o1=bf;bf=p=>{const X=p.x*Math.cos(ry)+p.z*Math.sin(ry),Z=-p.x*Math.sin(ry)+p.z*Math.cos(ry);return o1(v3(x+X*s,y+p.y*s,z+Z*s))};
  box(0,.36,0,1.5,.34,.68,c,{r:.1});box(-.08,.66,0,.82,.34,.6,c,{r:.1,t:.86});box(-.08,.66,0,.6,.22,.615,'#bfe3f2',{r:.03,t:.9});box(-.08,.66,0,.78,.2,.5,'#9fd0e6',{r:.03,t:.95});for(const a of[-.46,.46])for(const b of[-.33,.33]){cyl([a,.2,b-.07],[a,.2,b+.07],.2,.2,12,'#2e3036');cyl([a,.2,b-.08],[a,.2,b+.08],.1,.1,8,'#d5dae0')}
  for(const b of[-.22,.22]){ball(.75,.4,b,.07,'#fff3c4',{e:1,d:0});ball(-.75,.4,b,.06,'#e8483a',{d:0})}bf=o1}
 // ---- tomdagi katta belgi
 function symbol(x,y,z,s){const o0=bf;bf=p=>v3(x+p.x*s*Math.cos(.55)+p.z*s*Math.sin(.55),y+p.y*s,z-p.x*s*Math.sin(.55)+p.z*s*Math.cos(.55));
  const legs=()=>{for(const a of[-.35,.35])cyl([a,0,0],[a,.3,0],.045,.045,6,IR);box(0,.32,0,1,.08,.4,DW,{r:.02})};legs();
  if(S0==='cup'){cyl([0,.36,0],[0,.42,0],.62,.66,16,'#f7ecd8');cyl([0,.42,0],[0,1.12,0],.34,.52,16,'#fff6e6',{v:.03});cyl([0,1.121,0],[0,1.13,0],.45,.45,16,'#5a2f1c');geo(new THREE.TorusGeometry(.2,.06,6,12),mt(.55,.8,0),'#fff6e6');box(0,.76,.44,.5,.2,.06,C.aw,{r:.02});if(!br)for(const[a,b]of[[-.12,1.27],[.08,1.4],[-.04,1.55]])ball(a,b,0,.075,'#ffffff')}
  else if(S0==='parcel'){box(-.12,.78,-.1,.95,.8,.75,'#c98f56',{r:.03});box(-.12,1.19,-.1,.2,.02,.77,'#f2dcb0');box(-.12,.78,.285,.2,.78,.02,'#f2dcb0');box(.38,.86,.42,.5,.95,.09,IR,{r:.04,rz:-.1});box(.38,.86,.475,.42,.82,.01,'#8fd0ff',{e:1,rz:-.1});box(.38,.7,.49,.26,.12,.02,'#ff8a3a',{r:.02,rz:-.1})}
  else if(S0==='basket'){box(0,.72,0,.95,.6,.6,'#e2553d',{t:1.15,r:.05});for(const a of[-.3,-.1,.1,.3])box(a,.72,.31,.07,.36,.06,'#fff0d4',{r:.01});geo(new THREE.TorusGeometry(.42,.045,5,14,PI),mt(0,1.02,0),'#fff0d4');ball(-.28,1.08,.08,.17,'#f0a02a');ball(.05,1.1,.12,.18,'#7fbf3a');ball(.33,1.07,.05,.16,'#e8483a');cyl([-.05,1,-.18],[-.12,1.5,-.2],.09,.05,7,'#e8c98a')}
  else if(S0==='lip'){cyl([-.12,.36,0],[-.12,.86,0],.27,.27,14,'#3a2130');cyl([-.12,.86,0],[-.12,1.06,0],.23,.23,14,GOLD);geo(new THREE.CylinderGeometry(.18,.18,.62,14),mt(-.12,1.32,0),'#e0365e');geo(new THREE.ConeGeometry(.18,.2,14),mt(-.12,1.73,0),'#ea4a70');cyl([.4,.36,.1],[.4,.72,.1],.16,.16,10,'#ffd1e0');cyl([.4,.72,.1],[.4,1.08,.1],.09,.06,10,'#2c1a24')}
  else if(S0==='books'){box(0,.48,0,1.1,.22,.7,'#c8402f',{ry:.1});box(.02,.7,0,1,.2,.66,'#3f7fb5',{ry:-.12});box(0,.9,0,.95,.18,.62,'#4f9a5c',{ry:.08});cyl([0,1,0],[0,1.2,0],.27,.25,8,IR);box(0,1.24,0,.85,.06,.85,IR,{ry:.7,r:.015});cyl([0,1.27,0],[.42,1.27,.12],.02,.02,4,GOLD);cyl([.42,1.27,.12],[.44,.98,.13],.02,.05,5,GOLD)}
  else if(S0==='cross'){const a=.2,b=.58;ext([[-a,-b],[a,-b],[a,-a],[b,-a],[b,a],[a,a],[a,b],[-a,b],[-a,a],[-b,a],[-b,-a],[-a,-a]],.24,mt(0,1.02,-.12),'#35b48c')}
  else if(S0==='tire'){geo(new THREE.TorusGeometry(.42,.19,8,20),mt(0,.98,0),'#2e3036',{v:.08});cyl([0,.98,-.1],[0,.98,.1],.28,.28,14,'#c9ced6');for(let i=0;i<5;i++){const t=i*PI*.4;ball(.17*Math.cos(t),.98+.17*Math.sin(t),.1,.045,'#6a707a',{d:0})}cyl([0,.98,.1],[0,.98,.15],.07,.07,8,C.aw)}
  else if(S0==='hat'){geo(new THREE.SphereGeometry(.55,14,6,0,PI*2,0,PI/2),mt(0,.55,0,0,0,0,[1,1,1.15]),'#ffc42e',{v:.03});cyl([0,.5,0],[0,.57,0],.72,.68,16,'#ffc42e',{f:.92});box(0,.85,0,.16,.62,1.1,'#ffd75e',{r:.06});box(-.62,.42,.45,.36,.16,.2,'#b4553a')}
  else if(S0==='horn'){const o=[],n=9;cyl([.1,.86,0],[-.62,.86,0],.17,.5,14,'#ffb52e',{v:.03});cyl([.1,.86,0],[.36,.86,0],.2,.2,12,'#fff3dc');cyl([-.62,.86,0],[-.67,.86,0],.54,.54,14,'#fff3dc');cyl([.18,.72,0],[.26,.36,0],.07,.07,7,IR);for(const a of[-.5,0,.5])box(-.95-.05*Math.cos(a),.86+Math.sin(a)*.62,0,.3,.07,.07,C.aw,{rz:-a,r:.02})}
  else if(S0==='cloche'){cyl([0,.36,0],[0,.44,0],.68,.7,18,'#f4ead6');geo(new THREE.SphereGeometry(.56,16,8,0,PI*2,0,PI/2),mt(0,.45,0),'#dfe4ea',{v:.03});ball(0,1.07,0,.09,GOLD);cyl([0,.44,0],[0,.5,0],.59,.59,18,GOLD)}
  else if(S0==='somsa'){ext([[-.6,-.45],[.6,-.45],[0,.62]],.34,mt(0,.87,-.17),'#e0983c');for(const[a,b]of[[-.15,.75],[.12,.7],[0,1.0],[-.02,.62],[.25,.55],[-.3,.58]])ball(a,b,.22,.035,'#fff0cf',{d:0})}
  else if(S0==='pizza'){ext([[-.55,.5],[0,-.62],[.55,.5]],.1,mt(0,1.02,-.05),'#ffd25e');cyl([-.6,1.56,0],[.6,1.56,0],.11,.11,8,'#c9813a');for(const[a,b]of[[-.2,1.3],[.2,1.2],[-.02,.85]])cyl([a,b,.05],[a,b,.12],.11,.11,9,'#d4402f')}
  else if(S0==='osh'){cyl([0,.36,0],[0,.62,0],.4,.72,18,'#2f6fb5');cyl([0,.6,0],[0,.66,0],.74,.74,18,'#f7f1e4');geo(new THREE.SphereGeometry(.62,14,6,0,PI*2,0,PI/2),mt(0,.62,0,0,0,0,[1,.72,1]),'#f0b544',{v:.12});for(let i=0;i<9;i++){const a=i*2.4;box(.4*Math.cos(a)*(i%3+1)/3,.98-(i%3)*.08,.4*Math.sin(a)*(i%3+1)/3,.17,.06,.06,i%3?'#e8762c':'#7a4428',{ry:a,r:.015})}}
  else if(S0==='non'){cyl([0,.98,-.13],[0,.98,.13],.6,.6,18,'#d99345',{edge:0});geo(new THREE.TorusGeometry(.5,.15,8,18),mt(0,.98,.08),'#e8ab5a',{v:.05});for(let i=0;i<7;i++){const a=i*.9;ball(.2*Math.cos(a),.98+.2*Math.sin(a),.15,.03,'#fff0cf',{d:0})}}
  else if(S0==='cake'){cyl([0,.36,0],[0,.76,0],.6,.6,16,'#fff1e0');cyl([0,.74,0],[0,.84,0],.63,.63,16,'#ee7f9d');cyl([0,.84,0],[0,1.16,0],.38,.38,14,'#fff1e0');cyl([0,1.14,0],[0,1.24,0],.41,.41,14,'#ee7f9d');for(const x of[-.18,0,.18]){cyl([x,1.24,0],[x,1.45,0],.03,.03,5,'#6fb6e8');ball(x,1.5,0,.05,'#ffc64a',{e:1,d:0})}}
  else if(S0==='six')for(const x of[-.32,.0,.32]){cyl([x*1.4,.36,0],[x,1.62,0],.025,.025,5,'#c9ced6');for(let i=0;i<4;i++){const t=.25+i*.19,q=x*1.4+(x-x*1.4)*t;box(q,.36+1.26*t,0,.24,.2,.24,i%2?'#a34a25':'#d98a4a',{r:.05,ry:x*3})}}
  else if(S0==='teapot'){geo(new THREE.SphereGeometry(.46,14,9),mt(0,.84,0,0,0,0,[1,.9,1]),'#2f6fb5',{v:.04});geo(new THREE.CylinderGeometry(.47,.47,.12,14),mt(0,.86,0),'#ffffff');cyl([.38,.75,0],[.8,1.14,0],.11,.05,8,'#2f6fb5');geo(new THREE.TorusGeometry(.24,.05,6,12),mt(-.52,.88,0),'#2f6fb5');cyl([0,1.22,0],[0,1.3,0],.2,.14,10,'#ffffff');ball(0,1.37,0,.08,GOLD)}
  else if(S0==='shirt'){ext([[-.36,-.55],[.36,-.55],[.36,.2],[.58,.05],[.74,.32],[.34,.6],[.14,.6],[0,.47],[-.14,.6],[-.34,.6],[-.74,.32],[-.58,.05],[-.36,.2]],.2,mt(0,.98,-.1),C.aw);box(0,.98,.15,.3,.3,.04,'#fff1d8',{r:.02})}
  else if(S0==='ring'){geo(new THREE.TorusGeometry(.42,.075,8,24),mt(0,.82,0),GOLD);geo(new THREE.CylinderGeometry(.27,.0,.3,8),mt(0,1.4,0),'#a8e4f5',{v:.12});geo(new THREE.CylinderGeometry(.16,.27,.13,8),mt(0,1.61,0),'#d8f6ff',{v:.12})}
  else if(S0==='gym'){cyl([-.75,.88,0],[.75,.88,0],.06,.06,8,'#c9ced6');for(const s of[-1,1]){cyl([s*.42,.88,0],[s*.56,.88,0],.46,.46,14,IR);cyl([s*.57,.88,0],[s*.68,.88,0],.34,.34,14,C.aw)}}
  else if(S0==='tv'){box(0,.98,0,1.35,.86,.14,IR,{r:.05});box(0,.98,.08,1.2,.7,.02,'#6fc3f2',{e:1});cyl([0,.36,0],[0,.6,0],.08,.08,6,IR);ext([[-.12,-.17],[.2,0],[-.12,.17]],.02,mt(0,.98,.1),'#ffffff')}
  else if(S0==='phone'){box(0,1,0,.72,1.24,.14,IR,{r:.08});box(0,1.02,.08,.6,1.0,.02,'#7fc8f5',{e:1});box(-.12,1.2,.1,.2,.2,.02,'#ff8a3a');box(.14,1.2,.1,.2,.2,.02,'#5cc26a');box(-.12,.92,.1,.2,.2,.02,'#ffd24a');box(.14,.92,.1,.2,.2,.02,'#ee5a7a')}
  else if(S0==='sofa'){box(0,.6,0,1.3,.32,.6,C.aw,{r:.1});box(0,.95,-.24,1.3,.56,.22,C.aw,{r:.1,f:1.05});for(const s of[-1,1])box(s*.66,.74,0,.22,.5,.64,C.aw,{r:.09,f:.92});for(const s of[-1,1])box(s*.28,.82,.05,.5,.13,.5,'#fff0d4',{r:.05})}
  else if(S0==='flower'){cyl([0,.36,0],[0,1.0,0],.05,.05,6,'#4f9a45');for(let i=0;i<7;i++){const a=i*PI*2/7;ball(.34*Math.cos(a),1.2+.34*Math.sin(a),0,.21,'#f27aa0',{s:[1,1,.55]})}ball(0,1.2,.08,.2,'#ffcf4a');ball(-.24,.66,0,.16,'#5fae4f',{s:[1.4,.5,.6]});ball(.24,.56,0,.16,'#5fae4f',{s:[1.4,.5,.6]})}
  else if(S0==='blocks'){box(-.3,.62,0,.5,.5,.5,'#e8483a',{r:.05});box(.3,.62,.02,.5,.5,.5,'#3f7fd0',{r:.05,ry:.15});box(.0,1.13,0,.5,.5,.5,'#ffc83a',{r:.05,ry:-.2});ball(.0,1.52,0,.15,'#5cb85a')}
  else if(S0==='glasses'){for(const s of[-1,1]){geo(new THREE.TorusGeometry(.33,.075,8,18),mt(s*.42,.95,0),IR);cyl([s*.42,.95,-.02],[s*.42,.95,.02],.31,.31,16,'#a9dcf2')}box(0,1.02,0,.2,.08,.1,IR)}
  else if(S0==='pole'){cyl([0,.36,0],[0,.5,0],.3,.24,12,GOLD);cyl([0,1.5,0],[0,1.62,0],.24,.28,12,GOLD);ball(0,1.72,0,.16,GOLD);for(let i=0;i<9;i++)cyl([0,.5+i*.111,0],[0,.612+i*.111,0],.2,.2,12,['#d8402f','#ffffff','#2f62ad'][i%3])}
  else if(S0==='pencil'){const a=[-.4,.45],b=[.35,1.35];cyl([...a,0],[...b,0],.17,.17,6,'#ffc23a');cyl([.35,1.35,0],[.46,1.48,0],.17,.17,6,'#ee7f9d');cyl([-.4,.45,0],[-.58,.24,0],.17,.03,6,'#f3dcb4');ball(.35,.55,.1,.15,'#e0365e');ball(.55,.75,-.05,.11,'#3f7fd0')}
  else if(S0==='laptop'){box(0,.42,.15,1.2,.08,.75,'#c9ced6',{r:.03});box(0,.85,-.24,1.2,.8,.07,IR,{r:.03,rx:-.2});box(0,.86,-.2,1.08,.68,.02,'#8fd0ff',{e:1,rx:-.2});box(0,.86,-.17,.5,.07,.02,'#ffffff',{rx:-.2});box(-.1,.72,-.14,.3,.07,.02,'#ffd24a',{rx:-.2})}
  else if(S0==='robot'){box(0,.62,0,.62,.5,.42,'#6fb1e0',{r:.07});box(0,1.16,0,.74,.5,.48,'#d6dde4',{r:.09});for(const s of[-1,1]){ball(s*.17,1.18,.25,.09,'#ffc64a',{e:1});cyl([s*.36,.78,0],[s*.56,.46,.08],.07,.07,6,IR)}cyl([0,1.4,0],[0,1.6,0],.03,.03,5,IR);ball(0,1.65,0,.08,'#e8483a')}
  else if(S0==='pawn'){cyl([0,.36,0],[0,.5,0],.46,.42,16,'#fff1d8');cyl([0,.5,0],[0,1.12,0],.34,.15,14,'#fff1d8');cyl([0,1.12,0],[0,1.2,0],.27,.27,14,GOLD);ball(0,1.42,0,.27,'#fff1d8',{d:2})}
  else if(S0==='tooth'){box(0,1.12,0,.92,.6,.5,'#ffffff',{r:.18});for(const s of[-1,1])box(s*.26,.66,0,.36,.6,.42,'#ffffff',{r:.13,rz:s*.12});box(.2,1.24,.26,.16,.16,.02,'#c9f0ff',{r:.03})}
  else if(S0==='paw'){ball(0,.78,0,.38,'#8a5a3a',{s:[1.1,.9,.5],d:2});for(const[a,b]of[[-.46,1.08],[-.17,1.32],[.17,1.32],[.46,1.08]])ball(a,b,0,.17,'#8a5a3a',{s:[.85,1.1,.6]})}
  else if(S0==='gear'){cyl([0,.98,-.12],[0,.98,.12],.44,.44,18,'#aab2bc');for(let i=0;i<8;i++){const a=i*PI/4;box(.5*Math.cos(a),.98+.5*Math.sin(a),0,.22,.2,.24,'#aab2bc',{rz:a,r:.03})}cyl([0,.98,.12],[0,.98,.15],.19,.19,12,C.aw)}
  else if(S0==='car'){mashina(0,.36,0,1,/taksi/i.test(name)?'#ffc62e':C.aw,0)}
  else if(S0==='window'){box(0,.98,0,.98,1.16,.16,'#ffffff',{r:.04});for(const s of[-1,1])box(s*.22,.98,.08,.37,.96,.03,'#8fd0f5',{e:1});box(.13,1.2,.11,.05,.3,.02,'#ffffff',{rz:-.5});box(0,.36,.06,1.12,.1,.3,'#ffffff')}
  else if(S0==='bulb'){ball(0,1.18,0,.42,'#ffd658',{e:1,d:2});cyl([0,.86,0],[0,.7,0],.24,.2,10,'#ffd658',{e:1});for(const y of[.66,.56,.46])cyl([0,y-.05,0],[0,y+.04,0],.21,.21,10,'#aab2bc')}
  else if(S0==='drop'){ball(0,.82,0,.42,'#4aa8e8',{d:2});cyl([0,1.0,0],[0,1.62,0],.385,.01,12,'#4aa8e8',{v:.04});ball(-.14,.92,.33,.09,'#dff4ff')}
  else if(S0==='house'){box(0,.7,0,.9,.66,.6,'#fff1d8',{r:.03});ext([[-.64,0],[.64,0],[0,.56]],.72,mt(0,1.03,-.36),'#d8503a');box(-.18,.58,.31,.22,.42,.04,WOOD);box(.2,.76,.31,.24,.24,.03,'#ffc85a',{e:1})}
  else if(S0==='sun'){box(0,.86,0,1.2,.06,.86,'#2f5a9a',{rx:.7,r:.02});for(const x of[-.3,0,.3])box(x,.88,.02,.03,.07,.84,'#dfe8f2',{rx:.7,r:.01});ball(.42,1.5,-.3,.23,'#ffca3a',{e:1,d:2})}
  else if(S0==='cam'){box(0,.82,0,1.1,.74,.42,IR,{r:.07});box(-.26,1.25,0,.34,.16,.3,IR,{r:.04});cyl([.06,.8,.2],[.06,.8,.42],.29,.27,16,'#59616e');cyl([.06,.8,.42],[.06,.8,.44],.2,.2,14,'#7fc8f5');ball(.42,1.08,.22,.06,'#ff5a4a',{e:1,d:0});box(0,.99,.215,1.08,.05,.01,C.aw)}
  else if(S0==='scales'){cyl([0,.36,0],[0,1.5,0],.06,.05,8,GOLD);cyl([0,.36,0],[0,.44,0],.34,.3,12,GOLD);cyl([-.6,1.4,0],[.6,1.4,0],.035,.035,6,GOLD);ball(0,1.55,0,.09,GOLD);for(const s of[-1,1]){cyl([s*.6,1.4,0],[s*.6,.98,0],.012,.012,4,GOLD);cyl([s*.6,.88,0],[s*.6,.98,0],.16,.3,12,'#f4d98a')}}
  else if(S0==='palm'){for(let i=0;i<5;i++)cyl([i*i*.012,.36+i*.2,0],[(i+1)**2*.012,.57+i*.2,0],.09,.075,7,'#a8743f',{f:i%2?1:.88});for(let i=0;i<7;i++){const a=i*PI*2/7;box(.3+.3*Math.cos(a),1.38,.3*Math.sin(a),.66,.05,.2,'#4fa04a',{ry:-a,rz:-.35,r:.02})}ball(.22,1.28,.12,.09,'#8a5a30');ball(.38,1.28,-.02,.09,'#8a5a30')}
  else if(S0==='key'){geo(new THREE.TorusGeometry(.27,.09,8,18),mt(-.42,.95,0),GOLD);cyl([-.14,.95,0],[.72,.95,0],.075,.075,8,GOLD);box(.62,.77,0,.13,.3,.1,GOLD);box(.38,.8,0,.13,.24,.1,GOLD)}
  else if(S0==='bowl'){ball(-.28,.78,0,.4,'#2f4fa0',{d:2});for(const[a,b]of[[-.34,.98],[-.18,.98],[-.26,.86]])ball(a,b,.33,.045,'#141c33',{d:0});cyl([.38,.36,0],[.38,.8,0],.13,.2,10,'#ffffff');cyl([.38,.8,0],[.38,1.18,0],.2,.09,10,'#ffffff');cyl([.38,1.14,0],[.38,1.22,0],.1,.1,10,'#e8483a');ball(.38,1.36,0,.15,'#ffffff')}
  else if(S0==='bag'){box(0,.86,0,.95,.86,.36,C.aw,{r:.08});for(const x of[-.28,.28])box(x,.86,.0,.1,.88,.38,'#fff0d4',{r:.02});box(0,1.42,0,.36,.07,.09,IR);for(const s of[-1,1])box(s*.15,1.35,0,.06,.16,.08,IR)}
  else if(S0==='globe'){ball(0,.95,0,.5,'#4aa3d8',{d:2});for(const[a,b,c,r]of[[.2,1.2,.36,.2],[-.22,.9,.42,.22],[.36,.78,.24,.16],[-.1,1.36,.16,.15],[.42,1.05,-.1,.15]])ball(a,b,c,r,'#79b852',{s:[1,1,.55]});geo(new THREE.TorusGeometry(.72,.025,4,28),mt(0,.95,0,PI/2.3,.25,0),'#fff3dc');cyl([-.15,1.3,.62],[.5,1.62,.62],.11,.11,8,'#ffffff');cyl([.5,1.62,.62],[.68,1.71,.62],.11,.03,8,'#ff8a4a');box(.2,1.47,.62,.24,.04,.95,'#ff8a4a',{rz:.46,r:.015});box(-.1,1.34,.62,.13,.035,.42,'#ff8a4a',{rz:.46,r:.01});box(-.16,1.45,.62,.13,.24,.035,'#ff8a4a',{rz:.3,r:.01})}
  bf=o0}
 // ---- yer: maydon har ta'mirda kengayadi
 const hx=n?[0,1.28,1.45,1.55,1.62][Math.min(4,n)]:L>1?1.2:br||L<1?.98:1.08,hz=n?n>2?1.3:1.2:.98,
  aw=n<2?0:n<3?1.25:1.4,ax=-hx-aw-.06,gx=n<5?0:1.05,x0=n<2?-hx-(n?.87:.7):ax-aw-gx*2-.55,x1=hx+(n<2?n?.87:.7:n<5?1:1.35),z0=-hz-.5,z1=n?[0,2.8,3.2,4.0,4.1,5.0,5.15][Math.min(6,n)]:2.45,EX=[x0,x1,z0,z1];
 {const lux=n>=3,ts=lux?['#e9dfca','#cdbd9d']:['#cfc3ae','#cfc3ae'],cw=lux?.98:.9;box((x0+x1)/2,-.24,(z0+z1)/2,x1-x0+.12,.3,z1-z0+.12,n>=4?'#8d6f3a':'#6d675f',{r:.05,bot:1});let z=z0,r=0;while(z<z1-.4){let h=Math.min(.78,z1-.32-z),x=x0,i=0;if(h<.3)break;while(x<x1-.05){let w=lux?cw:U(.75,1.05);if(x1-x-w<.45)w=x1-x;box(x+w/2,-.06+(lux?0:U(-.012,.016)),z+h/2,w-.03,.13,h-.03,ts[(i+r)%2],{r:.028,j:lux?.004:.014,f:U(.93,1.06),rx:lux?0:U(-.01,.01),rz:lux?0:U(-.01,.01),hi:1.12});x+=w;i++}z+=h;r++}let x=x0;while(x<x1-.05){let w=U(1,1.35);if(x1-x-w<.5)w=x1-x;box(x+w/2,-.09,z1-.15,w-.025,.24,.32,n>=4?'#e9c76a':'#e9dfcc',{r:.04,j:.012,hi:1.1});x+=w}}
 // ---- ko'cha buyumlari
 const LEAF=br?'#8a7a4a':'#5a9a4a';
 const pot=(x,z,s=1,g)=>{cyl([x,0,z],[x,.36*s,z],.16*s,.23*s,9,g?'#fbf4e4':'#c0623f');cyl([x,.33*s,z],[x,.42*s,z],.27*s,.27*s,9,g?GOLD:'#d57a52');for(let i=0;i<9;i++)ball(x+U(-.2,.2)*s,U(.5,1.05)*s,z+U(-.2,.2)*s,U(.14,.2)*s,LEAF,{d:0,f:U(.8,1.2)})};
 const bush=(x,z,w)=>{box(x,.13,z,w,.26,.42,'#fbf4e4',{r:.03});for(let i=0;i<w*7;i++)ball(x+U(-w/2+.12,w/2-.12),U(.32,.5),z+U(-.1,.1),U(.14,.19),LEAF,{d:0,f:U(.8,1.2)});if(!br)for(let i=0;i<w*4;i++)ball(x+U(-w/2+.1,w/2-.1),U(.5,.62),z+U(-.12,.16),.05,['#ee5a4a','#fff3e4','#ffcf4a'][i%3],{d:0})};
 const lamp=(x,z,s=1)=>{box(x,.12,z,.36,.24,.36,IR,{t:.8});cyl([x,.2,z],[x,2.9,z],.075,.05,8,IR);for(const y of[.5,2.3])cyl([x,y-.04,z],[x,y+.04,z],.1,.1,8,n>1?GOLD:'#555b66');cyl([x-s*.18,2.68,z],[x+s*.62,2.76,z],.035,.035,6,IR);cyl([x+s*.52,2.52,z],[x+s*.52,2.74,z],.02,.02,5,IR);cyl([x+s*.52,2.35,z],[x+s*.52,2.54,z],.24,.08,10,IR);ball(x+s*.52,2.33,z,.13,br?'#6a6a66':'#ffd98a',{e:!br})};
 const crate=(x,z,y,fr)=>{for(let i=0;i<3;i++){for(const s of[-1,1]){box(x,y+.06+i*.115,z+s*.21,.42,.09,.035,'#b67c45',{r:.01});box(x+s*.21,y+.06+i*.115,z,.035,.09,.42,'#b67c45',{r:.01})}}box(x,y+.15,z,.38,.2,.38,'#3a2416',{r:.01,hi:1});if(fr&&!br)for(let i=0;i<4;i++)for(let j=0;j<4;j++)ball(x-.14+i*.095,y+.31+U(0,.05),z-.14+j*.095,.065,fr,{d:0,f:U(.85,1.15)})};
 const soyabon=(x,y,z,s=1)=>{cyl([x,y,z],[x,y+.5*s,z],.04,.04,6,IR);cyl([x,y+.5*s,z],[x,y+.56*s,z],.34*s,.34*s,12,'#fbf1de');cyl([x,y+.5*s,z],[x,y+1.5*s,z],.025,.025,5,DW);for(let i=0;i<8;i++){const a=i*PI/4,b=a+PI/4,p=t=>v3(x+.72*s*Math.cos(t),y+1.22*s,z+.72*s*Math.sin(t)),t=v3(x,y+1.55*s,z),c=i%2?C.aw:'#fbf1de';tri(t,p(b),p(a),c,1);tri(t.clone().setY(y+1.52*s),p(a),p(b),c,.62)}for(const q of[-1,1]){cyl([x+q*.58*s,y,z+.1],[x+q*.58*s,y+.3*s,z+.1],.14*s,.17*s,9,C.aw)}};
 const favvora=(x,z)=>{cyl([x,0,z],[x,.26,z],.78,.82,18,'#fbf4e4');cyl([x,.2,z],[x,.262,z],.68,.68,18,br?'#8a8468':'#6cc4ea');geo(new THREE.TorusGeometry(.77,.05,5,20),mt(x,.27,z,PI/2),GOLD);cyl([x,.2,z],[x,.72,z],.13,.1,10,'#fbf4e4');cyl([x,.7,z],[x,.82,z],.12,.38,14,'#fbf4e4');cyl([x,.8,z],[x,.825,z],.34,.34,14,br?'#8a8468':'#6cc4ea');cyl([x,.8,z],[x,1.05,z],.07,.05,8,'#fbf4e4');ball(x,1.12,z,.1,GOLD);if(!br)for(let i=0;i<8;i++){const a=i*PI/4;for(let t=1;t<4;t++)ball(x+Math.cos(a)*(.34+t*.09),.84-t*t*.05,z+Math.sin(a)*(.34+t*.09),.035,'#d9f3ff',{d:0})}};
 const daraxt=(x,z,s=1)=>{cyl([x,0,z],[x+.04,1.1*s,z],.13*s,.08*s,8,'#7a5233');for(const[a,b,c,q]of[[0,1.6,0,.52],[.34,1.32,.14,.38],[-.34,1.36,.05,.4],[.05,1.3,-.32,.36],[.02,1.28,.34,.34]])ball(x+a*s,b*s,z+c*s,q*s,br?'#9a8448':'#5fa648',{f:U(.88,1.12)})};
 const haykal=(x,z)=>{box(x,.2,z,.72,.4,.72,'#fbf4e4',{r:.05});box(x,.46,z,.54,.14,.54,GOLD,{r:.03});cyl([x,.52,z],[x,.72,z],.2,.07,10,GOLD);cyl([x,.72,z],[x,.86,z],.06,.09,8,GOLD);cyl([x,.84,z],[x,1.28,z],.12,.33,14,GOLD,{v:.05});cyl([x,1.26,z],[x,1.31,z],.36,.36,14,GOLD);for(const s of[-1,1])geo(new THREE.TorusGeometry(.14,.035,6,10),mt(x+s*.35,1.1,z),GOLD);const p=[];for(let i=0;i<10;i++){const a=PI/2+i*PI/5,q=i%2?.12:.27;p.push([q*Math.cos(a),q*Math.sin(a)])}ext(p,.05,mt(x,1.62,z-.025),GOLD)};
 // ---- yig'ish
 if(n>1){const fl=n>2?2:1,ry=block(ax,-.1,aw,hz-.12,1,fl,0);bf=id;if(fl===1){soyabon(ax-.5,ry,.1,.8);soyabon(ax+.55,ry,.1,.8)}else for(const s of[-1,1]){bush(ax+s*aw*.5,hz*.55,aw*.7)}
  if(n>4){const gX=ax-aw-gx-.06,r2=block(gX,-.2,gx,hz-.3,1,1,0);bf=id;soyabon(gX,r2,.05,.85)}}
 const ry=block(0,0,hx,hz,1,n?2:1,1);const q=bf(v3(.05,ry,.1)),rB=bf;
 if(n>=4)for(const a of[-1,1])for(const b of[-1,1]){const p=bf(v3(a*(hx+.1),ry+.5,b*(hz+.1)));const o1=bf;bf=id;ball(p.x,p.y+.06,p.z,.11,GOLD);if(n>=7){cyl(p.toArray(),[p.x,p.y+.75,p.z],.025,.02,5,IR);tri(v3(p.x,p.y+.75,p.z),v3(p.x,p.y+.45,p.z),v3(p.x+.42,p.y+.6,p.z),C.aw,1);tri(v3(p.x,p.y+.75,p.z),v3(p.x+.42,p.y+.6,p.z),v3(p.x,p.y+.45,p.z),C.aw,.8)}bf=o1}
 if(n>=5)for(const s of[-1,1]){const p=rB(v3(s*hx*.72,ry,-hz*.55));bf=id;for(let i=0;i<8;i++)ball(p.x+U(-.35,.35),ry+U(.1,.3),p.z+U(-.15,.15),U(.14,.2),LEAF,{d:0,f:U(.8,1.2)});bf=rB}
 bf=id;symbol(q.x,q.y,q.z,n?1.15:.85);
 const zf=hz+.5,pz=zf+.12,dx=-hx*.48;
 if(br){for(const[x,z]of[[hx*.55,pz],[hx*.55+.34,pz+.12]])ball(x,.18,z,.22,'#2b2b2e',{s:[1,.95,1]});crate(-hx-.32,.75,0,null);for(let i=0;i<9;i++)box(U(x0+.3,x1-.3),.05,U(zf+.1,z1-.45),U(.1,.24),U(.07,.13),U(.1,.2),['#b8ada0','#a5563c'][i%2],{ry:U(0,3),r:.02})}
 else if(k==='ovqat'||S0==='basket'){crate(hx*.27,pz,0,'#e8543a');if(n||L>0)crate(hx*.27+.5,pz,0,'#f0a02a');if(L>1||n)crate(hx*.27+.5,pz,.36,'#86b840')}
 else if(GAR)for(let i=0;i<(n?4:3);i++)geo(new THREE.TorusGeometry(.2,.09,6,12),mt(.95,.09+i*.17,pz+.1,PI/2),'#33353b',{v:.08});
 else if(k==='qurilish'){for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)box(.4+j*.28+i*.14,.08+i*.15,pz+.1,.26,.14,.4,'#c0603f',{r:.02})}
 else if(k==='onlayn'){box(.45,.2,pz,.45,.4,.4,'#c98f56');box(.92,.15,pz+.08,.36,.3,.34,'#d8a468');if(L||n)box(.47,.52,pz,.32,.24,.3,'#d8a468',{ry:.3})}
 else if(k==='turizm'){box(.5,.34,pz,.42,.56,.22,'#e8743a',{r:.05});box(.88,.27,pz+.06,.34,.42,.2,'#f2c14e',{r:.05});for(const a of[.5,.88])box(a,a<.6?.66:.52,pz+.03,.16,.05,.04,IR)}
 else{box(.6,.3,pz,1,.07,.3,WOOD);box(.6,.55,pz-.16,1,.2,.05,WOOD);for(const s of[-.38,.38])box(.6+s,.14,pz,.07,.28,.28,IR)}
 if(n<1){if(L>0||br)pot(hx+.34,.8,.75);if(L>1&&!br)pot(-hx-.32,1.0,.7)}
 else if(n<2){lamp(x0+.35,z1-.55);pot(hx+.5,.55,.95);if(L>1)pot(-hx-.42,.9,.85)}
 else{lamp(x0+.32,z1-.5);pot(hx+.5,.4,.95,1);for(const s of[-1,1])pot(dx+s*.78-(s>0?.06:0),pz+.1,.72,1);bush(ax-aw*.3,hz+.35,aw*1.15);
  if(n<4)soyabon(ax-(n>2?aw*.75:.1),0,hz+1.2,.9);
  if(n>2)favvora(ax+aw*.55-(n>3?.2:0),hz+1.35);
  if(n>3){const zz=hz+1.25;soyabon(ax-aw*.78,0,zz,.95);if(n>4)soyabon(ax-aw-gx-.35,0,zz+.1,.95)}
  if(n>4){daraxt(x0+.65,hz+.55,1.05);daraxt(x1-.45,.0,.95);mashina(hx*.55,0,z1-.75,1.02,n>6?GOLD:rv?C.up:'#e8483a',0)}
  if(n>5)haykal(ax-aw*.35,z1-.62);
  if(n>5&&!br){const A=v3(x0+.32,2.75,z1-.5),E=rB(v3(-hx,2.7,hz+.3));for(let i=1;i<16;i++){const t=i/16,p=A.clone().lerp(E,t);p.y-=Math.sin(PI*t)*.75;ball(p.x,p.y,p.z,.055,['#ffd98a','#ff9a6a','#fff3d0'][i%3],{e:1,d:0})}}
  if(n>2&&!br)box(dx,.012,(zf+z1-.4)/2+.25,.8,.03,z1-zf-.9,C.aw,{r:.008,hi:1.1})}
 // ---- 2 ta mesh: mat va yorug'
 for(const[t,m]of[['m',new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,flatShading:true})],['e',new THREE.MeshBasicMaterial({vertexColors:true})]]){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(B[t].p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(B[t].c,3));g.computeVertexNormals();
  if(t==='m'){m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vP0;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP0=position;');s.fragmentShader='varying vec3 vP0;\nfloat h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}\nfloat n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat nz=n3(vP0*2.1)*.6+n3(vP0*5.3)*.3+n3(vP0*13.)*.1;diffuseColor.rgb*=mix(.9,1.2,smoothstep(.25,.75,nz))*mix(.86,1.,smoothstep(-.1,.9,vP0.y));')}}
  const q=new THREE.Mesh(g,m);q.castShadow=t==='m';q.receiveShadow=t==='m';G.add(q)}
 G.userData={ex:EX,lane:n<5?z1-.42:z1-1.42,hx,hz,zf,dx,top:n?6.6:4.15,n,tris:(B.m.p.length+B.e.p.length)/9};return G}

/* ================= SAHNA: bitta renderer, kerakli joyga ko'chib yuradi ================= */
const sahna=NOM=>{ // Bino = o'yinchi, Bino2 = raqib: har biri o'z sahnasida
let R,sc,cam,sun,room=null,key='',host=null,run=false,t0=0,last=0,az=0,off=0,drag=null,pop=1,shake=0,people=[],bits=[],fr=0,cur=null,grT=0;
const AZ=.6,EL=.3,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scoreOf=s=>s[0]*.6+s[1]*.08+s[2]*.4,lvl=s=>{const v=scoreOf(s);return v<44?0:v<56?1:v<68?2:v<82?3:4},bad=s=>scoreOf(s)<26||s[0]<2;
function init(){
 R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(22,1,1,120);
 sc.add(new THREE.HemisphereLight(0xdfeaff,0xd8b48c,1.45));sun=new THREE.DirectionalLight(0xffe2b8,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=4;sc.add(sun,sun.target);
 const rim=new THREE.DirectionalLight(0x9cc4ff,.9);rim.position.set(7,4,-3);sc.add(rim);
 const gs=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({opacity:.17}));gs.rotation.x=-Math.PI/2;gs.position.y=-.4;gs.receiveShadow=true;sc.add(gs);
 new ResizeObserver(()=>{if(host)fit()}).observe(document.body);
 const c=R.domElement;c.style.touchAction='pan-y';c.addEventListener('pointerdown',e=>{if(host&&host.dataset.drag){drag=[e.clientX,off];try{c.setPointerCapture(e.pointerId)}catch(x){}}});c.addEventListener('pointermove',e=>{if(drag)off=Math.max(-.4,Math.min(.8,drag[1]-(e.clientX-drag[0])*.008))});for(const q of['pointerup','pointercancel'])c.addEventListener(q,()=>{drag=null})}
const drop=g=>g&&g.traverse(o=>{if(o.isMesh&&!o.userData.keep){o.geometry.dispose();const m=o.material;m.map&&m.map.dispose();m.dispose()}});
/* odamlar: city.js dagi qahramonlar, ko'chada yuradi */
function crowd(cnt){for(const p of people)sc.remove(p);people=[];const mk=window.City&&City.person;if(!mk||!room)return;const u=room.userData,[x0,x1]=u.ex;
 for(let i=0;i<cnt;i++){const p=mk(i*3+1,'stand');p.scale.setScalar(1.02);const w=i%3!==2,z=u.lane+(i%2?.13:-.13);p.userData.q=w?{x:x0+.5+(x1-x0-1)*((i*.37+.2)%1),d:i%2?1:-1,z,v:.42+.07*(i%4),a:x0+.45,b:x1-.45}:{x:u.dx,z:u.zf+.3+.3*i%.4,door:1,v:.4,z1:u.lane-.3,d:1,t:i*1.1};p.position.set(p.userData.q.x,0,z);sc.add(p);people.push(p)}}
function walk(dt,t){for(const p of people){const u=p.userData,q=u.q;let h,mv=true;
  if(q.door){if(q.w>0){q.w-=dt;mv=false;h=0}else{q.z+=q.v*dt*q.d;h=q.d>0?0:Math.PI;if(q.d>0&&q.z>q.z1){q.d=-1;q.w=1.5+q.t%1.3}else if(q.d<0&&q.z<room.userData.zf+.3){q.d=1;q.w=1.2}}p.position.set(q.x,0,q.z)}
  else{q.x+=q.v*dt*q.d;if(q.x>q.b)q.d=-1;if(q.x<q.a)q.d=1;h=q.d>0?Math.PI/2:-Math.PI/2;p.position.set(q.x,0,q.z)}
  let dh=h-p.rotation.y;dh=Math.atan2(Math.sin(dh),Math.cos(dh));p.rotation.y+=dh*Math.min(1,dt*6);
  u.c=(u.c||u.ph)+(mv?dt*6.2:0);const s=mv?Math.sin(u.c):0;u.legs[0][0].rotation.x=s*.45;u.legs[1][0].rotation.x=-s*.45;u.legs[0][1].rotation.x=Math.max(0,s)*.55;u.legs[1][1].rotation.x=Math.max(0,-s)*.55;u.arms[0].rotation.x=-s*.35;u.arms[1].rotation.x=s*.35;u.head.rotation.y=mv?0:Math.sin(t*.8+u.ph)*.5}}
function sochil(up){const e=room.userData.ex,C=up?['#ffd233','#d8452c','#4f73c4','#2f8a5c','#fff3dc']:['#cfc3b2','#b8ab98'];for(let i=0;i<(up?46:20);i++){const m=new THREE.Mesh(up?new THREE.PlaneGeometry(.15,.1):new THREE.IcosahedronGeometry(.2,0),new THREE.MeshBasicMaterial({color:C[i%C.length],side:2,transparent:true}));m.position.set(e[0]+(e[1]-e[0])*Math.random(),up?room.userData.top*(.55+Math.random()*.4):.2,up?e[3]*Math.random():room.userData.zf+Math.random()*.6);m.userData={v:[(Math.random()-.5)*2.4,up?1.5+Math.random()*2.5:.6+Math.random(),Math.random()*1.6],t:0,l:up?2.4:1.2,up};sc.add(m);bits.push(m)}}
function build(c){if(room){sc.remove(room);drop(room)}room=makeBino(c.k,c.name,c);sc.add(room);const e=room.userData.ex,cx=(e[0]+e[1])/2,cz=(e[2]+e[3])/2,h=Math.max(6,(e[1]-e[0])*.75);sun.position.set(cx-4,10,cz+7.5);sun.target.position.set(cx,1,cz);Object.assign(sun.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:1,far:34});sun.shadow.camera.updateProjectionMatrix();crowd(c.br?0:c.ppl);R.shadowMap.needsUpdate=true;fr=0}
const _v=new THREE.Vector3();
function fit(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h||!room)return;const pr=Math.min(host.classList.contains('lay')?2:2.5,devicePixelRatio||1);if(R.getPixelRatio()!==pr)R.setPixelRatio(pr);const s=R.getSize(new THREE.Vector2());if(s.x!==w||s.y!==h)R.setSize(w,h,false);
 const u=room.userData,e=u.ex,cx=(e[0]+e[1])/2,cz=(e[2]+e[3])/2,P=[];for(const x of[e[0],e[1]])for(const z of[e[2],e[3]])P.push([x,-.4,z]);for(const x of[-u.hx-.5,u.hx+.5])for(const z of[-u.hz-.4,u.hz+.4])P.push([x,u.top-1.5,z]);P.push([.05,u.top,.1]);if(u.n>2)P.push([e[0]+.8,4.6,0]);
 cam.aspect=w/h;let lo=6,hi=90,b;const M=d=>{cam.position.set(cx+Math.sin(az)*d*Math.cos(EL),2+d*Math.sin(EL),cz+Math.cos(az)*d*Math.cos(EL));cam.lookAt(cx,2,cz);cam.updateProjectionMatrix();cam.updateMatrixWorld();b=[9,-9,9,-9];for(const p of P){_v.set(...p).project(cam);b=[Math.min(b[0],_v.x),Math.max(b[1],_v.x),Math.min(b[2],_v.y),Math.max(b[3],_v.y)]}return b[1]-b[0]>1.93||b[3]-b[2]>1.88};
 for(let i=0;i<13;i++){const m=(lo+hi)/2;M(m)?lo=m:hi=m}M(hi);const E=cam.projectionMatrix.elements;E[8]+=(b[0]+b[1])/2;E[9]+=(b[2]+b[3])/2;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
function draw(){R.render(sc,cam)}
function loop(now){if(!host||!R.domElement.isConnected){run=false;return}run=true;requestAnimationFrame(loop);const slow=host.dataset.slow&&!bits.length&&pop>=1;if(now-last<(slow?110:30)||document.hidden)return;const dt=Math.min(.12,(now-last)/1000);last=now;const t=now/1000;
 az=AZ+Math.sin(t*.35)*(reduce?0:host.dataset.drag?.12:.05)+off;if(!host.dataset.drag)off=0;walk(dt,t);
 if(pop<1){pop=Math.min(1,pop+dt*.95);const p=pop>=1?1:1-Math.exp(-6*pop)*Math.cos(10*pop);room.scale.set(1+.07*(1-p),Math.max(.05,p),1+.07*(1-p));R.shadowMap.needsUpdate=true}
 if(shake>0){shake=Math.max(0,shake-dt);room.position.x=Math.sin(t*55)*.08*shake}
 for(let i=bits.length-1;i>=0;i--){const m=bits[i],d=m.userData;d.t+=dt;const k=d.t/d.l;if(k>=1){sc.remove(m);m.geometry.dispose();m.material.dispose();bits.splice(i,1);continue}if(d.up)d.v[1]-=3.4*dt;m.position.x+=d.v[0]*dt;m.position.y+=d.v[1]*dt;m.position.z+=d.v[2]*dt;m.rotation.x+=dt*5;m.rotation.y+=dt*4;m.material.opacity=1-k*k;if(!d.up)m.scale.setScalar(1+k*1.6)}
 if(++fr%(people.length?2:9)===0)R.shadowMap.needsUpdate=true;fit();draw()}
window[NOM]={
 show(el,o){try{if(!R)init();clearTimeout(grT);const st=o.st||[50,60,50],br=!o.n?bad(st):false,L=lvl(st),c={k:o.k,name:o.name,nm:o.nm,n:o.n||0,L:o.n?2:Math.min(2,L),br,hurt:!!o.hurt||!!o.n&&bad(st),color:o.color,ppl:Math.max(1,Math.min(o.n?o.n>2?9:6:3,Math.round(st[1]/14)))};
  const b0=o.prev&&!o.n?bad(o.prev):false,ch=o.prev?br!==b0?br?'down':'up':!o.n&&Math.min(2,lvl(o.prev))!==c.L?lvl(o.prev)<L?'up':'down':0:0;
  if(host!==el){host=el;for(const q of el.querySelectorAll('canvas,.lvl'))q.remove();el.appendChild(R.domElement);const l=document.createElement('span');l.className='lvl';el.appendChild(l);off=0}
  el.querySelector('.lvl').textContent=br?'Inqiroz':'';const kk=JSON.stringify([c.k,c.name,c.nm,c.n,c.L,c.br,c.hurt,c.color]);
  const go=()=>{if(kk!==key){key=kk;build(c)}else if(c.ppl!==people.length&&!c.br)crowd(c.ppl);cur=c};
  if(o.grow&&c.n>0){key='';build({...c,n:c.n-1,L:1,hurt:false});grT=setTimeout(()=>{try{go();pop=reduce?1:0;sochil(1)}catch(e){}},850)}
  else{go();if(ch==='up'){pop=.12;sochil(1)}if(ch==='down'){shake=.7;sochil(0)}}
  if(!run){last=performance.now();loop(last+40)}return ch}catch(e){el.style.display='none';console.warn('bino',e)}},
 hit(){if(room&&run){shake=.7;sochil(0)}},
 /* natija kartasi uchun rasm */
 snapshot(w,h,o){if(!R)init();const k0=host,a0=az;const st=o.st;build({k:o.k,name:o.name,n:o.n||0,L:o.n?2:Math.min(2,lvl(st)),br:!o.n&&bad(st),ppl:o.ppl??Math.min(o.n>2?9:4,Math.max(1,Math.round(st[1]/14)))});key='';room.scale.set(1,1,1);pop=1;host={clientWidth:w,clientHeight:h,classList:{contains:()=>true}};const d=devicePixelRatio;az=AZ;walk(.4,1);fit();R.shadowMap.needsUpdate=true;draw();const u=R.domElement.toDataURL('image/png');host=k0;az=a0;return u},
 info:()=>R&&{...R.info.render,tris:room&&room.userData.tris}
};
};
window.makeBino=makeBino;sahna('Bino');sahna('Bino2');
