/* YANGI MURAKKAB VAZIYATLAR, 4-to'plam: pul, xodim, raqobat, inqiroz */
(function(){const A={
ovqat:[
 {s:"Bank sizga 200 mln so‘m kredit taklif qilyapti (yillik 28%), ikkinchi filial ochish uchun. Birinchi filial oyiga 12 mln sof foyda beradi.",o:[
  ["Avval birinchi filialdagi hamma jarayonni yozma standartga aylantirib, 6 oy foyda yig‘aman, keyin kichikroq kredit olaman",[3,3,6],"good","Tizimdan keyin o‘sish","Ikkinchi filial standart bilan ochildi va birinchisidek ishladi."],
  ["Darhol olaman: ikki filial = ikki baravar foyda",[-8,10,-4],"bad","Erta kengayish","Ikkinchi filial sizsiz yomon ishladi, kredit foizi esa ikkala filial foydasini yeb qo‘ydi."],
  ["Kredit olmayman va kengaymayman",[2,0,0],"mid","Ehtiyotkorlik","Xavf yo‘q, lekin o‘sish ham yo‘q."]]},
 {s:"SES tekshiruvi ertaga keladi. Oshxonada 2 ta kichik kamchilik bor: muzlatgich harorati jurnali yuritilmagan va bitta xodimda tibbiy kitobcha yo‘q.",o:[
  ["Bugun kamchiliklarni tuzataman, xodimni kitobcha olguncha oshxonadan chetlashtiraman",[-1,0,6],"good","Halol tuzatish","Tekshiruv muammosiz o‘tdi va kelajakdagi xavf yo‘qoldi."],
  ["Jurnalni orqa sana bilan to‘ldirib qo‘yaman",[0,0,-10],"bad","Hujjatni soxtalashtirish","Tekshiruvchi siyoh bir xilligini sezdi: jarima kattalashdi."],
  ["Tekshiruvni bir haftaga ko‘chirishni so‘rayman",[0,0,-2],"mid","Kechiktirish","Ko‘chirishdi, lekin tekshiruvchi bunga shubha bilan qaradi va keyin batafsilroq tekshirdi."]]},
 {s:"Bloger restoraningizga kelib, bepul ovqatlanish evaziga sharh yozishni taklif qildi. U 120 ming obunachiga ega, lekin oldingi sharhlarida hamma joyni maqtaydi.",o:[
  ["Rozi bo‘laman, lekin postda “hamkorlik” belgisi bo‘lishini va o‘z fikrini erkin yozishini shart qilaman",[1,10,6],"good","Halol hamkorlik","Ochiq hamkorlik ishonchliroq ko‘rindi va obunachilar kelib ko‘rdi."],
  ["Rozi bo‘lib, postni men yozgan matn bilan chiqarishni so‘rayman",[0,8,-6],"bad","Yashirin reklama","Obunachilar “sotib olingan maqtov”ni sezdi va izohlarda kulishdi."],
  ["Rad etaman",[0,0,1],"mid","Rad etish","Xavf yo‘q, lekin imkoniyat ham yo‘q."]]},
 {s:"To‘ylar mavsumida buyurtmalar 3 baravar ko‘p, qishda esa zal deyarli bo‘sh. Ijara yil bo‘yi bir xil.",b:["To‘yxona","Restoran","Choyxona","Shashlikxona"],o:[
  ["Qishda korporativ tadbirlar, tug‘ilgan kunlar va yubileylar uchun paket tuzib, kompaniyalarga sotaman",[5,12,4],"good","Mavsumni tekislash","Qishki bandlik 40% ga chiqdi va ijara qoplandi."],
  ["Yozda narxni 40% oshirib, qishdagi zararni qoplayman",[4,-8,-5],"bad","Mavsumiy narx","Yozda foyda oshdi, lekin to‘ylar arzonroq to‘yxonaga ketdi."],
  ["Qishda zalni yopaman, xodimlarni ta'tilga chiqaraman",[2,-2,-2],"mid","Xarajatni kesish","Xarajat kamaydi, lekin yaxshi xodimlar ishsiz qolib, ketib qoldi."]]}
],
onlayn:[
 {s:"Uzum'da tovaringiz qidiruvda 2-sahifada. Platforma reklama xizmatini taklif qiladi: har klik uchun 700 so‘m.",o:[
  ["Kuniga 50 000 so‘m bilan bir hafta sinab, qaysi kalit so‘z sotuvga olib kelganini ko‘rib, faqat shularga pul qo‘yaman",[2,10,2],"good","Sinov va saralash","Byudjetning yarmi foydasiz so‘zlarga ketayotgan ekan: qolgani foyda bilan ishladi."],
  ["Kuniga 500 000 so‘m qo‘yaman: 1-sahifaga chiqish muhim",[-6,15,0],"bad","Hisobsiz reklama","Sotuv oshdi, lekin kliklarning ko‘pi sotuvga aylanmadi va zarar chiqdi."],
  ["Reklamasiz, faqat tavsif va suratlarni yaxshilayman",[0,5,2],"mid","Organik","Biroz ko‘tarildi, lekin sekin."]]},
 {s:"Mijoz izohda qattiq so‘zlar bilan yozdi: “firibgarlar, buyurtmam 10 kundan beri kelmadi”. Uni 500 kishi ko‘rgan.",o:[
  ["Ochiq javob: kechirim, buyurtma holati, kompensatsiya, keyin Direct'da hal qilaman va natijani izohda yozaman",[-1,5,12],"good","Ochiq inqiroz boshqaruvi","Boshqalar sizning qanday hal qilishingizni ko‘rdi: ishonch oshdi."],
  ["Izohni o‘chirib, mijozni bloklayman",[0,-5,-12],"bad","Yashirish","Mijoz boshqa joylarda yozdi va “izohlarni o‘chiradi” degan gap ham qo‘shildi."],
  ["Faqat Direct'da javob beraman",[0,0,3],"mid","Shaxsiy hal qilish","Mijoz tinchidi, lekin izohni o‘qiganlar javobni ko‘rmadi."]]},
 {s:"Mahsulotingizga kuni-kun kelib talab oshdi, ombor 3 kunda tugaydi. Yangi partiya 3 hafta keladi.",o:[
  ["Oldindan buyurtma ochaman: aniq yetkazish sanasi va kichik bonus bilan",[4,10,6],"good","Oldindan buyurtma","Talab yo‘qolmadi va siz pulni oldindan oldingiz."],
  ["Narxni 50% oshiraman: talab bor, sotiladi",[4,-6,-6],"bad","Talabdan foydalanish","Bir necha kun foyda oshdi, keyin mijozlar “chayqovchi” deb yozdi."],
  ["Tovar tugaganda “tugadi” deb qo‘yaman",[0,-8,0],"mid","Passiv","Mijozlar boshqa sotuvchiga ketdi va qaytmadi."]]}
],
chakana:[
 {s:"Do‘kon ijarasi 30% oshdi. Qo‘shni ko‘chada 2 baravar arzon, lekin odam kam o‘tadigan joy bor.",o:[
  ["Ko‘chishdan oldin bir hafta ikkala joydan o‘tgan odamlarni sanab, savdo qilsam qancha bo‘lishini hisoblayman",[1,2,3],"good","Ma'lumotga asoslangan qaror","Hisob ko‘rsatdiki, eski joy qimmat bo‘lsa ham foydaliroq: narx haqida qayta kelishdingiz."],
  ["Darhol arzon joyga ko‘chaman",[2,-15,-2],"bad","Faqat xarajatga qarash","Ijara tejaldi, lekin mijozlar oqimi yarmiga tushdi."],
  ["Hech narsa qilmay, oshgan ijarani to‘layman",[-4,0,0],"mid","Qabul qilish","Mijozlar qoldi, lekin foyda kamaydi."]]},
 {s:"Mijozlarning ko‘pi faqat naqd pul bilan to‘laydi, lekin endi ko‘pchilik terminal so‘ramoqda. Terminal komissiyasi 1%.",o:[
  ["Terminal o‘rnataman va QR-to‘lovni ham qo‘shaman",[1,10,5],"good","To‘lovda qulaylik","Kartasi bilan yurganlar ham xarid qila boshladi va o‘rtacha chek oshdi."],
  ["Karta bilan to‘lasa, narxga 3% qo‘shaman",[1,-6,-6],"bad","Jarima","Mijozlar karta bilan to‘lashdan voz kechmadi, do‘kondan voz kechdi."],
  ["Faqat naqd pulni davom ettiraman",[0,-5,0],"mid","O‘zgarishsiz","Komissiya yo‘q, lekin kartali mijozlar kamaydi."]]}
],
gozallik:[
 {s:"Fitnes zal yoki salon uchun yangi uskuna 40 mln turadi. Lizing taklif qilinmoqda: oyiga 2,2 mln, 24 oy.",b:["Fitnes zal","Kosmetolog","Ayollar go‘zallik saloni","Massaj saloni"],o:[
  ["Avval mavjud mijozlardan so‘rov o‘tkazib, 30 kishi oldindan yozilsa, lizing olaman",[2,8,4],"good","Talabni tekshirish","Oldindan yozilganlar lizingni darhol qopladi."],
  ["Darhol lizing olaman: yangi uskuna mijozlarni o‘zi olib keladi",[-4,5,0],"bad","Talabni tekshirmaslik","Uskuna yarim bo‘sh turdi va oylik to‘lov og‘ir bo‘ldi."],
  ["Uskuna olmayman",[0,-2,0],"mid","Ehtiyotkorlik","Xavf yo‘q, lekin raqiblar oldinga o‘tdi."]]},
 {s:"Saloningizdagi ustalar o‘zaro janjallashdi: bir usta yaxshi mijozlarni o‘ziga olib olayotganidan shikoyat qilinmoqda.",o:[
  ["Mijoz taqsimotini ochiq qoidaga aylantiraman: navbat bo‘yicha, mijoz ustani o‘zi tanlasa — uning ustasiga",[0,2,8],"good","Adolatli tizim","Janjal to‘xtadi va ustalar mijoz uchun emas, sifat uchun raqobatlasha boshladi."],
  ["Shikoyat qilgan ustani ishdan bo‘shataman: janjalkash kerak emas",[0,-5,-8],"bad","Muammoni yashirish","Muammo qoldi va boshqa ustalar ham norozilikni ichida saqlay boshladi."],
  ["Ikkalasi bilan alohida gaplashaman",[0,0,3],"mid","Vaqtinchalik yarashtirish","Biroz tinchidi, lekin qoida yo‘qligi uchun yana qaytdi."]]}
],
talim:[
 {s:"Kursingizga yozilganlar kam. Reklama agentligi Instagram reklamasi orqali oyiga 100 ta lid va'da qilyapti, lekin lidlarning sifatini kafolatlamaydi.",o:[
  ["Lid emas, sinov darsiga kelgan odam uchun to‘lov kelishaman va birinchi oyni sinov qilaman",[2,10,3],"good","Natija uchun to‘lov","Faqat kelgan odamlar uchun to‘ladingiz va reklama aniq hisoblandi."],
  ["100 ta lid uchun to‘layman: shulardan kamida 30 tasi yoziladi",[-5,6,0],"bad","Lid illyuziyasi","Lidlarning ko‘pi tasodifiy bosganlar edi: 4 tasi yozildi."],
  ["Reklamasiz, o‘quvchilarim natijalarini joylab boraman",[0,5,4],"mid","Organik","Ishonchli, lekin sekin."]]},
 {s:"Onlayn kursingizning video darslari Telegram'da tekinga tarqalib ketdi.",b:["Onlayn kurs muallifi","IT kurslari"],o:[
  ["Kursning asosiy qiymatini videodan jamoa, mentor tekshiruvi va sertifikatga ko‘chiraman",[3,8,8],"good","Nusxalab bo‘lmaydigan qiymat","Videoni tekin ko‘rganlar ham mentor uchun pullik oqimga yozildi."],
  ["Tarqatganlarni qidirib, sudga berish bilan qo‘rqitaman",[-2,-3,-6],"bad","Kuch ishlatish","Vaqt va pul ketdi, videolar esa baribir tarqalishda davom etdi."],
  ["Videolarga suv belgisi qo‘yaman",[-1,0,2],"mid","Texnik himoya","Biroz yordam berdi, lekin yangi nusxalar paydo bo‘laverdi."]]}
],
tibbiyot:[
 {s:"Klinikangizga shifokor kerak. Tajribali shifokor oyiga 25 mln so‘raydi, yosh shifokor 10 mln.",o:[
  ["Yosh shifokorni olib, 3 oy tajribali shifokor nazorati ostida ishlataman",[2,5,6],"good","Mentorlik","Xarajat kam, sifat esa nazorat bilan saqlandi."],
  ["Yosh shifokorni olib, darhol mustaqil qabulga qo‘yaman",[3,5,-10],"bad","Nazoratsiz","Pul tejaldi, lekin xato tashxis bemorlarni qochirdi."],
  ["Tajribali shifokorni 25 mln ga olaman",[-5,6,6],"mid","Tajriba","Sifat yaxshi, lekin xarajat foydani yeb qo‘ydi."]]},
 {s:"Bemorlar qabul uchun telefon qilishadi, lekin administrator band bo‘lgani uchun qo‘ng‘iroqlarning 35% i javobsiz qoladi.",o:[
  ["Telegram bot orqali onlayn yozilish va javobsiz qo‘ng‘iroqlarga 15 daqiqada qayta qo‘ng‘iroq qilish qoidasi",[2,12,8],"good","Hech kimni yo‘qotmaslik","Yo‘qolayotgan bemorlar qaytarildi va yozilish oshdi."],
  ["Administratorga ko‘proq qo‘ng‘iroq qabul qilish uchun bonus beraman",[-1,4,0],"bad","Bosim","Administrator shoshildi va bemorlarga qo‘pol javob bera boshladi."],
  ["Ikkinchi administrator yollayman",[-3,8,3],"mid","Xodim qo‘shish","Ishladi, lekin xarajat oshdi."]]}
],
avto:[
 {s:"Avtomoyka yoki servisingiz yonidan kuniga 3 000 mashina o‘tadi, lekin ko‘pchilik sizni ko‘rmaydi: belgingiz kichik va burilish noqulay.",b:["Avtomoyka","Avtoservis","Shina markazi","Ehtiyot qismlar do‘koni","Detayling studiyasi"],o:[
  ["200 metr oldin katta ko‘rsatkich va “30 soniyada qayriling” yozuvi, Google va Yandex xaritalarga joylashuv",[1,15,3],"good","Ko‘rinish va yo‘l","Ko‘rgan haydovchi o‘z vaqtida burilib keldi: mijozlar ko‘paydi."],
  ["Kirishga chegirma bannerini osaman",[-2,5,0],"bad","Chegirma","Ko‘rmagan odam chegirmani ham ko‘rmaydi."],
  ["Instagram'da reklama beraman",[-2,4,1],"mid","Onlayn reklama","Biroz yordam berdi, lekin asosiy oqim — yo‘ldan o‘tganlar — yo‘qotilishda davom etdi."]]},
 {s:"Ijaraga mashina olgan mijoz mashinani shikast bilan qaytardi va “men emas, oldin ham bor edi” deyapti.",b:["Avto ijara","O‘quv mashinasi ijarasi","Taksi xizmati"],o:[
  ["Bundan keyin har topshirish va qabulda mijoz bilan birga 8 ta surat olib, imzolatish tartibini kiritaman",[0,3,10],"good","Isbotli jarayon","Kelajakdagi bahslar yo‘qoldi va mijozlar adolatni qadrladi."],
  ["Mijozning depozitini to‘liq ushlab qolaman",[3,-6,-8],"bad","Isbotsiz jazo","Mijoz sharh yozdi va boshqalar depozit qo‘yishdan qo‘rqa boshladi."],
  ["Bu safar shikastni o‘zim to‘layman",[-3,0,4],"mid","Yon berish","Mijoz xursand, lekin bu takrorlanishi mumkin."]]}
],
qurilish:[
 {s:"Siz bajargan ta'mirdan 4 oy o‘tib, mijozning devorida yoriq paydo bo‘ldi. Kafolat 3 oy edi.",o:[
  ["Kafolat tugagan bo‘lsa ham tekshirib, aybimiz bo‘lsa bepul tuzataman",[-2,8,12],"good","Obro‘ga investitsiya","Mijoz buni hammaga aytib yurdi va 3 ta yangi buyurtma keldi."],
  ["“Kafolat tugagan” deb rad etaman",[1,-6,-10],"bad","Rasmiyatchilik","Mijoz Telegram guruhlarida brigadangizni yomonladi."],
  ["Tuzatishni 50% chegirma bilan taklif qilaman",[0,2,3],"mid","Kelishuv","Mijoz qisman qoniqdi."]]},
 {s:"Material narxi bir oyda 18% oshdi. Mijoz bilan qat'iy narxli shartnoma imzolagansiz va ish yarmida.",o:[
  ["Mijozga narx farqini hujjatlar bilan ko‘rsatib, qolgan ishni birga qayta ko‘rib chiqishni taklif qilaman",[1,0,8],"good","Ochiq muzokara","Mijoz farqning yarmini to‘lashga rozi bo‘ldi va munosabat buzilmadi."],
  ["Arzonroq material ishlataman, mijozga aytmayman",[3,0,-12],"bad","Sifatni yashirincha tushirish","Bir yildan keyin mijoz buni bildi va sudga murojaat qildi."],
  ["Shartnomani bajarib, zararni o‘zim ko‘taraman",[-4,2,6],"mid","So‘zda turish","Obro‘ saqlandi, lekin bu loyiha zararga chiqdi."]]}
],
xizmat:[
 {s:"To‘y fotografi sifatida siz har to‘ydan keyin suratlarni 2 oyda topshirasiz. Mijozlar kutib, asabiylashadi.",b:["To‘y fotografi","Videograf","To‘y tashkilotchisi"],o:[
  ["To‘ydan 48 soat ichida 30 ta eng yaxshi suratni yuboraman, to‘liq albom esa keyin",[0,12,10],"good","Tezkor birinchi natija","Kelin-kuyov 2 kunda suratlarni joyladi va bu sizga yangi mijozlar olib keldi."],
  ["Muddatni shartnomada 3 oy deb yozaman",[0,-3,-2],"bad","Kutishni uzaytirish","Rasmiy jihatdan to‘g‘ri, lekin mijozlar baribir sabrsizlandi va raqiblarni tanladi."],
  ["Yordamchi muharrir yollayman",[-3,5,5],"mid","Xodim","Tezlashdi, lekin xarajat oshdi."]]},
 {s:"Katta korporativ mijoz oylik shartnoma taklif qildi, lekin narxni 35% tushirishni so‘rayapti. U ish hajmingizning 60% ini egallaydi.",o:[
  ["15% chegirma, lekin 12 oylik shartnoma va to‘lov oldindan, qolgan 40% sig‘imni boshqa mijozlarga qoldiraman",[4,5,4],"good","Muvozanatli kelishuv","Barqaror daromad keldi, lekin boshqa mijozlarni yo‘qotmadingiz."],
  ["35% ga roziman: katta mijoz — barqarorlik",[-3,8,0],"bad","Bitta mijozga bog‘lanish","Ish to‘ldi, lekin foyda kam. Mijoz keyingi yil yana tushirishni talab qildi."],
  ["Rad etaman",[0,-3,2],"mid","Rad etish","Narx saqlandi, lekin katta imkoniyat qo‘ldan ketdi."]]}
],
turizm:[
 {s:"Kutilmagan yomg‘ir: bugungi ochiq havodagi tadbir yoki turga yozilgan 40 kishi bekor qilmoqchi.",b:["Ekskursiya xizmati","Dam olish oromgohi","Turagentlik","Bolalar o‘yin markazi"],o:[
  ["Yopiq joyda muqobil dastur taklif qilaman yoki istaganiga boshqa sanaga bepul ko‘chiraman",[0,5,10],"good","Moslashuvchanlik","Ko‘pchilik ko‘chirildi va pul qaytarilmadi, mijozlar esa g‘amxo‘rlikni sezdi."],
  ["“Ob-havo bizning aybimiz emas” deb pulni qaytarmayman",[3,-10,-12],"bad","Qat'iy rad","Pul qoldi, lekin bu haqda ko‘plab yomon sharhlar chiqdi."],
  ["Hammaga pulni to‘liq qaytaraman",[-4,2,6],"mid","To‘liq qaytarish","Mijozlar xursand, lekin zarar katta."]]},
 {s:"Bouling yoki kvest markazingizga dam olish kunlari navbat 2 soat, odamlar kutib, ketib qoladi.",b:["Bouling va bilyard","Kvest xonasi","Bolalar o‘yin markazi","Kinoteatr"],o:[
  ["Onlayn bron va kutish vaqtida kafe va o‘yin avtomatlari zonasi",[4,10,6],"good","Kutishni daromadga aylantirish","Kutganlar endi ketmadi va kafedan qo‘shimcha savdo bo‘ldi."],
  ["Dam olish kunlari narxni 50% oshiraman",[4,-6,-4],"bad","Pik narx","Navbat qisqardi, lekin oilalar boshqa joyga ketdi."],
  ["Seans vaqtini qisqartiraman",[2,4,-4],"mid","Tezlashtirish","Ko‘proq odam o‘ynadi, lekin “vaqt kam” degan shikoyatlar chiqdi."]]}
]};
const H=window.HARDNEW=window.HARDNEW||{};for(const k in A)H[k]=(H[k]||[]).concat(A[k]);})();
