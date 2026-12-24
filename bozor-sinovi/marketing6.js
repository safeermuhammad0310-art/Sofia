/* MARKETING, 6-to'plam: soha vaziyatlari. N(soha, bizneslar yoki 0, savol, vaziyat, ...javoblar). Tuzilishi marketing5.js dagidek. */
(function(){const O=(z,t,f,k,w)=>{const o=[t,f,z,k,w];o.dressed=1;o.rw=1;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const S=window.MKS=window.MKS||{},N=(k,B,q,s,...o)=>{const x={s,q,rot:1,hard:1,mk:1,o};if(B)B[0]==='!'?x.bx=B.slice(1).split(','):x.b=B.split(',');(S[k]=S[k]||[]).push(x)};
/* ---------- OVQAT ---------- */
N('ovqat','Kofexona,Choyxona','Kun bo‘yi o‘tiradiganlar bilan nima qilasiz?',"Noutbuk bilan kelib, bitta ichimlik olib, 5 soat o‘tiradiganlar stollarning yarmini egallaydi. Tushda esa oilalar joy topolmay ketadi.",
 g("Ishlash uchun alohida burchak va tushlikkacha “ish paketi” ochaman",[6,10,8],"Mijozlarni ajratish","Noutbukchilar ham, oilalar ham o‘zinikini topdi. Ikkalasi endi bir-biriga xalaqit bermaydi."),
 b("Rozetkalarni yopib, internetni o‘chiraman: shundan keyin ular o‘zi tushunib, joyni bo‘shatadi",[2,-10,-9],"Jimgina haydash","Ketishdi. Va qaysi kofexonada rozetka borligini hammaga yozishdi."),
 m("Har soatga bitta buyurtma shart deb yozib qo‘yaman",[4,-4,-5],"Qat’iy qoida","Pul tushdi. Yozuvni esa mehmonlar ham o‘qib, soatiga qaradi."),
 m("Yana 6 ta stol qo‘yaman, hammaga yetsin",[-5,5,-2],"Joy ko‘paytirish","Oltitasini ham ertalab noutbuklar egalladi."));
N('ovqat','Restoran,Osh markazi,Shashlikxona,Choyxona','Bu nonushtani kimga sotasiz?',"Eshigingiz soat 11 da ochiladi. Yoningizdagi ko‘chadan har kuni ertalab 7 dan 9 gacha 1 500 kishi ishga o‘tadi, hech qayerda ochiq joy yo‘q.",
 g("Bitta issiq taomni eshikdan, 1 daqiqada beraman",[6,14,6],"Bo‘sh vaqtga kirish","Zal yopiq edi, kassa esa ishladi. Ertalabkilar tushda ham sizni esladi."),
 b("Butun menyu bilan soat 7 da ochaman: odam xohlaganini tanlasin, kichik tanlov uyat",[-9,5,-4],"Ortiqcha yuk","Oshxona 6 da turdi. Shoshgan odam esa menyu varaqlamadi."),
 m("Ertalabki yo‘lovchilarga tushlik kuponini tarqataman",[-1,6,2],"Kupon","30 tasi tushda keldi. 1 500 kishi esa och o‘tib ketaverdi."),
 m("Kechqurun 2 soat uzoqroq ishlayman",[2,4,1],"Boshqa vaqt","Kechqurun raqiblar ham ochiq edi."));
N('ovqat','Pitsa va fastfud,Yetkazib berish oshxonasi,Somsaxona','Ofislarga qanday kirasiz?',"Bitta ofisdan har kuni 6 kishi alohida-alohida buyurtma beradi. Har biriga alohida yetkazish, alohida quti, alohida qo‘ng‘iroq.",
 g("Ofisga bitta umumiy buyurtma havolasi va yettinchi porsiyani sovg‘a qilaman",[7,12,7],"Guruh buyurtmasi","Yettinchi kishini topish uchun ular o‘zi qo‘shni xonaga kirdi."),
 b("Alohida buyurtmalarga yetkazish haqini oshiraman: xarajatimni kim qilsa, o‘sha to‘lasin",[3,-9,-6],"Jazo narxi","Endi oltovi boshqa joydan, birga buyurtma qiladi."),
 m("Shu ofis yoniga kichik nuqta ochaman",[-9,9,2],"Yaqinlashish","Oltitasi bor edi, qolgan 40 xodim esa uydan ovqat olib kelar ekan."),
 m("Oltitasiga ham 10% chegirma beraman",[-3,5,2],"Chegirma","Xursand. Lekin hali ham oltita quti va oltita qo‘ng‘iroq."));
N('ovqat','Qandolat va tort sexi,Nonvoyxona','Bu buyurtmachini qanday qaytarasiz?',"Mijoz tortni yiliga bir marta, bolasining tug‘ilgan kuniga oladi. Sizda 2 100 ta sana yozilgan daftar bor, hech kim ochmaydi.",
 g("Tug‘ilgan kundan 10 kun oldin o‘tgan yilgi tort suratini yuboraman",[3,15,11],"Sana bilan eslatma","“Bu yil nechta sham?” degan bitta savolga 10 tadan 6 tasi javob yozdi."),
 b("Hammaga bir xil aksiya xabarini har dushanba yuboraman: qachondir tug‘ilgan kuniga to‘g‘ri keladi",[1,-3,-9],"Tasodifga otish","Tug‘ilgan kunigacha ko‘pi sizni bloklab bo‘lgan edi."),
 m("Bayram kuni ertalab tabriklayman",[0,3,6],"Kechikkan tabrik","Tabrik yoqdi. Tort esa kechqurun boshqa joydan olingan edi."),
 m("Ikkinchi tortga chegirma kartasi beraman",[-1,5,2],"Karta","Karta bir yildan keyin topilmadi."));
N('ovqat','To‘yxona','Kunduzgi bo‘sh zalni nima qilasiz?',"To‘ylar faqat kechqurun. Kunduzi 400 kishilik zal bo‘sh, chiroq va ijara esa ishlab turibdi. Oyiga 25 kun shunday.",
 g("Kunduzini yubiley, fotiha va kompaniya tadbirlariga alohida nom bilan sotaman",[10,9,5],"Bo‘sh vaqtni alohida mahsulot qilish","Kechqurungi narxga tegmadingiz. Kunduzi esa butunlay boshqa mijoz keldi."),
 b("Kunduzgi to‘yga 60% chegirma e’lon qilaman: katta chegirma hamma joyda ishlaydi, bu yerda ham",[-4,3,-10],"Asosiy mahsulotni arzonlashtirish","Kunduzi hech kim to‘y qilmadi. Kechqurungilar esa 60% so‘ray boshladi."),
 m("Zalni o‘yin maydoniga ijaraga beraman",[5,1,-6],"Tez pul","Pul tushdi. Kelin-kuyov esa zalni tennis stollari bilan ko‘rdi."),
 m("Kunduzi zalni ko‘rsatish uchun ochiq eshik kuni qilaman",[-1,7,5],"Ochiq eshik","Yaxshi. Lekin 25 kundan bittasi band bo‘ldi."));
N('ovqat',0,'Bu tanqidchiga nima deysiz?',"Mashhur ovqat sharhlovchisi yashirincha kelib, “mazali, lekin kutish cho‘zildi” deb 5 dan 3 qo‘ydi. 70 ming kishi o‘qidi. Kutish haqida u haq.",
 g("Kutish vaqtini eshikka yozib boraman: “Bugun 11 daqiqa”",[1,10,12],"Kamchilikni ochiq o‘lchash","Uch haftadan keyin u yana keldi. Bu safar soatini chiqarib o‘tirdi va kulib qo‘ydi."),
 b("Uni keyingi safar tekin mehmon qilaman: yaxshi kutib olsak, sharhini ham to‘g‘rilab qo‘yadi",[-3,-2,-13],"Sharhni sotib olish","Taklifingizni ham sharhiga qo‘shib qo‘ydi."),
 m("“Mazali” degan qismini reklamaga olaman",[0,6,-3],"Yarim iqtibos","Odamlar to‘lig‘ini topib, tagiga yozib qo‘ydi."),
 m("Yana ikki oshpaz olaman, tezroq bo‘lsin",[-7,4,5],"Quvvat oshirish","Tezlashdi. Buni 70 ming kishi esa bilmaydi."));
/* ---------- ONLAYN ---------- */
N('onlayn',0,'Qaytarish qoidasini qanday yozasiz?',"Qaytarish muddati 3 kun va mayda harfda yozilgan. Savatini tashlab ketganlarning uchdan biri “yoqmasa-chi?” deb yozadi. Aslida atigi 4% qaytaradi.",
 g("30 kun qilib, buni eng katta harfda yozaman",[3,13,11],"Xavfni o‘ziga olish","Qaytarish 5% bo‘ldi, sotuv esa 28% oshdi. Muddat uzun bo‘lsa, odam shoshmaydi va unutadi."),
 b("Qoidani yashirincha qoldirib, shoshiltiruvchi sanagich qo‘yaman: o‘ylashga vaqt qolmasin",[4,5,-12],"Bosim bilan sotish","Sotildi. 3-kuni esa “qaytaring” degan 40 ta xabar keldi."),
 m("Qaytarishni butunlay taqiqlab, narxni 10% tushiraman",[-2,3,-7],"Arzon, lekin qaytmaydi","Arzonini qidirganlar oldi. Ikkilanganlar umuman olmadi."),
 m("Har buyurtmaga menejer qo‘ng‘iroq qilib, tushuntiradi",[-3,4,3],"Qo‘ng‘iroq","Tinchlandi. Yarmi esa notanish raqamni ko‘tarmadi."));
N('onlayn','Ayollar kiyimi,Erkaklar kiyimi,Bolalar kiyimi,Kosmetika,Aksessuar va zargarlik','Kimni suratga olasiz?',"Suratlaringizda professional model. Mijozlar esa eng ko‘p “buni oddiy odamda ko‘rsa bo‘ladimi?” deb so‘raydi. Kuniga 15 marta.",
 g("Mijozlarim suratini so‘rab, har mahsulot tagiga qo‘yaman",[2,14,9],"Mijoz surati bilan isbot","Modelda chiroyli edi. Qo‘shni ayolda esa haqiqiy."),
 b("Yanada mashhurroq model topaman: suratga havas qilgan odam savol bermaydi, sotib oladi",[-10,5,-3],"Orzuni qimmatlashtirish","Suratga havas qilishdi. “O‘ziga yarashibdi” dedi va sahifani yopishdi."),
 m("O‘zim va jamoam kiyib, suratga tushamiz",[1,7,4],"Jamoa modeli","Samimiy chiqdi. Hammangiz bir xil bo‘ydasiz-da."),
 m("O‘lcham jadvalini kattaroq qilib qo‘yaman",[0,3,2],"Jadval","Raqam bor. “Menda qanday turadi?” degan savol esa qoldi."));
N('onlayn','Uzum Market sotuvchisi,Xitoydan mahsulot keltiruvchi,Uy tekstili,Sport ozuqasi','Bozor ichidagi raqibdan qanday ajralasiz?',"Marketpleysda sizning mahsulotingizni yana 38 ta sotuvchi sotadi. Surat bir xil, narx farqi 2 ming. Xaridor eng arzonini bosadi.",
 g("To‘plamga kichik qo‘shimcha qo‘shib, solishtirib bo‘lmaydigan qilaman",[6,12,7],"Taqqosdan chiqish","38 ta bir xil mahsulot yonida bitta boshqacha turibdi. Bu sizniki."),
 b("Narxni har kuni eng arzonidan ming so‘m past qilib boraman: ko‘p sotilsa, foyda aylanmadan chiqadi",[-11,10,-3],"Tubiga poyga","38 kishining hammasi xuddi shu rejani o‘qigan ekan."),
 m("Reklamaga pul to‘lab, tepaga chiqaman",[-6,9,0],"Pullik joy","Tepada turdingiz. Yonida esa 2 ming arzoni turibdi."),
 m("Suratni chiroyliroq olaman",[-1,6,3],"Yangi surat","Bir hafta ajralib turdi. Keyin 6 ta sotuvchi suratingizni ko‘chirdi."));
N('onlayn','Qo‘l mehnati buyumlari,Aksessuar va zargarlik','Kutish vaqtini qanday sotasiz?',"Har buyum 9 kunda tayyor bo‘ladi. Raqibda “ertaga qo‘lingizda”, zavodniki. Mijozlarning yarmi 9 kunni eshitib, yozishni to‘xtatadi.",
 g("Har uch kunda ishlanish suratini yuboraman, ismini yozib",[2,11,12],"Kutishni hikoyaga aylantirish","9 kun kutish emas, 9 kunlik serial bo‘ldi. Oxirgi qismi pochtada keldi."),
 b("“3 kunda tayyor” deb yozaman, buyurtmani olgach, sababini tushuntirib uzaytiraman",[4,3,-15],"Yolg‘on muddat","To‘rtinchi kuni hamma bir xil savol berdi. Beshinchi kuni pulini so‘radi."),
 m("Oldindan yasab, omborga yig‘ib qo‘yaman",[-7,8,-3],"Omborga ishlash","Tez bo‘ldi. “Aynan men uchun” degan gap esa yo‘qoldi."),
 m("Kutganlarga 15% chegirma beraman",[-4,6,-2],"Kutish chegirmasi","Kutishdi. Demak, kutish yomon narsa ekan-da, degan xulosa bilan."));
N('onlayn',0,'Bu xaridorga qanday javob berasiz?',"Birinchi xaridga kelganlarning 70% i chegirma kodi bilan oladi va qaytmaydi. Kod tugasa, boshqa do‘konning kodini topadi.",
 g("Kodni ikkinchi xaridga ko‘chiraman",[5,8,6],"Mukofotni qaytishga bog‘lash","Kod ovchilari ketdi. Qolganlar esa ikkinchi marta kelish uchun sabab oldi."),
 b("Kodni 10% dan 25% ga oshiraman: shunda boshqa do‘kon kodini qidirishga hojat qolmaydi",[-11,13,-5],"Kod qaramligi","Endi ular 25% ga ham faqat bir marta keladi."),
 m("Hamma kodni bekor qilaman",[4,-9,1],"Kesib tashlash","Foyda tozalandi. Yangi odam ham kamaydi."),
 m("Kod o‘rniga bepul yetkazish qilaman",[-2,7,3],"Almashtirish","Yoqdi. Lekin bu ham faqat birinchi safarga sabab bo‘ldi."));
N('onlayn',0,'Direktdagi bu odamga nima yozasiz?',"Xaridorlarning 30% i xariddan oldin ovozli xabar yuboradi: uzun, chalkash, ba’zan bolasi yig‘layotgan paytda. Menejer hammasiga matn bilan javob beradi.",
 g("Ovozga ovoz bilan, ismini aytib javob beramiz",[1,11,12],"Mijoz tilida gapirish","Matnni robot ham yozadi. Ismi aytilgan ovozdan keyin esa yarmi darrov buyurtma berdi."),
 b("“Iltimos, matn bilan yozing” degan avtomatik javob qo‘yaman: tartib bo‘lsa, tezroq ishlaymiz",[0,-10,-8],"O‘ziga qulay tartib","Bolasi yig‘layotgan ona yozib o‘tirmadi."),
 m("Ovozni matnga aylantiradigan dastur olaman",[-2,4,2],"Dastur","Menejerga oson bo‘ldi. Mijoz esa buni sezmadi."),
 m("Eng ko‘p savollarga tayyor javoblar yozaman",[0,5,1],"Tayyor javob","Tezlashdi. Bola haqida gapirgan onaga ham “narxi 90 ming” deb javob ketdi."));
/* ---------- CHAKANA ---------- */
N('chakana','Minimarket,Dorixona','Yangi gipermarketga qarshi nimani sotasiz?',"Mahallangizga gipermarket ochildi: narxi 7% arzon, tanlovi 20 barobar. Odamlar dam olish kuni o‘shandan oladi, sizdan esa faqat non va shakar.",
 g("Haftaning o‘rtasida unutilgan 40 ta narsani eshikka eng yaqin qo‘yaman",[4,10,7],"O‘z o‘yinini topish","Unga haftalik savatni qoldirdingiz. Haftaning qolgan olti kuni sizniki."),
 b("Tanlovni ikki barobar ko‘paytiraman: odam hamma narsani bitta joydan olishni yaxshi ko‘radi",[-13,2,-1],"Kattaning o‘yini","20 barobar ko‘p emas, 10 barobar kam bo‘ldi. Muddati o‘tgani esa ko‘p."),
 m("Narxni unikiga tenglashtiraman",[-9,7,1],"Narxni tenglash","U ulgurji oladi, siz esa undan qimmatga."),
 m("Uygacha tekin yetkazib beraman",[-4,8,6],"Yetkazish","Buvilar xursand. Bitta non uchun ham 4-qavatga chiqyapsiz."));
N('chakana','Kitob do‘koni,O‘yinchoq do‘koni,Gul do‘koni','Sovg‘a izlaganga qanday yordam berasiz?',"Xaridorlarning yarmi boshqa odamga sovg‘a oladi. Ular 25 daqiqa aylanib, “nima yoqishini bilmayman” deb, hech narsasiz chiqadi.",
 g("Javonlarni odamga qarab bo‘laman: “Hamma narsasi bor otaga”",[3,14,9],"Xaridor savoliga ko‘ra terish","Tovar o‘sha, javon o‘sha. Faqat yozuv endi savolga javob beradi."),
 b("Har xaridorga sotuvchi biriktiraman, to‘xtovsiz taklif qilib tursin: e’tibor hech qachon ko‘p bo‘lmaydi",[-5,-4,-6],"Ortiqcha e’tibor","“Shunchaki qarayapman” degan gap kuniga 60 marta aytildi."),
 m("Sovg‘a kartalari chiqaraman, o‘zi tanlasin",[3,6,1],"Sovg‘a kartasi","Qulay. Lekin karta bergan odam biroz uyaldi."),
 m("Eng ko‘p sotilgan 10 ta narsani stolga qo‘yaman",[2,7,3],"Mashhurlar stoli","Yordam berdi. Otasiga ham, singlisiga ham bir xil narsa olishdi."));
N('chakana','Mebel salon,Uy-ro‘zg‘or texnikasi,Qurilish mollari do‘koni','Er-xotin tortishuvini nima qilasiz?',"Kuzatdingiz: katta xaridlarning yarmi do‘kon o‘rtasida buziladi. Xotini rang tanlaydi, eri narxni ko‘radi, tortishib, ikkalasi ham chiqib ketadi.",
 g("Biriga qulaylik, biriga hisob-kitob yozilgan bitta varaq beraman",[4,12,9],"Har qaror qiluvchiga o‘z dalili","Uyda varaqning ikki tomonini o‘qishdi. Ertasi kuni birga kelishdi, tortishmasdan."),
 b("Pulni kim to‘lasa, o‘sha bilan gaplashaman: qarorni to‘laydigan odam qabul qiladi",[1,-8,-9],"Noto‘g‘ri odam","Pulni eri to‘laydi. “Yo‘q” ni esa xotini aytdi."),
 m("Tortishganlarga choy beraman, tinchlansin",[-1,3,5],"Choy","Tinchlanishdi, choy ichib, o‘ylab ko‘ramiz deb ketishdi."),
 m("Shu kunning o‘zida olsa, 5% chegirma qilaman",[-2,6,-3],"Shoshiltirish","Ba’zilari oldi. Uyda tortishuv davom etdi."));
N('chakana','Optika,Telefon do‘koni,Uy-ro‘zg‘or texnikasi','Kafolat muddati tugagan mijozga nima deysiz?',"Kafolat tugagandan 9 kun keyin mahsulot buzildi. Qoida bo‘yicha tuzatish pulli, 300 ming. Mijoz 6 yildan beri sizdan oladi.",
 g("Tekin tuzatib, chekiga “kafolat tugagan, lekin siz bizniki” deb yozaman",[-2,7,15],"Qoidadan yuqori turish","300 ming ketdi. Chek surati esa uchta oilaviy guruhda aylandi."),
 b("Qoidani muloyim tushuntiraman: bitta odamga istisno qilsak, ertaga hamma shuni so‘raydi",[3,-7,-12],"Qoidaga yashirinish","9 kun haqida u hammaga aytdi. 6 yil haqida ham."),
 m("Yarmini o‘zimiz, yarmini u to‘laydi",[0,1,3],"Yarim-yarim","Rozi bo‘ldi. Hikoya qilib aytadigan narsa bo‘lmadi."),
 m("Yangi mahsulotga 10% chegirma taklif qilaman",[1,-3,-6],"Yangisini sotish","“Bunisi 9 kun ham chidamabdi-ku”, dedi."));
N('chakana',0,'Bo‘sh javonni nima bilan to‘ldirasiz?',"Eng ko‘p so‘raladigan mahsulotingiz 6 kunga tugab qoldi. Kuniga 30 kishi so‘raydi, “yo‘q” degan javobni eshitib, eshikdan qaytadi.",
 g("Telefonini yozib olib, kelgan kuni birinchi xabar beraman",[3,11,9],"Yo‘qni navbatga aylantirish","180 ta raqam yig‘ildi. Tovar kelgan kuni tushgacha yarmi sotildi."),
 b("Bo‘sh joyga boshqa mahsulotni terib, yo‘qligini sezdirmayman: bo‘sh javon do‘kon uchun uyat",[0,-9,-7],"Yo‘qni yashirish","Odamlar topolmay, siz uni endi sotmaysiz deb o‘ylab, raqibga o‘rgandi."),
 m("O‘xshashini 15% arzon taklif qilaman",[-2,5,1],"O‘rniga boshqasi","Yarmi oldi. Yarmi “menga aynan o‘shanisi kerak” dedi."),
 m("Eshikka “6 kundan keyin keladi” deb yozaman",[0,2,4],"E’lon","Halol. Ammo 6 kundan keyin kuniga 30 kishi emas, 12 kishi keldi."));
N('chakana','Gul do‘koni','Erkak xaridorni qanday xotirjam qilasiz?',"Erkaklar gul olgani kirib, eshik oldida ikkilanadi: qaysi gul nimani bildirishini bilmaydi, so‘rashga uyaladi va eng yaqin turganini oladi.",
 g("Gullarni sababiga ko‘ra yozaman: “Kechirim”, “Birinchi uchrashuv”, “Shunchaki”",[4,14,9],"Tanlovni holatga bog‘lash","“Shunchaki” eng ko‘p sotildi. “Kechirim” esa eng qimmatiga."),
 b("Har gulga lotincha nomi, navi va kelib chiqqan davlatini yozaman: ma’lumot ko‘p bo‘lsa, tanlash oson",[-2,1,-1],"Keraksiz ma’lumot","U endi “Rosa hybrida” nimaligini ham bilmasligini bildi."),
 m("Sotuvchi har erkakka o‘zi yaqinlashadi",[0,5,-1],"Yaqinlashish","Yarmiga yordam berdi, yarmi esa uyalib, tezroq chiqib ketdi."),
 m("Bitta tayyor “universal” guldasta qilaman",[2,8,1],"Bitta tanlov","Oson. Lekin to‘yga ham, kasalxonaga ham o‘sha ketdi."));
/* ---------- GO'ZALLIK ---------- */
N('gozallik','Ayollar go‘zallik saloni,Barbershop,Manikyur studiyasi,Kosmetolog,Kipriklar studiyasi','Bekor qilinadigan bronni nima qilasiz?',"Har 10 ta brondan 3 tasi oxirgi soatda bekor bo‘ladi. Usta bo‘sh o‘tiradi, navbat kutganlar esa bu haqda bilmaydi.",
 g("“Bugun bo‘shadi” ro‘yxatini ochaman: birinchi javob bergan oladi",[5,11,7],"Bo‘sh joyni hodisaga aylantirish","Bo‘shagan soat 4 daqiqada to‘ladi. Ba’zilar endi aynan shu xabarni kutadi."),
 b("Bekor qilganlardan to‘liq summani ushlab qolaman: vaqtning ham narxi borligini tushunishsin",[4,-11,-10],"Jarima","Bekor qilish to‘xtadi. Bron qilish ham."),
 m("Bir kun oldin eslatma yuboraman",[1,4,4],"Eslatma","3 tadan 2 tasi kamaydi. Uchinchisi esa hali ham bo‘sh."),
 m("Har soatga ikki kishini yozaman, biri baribir kelmaydi",[3,2,-12],"Ortiqcha bron","Shanba kuni ikkalasi ham keldi."));
N('gozallik','Fitnes zal,Yoga studiyasi','Yangi kelgan uyatchanga nima taklif qilasiz?',"So‘rov: kelmaydiganlarning 60% i “avval ozroq ozib, keyin boraman” deydi. Reklamangizda esa mushakli, terlagan modellar.",
 g("“Birinchi oy: faqat yangilar soati” degan guruh ochaman",[4,15,10],"Kirish to‘sig‘ini olish","U yerda hamma bir xil qo‘rqib keldi. Oy oxirida esa bir-birini ismi bilan chaqirdi."),
 b("Yanada kuchli natijalar suratini qo‘yaman: odam orzusini ko‘rsa, qo‘rquvi yo‘qoladi",[-3,-2,-6],"Qo‘rquvni kuchaytirish","Orzusini ko‘rdi. Va avval yana 5 kilo ozib kelishga qaror qildi."),
 m("Birinchi haftani tekin qilaman",[-2,8,2],"Tekin hafta","Narx to‘siq emas edi. Kelganlar oyna oldida turmadi."),
 m("Uyda mashq qilish videolarini tarqataman",[0,6,5],"Uy mashqlari","Foydali. Ko‘plari uyda qolib, sizga rahmat aytdi."));
N('gozallik','Barbershop,Ayollar go‘zallik saloni,Manikyur studiyasi','Usta ketsa, mijozi qolishi uchun nima qilasiz?',"Eng zo‘r ustangiz ketsa, mijozlarning 60% i ham u bilan ketadi: ular salonni emas, ustani biladi. Usta ham buni biladi.",
 g("Mijoz tarixi va didini salon kartasida yuritaman, ikki usta biladi",[-1,6,10],"Bilimni brendga ko‘chirish","Usta ketdi. Yangi usta esa “odatdagidek, chap tomoni qisqaroqmi?” deb so‘radi."),
 b("Mijozlar bilan gaplashishni taqiqlayman: usta ishini qilsin, munosabat salonniki bo‘lsin",[0,-12,-11],"Munosabatni taqiqlash","Jim salonda hech kim gaplashmadi. Mijoz ham boshqa gapirmadi: kelmadi."),
 m("Ustaga katta maosh berib, ushlab turaman",[-8,3,2],"Maosh bilan ushlash","Qoldi. Har olti oyda yana gaplashadigan bo‘ldingiz."),
 m("Reklamada faqat salon nomini ko‘rsataman",[-2,1,-1],"Nomni oldinga chiqarish","Nom katta yozildi. Bron qilganlar esa “Dilfuza opaga” deb yozdi."));
N('gozallik','Massaj saloni,Sauna va hammom,Yoga studiyasi','Buni kimga, qachon sotasiz?',"Mijozlar sizdan chiqib, “har hafta kelaman” deydi. Keyingi tashrifgacha o‘rtacha 74 kun o‘tadi. Kelganda yana o‘sha gapni aytadi.",
 g("Chiqishda, hali yengil turganda, keyingi kunni birga belgilayman",[4,13,8],"Eng yaxshi lahzada so‘rash","74 kun 19 ga tushdi. Yengil odam oson rozi bo‘ladi."),
 b("Bir hafta o‘tgach, reklama xabarini yuboraman: shu paytda charchab, o‘zi ham eslab qoladi",[0,2,-3],"Noto‘g‘ri payt","Charchagan odam charchaganidan xabarni ham o‘qimadi."),
 m("10 martalik abonementga 30% chegirma beraman",[5,6,-1],"Abonement","Olishdi. Ko‘pi uchinchisidan keyin sumkasida qoldi."),
 m("Har kelganga kichik sovg‘a beraman",[-3,4,4],"Sovg‘a","Yoqdi. Sovg‘a uchun esa hech kim 74 kunni qisqartirmadi."));
N('gozallik','Tatu studiyasi,Kosmetolog,Kipriklar studiyasi','Arzoniga ketayotganlarga nima deysiz?',"Uyda ishlaydigan ustalar sizdan uch barobar arzon. Oyiga 7 kishi o‘sha yerda buzilgan ishni tuzatish uchun sizga keladi.",
 g("“Tuzatish narxi” ro‘yxatini e’lon qilaman, hech kimni yomonlamay",[4,11,11],"Arzonning haqiqiy narxi","Ro‘yxatni o‘qigan odam hisoblab ko‘rdi: arzoni eng qimmati ekan."),
 b("Buzilgan ishlar suratini uy ustalarining ismi bilan chiqaraman: xalq bilishi kerak",[0,3,-13],"Odamni sharmanda qilish","Bitta usta sizning mijozingizning singlisi ekan."),
 m("Narxni 30% tushiraman, farq kichraysin",[-8,8,-6],"Farqni kichraytirish","Hali ham qimmat. Endi “nega tushirdi?” degan savol ham bor."),
 m("Toza asbob va sertifikatlarni ko‘rsataman",[0,5,7],"Isbot","Ishondirdi. Lekin uyda ham bir varaq sertifikat osilgan ekan."));
N('gozallik',0,'Mijozning yaqinini qanday olib kelasiz?',"Mijozlaringiz ko‘pincha onasi, singlisi yoki do‘sti bilan keladi. Hamrohi 1 soat kutadi, telefoniga qaraydi va ketadi. Bir oyda 130 ta hamroh.",
 g("Hamrohga 10 daqiqalik kichik xizmatni tekin ko‘rsataman",[-1,14,11],"Kutayotgan mijoz","130 kishi eshikdan o‘zi kirgan edi. Endi 41 tasi o‘ziga ham yozildi."),
 b("Kutish joyini qisqartirib, yana bitta ish o‘rni qo‘yaman: hamroh pul olib kelmaydi, joy esa qimmat",[4,-9,-7],"Mehmonni chiqarib yuborish","Hamroh kelmay qo‘ydi. Yolg‘iz kelgisi kelmagan mijoz ham."),
 m("Kutish joyiga katalog va jurnal qo‘yaman",[-1,3,2],"Katalog","Varaqlashdi. Telefon esa qiziqroq edi."),
 m("Do‘stini yozdirgan mijozga 20% chegirma",[-3,7,0],"Chegirma","Ishladi. Hamroh esa hali ham stulda o‘tirib, o‘zi haqida hech kim so‘ramadi."));
/* ---------- TA'LIM ---------- */
N('talim',0,'Bu ota-onaga nimani ko‘rsatasiz?',"Ota-ona pul to‘laydi, natijani esa faqat yil oxirida ko‘radi. Uchinchi oyda “bir narsa o‘rganyaptimi o‘zi?” degan savol bilan 100 tadan 18 tasi chiqib ketadi.",
 g("Har ikki haftada bolaning avvalgi va hozirgi ishini yonma-yon yuboraman",[3,10,13],"O‘sishni ko‘rsatish","Bola o‘sha edi, taraqqiyoti ham. Faqat endi uni ota-ona ham ko‘rdi."),
 b("Uch oylik to‘lovni oldindan olaman: shunda erta chiqib ketish masalasi o‘z-o‘zidan yopiladi",[8,-9,-10],"Eshikni qulflash","Chiqib ketolmadi. To‘rtinchi oy esa hech kim qolmadi."),
 m("Har hafta “hammasi a’lo” degan xabar yuboraman",[0,2,-3],"Umumiy maqtov","Uchinchi “a’lo”dan keyin ishonmay qo‘yishdi."),
 m("Choraklik imtihon o‘tkazib, baho beraman",[-1,4,3],"Baho","Raqam bor. 71 ball yaxshimi yoki yomonmi, tushunarsiz qoldi."));
N('talim','Ingliz tili markazi,Rus tili kurslari,Onlayn kurs muallifi,IT kurslari','Tekin darslar davrida nima sotasiz?',"Hamma dars internetda tekin. O‘quvchi “YouTube’da ham bor-ku” deydi. O‘zi esa uch yildan beri o‘sha videolarni saqlab qo‘ygan, bittasini ham oxirigacha ko‘rmagan.",
 g("Dars emas, tugatishni sotaman: jadval, guruh va har kungi so‘rov",[5,14,10],"Natijaga majburlash","Bilim tekin edi. Odam esa uni oxirigacha olib boradigan kishiga pul to‘ladi."),
 b("Darslarimizni YouTube’dagidan uzunroq va batafsilroq qilaman: 200 soat material bilan hech kim bellasholmaydi",[-8,-3,-4],"Ko‘proq material","Uchta ko‘rilmagan video yoniga yana 200 soat qo‘shildi."),
 m("Narxni YouTube bilan raqobat qiladigan darajaga tushiraman",[-6,7,-3],"Tekinga yaqinlashish","Tekindan arzon narx yo‘q ekan."),
 m("“YouTube’da xato darslar ko‘p” deb ogohlantiraman",[0,1,-2],"Qo‘rqitish","Xatosini topishdi. Uni ham YouTube’dan."));
N('talim','Matematika repetitori,Abituriyentlar markazi,Shaxmat maktabi','Yiqilgan o‘quvchi haqida nima deysiz?',"O‘quvchilaringizning 81% i o‘tdi, 19% i yiqildi. Raqib “100% natija” deb yozyapti: u kuchsizlarni imtihondan oldin guruhdan chiqarib yuborar ekan.",
 g("81% ni va yiqilganlar bilan nima qilayotganimizni ochiq yozaman",[1,12,14],"Halol raqam","“100%” ga hech kim ishonmadi. 81% ga esa o‘ziniki ham kirishini his qildi."),
 b("Kuchsizlarni ajratib, alohida nom ostida hisoblayman: asosiy guruhda 100% chiqadi, qoidaga ham zid emas",[3,6,-15],"Raqam o‘yini","Alohida guruhdagi bitta ona hisobni sizdan yaxshi bilar ekan."),
 m("Faqat eng zo‘r 5 o‘quvchini ko‘rsataman",[1,7,1],"Yulduzlar","Chiroyli. O‘rtacha bolaning otasi esa “bu bizga emas” dedi."),
 m("Yiqilganga pulini qaytaraman deb yozaman",[-6,11,5],"To‘liq kafolat","Odam ko‘p keldi. Yozilish oson bo‘lgach, dangasalar ham."));
N('talim','Xususiy bog‘cha,Robototexnika to‘garagi,Shaxmat maktabi','Ertalabki yig‘ini nima qilasiz?',"Yangi ota-onalar birinchi hafta bolasini tashlab ketib, kun bo‘yi xavotirda o‘tiradi. Kuniga 5 marta qo‘ng‘iroq qilishadi. Aynan shu haftada 10 tadan 2 tasi olib ketadi.",
 g("Birinchi hafta soat 11 da bolasining kulib turgan suratini yuboraman",[1,8,15],"Xavotirni oldindan yopish","Soat 11 dan keyin telefon jiringlamadi. Surat esa buvisiga yetib bordi."),
 b("Qo‘ng‘iroq qilish vaqtini kuniga bir marta qilib belgilayman: tarbiyachi bolaga qarashi kerak",[1,-8,-12],"Xavotirni taqiqlash","Telefon jim. Eshik oldida esa ikki ota-ona devordan oshib qarayapti."),
 m("Kamera o‘rnatib, hammaga ochaman",[-6,6,4],"Kamera","Xotirjam bo‘lishdi. Endi esa “nega osh yemadi?” deb kun bo‘yi yozishadi."),
 m("Birinchi hafta to‘lovini 50% qilaman",[-4,4,-2],"Chegirma","Xavotir arzonlashmadi."));
N('talim','Haydovchilik maktabi','Imtihondan qo‘rqadiganlarga nima berasiz?',"O‘quvchilar haydashni o‘rganadi, lekin imtihon kuni qo‘li titrab yiqiladi: 40%. Ular buni sizdan emas, “omad”dan ko‘radi va hech kimga tavsiya qilmaydi.",
 g("Haqiqiy yo‘lda, begona nazoratchi bilan ikki marta sinov imtihoni qilaman",[1,12,11],"Qo‘rquvni oldindan yashash","Haqiqiy imtihonda qo‘li uchinchi marta titradi. Uchinchi marta esa ozroq titraydi."),
 b("Imtihon qiyinligini reklamada tushuntiraman: yiqilgan odam bizdan emas, talabdan xafa bo‘lsin",[0,-7,-8],"Bahona tayyorlash","Yangi o‘quvchi ham qo‘rqib, avtobusda yurishga qaror qildi."),
 m("Yiqilganga yana 5 soat tekin dars beraman",[-4,4,6],"Tekin dars","Yaxshi haydashadi. Imtihonda esa yana titraydi."),
 m("“O‘ta olmasangiz, pulingiz qaytadi” deyman",[-7,11,3],"Kafolat","40% uchun bu qimmat va’da ekan."));
N('talim',0,'O‘qituvchining shuhratini qanday ishlatasiz?',"Bitta o‘qituvchingizning darsdan kesilgan 20 soniyasi 3 mln ko‘rildi. Unga 200 kishi yozilmoqchi, guruhida esa 12 ta joy bor. Boshqa o‘qituvchilar xafa.",
 g("U ochiq dars beradi, guruhlarni esa yozilganga eng mos o‘qituvchi oladi",[4,15,8],"Yulduzdan jamoaga","200 kishi yulduz uchun keldi. 140 tasi o‘ziga mos ustoz bilan qoldi."),
 b("Guruhini 60 kishilik qilaman: talab bor paytda foydalanish kerak, keyin kech bo‘ladi",[9,10,-14],"Yulduzni kuydirish","60 kishi uni uzoqdan ko‘rdi. Xuddi videodagidek."),
 m("Uning narxini uch barobar oshiraman",[7,-3,-3],"Tanqislik narxi","12 joy to‘ldi. 188 kishi esa ketdi."),
 m("Hammaga navbat ro‘yxati ochaman, keyingi yilga",[1,4,2],"Navbat","Ro‘yxat uzun. Keyingi yil esa boshqa video mashhur edi."));
/* ---------- TIBBIYOT ---------- */
N('tibbiyot','!Psixolog,Veterinar klinika','Internetda tashxis qo‘yib kelganga nima deysiz?',"Bemorlarning yarmi internetdan tashxisini o‘qib keladi va shifokorga ishonmaydi: “Google boshqacha deydi”. Shifokorlar asabiylashyapti.",
 g("“Internetda nima o‘qidingiz?” deb qabulni shu savoldan boshlaymiz",[1,8,14],"Mijoz bilimini hurmat qilish","U gapirib bo‘lgach, tinglashga tayyor edi. Sharhida ham shuni yozdi."),
 b("Eshikka “Google shifokor emas” degan katta plakat osamiz: hazil ham, ogohlantirish ham",[0,-6,-9],"Kinoya","Shifokorlar kuldi. Bemor esa navbatda o‘sha plakat tagida o‘tirdi."),
 m("O‘z saytimizda har kasallik haqida maqola yozamiz",[-4,10,7],"O‘z manbasi","Endi u sizning maqolangizni o‘qib keladi. Yarmi hali ham boshqasini."),
 m("Diplomlarni xonaga osamiz",[0,2,3],"Diplom","Ko‘rishdi. Google’ning diplomi yo‘qligi esa ularni o‘ylantirmadi."));
N('tibbiyot','Tish klinikasi,Bolalar shifokori,Laboratoriya','Qo‘rqqan bolani qanday kutib olasiz?',"Bolalar eshikdan kirishi bilan yig‘laydi, onasi esa keyingi ko‘rikni yil bo‘yi kechiktiradi. Oq xalat, oq devor, dori hidi.",
 g("Birinchi kelishda davolamaymiz: bola kresloni o‘zi aylantirib ko‘radi",[-1,12,14],"Birinchi tajribani o‘zgartirish","Ikkinchi safar bola o‘zi yugurib kirdi. Onasi esa tishini ko‘rsatishga ham qo‘rqmay qo‘ydi."),
 b("Onasiga kasallik oqibatlarini suratlar bilan tushuntiramiz: qo‘rqsa, o‘zi vaqtida olib keladi",[1,-9,-8],"Qo‘rqitish","Ona endi boladan ham ko‘proq qo‘rqadi."),
 m("Har bolaga davolashdan keyin konfet beramiz",[-1,3,-2],"Konfet","Tish klinikasida konfet haqida bir ota uzoq kuldi."),
 m("Devorlarga multfilm qahramonlarini chizdiramiz",[-3,5,5],"Bezak","Chiroyli. Kreslo esa hali ham o‘sha kreslo."));
N('tibbiyot','Diagnostika markazi,Laboratoriya,Xususiy poliklinika,Ko‘z klinikasi','Natijani qanday topshirasiz?',"Mijozlar natijani varaqda oladi: 34 ta raqam, lotincha so‘zlar. Tushunmay, boshqa klinikaga maslahatga boradi va o‘sha yerda qoladi.",
 g("Varaq tepasiga odam tilida uch qator xulosa yozamiz",[3,11,13],"Tushunarli til","34 ta raqam qoldi. Lekin endi hamma birinchi uch qatorni o‘qib, sizga qo‘ng‘iroq qiladi."),
 b("Natija yoniga “shifokorga murojaat qiling” deb yozib, telefonimizni kattalashtiramiz",[0,-3,-5],"Noaniq xavotir","“Murojaat qiling” degan gapni o‘qib, qo‘rqib, eng yaqin klinikaga borishdi."),
 m("Natijani chiroyli ilovada chiqaramiz",[-8,5,3],"Ilova","Endi lotincha so‘zlar rangli ham bo‘ldi."),
 m("Izohlab berishni alohida pullik xizmat qilamiz",[4,-5,-6],"Pulli izoh","“O‘zingiz yozgan narsani tushuntirish pullikmi?” deb so‘rashdi."));
N('tibbiyot','Fizioterapiya markazi,Psixolog,Uyga hamshira chaqirish','Yarim yo‘lda to‘xtaganlarni qanday ushlaysiz?',"10 seanslik kursni boshlaganlarning yarmi 4-seansda to‘xtaydi: og‘riq kamaydi, demak, bo‘ldi. Ikki oydan keyin muammo qaytadi va “yordam bermadi” deyishadi.",
 g("4-seansda birinchi kungi holatini eslatib, qolgan 6 tasi nima berishini ko‘rsatamiz",[4,9,12],"Yarim yo‘ldagi belgi","U tuzalganini unutgan ekan. Yozib qo‘ygan varag‘ini ko‘rib, qoldi."),
 b("10 seans pulini boshida olamiz: to‘lab qo‘ygan odam yarim yo‘lda tashlab ketmaydi",[6,-8,-7],"Pul bilan bog‘lash","Baribir kelmadi. Endi qaytarib berishni ham so‘radi."),
 m("Kursni 5 seansga qisqartiramiz",[-2,5,-5],"Qisqartirish","Tugatganlar ko‘paydi, natija olganlar kamaydi."),
 m("Kelmaganlarga har kuni qo‘ng‘iroq qilamiz",[-1,2,-5],"Ta’qib","Uchinchi qo‘ng‘iroqda telefonini o‘chirib qo‘yishdi."));
N('tibbiyot','Veterinar klinika','Hayvoni bilan kelgan egasiga nima berasiz?',"Egasi mushugini suratga olib, kuniga 3 marta tarqatadi. Sizdan chiqqanda esa mushugi yelkaga katta oq bint va xafa ko‘z bilan chiqadi: hech kim suratga olmaydi.",
 g("Bintni rangli, ismi yozilgan “Qahramon” ro‘molchasiga almashtiraman",[0,14,12],"Ulashishga arziydigan narsa","O‘sha kuni 9 ta mushuk internetga chiqdi. Har birining bo‘ynida sizning nomingiz."),
 b("Suratni belgilaganga 20% chegirma e’lon qilaman: bepul hech kim reklama qilmaydi",[-4,4,-4],"Pulga surat","Kasal mushugini chegirma uchun suratga olishni yoqtirishmadi."),
 m("O‘zimiz suratga olib, sahifamizga qo‘yamiz",[0,6,3],"O‘z sahifasi","Obunachilar ko‘rdi. Egasining 400 ta do‘sti esa yo‘q."),
 m("Chiqishda tashrif qog‘ozini ko‘proq beraman",[0,2,0],"Tashrif qog‘ozi","Mushuklar bilan yaxshi o‘ynashdi."));
N('tibbiyot',0,'Bu tun qo‘ng‘irog‘iga kim javob beradi?',"Tekshirdingiz: qidiruvlarning uchdan biri soat 22 dan keyin. Odam kunduzi vaqt topmaydi, kechasi esa xavotirlanib o‘tiradi. Siz soat 18 da yopilasiz.",
 g("Kechasi yozilsa, ertalab birinchi bo‘sh vaqtni darrov tasdiqlaydigan yozuv ochaman",[2,14,11],"Xavotir paytida eshik ochish","Uni kechasi davolamadingiz. Lekin u uxlay oldi, chunki 8:20 da kutishadi."),
 b("Hammasini tunu kun ishlaydigan qilaman: talab bor joyda xizmat ham bo‘lishi kerak",[-14,6,3],"Qimmat tun","Kechasi qidirganlar ko‘p edi, kelganlar esa uchta."),
 m("Kechki reklamani ko‘paytiraman, manzilni eslab qolishsin",[-5,7,1],"Kechki reklama","Eslab qolishdi. Ertalab esa boshqasiga yozilib bo‘lishgan edi."),
 m("“Ertalab 9 da qo‘ng‘iroq qiling” deb yozaman",[0,-3,0],"Kutdirish","9 da ishxonada edi."));
/* ---------- AVTO ---------- */
N('avto','Avtoservis,Avto tyuning,Detayling studiyasi,Shina markazi','Kutayotgan mijozga nimani ko‘rsatasiz?',"Mijoz “nima qilayapsizlar o‘zi?” deb ustaxonaga kirib, ishni to‘xtatadi. Kirmasa, “aldab qo‘yishdi” deb o‘ylaydi. Kuniga 8 marta.",
 g("Kutish xonasiga ustaxona ko‘rinadigan oyna ochaman",[-3,11,14],"Shaffof ish","U endi kirmaydi, tomosha qiladi. Yoniga boshqa mijozni ham chaqiradi."),
 b("Ustaxona eshigiga “begonalarga kirish taqiqlanadi” deb yozaman: xavfsizlik hammadan muhim",[0,-6,-11],"Eshikni yopish","Qoida to‘g‘ri edi. Yopiq eshik ortida nima bo‘layotganini har kim o‘zicha o‘yladi."),
 m("Kutish xonasiga katta televizor qo‘yaman",[-4,2,2],"Chalg‘itish","Futbol yoqdi. Reklama paytida yana kirib keldi."),
 m("Ish tugagach, eski qismlarni qutida beraman",[-1,5,8],"Isbot qutisi","Ishonch oshdi. Lekin 3 soatlik xavotir o‘z joyida edi."));
N('avto','Avtosalon','Bu eng qimmat mashinani qayerga qo‘yasiz?',"Zaldagi eng qimmat mashinani hech kim olmaydi: yiliga 1 ta. Boshqaruvchi uni olib tashlab, o‘rniga ikkita oddiysini qo‘ymoqchi.",
 g("Kirish yonida qoldiraman, narxi bilan",[5,7,6],"Narx langari","Uni hech kim olmadi. Lekin uni ko‘rgandan keyin o‘rtachasi arzon tuyuldi."),
 b("Olib tashlayman: sotilmaydigan narsa eng qimmat joyni egallab turmasligi kerak, bu oddiy hisob",[2,-6,-3],"Langarni olib tashlash","Ikkita oddiysi qo‘yildi. Endi o‘rtachasi zaldagi eng qimmati bo‘lib qoldi."),
 m("Uni katta chegirma bilan sotib yuboraman",[4,1,-3],"Sotib yuborish","Sotildi. O‘rni ham, vazifasi ham bo‘sh."),
 m("Sinov haydoviga beraman, hamma minib ko‘rsin",[-3,9,4],"Hammaga sinov","Navbat uzun. Oladigan odam esa navbatda yo‘q."));
N('avto','Avtomoyka,Detayling studiyasi','Navbat uzun kunda nima qilasiz?',"Yomg‘irdan keyingi kun 30 ta mashina navbatda, yarmi ketib qoladi. Boshqa kunlari 4 ta mashina. Hamma bir xil narx to‘laydi.",
 g("Obuna ochaman: a’zolarga alohida yo‘lak",[8,10,8],"Navbatsiz a’zolik","A’zolar yomg‘irsiz kunda ham kela boshladi: to‘lab qo‘ygan-ku."),
 b("Navbat kuni narxni ikki barobar qilaman: talab oshganda narx oshishi butun dunyoda qoida",[7,-10,-12],"Yomg‘ir solig‘i","Hamma telefonini chiqarib, narxni suratga oldi."),
 m("Yana ikkita yuvish joyi quraman",[-12,8,2],"Quvvat oshirish","Yiliga 40 kun kerak bo‘ladi. Qolgan 325 kuni esa ijara."),
 m("Kutganlarga choy va wi-fi beraman",[-1,4,6],"Kutishni yengillatish","Ketadiganlar kamaydi. Navbat esa o‘sha."));
N('avto','Taksi xizmati,Avto ijara','Haydovchilar ketib qolsa, nima qilasiz?',"Mijozlar yetarli, haydovchi yetmaydi: yarmi boshqa ilovaga ketgan. Reklamangiz esa faqat yo‘lovchiga gapiradi.",
 g("Reklamani haydovchining xotiniga qarataman: “U kechki ovqatga ulguradi”",[1,10,10],"Ikkinchi auditoriya","Birinchi marta kimdir haydovchi emas, uning uyi haqida gapirdi. Bir haftada 46 kishi qaytdi."),
 b("Yo‘lovchi reklamasini oshiraman: buyurtma ko‘p joyga haydovchining o‘zi keladi",[-9,2,-8],"Bir tomonni ko‘rish","Buyurtma ko‘paydi. Endi 20 daqiqa kutgan yo‘lovchilar ham ko‘paydi."),
 m("Komissiyani 5% kamaytiraman",[-6,6,4],"Foiz","Qaytishdi. Boshqa ilova ertasiga 7% kamaytirdi."),
 m("Haydovchilarga bir xil chiroyli forma beraman",[-4,2,2],"Forma","Chiroyli. Kechki ovqat esa hali ham mashinada."));
N('avto','Ehtiyot qismlar do‘koni,Shina markazi,Avtoservis','Usta tavsiyasini qanday olasiz?',"Haydovchi qaysi qismni olishni bilmaydi: usta nima desa, o‘shani oladi. Shaharda 120 ta usta bor. Reklamangiz esa haydovchilarga ketadi.",
 g("Ustalar uchun tez topiladigan chat va aniq javob xizmatini ochaman",[2,14,10],"Tavsiya qiluvchini topish","120 usta endi siz bilan gaplashadi. Har biri kuniga 5 haydovchi bilan."),
 b("Har usta yuborgan mijoz uchun naqd pul beraman: u bozorda hamma shunday qiladi, tez ishlaydi",[-7,11,-11],"Yashirin ulush","Bir haydovchi narxdagi ustaning ulushini hisoblab chiqdi."),
 m("Haydovchilarga “to‘g‘ri qism tanlash” qo‘llanmasini chiqaraman",[-2,5,5],"Qo‘llanma","Foydali. O‘qib, baribir ustasiga ko‘rsatdi."),
 m("Ustalarga yangi yilda sovg‘a tarqataman",[-4,4,3],"Yillik sovg‘a","Rahmat aytishdi. Fevralda esa unutishdi."));
N('avto',0,'Ayol mijozlar haqida nima qilasiz?',"Mijozlaringizning 34% i ayollar. Ularning yarmi “menga qimmat aytishadi, tushunmaganim uchun” deb o‘ylaydi. Aslida narx hammaga bir xil.",
 g("Narx ro‘yxatini devorga osib, hammaga bir xil ko‘rsataman",[1,10,13],"Shubhani yopish","Aslida hech narsa o‘zgarmadi. Faqat endi buni hamma ko‘rdi."),
 b("“Ayollar uchun maxsus” pushti burchak va 10% chegirma qilaman: e’tibor berilganini sezishsin",[-5,2,-9],"Pushti xato","“Demak, bizni alohida deb o‘ylashar ekan”, deyishdi."),
 m("Ayol sotuvchi olaman",[-4,5,5],"O‘xshash odam","Yaxshi bo‘ldi. Shubha esa narxda edi."),
 m("Xodimlarga muloyim gapirishni o‘rgataman",[-2,3,4],"Muloyimlik","Muloyim gapirishdi. Narxni hali ham og‘zaki aytishdi."));
/* ---------- QURILISH ---------- */
N('qurilish','Uy ta\'miri brigadasi,Oshxona mebeli,Interyer dizayn studiyasi','Smetadagi bu qatorni qanday aytasiz?',"Ish o‘rtasida har doim 10–15% qo‘shimcha xarajat chiqadi. Boshida aytmaysiz, oxirida janjal bo‘ladi. Raqiblar ham aytmaydi.",
 g("Smetaga “kutilmagan ishlar: 15%, ishlatilmasa qaytadi” deb yozaman",[4,7,15],"Yomon xabarni boshida aytish","Oxirida 6% ishlatildi, 9% qaytdi. Mijoz bu pulni qo‘ni-qo‘shniga ko‘rsatib yurdi."),
 b("Boshida indamay, eng arzon smetani beraman: ish boshlangach, mijoz baribir bizdan ketolmaydi",[7,5,-17],"Tuzoq smeta","Ketolmadi. Lekin sizdan keyin hech kimni olib ham kelmadi."),
 m("Qo‘shimcha xarajatni o‘z cho‘ntagimdan yopaman",[-9,3,6],"O‘zi to‘lash","Mijoz bilmadi ham. Siz esa har oy bildingiz."),
 m("Narxni birdan 15% oshirib yozaman",[3,-7,0],"Yashirib qo‘shish","Halol emas, arzon ham emas ko‘rindi."));
N('qurilish','Ko‘chmas mulk agentligi,Qurilish kompaniyasi','Ko‘rgani kelganlarga nimani ko‘rsatasiz?',"Uyni ko‘rgani kelgan 10 oiladan 8 tasi bo‘sh, sadosi chiqadigan xonada 6 daqiqa turib, “o‘ylab ko‘ramiz” deb ketadi.",
 g("Bitta xonani yashab turgandek jihozlab, choy ustida gaplashaman",[-2,14,11],"Tasavvurni tayyorlab berish","Bola deraza tagidagi stolga o‘tirib, “bu meniki” dedi. Qolganini otasi hal qildi."),
 b("Kvadrat metr, beton markasi va hujjatlarni batafsil tushuntiraman: katta xaridni aql bilan qilishadi",[0,-2,-1],"Quruq dalil","Beton markasi yodida qoldi. Uy esa yo‘q."),
 m("Shu yerning o‘zida qaror qilsa, 3% chegirma beraman",[-5,4,-4],"Shoshiltirish","6 daqiqada bir umrlik qaror so‘rashdan cho‘chishdi."),
 m("3D video tayyorlab, telefonida ko‘rsataman",[-5,8,4],"3D video","Videoda chiroyli edi. Boshini ko‘targanda esa yana bo‘sh xona."));
N('qurilish','Konditsioner o‘rnatish,Quyosh panellari,Plastik oyna,Elektrik xizmati,Santexnik xizmati','Mavsumdan tashqari nima sotasiz?',"Sizga yilning uch oyida navbat, qolgan to‘qqiz oyida jimlik. Ustalar jim oylarda boshqa ishga ketib, mavsumda qaytmaydi.",
 g("Jim oylarda “navbatsiz mavsum” joyini oldindan sotaman",[8,10,8],"Kelajakdagi og‘riqni sotish","Iyuldagi navbatni eslagan odam fevralda to‘lab qo‘ydi. Ustalar ham qoldi."),
 b("Jim oylarda 50% chegirma qilaman: arzon bo‘lsa, odam kerak bo‘lmasa ham olib qo‘yadi",[-7,5,-8],"Keraksizini arzonlash","Olib qo‘yishmadi. Iyulda esa “fevraldagi narxda qiling” deyishdi."),
 m("Ustalarni ta’tilga chiqarib, mavsumda yangisini olaman",[4,-4,-8],"Vaqtinchalik jamoa","Pul tejaldi. Yangi ustalar mavsum o‘rtasida o‘rgandi."),
 m("Tekin ko‘rik o‘tkazib yuraman",[-2,7,7],"Tekin ko‘rik","Yaxshi tanishtirdi. Ustalarning maoshi esa ko‘rikdan chiqmadi."));
N('qurilish',0,'Shu qo‘shnilarga nima deysiz?',"Ish joyingiz atrofida shovqin va chang. Qo‘shnilar norozi, uchtasi shikoyat yozmoqchi. Ularning har biri ertaga mijoz bo‘lishi mumkin.",
 g("Ish boshlashdan oldin 12 eshikni taqillatib, jadval va telefonimni beraman",[-1,11,13],"Oldindan uzr","Shikoyat yozilmadi. Ish tugaganda esa ikki qo‘shni “bizga ham kirib o‘ting” dedi."),
 b("Ruxsatnomani eshikka osib qo‘yaman: hujjat joyida bo‘lsa, shikoyatning kuchi yo‘q",[1,-7,-10],"Qog‘oz bilan javob","Hujjat to‘g‘ri edi. Ertalab soat 7 dagi drel ham qonuniy edi."),
 m("Tezroq tugatish uchun kechasi ham ishlaymiz",[2,-9,-11],"Tezlatish","Ikki kun oldin tugadi. Qo‘shnilar esa buni ikki yil eslaydi."),
 m("Ish tugagach, qo‘shnilarga shirinlik tarqataman",[-2,4,5],"Shirinlik","Yeyishdi. Shikoyat esa allaqachon yozilgan edi."));
N('qurilish','Interyer dizayn studiyasi,Oshxona mebeli,Uy ta\'miri brigadasi','Ikkilanayotgan oilaga qaysi yo‘lni berasiz?',"Er zamonaviy, xotin klassik xohlaydi. Uch haftadan beri loyiha turibdi. Har safar ikkalasi ham sizdan “siz ayting” deb so‘raydi.",
 g("Uy haqida emas, bir kuni haqida so‘rab, loyihani shundan chiqaraman",[3,9,13],"Uslub ortidagi ehtiyoj","U jim burchak, bu esa mehmon istagan ekan. Uslub haqida boshqa gaplashishmadi."),
 b("Kim ko‘proq gapirsa, o‘shaning tarafini olaman: loyiha tezroq yursa, ikkalasiga ham foyda",[3,-5,-12],"Taraf olish","Loyiha yurdi. Ikkinchi odam esa ish oxirigacha har kuni bitta xato topdi."),
 m("Ikkala uslubni yarim-yarim aralashtiraman",[0,1,-3],"Yarim-yarim","Ikkalasi ham rozi. Uy esa ikkita do‘konga o‘xshab qoldi."),
 m("Uchta tayyor variant berib, tanlashni o‘ziga qoldiraman",[1,4,2],"Variantlar","Endi uchta narsa ustida tortishishyapti."));
N('qurilish','Quyosh panellari,Qurilish kompaniyasi,Oshxona mebeli','Kechikish haqida qachon aytasiz?',"Yetkazib beruvchi 12 kun kechikadi. Mijoz esa ko‘chib kirish sanasini qarindoshlariga aytib qo‘ygan. U hali hech narsa bilmaydi.",
 g("Bugunoq aytib, 12 kunga vaqtinchalik yechim beraman",[-4,3,14],"Erta va yechim bilan","Xafa bo‘ldi, lekin mehmonlarga sanani o‘zi surdi. “Yashirmadi”, deb qo‘shib qo‘ydi."),
 b("Oxirgi haftagacha kutaman: balki yetkazuvchi ulgurar, odamni bekorga xavotirga solmayman",[1,-9,-16],"Umidga ishonish","Ulgurmadi. Qarindoshlar esa Namangandan yo‘lga chiqqan edi."),
 m("Boshqa yetkazuvchidan qimmatroqqa olib, sanaga ulguraman",[-13,2,6],"Har qanday narxda","Ulgurdingiz. Mijoz bilmadi, foyda ham bilinmadi."),
 m("Menejer umumiy uzr xabarini yuborsin",[0,-3,-4],"Rasmiy xabar","“Texnik sabablarga ko‘ra” degan gapni u uch marta o‘qidi."));
/* ---------- XIZMAT ---------- */
N('xizmat','To‘y fotografi,Videograf,To‘y tashkilotchisi','To‘ydan keyin mijozni qanday saqlaysiz?',"Kelin-kuyov siz bilan bir marta ishlaydi. “To‘y ikki marta bo‘lmaydi-ku”. Yiliga 60 ta yangi juftlikni noldan qidirasiz.",
 g("Har juftlikka birinchi yillik kuni bitta chiqarilmagan surat yuboraman",[1,13,14],"Kutilmagan esdalik","Suratni ulashishdi. Tagida uch dugonasi “bizga ham shu odam kerak” deb yozdi."),
 b("To‘y kuni har mehmonga tashrif qog‘ozimni tarqataman: 300 kishi, hammasi bitta joyda",[1,3,-10],"Noto‘g‘ri joyda reklama","Kelinning onasi bitta qog‘ozni tort ustidan topdi."),
 m("Ikkinchi xizmatga 30% chegirma taklif qilaman",[-1,2,-1],"Chegirma","“Ikkinchi to‘ygami?” deb kulishdi."),
 m("Instagram reklamasini oshiraman",[-6,9,0],"Reklama","Keldi. Har biri 200 mingga tushdi."));
N('xizmat','Buxgalteriya xizmati,Yuridik maslahat','Mijoz ko‘rmaydigan ishni qanday ko‘rsatasiz?',"Oyiga 40 soat ishlaysiz, hammasi silliq. Mijoz esa “hech narsa bo‘lmayapti-ku, nega to‘layman?” deydi. Muammo bo‘lmagani aynan sizning ishingiz.",
 g("Har oy “nima bo‘lmadi” ro‘yxatini yuboraman",[2,7,15],"Ko‘rinmas ishni ko‘rsatish","“3 ta jarima bo‘lmadi: 14 mln”. Mijoz ro‘yxatni sherigiga ham yubordi."),
 b("Kichik muammoni ataylab chiqarib, tez hal qilib beraman: qadrimizni o‘zi ko‘radi",[2,-6,-17],"Sun’iy muammo","Bir marta bilib qolishdi. Bir marta yetdi."),
 m("Narxni 15% tushiraman, gapi kamayadi",[-6,2,-3],"Arzonlashtirish","Gap kamaydi, qadr ham."),
 m("40 soatlik ish jadvalini batafsil yuboraman",[0,1,3],"Soat hisobi","Jadvalni ochdi, 200 qatorni ko‘rib, yopdi."));
N('xizmat','Uy tozalash xizmati,Kimyoviy tozalash,Ko‘chish va yuk tashish','Begonani uyga kiritishdan qo‘rqqanga nima deysiz?',"So‘rov: xizmatingizni xohlaydiganlarning 55% i “notanish odam uyimga kirsa” deb qo‘rqib buyurtma bermaydi. Reklamangiz esa tozalik haqida.",
 g("Keladigan odamning ismi, surati va necha marta ishlagani oldindan boradi",[1,14,13],"Notanishni tanishtirish","Eshikni ochganda “Zulfiya opa, keling” deb kutib olishdi."),
 b("Reklamada tozalikni yanada kuchliroq ko‘rsataman: natijani ko‘rgan odam qo‘rquvini unutadi",[-5,2,-2],"Boshqa savolga javob","Uyi yaltirashiga ishondi. Kim yaltiratishini esa hali ham bilmaydi."),
 m("“Bizda faqat ishonchli xodimlar” deb yozaman",[0,3,1],"Quruq va’da","Ishonchsiz deb yozganini hali hech kim ko‘rmagan."),
 m("Yo‘qolgan narsaga pul to‘lash kafolatini beraman",[-2,6,4],"Kafolat","Yaxshi. Lekin “demak, yo‘qolib turar ekan-da” degan fikr ham keldi."));
N('xizmat','Kiyim tikish atelyesi,Telefon ta\'miri,Kimyoviy tozalash','Olib ketilmagan narsalar bilan nima qilasiz?',"Javonda 70 ta tayyor buyurtma turibdi: egalari olti oydan beri olib ketmagan. Joy band, pul ham to‘lanmagan.",
 g("Har birini suratga olib, “sizni sog‘indim” deb egasiga yuboraman",[5,9,10],"Buyumga ovoz berish","70 tadan 48 tasi bir haftada olib ketildi. Yarmi yana bir narsa tashlab ketdi."),
 b("Har kuni uchun saqlash haqi qo‘shib boraman: shundan keyin tezroq kelishadi",[2,-9,-9],"Jarima hisoblagichi","Haqi buyum narxidan oshgach, umuman kelishmadi."),
 m("30 kundan keyin sotib yuborishimni e’lon qilaman",[3,-4,-6],"Ogohlantirish","Joy bo‘shadi. Uchtasi esa 31-kuni keldi."),
 m("Oldindan to‘liq to‘lov olishga o‘taman",[4,-5,1],"Oldindan to‘lov","Yangilar olib ketadi. Eski 70 tasi hali ham javonda."));
N('xizmat',0,'Bu mijozga qanday “yo‘q” deysiz?',"Doimiy mijoz sizdan umuman qilmaydigan ishingizni so‘rayapti va yaxshi pul beryapti. Jamoa “eplaymiz” deydi, lekin birinchi marta qiladi.",
 g("“Buni biz emas, falonchi zo‘r qiladi” deb tanishtiraman",[-1,5,15],"Halol yo‘q","Falonchi zo‘r qildi. Mijoz esa endi har narsani avval sizdan so‘raydi."),
 b("Olaman va jarayonda o‘rganamiz: doimiy mijozga “yo‘q” deyish uni raqibga berish degani",[6,-5,-13],"Mijoz hisobidan o‘rganish","O‘rgandingiz. Uning gilami esa endi yo‘q."),
 m("Ikki barobar narx aytaman, rozi bo‘lsa, qilamiz",[4,-3,-5],"Qo‘rqituvchi narx","Rozi bo‘lib qoldi."),
 m("“Hozir bandmiz” deb bahona qilaman",[0,-3,-3],"Bahona","U kutishga ham rozi ekan."));
N('xizmat',0,'Reklamadagi raqamni qanday yozasiz?',"Ikki xil yozuv sinadingiz: “1 000 dan ortiq mijoz” va “1 043 ta mijoz, oxirgisi bugun ertalab”. Jamoa birinchisini “jiddiyroq” deydi.",
 g("Ikkinchisini tanlab, raqamni har kuni yangilab boraman",[1,13,11],"Aniq va tirik raqam","1 044 bo‘lgan kuni kimdir “kechagi men edim” deb izoh yozdi."),
 b("“5 000 dan ortiq” deb yozaman: katta raqam ishonchni oshiradi, aniq sanab ko‘radigan odam yo‘q",[1,4,-16],"Shishirilgan raqam","Sanab ko‘radigan odam bor ekan. Soliqda ishlar ekan."),
 m("Birinchisini qoldiraman, yumaloq raqam chiroyli",[0,3,1],"Yumaloq raqam","Yonidagi reklamada ham “1 000 dan ortiq” deb yozilgan."),
 m("Raqam o‘rniga “ko‘p yillik tajriba” deb yozaman",[0,-1,-1],"Umumiy gap","Necha yil ekanini hech kim so‘ramadi ham."));
/* ---------- TURIZM ---------- */
N('turizm','Mehmonxona,Mehmon uyi,Dam olish oromgohi','Yomg‘irli kunni nima qilasiz?',"Dam olishga kelganlar yomg‘irga tushib qoldi: hamma xonada, telefonda, kayfiyat yo‘q. Yomon sharhlarning yarmi aynan shunday kunlarda yoziladi.",
 g("“Yomg‘irli kun” qutisi tayyorlab qo‘yaman: o‘yinlar, issiq non, hovuz yonida kino",[-3,9,15],"Yomon kunni eng yaxshisiga aylantirish","Bir oila keyingi yil ham yomg‘ir yog‘ishini so‘radi."),
 b("Yomg‘ir bizga bog‘liq emasligini sahifada yozib qo‘yaman: mehmon ob-havoni oldindan ko‘rishi kerak",[0,-6,-10],"Aybni osmonga yuklash","To‘g‘ri yozibsiz. Sharhda ham shuni keltirishdi."),
 m("Shu kun uchun 30% pul qaytaraman",[-7,2,4],"Pul qaytarish","Pulni olishdi. Zerikishni esa hech kim olmadi."),
 m("Erta ketmoqchilarga avtobus topib beraman",[-2,-3,3],"Yordam","Yordam uchun rahmat aytib, ketishdi."));
N('turizm','Turagentlik,Umra va haj xizmati,Ekskursiya xizmati','Safardan qaytgan odamga nima yuborasiz?',"Mijoz safardan zo‘r kayfiyatda qaytadi, bir hafta hammaga gapirib yuradi. Siz esa shu haftada umuman yozmaysiz: “ish tugadi-ku”.",
 g("Uchinchi kuni safar suratlaridan 30 soniyalik video yuboraman",[-1,15,12],"Hayajon cho‘qqisida ulashish","U videoni oilaviy guruhga tashladi. O‘sha guruhdan 4 kishi yozdi."),
 b("Darrov keyingi safar reklamasini yuboraman: hali xohishi so‘nmagan paytda sotish oson",[1,1,-6],"Shoshilinch sotuv","Hali chamadonini ochmagan edi. Hamyonini esa yopib bo‘lgan."),
 m("Bir oydan keyin fikrini so‘rayman",[0,3,3],"Kech so‘rov","“Yaxshi edi”, deb yozdi. Bir oy oldin esa 2 soat gapirgan bo‘lardi."),
 m("Keyingi safarga 5% chegirma kartasi beraman",[-1,5,1],"Karta","Karta pasport ichida qoldi."));
N('turizm','Kinoteatr,Kvest xonasi,Bouling va bilyard,Bolalar o‘yin markazi','Tug‘ilgan kun bozoriga qanday kirasiz?',"Tug‘ilgan kun qilganlar o‘rtacha 11 kishi olib keladi. Bron qilish uchun esa ona 6 marta qo‘ng‘iroq qiladi: joy, tort, bezak, vaqt, soni, puli.",
 g("Bitta tugma: “11 bola, tort bilan, shanba”, qolganini o‘zimiz qilamiz",[7,15,10],"Mashaqqatni sotib olish","Ona 6 ta qo‘ng‘iroq o‘rniga bitta bosdi. Qolgan 10 bolaning onasi ham buni ko‘rdi."),
 b("Tug‘ilgan kun bolasiga tekin kiritaman: qolgan 10 tasi to‘laydi, hisob foydali",[4,6,-2],"Arzonlik bilan jalb qilish","Bola tekin kirdi. Onasi esa hali ham 6 marta qo‘ng‘iroq qilyapti."),
 m("Bezak va tortni pulli qo‘shimcha qilaman",[5,-2,-3],"Qo‘shimcha ro‘yxat","Endi 6 emas, 8 ta savol bo‘ldi."),
 m("Maktablarga borib, varaqa tarqataman",[-3,6,-1],"Varaqa","Samolyot qilib uchirishdi. Chiroyli uchdi."));
N('turizm','Mehmonxona,Mehmon uyi','Bu mehmonni qanday qaytarasiz?',"Ish safari bilan har oy keladigan 30 kishi bor. Ular har safar bron saytidan eng arzonini tanlaydi: goh sizda, goh boshqada. Hech biri sizni eslamaydi.",
 g("Xonasini o‘tgan safardagidek tayyorlab, “choyingiz stolda” deb yozaman",[1,10,15],"Tanilish hissi","Boshqasida ham arzon edi. Lekin u yerda choyni qanday ichishini bilishmas edi."),
 b("Har safar bron saytidagi eng arzon narxdan ham past narx qo‘yaman: ular narxga qaraydi",[-9,8,-3],"Eng arzoni bo‘lish","Tanlashdi. Kompaniya to‘laydigan pulni sizdan boshqa hech kim tejamadi."),
 m("O‘ninchi tunni tekin qilaman",[-3,6,3],"Ball","Yoqdi. Lekin o‘ninchisigacha 10 oy bor."),
 m("Mini-barga tekin suv va shokolad qo‘yaman",[-2,3,5],"Mayda sovg‘a","Shokoladni yedi. Kimniki ekanini esa keyingi mehmonxonada esladi."));
N('turizm','Ekskursiya xizmati,Turagentlik,Dam olish oromgohi','Ko‘p ko‘rilgan joyni qanday sotasiz?',"Hamma bir xil 7 ta joyga olib boradi, narx ham bir xil. Mehmonlar “Internetda ko‘rganman” deb zerikib yuradi.",
 g("Bitta kunni oddiy oila uyida non yopish bilan boshlayman",[0,15,13],"Ko‘rish emas, qatnashish","Minorani hamma suratga oldi. Tandirdan o‘zi uzgan nonni esa hech kim unutmadi."),
 b("7 ta o‘rniga 12 ta joy qilaman: bir pulga ko‘proq ko‘rgan odam ko‘proq xursand bo‘ladi",[1,5,-9],"Ko‘proq joy","12-joyda faqat haydovchi uyg‘oq edi."),
 m("Narxni 20% tushiraman",[-6,8,-2],"Arzonroq o‘shasi","Arzonroqqa ham o‘sha 7 ta joy."),
 m("Gidga har joy haqida ko‘proq raqam yodlataman",[0,0,-2],"Ma’lumot","1 417 zina haqida hamma eshitdi. Hech kim so‘ramagan edi."));
N('turizm',0,'Bo‘sh joylarni qanday sotasiz?',"Ertaga uchun 9 ta joy bo‘sh. Oxirgi daqiqada 50% arzonga sotsangiz, to‘liq narxga olganlar bilib qoladi. Bo‘sh qolsa, puli kuyadi.",
 g("9 ta joyni doimiylarga “do‘stingizni olib keling” deb sovg‘a qilaman",[1,11,13],"Bo‘sh joyni munosabatga aylantirish","9 ta joy baribir bo‘sh edi. Endi esa 9 ta yangi odam va 9 ta minnatdor doimiy bor."),
 b("50% arzonga chiqaraman: bo‘sh joydan ko‘ra yarim narx yaxshi, buni hamma tushunadi",[4,5,-12],"Oxirgi daqiqa odati","Keyingi hafta hamma oxirgi daqiqani kutdi."),
 m("Bo‘sh qoldiraman, narx obro‘si muhim",[-3,-1,3],"Narxni saqlash","Obro‘ joyida. 9 ta o‘rindiq ham."),
 m("Boshqa kompaniyaga ulgurji arzonga beraman",[3,2,-2],"Ulgurji","Ular to‘ldirdi. Mehmonlar esa kimniki ekanini bilmay ketdi."));
})();
