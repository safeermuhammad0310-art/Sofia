/* Ulanish: Claude sahifasida "room", oddiy saytda MQTT (ikkita ochiq server). Uy egasi butun holatni, qolganlar o'z buyrug'ini yuboradi. */
const SRV=window.__brok||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'],LIB='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';
const lib=()=>window.mqtt?Promise.resolve():new Promise((r,x)=>{const s=document.createElement('script');s.src=window.__mq||LIB;s.onload=r;s.onerror=()=>x(Error('lib'));document.head.append(s)});
const vaqt=(p,ms)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('vaqt')),ms))]);
let xona=null;export const roomBor=()=>xona||(xona=(async()=>{if(!window.claude?.use)return null;try{return await vaqt(window.claude.use('room'),9000)}catch(e){return null}})());
export async function ulan(kod,cid,cb){const r=await roomBor();let yopiq=false;
 if(r){const g=await vaqt(r.join('l-'+kod.toLowerCase()),12000);g.onPeers(c=>{if(!yopiq)for(const p of c.peers){if(p.sameTab)continue;const d=p.presence||{};if(d.me)cb.peer(d.me);if(d.st)cb.state(d.st)}},()=>cb.conn(false));g.onConnection(v=>cb.conn(v),()=>cb.conn(false));return{state:s=>g.presence({st:s}).catch(()=>{}),me:m=>g.presence({me:m}).catch(()=>{}),host:v=>{if(!v)g.presence({st:null}).catch(()=>{})},yop(){yopiq=true;g.leave().catch(()=>{})}}}
 if(window.claude?.use)throw Error('room');
 await vaqt(lib(),12000);const B=`lashkar-uz/${kod}/`,C=SRV.map(u=>window.mqtt.connect(u,{clientId:'tl'+cid+Math.random().toString(36).slice(2,7),keepalive:25,reconnectPeriod:2500,connectTimeout:9000,clean:true}));let soni=-1;
 const hol=()=>{const n=C.filter(c=>c.connected).length;if(n!==soni){soni=n;cb.conn(n>0)}};
 const chiq=(t,o,q)=>{const s=o===''?'':JSON.stringify(o);for(const c of C)if(c.connected)c.publish(B+t,s,q)};let ms=null,mm=null;
 for(const c of C){c.on('connect',()=>{c.subscribe([B+'s',B+'p/+'],{qos:1});hol();if(ms)c.publish(B+'s',JSON.stringify(ms),{qos:1,retain:true});if(mm)c.publish(B+'p/'+cid,JSON.stringify(mm),{qos:1})});c.on('close',hol);c.on('error',()=>{});c.on('message',(t,m)=>{if(yopiq)return;try{const s=m.toString();if(!s||s.length>9000)return;const o=JSON.parse(s);t.endsWith('/s')?cb.state(o):o.c!==cid&&cb.peer(o)}catch(e){}})}
 await vaqt(new Promise(r=>{const i=setInterval(()=>{if(C.some(c=>c.connected)){clearInterval(i);r()}},100)}),13000).catch(e=>{C.forEach(c=>c.end(true));throw e});
 return{state:s=>{ms=s;chiq('s',s,{qos:1,retain:true})},me:m=>{mm=m;chiq('p/'+cid,m,{qos:1})},host:v=>{if(!v)ms=null},yop(){yopiq=true;C.forEach(c=>c.end())}}}
