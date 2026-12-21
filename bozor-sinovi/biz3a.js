// Bozor sinovi: yangi, biznesga xos qiyin vaziyatlar (1-qism: ovqat, onlayn, chakana, go'zallik, ta'lim)
(function(){
const B={
// ===== OVQATLANISH =====
"Kofexona":[{s:"Kofe donining narxi 35% oshdi. Kapuchino tannarxi 9 000 dan 12 000 so‘mga chiqdi, sotuv narxi 25 000. Mijozlaringizning 60% i har kuni keladigan ofis xodimlari.",o:[
 ["Narxni 2 000 ga oshiraman, lekin doimiylarga “kunlik kofe” abonementini eski narxda taklif qilaman",[6,5,8],"good","Abonement va narx idroki","Doimiylar abonementga o‘tdi va oldindan to‘ladi, tasodifiy mijozlar 2 000 farqni sezmadi."],
 ["Arzonroq donga o‘taman, ta'mni ko‘pchilik ajrata olmaydi",[5,-10,-12],"bad","Sifatni yashirin tushirish","Har kuni ichadiganlar birinchi haftadayoq farqni sezdi. Ular ta'm uchun kelardi."],
 ["Narxni tegmayman, farqni hajmdan yutaman deb sirop va qo‘shimchalarni ko‘proq taklif qilaman",[1,3,0],"mid","Qo‘shimcha sotuv","Qo‘shimchalar biroz sotildi, lekin asosiy ichimlikdagi zarar yopilmadi."]]}],
"Somsaxona":[{s:"Kuniga 600 ta somsa pishirasiz. Kechqurun 80–100 tasi sotilmay qoladi va tashlanadi. Ertalab soat 8–9 da esa somsa yetmay, odamlar ketib qoladi.",o:[
 ["Ertalabki partiyani 40 taga ko‘paytirib, kechki partiyani 120 taga kamaytiraman, 18:00 dan keyin qolganini to‘plamda arzonroq sotaman",[6,10,5],"good","Talab bo‘yicha rejalashtirish","Ertalabki navbat qisqardi, kechki isrof deyarli yo‘qoldi. Kechki to‘plam ham o‘z xaridorini topdi."],
 ["Kuniga 600 ta qoldiraman, qolganini ertasi kuni isitib sotaman",[3,-10,-12],"bad","Sifat va ishonch","Bir necha marta “kechagi somsa” tushib qoldi. Bu gap mahallada tez tarqaldi."],
 ["Umuman 500 taga tushiraman, isrof bo‘lmasin",[1,-8,0],"mid","Qisqartirish","Isrof kamaydi, lekin ertalabki taqchillik battar bo‘ldi."]]}],
"Pitsa va fastfud":[{s:"Yetkazish ilovasi buyurtmalaringizning 55% ini beradi, lekin har buyurtmadan 25% komissiya oladi. Ilovadan kelgan mijozlar sizni emas, ilovani eslaydi.",o:[
 ["Har bir ilova buyurtmasiga “keyingi safar to‘g‘ridan-to‘g‘ri buyurtma bering: bepul sous” degan kartochka qo‘yaman",[5,5,5],"good","Mijozni o‘z kanalingizga o‘tkazish","3 oyda buyurtmalarning to‘rtdan biri komissiyasiz kanalga o‘tdi."],
 ["Ilovadan chiqib ketaman, komissiya juda katta",[3,-25,-3],"bad","Kanalni yo‘qotish","Komissiya tejaldi, lekin buyurtmalarning yarmi bir kunda yo‘qoldi."],
 ["Ilovadagi narxni 25% oshirib, komissiyani mijozga o‘tkazaman",[3,-10,-3],"mid","Narxni o‘tkazish","Foyda tiklandi, lekin ilovada qimmat ko‘rinib, reytingda pastga tushdingiz."]]}],
"Osh markazi":[{s:"Osh soat 13:00 gacha tugaydi. Kechroq kelgan mijozlar “yana tugabdi” deb norozi, lekin ko‘proq damlasangiz, ba'zi kunlari qozon yarmi qoladi.",o:[
 ["Telegramda har kuni 10:00 da “bugun nechta porsiya” deb e'lon qilaman va oldindan band qilishni ochaman",[4,15,8],"good","Kamyoblik + oldindan buyurtma","Band qilish talabni oldindan ko‘rsatdi, qozon hajmini aniq rejalay boshladingiz. “Tugab qoladi” hissi esa talabni oshirdi."],
 ["Har kuni ikki barobar ko‘p damlayman",[-4,10,0],"bad","Ortiqcha ishlab chiqarish","Kechki mijozlar to‘ydi, lekin haftaning yarmida osh ortib, sovuq holda tashlandi."],
 ["Kechki payt uchun osh o‘rniga boshqa taom qilaman",[1,5,0],"mid","Assortiment","Ba'zilar boshqa taomni oldi, lekin ko‘pchilik aynan osh uchun kelgan edi."]]}],
"To‘yxona":[{s:"Kelasi oy to‘yxonangizda 12 ta to‘y band, lekin 3 ta oila oxirgi haftada band qilishni bekor qildi va oldindan bergan pulini qaytarishni talab qilmoqda.",o:[
 ["Shartnomaga aniq qoida kiritaman: 60 kun qolganda bekor qilish — to‘liq qaytarish, 30 kun — yarmi, undan keyin — boshqa sanaga ko‘chirish",[5,0,10],"good","Shaffof shartlar","Bahslar to‘xtadi, chunki qoida oldindan aniq edi. Bo‘shagan sanalarni ham oldindan sota oldingiz."],
 ["Pulni qaytarmayman: zalni ular uchun ushlab turdim",[6,-10,-15],"bad","Qattiq siyosat","Pul qoldi, lekin uchta oila butun mahallaga “pulni yeb qo‘yishdi” deb aytib chiqdi."],
 ["Hammasiga to‘liq qaytaraman, janjal bo‘lmasin",[-6,0,5],"mid","Yon berish","Obro‘ saqlandi, lekin uchta bo‘sh sana va qaytarilgan pul kassani teshib ketdi."]]}],
"Nonvoyxona":[{s:"Yoningizdagi supermarket non narxini sizdan 30% arzon qildi. Ular nonni zavoddan oladi, siz esa tandirda yopasiz.",o:[
 ["Narxni saqlab, “issiq non soat 7, 12 va 17 da” deb jadval qo‘yaman va ko‘chaga hid chiqaraman",[3,10,8],"good","Farqlash: yangilik va hid","“Issiq non” payti mijozlar navbat bo‘lib keladigan odatga aylandi. Zavod noni bu bilan raqobatlasha olmadi."],
 ["Men ham narxni 30% tushiraman",[-6,5,-2],"bad","Narx urushi","Zavod bilan narxda tenglasha olmaysiz: foyda yo‘qoldi, mijoz baribir arzonini tanladi."],
 ["Nonni supermarketga ham topshirishni taklif qilaman",[2,5,-3],"mid","Kanal","Supermarket juda past narx so‘radi, brendingiz esa javonda ko‘rinmay qoldi."]]}],
"Qandolat va tort sexi":[{s:"Instagramdagi tortlaringiz rasmi juda chiroyli, lekin 4 ta mijoz “rasmdagidek emas ekan” deb yozdi. Buyurtmalarning 70% i Instagramdan.",o:[
 ["Har bir tortni tayyor bo‘lgach, haqiqiy yorug‘likda suratga olib, buyurtmachiga yetkazishdan oldin yuboraman va shu suratlarni sahifaga joylayman",[1,5,15],"good","Kutishni boshqarish","Haqiqiy suratlar biroz oddiyroq ko‘rindi, lekin “rasmdagidek emas” shikoyatlari to‘xtadi va sharhlar yaxshilandi."],
 ["Suratlarni professional fotografga qayta oldiraman, yanada chiroyliroq bo‘lsin",[-3,10,-10],"bad","Va'dani oshirib yuborish","Buyurtma ko‘paydi, lekin kutish va haqiqat orasidagi farq yanada kattalashdi."],
 ["Norozi mijozlarga keyingi buyurtmaga chegirma beraman",[-1,0,3],"mid","Kompensatsiya","To‘rttasi tinchidi, lekin muammoning sababi o‘zgarmadi."]]}],
"Shashlikxona":[{s:"Juma va shanba kechqurun stol bo‘sh qolmaydi, 40 daqiqa navbat bo‘ladi. Dushanbadan payshanbagacha esa zal 30% to‘ladi.",o:[
 ["Hafta o‘rtasi uchun “kompaniya to‘plami” va futbol ko‘rsatishni qo‘yaman, dam olish kunlari stolni oldindan band qilishni joriy qilaman",[6,15,5],"good","Talabni tekislash","Hafta o‘rtasi jonlandi, dam olish kunlari navbat tartibli bo‘ldi."],
 ["Dam olish kunlari narxni 20% oshiraman",[4,-5,-6],"mid","Dinamik narx","Kassa oshdi, lekin mijozlar narx kun sayin o‘zgarishini adolatsiz deb bildi."],
 ["Ikkinchi zal ochaman: dam olish kunlari joy yetmayapti",[-12,5,0],"bad","Cho‘qqiga moslab kengayish","Ikkinchi zal faqat 2 kun to‘ladi. Qolgan 5 kun ikkita bo‘sh zalning ijarasini to‘ladingiz."]]}],
"Yetkazib berish oshxonasi":[{s:"Ofislarga tushlik yetkazasiz. Bitta katta ofis buyurtmalaringizning 40% ini beradi va endi 20% chegirma so‘ramoqda, aks holda raqibga o‘tishini aytmoqda.",o:[
 ["10% chegirma beraman, evaziga 6 oylik shartnoma va oldindan haftalik to‘lov so‘rayman, parallel ravishda yana 3 ta ofisga sinov tushligi yuboraman",[4,10,5],"good","Mijozga bog‘liqlikni kamaytirish","Ofis qoldi, yangi ofislardan ikkitasi ham qo‘shildi. Endi bitta mijozdan qo‘rqmaysiz."],
 ["20% ga rozi bo‘laman, ularni yo‘qota olmayman",[-6,0,0],"bad","Muzokara kuchi","Ular qoldi, lekin endi har yili chegirma so‘raydigan bo‘ldi. Foydaning katta qismi ketdi."],
 ["Rad etaman, sifatimiz yaxshi",[0,-20,0],"mid","Tavakkal","Ular haqiqatan raqibga o‘tdi va oylik savdoning 40% i bir kunda yo‘qoldi."]]}],
"Choyxona":[{s:"Choyxonangizda kechqurun erkaklar 3–4 soat o‘tirib, faqat 2 choynak choy buyuradi. Stol band, chek esa juda kichik.",o:[
 ["Kechki payt uchun “gap-gashtak to‘plami”ni qilaman: stol, choy, non, shirinlik va bitta taom bir narxda",[6,10,5],"good","To‘plam taklifi","Davralar to‘plamni olishni odat qildi: chek 3 barobar oshdi, hech kim haydalmadi."],
 ["Stoldan soatbay haq olaman",[3,-15,-10],"bad","Mijoz idroki","Choyxona madaniyatiga zid ko‘rindi: davralar boshqa choyxonaga ko‘chdi."],
 ["Ofitsiantlarga har 30 daqiqada qo‘shimcha taom taklif qilishni buyuraman",[2,-5,-5],"mid","Bosimli sotuv","Ba'zilar ko‘proq buyurtma qildi, ko‘pchilik esa “tinch qo‘ymaydi” deb noroziladi."]]}],
"Restoran":[{s:"Menyungizda 85 ta taom bor. Oshxona sekin ishlaydi, mahsulotlarning bir qismi buzilib qolyapti. Taomlarning 70% sotuvi 15 ta taomdan keladi.",o:[
 ["Menyuni 30 taga qisqartiraman: eng ko‘p sotilgan va eng foydali taomlar qoladi",[6,5,8],"good","Menyu muhandisligi","Taom tezroq chiqdi, isrof kamaydi, mijozlar ham tezroq tanlay boshladi."],
 ["Yana 15 ta yangi taom qo‘shaman, tanlov ko‘p bo‘lsa yaxshi",[-5,3,-5],"bad","Tanlov paradoksi","Oshxona battar sekinlashdi, mijozlar menyuni varaqlab charchadi."],
 ["Menyuni o‘zgartirmay, oshxonaga yana ikkita oshpaz olaman",[-4,0,2],"mid","Xarajat bilan yopish","Tezlik biroz oshdi, lekin isrof va murakkablik joyida qoldi."]]}],
// ===== ONLAYN SAVDO =====
"Ayollar kiyimi":[{s:"Buyurtmalarning 35% i qaytarilyapti: “o‘lchami to‘g‘ri kelmadi”. Har qaytarishda yetkazish puli sizdan ketadi.",o:[
 ["Har bir modelga haqiqiy o‘lchamlar jadvali va “bo‘yim 165, 46-o‘lcham kiydim” degan haqiqiy mijoz suratlarini qo‘shaman",[5,5,10],"good","Noaniqlikni kamaytirish","Qaytarish 35% dan 14% ga tushdi. Mijozlar o‘zlariga o‘xshaganlar suratiga qarab tanlay boshladi."],
 ["Qaytarishda yetkazish pulini mijozdan olaman",[3,-15,-8],"bad","Xavfni mijozga yuklash","Qaytarish kamaydi, lekin buyurtmalar ham keskin kamaydi: odamlar tavakkal qilishni istamadi."],
 ["Bir buyurtmada ikki xil o‘lcham yuborib, birini qaytarishni taklif qilaman",[-3,8,5],"mid","Qulaylik","Mijozlar xursand, lekin yetkazish xarajati ikki barobar oshdi."]]}],
"Erkaklar kiyimi":[{s:"Instagram reklamasiga oyiga 5 mln sarflaysiz. Sahifaga 2 000 kishi kiradi, faqat 20 tasi sotib oladi. Ko‘pchilik “narxi qancha?” deb yozadi va javob kutmaydi.",o:[
 ["Har bir postga narx va o‘lchamni yozaman, Direct'ga 5 daqiqada javob berishni qoida qilaman",[5,15,8],"good","Konversiya to‘siqlari","Xuddi shu reklama bilan sotuv 2,5 barobar oshdi."],
 ["Reklama byudjetini 10 mln ga oshiraman",[-5,10,0],"bad","Teshik chelak","Odam ko‘paydi, lekin teshik joyida: sotuv ulushi o‘zgarmadi, pul ikki barobar ketdi."],
 ["Narxni yashiraman: Direct'ga yozganlar bilan gaplashib sotaman",[1,3,-5],"mid","Narxni yashirish","Gaplashganlarning bir qismi sotib oldi, lekin ko‘pchilik yozmasdan chiqib ketaverdi."]]}],
"Bolalar kiyimi":[{s:"Ota-onalar bolalar kiyimini tez-tez oladi, lekin har safar boshqa do‘kondan. Sizdan bir marta olganlarning 12% i qaytib keladi.",o:[
 ["Bolaning tug‘ilgan kuni va bo‘yini so‘rab olaman, har 6 oyda “bolangiz o‘sdi, yangi o‘lcham tayyor” deb shaxsiy taklif yuboraman",[5,15,8],"good","Hayotiy tsikl marketingi","Qaytib keluvchilar 12% dan 31% ga chiqdi: ota-onalar o‘zi eslamagan narsani siz eslatdingiz."],
 ["Har hafta barcha mijozlarga aksiya xabarini yuboraman",[0,3,-6],"mid","Ommaviy xabarlar","Ba'zilar xarid qildi, ko‘pchilik esa obunani o‘chirdi."],
 ["Birinchi xarid uchun katta chegirma beraman",[-4,10,0],"bad","Noto‘g‘ri metrika","Yangi mijozlar keldi, lekin muammo qaytishda edi: ular yana bir martalik bo‘lib qoldi."]]}],
"Kosmetika":[{s:"Mijoz yuzi qizarib ketgan suratini yubordi: “kremingizdan allergiya bo‘ldi”. Krem sertifikatlangan, lekin u tarkibni o‘qimagan.",o:[
 ["Uzr so‘rab, pulini qaytaraman va endi har bir mahsulot tavsifiga “sezgir teri uchun avval qo‘l terisida sinab ko‘ring” degan aniq ogohlantirish qo‘shaman",[-1,5,12],"good","Mas'uliyat va ogohlantirish","Mijoz tinchidi va keyin “javobi juda yaxshi bo‘ldi” deb yozdi. Ogohlantirish yangi ishonch belgisi bo‘ldi."],
 ["Sertifikatni yuborib, “bu sizning terining xususiyati” deb tushuntiraman",[0,-5,-10],"bad","To‘g‘ri, lekin sovuq javob","Rasmiy jihatdan haq edingiz, lekin u sharhlar va guruhlarda sizni ayblab chiqdi."],
 ["Pulini qaytaraman, lekin uni bloklayman",[-1,-3,-5],"mid","Muammodan qochish","U jim bo‘ldi, lekin muammo tavsiflarda o‘zgarmadi va yana takrorlanishi mumkin."]]}],
"Aksessuar va zargarlik":[{s:"Kumush bilaguzuklaringiz 290 000 so‘m. Mijozlar uni sovg‘a sifatida oladi, lekin ko‘pchilik “qadoqlab bera olasizmi?” deb so‘raydi va siz oddiy paketda berasiz.",o:[
 ["Chiroyli quti va yozuvli kartochkani 25 000 so‘mga qo‘shimcha xizmat qilib, tayyor “sovg‘a to‘plami”ni 330 000 ga chiqaraman",[6,10,8],"good","Qadrlanadigan qadoq","Ko‘pchilik to‘plamni tanladi. Sovg‘a oluvchilar qutini suratga olib, sizni tag qila boshladi."],
 ["Bilaguzuk narxini 250 000 ga tushiraman, sotuv ko‘paysin",[-4,8,0],"bad","Noto‘g‘ri muammoga yechim","Sotuv biroz oshdi, lekin mijozlar narx emas, chiroyli sovg‘a qidirayotgan edi."],
 ["Qutini hammaga bepul beraman",[-3,8,5],"mid","Bepul qo‘shimcha","Mijozlar xursand, lekin har bir sotuvdan foyda sezilarli kamaydi."]]}],
"Uy tekstili":[{s:"Choyshab to‘plamlaringiz Instagramda chiroyli ko‘rinadi, lekin ko‘pchilik “matosini ushlab ko‘rmasdan olmayman” deydi.",o:[
 ["Buyurtma bilan birga 5 xil mato namunasidan iborat bepul kichik kartani yuborishni taklif qilaman, keyin asosiy buyurtma",[3,15,10],"good","Sinab ko‘rish imkoniyati","Namunani ushlab ko‘rganlarning yarmidan ko‘pi to‘liq to‘plam oldi."],
 ["Videoda matoni yaqindan va mayin ekanini ko‘rsataman",[0,5,3],"mid","Vizual isbot","Biroz yordam berdi, lekin “ushlab ko‘rish” ehtiyojini to‘liq yopmadi."],
 ["Narxni tushirib, “arzon bo‘lsa tavakkal qiladi” deb o‘ylayman",[-5,5,-3],"bad","Narx bilan xavfni yopish","Arzon narx “sifati past bo‘lsa kerak” degan shubhani kuchaytirdi."]]}],
"Sport ozuqasi":[{s:"Raqibingiz “100% original” deb proteinni sizdan 20% arzon sotmoqda. Mijozlaringiz undan olgan proteinning qadog‘i boshqacha ekanini sezmoqda.",o:[
 ["Har bir mahsulotga QR orqali haqiqiylikni tekshirish va import hujjatlarini ochiq ko‘rsataman, “original qanday farqlanadi” videosini chiqaraman",[2,10,15],"good","Ishonchni isbotlash","Mijozlar o‘zlari tekshira boshladi. Arzon narx endi shubhali ko‘rindi."],
 ["Raqib soxta sotyapti deb ochiq ayblayman",[0,0,-8],"bad","Isbotsiz ayblov","Isbot bo‘lmagani uchun bu janjal sifatida qabul qilindi va ikkalangizga ham zarar berdi."],
 ["Narxni raqibnikiga tenglashtiraman",[-6,5,0],"mid","Narx urushi","Mijozlar qoldi, lekin original mahsulotni soxta narxida sotish sizni zararga olib keldi."]]}],
"Qo‘l mehnati buyumlari":[{s:"Qo‘lda tikilgan sumkangizga bir haftada 40 ta buyurtma keldi, lekin siz haftasiga 8 ta tikasiz.",o:[
 ["Buyurtmani navbat bilan qabul qilib, aniq muddat va har bir sumka raqamini aytaman: “sizniki 23-sumka, 3 haftada tayyor”",[6,10,10],"good","Qo‘l mehnati qadri","Mijozlar kutishga rozi bo‘ldi: raqamli sumka ular uchun alohida qiymat bo‘ldi."],
 ["Yordamga 3 ta tikuvchi olib, sifat nazoratisiz tezlashtiraman",[3,5,-12],"bad","Brend asosini yo‘qotish","Tezlik oshdi, lekin choklarda farq paydo bo‘ldi va “qo‘lda, sifatli” obro‘si zarar ko‘rdi."],
 ["Narxni 2 barobar oshiraman, talab kamaysin",[4,-10,-3],"mid","Narx bilan talabni boshqarish","Talab kamaydi, lekin kutib turgan mijozlar narxning oshishini adolatsiz deb bildi."]]}],
"Uzum Market sotuvchisi":[{s:"Mahsulotingiz reytingi 4,2. Raqibniki 4,8 va u qidiruvda yuqorida. Salbiy sharhlarning yarmi “sekin yetkazildi” haqida, mahsulot haqida emas.",o:[
 ["Mahsulotni marketpleys omboriga oldindan yuboraman, yetkazish 1 kunga tushadi; qolgan sharhlarga javob yozaman",[2,15,10],"good","Asosiy sababni topish","Bir oyda yangi sharhlar 4,7 dan past bo‘lmadi, qidiruvda ko‘tarildingiz."],
 ["Tanishlarga ijobiy sharh yozdirib, reytingni ko‘taraman",[1,5,-15],"bad","Soxta sharhlar","Reyting ko‘tarildi, lekin platforma soxta sharhlarni aniqlab, kartochkangizni pasaytirdi."],
 ["Narxni raqibdan arzon qilaman",[-4,8,0],"mid","Narx bilan yopish","Sotuv oshdi, lekin sekin yetkazish muammosi qolgani uchun salbiy sharhlar davom etdi."]]}],
"Xitoydan mahsulot keltiruvchi":[{s:"Xitoydagi zavod kelasi partiyani 1 000 donadan kam yubormasligini aytdi. Siz odatda oyiga 300 dona sotasiz. 1 000 dona olsangiz, birlik narxi 30% arzonlashadi.",o:[
 ["Yana ikkita sotuvchi bilan kelishib, partiyani birgalikda olaman va xarajatni bo‘lishaman",[5,5,5],"good","Hamkorlikda xarid","Arzon narxni oldingiz, lekin 1 000 donani omborda yotqizib, pulni muzlatmadingiz."],
 ["1 000 dona olaman, arzon narx yutuq",[-10,5,0],"bad","Pul oqimi","Birlik narxi tushdi, lekin pulingiz 3 oylik zaxiraga muzlab qoldi va kassada pul qolmadi."],
 ["Boshqa, kichikroq partiya beradigan qimmatroq zavod qidiraman",[-2,0,0],"mid","Ta'minotchi almashtirish","Qidiruv 3 hafta oldi va sifat noma'lum. Bu orada omboringiz bo‘shab qoldi."]]}],
// ===== CHAKANA SAVDO =====
"Minimarket":[{s:"Mahalla minimarketisiz. Kassa yonidagi javonda saqich va zajigalkalar turibdi. Mijozlar navbatda 3–4 daqiqa kutadi.",o:[
 ["Kassa yoniga sovuq ichimlik, shokolad va bolalar uchun kichik o‘yinchoqlarni qo‘yaman, navbat paytida ko‘rinadigan qilib",[5,5,3],"good","Impuls xaridlar zonasi","Har cheknining o‘rtacha summasi 8% oshdi: odamlar kutayotganda qo‘l uzatib oldi."],
 ["Kassa yonidan hammasini olib tashlayman, toza ko‘rinsin",[-1,0,2],"mid","Estetika","Kassa toza bo‘ldi, lekin eng oson qo‘shimcha savdo joyidan voz kechdingiz."],
 ["Navbatni qisqartirish uchun ikkinchi kassir olaman",[-3,3,3],"bad","Muammoni noto‘g‘ri baholash","Navbat qisqardi, lekin 3–4 daqiqa muammo emas edi: xarajat oshdi, savdo emas."]]}],
"Uy-ro‘zg‘or texnikasi":[{s:"Mijozlar do‘koningizga kirib muzlatgichni ko‘radi, maslahat oladi, keyin uyda internetdan 5% arzonroq buyurtma qiladi.",o:[
 ["Do‘kondan olganlarga bepul yetkazish, o‘rnatish va 1 yillik qo‘shimcha servis kafolatini beraman",[4,10,10],"good","Umumiy qiymat","Internetdagi 5% farq “yetkazish va o‘rnatish bilan ovora bo‘lish”dan arzonroq ko‘rinmay qoldi."],
 ["Narxni internetdagidek qilaman",[-6,8,0],"bad","Narx urushi","Do‘kon xarajatlari bilan internet narxi sizni zararga olib keldi."],
 ["Maslahat uchun pul olaman, xarid qilsa qaytaraman",[1,-10,-8],"mid","Kirish to‘sig‘i","Ko‘rib ketuvchilar kamaydi, lekin oddiy mijozlar ham “qiziq qoida” deb kirmay qo‘ydi."]]}],
"Telefon do‘koni":[{s:"Telefonlar foydasi juda kichik: har birida 3–4%. Raqiblar ham xuddi shu narxda sotadi.",o:[
 ["Har bir telefon bilan “tayyor to‘plam”: g‘ilof, himoya oynasi, zaryadlovchi va sozlash xizmatini 10% foydali paket sifatida taklif qilaman",[6,5,5],"good","Aksessuarlar marjasi","Telefon foydasi o‘zgarmadi, lekin to‘plam har sotuvdan foydani 3 barobar oshirdi."],
 ["Telefon narxini 5% oshiraman",[2,-10,-3],"bad","Narx raqobati","Mijozlar narxni internetdan solishtirib, yonidagi do‘konga o‘tdi."],
 ["Ko‘proq telefon sotish uchun reklamaga pul sarflayman",[-4,8,0],"mid","Hajm","Sotuv oshdi, lekin har bir sotuvdan foyda shunchalik kichikki, reklama zo‘rg‘a qoplandi."]]}],
"Mebel salon":[{s:"Mijozlar divanni yoqtiradi, lekin “uyimga sig‘adimi, xonamga mos keladimi” deb ikkilanib ketadi. Qaytib kelmaydi.",o:[
 ["Mijoz xonasining suratini yuborsa, divanni o‘sha suratga joylab ko‘rsatadigan bepul xizmat qilaman",[3,15,8],"good","Qaror qabul qilishni osonlashtirish","Ikkilanayotganlar “o‘z xonasida” ko‘rib, qaror qilishni tezlashtirdi."],
 ["“Faqat bugun 10% chegirma” deb bosim qilaman",[2,0,-8],"bad","Bosim","Bir nechtasi oldi, lekin ba'zilari uyda sig‘magach qaytarishni talab qildi."],
 ["Katalog berib, uyda o‘ylab ko‘rishni taklif qilaman",[0,3,3],"mid","Passiv kutish","Muloyim, lekin qaror qilish muammosini hal qilmadi."]]}],
"Qurilish mollari do‘koni":[{s:"Ustalar sizdan doimiy xarid qiladi, lekin har safar narx so‘rashadi va bir tiyin arzon joyga ketishadi. Oddiy mijozlar esa ustaning maslahati bilan keladi.",o:[
 ["Ustalar uchun ball tizimi: ular olib kelgan har mijoz va har xarid uchun bonus, oy oxirida naqd yoki asbob bilan",[5,15,8],"good","Ta'sir qiluvchilarni rag‘batlantirish","Ustalar mijozlarni sizga yo‘llay boshladi. Ular bir tiyin uchun emas, bonus uchun qoldi."],
 ["Ustalarga eng past narx beraman",[-5,5,0],"bad","Foydani berib yuborish","Ustalar qoldi, lekin ular baribir arzonroq taklif topsa ketadi. Foyda yo‘qoldi."],
 ["Oddiy mijozlarga reklama qilaman",[-3,5,0],"mid","Noto‘g‘ri segment","Oddiy mijozlar baribir ustadan so‘rab keladi: reklama kam samara berdi."]]}],
"Gul do‘koni":[{s:"8-mart va 14-fevralda guldastalar yetmaydi, oddiy kunlarda esa gullarning 30% i so‘lib, tashlanadi.",o:[
 ["Oddiy kunlar uchun “har hafta uyga gul” obunasini ochaman va bayramlar uchun 2 hafta oldin oldindan buyurtma qabul qilaman",[6,15,8],"good","Talabni tekislash","Obuna oddiy kunlarni to‘ldirdi, bayram buyurtmalari esa oldindan rejalandi."],
 ["Oddiy kunlarda kamroq gul olaman",[1,-5,0],"mid","Qisqartirish","Isrof kamaydi, lekin javon bo‘sh ko‘rinib, oddiy mijozlar ham kamaydi."],
 ["Bayramda narxni 2 barobar oshiraman, yil bo‘yi zararni yopadi",[5,-10,-10],"bad","Narx adolatliligi","Bir kun kassa to‘ldi, lekin mijozlar bayramdan keyin sizni “talonchi” deb esladi."]]}],
"Kitob do‘koni":[{s:"Odamlar do‘koningizda soatlab kitob varaqlaydi, rasmga oladi va keyin onlayn arzonroq buyurtma qiladi.",o:[
 ["Kichik kitob klubi tashkil qilaman: har oyda bir kitob muhokamasi, a'zolarga oldindan buyurtma va mualliflar bilan uchrashuv",[4,15,12],"good","Hamjamiyat","Klub a'zolari kitobni sizdan olishni odat qildi: ular kitob emas, davra uchun kelardi."],
 ["Kitoblarni plyonkaga o‘rab, varaqlashni taqiqlayman",[1,-10,-8],"bad","Tajribani yo‘qotish","Do‘kon zerikarli bo‘ldi, varaqlaganlarning ko‘pi xaridorga aylanishi kerak edi."],
 ["Onlayn narxga tenglashaman",[-6,5,0],"mid","Narx urushi","Bir qism mijoz qoldi, lekin do‘kon xarajati bilan foyda deyarli yo‘qoldi."]]}],
"O‘yinchoq do‘koni":[{s:"Bolalar do‘konga kirgach, eng qimmat o‘yinchoqni so‘rab yig‘laydi. Ota-onalar noqulay ahvolda qolib, ko‘pincha hech narsa olmasdan chiqib ketadi.",o:[
 ["Kirish oldiga bolalar o‘ynab ko‘radigan burchak va 30–50 ming so‘mlik “kichik quvonch” javonini qo‘yaman",[5,10,10],"good","Ota-ona tajribasi","Bolalar tinchidi, ota-onalar kichik xarid bilan chiqib ketdi va yana qaytib keldi."],
 ["Qimmat o‘yinchoqlarni ko‘z darajasidan yuqoriga olaman",[1,3,3],"mid","Joylashtirish","Bir oz yordam berdi, lekin bolalarning so‘rashi to‘xtamadi."],
 ["Qimmat o‘yinchoqlarni kirishda ko‘zga tashlanadigan qilaman, bolalar so‘rasin",[3,-10,-10],"bad","Bolalarga bosim","Ba'zi ota-onalar majburan oldi, lekin keyin do‘koningizdan qochadigan bo‘ldi."]]}],
"Dorixona":[{s:"Mijoz tavsiyasiz kuchli antibiotik so‘ramoqda, “tez kerak, shifokorga borishga vaqtim yo‘q” deydi. Bu dori juda tez sotiladigan va foydali.",o:[
 ["Sotmayman, lekin farmatsevt sifatida tez maslahat berib, yonidagi klinikaga yo‘llayman va simptomni yengillashtiradigan xavfsiz dori taklif qilaman",[0,5,15],"good","Mas'uliyat = ishonch","Mijoz norozi bo‘lib ketdi, lekin keyin qaytib, “haqiqiy farmatsevt bor joy” deb do‘stlarini olib keldi."],
 ["Sotaman: bu uning qarori",[2,0,-12],"bad","Qonuniy va axloqiy xavf","Savdo bo‘ldi, lekin bunday “retseptsiz beradigan joy” obro‘si tekshiruv va xavf olib keladi."],
 ["Sotmayman va hech narsa tushuntirmayman",[0,-5,0],"mid","Quruq rad","Qoida bajarildi, lekin mijoz yordam olmay, boshqa dorixonaga ketdi."]]}],
"Optika":[{s:"Ko‘zoynak sotib olganlar 2–3 yilda bir marta qaytadi. Shu orada ular boshqa optikadan olishi mumkin.",o:[
 ["Har mijozga yiliga bir marta bepul ko‘z tekshiruvi eslatmasini yuboraman va ko‘zoynakni bepul tozalash-sozlash xizmatini taklif qilaman",[4,15,10],"good","Aloqani saqlash","Mijozlar har yili keladigan bo‘ldi, ularning bir qismi ikkinchi ko‘zoynak yoki quyosh ko‘zoynagi oldi."],
 ["Arzonroq ramkalar qo‘shib, ko‘proq odamni jalb qilaman",[-2,5,-3],"mid","Arzon segment","Yangi mijozlar keldi, lekin qaytish muammosi o‘zgarmadi."],
 ["Har oy SMS orqali aksiya yuboraman",[0,0,-5],"bad","Bezovta qiluvchi xabarlar","Ko‘zoynakni 2 yilda bir oladigan odamga har oy aksiya zerikarli spam bo‘ldi."]]}],
// ===== GO'ZALLIK =====
"Ayollar go‘zallik saloni":[{s:"Eng kuchli ustangiz o‘z Instagram sahifasini yuritadi va mijozlar sizni emas, uni tanlaydi. U ketsa, mijozlar ham ketadi.",o:[
 ["Salon sahifasida har bir ustani tanitaman, mijoz ma'lumotlarini salonning umumiy bazasida yuritaman va ustaga natijadan ulush beraman",[3,10,10],"good","Brendni shaxsdan ajratish","Usta ham, salon ham yutdi: mijozlar salonga ham bog‘lanib qoldi."],
 ["Ustaga shaxsiy sahifa yuritishni taqiqlayman",[0,-10,-8],"bad","Nazorat bilan yechish","Usta norozi bo‘lib, mijozlari bilan raqib salonga o‘tdi."],
 ["Hech narsa qilmayman, u yaxshi ishlayapti",[1,0,0],"mid","Bog‘liqlik xavfi","Hozircha hammasi yaxshi, lekin biznesingiz bitta odamga bog‘liq bo‘lib qolmoqda."]]}],
"Barbershop":[{s:"Barberingizdan sochini oldirgan mijoz o‘rtacha 5 haftada qaytadi. Ba'zilar navbat bo‘lmasa, yonidagi sartaroshga kirib qo‘yadi.",o:[
 ["Soch olib bo‘lgach, kassada keyingi navbatni 4 hafta oldindan band qilishni taklif qilaman va bir kun oldin eslatma yuboraman",[5,15,8],"good","Oldindan band qilish odati","Mijozlarning yarmi oldindan band qildi: ular endi navbat qidirmaydi va boshqa joyga kirmaydi."],
 ["Navbatsiz kirganlarga chegirma beraman",[-2,5,0],"mid","Chegirma","Oqim biroz oshdi, lekin bu mijozning sodiqligini oshirmadi."],
 ["Yana bitta kreslo va barber qo‘shaman",[-5,5,0],"bad","Sig‘im muammo emas edi","Navbat qisqardi, lekin muammo qaytish odatida edi: xarajat oshdi."]]}],
"Manikyur studiyasi":[{s:"Mijozlarning 20% i band qilgan vaqtiga kelmaydi va ogohlantirmaydi. Ustalar bo‘sh o‘tiradi.",o:[
 ["Band qilishda 30% oldindan to‘lov olaman, bir kun oldin tasdiqlash xabarini yuboraman, tasdiqlamaganlarning vaqtini kutish ro‘yxatiga beraman",[5,5,5],"good","Majburiyat va eslatma","Kelmaslik 20% dan 4% ga tushdi, bo‘sh soatlar kutish ro‘yxatidan to‘ldi."],
 ["Kelmagan mijozlarni qora ro‘yxatga kiritaman",[1,-8,-5],"mid","Jazo","Ba'zilar o‘zgardi, lekin ko‘p yaxshi mijozlar bir marta kelmagani uchun yo‘qoldi."],
 ["Bir vaqtga ikkita mijozni yozaman, bittasi kelmasa ham bo‘ladi",[3,-5,-12],"bad","Ortiqcha bron","Ikkalasi kelgan kunlari biri 1 soat kutdi va bu haqda achchiq sharh yozdi."]]}],
"Kosmetolog":[{s:"Mijoz bitta muolajadan keyin natija ko‘rmadi va “pulimni bekorga to‘ladim” deb yozdi. Aslida bu muolaja 5 seanslik kurs bilan natija beradi.",o:[
 ["Endi har bir mijozga birinchi seansdan oldin natija qachon va necha seansda ko‘rinishini yozma tushuntiraman, kursni boshidan taklif qilaman",[4,5,12],"good","Kutishni boshqarish","Norozilar kamaydi, kurs sotuvi oshdi: mijozlar natijani to‘g‘ri kutdi."],
 ["Mijozga ikkinchi seansni bepul beraman",[-1,0,3],"mid","Kompensatsiya","U tinchidi, lekin keyingi mijozlar bilan ham xuddi shu muammo takrorlanadi."],
 ["Natijani tezroq ko‘rsatish uchun kuchliroq preparatga o‘taman",[2,0,-12],"bad","Xavfli tezlashtirish","Bir nechta mijozda tirnash chiqdi. Tez natija o‘rniga xavf olib keldingiz."]]}],
"Fitnes zal":[{s:"Yanvarda 200 kishi abonement oldi. Fevral oxiriga kelib ularning 70% i umuman kelmayapti. Aprelda ular abonementni uzaytirmaydi.",o:[
 ["Yangi a'zolar uchun birinchi 30 kunlik “start” dasturi: trener bilan 3 ta bepul mashg‘ulot va haftalik natija xabari",[3,15,10],"good","Odat shakllantirish","Kelmay qo‘yuvchilar 70% dan 35% ga tushdi, aprelda uzaytirish rekord bo‘ldi."],
 ["Kelmay qo‘yganlarga hech narsa demayman: abonement puli baribir to‘langan",[3,-15,-8],"bad","Qisqa muddatli foyda","Pul qoldi, lekin bu odamlar boshqa hech qachon qaytmadi va “bekorga to‘ladim” deb gapirdi."],
 ["Ularga 50% chegirmali uzaytirish taklif qilaman",[-3,5,0],"mid","Chegirma","Ba'zilar uzaytirdi, lekin baribir kelmadi: muammo narx emas, odat edi."]]}],
"Yoga studiyasi":[{s:"Ertalabki 7:00 dagi mashg‘ulot doim to‘la, kechki 18:00 dagi yarim bo‘sh. Ko‘pchilik ishga borishdan oldin kelishni istaydi.",o:[
 ["Ertalab 6:00 da ikkinchi guruh ochaman, kechki mashg‘ulotni boshqa format qilaman: stressni olib tashlovchi yengil yoga",[5,10,8],"good","Talabga moslashish","Ertalabki talab to‘liq qondirildi, kechki guruh yangi auditoriyani topdi."],
 ["Ertalabki narxni oshiraman",[2,-5,-3],"mid","Narx","Bir oz foyda oshdi, lekin kechki bo‘shliq muammosi hal bo‘lmadi."],
 ["Kechki mashg‘ulotni yopaman",[1,-5,0],"bad","Imkoniyatdan voz kechish","Xarajat tejaldi, lekin kechqurun kelishni xohlaganlar boshqa joyga ketdi."]]}],
"Massaj saloni":[{s:"Mijozlar massajdan juda mamnun, lekin keyingi seansga o‘zi qachon qaytishni bilmaydi va oylab kelmaydi.",o:[
 ["Seansdan keyin muammosiga qarab “sizga 2 haftada bir” deb aniq reja beraman va 4 seanslik paketni oldindan sotaman",[6,10,8],"good","Mutaxassis tavsiyasi","Reja odamga aniq yo‘l ko‘rsatdi: paket sotuvi oshdi, mijozlar muntazam qaytdi."],
 ["Har kuni Telegramda aksiya e'lon qilaman",[0,3,-5],"bad","Spam","Ko‘pchilik kanalni ovozsiz qildi."],
 ["Tug‘ilgan kunida chegirma xabarini yuboraman",[0,3,3],"mid","Shaxsiy eslatma","Yaxshi, lekin yiliga bir marta qaytish kam."]]}],
"Sauna va hammom":[{s:"Hafta ichi saunaning 70% i bo‘sh. Dam olish kunlari esa band qilishga joy yo‘q.",o:[
 ["Hafta ichida korporativ “jamoaviy dam olish” paketlarini ofislarga sotaman va dam olish kunlari narxini biroz oshiraman",[6,15,5],"good","Yangi segment + talabni tekislash","Ofislar hafta ichini to‘ldirdi, dam olish kunlari daromad ham oshdi."],
 ["Hafta ichida narxni yarmiga tushiraman",[-2,10,0],"mid","Chegirma","Oqim oshdi, lekin daromad deyarli o‘zgarmadi."],
 ["Hafta ichida yopib, xarajatni tejayman",[1,-8,-3],"bad","Imkoniyat yo‘qotish","Xarajat kamaydi, lekin doimiy mijozlarning bir qismi boshqa joyga o‘rgandi."]]}],
"Tatu studiyasi":[{s:"Ko‘p odam tatuga qiziqadi, lekin “keyin afsuslanaman-mi?” deb qaror qila olmaydi.",o:[
 ["Bepul eskiz konsultatsiyasi va 2 haftalik vaqtinchalik tatu-stiker qilib beraman: odam o‘z tanasida ko‘rib, keyin qaror qiladi",[4,15,10],"good","Xavfni kamaytirish","Sinab ko‘rganlarning ko‘pi qaytib, haqiqiy tatu qildirdi va afsuslanish kamaydi."],
 ["“Bu hafta 30% chegirma” deb shoshiltiraman",[2,5,-10],"bad","Bosim","Shoshib qildirganlarning bir qismi afsuslandi va bu haqda gapirdi."],
 ["Ishlarimning ko‘proq suratini joylayman",[0,5,3],"mid","Ijtimoiy isbot","Qiziqish oshdi, lekin asosiy qo‘rquv hal bo‘lmadi."]]}],
"Kipriklar studiyasi":[{s:"Kiprik har 3–4 haftada tuzatishni talab qiladi. Mijozlarning yarmi tuzatishga boshqa ustaga boradi, chunki u arzon.",o:[
 ["Birinchi seansda tuzatishlar paketini beraman: oldindan to‘langan 3 ta tuzatish 20% arzon",[6,10,5],"good","Oldindan to‘lov va sodiqlik","Mijozlar paketni oldi va tuzatishga faqat sizga keldi."],
 ["Tuzatish narxini raqibdan ham arzon qilaman",[-4,5,0],"bad","Narx urushi","Mijoz qaytdi, lekin foyda deyarli yo‘q."],
 ["Mijozga boshqa ustaga borsa kafolat bekor bo‘lishini aytaman",[1,0,-6],"mid","Qo‘rqitish","Ba'zilar qoldi, lekin bu bosim sifatida qabul qilindi."]]}],
// ===== TA'LIM =====
"Ingliz tili markazi":[{s:"Kursga yozilganlarning 40% i 2-oyda tashlab ketadi: “natijani sezmayapman”. Aslida ular o‘sgan, lekin buni o‘lchamaydi.",o:[
 ["Har oy boshida va oxirida qisqa ogohlik testini o‘tkazib, o‘quvchiga “siz 1 oyda 120 ta yangi so‘z o‘rgandingiz” degan aniq natija kartochkasini beraman",[4,15,12],"good","Progressni ko‘rinadigan qilish","Tashlab ketish 40% dan 18% ga tushdi: o‘quvchilar o‘sishini ko‘rdi."],
 ["Darslarni ko‘paytiraman",[-3,0,0],"mid","Ko‘proq dars","O‘quvchilar charchadi, muammo esa natijani sezishda edi."],
 ["Kursni oldindan 3 oyga to‘lashni majburiy qilaman",[4,-10,-8],"bad","Qamrab olish","Pul oldindan keldi, lekin yangi o‘quvchilar kamaydi va tashlab ketganlar g‘azablandi."]]}],
"IT kurslari":[{s:"Reklamada “3 oyda dasturchi bo‘lasiz” deb yozilgan. Bitiruvchilarning faqat 10% i ish topdi, qolganlar sizni sharhlarda ayblamoqda.",o:[
 ["Reklamani halol qilaman: “6 oyda birinchi portfolio, ishga joylashishga yordam”, bitiruvchilar uchun real loyihalar va kompaniyalar bilan stajirovka qo‘shaman",[1,5,15],"good","Halol va'da","Yozilish biroz kamaydi, lekin ish topganlar soni va ishonch oshdi."],
 ["Ish topganlar haqidagi muvaffaqiyat hikoyalarini ko‘proq joylayman",[1,8,-8],"bad","Tanlab ko‘rsatish","Yozilish oshdi, lekin noroziliklar ham oshdi: 10% hikoya 90% tajribani yopa olmadi."],
 ["Ish topolmaganlarga kursni bepul qayta o‘qishni taklif qilaman",[-3,0,5],"mid","Kompensatsiya","Norozilik kamaydi, lekin asosiy muammo — oshirilgan va'da — qoldi."]]}],
"Matematika repetitori":[{s:"Ota-onalar haftasiga 3 dars uchun to‘laydi, lekin bola uyda vazifa qilmaydi va natija sekin.",o:[
 ["Har hafta ota-onaga qisqa hisobot: nima o‘rganildi, uy vazifasi bajarildimi, keyingi hafta nima. Uy vazifasini ota-ona bilan birga tekshirish",[4,10,12],"good","Ota-onani jarayonga qo‘shish","Uy vazifasi bajarila boshladi, natija tezlashdi, ota-onalar sizni tavsiya qildi."],
 ["Darslar sonini haftasiga 5 ga oshiraman",[3,0,-3],"mid","Ko‘proq dars","Daromad oshdi, lekin bola charchadi va motivatsiya tushdi."],
 ["Bolani boshqa repetitorga yo‘llayman",[-1,-5,0],"bad","Muammodan qochish","Mijoz yo‘qoldi, muammo hal bo‘lmadi."]]}],
"Abituriyentlar markazi":[{s:"O‘tgan yili bitiruvchilaringizning 62% i OTMga kirdi. Raqib markaz “bizda 95% kiradi” deb reklama qilmoqda, lekin raqamlarni hech kim tekshirmagan.",o:[
 ["Har bir kirgan bitiruvchining ismi va OTM ro‘yxatini ruxsat bilan ochiq joylayman, “tekshirsa bo‘ladigan natija” deb",[2,10,15],"good","Tekshirsa bo‘ladigan isbot","Ota-onalar haqiqiy ro‘yxatga ishondi, raqibning 95% esa shubhali ko‘rindi."],
 ["Men ham “98% kiradi” deb yozaman",[3,10,-15],"bad","Yolg‘on raqam","Bir mavsum yozilish oshdi, keyin kirolmaganlar ochiq tanqid qildi."],
 ["Raqobat qilmayman, eski reklamani davom ettiraman",[0,-5,0],"mid","Passivlik","Raqibning baland raqami ota-onalarni o‘ziga tortdi."]]}],
"Xususiy bog‘cha":[{s:"Ota-onalar bolasi kun bo‘yi nima qilganini bilmaydi va xavotirlanadi. Ba'zilari “kamera qo‘ying” deb talab qilmoqda.",o:[
 ["Har kuni kechqurun guruh tarbiyachisi qisqa xabar va 2–3 ta surat yuboradi: nima yedi, nima o‘ynadi, kayfiyati qanday",[3,10,15],"good","Shaffoflik","Ota-onalar xotirjam bo‘ldi va bog‘chani boshqalarga tavsiya qila boshladi."],
 ["24 soat onlayn kamera qo‘yaman",[-4,5,3],"mid","Nazorat","Ota-onalar xotirjamlashdi, lekin har bir kichik voqea uchun qo‘ng‘iroqlar va bahslar ko‘paydi."],
 ["Bunday talablarni rad etaman: biz professionalmiz",[0,-10,-10],"bad","Yopiqlik","Xavotirdagi ota-onalar boshqa bog‘chaga o‘tkazishni boshladi."]]}],
"Robototexnika to‘garagi":[{s:"Bolalar to‘garakni yoqtiradi, lekin ota-onalar “bu shunchaki o‘yin-ku, foydasi bormi?” deb 3-oyda to‘lashni to‘xtatmoqda.",o:[
 ["Har chorakda bolalar o‘z robotlarini ota-onalar oldida namoyish qiladigan kichik ko‘rgazma o‘tkazaman",[4,10,12],"good","Natijani ko‘rsatish","Ota-onalar farzandining yasaganini ko‘rib, qiymatni tushundi va to‘lovni davom ettirdi."],
 ["Narxni tushiraman",[-3,5,0],"mid","Chegirma","Ba'zilar qoldi, lekin “foydasi bormi” degan savol javobsiz qoldi."],
 ["Bolalarga ko‘proq vazifa beraman",[0,-5,-3],"bad","Noto‘g‘ri yechim","Bolalar charchadi, ota-onalar esa natijani baribir ko‘rmadi."]]}],
"Haydovchilik maktabi":[{s:"O‘quvchilaringizning faqat 45% i imtihonni birinchi urinishda topshiradi. Qayta topshirish ularga qimmatga tushadi va ular sizni ayblaydi.",o:[
 ["Imtihondan oldin bepul sinov imtihoni o‘tkazaman va eng ko‘p xato qilinadigan 5 ta joyni alohida mashq qildiraman",[3,10,12],"good","Muammoni aniq nishonlash","Birinchi urinishda topshirish 70% ga chiqdi, tavsiyalar oshdi."],
 ["Kurs muddatini 2 haftaga uzaytirib, narxni oshiraman",[3,-5,-3],"mid","Ko‘proq vaqt","Ba'zilar yaxshilandi, lekin narx oshgani ko‘pchilikni qaytardi."],
 ["Imtihonchilar qattiq deb tushuntiraman",[0,-5,-8],"bad","Javobgarlikdan qochish","O‘quvchilar bu bahonaga ishonmadi."]]}],
"Onlayn kurs muallifi":[{s:"Kursingizni sotib olganlarning faqat 15% i oxirigacha ko‘radi. Qolganlar sizga yozmaydi ham, lekin ikkinchi kursingizni olmaydi.",o:[
 ["Kursni 10 daqiqalik qismlarga bo‘lib, har modul oxiriga amaliy vazifa va guruh chatida kichik musobaqa qo‘shaman",[3,10,12],"good","Ishtirok va odat","Tugatish 15% dan 45% ga chiqdi, ikkinchi kursni olganlar ko‘paydi."],
 ["Kursni yangi, chiroyliroq dizayn bilan qayta yozaman",[-4,0,3],"mid","Ko‘rinish","Chiroyli bo‘ldi, lekin tugatish deyarli o‘zgarmadi."],
 ["Yangi kursni ko‘proq reklama qilaman",[-3,8,-3],"bad","Teshik chelak","Yangi xaridorlar keldi, lekin ular ham 15% da to‘xtadi."]]}],
"Rus tili kurslari":[{s:"Kursga asosan kattalar keladi: ishda kerak. Ular kechqurun charchab keladi va gaplashishdan uyaladi.",o:[
 ["Darsni hayotiy vaziyatlar asosida quraman: ishdagi qo‘ng‘iroq, xat, suhbat. Kichik guruhlarda rol o‘yinlari",[4,10,12],"good","Amaliy foyda","Uyalish kamaydi, o‘quvchilar o‘rganganini ertasi kuni ishda ishlata boshladi."],
 ["Grammatikaga ko‘proq vaqt ajrataman",[0,-5,-3],"bad","Ehtiyojga mos kelmaslik","Charchagan kattalar uchun grammatika zerikarli bo‘ldi."],
 ["Darslarni ertalabga ko‘chiraman",[0,-3,0],"mid","Vaqtni o‘zgartirish","Charchoq kamaydi, lekin ko‘pchilik ertalab kela olmadi."]]}],
"Shaxmat maktabi":[{s:"Bolalar musobaqada yutqazgandan keyin xafa bo‘lib, shaxmatni tashlab ketmoqda.",o:[
 ["Har bir o‘yindan keyin “nima o‘rgandim” tahlilini qilaman va g‘alaba emas, o‘sish uchun belgilar beraman",[3,10,12],"good","O‘sish yondashuvi","Bolalar yutqazishdan qo‘rqmay qoldi va mashg‘ulotga qaytishda davom etdi."],
 ["Faqat kuchsizlar bilan o‘ynatib, ko‘proq yutishsin",[1,0,-5],"mid","Soxta muvaffaqiyat","Kayfiyat ko‘tarildi, lekin kuchli raqibga duch kelganda yana sinib qolishdi."],
 ["Musobaqalarga qatnashishni to‘xtataman",[0,-5,-3],"bad","Muammodan qochish","Bolalar motivatsiyani yo‘qotdi: maqsad qolmadi."]]}],
};
const T=window.BIZ2=window.BIZ2||{};
for(const k in B){for(const s of B[k]){s.hard=1;for(const o of s.o){o.dressed=1;o.rw=1}}T[k]=(T[k]||[]).concat(B[k])}
})();
