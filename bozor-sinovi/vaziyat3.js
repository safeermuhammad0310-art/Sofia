/* YANGI VAZIYATLAR, 3-to'plam (ovqat, onlayn, chakana, go'zallik, ta'lim). Har birida 4 ta javob bor, ekranga 3 tasi chiqadi:
   qayta o'ynaganda javoblar to'plami boshqacha bo'ladi (index.html dagi pickOpts). */
(function(){const V=window.VZ=window.VZ||{};const g=(t,f,k,w,a)=>[t,f,'good',k,w,a],m=(t,f,k,w,a)=>[t,f,'mid',k,w,a],b=(t,f,k,w,a)=>[t,f,'bad',k,w,a];
const A=(n,s,...o)=>(V[n]=V[n]||[]).push({s,rot:1,o:o.map(x=>x[5]?x:x.slice(0,5))});
/* ---------- OVQATLANISH ---------- */
A("Kofexona","Barista stakanlarga mijoz ismini yozadi va ko‘pincha xato yozadi. Bir qiz “Gulnora” o‘rniga “Gul Nora aka” yozilgan stakanni storisga qo‘ydi, 40 ming kishi kuldi.",
 g("Hafta davomida eng kulgili xato ism uchun bepul kofe beraman",[1,16,8],"Xatoni o‘yinga aylantirish","Odamlar o‘zi stakanini suratga olib, nomingizni belgilay boshladi. Reklama tekin chiqdi."),
 b("Ism yozishni to‘xtataman: bugun kulishdi, ertaga kimdir xafa bo‘lib, shikoyat yozadi",[0,-7,-5],"Jonli odatni o‘ldirish","Xato bilan birga iliqlik ham ketdi: stakan yana oddiy stakan bo‘lib qoldi."),
 m("Baristaga ismni qayta so‘rab yozishni o‘rgataman: mijoz ismi eng muhim narsa",[0,2,4],"Aniqlik","Xatolar yo‘qoldi, lekin tarqalayotgan to‘lqin ham o‘zi bilan so‘ndi."),
 b("Storis egasiga uzr so‘rab, o‘chirishini iltimos qilaman, janjal kattalashmasin",[0,-5,-7],"Hazilni jiddiy qabul qilish","U yozishmani ham storisga qo‘ydi. Endi hazil sizning ustingizdan bo‘ldi."));
A("Restoran","Ofitsiant hisob bilan birga bitta yalpizli konfet beradi. Yangi menejer “ikkita bersak, choychaqa oshadi” deb taklif qildi. Oyiga 300 ming so‘m xarajat.",
 g("Bitta beradi, ketayotib qaytib keladi va “sizlarga yana bittadan” deydi",[2,6,11],"Kutilmagan sovg‘a","Konfet o‘sha-o‘sha, lekin ikkinchisi shaxsan ularga berilgandek tuyuldi."),
 m("Hisob yoniga birdan ikkita konfet qo‘yamiz",[0,3,3],"O‘zaro yaxshilik","Yoqimli bo‘ldi, lekin bir haftada hamma buni odatiy narsa deb qabul qildi."),
 b("Konfetni bekor qilaman: ovqat mazali bo‘lsa, mayda-chuyda bilan mijoz olinmaydi",[1,-3,-8],"Yakunni e'tiborsiz qoldirish","Odam ovqatni emas, oxirgi daqiqani eslab qoldi. Oxirida esa faqat hisob bor edi."),
 b("Konfet o‘rniga hisobga 10% xizmat haqini qo‘shib qo‘yaman, menyuda yozmayman",[5,-8,-13],"Yashirin to‘lov","Hisobni o‘qiydigan mijozlar ko‘p ekan. Sharhlarda “tekshirib to‘lang” degan maslahat paydo bo‘ldi."));
A("Somsaxona","Bir ayol har kuni 30 ta somsa oladi. Bilsangiz, u ofislarda sizning somsangizni 12 000 dan qayta sotarkan. Sizda 8 000.",
 g("Uni rasmiy tarqatuvchi qilaman: 7 000 dan beraman, qutiga nomimni yozdiradi",[4,15,6],"Yashirin talabni kanalga aylantirish","U ofislarni allaqachon bilardi. Endi har quti sizning reklamangiz."),
 b("Ko‘p sotmay qo‘yaman: mening mehnatimdan boshqa odam pul ishlamasin",[-2,-12,-3],"Hasad narxi","Kuniga 30 ta sotuv yo‘qoldi, u esa ertasiga qo‘shni somsaxonadan ola boshladi."),
 m("Ofislarga o‘zim yetkaza boshlayman, uni aylanib o‘taman",[-3,9,-2],"Vositachisiz sotish","Ishladi, lekin yetkazib berish kutilgandan qimmat chiqdi, ayol esa raqibni olib keldi."),
 b("Unga alohida narx: donasi 10 000, baribir foydasi qoladi",[2,-9,-5],"Yaxshi mijozni jazolash","Eng ko‘p oladigan odam eng qimmat to‘laydigan bo‘ldi. Uch kunda ketdi."));
A("Pitsa va fastfud","Oshpaz kuygan pitsani bolalarga tekin berib yubordi. Endi har kuni soat 17 da eshik oldida 15 ta bola kutib turadi.",
 g("Soat 17 ni “kuygan pitsa soati” qilaman: ortgan bo‘laklar 3 000 so‘mdan",[3,14,8],"Odatni marosimga aylantirish","Bolalar o‘zi keldi, ortidan ota-onasi. Isrof ham pulga aylandi."),
 b("Bolalarni haydayman, eshik oldida to‘planish mijozlarni cho‘chitadi",[0,-9,-12],"Mahallani yo‘qotish","Bolalar uyda aytib berdi. Ota-onalar esa pitsani sizdan olardi."),
 m("Tekin berishni davom ettiraman",[-3,5,7],"Saxiylik","Mahalla sevib qoldi, lekin bir oyda bolalar 60 taga yetdi."),
 b("Oshpazni jarimaga tortib, ortganini axlatga tashlataman",[0,-4,-11],"Qoida uchun qoida","Tashlanayotgan pitsa suratga tushdi. Izohlarda siz emas, oshpaz qahramon bo‘ldi."));
A("Osh markazi","Bir turist oshni tatib, videoga “O‘zbekistondagi eng zo‘r osh” dedi: 3 mln ko‘rish. Endi yarmi turist, doimiylar esa joy topolmayapti.",
 g("Turistlarga 11:30 da alohida “qozon ochilishi” tomoshasini 90 000 dan qilaman",[7,12,8],"Oqimni vaqt bilan ajratish","Turist tomosha uchun to‘ladi, doimiylar soat 12:30 da joyini topdi."),
 b("Hamma uchun narxni 40% oshiraman: talab bor paytda ishlab olish kerak",[8,-14,-12],"Bir mavsumlik ochko‘zlik","Turistlar keyingi videoga ketdi, doimiylar esa qaytmadi."),
 m("Kim birinchi kelsa, o‘sha o‘tiradi, hech kimga imtiyoz yo‘q, shunda hech kim xafa bo‘lmaydi",[3,2,-5],"Tabiiy navbat","Adolatli edi, lekin har kuni keladigan odamlar har kuni yutqazdi."),
 m("Doimiylar uchun 5 ta stolni band qilib qo‘yaman, ular har kuni keladi",[-1,3,9],"Sodiqlikni himoya qilish","Doimiylar qoldi, lekin bo‘sh turgan stolni ko‘rgan turistlar xafa bo‘ldi."));
A("To‘yxona","Raqib to‘yxona bepul dron va tutun beradi. Kelinlar sizdan ham so‘rayapti. Dron bir oqshomga 1,2 mln, siz esa to‘ydan 9 mln foyda ko‘rasiz.",
 g("Tekin bermayman, uchta sovg‘adan bittasini tanlaysiz deyman: dron, tutun yoki kechki osh",[3,9,9],"Tanlash huquqi","Kelin raqibni emas, uchta variantni solishtira boshladi va o‘zi tanlaganini yaxshi ko‘rdi."),
 b("Dronni ham, tutunni ham, salyutni ham tekin qilaman, raqibdan oshib tushaman, bu mavsumda",[-8,10,-1],"Bepullar poygasi","Raqib ertasiga limuzin qo‘shdi. Poygada faqat dronchi boyidi."),
 m("Dronni tannarxida taklif qilaman: halol yo‘l, na foyda, na zarar, kelin esa xohlaganini oladi",[0,3,3],"Tannarxda xizmat","Halol edi, lekin “u yerda tekin-ku” degan gapni to‘xtatmadi."),
 g("Kelinga ikkala to‘yxonaning zali va ovqatini solishtiradigan ro‘yxat beraman",[2,7,11],"Taqqoslash mezonini belgilash","Ro‘yxatda ovoz, konditsioner va porsiya bor edi. Dron o‘ninchi qatorda qoldi."));
A("Nonvoyxona","Ertalab 6 da non hidi butun ko‘chaga yoyiladi va shu soatda savdo eng yaxshi. Kunduzi hid yo‘q, savdo ham uch barobar past.",
 g("Kunduzgi nonni bo‘lib, har soatda kichik partiya yopaman",[3,14,7],"Hid marketingi","Har soatda ko‘chaga reklama chiqdi: tekin va yolg‘onsiz."),
 b("Ko‘chaga non hidli sun'iy purkagich qo‘yaman, tandirni yoqishdan ancha arzon",[-1,6,-12],"Soxta signal","Ichkarida esa ertalabki sovuq non turardi. Hid va'da qilganini non bajarmadi."),
 m("Kunduzgi nonga 20% chegirma e'lon qilaman",[-1,6,-1],"Chegirma","Biroz sotildi, lekin ertalabgi mijozlar ham kunduzni kutadigan bo‘ldi."),
 m("Kunduzi pishirmayman, faqat ertalab va kechqurun ishlayman",[2,-5,1],"Ish vaqtini qisqartirish","Xarajat kamaydi, lekin tushlikka non oladiganlar boshqa eshikni topdi."));
A("Qandolat va tort sexi","Buyurtmachi tortni olib ketayotib tushirib yubordi va yig‘lab turibdi: bayram bir soatdan keyin. Ayb sizda emas.",
 g("Vitrinadagi tortni 15 daqiqada bezatib, tannarxida beraman",[-1,8,15],"Cho‘qqi daqiqa","Bayramda tort haqida emas, siz haqingizda gapirishdi. O‘sha oydayoq 6 ta buyurtma keldi."),
 b("Hamdardlik bildirib, yangisini to‘liq narxda taklif qilaman",[2,-5,-9],"Qoidaga tayanish","Haq edingiz. Lekin u bu voqeani har bayramda aytib beradi."),
 m("Butunlay tekin yangi tort beraman",[-5,5,11],"Katta saxiylik","U hayron qoldi, lekin xabar tarqagach, yana ikkita “tushgan tort” paydo bo‘ldi."),
 b("Ezilgan tortni joyida yamab beraman, bolalar baribir farqiga bormaydi",[0,-6,-10],"Yarim yordam","Suratlarda yamalgan tort va sizning qutingiz ko‘rindi."));
A("Shashlikxona","Yonidagi yangi joy vegetarian. Uning mijozlari tutuningizdan shikoyat qilyapti, siznikilar esa ularning ustidan kulyapti.",
 g("Ularga birgalikda “tinchlik dasturxoni” taklif qilaman: sizda go‘sht, ularda sabzavot",[2,14,8],"Qarama-qarshi hamkorlik","Aralash kompaniyalar endi janjalsiz bitta stolda. Ikkala joy ham yutdi."),
 b("Peshtoqqa “O‘t yeyishni xohlasangiz, narigi eshik” deb yozaman",[1,8,-10],"Masxara reklama","Bir hafta kulishdi, keyin yozuv sizning kayfiyatingiz haqida gapira boshladi."),
 m("Kuchli tutun so‘rgich o‘rnataman va ularga bu haqda xat yozaman, qo‘shnichilik muhim",[-5,2,5],"Muammoni bartaraf qilish","Shikoyat to‘xtadi, lekin tutun bilan birga mijoz chaqiradigan hid ham ketdi."),
 m("Shikoyatlarga parvo qilmayman, men birinchi ochilganman, kelishmasa, o‘zi ko‘chib ketsin, bu ko‘cha hammaga yetadi",[0,-4,-4],"Yelka qisish","Janjal kattalashmadi, lekin mahallada ikki tomon paydo bo‘ldi."));
A("Yetkazib berish oshxonasi","Mijoz ovqat bilan kelgan qo‘lyozma “Yoqimli ishtaha, Zuhra opa” xatini ofis devoriga ilib qo‘ygan. Zuhra opa kuniga 90 ta yozishga ulgurmaydi.",
 g("Xatni faqat birinchi va o‘ninchi buyurtmaga yozamiz, lekin har doim qo‘lda",[2,8,12],"Kamyob samimiyat","Xat kam bo‘ldi, lekin har biri haqiqiy. Odamlar o‘ninchisini kuta boshladi."),
 b("Zuhra opaning xatini 5 000 dona chop ettiramiz, hammaga bir xil yetsin",[-1,3,-9],"Nusxalangan samimiyat","Ikki hamkasb xatlarini yonma-yon qo‘ydi: bitta dog‘, bitta qiyshiq “Z”."),
 m("Zuhra opaga yordamchi yollayman, hammaga yozaversin, bu bizning eng kuchli tomonimiz",[-4,4,7],"Kuchni oshirish","Hamma xat oldi, lekin bir oydan keyin ular odatiy qog‘ozga aylandi."),
 b("Xatlarni to‘xtatib, vaqtni tezroq qadoqlashga sarflaymiz",[1,-6,-7],"Farqni kesib tashlash","Uch daqiqa yutdingiz va sizni boshqalardan ajratadigan yagona narsani yo‘qotdingiz."));
A("Choyxona","Mashhur aktyor choyxonangizda ikki soat o‘tirdi, hech kim tanimadi. Endi egasi sifatida surat qo‘ysangiz bo‘ladi, lekin u ruxsat bermagan.",
 g("U o‘tirgan joyga “Bu yerda sizni hech kim bezovta qilmaydi” deb yozib qo‘yaman",[1,11,13],"Tinchlikni sotish","Ism aytilmadi, lekin gap tarqaldi. Taniqli odamlar endi aynan shu joyni so‘raydi."),
 b("Kameradan kadr olib, “Bizga u ham keladi” deb joylayman",[1,14,-15],"Ruxsatsiz mashhurlik","Ko‘rishlar zo‘r bo‘ldi. Aktyor ham ko‘rdi va jamoasi ommaviy uzr talab qildi."),
 m("Unga yozib, surat uchun ruxsat so‘rayman, rozi bo‘lsa, devorga chiroyli qilib osamiz",[0,2,5],"Ruxsat so‘rash","To‘g‘ri yo‘l, lekin javob ikki oydan keyin “yo‘q” deb keldi."),
 m("Hech kimga aytmayman: mehmonning tinchligi reklamadan ustun turadi",[0,0,4],"Sir saqlash","U yana keldi. Bu haqda esa faqat siz bilasiz."));
/* ---------- ONLAYN SAVDO ---------- */
A("Ayollar kiyimi","AI yordamida modelsiz surat yasash mumkin: fotosessiya 4 mln o‘rniga 200 ming. Lekin suratda ko‘ylak burmasi haqiqiydagidan chiroyliroq chiqadi.",
 g("AI faqat fonni yasaydi, ko‘ylakni esa telefonda tirik odamda olaman",[4,9,9],"Dalil haqiqiy bo‘lsin","Xarajat tushdi, qaytarish esa oshmadi: mijoz olgan narsasini ko‘rgan edi."),
 b("Hammasini AI bilan qilaman: chiroyli surat ko‘proq bosiladi, tejalgani esa sof foyda",[5,10,-15],"Va'da va haqiqat farqi","Bosishlar oshdi, ortidan qaytarishlar ham. “Suratdagidek emas” degan so‘z sharhlarda birinchi bo‘lib qoldi."),
 m("Eski usulda qolaman, fotosessiyaga to‘layman",[-4,3,5],"Eskicha sifat","Suratlar halol, lekin raqib oyiga to‘rt marta yangilanadi, siz esa bir marta."),
 g("Suratni mijozlarga topshiraman: kiyib yuborgan suratiga 30 ming bonus",[2,10,12],"Mijoz suratlari","Turli gavdadagi 60 ta haqiqiy ayol studiyadagi bitta modeldan kuchliroq sotdi."));
A("Erkaklar kiyimi","Do‘kon nomingizni raqib Google'da reklama qilib qo‘ygan: sizni izlagan odam avval uning saytini ko‘radi.",
 g("O‘z nomim bo‘yicha arzon reklama yoqaman va “asl do‘kon” deb yozaman",[1,9,7],"Brend so‘rovini himoya qilish","O‘z nomingizdagi bosish eng arzoni ekan. U esa behuda to‘lab qoldi."),
 b("Men ham uning nomiga reklama beraman, ko‘zga ko‘z qoidasi eng tez tushunarli qoida",[-5,5,-4],"O‘zaro yoqish","Ikkalangiz ham bir-biringizning mijozingizga qimmat to‘laysiz. Google xursand."),
 m("Qidiruvdagi oddiy natija baribir meniki, tegmayman, odamlar baribir to‘g‘risini topadi",[0,-9,0],"E'tiborsizlik","Odam birinchi chiqqanini bosadi. Har beshinchisi adashib o‘shanda qoldi."),
 m("Google'ga shikoyat yozaman va javobini kutaman, qoidalar shuning uchun bor",[0,-3,2],"Rasmiy shikoyat","Javob uch haftada keldi: matnni o‘zgartirishdi, reklama esa turibdi."));
A("Bolalar kiyimi","Onalar chatida “Kimda 92 o‘lcham kombinezon bor, bizga kichik keldi” degan e'lonlar kuniga 30 ta. Ular sizning kiyimlaringizni o‘zaro sotyapti.",
 g("Kanalimda “kichik keldi” bo‘limini ochaman, sotganga yangisi uchun kupon beraman",[3,14,11],"Ikkinchi qo‘l bozorini o‘ziga olish","Eski kiyim sotilgan daqiqada yangi o‘lcham kerak bo‘lar ekan. Siz aynan o‘sha yerdasiz."),
 b("Chatda ishlatilgan kiyim zararli degan maqola tarqataman",[1,-6,-13],"Qo‘rqitish","Onalar maqola egasini tez topdi. Endi chatda faqat shu gap."),
 m("Eskisini olib, o‘rniga 10% chegirma beraman",[-2,6,4],"Almashtirish","Yaxshi fikr, lekin omboringiz ishlatilgan kiyimga to‘lib ketdi."),
 m("Aralashmayman: ular baribir pul tejaydiganlar",[0,-5,0],"Kuzatish","Ikki oydan keyin chatga raqib do‘kon homiy bo‘ldi."));
A("Kosmetika","Kremingiz tarkibi 90 000 lik krem bilan deyarli bir xil, siz esa 260 000 ga sotasiz. Kimyogar bloger tarkiblarni taqqoslab video tayyorlayapti.",
 g("Videodan oldin o‘zim aytaman: farq nimada bor va nimada yo‘qligini jadval qilaman",[1,5,14],"Zaif joyni birinchi aytish","Bloger videosida “o‘zi ochiq aytgan yagona brend” deb qoldirdi."),
 b("Blogerga hamkorlik taklif qilib, videoni chiqarmasligini so‘rayman",[-5,-4,-14],"Jim turishni sotib olish","U taklifingizni ham videoga qo‘shdi va u eng ko‘p ko‘rilgan joyi bo‘ldi."),
 m("Narxni 190 000 ga tushirib qo‘yaman, video chiqqanda arzonroq ko‘rinib turamiz",[-4,6,-3],"Shoshilinch narx","Video chiqqach, “demak bilishgan ekan” degan izohlar paydo bo‘ldi."),
 b("Advokat xatini yuboraman: taqqoslash brendimga zarar yetkazadi, buni jim qoldirib bo‘lmaydi",[-3,3,-13],"Streyzand effekti","Xat videodan ko‘proq tarqaldi. Ko‘rmaganlar ham ko‘rdi."));
A("Aksessuar va zargarlik","Bir yigit unashtiruv uzugini oldi, qiz rad etdi. U uzukni qaytarmoqchi, muddat esa 9 kun oldin tugagan.",
 g("Qabul qilaman va yozaman: “Keyingisi bizdan bo‘lsin, omad!”",[-2,5,15],"Og‘ir kundagi yaxshilik","Sakkiz oydan keyin u boshqa qiz bilan keldi. Uning do‘stlari esa undan oldin."),
 b("Qoida hammaga bir xil: 9 kun o‘tgan, qabul qilmayman",[1,-5,-11],"Yuraksiz qoida","Qoida to‘g‘ri. Lekin bu voqea aytib beriladigan voqea edi."),
 m("Puli o‘rniga do‘kon balansiga yozib beraman, pul do‘konda qoladi, u esa keyin boshqa narsa oladi",[1,1,3],"Balans","Adolatli yechim, lekin hozir unga zargarlik do‘koni balansi kerak emas edi."),
 b("Voqeani ismsiz qilib storisga yozaman, odamlar bunday hikoyalarni yaxshi ko‘radi",[0,10,-14],"Birovning dardidan kontent","U o‘zini tanidi. Do‘stlari ham tanidi."));
A("Uy tekstili","Mijoz choyshabni 100 kun ishlatib ko‘rib, yoqmasa qaytarsin degan fikr bor. Jamoa “hamma qaytaradi” deb qo‘rqyapti. Hozirgi muddat 10 kun.",
 g("100 kun qilaman: uzoq muddatda odam narsaga o‘rganib, qaytarishni unutadi",[4,13,12],"Egalik effekti","Qaytarish 7% dan 4% ga tushdi. Shoshiltirilmagan odam o‘zinikini qaytarmaydi."),
 b("10 kunni qoldirib, shartini mayda harfda yozaman, savol berishmasin",[2,-6,-13],"Mayda harf","Mayda harfni bittasi topdi va lupa bilan suratga olib joyladi."),
 m("30 kun qilaman, ehtiyot yo‘l, na mijoz xafa bo‘ladi, na ombor qaytgan tovarga to‘lib ketadi",[1,5,4],"Yarim qadam","Yaxshi, lekin 30 kunni hamma beradi. Hech kim gapirmadi."),
 b("Qaytarishni butunlay bekor qilib, narxni 10% tushiraman",[1,-9,-9],"Xavfni mijozga yuklash","Mato ushlab ko‘rilmaydigan do‘konda arzonlik shubhani faqat oshirdi."));
A("Sport ozuqasi","Mijoz 3 oy proteiningizni ichib, natija ko‘rmabdi. Yozishmadan bildingiz: haftada bir marta mashq qilar ekan.",
 g("Bankaga “haftada 3 mashqsiz bu oddiy kakao” deb yozib, mashq jadvali qo‘shaman",[2,9,13],"Halol ogohlantirish","Hazil aralash rost gap suratga tushdi. Jadvalni bajarganlar ikkinchi bankani oldi."),
 b("Unga kuchliroq va qimmatroq to‘plamni tavsiya qilaman",[4,-3,-12],"Keraksiz qimmat taklif","Yana natija bo‘lmadi. Endi u proteinga emas, sizga ishonmaydi."),
 m("Ko‘proq mashq qiling deb javob yozaman",[0,-2,2],"To‘g‘ri maslahat","Rost gap edi, lekin quruq gap edi. U qaytib yozmadi."),
 m("Pulining yarmini qaytarib beraman",[-3,1,6],"Kompensatsiya","U minnatdor bo‘ldi, lekin muammosi hal bo‘lmadi va baribir ketdi."));
A("Qo‘l mehnati buyumlari","Xaridor sumkadagi kichkina notekis chokni ko‘rsatib, “brak” dedi. Siz uchun bu qo‘lda tikilganining belgisi.",
 g("Har buyumga “shu chok 14:20 da, choy ichayotganda tikilgan” kabi yorliq qo‘yaman",[3,9,13],"Nuqsonni hikoyaga aylantirish","Notekis chok endi kamchilik emas, haqiqiylik guvohnomasi bo‘ldi."),
 b("Mashina choki sotib olaman: tekis chiqadi va uch barobar tez, notekis chok esa butunlay yo‘qoladi",[-4,6,-13],"Farqni o‘ldirish","Tekis chiqdi. Endi u bozordagi sumkadan faqat narxi bilan farq qiladi."),
 m("Uzr so‘rab, tekisrog‘ini tikib beraman, u rozi bo‘lsa, boshqalarga ham maqtaydi",[-2,0,5],"Almashtirish","U rozi bo‘ldi, siz esa har buyumda xatodan qo‘rqadigan bo‘ldingiz."),
 b("Qo‘l mehnatini tushunmagan odamga sotmayman, pulini qaytarib, bloklayman",[-1,-5,-10],"Mijozni kamsitish","Yozishma suratga olindi. Tushunadiganlar ham o‘ylanib qoldi."));
A("Uzum Market sotuvchisi","Platforma “Katta sale”ga chaqirdi: 40% chegirma shart. Sizning foydangiz 35%. Qatnashmasangiz, kartochka pastga tushadi.",
 g("Faqat 50 dona eng sekin tovarni qo‘yaman, asosiysiga tegmayman",[2,12,3],"Cheklangan qurbon","50 dona zarar bilan ketdi, lekin kartochkaga trafik olib keldi. Asosiysi to‘liq narxda sotildi."),
 b("Oldindan narxni 40% oshirib, keyin 40% tushiraman, hamma shunday qiladi",[4,8,-14],"Soxta chegirma","Narx tarixini ko‘rsatadigan bot bor ekan. Skrinshot sharhlarning tepasida turibdi."),
 m("Qatnashmayman: zararga ishlash mantiqsiz",[1,-8,2],"Voz kechish","Zarar bo‘lmadi, lekin kartochka uch haftagacha 4-sahifada qoldi."),
 b("Hamma tovarni qo‘yaman, aylanma oshsa, reytingda birinchi bo‘laman",[-9,22,2],"Aylanma uchun zarar","Birinchi bo‘ldingiz. Har sotuvda 5% zarar bilan."));
A("Xitoydan mahsulot keltiruvchi","Zavod yangi mini-ventilyatorni 1,8 dollardan taklif qildi. TikTokda u portlagan, lekin yuk 25 kun yuradi.",
 g("Bugun oldindan buyurtma ochaman va 30 kishi to‘lasa, keyin olaman",[4,11,7],"Talabni puli bilan tekshirish","52 kishi to‘ladi. Trend so‘nsa ham, yuk allaqachon sotilgan edi."),
 b("2 000 dona olaman, trend kutib turmaydi, kim birinchi bo‘lsa, o‘sha yutadi",[-12,8,0],"Trend ortidan quvish","25 kunda shaharga yana 9 kishi olib keldi. Narx tannarxga tushdi.",["p>69",[-7,10,0],"mid","Kassa baquvvat edi: zararga chidab, qolganini keyingi yozga saqladingiz."]),
 m("50 dona namuna olib, ko‘raman, bozor qabul qilsa, keyin ko‘proq olib kelaman",[-1,3,2],"Kichik sinov","Hammasi bir kunda ketdi, keyingi yuk kelguncha esa trend tugadi."),
 m("O‘tkazib yuboraman, trendlar uzoq turmaydi, bugun portlagani ertaga unutiladi",[0,-3,1],"Sabr","Xavf bo‘lmadi, foyda ham."));
/* ---------- CHAKANA ---------- */
A("Minimarket","Kassa yonida qariya har kuni mayda pul sanaydi, navbat asabiylashadi. Yosh kassir unga “tezroq bo‘ling” dedi.",
 g("Soat 10–11 ni “shoshilmaydigan kassa” qilaman: gaplashsa ham bo‘ladi",[0,8,15],"Sekin kassa","Qariyalar shu soatga yig‘ildi, kechki navbat esa tezlashdi. Mahalla buni o‘zi maqtadi."),
 b("O‘z-o‘ziga xizmat kassasini qo‘yaman, hamma tez bo‘ladi",[-7,3,-7],"Texnika bilan yechish","Yoshlarga yoqdi, qariyalar esa narigi do‘konga o‘tdi. Ular har kuni keladigan mijoz edi."),
 m("Kassirga ogohlantirish beraman",[0,0,5],"Ichki tartib","Qo‘pollik takrorlanmadi, navbat esa o‘z joyida."),
 b("Mayda pulni qabul qilmaymiz deb yozib qo‘yaman",[0,-10,-13],"Noqulay mijozni quvish","Bu qonunga ham zid edi. Mahalla chatida uch kun shu muhokama bo‘ldi."));
A("Uy-ro‘zg‘or texnikasi","Eng qimmat kir yuvish mashinasida “ayollar kuni” chegirmasi bor. Bir mijoz: “Nega aynan 8-martga kir mashina? Xotinim uyga kiritmaydi” dedi.",
 g("Reklamani o‘zgartiraman: “8-martda kirni siz yuvasiz. Unga gul oling, mashinani esa erta oling”",[4,14,10],"Hazil bilan qayta ramkalash","Erkaklar mashinani 1-martda o‘zi uchun oldi. Reklamani ayollar ulashdi."),
 m("8-mart aksiyasini fen va go‘zallik asboblariga ko‘chiraman, sovg‘a yoqimli bo‘lsin, ro‘zg‘orni esa keyin gaplashamiz",[2,6,3],"To‘g‘ri tovar","Mantiqan to‘g‘ri, lekin hamma do‘konda aynan shu edi."),
 b("Reklamani kuchaytiraman: ayollarga eng kerakli sovg‘a baribir ro‘zg‘or narsasi",[-4,2,-14],"Auditoriyani eshitmaslik","Post tarqaldi, lekin sevib emas. Izohlarni ayollar yozdi."),
 b("Aksiyani jimgina olib tashlayman, gap ko‘payib ketmasdan mavzuni yopganim yaxshi, boshqa payt qaytamiz",[0,-7,-2],"Chekinish","Janjal ham, savdo ham bo‘lmadi. Mavsum o‘tib ketdi."));
A("Telefon do‘koni","Bola oynangizdagi eng yangi telefonni har kuni maktabdan qaytishda tomosha qiladi. Bugun otasi bilan kirdi, otasi narxni ko‘rib oqarib ketdi.",
 g("Otaga shu bolaga yetadigan 2 mln lik modelni va nega yetishini ko‘rsataman",[2,8,14],"Obro‘ni saqlab qolish","Ota bola oldida uyalmadi. Keyingi uch telefonni ham shu oila sizdan oldi."),
 b("Muddatli to‘lov bor, oyiga atigi 1,1 mln deb taklif qilaman",[5,3,-13],"Qarzga undash","Ota rozi bo‘ldi va to‘rtinchi oyda to‘lay olmadi. Mahalla sababini sizdan ko‘rdi."),
 m("Narxni aytib, qarorni o‘zlariga qoldiraman, birovning cho‘ntagiga aralashish odobdan emas",[0,-3,0],"Betaraflik","Ular indamay chiqib ketishdi."),
 m("Bolaga chiroyli g‘ilof sovg‘a qilaman, bugun olmasa ham, bizni eslab qoladi, ertaga yana kiradi",[-1,3,7],"Kichik sovg‘a","Bola xursand bo‘ldi, lekin ota nima olishni baribir bilmadi."));
A("Mebel salon","Mijozlar salonda divanga o‘tirmaydi, faqat qo‘li bilan bosib ko‘radi. Yonida “iltimos, ehtiyot bo‘ling” degan yozuv turibdi.",
 g("Yozuv o‘rniga choy, plyonkasiz divan va “oyoqni cho‘zing” degan yostiq qo‘yaman",[3,11,10],"Tegib ko‘rish effekti","O‘n daqiqa o‘tirgan odam divanni uyida tasavvur qilib bo‘lgan edi."),
 b("Plyonka tortib qo‘yaman: 14 mln lik divan namoyishda eskirmasin",[1,-10,-6],"Tovarni mijozdan himoya qilish","Divan yangiday turibdi. Uchinchi oydan beri."),
 m("Sotuvchilarga “o‘tirib ko‘ring” deyishni o‘rgataman",[1,4,2],"So‘z bilan taklif","Ba'zilar o‘tirdi, lekin yozuv sotuvchidan balandroq gapirardi."),
 m("VR ko‘zoynak olaman, xonasini ko‘rsin",[-6,6,4],"Texnologik tajriba","Qiziq edi, lekin divanni ko‘z emas, bel tanlar ekan."));
A("Qurilish mollari do‘koni","Bir ayol yolg‘iz o‘zi hammomni ta'mir qilmoqchi. Ustalar uni ko‘rib kuldi, sotuvchi esa “eringiz kelsin” dedi.",
 g("Shanba kuni ayollar uchun “plitkani o‘zim yopishtiraman” darsini ochaman",[2,13,13],"Ko‘rinmas segment","Birinchi darsga 26 kishi keldi. Hech bir raqib ularni mijoz deb bilmagan edi."),
 b("Sotuvchini himoya qilaman: noto‘g‘ri olib ketsa, qaytarishi bizga zarar",[0,-9,-13],"Mijozni pastga urish","U boshqa do‘kondan oldi va butun ta'mirni bloglab bordi."),
 m("Undan uzr so‘rab, 15% chegirma beraman, bunday gap boshqa qaytarilmasligini aytaman",[-1,2,5],"Uzr va chegirma","U kechirdi, lekin keyingi ayolga yana “eringiz kelsin” deyishdi."),
 m("Unga bepul usta maslahatini taklif qilaman, plitkani to‘g‘ri tanlab, uyiga ishonch bilan qaytsin",[0,4,6],"Yakka yordam","Bitta mijoz mamnun. Muammo esa bitta mijozda emas edi."));
A("Gul do‘koni","Bir erkak har juma 5 ta oq gul oladi. Bu juma kelib “bugun kerak emas” dedi va jim turib qoldi.",
 g("Savol bermayman, bitta oq gulni o‘ziga beraman va choy taklif qilaman",[0,5,16],"Odamni ko‘rish","U hech narsa demadi. Bir oydan keyin o‘zi haqida gapirib berdi va yana har juma keladi."),
 b("Boshqa gul taklif qilaman: hozir lolalar 20% arzon",[1,-6,-12],"Noto‘g‘ri paytdagi taklif","U eshikka qaradi. Boshqa qaytmadi."),
 m("“Mayli, keyingi juma kutaman” deyman",[0,1,3],"Odob","Muloyim edi. Lekin keyingi juma u kelmadi."),
 b("Nima bo‘lganini so‘rayman, balki yordamim tegar",[0,-3,-5],"Ortiqcha qiziqish","Navbatdagilar ham quloq soldi. U tez chiqib ketdi."));
A("Kitob do‘koni","Ikki qavatli do‘koningizda “eng yomon sotilgan kitoblar” javoni bor. Hech kim yaqinlashmaydi, 300 ta kitob chang bosgan.",
 g("Kitoblarni qog‘ozga o‘rab, faqat birinchi jumlasini yozib sotaman",[4,13,8],"Qiziqish bo‘shlig‘i","Muqovasi ko‘rinmagan kitob sir bo‘lib qoldi. 300 ta besh haftada ketdi."),
 b("Hammasini 80% chegirma bilan savatga to‘kaman",[1,5,-6],"Qadrsizlantirish","Yarmi ketdi, lekin odamlar endi yangi kitobning ham savatga tushishini kutadi."),
 m("Kutubxonaga sovg‘a qilaman",[-2,1,8],"Xayriya","Chiroyli ish, joy ham bo‘shadi, pul esa qaytmadi."),
 g("Javonga “Buni oxirigacha o‘qigan odam yo‘q. Siz-chi?” deb yozaman",[3,11,6],"Chaqiriq","Odamlar o‘zini sinab ko‘rgisi keldi. Ikki kishi klub ham ochdi."));
A("O‘yinchoq do‘koni","Zavod so‘rayapti: trend bo‘lgan yopishqoq shar 6 000 dan. Hidi kuchli, sertifikati yo‘q, bolalar esa maktabda shuni so‘rayapti.",
 g("Olmayman, peshtoqqa “nega bizda yo‘q” deb sababini yozaman",[-1,8,16],"Rad etish ham reklama","Ota-onalar yozuvni suratga oldi. Bir oydan keyin o‘sha sharlar taqiqlandi."),
 b("Olaman, hamma sotyapti, faqat bizda bo‘lmasa, bolalar boshqa joyga ketadi",[6,12,-16],"Xavfli tovar","Uchinchi haftada bir bolaning qo‘li qizardi. Chekda sizning nomingiz bor edi."),
 m("Sertifikatlisini izlayman, topilguncha “tez orada” deb yozaman",[-1,4,6],"Kechiktirib va'da berish","Topdingiz, lekin trend o‘tib ketgan edi."),
 b("Peshtaxta ostidan, faqat so‘raganga sotaman",[4,5,-14],"Yashirin savdo","Yashirin narsa haqida eng tez gapirishadi."));
A("Dorixona","Onlayn do‘kon vitaminni sizdan 30% arzon sotyapti. Bir mijoz telefondagi narxni ko‘rsatib, “shu narxda bering” dedi.",
 g("Narxga tushmayman, u ichayotgan dorilar bilan vitamin mosligini bepul tekshiraman",[2,6,14],"Bilimni sotish","Ikkitasi bir-biriga to‘g‘ri kelmas ekan. Sayt buni aytmagan edi."),
 b("O‘sha narxda beraman, mijozni qo‘ldan chiqarmayman, bitta vitamin zarari katta emas",[-3,5,-4],"Narxni moslash","Ertasiga uning uchta qo‘shnisi ham telefon ko‘tarib keldi."),
 m("Arzoni soxta bo‘lishi mumkin deb ogohlantiraman",[1,-2,-3],"Shubha uyg‘otish","Balki to‘g‘ridir, lekin isbotsiz gap savdogarning gapiga o‘xshadi."),
 m("O‘z saytimni ochib, 30% arzon sotaman",[-7,8,2],"Yangi kanal","Sayt ishladi, lekin peshtaxtadagi mijoz ham o‘sha narxni so‘ray boshladi."));
A("Optika","Bola ko‘zoynak taqishdan uyaladi: maktabda “to‘rtko‘z” deyishadi. Onasi “arzonroq, ko‘zga tashlanmaydiganini bering” dedi.",
 g("Bolaga ramkani o‘zi yig‘adigan rangli to‘plam beraman, ismini ichiga yozamiz",[3,10,13],"O‘zi yasagan narsa qadri","U ertasiga ko‘zoynagini ko‘rsatgani bordi. Haftada uchta sinfdoshi keldi."),
 b("Eng ingichka, ko‘rinmas ramkani beraman, onasi so‘raganidek",[2,1,-5],"To‘lovchini eshitish","Bola uni sumkasidan chiqarmadi. Ona keyingi safar boshqa joyga bordi."),
 m("Linza taqishni taklif qilaman",[3,-2,-4],"Muqobil","Bolaga hali erta edi, shifokor ruxsat bermadi."),
 m("Bolaga ko‘zoynak taqqan mashhurlar suratini ko‘rsataman",[1,3,5],"Namuna","Kuldi, lekin maktabda mashhurlar emas, sinfdoshlar kutib turardi."));
/* ---------- GO'ZALLIK ---------- */
A("Ayollar go‘zallik saloni","Mijoz sochini qisqa kestirdi, ko‘zguga qarab “yoqdi” dedi. Lekin ovozi titradi. To‘lab, chiqib ketyapti.",
 g("Kechqurun yozaman: “Uch kun o‘rganing. Yoqmasa, shaklini bepul o‘zgartiramiz”",[-1,7,15],"Aytilmagan norozilik","U ikki kundan keyin keldi. Jim ketadiganlar sharh emas, xayr aytadi, siz esa ulgurdingiz."),
 b("“Yoqdi” dedi-ku, savdo yopildi, ortiqcha savol shubha uyg‘otadi",[1,-8,-9],"So‘zga ishonib, ohangni eshitmaslik","U qaytmadi. Sababini dugonasi olti oydan keyin aytdi."),
 m("Shu yerda to‘xtatib, rostini so‘rayman",[0,2,4],"To‘g‘ridan-to‘g‘ri savol","U hamma oldida “yo‘q, zo‘r” deb qaytardi."),
 m("Keyingi tashrifga 30% kupon beraman",[-1,3,1],"Kupon","Kupon sumkada qoldi. Muammo narxda emas edi."));
A("Barbershop","Uchta mijoz ustalarga siyosat haqida gapirmasligini so‘rab yozdi. Ustalar esa “gap bo‘lmasa, barbershop bo‘lmaydi” deyapti.",
 g("Kresloga ikki tomonli belgi qo‘yaman: “gaplashamiz” va “jim olamiz”",[1,11,12],"Tanlovni mijozga berish","Belgining o‘zi suhbat mavzusi bo‘ldi. Jim kelganlar ko‘paydi va ular tez-tez keladi."),
 b("Suhbatni butunlay taqiqlayman, professional joyda faqat ish bo‘ladi",[0,-9,-6],"Haddan oshgan qoida","Gaplashgani keladigan yarmi zerikdi, ikkita usta ham."),
 m("Ustalarga faqat futbol haqida gapiring deyman, bu mavzu hech kimni xafa qilmaydi",[0,2,2],"Mavzuni cheklash","Derbi kuni ma'lum bo‘ldi: futbol siyosatdan ham xavfli ekan."),
 m("Uchta odam hammaning fikri emas, o‘zgartirmayman, qolgani mamnun-ku",[0,-3,-4],"Ozchilikni sanamaslik","Yozgan uchta edi, jim ketganlari esa sanalmagan."));
A("Manikyur studiyasi","Usta charchoqdan mijoz tirnog‘ini biroz kesib yubordi, qon chiqdi. Mijoz “hechqisi yo‘q” dedi, lekin asboblarga shubha bilan qaradi.",
 g("Yaraga ishlov berib, sterilizator jurnalini va yangi ochilgan paketni ko‘rsataman",[-1,7,15],"Ko‘rinadigan xavfsizlik","U jurnalni suratga oldi. Studiyadagi eng ko‘p ulashilgan surat aynan shu bo‘ldi."),
 b("Hazil bilan o‘tkazib yuboraman, vahima qilsam, u battar qo‘rqadi",[0,-7,-13],"Shubhani sezmaslik","U uyda uch kun internetda o‘qidi. Siz esa uni ko‘rmay qoldingiz."),
 m("Bugungi xizmatni bepul qilaman, noqulaylik uchun uzr sifatida, u yana kelishini xohlayman",[-1,2,5],"Kompensatsiya","Muloyim edi, lekin savoli pul haqida emas, asbob haqida edi."),
 m("Ustani uyiga dam olishga jo‘nataman, charchagan odam xato qiladi, bugun yetarli",[-2,-2,6],"Sababni tuzatish","Usta minnatdor, mijoz esa nega ketganini tushunmadi."));
A("Kosmetolog","Mijoz AI chatbot bergan parvarish rejasini chop etib keldi: “Sizniki bundan boshqacha, qaysi biri to‘g‘ri?”",
 g("Rejani birga o‘qib, to‘g‘ri va terisiga mos emas joylarini belgilab beraman",[2,8,15],"Tahririy ekspert","AI uning terisini ko‘rmagan edi. U rejani emas, sizni saqlab qo‘ydi."),
 b("Kompyuterga ishonmang, men 12 yillik mutaxassisman deyman",[0,-6,-9],"Obro‘ bilan bosish","U chatbotga sizning javobingizni ham ko‘rsatdi."),
 m("Uning rejasi bo‘yicha qilaman, o‘zi shuni xohlayapti",[3,2,-6],"Mijoz doim haq","Ikki bandi terisiga to‘g‘ri kelmadi. U rejani emas, sizni aybladi."),
 b("O‘zim ham mijozlarga rejani AI'dan olib bera boshlayman, vaqtim tejaladi",[4,3,-13],"Bilimni almashtirish","Ikki dugona bir xil rejani solishtirdi."));
A("Fitnes zal","Kelmay qo‘ygan 80 ta a'zoga xabar yozmoqchisiz. Yozsangiz, ayrimlari abonementini eslab, bekor qilishi mumkin.",
 g("“Sizni sog‘indik” emas, 12 daqiqalik “qaytish mashqi”ni band qilish tugmasini yuboraman",[1,10,11],"Kichik birinchi qadam","31 kishi qaytdi, 6 kishi bekor qildi. O‘sha oltitasi ham rahmat dedi."),
 b("Yozmayman: uxlagan mijozni uyg‘otmang degan gap bor, pul baribir tushyapti",[3,-9,-10],"Uxlab yotgan daromad","Yil oxirida hammasi birdaniga uyg‘ondi va hech biri uzaytirmadi."),
 m("Hammaga 20% uzaytirish chegirmasini yuboraman, to‘xtab qolganlarga davom etish uchun yana bitta sabab bo‘ladi",[-2,4,0],"Chegirma","Kelmayotgan odamga yana kelmaslik uchun arzonroq narx taklif qildingiz."),
 b("“Yana 3 kg qo‘shildimi?” degan hazil bilan xabar yuboraman, e'tibor tortadi",[0,3,-15],"Uyaltirish","E'tibor tortdi. Skrinshotlar bilan."));
A("Yoga studiyasi","Bitta qatnashchi darsda horlab uxlab qoldi. Boshqalar kuldi, u uyalib, boshqa kelmayotgan edi.",
 g("“Rasman uxlash mumkin” degan juma kechki darsni ochaman, birinchi taklif unga",[3,14,10],"Kutilmagan foydalanish","Odamlarga yoga emas, 50 daqiqa tinchlik kerak ekan. Juma eng gavjum kun bo‘ldi."),
 m("Unga shaxsan yozib, qaytishini so‘rayman, uyalmasligi kerakligini aytib, birinchi qatordan joy beraman",[0,2,8],"Shaxsiy e'tibor","U qaytdi, lekin orqa qatorda va uyg‘oq."),
 b("Darsda uxlash mumkin emasligini guruhga yozib qo‘yaman, tartib bo‘lsin",[0,-8,-12],"Umumiy tanbeh","Hamma kim haqida ekanini tushundi. Yana to‘rt kishi kelmay qo‘ydi."),
 m("Darsni jonliroq qilaman, hech kim uxlamasin, sur'at oshsa, natija ham ko‘proq seziladi",[0,3,-1],"Sur'atni oshirish","Uyqu yo‘qoldi, tinchlanishga kelganlar ham."));
A("Massaj saloni","Yangi massaj kreslosi kompaniyasi hamkorlik taklif qildi: 5 ta kreslo savdo markazida, seansi 20 000. Ustalar “ishimizni oladi” deb qo‘rqyapti.",
 g("Kreslolarni qo‘yaman, chekida esa “bo‘yindagi tugunni kreslo topolmaydi, usta topadi” deb yozaman",[4,14,6],"Arzon namuna","Kreslo raqib emas, namuna bo‘ldi: har o‘n ikkinchisi ustaga keldi."),
 b("Kreslolar foydaliroq, ikkita ustani qisqartiraman",[6,-10,-11],"Asosni sotib yuborish","Kresloni har kim qo‘yadi. Bir oyda yonida yana uchtasi paydo bo‘ldi."),
 m("Rad etaman, bizniki tirik qo‘l",[0,-3,5],"Sofliqni saqlash","Ustalar xursand. Kreslolarni esa raqib oldi."),
 m("Kreslolarni salonning o‘ziga qo‘yaman",[-3,4,-2],"Ichki raqobat","Navbat kutganlar o‘tirdi va ayrimlari shu bilan kifoyalanib ketdi."));
A("Sauna va hammom","Muhim mehmon butun saunani yopiq qilib so‘radi va uch barobar to‘laydi. O‘sha oqshom 12 ta oddiy mijoz bron qilgan.",
 g("Rad etaman, unga boshqa kunni yopiq oqshom qilib taklif qilaman",[3,6,13],"Berilgan so‘z","U boshqa kunga rozi bo‘ldi. O‘n ikkita mijoz esa bu haqda bilib qoldi."),
 b("12 kishiga “isitish buzildi” deb, boshqa kunga ko‘chiraman, puli to‘liq qaytadi",[7,-6,-15],"Mayda yolg‘on","Biri kechqurun o‘tib ketayotib, tutunni ko‘rdi."),
 m("12 kishiga rostini aytib, pulini ikki baravar qaytaraman, rostini aytgan yaxshi",[3,-4,3],"Halol bekor qilish","Ko‘pi rozi bo‘ldi. Lekin “puli ko‘p kelsa, bizni chiqarishadi” degan fikr qoldi."),
 b("Ikkalasini ham qabul qilaman, mehmonga bir xonani berib, “hammasi yopiq” deyman",[5,2,-13],"Ikki tomonga va'da","Yo‘lakda uchrashib qolishdi."));
A("Tatu studiyasi","Mijoz sobiq sevgilisining ismini yopib berishni so‘radi. Eski tatu sizning studiyangizda qilingan, 2 yil oldin.",
 g("Yopib beraman va “ikkinchi imkoniyat” kunini ochaman: eski ismlar 30% arzon",[3,14,10],"Afsusni xizmatga aylantirish","Birinchi kuni 19 kishi yozildi. Har birining do‘stlarga aytadigan kulgili hikoyasi bor edi."),
 m("To‘liq narxda, odatdagidek yopib beraman",[2,1,2],"Oddiy buyurtma","Yaxshi ish bo‘ldi. Hikoyasi esa kresloda qolib ketdi."),
 b("“Aytgandim-ku” deb kulaman, keyin boshlayman",[1,-3,-9],"Noo‘rin hazil","Kulgili tuyuldi. Faqat sizga."),
 m("Bepul qilib beraman, bizning studiyada qilingan-ku",[-3,3,8],"Mas'uliyat","U hayron qoldi. Keyin ismlar bilan yana sakkiz kishi keldi, hammasi bepul so‘rab."));
A("Kipriklar studiyasi","Mijoz ish paytida uxlab qoladi, 2 soat jim yotadi. Uyg‘ongach, birinchi gapi: “Ikki oydan beri bunday uxlamagandim”.",
 g("Reklamada kiprikni emas, “2 soat hech kim bezovta qilmaydi”ni sotaman",[4,13,10],"Haqiqiy ehtiyojni topish","Yosh onalar oqib keldi. Kiprik esa ular uchun bahona ekan."),
 b("Vaqtni bekor o‘tkazmayman: yotganida boshqa xizmatlarni taklif qilaman",[3,-6,-9],"Tinchlikni buzish","Dam olgani kelgan odam ko‘zi yumuq holda savdolashishga majbur bo‘ldi."),
 m("Xonaga xushbo‘y sham va sokin musiqa qo‘shaman",[-1,4,6],"Muhit","Yoqimli bo‘ldi, lekin kelmaganlar buni bilmadi."),
 m("Tezroq ishlashni o‘rganib, 1 soatga tushiraman",[4,-4,-5],"Tezlik","Kuniga ko‘proq mijoz sig‘di, lekin doimiylar “nega buncha tez?” dedi."));
/* ---------- TA'LIM ---------- */
A("Ingliz tili markazi","O‘quvchi darsda gapirmaydi, lekin yozishda a'lo. Sababini aytdi: “Aksentimdan kulishadi”.",
 g("“Eng yomon aksent” kunini qilaman, birinchi bo‘lib o‘qituvchi kulgili gapiradi",[0,10,14],"Xatoni xavfsiz qilish","Hamma kuldi, lekin hech kimning ustidan emas. Jim o‘tirgan yana beshta odam gapirdi."),
 b("Uni kuchliroq, aksenti yaxshi guruhga o‘tkazaman, o‘rnak bo‘ladi",[1,-5,-9],"Noto‘g‘ri bosim","U yerda umuman og‘iz ochmadi va oy oxirida ketdi."),
 m("Unga alohida gapirish darsi beraman",[-2,2,7],"Yakka yondashuv","U ochildi, lekin guruhda yana jim."),
 b("Kulganlarga jarima qo‘yaman",[0,-4,-6],"Taqiq bilan yechish","Kulgi to‘xtadi. Gaplashish ham."));
A("IT kurslari","O‘quvchilar uy vazifasini AI'ga yozdirib topshiryapti. Kodlar benuqson, lekin hech kim tushuntirib bera olmaydi.",
 g("AI'ga ruxsat beraman, lekin baho kod uchun emas, 3 daqiqalik tushuntirish uchun",[1,10,15],"To‘g‘ri narsani o‘lchash","AI yozdi, o‘quvchi esa o‘qishga majbur bo‘ldi. Ish beruvchilar aynan shuni so‘rar ekan."),
 b("AI'ni taqiqlab, tekshiruvchi dastur sotib olaman, ushlangan guruhdan chiqadi",[-5,-9,-6],"Quvlashmachoq","Dastur ikkita halol o‘quvchini ham ushladi. Qolganlari yaxshiroq yashirishni o‘rgandi."),
 m("Vazifalarni AI yecha olmaydigan qiyin qilaman",[-2,-5,4],"Qiyinlashtirish","Ikki haftada AI ham o‘rgandi, o‘quvchilar esa yo‘q."),
 b("Indamayman: vazifa topshirilyapti, sertifikat chiroyli chiqadi",[2,4,-16],"Ko‘rsatkichga aldanish","Bitiruvchi suhbatda bitta savolga javob berolmadi. Kompaniya markaz nomini yozib qo‘ydi."));
A("Matematika repetitori","O‘quvchingiz 2 oy oldin 4 olardi, endi 5. Onasi: “Rahmat, endi kerak emas ekansiz”. Navbatda boshqa bola yo‘q.",
 g("Tabriklab, chorakda bitta “tekshiruv darsi”ni taklif qilaman",[1,7,13],"Yaxshi xayrlashish","Tekshiruvda bitta bo‘shliq topildi. O‘sha ona yana uchta tanishini olib keldi."),
 b("“Hali tayyor emas, to‘xtatsangiz, yana 4 ga tushadi” deyman",[3,-4,-12],"Qo‘rqitib ushlab qolish","Bir oy qoldi, keyin maktab o‘qituvchisi onasiga boshqacha gapirdi."),
 m("Yangi mavzu, olimpiadaga tayyorgarlikni taklif qilaman, yutug‘ini mustahkamlaymiz",[2,2,2],"Keyingi maqsad","Bola istamadi. Olimpiada onaning emas, sizning orzungiz edi."),
 m("Rahmat aytib, yangi o‘quvchi izlayman, 5 baho yaxshi yakun",[-1,-4,4],"Yopilgan eshik","Chiroyli ajralishdingiz. U esa sizni kimga tavsiya qilishni bilmadi."));
A("Abituriyentlar markazi","Imtihonga 3 hafta qoldi. Bir o‘quvchi keldi: ota-onasi tibbiyotni xohlaydi, o‘zi esa dizaynni. Yig‘layapti va darsni tashlamoqchi.",
 g("Uchalasini chaqirib, ikkala yo‘nalish imtihonini va kelajagini raqamda ko‘rsataman",[0,7,16],"Betaraf hakam","Ota birinchi marta savol berdi. Bola qaysini tanlagani emas, tinglagani esda qoldi."),
 b("Ota-onasi to‘layapti, tibbiyotga tayyorlashni davom ettiraman",[2,-4,-12],"To‘lovchi haq","Imtihonga kirdi va varaqni bo‘sh topshirdi."),
 m("Unga yashirincha dizayn vazifalarini ham beraman, ota-onasi bilsa xafa bo‘ladi, shuning uchun aytmayman",[0,2,-6],"Yashirin yordam","Bola suyundi, otasi bilib qolgach esa ikkalasi ham ketdi."),
 m("Imtihondan keyin gaplashamiz, hozir faqat dars deyman, hozir har bir kun hisobda, kayfiyatga vaqt qolmadi",[0,-3,-3],"Kechiktirish","Uch hafta o‘tdi, lekin u darsda o‘tirib, yo‘q edi."));
A("Xususiy bog‘cha","Ota-ona bolasi uchun shakarsiz ovqat, boshqasi telefon ko‘rsatmaslik, uchinchisi alohida uyqu so‘radi. Tarbiyachilar 14 ta “alohida shart”da adashyapti.",
 g("6 ta shartni hamma uchun qoida qilaman, qolganini “bizda bunday emas” deb ochiq aytaman",[1,4,14],"Chegara ham xizmat","Ikki oila ketdi, uchtasi aynan shu qoidalar uchun keldi."),
 b("Hammasiga “albatta” deyman, tarbiyachilar amallab eplaydi",[2,3,-14],"Bajarib bo‘lmas va'da","Shakarsiz bolaga tort berishdi. Onasi suratdan ko‘rdi."),
 m("Har shart uchun qo‘shimcha haq olaman",[4,-7,-4],"Narx bilan saralash","Shartlar kamaydi, lekin “bolam uchun soliq” degan ibora paydo bo‘ldi."),
 m("Har bolaga shartlari yozilgan varaq osaman",[0,1,5],"Tartib","Adashish kamaydi, lekin devor varaqqa to‘ldi, tarbiyachi esa bolaga emas, varaqqa qaraydi."));
A("Robototexnika to‘garagi","Bolalar yasagan robot ko‘rgazmada yiqilib, tarqab ketdi. 200 kishi ko‘rdi, yozib olgan otalar ham bor.",
 g("Bolalarga mikrofon beraman: nega yiqilganini o‘zi tushuntirib, shu yerda yig‘sin",[1,14,14],"Xatoni namoyish qilish","Zal yig‘ilishini robotdan ko‘ra diqqat bilan kuzatdi. Yozilganlarning yarmi shu videodan keldi."),
 b("Tezda pardani yopib, keyingi raqamga o‘tamiz",[0,-6,-7],"Yashirish","Odamlarning esida yiqilish qoldi, bolalarda esa uyat."),
 m("Zaxiradagi tayyor zavod robotini chiqaraman",[0,2,-7],"Almashtirish","Ishladi, lekin bir bola “bu bizniki emas” dedi. Mikrofonga."),
 m("Ko‘rgazmadan keyin uzr posti yozaman",[0,-2,4],"Uzr","Samimiy edi. Lekin uzr so‘rashga arziydigan narsa bo‘lmagan edi."));
A("Haydovchilik maktabi","Instruktorlardan biri o‘quvchiga “imtihonni 2 mln ga hal qilamiz” debdi. O‘quvchi sizga yozdi, dalil yo‘q.",
 g("Instruktorni vaqtincha to‘xtatib, hamma mashinaga ovozli kamera qo‘yaman",[-4,5,16],"Tizimli halollik","Yana ikki o‘quvchi gapirdi. “Pora so‘ralsa, menga yozing” degan yozuv eng yaxshi reklama bo‘ldi."),
 b("Dalil bo‘lmasa, gap ham yo‘q: o‘quvchiga ishoning-u, ishni buzmang deyman",[1,-6,-14],"Ko‘z yumish","Keyingi safar u sizga emas, jurnalistga yozdi."),
 m("Instruktorni chaqirib, og‘zaki ogohlantiraman, birinchi marta bo‘lsa, imkoniyat beraman",[0,-2,-4],"Yumshoq chora","U endi ehtiyotkorroq gapiradi. Xuddi o‘sha narsani."),
 b("Instruktorni shu kuniyoq hammaga e'lon qilib haydayman, boshqalarga ham saboq bo‘ladi",[-2,2,-8],"Shoshilinch hukm","Dalilsiz ommaviy ayblov sudga aylandi. Balki u aybdordir, lekin jarimani siz to‘ladingiz."));
A("Onlayn kurs muallifi","Mashhur ismli odam kursingizni yarim narxda, “hamkasblar chegirmasi” bilan so‘radi va evaziga hech narsa va'da qilmadi.",
 g("To‘liq bepul beraman, faqat 2 haftadan keyin rost fikrini so‘rayman",[0,9,11],"Savdolashmasdan kuch olish","Pul tushmadi, lekin “2 ta darsni qayta yozing” degan maslahati yangi oqimni ikki baravar yaxshiladi."),
 b("Yarim narxda beraman va “u ham bizda o‘qiyapti” deb e'lon qilaman",[1,10,-12],"Ruxsatsiz isbot","U postni ko‘rib, bir jumla yozdi. O‘sha jumla postdan ko‘proq tarqaldi."),
 m("Narx hammaga bir xil deyman, mashhurmi yoki yo‘qmi, qoida hammaga teng",[1,-1,6],"Adolatli narx","U hurmat qildi, lekin olmadi. Boshqa o‘quvchilaringiz bilsa, faxrlanardi."),
 m("Kechiktirib, javob bermayman, band ekanimni o‘zi tushunib oladi, xafa ham bo‘lmaydi",[0,-4,-4],"Qochish","U tushundi. Bir oydan keyin boshqa muallifni maqtadi."));
A("Rus tili kurslari","Qurilishda ishlaydigan 5 yigit keldi: “Bizga grammatika emas, brigadir bilan gaplashish kerak. 3 haftamiz bor”.",
 g("“Qurilishda 120 ta gap” degan 3 haftalik kurs yasayman, birinchisini shular bilan",[4,15,10],"Bitta ishga bitta mahsulot","Beshtasi 40 tasini olib keldi. Keyin oshpazlar ham o‘z 120 ta gapini so‘radi."),
 b("6 oylik dasturga yozaman, 3 haftada til o‘rganib bo‘lmaydi",[2,-10,-3],"Mahsulotni mijozga majburlash","To‘g‘ri aytdingiz. Ular esa so‘zlashgichni bozordan oldi."),
 m("Bepul so‘zlashgich fayl beraman, o‘zi yodlab, kerak joyini qo‘llayveradi, bizdan esa minnatdor bo‘ladi",[-1,3,6],"Bepul yordam","Rahmat deyishdi. Fayl Telegram'da nomingizsiz tarqaldi."),
 m("Yakka dars taklif qilaman, soatiga 100 000, vaqt oz, shuning uchun har biriga alohida ishlaganim samaraliroq",[2,-4,0],"Qimmat yechim","Bittasi rozi bo‘ldi va qolgan to‘rttasiga o‘rgatdi."));
A("Shaxmat maktabi","7 yoshli o‘quvchi trenerni 40 kishi oldida yutdi. Trener jahli chiqib, “chalg‘ib qoldim” dedi. Video tarqalyapti.",
 g("Trenerdan bolaga qo‘l berib, revansh so‘rashini iltimos qilaman",[1,16,13],"Mag‘lubiyatdagi obro‘","Ikkinchi video birinchisidan ko‘p ko‘rildi. “Ustozini yutadigan maktab” degan nom qoldi."),
 b("Videoni o‘chirishlarini so‘rayman, trenerimiz obro‘si muhim",[0,-6,-13],"Uyatni yashirish","Video qoldi, tagiga sizning iltimosingiz ham qo‘shildi."),
 m("Bolaga sovrin beraman",[-1,5,5],"Mukofot","Bola xursand, lekin odamlar hali ham trenerning yuzini muhokama qilyapti."),
 b("Trenerni almashtiraman: 7 yoshli bolaga yutqazgan trener kerak emas",[-3,3,-12],"Noto‘g‘ri xulosa","O‘sha bolani shu darajaga aynan u olib chiqqan edi. Bola ham u bilan ketdi."));
})();
