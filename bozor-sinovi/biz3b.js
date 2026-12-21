// Bozor sinovi: yangi, biznesga xos qiyin vaziyatlar (2-qism: tibbiyot, avto, qurilish, xizmatlar, turizm)
(function(){
const B={
// ===== TIBBIYOT =====
"Tish klinikasi":[{s:"Ko‘rikka kelgan mijozlarning 60% i davolash rejasi va narxni eshitgach, “o‘ylab ko‘raman” deb ketadi va qaytmaydi. Rejadagi umumiy summa 8–12 mln so‘m.",o:[
 ["Rejani 3 bosqichga bo‘laman: “hozir shart”, “6 oy ichida”, “xohlasangiz”, birinchi bosqich narxini alohida aytaman va bo‘lib to‘lashni taklif qilaman",[6,15,10],"good","Qarorni bo‘laklash","Katta summa qo‘rqitmay qoldi. Ko‘pchilik birinchi bosqichni boshladi va keyingilariga qaytdi."],
 ["Umumiy summaga katta chegirma beraman, faqat bugun",[2,5,-8],"bad","Bosim","Ba'zilar shoshib rozi bo‘ldi, keyin afsuslanib, davolashni yarmida tashladi."],
 ["Narxni aytmasdan, avval davolashni boshlashni taklif qilaman",[1,0,-12],"mid","Narxni yashirish","Boshlaganlar keyin hisobni ko‘rib, aldanganini his qildi."]]}],
"Xususiy poliklinika":[{s:"Bemorlar qabulga yozilgan vaqtda kelib, 40–60 daqiqa kutadi. Sharhlarning ko‘pi shifokor haqida emas, kutish haqida.",o:[
 ["Har shifokor jadvaliga kechikish uchun bo‘sh 10 daqiqa qo‘yaman va kechikish bo‘lsa, bemorga oldindan SMS yuboraman",[2,10,12],"good","Kutishni boshqarish","Kutish o‘rtacha 12 daqiqaga tushdi, “oldindan ogohlantirdi” deb minnatdorlik bildirishdi."],
 ["Kutish zalini chiroyli qilib, televizor va choy qo‘yaman",[-3,0,3],"mid","Kutishni bezash","Kutish qulayroq bo‘ldi, lekin 50 daqiqa baribir 50 daqiqa."],
 ["Ko‘proq bemor qabul qilish uchun qabul vaqtini 20 dan 12 daqiqaga qisqartiraman",[4,-5,-12],"bad","Sifatni qurbon qilish","Kutish qisqardi, lekin bemorlar “shifokor gaplashmadi ham” deb shikoyat qildi."]]}],
"Laboratoriya":[{s:"Tahlil natijalari 2 kunda tayyor bo‘ladi. Raqib laboratoriya “natija 6 soatda Telegramga” deb reklama qilmoqda.",o:[
 ["Eng ko‘p so‘raladigan 10 ta tahlilni tezkor qilaman va natijani avtomatik Telegram bot orqali yuboraman, qolganlar odatdagidek",[-3,15,10],"good","Asosiy narsaga e'tibor","Tahlillarning 80% i tezlashdi, xarajat esa faqat kerakli joyga ketdi."],
 ["Hamma tahlilni 6 soatga tushirish uchun yangi uskunalar olaman",[-12,10,5],"bad","Ortiqcha investitsiya","Tezlik bo‘ldi, lekin kam so‘raladigan tahlillar uchun olingan uskunalar o‘zini oqlamaydi."],
 ["Narxni raqibdan 15% arzon qilaman",[-4,5,0],"mid","Narx bilan yopish","Bir qism mijoz qoldi, lekin tezlik muhim bo‘lganlar baribir ketdi."]]}],
"Ko‘z klinikasi":[{s:"Lazer operatsiyasi qimmat va qo‘rqinchli tuyuladi. Konsultatsiyaga kelganlarning ko‘pi “qo‘rqaman” deb ketadi.",o:[
 ["Operatsiya qilganlar bilan uchrashuv kunini o‘tkazaman va jarayonni bosqichma-bosqich ko‘rsatadigan video tayyorlayman",[4,10,12],"good","Ijtimoiy isbot + qo‘rquvni kamaytirish","O‘zi kabi odamlardan eshitgan mijozlar qo‘rquvni yengib, operatsiyaga yozildi."],
 ["Narxni tushiraman",[-4,5,-3],"bad","Noto‘g‘ri to‘siq","Muammo narx emas, qo‘rquv edi. Arzonlik esa “sifat yomonmi?” degan shubha tug‘dirdi."],
 ["Shifokorga ko‘proq ishontirishni buyuraman",[0,3,-3],"mid","Bosim","Ba'zilar ishondi, lekin qo‘rquv bosim bilan yo‘qolmadi."]]}],
"Bolalar shifokori":[{s:"Kechasi bolasi isitmalagan ota-onalar sizga yozadi. Javob bermasangiz, boshqa shifokorga ketadi. Javob bersangiz, kechasi uxlay olmaysiz.",o:[
 ["Pullik “tungi maslahat” xizmatini ochaman: navbatchi hamshira javob beradi, kerak bo‘lsa sizga uzatadi",[5,10,10],"good","Xizmatni tizimlashtirish","Ota-onalar yordamsiz qolmadi, siz esa dam ola oldingiz. Xizmat qo‘shimcha daromad keltirdi."],
 ["Har kechasi o‘zim bepul javob beraman",[0,10,5],"mid","Fidoyilik","Mijozlar juda mamnun, lekin siz charchab, kunduzgi qabulda xato qila boshladingiz."],
 ["Kechasi telefonni o‘chirib qo‘yaman",[0,-10,-8],"bad","Mavjud bo‘lmaslik","Dam oldingiz, lekin qiyin paytda yordam ololmagan ota-onalar boshqa shifokorga o‘tdi."]]}],
"Psixolog":[{s:"Mijozlaringiz birinchi seansdan keyin yarmisi qaytib kelmaydi. Ular “gaplashdik, lekin endi nima?” deydi.",o:[
 ["Birinchi seans oxirida mijoz bilan birga aniq maqsad va taxminiy reja tuzaman: nima ustida, necha seans, natijani qanday bilamiz",[4,10,12],"good","Aniq yo‘l xaritasi","Qaytib kelish oshdi: mijoz jarayon qayerga ketayotganini tushundi."],
 ["Birinchi seansni bepul qilaman",[-2,8,0],"mid","Kirish narxi","Ko‘proq odam keldi, lekin qaytib kelmaslik muammosi qoldi."],
 ["10 seanslik paketni oldindan to‘lashni shart qilaman",[4,-10,-10],"bad","Bosimli majburiyat","Pul oldindan keldi, lekin ishonchsiz mijozlarga bu tuzoq bo‘lib ko‘rindi."]]}],
"Veterinar klinika":[{s:"Egalar mushuk va itlarini faqat kasal bo‘lganda olib keladi. Emlash va profilaktik ko‘rik muddatlarini eslamaydi.",o:[
 ["Har bir hayvon uchun emlash kalendarini tuzib, muddatidan 3 kun oldin egasiga “Barsikning emlash vaqti keldi” deb xabar yuboraman",[5,15,10],"good","Shaxsiy eslatma","Profilaktik tashriflar ikki barobar oshdi, kasallik holatlari kamaydi."],
 ["Profilaktik ko‘rikka chegirma e'lon qilaman",[-1,5,0],"mid","Chegirma","Biroz yordam berdi, lekin egalar baribir muddatni eslamadi."],
 ["Kasallikdan keyingi davolash narxini oshiraman",[3,-5,-8],"bad","Noto‘g‘ri yo‘nalish","Daromad oshdi, lekin egalar kasal hayvonni olib kelishdan ham ikkilana boshladi."]]}],
"Fizioterapiya markazi":[{s:"Bemorlar 10 seanslik kursni boshlaydi, lekin 4–5 seansdan keyin “yaxshi bo‘lib qoldim” deb to‘xtatadi va 2 oydan keyin og‘riq qaytadi.",o:[
 ["Birinchi seansdayoq to‘liq kurs nima uchun kerakligini tushuntiraman va 5-seansda qisqa natija tekshiruvini o‘tkazaman",[4,10,12],"good","Kursni tugatishga undash","Ko‘proq bemor kursni tugatdi, og‘riq qaytishi kamaydi va tavsiyalar oshdi."],
 ["To‘liq kursni oldindan to‘lashni majburiy qilaman",[5,-8,-5],"mid","Majburiy to‘lov","Kurs tugatish oshdi, lekin yangi bemorlar kamaydi."],
 ["Bemor qaytsa, yana kurs sotaman, bu ham daromad",[3,-5,-10],"bad","Qisqa muddatli foyda","Daromad keldi, lekin bemorlar “bu yerda davolanmaydi” deb boshqa joyga ketdi."]]}],
"Diagnostika markazi":[{s:"MRT apparatingiz kunduzi band, kechasi bo‘sh. Shifokorlar ko‘proq tekshiruv yo‘llashi uchun ularga yashirin foiz berishni taklif qilishmoqda.",o:[
 ["Yashirin foizni rad etaman, kechki soatlar uchun arzonroq tarif ochib, ish bilan band odamlarga taklif qilaman",[5,15,10],"good","Halol talab yaratish","Kechki soatlar to‘ldi, obro‘ingiz toza qoldi."],
 ["Shifokorlarga foiz beraman",[6,15,-15],"bad","Etik xavf","Oqim oshdi, lekin bemorlar keraksiz tekshiruvlarga yo‘llanayotganini sezdi."],
 ["Kechasi apparatni o‘chirib, elektr tejayman",[1,0,0],"mid","Tejamkorlik","Xarajat biroz kamaydi, lekin qimmat apparat yarim kun bekor turdi."]]}],
"Uyga hamshira chaqirish":[{s:"Mijozlar hamshirani chaqiradi, lekin har safar boshqa hamshira keladi. Keksa bemorlar notanish odamdan xavotirlanmoqda.",o:[
 ["Har oilaga doimiy hamshira biriktiraman va kelishidan oldin uning surati va ismini yuboraman",[3,10,15],"good","Shaxsiy munosabat","Bemorlar xotirjamlashdi, oilalar xizmatni uzoq muddatga olib qoldi."],
 ["Hamshiralarga forma kiydiraman",[-1,0,3],"mid","Rasmiylik","Ko‘rinish yaxshilandi, lekin notanishlik muammosi qoldi."],
 ["Eng yaqin bo‘sh hamshirani yuboraman, tezlik muhim",[1,0,-8],"bad","Tezlik vs ishonch","Tez keldi, lekin keksalar bilan munosabat yo‘qoldi va bekor qilishlar oshdi."]]}],
// ===== AVTO =====
"Avtoservis":[{s:"Mijozlar ustalaringizga ishonmaydi: “keraksiz detalni almashtirib, pul olishadi” deb o‘ylashadi.",o:[
 ["Almashtirilgan har bir eski detalni mijozga qaytarib beraman va ta'mirdan oldin muammoni videoga olib yuboraman",[3,10,15],"good","Isbot bilan shaffoflik","Mijozlar o‘z ko‘zi bilan ko‘rdi va endi “o‘zimning ustam” deb do‘stlarini olib keldi."],
 ["Narxni hammadan arzon qilaman",[-4,5,-3],"bad","Noto‘g‘ri yechim","Arzonlik “sifatsiz detal qo‘yishyapti” degan shubhani kuchaytirdi."],
 ["Ishga kafolatni 1 oydan 3 oyga uzaytiraman",[-2,5,8],"mid","Kafolat","Yordam berdi, lekin “keraksiz almashtirish” shubhasini to‘liq yo‘qotmadi."]]}],
"Avtomoyka":[{s:"Yomg‘irli haftada moykaga hech kim kelmaydi. Quyoshli kunlari esa 1 soatlik navbat bo‘ladi.",o:[
 ["Oylik “cheksiz yuvish” obunasini sotaman: yomg‘irdan keyin ham bepul qayta yuvish",[6,15,8],"good","Obuna va talabni tekislash","Obunachilar yomg‘irdan keyin qaytishdan qo‘rqmay keldi, daromad ob-havoga bog‘liq bo‘lmay qoldi."],
 ["Yomg‘irli kunlari narxni yarmiga tushiraman",[-2,5,0],"mid","Chegirma","Biroz odam keldi, lekin daromad juda past."],
 ["Yomg‘irli kunlari yopaman",[1,-5,0],"bad","Imkoniyat yo‘qotish","Xarajat tejaldi, lekin xodimlar va mijozlar bilan aloqa uzildi."]]}],
"Avtosalon":[{s:"Mijozlar mashinani ko‘rib, “boshqa salonlarni ham ko‘raman” deb ketadi. Qaytib kelganlar kam.",o:[
 ["Sinov haydash paytida mijozning ehtiyojini tinglab, unga mos 2 ta variantni solishtirma jadval bilan beraman va 3 kundan keyin qo‘ng‘iroq qilaman",[5,10,10],"good","Maslahatchi sotuv","Mijozlar boshqa salonda ham sizning jadvalingiz bilan solishtirdi va ko‘pi sizga qaytdi."],
 ["“Bugun olsangiz 5 mln chegirma” deyman",[2,5,-8],"bad","Bosim","Ba'zilar shoshib oldi, lekin keyin “bosim qilishdi” deb yomon sharh yozdi."],
 ["Mijozga kartochkamni berib, o‘zi qo‘ng‘iroq qilishini kutaman",[0,0,0],"mid","Passivlik","Kam odam qo‘ng‘iroq qildi."]]}],
"Ehtiyot qismlar do‘koni":[{s:"Mijozlar ko‘pincha noto‘g‘ri detalni olib ketadi va qaytarib beradi. Har qaytarishda vaqt va pul ketadi.",o:[
 ["Mashina raqami yoki VIN kodi bo‘yicha detalni tekshirib beraman va “mos kelmasa, o‘zim almashtiraman” deb kafolat beraman",[4,10,12],"good","Xatoni oldini olish","Qaytarish keskin kamaydi, ustalar ham sizdan olishni afzal ko‘rdi."],
 ["Qaytarishni taqiqlayman",[2,-10,-10],"bad","Qattiq qoida","Qaytarish yo‘qoldi, lekin mijozlar ham yo‘qoldi."],
 ["Detal qadoqlariga mos mashinalar ro‘yxatini yopishtiraman",[0,3,5],"mid","Ma'lumot","Biroz yordam berdi, lekin ko‘pchilik baribir o‘qimadi."]]}],
"Shina markazi":[{s:"Mavsum almashganda (noyabr va mart) navbat 3 kun. Qolgan oylarda ish yo‘q.",o:[
 ["Mavsumiy almashtirishni 1 oy oldin oldindan band qilishga chegirma bilan ochaman va shinani mavsumgacha saqlash xizmatini qo‘shaman",[6,15,8],"good","Talabni oldinga surish","Navbat tekislandi, saqlash xizmati yil bo‘yi daromad keltirdi."],
 ["Mavsum paytida narxni oshiraman",[3,-5,-6],"mid","Dinamik narx","Kassa oshdi, lekin mijozlar norozi."],
 ["Mavsumda ko‘proq usta yollayman",[-3,5,0],"bad","Vaqtinchalik yechim","Navbat biroz qisqardi, lekin bo‘sh oylarda muammo qoldi."]]}],
"Avto tyuning":[{s:"Instagramdagi ishlaringiz juda zo‘r, lekin murojaat qilganlarning ko‘pi narxni eshitib “qimmat ekan” deb ketadi.",o:[
 ["Uchta paket qilaman: “Start”, “Optimal”, “Premium”. Kichik paket ham mashinani sezilarli o‘zgartiradi",[5,15,5],"good","Narx zinapoyasi","Kichik paketni olganlar keyin kattasiga qaytdi."],
 ["Narxni hammaga 20% tushiraman",[-4,8,0],"bad","Qadrni tushirish","Ko‘proq murojaat bo‘ldi, lekin premium mijozlar “arzon tyuning” deb qochdi."],
 ["Faqat boy mijozlarga ishlashni davom ettiraman",[0,-3,3],"mid","Tor segment","Brend saqlandi, lekin bozorning katta qismi o‘tib ketdi."]]}],
"Avto ijara":[{s:"Mashinalaringizdan biri ijaradan qaytganida tirnalgan. Mijoz “men qilmadim, oldin ham bor edi” deydi. Topshirishda surat olinmagan.",o:[
 ["Bu safar kechiraman va endi har bir topshirish va qabulda mijoz bilan birga mashinani videoga olib, ikki tomon imzolaydigan tizim kiritaman",[-2,5,12],"good","Jarayon orqali muammoni oldini olish","Bu holat qaytarilmadi, mijozlar ham tizimni “adolatli” deb baholadi."],
 ["Garovdan pul ushlab qolaman",[2,-5,-10],"bad","Isbotsiz jazo","Mijoz norozi bo‘lib, ijtimoiy tarmoqlarda sizni aldovchi deb yozdi."],
 ["Mijoz bilan yarmini bo‘lishishni taklif qilaman",[0,0,0],"mid","Murosa","Bahs tugadi, lekin muammoning sababi o‘zgarmadi."]]}],
"Taksi xizmati":[{s:"Haydovchilaringiz yo‘lovchi kam bo‘lgan soatlarda ilovadan chiqib, “o‘z mijozlari”ni olib ketmoqda. Komissiya sizga kelmayapti.",o:[
 ["Kam yo‘lovchi soatlarda haydovchilarga komissiyani kamaytiraman va doimiy ishlaganlarga haftalik bonus beraman",[3,10,8],"good","Rag‘batlantirish","Haydovchilar ilovada qolishni afzal ko‘rdi, yo‘lovchilar uchun mashina topish osonlashdi."],
 ["Ilovadan chiqqanlarni jarima bilan bloklayman",[1,-10,-8],"bad","Jazo","Haydovchilar boshqa xizmatga o‘tdi, mashinalar kamaydi."],
 ["Hech narsa qilmayman, bu ularning ishi",[0,-5,0],"mid","Passivlik","Muammo davom etdi va daromad sizdan sekin oqib ketdi."]]}],
"Detayling studiyasi":[{s:"Mijozlar “polirovka” va “keramika”ning farqini tushunmaydi va eng arzonini tanlab, keyin natijadan norozi bo‘ladi.",o:[
 ["Mashinaning yarmini bir xil, yarmini boshqa xil ishlov berilgan namuna avtomobilni studiyaga qo‘yaman va mijozga farqni ko‘rsataman",[5,10,12],"good","Ko‘rgazmali sotuv","Mijozlar farqni o‘z ko‘zi bilan ko‘rib, to‘g‘ri xizmatni tanladi va norozilik kamaydi."],
 ["Faqat qimmat xizmatni taklif qilaman",[2,-8,-5],"bad","Tanlovni cheklash","Ba'zilar oldi, lekin ko‘pchilik “bosim qilishdi” deb ketdi."],
 ["Prays-listni batafsilroq yozaman",[0,3,3],"mid","Matnli tushuntirish","Biroz yordam berdi, lekin matn farqni ko‘rsata olmadi."]]}],
"O‘quv mashinasi ijarasi":[{s:"Haydovchilik maktabi o‘quvchilari imtihondan oldin mashinangizni 1–2 soatga ijaraga oladi. Bir o‘quvchi mashinani urib qo‘ydi va to‘lashga pul yo‘q.",o:[
 ["Endi ijarani faqat sug‘urta bilan beraman va narxga kichik sug‘urta haqini qo‘shaman",[2,0,10],"good","Xavfni sug‘urtalash","Narx biroz oshdi, lekin ikki tomon ham xotirjam. Keyingi holatda xarajat sug‘urtadan qoplandi."],
 ["O‘quvchining ota-onasidan pulni talab qilaman",[2,-5,-8],"mid","Kompensatsiya","Pul qisman qaytdi, lekin bu oila va ularning tanishlari sizdan ketdi."],
 ["Ijarani butunlay to‘xtataman",[-3,-10,0],"bad","Xizmatdan voz kechish","Xavf yo‘qoldi, daromad ham."]]}],
// ===== QURILISH VA TA'MIR =====
"Uy ta'miri brigadasi":[{s:"Ta'mirlar har doim kelishilgan muddatdan 2–3 hafta kechikadi. Mijozlar juda norozi, lekin ish sifati yaxshi.",o:[
 ["Har bir obyektda haftalik reja va har juma mijozga surat bilan hisobot yuboraman; muddatni real hisoblab, 15% zaxira vaqt qo‘shib aytaman",[3,10,12],"good","Kutishni boshqarish","Muddat endi realroq edi va mijozlar jarayonni ko‘rib turdi: norozilik keskin kamaydi."],
 ["Tezroq bitirish uchun bir vaqtda ko‘proq obyekt olaman",[3,0,-10],"bad","Ortiqcha yuklanish","Daromad oshdi, lekin kechikish battar bo‘ldi."],
 ["Muddatni har safar kechikishdan keyin xabar qilaman",[0,0,-3],"mid","Kech xabar berish","Mijoz xabardor bo‘ldi, lekin baribir hafsalasi pir bo‘ldi."]]}],
"Oshxona mebeli":[{s:"Mijozlar loyihani ko‘rib rozi bo‘ladi, lekin o‘rnatilgandan keyin “men boshqacha tasavvur qilgandim” deb o‘zgartirishni talab qiladi.",o:[
 ["Buyurtmadan oldin 3D vizualizatsiya qilib, mijoz bilan har bir detalni imzolab tasdiqlayman",[3,5,12],"good","Kutishlarni aniqlash","Qayta ishlash deyarli to‘xtadi, mijozlar natijadan mamnun bo‘ldi."],
 ["O‘zgartirishlarni bepul qilib beraman",[-6,5,5],"mid","Yon berish","Mijozlar mamnun, lekin har bir loyihadagi foyda yo‘qoldi."],
 ["O‘zgartirish uchun to‘liq narx olaman",[3,-5,-10],"bad","Qattiq siyosat","Pul keldi, lekin mijozlar “aldab qo‘yishdi” deb sharh yozdi."]]}],
"Plastik oyna":[{s:"Raqiblar “oyna 30% arzon” deb reklama qilmoqda. Mijozlar narxni so‘rab, sizga qaytmayapti.",o:[
 ["Uyda bepul o‘lchov paytida issiqlik yo‘qotishni ko‘rsataman va qishda gaz hisobini qancha tejashini hisoblab beraman",[4,10,10],"good","Uzoq muddatli qiymat","Mijozlar narxni emas, tejashni solishtira boshladi va sizni tanladi."],
 ["Men ham arzon profilga o‘tib, narxni tushiraman",[-2,8,-10],"bad","Sifatni pasaytirish","Arzonlashdi, lekin bir qishdan keyin shikoyatlar boshlandi."],
 ["Reklamada “biz sifatlimiz” deb yozaman",[-1,0,0],"mid","Umumiy gap","Hamma shunday yozadi, farq ko‘rinmadi."]]}],
"Konditsioner o‘rnatish":[{s:"Yozda buyurtma shunchalik ko‘pki, 2 hafta kutish bor. Qishda esa ish yo‘q.",o:[
 ["Qishda o‘rnatganlarga 15% chegirma va bepul tozalash xizmati e'lon qilaman, bahorda oldindan band qilishni ochaman",[6,10,8],"good","Talabni ko‘chirish","Buyurtmalarning bir qismi qishga ko‘chdi, yozgi navbat qisqardi."],
 ["Yozda narxni 2 barobar oshiraman",[5,-8,-10],"bad","Narx adolatliligi","Kassa to‘ldi, lekin issiqda qiynalgan mijozlar buni unutmadi."],
 ["Qishda isitish tizimi o‘rnatishni ham boshlayman",[-3,5,3],"mid","Diversifikatsiya","Yaxshi g‘oya, lekin yangi soha uchun malaka va uskuna kerak bo‘ldi."]]}],
"Elektrik xizmati":[{s:"Mijozlar chaqiruvdan oldin narxni so‘raydi. Siz “borib ko‘rmasdan ayta olmayman” deysiz va ular boshqasiga qo‘ng‘iroq qiladi.",o:[
 ["Eng ko‘p uchraydigan 10 ta ish uchun qat'iy narx ro‘yxatini e'lon qilaman, qolganlar uchun chaqiruv narxini aniq aytaman",[4,15,10],"good","Narx shaffofligi","Mijozlar oldindan bilgani uchun ishonch bilan chaqirdi."],
 ["Telefonda eng past narxni aytib, keyin joyida oshiraman",[3,5,-15],"bad","Aldash","Chaqiruvlar oshdi, lekin sharhlar sizni ayovsiz tanqid qildi."],
 ["Video qo‘ng‘iroq orqali muammoni ko‘rib, narxni aytaman",[0,5,5],"mid","Masofaviy baholash","Yordam berdi, lekin hamma video qila olmadi."]]}],
"Santexnik xizmati":[{s:"Kechasi suv toshqini bo‘lgan mijoz qo‘ng‘iroq qilmoqda. Siz uyqudasiz, ertaga ertalab katta buyurtma bor.",o:[
 ["Tungi shoshilinch chaqiruvni 2 barobar narxda qabul qiladigan navbatchi ustalar tizimini yo‘lga qo‘yaman",[5,10,10],"good","Xizmatni tizimlashtirish","Shoshilinch chaqiruvlar alohida daromad keltirdi, siz esa dam ola oldingiz."],
 ["Har bir tungi chaqiruvga o‘zim boraman",[3,5,5],"mid","Fidoyilik","Mijozlar xursand, lekin ertalabki buyurtmada charchoqdan xato qildingiz."],
 ["Tunda telefonni o‘chiraman",[0,-10,-8],"bad","Mavjud bo‘lmaslik","Eng qiyin paytda yordam topolmagan mijoz boshqa ustani doimiy qildi."]]}],
"Interyer dizayn studiyasi":[{s:"Mijozlar loyihani oladi va “endi o‘zim bajaraman” deb dizaynerni nazoratga olmaydi. Natija loyihadan butunlay farq qiladi va bu sizning portfoliongizni buzadi.",o:[
 ["Loyiha narxiga mualliflik nazoratini kiritaman: qurilish paytida haftalik tashrif va savollarga javob",[5,10,10],"good","Natijani himoya qilish","Natija loyihaga mos chiqdi va portfoliongiz yaxshi suratlar bilan to‘ldi."],
 ["Faqat loyiha sotaman, qolgani mijozning ishi",[2,0,-5],"mid","Mas'uliyatsizlik","Daromad bor, lekin yomon natijalar sizning nomingiz bilan bog‘lanmoqda."],
 ["Mijozlardan nazoratni majburan talab qilaman",[0,-8,-5],"bad","Bosim","Ba'zilar rozi bo‘ldi, ko‘pchilik esa boshqa dizaynerga ketdi."]]}],
"Ko‘chmas mulk agentligi":[{s:"Mijozlar agentlik orqali kvartira topadi, keyin egasi bilan to‘g‘ridan-to‘g‘ri kelishib, komissiyani to‘lamaydi.",o:[
 ["Ko‘rishdan oldin mijoz bilan qisqa shartnoma imzolayman va qo‘shimcha xizmat qo‘shaman: hujjat tekshiruvi va xavfsiz bitim",[4,5,10],"good","Qo‘shilgan qiymat","Mijozlar xavfsiz bitim uchun komissiyani to‘lashni afzal ko‘rdi."],
 ["Egasining manzilini oxirgi daqiqagacha yashiraman",[1,-5,-5],"mid","Yashirish","Ba'zilar to‘ladi, lekin jarayon noqulay bo‘ldi."],
 ["Komissiyani yarmiga tushiraman",[-4,5,0],"bad","Narx bilan yechish","Ko‘proq mijoz bo‘ldi, lekin aylanib o‘tish davom etdi."]]}],
"Qurilish kompaniyasi":[{s:"Uyingiz qurilishi 6 oy kechikmoqda. Oldindan to‘lagan xaridorlar yig‘ilib, ofisingiz oldiga kelmoqchi.",o:[
 ["O‘zim chiqib, ochiq uchrashuv o‘tkazaman: haqiqiy sabab, yangi muddat, oylik foto-hisobot va kechikish uchun kompensatsiya",[-4,5,15],"good","Inqirozli muloqot","Xaridorlar norozi bo‘lsa-da, ochiqlik vahimani to‘xtatdi va sotuvlar davom etdi."],
 ["Ofisni bir haftaga yopaman",[0,-15,-15],"bad","Qochish","Vahima kuchaydi, xaridorlar sudga murojaat qildi."],
 ["Matbuot kotibi orqali rasmiy bayonot tarqataman",[-1,0,-3],"mid","Rasmiy muloqot","Bayonot sovuq qabul qilindi: odamlar rahbarni eshitmoqchi edi."]]}],
"Quyosh panellari":[{s:"Odamlar quyosh panelini qiziqib so‘raydi, lekin “o‘zini qancha vaqtda oqlaydi?” degan savolga ishonchli javob olmay ketadi.",o:[
 ["Mijozning oxirgi 12 oylik elektr hisobi asosida shaxsiy tejash hisobini tuzib beraman: necha oyda o‘zini oqlaydi",[5,15,10],"good","Shaxsiylashtirilgan ROI","Raqamlarni o‘z hisobida ko‘rgan mijozlar qaror qabul qilishni tezlashtirdi."],
 ["“3 yilda o‘zini oqlaydi” deb hammaga bir xil aytaman",[2,5,-8],"bad","Umumiy va'da","Ba'zilar ishondi, lekin keyin hisoblari bilan solishtirib, aldanganini his qildi."],
 ["Kredit orqali bo‘lib to‘lashni taklif qilaman",[1,8,0],"mid","To‘lovni yengillashtirish","Qaror osonlashdi, lekin asosiy savol javobsiz qoldi."]]}],
// ===== XIZMATLAR =====
"Kimyoviy tozalash":[{s:"Mijoz qimmat paltosini tozalashdan keyin rangi o‘zgarganini aytib, to‘liq narxini qaytarishni talab qilmoqda. Qabul paytida dog‘lar va mato holati yozilmagan.",o:[
 ["Bu safar mijoz bilan adolatli kompensatsiya kelishaman va endi har bir kiyimni qabulda suratga olib, xavflarni yozma tasdiqlataman",[-3,5,12],"good","Jarayonni yaxshilash","Mijoz tinchidi, keyingi bahslar esa surat bilan bir daqiqada hal bo‘ldi."],
 ["“Mato sifati yomon” deb rad etaman",[1,-5,-12],"bad","Mas'uliyatdan qochish","Mijoz bu haqda guruhlarda yozdi va yangi mijozlar kamaydi."],
 ["To‘liq narxini qaytaraman",[-6,0,5],"mid","Yon berish","Janjal yo‘qoldi, lekin jarayon o‘zgarmadi va bu yana takrorlanadi."]]}],
"Uy tozalash xizmati":[{s:"Mijozlar tozalovchini uyiga kiritishdan qo‘rqadi: “biror narsa yo‘qolsa-chi?”",o:[
 ["Har bir xodimni tekshiraman, mijozga xodim surati va ismini oldindan yuboraman va yo‘qotish uchun sug‘urta kafolatini beraman",[3,15,15],"good","Xavfni kamaytirish","Mijozlar xotirjam bo‘ldi va xizmatni muntazam buyurtma qila boshladi."],
 ["Narxni arzonlashtiraman",[-3,5,-3],"bad","Noto‘g‘ri yechim","Muammo narx emas, ishonch edi. Arzonlik shubhani kuchaytirdi."],
 ["Tozalovchiga kamera taqib ishlashni buyuraman",[-2,5,3],"mid","Nazorat","Ba'zilar xotirjamlashdi, lekin xodimlar noqulay his qildi."]]}],
"To‘y fotografi":[{s:"To‘ydan 3 oy o‘tdi, suratlar hali tayyor emas. Kelin har kuni yozmoqda, siz esa 6 ta to‘yni bir vaqtda tahrir qilyapsiz.",o:[
 ["To‘ydan 3 kun keyin 30 ta eng yaxshi suratni yuboraman, qolganlarini aniq sana bilan beraman va tahrirlash uchun yordamchi olaman",[3,10,12],"good","Tezkor qiymat","Kelinlar tezkor suratlarni darhol tarmoqqa qo‘ydi va sizni tag qildi: buyurtmalar oshdi."],
 ["Kelinlarga “sifat vaqt talab qiladi” deb javob beraman",[0,-5,-8],"bad","Bahona","Norozilik kuchaydi va sharhlarda “3 oy kutdik” degan gaplar paydo bo‘ldi."],
 ["Yangi buyurtma olmay, eskilarini bitiraman",[-3,0,5],"mid","To‘xtatish","Eskilar bitdi, lekin to‘y mavsumi o‘tib ketdi."]]}],
"Videograf":[{s:"Mijozlar to‘y videosini 40 daqiqa qilib so‘raydi, lekin hech kim uni oxirigacha ko‘rmaydi. Tarmoqda esa faqat qisqa videolar tarqaladi.",o:[
 ["Asosiy video bilan birga to‘ydan keyingi kuni 60 soniyalik tizer beraman: u tarmoqlarda tarqaladi va menga yangi mijozlar olib keladi",[5,15,10],"good","Tarqaladigan format","Tizerlar minglab ko‘rildi va yangi buyurtmalarning asosiy manbaiga aylandi."],
 ["Videoni 90 daqiqaga uzaytiraman, ko‘proq pul olaman",[3,-5,-5],"bad","Qiymat emas, hajm","Ko‘proq pul, lekin hech kim ko‘rmaydigan video."],
 ["Faqat qisqa video qilaman",[0,-3,0],"mid","Mijozga zid","Ba'zi mijozlar to‘liq video istagani uchun ketdi."]]}],
"To‘y tashkilotchisi":[{s:"To‘ydan bir kun oldin restoran sizga zal ikki baravar ko‘p mehmon uchun tayyor emasligini aytdi. Oila bilmaydi.",o:[
 ["Oilaga darhol ochiq aytaman, ikkita yechim variantini narxi bilan taklif qilaman va tunda o‘zim nazorat qilaman",[-2,5,15],"good","Inqirozda ochiqlik","Oila sizga ishonib qoldi: to‘y o‘tdi va ular sizni boshqalarga tavsiya qildi."],
 ["Oilaga aytmasdan, mehmonlarni boshqa zalga taqsimlayman",[0,0,-10],"bad","Yashirish","To‘yda tartibsizlik bo‘ldi va oila keyin bilib qolib, g‘azablandi."],
 ["Restoranni ayblab, oila bilan muammoni hal qilishni ularga qoldiraman",[0,-5,-8],"mid","Javobgarlikni o‘tkazish","Siz haq edingiz, lekin oila sizdan yordam kutgan edi."]]}],
"Ko‘chish va yuk tashish":[{s:"Mijozlar narxni telefonda so‘raydi, siz taxminiy narx aytasiz, keyin joyida yuk ko‘proq chiqib, narx oshadi va janjal bo‘ladi.",o:[
 ["Video qo‘ng‘iroq yoki surat orqali yukni ko‘rib, qat'iy narx aytaman; narx o‘zgarmasligini kafolatlayman",[3,10,12],"good","Qat'iy narx","Janjallar to‘xtadi, mijozlar sizni “narxni o‘zgartirmaydi” deb tavsiya qildi."],
 ["Telefonda pastroq narx aytib, keyin joyida oshiraman",[3,5,-15],"bad","Aldash","Ko‘proq buyurtma, lekin sharhlar ayovsiz."],
 ["Narxni soatbay qilaman",[0,0,3],"mid","Soatbay narx","Biroz adolatli, lekin mijozlar vaqt cho‘zilishidan xavotirlandi."]]}],
"Kiyim tikish atelyesi":[{s:"Buyurtmalar ko‘p, lekin har bir mijoz 3–4 marta kiyib ko‘rishga keladi va ish kechikadi.",o:[
 ["Birinchi kelganda aniq o‘lchov kartasini to‘ldiraman, keyin faqat 1 marta kiyib ko‘rishni qoida qilaman",[4,5,8],"good","Jarayonni standartlashtirish","Ish tezlashdi, mijozlar ham ortiqcha yurishdan qutuldi."],
 ["Har bir kiyib ko‘rish uchun alohida pul olaman",[2,-5,-5],"mid","Pul bilan cheklash","Kiyib ko‘rishlar kamaydi, lekin mijozlar norozi."],
 ["Ko‘proq tikuvchi yollayman",[-4,0,0],"bad","Xarajat bilan yopish","Tikuvchilar ko‘paydi, lekin kiyib ko‘rishlar muammosi qoldi."]]}],
"Telefon ta'miri":[{s:"Mijoz telefonini ta'mirga qoldirdi va “ichida shaxsiy suratlarim bor, ko‘rishmaydimi?” deb xavotirlanmoqda.",o:[
 ["Mijoz ko‘zi oldida ishlaydigan ochiq ta'mir stolini qilaman va maxfiylik kafolatini yozma beraman",[3,10,15],"good","Maxfiylik va shaffoflik","Mijozlar xotirjam bo‘ldi va “bu yerda ishonsa bo‘ladi” deb tavsiya qildi."],
 ["Telefonni qulfsiz topshirishni talab qilaman",[0,-8,-8],"bad","Mijoz xavotirini e'tiborsiz qoldirish","Ko‘p mijoz boshqa ustaga ketdi."],
 ["Ta'mir narxini arzonlashtiraman",[-3,5,0],"mid","Noto‘g‘ri yechim","Narx muammo emas edi, xavotir qoldi."]]}],
"Buxgalteriya xizmati":[{s:"Mijoz firmalaringiz hujjatlarni oy oxirida, oxirgi kunda bir uyum qilib olib keladi va xatolar ko‘payadi.",o:[
 ["Har hafta qisqa eslatma va hujjatlarni telefon orqali surat qilib yuboradigan oddiy tizim beraman; oy oxirida shoshilinch ish uchun qo‘shimcha narx",[4,5,10],"good","Jarayon va narx orqali odat","Hujjatlar hafta sayin kela boshladi, xatolar keskin kamaydi."],
 ["Kech olib kelganlarga jarima solaman",[2,-5,-5],"mid","Jazo","Ba'zilar o‘zgardi, ba'zilari ketdi."],
 ["Oy oxirida kechasi ishlab, hammasini bitiraman",[0,0,-3],"bad","Charchoq","Ish bitdi, lekin xatolar va charchoq ortdi."]]}],
"Yuridik maslahat":[{s:"Odamlar bepul maslahat olish uchun qo‘ng‘iroq qiladi va keyin o‘zi hal qilishga harakat qiladi. Pullik mijozlarga aylanmayapti.",o:[
 ["Bepul 10 daqiqalik qo‘ng‘iroqda muammoning xavfi va keyingi qadamni aytaman, keyin aniq narxli “hujjat paketi” taklif qilaman",[5,10,10],"good","Bepul qiymat + aniq taklif","Qo‘ng‘iroq qilganlarning ko‘pi tayyor paketni sotib oldi."],
 ["Bepul maslahatni butunlay to‘xtataman",[0,-10,-5],"bad","Kirish eshigini yopish","Yangi mijozlar oqimi qurib qoldi."],
 ["Bepul maslahatda iloji boricha ko‘p narsani aytaman",[0,5,5],"mid","Ortiqcha berish","Odamlar minnatdor, lekin endi ularga siz kerak emas."]]}],
// ===== TURIZM VA DAM OLISH =====
"Turagentlik":[{s:"Mijozlar siz bilan turni tanlaydi, keyin o‘zi onlayn arzonroq bron qiladi.",o:[
 ["Narxga qo‘shimcha qiymat beraman: 24/7 sayohat paytida yordam, transfer va mahalliy gid, onlayn bronda bu yo‘q",[4,10,10],"good","Xizmat qiymati","Mijozlar “muammo bo‘lsa kim yordam beradi” savoliga javob topib, sizni tanladi."],
 ["Maslahat uchun pul olaman",[1,-5,-5],"mid","Pullik maslahat","Ko‘rib ketuvchilar kamaydi, lekin oddiy mijozlar ham."],
 ["Onlayn narxga tenglashaman",[-6,5,0],"bad","Narx urushi","Foyda deyarli yo‘q."]]}],
"Mehmonxona":[{s:"Booking'da reytingingiz 7,9. Sharhlarning ko‘pi “nonushta zerikarli” va “Wi-Fi sekin” haqida, xonalar esa maqtalgan.",o:[
 ["Nonushtaga mahalliy taomlar qo‘shaman va Wi-Fi'ni yangilayman, keyin norozi bo‘lganlarga “tuzatdik” deb javob yozaman",[-3,10,15],"good","Asosiy shikoyatlarni hal qilish","Reyting 8,7 ga chiqdi va bronlar sezilarli oshdi."],
 ["Narxni tushirib, ko‘proq mehmon jalb qilaman",[-4,8,0],"bad","Noto‘g‘ri yechim","Ko‘proq mehmon, lekin shikoyatlar ham ko‘paydi."],
 ["Xonalarni ta'mirlayman",[-8,3,3],"mid","Noto‘g‘ri prioritet","Xonalar allaqachon maqtalgan edi, pul noto‘g‘ri joyga ketdi."]]}],
"Mehmon uyi":[{s:"Xorijlik sayyohlar sizni topadi, lekin mahalliy oilalar “mehmon uyi” nimaligini tushunmaydi va mehmonxonaga boradi.",o:[
 ["Mahalliy oilalar uchun “dam olish kunlari oilaviy paket”: hovli, osh qilish, bolalar o‘yinlari",[5,15,8],"good","Yangi segment uchun taklif","Oilalar yangi tajribani yoqtirdi va dam olish kunlari band bo‘ldi."],
 ["Mahalliy reklamaga pul sarflayman",[-3,5,0],"mid","Reklama","Biroz qiziqish bo‘ldi, lekin taklifni tushunmadilar."],
 ["Faqat xorijliklarga ishlashni davom ettiraman",[0,-3,0],"bad","Tor bog‘liqlik","Mavsumdan tashqari oylarda xonalar bo‘sh turdi."]]}],
"Dam olish oromgohi":[{s:"Yoz oylari to‘la, qolgan 9 oyda oromgoh bo‘sh. Xarajatlar esa yil bo‘yi.",o:[
 ["Mavsumdan tashqari korporativ treninglar, to‘ylar va “jim dam olish” paketlarini sotaman",[6,15,8],"good","Yil bo‘yi daromad","Bo‘sh oylarning yarmi to‘ldi, yillik daromad sezilarli oshdi."],
 ["Mavsumdan tashqari oromgohni yopaman",[2,-5,0],"mid","Tejamkorlik","Xarajat kamaydi, lekin imkoniyat yo‘qoldi."],
 ["Yozgi narxni 2 barobar oshiraman",[5,-10,-8],"bad","Narx bilan yopish","Bir yoz foyda bo‘ldi, keyingi yil mijozlar boshqa joyni tanladi."]]}],
"Bolalar o‘yin markazi":[{s:"Ota-onalar bolasini qoldirib, telefoniga qaraydi va zerikadi. Ular uzoq qolishni istamaydi va bola 1 soatdan keyin olib ketiladi.",o:[
 ["Ota-onalar uchun qulay kofe burchagi va tez Wi-Fi qo‘yaman, bolalar uchun 2 soatlik paketni arzonroq qilaman",[5,10,8],"good","Qaror qiluvchiga e'tibor","Ota-onalar uzoqroq qoldi, o‘rtacha chek oshdi."],
 ["Bolalar uchun yangi attraksion qo‘shaman",[-6,5,3],"mid","Noto‘g‘ri nishon","Bolalar xursand, lekin qolish muddati ota-onaga bog‘liq edi."],
 ["Vaqtni cheklab, soatbay narxni oshiraman",[2,-5,-5],"bad","Narx bilan bosim","Daromad biroz oshdi, lekin ota-onalar kamroq keladigan bo‘ldi."]]}],
"Kinoteatr":[{s:"Hafta ichida kunduzgi seanslar deyarli bo‘sh. Kechki va dam olish kunlari to‘la.",o:[
 ["Kunduzgi seanslarni “talabalar va nafaqaxo‘rlar” uchun arzon qilaman va maktablar bilan sinf sayohatlari tashkil qilaman",[5,15,8],"good","Bo‘sh vaqt uchun segment","Kunduzgi zallar to‘ldi, yangi auditoriya paydo bo‘ldi."],
 ["Kunduzgi seanslarni bekor qilaman",[1,-5,0],"mid","Qisqartirish","Xarajat kamaydi, lekin imkoniyat yo‘qoldi."],
 ["Kechki narxni oshiraman",[3,-5,-5],"bad","Noto‘g‘ri yechim","Kechki daromad biroz oshdi, kunduzgi bo‘shliq qoldi."]]}],
"Kvest xonasi":[{s:"Kvestingizni bir marta o‘ynagan guruh qaytib kelmaydi: “sirini bilamiz”.",o:[
 ["Har 3 oyda yangi syujet chiqaraman va o‘ynaganlarga “yangi kvest uchun birinchi chiptalar” taklifini yuboraman",[5,15,8],"good","Takroriy qiymat","Doimiy guruhlar har yangi syujetga qaytdi."],
 ["Ko‘proq reklama qilib, yangi guruhlarni chaqiraman",[-3,8,0],"mid","Faqat yangi mijoz","Yangi guruhlar keldi, lekin qaytish muammosi qoldi."],
 ["Narxni tushiraman",[-4,5,0],"bad","Noto‘g‘ri yechim","Ular sirini biladi: narx ularni qaytarmaydi."]]}],
"Bouling va bilyard":[{s:"Kechqurun yo‘laklar band, lekin mijozlar bir soat o‘ynab ketadi. Bar va taom deyarli sotilmaydi.",o:[
 ["“O‘yin + taom” to‘plamini qilaman va o‘yinchilarga yo‘lak yonida buyurtma beradigan QR-menyu qo‘yaman",[6,10,8],"good","Bog‘liq sotuv","O‘yin paytida taom buyurish oson bo‘ldi va chek ikki barobar oshdi."],
 ["Barga mashhur barmen olaman",[-3,3,3],"mid","Sifat","Bar yaxshilandi, lekin o‘yinchilar baribir u yerga bormadi."],
 ["O‘yin narxini oshiraman",[3,-5,-3],"bad","Narx","Daromad biroz oshdi, lekin mijozlar kamroq o‘ynadi."]]}],
"Umra va haj xizmati":[{s:"Ziyoratchilar sizga katta summa to‘laydi, lekin oxirgi daqiqagacha mehmonxona va parvoz ma'lumotini bilmaydi va xavotirlanadi.",o:[
 ["Har bir guruh uchun Telegram kanal ochaman: har hafta hujjatlar holati, mehmonxona surati va parvoz ma'lumotini yuboraman",[3,10,15],"good","Shaffoflik va xotirjamlik","Xavotir yo‘qoldi, ziyoratchilar sizni qarindoshlariga tavsiya qildi."],
 ["Hammasi joyida deb faqat og‘zaki ishontiraman",[0,-5,-8],"bad","Isbotsiz ishontirish","Xavotir qoldi va qo‘ng‘iroqlar ko‘paydi."],
 ["Narxni biroz tushiraman",[-3,5,0],"mid","Noto‘g‘ri yechim","Muammo narx emas, xotirjamlik edi."]]}],
"Ekskursiya xizmati":[{s:"Ekskursiyalaringiz yaxshi, lekin sayyohlar ularni avval mehmonxona qabulxonasidan so‘raydi va u yerda boshqa gid tavsiya qilinadi.",o:[
 ["Mehmonxona qabulxonalari bilan hamkorlik: ular yuborgan har bir sayyoh uchun foiz va qabulxona xodimlariga bepul ekskursiya",[5,15,8],"good","Vositachilar bilan hamkorlik","Qabulxonalar sizni tavsiya qila boshladi va oqim keskin oshdi."],
 ["Ko‘chada sayyohlarga varaqa tarqataman",[-1,3,0],"mid","To‘g‘ridan-to‘g‘ri reklama","Biroz natija, lekin asosiy kanal o‘zgarmadi."],
 ["Narxni arzonlashtiraman",[-4,3,0],"bad","Noto‘g‘ri yechim","Sayyohlar baribir qabulxona tavsiyasiga ishondi."]]}],
};
const T=window.BIZ2=window.BIZ2||{};
for(const k in B){for(const s of B[k]){s.hard=1;for(const o of s.o){o.dressed=1;o.rw=1}}T[k]=(T[k]||[]).concat(B[k])}
})();
