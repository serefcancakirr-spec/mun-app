/** Üst çubuktaki Geri. Her kaydın sırası history.state içinde durur, böylece uygulama içinde dönülecek sayfa olup olmadığı bilinir. */
interface Entry { n?: number }
const nOf = () => (history.state as Entry | null)?.n
let at = 0, up = false
const scrolls: number[] = []

/** Sayfa ilk açıldığında çağrılır. */
export function startBack() { at = nOf() ?? 0; if (nOf() === undefined) history.replaceState({ n: at }, '') }
/** Adres değişince çağrılır. Geri dönülüyorsa sayfada kalınan yeri verir, yeni sayfada 0. */
export function arrive(): number {
  const n = nOf()
  // Üst sayfa, geçmişte eskisinin yerini alır. Yoksa Geri iki sayfa arasında gidip gelir.
  if (up) { up = false; history.replaceState({ n: at }, ''); return 0 }
  if (n === undefined) { scrolls[at] = scrollY; at++; history.replaceState({ n: at }, ''); return 0 }
  const back = n < at
  at = n
  return back ? scrolls[n] ?? 0 : 0
}
/** Bağlantıyla doğrudan açılan sayfada geçmiş yoktur, o zaman bir üst sayfaya gidilir. */
export function parentOf(hash: string, tab: string): string {
  const [page, ...rest] = hash.slice(1).split('/')
  return rest.length && page !== 'katil' ? '#' + page : page === tab || page === 'katil' ? '#panel' : '#' + tab
}
/** Uygulama içinde dönülecek bir sayfa var mı? */
export const canStep = () => at > 0
export function goBack(tab: string) { if (at > 0) history.back(); else { up = true; location.replace(parentOf(location.hash, tab)) } }
