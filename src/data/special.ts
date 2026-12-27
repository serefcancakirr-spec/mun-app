import type { Drill } from './drills'
import { needs, type Need } from './room'
import type { Question } from './questions'
import { committees, type Special } from './committees'
export type { Special }

/** Öğrencinin ülke yerine bir kişiyi canlandırdığı komite mi? */
export const specialOf = (id?: string): Special | undefined => committees.find(c => c.id === id)?.special
/** Hazır cümledeki ülke adını öğrencininkiyle değiştirir. Karakterler kendini ülke gibi tanıtmaz. */
export const speak = (line: string, name: string, role: boolean) => (role ? line.replace(' in the First Committee', '').replace('I represent Kenya', 'I am Kenya').replace('The delegate of Kenya', 'Kenya') : line).replace('{me}', name).replace('Kenya', name)
/** Komite salonu çiziminde yan sıralarda oturanlar */
export const benches: Record<Special, string[]> = { kriz: ['TREASURY', 'HEALTH', 'NAVY', 'ENERGY', 'PRESS', 'TRADE'], senato: ['TEXAS', 'OHIO', 'MAINE', 'UTAH', 'IOWA', 'NEVADA'], roma: ['CATO', 'CRASSUS', 'POMPEIUS', 'VARRO', 'PISO', 'LEPIDUS'], temsil: ['DISTRICT 3', 'DISTRICT 7', 'DISTRICT 12', 'DISTRICT 18', 'DISTRICT 21', 'DISTRICT 30'], mahkeme: ['JUDGE', 'JUDGE', 'JUDGE', 'COUNSEL', 'COUNSEL', 'REGISTRAR'] }
export const roleHints: Record<Special, string> = { kriz: 'Örnek: Robert McNamara. Adını bilmiyorsan görevi yeter.', senato: 'Örnek: Senator Murkowski', roma: 'Örnek: Cicero', temsil: 'Örnek: Representative Smith', mahkeme: 'Örnek: Judge Smith ya da Counsel for Hungary' }

const duy: Need = { id: 'duymuyorum', t: 'Duyamıyorum', lines: [['Point of personal privilege. Could the speaker please speak up?', 'Konuşmacının sesi gelmiyorsa.']], tip: 'Konuşmayı duyamıyorsan konuşmacıyı bölebilirsin.' }
const cik = needs.find(n => n.id === 'cik')!
const takil: Need = { id: 'takildim', t: 'Konuşurken takıldım', lines: [['Allow me to repeat that.', 'Cümleyi baştan söyle.'], ['Let me return to my main point.', 'Önerine geri dön.'], ['Thank you, Chair.', 'Burada bitir ve yerine geç.']], tip: 'Bir nefes al. Kısa bir sessizlik kimseyi rahatsız etmez.' }
const oyla: Need = { id: 'oylama', t: 'Oylama başladı', tool: 'vote', lines: [], tip: '' }
/** Oturum modundaki ihtiyaçlar. {me} karakterin adıyla değişir. */
export const specialNeeds: Record<Special, Need[]> = {
  kriz: [
    { id: 'haber', t: 'Yeni bir haber geldi', lines: [['Chair, this changes our priorities. I suggest we act on this first.', 'İlk tepkin.'], ['Could the crisis staff repeat the last part, please?', 'Kaçırdıysan sor.'], ['We need facts before we act. How many people are affected?', 'Bilgi iste.']], tip: 'Önce acil olanı ayır, sonra konuş.' },
    { id: 'soz', t: 'Söz almak istiyorum', lines: [['As {me}, I can offer one thing right now.', 'Yetkini masaya koy.'], ['If I may, colleagues.', 'Söz sırası verilmeyen tartışmada araya girmek için.']], tip: 'Yirmi otuz saniye yeter. Bir öneri söyle ve bırak.' },
    { id: 'sirayla', t: 'Herkes sırayla konuşsun', rule: 'Motion for a round robin', lines: [['Motion for a round robin with a 30-second speaking time on our response.', 'Haberden hemen sonra iyi gider.']], tip: 'Öneriyi veren çoğunlukla ilk ya da son konuşmayı seçer.' },
    { id: 'serbest', t: 'Yazmak için ara istiyorum', lines: [['Motion for a ten-minute unmoderated caucus to write directives.', 'Birlikte yazmak için.']], tip: 'Aradan önce kiminle yazacağını seç.' },
    { id: 'sun', t: 'Directive sunmak istiyorum', lines: [['Motion to introduce the directive “Open Harbor”, with two speakers for and two against.', 'Adını kendi directive’inle değiştir.'], ['This directive does three things: who, what and when are all clear.', 'Sunarken böyle başla.']], tip: 'Önce metni başkana gönder. Kısa ve kesin olsun.' },
    { id: 'gizli', t: 'Gizli bir emir göndermek istiyorum', lines: [['I would like to send a personal directive to the crisis staff.', 'Nasıl gönderileceğini sormak için.']], tip: 'Yalnızca kendi yetkinle yapabileceğin bir şey yaz. Metni Yaz sayfasında kurabilirsin.' },
    { id: 'ortak', t: 'Birini planıma katmak istiyorum', lines: [['We want the same thing. Will you sign a joint directive with me?', 'Ortak iş öner.'], ['You have the soldiers, I have the money. Let’s work together.', 'Yetkileri birleştir.'], ['Can this stay between us?', 'Gizlilik iste.']], tip: 'Karşındakinin ne kazanacağını önce söyle.' },
    { id: 'katil', t: 'Katılıyorum ya da karşıyım', lines: [['I support this directive, with one change.', 'Destekle ve düzelt.'], ['I cannot support this. It leaves our supplies open to attack.', 'Karşı çık, nedenini söyle.']], tip: 'Karşı çıkıyorsan yerine ne yapılacağını da söyle.' },
    { id: 'suclandim', t: 'Beni suçluyorlar', lines: [['Those are rumours. Show us the evidence.', 'Kanıt iste.'], ['Everything I did was for the safety of this cabinet.', 'Kendini savun.']], tip: 'Bu oyunun parçası, kişisel alma. Kısa cevap ver ve konuyu göreve çevir.' },
    { id: 'anlamadim', t: 'Ne olduğunu anlamadım', rule: 'Point of parliamentary inquiry', lines: [['Point of parliamentary inquiry. Which directive are we voting on?', 'Neyi oyladığımızı sormak için.'], ['Sorry, what was the last update?', 'Yanındakine sessizce sor.']], tip: 'Kriz komitesinde herkes arada bir ipin ucunu kaçırır.' },
    duy, cik, oyla, takil],
  senato: [
    { id: 'soz', t: 'Söz almak istiyorum', lines: [['Madam President, I seek recognition.', 'Başkan erkekse “Mr. President” de.'], ['I rise to speak on behalf of the people of my state.', 'Söz alınca böyle başla.']], tip: 'Senatoda oturumu yönetene “Madam President” ya da “Mr. President” denir. Komiten “Chair” diyorsa onu kullan.' },
    { id: 'parti', t: 'Partimle konuşmak istiyorum', lines: [['Motion for a ten-minute party caucus to agree on our priorities.', 'Yalnızca kendi partin toplanır.']], tip: 'Lideriniz tek bir öncelik seçsin, whip oyları saysın.' },
    { id: 'karsi', t: 'Karşı partiyle konuşmak istiyorum', lines: [['Motion for a ten-minute unmoderated caucus to merge our drafts.', 'İki partinin metnini birleştirmek için.'], ['What would you need to vote yes?', 'Doğrudan sor.'], ['I can add your section if you can accept ours.', 'Bir şey ver, bir şey al.']], tip: 'Önce dinle. İtirazın hangi bölüme olduğunu öğren.' },
    { id: 'sun', t: 'Tasarı sunmak istiyorum', lines: [['I introduce the Safe School Water Act and ask for its consideration.', 'Adını kendi tasarınla değiştir.'], ['This bill is bipartisan. It has sponsors from both parties.', 'Varsa mutlaka söyle.']], tip: 'Amacı tek cümleyle söyle, sonra kimin kazanacağını.' },
    { id: 'degistir', t: 'Değişiklik önermek istiyorum', lines: [['I offer an amendment to section three.', 'Bölümün numarasını söyle.'], ['My amendment protects small farms and costs nothing more.', 'Nedenini tek cümleyle anlat.']], tip: 'Sponsorlarla önceden konuşursan oylamaya gerek kalmayabilir.' },
    { id: 'bitir', t: 'Tartışmayı bitirelim', lines: [['I move to invoke cloture on the bill.', 'Tartışmayı kapatıp oylamaya geçmek için.']], tip: 'Bu öneri yasanın kendisinden daha çok oy ister. Önce oyları say.' },
    { id: 'katil', t: 'Katılıyorum ya da karşıyım', lines: [['I thank my colleague across the aisle, and I agree on section two.', 'Karşı partiye katıl.'], ['I respectfully disagree. This would cost jobs in my state.', 'Eyaletinden bir neden ver.']], tip: 'Kişiye değil, bölüme karşı çık.' },
    { id: 'soru', t: 'Konuşan senatöre sormak istiyorum', lines: [['Will the Senator yield for a question?', 'Konuşurken soru sormak için izin iste.'], ['How will this program be paid for?', 'Para nereden gelecek?']], tip: 'Kabul etmek zorunda değil. Etmezse sıranı bekle.' },
    { id: 'anlamadim', t: 'Ne olduğunu anlamadım', rule: 'Point of parliamentary inquiry', lines: [['Parliamentary inquiry. What is the question before the Senate?', 'Neyi oyladığımızı sormak için.']], tip: 'Bunu sormak ayıp değil. Büyük ihtimalle başkaları da anlamadı.' },
    duy, cik, oyla, takil],
  roma: [
    { id: 'soz', t: 'Söz almak istiyorum', lines: [['Consul, I ask to speak.', 'Oturumu yöneten konsülden söz iste.'], ['Conscript fathers, hear me.', 'Söze böyle başla.']], tip: 'Yaşlı ve saygın üyeler önce konuşabilir. Sıran gelince kısa konuş.' },
    { id: 'oner', t: 'Bir öneri sunmak istiyorum', lines: [['I propose that the Senate decree the opening of the grain stores.', 'Son bölümü kendi önerinle değiştir.']], tip: 'Kim yapacak ve kaç gün içinde, ekle.' },
    { id: 'katil', t: 'Katılıyorum ya da karşıyım', lines: [['I agree with the consul.', 'Kısa destek.'], ['I cannot agree. This will bring war to Italy.', 'Karşı çık, nedenini söyle.']], tip: 'Onur, düzen ve Roma’nın güvenliği burada iyi nedenlerdir.' },
    { id: 'ittifak', t: 'Bir müttefik arıyorum', lines: [['Your family and mine want the same thing.', 'Yaklaş.'], ['Support me today, and I will support you at the next election.', 'Karşılık öner.']], tip: 'Ne vereceğini önceden düşün.' },
    { id: 'gizli', t: 'Gizli bir not göndermek istiyorum', lines: [['I would like to send a private note to the crisis staff.', 'Komiten kriz komitesi gibi işliyorsa.']], tip: 'Metni Yaz sayfasında kurabilirsin.' },
    { id: 'veto', t: 'Tribünüm, durdurmak istiyorum', lines: [['As tribune of the plebs, I veto this proposal.', 'Yalnızca tribünsen söyle.']], tip: 'Vetonun uygulanıp uygulanmadığını önceden sor.' },
    { id: 'anlamadim', t: 'Ne olduğunu anlamadım', rule: 'Point of parliamentary inquiry', lines: [['Point of parliamentary inquiry. What are we voting on?', 'Neyi oyladığımızı sormak için.']], tip: 'Bunu sormak ayıp değil. Büyük ihtimalle başkaları da anlamadı.' },
    duy, cik, oyla, takil],
  temsil: [
    { id: 'soz', t: 'Söz almak istiyorum', lines: [['Madam Speaker, I rise in support of this bill.', 'Başkan erkekse “Mr. Speaker” de.'], ['I speak for the families in my district.', 'Söz alınca böyle başla.']], tip: 'Mecliste süre kısadır. Bir neden ve bir istek söyle.' },
    { id: 'parti', t: 'Partimle konuşmak istiyorum', lines: [['Motion for a ten-minute party caucus to agree on our priorities.', 'Yalnızca kendi partin ya da grubun toplanır.']], tip: 'Kaç oyunuz olduğunu sayın ve bir sözcü seçin.' },
    { id: 'karsi', t: 'Karşı partiden oy istiyorum', lines: [['What would you need to vote yes?', 'Doğrudan sor.'], ['We can add a project for your district if you support section two.', 'Bölgesine yarayacak bir şey öner.']], tip: 'Önce kararsız üyelerle konuş.' },
    { id: 'sun', t: 'Tasarı sunmak istiyorum', lines: [['I introduce the Small Bridges Act and ask for its consideration.', 'Adını kendi tasarınla değiştir.'], ['This bill does one thing: it repairs small bridges first.', 'Amacı tek cümleyle söyle.']], tip: 'Önce ne yaptığını, sonra kime yarayacağını anlat.' },
    { id: 'degistir', t: 'Değişiklik önermek istiyorum', lines: [['I have an amendment at the desk.', 'ABD’de metni masaya verdiğini söyler.'], ['I propose an amendment to section three.', 'Başka meclislerde de olur.']], tip: 'Değişikliğin tasarıyla ilgili olsun ve tek cümleyle anlatılsın.' },
    { id: 'hiz', t: 'Hemen oylayalım', lines: [['I move the previous question.', 'ABD’de tartışmayı bitirip oylamaya geçirir.'], ['Motion to move into voting procedure.', 'Komiten MUN kurallarını kullanıyorsa.']], tip: 'Önce oyları say. Eksikse biraz daha konuşmak senin yararına.' },
    { id: 'katil', t: 'Katılıyorum ya da karşıyım', lines: [['I agree with my colleague on section two.', 'Bir bölüme katıl.'], ['I rise in opposition. This would raise prices for families in my district.', 'Bölgenden bir neden ver.']], tip: 'Kişiye değil, bölüme karşı çık.' },
    { id: 'soru', t: 'Konuşana soru sormak istiyorum', lines: [['Will the gentleman yield for a question?', 'ABD’de konuşandan izin iste. Konuşan kadınsa “gentlewoman” de.'], ['Will the Minister tell the House when this will begin?', 'İngiltere’de bakana böyle sorulur.']], tip: 'Tek ve kısa bir soru sor.' },
    { id: 'anlamadim', t: 'Ne olduğunu anlamadım', rule: 'Point of parliamentary inquiry', lines: [['Parliamentary inquiry. What are we voting on?', 'Neyi oyladığımızı sormak için.']], tip: 'Bunu sormak ayıp değil. Büyük ihtimalle başkaları da anlamadı.' },
    duy, cik, oyla, takil],
  mahkeme: [
    { id: 'basla', t: 'Avukatım, söze başlıyorum', lines: [['May it please the Court. I appear today as {me}.', 'Yargıçları selamla.'], ['We will show two things today.', 'İddialarının sayısını söyle.']], tip: 'İlk dakikada ne istediğini söyle. Yargıç nereye gittiğini bilsin.' },
    { id: 'iddia', t: 'İddiamı anlatıyorum', lines: [['Article 5 of the treaty requires prior notice.', 'Önce kural.'], ['No notice was given. The evidence shows this.', 'Sonra olay.'], ['Therefore, the treaty was violated.', 'En son sonuç.']], tip: 'Kural, olay, sonuç. Her iddiada aynı sıra.' },
    { id: 'kanit', t: 'Kanıt sunmak istiyorum', lines: [['We would like to submit this document as evidence.', 'Belgeyi mahkemeye ver.'], ['Please turn to page two of our memorial.', 'Yargıca nereye bakacağını göster.']], tip: 'Belgenin kaynağını ve tarihini hazır tut.' },
    { id: 'itiraz', t: 'İtiraz etmek istiyorum', lines: [['Objection. This document was not submitted as evidence.', 'Yeni bir belge çıkarsa.'], ['Objection. Counsel is speculating.', 'Kanıtsız bir tahmin yapılırsa.']], tip: 'İtirazın kabul edilmezse uzatma. “Thank you, Your Honour.” de ve devam et.' },
    { id: 'zor', t: 'Yargıç zor bir soru sordu', lines: [['Yes, Your Honour, and the reason is this.', 'Önce evet ya da hayır de.'], ['Our case does not depend on that point.', 'Soru seni zayıflatıyorsa.'], ['May I return to that question in my closing statement?', 'Cevabı bilmiyorsan.']], tip: 'Soru saldırı değildir. Yargıç bazen sana yardım etmek için sorar.' },
    { id: 'yargic', t: 'Yargıcım, soru sormak istiyorum', lines: [['Counsel, which article supports your claim?', 'Dayanağı sor.'], ['What would happen if the Court agreed with you?', 'Sonucu düşündür.'], ['How do you answer the other side’s strongest point?', 'Karşı iddiayı sor.']], tip: 'İki tarafa da aynı zorlukta soru sor.' },
    { id: 'gorusme', t: 'Yargıcım, kapalı görüşmedeyiz', lines: [['Let us take the questions one by one, starting with jurisdiction.', 'Tartışmayı sıraya koy.'], ['I agree with the result, but for a different reason.', 'Ayrı görüş yazabilirsin.'], ['I cannot join the majority on the second question.', 'Karşı görüşünü haber ver.']], tip: 'Önce hangi konularda anlaştığınızı bulun.' },
    { id: 'kapanis', t: 'Kapanış yapıyorum', lines: [['For these reasons, we ask the Court to rule in our favour.', 'İsteğini söyle.'], ['The other side has not answered one question.', 'Cevapsız kalan noktayı göster.']], tip: 'Yeni kanıt getirme. En güçlü iki noktanı tekrar et.' },
    { id: 'anlamadim', t: 'Ne olduğunu anlamadım', lines: [['Your Honour, could you repeat the question?', 'Soruyu yeniden iste.'], ['May I ask which stage we are in?', 'Davanın hangi bölümünde olduğunu sor.']], tip: 'Sormak, yanlış soruya cevap vermekten iyidir.' },
    duy, cik, oyla, takil],
}

export interface Catch2 { t: string; d: string; href: string }
/** Konferans sürerken ilk sayfadaki adımlar */
export const specialCatch: Record<Special, Catch2[]> = {
  kriz: [{ t: 'Son haberi ve geçen directive’leri öğren', d: 'Yanındakine sor, üç satırla not et.', href: '#salon' }, { t: 'Directive nasıl yazılır?', d: 'Dört soru ve bir örnek', href: '#ogren/directive' }, { t: 'Directive yaz', d: 'Soruları cevapla, metin kendiliğinden kurulsun.', href: '#yaz' }],
  senato: [{ t: 'Hangi tasarılar var, öğren', d: 'Kim destekliyor, kaç oy eksik? Not bölümüne yaz.', href: '#salon' }, { t: 'Kaç oy gerekir?', d: 'Tartışmayı bitirmek ve yasayı geçirmek', href: '#ogren/tasari' }, { t: 'Tasarına bölüm ekle', d: 'Giriş cümlesi ve numaralar hazır gelir.', href: '#yaz' }],
  roma: [{ t: 'Kim kiminle, öğren', d: 'İttifakları Not bölümüne yaz.', href: '#salon' }, { t: 'Senato nasıl karar alır?', d: 'Konsül, sıra, oylama ve veto', href: '#ogren/roma' }, { t: 'Önerini yaz', d: 'Karar metni ya da gizli not', href: '#yaz' }],
  temsil: [{ t: 'Hangi tasarılar var, öğren', d: 'Kim destekliyor, kaç oy eksik? Not bölümüne yaz.', href: '#salon' }, { t: 'Meclis nasıl çalışır?', d: 'Speaker, süreler ve gereken oy', href: '#ogren/temsil' }, { t: 'Tasarına bölüm ekle', d: 'Giriş cümlesi ve numaralar hazır gelir.', href: '#yaz' }],
  mahkeme: [{ t: 'Davada nereye geldiniz, öğren', d: 'Kabul edilen kanıtları ve yargıçların sorularını yaz.', href: '#salon' }, { t: 'Dava hangi sırayla ilerler?', d: 'Roller, kanıt, görüşme ve karar', href: '#ogren/mahkeme' }, { t: 'Metnini tamamla', d: 'Memorial ya da yargıç görüşü', href: '#yaz' }],
}

const g = (label: string, query: string, note?: string) => ({ label, query, note, href: 'https://www.google.com/search?udm=14&q=' + encodeURIComponent(query) })
const role: Question[] = [
  { short: 'Olay', title: 'Ne oluyor ve olay nerede başlıyor?', goal: 'Komitenin başladığı tarihi ve o günkü durumu iki cümleyle yaz.',
    how: ['Study guide’da başlangıç tarihini bul.', 'O tarihe kadar olanları kısa bir yazıdan oku.', 'Beş olayı sıraya koy. Sonrasını not etme.'],
    stuck: 'Olay hayalîyse tek kaynağın study guide’dır. Benzer bir gerçek olayı da okuyabilirsin.', sample: 'Britannica, Cuban missile crisis: Komite 16 Ekim 1962’de başlıyor. ABD uçakları Küba’da füze üsleri görmüş.',
    links: (_c, k) => [g('Britannica ile temel bilgi', `site:britannica.com ${k}`), g('Zaman çizelgesi', `${k} timeline`), g('Vikipedi, yalnızca başlangıç için', `site:en.wikipedia.org ${k}`, 'Alttaki kaynakçaya geç. Vikipedi’yi kaynak gösterme.')] },
  { short: 'Karakterin', title: 'Karakterin kim, ne istiyor?', goal: 'Görevini ve en çok istediği şeyi bul.',
    how: ['Önce görevini, sonra hayatını oku.', 'Bu olayda ne istediğini tek cümleyle yaz.', 'Neyi kaybetmekten korktuğunu ekle.'],
    stuck: 'Hakkında az bilgi varsa göreviyle ara: “defence minister 1962” gibi.', sample: 'JFK Library, Robert McNamara, 1962: Savunma bakanı. Hemen saldırmak yerine deniz ablukasını savunuyor.',
    links: (c, k) => [g('Hayatı', `"${c.en}" biography`), g('Bu olaydaki rolü', `"${c.en}" ${k} role`), g('Sözleri ve yazıları', `"${c.en}" speech OR letter ${k}`)] },
  { short: 'Yetkilerin', title: 'Tek başına ne yapabilirsin?', goal: 'Sana bağlı üç şeyi yaz: kişiler, para, bilgi ya da araç.',
    how: ['Görevinin hangi kuruma emir verdiğini bul.', 'Parası, adamı ya da özel bilgisi var mı, bak.', 'Yapamayacağın bir şeyi de yaz ki yetkini aşma.'],
    stuck: 'Study guide’daki karakter tanımında “controls”, “commands” ve “oversees” kelimelerini ara.', sample: 'Study guide, 2026, 14. sayfa: Enerji bakanı üç santrali ve acil yakıt deposunu yönetiyor.',
    links: (c, k) => [g('Görevin yetkileri', `"${c.en}" powers OR responsibilities`), g('Bağlı kurumlar', `"${c.en}" ${k} command OR ministry OR agency`)] },
  { short: 'Dost ve rakip', title: 'Kim seninle, kim sana karşı?', goal: 'Komiteden iki müttefik ve bir rakip seç, nedenini yaz.',
    how: ['Komitedeki isimlerin listesini aç.', 'Aynı şeyi isteyen iki kişi bul.', 'Senden korkan ya da yerini isteyen birini bul.'],
    stuck: 'Kimin parasına, askerine ya da bilgisine ihtiyacın var? İlk müttefikin odur.', sample: 'Study guide, 2026: Maliye bakanı da savaşı uzatmak istemiyor. Onun parası, benim gemilerim var.',
    links: (c, k) => [g('Müttefikleri ve rakipleri', `"${c.en}" allies rivals ${k}`), g('Taraflar', `${k} factions OR sides`)] },
  { short: 'Güç dengesi', title: 'Elinizde ne var, neyiniz eksik?', goal: 'Asker, para, yiyecek ya da halk desteği için iki sayı bul.',
    how: ['Senin tarafının iki sayısını bul.', 'Karşı tarafın aynı sayılarını bul.', 'En zayıf noktanı tek cümleyle yaz.'],
    stuck: 'Kesin sayı yoksa haritaya bak: limanlar, yollar ve sınırlar kimin elinde?', sample: 'Study guide, 2026: Şehirde 12 günlük yiyecek var. En yakın liman 80 km uzakta.',
    links: (_c, k) => [g('Sayılar', `${k} casualties OR troops OR economy statistics`), g('Haritalar', `${k} map`)] },
  { short: 'Planın', title: 'İlk üç hamlen ne?', goal: 'Birbirini izleyen üç küçük adım yaz.',
    how: ['Gerçekte ne yapıldığına ve neden işe yarayıp yaramadığına bak.', 'İlk adımı yalnızca kendi yetkinle yap.', 'İkinci adımda bir müttefik kat.', 'Üçüncü adımı bütün kurula sun.'],
    stuck: 'Benzer bir krizde kimlerin ne yaptığını ara, bir adımını al.', sample: '3 adım: Önce limana iki gemi yolluyorum. Sonra maliye bakanıyla yakıt alıyoruz. En son kurula ateşkes teklifini götürüyorum.',
    links: (_c, k) => [g('Gerçekte ne yapıldı?', `${k} decisions response lessons`), g('Uzman yorumu', `${k} analysis (site:edu OR site:foreignaffairs.com)`)] },
]
const us: Question[] = [
  { short: 'Sorunu tanı', title: 'Sorun tam olarak ne?', goal: 'Sorunu ve ABD’de kimi etkilediğini iki cümleyle yaz.',
    how: ['Kongre’nin araştırma servisi CRS’nin kısa raporunu ara.', 'Yalnızca özetini oku.', 'Sorunu bir arkadaşına anlatır gibi yaz.'],
    stuck: 'Konunun yanına “CRS In Focus” yaz. Bunlar iki sayfalık özetlerdir.', sample: 'CRS, 2025: Kırsal okulların bir bölümünde su yılda bir kez bile test edilmiyor. (Örnek not, bilgiyi doğrula.)',
    links: (_c, k) => [g('Kongre araştırma raporları', `site:congress.gov CRS report ${k}`), g('Temel bilgi', `${k} United States overview`)] },
  { short: 'Yasalar', title: 'Bugüne kadar hangi yasa çıktı?', goal: 'Bir yürürlükteki yasa ve bir geçememiş tasarı bul.',
    how: ['Congress.gov’da konunu ara.', '“Became law” yazan bir yasa seç.', 'Geçemeyen bir tasarıyı aç ve nerede durduğuna bak.'],
    stuck: 'Haberlerde “bill” ve konunun adıyla ara, tasarının numarasını oradan al.', sample: 'Safe Drinking Water Act, 1974: İçme suyu için ülke çapında standart getiren yasa.',
    links: (_c, k) => [g('Congress.gov', `site:congress.gov bill ${k}`), g('Geçen yasalar', `${k} act signed into law`)] },
  { short: 'Senatörün', title: 'Senatörün bu konuda ne diyor?', goal: 'Bir konuşmasını ya da açıklamasını, tarihiyle bul.',
    how: ['Senatörün resmî sayfasını aç.', 'Sayfada konunu ara.', 'Tarihi ve cümleyi yaz.', 'Eyaletini ve partisini not et.'],
    stuck: 'Konuşmamışsa partisinin ve eyaletinin çıkarına bak.', sample: 'Senatörün sayfası, 2025: “Kırsal okullarımız temiz su hak ediyor.” Tasarıya ortak imza atmış. (Örnek not, uydurmadır.)',
    links: (c, k) => [g('Resmî sayfası', `site:senate.gov "${c.en}" ${k}`), g('Konuşmaları ve haberler', `"${c.en}" ${k} statement`)] },
  { short: 'Oyları', title: 'Nasıl oy verdi?', goal: 'Bu konuda ya da yakın bir konuda iki oyunu bul.',
    how: ['Senate.gov’da roll call vote sayfasını aç.', 'Tasarının adını ya da numarasını bul.', 'Listede senatörün adına bak: Yea ya da Nay.'],
    stuck: 'Oylanmamışsa hangi tasarılara “cosponsor” olduğuna bak.', sample: '2024 yılındaki bütçe oylaması: Yea. Kendi partisinin çoğunluğundan ayrılmış. (Örnek not, uydurmadır.)',
    links: (c, k) => [g('Senato oylama kayıtları', `site:senate.gov roll call vote ${k}`), g('Oy geçmişi', `"${c.en}" voting record ${k}`)] },
  { short: 'Eyaletin', title: 'Eyaletin bundan nasıl etkileniyor?', goal: 'Eyaletinden iki sayı bul: iş, nüfus, para ya da çevre.',
    how: ['Eyaletin en büyük üç geçim kaynağını bul.', 'Konunla ilgili eyalet verisini ara.', 'Yılını ve kimin ölçtüğünü yaz.'],
    stuck: 'Eyaletin verisi yoksa bölgesinin ya da ülkenin sayısını kullan ve bunu söyle.', sample: 'US Census, 2020: Eyalette yaşayanların %34’ü kırsalda. (Örnek not, bilgiyi doğrula.)',
    links: (c, k) => [g('Nüfus ve gelir', `"${c.en}" state census data`), g('Konunun eyaletteki etkisi', `"${c.en}" state ${k} impact`)] },
  { short: 'Karşı parti', title: 'Karşı parti ne istiyor?', goal: 'Bir itiraz ve iki partinin birlikte desteklediği bir çözüm bul.',
    how: ['Karşı partiden bu konuda konuşan birini bul.', 'İtirazını tek cümleyle yaz.', 'Konunun yanına “bipartisan” yazıp ara.'],
    stuck: 'İki partinin de sevdiği şeyleri dene: işler, güvenlik, çocuklar ve küçük işletmeler.', sample: '2025: Karşı taraf maliyete itiraz ediyor. Beş yıl sonra biten bir programı kabul edebilirler. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('İki partili tasarılar', `bipartisan bill ${k} senate`), g('Karşı görüşler', `${k} senators oppose cost concerns`)] },
]
const rep: Question[] = [
  { short: 'Sorunu tanı', title: 'Sorun tam olarak ne?', goal: 'Sorunu ve ülkende kimi etkilediğini iki cümleyle yaz.',
    how: ['Meclisin araştırma servisinin ya da resmî bir kurumun kısa raporunu ara.', 'Yalnızca özetini oku.', 'Sorunu bir arkadaşına anlatır gibi yaz.'],
    stuck: 'Konunun yanına “briefing” yaz. Meclisler üyeleri için kısa özetler hazırlar.', sample: 'Meclis özeti, 2025: Küçük köprülerin beşte biri bakım bekliyor. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('Kısa meclis raporları', `${k} parliament OR congress briefing`), g('Temel bilgi', `${k} overview`)] },
  { short: 'Yasalar', title: 'Bugüne kadar hangi yasa çıktı?', goal: 'Bir yürürlükteki yasa ve bir geçememiş tasarı bul.',
    how: ['Meclisin resmî sitesinde konunu ara.', 'Kabul edilmiş bir yasa seç, ne yaptığını yaz.', 'Geçemeyen bir tasarının nerede durduğuna bak.'],
    stuck: 'Haberlerde “bill” ve konunun adıyla ara, tasarının adını oradan al.', sample: 'Small Bridges Act, 2019: Komisyondan geçmiş, genel kurulda oylanmamış. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('ABD Kongresi', `site:congress.gov bill ${k}`), g('İngiltere Parlamentosu', `site:parliament.uk bill ${k}`), g('Avrupa Parlamentosu', `site:europarl.europa.eu ${k} legislation`), g('TBMM', `site:tbmm.gov.tr ${k} kanun teklifi`)] },
  { short: 'Üyen', title: 'Üyen bu konuda ne diyor?', goal: 'Bir konuşmasını ya da oyunu, tarihiyle bul.',
    how: ['Üyenin resmî sayfasını aç.', 'Konunu ara ve bir cümlesini not et.', 'Varsa bu konudaki oyuna bak.'],
    stuck: 'Konuşmamışsa partisinin ve bölgesinin çıkarına bak.', sample: 'Üyenin sayfası, 2025: “Köprüsüz kasaba, okulsuz kasabadır.” Tasarıya evet demiş. (Örnek not, uydurmadır.)',
    links: (c, k) => [g('Açıklamaları', `"${c.en}" ${k} statement OR speech`), g('Oyları', `"${c.en}" vote ${k}`)] },
  { short: 'Bölgen', title: 'Seçmenlerin bundan nasıl etkileniyor?', goal: 'Bölgenden iki sayı bul: iş, nüfus, okul ya da yol.',
    how: ['Bölgenin haritasına bak.', 'En büyük iki geçim kaynağını bul.', 'Konunla ilgili bir sayı ve yılını yaz.'],
    stuck: 'Bölgenin verisi yoksa ilin ya da eyaletin sayısını kullan ve bunu söyle.', sample: 'Bölge verisi, 2024: Çalışanların %18’i her gün aynı köprüden geçiyor. (Örnek not, uydurmadır.)',
    links: (c, k) => [g('Bölgenin bilgileri', `"${c.en}" district OR constituency population economy`), g('Konunun bölgedeki etkisi', `"${c.en}" district ${k}`)] },
  { short: 'Partin', title: 'Partin ya da grubun ne istiyor?', goal: 'Partinin tutumunu ve çoğunluk için kaç oy gerektiğini yaz.',
    how: ['Partinin programında konunu ara.', 'Mecliste kaç üyesi olduğunu bul.', 'Yasa için kaç oy eksik, hesapla.'],
    stuck: 'Komitede kaç kişi var ve kaçı senin partinden? Asıl hesabını bu sayılarla yap.', sample: 'Komitede 30 üye var, 14’ü bizden. İki oy daha bulmalıyım.',
    links: (_c, k) => [g('Parti tutumları', `party position ${k}`), g('Mecliste dağılım', 'current composition of parliament OR house seats by party')] },
  { short: 'Karşı taraf', title: 'Karşı taraf neye itiraz ediyor?', goal: 'Bir itiraz ve onu yumuşatacak bir değişiklik bul.',
    how: ['Karşı partiden bu konuda konuşan birini bul.', 'İtirazını tek cümleyle yaz.', 'Tasarına onu rahatlatacak bir bölüm ekle.'],
    stuck: 'En sık itiraz paradır: Kim ödeyecek, ne kadar sürecek?', sample: 'İtiraz: Çok pahalı. Cevabım: Program beş yıl sonra kendiliğinden bitsin. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('Karşı görüşler', `${k} bill critics opposition cost`), g('Uzlaşılan tasarılar', `${k} cross-party OR bipartisan bill`)] },
]
const court: Question[] = [
  { short: 'Olaylar', title: 'Davada ne oldu?', goal: 'Olayları tarih sırasıyla en çok on cümleyle yaz.',
    how: ['Study guide’daki dava özetini oku.', 'Her olayın tarihini yaz.', 'İki tarafın da kabul ettiği olayları işaretle.'],
    stuck: 'Dava gerçekse adının yanına “press release” ya da “summary” yaz.', sample: 'ICJ, Gabčíkovo-Nagymaros Project, 1997: Macaristan ve Slovakya, Tuna üzerindeki bir baraj anlaşmasını tartışıyor.',
    links: (_c, k) => [g('ICJ’de ara', `site:icj-cij.org ${k}`), g('Dava özeti', `${k} case summary facts`)] },
  { short: 'Yetki', title: 'Mahkeme bu davaya bakabilir mi?', goal: 'Yetkinin dayandığı maddeyi bul ya da neden olmadığını yaz.',
    how: ['Mahkemenin kimlere baktığını oku: devlet mi, kişi mi?', 'Tarafların mahkemeyi kabul ettiği belgeyi bul.', 'Karşı taraf yetkiye itiraz ederse ne dersin, yaz.'],
    stuck: 'Study guide yetkiyi kabul edilmiş sayıyorsa bunu not et ve sonraki soruya geç.', sample: 'İki devlet özel bir anlaşmayla davayı ICJ’ye birlikte götürmüş. Yetki tartışması yok.',
    links: (_c, k) => [g('Yetki tartışması', `${k} case jurisdiction court`), g('Mahkemenin yetkisi', 'ICJ OR ICC OR ECtHR jurisdiction explained')] },
  { short: 'Kural', title: 'Hangi kural uygulanır?', goal: 'En çok üç madde bul ve kendi cümlenle açıkla.',
    how: ['Tartışılan anlaşmayı ya da kanunu aç.', 'Olayla ilgili maddeyi bul.', 'Maddeyi bir arkadaşına anlatır gibi yaz.'],
    stuck: 'Anlaşmanın içinde olayın anahtar kelimesini ara: “notice”, “water”, “detention” gibi.', sample: 'Viyana Antlaşmalar Hukuku Sözleşmesi, 26. madde: Yürürlükteki anlaşma tarafları bağlar ve iyi niyetle uygulanır.',
    links: (_c, k) => [g('Anlaşma metni', `${k} treaty text article`), g('Hukuk kuralı', `${k} international law rule explained`)] },
  { short: 'Kanıt', title: 'Elinizde hangi kanıt var?', goal: 'Her iddia için bir belge, sayı ya da tanık yaz.',
    how: ['Study guide’daki belgeleri listele.', 'Her belgenin hangi iddiaya yaradığını yaz.', 'Sana zarar veren belgeyi de not et.'],
    stuck: 'Haritalar, resmî yazışmalar ve kurum raporları iyi başlangıçtır.', sample: 'Belge 3, 12 Mart tarihli mektup: A ülkesi inşaatı haber vermeden başlattığını kabul ediyor. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('Belgeler ve raporlar', `${k} evidence report documents`), g('Haritalar', `${k} map`)] },
  { short: 'Eski kararlar', title: 'Mahkeme benzer bir davada ne demiş?', goal: 'Bir eski kararın adını, yılını ve sonucunu bul.',
    how: ['Konunun İngilizcesini mahkemenin sitesinde ara.', 'Kararın özetini aç.', 'Senin davana benzeyen ve benzemeyen birer yönünü yaz.'],
    stuck: 'Kararın kendisi uzunsa “summary of the judgment” ara.', sample: 'ICJ, Corfu Channel, 1949: Bir devlet, kendi sularının başka devletlere zarar verecek biçimde kullanılmasına bilerek izin vermemeli.',
    links: (_c, k) => [g('ICJ kararları', `site:icj-cij.org judgment summary ${k}`), g('AİHM kararları', `site:echr.coe.int ${k} factsheet`), g('ABD Yüksek Mahkemesi', `site:oyez.org ${k}`)] },
  { short: 'Karşı taraf', title: 'Karşı tarafın en güçlü iddiası ne?', goal: 'İddiayı ve cevabını ikişer cümleyle yaz.',
    how: ['Bir dakika karşı tarafın avukatı ol.', 'En güçlü iddianı yaz.', 'Kendi tarafına dön ve cevap ver.'],
    stuck: 'Yargıçsan iki tarafın da en güçlü iddiasını yaz. Karar metninde ikisi de gerekir.', sample: 'İddia: Kuraklık suyu azalttı. Cevap: Komşu nehirlerde aynı yıl su azalmamış. (Örnek not, uydurmadır.)',
    links: (_c, k) => [g('Karşı görüşler', `${k} case arguments respondent`), g('Karşı görüş yazıları', `${k} dissenting opinion`)] },
]
export const roleQuestions: Record<Special, Question[]> = { kriz: role, roma: role, senato: us, temsil: rep, mahkeme: court }

const d = (id: string, now: string, ask: string, options: string[], answer: number, why: string, others: string): Drill => ({ id: 'z' + id, set: 'ozel', now, ask, options, answer, why, others })
/** Senato ve kriz durumları. Danışmanın gördüğü ortak alıştırma sayısına katılmaz. */
export const specialDrills: Drill[] = [
  d('1', 'Kriz komitesi. Sağlık bakanısın. Bir şehirde salgın başladı.', 'Hangisini tek başına yapabilirsin?', ['Kendi ekiplerini şehre göndermek', 'Orduyu sınıra yürütmek', 'Başka bir ülkeyle savaşı bitirmek'], 0, 'Ekipler sana bağlı, kişisel directive yeter.', 'Ordu savunma bakanına, savaş kararı bütün kurula aittir.'),
  d('2', 'Kriz komitesi. “Send food to the city.” yazan bir directive geldi.', 'Backroom neden geri gönderir?', ['Çok kısa olduğu için ceza verir', 'Kim, ne kadar, nasıl ve ne zaman yazmıyor', 'İngilizcesi yanlış'], 1, 'Ekip uygulayabilmek için ayrıntı ister.', 'Kısa olmak sorun değildir. Cümle de doğrudur, yalnızca belirsizdir.'),
  d('3', 'Kriz komitesi. Bakanlardan birinin gizlice düşmanla konuştuğunu öğrendin.', 'En akıllı ilk adım ne?', ['Hemen bağırarak suçlamak', 'Hiçbir şey yapmamak', 'Kriz notuyla kanıt toplamak'], 2, 'Kanıtın olursa kurul sana inanır.', 'Kanıtsız suçlama seni zayıflatır. Susmak da planının bozulmasına izin verir.'),
  d('4', 'Kriz komitesi. Halk panikte, marketler boşalıyor.', 'Hangi metin en hızlı etkiyi yapar?', ['Press release', 'Position paper', 'Uzun bir karar'], 0, 'Halka seslenen metin press release’tir.', 'Position paper hazırlık yazısıdır. Uzun karar ise panik sürerken geç kalır.'),
  d('5', 'JCC. Öbür odadaki kabineden bir ateşkes teklifi almak istiyorsun.', 'Ne gönderirsin?', ['Personal directive', 'Communiqué', 'Amendment'], 1, 'Başka bir devlete giden resmî mesaj communiqué’dir.', 'Personal directive kendi adamlarına emirdir. Amendment ise bir metni değiştirir.'),
  d('6', 'Kriz komitesi. Directive’in için dört kişi istekli, biri kararsız.', 'Sunmadan önce ne yaparsın?', ['Kararsızı görmezden gelirim', 'Metni gizlerim', 'Kararsıza neyin değişmesi gerektiğini sorarım'], 2, 'Bazı komitelerde directive için herkesin kabul etmesi beklenir.', 'Görmezden gelmek ya da gizlemek oylamada sana geri döner.'),
  d('7', 'Komite 1962’de geçiyor.', 'Hangisini söyleyebilirsin?', ['Uçaklarımız bugün yeni fotoğraflar getirdi', 'Berlin Duvarı 1989’da yıkılacak', 'İnternetten baktım, füzeler sökülmüş'], 0, 'Yalnızca o güne kadar olanları bilirsin.', 'Diğer ikisi gelecekten bilgi taşıyor.'),
  d('8', 'Senato. 100 senatör var, 57 evet oyun hazır. Tartışma bitmiyor.', 'Tartışmayı bitirmek için ne eksik?', ['Hiçbir şey, 57 yeter', 'Üç oy daha', 'On oy daha'], 1, 'Çoğu işte cloture için 60 oy gerekir.', '57 yasayı geçirmeye yeter, ama önce tartışma bitmeli. On oy gerekenden fazladır.'),
  d('9', 'Senato. Yasa oylaması 50’ye 50 bitti.', 'Ne olur?', ['Yasa kendiliğinden geçer', 'Tasarı iki kez daha oylanır', 'Başkan yardımcısının oyu belirler'], 2, 'ABD’de başkan yardımcısı yalnızca eşitlikte oy verir.', 'Eşitlik çoğunluk değildir, kendiliğinden geçmez.'),
  d('10', 'Senato. Tarım eyaletinin senatörüsün, tasarı gübre vergisini artırıyor.', 'Hangi cümle rolüne uyar?', ['This tax would hurt the family farms of my state.', 'My country condemns this resolution.', 'I personally do not like taxes.'], 0, 'Senatör eyaletindeki insanlardan söz eder.', 'İkincisi bir ülke gibi, üçüncüsü ise kendi adına konuşuyor.'),
  d('11', 'Senato. Bir bölüm “Encourages the Secretary to test water” diye başlıyor.', 'Nasıl düzeltirsin?', ['Aynen bırakırım', '“The Secretary shall test the water” yazarım', '“We hope that water is clean” yazarım'], 1, '“Shall” görevi zorunlu yapar.', 'Encourages BM kararına uyar. Umut etmek ise kimseye görev vermez.'),
  d('12', 'Senato. Başkan yasayı veto etti.', 'Vetoyu aşmak için ne gerekir?', ['Senato’da salt çoğunluk', 'Başkan yardımcısının onayı', 'İki mecliste de üçte iki'], 2, 'Senato ve Temsilciler Meclisi ayrı ayrı üçte ikiye ulaşmalıdır.', 'Salt çoğunluk ilk oylama içindir. Başkan yardımcısı vetoyu kaldıramaz.'),
  d('13', 'Roma Senatosu. Halk tribünü ayağa kalkıp “Veto” dedi.', 'Ne olur?', ['Öneri durur', 'Tribün salondan çıkarılır', 'Öneri hemen kabul edilir'], 0, 'Tribünün veto yetkisi vardı.', 'Tribün görevini yapıyor, cezalandırılmaz. Kabul için vetonun geri alınması gerekir.'),
  d('14', 'Roma Senatosu. Başkanlık eden konsül oylamaya geçti ve “Discessio” dedi.', 'Ne yaparsın?', ['Kâğıda adımı yazarım', 'Desteklediğim tarafa geçerim', 'Konuşmama devam ederim'], 1, 'Oylama taraf değiştirerek yapılırdı.', 'Oylama başlayınca konuşma biter. Yazılı oy burada kullanılmaz.'),
  d('15', 'Temsilciler Meclisi. 420 üye oy veriyor.', 'Yasa için en az kaç evet gerekir?', ['211', '252', '280'], 0, 'Oy verenlerin yarıdan fazlası yeter: 210’un bir fazlası.', '252 beşte üçtür, Senato’daki tartışmayı bitirme oranına benzer. 280 üçte ikidir ve hızlı yol için gerekir.'),
  d('16', 'Temsilciler Meclisi. Tasarına bir partide herkes, öbür partide birkaç kişi evet diyor. Yarıdan biraz fazla oyun var.', 'Hangi yolu seçersin?', ['Suspension of the rules', 'Olağan oylama', 'Cloture'], 1, 'Olağan oylamada yarıdan fazla yeter.', 'Suspension üçte iki ister. Cloture ise Senato’nun yöntemidir.'),
  d('17', 'Avrupa Parlamentosu. Almanya’dan seçildin, ama siyasi grubun ülkenden farklı düşünüyor.', 'Mecliste kimlerle oturursun?', ['Alman üyelerle', 'Alfabe sırasındaki komşularla', 'Siyasi grubumla'], 2, 'Avrupa Parlamentosu’nda üyeler siyasi gruplara göre oturur.', 'Ülkeye göre oturma AB Konseyi’ne ya da BM’ye uyar.'),
  d('18', 'PCC. Hükûmetin 60 üyeli mecliste 31 oyu var. Koalisyon ortağının 5 üyesi gitmek istiyor.', 'Önce ne yaparsın?', ['Ortağa ne istediğini sorarım', 'Orduyu göreve çağırırım', 'Haberi yok sayarım'], 0, 'Beş oy giderse çoğunluk kalmaz. Önce ortağı tutmalısın.', 'Asker siyasi sorunu çözmez, yeni bir kriz açar. Yok saymak hükûmeti düşürebilir.'),
  d('19', 'FCC. Komite 2150’de Mars’ta geçiyor. Bir silahın kaç kişiyi durdurduğunu bilmiyorsun.', 'Ne yaparsın?', ['Kendim bir sayı uydururum', 'Study guide’a bakar, yoksa backroom’a sorarım', 'O silahı bir daha anmam'], 1, 'Hayalî dünyanın kurallarını backroom belirler.', 'Uydurduğun sayı directive’inin reddedilmesine yol açabilir.'),
  d('20', 'WTO. Önerini 90 ülke destekliyor, Hindistan açıkça itiraz ediyor.', 'En iyi adım ne?', ['Oylama ister, geçiririm', 'Öneriyi geri çekerim', 'Hangi kelimeye itiraz ettiğini sorarım'], 2, 'Uzlaşıda itirazı çözmek gerekir.', 'WTO’da kararlar oylamayla değil, uzlaşıyla alınır. Geri çekmek için ise henüz erken.'),
  d('21', 'INTERPOL. Bir ülke, muhalif bir siyasetçinin yakalanması için karar istiyor.', 'Neye dayanarak karşı çıkarsın?', ['Kuruluş siyasi işlere karışamaz', 'Kuruluşun kendi ordusu yok', 'Siyasetçiler hiç suç işlemez'], 0, 'INTERPOL Tüzüğü’nün 3. maddesi siyasi nitelikteki işleri yasaklar.', 'Ordusunun olmaması konuyla ilgisiz. Siyasetçiler de suç işleyebilir, ama bunun kanıtı gerekir.'),
  d('22', 'ICJ. Bir çiftçi, komşu ülkeyi dava etmek istiyor.', 'Divan ne der?', ['Hemen duruşma açar', 'Yalnızca devletler dava açabilir', 'Çiftçiden para ister'], 1, 'ICJ’de davanın iki tarafı da devlettir.', 'Çiftçi önce kendi ülkesinin mahkemelerine ya da devletine başvurmalıdır.'),
  d('23', 'Mahkeme. Avukatsın, yargıç cevabını bilmediğin bir soru sordu.', 'Ne dersin?', ['Bir şey uydururum', 'Soruyu duymamış gibi yaparım', '“May I return to that question in my closing statement?”'], 2, 'Dürüst cevap güven verir ve sana zaman kazandırır.', 'Uydurduğun bilgi ortaya çıkarsa bütün iddiaların zayıflar.'),
  d('24', 'Mahkeme. Yargıçsın ve çoğunluğun sonucuna katılıyorsun, ama nedenini yanlış buluyorsun.', 'Ne yazarsın?', ['Ayrı görüş (separate / concurring opinion)', 'Karşı görüş (dissenting opinion)', 'Hiçbir şey'], 0, 'Sonuç aynı, neden farklıysa ayrı görüş yazılır.', 'Karşı görüş sonuca katılmayan yargıç içindir.'),
]
