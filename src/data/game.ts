import type { Track } from './lessons'

export type Axis = 'para' | 'veri' | 'denetim' | 'oncelik'
export type Draft = Record<Axis, string>
export interface Clause { id: string; tr: string; short: string; en: string; /** “Our priority is …” ve “We cannot accept …” cümlelerine uyar */ say: string }

export const axes: { id: Axis; title: string; ask: string; options: Clause[] }[] = [
  { id: 'para', title: 'Para', ask: 'Nehir fonunun parası nereden gelsin?', options: [
    { id: 'gonullu', short: 'Gönüllü katkı', tr: 'İsteyen ülke istediği kadar verir. Kabulü kolay, ama para yetmeyebilir.', en: 'Calls for a river fund financed by voluntary contributions;', say: 'voluntary contributions' },
    { id: 'pay', short: 'Gelire göre pay', tr: 'Her ülkeye gelirine göre bir pay önerilir. Adil görünür, zengin ülkeleri rahatsız eder.', en: 'Calls for a river fund with contributions based on national income;', say: 'contributions based on national income' },
    { id: 'karma', short: 'Katkı ve kredi', tr: 'Gönüllü katkıya kalkınma bankası kredisi eklenir. Para bulunur, borç kaygısı doğar.', en: 'Calls for a river fund combining voluntary contributions and development loans;', say: 'a mix of contributions and loans' }] },
  { id: 'veri', title: 'Veri', ask: 'Ülkeler nehir verisini nasıl paylaşsın?', options: [
    { id: 'acik', short: 'Herkese açık veri', tr: 'Su seviyeleri internette yayımlanır. Güven artırır, bazı ülkeler güvenlik kaygısı duyar.', en: 'Encourages Member States to publish river data openly;', say: 'open river data' },
    { id: 'uzman', short: 'Uzman kurulu', tr: 'Veri yalnızca ortak bir uzman kuruluyla paylaşılır. Orta yoldur.', en: 'Encourages Member States to share river data with a joint expert group;', say: 'sharing data with a joint expert group' },
    { id: 'uyari', short: 'Yalnızca sel uyarısı', tr: 'Ülkeler yalnızca tehlike anında haber verir. Kabulü kolay, etkisi sınırlı.', en: 'Invites Member States to share flood warnings;', say: 'sharing only flood warnings' }] },
  { id: 'denetim', title: 'Denetim', ask: 'Sözlerin tutulup tutulmadığına kim baksın?', options: [
    { id: 'bagimsiz', short: 'Bağımsız inceleme', tr: 'Dışarıdan uzmanlar her yıl inceler. Güçlüdür, içişlerine karışma sayılabilir.', en: 'Requests an annual independent review of progress;', say: 'an independent review' },
    { id: 'bolge', short: 'Bölge komisyonu', tr: 'Kıyı ülkeleri birbirini değerlendirir. Yerel güven sağlar, tarafsızlığı sorgulanabilir.', en: 'Requests the regional commission to review progress every year;', say: 'a review by the regional commission' },
    { id: 'rapor', short: 'Ülke raporu', tr: 'Her ülke kendi raporunu yazar. Kimseyi rahatsız etmez, zayıf kalabilir.', en: 'Invites Member States to submit their own annual reports;', say: 'national reports only' }] },
  { id: 'oncelik', title: 'Öncelik', ask: 'Fon ilk kime yardım etsin?', options: [
    { id: 'ciftci', short: 'Küçük çiftçiler', tr: 'Tarla sulaması ve kuraklığa dayanıklı tohum.', en: 'Decides that the fund should first support small farmers;', say: 'support for small farmers' },
    { id: 'sehir', short: 'Şehirlerin içme suyu', tr: 'Arıtma tesisleri ve su boruları.', en: 'Decides that the fund should first support safe drinking water in cities;', say: 'drinking water for cities' },
    { id: 'doga', short: 'Nehrin doğası', tr: 'Sulak alanlar, balıklar ve su kalitesi.', en: 'Decides that the fund should first support river ecosystems;', say: 'protecting river ecosystems' }] },
]
export const clause = (a: Axis, o: string) => axes.find(x => x.id === a)!.options.find(x => x.id === o)!

export type Want = [Axis, string]
export type Mood = 'cekingen' | 'aceleci' | 'temkinli'
export interface Country { id: string; about: string; mood: Mood; look: string; like: Want; also: Want; red: Want }
/** Ülkeler hayalîdir, gerçek bir ülkenin tutumunu göstermez. */
export const countries: Country[] = [
  { id: 'Akvara', about: 'Aşağı kıyıda, tarımla geçinen bir ülke.', mood: 'cekingen', look: 'Kenarda duruyor, notlarına bakıyor.', like: ['oncelik', 'ciftci'], also: ['para', 'gonullu'], red: ['veri', 'acik'] },
  { id: 'Belmora', about: 'Hızla büyüyen başkentine su yetiştiremiyor.', mood: 'aceleci', look: 'Saatine bakıyor, üç grupla aynı anda konuşuyor.', like: ['oncelik', 'sehir'], also: ['denetim', 'bolge'], red: ['para', 'pay'] },
  { id: 'Corvia', about: 'Bölge dışından zengin bir ülke, projelere para veriyor.', mood: 'temkinli', look: 'Dinliyor, her cümleden sonra not alıyor.', like: ['denetim', 'bagimsiz'], also: ['para', 'karma'], red: ['para', 'pay'] },
  { id: 'Estalya', about: 'Borcu yüksek, köyleri kurak bir ülke.', mood: 'cekingen', look: 'Göz göze gelince gülümsüyor, ama yaklaşmıyor.', like: ['oncelik', 'ciftci'], also: ['para', 'pay'], red: ['para', 'karma'] },
  { id: 'Fenoria', about: 'Balıkçılığı kirlenme yüzünden zor durumda.', mood: 'aceleci', look: 'Elinde hazır bir taslakla dolaşıyor.', like: ['oncelik', 'doga'], also: ['veri', 'acik'], red: ['denetim', 'rapor'] },
  { id: 'Galdor', about: 'Nehrin kaynağında, büyük barajları var.', mood: 'temkinli', look: 'Kollarını kavuşturmuş, konuşmaları uzaktan izliyor.', like: ['veri', 'uyari'], also: ['denetim', 'rapor'], red: ['veri', 'acik'] },
  { id: 'Iskarya', about: 'Bilim merkezleriyle tanınan orta büyüklükte bir ülke.', mood: 'temkinli', look: 'Elindeki tabloyu inceliyor.', like: ['veri', 'uzman'], also: ['para', 'karma'], red: ['veri', 'uyari'] },
  { id: 'Merova', about: 'En aşağı kıyıda, her sel onu vuruyor.', mood: 'aceleci', look: 'Heyecanla el sallıyor.', like: ['veri', 'acik'], also: ['denetim', 'bagimsiz'], red: ['veri', 'uyari'] },
  { id: 'Ostrana', about: 'Komşularıyla ortak bir komisyonu yıllardır yürütüyor.', mood: 'temkinli', look: 'Sakin, önce karşısındakinin başlamasını bekliyor.', like: ['denetim', 'bolge'], also: ['veri', 'uzman'], red: ['denetim', 'bagimsiz'] },
  { id: 'Tamira', about: 'Kalabalık şehirleri olan, bütçesi dar bir ülke.', mood: 'cekingen', look: 'Söze girmek istiyor, ama sıra bulamıyor.', like: ['oncelik', 'sehir'], also: ['para', 'pay'], red: ['oncelik', 'doga'] },
]
export interface Role { id: string; about: string; why: string; goals: Want[]; red: Want }
export const roles: Role[] = [
  { id: 'Dağova', about: 'Yukarı kıyı ülkesi. Komşuların suyu kestiğini düşünüyor.', why: 'Güven kazanmak istiyorsun, ama baraj verilerinin herkese açılmasına izin veremezsin.', goals: [['veri', 'uzman'], ['denetim', 'bolge']], red: ['veri', 'acik'] },
  { id: 'Deltar', about: 'Aşağı kıyı ülkesi. Tarlaları bir yıl susuz, bir yıl sel altında.', why: 'Çiftçilerin yardım bekliyor. Komşularının sözünü tuttuğunu birinin görmesi gerek.', goals: [['oncelik', 'ciftci'], ['denetim', 'bagimsiz']], red: ['veri', 'uyari'] },
  { id: 'Limanya', about: 'Denize kıyısı olan zengin ülke. Fonun en büyük destekçisi olabilir.', why: 'Nehrin kirliliği limanlarına kadar geliyor. Meclisin zorunluymuş gibi görünen bir payı kabul etmez.', goals: [['oncelik', 'doga'], ['para', 'karma']], red: ['para', 'pay'] },
]

export interface Pick { text: string; en?: boolean; rep: number; after: string }
export interface Scene { title: string; text: string; ask: string; picks: Pick[]; lesson: string }
export type SceneId = 'acilis' | 'onay' | 'kapanis'
export const scenes: Record<Track, Record<SceneId, Scene>> = {
  hmun: {
    acilis: { title: 'Yoklama', text: 'Salon doldu. Moderator ülkeleri tek tek okuyor ve sıra sana geldi. Konu yeni, oylamada ne yapacağını henüz bilmiyorsun.', ask: 'Plakanı kaldırdın. Ne dersin?', lesson: 'akis', picks: [
      { text: 'Present.', en: true, rep: 3, after: '“Present” dedin. Karar oylamasında çekimser kalma hakkın da duruyor. Moderator başıyla onayladı.' },
      { text: 'Present and voting.', en: true, rep: 1, after: 'Kararlı bir cevap, ama artık karar oylamasında çekimser kalamazsın. Kendi taslağını yazacaksan sorun olmaz.' },
      { text: 'I am here!', en: true, rep: -2, after: 'Birkaç delege gülümsedi. Moderator doğru cevabı hatırlattı: “present” ya da “present and voting”.' }] },
    onay: { title: 'Director’ın masası', text: 'Metin hazır, grup heyecanlı. Biri “Hemen kürsüye çıkalım” diyor.', ask: 'Önce ne yaparsın?', lesson: 'h-karar', picks: [
      { text: 'Yeterli sponsor ve signatory toplayıp metni Director’a onaylatırım', rep: 4, after: 'Director iki virgülü düzeltti ve onayladı. Şimdi “Motion to introduce the resolutions” diyebilirsin.' },
      { text: 'Motion to introduce the resolutions derim, onayı sonra alırım', rep: -3, after: 'Moderator durdurdu: Onaylanmamış taslak tanıtılamaz. Metni düzeltip geri geldin, ama biraz zaman kaybettin.' },
      { text: 'Bütün ülkeler imzalayana kadar beklerim', rep: -1, after: 'Bu kadar imza gerekmiyordu. Beklerken başka bir grup taslağını senden önce tanıttı.' }] },
    kapanis: { title: 'Son söz', text: 'Taslaklar tartışıldı, söylenecek yeni bir şey kalmadı. Kararsız ülkeler sana bakıyor.', ask: 'Ne yaparsın?', lesson: 'h-karar', picks: [
      { text: 'Kısa bir çağrı yapar, sonra “Motion to enter voting procedure” derim', rep: 3, after: 'Tek cümlelik çağrın akılda kaldı. Öneri kabul edildi, tartışma kapandı.' },
      { text: 'Motion to adjourn the meeting', en: true, rep: -3, after: 'Bu öneri komitenin bütün çalışmasını bitirir. Komite reddetti, bir delege oylama önerisini senin yerine verdi.' },
      { text: 'Karşı çıkan ülkeleri kürsüden eleştiririm', rep: -5, after: 'Salon soğudu. Sana yakın iki ülke bile önüne baktı.' }] },
  },
  thimun: {
    acilis: { title: 'Lobbying başlıyor', text: 'Kapılar açıldı. Herkes elinde kâğıtlarla grup arıyor. Karşında üç delegenin konuştuğunu görüyorsun.', ask: 'Nasıl katılırsın?', lesson: 't-lobi', picks: [
      { text: 'Hi, I represent my country. What are you working on?', en: true, rep: 3, after: 'Sana yer açtılar. Soruyla başladığın için hemen anlatmaya koyuldular.' },
      { text: 'Our draft is the best one. Please sign it.', en: true, rep: -2, after: 'Biri “Biz de öyle düşünüyorduk” dedi ve güldü. Kimse imzalamadı.' },
      { text: 'Motion for an unmoderated caucus', en: true, rep: -1, after: 'Başkan gülümsedi: THIMUN’da caucus yoktur. Zaten şu an görüşme süresindesiniz.' }] },
    onay: { title: 'Approval Panel', text: 'Grubunuz metni tamamladı ve seni main submitter seçti. Panel taslağı inceliyor ve bir maddenin komitenin yetkisini aştığını yazmış.', ask: 'Ne yaparsın?', lesson: 't-lobi', picks: [
      { text: 'Fiili yumuşatıp metni yeniden veririm', rep: 4, after: '“Demands” yerine “Encourages” yazdın. Metin onaylandı ve sırada ilk karar oldunuz.' },
      { text: 'Panelin yanıldığını anlatmaya çalışırım', rep: -3, after: 'Uzun bir konuşmadan sonra fiili yine değiştirdin. Bu arada grubun dağıldı.' },
      { text: 'Maddeyi silerim, kimseye söylemem', rep: -2, after: 'Metin onaylandı, ama co-submitter’lar maddenin eksildiğini fark etti ve sana kırıldı.' }] },
    kapanis: { title: 'Tartışma uzuyor', text: 'Aynı görüşler tekrar edilmeye başladı. Kararsız ülkeler sana bakıyor.', ask: 'Ne yaparsın?', lesson: 't-oylama', picks: [
      { text: 'Son sözümü kısa tutar, “Motion to move to the previous question” derim', rep: 3, after: '“Second!” sesi geldi, itiraz çıkmadı. Oylamaya geçiliyor.' },
      { text: 'Motion to enter voting procedure', en: true, rep: -1, after: 'Bu, Harvard usulünün cümlesi. Başkan doğrusunu hatırlattı: “previous question”.' },
      { text: 'Karşı çıkan ülkeleri kürsüden eleştiririm', rep: -5, after: 'Salon soğudu. Sana yakın iki ülke bile önüne baktı.' }] },
  },
}

/** Son dakika haberleri. `to` listesindeki ülkelerin sana yakınlığı değişir. */
export interface News { title: string; text: string; ask: string; picks: { text: string; rep: number; to: [string, number][]; after: string }[] }
export const news: News[] = [
  { title: 'Son dakika: Merova’da sel', text: 'Gece yağan yağmurla nehir taştı. Merova’da binlerce kişi evinden ayrıldı. Komitede herkes telefonuna bakıyor.', ask: 'İlk sözün ne olur?', picks: [
    { text: 'Merova’ya geçmiş olsun derim ve sel uyarısını öne çıkarırım', rep: 2, to: [['Merova', 12], ['Akvara', 5]], after: 'Merova delegesi teşekkür etti. Konu bir anda herkes için gerçek oldu.' },
    { text: 'Yukarı kıyıdaki barajları suçlarım', rep: -3, to: [['Merova', 8], ['Galdor', -16]], after: 'Merova hak verdi, ama Galdor yüzünü döndü. Suçlayan taraf olarak anıldın.' },
    { text: 'Gündeme bağlı kalalım derim', rep: -2, to: [['Merova', -10], ['Belmora', 4]], after: 'Bazıları düzeni sevdi. Merova delegesi ise sana uzun uzun baktı.' }] },
  { title: 'Son dakika: gizli belge', text: 'Bir gazete, Galdor’un baraj verilerini aylarca sakladığını yazdı. Belgenin doğru olup olmadığı belli değil.', ask: 'Ne yaparsın?', picks: [
    { text: 'Doğrulanmadığını söyler, ortak uzman incelemesi öneririm', rep: 3, to: [['Iskarya', 10], ['Galdor', 6]], after: 'Sakin tavrın dikkat çekti. Iskarya delegesi sana not gönderdi: “Good point.”' },
    { text: 'Belgeyi kürsüde yüksek sesle okurum', rep: -3, to: [['Merova', 8], ['Galdor', -18]], after: 'Salon karıştı. Bir saat sonra gazete haberi düzeltti ve zor durumda kaldın.' },
    { text: 'Galdor delegesiyle özel konuşurum', rep: 1, to: [['Galdor', 14], ['Merova', -4]], after: 'Galdor ona sorduğun için rahatladı. Merova ise ne konuştuğunuzu merak ediyor.' }] },
  { title: 'Son dakika: fon teklifi', text: 'Bir kalkınma bankası, komite bugün anlaşırsa nehir fonuna kredi açacağını duyurdu.', ask: 'Teklife nasıl bakarsın?', picks: [
    { text: 'Koşullarını sorar, borcu yüksek ülkeleri dinleriz derim', rep: 2, to: [['Estalya', 12], ['Corvia', 4]], after: 'Estalya delegesi ilk kez söz aldı. Koşullar netleşince salon rahatladı.' },
    { text: 'Hemen kabul edelim derim', rep: 0, to: [['Corvia', 8], ['Iskarya', 6], ['Estalya', -12]], after: 'Corvia ve Iskarya sevindi. Estalya ise borcunun artacağını söyledi.' },
    { text: 'Bankalar bu işe karışmasın derim', rep: -1, to: [['Estalya', 8], ['Corvia', -10]], after: 'Estalya başını salladı. Corvia ise parayı kimin vereceğini sordu.' }] },
]
export const openers: Pick[] = [
  { text: 'Honorable Chair, distinguished delegates, one river feeds eleven countries.', en: true, rep: 3, after: 'Kısa, resmî ve akılda kalıcı bir giriş. Salon sustu.' },
  { text: 'I think rivers are very important for everyone.', en: true, rep: -1, after: '“I think” seni ülkenden ayırdı, cümle de herkesin bildiği bir şey söyledi.' },
  { text: 'Some countries here steal our water!', en: true, rep: -4, after: 'Dikkat çektin, ama iki komşunla aran açıldı.' },
]
export const endings: Record<string, { title: string; text: string }> = {
  usta: { title: 'Usta diplomat', text: 'Karar geçti ve ülkenin istediği her şey metinde. Bunu başaran az delege var.' },
  uzlasma: { title: 'Uzlaştırıcı', text: 'Karar geçti. Bazı isteklerinden vazgeçtin, ama komite ortak bir metne kavuştu.' },
  bedel: { title: 'Pahalı zafer', text: 'Karar geçti, ama içinde ülkenin kırmızı çizgisi var. Başkentin bunu soracak.' },
  ilke: { title: 'İlkeli delege', text: 'Karar düştü. Ülkenin isteklerini korudun, ama yeterli ülkeyi yanına alamadın.' },
  ders: { title: 'Bir dahaki sefere', text: 'Karar düştü. Gerçek konferanslarda da olur. Aşağıdaki ipuçlarıyla yeniden dene.' },
}
