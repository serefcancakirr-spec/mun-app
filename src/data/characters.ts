import type { Special } from './committees'
import type { Order, Role } from '../lib/types'

/** Kriz komitesinde sık verilen görevler. Yetkiler genel örnektir, konferansın verdiği liste her zaman önce gelir. */
export interface Job { id: string; name: string; /** İngilizce unvan */ en: string; /** Tek başına yapabildikleri, soruda da kullanılır */ can: string[]; /** Kurula sorması gereken iş */ ask: string; /** Haber gelince ilk bakacağı şey */ first: string; say: [string, string]; order: Pick<Order, 'title' | 'who' | 'what' | 'when' | 'how' | 'goal' | 'backup'> }
export const jobs: Job[] = [
  { id: 'lider', name: 'Başkan, başbakan ya da kral', en: 'Head of Government', can: ['Halka seslenmek', 'Bakanlardan rapor istemek', 'Başka bir ülkenin liderini aramak'], ask: 'Tek başına savaş ilan etmek ya da barış imzalamak', first: 'Halk şu an neyi bilmek istiyor?', say: ['I will speak to the nation tonight.', 'Bu gece halka sesleneceğim.'],
    order: { title: 'Address to the Nation', who: 'the press office', what: 'arrange a live speech on television and radio', when: 'by 20:00 tonight', how: 'The speech will last five minutes and give clear safety advice.', goal: 'To stop panic and false news', backup: 'The text will be read on the radio by a minister.' } },
  { id: 'savunma', name: 'Savunma bakanı', en: 'Minister of Defence', can: ['Birlikleri tahliyeye yardıma göndermek', 'Askerî üslerde güvenliği artırmak', 'Komutanlardan durum raporu istemek'], ask: 'Başka bir ülkeye saldırmak', first: 'Birliklerimiz şu an nerede?', say: ['Our troops can reach the city in two hours.', 'Birliklerimiz şehre iki saatte ulaşabilir.'],
    order: { title: 'Safe Road', who: 'the 2nd Engineer Battalion', what: 'open the main road between the capital and the port', when: 'by 06:00 tomorrow', how: 'Sixty engineers will use trucks and cranes from the northern base.', goal: 'To let families and ambulances leave the city', backup: 'They will open the old coast road instead.' } },
  { id: 'disisleri', name: 'Dışişleri bakanı', en: 'Minister of Foreign Affairs', can: ['Büyükelçilerle görüşmek', 'Başka bir devlete resmî mesaj göndermek', 'Gizli bir görüşme önermek'], ask: 'Ülke adına son anlaşmayı imzalamak', first: 'Hangi ülke bizimle konuşmaya hazır?', say: ['I can open a secret channel with the other side.', 'Karşı tarafla gizli bir görüşme kapısı açabilirim.'],
    order: { title: 'Quiet Talks', who: 'our ambassador in Geneva', what: 'invite the other side to a private meeting', when: 'within 24 hours', how: 'The invitation will be given by hand, with no press.', goal: 'To learn what they need to stop the crisis', backup: 'A neutral country will carry the message.' } },
  { id: 'icisleri', name: 'İçişleri bakanı', en: 'Minister of the Interior', can: ['Polisi kalabalık yerlere yönlendirmek', 'Bir mahallenin tahliyesini düzenlemek', 'Valilerden bilgi istemek'], ask: 'Bütün ülkede olağanüstü hâl ilan etmek', first: 'Halk nerede tehlikede?', say: ['The police will keep the hospitals open.', 'Polis hastanelerin açık kalmasını sağlayacak.'],
    order: { title: 'Open Hospitals', who: 'the city police', what: 'keep the roads around three main hospitals clear', when: 'from 18:00 tonight until Sunday', how: 'Forty officers will work in two shifts and will not carry out arrests at the hospitals.', goal: 'To let ambulances pass', backup: 'Volunteers from the fire service will help.' } },
  { id: 'maliye', name: 'Maliye bakanı', en: 'Minister of Finance', can: ['Kendi bütçesinden acil para ayırmak', 'Bankalardan rapor istemek', 'Bir ödemeyi geçici olarak durdurmak'], ask: 'Bütün ülkeye yeni bir vergi getirmek', first: 'Bu iş kaça mal olur, para nereden gelir?', say: ['This plan is possible, but who will pay for it?', 'Bu plan mümkün, ama parasını kim ödeyecek?'],
    order: { title: 'Bread Fund', who: 'the Treasury', what: 'send emergency money to the ten poorest districts', when: 'before Friday noon', how: 'Each district office will receive the same amount and publish a list of its spending.', goal: 'To keep bread prices stable', backup: 'The money will be sent as food instead.' } },
  { id: 'saglik', name: 'Sağlık bakanı', en: 'Minister of Health', can: ['Hastanelere ekip ve ilaç göndermek', 'Sağlık uyarısı yayımlamak', 'Sahra hastanesi kurmak'], ask: 'Sınırları bütün yolculara kapatmak', first: 'Kaç kişi etkilendi, hangi ilaç eksik?', say: ['My teams need clean water and safe roads first.', 'Ekiplerimin önce temiz suya ve güvenli yola ihtiyacı var.'],
    order: { title: 'Field Clinic', who: 'the National Medical Team', what: 'set up two field clinics near the train station', when: 'by 10:00 tomorrow', how: 'Thirty doctors and nurses will bring medicine for one week.', goal: 'To treat people who cannot reach a hospital', backup: 'The clinics will open in the city school.' } },
  { id: 'enerji', name: 'Enerji bakanı', en: 'Minister of Energy', can: ['Elektriği önce hastanelere yönlendirmek', 'Santrallere onarım ekibi göndermek', 'Yakıt stoklarını saymak'], ask: 'Başka bir ülkenin boru hattını kapatmak', first: 'Nerede elektrik yok, stok kaç gün yeter?', say: ['We have fuel for five days.', 'Beş günlük yakıtımız var.'],
    order: { title: 'Lights On', who: 'the National Grid', what: 'give electricity to hospitals and water stations first', when: 'within three hours', how: 'Offices and shops in the centre will wait until the repairs end.', goal: 'To protect patients and clean water', backup: 'Mobile generators will be sent to the hospitals.' } },
  { id: 'istihbarat', name: 'İstihbarat başkanı', en: 'Director of Intelligence', can: ['Bir haberin doğru olup olmadığını araştırmak', 'Ekiplerinden gizli rapor istemek', 'Topladığı bilgiyi kurulla paylaşmak'], ask: 'Orduya hareket emri vermek', first: 'Bu haberin kaynağı kim, doğru mu?', say: ['We have a report, but it is not confirmed yet.', 'Elimizde bir rapor var, ama henüz doğrulanmadı.'],
    order: { title: 'Second Source', who: 'the analysis team', what: 'check the leaked letter against two other sources', when: 'before the next session', how: 'They will compare the date, the signature and the paper.', goal: 'To know if the letter is real', backup: 'We will tell the cabinet that the letter is not confirmed.' } },
  { id: 'general', name: 'General ya da amiral', en: 'General', can: ['Kendi birliğinin yerini değiştirmek', 'Keşif ekibi göndermek', 'Askerlerine savunma hazırlığı yaptırmak'], ask: 'Hükûmet adına ateşkes imzalamak', first: 'Elimde kaç kişi var, ne kadar uzaktalar?', say: ['My soldiers will protect the bridge, not attack.', 'Askerlerim köprüyü koruyacak, saldırmayacak.'],
    order: { title: 'Hold the Bridge', who: 'the 4th Regiment', what: 'protect the eastern bridge and let civilians cross', when: 'from 21:00 tonight', how: 'Two hundred soldiers will guard both ends and will not open fire first.', goal: 'To keep the only road to the east open', backup: 'They will move back to the hill and call for boats.' } },
  { id: 'elci', name: 'Büyükelçi', en: 'Ambassador', can: ['Bulunduğu ülkenin yetkilileriyle görüşmek', 'Hükûmetine rapor yazmak', 'Kendi vatandaşlarına yardım etmek'], ask: 'Hükûmetine sormadan söz vermek', first: 'Hükûmetim bu konuda ne istiyor?', say: ['My government is ready to listen.', 'Hükûmetim dinlemeye hazır.'],
    order: { title: 'Citizens First', who: 'the embassy staff', what: 'make a list of our citizens in the city and call each of them', when: 'by midnight', how: 'Six people will use phones and the school network.', goal: 'To find people who need help to leave', backup: 'A message will be read on local radio.' } },
  { id: 'basin', name: 'Gazeteci ya da basın sözcüsü', en: 'Press Secretary', can: ['Basın açıklaması yayımlamak', 'Bir tanıkla röportaj yapmak', 'Yanlış bir haberi düzeltmek'], ask: 'Gizli bir belgeyi hükûmet adına onaylamak', first: 'Halk hangi yanlış habere inanıyor?', say: ['People need facts before midnight.', 'İnsanların gece yarısından önce gerçekleri duyması gerek.'],
    order: { title: 'Clear Facts', who: 'the newsroom', what: 'publish three confirmed facts and one phone number for help', when: 'every two hours, starting at 16:00', how: 'Each fact will name its source.', goal: 'To replace rumours with real information', backup: 'Printed notices will go up at stations.' } },
  { id: 'is', name: 'İş insanı', en: 'Business Leader', can: ['Kendi şirketinin kamyonlarını kullandırmak', 'Bağış yapmak', 'Fabrikasında üretimi değiştirmek'], ask: 'Polise emir vermek', first: 'Şirketim neyi hemen verebilir?', say: ['My company can lend twenty trucks today.', 'Şirketim bugün yirmi kamyon verebilir.'],
    order: { title: 'Twenty Trucks', who: 'my transport manager', what: 'lend twenty trucks to the food programme', when: 'starting tomorrow at 07:00', how: 'Our own drivers will carry flour and water to five towns.', goal: 'To help people and win their trust', backup: 'We will use the company’s two trains.' } },
]

/** Karakter kartındaki kutular. Komite türüne göre soru değişir. */
export type CardKey = Exclude<keyof Role, 'job' | 'title'>
type Box = [key: CardKey, label: string, hint: string]
const cabinet: Box[] = [
  ['side', 'Kimin tarafındasın?', 'Örnek: Kraliyet kabinesi. JCC’deysen hangi odada olduğunu yaz.'], ['want', 'Karakterin ne istiyor?', 'Örnek: Limanı açık tutmak ve koltuğunu korumak.'],
  ['powers', 'Tek başına ne yapabilirsin?', 'Sana verilen yetki listesinden iki üç madde yaz.'], ['plan', 'Gizli planın', 'Örnek: Basını yanıma çekip bir sonraki başbakan olmak.'],
  ['friends', 'Kime güvenebilirsin?', 'Örnek: Maliye bakanı, o da limanın açılmasını istiyor.'], ['rivals', 'Kim engel olabilir?', 'Örnek: General, savaşın sürmesini istiyor.']]
const seat = (side: string, hint: string): Box[] => [
  ['side', side, hint], ['want', 'Ne istiyorsun?', 'Örnek: Köprü için para bulmak.'], ['powers', 'Neye gücün yeter?', 'Örnek: Tasarı sunmak, söz almak, oy toplamak.'],
  ['plan', 'Pazarlıkta ne verebilirsin?', 'Örnek: Süreyi beş yıldan üç yıla indirmek.'], ['friends', 'Kim sana evet der?', 'Kararsız iki kişi de yaz.'], ['rivals', 'Kim karşı çıkar, neden?', 'Örnek: Karşı parti, çünkü çok pahalı buluyor.']]
export const cardBoxes: Record<Special, Box[]> = {
  kriz: cabinet, senato: seat('Partin ve eyaletin', 'Örnek: Demokrat, Ohio'), temsil: seat('Partin ve bölgen', 'Örnek: Merkez parti, 12. bölge'), roma: seat('Hangi gruptasın?', 'Örnek: Optimates, Senato’nun gücünü koruyanlar'),
  mahkeme: [['side', 'Hangi taraftasın?', 'Davacı, savunma ya da yargıç'], ['want', 'Mahkemeden ne istiyorsun?', 'Yargıçsan cevaplaman gereken soruyu yaz.'], ['powers', 'Hangi kurala dayanıyorsun?', 'Madde numarasını da yaz.'],
    ['plan', 'En güçlü kanıtın', 'Bir belge, sayı ya da tanık'], ['friends', 'Hangi eski karar sana yardım eder?', 'Adını ve yılını yaz.'], ['rivals', 'Karşı taraf ne diyecek?', 'Bir cümle de cevap yaz.']],
}
export const jobOf = (r?: Role) => jobs.find(j => j.id === r?.job)
/** Kartta kaç kutu dolu? */
export const cardFilled = (r?: Role) => (['side', 'want', 'powers', 'plan', 'friends', 'rivals'] as CardKey[]).filter(k => r?.[k]?.trim()).length
/** “Bunu tek başına yapabilir misin?” sorusunun dört kartı: ikisi kendi yetkisi, biri kurulun, biri başka bir görevin işi */
export function powerCards(j: Job): { text: string; own: boolean; why: string }[] {
  const at = jobs.indexOf(j), other = jobs[(at + 5) % jobs.length]
  return [
    { text: j.can[0], own: true, why: 'Bu senin alanın. Kişisel directive yeter.' },
    { text: other.can[0], own: false, why: `Bu iş genelde şu göreve ait: ${other.name}. Ondan iste ya da birlikte ortak directive yazın.` },
    { text: j.can[1], own: true, why: 'Bunu da kendi emrinle yapabilirsin.' },
    { text: j.ask, own: false, why: 'Bu genelde bütün kurulun kararıdır. Komite directive’i yazıp destek topla.' },
  ]
}
