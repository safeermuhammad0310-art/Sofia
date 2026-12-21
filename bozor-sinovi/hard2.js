/* OQIBAT va OGOHLANTIRISH vaziyatlari: qayta yozilgan, har javobning o'z narxi bor */
(function(){
const h=s=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))|0;return Math.abs(x)};
const G=(t,f,tool,w)=>[t,f,"good",tool,w],M=(t,f,tool,w)=>[t,f,"mid",tool,w],B=(t,f,tool,w)=>[t,f,"bad",tool,w];
const D={
"Oqibat: narxni tushirganingizdan keyin mijozlar ko‘paydi, lekin oy oxirida foyda deyarli nolga tushdi. Doimiy mijozlar endi eski narxni kutyapti.":[
 B("Arzon narxni saqlayman, lekin porsiya yoki qadoqni sezdirmasdan biroz kichraytiraman",[4,0,-12],"Yashirin qisqartirish","Foyda qaytdi, lekin bir mijoz tarozida tortib, buni internetga yozdi."),
 G("Arzon narxni faqat bitta “kirish” mahsulotda qoldiraman, qolganini eski narxga qaytaraman",[4,-6,2],"Kirish mahsuloti","Ba'zi mijozlar ketdi, lekin qolganlar arzon mahsulot bilan kelib, boshqasini to‘liq narxda ola boshladi."),
 M("Narxni bir haftada eski holatiga qaytarib, sababini ochiq tushuntiraman",[4,-12,3],"Ochiq narx oshirish","Halol bo‘ldi, lekin keskin oshish ko‘p mijozni bir vaqtda qochirdi.")],
"Oqibat: raqib ham narxni tushirdi. Endi ikkalangiz ham zarar bilan ishlayapsiz.":[
 M("Narxni o‘rtacha darajaga qaytaraman va raqib nima qilishini kutaman",[2,-8,0],"Kutish","Raqib past narxda qoldi va mijozlarning bir qismini olib ketdi."),
 B("Yana 5% tushiraman: raqibning puli kamroq, u birinchi taslim bo‘ladi",[-8,8,-2],"Narx urushi","Raqibning ortida investor bor ekan: siz birinchi charchadingiz."),
 G("Narxni qaytaraman va eng arzon segmentni raqibga butunlay qoldiraman",[5,-12,4],"Segmentdan chiqish","Mijozlarning bir qismini yo‘qotdingiz, lekin qolganlar bilan yana foyda ko‘ra boshladingiz.")],
"Oqibat: chegirmadan keyin mijozlar to‘liq narxda sotib olmay qo‘ydi, hamma keyingi aksiyani kutyapti.":[
 G("Aksiyalarni to‘xtatib, 2 oy davomida hech qanday chegirma bermayman",[-3,-10,6],"Odatni sindirish","Ikki oy og‘ir o‘tdi, keyin mijozlar to‘liq narxga ko‘nikdi."),
 B("Aksiyalarni oyiga bir marta, aniq kunlarda o‘tkazaman: odamlar shu kunlarni kutadi",[3,8,-6],"Rejali aksiya","Savdo o‘sha kunlarga to‘planib qoldi, qolgan kunlar esa bo‘sh."),
 M("Chegirmani faqat Telegram obunachilariga yopiq kod bilan beraman",[1,3,1],"Yopiq chegirma","Ochiq aksiya kamaydi, lekin kod tezda hammaga tarqaldi.")],
"Oqibat: reklama kutilgan natijani bermadi, byudjetning katta qismi isrof bo‘ldi. Kassada pul kam qoldi.":[
 B("Reklama agentligini almashtiraman, yangisi kafolatli natija va'da qilyapti",[-6,8,0],"Va'daga ishonish","Yangi agentlik ham shunday natija berdi: muammo agentlikda emas, taklifda edi."),
 G("Bir oy reklamani to‘xtatib, oxirgi 50 mijozdan nega aynan bizni tanlaganini so‘rayman",[2,-6,3],"Mijoz ovozi","Bir oy oqim kam bo‘ldi, lekin keyingi reklama aynan mijozlar aytgan sabablar bilan ishladi."),
 M("Byudjetni ikkiga qisqartirib, o‘sha reklamani davom ettiraman",[-2,4,0],"Kichraytirish","Isrof ham ikki barobar kamaydi, lekin sabab topilmadi.")],
"Oqibat: reklamadan kelganlar tasodifiy odamlar bo‘lib chiqdi. Ular bir marta xarid qildi va qaytmadi.":[
 M("Reklama matnini o‘zgartirib, o‘sha auditoriyaga qayta beraman",[-3,8,0],"Matnni almashtirish","Biroz yaxshilandi, lekin auditoriya noto‘g‘ri edi."),
 G("Auditoriyani ancha toraytiraman: kamroq odam ko‘radi, lekin hammasi aynan mening mijozimga o‘xshaydi",[1,-4,4],"Segmentlash","Mijoz kam keldi, lekin ularning yarmi qaytdi."),
 B("Bir martalik mijozlarga 20% chegirmali ikkinchi xarid kuponi yuboraman",[-2,10,-4],"Chegirma tuzog‘i","Kuponni ishlatishdi, keyin baribir qaytishmadi.")],
"Oqibat: ko‘p odam sizni ko‘rdi, lekin ko‘pchilik nima sotayotganingizni tushunmadi.":[
 B("Yangi reklamaga ko‘proq ma'lumot qo‘shaman: narxlar, manzil, hamma xizmatlar",[-2,3,0],"Kognitiv yuk","Reklama uzunlashdi va uni yanada kamroq odam o‘qidi."),
 M("Reklamani yorqinroq va kulgiliroq qilaman: avval e'tibor kerak",[-3,8,0],"Ko‘rinish","Ko‘rishlar oshdi, lekin tushunish o‘zgarmadi."),
 G("Hamma xizmatni olib tashlab, reklamada faqat bitta eng ko‘p so‘raladigan xizmatni qoldiraman",[2,6,3],"Yagona xabar","Boshqa xizmatlar ko‘rinmay qoldi, lekin odamlar nima sotayotganingizni tushundi.")],
"Oqibat: qaroringiz ijtimoiy tarmoqlarda muhokama qilinmoqda. Ba'zi mijozlar sizni tark etayotganini yozyapti.":[
 G("O‘zim kamera oldida chiqib, xatoni tan olaman va hech qanday bahona keltirmayman",[0,4,12],"Ochiq tan olish","Ba'zilar baribir kuldi, lekin ko‘pchilik halollikni qadrladi."),
 M("Rasmiy bayonot yozib, tafsilotlarni tushuntiraman",[0,-3,3],"Rasmiy javob","To‘g‘ri yozildi, lekin quruq matn odamlarni ishontirmadi."),
 B("Bir hafta jim turaman: har qanday javob muhokamani yana qizitadi",[0,-12,-10],"Jimlik","Jimlik “demak aybdor” deb qabul qilindi.")],
"Oqibat: va'dangiz bajarilmadi. Mijozlar pulini qaytarishni talab qilyapti.":[
 M("Pulni qaytarmay, keyingi xaridda 2 barobar qiymatli sovg‘a taklif qilaman",[2,-4,-3],"Kompensatsiya","Ba'zilar rozi bo‘ldi, lekin pul so‘raganlar g‘azablandi."),
 G("So‘ragan har bir mijozga pulni hech qanday savolsiz 24 soatda qaytaraman",[-6,4,12],"Xizmatni tiklash","Kassaga og‘ir zarba bo‘ldi, lekin mijozlar bu tezlikni hammaga aytib yurdi."),
 B("Shartnoma bo‘yicha qaytarish shart emas, buni muloyimlik bilan tushuntiraman",[3,-14,-12],"Rasmiyatchilik","Qonuniy jihatdan haq edingiz, lekin bozor sizni kechirmadi.")],
"Oqibat: ishonch tushdi, yangi mijozlar endi sharhlarni o‘qib ikkilanmoqda.":[
 B("Tanishlarimdan 20 ta ijobiy sharh yozdiraman: salbiylar pastga tushadi",[0,6,-12],"Soxta sharh","Bir xil uslubdagi sharhlar fosh bo‘ldi va ishonch yanada tushdi."),
 G("Har bir salbiy sharhga nima o‘zgarganini ko‘rsatib javob yozaman, ularni o‘chirmayman",[0,4,8],"Ochiq javob","Salbiy sharhlar qoldi, lekin javoblaringiz ularni o‘qiganlarni ishontirdi."),
 M("Brend nomi va logotipini yangilab, toza sahifadan boshlayman",[-6,-4,3],"Rebrending","Qimmatga tushdi va eski mijozlar ham sizni topa olmadi.")],
"Oqibat: tanlov ko‘payganidan keyin mijozlar uzoq o‘ylanib, ko‘pincha hech narsa olmay ketyapti. Omborda tovar qotib qoldi.":[
 G("Assortimentning uchdan birini sotuvdan olib, qolganini zarar bilan bo‘lsa ham tugataman",[-4,6,2],"Tanlovni qisqartirish","Bir martalik zarar bo‘ldi, lekin mijozlar yana tez qaror qila boshladi."),
 M("Sotuvchilarga tanlashda yordam berishni buyuraman",[-1,3,2],"Maslahat","Biroz yordam berdi, lekin tanlov baribir ko‘p edi."),
 B("Hamma tovarga 30% chegirma qilib, omborni bo‘shataman",[2,8,-6],"Chegirma tuzog‘i","Ombor bo‘shadi, lekin mijozlar endi to‘liq narxda olmay qo‘ydi.")],
"Oqibat: mijozlar “Sizlarda nima borligini tushunib bo‘lmaydi” deb yozmoqda.":[
 M("Hamma mahsulot va narxlar yozilgan batafsil katalog chiqaraman",[-1,2,2],"Katalog","Ma'lumot ko‘paydi, tushunish emas."),
 B("Sahifaga har kuni yangi mahsulot posti qo‘yaman: ko‘p narsa borligini ko‘rishsin",[-1,4,-3],"Kontent ko‘pligi","Sahifa yanada chalkashdi."),
 G("Sahifa boshiga faqat 3 ta asosiy mahsulotni qo‘yaman, qolganlari so‘ralganda ko‘rsatiladi",[2,6,4],"Tanlov arxitekturasi","Kam mahsulot ko‘rindi, lekin odamlar nima olishni tushundi.")],
"Oqibat: jamoa ko‘p mahsulot va xizmat orasida chalkashib, xatolar ko‘paydi.":[
 B("Xato qilgan xodimning maoshidan zararni ushlab qolaman",[2,0,-8],"Jazo","Xatolar yashirila boshladi va ikki xodim ketdi."),
 G("Bir oyga eng kam sotiladigan xizmatlarni to‘xtataman, jamoa faqat asosiylari bilan ishlaydi",[-3,-2,6],"Soddalashtirish","Biroz daromad kamaydi, lekin xatolar keskin tushdi."),
 M("Jamoani 2 kunlik o‘qishga yuboraman",[-3,0,4],"O‘qitish","O‘rgandilar, lekin chalkashlik sababi joyida qoldi.")],
"Oqibat: tejagan pulingizdan ko‘ra yo‘qotgan mijozlaringiz qimmatroq tushdi. Ular raqibga o‘rganib qoldi.":[
 G("Ketgan har bir mijozga shaxsan qo‘ng‘iroq qilib, nega ketganini so‘rayman, hech narsa va'da qilmayman",[-1,6,6],"Ketganlar suhbati","Hammasi qaytmadi, lekin qaytganlar sodiqroq bo‘ldi va siz aniq sababni bildingiz."),
 B("Raqibdan ko‘ra arzonroq narx e'lon qilib, ularni qaytaraman",[-6,10,-2],"Narx urushi","Qaytishdi, lekin endi ular faqat narx uchun qoladi."),
 M("Tejagan hamma xarajatni qaytaraman, sifat yana oldingidek bo‘ladi",[-4,4,3],"Orqaga qaytish","Yangi mijozlar qoldi, ketganlar esa qaytmadi.")],
"Oqibat: ish sust bo‘lgan kunlarda xodimlar bekor o‘tirdi, maosh esa to‘landi.":[
 M("Bitta xodimni qisqartiraman",[3,-4,-2],"Qisqartirish","Xarajat kamaydi, lekin band kunlarda navbat uzaydi."),
 G("Xodimlarni qayishqoq jadvalga o‘tkazaman: sust kunlarda kamroq soat, band kunlarda ko‘proq",[3,0,-2],"Qayishqoq jadval","Xarajat kamaydi, ba'zi xodimlar norozi bo‘ldi, lekin ish to‘xtamadi."),
 B("Sust kunlarda xodimlarni ko‘chaga tarqatma tarqatishga chiqaraman",[-1,4,-3],"Bekorchilikni band qilish","Xodimlar band ko‘rindi, lekin tarqatmalar deyarli mijoz olib kelmadi.")],
"Oqibat: omborda tovar to‘planib, pul aylanmay qoldi.":[
 B("Omborni bo‘shatish uchun hammasini yarim narxda sotaman",[3,6,-6],"Chegirma tuzog‘i","Pul qaytdi, lekin mijozlar narxlar yana tushishini kuta boshladi."),
 G("Eski tovarni tannarxida boshqa do‘konga ulgurji sotib, pulni darhol aylanishga qaytaraman",[4,0,0],"Zaxiradan chiqish","Foyda ko‘rmadingiz, lekin pul yana ishlay boshladi."),
 M("Yangi tovar olishni to‘xtatib, eskisi tugashini kutaman",[1,-6,0],"Kutish","Javonlar bo‘shab, mijozlar yangi narsa topa olmadi.")],
"Oqibat: e'tiborsiz qolgan mijozlar birin-ketin ketmoqda. Bu oy doimiy mijozlar soni sezilarli kamaydi.":[
 G("Har bir doimiy mijozga shaxsan yozib, nima yoqmayotganini so‘rayman va 3 ta javobni ochiq tuzataman",[-1,6,8],"Mijoz ovozi","Ba'zilar javob bermadi, lekin javob berganlar qolib ketdi."),
 B("Ketganlar o‘rniga yangi mijoz uchun reklama byudjetini oshiraman",[-5,8,-2],"Teshik chelak","Yangilar keldi, ammo ular ham xuddi shu sababdan keta boshladi."),
 M("Hamma doimiy mijozlarga 15% chegirma kuponi yuboraman",[-3,4,0],"Chegirma","Kupon ishlatildi, muammo esa qoldi.")],
"Oqibat: norozi mijoz do‘stlariga aytib berdi. Endi siz haqingizda yomon gap tarqalmoqda.":[
 M("Mamnun mijozlardan ko‘proq ijobiy sharh yozishni so‘rayman",[0,3,3],"Ijtimoiy isbot","Yaxshi gaplar ham tarqaldi, lekin yomon gap to‘xtamadi."),
 G("O‘sha mijozni topib, uning shartlarida muammoni hal qilaman, garchi u nohaq bo‘lsa ham",[-3,3,10],"Xizmatni tiklash","Bu sizga qimmatga tushdi, lekin u endi boshqacha gapira boshladi."),
 B("Mijoz nohaq: men haqiqatni ijtimoiy tarmoqda dalillar bilan yozaman",[0,-8,-10],"Ommaviy bahs","Haq bo‘lsangiz ham, mijoz bilan janjallashgan biznes yomon ko‘rindi.")],
"Oqibat: mijozlar xizmatdan noliyapti, lekin buni sizga emas, bir-biriga aytishyapti.":[
 B("Jamoaga “mijozlarga yaxshiroq munosabatda bo‘ling” deb qat'iy ogohlantiraman",[0,0,-3],"Umumiy gap","Hech narsa o‘zgarmadi: aniq nima yomonligini bilmadingiz."),
 M("Sirli xaridor yollab, xizmatni yashirincha tekshiraman",[-3,2,4],"Sirli xaridor","Ba'zi muammolar topildi, lekin mijozlarning o‘z gaplarini eshitmadingiz."),
 G("Har xariddan keyin bitta savol yuboraman: “Nima yoqmadi?” Javoblarni har hafta o‘qiyman",[0,4,6],"Mijoz ovozi","Yoqimsiz javoblar ko‘p bo‘ldi, lekin aynan ular nimani tuzatishni ko‘rsatdi.")],
"Oqibat: siz kutayotgan paytda raqib aynan shu muammoni hal qildi va mijozlaringizning bir qismi unga o‘tdi.":[
 G("Raqib bilan bir xil yechimni tezda qilaman, lekin ketganlarni qaytarishga urinmayman",[-2,4,2],"Tez ergashish","Ketganlar qaytmadi, ammo qolganlar sizda qoldi."),
 B("Ketganlarni qaytarish uchun raqibdan arzonroq narx e'lon qilaman",[-6,10,-3],"Narx urushi","Qaytishdi, lekin endi ular faqat narx uchun qoladi."),
 M("Raqib qilmagan butunlay boshqa yangilik o‘ylab topishga vaqt ajrataman",[-3,-6,2],"Innovatsiya","Fikr yaxshi edi, lekin u ishga tushguncha yana mijoz ketdi.")],
"Oqibat: muammo o‘z-o‘zidan hal bo‘lmadi, aksincha kattalashdi. Endi uni hal qilish ikki barobar qimmat.":[
 M("Tajribali mutaxassis yollab, hammasini unga topshiraman",[-5,3,4],"Mutaxassis","Ish to‘g‘ri bajarildi, lekin narxi kutilganidan ancha qimmat chiqdi."),
 G("Faqat eng ko‘p zarar berayotgan qismini tuzataman, qolganini keyingi oyga qoldiraman",[-2,4,2],"Ustuvorlik","Hammasi tuzalmadi, lekin asosiy qon ketish to‘xtadi."),
 B("Bir marta va butunlay tuzatish uchun kredit olaman",[-8,5,3],"Kredit","Muammo tuzaldi, lekin kredit to‘lovi yangi muammoga aylandi.")],
"Oqibat: mijozlar sizni “o‘zgarmaydigan joy” deb hisoblay boshladi, yangi mijozlar oqimi sekinlashdi.":[
 B("Interyer va menyuni butunlay yangilab, “Biz yangilandik” deb e'lon qilaman",[-8,6,-2],"Katta o‘zgarish","Yangilar keldi, lekin eski mijozlar o‘z sevimli joyini tanimay qoldi."),
 G("Asosiy narsalarni o‘zgartirmay, har oy bitta kichik yangilikni qo‘shib boraman",[-1,4,2],"Kichik yangiliklar","Sekin ishladi, lekin eski mijozlar qoldi, yangilar ham qiziqa boshladi."),
 M("Yoshlar uchun reklama beraman",[-3,5,0],"Reklama","Ko‘rishdi, lekin joy baribir eski ko‘rindi.")],
"Oqibat: oldingi qaroringiz ishladi va mijozlar 2 barobar ko‘paydi. Endi navbat uzayib, ba'zi mijozlar kutmasdan ketib qolyapti.":[
 G("Narxni 15% oshiraman: mijozlar kamayadi, lekin navbat yo‘qoladi",[5,-8,0],"Narx bilan sig‘imni boshqarish","Mijoz kamaydi, foyda esa oshdi."),
 B("Yana ikki xodim yollab, hammaga xizmat ko‘rsataman",[-5,6,2],"Sig‘imni oshirish","Navbat qisqardi, lekin bir oydan keyin talab pasayib, ortiqcha xodimlar qoldi."),
 M("Hech narsa o‘zgartirmayman: navbat — mashhurlik belgisi",[1,-6,-4],"Ijtimoiy isbot","Navbat yangi odamlarni jalb qildi, lekin doimiylar charchab ketdi.")],
"Oqibat: oldingi qadamingizdan keyin savdo oshdi, raqib esa sizning usulingizni nusxa qila boshladi.":[
 M("Usulimni patent yoki tovar belgisi bilan himoya qilishga urinaman",[-3,0,2],"Huquqiy himoya","Pul va vaqt ketdi, raqib esa usulni biroz o‘zgartirdi."),
 G("Nusxani e'tiborsiz qoldirib, usulni o‘zimdan yaxshiroq bajarishga e'tibor beraman",[1,2,4],"Bajarishdagi ustunlik","Raqib nusxa ko‘chirdi, lekin mijozlar original va nusxa farqini sezdi."),
 B("Mijozlarga raqibning nusxachi ekanini ochiq aytaman",[0,-4,-6],"Raqibni tanqid qilish","Janjal raqibga bepul reklama bo‘ldi.")],
"Oqibat: oldingi qarordan keyin buyurtmalar oshdi, lekin yetkazib beruvchi endi kerakli hajmni bera olmayapti.":[
 B("Hamma buyurtmani qabul qilaman, tovar kelguncha mijozlar kutib turadi",[2,0,-10],"Ortiqcha va'da","Kechikishlar ko‘paydi va mijozlar bekor qila boshladi."),
 G("Buyurtmalarni kunlik limit bilan cheklab, “bugun tugadi” deb ochiq yozaman",[0,-5,4],"Cheklash","Ba'zi buyurtmalar yo‘qoldi, lekin va'dalar bajarildi va taqchillik qiziqishni oshirdi."),
 M("Tekshirilmagan ikkinchi yetkazib beruvchidan ham ola boshlayman",[2,4,-4],"Shoshilinch manba","Hajm yetdi, lekin sifat har xil chiqa boshladi.")],
"Oqibat: oldingi qadamingiz ishonchni oshirdi va katta korporativ mijoz hamkorlik taklif qildi, lekin u eksklyuziv shart qo‘ymoqda: raqiblarga sotmaslik.":[
 M("Shartlariga to‘liq roziman: bitta katta mijoz — barqaror daromad",[6,0,-2],"Bog‘liqlik xavfi","Daromad oshdi, lekin u keyingi yil narxni tushirishni talab qildi."),
 B("Taklifni rad etaman, hech kimga bog‘lanishni xohlamayman",[0,-4,0],"Imkoniyatni boy berish","Erkinlik qoldi, lekin katta imkoniyat raqibga o‘tdi."),
 G("Rozi bo‘laman, lekin eksklyuzivlik 6 oydan keyin o‘z-o‘zidan tugashini shart qilaman",[3,0,2],"Muddatli shartnoma","Mijoz biroz kamroq hajm berdi, lekin siz qaram bo‘lib qolmadingiz.")],
"Oqibat: oldingi qadamingiz sababli sahifangizga yangi obunachilar ko‘p keldi, lekin ular asosan sovg‘a va chegirma kutyapti.":[
 G("Sovg‘a kutganlarning ketishiga yo‘l qo‘yaman va kontentni faqat haqiqiy xaridorlarga moslayman",[1,-8,4],"Auditoriyani tozalash","Obunachi kamaydi, lekin sotuv oshdi."),
 M("Ular uchun har hafta konkurs o‘tkazaman",[-3,6,0],"Konkurs","Obunachilar qoldi, lekin xarid qilmadi."),
 B("Ularga birinchi xaridga katta chegirma beraman",[-3,10,-2],"Chegirma","Bir marta xarid qilishdi va yana keyingi chegirmani kutishdi.")],
"Oqibat: oldingi qadamingiz natija berdi va jamoa ish hajmidan charchay boshladi. Bir xodim ketish haqida gapirmoqda.":[
 M("Hammaga bir martalik bonus beraman",[-3,0,3],"Bonus","Bir oyga yetdi, keyin charchoq qaytdi."),
 G("Eng kam foyda beradigan xizmatni vaqtincha to‘xtatib, jamoa yukini kamaytiraman",[-2,-5,6],"Yukni kamaytirish","Biroz daromad kamaydi, lekin jamoa tiklandi va hech kim ketmadi."),
 B("Ketmoqchi bo‘lgan xodimga alohida oylik oshirish taklif qilaman",[-2,0,-4],"Tanlab mukofot","U qoldi, lekin boshqalar ham ketaman deb oylik so‘ray boshladi.")],
"Oqibat: oldingi qadamingizdan keyin narxingizni qimmat deb hisoblovchi yangi segment keldi. Ular sizdan arzonroq versiya so‘ramoqda.":[
 B("Ular uchun hamma narxlarni 15% tushiraman",[-5,8,-2],"Narx tushirish","Yangilar qoldi, lekin eski mijozlar ham arzonga o‘tdi."),
 M("Arzon versiya chiqaraman, lekin unda asosiy mahsulotning hamma afzalliklari bor",[-3,10,0],"Kannibalizatsiya","Eski mijozlar ham arzon versiyaga o‘tib ketdi."),
 G("Ularga “bu biz uchun emas” deb muloyimlik bilan yo‘l ko‘rsataman va narxni saqlayman",[2,-4,3],"Pozitsiyani saqlash","Yangi segment ketdi, lekin brendingiz narxi va qadri saqlanib qoldi.")],
"Oqibat: oldingi qadamingiz natijasida mahalliy televideniye siz haqingizda reportaj olmoqchi. Lekin efirdan keyin kutilmagan oqimga tayyor emassiz.":[
 G("Reportajni 3 haftaga kechiktirishni so‘rayman va shu vaqtda tayyorgarlik ko‘raman",[-1,4,3],"Tayyorgarlik","Telekanal biroz norozi bo‘ldi, lekin efirdan keyin hammaga xizmat ko‘rsata oldingiz."),
 B("Hozir roziman: bunday imkoniyat ikkinchi marta kelmaydi",[3,10,-8],"Tayyorgarliksiz o‘sish","Oqim keldi, lekin navbat va xatolar ko‘pchilikni hafsalasini pir qildi."),
 M("Rad etaman, hozircha bunga vaqtim yo‘q",[0,0,0],"Imkoniyatni boy berish","Xavf yo‘q, lekin imkoniyat ham ketdi.")],
"Oqibat: oldingi qadamingizdan keyin tanilganlik oshdi va endi boshqa shahardagi odamlar franshiza so‘rab yozmoqda.":[
 M("Hammasini rad etaman, avval o‘z biznesimni mustahkamlayman",[0,0,1],"Ehtiyotkorlik","Xavf yo‘q, lekin boshqa shaharlarda nusxachilar paydo bo‘ldi."),
 B("Eng ko‘p pul taklif qilgan uchta odamga darhol franshiza sotaman",[8,4,-10],"Tez masshtablash","Pul keldi, lekin nazoratsiz filiallar brendingiz nomini buzdi."),
 G("Franshiza bermay, bitta shaharda o‘zim filial ochib, tizimni sinab ko‘raman",[-4,4,3],"Sinov filiali","Sekin va qimmat bo‘ldi, lekin keyingi qadam uchun aniq tizimga ega bo‘ldingiz.")],
"Oqibat: oldingi qaroringizdan keyin mijozlar ko‘paydi, lekin endi doimiy mijozlar “oldingidek e'tibor yo‘q” deb shikoyat qilmoqda.":[
 B("Doimiy mijozlarga 20% chegirma beraman, ular shunda qoladi",[-4,2,-2],"Chegirma","Ular chegirmani oldi, lekin e'tiborsizlik his qilinishda davom etdi."),
 G("Yangi mijoz olishni bir oyga to‘xtatib, butun e'tiborni doimiylarga qarataman",[-2,-4,8],"Sodiqlarni birinchi o‘ringa qo‘yish","O‘sish sekinlashdi, lekin doimiylar yana o‘zini qadrli his qildi."),
 M("Doimiy mijozlar uchun alohida telefon raqami ochaman",[-1,2,3],"Alohida kanal","Biroz yordam berdi, lekin xizmat baribir bir xil odamlar tomonidan."),
 ],
"Oqibat: oldingi qadamingiz soliq va hujjat hajmini oshirdi. Siz endi oddiy hisob-kitobni boshqara olmayapsiz.":[
 G("Oyiga daromadning bir qismini to‘lab, tashqi buxgalter yollayman",[-3,0,4],"Tashqi buxgalter","Xarajat oshdi, lekin vaqtingiz va jarimadan xavfsizligingiz qaytdi."),
 B("Hisob-kitobni chorak oxiriga qoldiraman, unda birdaniga hal qilaman",[2,0,-8],"Kechiktirish","Chorak oxirida xatolar va jarimalar to‘plandi."),
 M("Kechalari o‘zim o‘tirib, hammasini hisoblayman",[1,-3,0],"O‘zim qilaman","Pul tejaldi, lekin charchoqdan kunduzgi ish sustlashdi.")],
"Oqibat: oldingi narx qaroringizdan keyin mijozlar sizni “arzon joy” deb bila boshladi. Endi sifatli mahsulot chiqarsangiz ham ular qimmat deb qabul qilmayapti.":[
 M("Hamma narxlarni bir vaqtda 20% oshiraman",[4,-10,-2],"Keskin oshirish","Foyda oshdi, lekin ko‘p mijoz bir vaqtda ketdi."),
 G("Arzon joy bo‘lib qolishni qabul qilaman va xarajatni shunga moslayman",[3,2,0],"Pozitsiyani qabul qilish","Premium orzusidan voz kechdingiz, lekin biznes barqaror foyda bera boshladi."),
 B("Sifatli mahsulotni arzon narxda sotaman: odamlar sifatni ko‘rib qadrlaydi",[-5,6,2],"Qiymatni kamsitish","Mijozlar xursand, lekin har sotuvdan zarar ko‘rdingiz.")],
"Oqibat: narx qaroringizdan keyin hamkor do‘konlar norozi bo‘lib, ular ham narxni tushirishni yoki ulgurji narxni pasaytirishni talab qilmoqda.":[
 B("Ulgurji narxni pasaytiraman, hamkorlar muhim",[-5,0,2],"Yon berish","Hamkorlar qoldi, lekin foydangiz yo‘qoldi."),
 G("Chakana narxni qaytaraman va hamkorlardan uzr so‘rayman",[2,-4,4],"Kanal tinchligi","Mijozlarning bir qismi norozi bo‘ldi, lekin hamkorlar bilan munosabat tiklandi."),
 M("Narxni saqlab, norozi hamkorlar bilan ishlashni to‘xtataman",[0,-8,-2],"Kanaldan voz kechish","O‘z narxingiz qoldi, lekin sotuv nuqtalari kamaydi.")],
"Oqibat: reklamaga ko‘p pul sarflaganingizdan keyin kassada pul qolmadi va yetkazib beruvchiga to‘lov kechikmoqda.":[
 M("Qisqa muddatli qarz olib, yetkazib beruvchiga to‘layman",[3,0,0],"Qarz","Muammo kechiktirildi, foiz esa qo‘shildi."),
 G("Yetkazib beruvchiga o‘zim borib, holatni aytaman va to‘lovni bo‘lib berishni so‘rayman",[2,0,2],"Ochiq muzokara","U norozi bo‘ldi, lekin rozi bo‘ldi va munosabat buzilmadi."),
 B("Yetkazib beruvchiga “to‘lov yo‘lda” deb aytib, vaqt yutaman",[3,0,-10],"Vaqt yutish","Bir hafta yutdingiz, keyin u yetkazishni to‘xtatdi.")],
"Oqibat: reklama orqali kelgan mijozlar faqat aksiya uchun keldi va keyin qaytmadi. Jamoa “reklama ishlamaydi” demoqda.":[
 G("Reklamani davom ettiraman, lekin aksiyasiz, to‘liq narxdagi taklif bilan",[-2,-4,2],"Aksiyasiz reklama","Kelganlar kamaydi, lekin kelganlar qaytib keladigan mijozlar edi."),
 M("Jamoa haq: reklamani butunlay to‘xtataman",[2,-6,0],"Xulosa xatosi","Pul tejaldi, lekin yangi mijoz oqimi ham to‘xtadi."),
 B("Aksiyani kattalashtiraman: qancha ko‘p kelsa, shuncha ko‘pi qoladi",[-5,10,-4],"Chegirma tuzog‘i","Ko‘proq odam keldi va ko‘proq odam ketdi.")],
"Oqibat: ishonch pasayganidan keyin hatto doimiy mijozlar ham har bir narxni va va'dangizni qayta tekshira boshladi.":[
 B("Katta chegirma bilan mijozlarning mehrini qaytaraman",[-5,4,-2],"Chegirma","Chegirma olindi, lekin shubha qoldi."),
 M("Yangi va'dalar beraman: tezroq, arzonroq, yaxshiroq",[0,2,-4],"Yangi va'dalar","Yangi va'dalar eski shubhani kuchaytirdi."),
 G("Bir oy hech narsa va'da qilmay, faqat oddiy ishni xatosiz bajaraman",[0,0,8],"Jim isbot","Bir oy sezilmadi, lekin keyin mijozlar o‘zlari farqni aytdi.")],
"Oqibat: ishonch tushganidan keyin xodimlaringiz ham mijozlar oldida noqulay ahvolga tushmoqda va ulardan biri ketishni o‘ylayapti.":[
 G("Mijozlar shikoyatiga xodimlar emas, faqat o‘zim javob beraman",[0,0,6],"Zarbani o‘ziga olish","Vaqtingiz ketdi, lekin jamoa himoyalangan his qildi va qoldi."),
 B("Xodimlarga mijozlar bilan bu mavzuda gaplashmaslikni buyuraman",[0,-4,-6],"Jim bo‘lish","Mijozlar javobsiz qoldi va xodimlar o‘zini yanada noqulay his qildi."),
 M("Xodimlarga bonus berib, sabr qilishni so‘rayman",[-3,0,2],"Bonus","Pul yordam berdi, lekin noqulaylik qoldi.")],
"Oqibat: tanlov ko‘paygani sababli ombor va xodimlarning ishi chalkashdi, buyurtmalarda xatolar ko‘paydi.":[
 M("Ombor uchun yana bir xodim yollayman",[-3,0,3],"Xodim qo‘shish","Xatolar kamaydi, lekin xarajat oshdi."),
 G("Eng kam sotiladigan pozitsiyalarni olib tashlayman, garchi ba'zi mijozlar ularni so‘rasa ham",[1,-4,4],"Pareto tamoyili","Ba'zi mijozlar norozi bo‘ldi, lekin xatolar keskin kamaydi."),
 B("Ombor uchun qimmat hisob dasturi sotib olaman",[-5,0,2],"Texnologiya","Dastur yaxshi, lekin chalkashlik sababi tovar ko‘pligida edi.")],
"Oqibat: mijozlar murakkab taklifni tushunmay, sotuvchilarga ko‘p savol bermoqda va xarid qilmay ketmoqda.":[
 B("Taklifga batafsilroq tushuntirish va jadval qo‘shaman",[-1,-2,0],"Kognitiv yuk","Ma'lumot ko‘paydi, xarid emas."),
 G("Qo‘shimcha variantlarni butunlay olib tashlayman: endi faqat bitta paket bor",[1,4,0],"Soddalashtirish","Tanlovni xohlaganlar ketdi, lekin qolganlar tez qaror qildi."),
 M("Sotuvchilarni yaxshiroq tushuntirishga o‘rgataman",[-2,3,2],"Sotuvni o‘qitish","Biroz yaxshilandi, lekin taklif baribir murakkab.")],
"Oqibat: xarajatlarni qisqartirganingizdan keyin mijozlar xizmat sekinlashganini va sifat tushganini sezmoqda.":[
 G("Qisqartirilgan xarajatlarni qaytaraman va bu pulni narxni oshirish orqali topaman",[0,-4,6],"Sifatga to‘lash","Ba'zi mijozlar qimmatlikdan ketdi, lekin qolganlar sifat qaytganini sezdi."),
 M("Sifat tushganini qoplash uchun narxni biroz tushiraman",[-3,3,-2],"Narx bilan qoplash","Arzonlik sifatni qoplamadi."),
 B("Mijozlarga “vaqtincha” deb tushuntirib, tejashni davom ettiraman",[3,-8,-6],"Vaqtinchalik va'da","Vaqtinchalik doimiyga aylandi va mijozlar ketdi.")],
"Oqibat: tejash uchun bitta odamga ko‘p vazifa yuklagansiz, u xato qilib, katta buyurtmani buzdi.":[
 M("Xodimni ishdan bo‘shatib, o‘rniga yangisini olaman",[0,0,-2],"Aybdorni topish","Aybdor ketdi, lekin yuk o‘zgarmadi va yangisi ham xato qila boshladi."),
 G("Zararni o‘zim qoplayman va xodimning vazifalarini yarmiga qisqartiraman",[-5,2,6],"Tizimni tuzatish","Qimmatga tushdi, lekin xato takrorlanmadi."),
 B("Mijozga xato qisman uning ko‘rsatmalarida bo‘lganini tushuntiraman",[2,-6,-10],"Mas'uliyatdan qochish","Pul tejaldi, lekin katta mijoz va uning tanishlari yo‘qoldi.")],
"Oqibat: mijoz tajribasiga e'tibor bermaganingiz sababli bir mijoz yozgan uzun salbiy sharh qidiruvda birinchi chiqmoqda.":[
 B("Platformaga sharh qoidalarga zid deb shikoyat qilaman",[0,0,-6],"Shikoyat","Sharh qoldi, mijoz esa bu haqda yana yozdi."),
 M("Ko‘proq ijobiy sharh yig‘ib, uni pastga tushiraman",[0,3,2],"Obro‘ni boshqarish","Sharh pastga tushdi, lekin topgan odamlar baribir o‘qidi."),
 G("Sharh ostiga xatoni tan olib, nimani o‘zgartirganimni yozaman, sharhni o‘chirishni so‘ramayman",[0,2,8],"Ochiq javob","Sharh birinchi o‘rinda qoldi, lekin javobingiz uni o‘qiganlarni ishontirdi.")],
"Oqibat: mijozlar xizmatdan keyin sizni eslamay qoldi va qayta xarid deyarli yo‘q.":[
 M("Sodiqlik kartasini kiritaman",[-1,4,1],"Sodiqlik kartasi","Ba'zilar foydalandi, ko‘pchilik kartani unutdi."),
 B("Har hafta hamma mijozlarga aksiyalar haqida SMS yuboraman",[-1,3,-4],"Spam","Ko‘pchilik raqamingizni blokladi."),
 G("Xizmat oxirida kutilmagan kichik sovg‘a beraman, garchi bu har xizmatni qimmatlashtirsa ham",[-2,6,4],"Cho‘qqi va yakun qoidasi","Har xizmat qimmatlashdi, lekin mijozlar sizni yaxshi xotira bilan eslab, qaytib keldi.")],
"Oqibat: siz kutib turgan paytda raqib aynan shu muammoni hal qilib, buni reklamasiga qo‘ydi.":[
 B("Raqibning reklamasiga javoban “biz buni oldinroq qilganmiz” degan reklama beraman",[-3,0,-6],"Bahs","Hech kim ishonmadi va raqib yana bir marta tilga olindi."),
 G("Raqibning yechimini ochiqchasiga nusxalayman: mijozlar uchun kim birinchi ekani muhim emas",[-1,4,0],"Tez ergashish","Raqib birinchi bo‘lib qoldi, lekin mijozlaringiz ketmadi."),
 M("Raqibdan ham yaxshiroq yechimni ishlab chiqish uchun vaqt ajrataman",[-3,-6,2],"Mukammallik","Yechim yaxshi chiqdi, lekin kechikdi va mijozlar ketdi.")],
"Oqibat: hal qilinmagan muammo kattalashib, endi jamoa va mijozlar ikkalasiga ham ta'sir qilmoqda.":[
 G("Bir haftaga yangi buyurtma qabul qilishni to‘xtatib, muammoni hal qilaman",[-4,-6,8],"To‘xtab tuzatish","Bir hafta daromad yo‘q edi, lekin muammo ildizidan hal bo‘ldi."),
 M("Vaqtincha yamoq qo‘yaman va ishni davom ettiraman",[1,0,-2],"Tez yechim","Bir oy ishladi, keyin yamoq ham yorildi."),
 B("Jamoaga muammoni hal qilishni topshiraman, o‘zim mijozlar bilan shug‘ullanaman",[0,0,-4],"Topshirish","Jamoaning vakolati yetmadi va muammo yana cho‘zildi.")],
"Oqibat: oldingi qadamingizdan keyin ijtimoiy tarmoqda siz haqingizda ko‘p gapirishyapti, lekin izohlarda ba'zi odamlar narxingizni tanqid qilmoqda.":[
 M("Izohlarda arzonroq variantni ham taklif qilaman",[-1,4,0],"Arzon variant","Tanqidchilar arzonini oldi, lekin asosiy mahsulot obro‘si biroz tushdi."),
 B("Narx haqidagi izohlarni yashiraman",[0,0,-6],"Yashirish","Odamlar yashirilganini sezib, yanada ko‘p yozdi."),
 G("Narxni o‘zgartirmayman va izohlarga javob bermayman: narx tanqidi qimmat brend uchun normal",[1,-2,2],"Pozitsiyani saqlash","Ba'zilar ketdi, lekin narxingiz qadri tushmadi.")],
"Oqibat: o‘sish bilan birga mijozlar “oldingidek emas” deb sifat haqida gapira boshladi.":[
 B("Sifatni keyinroq tuzataman, hozir o‘sishni to‘xtatib bo‘lmaydi",[4,4,-10],"O‘sish ustuvorligi","O‘sish davom etdi, lekin sifat haqidagi gaplar tarqaldi."),
 G("Yangi mijozlarni olishni sekinlashtirib, sifat qaytguncha kutaman",[-3,-6,8],"Sifat ustuvorligi","O‘sish to‘xtadi, lekin brend obro‘si saqlanib qoldi."),
 M("Sifat nazoratchisi yollayman",[-3,0,4],"Nazorat","Sifat biroz yaxshilandi, lekin bitta odam hamma joyni ko‘ra olmaydi.")],
"Oqibat: muvaffaqiyatingizni ko‘rgan investor ulush evaziga katta pul taklif qilmoqda.":[
 M("Rad etaman, biznes faqat meniki bo‘lib qolishi kerak",[0,0,0],"Mustaqillik","Erkinlik saqlandi, lekin o‘sish sekin."),
 G("Pul o‘rniga undan tajriba va aloqalar so‘rab, kichikroq ulush beraman",[3,4,2],"Aqlli pul","Kamroq pul oldingiz, lekin uning aloqalari yangi bozorlarni ochdi."),
 B("Eng ko‘p pul olish uchun katta ulushga roziman",[10,2,-6],"Nazoratni yo‘qotish","Pul ko‘p keldi, lekin endi qarorlarni investor qila boshladi.")],
"Ogohlantirish: kassada pul deyarli qolmadi. Keyingi oy ijara va maoshni to‘lash xavf ostida.":[
 B("Qimmat foizli tez kredit olaman",[8,0,-4],"Qimmat kredit","Bugungi muammo kechiktirildi, lekin ertangisi kattalashdi."),
 G("O‘zim maosh olmayman va xodimlarga holatni ochiq aytaman",[4,0,2],"Ochiqlik","Og‘ir bo‘ldi, lekin jamoa tushunib, birga o‘tdi."),
 M("Doimiy mijozlarga oldindan to‘lovli abonement sotaman",[6,0,-2],"Oldindan to‘lov","Pul keldi, lekin keyingi oylar daromadi oldindan ishlatilib bo‘ldi.")],
"Ogohlantirish: brendingizga ishonch juda past. Yangi mijozlar sizni tanlashdan qo‘rqmoqda.":[
 M("Taniqli blogerdan maqtov videosi buyurtma qilaman",[-5,6,2],"Pullik maqtov","Biroz yordam berdi, lekin pullik maqtov ekanini ko‘pchilik sezdi."),
 G("Natija bo‘lmasa pulni qaytarish kafolatini e'lon qilaman",[-4,8,8],"Xavfni o‘ziga olish","Ba'zilar pulini qaytarib oldi, lekin yangi mijozlar qo‘rqmay kela boshladi."),
 B("Narxni keskin tushiraman: arzon bo‘lsa, xavf qilib ko‘rishadi",[-5,8,-4],"Arzonlik","Kelishdi, lekin arzonlik “sifatsiz” degan gumonni kuchaytirdi.")]
};
const H=window.HARD=window.HARD||{};for(const k in D)H[h(k)]=D[k];
})();
