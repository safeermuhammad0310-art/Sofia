// Bozor sinovi: tasodifiy hodisalar. O'yin holatiga qarab o'yin o'rtasida kutilmaganda chiqadi.
// w(p,m,q,lv): qachon chiqishi mumkin (p=pul mln, m=mijoz, q=ishonch, lv=qadam). k: faqat shu sohalarda.
// Variant: [matn, [pul, mijoz, ishonch], good|mid|bad, vosita, natija]
(function(){
const E=[
{id:"raqib",w:(p,m)=>m>=40,s:"Ro‘parangizda xuddi shunday {nom} ochildi. Ochilish haftasida {m} narxi sizdan 25% arzon, eshik oldida sharlar va musiqa.",o:[
 ["Narxni tegmayman, o‘sha hafta doimiy mijozlarimga shaxsiy xabar yozib, faqat ularga kichik sovg‘a beraman",[1,10,10],"good","Sodiqlikni himoya qilish","Raqibning ochilish shov-shuvi bir haftada so‘ndi. Doimiy mijozlaringiz “bizni eslashdi” deb qolib ketdi."],
 ["Raqib bilan bir xil narxga tushaman, mijozlar ketmasligi uchun",[-6,5,-3],"bad","Narx urushi","Mijozlar qoldi, lekin endi ular arzonlikka o‘rgandi. Raqib yana tushirdi va foydangiz yo‘qoldi."],
 ["Men ham katta aksiya e'lon qilaman: bir oy davomida hammaga 20% chegirma",[-4,15,0],"mid","Chegirma","Oqim saqlandi, lekin bir oylik foyda chegirmaga ketdi. Aksiya tugagach, bir qism mijoz baribir ketdi."]]},
{id:"ijara",w:p=>p>=25,s:"Bino egasi ertadan ijarani 40% oshirishini aytdi. “Rozi bo‘lmasangiz, bir oyda bo‘shatasiz, navbatda boshqalar bor”, deydi.",o:[
 ["Bozordagi shunga o‘xshash joylar narxini yig‘ib, 2 yillik shartnoma evaziga 15% oshirishni taklif qilaman",[-2,0,3],"good","Muzokara (BATNA)","Egasi bo‘sh turishdan qo‘rqdi: 18% ga kelishdingiz va narx 2 yilga qotirildi."],
 ["Darhol arzonroq joyga ko‘chaman, ijara tejaladi",[4,-20,-5],"bad","Joylashuv qiymati","Ijara tejaldi, lekin eski manzilga o‘rgangan mijozlarning yarmi yangi joyni topmadi."],
 ["Rozi bo‘laman va farqni mijozlarga narxni 10% oshirib yopaman",[1,-8,-3],"mid","Xarajatni narxga o‘tkazish","Pul tomoni yopildi, lekin narx oshganini sezgan mijozlar kamroq kela boshladi."]]},
{id:"viral",w:(p,m,q)=>q>=60,s:"Mashhur bloger sizni tasodifan videoga oldi va maqtadi: video 2 kunda 800 ming ko‘rildi. Ertadan odatdagidan 4 barobar ko‘p odam keladi.",o:[
 ["Bir necha kun faqat cheklangan sonda xizmat ko‘rsataman, qolganlarni ro‘yxatga yozib, keyinroq kafolatli vaqt beraman",[4,20,10],"good","Sig‘imni boshqarish","Navbat tartibli bo‘ldi. Ro‘yxatdagilar keyin kelib, birinchi taassurot buzilmadi."],
 ["Hammani qabul qilaman: bunday imkon har kuni kelmaydi",[6,25,-15],"bad","Sifatning yemirilishi","Birinchi kunlar kassa to‘ldi, lekin sifat tushdi. Videoni ko‘rib kelganlar endi salbiy izoh yozmoqda."],
 ["Blogerga pul to‘lab, yana bitta video buyurtma qilaman",[-5,10,0],"mid","Reklama vaqti","Ikkinchi video birinchisidek tabiiy chiqmadi. Odamlar pullik reklama ekanini sezdi."]]},
{id:"sharh",w:(p,m,q)=>q<55,s:"Shahar Telegram guruhida sizning {nom} haqida achchiq post tarqaldi: “Pulimni olishdi, gaplashishmadi ham”. Postni 30 ming kishi ko‘rdi, izohlarda boshqalar ham qo‘shilmoqda.",o:[
 ["O‘sha postning ostida ismim bilan javob yozaman: xatoni tan olaman, nima o‘zgarganini aytaman, mijozga shaxsan qo‘ng‘iroq qilaman",[-1,5,15],"good","Xizmatni tiklash","Ochiq javob postning ohangini o‘zgartirdi. Izohlarda “mana bu to‘g‘ri yondashuv” degan yozuvlar paydo bo‘ldi."],
 ["Guruh admini bilan kelishib, postni o‘chirtiraman",[-1,0,-10],"bad","Tsenzura effekti","Post o‘chdi, lekin skrinshotlar “ular postni o‘chirtirdi” degan yozuv bilan qaytib chiqdi."],
 ["Hech narsa yozmayman, o‘sha hafta Instagramda ijobiy sharhlarni ko‘proq joylayman",[0,-8,-3],"mid","Muloqotdan qochish","Guruhdagi muhokama sekin so‘ndi, lekin javobsiz qolgan savollar ishonchni yemirdi."]]},
{id:"xodim",w:(p,m,q,lv)=>lv>=2,s:"Eng kuchli xodimingiz ertaga raqibga o‘tishini aytdi: u yerda maosh 30% ko‘p. Doimiy mijozlarning yarmi aynan uni so‘rab keladi.",o:[
 ["Maoshni bozor darajasiga chiqaraman va unga natijadan foiz beraman: u keltirgan har bir yangi mijozdan ulush",[-4,5,5],"good","Xodimni ushlab qolish","U qoldi va endi mijozlarni o‘zi chaqiradigan bo‘ldi. Xarajat oshdi, lekin oqim ham oshdi."],
 ["Ketishiga ruxsat beraman, uning o‘rniga ikkita arzon yangi xodim olaman",[2,-15,-8],"bad","Bilim yo‘qotish","Maosh tejaldi, lekin doimiy mijozlar uning ortidan raqibga ketdi."],
 ["Qolsa, kelasi yildan sherik qilaman deb va'da beraman",[0,0,-5],"mid","Bajarilmaydigan va'da","U hozircha qoldi, lekin va'daning aniq shartlari yo‘q. Bir necha oydan keyin bu yana muammo bo‘ladi."]]},
{id:"bayram",w:()=>true,s:"Navro‘zga 10 kun qoldi. Har yili shu kunlarda talab 2–3 barobar oshadi, lekin o‘tgan yil xodim va tovar yetmay, ko‘p buyurtma rad etilgan.",o:[
 ["Oldindan buyurtma qabul qilaman, bayram to‘plamini oldindan to‘lov bilan sotaman va 2 vaqtinchalik yordamchi olaman",[7,20,8],"good","Talabni rejalashtirish","Bayram kunlari tartibli o‘tdi, oldindan to‘lov tovarni oldindan olishga pul berdi."],
 ["Bayram kunlari narxni 30% oshiraman: talab baribir bor",[6,-10,-8],"bad","Narx adolatliligi","Kassa oshdi, lekin “bayramda narxni ko‘tardi” degan gap tarqaldi. Bayramdan keyin oqim kamaydi."],
 ["Odatdagidek ishlayman, ortiqcha tavakkal qilmayman",[2,-5,0],"mid","Imkoniyat qiymati","Hech narsa buzilmadi, lekin talabning katta qismi raqiblarga ketdi."]]},
{id:"tarmoq",w:(p,m)=>m>=50,s:"Shahrimizga mashhur xalqaro tarmoq kirdi: yonginangizda ochiladi, reklama byudjeti sizning yillik daromadingizdan ko‘p.",o:[
 ["Ular qila olmaydigan narsaga tayanaman: mijozni ismi bilan tanish, mahalliy ta'm va moslashtirilgan xizmat",[1,10,12],"good","Tor joylashish (pozitsiyalash)","Tarmoq hammani tortdi, lekin “o‘zimizniki” kerak bo‘lganlar sizda qoldi va ko‘paydi."],
 ["Ular bilan bir xil ko‘rinish uchun dizayn va menyuni ularnikiga o‘xshataman",[-6,-5,-5],"bad","Farqning yo‘qolishi","Siz tarmoqning arzon nusxasiga o‘xshab qoldingiz. Mijoz uchun asl nusxani tanlash osonroq bo‘ldi."],
 ["Reklama byudjetimni 3 barobar oshirib, ular bilan teng raqobat qilaman",[-10,10,0],"mid","Resurs nomutanosibligi","Biroz ko‘rinish oldingiz, lekin ular bilan reklamada tenglashish pulingizni tez yeb qo‘ydi."]]},
{id:"korporativ",w:(p,m,q)=>q>=50,s:"Katta kompaniya 6 oylik shartnoma taklif qildi: hajmi sizning oylik savdongizdan 2 barobar ko‘p, lekin to‘lov 60 kunda va 15% chegirma so‘rashmoqda.",o:[
 ["Rozi bo‘laman, lekin 30% oldindan to‘lov va 30 kunlik to‘lov muddatini shart qilaman",[6,10,8],"good","Pul oqimi (cash flow)","Kompaniya kelishdi. Oldindan to‘lov katta hajmni ko‘tarishga yetdi va kassa uzilmadi."],
 ["Shartlarini o‘zgartirmay qabul qilaman: katta mijozni yo‘qotmaslik kerak",[-8,10,0],"bad","Foyda va pul oqimi","Savdo oshdi, lekin pul 2 oy kelmadi. Yetkazib beruvchiga qarz bo‘lib qoldingiz."],
 ["Rad etaman: katta mijozga bog‘lanib qolish xavfli",[0,-5,0],"mid","Imkoniyat qiymati","Xavfdan qochdingiz, lekin o‘sish uchun katta imkoniyat raqibga o‘tdi."]]},
{id:"tekshiruv",w:p=>p>=35,s:"Soliq inspeksiyasi xabar berdi: ertaga tekshiruv. Kassa cheklarining bir qismi chiqarilmagan, buxgalteriya hujjatlari tartibsiz.",o:[
 ["Bugun tunda buxgalter bilan hujjatlarni tartibga keltiraman, kamchiliklarni o‘zim ochiq ko‘rsatib, ixtiyoriy tuzataman",[-4,0,5],"good","Shaffoflik","Ixtiyoriy tuzatish jarimani ancha kamaytirdi. Keyingi oylardan tartib odatga aylandi."],
 ["Tanish orqali tekshiruvni “hal qilib” beradigan odam topaman",[-6,0,-15],"bad","Qonuniy xavf","Bu safar o‘tib ketdi, lekin bunday “hal qilish” endi har tekshiruvda kutiladigan bo‘ldi."],
 ["Ertaga ishni yopib qo‘yaman, “ta'mir” deb yozib",[-3,-10,-5],"mid","Muammodan qochish","Tekshiruv keyinga surildi, lekin bir kunlik savdo yo‘qoldi va muammo hal bo‘lmadi."]]},
{id:"yetkazuvchi",w:()=>true,s:"Asosiy yetkazib beruvchingiz to‘satdan ishini yopdi. Omborda 5 kunlik zaxira bor, muqobil yetkazuvchi 20% qimmat.",o:[
 ["Qimmat yetkazuvchidan qisqa muddatga olaman va shu oy ichida yana 2 ta zaxira yetkazuvchi bilan shartnoma qilaman",[-3,0,5],"good","Ta'minot zanjiri","Mijozlar uzilishni sezmadi. Endi bitta yetkazuvchiga bog‘liq emassiz."],
 ["Arzon, lekin sinalmagan yangi yetkazuvchidan katta partiya olaman",[2,-10,-10],"bad","Sifat xavfi","Pul tejaldi, lekin sifat tushdi va mijozlar farqni darhol sezdi."],
 ["Zaxira tugaguncha savdoni sekinlashtirib, eski yetkazuvchi qayta ochilishini kutaman",[-2,-12,-3],"mid","Kutish strategiyasi","U qayta ochilmadi. Bo‘sh javonlar va rad etilgan buyurtmalar mijozlarni boshqa joyga yo‘lladi."]]},
{id:"yol",w:()=>true,s:"Hokimiyat ko‘changizda ta'mir boshladi: 2 oy davomida yo‘l va trotuar yopiq. Mijozlar sizgacha aylanib, chang ichidan yurib kelishi kerak.",o:[
 ["Yetkazib berish va olib ketishni qulay nuqtaga ko‘chiraman, “ta'mir paytida ham ishlaymiz” deb aniq yo‘l xaritasini e'lon qilaman",[-2,5,8],"good","Kirish to‘siqlarini olib tashlash","Mijozlar yo‘lni topdi. Qiyin paytda ham ishlaganingiz uchun hurmat oshdi."],
 ["2 oyga ishni to‘xtatib, xodimlarni ta'tilga chiqaraman",[2,-20,-5],"bad","Odatning uzilishi","Xarajat tejaldi, lekin 2 oyda mijozlar boshqa joyga o‘rganib qoldi."],
 ["Hech narsa o‘zgartirmayman, ta'mir tez tugashini kutaman",[-3,-12,0],"mid","Passivlik","Ta'mir kechikdi. Oqim har hafta biroz kamaydi."]]},
{id:"qonun",w:()=>true,s:"Yangi qoida chiqdi: 1 oydan keyin har bir xarid uchun onlayn kassa cheki majburiy. Kassa apparati va dastur 6 mln turadi.",o:[
 ["Hozir o‘rnataman va mijozlarga “rasmiy chek, kafolat” deb buni afzallik sifatida ko‘rsataman",[-6,5,12],"good","Muammoni afzallikka aylantirish","Raqiblar oxirgi kunga qoldirdi. Siz rasmiy va ishonchli joy sifatida ajralib chiqdingiz."],
 ["Oxirgi kungacha kutaman, balki muddat uzaytirilar",[0,0,-5],"mid","Muddatni cho‘zish","Muddat uzaytirilmadi. Oxirgi hafta apparat narxi oshib, navbat bilan o‘rnatdingiz."],
 ["Faqat naqd pulga ishlashga o‘taman, cheksiz",[3,-10,-12],"bad","Qonuniy xavf","Qisqa vaqt pul tejaldi, lekin karta bilan to‘lovchilar ketdi va jarima xavfi paydo bo‘ldi."]]},
{id:"kurs",w:()=>true,s:"Bir oyda narxlar umumiy 12% oshdi. Mijozlaringiz tejashni boshladi: o‘rtacha chek kamaydi, “qimmat bo‘lib ketdi” degan gaplar ko‘paydi.",o:[
 ["Arzonroq, kichikroq variant qo‘shaman, asosiy mahsulot narxini esa saqlayman",[3,10,5],"good","Narx zinapoyasi","Tejaydiganlar ketmadi, kichik variantni oldi. Asosiy mahsulot sifati ham saqlandi."],
 ["Mahsulot hajmini jimgina kamaytirib, narxni o‘zgartirmayman",[4,-5,-12],"bad","Shrinkflyatsiya","Pul jihatdan yutdingiz, lekin mijozlar sezib qoldi va “aldashdi” degan gap tarqaldi."],
 ["Hamma narxni 15% tushiraman, mijozni ushlab qolish uchun",[-8,10,0],"mid","Narx siyosati","Mijozlar qoldi, lekin xarajat oshib turgan paytda foyda deyarli nolga tushdi."]]},
{id:"xato",w:(p,m)=>m>=30,s:"Xodimingiz xato qilib, bir mijozga butunlay boshqa buyurtmani berib yubordi. Mijoz jahl bilan video oldi va “endi kelmayman” deb ketdi.",o:[
 ["Mijozga o‘zim qo‘ng‘iroq qilaman, pulini qaytaraman, to‘g‘risini sovg‘a bilan uyiga yetkazaman",[-2,5,12],"good","Xizmatni tiklash paradoksi","Mijoz videoni o‘chirmadi, lekin ostiga “ular xatoni chiroyli tuzatishdi” deb yozdi."],
 ["Xodimni jarimaga tortaman va jamoaga buni ogohlantirish qilaman",[1,-5,-5],"bad","Ayblash madaniyati","Jamoa xatolarni yashira boshladi. Mijoz esa baribir qaytmadi."],
 ["Mijozga keyingi xaridiga 10% chegirma kuponini yuboraman",[0,0,2],"mid","Kompensatsiya","Kupon yuborildi, lekin mijoz uni “bo‘sh gap” deb qabul qildi."]]},
{id:"hamkor",w:(p,m,q)=>q>=45,s:"Yonidagi tanilgan biznes hamkorlik taklif qildi: bir-birimizning mijozlarimizga chegirma beramiz. Lekin ularning mijozlari sizning mijozlaringizdan ancha boshqacha.",o:[
 ["Avval 2 haftalik kichik sinov qilaman, kim kimdan necha mijoz olganini aniq kod bilan sanayman",[1,8,4],"good","Sinov va o‘lchash","Sinov ko‘rsatdi: oqim asosan bir tomonlama ekan. Shartlarni adolatli qilib qayta kelishdingiz."],
 ["Darhol uzoq muddatga rozi bo‘laman, mijoz ko‘paysa bas",[-2,5,-3],"mid","O‘lchovsiz hamkorlik","Chegirma bilan kelganlar faqat chegirma uchun keldi va qaytmadi."],
 ["Rad etaman: bizning mijozlar boshqacha",[0,0,0],"bad","Yopiq fikrlash","Ular boshqa hamkor topdi va ularga yangi oqim ketdi."]]},
{id:"sovuq",w:()=>true,s:"Kutilmaganda kuchli sovuq tushdi: 5 kun ko‘chada odam kam, mijozlar uydan chiqmayapti.",o:[
 ["Uyga yetkazish yoki onlayn variantni darhol yoqaman va Telegramda “sovuqda biz o‘zimiz boramiz” deb e'lon qilaman",[3,10,8],"good","Kanalni moslashtirish","Sovuq kunlari ham savdo to‘xtamadi, yangi mijozlar yetkazish orqali tanishdi."],
 ["Bu kunlarni ta'mir va inventarizatsiyaga ishlataman",[-1,0,2],"mid","Ichki ish","Ichki ishlar bitdi, lekin bu kunlardagi savdo butunlay yo‘qoldi."],
 ["Narxni yarmiga tushirib, odamlarni chaqiraman",[-5,5,-3],"bad","Chegirma","Chegirma bilan ham ko‘p odam chiqmadi, kelganlar esa endi yarim narxni kutadi."]]},
{id:"investor",w:(p,m)=>m>=60,s:"Tanishingiz biznesingizga 100 mln kiritmoqchi, evaziga 51% ulush va hal qiluvchi ovoz so‘ramoqda.",o:[
 ["Rozi emasman: kichikroq summa va 25% ulush, boshqaruv menda qolishi sharti bilan qarshi taklif beraman",[8,5,5],"good","Ulush va boshqaruv","U 30% ga rozi bo‘ldi. Pul o‘sishga ketdi, qarorlar esa sizda qoldi."],
 ["Darhol rozi bo‘laman: bunday pul har kuni kelmaydi",[20,5,-10],"bad","Boshqaruvni yo‘qotish","Pul keldi, lekin endi har bir qaroringizga “yo‘q” deyishi mumkin bo‘lgan sherik bor."],
 ["Rad etaman: hech kimni biznesimga kiritmayman",[0,0,0],"mid","Sekin o‘sish","Mustaqil qoldingiz, lekin o‘sish uchun pul yetishmasligi davom etmoqda."]]},
{id:"nusxa",w:(p,m,q)=>q>=55,s:"Kimdir Instagramda nomingiz va logotipingizni ko‘chirib, soxta sahifa ochdi: arzon narx yozib, oldindan pul yig‘moqda. Ikki kishi aldangani haqida sizga yozdi.",o:[
 ["Rasmiy sahifamda ochiq ogohlantirish beraman, aldanganlarga yordam beraman va sahifani shikoyat qilishni so‘rayman",[-1,5,12],"good","Ochiq muloqot","Sahifa bir kunda yopildi. Odamlar “haqiqiy sahifa qaysi” ekanini endi aniq biladi."],
 ["Jimgina shikoyat yuboraman, ommaga hech narsa demayman",[0,-5,-8],"bad","Sukut","Sahifa bir hafta ishladi. Aldanganlar sizni ayblay boshladi."],
 ["Aldanganlarga pulini o‘zim qaytaraman, lekin buni hech kimga aytmayman",[-4,0,3],"mid","Yashirin kompensatsiya","Ikki kishi rozi bo‘ldi, lekin soxta sahifa yana boshqalarni aldashda davom etdi."]]},
];
for(const e of E){e.ev=1;e.hard=1;for(const o of e.o){o.dressed=1;o.rw=1}}
window.EVENTS=E;
})();
