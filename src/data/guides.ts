export interface Step { year: string; text: string; /** BM belge numarası */ doc?: string }
export interface Guide {
  summary: string
  stat: { value: string; text: string; source: string }
  concepts: [string, string][]
  debate: [string, string][]
  steps: Step[]
  asks: string[]
  /** Google web aramasıyla açılan başlangıç kaynakları: [ad, sorgu] */
  starts: [string, string][]
}
/** Sayıların ve son gelişmelerin kontrol edildiği tarih. */
export const checkedAt = 'Aralık 2026'
export const docUrl = (doc: string) => 'https://undocs.org/en/' + doc

/** Anahtarlar topics.ts içindeki Türkçe konu adlarıdır. */
export const guides: Record<string, Guide> = {
  'İklim göçü': {
    summary: 'Sel, kuraklık, fırtına ve yükselen deniz insanları evinden ediyor. Çoğu kendi ülkesinin içinde yer değiştiriyor. Sınırı geçenler ise 1951 Mülteci Sözleşmesi’nin tanımına çoğunlukla girmediği için hukuki bir boşlukta kalıyor.',
    stat: { value: '29,9 milyon', text: '2025’te afetlerin yol açtığı ülke içi yerinden edilme sayısı. Aynı kişi birden çok kez sayılabilir.', source: 'IDMC, GRID 2026' },
    concepts: [['Disaster displacement', 'Afet yüzünden yerinden edilme. “İklim mültecisi” hukuki bir terim değildir.'], ['Planned relocation', 'Riskli yerdeki bir topluluğun planlı biçimde taşınması.'], ['Loss and damage', 'İklim değişikliğinin önlenemeyen kayıpları ve bunların karşılanması.'], ['Adaptation', 'Değişen iklime uyum sağlayacak önlemler.']],
    debate: [['Yeni bir hukuki statü gerekir', 'Mevcut hukuk bu insanları açıkça korumuyor.'], ['Mevcut araçlar yeterli', 'Yeni statü mülteci korumasını zayıflatabilir. İnsani vize ve bölgesel anlaşmalar daha gerçekçidir.'], ['Bedeli kim ödemeli?', 'En az salım yapan ülkeler finansman ister. Yüksek salımlı ülkeler hukuki sorumluluk ifadesinden kaçınır.']],
    steps: [{ year: '2015', text: 'Nansen Girişimi, afet nedeniyle sınır geçenler için Koruma Gündemi’ni yayımladı.' }, { year: '2018', text: 'Küresel Göç Mutabakatı iklim ve afetleri göç nedenleri arasında andı.', doc: 'A/RES/73/195' }, { year: '2022', text: 'COP27’de kayıp ve zarar fonu kurulması kararlaştırıldı.' }],
    asks: ['Ülken göç veren mi, alan mı, finanse eden mi?', 'Koruma hukuki mi olmalı, gönüllü mü?', 'Yer değiştirmeden önce hangi uyum önlemi alınabilir?'],
    starts: [['IDMC küresel raporu', 'site:internal-displacement.org global report internal displacement 2026'], ['Platform on Disaster Displacement', 'Platform on Disaster Displacement protection agenda'], ['UNHCR iklim sayfaları', 'site:unhcr.org climate change displacement']],
  },
  'Mülteci krizi': {
    summary: 'Savaş ve zulümden kaçanların korunması uluslararası hukukla güvence altındadır. Sorun, yükün eşit dağılmamasıdır: mültecilerin çoğuna komşu ve çoğunlukla geliri düşük ya da orta düzeyde olan ülkeler bakıyor.',
    stat: { value: '117,8 milyon', text: '2025 sonunda dünyada zorla yerinden edilmiş kişi. Mültecileri, sığınmacıları ve ülke içinde yerinden edilenleri kapsar.', source: 'UNHCR, Global Trends 2025' },
    concepts: [['Refugee', 'Zulüm korkusuyla ülkesinin dışında bulunan ve korunma hakkı tanınan kişi.'], ['Asylum seeker', 'Başvurusu henüz karara bağlanmamış kişi.'], ['Non-refoulement', 'Kişiyi zulüm göreceği yere geri göndermeme ilkesi.'], ['Resettlement', 'Mültecinin sığındığı ülkeden üçüncü bir ülkeye yerleştirilmesi.']],
    debate: [['Zorunlu paylaşım', 'Ev sahibi ülkeler kota ve öngörülebilir finansman ister.'], ['Gönüllü katkı', 'Birçok ülke kimi kabul edeceğine kendi karar vermek ister.'], ['Geri dönüş', 'Ev sahipleri dönüşü hızlandırmak ister. Dönüşün gönüllü ve güvenli olması gerekir.']],
    steps: [{ year: '1951', text: 'Mülteci Sözleşmesi kabul edildi. 1967 Protokolü tarih ve bölge sınırını kaldırdı.' }, { year: '2016', text: 'New York Bildirisi sorumluluk paylaşımı sözü verdi.', doc: 'A/RES/71/1' }, { year: '2018', text: 'Küresel Mülteci Mutabakatı kabul edildi. Hukuken bağlayıcı değildir.', doc: 'A/RES/73/151' }],
    asks: ['Ülken 1951 Sözleşmesi’ne taraf mı, coğrafi çekincesi var mı?', 'Kaç mülteciye ev sahipliği yapıyor ya da ne kadar katkı veriyor?', 'Çalışma ve eğitim hakkı için ne öneriyorsun?'],
    starts: [['UNHCR Global Trends', 'site:unhcr.org global trends 2025'], ['UNHCR veri bulucu', 'UNHCR refugee data finder'], ['Küresel Mutabakat takibi', 'site:globalcompactrefugees.org']],
  },
  'Siber güvenlik': {
    summary: 'Devletler hastane, elektrik ağı ve seçim sistemlerine yönelik saldırıları tartışıyor. Uluslararası hukukun siber alanda geçerli olduğu kabul ediliyor, ama nasıl uygulanacağı ve yeni bir antlaşma gerekip gerekmediği konusunda görüşler ayrılıyor.',
    stat: { value: '98 imza, 4 taraf', text: 'BM Siber Suç Sözleşmesi’nin 10 Aralık 2026’daki durumu. Yürürlük için 40 onay gerekiyor.', source: 'BM Antlaşmalar Koleksiyonu, ikincil kaynaktan' },
    concepts: [['Critical infrastructure', 'Elektrik, su, sağlık gibi durması toplumu felç eden sistemler.'], ['Attribution', 'Saldırının kimden geldiğini kanıtlama. En zor sorunlardan biridir.'], ['Norms of responsible state behaviour', 'Devletlerin uyması beklenen, bağlayıcı olmayan davranış kuralları.'], ['Cybercrime', 'Bilişim suçu. Devletler arası siber güvenlikten ayrı bir konudur.']],
    debate: [['Yeni bir antlaşma gerekir', 'Rusya ve bazı ülkeler bağlayıcı yeni kurallar ister.'], ['Mevcut hukuk yeter', 'ABD ve AB ülkeleri var olan hukukun ve normların uygulanmasını önceler.'], ['Güvenlik ve özgürlük', 'Siber suç kurallarının ifade özgürlüğünü kısıtlamak için kullanılabileceği eleştirisi var.']],
    steps: [{ year: '2015', text: 'BM uzmanlar grubu sorumlu devlet davranışı için 11 norm önerdi.', doc: 'A/70/174' }, { year: '2024', text: 'Genel Kurul BM Siber Suç Sözleşmesi’ni oylamasız kabul etti.', doc: 'A/RES/79/243' }, { year: '2026', text: 'Bilişim güvenliği için kalıcı Küresel Mekanizma ilk esas oturumunu temmuzda yaptı.' }],
    asks: ['Hastanelere saldırıyı önlemek için devletler ne taahhüt etmeli?', 'Kapasitesi düşük ülkelere kim, nasıl destek verecek?', 'Ülken Siber Suç Sözleşmesi’ni imzaladı mı?'],
    starts: [['UNODA bilişim güvenliği', 'site:disarmament.unoda.org ICT security'], ['UNODC Siber Suç Sözleşmesi', 'site:unodc.org convention against cybercrime'], ['Digital Watch süreç takibi', 'site:dig.watch global mechanism ICT security']],
  },
  'Yapay zekâ ve silahlar': {
    summary: 'Otonom silahlar, devreye alındıktan sonra hedefini insan müdahalesi olmadan seçip vurabilen sistemlerdir. Asıl soru, ölüm kalım kararında insanın ne kadar denetimi kalması gerektiğidir.',
    stat: { value: '166’ya 3', text: '2024 Genel Kurul kararında evet ve hayır oyları. 15 ülke çekimser kaldı.', source: 'A/RES/79/62' },
    concepts: [['Lethal autonomous weapons systems (LAWS)', 'Ölümcül otonom silah sistemleri.'], ['Meaningful human control', 'Karar üzerinde gerçek ve yeterli insan denetimi. Tanımı tartışmalıdır.'], ['International humanitarian law', 'Savaş hukuku: sivili ayırma, ölçülülük, önlem alma.'], ['Accountability gap', 'Hata olduğunda kimin sorumlu tutulacağının belirsiz kalması.']],
    debate: [['Bağlayıcı yasak ve sınır', 'Birçok ülke ve Kızılhaç Komitesi antlaşma ister.'], ['Gönüllü ilkeler', 'Bazı askerî güçler mevcut savaş hukukunun yettiğini savunur.'], ['Hangi zemin?', 'CCW oybirliğiyle çalışır, bir ülke bile süreci durdurabilir. Genel Kurul’da çoğunluk yeter.']],
    steps: [{ year: '2019', text: 'CCW tarafları 11 yol gösterici ilkeyi kabul etti.' }, { year: '2023', text: 'Genel Kurul konu hakkındaki ilk kararını aldı.', doc: 'A/RES/78/241' }, { year: '2026', text: 'CCW Gözden Geçirme Konferansı, uzmanlar grubuna 2027 ve 2028 için bir belge hazırlama görevi verdi. Belgenin bağlayıcı olup olmayacağı açık bırakıldı.' }],
    asks: ['İnsan denetimini nasıl tanımlarsın?', 'Hangi sistemler tamamen yasaklanmalı?', 'Ülken 79/62 sayılı karara ne oy verdi?'],
    starts: [['UNODA otonom silahlar', 'site:disarmament.unoda.org lethal autonomous weapons'], ['Kızılhaç Komitesi görüşü', 'site:icrc.org autonomous weapons position'], ['Automated Decision Research ülke takibi', 'site:automatedresearch.org state positions autonomous weapons']],
  },
  'Nükleer silahsızlanma': {
    summary: 'NPT üç söze dayanır: silahı olmayanlar edinmeyecek, olanlar silahsızlanmaya yönelecek, herkes barışçıl nükleer enerjiden yararlanacak. Silahsız ülkeler ikinci sözün tutulmadığını söylüyor.',
    stat: { value: '3 kez üst üste', text: 'NPT Gözden Geçirme Konferansı 2015, 2022 ve 2026’da ortak sonuç belgesi olmadan bitti.', source: 'BM Basın, Arms Control Association' },
    concepts: [['Non-proliferation', 'Nükleer silahın yayılmasını önleme.'], ['Deterrence', 'Caydırıcılık: karşılık verme tehdidiyle saldırıyı önleme düşüncesi.'], ['Safeguards', 'IAEA’nın nükleer maddeyi denetleme sistemi.'], ['Nuclear-weapon-free zone', 'Ülkelerin anlaşmayla nükleer silahı yasakladığı bölge.']],
    debate: [['Şimdi yasaklayalım', 'TPNW ülkeleri silahın insani sonuçlarına dikkat çeker.'], ['Adım adım', 'Nükleer silahlı ülkeler ve müttefiklerinin çoğu güvenlik koşullarını öne sürer.'], ['Nükleer enerji hakkı', 'Bazı ülkeler denetimin barışçıl kullanım hakkını kısıtlamamasını ister.']],
    steps: [{ year: '1968', text: 'NPT imzaya açıldı, 1970’te yürürlüğe girdi.' }, { year: '1996', text: 'Nükleer denemeleri yasaklayan CTBT kabul edildi. Hâlâ yürürlükte değil.' }, { year: '2017', text: 'Nükleer Silahların Yasaklanması Antlaşması (TPNW) kabul edildi, 2021’de yürürlüğe girdi. Nükleer silahlı ülkeler taraf değil.' }, { year: '2026', text: 'ABD ile Rusya arasındaki New START 5 Şubat’ta yerine yenisi gelmeden sona erdi.' }],
    asks: ['Ülken NPT ve TPNW’ye taraf mı?', 'Nükleer şemsiye altında bir ittifakta mı?', 'Güven artırmak için hangi küçük adım kabul görür?'],
    starts: [['UNODA nükleer silahlar', 'site:disarmament.unoda.org nuclear weapons treaties'], ['IAEA güvence sistemi', 'site:iaea.org safeguards explained'], ['Arms Control Association', 'site:armscontrol.org NPT review conference 2026']],
  },
  'Hafif silah kaçakçılığı': {
    summary: 'Tabanca, tüfek ve makineli tüfekler çatışmaların ve suçun en yaygın araçlarıdır. Yasal üretilen silahlar zayıf depolar, sahte belgeler ve gözenekli sınırlar yüzünden yasa dışı pazara kayıyor.',
    stat: { value: '1 milyardan fazla', text: 'Dünyadaki tahmini ateşli silah sayısı. Büyük bölümü sivillerin elinde.', source: 'Small Arms Survey, 2018 yayını' },
    concepts: [['Small arms and light weapons (SALW)', 'Bir kişinin ya da küçük bir ekibin taşıyabildiği silahlar.'], ['Diversion', 'Yasal silahın yetkisiz kişilere kayması.'], ['Marking and tracing', 'Silahı işaretleme ve kaynağına kadar izleme.'], ['End-user certificate', 'Silahı gerçekte kimin kullanacağını gösteren belge.']],
    debate: [['Daha sıkı aktarım denetimi', 'Çatışmadan etkilenen ülkeler satıcıların sorumluluğunu vurgular.'], ['Egemenlik ve meşru savunma', 'Bazı ülkeler iç mevzuata ve yasal ticarete müdahale istemez.'], ['Mühimmat', 'Kuralların mühimmatı ne ölçüde kapsayacağı uzun süredir tartışılıyor.']],
    steps: [{ year: '2001', text: 'BM Eylem Programı kabul edildi. Siyasi bağlayıcılığı vardır, hukuki değildir.', doc: 'A/CONF.192/15' }, { year: '2001', text: 'Ateşli Silahlar Protokolü kabul edildi.', doc: 'A/RES/55/255' }, { year: '2013', text: 'Silah Ticareti Antlaşması (ATT) kabul edildi, 2014’te yürürlüğe girdi.', doc: 'A/RES/67/234B' }],
    asks: ['Ülken silah üreten mi, ithal eden mi, transit mi?', 'ATT’ye taraf mı?', 'Depo güvenliği ve izleme için parayı kim verecek?'],
    starts: [['Small Arms Survey', 'site:smallarmssurvey.org illicit trafficking'], ['UNODA hafif silahlar', 'site:disarmament.unoda.org small arms programme of action'], ['UNODC ateşli silahlar', 'site:unodc.org firearms trafficking study']],
  },
  'Terörle mücadele': {
    summary: 'BM’nin terör için ayrıntılı kuralları var, ama üzerinde anlaşılmış tek bir terör tanımı yok. Tartışma güvenlik önlemleri, insan hakları ve terörün kök nedenleri arasında dönüyor.',
    stat: { value: '140’a 3', text: 'Küresel Strateji’nin Temmuz 2026 gözden geçirme oylaması. Önceki gözden geçirmeler oylamasız kabul edilmişti.', source: 'BM Basın, GA/12767' },
    concepts: [['Foreign terrorist fighters', 'Terör amacıyla başka ülkeye giden kişiler.'], ['Violent extremism', 'Şiddet içeren aşırıcılık. Terörden daha geniş bir kavramdır.'], ['Terrorist financing', 'Terörün finansmanı.'], ['Conditions conducive to terrorism', 'Terörü besleyen koşullar: çatışma, dışlanma, zayıf yönetim.']],
    debate: [['Önce güvenlik', 'Sınır, istihbarat ve finansman denetimi güçlendirilmeli.'], ['Önce haklar', 'Geniş tanımlar muhalefeti bastırmak için kullanılabilir.'], ['Tanım sorunu', 'İşgale karşı direnişin ve devlet şiddetinin tanımdaki yeri ülkeleri bölüyor.']],
    steps: [{ year: '2001', text: 'Güvenlik Konseyi terör finansmanını suç saymayı zorunlu kıldı.', doc: 'S/RES/1373(2001)' }, { year: '2006', text: 'BM Küresel Terörle Mücadele Stratejisi kabul edildi. Dört sütunu var.', doc: 'A/RES/60/288' }, { year: '2019', text: 'Güvenlik Konseyi terör finansmanına odaklanan kararını aldı.', doc: 'S/RES/2462(2019)' }, { year: '2026', text: 'Strateji’nin dokuzuncu gözden geçirmesi kabul edildi.' }],
    asks: ['Ülken terörden doğrudan etkileniyor mu?', 'Önlemlerin insan haklarına uygunluğu nasıl denetlenecek?', 'Gençlerin radikalleşmesine karşı ne öneriyorsun?'],
    starts: [['BM Terörle Mücadele Ofisi', 'site:un.org/counterterrorism global strategy'], ['Güvenlik Konseyi CTED', 'site:un.org CTED terrorism trends'], ['ICCT analizleri', 'site:icct.nl global counter-terrorism strategy ninth review']],
  },
  'Su kıtlığı': {
    summary: 'Su hem insan hakkı hem tarım, enerji ve sanayi girdisidir. Kuraklık, nüfus ve kötü yönetim kıtlığı artırıyor. Nehirler birden çok ülkeden geçtiği için konu diplomatik bir soruna da dönüşüyor.',
    stat: { value: 'yaklaşık 2,1 milyar', text: 'Güvenli içme suyuna erişemeyen insan sayısı.', source: 'BM Genel Sekreteri, Aralık 2026 Su Konferansı' },
    concepts: [['Water stress', 'Su talebinin yenilenebilir kaynağa göre yüksek olması.'], ['Transboundary waters', 'Birden çok ülkenin paylaştığı nehir, göl ve yeraltı suyu.'], ['Upstream and downstream', 'Yukarı ve aşağı kıyıdaş ülkeler. Çıkarları çoğu zaman çatışır.'], ['WASH', 'Su, sanitasyon ve hijyen hizmetleri.']],
    debate: [['Yukarı kıyıdaşlar', 'Kalkınma ve baraj hakkını, egemenliği vurgular.'], ['Aşağı kıyıdaşlar', 'Önceden bildirim ve zarar vermeme ilkesini ister.'], ['Hak mı, hizmet mi?', 'Suyun fiyatlandırılması ve özel sektörün rolü tartışmalıdır.']],
    steps: [{ year: '1997', text: 'BM Su Yolları Sözleşmesi kabul edildi, 2014’te yürürlüğe girdi.', doc: 'A/RES/51/229' }, { year: '2010', text: 'Genel Kurul suya ve sanitasyona erişimi insan hakkı olarak tanıdı.', doc: 'A/RES/64/292' }, { year: '2026', text: 'BM Su Konferansı aralıkta Abu Dabi’de yapıldı. Sonraki konferans 2028’de Duşanbe’de.' }],
    asks: ['Ülken yukarı kıyıdaş mı, aşağı kıyıdaş mı?', 'Ortak nehirler için bir anlaşması var mı?', 'Tarımda su kaybını azaltmak için ne önerirsin?'],
    starts: [['UN-Water', 'site:unwater.org water scarcity'], ['WHO ve UNICEF su verileri', 'JMP washdata drinking water country data'], ['Su Konferansı özeti', 'site:enb.iisd.org 2026 UN Water Conference summary']],
  },
  'Gıda güvenliği': {
    summary: 'Dünya herkese yetecek kadar gıda üretiyor, ama çatışma, iklim ve yoksulluk erişimi engelliyor. Açlık azalıyor, ancak düşüş bölgelere göre çok farklı ve 2030 hedefi için yetersiz.',
    stat: { value: '645 milyon', text: '2025’te açlık yaşayan insan sayısı, dünya nüfusunun yüzde 7,8’i.', source: 'FAO ve ortakları, SOFI 2026' },
    concepts: [['Food security', 'Herkesin yeterli, güvenli ve besleyici gıdaya her zaman erişebilmesi.'], ['Famine', 'Kıtlık: ölçütleri olan, en ağır açlık düzeyi.'], ['Food sovereignty', 'Toplulukların kendi gıda sistemine karar verme hakkı.'], ['Export restrictions', 'Gıda ihracatını sınırlama. Dünya fiyatlarını yükseltebilir.']],
    debate: [['Acil yardım', 'Kriz bölgelerine hızlı finansman ve erişim gerekir.'], ['Uzun vadeli üretim', 'Yardım bağımlılığı yerine yerel tarıma yatırım istenir.'], ['Ticaret', 'Gıda ithal edenler açık pazar ister. Bazı üreticiler önce iç pazarını korur.']],
    steps: [{ year: '2004', text: 'FAO gıda hakkı için gönüllü rehber ilkeleri kabul etti.' }, { year: '2015', text: 'Açlığı 2030’a kadar bitirmek SDG 2 olarak benimsendi.', doc: 'A/RES/70/1' }, { year: '2018', text: 'Güvenlik Konseyi sivilleri aç bırakmanın savaş yöntemi olarak kullanılmasını kınadı.', doc: 'S/RES/2417(2018)' }],
    asks: ['Ülken gıda ithal mi ediyor, ihraç mı?', 'Çatışma bölgesinde yardım nasıl güvenle ulaşır?', 'Küçük çiftçi için hangi destek işe yarar?'],
    starts: [['SOFI 2026 raporu', 'site:fao.org SOFI 2026 state of food security'], ['Dünya Gıda Programı', 'site:wfp.org hunger hotspots'], ['Kıtlık sınıflandırması', 'IPC integrated food security phase classification famine explained']],
  },
  'Kız çocuklarının eğitimi': {
    summary: 'Dünya genelinde kızların okula kayıt oranı erkeklere yaklaştı, ama ortalama büyük farkları gizliyor. Yoksulluk, erken evlilik, çatışma ve güvensiz okul yolu özellikle ortaöğretimde kızları okuldan koparıyor.',
    stat: { value: '133 milyon', text: 'Okul dışındaki kız çocuğu ve genç kadın sayısı. Toplam 273 milyon kişi okul dışında.', source: 'UNESCO, GEM 2026' },
    concepts: [['Gender parity', 'Kız ve erkeklerin sayıca eşit katılımı.'], ['Gender equality', 'Sayının ötesinde, eşit fırsat ve muamele.'], ['Child marriage', '18 yaşından önce evlilik. Okulu bırakmanın hem nedeni hem sonucudur.'], ['Conditional cash transfer', 'Çocuk okula devam ettikçe aileye verilen nakit destek.']],
    debate: [['Evrensel hak', 'Eğitim hakkı kültürel gerekçeyle kısıtlanamaz.'], ['Yerel koşullar', 'Bazı ülkeler dış baskı yerine ulusal politikalara saygı ister.'], ['Kaynak', 'Düşük gelirli ülkeler öğretmen, okul ve ulaşım için dış finansman bekler.']],
    steps: [{ year: '1979', text: 'CEDAW kabul edildi. 10. madde eğitimde eşitliği düzenler.', doc: 'A/RES/34/180' }, { year: '2015', text: 'SDG 4 ve SDG 5 nitelikli eğitim ve eşitlik hedeflerini koydu.', doc: 'A/RES/70/1' }, { year: '2021', text: 'Güvenlik Konseyi silahlı çatışmada eğitimin korunması kararını aldı.', doc: 'S/RES/2601(2021)' }],
    asks: ['Ülkende kızlar en çok hangi kademede okulu bırakıyor?', 'Asıl engel para mı, güvenlik mi, toplumsal baskı mı?', 'Hangi program ölçülebilir sonuç vermiş?'],
    starts: [['UNESCO GEM Raporu', 'site:unesco.org GEM report 2026 girls out of school'], ['UNICEF kız eğitimi', 'site:unicef.org girls education'], ['Malala Fund', 'site:malala.org girls secondary education']],
  },
  'Kadına yönelik şiddet': {
    summary: 'Kadına yönelik şiddet hem insan hakları ihlali hem halk sağlığı sorunudur. Yasalar yaygınlaştı, ama uygulama, sığınak, veri ve yargıya erişim eksik kalıyor. Oranlar 2000’den bu yana çok az değişti.',
    stat: { value: '840 milyon', text: 'Hayatında eş, partner şiddeti ya da cinsel şiddet yaşamış kadın sayısı. Neredeyse üç kadından biri.', source: 'WHO, Kasım 2025' },
    concepts: [['Gender-based violence', 'Toplumsal cinsiyete dayalı şiddet.'], ['Intimate partner violence', 'Eş ya da partner şiddeti.'], ['Femicide', 'Kadının cinsiyeti nedeniyle öldürülmesi.'], ['Due diligence', 'Devletin şiddeti önleme, soruşturma ve cezalandırma yükümlülüğü.']],
    debate: [['Bağlayıcı standartlar', 'Ortak hukuki tanım, denetim ve veri istenir.'], ['Ulusal ve kültürel hassasiyet', 'Bazı ülkeler aile ve cinsiyet tanımlarına itiraz eder.'], ['Ceza mı, önleme mi?', 'Yalnızca ceza yetmez. Eğitim, sığınak ve ekonomik destek gerekir.']],
    steps: [{ year: '1993', text: 'Kadına Yönelik Şiddetin Önlenmesi Bildirisi kabul edildi.', doc: 'A/RES/48/104' }, { year: '1995', text: 'Pekin Eylem Platformu şiddeti on iki öncelikli alandan biri saydı.' }, { year: '2000', text: 'Güvenlik Konseyi kadın, barış ve güvenlik kararını aldı.', doc: 'S/RES/1325(2000)' }, { year: '2011', text: 'Avrupa Konseyi İstanbul Sözleşmesi’ni imzaya açtı. Türkiye 2021’de çekildi.' }],
    asks: ['Ülken CEDAW’a ve bölgesel sözleşmelere taraf mı?', 'Şiddet verisi düzenli toplanıyor mu?', 'Sığınak ve hukuki destek nasıl finanse edilecek?'],
    starts: [['WHO tahminleri', 'site:who.int violence against women 840 million'], ['UN Women verileri', 'site:unwomen.org facts figures ending violence against women'], ['CEDAW ülke raporları', 'site:ohchr.org CEDAW concluding observations']],
  },
  'Çocuk işçiliği': {
    summary: 'Çocuğun yaşına uygun ev işi çocuk işçiliği sayılmaz. Eğitimini, sağlığını ya da gelişimini bozan iş sayılır. Sayılar düşüyor, ama dünya 2025’te bitirme hedefini kaçırdı.',
    stat: { value: '138 milyon', text: '2024’te çalıştırılan çocuk sayısı. Yaklaşık 54 milyonu tehlikeli işte, yüzde 61’i tarımda.', source: 'ILO ve UNICEF, 2025 raporu' },
    concepts: [['Child labour', 'Çocuğa zarar veren ya da eğitimini engelleyen iş.'], ['Worst forms of child labour', 'Kölelik, silahlı çatışma, cinsel sömürü ve tehlikeli iş gibi en kötü biçimler.'], ['Supply chain', 'Ürünün ham maddeden rafa kadar geçtiği zincir.'], ['Social protection', 'Ailenin çocuğu çalıştırmaya mecbur kalmamasını sağlayan destekler.']],
    debate: [['Yasak ve denetim', 'Asgari yaş, iş yeri denetimi ve ithalat kısıtı istenir.'], ['Önce yoksulluk', 'Gelir desteği olmadan yasak, çocukları daha gizli işlere itebilir.'], ['Şirket sorumluluğu', 'Zincir denetiminin zorunlu mu gönüllü mü olacağı tartışmalıdır.']],
    steps: [{ year: '1973', text: 'ILO 138 sayılı Asgari Yaş Sözleşmesi kabul edildi.' }, { year: '1989', text: 'Çocuk Haklarına Dair Sözleşme’nin 32. maddesi ekonomik sömürüyü yasakladı.', doc: 'A/RES/44/25' }, { year: '1999', text: 'ILO 182 sayılı En Kötü Biçimler Sözleşmesi kabul edildi. 2020’de bütün ILO üyeleri onaylamış oldu.' }],
    asks: ['Ülkende çocuklar en çok hangi sektörde çalışıyor?', 'Okul masrafı ve aile geliri nasıl desteklenecek?', 'İthalatçı ülkeler hangi sorumluluğu almalı?'],
    starts: [['ILO ve UNICEF 2024 tahminleri', 'site:ilo.org child labour global estimates 2024'], ['UNICEF verileri', 'site:data.unicef.org child labour'], ['ILO sözleşme onayları', 'ILO NORMLEX ratification C182 C138']],
  },
  'İnsan ticareti': {
    summary: 'İnsan ticareti, kişinin zor ya da aldatmayla sömürü amacıyla kontrol altına alınmasıdır. Sınır geçmek şart değildir. Göçmen kaçakçılığından farklıdır, ama kaçak yollar insanları ticarete açık hâle getirir.',
    stat: { value: 'yüzde 38', text: '2022’de tespit edilen mağdurlar içinde çocukların payı. Tespit edilmeyenler bu sayının dışındadır.', source: 'UNODC Küresel Raporu 2024' },
    concepts: [['Trafficking in persons', 'Eylem, araç ve sömürü amacı içeren insan ticareti. Çocuklarda araç şartı aranmaz.'], ['Smuggling of migrants', 'Göçmen kaçakçılığı: çıkar karşılığı sınırdan yasa dışı geçirme.'], ['Forced labour', 'Ceza tehdidi altında, istek dışı çalıştırma.'], ['Non-punishment principle', 'Mağdurun, zorla işlettirilen suçlardan cezalandırılmaması.']],
    debate: [['Kolluk ağırlıklı', 'Sınır denetimi ve ağır ceza öne çıkarılır.'], ['Mağdur odaklı', 'Oturma izni, barınma ve ceza almama güvencesi istenir.'], ['Talep tarafı', 'Kaynak ülkeler, varış ülkelerinin ucuz emek talebini de tartışmak ister.']],
    steps: [{ year: '2000', text: 'Palermo Protokolü ilk ortak hukuki tanımı getirdi.', doc: 'A/RES/55/25' }, { year: '2010', text: 'BM Küresel Eylem Planı kabul edildi, mağdurlar için gönüllü fon kuruldu.', doc: 'A/RES/64/293' }, { year: '2026', text: 'UNODC yeni Küresel Raporu’nu aralıkta yayımladı. En güncel sayılar için ona bak.' }],
    asks: ['Ülken kaynak mı, geçiş mi, varış ülkesi mi?', 'Mağdurlar suçlu muamelesi görmeden nasıl korunacak?', 'İnternetten kandırmaya karşı ne yapılmalı?'],
    starts: [['UNODC Küresel Raporu', 'site:unodc.org global report trafficking in persons 2026'], ['ILO zorla çalıştırma', 'site:ilo.org forced labour global estimates'], ['Palermo Protokolü metni', 'site:ohchr.org protocol prevent suppress punish trafficking in persons']],
  },
  'Salgın hazırlığı': {
    summary: 'COVID-19 aşı, veri ve malzemeye erişimde büyük eşitsizlik gösterdi. Ülkeler WHO Pandemi Anlaşması’nda uzlaştı, ama virüs örneklerinin ve bunlardan doğan yararın nasıl paylaşılacağı hâlâ müzakere ediliyor.',
    stat: { value: '14,9 milyon', text: '2020 ve 2021’de COVID-19 ile bağlantılı tahmini fazladan ölüm.', source: 'WHO, 2022 tahmini' },
    concepts: [['PABS', 'Patojene erişim ve yarar paylaşımı: örneği veren ülkenin aşı ve ilaçtan pay alması.'], ['International Health Regulations (IHR)', 'Sağlık tehditlerini bildirme ve yönetme kuralları. Bağlayıcıdır.'], ['Technology transfer', 'Üretim bilgisinin başka ülkelere aktarılması.'], ['Vaccine equity', 'Aşıya adil erişim.']],
    debate: [['Güvenceli yarar paylaşımı', 'Gelişmekte olan ülkeler örnek karşılığında kesin pay ister.'], ['Yenilikçilik ve patent', 'İlaç sanayisi güçlü ülkeler teknoloji aktarımının gönüllü olmasını savunur.'], ['Egemenlik', 'Bazı ülkeler WHO’nun yetkisinin artmasından çekinir. Anlaşma WHO’ya karantina emretme yetkisi vermez.']],
    steps: [{ year: '2005', text: 'Uluslararası Sağlık Tüzüğü yenilendi. 2024’te yeniden değiştirildi.' }, { year: '2025', text: 'Dünya Sağlık Asamblesi Pandemi Anlaşması’nı mayısta kabul etti.' }, { year: '2026', text: 'PABS eki yetişmedi, müzakere uzatıldı. Hedef Mayıs 2027. Ek bitmeden anlaşma imzaya açılmıyor.' }],
    asks: ['Ülken aşı üretiyor mu, ithal mi ediyor?', 'Örnek paylaşan ülke karşılığında ne almalı?', 'Yoksul ülkelerin erken uyarı sistemini kim finanse edecek?'],
    starts: [['WHO Pandemi Anlaşması', 'site:who.int pandemic agreement PABS annex'], ['WHO sağlık tüzüğü', 'site:who.int international health regulations'], ['Health Policy Watch haberleri', 'site:healthpolicy-watch.news pandemic agreement PABS']],
  },
  'Dış borç ve kalkınma': {
    summary: 'Borç doğru yatırıma giderse kalkınmayı hızlandırır. Faizler yükselince ülkeler okul ve hastane yerine borç ödemeye para ayırıyor. Alacaklılar çeşitlendiği için borcu yeniden düzenlemek de zorlaştı.',
    stat: { value: '995 milyar dolar', text: 'Gelişmekte olan ülkelerin 2025’te kamu borcu için ödediği net faiz.', source: 'UNCTAD, A World of Debt 2026' },
    concepts: [['Debt sustainability', 'Borcun temel hizmetleri çökertmeden ödenebilmesi.'], ['Debt restructuring', 'Vade, faiz ya da ana paranın yeniden düzenlenmesi.'], ['Private creditors', 'Tahvil sahipleri ve bankalar gibi özel alacaklılar.'], ['Debt swap', 'Borcun bir kısmını çevre ya da eğitim yatırımıyla değiştirme.']],
    debate: [['BM çatısında borç düzeni', 'Birçok gelişmekte olan ülke bağlayıcı ve adil bir mekanizma ister.'], ['Mevcut kurumlar', 'Alacaklı ülkeler IMF, Paris Kulübü ve G20 çerçevesini tercih eder.'], ['Şeffaflık', 'Hem gizli krediler hem borçlunun mali yönetimi tartışılır.']],
    steps: [{ year: '2015', text: 'Addis Ababa Eylem Gündemi kalkınma finansmanı çerçevesini kurdu.', doc: 'A/RES/69/313' }, { year: '2015', text: 'Genel Kurul devlet borcu yeniden yapılandırması için temel ilkeleri kabul etti.', doc: 'A/RES/69/319' }, { year: '2020', text: 'G20 Ortak Çerçevesi başlatıldı.' }, { year: '2025', text: 'Sevilla’daki dördüncü Kalkınma Finansmanı Konferansı yeni taahhütler kabul etti.' }],
    asks: ['Ülken borçlu mu, alacaklı mı?', 'Özel alacaklılar nasıl masaya oturtulacak?', 'Silinen borcun halka yaradığı nasıl izlenecek?'],
    starts: [['UNCTAD A World of Debt', 'site:unctad.org world of debt 2026'], ['Dünya Bankası borç verileri', 'site:worldbank.org international debt report'], ['IMF Ortak Çerçeve açıklaması', 'site:imf.org common framework debt treatments explained']],
  },
  'Denizlerde kirlilik': {
    summary: 'Denizdeki kirliliğin büyük bölümü karadan gelir. Plastik en görünür kısmıdır, ama gübre, atık su ve petrol de önemlidir. Bağlayıcı bir plastik antlaşması için görüşmeler sürüyor.',
    stat: { value: '19–23 milyon ton', text: 'Her yıl göl, nehir ve denizlere sızan tahmini plastik atık.', source: 'UNEP' },
    concepts: [['Full life cycle', 'Plastiğin üretimden atığa bütün ömrü. Müzakerenin ana düğümüdür.'], ['Microplastics', 'Beş milimetreden küçük plastik parçaları.'], ['Extended producer responsibility', 'Üreticinin ürünün atığından da sorumlu olması.'], ['Areas beyond national jurisdiction', 'Hiçbir ülkenin yetkisinde olmayan açık deniz.']],
    debate: [['Üretimi sınırla', 'Birçok ülke üretim ve zararlı kimyasallara küresel sınır ister.'], ['Atığı yönet', 'Petrol ve petrokimya üreten birçok ülke geri dönüşüme odaklanır.'], ['Finansman', 'Gelişmekte olan ülkeler altyapı için ayrı fon ister.']],
    steps: [{ year: '1982', text: 'BM Deniz Hukuku Sözleşmesi deniz çevresini koruma yükümlülüğü getirdi.' }, { year: '2022', text: 'BM Çevre Asamblesi bağlayıcı plastik antlaşması için müzakere başlattı.', doc: 'UNEP/EA.5/Res.14' }, { year: '2025', text: 'Cenevre’deki müzakere turu anlaşma olmadan bitti.' }, { year: '2026', text: 'Açık Deniz Anlaşması (BBNJ) 17 Ocak’ta yürürlüğe girdi. Plastikte yeni başkan seçildi, sonraki tur Mart 2027’de bekleniyor.' }],
    asks: ['Ülken plastik ya da petrol üreticisi mi?', 'Kıyı ve ada ülkelerinin zararını kim karşılayacak?', 'Üretim sınırı mı, atık yönetimi mi, ikisi birden mi?'],
    starts: [['UNEP plastik müzakereleri', 'site:unep.org intergovernmental negotiating committee plastic pollution'], ['IISD müzakere özeti', 'site:iisd.org INC-5.3 plastics treaty explainer'], ['BBNJ Anlaşması', 'site:un.org BBNJ agreement']],
  },
  'Uzayın silahlanması': {
    summary: 'Uydular haberleşme, navigasyon ve erken uyarı için vazgeçilmez. 1967 Antlaşması yörüngeye kitle imha silahı koymayı yasaklar, ama konvansiyonel silahları ve yerden uyduya atılan füzeleri açıkça yasaklamaz.',
    stat: { value: '164’e 12', text: 'Sorumlu davranış normları hakkındaki 2020 Genel Kurul kararının evet ve hayır oyları. 6 ülke çekimser kaldı.', source: 'A/RES/75/36' },
    concepts: [['ASAT', 'Uyduyu vurmak ya da bozmak için geliştirilen silah.'], ['Space debris', 'Yörüngedeki çöp. Tek bir çarpışma binlerce parça doğurabilir.'], ['Dual-use', 'Hem sivil hem askerî amaçla kullanılabilen teknoloji.'], ['PAROS', 'Uzayda silahlanma yarışının önlenmesi başlıklı BM gündemi.']],
    debate: [['Bağlayıcı silah yasağı', 'Rusya ve Çin uzaya silah yerleştirmeyi yasaklayan antlaşma önerir.'], ['Davranış kuralları', 'ABD, Birleşik Krallık ve AB ülkeleri önce sorumlu davranış normlarını savunur.'], ['Doğrulama', 'Bir uydunun silah olup olmadığını denetlemek çok zordur.']],
    steps: [{ year: '1967', text: 'Dış Uzay Antlaşması yürürlüğe girdi.', doc: 'A/RES/2222(XXI)' }, { year: '2020', text: 'Genel Kurul sorumlu davranış normları sürecini başlattı.', doc: 'A/RES/75/36' }, { year: '2022', text: 'Genel Kurul enkaz yaratan uydu vurma denemelerinin yapılmaması çağrısında bulundu.', doc: 'A/RES/77/41' }, { year: '2024', text: 'Güvenlik Konseyi’nde uzaya nükleer silah yerleştirilmemesine dair taslağı Rusya veto etti.' }],
    asks: ['Ülkenin uydusu ya da uzay programı var mı?', 'Yasak silahı mı, davranışı mı hedeflemeli?', 'Enkazı azaltmanın maliyetini kim üstlenecek?'],
    starts: [['UNODA uzay sayfası', 'site:disarmament.unoda.org outer space'], ['BM Uzay İşleri Ofisi', 'site:unoosa.org space law treaties'], ['Secure World Foundation', 'site:swfound.org global counterspace capabilities']],
  },
}
