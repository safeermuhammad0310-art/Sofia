/* SAFIRGA SAVOL: 1 mlrd o'yin puliga haqiqiy biznes haqida savol. Yozish, ovoz yozish va javobni ko'rish shu yerda, server: obuna-bot/savol.js.
   index.html beradi: SQENV.pul() kassa (mln), ol(d) kassaga qo'shish, bor() biznes bormi, chiz() ekranni yangilash. Kartochka joyi: .sqx */
(function(){
const API='https://obuna-bot.safeeruz-fdfcca.workers.dev/savol',NARX=1000,SEK=120,$=(q,e)=>(e||document).querySelector(q);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const e_=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const init=()=>{try{return Telegram.WebApp.initData||''}catch(e){return''}},asos=()=>({initData:init(),chipta:ls('bs_chipta')||''}),kod=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const api=o=>fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign(asos(),o))}).then(r=>r.json());
const OY=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],kun=t=>{const d=new Date(t*1000);return d.getDate()+'-'+OY[d.getMonth()]};
const son=v=>Math.round(v).toLocaleString('ru-RU').replace(/[\s,]/g,' ');
let H=null,HT=0,QR='';                                  /* H: serverdagi oxirgi holat */
const E=()=>window.SQENV,pul=()=>E().bor()?Math.max(0,E().pul()):0,yetdi=()=>pul()>=NARX||!!(H&&H.admin);
const belgi=s=>s.id+':'+s.j.length,yangi=s=>s&&s.h==='javob'&&ls('bs_sqk')!==belgi(s);
/* server qabul qilgan savolning puli bir marta yechiladi: javob yo'lda yo'qolsa ham, keyingi kirishda shu yerdan o'tadi */
function yech(s){const n=ls('bs_sqn');if(!s||!n||s.n!==n)return;ls('bs_sqn',null);if(!(H&&H.admin))E().ol(-NARX)}
function qabul(d){if(!d||!d.ok)return false;H=Object.assign(H||{},d);HT=Date.now();yech(H.savol);window.sqFill();return true}
function yangila(kuch){if(!init()||window.__demo||!window.__APP||!kuch&&Date.now()-HT<30000)return;HT=Date.now();api({act:'holat'}).then(qabul).catch(()=>{})}

/* ---------- KARTOCHKA ---------- */
window.sqFill=()=>{const L=document.querySelectorAll('.sqx');if(!L.length||!E())return;yangila();
 const s=H&&H.savol,p=pul(),f=Math.min(100,p/NARX*100);let t='Real hayotdagi biznesingiz muammosiga Safirning o‘zi javob beradi',b='',c='';
 if(s&&yangi(s)){t='Safir savolingizga javob berdi!';c=' yon'}
 else if(s&&s.h==='qaytdi'&&!s.olindi){t='1 mlrd pulingiz qaytdi, olish uchun bosing';c=' yon'}
 else if(s&&s.h==='kut')t=`Savolingiz Safirda. Javob ${kun(s.end)}gacha keladi`;
 else if(H&&H.band)t='Javobni qayta ko‘rish. Keyingi savol kelasi oyda';
 else if(yetdi()){t='1 mlrd to‘ldi! Real biznesingiz haqida savol bering';c=' tola'}
 else b=`<span class="sqb"><i style="width:${f}%"></i></span><small>${son(p)} mln / 1 mlrd</small>`;
 L.forEach(e=>{e.innerHTML=`<button class="sqc${c}"><i class="sqa"><img src="safir.webp?v=1" alt=""></i><span><b>Safirga savol</b><small>${t}</small>${b}</span></button>`;e.firstChild.onclick=och})};

/* ---------- OYNA ---------- */
let ov=null,kut=0;
const tov=k=>{try{SQENV.tovush(k)}catch(e){}};
function yop(){clearInterval(kut);toxta(1);jim();if(ov)ov.remove();ov=null;window.sqFill()}
function oyna(h){if(!ov){ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="ovb masl sqo" role="dialog" aria-label="Safirga savol"></div>';document.body.appendChild(ov);ov.onclick=e=>{if(e.target===ov&&!YOZ&&!BAND)yop()}}
 const b=ov.firstChild;b.innerHTML='<button class="xx sqxx" aria-label="Yopish">✕</button>'+h;$('.sqxx',b).onclick=()=>{if(!BAND)yop()};b.scrollTop=0;return b}
const yuz=(n,t)=>`<div class="mava sqm"><img src="safir.webp?v=1" alt="Safir Muhammad"></div><b class="mism">${n}</b><p class="mizo">${t}</p>`;
const tg=(id,t,c)=>`<button class="${c||'next'}" id="${id}" style="animation:none;width:100%;margin-top:9px">${t}</button>`;
let BAND=0;
function och(){tov('tap');if(H)korsat();else if(!init()||window.__demo||!window.__APP)return qulf();else oyna(yuz('Safirga savol','Tekshirilmoqda…'));
 api({act:'och'}).then(d=>{if(!ov)return;if(!d.ok&&d.reason){return qulf()}if(!qabul(d))throw 1;korsat()}).catch(()=>{if(ov&&!H)xato()})}
const xato=()=>{const b=oyna(yuz('Ulanib bo‘lmadi','Internet aloqasini tekshirib, qayta urinib ko‘ring.')+tg('sqq','Qayta urinish'));$('#sqq',b).onclick=och};
/* hali yetmagan yoki obunasi yo'q */
function qulf(){const p=pul(),y=p>=NARX,dm=window.__demo||!init(),b=oyna(yuz('Safirga savol','Buni sizni o‘ylab qo‘shdim. O‘yindagi emas, <b>real hayotdagi</b> biznesingiz yoki ishingizdagi muammoni ayting, o‘zim javob beraman.')+
  `<div class="sqn"><b>${son(p)} mln <small>/ 1 mlrd</small></b><span class="sqb"><i style="width:${Math.min(100,p/NARX*100)}%"></i></span><small>${dm?'Bu imkoniyat Playrock obunachilari uchun. ':''}${y?'Pulingiz yetarli.':`Yana ${son(NARX-p)} mln o‘yin puli yig‘ing.`}</small></div>`+tg('sqt','Tushunarli'));$('#sqt',b).onclick=yop}
function korsat(){if(YOZ||BAND)return;const s=H.savol;clearInterval(kut);
 if(s&&s.h==='qaytdi'&&!s.olindi)return qaytdi(s);
 if(s&&s.h==='kut')return kutish(s);
 if(s&&s.h==='javob'&&(H.band||yangi(s)))return javob(s);
 if(!yetdi())return s&&s.h==='javob'?javob(s):qulf();
 if(H.joy===0){const b=oyna(yuz('Bu hafta joy qolmadi','Safir haftasiga 5 ta savolga javob beradi. Dushanba kuni yana ochiladi, pulingiz joyida turadi.')+tg('sqt','Tushunarli'));$('#sqt',b).onclick=yop;return}
 if($('#sqf'))return joyYoz();forma()}
function savolim(s){return`<div class="sqs"><small>Savolingiz · ${e_(s.biz)}</small><p>${s.gap?e_(s.gap):'🎙 Ovozli savol'}</p></div>`}
function kutish(s,yn){const b=oyna(yuz(yn?'Savolingiz yuborildi!':'Safir savolingizni oldi',`Javob <b>${kun(s.end)}gacha</b> shu yerda chiqadi, Telegram’da ham xabar boradi. Javob bo‘lmasa, 1 mlrd qaytadi.`)+savolim(s)+tg('sqt','O‘yinga qaytish'));$('#sqt',b).onclick=yop;
 kut=setInterval(()=>{if(document.hidden)return;api({act:'holat'}).then(d=>{if(ov&&qabul(d)&&H.savol.h!=='kut')korsat()}).catch(()=>{})},20000)}
function qaytdi(s){const b=oyna(yuz('Pulingiz qaytdi','Safir bu safar javob bera olmadi. Uzr! 1 mlrd kassangizga qaytadi, xohlasangiz yana savol berasiz.')+(E().bor()?tg('sqt','1 mlrd ni olish'):'<p class="mizo"><b>Avval biznes boshlang, pul o‘sha kassaga tushadi.</b></p>'));
 const t=$('#sqt',b);if(t)t.onclick=()=>{t.disabled=true;let k=ls('bs_sqr');if(!k){k=kod();ls('bs_sqr',k)}
  api({act:'qaytar',k}).then(d=>{if(d.ok&&ls('bs_sqq')!==d.id){ls('bs_sqq',d.id);if(d.narx)E().ol(d.narx);tov('coin')}ls('bs_sqr',null);s.olindi=1;H.band=0;yop();E().chiz()}).catch(()=>{t.disabled=false;t.textContent='Internet yo‘q. Qayta urinish'})}}
/* ---------- JAVOB ---------- */
let AU=null,CT=null,SRC=null;
const jim=()=>{try{AU&&AU.pause()}catch(e){}try{SRC&&SRC.stop()}catch(e){}SRC=null;document.querySelectorAll('.sqp.on').forEach(x=>x.classList.remove('on'))};
const vaqt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
function javob(s){ls('bs_sqk',belgi(s));const bo=!H.band&&yetdi(),b=oyna(yuz('Safir Muhammad','Savolingizga javob')+savolim(s)+`<div class="sqj">${s.j.map((x,i)=>x.k==='t'?`<p>${e_(x.m)}</p>`:`<button class="sqp" data-o="${i}"><i></i><span><b>Ovozli javob</b><small>${vaqt(x.d||0)}</small></span></button>`).join('')}</div>`+(bo?tg('sqy','Yangi savol berish','ghost'):'')+tg('sqt','Rahmat!'));
 $('#sqt',b).onclick=yop;if(bo)$('#sqy',b).onclick=()=>H.joy===0?korsat():forma();b.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>chal(x,+x.dataset.o))}
const KESH={};
const js=(u)=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const ctx=()=>{const A=window.AudioContext||window.webkitAudioContext;CT=CT||new A();if(CT.state!=='running')CT.resume();return CT};
/* ogg/opus eski iPhone'da ochilmaydi: brauzer ocholmasa, lib/opus.js ochadi */
async function ochish(buf){const c=ctx();try{return await new Promise((ok,no)=>{const p=c.decodeAudioData(buf.slice(0),ok,no);if(p&&p.catch)p.catch(no)})}catch(e){
 if(!window['ogg-opus-decoder'])await js('lib/opus.js?v=1');const D=new window['ogg-opus-decoder'].OggOpusDecoder();await D.ready;const r=await D.decodeFile(new Uint8Array(buf));D.free();
 if(!r.samplesDecoded)throw 1;const a=c.createBuffer(r.channelData.length,r.samplesDecoded,r.sampleRate);r.channelData.forEach((x,i)=>a.getChannelData(i).set(x.subarray(0,r.samplesDecoded)));return a}}
async function chal(x,i){if(x.classList.contains('on'))return jim();jim();ctx();const k=H.savol.id+i,sm=x.querySelector('small');x.classList.add('on');
 try{if(!KESH[k]){sm.textContent='Yuklanmoqda…';const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign(asos(),{act:'ovoz',i}))});if(!r.ok)throw 1;KESH[k]=await ochish(await r.arrayBuffer())}
  sm.textContent=vaqt(KESH[k].duration);if(!x.isConnected||!x.classList.contains('on'))return;const n=ctx().createBufferSource();n.buffer=KESH[k];n.connect(CT.destination);n.onended=()=>{if(SRC===n){SRC=null;x.classList.remove('on')}};SRC=n;n.start()}
 catch(e){x.classList.remove('on');sm.textContent='Ochilmadi. Qayta bosing'}}
/* ---------- FORMA ---------- */
let YOZ=null,OV=null,TUR='yoz';                          /* YOZ: yozilayotgan ovoz, OV: tayyor {b,d} */
const joyYoz=()=>{const j=$('#sqjoy');if(j&&H)j.textContent=H.admin?'Siz egasisiz: sinov, pul yechilmaydi':H.joy!=null?`Bu hafta ${H.joy} ta joy qoldi`:''};
function forma(){let d={};try{d=JSON.parse(ls('bs_sqd')||'{}')}catch(e){}
 const b=oyna(`<div class="sqh"><i class="sqa"><img src="safir.webp?v=1" alt=""></i><span><b>Safirga savol</b><small id="sqjoy"></small></span></div><p class="sqi">Buni sizni o‘ylab qo‘shdim: <b>real hayotdagi</b> biznesingiz yoki ishingizdagi muammoni so‘rang.</p><form id="sqf">
 <label>Real biznesingiz yoki ishingiz<input id="sqbiz" maxlength="100" placeholder="Masalan: Urganchda kiyim do‘koni" value="${e_(d.biz)}"></label>
 <div class="sqt2"><button type="button" data-t="yoz">✍️ Yozaman</button><button type="button" data-t="ovoz">🎙 Gapiraman</button></div><div id="sqbl"></div>
 <label class="sqr"><input type="checkbox" id="sqrux" ${d.rux?'checked':''}><span>Ismimni aytmasdan, videoda misol qilsa bo‘ladi</span></label>
 <p class="sqe" id="sqe" role="alert"></p><button class="next" id="sqyub" style="animation:none">Yuborish · ${H&&H.admin?'sinov':'1 mlrd'}</button></form>`),el=q=>$(q,b);
 const saqla=()=>{d.biz=el('#sqbiz').value;if(el('#sqgap')){d.gap=el('#sqgap').value;d.sina=el('#sqsina').value}d.rux=el('#sqrux').checked?1:0;ls('bs_sqd',JSON.stringify(d))};
 const xt=(t,q)=>{el('#sqe').textContent=t||'';if(t){tov('loss');if(q&&el(q))el(q).focus()}};
 const blok=()=>{b.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===TUR));
  if(TUR==='yoz'){el('#sqbl').innerHTML=`<label>Muammo nimada?<textarea id="sqgap" rows="4" maxlength="700" placeholder="Raqam bilan yozsangiz, javob aniqroq bo‘ladi">${e_(d.gap)}</textarea></label><label>Nimani sinab ko‘rdingiz? <small>shart emas</small><textarea id="sqsina" rows="2" maxlength="500">${e_(d.sina)}</textarea></label>`}
  else{el('#sqbl').innerHTML=`<div class="sqz">${YOZ?`<button type="button" class="sqmic on" id="sqmic" aria-label="To‘xtatish"><i></i></button><b id="sqv">0:00</b><small>Tugatish uchun bosing</small>`:OV?`<div class="sqok"><audio id="sqau" controls src="${OV.u}"></audio><button type="button" class="ghost sm" id="sqqa">Qayta yozish</button></div>`:`<button type="button" class="sqmic" id="sqmic" aria-label="Ovoz yozish">🎙</button><b>Bosib, gapiring</b><small>2 daqiqagacha vaqtingiz bor, shoshilmang. Muammo nimada va nimani sinab ko‘rdingiz?</small>`}</div>`;
   const m=el('#sqmic');if(m)m.onclick=()=>YOZ?toxta():yoz();const q=el('#sqqa');if(q)q.onclick=()=>{OV=null;blok()}}};
 async function yoz(){xt('');jim();let st;try{if(!window.MediaRecorder)throw 1;st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){return xt('Mikrofon ochilmadi. Telefon sozlamalarida Telegram’ga mikrofon ruxsatini bering yoki savolni yozing.')}
  if(!ov||TUR!=='ovoz'){st.getTracks().forEach(t=>t.stop());return}
  const C=[],R=new MediaRecorder(st),y=YOZ={R,st,t0:Date.now(),tashla:0};R.ondataavailable=e=>e.data&&e.data.size&&C.push(e.data);
  R.onstop=async()=>{clearInterval(y.iv);st.getTracks().forEach(t=>t.stop());if(YOZ===y)YOZ=null;if(y.tashla)return;BAND=1;el('#sqbl').innerHTML='<div class="sqz"><b>Tayyorlanmoqda…</b></div>';
   try{const r=await mp3(await new Blob(C,{type:R.mimeType}).arrayBuffer());if(r.d<2)xt('Juda qisqa chiqdi. Qayta yozing.');else OV={b:r.b,d:r.d,u:URL.createObjectURL(r.b)}}catch(e){xt('Ovoz yozilmadi. Qayta urinib ko‘ring yoki savolni yozing.')}BAND=0;if(ov)blok()};
  ctx();R.start(500);blok();y.iv=setInterval(()=>{const n=(Date.now()-y.t0)/1000,v=$('#sqv');if(v)v.textContent=vaqt(n)+' / '+vaqt(SEK);if(n>=SEK)toxta()},250)}
 b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{if(YOZ||BAND)return;saqla();TUR=x.dataset.t;xt('');blok()});b.oninput=()=>{saqla();xt('')};
 el('#sqf').onsubmit=e=>{e.preventDefault();if(BAND)return;if(YOZ)return xt('Avval ovoz yozishni tugating.');saqla();const biz=d.biz.trim(),gap=(d.gap||'').trim();
  if(biz.length<2)return xt('Biznesingiz yoki ishingizni yozing.','#sqbiz');
  if(TUR==='yoz'&&gap.length<10)return xt('Muammoni biroz batafsil yozing.','#sqgap');if(TUR==='ovoz'&&!OV)return xt('Savolingizni ovozda ayting.');
  if(!(H&&H.admin)&&pul()<NARX)return qulf();
  let n=ls('bs_sqn');if(!n){n=kod();ls('bs_sqn',n)}const f=new FormData(),A=Object.assign(asos(),{nonce:n,biz,ruxsat:d.rux?'1':'0'},TUR==='yoz'?{gap,sina:d.sina||''}:{});for(const k in A)f.append(k,A[k]);if(TUR==='ovoz')f.append('ovoz',OV.b,'savol.mp3');
  const t=el('#sqyub'),t0=t.textContent;t.disabled=true;t.textContent='Yuborilmoqda…';BAND=1;xt('');
  fetch(API,{method:'POST',body:f}).then(r=>r.json()).then(r=>{BAND=0;if(!r.ok){t.disabled=false;t.textContent=t0;if(r.xato)ls('bs_sqn',null);if(r.xato==='hafta'){H.joy=0;return korsat()}
    return xt(r.reason?'Obunangiz tugagan ko‘rinadi. O‘yinni qayta oching.':r.xato==='oy'?'Bu oy savol bergansiz. Keyingisi kelasi oyda.':r.xato==='ovoz'?'Ovoz to‘g‘ri kelmadi. Qayta yozing.':'Yuborilmadi. Birozdan keyin qayta urinib ko‘ring.')}
   H.savol=r.savol;H.band=1;yech(r.savol);ls('bs_sqd',null);OV=null;tov('up');kutish(r.savol,1);E().chiz()})
  .catch(()=>{BAND=0;t.disabled=false;t.textContent=t0;xt('Internet uzildi. Qayta bosing, savol ikki marta ketmaydi.')})};
 blok();joyYoz()}
function toxta(tashla){const y=YOZ;if(!y)return;if(tashla){y.tashla=1;YOZ=null}try{y.R.stop()}catch(e){}}
/* istalgan yozuv (webm, mp4) → mono mp3: Telegram'da oddiy ovozli xabar bo'lib ochiladi */
async function mp3(buf){if(!window.lamejs)await js('lib/lame.js?v=1');const a=await ochish(buf),R=16000,O=window.OfflineAudioContext||window.webkitOfflineAudioContext,d=Math.min(a.duration,SEK+1);
 let pc,sr=R;try{const o=new O(1,Math.ceil(d*R),R),s=o.createBufferSource();s.buffer=a;s.connect(o.destination);s.start();pc=(await o.startRendering()).getChannelData(0)}catch(e){pc=a.getChannelData(0).subarray(0,Math.floor(d*a.sampleRate));sr=a.sampleRate}
 let mx=0;for(let i=0;i<pc.length;i++)mx=Math.max(mx,Math.abs(pc[i]));const g=mx>.01?Math.min(4,.9/mx):1,I=new Int16Array(pc.length);for(let i=0;i<pc.length;i++)I[i]=Math.max(-1,Math.min(1,pc[i]*g))*32767;
 const m=new lamejs.Mp3Encoder(1,sr,sr>24000?64:32),C=[];for(let i=0;i<I.length;i+=1152){const x=m.encodeBuffer(I.subarray(i,i+1152));if(x.length)C.push(x)}const z=m.flush();if(z.length)C.push(z);return{b:new Blob(C,{type:'audio/mpeg'}),d}}
window.sqYangi=()=>yangila(1);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)yangila()});

document.head.insertAdjacentHTML('beforeend',`<style>
.sqc{display:flex;align-items:center;gap:12px;width:100%;margin:14px 0 0;padding:11px 14px;border:3px solid #111;border-radius:16px;background:#fff;color:#111;text-align:left;box-shadow:4px 4px 0 #111}.sqc>span{flex:1;min-width:0}.sqc b{display:block;font-size:17px;font-weight:900;line-height:1.2}.sqc small{display:block;font-size:13.5px;line-height:1.3;color:#5d564c;margin-top:2px}.sqc.tola{background:var(--y)}.sqc.tola small,.sqc.yon small{color:#111}
.sqa{flex:none;width:52px;height:52px;border-radius:50%;padding:3px;background:conic-gradient(from 210deg,#f9ce34,#ee2a7b,#6228d7,#ee2a7b,#f9ce34)}.sqa img,.sqo .sqa img{display:block;margin:0;box-sizing:border-box;width:100%;height:100%;border-radius:50%;border:2px solid #fff;object-fit:cover;background:#fff}
.sqb{display:block;height:10px;margin-top:7px;border:2px solid #111;border-radius:9px;background:#f4efe4;overflow:hidden}.sqb i{display:block;height:100%;background:var(--y)}
.sqo{position:relative;padding:20px 16px 16px}.sqo .sqxx{position:absolute;right:10px;top:10px;z-index:2}.sqo .sqm{width:92px;height:92px;padding:4px}.sqo .mizo{font-size:16px;line-height:1.4;text-wrap:pretty}
.sqn{padding:12px;border:3px solid #111;border-radius:14px;background:#f4efe4;margin-bottom:6px}.sqn>b{font-size:24px;font-weight:900;line-height:1.1}.sqn b small{font-size:16px;font-weight:700}.sqn>small{display:block;margin-top:7px;font-size:14px;line-height:1.35}
.sqs{border-left:4px solid var(--y);padding:2px 0 2px 11px;text-align:left;margin:0 0 6px}.sqs small{font-size:13px;color:#6b655a}.sqs p{margin:1px 0 0;font-size:14.5px;line-height:1.35;max-height:5.5em;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}
.sqj{text-align:left;max-height:42vh;overflow:auto}.sqj p{margin:8px 0;padding:12px 14px;border:2.5px solid #111;border-radius:4px 16px 16px 16px;background:#fff8dc;font-size:16.5px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.sqp{display:flex;align-items:center;gap:12px;width:100%;margin:8px 0;padding:10px 14px;border:2.5px solid #111;border-radius:4px 16px 16px 16px;background:#fff8dc;color:#111;text-align:left}.sqp i{flex:none;width:46px;height:46px;border-radius:50%;background:#111;display:grid;place-items:center}.sqp i:after{content:"";border-left:15px solid var(--y);border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:4px}.sqp.on i:after{border:0;margin:0;width:15px;height:15px;background:var(--y);border-radius:2px}.sqp b{display:block;font-weight:900}.sqp small{font-size:14px}
.sqh{display:flex;align-items:center;gap:11px;text-align:left;padding-right:44px;margin-bottom:6px}.sqh b{display:block;font-size:20px;font-weight:900;line-height:1.15}.sqh small{font-size:14px;color:#6b655a}
.sqi{margin:0;padding:9px 12px;border-radius:4px 14px 14px 14px;background:#fff0b8;color:#111;text-align:left;font-size:14.5px;line-height:1.35}.sqo form{text-align:left}.sqo label{display:block;font-weight:700;font-size:15px;margin-top:9px}.sqo label small{font-weight:500;color:#6b655a}.sqo input:not([type=checkbox]),.sqo textarea{display:block;width:100%;margin-top:4px;padding:10px 12px;border:2.5px solid #111;border-radius:12px;background:#fff;color:#111;font:500 16px/1.35 Rubik,Arial,sans-serif;resize:none}.sqo input::placeholder,.sqo textarea::placeholder{color:#77705f}.sqo input:focus,.sqo textarea:focus{outline:3px solid var(--y)}
.sqt2{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:11px}.sqt2 button{min-height:44px;padding:4px;border:2.5px solid #111;border-radius:12px;background:#fff;color:#111;font-weight:800;font-size:14.5px}.sqt2 [aria-pressed=true]{background:var(--y)}
.sqz{display:grid;justify-items:center;align-content:center;gap:5px;min-height:168px;margin-top:9px;padding:12px;border:2.5px dashed #6b655a;border-radius:14px;text-align:center}.sqz b{font-size:18px;font-weight:900;font-variant-numeric:tabular-nums}.sqz small{font-size:14px;line-height:1.3;color:#5d564c}
.sqmic{width:74px;height:74px;border:3px solid #111;border-radius:50%;background:var(--y);font-size:32px;line-height:1;display:grid;place-items:center;padding:0}.sqmic.on{background:#c4382b;animation:mgap .7s ease-in-out infinite alternate}.sqmic.on i{width:24px;height:24px;border-radius:4px;background:#fff}.sqok{width:100%;display:grid;gap:10px;justify-items:center}.sqok audio{width:100%}
.sqo .sqr{display:flex;align-items:center;gap:10px;font-weight:500;line-height:1.25;min-height:44px;margin-top:6px}.sqr input{flex:none;width:24px;height:24px;accent-color:#111}.sqe{margin:2px 0 0;color:#b3261e;font-weight:700;font-size:14.5px;line-height:1.3}.sqe:empty{display:none}.sqo #sqyub{margin-top:8px}
@media (max-height:720px){.sqo{padding:12px 14px}.sqo .sqxx{top:8px}.sqh{margin-bottom:5px}.sqh .sqa{width:42px;height:42px}.sqi{padding:7px 10px;font-size:14px;line-height:1.3}.sqo label{margin-top:6px;font-size:14.5px}.sqo input:not([type=checkbox]),.sqo textarea{padding:7px 10px;margin-top:2px}#sqgap{height:76px}#sqsina{height:40px}.sqt2{margin-top:8px}.sqz{min-height:150px;padding:8px}}
</style>`);
})();
