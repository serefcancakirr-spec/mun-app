import type { Special } from './committees'
import type { RulesetId } from './rules'
import { specialLessons } from './specialLessons'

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
  /** Senato ve kriz dersleri herkesin yoluna girmez. */
  special?: Special | 'uzlasi'
  sources?: [string, string][]
}

const core: Lesson[] = [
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
    todo: { text: 'Panel’deki “Ülkem ve konum” bölümünden bir ülke seç. Hangi ülke olacağını bilmiyorsan merak ettiğin bir ülkeyle dene.', href: '#panel', link: 'Panele git' },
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
    id: 'karar', title: 'Karar yazmak', goal: 'Bir giriş ve bir karar maddesi yazabileceksin.',
    body: [
      'Karar, komitenin ortak metnidir ve tek bir uzun cümle gibi yazılır. İki bölümü vardır.',
      'Giriş maddeleri nedeni anlatır: Hangi sorun var, daha önce hangi kararlar alındı? “Recalling” ya da “Deeply concerned” gibi bir kalıpla başlar ve virgülle biter. Numarası yoktur.',
      'Karar maddeleri ne yapılacağını söyler. Numaralıdır, “Requests” ya da “Encourages” gibi bir fiille başlar ve noktalı virgülle biter. Son madde noktayla biter.',
      'Fiilin gücüne dikkat et. “Encourages” yumuşaktır, “Urges” daha güçlüdür. “Demands” gibi en sert fiiller Güvenlik Konseyi’ne bırakılır.',
      'Harvard usulünde metni yazanlara sponsor denir. Signatory ise yalnızca metnin tartışılmasını ister. İmza, evet oyu sözü değildir. THIMUN’da bunların yerine main submitter ve co-submitter vardır.',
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
    todo: { text: 'Temel dersler bitti. Sırada konferansının usul dersleri var. İstersen önce hazırlığına bak.', href: '#panel', link: 'Hazırlığına bak' },
    questions: [
      { q: '20 evet, 12 hayır. Üçte iki sağlandı mı?', options: ['Evet', 'Hayır'], answer: 1, why: '12 hayıra karşı en az 24 evet gerekirdi.' },
      { q: '10 evet, 8 hayır, 15 çekimser. Salt çoğunlukla geçer mi?', options: ['Evet', 'Hayır, çekimserler daha fazla', 'Oylama yenilenir'], answer: 0, why: 'Çekimserler sayılmaz, 10 evet 8 hayırdan fazladır.' },
      { q: 'Bir ülke taslağına karşı. İlk ne yaparsın?', options: ['Kürsüden onu eleştiririm', 'Hangi maddeye karşı olduğunu sorarım', 'Taslağı geri çekerim'], answer: 1, why: 'Sorunu bilirsen maddeyi değiştirip oy kazanabilirsin.' },
    ],
  },
  {
    id: 'akis', title: 'Yoklama ve konuşmacı listesi', goal: 'Oturumun ilk yarım saatinde ne yapacağını bileceksin.', ruleset: 'hmun',
    body: [
      'Oturum yoklamayla başlar. Ülken okununca plakanı kaldırır ve iki şeyden birini söylersin: “present” ya da “present and voting”.',
      '“Present” dersen karar oylamasında çekimser kalabilirsin. “Present and voting” dersen yalnızca evet ya da hayır verebilirsin ve o oturumda bundan geri dönemezsin. Emin değilsen “present” de.',
      'Üyelerin dörtte biri salondaysa tartışma açılır. Oylama içinse yarıdan fazlası gerekir.',
      'Sonra konuşmacı listesi açılır. Adını yazdırmak için plakanı kaldırırsın. Her konuşma başta bir dakikadır. Liste, konu bitene kadar açık kalır ve başka bir şey yapılmadığında komite hep ona döner.',
      'Konuşman erken biterse kalan süreni bırakırsın, buna yield denir. Üç seçeneğin var: başka bir delegeye, sorulara ya da başkana.',
    ],
    words: [['Roll call', 'Yoklama.'], ['Present', 'Buradayım, çekimser kalabilirim.'], ['Present and voting', 'Buradayım, çekimser kalmayacağım.'], ['Speakers’ list', 'Konuşmacı sırası.'], ['Moderator', 'Tartışmayı yöneten ve söz veren kişi.'], ['Yield', 'Kalan süreyi bırakmak.']],
    example: { title: 'Kürsüde söylenecekler', en: true, lines: ['Kenya is present.', 'Kenya would like to be added to the speakers’ list.', 'Kenya yields its remaining time to questions.', 'Kenya yields its remaining time to the Chair.'], note: 'Konuşmandan eminsen süreni sorulara bırak. Yalnızca cevapların süreden düşer, yani daha uzun konuşmuş olursun.' },
    mistake: { wrong: 'Kendini hazır hissedene kadar listeye yazılmamak.', right: 'Baştan yazılmak. Büyük komitelerde sıra çok geç gelebilir, beklerken konuşmanı düzeltirsin.' },
    todo: { text: 'Konuşma sekmesinde bir dakikalık konuşmanı yaz ve sonuna bir yield cümlesi ekle.', href: '#yaz', link: 'Konuşmanı aç' },
    questions: [
      { q: 'Karar oylamasında çekimser kalmak isteyebilirsin. Yoklamada ne dersin?', options: ['Present and voting', 'Present', 'Hiçbir şey'], answer: 1, why: '“Present” çekimser kalma hakkını korur.' },
      { q: 'Konuşman 40 saniyede bitti. Kalan süreyle ne yapabilirsin?', options: ['Sorulara, bir delegeye ya da başkana bırakırım', 'Sonraki konuşmama eklerim', 'Mecburen konuşmayı sürdürürüm'], answer: 0, why: 'Bu üçü Harvard usulündeki yield seçenekleridir.' },
      { q: '40 üyeli komitede 12 ülke salonda. Ne yapılabilir?', options: ['Hem tartışma hem oylama', 'Hiçbiri', 'Tartışma açılır, oylama yapılamaz'], answer: 2, why: 'Tartışma için 10 ülke yeter. Oylama için en az 21 ülke gerekir.' },
    ],
  },
  {
    id: 'h-caucus', title: 'Point, motion ve caucus', goal: 'Doğru anda doğru İngilizce cümleyi söyleyebileceksin.', ruleset: 'hmun',
    body: [
      'Point, usul ya da kendi durumun hakkındadır ve oylanmaz. Duymuyorsan “personal privilege”, usul hatası varsa “order”, kuralı soracaksan “parliamentary inquiry” dersin. Konuşmacıyı yalnızca duyamadığında bölebilirsin.',
      'Motion, komitenin ne yapacağına dair öneridir ve oylanır. Çoğu için evet oylarının hayırdan fazla olması yeter. Bu usul oylamalarında çekimser oy yoktur.',
      'Moderated caucus tek bir alt konuyu konuşmak içindir. Herkes yerinde oturur, Moderator tek tek söz verir. Konuyu, konuşma süresini ve toplam süreyi söylersin. Burada yield yapılmaz.',
      'Unmoderated caucus’ta herkes ayağa kalkar ve istediğiyle konuşur. Yalnızca süreyi söylersin. Gruplar burada kurulur, metinler burada yazılır.',
      'Birden çok motion varsa önce tartışmayı en çok bölen oylanır. Bu yüzden unmoderated caucus, moderated caucus’tan önce oylanır.',
      'Süre yetmezse uzatma istenir. Uzatma, ilk sürenin yarısını geçemez.',
    ],
    words: [['Placard', 'Üstünde ülkenin adı yazan plaka.'], ['Point', 'Usul ya da rahatsızlık bildirimi. Oylanmaz.'], ['Motion', 'Komitenin ne yapacağına dair öneri. Oylanır.'], ['Moderated caucus', 'Söz verilerek yapılan, tek konulu tartışma.'], ['Unmoderated caucus', 'Serbest görüşme.'], ['Bloc', 'Birlikte çalışan ülkeler.']],
    example: { title: 'Motion cümleleri', en: true, lines: ['Motion for a ten-minute moderated caucus with a one-minute speaking time, on the topic of funding.', 'Motion for a fifteen-minute unmoderated caucus.', 'Motion to extend the caucus by five minutes.'], note: 'Moderator “Are there any points or motions?” diye sorunca plakanı kaldır. Söz almadan konuşma.' },
    mistake: { wrong: 'Unmoderated caucus’ta yerinde oturup beklemek.', right: 'Kalkıp konuşmasını beğendiğin bir ülkeye gitmek: “Finansman önerin bizimkine benziyor, birlikte yazalım mı?”' },
    todo: { text: 'Kurallar sayfasında Harvard usulünü seç. Üç motion cümlesini yüksek sesle oku.', href: '#kurallar', link: 'Kurallara bak' },
    questions: [
      { q: 'Bir grup kurmak istiyorsun. Hangi motion uygun?', options: ['Moderated caucus', 'Unmoderated caucus', 'Point of order'], answer: 1, why: 'Unmoderated caucus serbest görüşme süresidir.' },
      { q: 'Moderated caucus isterken ne söylersin?', options: ['Yalnızca süreyi', 'Yalnızca konuyu', 'Konuyu, konuşma süresini ve toplam süreyi'], answer: 2, why: 'Üçü de söylenmezse öneri eksik kalır.' },
      { q: '20 dakikalık caucus bitti. En çok kaç dakika uzatılabilir?', options: ['10', '20', '30'], answer: 0, why: 'Uzatma ilk sürenin yarısını geçemez.' },
    ],
  },
  {
    id: 'h-karar', title: 'Taslaktan oylamaya', goal: 'Bir taslağın karara dönüşmesini adım adım izleyebileceksin.', ruleset: 'hmun',
    body: [
      'Fikirler önce working paper olur. Bu, komitenin tartıştığı ilk taslaktır. Üzerinde çalışılır, benzerleri birleştirilir ve draft resolution hâline gelir.',
      'Taslağın tanıtılması için Director’ın onayı ve yeterli sayıda sponsor ile signatory gerekir. Sayıyı Director söyler. Sonra biri “Motion to introduce the resolutions” der.',
      'Sponsorlardan seçilen bir grup taslağı anlatır ve soruları cevaplar. Bu gruba authors’ panel denir.',
      'Değişiklik önerisine amendment denir. Bütün sponsorlar kabul ederse friendly olur ve hemen metne girer. Biri bile karşıysa unfriendly olur ve üçte iki oy ister.',
      '“Motion to enter voting procedure” kabul edilirse tartışma kapanır ve oylama başlar. Kararın geçmesi için evet oylarının hayırdan fazla olması yeter.',
    ],
    words: [['Working paper', 'Tartışılan ilk taslak.'], ['Draft resolution', 'Onaylanmış karar taslağı.'], ['Director', 'Belgeleri onaylayan komite yöneticisi.'], ['Authors’ panel', 'Taslağı sunan ve soru alan sponsorlar.'], ['Friendly amendment', 'Bütün sponsorların kabul ettiği değişiklik.'], ['Unfriendly amendment', 'En az bir sponsorun karşı olduğu değişiklik.']],
    example: { title: 'Bir değişikliğin yolu', lines: ['Fransa, kararın 3. maddesine bir bitiş tarihi eklemek istiyor.', 'Taslağın dört sponsoru var. Üçü kabul ediyor, biri karşı çıkıyor.', 'Değişiklik unfriendly sayılıyor ve oylanıyor: 18 evet, 10 hayır.', 'Üçte iki için en az 20 evet gerekiyordu. Değişiklik düşüyor.'], note: 'Fransa karşı çıkan sponsorla önceden konuşup onu ikna etseydi oylamaya gerek kalmayacaktı.' },
    mistake: { wrong: 'Taslak bitince imza aramaya başlamak.', right: 'Yazarken imza toplamak. İmzanın destek sözü olmadığını, yalnızca tartışılsın demek olduğunu anlatmak.' },
    todo: { text: 'Karar sekmesinde konu, sponsor ve imzacı satırlarını doldur, bir de karar maddesi ekle.', href: '#yaz', link: 'Taslağını aç' },
    questions: [
      { q: 'Bütün sponsorlar değişikliği kabul etti. Ne olur?', options: ['Hemen metne eklenir', 'Üçte iki oy gerekir', 'Taslak geri çekilir'], answer: 0, why: 'Bu friendly amendment’tır.' },
      { q: 'Unfriendly amendment: 22 evet, 12 hayır. Geçer mi?', options: ['Evet, evet oyları fazla', 'Hayır, en az 24 evet gerekir'], answer: 1, why: 'Üçte iki için evet, hayırın en az iki katı olmalıdır.' },
      { q: 'Taslağı oylamaya götürmek için ne dersin?', options: ['Point of order', 'Motion for a moderated caucus', 'Motion to enter voting procedure'], answer: 2, why: 'Kabul edilirse tartışma kapanır ve oylama başlar.' },
    ],
  },
  {
    id: 't-lobi', title: 'Lobbying ve merging', goal: 'Tartışma başlamadan bir gruba girip taslağa katkı verebileceksin.', ruleset: 'thimun',
    body: [
      'THIMUN’da kararlar oturum sırasında değil, başta yazılır. Bu süreye lobbying denir. Konferansa kendi taslağınla ya da en azından birkaç maddeyle gelirsin.',
      'Aynı konuda çalışan ülkeleri bulur, fikirlerini anlatırsın. Benzer taslaklar tek metinde birleştirilir, buna merging denir.',
      'Grup bir main submitter seçer. Kararı o okur ve ilk konuşmayı o yapar. Diğer destekçiler co-submitter olur. Kaç co-submitter gerektiğini konferans belirler. Lahey 2026’da sayı 20’ydi.',
      'Taslağı önce başkanlar, sonra Approval Panel inceler: Biçimi doğru mu, komitenin yetkisine uyuyor mu? Onaylanmayan taslak düzeltilip yeniden verilir.',
      'Harvard usulündeki caucus’lar burada yoktur. Grup kurma işi lobbying’de biter, o yüzden bu süreyi iyi kullan.',
    ],
    words: [['Lobbying', 'Tartışmadan önceki görüşme ve yazma süresi.'], ['Merging', 'Taslakları birleştirmek.'], ['Main submitter', 'Kararı sunan delegasyon.'], ['Co-submitter', 'Kararı birlikte sunan delegasyon.'], ['Approval Panel', 'Taslakları inceleyip onaylayan ekip.']],
    example: { title: 'Lobbying’de sohbet açmak', en: true, lines: ['Hi, I am the delegate of Kenya. What are you working on?', 'Your clause on funding is close to ours. Could we merge them?', 'Would you like to co-submit this resolution?'], note: 'Üç cümle yeter. İlkini söylemek en zorudur, sonrası kendiliğinden gelir.' },
    mistake: { wrong: 'Taslağının tek kelimesine dokundurmamak.', right: 'En önemli iki maddeni korumak, gerisini diğer ülkelerin fikirleriyle birleştirmek.' },
    todo: { text: 'Konferansının kurallarını THIMUN seçersen Karar sekmesi main submitter ve co-submitter alanlarını gösterir. İki karar maddesi yaz.', href: '#yaz', link: 'Taslağını hazırla' },
    questions: [
      { q: 'THIMUN’da gruplar en çok ne zaman kurulur?', options: ['Lobbying süresinde', 'Unmoderated caucus’ta', 'Oylamadan sonra'], answer: 0, why: 'THIMUN’da caucus yoktur, görüşmeler başta yapılır.' },
      { q: 'Kararı kürsüde ilk kim savunur?', options: ['Başkan', 'Main submitter', 'En son imza atan ülke'], answer: 1, why: 'Main submitter kararı okur ve ilk konuşmayı yapar.' },
      { q: 'Merging ne demektir?', options: ['Taslağı oylamak', 'Taslağı geri çekmek', 'Benzer taslakları birleştirmek'], answer: 2, why: 'Ortak metin daha çok destek toplar.' },
    ],
  },
  {
    id: 't-tartisma', title: 'Open debate ve sorular', goal: 'Söz alıp konuşabilecek ve konuşmacıya soru sorabileceksin.', ruleset: 'thimun',
    body: [
      'Main submitter kararın ana maddelerini okur. Başkan bir süre belirler ve open debate başlar. Bu sürede hem kararı destekleyenler hem karşı çıkanlar konuşabilir.',
      'Söz almak için başkan sorduğunda plakanı kaldırırsın. Adın okununca kürsüye gider, “Honourable chairs, fellow delegates” diye başlarsın.',
      'Konuşman bitince başkan soru alıp almayacağını sorar. Kabul edersen diğer delegeler sana soru sorar. Buna point of information denir. Harvard usulünde yoktur, THIMUN’un en canlı bölümüdür.',
      'Soru kısa olmalı ve gerçekten soru olmalı. Konuşmacıyla karşılıklı sohbet edilmez, ikinci soru ancak başkan izin verirse sorulur.',
      'Sonra sözü başkana ya da başka bir ülkeye bırakırsın. Söz arka arkaya yalnızca bir kez devredilir. Sana devredildiyse sen onu başkana bırakırsın.',
    ],
    words: [['Open debate', 'Lehte ve aleyhte konuşmaların aynı sürede yapılması.'], ['To take the floor', 'Kürsüye çıkıp söz almak.'], ['Point of information', 'Konuşmacıya sorulan soru.'], ['Follow-up', 'Aynı kişinin ikinci sorusu.'], ['The house', 'Salondaki bütün delegeler.']],
    example: { title: 'Zayıf soru, iyi soru', en: true, lines: ['We disagree with you and your plan is too expensive.', 'Is the speaker aware that this fund would need new contributions every year?', 'Could the delegate explain who will manage the fund?'], note: 'İlki soru değil, yorumdur. Diğer ikisi kısa, nazik ve cevaplanabilir.' },
    mistake: { wrong: 'Soru korkusuyla her seferinde “no points of information” demek.', right: 'Bir soruya açık olduğunu söylemek: “The delegate is open to one point of information.”' },
    todo: { text: 'Kurallar sayfasında THIMUN usulünü seç. “Başkan ne diyor?” bölümündeki kürsü kalıplarını yüksek sesle oku.', href: '#kurallar', link: 'Kürsü kalıplarına bak' },
    questions: [
      { q: 'Hangisi doğru bir point of information?', options: ['The delegate is wrong.', 'Could the delegate explain clause 3?', 'I support this resolution.'], answer: 1, why: 'Point of information soru biçiminde olmalıdır.' },
      { q: 'Söz sana Mısır’dan devredildi. Konuşman bitince ne yaparsın?', options: ['Sözü Fransa’ya devrederim', 'Mısır’a geri veririm', 'Başkana bırakırım'], answer: 2, why: 'Söz arka arkaya yalnızca bir kez devredilebilir.' },
      { q: 'Kararı desteklemiyorsun. Open debate’te konuşabilir misin?', options: ['Evet', 'Hayır, yalnızca destekleyenler konuşur'], answer: 0, why: 'Open debate’te iki taraf da konuşur.' },
    ],
  },
  {
    id: 't-oylama', title: 'Değişiklik ve oylama', goal: 'Bir maddeyi değiştirmeyi önerebilecek ve oylamayı takip edebileceksin.', ruleset: 'thimun',
    body: [
      'Kararda bir şeyi değiştirmek istiyorsan önce yazılı olarak başkanlara gönderirsin. Sonra söz alır ve amendment’ını sunarsın. Bir amendment tek bir maddeyle ilgili olmalıdır.',
      'Değişiklikler closed debate ile tartışılır. Önce yalnızca destekleyenler, sonra yalnızca karşı çıkanlar konuşur. Süreleri ayrıdır.',
      'Karşı çıkanların süresinde değişikliğe de değişiklik önerilebilir. Buna second degree denir. O geçerse ilk değişiklik de geçmiş sayılır.',
      'THIMUN’da friendly amendment yoktur. Tek kelimelik değişiklik bile oylanır.',
      'Tartışmayı bitirmek için “previous question” önerilir. Birinin desteklemesi gerekir, buna second denir. Biri itiraz ederse öneri düşer ve tartışma sürer.',
      'Oylamada evet, hayır ya da çekimser dersin. Evet hayırdan fazlaysa geçer, eşitlikte düşer. Çekimserler sayılmaz.',
    ],
    words: [['Closed debate', 'Önce lehte, sonra aleyhte konuşulan tartışma.'], ['Time in favour', 'Destekleyenlerin süresi.'], ['Time against', 'Karşı çıkanların süresi.'], ['Second', 'Bir öneriyi desteklediğini söylemek.'], ['Objection', 'Bir öneriye itiraz etmek.'], ['Previous question', 'Tartışmayı kapatıp oylamaya geçme önerisi.']],
    example: { title: 'Previous question nasıl işler?', en: true, lines: ['Delegate: Motion to move to the previous question.', 'Another delegate: Second!', 'Chair: Are there any objections?', 'Third delegate: Objection!', 'Chair: There has been an objection. Debate continues.'], note: 'Bir değişikliğin lehte süresinde söylenirse oylamaya değil, aleyhte süreye geçilir.' },
    mistake: { wrong: 'Bütün kararı kötü bulduğun için maddeleri tek tek sildirmeye çalışmak.', right: 'Kararı iyileştiren bir ekleme önermek. Kararı tümden istemiyorsan aleyhte konuşup hayır oyu vermek.' },
    todo: { text: 'Kurallar sayfasında THIMUN usulünü seç ve “değişiklik” diye ara. İki derece arasındaki farkı oku.', href: '#kurallar', link: 'Kurallara bak' },
    questions: [
      { q: 'Main submitter değişikliğini beğendi. Oylanmadan eklenir mi?', options: ['Evet', 'Hayır, yine oylanır'], answer: 1, why: 'THIMUN’da friendly amendment yoktur.' },
      { q: 'Previous question önerildi, bir ülke itiraz etti. Ne olur?', options: ['Tartışma sürer', 'Hemen oylamaya geçilir', 'Oturum kapanır'], answer: 0, why: 'İtiraz öneriyi düşürür.' },
      { q: '14 evet, 14 hayır, 6 çekimser. Karar geçer mi?', options: ['Evet', 'Başkanın oyu belirler', 'Hayır'], answer: 2, why: 'Eşitlikte karar düşer.' },
    ],
  },
]

export const lessons: Lesson[] = [...core, ...specialLessons]

export type Track = 'hmun' | 'thimun'
export const tracks: [Track, string][] = [['hmun', 'Harvard usulü'], ['thimun', 'THIMUN usulü']]
/** Ortak dersler ve seçilen usulün dersleri. */
export const lessonsFor = (t: Track) => core.filter(l => !l.ruleset || l.ruleset === t)
/** Öğrencinin seçimi yoksa konferansının kuralları geçerlidir. UNA-USA için Harvard dersleri gösterilir. */
export const trackOf = (chosen: unknown, rules?: RulesetId): Track =>
  chosen === 'hmun' || chosen === 'thimun' ? chosen : rules === 'thimun' ? 'thimun' : 'hmun'
