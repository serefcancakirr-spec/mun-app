/** Kriz oyunu. Bütün yer ve olaylar hayalîdir. */
export type Meter = 'halk' | 'dost' | 'kasa'
export const meters: [Meter, string][] = [['halk', 'Halkın güvenliği'], ['dost', 'Ülkeler arası güven'], ['kasa', 'Eldeki kaynak']]
export type Effect = [number, number, number]
export interface Option { text: string; en?: boolean; eff: Effect; after: string; flag?: string }
export interface Event { /** Yalnızca bu karar verildiyse gelir */ if?: string; from: string; news: string; ask: string; options: Option[] }
export interface Part { title: string; options: { text: string; en: string; points: 0 | 1 | 2; note: string }[] }
export interface Directive { news: string; parts: [Part, Part, Part] }
export type Step = { events: Event[] } | { directive: Directive }
export interface Crisis { id: string; title: string; place: string; intro: string; steps: Step[]; talk: string[] }

const o = (text: string, h: number, d: number, k: number, after: string, flag?: string): Option => ({ text, eff: [h, d, k], after, flag })
const en = (text: string, h: number, d: number, k: number, after: string): Option => ({ text, en: true, eff: [h, d, k], after })
const ev = (from: string, news: string, ask: string, options: Option[], when?: string): Event => ({ if: when, from, news, ask, options })

export const crises: Crisis[] = [
  {
    id: 'ada', title: 'Yanardağ uyanıyor', place: 'Sarne Adası', intro: '60 bin kişinin yaşadığı küçük bir adada yanardağ duman çıkarmaya başladı. Bölge Kriz Kurulu’ndasın. Kararların saatler içinde uygulanacak.',
    steps: [
      { events: [ev('Gözlemevi', 'Yer sarsıntıları bir günde üç katına çıktı. Bilim insanları üç gün içinde patlama ihtimalini yüzde 40 görüyor.', 'İlk kararın ne?', [
        o('Bütün adayı şimdi boşaltalım', 12, 0, -14, 'Tahliye başladı. Pahalı ve zor, ama insanlar yola çıktı.', 'bosalt'),
        o('Yamaçtaki köyleri boşaltalım, gemileri hazır tutalım', 7, 3, -6, 'En tehlikeli bölge boşalıyor. Gerisi için plan hazır.', 'kismi'),
        o('Bir gün daha ölçüm bekleyelim', -8, 0, 2, 'Bilgi arttı, ama halk ne olacağını bilmeden bekliyor.', 'bekle')])] },
      { events: [
        ev('Liman müdürü', '20 bin kişi aynı anda limana geldi. Gemilere binmek için itişme var.', 'Ne yaparsın?', [
          o('Mahallelere saat verir, önce çocuklu aileleri alırım', 9, 2, -3, 'Kalabalık dağıldı. Herkes ne zaman geleceğini biliyor.'),
          o('Daha çok güvenlik görevlisi gönderirim', 1, -4, -5, 'Düzen sağlandı, ama gerginlik arttı. İnsanlar bilgi istiyordu.'),
          o('Limanı akşama kadar kapatırım', -8, -3, 2, 'İtişme bitti, tahliye de durdu.')], 'bosalt'),
        ev('Belediye başkanı', 'Gece küçük bir patlama oldu. Yollar kül altında ve 3 bin kişi köylerde kaldı.', 'Ne yaparsın?', [
          o('Ekipleri maske ve kar küreme araçlarıyla gönderirim', 9, 1, -7, 'Yollar açıldı. Köylüler sabaha karşı limana ulaştı.'),
          o('Halka evde kalmasını, pencereleri kapatmasını söylerim', 2, 0, 0, 'Kül için doğru öneri. Yine de köylerin boşaltılması gerekiyor.'),
          o('Herkes kendi aracıyla insin derim', -10, -2, 1, 'Araçlar külde kaldı. Kurtarma ekipleri yolda kalanları topluyor.')])] },
      { events: [ev('Gizli not, Talva delegesi', '“We can send twelve ships tonight. In return, we want to manage the port for one year.”', 'Nasıl cevap verirsin?', [
        o('Gemileri kabul eder, limanı ortak bir kurulun yönetmesini öneririm', 7, 6, -2, 'Talva pazarlık etti ve kabul etti. Kimse limanı tek başına almadı.', 'ortak'),
        o('Şartı kabul ederim, acelemiz var', 9, -9, 3, 'Gemiler geldi. Diğer ülkeler kararı televizyondan öğrendi ve kızdı.', 'liman'),
        o('Teklifi reddeder, başka gemi ararım', -5, 2, -5, 'İlken güçlü, ama yeni gemiler ancak yarın gelecek.')])] },
      { events: [ev('Sosyal medya', '“Adanın suyu zehirlendi!” paylaşımı bir saatte 40 bin kişiye ulaştı. Laboratuvar suyun temiz olduğunu söylüyor.', 'Ne yaparsın?', [
        o('Laboratuvar sonucunu yayımlar, bir doktora canlı yayında su içiririm', 9, 4, -2, 'Kanıtı gören insanlar sakinleşti.'),
        o('Paylaşım yapanları cezalandırırım', -4, -6, -2, 'Söylenti büyüdü. İnsanlar bir şey sakladığını düşündü.'),
        o('Cevap vermem, kendiliğinden geçer', -8, -2, 0, 'Marketlerde su kalmadı. Söylenti boşluğu doldurdu.')])] },
      { directive: { news: 'Büyük patlama bekleniyor. Kurul senden son grubu taşıyacak bir directive istiyor.', parts: [
        { title: 'Kim yapacak?', options: [{ text: 'Bölge sahil güvenliği ve ada belediyesi', en: 'The regional coast guard, together with the island council,', points: 2, note: 'Yapacak olan belli ve bu işi yapabilir.' }, { text: 'Bütün ülkeler', en: 'All countries', points: 0, note: 'Herkes derse kimse başlamaz.' }, { text: 'Kurulun kendisi', en: 'This committee', points: 1, note: 'Kurul karar verir, gemi kullanmaz. Bir ekip adı ver.' }] },
        { title: 'Ne yapacak?', options: [{ text: 'Elinden geleni', en: 'will do everything possible', points: 0, note: 'Ölçülemeyen bir iş uygulanamaz.' }, { text: 'Kalan 4 bin kişiyi Port Elin’e taşıyacak', en: 'will move the remaining 4,000 people to Port Elin', points: 2, note: 'Kaç kişi, nereye, hepsi belli.' }, { text: 'Tahliyeyi sürdürecek', en: 'will continue the evacuation', points: 1, note: 'Doğru iş, ama sayı ve yer eksik.' }] },
        { title: 'Nasıl ve ne zaman?', options: [{ text: 'Mümkün olunca', en: 'when possible.', points: 0, note: 'Süre yoksa kontrol de yok.' }, { text: 'Bu gece', en: 'tonight.', points: 1, note: 'Zaman belli, araç belli değil.' }, { text: 'Yarın 06.00’ya kadar, on iki gemiyle', en: 'by 6 a.m. tomorrow, using twelve ships.', points: 2, note: 'Saat ve araç belli.' }] }] } },
      { events: [
        ev('Ada halkı', 'Talva askerleri limanda kimlik soruyor. Ada halkı “Limanımızı geri verin” diye toplandı.', 'Ne yaparsın?', [
          o('Talva ile görüşüp limanı ortak kurula devretmesini isterim', 3, 7, -2, 'Zor bir görüşme oldu. Talva bir hafta içinde devredecek.'),
          o('Anlaşma anlaşmadır derim', -4, -7, 2, 'Kalabalık büyüdü, tahliye iki saat aksadı.'),
          o('Talva’yı hemen çıkmaya zorlarım', -5, -5, -6, 'Talva gemilerini de alıp gitti.')], 'liman'),
        ev('Havaalanı', 'Pist kül yüzünden bir saat sonra kapanacak. Yalnızca bir uçak inebilir.', 'Hangi uçağa izin verirsin?', [
          o('İlaç ve solunum cihazı taşıyan uçağa', 9, 3, -2, 'Hastane rahatladı. Cihazlar akşam kullanılmaya başladı.'),
          o('Dünya basınını getiren uçağa', -4, 3, 6, 'Haberler bağış getirdi, ama hastane ilaç bekliyor.'),
          o('Bakanları getiren uçağa', -6, 1, 0, 'Fotoğraflar çekildi. Hastanede ise solunum cihazı sırası var.')])] },
      { events: [ev('Port Elin belediyesi', 'Tahliye edilenler okullarda kalıyor. Yerel aileler “Çocuklarımız nerede okuyacak?” diye soruyor.', 'Ne önerirsin?', [
        o('Okulu iki vardiya yapar, iki grubun çocuklarını birlikte okuturum', 6, 8, -5, 'İlk gün karışıktı. Üçüncü gün çocuklar birlikte top oynuyordu.'),
        o('Tahliye edilenleri şehir dışında bir kampa taşırım', -3, -4, -6, 'Okullar boşaldı, ama kamp hastaneye uzak.'),
        o('Yerel ailelerden sabır isterim', -2, -6, 1, 'Bir hafta idare etti. Sonra protestolar başladı.')])] },
      { events: [ev('Basın odası', 'Kriz yatışıyor. Kurulun ortak açıklamasının ilk cümlesini sen yazacaksın.', 'Hangisini seçersin?', [
        en('We thank the people of Sarne, and we will publish a full report on what we did well and what we did not.', 5, 8, -1, 'Açık sözlü bir cümle. Halk da komşular da güvendi.'),
        en('Everything was under control at all times.', -3, -7, 1, 'Limandaki görüntüleri herkes hatırlıyordu. Kimse inanmadı.'),
        en('Other countries were too slow to help.', 0, -10, 0, 'Doğru payı olabilir, ama bir sonraki krizde o ülkelere yine ihtiyacın olacak.')])] },
    ],
    talk: ['Kesin bilgi olmadan ne zaman harekete geçmek gerekir?', 'Yardım eden bir ülkenin karşılık istemesi doğru mu?', 'Söylentiyi durdurmanın en iyi yolu ne?'],
  },
  {
    id: 'kesinti', title: 'Işıklar söndü', place: 'Orvel', intro: 'Kışın ortasında Orvel’in elektriği bir anda kesildi. Dışarısı eksi 12 derece. Nedeni bilinmiyor. Kurul gece yarısı toplandı.',
    steps: [
      { events: [ev('Enerji bakanlığı', 'Yedek üretim, şehrin yalnızca üçte birine yetiyor. Nereye vereceğimizi şimdi söylemeniz gerek.', 'Elektriği önce nereye verirsin?', [
        o('Hastanelere, ısınma merkezlerine ve su pompalarına', 11, 2, -3, 'Evler karanlık, ama herkesin gidebileceği sıcak bir yer var.', 'merkez'),
        o('Sırayla her mahalleye iki saat', 3, 3, -3, 'Adil göründü. Hastaneler ise jeneratöre geçti ve yakıtları azalıyor.', 'sira'),
        o('Önce fabrikalara, ekonomi durmasın', -10, -3, 8, 'Üretim sürdü. Isınamayan aileler fotoğraf paylaşmaya başladı.', 'fabrika')])] },
      { events: [ev('Siber güvenlik ekibi', 'Sistemde yabancı bir yazılım bulundu. Kimin koyduğu belli değil. Bir gazeteci “Komşunuz Nerim mi yaptı?” diye soruyor.', 'Ne dersin?', [
        o('Kanıt toplanıyor, kimseyi suçlamıyoruz derim', 2, 8, 0, 'Nerim teşekkür etti ve uzman göndermeyi önerdi.', 'sakin'),
        o('Büyük ihtimalle Nerim derim', -2, -13, 1, 'Nerim büyükelçisini geri çağırdı. Kanıt hâlâ yok.', 'sucla'),
        o('Soruyu cevapsız bırakırım', -1, -4, 0, 'Gazete “Kurul bir şey saklıyor” diye yazdı.')])] },
      { events: [
        ev('Merkez hastanesi', 'Isınma merkezleri doldu. Yaşlılar merdivenlerde oturuyor.', 'Ne yaparsın?', [
          o('Okulları ve otelleri de açar, otobüs kaldırırım', 9, 3, -7, 'İki saat içinde 60 yeni sıcak nokta açıldı.'),
          o('Yalnızca çocukları ve yaşlıları alırım', 3, -2, -1, 'Yer açıldı, ama aileler bölündü.'),
          o('Halktan komşusunu eve almasını isterim', 4, 4, 1, 'Binlerce kişi kapısını açtı. Yine de herkese yetmedi.')], 'merkez'),
        ev('Merkez hastanesi', 'Jeneratörün yakıtı dört saat sonra bitiyor. Yoğun bakımda 45 hasta var.', 'Ne yaparsın?', [
          o('Şehirdeki bütün yakıtı hastanelere yönlendiririm', 10, 0, -6, 'Yakıt on beş dakika kala yetişti.'),
          o('Hastaları komşu şehre taşırım', 2, 3, -8, 'Hepsi ulaştı, ama buzlu yolda çok zor bir gece oldu.'),
          o('Elektriğin gelmesini beklerim', -14, -3, 0, 'Doktorlar elle solunum desteği verdi. Bir daha böyle bir gece istemiyorlar.')])] },
      { events: [ev('Gizli not, Nerim delegesi', '“Our power line can reach you by morning. But our parliament wants a public thank-you.”', 'Nasıl cevap verirsin?', [
        o('Kabul eder, açıklamayı iki ülke birlikte yapalım derim', 9, 8, -3, 'Sabah hat bağlandı. Ortak fotoğraf iki ülkede de manşet oldu.'),
        o('Yardımı alır, teşekkür konusunu sonra konuşuruz derim', 7, -4, -2, 'Elektrik geldi, Nerim’de ise kırgınlık başladı.'),
        o('Yardıma ihtiyacımız yok derim', -10, -5, 2, 'Gurur korundu. Şehir bir gece daha soğukta kaldı.')])] },
      { directive: { news: 'Aynı saldırı yeniden olabilir. Kurul senden sistemi koruyacak bir directive istiyor.', parts: [
        { title: 'Kim yapacak?', options: [{ text: 'İnternetteki gönüllüler', en: 'Volunteers on the internet', points: 0, note: 'Kritik bir sisteme kimin girdiğini bilmen gerekir.' }, { text: 'Enerji bakanlığı ve bağımsız uzmanlar', en: 'The energy ministry, with independent experts,', points: 2, note: 'Yetkili kurum ve tarafsız göz bir arada.' }, { text: 'Enerji bakanlığı', en: 'The energy ministry', points: 1, note: 'Yetkili, ama kendi hatasını görmesi zor olabilir.' }] },
        { title: 'Ne yapacak?', options: [{ text: 'Bütün santral sistemlerini denetleyip açıkları kapatacak', en: 'will check every power plant system and fix the weak points', points: 2, note: 'Hem iş hem kapsam belli.' }, { text: 'Güvenliği artıracak', en: 'will improve security', points: 1, note: 'Yön doğru, ama ne yapılacağı açık değil.' }, { text: 'Saldırganı bulup intikam alacak', en: 'will find the attackers and take revenge', points: 0, note: 'Kimin yaptığı bilinmiyor ve bu, elektriği geri getirmez.' }] },
        { title: 'Nasıl ve ne zaman?', options: [{ text: 'En kısa sürede', en: 'as soon as possible.', points: 0, note: 'Herkes “en kısa”yı farklı anlar.' }, { text: 'Bir hafta içinde, sonucu kurula raporlayarak', en: 'within one week, and report the results to this committee.', points: 2, note: 'Süre var, hesap verme de var.' }, { text: 'Bir hafta içinde', en: 'within one week.', points: 1, note: 'Süre iyi. Sonucu kimin göreceği eksik.' }] }] } },
      { events: [
        ev('Nerim hükûmeti', 'Uzman raporu geldi: Yazılımı Nerim koymamış. Nerim halkı resmî bir özür bekliyor.', 'Ne yaparsın?', [
          o('Açıkça özür diler, ortak siber ekip kurmayı öneririm', 1, 12, -2, 'Zor bir konuşmaydı. Nerim büyükelçisi ertesi gün geri döndü.'),
          o('Haberi küçük bir notla düzeltirim', 0, -5, 0, 'Not kimsenin dikkatini çekmedi, Nerim’in ise çekti.'),
          o('Şüphelenmekte haklıydık derim', -1, -11, 0, 'İki ülke arasındaki tren seferleri durdu.')], 'sucla'),
        ev('Mahalle temsilcileri', 'Zengin mahallelere elektrik daha erken gelmiş. Elimizde saatleri gösteren bir liste var.', 'Ne yaparsın?', [
          o('Listeyi doğrular, yeni sırayı herkesin görebileceği biçimde yayımlarım', 5, 7, -2, 'Sıra yayımlanınca öfke azaldı. Teknik nedenler de anlaşıldı.'),
          o('Teknik bir zorunluluktu derim', -2, -6, 0, 'Belki doğruydu, ama kimse kanıt görmedi.'),
          o('Listeyi kimin sızdırdığını araştırırım', -3, -8, -2, 'Konu elektrikten çıktı, sızıntıya döndü.')])] },
      { events: [ev('Maliye bakanlığı', 'Elektrik geri geldi. Kalan parayla yalnızca bir büyük iş yapılabilir.', 'Parayı nereye ayırırsın?', [
        o('Hastane ve okullara yedek güneş paneli', 8, 3, -8, 'Bir sonraki kesintide en önemli yerler ayakta kalacak.'),
        o('Donan evlerin borularını onarmaya', 7, 4, -7, 'Bin aile evine döndü. Yedek sistem için para kalmadı.'),
        o('Hiçbirine, parayı saklarım', -5, -4, 7, 'Kasa dolu. Boruları patlayan aileler ise belediyenin önünde.')])] },
      { events: [ev('Basın odası', 'Kurulun kapanış açıklamasını yazıyorsun.', 'Hangi cümleyle başlarsın?', [
        en('The system failed, people helped each other, and we will now fix the system.', 4, 8, 0, 'Hem hatayı hem dayanışmayı söyledi. Cümle duvarlara yazıldı.'),
        en('No one could have predicted this.', -2, -5, 0, 'Bir mühendis iki yıl önceki uyarı raporunu paylaştı.'),
        en('We ask everyone to forget this night.', -3, -6, 0, 'Kimse unutmadı. İnsanlar ne öğrenildiğini duymak istiyordu.')])] },
    ],
    talk: ['Kaynak yetmediğinde “adil” ne demektir?', 'Kanıt yokken basına ne söylenmeli?', 'Bir ülke yanlış suçladığı ülkeden nasıl özür dilemeli?'],
  },
  {
    id: 'bogaz', title: 'Boğaz kapandı', place: 'Lunar Boğazı', intro: 'Dev bir tanker dar bir boğazda karaya oturdu. 200 gemi bekliyor ve denize petrol sızıyor. Kurul, kıyı ülkelerinin temsilcilerinden oluşuyor.',
    steps: [
      { events: [ev('Sahil güvenlik', 'Gövdede bir çatlak var. Petrol yavaşça yayılıyor. Aynı anda iki iş için yeterli ekibimiz yok.', 'Önce ne yapılsın?', [
        o('Sızıntı bariyerle çevrilsin', 10, 3, -5, 'Petrolün büyük kısmı geminin etrafında kaldı.', 'bariyer'),
        o('Gemi hemen çekilsin, boğaz açılsın', -8, 2, 6, 'Çekme sırasında çatlak büyüdü. Gemi yerinden oynadı, petrol de yayıldı.', 'cek'),
        o('Önce mürettebat tahliye edilsin', 7, 5, -3, '24 denizci karaya çıktı. Sızıntı bu arada kıyıya yaklaştı.', 'ekip')])] },
      { events: [ev('Gemi şirketi', '“The weather caused this. We will not pay.” Gemi kayıtları ise kaptanın hız sınırını aştığını gösteriyor.', 'Ne yaparsın?', [
        o('Kayıtları güvene alır, bağımsız inceleme isterim', 1, 6, 3, 'Şirket geri adım attı ve ilk ödemeyi kabul etti.', 'inceleme'),
        o('Kaptanı basına suçlu ilan ederim', -2, -5, -3, 'Avukatlar devreye girdi. İnceleme aylarca uzayabilir.'),
        o('Şirketle tartışmam, temizliği biz öderiz', 4, 1, -11, 'Temizlik hızlandı. Balıkçılar ise “Neden biz ödüyoruz?” diyor.')])] },
      { events: [
        ev('Balıkçılar birliği', 'Petrol balık yuvalarına ulaştı. 900 ailenin geçimi durdu.', 'Ne yaparsın?', [
          o('Balıkçıları temizlik için ücretle işe alırım', 9, 5, -7, 'Denizi en iyi bilenler çalışmaya başladı. Eve de ekmek girdi.'),
          o('Balık avını yasaklar, zararı sonra konuşuruz derim', 2, -5, 0, 'Sağlık için gerekliydi, ama aileler ne yiyeceğini soruyor.'),
          o('Balıkların güvenli olduğunu söylerim', -12, -4, 2, 'İki kişi hastaneye kaldırıldı. Açıklamanı geri aldın.')], 'cek'),
        ev('Bekleyen gemiler', 'Sıradaki gemilerden birinde bozulmak üzere olan aşılar var. Başka bir kaptan da para teklif edip öne geçmek istiyor.', 'Boğaz tek şerit açılınca kim geçsin?', [
          o('Önce ilaç ve gıda, sonra geliş sırasına göre', 8, 6, -1, 'Kural herkes için aynıydı. Kimse itiraz etmedi.'),
          o('Geliş sırasına göre, istisna yok', -4, 3, 0, 'Basit bir kural. Ama aşıların yarısı bozuldu.'),
          o('En çok ödeyen', -7, -10, 9, 'Kasa doldu. Haber bir saat içinde bütün gazetelerdeydi.')])] },
      { events: [ev('Gizli not, Vesna delegesi', '“Our tugboats are the strongest in the region. We will help if you stop asking about our old ships.”', 'Nasıl cevap verirsin?', [
        o('Yardımı bu konudan ayırmayı öneririm: önce boğaz, sonra gemi kuralları', 6, 5, 0, 'Vesna düşündü ve kabul etti. İki konu ayrı masalarda konuşulacak.'),
        o('Kabul eder, kimseye söylemem', 7, -9, 3, 'Römorkörler geldi. Not iki gün sonra basına sızdı.', 'gizli'),
        o('Notu kurulda yüksek sesle okurum', -3, -7, -3, 'Vesna salonu terk etti. Römorkörleri de gitti.')])] },
      { directive: { news: 'Fırtına 36 saat sonra geliyor. Kurul senden gemiyi kurtaracak bir directive istiyor.', parts: [
        { title: 'Kim yapacak?', options: [{ text: 'Üç kıyı ülkesinin sahil güvenliği, ortak komutayla', en: 'The coast guards of the three coastal states, under one joint command,', points: 2, note: 'Kimin yöneteceği de belli.' }, { text: 'Üç kıyı ülkesinin sahil güvenliği', en: 'The coast guards of the three coastal states', points: 1, note: 'Doğru ekip. Emri kimin vereceği eksik.' }, { text: 'En yakın gemi', en: 'The nearest ship', points: 0, note: 'En yakın gemide gerekli ekip olmayabilir.' }] },
        { title: 'Ne yapacak?', options: [{ text: 'Durumu izleyecek', en: 'will watch the situation', points: 0, note: 'Fırtına beklemez. İzlemek bir çözüm değildir.' }, { text: 'Gemideki petrolü boşaltacak', en: 'will remove the oil', points: 1, note: 'Çok önemli bir adım. Gemi ne olacak?' }, { text: 'Önce petrolü boşaltacak, sonra gemiyi yüzdürecek', en: 'will first remove the oil and then refloat the ship', points: 2, note: 'Sıra da doğru: Hafifleyen gemi daha kolay yüzer.' }] },
        { title: 'Nasıl ve ne zaman?', options: [{ text: 'Çok hızlı biçimde', en: 'very quickly.', points: 0, note: 'Hız bir süre değildir.' }, { text: '30 saat içinde, sekiz römorkörle', en: 'within 30 hours, using eight tugboats.', points: 2, note: 'Fırtınadan önce biter, araçlar da belli.' }, { text: '48 saat içinde', en: 'within 48 hours.', points: 1, note: 'Süre var, ama fırtına 36 saat sonra geliyor!' }] }] } },
      { events: [
        ev('Son dakika', 'Vesna ile gizli anlaşman gazetelerde. Üç ülke toplantıyı terk etmekle tehdit ediyor.', 'Ne yaparsın?', [
          o('Anlaşmayı açıklar, neden yaptığımı anlatır, incelemeyi başlatırım', 0, 9, -1, 'Kızgınlardı, ama salonda kaldılar.'),
          o('Notun sahte olduğunu söylerim', -2, -13, 0, 'Vesna notun aslını yayımladı.'),
          o('Boğazı kurtardı, gerisi önemsiz derim', 1, -7, 1, 'Bir kısmı hak verdi. Güven ise eskisi gibi değil.')], 'gizli'),
        ev('Okul öğrencileri', 'Binlerce öğrenci sahilde kuş temizlemek istiyor. Uzmanlar petrolün cilde zararlı olduğunu söylüyor.', 'Ne dersin?', [
          o('Eğitim ve eldiven verir, yetişkinlerle güvenli işlere yönlendiririm', 6, 6, -4, 'Öğrenciler besin hazırladı ve kuşları kaydetti. Kimse zarar görmedi.'),
          o('Sahili herkese kapatırım', 3, -4, -1, 'Güvenli bir karar. İnsanlar yine de dışarıda kaldığını hissetti.'),
          o('Gelen herkes başlasın derim', -9, 3, 1, 'İyi niyetli bir gündü. Akşam 40 kişi ciltte yanıkla hastaneye gitti.')])] },
      { events: [ev('Boğaz idaresi', 'Boğaz açıldı. Böyle bir kaza bir daha olmasın diye tek bir kural getirilecek.', 'Hangisini önerirsin?', [
        o('Büyük gemilere kılavuz kaptan şartı', 8, 4, -3, 'Kaptanlar yerel bilgiden yararlanacak. Ülkeler maliyeti paylaştı.'),
        o('Bütün tankerlere yasak', 6, -8, -9, 'Deniz güvende, ama iki ülke yakıtını başka yoldan getirmek zorunda.'),
        o('Yeni kural gerekmez', -8, -3, 4, 'Bir ay sonra başka bir gemi aynı noktada kıl payı kurtuldu.')])] },
      { events: [ev('Basın odası', 'Kurul adına son cümleyi sen söyleyeceksin.', 'Hangisini seçersin?', [
        en('The strait is open, the cleaning continues, and those responsible will pay.', 5, 6, 3, 'Üç kısa bilgi, üç net söz. Gazeteler cümleyi aynen bastı.'),
        en('The sea is as clean as before.', -7, -6, 0, 'Balıkçılar ertesi gün petrollü ağlarını gösterdi.'),
        en('We saved world trade.', -2, -4, 2, 'Kıyıdaki aileler kendilerinden söz edilmediğini fark etti.')])] },
    ],
    talk: ['Doğa mı, ticaret mi? İkisi birden korunabilir mi?', 'Bir kazanın bedelini kim ödemeli?', 'Gizli anlaşma hiç kabul edilebilir mi?'],
  },
]
export const crisisEndings: Record<string, { title: string; text: string }> = {
  tam: { title: 'Soğukkanlı lider', text: 'Halkı korudun, ülkeleri bir arada tuttun ve kaynakları tüketmedin.' },
  denge: { title: 'Krizi atlattın', text: 'Zor seçimler yaptın ve kurul ayakta kaldı. Bir iki alan yıprandı.' },
  bedel: { title: 'Ağır bedel', text: 'Kriz bitti, ama bir alan çok zayıfladı. Onu toparlamak uzun sürecek.' },
  coktu: { title: 'Kriz büyüdü', text: 'Bir alan tamamen tükendi ve kurul dağıldı. Kararlarına bakıp yeniden dene.' },
}
/** Kriz komitesinin kelimeleri */
export const crisisWords: [string, string][] = [
  ['Crisis update', 'Oturum sırasında gelen yeni haber. Durumu bir anda değiştirir.'], ['Directive', 'Kriz komitesinin kısa ve hızlı kararı. Kim, ne, nasıl sorularını cevaplar.'], ['Communiqué', 'Komitenin dışarıya, örneğin başka bir ülkeye gönderdiği mesaj.'], ['Press release', 'Komitenin halka ve basına açıklaması.'], ['Backroom', 'Haberleri hazırlayan ve kararların sonucunu belirleyen ekip.'], ['Crisis note', 'Delegenin backroom’a ya da başka bir delegeye yazdığı özel not.']]
