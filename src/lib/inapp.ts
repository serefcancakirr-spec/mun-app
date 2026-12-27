/** Bağlantı Instagram gibi bir uygulamanın kendi penceresinde mi açıldı? Orada yazılanlar tarayıcıda görünmez. */
const apps: [RegExp, string][] = [[/Instagram/i, 'Instagram'], [/FBAN|FBAV|FB_IAB|FBIOS/, 'Facebook'], [/WhatsApp/i, 'WhatsApp'], [/musical_ly|TikTok|BytedanceWebview|trill_/i, 'TikTok'], [/Snapchat/i, 'Snapchat'], [/Telegram/i, 'Telegram'], [/\bLine\//, 'LINE'], [/LinkedInApp/i, 'LinkedIn'], [/Twitter for/i, 'X']]

/** Uygulamanın adı, tanınmayan uygulamada boş metin, tarayıcıda null. Ana ekrana eklenen site tarayıcı sayılır. */
export function inApp(ua: string, standalone = false): string | null {
  if (standalone) return null
  const known = apps.find(a => a[0].test(ua))
  if (known) return known[1]
  return /; wv\)/.test(ua) || (/iPhone|iPad|iPod/.test(ua) && /AppleWebKit/.test(ua) && !/Safari\//.test(ua)) ? '' : null
}
export const isStandalone = () => (navigator as { standalone?: boolean }).standalone === true || matchMedia('(display-mode: standalone)').matches
