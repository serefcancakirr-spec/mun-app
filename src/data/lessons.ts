import type { RulesetId } from './rules'

export interface Question { q: string; options: string[]; answer: number; why: string }
export interface Lesson {
  id: string
  title: string
  /** Ders bitince öğrencinin yapabileceği şey */
  goal: string
  body: string[]
  /** [İngilizce terim, Türkçe açıklama] */
  words: [string, string][]
  example: { title: string; lines: string[]; note: string; en?: boolean }
  mistake: { wrong: string; right: string }
  /** Uygulamada yapılacak küçük iş */
  todo: { text: string; href: string; link: string }
  questions: Question[]
  /** Yalnızca tek bir usulü anlatıyorsa */
  ruleset?: RulesetId
}

export const lessons: Lesson[] = [
  {
    id: 'nedir', title: 'MUN nedir?', goal: 'MUN’u bir arkadaşına iki cümleyle anlatabileceksin.',
    body: [
      'MUN, Model United Nations’ın kısaltmasıdır: Birleşmiş Milletler’in öğrencilerle canlandırılması. Herkes bir ülkeyi temsil eder ve dünyadaki gerçek bir sorunu o ülkenin gözünden tartışır.',
      'Seni temsil ettiğin ülkeyle çağırırlar. Adın o salonda “Fransa delegesi” olur. Söylediklerin senin değil, Fransa’nın görüşüdür. Katılmadığın bir fikri de savunman gerekebilir.',
      'Bir komitede üç iş yaparsın: konuşursun, diğer ülkelerle anlaşırsın ve birlikte bir karar metni yazarsınız. Sonunda bu metin oylanır.',
      'MUN bir münazara yarışması değildir. Karşındakini yenmeye değil, çoğunluğun evet diyeceği bir çözüm bulmaya çalışırsın.',
    ],
    words: [['Delegate', 'Bir ülkeyi temsil eden öğrenci.'], ['Committee', 'Aynı konuyu tartışan grup.'], ['Chair ya da dais', 'Oturumu yöneten başkan ve ekibi.'], ['Resolution', 'Komitenin yazıp oyladığı karar metni.']],
    example: { title: 'Bir konferans günü', lines: ['Yoklama alınır, ülken okununca cevap verirsin.', 'Ülkeler sırayla kısa konuşmalar yapar.', 'Ara verilir, benzer düşünen ülkeler bir araya gelir.', 'Gruplar karar taslağını yazar.', 'Taslaklar tartışılır, değiştirilir ve oylanır.'], note: 'Sıra konferansa göre biraz değişir, ama parçalar aynıdır.' },
    mistake: { wrong: 'Konuşurken “Bence bu yanlış” demek.', right: '“Fransa bu öneriyi desteklemiyor, çünkü…” demek. Ülke konuşur, sen değil.' },
    todo: { text: 'Hangi ülkeyi temsil edeceğini biliyorsan konferansını ekle. Bilmiyorsan merak ettiğin bir ülkeyle dene.', href: '#panel', link: 'Panele git' },
    questions: [
      { q: 'Kendi fikrin ülkeninkiyle çelişiyor. Ne yaparsın?', options: ['Kendi fikrimi savunurum', 'Ülkemin tutumunu savunurum', 'Söz almam'], answer: 1, why: 'Delege ülkesini temsil eder.' },
      { q: 'Başarılı bir komite ne üretir?', options: ['Tek bir kazanan', 'En uzun konuşmayı', 'Çoğunluğun kabul ettiği bir karar'], answer: 2, why: 'Amaç ortak bir çözüm bulmaktır.' },
      { q: 'Oturumu kim yönetir?', options: ['Chair', 'En çok konuşan delege', 'Danışman öğretmen'], answer: 0, why: 'Söz hakkını chair verir, kuralları o uygular.' },
    ],
  },
  {
    id: 'komite', title: 'Komiteler ve yetkileri', goal: 'Komitenin neye karar verip neye veremeyeceğini bileceksin.',
    body: [
      'BM tek bir salon değildir. Farklı işler yapan organları vardır ve senin komiten bunlardan birini canlandırır. İlk işin, komitenin yetkisini öğrenmektir.',
      'Genel Kurul’da bütün üye ülkeler bulunur ve her birinin bir oyu vardır. Kararları çoğunlukla tavsiyedir: ülkelere “şunu yapın” diye çağrıda bulunur, zorlayamaz.',
      'Güvenlik Konseyi’nde 15 ülke vardır. Beşi daimîdir: ABD, Birleşik Krallık, Çin, Fransa ve Rusya. Diğer on ülke iki yıllığına seçilir. Konsey yaptırım gibi bağlayıcı kararlar alabilir.',
      'Beş daimî üyeden biri esasa ilişkin bir karara hayır derse karar düşer. Buna veto denir. Başka komitelerde veto yoktur.',
      'WHO sağlıkla, UNICEF çocuklarla, UNHCR mültecilerle ilgilenir. Önerin komitenin işine uymuyorsa ne kadar iyi olursa olsun zayıf kalır.',
    ],
    words: [['Mandate', 'Komitenin yetki alanı.'], ['Member state', 'BM üyesi ülke.'], ['Binding', 'Uyulması zorunlu.'], ['Recommendation', 'Zorunlu olmayan çağrı, tavsiye.'], ['Veto', 'Daimî üyenin kararı tek başına durdurması.']],
    example: { title: 'Gerçek olay: 13 evet yetmedi', lines: ['24 Nisan 2024’te Güvenlik Konseyi, uzaya nükleer silah yerleştirilmemesi hakkında bir taslağı oyladı.', '13 ülke evet dedi, Çin çekimser kaldı, Rusya hayır dedi.', 'Rusya daimî üye olduğu için karar kabul edilmedi.'], note: 'Genel Kurul’da veto yoktur. Orada tek bir hayır oyu kararı durduramaz.' },
    mistake: { wrong: 'Genel Kurul komitesinde bir ülkeye yaptırım uygulamaya karar vermek.', right: 'Üye ülkeleri harekete çağırmak ya da konuyu Güvenlik Konseyi’nin dikkatine sunmak.' },
    todo: { text: 'Konunu daha iyi tanımak için rehberini aç ve hangi BM organlarının adının geçtiğine bak.', href: '#konular', link: 'Konu rehberini aç' },
    questions: [
      { q: 'Hangi organ bağlayıcı yaptırım kararı alabilir?', options: ['Genel Kurul 3. Komite', 'UNICEF', 'Güvenlik Konseyi'], answer: 2, why: 'Bu yetkiyi BM Şartı’nın VII. Bölümü verir.' },
      { q: 'Genel Kurul’da ABD hayır dedi, çoğunluk evet dedi. Ne olur?', options: ['Karar geçer', 'ABD veto etmiş olur', 'Oylama tekrarlanır'], answer: 0, why: 'Genel Kurul’da veto yoktur, her ülkenin oyu eşittir.' },
      { q: 'WHO komitesindesin. Hangi öneri yetkine uyar?', options: ['Bir ülkeye asker göndermek', 'Aşı dağıtımı için ortak plan yapmak', 'Yeni bir mahkeme kurmak'], answer: 1, why: 'WHO sağlık alanında çalışır.' },
    ],
  },
  {
    id: 'arastirma', title: 'Ülkeni araştırmak', goal: 'Boş sayfadan başlayıp ülkenin tutumunu bulabileceksin.',
    body: [
      'Araştırmaya hemen ülkenden başlama. Önce konuyu anla: Sorun ne, kimi etkiliyor? Sonra BM’nin bugüne kadar ne yaptığına bak. En son ülkenin ne dediğini ve nasıl oy verdiğini ara.',
      'İngilizce ara. BM belgelerinin ve ülke konuşmalarının çoğunu Türkçe bulamazsın. Tam cümle yerine iki üç anahtar kelime yaz.',
      'En güçlü kaynak birincil kaynaktır, yani olayın kendi belgesi: karar metni, ülkenin BM’deki konuşması, oylama kaydı. Haber siteleri konuyu anlamana yardım eder, ama ülke tutumu için asıl belgeyi bul.',
      'Ülkenin sözünü bulamıyorsan pes etme. Oy kaydına, üyesi olduğu gruba (örneğin Avrupa Birliği ya da Afrika Birliği) ve imzaladığı antlaşmalara bak. Tutumu oradan çıkarabilirsin.',
      'Her bulgudan sonra üç şey yaz: kaynağın adı, tarihi ve kendi cümlenle ne öğrendiğin.',
    ],
    words: [['Primary source', 'Olayın asıl belgesi.'], ['Voting record', 'Hangi ülkenin ne oy verdiğinin kaydı.'], ['Statement', 'Ülkenin resmî açıklaması ya da konuşması.'], ['Stance ya da position', 'Ülkenin tutumu.']],
    example: { title: 'Kenya ve mülteciler: aramayı adım adım daraltmak', en: true, lines: ['refugee protection', 'UNHCR Kenya refugees', 'Kenya statement refugees General Assembly', 'Kenya refugee law'], note: 'İlki konuyu, ikincisi ülkedeki durumu, üçüncüsü ülkenin sözünü, dördüncüsü kendi içinde yaptığını bulur.' },
    mistake: { wrong: '“Kenya mülteci krizi hakkında ne düşünüyor?” diye Türkçe aramak ve ilk çıkan bloga güvenmek.', right: '“Kenya statement refugees” diye aramak ve BM ya da dışişleri sayfasını açmak.' },
    todo: { text: 'Araştır sayfasında aramalar senin ülken ve konunla hazır gelir. İlk sorudan başla, bir not kaydet.', href: '#arastir', link: 'İlk notunu al' },
    questions: [
      { q: 'Ülkenin tutumu için en güçlü kaynak hangisi?', options: ['BM’deki resmî konuşması', 'Bir forum yazısı', 'Vikipedi maddesi'], answer: 0, why: 'Resmî konuşma birincil kaynaktır.' },
      { q: 'Hangi arama daha iyi sonuç verir?', options: ['Brezilya iklim için ne yapıyor acaba', 'iklim', 'Brazil statement climate change General Assembly'], answer: 2, why: 'İngilizce, kısa ve ne aradığı belli.' },
      { q: 'Ülkenin hiç konuşmasını bulamadın. Sıradaki adım ne?', options: ['Bir tutum uydururum', 'Oylarına ve üyesi olduğu gruplara bakarım', 'Konuyu bırakırım'], answer: 1, why: 'Oylar ve grup tutumları güçlü ipuçlarıdır.' },
    ],
  },
  {
    id: 'paper', title: 'Position paper', goal: 'Bir sayfalık position paper’ın iskeletini kurabileceksin.',
    body: [
      'Position paper, ülkenin konuya bakışını anlatan kısa bir yazıdır. Konferanstan önce hazırlanır. Uzunluğunu ve biçimini konferans belirler, çoğu zaman bir sayfadır.',
      'Üç paragraf düşün. Birincisi sorun: Ne oluyor, neden önemli, BM ne yaptı? İkincisi tutum: Ülken ne diyor, bugüne kadar ne yaptı? Üçüncüsü çözüm: Ne öneriyorsun?',
      'İyi bir çözüm üç soruyu cevaplar: Kim yapacak? Nasıl yapacak? Para nereden gelecek? “Ülkeler iş birliği yapmalı” bunların hiçbirini cevaplamaz.',
      'Ülke adına yaz. “I” ve “we think” yerine ülkenin adını ya da “the delegation of…” ifadesini kullan.',
    ],
    words: [['Position paper', 'Ülkenin tutumunu anlatan kısa yazı.'], ['Calls for', '… için çağrıda bulunur.'], ['Funding', 'Finansman, paranın kaynağı.'], ['Reference', 'Kaynakça girdisi.']],
    example: { title: 'Zayıf cümle, güçlü cümle', en: true, lines: ['Countries should help refugees more.', 'Kenya calls for a five-year fund, managed by UNHCR and financed by voluntary contributions, to build schools in host communities.'], note: 'İkincisinde kimin yapacağı, nasıl yapılacağı ve paranın kaynağı belli. Bu bir yazım örneğidir, Kenya’nın gerçek bir önerisi değildir.' },
    mistake: { wrong: 'Sayfanın çoğunu ülkenin tarihine ayırmak.', right: 'Yeri tutum ve çözüme bırakmak. Tarihten yalnızca konuyla ilgili olanı yazmak.' },
    todo: { text: 'Yaz sayfasında üç bölüm hazır, notların da yanında durur. Önce yalnızca “Ülkenin tutumu” bölümüne iki cümle yaz.', href: '#yaz', link: 'Yazmaya başla' },
    questions: [
      { q: 'Hangi cümle position paper’a uygundur?', options: ['I think we should help.', 'Türkiye calls for a regional early-warning fund.', 'Everyone knows this is bad.'], answer: 1, why: 'Ülke adına konuşur ve somut bir öneri taşır.' },
      { q: '“UNICEF, bağışlarla öğretmen eğitecek.” Bu öneride hangi bilgi var?', options: ['Yalnızca kimin yapacağı', 'Kimin yapacağı, ne yapacağı ve paranın kaynağı', 'Yalnızca paranın kaynağı'], answer: 1, why: 'Kim: UNICEF. Ne: öğretmen eğitimi. Para: bağışlar.' },
      { q: 'Üç paragrafın sırası hangisi?', options: ['Sorun, tutum, çözüm', 'Çözüm, tarih, sorun', 'Tutum, kaynakça, sorun'], answer: 0, why: 'Önce ne olduğunu, sonra ne düşündüğünü, sonra ne önerdiğini söylersin.' },
    ],
  },
  {
    id: 'konusma', title: 'İlk konuşman', goal: 'Bir dakikalık açılış konuşmanı yazabileceksin.',
    body: [
      'İlk konuşma herkesi heyecanlandırır. Kısa olduğu için iyi hazırlanabilirsin. Bir dakikada yaklaşık 130 kelime söylenir, bu da sekiz on cümle eder.',
      'Dört adım yeter: Dikkat çek. Ülkenin tutumunu söyle. Bir ya da iki çözüm öner. Diğer ülkeleri birlikte çalışmaya çağır.',
      'Tek bir ana mesaj seç. Dinleyenler bir cümle hatırlayacaksa hangisi olsun? Konuşmayı onun etrafında kur.',
      'Yüksek sesle ve süre tutarak prova et. Metni ezberlemek zorunda değilsin. Kâğıda anahtar kelimeleri yaz ve arada salona bak.',
      'Takılırsan dur, nefes al ve devam et. Kimse kâğıdında ne yazdığını bilmiyor.',
    ],
    words: [['Opening speech', 'Açılış konuşması.'], ['Honorable Chair', 'Konuşmaya başlarken başkana hitap.'], ['Distinguished delegates', 'Diğer delegelere hitap.'], ['Yield', 'Sözü ya da kalan süreyi bırakmak.']],
    example: { title: 'Dört adımlık kısa konuşma', en: true, lines: ['Honorable Chair, distinguished delegates, in 2025, 645 million people faced hunger.', 'Kenya believes that no child should go to school hungry.', 'We propose school meals made with food from local farmers.', 'We invite all delegations to work with us. Thank you.'], note: 'Sayı FAO’nun 2026 raporundan. Öneri yazım örneğidir, Kenya’nın resmî tutumu değildir.' },
    mistake: { wrong: 'Konuşmaya ülkenin nüfusu ve başkentiyle başlamak.', right: 'Konuyla ilgili bir sayı, olay ya da soruyla başlamak.' },
    todo: { text: 'Yaz sayfasındaki Konuşma sekmesi kelimelerini ve süreni hesaplar. Dört cümle yaz ve bir kez prova et.', href: '#yaz', link: 'Konuşmanı yaz' },
    questions: [
      { q: 'Bir dakikalık konuşma yaklaşık kaç kelimedir?', options: ['50', '130', '300'], answer: 1, why: 'Anlaşılır bir hız dakikada 130 kelime civarındadır.' },
      { q: 'Hangi açılış daha güçlü?', options: ['My country has many cities.', 'I am very nervous today.', 'In 2025, 645 million people faced hunger.'], answer: 2, why: 'Dinleyeni hemen konuya sokar.' },
      { q: 'Konuşmanın sonunda ne yaparsın?', options: ['Diğer ülkeleri birlikte çalışmaya çağırırım', 'Bütün konuşmayı tekrar ederim', 'Yeni bir konu açarım'], answer: 0, why: 'Çağrı, konuşmadan sonra yanına gelecek ülkeleri bulmanı sağlar.' },
    ],
  },
  {
    id: 'akis', title: 'Oturum nasıl ilerler?', goal: 'Oturumda hangi aşamada olduğunu ve ne yapacağını bileceksin.', ruleset: 'hmun',
    body: [
      'Bu ders Harvard usulünü anlatır. Oturum yoklamayla başlar. Ülken okununca “present” ya da “present and voting” dersin. İkincisi, karar oylamasında çekimser kalmayacağın anlamına gelir.',
      'Sonra konuşmacı listesi açılır. Konuşmak isteyen ülkeler listeye yazılır ve sırayla konuşur.',
      'Tartışmanın biçimini değiştirmek için öneri verirsin. Buna motion denir. Başkan sorunca plakanı kaldırır, önerini söylersin ve komite oylar.',
      'Moderated caucus’ta herkes yerinde oturur ve tek bir alt konu konuşulur. Başkan tek tek söz verir, konuşmalar kısadır.',
      'Unmoderated caucus’ta herkes ayağa kalkar ve istediğiyle konuşur. Gruplar burada kurulur, karar metinleri çoğunlukla burada yazılır.',
      'Usulle ya da kendi durumunla ilgili bir şey söyleyeceksen point kullanırsın. Örneğin konuşmacıyı duymuyorsan “point of personal privilege” dersin.',
    ],
    words: [['Placard', 'Üstünde ülkenin adı yazan plaka.'], ['Motion', 'Komitenin ne yapacağına dair öneri. Oylanır.'], ['Point', 'Usul ya da rahatsızlık bildirimi. Oylanmaz.'], ['Moderated caucus', 'Başkanın söz verdiği, tek konulu kısa tartışma.'], ['Unmoderated caucus', 'Serbest görüşme arası.'], ['Bloc', 'Birlikte çalışan ülkeler.']],
    example: { title: 'Motion verirken söylenecekler', en: true, lines: ['Motion for a ten-minute moderated caucus with a one-minute speaking time, to discuss funding.', 'Motion for a fifteen-minute unmoderated caucus.'], note: 'Moderated caucus’ta toplam süreyi, konuşma süresini ve konuyu söylersin. Unmoderated caucus’ta süre yeter.' },
    mistake: { wrong: 'Unmoderated caucus’ta yerinde oturup beklemek.', right: 'Kalkıp konuşmasını beğendiğin bir ülkeye gitmek: “Finansman önerin bizimkine benziyor, birlikte yazalım mı?”' },
    todo: { text: 'Kurallar sayfasında yapmak istediğin şeyi seçip İngilizcesini bulabilirsin. Üç cümleyi yüksek sesle oku. THIMUN’a katılacaksan orada THIMUN usulünü seç.', href: '#kurallar', link: 'Kurallara bak' },
    questions: [
      { q: 'Bir grup kurmak istiyorsun. Hangi motion uygun?', options: ['Moderated caucus', 'Unmoderated caucus', 'Point of order'], answer: 1, why: 'Unmoderated caucus serbest görüşme süresidir.' },
      { q: 'Konuşmacıyı duyamıyorsun. Ne dersin?', options: ['Point of personal privilege', 'Motion to adjourn the meeting', 'Hiçbir şey, beklerim'], answer: 0, why: 'Duyamama, konuşmacıyı bölebileceğin tek durumdur.' },
      { q: 'Moderated caucus isterken ne söylersin?', options: ['Yalnızca ülkemin adını', 'Yalnızca süreyi', 'Toplam süreyi, konuşma süresini ve konuyu'], answer: 2, why: 'Komite neyi oyladığını bilmelidir.' },
    ],
  },
  {
    id: 'karar', title: 'Karar yazmak', goal: 'Bir giriş ve bir karar maddesi yazabileceksin.',
    body: [
      'Karar, komitenin ortak metnidir ve tek bir uzun cümle gibi yazılır. İki bölümü vardır.',
      'Giriş maddeleri nedeni anlatır: Hangi sorun var, daha önce hangi kararlar alındı? “Recalling” ya da “Deeply concerned” gibi bir kalıpla başlar ve virgülle biter. Numarası yoktur.',
      'Karar maddeleri ne yapılacağını söyler. Numaralıdır, “Requests” ya da “Encourages” gibi bir fiille başlar ve noktalı virgülle biter. Son madde noktayla biter.',
      'Fiilin gücüne dikkat et. “Encourages” yumuşaktır, “Urges” daha güçlüdür. “Demands” gibi en sert fiiller Güvenlik Konseyi’ne bırakılır.',
      'Harvard usulünde metni yazanlara sponsor denir. Signatory ise yalnızca metnin tartışılmasını ister. İmza, evet oyu sözü değildir.',
    ],
    words: [['Preambulatory clause', 'Giriş maddesi. Nedeni anlatır.'], ['Operative clause', 'Karar maddesi. Ne yapılacağını söyler.'], ['Sponsor', 'Metni yazan ülke.'], ['Signatory', 'Metnin tartışılmasını isteyen ülke.'], ['Amendment', 'Metinde değişiklik önerisi.']],
    example: { title: 'Dört maddelik mini karar', en: true, lines: ['Recalling its resolution 64/292 on the human right to water and sanitation,', 'Deeply concerned that 2.1 billion people lack safely managed drinking water,', '1. Encourages Member States to share data on common rivers;', '2. Requests UNICEF to support safe water in schools through voluntary contributions.'], note: 'İlk ikisi nedeni, son ikisi yapılacak işi söyler. Noktalama işaretlerine bak.' },
    mistake: { wrong: '“Solves the water problem.” gibi nasıl yapılacağı belli olmayan bir madde yazmak.', right: 'Kimin, neyi, hangi parayla yapacağını yazmak. Bir maddede tek iş olsun.' },
    todo: { text: 'Karar sekmesinde kalıbı seçersin, noktalama ve numaralar kendiliğinden gelir. Bir giriş ve bir karar maddesi ekle.', href: '#yaz', link: 'Karar yazmayı dene' },
    questions: [
      { q: 'Signatory olmak ne demektir?', options: ['Kararı kesin destekliyorum', 'Kararı ben yazdım', 'Kararın tartışılmasını istiyorum'], answer: 2, why: 'İmza, oy sözü anlamına gelmez.' },
      { q: '“Deeply concerned by rising hunger,” ne tür bir maddedir?', options: ['Giriş maddesi', 'Karar maddesi', 'Değişiklik önerisi'], answer: 0, why: 'Nedeni anlatır ve virgülle biter.' },
      { q: 'Genel Kurul komitesindesin. Hangi fiil uygun?', options: ['Demands', 'Encourages', 'Authorizes military action'], answer: 1, why: 'Genel Kurul tavsiye eder. Sert fiiller Güvenlik Konseyi’ne uygundur.' },
    ],
  },
  {
    id: 'oylama', title: 'Müzakere ve oylama', goal: 'Destek toplayıp bir oylamanın sonucunu hesaplayabileceksin.',
    body: [
      'Kararın geçmesi için oy gerekir, oyu da konuşarak toplarsın. Karşındakine önce “Senin için en önemli madde hangisi?” diye sor.',
      'Görüşmeye başlamadan iki liste yap: vazgeçebileceklerin ve vazgeçemeyeceklerin. Birincisinden verip ikincisini korursun.',
      'Karar oylamasında üç seçenek vardır: evet, hayır ve çekimser. Çekimser kalan ülke “karşı değilim, ama desteklemiyorum da” demiş olur. Çekimserler sonuca katılmaz.',
      'Salt çoğunlukta evet oyları hayırdan fazla olmalıdır. Eşitlikte öneri düşer.',
      'Harvard usulünde bazı oylamalar üçte iki ister. O zaman evet oyları hayırın en az iki katı olmalıdır.',
    ],
    words: [['In favor', 'Evet.'], ['Against', 'Hayır.'], ['Abstain', 'Çekimser kalmak.'], ['Simple majority', 'Evetin hayırdan fazla olması.'], ['Two-thirds majority', 'Evetin, hayırın en az iki katı olması.']],
    example: { title: 'Gerçek bir oylama', lines: ['Genel Kurul, Aralık 2022’de enkaz bırakan uydu vurma denemelerinin yapılmaması çağrısını oyladı (A/RES/77/41).', '155 evet, 9 hayır, 9 çekimser.', 'Çekimserler sayılmaz. 155, 9’dan büyük olduğu için karar geçti.'], note: 'Bir ülkenin böyle bir oylamadaki oyu, sana tutumunu gösteren iyi bir ipucudur.' },
    mistake: { wrong: 'Taslağını desteklemeyen ülkeyle konuşmayı bırakmak.', right: '“Hangi maddeyi değiştirsek destek verirsin?” diye sormak. Bazen tek kelime yeter.' },
    todo: { text: 'Konferans hazırlığının hangi adımda olduğunu Panel’de görebilirsin.', href: '#panel', link: 'Hazırlığına dön' },
    questions: [
      { q: '20 evet, 12 hayır. Üçte iki sağlandı mı?', options: ['Evet', 'Hayır'], answer: 1, why: '12 hayıra karşı en az 24 evet gerekirdi.' },
      { q: '10 evet, 8 hayır, 15 çekimser. Salt çoğunlukla geçer mi?', options: ['Evet', 'Hayır, çekimserler daha fazla', 'Oylama yenilenir'], answer: 0, why: 'Çekimserler sayılmaz, 10 evet 8 hayırdan fazladır.' },
      { q: 'Bir ülke taslağına karşı. İlk ne yaparsın?', options: ['Kürsüden onu eleştiririm', 'Hangi maddeye karşı olduğunu sorarım', 'Taslağı geri çekerim'], answer: 1, why: 'Sorunu bilirsen maddeyi değiştirip oy kazanabilirsin.' },
    ],
  },
]
