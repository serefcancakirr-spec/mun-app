import { specialDetails } from './specialLessons'

/** Derslerin ayrıntısı. Anahtarlar lessons.ts içindeki ders kimlikleridir. */
export interface Detail {
  /** Bu dersi neden okumalı? */
  why: string
  /** Dersteki her paragrafın başlığı, aynı sırayla */
  heads: string[]
  steps: { title: string; items: string[] }
  /** [ne zaman, İngilizce kalıp] */
  phrases?: [string, string][]
  faq: [string, string][]
  recap: string[]
}

export const details: Record<string, Detail> = {
  ...specialDetails,
  nedir: {
    why: 'Diğer bütün dersler buradaki dört kelimeye dayanır: delege, komite, başkan ve karar.',
    heads: ['MUN ne demek?', 'Sen kimsin?', 'Komitede ne yaparsın?', 'Münazaradan farkı ne?'],
    steps: { title: 'İlk konferansına hazırlanırken', items: ['Ülkeni, komiteni ve konunu öğren. Bunları konferans sana bildirir.', 'Konunun ne olduğunu Türkçe bir özetten oku.', 'Ülkenin bu konuda ne dediğini araştır ve not al.', 'Position paper’ını ve kısa bir açılış konuşması yaz.', 'Oturumda söz almak için gereken birkaç İngilizce cümleyi öğren.'] },
    faq: [
      ['İngilizcem çok iyi değil. Katılabilir miyim?', 'Evet. Aynı kalıplar sürekli tekrar eder, onları önceden öğrenebilirsin. Kısa ve basit cümle kurmak ayıp değildir, daha iyi anlaşılır.'],
      ['Hiç konuşmazsam ne olur?', 'Kimse seni zorla kürsüye çıkarmaz. Ama ülkenin fikri duyulmaz. İlk hedefin tek bir kısa konuşma olsun. Serbest görüşmelerde ve yazmada da katkı verebilirsin.'],
      ['Ülkemi sevmiyorum ya da ona katılmıyorum. Ne yapayım?', 'Rol yaptığını düşün. Bir ülkeyi savunmak onunla aynı fikirde olduğun anlamına gelmez. Neden böyle düşündüğünü bulmak işin en öğretici yanıdır.'],
    ],
    recap: ['MUN, BM’nin öğrencilerle canlandırılmasıdır.', 'Kendi adına değil, ülken adına konuşursun.', 'Amaç kazanmak değil, çoğunluğun kabul edeceği bir karar yazmaktır.'],
  },
  komite: {
    why: 'Yetkini bilmezsen iyi bir fikir bile “komitemiz bunu yapamaz” cevabıyla karşılaşır.',
    heads: ['Komite nedir?', 'Genel Kurul', 'Güvenlik Konseyi', 'Veto nasıl çalışır?', 'Uzman kuruluşlar'],
    steps: { title: 'Bir önerinin yetkine uyup uymadığını anlamak', items: ['Komitenin hangi konulara baktığını bul.', 'Önerini tek cümleyle yaz: Kim, ne yapacak?', 'Sor: Bu iş komitemin alanında mı?', 'Sor: Ülkeleri zorluyor mu, yoksa çağrı mı yapıyor? Zorluyorsa ve komiten Güvenlik Konseyi değilse “Encourages” ya da “Calls upon” ile yumuşat.', 'İş başka bir kurumun göreviyse onu öneride adıyla an: “UNICEF ile birlikte” gibi.'] },
    faq: [
      ['Genel Kurul kararları zorunlu değilse ne işe yarar?', 'Dünyanın çoğunluğunun ne düşündüğünü gösterir. Ülkeler üzerinde siyasi baskı oluşturur ve sonraki antlaşmalara temel olabilir.'],
      ['Güvenlik Konseyi’nde karar için kaç oy gerekir?', 'Gerçek Konsey’de 15 üyeden en az dokuzu evet demelidir. Esasa ilişkin kararlarda hiçbir daimî üye de hayır dememelidir. Çekimser oy veto sayılmaz.'],
      ['Komitemin yetkisini nereden öğrenirim?', 'Önce konferansın sana verdiği background guide’a bak. Sonra kurumun kendi sitesindeki “About” ya da “Mandate” sayfasını oku.'],
    ],
    recap: ['Genel Kurul çoğunlukla tavsiye eder, zorlayamaz.', 'Güvenlik Konseyi bağlayıcı karar alabilir ve veto yalnızca oradadır.', 'Önerin, komitenin işine uymalıdır.'],
  },
  arastirma: {
    why: 'Kaynak bulmak en çok zorlanılan iştir. Çoğu zaman sorun kaynağın olmaması değil, yanlış sırayla aranmasıdır.',
    heads: ['Hangi sırayla?', 'Nasıl aramalı?', 'Hangi kaynağa güvenmeli?', 'Hiçbir şey bulamazsan', 'Not almak'],
    steps: { title: 'Bir saatte ilk araştırma', items: ['10 dakika: Konunun Türkçe rehberini oku, bilmediğin üç kelimeyi yaz.', '10 dakika: BM’nin bu konudaki en önemli kararını bul.', '20 dakika: Ülkenin adını ve konunun İngilizcesini birlikte ara. Resmî konuşma ya da açıklama bul.', '10 dakika: Ülkenin oyuna ya da üyesi olduğu gruba bak.', '10 dakika: Bulduklarını üç kısa nota çevir.'] },
    phrases: [['Ülkenin sözünü ararken', '[ülke] statement [konu] General Assembly'], ['Oyunu ararken', '[karar numarası] voting record'], ['Yasasını ararken', '[ülke] national law [konu]'], ['Yalnızca BM sayfalarında ararken', 'site:un.org [ülke] [konu]']],
    faq: [
      ['Vikipedi kullanabilir miyim?', 'Konuyu anlamak ve sayfanın altındaki kaynaklara ulaşmak için kullan. Yazında Vikipedi’yi değil, oradan ulaştığın asıl kaynağı göster.'],
      ['Belge çok uzun. Hepsini okumalı mıyım?', 'Hayır. Sayfada Ctrl+F ile ülkenin adını ya da konunun anahtar kelimesini ara, o paragrafı ve çevresini oku. Telefonda tarayıcının “sayfada bul” seçeneğini kullan.'],
      ['İki kaynak birbirini tutmuyor. Hangisine inanayım?', 'Tarihe bak, yeni olan eskisini değiştirmiş olabilir. Sonra asıl belgeye daha yakın olanı seç. Karar veremezsen ikisini de tarihiyle not et.'],
    ],
    recap: ['Sıra: konu, BM, ülken.', 'İngilizce ve kısa ara.', 'Her notta kaynak, tarih ve kendi cümlen olsun.'],
  },
  paper: {
    why: 'Position paper’ı yazarken ülkenin ne dediğini netleştirirsin. Konuşman ve karar maddelerin de buradan çıkar.',
    heads: ['Nedir?', 'Üç paragraf', 'Güçlü bir çözüm', 'Hangi dille yazılır?'],
    steps: { title: 'Notlardan yazıya', items: ['Notlarını üçe ayır: sorun, tutum, çözüm.', 'Her paragrafın ilk cümlesini yaz. O cümle paragrafın ana fikrini söylesin.', 'Altına kanıt koy: bir sayı, bir karar numarası ya da ülkenin yaptığı bir iş.', 'Çözüm paragrafında kim, nasıl ve hangi parayla sorularını cevapla.', 'Yüksek sesle oku. Uzun cümleleri ikiye böl, “I” ve “we” kelimelerini çıkar.', 'Kaynaklarını sona ekle.'] },
    phrases: [['Sorunu anlatırken', '[Konu] affects millions of people, especially in…'], ['BM’nin yaptığını anlatırken', 'In resolution [numara], the General Assembly…'], ['Ülkenin tutumunu söylerken', '[Ülke] strongly supports…'], ['Ülkenin yaptığını anlatırken', 'Since [yıl], [ülke] has…'], ['Çözüm önerirken', '[Ülke] calls for the creation of…']],
    faq: [
      ['Türkçe yazıp çevirsem olur mu?', 'Fikrini Türkçe kurman işini kolaylaştırır. Ama kısa cümlelerle yaz ve İngilizcesini kendin gözden geçir. BM terimleri kelime kelime çevrilmez, sözlükten kontrol et.'],
      ['Ülkemin bir çözüm önerisi yoksa?', 'Çözümü sen tasarlayabilirsin. Yeter ki ülkenin tutumuyla çelişmesin. Ülkenin kendi içinde yaptığı bir programı komiteye önermek iyi bir başlangıçtır.'],
      ['Kaç kaynak yeter?', 'Konferansın bir sayı vermediyse az ama sağlam kaynak yeter. Ülkenden bir resmî açıklama, bir BM kararı ve güncel bir sayı iyi bir temeldir.'],
    ],
    recap: ['Sıra: sorun, tutum, çözüm.', 'Çözüm kim, nasıl ve hangi parayla sorularını cevaplar.', 'Ülke adına, kısa cümlelerle yaz.'],
  },
  konusma: {
    why: 'İlk konuşman, diğer ülkelerin seni tanıdığı andır. Serbest görüşmede kimin yanına geleceğini belirler.',
    heads: ['Ne kadar uzun?', 'Dört adım', 'Tek mesaj', 'Prova', 'Takılırsan'],
    steps: { title: 'Bir dakikalık konuşmayı kurmak', items: ['Mesajını tek cümleyle yaz: “Komite şunu yapmalı.”', 'Başına dikkat çeken bir sayı ya da olay koy.', 'Ülkenin neden böyle düşündüğünü bir cümleyle anlat.', 'Bir çözüm öner.', 'Senin gibi düşünen ülkeleri yanına çağır ve teşekkür et.', 'Süre tutarak üç kez oku. Uzunsa en zayıf cümleyi sil.'] },
    phrases: [['Başlarken', 'Honorable Chair, distinguished delegates,'], ['Dikkat çekerken', 'Every year, … people…'], ['Tutumunu söylerken', '[Ülke] firmly believes that…'], ['Önerirken', 'We therefore propose…'], ['Bitirirken', 'We look forward to working with all delegations. Thank you.']],
    faq: [
      ['Kâğıttan okuyabilir miyim?', 'Evet, özellikle ilk konuşmanda rahatlatır. Her cümlenin sonunda başını kaldırıp salona bak. Zamanla yalnızca anahtar kelimelerle konuşmayı dene.'],
      ['Çok heyecanlanıyorum. Ne yapabilirim?', 'İlk iki cümleni iyice öğren, zor olan başlangıçtır. Kürsüye çıkınca bir nefes al, sonra başla. Yavaş konuşmak hem seni sakinleştirir hem daha iyi anlaşılır.'],
      ['Söyleyeceğimi benden önce biri söyledi. Şimdi ne diyeyim?', 'Bunu fırsata çevir: “[Ülke] agrees with the delegate of France and would like to add…” de. Sonra kendi ayrıntını ekle.'],
    ],
    recap: ['Bir dakika yaklaşık 130 kelimedir.', 'Dikkat çek, tutumunu söyle, öner, çağır.', 'Dinleyen tek bir mesaj hatırlasın.'],
  },
  karar: {
    why: 'Komitenin bütün konuşmaları sonunda bir karara dönüşür. Madde yazabilen delege grubun içinde söz sahibi olur.',
    heads: ['Karar nasıl görünür?', 'Giriş maddeleri', 'Karar maddeleri', 'Doğru fiili seçmek', 'Metni kim yazar?'],
    steps: { title: 'Bir fikri karar maddesine çevirmek', items: ['Fikrini Türkçe yaz: “Okullara temiz su götürelim.”', 'Kim yapacak? “UNICEF.”', 'Komitenin yetkisine uygun fiili seç: “Requests.”', 'Nasıl ve hangi parayla? “Gönüllü katkılarla.”', 'Birleştir: “Requests UNICEF to support safe water in schools through voluntary contributions;”', 'Bu işin nedenini anlatan bir giriş maddesi ekle.'] },
    phrases: [['Eski kararı hatırlatırken', 'Recalling its resolution…,'], ['Endişeyi söylerken', 'Deeply concerned that…,'], ['Yumuşak çağrı yaparken', 'Encourages Member States to…;'], ['Güçlü çağrı yaparken', 'Urges all Member States to…;'], ['Bir kuruma görev verirken', 'Requests [kurum] to…;']],
    faq: [
      ['Kaç madde yazmalıyım?', 'Sayıdan çok içerik önemlidir. Tek başına başlıyorsan bir giriş ve iki sağlam karar maddesi yeter. Grubun diğer üyeleri kendilerininkini ekler.'],
      ['Bir maddenin içine ayrıntı nasıl eklenir?', 'Alt maddeler kullanılır: a), b), c). Ana madde işi söyler, alt maddeler nasıl yapılacağını anlatır.'],
      ['Sponsor mu olmalıyım, signatory mi?', 'Metne katkı verdiysen ve destekliyorsan sponsor ol. Yalnızca tartışılmasını istiyorsan signatory olman yeter. THIMUN’da bu ayrım yoktur, destekçiler co-submitter olur.'],
    ],
    recap: ['Giriş maddesi nedeni anlatır ve virgülle biter.', 'Karar maddesi işi söyler ve noktalı virgülle biter.', 'Fiilin gücü komitenin yetkisine uymalıdır.'],
  },
  oylama: {
    why: 'En iyi yazılmış karar bile oy bulamazsa geçmez. Hesabı bilirsen kaç ülkeyi daha ikna etmen gerektiğini görürsün.',
    heads: ['Oy nasıl toplanır?', 'Hazırlık: iki liste', 'Üç oy seçeneği', 'Salt çoğunluk', 'Üçte iki çoğunluk'],
    steps: { title: 'Kararsız bir ülkeyi kazanmak', items: ['Yanına git, kendini ülkenle tanıt.', 'Onun için en önemli noktayı sor ve dinle.', 'Metninde ona uyan maddeyi göster.', 'Uymayan bir yer varsa hangi kelimenin değişmesi gerektiğini sor.', 'Vazgeçebileceklerin listesinden bir şey öner, karşılığında destek iste.', 'Anlaştığınızı not al ve metne işle.'] },
    phrases: [['Tanışırken', 'Hi, I represent [ülke]. What is your main priority?'], ['Ortak nokta bulurken', 'We both want… Could we work together?'], ['Uzlaşma ararken', 'Would you support this clause if we changed…?'], ['Destek isterken', 'Can we count on your vote?']],
    faq: [
      ['Çekimser kalmak ne zaman mantıklı?', 'Kararın bir kısmı ülkene uyuyor, bir kısmı uymuyorsa. Harvard usulünde yoklamada “present and voting” dediysen karar oylamasında çekimser kalamazsın.'],
      ['Üçte ikiyi hızlıca nasıl hesaplarım?', 'Hayır oylarını ikiyle çarp. Evet oyları bu sayıya eşit ya da ondan büyükse üçte iki sağlanmıştır. Örnek: 11 hayır varsa en az 22 evet gerekir.'],
      ['Söz veren ülke başka oy verirse ne olur?', 'Bunu engelleyen bir kural yoktur. O yüzden sayını yalnızca verilen sözlere göre değil, biraz fazlasıyla hesapla ve oylamadan önce ülkelerle bir kez daha konuş.'],
    ],
    recap: ['Önce karşındakinin önceliğini sor.', 'Çekimser oylar sonuca katılmaz.', 'Üçte iki için evet, hayırın en az iki katı olmalıdır.'],
  },
  akis: {
    why: 'Oturumun başı hızlı geçer. Ne geleceğini bilirsen ilk söz alanlardan biri olabilirsin.',
    heads: ['Yoklama', 'Hangisini söylemeli?', 'Kaç ülke yeter?', 'Konuşmacı listesi', 'Kalan süreyi bırakmak'],
    steps: { title: 'Oturumun ilk yarım saati', items: ['Plakanı hazır tut, ülken okununca “present” de.', 'Liste açılınca hemen plakanı kaldır ve yazıl.', 'Beklerken diğer konuşmaları dinle. Seninle aynı fikirde olan ülkeleri not et.', 'Sıran gelince kürsüye çık, konuş.', 'Süren kaldıysa neye bıraktığını söyle.', 'Listeye yeniden yazılmayı iste.'] },
    faq: [
      ['Yoklamaya geç kaldım. Ne yapmalıyım?', 'Sessizce yerine geç ve geldiğini başkanlığa bildir. Yoksa oyun sayılmayabilir. Nasıl bildirileceği konferansa göre değişir, çoğunlukla not gönderilir.'],
      ['Süremi sorulara bıraktım ama cevabı bilmiyorum. Ne diyeyim?', 'Dürüst ve kısa ol: “We will look into this and discuss it with the delegate.” Sonra soran ülkeyi serbest görüşmede bul.'],
      ['Süreyi başka bir delegeye bırakmak ne işe yarar?', 'Seninle aynı fikirde olan bir ülke mesajını güçlendirir. Önceden anlaşın. Süreyi alan delege onu bir başkasına devredemez.'],
    ],
    recap: ['Emin değilsen “present” de.', 'Konuşmacı listesine baştan yazıl.', 'Kalan süreni bir delegeye, sorulara ya da başkana bırakabilirsin.'],
  },
  'h-caucus': {
    why: 'Komitenin çoğu caucus’larda geçer. Doğru motion’ı isteyen delege tartışmanın yönünü belirler.',
    heads: ['Point nedir?', 'Motion nedir?', 'Moderated caucus', 'Unmoderated caucus', 'Hangisi önce oylanır?', 'Süreyi uzatmak'],
    steps: { title: 'Bir moderated caucus istemek', items: ['Tartışmanın takıldığı alt konuyu bul. Örnek: paranın kaynağı.', 'Toplam süreyi ve konuşma süresini seç. 10 dakika ve 1 dakika, yaklaşık 10 konuşmacı demektir.', 'Moderator “Are there any points or motions?” diye sorunca plakanı kaldır.', 'Cümleni söyle: “Motion for a ten-minute moderated caucus with a one-minute speaking time, on the topic of funding.”', 'Oylama yapılır. Evet hayırdan fazlaysa caucus başlar.', 'Geçerse konuşmaya hazır ol, konuyu sen önerdin.'] },
    faq: [
      ['Motion’ım geçmezse utanır mıyım?', 'Hayır, motion’lar sık sık düşer. Tartışma biraz ilerleyince farklı bir süre ya da konuyla yeniden isteyebilirsin.'],
      ['Moderated mı, unmoderated mı istemeliyim?', 'Fikirleri herkesin duymasını istiyorsan moderated. Grup kurmak ya da metin yazmak istiyorsan unmoderated.'],
      ['Unmoderated caucus’ta kimsenin yanına gidemiyorum. Ne yapayım?', 'Önceden iki ülke seç: konuşmasını beğendiğin iki delege. Başlayınca doğrudan yanlarına git ve konuşmalarından bir cümleyi an. Bir gruba da “May I join you?” diye katılabilirsin.'],
    ],
    recap: ['Point oylanmaz, motion oylanır.', 'Moderated tek konu ve sıralı söz, unmoderated serbest görüşmedir.', 'Uzatma ilk sürenin yarısını geçemez.'],
  },
  'h-karar': {
    why: 'Metin hazır olsa bile doğru adımlar atılmazsa oylanamaz. Bu sırayı bilen delege grubunu ileri taşır.',
    heads: ['İlk taslak', 'Tanıtmak için ne gerekir?', 'Taslağı sunmak', 'Değişiklik önermek', 'Oylamaya geçmek'],
    steps: { title: 'Taslağı oylamaya götürmek', items: ['Unmoderated caucus’ta grubunla working paper yaz.', 'Benzer metinleri birleştir.', 'Director’a kaç sponsor ve signatory gerektiğini sor, imzaları topla.', 'Taslağı Director’a ver ve istenen düzeltmeleri yap.', 'Onay gelince “Motion to introduce the resolutions” de.', 'Authors’ panel’de metni anlatın, soruları cevaplayın.', 'Değişiklikler bitince “Motion to enter voting procedure” iste.'] },
    phrases: [['İmza isterken', 'Would you sign our draft so that it can be discussed?'], ['Taslağı tanıtmak isterken', 'Motion to introduce the resolutions.'], ['Değişiklik önerirken', 'Motion to introduce an amendment.'], ['Maddeleri ayrı oylatmak isterken', 'Motion to divide the question.'], ['Oylamaya geçerken', 'Motion to enter voting procedure.']],
    faq: [
      ['Birden fazla taslağı destekleyebilir miyim?', 'Signatory olarak imza, evet oyu sözü değildir. Yalnızca tartışılmasını istediğini gösterir. Sponsorluk için konferansının kuralını Director’a sor.'],
      ['Bir maddeyi sevmiyorum ama kararı istiyorum. Ne yapabilirim?', 'Önce sponsorlarla konuş, bir değişiklik öner. Oylama aşamasında “Motion to divide the question” ile karar maddelerinin ayrı oylanmasını da isteyebilirsin.'],
      ['Sırası sonda olan taslağımız öne alınabilir mi?', 'Tartışma kapandıktan sonra “Motion to reorder resolutions” istenir. Kabulü için evet oylarının hayırdan fazla olması yeter.'],
    ],
    recap: ['Working paper, onayla draft resolution olur.', 'Bütün sponsorlar kabul ederse değişiklik friendly olur.', 'Karar salt çoğunlukla, unfriendly amendment üçte ikiyle geçer.'],
  },
  't-lobi': {
    why: 'THIMUN’da grup ve metin en başta oluşur. Lobbying’i kaçırırsan başkasının metnini tartışırsın.',
    heads: ['Lobbying nedir?', 'Taslakları birleştirmek', 'Kim ne yapar?', 'Onay', 'Harvard usulünden farkı'],
    steps: { title: 'Lobbying süresini kullanmak', items: ['Gelmeden önce iki ya da üç karar maddesi yaz, yanında getir.', 'Kendini tanıt ve karşındakinin neyi savunduğunu sor.', 'Maddeleri yan yana koy, aynı işi söyleyenleri birleştir.', 'Main submitter’ı birlikte seçin.', 'Co-submitter topla. Gereken sayıyı başkanlara sor.', 'Metni başkanlara götür, istenen düzeltmeleri yap.'] },
    faq: [
      ['Hazırladığım maddeler kullanılmazsa?', 'Fikrini bir alt madde olarak eklemeyi öner. Olmazsa üzülme: tartışmada aynı fikri amendment olarak sunabilirsin.'],
      ['Main submitter olmak zorunda mıyım?', 'Hayır. Co-submitter olarak da maddelerin metinde yer alır ve kararı savunmak için söz alabilirsin.'],
      ['Hiçbir gruba giremedim. Ne yapayım?', 'Başkanlara söyle, senin fikrine yakın grubu gösterebilirler. Küçük bir grup çoğu zaman yeni destekçiye sevinir.'],
    ],
    recap: ['Kararlar tartışmadan önce yazılır.', 'Benzer taslaklar merging ile birleşir.', 'Main submitter kararı okur ve ilk o savunur.'],
  },
  't-tartisma': {
    why: 'THIMUN’da soru sormak, konuşmadan görünmenin en kolay yoludur. Tek bir iyi cümle yeter.',
    heads: ['Tartışma nasıl başlar?', 'Söz almak', 'Konuşmacıya soru sormak', 'İyi soru nasıl olur?', 'Sözü bırakmak'],
    steps: { title: 'İlk sorunu sormak', items: ['Konuşmayı dinlerken bir maddeyi seç.', 'Sorunu yaz: kim, nasıl ya da hangi parayla?', '“Could the delegate explain…” ile başlat.', 'Başkan soru isteyenleri sorunca plakanı kaldır.', 'Söz verilince ayağa kalk, sorunu sor.', 'Cevabı dinle. İkinci soruyu ancak başkan izin verirse sorabilirsin.'] },
    phrases: [['Söz alınca', 'Honourable chairs, fellow delegates…'], ['Açıklama isterken', 'Could the delegate explain how…?'], ['Bir gerçeği hatırlatırken', 'Is the speaker aware that…?'], ['Soruya açıkken', 'The delegate is open to one point of information.'], ['Sözü bırakırken', 'The delegate yields the floor to the Chair.']],
    faq: [
      ['Bana gelen soruyu anlamadım. Ne yapabilirim?', '“Could you please repeat the question?” de. Bu tamamen normaldir ve düşünmek için zaman kazandırır.'],
      ['Cevabı bilmiyorum. Ne diyeyim?', 'Bildiğin kısmı söyle ya da kısaca “The delegate will discuss this with you later” de. Uydurma bir bilgi vermekten iyidir.'],
      ['Yorum yapmak istiyorum, soru sormak değil. Olur mu?', 'Yorum için söz alman gerekir. Ama yorumunu soruya çevirebilirsin: “Does the delegate agree that…?”'],
    ],
    recap: ['Open debate’te iki taraf da konuşur.', 'Point of information kısa bir sorudur.', 'Söz arka arkaya yalnızca bir kez devredilir.'],
  },
  't-oylama': {
    why: 'Bir kararı tümden reddetmek yerine tek bir maddesini düzeltebilirsin. Bunun yolu amendment’tır.',
    heads: ['Değişiklik önermek', 'Closed debate', 'Değişikliğe değişiklik', 'Friendly amendment var mı?', 'Tartışmayı kapatmak', 'Oylama'],
    steps: { title: 'Bir amendment sunmak', items: ['Değiştirmek istediğin tek maddeyi seç.', 'Ne yapacağını yaz: ekle, sil ya da değiştir.', 'Yazılı olarak başkanlara gönder.', 'Open debate sırasında söz al ve “The delegate would like to move an amendment” de.', 'Neden daha iyi olduğunu lehte sürede anlat.', 'Aleyhte konuşmaları dinle, sonra oylama yapılır.'] },
    phrases: [['Değişiklik sunarken', 'The delegate would like to move an amendment.'], ['Desteklerken', 'Second!'], ['İtiraz ederken', 'Objection!'], ['Tartışmayı kapatmak isterken', 'Motion to move to the previous question.']],
    faq: [
      ['Second ile co-submitter aynı şey mi?', 'Hayır. Second, bir öneriyi o anda desteklediğini söylemektir. Co-submitter ise kararı başta birlikte sunan delegasyondur.'],
      ['Değişikliğim geçti. Kararı da desteklemek zorunda mıyım?', 'Hayır. Değişiklik ayrı, karar ayrı oylanır. Yine de maddesini düzelttiğin bir kararı desteklemen beklenir, karşı çıkacaksan nedenini söyle.'],
      ['Oylamada fikrimi değiştirebilir miyim?', 'Oylama başlayana kadar istediğin kararı verebilirsin. Sonuç yakın olur ve yeniden sayılırsa herkes aynı oyu verir.'],
    ],
    recap: ['Bir amendment tek bir maddeyle ilgilidir ve her zaman oylanır.', 'Closed debate’te önce lehte, sonra aleyhte konuşulur.', 'Eşitlikte karar düşer, çekimserler sayılmaz.'],
  },
}
