import { others } from './drillNotes'
import { more } from './moreDrills'
import type { Track } from './lessons'

export type SetId = 'durum' | 'cumle' | 'ikna' | 'madde' | 'kaynak' | 'yetki' | 'ozel'
export interface Drill {
  id: string; set: SetId
  /** Yalnızca tek bir usulde geçerliyse */
  track?: Track
  now: string; ask: string; options: string[]; answer: number; why: string
  /** Diğer seçenekler neden uymuyor? */
  others: string
}
export const rightAnswer = (d: Drill) => d.options[d.answer].replace(/([^.!?;])$/, '$1.')
const session = (track: Track) => (n: number, now: string, ask: string, options: string[], answer: number, why: string): Drill => { const id = (track === 'hmun' ? 'h' : 't') + n; return { id, set: 'durum', track, now, ask, options, answer, why, others: others[id] } }
const h = session('hmun'), t = session('thimun')

const sessionDrills: Drill[] = [
  h(1, 'Brezilya delegesi konuşuyor, ama mikrofonu kapalı. Tek kelime duymuyorsun.', 'Ne dersin?', ['Point of order', 'Point of personal privilege', 'Beklerim, konuşmacı bölünmez'], 1, 'Konuşmacıyı bölebileceğin tek durum onu duyamamandır.'),
  h(2, 'Bir motion oylandı ve reddedildi, ama Moderator kabul edilmiş gibi devam ediyor. Şu an konuşan yok.', 'Ne dersin?', ['Point of order', 'Right of reply', 'Motion to suspend the meeting'], 0, 'Point of order usul hatasını bildirir. Moderator hemen karar verir.'),
  h(3, 'Moderator “We are now in voting procedure” dedi. Şimdi ne yapabileceğini bilmiyorsun. Kürsü boş.', 'Nasıl sorarsın?', ['Point of information', 'Motion for a moderated caucus', 'Point of parliamentary inquiry'], 2, 'Kurallar hakkındaki sorular için parliamentary inquiry kullanılır.'),
  h(4, 'Kenya’nın konuşması bitti. Önerisinin parasını kimin vereceğini sormak istiyorsun.', 'Ne zaman sorabilirsin?', ['Hemen “Point of information” diyerek', 'Kenya süresini sorulara bırakırsa ve Moderator beni seçerse', 'Hiçbir zaman'], 1, 'HMUN’da point of information yoktur. Soru, konuşmacı süresini sorulara bırakınca sorulur. Unmoderated caucus’ta da gidip sorabilirsin.'),
  h(5, 'Konuşmalar dağıldı. Herkesin yalnızca finansman hakkında kısa kısa konuşmasını istiyorsun.', 'Ne dersin?', ['Motion for a ten-minute moderated caucus, one-minute speaking time, on funding', 'Motion for a ten-minute unmoderated caucus', 'Motion to introduce the resolutions'], 0, 'Moderated caucus tek bir alt konuya odaklanır. Konuyu, konuşma süresini ve toplam süreyi söylersin.'),
  h(6, 'Üç ülkeyle fikirleriniz benziyor. Bir araya gelip yazmaya başlamak istiyorsunuz.', 'Ne dersin?', ['Motion for a moderated caucus', 'Motion to enter voting procedure', 'Motion for a fifteen-minute unmoderated caucus'], 2, 'Serbest görüşme ve yazma için unmoderated caucus istenir.'),
  h(7, '10 dakikalık unmoderated caucus bitti, metin yarım kaldı.', 'Hangi öneri kurala uygun?', ['Motion to extend the caucus by ten minutes', 'Motion to extend the caucus by five minutes', 'Point of personal privilege for more time'], 1, 'Uzatma ilk sürenin yarısını geçemez.'),
  h(8, 'Konuşman 20 saniye erken bitti. Müttefikin Fransa ayrıntıları senden iyi biliyor.', 'Ne dersin?', ['I yield my remaining time to the delegate of France.', 'I yield my remaining time to the Chair.', 'Motion for a moderated caucus.'], 0, 'Kalan süreni başka bir delegeye bırakabilirsin.'),
  h(9, 'Mısır kalan süresini sana bıraktı. Sözün bitti, hâlâ 10 saniye var ve Gana da konuşmak istiyor.', 'Süreyi Gana’ya bırakabilir misin?', ['Evet, Gana kabul ederse', 'Evet, Mısır izin verirse', 'Hayır'], 2, 'Sana bırakılan süreyi üçüncü bir delegeye devredemezsin.'),
  h(10, 'Bir delege kürsüden doğrudan senin kişiliğine hakaret etti.', 'Ne istersin?', ['Point of order', 'Right of reply', 'Motion to adjourn the meeting'], 1, 'Moderator kabul ederse 30 saniyelik cevap hakkı alırsın.'),
  h(11, 'Dört sponsorlu taslağa bir değişiklik geldi. Üç sponsor kabul etti, biri itiraz etti.', 'Ne olur?', ['Çoğunluk kabul ettiği için eklenir', 'Değişiklik hemen düşer', 'Unfriendly sayılır, üçte iki oy gerekir'], 2, 'Friendly olması için bütün sponsorların kabul etmesi gerekir.'),
  h(12, 'İki öneri var: 10 dakikalık moderated caucus ve 15 dakikalık unmoderated caucus.', 'Hangisi önce oylanır?', ['Unmoderated caucus', 'Moderated caucus', 'Önce verilen'], 0, 'Tartışmayı en çok bölen öneri önce oylanır.'),
  h(13, 'Yoklamada “present and voting” dedin. Şimdi karar oylanıyor ve kararsızsın.', 'Ne yapabilirsin?', ['Çekimser kalırım', 'Evet ya da hayır derim', 'Yoklamadaki cevabımı değiştiririm'], 1, '“Present and voting” diyen delege çekimser kalamaz ve bundan geri dönemez.'),
  h(14, 'Tartışma kapandı. Kararı seviyorsun, ama 4. maddeye karşısın ve onun ayrı oylanmasını istiyorsun.', 'Ne dersin?', ['Motion to divide the question', 'Motion to introduce an amendment', 'Motion to reorder resolutions'], 0, 'Bu öneri karar maddelerinin ayrı oylanmasını sağlar. Tartışma kapandıktan sonra verilir.'),
  h(15, 'Bütün taslaklar tanıtıldı ve tartışıldı. Söylenecek yeni bir şey kalmadı.', 'Ne dersin?', ['Motion to suspend the meeting', 'Motion to extend the caucus', 'Motion to enter voting procedure'], 2, 'Kabul edilirse tartışma kapanır ve kararlar oylanır.'),
  h(16, 'Bir dakikalık konuşmalar çok kısa kalıyor, kimse çözümünü anlatamıyor.', 'Ne önerirsin?', ['Point of order', 'Motion to change the speaking time', 'Bir şey demem, süremi aşarım'], 1, 'Liste bir dakikayla açılır, ama komite bu süreyi değiştirebilir. Yeni süreyi de söylemelisin.'),
  h(17, '40 üyeli komitede 18 ülke salonda.', 'Şimdi ne yapılabilir?', ['Tartışma açılır, ama karar oylanamaz', 'Hem tartışılır hem oylanır', 'Hiçbir şey yapılamaz'], 0, 'Tartışma için üyelerin dörtte biri, yani 10 ülke yeter. Oylama için yarıdan fazlası gerekir.'),
  h(18, 'Unmoderated caucus isteyeceksin. Moderator sana söz verdi.', 'Neyi mutlaka söylemelisin?', ['Konuyu ve konuşma süresini', 'Kimlerle görüşeceğini', 'Yalnızca süreyi'], 2, 'Örneğin: “Motion for a fifteen-minute unmoderated caucus.” Başka bilgi gerekmez.'),
  h(19, 'Taslağınız hazır ve sponsorlarınız tamam. Director metni henüz onaylamadı.', 'Ne yaparsın?', ['Motion to introduce the resolutions derim', 'Önce Director’ın onayını alırım', 'Metni kürsüden okurum'], 1, 'Taslak, Director onayladıktan sonra tanıtılabilir. Onu beklerken imza toplamayı sürdürebilirsin.'),
  h(20, 'Unfriendly amendment oylandı: 19 evet, 10 hayır.', 'Sonuç ne?', ['Değişiklik düşer', 'Değişiklik eklenir', 'Yeniden oylanır'], 0, 'Üçte iki için evet, hayırın en az iki katı olmalı. 10 hayıra karşı 20 evet gerekirdi.'),
  h(21, 'Tartışma kapandı, üç karar oylanacak. Seninki en sonda ve onun önce oylanmasını istiyorsun.', 'Ne dersin?', ['Motion to divide the question', 'Motion to introduce an amendment', 'Motion to reorder resolutions'], 2, 'Tartışma kapandıktan sonra verilir. İstediğin sırayı da söylersin, salt çoğunluk yeter.'),
  h(22, 'Moderated caucus’ta konuşuyorsun. Sözün bitti, 15 saniyen var.', 'Ne yaparsın?', ['Süremi sorulara bırakırım', 'Teşekkür edip yerime otururum', 'Süremi müttefikime bırakırım'], 1, 'Moderated caucus’ta yield yoktur. Moderator sıradaki delegeye söz verir.'),
  h(23, 'Öğle yemeği saati geldi. Komite öğleden sonra devam edecek.', 'Ne dersin?', ['Motion to suspend the meeting', 'Motion to adjourn the meeting', 'Motion for an unmoderated caucus'], 0, 'Suspend, bir sonraki oturuma kadar ara verir.'),
  h(24, 'Right of reply istedin, Moderator reddetti. Sen haklı olduğunu düşünüyorsun.', 'Ne yapabilirsin?', ['Karara itiraz ederim', 'Point of order ile kararı bozdururum', 'Kararı kabul eder, cevabımı sonraki konuşmamda veririm'], 2, 'Bu karara itiraz edilemez. Sakin kalıp bir sonraki konuşmanda konuya dönmek seni daha güçlü gösterir.'),
  h(25, 'Bir değişiklik önerildi. Sen o değişikliğin içindeki bir sayıyı değiştirmek istiyorsun.', 'Ne yapabilirsin?', ['Değişikliğe değişiklik öneririm', 'Öneren ülkeyle konuşurum, çünkü değişikliğe değişiklik yapılamaz', 'Point of parliamentary inquiry ile sayıyı değiştiririm'], 1, 'Harvard usulünde değişikliğin kendisi değiştirilemez. Bu yüzden öneren ülkeyle önceden konuşmak önemlidir.'),

  t(1, 'Konuşmacının sesi arka sıralara gelmiyor.', 'Ne yaparsın?', ['Point of personal privilege derim, konuşmacıyı bölebilirim', 'Konuşma bitince point of order derim', 'Yanımdakine sorarım'], 0, 'Konuşmacı yalnızca duyulmadığında bölünebilir.'),
  t(2, 'Konuşmacı sorulara açık olduğunu söyledi ve başkan sana söz verdi.', 'Hangisi uygun?', ['Your plan will never work.', 'We agree with everything you said.', 'Could the delegate explain who will pay for clause 2?'], 2, 'Point of information kısa ve soru biçiminde olmalıdır.'),
  t(3, 'Söz Mısır’dan Gana’ya devredildi. Gana şimdi sözü Çin’e devrediyor ve başkan fark etmedi.', 'Ne dersin?', ['Right of reply', 'Point of order', 'Motion to extend debate time'], 1, 'Söz arka arkaya yalnızca bir kez devredilir. Usul hatasını point of order ile bildirirsin.'),
  t(4, 'Söz sana Norveç’ten devredildi ve konuşman bitti.', 'Ne dersin?', ['I yield the floor to the Chair.', 'I yield the floor to the delegate of Chile.', 'I yield the floor back to Norway.'], 0, 'Devredilen söz yeniden devredilmez, başkana bırakılır.'),
  t(5, 'Kararın 3. maddesine bir bitiş tarihi eklemek istiyorsun.', 'İlk adımın ne?', ['Yerimden “Amendment!” derim', 'Oylamayı beklerim', 'Değişikliği başkanlığa yazılı gönderirim'], 2, 'Önce yazılı gönderirsin, sonra open debate sırasında söz alıp sunarsın.'),
  t(6, 'Main submitter değişikliğini çok beğendi ve “Bunu hemen ekleyelim” diyor.', 'Ne olur?', ['Hemen eklenir', 'Yine de oylanır', 'Karar geri çekilir'], 1, 'THIMUN’da friendly amendment yoktur, her değişiklik oylanır.'),
  t(7, 'Bir değişiklik tartışılıyor ve sen ona karşısın. Şu an “time in favour”.', 'Ne yaparsın?', ['Aleyhte süreyi beklerim', 'Söz alıp hemen karşı çıkarım', 'Point of order derim'], 0, 'Closed debate’te önce yalnızca destekleyenler, sonra karşı çıkanlar konuşur.'),
  t(8, 'Değişikliğin aleyhte süresindesiniz. Fikir iyi, ama içindeki sayının değişmesini istiyorsun.', 'Ne sunarsın?', ['Friendly amendment', 'Amendment to the second degree', 'Yeni bir karar taslağı'], 1, 'Değişikliğe değişiklik yalnızca aleyhte sürede sunulur.'),
  t(9, 'Second degree amendment kabul edildi.', 'İlk değişikliğe ne olur?', ['Ayrıca oylanır', 'Düşer', 'O da kabul edilmiş sayılır'], 2, 'İkisi artık tek değişiklik sayılır ve birlikte geçer.'),
  t(10, '“Motion to move to the previous question” önerildi ve desteklendi. Sen hâlâ konuşmak istiyorsun.', 'Ne dersin?', ['Objection!', 'Second!', 'Point of personal privilege'], 0, 'İtiraz varsa öneri düşer ve tartışma sürer.'),
  t(11, 'Kararın süresi bitmek üzere, ama tartışma çok canlı.', 'Ne önerirsin?', ['Motion for an unmoderated caucus', 'Motion to move to the previous question', 'Motion to extend debate time'], 2, 'Başka bir delegenin desteklemesi gerekir. Kararı başkan verir.'),
  t(12, 'Konferansın ilk günü. Taslağına destek arıyorsun.', 'Ne yaparsın?', ['Unmoderated caucus isterim', 'Lobbying süresinde benzer düşünen gruplara giderim', 'Kürsüden imza çağrısı yaparım'], 1, 'THIMUN’da destek toplama ve taslak birleştirme işi lobbying’de yapılır.'),
  t(13, 'Soruna yarım cevap aldın ve bir soru daha sormak istiyorsun.', 'Ne yaparsın?', ['Başkandan follow-up isterim', 'Konuşmacıya yerimden cevap veririm', 'Point of order derim'], 0, 'İkinci soruya başkan karar verir, konuşmacının da kabul etmesi gerekir. Karşılıklı konuşma yapılmaz.'),
  t(14, 'Closed debate’in ne demek olduğunu bilmiyorsun ve kuralı öğrenmek istiyorsun.', 'Hangisini kullanırsın?', ['Point of information to the speaker', 'Point of order', 'Point of parliamentary inquiry'], 2, 'Kurallar hakkındaki sorular başkana sorulur. Lahey’de bu notla yapılır.'),
  t(15, 'Oylama sonucu: 21 evet, 21 hayır, 9 çekimser.', 'Karar geçti mi?', ['Evet, çekimserler evet sayılır', 'Hayır', 'Başkan karar verir'], 1, 'Eşitlikte karar düşer. Çekimserler hiçbir tarafa sayılmaz.'),
  t(16, '60 delegasyonlu komitede 18 delegasyon salonda.', 'Tartışma açılabilir mi?', ['Evet', 'Hayır, 20 delegasyon gerekir', 'Hayır, 31 delegasyon gerekir'], 1, 'THIMUN’da tartışma için üyelerin üçte biri gerekir. 60’ın üçte biri 20’dir.'),
  t(17, 'Kararın tartışmaya açılıyor ve main submitter sensin. Başkan seni kürsüye çağırdı.', 'İlk ne yaparsın?', ['Kararın ana maddelerini okurum', 'Sorulara geçerim', 'Oylama isterim'], 0, 'Main submitter önce karar maddelerini okur. Başkan süreyi belirler, sonra ilk konuşmayı yaparsın.'),
  t(18, 'Kararın hem 2. hem 5. maddesini değiştirmek istiyorsun.', 'Nasıl yaparsın?', ['İkisini tek bir değişiklikte yazarım', 'Yeni bir karar yazarım', 'İki ayrı değişiklik gönderirim'], 2, 'Bir amendment tek bir maddeyle ilgili olmalıdır.'),
  t(19, 'Second degree amendment tartışılıyor. Sen onu da değiştirmek istiyorsun.', 'Bu mümkün mü?', ['Hayır, üçüncü derece yoktur', 'Evet, başkan izin verirse', 'Evet, friendly amendment olarak'], 0, 'Değişiklik en çok iki derecedir. İstemediğin öneriye karşı konuşup hayır oyu verebilirsin.'),
  t(20, 'Bir değişikliğin lehte süresindesiniz. Previous question önerildi, desteklendi ve kimse itiraz etmedi.', 'Şimdi ne olur?', ['Değişiklik hemen oylanır', 'Aleyhte süreye geçilir', 'Öneri düşer'], 1, 'Lehte sürede kabul edilen previous question o süreyi bitirir. Karşı çıkanlar da konuşur, sonra oylanır.'),
  t(21, 'Sonuç 30 evet, 29 hayır. Senin tarafındaki bir oyun sayılmadığını gördün.', 'Ne istersin?', ['Point of information', 'Kürsüde söz', 'Request for a recount'], 2, 'Sonuç yakınsa ve başkan sayımda hata olduğunu düşünürse oylar yeniden sayılır.'),
  t(22, 'Başkan yeniden sayım yapıyor. Bu arada fikrin değişti.', 'Ne yaparsın?', ['Yeni fikrime göre oy veririm', 'Aynı oyu veririm', 'Oy vermem'], 1, 'Yeniden sayımda herkes ilk seferdeki oyunu verir.'),
  t(23, 'Harvard usulüne alışık bir arkadaşın unmoderated caucus önermek istiyor.', 'Ona ne söylersin?', ['THIMUN’da caucus yok', 'Süresini de söylemeli', 'Bir destekçi bulmalı'], 0, 'Görüşme ve metin yazma işi baştaki lobbying süresinde yapılır.'),
  t(24, 'Kararın 4. maddesinde yalnızca bir yazım hatası var.', 'Ne yaparsın?', ['Amendment gönderirim', 'Karara hayır derim', 'Başkanlığa notla bildiririm'], 2, 'Yazım hatalarını başkan kendisi düzeltir, oylama gerekmez.'),
  t(25, 'Salon çok sıcak ve şu an bir delege konuşuyor.', 'Ne yaparsın?', ['Konuşmacıyı bölüp söylerim', 'Başkanlığa not gönderirim', 'Point of order derim'], 1, 'Duyamamak dışındaki rahatsızlıklar başkanlığa notla iletilir.'),
]

export const drills: Drill[] = [...sessionDrills, ...more]
/** Ortak alıştırmalar ve seçilen usulün durumları */
export const drillsFor = (t: Track) => drills.filter(d => !d.track || d.track === t)
