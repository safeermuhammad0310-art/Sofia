/* RAQIB HUJUMLARI, 2-to'plam (uzoq o'ynaydiganlar uchun). H(raqib gapi, asorat, savol, vaziyat, ...javoblar). {r} raqib nomi.
   Raqib o'yinchi haqida gapirsa: u / uni / uning. Vaziyat har qanday biznesga mos bo'lsin. */
(function(){const O=(z,t,f,k,w,a)=>{const o=[t,f,z,k,w];if(a)o[5]=a;return o},g=(...x)=>O('good',...x),m=(...x)=>O('mid',...x),b=(...x)=>O('bad',...x);
const H=(y,iz,q,s,...o)=>window.HUJUM.push({y,iz,q,s,rot:1,o});
H("Arzonini topsangiz, farqini men to‘layman!","narx","Bu va’daga qanday javob berasiz?","{r} e’lon qildi: “Bizdan arzonini topsangiz, farqini ikki barobar qaytaramiz”. Odamlar endi uni eng arzon deb o‘ylayapti, aslida narxi siznikidan 8% baland.",
 g("Ikkala chekni yonma-yon qo‘yib, “farqini olib keling” deb yozaman",[2,11,7],"Va’dani ushlash","40 kishi sizning chekingiz bilan uning oldiga bordi. Uchinchi kuni va’da e’londan yo‘qoldi."),
 b("Men ham shunday va’da beraman, faqat uch barobar: arzon ekanimizni hamma ko‘rsin",[-8,5,-3],"Va’da poygasi","Birinchi haftada bittasi haqiqatan ham arzonini topib keldi. Keyin o‘n bittasi."),
 m("Narxlarimni yana 5% tushiraman, shunda gapi butunlay yolg‘on chiqadi",[-6,8,0],"Narx bilan javob","Gapi yolg‘on edi. Endi foydangiz ham yo‘q."),
 m("Sotuvchilarga so‘ragan odamga farqni tushuntirishni topshiraman",[0,3,3],"Og‘zaki tushuntirish","So‘raganlar tushundi. So‘ramaganlar esa unga ketdi."));
H("Eskisini olib keling, o‘rniga yangisini beraman.","reklama","Mijozlaringizni qanday ushlab qolasiz?","{r} yangi aksiya boshladi: “Undan norozimisiz? Chekini olib keling, birinchi xarid yarim narxda”. Uch kunda 60 ta mijozingiz chekini ko‘tarib bordi.",
 g("Ketganlardan nimasi yoqmaganini so‘rab, o‘shani tuzataman",[-1,9,11],"Ketish sababini topish","60 tadan 38 tasi bitta sababni yozdi. Tuzatdingiz va buni ularga aytdingiz: yarmi qaytdi."),
 b("Unga ham xuddi shunday qilaman: uning cheki bilan kelganga bizda ham birinchi xarid yarim narxda",[-7,8,-4],"Ko‘zgu aksiya","Ayyor odamlar ikki tomonga yurib, ikkalangizdan yarim narxda olishdi."),
 m("Doimiy mijozlarga kichik sovg‘a tarqataman, ketib qolmasin",[-4,6,5],"Sovg‘a bilan ushlash","Ketmoqchi bo‘lmaganlar ham sovg‘a oldi."),
 m("Chekka mijoz ismini yozmay qo‘yaman, u kimning cheki ekanini bilolmaydi",[0,1,-3],"Yashirish","U nomga emas, logotipga qaragan ekan."));
H("Mijozlaringiz meni o‘zi maqtaydi. Pul berdim-da!","mish","Bunga qanday javob berasiz?","{r} 30 ta oddiy odamga oyiga 300 ming to‘lab, tanishlariga uni tavsiya qildiryapti. Ulardan to‘rttasi sizning eski mijozingiz.",
 g("Haqiqiy mijozlarim ovozini yozib, tahrirsiz chiqaraman",[-1,10,10],"Haqiqiy og‘zaki reklama","Yodlangan gap bilan haqiqiysi yonma-yon tushdi. Farqini hamma eshitdi."),
 b("50 kishiga oyiga pul to‘layman: tavsiya eng kuchli reklama, u ham shundan foydalanyapti-ku",[-9,6,-7],"Sotib olingan tavsiya","Bir to‘yda ikkita “tasodifiy tavsiyachi” bir-birini tanib qoldi."),
 m("O‘sha to‘rt kishini chaqirib, ko‘proq pul taklif qilaman",[-5,3,-3],"Qayta sotib olish","Ular endi ikkalangizdan pul oladi."),
 m("“Pulli tavsiyaga ishonmang” deb post yozaman",[0,4,2],"Ogohlantirish","To‘g‘ri gap. Kimligi yozilmagani uchun ko‘pchilik o‘ziga olmadi."));
H("Men uzr so‘radim. Xalq esa yig‘ladi.","reklama","Shu paytda siz nima qilasiz?","{r} katta xato qildi va egasi videoda ochiq uzr so‘radi. Video 2 mln ko‘rildi, odamlar “mana haqiqiy tadbirkor” deb maqtayapti. Mijozlaringiz ham ulashyapti.",
 g("Uni hurmat qilib, o‘zimizda bu xato qanday oldi olinganini ko‘rsataman",[0,10,10],"To‘lqinga hurmat bilan chiqish","Uning videosi ostida eng ko‘p layk olgan izoh sizniki bo‘ldi."),
 b("Eski xatolarini ham yig‘ib chiqaraman: odamlar bitta videoga aldanmay, to‘liq haqiqatni bilsin",[-1,-7,-10],"Yiqilganni tepish","Odamlar unga achinib turgan edi. Endi sizdan jahli chiqdi."),
 m("Men ham biror xatoyimni topib, uzr videosi qilaman",[-1,3,-4],"Taqlid","Hamma “bu ham shuni qildi” dedi. Uzringiz esa zo‘raki chiqdi."),
 m("Bir hafta jim turaman, shovqin o‘zi o‘tib ketadi",[0,-4,1],"Kutish","O‘tib ketdi. U bilan birga bir qism mijoz ham."));
H("Buyurtmalaringiz ko‘paydimi? Hammasi meniki, ha-ha!","xodim","Soxta buyurtmalarni qanday to‘xtatasiz?","Kuniga 25 ta buyurtma tushyapti, telefonlari ishlamaydi, tayyorlangani esa qolib ketyapti. Izi {r}ga olib boradi. Haqiqiy mijozlar kutib qolyapti.",
 g("Faqat yangi raqamlardan kichik oldindan to‘lov so‘rayman",[2,3,7],"Himoyani tanlab qo‘yish","Soxtalari bir kunda to‘xtadi. Doimiylar bunday qoida borligini ham bilmadi."),
 b("Hamma buyurtmaga to‘liq oldindan to‘lov joriy qilaman: qoida hammaga bir xil bo‘lsa, adolatli",[1,-13,-6],"Hammani jazolash","Soxta buyurtma ham, haqiqiysi ham yo‘qoldi."),
 m("Har buyurtmaga xodim qo‘ng‘iroq qilib, tasdiqlab oladi",[-4,2,3],"Qo‘lda tekshirish","Ishladi. Bitta xodim esa kun bo‘yi faqat “alo” deydi."),
 m("Bir hafta onlayn buyurtmani o‘chirib turaman",[-3,-9,-1],"Yopib qo‘yish","Raqib aynan shuni kutgan edi."));
H("Bir yilga obuna bo‘lishdi. Endi ular qayga boradi?","reklama","Bunga qarshi nima qilasiz?","{r} yillik a’zolik chiqardi: oldindan to‘lagan odamga hamma narsa 20% arzon. 400 kishi to‘lab qo‘ydi va endi “pulim kuyadi” deb faqat unga boryapti.",
 g("Hali to‘lamaganlarga shartsiz bir oylik sinov beraman",[1,12,6],"Bandini emas, bo‘shini olish","400 kishi bilan olishmadingiz. Shaharda yana 9 ming kishi bor edi."),
 b("O‘sha 400 kishining a’zolik pulini qoplab beraman: ular tayyor va to‘laydigan mijozlar",[-13,9,1],"Qimmat o‘ljani quvish","34 kishi o‘tdi. Har biri o‘zini uch yilda oqlaydi."),
 m("Men ham yillik a’zolik chiqaraman, 25% arzon",[-3,7,-1],"Nusxa ko‘chirish","Odamlar bitta a’zolikni olib bo‘lgan edi. Ikkinchisiga puli yetmadi."),
 m("“Bizda hech qanday to‘lovsiz ham narx shu” deb e’lon qilaman",[0,6,4],"Erkinlikni sotish","Bog‘lanib qolishni yoqtirmaydiganlar sizga keldi, qolganlari chegirmani tanladi."));
H("Taksichilarning hammasi endi mening odamim.","reklama","Mijozlaringizni qanday olib kelasiz?","{r} har bir taksichiga odam olib kelgani uchun 15 ming beradi. Mijoz “{nom}ga” desa, haydovchi “u yopiq, yaxshisi bor” deb unga olib boryapti.",
 g("Mijozlarga manzil havolasini yuborib, burib ketishlaridan ogohlantiraman",[-1,9,9],"Mijozni ogohlantirish","Mijoz endi haydovchiga emas, telefonidagi xaritaga ishonadi."),
 b("Taksichilarga 25 mingdan beraman: ular kim ko‘p to‘lasa, o‘shanga ishlaydi, bu oddiy bozor qonuni",[-10,8,-3],"Vositachi auksioni","Bir hafta sizniki bo‘ldi. Keyin u 30 ming dedi."),
 m("Taksi kompaniyasiga rasmiy shikoyat yozaman",[0,2,3],"Rasmiy yo‘l","Uch haydovchi ogohlantirildi. Qolganlari ehtiyotkorroq bo‘ldi."),
 m("Eshik oldiga “Biz ochiqmiz!” degan katta yozuv osaman",[-1,3,1],"Yozuv","Yozuvni eshikkacha yetib kelganlar o‘qidi. Ular shundoq ham kelgan edi."));
H("Siz ham kattasiz, men ham. Kichiklarni birga yeymizmi?","mish","Taklifga nima deysiz?","{r} kelishuv taklif qildi: shaharni ikkiga bo‘lasiz, shimol unga, janub sizga. “Reklama puli ham tejaladi, bir-birimizga tegmaymiz”.",
 g("Rad etaman va butun shaharga gapirishda davom etaman",[-1,9,9],"Halol raqobat","Bunday kelishuv qonunga zid. U esa sizni ushlab turish uchun gaplashgan ekan, shu oyda uchta reklama tayyorlagan."),
 b("Rozi bo‘laman: reklama puli ikkalamizda ham tejaladi, tejalgan pulni sifatga sarflayman",[5,-9,-11],"Bozorni bo‘lib olish","Uch oydan keyin mijozlar kelishuvni bilib qoldi. Uch oy va bir kunda u janubga ham kirdi."),
 m("Vaqt yutish uchun “o‘ylab ko‘raman” deb cho‘zaman",[1,1,-2],"Cho‘zish","U ham vaqt yutayotgan ekan."),
 m("Faqat reklamada bir-birimizni yomonlamaslikka kelishaman",[1,2,3],"Odob kelishuvi","Bir oy tinch o‘tdi. Keyin u “yomonlamadim, solishtirdim” dedi."));
H("Kuponimni bankomat ichiga qo‘ydim. Topolmaysiz!","reklama","Unga qanday javob berasiz?","Shahardagi 40 ta bankomat cheki orqasida endi {r}ning kuponi bor: “Pul yechdingizmi? Endi uni bizda sarflang”. Odam puli qo‘lida turgan payt uni ko‘ryapti.",
 g("Mijozlarimga maosh kuni ertalab xabar yuboraman",[1,12,4],"To‘g‘ri lahza","U joyni topgan edi, siz vaqtni topdingiz."),
 b("Bankdan o‘sha chek orqasini qimmatroqqa sotib olaman: joy yaxshi ekanini u isbotlab berdi",[-12,7,1],"Joyni tortib olish","Bank xursand. Kelasi yil narxni yana oshiradi."),
 m("Bankomatlar yoniga odam qo‘yib, flayer tarqataman",[-3,6,-2],"Yonida turish","Pul yechayotgan odam yelkasida begona turishini yoqtirmas ekan."),
 m("“Uning kuponini olib keling, bizda ham o‘tadi” deb yozaman",[-3,9,2],"Kuponni qabul qilish","Kupon ishladi. Chegirmasi esa sizning cho‘ntagingizdan."));
H("Siz kichiksiz. Kichiklarni hech kim eslamaydi!","mish","Bu gapni qanday ishlatasiz?","{r} reklamasida ikki do‘konni yonma-yon ko‘rsatdi: o‘ziniki saroydek, sizniki gugurt qutisidek. Tagida: “Kattasini tanlang”.",
 g("“Shuning uchun egasi eshigini o‘zi ochadi” deb o‘sha suratni chiqaraman",[0,12,9],"Kamchilikni ustunlikka aylantirish","Gugurt qutisi shaharning eng iliq joyi bo‘lib qoldi."),
 b("Eng keng burchakdan olingan suratimiz bilan “biz ham kichik emasmiz” deb javob beraman",[-2,1,-7],"Uning maydonida o‘ynash","Odamlar kelib, suratdagi joyni topolmadi."),
 m("Suddan suratni olib tashlashni so‘rayman",[-3,0,1],"Sud","Olib tashladi. To‘rt oydan keyin."),
 m("Do‘kon tashqarisini kattalashtirib, qayta bezataman",[-8,5,4],"Fasad","Chiroyli bo‘ldi. Solishtiruv esa hali ham solishtiruv."));
H("Bugun yetkazaman. Siz esa ertaga, a?","reklama","Tezlik poygasiga kirasizmi?","{r} “buyurtma bering, 2 soatda javob” deb e’lon qildi. Sizda o‘rtacha 1 kun. Jamoa “bizga ham 2 soat kerak” deyapti, buning uchun esa 4 ta xodim qo‘shish lozim.",
 g("Mijozdan tezlikmi yoki aniq vaqtmi deb so‘rab, o‘shani va’da qilaman",[1,9,10],"To‘g‘ri va’dani tanlash","78% “aniq vaqt” dedi. U 2 soat deb 5 soatda qilyapti, siz ertaga 10:00 deb 9:55 da."),
 b("Biz ham 2 soat deb e’lon qilamiz: avval va’da beramiz, jamoa esa ishlab-ishlab moslashadi",[-6,7,-11],"Bajarilmaydigan va’da","Birinchi kun ulgurishdi. Ikkinchi kun 3 kishi bo‘shash arizasini yozdi."),
 m("“2 soat” xizmatini alohida qimmat narxda qo‘shaman",[2,5,3],"Tezlik narxi","Shoshganlar to‘ladi. Lekin ular kutilganidan kam ekan."),
 m("Uning 2 soatga ulgurmaganini yig‘ib, ko‘rsatib boraman",[0,3,-4],"Xato ovlash","Odamlar kuldi. Sizda necha soat ekanini ham so‘radi."));
H("Bolalar mening qahramonimni o‘z dadasidan ham yaxshi taniydi!","reklama","Bu qahramonga qarshi nima qilasiz?","{r} kulgili multfilm qahramoni yaratdi. Bolalar uni chizyapti, onalari esa “o‘sha yoqqa boraylik” degan gapni har kuni eshityapti. Bolalar sizning asosiy mijozingiz emas.",
 g("Onalarga gapiraman: “Bugun hech kim yig‘lamaydigan joy”",[0,11,8],"Qaror qiluvchini topish","Bola so‘raydi, ona qaror qiladi. Siz qaror qiladigan odam bilan gaplashdingiz."),
 b("Undan ham kulgili qahramon chizdiraman: bolalar yangisini yaxshi ko‘radi, eskisi tez zerikarli bo‘ladi",[-8,3,-3],"Qahramonlar jangi","Bolalar ikkalasini urishtirib o‘ynayapti. Sizniki doim yutqazadi."),
 m("Uning qahramoni tasviri bilan sovg‘a tarqataman, bolalar bizga ham kelsin",[-3,5,-8],"Begona qahramon","Uning yuristi ham keldi."),
 m("Bolalar uchun kichkina burchak qilib qo‘yaman",[-3,6,5],"Burchak","Kelganlar uzoqroq o‘tirdi. Kelmaganlar bunday burchak borligini bilmadi."));
H("Narxni o‘zingiz ayting. Men hammasiga roziman!","narx","Bunga qanday javob berasiz?","{r} bir haftaga “xohlaganingizcha to‘lang” aksiyasini boshladi. Gazetalar yozyapti, navbat ko‘chaga chiqib ketdi. Mijozlaringiz “siz ham shunaqa qiling” deyapti.",
 g("Aksiya tugagan kuni uning narxini biznikiga solishtirib ko‘rsataman",[2,11,5],"To‘g‘ri kunni kutish","Bir hafta 5 mingdan olgan odam dushanba kuni narxni ko‘rib, sizga burildi."),
 b("Men ham shunday qilaman, faqat ikki hafta: odamlar ko‘proq saxiy bo‘lganini eslab qoladi",[-14,10,-2],"Kattaroq tekin","Ikki hafta davomida shahar siz uchun emas, 1 000 so‘m uchun keldi."),
 m("Faqat doimiylarga bir kun “xohlaganingizcha to‘lang” deb yozaman",[-3,5,9],"Ishonch kuni","Ko‘pi odatdagidan ko‘p to‘ladi. Lekin yangi odam qo‘shilmadi."),
 m("“Bizda narx hammaga bir xil” deb yozib qo‘yaman",[0,2,4],"Prinsip","To‘g‘ri gap. Navbat esa baribir u tomonda edi."));
H("Siz haqingizda film oldim. Bosh rolda sizning xatolaringiz!","mish","Filmga qanday javob berasiz?","{r} sizning eski uchta xatoyingizdan 40 soniyalik kulgili rolik yasadi: aktyor sizga o‘xshatib kiyingan. 300 ming ko‘rish. Rostini aytganda, kulgili chiqqan.",
 g("O‘sha aktyorni topib, o‘zimizning reklamaga ham olaman",[-3,16,9],"Hazilni o‘ziniki qilish","Aktyor ikkinchi rolikda sizning do‘koningizga kirib, ishga joylashdi. 900 ming ko‘rish."),
 b("Rolikni o‘chirishini talab qilib, rasmiy xat yozaman: brend obro‘siga jim qarab bo‘lmaydi",[-2,-5,-9],"Ta’qiqlash","Xatingiz ham rolik bo‘ldi. Unda yana o‘sha aktyor o‘ynadi."),
 m("Uning xatolaridan ham rolik olaman",[-4,6,-3],"Qasos","Kulgili bo‘ldi, lekin odamlar birinchisini esladi."),
 m("“Bu eski xatolar, hammasi tuzatilgan” deb tushuntiraman",[0,1,3],"Tushuntirish","Haqiqat edi. Hazilga qarshi haqiqat esa zerikarli."));
H("Ta’minotchingizga aytdim: siz tez orada yopilasiz.","tovar","Ta’minotchiga nima deysiz?","Ta’minotchingiz birdan oldindan to‘lov so‘ray boshladi. Unga {r} “ular qarzga botgan” deb aytgan ekan. Aslida kassangiz joyida.",
 g("Oxirgi olti oylik to‘lovlarimni ochib ko‘rsataman",[3,1,9],"Ochiqlik bilan ishonch","U ikki yil ichida birinchi marta bunday ochiq mijozni ko‘rdi. Muddat 30 kundan 45 kunga chiqdi."),
 b("Bu safar oldindan to‘layman: pulimiz borligini amalda ko‘rsatsak, gap o‘z-o‘zidan yopiladi",[-9,0,-3],"Mish-mishni tasdiqlash","To‘ladingiz. Uning gapi rostga o‘xshab qoldi va yana ikkitasi ham shuni so‘radi."),
 m("Boshqa ta’minotchi topib, bunisidan voz kechaman",[-4,-3,1],"Almashtirish","Yangisi yaxshi. U ham birinchi oyda oldindan to‘lov so‘radi."),
 m("Unga jahl bilan qo‘ng‘iroq qilib, kim aytganini so‘rayman",[0,-1,-4],"Janjal","Kimligini bildingiz. Shart esa o‘zgarmadi."));
H("Men premiumman. Siz esa oddiysiz.","reklama","Yangi holatda qayerda turasiz?","{r} kutilmaganda narxini 40% oshirdi, qora qadoq va oq qo‘lqopli sotuvchilar qo‘ydi. Boy mijozlar unga o‘ta boshladi, qolganlar esa “qimmat bo‘lib ketdi” deb noliyapti.",
 g("“O‘sha sifat, qo‘lqopsiz narxda” deb qolganlarga gapiraman",[2,15,6],"Bo‘shagan joyni egallash","U tepaga ko‘tarildi va ostidagi zinani bo‘sh qoldirdi. Siz o‘sha zinaga chiqdingiz."),
 b("Men ham narxni ko‘tarib, qora qadoqqa o‘taman: bozor premiumga ketyapti, orqada qolmaslik kerak",[3,-14,-8],"Ko‘r-ko‘rona ergashish","Unda yangi qadoq bor edi, sizda esa faqat yangi narx."),
 m("Eng boy 50 mijozimga alohida xizmat yo‘lga qo‘yaman",[-3,4,7],"Boylarni ushlash","Ular qoldi. Noliyotganlar esa eshik oldidan o‘tib ketdi."),
 m("Narxni 10% tushirib, “eng arzoni” deb e’lon qilaman",[-5,10,-3],"Pastga tushish","Odam ko‘paydi. Lekin endi sizni “arzoni” deb chaqirishadi."));
H("Reklamangizni o‘qib chiqdim. Uchta xato topdim!","mish","Bu xatolarga qanday javob berasiz?","{r} sizning plakatingizdagi imlo xatosini qizil ruchka bilan belgilab, sahifasiga qo‘ydi: “Baho: 3”. Suratni 12 ming kishi ulashdi.",
 g("Xatoni tuzatib, “Qayta topshirdik, baho qo‘ying” deb osaman",[-1,14,9],"O‘zi ustidan kulish","Odamlar plakat tagiga o‘zi “5” deb yozib ketyapti."),
 b("Uning postlaridan ham xato topib, baho qo‘yib chiqaraman: o‘zi ham bexato emasligini ko‘rishsin",[0,3,-5],"Xato poygasi","Ikkita kattalar o‘rtasida maktab janjali. Hamma tomosha qildi, hech kim sotib olmadi."),
 m("Plakatni darrov yechib, jim turaman",[-1,-3,-2],"Yashirish","Plakat yo‘q, surat esa qoldi."),
 m("Topgan odamga sovg‘a: “Yana xato topsangiz, 50 ming”",[-3,8,4],"O‘yinga aylantirish","Odamlar plakatni sinchiklab o‘qidi. Yana ikkita xato topildi."));
H("Uning xaridorlarini sanab turibman. Bugun 14 ta!","mish","Bu sanoqqa qanday javob berasiz?","{r} ro‘parangizga ekran qo‘yib, sizga va unga bugun nechta odam kirganini ko‘rsatyapti: “Unga 14, bizga 63”. Raqam rostga o‘xshaydi, faqat u eshikdan qarab o‘tganlarni ham sanayapti.",
 g("“14 tadan 11 tasi ikkinchi marta keldi” deb yozaman",[1,10,11],"O‘z o‘lchovini qo‘yish","Endi hamma undan “sizda nechtasi qaytib keldi?” deb so‘rayapti."),
 b("Tanishlarimni chaqirib, kirib-chiqib turishini so‘rayman: gavjum joyga boshqalar ham kiradi",[-2,2,-12],"Soxta oqim","Amakingiz bir soatda to‘qqiz marta kirdi. Ekran buni ham ko‘rsatdi."),
 m("Ekranni olib tashlashni so‘rab, hokimiyatga yozaman",[-1,1,0],"Shikoyat","Ruxsati bor ekan. Yana bir oy turdi."),
 m("Kirgan har bir odamga choy beraman, sanoq ko‘paysin",[-3,7,3],"Sanoqni ko‘tarish","Sanoq 40 ga chiqdi. Choy ichganlarning ko‘pi yana ko‘chaga qaytdi."));
H("Yangi mijozni men yig‘aman, eskisi sizda qolsin!","reklama","Reklamani kimga qaratasiz?","{r} butun byudjetini yangi ochilgan 3 000 xonadonli turarjoyga tikdi: har eshikka sovg‘a quti. U yerdagilar hali hech kimga o‘rganmagan.",
 g("Yangi kelganlarga atrofdagi usta, shifokor va do‘konlar ro‘yxatini tarqataman",[-1,14,9],"Foyda bilan kirish","Quti bir kunda ochildi. Ro‘yxat esa muzlatgich eshigida bir yil turdi."),
 b("Har eshikka undan kattaroq quti qo‘yaman: birinchi taassurotda kim saxiyroq bo‘lsa, o‘sha yutadi",[-12,8,0],"Quti poygasi","Odamlar qutilar uchun rahmat aytib, ikkalangizning nomingizni ham unutdi."),
 m("Eski mijozlarimga e’tibor beraman, yangilarni keyin olaman",[1,-4,6],"Bazani saqlash","Eskilar xursand. Yangi 3 000 xonadon esa unga o‘rgandi."),
 m("Turarjoy darvozasiga banner osaman",[-3,6,1],"Banner","Ko‘rishdi. Qo‘lida esa hali ham uning qutisi edi."));
H("Bozorda hamma narsa sotiladi. Hatto sizning do‘stingiz ham.","xodim","Bu xiyonatga qanday javob berasiz?","Yaqin sherigingiz {r}ga yillik reklama rejangizni sotibdi. Reja ikki haftadan keyin boshlanishi kerak, hamma to‘lovlar qilingan.",
 g("Rejaning birinchi reklamasini bugunoq chiqaraman",[1,13,6],"Tezlik bilan yutish","U ikki haftaga tayyorgarlik ko‘rgan edi. Siz esa shu kechqurun chiqdingiz."),
 b("Hammasini bekor qilib, noldan yangi reja tuzaman: raqib biladigan reja endi reja emas",[-10,-5,0],"Yaxshi rejani tashlash","Yangi reja olti haftada tayyor bo‘ldi. Eskisini esa u ishlatib yubordi."),
 m("Sherigim xiyonatini hammaga ochiq yozaman",[0,-2,-5],"Ochiq janjal","Odamlar achindi. Lekin sizga ish ishonib topshirishdan ham cho‘chidi."),
 m("Rejani qoldirib, faqat sanalarini suraman",[-1,5,3],"Yarim o‘zgartirish","U sanani ham bir haftada bilib oldi."));
H("Bepul dars beraman. Mijoz esa dars oxirida meniki!","reklama","Bunga qarshi nima qilasiz?","{r} har shanba bepul dars o‘tyapti: “Qanday qilib to‘g‘ri tanlash kerak?”. 80 kishi keladi, oxirida esa hammasi o‘sha yerdan xarid qiladi. Dars rostdan foydali.",
 g("“Ko‘pchilik qiladigan 5 ta qimmat xato” ro‘yxatini tarqataman",[0,12,10],"Tor mavzuda ustoz bo‘lish","Uning darsiga borganlar ham sizning ro‘yxatingizni olib yuribdi."),
 b("Darsiga bilimdon odam yuborib, qiyin savollar berdiraman: xato gapirsa, hamma o‘zi ko‘radi",[0,-2,-10],"Darsni buzish","O‘qituvchi hammasiga javob berdi. Savol beruvchi esa sizning kiyimingizda edi."),
 m("Men ham shanba kuni o‘sha soatda dars qilaman",[-3,4,2],"Bir vaqtda","80 kishi 50 va 30 ga bo‘lindi. 30 sizda edi."),
 m("“Dars kerak emas, hammasini o‘zimiz tanlab beramiz” deb yozaman",[1,6,3],"Mashaqqatni olish","O‘rganishga erinadiganlar keldi, sinchkovlar esa darsda qoldi."));
H("Sizning nomingiz bilan sahifa ochdim. Chiroyli chiqdi!","mish","Soxta sahifaga qanday javob berasiz?","Telegramda sizning nomingizga bitta harf qo‘shilgan kanal bor: 4 000 obunachi. U yerda “{nom} narxi 30% oshdi” deb yozilgan. Ortida {r} turibdi.",
 g("Chek va qadoqdagi QR kodni faqat rasmiy kanalga ulayman",[-1,7,11],"Yagona rasmiy manzil","Bitta harfni endi hech kim adashtirmaydi: hamma chekdagi koddan kiradi."),
 b("O‘sha kanalga kirib, har post tagida “bu yolg‘on, haqiqiysi boshqa” deb yozib chiqaman",[0,-3,-5],"Begona uyda bahs","Izohingiz o‘chirildi. Odamlar sizni o‘sha kanal egasi deb o‘ylab, so‘kdi."),
 m("Narxni rostdan oshirmaganimni sotuvchilar aytib turadi",[0,2,3],"Og‘zaki rad","Kelganlar bildi. Kelmaganlar esa kanalni o‘qib, kelmadi."),
 m("Telegramga shikoyat yuborib, natijani kutaman",[0,1,2],"Shikoyat","Yopildi. Ertasiga ikki harf qo‘shilgani ochildi."));
H("Butun shaharga kechki ovqat bilan birga kiraman!","efir","Bu serialga qanday javob berasiz?","{r} mashhur kechki serialga homiy bo‘ldi: bosh qahramon har seriyada uning do‘konida gaplashadi. Shaharning yarmi ko‘ryapti.",
 g("Serial tugashi bilan “Qahramon qaytib bordi. Siz-chi?” reklamasini chiqaraman",[-2,13,6],"Birovning to‘lqinida","U qiziqtirish uchun 100 mln to‘ladi. Siz oxirgi 10 soniya uchun 2 mln."),
 b("Boshqa serialga homiy bo‘laman: televizor ishlayotgani ko‘rinib turibdi, faqat bo‘sh joy topish kerak",[-13,4,1],"O‘rniga boshqasi","Serial soat 14:00 da chiqar ekan. Uni bir buvi va televizor ko‘rdi."),
 m("Serialdagi do‘kon haqida hazil videolar chiqaraman",[-1,9,1],"Hazil","Kulgili chiqdi. Lekin har hazil uning nomini yana bir marta aytdi."),
 m("Televizorni qo‘yib, internetda reklamani ikki barobar oshiraman",[-6,8,1],"Kanalni almashtirish","Internetda yutdingiz. Kechki ovqat paytida esa hamma o‘sha do‘kon haqida gaplashdi."));
H("Qarzga beraman, foizsiz. Hammasi mening daftarimda!","narx","Mijozlaringizga nima taklif qilasiz?","{r} 12 oyga foizsiz bo‘lib to‘lash yo‘lga qo‘ydi. Narxi siznikidan 15% baland, lekin “oyiga 90 ming” degan yozuv odamni o‘ziga tortyapti.",
 g("Ikkala variantning jami summasini bitta jadvalda ko‘rsataman",[1,11,9],"Umumiy narxni ochish","“Oyiga 90” chiroyli edi. Tagidagi jami raqam esa sizni ko‘rsatdi."),
 b("24 oyga foizsiz beraman: oylik to‘lov unikidan ham kichik chiqadi, odam esa oylik raqamga qaraydi",[-12,10,-3],"Kassani bo‘shatish","Odam ko‘p, daftar to‘la, kassa bo‘sh. Ta’minotchi esa daftarni qabul qilmaydi."),
 m("Naqd to‘laganga 7% chegirma qilaman",[-1,6,2],"Naqd uchun chegirma","Puli borlar xursand. Puli yo‘qlar esa daftarga yozildi."),
 m("“Qarz yaxshi emas” degan mavzuda post yozaman",[0,-2,0],"Nasihat","To‘g‘ri yozdingiz. Mijozga nasihat emas, yechim kerak edi."));
H("Eng yaxshi mijozlaringizga mehmondorchilik qildim.","mish","Yirik mijozlarni qanday saqlaysiz?","{r} sizning eng katta 20 mijozingizni yopiq kechki ovqatga chaqirdi: jonli musiqa, sovg‘alar, “oila a’zomizdek bo‘ling” degan gap. 13 tasi boribdi.",
 g("Har biriga o‘zim qo‘ng‘iroq qilib, keyingi rejani gaplashaman",[1,7,12],"Shaxsiy munosabat","Kechki ovqat bir kecha. Siz esa ularning ishini nomma-nom eslab turardingiz."),
 b("Undan ham dabdabali ziyofat qilaman, mashhur xonanda bilan: yirik mijozga e’tibor kattaroq bo‘lishi kerak",[-14,4,2],"Ziyofat poygasi","Mehmonlar ikki ziyofatni solishtirdi. Ishingiz haqida esa hech kim gaplashmadi."),
 m("Borgan 13 kishidan xafa bo‘lganimni bildiraman",[0,-6,-8],"Gina","Ular ovqatga borgan edi. Siz esa ularni raqibga itardingiz."),
 m("20 tasiga qimmat sovg‘a yuboraman",[-6,3,5],"Sovg‘a","Rahmat aytishdi. Kechki ovqatda aytilgan taklif esa stolda qoldi."));
H("Robotim uch soniyada javob beradi. Siz-chi, uxlayapsizmi?","reklama","Javob tezligini qanday yutasiz?","{r} sun’iy intellektli yordamchi qo‘ydi: kechasi 3 da ham darrov javob beradi. Sizga yozganlar o‘rtacha 50 daqiqa kutadi. Uning roboti esa murakkab savolda adashyapti.",
 g("Oddiy savolga avtomatik javob, murakkabiga ismli odam qo‘yaman",[-2,11,11],"Tezlik va odam birga","Uch soniyada javob, o‘n daqiqada odam. Robot faqat birinchisini bilardi."),
 b("“Bizda faqat tirik odam javob beradi” deb reklama qilaman: odamlar robotdan charchagan, kutishga rozi",[0,-5,1],"Kamchilikni maqtash","Chiroyli gap. Uni 50 daqiqadan keyin o‘qishdi."),
 m("Men ham xuddi shunday robot sotib olaman",[-5,7,-3],"Nusxa robot","Ikki robot ham bir xil adashadi. Endi farqingiz yo‘q."),
 m("Uch kishini tungi smenaga olaman",[-8,8,5],"Odam bilan yopish","Javob tezlashdi. Kechasi uch soatda esa to‘rtta savol keldi."));
H("Hammasini bitta narxga! Tanlab o‘tirmang.","narx","Bunga qanday javob berasiz?","{r} hamma narsani bitta narxga aylantirdi: “Nimani olsangiz ham 99 ming”. Odamlar o‘ylamay olyapti. Sizda esa 60 xil narx bor.",
 g("Eng ko‘p so‘raladigan uchta to‘plamni tayyorlab qo‘yaman",[3,12,5],"Tanlovni yengillashtirish","Mijoz 60 narxni emas, uchta javobni ko‘rdi. O‘rtachasini ko‘p tanladi."),
 b("Hammasini 95 ming qilaman: undan ham arzon, ham xuddi shunday oson bo‘ladi",[-9,9,-4],"Bitta narx tuzog‘i","Hamma eng qimmatini 95 mingga olib ketdi. Arzonlari esa javonda qoldi."),
 m("60 ta narxni tushuntiradigan qo‘llanma chiqaraman",[-1,1,2],"Tushuntirish","Uni o‘qigan odam hammasini tushundi. O‘qigan odam esa bitta edi."),
 m("Narx yorliqlarini rangga ajrataman: arzon, o‘rta, qimmat",[-1,6,3],"Ranglar","Yordam berdi. Lekin tanlash baribir mijozga qoldi."));
H("Sizning eng zo‘r g‘oyangizni chet elda sotdim!","reklama","G‘oyangizni qanday himoya qilasiz?","{r} sizning mashhur mahsulotingizni qo‘shni davlat ko‘rgazmasida o‘ziniki deb taqdim etdi. U yerdagi xaridorlar endi uni “asl egasi” deb biladi.",
 g("Birinchi kunlardagi surat va cheklar tarixini nashrga beraman",[-2,12,11],"Asl ekanini isbotlash","U mahsulotni ko‘rsatdi, siz esa tug‘ilgan kunini. Nashr ikkinchisini yozdi."),
 b("O‘sha davlatga hoziroq katta reklama bilan kiraman: bozor band bo‘lguncha ulgurish kerak",[-14,5,0],"Tayyorgarliksiz chiqish","Reklama ishladi. Yetkazish, hujjat va til esa yo‘q edi."),
 m("Mahsulotni butunlay yangilab, eskisini unga qoldiraman",[-5,6,4],"Oldinga ketish","Yangisi yaxshi chiqdi. Odamlar esa hali ham eskisini so‘raydi."),
 m("Unga xalqaro sudga beraman",[-9,0,2],"Uzoq sud","Yurist ikki yil dedi. Ikki yil oldin ham shunday degan edi."));
H("Shaharga yangi shior berdim. Unda siz yo‘qsiz!","efir","Bu bayramda o‘zingizni qanday ko‘rsatasiz?","Shahar kuni bayramining bosh homiysi {r}. Hamma sahna, ko‘ylak va sharda uning nomi. Raqiblarga reklama qo‘yish taqiqlangan.",
 g("Bayramga kelganlarga suv va bolalarga ismli bilaguzuk tarqataman",[-4,15,12],"Partizan marketing","Sahnada uning nomi turdi, qo‘llarda sizniki. Yo‘qolgan 9 bola ham bilaguzuk bilan topildi."),
 b("Odam ko‘p joylarga o‘z bayroqlarimni ilib chiqaman: homiy bitta bo‘lsa ham, shahar hammaniki",[-3,2,-9],"Taqiqni buzish","Bayroqlar bir soatda yig‘ildi. Jarima esa ertasiga keldi."),
 m("O‘sha kuni katta chegirma e’lon qilaman",[-4,6,0],"Chegirma","Shaharning hammasi bayramda edi. Chegirmani farrosh o‘qidi."),
 m("Bayramdan keyin “biz ham shaharni sevamiz” degan video chiqaraman",[-1,4,3],"Kechikkan video","Yoqimli bo‘ldi. Hamma allaqachon uxlagan edi."));
H("Bitta mijozingizni xafa qilibsiz. Unga mikrofon berdim!","mish","Mikrofondagi mijozga qanday javob berasiz?","{r} sizdan norozi bo‘lgan bitta mijoz bilan 20 daqiqalik suhbat chiqardi. Mijoz haq: ikki yil oldin uni ikki oy kutdirgansiz. 90 ming kishi tingladi.",
 g("O‘sha mijozning ishini oxiriga yetkazib, davomini birga yozaman",[-3,11,14],"Tiklash paradoksi","Birinchi qismida u yig‘lagan, ikkinchisida kulgan. Ikkinchisini ko‘proq eshitishdi."),
 b("Yozishmalarni chiqarib, ishning ikkinchi tomonini ham ko‘rsataman: odamlar faqat bittasini eshitdi",[0,-9,-14],"Mijoz sirini ochish","Haq bo‘lsangiz ham, endi hech kim sizga raqamini berishni xohlamaydi."),
 m("Unga jimgina pul qaytaraman",[-3,1,3],"Yashirin yechim","U rozi bo‘ldi. 90 ming kishi esa buni bilmadi."),
 m("“Ikki yilda hammasi o‘zgardi” deb yozaman",[0,2,2],"Umumiy javob","Nima o‘zgarganini so‘rashdi. Ro‘yxat esa tayyor emas edi."));
H("Boshqa shaharlarni ham oldim. Siz hali shu ko‘chadamisiz?","reklama","Unga ergashasizmi?","{r} bir yilda 6 ta shaharda filial ochdi. Jamoangiz “biz orqada qoldik” deb tushkunlikda. Tekshirdingiz: uning yangi filiallaridan 4 tasi zararda.",
 g("Avval shu shaharda ildiz otaman, keyingisiga tayyor qoida bilan chiqaman",[2,11,8],"Bitta bozorda ildiz otish","U oltita shaharda notanish, siz bittasida hammaning tilidasiz."),
 b("Shu yilning o‘zida ikkita filial ochaman: bo‘sh joylarni u egallab bo‘lsa, keyin kirish qimmatga tushadi",[-15,8,-3],"Shoshilinch kengayish","Ikkinchi filial birinchisining eng yaxshi odamlarini oldi. Endi ikkalasi ham o‘rtacha."),
 m("Uning zararini hammaga hisoblab ko‘rsataman",[0,2,-5],"Zararini oshkor qilish","Mijozga uning zarari qiziq emas, sizning foydangiz qiziq edi."),
 m("Jamoaga mukofot berib, kayfiyatni ko‘taraman",[-4,0,5],"Mukofot","Bir hafta kulishdi. Savol esa ochiq qoldi: biz qayoqqa ketyapmiz?"));
H("Mehmonlarimga sizni ko‘rsatyapman: mana shunday qilmang, deb!","mish","Bunga qanday javob berasiz?","{r} yangi xodimlarini sizga “ekskursiya”ga olib keladi: “Qarang, xizmat qanday bo‘lmasligi kerak”. Haftada ikki marta 8 kishi kirib, atrofga qarab, kulib chiqib ketyapti.",
 g("Ularni mehmondek kutib, “bizda bo‘sh ish o‘rni bor” deyman",[1,8,10],"Mehmondo‘stlik bilan yutish","Uchinchi ekskursiyadan ikki kishi qaytmadi. Sizda ishlayapti."),
 b("Eshikka “raqib xodimlariga kirish yo‘q” deb yozaman: jamoamni haqoratlashga yo‘l qo‘ymayman",[0,-4,-7],"Eshikni yopish","Oddiy mijozlar ham “menga mumkinmi?” deb so‘rab, ikkilanib qoldi."),
 m("Men ham xodimlarimni unga ekskursiyaga olib boraman",[0,2,-1],"Javob tashrifi","Ikki jamoa ko‘cha o‘rtasida salomlashib o‘tdi."),
 m("E’tibor bermayman, 8 kishi bo‘lsa ham gavjum ko‘rinadi",[0,3,1],"Foydasini ko‘rish","Rostdan gavjum ko‘rindi. Xodimlaringizga esa og‘ir botdi."));
H("Qadog‘ingiz chiroyli ekan. Meniki ham endi shunaqa.","reklama","Qadog‘ingizni qanday himoya qilasiz?","{r} qadog‘ining rangi, shrifti va shaklini siznikiga o‘xshatdi. Javonda ikkalasi yonma-yon turibdi, odamlar adashib, unikini olyapti.",
 g("Uzoqdan taniladigan bitta belgi qo‘shib, hamma joyda takrorlayman",[-2,10,9],"Farqlovchi belgi","Endi mijoz “qizil tugunligini bering” deydi. Tugunni ko‘chirsa, nusxaligi bilinib qoladi."),
 b("Butunlay yangi qadoqqa o‘taman, rangi ham, shakli ham boshqa: shunda adashish umuman qolmaydi",[-8,-9,-3],"Tanilishni tashlab ketish","Endi eski qadog‘ingizni tanlaganlar yolg‘iz unikini topyapti."),
 m("Qadoqqa “Asli shu” deb yozaman",[-1,4,2],"Yozuv","U ham “Asli shu” deb yozdi."),
 m("Do‘konlardan ikkalasini yonma-yon qo‘ymaslikni so‘rayman",[-1,3,1],"Joyni ajratish","Yarmi rozi bo‘ldi. Qolgan yarmida adashish davom etdi."));
H("Men sizga ishonch xati yozdim. Albatta, o‘z nomimdan!","tovar","Bu xatga qanday javob berasiz?","{r} hamkorlaringizga xat yubordi: “Biz {nom} bilan birlashyapmiz, endi buyurtmalarni bizga bering”. Uch hamkor allaqachon hujjatni unga yuborib qo‘ygan.",
 g("Har hamkorga shu soatda o‘zim qo‘ng‘iroq qilaman",[1,3,12],"Tez va shaxsiy raddiya","Bir soatda hammasi joyiga tushdi. Hamkorlar sizning ovozingizni eshitdi, uning esa xatini."),
 b("Alohida javob bermayman: yillab ishlagan hamkorlar bunday xatga ishonmaydi, shoshsak, vahima ko‘rinadi",[-6,-7,-6],"Sukut","Sukut rozilik deb tushunildi. Yana ikkitasi o‘tdi."),
 m("Hamkorlarga faqat umumiy xat yuboraman",[0,0,4],"Umumiy xat","Endi ularda ikkita rasmiy xat bor va ikkalasida ham muhr turibdi."),
 m("Unga da’vo arizasi tayyorlayman",[-4,0,3],"Da’vo","To‘g‘ri qadam. Ariza yozilguncha uch kun o‘tdi."));
H("Ramazonda hammaga iftorlik beraman. Siz nima berasiz?","reklama","Bu iftorlik yonida siz nima qilasiz?","{r} maydonda har kuni 500 kishilik iftorlik qilyapti, har dasturxonda uning nomi. Mijozlaringiz “siz ham bir narsa qilasizmi?” deb so‘rayapti.",
 g("Kelolmaydigan qariyalarga nomimizni yozmay yetkazaman",[-4,8,15],"Ko‘rsatmasdan qilish","Nomingizni siz yozmadingiz. Qo‘shnilar aytdi, va bu baland ovozda chiqdi."),
 b("Men ham maydonda, 700 kishilik dasturxon yozaman: odamlar bizning ham saxiy ekanimizni ko‘rsin",[-14,3,-6],"Ezgulik musobaqasi","Odamlar qayerda ko‘proq go‘sht borligini muhokama qildi. Bu esa ikkalangizga ham yarashmadi."),
 m("Shu oy hammaga 15% chegirma qilaman",[-4,8,3],"Chegirma","Savdo o‘sdi. Savol esa chegirma haqida emas edi."),
 m("Xayriya fondiga pul o‘tkazib, chekini chiqaraman",[-5,2,3],"Chekli xayriya","Yaxshi ish bo‘ldi. “Nega chekini ko‘rsatdi?” deganlar ham bo‘ldi."));
H("Mijozlaringizning telefonida endi mening ilovam bor.","reklama","Bu ilovaga qanday javob berasiz?","{r} ilova chiqardi: o‘rnatganga 50 ming sovg‘a. 8 000 kishi o‘rnatdi. Tanishingiz aytdi: bir oydan keyin ulardan 700 tasi ham ochmayapti.",
 g("Telegram ichida bitta tugmali buyurtma yo‘lini ochaman",[-1,13,7],"Odatga ulanish","Mijozni yangi joyga chaqirmadingiz, u turgan joyga bordingiz."),
 b("Darhol o‘z ilovamizni buyurtma qilaman: mijoz telefonida joy olmagan biznes ertaga unutiladi",[-14,4,1],"Moda ilova","Olti oyda tayyor bo‘ldi. O‘rnatganlar: jamoa va ularning onalari."),
 m("O‘rnatgan 8 000 kishiga “ilovasiz ham arzon” deb reklama beraman",[-4,7,0],"Qarshi reklama","Ko‘rishdi. 50 ming esa baribir ularning cho‘ntagida qoldi."),
 m("Bir yil kutib, natijasini ko‘raman",[1,-3,0],"Kuzatish","U o‘z xatosidan o‘rgandi. Siz esa vaqt yo‘qotdingiz."));
H("Sizning xaridoringiz telefonini tashladi. Men ko‘tardim!","mish","Shu janjalda nima qilasiz?","Mashhur jurnalist “{nom} yoki {r}?” degan solishtirma chiqarmoqchi va ikkalangizdan savollarga javob so‘radi. {r} unga homiylik ham taklif qilibdi.",
 g("Noqulay savollarga ham raqam bilan javob beraman",[-1,10,13],"Ochiq eshik","Jurnalist uning homiyligini ham maqolaga yozdi. Sizning raqamlaringiz esa jadval bo‘ldi."),
 b("Men ham homiylik taklif qilaman, undan ko‘proq: maqola kimning foydasiga chiqishini pul hal qiladi",[-9,2,-11],"Matbuotni sotib olish","Maqola nomi: “Ikkalasi ham bizni sotib olmoqchi bo‘ldi”."),
 m("“Izoh bermaymiz” deb javob yuboraman",[0,-4,-6],"Izohsiz","Maqolada sizning o‘rningizda bo‘sh katak qoldi. Uni o‘quvchi o‘zi to‘ldirdi."),
 m("Faqat kuchli tomonlarimizni yozib yuboraman",[0,4,1],"Tanlab javob","Yaxshi chiqdi. Tagida esa “3 ta savolga javob bermadi” deb yozilgan."));
H("Kelin-kuyovlar endi faqat meni tanlaydi. Suratlariga qarang!","reklama","Bu suratlarga qanday javob berasiz?","{r} do‘koni oldiga gulli katta arka qo‘ydi. Odamlar suratga tushib, internetga qo‘yyapti, har suratda uning nomi. Sizning eshigingiz oldida hech kim to‘xtamaydi.",
 g("O‘z mijozlarim suratga oladigan daqiqani topib, o‘shani bezayman",[-2,12,7],"Suratga arziydigan lahza","Arka oldida o‘tkinchi suratga tushadi. Sizda esa xarid qilgan odam."),
 b("Undan kattaroq, chiroqli arka qo‘yaman: odam qaysi biri chiroyli bo‘lsa, o‘sha yerda to‘xtaydi",[-7,6,-2],"Arkalar jangi","Ikki arka ostida suratga tushib, uchinchi do‘kondan xarid qilishdi."),
 m("Suratini belgilaganlarga chegirma beraman",[-2,8,1],"Belgi uchun chegirma","Suratlar ko‘paydi. Ko‘pi bir soniya turdi va o‘chirildi."),
 m("Uning arkasi oldida suratga tushganlarga flayer tarqataman",[-2,5,-3],"Suratga kirib qolish","Bir necha to‘y suratida flayerchingiz ham abadiy qoldi."));
H("Men reklamani to‘xtatdim. Endi men haqimda siz gapirasiz!","mish","Bu jimlikka qanday javob berasiz?","{r} birdan hamma reklamasini olib tashladi va bitta oq bilbord qoldirdi: “Bizni o‘zingiz bilasiz”. Butun shahar shu haqda gapiryapti, mijozlaringiz ham sizdan so‘rayapti.",
 g("Har savolga mijozimiz hikoyasi bilan javob beraman",[1,9,9],"Mavzuni o‘zgartirish","Oq bilbord bir hafta gapirildi. Hikoyalar esa bir yil ishlaydi."),
 b("Men ham oq bilbord osaman: “Bizni ham”. Hamma bu haqda gapirayotganda qo‘shilib olish kerak",[-4,3,-5],"Kechikkan hazil","Birinchisi dadil edi, ikkinchisi esa bo‘sh."),
 m("“Puli tugagan bo‘lsa kerak” deb hazil post yozaman",[0,6,-3],"Piching","Kuldirdi. Va uning nomini yana 40 ming kishiga yetkazdi."),
 m("Bo‘shagan reklama joylarini o‘zim sotib olaman",[-8,11,1],"Bo‘sh joyni olish","Joylar yaxshi edi. Odamlar esa hali ham oq bilbordga qarayotgan edi."));
H("Sizni yutib yuborsam ham bo‘ladi. Lekin avval o‘ynayman.","ijara","Ulushini sotmoqchi bo‘lganga nima deysiz?","Kichik sherigingiz 15% ulushini sotmoqchi. {r} unga bozor narxidan ikki barobar ko‘p taklif qildi: shu ulush bilan hamma hisobotingizni ko‘ra oladi.",
 g("Shartnomadagi birinchi sotib olish huquqimni ishlataman",[-6,2,10],"Huquqni bilish","Ulush uyda qoldi. Hisobotlar ham."),
 b("Sotsa sotsin: 15% bilan hech qanday qaror qabul qila olmaydi, pulimni esa rivojlanishga saqlayman",[2,-8,-9],"Kichik ulushni mensimaslik","Hal qilolmadi. Lekin har oy hamma raqamlaringizni sizdan oldin o‘qidi."),
 m("Sherigimni uyaltirib, sotmaslikka ko‘ndiraman",[0,0,-3],"Uyat bilan ushlash","Sotmadi. Lekin yig‘ilishlarda endi jim o‘tiradi."),
 m("Undan ham ko‘proq, uch barobar to‘layman",[-15,0,5],"Har qanday narxda","Ulush sizniki. Reklama byudjeti esa endi yo‘q."));
H("Sizdan o‘rgandim, sizni yengaman. Rahmat, ustoz!","xodim","Sobiq shogirdga qanday javob berasiz?","Sobiq menejeringiz {r} puliga o‘z joyini ochdi. U hamma ish tartibingizni biladi, mijozlarni ham ismi bilan taniydi. Birinchi kuni 30 kishi unga bordi.",
 g("Uni tabriklab, o‘zimizda nima yangilanganini ko‘rsataman",[0,9,11],"Oldinda yurish","U sizning kechagi tartibingizni oldi. Siz esa bugungisini ko‘rsatdingiz."),
 b("Mijozlarga uning kamchiliklarini aytib qo‘yaman: men u bilan ishlaganman, ular ehtiyot bo‘lsin",[0,-7,-11],"Orqasidan gapirish","“Demak, meni ham shunday gapirar ekan”, deb o‘yladi mijozlar."),
 m("Unga borganlarni qaytarish uchun 25% chegirma beraman",[-5,8,-2],"Qaytarish chegirmasi","Qaytishdi. Ketmaganlar ham endi chegirma so‘rayapti."),
 m("Shartnomasidagi taqiqni topib, yuristga beraman",[-3,2,2],"Shartnoma","Uch oy to‘xtatib turdi. Keyin u “qatag‘on qilingan tadbirkor” bo‘lib qaytdi."));
H("Bugun narx past, ertaga baland. Mijoz esa boshini qotirsin!","narx","O‘zgaruvchan narxga qanday javob berasiz?","{r} narxni kuniga uch marta o‘zgartiryapti: tushda arzon, kechqurun qimmat. Mijozlar kutib o‘rgandi va sizdan ham “qachon tushadi?” deb so‘rayapti.",
 g("“Narximiz 31-kungacha qotib turadi” deb yozib qo‘yaman",[1,10,11],"Xotirjamlikni sotish","Kun bo‘yi narx kuzatishdan charchaganlar siz tomonga o‘tdi."),
 b("Men ham soatbay narx kiritaman: talabga qarab o‘zgaradigan narx hamma katta kompaniyada ishlaydi",[1,-8,-9],"Tartibsizlik","Kassir ham hozir narx qancha ekanini bilmay qoldi."),
 m("Uning eng arzon soatida men ham arzonlashtiraman",[-4,6,-2],"Soatga ergashish","Endi narxingizni siz emas, uning jadvali belgilaydi."),
 m("Bo‘sh soatlarimga kichik chegirma qo‘yaman",[2,6,2],"Bo‘sh soat narxi","Bo‘sh soatlar to‘ldi. “Qachon tushadi?” degan savol esa qoldi."));
H("Sizga sovg‘a yubordim. Ichida mening menyum bor!","reklama","Ochilgan qutiga qanday javob berasiz?","{r} sizning xodimlaringizga bayram bilan tort yubordi. Tortda: “Zerikkanda bizga keling”. Xodimlar suratga olib qo‘ydi, hamma kulyapti, siz ham.",
 g("Bo‘sh qutisini to‘ldirib qaytaraman: “Mazali ekan. Endi bizniki”",[-1,13,9],"Hazilga odob bilan javob","Shahar ikkalangizni ham yaxshi ko‘rdi. Lekin oxirgi gap sizniki edi."),
 b("Xodimlardan suratni o‘chirishni so‘rayman: raqib reklamasini o‘z jamoamiz tarqatmasligi kerak",[0,-3,-10],"Hazilni ko‘tarmaslik","Tashlangan tort surati birinchisidan ko‘p tarqaldi."),
 m("Unga qimmatroq tort yuboraman, ikki qavatli",[-3,4,1],"Kattaroq tort","U ikkalasini ham yedi. Gap esa birinchi tort haqida edi."),
 m("Rahmat aytib, jim qo‘yaman",[0,0,3],"Odob","Odobli bo‘ldi. Oxirgi gap esa unda qoldi."));
H("Eng katta reklamam nima, bilasizmi? Sizning xatongiz!","mish","Shu bir soatda nima qilasiz?","Tizimingiz buzilib, 600 mijozga “buyurtmangiz bekor qilindi” degan xabar ketdi. {r} yarim soatda reklama chiqardi: “Bekor qilishdimi? Biz qabul qilamiz”.",
 g("Hammaga “bu xato, buyurtmangiz joyida, uzr” deb yozaman",[-2,6,12],"Inqirozda birinchi soat","40 daqiqada 560 kishi xotirjam bo‘ldi. Uning reklamasi manzilsiz qoldi."),
 b("Avval sababini aniqlayman, keyin yozaman: tekshirilmagan xabar vahimani yanada kuchaytiradi",[-3,-13,-9],"To‘liq javobni kutish","Sababi kechqurun topildi. Mijozlar esa tushda unikida edi."),
 m("Ijtimoiy tarmoqda umumiy e’lon qilaman",[0,-3,2],"Umumiy e’lon","E’lonni 90 kishi ko‘rdi. Xabarni esa 600 kishi olgan edi."),
 m("Hamma 600 kishiga 20% chegirma yuboraman",[-7,4,5],"Chegirmali uzr","Ko‘pi rozi. Ba’zilari esa buyurtmasi bor-yo‘qligini hali ham bilmaydi."));
H("Bozorni sotib olaman. Sizdan boshlab!","ijara","Unga qanday javob berasiz?","{r} shahardagi 4 ta kichik raqibni sotib oldi va endi eng katta. Reklamasi: “Hammamiz bir oila bo‘ldik”. Yakka qolgan siz va ikkita kichik do‘kon.",
 g("“Shaharda bitta mustaqil qoldi” deb reklama qilaman",[0,14,10],"Mustaqillik pozitsiyasi","Odamlar hammasi bitta egada ekanini yoqtirmadi. Siz esa tanlov bo‘lib qoldingiz."),
 b("Qolgan ikkitasini qarzga sotib olaman: katta raqibga faqat katta biznes qarshi tura oladi",[-17,6,-3],"Qarzga kattalashish","Endi sizda uchta do‘kon va to‘rtta muammo bor."),
 m("Qolgan ikkitasi bilan birgalikda reklama qilaman",[-2,8,5],"Kichiklar ittifoqi","Yaxshi boshlandi. Kimning nomi birinchi yozilishida biroz tortishildi."),
 m("Narxni tushirib, uning katta xarajatini kutaman",[-7,7,-1],"Charchatish","U ham kutdi. Uning kutishga puli ko‘proq edi."));
})();
