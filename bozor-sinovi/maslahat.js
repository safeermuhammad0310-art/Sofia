/* SAFIRDAN MASLAHAT: yiliga 1 marta, pulli. Matn sirli, lekin ekrandagi eng kuchli javob tamoyiliga yetaklaydi.
   Qator: id|javob tamoyili (tool) ichidan qidiriladigan parchalar (regex)|matn. Birinchi mos kelgan qator olinadi, mosi bo'lmasa tugma chiqmaydi. Ovoz: ovoz/s_<id>.mp3 */
/* birinchi navbatda qaraladigan aniq biriktirishlar: id=regex */
const MASL_OV=`
progress=yakunlanmaganlik|o‘sishni ko‘rsat|maqsadga yaqinlik|yutuqni ko‘rsat|liga$
yakun=cho‘qqi daqiqa|hayajon cho‘qqi
og‘riq=yakuniy narx|hozirgi foyda kuchi|nasiya
diqqat=tizer|kutilmagan gap|partizan marketing|naqshni buz|tarqaladigan|xotira langari|oldindan bog‘lab|sekin kassa
kutilma=kutishlarni aniq|oldindan belgilash
qiymat=kutish narxi|shoshilinch (xiz|eht|narx)|shoshilinchlik narxi|bir xil narx, boshqa|manfaatni mijoz bilan|monetiz(?!atsiya qilish)|kontekstda|sezib ko‘r|qadoq dizayni|qadrlanadigan qadoq
sinov=talabni tekshir|talabni puli|to‘lov bilan tek|talabni oldindan bil
xodim=(jamoani|xodimni|iste'dodni) ushlab|guvohlar oldida|umumiy maqsad|ishni taqsim|yuklamani tek|jamoa \\+ reja
ochiq=obro‘ni saqlab|xavfni huj
tosh=voronkadagi|standart tanlov( \\(|$)|“chunki”|kichik va aniq|mijoz harakati|inklyuziv
tizim=yo‘qotishlarni kam|xavfni boshq|tor bo‘g‘in|zonalash|yashirin xaridor
raqam=80/20|pareto|raqamning sababi|yo‘qotilgan xarajat|haqiqiy kanalni
foyda=(ekspert|mutaxassis) (tavsiya|obro)|kontent qiymati|maslahat qiymati|bepul qiymat|savoldan kontent|keys market|amaliy foyda|muammo orqali
dalil=betaraf|xolis tek
sabab=mijoz ovozi|vaziyatga kirish|muammoni hal
kamyob=halol tanqis|rost kamyob|halol talab yarat|\\+ erta rag‘bat|oldindan talab yig|erta bron|xayrlashuv aksiya|kutish ro‘yxati|premium kichik
muzokara=ochiq muzokara|barter|ikki xil shart
payt=ochiq qoldirilgan|qidiruv|seo|mijoz yo‘li|arzon paytda|talabdan bir
hikoya=asl manba|asl nusxa|ijtimoiy mas|brendga mos|eski nom|tanilgan belgi|mijoz tanlagan belgi|imzo taom
obuna=yangi sabab yarat|qaytish sababi|rag‘bat \\+ eslatma|yil bo‘yi
teshik=yashirin istak|ishga joylash
bitta=bitta (fikr|xabar|so‘z) qoida|bitta so‘z qoida|yagona xabar|asosiy narsaga
pul=avans qoida|zaxira(ni|dan)|zaxirani aylan|aqlli pul
tor=pozitsiyani qabul|raqibni hurmat|toifa yarat|oldindan egallangan|oldinga chiqish
segment=sifatli mijoz|kanalni moslash|saralovchi|saralash$|bolalar das
chegara=moslashtirilgan qoida|qoidani xizmat|platforma qoida
nom=^mas'uliyat|uzoq muddatli ishonch|zaxira ustun
hamkor=qarama-qarshi ham|ikkinchi mijoz
tavsiya=ta'sir qiluvchi|sarafon
his=uchinchi joy
menga=kutilmagan sovg‘a|shaxsiy tavsiya|munosabatlar|aybdorlik
yelkan=trendni|^moslashish|talabga mosl|bozorga mosl|aqlli mosl|moslashuvchanlik|^yangi mahsulot|ikkinchi qo‘l|ikkilamchi
tiklash=odam birinchi|shikoyatlarni hal
birga=bog‘liq sotuv
qadam=kichik kirish
tanlovk=ortiqcha tanlov|tanlovni tuzish|assortiment
afzal=bor narsani qayta|aylanma model
uy=o‘z bazasini|mijozni jalb
oqim=talabni (boshq|ko‘ch)|bo‘sh kunga|qayta joylash
`.trim().split('\n').map(l=>{const i=l.indexOf('=');return[l.slice(0,i),new RegExp(l.slice(i+1).replace(/’/g,"'"),'i')]});
window.MASL=`
yakun|yakun|Odam hamma narsani eslab qolmaydi. U eng kuchli lahzani va oxirini olib ketadi. Sizda oxiri qanday?
kamchi|kamchilik|zaif|nomukammal|pratfall|yomon xabarni|tan olish|ikki tomonlama xabar|e'tirozdan oldin|halol cheklov|Kamchiligingizni birinchi o‘zingiz aytsangiz, u qurol bo‘lolmaydi. Shundan keyin qolgan gapingizga ham ishonishadi.
tiklash|tiklash|insoniy javob|murojaatni|birinchi odam|tinchlantirish|og‘ir kundagi|afsusni|mijozni qutqarish|Mijozni xato ketkazmaydi. Xatodan keyingi besh daqiqa ketkazadi. Yoki umrbod qoldiradi.
hazil|hazil|partizan|hujumni|zarba|raqib gapini|raqib oqimi|brendlar suhbati|raqobat javobi|kattalikni qarshisiga|begona xatodan|taqqoslashga chaqirish|javob, arzon|arzon javob|begona to‘lqin|Raqib baqirganda hamma qaraydi. U sizga tomoshabin yig‘ib berdi. Endi ularga nima deysiz?
afzal|afzallikka|aksiyaga aylantirish|esda qoladigan qilish|o‘yinga aylantirish|memni|mijoz topgan|xalq qo‘ygan|mijoz ochgan|teskari yurish|kutilmagan foydalanish|nuqsonni|isrofni|qayta ramkalash|muammoni ishtirok|yo‘qotishni sotuv|odamlar topgan|tezkor marketing|to‘lqinni|xatoni o‘yinga|Buni hamma muammo deb ko‘ryapti. Agar u ataylab qilingan bo‘lsa-chi?
kafolat|xavfni o‘z|xavfni kamay|xavfni teskari|xavfni olib|xavfni yo‘q|kafolat|yo‘qotish qo‘rquvi va chiqish|xariddan keyingi shubha|og‘riqqa|xotirjam|noaniqlik|tinchlikni sotish|qo‘rquv|chiqishni oson|tashvish|noma’lum|xatoni xavfsiz|shubhani|Mijoz pulidan ko‘ra xato qilib qo‘yishdan qo‘rqadi. Shu qo‘rquvni kim ko‘tarsa, savdo o‘shaniki.
kutilma|kutilma[^g]|oldindan ogohlantirish|oldindan ochiq|kutilgan ohang|oldindan sozlash|va'dani bajar|muddatga sodiq|oldindan ayon|proaktiv shaffof|Odam kechikkaningizga emas, kutganidan boshqacha chiqqaniga xafa bo‘ladi. Kutishni kim belgilaydi?
kutish|kutish|mehnat|jarayonni ko‘rsat|jarayonni sot|navbat|band vaqt|ishni ko‘rsat|tezlikni alohida|isbotli jarayon|Kutish soat bilan emas, noaniqlik bilan cho‘ziladi. Parda ortida nima bo‘layotganini mijoz ko‘ryaptimi?
progress|gradient|zeygarnik|zeigarnik|tugallan|yakunlan|boshlangan|progress|taraqqiyot|o‘sishni ko‘|birinchi g‘alaba|oraliq natija|kursni tugat|Boshlangan ish odamga tinchlik bermaydi. Uni boshlatib qo‘ysangiz, qolganini o‘zi tugatadi.
ikea|ikea|ishtirok|egalik|egalik hissi|o‘zi yasagan|mijozni hamkorga|qarorga qo‘shish|tanlovni mijozga|tanlash huquqi|tanlov berish|hamjamiyat|jamoa \\+ (gami|ijti|hik|elchi)|o‘rniga qo‘yish|his qildirish|jarayonga qo‘shish|Odam o‘zi qo‘l urgan narsani boshqacha sevadi. Unga tomosha emas, ishtirok bering.
tanlovk|tanlovni qisq|tanlovni kam|tanlov yuki|tanlov paradoks|tanlovni sod|tanlovni oson|tanlashni oson|menyu muh|soddal|aniq tanlov|qaror qabul qilishni|qarorni bo‘lak|bitta ishga bitta|kartochka konv|Ko‘p tanlov sovg‘aga o‘xshaydi, aslida esa yuk. Charchagan odam hech narsa olmaydi.
yonida|tanlov arxit|aldamchi|aldovchi|decoy|langar|ankor|yakor|kontrast|o‘rtani|murosa|narx zinapoya|qiymat narvon|narx narvon|yaxshi, yaxshiroq|taqqosl|solishtir|umumiy xarajat|kvi|narx oraliq|narx belgisi|menyuda|Odam narxni o‘lchamaydi, solishtiradi. Yonida nima turgani narxning o‘zidan muhimroq.
og‘riq|to‘lov og|to‘lovni bo‘l|narxni bo‘l|muddatli to‘l|framing|ramkalash|nol narx|chap raqam|narx raqam|narx yozil|yaxlit narx|yakuniy narx|to‘lovda|mayda to‘lov|foiz emas|bepul yetkazish|kunga bo‘l|Bir xil summa har xil og‘riydi. Raqamning o‘zini emas, qanday aytilishini o‘ylang.
oqim|vaqtga qarab|talabni tek|talab vaqti|talabni reja|talabni qayta|talabni taq|mavsum|sig‘im|sust soat|bo‘sh (vaqt|quvvat|sig)|talabni oldinga|talabni oldindan yig|oqimni|band qilish|pik narx|dinamik|talabga qarab|daromadni boshq|quvvat|ob-havo|kunga sabab|narx bilan (sig|xulq)|barqaror talab|yukni|rotatsiya|joy daromad|vaqtni (band|ko‘pay|moneti)|zichlik|Muammo odam kamligida emas, ko‘pchilik bir vaqtda kelishida. Oqimni to‘xtatmang, unga boshqa yo‘l oching.
obuna|obuna|takrorlanuvchi|takroriy (daromad|tashrif)|a'zolik|abonement|muntazam|oldindan bron|odat|marosim|ikkinchi xarid|sana bazasi|keyingi qadam|davolash rejasi|terapiya|profilakt|hayotiy tsikl|Bir martalik savdo har oy noldan boshlanadi. Odat esa o‘zi qaytib keladi.
eski|ushlab qol|sodiq|ketganlar|qayta jalb|retarget|umrlik|ltv|saqlab qol|doimiy|xariddan keyingi|foydali yadro|rfm|qaytish hik|voronkadagi|hech kimni yo‘q|aloqani saq|uzoq munosabat|bazani|natijani himoya|pareto|80/20|yulduz mahs|yo‘qotishlarni|Yangi mijozni quvib yurganda, orqa eshik ochiq qoladi. Kim indamay chiqib ketyapti?
tavsiya|tavsiya|elchi|ikki tomonlama rag|tabiiy tarqat|odamdan odam|g‘ururni|mijoz olib yur|natija tavsiya|selfi|surat burchagi|chek media|qadoq media|tashuvchi|quti ochish|g‘alaba lahza|Eng yaxshi sotuvchingiz sizda ishlamaydi va maosh so‘ramaydi. Unga gapirish uchun sabab bering.
isbot|ijtimoiy isbot|ugc|mijoz (kontent|video|surat|ovoz|yo‘l)|mijozning o‘z ovozi|yaqinlarning|o‘zini tanish|mijoz o‘zini|yaqin (namuna|misol)|mavjud mijoz|ommaviy namoyish|mikro|guvoh|odamlar tavs|betaraf|xolis|tanqidchini|ko‘rinadigan talab|bozor ovozi|Siz o‘zingizni maqtasangiz, bu reklama. Boshqa odam maqtasa, bu dalil. Kim gapirsin?
dalil|isbot|dalil|tekshir|ko‘rsat, aytma|ochiq sinov|sertifik|ko‘rgazma|natijani ko‘rsat|natijani ko‘rin|namoyish|ko‘rinadigan xavf|kuzatuv|vizual|ko‘rinmas sifat|halol raqam|raqamni ko‘zga|“Ishoning” degan so‘z ishonchni o‘ldiradi. Odam o‘z ko‘zi bilan tekshira oladigan narsani ko‘rsating.
haqiqiy|haqiqiy (yuz|ko‘r)|haqiqiylik|insoniy|birinchi surat|soxta|aniq inson|odamni ko‘rish|kamyob samim|yolg‘onsiz|xodim brend|xodim orqali|shaxsiy brend|ishonch signal|Juda silliq narsaga ishonishmaydi. Kichkina rost gap katta bezakdan kuchliroq.
ochiq|shaffof|ochiq|halol|rost|inqiroz|obro‘|to‘liq tan|mish-mish|tushunishga|ongli|haqiqiy narx|Yashirgan narsangizni odamlar baribir topadi. Farqi shunda: kimdan eshitadi, sizdanmi yoki boshqadan?
qiymat|qiymat|foydani raqam|ekspert maslahat|narx-sifat|narx sifat|narxdan tash|foydasini|tejash|natijani (sot|tush)|birlik foyda|o‘xshatish|kelajakni|xavf narxi|qo‘l mehnati|“Qimmat” degani ko‘pincha “nimaga to‘layotganimni ko‘rmadim” degani. Ko‘rinmagan foyda arzon turadi.
qadam|kichik (birinchi|qadam|major)|eshikka|oyoqni|eshikni|kirish (mahs|bosq|to‘s)|sinov tak|sinab ko‘r|namuna|bepul diagn|birinchi qadam|asta-sekin|bosqichli|aha-lahza|arzon namuna|notanish|majburiyat|Katta eshikdan kirishga odam cho‘chiydi. Unga avval kichkinasini oching.
sinov|sinov|sinash|a/b|mvp|pul bilan (ovoz|sin)|puli bilan|to‘lov bilan tek|talabni (o‘lch|tek)|erta suhbat|oldindan (buyurt|savdo)|intervyu|kichik partiya|kelishuv: sinov|so‘z emas, pul|Taxmin tekin, xatosi qimmat. Katta pul tikishdan oldin kichkina haqiqatni sotib oling.
raqam|o‘lch|ma'lumot|raqam|romi|cac|unit|birlik iqt|ko‘rsatkich|bosish emas|sotuv (bo‘yicha|sikli)|manbani o‘l|atributs|saqlash ko‘r|g‘olibni|ishlayotganini|algoritm|minus so‘z|tahlil|hisob|toza a|Chiroyli raqam ko‘zni quvontiradi, kerakli raqam kassani. Siz hozir qaysi biriga qarayapsiz?
sabab|sabab|asl |tor bo‘g‘in|ehtiyoj|savol bilan|aytilmagan|yashirin (qo‘|to‘s|xar|istak)|charchoqni|npsdan|to‘g‘ri odamdan|xodim ketish|mijoz ovozi|yashirin|muammoni aniq|savoldan|Birinchi aytilgan sabab ko‘pincha asl sabab bo‘lmaydi. Qaror qilishdan oldin ikkinchi savolni bering.
xodim|jamoa|xodim|iste'dod|ichki|manfaat|ulush|o‘sish yo‘l|rag‘bat|mentor|hurmat|e'tiroz|xayrlash|yollash|ish beruvchi|ochiq muloqot|boshqaruv ritmi|bilimni ko‘p|bilim alm|qayishqoq|moslashuvchan jad|sifatga to‘|himoya, yakka|tashkiliy|vaqtida suh|Odam pulga keladi, hurmat va ma’no uchun qoladi. U sizda o‘zining nimasini ko‘ryapti?
tizim|tizim|jarayon|standart|protokol|sifat nazor|xatoni oldini|tasdiqlash|ko‘rsatma|to‘xtab|mas'uliyat|ta'minot bosh|logist|tartib|adolatli|qabul|qoida|bajarish|sifat|muddat bosh|Xatoni odam qiladi, uni takrorlatadigan esa tartibsizlik. Aybdorni emas, teshikni qidiring.
sizsiz|delegats|avtomat|avtovor|masshtab|bilimni tizim|shaxsdan ajrat|o‘z-o‘ziga|texnologiya|raqamli|xizmatni (tizim|mahsul)|Hamma narsa sizga bog‘liq bo‘lsa, bu biznes emas, navbatchilik. Qaysi ish sizsiz ham yuradi?
ustun|diversif|manbani bo‘l|bitta kanalga|bog‘liqlik|ta'minot|kanalni (alm|mosl)|qaramlik|zaxira rej|xavfni bo‘l|kanallarni|yetkazib ber|alternativ|Bitta ustunga suyangan tom chiroyli turadi, toki ustun qimirlamaguncha. Ikkinchisi qani?
uy|o‘z kanal|to‘g‘ridan-to‘g‘ri kan|kanalni o‘t|lid yig‘|kanalga (ega|undash|ayl)|kanal (siy|strat|tinch)|faol audit|foydali kanal|crm|Ijaradagi auditoriya bir kechada ko‘chib ketadi. Mijozlaringiz bilan o‘zingiz gaplasha olasizmi?
pul|pul (oq|ayl|bos)|moliya|debitor|qarz|avans|oldindan to‘lov|cash|buxgalter|xarajat|solig|pulni|jamg|kredit|sug‘urta|mijoz puli|Foyda qog‘ozda, pul esa cho‘ntakda bo‘ladi. Qaysi biri birinchi tugashini hisoblab ko‘ring.
muzokara|muzokara|batna|shart|kelish|qarshi taklif|savdolash|tender|huquq|vaqtni qurol|savdoda|Muzokarada ko‘p gapirgan emas, shoshmagan odam yutadi. Berganingiz evaziga nima so‘raysiz?
hamkor|hamkor|birgalik|ikki tomonlama bozor|homiy|jalb qiluvchi|vosita|qo‘shni|almashish|professional|b2b|tashkilotchi|Mijozlaringiz hozir boshqa birovning eshigida ham turibdi. U bilan urishish o‘rniga nima taklif qilasiz?
birga|to‘plam|paket|qo‘shimcha (savdo|sot|xiz)|order bump|bog‘langan|aksessuar|impuls|kassa oldi|sovg‘a|bu hali|trade|almashtirish das|yangi mahs|kunlik to‘p|Odam bitta narsani emas, bitgan ishni sotib oladi. Yonida unga yana nima kerak bo‘ladi?
kamyob|tanqis|kamyob|cheklan|shoshilinch|eslatma \\+|muddat|insayder|yo‘qotishdan|yo‘qotish qo‘|yopiq|Doim bor narsaga odam “keyin” deydi. Lekin yolg‘on shoshiltirish faqat bir marta ishlaydi.
chegirma|chegirma|narx (siy|barq|tarix|idrok|bilan uru)|qat'iy narx|narxga teg|narx|aksiya|bir xil narx|solish|kannibal|Tushgan narx tez ko‘tarilmaydi. Arzonlikdan boshqa nima bera olasiz? Javob o‘sha yerda.
kim|xaridor|qaror (qil|kim)|xohlovchi|ota-ona|foydalanuvchi|to‘lovchi|Ishlatadigan odam boshqa, pul to‘laydigani boshqa bo‘lishi mumkin. Siz hozir kimga gapiryapsiz?
tor|tor |fokus|voz kechish|farqla|ajral|ajratuv|usp|yagona|bitta so‘z|pozits|mijoz ongi|bo‘shliq|nisha|ixtisos|kichik (may|hov)|segmentdan|ikkinchi o‘rin|sub-brend|nusxalab|tor bozor|yagona taklif|noyob|o‘rtadagi tuzoq|raqobat|maydon|Hammaga yoqmoqchi bo‘lgan odamni hech kim eslab qolmaydi. Sizdan boshqa hech kim ayta olmaydigan gap nima?
segment|segment|auditoriya|mijozni saralash|ehtiyoj bo‘y|moslik|lokaliz|mahalliy|yangi (seg|audi)|mos |moslash|boshlovchi|ohang|sovrin|Bir xil gap hammaga bir xil eshitilmaydi. Avval qarshingizda kim turganini ajrating.
menga|shaxsiy|ism |ismi|g‘amxo‘r|kutilmagan (sov|gap)|kichik yaxshi|kutilmagan|proaktiv|mayda|e'tibor|sirpriz|mijozni himoya|Hammaga atalgan e’tibor hech kimga atalmagandek. Bitta odam “bu aynan menga” desin.
his|\\bhid|sensor|atmosfera|musiqa|tegib|\\bhis |tajriba|vitrina|gruen|joy taj|marshrut|javon|ko‘z daraj|do‘kon|taassurot|xotira|muhit|yo‘lagi|yoritish|uchinchi joy|Ko‘z ko‘rganini unutadi, tana his qilganini unutmaydi. So‘zdan oldin nimani his qilishadi?
hikoya|hikoya|brend|an'ana|qadriyat|afsona|nom|pr$|pr |bayram|tadbir|asl nusxa|maskot|Faktni eshitishadi, hikoyani esa boshqaga aytib berishadi. Bu yerda hikoya allaqachon bor, uni ko‘ring.
foyda|avval (ber|foy)|o‘zaro|magnit|kontent|ekspert|mutaxassis|beruvchi|bilim|foydali|o‘rgat|maslahat|savodx|bepul|savollar|tushuntir|Hamma “sotib oling” deyapti. Birinchi bo‘lib foyda bergan odamdan esa keyin o‘zi so‘rashadi.
tosh|oson|ishqal|to‘siq|fogg|qulay|tezlik|javob tez|konversiya|yo‘lni qis|teshik|xijolat|bosimni|uzilish|yozilish|anonim|mobil|mijozga bor|kerakli daq|yo‘l xarita|aniq yo‘l|Odam yomon narsadan emas, qiyin narsadan qochadi. Uning yo‘lida nechta tosh yotganini sanab ko‘ring.
bitta|bitta|aniqlik|aniq (chaq|qo‘sh)|yagona xabar|tugma|sarlavha|kopi|matn|izchil|taklif shakli|chaqiri|harakatga|bir gap|xabar|taklif|Beshta gap aytsangiz, bittasi ham qolmaydi. Odam bir soniyada nimani tushunib oladi?
teshik|jtbd|vazifa|foyda tili|xususiyat|mijoz tili|mahsulot (qil|ning)|kotler|ehtiyoj|his sot|og‘riqni sot|mahsulot|Odam parmani emas, devordagi teshikni sotib oladi. Sizdan aslida nimani olib ketyapti?
diqqat|qiziq|birinchi soniya|diqqat|reklama char|takroriy ko‘r|nigoh|esda|o‘yin|gamif|innov|tizer|sirli|vaqtida ochish|savol|ijod|kreativ|burilish|ko‘rin|bilbord|Kutilgan narsani ko‘z ko‘rmay o‘tib ketadi. Odam qayerda to‘xtab, “bu nima?” deydi?
payt|lahza|vaqt|payt|eslat|signal|qidiruv|to‘g‘ri daqiqa|seo|eshitish|turtki|tez |tezkor|real|To‘g‘ri gap noto‘g‘ri paytda shovqin bo‘ladi. Odamga bu qachon kerak bo‘lishini toping.
chegara|chegara|himoya|ruxsat|cheklash|rad etish|yo‘q deyish|minimal|limit|platforma qoida|ozod|Hamma mijoz ham mijoz emas. Chegara aniq bo‘lgan joyda hurmat boshlanadi.
poydevor|keng|o‘sish|ustuvor|filial|asosiy|yangi nuq|muhim|tayyor|resurs|reja|o‘sib|Tez o‘sgan narsa oson sinadi. Poydevor yangi qavatni ko‘taradimi?
yelkan|trend|moslash|o‘zgarish|rojers|yangi|kelajak|bo‘sh efir|odatni sind|boshqa seg|imkon|Shamol o‘zgarganda birov devor quradi, birov yelkan. Bu shamol sizni qayerga olib borishi mumkin?
nom|ishonch|so‘zda|va'da|xavfsiz|uzoq|berilgan so‘z|natija|adolat|Bugungi pul bir marta keladi, nomingiz esa har kuni ishlaydi. Qaysi biri qimmatroq?
`.trim().split('\n').map(l=>{const p=l.split('|');return{id:p[0],t:p[p.length-1],re:new RegExp(p.slice(1,-1).join('|').replace(/’/g,"'"),'i')}});
/* mos tamoyil topilmasa ham maslahat chiqadi */
MASL.push({id:'umumiy',t:"Eng baland gapirgan javob har doim ham eng to‘g‘risi emas. Bir yildan keyin qaysi biri uchun o‘zingizga rahmat aytasiz?",re:/^$/});
/* kirish gapi: vaziyat mavzusiga qarab. Birinchi mos kelgani olinadi */
window.MASLK=`
raqib|raqib|\\{r\\}|Raqibga qarab qadam tashlamang. Avval o‘zingizga qarang.
xodim|\\{x\\}|xodimingiz|xodimlaringiz|jamoangiz|jamoada|ishdan (ket|bo‘sh)|maosh|ishga ol|ustangiz ket|Odam masalasi nozik. Ehtiyot bo‘ling.
shikoyat|shikoyat|norozi(?! bo‘lma)|xafa|baqir|yomon yoz|aldadi|janjal|achchiq|salbiy|Norozi odam hali siz bilan gaplashyapti. Bu yaxshi belgi.
sust|bo‘m-bo‘sh|bo‘sh (tur|qol|yot|o‘t|kun|stol|soat)|\\bsust|kam kel|mavsum|Savdo sekinlasa, hamma vahima qiladi. Siz qilmang.
narx|narx|chegirma|qimmat|arzon|aksiya|Narx haqida o‘ylayapsizmi? Avval buni eshiting.
hamkor|hamkor|shartnoma|ta'minotchi|yetkazib beruvchi|ulgurji|investor|sherik|Birinchi taklif oxirgisi degani emas.
ekran|instagram|telegram|video|\\bpost|obunach|kanal|bloger|sahifa|\\bsayt|storis|Ekran ortida ham tirik odam o‘tiribdi.
reklama|reklama|bilbord|flayer|varaqa|target|shior|sarlavha|e'lon|logotip|Reklama puli tez yonadi. Diqqat qiling.
pul|kassangiz|kassada pul|qarz|kredit|ijara|soliq|byudjet|xarajat|pul yetm|Gap pulga borib taqalyapti. Sovuqqon bo‘ling.
yangi|yangi (xiz|mah|yo‘n|fil)|filial|ochmoqchi|kengay|Yangi narsa hammani qiziqtiradi. Va ko‘pchilikni adashtiradi.
mijoz|mijoz|xaridor|odam|mehmon|bemor|o‘quvchi|kishi|Bir lahzaga mijozning o‘rniga o‘ting.
umum|.|Shoshilmang. Bir narsani eslatay.
`.trim().split('\n').map(l=>{const p=l.split(/\|(?![^(]*\))/);return{id:p[0],t:p[p.length-1],re:new RegExp(p.slice(1,-1).join('|'),'i')}});
/* o: ekrandagi eng kuchli javob, n: vaziyat. Qaytaradi: [kirish, maslahat] */
const mNrm=t=>String(t||'').replace(/[’`]/g,"'").trim(),mBy=id=>MASL.find(m=>m.id===id);
window.maslTop=(o,n)=>{const t=mNrm(o[3]),v=MASL_OV.find(z=>z[1].test(t));let m=v?mBy(v[0]):MASL.find(z=>z.re.test(t));
 if(!m)m=mBy('umumiy');
 const s=mNrm(n&&((n.v||n.s)+' '+(n.q||'')));
 if(m.id==='hazil'&&!(n&&n.y)&&!/raqib|\{r\}/i.test(s))m=mBy('afzal'); /* "Raqib baqirganda..." faqat raqib bor joyda */
 return[n&&n.y?MASLK[0]:MASLK.find(z=>z.re.test(s))||MASLK[MASLK.length-1],m]};

/* ---------- EKRAN: dumaloq surat, narx, ovoz va subtitr ---------- */
(function(){
/* narx: kassaning ulushi. Oddiy savol 5%, hodisa va oqibat 6%, raqib hujumi 8%. Kamida 2, ko'pi bilan 10 mln */
window.maslNarx=(kassa,n)=>Math.min(10,Math.max(2,Math.round(kassa*(n.y?.08:n.ev||/^(Oqibat|Ogohlantirish):/.test(n.s)?.06:.05))));
const A=new Audio();A.preload='auto';let tm=[],cur=0;
const stop=()=>{cur++;tm.forEach(clearTimeout);tm=[];try{A.pause()}catch(e){}};
/* gaplarni ketma-ket aytadi. on(so'z): subtitrda navbatdagi so'z, tugadi(): oxiri. Ovoz o'chiq yoki yuklanmasa, subtitr o'zi yuradi */
function ayt(L,ovoz,on,tugadi){stop();const me=cur;let k=0;
 const next=()=>{if(me!==cur)return;if(k>=L.length)return tugadi();const g=L[k],W=g.t.split(' '),base=L.slice(0,k).reduce((a,x)=>a+x.t.split(' ').length,0);k++;let ok=0,done=0;
  const yur=d=>{if(ok||me!==cur)return;ok=1;const S=g.t.length;let c=0;W.forEach((w,i)=>{tm.push(setTimeout(()=>me===cur&&on(base+i),d*1000*c/S));c+=w.length+1});},
  fin=()=>{if(done||me!==cur)return;done=1;tm.push(setTimeout(next,160))},jim=()=>{if(ok)return;const d=Math.max(1.2,g.t.length*.065);yur(d);tm.push(setTimeout(fin,d*1000))};
  if(!ovoz)return jim();
  A.onended=fin;A.onerror=jim;A.onplaying=()=>yur(isFinite(A.duration)&&A.duration>0?A.duration*.96:g.t.length*.07);
  A.src=g.f;const p=A.play();if(p&&p.catch)p.catch(jim);tm.push(setTimeout(jim,3500))};next()}
window.maslStop=stop;
/* h: {kassa,narx,pul(n)->bool,ovoz()->bool,juft:[kirish,maslahat],bor:true agar shu savolga to'langan,keyin()} */
window.maslOch=h=>{const ov=document.createElement('div');ov.className='ov';const yop=()=>{stop();ov.remove()};
 const L=[{t:h.juft[0].t,f:'ovoz/s_k_'+h.juft[0].fid+'.mp3?v=1'},{t:h.juft[1].t,f:'ovoz/s_'+h.juft[1].fid+'.mp3?v=1'}];
 const gapir=()=>{const b=ov.firstChild;b.innerHTML=`<div class="mava gap"><img src="safir.webp?v=1" alt="Safir Muhammad"></div><b class="mism">Safir Muhammad</b><p class="msub" aria-live="polite">${L.map(g=>g.t).join(' ').split(' ').map(w=>`<span>${w}</span>`).join(' ')}</p><div class="mtug"><button class="ghost" id="mq">Yana eshitish</button><button class="next" id="mt" style="animation:none">Tushundim</button></div>`;
  const W=b.querySelectorAll('.msub span'),av=b.querySelector('.mava'),bos=()=>{W.forEach(w=>w.className='');av.classList.add('gap');ayt(L,h.ovoz(),i=>{if(W[i])W[i].className='on'},()=>{W.forEach(w=>w.className='on');av.classList.remove('gap')})};
  b.querySelector('#mq').onclick=bos;b.querySelector('#mt').onclick=yop;bos()};
 ov.innerHTML='<div class="ovb masl" role="dialog" aria-label="Safirdan maslahat"></div>';document.body.appendChild(ov);ov.onclick=e=>{if(e.target===ov)yop()};
 if(h.bor)return gapir();
 const yet=h.kassa>=h.narx;ov.firstChild.innerHTML=`<div class="mava"><img src="safir.webp?v=1" alt="Safir Muhammad"></div><b class="mism">Safirdan maslahat</b><p class="mizo">${h.yil?'Bu yil maslahat oldingiz. Keyingisi kelasi yil.':yet?'Yiliga faqat 1 marta. Shu savolga ishlatasizmi?':`Narxi ${h.narx} mln, kassada esa yetmaydi.`}</p>${h.yil||!yet?'':`<button class="next" id="mo" style="animation:none">Eshitaman · ${h.narx} mln</button>`}<button class="ghost" id="my" style="width:100%;margin-top:9px">${h.yil||!yet?'Yopish':'Hozir emas'}</button>`;
 ov.querySelector('#my').onclick=yop;const o=ov.querySelector('#mo');if(o)o.onclick=()=>{if(h.pul(h.narx))gapir()}};
[...MASL].forEach((m,i)=>m.fid=i);const KF=['raqib','xodim','shikoyat','narx','hamkor','ekran','reklama','pul','sust','yangi','mijoz','umum'];MASLK.forEach(m=>m.fid=KF.indexOf(m.id));
})();
