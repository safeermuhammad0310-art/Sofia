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
 narx:{t:'Narx urushi',d:'har oy kassadan 2 mln ketadi, kirim kamayadi',f:([p,m,q])=>[(p>0?Math.round(p*.5):p)-2,m,q]},
 mish:{t:'Mish-mish',d:'har oy ishonch 3 ga tushadi',f:([p,m,q])=>[p,m,q-3]},
 xodim:{t:'Kuchsiz jamoa',d:'yangi mijozlar yarmiga kamayadi',f:([p,m,q])=>[p,m>0?Math.round(m*.5):m-2,q]},
 ijara:{t:'Bosim ostida',d:'har oy 3 mln ortiqcha xarajat',f:([p,m,q])=>[p-3,m,q]},
 reklama:{t:'Raqib soyasi',d:'har oy 6 ta mijoz unga o‘tadi',f:([p,m,q])=>[p,m-6,q]},
 tovar:{t:'Ta’minot uzilishi',d:'kirim yarmiga tushadi, 3 ta mijoz ketadi',f:([p,m,q])=>[p>0?Math.round(p*.5):p-1,m-3,q]},
 /* sys: qaror natijasiga emas, oylik hisobga ta'sir qiladi */
 efir:{t:'Efir band',d:'reklamangiz ikki barobar kam mijoz keltiradi',sys:1,f:x=>x},
 xom:{t:'Xomashyo qimmat',d:'xomashyo 70% qimmatlashdi',sys:1,f:x=>x}};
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
{id:'bloger',v:9,sys:'bloger',say:"Blogeringizni sotib oldim. Endi u meni maqtaydi!",w:c=>c.ads.some(x=>x==='bloger'||x==='mikro')?9:0,ok:c=>c.p>=60&&c.q>=60,
 h:["Siz pul to‘lagan blogerga ikki barobar ko‘p berdi. Reklamangiz to‘xtadi, bloger endi uni maqtayapti.",[0,-7,-3],[-4,10,2]],
 b:["Blogeringizni sotib olmoqchi bo‘ldi. Siz oldindan shartnoma qilib qo‘ygan edingiz, bloger rad etdi.",[0,3,3],[-3,0,-2]]},
{id:'efir',v:5,iz:['efir',3],say:"Televizorda ham endi men turibman!",w:c=>c.ads.length?7:1,ok:c=>c.q>=74,
 h:["Siz reklama bergan joylarning hammasida endi u ham bor, faqat kattaroq. Sizning reklamangiz ko‘rinmay qoldi.",[0,-8,-1],[-8,12,2]],
 b:["Reklamada sizni bosib ketmoqchi bo‘ldi. Odamlar ikkalasini ko‘rdi, lekin ishonganini tanladi.",[0,4,2],[-7,2,0]]},
{id:'sherik',v:11,sys:'sherik',say:"Sherigingiz bilan gaplashdim. U endi men tomonda.",w:c=>c.hm.length?9:0,ok:c=>c.q>=76,
 h:["Hamkoringizga yaxshiroq shart taklif qildi. Shartnoma qattiq emas edi, u ketdi.",[-2,-5,-3],[-3,8,2]],
 b:["Hamkoringizni og‘dirmoqchi bo‘ldi. U buni darrov sizga aytib berdi.",[0,2,4],[-2,0,-3]]},
{id:'xom',v:7,iz:['xom',3],say:"Xomashyoning hammasini oldim. Sizga qolmadi!",w:c=>c.m>=45?5:1,ok:c=>c.hm0.includes('taminot'),
 h:["Bozordagi xomashyoni oldindan sotib oldi. Endi siz uni qimmatga, uning o‘zidan olasiz.",[-3,-4,0],[-3,6,1]],
 b:["Xomashyoni sotib olib qo‘ydi. Sizning yetkazuvchingiz esa va’dasida turdi, narx o‘zgarmadi.",[0,2,2],[-5,0,0]]},
{id:'fitna',v:8,sys:'fitna',say:"Xodimlaringiz orasiga gap tashladim. Kuzatib turing!",w:c=>c.staff.length>1?6:0,ok:c=>c.ly>=68,
 h:["Xodimlaringizga “boshliq kimnidir bo‘shatmoqchi ekan” degan gap yetkazdi. Jamoada hech kim bir-biriga ishonmay qoldi.",[0,-4,-3],[0,5,1]],
 b:["Jamoangiz orasiga gap tashladi. Ular bunga kulib, o‘zingizga aytib berishdi.",[0,2,3],[0,0,-3]]},
{id:'tuzoq',v:3,iz:['narx',2],say:"Bu tuzoq edi. Siz esa tushdingiz!",w:c=>c.narx?14:0,ok:c=>c.p>=65,
 h:["Narxni tushirishingizni kutib turgan ekan. Mahsulotingizni arzonga ko‘tara olib, o‘z do‘konida qimmatga sotdi.",[-6,-6,-2],[6,8,1]],
 b:["Arzon narxingizdan foydalanmoqchi bo‘ldi. Siz bir kishiga beriladigan miqdorni cheklab qo‘ygan edingiz.",[1,3,2],[-3,0,0]]},
{id:'pistirma',v:4,iz:['mish',2,'reklama',2],say:"Uzoq jim turdim. Endi hisob-kitob vaqti!",w:c=>c.bl?12:0,ok:c=>c.q>=80&&c.p>=50,
 h:["O‘tgan safar yutqazganini eslab qolgan. Bu safar gap ham tarqatdi, yoningizda reklama ham ochdi.",[-3,-11,-5],[-4,14,2]],
 b:["O‘tgan safargi mag‘lubiyati uchun o‘ch olmoqchi bo‘ldi. Siz bunga tayyor edingiz.",[0,3,4],[-5,0,-3]]},
{id:'reja',v:2,iz:['reklama',1],say:"Rejangizni bilib turibman. Ertaga uni men chiqaraman.",w:c=>c.ly<55||c.net>3?6:1,ok:c=>c.ly>=66,
 h:["Norozi xodimlaringizdan biri rejangizni unga aytib qo‘yibdi. U xuddi shuni sizdan bir kun oldin chiqardi.",[0,-11,-3],[-3,11,3]],
 b:["Rejangizni bilmoqchi bo‘lib, xodimlaringizni gapga soldi. Hech kim og‘iz ochmadi.",[0,2,4],[-2,0,-1]]},
{id:'sodiq',v:2,iz:['mish',2],say:"Eng sodiq mijozingiz kimligini bilaman. Endi u meniki!",w:c=>c.m>=40?5:1,ok:c=>c.q>=73,
 h:["Sizni hammaga maqtab yuradigan mijozingizni topib, unga bir yillik tekin xizmat berdi. U endi raqibni maqtayapti.",[-2,-10,-6],[-3,10,4]],
 b:["Eng sodiq mijozingizni sotib olmoqchi bo‘ldi. Mijoz bu taklifni kulib rad etdi va hammaga aytib berdi.",[0,5,5],[-3,0,-4]]}];
/* zarba qaytarilganda aytadigan gaplari */
const YOQ=["Bu safar omadingiz keldi. Keyingisida kelmaydi!","Hm… Kutganimdan aqlliroq ekansiz.","Yutdim deb o‘ylamang. Bu faqat boshlanishi!"];
const GAP=["Ha-ha-ha! Bozor torlik qilyaptimi?","Mijozlaringizdan salom!","Narxingizni ko‘rib, mo‘ylovim titradi","Men hali ovqatlanib ham bo‘lmadim, siz esa charchadingiz","Yaxshi joy ekan. Qachon bo‘shatasiz?","Men mehribonman. Faqat o‘zimga.","Xodimlaringizga ish kerakmi? Menda bor","Qornim katta, bozor esa undan ham mazali","Raqibsiz zerikib qolardingiz, rahmat aytmaysizmi?","Kassangizda pul qoldimi? Bo‘sh qutining ovozi kelyapti.","Men shaxmat o‘ynayman, siz esa shashka.","Marketingni kitobdan o‘rgandingizmi? O‘sha kitobni men yozganman.","Kechasi uxlayapsizmi? Men esa reja tuzyapman.","Reklamangiz zo‘r ekan. Mijozlar uni ko‘rib, menga keldi.","Ijarani to‘lay oldingizmi? Shunchaki so‘radim.","Menga rahm qilishni o‘rgatishgan. O‘sha kuni darsga bormaganman.","Do‘stlaringizni yaqin tuting. Men ularni allaqachon yollaganman.","Bitta xato qildingiz. Men uni uch oydan beri kutayotgan edim.","Siz o‘ylayapsiz, men esa allaqachon qildim.","Siz mehnat qiling. Foydasini men olaman."];
const RED={onlayn:1,talim:1,turizm:1};
const sc=s=>s[0]*.6+s[1]*.08+s[2]*.4,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const share=(me,r)=>{const a=Math.pow(Math.max(5,sc(me)),1.5),b=Math.pow(Math.max(5,sc(r)),1.5);return clamp(Math.round(100*a/(a+b)),4,96)};
return{NAMES,GAP,M,TYPES,IZ,share,
 create(b,k,y=1){
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const T=pick(TYPES);
  /* 10 vaziyatdan 4 tasida yuradi: birinchisi doim 2-vaziyatda (demo o'yinchi ham ko'rsin) */
  return{name:NAMES[b.name]||'Raqib',type:T,hi:T.hi,color:RED[k]?'#b8372b':'#2f62ad',st:[Math.min(75,43+4*y),Math.min(220,95+15*y),Math.min(72,49+3*y)],prev:null,turns:new Set([1,3,5,7].concat(y>=2?[8]:[]).concat(y>=3?[4]:[])),used:new Set()}},
 /* har qarordan keyin bozor ozgina siljiydi: siz yutgan mijozning bir qismi raqibdan keladi */
 drift(R,fx){R.prev=R.st.slice();const n=fx[0]*.6+fx[1]*.08+fx[2]*.4;
  R.st=[clamp(R.st[0]+(n<0?2:0),1,95),Math.max(0,R.st[1]+6-Math.round(clamp(fx[1],-40,40)*.25)),clamp(R.st[2]+(n>3?-1:n<-3?2:0),5,95)]},
 /* AYYOR TANLOV. Raqib har yurishni oldindan "hisoblab ko'radi": sizga qancha zarar, unga qancha foyda, siz qaytara olasizmi.
    1-yil eng yaxshi 6 tadan, keyin 4 va 3 tadan birini tanlaydi. Sakkizdan birida o'ziga ortiqcha ishonib, qaytariladigan zarbani beradi. */
 move(R,c){
  c=Object.assign({ads:[],hm:[],hm0:[],staff:[],y:1},c);const pick=a=>a[Math.floor(Math.random()*a.length)];
  const e=Math.min(16,4*(c.y-1)),hard=Object.assign({},c,{p:c.p-e,q:c.q-e,m:c.m-4*e});
  /* yaqinda bo'shatilgan kuchli xodim: navbatsiz foydalanadi */
  if(c.ol){const rv=[1,8,2];R.prev=R.st.slice();R.st=[clamp(R.st[0]+rv[0],1,95),R.st[1]+rv[1],clamp(R.st[2]+rv[2],5,95)];
   return{id:'olib',ok:false,text:`Siz bo‘shatgan ${c.ol} endi unda ishlayapti. Mijozlaringizning bir qismi tanish odamining orqasidan ketdi.`,gone:null,iz:[],sys:'',say:"Uni bo‘shatdingizmi? Rahmat, men darrov oldim!",fx:[0,Math.max(-c.m,-9),clamp(c.q-2,0,100)-c.q]}}
  const last=[...R.used].slice(-7);let L=M.filter(m=>!last.includes(m.id)&&m.w(c)>0);if(L.length<4)L=M.filter(m=>m.w(c)>0);
  const V=L.map(m=>{const ok=m.ok(hard),h=m.h,izv=(m.iz||[]).reduce((a,x,i)=>a+(i%2?x*1.6:0),0);
   const zarar=-(h[1][0]*2+h[1][1]/5+h[1][2]/2),foyda=(h[2][0]*.6+h[2][1]*.08+h[2][2]*.4)*.5;
   return{m,ok,v:(ok?-14:0)+zarar+foyda+izv+(m.v||0)+m.w(c)*.8+(R.type.w[m.id]||0)+Math.random()*5}}).sort((a,b)=>b.v-a.v);
  const K=c.y<2?6:c.y<3?4:3,bl=V.filter(x=>x.ok),x=bl.length&&Math.random()<.13?pick(bl):pick(V.slice(0,K)),m=x.m,ok=x.ok;
  R.used.delete(m.id);R.used.add(m.id);
  const A=ok?m.b:m.h;let text=A[0],me=A[1],gone=null,say=m.say,rv=A[2];
  /* o'z zarbasidan ko'p yo'qotmaydi: sarfini oldindan hisoblaydi */
  rv=rv.map(z=>z<0?Math.round(z*(ok?.55:.4)):z);
  if(!ok){const k=(1+.07*(c.y-1))*(c.share>=60?1.25:1);me=me.map(x=>Math.round(x*k))}
  if(!ok&&c.guard)me=me.map(x=>x<0?Math.round(x*(1-Math.min(.6,c.guard))):x);
  if(ok&&Math.random()<.75)say=pick(YOQ);else if(!ok&&c.p<9&&Math.random()<.5)say="Pulingiz tugayapti. Men esa endi boshladim!";else if(!ok&&c.y>1&&c.share<42&&Math.random()<.3)say="Hali bu hammasi emas. Eng yomoni oldinda!";
  if(m.id==='xodim'&&!ok&&c.staff.length){gone=c.staff.slice().sort((a,b)=>a[3]-b[3])[0];text=gone[0]+'ga ko‘proq maosh va’da qilib, o‘ziga olib ketdi. U sizdan norozi edi yoki uni ushlab qolishga pulingiz yetmadi.'}
  R.prev=R.st.slice();R.st=[clamp(R.st[0]+rv[0],1,95),Math.max(0,R.st[1]+rv[1]),clamp(R.st[2]+rv[2],5,95)];
  const iz=[];if(!ok&&m.iz)for(let j=0;j<m.iz.length;j+=2)iz.push([m.iz[j],Math.max(1,m.iz[j+1]-(c.guard>=.3?1:0))]);
  return{id:m.id,ok,text,gone,iz,sys:ok?'':m.sys||'',say,fx:[c.p>3?Math.max(me[0],3-c.p):Math.max(0,me[0]),Math.max(-c.m,me[1]),clamp(c.q+me[2],0,100)-c.q]}}
}})();
