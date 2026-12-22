/* YANGI VAZIYATLAR: har biznesga xos, hisob-kitob talab qiladi.
   Javob: [matn,[pul,mijoz,ishonch],baho,instrument,izoh, (ixtiyoriy) ["p<25",[...],baho,izoh]]
   Oxirgisi: o'yinchining holati shartga tushsa (p pul, m mijoz, q ishonch), xuddi shu javob boshqa natija beradi. */
(function(){const V=window.VZ=window.VZ||{};const g=(t,f,k,w,a)=>[t,f,'good',k,w,a],m=(t,f,k,w,a)=>[t,f,'mid',k,w,a],b=(t,f,k,w,a)=>[t,f,'bad',k,w,a];
const A=(n,s,...o)=>(V[n]=V[n]||[]).push({s,o:o.map(x=>x[5]?x:x.slice(0,5))});
/* TA'LIM */
A("Ingliz tili markazi","Guruhda 12 o‘quvchi, 3-oyda 5 tasi ketadi. Yangi o‘quvchini topish 180 000 so‘m, oylik to‘lov 400 000. Hamma e'tibor reklamada.",
 g("3-oyda har kimga birinchi kungi va hozirgi gapirgan videosini ko‘rsataman",[4,10,12],"Natijani ko‘rinadigan qilish","O‘sishini o‘zi eshitgan o‘quvchi qoldi: 5 tadan 2 taga tushdi."),
 b("Reklamani kuchaytirib, ketganlar o‘rnini to‘ldiraman, tabiiy oqim har markazda bor",[-5,12,-3],"Teshik chelak","Har oy bir xil o‘rinni qayta-qayta sotib oldingiz."),
 m("6 oyga oldindan to‘laganga 20% chegirma",[4,4,-3],"Oldindan to‘lov","Pul keldi, lekin 3-oyda baribir zerikib, pulini qaytarib so‘raganlar chiqdi."));
A("IT kurslari","Bitiruvchilarning 22% i ish topdi. Raqib “100% ish kafolati” deb yozgan va guruhlari to‘lib ketdi. Ota-onalar sizdan ham shuni so‘rayapti.",
 g("Ish topgan 22% va topmaganlar sababini ochiq e'lon qilaman",[2,6,14],"Halol raqam","Kafolatga aldanganlar ikki oydan keyin sizga keldi. 22% rostligi uchun ishonchli chiqdi."),
 b("“90% bitiruvchimiz sohada” deb yozaman, freelance ham hisob-ku",[3,14,-15],"Raqamni bo‘yash","Bitta bitiruvchi ro‘yxatni so‘radi va javob topilmadi."),
 m("Kafolat bermayman, o‘qitish sifatini maqtayman",[0,-6,2],"Umumiy gap","Yolg‘on emas, lekin ota-ona savoliga javob ham emas."));
A("Matematika repetitori","Bitta-bitta darsga soatiga 80 000 olasiz, haftada 30 soat band. Yana 14 kishi navbatda. Kuchingiz qolmadi.",
 g("4 kishilik kichik guruh ochaman, har kimdan 45 000",[7,10,5],"Vaqtni ko‘paytirish","Bir soat endi 180 000 beradi. O‘quvchi arzonroq, siz esa ko‘proq topasiz."),
 b("Yana 12 soat qo‘shaman, navbat yo‘qolib ketmasin, yozda dam olarman",[4,6,-10],"O‘zini tugatish","Uch haftada charchadingiz, darslar sifati hammasida tushdi."),
 m("Narxni 110 000 ga oshiraman",[5,-5,1],"Talabga qarab narx","Daromad oshdi, lekin navbatdagi o‘rtahol oilalar tushib qoldi.",["q>69",[7,0,3],"good","Obro‘yingiz yuqori edi: deyarli hech kim ketmadi, navbat esa qisqardi."]));
A("Abituriyentlar markazi","O‘tgan yili 200 o‘quvchidan 31 tasi grantga kirdi. Eng yaxshi 31 tasi markazga kelganda ham kuchli edi. Reklamaga nima yozasiz?",
 g("O‘rtacha o‘quvchining bali 78 dan 131 ga chiqqanini yozaman",[3,12,11],"To‘g‘ri dalil tanlash","Ota-ona o‘z bolasini o‘rtacha o‘rnida ko‘rdi. Grantchilar esa hammada bor."),
 b("“31 ta grant!” deb katta banner qilaman: ota-ona natijaga qaraydi, songa ishonadi",[-3,10,-4],"Tanlov xatosi","Raqibda 44 ta grant bor ekan. Son urushida yutqazdingiz va kuchsiz o‘quvchilar cho‘chidi."),
 m("Kirganlarning suratlarini qo‘yaman, sonini aytmayman",[-1,6,-1],"Yarim dalil","Suratlar iliq chiqdi, lekin birinchi savol “jami nechtadan?” bo‘ldi."));
A("Xususiy bog‘cha","Ota-onalar kechikib keladi: soat 18 o‘rniga 19. Tarbiyachilar norozi. Boshqa bog‘cha jarima qo‘ygan edi, kechikish ko‘paygan ekan.",
 g("Jarima emas, “kechki guruh”ni oldindan yoziladigan pullik xizmat qilaman",[5,7,8],"Qoidani xizmatga aylantirish","Kechikish aybdan tanlovga aylandi. Tarbiyachi ham qo‘shimcha haq oladigan bo‘ldi."),
 b("Har 10 daqiqaga 20 000 jarima",[2,-4,-7],"Jarima narxga aylanadi","Ota-onalar “to‘ladim-ku” deb xotirjam kechika boshladi."),
 m("Har kuni eslatma yuboraman",[0,-1,1],"Eslatma","Bir hafta yordam berdi, keyin hamma eslatmaga o‘rgandi."));
A("Robototexnika to‘garagi","Bola kelib, xursand bo‘lib ketadi, lekin ota “bu o‘yinchoq-ku” deb pul to‘lamaydi. Sinov darsidan keyin 10 tadan 2 tasi yoziladi.",
 g("Sinov oxirida bola otasiga robotini o‘zi tushuntirib beradi",[4,14,10],"Qaror qiluvchiga ko‘rsatish","Ota o‘yinchoqni emas, bolasining gapirishini ko‘rdi. 10 tadan 6 tasi yozildi."),
 b("Sinov darsiga ko‘proq bola yig‘ish uchun reklama beraman, ko‘p kelsa, yozilishi ham ko‘payadi",[-5,8,0],"Noto‘g‘ri bo‘g‘in","Bolalar ko‘paydi, to‘lov qarori esa o‘sha yerda to‘xtab qolaverdi."),
 m("Birinchi oyga 30% chegirma",[-2,7,-2],"Chegirma","“O‘yinchoq” degan fikr o‘zgarmadi, faqat arzonlashdi."));
A("Haydovchilik maktabi","Imtihondan birinchi urinishda 41% o‘tadi. O‘tmaganlar qo‘shimcha darsga pul to‘laydi, bu foydangizning 30% i.",
 g("Qo‘shimcha dars foydasidan kechib, “o‘tguningizcha bepul” deyman",[2,18,14],"Manfaatni mijoz bilan bir qilish","Endi sizga ham tez o‘qitish foydali. 41% dan 68% ga chiqdi va talab ikki baravar oshdi."),
 b("Tegmayman: o‘tmaganlar ham daromad va hamma maktabda shunday",[4,-14,-10],"Mijoz mag‘lubiyatidan foyda","Raqib shu raqamni topib, reklamasiga yozdi."),
 m("Imtihondan oldin bitta bepul takrorlash darsi beraman",[-1,6,5],"Kichik yordam","51% ga chiqdi, lekin mijoz buni maxsus taklif deb sezmadi."));
A("Onlayn kurs muallifi","Kursni 600 kishi olgan, 9% i oxirigacha ko‘rgan. Narxi 900 000. Yangi oqimga 2-kursni sotmoqchisiz.",
 g("Avval 600 kishini 14 kunlik birga tugatish guruhiga yig‘aman",[3,8,13],"Mavjud mijoz natijasi","Tugatganlarning yarmi 2-kursni o‘zi so‘radi, qolganlari natijasini yozdi."),
 b("Eski xaridorlarga 2-kursni 50% chegirma bilan sotaman: ular meni allaqachon biladi va ishonadi",[4,3,-13],"Tugamagan va'da ustiga savdo","“Birinchisini ham ko‘rmadim” degan izohlar savdoni to‘xtatdi."),
 m("2-kursni qisqaroq qilib, yangi odamlarga sotaman",[2,6,-1],"Yangi mahsulot","Sotildi, lekin birinchi kursdagi 91% sukuti obro‘yingizni yemirishda davom etdi."));
A("Rus tili kurslari","Kattalar guruhi soat 19 da, bolalar 15 da to‘la. 9 dan 14 gacha 3 ta xona bo‘sh turibdi, ijara bir xil.",
 g("Ertalab uy bekalari uchun “rus tili va choy” suhbat klubini ochaman",[5,12,6],"Bo‘sh vaqtga yangi segment","Ular uchun ertalab eng qulay vaqt ekan. Qo‘shimcha ijara nol."),
 b("Kechki guruhlarni ertalabga o‘tkazaman, 25% chegirma bilan, kechqurun joy bo‘shaydi",[-3,-9,-3],"Mavjud talabni buzish","Ishlaydigan odam ertalab kela olmaydi, kechki foyda esa kamaydi."),
 m("Bo‘sh xonalarni soatbay ijaraga beraman",[4,0,-1],"Ijara","Pul keldi, lekin yangi o‘quvchi kelmadi."));
A("Shaxmat maktabi","Bitta o‘quvchingiz respublika chempioni bo‘ldi. Ota-onalar kelyapti, lekin “meniki bunday qobiliyatli emas” deb qaytib ketyapti.",
 g("Chempion emas, darsda diqqati oshgan oddiy bolalar tarixini ko‘rsataman",[3,14,9],"Yaqin misol","Chempion hayratlantirdi, oddiy bola esa “meniki ham eplaydi” degan fikrni berdi."),
 b("Chempionni hamma joyga qo‘yaman, bunday imkoniyat bir marta keladi va har bir postga suratini qo‘yaman",[-2,6,2],"Yetib bo‘lmas namuna","Ko‘rishlar ko‘p, yozilish kam: daraja odamlarni cho‘chitdi."),
 m("Iqtidorlilar uchun alohida guruh ochaman",[1,4,5],"Tor segment","Kuchli guruh yig‘ildi, lekin 8 kishidan iborat."));
/* TIBBIYOT */
A("Tish klinikasi","Implant 4 mln. Mijozlarning 70% i narxni eshitib “o‘ylab ko‘raman” deydi. Tishsiz qolgan joy bir yilda qo‘shni tishlarni ham siljitadi.",
 g("Rentgenida bir yildan keyin nima bo‘lishini va uch bosqichli to‘lovni ko‘rsataman",[6,8,8],"Kutish narxini ko‘rsatish","Mijoz 4 mln ni emas, ertaga ketadigan 9 mln ni ko‘rdi. Va bu rost edi."),
 b("“Bugun yozilsangiz 3 mln” deyman, qaror qilishga turtki kerak",[1,8,-12],"Tibbiyotda shoshiltirish","“Demak, 4 mln o‘ylab topilgan narx ekan” degan shubha qoldi."),
 m("Arzonroq implant turini qo‘shaman",[2,9,-1],"Arzon variant","Yozilganlar ko‘paydi, lekin ko‘plari keyin afsuslandi."));
A("Xususiy poliklinika","Bemorlar bir shifokorga kelib ketadi. Ularning 60% ida yana bitta tekshiruv kerak, lekin shifokorlar “savdogarga o‘xshamaylik” deb aytmaydi.",
 g("Tashxis varag‘iga “nima uchun kerak” va “qachongacha kutsa bo‘ladi” bandini qo‘shamiz",[5,8,12],"Shaffof tavsiya","Kutish mumkinligini ham aytgan shifokorga bemor ko‘proq ishondi."),
 b("Har yo‘naltirishga shifokorga bonus beraman",[6,4,-16],"Manfaatlar to‘qnashuvi","Keraksiz tekshiruvlar ko‘paydi va bitta bemor buni boshqa klinikada bilib qoldi."),
 m("Umumiy tekshiruv paketi chiqaraman",[4,6,1],"Paket","Sotildi, lekin sog‘lomlar oldi, keragi borlar esa o‘tkazib yubordi."));
A("Laboratoriya","Natija 6 soatda tayyor bo‘ladi, lekin mijozga ertasiga yuborasiz. Qo‘ng‘iroqlarning 55% i “natijam chiqdimi?” degan savol.",
 g("Telegram'da jarayonni ko‘rsataman: olindi, tekshirilmoqda, tayyor",[3,8,11],"Kutishni ko‘rinadigan qilish","Qo‘ng‘iroqlar uchdan ikkiga kamaydi, odamlar esa tezlashgandek his qildi."),
 m("Qo‘ng‘iroqlar uchun yana bitta operator olaman",[-4,2,4],"Oqibatni davolash","Javob tezlashdi, lekin savollar soni o‘zgarmadi."),
 b("Tezkor natijani 40 000 so‘mga pullik qilaman: kim shoshsa, o‘sha to‘laydi",[5,-4,-11],"Sun'iy to‘siq","Natija baribir 6 soatda tayyor ekani ma'lum bo‘lib qoldi."));
A("Ko‘z klinikasi","Lazer operatsiyasidan oldin 100 kishidan 38 tasi oxirgi kuni bekor qiladi. Sababini so‘rasangiz, “ishim chiqib qoldi” deydi.",
 g("Bir kun oldin o‘sha operatsiyadan o‘tgan odam bilan gaplashtiraman",[5,10,12],"Yashirin qo‘rquvni ochish","Sabab ish emas, qo‘rquv ekan. Bekor qilish 38 tadan 14 taga tushdi."),
 b("Bekor qilganlardan 500 000 ushlab qolaman: jarroh vaqti bekorga ketmasin",[3,-13,-10],"Qo‘rqqanni jazolash","Endi qo‘rqqanlar umuman yozilmadi."),
 m("Zaxira ro‘yxati tuzib, bo‘sh joyni to‘ldiraman",[4,2,1],"Bo‘shliqni yopish","Kun bo‘sh qolmadi, lekin 38 kishi davolanmay ketaverdi."));
A("Bolalar shifokori","Onalar kechasi Telegram'da savol beradi, kuniga 40 ta. Javob bermasangiz xafa bo‘lishadi, bersangiz uxlamaysiz.",
 g("Oylik 150 000 lik kuzatuv obunasi: kechki navbatchi hamshira va haftalik chaqiruv",[6,9,10],"Bepul mehnatni xizmatga aylantirish","Eng xavotirli onalar mamnun to‘ladi, qolganlarning savoli kamaydi."),
 b("Hammaga bepul javob beraveraman, bu ishonch keltiradi, keyin shu onalar qabulga ham keladi",[-1,6,-8],"Charchash","Uchinchi oyda charchab bergan bitta javobingiz xato chiqdi."),
 m("Kechasi yozmaslikni so‘rab e'lon qo‘yaman",[0,-7,-5],"Chegara","Uxladingiz, lekin onalar kechasi javob beradigan boshqa shifokorni topdi."));
A("Psixolog","Mijoz 3-seansda yengil tortadi va to‘xtatadi. Ishni tugatish uchun 8 seans kerak. Ikki oydan keyin og‘irroq holda qaytadi.",
 g("1-seansda yo‘l xaritasini beraman: 3-seansdagi yengillik nega aldamchi",[4,6,12],"Kutilmani oldindan sozlash","Yengillik kelganda mijoz buni to‘xtash emas, reja bo‘yicha belgi deb qabul qildi."),
 b("8 seansni oldindan to‘latib olaman, shunda yarim yo‘lda tashlab ketmaydi",[5,-9,-8],"Majburiy sodiqlik","Yarmi umuman boshlamadi: birinchi kuni 8 ta seans qo‘rqinchli eshitildi."),
 m("3-seansdan keyin qo‘ng‘iroq qilib, davom etishini so‘rayman",[1,3,-1],"Kech aralashish","Ba'zilari qaytdi, lekin bu so‘rov savdoga o‘xshab qoldi."));
A("Veterinar klinika","Emlash 90 000. Egalari emlashga kelmaydi, kasal bo‘lganda 1,5 mln ga davolatadi. Davolash sizga foydaliroq.",
 g("Emlashni yillik 240 000 lik kuzatuvga qo‘shib, sanasini o‘zim eslataman",[4,12,14],"Uzoq munosabat","Bir martalik 1,5 mln o‘rniga 12 yil keladigan mijoz oldingiz."),
 b("Tegmayman, davolash foydasi baland, egasi o‘zi mas'ul",[5,-8,-12],"Kasallikdan foyda","“Nega oldindan aytmadingiz?” degan savolga javob topilmadi."),
 m("Emlashga 50% chegirma haftaligi qilaman",[-1,11,3],"Aksiya","Bir hafta navbat bo‘ldi, keyingi yil esa yana hamma unutdi."));
A("Fizioterapiya markazi","Bemor uyda mashq qilsa, 6 haftada tuzaladi, qilmasa, 11 haftada. 80% i qilmaydi. Tez tuzalsa, sizga kamroq to‘laydi.",
 g("Kuniga 4 daqiqalik video va belgilab boriladigan jadval beraman",[1,14,13],"Natija tavsiya keltiradi","Har bemordan kamroq oldingiz, lekin har biri o‘rtacha ikki kishini yubordi."),
 b("Mashq haqida gapirmayman, 11 hafta 6 haftadan yaxshi, baribir qilishmaydi",[5,-10,-13],"Yashirilgan manfaat","Bemor boshqa markazda 6 haftada tuzalgan qo‘shnisini uchratdi."),
 m("Mashqni og‘zaki tushuntirib qo‘yaman",[0,2,2],"Og‘zaki maslahat","Eshikdan chiqquncha yarmini unutishdi."));
A("Diagnostika markazi","MRT kuniga 9 kishi qabul qiladi, 14 ta qilsa ham bo‘ladi. Kredit to‘lovi oyiga 38 mln. Shifokorlar yo‘llanmaga “rahmat” kutyapti.",
 g("Shifokorga pul emas, xulosani 2 soatda va izohi bilan yuboraman",[6,12,12],"Hamkorga haqiqiy foyda","Shifokorga tez va tushunarli xulosa puldan foydali ekan. Va bu halol."),
 b("Har yo‘llanmaga 10% beraman, hamma shunday qiladi",[4,14,-17],"Yashirin to‘lov","Bir oyda to‘ldi, keyin bitta bemor kvitansiya bilan jurnalistga bordi."),
 m("Kechki vaqtga 30% arzon narx qo‘yaman",[4,8,0],"Bo‘sh vaqt narxi","3 kishi qo‘shildi, lekin asosiy oqim shifokorlardan kelishi o‘zgarmadi."));
A("Uyga hamshira chaqirish","Buyurtmaning yarmi 40 daqiqalik yo‘l, 10 daqiqalik ukol. Har chaqiruv 60 000, hamshira esa kuniga atigi 7 taga ulguradi.",
 g("Bir ko‘chadan ikkinchi buyurtma bo‘lsa, ikkalasiga ham arzonroq qilaman",[5,13,7],"Zichlik","Qo‘shnilar bir-birini chaqira boshladi: 7 ta o‘rniga 12 ta chaqiruv."),
 b("Yana ikkita hamshira olaman, talab bor, qo‘l yetishmayapti",[-7,8,2],"Samarasizlikni ko‘paytirish","Endi uch kishi yo‘lda yuribdi, foyda esa o‘sha yo‘lda qolyapti."),
 m("Uzoq manzillarga qo‘shimcha 25 000 olaman",[4,-7,-3],"Masofa haqi","Hisob to‘g‘ri, lekin uzoqdagi keksalar chaqirmay qo‘ydi."));
/* AVTO */
A("Avtoservis","Mijoz shovqindan shikoyat qildi. Sabab 80 000 lik rezina. Lekin yana 1,2 mln lik ish ham 3 oydan keyin kerak bo‘ladi.",
 g("80 000 lik ishni qilib, qolganini suratga olib, 3 oydan keyin eslatishimni aytaman",[2,10,15],"Halollik signali","3 oydan keyin u 1,2 mln bilan qaytdi va ikki hamkasbini ham boshlab keldi."),
 b("Hammasini hozir qilish shart deyman: keyin baribir buziladi, ikki marta kelib yurmasin",[7,-3,-13],"Ortiqcha sotish","U boshqa ustadan so‘radi va “yana 3 oy yurardi” degan javob oldi."),
 m("80 000 lik ishni qilib, boshqasini aytmayman",[1,3,-3],"Jim qolish","3 oydan keyin yo‘lda qoldi va “nega aytmadingiz” dedi."));
A("Avtomoyka","Yomg‘irli haftada savdo 70% tushadi. Doimiy xarajat o‘sha. Obuna qilsangiz, odamlar quyoshli kuni ko‘p keladi.",
 g("Oylik obuna: 4 marta yuvish va yomg‘irdan keyin 48 soatda qayta bepul",[6,12,9],"Xavfni o‘ziga olish","“Yuvdim, yomg‘ir yog‘di” degan qo‘rquv yo‘qoldi. Pul yomg‘irda ham keldi."),
 b("Yomg‘irli kunlari 60% chegirma, bo‘sh turgandan ko‘ra ozgina bo‘lsa ham kelsin",[-4,4,-1],"Yo‘q talabni arzonlashtirish","Yomg‘irda tekin bo‘lsa ham mashina yuvdirishmaydi."),
 m("Yomg‘irda yopib, xodimlarga dam beraman",[2,-3,-1],"Xarajatni kesish","Ozroq tejaldi, lekin ish haqi va ijara kutib turmadi."));
A("Avtosalon","Mijoz 4 marta keldi va har safar 5 mln chegirma so‘radi. Raqib 3 mln tushib beryapti. Sizda bitta mashinadan foyda 7 mln.",
 g("Narxga tegmay, 2 yillik texnik ko‘rik va hujjatni o‘zim qilib beraman",[6,7,9],"Pul o‘rniga qiymat","Unga 6 mln lik foyda, sizga esa 1,8 mln xarajat bo‘ldi."),
 b("Raqibdan ham pastroq: 4 mln tushaman, bitta sotuv ham sotuv, hajm muhim",[2,5,-6],"Narx musobaqasi","Sotdingiz, lekin ertasiga uning do‘sti 5 mln so‘rab keldi."),
 m("Oxirgi narx deb turib olaman",[1,-9,0],"Qat'iy narx","Foiz saqlandi, mijoz esa ko‘cha narigi betidan olib ketdi.",["q>69",[6,2,5],"good","Ishonch yuqori edi: qat'iy narx uni aksincha tinchlantirdi va o‘sha kuni oldi."]));
A("Ehtiyot qismlar do‘koni","Asl qism 640 000, nusxasi 190 000. Nusxa olganlarning uchdan biri 2 oyda qaytib keladi va sizdan norozi bo‘ladi.",
 g("Ikkalasini yonma-yon qo‘yib, 1 km ga necha so‘m tushishini yozaman",[5,8,13],"Haqiqiy narxni ko‘rsatish","Nusxa 8 000 km, asl 60 000 km yuradi. Hisobni ko‘rganlarning ko‘pi aslini oldi."),
 b("Nusxani asliga o‘xshash qutida 350 000 ga sotaman",[7,2,-18],"Aldov","Usta farqni birinchi burashda sezdi va hamma ustalarga aytdi."),
 m("Nusxani umuman sotmayman",[-2,-10,7],"Assortimentni kesish","Shikoyat yo‘qoldi, lekin puli kam mijozlar ham ketdi."));
A("Shina markazi","Noyabrning birinchi qorida bir kunda 90 kishi keladi, siz 30 taga ulgurasiz. Boshqa kunlari esa atigi 6 kishi.",
 g("Oktabrda almashtirganga yozgi shinasini bepul saqlab beraman",[6,16,9],"Talabni tekislash","Ombor bo‘sh edi. Endi 60 kishi oldindan keldi va bahorda ham sizga qaytadi."),
 b("Qor kuni narxni ikki baravar qilaman: talab bor joyda narx ham bo‘ladi",[7,-9,-14],"Favqulodda narx","Yaxshi kun bo‘ldi, lekin narxingiz haydovchilar guruhida bir hafta aylandi."),
 m("Qor kuniga 5 ta vaqtinchalik usta yollayman",[2,10,-6],"Vaqtinchalik quvvat","Ko‘proq ulgurdingiz, lekin ikkita g‘ildirak bo‘sh qotirilgan ekan."));
A("Avto tyuning","Yosh yigitlar TikTok'da ishingizni maqtaydi, 2 mln ko‘rish. Lekin buyurtmaning 80% i 35–45 yoshli, videoni ko‘rmagan odamlardan.",
 g("O‘sha 35–45 yoshlilardan qayerda eshitganini so‘rab, o‘sha kanalga ishlayman",[4,10,7],"Haqiqiy kanalni topish","Hammasi bitta avtoservis ustasidan kelgan ekan. U bilan shartnoma qildingiz."),
 b("TikTok'ni kuchaytiraman: 2 mln odam bekorga ko‘rmaydi, yoshlar ertaga mijozga aylanadi",[-6,5,2],"Ko‘rishlar savdo emas","Yana 3 mln ko‘rish keldi. Tomoshabinning mashinasi yo‘q ekan."),
 m("Ikkalasiga baravar byudjet ajrataman",[-2,6,2],"O‘rtacha yo‘l","Ishlaydigan kanal yarim quvvat oldi, ishlamaydigani ham."));
A("Avto ijara","Har ijaradan keyin kichik tirnalish bo‘yicha janjal chiqadi. Oyiga 2 mln undirasiz, lekin 30% mijoz qaytmaydi.",
 g("Kuniga 15 000 lik “tirnalish hisobi yo‘q” tanlovini qo‘shaman",[6,9,10],"Tashvishdan qutqarish","10 tadan 7 tasi oldi. Oyiga 2 mln o‘rniga 5 mln va bitta ham janjal yo‘q."),
 b("Har mashinani 60 ta suratga olib, qat'iy undiraman: isbot bo‘lsa, janjal ham bo‘lmaydi",[3,-8,-8],"Isbot bilan bosim","Haq bo‘lib chiqdingiz, lekin mijoz yutqazgan bo‘lib ketdi."),
 m("Kichik tirnalishlarni umuman so‘ramayman",[-4,6,5],"Kechish","Hamma xursand, mashinalar esa bir yilda eskirib ko‘rindi."));
A("Taksi xizmati","Yomg‘irda narxni 2 barobar qilsangiz, haydovchilar chiqadi, mijoz esa so‘kadi. Qilmasangiz, mashina yo‘q va mijoz yana so‘kadi.",
 g("Narx oshishi sababini va 15 daqiqa kutsa qanchaga tushishini ko‘rsataman",[5,8,9],"Tanlov berish","Shoshgan to‘ladi, shoshmagan kutdi. Ikkalasi ham o‘zi qaror qildi."),
 b("Narx o‘sha, haydovchilarga chiqishni buyuraman, keyin mukofot beraman",[-1,-10,-8],"Bozorga qarshi buyruq","Haydovchilar ilovani o‘chirdi, kutish 50 daqiqaga chiqdi."),
 m("Haydovchiga yomg‘ir puli beraman, mijozga narx o‘sha",[-6,12,8],"Subsidiya","Hammaga yoqdi, lekin noyabrda 14 kun yomg‘ir yog‘di.",["p>49",[-5,18,13],"good","Kassangiz baquvvat edi: yomg‘irli oyda raqib mijozlarining katta qismini oldingiz."]));
A("Detayling studiyasi","To‘liq himoya 6 mln, 3 kun. Mijoz mashinani topshiradi va uch kun bezovta bo‘ladi. Kuniga o‘rtacha 4 marta qo‘ng‘iroq qiladi.",
 g("Har bosqichdan keyin 20 soniyalik video yuboraman",[3,9,14],"Mehnatni ko‘rsatish","Qo‘ng‘iroqlar to‘xtadi, videoni esa mijoz o‘zi do‘stlariga tarqatdi."),
 b("Ishni 2 kunga qisqartiraman, mijoz kamroq xavotir oladi",[4,5,-10],"Shoshilish","Qoplama qotib ulgurmadi, bir oyda dog‘ tushdi."),
 m("Uch kunga boshqa mashina berib turaman",[-4,7,7],"Qulaylik","Mamnun bo‘lishdi, lekin qo‘ng‘iroqlar sababi mashinasizlik emas, xavotir edi."));
A("O‘quv mashinasi ijarasi","Imtihon oldidan bir haftada talab 5 barobar. Shu hafta mashinalaringizni katta maktab 40% qimmatga to‘liq olmoqchi.",
 g("Yarmini beraman, qolgani doimiy o‘quvchilarga qoladi",[6,5,8],"Daromad va sodiqlik muvozanati","Yaxshi pul ham ishladingiz, doimiylar ham imtihon oldidan yolg‘iz qolmadi."),
 b("Hammasini beraman: 40% bekorga kelmaydi, bir hafta sabr qilishar",[9,-16,-12],"Bir haftalik foyda","Hafta zo‘r o‘tdi, lekin doimiy o‘quvchilar boshqa joy topib, qaytmadi."),
 m("Bermayman, hamma o‘z o‘quvchilarimga",[1,6,6],"Sodiqlik","Hurmat qozondingiz, lekin mashinalarning uchdan biri bekor turdi."));
/* QURILISH */
A("Uy ta'miri brigadasi","Smeta 40 mln. Yo‘l-yo‘lakay devor ichidan chirigan quvur chiqdi, yana 6 mln. Mijoz “oldin aytmadingiz” deb jahli chiqqan.",
 g("Suratini ko‘rsatib, uch yo‘l beraman: 6 mln, 3 mln yoki tegmaslik va xavfi",[4,5,12],"Tanlovni mijozga berish","U 6 mln likni o‘zi tanladi. Qaror o‘ziniki bo‘lgani uchun janjal ham bo‘lmadi."),
 b("O‘z hisobimdan qilaman, janjal kerak emas, yaxshi sharh yozib berar",[-7,3,3],"Zararni yutish","Mijoz keyin yana ikki ishni ham “kelishgandik-ku” deb bepul so‘radi."),
 m("Ishni to‘xtatib, qo‘shimcha shartnoma talab qilaman",[3,-5,-6],"Rasmiyatchilik","Haqsiz emassiz, lekin 9 kun to‘xtash ikkalangizga ham qimmat tushdi."));
A("Oshxona mebeli","Oldindan 70% olasiz. Yangi mijozlar qo‘rqadi: shahar bo‘ylab uchta mebelchi avans bilan qochgan. Material esa 60% turadi.",
 g("To‘lovni bosqichga bo‘laman: material keldi, yig‘ildi, o‘rnatildi",[4,12,12],"Xavfni bo‘lishish","Har to‘lovda mijoz natijani ko‘rdi. Qochganlar soyasi endi raqiblarga tushdi."),
 b("Avanssiz ishlayman, ishonch qozonaman, mijoz tayyor mebelni ko‘rib to‘laydi",[-9,14,0],"Butun xavfni olish","Uch buyurtma bekor bo‘ldi, kesilgan material esa hech kimga to‘g‘ri kelmadi."),
 m("Guvohnoma va sharhlarni ko‘rsataman, 70% o‘sha",[1,3,4],"Dalil","Ba'zilari ishondi, lekin qochganlarda ham guvohnoma bor edi."));
A("Plastik oyna","Raqib oynasi 20% arzon: profili yupqa, 3 qishda qiyshayadi. Mijoz tashqaridan farqni ko‘rmaydi.",
 g("Ikkala profilning kesimini qo‘liga beraman, gapirmayman",[4,10,12],"Sezib ko‘rish","Og‘irligini qo‘lida sezdi. Hech qanday reklama bunga teng kelmasdi."),
 b("“Ularniki 3 yilda qiyshayadi” deb reklama qilaman",[-2,4,-9],"Raqibni yomonlash","Raqib sudga berish bilan qo‘rqitdi va odamlar ikkalangizdan ham shubhalandi."),
 m("Men ham yupqa profil qo‘shaman, tanlasin",[3,9,-6],"Pastga ergashish","Savdo o‘sdi, 3 qishdan keyin esa sizning nomingiz ham qiyshaydi."));
A("Konditsioner o‘rnatish","Iyulda navbat 9 kun, noyabrda ish yo‘q. Ustalarga qishda ham maosh berasiz: oyiga 12 mln.",
 g("Kuzda “iyulda navbatsiz” deb yillik tozalash shartnomasi sotaman",[7,12,9],"Mavsumni oldindan sotish","Qishki maosh shu shartnomalardan yopildi, iyulda esa kim kerakligi oldindan ma'lum."),
 b("Ustalarni qishda bo‘shatib, yozda yangisini olaman, 12 mln ni bekorga bermayman",[5,-6,-11],"Malakani yo‘qotish","Yangi ustalar iyulda 14 ta o‘rnatishni qayta qildi."),
 m("Qishda isitish tizimi o‘rnatishni ham boshlayman",[2,7,1],"Yangi yo‘nalish","G‘oya yaxshi, lekin asbob va o‘rganish birinchi qishni yeb ketdi.",["p<25",[-7,2,-3],"bad","Kassada zaxira yo‘q edi: asbob olindi, buyurtma esa hali kelmagan."]));
A("Elektrik xizmati","Kechqurun svet o‘chsa, odam birinchi ko‘tarilgan telefonga ishonadi. Siz soat 20 dan keyin javob bermaysiz. Chaqiruvlarning 60% i kechqurun.",
 g("Kechki chaqiruvni 2 baravar narxda, 40 daqiqada kelish kafolati bilan ochaman",[7,11,8],"Shoshilinch ehtiyoj narxi","Qorong‘uda o‘tirgan odamga narx emas, kelish vaqti muhim ekan."),
 b("Gazetaga va ko‘chaga ko‘proq e'lon beraman, meni ko‘proq odam bilsin",[-4,2,0],"Noto‘g‘ri joyga reklama","E'lonni ko‘rib qo‘ng‘iroq qilishdi. Soat 21 da. Siz esa javob bermadingiz."),
 m("Kechqurun yozib qoldirishsin, ertalab boraman",[1,-4,-2],"Kechiktirish","Ertalabgacha ularning svetini boshqasi yoqib bo‘lgan edi."));
A("Santexnik xizmati","Ish 10 daqiqada bitdi: bitta klapan. 200 000 so‘radingiz. Mijoz “10 daqiqaga-ya?” deb norozi.",
 g("Kelishdan oldin narxni ishga qarab aytadigan bo‘laman, vaqtga emas",[4,6,9],"Kutilmani oldindan qo‘yish","Narx oldindan ma'lum bo‘lgach, tez bitirish kamchilik emas, ustunlik bo‘ldi."),
 b("Keyingi safar ataylab bir soat ishlayman, mijoz mehnatimni ko‘rib turadi",[2,-2,-11],"Soxta mehnat","Mijoz nima qilayotganingizni yonida turib kuzatdi."),
 m("100 000 ga tushib beraman",[-2,3,-3],"Yon berish","U ketdi, lekin mahallaga “savdolashsang tushadi” deb aytdi."));
A("Interyer dizayn studiyasi","Mijoz loyihani 11-marta o‘zgartiryapti. Shartnomada o‘zgartirish soni yozilmagan. Foyda allaqachon tugagan.",
 g("Shu ishni tugatib, keyingi shartnomaga 3 ta bepul o‘zgartirishni yozaman",[1,3,9],"Tizimni tuzatish","Bu mijozdan zarar ko‘rdingiz, lekin undan keyin hech biri 3 tadan oshmadi."),
 b("Shu yerda to‘xtab, qo‘shimcha haq so‘rayman: 11 marta o‘zgartirish hech qayerda yo‘q",[2,-7,-14],"Qoidani o‘yin o‘rtasida o‘zgartirish","Shartnomada yo‘q narsani so‘radingiz va u yarim yo‘lda ketdi."),
 m("Cheksiz o‘zgartiraveraman, mijoz doim haq",[-5,2,3],"Chegara yo‘qligi","19-variantda 4-variantga qaytdi."));
A("Ko‘chmas mulk agentligi","Uy egasi bozor narxi 480 mln lik uyga 600 mln so‘rayapti. Rozi bo‘lmasangiz, boshqa agentga ketadi.",
 g("So‘nggi 5 ta haqiqiy savdoni ko‘rsatib, 6 haftalik reja va qaytish narxini kelishaman",[4,5,11],"Dalil bilan kelishuv","6 haftadan keyin narxni o‘zi tushirdi va uy 490 ga ketdi."),
 b("600 ga olaman, keyin sekin tushirtiraman, hozir muhimi mijozni qo‘ldan chiqarmaslik",[-3,6,-10],"Yolg‘on umid","Uy 5 oy turib, “kuygan” e'longa aylandi va 455 ga sotildi."),
 m("480 dan yuqoriga olmayman",[0,-7,3],"Rad etish","Vaqt tejaldi, lekin uy boshqa agentga ketdi."));
A("Qurilish kompaniyasi","Uyning 60% i sotildi, qolgan 40% i chekka va past qavat. 7 oydan beri turibdi. Bank foizi oyiga 90 mln.",
 g("Past qavatni do‘kon va ofis qilib, alohida narx bilan taklif qilaman",[8,9,6],"Kamchilikni ustunlikka aylantirish","Oila yoqtirmagan ko‘cha shovqini do‘kon egasi uchun eng qimmat narsa ekan."),
 b("Hammasiga 15% chegirma e'lon qilaman: bank foizi chegirmadan qimmatroq",[3,8,-14],"Eski mijozlarni xafa qilish","Oldin olgan 60% “bizga qaytaring” deb yig‘ilib keldi."),
 m("Bo‘lib to‘lashni 5 yilga cho‘zaman",[-4,12,2],"Uzoq to‘lov","Sotildi, lekin bank foizi pulingizni kutib turmadi."));
A("Quyosh panellari","Tizim 45 mln, 5 yilda o‘zini qoplaydi. Odamlar “5 yil uzoq” deydi. Xuddi shu odam svetga oyiga 750 000 to‘laydi.",
 g("Oylik to‘lovni 740 000 qilib, svet puli bilan yonma-yon qo‘yaman",[5,14,8],"To‘g‘ri taqqoslash","5 yil emas, bugungi svet puli bilan solishtirdi. Farqi 10 000 so‘m, keyin esa bepul."),
 b("“3 yilda qoplaydi” deb yozaman, quyoshli yil bo‘lsa shunday",[4,12,-16],"Eng yaxshi holatni va'da qilish","Birinchi qish hisobi kelganda hamma raqamni eslab qoldi."),
 m("Narxni 38 mln ga tushiraman",[-6,9,0],"Chegirma","Biroz jonlandi, lekin savol narxda emas, muddatda edi."));
/* XIZMAT */
A("Kimyoviy tozalash","Mijozning 3 mln lik paltosida dog‘ ketmadi, ustiga yoqasi oqardi. U hali buni sezmagan, ertaga kelib oladi.",
 g("Bugun o‘zim qo‘ng‘iroq qilib aytaman va ikkita yechim taklif qilaman",[-4,4,15],"Xizmatni tiklash paradoksi","Oldindan aytilgan xato ishonchni kamaytirmadi, oshirdi. U hozir ham sizga keladi."),
 b("Indamayman, balki sezmas",[3,-5,-16],"Yashirish","Sezdi. Uyda, yorug‘da, mehmonlar oldida."),
 m("Kelganda aytaman va pulini qaytaraman",[-2,-1,4],"Kech tan olish","Halol, lekin u paltoni bugun kechqurun kiymoqchi edi."));
A("Uy tozalash xizmati","Mijozlar tozalovchini yoqtirib, keyin u bilan to‘g‘ridan-to‘g‘ri kelishib oladi. Oyiga 6 tasi shunday ketadi.",
 g("Kafolat, almashtirish va sug‘urtani faqat men orqali qilaman, xodimga sodiqlik ulushi",[4,8,10],"Vositachi qiymati","To‘g‘ridan kelishish arzon, lekin singan vaza uchun hech kim javob bermaydi."),
 b("Har safar boshqa tozalovchi yuboraman, bog‘lanib qolishmasin va raqam almashmasin",[2,-10,-10],"Mijozga qarshi chora","Har safar begona odam uyni qaytadan o‘rgandi."),
 m("Shartnomaga 5 mln jarima yozaman",[2,-3,-5],"Qo‘rqitish","Ikki xodim ketdi, isbotlashning esa iloji yo‘q."));
A("To‘y fotografi","Suratlarni 40 kunda topshirasiz. Kelin esa eng ko‘p 1-haftada ulashadi, 40 kundan keyin ishtiyoq so‘nadi.",
 g("Ertasi kuni ertalab 15 ta tayyor surat yuboraman, qolgani 40 kunda",[3,14,13],"Eng issiq payt","15 ta surat 300 mehmonga tarqaldi. Shu haftaning o‘zida 4 ta buyurtma."),
 b("Hammasini 10 kunda topshirishni va'da qilaman",[-3,10,-10],"Uddalab bo‘lmas va'da","Mavsumda 6 ta to‘y ketma-ket keldi va 10 kun 50 ga cho‘zildi."),
 m("Ulashganlarga keyingi suratga olishga chegirma beraman",[0,4,1],"Rag‘bat","40 kundan keyin chegirma ham ishtiyoqni qaytarmadi."));
A("Videograf","Narxingiz 5 mln. Mijoz “boshqasi 2 mln ga oladi” deb uning ishini ko‘rsatdi. Rostini aytsangiz, u ham yomon emas.",
 g("“U yaxshi. Farqim: ovoz, ikkinchi kamera va 3 yil saqlash” deb qaror qoldiraman",[4,6,12],"Raqibni hurmat qilish","Raqibni maqtagan odamning o‘zi haqidagi gapiga ham ishonishdi."),
 b("“2 mln ga sifat bo‘lmaydi” deyman va arzon videolardagi xatolarni ko‘rsataman",[-1,-7,-8],"Raqibni yomonlash","U ishni ko‘rib, yoqtirib kelgan edi. Didini yomonlagan bo‘ldingiz."),
 m("3,5 mln ga tushaman",[1,6,-5],"Narxni bukish","Ishni oldingiz, lekin 5 mln endi boshlang‘ich so‘z bo‘lib qoldi."));
A("To‘y tashkilotchisi","To‘yga 9 kun qolganda xonanda 40% qo‘shimcha so‘radi: “Boshqa joydan yaxshiroq taklif bor”. Mijoz hali bilmaydi.",
 g("Zaxiradagi xonanda bilan gaplashib olib, keyin shartnoma narxida qolishini so‘rayman",[4,4,10],"Muqobil bilan muzokara","Muqobil borligini sezgan xonanda eski narxga qaytdi."),
 b("Mijozga aytib, farqni to‘lashini so‘rayman: bu mening aybim emas-ku",[2,-6,-14],"Muammoni ag‘darish","U sizga aynan shunday bosh og‘rig‘idan qutulish uchun pul to‘lagan edi."),
 m("Farqni o‘zim to‘layman",[-7,2,7],"Zararni yutish","To‘y zo‘r o‘tdi, lekin boshqa xonandalar ham bu usulni eshitdi."));
A("Ko‘chish va yuk tashish","Narxni telefonda aytasiz, joyiga borganda 30% oshadi: “yuk ko‘p ekan”. Har uchinchi ish janjal bilan tugaydi.",
 g("Uy videosini oldindan so‘rab, yakuniy narx aytaman: ko‘p chiqsa, mening zararim",[4,12,14],"Aniqlik kafolati","Ba'zan 5% yutqazdingiz, lekin “narx oshmaydi” degan gap shaharda bittagina sizda."),
 b("Boshidan 30% yuqori aytaman",[3,-12,1],"Ehtiyot narx","Endi telefondayoq qimmat eshitilib, boshqasiga qo‘ng‘iroq qilishdi."),
 m("Shartnomaga “narx o‘zgarishi mumkin” deb yozaman",[2,-3,-6],"Mayda harf","Haqsiz emassiz, lekin janjal baribir eshik oldida bo‘ldi."));
A("Kiyim tikish atelyesi","Kelin ko‘ylagini tikish 25 kun, 4 mln. Xuddi shuni ijaraga berish esa bir kunga 1,2 mln. Mijozlar ikkalasini ham so‘rayapti.",
 g("Tikib beraman, keyin 1,5 mln ga qaytarib olib, ijaraga qo‘yaman",[8,10,7],"Aylanma model","Kelinga ko‘ylak 2,5 mln ga tushdi, sizda esa ijara javoni o‘z-o‘zidan yig‘ildi."),
 b("Tikishni to‘xtatib, 15 ta ko‘ylak olib, ijaraga o‘taman: tikishdan ko‘ra tezroq pul keltiradi",[-11,10,-3],"Birdan burilish","Pul ko‘ylaklarda muzladi, o‘lchamlarning yarmi esa hech kimga to‘g‘ri kelmadi."),
 m("Faqat tikaman, ijara boshqa ish",[2,-3,4],"Fokus","Sifat saqlandi, lekin so‘raganlarning yarmi eshikdan qaytdi."));
A("Telefon ta'miri","Mijoz kutib o‘tiradi, siz ichkarida ochasiz. U chiqqach, “qismini almashtirib qo‘ymadimi” deb o‘ylaydi. Sharhlarda ham shu gap bor.",
 g("Stolni oynali qilib, ishni ko‘z oldida bajaraman, eski qismini qo‘liga beraman",[3,12,15],"Ochiq jarayon","Shubha yo‘qoldi. Odamlar qiziqib qarab, navbatda ham zerikmadi."),
 b("“Biz asl qism ishlatamiz” deb katta yozaman va asl qism qutilarini vitrinaga teraman",[-1,1,-5],"Quruq da'vo","Hamma ustaxonada xuddi shu yozuv bor."),
 m("Kafolatni 1 oydan 6 oyga uzaytiraman",[-1,7,6],"Kafolat","Yaxshi signal, lekin ichkarida nima bo‘layotgani haqidagi savol qoldi."));
A("Buxgalteriya xizmati","Mijoz soliqni kamaytirish uchun “yumshoqroq” hisobot so‘rayapti. U oyiga 3 mln to‘laydi, bu daromadingizning 15% i.",
 g("Rad etib, qonuniy 2 ta imtiyozni hisoblab beraman",[4,5,14],"Halol muqobil","Qonuniy yo‘l so‘raganidan ko‘p tejadi. U yana ikki tadbirkorni olib keldi."),
 b("Bir marta qilaman, 15% ni yo‘qotib bo‘lmaydi, keyingi safar albatta rad etaman",[4,0,-18],"Bir marta degan tuzoq","Keyingi oy bu odatga aylandi, imzo esa sizniki."),
 m("Rad etaman va shartnomani bekor qilaman",[-3,-3,6],"Keskin rad","To‘g‘ri qildingiz, lekin unga qonuniy yo‘l borligini aytmadingiz."));
A("Yuridik maslahat","Birinchi maslahat 200 000. Odamlar savolini telefonda berib, bepul javob olib, yo‘qoladi. Kuniga shunday 15 ta qo‘ng‘iroq.",
 g("10 ta eng ko‘p savolga ochiq javob yozib, murakkabini pullik qilaman",[5,11,13],"Bepul va pullik chegarasi","Oddiy savollar sahifaga ketdi, qolgani esa haqiqiy ishlar edi."),
 b("Telefonda umuman gapirmayman, avval to‘lov",[3,-14,-8],"Devor","Notanish odam ovozini eshitmagan yuristga 200 000 yubormadi."),
 m("Hammaga 5 daqiqa bepul javob beraman",[-2,8,4],"Cheklangan bepul","Obro‘ yaxshi, lekin kuniga 75 daqiqangiz ketdi."));
/* TURIZM */
A("Turagentlik","Mijoz Antalya turini sizda 2 soat so‘rab, keyin internetdan 40 dollar arzon oldi. Bu oy shunday 9 kishi bo‘ldi.",
 g("Yozma reja va “samolyot kechiksa, mehmonxonani men hal qilaman” kafolatini beraman",[5,9,13],"Ko‘rinmas xizmatni ko‘rsatish","40 dollar qo‘rquvdan arzon chiqdi. Internet kechasi soat 3 da telefon ko‘tarmaydi."),
 b("Maslahat uchun 100 000 olaman, jiddiy mijozlar baribir to‘laydi",[1,-14,-5],"Eshikdagi to‘lov","9 kishi ketmadi, chunki endi umuman kelmadi."),
 m("Internet narxiga tenglashtiraman",[-5,9,1],"Narx tenglash","Sotildi, lekin 2 soatlik mehnat 6 dollar foyda berdi."));
A("Mehmonxona","Bron saytlari 18% oladi, mehmonlarning 75% i o‘sha yerdan. Saytlar sizga arzonroq narxni ochiq yozishni taqiqlaydi.",
 g("Kelgan mehmonga xona ichida keyingi safar uchun shaxsiy narx kartasini qoldiraman",[6,8,8],"Mijozni o‘z kanaliga o‘tkazish","Ochiq narx buzilmadi. Qaytgan mehmonlarning yarmi to‘g‘ridan yozdi."),
 b("Saytlardan chiqib, reklamaga pul tikaman, 18% ni tekinga berib bo‘lmaydi",[-9,-18,0],"Ko‘prikni yoqish","75% oqim bir kunda to‘xtadi, reklama esa beshdan birini qaytardi."),
 m("Narxni 18% oshirib qo‘yaman",[4,-11,-2],"Xarajatni o‘tkazish","Komissiya yopildi, lekin ro‘yxatda uchinchi sahifaga tushdingiz."));
A("Mehmon uyi","Chet ellik mehmon 9,2 ball qo‘ydi va yozdi: “Zo‘r, lekin issiq suv bir marta o‘chdi”. Yangi mehmonlar aynan shuni so‘rayapti.",
 g("Javobda nasos almashtirilganini surati bilan yozaman",[-1,11,12],"Kamchilikka ochiq javob","Kichik kamchilik va aniq javob qolgan maqtovlarni ham ishonarli qildi."),
 b("Saytdan sharhni o‘chirishni so‘rayman, bu bir martalik holat edi-ku",[0,-5,-9],"Tanqidni yashirish","Sayt rad etdi, mehmon esa qo‘shimcha yozdi."),
 m("Yangi mehmonlarga suv haqida so‘ralganda tushuntiraman",[0,1,2],"Yakka javob","So‘raganlar tinchlandi, so‘ramaganlar esa indamay boshqasini tanladi."));
A("Dam olish oromgohi","Yozda to‘la, sentabrdan bo‘sh. Korxonalar kuzda jamoaviy dam olish so‘raydi, lekin zal va proyektor yo‘q. Kerakli pul 14 mln.",
 g("Bitta korxona bilan avans evaziga kelishib, zalni o‘sha pulga qilaman",[6,10,8],"Mijoz puliga kengayish","Zal birinchi buyurtma bilan o‘zini qopladi. Xavf deyarli nol."),
 m("14 mln ni o‘zim tikaman, korxonalar baribir keladi",[-6,10,4],"Taxminga sarmoya","Keldi, lekin birinchi buyurtma noyabrda. Ikki oy pulsiz o‘tdi.",["p<35",[-11,4,-3],"bad","Kassada zaxira yo‘q edi: zal bitdi, ammo oshpazga to‘lanadigan pul qolmadi."]),
 b("Kuzda oilalarga 50% chegirma, bo‘sh xonalar to‘lsin",[-3,6,-4],"Yo‘q talabni arzonlashtirish","Maktab boshlangan edi: oila tekin bo‘lsa ham kela olmaydi."));
A("Bolalar o‘yin markazi","Ota-ona 2 soat zerikib o‘tiradi va “bo‘ldi, ketdik” deydi. Bola yana qolmoqchi. O‘rtacha chek 50 000.",
 g("Ota-onaga jim xona, kofe va zaryad joyi qilaman",[6,10,8],"Qaror qiluvchini ushlab turish","Bola emas, ota-ona zerikkan ekan. O‘rtacha vaqt 2 soatdan 3,2 soatga chiqdi."),
 b("Yangi attraksion olaman, bola zeriksa, umuman kelmaydi",[-10,9,4],"Noto‘g‘ri mijozga sarmoya","Bola yana ham ko‘proq qolishni xohladi, ota-ona esa baribir turib ketdi."),
 m("3-soatni yarim narxda qilaman",[1,5,0],"Vaqt chegirmasi","Ba'zilari qoldi, lekin zerikkan odamga arzonlik yordam bermadi."));
A("Kinoteatr","Chipta 40 000, yarmi kinokompaniyaga. Popkorn 25 000, tannarxi 3 000. Odamlar cho‘ntagida do‘kon pistasini olib kiradi.",
 g("Chipta va popkornni 58 000 lik bitta to‘plam qilib, birinchi qatorga qo‘yaman",[7,9,4],"To‘plam","Ichkarida emas, chipta olayotganda qaror qilishdi. O‘ntadan oltitasi to‘plam oldi."),
 b("Eshikda sumka tekshirib, pistani olib qo‘yaman",[2,-11,-14],"Nazorat","Popkorn savdosi biroz o‘sdi, tekshiruv videosi esa undan ko‘proq."),
 m("Popkornni 12 000 ga tushiraman",[0,7,5],"Narx tushirish","Ko‘p sotildi, lekin foyda deyarli o‘sha joyda qoldi."));
A("Kvest xonasi","Odam kvestni bir marta o‘ynaydi va qaytmaydi: javobni biladi. Yangi xona 30 mln. Shaharda yana 4 ta kvest bor.",
 g("O‘sha xonaga ikkinchi hikoya yozaman: jihozlar bir xil, jumboqlar boshqa",[6,13,7],"Bor narsani qayta ishlatish","3 mln ga yangi kvest oldingiz. Eski mijozlarning uchdan biri qaytdi."),
 m("30 mln lik yangi xona quraman",[-11,14,6],"Katta sarmoya","Chiroyli chiqdi, lekin uni ham bir marta o‘ynab ketishdi."),
 b("O‘ynaganlarga do‘stiga jumboqlarni aytmaslikni shart qilaman, shunda sir saqlanib, yangilar keladi",[0,-3,-3],"Noto‘g‘ri muammo","Muammo sir ochilishida emas, qaytib kelishga sabab yo‘qligida edi."));
A("Bouling va bilyard","Juma–shanba kechasi 3 soat navbat, ish kunlari yo‘lakning 80% i bo‘sh. Yangi 2 yo‘lak 120 mln turadi.",
 g("Ish kunlariga korxonalararo liga ochaman, 8 haftalik jadval bilan",[7,14,8],"Majburiyat yaratish","Jamoa bir marta yozildi va 8 hafta keldi. Bo‘sh seshanba eng shovqinli kun bo‘ldi."),
 b("2 yo‘lak qo‘shaman, navbat isbot-ku, juma kuni qancha pul ketib qolyapti",[-14,9,3],"Cho‘qqiga qarab qurish","Haftada 6 soat to‘ldi, qolgan 60 soat yanada bo‘shroq ko‘rindi."),
 m("Ish kunlari narxni yarmiga tushiraman",[1,8,-1],"Chegirma","Odam ko‘paydi, lekin ba'zi juma mijozlari ham arzon kunga ko‘chdi."));
A("Umra va haj xizmati","Raqib 200 dollar arzon va “haramga 5 daqiqa” deb yozgan. Aslida 35 daqiqa ekanini bilasiz. Mijozlar nega qimmatligingizni so‘rayapti.",
 g("O‘z mehmonxonamdan haramgacha yurib, to‘xtovsiz video olaman",[3,14,16],"Tekshirib bo‘ladigan dalil","Raqib haqida bir og‘iz ham gapirmadingiz. Undan ham shunday video so‘rashdi."),
 b("Men ham “5 daqiqa” deb yozaman, hamma shunday qiladi",[3,10,-20],"Muqaddas joyda yolg‘on","Keksa ziyoratchilar 35 daqiqa yurdi va buni hech qachon unutmadi."),
 m("Narxni 200 dollarga tushiraman",[-7,10,0],"Narx tenglash","Mijoz keldi, lekin guruh rahbari va shifokorga pul qolmadi."));
A("Ekskursiya xizmati","Ichan qal'a ekskursiyasi 2 soat, hamma gid bir xil gapiradi. Turist esa choychining hikoyasini 20 daqiqa tinglab, suratga oldi.",
 g("Yo‘nalishga 3 ta tirik odam qo‘shaman: naqqosh, nonvoy, choychi",[5,13,12],"Takrorlab bo‘lmaydigan tajriba","Sanalarni unutishdi, nonvoyni esa har bir sharhda yozishdi."),
 b("Ko‘proq tarixiy ma'lumot qo‘shib, 3 soat qilaman, turist pulining qiymatini sezsin",[0,-7,-4],"Ko‘p degani yaxshi emas","Ikkinchi soatdan keyin guruhning yarmi soyaga qochdi."),
 m("Eng yaxshi gidni yollayman",[-3,6,6],"Yulduzga tayanish","Sharhlar yaxshilandi, lekin mavsum o‘rtasida u o‘zi ish ochdi."));
})();
