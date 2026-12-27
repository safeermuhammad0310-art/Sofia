// Marketfather: jonli ko'cha. Sizning va raqibning do'koni bitta ko'chada, mijozlar navbati ko'rinib turadi.
// Odamlar: Mesh2Motion (CC0). Mashina va hovli uylar: Kenney (CC0). Ayollar kiyimi o'zimizniki.
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import{GLTFLoader}from'./lib/three/GLTFLoader.js';import{clone as SK}from'./lib/three/SkeletonUtils.js';
const mk=window.makeBino,PI=Math.PI,Lq=(()=>{try{return localStorage.getItem('bs_kq2')==='1'}catch(e){return false}})();
let R,s,cam,host=null,W=0,H=0,hud=110,pad=70,run=false,last=0,fr=0,sun,ok=0,kick=0,qb=null;const bino={},bits=[],cars=[],ppl=[],q={me:[],rv:[]};let want={me:0,rv:0},mods=[],anims={},slow=0,cnt=0,low=Lq;
let ark,ust=[];const tashla=g=>{s.remove(g);g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.map&&m.material.map.dispose();m.material.dispose()}})};const cx=z=>z>-8?0:.021*(z+8)**2,rnd=(a,b)=>a+Math.random()*(b-a);
/* bitta tarmoqqa yig'iladigan bo'yalgan shakllar */
const P=[],N=[],C=[],col=new T.Color();
function put(g,c,m,sh){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));col.set(c);const f=sh?sh(p.getY(i)):1;C.push(col.r*f,col.g*f,col.b*f)}g.dispose()}
const mt=(x,y,z,r=0,k=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),r),new T.Vector3(k,k,k));
const bx=(w,h,d,c,x,y,z,G)=>{const m=mt(x,y,z);put(new T.BoxGeometry(w,h,d),c,G?G.clone().multiply(m):m)};
const cyl=(a,b,h,c,x,y,z,n=20,G)=>{const m=mt(x,y,z);put(new T.CylinderGeometry(a,b,h,n),c,G?G.clone().multiply(m):m)};
function rib(a,b,y,c,z0=27,z1=-46,h=0){const Z=[];for(let z=z0;z>=z1-.01;z-=z<-6?1:2)Z.push(z);const at=(z,o,yy)=>{const d=(cx(z-.1)-cx(z+.1))/.2,n=1/Math.hypot(1,d);return new T.Vector3(cx(z)+o*n,yy,z+o*d*n)},p=[],T3=(...v)=>v.forEach(q=>p.push(q.x,q.y,q.z));
 for(let i=0;i<Z.length-1;i++){const A=at(Z[i],a,y),B=at(Z[i],b,y),D=at(Z[i+1],a,y),E=at(Z[i+1],b,y);T3(A,B,D,B,E,D);if(h){const f=(o,s)=>{const u=at(Z[i],o,y),v=at(Z[i+1],o,y),u2=at(Z[i],o,y-h),v2=at(Z[i+1],o,y-h);s?T3(u,v,u2,v,v2,u2):T3(u,u2,v,v,u2,v2)};f(a,0);f(b,1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();put(g,c)}
function tree(x,z,k,c='#5d9a45'){cyl(.05,.1,.95,'#7a5234',x,.47*k,z,8,mt(0,0,0));const G=mt(x,0,z,x*7+z,k);[[0,1.25,0,.5],[.3,1.0,.12,.36],[-.3,1.05,-.05,.38],[.05,1.6,-.05,.34]].forEach(([a,b,d,r],i)=>{const g=new T.IcosahedronGeometry(r,3),p=g.attributes.position;for(let j=0;j<p.count;j++){const f=1+.05*Math.sin(p.getX(j)*17+i)*Math.sin(p.getY(j)*15)*Math.sin(p.getZ(j)*13);p.setXYZ(j,p.getX(j)*f,p.getY(j)*f*.92,p.getZ(j)*f)}g.computeVertexNormals();g.deleteAttribute('uv');const nn=g.attributes.normal;for(let j=0;j<p.count;j++){const v=new T.Vector3().fromBufferAttribute(p,j).normalize();nn.setXYZ(j,v.x,v.y,v.z)}put(g,c,G.clone().multiply(mt(a,b,d)),y=>.72+.2*Math.min(1.4,y/(1.3*k)))})}
function dom(x,z,r,n,w,c){const G=mt(x,-.05,z,r),fh=1.15,W0=w*1.25;bx(W0,n*fh+.35,2.6,c,0,(n*fh+.35)/2,0,G);bx(W0+.2,.16,2.8,'#8b7a6a',0,n*fh+.42,0,G);for(let f=0;f<n;f++){bx(W0+.06,.07,2.68,'#efe4cf',0,f*fh+.06,0,G);for(let i=0;i<w;i++){const X=(i-(w-1)/2)*1.25;bx(.62,.66,.06,'#f7f1e4',X,f*fh+.66,1.31,G);bx(.5,.54,.08,(i*5+f*3)%4==0?'#ffdf97':'#7fa3b8',X,f*fh+.66,1.32,G);bx(.03,.54,.1,'#f7f1e4',X,f*fh+.66,1.32,G);if(i%3==1&&f>0)bx(.98,.34,.42,['#d99a63','#8fb0a4','#e6c66f'][(f+i)%3],X,f*fh+.36,1.5,G)}}bx(.7,.85,.1,'#6b4a33',0,.44,1.33,G);bx(1.1,.08,.6,'#8b7a6a',0,.95,1.55,G)}
const lampa=[];function lamp(x,z){cyl(.13,.16,.14,'#2b2b2b',x,.07,z,12);cyl(.035,.05,2.5,'#2b2b2b',x,1.3,z,8);cyl(.02,.2,.13,'#7a5a34',x,2.86,z,10);lampa.push([x,2.66,z])}
function shahar(){
 bx(160,.2,140,'#a9bb78',0,-.16,-50);rib(-1.75,1.75,-.05,'#6d6a70');
 for(const a of[-1,1]){a<0?rib(-3.1,-1.75,0,'#d9cdb8'):rib(1.75,3.1,0,'#d9cdb8');rib(a<0?-1.9:1.72,a<0?-1.72:1.9,.03,'#f1e9da',27,-46,.12);bx(16,.03,30.5,'#d9cdb8',a*10.9,-.015,11.1);for(let i=0;i<16;i++)bx(16,.008,.045,'#c3b69f',a*9.9,.006,11-i*.95)}
 bx(70,.02,2.6,'#6d6a70',0,-.03,-5.6);for(const a of[-1,1])for(let i=0;i<11;i++)bx(.9,.012,.09,'#f4e6b8',a*(2.8+i*2),-.012,-5.6);
 for(let z=-9;z>-44;z-=2.4)rib(-.06,.06,-.03,'#f4e6b8',z,z-1.1);for(const z of[24.4,22.2,20,17.8,15.6,13.4,11.2,9,6.8,4.6,1.9,-3.4])rib(-.06,.06,-.03,'#f4e6b8',z,z-1.1);
 for(let i=0;i<6;i++)bx(.33,.02,1.7,'#f7f2e6',-1.45+i*.58,-.03,-1.6);
 dom(-9.4,-22,.5,4,7,'#e7cfa6');dom(-2.6,-34,.15,5,5,'#d8b48c');dom(-15,-13.5,1,4,6,'#dcc7b4');dom(16.5,-33,-.5,6,6,'#e3d3bb');
 bx(6.2,.05,6.4,'#9cb86a',-6.4,-.03,-11.2);bx(.9,.06,6.4,'#e2d3b6',-6.4,-.02,-11.2);bx(6.2,.06,.9,'#e2d3b6',-6.4,-.02,-10.6);
 cyl(1.15,1.2,.3,'#e9dcc2',-6.4,.15,-10.6,28);cyl(1,1,.04,'#6fb7cf',-6.4,.31,-10.6,28);cyl(.12,.2,.9,'#e9dcc2',-6.4,.6,-10.6);cyl(.5,.12,.16,'#e9dcc2',-6.4,1.05,-10.6);cyl(.42,.42,.03,'#8fd0e2',-6.4,1.14,-10.6);
 for(const[x,z,k]of[[-3.9,-8.4,1.5],[-4.3,-13.6,1.75],[-8.9,-8.6,1.6],[-9.2,-12.6,1.9],[-6,-15.2,1.4],[-3,-17.5,1.5],[3.8,-8.1,1.35],[9.4,-9.6,1.7],[6.3,-20,1.8],[1.4,-22.5,1.6],[12.5,-22,2],[-12.5,-9,1.7],[-8.1,-3.6,1.6],[8.4,-3.8,1.75],[13,-7.9,1.5]])tree(x,z,k,['#5d9a45','#6aa24a','#4f8e48'][Math.abs(x*3|0)%3]);
 for(const[x,z,r]of[[-5,-9.2,.6],[-7.6,-9.4,-.7]]){const G=mt(x,0,z,r);bx(1.1,.06,.36,'#a8683a',0,.34,0,G);bx(1.1,.3,.05,'#a8683a',0,.6,-.18,G);bx(.07,.34,.32,'#333',-.45,.17,0,G);bx(.07,.34,.32,'#333',.45,.17,0,G)}
 for(const x of[-.7,.7])bx(.06,1.5,.06,'#3b4a55',-2.95,.75,-8.9+x);bx(.95,.07,1.9,'#d8662f',-2.95,1.52,-8.9);bx(.04,1,1.5,'#a9cfda',-3.25,.85,-8.9);bx(.3,.06,1.3,'#a8683a',-3.05,.4,-8.9);
 {const G=mt(4.6,0,-40,0,.52);let y=0;for(let i=0;i<9;i++){const r=1.5-i*.1,h=i%2?.55:1.35;cyl(r-.1,r,h,i%2?'#2f8f97':'#cf9d63',0,y+h/2,0,22,G);y+=h}cyl(.95,.7,.5,'#cf9d63',0,y+.25,0,22,G);cyl(.62,.62,.8,'#e3c08a',0,y+.9,0,22,G);put(new T.SphereGeometry(.68,20,12,0,7,0,1.57),'#2f8f97',G.clone().multiply(mt(0,y+1.3,0)))}
 lamp(-2.75,-3.9);lamp(2.75,-7.6);lamp(-2.6,-13);lamp(4.4,-16.5);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));P.length=N.length=C.length=0;
 const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:2}));m.castShadow=m.receiveShadow=true;s.add(m);
 const lm=new T.InstancedMesh(new T.SphereGeometry(.17,14,10),new T.MeshBasicMaterial({color:'#fff1c4'}),lampa.length);lampa.forEach((l,i)=>lm.setMatrixAt(i,mt(...l)));lm.frustumCulled=false;s.add(lm);
 // peshtaxta
 {const c=document.createElement('canvas');c.width=1024;c.height=168;const t=new T.CanvasTexture(c),dr=()=>{const x=c.getContext('2d');x.fillStyle='#161412';x.fillRect(0,0,1024,168);x.fillStyle='#ffd233';let f=100;do x.font=`900 ${--f}px Rubik,Inter,Arial,sans-serif`;while(x.measureText('SAFEER MUHAMMAD').width>930);x.textAlign='center';x.textBaseline='middle';x.fillText('SAFEER MUHAMMAD',512,90);t.needsUpdate=true};dr();document.fonts&&document.fonts.ready.then(dr);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(4.6,.755),new T.MeshBasicMaterial({map:t,fog:false}));ark=m;m.position.set(0,5.05,-5.2);s.add(m);ust=[-1,1].map(a=>{const p=new T.Mesh(new T.BoxGeometry(.12,1,.12),new T.MeshLambertMaterial({color:'#2b2826'})),q=new T.Mesh(new T.SphereGeometry(.13,12,10),new T.MeshLambertMaterial({color:'#d9b45a'}));p.position.set(a*2.36,2.75,-5.2);q.position.set(a*2.36,5.6,-5.2);s.add(p,q);return[p,q]})}
 const wm=new T.MeshBasicMaterial({color:'#fffaf0',fog:false,transparent:true,opacity:.95}),bl=[];for(const[X,Y,Z,k]of[[-11,14,-46,1.5],[10.5,15.2,-46,1.25],[3,17.4,-50,.9]])for(const[a,b,r]of[[0,0,1],[1,.1,.8],[-1,.05,.75],[.45,.5,.8],[-.4,.4,.7],[1.75,-.1,.5],[-1.7,-.1,.5]])bl.push(new T.Matrix4().compose(new T.Vector3(X+a*k,Y+b*k,Z),new T.Quaternion(),new T.Vector3(r*k,r*k*.62,r*k)));const bm=new T.InstancedMesh(new T.SphereGeometry(1,16,12),wm,bl.length);bl.forEach((m,i)=>bm.setMatrixAt(i,m));bm.frustumCulled=false;s.add(bm)}
let soyaT;function soya(w,d){if(!soyaT){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(30,22,30,.5)');g.addColorStop(.6,'rgba(30,22,30,.28)');g.addColorStop(1,'rgba(30,22,30,0)');x.fillStyle=g;x.fillRect(0,0,64,64);soyaT=new T.CanvasTexture(c)}const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:soyaT,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.015;m.renderOrder=1;return m}
function init(){
 R=new T.WebGLRenderer({alpha:true,antialias:!low,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.domElement.className='kc';R.domElement.addEventListener('webglcontextlost',()=>yoq('kontekst'));
 s=new T.Scene();const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,110);g.addColorStop(0,'#8ec9e8');g.addColorStop(.6,'#cfe6ea');g.addColorStop(1,'#fbe9c8');x.fillStyle=g;x.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;s.background=t;s.fog=new T.Fog('#f3e3c6',30,85);
 s.add(new T.HemisphereLight(0xe6f0ff,0xe0bf96,1.65));sun=new T.DirectionalLight(0xffe0b0,2.6);sun.position.set(-9,15,11);sun.target.position.set(0,0,-4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.radius=3;s.add(sun,sun.target);
 cam=new T.PerspectiveCamera(33,1,1,160);qatlam();shahar();yukla()}
/* ---- odam va mashinalar: sahna ochilgach orqadan yetib keladi ---- */
const LD=new GLTFLoader(),V='?v=1',gl=n=>LD.loadAsync(new URL('kocha/'+n+'.glb'+V,import.meta.url).href);
async function yukla(){try{
 const[a,k]=await Promise.all([gl('harakat'),gl('shahar')]);a.animations.forEach(c=>anims[c.name]=c);
 const lam=o=>o.traverse(m=>{if(m.isMesh){m.material=new T.MeshLambertMaterial({vertexColors:true});m.castShadow=m.receiveShadow=true}});lam(k.scene);const nm=n=>k.scene.getObjectByName(n).clone(true);
 const qo=(n,x,z,sc,r,tint)=>{const o=nm(n);if(tint)o.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.set(tint)}});o.position.set(x,-.04,z);o.scale.setScalar(sc);o.rotation.y=r;s.add(o);return o};
 qo('uy1',6,-10.6,2.7,-.75,'#ffe3c4');qo('uy2',10.6,-14.8,2.9,-1);qo('uy3',5.4,-26,2.9,-.4,'#ffd9b8');qo('van',-7.4,-5.05,.62,PI/2);
 for(const[n,z,d]of[['qizil',-13,1],['taxi',-9,-1],['suv',-30,1],['hatch',-34,-1]].slice(0,low?2:4)){const o=qo(n,0,z,.62,0);o.traverse(m=>m.castShadow=false);const b=soya(1.5*1.75,2.9*1.55);b.position.y=.09;o.add(b);cars.push({o,z,d,v:0,m:rnd(2,2.5)})}
 R.shadowMap.needsUpdate=true;
 const L=await Promise.all([0,1,2,3,4,5,6,7,8].map(i=>gl('o'+i)));mods=L.map(g=>{g.scene.traverse(m=>{if(m.isMesh){const t=m.material.map;m.material=new T.MeshLambertMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.2});m.frustumCulled=false}});return g.scene});
 const n=low?9:15;for(let i=0;i<n;i++)odam([0,6,2,4,7,1,5,8,3][i%9]);ok=2;tarqat(true)}catch(e){console.warn('kocha: model',e)}}
function odam(i){const g=SK(mods[i]),w=new T.Group();g.scale.multiplyScalar(.74*rnd(.95,1.05));w.add(g,soya(.72,.6));s.add(w);const m=new T.AnimationMixer(g),A={};const p={g:w,m,A,cur:'',path:[],x:0,z:0,r:0,v:rnd(.82,1),st:'erkin',t:rnd(0,3),idle:['idle-subtle','idle-talking','idle-talkingphone','idle-foldarms','idle-listening'][ppl.length%5]};ppl.push(p);return p}
function act(p,n){if(p.cur===n)return;const c=anims[n];if(!c)return;const a=p.A[n]||(p.A[n]=p.m.clipAction(c)),b=p.A[p.cur];a.reset().play();if(n==='idle-talking'||n.startsWith('walk'))a.time=rnd(0,c.duration);if(b){a.crossFadeFrom(b,.25,false)}p.cur=n}
/* ---- navbat joylari: eshikdan yo'lak bo'ylab orqaga ---- */
const SD={me:-1,rv:1},eshik={me:[-3.3,1.6,.5],rv:[3.3,1.6,-.5]};
function joylar(k){const[x,z,r]=eshik[k],sg=SD[k],out=[],a=[x+Math.sin(r)*.42,z+Math.cos(r)*.42],b=[sg*2.45,Math.max(a[1]+.35,1.9)],c=[sg*2.2,b[1]-.7],d=[sg*2.18,-3.3],pts=[a,b,c,d];let i=0,t=0;out.push(a);let L=0;while(out.length<10&&i<3){const A=pts[i],B=pts[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1]);t+=.02;L+=.02;if(t>=l){t=0;i++;continue}if(L>=.6){L=0;out.push([A[0]+(B[0]-A[0])*t/l+(out.length%2?.1:-.08),A[1]+(B[1]-A[1])*t/l])}}return out}
const Zb=k=>[SD[k]*2.05,-1.6+rnd(-.5,.5)],yon=p=>p.x<0?'me':'rv';
function bor(p,k,to){const a=yon(p),r=[];if(p.z<-3.6)r.push([SD[a]*2.5+cx(p.z)*0,-3.9]);if(a!==k){r.push(Zb(a));r.push(Zb(k))}else if(p.z<-3.6)r.push([SD[k]*2.35,-2.6]);r.push(to);p.path=r}
function tarqat(joyida){if(ok<2)return;for(const k of['me','rv'])while(q[k].length>want[k]){const p=q[k].pop();p.st='erkin';p.path=[];p.t=0}
 for(const k of['rv','me'])while(q[k].length<want[k]){const f=ppl.filter(p=>p.st==='erkin');if(!f.length)break;const p=f.sort((a,b)=>(yon(a)===k)-(yon(b)===k)||b.z-a.z)[0];p.st=k;q[k].push(p);if(!joyida){const J=joylar(k);bor(p,k,J[Math.min(9,q[k].length-1)])}}
 for(const k of['me','rv']){const J=joylar(k);q[k].forEach((p,i)=>{const j=J[Math.min(J.length-1,i)];p.to=j;const o=i?J[Math.min(J.length-1,i-1)]:[eshik[k][0],eshik[k][1]];p.look=Math.atan2(o[0]-j[0],o[1]-j[1])+(i?[.5,-.2,.35,-.45,.2][i%5]:0);if(joyida){p.x=j[0];p.z=j[1];p.path=[];p.r=p.look}else if(p.path.length>1)p.path[p.path.length-1]=j;else p.path=[j]})}
 if(joyida){const F=[[-2.4,-7.6],[2.5,-9.6],[-.7,-1.5],[-2.5,-12],[2.45,-3.8],[-2.35,-3.5],[3.2,-13],[-2.6,4.6],[-6.4,-9]];ppl.filter(p=>p.st==='erkin').forEach((p,i)=>{const f=F[i%F.length];p.x=f[0]+(f[1]<-8?cx(f[1]):0);p.z=f[1];p.path=[];p.t=i%3?0:rnd(1,4);p.r=rnd(0,6)})}}
function sayr(p){const a=yon(p),b=Math.random()<.45?(a==='me'?'rv':'me'):a,z=[-3.9,-8.6,-13,-18][Math.random()*4|0],r=[];if(a!==b){if(p.z<-3.6)r.push([SD[a]*2.5,-3.9]);r.push(Zb(a),Zb(b));r.push([SD[b]*2.5,-3.9])}if(z<-8&&p.z>-8)r.push([SD[b]*2.5,-8]);r.push([cx(z)+SD[b]*rnd(2.35,2.65),z]);p.path=r}
/* navbat yuradi: birinchi odam kirib ketadi, chiqib yana oxiriga yoki sayrga ketadi */
let qT={me:2,rv:3};function xizmat(k,dt){const L=q[k];qT[k]-=dt;if(qT[k]>0||L.length<2||L[0].path.length)return;qT[k]=rnd(3.5,6);const p=L.shift(),e=eshik[k];p.st='ich';p.k=k;p.path=[[e[0],e[1]]];p.t=0;const f=ppl.filter(x=>x.st==='erkin'&&x.path.length<2)[0];if(f&&Math.random()<.6){f.st=k;L.push(f);bor(f,k,joylar(k)[L.length-1])}tarqat()}
function yur(dt){let zeb=false;const mash=cars.some(c=>Math.abs(c.z+1.6)<1.55);
 for(const p of ppl){if(p.st==='ich'&&!p.path.length){if(p.g.visible){p.g.visible=false;p.t=rnd(1.2,2.4)}p.t-=dt;if(p.t<=0){p.g.visible=true;if(q[p.k].length<want[p.k]){p.st=p.k;q[p.k].push(p);p.path=[];const J=joylar(p.k);bor(p,p.k,J[Math.min(9,q[p.k].length-1)])}else{p.st='erkin';sayr(p)}tarqat()}continue}
  if(p.path.length){const[a,b]=p.path[0],dx=a-p.x,dz=b-p.z,l=Math.hypot(dx,dz),kir=Math.abs(p.x)>1.95&&Math.abs(a)<2.1&&Math.sign(a)!==Math.sign(p.x);if(l<.06){p.path.shift()}else if(kir&&mash)act(p,'idle-subtle');else{const st=Math.min(l,p.v*dt*(p.st==='erkin'?1:1.25));p.x+=dx/l*st;p.z+=dz/l*st;let d=Math.atan2(dx,dz)-p.r;d=Math.atan2(Math.sin(d),Math.cos(d));p.r+=d*Math.min(1,dt*7);if(l>.12||p.cur.startsWith('walk'))act(p,'walk-relaxed')}}
  else if(p.st==='erkin'){p.t-=dt;if(p.t<=0){p.t=Math.random()<.3?rnd(2,5):.01;sayr(p)}else act(p,p.idle)}
  else{let d=p.look-p.r;d=Math.atan2(Math.sin(d),Math.cos(d));p.r+=d*Math.min(1,dt*4);act(p,p.quv>0?'cheer-two-arms':p.idle)}
  if(p.quv>0)p.quv-=dt;if(Math.abs(p.x)<1.95&&Math.abs(p.z+1.6)<1)zeb=true;p.g.position.set(p.x,Math.abs(p.x-(p.z<-8?cx(p.z):0))<1.75?-.05:0,p.z);p.g.rotation.y=p.r;p.m.update(dt)}
 for(const c of cars){let v=c.m;const st=c.d>0?-3.75:.5,g=(st-c.z)*c.d;if(zeb&&g>-.05&&g<3)v=Math.min(v,Math.max(0,g*1.6));for(const o of cars)if(o!==c&&o.d===c.d){const e=(o.z-c.z)*c.d;if(e>0&&e<3.4)v=Math.min(v,Math.max(0,(e-2.2)*1.6))}c.v+=(v-c.v)*Math.min(1,dt*4);c.z+=c.v*dt*c.d;if(c.d>0&&c.z>25)c.z=-45;if(c.d<0&&c.z<-45)c.z=25;const o=-c.d*.87,x=z=>cx(z)+o;c.o.position.set(x(c.z),-.05,c.z);c.o.rotation.y=Math.atan2((x(c.z+.2*c.d)-x(c.z-.2*c.d)),.4*c.d)}}
/* ---- do'konlar ---- */
const JOY={me:[-4.22,-.2,.5],rv:[4.22,-.2,-.5]},ball=t=>t[0]*.6+t[1]*.08+t[2]*.4,lvl=t=>{const v=ball(t);return v<44?0:v<56?1:v<68?2:v<82?3:4},bad=t=>ball(t)<26||t[0]<2;
function tayyorla(k,o){const L=lvl(o.st),br=!o.n&&bad(o.st),c={n:o.n||0,L:o.n?2:Math.min(2,L),br,hurt:!!o.hurt||!!o.n&&bad(o.st),color:o.color,nm:o.nm},key=JSON.stringify([o.k,o.name,c]),b=bino[k];if(b&&b.key===key)return null;
 const g=mk(o.k,o.name,c),u=g.userData,[x0,z,r]=JOY[k],sg=SD[k];
 // hovli yo'lga chiqmasin: avval chetga suriladi, yetmasa kichrayadi
 let sc=Math.min(.86,3.75/Math.max(u.hx*2+1.1,3.4));const B=t=>[u.ex[0],u.ex[1]].flatMap(X=>[u.ex[2],u.ex[3]].map(Y=>sg*(X*Math.cos(r)+Y*Math.sin(r))*t)),ich=t=>Math.min(...B(t)),YB=1.95;while(sg*x0+.55+ich(sc)<YB&&sc>.6)sc-=.01;const x=sg*Math.min(sg*x0+.55,Math.max(sg*x0,YB-ich(sc)));
 g.position.set(x,0,z);g.rotation.y=r;g.scale.setScalar(sc);const e=new T.Vector3(u.dx||0,0,u.zf||1.6).multiplyScalar(sc).applyAxisAngle(new T.Vector3(0,1,0),r);return{g,key,sc,x,chet:sg*x+Math.max(...B(sc)),top:u.top*sc,eshik:[x+e.x,z+e.z,r]}}
function almash(k,y){if(!y)return;const b=bino[k]||(bino[k]={pop:1,sh:0});if(b.g===y.g)return;if(b.eski)tashla(b.eski);if(b.g){b.eski=b.g;s.remove(b.g)}Object.assign(b,y);eshik[k]=y.eshik;y.g.visible=true;s.add(y.g);R.shadowMap.needsUpdate=true;maqsad()}
const qur=(k,o)=>almash(k,tayyorla(k,o));
function sochil(k,up){const b=bino[k];if(!b)return;const[x,z]=JOY[k],c=up?['#ffd233','#d8452c','#4f73c4','#2f8a5c','#fff3dc']:['#cfc3b2','#b8ab98'];for(let i=0;i<(up?40:18);i++){const m=new T.Mesh(up?new T.PlaneGeometry(.17,.12):new T.IcosahedronGeometry(.2,1),new T.MeshBasicMaterial({color:c[i%c.length],side:2,transparent:true}));m.position.set(x+rnd(-1.5,1.5),up?b.top*rnd(.5,1):.2,z+rnd(.6,2.2));m.userData={v:[rnd(-1.2,1.2),up?rnd(1.4,3.6):rnd(.5,1.4),rnd(0,1.4)],t:0,l:up?2.4:1.2,up};s.add(m);bits.push(m)}}
/* ---- KAMERA: bitta uzluksiz harakat ----
   Rasm qatlami (#kqat) sahifadan hech qachon uzilmaydi va o'lchami o'zgarmaydi: savol almashganda miltillamaydi.
   Kameraning hamma qiymati (o'rni, nigohi, kengligi, surilishi) prujina bilan maqsadga suzib boradi: hech qayerda sakramaydi. */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,UZ=23,MIN=h=>Math.max(0,Math.min(1,h)),sil=t=>{t=MIN(t);return t*t*(3-2*t)};
let qat=null,Hk=0,HK=0,X=null,VX=null,nz=[],nt=0,kn=null,om=2.1,sek60=true,kel=0,ora=0,dvij=0;
const _p=new T.Vector3(),_q=new T.Vector3(),_u=new T.Vector3();
function qatlam(){qat=document.createElement('div');qat.id='kqat';qat.appendChild(R.domElement);document.body.prepend(qat);addEventListener('resize',()=>olcham())}
function olcham(){if(!host&&!kn)return;const w=(host||document.documentElement).clientWidth||innerWidth,h=Math.max(innerHeight,w===W?H:0);if(!w||w===W&&h<=H)return;W=w;H=h;const pr=Math.min(low?1.3:2,devicePixelRatio||1);qat.style.width=w+'px';qat.style.height=h+'px';R.setPixelRatio(pr);R.setSize(w,h,false);maqsad();if(X)chiz()}
const kor=()=>{if(qat)qat.style.display=kn||document.querySelector('.city.kocha')?'':'none'};
/* asosiy qarash: shu nuqtadan do'kon tagi va tomi qayerda ko'rinishi oldindan ma'lum */
const BK={p:[0,5.5,UZ],q:[0,2.25,0]};
const nis=(x,y,z,P=BK.p,Q=BK.q)=>{_p.set(...P);_q.set(...Q).sub(_p).normalize();const r=_u.set(0,1,0).cross(_q).negate().normalize().clone(),up=r.clone().cross(_q).normalize(),d=new T.Vector3(x,y,z).sub(_p),z1=d.dot(_q);return[d.dot(r)/z1,d.dot(up)/z1]};
let MQ={hw:.2326,sh:0};
function maqsad(){if(!W)return;const top=Math.max(4.1,bino.me?bino.me.top*.93:0,bino.rv?bino.rv.top*.93:0),yB=Hk-pad,av=Math.max(60,yB-hud),A=nis(3.6,0,2.4)[1],B=nis(4.2,top,0)[1];
 const hw=Math.max(5.35/UZ,Math.min(6.7,.93*Math.max(bino.me?bino.me.chet:0,bino.rv?bino.rv.chet:0))/UZ,Math.min(.41,(B-A)*W/2/av)),f=W/2/hw;MQ={hw,sh:yB-(H/2-A*f)};
 let y=5.6;while(y>3.7&&H/2-nis(0,y,-5.2)[1]*f+MQ.sh<hud-2)y-=.05;arkM=y}
let arkM=5.6,arkY=5.6;
/* nazar navbati: raqibdan sizga (yoki aksincha) suzib o'tadi, har birida to'xtab turadi */
function nazar(q,sek=2.8){if(RM||kn)return;const o=nz[nz.length-1];if(o&&o[0]===q)return;if(nz.length>1)nz.length=1;nz.push([q,sek])}
function kerak(dt,t){if(nz.length){nz[0][1]-=dt;if(nz[0][1]<=0)nz.shift()}const n=nz[0],s0=n?SD[n[0]]:0;dvij=Math.max(0,dvij-dt);if(n)dvij=2.5;const e=RM?0:1;
 return n?[s0*2.5,4.35,18.2,s0*1.75,2.1,0,MQ.hw,MQ.sh]:[e*Math.sin(t*.27)*.3,5.5+e*Math.sin(t*.19)*.08,UZ,0,2.25,0,MQ.hw,MQ.sh]}
function kinoKerak(dt){const o=kn,b=bino.me;o.t+=dt;dvij=2;if(!o.usdi&&o.t>=o.T){o.usdi=1;b.pop=.05;almash('me',o.tay);sochil('me',1);sochil('me',0);for(const p of ppl)if(Math.hypot(p.x-b.x,p.z)<6)p.quv=rnd(2,4);o.cb&&o.cb()}
 if(o.usdi&&!o.s2&&o.t>o.T+.7){o.s2=1;sochil('me',1)}
 // kadr boshidanoq YANGI binoga moslanadi: o'sayotganda kamera qayta sakramaydi
 const B=o.tay,u=B.g.userData,sc=B.sc,r=JOY.me[2],ex=u.ex,X0=(ex[0]+ex[1])/2*sc,Z=(ex[2]+ex[3])/2*sc,en=(ex[1]-ex[0])*sc*.95+(ex[3]-ex[2])*sc*.24,top=B.top,asp=W/innerHeight,hf=asp<.8?.235:.235*asp/.8,d=Math.max(en/2/hf,(top*.62+.6)/(hf/asp)/.6);
 const cx0=B.x+X0*Math.cos(r)+Z*Math.sin(r),cz=JOY.me[1]-X0*Math.sin(r)+Z*Math.cos(r),y=o.t-o.T,g=sil(y/5.5),ay=RM?.2:-.36+.8*g-.22*sil((y-6.5)/9),hh=1.5+(top*.72+1)*g;
 return[cx0+Math.sin(r+ay)*d,hh,cz+Math.cos(r+ay)*d,cx0,top*.44,cz,hf,-o.sur+(innerHeight-H)/2]}
function suz(M,dt,w){if(!X){X=M.slice();VX=M.map(()=>0);return}const n=Math.max(1,Math.ceil(dt/.009)),h=dt/n;for(let j=0;j<n;j++)for(let i=0;i<8;i++){VX[i]+=(w*w*(M[i]-X[i])-2*w*VX[i])*h;X[i]+=VX[i]*h}}
function chiz(){if(!W||!X)return;cam.aspect=W/H;cam.fov=2*Math.atan(X[6]/cam.aspect)*180/PI;cam.position.set(X[0],X[1],X[2]);cam.lookAt(X[3],X[4],X[5]);cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]+=X[7]*2/H;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 if(ark){ark.position.y=arkY-.55;for(const[p,b]of ust){p.scale.y=arkY;p.position.y=arkY/2;b.position.y=arkY}}
 const v=kn||HK<=0?H:Math.min(H,Math.ceil(HK));R.setScissorTest(v<H);R.setScissor(0,H-v,W,v);R.render(s,cam)}
function qadam(dt,now){const w=kn?(kn.t<kn.T?2.5:2.1):nz.length?2:om;om+=(2.4-om)*Math.min(1,dt);HK=Math.max(Hk+30,HK-dt*120);arkY+=(arkM-arkY)*Math.min(1,dt*3);suz(kn?kinoKerak(dt):kerak(dt,now/1000),RM?Math.max(dt,.05)*6:dt,w);chiz()}
function loop(now){if(!host||!host.isConnected&&!kn){run=false;kor();return}run=true;requestAnimationFrame(loop);if(document.hidden||!kn&&document.querySelector('.ov')){last=now;return}
 // kamera harakatlanayotganda to'liq tezlik, tinch paytda teng oraliqli 30 kadr
 const tez=sek60&&!low&&dvij>0;if(!tez){ora+=now-kel;kel=now;if(ora<(low?41:29))return;ora=0}else kel=now;
 const raw=now-last,dt=window.__SINOV?Math.min(.3,raw/1000):raw>140?1/30:raw/1000;last=now;if(ok===2&&raw<900&&!window.__SINOV){cnt++;slow+=raw;if(cnt===90){const o=slow/cnt;cnt=slow=0;if(o>85&&!low){low=true;try{localStorage.setItem('bs_kq2','1')}catch(e){}ppl.splice(9).forEach(p=>{s.remove(p.g);for(const k in q)q[k]=q[k].filter(x=>x!==p)});tarqat()}else if(o>150&&low)return yoq('sekin');else if(o>24&&dvij>0)sek60=false}}
 yur(dt);xizmat('me',dt);xizmat('rv',dt);fr++;
 for(const k in bino){const b=bino[k];if(!b.g)continue;if(b.pop<1){b.pop=Math.min(1,b.pop+dt*.8);const p=b.pop>=1?1:1-Math.exp(-5.5*b.pop)*Math.cos(8*b.pop);b.g.scale.set(b.sc*(1+.06*(1-p)),b.sc*Math.max(.05,p),b.sc*(1+.06*(1-p)));if(fr%2||b.pop>=1)R.shadowMap.needsUpdate=true}if(b.sh>0){b.sh=Math.max(0,b.sh-dt);b.g.position.x=b.x+Math.sin(now*.045)*.07*b.sh}if(b.eski&&b.pop>.1){tashla(b.eski);b.eski=null}}
 for(let i=bits.length-1;i>=0;i--){const m=bits[i],d=m.userData;d.t+=dt;const k=d.t/d.l;if(k>=1){s.remove(m);m.geometry.dispose();m.material.dispose();bits.splice(i,1);continue}if(d.up)d.v[1]-=3.4*dt;m.position.x+=d.v[0]*dt;m.position.y+=d.v[1]*dt;m.position.z+=d.v[2]*dt;m.rotation.x+=dt*5;m.rotation.y+=dt*4;m.material.opacity=1-k*k;if(!d.up)m.scale.setScalar(1+k*1.6)}
 qadam(dt,now)}
function boshla(){if(run)return;last=kel=performance.now();ora=0;loop(last+40)}
/* sekin telefon yoki xato: eski ko'rinishga o'zi qaytadi */
function yoq(n){console.warn('kocha yopildi:',n);window.__kochaYoq=1;run=false;const h=host;host=null;if(n==='sekin')try{localStorage.setItem('bs_ky2',Date.now())}catch(e){}try{qat.remove();R.dispose()}catch(e){}window.__kochaQayt&&h&&h.isConnected&&window.__kochaQayt()}
const navb=m=>m<=0?0:Math.max(1,Math.min(8,Math.round(m/9)));
window.Kocha={
 show(el,me,rv){try{if(!R)init();host=el;let an=0;
  for(const[k,o]of[['me',me],['rv',rv]]){if(!o)continue;const b0=o.prev&&!o.n?bad(o.prev):false,b1=!o.n&&bad(o.st),ch=o.prev?(b1!==b0?(b1?'down':'up'):!o.n&&Math.min(2,lvl(o.prev))!==Math.min(2,lvl(o.st))?(lvl(o.prev)<lvl(o.st)?'up':'down'):0):0;qur(k,o);const b=bino[k];if(ch==='up'){b.pop=.3;sochil(k,1)}if(ch==='down'){b.sh=.7;sochil(k,0)}if(k==='me')an=ch;if(ch)nazar(k);
   const n0=b.n;if(n0!=null&&(o.n||0)>n0&&b.nk===o.nm+o.name){b.pop=.1;sochil(k,1);nazar(k,3.2)}b.n=o.n||0;b.nk=o.nm+o.name;
   if(o.prev&&o.st[1]>o.prev[1]){q[k].forEach(p=>p.quv=rnd(1,2));if(o.st[1]-o.prev[1]>=8)nazar(k)}}
  if(me){want.me=navb(me.st[1])}if(rv){want.rv=navb(rv.st[1])}{const m=low?6:10,t=want.me+want.rv;if(t>m){want.me=Math.round(want.me*m/t);want.rv=m-want.me}}
  tarqat(!this.bir&&ok===2);if(ok===2)this.bir=1;kor();olcham();maqsad();if(!X){X=[0,7.4,29,0,2.4,0,MQ.hw,MQ.sh];VX=X.map(()=>0);arkY=arkM;dvij=3;chiz()}boshla();return an}catch(e){yoq(e);return 0}},
 /* kengayish kinosi: kamera hozir turgan joyidan suzib keladi, tugagach ko'chaga suzib qaytadi */
 kino(eski,yangi,rv,cb){try{if(!R)init();qur('me',eski);bino.me.pop=1;if(rv)qur('rv',rv);const tay=tayyorla('me',yangi);want.me=Math.max(4,navb(yangi.st[1]));want.rv=Math.min(want.rv||3,low?2:5);tarqat(ok===2);if(ok===2)this.bir=1;
  const jonli=!!document.querySelector('.city.kocha');nz=[];kn={t:0,T:RM?.6:2.3,tay,cb,sur:0};bino.me.n=yangi.n;bino.me.nk=yangi.nm+yangi.name;host=host||document.documentElement;qat.classList.add('kf');kor();olcham();if(!jonli||!X){X=[1.2,7.4,27,0,2,0,.25,0];VX=X.map(()=>0)}
  // yangi bino oldindan videoxotiraga tushadi: o'sayotgan lahzada tutilmaydi
  s.add(tay.g);try{R.compile(s,cam);tay.g.traverse(m=>m.material&&m.material.map&&R.initTexture(m.material.map))}catch(e){}s.remove(tay.g);chiz();boshla();return true}catch(e){kn=null;yoq(e);return false}},
 kinoSur(p){if(kn)kn.sur=p},kinoTez(){if(kn&&!kn.usdi)kn.t=kn.T},kinoTugadi(){if(kn&&!kn.usdi)almash('me',kn.tay);kn=null;om=1.7;dvij=4;HK=H;qat&&qat.classList.remove('kf');kor()},
 /* raqib yurishi: avval uning do'koniga, keyin siznikiga suzib o'tadi */
 yurish(){if(RM||kn)return;nz=[['rv',2.6],['me',2.6]]},
 hit(k='me'){if(bino[k]){bino[k].sh=.7;sochil(k,0)}},
 kor,olch(){return X&&[...X,W,H]},
 joy(h,p,H1){hud=h;pad=p;Hk=H1;HK=Math.max(HK,H1+30);dvij=Math.max(dvij,1.6);if(R){olcham();maqsad()}},info:()=>({ok,ppl:ppl.length,me:q.me.length,rv:q.rv.length,want,low,tri:R&&R.info.render.triangles,call:R&&R.info.render.calls}),kadr(dt){yur(dt);xizmat('me',dt);xizmat('rv',dt)}
};
