/* MARKETING, 2-to'plam: hamma biznesga mos vaziyatlar (MKT), marketing hodisalari (EVENTS), marketing jamoasi (JAMOA)
   va marketingdan uzoq eski vaziyatlarga marketing javoblari (QOSH2). 4 javobdan ekranga 3 tasi chiqadi.
   index.html: isMk() vaziyat marketingga oidmi deb tekshiradi, yearSeq() avval shularni tanlaydi. */
(function(){const O=(z,t,f,k,w,e)=>{const o=[t,f,z,k,w,null,e||null];o.dressed=1;o.rw=1;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const K=window.MKT=window.MKT||[],Q=(s,...o)=>K.push({s,rot:1,hard:1,o});
/* ---------- MIJOZNI TUSHUNISH ---------- */
Q("Mijozlarning yarmi sizdan ertalab soat 8 da, yolg‘iz va shoshib oladi. Reklamangizda esa stol atrofida kulib o‘tirgan katta oila.",
 g("10 ta mijozdan “buni olmasangiz, nima qilardingiz?” deb so‘rayman",[2,13,8],"Mijoz vazifasi (JTBD)","Ular sizni boshqa do‘kon bilan emas, “hech narsa olmaslik” bilan solishtirar ekan. Reklama endi o‘sha odamga gapirdi."),
 b("Oilaviy reklamani kuchaytiraman: oila katta chek qiladi, yolg‘iz mijoz esa baribir keladi",[-5,4,-4],"Xayoldagi mijoz","Oilalar kelmadi. Ertalabki odam esa reklamada o‘zini topmadi."),
 m("Ertalab uchun 10% chegirma e'lon qilaman, bu soat eng gavjum vaqtimiz bo‘lib qoladi",[-3,8,0],"Band soatga chegirma","Shundoq ham oladigan odamlar endi arzonroq oldi."),
 m("Reklamadagi oilani yosh juftlikka almashtiraman, ko‘proq odam o‘zini taniydi",[-2,4,1],"Suratni almashtirish","Surat yangi, savol eski: nega aynan ertalab?"));
Q("Eng yaxshi 100 mijozingizni uch guruhga ajratdingiz: tez-tez oladigan, ko‘p pul sarflaydigan va uch oydan beri yo‘qolgan. Bitta xabar yuborishga pul bor.",
 g("Yo‘qolganlarga yozaman: oldin nima olganini eslatib, o‘shaning yangisini taklif qilaman",[4,11,6],"RFM segmentatsiya","Har to‘rtinchisi qaytdi. Ular sizni yomon ko‘rmagan, shunchaki unutgan ekan."),
 b("Uchalasiga bir xil “hurmatli mijoz” xabarini yuboraman, hech kim chetda qolmaydi",[1,3,-6],"Hammaga bitta gap","Sodiq mijoz “meni tanishmaydi ham” dedi, yo‘qolgani esa ochmadi."),
 m("Ko‘p pul sarflaydiganlarga yozaman, daromadning kattasi baribir o‘shalardan keladi",[4,4,3],"Boylarga e'tibor","Ular shundoq ham olayotgan edi. Biroz ko‘proq oldi."),
 m("Tez-tez oladiganlarga yozaman, ular xabarni eng ko‘p ochadi va javob beradi",[2,5,4],"Faollarga yozish","Ochishdi, rahmat aytishdi. Savdo deyarli o‘zgarmadi."));
Q("Marketolog so‘radi: “{nom} kim uchun EMAS?” Jamoa jim qoldi. Hozir reklamada “hamma uchun” deb yozilgan.",
 g("Kimga to‘g‘ri kelmasligimizni ochiq yozib, reklamani bitta guruhga qarataman",[3,11,10],"Voz kechish orqali pozitsiya","“Bu siz uchun emas” degan gap o‘z odamlaringizni magnitdek tortdi."),
 b("“Hamma uchun” ni qoldiraman: biror guruhni chetlasak, uning pulidan ham voz kechamiz",[-4,2,-3],"Hammaga yoqish","Hammaga aytilgan gapni hech kim o‘ziga olmadi."),
 m("Har guruh uchun alohida reklama qilaman: yoshlar, oilalar, kattalar, tadbirkorlar",[-6,9,1],"To‘rtta segment","Fikr to‘g‘ri, byudjet esa to‘rtga bo‘lindi va hech biriga yetmadi."),
 m("Hozircha tegmayman, avval bir yil sotib, kim ko‘p kelishini tabiiy kuzataman",[1,0,0],"Kutish","Bir yildan keyin ham jadvalda “hamma” yozilgan bo‘ladi."));
/* ---------- NARX VA TAKLIF ---------- */
Q("Ikkita paketingiz bor: 100 ming va 200 ming. 80% arzonini oladi. Marketolog uchinchisini qo‘shmoqchi.",
 g("190 minglik, lekin 200 minglikdan ancha kam narsa beradigan paket qo‘shaman",[8,5,1],"Aldamchi variant (decoy)","190 minglikni deyarli hech kim olmadi. Lekin uning yonida 200 minglik juda foydali ko‘rindi."),
 b("60 minglik eng arzon paket qo‘shaman, pulidan qo‘rqqan mijoz ham kirib keladi",[-5,9,-2],"Pastdan variant qo‘shish","Kirib kelishdi. 100 minglik olayotganlar ham 60 minglikka tushdi."),
 m("200 minglikni 150 minglikka tushiraman, farq kichik bo‘lsa, yaxshisini tanlashadi",[1,6,0],"Farqni kamaytirish","Tanlashdi, lekin har biridan 50 ming yo‘qotdingiz."),
 m("100 minglikni olib tashlayman, mijozda qimmatrog‘idan boshqa yo‘l qolmaydi",[2,-10,-4],"Tanlovni majburlash","Boshqa yo‘l bor ekan: raqib."));
Q("Mijoz “ishlamasa-chi?” deb ikkilanadi va ketadi. Oyiga 60 kishi shu savolda to‘xtaydi. Aslida norozilar 3% dan kam.",
 g("“30 kunda yoqmasa, pulni savolsiz qaytaramiz” deb narxning yoniga yozaman",[5,13,11],"Xavfni o‘ziga olish","Savdo oshdi. Qaytarganlar 3% dan 4% ga chiqdi, bu esa arzimagan pul."),
 b("Sotuvchilarga “yuz foiz ishlaydi, xavotir olmang” deb ishontirishni o‘rgataman",[2,3,-9],"Quruq va'da","“Yuz foiz” degan so‘z xavotirni ikki barobar oshirdi."),
 m("Ikkilanganlarga 10% chegirma beraman, arzonroq bo‘lsa, tavakkal qilish oson",[-2,8,-2],"Xavfga chegirma","Ba'zilari oldi. Lekin qo‘rquv narxda emas edi."),
 m("Sertifikat va guvohnomalarni ramkaga solib, eng ko‘rinarli joyga osib qo‘yaman",[-1,3,4],"Hujjat bilan ishontirish","Chiroyli turibdi. Hech kim o‘qimadi, lekin borligini payqashdi."));
Q("To‘lov kassada naqd bo‘lsa, odam o‘rtacha 80 ming sarflaydi, telefon orqali bo‘lsa, 110 ming. Hozir faqat naqd va karta olasiz.",
 g("Kassir birinchi bo‘lib telefon orqali to‘lovni taklif qiladi",[6,7,3],"To‘lov og‘rig‘i","Pul qo‘ldan chiqmasa, miya uni kamroq sezadi. Chek o‘zi o‘sdi."),
 b("Faqat telefon to‘lovini qoldiraman, 110 ming sarflaydiganlar bizga yetarli",[3,-12,-8],"Bitta to‘lov yo‘li","Yoshi kattalar eshikdan qaytdi va buni butun mahallaga aytdi."),
 m("Naqd to‘laganga 3% chegirma beraman, bank komissiyasidan qutulamiz",[1,3,0],"Naqdga undash","Komissiyani tejadingiz, 110 minglik xaridni esa 80 mingga qaytardingiz."),
 m("Kassaga “karta va telefon qabul qilinadi” degan yozuv yopishtiraman",[2,3,1],"Yozuv","Foydasi bor, lekin kassir baribir “naqdmi?” deb so‘rayverdi."));
Q("Yangi taklif: “50% chegirma” yoki “bittasini olsang, ikkinchisi tekin”. Hisobda ikkalasi bir xil. Qaysi birini chiqarasiz?",
 g("Mahsulot uzoq saqlanadimi, shunga qarayman: saqlansa ikkinchisi, saqlanmasa birinchisi",[4,12,2],"Taklif shakli","Bir xil chegirma, ikki xil qaror. Uyda turadigan narsani odam ikkitalab oldi."),
 b("Ikkalasini birga chiqaraman: 50% ham, ikkinchisi tekin ham, bozorni bir zarbada olamiz",[-13,18,-5],"Ustma-ust chegirma","To‘rtdan bir narxga sotdingiz. Keyingi oy to‘liq narxni hech kim olmadi."),
 m("50% ni tanlayman, raqam hammaga tushunarli va reklamada katta ko‘rinadi",[0,10,-3],"Foizli chegirma","Keldi, oldi, lekin endi asl narxingizni ham “ikki barobar oshirilgan” deb o‘ylashadi."),
 m("Hech qaysisini chiqarmayman, chegirma brendni tushiradi degan qoidaga amal qilaman",[1,-3,3],"Chegirmadan qochish","Brend joyida. Omborda tovar ham joyida."));
/* ---------- REKLAMA VA O'LCHASH ---------- */
Q("Uch kanalda reklama bor: Instagram, Telegram va radio. Savdo oshdi, lekin qaysi biridan ekanini hech kim bilmaydi. Radio eng qimmati.",
 g("Har kanalga alohida so‘z beraman: mijoz kassada qaysi so‘zni aytsa, sovg‘a oladi",[4,9,4],"Manbani o‘lchash","70% i Telegram so‘zini aytdi. Radio so‘zini aytgan yagona odam radio xodimi edi."),
 b("Uchalasiga byudjetni teng oshiraman, savdo o‘sayotgan paytda hech nimaga tegib bo‘lmaydi",[-9,9,0],"Ko‘r-ko‘rona kengaytirish","Savdo biroz oshdi, reklama xarajati esa ancha oshdi."),
 m("Radioni o‘chiraman: eng qimmati bo‘lgani uchun birinchi navbatda shuni tekshirish kerak",[4,-3,0],"Taxmin bilan kesish","Bu safar to‘g‘ri chiqdi. Lekin nega ekanini baribir bilmaysiz."),
 m("Mijozlardan “bizni qayerdan bildingiz?” deb og‘zaki so‘rab, daftarga yozib boraman",[1,3,2],"Og‘zaki so‘rov","Yarmi “bilmadim, ko‘rgandim” dedi. Shu ham ma'lumot, lekin xira."));
Q("Reklama testida matn, surat va narxni birdan almashtirdingiz. Yangisi 40% yaxshi ishladi. Jamoa “sababi surat” deb ishonyapti.",
 g("Eski reklamaga faqat yangi suratni qo‘yib, bir hafta alohida tekshiraman",[2,9,3],"Toza A/B test","Sabab surat emas, narxning yozilishi ekan. Endi buni hamma reklamaga qo‘yasiz."),
 b("Hamma reklamada suratlarni shu uslubga o‘tkazaman, natija bor-ku, vaqt yo‘qotmaylik",[-6,2,-1],"Noto‘g‘ri xulosa","20 ta yangi surat olindi. Natija bir foiz ham o‘zgarmadi."),
 m("Yangi reklamani shundayligicha qoldiraman, ishlayotgan narsani tahlil qilish shart emas",[3,7,0],"Ishlasa, tegma","Ishladi. Charchaganida esa nimani takrorlashni bilmadingiz."),
 m("Yana uchta narsani birdan almashtirib, bundan ham yaxshisini qidiraman",[-2,5,0],"Tartibsiz sinov","Goh yaxshi, goh yomon. Sababini hech kim aytib berolmadi."));
Q("Byudjet 10 mln. Marketolog hammasini “hoziroq soting” reklamasiga bermoqchi: bu oy natija beradi. Sizni nomingizdan taniydiganlar esa yildan yilga kamaymoqda.",
 g("6 mln ni esda qoladigan brend reklamasiga, 4 mln ni sotuvga beraman",[-1,11,13],"Brend va sotuv 60/40","Bu oy sekinroq, keyin esa har sotuv reklamasi arzonroq tusha boshladi: nomni tanishadi."),
 b("Hammasini sotuvga beraman, brend haqida pul ko‘payganda o‘ylaymiz",[4,8,-8],"Faqat bugungi sotuv","Bu oy zo‘r. Uch oydan keyin bitta mijoz ikki barobar qimmatga tushdi."),
 m("Teng bo‘laman: 5 va 5, ikkala tomon ham xafa bo‘lmaydi",[0,8,6],"Teng bo‘lish","Yomon emas. Lekin bu hisob emas, murosa edi."),
 m("Hammasini brendga beraman, taniqli bo‘lsak, sotuv o‘z-o‘zidan keladi",[-8,4,10],"Faqat brend","Taniydiganlar ko‘paydi. Oylik kuni esa brend bilan to‘lab bo‘lmadi."));
Q("Sahifangizga kirib, hech narsa olmagan 2 000 kishiga qayta reklama ko‘rsatish mumkin. Marketolog hammasiga bitta umumiy reklama tayyorladi.",
 g("Har kimga o‘zi to‘xtagan sahifa haqidagi reklamani ko‘rsataman",[4,12,5],"Retargeting","“Narx” sahifasida ketganga bo‘lib to‘lash, “yetkazish” dan ketganga muddat ko‘rsatildi. Qaytishdi."),
 b("Umumiy reklamani kuniga 15 martadan ko‘rsataman, oxir-oqibat ko‘zi o‘rganib, oladi",[-6,3,-11],"Ta'qib qilish","“Telefonimdan chiqib ketinglar” degan izoh 800 ta layk oldi."),
 m("Hammasiga 15% promokod ko‘rsataman, bir marta kirgan odamga ozgina turtki yetadi",[-1,9,-2],"Promokod bilan qaytarish","Qaytishdi. Endi kirib-chiqsa, kod berilishini ham bilishdi."),
 m("Ular olmagan, demak kerak emas. Pulni faqat yangi odamlarga sarflayman",[-3,6,0],"Faqat yangilar","Yangi odamni qiziqtirish iliq odamni qaytarishdan to‘rt barobar qimmatga tushdi."));
Q("Bir dona katta peshtaxta 4 mln. Matnga jamoa hammasini tiqmoqchi: xizmatlar ro‘yxati, manzil, uchta telefon, QR kod va shior. Mashina yonidan 3 soniyada o‘tadi.",
 g("Yetti so‘zlik bitta gap va o‘q belgisini qoldirib, qolgan hammasini olib tashlayman",[1,13,8],"Bitta fikr qoidasi","Uch soniyada o‘qishdi va kulishdi. Ba'zilar qaytib, suratga oldi."),
 b("Hammasini sig‘diraman, 4 mln lik joyning har santimetri ishlashi kerak",[-5,2,-2],"To‘la peshtaxta","Haydovchilar faqat rangini esladi. Yashil edi, shekilli."),
 m("Telefon raqamini juda katta qilib yozaman, qiziqqan odam darrov qo‘ng‘iroq qiladi",[-3,4,0],"Telefon raqami","Rulda raqam terib bo‘lmaydi. Ikki kishi baribir xato terdi."),
 m("QR kodni peshtaxtaning yarmiga joylayman, bu zamonaviy va o‘lchasa bo‘ladi",[-4,1,1],"QR kod","60 km/soat tezlikda uni hech kim skaner qilolmadi. Piyodalar 9 marta qildi."));
Q("Odamlar xaritadan “{nom}” deb qidirganda, siz 9-o‘rinda chiqasiz. Birinchi uchtasida suratlar ko‘p va oxirgi sharhga egasi kecha javob bergan.",
 g("Har sharhga javob yozib, har hafta 3 ta yangi surat qo‘yaman",[2,14,9],"Mahalliy qidiruv (SEO)","Olti haftada uchinchi o‘rin. Bu odamlar reklama ko‘rmagan, ular allaqachon qidirayotgan edi."),
 b("Tanishlarga 50 ta besh yulduzli sharh yozdiraman, reyting bir kechada ko‘tariladi",[1,5,-14],"Soxta sharhlar","Bir kunda 50 ta “zo‘r!” chiqdi. Xarita ham, odamlar ham payqadi."),
 m("Instagram reklamaga pul qo‘shaman, hozir hamma o‘sha yerda o‘tiribdi",[-5,8,1],"Boshqa kanal","Keldi. Lekin bugun, hozir, shu atrofda qidirayotganlar baribir birinchi uchtaga ketdi."),
 m("Xaritada nomimizni “ENG YAXSHI {nom} №1” ga o‘zgartiraman, ko‘zga tashlanadi",[0,3,-5],"Nomni bezash","Tashlandi. “Kim aytdi?” degan savol ham."));
/* ---------- KONTENT ---------- */
Q("Kanalingizdagi 10 ta postdan 9 tasi “oling, buyurtma bering”. Obunachilar kamaymayapti, lekin postlarni har o‘ntadan bittasi ochyapti.",
 g("10 tadan 7 tasini foydali yoki qiziq qilaman, 3 tasida sotaman",[2,11,9],"Avval berish, keyin so‘rash","Sotuv postlari uch barobar kam, lekin har birini to‘rt barobar ko‘p odam o‘qidi."),
 b("Kuniga 5 tadan sotuv posti chiqaraman: ko‘p yozsak, bittasiga albatta ko‘zi tushadi",[1,2,-10],"Ko‘proq bosim","Kanal “ovozsiz” qilib qo‘yildi. U yerdan qaytish qiyin."),
 m("Obunachi ko‘paytirish uchun kanal reklamasini olaman, auditoriya katta bo‘lsa, sotuv ham ko‘p",[-5,7,0],"Yangi obunachi","Yangilar ham o‘ntadan bittasini ochdi. Endi ular ko‘proq."),
 m("Postlarga chiroyli shablon va bir xil ranglar qo‘yaman, sahifa tartibli ko‘rinadi",[-2,2,3],"Shablon dizayn","Chiroyli “oling, buyurtma bering”."));
Q("Mijoz sizdan olgan narsasini kulgili qilib videoga oldi: 60 ming ko‘rish. Sizning studiyada, 5 mln ga olingan videongiz esa 900 ta.",
 g("Undan ruxsat so‘rab, videosini reklamaga qo‘yaman va boshqalarni ham video olishga chaqiraman",[4,15,10],"Mijoz kontenti (UGC)","Odam odamga ishonadi. Bir oyda 40 ta yangi video keldi, hammasi tekin."),
 b("Videoni so‘ramasdan olib, logotipimizni qo‘yib, sahifamizga joylayman, baribir biz haqimizda",[2,6,-11],"Ruxsatsiz olish","U ikkinchi videosini ham oldi. Bu safar siz haqingizda, kulgisiz."),
 m("Yana 5 mln ga xuddi shunday kulgili videoni professional aktyorlar bilan qaytadan olaman",[-6,5,0],"Taqlid qilish","Hazil o‘sha, kulgi yo‘q. Izohda “reklama” deb yozishdi."),
 m("Unga rahmat aytib, izohda yurakcha qoldiraman va o‘z ishimizda davom etaman",[0,3,4],"Izohda minnatdorchilik","Yoqimli bo‘ldi. To‘lqin esa siz tomondan o‘tib ketdi."));
Q("Ikki xil video: birida siz mahsulot afzalliklarini 40 soniya gapirasiz, ikkinchisida u sinishi kerak bo‘lgan joyda sinmaydi, hech kim gapirmaydi.",
 g("Sinmaydigan videoni reklamaga qo‘yib, shunga o‘xshash yana uchta sinov o‘ylab topaman",[1,14,9],"Ko‘rsat, aytma","Isbot gapdan tez yetib bordi. Odamlar “endi buni sinang” deb o‘zi g‘oya yozyapti."),
 b("Gapirganini qo‘yaman: odam nima uchun pul to‘layotganini to‘liq tushunishi shart",[-4,3,0],"Afzallik sanash","Yettita afzallik aytildi. Bittasi ham eslab qolinmadi."),
 m("Ikkalasini birlashtiraman: avval afzalliklar, oxirida sinov, shunda hech narsa yo‘qolmaydi",[-2,6,2],"Hammasi bittada","Eng zo‘r joyi 41-soniyada edi. Ko‘pchilik 4-soniyada ketgan."),
 m("Sinov videosini storisga, gapirganini lentaga qo‘yaman, har biri o‘z joyida",[0,6,2],"Joyini almashtirish","Eng kuchli video 24 soatda o‘chib ketdi."));
Q("Brendingiz sahifada hazilkash, sotuvchi telefonda qo‘pol, chek ustida esa “Hurmatli iste'molchi, Sizga ma'lum qilamizki…” deb yozilgan.",
 g("Bitta varaqqa qanday gapirishimizni 5 ta misol bilan yozaman",[1,8,13],"Brend ovozi","Chekda ham, telefonda ham bir odam gapirayotgandek bo‘ldi. Ishonch shundan tug‘iladi."),
 b("Sahifani ham rasmiy qilaman: hazil jiddiy pul sarflaydigan odamni cho‘chitadi",[-1,-6,-5],"Hammani rasmiylashtirish","Endi uch joyda ham hech kim gapirmayapti, faqat “ma'lum qilyapti”."),
 m("Chek matnini o‘zgartiraman, qolgani joyida, eng ko‘zga tashlanadigani shu",[0,3,4],"Bitta nuqtani tuzatish","Chek kulib turibdi. Telefondagi sotuvchi esa yo‘q."),
 m("Qo‘pol sotuvchini kontentchi bilan almashtiraman, sahifadagi odam telefonda ham gapiradi",[-3,4,3],"Odamni almashtirish","Telefon yaxshilandi, lekin endi sahifa ikki haftadan beri jim."));
Q("“10 daqiqada tanlash qo‘llanmasi” yozdingiz. Uni shunchaki sahifaga qo‘yasizmi yoki telefon raqamiga almashasizmi? Marketolog bilan sotuvchi janjallashyapti.",
 g("Yarmini ochiq qo‘yaman, qolgan yarmi va jadvalni raqam qoldirganga darrov yuboraman",[3,12,8],"Lid-magnit","Yarmini o‘qigan odam qolganini juda xohladi. 210 ta raqam, hammasi mavzuga qiziqqan."),
 b("Oldin raqam, manzil, tug‘ilgan kun va kasbini so‘rayman, keyin beraman: baza to‘liq bo‘ladi",[0,2,-7],"Uzun anketa","Anketa qo‘llanmadan uzunroq chiqdi. 9 kishi to‘ldirdi, uchtasi “Alisher Navoiy”."),
 m("To‘liq ochiq qo‘yaman, foydali narsa o‘zi mijozni olib keladi",[0,7,9],"Ochiq kontent","Rahmat ko‘p, raqam yo‘q. Kimligini bilmaysiz, lekin sizni eslashadi."),
 m("Qo‘llanmani 30 mingga sotaman, tekin narsani hech kim qadrlamaydi",[2,-2,1],"Pullik qilish","14 kishi oldi. Raqib esa shunga o‘xshashini tekin tarqatdi."));
Q("Storisda “Qaysi rang: ko‘kmi, yashilmi?” deb so‘radingiz. 1 100 kishi ovoz berdi, 700 tasi yashil. Mahsulot esa hali tayyor emas.",
 g("Yashilni tanlaganlarga “siz tanladingiz, birinchi 100 tasi sizga” deb yozaman",[5,12,9],"Ishtirok va majburiyat","Odam o‘zi tanlagan narsadan voz kechmaydi. Tayyor bo‘lmasidan 100 tasi band bo‘ldi."),
 b("Baribir ko‘kini chiqaraman, matosi arzonroq, ovoz berganlar bir haftada unutadi",[2,-3,-13],"So‘rab, eshitmaslik","Unutishmadi. “Nega so‘radingiz unda?” degan izoh 400 ta layk oldi."),
 m("Ikkala rangni ham chiqaraman, 400 kishi ko‘kni so‘ragan, ularni ham yo‘qotmaylik",[-3,8,3],"Ikkalasi ham","Hamma rozi, ko‘k rangning yarmi esa omborda."),
 m("Natijani e'lon qilib, yana uchta so‘rovnoma o‘tkazaman, faollik juda zo‘r ekan",[0,3,2],"Faollik uchun faollik","To‘rtinchi so‘rovnomada 90 kishi qoldi. Ular ham zerikyapti."));
/* ---------- BLOGER, TAVSIYA, ISHONCH ---------- */
Q("5 mln ga: 400 minglik bitta bloger yoki 6 mingtadan obunachisi bor, hammasi shu shaharlik 10 ta kichik bloger.",
 g("10 ta kichigini olaman, har biriga alohida kod beraman va natijasini solishtiraman",[2,14,9],"Mikroblogerlar","Kattasining obunachilari 12 viloyatda. Kichiklariniki esa ko‘chada salomlashadigan odamlar."),
 b("Kattasini olaman, 400 ming odamning 1% i kelsa ham, 4 ming mijoz bo‘ladi",[-5,6,1],"1% xayoli","1% emas, 31 kishi keldi. To‘rttasi yo‘l so‘radi, chunki boshqa shaharda ekan."),
 m("5 ta kichigini olib, qolgan pulga ularning videosini reklama qilib yuraman",[0,11,5],"Aralash","Yaxshi natija. Lekin beshta videoning uchtasi reklamaga yaramadi."),
 m("Blogerlardan voz kechib, 5 mln ni to‘liq target reklamaga beraman",[-3,9,0],"Target","Odam keldi, lekin “kim tavsiya qildi?” degan savolga javob yo‘q edi."));
Q("Mijozlardan sharh so‘raysiz, lekin bir hafta o‘tib. 100 kishidan 2 tasi yozadi. Ko‘pchilik “zo‘r edi” deydi-yu, unutadi.",
 g("Eng xursand daqiqasida bitta aniq savol berib so‘rayman",[1,9,12],"To‘g‘ri daqiqa","100 kishidan 23 tasi yozdi. “Nima eng yoqdi?” degan savolga yozish oson ekan."),
 b("Besh yulduz qo‘yganga 20 ming so‘m beraman, sharh ham oldindan tayyor matn bilan",[-3,5,-12],"Sotib olingan sharh","Bir kunda 34 ta bir xil sharh. Hammasi bir xil imlo xatosi bilan."),
 m("Bir hafta o‘tib yana, ikki hafta o‘tib yana eslataman, esidan chiqmasin",[0,3,-3],"Eslatmalar","100 dan 5 tasi yozdi. Ikkitasi eslatmalar haqida."),
 m("Sharh yozish qoidasini chekning orqasiga batafsil chop ettiraman",[-1,2,1],"Chekdagi yo‘riqnoma","Chek cho‘ntakda, cho‘ntak kirmashinada."));
Q("Sotuv sahifasida “Minglab mamnun mijozlar” deb yozilgan. Bitta mahalladan 46 kishi sizdan muntazam olishini esa hech kim bilmaydi.",
 g("O‘sha mahalladagi e'lonlarga “Ko‘changizdan 46 oila bizdan oladi” deb yozaman",[2,14,8],"Yaqinlarning isboti","“Minglab” hech kim emas. 46 ta qo‘shni esa juda aniq odamlar."),
 b("“Minglab” ni “100 000 dan ortiq” ga o‘zgartiraman, aniq raqam kuchliroq ishonch uyg‘otadi",[1,4,-12],"To‘qilgan raqam","Kimdir hisoblab chiqdi: shaharda buncha odam yo‘q ekan."),
 m("Mashhur odam suratini qo‘yib, u ham mijozimiz ekanini yozaman",[-4,6,2],"Mashhur yuz","Tanishdi, lekin “unga tekin berishgan” deb o‘ylashdi."),
 m("O‘sha 46 oilaga rahmat aytib, uyiga bittadan kichik sovg‘a yuboraman",[-3,5,8],"Sodiqlarga sovg‘a","Xursand bo‘lishdi. Boshqa mahallalar esa buni bilmadi."));
/* ---------- SOTUV JARAYONI VA TAJRIBA ---------- */
Q("Instagramdan yozgan odamga o‘rtacha 4 soatda javob berasiz. Hisobladingiz: 5 daqiqada javob olganlarning 40% i, 4 soat kutganlarning 6% i sotib oladi.",
 g("Kun bo‘yi bir odamni faqat birinchi 5 daqiqaga javobgar qilaman",[5,13,8],"Javob tezligi","Yangi reklama ham kerak bo‘lmadi. Mijozlar yozayotgan ekan, siz kech kelayotgan ekansiz."),
 b("Reklamani ikki barobar oshiraman, ko‘proq odam yozsa, 6% ham katta raqam bo‘ladi",[-8,7,-6],"Teshik chelakka suv","Xabarlar ikki barobar ko‘paydi, javob vaqti 9 soatga chiqdi."),
 m("“Salom! Tez orada javob beramiz” degan avtomatik xabar qo‘yaman",[0,4,0],"Avtojavob","Odam bir daqiqa xursand bo‘ldi. Keyin yana 4 soat kutdi."),
 m("Javoblarni ertalab va kechqurun bir vaqtda berib, jamoani chalg‘itmayman",[1,-5,-3],"Vaqtga yig‘ish","Jamoa xotirjam. Mijoz esa raqib bilan suhbatlashyapti."));
Q("Mijozlar xizmatingiz o‘rtasini emas, oxirini eslaydi. Hozir oxiri shunday: navbat, chek va “keyingisi!” degan ovoz.",
 g("Oxirgi 30 soniyani o‘zgartiraman: ismini aytib, kutilmagan mayda narsa beriladi",[1,9,14],"Cho‘qqi va yakun qoidasi","Xarajat 2 ming so‘m. Uyda aynan shuni gapirib berishdi."),
 b("Kirish qismini hashamatli qilaman, birinchi taassurot hammasini hal qiladi",[-8,5,3],"Faqat birinchi taassurot","Kirganda “voy”, chiqqanda “keyingisi!”. Esda ikkinchisi qoldi."),
 m("Navbatni qisqartirish uchun ikkinchi kassa ochaman",[-4,6,5],"Ikkinchi kassa","Tezlashdi. Endi “keyingisi!” ikki tomondan eshitiladi."),
 m("Kassirga jilmayishni majburiy qilib, devorga eslatma yopishtiraman",[0,1,1],"Majburiy tabassum","Tabassum bor, ko‘zlar esa devordagi eslatmada."));
Q("Kassada “yana nimadir olasizmi?” deb so‘raysiz. 100 kishidan 4 tasi “ha” deydi. Raqibda bu raqam 30 ta.",
 g("Savolni aniq qilaman: “Buni olganlar ko‘pincha mana shuni ham oladi, qo‘shaymi?”",[7,4,3],"Qo‘shimcha sotuv","“Yana nimadir” miyaga ish beradi. Tayyor javob esa ishni olib qo‘yadi."),
 b("Kassirga har mijozga beshta narsa taklif qilishni buyuraman, bittasiga baribir rozi bo‘ladi",[3,-8,-10],"Bosim bilan qo‘shish","Uchinchi taklifda odamlar navbatdan chiqib ketdi."),
 m("Kassa yoniga mayda narsalarni teraman, ko‘zi tushgan o‘zi oladi",[3,2,0],"Kassa oldi javoni","Ozgina sotildi. Bolalar bilan kelgan onalar esa boshqa kassani tanladi."),
 m("So‘rashni to‘xtataman, bezor qilgandan ko‘ra, tez xizmat ko‘rsatgan yaxshi",[-2,3,4],"So‘ramaslik","Navbat tezlashdi, chek kichraydi."));
Q("Sahifangizdagi tugmada “Yuborish” deb yozilgan. Dizayner uni kattaroq va qizil qilmoqchi. Kirganlarning 3% i bosadi.",
 g("Tugmaga odam nima olishini yozaman: “Narxni 1 daqiqada bilish”, rangiga tegmayman",[3,12,4],"Tugma matni","Rang emas, va'da bostirdi. 3% dan 7% ga chiqdi."),
 b("Qizil, katta va miltillaydigan qilaman, ko‘rmaslikning iloji bo‘lmasin",[0,2,-7],"Baqiradigan tugma","Hamma ko‘rdi va reklama deb o‘ylab, o‘tkazib yubordi."),
 m("Tugmani sahifaning uch joyiga qo‘yaman, qaysi birini bossa ham bo‘ladi",[1,5,0],"Tugmani ko‘paytirish","Biroz oshdi. Lekin “nimani yuboraman?” degan savol uch joyda turibdi."),
 m("Tugmani olib tashlab, faqat telefon raqamini qoldiraman, jonli gap yaxshi sotadi",[-1,-5,1],"Faqat qo‘ng‘iroq","Kechqurun soat 11 da kirganlar qo‘ng‘iroq qilmadi. Ular esa yarmi ekan."));
/* ---------- BOZOR VA MAVSUM ---------- */
Q("Bir bayramga hamma 11 xil chegirma chiqaradi. O‘tgan yili siz ham chiqardingiz va shovqinda yo‘qoldingiz.",
 g("Shu kuni hech narsa sotmay, “oilangiz bilan bo‘ling” deb yozaman",[-3,8,16],"Teskari yurish","Bitta kun savdosi ketdi. O‘n birta chegirma orasida faqat sizni gapirishdi."),
 b("12-xil chegirma chiqaraman, hammanikidan 5% ko‘proq, farqni sezishadi",[-9,10,-3],"Shovqinga shovqin","Sezishmadi. Kechgacha raqib 10% qo‘shdi."),
 m("Chegirmani bayramdan bir hafta oldin boshlayman, hali hamma jim",[0,11,1],"Erta boshlash","Yaxshi yurish. Raqiblar uchinchi kuni ergashdi."),
 m("Bayramdan keyin boshlayman, reklama arzonlashadi",[1,5,0],"Kech boshlash","Reklama arzon, odamlarning cho‘ntagi esa bo‘sh edi."));
Q("Odamlar internetda raqibingiz nomini yozib qidiradi. Marketolog o‘sha qidiruvda sizning reklamangiz chiqishini taklif qildi.",
 g("Reklamada uni yomonlamay, bitta aniq farqimizni yozaman: “Ular 3 kunda, biz bugun”",[2,13,4],"Raqib qidiruvida turish","Bu odamlar allaqachon sotib olmoqchi. Sizga faqat sabab berish qoldi."),
 b("Raqib nomini o‘zimizniki qilib yozaman, bosgan odam bizga tushib, qolib ketadi",[-4,4,-13],"Boshqaning nomidan foydalanish","Aldangan odam ikki soniyada chiqdi. Raqibning yuristi esa qolib ketdi."),
 m("O‘z nomimizga reklama beraman, bizni qidirganlar adashib ketmasin",[-2,5,3],"O‘z nomini himoya qilish","Foydali, lekin ular sizni shundoq ham topardi."),
 m("Bunday qilmayman, raqib ham shunday qilsa, urush boshlanadi",[0,-2,3],"Chetda turish","Raqib ikki haftadan keyin sizning nomingizga reklama qo‘ydi."));
Q("Sizda 12 xil mahsulot bor, hammasi bir xil kattalikda, bir xil rangda terilgan. Eng foydalisi 7-o‘rinda turibdi va uni kam olishadi.",
 g("Faqat o‘shanisini boshqa rang va bitta rost yozuv bilan ajrataman",[7,6,3],"Ajralib turish effekti","Ko‘z farqni qidiradi. Bitta ajralgan narsa 11 ta bir xilning oldida yutdi."),
 b("Hammasiga har xil yorqin rang beraman, har biri alohida ko‘zga tashlansin",[-3,1,-4],"Hammasi ajralsa","Hammasi ajralib tursa, hech biri ajralmaydi. Mijoz ko‘zini ishqaladi."),
 m("Foydalisini birinchi o‘ringa olib o‘taman, odam boshidan qaraydi",[3,3,0],"O‘rnini almashtirish","Biroz oshdi. Ko‘pchilik esa baribir o‘rtadagisini oldi."),
 m("Boshqalarining narxini biroz oshirib, foydalisini arzon ko‘rsataman",[3,-4,-3],"Solishtirma narx","Ishladi, lekin doimiy mijozlar qolgan 11 tasining narxini sezdi."));
Q("Yangi mijoz birinchi xariddan keyin 10 kun ichida qaytmasa, 90% ehtimol bilan umuman qaytmaydi. Hozir xariddan keyin hech narsa qilmaysiz.",
 g("3-kuni maslahat, 8-kuni shaxsiy taklif yuboraman",[5,11,8],"Ikkinchi xarid zanjiri","Eng qiyin sotuv birinchisi emas, ikkinchisi ekan. Undan keyin odamlar o‘zi kela boshladi."),
 b("Birinchi xaridga 40% chegirma beraman, ko‘proq odam kirsa, ko‘prog‘i qoladi",[-7,14,-3],"Eshikni kengaytirish","Ko‘p kirdi va 90% i qaytmadi. Endi bu ham ko‘proq."),
 m("Birinchi xariddayoq katta to‘plam sotaman, bir martada ko‘proq pul olib qolamiz",[5,-3,-2],"Bir martalik foyda","Chek oshdi. Uyda to‘plam tugaguncha sizni unutishdi."),
 m("Oy oxirida hammaga umumiy yangiliklar xabarini yuboraman",[0,3,1],"Oylik xabar","10-kun allaqachon o‘tgan edi."));
Q("Mahsulotingiz oddiy va zerikarli. Lekin ishlab chiqarishda bitta odam 31 yildan beri har birini qo‘li bilan tekshiradi. Buni hech qayerda aytmagansiz.",
 g("Reklamani shu odam haqida qilaman: 31 yil, bitta stol, qo‘lidagi chiziqlar",[1,11,15],"Hikoya bilan qiymat","Mahsulot o‘zgarmadi. Endi u “o‘sha amaki tekshirgani” deb sotilyapti."),
 b("Uning o‘rniga zamonaviy uskuna olib, “to‘liq avtomat” deb reklama qilaman",[-12,3,-4],"Hikoyani yo‘q qilish","Raqiblarda ham avtomat bor. Amaki esa bittagina edi."),
 m("“31 yillik tajriba” degan yozuvni logotip tagiga qo‘shaman",[0,3,4],"Quruq raqam","Yaxshi raqam. Lekin raqamning yuzi yo‘q."),
 m("Uni ustoz qilib, yana to‘rt kishini o‘rgataman va hajmni oshiraman",[-3,5,4],"Hajmni oshirish","Ishlab chiqarish o‘sdi. Nega endi yaxshi ekanini mijoz baribir bilmaydi."));
/* ---------- MARKETING HODISALARI (o'yin o'rtasida kutilmaganda) ---------- */
const E=window.EVENTS=window.EVENTS||[],EV=(id,w,s,...o)=>E.push({id,w,s,rot:1,hard:1,o});
EV('mblok',()=>true,"Reklama kabinetingiz ertalab bloklandi: sababi yozilmagan. Mijozlarning 70% i aynan shu reklamadan kelardi.",
 g("Bazadagi mijozlarga o‘zim yozaman va shu haftaning o‘zida ikkinchi reklama kanalini ochaman",[2,8,6],"Bitta kanalga qaramlik","Blok 9 kundan keyin olindi. Lekin endi u sizni to‘xtatib qo‘yolmaydi."),
 b("Boshqa odam nomiga yangi kabinet ochib, o‘sha reklamani darrov qayta yoqaman",[-6,3,-4],"Qoidani aylanib o‘tish","Ikkinchisi ham bloklandi, endi butunlay."),
 m("Yordam xizmatiga yozib, javob kelguncha kutaman",[1,-9,0],"Kutish","Javob 9 kunda keldi: “Muammo hal qilindi”. Nima muammo edi, aytishmadi."),
 m("Vaqtincha radio va varaqaga o‘taman",[-4,5,0],"Shoshilinch kanal","Bo‘shliq yopildi, lekin shoshilib olingan reklama qimmatga tushdi."));
EV('mtrend',(p,m)=>m>=20,"Kecha kulgili bir ibora internetni egalladi. Bugun u sizning mahsulotingizga juda mos keladi. Ertaga eskiradi.",
 g("Bir soatda telefonda oddiy post qilib chiqaraman, dizayn kutmayman",[1,14,6],"Tezkor marketing","O‘rtacha surat, zo‘r vaqt. Uni shahardagi hamma guruhga tashlashdi."),
 b("Dizaynerga beraman, uch kunda chiroyli qilib, tasdiqdan o‘tkazib chiqaramiz",[-3,1,-5],"Kechikkan hazil","Chiroyli chiqdi. Hamma allaqachon boshqa narsaga kulayotgan edi."),
 m("Trendlarga aralashmayman, brendimiz bir kunlik hazildan baland turadi",[0,-1,2],"Chetda turish","To‘g‘ri tamoyil. Lekin bu hazil aynan siz haqingizda edi."),
 m("Raqibdan nima chiqishini kutib, shunga qarab ish tutaman",[0,-3,0],"Raqibga qarash","Raqib chiqardi. Endi siz takrorlagan bo‘lasiz."));
EV('mpast',(p,m)=>m>=40,"Ikki haftadan beri videolaringiz ko‘rilishi 5 barobar tushib ketdi. Mazmun o‘sha, chiqarish vaqti ham o‘sha.",
 g("Qayerda chiqib ketishayotganini ko‘rib, boshlanishini o‘zgartiraman",[1,11,5],"Ushlab qolish tahlili","Algoritm emas, boshlanish eskirgan ekan. Odamlar uni yoddan bilib olgan."),
 b("Ko‘rish va layk sotib olaman, algoritm jonlanganini sezib, yana tarqatadi",[-4,-3,-8],"Soxta faollik","Layklar boshqa mamlakatdan. Algoritm endi videongizni o‘shalarga ko‘rsatyapti."),
 m("Kuniga ikkita o‘rniga oltita video chiqaraman",[-3,5,-2],"Ko‘proq chiqarish","Oltitasi ham o‘sha boshlanish bilan. Jamoa charchadi."),
 m("Bir oy tanaffus qilib, keyin yangi kuch bilan qaytaman",[1,-8,-3],"Tanaffus","Kuch qaytdi. Auditoriyaning bir qismi esa yo‘q."));
EV('maks',(p,m,q)=>m>=30&&q>=35,"Reklamadagi xato: “2 ta olsa, 1 tasi tekin” o‘rniga “1 ta olsa, 2 tasi tekin” deb chiqib ketdi. Eshik oldida 80 kishi navbatda.",
 g("Bugun kelgan 80 kishiga yozilgani bo‘yicha beraman va xatoni kulib e'lon qilaman",[-5,17,16],"Va'daga turish","5 mln lik xato eng arzon reklama bo‘lib chiqdi: “Ular so‘zida turadi”."),
 b("“Bu bosma xato” deb tushuntiraman, qonunan bunday narxda sotishga majbur emasmiz",[0,-13,-17],"Haq bo‘lib yutqazish","Qonunan haqsiz. 80 kishining 60 tasi video olayotgan edi."),
 m("Kelganlarga bittadan tekin berib, qolganiga 20% chegirma taklif qilaman",[-3,5,-2],"Yarim yo‘l","Yarmi rozi bo‘ldi, yarmi “yozilgani boshqa edi” deb ketdi."),
 m("Do‘konni “texnik sabab” bilan bir kunga yopaman, reklamani tuzatib ochamiz",[-1,-9,-10],"Yashirinish","Texnik sababni hamma suratga oldi."));
EV('mrivrek',(p,m)=>m>=30,"Raqib reklamasida sizning mijozingiz so‘zlarini o‘ziniki qilib ishlatibdi. O‘sha mijoz buni sizga o‘zi yubordi va kulyapti.",
 g("O‘sha mijoz bilan video qilaman: “Men buni kim haqida aytganimni eslataman”",[1,13,9],"Zarbani kontentga aylantirish","Raqib sizga tayyor ssenariy yozib bergan ekan."),
 b("Raqibni sahifamda “o‘g‘rilar” deb yozib, obunachilarni uning izohlariga yuboraman",[0,3,-10],"Olomon bilan bosim","Janjal katta bo‘ldi. Ikki tomonni ham o‘chirib qo‘yishdi."),
 m("Unga shaxsiy yozib, reklamani olib tashlashni so‘rayman",[0,-1,2],"Jim hal qilish","Olib tashladi. Buni hech kim bilmadi, shu jumladan mijozlar ham."),
 m("E'tibor bermayman, biz o‘z yo‘limizdan ketamiz",[0,-4,0],"E'tiborsizlik","U yana uchta sharhingizni oldi."));
/* ---------- MARKETING JAMOASI ---------- */
const J=window.JAMOA=window.JAMOA||[],X=(w,s,...o)=>J.push({w,x:1,s,rot:1,o,mk:1});
X("s>1","{x} ({xr}) reklama uchun g‘alati g‘oya olib keldi: kulgili, lekin xavfli. Jamoaning yarmi kuldi, yarmi qo‘rqdi.",
 g("Kichik pulga bir kanalda sinab ko‘raman, raqam nima desa, shu",[1,11,5],"Kichik sinov","G‘oya ishladi. Ishlamasa ham, 300 ming so‘mlik saboq bo‘lardi.",{l:15}),
 b("Xavfsizrog‘ini tanlayman: yaxshi reklama hech kimni xafa qilmasligi kerak",[-3,1,0],"Xavfsiz reklama","Hech kim xafa bo‘lmadi. Hech kim eslamadi ham.",{l:-14}),
 b("Butun byudjetni shunga tikaman, jasur g‘oya yarim kuch bilan ishlamaydi",[-9,9,-5],"Hammasini tikish","Kulgan yarmi keldi. Qo‘rqqan yarmi haq bo‘lib chiqqan joyi ham bor edi.",{l:6}),
 m("Jamoada ovozga qo‘yaman, ko‘pchilik nima desa, shu bo‘ladi",[-1,4,1],"Ovoz berish","G‘oyaning o‘tkir joylari ovozda yo‘qoldi, silliqqina bo‘lib chiqdi."));
X("s>0","{x} ({xr}) mijozlar bilan har kuni gaplashadi va doim bitta savolni eshitadi. Marketolog esa bu savolni birinchi marta sizdan eshitdi.",
 g("Har juma xodimlar uchta savolni aytadi, postlar shulardan bo‘ladi",[2,10,8],"Mijoz tilidan kontent","Eng zo‘r sarlavhalar yozilmaydi, eshitiladi ekan.",{l:12}),
 b("Marketologga alohida so‘rovnoma tuzdiraman, tasodifiy gapga suyanib bo‘lmaydi",[-4,2,1],"Uzun yo‘l","Uch hafta va 4 mln dan keyin so‘rovnoma o‘sha savolni topdi."),
 m("Javobni yozib, sahifaning “Savollar” bo‘limiga qo‘yaman",[0,4,4],"Savol-javob","Foydali. Lekin u bo‘limni kim ochadi?"),
 m("{x}ga aytaman: har safar shu savolga batafsil javob bersin",[1,2,3],"Og‘zaki javob","Kuniga 12 marta bir xil javob. U charchadi.",{l:-8}));
X("s>1","{x} ({xr}) kamera oldida juda tabiiy gapiradi: tasodifiy videosi rasmiy reklamangizdan 20 barobar ko‘p ko‘rildi.",
 g("Haftasiga ikki soat vaqt va foizdan ulush beraman, video qiladi",[0,14,10],"Xodim brendi","Odamlar kompaniyaga emas, odamga obuna bo‘ladi.",{l:18}),
 b("Hamma videoni unga topshiraman, asosiy ishini esa qolganlar bo‘lib oladi",[1,7,-3],"Bitta yuzga tikish","Bir oyda charchadi. Mijozlar “u qani?” deb so‘ray boshladi.",{l:-20}),
 m("Professional aktyor yollab, unga xuddi {x}dek gapirishni o‘rgataman",[-6,3,-1],"Tabiiylikni yasash","So‘zlari o‘sha. Ishonadigan odam yo‘q."),
 m("Bir martalik omad deb, rasmiy reklamada davom etaman",[-2,1,1],"Imkonni o‘tkazish","{x} videolarini o‘z sahifasiga chiqara boshladi. Bir kuni u yerdan ham ketishi mumkin.",{l:-8}));
X("s<4","{x} ({xr}) mijozga mahsulotning 14 ta xususiyatini sanab berdi. Mijoz boshini qimirlatib turib, “o‘ylab ko‘raman” dedi.",
 g("Sotuvchilarga bitta savol o‘rgataman: “Nima uchun kerak?”, keyin faqat shunga mos bitta foydani aytish",[4,9,6],"Xususiyat emas, foyda","14 tadan 13 tasi mijozga kerak emas ekan. Bittasi esa sotdi.",{s:1}),
 b("Xususiyatlar ro‘yxatini 20 taga yetkazib, yodlatib, har hafta imtihon olaman",[-1,-5,-4],"Yodlangan sotuv","Endi mijoz “o‘ylab ko‘raman” deyishga ham ulgurmayapti.",{l:-15}),
 m("“O‘ylab ko‘raman” deganga darhol 7% chegirma berishni buyuraman",[-3,7,-2],"E'tirozga chegirma","Ishladi. Endi mijozlar “o‘ylab ko‘raman” deyishni o‘rganib oldi."),
 m("Eng kuchli sotuvchi gapini yozib olib, unga tinglatib qo‘yaman",[1,4,2],"Namuna","So‘zlarni oldi. Savolni qayerda berishni esa payqamadi.",{l:4}));
/* ---------- MARKETINGDAN UZOQ VAZIYATLARGA MARKETING JAVOBI ---------- */
const Y=[
["Soliq inspeksiyasi xabar berdi",m("Tekshiruvdan keyin hujjatlarni ko‘rsatib, “yashiradigan narsamiz yo‘q” degan post chiqaraman",[-3,5,7],"Shaffoflik kontenti","Jarima baribir to‘landi, lekin bu haqda birinchi bo‘lib siz gapirdingiz.")],
["Asosiy yetkazib beruvchingiz to‘satdan",g("Mijozlarga “yangisini siz tanlaysiz” deb ikki namunani tatib yoki sinab ko‘rdiraman",[1,9,10],"Muammoni ishtirokka aylantirish","Uzilish emas, voqea bo‘ldi. O‘zi tanlagan mahsulotni odamlar maqtab yurdi.")],
["ko‘changizda ta'mir boshladi",g("“Changdan o‘tib kelganga mukofot” deb, yo‘l xaritasi va sovg‘ali aksiya qilaman",[1,11,9],"To‘siqni o‘yinga aylantirish","Odamlar changdagi poyabzalini suratga olib, sizni belgilay boshladi.")],
["har bir xarid uchun onlayn kassa",g("Chekka QR va kichik lotereya qo‘shaman: endi har chek qaytib kelishga sabab",[-3,8,7],"Chek media sifatida","Majburiyat reklama maydoniga aylandi. Boshqalarda esa u shunchaki qog‘oz.")],
["Tanishingiz biznesingizga 100 mln",m("Rad etib, “100 mln ga sotilmadik” degan hikoyani sahifamda aytib beraman",[0,6,8],"Rad etish hikoyasi","Pul yo‘q, lekin sizni birinchi marta jiddiy qabul qilishdi.")],
["ariza qo‘ydi: “Charchadim",g("Ikki hafta dam beraman, qaytgach, undan “ichkaridan ko‘rinish” videolarini so‘rayman",[-1,6,7],"Ichki hikoya","Charchoq haqida ochiq gapirgan video eng ko‘p saqlangani bo‘ldi.",{l:25})],
["Yetkazib beruvchi kuryer ikki marta",g("Kechiksa, qutiga kulgili uzr xati va kichik sovg‘a solinadigan qilaman",[-2,7,9],"Xatoni esda qoladigan qilish","Uchinchi do‘kon xatni devoriga osib qo‘ydi va qoldi.")],
["Yangi 12 tur kiritish",g("Avval 12 tasini suratda ko‘rsatib, oldindan buyurtma yig‘aman, eng ko‘p so‘ralgan 3 tasini chiqaraman",[4,9,5],"Talabni oldindan sinash","60% “tanlov kerak” degan edi. Pul to‘lagani uchta turni so‘radi.")],
["Assortimentingiz 40 turga yetdi",g("6 tasini oldinga chiqarib, sotilmaydigan 20 tasini “oxirgi marta” deb xayrlashuv aksiyasida sotaman",[7,8,3],"Xayrlashuv aksiyasi","Hech kim olmagan narsa “oxirgisi” bo‘lgach, uch kunda tugadi.")]];
window.QOSH2=function(L){for(const[k,o]of Y){const x=L.find(y=>y.s.includes(k));if(!x){(window.QMISS=window.QMISS||[]).push(k);continue}x.o.push(o);x.rot=1}};
})();
