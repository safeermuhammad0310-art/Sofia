/* YANGI VAZIYATLAR, 4-to'plam (tibbiyot, avto, qurilish, xizmatlar, turizm). Hammasi marketing haqida: reklama, voronka,
   pozitsiyalash, narx psixologiyasi, kontent, brend. 4 ta javobdan ekranga 3 tasi chiqadi (index.html dagi pickOpts). */
(function(){const V=window.VZ=window.VZ||{};const g=(t,f,k,w,a)=>[t,f,'good',k,w,a],m=(t,f,k,w,a)=>[t,f,'mid',k,w,a],b=(t,f,k,w,a)=>[t,f,'bad',k,w,a];
const A=(n,s,...o)=>(V[n]=V[n]||[]).push({s,rot:1,o:o.map(x=>x[5]?x:x.slice(0,5))});
/* ---------- TIBBIYOT ---------- */
A("Tish klinikasi","Ikki xil banner sinadingiz. “Tishingizni asrang” 40 ta, “Bitta tish yo‘qolsa, yonidagisi ham siljiydi” 130 ta qo‘ng‘iroq berdi. Ikkinchisidan 5 kishi qo‘rqib yozdi.",
 g("Ikkinchisini qoldirib, tagiga oson yechim yozaman: “15 daqiqalik ko‘rik bepul”",[3,16,8],"Yo‘qotish qo‘rquvi va chiqish yo‘li","Qo‘rquv odamni to‘xtatdi, oson qadam esa harakatlantirdi. Biri ikkinchisisiz ishlamas ekan."),
 b("Qo‘rquv ishlayapti: endi chirigan tishlar suratini katta qilib qo‘yaman",[-2,5,-13],"Qo‘rquvni oshirib yuborish","Odamlar bannerga qaramay qo‘ydi. Juda qo‘rqqan odam harakat qilmaydi, ko‘zini yumadi."),
 m("Birinchisini qoldiraman: xavfsiz va hech kimni xafa qilmaydi",[1,3,3],"Ehtiyotkor xabar","Hech kim xafa bo‘lmadi. Hech kim esda ham saqlamadi."),
 m("Ikkalasini ham birga ishlataman",[-1,8,1],"Aralash xabar","Yomon emas, lekin byudjetning yarmi kuchsiz bannerga ketaverdi."));
A("Xususiy poliklinika","Sahifangizda 14 ta yo‘nalish reklamasi aralash chiqadi. So‘rovda odamlar “ular nima bo‘yicha zo‘r?” degan savolga javob bera olmadi.",
 g("Uch oy faqat bitta yo‘nalishni gapiraman: “Shaharda bosh og‘rig‘ini shu yerda topishadi”",[3,13,12],"Bitta so‘zni egallash","Odamlar bosh og‘rig‘i bilan keldi va qolgan 13 yo‘nalishni ichkarida ko‘rdi."),
 b("Har yo‘nalishga alohida sahifa ochaman, 14 ta auditoriya, 14 ta kontent",[-7,4,-3],"Kuchni bo‘lib yuborish","14 ta sahifaning 11 tasi ikkinchi oyda jim qoldi."),
 m("Shiorni “Hamma kasallik uchun bitta manzil” qilaman, shunda 14 ta yo‘nalish ham bitta gapga sig‘adi va tushunarli bo‘ladi",[0,3,1],"Umumiy va'da","To‘g‘ri gap, lekin xuddi shuni yana uchta poliklinika ham yozgan."),
 m("Reklama byudjetini oshiraman: yo‘nalish ko‘p bo‘lsa, pul ham ko‘proq kerak, ko‘rgan odam o‘zi ajratib oladi",[-6,8,0],"Hajm","Ko‘proq odam ko‘rdi. Nima bo‘yicha zo‘r ekaningiz esa hali ham noma'lum."));
A("Laboratoriya","“Vitamin D tahlili 89 000” reklamasi yaxshi ketyapti. Marketolog narxni ko‘rsatmay, “Nega doim charchaysiz?” deb yozishni taklif qildi.",
 g("Ikkala reklamani 500 mingdan sinab, yozilganlar narxini solishtiraman",[3,12,5],"A/B sinov","Savolli reklama yangi odam, narxlisi tayyor mijoz olib keldi. Ikkalasi ham o‘z joyini topdi."),
 b("Darhol almashtiraman, savol doim narxdan kuchliroq, buni hamma kitobda yozishgan",[-3,6,-2],"Sinovsiz ishonch","Ko‘p bosishdi, lekin narxni ko‘rib, yarmi qaytdi. Taqqoslashga esa eski raqam qolmagan edi."),
 m("Ishlayotgan narsaga tegmayman",[2,-2,0],"Ishlaganini saqlash","Yana bir oy ishladi. Keyin tahlil kerakligini biladigan odamlar tugadi."),
 b("“Charchoq: 7 xil xavfli kasallik belgisi” deb yozaman",[2,10,-15],"Vahima marketingi","Yozilganlar ko‘paydi. Shifokorlar esa sahifangizni ommaviy tanqid qildi."));
A("Ko‘z klinikasi","“Ko‘zoynaksiz hayot” reklamasini 200 ming kishi ko‘rdi, 90 kishi yozildi. Yozilganlarning hammasi bitta savol beryapti: “Og‘riydimi?”",
 g("Operatsiyadan chiqqan mijozning birinchi 60 soniyasini kesmasdan video qilaman",[4,14,13],"Asosiy e'tirozga javob","U “bo‘ldimi?” deb so‘ragan. Shu bitta so‘z butun reklamadan ko‘p odamni olib keldi."),
 b("Savolga admin “yo‘q, og‘rimaydi” deb javob bersin, reklama esa o‘sha-o‘sha qolsin",[1,2,-8],"Quruq ishontirish","“Yo‘q” deyishingizni hamma kutgan edi. Shuning uchun ishonmadi."),
 m("Uskunaning germaniyalik ekanini yozaman, nemis texnikasiga hamma ishonadi, savollar kamayadi",[-1,4,4],"Xususiyat","Yaxshi, lekin savol uskuna haqida emas, og‘riq haqida edi."),
 m("Yozilganlarga 15% chegirma beraman, ikkilanib turganlarni aynan shu harakatga keltiradi",[-3,7,-1],"Chegirma","Pulga ikkilanganlar keldi, qo‘rqqanlar esa joyida qoldi."));
A("Bolalar shifokori","Sahifangizda 18 ming obunachi, hammasi foydali post saqlaydi, lekin qabulga oyiga 6 kishi yoziladi. Hech bir postda qabul haqida gap yo‘q.",
 g("Har uchinchi post oxiriga “qachon uyda, qachon menga” degan aniq chegara yozaman",[3,13,9],"Harakatga chaqiruv","Onalar maslahatni yaxshi ko‘rardi, lekin qachon kelish kerakligini hech kim aytmagan edi."),
 b("Endi maslahat bermayman: foydali gap bepul bo‘lsa, kim qabulga keladi",[0,-9,-9],"Ishonch manbasini yopish","Obunachilar boshqa shifokorni topdi. U hamon maslahat beradi."),
 m("Har kuni qabul reklamasini qo‘yaman, eslatilmagan xizmatni hech kim sotib olmaydi, uyalish shart emas",[2,3,-7],"Haddan ortiq sotish","Yozilish biroz oshdi, 2 ming kishi esa obunani uzdi."),
 m("Bio'ga telefon raqamimni yozaman, kerak bo‘lgan odam bosib qo‘ng‘iroq qiladi, postlar esa toza qoladi",[1,4,1],"Aloqa yo‘li","To‘g‘ri, lekin postni saqlagan odam bio'ga qaytib kirmaydi."));
A("Psixolog","Siz “psixolog, 9 yillik tajriba” deb yozgansiz. Shaharda xuddi shunday yozgan 60 ta psixolog bor. Eng ko‘p sizga ajrashgan otalar kelarkan.",
 g("“Ajrashgandan keyin ota bo‘lib qolish” deb yozaman va faqat shu haqda gapiraman",[3,11,14],"Tor pozitsiyalash","60 tadan bittasi emas, yagonasi bo‘ldingiz. Onalar ham sobiq erini yubora boshladi."),
 b("Ro‘yxatni kengaytiraman: xavotir, uyqu, oila, bolalar, biznes, hammasini yozaman",[0,-4,-7],"Hammaga hamma narsa","Hamma narsani davolaydigan odam hech narsani davolamaydigandek ko‘rindi."),
 m("Sertifikatlarim suratini joylayman, mijoz avval mutaxassis kimligini bilishi kerak, qolgani keyin",[0,2,4],"Rasmiy dalil","Yaxshi, lekin og‘rigan odam sertifikat emas, “bu men haqimda” degan gapni izlaydi."),
 m("Birinchi seansni yarim narx qilaman, birinchi qadam oson bo‘lsa, qolgan seanslarga o‘zi keladi",[-1,8,-3],"Kirish narxi","Kelishdi, ko‘pi esa arzon seans yig‘uvchilar ekan."));
A("Veterinar klinika","Bir it egasi operatsiyadan keyingi itining kulgili voronkasini storisga qo‘ydi: “Radio Toshkent”. 60 ming kishi ko‘rdi.",
 g("Voronkaga nomim va “Men hozir efirdaman” yozuvini bosib, hammaga beraman",[2,16,10],"Mijoz olib yuradigan reklama","Voronka baribir taqiladi va baribir suratga olinadi. Endi har surat sizniki."),
 b("Reklama agentligiga shunday viral video buyuraman, pul bo‘lsa, takrorlasa bo‘ladi",[-9,6,-1],"Viralni sotib olish","Chiroyli chiqdi. Hech kim ulashmadi, chunki u kulgili emas, qimmat edi."),
 m("Storisni o‘zimnikiga qayta joylayman",[0,5,2],"Qayta ulashish","Bir kunlik kulgi bo‘ldi."),
 m("Egasiga keyingi ko‘rikni bepul qilaman",[-1,3,5],"Rahmat aytish","U suyundi va yana bitta storis qildi. Ortidan boshqa hech kim qilmadi."));
A("Fizioterapiya markazi","Reklamangiz “Belingiz og‘riydimi?” deb boshlanadi. Shahardagi yetti raqibniki ham. Bosish narxi bir yilda 3 barobar oshdi.",
 g("Boshqa paytni egallayman: “Bolangizni ko‘tara olmay qoldingizmi?”",[3,13,10],"Vaziyatga kirish nuqtasi","Og‘riqni hamma aytardi, hayotdagi aniq lahzani esa hech kim. Bosish narxi yarmiga tushdi."),
 b("Bosish narxini oshirib, auksionda hammadan baland turaman, kim ko‘p bersa, o‘sha ko‘rinadi",[-10,9,0],"Auksion urushi","Yettita raqib ham shunday qildi. Faqat reklama platformasi yutdi."),
 m("Reklamani to‘xtatib, shifokorlar tavsiyasiga o‘taman, u yerdan kelgan bemor ishonchliroq",[1,-3,5],"Boshqa kanal","Arzon va sifatli mijoz keldi, lekin uch oydan keyin."),
 m("Matnni qoldirib, rangini qizil qilaman, ko‘zga tashlansa, bosish yana ko‘payadi",[0,2,0],"Shakl o‘zgarishi","Ikki kun bosishdi, keyin ko‘z yana o‘rgandi."));
A("Diagnostika markazi","Bemorlar sizni nomingiz bilan emas, “anavi ko‘k bino” deb ataydi. Nomingiz: “MedDiagnostikaServisPlus”.",
 g("Nomni qisqartirib, peshtoq va reklamani “Ko‘k bino” atrofida quraman",[-3,14,13],"Odamlar topgan nom","Taksi ham, shifokor ham shunday derdi. Siz nihoyat o‘z nomingizni eshitdingiz."),
 b("Nomni to‘liq eslatib turish uchun hamma joyga kattaroq yozaman",[-4,2,-1],"Eslab bo‘lmaydigan nom","Yozuv kattalashdi, eslab qolish esa qiyinligicha qoldi."),
 b("Binoni oq rangga bo‘yab, zamonaviy ko‘rinish beraman, yangi rang yangi nafas beradi",[-6,-8,-4],"Tayyor belgini yo‘q qilish","Bir hafta davomida odamlar “ko‘k bino ko‘chib ketibdi” deb qaytib ketdi."),
 m("MDSP degan qisqartma ishlataman, qisqa nom oson eslanadi, katta markazlar ham shunday qiladi",[-1,1,0],"Qisqartma","Qisqardi, lekin to‘rtta harfni ham hech kim eslamadi."));
A("Uyga hamshira chaqirish","Buyurtmani keksa ota-ona emas, chet eldagi farzandi beradi. Reklamangizda esa kulib turgan buvi va “Sog‘liq kafolati” yozuvi bor.",
 g("Reklamani farzandga qarataman: “Siz uzoqdasiz. Kechqurun sizga surat va bosim natijasi keladi”",[4,15,13],"Xaridor va foydalanuvchini ajratish","U ukol emas, xotirjamlik sotib olar ekan. Buyurtmalarning yarmi chet el raqamidan keldi."),
 b("Reklamani mahalladagi buvilarga varaqa qilib tarqataman, foydalanuvchi o‘shalar-ku",[-3,3,1],"Noto‘g‘ri manzil","Buvilar varaqani chiroyli taxlab, ustiga choynak qo‘ydi."),
 m("Hamshiralar diplomini reklamaga qo‘yaman, oila begonani emas, tasdiqlangan mutaxassisni kiritayotganini ko‘rsin",[0,5,6],"Mutaxassislik","Ishonch oshdi, lekin uzoqdagi odamning asosiy xavotiri qoldi."),
 m("Birinchi chaqiruvni 50% arzon qilaman: bir marta sinab ko‘rgan oila keyin doimiy bo‘lib qoladi, arzon boshlash muhim",[-3,8,-2],"Kirish chegirmasi","Ba'zilar keldi, ba'zilar “ota-onamga arzonini olmayman” dedi."));
/* ---------- AVTO ---------- */
A("Avtoservis","Google xaritada “avtoservis” deb qidirsa, 11-o‘rindasiz. Birinchi uchtasi qo‘ng‘iroqlarning 70% ini oladi. Sizda 23 ta sharh, surat esa yo‘q.",
 g("Har topshirilgan mashina kalitiga sharh QR'ini osaman va haftada 5 ta surat qo‘yaman",[2,15,10],"Mahalliy qidiruv","Uch oyda 3-o‘ringa chiqdingiz. Eng arzon reklama eng ko‘p unutilgani ekan."),
 b("Freelancerdan 200 ta sharh sotib olaman, raqiblarning ham shunday qilgani bilinib turibdi",[-3,9,-14],"Sotib olingan sharhlar","Google hammasini, haqiqiy 23 tasi bilan birga o‘chirdi."),
 m("Instagram reklamaga pul tikaman",[-5,8,1],"Boshqa kanal","Mashinasi buzilgan odam Instagramga emas, xaritaga qaraydi."),
 m("Xaritadagi reklamani sotib olaman",[-4,10,0],"Pullik o‘rin","Qo‘ng‘iroq keldi. To‘lashni to‘xtatganingizda, u ham to‘xtadi."));
A("Avtomoyka","10 ta yuvishga 1 ta bepul karta tarqatdingiz. Shtamplar yig‘ilmayapti: odamlar 2-shtampdan keyin kartani tashlab yuboryapti.",
 g("Karta 12 talik bo‘lsin, lekin 2 tasi oldindan bosilgan bo‘lsin",[2,12,8],"Maqsadga yaqinlik effekti","Kerakli yuvish soni o‘sha-o‘sha 10 ta. Lekin yo‘l boshlangandek ko‘rindi va odamlar tugatgisi keldi."),
 b("5 taga 1 ta bepul qilaman, saxiyroq bo‘lsa, albatta yig‘ishadi",[-5,8,1],"Qimmat rag‘bat","Doimiylar ham yarim foydaga yuva boshladi. Yangi doimiylar esa ko‘paymadi."),
 m("Kartani telefon ilovasiga o‘tkazaman, telefon doim yonida, karta yo‘qolmaydi",[-5,4,2],"Raqamlashtirish","Karta yo‘qolmaydi, lekin uni ochadigan sabab ham paydo bo‘lmadi."),
 m("Kartani bekor qilib, narxni 5% tushiraman, hammaga birdek va tushunarli bo‘ladi",[-3,3,-2],"Oddiylashtirish","5% ni hech kim sezmadi, sizdan boshqa."));
A("Avtosalon","Eng qimmat mashinani hech kim olmaydi, u zalning yarmini egallab turibdi. Sotuvchilar “olib tashlaylik” deyapti.",
 g("Kirishga yaqin qo‘yaman: qolgan hamma narx undan keyin ko‘rinsin",[5,9,6],"Langar effekti","780 mln dan keyin 310 mln arzon eshitildi. Qimmat mashina o‘zi sotilmay, boshqalarini sotdi."),
 b("Olib tashlab, o‘rniga uchta arzon model qo‘yaman, tanlov ko‘payadi",[1,5,-4],"Langarni yo‘qotish","Endi eng qimmati 310 mln bo‘lib qoldi va hammaga aynan u qimmat ko‘rindi."),
 m("Unga 15% chegirma e'lon qilaman",[-4,3,-3],"Chegirma","Sotilmadi, lekin mijozlar qolganiga ham 15% so‘ray boshladi."),
 m("Reelsda shu mashinani ko‘rsataman",[0,8,3],"Diqqat tortish","Ko‘rishlar zo‘r, lekin zalga kelganlar suratga tushib ketdi."));
A("Ehtiyot qismlar do‘koni","Kanalingizda 9 000 obunachi. Hamma postlar “Keldi! Matiz bamper, narxi…” kabi. Ko‘rish 400 taga tushdi.",
 g("Haftada bitta “Bu detal 200 ming, buzilsa 4 mln” degan qisqa tahlil qo‘shaman",[2,13,11],"Foyda beradigan kontent","E'lonni faqat keragi bor odam o‘qiydi, tahlilni esa mashinasi bor hamma."),
 b("Postlarni kuniga 5 tadan 15 taga ko‘paytiraman, ko‘proq chiqsa, ko‘proq ko‘rinadi",[0,-10,-7],"Shovqin","Kanal “ovozsiz” qilindi. 9 000 obunachi bor, tinglovchi esa yo‘q."),
 m("Kanalda konkurs o‘tkazaman, obunachilar yana faollashadi, ko‘rishlar ham ko‘tariladi",[-3,12,-2],"Konkurs","2 000 odam qo‘shildi. Sovrindan keyin 1 900 tasi ketdi."),
 m("Boshqa kanalda reklama olaman: yangi odam kirsa, ko‘rishlar ham, sotuv ham tiklanadi",[-4,8,0],"Oqim sotib olish","Yangilar kirdi, e'lonlar ro‘yxatini ko‘rdi va chiqdi."));
A("Shina markazi","Shinalar bir-biridan farq qilmaydi, hamma “sifatli” deydi. Sizda bittasi bor: ho‘l yo‘lda 6 metr oldin to‘xtaydi.",
 g("Do‘kon oldiga asfaltda 6 metrlik qizil chiziq tortib, oxiriga bola velosipedini qo‘yaman",[2,14,14],"Raqamni ko‘zga aylantirish","6 metr qog‘ozda hech narsa emas edi. Yerda esa hamma jim bo‘lib qoldi."),
 b("Bannerga “Tormoz yo‘li 14,8% qisqaroq” deb yozaman, aniq raqam ishonchli",[-1,3,2],"Quruq foiz","Raqam to‘g‘ri edi. Uni hech kim his qilmadi."),
 m("Sinov videosini ishlab chiqaruvchidan olaman va ekranda aylantiraman, nemis poligonidagi dalilga hamma ishonadi",[0,6,5],"Tayyor video","Yaxshi, lekin nemischa va boshqa shaharning yo‘lida."),
 m("Shu shinani 10% arzonlashtiraman, xavfsizlik hammaga yetadigan narxda bo‘lsin, sotuv ham tezroq yurib ketadi",[-3,7,-1],"Narx","Ustunligi bor narsani arzon narsaga aylantirdingiz."));
A("Avto tyuning","Raqib “Tyuning kimga nima uchun kerak” degan video bilan keldi. Sizdagi eng kuchli gap: mijozlar mashinasini do‘stlariga ko‘rsatgani haydaydi.",
 g("“Qo‘shningiz ikki marta qaraydi” deb yozaman, texnik ro‘yxatni pastga tushiraman",[3,14,7],"Yashirin istakni sotish","Hech kim obro‘ uchun olaman demaydi, lekin hamma shu jumlani bosdi."),
 b("Ot kuchi, moment va kompressor modelini birinchi qatorga yozaman",[-1,2,2],"Xususiyat ro‘yxati","Uch kishi tushundi, ulardan ikkitasi raqibning ustasi edi."),
 m("Avval va keyingi suratlarni joylayman",[0,8,4],"Oldin va keyin","Yaxshi ishlaydi. Faqat shahardagi hamma ustaxona ham shuni qiladi."),
 b("Raqib videosiga masxara javob olaman",[1,9,-10],"Raqibga reklama","Javobni ko‘rganlar raqib videosini izlab topdi."));
A("Avto ijara","Uch tarif bor: 300, 450 va 900 ming. Hamma 300 ni oladi. 450 lik mashinaning bo‘sh turishi sizga eng qimmat tushadi.",
 g("450 likni o‘rtaga qo‘yib, “Eng ko‘p tanlanadi” deb belgilayman va sug‘urtani qo‘shaman",[6,9,5],"Murosa effekti","Odam eng arzonidan uyaladi, eng qimmatidan qo‘rqadi. O‘rtadagisi o‘zini oqladi."),
 b("300 likni olib tashlayman, shunda boshqa iloji qolmaydi",[4,-15,-6],"Tanlovni majburlash","Ilojini topishdi: raqibda 300 lik bor edi."),
 m("450 likni 380 ga tushiraman",[0,8,0],"Narxni yaqinlashtirish","Ko‘chishdi, lekin har kuni 70 ming foyda bilan xayrlashdingiz."),
 m("900 likni olib tashlayman, uni hech kim olmaydi",[1,-3,0],"Eng qimmatini yo‘qotish","Endi 450 lik eng qimmati bo‘lib qoldi va undan ham qocha boshlashdi."));
A("Taksi xizmati","Ilovani 60 ming kishi yuklagan, birinchi safarni 14 ming kishi qilgan. Siz esa oyiga 25 mln ni yangi yuklashlarga sarflaysiz.",
 g("Pulni birinchi safarga ko‘chiraman: “Uyingizga qaytish bizdan”, faqat kechqurun",[2,18,8],"Voronkadagi teshik","46 ming odam allaqachon sizniki ekan. Ularga ilova emas, birinchi sabab kerak edi."),
 b("Yuklashni 100 mingga yetkazaman, keyin foiz o‘zi oshadi",[-10,10,0],"Chiroyli raqam","Yuklash 100 mingga yetdi. Safar esa 17 mingga."),
 m("Hammaga push yuboraman: “Bizni unutdingizmi?”, ular ilovani yuklagan-u, shunchaki unutgan bo‘lishi mumkin",[0,4,-5],"Umumiy eslatma","Ba'zilar esladi va ilovani o‘chirdi."),
 m("Ilova dizaynini yangilayman, birinchi ko‘rinish chiroyli bo‘lsa, odam safar ham qiladi",[-8,4,3],"Dizayn","Chiroyli bo‘ldi. Uni ochmagan 46 ming kishi buni bilmaydi."));
A("Detayling studiyasi","Narx 6 mln. Mijoz birinchi savolda narxni so‘raydi, eshitadi va yo‘qoladi. Telefon orqali sotuv 3%.",
 g("Narxdan oldin savol beraman: “Mashinani qachon sotmoqchisiz va necha pulga?”",[5,10,9],"Qiymatni avval ko‘rsatish","6 mln endi xarajat emas, sotuvda qaytadigan 15 mln ning kaliti bo‘lib eshitildi."),
 b("Narxni telefonda aytmaymiz, keling, ko‘ramiz deyman",[0,-9,-8],"Narxni yashirish","Kelishmadi. “Aytmayapti, demak juda qimmat” degan xulosa bepul chiqdi."),
 m("6 mln ni kuniga 5 500 so‘m deb aytaman",[2,6,0],"Narxni bo‘lib ko‘rsatish","Yengil eshitildi, lekin “necha yilga bo‘ldingiz?” degan savol ham tez keldi."),
 b("Birinchi bo‘lib 3 mln deyman, kelganda farqni tushuntiraman",[3,5,-15],"Qarmoq va almashtirish","Kelganlar farqni tushundi. Sizni ham."));
A("O‘quv mashinasi ijarasi","Reklamangiz 18–20 yoshlilarga chiqadi. Hisobotda esa eng ko‘p to‘laydigan guruh 34–45 yoshli ayollar: guvohnomasi bor, lekin haydashga qo‘rqadi.",
 g("Ularga alohida taklif: “Guvohnoma bor, jasorat bizdan”. Rul yonida ayol instruktor",[4,15,13],"Ma'lumotdan segment topish","Bu odamlar o‘zini yagona deb o‘ylardi. Sahifangizda esa bir-birini topdi."),
 b("Hisobotda xato bo‘lsa kerak, bizning mijoz baribir yoshlar, byudjetni oshiraman",[-6,4,0],"Taxminga yopishish","Yoshlar yana layk bosdi. To‘lovni esa yana o‘sha ayollar qildi."),
 m("Reklamani hamma yoshga ochaman, kim kelsa, o‘sha mijoz, algoritm o‘zi kerakligini topib beradi",[-2,6,0],"Kengaytirish","Biroz yaxshilandi, lekin umumiy matn hech kimga atalmagan edi."),
 m("Ayollarga 10% chegirma beraman, eng ko‘p to‘laydigan guruhni rag‘batlantirsak, yanada ko‘payadi",[-1,7,1],"Chegirma","Ular narxdan emas, chorrahadan qo‘rqardi."));
/* ---------- QURILISH ---------- */
A("Uy ta'miri brigadasi","Instagramda tayyor uylar surati bor, layk ko‘p, buyurtma yo‘q. Eng ko‘p savol yig‘gan post esa tasodifiy: usta qiyshiq devorni ko‘rsatib so‘kingan video.",
 g("“Boshqalardan qolgan xatolar” degan doimiy ruknni boshlayman",[2,16,11],"Ekspert ko‘zi","Odamlar uyidagi xuddi shu xatoni topib, sizga suratini yubora boshladi."),
 b("O‘sha videoni o‘chiraman: brend sahifasida so‘kinish bo‘lmaydi, jiddiy ko‘rinishimiz kerak",[0,-6,-3],"Sayqallangan sukunat","Sahifa yana chiroyli va jim bo‘ldi."),
 m("Suratlarni professional fotografga oldiraman",[-4,5,4],"Sifatli tasvir","Laykni ko‘paytirdi. Buyurtma esa savoldan keladi, laykdan emas."),
 m("So‘kingan ustani yana so‘kintirib, video qilaman",[1,9,-5],"Shaklni takrorlash","Birinchisi samimiy edi, ikkinchisi rol bo‘lib chiqdi."));
A("Oshxona mebeli","Mijozlarning o‘rtacha qaror muddati 47 kun. Reklamangiz esa odam birinchi kun olmasa, unga boshqa ko‘rinmaydi.",
 g("47 kunga bo‘lingan 5 ta xabar tuzaman: o‘lcham, material, xatolar, narx, navbat",[4,13,12],"Uzoq qarorni kuzatib borish","Raqiblar birinchi kuni qo‘ng‘iroq qilib yo‘qoldi. 47-kuni telefonda faqat siz bor edingiz."),
 b("Har kuni qo‘ng‘iroq qilib, qarorni tezlashtiraman",[1,-9,-12],"Bosim","47 kun uch kunga qisqardi: uchinchi kuni bloklashdi."),
 m("“Faqat bugun” chegirmasi beraman, 47 kun o‘ylab yuradigan odamga ozgina turtki kerak",[1,4,-7],"Soxta shoshilinch","Ertasiga ham “faqat bugun” turganini ko‘rishdi."),
 m("Birinchi kungi reklamani kuchaytiraman: birinchi kunda hal qilmagan odam baribir qaytmaydi, yangisi kerak",[-6,8,0],"Voronka boshiga pul","Ko‘proq odam keldi va ko‘proq odam 47 kunga yo‘qoldi."));
A("Plastik oyna","Hamma “issiq va sokin” deb yozadi. Siz shovqinli ko‘chada yashaydigan 400 ta xonadonni topdingiz.",
 g("Shu ko‘chaga desibel o‘lchagich bilan chiqib, natijani har podyezdga osaman",[3,15,12],"Muammoni o‘lchab berish","“Sizning yotoqxonangizda 61 dB” degan qog‘ozni hech kim yirtib tashlamadi."),
 b("Butun shaharga “eng sokin oyna” deb reklama beraman, auditoriya qancha katta bo‘lsa, shuncha yaxshi",[-9,8,-1],"Keng va yuzaki","Sokin ko‘chadagilar ham ko‘rdi. Ularga sokinlik kerak emas edi."),
 m("400 xonadonga 20% chegirmali varaqa tarqataman",[-4,9,0],"Mahalliy chegirma","Ishladi, lekin sotib olish sababini emas, faqat narxni aytdingiz."),
 m("O‘sha ko‘chada bitta uyga bepul o‘rnataman",[-5,7,8],"Namuna uy","Egasi maqtadi. Qo‘shnilar esa “bizga ham bepulmi?” deb so‘radi."));
A("Konditsioner o‘rnatish","Reklamani hamma iyunda boshlaydi, bosish 9 000 so‘m. Aprelda 1 400 so‘m, lekin hech kim konditsioner haqida o‘ylamaydi.",
 g("Aprelda “o‘tgan yozni eslaysizmi?” deb tozalashga yozaman, iyunda o‘shalarga sotaman",[4,16,8],"Arzon paytda auditoriya yig‘ish","Iyunda raqiblar 9 000 dan begona odamni sotib oldi, sizda esa 700 ta tanish bor edi."),
 b("Iyunda byudjetni ikki baravar qilaman, talab bor joyda bo‘lish kerak",[-11,14,0],"Eng qimmat paytda kurash","Mijoz keldi, lekin har birining foydasini reklama yeb qo‘ydi."),
 m("Aprelda konditsionerni 15% arzon sotaman, issiq boshlanguncha arzon olib qolish hammaga foydali-ku",[0,7,0],"Erta chegirma","Bir qismi oldi, ko‘pchilik esa hali issiqni eslamagan edi."),
 m("Yozda reklama bermay, tavsiyaga tayanaman, sovuq xona o‘zi reklama, mamnun mijoz qo‘shnisiga albatta aytadi",[2,-6,2],"Reklamasiz mavsum","Pul tejaldi, lekin yozning yarmida telefon jim turdi."));
A("Elektrik xizmati","Mijoz faqat svet o‘chganda qidiradi, bu esa 3 yilda bir marta. O‘sha payt sizning nomingizni eslashi kerak.",
 g("Shchitga avtomatlar nomi yozilgan foydali stiker yopishtiraman, pastida raqamim",[1,14,10],"Kerakli lahzada turish","Svet o‘chganda odam aynan shchit oldiga boradi. Reklamangiz o‘sha yerda kutib turardi."),
 b("Instagramda har kuni post chiqaraman: ko‘p ko‘rinsam, 3 yildan keyin ham eslashadi",[-3,3,0],"Noto‘g‘ri joyda ko‘rinish","Svet o‘chganda Wi-Fi ham o‘chdi."),
 m("Magnitli vizitka tarqataman",[-1,7,3],"Muzlatgich magniti","Yaxshi yo‘l. Faqat u yerda santexnik, pitsa va taksi ham turibdi."),
 m("Google reklamasida “elektrik” so‘zini olaman",[-5,10,1],"Qidiruv reklamasi","Mijoz keldi, lekin har biriga raqiblar bilan talashib to‘ladingiz."));
A("Santexnik xizmati","Sizda ikki xil sharh bor: “tez keldi” 80 ta, “oyoq kiyimini yechdi” 65 ta. “Yaxshi tuzatdi” esa atigi 12 ta.",
 g("Shiorni o‘zgartiraman: “40 daqiqada kelamiz, baxila bilan kiramiz”",[3,14,14],"Mijoz tilidagi va'da","Tuzatishni hamma va'da qiladi. Mijozlar farqni o‘zi yozib qo‘ygan ekan, siz ko‘chirib oldingiz."),
 b("Tuzatish sifatini maqtayman, odamlar eng muhimini ko‘rmayapti",[-2,3,1],"Mijozni to‘g‘rilash","“Sifatli ta'mir” yozuvi shahardagi 40 ta e'lon orasida erib ketdi."),
 m("Sharhlarni sahifamga joylayman",[0,7,6],"Ijtimoiy isbot","Yaxshi dalil, lekin undan bitta aniq va'da chiqmadi."),
 m("Baxila emas, ustalarga yangi forma olaman",[-4,4,6],"Tashqi ko‘rinish","Chiroyli, lekin sharhlarda forma haqida hech kim gapirmagan edi."));
A("Interyer dizayn studiyasi","“Bepul konsultatsiya” tugmasini oyiga 11 kishi bosadi. Sahifaga esa 6 000 kishi kiradi.",
 g("Tugmani “Xonam rejasini 3 ta savolda oling” deb o‘zgartirib, test qo‘yaman",[2,15,8],"Kichik va aniq qadam","“Konsultatsiya” suhbatdan qo‘rqitardi, test esa qiziqtirdi. 11 ta o‘rniga 190 ta bosildi."),
 b("Tugmani kattaroq, qizil va miltillaydigan qilaman, ko‘rmayapti shekilli",[0,3,-6],"Baland ovoz","Hamma ko‘rdi. Dizayn studiyasining didi haqida ham xulosa qildi."),
 m("Sahifaga ko‘proq reklama beraman, kirganlar ikki baravar oshsa, bosganlar ham oshadi",[-7,8,0],"Ko‘proq trafik","12 000 kishi kirdi, 22 tasi bosdi. Teshik o‘sha-o‘sha."),
 m("Telefon raqamini yuqoriga chiqaraman, qiziqqan odam uzoq o‘ylamay, darrov qo‘ng‘iroq qilib qo‘ya qolsin",[0,5,2],"Aloqani yaqinlashtirish","Biroz oshdi, lekin begona odamga qo‘ng‘iroq qilish tugmadan ham qo‘rqinchli."));
A("Ko‘chmas mulk agentligi","Bitta kvartira e'loniga ikki xil sarlavha qo‘ydingiz: “3 xonali, 78 kv.m, 4/9” va “Ertalab quyosh oshxonaga tushadi”.",
 g("Ikkinchisini sarlavha qilaman, raqamlarni esa birinchi qatorda qoldiraman",[4,13,9],"Avval tasavvur, keyin hisob","Filtr raqamni topdi, yurak esa oshxonani. Ko‘rishga kelganlar uch barobar oshdi."),
 b("Faqat quyosh haqida yozaman, raqamlar romantikani buzadi",[0,4,-7],"Ma'lumotni yashirish","Ko‘p qo‘ng‘iroq bo‘ldi. Hammasi bitta savol bilan: “necha kvadrat?”"),
 m("Raqamli sarlavhani qoldiraman, xaridor jiddiy odam, unga she'r emas, kvadrat kerak",[1,2,2],"Quruq ma'lumot","Topishdi, lekin yonidagi 40 ta “3 xonali”dan ajratishmadi."),
 b("“SHOSHILING! Oxirgi imkoniyat!!!” deb yozaman, shoshilinch gap har doim ko‘proq bosiladi",[1,5,-12],"Baqiriq reklama","Olti oydan beri turgan e'londagi “oxirgi imkoniyat” hammani kuldirdi."));
A("Qurilish kompaniyasi","Yangi uyga nom kerak. Jamoa “Elite Premium City Residence”ni yoqtirdi. Shaharda “Elite” so‘zli yana 9 ta uy bor.",
 g("Yerdagi 60 yillik yong‘oq daraxtini saqlab, uyni “Yong‘oqzor hovli” deyman",[2,14,14],"Nomning ildizi","To‘qqizta “Elite”ni adashtirishadi. Daraxti bor uyni esa hech kim adashtirmadi."),
 b("Elite Premium'ni olaman: qimmat nom qimmat narxni oqlaydi",[1,3,-8],"Eskirgan hashamat","Taksi haydovchisi xaridorni ikki marta boshqa “Elite”ga olib bordi."),
 m("Ko‘cha nomi bilan atayman",[0,3,3],"Oddiy nom","Topish oson. Aytib berish uchun esa hech narsa yo‘q."),
 m("Nom uchun obunachilar orasida konkurs o‘tkazaman",[-1,10,3],"Ommaviy konkurs","Faollik zo‘r bo‘ldi. G‘olib nom esa “Elite Plaza”."));
A("Quyosh panellari","Bitta ko‘chada 3 ta qo‘shni birin-ketin panel oldi. Boshqa ko‘chalarda bittadan ham yo‘q. Reklama esa butun viloyatga ketyapti.",
 g("Har ko‘chada birinchi oilaga yaxshi shart berib, tejagan hisobini darvozasiga osaman",[2,15,13],"Qo‘shni effekti","Birinchi panel reklama bilan sotiladi, qolganlarini tom sotadi."),
 b("Viloyat bo‘ylab televizor reklamasini olaman, tanilsak, hamma ko‘chaga yetamiz",[-13,9,2],"Keng reklama","Hamma ko‘rdi. Hech kim birinchi bo‘lgisi kelmadi."),
 m("O‘sha ko‘chaning qolganiga boraman, uchta uy bor joyda to‘rtinchisini ko‘ndirish eng oson ish-ku",[2,7,4],"Tayyor hudud","Yana ikki uy oldi va ko‘cha tugadi."),
 m("Uchta qo‘shnidan video sharh olaman, begona odam ham haqiqiy uyni va haqiqiy hisobni ko‘rib ishonadi",[0,8,7],"Sharh","Yaxshi video, lekin begona ko‘chadagi odam sizning qo‘shningiz emas."));
/* ---------- XIZMATLAR ---------- */
A("Kimyoviy tozalash","Mijozlar siz haqingizda yilda 2 marta eslaydi: bahorda va to‘y oldidan. Kiyim esa javonda 10 oy dog‘i bilan osilib turadi.",
 g("Yog‘och ilgich sovg‘a qilaman, ustida: “Bu paltoni oxirgi marta qachon tozalatgan edingiz?”",[1,12,9],"Uydagi eslatma","Ilgich javonni har ochganda ko‘rinadi. Eng uzoq yashaydigan reklama o‘sha ekan."),
 b("Har hafta SMS yuboraman, eslatib turish kerak, bir yilda ikki marta eslaydigan odamni tez-tez uyg‘otib turmasa bo‘lmaydi",[-2,1,-10],"Bezovta qilish","Uchinchi haftada raqamingiz “spam” nomi bilan saqlandi."),
 m("Bahorda katta aksiya qilaman, hamma paltosini aynan shu payt yechadi, navbat bo‘lsa ham xursandman",[-2,10,0],"Mavsumiy aksiya","Bahorda baribir kelishardi, endi 30% arzon kelishdi."),
 m("Palto uchun yillik obuna sotaman",[3,3,3],"Obuna","Ba'zilar oldi, ko‘pchilik “yiliga ikki marta uchun obuna?” deb kuldi."));
A("Uy tozalash xizmati","“Uyingizni tozalaymiz” reklamasi sust. So‘rovda ayollar aytdi: “Birovni chaqirsam, dangasa bekadek ko‘rinaman”.",
 g("Reklamani o‘zgartiraman: “Shanba kuni bolangiz bilan bo‘ling. Polni biz yuvamiz”",[3,16,12],"Aybdorlik hissini yechish","Toza pol emas, bo‘sh shanba sotildi. Buyurtmani endi yashirmay, ulashishdi."),
 b("“Hali ham o‘zingiz yuvyapsizmi?” deb yozaman, sergaklantiradi, o‘ylantiradigan savol esda qoladi",[-2,3,-13],"Mijozni ayblash","Yig‘ilgan aybdorlikka yana bittasini qo‘shdingiz."),
 m("Oldin va keyingi suratlarni ko‘rsataman, natijani ko‘rgan odam ikkilanmaydi, chaqirish uyat ham emas",[0,5,3],"Natija","Toza ko‘rindi, lekin to‘siq tozalikda emas edi."),
 m("Erkaklarga “ayolingizga sovg‘a qiling” deb reklama beraman",[2,8,2],"Boshqa xaridor","Sotildi. Ba'zi uylarda sovg‘a boshqacha tushunildi."));
A("To‘y fotografi","Narxingiz 7 mln, saytda ko‘rinib turibdi. Oyiga 90 kishi kirib, 4 kishi yozadi. Raqiblar narxni yashiradi va ularga 20 kishi yozadi.",
 g("Narxni qoldirib, tepasiga qo‘shaman: “Yiliga 25 ta to‘y olaman. Bo‘sh sanalar: 6 ta”",[5,9,12],"Rost kamyoblik","Kamroq yozishdi, lekin yozganlarning yarmi buyurtma berdi. Sanalar esa rostdan ham olti edi."),
 b("Narxni yashiraman: 20 ta so‘rov 4 tadan yaxshi-ku",[-1,8,-6],"Bo‘sh so‘rovlar","So‘rov 20 taga chiqdi. O‘n sakkiztasi 7 mln ni eshitib, yozishni to‘xtatdi."),
 m("Narxni “5 mln dan” deb yozaman, boshlang‘ich narx past ko‘rinsa, suhbat boshlanadi, qolganini tushuntiraman",[1,6,-4],"Pastki chegara","Hamma 5 mln ni o‘qidi, “dan”ni esa hech kim."),
 b("Doim “oxirgi 2 ta sana qoldi” deb yozib qo‘yaman, shoshilmagan mijoz boshqasiga ketib qoladi",[4,7,-14],"Soxta kamyoblik","Bir kelin uch oy kuzatdi. Doim ikkita qolgan ekan."));
A("Videograf","Bitta to‘y videosi TikTokda 5 mln ko‘rildi: qaynona yig‘lab, kelinga tuflisini berdi. Izohlarda 3 000 kishi “kim olgan?” deb so‘rayapti.",
 g("Izohga “2-qismi profilda” deb yozib, o‘sha tufli hikoyasini aytib beraman",[2,18,10],"Tugallanmagan hikoya","Odam yarim hikoya bilan uxlay olmaydi. Profilingizga 40 ming kishi kirdi."),
 b("Videoga katta logotip va telefon qo‘yib, qayta yuklayman, kim olgani ko‘rinib tursin",[0,-5,-6],"Hissiyot ustiga reklama","Yig‘lab turgan odamga vizitka uzatgandek bo‘ldi. 900 ta ko‘rish."),
 m("Izohlarga narxlarni yozib chiqaman, so‘rab turganlarga darrov javob bersam, sotuv ham boshlanadi",[2,7,-2],"To‘g‘ridan-to‘g‘ri sotish","Bir necha buyurtma keldi, suhbat esa tugadi."),
 m("Keyingi to‘ylarda ham qaynonani yig‘latishga harakat qilaman",[0,4,-9],"Hissiyotni sahnalash","Ikkinchi qaynona rol o‘ynadi. Tomoshabin buni to‘rt soniyada bildi."));
A("To‘y tashkilotchisi","Mijozlaringiz tavsiya qiladi, lekin noto‘g‘ri: “Bir qiz bor, to‘y qiladi, zo‘r”. Nomingizni hech kim ayta olmayapti.",
 g("Ularga aytadigan tayyor gap beraman: “To‘y kuni onang ham o‘tirgan to‘y”",[2,14,14],"Tarqaladigan jumla","Odam xizmatni emas, bitta gapni eslab qoladi. Endi hamma bir xil gapni aytyapti."),
 b("Tavsiya qilganga 5% ulush va'da qilaman, shunda nomimni yaxshilab o‘rganishadi",[-4,6,-6],"Do‘stlikka narx qo‘yish","Dugonasiga pul uchun aytgandek ko‘rinmaslik uchun aytmay qo‘yishdi."),
 m("Har mijozga 10 ta vizitka beraman, dugonasi so‘rasa, ismni yodlash shart emas, uzatib yuboradi",[-1,5,2],"Vizitka","Vizitka sumkada qoldi, suhbat esa oshxonada bo‘lar ekan."),
 m("Nomimni oltin harfli qutilarga bosaman, qimmat ko‘ringan buyum qo‘ldan qo‘lga o‘tadi, nom ham",[-4,4,4],"Brend buyum","Quti chiroyli, ichiga hozir tugma solib qo‘yishgan."));
A("Ko‘chish va yuk tashish","Odam hayotida 4 marta ko‘chadi. Doimiy mijoz bo‘lmaydi. Reklama narxi esa har yili oshyapti.",
 g("Ko‘chishni sizdan oldin biladiganlar bilan ishlayman: rieltorlar, zags, talabalar uyi",[3,15,8],"Talabdan bir qadam oldin","Kalit topshirilgan kuni rieltor sizning raqamingizni beradi. Google'gacha yetib bormaydi."),
 b("Doimiy mijoz kartasi chiqaraman: 5-ko‘chish bepul",[-2,1,-3],"Mahsulotga mos emas sodiqlik","Birinchi bepul ko‘chish taxminan 2071-yilda bo‘ladi."),
 m("Mashinalarimga katta reklama yozaman, shahar bo‘ylab yurgan mashinaning o‘zi har kuni ishlaydigan reklama",[-3,8,4],"Ko‘cha reklamasi","Ko‘rinyapti va arzon. Kerak bo‘lgan paytda eslashsa, zo‘r."),
 m("Qidiruv reklamasida qolaman, ko‘chadigan odam aynan o‘sha yerdan izlaydi, qimmat bo‘lsa ham ishlaydi",[-5,7,0],"Qimmat auksion","Mijoz bor, lekin har yili uni qimmatroqqa sotib olasiz."));
A("Kiyim tikish atelyesi","Tikuvchi har mijozning o‘lchamini daftarga yozadi. 6 yilda 1 100 kishining o‘lchami yig‘ilgan, daftar esa tortmada.",
 g("Mavsumda 1 100 kishiga yozaman: “O‘lchamingiz bizda. Mato tanlang, 5 kunda tayyor”",[5,16,10],"O‘z bazasini ishlatish","Eng qimmat reklama yig‘ib bergan narsani tortmadan topdingiz. 140 ta buyurtma."),
 b("Yangi mijozga reklama beraman, eskilari kerak bo‘lsa, o‘zi keladi",[-6,8,0],"Bazani unutish","Yangi odam qimmatga tushdi, o‘lchamini ham qaytadan olish kerak bo‘ldi."),
 b("Bazani mato do‘koniga sotaman: ma'lumot turib yotguncha foyda keltirsin, ular ham mijozga mato sotadi",[5,-4,-15],"Mijoz ma'lumotini sotish","1 100 kishi bir haftada bir xil SMS oldi va kimdan ketganini topdi."),
 m("Daftarni Excel'ga ko‘chiraman, tartibga kelsa, kerak bo‘lgan kuni tez topiladi, yo‘qolib ham qolmaydi",[-1,1,2],"Tartib","Endi u kompyuterda yotibdi. Tortmadagidek jim."));
A("Telefon ta'miri","Ekran almashtirish shaharda hamma joyda 350 000. Reklamangizda ham shu yozilgan, hech kim farq ko‘rmayapti.",
 g("“Ekraningiz 25 daqiqada. Kechiksak, bepul” deb yozib, soatni peshtaxtaga qo‘yaman",[3,14,13],"Aniq kafolat","Narx o‘sha, lekin endi solishtiradigan boshqa narsa bor. Bir oyda 2 marta kechikdingiz, xolos."),
 b("Narxni 340 000 qilaman, 10 ming ham farq",[-2,4,-1],"Mayda chegirma","Ertasiga qo‘shni 330 000 yozdi."),
 m("“Tez, sifatli, ishonchli” deb yozaman",[0,1,0],"Uch bo‘sh so‘z","Yonidagi ustaxonada ham aynan shu uch so‘z, faqat tartibi boshqa."),
 m("Ekran bilan himoya oynasini sovg‘a qilaman",[-1,8,5],"Sovg‘a","Yaxshi ishladi. Ikki haftadan keyin hamma shunday qildi."));
A("Buxgalteriya xizmati","“Buxgalteriya xizmatlari” reklamasini hech kim bosmaydi. Bitta mijoz “ular meni 38 mln jarimadan olib qoldi” deb aytib yuribdi.",
 g("Shu voqeani ruxsat bilan, sana va raqamlari bilan bitta sahifalik keys qilaman",[2,13,15],"Keys marketingi","Tadbirkor xizmatni emas, 38 mln ni o‘qidi va o‘z hisobini eslab qoldi."),
 b("“Bizsiz sizni ham jarima kutyapti!” deb hammaga yozaman",[0,5,-12],"Qo‘rqitib sotish","Ba'zilar soliqdan xat keldi deb o‘yladi. Rostini bilgach, jahli chiqdi."),
 m("Xizmatlar ro‘yxatini batafsil yozaman, nima uchun to‘layotganini mijoz aniq ko‘rib tursin",[0,1,2],"Ro‘yxat","24 ta band. Beshinchisigacha hech kim yetmadi."),
 m("Birinchi oyni bepul qilaman, foydasini o‘zi ko‘rgan tadbirkor ikkinchi oyda ketib qolmaydi",[-4,9,2],"Bepul sinov","Kelishdi, lekin eng chalkash hujjatli firmalar kelar ekan."));
A("Yuridik maslahat","Raqib yurist TikTokda “sudda yutishning 5 siri” bilan mashhur. Sizning mijozlaringiz esa sudga yetmasdan masalani hal qilganingizni maqtaydi.",
 g("Unga teskari turaman: “Eng yaxshi sud, bo‘lmagan sud”",[2,13,14],"Qarama-qarshi pozitsiya","U qancha baland gapirsa, sizning jumlangiz shuncha kuchli eshitildi."),
 b("Men ham “sudda yutish sirlari”ni boshlayman, formati ishlayapti-ku",[-1,5,-6],"Nusxa pozitsiya","Odamlar sizni “anavi yuristga o‘xshagani” deb eslab qoldi."),
 m("Uning xatolarini tahlil qilaman, xatosini ko‘rgan mijoz bizga ishonadi",[0,8,-4],"Raqib tanqidi","Ko‘rishdi va ikkalangizni ham janjalkash deb bilishdi."),
 m("Diplom va yutgan ishlarim sonini yozaman, raqam yolg‘on gapirmaydi",[0,3,4],"Statistika","Hurmatli ko‘rindi. Aynan sizni tanlash sababi esa chiqmadi."));
/* ---------- TURIZM ---------- */
A("Turagentlik","Antalya reklamasida hammada bir xil dengiz surati. Siz 3 ta surat sinadingiz: dengiz, mehmonxona va aeroportda uxlab qolgan bola. Bola 4 barobar ko‘p bosildi.",
 g("Shu yo‘lda davom etaman: “Safarning kataloglarda yo‘q lahzalari”",[3,16,10],"Naqshni buzish","Hamma dengiz ichida bitta uxlagan bola ko‘zni to‘xtatdi. To‘xtagan ko‘z esa o‘qiydi."),
 b("Dengizga qaytaman: bola surati dam olishga aloqasiz, bosganlar adashgan bo‘lsa kerak",[-4,3,0],"Ma'lumotga ishonmaslik","Suratingiz yana boshqa 30 ta agentlik ichida yo‘qoldi."),
 m("Uchala suratni aralash ishlataman, kimga qaysi biri yoqsa, o‘shani bosadi",[-1,7,2],"O‘rtacha yechim","Byudjetning uchdan ikkisi ishlamaydigan suratlarga ketdi."),
 m("Bolali suratni 3 oy o‘zgartirmay aylantiraman, ishlab turgan reklamaga tegilmaydi",[1,6,-2],"Reklama charchashi","Birinchi oy zo‘r edi. Uchinchi oyda hamma bolani tanib qoldi."));
A("Mehmonxona","Saytingizda “Bugun 14 kishi shu xonani ko‘ryapti” degan yozuv qo‘yish taklif qilindi. Rostini aytsa, 2 kishi ko‘ryapti.",
 g("Rost bor narsani yozaman: “Bu xonani bu oy 31 marta band qilishdi”",[4,11,12],"Halol ijtimoiy isbot","Raqam kichikroq, lekin tekshirsa bo‘ladigan edi. Bron ham oshdi, savol ham tug‘ilmadi."),
 b("14 kishi deb qo‘yaman, hamma katta saytlar shunday qiladi",[5,8,-15],"Uydirma ko‘rsatkich","Bir dasturchi mehmon sahifa kodini ochdi: raqam tasodifiy ekan. Suratini joyladi."),
 m("Hech narsa yozmayman, chalg‘itmasdan, qarorni mehmonning o‘ziga qoldiraman",[0,-2,3],"Sukut","Halol, lekin mehmon ikkilanib, boshqa sahifaga o‘tdi."),
 m("2 kishi ko‘ryapti deb rostini yozaman, kichik bo‘lsa ham haqiqiy raqam",[0,-4,5],"Zaif isbot","Halollik zo‘r, lekin “ikki kishi” xonani bo‘sh ko‘rsatdi."));
A("Mehmon uyi","Mehmonlar ketayotganda baho so‘raysiz. 9 ta yaxshi baho oldingiz. Lekin sharhlar bir xil: “Yaxshi joy, rahmat”. Ularni hech kim o‘qimaydi.",
 g("Boshqacha so‘rayman: “Do‘stingizga qaysi bitta lahzani aytib berasiz?”",[1,13,13],"To‘g‘ri savol, tirik sharh","“Bibi bizga tandirda non yopishni o‘rgatdi” degan sharh uchta bron olib keldi."),
 b("Sharh matnini o‘zim yozib berib, joylashini so‘rayman",[1,4,-12],"Yozib berilgan sharh","To‘rtta mehmon bir xil imlo xatosi bilan bir xil sharh yozdi."),
 m("Sharh uchun magnit sovg‘a qilaman, esdalik uchun ham, sharh uchun ham ikki tomonga foyda",[-1,8,2],"Rag‘bat","Sharhlar ko‘paydi: “Yaxshi joy, magnit uchun rahmat”."),
 m("Bahoning o‘zi yetadi, 9 ta yuqori baho borligi hammasini aytib turibdi",[0,0,1],"Raqamga tayanish","9,4 chiroyli. Yonidagi uyda ham 9,4."));
A("Dam olish oromgohi","Mehmonlar uch kun zo‘r dam oladi, oxirgi kuni esa yig‘ishtirish, hisob va navbat. Sharhlarda faqat oxirgi kun yoziladi.",
 g("Hisobni oldingi kechasi yopib, oxirgi soatni gulxan va yo‘lga issiq non bilan tugataman",[0,10,16],"Cho‘qqi va yakun qoidasi","Uch kun o‘zgarmadi. O‘zgargan bir soat esa hamma sharhlarni o‘zgartirdi."),
 b("O‘rtadagi kunlarga ko‘proq tadbir qo‘shaman, umumiy taassurot oshadi",[-6,3,1],"O‘rtani boyitish","O‘rtasi zo‘r bo‘ldi. Sharhlar yana chiqish navbati haqida."),
 m("Chiqishda ikkita qo‘shimcha kassir qo‘yaman, navbat bo‘lmasa, sharhlarda yozadigan narsa ham qolmaydi, hammasi joyiga tushadi",[-2,3,5],"Navbatni qisqartirish","Navbat yo‘qoldi. Oxirgi taassurot endi yomon emas, shunchaki yo‘q."),
 m("Sharhlarga birma-bir uzr yozaman, javob berilgan sharh yangi mehmonda yaxshi taassurot qoldiradi, bu ham reklama",[0,2,4],"Javob berish","Muloyim. Keyingi hafta yana yozasiz."));
A("Bolalar o‘yin markazi","Reklamada kulayotgan bolalar surati bor. Qaror qiluvchi onalar esa bir kunda 40 ta kulayotgan bolani ko‘radi va o‘tkazib yuboradi.",
 g("Suratga onani qo‘yaman: issiq kofe va yozuv “45 daqiqa hech kim “oyi” demaydi”",[4,17,9],"To‘lovchining istagi","Bola kelishni baribir xohlaydi. Reklama birinchi marta pulni to‘laydigan odamga gapirdi."),
 b("Bolalar suratini yanada yorqinroq, multfilm qahramonlari bilan qilaman",[-3,3,-6],"Begona qahramon","Ko‘zga tashlandi. Birinchi bo‘lib qahramon egasining yuristiga."),
 m("Narxni katta qilib yozaman: 50 000",[0,4,0],"Narx reklamasi","Bilib olishdi. Borish sababi esa yozilmagan edi."),
 m("Bolalarga maktab oldida shar tarqataman",[-2,9,-1],"Bolaga reklama","Bolalar so‘radi, onalar esa “yana nimadir sotishyapti” dedi."));
A("Kinoteatr","Popkorn: kichik 18 000, katta 34 000. Hamma kichigini oladi. O‘rtacha idishning tannarxi deyarli bir xil.",
 g("O‘rtachasini 31 000 dan qo‘yaman, shunda 34 000 lik katta idish tekindek tuyuladi",[7,5,2],"Aldamchi variant","O‘rtachasini deyarli hech kim olmadi. Uning vazifasi ham sotilish emas edi."),
 b("Kichigini olib tashlab, faqat kattasini sotaman",[4,-9,-9],"Tanlovni yopish","Odamlar cho‘ntagidan pista chiqardi."),
 m("Kattasini 26 000 ga tushiraman",[1,6,2],"Narxni tushirish","Kattasi sotildi, lekin har idishda 8 000 qoldirib ketdingiz."),
 m("Sotuvchi “kattasini olasizmi?” deb so‘rasin",[2,3,-2],"So‘rab sotish","Ishladi, lekin seans oldidan navbat ham uzaydi."));
A("Kvest xonasi","O‘yindan chiqqanlar bir-biriga hayajon bilan 10 daqiqa gapiradi, keyin tarqaladi. Shu 10 daqiqada hech kim telefon ushlamaydi.",
 g("Chiqishga xira yorug‘lik, dalillar taxtasi va “Kim sotqin edi?” yozuvli surat burchagi qo‘yaman",[-1,17,8],"Hayajon cho‘qqisida ulashish","Surat o‘z-o‘zidan savol tug‘dirdi: “Bu nima?” Javobi esa sizning manzilingiz."),
 b("Eshik oldida “storisga qo‘ysangiz, 20% chegirma” deb turaman",[-3,6,-4],"Hissiyotni savdoga aylantirish","Qo‘yishdi va bir soatda o‘chirishdi. Hayajon ham o‘sha yerda sovidi."),
 m("Jamoani o‘zim suratga olib, kechqurun yuboraman, chiroyli chiqqanini tanlab, bezatib beraman, ular mamnun holda uyida ulashadi",[0,8,6],"Kechikkan surat","Chiroyli, lekin kechqurun hayajon allaqachon tushgan edi."),
 m("Google sharh so‘rayman, xaritada yulduz ko‘paysa, begonalar ham bizni birinchi bo‘lib tanlaydi, bu muhimroq",[0,5,3],"Sharh yig‘ish","Yulduz qo‘yishdi. Do‘stlariga aytish esa boshqa narsa ekan."));
A("Bouling va bilyard","Seshanbani jonlantirish kerak. Marketolog “−50%” deydi. Siz esa o‘tgan yili chegirma kunlari kelganlar boshqa qaytmaganini bilasiz.",
 g("Seshanbani liga qilaman: 8 hafta, 12 jamoa, jadval devorda",[5,14,10],"Odat va majburiyat","Chegirmaga bir marta kelishadi. Jadvaldagi o‘rnini esa 8 hafta himoya qilishadi."),
 b("50% qilaman: bo‘sh yo‘lakdan ko‘ra yarim narx ham foyda",[1,11,-6],"Narx xotirasi","Seshanba to‘ldi, juma esa siyraklashdi. Odamlar shunchaki kunini o‘zgartirdi."),
 m("Seshanba dam olish kuni bo‘lsin",[2,-3,0],"Kunni yopish","Xarajat tejaldi, ijara esa seshanba kuni ham hisoblanadi."),
 m("Bitta mashhur blogerni seshanba kunlari taklif qilaman",[-6,10,2],"Bloger","U kelgan seshanba to‘la edi. U kelmagani esa odatdagidek."));
A("Umra va haj xizmati","Odamlar sizdan “qancha?” deb emas, “otam 74 yoshda, eplaydimi?” deb so‘raydi. Reklamada esa faqat narx va mehmonxona yulduzi yozilgan.",
 g("“Otangiz bilan umra” degan alohida guruh: aravacha, sekin yurish, har kecha oilaga qo‘ng‘iroq",[4,13,16],"Savoldan mahsulot yasash","Mijozlar mahsulotni o‘zi aytib turgan ekan. Raqiblar esa yulduz sanashda davom etdi."),
 b("Narxni yanada kattaroq yozaman, bozorda hamma narxga qaraydi",[-2,5,-5],"Noto‘g‘ri mezonda raqobat","Eng arzon izlaganlar yozdi. 74 yoshli ota haqida so‘raganlar esa jim qoldi."),
 m("Savollarga batafsil javob yozib, sahifaga qo‘yaman, xavotirli farzand javobni o‘qib tinchlanadi, keyin o‘zi qo‘ng‘iroq qiladi",[0,7,10],"Savol-javob","Ishonch oshdi, lekin yozilishga aynan shunday guruh yo‘q edi."),
 m("Guruhga shifokor qo‘shaman, yoshi katta ziyoratchilar yonida mutaxassis bo‘lsa, oila ham xotirjam yuboradi",[-5,6,11],"Xotirjamlik","Yaxshi qaror. Faqat reklamada bu yettinchi qatorda yozilgan edi."));
A("Ekskursiya xizmati","TripAdvisor'da siz bilan bir xil nomli 26 ta tur bor: “Khiva City Tour”. Sizniki 19-o‘rinda, reyting bir xil.",
 g("Nomni o‘zgartiraman: “Xiva quyosh chiqishida: 90 daqiqa, sayyohlarsiz”",[5,15,11],"Toifa yaratish","26 ta tur ichida 19-chi emas, bitta turli yangi toifada birinchi bo‘ldingiz."),
 b("Narxni 26 tasidan ham past qilaman, saralashda birinchi chiqaman",[-6,9,-5],"Eng arzoni","Birinchi chiqdingiz va eng talabchan, eng kam to‘laydigan sayyohlarni oldingiz."),
 m("Platformaga reklama uchun to‘layman, tepada turgan tur birinchi bo‘lib bosiladi, nom keyingi gap",[-6,9,0],"Pullik o‘rin","Yuqoriga chiqdingiz. Nomingiz esa hali ham yigirma oltitaniki."),
 m("Nomga “Best” so‘zini qo‘shaman, sayyoh ro‘yxatda eng yaxshisini qidiradi, o‘zi ajratib oladi",[0,2,-2],"Maqtov so‘zi","“Best Khiva City Tour” ham bor ekan. To‘rtta."));
})();
