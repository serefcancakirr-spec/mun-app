import type { Detail } from './details'
import type { Lesson } from './lessons'

const house: [string, string] = ['ABD Temsilciler Meclisi, House Explained', 'https://www.house.gov/the-house-explained']
const crs: [string, string] = ['Kongre Araştırma Servisi, Temsilciler Meclisi’nde yasama', 'https://sgp.fas.org/crs/misc/95-563.pdf']
const icj: [string, string] = ['ICJ, Divan nasıl çalışır?', 'https://www.icj-cij.org/how-the-court-works']
const amun: [string, string] = ['AMUN 2025, Uluslararası Adalet Divanı', 'https://www.amun.org/handbooks/2025/2025-handbook/icj-2025']
const memo: [string, string] = ['YMCA Minnesota, memorial yazma rehberi', 'https://web.archive.org/web/2024/https://www.ymcamn.org/sites/default/files/yig_MUN%202017%20Memorial%20Writing%20Guide.pdf']
const pcc: [string, string] = ['MUNBU 2026 komiteleri', 'https://munbu.bilkent.edu.tr/?page_id=9046']
const wto: [string, string] = ['WTO, kararlar kimin?', 'https://www.wto.org/english/thewto_e/whatis_e/tif_e/org1_e.htm']
const osce: [string, string] = ['AGİT, karar alma', 'https://www.osce.org/node/660025']

/** Meclis, mahkeme, kriz türleri ve uzlaşı dersleri */
export const moreLessons: Lesson[] = [
  {
    id: 'cesit', special: 'kriz', title: 'SCC, JCC, HCC, FCC, PCC: hangisi ne?', goal: 'Komitenin kısaltmasını görünce seni nasıl bir kriz beklediğini bileceksin.', sources: [pcc],
    body: [
      'SCC tek odada geçen krizdir. Herkes aynı kabinededir, ama herkesin gizli bir planı olabilir. Rakibin yanında oturuyor.',
      'JCC’de iki ya da daha çok oda vardır. Bir odanın kararı öbürüne haber olarak gider. Savaşan iki taraf ya da rakip iki şirket olabilir.',
      'HCC geçmişte bir günde başlar. Tarihi bilmek işine yarar, ama sonucu siz değiştirebilirsiniz. Karakterin geleceği bilmez.',
      'FCC bir kitapta, filmde ya da hayalî bir gelecekte geçer. Gerçek kaynak aramak yerine o dünyanın kurallarını öğrenirsin.',
      'PCC, yani Parliamentary Crisis Cabinet, krizi meclisle birleştirir. Hem gizli emir yazarsın hem de mecliste oy toplarsın.',
    ],
    words: [['Single Crisis Cabinet (SCC)', 'Tek odada geçen kriz.'], ['Historical Crisis Cabinet (HCC)', 'Geçmişte başlayan kriz.'], ['Fictional / Futuristic Crisis Cabinet (FCC)', 'Hayalî bir dünyada ya da gelecekte geçen kriz.'], ['Parliamentary Crisis Cabinet (PCC)', 'Meclis ile krizi birleştiren komite.'], ['Coalition', 'Birlikte hükûmet kuran partiler.'], ['Vote of confidence', 'Meclisin hükûmete güvenip güvenmediğini soran oylama.']],
    example: { title: 'Aynı haber, beş komite', lines: ['Haber: Limandaki işçiler greve gitti.', 'SCC: Ulaştırma bakanı suçu ticaret bakanına atıyor.', 'JCC: Öbür oda grevi gizlice destekliyor.', 'HCC: Yıl 1926, kimsenin cep telefonu yok.', 'FCC: Liman Mars’ta, işçiler robot.', 'PCC: Hükûmet üç oyla ayakta, bir parti desteğini çekebilir.'], note: 'Olay aynı, ama ilk hamlen her birinde değişir. Örnekler hayalîdir.' },
    mistake: { wrong: 'Kısaltmayı bilmeden hazırlanmak. FCC bir konferansta “fictional”, başka birinde “futuristic” olabilir.', right: 'Study guide’ın kapağındaki açık adı okumak ve emin değilsen konferansa sormak.' },
    todo: { text: 'Kendi komitenin sayfasını aç, sana en çok ne gerekeceğini gör.', href: '#komiteler', link: 'Komiteni bul' },
    questions: [
      { q: 'HCC 1914’te başlıyor. Hangisini bilebilirsin?', options: ['1914’e kadar olanları', 'Savaşın ne zaman biteceğini', 'Bugünkü sınırları'], answer: 0, why: 'Karakterin başlangıç tarihinden sonrasını bilmez.' },
      { q: 'PCC’de yalnızca gizli not yazmak neden yetmez?', options: ['Not yazmak yasaktır', 'Mecliste oy toplaman da gerekir', 'Backroom yoktur'], answer: 1, why: 'PCC krizle meclisi birleştirir.' },
      { q: 'FCC’ye nasıl hazırlanırsın?', options: ['BM kararlarını ezberlerim', 'Hazırlanmam, hepsi uydurma', 'O dünyanın kurallarını ve karakterimi okurum'], answer: 2, why: 'Kurgu da olsa o dünyanın kendi kuralları vardır.' },
    ],
  },
  {
    id: 'temsil', special: 'temsil', title: 'Temsilciler Meclisi ve parlamentolar', goal: 'Bir milletvekili gibi konuşabilecek ve yasanı oylamadan geçirebileceksin.', sources: [house, crs],
    body: [
      'Mecliste bir ülkeyi değil, seni seçen insanları temsil edersin. ABD Temsilciler Meclisi’nde oy hakkı olan 435 üye vardır. Nüfusu çok olan eyaletin daha çok temsilcisi olur ve herkes iki yılda bir yeniden seçilir.',
      'Senato’dan en büyük farkı hızdır. Tartışma süresini çoğunluk belirler, küçük bir grup oylamayı uzun süre engelleyemez. Konuşmalar kısadır, değişiklik önerilerinde çoğu zaman beş dakika verilir.',
      'Büyük tasarılar önce Rules Committee’den geçer. Bu kurul ne kadar konuşulacağını ve hangi değişikliklerin önerilebileceğini belirler. Oturumu Speaker yönetir.',
      'Yasa için oy verenlerin yarıdan fazlası yeter. Herkesin sevdiği tasarılar “suspension of the rules” ile hızlı geçer, ama o zaman üçte iki gerekir.',
      'Başka meclislerde de üç soru işini görür: Parti mi, bölge mi önde gelir? Yasayı kim önerir? Kaç oy gerekir? Avrupa Parlamentosu’nda siyasi grubun, Avam Kamarası’nda partin çok önemlidir.',
    ],
    words: [['Representative', 'Bir seçim bölgesinin temsilcisi.'], ['Speaker of the House', 'Meclisi yöneten kişi.'], ['Rules Committee', 'Tartışmanın süresini ve kurallarını belirleyen kurul.'], ['Suspension of the rules', 'Üçte iki oyla hızlı geçirme yolu.'], ['Constituents', 'Seni seçen bölge halkı.'], ['Opposition', 'Muhalefet.']],
    example: { title: 'Bir dakikalık meclis konuşması', en: true, lines: ['Madam Speaker, I rise in support of this bill.', 'In my district, one bridge closed and three towns lost their school bus.', 'This bill repairs small bridges first, because no one else will.', 'It costs less than one day of delay on our highways.', 'I urge my colleagues to vote yes, and I yield back.'], note: 'Konuşma uydurmadır. Bölgeden gerçek bir sorunla başlıyor ve tek bir şey istiyor.' },
    mistake: { wrong: 'Muhalefettekileri “düşman” gibi görüp hiç konuşmamak.', right: 'Oyları saymak ve eksik oylar için bölgesine iş gelecek bir üyeyle konuşmak.' },
    todo: { text: 'Bölgeni ve partini bul, sonra tasarını bölüm bölüm yaz.', href: '#yaz', link: 'Tasarını yaz' },
    questions: [
      { q: 'Temsilciler Meclisi’nde 400 üye oy verdi. Yasa için en az kaç evet gerekir?', options: ['201', '240', '267'], answer: 0, why: 'Oy verenlerin yarıdan fazlası yeter.' },
      { q: 'Tasarını “suspension of the rules” ile geçirmek istiyorsun. Ne gerekir?', options: ['Speaker’ın tek başına onayı', 'Üçte iki oy', 'Senato’nun izni'], answer: 1, why: 'Hızlı yol daha çok destek ister.' },
      { q: 'Hangi cümle bir temsilciye yakışır?', options: ['The United States believes…', 'The delegation of Kenya supports…', 'The families in my district need…'], answer: 2, why: 'Temsilci bölgesindeki insanlardan söz eder.' },
    ],
  },
  {
    id: 'mahkeme', special: 'mahkeme', title: 'Mahkeme komitesi nasıl işler?', goal: 'Yargıç ve avukat rollerini, davanın sırasını ve kararın nasıl çıktığını bileceksin.', sources: [icj, amun],
    body: [
      'Mahkemede karar taslağı yazılmaz, bir dava çözülür. Avukatlar bir tarafı savunur. Yargıçlar ise hiçbir ülkeyi savunmaz, kendi ülkesini bile.',
      'Dava bir sırayla ilerler: yazılı metinler, açılış konuşmaları, kanıtlar, yargıçların soruları, kapanış, kapalı görüşme ve karar. Konferansın sırayı kısaltabilir.',
      'Mahkemeler aynı işi yapmaz. ICJ devletler arasındaki davalara, ICC kişilerin suçlarına bakar. AİHM’de ise çoğunlukla bir kişi bir devlete karşı başvurur.',
      'Önce şu sorulur: Bu mahkeme bu davaya bakabilir mi? Buna jurisdiction, yani yetki denir. Yetki yoksa haklı olmak yetmez.',
      'Yargıçlar kendi aralarında tartışıp oylar. Çoğunluğun görüşü karar olur. Katılmayan yargıç dissenting opinion yazar, sonuca başka nedenle katılan ise separate ya da concurring opinion yazar.',
    ],
    words: [['Jurisdiction', 'Mahkemenin davaya bakma yetkisi.'], ['Applicant / Respondent', 'Davayı açan / kendini savunan taraf.'], ['Advocate', 'Bir tarafın avukatı.'], ['Evidence', 'Kanıt.'], ['Precedent', 'Örnek alınan eski karar.'], ['Dissenting opinion', 'Çoğunluğa katılmayan yargıcın yazısı.']],
    example: { title: 'Hayalî bir dava', lines: ['A ülkesi nehrin üstüne baraj yaptı.', 'B ülkesi: “Suyumuz yarıya indi, anlaşmayı bozdunuz.”', 'A ülkesi: “Anlaşma barajı yasaklamıyor, kuraklık vardı.”', 'Yargıç: “Barajdan önce B ülkesine haber verdiniz mi?”', 'Karar: Baraj yasak değil, ama haber vermemek anlaşmaya aykırı.'], note: 'Karar iki tarafı da kısmen haklı buldu. Bir davada her soru ayrı ayrı cevaplanır.' },
    mistake: { wrong: 'Avukatken “Bu haksızlık!” demekle yetinmek.', right: '“Anlaşmanın 5. maddesi haber vermeyi şart koşuyor. Haber verilmedi.” Kural, olay, sonuç.' },
    todo: { text: 'Rolünü öğren: Yargıç mısın, avukat mı? Sonra davanın özetini iki cümleyle yaz.', href: '#arastir', link: 'Davanı araştır' },
    questions: [
      { q: 'Kendi ülkenin davasında yargıçsın. Ne yaparsın?', options: ['Ülkemi savunurum', 'Kurala ve kanıta göre karar veririm', 'Oy kullanmam'], answer: 1, why: 'Yargıç tarafsızdır, ülkesini temsil etmez.' },
      { q: 'Bir kişi soykırımla suçlanıyor. Hangi mahkeme?', options: ['ICC', 'ICJ', 'WTO'], answer: 0, why: 'ICC kişileri, ICJ devletleri ilgilendiren davalara bakar.' },
      { q: 'Çoğunluğun kararına katılmıyorsun. Ne yazarsın?', options: ['Press release', 'Amendment', 'Dissenting opinion'], answer: 2, why: 'Katılmayan yargıç nedenini ayrı bir görüşte açıklar.' },
    ],
  },
  {
    id: 'dilekce', special: 'mahkeme', title: 'Memorial ve yargıç görüşü yazmak', goal: 'Bir iddiayı kural, olay ve sonuç sırasıyla kurabileceksin.', sources: [memo, icj],
    body: [
      'Memorial, avukatın mahkemeye verdiği yazılı savunmadır. Üç parçası vardır: olaylar, hukuki iddialar ve mahkemeden istediğin şey.',
      'Olayları tarafsız bir dille ve tarih sırasıyla yaz. Canını sıkan olayı saklama, karşı taraf onu söyler. Sen önce söyle ve açıkla.',
      'Her iddia dört adımda kurulur: Soru ne? Kural ne diyor? Bu olaya nasıl uyuyor? Sonuç ne? İngilizcede bunun adı IRAC’tır: issue, rule, application, conclusion.',
      'En sonda ne istediğini madde madde yaz: “The Court should declare that…” Mahkeme istemediğin şeyi veremez.',
      'Yargıçsan aynı adımları iki taraf için de yaparsın. Güçlü bulmadığın iddiayı da yaz ve neden kabul etmediğini söyle.',
    ],
    words: [['Memorial / Brief', 'Avukatın yazılı savunması.'], ['Prayer for relief', 'Mahkemeden istenenler.'], ['Issue', 'Mahkemenin cevaplayacağı soru.'], ['Holding', 'Mahkemenin verdiği cevap.'], ['Majority opinion', 'Çoğunluğun yazdığı karar.'], ['Counterargument', 'Karşı tarafın iddiası.']],
    example: { title: 'Bir iddia', en: true, lines: ['Issue: Did State A have to inform State B before building the dam?', 'Rule: Article 5 of the River Treaty requires notice of any large project.', 'Application: State A began to build in March. State B learned about it from the news in June.', 'Conclusion: State A violated Article 5.'], note: 'Ülkeler ve anlaşma hayalîdir. Her satır bir öncekine dayanıyor.' },
    mistake: { wrong: 'On zayıf iddiayı arka arkaya sıralamak.', right: 'En güçlü iki üç iddiayı seçmek ve her birini bir kurala, bir de kanıta bağlamak.' },
    todo: { text: 'Yaz sayfasında soruları cevapla. Memorial ya da yargıç görüşün kendiliğinden kurulsun.', href: '#yaz', link: 'Metnini yaz' },
    questions: [
      { q: 'İddianda kural ve sonuç var. Ne eksik?', options: ['Kuralın olaya nasıl uyduğu', 'Daha sert bir dil', 'Bir teşekkür'], answer: 0, why: 'Kural ile sonucu olaya uygulama bağlar.' },
      { q: 'Elinde müvekkiline zarar veren bir belge var ve karşı taraf da biliyor. Ne yaparsın?', options: ['Belge yokmuş gibi yaparım', 'Önce ben anlatır, nedenini açıklarım', 'Belgeyi değiştiririm'], answer: 1, why: 'Kendin açıklarsan yargıcın güvenini kazanırsın.' },
      { q: '“The Court should declare that State A violated Article 5.” Bu cümle nereye yazılır?', options: ['Olaylara', 'Kaynaklara', 'Mahkemeden istenenlere'], answer: 2, why: 'Prayer for relief, mahkemeden ne istediğini söyler.' },
    ],
  },
  {
    id: 'uzlasi', special: 'uzlasi', title: 'Uzlaşıyla karar almak: WTO, NATO, G20', goal: 'Oylama olmayan bir komitede herkesin kabul edeceği cümleyi bulabileceksin.', sources: [wto, osce],
    body: [
      'WTO, NATO, G20 ve AGİT gibi kurumlarda kararlar uzlaşıyla, yani consensus ile alınır. Oy saymak yerine itiraz eden var mı diye bakılır.',
      'Uzlaşı herkesin metni sevmesi demek değildir. Kimsenin “Bunu kabul edemem” dememesi yeter. WTO’da toplantıda açıkça itiraz edilmezse metin geçer.',
      'Bu yüzden tek bir ülke bile çok güçlüdür. Küçük bir ülkeyi temsil ediyorsan itirazın büyük ülkeninki kadar sayılır.',
      'İtiraz eden ülkeye üç şey önerebilirsin: daha yumuşak bir fiil, daha uzun bir süre ya da onun için bir istisna. Hepsini birden verirsen metin anlamsızlaşır.',
      'Sonunda çoğu zaman karar değil, bildiri yazılır: declaration ya da communiqué. MUN’da bazı başkanlar yine de oylama yapar, kılavuzuna bak.',
    ],
    words: [['Consensus', 'Kimsenin itiraz etmemesi.'], ['Declaration', 'Ortak bildiri.'], ['Tariff', 'Gümrük vergisi.'], ['Subsidy', 'Devletin üreticiye verdiği para desteği.'], ['Transition period', 'Kurala uymak için verilen süre.'], ['To block', 'Kararı tek başına durdurmak.']],
    example: { title: 'Tıkanan cümle nasıl açılır?', en: true, lines: ['First draft: Members shall end all fishing subsidies by 2027.', 'Objection: Our small fishers cannot live without support.', 'Second draft: Members shall end subsidies for large fishing fleets by 2029.', 'Added: Developing members may take three more years.', 'Result: No objection.'], note: 'Örnek uydurmadır. Yasak küçülmedi, kime uygulanacağı netleşti.' },
    mistake: { wrong: 'Çoğunluğu toplayıp itiraz eden iki ülkeyi görmezden gelmek.', right: 'Önce itiraz edenle konuşmak: “Hangi kelime değişirse kabul edersiniz?”' },
    todo: { text: 'Ülkenin vazgeçmeyeceği bir şeyi ve verebileceği bir şeyi yaz. Sonra komitenin sayfasında karar kuralına bak.', href: '#komiteler', link: 'Komiteni bul' },
    questions: [
      { q: 'WTO’da 100 ülke destekliyor, bir ülke açıkça itiraz ediyor. Uzlaşı var mı?', options: ['Var, çoğunluk yeter', 'Yok, itiraz var', 'Var, itiraz eden küçükse'], answer: 1, why: 'Uzlaşı için kimsenin açıkça itiraz etmemesi gerekir.' },
      { q: 'Bir ülke süreyi kısa buluyor. En iyi öneri?', options: ['Ona birkaç yıl ek süre vermek', 'Bütün maddeyi silmek', 'Onu toplantıdan çıkarmak'], answer: 0, why: 'Küçük bir istisna metni kurtarır.' },
      { q: 'Metni çok sevmiyorsun, ama sana zararı yok. Ne yaparsın?', options: ['Yine de engellerim', 'Salondan çıkarım', 'İtiraz etmem, görüşümü söylerim'], answer: 2, why: 'Uzlaşı herkesin aynı düşünmesi demek değildir.' },
    ],
  },
]

export const moreDetails: Record<string, Detail> = {
  cesit: {
    why: 'Aynı “kriz” kelimesi beş ayrı oyunu anlatır. Hangisinde olduğunu bilirsen doğru şeye çalışırsın.',
    heads: ['SCC: tek oda', 'JCC: karşılıklı odalar', 'HCC: geçmiş', 'FCC: hayal gücü', 'PCC: meclis ve kriz'],
    steps: { title: 'Kısaltmayı görünce', items: ['Açık adını study guide’dan yaz.', 'Olayın yılını ve yerini bul.', 'Kaç oda var, karşı tarafta kim var, öğren.', 'Karakterinin gizli hedefi ne olabilir, düşün.', 'Metin türlerini öğren: yalnızca directive mi, yasa da var mı?'] },
    phrases: [['Tarihî komitede bilgi isterken', 'Do our spies know anything about this?'], ['Öbür odaya mesaj isterken', 'I propose that we send a communiqué to the other cabinet.'], ['Mecliste destek ararken', 'If you vote for the government today, we will support your bill tomorrow.']],
    faq: [
      ['Kısaltma listede yok. Ne yapayım?', 'Konferanslar yeni kısaltmalar üretir. Study guide’ın ilk sayfasına bak ya da konferansa yaz. Karakterin varsa ve olaylar anlık değişiyorsa kriz komitesidir.'],
      ['TJCC ya da HJCC ne demek?', 'Çoğunlukla üç odalı ve tarihî JCC için kullanılır. Yine de harflerin açılımını konferansından doğrula.'],
      ['Tarihte yapılanın aynısını yapmak zorunda mıyız?', 'Hayır. Karakterinin elindekilerle mantıklı olan başka bir yolu deneyebilirsin.'],
    ],
    recap: ['Kısaltmanın açılımını study guide’dan doğrula.', 'HCC’de geleceği bilmezsin, FCC’de o dünyanın kurallarını bilirsin.', 'PCC’de hem emir yazar hem oy toplarsın.'],
  },
  temsil: {
    why: 'Mecliste kazanan, en güzel konuşan değil, oyları önceden sayan üyedir.',
    heads: ['Kimi temsil edersin?', 'Senato’dan farkı', 'Speaker ve Rules Committee', 'Kaç oy gerekir?', 'Başka parlamentolar'],
    steps: { title: 'Meclise hazırlanırken', items: ['Bölgeni, partini ve seçmenlerinin nasıl geçindiğini yaz.', 'Hangi parti çoğunlukta, kaç oy fazlası var, bul.', 'Tasarına oy verecekleri, vermeyecekleri ve kararsızları üç listeye ayır.', 'Kararsızların bölgesine yarayacak bir bölüm ekle.', 'Otuz saniyelik bir konuşma yaz.'] },
    phrases: [['Söz alırken', 'Madam Speaker, I rise in support of this bill.'], ['Karşı çıkarken', 'Mr. Speaker, I rise in opposition to this amendment.'], ['Süreyi bırakırken', 'I yield back the balance of my time.'], ['İngiltere’de soru sorarken', 'Will the Minister tell the House when this will begin?']],
    faq: [
      ['Partim karşı, bölgem istiyor. Ne yapayım?', 'İkisi de gerçek bir nedendir. Partinin yöneticileriyle konuş, bölgen için bir değişiklik iste. Olmazsa oyunun nedenini açıkça söyle.'],
      ['TBMM canlandırmasında Türkçe mi konuşulur?', 'Konferansa göre değişir. Kılavuzunda dil yazar. İngilizceyse “Mr. Speaker” ya da “Madam Speaker” diyebilirsin.'],
      ['Yasa mı yazacağız, karar mı?', 'Çoğu mecliste yasa tasarısı yazılır. Avrupa Parlamentosu’nda hem yasa önerisine değişiklik hem karar olabilir.'],
    ],
    recap: ['Önce seçmenlerin, sonra partin, sonra ülken.', 'Temsilciler Meclisi’nde çoğunluk hızlı hareket eder.', 'Oyları tartışmadan önce say.'],
  },
  mahkeme: {
    why: 'Mahkemede en sesli olan değil, kurala ve kanıta dayanan kazanır.',
    heads: ['Roller', 'Davanın sırası', 'Hangi mahkeme neye bakar?', 'Önce yetki', 'Karar ve görüşler'],
    steps: { title: 'Davaya hazırlanırken', items: ['Rolünü yaz: yargıç, davacı tarafın avukatı ya da savunma.', 'Olayları tarih sırasıyla on satıra indir.', 'Tartışılan iki soruyu yaz.', 'Her soru için bir kural ve benzer bir eski karar bul.', 'Karşı tarafın en güçlü iddiasını yaz ve cevabını hazırla.'] },
    phrases: [['Avukat söze başlarken', 'May it please the Court, I represent [state].'], ['Yargıç soru sorarken', 'Counsel, which article supports your claim?'], ['Bilmediğin soruda', 'Your Honour, I would like to return to that point in my closing statement.'], ['İtiraz ederken', 'Objection. This document was not submitted as evidence.']],
    faq: [
      ['Hukuk bilmiyorum. Katılabilir miyim?', 'Evet. Study guide’daki üç dört maddeyi iyi öğrenmen yeter. Yargıçlar uzun terimleri değil, açık düşünceyi arar.'],
      ['Haksız bulduğum tarafı savunuyorum. Ne yapayım?', 'Yalan söyleme, en iyi gerçek nedenleri bul. Her tarafın savunulma hakkı vardır.'],
      ['Yargıç olursam ne kadar konuşurum?', 'Çok. Avukatlara soru sorar, kapalı görüşmede diğer yargıçları ikna etmeye çalışır ve kararı yazarsın.'],
    ],
    recap: ['Yargıç ülkesini temsil etmez.', 'Önce yetki, sonra kural, sonra kanıt.', 'ICJ devletlere, ICC kişilere bakar.'],
  },
  dilekce: {
    why: 'Yargıçlar duruşmadan önce seni yazından tanır.',
    heads: ['Memorial’ın parçaları', 'Olayları yazmak', 'Bir iddia kurmak', 'Ne istiyorsun?', 'Yargıç görüşü'],
    steps: { title: 'Metnini yazarken', items: ['Mahkemenin cevaplayacağı soruyu tek cümleyle yaz.', 'Beş kısa olay cümlesi yaz, yanına kaynağını koy.', 'En güçlü iki kuralı seç.', 'Her kuralın altına “çünkü” ile başlayan bir olay cümlesi yaz.', 'Mahkemeden istediklerini madde madde yaz.', 'Bir arkadaşına karşı tarafı oynat.'] },
    phrases: [['Kuralı söylerken', 'Article [number] provides that…'], ['Olaya uygularken', 'In this case, the evidence shows that…'], ['İstediğini söylerken', 'For these reasons, we ask the Court to declare that…'], ['Yargıç karar yazarken', 'The Court finds, by [number] votes to [number], that…']],
    faq: [
      ['Kaç sayfa yazmalıyım?', 'Kılavuzunda yazar. Yazmıyorsa iki üç sayfa yeterlidir. Kısa ve kaynaklı bir metin uzun bir metinden iyidir.'],
      ['Eski karar bulamadım. Ne yapayım?', 'Anlaşmanın maddesi ve kanıt da yeter. Benzer davayı mahkemenin kendi sitesinde konunun İngilizcesiyle ara.'],
      ['Yargıçlar anlaşamazsa ne olur?', 'Oylanır. Azınlıkta kalan yargıç karşı görüşünü yazar. Eşitlikte ICJ’de başkanın oyu belirler.'],
    ],
    recap: ['Soru, kural, olay, sonuç.', 'Zayıf noktanı sen açıkla.', 'Mahkemeden ne istediğini açıkça yaz.'],
  },
  uzlasi: {
    why: 'Oy sayarak kazanmaya alışkın delege burada tıkanır. İtirazı çözen delege öne çıkar.',
    heads: ['Oylama yoksa ne var?', 'Uzlaşı ne demek?', 'Tek ülkenin gücü', 'İtirazı çözmek', 'Sonuç metni'],
    steps: { title: 'Bir itirazı çözerken', items: ['İtirazı kendi cümlenle tekrar et: “Sorun süre mi?”', 'Hangi kelimenin rahatsız ettiğini sor.', 'Tek bir değişiklik öner: fiil, süre ya da istisna.', 'Diğerlerinin hâlâ kabul edip etmediğine bak.', 'Metni yüksek sesle oku ve itiraz var mı diye sor.'] },
    phrases: [['İtirazı anlamaya çalışırken', 'Which word is the problem for your delegation?'], ['Orta yol önerirken', 'Could you accept this text with a three-year transition period?'], ['İtiraz ederken', 'We cannot join the consensus on this paragraph as it stands.'], ['Engellemeden görüş bildirirken', 'We will not block the text, but we want to state our concern.']],
    faq: [
      ['Kimse vazgeçmiyorsa ne olur?', 'O maddeyi ayırın ve anlaştığınız kısmı kabul edin. Kalan için yeni bir toplantı ya da çalışma grubu önerin.'],
      ['Her şeye itiraz etsem iyi olmaz mı?', 'Hayır. Gücünü bir kez, gerçekten önemli olan yerde kullan. Sürekli engelleyen ülkeyle kimse yazmak istemez.'],
      ['Başkan oylama yaparsa?', 'Kılavuzdaki kural geçerlidir. Yine de itirazları önceden çözmek işine yarar.'],
    ],
    recap: ['Uzlaşı, kimsenin itiraz etmemesidir.', 'Fiil, süre ya da istisna: birini değiştir.', 'İtiraz gücünü az ve yerinde kullan.'],
  },
}
