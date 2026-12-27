import { useState } from 'react'
import { handbooks } from '../data/handbook'

const all = handbooks.find(b => b.id === 'gunluk')!.sections.flatMap(s => s.blocks.flatMap(b => (b.k === 'faq' ? b.items : [])))
/** En çok gerekenler önce gelir. */
const first = ['Tuvalete gitmem gerekirse ne yapmalıyım?', 'Geç kaldım, içeri nasıl girerim?', 'Salonda bir şey yiyebilir miyim?', 'Türkçe konuşabilir miyim?', 'Komite salonumu bulamıyorum.', 'Midem bulanıyor ya da başım ağrıyor.', 'Ceketimi çıkarabilir miyim?', 'Başkana nasıl seslenmeliyim?']
export const everyday = [...first.map(q => all.find(x => x[0] === q)!), ...all.filter(x => !first.includes(x[0]))]
const size = 4

/** Ana sayfada ve karşılamada dörder dörder gösterilen günlük sorular. Karşılamada bağlantı yoktur, sayfadan çıkan öğrenci cevaplarını kaybederdi. */
export function Everyday({ stay }: { stay?: boolean }) {
  const [at, setAt] = useState(0), list = everyday.slice(at, at + size)
  return <section className="home"><h2>Sormaya çekindiğin şeyler</h2><p>Tuvalet, yemek, geç kalmak… Soruya dokun, cevabı gör.</p>
    <div className="faq">{list.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    <div className="row"><button onClick={() => setAt(n => (n + size < everyday.length ? n + size : 0))}>Başka sorular</button>{!stay && <a href="#rehber/gunluk">Bütün günlük sorular</a>}</div></section>
}
