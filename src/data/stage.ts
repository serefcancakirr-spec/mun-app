import type { Level } from '../lib/speech'

export const levels: { id: Level; title: string; tip: string }[] = [
  { id: 'ilk', title: 'Yalnızca ilk cümle', tip: 'En zor an başlangıçtır. İlk cümleni bakmadan söyleyene kadar tekrarla.' },
  { id: 'otur', title: 'Oturarak', tip: 'Yavaş oku. Her satırın sonunda dur, bir nefes al.' },
  { id: 'ayak', title: 'Ayakta', tip: 'Ayağa kalk, telefonu çene hizasında tut. Her cümlenin sonunda başını kaldır.' },
  { id: 'salon', title: 'Birinin karşısında', tip: 'Bir arkadaşına ya da ailenden birine oku. Bitince ona ülkenin ne önerdiğini sor.' },
]
/** Dinledikten sonra bakılacaklar ve işaretlenmeyen madde için öneri */
export const checks: [string, string][] = [
  ['İlk cümlem net anlaşılıyor', 'Başlamadan önce bir nefes al, ilk cümleyi alıştığından daha yavaş söyle.'],
  ['Cümle sonlarında durdum', 'Her satırın sonunda içinden “bir” diye say.'],
  ['Sesim sonuna kadar duyuluyor', 'Cümlenin son kelimesini de ilk kelimesi kadar güçlü söyle.'],
  ['Önerim ilk dinleyişte anlaşılıyor', 'Önerinin olduğu cümleyi kısalt. Tek cümlede tek iş olsun.'],
  ['Son cümlem bitirdiğimi belli ediyor', 'Son cümleden önce dur, sonra teşekkür et ya da süreni bırak.'],
]
export const calm: [string, string][] = [
  ['Heyecanı normal say', 'Elinin titremesi ya da kalbinin hızlanması kötü konuşacağın anlamına gelmez. Yıllardır MUN yapanlar da bunu yaşar.'],
  ['Yavaşça nefes ver', 'Sıran gelmeden önce üç kez burnundan nefes al, ağzından daha uzun sürede ver.'],
  ['Ayaklarını yere bas', 'İki ayağını yere yerleştir, kâğıdı iki elinle tut. Titreme daha az görünür.'],
  ['Dost bir yüz bul', 'Salona bakmak zor gelirse danışmanına, bir arkadaşına ya da arka duvara bak.'],
  ['Mesajını düşün', '“Nasıl görünüyorum?” yerine “Neyi anlamalarını istiyorum?” diye sor.'],
]
export const rescue: [string, string][] = [
  ['Allow me to repeat that.', 'Dilin dolandı. Cümleyi baştan, yavaşça söyle.'],
  ['Let me return to my main point.', 'Yerini kaybettin. Önerine geri dön.'],
  ['To put it simply, …', 'Cümle uzadı. Fikrini kısa hâliyle söyle.'],
  ['Kenya will say more on this later in the debate. Thank you.', 'Devam edemiyorsun. Bu cümleyle düzgünce bitir.'],
]
