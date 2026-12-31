import { useEffect, useState } from 'react'
import { mail } from '../data/privacy'
import { rulesets } from '../data/rules'

const { hmun, thimun } = rulesets
export function Sources() {
  const [list, setList] = useState<[string, string, string][]>([]), [bad, setBad] = useState(false)
  useEffect(() => { import('../lib/licenses').then(m => setList(m.licenses), () => setBad(true)) }, [])
  return <article className="plain"><h1>Kaynaklar ve telif</h1><p className="lead">Bilgi nereden geldi, kime ait?</p>
    <section><h2>Bağımsız bir uygulama</h2><p>Bu uygulamayı Harvard Üniversitesi, Harvard MUN, THIMUN, UNA-USA, Birleşmiş Milletler ya da başka bir konferans hazırlamadı, onaylamadı ve desteklemedi. Adlar ve markalar sahiplerine aittir. Yalnızca hangi usulden ya da konferanstan söz ettiğimizi anlatmak için kullanılır.</p></section>
    <section><h2>Kurallar</h2><p>Kuralları kendi cümlelerimizle anlattık. Belgelerin telif hakkı onları hazırlayan kuruluşlardadır, tam metinleri burada yer almaz. Aslını okumak için aç:</p>
      <ul>{[[hmun.source, hmun.sourceUrl], [thimun.source, thimun.sourceUrl], [thimun.alsoSource, thimun.alsoSourceUrl]].map(([a, b]) => <li key={b}><a href={b} target="_blank" rel="noopener noreferrer">{a}</a></li>)}</ul></section>
    <section><h2>Sayılar ve konular</h2><p>Konu rehberindeki sayıların kaynağı yanında yazar. Kendi yazında kullanacaksan bizi değil, o kaynağı göster.</p></section>
    <section><h2>Örnek metinler ve çizimler</h2><p>Örnek konuşmalar, position paper’lar, kararlar ve sohbetler kurmacadır, bir bölümü yapay zekâ yardımıyla yazıldı. Gerçek bir delegenin yazısı değildir. Çizimler ve logo bu uygulama için hazırlandı.</p></section>
    <section><h2>Bir hak sorunu mu gördün?</h2><p>Sana ait bir içeriğin burada izinsiz kullanıldığını düşünüyorsan yaz, inceleyip düzeltelim: <a href={`mailto:${mail}`} translate="no">{mail}</a></p></section>
    <section><h2>Açık kaynak lisansları</h2><p>Bu yazı tipleri ve yazılımlar olmadan uygulama çalışmazdı. Adına dokununca lisansın tam metni açılır.</p>
      {bad && <p role="alert">Lisans metinleri açılamadı. Sayfayı yenileyip yeniden dene.</p>}
      <div className="faq">{list.map(([name, kind, text]) => <details key={name}><summary lang="en" translate="no">{name} ({kind})</summary><pre className="lic" lang="en" translate="no">{text}</pre></details>)}</div></section></article>
}
