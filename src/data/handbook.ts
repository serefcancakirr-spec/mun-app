import type { Track } from './lessons'

/** Yazma ve usul rehberleri */
export type Block =
  | { k: 'p' | 'list' | 'steps' | 'check'; items: string[] }
  | { k: 'dl'; items: [string, string][]; en?: 'dt' | 'dd' }
  | { k: 'compare'; items: { bad: string; good: string; why: string; en?: boolean }[] }
  | { k: 'versus'; rows: [string, string, string][] }
  | { k: 'faq'; items: [string, string][] }
  | { k: 'tool'; id: 'papers' | 'speeches' | 'motion' }
export interface Section { h: string; track?: Track; blocks: Block[] }
export interface Handbook { id: string; title: string; about: string; lead: string; sections: Section[]; next: [string, string][]; sources: [string, string][] }

const p = (...items: string[]): Block => ({ k: 'p', items }), list = (...items: string[]): Block => ({ k: 'list', items }), steps = (...items: string[]): Block => ({ k: 'steps', items }), check = (...items: string[]): Block => ({ k: 'check', items })
const dl = (items: [string, string][], en?: 'dt' | 'dd'): Block => ({ k: 'dl', items, en }), faq = (...items: [string, string][]): Block => ({ k: 'faq', items }), tool = (id: 'papers' | 'speeches' | 'motion'): Block => ({ k: 'tool', id })
const cmp = (items: [string, string, string][], en = true): Block => ({ k: 'compare', items: items.map(([bad, good, why]) => ({ bad, good, why, en })) })

const hm: [string, string] = ['HMUN 2027 Guide to Delegate Preparation', 'https://www.harvardmun.org/s/HMUN-2027-Guide-to-Delegate-Preparation-bspz.pdf']
const hpp: [string, string] = ['HMUN Position Papers sayfası', 'https://www.harvardmun.org/position-papers']
const terms: [string, string] = ['HMUN 2027 Terms and Conditions', 'https://www.harvardmun.org/s/HMUN-2027-Terms-Conditions.pdf']
const tg: [string, string] = ['THIMUN Delegate Guide, Aralık 2026', 'https://thehague.thimun.org/wp-content/uploads/2026/12/Delegate-Guide-v1.pdf']
const tr: [string, string] = ['THIMUN Rules of Procedure Summary, Aralık 2026', 'https://thehague.thimun.org/wp-content/uploads/2026/12/Rules-of-Procedure-Simple-v1.pdf']
const tc: [string, string] = ['THIMUN Code of Conduct', 'https://thehague.thimun.org/code-of-conduct/']
const b6: [string, string] = ['THIMUN Booklet 6, Opening Speeches', 'https://foundation.thimun.org/wp-content/uploads/2023/08/Booklet-6-Opening-Speeches.pdf']

export const handbooks: Handbook[] = [
  {
    id: 'paper', title: 'Position paper örnekleri', about: 'Üç tam örnek, paragraf paragraf açıklama ve kontrol listesi', lead: 'Bitmiş bir yazının nasıl göründüğünü gör, sonra kendininkini yaz.',
    sections: [
      { h: 'Okuyan kişi ne arıyor?', blocks: [p('Position paper’ı komiteyi yöneten ekip okur. Üç şeyi görmek ister: Sorunu anlamış mısın? Ülkenin ne düşündüğünü biliyor musun? Uygulanabilir bir önerin var mı?', 'Harvard rehberi yazıyı üç bölüme ayırır ve her bölüm için sorular verir. Bu soruları cevaplarsan yazın kendiliğinden kurulur.'),
        dl([['A. Background of the Topic', 'Ülkene göre sorunun ana parçaları ne? Sorunun kökünde ne var?'], ['B. Position Taken by Your Delegation', 'Ülkenin bu konudaki çıkarı ne? Politikası ne? Hangi adımları görmek istiyor?'], ['C. Proposed Solutions', 'Ülkene göre ne yapılmalı? Önerine kim, neden karşı çıkar?']], 'dt')] },
      { h: 'Çıkar ve politika aynı şey değil', blocks: [p('Harvard rehberi bu ikisini ayırır. Farkı bilmek hem yazını hem pazarlığını güçlendirir.'),
        dl([['National interest', 'Ülkenin dünyada olmasını istediği şey. Pazarlığa pek açık değildir. Örnek: Kıyıların temiz kalması.'], ['National policy', 'O çıkarı korumak için izlediği yol. Pazarlığa açıktır. Örnek: Plastik poşeti yasaklamak.']], 'dt')] },
      { h: 'Üç örnek yazı', blocks: [tool('papers')] },
      { h: 'Cümleyi güçlendirmek', blocks: [cmp([
        ['Plastic is a very big problem for everyone.', 'Every year an estimated 19 to 23 million tonnes of plastic waste leak into lakes, rivers and seas.', 'Sayı, “çok büyük” sözünden daha ikna edicidir.'],
        ['Our country cares about refugees.', 'In 2021 Colombia created a ten-year temporary protection status for Venezuelans.', 'Önem verdiğini söyleme, ne yaptığını göster.'],
        ['The UN should do something about this.', 'Kenya proposes an expert group under UNEP that reviews the list every two years.', 'Kim, ne, ne zaman sorularının cevabı var.'],
        ['I think autonomous weapons are bad.', 'Austria believes that decisions over life and death must stay under meaningful human control.', 'Kişisel görüş değil, ülkenin ilkesi.'],
      ])] },
      { h: 'THIMUN’da adı policy statement', blocks: [p('THIMUN delege rehberi en çok 300 kelimelik bir policy statement ister. Beş parçası vardır:'), steps('Konuyu ve temel kelimeleri açıkla.', 'Son dönemde uluslararası düzeyde ne yapıldığını özetle.', 'İlgili belgelere değin.', 'Ülkenin genel tutumunu söyle.', 'Ülkenin politikasına uyan çözümler öner.'), p('Bu metin lobbying’de elindeki en iyi başlangıçtır. Açılış konuşmanı da ondan çıkarabilirsin.')] },
      { h: 'Biçim', blocks: [list('Harvard rehberi her konu için tek satır aralıklı bir sayfa ister. Bu yaklaşık 500 kelimedir.', 'Başına komite, konu, ülke ve okul adını yaz.', 'İki delege aynı ülkeyi temsil ediyorsa tek yazı yeter.', 'Background guide farklı bir biçim istiyorsa ona uy.', 'Kaynaklarını sona ekle.')] },
      { h: 'Göndermeden önce', blocks: [check('Her paragrafın tek bir ana fikri var.', 'Ülkenin yaptığı en az bir işi yazdım.', 'En az bir BM belgesine değindim.', 'Çözümümde kim, nasıl, ne zaman ve hangi parayla sorularının cevabı var.', 'Karşı çıkacak ülkeleri düşündüm.', 'Sayıların kaynağını açıp yeniden baktım.', '“I” kullanmadım.', 'Yazıyı yüksek sesle okudum.')] },
    ],
    next: [['#rehber/kendin', 'Kendi cümlelerinle yazmayı öğren'], ['#yaz', 'Position paper’ını yaz']], sources: [hm, hpp, tg],
  },
  {
    id: 'kendin', title: 'Yapay zekâsız yazmak', about: 'Kaynaktan kendi cümlene geçmenin yöntemi', lead: 'Boş sayfadan kendi yazına, adım adım.',
    sections: [
      { h: 'Neden kendin yazmalısın?', blocks: [list('Kürsüde sana “Bunu nasıl yapacaksınız?” diye sorulacak. Yazmadığın bir fikri savunamazsın.', 'Yazarken neyi bilmediğini fark edersin.', 'Yapay zekâ olmayan bir karar numarasını ya da sayıyı gerçekmiş gibi yazabilir.', 'Harvard’ın 2027 rehberi yapay zekâyı hazırlıkta da konferansta da kabul etmez. Position paper, konuşma ve karar metni buna dahildir. Kullanan delege diskalifiye edilebilir.')] },
      { h: 'Dört aşamalı yöntem', blocks: [steps('Oku ve kapat. Kaynaktan bir paragraf oku, sonra sayfayı kapat.', 'Türkçe anlat. Okuduğunu bir arkadaşına anlatır gibi iki cümleyle söyle ya da yaz.', 'Kısa İngilizce cümle kur. Özne, fiil, nesne. Bir cümlede tek fikir olsun.', 'Kaynağa dön. Sayıyı, adı ve tarihi kontrol et, bağlantıyı notuna ekle.')] },
      { h: 'Yöntemin bir örneği', blocks: [p('Aşağıdaki kaynak cümle bu sayfa için yazıldı, bir belgeden alınmadı.'), dl([
        ['Kaynakta yazan', 'Host communities frequently experience considerable pressure on public services following large-scale arrivals, particularly in the education sector.'],
        ['Türkçe anlatımın', 'Çok insan gelince okullar ve hastaneler yetmiyor. En çok okullar zorlanıyor.'],
        ['Kendi cümlen', 'When many people arrive at once, local schools fill up first.'],
        ['Ülkene bağla', 'Colombia therefore asks for funding that helps towns build classrooms.'],
      ])] },
      { h: 'İngilizcen yetmiyor gibi geliyorsa', blocks: [list('Kısa cümle hata değildir. BM’de de açık ve kısa anlatım tercih edilir.', 'Önce Türkçe taslak yaz. Cümle cümle değil, fikir fikir İngilizceye geçir.', 'Kelimeye sözlükten bak. Bu sitedeki Metni anla bölümünde diplomatik kalıplar var.', 'Bağlaçların az ve basit olsun: because, however, therefore, for example.', 'Bir arkadaşın ya da öğretmenin okusun. Anlamadığı cümleyi yeniden yaz.'),
        cmp([
          ['In light of the aforementioned multifaceted challenges, it is imperative to foster synergistic cooperation.', 'These problems are connected. Countries must solve them together.', 'Anlamını açıklayamayacağın kelimeyi kullanma.'],
          ['Education, which is a right that every child who lives in any country should have, is important because…', 'Every child has a right to education. Today, many children cannot use it.', 'Uzun cümleyi ikiye böl.'],
        ])] },
      { h: 'Takılınca yazdıran sorular', blocks: [p('Aklına bir şey gelmiyorsa bu soruların her birine bir cümle yaz. Sekiz cümle, yazının yarısıdır.'), steps('Bu sorundan en çok kim etkileniyor?', 'Neden hâlâ çözülmedi?', 'BM şimdiye kadar ne yaptı?', 'Ülkem bu sorunu kendi içinde yaşıyor mu?', 'Ülkem hangi adımı attı?', 'Ülkem neyi asla kabul etmez?', 'Bir şey değişecekse ilk adım ne olmalı?', 'Bunu kim yapar, parasını kim öder?')] },
      { h: 'Alıntı, kendi cümlen ve intihal', blocks: [p('Başkasının cümlesini ya da fikrini kaynağını göstermeden kullanmak intihaldir. Harvard rehberi üç türünü sayar: aynen almak, birkaç kelimeyi değiştirip kaynağı söylememek ve başka bir ödev ya da komite için yazılmış metni yeniden vermek.'),
        dl([['Aynen alıyorsan', 'Tırnak içine al ve kaynağını yaz: The report states that “…” (UNHCR, 2026).'], ['Kendi cümlenle anlatıyorsan', 'Tırnak gerekmez, ama kaynak yine gerekir: According to UNHCR, …'], ['Herkesin bildiği bir bilgiyse', 'Kaynak gerekmez. Örnek: BM 1945’te kuruldu.']])] },
      { h: 'Kaynak nasıl yazılır?', blocks: [p('Konferans bir biçim vermediyse şu sıra yeter: kurum, belgenin adı, yıl, bağlantı.'), dl([['BM kararı', 'United Nations General Assembly. Lethal autonomous weapons systems. A/RES/78/241. 2023.'], ['Kurum sayfası', 'UNEP. “Plastic Pollution.” www.unep.org/plastic-pollution. Erişim tarihi.']])] },
      { h: 'Bir hafta içinde yazma planı', blocks: [dl([['1. gün', 'Background guide’ı ve konunun Türkçe özetini oku.'], ['2. gün', 'Ülkenin resmî bir açıklamasını ve bir BM kararını bul, not al.'], ['3. gün', 'Sorun paragrafını yaz.'], ['4. gün', 'Tutum paragrafını yaz.'], ['5. gün', 'Çözüm paragrafını yaz ve karşı görüşü ekle.'], ['6. gün', 'Hiç bakma. Ara vermek hataları görünür kılar.'], ['7. gün', 'Yüksek sesle oku, kısalt, kaynakları ekle, gönder.']])] },
      { h: 'Bu yazı gerçekten senin mi?', blocks: [check('Her cümleyi Türkçe açıklayabilirim.', 'Her sayının nereden geldiğini gösterebilirim.', 'Çözümümü kâğıda bakmadan anlatabilirim.', 'Bilmediğim bir kelime kullanmadım.', 'Kaynaklarımın hepsini kendim açtım.')] },
    ],
    next: [['#arastir', 'Ülken için kaynak ara'], ['#rehber/paper', 'Örnek yazıları incele']], sources: [hm, hpp],
  },
  {
    id: 'usul', title: 'Rules of procedure', about: 'Kuralların mantığı ve Harvard ile THIMUN arasındaki farklar', lead: 'Kuralları ezberleme. Önce neden var olduklarını anla.',
    sections: [
      { h: 'Kurallar ne işe yarar?', blocks: [p('Yüz kişinin konuştuğu bir salonda üç soru vardır: Şimdi kim konuşacak? Ne hakkında konuşuyoruz? Ne zaman karar vereceğiz? Bütün usul kuralları bu üç sorunun cevabıdır.')] },
      { h: 'Salonda kim ne yapar?', blocks: [dl([['Director', 'Harvard usulünde komitenin sorumlusu. Oturumu açar ve kapatır, belgeleri onaylar.'], ['Moderator', 'Harvard usulünde tartışmayı yönetir, söz verir ve usul hatalarına karar verir.'], ['Student Officer ya da Chair', 'THIMUN’da oturumu yöneten öğrenci. Tarafsızdır.'], ['Dais', 'Başkanlık masasında oturan ekibin tamamı.']], 'dt')] },
      { h: 'Point ve motion farkı', blocks: [dl([['Point', 'Bir sorun ya da soru bildirir: Duyamıyorum, usul yanlış, kuralı anlamadım. Oylanmaz.'], ['Motion', 'Komiteye bir şey yapmayı önerir: Ara verelim, konuyu daraltalım, oylayalım. Harvard usulünde oylanır.']], 'dt'), p('Konuşmacıyı yalnızca point of personal privilege bölebilir. Onu da yalnızca konuşmayı duyamıyorsan kullan.')] },
      { h: 'Oturumun akışı', track: 'hmun', blocks: [steps('Yoklama yapılır.', 'Konuşmacı listesi açılır, ülkeler tutumunu anlatır.', 'Moderated ve unmoderated caucus’larla konu derinleşir, gruplar oluşur.', 'Gruplar working paper yazar ve sunar.', 'Onaylanan metinler resolution olur. Authors’ panel anlatır ve soruları cevaplar.', 'Amendment’lar görüşülür.', 'Oylamaya geçilir.')] },
      { h: 'Oturumun akışı', track: 'thimun', blocks: [steps('Lobbying ve merging: Taslaklar birleşir, destek toplanır.', 'Taslak onaylanır.', 'Açılış konuşmaları yapılır.', 'Main submitter kararı okur ve savunur.', 'Open debate: Lehte ve aleyhte konuşmalar gelir, sorular sorulur.', 'Amendment gelirse closed debate ile görüşülür.', 'Karar oylanır, sonraki karara geçilir.')] },
      { h: 'İki tür oylama', blocks: [p('Oylama başladığında önce hangi türde olduğunu anla.'), dl([['Procedural vote', 'Komitenin nasıl çalışacağı oylanır, örneğin caucus önerisi. Harvard usulünde herkes evet ya da hayır der, çekimser kalınmaz.'], ['Substantive vote', 'İçerik oylanır: karar ya da amendment. Çekimser kalınabilir. Harvard usulünde “present and voting” dediysen kalamazsın.']], 'dt')] },
      { h: 'Çoğunluğu hesaplamak', blocks: [p('Çekimserler hesaba katılmaz.'), dl([['20 evet, 18 hayır, 12 çekimser', 'Salt çoğunluk var, çünkü evet hayırdan fazla.'], ['19 evet, 19 hayır', 'Eşitlik. Kabul edilmez.'], ['24 evet, 12 hayır', 'Üçte iki var, çünkü evet hayırın en az iki katı.'], ['23 evet, 12 hayır', 'Üçte iki yok. Bir evet daha gerekirdi.']])] },
      { h: 'Harvard ve THIMUN yan yana', blocks: [{ k: 'versus', rows: [
        ['Tartışmanın açılması', 'Üyelerin dörtte biri. Oylama için yarıdan fazlası.', 'Delegasyonların en az üçte biri.'],
        ['Tartışma biçimi', 'Konuşmacı listesi ve caucus’lar.', 'Tek bir karar üzerinde open ya da closed debate.'],
        ['Blok kurma', 'Unmoderated caucus’ta, oturum sırasında.', 'Lobbying’de, tartışmadan önce.'],
        ['Hazır taslak', 'Konferanstan önce yazılan belge kabul edilmez. Yazma işi oturumda yapılır.', 'Delege taslağını hazırlayıp getirir. Rehber en çok iki A4 sayfası der.'],
        ['Konuşmacıya soru', 'Süre sorulara bırakılırsa sorulur. Point of information yoktur.', 'Point of information ile sorulur.'],
        ['Kalan süre', 'Delegeye, sorulara ya da başkana bırakılır.', 'Söz başka bir delegasyona arka arkaya yalnızca bir kez verilir.'],
        ['Amendment', 'Bütün sponsorlar kabul ederse friendly olur. Olmazsa üçte iki gerekir.', 'Hepsi oylanır, salt çoğunluk yeter.'],
        ['Kendinden söz etme', 'Ülke adına konuşulur.', 'Üçüncü kişi kullanılır. Tartışmada “I” ve “you” denmez.'],
      ] }] },
      { h: 'Sık sorulanlar', blocks: [faq(['Yanlış bir motion verirsem ne olur?', 'Başkan uygun olmadığını söyler ve oturum sürer. Bu her oturumda olur, kimse bunu aklında tutmaz.'], ['Bir öneri “dilatory” ne demek?', 'Başkan önerinin o an tartışmaya yaramadığını ya da zaman kaybettirdiğini düşünüyor demektir. Biraz sonra yeniden deneyebilirsin.'], ['Kural kitabı ile başkanın kararı çelişirse?', 'Harvard usulünde son karar Moderator’ındır ve tartışma yararına kuraldan ayrılabilir. Sakin bir anda nedenini sorabilirsin.'], ['Aynı anda birkaç öneri verilirse?', 'Harvard usulünde oturumun akışını en çok değiştiren öneri önce oylanır. Unmoderated caucus, moderated caucus’tan önce gelir.'])] },
    ],
    next: [['#kurallar', 'Bütün kuralları ara'], ['#rehber/motion', 'Motion ayrıntılarına geç'], ['#alistirma/durum', 'Oturum durumlarında pratik yap']], sources: [hm, tg, tr],
  },
  {
    id: 'davranis', title: 'Code of conduct', about: 'Diplomat gibi davranmak: dil, kıyafet, saygı ve güvenlik', lead: 'Konferans boyunca hem ülkeni hem okulunu temsil edersin.',
    sections: [
      { h: 'Temel ilke', blocks: [p('Karakterinde kal: Ülkenin görüşünü savun. Karakterinde kalmak, karşındakinin görüşüne saygı göstermeyi de içerir. Ülkeler anlaşamayabilir, delegeler birbirine nazik davranır.')] },
      { h: 'Konuşurken', blocks: [cmp([
        ['You are lying.', 'Kenya would like to see the source of this figure.', 'Kişiye değil, bilgiye itiraz et.'],
        ['Your country is the problem here.', 'Kenya is concerned about the effects of this policy on its neighbours.', 'Ülkeyi suçlamak yerine sonucu anlat.'],
        ['That is a stupid idea.', 'Kenya sees two difficulties with this proposal.', 'Nedenini söylersen metin de düzelir.'],
      ]), p('Biri kişiliğine saldırırsa aynı şekilde cevap verme. Harvard usulünde right of reply isteyebilirsin. Kabul edilirse 30 saniye konuşursun.')] },
      { h: 'Komite salonunda', blocks: [list('Oturuma zamanında gel ve bütün oturumlara katıl.', 'Biri konuşurken dinle, yan konuşmayı unmoderated caucus’a bırak.', 'Söz almadan konuşma, başkanın sözüne uy.', 'Not gönderirken de aynı saygılı dili kullan.', 'Sessiz kalan delegeyi konuşmaya kat. İyi diplomat herkesi masaya getirir.', 'Başkasının yazdığını kendininmiş gibi sunma. Metne katkı verenleri sponsor olarak ekle.')] },
      { h: 'Kıyafet', blocks: [p('Genel adı Western business attire: takım ya da blazer ceket, kumaş pantolon ya da etek, gömlek ya da bluz ve klasik ayakkabı. Yeni bir şey almak zorunda değilsin, sade ve düzgün olması yeter.'),
        { k: 'versus', rows: [['Ulusal kıyafet', 'Giyilebilir. Dinî kıyafet de giyilebilir.', 'Delege rehberi ulusal kostümü uygun kıyafet saymaz.'], ['Okul üniforması', 'Rehberde ayrıca geçmez.', 'Uygun sayılmaz.'], ['Spor ayakkabı ve kot', 'Business attire’a girmez.', 'Uygun sayılmaz.'], ['Şapka', 'Uygun sayılmaz.', 'Takım şapkası, atkısı ve rozeti takılmaz.']] }] },
      { h: 'Telefon ve bilgisayar', blocks: [p('Harvard usulünde konuşmacı listesi ve moderated caucus sırasında elektronik cihaz kullanılmaz. Unmoderated caucus’ta Director izin verirse kullanabilirsin. Notlarını bu yüzden kâğıda da bas.', 'THIMUN delege rehberi ise yanında getireceklerin arasında dizüstü bilgisayarı sayar.')] },
      { h: 'Dürüst çalışma', blocks: [p('Bu başlıkta Harvard’ın 2027 kuralları şöyledir. Başka bir konferansa gidiyorsan onun metnine bak.'), dl([['Pre-writing', 'Konferanstan önce yazılmış working paper, resolution ya da directive teslim edilmez. Fikir ve not hazırlayabilirsin.'], ['Plagiarism', 'Kaynak her zaman gösterilir. Metinler intihal programından geçer.'], ['AI', 'Yapay zekâ hazırlıkta da konferansta da kullanılmaz.']], 'dt'), p('THIMUN’da ise taslak kararını önceden yazıp getirmen beklenir. Bu iki usul arasındaki en önemli farklardan biridir.')] },
      { h: 'Saygı ve güvenlik', blocks: [p('Harvard, ırk, cinsiyet, cinsel yönelim, köken, din, yaş ya da engellilik temelinde taciz ve ayrımcılığı kabul etmez. İstenmeyen yakınlaşma da buna dahildir.', 'Seni rahatsız eden bir şey olursa bu senin hatan değildir. Bir güvendiğin arkadaşına söyle ve hemen danışmanına git. Danışmanına ulaşamazsan konferans görevlisine ya da sekreteryaya başvur. Komitedeki rolün, kimseye sana kötü davranma hakkı vermez.'), steps('Uzaklaş, güvende ol.', 'Danışmanına ya da konferans ekibine anlat.', 'Hatırladığın kadarını not al: ne oldu, nerede, ne zaman?', 'Bir arkadaşının başına geldiyse onu yalnız bırakma.')] },
      { h: 'Konferans gününden önce', blocks: [check('Konferansın kendi davranış kurallarını okudum.', 'Kıyafetimi denedim.', 'Notlarımı kâğıda bastım.', 'Danışmanımın telefonunu kaydettim.', 'Oturum saatlerini ve gece giriş saatini biliyorum.')] },
    ],
    next: [['#rehber/usul', 'Rules of procedure'], ['#rehber/kendin', 'Yapay zekâsız yazmak']], sources: [hm, terms, tc, tg],
  },
  {
    id: 'acilis', title: 'Opening speech', about: 'Üç örnek konuşma, süreyle prova ve kürsüde sunum', lead: 'Bir dakikada ülkeni tanıt, tek bir fikri akılda bırak.',
    sections: [
      { h: 'Bir dakikanın planı', blocks: [dl([['0–10. saniye', 'Dikkat çek: bir sayı, bir soru ya da güçlü bir cümle.'], ['10–25. saniye', 'Ülkenin tutumunu ve nedenini söyle.'], ['25–45. saniye', 'Bir ya da iki çözüm öner.'], ['45–60. saniye', 'Birlikte çalışmak istediğin ülkeleri çağır, sürenden kalanı bırak.']]), p('Bir dakika yaklaşık 130 kelimedir. 110 kelime yazarsan nefes alacak yerin de olur.')] },
      { h: 'Üç örnek konuşma', blocks: [p('Süreyi başlat ve birini yüksek sesle oku. Sonra aynı yapıyla kendi ülkeni anlat.'), tool('speeches')] },
      { h: 'Açılış cümlesi bulmak', blocks: [dl([['Sayı', 'At the end of 2025, 117.8 million people had been forced to flee.'], ['Soru', 'What would you take with you if you had ten minutes to leave?'], ['Karşıtlık', 'The world produces enough food. Yet millions go to bed hungry.'], ['Kısa cümle', 'A machine cannot stand trial.'], ['Ülkenin deneyimi', 'In 2017 Kenya banned plastic bags. Our streets changed.']], 'dd'), p('Sayı kullanacaksan yuvarla ve kaynağını bil. Şaka yapmaya çalışma, THIMUN kitapçığı da bunu önermez.')] },
      { h: 'Zayıf ve güçlü', blocks: [cmp([
        ['Hello, I am the delegate of Kenya and Kenya is a country in Africa.', 'Kenya decided not to wait. In 2017 we banned plastic carrier bags.', 'Plakanda ülkenin adı yazıyor. Süreni fikrine ayır.'],
        ['We must all work together for a better world.', 'Kenya asks coastal states to meet in the first unmoderated caucus.', 'Çağrın somutsa insanlar gerçekten yanına gelir.'],
        ['We have many solutions such as education, funding, technology, awareness and cooperation.', 'Kenya proposes one global list and one fund.', 'İki öneri akılda kalır, beş öneri kalmaz.'],
      ])] },
      { h: 'Kürsüde', blocks: [steps('Adın okununca acele etmeden yürü.', 'Mikrofonu çenenin hizasına getir.', 'Başını kaldır, salona bak, bir nefes al.', 'İlk cümleyi yavaş söyle.', 'Önemli cümleden sonra iki saniye dur.', 'Süre uyarısını duyunca son cümlene geç.', 'Teşekkür et ya da süreni bırak.'), p('Metni büyük puntoyla ve geniş aralıkla bas. Duracağın yerlere çizgi koy, vurgulayacağın kelimenin altını çiz.')] },
      { h: 'Hangi konferansta nasıl?', blocks: [{ k: 'versus', rows: [['Ne zaman?', 'Konuşmacı listesindeki ilk konuşman açılış konuşman olur.', 'Seçilen delegasyonlar, kararlar tartışılmadan önce konuşur.'], ['Süre', 'Bir dakika. Komite değiştirebilir.', 'Genellikle en çok bir dakika.'], ['Bitiriş', 'Yields its time to questions, a delegate or the Chair.', 'Teşekkür edip sözü başkana bırakırsın.']] }] },
      { h: 'Sık sorulanlar', blocks: [faq(['Süre dolarsa ne olur?', 'Başkan seni uyarır. Cümleni bitir ve teşekkür et. Son cümleni kısa tutarsan rahat edersin.'], ['Benden önceki aynı şeyi söylerse?', 'Bunu kullan: “Kenya agrees with the delegate of France and would like to add one point.” Harvard rehberi de önceki konuşmalara değinmeyi önerir.'], ['Metnin tamamını yazmalı mıyım?', 'İlk konuşman için yaz, rahatlatır. Harvard rehberi sonraki konuşmalarda tam metin yerine ana noktaları not almayı önerir.'])] },
    ],
    next: [['#yaz', 'Konuşmanı yaz ve prova et'], ['#alistirma/konus', 'Sesli konuşma alıştırması'], ['#rehber/gsl', 'GSL ayrıntılarına geç']], sources: [hm, b6, tg],
  },
  {
    id: 'motion', title: 'Motion ayrıntıları', about: 'Cümleni kuran araç, iyi öneri örnekleri ve zamanlama', lead: 'Doğru anda doğru öneriyi vermek, komiteyi yönetmektir.',
    sections: [
      { h: 'Motion cümleni kur', track: 'hmun', blocks: [p('Türünü seç, boşlukları doldur. Cümlen hazır olsun.'), tool('motion')] },
      { h: 'Motion nasıl verilir?', track: 'hmun', blocks: [steps('Başkan “Are there any points or motions on the floor?” diye sorana kadar bekle.', 'Plakanı kaldır.', 'Söz gelince ayağa kalk ve cümleni bir kerede söyle.', 'Başkan başka öneri olup olmadığını sorar.', 'Öneriler sırayla oylanır. Salt çoğunluk alan ilk öneri kabul edilir.')] },
      { h: 'İyi bir caucus konusu', track: 'hmun', blocks: [cmp([
        ['Moderated caucus on plastic pollution', 'Moderated caucus on who should finance recycling in developing countries', 'Komitenin konusu zaten plastik. Dar soru, gerçek tartışma açar.'],
        ['Moderated caucus on solutions', 'Moderated caucus on a common list of banned single-use products', 'Herkes aynı şeye cevap verirse uzlaşma çıkar.'],
        ['20-minute caucus, 2-minute speaking time', '10-minute caucus, 45-second speaking time', 'Kısa konuşma süresiyle daha çok ülke konuşur. Harvard usulünde her konuşma tam süre sayılır.'],
      ])] },
      { h: 'Hangi anda hangi öneri?', track: 'hmun', blocks: [dl([['Oturumun başı, kimse kimseyi tanımıyor', 'Önce birkaç konuşma dinle, sonra kısa bir unmoderated caucus öner.'], ['Herkes farklı şeyden söz ediyor', 'Dar konulu bir moderated caucus öner.'], ['Gruplar belli oldu, yazmak gerekiyor', '15–20 dakikalık unmoderated caucus öner.'], ['Yazı bitmek üzere, süre doldu', 'Extension öner. En çok ilk sürenin yarısı kadar olabilir.'], ['Metinler onaylandı', 'Motion to introduce the resolutions.'], ['Söylenecek yeni bir şey kalmadı', 'Motion to enter voting procedure.']])] },
      { h: 'Önce hangisi oylanır?', track: 'hmun', blocks: [p('Oturumun akışını en çok değiştiren öneri önce gelir. Aynı anda verilen öneriler şu sırayla oylanır:'), steps('Adjournment of the meeting', 'Suspension of the meeting', 'Extension of a caucus', 'Unmoderated caucus', 'Moderated caucus', 'Change of speaking time', 'Introduction of a resolution', 'Introduction of an amendment'), p('Bu sırayı kullanabilirsin. Grubun yazmak istiyorsa ve masada yalnızca moderated caucus önerileri varsa, unmoderated caucus önerin önce oylanır.', 'Aynı türden iki önerinin sırası rehberde yazmıyor. Birçok konferansta uzun olan önce oylanır.')] },
      { h: 'Önerini geçirmek', track: 'hmun', blocks: [list('Önermeden önce iki üç ülkeye söyle: “Kenya will motion for a caucus on financing. Will you support it?”', 'Konuyu yalnızca kendi grubunun değil, salonun ilgisini çekecek biçimde yaz.', 'Önerin geçerse Harvard rehberine göre konuşmacıları Moderator seçer. Hemen plakanı kaldır, ilk konuşmacılardan ol.', 'Geçmezse konuyu biraz değiştirip yeniden dene.')] },
      { h: 'THIMUN’da öneriler', track: 'thimun', blocks: [p('THIMUN’da caucus önerisi yoktur, bu yüzden motion sayısı azdır. Grup kurma işi lobbying’de biter.'), dl([['Motion to move to the previous question', 'Tartışmayı bitirip oylamaya geçmeyi önerir. Destek (second) gerekir. İtiraz çıkarsa düşer, başkan da reddedebilir.'], ['Motion to extend debate time', 'Tartışma süresini uzatmayı önerir. Destek gerekir, başkan karar verir.'], ['The delegate moves to amend the resolution by…', 'Maddeyi değiştirmeyi önerir. Yazılı hâlini söz almadan önce başkanlığa gönder.']], 'dt')] },
      { h: 'THIMUN’da zamanlama', track: 'thimun', blocks: [list('Kararın geçeceğine inanıyorsan ve yeni bir şey söylenmiyorsa previous question iyi bir andır.', 'Kararsız ülkeler varsa süreyi uzatmayı öner, onlarla notlaş.', 'Bir öneriye katılıyorsan “Second!”, karşıysan “Objection!” dersin.')] },
    ],
    next: [['#kurallar', 'Bütün motion listesi'], ['#alistirma/durum', 'Oturum durumlarında pratik yap'], ['#oyun', 'Komite oyununda dene']], sources: [hm, tg, tr],
  },
  {
    id: 'gsl', title: 'GSL: konuşmacı listesi', about: 'Listeye girmek, ne söylemek ve kalan süreyi kullanmak', lead: 'General Speakers’ List, komitenin ana konuşma sırasıdır.',
    sections: [
      { h: 'GSL nedir?', track: 'hmun', blocks: [p('Yoklamadan sonra açılır ve konu bitene kadar açık kalır. Caucus bittiğinde ya da öneriler reddedildiğinde komite bu listeye döner.', 'Konu serbesttir: Gündemdeki konunun istediğin yanından, bir working paper’dan ya da sunulmuş bir karardan söz edebilirsin.')] },
      { h: 'Listeye girmek', track: 'hmun', blocks: [steps('Moderator listeye yazılmak isteyenleri sorunca plakanı hemen kaldır.', 'Sıranı not al ve senden önceki üç ülkeyi yaz.', 'Beklerken konuşmaları dinle, konuşmana bir cevap cümlesi ekle.', 'Adın okununca salonda ol. Yoksan süreni kaybedersin.', 'Konuşman bitince listeye yeniden yazılmayı iste.'), p('Vazgeçersen yazılı notla adını sildirebilirsin. Büyük komitelerde bekleme bir saati aşabilir.')] },
      { h: 'Kaçıncı konuşma, ne söylemeli?', track: 'hmun', blocks: [dl([['İlk konuşma', 'Açılış konuşman. Tutumunu ve en önemli önerini söyle.'], ['İkinci konuşma', 'Duyduklarına cevap ver: “Several delegates spoke about funding. Kenya has a concrete idea.”'], ['Üçüncü konuşma', 'Grubunun metnini anlat ve destek iste.'], ['Oylamadan önce', 'Neden evet denmesi gerektiğini tek cümlede söyle.']])] },
      { h: 'GSL mi, moderated caucus mu?', track: 'hmun', blocks: [dl([['Konu', 'GSL’de genel, moderated caucus’ta önerilen dar konu.'], ['Sıra', 'GSL’de liste var. Moderated caucus’ta Moderator plakalar arasından seçer.'], ['Kalan süre', 'GSL’de bırakılır. Moderated caucus’ta bırakılamaz.'], ['Tarz', 'GSL’de tutumunu anlatırsın. Moderated caucus’ta bir öncekine cevap verirsin.']])] },
      { h: 'Kalan süreni bırakmak', track: 'hmun', blocks: [dl([['Kenya yields its time to questions.', 'Konuna hâkimsen en iyi seçenek. Yalnızca cevapların süreden düşer, sorular düşmez.'], ['Kenya yields its time to the delegate of Norway.', 'Aynı fikirdeki bir ülke daha iyi anlatacaksa. O ülke süreyi başkasına veremez. Önceden anlaşın.'], ['Kenya yields its time to the Chair.', 'Söyleyeceklerin bittiyse ve soru almak istemiyorsan.']], 'dt'), p('Her konuşmada yalnızca bir kez süre bırakabilirsin.')] },
      { h: 'Soru gelirse', track: 'hmun', blocks: [steps('Sorunun tamamını dinle.', 'Kısa cevap ver: önce evet ya da hayır, sonra tek neden.', 'Bilmiyorsan dürüst ol: “Kenya will discuss this with the delegate in the next caucus.”', 'Zor soruyu kendi önerine bağla: “That is why Kenya proposes a review every two years.”')] },
      { h: 'Kısa bir ikinci konuşma örneği', track: 'hmun', blocks: [dl([['Duyduğuna değin', 'Honorable Chair, the delegate of Norway asked who will pay for recycling.'], ['Cevabını ver', 'Kenya’s answer is a small fee on producers, because those who profit from plastic should help to clean it up.'], ['Çağır ve bırak', 'Delegates who agree are welcome to join our working paper. Kenya yields its time to questions.']], 'dd')] },
      { h: 'THIMUN’da GSL var mı?', track: 'thimun', blocks: [p('Hayır. THIMUN’da konuşmacı listesi yerine open debate vardır. Önce main submitter konuşur, sonra başkan plakasını kaldıranlardan söz verir.'), dl([['Söz istemek', 'The delegate of Kenya requests the floor.'], ['Tarafını söylemek', 'The delegate of Kenya wishes to speak in favour of this resolution because…'], ['Soru almak', 'The delegate is open to any and all points of information.'], ['Sözü bırakmak', 'The delegate yields the floor to the Chair.']], 'dd'), p('Konuşmadan sonra soru alman beklenir. Sözü başka bir delegasyona verebilirsin, ama bu arka arkaya yalnızca bir kez olur ve başkan izin vermelidir.')] },
    ],
    next: [['#rehber/acilis', 'Açılış konuşması örnekleri'], ['#rehber/motion', 'Motion ayrıntıları'], ['#alistirma/konus', 'Sesli konuşma alıştırması']], sources: [hm, tg, tr],
  },
]
/** Derslerin sonunda önerilen rehberler */
export const forLesson: Record<string, string[]> = { arastirma: ['kendin'], paper: ['paper', 'kendin'], konusma: ['acilis'], karar: ['kendin'], oylama: ['usul'], akis: ['gsl', 'usul'], 'h-caucus': ['motion'], 'h-karar': ['usul', 'motion'], 't-lobi': ['davranis'], 't-tartisma': ['gsl', 'usul'], 't-oylama': ['motion'], nedir: ['davranis'], komite: ['usul'] }
