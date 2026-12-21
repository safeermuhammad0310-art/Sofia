/* YANGI MURAKKAB VAZIYATLAR, 2-to'plam: kam qamrab olingan bizneslar uchun */
(function(){const A={
avto:[
 {s:"Instruktor bilan mashq qiladigan mashinangiz soatiga 120 000 so‘m. O‘quvchilar 10 soatlik paketni qimmat deb, soatbay olishadi va 3–4 soatdan keyin to‘xtab qoladi.",b:["O‘quv mashinasi ijarasi","Haydovchilik maktabi"],o:[
  ["Paketni “imtihondan o‘tguncha” qilaman: 12 soat va o‘ta olmasa, 2 soat bepul",[4,12,10],"good","Natija kafolati","Odam soatni emas, natijani sotib oldi: paket sotuvi oshdi, ko‘pchilik 12 soatda o‘tdi."],
  ["Soatbay narxni 90 000 ga tushiraman: arzon bo‘lsa, ko‘proq soat olishadi",[-4,10,0],"bad","Narxni tushirish","Soatlar biroz oshdi, lekin o‘quvchilar baribir 4–5 soatda to‘xtadi, foyda esa tushdi."],
  ["10 soatlik paketga 10% chegirma beraman",[1,5,2],"mid","Paket chegirmasi","Ozgina ta'sir qildi: chegirma “nega 10 soat kerak?” degan savolga javob bermadi."]]},
 {s:"Mashinangiz har kuni 4–5 soat bo‘sh turadi: ertalab 7–9 va kechki 20 dan keyin hech kim yozilmaydi.",b:["O‘quv mashinasi ijarasi","Avto ijara"],o:[
  ["Bo‘sh soatlarni 30% arzon “ishdan oldin/keyin” tarifi qilib, ishlaydiganlarga reklama qilaman",[4,12,3],"good","Bo‘sh sig‘imni sotish","Ishlaydigan odamlar aynan shu vaqtni qidirayotgan ekan: bo‘sh soatlar to‘ldi."],
  ["Hamma soatlarni 20% arzonlashtiraman",[-3,8,0],"bad","Umumiy chegirma","Band soatlar ham arzonlashdi, bo‘sh soatlar esa baribir bo‘sh qoldi."],
  ["Bo‘sh soatlarda mashinani taksiga beraman",[3,0,-3],"mid","Boshqa foydalanish","Pul keldi, lekin mashina eskirdi va bir o‘quvchi dars vaqtida mashina yo‘qligidan norozi bo‘ldi."]]},
 {s:"Avtomoykangiz yonida yangi moyka ochildi: “yuvish 30 000” (sizda 50 000). Ular 15 daqiqada, siz 40 daqiqada yuvasiz, chunki ichini ham tozalaysiz.",b:["Avtomoyka","Detayling studiyasi"],o:[
  ["Ikki xizmat qilaman: “tez tashqi” 30 000 va “to‘liq” 60 000, farqini suratlarda ko‘rsataman",[4,15,6],"good","Xizmatni bo‘lish","Shoshilayotgan tez yuvishni oldi, mashinasini yaxshi ko‘radigan to‘liqni: ikkala mijoz ham qoldi."],
  ["Narxni 30 000 ga tushirib, sifatni saqlayman",[-6,15,3],"bad","Narx urushi","Mijoz ko‘paydi, lekin 40 daqiqalik ish 30 000 ga zararga ishladi va navbat uzaydi."],
  ["Hech narsa o‘zgartirmayman: sifatni bilganlar baribir keladi",[0,-10,0],"mid","Passiv","Doimiylar qoldi, lekin yangi mijozlar arzon tomonga ketdi."]]},
 {s:"Avtosalonda kredit bilan olganlar 2–3 oydan keyin “mashina qimmatga tushdi” deb shikoyat yozmoqda: sug‘urta va xizmat narxlari oldindan aytilmagan.",b:["Avtosalon"],o:[
  ["Har mashinaga “oyiga jami xarajat” varag‘ini beraman: kredit, sug‘urta, yoqilg‘i, servis",[0,5,15],"good","To‘liq ochiqlik","Bir necha mijoz arzonroq modelni tanladi, lekin shikoyatlar to‘xtadi va tavsiyalar ko‘paydi."],
  ["Faqat oylik kredit to‘lovini katta qilib ko‘rsataman: sotuv uchun shu muhim",[4,10,-12],"bad","Yarim haqiqat","Sotuv oshdi, keyin esa norozi mijozlar ijtimoiy tarmoqlarda salonni nomini chiqardi."],
  ["Birinchi yilgi servisni bepul qilaman",[-4,6,5],"mid","Bonus","Shikoyatlar biroz kamaydi, lekin xarajat sizga tushdi va asosiy muammo — kutilmagan narx — qoldi."]]},
 {s:"Ehtiyot qismlar do‘konida original va arzon analog bor. Mijozlar arzonini oladi, keyin buzilganda “sifatsiz sotdingiz” deb qaytib keladi.",b:["Ehtiyot qismlar do‘koni","Avtoservis","Shina markazi"],o:[
  ["Har qismda “yaxshi / yaxshiroq / eng yaxshi” yorlig‘i va har birining xizmat muddatini yozaman",[3,8,10],"good","Tanlovni ochiq qilish","Mijoz arzonini o‘zi bilib tanladi: shikoyatlar kamaydi, ko‘pchilik o‘rtasini oldi."],
  ["Arzon analoglarni butunlay sotuvdan olib tashlayman",[2,-12,2],"bad","Tanlovni yo‘qotish","Shikoyat yo‘qoldi, lekin arzon qidiruvchilar raqibga ketdi va u yerdan originalni ham ola boshladi."],
  ["Sotuvchi har mijozga originalni olishni maslahat beradi",[1,0,2],"mid","Og‘zaki maslahat","Ba'zilar tingladi, ko‘pchilik baribir arzonini oldi."]]},
 {s:"Tyuning studiyangiz Instagram'da chiroyli, lekin so‘rovlarning 70% i “qonuniymi? jarima solishmaydimi?” degan savol bilan to‘xtaydi.",b:["Avto tyuning","Detayling studiyasi"],o:[
  ["Qonunga mos ishlar ro‘yxatini va har birining ruxsat hujjatlarini e'lon qilaman, noqonuniy ishni rad etaman",[-1,10,12],"good","Xavfni yo‘qotish","Qo‘rquv yo‘qoldi: qonuniy ishga ishonch bilan buyurtma berishdi."],
  ["“Hech kim tekshirmaydi” deb ishontirib, barcha buyurtmani qabul qilaman",[3,8,-12],"bad","Xavfni yashirish","Bir necha oy ishladi, keyin jarima olgan mijozlar studiyani ayblab, ochiq yozishdi."],
  ["Bu savolga Direct'da shaxsan javob beraman",[0,3,2],"mid","Shaxsiy javob","Ba'zilarni ishontirdi, lekin javob ommaviy bo‘lmagani uchun savollar kamaymadi."]]},
 {s:"Taksi xizmatingizda mijozlar “haydovchi kelguncha narx o‘zgaradi” deb shikoyat qiladi. Kechqurun narx 1,8 baravar oshadi.",b:["Taksi xizmati"],o:[
  ["Buyurtma paytida narxni qat'iy belgilayman va oshganini oldindan sababi bilan ko‘rsataman",[0,10,12],"good","Qat'iy narx","Mijoz oshgan narxni ham bilib qabul qildi: shikoyatlar to‘xtadi."],
  ["Kechki koeffitsiyentni yashirib, oxirida jami summani ko‘rsataman",[4,-5,-12],"bad","Yashirin narx","Tushum oshdi, lekin mijozlar “aldab olishadi” deb raqib ilovaga o‘tdi."],
  ["Kechki koeffitsiyentni butunlay olib tashlayman",[-5,8,4],"mid","Narxni tekislash","Mijozlar xursand, lekin kechqurun haydovchilar ishlamay qo‘ydi va mashina topilmay qoldi."]]}
],
xizmat:[
 {s:"Ko‘chish xizmatida mijozlar “narsam singan bo‘lsa kim javob beradi?” deb qo‘rqadi. Raqiblar ham buni yashiradi.",b:["Ko‘chish va yuk tashish"],o:[
  ["Har buyurtmaga yozma kafolat: singan narsani 3 kunda qoplayman, va har buyumni suratga olaman",[-2,15,12],"good","Xavfni o‘zimga olish","Qo‘rquv yo‘qoldi va siz yagona “javob beradigan” firma bo‘ldingiz. Qoplash xarajati kichik chiqdi."],
  ["Narxni 20% arzon qilib, “ehtiyot bo‘lamiz” deb va'da beraman",[-3,8,0],"bad","Og‘zaki va'da","Arzonga keldi, lekin birinchi singan shkafdan keyin janjal chiqdi va kafolat yo‘qligi ma'lum bo‘ldi."],
  ["Qimmat buyumlarni mijozning o‘zi tashishini so‘rayman",[0,-5,2],"mid","Mas'uliyatni qaytarish","Xavf kamaydi, lekin mijozlar uchun xizmat foydasi ham kamaydi."]]},
 {s:"Telefon ta'mirida mijozlar telefonni qoldirishdan qo‘rqadi: “ichidan detal almashtirib qo‘ysa-chi?”",b:["Telefon ta'miri"],o:[
  ["Ta'mirni mijoz ko‘z oldida, kamera ostida qilib, eski detalni qaytarib beraman",[0,15,12],"good","Ko‘rinadigan halollik","Mijoz hammasini o‘z ko‘zi bilan ko‘rdi: ishonch va tavsiyalar keskin oshdi."],
  ["Narxni 30% arzon qilib, “eng arzon usta” deb reklama qilaman",[-3,10,-3],"bad","Arzonlik","Arzon narx gumonni kuchaytirdi: “arzon bo‘lsa, demak detalini almashtiradi” degan gap tarqaldi."],
  ["3 oylik kafolat beraman",[-1,6,6],"mid","Kafolat","Ishonch biroz oshdi, lekin “detal almashtirish” qo‘rquvi qoldi."]]},
 {s:"Buxgalteriya xizmatingiz 15 ta mijozga oyiga 1,5 mln dan. Yangi mijoz olish uchun vaqt yo‘q, lekin daromad yetmayapti.",b:["Buxgalteriya xizmati","Yuridik maslahat"],o:[
  ["Mijozlarni 3 tarifga bo‘laman: asosiy, standart, “to‘liq hamroh”, va eng ko‘p vaqt olganlarni qimmat tarifga o‘tkazaman",[6,-2,4],"good","Narxni qiymatga bog‘lash","Ko‘p vaqt olganlar ko‘proq to‘ladi, 2 tasi ketdi, lekin daromad 40% oshdi va vaqt bo‘shadi."],
  ["Hammaga bir xil narxni 2 mln ga oshiraman",[4,-8,-4],"bad","Umumiy narx oshirish","Kichik mijozlar ketdi, eng ko‘p vaqt oladiganlar esa qoldi: ish kamaymadi."],
  ["Kechasi ham ishlab, yana 5 ta mijoz olaman",[4,5,-5],"mid","Ko‘proq ishlash","Daromad oshdi, lekin xatolar ko‘paydi va bir mijoz soliq jarimasiga uchradi."]]},
 {s:"Huquqiy maslahat uchun birinchi uchrashuv bepul. Kelganlarning 80% i maslahatni olib, keyin o‘zi hal qilishga harakat qiladi.",b:["Yuridik maslahat","Buxgalteriya xizmati"],o:[
  ["Birinchi uchrashuvni 15 daqiqalik bepul “holatni baholash”ga qisqartiraman, yechimni esa pullik qilaman",[5,-2,4],"good","Bepul va pullikni ajratish","Odamlar muammosi jiddiy ekanini bildi, yechim uchun esa to‘lashga tayyor bo‘lib qoldi."],
  ["Bepul uchrashuvni to‘xtatib, birinchi uchrashuvdan 500 000 olaman",[3,-12,-2],"bad","To‘siq qo‘yish","Bepul maslahatchilar ketdi, lekin bular orasida katta ishlar ham bor edi."],
  ["Bepul uchrashuvda ataylab kamroq gapiraman",[1,-3,-6],"mid","Ma'lumotni yashirish","Ba'zilar shartnoma tuzdi, lekin ko‘pchilik buni sezib, yaxshi taassurot qoldirmadi."]]}
],
turizm:[
 {s:"Bolalar o‘yin markazingizga ota-onalar bolani olib keladi va 2 soat telefonda o‘tiradi. Kirish 50 000, ota-onalar uchun hech narsa yo‘q.",b:["Bolalar o‘yin markazi"],o:[
  ["Ota-onalar uchun qahva va sokin hudud ochib, “bola + qahva” to‘plamini sotaman",[5,10,6],"good","Ikkinchi mijozga xizmat","Ota-onalar uzoqroq qoldi va har tashrifdan qo‘shimcha savdo bo‘ldi."],
  ["Vaqtni 1 soat bilan cheklab, ortiqchasiga pul olaman",[3,-6,-4],"bad","Vaqt cheklovi","Tushum biroz oshdi, lekin ota-onalar shoshilib qoldi va kamroq qayta kela boshladi."],
  ["Kirishni 40 000 ga tushiraman",[-3,6,0],"mid","Chegirma","Ozgina ko‘proq odam keldi, lekin har tashrif foydasi kamaydi."]]},
 {s:"Kinoteatrda ish kunlari kunduzgi seanslarda zal 10% to‘ladi. Chipta 45 000.",b:["Kinoteatr"],o:[
  ["Kunduzgi seanslarni pensionerlar va onalar uchun “bola bilan seans” (yorug‘roq zal, pastroq ovoz) qilaman",[4,12,6],"good","Yangi segment","Kunduzi bo‘sh bo‘lgan aynan shu odamlar keldi va do‘stlarini ham olib keldi."],
  ["Kunduzgi chiptani 15 000 qilaman",[-2,10,-1],"bad","Chuqur chegirma","Zal biroz to‘ldi, lekin kechki tomoshabinlarning bir qismi ham kunduzga o‘tdi."],
  ["Kunduzgi seanslarni yopaman",[1,-3,0],"mid","Xarajatni kamaytirish","Xarajat kamaydi, lekin imkoniyat ham yo‘qoldi."]]},
 {s:"Ekskursiya xizmatiga turistlar 1 kun oldin yoziladi. Ko‘p kunlari guruh 3 kishidan oshmaydi va zararga ishlaysiz.",b:["Ekskursiya xizmati","Turagentlik"],o:[
  ["Mehmonxonalar bilan kelishib, ularning qabulxonasida bron qilsa ularga 10% ulush beraman",[4,15,4],"good","Hamkorlik kanali","Mehmonxonalar turistlarni o‘zi yubordi: guruhlar 8–10 kishiga yetdi."],
  ["Guruh 6 kishidan kam bo‘lsa, ekskursiyani bekor qilaman",[2,-10,-8],"bad","Bekor qilish","Zarar kamaydi, lekin bekor qilinganlar yomon sharh yozdi va bronlar yanada kamaydi."],
  ["Narxni ikki baravar oshirib, kichik guruhlar bilan ham ishlayman",[2,-5,0],"mid","Narx oshirish","Har ekskursiya foyda berdi, lekin bronlar kamaydi."]]},
 {s:"Kvest xonangizda o‘yinchilarning 40% i 60 daqiqada chiqa olmaydi va asabiylashib ketadi.",b:["Kvest xonasi","Bouling va bilyard"],o:[
  ["Har 15 daqiqada tugma orqali maslahat olish va chiqqandan keyin qiziqarli surat sessiyasini qo‘shaman",[1,10,10],"good","Tajribani boshqarish","O‘yinchilar yutqazsa ham zavqlanib chiqdi va suratni ijtimoiy tarmoqqa joyladi."],
  ["Kvestni osonlashtirib, hamma 40 daqiqada chiqadigan qilaman",[0,3,-5],"bad","Qiyinchilikni yo‘qotish","Asabiylik yo‘qoldi, lekin “juda oson” degan sharhlar chiqdi va qiziqish tushdi."],
  ["Vaqtni 75 daqiqaga uzaytiraman",[-1,4,3],"mid","Vaqt qo‘shish","Ko‘proq odam chiqdi, lekin kuniga bitta seans kamaydi."]]}
],
tibbiyot:[
 {s:"Uyga hamshira chaqirish xizmatida mijozlar “kim keladi, ishonsa bo‘ladimi?” deb oxirgi daqiqada bekor qiladi.",b:["Uyga hamshira chaqirish"],o:[
  ["Buyurtmadan so‘ng hamshiraning surati, ismi, diplomi va tajribasini oldindan yuboraman",[0,15,12],"good","Notanishlik qo‘rquvini yo‘qotish","Odam kim kelishini oldindan bildi: bekor qilishlar keskin kamaydi."],
  ["Bekor qilganlardan 50% jarima olaman",[3,-8,-6],"bad","Jarima","Bekor qilish kamaydi, lekin yangi mijozlar oldindan to‘lashdan qo‘rqib, yozilmay qo‘ydi."],
  ["Birinchi chaqiruvni 20% arzon qilaman",[-2,6,0],"mid","Chegirma","Arzonlik qo‘rquvni yo‘qotmadi."]]},
 {s:"Psixologga birinchi seansga kelganlarning 60% i ikkinchisiga kelmaydi.",b:["Psixolog"],o:[
  ["Birinchi seans oxirida 3 bosqichli reja va keyingi uchrashuv sanasini birga belgilayman",[2,12,8],"good","Aniq yo‘l","Odam nima uchun qaytishini tushundi: ikkinchi seansga kelish ikki baravar oshdi."],
  ["5 seanslik paketni faqat oldindan to‘lov bilan sotaman",[5,-6,-6],"bad","Oldindan qulflash","Pul oldindan tushdi, lekin ko‘p odam bunday bosimdan qo‘rqib, umuman kelmadi."],
  ["Seansdan keyin “qanday his qilyapsiz?” deb yozaman",[0,4,4],"mid","Kuzatish","Iliq qabul qilindi, lekin qaytishga aniq sabab bermadi."]]},
 {s:"Fizioterapiyada bemorlar 10 seansdan 3–4 tasiga kelib, “yengillashdi” deb to‘xtaydi, keyin og‘riq qaytadi va sizni ayblaydi.",b:["Fizioterapiya markazi","Massaj saloni"],o:[
  ["Birinchi seansda harakat testini o‘lchab, 5-seansda qayta o‘lchab, farqni raqamlarda ko‘rsataman",[1,12,10],"good","O‘lchanadigan natija","Bemor o‘sishni va hali tugamaganini raqamlarda ko‘rdi: kursni oxirigacha davom ettirdi."],
  ["Yengillikni sekinlashtirish uchun dastlabki seanslarni yengilroq qilaman",[2,0,-12],"bad","Ataylab sekinlashtirish","Bir necha seans ko‘proq sotildi, lekin bemorlar buni sezib, ishonchni yo‘qotdi."],
  ["Kursni oldindan to‘lasa 15% chegirma beraman",[3,4,0],"mid","Paket chegirmasi","Ba'zilar oxirigacha keldi, lekin nima uchun davom etish kerakligi tushunarsiz qoldi."]]},
 {s:"Bolalar shifokorida ota-onalar navbatda 1 soat kutadi, bolalar yig‘laydi. Sharhlarda asosiy shikoyat — kutish.",b:["Bolalar shifokori","Xususiy poliklinika","Tish klinikasi"],o:[
  ["Navbatni Telegram'da ko‘rsatadigan qilaman: “oldingizda 2 kishi, 15 daqiqada keling”",[-1,10,12],"good","Kutishni boshqarish","Ota-onalar uyda yoki yaqin joyda kutdi: shikoyatlar to‘xtadi."],
  ["Kutish zalini o‘yinchoqlar bilan to‘ldiraman",[-2,4,4],"mid","Kutishni yoqimli qilish","Bolalarga yoqdi, lekin bir soatlik kutish baribir qoldi."],
  ["Qabul vaqtini 20 daqiqadan 12 daqiqaga qisqartiraman",[3,5,-8],"bad","Tezlashtirish","Navbat qisqardi, lekin ota-onalar “ko‘rib ham qo‘ymadi” deb yozishdi."]]},
 {s:"Veterinar klinikangizga tunda chaqiruv ko‘p keladi, lekin siz 20:00 da yopilasiz. Tungi shoshilinch klinika shaharning narigi chetida.",b:["Veterinar klinika"],o:[
  ["Navbatchi shifokor bilan tungi telefon maslahati va shoshilinch chaqiruvni 2 baravar narxda ochaman",[4,10,10],"good","Shoshilinch xizmat","Tunda yordam olgan egalar klinikaga sodiq bo‘lib qoldi."],
  ["Tunda ham to‘liq ishlash uchun ikkinchi smena ochaman, narx o‘sha",[-6,10,6],"bad","Qimmat sig‘im","Egalar xursand, lekin tungi chaqiruvlar smenani oqlashga yetmadi va zarar chiqdi."],
  ["Saytga tungi klinikaning raqamini qo‘yaman",[0,0,4],"mid","Yo‘naltirish","Foydali, lekin mijoz raqibga ketdi."]]}
],
talim:[
 {s:"Shaxmat maktabingizda bolalar 2–3 oydan keyin zerikib ketadi. Ota-onalar natijani ko‘rmaydi.",b:["Shaxmat maktabi","Robototexnika to‘garagi"],o:[
  ["Oylik ichki turnir, reyting jadvali va har oy ota-onalarga bolaning reyting o‘sishini yuboraman",[1,12,10],"good","O‘sishni ko‘rinadigan qilish","Bolalar reyting uchun qoldi, ota-onalar esa o‘sishni ko‘rdi."],
  ["Darslarni ko‘proq multfilm va o‘yinlar bilan to‘ldiraman",[0,4,-2],"bad","Ko‘ngilochar","Qiziqish biroz oshdi, lekin ota-onalar “shaxmat o‘rgatmayapti” deb ketishdi."],
  ["Narxni 15% tushiraman",[-3,5,0],"mid","Chegirma","Ketish sekinlashdi, lekin sababi hal bo‘lmadi."]]},
 {s:"Haydovchilik maktabingizda o‘quvchilarning 45% i birinchi urinishda imtihondan o‘ta olmaydi. Ular buni maktabga yozadi.",b:["Haydovchilik maktabi","O‘quv mashinasi ijarasi"],o:[
  ["Imtihonga 1 hafta qolganda haqiqiy marshrutda “sinov imtihoni” va zaif joylarga qo‘shimcha dars",[-1,10,12],"good","Imtihonga tayyorlash","O‘tish darajasi oshdi va “bu maktabda o‘tasiz” degan obro‘ paydo bo‘ldi."],
  ["Reklamada “95% o‘tadi” deb yozaman",[2,10,-12],"bad","Yolg‘on raqam","Yozilish oshdi, lekin o‘tolmaganlar buni dalil sifatida ko‘rsatib, maktabni fosh qildi."],
  ["Kursni 2 haftaga uzaytiraman, narx o‘sha",[-3,3,5],"mid","Ko‘proq dars","Natija biroz yaxshilandi, lekin xarajat oshdi."]]}
],
chakana:[
 {s:"Qurilish mollari do‘koniga kelgan ustalar 3–4 xil narsa olib, qolganini boshqa joydan oladi.",b:["Qurilish mollari do‘koni"],o:[
  ["Ustalar uchun kartochka: oylik xarid hajmiga qarab chegirma va telefon orqali buyurtma, obyektga yetkazish",[4,12,6],"good","B2B sodiqlik","Usta butun ro‘yxatni bitta joydan olishni boshladi: o‘rtacha chek uch baravar oshdi."],
  ["Hamma tovarga 5% chegirma qilaman",[-4,6,0],"bad","Umumiy chegirma","Oddiy xaridorlar ham chegirma oldi, ustalar esa baribir yetkazib beradigan do‘konga ketdi."],
  ["Assortimentni ikki baravar kengaytiraman",[-6,6,2],"mid","Assortiment","Tanlov oshdi, lekin pul omborda qotib qoldi."]]},
 {s:"Gul do‘koningizda 8-mart va 14-fevralda navbat bo‘ladi, qolgan kunlari gullar so‘lib, tashlanadi.",b:["Gul do‘koni"],o:[
  ["Kompaniyalar va restoranlarga haftalik gul obunasini taklif qilaman",[5,10,5],"good","Barqaror talab","Haftalik obuna yil bo‘yi barqaror sotuv berdi, tashlanadigan gul kamaydi."],
  ["So‘layotgan gullarni yarim narxda sotaman",[1,5,-4],"bad","Chegirmali sifatsiz tovar","Ozgina pul qaytdi, lekin do‘kon “so‘ligan gul sotadi” degan obro‘ oldi."],
  ["Kamroq gul olib kelaman",[2,-5,0],"mid","Zaxirani kamaytirish","Isrof kamaydi, lekin tanlov ham kamaydi va ba'zi xaridorlar ketdi."]]},
 {s:"Kitob do‘koningizga odamlar kirib, kitobni varaqlaydi, keyin Uzum'dan 20% arzonga buyurtma qiladi.",b:["Kitob do‘koni"],o:[
  ["Haftalik kitobxonlar klubi va muallif uchrashuvlarini o‘tkazib, klub a'zolariga kitobni darhol beraman",[3,12,8],"good","Joy tajribasi","Do‘kon uchrashuv joyiga aylandi: klub a'zolari kitobni shu yerdan olishni boshladi."],
  ["Narxni Uzum bilan tenglashtiraman",[-5,8,0],"bad","Narx urushi","Sotuv biroz oshdi, lekin ijara va xodim xarajati bilan foyda deyarli qolmadi."],
  ["Kitoblarni varaqlab bo‘lmaydigan qilib o‘rayman",[0,-8,-4],"mid","To‘siq","Varaqlab ketuvchilar kamaydi, lekin xaridorlar ham kamaydi."]]},
 {s:"O‘yinchoq do‘koniga bolalar ota-onasi bilan keladi. Bola yig‘lab o‘yinchoq so‘raydi, ota-ona esa xijolat bo‘lib, tezroq chiqib ketadi.",b:["O‘yinchoq do‘koni","Bolalar kiyimi"],o:[
  ["Bolalar uchun sinab o‘ynash burchagi va “tilaklar ro‘yxati”: bola tanlaydi, ota-ona keyinroq sovg‘aga oladi",[3,10,8],"good","Bosimni yo‘qotish","Ota-onalar xijolatsiz qoldi, tilaklar ro‘yxati esa tug‘ilgan kunlarda sotuvga aylandi."],
  ["Kassa yoniga arzon o‘yinchoqlarni bola ko‘z darajasida qo‘yaman",[3,0,-6],"bad","Bolaga bosim","Kichik sotuv oshdi, lekin ota-onalar do‘konni “bolani yig‘latadigan joy” deb chetlab o‘ta boshladi."],
  ["Ota-onalarga chegirma kartasi beraman",[-1,4,1],"mid","Chegirma","Ozgina yordam berdi, lekin xijolat muammosi qoldi."]]}
]};
window.HARDNEW=window.HARDNEW||{};const H=window.HARDNEW;for(const k in A)H[k]=(H[k]||[]).concat(A[k]);})();
