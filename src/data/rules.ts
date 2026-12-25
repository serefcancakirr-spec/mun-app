export interface Rule { want: string; say: string; how: string; vote: string }
export type RulesetId = "hmun" | "una" | "thimun"
export interface Ruleset {
  id: RulesetId
  name: string
  source: string
  sourceUrl?: string
  /** Kurallar resmî bir kitaptan mı alındı, yoksa yaygın uygulama mı? */
  official: boolean
  /** Hazır olmayan kural setleri seçeneklerde görünmez. */
  hidden?: boolean
  aiBanned: boolean
  noPrewriting: boolean
  speechSeconds: number
  unfriendly: "simple" | "twoThirds"
  strict: { title: string; text: string }[]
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
    id: "hmun", name: "Harvard MUN (HMUN)", official: true, aiBanned: true, noPrewriting: true, speechSeconds: 60, unfriendly: "twoThirds",
    source: "HMUN 2027 Guide to Delegate Preparation",
    sourceUrl: "https://www.harvardmun.org/s/HMUN-2027-Guide-to-Delegate-Preparation-bspz.pdf",
    strict: [
      { title: "Yapay zekâ yok", text: "Hazırlıkta da konferansta da yasak. Cezası diskalifiye olabilir." },
      { title: "Hazır belge yok", text: "Working paper, karar ve direktifler komitede yazılır." },
      { title: "Cihaz yok", text: "Resmî tartışmada ve moderated caucus’ta elektronik cihaz kullanılamaz. Notlarını kâğıda bas." },
      { title: "Kaynaksız alıntı yok", text: "Başkasının sözünü ve fikrini kaynağıyla ver." },
    ],
    paper: [
      { title: "A. Background of the Topic", hint: "Ülkene göre sorunun ana unsurları ve kök nedenleri neler?" },
      { title: "B. Position Taken by Your Delegation", hint: "Ulusal çıkarların ve politikaların ne? Hangi adımları istiyorsun?" },
      { title: "C. Proposed Solutions", hint: "Ne yapılmalı? Önerilerine en büyük itiraz nereden gelir?" },
    ],
    rules: [
    {"want":"Duyamıyorum, rahatsızım","say":"Point of personal privilege","how":"Konuşmacıyı bölebilen tek point budur. Bölmeyi yalnızca konuşmayı duyamıyorsan yap.","vote":"Oylama yok"},
    {"want":"Usul yanlış uygulandı","say":"Point of order","how":"Moderator hemen karar verir. Konuşmacıyı asla bölemez.","vote":"Oylama yok"},
    {"want":"Kuralı anlamadım, soracağım","say":"Point of parliamentary inquiry","how":"Kürsü boşken yapılır, konuşmacıyı bölemez. İçerik sorusu için dais’e ayrıca git.","vote":"Oylama yok"},
    {"want":"Konuşmacıya soru sormak istiyorum","say":"Point of information yok","how":"HMUN bunu tanımaz. Konuşmacı süresini sorulara bırakırsa Moderator seni seçebilir.","vote":"Kullanılmaz"},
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
    id: "una", name: "UNA-USA tarzı", official: false, aiBanned: false, noPrewriting: false, speechSeconds: 90, unfriendly: "simple",
    source: "Yaygın uygulama", strict: [], paper: commonPaper,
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
    id: "thimun", name: "THIMUN tarzı", hidden: true, official: false, aiBanned: false, noPrewriting: false, speechSeconds: 120, unfriendly: "simple",
    source: "Yaygın uygulama", strict: [], paper: commonPaper,
    rules: [
    {"want":"Duyamıyorum, rahatsızım","say":"Point of personal privilege","how":"Konuşmacıyı yalnızca duyamıyorsan bölebilirsin.","vote":"Oylama yok"},
    {"want":"Usul yanlış uygulandı","say":"Point of order","how":"Başkanın usul hatasını bildirir. Konuşmacıyı bölmez.","vote":"Oylama yok"},
    {"want":"Kuralı anlamadım, soracağım","say":"Point of parliamentary enquiry","how":"Usul sorusu sorarsın. Kürsü boşken yapılır.","vote":"Oylama yok"},
    {"want":"Konuşmacıya soru soracağım","say":"Point of information to the speaker","how":"Konuşmacı soruları kabul ederse, tek cümlelik bir soru sorarsın.","vote":"Oylama yok"},
    {"want":"Sözü başka delegeye vereyim","say":"I yield the floor to…","how":"Söz genelde yalnızca bir kez devredilir.","vote":"Oylama yok"},
    {"want":"Kararı değiştirelim","say":"Amendment","how":"Başkana yazılı gönderirsin, söz alınca sunarsın. Lehte ve aleyhte konuşulur.","vote":"Salt çoğunluk"},
    {"want":"Tartışma süresi uzasın","say":"Motion to extend debate time","how":"Karar başkanındır.","vote":"Başkan karar verir"},
    {"want":"Oylamaya geçelim","say":"Motion to move to the previous question","how":"Tartışmayı kapatıp oylamaya geçmeyi önerir. Karşı çıkan varsa başkan karar verir.","vote":"İtiraz ve başkan kararı"},
    {"want":"Oylama çok yakın çıktı","say":"Motion to divide the house","how":"Oylama çekimsersiz ve tek tek tekrarlanır.","vote":"Başkan karar verir"},
  ],
  },
}

export const defaultRuleset: RulesetId = "hmun"
/** Seçim listesi. Kayıtlı konferansın gizli bir seti varsa o da görünür. */
export const rulesetOptions = (current?: RulesetId): [string, string][] =>
  Object.values(rulesets).filter(r => !r.hidden || r.id === current).map(r => [r.id, r.name])
