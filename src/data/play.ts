/** İlk serbest caucus sohbeti. {a} ve {b} başka ülkeler, {me} öğrencinin ülkesidir. */
export interface Turn { ask: string; options: { en: string; ok?: boolean; why: string }[]; reply: ['a' | 'b', string] }
export const chatStart: ['a' | 'b', string][] = [['a', 'We need a fund for port cleaning. Who’s in?'], ['b', 'Only if it covers rivers too.']]
export const chat: Turn[] = [
  { ask: 'Gruba nasıl girersin?', reply: ['a', 'Sure. What can your country bring?'], options: [
    { en: 'Can I copy your paper?', why: 'Grup, yazıyı paylaşacak birini arıyor. Hazır metin istemek güven kırar.' },
    { en: 'I represent {me}. May I join your group and help with a clause?', ok: true, why: 'Ülkeni söyledin ve iş önerdin. Kapı en kolay böyle açılır.' },
    { en: 'Your idea will never work.', why: 'Haklı olsan bile önce tanış. İtirazını sonra, bir öneriyle birlikte söyle.' }] },
  { ask: 'Senden katkı bekliyorlar. Ne önerirsin?', reply: ['b', 'Reporting is fine, but every year is too much for small states.'], options: [
    { en: 'We can write the clause on reporting. Each country shares its data once a year.', ok: true, why: 'Tek, somut ve hemen yazılabilecek bir iş aldın.' },
    { en: 'Nothing. I just want my name on it.', why: 'Adın yazılsa da kimse seni dinlemez. Küçük bir madde bile yeter.' },
    { en: 'You should all follow our plan.', why: 'Karar ortak yazılır. Emir gibi duran cümle grubu dağıtır.' }] },
  { ask: 'İtiraz geldi. Ortak yolu nasıl bulursun?', reply: ['a', 'That works for us. Do we have your support?'], options: [
    { en: 'Then we will delete the whole clause.', why: 'Hemen vazgeçme. Karşındaki maddeye değil, yalnızca süreye itiraz etti.' },
    { en: 'Then please find another group.', why: 'Destekçi kaybettin. Oylamada her ülkeye ihtiyacın var.' },
    { en: 'How about every two years, with training for small states?', ok: true, why: 'İtirazı duydun, süreyi değiştirdin ve bir destek ekledin. Müzakere budur.' }] },
  { ask: 'Son adım. Sözünü nasıl netleştirirsin?', reply: ['b', 'Great. Let’s write it down before time runs out.'], options: [
    { en: 'Maybe. Let us talk later.', why: 'Süre biter ve taslak sensiz yazılır. Şimdi karar ver.' },
    { en: 'Yes, you have our support. I will write our clause now.', ok: true, why: 'Desteğini söyledin ve işi üstlendin. Artık grubun parçasısın.' }] },
]
/** “Sence?” kartları: [cümle, doğru mu, neden] */
export const guesses: [string, boolean, string][] = [
  ['Genel Kurul kararları ülkeleri zorlar.', false, 'Genel Kurul çoğunlukla tavsiye verir. Bağlayıcı karar alabilen organ Güvenlik Konseyi’dir.'],
  ['Güvenlik Konseyi’nde çekimser oy veto sayılmaz.', true, 'Kararı yalnızca daimî üyenin “hayır” oyu düşürür.'],
  ['MUN’da amaç tartışmayı kazanmaktır.', false, 'Amaç, çoğunluğun evet diyeceği bir çözüm bulmaktır.'],
  ['Fikrin ülkeninkiyle çelişirse ülkeninkini savunursun.', true, 'Salonda sen değil, ülken konuşur.'],
  ['Konuşurken kâğıda bakabilirsin.', true, 'Çoğu delege not kullanır. Cümle sonlarında başını kaldırman yeter.'],
  ['Kararın giriş maddeleri bir eylem ister.', false, 'Giriş maddeleri nedeni ve dayanağı anlatır. Eylemi uygulama maddeleri ister.'],
  ['Zor soruya “Bunu araştırıp döneceğim” denebilir.', true, 'Uydurmaktan çok daha iyidir. Aradan önce mutlaka geri dön.'],
  ['Position paper’da “ben” diye yazılır.', false, 'Ülkenin adıyla yazılır: “Kenya destekliyor” gibi.'],
  ['Harvard usulünde imzacı olmak, kararı desteklemek demektir.', false, 'İmzacı yalnızca taslağın tartışılmasını ister. Oylamada hayır da diyebilir.'],
  ['Güvenlik Konseyi’nde 15 üye vardır.', true, 'Beşi daimî, onu iki yıllığına seçilir.'],
  ['Unmoderated caucus’ta yerinden kalkabilirsin.', true, 'Zaten bunun için vardır: müttefik bulur, taslağı birlikte yazarsınız.'],
  ['En uzun karar en iyi karardır.', false, 'Kim, neyi, nasıl yapacak belli olsun. Az ve net madde daha çok oy toplar.'],
]
