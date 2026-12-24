/* MOSLIK: umumiy vaziyat faqat mos biznesda chiqadi (masalan, "omborda tovar qoldi" psixologga chiqmaydi).
   Har qator: vaziyatdan parcha|shart. Shart belgilari (birortasi mos kelsa, bo'ldi; & hammasi shart):
   D uzoq saqlanadigan tovar sotadi · F ovqat · J mijoz kirib keladigan joy · K kassa va tez-tez xaridor · P qimmat (1 mln dan) · U qaror qilish uzoq (500 mingdan) · T tez-tez keladigan · A oylik/abonement · B bolalar · N onlayn
   =A,B faqat shu bizneslar · !A,B shulardan boshqa hammasi. Yangi umumiy vaziyat qo'shilsa, kerak bo'lsa, shu yerga ham yoziladi. */
(function(){
const J='Restoran,Kofexona,Somsaxona,Pitsa va fastfud,Osh markazi,To‘yxona,Nonvoyxona,Qandolat va tort sexi,Shashlikxona,Choyxona,Avtoservis,Avtomoyka,Avtosalon,Ehtiyot qismlar do‘koni,Shina markazi,Avto tyuning,Detayling studiyasi,Mehmonxona,Mehmon uyi,Dam olish oromgohi,Bolalar o‘yin markazi,Kinoteatr,Kvest xonasi,Bouling va bilyard,Kimyoviy tozalash,Kiyim tikish atelyesi,Telefon ta\'miri'.split(','),
B='Bolalar kiyimi,O‘yinchoq do‘koni,Bolalar shifokori,Bolalar o‘yin markazi,Xususiy bog‘cha,Robototexnika to‘garagi,Shaxmat maktabi,Qandolat va tort sexi,Kitob do‘koni'.split(','),
D='Ehtiyot qismlar do‘koni,Shina markazi,Oshxona mebeli'.split(','),A='Fitnes zal,Yoga studiyasi,Buxgalteriya xizmati'.split(',');
const T={D:(b,c)=>c==='onlayn'||c==='chakana'||D.includes(b.name),F:(b,c)=>c==='ovqat',N:(b,c)=>c==='onlayn',J:(b,c)=>c==='chakana'||c==='gozallik'||c==='tibbiyot'&&b.name!=='Uyga hamshira chaqirish'||J.includes(b.name),
 K:(b,c)=>c==='ovqat'&&!/To‘yxona|Yetkazib|tort/.test(b.name)||c==='chakana'&&!/Mebel|texnika/.test(b.name)||/Kinoteatr|yin markazi|Avtomoyka|Bouling/.test(b.name),P:b=>b.p>=1e6,U:b=>b.p>=5e5,T:(b,c)=>c==='ovqat'&&b.name!=='To‘yxona'||c==='gozallik'||/Minimarket|Dorixona|Gul do|Avtomoyka|Taksi/.test(b.name),A:(b,c)=>c==='talim'||A.includes(b.name),B:b=>B.includes(b.name)};
window.MOSLIK=`
Javonda ikkalasi yonma-yon turibdi|DF
u 412 marta kelgan|T
har juma do‘stlari bilan sizda uchrashishadi|J
ro‘parangizga ekran qo‘yib|J
oldiga gulli katta arka qo‘ydi|J
desa, haydovchi “u yopiq|J
“ekskursiya”ga olib keladi|J
Nimani olsangiz ham 99 ming|KD
yozuv odamni o‘ziga tortyapti|U
Kuniga 25 ta buyurtma tushyapti|DF
narxni kuniga uch marta o‘zgartiryapti|KD
birinchi joy sizning o‘zingiz tufayli|J
qo‘shni davlat ko‘rgazmasida|D
yiliga o‘rtacha 3 marta xarid qiladi|KDT
Siz yangi mahsulot chiqardingiz. Bir hafta|D
buzilgan holda keldi|D
xorijga sotish imkoniyati|D
bir yil oldin olgan mahsulotini|D
Uzum'da yana boshqa|D
Kreditga mahsulot sotish|D
Uzum Market komissiyani|D
omborda tugab qoldi va yangisi|D
qanday ishlatishni bilmay|D
sizda yetkazib berish yo‘q|DF
qadog‘i oddiy va javonda|D
boshqa joyda arzonroq ko‘rib, farqni|D
katta partiya mahsulot sotilmay|D
ushlab ko‘rishga qo‘rqishadi|D&J
“to‘g‘ri tanladimmi?” degan ikkilanishda|D
o‘zlari yig‘ishi yoki sozlashi|D
Mijozlar sizdan xarid qilgandan keyin mahsulot haqida savol|D
bitta partiyasida nuqson|D
qayta sotuvchi sifatida ulgurji|D
ombor joyi yetarli emas|D
savatga mahsulot solib|N
sotadigan ikkita do‘kon bor|D
Yetkazib berish kuryerlari|DF
endi mahsulotingiz uchun sertifikat|D
mahsulotdan allergiya|DF
300 ta sovg‘a buyurtmasi|DF
Yetkazib beruvchingiz to‘satdan|DF
Ombor mahsulotga to‘la|DF
Ulgurji xaridor katta hajmda|D
qadoqni chiroyli qilish yoki|DF
sovg‘a qadoqlash xizmatingiz|D
yetkazib beruvchi sifatni pasaytirdi|DF
kichik, o‘rta va katta. Hamma faqat|DF
“qo‘lda yasalgan” mahsulot|DF
“zavodda arzon qilinadi”|D
“ularda tarkib arzon|DF
uning qanday ishlab chiqarilgani|DF
narxi dollarga bog‘liq|D
Siz yangi mahsulot narxini juda past|DF
aynan hozir xarid qilishga majbur|!Bolalar kiyimi,Kitob do‘koni,O‘yinchoq do‘koni,Ingliz tili markazi,IT kurslari,Matematika repetitori,Abituriyentlar markazi,Xususiy bog‘cha,Robototexnika to‘garagi,Rus tili kurslari,Shaxmat maktabi
To‘y mavsumi boshlandi|=To‘yxona,Osh markazi,Qandolat va tort sexi,Gul do‘koni,Ayollar go‘zallik saloni,To‘y fotografi,Videograf,To‘y tashkilotchisi,Kiyim tikish atelyesi,Ayollar kiyimi,Aksessuar va zargarlik
katta to‘y yoki marosimga|=Osh markazi,Qandolat va tort sexi,Gul do‘koni,Ayollar go‘zallik saloni,To‘y fotografi,Videograf,To‘y tashkilotchisi,Choyxona,Restoran
iftordan keyin esa hamma|J
kunduzi ko‘chada odam yo‘q|J
eshigi ko‘cha tomonga emas|J
vitrinangiz yonidan|J
yonida katta yo‘l ta'miri|J
kirgach, nima qilishni bilmay|J
Sizning ish joyingizda musiqa|J
kutish zalida 15 daqiqa|J
bolalar bilan kelishadi|J
shovqin va tor joydan|J
Kunning birinchi soatlari doim bo‘sh|J
ishlab chiqarishingizda chiqindi|F
oxirgi qadamda karta ma'lumotlarini|N
kassa tizimi yoki to‘lov terminali|J
kutilmaganda yopildi. Uning 500|J
savatga tovar|D
bir balosi bordir|D
yetkazish bepul|DF
Yetkazish bor|DF
24 xil|D
yangilikni yaxshi ko‘radiganlar|D
yiliga bir marta oladi|DP
qadog‘i ochilmaydi|D
mahsulotni yig‘ib, tayyor|D
buyurtmani bekor qilish uchun|N
Mahsulot 6 mln turadi|P
bir oy tekin sinab|A
“ishlamasa-chi?”|DAP
sindirishga urinishadi|D
“ko‘k yoki yashil?”|D
12 xil mahsulot|DF
qo‘li bilan tekshiradi|DF
boshqa ishga ishlatishni|D
Ertaga tugaydi, tovar|DF
Raqiblarda navbat bor|J
12 ming so‘mlik qadoq|D
pulini esa ota-ona to‘laydi|B
“Torting”|J
arzonini topsa|D
Ofisga mijoz kelsa|!Restoran,Kofexona,Somsaxona,Pitsa va fastfud,Osh markazi,Nonvoyxona,Shashlikxona,Choyxona,Yetkazib berish oshxonasi,Minimarket,Dorixona,Gul do‘koni
ikkita quti: “Xayriya”|K
Navbatda turgan odamga|J
yana nimadir olasizmi|K
navbat, chek va|J
bittasini olsang, ikkinchisi|DF
yetkazib beradigan firma endi faqat|DF
do‘koningizga yaqinlashsa|J
15 kishi navbatda|K
Uchta do‘kon tovaringizni|DF
Hamkor do‘kon mahsulotingizni|DF
Yetkazib beruvchi kuryer ikki marta|DF
12 ta yangi tur|DF
Sizda 40 xil mahsulot|DF
Yangi mahsulot yaxshi sotilyapti, lekin|DF
Maktab o‘quvchilari sizning|DF
2 ta olsa, 1 tasi tekin|DF
sotadigan hamkor do‘konlar|D
uzoq o‘ylanib, oxiri hech narsa|DF
omborda tovar to‘planib|DF
eng arzon qadoqqa|DF
yetkazib bera olmaydigan joyda|D
muddati o‘tishiga oz|=Minimarket,Dorixona
muddati 10 kunda|=Minimarket,Dorixona
kefir keldi|=Minimarket
Kechqurun kassa oldida|K
Mijozlar faqat keraklisini|K
o‘ngga buriladi|!Dorixona,Optika
soch turmagini arzonlashtirmoqda|=Ayollar go‘zallik saloni,Barbershop
soch bo‘yash|=Ayollar go‘zallik saloni
terisida qizarish|=Kosmetolog,Ayollar go‘zallik saloni,Massaj saloni,Tatu studiyasi,Kipriklar studiyasi,Manikyur studiyasi
filtrli suratlarni|=Kosmetolog,Ayollar go‘zallik saloni,Barbershop,Tatu studiyasi,Kipriklar studiyasi,Manikyur studiyasi
ustangiz ketdi|!Fitnes zal,Yoga studiyasi,Sauna va hammom
ustangiz ketib|!Fitnes zal,Yoga studiyasi,Sauna va hammom
ustangiz o‘z saloniga|!Fitnes zal,Yoga studiyasi,Sauna va hammom
ustalar o‘zaro|!Fitnes zal,Yoga studiyasi,Sauna va hammom
“natija yoqmadi”|!Fitnes zal,Yoga studiyasi,Sauna va hammom
Mijoz salonda qilingan|!Fitnes zal,Yoga studiyasi
Saloningiz Instagram|!Fitnes zal,Yoga studiyasi,Sauna va hammom
Salon xizmatlari yaxshi|!Fitnes zal,Yoga studiyasi,Sauna va hammom
IELTS|=Ingliz tili markazi
IT kursingizning|=IT kurslari,Onlayn kurs muallifi
Stomatologiya|=Tish klinikasi
ustaga ishonmaydi|=Avtoservis,Avto tyuning,Shina markazi,Detayling studiyasi
Qish yaqinlashyapti|=Avtoservis,Shina markazi,Ehtiyot qismlar do‘koni
moy almashtirish vaqtini|=Avtoservis,Ehtiyot qismlar do‘koni
Ustaxonangizda|=Avtoservis,Avto tyuning,Detayling studiyasi
Ta’mir buyurtmalari|=Uy ta'miri brigadasi,Interyer dizayn studiyasi,Oshxona mebeli
Ta’mir uch hafta|=Uy ta'miri brigadasi,Interyer dizayn studiyasi
bitta rozetka|=Uy ta'miri brigadasi,Elektrik xizmati,Santexnik xizmati
Ta'mir ishlari smetadan|=Uy ta'miri brigadasi,Interyer dizayn studiyasi,Santexnik xizmati,Elektrik xizmati
Ustalar ishni vaqtida|!Ko‘chmas mulk agentligi
ta'mirdan oldin sizning|=Uy ta'miri brigadasi,Interyer dizayn studiyasi,Oshxona mebeli
Portfolio uchun|!Ko‘chmas mulk agentligi
Ta'mir paytida qo‘shnilar|=Uy ta'miri brigadasi,Santexnik xizmati,Interyer dizayn studiyasi
Ta'mirlash brigadangiz|=Uy ta'miri brigadasi
Ta'mir brigadangiz|=Uy ta'miri brigadasi
loyihani 3 marta|=Uy ta'miri brigadasi,Interyer dizayn studiyasi,Oshxona mebeli
devorida yoriq|=Uy ta'miri brigadasi,Qurilish kompaniyasi
smeta tayyorlashga|!Ko‘chmas mulk agentligi,Qurilish kompaniyasi
Material narxi bir oyda|!Ko‘chmas mulk agentligi
devor ichidan chiqqan|!Ko‘chmas mulk agentligi,Qurilish kompaniyasi,Oshxona mebeli
to‘y uchun shu narsa|=Kimyoviy tozalash,Kiyim tikish atelyesi,To‘y fotografi,Videograf,To‘y tashkilotchisi
chaqirilgan ustalaringiz|=Uy tozalash xizmati,Ko‘chish va yuk tashish
qimmatbaho vaza|=Uy tozalash xizmati,Ko‘chish va yuk tashish
Ayollar atelyesingiz|=Kiyim tikish atelyesi
fotosessiyadan|=To‘y fotografi,Videograf
favqulodda holatda|=Kimyoviy tozalash,Telefon ta'miri,Yuridik maslahat,Uy tozalash xizmati
boshqa bir usta muammoni|=Kimyoviy tozalash,Kiyim tikish atelyesi,Telefon ta'miri,Buxgalteriya xizmati,Yuridik maslahat
Xonalarning 80|=Mehmonxona,Mehmon uyi,Dam olish oromgohi
Turistlar sizning saytingizda|=Turagentlik,Mehmonxona,Mehmon uyi,Dam olish oromgohi,Ekskursiya xizmati
Chet ellik turistlar|=Turagentlik,Mehmonxona,Mehmon uyi,Ekskursiya xizmati,Dam olish oromgohi
sayohat bekor|=Turagentlik,Ekskursiya xizmati,Dam olish oromgohi
Mavsum oxirida bron|!Kinoteatr,Bouling va bilyard
Hafta oxiri joy yetmaydi|!Turagentlik,Umra va haj xizmati
kichik, o‘rta va katta porsiya|!To‘yxona
sovib qoladi|!To‘yxona,Kofexona,Qandolat va tort sexi
Ofitsiantlaringiz|=Restoran,Choyxona,Kofexona,Shashlikxona,Osh markazi
Mijozlar ofitsiantni|=Restoran,Choyxona,Shashlikxona,Osh markazi
Kunduzi zal deyarli|=Restoran,Osh markazi,Choyxona,Shashlikxona,Kofexona
bo‘sh ekan|!To‘yxona,Yetkazib berish oshxonasi,Qandolat va tort sexi,Nonvoyxona
“Top restoran”|=Restoran,Pitsa va fastfud,Osh markazi,Shashlikxona,Yetkazib berish oshxonasi
Bloger restoraningizga|=Restoran
menyuda 60 ta taom|=Restoran,Choyxona,Kofexona,Pitsa va fastfud
4 nafar oshpaz|=Restoran,Osh markazi,Shashlikxona,Choyxona,To‘yxona
Go‘sht narxi|!Kofexona,Nonvoyxona,Qandolat va tort sexi
Kuniga yoningizdan 2 000|!To‘yxona,Yetkazib berish oshxonasi
10 ta shtampdan|!To‘yxona,Qandolat va tort sexi
markazdan uzoq|J
bir yilda o‘rtacha 11 marta|T
odam birinchi ko‘rgandan sotib olguncha 2–3 hafta|U
So‘rov yuborib, javob kutib|U
darrov eng qimmat xizmatingizni|U
Kiyim do‘koningiz|=Ayollar kiyimi,Erkaklar kiyimi,Bolalar kiyimi
`.trim().split('\n').map(l=>l.split('|'));
const C={};
/* shart bajariladimi: b biznes, c soha kaliti */
const ok=(r,b,c)=>r[0]==='='?r.slice(1).split(',').includes(b.name):r[0]==='!'?!r.slice(1).split(',').includes(b.name):r.split('&').every(g=>[...g].some(k=>T[k](b,c)));
window.mosmi=(x,b,c)=>{const k=x.s;if(!(k in C)){const t=x.s+' '+(x.v||'');C[k]=MOSLIK.filter(r=>t.includes(r[0])).map(r=>r[1])}return C[k].every(r=>ok(r,b,c))};
})();
