export interface Rule { want: string; say: string; how: string; vote: string }
export type RulesetId = "hmun" | "una" | "thimun"
export interface Ruleset {
  id: RulesetId
  name: string
  source: string
  sourceUrl?: string
  /** Kurallar resmî bir kitaptan mı alındı, yoksa yaygın uygulama mı? */
  official: boolean
  alsoSource?: string
  alsoSourceUrl?: string
  /** Tartışmanın açılması için gereken pay: 4 ise dörtte bir. */
  quorum: 3 | 4
  /** Oturumun akışı: [aşama, açıklama] */
  flow?: [string, string][]
  /** Kürsü kalıpları: [ne zaman, İngilizcesi] */
  phrases?: [string, string][]
  speechSeconds: number
  unfriendly: "simple" | "twoThirds"
  paper: { title: string; hint: string }[]
  rules: Rule[]
}

const commonPaper = [
  { title: "Sorun ve önemi", hint: "Konu nedir, kimi etkiliyor, BM ne yaptı? Bir sayı ve bir karar numarası kullan." },
  { title: "Ülkenin tutumu", hint: "Ülken ne diyor, nasıl oy verdi, kendi içinde ne yaptı?" },
  { title: "Önerdiğin çözümler", hint: "Kim yapacak, nasıl yapacak, parayı kim verecek?" },
]

export const rulesets: Record<RulesetId, Ruleset> = {
  hmun: {
    id: "hmun", name: "Harvard usulü", official: true, speechSeconds: 60, unfriendly: "twoThirds", quorum: 4,
    phrases: [
      ["Konuşmaya başlarken", "Honorable Chair, distinguished delegates…"],
      ["Yoklamada", "Present. / Present and voting."],
      ["Öneri verirken", "Kenya motions for…"],
      ["Usul sorusu sorarken", "Point of parliamentary inquiry."],
      ["Süreyi sorulara bırakırken", "I yield the remainder of my time to questions."],
      ["Süreyi başkana bırakırken", "I yield my time to the Chair."],
      ["Birine katılırken", "Kenya agrees with the delegate of Norway, and would add that…"],
      ["Nazikçe karşı çıkarken", "Kenya respectfully disagrees. Our concern is…"],
    ],
    source: "HMUN 2027 Guide to Delegate Preparation",
    sourceUrl: "https://www.harvardmun.org/s/HMUN-2027-Guide-to-Delegate-Preparation-bspz.pdf",
    paper: commonPaper,
    rules: [
    {"want":"Duyamıyorum, rahatsızım","say":"Point of personal privilege","how":"Konuşmacıyı bölebilen tek point budur. Bölmeyi yalnızca konuşmayı duyamıyorsan yap.","vote":"Oylama yok"},
    {"want":"Usul yanlış uygulandı","say":"Point of order","how":"Moderator hemen karar verir. Konuşmacıyı asla bölemez.","vote":"Oylama yok"},
    {"want":"Kuralı anlamadım, soracağım","say":"Point of parliamentary inquiry","how":"Kürsü boşken yapılır, konuşmacıyı bölemez. İçerik sorusu için dais’e ayrıca git.","vote":"Oylama yok"},
    {"want":"Konuşmacıya soru sormak istiyorum","say":"Point of information yok","how":"Harvard usulünde bu yok. Konuşmacı süresini sorulara bırakırsa Moderator seni seçebilir.","vote":"Kullanılmaz"},
    {"want":"Alt konuyu sırayla tartışalım","say":"Motion for a moderated caucus","how":"Konuyu, konuşma süresini ve toplam süreyi söyle.","vote":"Salt çoğunluk"},
    {"want":"Serbestçe konuşalım, blok kuralım","say":"Motion for an unmoderated caucus","how":"Yalnızca süreyi söyle. Amaç belirtmen gerekmez.","vote":"Salt çoğunluk"},
    {"want":"Caucus’un süresi yetmedi","say":"Motion to extend the caucus","how":"Ek süre, ilk sürenin yarısını geçemez.","vote":"Salt çoğunluk"},
    {"want":"Konuşma süresi değişsin","say":"Motion to change the speaking time","how":"Liste 1 dakikayla açılır. Yeni süreyi söyle.","vote":"Salt çoğunluk"},
    {"want":"Süremden artanı bırakacağım","say":"I yield my time to…","how":"Başka bir delegeye, sorulara ya da Chair’a. Yalnızca konuşmacı listesinde, moderated caucus’ta yok. Süreyi alan delege onu başkasına devredemez.","vote":"Oylama yok"},
    {"want":"Kişiliğime saldırıldı","say":"Right of reply","how":"Kabul edilirse 30 saniyelik konuşma hakkı verir. Karara itiraz edilemez.","vote":"Moderator karar verir"},
    {"want":"Kararları tanıtalım","say":"Motion to introduce the resolutions","how":"Director onayı ve yeterli sponsor ile imzacı gerekir. Authors’ panel sunar, sonra soru alır.","vote":"Salt çoğunluk"},
    {"want":"Kararı değiştirelim","say":"Motion to introduce an amendment","how":"Tanıtmak için salt çoğunluk gerekir. Bütün sponsorlar kabul ederse friendly olur ve hemen eklenir. Biri bile karşıysa unfriendly olur. Değişikliğe değişiklik yapılamaz.","vote":"Unfriendly kabulü için üçte iki"},
    {"want":"Oylamaya geçelim","say":"Motion to enter voting procedure","how":"Kabul edilirse tartışma kapanır ve kararlar hemen oylanır.","vote":"Oranı rehberde ayrıca yazmıyor"},
    {"want":"Kararların oylama sırası değişsin","say":"Motion to reorder resolutions","how":"Tartışma kapandıktan sonra yapılır. İstediğin sırayı söyle.","vote":"Salt çoğunluk"},
    {"want":"Maddeleri ayrı oylayalım","say":"Motion to divide the question","how":"Önce bölme fikri, sonra nasıl bölüneceği oylanır. Giriş maddeleri ayrılamaz.","vote":"Her aşamada salt çoğunluk"},
    {"want":"Oturuma ara verelim","say":"Motion to suspend the meeting","how":"Bir sonraki oturuma kadar ara verir.","vote":"Salt çoğunluk"},
    {"want":"Konferansı bitirelim","say":"Motion to adjourn the meeting","how":"Komitenin bütün çalışmasını bitirir.","vote":"Salt çoğunluk"},
    {"want":"Herkes sırayla konuşsun","say":"Motion for a round robin","how":"Specialized Body ve kriz komitelerinde. Amacı ve süreyi söyle.","vote":"Salt çoğunluk"},
  ],
  },
  una: {
    id: "una", name: "UNA-USA tarzı", official: false, speechSeconds: 90, unfriendly: "simple", quorum: 4,
    source: "Yaygın uygulama", paper: commonPaper,
    rules: [
    {"want":"Duyamıyorum, rahatsızım","say":"Point of personal privilege","how":"Rahatsızlığı bildirir. Duyamıyorsan konuşmacıyı bölebilirsin.","vote":"Oylama yok"},
    {"want":"Usul yanlış uygulandı","say":"Point of order","how":"Kural ihlalini başkana bildirir. Konuşmacıyı bölme izni konferansa göre değişir.","vote":"Oylama yok"},
    {"want":"Kuralı anlamadım, soracağım","say":"Point of parliamentary inquiry","how":"Usul sorusu sorarsın. Kürsü boşken yapılır.","vote":"Oylama yok"},
    {"want":"Alt konuyu sırayla tartışalım","say":"Motion for a moderated caucus","how":"Konuyu, toplam süreyi ve konuşma süresini söyle.","vote":"Salt çoğunluk"},
    {"want":"Serbestçe konuşalım, blok kuralım","say":"Motion for an unmoderated caucus","how":"Süreyi söyle.","vote":"Salt çoğunluk"},
    {"want":"Gündem sırasını belirleyelim","say":"Motion to set the agenda","how":"Önce hangi konunun konuşulacağını önerirsin.","vote":"Salt çoğunluk"},
    {"want":"Süremden artanı bırakacağım","say":"I yield my time to…","how":"Başkana, başka bir delegeye ya da sorulara bırakabilirsin.","vote":"Oylama yok"},
    {"want":"Ülkeme ya da bana hakaret edildi","say":"Right of reply","how":"Başkana başvurursun.","vote":"Başkan karar verir"},
    {"want":"Taslağımızı sunalım","say":"Motion to introduce a draft resolution","how":"Başkan taslağı onayladıktan sonra yapılır.","vote":"Çoğunlukla salt çoğunluk"},
    {"want":"Taslağı değiştirelim","say":"Amendment","how":"Yazılı verilir. Bütün sponsorlar kabul ederse friendly olur ve oylanmadan eklenir.","vote":"Unfriendly için oylama gerekir"},
    {"want":"Tartışma bitsin, oylamaya geçelim","say":"Motion to close debate","how":"Kabul edilirse taslaklar oylanır.","vote":"Genelde üçte iki"},
    {"want":"Ülkeler tek tek oy versin","say":"Motion for a roll call vote","how":"Alfabetik sırayla sözlü oylama yapılır.","vote":"Konferansa göre değişir"},
    {"want":"Maddeleri ayrı oylayalım","say":"Motion to divide the question","how":"Karar maddelerini ayırmayı önerir.","vote":"Salt çoğunluk"},
    {"want":"Oturuma ara verelim","say":"Motion to suspend the meeting","how":"Oturuma ara verir.","vote":"Salt çoğunluk"},
    {"want":"Komiteyi kapatalım","say":"Motion to adjourn the meeting","how":"Konferansın sonunda çalışmayı bitirir.","vote":"Salt çoğunluk"},
  ],
  },
  thimun: {
    id: "thimun", name: "THIMUN usulü", official: true, speechSeconds: 60, unfriendly: "simple", quorum: 3,
    source: "THIMUN The Hague Student Officer Manual 2026",
    sourceUrl: "https://thehague.thimun.org/wp-content/uploads/2026/01/THIMUN-Hague-Student-Officer-Manual-2026-2.pdf",
    alsoSource: "THIMUN Vakfı, General Rules of Procedure",
    alsoSourceUrl: "https://foundation.thimun.org/wp-content/uploads/2023/08/Booklet-11-General-Rules-of-Procedure.pdf",
    paper: commonPaper,
    flow: [
      ["Lobbying ve merging", "Delegeler taslaklarını birleştirir, main submitter seçer ve co-submitter toplar. Lahey 2026’da en az 20 co-submitter gerekiyor."],
      ["Onay", "Taslağı önce başkanlar, sonra Approval Panel inceler. Lahey 2026 kılavuzunda sınır üç sayfa, Aralık 2026 delege rehberinde iki A4 sayfası."],
      ["Opening speeches", "Seçilen delegasyonlar en çok bir dakika konuşur."],
      ["Kararın okunması", "Main submitter ana karar maddelerini okur. Başkan open debate süresini söyler."],
      ["Open debate", "Main submitter konuşur, soru alır, sözü başkana ya da başka bir delegasyona bırakır. Sonra lehte ve aleyhte konuşanlar karışık gelir. Lahey 2026’da ilk 20 dakika değişiklik alınmaz."],
      ["Closed debate", "Değişiklik önerisi gelirse önce lehte, sonra aleyhte konuşulur ve oylanır. Ardından karar tartışması kaldığı yerden sürer."],
      ["Oylama", "Bütün delegasyonlar oy verir. Evet hayırdan fazlaysa karar geçer. Eşitlikte düşer."],
    ],
    phrases: [
      ["Söz alınca", "Honourable chairs, fellow delegates…"],
      ["Soru sorarken", "Is the speaker aware that…?"],
      ["Soruya açıkken", "The delegate is open to any and all points of information."],
      ["Sözü başkana bırakırken", "The delegate yields the floor to the Chair."],
      ["Değişiklik sunarken", "The delegate would like to move an amendment."],
      ["Öneriyi desteklerken", "Second!"],
      ["Öneriye itiraz ederken", "Objection!"],
    ],
    rules: [
    {"want":"Duyamıyorum, rahatsızım","say":"Point of personal privilege","how":"Konuşmacıyı bölebilen tek point budur ve yalnızca konuşma duyulmuyorsa. Diğer rahatsızlıkları başkanlığa notla ilet.","vote":"Oylama yok"},
    {"want":"Usul yanlış uygulandı","say":"Point of order","how":"Ayağa kalkıp söylenir. Az önce olan bir usul hatasıyla ilgili olmalı. Konuşmacıyı bölemez, tartışılmaz.","vote":"Başkan karar verir"},
    {"want":"Kuralı anlamadım, soracağım","say":"Point of parliamentary inquiry","how":"Kurallar hakkında başkana sorulur. Lahey’de notla iletilir. Bazı belgelerde “enquiry” diye geçer.","vote":"Oylama yok"},
    {"want":"Başkana konu hakkında soru soracağım","say":"Point of information to the Chair","how":"Kurallar dışındaki bilgi soruları içindir. Lahey’de notla iletilir.","vote":"Oylama yok"},
    {"want":"Konuşmacıya soru soracağım","say":"Point of information to the speaker","how":"Konuşmacı soruya açıksa ve başkan söz verirse sorulur. Kısa ve soru biçiminde olmalı. Önüne tek cümlelik giriş koyabilirsin.","vote":"Oylama yok"},
    {"want":"Bir soru daha sormak istiyorum","say":"Request for a follow-up","how":"Pek teşvik edilmez. Başkan yararlı bulur, konuşmacı da kabul ederse bir tane sorulabilir.","vote":"Başkan karar verir"},
    {"want":"Sözü başka delegasyona vereyim","say":"I yield the floor to…","how":"Söz arka arkaya yalnızca bir kez devredilir. Sözü devralan, onu başkana bırakır. Başkan devri reddedebilir.","vote":"Başkan karar verir"},
    {"want":"Kararı değiştirelim","say":"Amendment to the first degree","how":"Söz almadan önce yazılı gönder, open debate sırasında söz alınca sun. Tek bir maddeyle ilgili olmalı. Closed debate ile tartışılır.","vote":"Salt çoğunluk, çekimser olabilir"},
    {"want":"Değişikliği değiştirelim","say":"Amendment to the second degree","how":"Yalnızca ilk değişikliğin aleyhte süresinde sunulur. Geçerse ilk değişiklik de geçmiş sayılır. Üçüncü derece yoktur.","vote":"Salt çoğunluk, çekimser olabilir"},
    {"want":"Değişiklik oylanmadan eklensin","say":"Friendly amendment yok","how":"THIMUN’da her değişiklik oylanır. Yazım hatalarını başkan kendisi düzeltir.","vote":"Kullanılmaz"},
    {"want":"Oylamaya geçelim","say":"Motion to move to the previous question","how":"Destek (second) gerekir. İtiraz çıkarsa düşer, tartışma sürer. Değişikliğin lehte süresindeyken verilirse aleyhte süreye geçilir.","vote":"Oylama yok, itiraz düşürür"},
    {"want":"Tartışma süresi uzasın","say":"Motion to extend debate time","how":"Delegeden gelirse destek (second) gerekir.","vote":"Başkan karar verir"},
    {"want":"Oylar yanlış sayıldı","say":"Request for a recount","how":"Sonuç yakınsa ve başkan sayım hatası görürse yeniden sayılır. Herkes aynı oyu verir. Lahey’de roll-call ve division of the house yapılmaz. Vakıf kitapçığı yakın sonuçta roll-call’a izin verir.","vote":"Başkan karar verir"},
    {"want":"Başkanın kararına itirazım var","say":"Appeal the decision of the Chair","how":"Vakıf kitapçığında var, Lahey 2026 kılavuzunda geçmiyor. Tartışılmaz.","vote":"Karara karşı üçte iki"},
    {"want":"Kararı şimdilik kenara koyalım","say":"Motion to table the resolution","how":"Vakıf kitapçığında var, Lahey 2026 kılavuzunda geçmiyor. Tartışılmaz. Geri getirmek üçte iki ister.","vote":"Salt çoğunluk"},
    {"want":"Serbestçe konuşalım, blok kuralım","say":"Caucus yok","how":"Kılavuzda moderated ya da unmoderated caucus bulunmaz. Blok kurma işi baştaki lobbying süresinde yapılır.","vote":"Kullanılmaz"},
  ],
  },
}

export const defaultRuleset: RulesetId = "hmun"
export const rulesetOptions = Object.values(rulesets).map(r => [r.id, r.name] as [string, string])
