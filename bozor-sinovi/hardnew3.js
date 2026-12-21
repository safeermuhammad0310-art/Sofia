/* YANGI MURAKKAB VAZIYATLAR, 3-to'plam: har sohaga umumiy vaziyatlar */
(function(){const A={
ovqat:[
 {s:"Sizda 4 nafar oshpaz bor. Eng tajribalisi oylikni 30% oshirmasa, raqib restoranga ketishini aytdi. Taomlaringizning yarmi uning retseptlari.",o:[
  ["Oylikni 20% oshiraman, retseptlarni texnologik kartaga yozdirib, yordamchiga o‘rgatishni shart qilaman",[-2,3,8],"good","Bilimni tizimga aylantirish","Oshpaz qoldi, endi esa retseptlar bitta odamga bog‘liq emas."],
  ["Rozi bo‘lmayman: oshpazga bog‘lanib qolsam, keyin hamma shunday talab qiladi",[2,-12,-8],"bad","Qattiqqo‘llik","U ketdi, mijozlar ta'm o‘zgarganini sezdi va doimiylarning bir qismi raqibga o‘tdi."],
  ["30% ni to‘liq oshiraman",[-4,2,3],"mid","To‘liq rozilik","Oshpaz qoldi, lekin xavf o‘zgarmadi va boshqalar ham oylik so‘ray boshladi."]]},
 {s:"Ombor xarajatingiz oyiga 18 mln. Har kuni kechqurun 12% taom tashlanadi, chunki menyuda 60 ta taom bor.",o:[
  ["Menyuni 25 ta eng ko‘p sotiladigan va foydali taomga qisqartiraman",[5,-2,3],"good","Menyu muhandisligi","Isrof 4% ga tushdi, oshxona tezlashdi, mijozlar tanlashda kamroq ikkilandi."],
  ["Kechqurun qolgan taomni ertasi kuni “kun taomi” sifatida sotaman",[3,-4,-10],"bad","Eski taomni sotish","Isrof kamaydi, lekin bir mijoz zaharlanib qoldi va bu tarmoqda tarqaldi."],
  ["Qolgan taomni yopilishdan 1 soat oldin 50% arzon sotaman",[1,5,-1],"mid","Kechki chegirma","Isrof kamaydi, lekin ba'zi mijozlar ataylab kechroq kela boshladi."]]},
 {s:"Mijozlar ofitsiantni chaqirish uchun 5–7 daqiqa kutadi. Stollarga QR-menyu qo‘yish taklif qilindi.",o:[
  ["QR-menyu qo‘yaman, lekin ofitsiant har stolga baribir kelib, tavsiya beradi",[3,8,5],"good","Texnologiya + inson","Buyurtma tezlashdi, ofitsiant esa qimmatroq taomlarni tavsiya qilishga vaqt topdi: chek oshdi."],
  ["QR-menyu qo‘yib, 2 ta ofitsiantni qisqartiraman",[4,-5,-6],"bad","Insonni olib tashlash","Xarajat kamaydi, lekin yoshi kattalar QR bilan qiynaldi va xizmat “sovuq” bo‘lib qoldi."],
  ["Yana bitta ofitsiant yollayman",[-3,3,4],"mid","Xodim qo‘shish","Kutish qisqardi, lekin xarajat oshdi."]]},
 {s:"Ko‘chadan o‘tib ketayotganlar oynadan ichkariga qarab, “bo‘sh ekan” deb kirmaydi. Soat 12 gacha zal deyarli bo‘sh.",o:[
  ["Ertalabki mijozlarni deraza yonidagi stollarga o‘tqazaman",[2,8,1],"good","Ijtimoiy isbot","Oynadan odamlar ko‘rinib, o‘tkinchilar ham kira boshladi."],
  ["Kirishga “Bugun 30% chegirma” banneri osaman",[-2,8,-2],"bad","Chegirma signali","Ba'zilar kirdi, lekin bo‘sh zal + chegirma “bu yer yaxshi emas” degan taassurot berdi."],
  ["Derazalarni qorong‘i plyonka bilan yopaman",[0,-2,0],"mid","Yashirish","Bo‘shlik ko‘rinmay qoldi, lekin jonli joy ham ko‘rinmay qoldi."]]},
 {s:"Yetkazib berish ilovasi “Top restoran” belgisini va birinchi o‘rinni 25% komissiya evaziga taklif qilyapti (hozir 18%).",o:[
  ["1 oyga sinab, qo‘shimcha buyurtmalardan sof foyda chiqsa davom etaman",[1,8,1],"good","Sinov va hisob","Sinov ko‘rsatdiki, qo‘shimcha buyurtma komissiya farqini qoplamadi: o‘z vaqtida to‘xtadingiz."],
  ["Darhol roziman: birinchi o‘rinda bo‘lish — bu reklama",[-5,15,0],"bad","Hisobsiz qaror","Buyurtmalar oshdi, lekin har buyurtmadagi foyda kamayib, umumiy foyda tushdi."],
  ["Rad etib, o‘z Telegram botim orqali buyurtma qabul qilaman",[1,-3,2],"mid","O‘z kanali","Komissiyasiz buyurtma bor, lekin yangi mijozlar kam keldi."]]},
 {s:"Somsa yoki non narxini 10% oshirishingiz kerak: un va go‘sht qimmatladi. Mahalla mijozlari narxga juda sezgir.",b:["Somsaxona","Nonvoyxona","Osh markazi","Choyxona","Shashlikxona"],o:[
  ["Narxni o‘zgartirmay, hajmni sal kichraytiraman va buni ochiq e'lon qilaman: “narx o‘sha, hajm 10% kichik”",[3,-2,4],"good","Ochiq moslashish","Mijozlar halollikni qadrladi: ko‘pi qoldi."],
  ["Jimgina hajmni kichraytiraman, hech kimga aytmayman",[4,-4,-10],"bad","Shrinkflation","Bir mijoz tarozida tortib, buni ijtimoiy tarmoqqa yozdi."],
  ["Narxni 10% oshiraman",[3,-6,0],"mid","To‘g‘ridan-to‘g‘ri oshirish","Foyda tiklandi, lekin ba'zi doimiylar arzonroq joyga o‘tdi."]]}
],
onlayn:[
 {s:"Instagram'da 40 ming obunachingiz bor, lekin postlar 1 500 dan ortiq ko‘rilmayapti. Obunachilarning yarmi 2 yil oldingi konkursdan kelgan.",o:[
  ["Sotiladigan mahsulot bo‘yicha qisqa Reels'larga o‘taman va konkurs obunachilarini “nofaol” deb qabul qilaman",[1,12,5],"good","Faol auditoriya","Reels yangi, qiziqqan odamlarni olib keldi: obunachi kam o‘sdi, lekin sotuv oshdi."],
  ["Yana bitta katta konkurs o‘tkazaman: iPhone yutish",[-6,15,-3],"bad","Konkurs obunachilari","Obunachi 60 mingga yetdi, lekin ular sovg‘a uchun kelgan edi: qamrov yanada tushdi."],
  ["Har kuni 3 tadan post joylayman",[-1,3,0],"mid","Ko‘proq post","Biroz ko‘rinish oshdi, lekin sifatsiz postlar faollikni yanada pasaytirdi."]]},
 {s:"Mijoz 3 ta mahsulotni savatga soldi, lekin yetkazish 25 000 so‘m ekanini ko‘rib, buyurtmani tugatmadi. Bunday holatlar 45%.",o:[
  ["Yetkazish narxini birinchi sahifadayoq ko‘rsataman va 300 000 dan yuqorida bepul qilaman",[3,15,6],"good","Oldindan ochiqlik","Kutilmagan narx yo‘qoldi, ko‘pchilik bepul yetkazish uchun yana bitta mahsulot qo‘shdi."],
  ["Yetkazishni mahsulot narxiga qo‘shib, “bepul yetkazish” deb yozaman",[3,5,-6],"bad","Yashirin narx","Savat tashlash kamaydi, lekin narxlar qimmat ko‘rinib, yangi mijozlar raqibga ketdi."],
  ["Savatni tashlaganlarga eslatma yuboraman",[1,5,1],"mid","Eslatma","Ba'zilar qaytdi, lekin sabab hal bo‘lmadi."]]},
 {s:"Mahsulotingizni nusxalab, 30% arzonga sotayotgan sotuvchi chiqdi. Sizning suratlaringizdan foydalanyapti.",o:[
  ["Platformaga mualliflik shikoyatini yuboraman va o‘z sahifamda “original”ni qanday tanishni ko‘rsataman",[0,8,10],"good","Brendni himoya qilish","Nusxa e'lonlar olib tashlandi, mijozlar esa originalga ko‘proq ishondi."],
  ["Narxni ham 30% tushiraman",[-6,5,-2],"bad","Narx urushi","Nusxachi yana tushirdi, siz esa marjani yo‘qotdingiz."],
  ["Izohlarda uni ochiq tanqid qilaman",[0,3,-5],"mid","Ommaviy janjal","Janjal tarqaldi, lekin ba'zilar sizni “raqobatdan qo‘rqqan” deb o‘yladi."]]},
 {s:"Qaytarilgan tovarlar 22% ga yetdi. Eng ko‘p sabab: “suratdagidan boshqacha ekan”.",o:[
  ["Suratlarni filtrlarsiz, kunduzgi yorug‘likda va telefonda olingan videoni qo‘shaman",[2,-2,12],"good","Haqiqiy ko‘rinish","Ba'zilar sotib olmay qoldi, lekin qaytarishlar 8% ga tushdi va ishonch oshdi."],
  ["Qaytarishni pullik qilaman: yetkazish xarajatini mijoz to‘laydi",[2,-6,-6],"bad","To‘siq","Qaytarishlar kamaydi, lekin norozi mijozlar yomon sharh yozdi."],
  ["Suratlarni yanada chiroyli qayta ishlataman",[0,8,-8],"mid","Yaxshiroq surat","Sotuv oshdi, qaytarishlar ham oshdi."]]},
 {s:"Telegram kanalingizda 8 000 obunachi. Kuniga 5–6 ta reklama posti chiqarasiz, obunachilar har hafta 150 tadan kamayyapti.",o:[
  ["Kuniga 1 ta sotuv posti va 2 ta foydali post qilaman: maslahat, mijoz natijasi",[1,8,8],"good","Qiymat va sotuv muvozanati","Kamayish to‘xtadi, sotuv postlarining konversiyasi esa oshdi."],
  ["Reklamani kuniga 10 taga oshiraman: obunachilar kamaysa ham, sotuvlar ko‘payadi",[2,-12,-6],"bad","Spam","Qisqa muddat sotuv bo‘ldi, keyin kanal tez bo‘shab qoldi."],
  ["Kanalga ovoz berish va savollar qo‘shaman",[0,3,2],"mid","Faollik","Faollik biroz oshdi, lekin reklama bosimi qoldi."]]},
 {s:"Bitta mahsulotingiz umumiy sotuvning 70% ini beradi. Yetkazib beruvchi narxini 25% oshirishini aytdi.",o:[
  ["Ikkinchi yetkazib beruvchini topib, bir vaqtning o‘zida ikkalasidan olaman va narx haqida qayta gaplashaman",[3,0,3],"good","Bog‘liqlikni kamaytirish","Muqobil bo‘lgach, birinchi yetkazib beruvchi narxni 10% ga tushirdi."],
  ["Narx oshishini to‘liq mijozga o‘tkazaman",[1,-10,-2],"bad","Xarajatni o‘tkazish","Asosiy mahsulot sotuvi keskin tushdi."],
  ["Rozi bo‘lib, marjamni kamaytiraman",[-4,0,0],"mid","Qabul qilish","Mijoz yo‘qolmadi, lekin foyda keskin kamaydi."]]}
],
chakana:[
 {s:"Do‘koningizda o‘g‘irlik oyiga 3 mln ga yetdi. Kamera o‘rnatish 8 mln turadi.",o:[
  ["Kirish oldiga “kamerada siz” ekranini qo‘yib, qimmat tovarlarni kassa yaqiniga ko‘chiraman",[2,0,2],"good","Kuzatuv hissi","Arzon yechim bilan o‘g‘irlik yarmiga tushdi."],
  ["Har xaridorning sumkasini chiqishda tekshiraman",[1,-10,-8],"bad","Gumon bilan munosabat","O‘g‘irlik kamaydi, lekin halol mijozlar haqoratlangandek his qilib, kelmay qo‘ydi."],
  ["8 mln ga kamera o‘rnataman",[-6,0,2],"mid","Kamera","Natija bor, lekin pul 3 oyda qaytadi."]]},
 {s:"Do‘koningiz Telegram orqali buyurtma qabul qiladi. Buyurtmalarning 30% i noto‘g‘ri yig‘iladi: “sut o‘rniga kefir keldi”.",o:[
  ["Yig‘ilgan buyurtma suratini yuborishdan oldin mijozga tasdiqlash uchun jo‘nataman",[0,5,10],"good","Tasdiqlash qadami","Xatolar deyarli yo‘qoldi, mijozlar esa e'tiborni sezdi."],
  ["Xato bo‘lsa, keyingi buyurtmaga 10% chegirma beraman",[-3,2,1],"bad","Kompensatsiya","Chegirma xatoni to‘xtatmadi, faqat xarajat qo‘shdi."],
  ["Faqat tajribali sotuvchi yig‘adi",[-1,0,4],"mid","Mas'ul odam","Xato kamaydi, lekin u band bo‘lganda buyurtmalar kechikdi."]]},
 {s:"Yangi mahsulot olib keldingiz, lekin odamlar uni tanimaydi va olmayapti. 200 dona omborda turibdi.",o:[
  ["Kassa yonida tatib ko‘rish yoki sinab ko‘rish va mashhur mahsulot bilan yonma-yon qo‘yish",[2,8,4],"good","Sinab ko‘rish","Sinab ko‘rganlar olib ketdi, ba'zilari qayta keldi."],
  ["Narxni yarmiga tushiraman",[-3,6,-1],"bad","Chuqur chegirma","Sotildi, lekin endi u “arzon mahsulot” deb eslab qolindi va to‘liq narxda sotilmadi."],
  ["Mahsulotni javonda ko‘z balandligiga qo‘yaman",[1,3,0],"mid","Joylashuv","Ko‘rindi, lekin tanimagan odam baribir olishga ikkilandi."]]}
],
gozallik:[
 {s:"Eng mashhur ustangiz o‘z saloniga ketmoqchi va mijozlarining raqamlari uning telefonida.",o:[
  ["Unga saloningizda ulush yoki “o‘z brendi ostida ijara kreslo” taklif qilaman, mijoz bazasini salon tizimiga o‘tkazaman",[-2,3,8],"good","Hamkorlikka aylantirish","Usta qoldi, mijozlar ham, endi esa baza salonniki."],
  ["Unga ketgan taqdirda mijozlarni olib ketmasligi haqida tilxat yozdiraman",[0,-8,-8],"bad","Qo‘rqitish","Usta xafa bo‘lib, darhol ketdi va mijozlari baribir ergashdi."],
  ["Hech narsa qilmayman",[0,-10,0],"mid","Passiv","Usta ketdi va mijozlarning yarmini olib ketdi."]]},
 {s:"Xizmatdan keyin mijozlarning 20% i “natija yoqmadi” deb pulni qaytarishni talab qiladi.",o:[
  ["Xizmatdan oldin 2 daqiqalik suhbat va namunaviy suratlar orqali natijani kelishib olaman",[1,5,10],"good","Kutishni boshqarish","Kelishilgan natija bilan noroziliklar keskin kamaydi."],
  ["Pul qaytarishni umuman qilmayman",[2,-8,-10],"bad","Qat'iy rad","Norozilar ijtimoiy tarmoqda yomon sharh yozdi."],
  ["Bepul tuzatib beraman",[-2,3,6],"mid","Tuzatish","Mijozlar qoldi, lekin ustalarning vaqti ketdi."]]},
 {s:"Saloningiz Instagram'ida faqat chiroyli natija suratlari. Yangi mijozlar “narxi qancha?” deb yozib, javobni olib, jim bo‘ladi.",o:[
  ["Qisqa Reels: jarayon, ishlatilgan mahsulot va nega aynan shu narx, so‘ng narxlarni ochiq yozaman",[2,12,8],"good","Qiymatni tushuntirish","Narxni ko‘rgan odam nima uchun to‘layotganini ham ko‘rdi: so‘rovdan yozilishga o‘tish oshdi."],
  ["Narxni yozmayman, “Direct'ga yozing”, javobni kechiktiraman",[0,-6,-4],"bad","Yashirish","Ko‘p odam javobni kutmay ketdi."],
  ["Birinchi xizmatga 20% chegirma e'lon qilaman",[-2,8,0],"mid","Chegirma","Yangi mijozlar keldi, lekin ko‘pi qaytmadi."]]}
],
talim:[
 {s:"O‘quv markazingizning eng yaxshi o‘qituvchisi o‘z guruhini ochib, o‘quvchilarni olib ketmoqchi.",o:[
  ["Unga markazda o‘z “mualliflik kursi”ni ochib, daromaddan ulush berishni taklif qilaman",[-2,5,8],"good","Ichki tadbirkorlik","O‘qituvchi qoldi va yangi kurs qo‘shimcha o‘quvchilar olib keldi."],
  ["Ota-onalarga uning ketishi haqida yomon gaplar aytaman",[0,-8,-12],"bad","Obro‘ga zarba","Ota-onalar bu gaplarni yoqtirmadi va ba'zilari ikkalasidan ham ketdi."],
  ["Oyligini 15% oshiraman",[-3,2,3],"mid","Oylik oshirish","Hozircha qoldi, lekin uning maqsadi pul emas, mustaqillik edi."]]},
 {s:"Ota-onalar Telegram guruhida markaz haqida shikoyat qila boshlashdi: “uyga vazifa yo‘q, natija ko‘rinmaydi”.",o:[
  ["Guruhda ochiq javob berib, haftalik vazifa tizimi va oylik ochiq dars kunini e'lon qilaman",[0,8,12],"good","Ochiq javob","Shikoyat qiluvchilar o‘zgarishni ko‘rib, tinchlandi va maqtay boshladi."],
  ["Guruhni yopib, ota-onalar bilan faqat shaxsan gaplashaman",[0,-6,-10],"bad","Yopish","Ota-onalar boshqa guruh ochib, u yerda yanada qattiq gapira boshladi."],
  ["Shikoyat qilganlarga shaxsan qo‘ng‘iroq qilaman",[0,2,4],"mid","Shaxsiy aloqa","Ba'zilar tinchidi, lekin guruhdagi boshqalar javobni ko‘rmadi."]]}
],
tibbiyot:[
 {s:"Klinikangiz Google'da “narxlari qimmat” degan sharhlar oldi. Narxlaringiz haqiqatan raqiblardan 20% yuqori, lekin uskunalar yangi.",o:[
  ["Har sharhga javob yozib, nima uchun narx yuqori ekanini aniq misol bilan tushuntiraman va uskunalarni ko‘rsataman",[0,8,10],"good","Qiymatni tushuntirish","O‘qiganlar farqni tushundi: qimmat narx sifat belgisi bo‘lib qoldi."],
  ["Tanishlarga ijobiy sharh yozdiraman",[0,5,-12],"bad","Soxta sharh","Reyting ko‘tarildi, lekin bir bemor soxta sharhlarni aniqlab, buni ochiq yozdi."],
  ["Narxlarni 20% tushiraman",[-6,8,0],"mid","Narx tushirish","Bemorlar ko‘paydi, lekin yangi uskunaning puli qaytmay qoldi."]]},
 {s:"Bemorlar qabulga kelganda 20 daqiqa anketa to‘ldiradi va shifokor ko‘rgani atigi 10 daqiqa qoladi.",o:[
  ["Anketani Telegram orqali oldindan to‘ldirishni joriy qilaman",[0,6,10],"good","Oldindan tayyorgarlik","Qabul vaqti to‘liq bemorga sarflandi va qoniqish oshdi."],
  ["Anketani butunlay olib tashlayman",[0,3,-6],"bad","Muhim qadamni yo‘qotish","Tezlashdi, lekin allergiya haqida bilmay, bitta xavfli holat yuz berdi."],
  ["Qabul vaqtini 40 daqiqaga uzaytiraman",[-3,0,4],"mid","Vaqt qo‘shish","Bemorlar xursand, lekin kuniga qabul soni kamaydi."]]}
],
avto:[
 {s:"Ustaxonangizda ish ko‘p, lekin mijozlar mashinasini olishga kelganda u hali tayyor bo‘lmaydi. Har kuni 3–4 janjal.",o:[
  ["Mashina qabul qilinganda yozma tayyorlik vaqti va har bosqichda Telegram'da surat bilan xabar",[0,8,12],"good","Jarayonni ko‘rsatish","Mijoz har bosqichni ko‘rdi va kechikish bo‘lsa ham oldindan bildi: janjallar to‘xtadi."],
  ["Har mijozga “ertaga tayyor” deyman, keyin kechiktiraman",[1,-5,-12],"bad","Yolg‘on va'da","Mijozlar qabul qilindi, lekin keyin hammasi norozi bo‘lib ketdi."],
  ["Kuniga kamroq mashina qabul qilaman",[-2,-3,5],"mid","Hajmni kamaytirish","Kechikish kamaydi, lekin daromad ham kamaydi."]]},
 {s:"Siz ehtiyot qismni 15% ustama bilan sotasiz. Mijozlar o‘zi bozordan olib keladi va faqat ish haqini to‘laydi.",b:["Avtoservis","Shina markazi","Avto tyuning","Detayling studiyasi"],o:[
  ["O‘zimizdan olingan qismga 6 oylik kafolat beraman, olib kelingan qismga kafolat yo‘q",[3,0,6],"good","Kafolat bilan farqlash","Mijozlar kafolat uchun qismni sizdan olishni boshladi."],
  ["Mijozning qismi bilan ishlashni rad etaman",[1,-12,-4],"bad","Majburlash","Mijozlar ketdi, ustaxona bo‘shab qoldi."],
  ["Ustamani 5% ga tushiraman",[-2,4,1],"mid","Narx","Ba'zilar sizdan oldi, lekin foyda kamaydi."]]}
],
qurilish:[
 {s:"Mijoz ish o‘rtasida loyihani 3 marta o‘zgartirdi. Har o‘zgarish sizga 2 kunlik ish va material xarajati bo‘ldi.",o:[
  ["O‘zgarishlar uchun yozma tartib kiritaman: har o‘zgarish narxi va muddati imzolangandan keyin bajariladi",[4,0,8],"good","O‘zgarishni boshqarish","Mijoz o‘zgarishlar narxini ko‘rib, kamroq o‘zgartirdi, qilinganlari esa to‘landi."],
  ["Mijoz bilan janjallashib, ishni to‘xtataman",[-3,-8,-10],"bad","Ziddiyat","Ish to‘xtadi, mijoz esa sizni tarmoqda yomonlay boshladi."],
  ["O‘zgarishlarni bepul qilaman, mijoz xursand bo‘lsin",[-5,2,4],"mid","Yon berish","Mijoz xursand, lekin bu loyiha zararga chiqdi."]]},
 {s:"Oyiga 20 ta so‘rov keladi. Ularning yarmi “shunchaki narx bilmoqchi” va smeta tayyorlashga har biriga 4 soat ketadi.",o:[
  ["Saytda “taxminiy kalkulyator” qilaman: m² va ish turini kiritsa, oraliq narx chiqadi, aniq smeta esa faqat zamerdan keyin",[3,8,6],"good","Saralash","Qiziquvchilar narxni o‘zi bildi, jiddiylar esa zamerga yozildi: vaqt tejaldi."],
  ["Smetani pullik qilaman: 300 000 so‘m",[2,-10,-2],"bad","To‘siq","Vaqt tejaldi, lekin jiddiy mijozlar ham boshqa firmaga ketdi."],
  ["Har so‘rovga smeta yozishda davom etaman",[-2,0,2],"mid","Hammaga xizmat","Hamma xursand, lekin vaqtingiz ishdan ko‘ra smetaga ketyapti."]]}
],
xizmat:[
 {s:"Mijozlaringiz faqat sarafon orqali keladi. Oyiga 5–6 ta buyurtma, lekin bu yetmayapti.",o:[
  ["Mamnun mijozlardan qisqa video-sharh olib, ularga tavsiya qilgan do‘stiga chegirma kodini beraman",[1,12,8],"good","Sarafonni kuchaytirish","Sarafon tizimlashdi: har mamnun mijoz 1–2 ta yangi mijoz olib keldi."],
  ["Reklama agentligiga oyiga 5 mln to‘layman",[-5,8,0],"bad","Tayyorgarliksiz reklama","Kliklar bo‘ldi, lekin notanishlar ishonch yo‘qligidan buyurtma bermadi."],
  ["Narxni tushirib, ko‘proq buyurtma olaman",[-3,6,-1],"mid","Arzonlash","Buyurtma oshdi, lekin har ishdagi foyda kamaydi."]]},
 {s:"Siz har ishni o‘zingiz bajarasiz. Buyurtma ko‘p, lekin yordamchi yollasangiz, sifat tushishidan qo‘rqasiz.",o:[
  ["Yordamchiga oddiy ishlarni beraman, yakuniy tekshiruvni o‘zim qilaman va har ishga tekshiruv ro‘yxati yozaman",[4,10,4],"good","Delegatsiya va standart","Sig‘im ikki baravar oshdi, sifat esa saqlandi."],
  ["Yordamchiga butun buyurtmani beraman va tekshirmayman",[4,8,-10],"bad","Nazoratsiz topshirish","Buyurtma ko‘paydi, lekin bir nechta ish sifatsiz chiqdi."],
  ["Narxni oshirib, kamroq buyurtma olaman",[3,-5,2],"mid","Narx bilan saralash","Foyda oshdi, lekin o‘sish to‘xtadi."]]}
],
turizm:[
 {s:"Mehmonxonangizda xodimlar mehmonlarga xorijiy tilda javob bera olmaydi. Xorijiy mehmonlar ulushi 40%.",b:["Mehmonxona","Mehmon uyi","Dam olish oromgohi","Ekskursiya xizmati"],o:[
  ["Qabulxonaga ingliz tilini biladigan bitta xodim, qolganlarga esa tayyor iboralar kartochkasi va tarjimon ilovasi",[-2,8,10],"good","Aqlli moslashish","Mehmonlar o‘zini tushunilgan his qildi va sharhlarda shuni alohida yozdi."],
  ["Hamma xodimni 3 oylik til kursiga yuboraman",[-6,2,4],"bad","Qimmat va sekin","Xarajat katta, natija esa faqat bir necha oydan keyin."],
  ["Hech narsa qilmayman: mehmonlar baribir keladi",[0,-6,-6],"mid","Passiv","Xorijiy mehmonlar keldi, lekin yomon sharhlar ko‘paydi."]]},
 {s:"Turlarni sotganingizda mijozlar faqat narxga qaraydi va eng arzonini tanlaydi.",b:["Turagentlik","Umra va haj xizmati"],o:[
  ["Uch variantni yonma-yon ko‘rsataman: arzon, o‘rta, premium — har birida nima kiritilgan va nima yo‘q",[4,10,6],"good","Tanlovni tuzish","Ko‘pchilik farqni ko‘rib, o‘rta variantni tanladi."],
  ["Faqat eng arzon variantni taklif qilaman",[-2,10,0],"bad","Arzonlik","Ko‘p sotildi, lekin foyda kam va mijozlar sifatdan norozi bo‘ldi."],
  ["Faqat premium variantni taklif qilaman",[3,-8,0],"mid","Premium","Har sotuvda foyda yuqori, lekin sotuvlar soni keskin tushdi."]]}
]};
const H=window.HARDNEW=window.HARDNEW||{};for(const k in A)H[k]=(H[k]||[]).concat(A[k]);})();
