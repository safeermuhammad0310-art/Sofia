/* YANGI VAZIYATLAR: har biznesga xos, hisob-kitob talab qiladi.
   Javob: [matn,[pul,mijoz,ishonch],baho,instrument,izoh, (ixtiyoriy) ["p<25",[...],baho,izoh]]
   Oxirgisi: o'yinchining holati shartga tushsa (p pul, m mijoz, q ishonch), xuddi shu javob boshqa natija beradi. */
(function(){const V=window.VZ=window.VZ||{};const g=(t,f,k,w,a)=>[t,f,'good',k,w,a],m=(t,f,k,w,a)=>[t,f,'mid',k,w,a],b=(t,f,k,w,a)=>[t,f,'bad',k,w,a];
const A=(n,s,...o)=>(V[n]=V[n]||[]).push({s,o:o.map(x=>x[5]?x:x.slice(0,5))});
/* OVQATLANISH */
A("Kofexona","Yangi don kofe ta'mini ancha yaxshilaydi, lekin chashka tannarxi 6 000 dan 9 000 ga chiqadi. Hozir narx 20 000, kuniga 120 chashka sotasiz.",
 g("Yangi donga o‘tib, narxni 24 000 qilaman",[4,2,8],"Birlik iqtisodiyoti","Har chashkadan foyda 14 000 dan 15 000 ga chiqdi. Kuniga 8 ta mijoz ketsa ham foyda kamaymasdi.",["q<45",[-1,-12,-2],"bad","Hisob to‘g‘ri edi, lekin ishonch past paytda narx oshishini mijozlar qabul qilmadi."]),
 m("Donni almashtiraman, narxga tegmayman: ta'm o‘zi mijoz olib keladi",[-3,8,6],"Sifatga sarmoya","Har chashkadan foyda 21% kamaydi. Shuni qoplash uchun kuniga 33 ta ortiq chashka kerak edi, buncha qo‘shilmadi."),
 b("Eski donni qoldirib, menyuga “yangi ta'm” deb yozaman: eski mijozlar o‘zgarishdan cho‘chimaydi",[2,6,-12],"Yolg‘on va'da","Doimiy mijozlar farqni birinchi qultumdayoq bildi."));
A("Restoran","Yetkazib berish ilovasi har buyurtmadan 30% komissiya oladi. Taomdan foydangiz 35%. Buyurtmalarning yarmi endi ilovadan kelyapti va soni o‘syapti.",
 g("Ilova buyurtmasiga to‘g‘ridan-to‘g‘ri keyingi buyurtma uchun desert kuponini solaman",[4,8,5],"Mijozni o‘z kanaliga o‘tkazish","Ilova yangi mijoz topdi, ikkinchi buyurtmani esa ular komissiyasiz, sizga to‘g‘ridan berdi."),
 b("Ilova reklamasiga qo‘shimcha pul tikaman, o‘sayotgan kanalni kuchaytirish kerak",[-6,18,0],"Foydasiz o‘sish","Har buyurtmadan atigi 5% qolardi, reklama uni ham yedi. Tushum o‘sdi, kassa bo‘shadi."),
 m("Ilovadan butunlay chiqaman",[2,-15,0],"Kanaldan voz kechish","Komissiya yo‘qoldi, lekin yangi mijozlarning asosiy manbasi ham yopildi."));
A("Somsaxona","Maktab yonidagi savdo kuniga 200 ta somsa beradi, lekin ta'til boshlansa, 3 oy to‘xtaydi. Bugun iyun oxiri, kassada ozgina zaxira bor.",
 g("Tandirni yarim quvvatga o‘tkazib, ofislarga soat 11 da buyurtma yig‘aman",[3,10,4],"Mavsumiy talabni almashtirish","Ofislar oldindan buyurtma bergani uchun somsa isrof bo‘lmadi va yoz zararsiz o‘tdi."),
 m("Ta'tilga yopib, xodimlarni sentabrda qayta chaqiraman",[1,-8,-4],"Mavsumiy yopilish","Xarajat to‘xtadi, lekin ikkita ustangiz boshqa joyga ishga kirib ketdi."),
 b("Narxni 30% tushirib, o‘tkinchilar hisobiga hajmni ushlab turaman, bir oy chidasak bo‘ldi",[-5,6,-2],"Hajm illyuziyasi","Muammo narxda emas, ko‘chada odam yo‘qligida edi: chegirma mavjud foydani ham yedi."));
A("Pitsa va fastfud","“2-pitsa bepul” aksiyasi savdoni 60% oshirdi. Pitsa 80 000, tannarxi 35 000. Aksiya tugashiga 3 kun qoldi, jamoa uni doimiy qilishni so‘rayapti.",
 g("Aksiyani tugatib, 2-pitsaga 40% chegirmani faqat seshanba kuni qoldiraman",[4,8,3],"Aksiyani cheklash","Ikkita pitsadan foyda 45 000 emas, 58 000 bo‘ldi. Bo‘sh seshanba to‘ldi, qolgan kunlar to‘liq narxda qoldi."),
 b("Doimiy qilaman: savdo 60% o‘sgani o‘zi javob, mijozni ham o‘rgatib oldik",[-5,20,-3],"Tushumga aldanish","Bitta chekdan foyda 45 000 dan 10 000 ga tushgan edi. 60% o‘sish buni qoplamadi."),
 m("Aksiyani jimgina to‘xtataman va hech narsa taklif qilmayman",[2,-12,-3],"Keskin to‘xtatish","Foyda tiklandi, lekin chegirmaga o‘rgangan mijozlar kutilganidan tez ketdi."));
A("Osh markazi","Soat 13 da qozon tugaydi va har kuni 40 kishi oshsiz ketadi. Ikkinchi qozon 25 mln turadi, lekin 14 dan keyin zal bo‘sh.",
 g("Oshni ertalab 10 gacha Telegram'da oldindan band qilishni yo‘lga qo‘yaman",[4,14,6],"Talabni oldindan yig‘ish","Qancha guruch solishni oldindan bildingiz: hech kim quruq ketmadi va qozon olish shart bo‘lmadi."),
 m("Ikkinchi qozonni olaman: 40 ta mijoz har kuni yo‘qolyapti",[-9,16,3],"Quvvatni oshirish","Talab bor edi, lekin qozon kuniga bir soatgina ishladi. Pul sekin qaytyapti.",["p<30",[-12,8,-4],"bad","Kassada pul kam edi. Qozon olindi, lekin guruch va go‘shtga pul qolmadi."]),
 b("Porsiyani 15% kichraytirib, hammaga yetkazaman, 15% ni laganda hech kim sezmaydi",[3,6,-12],"Yashirin kichraytirish","Osh yetdi, lekin doimiy mijozlar laganga qarab hammasini tushundi."));
A("To‘yxona","Kuzgi shanbalar 5 oy oldin band. Dushanba va chorshanba bo‘sh turibdi, har bo‘sh kun 4 mln doimiy xarajat yeydi.",
 g("Hafta ichiga arzon to‘y emas, alohida “nahorgi osh va tug‘ilgan kun” paketini ochaman",[6,12,4],"Boshqa segment topish","Yangi paket shanba narxiga tegmadi: bo‘sh kunlar boshqa mijozlar bilan to‘ldi."),
 b("Hafta ichiga 50% chegirma e'lon qilaman: bo‘sh turgandan ko‘ra yarim narx ham foyda",[2,10,-7],"Narx langarini buzish","Shanba mijozlari ham “nega bizga qimmat” deb savdolasha boshladi."),
 m("Shanba narxini 20% oshiraman, bo‘sh kunlar shunday qolsin",[5,-5,-2],"Talabga qarab narx","Shanba daromadi o‘sdi, lekin bo‘sh kunlar zarari o‘z joyida qoldi."));
A("Nonvoyxona","Un 18% qimmatladi. Non narxi 5 yildan beri 4 000. Mahalladagi yana uchta nonvoy ham kutib turibdi: kim birinchi oshiradi?",
 g("4 000 lik nonni qoldirib, yoniga kunjutli va patir nonni 7 000 dan qo‘yaman",[4,6,5],"Narx zinapoyasi","Arzon non eshikni ochdi, foydani esa qimmatrog‘i berdi. Hech kim “narx oshdi” demadi."),
 m("Birinchi bo‘lib 5 000 qilaman va sababini yozib qo‘yaman",[3,-10,2],"Ochiq narx oshirish","Halol bo‘ldi, lekin qo‘shnilar yana bir oy kutdi va xaridorlarni olib ketdi.",["q>64",[5,-2,4],"good","Ishonch yuqori edi: mahalla sababni tushundi va deyarli hech kim ketmadi."]),
 b("Narx o‘sha, non og‘irligini 80 grammga kamaytiraman: narx oshirgandan ko‘ra sezilmaydi",[3,0,-13],"Shrinkflyatsiya","Nonni har kuni ko‘radigan odam 80 grammni qo‘lida sezadi. Mahallada gap tarqaldi."));
A("Qandolat va tort sexi","Kelin 12 kunlik muddat bilan 3 qavatli tort so‘radi va avans bermadi: “Siz tanishsiz-ku”. Material 900 000 turadi.",
 g("Tanishlarga ham bir xil: 50% avans, evaziga bepul ta'm sinovi beraman",[4,5,7],"Avans qoidasi","Ta'm sinovi rad etishni yumshatdi. Avans esa buyurtmani haqiqiy qildi."),
 b("Ishonaman va boshlayman, to‘ydan keyin to‘laydi",[-4,3,-2],"Og‘zaki kelishuv","To‘yga ikki kun qolganda dizayn o‘zgardi, material esa kuyib bo‘lgan edi."),
 m("Buyurtmani olmayman, xavfi katta",[0,-6,-2],"Rad etish","Pul yo‘qotmadingiz, lekin to‘ydagi 200 mehmon tortingizni ko‘rmadi."));
A("Shashlikxona","Yaxshi sharhlar 4,8 ball. Lekin so‘nggi oyda qaytib kelganlar soni 45% dan 28% ga tushdi. Yangi mijozlar ko‘p, shuning uchun tushum o‘sgan.",
 g("Qaytmagan 30 ta mijozga o‘zim qo‘ng‘iroq qilib, sababini so‘rayman",[0,8,10],"Ushlab qolish ko‘rsatkichi","Hammasi bitta gapni aytdi: kutish 50 daqiqaga chiqqan. Tushum buni yashirib turgan edi."),
 b("Tushum o‘syapti, reklamani ikki baravar ko‘paytiraman: yangi mijoz oqimi susaymasligi kerak",[-6,16,-8],"Teshik chelak","Yangi mijozlar ham bir marta kelib ketdi. Teshik chelakka ko‘proq suv quydingiz."),
 m("Keyingi safar uchun 10% chegirma kartasi tarqataman",[-2,7,0],"Chegirma bilan qaytarish","Bir qismi qaytdi, lekin asl sabab, ya'ni kutish vaqti o‘z joyida qoldi."));
A("Yetkazib berish oshxonasi","Kuryerlar tushlikda yetishmaydi, kechikish 25 daqiqa. Yana 3 ta kuryer oyiga 9 mln. Kechikkan buyurtmalarning yarmi 1 km ichida.",
 g("1 km ichidagilarga 15% arzon “o‘zim olib ketaman” tanlovini qo‘shaman",[4,10,6],"Talabni qayta taqsimlash","Yaqindagilarning uchdan biri o‘zi keldi va kuryerlar uzoqqa vaqtida ulgurdi."),
 m("3 ta kuryer olaman",[-7,9,7],"Quvvatni oshirish","Kechikish yo‘qoldi, lekin kuryerlar tushlikdan keyin kun bo‘yi bekor o‘tirdi."),
 b("Ilovada kutish vaqtini 60 daqiqa deb yozib qo‘yaman, shunda hech kim aldanmaydi",[1,-14,2],"Talabni so‘ndirish","Hech kim aldanmadi, lekin 60 daqiqani ko‘rganlar raqibga buyurtma berdi."));
A("Choyxona","Chorshanba kunlari 40 kishilik gap davrasi 8 soat o‘tiradi va jami 900 000 so‘m qoldiradi. Oddiy kunda o‘sha joylar 2,4 mln beradi.",
 g("Davraga ikkinchi qavatni va 1,5 mln lik tayyor dasturxonni taklif qilaman",[4,6,6],"Joy daromadini boshqarish","Davra ketmadi, pastki zal esa oddiy mijozlarga bo‘shadi."),
 b("Eski mijozlar, tegmayman: ular choyxonaning yuzi va boshqa mijozlarni ham o‘zi olib keladi",[-3,0,3],"Yashirin yo‘qotish","Har chorshanba 1,5 mln yo‘qolaverdi, faqat buni hech kim hisoblamadi."),
 m("Soatiga joy haqi kiritaman",[3,-12,-8],"Qattiq qoida","Hisob to‘g‘ri edi, lekin choyxonada soat sanash davrani xafa qildi."));
/* ONLAYN SAVDO */
A("Ayollar kiyimi","Ko‘ylaklarning 34% i “o‘lcham to‘g‘ri kelmadi” deb qaytyapti. Har qaytish sizga 45 000 so‘m, foyda esa 90 000 so‘m.",
 g("Har ko‘ylakni 3 xil gavdada kiydirib, bo‘yi va vaznini yozib qo‘yaman",[4,8,9],"Noaniqlikni kamaytirish","Qaytish 34% dan 15% ga tushdi. Yangi mijoz izlamasdan foyda oshdi."),
 m("Qaytarishni pullik qilaman",[3,-14,-6],"To‘siq qo‘yish","Qaytish kamaydi, lekin ko‘pchilik xavf qilib umuman buyurtma bermay qo‘ydi."),
 b("Qaytarish foizini narxga qo‘shib, hamma ko‘ylakni 30 000 ga oshiraman",[1,-12,-3],"Xarajatni yashirish","To‘g‘ri o‘lcham olganlar ham boshqalarning xatosi uchun to‘ladi va raqibga o‘tdi."));
A("Erkaklar kiyimi","Reklamangizni 100 000 kishi ko‘rdi, 4 000 kishi direktga yozdi, atigi 60 kishi sotib oldi. Reklamachi “byudjetni oshiring” deyapti.",
 g("Reklamani to‘xtatib, direktdagi oxirgi 100 ta yozishmani o‘qib chiqaman",[2,8,7],"Tor bo‘g‘inni topish","Javob o‘rtacha 5 soatda berilar ekan. Reklama zo‘r ishlagan, sotuv esa direktda o‘lgan."),
 b("Byudjetni oshiraman: ko‘proq odam kelsa, sotuv ham ko‘payadi, hozir to‘xtatsak, oqim sovib ketadi",[-8,10,-6],"Noto‘g‘ri bo‘g‘inga pul","Direktga 8 000 kishi yozdi, javob 9 soatga cho‘zildi."),
 m("Reklama matniga narxni yozaman, keraksizlar yozmasin",[1,3,3],"Saralash","Savollar kamaydi va sotuv biroz o‘sdi, lekin javob tezligi muammosi qoldi."));
A("Bolalar kiyimi","Bolalar tez o‘sadi: mijoz o‘rtacha 5 oyda yangi o‘lcham oladi. Lekin 78% i sizdan faqat bir marta xarid qilgan.",
 g("Xariddan 4 oy keyin “keyingi o‘lcham tayyor” deb shaxsiy xabar yuboraman",[4,14,7],"Vaqtida eslatish","Ehtiyoj aynan paydo bo‘lgan paytda xabar bordi. Reklama xarajati deyarli nol."),
 b("Bir marta olganlarga har hafta yangi modellar xabarini yuboraman: ko‘z oldida turgan do‘kon esdan chiqmaydi",[1,3,-12],"Ortiqcha xabar","Bola hali o‘smagan edi, xabarlar esa bloklandi."),
 m("Ikkinchi xaridga 20% chegirma beraman",[-2,9,1],"Rag‘bat","Ishladi, lekin baribir oladigan odamlarga ham chegirma berildi."));
A("Kosmetika","Bloger 12 mln so‘radi: 200 000 obunachi. Boshqa 10 ta kichik bloger bor: har birida 8 000 obunachi, bittasi 700 000 so‘m, izohlari jonli.",
 g("Kichiklardan 4 tasiga alohida promokod berib, qaysi biri sotishini o‘lchayman",[4,14,6],"O‘lchanadigan sinov","2,8 mln sarflab, ikkita haqiqiy sotuvchi blogerni topdingiz. Endi pul faqat o‘shalarga ketadi."),
 m("10 tasining hammasini olaman",[-4,16,4],"Keng tarqatish","Natija bor, lekin kim sotgani noma'lum: keyingi oy yana taxmin qilasiz."),
 b("Kattasini olaman: bitta kuchli zarba hammasidan yaxshi, kichiklarga vaqt ketkazmayman",[-10,12,-1],"Qamrovga aldanish","200 000 kishi ko‘rdi, sotuv 40 ta. Auditoriyaning yarmi boshqa davlatdan ekan."));
A("Aksessuar va zargarlik","Uzuk 350 000 turadi va kam sotiladi. Yoniga 890 000 lik to‘plam qo‘ysangiz, uni deyarli hech kim olmasligini bilasiz.",
 g("Baribir qo‘yaman: qimmati oddiy uzukni arzon ko‘rsatadi",[5,8,2],"Langar effekti","To‘plamdan 3 tasi sotildi, 350 000 lik uzuk savdosi esa 40% oshdi."),
 b("Aksincha, 150 000 lik uzuk qo‘shaman: hammaga yetadigan narx kerak, shunda qimmatini ham ko‘rishadi",[-1,10,-4],"Pastki langar","Arzon uzuk yonida 350 000 qimmat ko‘rinib qoldi va asosiy savdo tushdi."),
 m("Sotilmaydigan tovarga pul tikmayman, uzukka 15% chegirma beraman",[-1,7,-1],"Chegirma","Savdo jonlandi, lekin keyingi oy hamma yana chegirma kutdi."));
A("Uy tekstili","Omborda 60 mln lik qishki ko‘rpa qoldi, hozir aprel. Ta'minotchi yozgi to‘plamni faqat to‘liq to‘lov bilan beradi.",
 g("Ko‘rpalarni tannarxida “kuzda qimmatlaydi” deb sotib, pulini yozgi tovarga aylantiraman",[5,10,2],"Pul aylanishi","Foyda ko‘rmadingiz, lekin muzlagan pul yozda ikki marta aylandi."),
 b("Kuzgacha saqlayman, zararga sotmayman: kuzda to‘liq narxda ketadi-ku",[-6,-4,0],"Cho‘kkan xarajat tuzog‘i","Yozgi mavsumni pulsiz o‘tkazdingiz. Kuzda esa naqsh eskirgan edi."),
 m("Qarz olib yozgi tovarni ham olaman",[-3,8,-1],"Qarz bilan aylanma","Mavsumga ulgurdingiz, lekin foiz foydaning yarmini yedi.",["p<25",[-9,4,-5],"bad","Kassada zaxira yo‘q edi: qarz to‘lovi kelganda ish haqi ham kechikdi."]));
A("Sport ozuqasi","Protein 420 000 so‘m, bir oyga yetadi. Mijozlarning yarmi 2-oyda qaytmaydi. So‘rovda “qimmat” deb javob berishyapti.",
 g("Qaytmaganlardan bankada qancha qolganini so‘rayman",[1,8,8],"Asl sababni topish","Banka yarmi to‘la ekan: ular ichishni unutgan. “Qimmat” so‘zi shunchaki qulay bahona edi."),
 b("Narxni 350 000 ga tushiraman, mijoz ochiq aytdi-ku",[-5,7,-1],"So‘zga ishonish","Narx tushdi, qaytish esa o‘zgarmadi. Muammo pulda emas, odatda edi."),
 m("Yarim oylik kichik qadoq chiqaraman",[2,9,1],"Kirish to‘sig‘ini pasaytirish","Yangi mijozlarga qulay bo‘ldi, lekin ichishni unutish muammosi qoldi."));
A("Qo‘l mehnati buyumlari","Bitta savatni 6 soat to‘qiysiz va 180 000 ga sotasiz. Buyurtma ko‘p, uxlashga vaqt yo‘q, yana 40 kishi navbatda.",
 g("Narxni 280 000 qilib, navbatni ochiq ko‘rsataman",[6,-4,7],"Talabga qarab narx","Navbatning uchdan biri ketdi, lekin kamroq ishlab, ko‘proq topdingiz. Navbatning o‘zi isbot bo‘ldi."),
 b("Ikkita shogird olib, tezroq yetkazaman, narx o‘sha: 40 kishini kuttirib bo‘lmaydi",[-2,14,-10],"Sifatni yo‘qotish","Tugunlar har xil chiqdi. Odamlar aynan sizning qo‘lingiz uchun to‘layotgan edi."),
 m("Buyurtma olishni bir oyga to‘xtataman",[-3,-10,2],"To‘xtatish","Dam oldingiz, lekin qizigan mijozlarning yarmi sovib ketdi."));
A("Uzum Market sotuvchisi","Tovaringiz 1-o‘rinda, oyiga 900 ta sotiladi. Raqib xuddi shuni 5 000 so‘m arzon qo‘ydi. Sizning foydangiz donasiga 12 000.",
 g("Narxga tegmay, tovarga foydali kichik qo‘shimcha solib, kartochkani boshqacha qilaman",[4,8,6],"Solishtirib bo‘lmaydigan qilish","Endi bu bir xil tovar emas: qo‘shimcha 2 000 turadi, chegirma esa 5 000 yerdi."),
 b("Darhol 6 000 ga tushiraman, birinchi o‘rin muhim, foydani keyin hajm hisobiga qaytaraman",[-6,8,-2],"Narx urushi","Raqib ertasiga yana tushirdi. Bir haftada foyda donasiga 2 000 qoldi."),
 m("Hech narsa qilmayman, sharhlarim ko‘p",[1,-9,1],"Kutish","Sharhlar bir oy ushlab turdi, keyin o‘rin asta pasaydi.",["q>69",[3,-2,3],"good","Ishonch juda yuqori edi: xaridorlar 5 000 so‘m uchun notanish sotuvchiga o‘tmadi."]));
A("Xitoydan mahsulot keltiruvchi","Zavod 500 dona olsangiz, donasini 4 dollardan beradi, 100 dona olsangiz 6 dollardan. Bu tovarni hali hech qachon sotmagansiz.",
 g("100 dona olaman: qimmat bo‘lsa ham, avval talabni bilaman",[2,8,3],"Kichik sinov partiyasi","Ortiqcha 200 dollar ma'lumot narxi bo‘ldi. Ma'lum bo‘ldiki, faqat qora rangi sotilar ekan."),
 b("500 dona olaman: donasiga 2 dollar tejash katta foyda, sotilmasa, arzonroq berib yuboraman",[-10,10,0],"Arzon narx tuzog‘i","1 000 dollar tejadingiz deb o‘yladingiz, lekin 330 donasi omborda yotibdi."),
 m("Avval suratini reklama qilib, buyurtma yig‘aman, keyin olaman",[1,6,-5],"Oldindan sotish","Talab isbotlandi, lekin 35 kun kutish ba'zi mijozlarni g‘azablantirdi."));
/* CHAKANA */
A("Minimarket","Muzlatgichdagi ichimliklar savdoning 9% ini, foydaning 24% ini beradi. Un va yog‘ esa savdoning 40% i, foydaning 11% i.",
 g("Un va yog‘ni eng arzon qilib, ichkariga, ichimlikni esa kassa yo‘liga qo‘yaman",[5,12,3],"Jalb qiluvchi tovar","Un odamlarni olib keldi, yo‘l-yo‘lakay olingan ichimlik esa foyda berdi."),
 b("Foydasi kam bo‘lgani uchun un va yog‘ni kamaytiraman, o‘rniga foydasi yuqori tovar qo‘yaman",[1,-18,-5],"Foizga aldanish","Un bo‘lmagach, odam butun savatini qo‘shni do‘kondan oldi."),
 m("Hamma tovarga bir xil 15% ustama qo‘yaman",[1,-4,2],"Yagona ustama","Tushunarli bo‘ldi, lekin un qimmat, ichimlik arzon bo‘lib qoldi: ikki tomondan yutqazdingiz."));
A("Uy-ro‘zg‘or texnikasi","Muddatli to‘lov hamkoringiz har savdodan 14% oladi. Kir yuvish mashinasidan foydangiz 18%. Savdoning 70% i shu orqali.",
 g("Naqd olganga bepul o‘rnatish va kafolatni 3 yil qilib beraman",[5,6,8],"Foydali kanalga undash","O‘rnatish sizga 3% turadi, bo‘lib to‘lash esa 14%. Naqd ulushi 30% dan 48% ga chiqdi."),
 b("Muddatli to‘lovni olib tashlayman, foyda qolmayapti: kamroq sotsam ham, har biridan ko‘proq qoladi",[1,-28,-4],"Kanalni kesish","Foyda foizi o‘sdi, lekin savdoning yarmidan ko‘pi raqibga ketdi."),
 m("14% ni hamma narxga qo‘shib qo‘yaman",[3,-13,-4],"Xarajatni yoyish","Naqd xaridorlar boshqa joyda arzonroq topdi."));
A("Telefon do‘koni","Yangi model keldi: foyda atigi 2%. G‘ilof va himoya oynasi foydasi 70%. Sotuvchilar aksessuarni “uyat” deb taklif qilmaydi.",
 g("Telefonni topshirishda oynani o‘zimiz yopishtirib, narxini oldindan aytamiz",[6,6,6],"Tabiiy qo‘shimcha savdo","Taklif emas, xizmat bo‘lib ko‘rindi. O‘ntadan yettitasi rozi bo‘ldi."),
 b("Sotuvchilarga aksessuar rejasi qo‘yib, bajarmaganiga jarima solaman: bosim bo‘lmasa, uyatchanlik yo‘qolmaydi",[4,-6,-10],"Bosim","Reja bajarildi, lekin mijozlar “majburlab sotishadi” deb yozdi."),
 m("G‘ilofni telefonga bepul qo‘shib beraman",[-3,9,5],"Sovg‘a","Mijozlar xursand, lekin yagona foydali tovaringizni tekin tarqatdingiz."));
A("Mebel salon","Mijozlar divanga qarab “o‘ylab ko‘raman” deb ketadi. 100 tadan 12 tasi qaytadi. Divanlar orasida farqni hech kim tushunmayapti.",
 g("30 ta divanni 9 taga tushirib, uchta guruhga bo‘laman",[4,10,5],"Tanlovni kamaytirish","Mijoz endi adashmadi: shu kunning o‘zida olganlar 12 tadan 23 taga chiqdi."),
 m("Ketganlarga ertasiga qo‘ng‘iroq qilaman",[2,7,0],"Qayta aloqa","Bir qismi qaytdi, lekin ko‘plari qo‘ng‘iroqqacha boshqa joydan olib bo‘lgan edi."),
 b("“Faqat bugun −20%” yozuvini osaman: o‘ylab ko‘raman deganlarni shoshiltirish kerak",[-1,12,-9],"Soxta shoshiltirish","Bir haftadan keyin ham o‘sha yozuv osilib turgani suratga olindi."));
A("Qurilish mollari do‘koni","Eng katta usta savdoning 22% ini beradi va 90 kun muddatga qarz so‘rayapti. Bermasangiz, raqibga ketishini aytdi.",
 g("30 kun va limit beraman, muddatida to‘lasa, keyingi oy narx pastroq",[3,10,5],"Qarz limiti","Usta qoldi. Rag‘bat to‘lovni tezlashtirdi, limit esa xavfni chekladi."),
 b("90 kunga beraman, 22% ni yo‘qotib bo‘lmaydi, u hech qachon aldamagan",[-10,8,-2],"Bitta mijozga qaramlik","Savdo bor, pul yo‘q: ikkinchi oyda sement olishga kassa yetmadi."),
 m("Rad etaman: naqd yoki hech narsa",[1,-16,0],"Qat'iy qoida","Kassa xavfsiz, lekin savdoning beshdan biri ko‘cha narigi betiga o‘tdi.",["p<25",[4,-9,2],"good","Kassada pul kam edi: qarz bersangiz, o‘zingiz to‘xtab qolardingiz. To‘g‘ri rad etdingiz."]));
A("Gul do‘koni","8-martda bir atirgulni 25 000 ga sotasiz, oddiy kunda 10 000. O‘tgan yili 400 dona sotilmay so‘lidi, tannarxi 8 000.",
 g("5-martgacha oldindan buyurtma olaman, qolganini shunga qarab keltiraman",[7,14,5],"Talabni oldindan bilish","Buyurtmalar tannarxni oldindan qopladi. So‘ligan gul atigi 40 ta."),
 b("O‘tgan yildan 20% ko‘p keltiraman: bayramda hammasi ketadi, so‘ligani umumiy foydada bilinmaydi",[-5,12,0],"Umidga qarab zaxira","Ko‘chada har qadamda gulchi paydo bo‘ldi. Yarmi so‘lidi."),
 m("Kam keltirib, narxni 40 000 qilaman",[4,-8,-7],"Tanqislik narxi","Tez tugadi, lekin “bayramda shilishadi” degan gap qoldi."));
A("Kitob do‘koni","Odamlar kitobni sizda varaqlab, telefonda arzonini topib, internetdan buyurtma qiladi. Farq 12 000 so‘m.",
 g("Javonga “3 oy ichida yoqmasa, almashtirib beraman” va xodim tavsiyasini qo‘yaman",[3,10,9],"Xavfni o‘z zimmasiga olish","Internet tavsiya ham, almashtirish ham bermaydi. 12 000 farq ahamiyatini yo‘qotdi."),
 b("Suratga olishni taqiqlab, yozuv osaman: tekin ko‘rgazma emasmiz axir",[0,-15,-12],"Taqiq","Taqiq yozuvining o‘zi suratga olinib, tarqalib ketdi."),
 m("Narxni internet bilan tenglashtiraman",[-5,8,3],"Narxni moslash","Savdo qaytdi, lekin ijara to‘laydigan do‘kon uchun bu narxda foyda qolmadi."));
A("O‘yinchoq do‘koni","Dekabr yillik savdoning 45% ini beradi. Hozir oktabr. Ta'minotchi hozir olsangiz 12% arzon, lekin kassadagi pulning hammasi ketadi.",
 g("Yarmini hozir, faqat har yili sotiladigan turlaridan olaman",[5,10,3],"Xavfni bo‘lish","Aniq sotiladiganlar arzon tushdi, pul esa modaga chiqqan yangi o‘yinchoqqa ham qoldi."),
 b("Hammasini olaman, 12% aniq foyda: bunday narx dekabrda bo‘lmaydi",[-6,8,-2],"Likvidlikni yo‘qotish","Noyabrda bitta multfilm mashhur bo‘ldi. Hamma o‘shani so‘radi, sizda esa pul yo‘q."),
 m("Dekabrda kerakligicha olaveraman",[1,3,-4],"Kechikish","Dekabrda ta'minotchida ham tovar tugadi."));
A("Dorixona","Bir mijoz arzon analog so‘radi. Asl dori 95 000, foydasi 14 000. Analog 28 000, foydasi 5 000. Tarkibi bir xil.",
 g("Ikkalasini ko‘rsatib, tarkibi bir xilligini o‘zim aytaman",[1,10,13],"Uzoq muddatli ishonch","9 000 yo‘qotdingiz, lekin oila butun dorisini endi faqat sizdan oladi."),
 b("“Analog kuchsizroq” deb aslini sotaman, bemorga ham sifatlisi yaxshi",[4,3,-14],"Yolg‘on maslahat","Mijoz uyda internetdan tekshirdi va mahalla chatiga yozdi."),
 m("So‘raganini jim beraman",[1,2,2],"Neytral xizmat","Halol, lekin mijoz sizni maslahatchi emas, sotuvchi deb eslab qoldi."));
A("Optika","Ko‘z tekshiruvi 60 000 so‘m. Tekshirtirganlarning 65% i ko‘zoynakni sizdan oladi, foyda 220 000. Kuniga atigi 5 kishi keladi.",
 g("Tekshiruvni 1-kursdagi talabalar va haydovchilarga bepul qilaman",[4,14,8],"Eshikni ochuvchi taklif","60 000 dan voz kechib, har tekshiruvdan o‘rtacha 143 000 topdingiz."),
 m("Tekshiruvni hammaga bepul qilaman",[1,18,2],"Cheklovsiz bepul","Navbat to‘ldi, lekin yarmi faqat bepuli uchun kelgan edi va shifokor charchadi."),
 b("Tekshiruvni 100 000 qilaman: qiymati oshsin va bekorga keladiganlar kamaysin",[1,-10,-2],"Noto‘g‘ri joyda foyda izlash","Tekshiruv foydasi oshdi, lekin ko‘zoynak savdosining eshigi yopildi."));
/* GO'ZALLIK */
A("Ayollar go‘zallik saloni","Eng zo‘r ustangiz mijozlarning 40% ini olib keladi va ulushini 50% dan 65% ga oshirishni so‘rayapti. Aks holda ketadi.",
 g("55% beraman va shogird tayyorlasa, shogirddan ham ulush va'da qilaman",[2,6,8],"Manfaatni bog‘lash","Usta qolib, o‘z o‘rnini bosadigan odam tayyorladi. Qaramlik yarim yilda kamaydi."),
 b("65% beraman, uni yo‘qotib bo‘lmaydi",[-6,4,-4],"Bosimga yon berish","Ikki haftada qolgan ustalar ham 65% so‘radi."),
 m("Rad etaman: hech kim salondan katta emas",[1,-20,-3],"Qat'iylik","Usta ketdi va mijozlar bazasini telefonida olib ketdi.",["q>69",[3,-6,3],"good","Ishonch yuqori edi: mijozlarning ko‘pi ustaga emas, salonga sodiq ekan."]));
A("Barbershop","Mijozlar o‘rtacha 5 haftada keladi. Agar 4 haftada kelsa, yillik savdo 25% oshadi. Narx 70 000.",
 g("Soch olishdan keyin darhol 4 hafta keyingi vaqtni yozib qo‘yamiz",[5,12,5],"Odat yaratish","Qaror oldindan qabul qilindi. Yana 25% savdo uchun bitta ham yangi mijoz kerak bo‘lmadi."),
 b("10-tashrif bepul kartasini chiqaraman: tekin tashrif uchun ko‘proq kelishadi",[-2,5,2],"Uzoq mukofot","10-tashrif bir yildan keyin keladi: hech kim shu uchun tezroq kelmadi, doimiylar esa bepul oldi."),
 m("5 haftadan oshganlarga eslatma yuboraman",[2,6,2],"Kechikkan eslatma","Foydasi bor, lekin eslatma 5-haftadan keyin bordi, oraliq qisqarmadi."));
A("Manikyur studiyasi","Har kuni 3 ta mijoz yozilib kelmaydi, bu oyiga 9 mln yo‘qotish. Avans so‘rasangiz, yangi mijozlar qochishidan qo‘rqasiz.",
 g("Avansni faqat bir marta kelmay qolganlardan so‘rayman",[4,6,7],"Moslashtirilgan qoida","Halol mijozlar sezmadi ham. Kelmaydiganlar kuniga 3 tadan 1 taga tushdi."),
 m("Hammadan 30 000 avans olaman",[4,-10,-2],"Umumiy qoida","Bo‘sh vaqt qolmadi, lekin yangi mijozlarning bir qismi yozilmay ketdi."),
 b("Bir vaqtga ikki kishini yozaman, biri baribir kelmaydi, bo‘sh o‘tirgan ustadan ko‘ra yaxshi",[3,4,-14],"Ortiqcha yozish","Uchinchi kuni ikkalasi ham keldi. Biri kutib, efirga chiqdi."));
A("Kosmetolog","Mijoz “darhol natija” uchun kuchli piling so‘rayapti. Terisi ta'sirchan, xavf bor. Rad etsangiz, qo‘shni salon qilib beradi.",
 g("Xavfini tushuntirib, kichik joyda sinov va 3 bosqichli yumshoq kurs taklif qilaman",[4,5,12],"Mutaxassis obro‘si","Mijoz birinchi marta “yo‘q” degan kosmetologni ko‘rdi va kursga yozildi."),
 b("Xohlaganini qilaman, tilxat yozdirib olaman: baribir boshqasi qilib beradi-ku",[4,0,-16],"Javobgarlikni ag‘darish","Tilxat qizargan yuz suratidan himoya qilmadi."),
 m("Rad etib, dermatologga yuboraman",[-1,-4,7],"Ehtiyotkorlik","To‘g‘ri ish, lekin muqobil taklif bo‘lmagani uchun mijoz boshqa joyga ketdi."));
A("Fitnes zal","Yillik abonement 3 mln, oylik 400 000. Odamlar yillikni oladi, 2 oydan keyin kelmay qo‘yadi va hech kimga tavsiya qilmaydi.",
 g("Birinchi 30 kunda 8 marta kelganga murabbiy bilan bepul reja tuzaman",[3,12,10],"Boshlang‘ich odat","Birinchi oyda odat qilgan mijoz yil bo‘yi keladi va do‘stini ham olib keladi."),
 b("Kelmagani yaxshi: zal bo‘sh, pul esa to‘langan, yangi a'zo topishga kuch sarflayman",[4,-14,-6],"Qisqa foyda","Keyingi yil atigi 11% yangiladi. Har yili hammasini noldan yig‘asiz."),
 m("Yillikka 2 oy bepul muzlatish qo‘shaman",[0,5,4],"Qulaylik","Mijozlar xursand, lekin muzlatganlarning ko‘pi qaytmadi."));
A("Yoga studiyasi","Bepul birinchi darsga oyiga 80 kishi keladi, 6 tasi abonement oladi. Pullik (50 000) sinov qilganingizda 25 kishi keldi va 9 tasi oldi.",
 g("Pullik sinovni qoldiraman",[4,6,5],"Sifatli mijozni saralash","Kamroq odam keldi, lekin abonement 6 dan 9 ga chiqdi va murabbiy bekor charchamadi."),
 b("Bepulga qaytaman: 80 kishi 25 dan ko‘p, ko‘proq odam ko‘rsa, ko‘proq yoziladi",[-2,8,-3],"Ko‘p songa aldanish","Zal to‘la, kassa bo‘sh: qatnashuvchi ko‘p, mijoz kam."),
 m("Bepul, lekin faqat do‘sti bilan kelganga",[0,9,2],"Shartli bepul","Odam ko‘paydi, lekin ikkitasi ham bepul uchun kelgan bo‘lib chiqdi."));
A("Massaj saloni","10 martalik kurs 2 mln, bittasi 250 000. Kurs olganlarning yarmi 4–5 martadan keyin kelmaydi va qolgan pulini qaytarishni so‘raydi.",
 g("6 martalik kurs qo‘shib, 3-seansda natijani birga o‘lchayman",[4,8,9],"Oraliq natija","Odam natijasini raqamda ko‘rdi va kursni oxirigacha oldi."),
 b("Shartnomaga “pul qaytarilmaydi” deb yozaman, kurs olganlar shunda oxirigacha keladi",[4,-10,-13],"Qattiq shart","Pul qoldi, lekin sharhlarda aynan shu band muhokama qilindi."),
 m("Qolganini hech savolsiz qaytaraman",[-5,3,8],"To‘liq qaytarish","Obro‘ oshdi, lekin nega tashlab ketishayotgani noma'lumligicha qoldi."));
A("Sauna va hammom","Dam olish kunlari navbat, ish kunlari bo‘sh. Isitish xarajati esa har kuni bir xil: 700 000.",
 g("Seshanba va payshanbani sport zallari a'zolari uchun oylik obunaga beraman",[5,12,3],"Bo‘sh quvvatni sotish","Shanba mijozlari o‘zgarmadi, bo‘sh kunlar isitish pulini oqladi."),
 m("Ish kunlari ikki kun yopaman",[3,-5,-1],"Xarajatni kesish","1,4 mln tejaldi, lekin qayta isitish uning yarmini yedi."),
 b("Dam olish kunlari narxini tushiraman, odamlar rozi bo‘lsin, mijozni xursand qilish birinchi o‘rinda",[-5,8,-3],"Teskari narx","Navbat uzaydi, foyda kamaydi, ish kunlari esa bo‘shligicha qoldi."));
A("Tatu studiyasi","19 yoshli yigit bo‘yniga katta yozuv qildirmoqchi, puli tayyor: 2,5 mln. Gapidan kecha qiz do‘sti bilan ajrashgani bilinib turibdi.",
 g("Bir haftaga eskiz va avans olaman, fikri o‘zgarmasa, qilaman",[2,5,12],"Kelajakdagi pushaymonni oldini olish","U eskizni o‘zgartirdi va qo‘liga qildirdi. Keyin uchta do‘stini olib keldi."),
 b("Voyaga yetgan, o‘zi biladi: bugun qilaman, rad etsam, ko‘chadagi ustaga boradi",[5,2,-11],"Impulsni sotish","Bir oydan keyin “nega to‘xtatmadingiz” degan video chiqdi."),
 m("Bo‘yinga umuman qilmayman deb rad etaman",[-1,-4,5],"Qat'iy chegara","Obro‘ saqlandi, lekin u ertasiga boshqa studiyaga bordi."));
A("Kipriklar studiyasi","Yangi usta mijozlari 2 haftada qaytadi, sizniki 3 haftada. Yangi usta “mijozlar meni ko‘proq yaxshi ko‘radi” deyapti.",
 g("Uning ishini 10 kundan keyin tekshiraman: balki kiprik erta tushayotgandir",[2,5,10],"Raqamning sababini tekshirish","Shunday ekan: ular mehrdan emas, tuzattirgani kelgan. Vaqtida tuzatdingiz."),
 b("Unga ko‘proq mijoz va bonus beraman, 2 haftada qaytish zo‘r ko‘rsatkich",[1,-9,-12],"Raqamni noto‘g‘ri o‘qish","Tez-tez kelish sifat belgisi emas edi. Shikoyatlar bir oydan keyin portladi."),
 m("Unga hech narsa demay, natijani kuzataman",[0,-3,-3],"Kutish","Muammo yana bir oy davom etdi."));
})();
