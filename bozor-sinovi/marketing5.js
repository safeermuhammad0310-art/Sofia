/* MARKETING, 5-to'plam. N(soha, bizneslar, savol, vaziyat, ...javoblar): soha 0 bo'lsa hammaga (MKT); bizneslar bo'sh bo'lsa butun sohaga, "!A,B" bo'lsa A va B dan boshqasiga.
   Vaziyat matni faqat shu biznesda bo'lishi mumkin bo'lgan narsani aytsin. Umumiy vaziyatga shart kerak bo'lsa: moslik.js. */
(function(){const O=(z,t,f,k,w)=>{const o=[t,f,z,k,w];o.dressed=1;o.rw=1;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const S=window.MKS=window.MKS||{},K=window.MKT=window.MKT||[],N=(k,B,q,s,...o)=>{const x={s,q,rot:1,hard:1,mk:1,o};if(B)B[0]==='!'?x.bx=B.slice(1).split(','):x.b=B.split(',');(k?S[k]=S[k]||[]:K).push(x)};
/* ---------- OVQAT ---------- */
N('ovqat','Restoran','Menyuni qanday o‘zgartirasiz?',"Menyuda eng foydali taomingiz 9-qatorda turibdi. Mehmonlar esa birinchi ikki qatorni o‘qib, buyurtma berib yuboradi.",
 g("Uni ramkaga olib, birinchi sahifaning tepasiga chiqaramiz",[8,5,4],"Menyu muhandisligi","Taom o‘zgarmadi, joyi o‘zgardi. Oy oxirida u eng ko‘p sotilgani bo‘ldi."),
 b("Birinchi qatordagi arzon taomlarni menyudan olib tashlaymiz",[3,-8,-6],"Tanlovni tortib olish","Mehmonlar o‘sha taomni so‘rab keldi va ro‘yxatda topmay, turib ketdi."),
 m("Ofitsiantga har stolda shu taomni aytishni topshiramiz",[4,2,-2],"Og‘zaki tavsiya","Sotildi. Uchinchi marta kelgan mehmon esa buni yoddan aytib berdi."),
 m("Menyuni ikki barobar qisqartiramiz",[2,4,3],"Tanlovni kamaytirish","Tezroq tanlashyapti, lekin foydali taom hali ham pastda qoldi."));
N('ovqat','Restoran','Bo‘sh kunlarni nima bilan to‘ldirasiz?',"Juma va shanba joy yo‘q, dushanbada esa 20 ta stoldan 4 tasi band. Menejer dushanbaga 40% chegirma so‘rayapti.",
 g("Dushanbada faqat shu kuni beriladigan bitta maxsus taom chiqaramiz",[5,13,8],"Kunga sabab yaratish","Odamlar arzonga emas, “boshqa kuni yo‘q” degan narsaga keldi."),
 b("40% chegirma qilamiz: bo‘sh stol baribir pul keltirmaydi",[-3,7,-6],"Chegirmaga o‘rgatish","Shanbagi mehmonlaringiz dushanbaga ko‘chdi. O‘sha taom, o‘sha odam, 40% kam pul."),
 m("Dushanba kuni dam olamiz, xarajat kamayadi",[4,-5,0],"Yopib qo‘yish","Pul tejaldi. Ijara esa dushanba kuni ham ishlayapti."),
 m("Yaqin ofislarga dushanba uchun jamoaviy stol taklif qilamiz",[4,8,3],"Yangi auditoriya","Uchta ofis rozi bo‘ldi. Qolgani dushanbada uyga shoshadi."));
N('ovqat','Restoran,Choyxona,Osh markazi,Shashlikxona','Shu xatoni qanday tuzatasiz?',"Oilaviy mehmon buyurtmasini 50 daqiqa kutdi, bolasi yig‘lab yubordi. Endi ovqat keldi, lekin hammaning kayfiyati buzilgan.",
 g("Uzr so‘rab, bolaga darrov shirinlik, ketishda uyga desert beramiz",[-2,4,14],"Cho‘qqi va yakun qoidasi","Odam o‘rtasini emas, oxirini eslaydi. Ular buni do‘stlariga yaxshi hikoya qilib aytdi."),
 b("Oshxonada odam ko‘pligini va aybdor biz emasligimizni tushuntiramiz",[0,-5,-9],"Bahona","Tushuntirish to‘g‘ri edi. Bola esa hali ham yig‘layotgan edi."),
 m("Hisobdan 10% chegirib beramiz",[-2,2,4],"Pul bilan uzr","Rahmat deyishdi. Eslab qolgani esa baribir 50 daqiqa bo‘ldi."),
 m("Hech narsa demaymiz, ovqat mazali, o‘zi unutiladi",[0,-3,-5],"Jim o‘tish","Ovqatni emas, kutishni unutishmadi."));
N('ovqat','Restoran,Kofexona,Choyxona,Pitsa va fastfud','Qaysi yozuvni qoldirasiz?',"Bitta taom, ikki xil nom. “Tovuqli salat” kuniga 6 ta, “Buvimning yozgi salati” deb yozganda 11 ta sotildi. Oshpaz “bu aldash-ku” deyapti.",
 g("Hikoyasi rost bo‘lgan 5 ta taomga nom beramiz, tarkibini ham yozamiz",[6,9,8],"Tasvirli nom","Mehmon taomni og‘ziga olishdan oldin his qildi. Tarkib esa ishonch berdi."),
 b("Hamma taomga “buvi” va “qishloq” so‘zini qo‘shamiz",[2,3,-10],"Hiylani ko‘paytirish","Menyuda 34 ta buvi chiqdi. Hech biriga ishonishmadi."),
 m("Oshpaz haq, oddiy nomlarga qaytamiz",[-1,-3,3],"Quruq nom","Halol. Va hech kimning ishtahasi ochilmadi."),
 m("Nomni emas, suratni chiroyliroq qilamiz",[2,5,1],"Surat","Surat yordam berdi. Qog‘oz menyuda esa surat yo‘q edi."));
N('ovqat','Kofexona,Nonvoyxona,Somsaxona,Qandolat va tort sexi','Hidni qanday ishlatasiz?',"Pechdan issiq hid chiqqan payt ko‘chadan kirganlar ikki barobar ko‘payadi. Pech esa faqat ertalab yonadi, kechqurun savdo sust.",
 g("Kichik partiyani odam ko‘p o‘tadigan 17:30 da pishiramiz",[4,12,6],"Hid marketingi","Bitta ham reklama chiqarmadingiz. Burun o‘zi olib keldi."),
 b("Eshik oldiga sun’iy non hidi sepadigan moslama qo‘yamiz",[-4,5,-11],"Soxta hid","Kirishdi. Ichkarida esa issiq narsa yo‘q edi."),
 m("Kechqurun hamma narsani 30% arzon sotamiz",[-1,7,-2],"Kechki chegirma","Tugadi. Endi kunduzgi mijozlar ham kechni kutyapti."),
 m("Ertalab ko‘proq pishirib, kechgacha saqlaymiz",[1,-1,-3],"Zaxira","Kechqurun hid ham, issiqlik ham qolmagan edi."));
N('ovqat','Yetkazib berish oshxonasi,Pitsa va fastfud','Qo‘ng‘iroqlarni qanday kamaytirasiz?',"Buyurtma 35 daqiqada yetadi, bu va’dangiz. Lekin har uchinchi mijoz 15-daqiqada “qayerda qoldi?” deb qo‘ng‘iroq qiladi.",
 g("Har bosqichda xabar yuboramiz: “pechda”, “qadoqlandi”, “kuryer yo‘lda”",[2,6,13],"Jarayonni ko‘rsatish","Vaqt o‘zgarmadi. Kutish esa qisqaroq tuyuldi, qo‘ng‘iroqlar tindi."),
 b("Reklamada “20 daqiqada yetkazamiz” deb yozamiz, shunda kam xavotir oladi",[1,9,-14],"Oshirilgan va’da","Endi 21-daqiqada qo‘ng‘iroq qilishadi. Haqli ravishda."),
 m("Qo‘ng‘iroqlarga yana bitta operator olamiz",[-5,2,4],"Ko‘proq operator","Hamma javob oldi. Savol esa o‘sha savol."),
 m("Yana ikkita kuryer olib, 28 daqiqaga tushiramiz",[-7,6,6],"Tezlashtirish","Tezlashdi. Mijoz baribir 15-daqiqada xavotir oldi."));
N('ovqat','To‘yxona','Juftlik qaysi zalni tanlashi uchun nima qilasiz?',"Juftliklar zalni ko‘rib, “o‘ylab ko‘ramiz” deb ketadi. Zal bo‘sh, chiroqlar o‘chiq, stullar taxlangan holda ko‘rsatiladi.",
 g("Bitta stolni to‘liq bezab, chiroq va musiqa bilan kutib olamiz",[3,13,10],"His qilish orqali sotish","Kelin o‘sha stolga o‘tirdi va telefonini olib, onasiga qo‘ng‘iroq qildi."),
 b("“Bu sanani yana uch juftlik so‘rayapti” deb shoshiltiramiz",[2,5,-12],"Soxta shoshilinch","Ikkita to‘yxonada bir xil gapni eshitgan edi."),
 m("O‘sha zahoti to‘lasa, 10% chegirma beramiz",[-3,8,1],"Tezkor chegirma","Ba’zilari to‘ladi. Zalni esa hech kim tasavvur qila olmadi."),
 m("Telefonda videolarni ko‘rsatamiz",[0,5,3],"Video","Yaxshi. Lekin ular zalda turib, telefonga qaradi."));
N('ovqat','!To‘yxona,Qandolat va tort sexi,Nonvoyxona,Yetkazib berish oshxonasi,Choyxona','Bu fikr bilan nima qilasiz?',"Sizda taom juda tez chiqadi: 3 daqiqa. Yangi mijozlar esa “demak, oldindan tayyorlab qo‘yilgan” deb shubha qilyapti.",
 g("Oshxonani ochiq qilib, har buyurtma tayyorlanishini ko‘rsatamiz",[-3,8,13],"Mehnatni ko‘rsatish","Tezlik o‘zgarmadi. Endi u shubha emas, mahorat bo‘lib ko‘rindi."),
 b("Ataylab 15 daqiqa kuttiramiz, shunda yangi pishgandek bo‘ladi",[-2,-4,-7],"Sun’iy kechikish","Och odam mahoratni emas, soatni ko‘rdi."),
 m("“Biz yangi pishiramiz” deb yozib qo‘yamiz",[0,3,3],"Quruq gap","Hamma joyda shunday yozilgan."),
 m("Tezligimizni maqtanib, sekundomer osamiz",[1,7,-1],"Tezlikni sotish","Qiziq bo‘ldi. Shubha esa yanada kuchaydi."));
/* ---------- ONLAYN ---------- */
N('onlayn','Ayollar kiyimi,Erkaklar kiyimi,Bolalar kiyimi','Qaytarishni qanday kamaytirasiz?',"Har 10 ta buyurtmadan 3 tasi “o‘lchami to‘g‘ri kelmadi” deb qaytyapti. O‘lcham jadvali bor, lekin uni 100 kishidan 6 tasi ochadi.",
 g("Rasm tagiga yozamiz: “Modelning bo‘yi 168, vazni 60, unda M”",[6,8,11],"Tanlashni osonlashtirish","Odam o‘zini jadvaldan emas, odamdan topdi. Qaytarish yarmiga tushdi."),
 b("Qaytarishni pullik qilamiz, shunda o‘ylab buyurtma berishadi",[4,-12,-9],"To‘siq qo‘yish","O‘ylashdi. Va buyurtma berishmadi."),
 m("O‘lcham jadvalini yanada batafsil qilamiz",[-1,1,2],"Ko‘proq jadval","Endi uni 100 kishidan 5 tasi ochyapti."),
 m("Kuryer eshik oldida kiyib ko‘rguncha kutadi",[-5,9,8],"Kiyib ko‘rish","Zo‘r xizmat. Kuryer esa kuniga 9 ta manzilga ulguryapti."));
N('onlayn','','Birinchi xabarga qanday javob berasiz?',"Direktda kuniga 60 kishi “narxi?” deb yozadi. Menejer faqat raqam yozadi. 60 kishidan 52 tasi shundan keyin jim bo‘lib qoladi.",
 g("Narxni aytib, bitta oson savol beramiz: “O‘zingizgami yoki sovg‘agami?”",[5,14,6],"Suhbatni savol bilan ushlash","Raqam suhbatni tugatardi, savol davom ettirdi. Yarmi javob yozdi."),
 b("Narxni aytmay, “telefon raqamingizni qoldiring” deymiz",[1,-9,-10],"Narxni yashirish","Raqam qoldirishmadi. Raqibnikini ochishdi."),
 m("Narxni postning o‘ziga yozib qo‘yamiz",[2,3,8],"Ochiq narx","Savol kamaydi, ishonch oshdi. Suhbatlar ham kamaydi."),
 m("Javobni robotga topshiramiz, 1 soniyada yozadi",[3,2,-2],"Avtojavob","Tez jim bo‘lishyapti."));
N('onlayn','!Xitoydan mahsulot keltiruvchi','Qaysi videoni reklamaga qo‘yasiz?',"Studiyadagi videoga 6 mln ketdi, telefonda olingan qutini ochish videosi esa tekin. Ikkinchisi uch barobar ko‘p buyurtma keltirdi.",
 g("Telefondagisini reklamaga qo‘yib, mijozlardan yana shunday video so‘raymiz",[5,15,8],"Mijoz videosi (UGC)","Odam reklamani emas, o‘ziga o‘xshagan odamni ko‘rdi."),
 b("Studiyadagisini qo‘yamiz: 6 mln havoga ketmasin",[-6,2,1],"Ketgan pulga achinish","6 mln allaqachon ketgan edi. Endi yoniga reklama puli ham qo‘shildi."),
 m("Studiya videosini telefonda olingandek qilib qayta montaj qilamiz",[-3,4,-3],"Tabiiylikka taqlid","O‘xshadi. Aynan “o‘xshagani” sezildi."),
 m("Ikkalasini teng pul bilan yana bir hafta sinaymiz",[-2,6,3],"A/B test","Javob o‘sha chiqdi. Bir hafta kech."));
N('onlayn','','Bu bosqichda nimani o‘zgartirasiz?',"100 kishidan 40 tasi buyurtmani boshlaydi, 11 tasi tugatadi. Forma: ism, familiya, otasining ismi, pochta, indeks, manzil, telefon, izoh.",
 g("Faqat ism va telefonni qoldiramiz, qolganini operator so‘raydi",[4,14,5],"Ishqalanishni kamaytirish","8 ta katak o‘rniga 2 ta. Reklama puli o‘zgarmadi, buyurtma ikki barobar bo‘ldi."),
 b("Formani tugatmaganlarga har soatda eslatma yuboramiz",[1,3,-12],"Bezovta qilish","Uchinchi soatda ular sizni bloklashdi."),
 m("Tepaga “Atigi 2 daqiqa vaqt oladi” deb yozamiz",[0,3,2],"Ogohlantirish","2 daqiqaligini bilib, yana bir nechtasi chiqib ketdi."),
 m("Tugatganlarga 5% chegirma beramiz",[-2,7,2],"Rag‘bat","Ishladi. Otasining ismini yozish uchun pul to‘layapsiz."));
/* ---------- CHAKANA ---------- */
N('chakana','Uy-ro‘zg‘or texnikasi,Telefon do‘koni,Mebel salon,Optika','Javonga nimani qo‘shasiz?',"Ikkita model bor: arzoni va o‘rtachasi. Ko‘pchilik arzonini oladi. Sotuvchi o‘rtachasini maqtayverib charchadi.",
 g("Yoniga ancha qimmat uchinchi modelni ham qo‘yamiz",[8,7,4],"O‘rtani tanlash effekti","Uchinchisini deyarli hech kim olmadi. Lekin o‘rtachasi endi “aqlli tanlov” bo‘lib qoldi."),
 b("Arzonini yashirib, “tugagan” deymiz",[4,-7,-13],"Yolg‘on","Bittasi omborda ko‘rib qoldi. Suratga ham oldi."),
 m("O‘rtachasining narxini arzoniga yaqinlashtiramiz",[-5,8,2],"Narxni tushirish","Olishyapti. Foydasi esa arzoninikidek."),
 m("Ikki model farqini jadval qilib osamiz",[2,4,6],"Taqqoslash","O‘qiganlar o‘rtachasini oldi. O‘qiganlar kam edi."));
N('chakana','Minimarket,Dorixona,Kitob do‘koni,O‘yinchoq do‘koni','Kassa oldini nima bilan band qilasiz?',"Kassa oldida odam o‘rtacha 3 daqiqa turadi. Hozir u yerda bo‘sh devor va “Qaytim tekshirilsin” degan yozuv bor.",
 g("Arzon, tez olinadigan mayda narsalarni qo‘l yetadigan joyga qo‘yamiz",[9,3,3],"Kassa oldi savdosi","Har beshinchi xaridor yana bitta narsa qo‘shdi. Reklama kerak bo‘lmadi."),
 b("Eng qimmat tovarni qo‘yamiz, hamma ko‘rsin",[-2,0,-1],"Noto‘g‘ri joy","Ko‘rishdi. 3 daqiqada bunday qaror qabul qilinmaydi."),
 m("Devorga kanalimizning QR kodini osamiz",[0,7,3],"Obunachi yig‘ish","Zerikkanlar obuna bo‘ldi. Nega obuna bo‘lganini esa unutdi."),
 m("Ikkinchi kassa ochamiz, kutmasin",[-6,5,8],"Tezlashtirish","Navbat yo‘qoldi. Kutish vaqti bilan birga imkoniyat ham."));
N('chakana','Gul do‘koni','8-martdan keyin savdoni qanday ushlab turasiz?',"8-martda bir kunda butun oylik savdo bo‘ldi. 9-martda esa 2 kishi keldi. Sizda 340 ta xaridorning raqami qoldi.",
 g("Ulardan muhim sanalarini so‘rab, 3 kun oldin eslatib turamiz",[5,13,12],"Sana bazasi","Erkaklar sizni gul uchun emas, unutmaslik uchun yaxshi ko‘rib qoldi."),
 b("Qolgan gullarni yarim narxda hammaga SMS qilamiz",[2,2,-7],"Shoshilinch chegirma","Kecha to‘liq narxda olganlar ham shu SMSni o‘qidi."),
 m("Keyingi 8-martga kuchliroq tayyorlanamiz",[1,-6,0],"Bir kunlik biznes","Reja zo‘r. Orada 364 kun bor."),
 m("Haftalik guldasta obunasini taklif qilamiz",[4,7,5],"Obuna","11 kishi yozildi. Barqaror, lekin kichik."));
N('chakana','Kitob do‘koni,Qurilish mollari do‘koni,Mebel salon,Dorixona,Optika,Telefon do‘koni','Internetdan arzon topganlarga nima deysiz?',"Odam do‘koningizda tovarni ko‘radi, sotuvchidan so‘raydi, keyin telefonini ochib, internetdan 7% arzonini topadi.",
 g("Farqini ochiq yozamiz: “Bugun qo‘lingizda, muammo bo‘lsa, shu yerdamiz”",[4,8,12],"Qiymatni tushuntirish","7% uchun kim bir hafta kutadi va muammosini kimga aytadi? Shu savol sotdi."),
 b("Do‘konda telefon ishlatishni taqiqlaymiz",[0,-10,-13],"Taqiq","Endi ular buni ko‘chada qilyapti. Va qaytib kirmayapti."),
 m("Narxni 7% tushiramiz",[-7,8,1],"Narxga ergashish","Internet ertasiga yana 3% tushirdi."),
 m("Sotuvchi maslahatini pullik qilamiz",[3,-7,-5],"Pullik maslahat","Maslahat so‘rashmadi. Xarid ham qilishmadi."));
/* ---------- GO'ZALLIK ---------- */
N('gozallik','!Fitnes zal','Mijozni keyingi safarga qanday bog‘laysiz?',"Mijozlar xursand ketadi, lekin qaytishi tasodif: kim 3 haftada, kim 3 oyda. “Yana kelaman” deganlarning yarmi unutadi.",
 g("Ketayotganda keyingi vaqtni hoziroq yozib qo‘yamiz",[4,12,7],"Oldindan bron","“Yana kelaman” degan gap sanaga aylandi. Sanani esa unutmaydi."),
 b("Kelmay qolganlarga “bizni unutdingizmi?” deb har hafta yozamiz",[0,2,-9],"Ta’na","Unutishmagan edi. Endi unutishga harakat qilishyapti."),
 m("Har 10-tashrif tekin bo‘ladigan karta beramiz",[-1,6,5],"Yig‘ma karta","Karta sumkada, sumka uyda, uy uzoqda."),
 m("Oyda bir marta hammaga 20% chegirma e’lon qilamiz",[-3,8,-3],"Umumiy chegirma","Hamma o‘sha haftani kutadigan bo‘ldi."));
N('gozallik','Fitnes zal,Yoga studiyasi','Tashlab ketishni qanday kamaytirasiz?',"Yanvarda 90 kishi abonement oldi. Mart kelguncha 61 tasi kelmay qo‘ydi. Birinchi ikki haftada 6 martadan ko‘p kelganlar esa qoldi.",
 g("Yangi kelganlarga “2 haftada 6 ta mashg‘ulot” topshirig‘ini beramiz",[4,9,12],"Odat ostonasi","Olti martadan keyin bu qaror emas, odat bo‘lib qoldi."),
 b("Kelmasa ham pul bizda, bemalol: shunga qarab ko‘proq abonement sotamiz",[8,-6,-12],"Kelmaganidan foyda","Pul qoldi. Yozda abonementni hech kim uzaytirmadi."),
 m("Uch oylikka katta chegirma berib, oldindan yozdiramiz",[7,2,-1],"Uzoq muddat","To‘lashdi. Kelishmadi. Uzaytirishmadi."),
 m("Kelmaganlarga murabbiy ovozli xabar yuboradi",[0,5,6],"Shaxsiy eslatma","Ba’zilari qaytdi. Oltita kuchliroq edi."));
N('gozallik','Ayollar go‘zallik saloni,Barbershop,Manikyur studiyasi,Kipriklar studiyasi,Kosmetolog','Yangi ustaga mijozni qanday o‘rgatasiz?',"Eng mashhur ustangizga 3 haftalik navbat, yangi usta esa bo‘sh o‘tiribdi. Mijozlar “yo‘q, faqat unga” deyapti.",
 g("Mashhur usta o‘zi tavsiya qiladi: “Shu ishni u mendan yaxshi qiladi”",[6,9,8],"Ishonchni ko‘chirish","Ustaning bir og‘iz gapi butun reklamangizdan kuchli chiqdi."),
 b("Aytmaymiz: mijoz kelganda yangi usta o‘tiraveradi",[3,-8,-13],"Bildirmay almashtirish","Mijoz oynada bildi."),
 m("Yangi ustaning narxini 40% tushiramiz",[1,7,-5],"Arzon usta","Kelishdi. Endi u abadiy “arzon usta”."),
 m("Mashhur ustaning narxini oshiramiz",[7,-4,1],"Talabni narx bilan boshqarish","Navbat 2 haftaga tushdi. Yangi usta hamon bo‘sh."));
N('gozallik','Massaj saloni,Sauna va hammom,Yoga studiyasi','Sovg‘a kartasini qanday sotasiz?',"Sovg‘a kartalaringiz yotibdi. Yozuvi: “150 000 so‘mlik karta”. Odamlar “pul bergandek bo‘lar ekan” deb olmayapti.",
 g("Nomini o‘zgartiramiz: “Onamga bir kunlik dam olish”",[7,11,9],"His sotish","Pul edi, g‘amxo‘rlik bo‘ldi. Ichidagi xizmat o‘sha-o‘sha."),
 b("150 000 lik kartani 120 000 ga sotamiz",[-2,5,-6],"Sovg‘ani arzonlashtirish","Sovg‘a olganlar narxini ham bilib qoldi."),
 m("Kartani qimmat qog‘ozda, zarhal bilan chop etamiz",[-4,4,4],"Bezak","Chiroyli. 150 000 degan raqam ham zarhalda."),
 m("Bayramdan bir kun oldin reklama beramiz",[-2,7,1],"Oxirgi kun","Shoshganlar oldi. Qolganlar gulni oldi."));
/* ---------- TA'LIM ---------- */
N('talim','','Sinov darsi oxirida nima qilasiz?',"Tekin sinov darsiga 30 kishi keladi, 5 tasi yoziladi. Dars zo‘r o‘tadi, oxirida esa “savollar bo‘lsa, yozing” deb tarqalishadi.",
 g("Har biriga darajasini va aynan unga 3 oylik rejani ko‘rsatamiz",[5,13,11],"Shaxsiy yo‘l xaritasi","Ular dars emas, o‘zining natijasini ko‘rdi. Yozilganlar 5 tadan 13 taga chiqdi."),
 b("“Faqat hozir yozilsangiz, 50%” deb eshikni yopib turamiz",[2,7,-14],"Bosim bilan sotish","Yozilishdi. Uyga borib, bekor qilishdi."),
 m("Sinov darsini pullik qilamiz, jiddiylari keladi",[2,-8,3],"Saralash","Jiddiylari keldi: 4 kishi."),
 m("Ertasi kuni hammaga qo‘ng‘iroq qilamiz",[0,6,2],"Keyin qo‘ng‘iroq","Hayajon kechagi kunda qolgan edi."));
N('talim','Ingliz tili markazi,Rus tili kurslari,IT kurslari,Matematika repetitori,Abituriyentlar markazi,Shaxmat maktabi,Onlayn kurs muallifi','Kursni oxirigacha yetkazish uchun nima qilasiz?',"O‘quvchilar 5-haftada tashlab ketadi. Aynan o‘sha haftada mavzu qiyinlashadi va natija hali ko‘rinmaydi.",
 g("Birinchi kunda yozdirgan ishini 5-haftada qayta bajartirib, yonma-yon qo‘yamiz",[2,7,14],"O‘sishni ko‘rsatish","O‘zining eski ishini ko‘rib, o‘quvchi kulib yubordi. Va qoldi."),
 b("Tashlab ketsa, pul qaytmasligini shartnomaga yirik harfda yozamiz",[5,-8,-9],"Qo‘rquv bilan ushlash","Pul qoldi. O‘quvchi ham, uning do‘stlari ham ketdi."),
 m("5-haftadagi mavzuni osonlashtiramiz",[0,3,-3],"Yengillashtirish","Endi 7-haftada tashlab ketishyapti."),
 m("Oxirigacha yetganlarga sertifikat va sovg‘a va’da qilamiz",[-3,5,3],"Yakuniy mukofot","Mukofot 12-haftada. Qiynalish esa bugun."));
N('talim','Xususiy bog‘cha,Robototexnika to‘garagi,Shaxmat maktabi,Matematika repetitori','Ota-onaga nimani yuborasiz?',"Ota-onalar har oy pul to‘laydi, lekin bola uyda “nima qildinglar?” degan savolga “hech narsa” deb javob beradi.",
 g("Har hafta bolaning 20 soniyalik videosi va uydagi bitta savol",[1,9,14],"Natijani ko‘rinadigan qilish","Ota-ona videoni buvisiga yubordi. Buvisi qo‘shnisiga."),
 b("Oy oxirida 6 betlik hisobot yuboramiz: hamma mezonlar bilan",[-2,-1,1],"Og‘ir hisobot","Hujjat 1 marta ochildi. O‘zingiz ochgansiz."),
 m("To‘lov eslatmasiga “rahmat” deb qo‘shib qo‘yamiz",[1,1,2],"Xushmuomalalik","Odobli eslatma. Baribir eslatma."),
 m("Yil oxirida katta konsert qilamiz",[-5,7,8],"Yillik tadbir","Yig‘lashdi. Orada 9 oy to‘lab turish kerak edi."));
N('talim','Haydovchilik maktabi','Reklamada nimani va’da qilasiz?',"Shaharda 12 ta avtomaktab, hammasi “tajribali ustozlar, qulay narx” deb yozadi. O‘quvchilardan so‘radingiz: eng katta qo‘rquvi — baqiradigan ustoz.",
 g("“Bizda baqirishmaydi. Baqirsa, dars tekin”",[3,15,12],"Og‘riqqa kafolat","12 ta maktabdan bittasi odamning rostakam qo‘rquvini aytdi."),
 b("“Imtihondan 100% o‘tasiz”",[2,6,-14],"Bajarib bo‘lmaydigan va’da","Birinchi yiqilgan o‘quvchi shu yozuvni suratga oldi."),
 m("“Eng tajribali ustozlar bizda”",[0,2,1],"Umumiy gap","13-maktab ham shunday deb ochildi."),
 m("“Eng arzoni bizda”",[-4,9,-3],"Arzonlik","Kelishdi. “Nega arzon?” degan savol bilan."));
/* ---------- TIBBIYOT ---------- */
N('tibbiyot','!Veterinar klinika,Uyga hamshira chaqirish','Kelmay qolishni qanday kamaytirasiz?',"Yozilgan 10 bemordan 3 tasi kelmaydi va aytmaydi ham. Shifokor bo‘sh o‘tiradi, boshqalar esa navbat topolmaydi.",
 g("Bir kun oldin xabar: “Kelasizmi? 1 — ha, 2 — boshqa kunga”",[5,6,9],"Oson javobli eslatma","Bekor qilish osonlashdi va aynan shuning uchun bo‘sh joylar oldindan bilinadigan bo‘ldi."),
 b("Kelmaganlarni boshqa yozmaymiz",[-1,-11,-10],"Jazolash","Birining onasi kasal ekan. U buni sharhga yozdi."),
 m("Har soatga ikki kishidan yozamiz, biri kelmasa, ikkinchisi bor",[4,2,-9],"Ustma-ust yozish","Ikkalasi ham keldi."),
 m("Yozilishda oldindan to‘lov olamiz",[4,-6,1],"Oldindan to‘lov","Kelmaydiganlar kamaydi. Yoziladiganlar ham."));
N('tibbiyot','Tish klinikasi,Ko‘z klinikasi,Diagnostika markazi,Laboratoriya,Bolalar shifokori','Qo‘rqib kelmayotganlarga nima deysiz?',"So‘rovda chiqdi: odamlar sizga narx tufayli emas, qo‘rqqani uchun kelmayapti. Reklamangizda esa asbob-uskunalar surati turibdi.",
 g("Jarayonni daqiqama-daqiqa, oddiy tilda ko‘rsatadigan video qilamiz",[1,12,14],"Noma’lumlikni olib tashlash","Odam og‘riqdan emas, noma’lumlikdan qo‘rqar ekan."),
 b("“Davolanmasangiz, oqibati og‘ir” degan suratlar qo‘yamiz",[1,-6,-11],"Qo‘rqitish","Qo‘rqqan odam yanada uzoqroqqa ketdi."),
 m("“Mutlaqo og‘riqsiz!” deb yozamiz",[1,8,-7],"Ortiqcha va’da","Keldi. Ozgina og‘ridi. Shuni yozdi."),
 m("Yangi uskunaning narxi va davlatini yozamiz",[-1,2,3],"Texnika bilan maqtanish","Uskuna qimmat ekan. Qo‘rquv o‘z joyida."));
N('tibbiyot','Psixolog','Birinchi qadamni qanday osonlashtirasiz?',"Sahifangizni 4 000 kishi o‘qiydi, oyiga 3 kishi yoziladi. Ko‘pchilik “meni tanib qolishsa-chi?” deb xavotir oladi.",
 g("“Birinchi savolni ismsiz yozing” degan yashirin so‘rov ochamiz",[1,12,13],"Kichik birinchi qadam","60 kishi ismsiz yozdi. To‘qqiztasi keyin ismini aytdi."),
 b("Mijozlarning hikoyasini ismini o‘zgartirib, post qilamiz",[1,5,-14],"Birovning siri","Bittasi o‘zini tanidi. Boshqalar esa navbat o‘ziga kelishidan qo‘rqdi."),
 m("Birinchi seansga 50% chegirma beramiz",[-3,5,0],"Chegirma","To‘siq narx emas edi."),
 m("Diplom va sertifikatlarni tepaga qadab qo‘yamiz",[0,2,5],"Malaka","Ishonishdi. Yozilishga esa baribir botinishmadi."));
N('tibbiyot','Veterinar klinika','Egasi bilan aloqani qanday saqlaysiz?',"Mijozlar faqat hayvoni kasal bo‘lganda keladi, bu yiliga bir marta. Sizda esa 600 ta it va mushukning ismi, yoshi va zoti yozilgan.",
 g("Emlash sanasidan oldin hayvon nomidan xabar yuboramiz: “Emlashimga 5 kun qoldi. Barsik”",[5,13,10],"Shaxsiy eslatma","Hech kim Barsikning xabarini o‘chirmadi."),
 b("Hammaga haftada uch marta dori reklamasi yuboramiz",[2,-3,-10],"Spam","Barsikning egasi sizni blokladi."),
 m("Yiliga bir marta eng chiroyli mushuk tanlovini o‘tkazamiz",[-3,10,4],"Tanlov","Hamma o‘z mushugiga ovoz berdi. Emlash esa unutildi."),
 m("Doimiylarga 5% chegirma kartasi beramiz",[-1,3,3],"Karta","Yiliga bir marta 5%. Kartani kim eslaydi?"));
/* ---------- AVTO ---------- */
N('avto','Avtoservis,Shina markazi,Avto tyuning,Detayling studiyasi','Mijoz nima uchun to‘layotganini qanday ko‘rsatasiz?',"Usta bir ishni 15 daqiqada qildi. Mijoz: “15 daqiqaga shuncha pulmi?” Usta esa buni 20 yil o‘rgangan.",
 g("Almashtirilgan qismni ko‘rsatib, nimadan saqlab qolganimizni aytamiz",[4,5,13],"Qiymatni ko‘rinadigan qilish","Mijoz 15 daqiqani emas, qo‘lidagi yeyilgan qismni ko‘rdi."),
 b("Keyingi safar ataylab 2 soat ushlab turamiz",[-1,-5,-8],"Vaqtni cho‘zish","Ikkinchi soatda usta choy ichayotganini mijoz ham ko‘rdi."),
 m("“20 yillik tajriba” deb devorga yozamiz",[0,3,4],"Tajriba yozuvi","Hurmat oshdi. Narx savoli qoldi."),
 m("Bir oz tushib beramiz, ketib qolmasin",[-4,3,-3],"Savdolashish","Endi u hammaga “so‘rasang, tushadi” deb aytyapti."));
N('avto','Avtosalon','Sinov haydovini qanday o‘tkazasiz?',"Mijozlar mashinani salonda ko‘radi, atrofida aylanadi va ketadi. Sinov haydovini 100 kishidan 8 tasi so‘raydi, ulardan esa 5 tasi oladi.",
 g("Hammaga o‘zimiz taklif qilamiz: “Uyingizgacha haydab boring”",[4,14,8],"Egalik hissi","Mashina uning hovlisida turdi. Qaytarib berish qiyinroq bo‘lib qoldi."),
 b("Sinov haydovini faqat zaklad berganlarga ruxsat qilamiz",[2,-10,-6],"To‘siq qo‘yish","8 kishi ham so‘ramay qo‘ydi."),
 m("Salonga kattaroq ekran qo‘yib, mashina videosini aylantiramiz",[-6,4,2],"Video","Zo‘r video. Rulni ushlab bo‘lmaydi."),
 m("Sinovdan keyin darrov 3% chegirma aytamiz",[-4,8,0],"Erta chegirma","U hali narxni so‘ramagan edi."));
N('avto','Taksi xizmati,Avto ijara,O‘quv mashinasi ijarasi','Yomon bahoni qanday kamaytirasiz?',"Baholarning yarmi past: “mashina kechikdi”. Tekshirdingiz: o‘rtacha 3 daqiqa kechikyapti, lekin mijoz buni oldindan bilmaydi.",
 g("Vaqtni 5 daqiqa ko‘proq aytamiz va oldinroq boramiz",[0,6,13],"Kutilmani boshqarish","Kechikkan mashina “erta keldi” bo‘lib qoldi. Mashina o‘sha-o‘sha."),
 b("Past baho qo‘yganlarga qo‘ng‘iroq qilib, o‘zgartirishni so‘raymiz",[0,-4,-12],"Bahoga bosim","Endi sharhda kechikish ham, qo‘ng‘iroq ham bor."),
 m("5 ta yangi mashina qo‘shamiz",[-11,7,5],"Quvvatni oshirish","Kechikish 1 daqiqaga tushdi. Kassa ham."),
 m("Har kechikishga keyingi safar 10% beramiz",[-3,5,4],"Tovon","Yaxshi tovon. Kechikish esa odat bo‘lib qoldi."));
N('avto','Avtomoyka,Detayling studiyasi','Yomg‘irli kunda nima qilasiz?',"Prognozda yomg‘ir bo‘lsa, mijoz kelmaydi: “baribir kir bo‘ladi”. Oyiga 9 kun bo‘sh turasiz.",
 g("“Yuvgandan keyin 48 soatda yomg‘ir yog‘sa, qaytadan tekin yuvamiz”",[4,14,11],"Xavfni o‘ziga olish","E’tirozning o‘zi reklamaga aylandi. Qaytib kelganlar esa kutilganidan kam chiqdi."),
 b("Yomg‘irli kunlari yarim narxda yuvamiz",[-2,3,-2],"Chegirma","Yarim narxda ham mashina kir bo‘ladi."),
 m("Yomg‘irli kunlari faqat salon ichini tozalash taklif qilamiz",[4,6,4],"Boshqa xizmat","Yaxshi topilma. Ko‘plar buni eshitmay qoldi."),
 m("O‘sha kunlari yopamiz, ish haqi tejaladi",[3,-7,0],"Yopish","Yomg‘ir yog‘madi. Siz yopiq edingiz."));
/* ---------- QURILISH ---------- */
N('qurilish',"Uy ta'miri brigadasi,Interyer dizayn studiyasi,Oshxona mebeli,Plastik oyna",'Portfolioni qanday ko‘rsatasiz?',"Sahifangizda 80 ta chiroyli tayyor ish surati bor. Odamlar “zo‘r” deb yozadi, lekin buyurtma bermaydi: “rostdan ham shunaqa chiqadimi?”",
 g("Bitta xonadonni boshidan oxirigacha, muammolari bilan turkum qilamiz",[1,13,14],"Jarayonni ko‘rsatish","80 ta tayyor suratga emas, bitta qiyshiq devor to‘g‘rilanganiga ishonishdi."),
 b("Internetdan yanada chiroyli suratlar qo‘shamiz",[0,5,-14],"Birovning ishi","Suratdagi uy Italiyada ekan. Kimdir topib qo‘ydi."),
 m("Suratlar sonini 200 taga yetkazamiz",[0,3,1],"Ko‘proq surat","200 ta “zo‘r” va o‘sha savol."),
 m("Har suratga narxini yozamiz",[2,4,7],"Ochiq narx","Aniq bo‘ldi. “Shunaqa chiqadimi?” degan savol qoldi."));
N('qurilish','Elektrik xizmati,Santexnik xizmati,Konditsioner o‘rnatish','Mijoz raqamingizni saqlab qolishi uchun nima qilasiz?',"Ustani odam faqat muammo chiqqanda, 2 daqiqada qidiradi. Sizdan xizmat olganlarning ko‘pi ikkinchi safar boshqa ustani chaqiribdi.",
 g("Ish tugagach, hisoblagich yoniga raqamli stiker yopishtiramiz",[1,13,6],"Kerak joydagi eslatma","Muammo chiqqan joyda raqam ham turibdi. Arzongina stiker eng yaxshi reklamangiz bo‘ldi."),
 b("Har kuni SMS yuboramiz, unutmasin",[-3,-2,-12],"Bezovta qilish","Unutishmadi. Bloklashdi."),
 m("Instagramda har kuni post qilamiz",[-2,5,3],"Ijtimoiy tarmoq","Suv oqayotgan odam Instagramga kirmaydi."),
 m("Chiroyli vizitka beramiz",[-1,4,2],"Vizitka","Vizitka qayerdadir bor. Qayerdaligini hech kim bilmaydi."));
N('qurilish','Ko‘chmas mulk agentligi,Qurilish kompaniyasi','Uyni qanday ko‘rsatasiz?',"Xonadon 4 oydan beri sotilmayapti. E’lonida: “3 xonali, 78 kv, 5/9, ta’mirli”. Yonida shunga o‘xshash 40 ta e’lon bor.",
 g("Kimga mosligini yozamiz: “Bola maktabga 4 daqiqada, yo‘l kesib o‘tmay boradi”",[3,14,10],"Foyda tilida yozish","78 kv metrni 40 tasi yozgan edi. 4 daqiqani hech kim."),
 b("“Oxirgi xonadon, ertaga narx oshadi!” deb yozamiz",[1,3,-12],"Soxta shoshilinch","E’lon 4 oydan beri turganini sayt o‘zi yozib qo‘ygan."),
 m("Narxni 5% tushiramiz",[-6,8,0],"Narx","Qo‘ng‘iroq ko‘paydi. Hammasi “yana tushasizmi?” deb boshlandi."),
 m("E’longa yana 25 ta surat qo‘shamiz",[0,4,3],"Ko‘proq surat","Hammasi bo‘sh xona edi."));
N('qurilish','Quyosh panellari,Plastik oyna,Konditsioner o‘rnatish','Qimmat narxni qanday tushuntirasiz?',"Mijozlar umumiy narxni eshitib, “o‘ylab ko‘raman” deydi. Mahsulot 10 yil xizmat qiladi va har oy pul tejaydi, lekin buni hech kim hisoblamaydi.",
 g("Uning to‘lov qog‘ozini olib, oyiga qancha tejashini hisoblab beramiz",[5,12,12],"Qiymatni hisoblab berish","Katta xarajat kichik oylik foydaga aylandi. Raqam ham uning o‘ziniki edi."),
 b("Narxni telefonda aytmaymiz, faqat uyiga borganda aytamiz",[1,-6,-10],"Narxni yashirish","“Demak, juda qimmat” deb o‘zi javob topdi."),
 m("Arzonroq, 3 yillik modelni taklif qilamiz",[2,6,-6],"Arzon variant","Olishdi. Uch yildan keyin sizni eslashadi. Yomon ma’noda."),
 m("Bo‘lib to‘lash taklif qilamiz",[3,10,3],"Bo‘lib to‘lash","To‘siq pasaydi. Nega kerakligini esa hali ham bilishmaydi."));
/* ---------- XIZMAT ---------- */
N('xizmat','','Tavsiyalarni qanday ko‘paytirasiz?',"So‘radingiz: mijozlarning 70% i tanishining gapi bilan kelgan. Siz esa hech qachon hech kimdan tavsiya so‘ramagansiz.",
 g("Ish topshirilgan, mijoz eng xursand paytda so‘raymiz va tayyor matn beramiz",[4,15,8],"Tavsiyani so‘rash vaqti","Odamlar tavsiya qilishga rozi edi. Hech kim so‘ramagan ekan."),
 b("Har tavsiya uchun pul to‘laymiz, lekin buni yashirin tutamiz",[-3,8,-12],"Yashirin to‘lov","Do‘sti buni bilib qoldi. Ikkalasi ham ketdi."),
 m("Sahifaga “Bizni do‘stlaringizga ayting” deb yozamiz",[0,2,1],"Umumiy chaqiriq","Hammaga aytilgan gapni hech kim o‘ziga olmadi."),
 m("Bir yil oldingi mijozlarga qo‘ng‘iroq qilamiz",[-1,6,3],"Kech so‘rash","“Ha, yaxshi edi shekilli” deyishdi."));
N('xizmat','To‘y fotografi,Videograf,To‘y tashkilotchisi','Uchta paketni qanday nomlaysiz?',"Sizda uchta paket: “Ekonom”, “Standart”, “Premium”. Kelin-kuyovlar “Ekonom”ni so‘rashga uyaladi, “Premium”dan esa qo‘rqadi va jim ketadi.",
 g("Hajmiga qarab nomlaymiz: “Marosim”, “Butun kun”, “Butun hafta”",[6,10,9],"Nomning ma’nosi","Endi ular pulini emas, to‘yini tanlayapti."),
 b("“Ekonom”ni “Kambag‘albop” deb hazil qilamiz, tilda qoladi",[-3,2,-15],"Mijoz ustidan hazil","Tilda qoldi. Sizning nomingiz bilan birga."),
 m("Uchalasini bitta narxga birlashtiramiz",[-2,1,4],"Bitta paket","Oddiy bo‘ldi. Kichik to‘yi borlar ketdi."),
 m("“Premium”ga oltin rang va toj belgisi qo‘yamiz",[1,3,-1],"Bezak","Qo‘rquv ham oltin rangga kirdi."));
N('xizmat','Buxgalteriya xizmati,Yuridik maslahat','Bilimingizni tekin ulashasizmi?',"Kanalda tekin maslahat berasiz. Sherigingiz norozi: “Hammasini aytib qo‘ysak, bizga kim pul to‘laydi?”",
 g("“Nima qilish kerak”ni tekin aytamiz, “siz uchun qilib berish”ni sotamiz",[4,12,14],"Kontent marketing","Bilib olganlar ishning qanchaligini ham bilib oldi. Va sizga topshirdi."),
 b("Postni eng muhim joyida uzib, “davomi pullik” deb yozamiz",[2,-7,-11],"Garovga olish","Davomini boshqa kanaldan topishdi. Bepul."),
 m("Tekin maslahatni to‘xtatamiz",[1,-9,-3],"Yopilish","Bilim o‘zingizda qoldi. Mijozlar ham o‘z uyida."),
 m("Faqat yangi qonunlarni ko‘chirib qo‘yamiz",[0,2,1],"Quruq axborot","Foydali. Qonunni esa boshqalar ham ko‘chiryapti."));
N('xizmat',"Kimyoviy tozalash,Uy tozalash xizmati,Kiyim tikish atelyesi,Telefon ta'miri,Ko‘chish va yuk tashish",'Bu kichik sirpriz nima bo‘ladi?',"Mijoz xizmatdan rozi, lekin u haqida hech kimga gapirmaydi: “yaxshi, odatdagidek”. Har buyurtmaga 3 000 so‘mlik sirpriz qo‘shishga pul bor.",
 g("Kutilmagan joyda qo‘lda yozilgan bitta iliq xat qoldiramiz",[0,10,13],"Kutilmagan g‘amxo‘rlik","Odam “odatdagidek”ni emas, kutmaganini gapirib beradi. Xatni suratga olishdi."),
 b("3 000 so‘m chegirma beramiz",[-2,1,0],"Sezilmas chegirma","Hech kim sezmadi. Hatto hisobchingiz ham."),
 m("Logotipli ruchka beramiz",[-1,3,2],"Suvenir","Uyda sakkizinchi ruchka bo‘ldi."),
 m("Pulni yig‘ib, oy oxirida bitta katta sovg‘a o‘ynaymiz",[-2,8,1],"Lotereya","Bitta odam gapirdi. Qolgan 200 tasi yutqazdi."));
/* ---------- TURIZM ---------- */
N('turizm','Turagentlik,Ekskursiya xizmati,Umra va haj xizmati','Mijoz qo‘rquvini qanday olasiz?',"Odamlar safarni xohlaydi, lekin oxirgi qadamda to‘xtaydi: “Borganimizda hammasi boshqacha chiqsa-chi?”",
 g("Shu safardan kecha qaytgan mijoz bilan bog‘lab qo‘yamiz",[2,12,14],"Jonli ijtimoiy isbot","Siz emas, qaytib kelgan odam gapirdi. Kamchiligini ham aytdi va aynan shu ishontirdi."),
 b("“Hammasi rasmdagidan ham zo‘r” deymiz",[1,6,-12],"Oshirib maqtash","Rasmdagidek chiqdi. Va’da esa rasmdan ham zo‘r edi."),
 m("Shartnomani 14 betga yetkazamiz: hammasi yozilgan",[0,-4,2],"Ko‘p hujjat","Endi 14 ta yangi qo‘rquv bor."),
 m("Bugun to‘lasa, 5% chegirma beramiz",[-3,7,-1],"Chegirma","5% qo‘rquvni olmadi."));
N('turizm','Mehmonxona,Mehmon uyi,Dam olish oromgohi','Mehmon to‘g‘ridan-to‘g‘ri sizdan bron qilishi uchun nima qilasiz?',"Mehmonlarning 80% i bron saytidan keladi, sayt har bronning 15% ini oladi. Ikkinchi marta kelganlar ham o‘sha saytdan yozilyapti.",
 g("Ketayotganda: “Keyingi safar o‘zimizga yozing, kech chiqish tekin”",[7,8,8],"To‘g‘ridan-to‘g‘ri kanal","15% saytga emas, mehmonning o‘ziga ketdi. Qisman."),
 b("Saytdan darhol chiqib ketamiz",[-6,-15,-2],"Kanalni uzish","Komissiya yo‘qoldi. Mehmonlarning 80% i ham."),
 m("Saytdagi narxni 15% oshiramiz",[4,-7,-5],"Narxni ko‘tarish","Ro‘yxatda 3-sahifaga tushdingiz."),
 m("Xonaga saytimiz manzilini yozib qo‘yamiz",[0,4,2],"Eslatma","Ko‘rishdi. Nega o‘tish kerakligi yozilmagan edi."));
N('turizm','Kinoteatr,Bouling va bilyard,Kvest xonasi,Bolalar o‘yin markazi','Guruhlarni qanday jalb qilasiz?',"Sizga hech kim yolg‘iz kelmaydi: o‘rtacha 4 kishi. Lekin hamma reklamangiz bitta odamga gapiradi: “Keling, dam oling!”",
 g("Guruhni yig‘adigan odamga gapiramiz: “3 do‘stingizni yozing, joyni biz ushlab turamiz”",[4,15,6],"Tashkilotchini topish","Har guruhda bitta tashkilotchi bor. Siz uning ishini osonlashtirdingiz."),
 b("Yolg‘iz keladiganlarga chegirma beramiz, bozor ochiladi",[-3,1,0],"Yo‘q auditoriya","Uch kishi keldi. Alohida-alohida."),
 m("Reklamani to‘rt barobar ko‘paytiramiz",[-9,9,0],"Ko‘p reklama","Ko‘rishdi. Kim bilan borishni esa o‘ylashmadi."),
 m("Katta guruhga katta chegirma e’lon qilamiz",[-3,9,2],"Guruh chegirmasi","Yaxshi. Lekin 4 kishini kelishtirish baribir qiyin."));
N('turizm','','Mehmonni qanday kuzatasiz?',"Mehmonlar vaqtini zo‘r o‘tkazadi. Chiqishda esa: hisob, imzo, “eshikni yoping”. Sharhlarda hamma narsa haqida iliq, xotira esa quruq.",
 g("Chiqishda birga tushgan suratni va shaxsiy xayrlashuvni tayyorlaymiz",[-1,11,13],"Cho‘qqi va yakun qoidasi","Butun kunni oxirgi 2 daqiqa bilan eslab qolishdi."),
 b("Chiqishda “5 yulduz qo‘ymasangiz, chiqarmaymiz” deb hazil qilamiz",[0,3,-9],"Noqulay hazil","5 yulduz qo‘yishdi. Uyga borib, o‘zgartirishdi."),
 m("Kirishdagi kutib olishni yanada tantanali qilamiz",[-4,5,5],"Kuchli boshlanish","Boshlanishi zo‘r. Oxiri esa hali ham “eshikni yoping”."),
 m("Chiqishda keyingi safarga chegirma kuponi beramiz",[-1,6,1],"Kupon","Kupon mashina bardachogida qoldi."));
/* ---------- HAMMAGA MOS ---------- */
N(0,'','Qaysi va’dani yozasiz?',"Reklamangizda 7 ta afzallik yozilgan. 50 kishidan “nimani eslab qoldingiz?” deb so‘radingiz. 41 tasi: “Hech narsani”.",
 g("Mijozga eng kerakli bittasini qoldiramiz, qolgan 6 tasini o‘chiramiz",[1,14,8],"Bitta xabar qoidasi","7 ta to‘p birdan otilsa, bittasi ham ushlanmaydi. Bittasini hamma ushladi."),
 b("Yozuvni ikki barobar kattalashtirib, 7 tasini ham qoldiramiz",[-3,1,-1],"Kattaroq shovqin","Endi hech narsani uzoqdan ham eslab qolishmayapti."),
 m("Afzalliklarni 3 taga tushiramiz",[0,6,4],"Qisqartirish","Yaxshiroq. 50 kishidan 19 tasi bittasini esladi."),
 m("Har hafta bittadan navbat bilan aytamiz",[-1,5,3],"Turkum","Har hafta boshqa gap. “Ular nima qilardi o‘zi?”"));
N(0,'','Narxni qanday yozasiz?',"Marketolog eski narxni o‘chirib, yonida yangisini ko‘rsatishni so‘rayapti. Muammo: siz hech qachon o‘sha “eski” narxda sotmagansiz.",
 g("Rost taqqoslash yozamiz: “Alohida olinsa — 320, birga — 250”",[4,9,10],"Halol langar","Miya baribir taqqoslaydi. Siz unga rost raqam berdingiz."),
 b("Yozaveramiz, hamma shunday qiladi, kim tekshiradi?",[4,8,-15],"Soxta langar","Bir mijozda o‘tgan oygi chek saqlanib qolgan ekan."),
 m("Hech narsa bilan taqqoslamay, faqat narxni yozamiz",[0,-2,5],"Yalang‘och narx","Halol. Lekin qimmatmi, arzonmi — har kim o‘zicha taxmin qildi."),
 m("Avval bir oy qimmat sotib, keyin tushiramiz",[-3,-6,1],"Langar yaratish","Endi rost. Bir oylik savdo evaziga."));
N(0,'','Kimni nishonga olasiz?',"Reklama ikki guruhga ketdi. A: 1 000 kishi bosdi, 4 tasi oldi. B: 90 kishi bosdi, 11 tasi oldi. Ikkalasiga bir xil pul ketgan.",
 g("Pulni B guruhga o‘tkazamiz va ularga o‘xshaganlarni qidiramiz",[6,14,4],"Sotuv bo‘yicha qaror","1 000 ta bosish chiroyli raqam edi. 11 ta mijoz esa pul."),
 b("A guruhga ko‘proq pul beramiz: qiziqish 11 barobar katta-ku",[-9,3,0],"Chiroyli raqamga aldanish","Yana 1 000 kishi bosdi. Yana 4 tasi oldi."),
 m("Ikkalasiga teng davom etamiz, raqam yig‘ilsin",[-4,6,1],"Kutish","Bir oydan keyin ham B yutib turibdi."),
 m("A guruh nega olmayotganini so‘rovnoma bilan o‘rganamiz",[-1,2,3],"Tadqiqot","Javob: “Shunchaki qiziq edi”."));
N(0,'','Kamchiligingizni aytasizmi?',"Sizda bitta aniq kamchilik bor va uni har uchinchi mijoz so‘raydi: joyingiz markazdan uzoq. Reklamada esa bu haqda jim turasiz.",
 g("“Uzoqdamiz. Shuning uchun narximizda markazning ijarasi yo‘q” deb yozamiz",[4,12,13],"Kamchilikni tan olish","Bitta kichik kamchilikni o‘zingiz aytdingiz, qolgan gaplaringizga ham ishonishdi."),
 b("“Shahar markazidan 5 daqiqa” deb yozamiz: tunda, bo‘sh yo‘lda rost",[1,8,-14],"Yarim rost","Mijoz kunduzi keldi. 35 daqiqada."),
 m("Uzoqligimizni faqat so‘raganlarga aytamiz",[0,-1,-3],"Jim turish","Yo‘lda bilib, qaytib ketganlar bo‘ldi."),
 m("Uzoqdan kelganlarga yo‘l pulini qaytaramiz",[-6,8,8],"Tovon","Chiroyli ish. Har mijoz endi qimmatroq turadi."));
N(0,'','Bu mijozlarga nima yuborasiz?',"So‘rov yuborib, javob kutib, keyin yo‘qolib qolgan 200 kishi bor. Ularga oxirgi marta uch oy oldin yozgansiz.",
 g("Bitta qisqa savol yozamiz: “Bu masala hali ham dolzarbmi?”",[4,13,4],"Oson javob beriladigan savol","200 kishidan 47 tasi javob berdi. Yarmi uch oydan beri kechiktirib yurgan ekan."),
 b("Hammaga 2 betlik taqdimot va narxlar ro‘yxatini yuboramiz",[0,1,-3],"Og‘ir xabar","Fayl ochilmadi. Uzun xabar “keyin o‘qiyman” papkasiga tushdi."),
 m("Ularga maxsus 20% chegirma yuboramiz",[-3,8,-2],"Chegirma","Olishdi. Narx sabab emas edi, siz esa 20% berdingiz."),
 m("Uch oy o‘tdi, yangi mijoz qidiramiz",[-5,3,0],"Yangidan boshlash","Yangi mijoz beshta eskisidan qimmatga tushdi."));
N(0,'','Birinchi nimani so‘raysiz?',"Yangi odamga darrov eng qimmat xizmatingizni taklif qilasiz. 100 kishidan 2 tasi rozi bo‘ladi.",
 g("Avval kichik va oson narsani taklif qilamiz, kattasini keyin",[5,13,8],"Eshikka oyoq qo‘yish","Kichik “ha” kattasiga yo‘l ochdi. 22 kishi boshladi, 9 tasi kattasiga o‘tdi."),
 b("100 kishidan 2 tasi yetadi, 10 ming kishiga yozamiz",[-6,6,-9],"Songa zo‘r berish","10 ming kishi sizni “o‘sha yozadiganlar” deb eslab qoldi."),
 m("Eng qimmat xizmatning narxini tushiramiz",[-6,7,-1],"Narx","5 kishi rozi bo‘ldi. Foyda esa 2 kishinikidek."),
 m("Avval yanada qimmatini aytib, keyin shuni taklif qilamiz",[4,4,-2],"Eshikka yuz bilan urilish","Ishladi. Ba’zilari o‘yinni sezib qoldi."));
N(0,'','Bu raqamni kimga va qanday aytasiz?',"Hisobladingiz: bitta doimiy mijoz sizga bir yilda o‘rtacha 11 marta keladi. Siz esa yangi mijozga ham, doimiysiga ham bir xil pul sarflaysiz.",
 g("Reklama pulining bir qismini doimiylarni ushlab turishga ajratamiz",[6,7,12],"Mijozning umrlik qiymati","11 marta kelgan mijozni saqlash bitta yangisini topishdan arzon chiqdi."),
 b("Doimiylar baribir keladi, hamma pulni yangilarga beramiz",[-4,8,-9],"Doimiyni unutish","Yangilar kirdi. Doimiylar yangilarga berilgan chegirmani ko‘rib, chiqdi."),
 m("Doimiylarga narxni sekin oshiramiz: ular o‘rganib qolgan",[7,-5,-11],"Sodiqlikdan foydalanish","Sodiqlik uchun jarima solgandek bo‘ldi."),
 m("Doimiylarga umumiy “rahmat” posti yozamiz",[0,2,3],"Umumiy rahmat","Layk bosishdi."));
N(0,'','Qaysi suratni qo‘yasiz?',"Reklamangizda tayyor internet surati: oq xalatli, oq tishli, kulib turgan odamlar. Xuddi shu surat raqib reklamasida ham chiqib qoldi.",
 g("O‘z jamoamizni, o‘z joyimizda, telefonda suratga olamiz",[2,11,14],"Haqiqiylik","Chiroyli emas, lekin rost. Kelgan odam suratdagini darrov tanidi."),
 b("Boshqa tayyor surat topamiz, bunisi yanada chiroyliroq",[-1,2,-3],"Begona yuz","Bir oydan keyin u ham raqibda chiqdi."),
 m("Suratni olib tashlab, faqat yozuv qoldiramiz",[0,3,2],"Yozuvli reklama","Toza. Kim ekaningiz esa ko‘rinmayapti."),
 m("Raqibga “suratimizni oling” deb yozamiz",[0,-1,-2],"Janjal","Surat ikkalangizniki ham emas ekan."));
N(0,'','Tugmaga nima deb yozasiz?',"Reklamadagi tugmada “Yuborish” deb yozilgan. 1 000 kishidan 21 tasi bosadi.",
 g("Odam nima olishini yozamiz: “Narxni bilib olish”",[2,13,5],"Aniq chaqiriq","“Yuborish” sizga kerak edi. “Bilib olish” unga."),
 b("“HOZIROQ BOSING!!!” deb qizil qilamiz",[0,3,-8],"Baqiriq","Uchta undov belgisi uchta shubha bo‘lib chiqdi."),
 m("Tugmani ikki barobar kattalashtiramiz",[0,5,0],"Ko‘rinish","Ko‘rindi. Nega bosish kerakligi ko‘rinmadi."),
 m("Yoniga yana 4 ta tugma qo‘shamiz: qaysi birini xohlasa",[0,-4,-2],"Ko‘p tanlov","5 ta tugma, 14 ta bosish."));
N(0,'','Yangi narxni qanday e’lon qilasiz?',"Xarajat oshdi, narxni 12% ko‘tarmasangiz bo‘lmaydi. Doimiy mijozlaringiz buni birinchi bo‘lib sezadi.",
 g("Sababini oldindan ochiq yozamiz, doimiylarga bir oy eski narxni qoldiramiz",[5,4,13],"Oldindan ogohlantirish","Hech kim xursand bo‘lmadi. Lekin hech kim aldangandek ham his qilmadi."),
 b("Aytmaymiz, sezmasa, sezmasin",[8,-6,-13],"Jimgina oshirish","Birinchi sezgan odam guruhga yozdi. Skrinshot bilan."),
 m("Narxni qoldirib, xizmatni sezdirmay kamaytiramiz",[6,-3,-10],"Yashirin kamaytirish","Sezishdi. Buni oshgan narxdan ham yomon ko‘rishdi."),
 m("Narxni 12 emas, 4% dan uch marta oshiramiz",[4,-3,-3],"Bo‘lib oshirish","Uch marta “yana oshdimi?” degan savol eshitdingiz."));
N(0,'','Bo‘sh joyga nima yozasiz?',"Kanalda 3 000 obunachi, lekin postlarni 200 kishi o‘qiydi. Oxirgi 30 ta postning 28 tasi: “Bizda bor. Narxi. Telefon”.",
 g("4 ta foydali postga 1 ta savdo posti nisbatiga o‘tamiz",[0,12,12],"Avval foyda berish","Kanal vitrinadan maslahatchiga aylandi. Savdo postini endi kutib o‘qishadi."),
 b("Postni kuniga 6 taga ko‘paytiramiz: 200 emas, 1 200 marta o‘qiladi",[0,-6,-7],"Ko‘p post","O‘qish ko‘paymadi. Chiqib ketish ko‘paydi."),
 m("Obunachi sotib olib, 10 000 taga yetkazamiz",[-5,1,-8],"Soxta obunachi","10 000 obunachi, 190 o‘qish."),
 m("Har hafta sovg‘a o‘ynaymiz",[-4,9,-1],"Sovg‘a","Sovg‘a yaxshi o‘qildi. Faqat sovg‘a."));
N(0,'','Vaqtni qanday tejaysiz?',"Mijozlar sizdan so‘raydigan 10 ta savolning 7 tasi bir xil. Har javobga 6 daqiqa ketadi, ba’zilari javobni kutmay ketadi.",
 g("O‘sha 7 savolga 7 ta qisqa video qilib, savolga video bilan javob beramiz",[4,11,9],"Savollardan kontent","Bitta javob ming marta ishladi. Yangi odamlar ham shu videolardan keldi."),
 b("Savol berganlarga “saytda yozilgan, o‘qing” deymiz",[1,-8,-11],"Haydab yuborish","O‘qishdi. Raqibning saytini."),
 m("Tayyor matnlarni saqlab, nusxalab yuboramiz",[3,2,1],"Tayyor matn","Tez. Matn robotnikiga o‘xshab qoldi."),
 m("Yana bitta xodim olamiz",[-7,5,5],"Ko‘proq odam","Endi ikki kishi bir xil 7 savolga javob beryapti."));
N(0,'','Bayram reklamasini qanday qilasiz?',"Navro‘z yaqin. Shahardagi hamma biznes bir xil post tayyorlayapti: gul, sumalak va “Hurmatli mijozlar, bayramingiz bilan!”",
 g("Bayramdagi rostakam bir muammoni yechamiz va shuni e’lon qilamiz",[1,14,10],"Bayramga foyda qo‘shish","200 ta bir xil tabrik orasida bitta foydali gap ko‘rindi."),
 b("Tabrikni kattaroq, videosini qimmatroq qilamiz",[-8,3,1],"Qimmat bir xillik","Eng qimmat sumalak suratini siz qo‘ydingiz. Hech kim eslamadi."),
 m("Bayram kuni hammaga 15% chegirma beramiz",[-3,8,1],"Bayram chegirmasi","O‘sha kuni hamma chegirma bergan edi."),
 m("Hech narsa yozmaymiz, baribir ko‘rinmaydi",[0,-2,-1],"Jim o‘tish","Reklamaga pul ketmadi. Odam ham kelmadi."));
N(0,'','Bu g‘alati natijadan qanday foydalanasiz?',"“Eng yaxshi xizmat” degan yozuv o‘rniga adashib “Eng ikkinchi yaxshi xizmat” bosilibdi. Kun bo‘yi odamlar kulib, “birinchisi kim?” deb so‘rayapti.",
 g("Qoldiramiz va tagiga yozamiz: “Birinchisi — onangizniki”",[2,16,10],"Kutilmagan gap","Bir xil maqtovlar orasida bitta hazil hammasidan baland eshitildi."),
 b("Darhol to‘g‘rilab, bosmaxonani sahifada ayblaymiz",[-2,-3,-7],"Aybdor qidirish","Bosmaxona ham sizni ayblab yozdi. Endi ikkita kulgili post bor."),
 m("Indamay to‘g‘rilab qo‘yamiz",[-2,-1,1],"Xatoni tuzatish","To‘g‘rilandi. Ertasiga hech kim kirib, savol bermadi."),
 m("Shu yozuvni butun shaharga osamiz",[-8,9,-1],"Hazilni cho‘zish","Birinchi kuni kulgili edi. O‘ninchi bilbordda tushuntirish kerak bo‘ldi."));
N(0,'','Bu mijozga nima deysiz?',"Mijoz sizga to‘g‘ri kelmaydi: unga kerakli narsani raqib yaxshiroq qiladi. U esa pulini chiqarib, sizdan so‘rab turibdi.",
 g("“Buni ular yaxshiroq qiladi” deb to‘g‘risini aytamiz",[-2,6,15],"Uzoq muddatli ishonch","Bugungi pul ketdi. U bir yilda sizga 6 kishini yubordi."),
 b("Pulini olamiz, keyin bir yo‘lini topamiz",[6,1,-14],"Bugungi pul","Yo‘li topilmadi. Sharhi topildi."),
 m("“O‘ylab ko‘ring” deb, sababini aytmaymiz",[0,-3,1],"Noaniq javob","O‘yladi. “Menga sotgisi kelmadi” deb."),
 m("Boshqa, bizda yaxshi chiqadigan narsani taklif qilamiz",[3,4,2],"Boshqasini taklif qilish","Ba’zida to‘g‘ri kelardi. Bu safar unga bu kerak emas edi."));
N(0,'','Natija ko‘rinmasa, nima qilasiz?',"Yangi reklama 4 kundan beri ishlayapti, 2 ta mijoz keldi. Odatda sizda odam birinchi ko‘rgandan sotib olguncha 2–3 hafta o‘ylaydi.",
 g("O‘ylash muddati tugaguncha qoldiramiz va qiziqqanlarni alohida sanab boramiz",[1,11,5],"Sotuv sikli","18-kuni birinchi to‘lqin keldi. 4-kuni o‘chirsangiz, uni hech qachon ko‘rmas edingiz."),
 b("Darhol o‘chirib, yangisini boshlaymiz, pul yonib turibdi",[-5,-3,0],"Sabrsizlik","Yangisini ham 4 kundan keyin o‘chirdingiz."),
 m("Pulini uch barobar oshiramiz, tezlashadi",[-10,8,0],"Zo‘r berish","Ko‘rganlar ko‘paydi. O‘ylash muddati qisqarmadi."),
 m("Reklamani qoldirib, narxni tushiramiz",[-4,7,-2],"Narx","Mijoz keldi. Qaysi biri ishlaganini endi bilib bo‘lmaydi."));
N(0,'','Birinchi navbatda kimdan so‘raysiz?',"Yangi xizmat ochmoqchisiz. Do‘stlaringiz va qarindoshlaringiz “zo‘r g‘oya, albatta olamiz!” deyishyapti.",
 g("20 ta begona odamdan oldindan kichik to‘lov so‘rab ko‘ramiz",[3,7,8],"To‘lov bilan tekshirish","“Zo‘r!” deganlar 20 ta, to‘laganlar 3 ta. Siz buni 40 mln sarflashdan oldin bildingiz."),
 b("Shuncha odam olaman deyapti, darrov to‘liq ishga tushiramiz",[-13,3,-1],"Xushmuomala yolg‘on","Do‘stlaringiz haliyam “zo‘r g‘oya” deyapti. Sotib olmay."),
 m("Sahifada so‘rovnoma o‘tkazamiz",[0,5,2],"So‘rovnoma","84% “ha” dedi. “Ha” bosish tekin edi."),
 m("Raqib shunday qilganmi, avval shuni kutamiz",[0,-5,-1],"Kutish","Raqib qildi. Endi u birinchi."));
/* ---------- REKLAMA URUSHI: raqib o'yinchini faqat "u" deydi ---------- */
const J=window.JANG;if(J){const R=(u,a,h,i,z)=>({u,z,o:[['a',...a],['h',...h],['i',...i]]}),A=(k,...L)=>J.JAV[k]=(J.JAV[k]||[]).concat(L),Y='U reklamasida sizni gapiryapti.';
A('bilbord',R('U kecha ochilgan. Biz esa doim bormiz',['Doim bor bo‘lsangiz, nega navbat bizda?','Odamlar ikki eshikdagi navbatni solishtirdi.'],['Kecha ochildik, bugun u biz haqimizda bilbord osdi','Bir kunda mashhur bo‘ldingiz, u to‘ladi.'],['To‘g‘ri, yangimiz. Shuning uchun har mijozni ismi bilan bilamiz','Yangilik kamchilik emas, e’tibor bo‘lib chiqdi.'],Y),
 R('Uning narxini ko‘rdingizmi? Biznikini ko‘ring',['Ikkalasini ko‘ring. Keyin ichini ham ko‘ring','Solishtirganlar farq nimadan ekanini tushundi.'],['Narximizni o‘zi reklama qilyapti, rahmat','Uning bilbordidan narxingizni bilib kelganlar bo‘ldi.'],['Narximiz nimadan yig‘ilganini eshigimizga yozdik','Yashiradigan narsasi yo‘q joyga ishonishdi.'],Y));
A('varaqa',R('Uning eshigigacha bordingizmi? Yana 40 qadam yuring',['40 qadamdan keyin qaytish 40 qadam. Shu yerda qoling','Ko‘pchilik hisobni to‘g‘ri tushundi.'],['40 qadam yurganlarga suv beramiz, qaytib keling','Suv uchun qaytganlar xarid qilib ketdi.'],['Boring, solishtiring. Kutamiz','Ishonchli odam raqibga yuborishdan qo‘rqmaydi. Buni sezishdi.'],'U sizning mijozingizni o‘zining eshigiga chaqiryapti.'));
A('tg',R('So‘rovnoma: uning xizmati yomonmi yoki juda yomon?',['Uchinchi javob: “borib ko‘rdim, zo‘r”. Izohga yozing','Izohlar so‘rovnomadan kuchli chiqdi.'],['Ikkala javobni ham o‘zi bosibdi','So‘rovnomada jami 2 ta ovoz bor ekan.'],['O‘zimiz so‘rovnoma ochdik: hamma javob bor, natija ochiq','Yomon degan 6 kishi bilan gaplashdingiz. To‘rttasi fikrini o‘zgartirdi.'],Y));
A('smm',R('Video: “Nega men endi unga bormayman”',['Biz ham video qildik: “Nega qaytib keldim”','Qaytib kelganlarning hikoyasi qiziqroq edi.'],['Videodagi odam bizga hech qachon kelmagan. Kela qolsin','Izohlarda hamma uni taklif qila boshladi.'],['Aytgan 3 ta kamchiligidan 2 tasi rost. Tuzatdik, mana','Tan olish va tuzatish oqlanishdan kuchli chiqdi.'],'U aktyorga pul to‘lab, sizni yomonlatyapti.'));
A('target',R('Undan narx so‘radingizmi? Bizdan ham so‘rang',['Ikkalamizdan so‘rang. Kim birinchi javob bersa, o‘shaniki','Siz 2 daqiqada javob berdingiz. U ertasiga.'],['So‘rang. U javob yozguncha, biz ishni tugatamiz','Hazil edi. Keyin rost bo‘lib chiqdi.'],['Narximiz sahifada ochiq. So‘rash ham shart emas','Yozishga eringanlar darrov sizga o‘tdi.'],'Sizdan narx so‘raganlarga uning reklamasi chiqyapti.'));
A('sms',R('Unga borasizmi? Avval shu xabarni o‘qing',['O‘qidingizmi? Endi kelib, o‘z ko‘zingiz bilan ko‘ring','Xabar qiziqtirdi, kelganlar esa o‘zi xulosa qildi.'],['O‘qidik. Imlo xatosi 4 ta','Odamlar xatolarni topish musobaqasini boshladi.'],['Kim xabar olgan bo‘lsa, savolini yozsin. Hammasiga javob beramiz','Ochiq javob yashirin xabarni yengdi.'],'U odamlarga siz haqingizda SMS yuboryapti.'));
A('radio',R('Efirda: “Uning reklamasini eshitdingizmi? Biz ham yo‘q”',['Unda hozir eshiting: bugun soat 6 gacha kutamiz','Uning hazili sizning e’loningizga kirish bo‘ldi.'],['Eshitmagan bo‘lsa, quloq shifokorini tavsiya qilamiz','Boshlovchi kulib, gapini tugata olmadi.'],['Reklamaga emas, sifatga pul berdik. Shuning uchun jimmiz','Jimlik birinchi marta afzallik bo‘ldi.'],Y));
A('mikro',R('Bloger ikkalasini solishtirdi: unda kutdim, bunda yo‘q',['Nega kutganini ham so‘rang: buyurtma o‘sha zahoti tayyorlanadi','Kutish kamchilikdan dalilga aylandi.'],['Unda kutmaydi, chunki navbat yo‘q','Uch so‘z bilan butun solishtiruv ag‘darildi.'],['To‘g‘ri aytibdi. Bugundan navbatni telefonda ko‘rasiz','Tanqid ertasi kuni xizmatga aylandi.'],'U blogerga pul berib, sizni yomonroq ko‘rsatyapti.'));
A('bloger',R('Mashhur bloger: “Men undan ketdim, bunga keldim”',['Ketganini bilmay qoldik. Kelganini eslaysizmi?','Bloger sizga hech qachon kelmagani ochildi.'],['Ketayotganda eshikni yopib ketsin, sovuq kiryapti','Eshik haqidagi hazil hammaga yoqdi.'],['Unga rahmat. 5 yildan beri kelayotganlarning suratlari mana','Bitta mashhur odamga 40 ta oddiy odam javob berdi.'],'U blogerga sizdan “ketgan mijoz” rolini o‘ynatdi.'));
A('pr',R('Maqola: “Uning biznesi nega uzoqqa bormaydi?”',['Uzoqqa bormaymiz. Shu yerda, yoningizdamiz','Bitta jumla butun maqolaga javob bo‘ldi.'],['Maqolani o‘qib chiqdik. Muallif ham uzoqqa bormabdi: qo‘shni xonadan','Muallif uning xodimi ekani ochildi.'],['Uch yillik raqamlarimiz ochiq. Jurnalistlarni taklif qilamiz','Ikkinchi maqola raqamlar bilan chiqdi. Siz haqingizda.'],'U gazetada siz haqingizda pullik maqola chiqardi.'));
A('tv',R('TVda: “Uni tanlaganlar pushaymon”',['Pushaymon bo‘lganlarni efirga chaqiring. Biz ham kelamiz','Efirga hech kim kelmadi. Siz keldingiz.'],['Pushaymonlar soni: 1. U ham noto‘g‘ri manzilga borgan','Butun shahar o‘sha bitta odamni qidirdi.'],['30 kun ichida pushaymon bo‘lsangiz, pulingiz qaytadi','Kafolat ayblovdan balandroq eshitildi.'],'U televizorda pul berib, sizni yomonlayapti.'))}
})();
