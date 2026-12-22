/* Bozor sinovi: RAQIB. Har biznesning o'z raqibi bor: nomi, fe'li va yurishlari shu faylda.
   Yurish: say = raqib gapi; ok(c) = o'yinchi zarbani qaytara oladimi; h/b = [matn, o'yinchiga ta'sir, raqibga ta'sir] (h: zarba tegdi, b: qaytarildi).
   Ta'sir: [pul, mijoz, ishonch]. c = {p,m,q, net, streak, narx, passiv, share} */
window.RAQIB=(()=>{
const NAMES={
"Kofexona":"Barista Club","Restoran":"Shohona Taom","Somsaxona":"Tandir Usta","Pitsa va fastfud":"Tezkor Pitsa","Osh markazi":"Zarcha Osh","To‘yxona":"Oq Saroy","Nonvoyxona":"Issiq Non","Qandolat va tort sexi":"Shirin Dunyo","Shashlikxona":"Cho‘g‘ Kabob","Yetkazib berish oshxonasi":"Uchqur Taom","Choyxona":"Ko‘k Choynak",
"Ayollar kiyimi":"Nafis Libos","Erkaklar kiyimi":"Janob Style","Bolalar kiyimi":"Bijir Kids","Kosmetika":"Oyna Beauty","Aksessuar va zargarlik":"Yaltiroq","Uy tekstili":"Mayin Uy","Sport ozuqasi":"Polvon Fit","Qo‘l mehnati buyumlari":"Oltin Igna","Uzum Market sotuvchisi":"Hammasi Bor","Xitoydan mahsulot keltiruvchi":"Ipak Kargo",
"Minimarket":"Qo‘shni Market","Uy-ro‘zg‘or texnikasi":"Texno Uy","Telefon do‘koni":"Mobil Dunyo","Mebel salon":"Yangi Mebel","Qurilish mollari do‘koni":"Usta Bozor","Gul do‘koni":"Lola Gul","Kitob do‘koni":"Varaq","O‘yinchoq do‘koni":"Quvnoq Ayiq","Dorixona":"Shifo Plus","Optika":"Tiniq Ko‘z",
"Ayollar go‘zallik saloni":"Malika Salon","Barbershop":"Ustara","Manikyur studiyasi":"Pushti Tirnoq","Kosmetolog":"Yosh Teri","Fitnes zal":"Temir Zal","Yoga studiyasi":"Sokin Nafas","Massaj saloni":"Yengil Tana","Sauna va hammom":"Issiq Bug‘","Tatu studiyasi":"Qora Siyoh","Kipriklar studiyasi":"Uzun Kiprik",
"Ingliz tili markazi":"Speak Up","IT kurslari":"Kod Maktabi","Matematika repetitori":"Aniq Javob","Abituriyentlar markazi":"Grant Yo‘li","Xususiy bog‘cha":"Quyoshcha","Robototexnika to‘garagi":"Robo Klub","Haydovchilik maktabi":"Yashil Chiroq","Onlayn kurs muallifi":"Guru Online","Rus tili kurslari":"Bukvar","Shaxmat maktabi":"Shoh va Mot",
"Tish klinikasi":"Oq Tish","Xususiy poliklinika":"Sog‘lom Hayot","Laboratoriya":"Aniq Tahlil","Ko‘z klinikasi":"Nur Klinika","Bolalar shifokori":"Doktor Ayiq","Psixolog":"Yengil Qalb","Veterinar klinika":"To‘rt Oyoq","Fizioterapiya markazi":"Harakat","Diagnostika markazi":"Skaner Med","Uyga hamshira chaqirish":"Oq Xalat",
"Avtoservis":"Usta Motor","Avtomoyka":"Yaltir Avto","Avtosalon":"Yangi G‘ildirak","Ehtiyot qismlar do‘koni":"Detal Bor","Shina markazi":"Mustahkam Shina","Avto tyuning":"Turbo","Avto ijara":"Kalit Sizda","Taksi xizmati":"Chopqir Taksi","Detayling studiyasi":"Oyna Kuzov","O‘quv mashinasi ijarasi":"Ikkinchi Pedal",
"Uy ta'miri brigadasi":"Tez Ta'mir","Oshxona mebeli":"Chiroyli Oshxona","Plastik oyna":"Issiq Oyna","Konditsioner o‘rnatish":"Salqin Uy","Elektrik xizmati":"Uchqun","Santexnik xizmati":"Quruq Pol","Interyer dizayn studiyasi":"Chizma","Ko‘chmas mulk agentligi":"Kalit va Uy","Qurilish kompaniyasi":"Baland Qurilish","Quyosh panellari":"Quyosh Kuchi",
"Kimyoviy tozalash":"Dog‘siz","Uy tozalash xizmati":"Top-toza","To‘y fotografi":"Yorqin Kadr","Videograf":"Kino Kadr","To‘y tashkilotchisi":"Yor-yor","Ko‘chish va yuk tashish":"Yuk Ketdi","Kiyim tikish atelyesi":"Chaqqon Igna","Telefon ta'miri":"Ekran Usta","Buxgalteriya xizmati":"Balans","Yuridik maslahat":"Qonun Yo‘li",
"Turagentlik":"Oq Qanot","Mehmonxona":"Shirin Uyqu","Mehmon uyi":"Bog‘li Hovli","Dam olish oromgohi":"Tog‘ Havosi","Bolalar o‘yin markazi":"Sakra-sakra","Kinoteatr":"Katta Ekran","Kvest xonasi":"Qulf","Bouling va bilyard":"Straik","Umra va haj xizmati":"Safar Barakot","Ekskursiya xizmati":"Karvon Tur"};
/* Raqib fe'li: qaysi yurishni ko'proq yaxshi ko'radi */
const TYPES=[
 {id:'arzonchi',w:{narx:4,sovga:3,demping:4},hi:"Xush kelibsiz, qo‘shni. Uzoq turmaysiz!"},
 {id:'shovqinchi',w:{reklama:4,filial:3,yirik:2,ijara:2},hi:"Bu shaharda faqat bitta nom qoladi. Meniki!"},
 {id:'ayyor',w:{nusxa:3,xodim:3,hamkor:3,sharh:3,soxta:3,tekshiruv:3},hi:"Sizni ancha oldin kuzata boshlaganman…"}];
/* IZ: raqib zarbasidan keyin biznesda bir necha qadam qoladigan asorat. f(fx) har qaror natijasini o'zgartiradi. */
const IZ={
 narx:{t:'Narx urushi',d:'har qadam kassadan 2 mln ketadi, kirim kamayadi',f:([p,m,q])=>[(p>0?Math.round(p*.5):p)-2,m,q]},
 mish:{t:'Mish-mish',d:'har qadam ishonch 3 ga tushadi',f:([p,m,q])=>[p,m,q-3]},
 xodim:{t:'Kuchsiz jamoa',d:'yangi mijozlar yarmiga kamayadi',f:([p,m,q])=>[p,m>0?Math.round(m*.5):m-2,q]},
 ijara:{t:'Bosim ostida',d:'har qadam 3 mln ortiqcha xarajat',f:([p,m,q])=>[p-3,m,q]},
 reklama:{t:'Raqib soyasi',d:'har qadam 6 ta mijoz unga o‘tadi',f:([p,m,q])=>[p,m-6,q]},
 tovar:{t:'Ta’minot uzilishi',d:'kirim yarmiga tushadi, 3 ta mijoz ketadi',f:([p,m,q])=>[p>0?Math.round(p*.5):p-1,m-3,q]}};
const M=[
{id:'narx',iz:['narx',3],say:"Narxni yana tushirdim!",w:c=>c.narx?9:2,ok:c=>c.q>=62,
 h:["Narxni siznikidan past qildi. Sizga hali o‘rganmagan mijozlar o‘sha tomonga o‘tdi.",[0,-15,0],[-5,12,0]],
 b:["Narxni siznikidan past qildi. Lekin mijozlaringiz sizga ishonadi va ko‘pi qoldi. Arzonlik uning o‘z kassasini yedi.",[0,-2,2],[-9,3,-3]]},
{id:'demping',iz:['narx',4],say:"Tannarxidan ham arzon! Chidaysizmi?",w:c=>c.p<30?5:2,ok:c=>c.q>=68||c.p>=62,
 h:["Tannarxidan past narx qo‘ydi. Sizning kassangiz bunga chidamasligini biladi va kutyapti.",[-2,-18,-2],[-14,20,2]],
 b:["Tannarxidan past narx qo‘ydi. Siz qimirlamadingiz va u har kuni o‘z pulini yoqyapti.",[0,-3,3],[-18,6,-3]]},
{id:'reklama',iz:['reklama',2],say:"Endi hamma joyda men!",w:c=>c.passiv?5:3,ok:c=>c.q>=64||c.m>=110,
 h:["Blogerlar va bannerlarga katta pul tikdi. Odamlar endi avval uni eslaydi.",[0,-13,-2],[-8,16,3]],
 b:["Reklamaga katta pul tikdi. Lekin sizni mijozlaringizning o‘zi tavsiya qilyapti, reklama kutilgan natijani bermadi.",[0,3,2],[-11,4,0]]},
{id:'nusxa',iz:['reklama',1],say:"G‘oyangiz zo‘r ekan, oldim!",w:c=>c.net>3?6:1,ok:c=>c.streak>=2,
 h:["Oxirgi qaroringizni aynan ko‘chirib oldi. Farqingiz kamaydi, mijozlarning bir qismi bo‘lindi.",[0,-10,-2],[-3,10,2]],
 b:["Oxirgi qaroringizni ko‘chirib oldi. Ammo siz bir qadam oldindasiz, odamlar asli kimniki ekanini biladi.",[0,5,3],[-5,1,-4]]},
{id:'soxta',iz:['mish',3],say:"Nomimiz o‘xshashmi? Tasodif!",w:c=>2,ok:c=>c.q>=69,
 h:["Nomingizga o‘xshash joy ochib, yomon xizmat ko‘rsatyapti. Shikoyatlar esa sizga kelyapti.",[0,-7,-8],[-6,9,0]],
 b:["Nomingizga o‘xshash joy ochdi. Mijozlaringiz farqni darrov bilib, boshqalarni ham ogohlantirdi.",[0,4,4],[-9,-2,-9]]},
{id:'xodim',iz:['xodim',3],say:"Eng zo‘r xodimingiz endi menda!",w:c=>c.ly<45?7:c.p<35?5:3,ok:c=>c.p>=46||c.ly>=72,
 h:["Eng yaxshi xodimingizga ko‘proq maosh va’da qildi. Uni ushlab qolishga pulingiz yetmadi.",[-3,-7,-5],[-4,8,4]],
 b:["Eng yaxshi xodimingizni chaqirdi. Kassadagi pul va yaxshi munosabat ish berdi: u qoldi.",[-4,0,4],[-1,0,-2]]},
{id:'sharh',iz:['mish',3],say:"Sharhlarni o‘qidingizmi? Kuldim.",w:c=>c.q<50?5:2,ok:c=>c.q>=66,
 h:["Siz haqingizda yomon sharhlar paydo bo‘ldi. Izi raqibga olib boradi, lekin odamlar ikkilanib qoldi.",[0,-8,-8],[-1,7,0]],
 b:["Siz haqingizda soxta sharhlar tarqatdi. Doimiy mijozlaringiz o‘zi himoya qildi, uyat unga qoldi.",[0,6,4],[-2,-8,-10]]},
{id:'tekshiruv',iz:['ijara',2],say:"Tekshiruvchilarga choy damlang.",w:c=>c.q<60?3:2,ok:c=>c.q>=67,
 h:["Ustingizdan imzosiz shikoyat yozdi. Tekshiruv uch kun davom etdi, savdo to‘xtab turdi.",[-5,-6,-4],[-2,7,0]],
 b:["Ustingizdan imzosiz shikoyat yozdi. Hammasi joyida chiqdi, natijani eshikka osib qo‘ydingiz.",[-1,3,6],[-2,-2,-5]]},
{id:'ijara',iz:['ijara',4],say:"Binongizni sotib oldim. Endi egasi men!",w:c=>c.p<40?4:2,ok:c=>c.p>=52,
 h:["Siz ijarada turgan binoni sotib olib, ijarani oshirdi. Rad etishga pulingiz yetmaydi.",[-6,-2,-1],[-10,5,2]],
 b:["Binoni sotib olmoqchi bo‘ldi. Kassangizda pul bor edi, egasi bilan uzoq muddatli shartnoma tuzib ulgurdingiz.",[-5,0,3],[-3,0,-3]]},
{id:'filial',iz:['reklama',3],say:"Yana bitta joy ochdim!",w:c=>c.passiv?7:2,ok:c=>c.m>=110,
 h:["Siz kutib turganingizda u kengaydi va bo‘sh turgan hududni egalladi.",[0,-13,-2],[-9,18,3]],
 b:["Kengayishga katta pul sarfladi. Lekin atrofdagilar allaqachon sizning mijozingiz, yangi joyi bo‘sh turibdi.",[0,2,1],[-16,2,-3]]},
{id:'yirik',iz:['tovar',2],say:"Eng katta mijozingiz menga o‘tdi!",w:c=>c.m>=60?4:1,ok:c=>c.net>3&&c.q>=58||c.q>=72,
 h:["Eng ko‘p xarid qiladigan mijozingizni uchrashuvga chaqirib, o‘ziga olib ketdi.",[-6,-10,-3],[-4,12,3]],
 b:["Eng katta mijozingizga taklif berdi. Mijoz esa taklifni sizga o‘zi ko‘rsatdi va qoldi.",[1,2,5],[-3,-1,-4]]},
{id:'hamkor',iz:['tovar',3],say:"Hamkoringiz endi men bilan!",w:c=>2,ok:c=>c.q>=65||c.p>=54,
 h:["Eng foydali hamkoringizga yaxshiroq shart taklif qildi. Hamkor ketdi, xarajatingiz oshdi.",[-5,-5,-2],[-3,8,2]],
 b:["Hamkoringizni o‘ziga og‘dirmoqchi bo‘ldi. U siz bilan ishlash ishonchliroq dedi va qoldi.",[1,0,3],[-3,0,-2]]},
{id:'sovga',iz:['reklama',2],say:"Har bir mijozga sovg‘a!",w:c=>3,ok:c=>c.net>3&&c.q>=52,
 h:["Har xaridga sovg‘a bera boshladi. Mijozlaringiz bir ko‘rib kelaylik deb o‘sha tomonga ketdi.",[0,-12,0],[-6,13,1]],
 b:["Har xaridga sovg‘a bera boshladi. Odamlar sovg‘ani olib, yana sizga qaytdi.",[0,2,1],[-9,2,0]]},
{id:'ikki',iz:['narx',3,'mish',2],say:"Bugun ikkita zarba. Marhamat!",w:c=>c.share>=58?8:c.y>1?3:0,ok:c=>c.q>=72&&c.p>=40,
 h:["Bir kunda ham narxni tushirdi, ham siz haqingizda gap tarqatdi. Qaysi biriga javob berishni bilmay qoldingiz.",[-3,-16,-7],[-9,15,0]],
 b:["Bir kunda ham narxni tushirdi, ham gap tarqatdi. Ishonch va zaxira borligi uchun ikkalasi ham sizni qulatmadi.",[-1,-3,3],[-13,2,-7]]},
{id:'xato',say:"Bu… bu bo‘lishi mumkin emas!",w:c=>c.streak>=3?5:c.streak>=2?2:0,ok:c=>true,
 h:["",[0,0,0],[0,0,0]],
 b:["Sizga yetib olaman deb bajara olmaydigan va’da berdi. Xafa bo‘lgan mijozlari sizga keldi.",[2,12,2],[-6,-18,-10]]}];
const GAP=["Ha-ha-ha! Bozor torlik qilyaptimi?","Mijozlaringizdan salom!","Narxingizni ko‘rib, mo‘ylovim titradi","Men hali ovqatlanib ham bo‘lmadim, siz esa charchadingiz","Yaxshi joy ekan. Qachon bo‘shatasiz?","Men mehribonman. Faqat o‘zimga.","Xodimlaringizga ish kerakmi? Menda bor","Qornim katta, bozor esa undan ham mazali","Raqibsiz zerikib qolardingiz, rahmat aytmaysizmi?"];
const RED={onlayn:1,talim:1,turizm:1};
const sc=s=>s[0]*.6+s[1]*.08+s[2]*.4,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const share=(me,r)=>{const a=Math.pow(Math.max(5,sc(me)),1.5),b=Math.pow(Math.max(5,sc(r)),1.5);return clamp(Math.round(100*a/(a+b)),4,96)};
return{NAMES,GAP,M,TYPES,IZ,share,
 create(b,k,y=1){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const T=pick(TYPES);
  /* 10 vaziyatdan 4 tasida yuradi: birinchisi doim 2-vaziyatda (demo o'yinchi ham ko'rsin) */
  return{name:NAMES[b.name]||'Raqib',type:T,hi:T.hi,color:RED[k]?'#b8372b':'#2f62ad',st:[Math.min(75,43+4*y),Math.min(220,95+15*y),Math.min(72,49+3*y)],prev:null,turns:new Set([1,3,5,7].concat(y>=2?[8]:[]).concat(y>=4?[4]:[])),used:new Set()}},
 /* har qarordan keyin bozor ozgina siljiydi: siz yutgan mijozning bir qismi raqibdan keladi */
 drift(R,fx){R.prev=R.st.slice();const n=fx[0]*.6+fx[1]*.08+fx[2]*.4;
  R.st=[clamp(R.st[0]+(n<0?2:0),1,95),Math.max(0,R.st[1]+6-Math.round(clamp(fx[1],-40,40)*.25)),clamp(R.st[2]+(n>3?-1:n<-3?2:0),5,95)]},
 move(R,c){
  let L=M.filter(m=>!R.used.has(m.id));if(!L.length)L=M;
  const w=L.map(m=>{const x=m.w(c);return x?x+(R.type.w[m.id]||0):0});let t=Math.random()*w.reduce((a,x)=>a+x,0),i=0;while(i<L.length-1&&(t-=w[i])>=0)i++;
  if(!w[i])i=w.findIndex(x=>x>0);
  const m=L[i];R.used.add(m.id);/* yillar o'tgan sari himoyalanish qiyinlashadi */
  const e=Math.min(16,4*((c.y||1)-1)),ok=m.ok(Object.assign({},c,{p:c.p-e,q:c.q-e,m:c.m-4*e})),A=ok?m.b:m.h,rv=A[2];let text=A[0],me=A[1],gone=null;
  /* zarba kuchi: yil sayin oshadi; bozorda oldinda bo'lsangiz, u jahl bilan uradi */
  if(!ok){const k=(1+.07*((c.y||1)-1))*(c.share>=60?1.25:1);me=me.map(x=>Math.round(x*k))}
  if(!ok&&c.guard)me=me.map(x=>x<0?Math.round(x*(1-c.guard)):x);
  if(m.id==='xodim'&&!ok&&c.staff&&c.staff.length){gone=c.staff.slice().sort((a,b)=>a[3]-b[3])[0];text=gone[0]+'ga ko‘proq maosh va’da qilib, o‘ziga olib ketdi. Uni ushlab qolishga pulingiz yetmadi.'}
  R.prev=R.st.slice();R.st=[clamp(R.st[0]+rv[0],1,95),Math.max(0,R.st[1]+rv[1]),clamp(R.st[2]+rv[2],5,95)];
  const iz=[];if(!ok&&m.iz)for(let j=0;j<m.iz.length;j+=2)iz.push([m.iz[j],Math.max(1,m.iz[j+1]-(c.guard>=.3?1:0))]);
  return{id:m.id,ok,text,gone,iz,say:m.say,fx:[c.p>3?Math.max(me[0],3-c.p):Math.max(0,me[0]),Math.max(-c.m,me[1]),clamp(c.q+me[2],0,100)-c.q]}}
}})();
