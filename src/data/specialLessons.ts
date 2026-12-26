import type { Detail } from './details'
import type { Lesson } from './lessons'
import { moreDetails, moreLessons } from './moreLessons'

const munbu: [string, string] = ['MUNBU 2026 Rules of Procedure, 54. madde', 'https://munbu.bilkent.edu.tr/wp-content/uploads/2026/01/MUNBU26_ROP.pdf']
const bmun: [string, string] = ['Berkeley MUN, US Senate Procedure Guide', 'https://static1.squarespace.com/static/570188467da24f6f704584be/t/63265b5725fedb7e44c4ac31/1663458135479/Senate+Procedure+Guide.pdf']
const senate: [string, string] = ['ABD Senatosu, yetkiler ve usul', 'https://www.senate.gov/about/powers-procedures.htm']
const rome: [string, string] = ['Vikipedi, Senate of the Roman Republic (başlangıç için)', 'https://en.wikipedia.org/wiki/Senate_of_the_Roman_Republic']

/** Senato ve kriz komitelerinin dersleri. Usul derslerinden ayrı durur, herkesin ders sayısına katılmaz. */
const first: Lesson[] = [
  {
    id: 'kriz', special: 'kriz', title: 'Kriz komitesi nasıl işler?', goal: 'Kriz komitesinde ne yapacağını ve haberlerin nereden geldiğini bileceksin.', sources: [munbu],
    body: [
      'Kriz komitesinde çoğu zaman bir ülkeyi değil, bir kişiyi temsil edersin: bir bakan, general, danışman ya da iş insanı. Söylediklerin o kişinin çıkarına ve bilgisine uymalı.',
      'Oturum sürerken yeni haberler gelir. Liman kapanır, bir belge sızar, bir ordu harekete geçer. Bu haberlere crisis update denir ve planını değiştirmen gerekebilir.',
      'Haberleri backroom hazırlar. Bu ekip senin gönderdiğin emirleri okur, işe yarayıp yaramadığına karar verir ve sonucu yeni bir haberle duyurur.',
      'Uzun bir karar yazılmaz. Onun yerine kısa emirler yazılır, bunlara directive denir. Biri geçince hemen uygulanır ve olaylar yeniden değişir.',
      'Ortak kriz komitesinde, yani JCC’de, iki ya da daha çok komite aynı olayın farklı taraflarındadır. Bir odada alınan karar öbür odaya haber olarak gider.',
    ],
    words: [['Crisis update', 'Oturum sırasında gelen yeni haber.'], ['Backroom', 'Haberleri yazan ve emirlerin sonucunu belirleyen ekip.'], ['Portfolio powers', 'Karakterinin tek başına kullanabildiği yetkiler.'], ['Cabinet', 'Aynı tarafın yöneticilerinden oluşan küçük kurul.'], ['Joint Crisis Committee (JCC)', 'Birbirini etkileyen kriz komiteleri.']],
    example: { title: 'Bir saat nasıl geçer?', lines: ['Haber gelir: “Başkentte elektrik kesildi.”', 'Kurul sırayla konuşur, herkes bir öneri söyler.', 'Enerji bakanı kendi ekibine gizli bir emir yollar.', 'Üç kişi birlikte bir komite directive’i yazar, kurul kabul eder.', 'Backroom sonucu duyurur: “Hastanelere elektrik verildi, ama halk sokakta.”'], note: 'Olay hayalîdir. Her haber yeni bir soruyla biter, komite böyle ilerler.' },
    mistake: { wrong: 'Haber gelince “Bu konuda bir karar yazalım” deyip bir saat madde tartışmak.', right: 'Önce acil olanı kısa bir directive’le çözmek, ayrıntıyı sonraya bırakmak.' },
    todo: { text: 'Kriz oyununda haberlerin nasıl geldiğini gör. On dakika sürer, yanlış karar vermekten çekinme.', href: '#oyun/kriz', link: 'Bir kriz dene' },
    questions: [
      { q: 'Savunma bakanısın. Kimi temsil edersin?', options: ['Bakanın kendisini, yetkileri ve çıkarlarıyla', 'BM’yi', 'Kendi fikirlerini'], answer: 0, why: 'Kriz komitesinde bir kişiyi canlandırırsın.' },
      { q: 'Emrinin işe yarayıp yaramadığına kim karar verir?', options: ['En çok konuşan delege', 'Backroom', 'Danışman öğretmenin'], answer: 1, why: 'Sonuçları backroom belirler ve haberle duyurur.' },
      { q: 'Oturumun ortasında yeni bir haber geldi. İlk iş ne?', options: ['Eski planı aynen sürdürmek', 'Uzun bir karar yazmak', 'Neyin acil olduğunu bulmak'], answer: 2, why: 'Haber planı değiştirebilir, önce acil olanı ayır.' },
    ],
  },
  {
    id: 'directive', special: 'kriz', title: 'Directive ve kriz notu yazmak', goal: 'Backroom’un soru sormadan uygulayabileceği bir emir yazabileceksin.', sources: [munbu],
    body: [
      'Directive bir emirdir: kim, neyi, nasıl ve ne zaman yapacak? Bunlardan biri eksikse ekip uygulayamaz ya da boşluğu senin istemediğin gibi doldurur.',
      'Kişisel directive yalnızca kendi yetkini kullanır. Oylanmaz ve gizli kalabilir. Enerji bakanı santrale emir verebilir, ama orduyu yürütemez.',
      'Ortak directive’de birkaç kişi yetkilerini birleştirir. Kaç imza gerektiği konferansa göre değişir, iki ya da üç olabilir. O da oylanmaz.',
      'Komite directive’i bütün kurulun gücünü kullanır ve kurulun onayını ister. Bazı konferanslarda çoğunluk yeter, bazılarında herkesin kabul etmesi beklenir.',
      'Kriz notu, karakterinin gizli planı için backroom’a yazdığın kısa mektuptur. Communiqué başka bir devlete ya da gruba, press release ise halka gider.',
    ],
    words: [['Personal directive', 'Kendi yetkinle verdiğin, oylanmayan emir.'], ['Joint directive', 'Birkaç kişinin birlikte verdiği emir.'], ['Committee directive', 'Bütün kurulun kabul ettiği emir.'], ['Crisis note', 'Backroom’a yazılan gizli mektup.'], ['Communiqué', 'Dışarıdaki birine gönderilen resmî mesaj.'], ['Press release', 'Halka ve basına yapılan açıklama.']],
    example: { title: 'Zayıf emir, iyi emir', en: true, lines: ['Weak: Send help to the port.', 'Strong: I order the Coast Guard to move four rescue boats from the northern base to the port by 18:00 tonight.', 'Strong: The boats will carry medical teams and will not enter the military zone.', 'Strong: If the harbour is blocked, they will land at the fishing pier.'], note: 'İyi emirde kim, ne, nereden, ne zaman ve olmazsa ne yapılacağı yazılı.' },
    mistake: { wrong: '“Düşmanı yok et” gibi büyük ve belirsiz bir emir göndermek.', right: 'Yetkine uyan küçük bir adımı bütün ayrıntısıyla yazmak ve sonucuna göre ikincisini göndermek.' },
    todo: { text: 'Yaz sayfasında soruları cevapla, directive’in kendiliğinden kurulsun. Eksik kalan parçayı sana söyler.', href: '#yaz', link: 'Directive yaz' },
    questions: [
      { q: 'Hangi directive oylanmaz?', options: ['Kişisel directive', 'Komite directive’i', 'Hiçbiri, hepsi oylanır'], answer: 0, why: 'Kişisel directive yalnızca senin yetkini kullanır.' },
      { q: 'Halkı sakinleştirmek istiyorsun. Hangisini yazarsın?', options: ['Crisis note', 'Press release', 'Personal directive'], answer: 1, why: 'Press release halka ve basına yapılan açıklamadır.' },
      { q: '“Send soldiers to the border.” Bu emirde en çok ne eksik?', options: ['Daha sert bir fiil', 'Bir teşekkür cümlesi', 'Hangi birlik, ne zaman, ne yapmak için'], answer: 2, why: 'Belirsiz emri backroom kendi istediği gibi yorumlar.' },
    ],
  },
  {
    id: 'senato', special: 'senato', title: 'Senatoda ne olur?', goal: 'Senatör rolünü, partileri ve oturumun akışını bileceksin.', sources: [senate, bmun],
    body: [
      'Senato komitesinde ülke yerine bir senatörü temsil edersin. ABD Senatosu’nda her eyaletin iki senatörü vardır, toplam 100 kişidir. Senin iki pusulan var: partin ve eyaletin.',
      'Partiler kendi aralarında toplanıp ortak bir çizgi belirler. Buna party caucus denir. Partinin lideri görüşmeleri yürütür, whip ise oyları sayar ve arkadaşlarını ikna eder.',
      'Çıkardığınız metin karar değil, yasa tasarısıdır: bill. BM kararı ülkelere çağrı yapar, yasa ise “yapılacaktır” der.',
      'Karşı partiden oy almadan çoğu tasarı ilerlemez. İki partinin birlikte desteklediği işe bipartisan denir ve senatoda en değerli şey budur.',
      'Gerçek Senato’da konuşma süresi çoğu zaman sınırsızdır. MUN’da ise süre konur. Kuralların ne kadarının uygulanacağını konferansın kılavuzu söyler.',
    ],
    words: [['Senator', 'Bir eyaleti temsil eden üye.'], ['Majority leader', 'En çok sandalyesi olan partinin lideri.'], ['Whip', 'Parti içinde oyları sayan ve toplayan senatör.'], ['Party caucus', 'Bir partinin kendi içindeki toplantısı.'], ['Bipartisan', 'İki partinin de desteklediği.'], ['Bill', 'Yasa tasarısı.']],
    example: { title: 'Aynı konu, iki senatör', lines: ['Konu: güneş enerjisine destek.', 'Tarım eyaletinin senatörü çiftçiye gelir getirecek bir madde ister.', 'Petrol çıkarılan bir eyaletin senatörü işini kaybedecek işçiler için eğitim ister.', 'İkisi aynı tasarıya iki madde koyar, tasarı iki partiden de oy alır.'], note: 'Örnek hayalîdir. Partiler kadar eyaletin geçim kaynağı da oyu belirler.' },
    mistake: { wrong: '“ABD bu konuda şöyle düşünüyor” demek.', right: '“Eyaletimdeki çiftçiler için…” demek. Senatör ülke adına değil, seçmenleri adına konuşur.' },
    todo: { text: 'Senatörünü seç ve hangi eyaleti temsil ettiğini, son yıllarda neye oy verdiğini bul.', href: '#arastir', link: 'Senatörünü araştır' },
    questions: [
      { q: 'Senatör kimin adına konuşur?', options: ['BM adına', 'Eyaletindeki seçmenler adına', 'Bütün dünya adına'], answer: 1, why: 'Her senatör bir eyaletten seçilir.' },
      { q: 'Whip ne yapar?', options: ['Oyları sayar ve toplar', 'Oturumu yönetir', 'Tasarıyı veto eder'], answer: 0, why: 'Whip, partisinin oylarının tam olmasını sağlar.' },
      { q: 'Tasarın yalnızca kendi partinden destek alıyor. Ne yaparsın?', options: ['Olduğu gibi oylatırım', 'Konuyu değiştiririm', 'Karşı partinin isteyeceği bir madde eklerim'], answer: 2, why: 'İki partinin de kazandığı tasarı daha kolay geçer.' },
    ],
  },
  {
    id: 'tasari', special: 'senato', title: 'Yasa tasarısı ve oylama', goal: 'Bir tasarının bölümlerini yazabilecek ve kaç oy gerektiğini hesaplayabileceksin.', sources: [senate, bmun],
    body: [
      'Tasarı kısa bir amaç cümlesiyle başlar, sonra yasalaştırma cümlesi gelir. Ardından numaralı bölümler yazılır: kısa ad, bulgular, yapılacak iş, para ve başlangıç tarihi.',
      'Bölümlerde “shall” kullanılır: “The Secretary shall establish…” Bu kelime görevin zorunlu olduğunu söyler. “May” ise izin verir, zorlamaz.',
      'Gerçek Senato’da tartışmayı bitirmek için çoğu işte 60 oy gerekir. Buna cloture denir. Tartışmayı uzatarak oylamayı engellemeye filibuster denir.',
      'Tartışma bitince yasa için salt çoğunluk yeter. Oylar eşitse başkan yardımcısı belirler. Anlaşmalarda ve başkanın vetosunu aşmakta üçte iki aranır.',
      'Gerçekte tasarının Temsilciler Meclisi’nden de geçmesi ve başkanın imzalaması gerekir. MUN’da bu adımlar çoğunlukla atlanır ya da kısaca canlandırılır.',
    ],
    words: [['Enacting clause', 'Tasarıyı yasa yapan sabit giriş cümlesi.'], ['Shall', '“Yapacaktır.” Zorunlu görev.'], ['Cloture', 'Tartışmayı bitirme oylaması.'], ['Filibuster', 'Tartışmayı uzatarak oylamayı engellemek.'], ['Yea / Nay', 'Evet / hayır oyu.'], ['Amendment', 'Tasarıda değişiklik önerisi.']],
    example: { title: 'Kısa bir tasarı', en: true, lines: ['A BILL to protect drinking water in rural schools.', 'SECTION 1. This Act may be cited as the “Safe School Water Act”.', 'SEC. 2. The Secretary shall test the water of every rural public school once a year.', 'SEC. 3. There is authorized to be appropriated $50,000,000 for this purpose.', 'SEC. 4. This Act shall take effect 180 days after enactment.'], note: 'Örnek uydurmadır. Kim yapacak, ne yapacak, parası ne kadar ve ne zaman başlayacak, hepsi yazılı.' },
    mistake: { wrong: 'Bölüme “Encourages all member states…” diye başlamak.', right: '“The Secretary shall…” yazmak. Tasarı çağrı yapmaz, görev verir.' },
    todo: { text: 'Yaz sayfasında tasarını bölüm bölüm kur. Giriş cümlesi ve numaralar kendiliğinden gelir.', href: '#yaz', link: 'Tasarını yaz' },
    questions: [
      { q: 'Tasarıyı 54 senatör destekliyor, ama tartışma bitmiyor. Neden oylanamıyor?', options: ['Cloture için 60 oy gerekiyor', '54 çoğunluk değil', 'Başkan veto etti'], answer: 0, why: 'Yasa için 54 yeter, tartışmayı bitirmek için yetmez.' },
      { q: 'Oylama 50’ye 50 bitti. Kim belirler?', options: ['Kimse, yarın yeniden oylanır', 'Başkan yardımcısı', 'Çoğunluk lideri'], answer: 1, why: 'Eşitlikte ABD başkan yardımcısı oy verir.' },
      { q: 'Hangisi tasarı diline uyar?', options: ['Calls upon all states to test water', 'We think water is important', 'The Secretary shall test the water every year'], answer: 2, why: 'Görevi kimin yapacağı ve zorunlu olduğu yazılı.' },
    ],
  },
  {
    id: 'roma', special: 'roma', title: 'Roma Senatosu', goal: 'Tarihî bir senatoda nasıl konuşup nasıl karar alacağını bileceksin.', sources: [rome],
    body: [
      'Roma Senatosu, Cumhuriyet döneminin en saygın kuruludur. Üyeleri çoğunlukla eski görevlilerdi. Bu komitede bir senatörü canlandırırsın ve komitenin geçtiği yılda kalırsın.',
      'Toplantıyı çoğunlukla iki konsülden biri yönetirdi. Konuyu o açar, sonra senatörlere tek tek fikrini sorardı. Önce en saygın üyeler konuşurdu, genç üyelere sıra geç gelirdi.',
      'Oylama yürüyerek yapılırdı. Senatörler destekledikleri kişinin yanına geçerdi. Buna discessio denir.',
      'Senatonun kararına senatus consultum denir. Kâğıt üstünde tavsiyeydi, ama görevliler çoğu zaman ona uyardı. Halk tribünü ise bir kararı vetosuyla durdurabilirdi.',
      'Komiteler bu düzeni sadeleştirir. Tarihî senato çoğu zaman kriz komitesi gibi işler: haber gelir, gizli notlar yazılır, ittifaklar bozulur. Kılavuzuna bak.',
    ],
    words: [['Consul', 'Bir yıllığına seçilen iki en yüksek görevliden biri.'], ['Senatus consultum', 'Senatonun kararı.'], ['Discessio', 'Taraf değiştirerek yapılan oylama.'], ['Tribune of the plebs', 'Halkı koruyan ve veto edebilen görevli.'], ['Conscript fathers', 'Senatörlere hitap sözü.']],
    example: { title: 'Bir öneri nasıl söylenir?', en: true, lines: ['Conscript fathers, I speak for the safety of the Republic.', 'The grain ships are late, and the people are hungry.', 'I propose that the aediles open the public stores within three days.', 'Those who agree, come to this side.'], note: 'Sade bir İngilizce yeter. Eski görünen kelimeler aramana gerek yok.' },
    mistake: { wrong: 'MÖ 63’te geçen bir oturumda Sezar’ın öldürülmesinden söz etmek.', right: 'Komitenin yılını öğrenmek ve yalnızca o güne kadar olanları bilmek.' },
    todo: { text: 'Senatörünün kim olduğunu, dostlarını ve rakiplerini bul. Komitenin başladığı tarihi en üste yaz.', href: '#arastir', link: 'Karakterini araştır' },
    questions: [
      { q: 'Senatonun kararına ne denir?', options: ['Senatus consultum', 'Press release', 'Cloture'], answer: 0, why: 'Senatonun görüşünü bildiren resmî metindir.' },
      { q: 'Bir kararı kim durdurabilirdi?', options: ['En genç senatör', 'Halk tribünü', 'Seyirciler'], answer: 1, why: 'Tribünün veto yetkisi vardı.' },
      { q: 'Komite MÖ 63’te başlıyor. MÖ 44’teki bir olayı kullanabilir misin?', options: ['Evet, tarih kitabında yazıyor', 'Evet, ama yalnızca notta', 'Hayır, henüz olmadı'], answer: 2, why: 'Karakterin geleceği bilemez.' },
    ],
  },
]

const order = ['kriz', 'directive', 'cesit', 'senato', 'tasari', 'temsil', 'roma', 'mahkeme', 'dilekce', 'uzlasi']
export const specialLessons: Lesson[] = [...first, ...moreLessons].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

export const specialDetails: Record<string, Detail> = {
  ...moreDetails,
  kriz: {
    why: 'Bildiğin komite düzeni burada değişir. Ne beklediğini bilirsen ilk haber geldiğinde donup kalmazsın.',
    heads: ['Kimi temsil edersin?', 'Haberler nasıl gelir?', 'Backroom kim?', 'Ne yazılır?', 'JCC ne demek?'],
    steps: { title: 'Bir haber gelince', items: ['Haberi iki kelimeyle not et: ne oldu, nerede?', 'Sor: Bu, karakterimin işine yarar mı, zarar mı verir?', 'Kendi yetkinle hemen yapabileceğin bir şey varsa kişisel directive yaz.', 'Bütün kurulu ilgilendiriyorsa kısa bir öneriyle söz al.', 'Sonucu bekle ve planını ona göre değiştir.'] },
    phrases: [['Haber gelince söz alırken', 'Chair, this changes our priorities. We must first secure [place].'], ['Herkesin konuşmasını isterken', 'Motion for a round robin with a 30-second speaking time on our response.'], ['Bilgi isterken', 'Can the crisis staff tell us how many people are affected?']],
    faq: [
      ['Karakterimi hiç tanımıyorum. Ne yapayım?', 'Study guide’da adı ve görevi yazar. Üç şey bul: ne ister, neye gücü yeter, kimden korkar? Tarihte az bilinen biriyse görevinden yola çık.'],
      ['Semi-moderated caucus ne demek?', 'Başkanın tek tek söz vermediği, delegelerin sırayla ve kısa konuştuğu tartışmadır. Bazı konferanslarda kriz komiteleri böyle ilerler. Araya girebilirsin, ama bağırmadan.'],
      ['Her haberde konuşmak zorunda mıyım?', 'Hayır. Bazen en iyi hamle sessizce iyi bir not yazmaktır. Yine de saatte en az bir kez söz al ki kurul seni hatırlasın.'],
    ],
    recap: ['Bir ülkeyi değil, çıkarları ve yetkileri olan bir kişiyi canlandırırsın.', 'Haber gelince önce acil olanı ayır.', 'Kısa ve açık emirler uzun kararlardan daha çok iş görür.'],
  },
  directive: {
    why: 'Kriz komitesinde olayları değiştiren şey konuşman değil, yazdığın emirdir.',
    heads: ['Emirde ne olmalı?', 'Kişisel directive', 'Ortak directive', 'Komite directive’i', 'Not, mesaj ve açıklama'],
    steps: { title: 'Bir directive yazarken', items: ['Yetkine bak: Bu işi yapacak kişiler sana bağlı mı?', 'Tek cümleyle yaz: Kim, ne yapacak?', 'Nasıl, ne zaman ve hangi parayla ya da araçla, ekle.', 'Ters giderse ne olacağını yaz.', 'Neden istediğini bir cümleyle söyle ki backroom planını anlasın.'] },
    phrases: [['Emir verirken', 'I order [unit] to [action] by [time].'], ['Gizli kalmasını isterken', 'This operation is to remain secret. Only [name] may know.'], ['Kriz notuna başlarken', 'To my trusted adviser, I need you to [action].'], ['Komite directive’ini sunarken', 'Motion to introduce the directive “[title]”.']],
    faq: [
      ['Emrim neden reddedildi?', 'Çoğunlukla üç neden vardır: yetkin yetmiyordur, bir ayrıntı eksiktir ya da olay o anda buna uygun değildir. Küçült, ayrıntı ekle ve yeniden gönder.'],
      ['Gizli planlar yapmak ayıp mı?', 'Hayır, bu komitenin oyunudur. Karakterler birbirini kandırabilir, delegeler ise birbirine saygılı davranır. Oturum dışında oyun biter.'],
      ['Kaç not yazmalıyım?', 'Sayıya değil, sıraya bak. Birbirini izleyen üç küçük adım, on dağınık nottan daha çok iş görür.'],
    ],
    recap: ['Kim, ne, nasıl, ne zaman: dördü de yazılı olmalı.', 'Kişisel directive kendi yetkinle sınırlıdır.', 'Ters giderse ne yapılacağını da yaz.'],
  },
  senato: {
    why: 'Senatoda ülke gibi konuşursan rolünü kaybedersin. Eyaletini ve partini bilince ne diyeceğin kendiliğinden gelir.',
    heads: ['Kimi temsil edersin?', 'Partiler', 'Karar değil, yasa', 'Karşı partiden oy', 'Gerçek Senato ve MUN'],
    steps: { title: 'Senatörüne hazırlanırken', items: ['Hangi eyalet, hangi parti, hangi yıldan beri görevde, yaz.', 'Eyaletin nasıl geçindiğini bul: tarım, petrol, teknoloji, turizm?', 'Bu konuda verdiği iki oyu ya da yaptığı iki konuşmayı bul.', 'Karşı partiden sana yakın düşünen bir senatör bul.', 'Vazgeçmeyeceğin bir maddeyi ve verebileceğin bir maddeyi seç.'] },
    phrases: [['Söz alırken', 'Madam President, I rise to speak on behalf of the people of [state].'], ['Karşı partiye el uzatırken', 'I thank my colleague across the aisle. We agree on one thing: [point].'], ['Destek isterken', 'I urge my colleagues on both sides to support this bill.']],
    faq: [
      ['Senatörüm bu konuda hiç konuşmamış. Ne yapayım?', 'Partisinin çizgisine ve eyaletinin çıkarına bak, ikisinden bir tutum çıkar. Bunun senin çıkarımın olduğunu notuna yaz.'],
      ['Partimin dışına çıkabilir miyim?', 'Evet, eyaletin için iyi bir nedenin varsa. Önce partinin liderine söyle, sonra kürsüde nedenini açıkla.'],
      ['Başka ülkelerin senatosu olursa?', 'Birçok ülkenin senatosu var ve kuralları farklı. Aynı üç soruyu sor: Kimi temsil ediyorum, metnin adı ne, kaç oy gerekiyor?'],
    ],
    recap: ['Senatör eyaleti ve partisi adına konuşur.', 'Çıkan metin karar değil, yasa tasarısıdır.', 'İki partiden de destek arayan tasarı ilerler.'],
  },
  tasari: {
    why: 'Oy sayısını bilen senatör kiminle konuşacağını da bilir.',
    heads: ['Tasarının bölümleri', '“Shall” ve “may”', 'Tartışmayı bitirmek', 'Kaç oy gerekir?', 'Senatodan sonrası'],
    steps: { title: 'Tasarını yazarken', items: ['Amacı tek cümleyle yaz: “A bill to…”', 'Akılda kalan kısa bir ad ver.', 'Bulgulara iki kısa gerçek koy, yılını ve kaynağını ekle.', 'Her bölüme tek bir iş yaz: kim “shall” ne yapacak?', 'Parayı ve başlangıç tarihini ekle.', 'Karşı partiden bir senatöre okut, itirazını dinle.'] },
    phrases: [['Tasarıyı sunarken', 'I introduce the [short title] and ask for its consideration.'], ['Tartışmayı bitirmek isterken', 'I move to invoke cloture on the bill.'], ['Değişiklik isterken', 'I offer an amendment to section [number].'], ['Oy verirken', 'Yea. / Nay.']],
    faq: [
      ['Konferansım karar biçimi istiyor. Ne yapayım?', 'Bazı senato komiteleri tasarıyı BM kararı gibi yazdırır. Kılavuzun ne diyorsa onu kullan. Yaz sayfasında ikisi de var.'],
      ['MUN’da da 60 oy mu gerekir?', 'Komitede 100 kişi olmaz, o yüzden oran kullanılır. Örneğin bazı konferanslar tartışmayı bitirmek için oyların %60’ını ister. Oranı başkana sor.'],
      ['Cloture her işte 60 oy mu ister?', 'Hayır. Atamalarda tartışmayı bitirmek için salt çoğunluk yeter. Kural değişikliğinde ise üçte iki aranır.'],
    ],
    recap: ['Her bölümde tek bir iş ve bir sorumlu olsun.', 'Tartışmayı bitirmek yasayı geçirmekten daha çok oy ister.', 'Eşitliği başkan yardımcısı bozar.'],
  },
  roma: {
    why: 'Kuralları değil, dönemi bilen delege burada öne çıkar.',
    heads: ['Hangi kurul, hangi yıl?', 'Kim yönetir, kim konuşur?', 'Oylama', 'Kararın gücü', 'MUN’da nasıl işler?'],
    steps: { title: 'Döneme hazırlanırken', items: ['Komitenin başladığı yılı yaz ve sonrasını unut.', 'O yıla kadar olan beş önemli olayı sırala.', 'Senatörünün ailesini, dostlarını ve düşmanlarını bul.', 'Neyi istediğini bul: güç, para, onur, düzen?', 'Üç senatörle nasıl ittifak kuracağını düşün.'] },
    phrases: [['Söze başlarken', 'Conscript fathers, …'], ['Fikrini söylerken', 'I propose that the Senate decree…'], ['Katılırken', 'I agree with the consul.'], ['Tribünsen ve durdurmak istiyorsan', 'I forbid it. Veto.']],
    faq: [
      ['Latince bilmem gerekir mi?', 'Hayır. İki üç kelime renk katar, ama fikrin anlaşılır İngilizceyle söylenmeli.'],
      ['Tarihte olanı mı yapmalıyım?', 'Hayır. Karakterinin isteklerine bağlı kal, ama sonucu siz değiştirebilirsiniz. Komitenin eğlencesi budur.'],
      ['Tarihî kişim sevmediğim şeyler savunmuş. Ne yapayım?', 'Rolünü oynarken bile salondaki kimseyi aşağılama. Zor bir konuda kendini rahatsız hissedersen başkana ya da danışmanına söyle.'],
    ],
    recap: ['Komitenin yılından sonrasını bilmezsin.', 'Konsül yönetir, saygın üyeler önce konuşur.', 'Tribün kararı durdurabilir.'],
  },
}
